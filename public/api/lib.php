<?php
/**
 * ElectroLab - funzioni comuni dell'API account (PHP 7.4+ / 8.x, MySQL o SQLite).
 *
 * Sicurezza:
 * - password con password_hash / password_verify;
 * - sessioni proprie nel database: nel cookie c'è un token casuale, nel database solo il suo hash;
 * - cookie HttpOnly, SameSite=Strict, Secure se il sito è in HTTPS;
 * - ogni richiesta POST deve avere l'intestazione X-ElectroLab (bloccata dai browser per le richieste da altri siti);
 * - query sempre preparate; limite ai tentativi di accesso falliti per indirizzo IP.
 */
declare(strict_types=1);

if (!defined('ELECTROLAB_API')) {
    http_response_code(404);
    exit;
}

const SESSION_COOKIE = 'electrolab_session';
const SESSION_DAYS = 30;
const MAX_PROJECT_BYTES = 2000000;
const MAX_STATE_BYTES = 3000000;
const LOGIN_MAX_FAILURES = 10;
const LOGIN_WINDOW_S = 900;

// ------------------------------------------------------------------ risposte

function send(int $code, array $body): void
{
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Content-Type-Options: nosniff');
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

function ok(array $data = []): void
{
    send(200, ['ok' => true] + $data);
}

function fail(int $code, string $message): void
{
    send($code, ['ok' => false, 'error' => $message]);
}

// ------------------------------------------------------------------ configurazione e database

function cfg(): array
{
    static $c = null;
    if ($c === null) {
        $file = __DIR__ . '/config.php';
        if (!is_file($file)) {
            fail(503, 'Database non configurato: manca api/config.php sul server.');
        }
        $c = require $file;
        if (!is_array($c) || empty($c['dsn'])) {
            fail(503, 'Configurazione del database non valida.');
        }
    }
    return $c;
}

function db(): PDO
{
    static $pdo = null;
    if ($pdo === null) {
        $c = cfg();
        try {
            $pdo = new PDO($c['dsn'], $c['user'] ?? null, $c['password'] ?? null, [
                PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
                PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
                PDO::ATTR_EMULATE_PREPARES => false,
            ]);
        } catch (Throwable $e) {
            fail(503, 'Impossibile collegarsi al database: verifica che sia attivo e che i dati di accesso siano corretti.');
        }
    }
    return $pdo;
}

function isMysql(): bool
{
    return db()->getAttribute(PDO::ATTR_DRIVER_NAME) === 'mysql';
}

function now(): string
{
    return gmdate('Y-m-d H:i:s');
}

/** Crea le tabelle se mancano. */
function ensureSchema(): void
{
    $pdo = db();
    if (isMysql()) {
        $opt = 'ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci';
        $pdo->exec("CREATE TABLE IF NOT EXISTS el_users (
            id INT UNSIGNED AUTO_INCREMENT PRIMARY KEY,
            username VARCHAR(40) NOT NULL UNIQUE,
            pass_hash VARCHAR(255) NOT NULL,
            role VARCHAR(10) NOT NULL DEFAULT 'user',
            disabled TINYINT(1) NOT NULL DEFAULT 0,
            created_at DATETIME NOT NULL,
            last_login DATETIME NULL
        ) $opt");
        $pdo->exec("CREATE TABLE IF NOT EXISTS el_sessions (
            token_hash CHAR(64) PRIMARY KEY,
            user_id INT UNSIGNED NOT NULL,
            expires_at DATETIME NOT NULL,
            INDEX (user_id)
        ) $opt");
        $pdo->exec("CREATE TABLE IF NOT EXISTS el_projects (
            user_id INT UNSIGNED NOT NULL,
            project_id VARCHAR(64) NOT NULL,
            name VARCHAR(200) NOT NULL,
            data MEDIUMTEXT NOT NULL,
            updated_at DATETIME NOT NULL,
            PRIMARY KEY (user_id, project_id)
        ) $opt");
        $pdo->exec("CREATE TABLE IF NOT EXISTS el_state (
            user_id INT UNSIGNED PRIMARY KEY,
            current_project MEDIUMTEXT NULL,
            lessons MEDIUMTEXT NULL,
            exercises MEDIUMTEXT NULL,
            updated_at DATETIME NOT NULL
        ) $opt");
        $pdo->exec("CREATE TABLE IF NOT EXISTS el_login_failures (
            ip VARCHAR(64) NOT NULL,
            at INT UNSIGNED NOT NULL,
            INDEX (ip)
        ) $opt");
    } else {
        $pdo->exec('CREATE TABLE IF NOT EXISTS el_users (id INTEGER PRIMARY KEY AUTOINCREMENT, username TEXT NOT NULL UNIQUE, pass_hash TEXT NOT NULL, role TEXT NOT NULL DEFAULT \'user\', disabled INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL, last_login TEXT NULL)');
        $pdo->exec('CREATE TABLE IF NOT EXISTS el_sessions (token_hash TEXT PRIMARY KEY, user_id INTEGER NOT NULL, expires_at TEXT NOT NULL)');
        $pdo->exec('CREATE TABLE IF NOT EXISTS el_projects (user_id INTEGER NOT NULL, project_id TEXT NOT NULL, name TEXT NOT NULL, data TEXT NOT NULL, updated_at TEXT NOT NULL, PRIMARY KEY (user_id, project_id))');
        $pdo->exec('CREATE TABLE IF NOT EXISTS el_state (user_id INTEGER PRIMARY KEY, current_project TEXT NULL, lessons TEXT NULL, exercises TEXT NULL, updated_at TEXT NOT NULL)');
        $pdo->exec('CREATE TABLE IF NOT EXISTS el_login_failures (ip TEXT NOT NULL, at INTEGER NOT NULL)');
    }
}

/**
 * Tabelle e colonne aggiunte dopo la prima versione: cache dei dati PVGIS e progetti fotovoltaici dell'account.
 * Si creano al primo uso, così le installazioni esistenti si aggiornano da sole.
 */
function ensureExtras(): void
{
    static $done = false;
    if ($done) {
        return;
    }
    $done = true;
    ensureSchema();
    $pdo = db();
    if (isMysql()) {
        $pdo->exec('CREATE TABLE IF NOT EXISTS el_cache (k VARCHAR(80) PRIMARY KEY, data MEDIUMTEXT NOT NULL, created_at DATETIME NOT NULL) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci');
    } else {
        $pdo->exec('CREATE TABLE IF NOT EXISTS el_cache (k TEXT PRIMARY KEY, data TEXT NOT NULL, created_at TEXT NOT NULL)');
    }
    try {
        $pdo->query('SELECT pv FROM el_state LIMIT 1');
    } catch (PDOException $e) {
        $pdo->exec(isMysql() ? 'ALTER TABLE el_state ADD COLUMN pv MEDIUMTEXT NULL' : 'ALTER TABLE el_state ADD COLUMN pv TEXT NULL');
    }
    try {
        $pdo->query('SELECT ea FROM el_state LIMIT 1');
    } catch (PDOException $e) {
        $pdo->exec(isMysql() ? 'ALTER TABLE el_state ADD COLUMN ea MEDIUMTEXT NULL' : 'ALTER TABLE el_state ADD COLUMN ea TEXT NULL');
    }
    try {
        $pdo->query('SELECT cei FROM el_state LIMIT 1');
    } catch (PDOException $e) {
        $pdo->exec(isMysql() ? 'ALTER TABLE el_state ADD COLUMN cei MEDIUMTEXT NULL' : 'ALTER TABLE el_state ADD COLUMN cei TEXT NULL');
    }
    try {
        $pdo->query('SELECT impianti FROM el_state LIMIT 1');
    } catch (PDOException $e) {
        $pdo->exec(isMysql() ? 'ALTER TABLE el_state ADD COLUMN impianti MEDIUMTEXT NULL' : 'ALTER TABLE el_state ADD COLUMN impianti TEXT NULL');
    }
}

/** POST JSON verso un servizio esterno; restituisce [codice HTTP, corpo] (codice 0 se non raggiungibile). */
function httpPostJson(string $url, array $headers, array $payload, int $timeout = 60): array
{
    $json = json_encode($payload, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    $h = array_merge(['Content-Type: application/json', 'User-Agent: ElectroLab'], $headers);
    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_POST => true, CURLOPT_POSTFIELDS => $json, CURLOPT_HTTPHEADER => $h, CURLOPT_TIMEOUT => $timeout, CURLOPT_CONNECTTIMEOUT => 10]);
        $out = curl_exec($ch);
        $code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
        return [$code, is_string($out) ? $out : ''];
    }
    $ctx = stream_context_create(['http' => ['method' => 'POST', 'timeout' => $timeout, 'header' => implode("\r\n", $h) . "\r\n", 'content' => $json, 'ignore_errors' => true]]);
    $out = @file_get_contents($url, false, $ctx);
    $code = 0;
    if (isset($http_response_header[0]) && preg_match('/\s(\d{3})\s/', $http_response_header[0], $m)) {
        $code = (int) $m[1];
    }
    return [$code, is_string($out) ? $out : ''];
}

