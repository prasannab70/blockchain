import React, { useEffect, useState } from 'react';
import { useAuth, API } from '../context/AuthContext';
import { useOffline } from '../context/OfflineContext';
import MapView from '../components/MapView';
import RequestCard from '../components/RequestCard';
import { Link } from 'react-router-dom';

function StatCard({ label, value, color, icon }) {
  return (
    <div className="stat-card">
      <div className="flex items-center justify-between mb-2">
        <span className="text-2xl">{icon}</span>
        <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${color}`}>{label}</span>
      </div>
      <div className="stat-value">{value ?? <span className="spinner spinner-lg border-gray-300" />}</div>
    </div>
  );
}

export default function Dashboard() {
  const { user } = useAuth();
  const { isOnline } = useOffline();
  const [stats, setStats] = useState(null);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        setLoading(true);
        const [reqRes] = await Promise.all([
          API.get('/requests?limit=5'),
        ]);
        setRequests(reqRes.data.requests || []);
        const total = reqRes.data.pagination?.total || 0;
        // Build basic stats from requests list
        const allReqs = await API.get('/requests?limit=1000');
        const all = allReqs.data.requests || [];
        setStats({
          total: all.length,
          pending: all.filter(r => r.status === 'pending').length,
          verified: all.filter(r => r.status === 'verified').length,
          rejected: all.filter(r => r.status === 'rejected').length,
        });
      } catch (err) {
        console.error('Dashboard load error:', err.message);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="page-header">Welcome back, {user?.name?.split(' ')[0]} 👋</h1>
        <p className="page-subheader">Zone: {user?.zone} · Role: {user?.role} · {isOnline ? '🟢 Connected' : '🔴 Offline'}</p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total" value={stats?.total} color="bg-blue-100 text-blue-700" icon="📋" />
        <StatCard label="Pending" value={stats?.pending} color="bg-yellow-100 text-yellow-700" icon="⏳" />
        <StatCard label="Verified" value={stats?.verified} color="bg-green-100 text-green-700" icon="✅" />
        <StatCard label="Rejected" value={stats?.rejected} color="bg-red-100 text-red-700" icon="❌" />
      </div>

      {/* Map */}
      <div className="card p-0 flex flex-col overflow-hidden max-w-full">
        <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
          <h2 className="font-bold text-gray-900 dark:text-white">Live Request Map</h2>
          <span className="text-xs text-gray-400">{requests.length} requests shown</span>
        </div>
        <div className="p-4 w-full overflow-hidden relative">
          <MapView requests={requests} />
        </div>
      </div>

      {/* Recent requests */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-bold text-gray-900 dark:text-white text-lg">Recent Requests</h2>
          <Link to="/submit" className="btn-primary btn-sm">+ New Request</Link>
        </div>
        {loading ? (
          <div className="flex justify-center py-12"><span className="spinner spinner-lg border-brand-500" /></div>
        ) : requests.length === 0 ? (
          <div className="card text-center py-12">
            <div className="text-5xl mb-3">📭</div>
            <p className="text-gray-500 dark:text-gray-400 font-medium">No requests yet</p>
            <p className="text-gray-400 dark:text-gray-500 text-sm mt-1">Submit your first relief request to get started</p>
            <Link to="/submit" className="btn-primary mt-4 inline-flex">Submit Request</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {requests.map(req => <RequestCard key={req._id} request={req} />)}
          </div>
        )}
      </div>
    </div>
  );
}
