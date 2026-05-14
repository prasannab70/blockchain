import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useOffline } from '../context/OfflineContext';
import AlertPanel from './AlertPanel';

const roleColors = {
  admin: 'bg-purple-100 text-purple-700',
  coordinator: 'bg-blue-100 text-blue-700',
  ngo: 'bg-teal-100 text-teal-700',
  hospital: 'bg-red-100 text-red-700',
  worker: 'bg-gray-100 text-gray-700',
  volunteer: 'bg-green-100 text-green-700',
};

export default function Navbar({ alerts, onClearAlerts, darkMode, toggleDark }) {
  const { user, logout } = useAuth();
  const { isOnline } = useOffline();
  const [showAlerts, setShowAlerts] = useState(false);

  const unread = alerts.length;

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-30 h-16 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 flex items-center px-4 gap-4 shadow-sm transition-colors">
        {/* Logo */}
        <div className="flex items-center gap-2 min-w-[200px]">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-brand-500 to-brand-700 flex items-center justify-center">
            <span className="text-white font-bold text-sm">RC</span>
          </div>
          <span className="font-bold text-lg text-gray-900 dark:text-white tracking-tight">RelayChain</span>
        </div>

        <div className="flex-1" />

        {/* Status dot */}
        <div className="hidden sm:flex items-center gap-1.5 text-xs font-medium">
          <div className={`w-2 h-2 rounded-full ${isOnline ? 'bg-green-400 animate-pulse-slow' : 'bg-orange-500'}`} />
          <span className={isOnline ? 'text-green-600 dark:text-green-400' : 'text-orange-500'}>{isOnline ? 'Online' : 'Offline'}</span>
        </div>

        {/* Dark mode toggle */}
        <button
          id="dark-mode-toggle"
          onClick={toggleDark}
          className="p-2 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800 transition"
          title="Toggle dark mode"
        >
          {darkMode
            ? <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m8.66-9h-1M4.34 12h-1m15.07-6.07l-.71.71M6.34 17.66l-.71.71m12.73 0l-.71-.71M6.34 6.34l-.71-.71M12 5a7 7 0 000 14A7 7 0 0012 5z" /></svg>
            : <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" /></svg>
          }
        </button>

        {/* Alert bell */}
        <button
          id="alert-bell"
          onClick={() => setShowAlerts((v) => !v)}
          className="relative p-2 rounded-lg text-gray-500 hover:text-gray-900 hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800 transition"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg>
          {unread > 0 && (
            <span className="absolute top-1 right-1 w-4 h-4 bg-red-500 text-white text-xs rounded-full flex items-center justify-center font-bold">{unread > 9 ? '9+' : unread}</span>
          )}
        </button>

        {/* User info */}
        {user && (
          <div className="flex items-center gap-2">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-semibold text-gray-800 dark:text-gray-100 leading-none">{user.name}</p>
              <span className={`text-xs rounded-full px-1.5 py-0.5 font-medium ${roleColors[user.role] || 'bg-gray-100 text-gray-700'}`}>{user.role}</span>
            </div>
            <button
              id="logout-btn"
              onClick={logout}
              className="p-2 rounded-lg text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 transition"
              title="Logout"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
            </button>
          </div>
        )}
      </nav>

      {showAlerts && (
        <AlertPanel
          alerts={alerts}
          onClose={() => setShowAlerts(false)}
          onClear={() => { onClearAlerts(); setShowAlerts(false); }}
        />
      )}
    </>
  );
}
