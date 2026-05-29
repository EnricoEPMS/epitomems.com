export default function Rule({ variant = 'hairline', style = {} }) {
  const styles = {
    hairline: { height: '1px', background: 'var(--rule)' },
    divider: { height: '1px', background: 'var(--rule-divider)' },
    strong: { height: '1px', background: 'var(--rule-strong)' },
    emphatic: { height: '2px', background: 'var(--ink)' },
    accent: { height: '1px', background: 'var(--accent)' },
  };
  return <div style={{ width: '100%', ...styles[variant], ...style }} />;
}
