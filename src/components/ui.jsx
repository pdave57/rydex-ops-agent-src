export function Badge({ status }) {
  const map = {
    ok:            { label: 'OPERATIONAL', color: '#22c55e' },
    warn:          { label: 'DEGRADED',    color: '#f59e0b' },
    down:          { label: 'DOWN',        color: '#ef4444' },
    'on-delivery': { label: 'ON DELIVERY', color: '#3b82f6' },
    available:     { label: 'AVAILABLE',   color: '#22c55e' },
    offline:       { label: 'OFFLINE',     color: '#555b6a' },
    transit:       { label: 'IN TRANSIT',  color: '#3b82f6' },
    delivered:     { label: 'DELIVERED',   color: '#22c55e' },
    pending:       { label: 'PENDING',     color: '#f59e0b' },
    failed:        { label: 'FAILED',      color: '#ef4444' },
    critical:      { label: 'CRITICAL',    color: '#ef4444' },
    high:          { label: 'HIGH',        color: '#f97316' },
    medium:        { label: 'MEDIUM',      color: '#f59e0b' },
    low:           { label: 'LOW',         color: '#3b82f6' },
    investigating: { label: 'INVESTIGATING', color: '#f59e0b' },
    monitoring:    { label: 'MONITORING',  color: '#3b82f6' },
    resolved:      { label: 'RESOLVED',    color: '#22c55e' },
  };
  const { label, color } = map[status] || { label: status?.toUpperCase(), color: '#8b909e' };
  return (
    <span style={{
      fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 600,
      letterSpacing: '0.08em', padding: '2px 7px', borderRadius: 2,
      border: `1px solid ${color}33`, color, background: `${color}11`,
      whiteSpace: 'nowrap',
    }}>{label}</span>
  );
}

export function StatCard({ label, value, sub, color = 'var(--text)', icon: Icon }) {
  return (
    <div style={{
      background: 'var(--bg3)', border: '1px solid var(--border)',
      borderRadius: 4, padding: '16px 20px', position: 'relative', overflow: 'hidden',
    }}>
      {Icon && <Icon size={40} style={{ position:'absolute', right:12, top:12, opacity:0.06, color:'white' }} />}
      <div style={{ fontSize: 10, color: 'var(--text3)', letterSpacing: '0.1em', fontWeight: 600, marginBottom: 8 }}>{label}</div>
      <div style={{ fontSize: 28, fontWeight: 700, color, fontFamily: 'var(--font-display)', lineHeight: 1 }}>{value}</div>
      {sub && <div style={{ fontSize: 11, color: 'var(--text3)', marginTop: 5 }}>{sub}</div>}
    </div>
  );
}

export function Panel({ title, children, action }) {
  return (
    <div style={{ background: 'var(--bg2)', border: '1px solid var(--border)', borderRadius: 4, overflow: 'hidden' }}>
      <div style={{
        padding: '10px 16px', borderBottom: '1px solid var(--border)',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        background: 'var(--bg3)',
      }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', color: 'var(--text3)' }}>
          {title}
        </span>
        {action}
      </div>
      {children}
    </div>
  );
}

export function MiniBar({ value, max = 100, color = '#22c55e' }) {
  const pct = Math.min(100, (value / max) * 100);
  const c = pct > 80 ? '#ef4444' : pct > 60 ? '#f59e0b' : color;
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <div style={{ flex: 1, height: 3, background: 'var(--border)', borderRadius: 2 }}>
        <div style={{ width: `${pct}%`, height: '100%', background: c, borderRadius: 2, transition: 'width 0.5s' }} />
      </div>
      <span style={{ fontSize: 11, color: 'var(--text2)', width: 32, textAlign: 'right' }}>{value}%</span>
    </div>
  );
}
