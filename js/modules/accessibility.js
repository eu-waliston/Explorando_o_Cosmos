(function(global){
  'use strict';
  const app=global.Cosmos;if(!app)return;
  function speak(text){
    if(!('speechSynthesis' in global))return false;
    global.speechSynthesis.cancel();
    const utterance=new SpeechSynthesisUtterance(text);
    utterance.lang=app.language==='en'?'en-US':'pt-BR';
    utterance.rate=.95;global.speechSynthesis.speak(utterance);return true;
  }
  function enhanceNavigation(){
    document.querySelectorAll('#nav-tree .nav-item').forEach(item=>{
      if(item.tagName!=='BUTTON'){
        item.setAttribute('role','button');item.setAttribute('tabindex','0');
      }
      if(!item.dataset.keyboardReady){
        item.dataset.keyboardReady='true';
        item.addEventListener('keydown',event=>{
          if(event.key==='Enter'||event.key===' '){event.preventDefault();item.click();}
        });
      }
    });
  }
  const observer=new MutationObserver(enhanceNavigation);
  const nav=document.getElementById('nav-tree');if(nav)observer.observe(nav,{childList:true,subtree:true});
  enhanceNavigation();
  document.getElementById('scene').addEventListener('keydown',event=>{
    const step=.08;
    if(event.key==='ArrowLeft')app.engine.controls.rotateLeft(step);
    else if(event.key==='ArrowRight')app.engine.controls.rotateLeft(-step);
    else if(event.key==='ArrowUp')app.engine.controls.rotateUp(step);
    else if(event.key==='ArrowDown')app.engine.controls.rotateUp(-step);
    else if(event.key==='+'||event.key==='=')app.engine.controls.dollyIn(1.15);
    else if(event.key==='-')app.engine.controls.dollyOut(1.15);
    else return;
    event.preventDefault();app.engine.controls.update();
  });
  app.accessibility={speak,stop(){if(global.speechSynthesis)global.speechSynthesis.cancel();}};
  const originalShowInfo=global.showInfo;
  global.showInfo=function(body){
    originalShowInfo(body);
    const panel=document.getElementById('infopanel');
    panel.setAttribute('aria-label','Informações sobre '+body.name);
    let button=document.getElementById('speak-info');
    if(!button){
      button=document.createElement('button');button.id='speak-info';button.type='button';button.className='btn-primary';
      button.textContent='🔊 Ouvir descrição';
      document.getElementById('info-content').appendChild(button);
    }
    button.onclick=()=>speak([body.name,body.type,body.description,...Object.entries(body.stats||{}).map(([key,value])=>key+': '+value),...(body.facts||[])].join('. '));
  };
  document.getElementById('info-close').addEventListener('click',()=>app.accessibility.stop());
})(window);
