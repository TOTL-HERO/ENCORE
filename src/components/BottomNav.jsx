import { useNavigate, useLocation } from 'react-router-dom';

const tabs = [
  {
    id: 'discover',
    label: 'Discover',
    path: '/discover',
    icon: (active) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? '#FF6B4A' : '#6b6b6b'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10"/>
        <polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" fill={active ? '#FF6B4A' : 'none'} stroke={active ? '#FF6B4A' : '#6b6b6b'}/>
      </svg>
    ),
  },
  {
    id: 'sync',
    label: 'Sync',
    path: '/sync',
    icon: (active) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? '#FF6B4A' : '#6b6b6b'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
        <circle cx="9" cy="7" r="4"/>
        <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
        <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
      </svg>
    ),
  },
  {
    id: 'profile',
    label: 'Profile',
    path: '/profile',
    icon: (active) => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke={active ? '#FF6B4A' : '#6b6b6b'} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
        <circle cx="12" cy="7" r="4"/>
      </svg>
    ),
  },
];

export default function BottomNav() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <div style={{
      display: 'flex',
      background: 'rgba(15,15,15,.92)',
      backdropFilter: 'blur(12px)',
      borderTop: '1px solid #1f1f1f',
      paddingBottom: 6,
      flexShrink: 0,
    }}>
      {tabs.map((tab) => {
        const active = location.pathname.startsWith(tab.path);
        return (
          <button
            key={tab.id}
            onClick={() => navigate(tab.path)}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 3,
              padding: '10px 0 6px',
              background: 'none',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            {tab.icon(active)}
            <span style={{
              fontFamily: "'Inter', sans-serif",
              fontSize: 10,
              fontWeight: active ? 600 : 400,
              color: active ? '#FF6B4A' : '#6b6b6b',
              letterSpacing: '0.01em',
            }}>{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}
