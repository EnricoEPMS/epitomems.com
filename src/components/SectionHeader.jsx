import SectionLabel from './SectionLabel';

export default function SectionHeader({ number, label, title, lead, reverse }) {
  return (
    <div style={{ borderTop: reverse ? '2px solid var(--paper)' : '2px solid var(--ink)', paddingTop: '20px' }}>
      <SectionLabel number={number} color={reverse ? 'var(--accent-hover)' : 'var(--accent)'}>{label}</SectionLabel>
      <h2 style={{
        fontFamily: 'var(--font-display)', fontSize: '44px', fontWeight: 600,
        lineHeight: 1.05, letterSpacing: '-0.015em', margin: '16px 0 0',
        color: reverse ? 'var(--paper)' : 'var(--ink)', maxWidth: '720px',
      }}>{title}</h2>
      {lead && (
        <p style={{
          fontFamily: 'var(--font-body)', fontSize: '18px', lineHeight: 1.55,
          color: reverse ? 'rgba(245,241,232,0.75)' : 'var(--fg-2)',
          marginTop: '20px', maxWidth: '640px',
        }}>{lead}</p>
      )}
    </div>
  );
}
