// IndexedDB utility for offline storage
const DB_NAME = 'relaychain_offline';
const DB_VERSION = 2;
const REQUESTS_STORE = 'requests';
const USERS_STORE = 'users';

function openDB() {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, DB_VERSION);
    req.onupgradeneeded = (e) => {
      const db = e.target.result;
      if (!db.objectStoreNames.contains(REQUESTS_STORE)) {
        const store = db.createObjectStore(REQUESTS_STORE, { keyPath: 'offlineId' });
        store.createIndex('synced', 'synced', { unique: false });
      }
      if (!db.objectStoreNames.contains(USERS_STORE)) {
        db.createObjectStore(USERS_STORE, { keyPath: '_id' });
      }
    };
    req.onsuccess = (e) => resolve(e.target.result);
    req.onerror = (e) => reject(e.target.error);
  });
}

export async function saveRecord(record) {
  const db = await openDB();
  const offlineId = record.offlineId || `offline_${Date.now()}_${Math.random().toString(36).slice(2)}`;
  const entry = { ...record, offlineId, synced: false, savedAt: new Date().toISOString() };
  return new Promise((resolve, reject) => {
    const tx = db.transaction(REQUESTS_STORE, 'readwrite');
    tx.objectStore(REQUESTS_STORE).put(entry);
    tx.oncomplete = () => resolve(entry);
    tx.onerror = (e) => reject(e.target.error);
  });
}

export async function getAllUnsynced() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(REQUESTS_STORE, 'readonly');
    const store = tx.objectStore(REQUESTS_STORE);
    const index = store.index('synced');
    const req = index.getAll(false);
    req.onsuccess = () => resolve(req.result);
    req.onerror = (e) => reject(e.target.error);
  });
}

export async function getAllRecords() {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(REQUESTS_STORE, 'readonly');
    const req = tx.objectStore(REQUESTS_STORE).getAll();
    req.onsuccess = () => resolve(req.result);
    req.onerror = (e) => reject(e.target.error);
  });
}

export async function markSynced(offlineId) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(REQUESTS_STORE, 'readwrite');
    const store = tx.objectStore(REQUESTS_STORE);
    const getReq = store.get(offlineId);
    getReq.onsuccess = () => {
      const record = getReq.result;
      if (record) {
        record.synced = true;
        store.put(record);
      }
    };
    tx.oncomplete = () => resolve();
    tx.onerror = (e) => reject(e.target.error);
  });
}

export async function deleteRecord(offlineId) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(REQUESTS_STORE, 'readwrite');
    tx.objectStore(REQUESTS_STORE).delete(offlineId);
    tx.oncomplete = () => resolve();
    tx.onerror = (e) => reject(e.target.error);
  });
}

export async function cacheUser(user) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(USERS_STORE, 'readwrite');
    tx.objectStore(USERS_STORE).put(user);
    tx.oncomplete = () => resolve();
    tx.onerror = (e) => reject(e.target.error);
  });
}

export async function getCachedUser(userId) {
  const db = await openDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(USERS_STORE, 'readonly');
    const req = tx.objectStore(USERS_STORE).get(userId);
    req.onsuccess = () => resolve(req.result || null);
    req.onerror = (e) => reject(e.target.error);
  });
}
