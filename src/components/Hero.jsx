import Button from './Button';
import Container from './Container';
import SectionLabel from './SectionLabel';

export default function Hero() {
  return (
    <section style={{ background: 'var(--ink)', color: 'var(--paper)', position: 'relative', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.06,
        backgroundImage: 'radial-gradient(circle, var(--paper) 1px, transparent 1px)',
        backgroundSize: '8px 8px', pointerEvents: 'none',
      }} />
      <Container style={{ position: 'relative', padding: '120px 32px 96px' }}>
        <SectionLabel color="var(--accent)">Commercial advisory · contracts, risk &amp; claims</SectionLabel>
        <h1 style={{
          fontFamily: 'var(--font-display)', fontSize: 'clamp(44px, 6.4vw, 84px)',
          fontWeight: 600, lineHeight: 1.08, letterSpacing: '-0.02em',
          color: 'var(--paper)', margin: '32px 0 0', maxWidth: '1000px',
        }}>
          Contracts are won and lost on the commercial&nbsp;detail.
        </h1>
        <p style={{
          fontFamily: 'var(--font-body)', fontSize: '20px', lineHeight: 1.55,
          color: 'rgba(245,241,232,0.78)', maxWidth: '640px', margin: '40px 0 48px',
        }}>
          EPMS helps contractors get the commercial setup right from the outset, manage contracts and risk through delivery, and resolve disputes commercially when they do arise.
        </p>
        <div style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}>
          <Button variant="primaryAccent" href="#contact">Engage EPMS →</Button>
          <Button variant="secondaryReverse" href="#services">See services</Button>
        </div>
        <div style={{
          marginTop: '88px', borderTop: '1px solid rgba(245,241,232,0.18)', paddingTop: '20px',
          display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px',
        }}>
          {[
            ['35+', 'years on both sides of the table'],
            ['9', 'industries — rail, energy, defence & more'],
            ['Multi-modal', 'lumpsum · alliance · risk-reward · cost+'],
            ['1', '— sole practitioner, no handoffs'],
          ].map(([k, v], i) => (
            <div key={i}>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '36px', fontWeight: 600, color: 'var(--paper)', lineHeight: 1, letterSpacing: '-0.02em' }}>{k}</div>
              <div style={{ fontFamily: 'var(--font-body)', fontSize: '13px', lineHeight: 1.5, color: 'rgba(245,241,232,0.6)', marginTop: '10px' }}>{v}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
