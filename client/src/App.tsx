import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { HAS_BACKEND, INTERCOM_APP_ID } from './config';
import { Layout } from './components/Layout';
import { Landing } from './pages/Landing';
import { Dashboard } from './pages/Dashboard';
import { Members } from './pages/Members';
import { Bookings } from './pages/Bookings';

// Placeholder per le altre pagine
const Placeholder = ({ title }: { title: string }) => (
  <div className="card empty-state">
    <h2 className="empty-state-title">{title}</h2>
    <p>Questa sezione è in costruzione.</p>
  </div>
);

function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    if (INTERCOM_APP_ID && window.Intercom) {
      window.Intercom('boot', { app_id: INTERCOM_APP_ID });
    }
  }, []);

  const toggleTheme = () => setTheme(t => t === 'dark' ? 'light' : 'dark');

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/app" element={<Layout theme={theme} toggleTheme={toggleTheme} />}>
          <Route index element={<Dashboard />} />
          <Route path="members" element={<Members />} />
          <Route path="bookings" element={<Bookings />} />
          <Route path="schedules" element={<Placeholder title="Turni Staff" />} />
          <Route path="billing" element={<Placeholder title="Fatturazione" />} />
          <Route path="documents" element={<Placeholder title="Documenti" />} />
          <Route path="reports" element={<Placeholder title="Report PDF" />} />
          <Route path="notifications" element={<Placeholder title="Notifiche" />} />
          <Route path="settings" element={<Placeholder title="Impostazioni" />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

export default App;