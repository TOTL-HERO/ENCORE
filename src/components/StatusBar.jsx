export default function StatusBar() {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '14px 28px 4px', fontFamily: "'Inter', sans-serif" }}>
      <span style={{ fontSize: 15, fontWeight: 600, color: '#F2F0ED' }}>9:41</span>
      <div style={{ display: 'flex', gap: 6, alignItems: 'center', color: '#F2F0ED' }}>
        <svg width="17" height="11" viewBox="0 0 17 11" fill="currentColor">
          <rect x="0" y="7" width="3" height="4" rx="1"/>
          <rect x="4.5" y="5" width="3" height="6" rx="1"/>
          <rect x="9" y="2.5" width="3" height="8.5" rx="1"/>
          <rect x="13.5" y="0" width="3" height="11" rx="1"/>
        </svg>
        <svg width="22" height="11" viewBox="0 0 24 11">
          <rect x="0.5" y="0.5" width="20" height="10" rx="2.6" fill="none" stroke="currentColor" opacity="0.45"/>
          <rect x="2" y="2" width="16" height="7" rx="1.4" fill="currentColor"/>
          <rect x="22" y="3.5" width="1.6" height="4" rx="0.8" fill="currentColor" opacity="0.5"/>
        </svg>
      </div>
    </div>
  );
}
