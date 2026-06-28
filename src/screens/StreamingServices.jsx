import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StatusBar from '../components/StatusBar';

const services = [
  { id: 'netflix', name: 'Netflix', color: '#E50914', bg: 'rgba(229,9,20,.15)' },
  { id: 'hulu', name: 'Hulu', color: '#1CE783', bg: 'rgba(28,231,131,.15)' },
  { id: 'max', name: 'Max', color: '#002BE7', bg: 'rgba(0,43,231,.15)' },
  { id: 'disney', name: 'Disney+', color: '#113CCF', bg: 'rgba(17,60,207,.15)' },
  { id: 'prime', name: 'Prime', color: '#00A8E1', bg: 'rgba(0,168,225,.15)' },
  { id: 'apple', name: 'Apple TV+', color: '#A3A3A3', bg: 'rgba(163,163,163,.15)' },
  { id: 'peacock', name: 'Peacock', color: '#FF6B00', bg: 'rgba(255,107,0,.15)' },
  { id: 'paramount', name: 'Paramount+', color: '#0064FF', bg: 'rgba(0,100,255,.15)' },
  { id: 'tubi', name: 'Tubi', color: '#FA541C', bg: 'rgba(250,84,28,.15)' },
  { id: 'pluto', name: 'Pluto TV', color: '#FFC200', bg: 'rgba(255,194,0,.15)' },
];

export default function StreamingServices() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState(new Set(['netflix', 'hulu']));
  const [scope, setScope] = useState('myServices');

  const toggle = (id) => {
    setSelected(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id); else next.add(id);
      return next;
    });
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', background: '#0F0F0F' }}>
      <StatusBar />

      <div style={{ flex: 1, overflowY: 'auto', padding: '0 22px' }}>
        {/* Back */}
        <div style={{ padding: '8px 0 20px' }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8A8A8A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ cursor: 'pointer' }} onClick={() => navigate(-1)}>
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
        </div>

        <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 26, color: '#F2F0ED', lineHeight: 1.2, marginBottom: 6 }}>
          Where do you watch?
        </div>
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#8A8A8A', marginBottom: 22, lineHeight: 1.5 }}>
          Select your streaming services so we know what's available to you.
        </div>

        {/* Scope toggle */}
        <div style={{ background: '#1A1A1A', borderRadius: 14, padding: 4, display: 'flex', marginBottom: 22, border: '1px solid #262626' }}>
          {[
            { id: 'myServices', label: 'Only my services' },
            { id: 'entireLibrary', label: 'Entire library' },
          ].map(opt => (
            <button
              key={opt.id}
              onClick={() => setScope(opt.id)}
              style={{
                flex: 1, padding: '9px 8px', borderRadius: 10, border: 'none', cursor: 'pointer',
                background: scope === opt.id ? '#FF6B4A' : 'none',
                fontFamily: "'Inter', sans-serif", fontSize: 12.5, fontWeight: 600,
                color: scope === opt.id ? '#fff' : '#8A8A8A',
                transition: 'all .15s',
              }}
            >{opt.label}</button>
          ))}
        </div>

        {scope === 'entireLibrary' && (
          <div style={{ background: 'rgba(78,205,196,.08)', border: '1px solid rgba(78,205,196,.2)', borderRadius: 12, padding: '10px 14px', marginBottom: 18, fontFamily: "'Inter', sans-serif", fontSize: 12, color: '#4ECDC4', lineHeight: 1.5 }}>
            In library mode we'll still tag availability — rent, buy, or subscribe — on every pick.
          </div>
        )}

        {/* Service grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 16 }}>
          {services.map(svc => {
            const on = selected.has(svc.id);
            return (
              <div
                key={svc.id}
                onClick={() => toggle(svc.id)}
                style={{
                  background: on ? svc.bg : '#1A1A1A',
                  border: `1.5px solid ${on ? svc.color : '#262626'}`,
                  borderRadius: 14, padding: '14px 8px', cursor: 'pointer',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7,
                  position: 'relative', transition: 'all .15s',
                }}
              >
                {on && (
                  <div style={{ position: 'absolute', top: 7, right: 7, width: 16, height: 16, borderRadius: '50%', background: '#FF6B4A', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="9" height="9" viewBox="0 0 12 12" fill="none" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M2 6l3 3 5-5"/>
                    </svg>
                  </div>
                )}
                <div style={{ width: 36, height: 36, borderRadius: 10, background: svc.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 13, color: svc.color }}>{svc.name.charAt(0)}</span>
                </div>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 500, color: on ? '#F2F0ED' : '#8A8A8A', textAlign: 'center', lineHeight: 1.2 }}>{svc.name}</span>
              </div>
            );
          })}
          {/* Other dashed */}
          <div style={{ background: '#161616', border: '1.5px dashed #262626', borderRadius: 14, padding: '14px 8px', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7 }}>
            <div style={{ width: 36, height: 36, borderRadius: 10, background: '#242424', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b6b6b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14M5 12h14"/>
              </svg>
            </div>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 500, color: '#6b6b6b', textAlign: 'center' }}>Other</span>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{ padding: '12px 22px 20px', borderTop: '1px solid #1f1f1f', background: '#0F0F0F' }}>
        <button
          onClick={() => navigate('/discover')}
          style={{
            width: '100%', padding: '15px', borderRadius: 16, border: 'none', cursor: 'pointer',
            background: selected.size > 0 ? 'linear-gradient(135deg,#FF6B4A,#ff8a5a)' : '#242424',
            fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 16,
            color: selected.size > 0 ? '#fff' : '#6b6b6b',
            boxShadow: selected.size > 0 ? '0 8px 24px rgba(255,107,74,.35)' : 'none',
          }}
        >
          {selected.size > 0 ? `Continue with ${selected.size} service${selected.size !== 1 ? 's' : ''}` : 'Select at least one'}
        </button>
      </div>
    </div>
  );
}
