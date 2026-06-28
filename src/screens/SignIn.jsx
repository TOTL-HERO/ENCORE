import { useNavigate } from 'react-router-dom';
import StatusBar from '../components/StatusBar';
import HomeIndicator from '../components/HomeIndicator';

const imgs = [
  '/uploads/pasted-1782599185907-0.png',
  '/uploads/pasted-1782599322703-0.png',
  '/uploads/pasted-1782599356613-0.png',
  '/uploads/pasted-1782599107644-0.png',
  '/uploads/pasted-1782599382800-0.png',
  '/uploads/pasted-1782599299387-0.png',
];

export default function SignIn() {
  const navigate = useNavigate();

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', position: 'relative', overflow: 'hidden' }}>
      {/* Poster collage background */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: 360, display: 'flex', gap: 7, padding: 0, opacity: 0.34, filter: 'blur(.5px)', WebkitMaskImage: 'linear-gradient(180deg,#000 0%,#000 30%,transparent 92%)', transform: 'rotate(-4deg) scale(1.25)', transformOrigin: 'top center', pointerEvents: 'none' }}>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 7, marginTop: -30 }}>
          <img src={imgs[0]} style={{ width: '100%', borderRadius: 8, display: 'block' }} alt="" />
          <img src={imgs[1]} style={{ width: '100%', borderRadius: 8, display: 'block' }} alt="" />
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 7, marginTop: 10 }}>
          <img src={imgs[2]} style={{ width: '100%', borderRadius: 8, display: 'block' }} alt="" />
          <img src={imgs[3]} style={{ width: '100%', borderRadius: 8, display: 'block' }} alt="" />
        </div>
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 7, marginTop: -18 }}>
          <img src={imgs[4]} style={{ width: '100%', borderRadius: 8, display: 'block' }} alt="" />
          <img src={imgs[5]} style={{ width: '100%', borderRadius: 8, display: 'block' }} alt="" />
        </div>
      </div>

      {/* Gradient overlay */}
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(90% 60% at 50% 30%,rgba(255,107,74,.1),transparent 60%),linear-gradient(180deg,rgba(15,15,15,.2) 0%,rgba(15,15,15,.85) 46%,#0F0F0F 70%)', pointerEvents: 'none' }} />

      <StatusBar />

      <div style={{ flex: 1, position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '0 28px 8px' }}>
        {/* Logo & tagline */}
        <div style={{ position: 'absolute', top: 150, left: 28, right: 28, textAlign: 'center' }}>
          <div style={{ display: 'inline-flex', alignItems: 'center', gap: 9 }}>
            <div style={{ width: 14, height: 14, borderRadius: 4, background: '#FF6B4A', boxShadow: '0 0 18px rgba(255,107,74,.7)' }} />
            <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 900, fontSize: 44, letterSpacing: '-0.03em', color: '#F2F0ED' }}>ENCORE</span>
          </div>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, lineHeight: 1.5, color: '#cfcfcf', marginTop: 14, maxWidth: 250, marginLeft: 'auto', marginRight: 'auto' }}>
            Find your next favorite — alone or with the people you watch with.
          </div>
        </div>

        {/* Auth buttons */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 11 }}>
          <button
            onClick={() => navigate('/onboarding/top5')}
            style={{ height: 54, borderRadius: 15, background: '#F2F0ED', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 11, fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 15, color: '#1a1a1a' }}
          >
            <svg width="19" height="19" viewBox="0 0 48 48">
              <path fill="#FFC107" d="M43.6 20.5h-1.9V20H24v8h11.3c-1.6 4.7-6.1 8-11.3 8a12 12 0 1 1 7.9-21l5.7-5.7A20 20 0 1 0 24 44a20 20 0 0 0 19.6-23.5z"/>
              <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8A12 12 0 0 1 24 12c3.1 0 5.9 1.2 8 3.1l5.7-5.7A20 20 0 0 0 6.3 14.7z"/>
              <path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2A12 12 0 0 1 12.7 28l-6.5 5A20 20 0 0 0 24 44z"/>
              <path fill="#1976D2" d="M43.6 20.5H24v8h11.3a12 12 0 0 1-4.1 5.6l6.2 5.2C40.9 36 44 30.6 44 24c0-1.2-.1-2.4-.4-3.5z"/>
            </svg>
            Continue with Google
          </button>

          <button
            onClick={() => navigate('/onboarding/top5')}
            style={{ height: 54, borderRadius: 15, background: '#F2F0ED', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 11, fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 15, color: '#1a1a1a' }}
          >
            <svg width="18" height="18" viewBox="0 0 24 24">
              <rect x="1" y="1" width="10" height="10" fill="#F25022"/>
              <rect x="13" y="1" width="10" height="10" fill="#7FBA00"/>
              <rect x="1" y="13" width="10" height="10" fill="#00A4EF"/>
              <rect x="13" y="13" width="10" height="10" fill="#FFB900"/>
            </svg>
            Continue with Microsoft
          </button>

          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '6px 0' }}>
            <div style={{ flex: 1, height: 1, background: '#262626' }} />
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: '#8A8A8A' }}>or import your taste</span>
            <div style={{ flex: 1, height: 1, background: '#262626' }} />
          </div>

          <button
            onClick={() => navigate('/onboarding/top5')}
            style={{ height: 58, borderRadius: 15, background: '#1A1A1A', border: '1px solid #2c2c2c', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 13, padding: '0 18px' }}
          >
            <div style={{ display: 'flex', gap: 4 }}>
              <div style={{ width: 11, height: 11, borderRadius: '50%', background: '#FF6B4A' }} />
              <div style={{ width: 11, height: 11, borderRadius: '50%', background: '#4ECDC4' }} />
              <div style={{ width: 11, height: 11, borderRadius: '50%', background: '#9B8FFF' }} />
            </div>
            <div style={{ flex: 1, textAlign: 'left' }}>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 14, color: '#F2F0ED' }}>Connect Letterboxd</div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11.5, color: '#8A8A8A', marginTop: 1 }}>Import your ratings & favorites</div>
            </div>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="#8A8A8A" strokeWidth="2.4" strokeLinecap="round">
              <path d="M9 6l6 6-6 6"/>
            </svg>
          </button>
        </div>

        <div style={{ textAlign: 'center', fontFamily: "'Inter', sans-serif", fontSize: 10.5, lineHeight: 1.5, color: '#6b6b6b', marginTop: 16, padding: '0 10px' }}>
          By continuing you agree to our <span style={{ color: '#9A9A9A', textDecoration: 'underline' }}>Terms</span> & <span style={{ color: '#9A9A9A', textDecoration: 'underline' }}>Privacy Policy</span>
        </div>
      </div>

      <HomeIndicator />
    </div>
  );
}
