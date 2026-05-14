import React, { useEffect, useState } from 'react';
import { useAuth, API } from '../context/AuthContext';

export default function Analytics() {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const res = await API.get(`/requests?zone=${user.zone}&limit=1000`);
        setRequests(res.data.requests || []);
      } catch (err) {
        console.error('Analytics load error:', err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [user.zone]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-[60vh]">
        <span className="spinner spinner-lg border-brand-500" />
      </div>
    );
  }

  const total = requests.length;
  const pending = requests.filter(r => r.status === 'pending').length;
  const verified = requests.filter(r => r.status === 'verified').length;
  const rejected = requests.filter(r => r.status === 'rejected').length;

  // Type breakdown
  const byType = {};
  requests.forEach(r => { byType[r.type] = (byType[r.type] || 0) + 1; });

  // Urgency breakdown
  const byUrgency = {};
  requests.forEach(r => { byUrgency[r.urgency] = (byUrgency[r.urgency] || 0) + 1; });

  // Per-day trend (last 7 days)
  const dayMap = {};
  const now = Date.now();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now - i * 86400000);
    const key = d.toISOString().slice(0, 10);
    dayMap[key] = 0;
  }
  requests.forEach(r => {
    const key = new Date(r.timestamp).toISOString().slice(0, 10);
    if (key in dayMap) dayMap[key]++;
  });
  const maxDay = Math.max(...Object.values(dayMap), 1);

  const typeIcons = { food: '🍲', medical: '🏥', shelter: '🏠', missing_person: '👤', supply: '📦' };
  const urgColors = { critical: '#EF4444', high: '#F97316', medium: '#EAB308', low: '#22C55E' };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-header">📊 Analytics</h1>
        <p className="page-subheader">Zone: {user.zone} · {total} total requests</p>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Total', value: total, icon: '📋', bg: 'bg-blue-50 dark:bg-blue-900/20' },
          { label: 'Pending', value: pending, icon: '⏳', bg: 'bg-yellow-50 dark:bg-yellow-900/20' },
          { label: 'Verified', value: verified, icon: '✅', bg: 'bg-green-50 dark:bg-green-900/20' },
          { label: 'Rejected', value: rejected, icon: '❌', bg: 'bg-red-50 dark:bg-red-900/20' },
        ].map(s => (
          <div key={s.label} className={`stat-card ${s.bg}`}>
            <div className="text-2xl mb-1">{s.icon}</div>
            <div className="stat-value">{s.value}</div>
            <div className="stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* By type */}
        <div className="card">
          <h3 className="font-bold text-gray-900 dark:text-white mb-4">Requests by Type</h3>
          <div className="space-y-3">
            {Object.entries(byType).sort(([,a],[,b]) => b - a).map(([type, count]) => (
              <div key={type} className="flex items-center gap-3">
                <span className="text-xl w-8 text-center">{typeIcons[type] || '📍'}</span>
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400 w-28 capitalize truncate">{type.replace(/_/g, ' ')}</span>
                <div className="flex-1 bg-gray-100 dark:bg-gray-700 rounded-full h-3">
                  <div className="bg-brand-500 h-3 rounded-full transition-all duration-500" style={{ width: `${(count / total) * 100}%` }} />
                </div>
                <span className="text-sm font-bold text-gray-700 dark:text-gray-300 w-10 text-right">{count}</span>
              </div>
            ))}
            {Object.keys(byType).length === 0 && (
              <p className="text-center text-gray-400 py-4">No data</p>
            )}
          </div>
        </div>

        {/* By urgency */}
        <div className="card">
          <h3 className="font-bold text-gray-900 dark:text-white mb-4">Requests by Urgency</h3>
          <div className="space-y-3">
            {['critical', 'high', 'medium', 'low'].filter(u => byUrgency[u]).map(urg => (
              <div key={urg} className="flex items-center gap-3">
                <div className="w-3 h-3 rounded-full" style={{ background: urgColors[urg] }} />
                <span className="text-sm font-medium text-gray-600 dark:text-gray-400 w-20 capitalize">{urg}</span>
                <div className="flex-1 bg-gray-100 dark:bg-gray-700 rounded-full h-3">
                  <div className="h-3 rounded-full transition-all duration-500" style={{ width: `${(byUrgency[urg] / total) * 100}%`, background: urgColors[urg] }} />
                </div>
                <span className="text-sm font-bold text-gray-700 dark:text-gray-300 w-10 text-right">{byUrgency[urg]}</span>
              </div>
            ))}
            {Object.keys(byUrgency).length === 0 && (
              <p className="text-center text-gray-400 py-4">No data</p>
            )}
          </div>
        </div>
      </div>

      {/* 7-day trend */}
      <div className="card">
        <h3 className="font-bold text-gray-900 dark:text-white mb-4">Last 7 Days</h3>
        <div className="flex items-end gap-2 h-40">
          {Object.entries(dayMap).map(([date, count]) => (
            <div key={date} className="flex-1 flex flex-col items-center gap-1">
              <span className="text-xs font-bold text-gray-700 dark:text-gray-300">{count}</span>
              <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-t-lg flex-1 relative" style={{ minHeight: '8px' }}>
                <div
                  className="absolute bottom-0 w-full bg-brand-500 rounded-t-lg transition-all duration-500"
                  style={{ height: `${Math.max((count / maxDay) * 100, 4)}%` }}
                />
              </div>
              <span className="text-[10px] text-gray-400 font-medium">{date.slice(5)}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Status pie chart substitute */}
      <div className="card">
        <h3 className="font-bold text-gray-900 dark:text-white mb-4">Status Distribution</h3>
        {total > 0 ? (
          <div className="flex gap-6 items-center justify-center flex-wrap">
            {[
              { label: 'Pending', count: pending, color: '#3B82F6' },
              { label: 'Verified', count: verified, color: '#22C55E' },
              { label: 'Rejected', count: rejected, color: '#EF4444' },
            ].map(s => (
              <div key={s.label} className="text-center">
                <div className="relative w-20 h-20 mx-auto mb-2">
                  <svg viewBox="0 0 36 36" className="w-20 h-20">
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none" stroke="#e5e7eb" strokeWidth="3"
                    />
                    <path
                      d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      fill="none" stroke={s.color} strokeWidth="3"
                      strokeDasharray={`${(s.count / total) * 100}, 100`}
                      strokeLinecap="round"
                    />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-black text-gray-900 dark:text-white">{s.count}</span>
                  </div>
                </div>
                <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">{s.label}</span>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-gray-400 py-8">No data to display</p>
        )}
      </div>
    </div>
  );
}
