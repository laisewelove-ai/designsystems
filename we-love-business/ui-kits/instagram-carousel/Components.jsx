/* global React */
const { useMemo } = React;

// ==== Small shared primitives ====

function TopWordmark({ color = 'var(--wlb-white)', variant = 'plain' }) {
  if (variant === 'pill') {
    return (
      <div style={{
        position: 'absolute', top: 44, left: '50%', transform: 'translateX(-50%)',
        padding: '8px 20px', borderRadius: 999, background: 'rgba(255,252,248,0.18)',
        backdropFilter: 'blur(8px)', color, fontWeight: 600, fontSize: 18,
        letterSpacing: '.02em', zIndex: 4
      }}>
        Julia Vargas
      </div>
    );
  }
  return (
    <div style={{
      position: 'absolute', top: 52, left: 0, right: 0, textAlign: 'center',
      color, fontWeight: 500, fontSize: 22, letterSpacing: '-.01em', zIndex: 4
    }}>
      Julia Vargas
    </div>
  );
}

function SwipeArrow({ color = 'var(--wlb-white)' }) {
  return (
    <div style={{
      position: 'absolute', bottom: 52, right: 52, color,
      fontSize: 42, fontWeight: 900, zIndex: 4, lineHeight: 1
    }}>→</div>
  );
}

// ==== Cover · Photo ====
// Full-bleed creator photo with overlay headline.
// Props: photo, prefix, script, suffix, wordmarkVariant, accentColor
function CoverPhoto({
  photo, prefix = '', script = '', suffix = '',
  wordmarkVariant = 'pill', accentColor = 'var(--wlb-lilac-mid)',
  darken = 0
}) {
  return (
    <div className="wlb-cover" style={{
      position: 'relative', width: '100%', height: '100%',
      background: `#1E1B2E url(${photo}) center/cover no-repeat`,
      color: 'var(--wlb-white)', overflow: 'hidden'
    }}>
      {darken > 0 && (
        <div style={{position:'absolute',inset:0,background:`rgba(30,27,46,${darken})`}}/>
      )}
      <TopWordmark variant={wordmarkVariant}/>
      <div style={{
        position:'absolute', left: 56, right: 56, bottom: 140,
        fontFamily:'var(--font-sans)', fontWeight: 900,
        fontSize: 118, lineHeight: .88, letterSpacing: '-.03em',
        zIndex: 3, textWrap: 'balance'
      }}>
        {prefix && <span>{prefix} </span>}
        {script && (
          <span style={{
            fontFamily:'var(--font-script)', color: accentColor,
            fontWeight: 400, fontSize: 168, lineHeight: .85,
            display:'inline-block', transform:'translateY(8px) rotate(-1deg)',
            marginRight: 8, marginLeft: 4
          }}>{script}</span>
        )}
        {suffix && <span>{suffix}</span>}
      </div>
      <SwipeArrow/>
    </div>
  );
}

// ==== Cover · Beige (flat, text-only) ====
function CoverBeige({ prefix = '', script = '', suffix = '', kicker = '' }) {
  return (
    <div style={{
      position:'relative', width:'100%', height:'100%',
      background:'var(--wlb-beige)', color:'var(--wlb-dark)',
      padding: 72, display:'flex', flexDirection:'column',
      justifyContent:'space-between', overflow:'hidden'
    }}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'flex-start'}}>
        <span style={{
          fontSize:14, fontWeight:700, letterSpacing:'.24em', textTransform:'uppercase',
          color:'var(--wlb-orange)'
        }}>{kicker || '@welove.business'}</span>
        <span style={{fontSize:22, fontWeight:500}}>Julia Vargas</span>
      </div>
      <div style={{
        fontWeight: 900, fontSize: 108, lineHeight: .92, letterSpacing:'-.025em',
        textWrap:'balance'
      }}>
        {prefix && <span>{prefix} </span>}
        {script && (
          <span style={{
            fontFamily:'var(--font-script)', color:'var(--wlb-lilac-mid)',
            fontWeight:400, fontSize: 156, display:'inline-block',
            transform:'rotate(-2deg) translateY(12px)', marginRight: 6
          }}>{script}</span>
        )}
        {suffix && <span>{suffix}</span>}
      </div>
      <div style={{display:'flex',justifyContent:'flex-end'}}>
        <span style={{fontSize: 56, color:'var(--wlb-orange)', fontWeight: 900}}>→</span>
      </div>
    </div>
  );
}

