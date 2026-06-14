import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { LOGO_B64 } from '../assets/logo';

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(false);
  const [form, setForm] = useState({
    name: '', phone: '', password: '', role: 'farmer', location: 'Kopargaon, Maharashtra'
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const { login, register, user } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  // If already logged in, redirect
  useEffect(() => {
    if (user) navigate('/home', { replace: true });
  }, [user, navigate]);

  const handle = e => {
    const { name, value } = e.target;
    setForm(f => ({ ...f, [name]: value }));
    setErrors(e => ({ ...e, [name]: '' }));
  };

  const validate = () => {
    const errs = {};
    if (!isLogin && !form.name.trim()) errs.name = 'Name is required';
    if (!form.phone.trim()) errs.phone = 'Mobile number is required';
    else if (!/^\d{10}$/.test(form.phone.replace(/\s/g, ''))) errs.phone = 'Enter a valid 10-digit number';
    if (!form.password) errs.password = 'Password is required';
    else if (form.password.length < 6) errs.password = 'Password must be at least 6 characters';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const submit = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      if (isLogin) {
        await login(form.phone.trim(), form.password);
      } else {
        await register(form.name.trim(), form.phone.trim(), form.password, form.role, form.location);
      }
      navigate('/home', { replace: true });
    } catch (err) {
      const msg = err.response?.data?.message || err.message || 'Authentication failed';
      showToast('❌ ' + msg, 'error');
      // If wrong password on login, clear just the password field
      if (isLogin) setForm(f => ({ ...f, password: '' }));
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = (field) => ({
    width: '100%',
    border: `1.5px solid ${errors[field] ? 'var(--red)' : 'var(--gray-200)'}`,
    borderRadius: 'var(--radius-sm)',
    padding: '11px 13px',
    fontSize: 14,
    outline: 'none',
    fontFamily: 'inherit',
    background: '#fff',
    color: 'var(--gray-900)',
    boxSizing: 'border-box',
    transition: 'border-color .15s',
  });

  return (
    <div style={{
      minHeight: '100vh',
      background: 'linear-gradient(160deg, var(--green-dark) 0%, var(--green) 55%, var(--green-mid) 100%)',
      display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20
    }}>
      <div style={{
        background: '#fff', borderRadius: 20, padding: '28px 24px 24px',
        width: '100%', maxWidth: 380, boxShadow: 'var(--shadow-lg)'
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: 22 }}>
          <div style={{ width: 80, height: 80, borderRadius: '50%', overflow: 'hidden', margin: '0 auto 12px', boxShadow: 'var(--shadow-lg)' }}>
            <img src={LOGO_B64} alt="AgriServe" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
          </div>
          <div style={{ fontSize: 26, fontWeight: 800, color: 'var(--green)' }}>AgriServe</div>
          <div style={{ fontSize: 13, color: 'var(--gray-500)', marginTop: 4 }}>AI-Powered Farm Services</div>
          <div style={{ fontSize: 11, color: 'var(--gray-400)', marginTop: 2 }}>Machinery · Manpower · Transport</div>
        </div>

        {/* Toggle */}
        <div style={{ display: 'flex', background: 'var(--gray-100)', borderRadius: 'var(--radius-sm)', padding: 3, marginBottom: 20 }}>
          {['Register', 'Sign In'].map((t, i) => (
            <button key={t} onClick={() => { setIsLogin(i === 1); setErrors({}); }}
              style={{
                flex: 1, padding: '8px 0', border: 'none', borderRadius: 6,
                fontSize: 13, fontWeight: 600, cursor: 'pointer', transition: 'all .2s',
                background: isLogin === (i === 1) ? '#fff' : 'transparent',
                color: isLogin === (i === 1) ? 'var(--green)' : 'var(--gray-500)',
                boxShadow: isLogin === (i === 1) ? 'var(--shadow)' : 'none',
              }}>{t}</button>
          ))}
        </div>

        {/* Register-only fields */}
        {!isLogin && (
          <>
            <div style={{ marginBottom: 12 }}>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--gray-500)', marginBottom: 5 }}>Full Name *</label>
              <input name="name" style={inputStyle('name')} placeholder="Pradip Pagare" value={form.name} onChange={handle}
                onFocus={e => e.target.style.borderColor = 'var(--green)'}
                onBlur={e => e.target.style.borderColor = errors.name ? 'var(--red)' : 'var(--gray-200)'} />
              {errors.name && <div style={{ fontSize: 11, color: 'var(--red)', marginTop: 3 }}>{errors.name}</div>}
            </div>
            <div style={{ marginBottom: 12 }}>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--gray-500)', marginBottom: 5 }}>Role</label>
              <select name="role" style={{ ...inputStyle('role'), appearance: 'none' }} value={form.role} onChange={handle}>
                <option value="farmer">🌾 Farmer</option>
                <option value="provider">🔧 Service Provider</option>
                <option value="driver">🚛 Transport Driver</option>
              </select>
            </div>
            <div style={{ marginBottom: 12 }}>
              <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--gray-500)', marginBottom: 5 }}>Location</label>
              <input name="location" style={inputStyle('location')} placeholder="Kopargaon, Maharashtra" value={form.location} onChange={handle} />
            </div>
          </>
        )}

        {/* Phone */}
        <div style={{ marginBottom: 12 }}>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--gray-500)', marginBottom: 5 }}>Mobile Number *</label>
          <input name="phone" type="tel" style={inputStyle('phone')} placeholder="9876543210" value={form.phone} onChange={handle}
            onFocus={e => e.target.style.borderColor = 'var(--green)'}
            onBlur={e => e.target.style.borderColor = errors.phone ? 'var(--red)' : 'var(--gray-200)'} />
          {errors.phone && <div style={{ fontSize: 11, color: 'var(--red)', marginTop: 3 }}>{errors.phone}</div>}
        </div>

        {/* Password */}
        <div style={{ marginBottom: 18 }}>
          <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: 'var(--gray-500)', marginBottom: 5 }}>Password *</label>
          <input name="password" type="password" style={inputStyle('password')} placeholder="Min 6 characters" value={form.password} onChange={handle}
            onFocus={e => e.target.style.borderColor = 'var(--green)'}
            onBlur={e => e.target.style.borderColor = errors.password ? 'var(--red)' : 'var(--gray-200)'}
            onKeyDown={e => e.key === 'Enter' && submit()} />
          {errors.password && <div style={{ fontSize: 11, color: 'var(--red)', marginTop: 3 }}>{errors.password}</div>}
        </div>

        <button onClick={submit} disabled={loading}
          style={{
            width: '100%', background: loading ? 'var(--gray-400)' : 'var(--green)',
            color: '#fff', border: 'none', padding: '13px', borderRadius: 'var(--radius-sm)',
            fontSize: 15, fontWeight: 700, cursor: loading ? 'not-allowed' : 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8
          }}>
          {loading
            ? <><span className="spinner" style={{ width: 18, height: 18 }} /> {isLogin ? 'Signing in...' : 'Registering...'}</>
            : isLogin ? 'Sign In →' : 'Get Started →'}
        </button>

        <div style={{ textAlign: 'center', fontSize: 12, color: 'var(--gray-500)', marginTop: 14 }}>
          {isLogin ? "Don't have an account? " : 'Already have an account? '}
          <span style={{ color: 'var(--green)', fontWeight: 700, cursor: 'pointer' }}
            onClick={() => { setIsLogin(!isLogin); setErrors({}); setForm(f => ({ ...f, password: '' })); }}>
            {isLogin ? 'Register' : 'Sign In'}
          </span>
        </div>

        {/* Demo hint */}
        {isLogin && (
          <div style={{ marginTop: 14, padding: '10px 12px', background: 'var(--green-xpale)', borderRadius: 'var(--radius-sm)', fontSize: 11, color: 'var(--green)', textAlign: 'center', border: '1px solid var(--green-pale)' }}>
            💡 First time? Switch to <strong>Register</strong> to create your account
          </div>
        )}
      </div>
    </div>
  );
}
