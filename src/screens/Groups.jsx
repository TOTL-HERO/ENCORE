import { useNavigate } from 'react-router-dom';
import StatusBar from '../components/StatusBar';
import HomeIndicator from '../components/HomeIndicator';

const groups = [
  {
    name: 'Me & Sarah',
    last: '2 days ago',
    match: '78%',
    matchColor: '#4ECDC4',
    border: 'rgba(78,205,196,.15)',
    members: [
      { l: 'A', color: 'linear-gradient(135deg,#FF6B4A,#ff9166)', textColor: '#fff' },
      { l: 'S', color: 'linear-gradient(135deg,#9B8FFF,#6f63d8)', textColor: '#fff' },
    ],
  },
  {
    name: 'Friday Night Crew',
    last: '5 days ago',
    match: '64%',
    matchColor: '#FFC93C',
    border: 'transparent',
    members: [
      { l: 'A', color: 'linear-gradient(135deg,#FF6B4A,#ff9166)', textColor: '#fff' },
      { l: 'J', color: 'linear-gradient(135deg,#4ECDC4,#3aa89f)', textColor: '#0F0F0F' },
      { l: 'M', color: 'linear-gradient(135deg,#9B8FFF,#6f63d8)', textColor: '#fff' },
      { l: '+2', color: '#242424', textColor: '#8A8A8A', fontSize: 11 },
    ],
  },
  {
    name: 'Mom & Dad',
    last: '3 weeks ago',
    match: '71%',
    matchColor: '#9B8FFF',
    border: 'transparent',
    members: [
      { l: 'A', color: 'linear-gradient(135deg,#FF6B4A,#ff9166)', textColor: '#fff' },
      { l: 'R', color: 'linear-gradient(135deg,#c97b3a,#7a3f1d)', textColor: '#fff' },
      { l: 'D', color: 'linear-gradient(135deg,#9B8FFF,#6f63d8)', textColor: '#fff' },
    ],
  },
];

const groupNavTabs = [
  { id: 'discover', label: 'Discover', path: '/discover', icon: (active) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#FF6B4A' : '#8A8A8A'} strokeWidth="2"><circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z" fill={active ? '#FF6B4A' : '#8A8A8A'} stroke="none"/></svg> },
  { id: 'taste', label: 'My Taste', path: '/taste', icon: (active) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#FF6B4A' : '#8A8A8A'} strokeWidth="2" strokeLinejoin="round"><path d="M12 3l2.2 4.6 5 .7-3.6 3.5.9 5-4.5-2.4L7.5 17l.9-5L4.8 8.3l5-.7z"/></svg> },
  { id: 'groups', label: 'Groups', path: '/groups', icon: (active) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#FF6B4A' : '#8A8A8A'} strokeWidth="2" strokeLinecap="round"><circle cx="9" cy="9" r="3"/><circle cx="16.5" cy="10.5" r="2.4"/><path d="M4 19c0-2.8 2.2-5 5-5s5 2.2 5 5M14.5 18.6c.2-1.9 1.6-3.6 3.5-3.6 2 0 3.5 1.6 3.5 4"/></svg> },
  { id: 'profile', label: 'Profile', path: '/profile', icon: (active) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#FF6B4A' : '#8A8A8A'} strokeWidth="2"><circle cx="12" cy="8" r="4"/><path d="M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7"/></svg> },
];

export default function Groups() {
  const navigate = useNavigate();

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <StatusBar />

      <div style={{ flex: 1, overflowY: 'auto', padding: '0 22px' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 0 6px' }}>
          <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 24, color: '#F2F0ED', letterSpacing: '-0.01em' }}>Groups</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '8px 14px', borderRadius: 999, background: '#FF6B4A', fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 13, color: '#fff', boxShadow: '0 6px 18px rgba(255,107,74,.3)', cursor: 'pointer' }}>
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round"><path d="M12 5v14M5 12h14"/></svg>
            New
          </div>
        </div>

        {groups.map(g => (
          <div key={g.name} style={{ marginTop: 14, background: '#1A1A1A', borderRadius: 18, padding: 16, border: `1px solid ${g.border}` }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
              <div>
                <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 18, color: '#F2F0ED' }}>{g.name}</div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: '#8A8A8A', marginTop: 3 }}>Last pick · {g.last}</div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontWeight: 800, fontSize: 22, color: g.matchColor }}>{g.match}</div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 10, letterSpacing: '0.06em', color: '#8A8A8A' }}>MATCH</div>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 14 }}>
              <div style={{ display: 'flex' }}>
                {g.members.map((m, i) => (
                  <div key={i} style={{ width: 30, height: 30, borderRadius: '50%', background: m.color, border: '2px solid #1A1A1A', marginLeft: i ? -9 : 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: m.fontSize || 12, color: m.textColor }}>
                    {m.l}
                  </div>
                ))}
              </div>
              <div
                onClick={() => g.name === 'Me & Sarah' ? navigate('/compatibility') : undefined}
                style={{ fontFamily: "'Inter', sans-serif", fontSize: 12.5, fontWeight: 600, color: '#FF6B4A', cursor: 'pointer' }}
              >
                Refresh Picks →
              </div>
            </div>
          </div>
        ))}
        <div style={{ height: 8 }} />
      </div>

      {/* Groups-specific bottom nav */}
      <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'center', padding: '9px 0 4px', borderTop: '1px solid #1f1f1f', background: 'rgba(15,15,15,.85)', backdropFilter: 'blur(12px)' }}>
        {groupNavTabs.map(tab => {
          const active = tab.id === 'groups';
          return (
            <div key={tab.id} onClick={() => navigate(tab.path)} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, cursor: 'pointer' }}>
              {tab.icon(active)}
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 10, fontWeight: active ? 600 : 400, color: active ? '#FF6B4A' : '#8A8A8A' }}>{tab.label}</span>
            </div>
          );
        })}
      </div>
      <HomeIndicator />
    </div>
  );
}
