(function(global){
  'use strict';
  const app=global.Cosmos;if(!app||!app.engine)return;
  const engine=app.engine;
  const originalResize=engine._resize.bind(engine);
  engine._resize=function(){
    originalResize();
    const ratio=Math.min(global.devicePixelRatio||1,1.75);
    this.renderer.setPixelRatio(ratio);
  };
  engine.renderer.setPixelRatio(Math.min(global.devicePixelRatio||1,1.75));
  if(engine.controls){
    engine.controls.enableDamping=true;
    engine.controls.dampingFactor=.075;
    engine.controls.zoomSpeed=.85;
    engine.controls.minDistance=3;
    engine.controls.maxDistance=2400;
    engine.controls.enablePan=true;
  }
  app.cameraManager={
    focus(object,distance=4){
      if(!object)return;
      const p=new THREE.Vector3();object.getWorldPosition(p);
      const radius=object.geometry&&object.geometry.parameters?object.geometry.parameters.radius:1;
      engine.flyTo([p.x+radius*distance,p.y+radius*distance*.65,p.z+radius*distance],[p.x,p.y,p.z],.8);
    },
    reset(){engine.flyTo([0,480,900],[0,0,0],1);}
  };
})(window);
