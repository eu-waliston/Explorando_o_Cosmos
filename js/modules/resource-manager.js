(function(global){
  'use strict';
  const app=global.Cosmos;if(!app||!app.engine)return;
  const engine=app.engine;
  const original=engine.clearContent.bind(engine);
  engine.clearContent=function(){
    original();
    this.pickables.length=0;
    this.updaters.length=0;
  };
  let disposed=false;
  app.resourceManager={
    dispose(){
      if(disposed)return;disposed=true;
      engine.clearContent();
      engine.scene.traverse(object=>{
        if(object.geometry)object.geometry.dispose();
        if(object.material){
          const materials=Array.isArray(object.material)?object.material:[object.material];
          materials.forEach(material=>material.dispose());
        }
      });
      Object.values(app.textureCache||{}).forEach(texture=>texture.dispose());
      if(app.getGlowTexture)app.getGlowTexture().dispose();
      if(engine.controls)engine.controls.dispose();
      if(engine.renderer){engine.renderer.setAnimationLoop(null);engine.renderer.dispose();engine.renderer.forceContextLoss();}
    },
    getRendererInfo(){return engine.renderer?engine.renderer.info.memory:null;}
  };
  global.addEventListener('pagehide',event=>{if(!event.persisted)app.resourceManager.dispose();},{once:true});
})(window);
