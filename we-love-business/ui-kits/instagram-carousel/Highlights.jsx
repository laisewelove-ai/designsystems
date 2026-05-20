/* global React */
// ============================================================
// Highlights · Word/phrase-level emphasis treatments for WLB.
// Each Highlight is a wrapper: pass text/children + tune props.
// Meant to be used INSIDE headlines (Titles.jsx) or templates.
// ALL preview on a dark stage so light+dark treatments both read.
// ============================================================

// ----------- Word-level -----------

// H·01 · Block solid — filled rectangle, text inverse
function HL_BlockSolid({ children='normais', bg='var(--wlb-orange)', fg='var(--wlb-white)', rotate=0, px=14, py=2 }) {
  return (
    <span style={{
      display:'inline-block', background:bg, color:fg,
      padding:`${py}px ${px}px`, fontWeight:700,
      transform:`rotate(${rotate}deg)`
    }}>{children}</span>
  );
}

// H·02 · Bracket-box — 4 corner marks + translucent bg (NO full border)
function HL_BracketBox({
  children='crescer seu perfil',
  color='var(--wlb-orange)',
  bgAlpha=0.28,
  fg='var(--wlb-white)',
  px=18, py=6, rotate=0, thickness=3, armLen=22
}) {
  // translucent bg using rgba of color — we approximate by layering a div
  // use CSS color-mix when possible for flexibility
  const bg = `color-mix(in oklab, ${color} ${bgAlpha*100}%, transparent)`;
  const arm = { position:'absolute', background:color };
  return (
    <span style={{
      position:'relative', display:'inline-block',
      padding:`${py}px ${px}px`, color:fg, fontWeight:700,
      background:bg, transform:`rotate(${rotate}deg)`
    }}>
      {children}
      {/* 4 corner brackets (L-shapes) */}
      {/* TL */}
      <span style={{...arm, left:-thickness/2, top:-thickness/2, width:armLen, height:thickness}}/>
      <span style={{...arm, left:-thickness/2, top:-thickness/2, width:thickness, height:armLen}}/>
      {/* TR */}
      <span style={{...arm, right:-thickness/2, top:-thickness/2, width:armLen, height:thickness}}/>
      <span style={{...arm, right:-thickness/2, top:-thickness/2, width:thickness, height:armLen}}/>
      {/* BL */}
      <span style={{...arm, left:-thickness/2, bottom:-thickness/2, width:armLen, height:thickness}}/>
      <span style={{...arm, left:-thickness/2, bottom:-thickness/2, width:thickness, height:armLen}}/>
      {/* BR */}
      <span style={{...arm, right:-thickness/2, bottom:-thickness/2, width:armLen, height:thickness}}/>
      <span style={{...arm, right:-thickness/2, bottom:-thickness/2, width:thickness, height:armLen}}/>
    </span>
  );
}

// H·03 · Marca-texto — highlighter swipe through text
function HL_Marcatexto({ children='importante', color='var(--wlb-orange)', fg='var(--wlb-white)', opacity=0.6, height='0.55em', rotate=0 }) {
  return (
    <span style={{position:'relative', display:'inline-block', transform:`rotate(${rotate}deg)`, color:fg, fontWeight:700}}>
      <span style={{position:'absolute', left:-6, right:-6, bottom:'0.05em', height, background:color, opacity, zIndex:0, borderRadius:1,
        // uneven ends like a real marker
        clipPath:'polygon(2% 0, 100% 2%, 99% 100%, 1% 98%)'}}/>
      <span style={{position:'relative', zIndex:1}}>{children}</span>
    </span>
  );
}

// H·04 · Double-block — two solid blocks offset (shadow/duplication effect)
function HL_DoubleBlock({ children='demais', bg='var(--wlb-orange)', fg='var(--wlb-white)', shadowColor='var(--wlb-lilac)', offset=6, rotate=-2, px=14, py=2 }) {
  return (
    <span style={{position:'relative', display:'inline-block', transform:`rotate(${rotate}deg)`}}>
      <span style={{
        position:'absolute', inset:0, transform:`translate(${offset}px, ${offset}px)`,
        background:shadowColor
      }}/>
      <span style={{position:'relative', display:'inline-block', background:bg, color:fg,
        padding:`${py}px ${px}px`, fontWeight:700}}>{children}</span>
    </span>
  );
}

// H·05 · Scribble circle — reuse style from DigitalElements but as wrapper
function HL_ScribbleCircle({ children='grandes', color='var(--wlb-orange)', strokeWidth=6, fg='var(--wlb-white)' }) {
  return (
    <span style={{position:'relative', display:'inline-block', padding:'8px 22px', color:fg, fontWeight:800}}>
      <span style={{position:'relative', zIndex:2}}>{children}</span>
      <svg viewBox="0 0 300 120" preserveAspectRatio="none"
        style={{position:'absolute', inset:0, width:'100%', height:'100%', overflow:'visible', zIndex:1, pointerEvents:'none'}} fill="none">
        <path d="M 25,70 C 10,30 110,10 190,15 C 275,22 295,55 290,80 C 285,105 190,118 100,112 C 35,108 25,95 25,70 Z"
          stroke={color} strokeWidth={strokeWidth} strokeLinecap="round" opacity="0.9"/>
      </svg>
    </span>
  );
}

