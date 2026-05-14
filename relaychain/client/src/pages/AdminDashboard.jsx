import React, { useEffect, useState, useCallback } from 'react';
import { useAuth, API } from '../context/AuthContext';
import { PieChart, Pie, Cell, LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from 'recharts';

const COLORS = ['#F97316','#EF4444','#3B82F6','#22C55E','#8B5CF6'];

function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div className={`fixed top-20 right-4 z-50 px-4 py-3 rounded-xl shadow-lg text-sm font-medium text-white animate-slide-in-right ${toast.type === 'error' ? 'bg-red-500' : 'bg-green-500'}`}>
      {toast.msg}
    </div>
  );
}

export default function AdminDashboard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [auditLogs, setAuditLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);
  const [broadcastMsg, setBroadcastMsg] = useState('');
  const [broadcasting, setBroadcasting] = useState(false);
  const [activeTab, setActiveTab] = useState('overview');

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const [statsRes, usersRes, logsRes] = await Promise.all([
        API.get('/admin/stats'),
        API.get('/admin/users'),
        API.get('/admin/auditlog'),
      ]);
      setStats(statsRes.data.stats);
      setUsers(usersRes.data.users || []);
      setAuditLogs(logsRes.data.logs || []);
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to load admin data', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const toggleUser = async (id) => {
    try {
      const res = await API.patch(`/admin/users/${id}/toggle`);
      setUsers(prev => prev.map(u => u._id === id ? res.data.user : u));
      showToast(res.data.message);
    } catch (err) {
      showToast(err.response?.data?.message || 'Toggle failed', 'error');
    }
  };

  const sendBroadcast = async () => {
    if (!broadcastMsg.trim()) return;
    setBroadcasting(true);
    try {
      await API.post('/admin/broadcast', { message: broadcastMsg, severity: 'warning' });
      showToast('Broadcast sent to all users!');
      setBroadcastMsg('');
    } catch (err) {
      showToast(err.response?.data?.message || 'Broadcast failed', 'error');
    } finally {
      setBroadcasting(false);
    }
  };

  const exportCSV = () => {
    window.open('/api/admin/export', '_blank');
  };

  const tabs = [
    { id: 'overview', label: '📊 Overview' },
    { id: 'users',    label: '👥 Users' },
    { id: 'auditlog', label: '📜 Audit Log' },
    { id: 'broadcast',label: '📢 Broadcast' },
  ];

  if (loading) return (
    <div className="flex justify-center items-center min-h-[60vh]">
      <span className="spinner spinner-lg border-brand-500" />
    </div>
  );

  return (
    <div className="space-y-6">
      <Toast toast={toast} />
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="page-header">Admin Dashboard</h1>
          <p className="page-subheader">Full system overview and management</p>
        </div>
        <button onClick={exportCSV} className="btn-secondary">⬇️ Export CSV</button>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-xl w-fit flex-wrap">
        {tabs.map(tab => (
          <button key={tab.id} id={`tab-${tab.id}`}
            onClick={() => setActiveTab(tab.id)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${activeTab === tab.id ? 'bg-white dark:bg-gray-700 text-gray-900 dark:text-white shadow-sm' : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Overview tab */}
      {activeTab === 'overview' && stats && (
        <div className="space-y-6">
          {/* Stat cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label:'Total Requests', value: stats.totalRequests, icon:'📋', color:'bg-blue-50 dark:bg-blue-900/20 text-blue-600' },
              { label:'Pending',        value: stats.pendingCount,  icon:'⏳', color:'bg-yellow-50 dark:bg-yellow-900/20 text-yellow-600' },
              { label:'Verified',       value: stats.verifiedCount, icon:'✅', color:'bg-green-50 dark:bg-green-900/20 text-green-600' },
              { label:'Total Users',    value: stats.totalUsers,    icon:'👥', color:'bg-purple-50 dark:bg-purple-900/20 text-purple-600' },
            ].map(s => (
              <div key={s.label} className={`card ${s.color}`}>
                <div className="text-2xl mb-1">{s.icon}</div>
                <div className="text-3xl font-black text-gray-900 dark:text-white">{s.value ?? 0}</div>
                <div className="text-sm font-medium text-gray-500 dark:text-gray-400">{s.label}</div>
              </div>
            ))}
          </div>

          {/* Charts */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card flex flex-col">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">Requests by Type</h3>
              {stats.byType?.length > 0 ? (
                <div className="w-full h-[300px]">
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie data={stats.byType} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label={({name,percent}) => `${name} ${(percent*100).toFixed(0)}%`}>
                        {stats.byType.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                      </Pie>
                      <Tooltip />
                      <Legend />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              ) : <div className="h-40 flex items-center justify-center text-gray-400">No data yet</div>}
            </div>

            <div className="card flex flex-col">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">Requests Over Time</h3>
              {stats.overTime?.length > 0 ? (
                <div className="w-full h-[300px]">
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={stats.overTime} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <XAxis dataKey="date" tick={{ fontSize: 11 }} tickFormatter={v => v.slice(5)} />
                      <YAxis tick={{ fontSize: 11 }} />
                      <Tooltip />
                      <Line type="monotone" dataKey="count" stroke="#F97316" strokeWidth={3} dot={{ r: 4, fill: '#F97316' }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              ) : <div className="h-40 flex items-center justify-center text-gray-400">No data yet</div>}
            </div>
          </div>

          {/* Zone breakdown */}
          {stats.byZone?.length > 0 && (
            <div className="card">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">Requests by Zone</h3>
              <div className="space-y-4">
                {stats.byZone.map((z, i) => (
                  <div key={z.name} className="flex items-center gap-4">
                    <span className="text-sm font-medium text-gray-600 dark:text-gray-400 w-32 truncate">{z.name}</span>
                    <div className="flex-1 bg-gray-100 dark:bg-gray-700 rounded-full h-3">
                      <div className="h-3 rounded-full transition-all duration-500" style={{ width: `${(z.value / stats.totalRequests) * 100}%`, background: COLORS[i % COLORS.length] }} />
                    </div>
                    <span className="text-sm font-bold text-gray-700 dark:text-gray-300 w-12 text-right">{z.value}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Users tab */}
      {activeTab === 'users' && (
        <div className="card p-0">
          <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700 flex items-center justify-between">
            <h3 className="font-bold text-gray-900 dark:text-white">All Users ({users.length})</h3>
          </div>
          <div className="table-wrapper">
            <table>
              <thead><tr><th>Name</th><th>Email</th><th>Role</th><th>Zone</th><th>Status</th><th>Action</th></tr></thead>
              <tbody>
                {users.length === 0 ? (
                  <tr><td colSpan={6} className="text-center py-8 text-gray-400">No users found</td></tr>
                ) : users.map(u => (
                  <tr key={u._id}>
                    <td className="font-medium">{u.name}</td>
                    <td className="text-gray-500 text-xs">{u.email}</td>
                    <td><span className="badge bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">{u.role}</span></td>
                    <td className="text-gray-500">{u.zone}</td>
                    <td><span className={`badge ${u.isActive ? 'badge-low' : 'badge-rejected'}`}>{u.isActive ? 'Active' : 'Inactive'}</span></td>
                    <td>
                      <button id={`toggle-user-${u._id}`}
                        onClick={() => toggleUser(u._id)}
                        className={`btn-sm ${u.isActive ? 'btn-danger' : 'btn-success'}`}
                        disabled={u._id === user?._id}
                      >
                        {u.isActive ? 'Deactivate' : 'Activate'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Audit log tab */}
      {activeTab === 'auditlog' && (
        <div className="card p-0">
          <div className="px-6 py-4 border-b border-gray-100 dark:border-gray-700">
            <h3 className="font-bold text-gray-900 dark:text-white">Blockchain Audit Log ({auditLogs.length})</h3>
          </div>
          <div className="table-wrapper">
            <table>
              <thead><tr><th>Action</th><th>Request Type</th><th>Performed By</th><th>TX Hash</th><th>Time</th></tr></thead>
              <tbody>
                {auditLogs.length === 0 ? (
                  <tr><td colSpan={5} className="text-center py-8 text-gray-400">No audit logs yet</td></tr>
                ) : auditLogs.map(log => (
                  <tr key={log._id}>
                    <td><span className={`badge ${log.action === 'verified' ? 'badge-verified' : log.action === 'rejected' ? 'badge-rejected' : 'badge-pending'}`}>{log.action}</span></td>
                    <td className="capitalize">{log.requestId?.type?.replace(/_/g,' ') || '—'}</td>
                    <td className="font-medium">{log.performedBy?.name || '—'}</td>
                    <td>
                      {log.txHash ? (
                        <span className="font-mono text-xs text-green-600 dark:text-green-400 bg-green-50 dark:bg-green-900/20 px-2 py-0.5 rounded truncate block max-w-[140px]">
                          {log.txHash.slice(0,20)}…
                        </span>
                      ) : '—'}
                    </td>
                    <td className="text-gray-400 text-xs">{log.timestamp ? new Date(log.timestamp).toLocaleString() : '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Broadcast tab */}
      {activeTab === 'broadcast' && (
        <div className="card max-w-xl space-y-4">
          <h3 className="font-bold text-gray-900 dark:text-white">Send Emergency Broadcast</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">This message will be sent to ALL connected users in real-time.</p>
          <div className="form-group">
            <label htmlFor="broadcast-msg">Message</label>
            <textarea id="broadcast-msg" rows={4} className="resize-none" placeholder="Enter emergency broadcast message..."
              value={broadcastMsg} onChange={e => setBroadcastMsg(e.target.value)} />
          </div>
          <button id="send-broadcast" onClick={sendBroadcast} disabled={!broadcastMsg.trim() || broadcasting} className="btn-danger">
            {broadcasting ? <><span className="spinner border-white" /> Sending...</> : '📢 Send Broadcast to All Users'}
          </button>
        </div>
      )}
    </div>
  );
}
