const navItems = [
  { id: 'services', label: 'Services', href: '#services' },
  { id: 'approach', label: 'Approach', href: '#approach' },
  { id: 'enrico', label: 'Enrico', href: '#enrico' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export default function Header({ current = 'home' }) {
  return (
    <header style={{
      position: 'sticky', top: 0, zIndex: 100,
      background: 'var(--ink)', height: 'var(--header-h)',
      display: 'flex', alignItems: 'center',
      borderBottom: '1px solid rgba(245,241,232,0.08)',
    }}>
      <div style={{
        maxWidth: 'var(--content-max)', margin: '0 auto',
        padding: '0 32px', display: 'flex',
        alignItems: 'center', width: '100%', gap: '40px',
      }}>
        <a href="#" style={{
          fontFamily: 'var(--font-display)', fontSize: '24px', fontWeight: 600,
          color: 'var(--paper)', textDecoration: 'none', letterSpacing: '-0.02em',
          display: 'inline-flex', alignItems: 'baseline', gap: '14px',
        }}>
          <span>EPM<span style={{ color: 'var(--accent-hover)' }}>S</span></span>
          <span style={{ display: 'inline-block', width: '1px', height: '14px', background: 'rgba(245,241,232,0.25)', transform: 'translateY(2px)' }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: '10px', letterSpacing: '0.16em', textTransform: 'uppercase', color: 'rgba(245,241,232,0.55)', fontWeight: 500 }}>Epitome Management Services</span>
        </a>
        <nav style={{ flex: 1, display: 'flex', justifyContent: 'flex-end', gap: '32px' }}>
          {navItems.map(item => {
            const active = item.id === current;
            return (
              <a key={item.id} href={item.href} style={{
                fontFamily: 'var(--font-body)', fontSize: '14px',
                color: active ? 'var(--paper)' : 'rgba(245,241,232,0.7)',
                textDecoration: 'none',
                borderBottom: active ? '1px solid var(--accent)' : '1px solid transparent',
                paddingBottom: '2px', transition: 'color var(--dur-ui) var(--ease)',
              }}>{item.label}</a>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
