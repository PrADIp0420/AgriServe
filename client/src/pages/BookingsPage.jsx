import React, { useEffect, useState, useCallback } from 'react';
import api from '../api';
import { useToast } from '../context/ToastContext';

const STATUS_BADGE = { confirmed: 'badge-green', pending: 'badge-amber', active: 'badge-teal', completed: 'badge-gray', cancelled: 'badge-red' };
const CAT_ICON = { machinery: '🚜', manpower: '👨‍🌾', transport: '🚛', well: '💧' };

export default function BookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');
  const { showToast } = useToast();

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await api.get('/bookings');
      setBookings(data);
    } catch {
      setBookings([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  const cancel = async (id) => {
    if (!window.confirm('Cancel this booking?')) return;
    try {
      await api.patch(`/bookings/${id}/cancel`);
      showToast('Booking cancelled');
      load();
    } catch {
      showToast('Failed to cancel', 'error');
    }
  };

  const filtered = filter === 'all' ? bookings : bookings.filter(b => b.status === filter);

  return (
    <>
      <div style={{ display: 'flex', gap: 7, padding: '12px 16px 4px', overflowX: 'auto' }}>
        {['all', 'confirmed', 'active', 'completed', 'cancelled'].map(s => (
          <div key={s} onClick={() => setFilter(s)}
            style={{ padding: '5px 13px', borderRadius: 20, fontSize: 12, fontWeight: 600, cursor: 'pointer', whiteSpace: 'nowrap',
              background: filter === s ? 'var(--green)' : '#fff',
              color: filter === s ? '#fff' : 'var(--gray-700)',
              border: `1px solid ${filter === s ? 'var(--green)' : 'var(--gray-200)'}` }}>
            {s.charAt(0).toUpperCase() + s.slice(1)}
          </div>
        ))}
      </div>

      {loading ? (
        <div style={{ padding: 40, textAlign: 'center' }}><span className="spinner" /></div>
      ) : filtered.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📋</div>
          <div className="empty-title">No bookings yet</div>
          <div>Book a service from the Services or Transport tab</div>
        </div>
      ) : (
        <div style={{ padding: '8px 16px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {filtered.map(b => (
            <div key={b._id} className="card" style={{ padding: 14 }}>
              <div style={{ display: 'flex', gap: 10, alignItems: 'flex-start' }}>
                <div style={{ width: 42, height: 42, borderRadius: 10, background: 'var(--green-pale)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0 }}>
                  {CAT_ICON[b.category] || '📋'}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>{b.serviceTitle}</div>
                  <div style={{ fontSize: 11, color: 'var(--gray-500)', marginTop: 2 }}>{b.serviceSubtitle || b.timeSlot}</div>
                  <div style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 2 }}>
                    {new Date(b.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })} · {b.timeSlot}
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span className={`badge ${STATUS_BADGE[b.status] || 'badge-gray'}`}>{b.status}</span>
                  <div style={{ fontSize: 13, fontWeight: 700, color: 'var(--green)', marginTop: 5 }}>₹{b.amount?.toLocaleString()}</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 6, marginTop: 10, paddingTop: 10, borderTop: '1px solid var(--gray-100)' }}>
                <span style={{ fontSize: 11, color: 'var(--gray-500)' }}>💳 {b.paymentMethod?.toUpperCase()} · {b.paymentStatus}</span>
                {b.status === 'confirmed' && (
                  <button onClick={() => cancel(b._id)}
                    style={{ marginLeft: 'auto', background: 'var(--red-light)', color: 'var(--red)', border: 'none', padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 600, cursor: 'pointer' }}>
                    Cancel
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
