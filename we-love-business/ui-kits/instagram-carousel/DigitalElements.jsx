/* global React */
// ============================================================
// WLB · Digital Elements Kit
// Reusable UI-overlay components to place on photo backgrounds.
// All sized at 1080×1350 scale (carousel). All use the WLB palette.
// ============================================================

// --------- 1. iOS Status Bar ---------
function IOSStatusBar({
  time='9:41', color='var(--wlb-white)', compact=false
}) {
  const fg = color;
  return (
    <div style={{
      display:'flex', alignItems:'center', justifyContent:'space-between',
      padding: compact ? '8px 24px' : '14px 38px',
      color: fg, fontFamily:'var(--font-sans)',
      fontSize: compact ? 20 : 28, fontWeight:700,
      letterSpacing:'-.01em', width:'100%', boxSizing:'border-box'
    }}>
      <span>{time}</span>
      <div style={{display:'flex',alignItems:'center',gap: compact?8:12}}>
        {/* signal */}
        <svg width={compact?20:26} height={compact?14:18} viewBox="0 0 26 18" fill="none">
          <rect x="0" y="12" width="4" height="6" rx="1" fill={fg}/>
          <rect x="6" y="8" width="4" height="10" rx="1" fill={fg}/>
          <rect x="12" y="4" width="4" height="14" rx="1" fill={fg}/>
          <rect x="18" y="0" width="4" height="18" rx="1" fill={fg}/>
        </svg>
        {/* wifi */}
        <svg width={compact?22:28} height={compact?16:20} viewBox="0 0 28 20" fill="none">
          <path d="M14 18a2 2 0 100-4 2 2 0 000 4z" fill={fg}/>
          <path d="M7 11a10 10 0 0114 0M2 6a17 17 0 0124 0" stroke={fg} strokeWidth="2.5" strokeLinecap="round"/>
        </svg>
        {/* battery */}
        <svg width={compact?30:38} height={compact?14:18} viewBox="0 0 38 18" fill="none">
          <rect x="1" y="1" width="32" height="16" rx="4" stroke={fg} strokeWidth="1.5" opacity=".5"/>
          <rect x="3" y="3" width="28" height="12" rx="2" fill={fg}/>
          <rect x="34" y="6" width="3" height="6" rx="1" fill={fg} opacity=".5"/>
        </svg>
      </div>
    </div>
  );
}

// --------- 2. iOS Notification Card ---------
function IOSNotification({
  app='Instagram', appColor='linear-gradient(135deg,#F58529,#DD2A7B,#8134AF)',
  appGlyph=null, // leave null to use the real Instagram camera SVG; pass string to override
  title='julia.vargas', message='começou a te seguir',
  time='agora', avatarEmoji=null, rotate=0, width=620
}) {
  const defaultInstagramIcon = (
    <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5.5" ry="5.5"/>
      <circle cx="12" cy="12" r="4.2"/>
      <circle cx="17.6" cy="6.4" r="1.15" fill="#fff" stroke="none"/>
    </svg>
  );
  return (
    <div style={{
      display:'flex', alignItems:'flex-start', gap:14,
      background:'rgba(245,239,232,.94)', backdropFilter:'blur(20px)',
      borderRadius:20, padding:'16px 20px',
      boxShadow:'0 14px 34px rgba(0,0,0,.25)',
      transform:`rotate(${rotate}deg)`, width,
      fontFamily:'var(--font-sans)', color:'var(--wlb-dark)'
    }}>
      <div style={{
        width:50,height:50,borderRadius:12,background: appColor,
        display:'flex',alignItems:'center',justifyContent:'center',
        color:'#fff',fontWeight:800,fontSize:18,flexShrink:0
      }}>{appGlyph ?? defaultInstagramIcon}</div>
      <div style={{flex:1,minWidth:0}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'baseline',gap:10}}>
          <span style={{fontWeight:700,fontSize:20}}>{app}</span>
          <span style={{fontSize:15,opacity:.5}}>{time}</span>
        </div>
        <div style={{fontSize:19,marginTop:2,lineHeight:1.25}}>
          <b style={{fontWeight:700}}>{title}</b> {message}
        </div>
      </div>
    </div>
  );
}

