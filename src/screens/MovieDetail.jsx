import { useNavigate } from 'react-router-dom';
import HomeIndicator from '../components/HomeIndicator';

const cast = [
  { name: 'Amy\nAdams', color: 'linear-gradient(135deg,#9B8FFF,#6f63d8)' },
  { name: 'Jeremy\nRenner', color: 'linear-gradient(135deg,#FF6B4A,#ff9166)' },
  { name: 'Forest\nWhitaker', color: 'linear-gradient(135deg,#4ECDC4,#3aa89f)' },
  { name: 'Michael\nStuhlbarg', color: 'linear-gradient(135deg,#6b5bd8,#9B8FFF)' },
];

const similar = [
  { src: '/uploads/pasted-1782599322703-0.png', title: 'Dune' },
  { src: null, title: 'Interstellar' },
  { src: null, title: 'Contact' },
];

export default function MovieDetail() {
  const navigate = useNavigate();

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
      <div style={{ flex: 1, overflowY: 'auto', position: 'relative' }}>
        {/* Hero backdrop */}
        <div style={{ position: 'relative', height: 300, background: '#161616' }}>
          <img src="/uploads/pasted-1782599107644-0.png" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} alt="Arrival" />
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(110% 80% at 65% 25%,rgba(78,205,196,.18),transparent 55%)' }} />
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(180deg,rgba(15,15,15,.35) 0%,transparent 30%,rgba(15,15,15,.55) 72%,#0F0F0F 100%)' }} />

          {/* Top bar */}
          <div style={{ position: 'absolute', top: 14, left: 0, right: 0, display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 20px' }}>
            <button onClick={() => navigate(-1)} style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(15,15,15,.55)', backdropFilter: 'blur(8px)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#F2F0ED" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7"/></svg>
            </button>
            <div style={{ display: 'flex', gap: 8, alignItems: 'center', color: '#F2F0ED' }}>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, fontWeight: 600 }}>9:41</span>
            </div>
            <button style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(15,15,15,.55)', backdropFilter: 'blur(8px)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#F2F0ED"><circle cx="5" cy="12" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="19" cy="12" r="1.8"/></svg>
            </button>
          </div>

          {/* Movie info overlay */}
          <div style={{ position: 'absolute', left: 20, right: 20, bottom: 14, display: 'flex', gap: 14, alignItems: 'flex-end' }}>
            <div style={{ flex: '0 0 auto', width: 84, height: 120, borderRadius: 10, overflow: 'hidden', background: '#1a1a1a', boxShadow: '0 10px 24px rgba(0,0,0,.6)', position: 'relative' }}>
              <img src="/uploads/pasted-1782599107644-0.png" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} alt="" />
            </div>
            <div style={{ flex: 1, paddingBottom: 2 }}>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 900, fontSize: 26, lineHeight: 0.98, color: '#fff', letterSpacing: '-0.01em' }}>Arrival</div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12.5, color: '#bcbcbc', marginTop: 6 }}>2016 · 1h 56m · PG-13</div>
              <div style={{ display: 'flex', gap: 6, marginTop: 9 }}>
                {['Sci-Fi', 'Drama'].map(g => (
                  <span key={g} style={{ fontFamily: "'Inter', sans-serif", fontSize: 10.5, color: '#9B8FFF', background: 'rgba(155,143,255,.14)', borderRadius: 999, padding: '4px 10px' }}>{g}</span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Match score */}
        <div style={{ padding: '18px 20px 0', display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ position: 'relative', width: 74, height: 74, flex: '0 0 auto' }}>
            <svg width="74" height="74" viewBox="0 0 74 74">
              <circle cx="37" cy="37" r="32" fill="none" stroke="#242424" strokeWidth="6"/>
              <circle cx="37" cy="37" r="32" fill="none" stroke="#FF6B4A" strokeWidth="6" strokeLinecap="round" strokeDasharray="201" strokeDashoffset="18" transform="rotate(-90 37 37)"/>
            </svg>
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'JetBrains Mono', monospace", fontWeight: 800, fontSize: 19, color: '#FF6B4A' }}>91%</div>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 14, color: '#F2F0ED' }}>Strong match for you</div>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12.5, lineHeight: 1.4, color: '#8A8A8A', marginTop: 3 }}>Cerebral, emotional sci-fi — right in your wheelhouse.</div>
          </div>
        </div>

        {/* Where to watch */}
        <div style={{ padding: '20px 20px 0' }}>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8A8A8A', marginBottom: 11 }}>Where to Watch</div>
          <div style={{ display: 'flex', gap: 10 }}>
            {[{ label: 'NETFLIX', color: '#E50914' }, { label: 'MAX', color: '#9B8FFF' }, { label: 'hulu', color: '#4ECDC4' }].map(s => (
              <div key={s.label} style={{ flex: 1, height: 46, borderRadius: 12, background: '#1A1A1A', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 13, color: s.color, cursor: 'pointer' }}>{s.label}</div>
            ))}
            <div style={{ flex: '0 0 46px', height: 46, borderRadius: 12, background: '#1A1A1A', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#8A8A8A" strokeWidth="2.4" strokeLinecap="round"><path d="M9 6l6 6-6 6"/></svg>
            </div>
          </div>
        </div>

        {/* Cast */}
        <div style={{ padding: '22px 0 0' }}>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8A8A8A', margin: '0 20px 12px' }}>Cast</div>
          <div style={{ display: 'flex', gap: 16, overflowX: 'auto', padding: '0 20px 4px' }}>
            {cast.map(c => (
              <div key={c.name} style={{ flex: '0 0 auto', textAlign: 'center', width: 58 }}>
                <div style={{ width: 58, height: 58, borderRadius: '50%', background: c.color, marginBottom: 6 }} />
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 600, color: '#F2F0ED', lineHeight: 1.15 }}>{c.name.split('\n').map((l, i) => <span key={i}>{l}{i < 1 && <br/>}</span>)}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Synopsis */}
        <div style={{ padding: '20px 20px 0' }}>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8A8A8A', marginBottom: 10 }}>Synopsis</div>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13.5, lineHeight: 1.6, color: '#cfcfcf' }}>When mysterious spacecraft touch down across the globe, a linguist is recruited to make contact. As she races to find a way to communicate, she confronts questions that reach beyond language itself.</div>
        </div>

        {/* Private rating row */}
        <div style={{ padding: '20px 20px 0' }}>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8A8A8A', marginBottom: 10 }}>Your Rating</div>
          <div style={{ background: '#1A1A1A', borderRadius: 14, padding: '14px 16px' }}>
            <div style={{ display: 'flex', gap: 8, marginBottom: 10 }}>
              {[1, 2, 3, 4, 5].map(star => (
                <svg key={star} width="28" height="28" viewBox="0 0 24 24" fill="#FFC93C" stroke="none">
                  <path d="M12 3l2.6 5.6 6 .6-4.5 4.2 1.2 5.9L12 16.9 6.7 19.3l1.2-5.9L3.4 9.2l6-.6z"/>
                </svg>
              ))}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#6b6b6b" strokeWidth="2">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>
              </svg>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: '#6b6b6b', fontStyle: 'italic' }}>Your ratings are private. They just make your picks smarter.</span>
            </div>
          </div>
        </div>

        {/* Similar titles */}
        <div style={{ padding: '22px 0 16px' }}>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8A8A8A', margin: '0 20px 12px' }}>Similar Titles</div>
          <div style={{ display: 'flex', gap: 13, overflowX: 'auto', padding: '0 20px 4px' }}>
            {similar.map(s => (
              <div key={s.title} style={{ flex: '0 0 auto', width: 104, height: 152, borderRadius: 12, overflow: 'hidden', position: 'relative', background: '#1a1a1a', cursor: 'pointer' }}>
                {s.src && <img src={s.src} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} alt={s.title} />}
                {!s.src && <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Inter', sans-serif", fontSize: 11, color: '#6b6b6b', padding: 8, textAlign: 'center' }}>{s.title}</div>}
              </div>
            ))}
          </div>
        </div>
        <div style={{ height: 90 }} />
      </div>

      {/* Floating action bar */}
      <div style={{ position: 'absolute', left: 14, right: 14, bottom: 14, height: 62, borderRadius: 18, background: 'rgba(26,26,26,.82)', backdropFilter: 'blur(16px)', border: '1px solid rgba(255,255,255,.06)', display: 'flex', alignItems: 'center', padding: '0 8px', boxShadow: '0 14px 34px rgba(0,0,0,.5)' }}>
        {[
          { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#FFC93C" strokeWidth="1.6" strokeLinejoin="round"><path d="M12 3l2.6 5.6 6 .6-4.5 4.2 1.2 5.9L12 16.9 6.7 19.3l1.2-5.9L3.4 9.2l6-.6z" fill="#FFC93C"/></svg>, label: 'Rate' },
          { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9B8FFF" strokeWidth="2" strokeLinejoin="round"><path d="M6 4h12v16l-6-4-6 4z"/></svg>, label: 'Watchlist' },
          { icon: <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#4ECDC4" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="6" cy="12" r="2.4"/><circle cx="17" cy="6" r="2.4"/><circle cx="17" cy="18" r="2.4"/><path d="M8 11l7-4M8 13l7 4"/></svg>, label: 'Share' },
        ].map(a => (
          <div key={a.label} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, cursor: 'pointer' }}>
            {a.icon}
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 10, color: '#8A8A8A' }}>{a.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
