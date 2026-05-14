import React from 'react';
import { useOffline } from '../context/OfflineContext';

export default function OfflineBanner() {
  const { isOnline, syncing, lastSyncResult } = useOffline();

  if (isOnline && !syncing && !lastSyncResult) return null;

  if (!isOnline) {
    return (
      <div className="fixed top-0 left-0 right-0 z-50 bg-orange-500 text-white text-center py-2 px-4 text-sm font-semibold animate-slide-in-down flex items-center justify-center gap-2">
        <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18.364 5.636a9 9 0 010 12.728M15.536 8.464a5 5 0 010 7.072M12 12h.01M8.464 15.536a5 5 0 010-7.072M5.636 18.364a9 9 0 010-12.728" />
        </svg>
        OFFLINE MODE ACTIVE — Data saving locally. Will sync automatically when connected.
      </div>
    );
  }

  if (syncing) {
    return (
      <div className="fixed top-0 left-0 right-0 z-50 bg-blue-500 text-white text-center py-2 px-4 text-sm font-semibold animate-slide-in-down flex items-center justify-center gap-2">
        <span className="spinner border-white" />
        Syncing offline data to server...
      </div>
    );
  }

  if (lastSyncResult) {
    return (
      <div className="fixed top-0 left-0 right-0 z-50 bg-green-500 text-white text-center py-2 px-4 text-sm font-semibold animate-slide-in-down flex items-center justify-center gap-2">
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
        {lastSyncResult.synced} record(s) synced successfully!
      </div>
    );
  }

  return null;
}
