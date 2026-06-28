import { useNavigate } from 'react-router-dom';
import StatusBar from '../components/StatusBar';
import BottomNav from '../components/BottomNav';
import HomeIndicator from '../components/HomeIndicator';

const groups = [
  {
    id: 'sarah',
    name: 'Me & Sarah',
    members: [
      { initial: 'A', color: '#FF6B4A' },
      { initial: 'S', color: '#9B8FFF' },
    ],
    compat: 78,
    lastPick: 'Arrival',
    online: true,
  },
  {
    id: 'crew',
    name: 'Friday Crew',
    members: [
      { initial: 'A', color: '#FF6B4A' },
      { initial: 'J', color: '#4ECDC4' },
      { initial: 'M', color: '#FFC93C' },
      { initial: 'K', color: '#9B8FFF' },
    ],
    compat: 62,
    lastPick: 'The Dark Knight',
    online: false,
  },
];

function CompatColor(score) {
  if (score >= 75) return '#4ECDC4';
  if (score >= 55) return '#FFC93C';
  return '#FF6B4A';
}

export default function SyncGroups() {
  const navigate = useNavigate();

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <StatusBar />

      <div style={{ flex: 1, overflowY: 'auto', padding: '0 22px' }}>
        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 0 6px' }}>
          <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 24, color: '#F2F0ED' }}>Sync</span>
          <button
            onClick={() => navigate('/compatibility')}
            style={{ background: 'rgba(155,143,255,.12)', border: '1px solid rgba(155,143,255,.25)', borderRadius: 10, padding: '6px 12px', cursor: 'pointer', fontFamily: "'Inter', sans-serif", fontSize: 12, fontWeight: 600, color: '#9B8FFF' }}
          >Compatibility →</button>
        </div>

        {/* Group cards */}
        {groups.map(group => (
          <div
            key={group.id}
            style={{ background: '#1A1A1A', borderRadius: 18, padding: '18px', marginTop: 14, border: '1px solid #262626' }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 14 }}>
              {/* Member avatars */}
              <div style={{ display: 'flex', position: 'relative' }}>
                {group.members.map((m, i) => (
                  <div
                    key={i}
                    style={{
                      width: 36, height: 36, borderRadius: '50%', background: `linear-gradient(135deg,${m.color},${m.color}88)`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: "'Outfit', sans-serif", fontWeight: 800, fontSize: 14, color: '#fff',
                      border: '2px solid #1A1A1A',
                      marginLeft: i > 0 ? -10 : 0, zIndex: group.members.length - i,
                    }}
                  >{m.initial}</div>
                ))}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                  <span style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 16, color: '#F2F0ED' }}>{group.name}</span>
                  {group.online && <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#4ECDC4', boxShadow: '0 0 8px #4ECDC4' }} />}
                </div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: '#6b6b6b', marginTop: 2 }}>Last pick: {group.lastPick}</div>
              </div>
              {/* Compat score */}
              <div style={{ textAlign: 'center' }}>
                <div style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 22, fontWeight: 700, color: CompatColor(group.compat) }}>{group.compat}<span style={{ fontSize: 13 }}>%</span></div>
                <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 10, color: '#6b6b6b' }}>match</div>
              </div>
            </div>

            {/* Overlap bar */}
            <div style={{ marginBottom: 14 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                <span style={{ fontFamily: "'Inter', sans-serif", fontSize: 11, color: '#8A8A8A' }}>Taste overlap</span>
                <span style={{ fontFamily: "'JetBrains Mono', monospace", fontSize: 11, color: '#4ECDC4' }}>{group.compat}%</span>
              </div>
              <div style={{ height: 4, background: '#242424', borderRadius: 999, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${group.compat}%`, background: 'linear-gradient(90deg,#4ECDC4,#9B8FFF)', borderRadius: 999 }} />
              </div>
            </div>

            <button
              onClick={() => navigate('/compatibility')}
              style={{
                width: '100%', padding: '12px', borderRadius: 12, border: 'none', cursor: 'pointer',
                background: 'linear-gradient(135deg,#FF6B4A,#ff8a5a)',
                fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 14, color: '#fff',
                boxShadow: '0 4px 16px rgba(255,107,74,.3)',
              }}
            >Get Tonight's Pick</button>
          </div>
        ))}

        {/* Create group dashed card */}
        <div
          onClick={() => {}}
          style={{
            background: '#161616', borderRadius: 18, padding: '20px', marginTop: 14,
            border: '1.5px dashed #262626', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 14, marginBottom: 20,
          }}
        >
          <div style={{ width: 42, height: 42, borderRadius: '50%', border: '1.5px dashed #3a3a3a', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#6b6b6b" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 5v14M5 12h14"/>
            </svg>
          </div>
          <div>
            <div style={{ fontFamily: "'Outfit', sans-serif", fontWeight: 700, fontSize: 15, color: '#8A8A8A' }}>Create a group</div>
            <div style={{ fontFamily: "'Inter', sans-serif", fontSize: 12, color: '#6b6b6b', marginTop: 2 }}>Blend tastes with multiple friends</div>
          </div>
        </div>
      </div>

      <BottomNav />
      <HomeIndicator />
    </div>
  );
}
