import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Dumbbell, ArrowRight, CheckCircle2, BarChart3, Users, Calendar } from 'lucide-react';

export function Landing() {
  const navigate = useNavigate();

  const scrollToFeatures = () => {
    document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <nav style={{ padding: '24px 48px', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', color: 'var(--accent)' }}>
          <Dumbbell size={32} />
          <span style={{ fontSize: '1.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>FitStudio</span>
        </div>
        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          <button onClick={scrollToFeatures} style={{ color: 'var(--text-secondary)', fontWeight: 500 }}>Funzionalità</button>
          <button onClick={() => navigate('/app')} className="btn btn-primary">
            Apri Dashboard <ArrowRight size={18} />
          </button>
        </div>
      </nav>

      <main style={{ flex: 1 }}>
        <section style={{ padding: '120px 48px', textAlign: 'center', maxWidth: '800px', margin: '0 auto' }} className="animate-slide-up">
          <h1 style={{ fontSize: '4rem', lineHeight: 1.1, marginBottom: '24px' }}>
            Gestisci la tua palestra con <span style={{ color: 'var(--accent)' }}>intelligenza</span>
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)', marginBottom: '48px' }}>
            La piattaforma all-in-one per centri fitness. CRM, prenotazioni, fatturazione e analisi in un'unica dashboard intuitiva.
          </p>
          <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
            <button onClick={() => navigate('/app')} className="btn btn-primary" style={{ padding: '16px 32px', fontSize: '1.125rem' }}>
              Inizia Ora
            </button>
            <button onClick={scrollToFeatures} className="btn btn-secondary" style={{ padding: '16px 32px', fontSize: '1.125rem' }}>
              Scopri di più
            </button>
          </div>
        </section>

        <section id="features" style={{ padding: '96px 48px', backgroundColor: 'var(--bg-secondary)' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <h2 style={{ fontSize: '2.5rem', textAlign: 'center', marginBottom: '64px' }}>Tutto ciò di cui hai bisogno</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '32px' }}>
              {[ 
                { icon: Users, title: 'CRM Clienti', desc: 'Gestisci abbonamenti, scadenze e anagrafiche in modo semplice.' },
                { icon: Calendar, title: 'Prenotazioni', desc: 'Calendario interattivo per corsi, personal trainer e sale.' },
                { icon: BarChart3, title: 'Analisi Dati', desc: 'Report dettagliati su entrate, presenze e retention.' }
              ].map((f, i) => (
                <div key={i} className="card" style={{ textAlign: 'center' }}>
                  <div style={{ width: '64px', height: '64px', borderRadius: '16px', backgroundColor: 'var(--accent-transparent)', color: 'var(--accent)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 24px' }}>
                    <f.icon size={32} />
                  </div>
                  <h3 style={{ fontSize: '1.5rem', marginBottom: '16px' }}>{f.title}</h3>
                  <p style={{ color: 'var(--text-secondary)' }}>{f.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer style={{ padding: '48px', borderTop: '1px solid var(--border)', textAlign: 'center', color: 'var(--text-secondary)' }}>
        <p>© 2024 FitStudio SaaS. Tutti i diritti riservati.</p>
      </footer>
    </div>
  );
}