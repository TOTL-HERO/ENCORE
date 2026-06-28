import { useNavigate } from 'react-router-dom';
import StatusBar from '../components/StatusBar';
import BottomNav from '../components/BottomNav';
import HomeIndicator from '../components/HomeIndicator';

export default function SyncEmpty() {
  const navigate = useNavigate();

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <StatusBar />

      {/* Header */}
      <div style={{ padding: '10px 22px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 24, color: '#F2F0ED' }}>Sync</span>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8A8A8A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ cursor: 'pointer' }}>
          <circle cx="11" cy="11" r="8"/>
          <path d="M21 21l-4.35-4.35"/>
        </svg>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 28px', textAlign: 'center' }}>
        {/* Couch illustration */}
        <div style={{ marginBottom: 32 }}>
          <svg width="160" height="120" viewBox="0 0 160 120" fill="none">
            {/* Screen glow */}
            <rect x="20" y="8" width="120" height="68" rx="8" fill="rgba(155,143,255,.06)" stroke="rgba(155,143,255,.2)" strokeWidth="1.5"/>
            <rect x="28" y="16" width="104" height="52" rx="5" fill="rgba(155,143,255,.04)"/>
            <text x="80" y="47" textAnchor="middle" fill="rgba(155,143,255,.3)" fontSize="22" fontFamily="Outfit" fontWeight="800">?</text>
            {/* Stand */}
            <rect x="72" y="76" width="16" height="10" rx="2" fill="rgba(255,255,255,.08)"/>
            <rect x="58" y="86" width="44" height="4" rx="2" fill="rgba(255,255,255,.06)"/>
            {/* Couch body */}
            <rect x="10" y="96" width="140" height="18" rx="8" fill="rgba(36,36,36,.9)" stroke="rgba(255,255,255,.06)" strokeWidth="1"/>
            <rect x="10" y="94" width="26" height="22" rx="6" fill="rgba(36,36,36,.9)" stroke="rgba(255,255,255,.06)" strokeWidth="1"/>
            <rect x="124" y="94" width="26" height="22" rx="6" fill="rgba(36,36,36,.9)" stroke="rgba(255,255,255,.06)" strokeWidth="1"/>
            {/* People silhouettes */}
            <circle cx="60" cy="94" r="8" fill="rgba(255,107,74,.3)"/>
            <circle cx="100" cy="94" r="8" fill="rgba(155,143,255,.3)"/>
          </svg>
        </div>

        <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 28, color: '#F2F0ED', marginBottom: 10 }}>Better together.</div>
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 15, color: '#8A8A8A', lineHeight: 1.6, maxWidth: 280, marginBottom: 36 }}>
          Add a partner or friend to get picks you'll both love — blended from both your tastes.
        </div>

        <button
          onClick={() => navigate('/sync/groups')}
          style={{
            width: '100%', maxWidth: 320, padding: '15px', borderRadius: 16, border: 'none', cursor: 'pointer',
            background: 'linear-gradient(135deg,#FF6B4A,#ff8a5a)',
            fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 16, color: '#fff',
            boxShadow: '0 8px 24px rgba(255,107,74,.35)', marginBottom: 12,
          }}
        >Add Your Person</button>

        <button
          style={{
            width: '100%', maxWidth: 320, padding: '14px', borderRadius: 16, border: '1px solid #262626', cursor: 'pointer',
            background: 'none',
            fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 15, color: '#8A8A8A',
          }}
        >Invite via link</button>
      </div>

      <BottomNav />
      <HomeIndicator />
    </div>
  );
}