// --------- 3. iOS "Today" / Reminders bar (from T07) ---------
function IOSReminderBar({
  title='Today', subtitle='8:15 PM', leading='‹', trailing='Edit',
  width=920
}) {
  return (
    <div style={{
      width, background:'rgba(245,239,232,.95)', backdropFilter:'blur(18px)',
      borderRadius:16, padding:'16px 24px',
      display:'flex', alignItems:'center', justifyContent:'space-between',
      color:'var(--wlb-dark)', fontFamily:'var(--font-sans)',
      boxShadow:'0 10px 28px rgba(0,0,0,.2)', boxSizing:'border-box'
    }}>
      <span style={{color:'#3b82f6',fontSize:30,fontWeight:500,minWidth:30}}>{leading}</span>
      <div style={{textAlign:'center',flex:1}}>
        <div style={{fontWeight:700,fontSize:22}}>{title}</div>
        <div style={{fontSize:15,opacity:.5}}>{subtitle}</div>
      </div>
      <span style={{color:'#3b82f6',fontSize:18,fontWeight:500,minWidth:40,textAlign:'right'}}>{trailing}</span>
    </div>
  );
}

// --------- 4. iOS Spotlight search ---------
function IOSSpotlight({
  query='como crescer no instagram em 2025', width=820
}) {
  return (
    <div style={{
      width, background:'rgba(245,239,232,.96)', backdropFilter:'blur(22px)',
      borderRadius:18, padding:'14px 20px',
      display:'flex', alignItems:'center', gap:12,
      color:'var(--wlb-dark)', fontFamily:'var(--font-sans)',
      boxShadow:'0 12px 30px rgba(0,0,0,.2)', boxSizing:'border-box'
    }}>
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" style={{opacity:.5}}>
        <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2.2"/>
        <path d="M20 20l-4-4" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/>
      </svg>
      <span style={{fontSize:22,fontWeight:500,flex:1,whiteSpace:'nowrap',overflow:'hidden',textOverflow:'ellipsis'}}>{query}</span>
      <span style={{fontSize:17,color:'#3b82f6',fontWeight:500}}>Cancelar</span>
    </div>
  );
}

// --------- 5. Instagram stats chip ---------
function IGStatsChip({
  posts=17, followers='12.8k', following=1617,
  rotate=0, variant='paper'
}) {
  const paper = variant === 'paper';
  return (
    <div style={{
      display:'inline-flex', alignItems:'baseline', gap:16,
      background: paper ? 'var(--wlb-white)' : 'rgba(245,239,232,.95)',
      color:'var(--wlb-dark)',
      padding: paper ? '8px 16px' : '14px 22px',
      borderRadius: paper ? 4 : 14,
      transform:`rotate(${rotate}deg)`,
      boxShadow: paper ? '0 8px 22px rgba(0,0,0,.3)' : '0 10px 24px rgba(0,0,0,.2)',
      fontFamily:'var(--font-sans)'
    }}>
      {[
        [posts,'Posts'],[followers,'Followers'],[following.toLocaleString(),'Following']
      ].map(([v,l],i)=>(
        <span key={i} style={{fontSize:20,fontWeight:800}}>
          {v} <span style={{fontWeight:400,fontSize:13,opacity:.6,marginLeft:4}}>{l}</span>
        </span>
      ))}
    </div>
  );
}

// --------- 6. Instagram Story Reply bar ---------
function IGStoryReply({
  placeholder='Enviar mensagem', width=900
}) {
  return (
    <div style={{
      width, display:'flex', alignItems:'center', gap:14,
      padding:'0 8px', boxSizing:'border-box',
      fontFamily:'var(--font-sans)', color:'var(--wlb-white)'
    }}>
      <div style={{
        flex:1, border:'2px solid rgba(255,255,255,.7)',
        borderRadius:999, padding:'18px 26px',
        fontSize:22, fontWeight:400
      }}>{placeholder}</div>
      <button style={{
        width:56,height:56,borderRadius:'50%',border:'2px solid rgba(255,255,255,.7)',
        background:'transparent',color:'#fff',fontSize:26,cursor:'pointer'
      }}>♡</button>
      <button style={{
        width:56,height:56,borderRadius:'50%',border:'2px solid rgba(255,255,255,.7)',
        background:'transparent',color:'#fff',fontSize:22,cursor:'pointer'
      }}>↗</button>
    </div>
  );
}

// --------- 7. iMessage chat bubble ---------
function IMessageBubble({
  text='isso aqui é viral', from='them', // 'them' (gray) or 'me' (blue)
  maxWidth=480, tail=true
}) {
  const isMe = from === 'me';
  return (
    <div style={{
      display:'flex', justifyContent: isMe?'flex-end':'flex-start',
      fontFamily:'var(--font-sans)'
    }}>
      <div style={{
        maxWidth, position:'relative',
        background: isMe ? '#3b82f6' : '#E9E9EB',
        color: isMe ? '#fff' : 'var(--wlb-dark)',
        padding:'14px 20px', borderRadius:22,
        fontSize:22, lineHeight:1.25, fontWeight:500,
        boxShadow:'0 3px 8px rgba(0,0,0,.08)'
      }}>
        {text}
      </div>
    </div>
  );
}