// ==== Cover · Dark ====
function CoverDark({ prefix = '', script = '', suffix = '', kicker = '' }) {
  return (
    <div style={{
      position:'relative', width:'100%', height:'100%',
      background:'var(--wlb-dark)', color:'var(--wlb-white)',
      padding: 72, display:'flex', flexDirection:'column',
      justifyContent:'space-between', overflow:'hidden'
    }}>
      <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
        <span style={{
          fontSize:14, fontWeight:700, letterSpacing:'.24em', textTransform:'uppercase',
          color:'var(--wlb-orange)'
        }}>{kicker || 'we love business'}</span>
        <img src="../../assets/wlb-umbrella.svg" alt="" style={{width:48, height:'auto', color:'var(--wlb-white)'}}/>
      </div>
      <div style={{
        fontWeight: 900, fontSize: 112, lineHeight: .9, letterSpacing:'-.025em',
        textWrap:'balance'
      }}>
        {prefix && <span>{prefix} </span>}
        {script && (
          <span style={{
            fontFamily:'var(--font-script)', color:'var(--wlb-lilac-mid)',
            fontWeight:400, fontSize: 168, display:'inline-block',
            transform:'rotate(-2deg) translateY(10px)', marginRight: 6
          }}>{script}</span>
        )}
        {suffix && <span>{suffix}</span>}
      </div>
      <div style={{display:'flex',justifyContent:'flex-end', alignItems:'center', gap: 12}}>
        <span style={{fontSize: 20, opacity:.5, fontWeight:500}}>arrasta →</span>
      </div>
    </div>
  );
}

// ==== Inner slide (numbered content) ====
function InnerSlide({ n = 1, title = '', body = '', pull = '' }) {
  return (
    <div style={{
      position:'relative', width:'100%', height:'100%',
      background:'var(--wlb-beige)', color:'var(--wlb-dark)',
      padding: 80, display:'flex', flexDirection:'column', gap: 36, overflow:'hidden'
    }}>
      <div style={{display:'flex',alignItems:'baseline',gap:24}}>
        <span style={{
          fontWeight:900, fontSize: 100, color:'var(--wlb-orange)', lineHeight:.9,
          letterSpacing:'-.03em'
        }}>{String(n).padStart(2,'0')}</span>
        <span style={{
          fontSize:14, fontWeight:700, letterSpacing:'.22em', textTransform:'uppercase',
          color:'var(--wlb-orange)', transform:'translateY(-10px)'
        }}>de 6</span>
      </div>
      <div style={{
        fontWeight:800, fontSize: 64, lineHeight: 1.0, letterSpacing:'-.02em',
        textWrap:'balance', maxWidth: 900
      }}>{title}</div>
      {body && (
        <div style={{fontSize: 28, lineHeight: 1.4, color:'var(--fg-2)', maxWidth: 880}}>
          {body}
        </div>
      )}
      {pull && (
        <div style={{
          marginTop:'auto', fontFamily:'var(--font-script)', color:'var(--wlb-lilac-mid)',
          fontSize: 84, lineHeight: .95, transform:'rotate(-1.5deg)',
          alignSelf:'flex-end', maxWidth: 700, textAlign:'right'
        }}>{pull}</div>
      )}
      <div style={{
        position:'absolute', bottom: 48, left: 80, display:'flex', alignItems:'center', gap: 14
      }}>
        <img src="../../assets/wlb-umbrella.svg" alt="" style={{width:32,height:'auto'}}/>
        <span style={{fontSize: 16, fontWeight:600, color:'var(--fg-3)'}}>@welove.business</span>
      </div>
    </div>
  );
}

Object.assign(window, { CoverPhoto, CoverBeige, CoverDark, InnerSlide });
