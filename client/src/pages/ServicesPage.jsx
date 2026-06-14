import React, { useEffect, useState, useCallback } from 'react';
import { useLocation } from 'react-router-dom';
import api from '../api';
import BookingModal from '../components/BookingModal';

const FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'machinery', label: '🚜 Machinery' },
  { id: 'manpower', label: '👨‍🌾 Manpower' },
  { id: 'well', label: '💧 Well & Bore' },
];

const CAT_COLORS = { machinery: 'var(--green-pale)', manpower: 'var(--amber-light)', well: '#EBF5FB' };

export default function ServicesPage() {
  const { search: qs } = useLocation();
  const initCat = new URLSearchParams(qs).get('cat') || 'all';
  const [filter, setFilter] = useState(initCat);
  const [query, setQuery] = useState('');
  const [providers, setProviders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const params = {};
      if (filter !== 'all') params.category = filter;
      if (query) params.search = query;
      const { data } = await api.get('/providers', { params });
      setProviders(data);
    } catch {
      setProviders([]);
    } finally {
      setLoading(false);
    }
  }, [filter, query]);

  useEffect(() => { load(); }, [load]);

  const grouped = providers.reduce((acc, p) => {
    if (!acc[p.category]) acc[p.category] = [];
    acc[p.category].push(p);
    return acc;
  }, {});

  const catLabel = { machinery: '🚜 Machinery Services', manpower: '👨‍🌾 Manpower Services', well: '💧 Well & Bore Services' };

  return (
    <>
      {/* Search */}
      <div style={{ padding: '12px 16px 4px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--gray-50)', border: '1px solid var(--gray-200)', borderRadius: 'var(--radius-sm)', padding: '9px 12px' }}>
          <span style={{ fontSize: 17, color: 'var(--gray-500)' }}>🔍</span>
          <input style={{ background: 'none', border: 'none', outline: 'none', fontSize: 14, flex: 1 }} placeholder="Search machinery, workers, equipment..."
            value={query} onChange={e => setQuery(e.target.value)} />
          {query && <span style={{ cursor: 'pointer', fontSize: 18 }} onClick={() => setQuery('')}>✕</span>}
        </div>
      </div>

      {/* Filters */}
      <div style={{ display: 'flex', gap: 7, padding: '8px 16px', overflowX: 'auto' }}>
        {FILTERS.map(f => (
          <div key={f.id} onClick={() => setFilter(f.id)}
            style={{ padding: '6px 14px', borderRadius: 20, fontSize: 12, fontWeight: 600, whiteSpace: 'nowrap', cursor: 'pointer',
              background: filter === f.id ? 'var(--green)' : '#fff',
              color: filter === f.id ? '#fff' : 'var(--gray-700)',
              border: `1px solid ${filter === f.id ? 'var(--green)' : 'var(--gray-200)'}`,
              transition: 'all .15s' }}>
            {f.label}
          </div>
        ))}
      </div>

      {/* Content */}
      {loading ? (
        <div style={{ padding: 40, textAlign: 'center' }}><span className="spinner" /></div>
      ) : providers.length === 0 ? (
        <div className="empty-state"><div className="empty-icon">🔍</div><div className="empty-title">No providers found</div><div>Try a different search or filter</div></div>
      ) : (
        Object.entries(grouped).map(([cat, list]) => (
          <div key={cat}>
            <div className="section-label">{catLabel[cat] || cat}</div>
            <div style={{ padding: '4px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
              {list.map(p => (
                <div key={p._id} className="card" style={{ padding: 14, cursor: 'pointer' }}
                  onClick={() => setBooking({ title: `${p.company} — ${p.tags[0]}`, subtitle: `${p.name} · ${p.location}`, amount: p.price, category: p.category, providerId: p._id })}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
                    <div style={{ width: 44, height: 44, borderRadius: '50%', background: CAT_COLORS[p.category] || 'var(--gray-100)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 15, fontWeight: 700, color: 'var(--green)', flexShrink: 0 }}>{p.avatar}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 600 }}>{p.name}</div>
                      <div style={{ fontSize: 11, color: 'var(--gray-500)', marginTop: 2 }}>📍 {p.company}, {p.location} · {p.distance}</div>
                    </div>
                    <div style={{ fontSize: 12, color: 'var(--amber)', fontWeight: 600 }}>⭐{p.rating} ({p.reviewCount})</div>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 10 }}>
                    {p.tags.map(t => <span key={t} style={{ fontSize: 11, padding: '3px 8px', borderRadius: 20, background: 'var(--gray-50)', border: '1px solid var(--gray-200)', color: 'var(--gray-700)' }}>{t}</span>)}
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--green)' }}>₹{p.price.toLocaleString()} <span style={{ fontSize: 11, color: 'var(--gray-500)', fontWeight: 400 }}>/ {p.priceUnit}</span></div>
                    <button className="btn-primary" style={{ padding: '8px 16px' }}
                      onClick={e => { e.stopPropagation(); setBooking({ title: `${p.company} — ${p.tags[0]}`, subtitle: `${p.name} · ${p.location}`, amount: p.price, category: p.category, providerId: p._id }); }}>
                      Book Now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))
      )}

      <BookingModal booking={booking} onClose={() => setBooking(null)} onSuccess={() => {}} />
    </>
  );
}
