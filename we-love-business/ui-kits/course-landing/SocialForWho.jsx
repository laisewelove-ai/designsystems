/* global React, SectionLabel, Pill, Polaroid, StatBig, PaperTag, ScribbleEllipse */

function SocialBar() {
  const photos = [
    '../../assets/photos/laise-01.jpg','../../assets/photos/laise-02.jpg',
    '../../assets/photos/laise-03.jpg','../../assets/photos/laise-04.jpg',
    '../../assets/photos/laise-05.jpg'
  ];
  return (
    <section style={{background:'var(--wlb-white)', borderTop:'1px solid rgba(30,27,46,.06)', borderBottom:'1px solid rgba(30,27,46,.06)'}}>
      <div style={{
        maxWidth:1200, margin:'0 auto', padding:'36px 32px',
        display:'flex', alignItems:'center', gap:40, flexWrap:'wrap', justifyContent:'space-between'
      }}>
        <div style={{display:'flex',alignItems:'center',gap:16}}>
          <div style={{display:'flex'}}>
            {photos.map((p,i)=>(
              <div key={i} style={{
                width:48, height:48,
                background:`url(${p}) center/cover`, border:'3px solid var(--wlb-white)',
                marginLeft: i===0?0:-12, boxShadow:'0 4px 8px rgba(30,27,46,.12)'
              }}/>
            ))}
          </div>
          <div>
            <div style={{fontWeight:800,fontSize:16,letterSpacing:'-.005em'}}>+4.800 alunos</div>
            <div style={{fontSize:12,color:'var(--fg-3)',marginTop:2}}>Turmas 01 – 06</div>
          </div>
        </div>

        <div style={{position:'relative',display:'inline-block',padding:'6px 18px'}}>
          <ScribbleEllipse color="var(--wlb-orange)" stroke={3}/>
          <div style={{fontWeight:900,fontSize:38,color:'var(--wlb-dark)',lineHeight:1,letterSpacing:'-.02em'}}>4,9★</div>
        </div>
        <StatBig value="12" label="módulos + bônus"/>
        <StatBig value="30" label="dias de garantia" accent="var(--wlb-lilac-mid)"/>
      </div>
    </section>
  );
}

function ForWho() {
  const yes = [
    'Criadora ou criador no começo — já tem perfil, mas não sabe o que postar.',
    'Empreendedora que quer virar referência sem contratar agência.',
    'Quem já tenta há um tempo, mas não consegue sair do 500 curtidas.',
    'Quem quer usar Claude / IA pra acelerar, não pra virar robô.'
  ];
  const no = [
    'Quem quer ficar famoso em uma semana. Não existe.',
    'Quem odeia aparecer e não quer mudar isso.',
    'Quem acha que conteúdo é só trend + dancinha.',
  ];
  return (
    <section id="pra-quem" style={{background:'var(--wlb-beige)',position:'relative',overflow:'hidden'}}>
      <div style={{maxWidth: 1200, margin:'0 auto', padding:'100px 32px'}}>
        <SectionLabel tone="orange">pra quem é · e pra quem não é</SectionLabel>
        <h2 style={{fontWeight:900,fontSize:60,lineHeight:1,letterSpacing:'-.025em',margin:'16px 0 48px',textWrap:'balance',maxWidth:820}}>
          Eu prefiro ser honesta — esse curso não é pra <i>todo mundo</i>.
        </h2>
        <div style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:32}}>

          {/* YES: paper-note with washi tape on top */}
          <div style={{position:'relative',background:'#FFFCF8',padding:'44px 38px 40px',boxShadow:'0 20px 40px rgba(30,27,46,.14)'}}>
            <div style={{position:'absolute',left:40,right:40,top:-12,height:22,
              background:'var(--wlb-orange)',
              backgroundImage:'repeating-linear-gradient(90deg,transparent 0 14px,rgba(255,252,248,.28) 14px 18px)'}}/>
            <div style={{fontSize:12,fontWeight:800,letterSpacing:'.24em',textTransform:'uppercase',color:'var(--wlb-orange)'}}>pra você se</div>
            <ul style={{listStyle:'none',padding:0,margin:'22px 0 0',display:'flex',flexDirection:'column',gap:14}}>
              {yes.map((t,i)=>(
                <li key={i} style={{display:'flex',gap:14,fontSize:17,lineHeight:1.45,color:'var(--fg-1)'}}>
                  <span style={{color:'var(--wlb-orange)',fontWeight:900,fontSize:22,flexShrink:0,lineHeight:1.2}}>✓</span>
                  {t}
                </li>
              ))}
            </ul>
          </div>

          {/* NO: dark folder-style with lilac tab */}
          <div style={{position:'relative'}}>
            <div style={{display:'inline-block',background:'var(--wlb-lilac-mid)',color:'var(--wlb-white)',
              padding:'8px 26px 8px 16px', fontSize:12, fontWeight:800, letterSpacing:'.24em',
              textTransform:'uppercase', clipPath:'polygon(0 0, calc(100% - 16px) 0, 100% 100%, 0 100%)'}}>
              não é pra você se
            </div>
            <div style={{background:'var(--wlb-dark)',color:'var(--wlb-white)',padding:'38px 38px 40px',
              boxShadow:'0 20px 40px rgba(30,27,46,.2)'}}>
              <ul style={{listStyle:'none',padding:0,margin:0,display:'flex',flexDirection:'column',gap:14}}>
                {no.map((t,i)=>(
                  <li key={i} style={{display:'flex',gap:14,fontSize:17,lineHeight:1.45,opacity:.92}}>
                    <span style={{color:'var(--wlb-lilac-mid)',fontWeight:900,fontSize:22,flexShrink:0,lineHeight:1.2}}>✗</span>
                    {t}
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

Object.assign(window, { SocialBar, ForWho });
