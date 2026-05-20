/* global React */
// ============================================================
// Títulos · WLB headline treatments
// Collection of typography treatments for carousel headlines.
// Each is a standalone composition (no photo background — show
// them on a neutral dark card so treatments read clearly).
// All Chalkiez: ORANGE. Blocks vary (orange / lilac / beige / white).
// ============================================================

// --------- H01 · Confession ---------
function H01_Confession() {
  return (
    <div style={{color:'var(--wlb-white)',lineHeight:.92,letterSpacing:'-.03em'}}>
      <div style={{fontWeight:800,fontSize:66}}>Eu não</div>
      <div style={{display:'flex',alignItems:'center',gap:16,marginTop:2}}>
        <span style={{
          fontFamily:'var(--font-script)',color:'var(--wlb-orange)',
          fontWeight:400,fontSize:170,lineHeight:.85,display:'inline-block',
          transform:'translateY(8px)'
        }}>comemorei</span>
        <span style={{fontWeight:700,fontSize:48}}>meus</span>
      </div>
      <div style={{marginTop:-4,position:'relative',display:'inline-block'}}>
        <span style={{
          fontFamily:'var(--font-script)',color:'var(--wlb-orange)',
          fontWeight:400,fontSize:210,lineHeight:.9,display:'inline-block',
          transform:'rotate(-3deg)'
        }}>100mil</span>
      </div>
      <div style={{fontWeight:800,fontSize:54,marginTop:-4}}>seguidores</div>
    </div>
  );
}

// --------- H02 · Contrarian claim ---------
function H02_Contrarian() {
  return (
    <div style={{color:'var(--wlb-white)',lineHeight:.95,letterSpacing:'-.02em',position:'relative'}}>
      <div style={{fontWeight:800,fontSize:60}}>Coisas que são</div>
      <div style={{marginTop:4}}>
        <span style={{
          fontFamily:'var(--font-script)',color:'var(--wlb-orange)',
          fontWeight:400,fontSize:220,lineHeight:.85,display:'inline-block',
          transform:'rotate(-2deg)'
        }}>normais</span>
      </div>
      <div style={{fontWeight:800,fontSize:52,marginTop:-4}}>na criação</div>
      <div style={{fontWeight:800,fontSize:52,marginLeft:80}}>de conteúdo</div>
      {/* counterclaim block — 3-line pink/orange stack */}
      <div style={{position:'absolute',right:-20,bottom:-20,textAlign:'center'}}>
        {['mas o digital','faz parecer','não ser.'].map((l,i)=>(
          <div key={i} style={{
            display:'inline-block',
            background:'var(--wlb-orange)',color:'var(--wlb-white)',
            padding:'0 14px',fontWeight:700,fontSize:34,lineHeight:1.3,
            marginTop:3
          }}>{l}</div>
        )).map((el,i)=> <div key={i}>{el}</div>)}
      </div>
    </div>
  );
}

// --------- H03 · Question ---------
function H03_Question() {
  return (
    <div style={{color:'var(--wlb-white)',lineHeight:.92,letterSpacing:'-.02em'}}>
      <div style={{fontWeight:800,fontSize:68}}>Por que</div>
      <div style={{marginTop:4}}>
        <span style={{
          fontFamily:'var(--font-script)',color:'var(--wlb-orange)',
          fontWeight:400,fontSize:180,lineHeight:.85,
          transform:'rotate(-2deg)',display:'inline-block'
        }}>ninguém</span>
      </div>
      <div style={{fontWeight:800,fontSize:56,marginTop:2}}>
        <span style={{background:'var(--wlb-beige)',color:'var(--wlb-dark)',padding:'0 12px'}}>te fala</span> isso sobre
      </div>
      <div style={{fontWeight:900,fontSize:74,marginTop:8}}>
        criação de conteúdo<span style={{color:'var(--wlb-orange)'}}>?</span>
      </div>
    </div>
  );
}

// --------- H04 · Number list ---------
function H04_NumberList() {
  return (
    <div style={{color:'var(--wlb-white)',lineHeight:.9,letterSpacing:'-.04em'}}>
      <div style={{fontWeight:900,fontSize:170,display:'flex',alignItems:'baseline',gap:18}}>
        <span>30</span>
        <span style={{fontSize:120,fontWeight:800}}>ideias</span>
      </div>
      <div style={{marginTop:-12}}>
        <span style={{
          fontFamily:'var(--font-script)',color:'var(--wlb-orange)',
          fontWeight:400,fontSize:200,lineHeight:.85,display:'inline-block',
          transform:'rotate(-2deg)'
        }}>virais</span>
      </div>
      <div style={{fontWeight:800,fontSize:50,marginTop:10}}>
        pra crescer seu perfil<br/>
        em <u style={{textDecorationColor:'var(--wlb-orange)',textDecorationThickness:5,textUnderlineOffset:6}}>janeiro.</u>
      </div>
    </div>
  );
}

