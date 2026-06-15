import React from 'react';
import { Users, CreditCard, TrendingUp, Activity } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: 'Lun', presenze: 120, entrate: 400 },
  { name: 'Mar', presenze: 150, entrate: 300 },
  { name: 'Mer', presenze: 180, entrate: 550 },
  { name: 'Gio', presenze: 140, entrate: 450 },
  { name: 'Ven', presenze: 200, entrate: 700 },
  { name: 'Sab', presenze: 250, entrate: 800 },
  { name: 'Dom', presenze: 190, entrate: 600 },
];

export function Dashboard() {
  return (
    <div className="animate-fade-in">
      <div className="grid-cards">
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <p className="kpi-label">Membri Attivi</p>
              <h3 className="kpi-value">1,248</h3>
              <p style={{ color: 'var(--success)', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <TrendingUp size={16} /> +12% questo mese
              </p>
            </div>
            <div style={{ padding: '12px', backgroundColor: 'var(--accent-transparent)', color: 'var(--accent)', borderRadius: '12px' }}>
              <Users size={24} />
            </div>
          </div>
        </div>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <p className="kpi-label">Entrate Mensili</p>
              <h3 className="kpi-value">€ 45.200</h3>
              <p style={{ color: 'var(--success)', fontSize: '0.875rem', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <TrendingUp size={16} /> +8% questo mese
              </p>
            </div>
            <div style={{ padding: '12px', backgroundColor: 'rgba(16, 185, 129, 0.1)', color: 'var(--success)', borderRadius: '12px' }}>
              <CreditCard size={24} />
            </div>
          </div>
        </div>
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
            <div>
              <p className="kpi-label">Presenze Oggi</p>
              <h3 className="kpi-value">342</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
                Picco previsto: 18:00
              </p>
            </div>
            <div style={{ padding: '12px', backgroundColor: 'rgba(245, 158, 11, 0.1)', color: 'var(--warning)', borderRadius: '12px' }}>
              <Activity size={24} />
            </div>
          </div>
        </div>
      </div>

      <div className="card" style={{ height: '400px', marginBottom: '32px' }}>
        <h3 style={{ marginBottom: '24px' }}>Andamento Settimanale</h3>
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="colorPresenze" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="var(--accent)" stopOpacity={0.3}/>
                <stop offset="95%" stopColor="var(--accent)" stopOpacity={0}/>
              </linearGradient>
            </defs>
            <XAxis dataKey="name" stroke="var(--text-secondary)" />
            <YAxis stroke="var(--text-secondary)" />
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
            <Tooltip 
              contentStyle={{ backgroundColor: 'var(--bg-secondary)', borderColor: 'var(--border)', borderRadius: '8px' }}
              itemStyle={{ color: 'var(--text-primary)' }}
            />
            <Area type="monotone" dataKey="presenze" stroke="var(--accent)" fillOpacity={1} fill="url(#colorPresenze)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}