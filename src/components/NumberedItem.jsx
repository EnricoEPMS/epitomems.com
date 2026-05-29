export default function NumberedItem({ n, title, children }) {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '60px 1fr', gap: '24px', paddingTop: '24px', borderTop: '1px solid var(--rule-divider)' }}>
      <div style={{
        fontFamily: 'var(--font-mono)', fontSize: '13px', fontWeight: 600,
        color: 'var(--accent)', letterSpacing: '0.12em', paddingTop: '2px',
      }}>{n}</div>
      <div>
        <h4 style={{
          fontFamily: 'var(--font-display)', fontSize: '22px', fontWeight: 600,
          lineHeight: 1.2, margin: 0, color: 'var(--ink)', letterSpacing: '-0.01em',
        }}>{title}</h4>
        <div style={{
          fontFamily: 'var(--font-body)', fontSize: '15px', lineHeight: 1.6,
          color: 'var(--fg-2)', marginTop: '10px', maxWidth: '560px',
        }}>{children}</div>
      </div>
    </div>
  );
}
