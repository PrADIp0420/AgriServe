import React, { useEffect, useState } from 'react';
import api from '../api';
import BookingModal from '../components/BookingModal';

export default function TransportPage() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(null);

  useEffect(() => {
    api.get('/transport').then(r => setVehicles(r.data)).catch(() => setVehicles([])).finally(() => setLoading(false));
  }, []);

  return (
    <>
      {/* Map placeholder */}
      <div style={{ margin: '12px 16px', borderRadius: 'var(--radius)', background: 'var(--green-pale)', border: '1px solid #C0DD97', padding: '20px 16px', textAlign: 'center' }}>
        <div style={{ fontSize: 44 }}>🗺️</div>
        <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--green)', marginTop: 6 }}>AI Route Optimizer</div>
        <div style={{ fontSize: 12, color: 'var(--green-mid)', marginTop: 4 }}>Kopargaon → Pune APMC Mandi</div>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 10, flexWrap: 'wrap' }}>
          {['📍 148 km', '⏱ ~3.5 hrs', '💰 Best ₹3,200'].map(t => (
            <span key={t} style={{ background: 'rgba(59,109,17,.12)', borderRadius: 20, padding: '3px 10px', fontSize: 11, fontWeight: 600, color: 'var(--green)' }}>{t}</span>
          ))}
        </div>
      </div>

      <div className="section-label">Available Transport</div>

      {loading ? (
        <div style={{ padding: 40, textAlign: 'center' }}><span className="spinner" /></div>
      ) : vehicles.length === 0 ? (
        <div className="empty-state"><div className="empty-icon">🚛</div><div className="empty-title">No vehicles available</div></div>
      ) : (
        <div style={{ padding: '4px 16px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {vehicles.map(v => (
            <div key={v._id} className="card" style={{ padding: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <div style={{ fontSize: 14, fontWeight: 700, display: 'flex', alignItems: 'center', gap: 6 }}>
                  {v.vehicleType} {v.vehicleName}
                </div>
                <span className={`badge badge-${v.tagType || 'teal'}`}>{v.tag}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--gray-700)', marginBottom: 8 }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--green)', flexShrink: 0 }} />
                <span>{v.origin}</span>
                <div style={{ flex: 1, height: 1, background: 'var(--gray-200)' }} />
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--amber)', flexShrink: 0 }} />
                <span>{v.destination}</span>
              </div>
              <div style={{ display: 'flex', gap: 12, fontSize: 11, color: 'var(--gray-500)', marginBottom: 10 }}>
                <span>⚖️ {v.capacity}</span>
                <span>⏱ {v.duration}</span>
                {v.distance && <span>📍 {v.distance}</span>}
                <span>🧑 {v.driver}</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--green)' }}>₹{v.price.toLocaleString()}</div>
                <button className="btn-primary"
                  onClick={() => setBooking({ title: `${v.vehicleName} — ${v.origin} → ${v.destination}`, subtitle: `Driver: ${v.driver} · ${v.capacity}`, amount: v.price, category: 'transport' })}>
                  Book Transport
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <BookingModal booking={booking} onClose={() => setBooking(null)} onSuccess={() => {}} />
    </>
  );
}
