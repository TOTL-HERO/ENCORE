import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StatusBar from '../components/StatusBar';
import BottomNav from '../components/BottomNav';
import HomeIndicator from '../components/HomeIndicator';

const moods = [
  'Something Light', 'Mind-Bending', 'Make Us Cry', 'Background Noise',
  'Under 90 Min', 'Hidden Gems', 'Comfort Rewatch', 'Action-Packed', 'New Releases',
];

const moreForYou = [
  { id: '1', title: 'Oppenheimer', year: 2023, match: 94, type: 'movie', poster: '/uploads/pasted-1782599342329-0.png' },
  { id: '2', title: 'The Bear', year: 2022, match: 88, type: 'series', poster: '/uploads/pasted-1782599299387-0.png', seasons: 3 },
  { id: '3', title: 'Past Lives', year: 2023, match: 85, type: 'movie', poster: '/uploads/pasted-1782599230507-0.png' },
  { id: '4', title: 'Silo', year: 2023, match: 82, type: 'series', poster: '/uploads/pasted-1782599356613-0.png', seasons: 2 },
];

const becauseLoved = [
  { id: '5', title: 'Sicario', year: 2015, match: 91, type: 'movie', poster: '/uploads/pasted-1782599356613-0.png' },
  { id: '6', title: 'Prisoners', year: 2013, match: 89, type: 'movie', poster: '/uploads/pasted-1782599342329-0.png' },
  { id: '7', title: 'Mindhunter', year: 2017, match: 87, type: 'series', poster: '/uploads/pasted-1782599266461-0.png', seasons: 2 },
];

function FormatBadge({ type }) {
  if (type === 'series') {
    return (
      <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: 'rgba(78,205,196,.15)', border: '1px solid rgba(78,205,196,.35)', borderRadius: 999, padding: '2px 8px' }}>
        <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#4ECDC4" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <rect x="2" y="7" width="20" height="15" rx="2" ry="2"/>
          <polyline points="17 2 12 7 7 2"/>
        </svg>
        <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 10, fontWeight: 600, color: '#4ECDC4' }}>Series</span>
      </div>
    );
  }
  return (
    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 4, background: 'rgba(242,240,237,.08)', border: '1px solid rgba(242,240,237,.15)', borderRadius: 999, padding: '2px 8px' }}>
      <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="#8A8A8A" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="2.5"/>
        <polygon points="10 8 16 12 10 16 10 8" fill="#8A8A8A" stroke="none"/>
      </svg>
      <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 10, fontWeight: 600, color: '#8A8A8A' }}>Movie</span>
    </div>
  );
}

function MiniCard({ item, onClick }) {
  return (
    <div onClick={onClick} style={{ flexShrink: 0, width: 110, cursor: 'pointer' }}>
      <div style={{ position: 'relative', borderRadius: 12, overflow: 'hidden', marginBottom: 6 }}>
        <img src={item.poster} alt={item.title} style={{ width: 110, height: 160, objectFit: 'cover', display: 'block' }} />
        <div style={{ position: 'absolute', bottom: 6, left: 6 }}>
          <FormatBadge type={item.type} />
        </div>
        <div style={{ position: 'absolute', top: 6, right: 6, background: 'rgba(15,15,15,.75)', backdropFilter: 'blur(6px)', borderRadius: 999, padding: '2px 7px' }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, fontWeight: 700, color: '#FF6B4A' }}>{item.match}%</span>
        </div>
      </div>
      <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 500, color: '#F2F0ED', lineHeight: 1.3, marginBottom: 2 }}>{item.title}</div>
      <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: '#6b6b6b' }}>{item.year}{item.type === 'series' ? ` · S${item.seasons}` : ''}</div>
    </div>
  );
}

const syncTabs = ['Just Me', 'Me & Sarah', 'Crew'];