// --------- 8. iOS App icon grid (home screen fragment) ---------
function IOSAppGrid({
  apps = [
    {name:'Instagram', color:'linear-gradient(135deg,#F58529,#DD2A7B,#8134AF)', glyph:'IG'},
    {name:'Notas',     color:'linear-gradient(180deg,#F5E6B3,#E8C95A)',        glyph:'📝'},
    {name:'Calendar',  color:'#fff',                                            glyph:'31', fg:'var(--wlb-orange)'},
    {name:'Tiktok',    color:'#000',                                            glyph:'TT', fg:'#fff'},
    {name:'Safari',    color:'linear-gradient(180deg,#1FB4FF,#0066CC)',         glyph:'🧭'},
    {name:'Fotos',     color:'linear-gradient(135deg,#FF5C5C,#FFC107,#4CAF50,#2196F3)', glyph:'🌸'},
    {name:'Pinterest', color:'#E60023',                                         glyph:'P', fg:'#fff'},
    {name:'Spotify',   color:'#1DB954',                                         glyph:'♪', fg:'#fff'},
  ],
  cols=4
}) {
  return (
    <div style={{
      display:'grid', gridTemplateColumns:`repeat(${cols}, 1fr)`,
      gap:24, padding:24
    }}>
      {apps.map((a,i)=>(
        <div key={i} style={{display:'flex',flexDirection:'column',alignItems:'center',gap:8}}>
          <div style={{
            width:96,height:96,borderRadius:22,
            background:a.color, color:a.fg||'#fff',
            display:'flex',alignItems:'center',justifyContent:'center',
            fontWeight:900,fontSize:36,
            boxShadow:'0 6px 18px rgba(0,0,0,.2)'
          }}>{a.glyph}</div>
          <div style={{fontSize:16,color:'var(--wlb-white)',
            fontFamily:'var(--font-sans)',fontWeight:500,
            textShadow:'0 1px 3px rgba(0,0,0,.4)'}}>{a.name}</div>
        </div>
      ))}
    </div>
  );
}

// --------- 9. Safari URL bar ---------
function SafariURLBar({
  url='wlb.com/curso', width=780
}) {
  return (
    <div style={{
      width, background:'rgba(245,239,232,.96)', backdropFilter:'blur(22px)',
      borderRadius:14, padding:'12px 18px',
      display:'flex', alignItems:'center', gap:12,
      color:'var(--wlb-dark)', fontFamily:'var(--font-sans)',
      boxShadow:'0 10px 26px rgba(0,0,0,.18)', boxSizing:'border-box'
    }}>
      <span style={{fontSize:14,opacity:.4,fontWeight:700}}>ᴀA</span>
      <div style={{display:'flex',alignItems:'center',gap:6,flex:1,justifyContent:'center'}}>
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" style={{opacity:.7}}>
          <rect x="2.5" y="6" width="9" height="6.5" rx="1.5" stroke="currentColor" strokeWidth="1.3"/>
          <path d="M4.5 6V4a2.5 2.5 0 015 0v2" stroke="currentColor" strokeWidth="1.3"/>
        </svg>
        <span style={{fontSize:19,fontWeight:500}}>{url}</span>
      </div>
      <span style={{fontSize:22,opacity:.5}}>↺</span>
    </div>
  );
}

