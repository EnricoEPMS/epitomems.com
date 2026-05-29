import Container from './Container';
import SectionHeader from './SectionHeader';
import NumberedItem from './NumberedItem';

export default function ApproachSection() {
  const steps = [
    { n: '01', title: 'Conversation', body: 'A 30-minute call. You describe the project or situation; Enrico flags the commercial risks and what to look at first. No engagement letter, no obligation.' },
    { n: '02', title: 'Diagnostic', body: 'A short written diagnostic of the position — contractual exposure, time bars in play, claims at risk, leverage available. Delivered within 5 business days.' },
    { n: '03', title: 'Engagement', body: 'If the work fits, a fixed-scope engagement letter. Hourly only where the scope can\'t be bounded (active disputes, adjudication response under SoP timeframes).' },
    { n: '04', title: 'Delivery', body: 'Direct contact with Enrico throughout. Weekly status against the engagement scope. Lawyers engaged only when a matter genuinely warrants it — and managed on your behalf.' },
  ];
  return (
    <section id="approach" style={{ background: 'var(--paper-deep)', padding: 'var(--section-pad) 0' }}>
      <Container>
        <SectionHeader
          number="§ 2"
          label="How it works"
          title="A diagnostic before an engagement."
          lead="Most commercial situations don't need a full engagement on day one. They need a clear-eyed read on the position — and a plan for what to do next."
        />
        <div style={{ marginTop: '64px', display: 'flex', flexDirection: 'column', gap: '0' }}>
          {steps.map(s => <NumberedItem key={s.n} n={s.n} title={s.title}>{s.body}</NumberedItem>)}
        </div>
      </Container>
    </section>
  );
}
