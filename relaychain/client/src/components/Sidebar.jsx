import React from 'react';
import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Sidebar() {
  const { user } = useAuth();
  const role = user?.role || 'worker';

  const canSee = (...roles) => roles.includes(role);

  const NavItem = ({ to, label, icon }) => (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150 ${
          isActive
            ? 'bg-brand-500 text-white shadow-sm shadow-brand-500/30'
            : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 hover:text-gray-900 dark:hover:text-white'
        }`
      }
    >
      <span className="text-base leading-none">{icon}</span>
      {label}
    </NavLink>
  );

  const SectionLabel = ({ children }) => (
    <div className="text-[10px] font-bold text-gray-400 dark:text-gray-600 uppercase tracking-wider px-3 pt-4 pb-1">
      {children}
    </div>
  );

  return (
    <aside className="hidden md:flex fixed left-0 top-16 bottom-0 w-60 bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-r border-gray-200 dark:border-gray-800 flex-col py-4 z-20 transition-all">
      <nav className="flex flex-col gap-0.5 px-3 flex-1 overflow-y-auto">
        {/* Always visible */}
        <SectionLabel>Main</SectionLabel>
        <NavItem to="/dashboard" label="Dashboard" icon="🏠" />
        <NavItem to="/submit" label="Submit Request" icon="📝" />
        <NavItem to="/my-requests" label="My Requests" icon="📋" />
        <NavItem to="/all-requests" label="All Requests" icon="📂" />

        {/* Coordinator + Admin */}
        {canSee('coordinator', 'admin') && (
          <>
            <SectionLabel>Coordination</SectionLabel>
            <NavItem to="/coordinator" label="Coordinator Panel" icon="🛡️" />
          </>
        )}

        {/* Admin only */}
        {canSee('admin') && (
          <>
            <SectionLabel>Administration</SectionLabel>
            <NavItem to="/admin" label="Admin Dashboard" icon="📊" />
          </>
        )}

        {/* Everyone */}
        <SectionLabel>Communication</SectionLabel>
        <NavItem to="/alerts" label="Emergency Alerts" icon="🚨" />
        <NavItem to="/chat" label="Team Chat" icon="💬" />

        <SectionLabel>Insights</SectionLabel>
        <NavItem to="/analytics" label="Analytics" icon="📈" />
      </nav>

      <div className="px-4 pb-2 border-t border-gray-100 dark:border-gray-800 pt-4">
        <div className="text-xs text-gray-400 dark:text-gray-600 text-center">
          Zone: <span className="font-semibold text-gray-600 dark:text-gray-400">{user?.zone || '—'}</span>
        </div>
      </div>
    </aside>
  );
}
