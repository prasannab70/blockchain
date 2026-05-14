import React, { useEffect, useState, useCallback } from 'react';
import { useAuth, API } from '../context/AuthContext';
import RequestCard from '../components/RequestCard';

export default function CoordinatorPanel() {
  const { user } = useAuth();
  const [requests, setRequests] = useState([]);
  const [team, setTeam] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionLoading, setActionLoading] = useState({});
  const [toast, setToast] = useState(null);
  const [assignModal, setAssignModal] = useState(null);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const load = useCallback(async () => {
    try {
      setLoading(true);
      const [reqRes, teamRes] = await Promise.all([
        API.get('/coordinator/pending'),
        API.get('/coordinator/teams'),
      ]);
      setRequests(reqRes.data.requests || []);
      setTeam(teamRes.data.team || []);
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to load', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const handleVerify = async (id) => {
    setActionLoading(p => ({ ...p, [id]: 'verify' }));
    try {
      const res = await API.post(`/coordinator/verify/${id}`);
      setRequests(prev => prev.filter(r => r._id !== id));
      showToast(`✅ Verified! TX: ${res.data.txHash?.slice(0, 20)}...`);
    } catch (err) {
      showToast(err.response?.data?.message || 'Verification failed', 'error');
    } finally {
      setActionLoading(p => ({ ...p, [id]: null }));
    }
  };

  const handleReject = async (id) => {
    setActionLoading(p => ({ ...p, [id]: 'reject' }));
    try {
      await API.post(`/coordinator/reject/${id}`);
      setRequests(prev => prev.filter(r => r._id !== id));
      showToast('Request rejected.');
    } catch (err) {
      showToast(err.response?.data?.message || 'Rejection failed', 'error');
    } finally {
      setActionLoading(p => ({ ...p, [id]: null }));
    }
  };

  const handleAssign = async (requestId, workerId) => {
    try {
      await API.post('/coordinator/assign', { requestId, workerId });
      showToast('Worker assigned successfully!');
      setAssignModal(null);
      load();
    } catch (err) {
      showToast(err.response?.data?.message || 'Assignment failed', 'error');
    }
  };

  return (
    <div className="space-y-6">
      {toast && (
        <div className={`fixed top-20 right-4 z-50 px-4 py-3 rounded-xl shadow-lg text-sm font-medium text-white animate-slide-in-right ${toast.type === 'error' ? 'bg-red-500' : 'bg-green-500'}`}>
          {toast.msg}
        </div>
      )}

      <div>
        <h1 className="page-header">Coordinator Panel</h1>
        <p className="page-subheader">Zone: {user?.zone} · {requests.length} pending request{requests.length !== 1 ? 's' : ''}</p>
      </div>

      {/* Pending Requests */}
      <section>
        <h2 className="font-bold text-gray-800 dark:text-white text-lg mb-4">Pending Requests</h2>
        {loading ? (
          <div className="flex justify-center py-16"><span className="spinner spinner-lg border-brand-500" /></div>
        ) : requests.length === 0 ? (
          <div className="card text-center py-12">
            <div className="text-5xl mb-3">🎉</div>
            <p className="font-semibold text-gray-700 dark:text-gray-300">All clear! No pending requests.</p>
            <p className="text-sm text-gray-400 mt-1">All requests in your zone have been processed.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {requests.map(req => (
              <div key={req._id} className="flex flex-col h-full gap-3">
                <div className="flex-1">
                  <RequestCard
                    request={req}
                    showActions={true}
                    loading={!!actionLoading[req._id]}
                    onVerify={handleVerify}
                    onReject={handleReject}
                  />
                </div>
                <button
                  onClick={() => setAssignModal(req._id)}
                  className="btn-secondary btn-sm w-full shadow-sm"
                >
                  👥 Assign Worker
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Team members */}
      <section>
        <h2 className="font-bold text-gray-800 dark:text-white text-lg mb-4">Team in Zone {user?.zone}</h2>
        {team.length === 0 ? (
          <div className="card text-center py-8 text-gray-400">No team members found in this zone.</div>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead><tr><th>Name</th><th>Role</th><th>Email</th><th>Status</th></tr></thead>
              <tbody>
                {team.map(member => (
                  <tr key={member._id}>
                    <td className="font-medium">{member.name}</td>
                    <td><span className="badge bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300">{member.role}</span></td>
                    <td className="text-gray-500">{member.email}</td>
                    <td><span className={`badge ${member.isActive ? 'badge-low' : 'badge-rejected'}`}>{member.isActive ? 'Active' : 'Inactive'}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Assign modal */}
      {assignModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-6 w-full max-w-sm">
            <h3 className="font-bold text-gray-900 dark:text-white mb-4">Assign Worker</h3>
            <div className="space-y-2 max-h-60 overflow-y-auto">
              {team.filter(m => ['worker','volunteer'].includes(m.role)).map(member => (
                <button key={member._id}
                  onClick={() => handleAssign(assignModal, member._id)}
                  className="w-full text-left px-4 py-3 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition flex items-center gap-3"
                >
                  <div className="w-8 h-8 rounded-full bg-brand-100 dark:bg-brand-900/30 flex items-center justify-center text-brand-600 font-bold text-sm">{member.name[0]}</div>
                  <div><p className="font-medium text-gray-800 dark:text-gray-100 text-sm">{member.name}</p><p className="text-xs text-gray-400">{member.role}</p></div>
                </button>
              ))}
            </div>
            <button onClick={() => setAssignModal(null)} className="btn-secondary w-full mt-4">Cancel</button>
          </div>
        </div>
      )}
    </div>
  );
}
