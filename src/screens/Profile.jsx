import { useNavigate } from 'react-router-dom';
import StatusBar from '../components/StatusBar';
import BottomNav from '../components/BottomNav';
import HomeIndicator from '../components/HomeIndicator';
import { useState } from 'react';

const favorites = [
  '/uploads/pasted-1782599137514-0.png',
  '/uploads/pasted-1782599185907-0.png',
  '/uploads/pasted-1782599107644-0.png',
  '/uploads/pasted-1782599382800-0.png',
  '/uploads/pasted-1782599322703-0.png',
];

const stats = [
  { value: '312', label: 'Films' },
  { value: '48', label: 'Shows' },
  { value: '87', label: 'Reviews' },
  { value: '9', label: 'Lists' },
];

export default function Profile() {
  const navigate = useNavigate();

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <StatusBar />

      <div style={{ flex: 1, overflowY: 'auto', padding: '0 22px' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, padding: '10px 0 6px' }}>
          <div style={{ width: 66, height: 66, flex: '0 0 auto', borderRadius: '50%', background: 'linear-gradient(135deg,#FF6B4A,#ff9166)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 26, color: '#fff', boxShadow: '0 0 24px rgba(255,107,74,.3)' }}>A</div>
          <div style={{ flex: 1, paddingTop: 4 }}>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 20, color: '#F2F0ED', letterSpacing: '-0.01em' }}>Alex Rivera</div>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#8A8A8A' }}>@alexr · since 2024</div>
          </div>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8A8A8A" strokeWidth="1.8" style={{ cursor: 'pointer' }}>
            <circle cx="12" cy="12" r="3"/>
            <path d="M19.4 15a1.6 1.6 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.6 1.6 0 0 0-2.7 1.1V21a2 2 0 1 1-4 0v-.1A1.6 1.6 0 0 0 7 19.4a1.6 1.6 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1A1.6 1.6 0 0 0 3 13.4H3a2 2 0 1 1 0-4h.1A1.6 1.6 0 0 0 4.6 7a1.6 1.6 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1A1.6 1.6 0 0 0 9.6 3h.1A1.6 1.6 0 0 0 11 1.5V1a2 2 0 1 1 4 0v.1a1.6 1.6 0 0 0 2.7 1.1l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.6 1.6 0 0 0 1.1 2.7H21a2 2 0 1 1 0 4h-.1a1.6 1.6 0 0 0-1.5 1z"/>
          </svg>
        </div>

        {/* Stats */}
        <div style={{ display: 'flex', gap: 6, background: '#1A1A1A', borderRadius: 14, padding: '14px 6px', marginTop: 8 }}>
          {stats.map((s, i) => (
            <div key={s.label} style={{ flex: 1, textAlign: 'center', display: 'flex', flexDirection: 'column', gap: 2, borderRight: i < stats.length - 1 ? '1px solid #262626' : 'none' }}>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 19, color: '#F2F0ED' }}>{s.value}</div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 10, color: '#8A8A8A' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Taste DNA */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 18 }}>
          <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 15, color: '#F2F0ED' }}>Taste DNA</span>
          <span onClick={() => navigate('/compatibility')} style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, color: '#9B8FFF', cursor: 'pointer' }}>Expand →</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: '#1A1A1A', borderRadius: 16, padding: 12, marginTop: 9 }}>
          <svg width="116" height="108" viewBox="0 0 220 200" style={{ flex: '0 0 auto' }}>
            <g transform="translate(0,-5)">
              <polygon points="110,20 173.6,46.4 200,110 173.6,173.6 110,200 46.4,173.6 20,110 46.4,46.4" fill="none" stroke="#2a2a2a" strokeWidth="1.5"/>
              <polygon points="110,50.6 152,68 169.4,110 152,152 110,169.4 68,152 50.6,110 68,68" fill="none" stroke="#242424" strokeWidth="1.5"/>
              <polygon points="110,60.5 160.9,59.1 191,110 132.3,132.3 110,186.5 78.2,141.8 24.5,110 71.8,71.8" fill="rgba(255,107,74,.28)" stroke="#FF6B4A" strokeWidth="3" strokeLinejoin="round"/>
            </g>
          </svg>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12.5, lineHeight: 1.5, color: '#cfcfcf' }}>Layered, dialogue-driven, with a dark streak. <span style={{ color: '#FF6B4A', fontWeight: 600 }}>Thriller</span> & <span style={{ color: '#FF6B4A', fontWeight: 600 }}>Sci-Fi</span> dominant.</div>
          </div>
        </div>

        {/* Favorite Films */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 18 }}>
          <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 15, color: '#F2F0ED' }}>Favorite Films</span>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, color: '#8A8A8A', cursor: 'pointer' }}>Edit</span>
        </div>
        <div style={{ display: 'flex', gap: 8, marginTop: 9 }}>
          {favorites.map((src, i) => (
            <img key={i} src={src} style={{ flex: 1, minWidth: 0, height: 96, borderRadius: 8, objectFit: 'cover', display: 'block', cursor: 'pointer' }} alt="" />
          ))}
        </div>

        {/* Recent activity */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 18 }}>
          <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 15, color: '#F2F0ED' }}>Recent</span>
          <span onClick={() => navigate('/activity')} style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, color: '#8A8A8A', cursor: 'pointer' }}>See all</span>
        </div>
        <div style={{ display: 'flex', gap: 8, overflowX: 'auto', padding: '10px 0 4px' }}>
          {['/uploads/pasted-1782599266461-0.png', '/uploads/pasted-1782599299387-0.png', '/uploads/pasted-1782599356613-0.png', '/uploads/pasted-1782599230507-0.png'].map((src, i) => (
            <img key={i} src={src} style={{ flex: '0 0 auto', width: 78, height: 114, borderRadius: 9, objectFit: 'cover', display: 'block', cursor: 'pointer' }} alt="" />
          ))}
        </div>

        {/* Never recommend chips */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 18 }}>
          <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 15, color: '#F2F0ED' }}>Never recommend</span>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, color: '#8A8A8A', cursor: 'pointer' }}>Add genre</span>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 9 }}>
          {['Reality TV', 'Horror', 'Musical'].map(genre => (
            <div key={genre} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(255,107,74,.08)', border: '1px solid rgba(255,107,74,.25)', borderRadius: 999, padding: '6px 12px', cursor: 'pointer' }}>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 500, color: '#FF6B4A' }}>{genre}</span>
              <svg width="11" height="11" viewBox="0 0 12 12" fill="none" stroke="#FF6B4A" strokeWidth="2" strokeLinecap="round">
                <path d="M2 2l8 8M10 2l-8 8"/>
              </svg>
            </div>
          ))}
        </div>

        {/* Encore+ CTA */}
        <div style={{ marginTop: 18, borderRadius: 18, background: 'linear-gradient(135deg,rgba(155,143,255,.15),rgba(255,107,74,.1))', border: '1px solid rgba(155,143,255,.2)', padding: '16px 18px', marginBottom: 14 }}>
          <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 16, color: '#F2F0ED' }}>Encore<span style={{ color: '#FF6B4A' }}>+</span></div>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12.5, color: '#8A8A8A', marginTop: 4, lineHeight: 1.4 }}>Unlock advanced taste analytics, unlimited groups, and ad-free discovery.</div>
          <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
            <button onClick={() => navigate('/premium')} style={{ flex: 1, padding: '9px 18px', borderRadius: 10, background: 'linear-gradient(135deg,#FF6B4A,#9B8FFF)', border: 'none', cursor: 'pointer', fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 13, color: '#fff' }}>Upgrade</button>
            <button onClick={() => navigate('/wrapped')} style={{ padding: '9px 14px', borderRadius: 10, background: '#242424', border: '1px solid #2a2a2a', cursor: 'pointer', fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 13, color: '#8A8A8A' }}>2024 Wrapped</button>
          </div>
        </div>
      </div>

      <BottomNav />
      <HomeIndicator />
    </div>
  );
}
