/**
 * Foto del quaderno di cantiere: salvate solo in questo browser (IndexedDB), ridotte a 1280 px in JPEG.
 * Non vengono sincronizzate con l'account (sarebbero troppo pesanti per il salvataggio dei progressi).
 */

const DB = 'electrolab-ea';
const STORE = 'photos';

function open(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB, 1);
    req.onupgradeneeded = () => req.result.createObjectStore(STORE);
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

async function tx<T>(mode: IDBTransactionMode, fn: (s: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await open();
  return new Promise((resolve, reject) => {
    const r = fn(db.transaction(STORE, mode).objectStore(STORE));
    r.onsuccess = () => resolve(r.result);
    r.onerror = () => reject(r.error);
  });
}

export const putPhoto = (id: string, dataUrl: string) => tx('readwrite', (s) => s.put(dataUrl, id));
export const getPhoto = (id: string) => tx<string | undefined>('readonly', (s) => s.get(id) as IDBRequest<string | undefined>);
export const deletePhoto = (id: string) => tx('readwrite', (s) => s.delete(id));

/** Riduce un'immagine a lato massimo `max` px e la converte in JPEG (data URL). */
export function compressImage(file: File, max = 1280, quality = 0.82): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      const k = Math.min(1, max / Math.max(img.width, img.height));
      const c = document.createElement('canvas');
      c.width = Math.round(img.width * k);
      c.height = Math.round(img.height * k);
      const g = c.getContext('2d');
      if (!g) return reject(new Error('canvas non disponibile'));
      g.drawImage(img, 0, 0, c.width, c.height);
      URL.revokeObjectURL(url);
      resolve(c.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => {
      URL.revokeObjectURL(url);
      reject(new Error('immagine non leggibile'));
    };
    img.src = url;
  });
}
