import { JadwalItem } from '../types';

const DB_NAME = 'mds_buku_saku_db';
const STORE_NAME = 'jadwal_mds_store';
const DB_VERSION = 1;
const LOCAL_STORAGE_KEY = 'mds_jadwal_items_backup';

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !window.indexedDB) {
      reject(new Error('IndexedDB not supported'));
      return;
    }

    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };

    request.onsuccess = () => {
      resolve(request.result);
    };

    request.onerror = () => {
      reject(request.error);
    };
  });
}

// Fallback to localStorage if IndexedDB encounters issues
function getLocalStorageJadwal(): JadwalItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function setLocalStorageJadwal(items: JadwalItem[]): void {
  try {
    // Only store metadata without heavy video/image in localStorage to prevent 5MB quota errors
    const sanitized = items.map((item) => {
      if (item.media && item.media.url.length > 500000) {
        return {
          ...item,
          media: {
            ...item.media,
            url: '', // strip huge data from localStorage fallback
          },
        };
      }
      return item;
    });
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(sanitized));
  } catch {
    // ignore
  }
}

export async function getAllJadwalFromStorage(): Promise<JadwalItem[]> {
  try {
    const db = await openDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();

      req.onsuccess = () => {
        const results = req.result as JadwalItem[];
        // Sort by createdAt descending
        results.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
        resolve(results);
      };

      req.onerror = () => {
        resolve(getLocalStorageJadwal());
      };
    });
  } catch {
    return getLocalStorageJadwal();
  }
}

export async function saveJadwalToStorage(item: JadwalItem): Promise<void> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.put(item);

      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    // fallback
    const items = getLocalStorageJadwal();
    const idx = items.findIndex((i) => i.id === item.id);
    if (idx >= 0) {
      items[idx] = item;
    } else {
      items.unshift(item);
    }
    setLocalStorageJadwal(items);
  }
}

export async function deleteJadwalFromStorage(id: string): Promise<void> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      const req = store.delete(id);

      req.onsuccess = () => resolve();
      req.onerror = () => reject(req.error);
    });
  } catch {
    const items = getLocalStorageJadwal().filter((i) => i.id !== id);
    setLocalStorageJadwal(items);
  }
}
