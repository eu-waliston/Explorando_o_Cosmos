(function(global){
  'use strict';
  const app=global.Cosmos;if(!app)return;
  const $=id=>document.getElementById(id);
  const createPanel=(title,body)=>{
    let panel=$('education-panel');
    if(!panel){panel=document.createElement('section');panel.id='education-panel';panel.className='education-panel';panel.setAttribute('role','dialog');panel.setAttribute('aria-modal','true');panel.setAttribute('aria-labelledby','education-title');document.getElementById('app').appendChild(panel);}
    panel.innerHTML='<button type="button" class="panel-close" aria-label="Fechar">✕</button><h3 id="education-title">'+title+'</h3>'+body;
    panel.querySelector('.panel-close').onclick=()=>panel.remove();
    panel.querySelector('.panel-close').focus();
    return panel;
  };
  const tour=[
    ['sol','Comece pelo Sol','A estrela central do Sistema Solar fornece luz e energia aos planetas.'],
    ['terra','Nosso planeta','A Terra reúne água líquida na superfície e condições conhecidas para a vida.'],
    ['jupiter','O gigante gasoso','Júpiter é o maior planeta do Sistema Solar e possui um sistema extenso de luas.'],
    ['saturno','O mundo dos anéis','Os anéis de Saturno são formados principalmente por partículas de gelo e rocha.'],
    ['netuno','A fronteira planetária','Netuno é o planeta mais distante do Sol entre os oito planetas.']
  ];
  let tourIndex=0;
  function showTour(){
    if(app.state.view!=='system')app.goSystem('solar');
    tourIndex=0;
    const render=()=>{
      const [id,title,desc]=tour[tourIndex];
      app.selectBody(id);
      if(app.progress)app.progress.recordVisit(id);
      createPanel('Tour guiado · '+(tourIndex+1)+'/'+tour.length,'<p><strong>'+title+'</strong></p><p>'+desc+'</p><button id="tour-prev" '+(tourIndex===0?'disabled':'')+'>Anterior</button><button id="tour-next">'+(tourIndex===tour.length-1?'Concluir':'Próximo')+'</button><button id="tour-speak">🔊 Narrar etapa</button>');
      $('tour-prev').onclick=()=>{tourIndex=Math.max(0,tourIndex-1);render();};
      $('tour-next').onclick=()=>{if(tourIndex===tour.length-1){if(app.progress)app.progress.recordTour();$('education-panel').remove();return;}tourIndex++;render();};
      $('tour-speak').onclick=()=>app.accessibility.speak(title+'. '+desc);
    };render();
  }
  function showCompare(){
    const bodies=Object.values(app.BODIES).filter(b=>b.radius&&b.type&&!b.type.includes('Buraco Negro')&&!b.type.includes('Nebulosa'));
    const options=bodies.map(b=>'<option value="'+b.id+'">'+b.name+'</option>').join('');
    createPanel('Comparador de tamanhos','<p>Compare os raios visuais relativos dos modelos. As escalas da cena são didáticas e não representam proporções astronômicas reais.</p><div class="compare-grid"><label>Objeto A<select id="compare-a">'+options+'</select></label><label>Objeto B<select id="compare-b">'+options+'</select></label></div><div id="compare-result" aria-live="polite"></div>');
    $('compare-a').value='terra';$('compare-b').value='jupiter';
    const update=()=>{
      const a=app.BODIES[$('compare-a').value],b=app.BODIES[$('compare-b').value],max=Math.max(a.radius,b.radius);
      $('compare-result').innerHTML='<div class="compare-grid"><div><strong>'+a.name+'</strong><div class="compare-bar" style="width:'+Math.max(4,a.radius/max*100)+'%"></div><p>Raio visual: '+a.radius+'</p></div><div><strong>'+b.name+'</strong><div class="compare-bar" style="width:'+Math.max(4,b.radius/max*100)+'%"></div><p>Raio visual: '+b.radius+'</p></div></div><p>Razão entre os raios visuais: '+(Math.max(a.radius,b.radius)/Math.min(a.radius,b.radius)).toFixed(2)+'×</p>';
    };
    $('compare-a').onchange=update;$('compare-b').onchange=update;update();
  }
  function showTimeline(){
    createPanel('Linha do tempo do universo','<p>Uma visão simplificada de marcos cosmológicos. As datas são aproximadas e apresentadas para fins educacionais.</p><ol class="timeline-list"><li><strong>13,8 bilhões de anos atrás</strong><br>Universo primordial e expansão cósmica.</li><li><strong>~13,6 bilhões de anos atrás</strong><br>Formação das primeiras gerações de estrelas e galáxias.</li><li><strong>~4,6 bilhões de anos atrás</strong><br>Formação do Sol e do Sistema Solar.</li><li><strong>~4,54 bilhões de anos atrás</strong><br>Formação da Terra.</li><li><strong>~3,5 bilhões de anos atrás</strong><br>Evidências antigas de vida na Terra.</li><li><strong>Atualidade</strong><br>Observatórios espaciais investigam planetas, galáxias e a evolução do cosmos.</li></ol>');
  }
  $('tourbtn').addEventListener('click',showTour);
  $('comparebtn').addEventListener('click',showCompare);
  $('timelinebtn').addEventListener('click',showTimeline);
  const extra=[
    {q:'Qual galáxia abriga o Sistema Solar?',options:['Andrômeda','Via Láctea','Triangulum','NGC 185'],answer:1,explain:'O Sistema Solar está na Via Láctea.'},
    {q:'O que é Sagitário A*?',options:['Uma nebulosa','Um planeta anão','Um buraco negro supermassivo','Uma galáxia'],answer:2,explain:'Sagitário A* é a fonte compacta associada ao buraco negro supermassivo no centro da Via Láctea.'},
    {q:'Quantos planetas são conhecidos no sistema TRAPPIST-1?',options:['3','5','7','9'],answer:2,explain:'Sete planetas de tamanho terrestre foram identificados no sistema.'}
  ];
  app.QUIZ.push(...extra);
  app.education={showTour,showCompare,showTimeline};
})(window);
