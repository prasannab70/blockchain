import { useState, useCallback } from 'react';
import { useAuth, API } from '../context/AuthContext';
import { getAllUnsynced, markSynced } from '../utils/indexedDB';

export function useOfflineSync() {
  const { isAuthenticated } = useAuth();
  const [syncStatus, setSyncStatus] = useState('idle'); // idle | syncing | done | error
  const [syncCount, setSyncCount] = useState(0);
  const [syncError, setSyncError] = useState(null);

  const doSync = useCallback(async () => {
    if (!isAuthenticated) return;
    try {
      setSyncStatus('syncing');
      setSyncError(null);
      const unsynced = await getAllUnsynced();
      if (unsynced.length === 0) { setSyncStatus('done'); setSyncCount(0); return; }
      const res = await API.post('/requests/sync', { records: unsynced });
      const { results } = res.data;
      for (const item of results.syncedIds || []) {
        if (item.offlineId && !item.duplicate) await markSynced(item.offlineId);
      }
      setSyncCount(results.synced);
      setSyncStatus('done');
    } catch (err) {
      setSyncError(err.response?.data?.message || err.message);
      setSyncStatus('error');
    }
  }, [isAuthenticated]);

  return { syncStatus, syncCount, syncError, doSync };
}