// --------- H05 · Instruction (how-to) ---------
function H05_Instruction() {
  return (
    <div style={{color:'var(--wlb-white)',lineHeight:1.0,letterSpacing:'-.02em'}}>
      <div style={{fontWeight:800,fontSize:68}}>Como eu</div>
      <div style={{fontWeight:800,fontSize:68}}>organizo meu</div>
      <div style={{marginTop:6}}>
        <span style={{
          fontFamily:'var(--font-script)',color:'var(--wlb-orange)',
          fontWeight:400,fontSize:140,lineHeight:.9,display:'inline-block',
          transform:'rotate(-2deg)'
        }}>google agenda</span>
      </div>
      <div style={{fontWeight:500,fontSize:38,marginTop:18}}>
        pra gerenciar <span style={{background:'var(--wlb-orange)',color:'var(--wlb-white)',padding:'0 10px',fontWeight:800}}>duas empresas</span>
      </div>
    </div>
  );
}

// --------- H06 · Scripted keyword (Lufga big + Chalkiez stacked) ---------
function H06_StackedKeywords() {
  return (
    <div style={{color:'var(--wlb-white)',lineHeight:.9,letterSpacing:'-.03em'}}>
      <div style={{fontWeight:900,fontSize:170}}>ideias</div>
      <div style={{display:'inline-block',
        background:'var(--wlb-orange)',color:'var(--wlb-white)',
        padding:'0 20px',border:'4px solid var(--wlb-dark)',
        marginTop:10}}>
        <span style={{fontWeight:900,fontSize:130,letterSpacing:'-.02em'}}>criativas</span>
      </div>
      <div style={{display:'flex',alignItems:'flex-end',gap:20,marginTop:18}}>
        <div style={{
          background:'var(--wlb-white)',color:'var(--wlb-dark)',
          padding:'4px 12px',transform:'rotate(-3deg)',fontWeight:700,fontSize:26,
          boxShadow:'0 4px 12px rgba(0,0,0,.3)'
        }}>que eu tive<br/>enquanto...</div>
        <span style={{
          fontFamily:'var(--font-script)',color:'var(--wlb-orange)',
          fontWeight:400,fontSize:130,lineHeight:.85
        }}>corria</span>
      </div>
    </div>
  );
}

// --------- H07 · Circled (scribble around big word) ---------
function H07_Circled() {
  return (
    <div style={{color:'var(--wlb-white)',lineHeight:.92,letterSpacing:'-.03em'}}>
      <div style={{fontWeight:800,fontSize:62}}>Suas metas são</div>
      <div style={{position:'relative',display:'inline-block',marginTop:2}}>
        <span style={{fontWeight:900,fontSize:200,lineHeight:.85,letterSpacing:'-.03em',position:'relative',zIndex:2}}>grandes</span>
        <svg width={620} height={240} viewBox="0 0 620 240"
          style={{position:'absolute',inset:0,left:-40,top:-30,pointerEvents:'none',overflow:'visible',zIndex:1}} fill="none">
          <path d="M 40,140 C 20,60 220,20 380,30 C 560,45 615,110 590,160 C 565,210 380,235 220,225 C 90,215 45,190 40,140 Z"
            stroke="var(--wlb-orange)" strokeWidth="7" strokeLinecap="round" opacity="0.9"/>
          <path d="M 45,150 C 25,65 225,28 385,36 C 565,50 620,120 595,168"
            stroke="var(--wlb-orange)" strokeWidth="5" strokeLinecap="round" opacity="0.5"/>
        </svg>
      </div>
      <div style={{marginTop:-10,marginLeft:380}}>
        <span style={{
          background:'var(--wlb-orange)',color:'var(--wlb-white)',
          padding:'6px 18px',fontWeight:700,fontSize:42,
          transform:'rotate(-3deg)',display:'inline-block',
          boxShadow:'0 4px 14px rgba(0,0,0,.25)'
        }}>demais</span>
      </div>
    </div>
  );
}

// --------- H08 · Washi-tape accent inline ---------
function H08_WashiInline() {
  return (
    <div style={{color:'var(--wlb-white)',lineHeight:1.0,letterSpacing:'-.02em'}}>
      <div style={{fontWeight:800,fontSize:60}}>
        A única coisa que eu<br/>
        <span style={{display:'inline-block',background:'var(--wlb-orange)',color:'var(--wlb-white)',
          padding:'4px 16px',transform:'rotate(-2deg)',marginTop:6}}>realmente</span>
        <span> faço</span>
      </div>
      <div style={{fontWeight:800,fontSize:60,marginTop:6}}>todo dia pra crescer</div>
      <div style={{marginTop:4}}>
        <span style={{
          fontFamily:'var(--font-script)',color:'var(--wlb-orange)',
          fontWeight:400,fontSize:150,lineHeight:.9,display:'inline-block'
        }}>no digital.</span>
      </div>
    </div>
  );
}

