import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StatusBar from '../components/StatusBar';
import BottomNav from '../components/BottomNav';
import HomeIndicator from '../components/HomeIndicator';

const forYou = [
  { id: 'arrival', src: '/uploads/pasted-1782599107644-0.png', match: '91%', title: 'Arrival' },
  { id: 'hereditary', src: '/uploads/pasted-1782599211730-0.png', match: '88%', title: 'Hereditary' },
  { id: 'pastlives', src: '/uploads/pasted-1782599230507-0.png', match: '86%', title: 'Past Lives' },
];

const becauseWhiplash = [
  { id: 'soundofmetal', src: '/uploads/pasted-1782599245009-0.png', match: '90%', title: 'Sound of Metal' },
  { id: 'tar', src: '/uploads/pasted-1782599299387-0.png', match: '84%', title: 'Tár' },
  { id: 'birdman', src: '/uploads/pasted-1782599266461-0.png', match: '81%', title: 'Birdman' },
];

const groupPicks = [
  { id: 'arrival2', src: '/uploads/pasted-1782599107644-0.png', match: '92%', color: '#4ECDC4', title: 'Arrival' },
  { id: 'dune', src: '/uploads/pasted-1782599322703-0.png', match: '87%', color: '#4ECDC4', title: 'Dune' },
  { id: 'prisoners', src: '/uploads/pasted-1782599342329-0.png', match: '83%', color: '#4ECDC4', title: 'Prisoners' },
];

