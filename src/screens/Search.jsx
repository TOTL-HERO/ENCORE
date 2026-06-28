import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import StatusBar from '../components/StatusBar';
import BottomNav from '../components/BottomNav';
import HomeIndicator from '../components/HomeIndicator';

const trending = [
  { id: 't1', title: 'Dune: Part Two', year: 2024, type: 'movie', match: 91, poster: '/uploads/pasted-1782599322703-0.png' },
  { id: 't2', title: 'Shōgun', year: 2024, type: 'series', match: 88, poster: '/uploads/pasted-1782599356613-0.png', seasons: 1 },
  { id: 't3', title: 'Birdman', year: 2014, type: 'movie', match: 85, poster: '/uploads/pasted-1782599266461-0.png' },
  { id: 't4', title: 'Tár', year: 2022, type: 'movie', match: 83, poster: '/uploads/pasted-1782599299387-0.png' },
];

const genres = [
  { name: 'Thriller', color: '#FF6B4A', bg: 'rgba(255,107,74,.12)' },
  { name: 'Sci-Fi', color: '#9B8FFF', bg: 'rgba(155,143,255,.12)' },
  { name: 'Drama', color: '#4ECDC4', bg: 'rgba(78,205,196,.12)' },
  { name: 'Comedy', color: '#FFC93C', bg: 'rgba(255,201,60,.12)' },
  { name: 'Horror', color: '#FF6B4A', bg: 'rgba(255,107,74,.08)' },
  { name: 'Romance', color: '#ff8fa3', bg: 'rgba(255,143,163,.1)' },
  { name: 'Action', color: '#FFC93C', bg: 'rgba(255,201,60,.08)' },
  { name: 'Documentary', color: '#4ECDC4', bg: 'rgba(78,205,196,.08)' },
];

const decades = ['1970s', '1980s', '1990s', '2000s', '2010s', '2020s'];

const services = [
  { name: 'Netflix', color: '#E50914' },
  { name: 'Hulu', color: '#1CE783' },
  { name: 'Max', color: '#002BE7' },
  { name: 'Disney+', color: '#113CCF' },
  { name: 'Prime', color: '#00A8E1' },
  { name: 'Apple TV+', color: '#A3A3A3' },
];

function FormatBadge({ type }) {
  if (type === 'series') {
    return (
      <span style={{ background: 'rgba(78,205,196,.15)', border: '1px solid rgba(78,205,196,.3)', borderRadius: 999, padding: '1px 6px', fontFamily: "'Inter', sans-serif", fontSize: 9, fontWeight: 600, color: '#4ECDC4' }}>Series</span>
    );
  }
  return (
    <span style={{ background: 'rgba(242,240,237,.06)', border: '1px solid rgba(242,240,237,.12)', borderRadius: 999, padding: '1px 6px', fontFamily: "'Inter', sans-serif", fontSize: 9, fontWeight: 600, color: '#8A8A8A' }}>Movie</span>
  );
}

export default function Search() {
  const navigate = useNavigate();
  const [query, setQuery] = useState('');

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <StatusBar />

      <div style={{ flex: 1, overflowY: 'auto', padding: '0 22px' }}>
        <div style={{ padding: '10px 0 14px', fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 24, color: '#F2F0ED' }}>Search</div>

        {/* Search field */}
        <div style={{ position: 'relative', marginBottom: 22 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6b6b6b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)' }}>
            <circle cx="11" cy="11" r="8"/>
            <path d="M21 21l-4.35-4.35"/>
          </svg>
          <input
            type="text"
            placeholder="Movies, shows, people…"
            value={query}
            onChange={e => setQuery(e.target.value)}
            style={{
              width: '100%', padding: '13px 14px 13px 40px', background: '#1A1A1A', border: '1px solid #262626',
              borderRadius: 14, outline: 'none', boxSizing: 'border-box',
              fontFamily: "'Inter', sans-serif", fontSize: 14, color: '#F2F0ED',
            }}
          />
        </div>

        {/* Trending */}
        <div style={{ marginBottom: 22 }}>
          <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 16, color: '#F2F0ED', marginBottom: 12 }}>Trending Now</div>
          <div style={{ display: 'flex', gap: 10, overflowX: 'auto', paddingBottom: 4 }}>
            {trending.map(item => (
              <div key={item.id} onClick={() => navigate(`/movie/${item.id}`)} style={{ flexShrink: 0, width: 100, cursor: 'pointer' }}>
                <div style={{ position: 'relative', borderRadius: 10, overflow: 'hidden', marginBottom: 6 }}>
                  <img src={item.poster} alt={item.title} style={{ width: 100, height: 148, objectFit: 'cover', display: 'block' }} />
                  <div style={{ position: 'absolute', bottom: 5, left: 5 }}><FormatBadge type={item.type} /></div>
                  <div style={{ position: 'absolute', top: 5, right: 5, background: 'rgba(15,15,15,.75)', backdropFilter: 'blur(6px)', borderRadius: 999, padding: '2px 6px' }}>
                    <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, fontWeight: 700, color: '#FF6B4A' }}>{item.match}%</span>
                  </div>
                </div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 500, color: '#F2F0ED', lineHeight: 1.3 }}>{item.title}</div>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 10, color: '#6b6b6b' }}>{item.year}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Browse by genre */}
        <div style={{ marginBottom: 22 }}>
          <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 16, color: '#F2F0ED', marginBottom: 12 }}>Browse by Genre</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            {genres.map(g => (
              <div key={g.name} style={{ background: g.bg, border: `1px solid ${g.color}33`, borderRadius: 14, padding: '14px 16px', cursor: 'pointer' }}>
                <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 15, color: g.color }}>{g.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Browse by decade */}
        <div style={{ marginBottom: 22 }}>
          <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 16, color: '#F2F0ED', marginBottom: 12 }}>Browse by Decade</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {decades.map(d => (
              <div key={d} style={{ background: '#1A1A1A', border: '1px solid #262626', borderRadius: 999, padding: '8px 16px', cursor: 'pointer' }}>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 13, fontWeight: 600, color: '#8A8A8A' }}>{d}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Browse by service */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 16, color: '#F2F0ED', marginBottom: 12 }}>Browse by Service</div>
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {services.map(s => (
              <div key={s.name} style={{ background: '#1A1A1A', border: `1px solid ${s.color}33`, borderRadius: 12, padding: '9px 14px', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 7 }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: s.color }} />
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 500, color: '#cfcfcf' }}>{s.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <BottomNav />
      <HomeIndicator />
    </div>
  );
}