// ------------------------------------------------------------------ tutor AI (Electro Academy)

/** Configurazione del tutor: null se manca la chiave (la crea la GitHub Action dai secrets). */
function aiConfig(): ?array
{
    $c = cfg();
    $ai = $c['ai'] ?? null;
    if (!is_array($ai) || empty($ai['key']) || empty($ai['model'])) {
        return null;
    }
    return [
        'provider' => ($ai['provider'] ?? 'openai') === 'anthropic' ? 'anthropic' : 'openai',
        'model' => (string) $ai['model'],
        'key' => (string) $ai['key'],
        'daily' => max(1, (int) ($ai['daily'] ?? 40)),
    ];
}

/** Regole del tutor, fissate sul server. */
function aiSystem(): string
{
    return implode("\n", [
        'Sei il tutor di Electro Academy, un percorso di studio in italiano di elettrotecnica, impianti elettrici civili e industriali, automazione e informatica industriale, per un elettricista apprendista.',
        'Regole: rispondi in italiano, in modo chiaro e tecnicamente accurato, spiegando sempre il perché fisico. Usa formule LaTeX tra simboli di dollaro quando servono.',
        'Distingui esplicitamente fatti verificati, ipotesi e informazioni incerte. Non inventare articoli di norme, valori di tabelle normative, specifiche tecniche o collegamenti elettrici: se non sei sicuro dillo e indica dove verificare (testo della norma vigente, datasheet del costruttore).',
        'Non dare istruzioni per lavorare su impianti in tensione: ricorda che i lavori elettrici richiedono persone qualificate (PES/PAV), procedure e DPI secondo la CEI 11-27.',
        'Quando generi esercizi, fornisci la soluzione con il procedimento. Quando correggi una risposta aperta, indica cosa è giusto, cosa manca e un voto in centesimi.',
    ]);
}