export default function Home() {
  const navigate = useNavigate();
  const [activeSync, setActiveSync] = useState(0);
  const [activeMood, setActiveMood] = useState(null);
  const [nextPick, setNextPick] = useState(false);

  const isGroup = activeSync > 0;

  const heroPick = nextPick
    ? { title: 'Sound of Metal', year: 2019, match: 88, type: 'movie', service: 'Prime Video', reason: 'Dialogue-driven drama, intense and grounded — your kind of film.', poster: '/uploads/pasted-1782599245009-0.png' }
    : { title: 'The Substance', year: 2024, match: 96, type: 'movie', service: 'MUBI', reason: isGroup ? 'You both love body horror and surreal drama. 94% overlap.' : 'You love psychological thrillers with striking visuals. Critically acclaimed.', poster: '/uploads/pasted-1782599211730-0.png' };

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <StatusBar />

      <div style={{ flex: 1, overflowY: 'auto' }}>
        {/* Top bar */}
        <div style={{ display: 'flex', alignItems: 'center', padding: '10px 22px 0', gap: 12 }}>
          <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'linear-gradient(135deg,#FF6B4A,#ff9166)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 15, color: '#fff', flexShrink: 0 }}>A</div>
          <div style={{ flex: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 900, fontSize: 19, letterSpacing: '0.06em', color: '#F2F0ED' }}>ENCORE</span>
              <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#FF6B4A', boxShadow: '0 0 8px #FF6B4A' }} />
            </div>
          </div>
          <div style={{ position: 'relative' }}>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8A8A8A" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ cursor: 'pointer' }}>
              <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9"/>
              <path d="M13.5 21a1.7 1.7 0 0 1-3 0"/>
            </svg>
            <div style={{ position: 'absolute', top: -2, right: -2, width: 8, height: 8, borderRadius: '50%', background: '#FF6B4A', border: '1.5px solid #0F0F0F' }} />
          </div>
        </div>

        {/* Sync toggle pills */}
        <div style={{ display: 'flex', gap: 8, padding: '14px 22px 0', overflowX: 'auto' }}>
          {syncTabs.map((tab, i) => (
            <button
              key={tab}
              onClick={() => setActiveSync(i)}
              style={{
                flexShrink: 0, padding: '7px 16px', borderRadius: 999, border: 'none', cursor: 'pointer',
                background: activeSync === i ? '#FF6B4A' : '#1A1A1A',
                fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 600,
                color: activeSync === i ? '#fff' : '#8A8A8A',
                boxShadow: activeSync === i ? '0 4px 14px rgba(255,107,74,.3)' : 'none',
                transition: 'all .15s',
              }}
            >{tab}</button>
          ))}
        </div>

        {/* Hero "Just Tell Me" card */}
        <div style={{ padding: '16px 22px 0' }}>
          <div style={{ borderRadius: 22, overflow: 'hidden', position: 'relative', cursor: 'pointer' }} onClick={() => navigate(`/movie/hero`)}>
            <img src={heroPick.poster} alt={heroPick.title} style={{ width: '100%', height: 454, objectFit: 'cover', display: 'block' }} />
            {/* Gradient overlay */}
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, rgba(15,15,15,.97) 0%, rgba(15,15,15,.6) 50%, rgba(15,15,15,.1) 100%)' }} />

            {/* Match glow badge */}
            <div style={{ position: 'absolute', top: 14, right: 14, background: 'rgba(255,107,74,.18)', backdropFilter: 'blur(8px)', border: '1.5px solid rgba(255,107,74,.5)', borderRadius: 999, padding: '5px 12px', boxShadow: '0 0 20px rgba(255,107,74,.3)' }}>
              <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, fontWeight: 700, color: '#FF6B4A' }}>{heroPick.match}% match</span>
            </div>

            {/* Format badge */}
            <div style={{ position: 'absolute', top: 14, left: 14 }}>
              <FormatBadge type={heroPick.type} />
            </div>

            {/* Bottom content */}
            <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '0 18px 18px' }}>
              <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 24, color: '#F2F0ED', marginBottom: 4, lineHeight: 1.2 }}>{heroPick.title}</div>
              <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#8A8A8A', marginBottom: 8 }}>{heroPick.year} · {heroPick.service}</div>
              <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#cfcfcf', lineHeight: 1.4, marginBottom: 14 }}>{heroPick.reason}</div>
              <div style={{ display: 'flex', gap: 10 }}>
                <button
                  onClick={(e) => { e.stopPropagation(); navigate('/movie/hero'); }}
                  style={{ flex: 1, padding: '12px', borderRadius: 13, border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg,#FF6B4A,#ff8a5a)', fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 14, color: '#fff', boxShadow: '0 6px 18px rgba(255,107,74,.4)' }}
                >Watch Now</button>
                <button
                  onClick={(e) => { e.stopPropagation(); setNextPick(p => !p); }}
                  style={{ flex: 1, padding: '12px', borderRadius: 13, border: '1px solid #262626', cursor: 'pointer', background: 'rgba(26,26,26,.85)', backdropFilter: 'blur(8px)', fontFamily: "'Outfit', sans-serif", fontWeight: 600, fontSize: 14, color: '#F2F0ED' }}
                >Next Pick →</button>
              </div>
            </div>
          </div>
        </div>

        {/* Mood filters */}
        <div style={{ padding: '18px 0 0 22px' }}>
          <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 14, color: '#8A8A8A', marginBottom: 10, letterSpacing: '0.04em', textTransform: 'uppercase', fontSize: 11 }}>Mood</div>
          <div style={{ display: 'flex', gap: 8, overflowX: 'auto', paddingRight: 22, paddingBottom: 4 }}>
            {moods.map(mood => (
              <button
                key={mood}
                onClick={() => setActiveMood(activeMood === mood ? null : mood)}
                style={{
                  flexShrink: 0, padding: '7px 14px', borderRadius: 999, border: `1px solid ${activeMood === mood ? '#FF6B4A' : '#262626'}`, cursor: 'pointer',
                  background: activeMood === mood ? 'rgba(255,107,74,.12)' : '#1A1A1A',
                  fontFamily: "'Inter', sans-serif", fontSize: 12.5, fontWeight: 500,
                  color: activeMood === mood ? '#FF6B4A' : '#8A8A8A',
                  transition: 'all .15s',
                }}
              >{mood}</button>
            ))}
          </div>
        </div>

        {/* More For You row */}
        <div style={{ padding: '20px 22px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 16, color: '#F2F0ED' }}>More For You</span>
            <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, color: '#8A8A8A', cursor: 'pointer' }}>See all</span>
          </div>
          <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 4 }}>
            {moreForYou.map(item => (
              <MiniCard key={item.id} item={item} onClick={() => navigate(`/movie/${item.id}`)} />
            ))}
          </div>
        </div>

        {/* Because you loved row */}
        <div style={{ padding: '20px 22px 0' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
            <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 16, color: '#F2F0ED' }}>Because you loved <span style={{ color: '#FF6B4A' }}>Whiplash</span></span>
          </div>
          <div style={{ display: 'flex', gap: 12, overflowX: 'auto', paddingBottom: 4 }}>
            {becauseLoved.map(item => (
              <MiniCard key={item.id} item={item} onClick={() => navigate(`/movie/${item.id}`)} />
            ))}
          </div>
        </div>

        {/* Sponsored card */}
        <div style={{ padding: '20px 22px 0' }}>
          <div style={{ position: 'relative', background: '#1A1A1A', borderRadius: 16, overflow: 'hidden', display: 'flex', gap: 14, padding: '14px', border: '1px solid #262626' }}>
            <img src="/uploads/pasted-1782599382800-0.png" alt="Sponsored" style={{ width: 76, height: 110, borderRadius: 10, objectFit: 'cover', flexShrink: 0 }} />
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
              <div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 9, fontWeight: 600, color: '#6b6b6b', letterSpacing: '0.08em', textTransform: 'uppercase', marginBottom: 5 }}>SPONSORED</div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 15, color: '#F2F0ED', marginBottom: 4 }}>Knives Out</div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: '#8A8A8A', lineHeight: 1.4 }}>Now streaming on Netflix · A witty whodunnit you'll actually enjoy.</div>
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                <button style={{ flex: 1, padding: '8px', borderRadius: 10, border: 'none', cursor: 'pointer', background: 'linear-gradient(135deg,#FF6B4A,#ff8a5a)', fontFamily: "'Inter', sans-serif", fontWeight: 600, fontSize: 12, color: '#fff' }}>Watch Now</button>
                <button style={{ padding: '8px 12px', borderRadius: 10, border: '1px solid #262626', cursor: 'pointer', background: 'none', fontFamily: "'Inter', sans-serif", fontSize: 12, color: '#8A8A8A' }}>Skip</button>
              </div>
            </div>
          </div>
        </div>

        <div style={{ height: 20 }} />
      </div>

      <BottomNav />
      <HomeIndicator />
    </div>
  );
}
