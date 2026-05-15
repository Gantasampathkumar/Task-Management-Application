import { useEffect, useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { BarChart3, CheckSquare, LogOut, Menu, Moon, Plus, Sun, User, X } from 'lucide-react';

import { useAuth } from '../hooks/useAuth';
import { getInitials } from '../utils/helpers';
import { Button } from './UI';

const navItems = [
  { label: 'Dashboard', icon: BarChart3, path: '/dashboard' },
  { label: 'Tasks', icon: CheckSquare, path: '/tasks' },
  { label: 'Create', icon: Plus, path: '/tasks/create' },
];

export const Navbar = ({ onMenu }) => {
  const { user, logout, isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [dark, setDark] = useState(() => localStorage.getItem('theme') === 'dark');
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle('dark', dark);
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  const handleLogout = () => {
    logout();
    setOpen(false);
    navigate('/login');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur dark:border-slate-800 dark:bg-slate-950/90">
      <div className="flex h-16 items-center justify-between px-4 lg:px-8">
        <div className="flex items-center gap-3">
          {isAuthenticated && (
            <Button variant="ghost" size="icon" className="lg:hidden" onClick={onMenu} aria-label="Open navigation">
              <Menu size={20} />
            </Button>
          )}
          <Link to="/" className="text-xl font-black tracking-tight">
            <span className="text-teal-600">Task</span>Flow
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="icon" onClick={() => setDark((value) => !value)} aria-label="Toggle theme">
            {dark ? <Sun size={19} /> : <Moon size={19} />}
          </Button>

          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setOpen((value) => !value)}
                className="flex items-center gap-2 rounded-lg border border-slate-200 px-2 py-1.5 text-sm font-semibold hover:bg-slate-50 dark:border-slate-800 dark:hover:bg-slate-900"
              >
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-teal-600 text-white">{getInitials(user?.name || 'User')}</span>
                <span className="hidden sm:inline">{user?.name}</span>
              </button>
              {open && (
                <div className="absolute right-0 mt-2 w-56 rounded-lg border border-slate-200 bg-white p-2 shadow-lg dark:border-slate-800 dark:bg-slate-900">
                  <div className="border-b border-slate-100 px-3 py-2 dark:border-slate-800">
                    <p className="font-semibold">{user?.name}</p>
                    <p className="truncate text-xs text-slate-500">{user?.email}</p>
                  </div>
                  <Link className="mt-2 flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-slate-100 dark:hover:bg-slate-800" to="/profile" onClick={() => setOpen(false)}>
                    <User size={16} /> Profile
                  </Link>
                  <button className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/40" onClick={handleLogout}>
                    <LogOut size={16} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link className="rounded-lg px-3 py-2 text-sm font-semibold text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-800" to="/login">Login</Link>
              <Link className="rounded-lg bg-teal-600 px-3 py-2 text-sm font-semibold text-white hover:bg-teal-700" to="/register">Register</Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export const Sidebar = ({ isOpen, onClose }) => (
  <>
    {isOpen && <div className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden" onClick={onClose} />}
    <aside className={`fixed inset-y-0 left-0 z-50 w-72 border-r border-slate-200 bg-white p-4 transition-transform dark:border-slate-800 dark:bg-slate-950 lg:sticky lg:top-16 lg:z-20 lg:h-[calc(100vh-4rem)] lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'}`}>
      <div className="mb-6 flex items-center justify-between lg:hidden">
        <span className="text-lg font-black"><span className="text-teal-600">Task</span>Flow</span>
        <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close navigation"><X size={20} /></Button>
      </div>
      <nav className="space-y-1">
        {navItems.map(({ label, icon: Icon, path }) => (
          <NavLink
            key={path}
            to={path}
            onClick={onClose}
            className={({ isActive }) => `flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-semibold transition ${isActive ? 'bg-teal-600 text-white shadow-sm' : 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-slate-900'}`}
          >
            <Icon size={18} /> {label}
          </NavLink>
        ))}
      </nav>
    </aside>
  </>
);

export const DashboardLayout = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="app-shell">
      <Navbar onMenu={() => setSidebarOpen(true)} />
      <div className="flex">
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
        <main className="min-w-0 flex-1 px-4 py-6 sm:px-6 lg:px-8">{children}</main>
      </div>
    </div>
  );
};