function aiUsedToday(int $userId): int
{
    $st = db()->prepare('SELECT data FROM el_cache WHERE k = ?');
    $st->execute(['aiuse:' . $userId . ':' . gmdate('Y-m-d')]);
    $v = $st->fetchColumn();
    return is_string($v) ? (int) $v : 0;
}

function aiCount(int $userId): void
{
    $k = 'aiuse:' . $userId . ':' . gmdate('Y-m-d');
    $n = aiUsedToday($userId) + 1;
    $pdo = db();
    $pdo->prepare('DELETE FROM el_cache WHERE k = ?')->execute([$k]);
    $pdo->prepare('INSERT INTO el_cache (k, data, created_at) VALUES (?, ?, ?)')->execute([$k, (string) $n, now()]);
}

/**
 * Chiede una risposta al modello. $messages: [{role: user|assistant, content: string}], ultimo dell'utente;
 * $image: data URL JPEG/PNG opzionale allegata all'ultimo messaggio. Risposte identiche in cache per 30 giorni.
 */
function aiAsk(array $ai, string $context, array $messages, ?string $image): array
{
    $system = aiSystem() . ($context !== '' ? "\n\nContesto dello studente (dall'app):\n" . mb_substr($context, 0, 4000) : '');
    $key = 'ai:' . sha1($ai['provider'] . '|' . $ai['model'] . '|' . $system . '|' . json_encode($messages) . '|' . sha1((string) $image));
    $st = db()->prepare('SELECT data, created_at FROM el_cache WHERE k = ?');
    $st->execute([$key]);
    $row = $st->fetch();
    if ($row && strtotime($row['created_at'] . ' UTC') > time() - 30 * 86400) {
        return ['text' => $row['data'], 'cached' => true];
    }
    $img = null;
    if ($image && preg_match('#^data:(image/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$#', $image, $m)) {
        $img = ['mime' => $m[1], 'data' => $m[2]];
    }
    $last = count($messages) - 1;
    if ($ai['provider'] === 'anthropic') {
        $msgs = [];
        foreach ($messages as $i => $msg) {
            $content = [['type' => 'text', 'text' => $msg['content']]];
            if ($i === $last && $img) {
                array_unshift($content, ['type' => 'image', 'source' => ['type' => 'base64', 'media_type' => $img['mime'], 'data' => $img['data']]]);
            }
            $msgs[] = ['role' => $msg['role'], 'content' => $content];
        }
        [$code, $out] = httpPostJson('https://api.anthropic.com/v1/messages', ['x-api-key: ' . $ai['key'], 'anthropic-version: 2023-06-01'], ['model' => $ai['model'], 'max_tokens' => 2000, 'system' => $system, 'messages' => $msgs]);
        $j = json_decode($out, true);
        $text = '';
        foreach (($j['content'] ?? []) as $c) {
            if (($c['type'] ?? '') === 'text') {
                $text .= $c['text'];
            }
        }
    } else {
        $msgs = [['role' => 'system', 'content' => $system]];
        foreach ($messages as $i => $msg) {
            if ($i === $last && $img) {
                $msgs[] = ['role' => $msg['role'], 'content' => [['type' => 'text', 'text' => $msg['content']], ['type' => 'image_url', 'image_url' => ['url' => $image]]]];
            } else {
                $msgs[] = ['role' => $msg['role'], 'content' => $msg['content']];
            }
        }
        [$code, $out] = httpPostJson('https://api.openai.com/v1/chat/completions', ['Authorization: Bearer ' . $ai['key']], ['model' => $ai['model'], 'messages' => $msgs]);
        $j = json_decode($out, true);
        $text = (string) ($j['choices'][0]['message']['content'] ?? '');
    }
    if ($code < 200 || $code >= 300 || $text === '') {
        $err = is_array($j ?? null) ? ($j['error']['message'] ?? '') : '';
        fail(502, 'Il servizio AI non ha risposto' . ($code ? " (codice $code)" : '') . ($err ? ': ' . mb_substr((string) $err, 0, 200) : '.'));
    }
    $pdo = db();
    $pdo->prepare('DELETE FROM el_cache WHERE k = ?')->execute([$key]);
    $pdo->prepare('INSERT INTO el_cache (k, data, created_at) VALUES (?, ?, ?)')->execute([$key, $text, now()]);
    return ['text' => $text, 'cached' => false];
}

