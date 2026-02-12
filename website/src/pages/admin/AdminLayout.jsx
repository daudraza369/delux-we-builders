import { useState } from 'react';
import { Outlet, Link, useLocation, Navigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const navItems = [
  { to: '/admin', icon: 'dashboard', label: 'Dashboard' },
  { to: '/admin/gallery', icon: 'collections', label: 'Gallery Manager' },
  { to: '/admin/services', icon: 'design_services', label: 'Service Manager' },
  { to: '/admin/inquiries', icon: 'inbox', label: 'Inquiries' },
  { to: '/admin/settings', icon: 'settings', label: 'Settings' },
];

export function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { token, user, logout } = useAuth();
  const location = useLocation();

  if (!token) {
    return <Navigate to="/admin/login" replace state={{ from: location.pathname }} />;
  }

  return (
    <div className="min-h-screen bg-background-dark flex overflow-hidden">
      <aside
        className={`w-64 bg-surface-dark border-r border-white/5 flex-shrink-0 flex flex-col z-20 transition-transform md:transform-none ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        } fixed inset-y-0 left-0 md:static`}
      >
        <div className="h-20 flex items-center justify-between px-6 border-b border-white/5">
          <Link to="/admin" className="flex items-center gap-2">
            <div className="w-8 h-8 bg-primary/10 rounded border border-primary/30 flex items-center justify-center">
              <span className="material-icons-outlined text-primary text-sm">apartment</span>
            </div>
            <div>
              <span className="text-lg font-bold tracking-tight text-white block leading-none">DELUX WE</span>
              <span className="text-[0.6rem] uppercase tracking-[0.2em] text-slate-400 font-semibold">Admin</span>
            </div>
          </Link>
          <button
            className="md:hidden p-2 text-slate-400 hover:text-white"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          >
            <span className="material-icons-outlined">close</span>
          </button>
        </div>
        <nav className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
          {navItems.map(({ to, icon, label }) => (
            <Link
              key={to}
              to={to}
              onClick={() => setSidebarOpen(false)}
              className={`flex items-center gap-3 min-h-[44px] px-3 py-3 rounded-lg transition-colors ${
                location.pathname === to
                  ? 'bg-primary/10 text-primary'
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              <span className="material-icons-outlined text-xl">{icon}</span>
              <span className="font-medium text-sm">{label}</span>
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-white/5">
          <div className="flex items-center gap-3 p-2 rounded-lg">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-primary to-purple-600 flex items-center justify-center text-white font-bold text-xs">
              {user?.email?.slice(0, 2).toUpperCase() || 'AD'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">Admin User</p>
              <p className="text-xs text-slate-500 truncate">{user?.email}</p>
            </div>
            <button onClick={logout} className="p-1 text-slate-500 hover:text-white" aria-label="Logout">
              <span className="material-icons-outlined text-sm">logout</span>
            </button>
          </div>
        </div>
      </aside>
      <main className="flex-1 overflow-y-auto relative flex flex-col min-w-0">
        <header className="h-20 bg-surface-dark/50 backdrop-blur-md sticky top-0 z-10 border-b border-white/5 px-4 md:px-8 flex justify-between items-center">
          <button
            className="md:hidden min-h-[44px] min-w-[44px] flex items-center justify-center p-2 text-slate-400 hover:text-white rounded-lg"
            onClick={() => setSidebarOpen(true)}
            aria-label="Open menu"
          >
            <span className="material-icons-outlined">menu</span>
          </button>
          <h1 className="text-xl font-bold text-white">Admin Panel</h1>
        </header>
        <div className="p-4 md:p-8 max-w-7xl mx-auto w-full">
          <Outlet />
        </div>
      </main>
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-10 md:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}
    </div>
  );
}
