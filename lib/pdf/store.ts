/** PDFs a student opened, kept in this browser only (IndexedDB). */
export type StoredPdf = { name: string; data: ArrayBuffer };

const DB = "supermentor-pdfs";
const STORE = "files";

function database(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB, 1);
    request.onupgradeneeded = () => request.result.createObjectStore(STORE);
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

async function run<T>(mode: IDBTransactionMode, act: (store: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const db = await database();
  try {
    return await new Promise<T>((resolve, reject) => {
      const transaction = db.transaction(STORE, mode);
      const request = act(transaction.objectStore(STORE));
      transaction.oncomplete = () => resolve(request.result);
      transaction.onerror = () => reject(transaction.error);
      transaction.onabort = () => reject(transaction.error);
    });
  } finally {
    db.close();
  }
}

export const loadPdf = (key: string) => run<StoredPdf | undefined>("readonly", (store) => store.get(key));
export const savePdf = (key: string, file: StoredPdf) => run("readwrite", (store) => store.put(file, key));
export const removePdf = (key: string) => run("readwrite", (store) => store.delete(key));
