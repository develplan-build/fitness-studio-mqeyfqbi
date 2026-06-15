import React, { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, Users, Calendar, Bell, FileText, 
  CreditCard, Folder, Clock, Settings, Dumbbell, X, Sun, Moon
} from 'lucide-react';
import { HAS_BACKEND } from '../config';

const NAV_ITEMS = [
  { path: '/app', label: 'Dashboard', icon: LayoutDashboard },
  { path: '/app/members', label: 'CRM Clienti', icon: Users },
  { path: '/app/bookings', label: 'Prenotazioni', icon: Calendar },
  { path: '/app/schedules', label: 'Turni Staff', icon: Clock },
  { path: '/app/billing', label: 'Fatturazione', icon: CreditCard },
  { path: '/app/documents', label: 'Documenti', icon: Folder },
  { path: '/app/reports', label: 'Report PDF', icon: FileText },
  { path: '/app/notifications', label: 'Notifiche', icon: Bell },
];

export function Layout({ theme, toggleTheme }: { theme: string, toggleTheme: () => void }) {
  const [showBanner, setShowBanner] = useState(!HAS_BACKEND);
  const location = useLocation();
  
  const currentTitle = NAV_ITEMS.find(item => item.path === location.pathname)?.label || 'Impostazioni';

  return (
    <div className="app-container">
      <aside className="sidebar">
        <div className="sidebar-header">
          <Dumbbell className="sidebar-logo" size={28} />
          <span className="sidebar-title">FitStudio</span>
        </div>
        <nav className="sidebar-nav">
          {NAV_ITEMS.map((item) => (
            <NavLink 
              key={item.path} 
              to={item.path} 
              end={item.path === '/app'}
              className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}
            >
              <item.icon size={20} />
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-nav" style={{ flex: 'none', borderTop: '1px solid var(--border)' }}>
          <NavLink to="/app/settings" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <Settings size={20} />
            Impostazioni
          </NavLink>
        </div>
      </aside>

      <main className="main-content">
        {showBanner && (
          <div className="demo-banner">
            <span>Modalità demo - i dati sono locali. Scarica il codice e segui il README per attivare backend e database reali.</span>
            <button onClick={() => setShowBanner(false)} style={{ color: 'inherit', marginLeft: 'auto' }}><X size={16} /></button>
          </div>
        )}
        
        <header className="top-header">
          <h1 className="header-title">{currentTitle}</h1>
          <div className="header-actions">
            <button onClick={toggleTheme} className="btn btn-secondary" style={{ padding: '8px' }}>
              {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <div style={{ width: 40, height: 40, borderRadius: '50%', backgroundColor: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'white' }}>
              AD
            </div>
          </div>
        </header>

        <div className="page-content">
          <Outlet />
        </div>
      </main>
    </div>
  );
}