// H·06 · Washi tape — decorative tape wrapping text
function HL_WashiTape({ children='demais', color='var(--wlb-orange)', fg='var(--wlb-white)', rotate=-3 }) {
  return (
    <span style={{display:'inline-block', background:color, color:fg,
      padding:'6px 22px', fontWeight:700, transform:`rotate(${rotate}deg)`,
      // faux-tape semi-transparent ends
      WebkitMaskImage:'linear-gradient(90deg, transparent 0%, #000 6%, #000 94%, transparent 100%)',
      maskImage:'linear-gradient(90deg, transparent 0%, #000 6%, #000 94%, transparent 100%)'
    }}>{children}</span>
  );
}

// H·07 · Strikethrough — line through word
function HL_Strikethrough({ children='desistir', color='var(--wlb-orange)', fg='var(--wlb-white)', thickness=5 }) {
  return (
    <span style={{position:'relative', display:'inline-block', color:fg, fontWeight:700}}>
      {children}
      <span style={{position:'absolute', left:-6, right:-6, top:'50%', height:thickness, background:color, transform:'translateY(-50%) rotate(-4deg)'}}/>
    </span>
  );
}

// H·08 · Underline chalk — squiggly chalk-style underline (short)
function HL_UnderlineChalk({ children='janeiro', color='var(--wlb-orange)', fg='var(--wlb-white)', thickness=6, rotate=0 }) {
  const id = 'hl-uc-' + Math.random().toString(36).slice(2,7);
  return (
    <span style={{position:'relative', display:'inline-block', color:fg, fontWeight:800, transform:`rotate(${rotate}deg)`, paddingBottom:14}}>
      {children}
      <svg viewBox="0 0 200 24" preserveAspectRatio="none"
        style={{position:'absolute', left:0, right:0, width:'100%', height:14, bottom:-2, overflow:'visible', pointerEvents:'none'}}>
        <defs>
          <filter id={id}><feTurbulence type="fractalNoise" baseFrequency="1.2" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter>
        </defs>
        <path d="M 4,12 C 40,4 80,18 120,10 C 150,5 180,14 196,11"
          stroke={color} strokeWidth={thickness} strokeLinecap="round" fill="none"
          style={{filter:`url(#${id})`}}/>
      </svg>
    </span>
  );
}

// H·09 · Underline straight — reto e grosso (sob Lufga, cor preta ou destaque)
function HL_UnderlineStraight({ children='rídiculo', color='var(--wlb-white)', fg='inherit', thickness=6, offset=4 }) {
  return (
    <span style={{
      display:'inline-block', color:fg, fontWeight:'inherit',
      boxShadow:`inset 0 -${thickness}px 0 0 transparent`,
      borderBottom:`${thickness}px solid ${color}`,
      paddingBottom:offset,
      lineHeight:1.0
    }}>{children}</span>
  );
}

// H·10 · Underline dash (tracejado + seta opcional) — usado como "próximo" indicator
function HL_UnderlineDash({ width=240, color='var(--wlb-white)', thickness=4, arrow=true, dash='14 8' }) {
  return (
    <svg width={width} height={20} viewBox={`0 0 ${width} 20`} style={{display:'inline-block', verticalAlign:'middle'}}>
      <line x1="4" y1="10" x2={arrow ? width-18 : width-4} y2="10"
        stroke={color} strokeWidth={thickness} strokeLinecap="round" strokeDasharray={dash}/>
      {arrow && (
        <path d={`M ${width-20},4 L ${width-4},10 L ${width-20},16`}
          fill="none" stroke={color} strokeWidth={thickness} strokeLinecap="round" strokeLinejoin="round"/>
      )}
    </svg>
  );
}

// ----------- Phrase-level -----------

// H·11 · Paper tag multiline — sticky note style, 2+ lines centered
function HL_PaperTagMultiline({ lines=['que eu tive','enquanto...'], bg='#FFF6F0', fg='var(--wlb-dark)', rotate=-3, px=22, py=14, radius=4 }) {
  return (
    <div style={{
      display:'inline-block', background:bg, color:fg,
      padding:`${py}px ${px}px`, fontWeight:600, fontSize:28,
      transform:`rotate(${rotate}deg)`, borderRadius:radius,
      boxShadow:'0 6px 18px rgba(0,0,0,.18)',
      textAlign:'center', lineHeight:1.15,
      letterSpacing:'-.005em'
    }}>
      {lines.map((l,i)=><div key={i}>{l}</div>)}
    </div>
  );
}

// H·12 · Underline em frase corrida — toda uma frase multi-linha sublinhada
function HL_UnderlineParagraph({ children='que aconteceu desde que eu comecei a levar', color='currentColor', thickness=2, offset=6, fg='var(--wlb-white)', fontSize=36, fontWeight:fw=500, maxWidth=720 }) {
  return (
    <div style={{
      display:'inline-block', color:fg, fontSize, fontWeight:fw,
      lineHeight:1.35, maxWidth, textAlign:'center',
      textDecoration:'underline',
      textDecorationColor: color === 'currentColor' ? fg : color,
      textDecorationThickness: thickness,
      textUnderlineOffset: offset,
    }}>{children}</div>
  );
}

// Export
Object.assign(window, {
  HL_BlockSolid, HL_BracketBox, HL_Marcatexto, HL_DoubleBlock,
  HL_ScribbleCircle, HL_WashiTape, HL_Strikethrough,
  HL_UnderlineChalk, HL_UnderlineStraight, HL_UnderlineDash,
  HL_PaperTagMultiline, HL_UnderlineParagraph
});
