import React, { useState } from 'react';
import '../../styles/design-system.css';

const initialInvoices = [
  { id: 1, client: 'TCS Placement Drive', amount: '₹1,50,000', date: '2026-05-18', status: 'Paid' },
  { id: 2, client: 'Cognizant Partner Fee', amount: '₹1,20,000', date: '2026-05-15', status: 'Paid' },
  { id: 3, client: 'Infosys Training Session', amount: '₹80,000', date: '2026-05-10', status: 'Pending' },
  { id: 4, client: 'IBM Campus Hackathon Sponsor', amount: '₹2,00,000', date: '2026-05-01', status: 'Paid' }
];

const MonetizationHub = () => {
  const [invoices, setInvoices] = useState(initialInvoices);
  const [totalEarning, setTotalEarning] = useState(550000);
  const [newInvoice, setNewInvoice] = useState({ client: '', amount: '', status: 'Paid' });

  const handleAddInvoice = (e) => {
    e.preventDefault();
    if (!newInvoice.client || !newInvoice.amount) return;

    const amountNum = parseInt(newInvoice.amount.replace(/[^0-9]/g, '')) || 0;
    const added = {
      id: Date.now(),
      client: newInvoice.client,
      amount: `₹${amountNum.toLocaleString('en-IN')}`,
      date: new Date().toISOString().split('T')[0],
      status: newInvoice.status
    };

    setInvoices(prev => [added, ...prev]);
    if (newInvoice.status === 'Paid') {
      setTotalEarning(prev => prev + amountNum);
    }
    setNewInvoice({ client: '', amount: '', status: 'Paid' });
    alert('✅ Invoice logged successfully!');
  };

  return (
    <div className="portal-content animate-fade-in">
      <div className="portal-header">
        <div>
          <h1>Monetization Hub 💰</h1>
          <p className="welcome-text">Manage corporate invoicing, campus drive fees, and student program revenue</p>
        </div>
        <div style={{ textAlign: 'right' }}>
          <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>Cumulative Revenue</span>
          <h2 style={{ color: '#10b981', margin: 0 }}>₹{totalEarning.toLocaleString('en-IN')}</h2>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 360px', gap: '24px' }}>
        {/* Invoice List */}
        <div className="glass-card no-hover">
          <h2 className="section-title" style={{ marginBottom: '16px' }}>Invoice Registry</h2>
          <div style={{ overflowX: 'auto' }}>
            <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', fontSize: '0.9rem' }}>
              <thead>
                <tr style={{ borderBottom: '1px solid rgba(255,255,255,0.08)', color: 'var(--text-secondary)' }}>
                  <th style={{ padding: '12px' }}>Client / Drive</th>
                  <th style={{ padding: '12px' }}>Amount</th>
                  <th style={{ padding: '12px' }}>Invoice Date</th>
                  <th style={{ padding: '12px', textAlign: 'right' }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {invoices.map(inv => (
                  <tr key={inv.id} style={{ borderBottom: '1px solid rgba(255,255,255,0.04)', color: 'var(--text-primary)' }}>
                    <td style={{ padding: '12px', fontWeight: 600 }}>{inv.client}</td>
                    <td style={{ padding: '12px' }}>{inv.amount}</td>
                    <td style={{ padding: '12px' }}>{inv.date}</td>
                    <td style={{ padding: '12px', textAlign: 'right' }}>
                      <span className={`badge ${inv.status === 'Paid' ? 'success' : 'warning'}`} style={{ fontSize: '0.75rem' }}>
                        {inv.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Generate Invoice Form */}
        <div className="glass-card no-hover">
          <h2 className="section-title">Log New Invoice</h2>
          <form onSubmit={handleAddInvoice} style={{ display: 'grid', gap: '16px', marginTop: '20px' }}>
            <div>
              <label className="form-label" style={{ color: 'var(--text-primary)' }}>Client / Sponsor Name</label>
              <input
                type="text"
                placeholder="Google Hackathon Sponsorship"
                value={newInvoice.client}
                onChange={(e) => setNewInvoice(prev => ({ ...prev, client: e.target.value }))}
                className="form-input"
                style={{ width: '100%' }}
                required
              />
            </div>

            <div>
              <label className="form-label" style={{ color: 'var(--text-primary)' }}>Amount (INR)</label>
              <input
                type="number"
                placeholder="100000"
                value={newInvoice.amount}
                onChange={(e) => setNewInvoice(prev => ({ ...prev, amount: e.target.value }))}
                className="form-input"
                style={{ width: '100%' }}
                required
              />
            </div>

            <div>
              <label className="form-label" style={{ color: 'var(--text-primary)' }}>Invoice Status</label>
              <select
                value={newInvoice.status}
                onChange={(e) => setNewInvoice(prev => ({ ...prev, status: e.target.value }))}
                className="form-input"
                style={{ width: '100%', background: '#111', color: '#fff' }}
              >
                <option value="Paid">Paid</option>
                <option value="Pending">Pending</option>
              </select>
            </div>

            <button type="submit" className="btn-portal btn-institution" style={{ width: '100%', padding: '12px', fontSize: '0.95rem', marginTop: '10px' }}>
              📝 Issue Invoice
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default MonetizationHub;
