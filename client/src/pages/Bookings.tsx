import React, { useState } from 'react';
import { Calendar as CalendarIcon, Plus, Clock } from 'lucide-react';

type Booking = { id: number; title: string; time: string; spots: number; totalSpots: number };

export function Bookings() {
  const [bookings, setBookings] = useState<Booking[]>([]);

  const handleAddBooking = () => {
    const newBooking: Booking = {
      id: Date.now(),
      title: 'Corso Funzionale',
      time: '18:00 - 19:00',
      spots: Math.floor(Math.random() * 10),
      totalSpots: 15
    };
    setBookings([...bookings, newBooking]);
  };

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
        <h2 style={{ fontSize: '1.25rem' }}>Oggi, {new Date().toLocaleDateString('it-IT', { weekday: 'long', day: 'numeric', month: 'long' })}</h2>
        <button onClick={handleAddBooking} className="btn btn-primary">
          <Plus size={18} /> Nuova Classe
        </button>
      </div>

      {bookings.length === 0 ? (
        <div className="card empty-state">
          <CalendarIcon className="empty-state-icon" />
          <h3 className="empty-state-title">Nessuna classe programmata</h3>
          <p style={{ marginBottom: '24px' }}>Non ci sono classi o appuntamenti per oggi.</p>
          <button onClick={handleAddBooking} className="btn btn-primary">
            Programma Classe
          </button>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: '16px' }}>
          {bookings.map(booking => (
            <div key={booking.id} className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px' }}>
              <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
                <div style={{ textAlign: 'center', paddingRight: '24px', borderRight: '1px solid var(--border)' }}>
                  <Clock size={20} style={{ color: 'var(--accent)', marginBottom: '4px' }} />
                  <div style={{ fontWeight: 600 }}>{booking.time.split(' - ')[0]}</div>
                </div>
                <div>
                  <h3 style={{ fontSize: '1.125rem', marginBottom: '4px' }}>{booking.title}</h3>
                  <p style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Istruttore: Marco Rossi</p>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ marginBottom: '8px' }}>
                  <span style={{ fontWeight: 600, color: booking.spots >= booking.totalSpots ? 'var(--danger)' : 'var(--success)' }}>
                    {booking.spots}
                  </span>
                  <span style={{ color: 'var(--text-secondary)' }}> / {booking.totalSpots} iscritti</span>
                </div>
                <button className="btn btn-secondary" style={{ fontSize: '0.875rem', padding: '6px 12px' }}>
                  Gestisci
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}