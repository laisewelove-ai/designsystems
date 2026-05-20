/* global React */

/* ============================================================
   Shared decorative primitives lifted from the Instagram Carousel UI Kit,
   adapted for landing-page scale.
   ============================================================ */

function PaperTag({ text, rotate=-3, bg='#FFFCF8', fg='var(--wlb-dark)', size='md', style={} }){
  const sz = {
    sm: { padFx:'6px 12px', fs:11 },
    md: { padFx:'8px 16px', fs:13 },
    lg: { padFx:'10px 20px', fs:15 },
  }[size] || {};
  return (
    <span style={{
      display:'inline-block', background:bg, color:fg,
      padding: sz.padFx, fontSize: sz.fs, fontWeight:700,
      letterSpacing:'.08em', transform:`rotate(${rotate}deg)`,
      boxShadow:'0 6px 14px rgba(30,27,46,.18)',
      fontFamily:'var(--font-sans)', ...style
    }}>{text}</span>
  );
}

function WashiTape({ text, color='var(--wlb-orange)', width=240, rotate=-4, style={} }){
  return (
    <div style={{
      display:'inline-block', background:color, color:'var(--wlb-white)',
      padding:'10px 22px', fontWeight:700, fontSize:14, letterSpacing:'.08em',
      textTransform:'uppercase', transform:`rotate(${rotate}deg)`, minWidth:width,
      textAlign:'center',
      backgroundImage:'repeating-linear-gradient(90deg,transparent 0 14px,rgba(255,252,248,.28) 14px 18px)',
      boxShadow:'0 6px 12px rgba(30,27,46,.18)',
      ...style
    }}>{text}</div>
  );
}

function ScribbleEllipse({ color='var(--wlb-orange)', stroke=4 }){
  return (
    <svg width="100%" height="100%" viewBox="0 0 260 120"
      style={{position:'absolute',inset:0,pointerEvents:'none',overflow:'visible'}}
      preserveAspectRatio="none">
      <ellipse cx="130" cy="60" rx="120" ry="48" stroke={color} strokeWidth={stroke} fill="none" transform="rotate(-3 130 60)"/>
      <ellipse cx="130" cy="60" rx="116" ry="45" stroke={color} strokeWidth={stroke*.7} fill="none" opacity=".55" transform="rotate(-3 130 60)"/>
    </svg>
  );
}

function ChalkUnderline({ color='var(--wlb-orange)', stroke=4 }){
  return (
    <svg width="100%" height="14" viewBox="0 0 320 14"
      style={{position:'absolute',left:0,bottom:-6,width:'100%'}}
      preserveAspectRatio="none">
      <path d="M4 8 C 60 2, 140 12, 200 5 S 300 3, 316 7"
        stroke={color} strokeWidth={stroke} fill="none" strokeLinecap="round"/>
    </svg>
  );
}

function Polaroid({ src, caption, rotate=-4, width=200, style={} }){
  return (
    <div style={{
      background:'#FFFCF8', padding:'12px 12px 36px', width,
      boxShadow:'0 20px 38px rgba(30,27,46,.24)', transform:`rotate(${rotate}deg)`,
      ...style
    }}>
      <div style={{width:'100%', aspectRatio:'1/1.05', background:`url(${src}) center/cover #333`}}/>
      {caption && <div style={{
        fontFamily:'var(--font-script)', color:'var(--wlb-orange)',
        fontSize:28, textAlign:'center', marginTop:10, lineHeight:1
      }}>{caption}</div>}
    </div>
  );
}

function FolderManila({
  tabLabel='CURSO 2025', width=300, rotate=-4,
  bodyColor='#C8AFE0', tabColor='#6D4E9C', tabFg='#FFFCF8',
  children, style={}
}){
  return (
    <div style={{position:'relative', width, transform:`rotate(${rotate}deg)`, ...style}}>
      <div style={{
        background:tabColor, color:tabFg, display:'inline-block',
        padding:'6px 22px 6px 14px', fontSize:11, fontWeight:800,
        letterSpacing:'.22em', textTransform:'uppercase',
        clipPath:'polygon(0 0, calc(100% - 14px) 0, 100% 100%, 0 100%)'
      }}>{tabLabel}</div>
      <div style={{
        background:bodyColor, color:'var(--wlb-dark)', padding:'22px 24px',
        boxShadow:'0 16px 32px rgba(30,27,46,.22)', minHeight:100
      }}>{children}</div>
    </div>
  );
}

function StatBig({ value, label, accent='var(--wlb-orange)' }){
  return (
    <div>
      <div style={{fontWeight:900,fontSize:64,color:accent,lineHeight:.9,letterSpacing:'-.03em'}}>{value}</div>
      <div style={{fontSize:12,color:'var(--fg-3)',marginTop:6,textTransform:'uppercase',letterSpacing:'.22em',fontWeight:600}}>{label}</div>
    </div>
  );
}

Object.assign(window, {
  PaperTag, WashiTape, ScribbleEllipse, ChalkUnderline,
  Polaroid, FolderManila, StatBig
});
