// Kịch bản quay. Mỗi cảnh: [bắt đầu, kết thúc, hàm đặt cảnh(t giây trong cảnh, u từ 0 đến 1)].
import {THREE,clamp,lerp,ease,easeOut,easeIn,ramp,pulse,noise,rng} from './stage.js';
import {rowZ,ROWN,voxelText} from './set.js';
export const FPS=24,LENGTH=52.5;
export function makeFilm(stage,set,{clips,portrait:P}){
  const A=set.actors,c=stage.cam,S=stage.scene,V=(o,x,y,z)=>o.set(x,y,z),TAU=Math.PI*2;
  const fov=(a,b)=>c.fov=P?b:a;
  const walk=(t,r=8)=>'chay'+[1,2,3,2][Math.floor(t*r)&3];
  const RED=0xff4422,BLUE=0x6aa8ff,WARM=0xffb060;
  const kingAt=(pose,{y=0,z=27,s=1.35,k=1}={})=>A.king.pose(pose).put(0,y,z,{ry:Math.PI,s}).glow(k);
  // Trời đỏ sau lưng trùm và hai đèn ven tạo dáng.
  const kingLight=(k=1)=>{set.spot(set.rimA,[-13,24,40],[0,12,27],RED,5200*k,.7);set.spot(set.rimB,[13,21,41],[0,11,27],0xff7a3a,4200*k,.7);set.sky.hotK.value=.55*k;};
  const dark=(k=0)=>{set.power.fill(k);S.fog.color.set(0x05070f);};
  const embersRed=(k=3,n=420,o=[0,3,2])=>set.embers(0,set.now,o,[13,8,16],{sp:.35,k:k*1.6,n,size:.022});

  // ---------- tên phim ----------
  const env=(()=>{const s=new THREE.Scene(),box=(x,y,z,w,h,c,k)=>{const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({color:new THREE.Color(c).multiplyScalar(k),side:THREE.DoubleSide}));m.position.set(x,y,z);m.lookAt(0,0,0);s.add(m);};
    s.background=new THREE.Color(0x020308);box(0,9,3,14,2.5,0xffe2c0,9);box(-10,1,5,3,9,0xff5a20,7);box(10,2,4,3,9,0x4a86ff,6);box(0,-8,4,16,2,0xff3a10,3);box(0,5.5,11,22,4,0xffe8d0,2.6);box(0,1.2,12,24,3.4,0xc8b8a8,.75);box(0,-3.5,11,22,3,0xff7a3a,.32);const p=new THREE.PMREMGenerator(stage.gl);const t=p.fromScene(s,.02).texture;p.dispose();return t;})();
  const title=new THREE.Group();S.add(title);set.all.push(title);
  const lines=P?[['HẺM 7',46,.105,1.15],['AVENJER',35,.105,-3.5]]:[['HẺM 7 AVENJER',40,.105,-1]];
  const blocks=lines.map(([s,px,cell,y])=>{const m=voxelText(s,{font:`700 ${px}px SairaB`,cell});m.material.envMap=env;m.material.color.set(0xd9d2c8);m.userData.y=y;title.add(m);return m;});
  const R=rng(12),M=new THREE.Matrix4(),q=new THREE.Quaternion(),e=new THREE.Euler();
  for(const b of blocks)b.userData.rnd=b.userData.home.map(()=>[R(),R(),R(),R()]);
  title.scale.setScalar((P?6.1:14.4)/Math.max(...blocks.map(b=>b.userData.width)));
  const setTitle=t=>{title.visible=true;for(const b of blocks){const {home,rnd,y,width}=b.userData;home.forEach(([x,Y],i)=>{const r=rnd[i],at=.1+Math.abs(x)/width*.35+r[3]*.28,k=easeOut(ramp(t,at-.42,at+.12)),o=1-k;e.set(o*r[0]*9,o*r[1]*9,o*r[2]*9);q.setFromEuler(e);M.compose(new THREE.Vector3(x+(r[0]-.5)*26*o,Y+y+(r[1]-.35)*15*o,(r[2]-.2)*22*o+(r[3]>.93?.035:0)),q,new THREE.Vector3(1,1,1));b.setMatrixAt(i,M);});b.instanceMatrix.needsUpdate=true;}};
  const crew=(z,pose,{gap=1.45,twins=true,t=0,cu=true}={})=>{
    const wide=P?.78:1;[['co0',-1.42],['ba0',0],['chin0',1.12],['sau0',2.35]].forEach(([n,x],i)=>A[n].pose(typeof pose==='function'?pose(i):pose).put(x*gap*wide*.8,0,z-(n==='ba0'?-.55:.4)));
    if(twins)[['chin1',-2.5],['co1',-.75],['ba1',.75],['sau1',3]].forEach(([n,x],i)=>A[n].pose(typeof pose==='function'?pose(i+1):pose).put(x*gap*wide*.72,0,z-2.6-(i&1)*.5));
    if(cu){A.cu.pose('CU').put(.15,2.35+Math.sin(t*3)*.06,z-1.2,{s:1.1});set.halo(12,.15,2.6,z-1.1,2.6,0x6dffb0,.55);}
  };

  const shots=[
  // 1. Hẻm còn thức: máy quay hạ từ mớ dây điện xuống giữa phố.
  [0,4.5,(t,u)=>{
    const k=ease(u*.96+.02);V(c.pos,lerp(1.15,-.35,k),lerp(7.1,1.75,k),lerp(4.4,-1.6,k));V(c.look,lerp(-.2,.1,k),lerp(3.6,1.75,k),lerp(-9,-14,k));fov(44,62);c.focus=lerp(9,8,k);c.aperture=.05;
    S.fog.color.set(0x1c1310);S.fog.density=.024;set.bulbK=1.35;set.winMat.uniforms.gain.value=1.25;set.rain.k.value=.7;set.amb.intensity=.9;set.sky.low.value.set(0x2a2438);
    A.co0.pose(Math.floor(t*2)%3===2?'danh':'oai').put(-1.75,0,-8.2,{ry:.35});set.smoke(0,-1.7,1.5,-7.7,1.8,2.6,0xffd9a8,.5,{sc:3});
    A.loa.pose('LOA').put(1.85,0,-7.4,{ry:-.3,s:1+Math.abs(Math.sin(t*TAU))*.03});A.sau0.pose('dung').put(1.35,0,-11.6,{flip:true});A.chin0.pose('dung').put(-.9,0,-14.5);
    set.smoke(1,0,3,-24,9,8,0xff9a4a,.32);set.smoke(2,0,2.4,-15,8,5,0xffa860,.16);
    stage.post.exposure=1.5;stage.post.fade=ease(ramp(t,.15,1.3));stage.post.gain=[1.1,1,.86];stage.post.lift=[.012,.008,.03];stage.post.kBloom=.14;}],
  // 2. Cúp điện: từng dãy nhà tắt dần về phía mình.
  [4.5,7.5,(t,u)=>{
    V(c.pos,-.55,1.25,lerp(1.4,.5,u));V(c.look,.05,2.5,-14);fov(40,58);c.focus=7.5;c.aperture=.035;
    const off=[2.5,2,2,1.5,1.5,1,1,.5,.5];for(let r=0;r<ROWN;r++){let p=1;if(t>=off[r])p=0;else if(r===0&&t>2)p=noise(t*22,3)>-.1?.85:.12;else if(t>off[r]-.16)p=noise(t*40,r)>0?1:.35;set.power[r*2]=set.power[r*2+1]=p;}
    const last=[.5,1,1.5,2,2.5].reduce((a,b)=>Math.max(a,pulse(t,b,.13)),0);c.shake=.12+last*1.3;
    S.fog.color.set(0x120d10);S.fog.density=.02;set.bulbK=1.35;set.winMat.uniforms.gain.value=1.25;set.amb.intensity=lerp(.8,.28,ramp(t,.4,2.5));
    A.chin0.pose(t<1.2?'dung':'kham').put(.35,0,-6.3);A.co0.pose('dung').put(-1.65,0,-9,{ry:.3});
    set.spot(set.rimA,[2,5,-12],[0,1,-6],BLUE,lerp(0,60,ramp(t,1.5,2.5)));
    stage.post.exposure=1.45;stage.post.kBloom=.13;stage.post.fade=1-ramp(t,2.75,2.95);}],
  // 3a. Hai con mắt bật sáng ngoài đầu hẻm.
  [7.5,10.5,(t,u)=>{
    dark();V(c.pos,.35,1.15,lerp(-6.4,-3.9,ease(u)));V(c.look,0,lerp(8.2,9.6,u),27);fov(44,52);c.focus=26;c.aperture=.06;c.shake=.1;
    const on=t<.28?0:t<.36?.7:t<.46?.05:t<.54?1:t<.62?.3:1;kingAt('dung',{k:on*1.25,y:0});
    set.sky.hotK.value=.16*ramp(t,.4,2.6);set.sky.low.value.set(0x0c1320);set.city.material.color.setScalar(.12);set.amb.intensity=.22;
    set.spot(set.rimA,[-13,24,40],[0,12,27],RED,700*ramp(t,.6,2.6),.7);set.fill.position.set(0,17,20);set.fill.color.set(RED);set.fill.intensity=on*60;set.fill.distance=60;
    set.halo(0,0,20.4,25.4,17,RED,.12*on);set.smoke(0,0,3,16,26,9,0x992211,.4*ramp(t,.4,2));set.smoke(1,3,6,22,30,12,0x661408,.35*ramp(t,.8,2.4));
    stage.post.exposure=1.25;stage.post.kStreak=.8;stage.post.streakTint=[1,.22,.1];stage.post.gain=[1.1,.96,.92];stage.post.lift=[0,.008,.028];}],
  // 3b. Sét lộ ra toàn thân.
  [10.5,11.5,(t,u)=>{
    dark();V(c.pos,-4.2+u*.6,.7,10.5);V(c.look,0,11.4,27);fov(58,66);c.roll=-.05;c.focus=18;c.shake=1.1*(1-u*.6);
    const f=Math.max(pulse(t,0,.09),.75*pulse(t,.17,.16),.55*pulse(t,.55,.22));kingAt('danh',{k:1.6});kingLight(1.1);set.lightning(f*1.5,[.5,.8,-.75]);
    set.bolt(0,[-9,52,46],[-4.6,17.5,27],{seed:1+Math.floor(t*14),w:.22,amp:.7,k:8*f+.6});set.bolt(1,[11,50,48],[4.6,17.5,27],{seed:7+Math.floor(t*14),w:.2,amp:.7,k:8*f+.6});
    set.smoke(0,0,3,20,34,12,0xb83018,.5);set.rain.wind.value=2;stage.post.exposure=1.15;stage.post.streakTint=[1,.35,.2];stage.post.kStreak=.55;stage.post.fade=1-ramp(t,.9,1);}],
  // 4. Bảng chữ.
  [11.5,13,(t,u)=>{space();embersRed(3.2,360,[0,0,0]);set.smoke(0,0,-.6,-3,14,6,0x7a1c0a,.55);set.smoke(1,2,.8,-4,12,5,0x501008,.45);stage.post.exposure=1.1;stage.post.fade=ramp(t,0,.12)*(1-ramp(t,1.36,1.48));}],
  // 5a. Màn hình của Cô Ba tắt ngóm.
  [13,14.25,(t,u)=>{
    dark();const on=t<.62?1:t<.72?.2:t<.8?.7:0;V(c.pos,lerp(.62,.5,u),1.2,lerp(-2.95,-3.12,u));V(c.look,.02,1.1,-5);fov(30,38);c.focus=1.95;c.aperture=.045;
    A.co0.pose('kham').put(0,0,-5);A.may.pose('met').put(P?.27:.5,P?.42:.52,-4.42,{ry:.12,rx:-.12,rz:-.12,s:P?.34:.38}).glow(on*1.1+.01);
    set.fill.position.set(.34,.9,-4.1);set.fill.color.set(0xffc8a8);set.fill.intensity=1.5*on;set.fill.distance=9;set.spot(set.rimA,[-1.8,3.4,-7.6],[0,1.1,-5],BLUE,70);set.spot(set.rimB,[2.2,3,-7],[0,1.1,-5],0x8a5cff,24);set.amb.intensity=.3;
    set.smoke(0,0,1.6,-8.5,8,4,0x31486e,.42);stage.post.exposure=1.3;stage.post.fade=ramp(t,0,.12);}],
  // 5b. Xe Chú Sáu chết máy.
  [14.25,15.5,(t,u)=>{
    dark();const on=t<.35?1:t<.45?.15:t<.6?.85:t<.7?.1:t<.78?.5:0;V(c.pos,lerp(1.75,1.6,u),.62,-2.5);V(c.look,.15,.92,-5.4);fov(33,46);c.focus=3.1;c.aperture=.05;
    A.sau0.pose(t>.8?'kham':'dung').put(0,0,-5.4,{ry:-.25}).glow(on*1.4);set.cone(0,[.7,.97,-5.2],[1,-.1,.28],5,1.3,0xffe2b0,.55*on);set.halo(0,.7,.97,-5.15,1.5,0xffdca0,.6*on);set.spot(set.key,[-1.4,2.4,-1.5],[0,1,-5.4],0x9fb8e8,26,.6);
    set.spot(set.rimA,[-2,3.2,-8.2],[0,1,-5.4],BLUE,95);set.amb.intensity=.3;set.smoke(0,-1,1.1,-7.5,9,4,0x2d4468,.5);stage.post.exposure=1.3;stage.post.fade=1-ramp(t,1.15,1.25);}],
  // 6. Chiếc dép trong vũng nước.
  [15.5,18,(t,u)=>{
    dark();const k=ease(u);V(c.pos,lerp(.34,.22,k),lerp(.2,.26,k),lerp(-.95,-1.12,k));V(c.look,lerp(.02,.05,k),lerp(.08,.62,ease(ramp(t,.7,1.9))),-3);fov(34,44);
    c.focus=lerp(1.02,4,ease(ramp(t,.75,1.35)));c.aperture=.03;
    A.dep.pose('DEP').put(.02,.05,-1.95,{rx:-1.32,rz:.5,s:1.25});
    const z=lerp(-8.4,-3.9,Math.min(1,t/2.1));A.ba0.pose(t<2.1?walk(t,6):'dung').put(.1,0,z);
    set.spot(set.rimA,[-1.4,3.8,-12],[0,1,-5],BLUE,60,.7);set.spot(set.rimB,[1.9,2.6,-10],[0,1,-5],0x9cc8ff,26,.7);set.spot(set.key,[.8,5,5],[0,.6,-2.4],0xff6a48,30,.6);set.amb.intensity=.22;
    set.smoke(0,0,1.5,-10.5,10,5,0x4a74b4,.75);set.smoke(1,-1,.7,-7,8,2.4,0x35588c,.5);stage.post.sun=[0,2.4,-12];stage.post.kRay=.16;stage.post.exposure=1.3;stage.post.fade=ramp(t,0,.15);}],
  // 7. Cận mặt Bà Tư.
  [18,20.5,(t,u)=>{
    dark();V(c.pos,lerp(.42,.2,ease(u)),lerp(1.12,1.2,u),lerp(-2.55,-2.85,ease(u)));V(c.look,0,lerp(1.24,1.27,u),-4.4);fov(27,37);c.roll=lerp(-.035,.01,u);c.focus=c.pos.distanceTo(new THREE.Vector3(0,1.3,-4.3));c.aperture=.05;c.shake=.1;
    A.ba0.pose('oai').put(0,0,-4.4);const f=.85+.15*noise(t*9,2);set.spot(set.key,[-1.7,1.1,-1.6],[0,1.2,-4.4],0xff6a40,11*f,.6);set.fill.position.set(1.2,1.7,-2.4);set.fill.color.set(0x9cb8e8);set.fill.intensity=1.6;set.fill.distance=8;set.spot(set.rimA,[1.5,2.7,-6.3],[0,1.25,-4.4],BLUE,120);set.spot(set.rimB,[-1.7,2.5,-6.4],[0,1.25,-4.4],0xff7a40,60);set.amb.intensity=.34;
    set.smoke(0,0,1.8,-8,8,4.5,0x4a2c50,.5);embersRed(2.6,260,[0,1.6,-4]);
    const g=pulse(t,1.96,.12)*ramp(t,1.92,1.96);set.halo(0,.13,1.36,-4.2,1.1,0xcfe6ff,g*2.4);set.halo(1,.13,1.36,-4.2,.14,0xffffff,g*20);
    stage.post.exposure=1.25;stage.post.kStreak=.3+g*1.2;}],
  // 8a. Bà già nhỏ xíu trước ông trùm khổng lồ.
  [20.5,21.5,(t,u)=>{
    dark();V(c.pos,.55,.42,lerp(-5.3,-4.9,u));V(c.look,.4,lerp(4.4,4.8,u),20);fov(47,58);c.focus=6;c.aperture=.02;c.shake=.25+pulse(t,.5,.15);
    A.ba0.pose(t<.42?'danh':'nem').put(P?-.35:-1,0,.2);kingAt('danh',{k:1.5,z:21});kingLight(.5);set.sky.hotK.value=1.1;set.city.material.color.setScalar(.5);set.smoke(0,0,3,18,34,10,0xb8341c,.5);set.smoke(1,-3,1.2,8,20,4,0x7a2414,.42);
    set.spot(set.key,[2.2,4.5,4],[-1,1,.2],0xff6a3a,14);set.amb.intensity=.25;const k=ramp(t,.5,1);if(t>.5){dep(lerp(-.5,.1,k),lerp(1.7,5,k),lerp(.4,6,k),t,1.1);}
    stage.post.exposure=1.15;stage.post.streakTint=[1,.4,.2];}],
  // 8b. Thời gian chậm lại, máy bay theo chiếc dép.
  [21.5,22.9,(t,u)=>{
    dark();const k=u<.68?u*.62:lerp(.4216,1,easeIn(ramp(u,.68,1))),a=[0,lerp(5,18.6,k),lerp(5,25,k)];
    const o=lerp(.7,-.35,ease(u*1.2));V(c.pos,Math.sin(o)*1.9,a[1]-.28,a[2]-Math.cos(o)*1.9);V(c.look,a[0]*.4,a[1]+lerp(.18,.4,u),a[2]+1.4);fov(42,54);c.roll=lerp(.22,-.08,ease(u));c.focus=1.9;c.aperture=.014;c.shutter=.16;c.shake=.1+u*.5;
    dep(...a,t*.55,1.35);kingAt('danh',{k:1.7});kingLight(1.15);set.slow=.12;set.rain.len.value=.09;set.rain.k.value=2.2;set.rain.wind.value=.2;
    set.fill.position.set(a[0],a[1]+.2,a[2]-.3);set.fill.color.set(0xff8a3a);set.fill.intensity=16;set.fill.distance=12;set.smoke(0,0,10,24,34,20,0x8a2412,.4);
    stage.post.exposure=1.15;stage.post.zoomBlur=.06*easeIn(ramp(u,.6,1));stage.post.kStreak=.6;stage.post.streakTint=[1,.5,.25];stage.post.ca=.03;}],
  // 8c. Trúng giữa mặt.
  [22.9,23.5,(t,u)=>{
    dark();V(c.pos,-6.5+t*2,16.4,11.5);V(c.look,0,17.2-t,26);fov(46,58);c.roll=.08;c.focus=15;c.shutter=.25;c.shake=2.2*(1-u*.5);
    kingAt('dau',{k:1.4,z:27+easeOut(t/.4)*1.6});A.king.group.rotation.x=.16*easeOut(t/.3);kingLight(1.3);
    set.burst(1,t,[0,19,24.6],{sp:26,k:7,size:.06,life:1.1,n:800,g:9});set.burst(2,t,[0,19,24.6],{sp:11,k:5,size:.045,life:1.2,n:450,c0:0xffffff,c1:0xffa040});
    set.ring(0,0,19,24.4,1+t*24,0xffc080,3*(1-u),{});set.halo(0,0,19,24,22,0xffa050,2.4*pulse(t,0,.16));set.fill.position.set(0,19,22);set.fill.color.set(0xffb060);set.fill.intensity=1800*pulse(t,0,.2);set.fill.distance=60;
    stage.post.flash=pulse(t,0,.06)*.95;stage.post.flashTint=[1,.95,.86];stage.post.exposure=1.1;stage.post.zoomBlur=.1*pulse(t,0,.12);}],
  // 9. "Cả hẻm đâu..."
  [23.5,26.5,(t,u)=>{
    dark();V(c.pos,lerp(-.75,-.5,u),lerp(.5,.62,u),lerp(2.5,1.9,ease(u)));V(c.look,.05,lerp(1.32,1.3,u),-1);fov(31,42);c.focus=c.pos.distanceTo(new THREE.Vector3(0,1.2,-1));c.aperture=.045;
    A.ba0.pose('oai').put(0,0,-1);set.embers(0,t,[0,2.4,0],[9,6,9],{sp:.9,dir:[.1,-1,0],k:5,n:420,size:.013});
    set.spot(set.key,[-2.4,2.6,3.4],[0,1.1,-1],0xff8a60,20*(.85+.15*noise(t*8)),.6);set.spot(set.rimA,[1.9,3.2,-4.4],[0,1.2,-1],BLUE,150);set.spot(set.rimB,[-2,3,-4.4],[0,1.2,-1],0xff8a50,90);set.fill.position.set(1.6,1.8,1.4);set.fill.color.set(0x9cb8e8);set.fill.intensity=2.4;set.fill.distance=9;set.amb.intensity=.3;
    set.smoke(0,0,1.7,-7,10,5,0x2c4570,.5);set.smoke(1,-1,.6,-3.4,8,2.2,0x3a3348,.4);
    stage.post.exposure=1.25;stage.post.flash=.95*(1-ramp(t,0,.5))**2;stage.post.flashTint=[1,.96,.9];}],
  // 10. Đèn bật lại, cả hẻm đứng sau lưng.
  [26.5,28,(t,u)=>{
    for(let r=0;r<ROWN;r++){const at=.02+(ROWN-1-r)*.075;set.power[r*2]=set.power[r*2+1]=t<at?0:1+1.3*pulse(t,at,.12);}
    V(c.pos,lerp(-.42,-.2,u),lerp(.55,.78,u),lerp(2.4,4.7,easeOut(u)));V(c.look,0,lerp(1.4,1.55,u),-3);fov(38,56);c.focus=c.pos.z+1;c.aperture=.03;c.shake=.9*pulse(t,0,.3)+.1;
    crew(-1,i=>i===1?'oai':'oai',{t,cu:false});const on=ramp(t,0,.55);S.fog.color.set(0x1a1218);
    set.spot(set.rimA,[-2.3,4.4,-9],[0,1,-2],0xffa04a,150*on,.8);set.spot(set.rimB,[2.4,4.6,-9.5],[0,1,-2],0xffc890,150*on,.8);set.spot(set.key,[-2.5,3.4,6],[0,1.1,-1.5],0xffe0c0,75*ramp(t,.35,.9),.6);
    set.smoke(0,0,2.2,-8,11,6,0xffa050,.6*on);set.smoke(1,0,1,-4.4,9,3,0xff9040,.26*on);set.halo(0,-1.5,3.9,-8.6,4.2,0xffb060,.5*on);set.halo(1,1.7,4.1,-9,4.2,0xffb060,.5*on);
    stage.post.sun=[0,3.4,-10];stage.post.kRay=.14*on;stage.post.exposure=1.05;stage.post.kStreak=.65;stage.post.streakTint=[1,.62,.3];stage.post.gain=[1.1,1,.88];}],
  // 11a. Chú Sáu xé khói lao ra.
  [28,29.5,(t,u)=>{
    const slow=t<.55?t:.55+(t-.55)*.55,x=lerp(-9,7.5,slow/1.08),j=ramp(t,.55,1.5),y=Math.sin(j*Math.PI)*1.15;
    V(c.pos,x+lerp(2.4,1.2,u),lerp(.5,.75,u),lerp(9.1,8.6,u));V(c.look,x+.1,1.05+y*.8,5.6);fov(38,54);c.roll=lerp(-.07,.05,u);c.focus=3.5;c.aperture=.035;c.shake=.6*(1-u);
    A.sau0.pose(t<.55?'dung':'nhay').put(x,y,5.6,{ry:.42}).glow(1.6);const up=t>=.55,hx=x+(up?.52:.62),hy=(up?1.4:.98)+y,hz=5.36;
    set.halo(0,hx,hy,hz,2,0xffe2b0,.85);set.halo(1,hx,hy,hz,.3,0xffffff,5);set.cone(0,[hx,hy,hz],[1,.1,-.4],7,1.7,0xffe0b0,.6);
    set.smoke(0,-6.6,1.3,5.8,5,3.6,0xffb070,.8*(1-ramp(t,.3,1.2)));set.smoke(1,x-2.3,.7,5.8,5,1.9,0xff9a50,.7);set.smoke(2,x-4.4,.9,6,5,2.3,0xb08870,.5);
    set.burst(1,t-.02,[x-1,.15,5.7],{sp:7,dir:[-1.2,.7,.2],k:12,size:.012,life:.9,n:420});set.burst(2,t-.55,[1,.15,5.6],{sp:7,dir:[-1.4,.35,-.2],k:7,size:.009,life:.7,n:300});
    set.spot(set.key,[x+3,4,11],[x,1.1+y,5.6],0xffe4c8,130,.7);set.spot(set.rimA,[x-4,4,0],[x,1+y,5.6],0xff8a3a,240,.8);set.spot(set.rimB,[x+3.5,3.6,1],[x,1+y,5.6],BLUE,210,.8);set.amb.intensity=.7;
    stage.post.kStreak=.9;stage.post.exposure=1.2;}],
  // 11b. Cô Ba phóng xôi.
  [29.5,31,(t,u)=>{
    const o=lerp(-.5,.42,ease(u));V(c.pos,Math.sin(o)*3.1,.72,1+Math.cos(o)*3.1);V(c.look,.12,1.12,1);fov(36,50);c.focus=3;c.aperture=.04;c.roll=.04;c.shake=.15+1.1*pulse(t,.5,.12);
    A.co0.pose(t<.5?'danh':t<1.05?'nem':'nhay').put(0,t>1.05?Math.sin(ramp(t,1.05,1.5)*2.6)*.5:0,1,{ry:o*.35});
    for(let i=0;i<5;i++){const s=t-.5-i*.1;if(s<0)continue;const p=[.75+s*5.6,1.35+s*(1+i*.3)-s*s*1.5,1.5+s*(2.4+i*.8)];set.halo(2+i*2,...p,.62,0xffa040,1.1);set.halo(3+i*2,...p,.16,0xfff0d0,8);}
    set.burst(1,t-.5,[.8,1.4,1.3],{sp:7,dir:[.9,.3,.6],k:11,size:.016,n:700,life:1});set.ring(0,.8,1.4,1.3,.2+(t-.5)*7,0xffb060,t>.5?2.2*(1-ramp(t,.5,1)):0,{ry:.6});
    set.spot(set.key,[-2.4,3,4.6],[0,1.1,1],0xffd8b8,58,.7);set.spot(set.rimA,[-2.4,3.4,-2.6],[0,1.1,1],0xff4f8a,170,.8);set.spot(set.rimB,[2.8,3,-2],[0,1.1,1],0xffa040,150,.8);
    set.smoke(0,0,1.8,-5,10,5,0xff8a4a,.4);stage.post.exposure=1.2;stage.post.kStreak=.5;stage.post.streakTint=[1,.55,.35];}],
  // 11c. Ông Chín thổi còi, sóng âm quét sạch bọ.
  [31,32.5,(t,u)=>{
    V(c.pos,lerp(1.5,1,u),lerp(.5,.66,u),lerp(4.7,3.9,easeOut(u)));V(c.look,0,1.2,1);fov(36,50);c.focus=c.pos.z-1;c.aperture=.035;c.shake=.12+1.6*pulse(t,.5,.25);c.roll=-.05;
    A.chin0.pose(t<.42?'oai':'danh').put(0,0,1);
    for(let i=0;i<4;i++){const s=t-.5-i*.13;set.ring(i,.12,1.32,1.3+s*3,.12+s*6.5,0xa8d0ff,s>0?2.4*(1-ramp(s,0,.75)):0,{ry:-.1});}
    for(let i=0;i<6;i++){const s=Math.max(0,t-.56-i*.02),w=(i%2?1:-1)*(1.25+i*.3);A['bo'+i].pose('BO').put(w+s*w*4.2,.02+s*(4+i)-s*s*5,1.35+(i%3)*.35+s*2,{rz:s*(8+i*2),ry:i,flip:i%2>0,s:.8});}
    set.halo(0,.14,1.31,1.4,1.6,0x9cc8ff,1.5*pulse(t,.5,.2));set.burst(1,t-.5,[0,1.3,1.6],{sp:10,k:9,size:.014,c0:0xffffff,c1:0x4a90ff,n:500,life:.8});
    set.spot(set.key,[2.2,3,5],[0,1.1,1],0xffe6d0,60,.7);set.spot(set.rimA,[-2.4,3.4,-2.6],[0,1.1,1],0x5a94ff,220,.8);set.spot(set.rimB,[2.6,3.2,-2.4],[0,1.1,1],0xffc070,120,.8);set.smoke(0,0,1.9,-5,10,5,0x6a86c0,.4);
    stage.post.exposure=1.2;stage.post.zoomBlur=.05*pulse(t,.5,.2);}],
  // 11d. Hẻm 7/1 nhảy từ trên xuống.
  [32.5,34.5,(t,u)=>{
    const land=[.42,.28,.56,.7];V(c.pos,lerp(-.7,.5,ease(u)),lerp(.35,.55,u),lerp(6.9,6.2,u));V(c.look,0,lerp(2,1.25,ease(ramp(t,.1,.7))),2);fov(42,66);c.focus=4.6;c.aperture=.03;c.shake=.1+land.reduce((a,b)=>a+1.1*pulse(t,b,.12),0);
    ['chin1','ba1','co1','sau1'].forEach((n,i)=>{const at=land[i],x=[-2.35,-.8,.75,2.4][i]*(P?.62:1),f=Math.max(0,at-t),y=f*f*24+f*8;A[n].pose(t<at?'nhay':t<at+.16?'dung':i===1?'danh':'oai').put(x,y,2-(i%2)*.35);set.ring(i,x,.06,2,.3+(t-at)*5,0xbfe6ff,t>at?1.3*(1-ramp(t,at,at+.5)):0,{rx:Math.PI/2});});
    set.burst(1,t-.42,[-1.4,.1,2],{sp:6,dir:[0,.5,.3],k:8,size:.015,c0:0xffffff,c1:0x40c8ff,n:600});set.burst(2,t-.7,[1.7,.1,2],{sp:6,dir:[0,.5,.3],k:8,size:.015,c0:0xffffff,c1:0x40c8ff,n:600});
    set.smoke(0,0,.6,1.2,11,2.4,0x9adfff,.55*ramp(t,.3,.6)*(1-ramp(t,.9,2)*.5));set.smoke(1,0,2,-5,11,6,0x58b0d8,.45);
    set.spot(set.key,[-2.6,3.6,6.6],[0,1.1,2],0xe8f4ff,95,.8);set.spot(set.rimA,[-3,6,-2.6],[0,1.4,2],0x40d0ff,330,.9);set.spot(set.rimB,[3,6,-2.6],[0,1.4,2],0x9ae0ff,260,.9);
    for(let i=0;i<3;i++)set.cone(i,[-2+i*2,9,-1],[.1*(i-1),-1,.25],10,2,0x8fdcff,.16);stage.post.exposure=1.15;stage.post.kStreak=.55;}],
  // 12. Lặng một nhịp: Cục Phát Cũ.
  [34.5,36.5,(t,u)=>{
    dark(.0);for(const r of [1,2,3])set.power[r*2]=set.power[r*2+1]=.55;V(c.pos,lerp(.6,.4,u),lerp(.8,.74,u),lerp(-.1,-.45,ease(u)));V(c.look,0,.62,-2.2);fov(27,44);c.focus=c.pos.distanceTo(new THREE.Vector3(0,.66,-2.2));c.aperture=.055;
    const b=(Math.sin(t*9)>.2?1:.45),y=.44+(t<1.65&&t>.25?Math.abs(Math.sin(t*11))*.015:0);A.cu.pose('CU').put(0,y,-2.2,{s:.52,ry:-.12}).glow(b*1.4);
    set.fill.position.set(.1,.8,-1.7);set.fill.color.set(0x7dffb8);set.fill.intensity=.55*b;set.fill.distance=6;set.spot(set.rimA,[-1.2,2,-4],[0,.6,-2.2],0xffb060,24,.6);set.spot(set.key,[1.4,2,.2],[0,.6,-2.2],0xffe2c8,7,.6);set.amb.intensity=.45;
    stool(0,-2.2);for(let i=0;i<4;i++){const s=t-1.62-i*.1;set.ring(i,0,.86,-2.2,.15+s*2.4,0x6dffb0,s>0?2.2*(1-ramp(s,0,.5)):0,{ry:.2});}set.halo(0,0,.7,-2,1.5,0x6dffb0,.18*b+.9*ramp(t,1.6,2));
    set.rain.k.value=.7;stage.post.exposure=1.3;stage.post.gain=[1.03,1.02,.92];}],
  // 13. Đội hình bước ra.
  [36.5,39,(t,u)=>{
    V(c.pos,lerp(-.9,.5,ease(u)),lerp(.42,.6,u),lerp(6.2,8.3,u));V(c.look,0,1.5,.5);fov(36,60);c.focus=c.pos.z-lerp(1.6,3.4,u);c.aperture=.03;c.shake=.12+.8*pulse(t,0,.25);
    const s=t*.9;crew(lerp(1.6,3.4,u),i=>walk(s+i*.13,5),{t});set.slow=.45;for(let r=0;r<ROWN;r++)set.power[r*2]=set.power[r*2+1]=1.1;S.fog.color.set(0x21161a);
    const z=lerp(1.6,3.4,u);set.spot(set.rimA,[-3,4.8,z-8],[0,1,z-1],0xffa04a,190,.9);set.spot(set.rimB,[3,4.8,z-8],[0,1,z-1],0x8fc0ff,200,.9);set.spot(set.key,[-3,3.6,z+7],[0,1.2,z-1],0xffe4cc,72,.7);
    set.smoke(0,0,2.4,-6,12,7,0xffa860,.6);set.smoke(1,0,.7,z-3.6,12,2.4,0xffa060,.34);set.smoke(2,0,.4,z-1.4,12,1.4,0xffb080,.16);
    set.embers(0,t,[0,2.5,3],[14,7,10],{sp:.6,k:5,n:600,size:.014});set.halo(0,-1.7,4.2,-7,5,0xffb060,.55);set.halo(1,1.8,4.4,-7.4,5,0xffc080,.5);
    stage.post.sun=[0,3.8,-9];stage.post.kRay=.13;stage.post.kStreak=.7;stage.post.streakTint=[1,.6,.3];stage.post.exposure=1.12;stage.post.gain=[1.1,1,.88];}],
  // 14. Đại chiến: cắt nhanh theo nửa giây.
  [39,39.5,(t,u)=>{dark(.35);const z=lerp(-5,.4,u*u*.5+u*.5);V(c.pos,.95,.5,3.6);V(c.look,-.1,1.05,-3);fov(44,56);c.focus=lerp(9,3.5,u);c.shake=1.8;c.roll=.06;
    A.trau.pose('TRAU').put(-.2,Math.abs(Math.sin(t*26))*.2,z,{ry:-.62,s:1.3}).glow(1.6);set.smoke(0,0,1,z-1.4,9,3.4,0xc06a40,.8);for(let i=0;i<3;i++)A['bo'+i].pose('BO').put((i-1)*1.5,.1+Math.abs(Math.sin(t*22+i))*.5,z+1.4-i*.5,{ry:-.6,s:.9});
    set.burst(1,t,[-1.2,.1,-3],{sp:6,dir:[-.3,.8,.5],k:11,n:500});set.fill.position.set(1.2,1.4,z+2.6);set.fill.color.set(0xffc8a0);set.fill.intensity=16;set.spot(set.key,[2.4,2.2,6.5],[0,1,z],0xffd2b4,210,.5);c.shutter=.3;set.spot(set.rimA,[-2,4.4,z-5],[0,1.2,z],BLUE,130,.8);stage.post.exposure=1.25;stage.post.zoomBlur=.05;}],
  [39.5,40,(t,u)=>{dark();const f=Math.max(pulse(t,.02,.07),pulse(t,.22,.12));V(c.pos,-3.2+t*2,15.4,13.6);V(c.look,0,16.9,27);fov(42,54);c.roll=-.08;c.focus=13;c.shake=1.6;kingAt('danh',{k:2});kingLight(1.5);set.lightning(f*1.6,[.3,.6,-.9]);
    set.bolt(0,[-16,30,40],[-5.4,17,26.6],{seed:3+Math.floor(t*20),w:.14,k:9,c:0xffa070});set.bolt(1,[16,31,40],[5.4,17,26.6],{seed:11+Math.floor(t*20),w:.14,k:9,c:0xffa070});set.bolt(2,[-5.4,17,26.6],[5.4,17,26.6],{seed:5+Math.floor(t*20),w:.1,k:8,c:0xffc8a0});set.smoke(0,0,14,31,36,20,0xb0301a,.5);stage.post.exposure=1.1;stage.post.streakTint=[1,.35,.2];stage.post.kStreak=.7;}],
  [40,40.5,(t,u)=>{dark(.25);V(c.pos,.4,1.1,3.6);V(c.look,0,4.6+t,-7);fov(48,60);c.roll=.12-t*.2;c.focus=7;c.shake=1.2;for(let i=0;i<6;i++){const s=t*9+i*1.7,x=[-1.7,.2,1.8,-1,1.1,-.1][i],y=[4.6,5.5,4.4,3.5,3.2,6.4][i]+Math.sin(t*9+i)*.2,z=-8.5+s;A['drone'+i].pose('DRONE').put(x,y,z,{ry:Math.sin(i)*.4,rz:Math.sin(t*12+i)*.2,s:1.05});if(i<5)set.cone(i,[x,y+.1,z],[Math.sin(i*2)*.3,-1,.5],7,1.6,0xff4a30,.34);}
    A.sau0.pose('danh').put(-.6,0,-1.6,{flip:true});A.ba0.pose('danh').put(.9,0,-2.2);set.spot(set.rimA,[0,6,-9],[0,1,-2],0xff7a4a,150,.8);set.fill.position.set(.3,3.2,.5);set.fill.color.set(0x9fb8ff);set.fill.intensity=34;set.fill.distance=20;set.smoke(0,0,4,-14,12,8,0x8a3020,.6);stage.post.exposure=1.25;}],
  [40.5,41,()=>{space();embersRed(4,520,[0,0,0]);set.smoke(0,0,0,-3,16,7,0x8a200c,.6);}],
  [41,41.5,(t,u)=>{V(c.pos,P?-.5:-1.1,.6,P?5.2:4.6);V(c.look,P?-.05:.5,P?1.3:1.1,0);fov(38,62);c.focus=4.4;c.shake=.3+2*pulse(t,.18,.1);c.roll=-.06;A.co0.pose('nem').put(-1.05,0,.6,{ry:.3});
    const hit=t>.18;A.khien0.pose(hit?'KHIEN':'KHIEN').put(1.35+(hit?(t-.18)*5:0),hit?(t-.18)*2.6:0,0,{flip:true,rz:hit?-(t-.18)*4:0});if(!hit)set.halo(0,lerp(-.3,1,t/.18),1.35,.4,.8,0xffa040,2);
    set.burst(1,t-.18,[1.1,1.2,.3],{sp:13,k:7,size:.02,n:650,life:.9});set.ring(0,1.1,1.2,.3,(t-.18)*14,0xffc070,hit?3*(1-u):0,{ry:-.3});set.halo(1,1.1,1.2,.4,5,0xffa050,1.8*pulse(t,.18,.09));
    set.spot(set.key,[-2,3,5],[0,1,0],0xffe0c0,80,.8);set.spot(set.rimA,[-2,4,-4],[0,1,0],0xff5a90,220,.9);set.spot(set.rimB,[3,4,-4],[1,1,0],0xffa050,260,.9);stage.post.exposure=1.2;stage.post.flash=.55*pulse(t,.18,.05);}],
  // Cảnh chơi thật hiện trên chiếc điện thoại giữa mưa, máy lao vào màn hình.
  [41.5,42.5,(t,u)=>{dark(.5);const k=easeIn(ramp(u,.35,1)),z0=P?3.1:2.9,z1=P?2:1.98;V(c.pos,lerp(.75,0,ease(u)),lerp(1.3,1.55,k),lerp(z0,z1,k));V(c.look,0,lerp(1.5,1.6,k),0);fov(44,50);c.roll=lerp(-.1,0,ease(u));c.focus=c.pos.z;c.aperture=.03*(1-k);c.shake=.25;
    set.screen.g.visible=true;set.screen.g.position.set(0,1.62,0);set.screen.g.rotation.set(-.04,lerp(.3,0,ease(u)),0);set.screen.scr.material.color.setScalar(1.7);
    set.spot(set.rimA,[-2,3.6,-3],[0,1.6,0],0xff9a50,120,.8);set.spot(set.rimB,[2.4,3.4,-3],[0,1.6,0],BLUE,130,.8);set.halo(0,0,1.6,-.4,4.5,0x86a8ff,.22);stage.post.exposure=1.1;}],
  [42.5,43,()=>{space();embersRed(6,760,[0,0,0]);set.smoke(0,0,0,-3,16,7,0xb03a10,.8);}],
  // 15a. Cả hẻm dồn sức vào chiếc dép.
  [43,44.1,(t,u)=>{
    dark(.7);V(c.pos,lerp(1.4,-.6,ease(u)),.4,lerp(8.2,7,u));V(c.look,0,lerp(1.9,2.6,u),1.5);fov(44,64);c.focus=5.4;c.aperture=.025;c.shake=.3+u*1.1;const h=ease(ramp(t,.05,.7));
    crew(1.2,i=>'danh',{t,cu:true});A.ba0.pose('nhay').put(0,h*1.05,2);const y=3.05+h*1.25;dep(0,y,2,t*.8,lerp(1.2,3.1,h));
    const cs=[0x8dffc4,0xff8fb4,0x6ee089,0x8fb6ff,0xffc070,0x7fe9ff,0xd49bff];[['co0',.5],['chin0',.4],['sau0',.1],['chin1',.4],['co1',.5],['ba1',.4],['sau1',.1]].forEach(([n,dx],i)=>{const p=A[n].group.position;if(t>.12+i*.05)set.bolt(i,[p.x+dx,1.55,p.z+.2],[0,y+.5,2],{seed:i+1+Math.floor(t*18)*3,w:.026+.03*h,k:7,c:cs[i],amp:.55});});
    set.halo(8,0,y+.5,-.6,3+h*3,0xffa050,.42+h*.2);set.halo(9,0,y+.5,2,1.2,0xffffff,2);set.fill.position.set(0,y+.3,2.6);set.fill.color.set(0xffc080);set.fill.intensity=14+h*26;set.fill.distance=24;
    set.embers(0,t,[0,2.6,2],[9,6,7],{sp:2.6,k:3.2,n:650});set.ring(0,0,.05,2,.5+((t*3)%1)*5,0xffc070,1.1*(1-(t*3)%1),{rx:Math.PI/2});
    set.spot(set.rimA,[-3,5,-6],[0,1.4,1],0xff9a4a,260,.9);set.spot(set.rimB,[3,5,-6],[0,1.4,1],BLUE,260,.9);stage.post.exposure=1.05;stage.post.sun=[0,y+.5,2];stage.post.kRay=.03+.04*h;set.spot(set.key,[1.5,2.4,8],[0,1.2,1.5],0xffd8b0,90,.8);stage.post.kStreak=.9;stage.post.streakTint=[1,.7,.4];}],
  // 15b. Cú dép cuối cùng.
  [44.1,45,(t,u)=>{
    dark();const k=easeIn(ramp(t,0,.5)),hit=t>.5;V(c.pos,lerp(-5.5,-7,u),lerp(4.5,8,u),2);V(c.look,0,lerp(9,15,k),23);fov(54,66);c.roll=-.1;c.focus=22;c.shake=.6+3*pulse(t,.5,.3);
    kingAt(hit?'dau':'danh',{k:1.8});kingLight(1.5);const a=[0,lerp(5,18,k),lerp(3,24,k)];if(!hit){dep(...a,t*2.2,9);set.halo(8,...a,16,0xffb060,1.5);}
    set.burst(1,t-.5,[0,18,24],{sp:34,k:9,size:.09,n:1000,life:1.2});set.halo(9,0,18,23,70*ramp(t,.48,.8),0xffe0b0,3.5*ramp(t,.48,.55));set.fill.position.set(0,hit?18:a[1],hit?20:a[2]);set.fill.color.set(0xffc080);set.fill.intensity=hit?6000:900;set.fill.distance=90;
    stage.post.flash=ease(ramp(t,.52,.72));stage.post.flashTint=[1,.98,.94];stage.post.zoomBlur=.08*k;stage.post.exposure=1.1;stage.post.fade=1-ramp(t,.8,.9);}],
  // 16. Tên phim.
  [45,49,(t,u)=>{
    space();setTitle(t);const w=blocks[0].userData.width;V(c.pos,lerp(-.5,.35,u),lerp(-.1,.05,u),(P?13.2:11.4)-t*.24);V(c.look,0,P?-.4:0,0);fov(35,50);c.focus=c.pos.z;c.aperture=.03;c.shake=1.5*pulse(t,.5,.22);
    const sw=lerp(-9,9,ramp(t,.5,2.6));set.spot(set.key,[sw,3.2,6],[sw*.6,0,0],0xffe6cc,85,.5);set.spot(set.rimA,[-8,5,-4],[0,0,0],0xff5a20,420,.9);set.spot(set.rimB,[8,5,-4],[0,0,0],0x4a86ff,340,.9);set.amb.intensity=.25;
    set.burst(1,t-.5,[0,-.6,.6],{sp:15,k:6,size:.03,n:900,life:2.2,g:3});set.embers(0,t,[0,0,1],[20,11,9],{sp:.55,k:5,n:800,size:.018});set.smoke(0,0,-1.8,-3.4,24,8,0x8a2a10,.6*ramp(t,.4,1.2));set.smoke(1,3,1.6,-4.4,22,8,0x24406e,.4);
    set.halo(0,0,0,-2.6,22,0xff6a28,.32*ramp(t,.45,.6)+.8*pulse(t,.5,.14));stage.post.kStreak=.7;stage.post.streakTint=[1,.5,.25];stage.post.flash=.5*pulse(t,.5,.07);stage.post.exposure=1.1*(1+.5*pulse(t,2,.2));stage.post.fade=1-ramp(t,3.7,3.95);}],
  // 17. Câu chốt: cả hẻm chụm đầu quanh một ổ cắm.
  [49,52.5,(t,u)=>{
    dark();V(c.pos,.15,lerp(.92,1,u),lerp(1.05,1.5,ease(u)));V(c.look,0,lerp(.93,1.04,u),-1.6);fov(39,58);c.focus=c.pos.z+lerp(.02,1.55,ease(ramp(t,.35,.75)));c.aperture=.03;
    [['chin0',-1.5],['co0',-.62],['ba0',.28],['sau0',1.45]].forEach(([n,x],i)=>A[n].pose(n==='sau0'?'dung':t<.5?'dung':i===2&&t>2.4?'kham':'oai').put(x*(P?.52:.8),0,-1.6-(i%2)*.4,{flip:i>2,rx:.05}));
    [['co1',-1.05],['chin1',1.05]].forEach(([n,x])=>A[n].pose('dung').put(x*(P?.55:.9),.32,-3));
    socket(.1,.56,-.02);const b=.8+.2*Math.sin(t*4);set.fill.position.set(.3,.95,.25);set.fill.color.set(0xb4ffd4);set.fill.intensity=3.4*b;set.spot(set.key,[-1.8,3,3.2],[0,1,-1.6],0xffc89a,15,.6);set.fill.distance=9;set.halo(0,.13,.68,.02,.5,0x6dffb0,.3*b);
    set.spot(set.rimA,[-2.2,3.6,-5.6],[0,1,-1.7],BLUE,85,.8);set.spot(set.rimB,[2.4,3.4,-5.4],[0,1,-1.7],0x8a7cff,50,.8);set.amb.intensity=.32;set.smoke(0,0,2,-6,10,5,0x2c4570,.4);set.rain.k.value=.75;
    stage.post.exposure=1.35;stage.post.fade=ramp(t,0,.3)*(1-ramp(t,3.1,3.45));}]
  ];
  const space=()=>{stage.post.lift=[.004,.001,.004];set.alley.visible=set.ground.visible=set.city.visible=set.rainMesh.visible=false;for(const b of set.bulbs)b.l.intensity=0;set.noAlley=true;V(c.pos,0,0,7);V(c.look,0,0,0);c.fov=40;for(const b of [0,1,2])set.halos[b].visible=false;set.sky.low.value.set(0x020206);set.sky.high.value.set(0x010103);S.fog.density=0;set.amb.intensity=.2;};
  // Dép cháy: thân dép, quầng lửa, đuôi lửa.
  const dep=(x,y,z,t,s)=>{A.dep.pose('DEP').put(x,y+.16*s,z,{rz:t*11,ry:t*5,s});set.halo(10,x,y+.15*s,z,1.7*s,0xff7a2a,.5);set.halo(11,x,y+.15*s,z,.8*s,0xffb060,.28);set.embers(3,t*1.6,[x,y,z-1*s],[1*s,.9*s,2.6*s],{sp:3,dir:[0,-.25,-1],k:2.6,n:260,size:.0075*s});};
  const seat=(()=>{const g=new THREE.Group(),m=new THREE.MeshStandardMaterial({color:0xc4312f,roughness:.35}),b=(x,y,z,w,h,d)=>{const q=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);q.position.set(x,y,z);q.castShadow=q.receiveShadow=true;g.add(q);};b(0,.42,0,.5,.05,.42);for(const [x,z] of [[-.19,-.16],[.19,-.16],[-.19,.16],[.19,.16]])b(x,.2,z,.05,.42,.05);S.add(g);set.all.push(g);return g;})();
  const stool=(x,z)=>{seat.visible=true;seat.position.set(x,0,z);};
  const wall=(()=>{const m=new THREE.Mesh(new THREE.BoxGeometry(.34,.9,.1),set.steelMat.clone());m.material.vertexColors=false;m.material.color.set(0x5b6168);S.add(m);set.all.push(m);return m;})();
  const socket=(x,y,z)=>{wall.visible=true;wall.position.set(x+.03,.45,z-.09);wall.scale.y=1.02;A.o.pose('SOCKET').put(x+.03,y-.02,z,{s:.95});};

  // ---------- chữ ----------
  const words=[
    [.5,2.6,(g,w,h,t)=>line(g,'HẺM 7 XIN GIỚI THIỆU',w/2,h*(P?.3:.13),P?38:40,t,2.1,{sp:.5})],
    [11.5,13,(g,w,h,t)=>{line(g,'CẢ HẺM CHỈ CÒN',w/2,h*(P?.42:.34),P?52:56,t,1.5,{sp:.42});big(g,'1%',w/2,h*(P?.53:.63),P?330:330,t,1.5,['#ffe0c0','#ff4a1c']);}],
    [28.25,29.5,(g,w,h,t)=>name(g,w,h,'CHÚ SÁU',t,'#6ee089')],[29.7,31,(g,w,h,t)=>name(g,w,h,'CÔ BA',t,'#ff8fb4')],[31.2,32.5,(g,w,h,t)=>name(g,w,h,'ÔNG CHÍN',t,'#8fb6ff')],[33,34.5,(g,w,h,t)=>name(g,w,h,'HẺM 7/1',t,'#7fe9ff',P?.2:.17)],
    [40.5,41,(g,w,h,t)=>big(g,'HẾT PIN',w/2,h*.5,P?250:300,t,.5,['#fff4e4','#ff8a4a'])],
    [42.5,43,(g,w,h,t)=>P?(big(g,'KHÔNG',w/2,h*.43,270,t,.5,['#fffaf0','#ffc46a']),big(g,'HẾT LÌ',w/2,h*.57,270,t,.5,['#fffaf0','#ffc46a'])):big(g,'KHÔNG HẾT LÌ',w/2,h*.5,300,t,.5,['#fffaf0','#ffc46a'])],
    [47,48.95,(g,w,h,t)=>line(g,'NGÀY HẾT PIN',w/2,h*(P?.7:.8),P?66:62,t,1.95,{sp:.62,c:'#ffb27a',font:'SairaB'})],
    [51.1,52.45,(g,w,h,t)=>line(g,'CHƠI NGAY TRÊN TRÌNH DUYỆT',w/2,h*(P?.2:.15),P?48:46,t,1.35,{sp:.3,font:'SairaB'})]
  ];
  const spaced=(g,s,x,y,px,sp)=>{let w=0;const a=[...s].map(ch=>{const q=g.measureText(ch).width;w+=q+px*sp;return q;});w-=px*sp;let X=x-w/2;[...s].forEach((ch,i)=>{g.fillText(ch,X,y);X+=a[i]+px*sp;});return w;};
  function line(g,s,x,y,px,t,L,{sp=.4,c='#fff3e2',font='SairaM'}={}){const a=ease(ramp(t,0,.35))*(1-ease(ramp(t,L-.3,L)));g.save();g.globalAlpha=a;g.font=`${px}px ${font}`;g.textBaseline='middle';let k=sp+t*.018,w;g.fillStyle='rgba(0,0,0,0)';w=spaced(g,s,x,y,px,k);if(w>stage.w*.9){px*=stage.w*.9/w;g.font=`${px}px ${font}`;}g.shadowColor='rgba(255,140,60,.6)';g.shadowBlur=px*.35;g.fillStyle=c;spaced(g,s,x,y,px,k);g.restore();}
  function big(g,s,x,y,px,t,L,[a,b]){g.save();g.font=`700 ${px}px SairaB`;const w=g.measureText(s).width;if(w>stage.w*.9)px*=stage.w*.9/w;g.translate(x,y);const k=1.16-.12*easeOut(t/.12)+t*.03;g.scale(k,k);g.font=`700 ${px}px SairaB`;g.textAlign='center';g.textBaseline='alphabetic';const q=g.createLinearGradient(0,-px*.4,0,px*.35);q.addColorStop(0,a);q.addColorStop(1,b);g.globalAlpha=ramp(t,0,.05)*(1-ramp(t,L-.14,L)*(L>1?1:0));g.shadowColor='rgba(255,80,20,.75)';g.shadowBlur=px*.22;g.fillStyle=q;g.fillText(s,0,px*.35);g.shadowBlur=0;g.fillText(s,0,px*.35);g.restore();}
  function name(g,w,h,s,t,col,yy=P?.76:.72){const x=w*(P?.09:.075),y=h*yy,k=ease(ramp(t,0,.22)),px=P?84:84;g.save();g.globalAlpha=k;g.fillStyle=col;g.fillRect(x,y-px*.42,6,px*.86*k);g.font=`700 ${px}px SairaB`;g.textBaseline='middle';g.shadowColor='rgba(0,0,0,.8)';g.shadowBlur=18;g.fillStyle='#fff6e8';let X=x+26+(1-k)*36;for(const ch of s){g.fillText(ch,X,y+4);X+=g.measureText(ch).width+px*(.08+t*.012);}g.restore();}
  function sub(g,w,h,d,T){const a=ramp(T,d.from-.05,d.from+.08)*(1-ramp(T,d.to-.1,d.to+.05));if(a<=0)return;const px=P?50:38;g.save();g.globalAlpha=a;g.font=`${px}px BVN`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.lineWidth=px*.2;g.strokeStyle='rgba(0,0,0,.72)';
    let rows=[d.text];if(g.measureText(d.text).width>w*.88){const q=d.text.split(' ');let best=1e9;for(let i=1;i<q.length;i++){const r=[q.slice(0,i).join(' '),q.slice(i).join(' ')],m=Math.max(...r.map(s=>g.measureText(s).width));if(m<best){best=m;rows=r;}}}
    if(d.key==='sau_o'){const y=h*(P?.86:.925),r=px*(P?2.6:2),q=g.createLinearGradient(0,y-r,0,y+r);q.addColorStop(0,'rgba(6,6,20,0)');q.addColorStop(.5,'rgba(6,6,20,.78)');q.addColorStop(1,'rgba(6,6,20,0)');g.fillStyle=q;g.fillRect(0,y-r,w,r*2);}
    g.fillStyle=d.who==='pin'?'#ffb9a0':'#fff';rows.forEach((s,i)=>{const y=h*(P?.86:.925)+(i-(rows.length-1)/2)*px*1.3;g.strokeText(s,w/2,y);g.fillText(s,w/2,y);});g.restore();}

  let talk=[],clipKey=-1;const ready=fetch(new URLSearchParams(location.search).get('thoai')==='en'?'dialog-en.json':'dialog.json').then(r=>r.json()).then(d=>talk=d.filter(x=>x.text));
  const find=T=>shots.find(s=>T>=s[0]-1e-6&&T<s[1]-1e-6)||shots.at(-1);
  return {length:LENGTH,
    async prepare(f){await ready;const T=f/FPS;if(T>=41.5&&T<42.5){const u=T-41.5,n=u<.34?0:u<.62?1:2,k=Math.floor((u<.34?u:u<.62?u-.34:u-.62)*30)+(n===0?6:n===1?10:2);if(clipKey!==n*1000+k){set.screen.t.image.data.set(await clips(n,k));set.screen.t.needsUpdate=true;clipKey=n*1000+k;}}},
    frame(f,N){
      const T=f/FPS+1e-4,s=find(T),fast=s[1]-s[0]<1.2;
      stage.frame(T,1/FPS,N,now=>{const x=Math.min(now,s[1]-1e-4),t=x-s[0];stage.reset();set.clear();set.now=x;set.slow=1;set.noAlley=false;s[2](t,t/(s[1]-s[0]));set.apply(x);set.rain.t.value=x*set.slow+40;if(set.noAlley)for(const b of set.bulbs)b.l.intensity=0;},
      (g,w,h)=>{for(const [a,b,d] of words)if(T>=a&&T<b)d(g,w,h,T-a);for(const d of talk)sub(g,w,h,d,T);});
    }};
}
