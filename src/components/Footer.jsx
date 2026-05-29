import Container from './Container';

export default function Footer() {
  return (
    <footer style={{ background: 'var(--ink)', color: 'var(--paper)', padding: '64px 0 32px' }}>
      <Container>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: '32px', paddingBottom: '48px', borderBottom: '1px solid rgba(245,241,232,0.12)' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '40px', fontWeight: 600, letterSpacing: '-0.03em', lineHeight: 1 }}>
              EPM<span style={{ color: 'var(--accent-hover)' }}>S</span>
            </div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(245,241,232,0.55)', marginTop: '8px' }}>Epitome Management Services</div>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', lineHeight: 1.6, color: 'rgba(245,241,232,0.6)', marginTop: '16px', maxWidth: '360px' }}>
              Helping contractors bid, deliver profitably and resolve disputes. Contract administration, risk &amp; claims.
            </p>
          </div>
          {[
            { h: 'Practice', items: [['Services', '#services'], ['Approach', '#approach'], ['Enrico', '#enrico']] },
            { h: 'Contact', items: [['EnricoEPMS@epitomems.com', 'mailto:EnricoEPMS@epitomems.com'], ['Get in touch', '#contact']] },
            { h: 'Credentials', items: [['Adjudicator · SoP', '#enrico'], ['Expert witness', '#enrico'], ['Expert determiner', '#enrico']] },
          ].map((col, i) => (
            <div key={i}>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(245,241,232,0.5)' }}>{col.h}</div>
              <ul style={{ listStyle: 'none', padding: 0, margin: '14px 0 0', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {col.items.map(([label, href], j) => (
                  <li key={j}>
                    <a href={href} style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--paper)', textDecoration: 'none' }}>{label}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: '24px' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgba(245,241,232,0.4)', letterSpacing: '0.08em' }}>© E.Pitome MS Pty Ltd · ABN 00 000 000 000</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', color: 'rgba(245,241,232,0.4)' }}>v.1.0 — May 2026</span>
        </div>
      </Container>
    </footer>
  );
}
