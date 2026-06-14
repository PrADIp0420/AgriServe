import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import api from '../api';
import BookingModal from '../components/BookingModal';

const QUICK = [
  { icon: '🚜', label: 'Machinery', count: '12 providers', path: '/services?cat=machinery', color: 'var(--green-pale)' },
  { icon: '👨‍🌾', label: 'Manpower', count: '28 workers', path: '/services?cat=manpower', color: 'var(--amber-light)' },
  { icon: '🚛', label: 'Transport', count: '8 vehicles', path: '/transport', color: 'var(--teal-light)' },
  { icon: '💧', label: 'Well & Bore', count: '5 providers', path: '/services?cat=well', color: '#EBF5FB' },
];

const RECENT = [
  { icon: '🚜', color: 'var(--green-pale)', title: 'Sai Harvester — Crop Harvesting', sub: 'Mr. Parvej Shaikh · Wari', badge: 'Booked', badgeClass: 'badge-green', time: 'Today 1pm–5pm', amount: 1200, category: 'machinery' },
  { icon: '👨‍🌾', color: 'var(--amber-light)', title: 'Planting & Sowing Team (3)', sub: 'Local labor crew · Kopargaon', badge: 'Pending', badgeClass: 'badge-amber', time: 'Tomorrow 6am', amount: 350, category: 'manpower' },
  { icon: '🚛', color: 'var(--teal-light)', title: 'Crop Transport — Pune Mandi', sub: '2.5 ton wheat · 148 km', badge: 'Active', badgeClass: 'badge-teal', time: 'Jun 8 · ₹3,200', amount: 3200, category: 'transport' },
];

export default function HomePage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState({ totalBookings: 4, activeBookings: 2, providers: 53, totalSpent: 5200 });
  const [tips, setTips] = useState([]);
  const [booking, setBooking] = useState(null);

  const greeting = () => {
    const h = new Date().getHours();
    return h < 12 ? 'Good Morning' : h < 17 ? 'Good Afternoon' : 'Good Evening';
  };

  useEffect(() => {
    api.get('/services/stats').then(r => setStats(r.data)).catch(() => {});
    api.get('/services/ai-tips').then(r => setTips(r.data)).catch(() => {});
  }, []);

  return (
    <>
      {/* HERO */}
      <div style={{ background: 'linear-gradient(135deg, var(--green-dark) 0%, var(--green) 100%)', padding: '16px' }}>
        <div style={{ color: 'var(--green-pale)', fontSize: 14, fontWeight: 500 }}>{greeting()}, {user?.name?.split(' ')[0] || 'Farmer'}! 🙏</div>
        <div style={{ color: '#fff', fontSize: 19, fontWeight: 700, marginTop: 3, lineHeight: 1.3 }}>Kharif Season — Your farm needs are covered</div>
        <div style={{ display: 'flex', gap: 7, marginTop: 10, flexWrap: 'wrap' }}>
          {[['☀️', '34°C Sunny'], ['🌱', '3 services near you'], ['📅', `${stats.activeBookings} bookings active`]].map(([icon, text]) => (
            <div key={text} style={{ display: 'flex', alignItems: 'center', gap: 5, background: 'rgba(255,255,255,.12)', borderRadius: 20, padding: '4px 10px', fontSize: 11, color: 'var(--green-pale)' }}>
              <span>{icon}</span><span>{text}</span>
            </div>
          ))}
        </div>
      </div>

      {/* QUICK ACCESS */}
      <div className="section-label">Quick Access</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, padding: '4px 16px 8px' }}>
        {QUICK.map(q => (
          <div key={q.label} onClick={() => navigate(q.path)} className="card"
            style={{ padding: '14px 12px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 12, transition: 'border-color .2s' }}
            onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--green)'}
            onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--gray-100)'}>
            <div style={{ width: 44, height: 44, borderRadius: 10, background: q.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22, flexShrink: 0 }}>{q.icon}</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{q.label}</div>
              <div style={{ fontSize: 11, color: 'var(--gray-500)', marginTop: 2 }}>{q.count}</div>
            </div>
          </div>
        ))}
      </div>

      {/* STATS */}
      <div className="section-label">Farm Overview</div>
      <div style={{ display: 'flex', gap: 8, padding: '4px 16px 8px', overflowX: 'auto' }}>
        {[
          { num: stats.totalBookings, label: 'Bookings', color: 'var(--green)' },
          { num: stats.activeBookings, label: 'Active', color: 'var(--amber)' },
          { num: `₹${(stats.totalSpent/1000).toFixed(1)}k`, label: 'Spent', color: 'var(--teal)' },
          { num: '4.6⭐', label: 'Rating', color: 'var(--green)' },
        ].map(s => (
          <div key={s.label} className="card" style={{ minWidth: 80, padding: '10px 14px', textAlign: 'center', flexShrink: 0 }}>
            <div style={{ fontSize: 20, fontWeight: 700, color: s.color }}>{s.num}</div>
            <div style={{ fontSize: 10, color: 'var(--gray-500)', marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      {/* AI TIPS */}
      {tips.length > 0 && <>
        <div className="section-label">🤖 AI Recommendations</div>
        <div style={{ padding: '4px 16px 8px', display: 'flex', flexDirection: 'column', gap: 8 }}>
          {tips.map(tip => (
            <div key={tip.id} className="card" style={{ padding: 12, display: 'flex', gap: 10, background: 'var(--green-xpale)', border: '1px solid var(--green-pale)' }}>
              <div style={{ fontSize: 24, lineHeight: 1.3 }}>{tip.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 600 }}>{tip.title}</div>
                <div style={{ fontSize: 11, color: 'var(--gray-700)', marginTop: 2 }}>{tip.body}</div>
              </div>
              <button className="btn-primary" style={{ padding: '6px 10px', fontSize: 11, alignSelf: 'center', whiteSpace: 'nowrap' }}
                onClick={() => setBooking({ title: tip.action, subtitle: tip.body, amount: 1200, category: tip.category })}>
                {tip.action}
              </button>
            </div>
          ))}
        </div>
      </>}

      {/* RECENT ACTIVITY */}
      <div className="section-label">Recent Activity</div>
      <div style={{ padding: '4px 16px 16px', display: 'flex', flexDirection: 'column', gap: 8 }}>
        {RECENT.map((r, i) => (
          <div key={i} className="card" style={{ padding: 12, display: 'flex', gap: 10, cursor: 'pointer' }}
            onClick={() => setBooking({ title: r.title, subtitle: r.sub, amount: r.amount, category: r.category })}>
            <div style={{ width: 38, height: 38, borderRadius: 9, background: r.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>{r.icon}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{r.title}</div>
              <div style={{ fontSize: 11, color: 'var(--gray-500)', marginTop: 2 }}>{r.sub}</div>
            </div>
            <div style={{ textAlign: 'right' }}>
              <span className={`badge ${r.badgeClass}`}>{r.badge}</span>
              <div style={{ fontSize: 10, color: 'var(--gray-500)', marginTop: 4 }}>{r.time}</div>
            </div>
          </div>
        ))}
      </div>

      <BookingModal booking={booking} onClose={() => setBooking(null)} onSuccess={() => {}} />
    </>
  );
}
