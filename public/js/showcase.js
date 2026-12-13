import * as T from 'three';

export function retarget(bones, pose) {
  const source = {};
  function absolute(n) {
    if (!n) return new T.Quaternion();
    if (!source[n]) source[n] = absolute(pose[n][0]).clone().multiply(new T.Quaternion(...pose[n][1]));
    return source[n];
  }
  const result = {};
  for (const [name,b] of Object.entries(bones)) {
    if (!pose[name]) continue;
    // Convert the source local rotation delta into the target joint's rest axes.
    const offset = absolute(name).clone().invert().multiply(b.getWorldQuaternion(new T.Quaternion()));
    result[name] = offset.normalize();
  }
  return result;
}

export function portrait(renderer, create, env) {
  const scene = new T.Scene(), cam = new T.PerspectiveCamera(30,1,.03,30);
  const title = document.getElementById('title');
  const zone = document.createElement('div');
  zone.id='turn'; title.append(zone);
  const sky=new T.TextureLoader().load('./assets/img/keyart.jpg');
  sky.colorSpace=T.SRGBColorSpace;
  sky.repeat.set(.48,.90);sky.offset.set(.52,.04);
  scene.background=sky;
  scene.environment=env||null;
  scene.add(new T.HemisphereLight(0xfff4e4,0x7285b8,.92));
  function light(x,y,z,col,i){const d=new T.DirectionalLight(col,i);d.position.set(x,y,z);scene.add(d);}
  light(-3,4,4,0xffdfbd,1.35);light(2,1,2,0x9ac4ff,.52);light(-2,2,-2,0xffbb64,3.8);
  const dots=new T.BufferGeometry(), pos=new Float32Array(3*125);
  for(let i=0;i<pos.length;i+=3){pos[i]=Math.random()*6-3;pos[i+1]=Math.random()*3;pos[i+2]=-Math.random()*2;}
  dots.setAttribute('position',new T.BufferAttribute(pos,3));
  const dust=new T.Points(dots,new T.PointsMaterial({color:0xffdc8d,size:.009,transparent:true,opacity:.66}));
  scene.add(dust);
  let desired=.29, angle=desired, down=null, last=0, time=0;
  zone.onpointerdown=e=>{down=e.clientX;zone.setPointerCapture(e.pointerId)};
  zone.onpointermove=e=>{if(down!==null){desired+=(e.clientX-down)*.012;down=e.clientX;}};
  zone.onpointerup=zone.onpointercancel=()=>{down=null;};
  title.classList.add('studio');
  // A quiet breathing pose for the turntable. Keep the original shoulder width.
  const options=['gulayim','aysuliw','sarbinaz'];
  let idx=0,rig,chest,head,upright,gaze;
  const rack=document.createElement('div');
  rack.id='heroes';
  rack.innerHTML='<button id="prevHero" aria-label="Oldingi qahramon">‹</button><span><b></b><i></i></span><button id="nextHero" aria-label="Keyingi qahramon">›</button>';
  title.append(rack);
  function label(){
    const lang=document.documentElement.lang;
    const names={kaa:['Gúlayım','Aysulıw','Sárbinaz'],uz:['Guloyim','Aysuluv','Sarbinaz'],ru:['Гулаим','Айсулыў','Сарбинaз'],en:['Gulayim','Aysuliw','Sarbinaz']};
    rack.querySelector('b').textContent=(names[lang]||names.uz)[idx];
    rack.querySelector('i').textContent=options.map((_,i)=>i===idx?'◆':'◇').join('  ');
  }
  const langWatch=new MutationObserver(label);
  langWatch.observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  function release(){
    if(!rig)return;
    scene.remove(rig.root);rig.dispose();
    const skeletons=new Set();
    rig.scene.traverse(o=>{if(o.skeleton)skeletons.add(o.skeleton);});
    for(const sk of skeletons)sk.dispose();
    for(const m of rig.mats)m.dispose();
    rig.amulet?.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.dispose();}});
  }
  function pick(delta){
    release();
    idx=(idx+delta+3)%3;label();
    rig=create(options[idx]);scene.add(rig.root);
    for(const m of rig.mats){
      if(m.name!=='Material_0') continue;
      m.envMapIntensity=.65;
      m.roughness=.92;
      if(m.normalMap)m.normalScale.setScalar(.48);
    }
    desired=.29;angle=desired-.35*delta;
    chest=rig.B.Spine;head=rig.B.Head;
  upright=chest.quaternion.clone();gaze=head.quaternion.clone();
  rig.mixer.stopAllAction();
  rig.root.updateMatrixWorld(true);
  for(const side of ['Left','Right']){
    const arm=rig.B[side+'Arm'], elbow=rig.B[side+'ForeArm'];
    const hand=rig.B[side+'Hand'], sign=Math.sign(arm.getWorldPosition(new T.Vector3()).x);
    rig.aimBone(arm,elbow,new T.Vector3(sign*.24,-1,-.04));
    rig.aimBone(elbow,hand,new T.Vector3(sign*.1,-1,.32));
  }
  }
  rack.querySelector('#prevHero').onclick=()=>pick(-1);
  rack.querySelector('#nextHero').onclick=()=>pick(1);
  pick(0);
  function draw(now) {
    if(now-last<32)return;
    const dt=Math.min(.06,(now-last)*.001);last=now;time+=dt;
    angle+=(desired-angle)*(1-Math.exp(-12*dt));
    rig.root.rotation.y=angle+Math.sin(time*.55)*.055;
    chest.quaternion.copy(upright);
    head.quaternion.copy(gaze);
    rig.root.updateMatrixWorld(true);
    const axis=new T.Vector3(1,0,0).applyQuaternion(chest.getWorldQuaternion(new T.Quaternion()).invert());
    chest.rotateOnAxis(axis,.016*Math.sin(time*1.76));
    const up=new T.Vector3(0,1,0).applyQuaternion(head.getWorldQuaternion(new T.Quaternion()).invert());
    head.rotateOnAxis(up,-.09+.038*Math.sin(time*.72));
    const h=rig.hgt;
    cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();
    const vertical=cam.aspect<1;
    const z=h*(vertical ? 1.38:1.07), center=.762*h, x=vertical?0:z*cam.aspect*.116;
    cam.fov=vertical?52:30;
    if(vertical) cam.setViewOffset(innerWidth,innerHeight,0,Math.round(innerHeight*.18),innerWidth,innerHeight);
    else cam.clearViewOffset();
    cam.updateProjectionMatrix();
    sky.repeat.set(vertical ? .30:.48,.9);sky.offset.x=(vertical ? .63:.52)+Math.sin(angle)*.018;
    cam.position.set(x,center+.065*h,z);cam.lookAt(x,center,0);
    dust.position.y=Math.sin(time*.34)*.17;dust.position.x=Math.cos(time*.19)*.19;
    renderer.render(scene,cam);
  };

  draw.dispose=()=>{
    langWatch.disconnect();zone.remove();rack.remove();release();
    title.classList.remove('studio');
    dots.dispose();dust.material.dispose();sky.dispose();
  };
  return draw;
}
