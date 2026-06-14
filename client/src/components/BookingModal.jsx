import React, { useState } from 'react';
import api from '../api';
import { useToast } from '../context/ToastContext';

const TIME_SLOTS = [
  { label: 'Early Morning', time: '6am – 7am', available: true },
  { label: 'Morning', time: '10am – 11am', available: false },
  { label: 'Afternoon', time: '1pm – 5pm', available: false },
  { label: 'Evening', time: '6pm – 8pm', available: true },
];

const PAYMENT_METHODS = [
  { id: 'upi', icon: '📱', label: 'UPI' },
  { id: 'card', icon: '💳', label: 'Debit / Credit Card' },
  { id: 'netbanking', icon: '🏦', label: 'Net Banking' },
];

export default function BookingModal({ booking, onClose, onSuccess }) {
  const { showToast } = useToast();
  const [slot, setSlot] = useState(null);
  const [payment, setPayment] = useState('upi');
  const [loading, setLoading] = useState(false);

  if (!booking) return null;

  const handleConfirm = async () => {
    if (!slot) { showToast('Please select a time slot', 'error'); return; }
    setLoading(true);
    try {
      const { data } = await api.post('/bookings', {
        serviceTitle: booking.title,
        serviceSubtitle: booking.subtitle,
        category: booking.category || 'machinery',
        date: new Date().toISOString(),
        timeSlot: slot,
        amount: booking.amount,
        paymentMethod: payment,
        provider: booking.providerId || undefined,
      });
      showToast('✅ Booking confirmed! Payment successful');
      onSuccess && onSuccess(data);
      onClose();
    } catch (err) {
      showToast(err.response?.data?.message || 'Booking failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <div onClick={onClose} style={{ position:'fixed', inset:0, background:'rgba(0,0,0,.45)', zIndex:200 }} />
      <div style={{
        position:'fixed', bottom:0, left:'50%', transform:'translateX(-50%)',
        width:'100%', maxWidth:480, background:'#fff', borderRadius:'20px 20px 0 0',
        padding:'20px 16px 32px', zIndex:201, maxHeight:'90vh', overflowY:'auto'
      }}>
        <div style={{ width:40, height:4, background:'var(--gray-200)', borderRadius:2, margin:'0 auto 16px' }} />
        <div style={{ fontSize:17, fontWeight:700, marginBottom:3 }}>{booking.title}</div>
        <div style={{ fontSize:13, color:'var(--gray-500)', marginBottom:16 }}>{booking.subtitle}</div>

        <div style={{ fontSize:11, fontWeight:700, letterSpacing:'.07em', textTransform:'uppercase', color:'var(--gray-500)', marginBottom:8 }}>SELECT TIME SLOT</div>
        <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:8, marginBottom:16 }}>
          {TIME_SLOTS.map(s => (
            <div key={s.label} onClick={() => s.available && setSlot(s.label)}
              style={{
                padding:'10px 12px', borderRadius:'var(--radius-sm)', textAlign:'center', cursor: s.available ? 'pointer' : 'not-allowed',
                border: `1.5px solid ${slot === s.label ? 'var(--green)' : s.available ? 'var(--gray-200)' : 'var(--gray-100)'}`,
                background: slot === s.label ? 'var(--green-pale)' : s.available ? '#fff' : 'var(--gray-50)',
                opacity: s.available ? 1 : 0.6
              }}>
              <div style={{ fontSize:12, fontWeight:600, color: slot === s.label ? 'var(--green)' : 'var(--gray-700)' }}>{s.label}</div>
              <div style={{ fontSize:10, marginTop:2, color: s.available ? 'var(--green)' : 'var(--gray-400)' }}>
                {s.time} · {s.available ? 'Available' : 'Booked'}
              </div>
            </div>
          ))}
        </div>

        <div style={{ fontSize:11, fontWeight:700, letterSpacing:'.07em', textTransform:'uppercase', color:'var(--gray-500)', marginBottom:8 }}>PAYMENT METHOD</div>
        <div style={{ display:'flex', flexDirection:'column', gap:7, marginBottom:16 }}>
          {PAYMENT_METHODS.map(m => (
            <div key={m.id} onClick={() => setPayment(m.id)}
              style={{ display:'flex', alignItems:'center', gap:10, padding:'10px 12px', borderRadius:'var(--radius-sm)', cursor:'pointer',
                border:`1.5px solid ${payment === m.id ? 'var(--green)' : 'var(--gray-200)'}`,
                background: payment === m.id ? 'var(--green-xpale)' : '#fff' }}>
              <span style={{ fontSize:20 }}>{m.icon}</span>
              <span style={{ fontSize:13, fontWeight:500, flex:1 }}>{m.label}</span>
              <div style={{ width:16, height:16, borderRadius:'50%', border:`2px solid ${payment === m.id ? 'var(--green)' : 'var(--gray-300)'}`, background: payment === m.id ? 'var(--green)' : 'transparent' }} />
            </div>
          ))}
        </div>

        <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', padding:'12px 0', borderTop:'1px solid var(--gray-100)', borderBottom:'1px solid var(--gray-100)', marginBottom:14 }}>
          <span style={{ fontSize:13, color:'var(--gray-500)' }}>Total Amount</span>
          <span style={{ fontSize:22, fontWeight:700, color:'var(--green)' }}>₹{booking.amount?.toLocaleString()}</span>
        </div>
        <button className="btn-primary w-full" style={{ padding:13, fontSize:15 }} onClick={handleConfirm} disabled={loading}>
          {loading ? <span className="spinner" /> : 'Pay & Confirm Booking'}
        </button>
        <button onClick={onClose} style={{ width:'100%', background:'none', border:'none', padding:'10px', fontSize:13, color:'var(--gray-500)', marginTop:6 }}>Cancel</button>
      </div>
    </>
  );
}
