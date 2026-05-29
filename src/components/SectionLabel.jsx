export default function SectionLabel({ number, children, color }) {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: '14px' }}>
      {number != null && (
        <span style={{
          fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 600,
          color: color || 'var(--accent)', letterSpacing: '0.12em',
        }}>{number}</span>
      )}
      <span style={{
        fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.18em',
        textTransform: 'uppercase', color: 'var(--fg-2)',
      }}>{children}</span>
    </div>
  );
}
