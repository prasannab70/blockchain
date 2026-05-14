import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { useAuth, API } from './AuthContext';
import { getAllUnsynced, markSynced } from '../utils/indexedDB';

const OfflineContext = createContext(null);

export function OfflineProvider({ children }) {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [syncing, setSyncing] = useState(false);
  const [lastSyncResult, setLastSyncResult] = useState(null);
  const { isAuthenticated, token } = useAuth();
  const syncRef = useRef(false);

  const syncOfflineData = useCallback(async () => {
    if (syncRef.current || !isAuthenticated || !token) return;
    try {
      syncRef.current = true;
      setSyncing(true);
      const unsynced = await getAllUnsynced();
      if (unsynced.length === 0) { setSyncing(false); syncRef.current = false; return; }

      const res = await API.post('/requests/sync', { records: unsynced });
      const { results } = res.data;

      // Mark synced in IndexedDB
      for (const item of results.syncedIds || []) {
        if (item.offlineId) await markSynced(item.offlineId);
      }

      setLastSyncResult({ synced: results.synced, duplicates: results.duplicates, errors: results.errors, timestamp: new Date() });
    } catch (err) {
      console.error('Sync failed:', err.message);
    } finally {
      setSyncing(false);
      syncRef.current = false;
    }
  }, [isAuthenticated, token]);

  useEffect(() => {
    const goOnline = () => {
      setIsOnline(true);
      // Auto-sync when coming back online
      setTimeout(syncOfflineData, 1500);
    };
    const goOffline = () => setIsOnline(false);

    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, [syncOfflineData]);

  // Sync on initial load if online and authenticated
  useEffect(() => {
    if (isOnline && isAuthenticated) syncOfflineData();
  }, [isAuthenticated]); // eslint-disable-line

  return (
    <OfflineContext.Provider value={{ isOnline, syncing, lastSyncResult, syncOfflineData }}>
      {children}
    </OfflineContext.Provider>
  );
}

export const useOffline = () => {
  const ctx = useContext(OfflineContext);
  if (!ctx) throw new Error('useOffline must be used within OfflineProvider');
  return ctx;
};