// --------- 10. Google Calendar event card ---------
function GCalEventCard({
  day=31, month='JAN', title='Gravação curso',
  time='14:00 – 17:00', guests=['Julia','Lucas','Mari'],
  width=520
}) {
  return (
    <div style={{
      width, background:'var(--wlb-white)', borderRadius:14,
      padding:20, display:'flex', gap:18,
      boxShadow:'0 16px 40px rgba(0,0,0,.28)',
      fontFamily:'var(--font-sans)', color:'var(--wlb-dark)',
      boxSizing:'border-box'
    }}>
      <div style={{
        width:80,height:90,borderRadius:10,
        border:'2px solid var(--wlb-orange)',
        display:'flex',flexDirection:'column',alignItems:'center',
        justifyContent:'center',flexShrink:0
      }}>
        <div style={{fontSize:14,fontWeight:700,color:'var(--wlb-orange)',letterSpacing:'.1em'}}>{month}</div>
        <div style={{fontSize:44,fontWeight:900,lineHeight:1,color:'var(--wlb-dark)'}}>{day}</div>
      </div>
      <div style={{flex:1,minWidth:0}}>
        <div style={{fontSize:22,fontWeight:700,lineHeight:1.2}}>{title}</div>
        <div style={{fontSize:16,opacity:.6,marginTop:4}}>🕐 {time}</div>
        <div style={{display:'flex',gap:-8,marginTop:10,alignItems:'center'}}>
          {guests.map((g,i)=>(
            <div key={i} style={{
              width:32,height:32,borderRadius:'50%',
              background:['var(--wlb-orange)','var(--wlb-lilac-mid)','var(--wlb-lilac-deep)'][i%3],
              color:'#fff',display:'flex',alignItems:'center',justifyContent:'center',
              fontSize:13,fontWeight:700,marginLeft:i===0?0:-10,
              border:'2px solid var(--wlb-white)'
            }}>{g[0]}</div>
          ))}
          <span style={{fontSize:14,opacity:.5,marginLeft:8}}>{guests.length} convidados</span>
        </div>
      </div>
    </div>
  );
}

// --------- 11. Paper tag / post-it ---------
function PaperTag({
  text='Pedi ajuda',
  rotate=-3, bg='var(--wlb-white)', fg='var(--wlb-dark)',
  size='md'  // sm | md | lg
}) {
  const sz = { sm:{p:'6px 14px',f:18}, md:{p:'8px 18px',f:22}, lg:{p:'12px 22px',f:28} }[size];
  return (
    <div style={{
      display:'inline-block',
      background:bg,color:fg,
      padding:sz.p, borderRadius:3,
      transform:`rotate(${rotate}deg)`,
      boxShadow:'0 8px 22px rgba(0,0,0,.28)',
      fontFamily:'var(--font-sans)', fontSize:sz.f, fontWeight:700,
      letterSpacing:'.01em'
    }}>{text}</div>
  );
}

// --------- 12. Polaroid photo frame ---------
function Polaroid({
  src='../../assets/photos/laise-01.jpg',
  caption='janeiro ·25',
  rotate=-3, width=280
}) {
  return (
    <div style={{
      width, background:'var(--wlb-white)',
      padding:'12px 12px 0',
      borderRadius:2, boxShadow:'0 20px 44px rgba(0,0,0,.35)',
      transform:`rotate(${rotate}deg)`,
      fontFamily:'var(--font-script)', color:'var(--wlb-dark)',
      display:'flex',flexDirection:'column'
    }}>
      <div style={{
        width:'100%', aspectRatio:'1',
        background:`#1E1B2E url(${src}) center/cover`,
      }}/>
      <div style={{
        padding:'16px 4px 20px', textAlign:'center',
        fontSize:28, lineHeight:1, color:'var(--wlb-dark)'
      }}>{caption}</div>
    </div>
  );
}

Object.assign(window, {
  IOSStatusBar, IOSNotification, IOSReminderBar, IOSSpotlight,
  IGStatsChip, IGStoryReply, IMessageBubble, IOSAppGrid,
  SafariURLBar, GCalEventCard, GCalIcon, GoogleCalendarWeek,
  PaperTag, Polaroid,
  ScribbleCircle, WashiTape, Underline, ChalkSwash,
  IGPostCard, IGInsightsWidget, FolderManila, StatSnippet
});

// --------- 10b. Google Calendar official ICON ---------
// The rounded-square app icon with "31" in center, red "M" hint on top, blue/yellow/green dashes
function GCalIcon({ size=96, day=31 }) {
  const r = size * 0.18;
  return (
    <div style={{
      width:size, height:size, background:'#fff',
      borderRadius:r, position:'relative',
      boxShadow:'0 6px 18px rgba(0,0,0,.25)',
      overflow:'hidden', flexShrink:0
    }}>
      {/* top bar — red */}
      <div style={{position:'absolute',top:0,left:0,right:0,height:size*0.13,background:'#EA4335'}}/>
      {/* left bar — blue */}
      <div style={{position:'absolute',top:0,bottom:0,left:0,width:size*0.13,background:'#4285F4'}}/>
      {/* bottom bar — yellow */}
      <div style={{position:'absolute',left:0,right:0,bottom:0,height:size*0.13,background:'#FBBC04'}}/>
      {/* right bar — green */}
      <div style={{position:'absolute',top:0,bottom:0,right:0,width:size*0.13,background:'#34A853'}}/>
      {/* number */}
      <div style={{
        position:'absolute', inset:size*0.13,
        display:'flex', alignItems:'center', justifyContent:'center',
        fontFamily:'var(--font-sans)',
        fontSize:size*0.46, fontWeight:500,
        color:'#4285F4', letterSpacing:'-.02em'
      }}>{day}</div>
    </div>
  );
}

