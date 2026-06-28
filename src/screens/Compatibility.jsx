import StatusBar from '../components/StatusBar';
import HomeIndicator from '../components/HomeIndicator';

export default function Compatibility() {
  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', position: 'relative' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(80% 50% at 50% 22%,rgba(255,107,74,.16),transparent 60%),radial-gradient(70% 50% at 50% 78%,rgba(155,143,255,.14),transparent 60%)', pointerEvents: 'none' }} />
      <StatusBar />

      <div style={{ flex: 1, overflowY: 'auto', padding: '6px 24px 24px', position: 'relative', textAlign: 'center' }}>
        <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: '0.16em', textTransform: 'uppercase', color: '#FF6B4A', marginTop: 8 }}>Taste Match</div>

        {/* Score */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, marginTop: 18 }}>
          <div style={{ width: 78, height: 78, borderRadius: '50%', background: 'linear-gradient(135deg,#FF6B4A,#ff9166)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 30, color: '#fff', boxShadow: '0 0 30px rgba(255,107,74,.4)', border: '3px solid #0F0F0F' }}>A</div>
          <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 800, fontSize: 64, letterSpacing: '-0.03em', color: '#F2F0ED', animation: 'flkPulse 2.6s ease-in-out infinite', padding: '0 4px' }}>78<span style={{ fontSize: 30, color: '#8A8A8A' }}>%</span></div>
          <div style={{ width: 78, height: 78, borderRadius: '50%', background: 'linear-gradient(135deg,#9B8FFF,#6f63d8)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 30, color: '#fff', boxShadow: '0 0 30px rgba(155,143,255,.4)', border: '3px solid #0F0F0F' }}>S</div>
        </div>
        <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 18, color: '#F2F0ED', marginTop: 14 }}>You & Sarah are a great match</div>

        {/* Overlap */}
        <div style={{ marginTop: 22, textAlign: 'left', background: 'rgba(26,26,26,.7)', backdropFilter: 'blur(10px)', border: '1px solid rgba(78,205,196,.18)', borderRadius: 16, padding: '15px 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 11 }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#4ECDC4', display: 'block' }} />
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#4ECDC4' }}>Your Overlap</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {['Dark Comedy', 'Thriller', 'Sci-Fi', 'A24'].map(t => (
              <span key={t} style={{ fontFamily: "'Inter', sans-serif", fontSize: 12.5, fontWeight: 600, color: '#0F0F0F', background: '#4ECDC4', borderRadius: 999, padding: '6px 13px' }}>{t}</span>
            ))}
          </div>
        </div>

        {/* Differences */}
        <div style={{ marginTop: 12, textAlign: 'left', background: 'rgba(26,26,26,.7)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,107,74,.18)', borderRadius: 16, padding: '15px 16px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, marginBottom: 9 }}>
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#FF6B4A', display: 'block' }} />
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: '0.08em', textTransform: 'uppercase', color: '#FF6B4A' }}>Where You Differ</span>
          </div>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13.5, lineHeight: 1.5, color: '#cfcfcf' }}>
            You love <span style={{ color: '#F2F0ED', fontWeight: 600 }}>horror</span>. Sarah does not. She leans <span style={{ color: '#F2F0ED', fontWeight: 600 }}>rom-coms</span> — your blind spot.
          </div>
        </div>

        {/* Perfect movie */}
        <div style={{ marginTop: 18, textAlign: 'left' }}>
          <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8A8A8A', marginBottom: 11 }}>Your Perfect Movie</div>
          <div style={{ borderRadius: 16, overflow: 'hidden', position: 'relative', height: 150, background: '#161616', display: 'flex', alignItems: 'flex-end' }}>
            <img src="/uploads/pasted-1782599382800-0.png" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} alt="Knives Out" />
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(90% 70% at 75% 20%,rgba(155,143,255,.2),transparent 55%)' }} />
            <div style={{ position: 'absolute', top: 12, right: 12, padding: '6px 11px', borderRadius: 999, background: 'linear-gradient(135deg,#4ECDC4,#3aa89f)', fontFamily: "'JetBrains Mono', monospace", fontWeight: 800, fontSize: 13, color: '#0F0F0F' }}>95%</div>
            <div style={{ position: 'relative', padding: '16px 16px' }}>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 900, fontSize: 22, lineHeight: 0.96, color: '#fff' }}>Knives Out</div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: '#cfcfcf', marginTop: 5 }}>Sharp, funny, twisty — the bridge you'll both adore.</div>
            </div>
          </div>
        </div>

        {/* Share CTA */}
        <button style={{ marginTop: 20, width: '100%', height: 56, borderRadius: 16, background: 'linear-gradient(135deg,#FF6B4A,#9B8FFF)', boxShadow: '0 14px 34px rgba(255,107,74,.3)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9, fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 16, color: '#fff' }}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 12v7a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-7"/>
            <path d="M12 3v13M7 8l5-5 5 5"/>
          </svg>
          Share Your Match
        </button>
      </div>
      <HomeIndicator />
    </div>
  );
}
