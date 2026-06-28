import { useNavigate } from 'react-router-dom';
import StatusBar from '../components/StatusBar';

export default function SoloOrTogether() {
  const navigate = useNavigate();

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', background: '#0F0F0F' }}>
      <StatusBar />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', padding: '0 24px 32px' }}>
        {/* Back */}
        <div style={{ padding: '8px 0 20px' }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8A8A8A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ cursor: 'pointer' }} onClick={() => navigate(-1)}>
            <path d="M19 12H5M12 19l-7-7 7-7"/>
          </svg>
        </div>

        <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 28, color: '#F2F0ED', lineHeight: 1.2, marginBottom: 6 }}>
          How are you watching?
        </div>
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#8A8A8A', marginBottom: 32, lineHeight: 1.5 }}>
          We'll personalize picks for you — solo or together.
        </div>

        {/* Solo card */}
        <div
          onClick={() => navigate('/onboarding/services')}
          style={{
            background: '#1A1A1A', borderRadius: 20, padding: '24px 22px', marginBottom: 14,
            border: '1px solid #262626', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 18,
          }}
        >
          <div style={{ width: 54, height: 54, borderRadius: 16, background: 'linear-gradient(135deg,rgba(255,107,74,.2),rgba(255,107,74,.05))', border: '1px solid rgba(255,107,74,.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#FF6B4A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 17, color: '#F2F0ED', marginBottom: 3 }}>Just me</div>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#8A8A8A', lineHeight: 1.4 }}>Picks perfectly tuned to your taste</div>
          </div>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6b6b6b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </div>

        {/* Together card */}
        <div
          onClick={() => navigate('/onboarding/services')}
          style={{
            background: '#1A1A1A', borderRadius: 20, padding: '24px 22px', marginBottom: 28,
            border: '1px solid #262626', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 18,
          }}
        >
          <div style={{ width: 54, height: 54, borderRadius: 16, background: 'linear-gradient(135deg,rgba(155,143,255,.2),rgba(155,143,255,.05))', border: '1px solid rgba(155,143,255,.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#9B8FFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 17, color: '#F2F0ED', marginBottom: 3 }}>With someone</div>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#8A8A8A', lineHeight: 1.4 }}>Blend your tastes, find your overlap</div>
          </div>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6b6b6b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18l6-6-6-6"/>
          </svg>
        </div>

        {/* Invite seed */}
        <div style={{ background: '#161616', borderRadius: 16, padding: '16px 18px', border: '1px dashed #262626', display: 'flex', alignItems: 'center', gap: 14 }}>
          <div style={{ width: 38, height: 38, borderRadius: '50%', background: '#242424', border: '1.5px dashed #3a3a3a', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b6b6b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12h14"/>
            </svg>
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#8A8A8A' }}>Invite a partner or friend later from the Sync tab</div>
          </div>
        </div>
      </div>
    </div>
  );
}
