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
      if(engine.controls){engine.controls.dispose();}
      if(engine.renderer){engine.renderer.dispose();engine.renderer.forceContextLoss();}
      Object.values(global.CosmosTextureCache||{}).forEach(t=>t.dispose&&t.dispose());
    },
    getRendererInfo(){return engine.renderer?engine.renderer.info.memory:null;}
  };
  global.addEventListener('pagehide',()=>app.resourceManager.dispose(),{once:true});
})(window);
