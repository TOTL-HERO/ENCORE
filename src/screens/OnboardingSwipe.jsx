import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import HomeIndicator from '../components/HomeIndicator';

const cards = [
  { id: 1, title: 'La La Land', year: 2016, genres: ['Romance', 'Musical', 'Drama'], src: '/uploads/pasted-1782599137514-0.png', bgSrc: '/uploads/pasted-1782599382800-0.png' },
  { id: 2, title: 'Parasite', year: 2019, genres: ['Thriller', 'Drama', 'Dark Comedy'], src: '/uploads/pasted-1782599185907-0.png', bgSrc: '/uploads/pasted-1782599266461-0.png' },
  { id: 3, title: 'Arrival', year: 2016, genres: ['Sci-Fi', 'Drama', 'Mystery'], src: '/uploads/pasted-1782599107644-0.png', bgSrc: '/uploads/pasted-1782599211730-0.png' },
];

export default function OnboardingSwipe() {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);
  const [swiped, setSwiped] = useState(null);
  const progress = Math.min(((current * 3) + 12) / 30, 1);

  const handleSwipe = (direction) => {
    setSwiped(direction);
    setTimeout(() => {
      setSwiped(null);
      if (current < cards.length - 1) {
        setCurrent(c => c + 1);
      } else {
        navigate('/onboarding/profile');
      }
    }, 350);
  };

  const card = cards[current % cards.length];
  const nextCard = cards[(current + 1) % cards.length];

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 28px 4px', fontFamily: "'Inter', sans-serif" }}>
        <span style={{ fontSize: 15, fontWeight: 600, color: '#F2F0ED' }}>9:41</span>
        <div style={{ display: 'flex', gap: 6, alignItems: 'center', color: '#F2F0ED' }}>
          <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor"><rect x="0" y="7" width="3" height="4" rx="1"/><rect x="4.5" y="5" width="3" height="6" rx="1"/><rect x="9" y="2.5" width="3" height="8.5" rx="1"/><rect x="13.5" y="0" width="3" height="11" rx="1"/></svg>
          <svg width="22" height="11" viewBox="0 0 24 11"><rect x="0.5" y="0.5" width="20" height="10" rx="2.6" fill="none" stroke="currentColor" opacity="0.45"/><rect x="2" y="2" width="16" height="7" rx="1.4" fill="currentColor"/><rect x="22" y="3.5" width="1.6" height="4" rx="0.8" fill="currentColor" opacity="0.5"/></svg>
        </div>
      </div>

      <div style={{ padding: '14px 24px 2px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 9 }}>
          <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 12, fontWeight: 700, color: '#F2F0ED', letterSpacing: '0.04em' }}>{(current * 3) + 12}<span style={{ color: '#8A8A8A' }}> / 30</span></span>
          <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: '#8A8A8A' }}>Building your taste</span>
        </div>
        <div style={{ height: 6, borderRadius: 999, background: '#242424', overflow: 'hidden' }}>
          <div style={{ width: `${progress * 100}%`, height: '100%', borderRadius: 999, background: 'linear-gradient(90deg,#FF6B4A,#ff9166)', transition: 'width 0.3s ease' }} />
        </div>
      </div>

      <div style={{ flex: 1, position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '6px 24px 0' }}>
        {/* Back card */}
        <div style={{ position: 'absolute', top: 34, width: 280, height: 400, borderRadius: 20, background: '#1a1a1a', transform: 'rotate(5deg) scale(.94)', opacity: 0.5 }} />
        {/* Middle card */}
        <div style={{ position: 'absolute', top: 30, width: 288, height: 404, borderRadius: 20, overflow: 'hidden', background: '#202020', transform: 'rotate(-3deg) scale(.97)', opacity: 0.9, boxShadow: '0 16px 40px rgba(0,0,0,.5)' }}>
          <img src={nextCard.src} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt="" />
        </div>
        {/* Front card */}
        <div
          style={{ position: 'relative', width: 292, height: 412, borderRadius: 20, overflow: 'hidden', background: '#1a1a1a', boxShadow: '0 26px 60px rgba(0,0,0,.6)', transformOrigin: 'bottom center', animation: 'flkSway 4.2s ease-in-out infinite', transform: swiped === 'right' ? 'translateX(120%) rotate(20deg)' : swiped === 'left' ? 'translateX(-120%) rotate(-20deg)' : undefined, transition: swiped ? 'transform 0.35s ease' : undefined }}
        >
          <img src={card.src} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} alt={card.title} />
          {swiped === 'right' && (
            <div style={{ position: 'absolute', top: 18, right: 16, padding: '8px 14px', borderRadius: 999, background: 'rgba(255,107,74,.92)', boxShadow: '0 0 22px rgba(255,107,74,.6)', fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 14, color: '#fff', letterSpacing: '0.06em', transform: 'rotate(8deg)' }}>LIKE</div>
          )}
          {swiped === 'left' && (
            <div style={{ position: 'absolute', top: 18, left: 16, padding: '8px 14px', borderRadius: 999, background: 'rgba(138,138,138,.9)', fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 14, color: '#fff', letterSpacing: '0.06em', transform: 'rotate(-8deg)' }}>NOPE</div>
          )}
        </div>
      </div>

      <div style={{ padding: '8px 28px 4px', textAlign: 'center' }}>
        <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 22, color: '#F2F0ED', letterSpacing: '-0.01em' }}>{card.title} <span style={{ fontWeight: 500, color: '#8A8A8A' }}>{card.year}</span></div>
        <div style={{ display: 'flex', gap: 7, justifyContent: 'center', marginTop: 10 }}>
          {card.genres.map(g => (
            <span key={g} style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, fontWeight: 500, color: '#9B8FFF', background: 'rgba(155,143,255,.12)', borderRadius: 999, padding: '5px 12px' }}>{g}</span>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 22, padding: '18px 0 8px' }}>
        <button onClick={() => handleSwipe('left')} style={{ width: 58, height: 58, borderRadius: '50%', background: '#242424', border: '1px solid #333', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#8A8A8A" strokeWidth="2.4" strokeLinecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
        <button onClick={() => handleSwipe('skip')} style={{ width: 70, height: 70, borderRadius: '50%', background: 'linear-gradient(135deg,#9B8FFF,#6f63d8)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 26px rgba(155,143,255,.5)', cursor: 'pointer' }}>
          <svg width="26" height="26" viewBox="0 0 24 24" fill="#fff" stroke="#fff" strokeWidth="1.4" strokeLinejoin="round"><path d="M12 4l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4L7.5 18l.9-5L4.8 9.3l5-.7z"/></svg>
        </button>
        <button onClick={() => handleSwipe('right')} style={{ width: 58, height: 58, borderRadius: '50%', background: 'linear-gradient(135deg,#FF6B4A,#ff8a5a)', border: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 0 24px rgba(255,107,74,.55)', cursor: 'pointer' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="#fff"><path d="M12 21s-7.5-4.9-9.7-9.2C.9 8.7 2.4 5.5 5.6 5.5c1.9 0 3.3 1.1 4.4 2.6 1.1-1.5 2.5-2.6 4.4-2.6 3.2 0 4.7 3.2 3.3 6.3C19.5 16.1 12 21 12 21z"/></svg>
        </button>
      </div>

      <div style={{ textAlign: 'center', paddingBottom: 16 }}>
        <span onClick={() => handleSwipe('skip')} style={{ fontFamily: "'Inter', sans-serif", fontSize: 13, fontWeight: 500, color: '#8A8A8A', borderBottom: '1px solid #333', paddingBottom: 2, cursor: 'pointer' }}>Haven't seen it</span>
      </div>

      <HomeIndicator />
    </div>
  );
}
