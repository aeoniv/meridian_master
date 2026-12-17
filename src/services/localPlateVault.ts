export interface StoredImportedPlate {
  plateId: string;
  fileName: string;
  mimeType: string;
  blob: Blob;
  source: 'local' | 'bundled' | 'drive' | 'docs';
  importedAt: number;
}

const DB_NAME = 'meridian_mastery_plate_vault';
const DB_VERSION = 1;
const STORE_NAME = 'plates';

function isIndexedDbAvailable(): boolean {
  return typeof window !== 'undefined' && typeof window.indexedDB !== 'undefined';
}

function openVaultDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (!isIndexedDbAvailable()) {
      reject(new Error('IndexedDB is unavailable in this browser context.'));
      return;
    }
    const request = window.indexedDB.open(DB_NAME, DB_VERSION);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'plateId' });
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error('Failed to open local plate storage.'));
  });
}

export async function loadAllImportedPlates(): Promise<StoredImportedPlate[]> {
  if (!isIndexedDbAvailable()) return [];
  try {
    const db = await openVaultDb();
    return await new Promise<StoredImportedPlate[]>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => resolve((req.result as StoredImportedPlate[]) ?? []);
      req.onerror = () => reject(req.error ?? new Error('Could not read imported plates.'));
      tx.oncomplete = () => db.close();
      tx.onerror = () => db.close();
    });
  } catch (err) {
    console.warn('Local plate vault read skipped:', err);
    return [];
  }
}

export async function saveImportedPlate(record: StoredImportedPlate): Promise<void> {
  if (!isIndexedDbAvailable()) return;
  const db = await openVaultDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.put(record);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error ?? new Error('Could not save imported plate.'));
    };
  });
}

export async function deleteImportedPlate(plateId: string): Promise<void> {
  if (!isIndexedDbAvailable()) return;
  const db = await openVaultDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.delete(plateId);
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error ?? new Error('Could not remove imported plate.'));
    };
  });
}

export async function clearAllImportedPlates(): Promise<void> {
  if (!isIndexedDbAvailable()) return;
  const db = await openVaultDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.clear();
    tx.oncomplete = () => {
      db.close();
      resolve();
    };
    tx.onerror = () => {
      db.close();
      reject(tx.error ?? new Error('Could not clear imported plates.'));
    };
  });
}
