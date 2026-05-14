import React, { useEffect, useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import { OfflineProvider } from './context/OfflineContext';
import { io } from 'socket.io-client';

import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import OfflineBanner from './components/OfflineBanner';

import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import SubmitRequest from './pages/SubmitRequest';
import MyRequests from './pages/MyRequests';
import AllRequests from './pages/AllRequests';
import CoordinatorPanel from './pages/CoordinatorPanel';
import AdminDashboard from './pages/AdminDashboard';
import EmergencyAlerts from './pages/EmergencyAlerts';
import TeamChat from './pages/TeamChat';
import Analytics from './pages/Analytics';

// Protected route wrapper
function ProtectedRoute({ children, roles }) {
  const { isAuthenticated, loading, user } = useAuth();
  if (loading) return <div className="flex items-center justify-center min-h-screen"><span className="spinner spinner-lg border-brand-500" /></div>;
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(user?.role)) return <Navigate to="/dashboard" replace />;
  return children;
}

// App shell with socket + layout
function AppShell() {
  const { isAuthenticated, user, token } = useAuth();
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem('rc_dark');
    return saved ? saved === 'true' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  });
  const [alerts, setAlerts] = useState([]);
  const [socket, setSocket] = useState(null);

  // Apply dark mode class
  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
    localStorage.setItem('rc_dark', darkMode);
  }, [darkMode]);

  // Setup socket
  useEffect(() => {
    if (!isAuthenticated || !token) return;
    const s = io('/', { auth: { token }, transports: ['websocket', 'polling'] });

    s.on('connect', () => {
      if (user?.zone) s.emit('join_zone', user.zone);
    });

    const addAlert = (type, data) => {
      setAlerts(prev => [{
        type,
        message: data.message || (type === 'new_request' ? `New ${data.request?.type} request in ${data.request?.zone}` : type === 'request_verified' ? `Request verified! TX: ${data.txHash?.slice(0,16)}...` : type === 'request_rejected' ? 'Your request was rejected.' : type === 'admin_broadcast' ? `📢 ${data.message}` : type === 'emergency_alert' ? `🚨 ${data.message}` : type === 'new_alert' ? `🚨 ${data.message}` : type === 'task_assigned' ? `Task assigned to you by ${data.assignedBy}` : 'New notification'),
        data,
        timestamp: data.timestamp || new Date().toISOString(),
      }, ...prev].slice(0, 50));
    };

    ['new_request','request_verified','request_rejected','admin_broadcast','emergency_alert','new_alert','task_assigned'].forEach(ev => {
      s.on(ev, (data) => addAlert(ev, data));
    });

    setSocket(s);
    return () => s.disconnect();
  }, [isAuthenticated, token, user?.zone]);

  const toggleDark = () => setDarkMode(d => !d);
  const clearAlerts = () => setAlerts([]);

  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <>
      <OfflineBanner />
      <Navbar alerts={alerts} onClearAlerts={clearAlerts} darkMode={darkMode} toggleDark={toggleDark} />
      <Sidebar />
      <div className="pt-16 md:pl-60 min-h-screen flex flex-col overflow-x-hidden">
        <main className="flex-1 w-full max-w-full p-4 md:p-6 lg:p-8 mx-auto">
          <Routes>
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
            <Route path="/submit" element={<ProtectedRoute><SubmitRequest /></ProtectedRoute>} />
            <Route path="/my-requests" element={<ProtectedRoute><MyRequests /></ProtectedRoute>} />
            <Route path="/all-requests" element={<ProtectedRoute><AllRequests /></ProtectedRoute>} />
            <Route path="/coordinator" element={<ProtectedRoute roles={['coordinator','admin']}><CoordinatorPanel /></ProtectedRoute>} />
            <Route path="/admin" element={<ProtectedRoute roles={['admin']}><AdminDashboard /></ProtectedRoute>} />
            <Route path="/alerts" element={<ProtectedRoute><EmergencyAlerts /></ProtectedRoute>} />
            <Route path="/chat" element={<ProtectedRoute><TeamChat /></ProtectedRoute>} />
            <Route path="/analytics" element={<ProtectedRoute><Analytics /></ProtectedRoute>} />
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
          </Routes>
        </main>
      </div>
    </>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <OfflineProvider>
          <AppShell />
        </OfflineProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
