import Container from './Container';
import SectionHeader from './SectionHeader';
import Rule from './Rule';

const SERVICES = [
  {
    n: '01',
    stage: 'Before the job',
    title: 'Bid & set-up',
    body: 'Reviewing risks and opportunities in a project or across the business. Preparing and negotiating contract documents. Setting up contract administration and risk management systems so issues are caught early.',
    items: ['Contract review & negotiation', 'Risk identification', 'Admin systems set-up'],
  },
  {
    n: '02',
    stage: 'During delivery',
    title: 'Contract administration',
    body: 'Running the commercial machinery of a live project. Notices, time bars, variations, programme impacts. Catching the commercial issue before it becomes a legal one.',
    items: ['Notices & time bars', 'Variation management', 'RiskTools workshops'],
  },
  {
    n: '03',
    stage: 'When claims arise',
    title: 'Claims — prep & defence',
    body: 'Preparation and defence of contract claims. Variation, delay and EOT claims. Expert reports on extension of time, compensable delay, disruption and associated costs.',
    items: ['EOT & delay claims', 'Disruption costing', 'Expert reports'],
  },
  {
    n: '04',
    stage: 'When disputes happen',
    title: 'Dispute resolution',
    body: 'Stepping in mid-dispute to negotiate a commercial resolution. Adjudication under Security of Payment legislation — as applicant, respondent or adjudicator. Expert witness and expert determination.',
    items: ['SoP adjudication', 'Expert witness', 'Commercial negotiation'],
  },
];

function ServiceCard({ service }) {
  return (
    <a href="#contact" style={{
      display: 'block', textDecoration: 'none', color: 'inherit',
      border: '1px solid var(--rule)', background: 'var(--surface-card)',
      padding: '28px', transition: 'border-color var(--dur-ui) var(--ease), background var(--dur-ui) var(--ease)',
    }}
    onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--ink)'; e.currentTarget.style.background = 'var(--paper-pure)'; }}
    onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--rule)'; e.currentTarget.style.background = 'var(--surface-card)'; }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '20px' }}>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '12px', fontWeight: 600, color: 'var(--accent)', letterSpacing: '0.12em' }}>{service.n}</span>
        <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'var(--fg-3)' }}>{service.stage}</span>
      </div>
      <h3 style={{
        fontFamily: 'var(--font-display)', fontSize: '28px', fontWeight: 600,
        lineHeight: 1.1, letterSpacing: '-0.015em', margin: 0, color: 'var(--ink)',
      }}>{service.title}</h3>
      <Rule variant="divider" style={{ margin: '20px 0' }} />
      <p style={{
        fontFamily: 'var(--font-body)', fontSize: '14px', lineHeight: 1.6,
        color: 'var(--fg-2)', margin: 0,
      }}>{service.body}</p>
      <ul style={{ listStyle: 'none', padding: 0, margin: '20px 0 0', display: 'flex', flexDirection: 'column', gap: '6px' }}>
        {service.items.map((item, i) => (
          <li key={i} style={{
            fontFamily: 'var(--font-mono)', fontSize: '11px', letterSpacing: '0.08em',
            color: 'var(--ink)', display: 'flex', alignItems: 'center', gap: '8px',
          }}>
            <span style={{ width: '12px', height: '1px', background: 'var(--accent)', flexShrink: 0 }} />{item}
          </li>
        ))}
      </ul>
    </a>
  );
}

export default function ServicesSection() {
  return (
    <section id="services" style={{ background: 'var(--paper)', padding: 'var(--section-pad) 0' }}>
      <Container>
        <SectionHeader
          number="§ 1"
          label="What EPMS does"
          title="Four service areas. Enrico through delivery, no handoffs."
          lead="EPMS works in the gap between a contractor's project team and their lawyers. Everything below sits before legal escalation."
        />
        <div style={{ marginTop: '64px', display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px' }}>
          {SERVICES.map(s => <ServiceCard key={s.n} service={s} />)}
        </div>
      </Container>
    </section>
  );
}
