/* global React */

function SectionLabel({ children, tone = 'orange' }) {
  const colors = { orange: 'var(--wlb-orange)', pink: 'var(--wlb-lilac-mid)', lilac: 'var(--wlb-lilac-mid)', muted: 'var(--fg-3)' };
  return (
    <div style={{
      fontSize: 12, fontWeight: 700, letterSpacing: '.28em',
      textTransform: 'uppercase', color: colors[tone] || colors.orange
    }}>{children}</div>
  );
}

function Button({ children, variant = 'primary', size = 'md', as = 'button', ...rest }) {
  const sizes = {
    sm: { padding: '10px 22px', fontSize: 13 },
    md: { padding: '16px 32px', fontSize: 15 },
    lg: { padding: '22px 44px', fontSize: 18 }
  };
  const variants = {
    primary: { background: 'var(--wlb-orange)', color: 'var(--wlb-white)', border: 'none' },
    dark:    { background: 'var(--wlb-dark)',  color: 'var(--wlb-white)', border: 'none' },
    ghost:   { background: 'transparent',      color: 'var(--wlb-dark)',  border: '1.5px solid var(--wlb-dark)' },
    lilac:   { background: 'var(--wlb-lilac)', color: 'var(--wlb-dark)',  border: 'none' }
  };
  const Tag = as;
  return (
    <Tag {...rest} style={{
      fontFamily: 'var(--font-sans)', fontWeight: 700,
      letterSpacing: '.01em', borderRadius: 999, cursor: 'pointer',
      display: 'inline-flex', alignItems: 'center', gap: 10,
      transition: 'transform .12s ease, filter .2s ease',
      ...sizes[size], ...variants[variant], ...(rest.style || {})
    }}>{children}</Tag>
  );
}

function Pill({ children, tone = 'orange' }) {
  const tones = {
    orange: { bg: 'var(--wlb-orange)', fg: 'var(--wlb-white)' },
    dark:   { bg: 'var(--wlb-dark)',   fg: 'var(--wlb-white)' },
    pink:   { bg: 'var(--wlb-lilac-mid)', fg: 'var(--wlb-white)' },
    lilac:  { bg: 'var(--wlb-lilac)', fg: 'var(--wlb-dark)' },
    ghost:  { bg: 'transparent', fg: 'var(--wlb-dark)', border: '1.5px solid var(--wlb-dark)' }
  };
  const t = tones[tone] || tones.orange;
  return (
    <span style={{
      display: 'inline-block', background: t.bg, color: t.fg,
      fontWeight: 700, fontSize: 12, letterSpacing: '.1em',
      padding: '5px 14px', borderRadius: 999,
      border: t.border || 'none', textTransform: 'uppercase'
    }}>{children}</span>
  );
}

Object.assign(window, { SectionLabel, Button, Pill });
