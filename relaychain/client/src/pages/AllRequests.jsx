import React, { useEffect, useState, useCallback } from 'react';
import { useAuth, API } from '../context/AuthContext';
import RequestCard from '../components/RequestCard';

export default function AllRequests() {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState({ status: 'all', type: 'all' });

  const fetchRequests = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const params = new URLSearchParams({ zone: user.zone, limit: '200' });
      if (filter.status !== 'all') params.set('status', filter.status);
      if (filter.type !== 'all') params.set('type', filter.type);
      const res = await API.get(`/requests?${params}`);
      setRequests(res.data.requests || []);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to load requests');
    } finally {
      setLoading(false);
    }
  }, [user.zone, filter]);

  useEffect(() => { fetchRequests(); }, [fetchRequests]);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="page-header">All Requests — {user.zone}</h1>
        <p className="page-subheader">{requests.length} request{requests.length !== 1 ? 's' : ''} in your zone</p>
      </div>

      {/* Filters */}
      <div className="flex gap-4 flex-wrap">
        <div className="flex gap-2 flex-wrap">
          {['all', 'pending', 'verified', 'rejected'].map(s => (
            <button
              key={s}
              onClick={() => setFilter(f => ({ ...f, status: s }))}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filter.status === s
                  ? 'bg-brand-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {s === 'all' ? 'All' : s.charAt(0).toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
        <div className="flex gap-2 flex-wrap">
          {['all', 'food', 'medical', 'shelter', 'missing_person', 'supply'].map(t => (
            <button
              key={t}
              onClick={() => setFilter(f => ({ ...f, type: t }))}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filter.type === t
                  ? 'bg-blue-500 text-white'
                  : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
            >
              {t === 'all' ? 'All Types' : t.replace(/_/g, ' ').replace(/\b\w/g, c => c.toUpperCase())}
            </button>
          ))}
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 rounded-xl px-4 py-3 text-sm">
          {error}
          <button onClick={fetchRequests} className="ml-2 underline">Retry</button>
        </div>
      )}

      {/* Content */}
      {loading ? (
        <div className="flex justify-center py-16"><span className="spinner spinner-lg border-brand-500" /></div>
      ) : requests.length === 0 ? (
        <div className="card text-center py-12">
          <div className="text-5xl mb-3">📭</div>
          <p className="font-semibold text-gray-700 dark:text-gray-300">No requests found</p>
          <p className="text-sm text-gray-400 mt-1">No matching requests in your zone</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {requests.map(req => <RequestCard key={req._id} request={req} />)}
        </div>
      )}
    </div>
  );
}
