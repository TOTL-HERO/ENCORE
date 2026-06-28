import { useNavigate } from 'react-router-dom';

const posters = [
  '/uploads/pasted-1782599107644-0.png',
  '/uploads/pasted-1782599137514-0.png',
  '/uploads/pasted-1782599185907-0.png',
  '/uploads/pasted-1782599211730-0.png',
  '/uploads/pasted-1782599230507-0.png',
  '/uploads/pasted-1782599245009-0.png',
  '/uploads/pasted-1782599266461-0.png',
  '/uploads/pasted-1782599299387-0.png',
  '/uploads/pasted-1782599322703-0.png',
  '/uploads/pasted-1782599342329-0.png',
  '/uploads/pasted-1782599356613-0.png',
  '/uploads/pasted-1782599382800-0.png',
];

export default function Splash() {
  const navigate = useNavigate();

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative', background: '#0F0F0F' }}>
      {/* Poster collage background */}
      <div style={{ position: 'absolute', inset: 0, display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gridTemplateRows: 'repeat(4, 1fr)', gap: 3, opacity: 0.35, transform: 'scale(1.06) rotate(-2deg)', transformOrigin: 'center' }}>
        {posters.map((src, i) => (
          <img key={i} src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
        ))}
      </div>
      {/* Dark gradient overlay */}
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, rgba(15,15,15,0.4) 0%, rgba(15,15,15,0.7) 40%, rgba(15,15,15,0.95) 75%, #0F0F0F 100%)' }} />

      {/* Content */}
      <div style={{ position: 'relative', flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'flex-end', padding: '0 28px 48px' }}>
        {/* Wordmark */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 12, background: 'linear-gradient(135deg,#FF6B4A,#ff8a5a)',
            boxShadow: '0 0 28px rgba(255,107,74,.6)', display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M5 8h14M5 12h9M5 16h11" stroke="#fff" strokeWidth="2.2" strokeLinecap="round"/>
            </svg>
          </div>
          <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 900, fontSize: 36, letterSpacing: '0.08em', color: '#F2F0ED' }}>ENCORE</span>
        </div>

        <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 26, color: '#F2F0ED', textAlign: 'center', lineHeight: 1.25, marginBottom: 10 }}>
          Stop scrolling.<br />Start watching.
        </div>
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#8A8A8A', textAlign: 'center', lineHeight: 1.5, marginBottom: 36 }}>
          One tap. One perfect pick.<br />Movies and shows, just for you.
        </div>

        <button
          onClick={() => navigate('/onboarding/swipe')}
          style={{
            width: '100%', padding: '16px', borderRadius: 16, border: 'none', cursor: 'pointer',
            background: 'linear-gradient(135deg,#FF6B4A,#ff8a5a)',
            fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 16, color: '#fff',
            boxShadow: '0 8px 28px rgba(255,107,74,.4)',
            marginBottom: 12,
          }}
        >
          Get Started
        </button>
        <button
          onClick={() => navigate('/discover')}
          style={{
            width: '100%', padding: '15px', borderRadius: 16, border: '1px solid #262626', cursor: 'pointer',
            background: 'rgba(26,26,26,.8)',
            fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 16, color: '#8A8A8A',
          }}
        >
          I Have an Account
        </button>
      </div>
    </div>
  );
}
