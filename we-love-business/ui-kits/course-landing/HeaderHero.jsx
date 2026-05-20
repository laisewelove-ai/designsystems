/* global React, Button, SectionLabel, Polaroid, PaperTag, WashiTape, ScribbleEllipse, ChalkUnderline */

function Header({ onCTA }) {
  return (
    <header style={{
      position:'sticky', top:0, zIndex:40,
      background:'rgba(245,239,232,.88)', backdropFilter:'blur(10px)',
      borderBottom:'1px solid rgba(30,27,46,.06)'
    }}>
      <div style={{
        maxWidth:1200, margin:'0 auto', padding:'18px 32px',
        display:'flex', alignItems:'center', justifyContent:'space-between'
      }}>
        <a href="#" style={{display:'flex',alignItems:'center',gap:10,textDecoration:'none'}}>
          <img src="../../assets/wlb-umbrella.svg" alt="" style={{width:28,height:'auto'}}/>
          <span style={{fontWeight:500, fontSize:18, color:'var(--wlb-dark)'}}>
            we love <b style={{color:'var(--wlb-orange)',fontWeight:700}}>business</b>
          </span>
        </a>
        <nav style={{display:'flex',alignItems:'center',gap:28,fontSize:14}}>
          <a href="#curriculum" style={{color:'var(--fg-2)',textDecoration:'none',fontWeight:500}}>o curso</a>
          <a href="#pra-quem" style={{color:'var(--fg-2)',textDecoration:'none',fontWeight:500}}>pra quem é</a>
          <a href="#faq" style={{color:'var(--fg-2)',textDecoration:'none',fontWeight:500}}>perguntas</a>
          <Button size="sm" onClick={onCTA}>Quero entrar →</Button>
        </nav>
      </div>
    </header>
  );
}

function Hero({ onCTA }) {
  return (
    <section style={{maxWidth: 1200, margin:'0 auto', padding:'80px 32px 60px', position:'relative'}}>
      {/* decorative washi tape, top-left, corner of section */}
      <div style={{position:'absolute',top:48,left:32,zIndex:2}}>
        <WashiTape text="inscrições abertas · turma 07" width={340} rotate={-3}/>
      </div>

      <div style={{display:'grid', gridTemplateColumns:'1.2fr 1fr', gap:56, alignItems:'center', marginTop:60}}>
        <div style={{position:'relative'}}>
          <h1 style={{
            fontWeight:900, fontSize:88, lineHeight:.92, letterSpacing:'-.03em',
            margin:'0 0 28px', color:'var(--wlb-dark)', textWrap:'balance'
          }}>
            Aprende a criar conteúdo que&nbsp;
            <span style={{position:'relative',display:'inline-block',whiteSpace:'nowrap'}}>
              <span style={{
                fontFamily:'var(--font-script)', color:'var(--wlb-lilac-mid)',
                fontWeight:400, fontSize:140, display:'inline-block',
                transform:'rotate(-2deg) translateY(14px)'
              }}>vende</span>
            </span>
            &nbsp;— sem surtar.
          </h1>
          <p style={{fontSize:19, lineHeight:1.55, color:'var(--fg-2)', maxWidth:540}}>
            Um curso pra quem cansou de postar no escuro. Método, ferramentas com Claude, e a receita que eu uso pra passar de 100 mil seguidores sem pirar.
          </p>
          <div style={{display:'flex',gap:14,marginTop:32,alignItems:'center',flexWrap:'wrap'}}>
            <div style={{position:'relative',display:'inline-block'}}>
              <Button size="lg" onClick={onCTA}
                style={{background:'var(--wlb-orange)',color:'var(--wlb-white)',borderRadius:0,
                  boxShadow:'8px 8px 0 var(--wlb-dark)'}}>
                Quero participar →
              </Button>
            </div>
            <span style={{fontSize:13,color:'var(--fg-3)'}}>12× de R$ 97 · acesso vitalício</span>
          </div>
        </div>

        {/* Right: polaroid collage */}
        <div style={{position:'relative', height:520}}>
          <Polaroid src="../../assets/photos/laise-01.jpg" caption="turma 07"
            rotate={4} width={280} style={{position:'absolute',top:40,right:20,zIndex:3}}/>
          <Polaroid src="../../assets/photos/laise-03.jpg" caption="julia"
            rotate={-6} width={200} style={{position:'absolute',top:240,left:0,zIndex:4}}/>

          {/* orange paper tag bottom-right */}
          <div style={{position:'absolute',bottom:40,right:-20,zIndex:5}}>
            <PaperTag text="+100mil alunos na bio" bg="var(--wlb-orange)" fg="var(--wlb-white)"
              rotate={5} size="lg"/>
          </div>

          {/* Chalkiez 'novo' top */}
          <div style={{position:'absolute',top:-10,left:60,zIndex:5,
            fontFamily:'var(--font-script)', color:'var(--wlb-lilac-mid)',
            fontSize:80, transform:'rotate(-10deg)', lineHeight:.9}}>
            novo!
          </div>
        </div>
      </div>
    </section>
  );
}

Object.assign(window, { Header, Hero });
