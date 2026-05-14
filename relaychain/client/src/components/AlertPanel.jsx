import React, { useEffect, useRef } from 'react';

export default function AlertPanel({ alerts, onClose, onClear }) {
  const panelRef = useRef(null);

  useEffect(() => {
    const handler = (e) => { if (panelRef.current && !panelRef.current.contains(e.target)) onClose(); };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [onClose]);

  const iconFor = (type) => {
    const icons = {
      new_request: '📋', request_verified: '✅', request_rejected: '❌',
      admin_broadcast: '📢', emergency_alert: '🚨', task_assigned: '📌', default: '🔔',
    };
    return icons[type] || icons.default;
  };

  const colorFor = (type) => {
    if (type === 'emergency_alert' || type === 'request_rejected') return 'border-l-red-500';
    if (type === 'request_verified') return 'border-l-green-500';
    if (type === 'admin_broadcast') return 'border-l-brand-500';
    return 'border-l-blue-400';
  };

  return (
    <div ref={panelRef} className="fixed right-0 top-16 bottom-0 w-80 bg-white dark:bg-gray-800 shadow-2xl border-l border-gray-200 dark:border-gray-700 z-40 flex flex-col animate-slide-in-right">
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-100 dark:border-gray-700">
        <h2 className="font-bold text-gray-900 dark:text-white">Alerts {alerts.length > 0 && <span className="ml-2 text-xs bg-brand-500 text-white rounded-full px-2 py-0.5">{alerts.length}</span>}</h2>
        <div className="flex items-center gap-2">
          {alerts.length > 0 && (
            <button onClick={onClear} className="text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-200">Clear all</button>
          )}
          <button onClick={onClose} className="p-1 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-400 hover:text-gray-700 dark:hover:text-gray-200">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2">
        {alerts.length === 0 ? (
          <div className="flex flex-col items-center justify-center h-full text-gray-400 dark:text-gray-500 gap-2">
            <span className="text-4xl">🔔</span>
            <p className="text-sm">No alerts yet</p>
          </div>
        ) : (
          alerts.map((alert, idx) => (
            <div key={idx} className={`rounded-lg border-l-4 p-3 bg-gray-50 dark:bg-gray-700/50 ${colorFor(alert.type)} animate-fade-in`}>
              <div className="flex items-start gap-2">
                <span className="text-lg leading-none">{iconFor(alert.type)}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 dark:text-gray-100 break-words">
                    {alert.message || alert.data?.message || JSON.stringify(alert.data).slice(0, 100)}
                  </p>
                  <p className="text-xs text-gray-400 dark:text-gray-500 mt-0.5">
                    {alert.timestamp ? new Date(alert.timestamp).toLocaleTimeString() : 'Just now'}
                    {alert.data?.sender?.name && ` · ${alert.data.sender.name}`}
                  </p>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
