import { useNavigate, useLocation } from 'react-router-dom';

const tabs = [
  {
    id: 'discover',
    label: 'Discover',
    path: '/discover',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#FF6B4A' : '#8A8A8A'} strokeWidth="2">
        <circle cx="12" cy="12" r="9"/>
        <path d="M15.5 8.5l-2 5-5 2 2-5z" fill={active ? '#FF6B4A' : '#8A8A8A'} stroke="none"/>
      </svg>
    ),
  },
  {
    id: 'search',
    label: 'Search',
    path: '/search',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#FF6B4A' : '#8A8A8A'} strokeWidth="2" strokeLinecap="round">
        <circle cx="11" cy="11" r="7"/>
        <path d="M21 21l-4-4"/>
      </svg>
    ),
  },
  {
    id: 'add',
    label: null,
    path: null,
    icon: () => (
      <div style={{ width: 46, height: 38, borderRadius: 13, background: 'linear-gradient(135deg,#FF6B4A,#ff8a5a)', boxShadow: '0 6px 18px rgba(255,107,74,.45)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round">
          <path d="M12 5v14M5 12h14"/>
        </svg>
      </div>
    ),
  },
  {
    id: 'activity',
    label: 'Activity',
    path: '/activity',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#FF6B4A' : '#8A8A8A'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" fill={active ? 'rgba(255,107,74,.18)' : 'none'}/>
        <path d="M13.5 21a1.7 1.7 0 0 1-3 0"/>
      </svg>
    ),
  },
  {
    id: 'profile',
    label: 'Profile',
    path: '/profile',
    icon: (active) => (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={active ? '#FF6B4A' : '#8A8A8A'} strokeWidth="2">
        <circle cx="12" cy="8" r="4"/>
        <path d="M5 20c0-3.9 3.1-7 7-7s7 3.1 7 7"/>
      </svg>
    ),
  },
];

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div style={{ display: 'flex', justifyContent: 'space-around', alignItems: 'flex-end', padding: '8px 0 4px', borderTop: '1px solid #1f1f1f', background: 'rgba(15,15,15,.85)', backdropFilter: 'blur(12px)' }}>
      {tabs.map(tab => {
        const active = location.pathname === tab.path;
        return (
          <div
            key={tab.id}
            style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: tab.id === 'add' ? 4 : 3, cursor: tab.path ? 'pointer' : 'default' }}
            onClick={() => tab.path && navigate(tab.path)}
          >
            {tab.icon(active)}
            {tab.label && (
              <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 10, fontWeight: active ? 600 : 400, color: active ? '#FF6B4A' : '#8A8A8A' }}>
                {tab.label}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
}
