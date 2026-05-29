import Container from './Container';
import SectionLabel from './SectionLabel';
import Button from './Button';

export default function PrincipalStrip() {
  return (
    <section id="enrico" style={{ background: 'var(--ink)', color: 'var(--paper)', padding: 'var(--section-pad) 0' }}>
      <Container>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.4fr', gap: '64px', alignItems: 'start' }}>
          <div>
            <SectionLabel color="var(--accent)">Enrico</SectionLabel>
            <div style={{
              marginTop: '24px', width: '100%', aspectRatio: '4/5',
              background: 'linear-gradient(135deg, #2A2F35 0%, #14181C 100%)',
              border: '1px solid rgba(245,241,232,0.12)', position: 'relative', display: 'flex',
              alignItems: 'flex-end', padding: '16px', boxSizing: 'border-box',
            }}>
              <div style={{
                position: 'absolute', inset: 0,
                backgroundImage: 'repeating-linear-gradient(0deg, rgba(245,241,232,0.04) 0 1px, transparent 1px 3px)',
              }} />
              <div style={{ position: 'relative', fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(245,241,232,0.6)' }}>Portrait — to be supplied</div>
            </div>
          </div>
          <div>
            <h2 style={{
              fontFamily: 'var(--font-display)', fontSize: '56px', fontWeight: 600,
              lineHeight: 1.05, letterSpacing: '-0.02em', margin: '24px 0 0', color: 'var(--paper)',
            }}>Commercial management &amp; dispute resolution — across complex infrastructure.</h2>
            <p style={{
              fontFamily: 'var(--font-body)', fontSize: '18px', lineHeight: 1.6,
              color: 'rgba(245,241,232,0.78)', marginTop: '24px', maxWidth: '560px',
            }}>
              35+ years of multi-modal contracting experience — lumpsum, risk-reward, alliances and cost-reimbursable — across rail, energy, petrochemical, resources, defence, maritime, commercial, retail and food &amp; beverage.
            </p>
            <div style={{ marginTop: '40px', borderTop: '1px solid rgba(245,241,232,0.18)' }}>
              {[
                ['Commercial Director', 'Claims, negotiations, dispute resolution', 'Multi-modal contracts'],
                ['CEO / GM', 'Contracting businesses', 'Infrastructure portfolios'],
                ['Adjudicator', 'Security of Payment legislation', 'NSW · QLD · VIC'],
                ['Expert witness', 'EOT, compensable delay, disruption', 'Litigation & arbitration'],
              ].map(([role, scope, where], i) => (
                <div key={i} style={{
                  display: 'grid', gridTemplateColumns: '1.2fr 1.6fr 1.2fr',
                  borderBottom: '1px solid rgba(245,241,232,0.12)',
                  padding: '16px 0',
                }}>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent)' }}>{role}</div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: 'var(--paper)' }}>{scope}</div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'rgba(245,241,232,0.6)' }}>{where}</div>
                </div>
              ))}
            </div>
            <div style={{ marginTop: '40px' }}>
              <Button variant="secondaryReverse" href="#contact">Get in touch →</Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