// --------- H09 · Time recap ---------
function H09_TimeRecap() {
  return (
    <div style={{color:'var(--wlb-white)',textAlign:'center',lineHeight:1.0,letterSpacing:'-.02em'}}>
      <div style={{fontSize:16,letterSpacing:'.5em',opacity:.6,fontWeight:600,marginBottom:24}}>· RECAP 2025 ·</div>
      <div style={{fontWeight:700,fontSize:56}}>Coisas que</div>
      <div style={{fontWeight:800,fontSize:72,marginTop:4}}>aprendi</div>
      <div style={{fontSize:44,fontWeight:500,opacity:.85,marginTop:12}}>em</div>
      <div style={{marginTop:0}}>
        <span style={{
          fontFamily:'var(--font-script)',color:'var(--wlb-orange)',
          fontWeight:400,fontSize:250,lineHeight:.85,display:'inline-block',
          transform:'rotate(-3deg)'
        }}>janeiro</span>
      </div>
    </div>
  );
}

// --------- H10 · Listing with chalk swash ---------
function H10_WithChalkSwash() {
  return (
    <div style={{color:'var(--wlb-white)',lineHeight:1.0,letterSpacing:'-.02em'}}>
      <div style={{display:'inline-block',background:'var(--wlb-orange)',color:'var(--wlb-white)',
        padding:'4px 18px',fontWeight:800,fontSize:48,transform:'rotate(-1deg)'}}>
        E por isso
      </div>
      <div style={{marginTop:10}}>
        <div style={{display:'inline-block',background:'var(--wlb-orange)',color:'var(--wlb-white)',
          padding:'4px 18px',fontWeight:800,fontSize:48,transform:'rotate(1deg)'}}>
          você
        </div>
      </div>
      <div style={{marginTop:10,position:'relative',display:'inline-block'}}>
        <span style={{
          fontFamily:'var(--font-script)',color:'var(--wlb-white)',
          fontWeight:400,fontSize:160,lineHeight:.9,display:'inline-block'
        }}>desanima.</span>
        <svg width={260} height={80} viewBox="0 0 260 80"
          style={{position:'absolute',left:60,bottom:-50,transform:'rotate(-2deg)',overflow:'visible',pointerEvents:'none'}} fill="none">
          <defs>
            <filter id="h10-chalk">
              <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4"/>
              <feDisplacementMap in="SourceGraphic" scale="3"/>
            </filter>
          </defs>
          <path d="M 15,40 C 60,15 85,65 130,35 C 170,10 200,60 245,30"
            stroke="var(--wlb-orange)" strokeWidth="10" strokeLinecap="round"
            style={{filter:'url(#h10-chalk)'}}/>
        </svg>
      </div>
    </div>
  );
}

// --------- H11 · Lufga giant statement (one bold sentence, fill card) ---------
function H11_LufgaGiantStatement({
  line1='a gente', line2='virou empresa',
  line3='antes de', line4='virar gente.',
  accentWord='empresa', accent='var(--wlb-orange)',
  signoff='— julia, 5 da manhã.',
  fontSize=64
}) {
  const render = (txt) => {
    if (!accentWord || !txt.includes(accentWord)) return txt;
    const [before, ...rest] = txt.split(accentWord);
    return (
      <React.Fragment>
        {before}
        <span style={{color:accent}}>{accentWord}</span>
        {rest.join(accentWord)}
      </React.Fragment>
    );
  };
  return (
    <div style={{color:'var(--wlb-white)',lineHeight:.88,letterSpacing:'-.035em',fontWeight:900,fontSize, textWrap:'balance'}}>
      <div>{render(line1)}</div>
      <div>{render(line2)}</div>
      <div>{render(line3)}</div>
      <div>{render(line4)}</div>
      <div style={{marginTop:20, fontSize: Math.max(14, fontSize*0.22), fontWeight:500, letterSpacing:'.01em',
        color:'rgba(255,252,248,.55)', fontStyle:'italic'}}>
        {signoff}
      </div>
    </div>
  );
}

Object.assign(window, {
  H01_Confession, H02_Contrarian, H03_Question, H04_NumberList,
  H05_Instruction, H06_StackedKeywords, H07_Circled, H08_WashiInline,
  H09_TimeRecap, H10_WithChalkSwash, H11_LufgaGiantStatement
});
