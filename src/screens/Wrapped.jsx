import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import HomeIndicator from '../components/HomeIndicator';

const cards = [
  {
    id: 'year',
    bg: 'linear-gradient(160deg, #FF6B4A 0%, #ff3a1a 40%, #1a0a06 100%)',
    grain: true,
    content: () => (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '60px 32px 48px' }}>
        <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 900, fontSize: 13, letterSpacing: '0.18em', color: 'rgba(255,255,255,.5)', textTransform: 'uppercase', marginBottom: 'auto' }}>ENCORE · 2024 WRAPPED</div>
        <div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 800, fontSize: 96, lineHeight: 1, color: '#fff', marginBottom: 16, textShadow: '0 0 60px rgba(255,107,74,.6)' }}>312</div>
          <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 26, color: 'rgba(255,255,255,.9)', marginBottom: 10 }}>films & shows<br />watched this year</div>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: 'rgba(255,255,255,.55)', lineHeight: 1.5 }}>That's 26 days of your life well spent.</div>
        </div>
      </div>
    ),
  },
  {
    id: 'genre',
    bg: 'linear-gradient(160deg, #9B8FFF 0%, #5a4fcf 40%, #0d0b1e 100%)',
    grain: true,
    content: () => (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '60px 32px 48px' }}>
        <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 900, fontSize: 13, letterSpacing: '0.18em', color: 'rgba(255,255,255,.5)', textTransform: 'uppercase', marginBottom: 'auto' }}>YOUR TOP GENRE</div>
        <div>
          <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 900, fontSize: 64, lineHeight: 1, color: '#fff', marginBottom: 14, textShadow: '0 0 40px rgba(155,143,255,.5)' }}>Thriller</div>
          <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
            {['Psychological', 'Crime', 'Sci-Fi'].map(tag => (
              <div key={tag} style={{ background: 'rgba(255,255,255,.12)', borderRadius: 999, padding: '5px 12px' }}>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,.8)' }}>{tag}</span>
              </div>
            ))}
          </div>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: 'rgba(255,255,255,.55)', lineHeight: 1.5 }}>You watched <span style={{ color: '#fff', fontWeight: 600 }}>94</span> thrillers. Your peak was October.</div>
        </div>
      </div>
    ),
  },
  {
    id: 'shift',
    bg: 'linear-gradient(160deg, #4ECDC4 0%, #2a9b93 40%, #051312 100%)',
    grain: true,
    content: () => (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '60px 32px 48px' }}>
        <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 900, fontSize: 13, letterSpacing: '0.18em', color: 'rgba(255,255,255,.5)', textTransform: 'uppercase', marginBottom: 'auto' }}>TASTE SHIFT</div>
        <div>
          <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 28, color: '#fff', marginBottom: 20, lineHeight: 1.2 }}>Your taste got darker this year.</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            {[
              { label: 'Intensity', from: 60, to: 84, color: '#FF6B4A' },
              { label: 'Dialogue', from: 72, to: 88, color: '#9B8FFF' },
              { label: 'Artsy', from: 45, to: 71, color: '#4ECDC4' },
            ].map(d => (
              <div key={d.label}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: 'rgba(255,255,255,.7)' }}>{d.label}</span>
                  <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, color: '#fff' }}>{d.from}% → {d.to}%</span>
                </div>
                <div style={{ height: 5, background: 'rgba(255,255,255,.12)', borderRadius: 999, overflow: 'hidden' }}>
                  <div style={{ height: '100%', width: `${d.to}%`, background: d.color, borderRadius: 999 }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
  },
  {
    id: 'share',
    bg: 'linear-gradient(160deg, #1a1a1a 0%, #0F0F0F 100%)',
    grain: false,
    content: () => (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', padding: '60px 32px 48px', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 'auto' }}>
          <div style={{ width: 36, height: 36, borderRadius: 10, background: 'linear-gradient(135deg,#FF6B4A,#ff8a5a)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 20px rgba(255,107,74,.5)' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
              <path d="M5 8h14M5 12h9M5 16h11" stroke="#fff" strokeWidth="2.2" strokeLinecap="round"/>
            </svg>
          </div>
          <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 900, fontSize: 22, letterSpacing: '0.08em', color: '#F2F0ED' }}>ENCORE</span>
        </div>

        <div style={{ textAlign: 'center', marginBottom: 32 }}>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 72, fontWeight: 800, color: '#F2F0ED', lineHeight: 1, marginBottom: 8, background: 'linear-gradient(135deg,#FF6B4A,#9B8FFF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>2024</div>
          <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 20, color: '#F2F0ED', marginBottom: 8 }}>Alex's Year in Film</div>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#8A8A8A', lineHeight: 1.5 }}>312 films · Thriller obsessed<br />Taste got darker · 78% with Sarah</div>
        </div>

        <button
          style={{
            width: '100%', padding: '15px', borderRadius: 16, border: 'none', cursor: 'pointer',
            background: 'linear-gradient(135deg,#FF6B4A,#9B8FFF)',
            fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 16, color: '#fff',
            boxShadow: '0 8px 28px rgba(155,143,255,.3)',
          }}
        >Share My Wrapped</button>
      </div>
    ),
  },
];

export default function Wrapped() {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);

  const handleTap = (e) => {
    const x = e.clientX;
    const w = e.currentTarget.offsetWidth;
    if (x > w / 2) {
      if (current < cards.length - 1) setCurrent(c => c + 1);
    } else {
      if (current > 0) setCurrent(c => c - 1);
    }
  };

  const card = cards[current];

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative', background: '#0F0F0F' }}>
      {/* Full-bleed card */}
      <div
        onClick={handleTap}
        style={{ flex: 1, position: 'relative', background: card.bg, overflow: 'hidden', cursor: 'pointer' }}
      >
        {/* Film grain overlay */}
        {card.grain && (
          <div style={{
            position: 'absolute', inset: 0,
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
            opacity: 0.06, mixBlendMode: 'overlay',
          }} />
        )}

        {/* Progress bars */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, display: 'flex', gap: 4, padding: '12px 16px 0', zIndex: 10 }}>
          {cards.map((_, i) => (
            <div key={i} style={{ flex: 1, height: 3, borderRadius: 999, background: i <= current ? 'rgba(255,255,255,.9)' : 'rgba(255,255,255,.2)' }} />
          ))}
        </div>

        {/* Close */}
        <div
          onClick={(e) => { e.stopPropagation(); navigate('/profile'); }}
          style={{ position: 'absolute', top: 24, right: 16, zIndex: 20, width: 32, height: 32, borderRadius: '50%', background: 'rgba(0,0,0,.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.5" strokeLinecap="round">
            <path d="M18 6L6 18M6 6l12 12"/>
          </svg>
        </div>

        {/* Content */}
        <div style={{ height: '100%' }}>
          {card.content()}
        </div>
      </div>

      <HomeIndicator />
    </div>
  );
}