/** Scarica un URL (HTTPS) con un tempo massimo; null se non raggiungibile. */
function httpGet(string $url, int $timeout = 25): ?string
{
    if (function_exists('curl_init')) {
        $ch = curl_init($url);
        curl_setopt_array($ch, [CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => $timeout, CURLOPT_CONNECTTIMEOUT => 10, CURLOPT_FOLLOWLOCATION => true, CURLOPT_USERAGENT => 'ElectroLab']);
        $out = curl_exec($ch);
        $code = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);
        return is_string($out) && $code === 200 ? $out : null;
    }
    $ctx = stream_context_create(['http' => ['timeout' => $timeout, 'header' => "User-Agent: ElectroLab\r\n"]]);
    $out = @file_get_contents($url, false, $ctx);
    return is_string($out) ? $out : null;
}

/**
 * Anno tipo (TMY) e orizzonte del sito da PVGIS (Commissione europea, JRC), ridotti a vettori orari compatti.
 * Coordinate arrotondate al centesimo di grado (circa 1 km) e risultato in cache per 180 giorni.
 */
function pvgisWeather(float $lat, float $lon): array
{
    ensureExtras();
    $lat = round($lat, 2);
    $lon = round($lon, 2);
    $key = sprintf('pvgis:%.2f:%.2f', $lat, $lon);
    $st = db()->prepare('SELECT data, created_at FROM el_cache WHERE k = ?');
    $st->execute([$key]);
    $row = $st->fetch();
    if ($row && strtotime($row['created_at'] . ' UTC') > time() - 180 * 86400) {
        $cached = json_decode($row['data'], true);
        if (is_array($cached)) {
            return $cached + ['cached' => true];
        }
    }
    $base = 'https://re.jrc.ec.europa.eu/api/v5_3/';
    $q = 'lat=' . rawurlencode((string) $lat) . '&lon=' . rawurlencode((string) $lon) . '&outputformat=json';
    $tmyRaw = httpGet($base . 'tmy?' . $q);
    if ($tmyRaw === null) {
        fail(502, 'PVGIS non raggiungibile dal server.');
    }
    $tmy = json_decode($tmyRaw, true);
    $hours = $tmy['outputs']['tmy_hourly'] ?? null;
    if (!is_array($hours) || count($hours) < 8760) {
        fail(502, $tmy['message'] ?? 'Risposta di PVGIS non valida (punto in mare o fuori copertura?).');
    }
    $g = $b = $d = $t = [];
    foreach (array_slice($hours, 0, 8760) as $h) {
        $g[] = (int) round((float) ($h['G(h)'] ?? 0));
        $b[] = (int) round((float) ($h['Gb(n)'] ?? 0));
        $d[] = (int) round((float) ($h['Gd(h)'] ?? 0));
        $t[] = round((float) ($h['T2m'] ?? 0), 1);
    }
    $years = array_map(fn($m) => (int) ($m['year'] ?? 0), $tmy['outputs']['months_selected'] ?? []);
    $horizon = null;
    $horRaw = httpGet($base . 'printhorizon?' . $q, 15);
    if ($horRaw !== null) {
        $hj = json_decode($horRaw, true);
        $prof = $hj['outputs']['horizon_profile'] ?? null;
        if (is_array($prof) && $prof) {
            $horizon = array_map(fn($p) => [round((float) $p['A'], 1), round((float) $p['H_hor'], 1)], $prof);
        }
    }
    $out = [
        'source' => (string) ($tmy['inputs']['meteo_data']['radiation_db'] ?? 'PVGIS 5.3'),
        'period' => $years ? (min($years) . '–' . max($years)) : '',
        'lat' => $lat,
        'lon' => $lon,
        'g' => $g,
        'b' => $b,
        'd' => $d,
        't' => $t,
        'horizon' => $horizon,
    ];
    $json = json_encode($out);
    $pdo = db();
    $pdo->prepare('DELETE FROM el_cache WHERE k = ?')->execute([$key]);
    $pdo->prepare('INSERT INTO el_cache (k, data, created_at) VALUES (?, ?, ?)')->execute([$key, $json, now()]);
    return $out;
}