// --------- 10c. Google Calendar WEEK view screenshot ---------
// Simulates a week view — 5 day columns with colored event blocks
function GoogleCalendarWeek({ width=620 }) {
  const h = width * 0.82; // ~2:1 aspect
  const days = [
    { n:19, label:'seg', events:[{y:22,h:12,c:'#8AB4F8'},{y:52,h:16,c:'#F6AEA9'}] },
    { n:20, label:'ter', events:[{y:10,h:14,c:'#CCFF90'},{y:32,h:10,c:'#F6AEA9'},{y:58,h:20,c:'#FFCC66'}] },
    { n:21, label:'qua', events:[{y:28,h:22,c:'#D7AEFB'},{y:68,h:10,c:'#8AB4F8'}], today:true },
    { n:22, label:'qui', events:[{y:15,h:18,c:'#FFCC66'},{y:48,h:12,c:'#CCFF90'}] },
    { n:23, label:'sex', events:[{y:20,h:14,c:'#F6AEA9'},{y:44,h:16,c:'#8AB4F8'},{y:75,h:8,c:'#D7AEFB'}] },
  ];
  return (
    <div style={{
      width, height:h, background:'#FFF',
      borderRadius:8, overflow:'hidden',
      boxShadow:'0 18px 50px rgba(0,0,0,.3)',
      fontFamily:'Arial, sans-serif', color:'#3C4043',
      display:'flex', flexDirection:'column'
    }}>
      {/* Top toolbar */}
      <div style={{height:h*0.08, borderBottom:'1px solid #E8EAED', display:'flex', alignItems:'center', padding:'0 12px', gap:10}}>
        <div style={{width:14,height:14,borderRadius:3,background:'#EA4335',position:'relative'}}/>
        <div style={{fontSize:width*0.024, fontWeight:500, color:'#5F6368'}}>Janeiro 2025</div>
        <div style={{flex:1}}/>
        <div style={{fontSize:width*0.018, color:'#5F6368'}}>Semana</div>
      </div>
      {/* Day header */}
      <div style={{display:'grid', gridTemplateColumns:'40px repeat(5, 1fr)', borderBottom:'1px solid #E8EAED', background:'#FFF'}}>
        <div/>
        {days.map((d,i)=>(
          <div key={i} style={{padding:'6px 0', textAlign:'center', borderLeft:'1px solid #E8EAED'}}>
            <div style={{fontSize:width*0.016, textTransform:'uppercase', color:d.today?'#1A73E8':'#5F6368', letterSpacing:'.08em'}}>{d.label}</div>
            <div style={{
              fontSize:width*0.032, fontWeight:d.today?500:400,
              color:d.today?'#FFF':'#3C4043',
              background:d.today?'#1A73E8':'transparent',
              width:width*0.048, height:width*0.048, lineHeight:`${width*0.048}px`,
              borderRadius:'50%', margin:'2px auto 4px'
            }}>{d.n}</div>
          </div>
        ))}
      </div>
      {/* Grid body */}
      <div style={{flex:1, display:'grid', gridTemplateColumns:'40px repeat(5, 1fr)', position:'relative'}}>
        {/* Hour labels */}
        <div style={{borderRight:'1px solid #E8EAED', display:'flex', flexDirection:'column', justifyContent:'space-around', padding:'4px 4px', fontSize:width*0.014, color:'#80868B', textAlign:'right'}}>
          {['9','10','11','12','13','14','15','16'].map(t=><div key={t}>{t}</div>)}
        </div>
        {/* Day columns with events */}
        {days.map((d,i)=>(
          <div key={i} style={{position:'relative', borderLeft:'1px solid #E8EAED', background:d.today?'rgba(232,240,254,.3)':'transparent'}}>
            {/* horizontal hour lines */}
            {[12.5,25,37.5,50,62.5,75,87.5].map(y=>(
              <div key={y} style={{position:'absolute',left:0,right:0,top:y+'%',height:1,background:'#F1F3F4'}}/>
            ))}
            {/* events */}
            {d.events.map((e,ei)=>(
              <div key={ei} style={{
                position:'absolute', left:3, right:3,
                top:e.y+'%', height:e.h+'%',
                background:e.c, borderLeft:`3px solid ${darken(e.c)}`,
                borderRadius:3, padding:'2px 5px',
                fontSize:width*0.013, color:'#202124', fontWeight:500,
                overflow:'hidden', lineHeight:1.2
              }}>
                <div style={{opacity:.9}}>{['Gravação','Call WLB','Reunião','Criação','Edição'][(ei+i)%5]}</div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

// Helper: darken a hex color for event borders
function darken(hex) {
  const c = hex.replace('#','');
  const n = parseInt(c,16);
  const r = Math.max(0,((n>>16)&0xFF)-60);
  const g = Math.max(0,((n>>8)&0xFF)-60);
  const b = Math.max(0,(n&0xFF)-60);
  return '#' + [r,g,b].map(x=>x.toString(16).padStart(2,'0')).join('');
}
function ScribbleCircle({
  width=700, height=220, color='var(--wlb-orange)',
  strokeWidth=6, rotate=-2, wobble=1
}) {
  // Two-pass ellipse for "hand-drawn" quality: slightly offset strokes
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}
      style={{position:'absolute',inset:0,transform:`rotate(${rotate}deg)`,pointerEvents:'none',overflow:'visible'}}
      fill="none">
      <path
        d={`M ${width*0.06},${height*0.58}
            C ${width*0.02},${height*0.25} ${width*0.35},${height*0.05} ${width*0.55},${height*0.08}
            C ${width*0.82},${height*0.12} ${width*0.97},${height*0.35} ${width*0.93},${height*0.58}
            C ${width*0.88},${height*0.82} ${width*0.55},${height*0.95} ${width*0.32},${height*0.92}
            C ${width*0.15},${height*0.9} ${width*0.07},${height*0.78} ${width*0.06},${height*0.58} Z`}
        stroke={color} strokeWidth={strokeWidth}
        strokeLinecap="round" strokeLinejoin="round"
        opacity="0.9"
      />
      {wobble > 0 && (
        <path
          d={`M ${width*0.08},${height*0.6}
              C ${width*0.04},${height*0.28} ${width*0.38},${height*0.09} ${width*0.58},${height*0.12}
              C ${width*0.84},${height*0.16} ${width*0.99},${height*0.38} ${width*0.91},${height*0.6}
              C ${width*0.86},${height*0.8} ${width*0.52},${height*0.97} ${width*0.3},${height*0.9}`}
          stroke={color} strokeWidth={strokeWidth*0.7}
          strokeLinecap="round" strokeLinejoin="round"
          opacity="0.5" fill="none"
        />
      )}
    </svg>
  );
}

// --------- 14. Washi tape (decorative tape strip) ---------
function WashiTape({
  text='demais', color='var(--wlb-orange)',
  width=280, rotate=-4, children
}) {
  return (
    <div style={{
      position:'relative', display:'inline-block',
      transform:`rotate(${rotate}deg)`,
      background: color,
      padding:'10px 22px',
      minWidth: width,
      textAlign:'center',
      fontFamily:'var(--font-sans)',
      color:'var(--wlb-white)', fontWeight:800, fontSize:40,
      letterSpacing:'-.01em',
      // torn edges simulated via mask — soft wave cutouts left/right
      maskImage:
        'linear-gradient(to right, transparent 0, black 8px, black calc(100% - 8px), transparent 100%),' +
        'radial-gradient(circle at 3px 50%, transparent 4px, black 5px),' +
        'radial-gradient(circle at calc(100% - 3px) 50%, transparent 4px, black 5px)',
      boxShadow:'0 6px 18px rgba(0,0,0,.22)',
      // subtle translucent overlay to feel like tape
      opacity: .93
    }}>
      {/* diagonal highlight stripe */}
      <div style={{
        position:'absolute', inset:0,
        background:'linear-gradient(135deg, rgba(255,255,255,.2) 0%, transparent 30%, transparent 70%, rgba(0,0,0,.08) 100%)',
        pointerEvents:'none'
      }}/>
      <span style={{position:'relative'}}>{children || text}</span>
    </div>
  );
}

// --------- 15. Handdrawn Underline (single or double squiggle) ---------
function Underline({
  width=300, color='var(--wlb-orange)', strokeWidth=5, rotate=0, style='single'
}) {
  return (
    <svg width={width} height={24} viewBox={`0 0 ${width} 24`}
      style={{transform:`rotate(${rotate}deg)`,overflow:'visible',display:'block'}} fill="none">
      <path d={`M 4,14 Q ${width*0.25},6 ${width*0.5},12 T ${width-4},10`}
        stroke={color} strokeWidth={strokeWidth} strokeLinecap="round"/>
      {style === 'double' && (
        <path d={`M 4,20 Q ${width*0.3},14 ${width*0.55},18 T ${width-4},16`}
          stroke={color} strokeWidth={strokeWidth*0.7} strokeLinecap="round" opacity="0.6"/>
      )}
    </svg>
  );
}

// --------- 16. Chalk Swash (short signature-style chalk stroke) ---------
function ChalkSwash({
  width=260, height=80, color='var(--wlb-orange)', rotate=-2, variant='squiggle'
}) {
  // three variants: squiggle (looping Z), stroke (simple slash), wave (S curve)
  const paths = {
    squiggle: `M ${width*0.05},${height*0.55}
               C ${width*0.2},${height*0.2} ${width*0.3},${height*0.9} ${width*0.5},${height*0.5}
               C ${width*0.62},${height*0.2} ${width*0.78},${height*0.8} ${width*0.95},${height*0.45}`,
    stroke:   `M ${width*0.05},${height*0.8} L ${width*0.95},${height*0.2}`,
    wave:     `M ${width*0.05},${height*0.5}
               C ${width*0.3},${height*0.1} ${width*0.5},${height*0.9} ${width*0.95},${height*0.5}`,
  };
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`}
      style={{transform:`rotate(${rotate}deg)`,overflow:'visible',display:'block',pointerEvents:'none'}} fill="none">
      {/* chalky texture: rough stroke with slight offset shadow */}
      <path d={paths[variant]} stroke={color} strokeWidth="10"
        strokeLinecap="round" strokeLinejoin="round" opacity="0.95"
        style={{filter:'url(#chalk-roughness)'}}/>
      <defs>
        <filter id="chalk-roughness">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="2"/>
          <feDisplacementMap in="SourceGraphic" scale="3"/>
        </filter>
      </defs>
    </svg>
  );
}

// --------- 17. Instagram Post Card (feed-style with photo + meta) ---------
// A tiltable, screenshot-style IG post card: header row, square photo slot, caption preview
function IGPostCard({
  handle='@juliavargas_', avatar='../../assets/photos/laise-01.jpg',
  photo='../../assets/photos/laise-03.jpg', likes='12,847',
  caption='quando o algoritmo finalmente entende você…',
  width=520, rotate=-3
}) {
  return (
    <div style={{
      width, background:'#FFFFFF', color:'#262626',
      borderRadius:8, overflow:'hidden',
      transform:`rotate(${rotate}deg)`,
      boxShadow:'0 20px 40px rgba(0,0,0,.25)',
      fontFamily:'var(--font-sans)'
    }}>
      {/* header */}
      <div style={{display:'flex', alignItems:'center', gap:10, padding:'12px 14px'}}>
        <div style={{width:38, height:38, borderRadius:999, overflow:'hidden',
          background:`#ccc url(${avatar}) center/cover`,
          border:'2px solid #FFFFFF', outline:'2px solid #DD2A7B'}}/>
        <div style={{fontSize:14, fontWeight:700, color:'#262626'}}>{handle}</div>
        <div style={{marginLeft:'auto', fontSize:20, lineHeight:0, color:'#262626'}}>···</div>
      </div>
      {/* photo */}
      <div style={{width:'100%', aspectRatio:'1/1',
        background:`#eee url(${photo}) center/cover`}}/>
      {/* actions */}
      <div style={{padding:'8px 14px 0', display:'flex', gap:14, fontSize:22, lineHeight:1}}>
        <span>♡</span><span>💬</span><span>↗</span>
        <span style={{marginLeft:'auto'}}>🔖</span>
      </div>
      <div style={{padding:'6px 14px 0', fontSize:13, fontWeight:700}}>{likes} likes</div>
      <div style={{padding:'4px 14px 14px', fontSize:13, lineHeight:1.4}}>
        <span style={{fontWeight:700}}>{handle.replace('@','')}</span> {caption}
      </div>
    </div>
  );
}

// --------- 18. Instagram Insights Widget (dashboard stat block) ---------
// Fake "reach up 312%" widget used in growth/recap posts
function IGInsightsWidget({
  label='Contas alcançadas', value='487.2k',
  delta='+312%', period='últimos 30 dias', chart=true,
  width=480, rotate=2
}) {
  // Generate synthetic upward-trending chart path
  const chartW = width - 48;
  const chartH = 90;
  const pts = [20, 25, 22, 38, 35, 52, 48, 65, 62, 78, 85];
  const path = pts.map((y, i) => {
    const x = (i / (pts.length - 1)) * chartW;
    const yy = chartH - (y / 100) * chartH;
    return (i === 0 ? 'M' : 'L') + x.toFixed(1) + ',' + yy.toFixed(1);
  }).join(' ');
  return (
    <div style={{
      width, background:'#FFFFFF', color:'#262626',
      borderRadius:14, padding:'20px 24px',
      transform:`rotate(${rotate}deg)`,
      boxShadow:'0 18px 36px rgba(0,0,0,.22)',
      fontFamily:'var(--font-sans)'
    }}>
      <div style={{fontSize:12, fontWeight:600, color:'#8e8e8e', textTransform:'uppercase',
        letterSpacing:'.08em'}}>{label}</div>
      <div style={{display:'flex', alignItems:'baseline', gap:10, marginTop:6}}>
        <div style={{fontSize:44, fontWeight:800, letterSpacing:'-.02em', color:'#262626'}}>{value}</div>
        <div style={{fontSize:14, fontWeight:700, color:'#2e7d32',
          background:'rgba(46,125,50,.12)', padding:'2px 8px', borderRadius:6}}>{delta}</div>
      </div>
      <div style={{fontSize:11, color:'#8e8e8e', marginTop:2}}>{period}</div>
      {chart && (
        <svg width={chartW} height={chartH} viewBox={`0 0 ${chartW} ${chartH}`}
          style={{marginTop:12, display:'block'}}>
          <defs>
            <linearGradient id="ig-ins-grad" x1="0" x2="0" y1="0" y2="1">
              <stop offset="0%" stopColor="#DD2A7B" stopOpacity=".3"/>
              <stop offset="100%" stopColor="#DD2A7B" stopOpacity="0"/>
            </linearGradient>
          </defs>
          <path d={`${path} L ${chartW},${chartH} L 0,${chartH} Z`} fill="url(#ig-ins-grad)"/>
          <path d={path} stroke="#DD2A7B" strokeWidth="2.5" fill="none" strokeLinecap="round"/>
        </svg>
      )}
    </div>
  );
}

// --------- 19. Folder Manila (physical paper folder, lilac/tan tab) ---------
// Reference to Julia's "organizo por pastas" aesthetic — a tilted manila folder w/ tab label
function FolderManila({
  tabLabel='CURSO 2025',
  bodyColor='#C8AFE0',    // lilac
  tabColor='#6D4E9C',     // dark lilac
  fg='var(--wlb-white)',
  width=320, height=220, rotate=-4,
  content=null
}) {
  const tabW = width * 0.38;
  const tabH = 34;
  return (
    <div style={{
      position:'relative', width, height: height + tabH,
      transform:`rotate(${rotate}deg)`,
      filter:'drop-shadow(0 16px 24px rgba(0,0,0,.3))',
      fontFamily:'var(--font-sans)'
    }}>
      {/* tab */}
      <div style={{
        position:'absolute', top:0, left:20, width:tabW, height:tabH + 8,
        background:tabColor, color:fg,
        padding:'6px 14px', fontSize:12, fontWeight:800,
        letterSpacing:'.14em', textTransform:'uppercase',
        borderTopLeftRadius:6, borderTopRightRadius:6,
        display:'flex', alignItems:'center'
      }}>{tabLabel}</div>
      {/* body */}
      <div style={{
        position:'absolute', top:tabH, left:0, width, height,
        background:bodyColor, borderRadius:'3px 6px 6px 6px',
        boxShadow:'inset 0 2px 0 rgba(255,255,255,.25), inset 0 -3px 0 rgba(0,0,0,.08)',
        overflow:'hidden'
      }}>
        {content}
      </div>
    </div>
  );
}

// --------- 20. Stat snippet (big number + tiny caption, inline) ---------
// Minimal stat used inline on recap slides: 487.2k · contas alcançadas
function StatSnippet({
  value='487.2k', label='contas alcançadas',
  direction='row', // 'row' | 'stack'
  accent='var(--wlb-orange)',
  fg='var(--wlb-white)', bigSize=72, smallSize=16
}) {
  const isStack = direction === 'stack';
  return (
    <div style={{
      display:'inline-flex',
      flexDirection: isStack ? 'column' : 'row',
      alignItems: isStack ? 'flex-start' : 'baseline',
      gap: isStack ? 2 : 14,
      color:fg
    }}>
      <div style={{fontSize:bigSize, fontWeight:900, letterSpacing:'-.03em',
        lineHeight:.95, color:accent}}>{value}</div>
      <div style={{fontSize:smallSize, fontWeight:600,
        textTransform:'uppercase', letterSpacing:'.18em',
        color:'rgba(255,252,248,.75)',
        textWrap:'balance', maxWidth: isStack ? 200 : 'none'}}>{label}</div>
    </div>
  );
}
