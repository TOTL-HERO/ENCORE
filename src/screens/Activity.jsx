import { useState } from 'react';
import StatusBar from '../components/StatusBar';
import BottomNav from '../components/BottomNav';
import HomeIndicator from '../components/HomeIndicator';

const feed = [
  {
    user: 'Sarah', initial: 'S', color: 'linear-gradient(135deg,#9B8FFF,#6f63d8)', textColor: '#fff',
    action: 'rated', time: '2h',
    title: 'Sicario', year: 2015, rating: 4,
    quote: '"Villeneuve doesn\'t miss. That border convoy scene lived in my head for days."',
    img: '/uploads/pasted-1782599356613-0.png',
  },
  {
    user: 'Jordan', initial: 'J', color: 'linear-gradient(135deg,#4ECDC4,#3aa89f)', textColor: '#0F0F0F',
    action: 'added to watchlist', time: '5h',
    title: 'Dune', year: 2021,
    sub: 'Wants to watch · Sci-Fi',
    img: '/uploads/pasted-1782599322703-0.png',
  },
  {
    user: 'Maya', initial: 'M', color: 'linear-gradient(135deg,#FF6B4A,#ff9166)', textColor: '#fff',
    action: 'reviewed', time: '1d',
    title: 'Past Lives', year: 2023, rating: 5,
    quote: '"Wrecked me in the quietest way possible. The kind of film you sit with."',
    img: '/uploads/pasted-1782599230507-0.png',
  },
  {
    user: 'Ravi', initial: 'R', color: 'linear-gradient(135deg,#c97b3a,#7a3f1d)', textColor: '#fff',
    action: 'watched', time: '1d',
    title: 'Hereditary', year: 2018, rating: 4,
    img: '/uploads/pasted-1782599211730-0.png',
  },
];

function Stars({ count, total = 5 }) {
  return (
    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, color: '#FF6B4A', letterSpacing: 1, marginTop: 3 }}>
      {'★'.repeat(count)}<span style={{ color: '#3a3a3a' }}>{'★'.repeat(total - count)}</span>
    </div>
  );
}

export default function Activity() {
  const [tab, setTab] = useState('friends');

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <StatusBar />

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '6px 22px 6px' }}>
        <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 24, color: '#F2F0ED', letterSpacing: '-0.01em' }}>Activity</div>
        <div style={{ display: 'flex', gap: 6 }}>
          {['Friends', 'You'].map(t => (
            <div key={t} onClick={() => setTab(t.toLowerCase())} style={{ padding: '7px 13px', borderRadius: 999, background: tab === t.toLowerCase() ? '#1A1A1A' : 'transparent', fontFamily: "'Inter', sans-serif", fontWeight: tab === t.toLowerCase() ? 600 : 500, fontSize: 12, color: tab === t.toLowerCase() ? '#F2F0ED' : '#8A8A8A', cursor: 'pointer' }}>{t}</div>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: 'auto', padding: '0 22px' }}>
        {feed.map((item, i) => (
          <div key={i}>
            <div style={{ display: 'flex', gap: 12, padding: '14px 0', borderBottom: '1px solid #1a1a1a' }}>
              <div style={{ width: 38, height: 38, flex: '0 0 auto', borderRadius: '50%', background: item.color, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 15, color: item.textColor }}>{item.initial}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', gap: 8 }}>
                  <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 13.5, color: '#cfcfcf' }}><span style={{ fontWeight: 700, color: '#F2F0ED' }}>{item.user}</span> {item.action}</div>
                  <span style={{ flex: '0 0 auto', fontFamily: "'Inter', sans-serif", fontSize: 11.5, color: '#6b6b6b' }}>{item.time}</span>
                </div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 15, color: '#F2F0ED', marginTop: 2 }}>{item.title} <span style={{ fontWeight: 500, fontSize: 12, color: '#8A8A8A' }}>{item.year}</span></div>
                {item.rating && <Stars count={item.rating} />}
                {item.sub && <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: '#8A8A8A', marginTop: 4 }}>{item.sub}</div>}
                {item.quote && <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12.5, lineHeight: 1.45, color: '#8A8A8A', marginTop: 5, fontStyle: 'italic' }}>{item.quote}</div>}
              </div>
              <img src={item.img} style={{ width: 48, height: 71, borderRadius: 7, objectFit: 'cover', flex: '0 0 auto', display: 'block' }} alt={item.title} />
            </div>

            {/* Sponsored card after Maya's entry */}
            {i === 2 && (
              <div style={{ margin: '14px 0', borderRadius: 16, overflow: 'hidden', background: '#1A1A1A', border: '1px solid #232323' }}>
                <div style={{ display: 'flex', gap: 12, padding: 13 }}>
                  <img src="/uploads/pasted-1782599382800-0.png" style={{ width: 54, height: 80, borderRadius: 8, objectFit: 'cover', flex: '0 0 auto', display: 'block' }} alt="" />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#6b6b6b' }}>Sponsored</div>
                    <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 15, color: '#F2F0ED', marginTop: 3 }}>Knives Out: new mystery, now streaming</div>
                    <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: '#8A8A8A', marginTop: 3 }}>Glass Onion & more whodunnits on Netflix.</div>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 9, padding: '7px 13px', borderRadius: 9, background: '#242424', fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 12, color: '#F2F0ED', cursor: 'pointer' }}>Watch on Netflix</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ))}
        <div style={{ height: 8 }} />
      </div>

      <BottomNav />
      <HomeIndicator />
    </div>
  );
}
