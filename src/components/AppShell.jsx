import { NavLink, useNavigate } from 'react-router-dom';
import { LayoutDashboard, PlusCircle, Compass, LogOut } from 'lucide-react';
import { useApp } from '../context/AppContext';

export default function AppShell({ children }) {
  const { user, logout } = useApp();
  const navigate = useNavigate();

  if (!user) {
    navigate('/login');
    return null;
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="logo">
          <Compass size={20} color="#0071e3" />
          ListReel
        </div>
        <nav className="sidebar-nav">
          <NavLink to="/app" end className={({ isActive }) => (isActive ? 'active' : '')}>
            <LayoutDashboard size={18} /> Dashboard
          </NavLink>
          <NavLink to="/app/create" className={({ isActive }) => (isActive ? 'active' : '')}>
            <PlusCircle size={18} /> New tour
          </NavLink>
        </nav>
        <div style={{ position: 'absolute', bottom: 24, left: 16, right: 16 }}>
          <p style={{ fontSize: 12, color: '#6e6e73', padding: '0 8px 8px' }}>{user.name}</p>
          <button
            type="button"
            className="btn btn-ghost"
            style={{ width: '100%', justifyContent: 'flex-start', color: '#6e6e73' }}
            onClick={() => { logout(); navigate('/'); }}
          >
            <LogOut size={16} /> Sign out
          </button>
        </div>
      </aside>
      <main className="main">{children}</main>
    </div>
  );
}
