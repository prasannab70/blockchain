import React, { useEffect, useState, useCallback } from 'react';
import { useAuth, API } from '../context/AuthContext';
import { io } from 'socket.io-client';

const SEVERITY_CONFIG = {
  extreme: { label: 'Extreme', bg: 'bg-red-100 dark:bg-red-900/30', text: 'text-red-700 dark:text-red-300', border: 'border-l-red-500', icon: '🔴' },
  high:    { label: 'High',    bg: 'bg-orange-100 dark:bg-orange-900/30', text: 'text-orange-700 dark:text-orange-300', border: 'border-l-orange-500', icon: '🟠' },
  medium:  { label: 'Medium',  bg: 'bg-yellow-100 dark:bg-yellow-900/30', text: 'text-yellow-700 dark:text-yellow-300', border: 'border-l-yellow-500', icon: '🟡' },
  info:    { label: 'Info',    bg: 'bg-blue-100 dark:bg-blue-900/30', text: 'text-blue-700 dark:text-blue-300', border: 'border-l-blue-500', icon: '🔵' },
};

function timeAgo(dateStr) {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  const days = Math.floor(hrs / 24);
  return `${days}d ago`;
}

export default function EmergencyAlerts() {
  const { user, token } = useAuth();
  const isAdmin = user?.role === 'admin';
  const [alerts, setAlerts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null);

  // Send form state (admin only)
  const [message, setMessage] = useState('');
  const [severity, setSeverity] = useState('high');
  const [sending, setSending] = useState(false);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3500);
  };

  // Load alerts on mount
  const fetchAlerts = useCallback(async () => {
    try {
      setLoading(true);
      const res = await API.get('/alerts');
      setAlerts(res.data.alerts || []);
    } catch (err) {
      console.error('Failed to fetch alerts:', err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { fetchAlerts(); }, [fetchAlerts]);

  // Listen for real-time alerts via socket
  useEffect(() => {
    if (!token) return;
    const socket = io('/', { auth: { token }, transports: ['websocket', 'polling'] });

    socket.on('new_alert', (alert) => {
      setAlerts(prev => {
        // Avoid duplicates
        if (prev.some(a => a._id === alert._id)) return prev;
        return [alert, ...prev];
      });
    });

    return () => socket.disconnect();
  }, [token]);

  // Send alert (admin only)
  const handleSendAlert = async () => {
    if (!message.trim()) return;
    setSending(true);
    try {
      const res = await API.post('/admin/broadcast', {
        message: message.trim(),
        severity,
        zones: ['all'],
        targetRole: 'all',
      });
      if (res.data.success) {
        // Add to top (if not already added by socket)
        setAlerts(prev => {
          if (prev.some(a => a._id === res.data.alert._id)) return prev;
          return [res.data.alert, ...prev];
        });
        setMessage('');
        showToast('Alert sent to all users!');
      }
    } catch (err) {
      showToast(err.response?.data?.message || 'Failed to send alert', 'error');
    } finally {
      setSending(false);
    }
  };

  // Acknowledge alert
  const handleAcknowledge = async (alertId) => {
    try {
      await API.post(`/alerts/${alertId}/acknowledge`);
      showToast('Alert acknowledged');
    } catch (err) {
      console.error('Acknowledge failed:', err.message);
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
        <h1 className="page-header">🚨 Emergency Alerts</h1>
        <p className="page-subheader">Real-time alerts from coordinators and administrators</p>
      </div>

      {/* Admin Send Form */}
      {isAdmin && (
        <div className="card space-y-4 border-2 border-red-200 dark:border-red-800/50">
          <h2 className="font-bold text-gray-900 dark:text-white flex items-center gap-2">
            <span>📢</span> Send Emergency Alert
          </h2>
          <p className="text-sm text-gray-500 dark:text-gray-400">This alert will be sent to ALL connected users in real-time.</p>

          <div className="form-group">
            <label htmlFor="alert-message">Alert Message</label>
            <textarea
              id="alert-message"
              rows={3}
              className="resize-none"
              placeholder="Enter emergency alert message..."
              value={message}
              onChange={e => setMessage(e.target.value)}
            />
          </div>

          <div className="form-group">
            <label>Severity</label>
            <div className="flex gap-2 mt-1">
              {Object.entries(SEVERITY_CONFIG).map(([key, cfg]) => (
                <button
                  key={key}
                  onClick={() => setSeverity(key)}
                  className={`px-3 py-2 rounded-lg text-sm font-semibold transition-all border-2 ${
                    severity === key
                      ? `${cfg.bg} ${cfg.text} border-current`
                      : 'border-gray-200 dark:border-gray-600 text-gray-500 dark:text-gray-400 hover:border-gray-300'
                  }`}
                >
                  {cfg.icon} {cfg.label}
                </button>
              ))}
            </div>
          </div>

          <button
            id="send-alert"
            onClick={handleSendAlert}
            disabled={!message.trim() || sending}
            className="btn-danger"
          >
            {sending ? <><span className="spinner border-white" /> Sending...</> : '🚨 Send Alert to All Users'}
          </button>
        </div>
      )}

      {/* Alerts List */}
      <div>
        <h2 className="font-bold text-gray-800 dark:text-white text-lg mb-4">
          Alert History ({alerts.length})
        </h2>

        {loading ? (
          <div className="flex justify-center py-16"><span className="spinner spinner-lg border-brand-500" /></div>
        ) : alerts.length === 0 ? (
          <div className="card text-center py-12">
            <div className="text-5xl mb-3">🔔</div>
            <p className="font-semibold text-gray-700 dark:text-gray-300">No alerts yet</p>
            <p className="text-sm text-gray-400 mt-1">Emergency alerts will appear here in real-time</p>
          </div>
        ) : (
          <div className="space-y-3">
            {alerts.map(alert => {
              const cfg = SEVERITY_CONFIG[alert.severity] || SEVERITY_CONFIG.info;
              return (
                <div key={alert._id} className={`card border-l-4 ${cfg.border} animate-fade-in`}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={`badge ${cfg.bg} ${cfg.text}`}>
                          {cfg.icon} {cfg.label}
                        </span>
                        <span className="text-xs text-gray-400">{timeAgo(alert.createdAt)}</span>
                      </div>
                      <p className="text-gray-900 dark:text-white font-medium">{alert.message}</p>
                      <div className="flex items-center gap-3 mt-2 text-xs text-gray-400">
                        <span>By: {alert.sentBy?.name || 'System'}</span>
                        {alert.zones && alert.zones[0] !== 'all' && (
                          <span>Zones: {alert.zones.join(', ')}</span>
                        )}
                        <span>{new Date(alert.createdAt).toLocaleString()}</span>
                      </div>
                    </div>
                    <button
                      onClick={() => handleAcknowledge(alert._id)}
                      className="btn-sm bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600"
                    >
                      ✓ Acknowledge
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
