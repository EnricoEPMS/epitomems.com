import Container from './Container';
import SectionLabel from './SectionLabel';
import Button from './Button';

export default function ContactCTA() {
  return (
    <section id="contact" style={{ background: 'var(--paper)', padding: 'var(--section-pad) 0', borderTop: '2px solid var(--ink)' }}>
      <Container>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px', alignItems: 'start' }}>
          <div>
            <SectionLabel number="§ 3" color="var(--accent)">Get in touch</SectionLabel>
            <h2 style={{
              fontFamily: 'var(--font-display)', fontSize: '52px', fontWeight: 600,
              lineHeight: 1.05, letterSpacing: '-0.02em', margin: '20px 0 0', color: 'var(--ink)', maxWidth: '500px',
            }}>If you're bidding a job, mid-project, or already in a dispute —</h2>
            <p style={{
              fontFamily: 'var(--font-body)', fontSize: '18px', lineHeight: 1.55,
              color: 'var(--fg-2)', maxWidth: '480px', marginTop: '24px',
            }}>
              — it's worth a conversation about contract administration before it becomes a legal one.
            </p>
          </div>
          <div style={{ paddingTop: '40px' }}>
            {[
              ['Initial conversation', '30 minutes · no engagement letter · no obligation'],
              ['Diagnostic', 'Written read on the position · within 5 business days'],
              ['Engagement', 'Fixed-scope · direct contact with Enrico'],
            ].map(([label, desc], i) => (
              <div key={i} style={{ borderTop: '1px solid var(--rule)', padding: '20px 0' }}>
                <div style={{ fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--fg-2)' }}>{label}</div>
                <div style={{ fontFamily: 'var(--font-body)', fontSize: '18px', color: 'var(--ink)', marginTop: '6px' }}>{desc}</div>
              </div>
            ))}
            <div style={{ borderTop: '1px solid var(--rule)', paddingTop: '32px', display: 'flex', gap: '14px', flexWrap: 'wrap' }}>
              <Button variant="primary" href="mailto:EnricoEPMS@epitomems.com">Start the conversation →</Button>
              <Button variant="tertiary" href="mailto:EnricoEPMS@epitomems.com">EnricoEPMS@epitomems.com</Button>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
