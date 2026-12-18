(function(global){
  'use strict';
  const app=global.Cosmos;if(!app)return;
  app.language='pt';
  const originalGoGalaxy=global.goGalaxy;
  global.goGalaxy=function(id){originalGoGalaxy(id);global.showGalaxyInfo(app.GALAXIES[id]);};
  global.selectMoon=function(moonId,parentBodyId,moon){
    const parent=app.BODIES[parentBodyId];if(!parent||!moon)return;
    app.state.bodyId=parentBodyId;app.state.moonId=moonId;
    const details={name:moon.name,type:'Lua natural de '+parent.name,description:'Lua natural que orbita '+parent.name+'. Este modelo apresenta uma representação visual simplificada.',stats:{'Corpo principal':parent.name,'Raio visual':moon.radius,'Distância orbital visual':moon.distance},facts:['A órbita e o tamanho são representações didáticas, não uma escala astronômica real.'],sources:moon.sources||[]};
    global.showInfo(details);global.renderNav();global.renderBreadcrumb();
    const target=app.engine.pickables.find(mesh=>mesh.userData.moonId===moonId);
    if(target)app.cameraManager.focus(target,5);
  };
  app.selectMoon=global.selectMoon;
  app.openObjectSource=function(body){
    const source=(body.sources||[])[0];if(source&&source.url)global.open(source.url,'_blank','noopener');
  };
  const langButton=document.getElementById('languagebtn');
  langButton.addEventListener('click',()=>{
    app.language=app.language==='pt'?'en':'pt';
    const en=app.language==='en';document.documentElement.lang=en?'en':'pt-BR';
    langButton.textContent=en?'PT':'EN';
    document.getElementById('quizbtn').textContent=en?'🎯 Cosmic Challenge':'🎯 Desafio Cósmico';
    document.getElementById('tourbtn').textContent=en?'🧭 Guided tour':'🧭 Tour guiado';
    document.getElementById('comparebtn').textContent=en?'📏 Compare sizes':'📏 Comparar tamanhos';
    document.getElementById('timelinebtn').textContent=en?'🕰️ Universe timeline':'🕰️ Linha do tempo';
    document.getElementById('sidebar-title').textContent=en?'Explore':'Explorar';
  });
  // Adiciona marcadores navegáveis para todos os sistemas da galáxia selecionada.
  const originalBuildGalaxy=app.engine.buildGalaxy.bind(app.engine);
  app.engine.buildGalaxy=function(galaxy){
    originalBuildGalaxy(galaxy);
    const existing=new Set(this.pickables.map(o=>o.userData.systemId).filter(Boolean));
    (galaxy.systems||[]).forEach((systemId,index)=>{
      if(existing.has(systemId)||!app.SYSTEMS[systemId])return;
      const marker=new THREE.Mesh(new THREE.SphereGeometry(5,16,16),new THREE.MeshBasicMaterial({color:0x8be9fd}));
      marker.position.set(110+index*38,8+(index%3)*12,70-index*24);
      marker.userData={kind:'system',systemId};
      this.content.add(marker);this.pickables.push(marker);
      const label=global.makeLabel(app.SYSTEMS[systemId].name,'#8be9fd',.55);
      label.position.copy(marker.position).add(new THREE.Vector3(0,22,0));this.content.add(label);
    });
  };
  // Aumenta a área de toque dos marcadores sem alterar os objetos visuais.
  app.engine._resize();
  global.addEventListener('orientationchange',()=>setTimeout(()=>app.engine._resize(),120));
  global.Cosmos=Object.assign(app,{goGalaxy:global.goGalaxy,selectMoon:global.selectMoon});
  // O catálogo é carregado depois do motor legado; redesenha a navegação com todos os registros.
  if (typeof app.goHome === 'function') app.goHome();
})(window);
