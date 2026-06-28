import { useNavigate } from 'react-router-dom';
import StatusBar from '../components/StatusBar';
import HomeIndicator from '../components/HomeIndicator';

const sliders = [
  { label: 'Pacing', left: 'Slow burn', right: 'Fast-paced', pos: 62 },
  { label: 'Tone', left: 'Dark', right: 'Light', pos: 34 },
  { label: 'Complexity', left: 'Simple', right: 'Layered', pos: 82 },
  { label: 'Mainstream', left: 'Indie', right: 'Blockbuster', pos: 44 },
];

export default function TasteProfile() {
  const navigate = useNavigate();

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <StatusBar />
      <div style={{ flex: 1, overflowY: 'auto', padding: '8px 24px 28px' }}>
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: '#9B8FFF', marginTop: 6 }}>Your profile is ready</div>
        <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 30, lineHeight: 1.04, letterSpacing: '-0.02em', color: '#F2F0ED', marginTop: 6 }}>Your Taste<br/>Profile</div>

        {/* Radar chart */}
        <div style={{ display: 'flex', justifyContent: 'center', margin: '14px 0 2px' }}>
          <svg width="232" height="220" viewBox="0 0 220 200">
            <g transform="translate(0,-5)">
              <polygon points="110,20 173.6,46.4 200,110 173.6,173.6 110,200 46.4,173.6 20,110 46.4,46.4" fill="none" stroke="#2a2a2a" strokeWidth="1"/>
              <polygon points="110,50.6 152,68 169.4,110 152,152 110,169.4 68,152 50.6,110 68,68" fill="none" stroke="#242424" strokeWidth="1"/>
              <polygon points="110,80.3 131,89 139.7,110 131,131 110,139.7 89,131 80.3,110 89,89" fill="none" stroke="#242424" strokeWidth="1"/>
              <line x1="110" y1="110" x2="110" y2="20" stroke="#222" strokeWidth="1"/><line x1="110" y1="110" x2="173.6" y2="46.4" stroke="#222" strokeWidth="1"/><line x1="110" y1="110" x2="200" y2="110" stroke="#222" strokeWidth="1"/><line x1="110" y1="110" x2="173.6" y2="173.6" stroke="#222" strokeWidth="1"/><line x1="110" y1="110" x2="110" y2="200" stroke="#222" strokeWidth="1"/><line x1="110" y1="110" x2="46.4" y2="173.6" stroke="#222" strokeWidth="1"/><line x1="110" y1="110" x2="20" y2="110" stroke="#222" strokeWidth="1"/><line x1="110" y1="110" x2="46.4" y2="46.4" stroke="#222" strokeWidth="1"/>
              <polygon points="110,60.5 160.9,59.1 191,110 132.3,132.3 110,186.5 78.2,141.8 24.5,110 71.8,71.8" fill="rgba(155,143,255,.22)" stroke="#9B8FFF" strokeWidth="2" strokeLinejoin="round"/>
              <circle cx="110" cy="60.5" r="2.6" fill="#9B8FFF"/><circle cx="160.9" cy="59.1" r="2.6" fill="#9B8FFF"/><circle cx="191" cy="110" r="2.6" fill="#9B8FFF"/><circle cx="132.3" cy="132.3" r="2.6" fill="#9B8FFF"/><circle cx="110" cy="186.5" r="2.6" fill="#9B8FFF"/><circle cx="78.2" cy="141.8" r="2.6" fill="#9B8FFF"/><circle cx="24.5" cy="110" r="2.6" fill="#9B8FFF"/><circle cx="71.8" cy="71.8" r="2.6" fill="#9B8FFF"/>
              <g fontFamily="Inter,sans-serif" fontSize="10" fontWeight="600" fill="#8A8A8A">
                <text x="110" y="13" textAnchor="middle">Action</text>
                <text x="178" y="44" textAnchor="start">Comedy</text>
                <text x="206" y="113" textAnchor="start">Drama</text>
                <text x="178" y="186" textAnchor="start">Horror</text>
                <text x="110" y="198" textAnchor="middle" fill="#F2F0ED">Sci-Fi</text>
                <text x="42" y="186" textAnchor="end">Romance</text>
                <text x="14" y="113" textAnchor="end" fill="#F2F0ED">Thriller</text>
                <text x="42" y="44" textAnchor="end">Docs</text>
              </g>
            </g>
          </svg>
        </div>

        <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 16, color: '#F2F0ED', margin: '6px 0 14px' }}>Your Taste DNA</div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {sliders.map(s => (
            <div key={s.label}>
              <div style={{ display: 'flex', justifyContent: 'space-between', fontFamily: "'Inter', sans-serif", fontSize: 11, color: '#8A8A8A', marginBottom: 7 }}>
                <span>{s.left}</span>
                <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 600, color: '#F2F0ED', fontSize: 12 }}>{s.label}</span>
                <span>{s.right}</span>
              </div>
              <div style={{ height: 5, borderRadius: 999, background: '#242424', position: 'relative' }}>
                <div style={{ position: 'absolute', left: `${s.pos}%`, top: '50%', width: 15, height: 15, borderRadius: '50%', background: '#9B8FFF', transform: 'translate(-50%,-50%)', boxShadow: '0 0 12px rgba(155,143,255,.55)' }} />
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 20, background: '#1A1A1A', borderRadius: 16, padding: '16px 17px' }}>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, lineHeight: 1.55, color: '#F2F0ED' }}>
            You gravitate toward <span style={{ color: '#9B8FFF', fontWeight: 600 }}>layered, dialogue-driven</span> films with dark humor. Soft spot for 90s thrillers and anything with an ensemble cast.
          </div>
        </div>

        <button
          onClick={() => navigate('/discover')}
          style={{ marginTop: 18, width: '100%', height: 54, borderRadius: 16, background: 'linear-gradient(135deg,#FF6B4A,#ff8a5a)', boxShadow: '0 12px 30px rgba(255,107,74,.35)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 16, color: '#fff' }}
        >
          Start Discovering
        </button>
      </div>
      <HomeIndicator />
    </div>
  );
}
