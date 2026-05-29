export default function Container({ children, style = {} }) {
  return (
    <div style={{
      maxWidth: 'var(--content-max)', margin: '0 auto',
      padding: '0 32px', ...style,
    }}>{children}</div>
  );
}
