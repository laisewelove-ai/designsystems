/* global React */
// ============================================================
// WLB Slides — multipurpose pages for carousels / stories / PDFs / docs
// Each slide = 1080×1350 surface, palette: laranja + lilás + bege + dark.
// One component per page. User adds references one by one.
// ============================================================

// Shared: small signature at top — "Julia Vargas"
function JuliaSignature({ color = 'var(--wlb-dark)', size = 30 }) {
  return (
    <div style={{
      position: 'absolute', top: 70, left: 0, right: 0,
      textAlign: 'center', zIndex: 5,
      fontFamily: 'var(--font-sans)', color,
      fontSize: size, letterSpacing: '-.01em'
    }}>
      Julia <strong style={{ fontWeight: 900 }}>Vargas</strong>
    </div>
  );
}

// Shared: highlight pill — used for stacked word pills
function SlidePill({
  children,
  bg = 'var(--wlb-orange)',
  fg = 'var(--wlb-white)',
  rotate = 0,
  offsetX = 0,
  size = 86,
  px = 40,
  py = 8,
}) {
  return (
    <div style={{
      display: 'inline-block',
      background: bg, color: fg,
      padding: `${py}px ${px}px`,
      fontFamily: 'var(--font-sans)',
      fontWeight: 800, fontSize: size,
      lineHeight: 1.0,
      letterSpacing: '-.02em',
      transform: `translateX(${offsetX}px) rotate(${rotate}deg)`,
      boxShadow: '0 6px 18px rgba(30,27,46,.18)',
    }}>{children}</div>
  );
}

// ============================================================
// S01 · QUESTION + STACKED PILLS
// Reference: "Já percebeu que hoje em dia todo mundo cria conteúdo?" + pillar stack
// ============================================================
function S01_QuestionStack({
  bg = 'var(--wlb-beige, #EFEAE0)',
  signature = 'Julia Vargas',
  q1 = 'Já percebeu que hoje em dia',
  q2 = 'todo mundo',
  q3 = 'cria conteúdo?',
  pills = [
    { text: 'Um idoso',    bg: 'var(--wlb-orange)', fg: 'var(--wlb-white)', rot: -1.5, dx: -20 },
    { text: 'Uma criança', bg: 'var(--wlb-dark)',   fg: 'var(--wlb-white)', rot:  1.5, dx:  20 },
    { text: 'Um cachorro', bg: 'var(--wlb-orange)', fg: 'var(--wlb-white)', rot: -1.0, dx: -10 },
    { text: 'até um ROBÔ', bg: 'var(--wlb-dark)',   fg: 'var(--wlb-white)', rot:  2.0, dx:  15 },
  ],
  aside = '(na verdade\nprincipalmente\nos robôs)',
  tail1 = 'Criar virou quase',
  tailBold = 'algo que normal, rotineiro, mínimo.',
}) {
  return (
    <div style={{
      position: 'relative', width: '100%', height: '100%',
      background: bg, color: 'var(--wlb-dark)', overflow: 'hidden',
      fontFamily: 'var(--font-sans)'
    }}>
      {/* signature top */}
      <div style={{
        position: 'absolute', top: 60, left: 0, right: 0,
        textAlign: 'center', fontSize: 30,
        color: 'var(--wlb-dark)', letterSpacing: '-.01em'
      }}>
        Julia <strong style={{ fontWeight: 900 }}>{signature.split(' ')[1] || 'Vargas'}</strong>
      </div>

      {/* hero question */}
      <div style={{
        position: 'absolute', top: 150, left: 0, right: 0,
        textAlign: 'center', padding: '0 60px'
      }}>
        <div style={{
          fontWeight: 600, fontSize: 56, lineHeight: 1.05,
          color: 'var(--wlb-dark)', letterSpacing: '-.02em'
        }}>{q1}</div>
        <div style={{
          fontWeight: 900, fontSize: 140, lineHeight: .92,
          color: 'var(--wlb-orange)', letterSpacing: '-.055em',
          marginTop: 6
        }}>{q2}</div>
        <div style={{
          fontWeight: 900, fontSize: 140, lineHeight: .92,
          color: 'var(--wlb-orange)', letterSpacing: '-.055em',
          marginTop: -6
        }}>{q3}</div>
      </div>

      {/* stacked pills — center */}
      <div style={{
        position: 'absolute', top: 620, left: 0, right: 0,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', gap: 6
      }}>
        {pills.map((p, i) => (
          <SlidePill key={i} bg={p.bg} fg={p.fg} rotate={p.rot} offsetX={p.dx}>
            {p.text}
          </SlidePill>
        ))}
      </div>

      {/* handwritten aside — bottom-right of pill stack */}
      <div style={{
        position: 'absolute', right: 90, top: 1020, zIndex: 6,
        fontFamily: 'var(--font-hand, var(--font-script))',
        color: 'var(--wlb-dark)',
        fontSize: 36, lineHeight: 1.15,
        transform: 'rotate(-3deg)',
        whiteSpace: 'pre-line',
        textAlign: 'center',
        maxWidth: 260
      }}>{aside}</div>

      {/* bottom summary line */}
      <div style={{
        position: 'absolute', bottom: 110, left: 0, right: 0,
        textAlign: 'center', padding: '0 60px',
        fontWeight: 700, fontSize: 48, lineHeight: 1.15,
        color: 'var(--wlb-dark)', letterSpacing: '-.02em'
      }}>
        <div>{tail1}</div>
        <div style={{ fontWeight: 900 }}>{tailBold}</div>
      </div>
    </div>
  );
}

// Expose to window for other Babel scripts
Object.assign(window, {
  S01_QuestionStack,
  JuliaSignature,
  SlidePill,
});