/** true se non esiste ancora un amministratore (tabelle assenti comprese). */
function setupNeeded(): bool
{
    try {
        $n = (int) db()->query("SELECT COUNT(*) FROM el_users WHERE role = 'admin'")->fetchColumn();
        return $n === 0;
    } catch (PDOException $e) {
        return true;
    }
}

// ------------------------------------------------------------------ richiesta

function method(): string
{
    return $_SERVER['REQUEST_METHOD'] ?? 'GET';
}

/** Corpo JSON delle richieste POST, con controllo anti-CSRF. */
function body(int $maxBytes = MAX_STATE_BYTES + 100000): array
{
    if (method() !== 'POST') {
        fail(405, 'Metodo non consentito.');
    }
    if (($_SERVER['HTTP_X_ELECTROLAB'] ?? '') !== '1') {
        fail(403, 'Richiesta non consentita.');
    }
    $raw = file_get_contents('php://input', false, null, 0, $maxBytes + 1);
    if ($raw === false || strlen($raw) > $maxBytes) {
        fail(413, 'Dati troppo grandi.');
    }
    $data = json_decode($raw === '' ? '{}' : $raw, true);
    if (!is_array($data)) {
        fail(400, 'Dati non validi.');
    }
    return $data;
}

function str(array $b, string $key, int $max = 200): string
{
    $v = $b[$key] ?? '';
    if (!is_string($v) || strlen($v) > $max) {
        fail(400, "Campo non valido: $key.");
    }
    return $v;
}

function clientIp(): string
{
    return substr((string) ($_SERVER['REMOTE_ADDR'] ?? 'sconosciuto'), 0, 64);
}

function validUsername(string $u): bool
{
    return (bool) preg_match('/^[A-Za-z0-9._-]{3,40}$/', $u);
}

function validPassword(string $p): bool
{
    return strlen($p) >= 8 && strlen($p) <= 200;
}

// ------------------------------------------------------------------ sessioni

