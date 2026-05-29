export default function Button({ variant = 'primary', children, href, onClick, style = {}, ...rest }) {
  const base = {
    fontFamily: 'var(--font-body)',
    fontSize: '14px',
    fontWeight: 500,
    letterSpacing: '0.01em',
    padding: '14px 24px',
    border: 'none',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    gap: '10px',
    textDecoration: 'none',
    transition: 'background var(--dur-ui) var(--ease), color var(--dur-ui) var(--ease)',
    borderRadius: 0,
  };
  const variants = {
    primary: { background: 'var(--ink)', color: 'var(--paper)' },
    primaryAccent: { background: 'var(--marine)', color: 'var(--paper)' },
    secondary: { background: 'transparent', color: 'var(--ink)', border: '1px solid var(--ink)', padding: '13px 24px' },
    secondaryReverse: { background: 'transparent', color: 'var(--paper)', border: '1px solid var(--paper)', padding: '13px 24px' },
    tertiary: {
      background: 'transparent', color: 'var(--ink)', padding: '13px 0',
      textDecoration: 'underline', textUnderlineOffset: '6px',
      textDecorationThickness: '1px', textDecorationColor: 'var(--rule)',
    },
  };
  const merged = { ...base, ...variants[variant], ...style };
  const Tag = href ? 'a' : 'button';
  return (
    <Tag href={href} onClick={onClick} style={merged} {...rest}>
      {children}
    </Tag>
  );
}
