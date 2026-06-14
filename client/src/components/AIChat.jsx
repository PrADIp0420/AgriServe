import React, { useState, useRef, useEffect } from 'react';
import api from '../api';

const SUGGESTS = ['🌾 Harvest timing', '🚜 Find harvester', '👨‍🌾 Labour costs', '🌤️ Weather forecast', '🚛 Transport routes'];

export default function AIChat() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Namaste! 🙏 I\'m your AgriServe AI assistant. I can help with machinery, manpower, transport, harvest timing, and crop advisory. What do you need today?' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef();

  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [messages]);

  const send = async (text) => {
    const msg = text || input.trim();
    if (!msg) return;
    setInput('');
    setMessages(m => [...m, { role: 'user', text: msg }]);
    setLoading(true);
    try {
      const { data } = await api.post('/services/ai-chat', { message: msg });
      setMessages(m => [...m, { role: 'bot', text: data.reply }]);
    } catch {
      setMessages(m => [...m, { role: 'bot', text: '⚠️ Sorry, I couldn\'t connect. Please try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* FAB */}
      <div onClick={() => setOpen(!open)}
        style={{ position: 'fixed', bottom: 90, right: 16, width: 52, height: 52, background: 'var(--green)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', boxShadow: 'var(--shadow-lg)', zIndex: 99, fontSize: 24, transition: 'transform .15s' }}
        title="AI Assistant">
        {open ? '✕' : '🤖'}
      </div>

      {/* Panel */}
      <div style={{
        position: 'fixed', bottom: 0, left: '50%', transform: `translateX(-50%) translateY(${open ? '0' : '100%'})`,
        width: '100%', maxWidth: 480, height: '70vh', background: '#fff', borderRadius: '20px 20px 0 0',
        zIndex: 250, transition: 'transform .3s cubic-bezier(.4,0,.2,1)', display: 'flex', flexDirection: 'column',
        boxShadow: 'var(--shadow-lg)'
      }}>
        {/* Header */}
        <div style={{ background: 'var(--green-dark)', borderRadius: '20px 20px 0 0', padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ fontSize: 24 }}>🤖</div>
          <div style={{ flex: 1 }}>
            <div style={{ color: '#fff', fontSize: 15, fontWeight: 700 }}>AgriServe AI Assistant</div>
            <div style={{ color: 'var(--green-pale)', fontSize: 11 }}>Ask me anything about farming</div>
          </div>
          <button onClick={() => setOpen(false)} style={{ background: 'none', border: 'none', color: 'var(--green-pale)', fontSize: 22, cursor: 'pointer' }}>✕</button>
        </div>

        {/* Messages */}
        <div style={{ flex: 1, overflowY: 'auto', padding: '12px 16px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {messages.map((m, i) => (
            <div key={i} style={{
              maxWidth: '85%', borderRadius: 'var(--radius)', padding: '10px 12px', fontSize: 13, lineHeight: 1.5,
              alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
              background: m.role === 'user' ? 'var(--green)' : 'var(--green-pale)',
              color: m.role === 'user' ? '#fff' : 'var(--gray-900)',
            }}
              dangerouslySetInnerHTML={{ __html: m.text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/\n/g, '<br/>') }} />
          ))}
          {loading && (
            <div style={{ alignSelf: 'flex-start', background: 'var(--green-pale)', padding: '10px 14px', borderRadius: 'var(--radius)', fontSize: 13 }}>
              <span className="spinner" />
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Suggest chips */}
        <div style={{ display: 'flex', gap: 6, padding: '0 16px 8px', overflowX: 'auto' }}>
          {SUGGESTS.map(s => (
            <button key={s} onClick={() => send(s.replace(/^[^\s]+\s/, ''))}
              style={{ whiteSpace: 'nowrap', background: 'var(--green-xpale)', border: '1px solid var(--green-pale)', borderRadius: 20, padding: '5px 12px', fontSize: 11, fontWeight: 600, color: 'var(--green)', cursor: 'pointer' }}>
              {s}
            </button>
          ))}
        </div>

        {/* Input */}
        <div style={{ padding: '8px 12px 12px', borderTop: '1px solid var(--gray-100)', display: 'flex', gap: 8 }}>
          <input value={input} onChange={e => setInput(e.target.value)} onKeyDown={e => e.key === 'Enter' && send()}
            style={{ flex: 1, border: '1.5px solid var(--gray-200)', borderRadius: 'var(--radius-sm)', padding: '9px 12px', fontSize: 13, outline: 'none', fontFamily: 'inherit' }}
            placeholder="Ask anything about your farm..." />
          <button className="btn-primary" onClick={() => send()} style={{ padding: '9px 14px' }}>Send</button>
        </div>
      </div>
    </>
  );
}
