/* global React, SectionLabel, Pill, Button, FolderManila, PaperTag, ScribbleEllipse, ChalkUnderline */
const { useState } = React;

function Curriculum() {
  const modules = [
    { n:'01', t:'Posicionamento que vende',          d:'Como escolher um nicho sem travar e sem virar clichê.' },
    { n:'02', t:'Ideias em 10 min (com Claude)',     d:'Método pra nunca mais ficar parado na frente do celular.' },
    { n:'03', t:'Roteiro de reel que segura',        d:'Primeiros 3 segundos, viradas, e o gancho que funciona.' },
    { n:'04', t:'Carrossel que salva',               d:'A anatomia das capas que param o dedo.' },
    { n:'05', t:'Rotina sustentável',                d:'Agenda real, não agenda de Pinterest. Sem surtar rs.' },
    { n:'06', t:'Do seguidor pro cliente',           d:'Como vender sem parecer vendedor. Sem gatilhos baratos.' },
  ];
  return (
    <section id="curriculum" style={{background:'var(--wlb-white)',position:'relative'}}>
      <div style={{maxWidth:1200,margin:'0 auto',padding:'100px 32px'}}>
        <SectionLabel tone="orange">o que você aprende</SectionLabel>
        <h2 style={{fontWeight:900,fontSize:60,lineHeight:1,letterSpacing:'-.025em',margin:'16px 0 48px',textWrap:'balance',maxWidth:900}}>
          6 módulos, direto ao ponto. Do zero ao&nbsp;
          <span style={{fontFamily:'var(--font-script)',color:'var(--wlb-lilac-mid)',fontSize:94,fontWeight:400,display:'inline-block',transform:'rotate(-2deg) translateY(10px)'}}>primeiro</span>
          &nbsp;cliente.
        </h2>

        {/* module cards: paper-note with washi tape on top */}
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:28}}>
          {modules.map((m,i)=>(
            <div key={i} style={{
              position:'relative', background:'#FFFCF8', padding:'34px 30px 30px',
              boxShadow:'0 12px 28px rgba(30,27,46,.1)',
              display:'flex', gap:22, alignItems:'flex-start'
            }}>
              {/* washi tape on top */}
              <div style={{
                position:'absolute', left:30, right:30, top:-10, height:18,
                background:'var(--wlb-orange)',
                backgroundImage:'repeating-linear-gradient(90deg,transparent 0 14px,rgba(255,252,248,.28) 14px 18px)',
                boxShadow:'0 3px 6px rgba(30,27,46,.1)'
              }}/>
              <div style={{
                fontWeight:900,fontSize:54,color:'var(--wlb-orange)',
                letterSpacing:'-.04em',lineHeight:.9,flexShrink:0,width:70
              }}>{m.n}</div>
              <div>
                <div style={{fontWeight:800,fontSize:22,letterSpacing:'-.01em',marginBottom:6,color:'var(--wlb-dark)'}}>{m.t}</div>
                <div style={{fontSize:15,lineHeight:1.5,color:'var(--fg-2)'}}>{m.d}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Bonus() {
  const bonuses = [
    { tab:'BÔNUS 01', color:'#F2B57E', tabColor:'#B86A2A', fg:'var(--wlb-dark)',
      t:'30 ideias pra copiar', d:'Planilha com ganchos testados. Só adapta pro seu nicho.' },
    { tab:'BÔNUS 02', color:'#C8AFE0', tabColor:'#6D4E9C', fg:'var(--wlb-dark)',
      t:'Prompts do Claude', d:'O sistema que uso pra gerar roteiro, carrossel, legenda.' },
    { tab:'BÔNUS 03', color:'#FFFCF8', tabColor:'var(--wlb-dark)', fg:'var(--wlb-dark)',
      t:'Mentoria ao vivo', d:'Toda 5ª às 20h. 3 meses de acesso, grupo fechado.' },
  ];
  return (
    <section style={{background:'var(--wlb-dark)', color:'var(--wlb-white)',position:'relative',overflow:'hidden'}}>
      <div style={{maxWidth:1200,margin:'0 auto',padding:'100px 32px'}}>
        <SectionLabel tone="lilac">bônus · tudo incluso</SectionLabel>
        <h2 style={{fontWeight:900,fontSize:60,lineHeight:1,letterSpacing:'-.025em',margin:'16px 0 64px',textWrap:'balance',maxWidth:900}}>
          E tem mais&nbsp;
          <span style={{fontFamily:'var(--font-script)',color:'var(--wlb-lilac-mid)',fontSize:96,fontWeight:400,display:'inline-block',transform:'rotate(-3deg) translateY(10px)'}}>três</span>
          &nbsp;coisas que ninguém vende separado.
        </h2>

        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr 1fr',gap:24,alignItems:'flex-start'}}>
          {bonuses.map((b,i)=>(
            <FolderManila key={i}
              tabLabel={b.tab}
              width="100%" rotate={i===1?0:(i===0?-2:2)}
              bodyColor={b.color} tabColor={b.tabColor}>
              <div style={{color:b.fg,padding:'4px 0'}}>
                <div style={{fontWeight:800,fontSize:24,letterSpacing:'-.01em',lineHeight:1.1}}>{b.t}</div>
                <div style={{fontSize:14,lineHeight:1.5,opacity:.75,marginTop:10}}>{b.d}</div>
              </div>
            </FolderManila>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQ() {
  const [open, setOpen] = useState(0);
  const items = [
    { q:'Preciso ter um perfil antigo pra começar?', a:'Não. Dá pra começar do zero. O curso é pensado tanto pra quem tá começando quanto pra quem quer destravar.' },
    { q:'Quanto tempo por semana?', a:'Duas horas já são suficientes. Se você puder dar 4, acelera. Não precisa virar a noite.' },
    { q:'E se eu não gostar?', a:'Tem 30 dias de garantia. Pede reembolso sem precisar explicar, eu devolvo o dinheiro na hora.' },
    { q:'Vocês usam muito Claude / IA?', a:'Sim, porque funciona. Não pra virar robô — pra economizar tempo. A voz continua sendo sua.' },
    { q:'É pra qualquer nicho?', a:'Serve pra qualquer nicho com cliente na internet. Já tivemos alunos de odontologia, moda, finanças, food, serviços.' },
  ];
  return (
    <section id="faq" style={{background:'var(--wlb-beige)'}}>
      <div style={{maxWidth: 900, margin:'0 auto', padding:'100px 32px'}}>
        <SectionLabel tone="orange">perguntas</SectionLabel>
        <h2 style={{fontWeight:900,fontSize:60,lineHeight:1,letterSpacing:'-.025em',margin:'16px 0 40px',textWrap:'balance'}}>
          O que todo mundo pergunta antes de entrar.
        </h2>
        <div style={{display:'flex',flexDirection:'column',gap:12}}>
          {items.map((it,i)=>(
            <div key={i} style={{
              background:'var(--wlb-white)',
              boxShadow:'0 6px 16px rgba(30,27,46,.06)',
              border:'1px solid rgba(30,27,46,.06)'
            }}>
              <button onClick={()=>setOpen(open===i?-1:i)} style={{
                width:'100%', display:'flex', justifyContent:'space-between', alignItems:'center',
                padding:'22px 24px', background:'none', border:'none', cursor:'pointer',
                fontFamily:'var(--font-sans)', textAlign:'left'
              }}>
                <span style={{fontWeight:700,fontSize:17,color:'var(--wlb-dark)'}}>{it.q}</span>
                <span style={{fontSize:22,color:'var(--wlb-orange)',fontWeight:900,transform:`rotate(${open===i?45:0}deg)`,transition:'transform .2s'}}>+</span>
              </button>
              {open===i && (
                <div style={{padding:'0 24px 24px',fontSize:16,lineHeight:1.6,color:'var(--fg-2)'}}>{it.a}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FinalCTA({ onCTA }) {
  return (
    <section style={{background:'var(--wlb-dark)',color:'var(--wlb-white)',position:'relative',overflow:'hidden'}}>
      {/* decorative washi tape, top */}
      <div style={{position:'absolute',top:60,left:80,zIndex:2}}>
        <div style={{
          display:'inline-block',background:'var(--wlb-orange)',color:'var(--wlb-white)',
          padding:'10px 26px',fontWeight:700,fontSize:13,letterSpacing:'.24em',
          textTransform:'uppercase',transform:'rotate(-4deg)',
          backgroundImage:'repeating-linear-gradient(90deg,transparent 0 14px,rgba(255,252,248,.28) 14px 18px)',
          boxShadow:'0 8px 14px rgba(0,0,0,.3)'
        }}>última chamada · turma 07</div>
      </div>

      <div style={{maxWidth:900,margin:'0 auto',padding:'140px 32px 120px',textAlign:'center',position:'relative',zIndex:3}}>
        <img src="../../assets/wlb-umbrella.svg" alt="" style={{width:68,height:'auto',marginBottom:32}}/>
        <h2 style={{fontWeight:900,fontSize:82,lineHeight:.95,letterSpacing:'-.03em',margin:'0 0 28px',textWrap:'balance'}}>
          Vem pra&nbsp;
          <span style={{position:'relative',display:'inline-block',whiteSpace:'nowrap'}}>
            <span style={{
              fontFamily:'var(--font-script)',color:'var(--wlb-lilac-mid)',
              fontSize:130,fontWeight:400,display:'inline-block',
              transform:'rotate(-2deg) translateY(14px)'
            }}>dentro</span>
          </span>
          .
        </h2>
        <p style={{fontSize:20,lineHeight:1.5,opacity:.72,maxWidth:560,margin:'0 auto 44px'}}>
          Inscrições abertas até 03 de maio. Depois disso a turma fecha e a próxima é só em setembro.
        </p>

        {/* block-shadow CTA */}
        <button onClick={onCTA} style={{
          fontFamily:'var(--font-sans)',fontWeight:900,fontSize:22,letterSpacing:'-.015em',
          padding:'22px 44px',border:'none',background:'var(--wlb-orange)',color:'var(--wlb-white)',
          cursor:'pointer',boxShadow:'8px 8px 0 var(--wlb-lilac-mid)'
        }}>
          QUERO MINHA VAGA →
        </button>
        <div style={{fontSize:13,marginTop:20,opacity:.55}}>12× R$ 97 · ou R$ 997 à vista · garantia 30 dias</div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{background:'var(--wlb-dark)',color:'var(--wlb-white)',borderTop:'1px solid rgba(255,252,248,.08)'}}>
      <div style={{maxWidth:1200,margin:'0 auto',padding:'40px 32px',display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:20}}>
        <div style={{display:'flex',alignItems:'center',gap:10}}>
          <img src="../../assets/wlb-umbrella.svg" alt="" style={{width:22,height:'auto',opacity:.8}}/>
          <span style={{fontSize:14,opacity:.6}}>© 2026 We Love Business · Julia Vargas</span>
        </div>
        <div style={{display:'flex',gap:20,fontSize:13,opacity:.6}}>
          <a href="#" style={{color:'inherit',textDecoration:'none'}}>Instagram</a>
          <a href="#" style={{color:'inherit',textDecoration:'none'}}>Termos</a>
          <a href="#" style={{color:'inherit',textDecoration:'none'}}>Contato</a>
        </div>
      </div>
    </footer>
  );
}

Object.assign(window, { Curriculum, Bonus, FAQ, FinalCTA, Footer });
