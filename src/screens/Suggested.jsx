import { useNavigate } from 'react-router-dom';
import StatusBar from '../components/StatusBar';
import BottomNav from '../components/BottomNav';
import HomeIndicator from '../components/HomeIndicator';

const more = [
  { src: '/uploads/pasted-1782599322703-0.png', title: 'Dune', year: 2021, match: '92%', tags: 'Sci-Fi · Epic · Slow burn' },
  { src: '/uploads/pasted-1782599245009-0.png', title: 'Sound of Metal', year: 2019, match: '89%', tags: 'Drama · Intimate · Dialogue-driven' },
  { src: '/uploads/pasted-1782599230507-0.png', title: 'Past Lives', year: 2023, match: '85%', tags: 'Romance · Quiet · Layered' },
];

export default function Suggested() {
  const navigate = useNavigate();

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <StatusBar />

      <div style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ padding: '8px 22px 4px' }}>
          <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 24, color: '#F2F0ED', letterSpacing: '-0.01em' }}>Suggested for you</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 9 }}>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: '#8A8A8A' }}>Based on</span>
            {['Parasite', 'Sicario', 'Arrival'].map(t => (
              <span key={t} style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 600, color: '#9B8FFF', background: 'rgba(155,143,255,.12)', borderRadius: 999, padding: '3px 9px' }}>{t}</span>
            ))}
          </div>
        </div>

        {/* Hero card */}
        <div style={{ padding: '14px 22px 4px' }}>
          <div onClick={() => navigate('/movie/arrival')} style={{ borderRadius: 20, overflow: 'hidden', position: 'relative', background: '#1A1A1A', boxShadow: '0 18px 40px rgba(0,0,0,.45)', cursor: 'pointer' }}>
            <div style={{ position: 'relative', height: 172, overflow: 'hidden' }}>
              <img src="/uploads/pasted-1782599342329-0.png" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '50% 22%', display: 'block' }} alt="Prisoners" />
              <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(180deg,transparent 30%,rgba(26,26,26,.96) 96%)' }} />
              <div style={{ position: 'absolute', top: 12, right: 12, padding: '7px 12px', borderRadius: 999, background: 'linear-gradient(135deg,#FF6B4A,#ff8a5a)', boxShadow: '0 0 22px rgba(255,107,74,.5)', fontFamily: "'JetBrains Mono', monospace", fontWeight: 800, fontSize: 14, color: '#fff' }}>96%</div>
              <div style={{ position: 'absolute', left: 16, right: 16, bottom: 12 }}>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 900, fontSize: 24, lineHeight: 0.98, color: '#fff' }}>Prisoners <span style={{ fontWeight: 500, fontSize: 16, color: '#cfcfcf' }}>2013</span></div>
              </div>
            </div>
            <div style={{ padding: '12px 16px 15px' }}>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12.5, lineHeight: 1.45, color: '#cfcfcf' }}><span style={{ color: '#4ECDC4', fontWeight: 600 }}>Your top match this week.</span> Tense, slow-dread thriller from the director of Sicario & Arrival.</div>
              <div style={{ display: 'flex', gap: 9, marginTop: 13 }}>
                <div style={{ flex: 1, height: 44, borderRadius: 12, background: 'rgba(155,143,255,.14)', border: '1px solid rgba(155,143,255,.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 13, color: '#9B8FFF', cursor: 'pointer' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#9B8FFF" strokeWidth="2" strokeLinecap="round"><circle cx="9" cy="8" r="3"/><path d="M3.5 19c0-3 2.5-5.5 5.5-5.5s5.5 2.5 5.5 5.5"/><path d="M18 7v6M21 10h-6"/></svg>
                  Add to group
                </div>
                <div style={{ flex: 1, height: 44, borderRadius: 12, background: 'linear-gradient(135deg,#4ECDC4,#3aa89f)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 13, color: '#0F0F0F', cursor: 'pointer' }}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#0F0F0F" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/></svg>
                  Send to…
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 16, color: '#F2F0ED', padding: '16px 22px 10px' }}>More to consider</div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 11, padding: '0 22px 14px' }}>
          {more.map(m => (
            <div key={m.title} onClick={() => navigate('/movie/arrival')} style={{ display: 'flex', gap: 12, background: '#1A1A1A', borderRadius: 16, padding: 11, cursor: 'pointer' }}>
              <img src={m.src} style={{ width: 62, height: 93, borderRadius: 9, objectFit: 'cover', flex: '0 0 auto', display: 'block' }} alt={m.title} />
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                  <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 16, color: '#F2F0ED', lineHeight: 1.1 }}>{m.title} <span style={{ fontWeight: 500, fontSize: 13, color: '#8A8A8A' }}>{m.year}</span></div>
                  <span style={{ flex: '0 0 auto', fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 12, color: '#FF6B4A', background: 'rgba(255,107,74,.12)', borderRadius: 999, padding: '3px 8px' }}>{m.match}</span>
                </div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11.5, color: '#8A8A8A', marginTop: 3 }}>{m.tags}</div>
                <div style={{ display: 'flex', gap: 8, marginTop: 9 }}>
                  <div style={{ height: 32, padding: '0 12px', borderRadius: 9, background: 'rgba(155,143,255,.14)', border: '1px solid rgba(155,143,255,.35)', display: 'flex', alignItems: 'center', gap: 6, fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 11.5, color: '#9B8FFF', cursor: 'pointer' }}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#9B8FFF" strokeWidth="2.2" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>
                    Group
                  </div>
                  <div style={{ height: 32, padding: '0 12px', borderRadius: 9, background: 'rgba(78,205,196,.14)', border: '1px solid rgba(78,205,196,.35)', display: 'flex', alignItems: 'center', gap: 6, fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 11.5, color: '#4ECDC4', cursor: 'pointer' }}>
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#4ECDC4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 3L10 14M21 3l-7 18-4-7-7-4z"/></svg>
                    Send
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <BottomNav />
      <HomeIndicator />
    </div>
  );
}