function PosterScroll({ items, matchColor = '#FF6B4A' }) {
  const navigate = useNavigate();
  return (
    <div style={{ display: 'flex', gap: 13, overflowX: 'auto', padding: '0 22px 4px' }}>
      {items.map(item => (
        <div key={item.id} onClick={() => navigate('/movie/arrival')} style={{ flex: '0 0 auto', width: 118, cursor: 'pointer' }}>
          <div style={{ height: 172, borderRadius: 13, overflow: 'hidden', position: 'relative', background: '#1a1a1a' }}>
            <img src={item.src} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} alt={item.title} />
            <div style={{ position: 'absolute', top: 8, left: 8, padding: '4px 8px', borderRadius: 999, background: 'rgba(15,15,15,.62)', backdropFilter: 'blur(6px)', fontFamily: "'JetBrains Mono', monospace", fontWeight: 700, fontSize: 11, color: matchColor }}>{item.match}</div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default function Discover() {
  const navigate = useNavigate();
  const [mode, setMode] = useState('solo');

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <StatusBar />

      <div style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 22px 4px' }}>
          <div>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#8A8A8A' }}>{mode === 'group' ? 'Watching together' : 'Good evening, Alex'}</div>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 24, color: '#F2F0ED', letterSpacing: '-0.01em' }}>Discover</div>
          </div>
          <div style={{ display: 'flex', background: '#1A1A1A', borderRadius: 999, padding: 3 }}>
            <div onClick={() => setMode('solo')} style={{ padding: '7px 13px', borderRadius: 999, background: mode === 'solo' ? '#FF6B4A' : 'transparent', fontFamily: "'Outfit', sans-serif", fontWeight: mode === 'solo' ? 700 : 600, fontSize: 12, color: mode === 'solo' ? '#fff' : '#8A8A8A', cursor: 'pointer', transition: 'all 0.2s' }}>Just Me</div>
            <div onClick={() => setMode('group')} style={{ padding: '7px 13px', borderRadius: 999, background: mode === 'group' ? '#9B8FFF' : 'transparent', fontFamily: "'Outfit', sans-serif", fontWeight: mode === 'group' ? 700 : 600, fontSize: 12, color: mode === 'group' ? '#fff' : '#8A8A8A', cursor: 'pointer', transition: 'all 0.2s' }}>
              {mode === 'group' ? 'Me & Sarah' : 'Group'}
            </div>
          </div>
        </div>

        {mode === 'group' && (
          <div style={{ display: 'flex', gap: 8, overflowX: 'auto', padding: '12px 22px 4px' }}>
            {['Any Mood', 'Something Light', 'Mind-Bending', 'Action-Packed', 'Make Us Cry'].map((m, i) => (
              <div key={m} style={{ flex: '0 0 auto', padding: '8px 15px', borderRadius: 999, background: i === 0 ? '#FF6B4A' : '#1A1A1A', fontFamily: "'Inter', sans-serif", fontWeight: i === 0 ? 600 : 500, fontSize: 12.5, color: i === 0 ? '#fff' : '#cfcfcf', cursor: 'pointer' }}>{m}</div>
            ))}
          </div>
        )}

        {mode === 'group' && (
          <div style={{ padding: '12px 22px 2px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 9 }}>
              <div style={{ display: 'flex' }}>
                {['A','S'].map((l, i) => (
                  <div key={l} style={{ width: 24, height: 24, borderRadius: '50%', background: i === 0 ? 'linear-gradient(135deg,#FF6B4A,#ff9166)' : 'linear-gradient(135deg,#9B8FFF,#6f63d8)', border: '2px solid #0F0F0F', marginLeft: i ? -8 : 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 11, color: '#fff' }}>{l}</div>
                ))}
              </div>
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: '#8A8A8A' }}>Tonight, for you both</span>
            </div>
          </div>
        )}

        {/* Tonight's Pick / Hero */}
        <div style={{ padding: '10px 22px 2px' }}>
          {mode === 'solo' && <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#8A8A8A', marginBottom: 9 }}>Tonight's Pick</div>}
          <div onClick={() => navigate('/movie/arrival')} style={{ borderRadius: 20, overflow: 'hidden', position: 'relative', height: 230, background: '#161616', boxShadow: '0 20px 44px rgba(0,0,0,.5)', cursor: 'pointer' }}>
            <img src={mode === 'solo' ? '/uploads/pasted-1782599185907-0.png' : '/uploads/pasted-1782599356613-0.png'} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} alt="" />
            <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'linear-gradient(180deg,transparent 30%,rgba(15,15,15,.96) 96%)' }} />
            <div style={{ position: 'absolute', top: 14, right: 14 }}>
              {mode === 'solo' ? (
                <div style={{ padding: '7px 12px', borderRadius: 999, background: 'linear-gradient(135deg,#FF6B4A,#ff8a5a)', boxShadow: '0 0 22px rgba(255,107,74,.55)', fontFamily: "'JetBrains Mono', monospace", fontWeight: 800, fontSize: 14, color: '#fff' }}>94%<span style={{ fontSize: 9, fontWeight: 600, marginLeft: 3, opacity: 0.9 }}>MATCH</span></div>
              ) : (
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                  <div style={{ padding: '7px 12px', borderRadius: 999, background: 'linear-gradient(135deg,#4ECDC4,#3aa89f)', boxShadow: '0 0 22px rgba(78,205,196,.5)', fontFamily: "'JetBrains Mono', monospace", fontWeight: 800, fontSize: 14, color: '#0F0F0F' }}>89%</div>
                  <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 10, fontWeight: 600, color: '#4ECDC4', background: 'rgba(15,15,15,.5)', padding: '2px 7px', borderRadius: 999 }}>GROUP MATCH</span>
                </div>
              )}
            </div>
            <div style={{ position: 'absolute', left: 18, right: 18, bottom: 16 }}>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 900, fontSize: 28, lineHeight: 0.96, color: '#fff', letterSpacing: '-0.01em' }}>
                {mode === 'solo' ? 'Parasite' : 'Sicario'} <span style={{ fontWeight: 500, fontSize: 18, color: '#bcbcbc' }}>{mode === 'solo' ? '2019' : '2015'}</span>
              </div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12.5, color: '#cfcfcf', marginTop: 8, display: 'flex', alignItems: 'center', gap: 6 }}>
                <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#4ECDC4', display: 'inline-block' }} />
                {mode === 'solo' ? 'Because you loved Knives Out & Burning' : "You both love tense thrillers — Sarah's been on a Villeneuve kick."}
              </div>
            </div>
          </div>
        </div>

        {/* For You / More you'll both like */}
        <div style={{ padding: '18px 0 2px' }}>
          <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 16, color: '#F2F0ED', padding: '0 22px 11px' }}>
            {mode === 'solo' ? 'For You' : "More you'll both like"}
          </div>
          <PosterScroll items={mode === 'solo' ? forYou : groupPicks} matchColor={mode === 'group' ? '#4ECDC4' : '#FF6B4A'} />
        </div>

        {mode === 'solo' && (
          <div style={{ padding: '14px 0 14px' }}>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 16, color: '#F2F0ED', padding: '0 22px 11px' }}>Because you loved <span style={{ color: '#FF6B4A' }}>Whiplash</span></div>
            <PosterScroll items={becauseWhiplash} />
          </div>
        )}
      </div>

      <BottomNav />
      <HomeIndicator />
    </div>
  );
}
