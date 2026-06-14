import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LOGO_B64 } from '../assets/logo';

const NAV = [
  { path: '/home', icon: '🏡', label: 'Home' },
  { path: '/services', icon: '🔧', label: 'Services' },
  { path: '/transport', icon: '🚛', label: 'Transport' },
  { path: '/bookings', icon: '📋', label: 'Bookings' },
  { path: '/profile', icon: '👤', label: 'Profile' },
];

export default function Layout({ children }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const { user } = useAuth();

  const initials = user?.name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'U';
  const roleIcon = { farmer: '🌾', provider: '🔧', driver: '🚛' }[user?.role] || '🌾';

  return (
    <div style={{ maxWidth: 480, margin: '0 auto', minHeight: '100vh', display: 'flex', flexDirection: 'column', background: '#fff', position: 'relative', borderLeft:'1px solid var(--gray-100)', borderRight:'1px solid var(--gray-100)' }}>
      {/* HEADER */}
      <div style={{ background: 'var(--green-dark)', padding: '13px 16px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, zIndex: 100 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 38, height: 38, borderRadius: '50%', overflow: 'hidden', flexShrink: 0, background: 'var(--green-pale)' }}>
            <img src={LOGO_B64} alt="AgriServe" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div>
            <div style={{ color: 'var(--green-pale)', fontSize: 17, fontWeight: 700, letterSpacing: .3 }}>AgriServe</div>
            <div style={{ color: 'var(--green-light)', fontSize: 10 }}>AI Farm Services</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
          <button style={{ background: 'none', border: 'none', color: 'var(--green-light)', fontSize: 22, position: 'relative' }}
            onClick={() => alert('🔔 3 new notifications: Harvest window approaching, Labour rates rising, Transport booked!')}>
            🔔
            <span style={{ position: 'absolute', top: -4, right: -5, background: 'var(--amber)', color: '#fff', fontSize: 9, fontWeight: 700, borderRadius: 10, padding: '1px 4px' }}>3</span>
          </button>
        </div>
      </div>

      {/* USER BAR */}
      <div style={{ background: 'var(--green)', padding: '9px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
        <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'var(--green-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 700, color: 'var(--green-dark)', flexShrink: 0 }}>{initials}</div>
        <div style={{ flex: 1 }}>
          <div style={{ color: '#fff', fontSize: 13, fontWeight: 600 }}>{user?.name || 'Guest'}</div>
          <div style={{ color: 'var(--green-pale)', fontSize: 11 }}>📍 {user?.location || 'Kopargaon, Maharashtra'}</div>
        </div>
        <div style={{ background: 'rgba(255,255,255,.15)', borderRadius: 20, padding: '3px 10px', fontSize: 11, color: 'var(--green-pale)', fontWeight: 500 }}>
          {roleIcon} {user?.role || 'Farmer'}
        </div>
      </div>

      {/* PAGE CONTENT */}
      <div style={{ flex: 1, overflowY: 'auto', paddingBottom: 80 }}>
        {children}
      </div>

      {/* BOTTOM NAV */}
      <div style={{ position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)', width: '100%', maxWidth: 480, background: '#fff', borderTop: '1px solid var(--gray-100)', display: 'flex', zIndex: 100 }}>
        {NAV.map(n => {
          const active = pathname.startsWith(n.path);
          return (
            <div key={n.path} onClick={() => navigate(n.path)}
              style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '9px 4px 6px', cursor: 'pointer', gap: 2, background: active ? 'var(--green-xpale)' : 'transparent', transition: 'background .15s' }}>
              <span style={{ fontSize: 22 }}>{n.icon}</span>
              <span style={{ fontSize: 10, fontWeight: 600, color: active ? 'var(--green)' : 'var(--gray-500)' }}>{n.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