function isHttps(): bool
{
    return (!empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off')
        || (($_SERVER['HTTP_X_FORWARDED_PROTO'] ?? '') === 'https')
        || ((int) ($_SERVER['SERVER_PORT'] ?? 0) === 443);
}

function cookiePath(): string
{
    $dir = rtrim(str_replace('\\', '/', dirname($_SERVER['SCRIPT_NAME'] ?? '/api/index.php')), '/');
    return ($dir === '' ? '' : $dir) . '/';
}

function setSessionCookie(string $value, int $expires): void
{
    setcookie(SESSION_COOKIE, $value, [
        'expires' => $expires,
        'path' => cookiePath(),
        'secure' => isHttps(),
        'httponly' => true,
        'samesite' => 'Strict',
    ]);
}

function startSession(int $userId): void
{
    $token = bin2hex(random_bytes(32));
    $expires = time() + SESSION_DAYS * 86400;
    $pdo = db();
    $pdo->prepare('DELETE FROM el_sessions WHERE expires_at < ?')->execute([now()]);
    $pdo->prepare('INSERT INTO el_sessions (token_hash, user_id, expires_at) VALUES (?, ?, ?)')
        ->execute([hash('sha256', $token), $userId, gmdate('Y-m-d H:i:s', $expires)]);
    $pdo->prepare('UPDATE el_users SET last_login = ? WHERE id = ?')->execute([now(), $userId]);
    setSessionCookie($token, $expires);
}

function endSession(): void
{
    $token = $_COOKIE[SESSION_COOKIE] ?? '';
    if (is_string($token) && $token !== '') {
        db()->prepare('DELETE FROM el_sessions WHERE token_hash = ?')->execute([hash('sha256', $token)]);
    }
    setSessionCookie('', time() - 3600);
}

/** Utente collegato, oppure null. */
function currentUser(): ?array
{
    static $user = false;
    if ($user !== false) {
        return $user;
    }
    $user = null;
    $token = $_COOKIE[SESSION_COOKIE] ?? '';
    if (!is_string($token) || !preg_match('/^[0-9a-f]{64}$/', $token)) {
        return null;
    }
    try {
        $st = db()->prepare('SELECT u.id, u.username, u.role, u.disabled FROM el_sessions s JOIN el_users u ON u.id = s.user_id WHERE s.token_hash = ? AND s.expires_at > ?');
        $st->execute([hash('sha256', $token), now()]);
        $row = $st->fetch();
    } catch (PDOException $e) {
        return null;
    }
    if ($row && !(int) $row['disabled']) {
        $user = ['id' => (int) $row['id'], 'username' => $row['username'], 'role' => $row['role']];
    }
    return $user;
}

function requireUser(): array
{
    $u = currentUser();
    if (!$u) {
        fail(401, 'Accesso richiesto.');
    }
    return $u;
}

function requireAdmin(): array
{
    $u = requireUser();
    if ($u['role'] !== 'admin') {
        fail(403, 'Riservato all\'amministratore.');
    }
    return $u;
}

// ------------------------------------------------------------------ tentativi di accesso

function tooManyFailures(): bool
{
    $st = db()->prepare('SELECT COUNT(*) FROM el_login_failures WHERE ip = ? AND at > ?');
    $st->execute([clientIp(), time() - LOGIN_WINDOW_S]);
    return (int) $st->fetchColumn() >= LOGIN_MAX_FAILURES;
}

function recordFailure(): void
{
    $pdo = db();
    $pdo->prepare('DELETE FROM el_login_failures WHERE at < ?')->execute([time() - LOGIN_WINDOW_S]);
    $pdo->prepare('INSERT INTO el_login_failures (ip, at) VALUES (?, ?)')->execute([clientIp(), time()]);
}

function clearFailures(): void
{
    db()->prepare('DELETE FROM el_login_failures WHERE ip = ?')->execute([clientIp()]);
}

// ------------------------------------------------------------------ dati

/** Valida un progetto ricevuto dal browser e ne restituisce id, nome e JSON. */
function projectPayload($p): array
{
    if (!is_array($p) || !isset($p['id'], $p['name']) || !is_string($p['id']) || !is_string($p['name'])) {
        fail(400, 'Progetto non valido.');
    }
    if (!preg_match('/^[A-Za-z0-9_-]{1,64}$/', $p['id'])) {
        fail(400, 'Identificativo del progetto non valido.');
    }
    $json = json_encode($p, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    if ($json === false || strlen($json) > MAX_PROJECT_BYTES) {
        fail(413, 'Progetto troppo grande.');
    }
    $name = function_exists('mb_substr') ? mb_substr($p['name'], 0, 200) : substr($p['name'], 0, 200);
    return [$p['id'], $name, $json];
}

function upsertState(int $userId, array $fields): void
{
    $pdo = db();
    $exists = $pdo->prepare('SELECT 1 FROM el_state WHERE user_id = ?');
    $exists->execute([$userId]);
    if (!$exists->fetchColumn()) {
        $pdo->prepare('INSERT INTO el_state (user_id, updated_at) VALUES (?, ?)')->execute([$userId, now()]);
    }
    $sets = [];
    $vals = [];
    foreach ($fields as $col => $val) {
        $sets[] = "$col = ?";
        $vals[] = $val;
    }
    $sets[] = 'updated_at = ?';
    $vals[] = now();
    $vals[] = $userId;
    $pdo->prepare('UPDATE el_state SET ' . implode(', ', $sets) . ' WHERE user_id = ?')->execute($vals);
}
