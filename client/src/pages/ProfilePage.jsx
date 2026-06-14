import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';

const MENU = [
  { section: 'Account', items: [
    { icon: '👤', bg: 'var(--green-pale)', title: 'My Profile', sub: 'Edit personal details', action: () => {} },
    { icon: '📋', bg: 'var(--green-pale)', title: 'My Bookings', sub: 'View all bookings & history', route: '/bookings' },
    { icon: '🌾', bg: 'var(--amber-light)', title: 'My Farm Details', sub: 'Land info, crops, location', action: () => {} },
  ]},
  { section: 'Payments', items: [
    { icon: '💳', bg: 'var(--teal-light)', title: 'Payment Methods', sub: 'UPI, Debit Card, Net Banking', toast: 'UPI: 9876543210@upi linked ✅' },
    { icon: '💰', bg: 'var(--teal-light)', title: 'Transaction History', sub: 'View payments & invoices', action: () => {} },
  ]},
  { section: 'Preferences', items: [
    { icon: '🌐', bg: 'var(--gray-100)', title: 'Language', sub: 'Marathi / English / Hindi', toast: '🌐 Languages: Marathi, Hindi, English' },
    { icon: '🔔', bg: 'var(--gray-100)', title: 'Notifications', sub: 'Booking alerts, AI tips', toast: '🔔 Notifications are enabled' },
    { icon: '❓', bg: 'var(--gray-100)', title: 'Help & Support', sub: 'FAQ, Contact, Feedback', toast: '📞 Support: 1800-AGRI-SERVE (toll free)' },
  ]},
];

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const initials = user?.name?.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase() || 'U';
  const roleIcon = { farmer: '🌾', provider: '🔧', driver: '🚛' }[user?.role] || '🌾';

  return (
    <>
      {/* Profile header */}
      <div style={{ background: 'linear-gradient(135deg, var(--green-dark), var(--green))', padding: '24px 16px 20px', textAlign: 'center' }}>
        <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'var(--green-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 26, fontWeight: 700, color: 'var(--green-dark)', margin: '0 auto 10px', border: '3px solid rgba(255,255,255,.3)' }}>{initials}</div>
        <div style={{ fontSize: 19, fontWeight: 700, color: '#fff' }}>{user?.name}</div>
        <div style={{ fontSize: 12, color: 'var(--green-pale)', marginTop: 3 }}>{roleIcon} {user?.role} · {user?.location}</div>
        <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginTop: 12, flexWrap: 'wrap' }}>
          {['✅ Verified', '⭐ 4.6 Rating', '4 Bookings'].map(b => (
            <span key={b} style={{ background: 'rgba(151,196,89,.2)', color: 'var(--green-pale)', padding: '4px 12px', borderRadius: 20, fontSize: 11, fontWeight: 600 }}>{b}</span>
          ))}
        </div>
      </div>

      {MENU.map(section => (
        <div key={section.section} style={{ padding: '8px 16px 0' }}>
          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: '.07em', textTransform: 'uppercase', color: 'var(--gray-500)', padding: '8px 0 4px' }}>{section.section}</div>
          {section.items.map(item => (
            <div key={item.title} onClick={() => {
              if (item.route) navigate(item.route);
              else if (item.toast) showToast(item.toast, 'info');
              else if (item.action) item.action();
            }}
              style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 0', cursor: 'pointer', borderBottom: '1px solid var(--gray-50)' }}>
              <div style={{ width: 36, height: 36, borderRadius: 9, background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>{item.icon}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 500 }}>{item.title}</div>
                <div style={{ fontSize: 11, color: 'var(--gray-500)', marginTop: 1 }}>{item.sub}</div>
              </div>
              <span style={{ fontSize: 18, color: 'var(--gray-400)' }}>›</span>
            </div>
          ))}
        </div>
      ))}

      <div style={{ padding: '12px 16px 24px' }}>
        <div onClick={() => { logout(); navigate('/'); }}
          style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '11px 0', cursor: 'pointer' }}>
          <div style={{ width: 36, height: 36, borderRadius: 9, background: 'var(--red-light)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18 }}>🚪</div>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--red)', flex: 1 }}>Logout</div>
          <span style={{ fontSize: 18, color: 'var(--gray-400)' }}>›</span>
        </div>
      </div>
    </>
  );
}
