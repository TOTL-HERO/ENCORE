import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StatusBar from '../components/StatusBar';
import HomeIndicator from '../components/HomeIndicator';

const movies = [
  { id: 1, src: '/uploads/pasted-1782599137514-0.png', title: 'La La Land' },
  { id: 2, src: '/uploads/pasted-1782599185907-0.png', title: 'Parasite' },
  { id: 3, src: '/uploads/pasted-1782599107644-0.png', title: 'Arrival' },
  { id: 4, src: '/uploads/pasted-1782599382800-0.png', title: 'Knives Out' },
  { id: 5, src: '/uploads/pasted-1782599322703-0.png', title: 'Dune' },
  { id: 6, src: '/uploads/pasted-1782599211730-0.png', title: 'Hereditary' },
  { id: 7, src: '/uploads/pasted-1782599230507-0.png', title: 'Past Lives' },
  { id: 8, src: '/uploads/pasted-1782599356613-0.png', title: 'Sicario' },
  { id: 9, src: '/uploads/pasted-1782599299387-0.png', title: 'Tár' },
  { id: 10, src: '/uploads/pasted-1782599266461-0.png', title: 'Birdman' },
  { id: 11, src: '/uploads/pasted-1782599342329-0.png', title: 'Prisoners' },
  { id: 12, src: '/uploads/pasted-1782599245009-0.png', title: 'Sound of Metal' },
];

export default function PickTop5() {
  const navigate = useNavigate();
  const [selected, setSelected] = useState([1, 2, 3, 4, 5]);

  const toggle = (id) => {
    setSelected(prev => {
      if (prev.includes(id)) return prev.filter(x => x !== id);
      if (prev.length >= 5) return prev;
      return [...prev, id];
    });
  };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <StatusBar />

      <div style={{ padding: '8px 24px 12px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#8A8A8A' }}>Step 2 of 3</span>
          <span onClick={() => navigate('/onboarding/swipe')} style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600, color: '#8A8A8A', cursor: 'pointer' }}>Skip</span>
        </div>
        <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 27, lineHeight: 1.05, letterSpacing: '-0.02em', color: '#F2F0ED' }}>Pick your top 5</div>
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13.5, lineHeight: 1.45, color: '#8A8A8A', marginTop: 6 }}>The films you'd defend with your life. We'll calibrate everything around them.</div>
        <div style={{ marginTop: 14, height: 42, borderRadius: 12, background: '#1A1A1A', border: '1px solid #2a2a2a', display: 'flex', alignItems: 'center', gap: 9, padding: '0 14px' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#8A8A8A" strokeWidth="2">
            <circle cx="11" cy="11" r="7"/><path d="M21 21l-4-4" strokeLinecap="round"/>
          </svg>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 13.5, color: '#6b6b6b' }}>Search films & shows…</span>
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '0 24px 8px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 11 }}>
          {movies.map((movie, i) => {
            const rank = selected.indexOf(movie.id);
            const isSelected = rank !== -1;
            return (
              <div
                key={movie.id}
                onClick={() => toggle(movie.id)}
                style={{ position: 'relative', borderRadius: 11, overflow: 'hidden', aspectRatio: '2/3', cursor: 'pointer', outline: isSelected ? '2.5px solid #FF6B4A' : 'none', outlineOffset: isSelected ? -2.5 : 0, boxShadow: isSelected ? '0 0 18px rgba(255,107,74,.35)' : 'none', opacity: !isSelected && selected.length >= 5 ? 0.46 : 1 }}
              >
                <img src={movie.src} style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} alt={movie.title} />
                {isSelected && <div style={{ position: 'absolute', inset: 0, background: 'rgba(255,107,74,.12)' }} />}
                <div style={{ position: 'absolute', top: 6, right: 6, width: 22, height: 22, borderRadius: '50%', background: isSelected ? '#FF6B4A' : 'rgba(15,15,15,.55)', border: isSelected ? 'none' : '1.5px solid rgba(242,240,237,.6)', backdropFilter: 'blur(4px)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'JetBrains Mono', monospace", fontWeight: 800, fontSize: 12, color: '#fff', boxShadow: isSelected ? '0 2px 8px rgba(0,0,0,.4)' : 'none' }}>
                  {isSelected ? rank + 1 : ''}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ padding: '10px 24px 6px', background: 'linear-gradient(180deg,transparent,#0F0F0F 40%)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
          <div style={{ display: 'flex', gap: 5 }}>
            {[1,2,3,4,5].map(i => (
              <div key={i} style={{ width: 9, height: 9, borderRadius: '50%', background: i <= selected.length ? '#FF6B4A' : '#333' }} />
            ))}
          </div>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 13, color: '#F2F0ED' }}>{selected.length}<span style={{ color: '#8A8A8A' }}> / 5 selected</span></span>
        </div>
        <button
          onClick={() => navigate('/onboarding/swipe')}
          disabled={selected.length < 5}
          style={{ width: '100%', height: 54, borderRadius: 16, background: selected.length >= 5 ? 'linear-gradient(135deg,#FF6B4A,#ff8a5a)' : '#1A1A1A', border: 'none', cursor: selected.length >= 5 ? 'pointer' : 'default', boxShadow: selected.length >= 5 ? '0 12px 30px rgba(255,107,74,.35)' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 16, color: selected.length >= 5 ? '#fff' : '#6b6b6b' }}
        >
          Continue
        </button>
      </div>
      <HomeIndicator />
    </div>
  );
}
