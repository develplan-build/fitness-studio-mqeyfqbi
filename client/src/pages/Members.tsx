import React, { useState } from 'react';
import { Users, Plus, Search, MoreVertical } from 'lucide-react';

type Member = { id: number; name: string; email: string; plan: string; status: 'Attivo' | 'Scaduto' };

export function Members() {
  const [members, setMembers] = useState<Member[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const handleAddMember = () => {
    const newMember: Member = {
      id: Date.now(),
      name: `Nuovo Cliente ${members.length + 1}`,
      email: `cliente${members.length + 1}@email.com`,
      plan: 'Premium',
      status: 'Attivo'
    };
    setMembers([...members, newMember]);
  };

  const filteredMembers = members.filter(m => m.name.toLowerCase().includes(searchTerm.toLowerCase()));

  return (
    <div className="animate-fade-in">
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '24px' }}>
        <div style={{ position: 'relative', width: '300px' }}>
          <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-secondary)' }} />
          <input 
            type="text" 
            placeholder="Cerca cliente..." 
            className="form-input" 
            style={{ paddingLeft: '40px' }}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button onClick={handleAddMember} className="btn btn-primary">
          <Plus size={18} /> Nuovo Cliente
        </button>
      </div>

      <div className="card table-container" style={{ padding: 0 }}>
        {members.length === 0 ? (
          <div className="empty-state">
            <Users className="empty-state-icon" />
            <h3 className="empty-state-title">Nessun cliente trovato</h3>
            <p style={{ marginBottom: '24px' }}>Inizia aggiungendo il tuo primo cliente al CRM.</p>
            <button onClick={handleAddMember} className="btn btn-primary">
              Aggiungi Cliente
            </button>
          </div>
        ) : (
          <table>
            <thead>
              <tr>
                <th>Nome</th>
                <th>Email</th>
                <th>Abbonamento</th>
                <th>Stato</th>
                <th>Azioni</th>
              </tr>
            </thead>
            <tbody>
              {filteredMembers.map(member => (
                <tr key={member.id}>
                  <td style={{ fontWeight: 500 }}>{member.name}</td>
                  <td style={{ color: 'var(--text-secondary)' }}>{member.email}</td>
                  <td>{member.plan}</td>
                  <td>
                    <span className={`badge ${member.status === 'Attivo' ? 'badge-success' : 'badge-warning'}`}>
                      {member.status}
                    </span>
                  </td>
                  <td>
                    <button className="btn btn-secondary" style={{ padding: '6px' }}>
                      <MoreVertical size={16} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}