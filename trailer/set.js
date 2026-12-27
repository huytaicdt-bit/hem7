// Bối cảnh: hẻm đêm mưa bằng khối, nhân vật pixel đắp nổi, trời giông, mưa, khói, tàn lửa.
import {THREE,rng,clamp,lerp,ease,ramp,noise} from './stage.js';
const lin=(r,g,b)=>new THREE.Color().setRGB(r/255,g/255,b/255,THREE.SRGBColorSpace);
const V3=(x,y,z)=>new THREE.Vector3(x,y,z);
export const PX=.0245; // một điểm ảnh nhân vật bằng 2,45 cm

// ---------- nhân vật ----------
// Từ một hình pixel dựng thành phù điêu hai mặt: điểm càng sâu trong thân càng nổi cao.
export function relief(spr,{px=PX,puff=1.5,max=5,strip=true,glow=null,glowK=4,back=.75}={}){
  const {w,h}=spr,src=spr.px,A=new Uint8Array(w*h),at=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&A[y*w+x];
  const dark=i=>{const v=src[i],r=v&255,g=v>>8&255,b=v>>16&255;return r*.3+g*.59+b*.11<34;};
  for(let i=0;i<w*h;i++)A[i]=src[i]>>>24?1:0;
  if(strip){const kill=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(at(x,y)&&dark(y*w+x)&&(!at(x-1,y)||!at(x+1,y)||!at(x,y-1)||!at(x,y+1)))kill.push(y*w+x);for(const i of kill)A[i]=0;}
  // Khoảng cách tới mép, hai lượt quét.
  const d=new Float32Array(w*h).fill(0),g=(x,y)=>x<0||y<0||x>=w||y>=h?0:d[y*w+x];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(at(x,y))d[y*w+x]=Math.min(g(x-1,y)+1,g(x,y-1)+1,g(x-1,y-1)+1.41,g(x+1,y-1)+1.41);
  for(let y=h-1;y>=0;y--)for(let x=w-1;x>=0;x--)if(at(x,y))d[y*w+x]=Math.min(d[y*w+x],g(x+1,y)+1,g(x,y+1)+1,g(x+1,y+1)+1.41,g(x-1,y+1)+1.41);
  const H=new Float32Array(w*h);for(let i=0;i<w*h;i++)if(A[i])H[i]=Math.min(max,Math.round(Math.sqrt(d[i])*puff*2)/2);
  const hh=(x,y)=>at(x,y)?H[y*w+x]:0;
  // Mặt lưng lấy màu ở hai mép mỗi hàng (tóc, áo) để nhìn từ sau không thấy mặt.
  const rear=[];for(let y=0;y<h;y++){const a=[];for(let x=0;x<w;x++)if(at(x,y))a.push(y*w+x);const e=a.length>8?[...a.slice(1,4),...a.slice(-4,-1)]:a;let R=0,G=0,Q=0;for(const i of e){const c=lin(src[i]&255,src[i]>>8&255,src[i]>>16&255);R+=c.r;G+=c.g;Q+=c.b;}const n=e.length||1;rear.push([R/n,G/n,Q/n]);}
  const mk=()=>({p:[],n:[],c:[],i:[]}),body=mk(),lit=mk();
  const quad=(m,a,b,c,e,n,col)=>{const k=m.p.length/3;m.p.push(...a,...b,...c,...e);for(let q=0;q<4;q++){m.n.push(...n);m.c.push(...col);}m.i.push(k,k+1,k+2,k,k+2,k+3);};
  const X=x=>(x-w/2)*px,Y=y=>(h-1-y)*px;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    if(!at(x,y))continue;
    const v=src[y*w+x],r=v&255,gr=v>>8&255,b=v>>16&255,c=lin(r,gr,b),k=glow?glow(r,gr,b,x,y,w,h):0,m=k?lit:body;
    const col=k?[c.r*k*glowK,c.g*k*glowK,c.b*k*glowK]:[c.r,c.g,c.b],z=H[y*w+x]*px,x0=X(x),x1=X(x+1),y1=Y(y),y0=Y(y+1);
    // Pháp tuyến mặt trước lấy theo độ dốc để ánh sáng lướt mềm trên thân.
    let nx=(hh(x-1,y)+hh(x-2,y)-hh(x+1,y)-hh(x+2,y))*.24,ny=(hh(x,y+1)+hh(x,y+2)-hh(x,y-1)-hh(x,y-2))*.24,l=Math.hypot(nx,ny,1);nx/=l;ny/=l;const nz=1/l;
    quad(m,[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z],[nx,ny,nz],col);
    const bk=k?[0,0,0]:rear[y].map(q=>q*back);quad(body,[x1,y0,-z],[x0,y0,-z],[x0,y1,-z],[x1,y1,-z],[nx,ny,-nz],bk);
    for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){
      const o=hh(x+dx,y+dy)*px;if(o>=z)continue;const inner=o>0;
      for(const s of [1,-1]){
        const a=s*o,e=s*z,q=s>0?col:bk,N=inner?[nx*.8+dx*.3,ny*.8-dy*.3,nz*s]:[dx,-dy,0];
        if(dx){const xx=dx>0?x1:x0;(dx*s>0)?quad(m,[xx,y0,e],[xx,y0,a],[xx,y1,a],[xx,y1,e],N,q):quad(m,[xx,y0,a],[xx,y0,e],[xx,y1,e],[xx,y1,a],N,q);}
        else{const yy=dy<0?y1:y0;(dy*s<0)?quad(m,[x0,yy,e],[x1,yy,e],[x1,yy,a],[x0,yy,a],N,q):quad(m,[x0,yy,a],[x1,yy,a],[x1,yy,e],[x0,yy,e],N,q);}
      }
    }
  }
  const geo=m=>{const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(m.p,3));o.setAttribute('normal',new THREE.Float32BufferAttribute(m.n,3));o.setAttribute('color',new THREE.Float32BufferAttribute(m.c,3));o.setIndex(m.i);return o;};
  return {body:geo(body),lit:lit.p.length?geo(lit):null};
}
// Vải và da hơi bóng nước mưa.
export const skin=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.42,metalness:.06,side:THREE.DoubleSide});
export const steel=new THREE.MeshStandardMaterial({vertexColors:true,roughness:.3,metalness:.35,side:THREE.DoubleSide});
const litMat=()=>new THREE.MeshBasicMaterial({vertexColors:true,side:THREE.DoubleSide});

export class Actor{
  constructor(sprites,prefix,opt={}){
    this.sprites=sprites;this.prefix=prefix;this.opt=opt;this.group=new THREE.Group();this.poses={};this.lit=litMat();this.now=null;
  }
  pose(name){
    if(this.now===name)return this;
    if(!this.poses[name]){
      const g=new THREE.Group(),r=relief(this.sprites[this.prefix+name],this.opt),b=new THREE.Mesh(r.body,this.opt.mat||skin);
      b.castShadow=b.receiveShadow=true;g.add(b);if(r.lit)g.add(new THREE.Mesh(r.lit,this.lit));
      g.position.y=this.opt.drop??-PX*2;this.poses[name]=g;this.group.add(g);
    }
    for(const k in this.poses)this.poses[k].visible=k===name;this.now=name;return this;
  }
  put(x,y,z,{ry=0,s=1,flip=false,rz=0,rx=0}={}){const g=this.group;g.visible=true;g.position.set(x,y,z);g.rotation.set(rx,ry,rz);g.scale.set(flip?-s:s,s,s);return this;}
  glow(k){this.lit.color.setScalar(k);return this;}
}

// ---------- khối ----------
class Boxes{
  constructor(){this.p=[];this.n=[];this.c=[];this.u=[];this.i=[];}
  // Hộp tâm (x, z), đáy y. ry xoay quanh trục đứng, rx nghiêng mái.
  box(x,y,z,w,h,d,col,{ry=0,rx=0,rz=0,shade=1}={}){
    const c=typeof col==='string'?new THREE.Color(col):col,m=new THREE.Matrix4().compose(V3(x,y+h/2,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz,'YXZ')),V3(1,1,1));
    const F=[[[1,0,0],[0,0,-1],[0,1,0],d,h,w],[[-1,0,0],[0,0,1],[0,1,0],d,h,w],[[0,1,0],[1,0,0],[0,0,-1],w,d,h],[[0,-1,0],[1,0,0],[0,0,1],w,d,h],[[0,0,1],[1,0,0],[0,1,0],w,h,d],[[0,0,-1],[-1,0,0],[0,1,0],w,h,d]];
    for(const [n,a,b,l,q,t] of F){
      const k=this.p.length/3,N=V3(...n).transformDirection(m);
      for(const [s,r] of [[-1,-1],[1,-1],[1,1],[-1,1]]){
        const P=V3(n[0]*t/2+a[0]*l/2*s+b[0]*q/2*r,n[1]*t/2+a[1]*l/2*s+b[1]*q/2*r,n[2]*t/2+a[2]*l/2*s+b[2]*q/2*r).applyMatrix4(m);
        this.p.push(P.x,P.y,P.z);this.n.push(N.x,N.y,N.z);this.c.push(c.r*shade,c.g*shade,c.b*shade);
        // Toạ độ vân theo mét, để vết ố tường không bị giãn.
        this.u.push((Math.abs(n[0])>.5?P.z:P.x)*.25,(Math.abs(n[1])>.5?P.z:P.y)*.25);
      }
      this.i.push(k,k+1,k+2,k,k+2,k+3);
    }
  }
  mesh(mat){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(this.p,3));g.setAttribute('normal',new THREE.Float32BufferAttribute(this.n,3));g.setAttribute('color',new THREE.Float32BufferAttribute(this.c,3));g.setAttribute('uv',new THREE.Float32BufferAttribute(this.u,2));g.setIndex(this.i);const m=new THREE.Mesh(g,mat);m.castShadow=m.receiveShadow=true;return m;}
}
function canvas(w,h,draw){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingEnabled=false;draw(x,w,h);return c;}
function tex(c,{repeat=false,pixel=true,srgb=true}={}){const t=new THREE.CanvasTexture(c);if(srgb)t.colorSpace=THREE.SRGBColorSpace;if(repeat)t.wrapS=t.wrapT=THREE.RepeatWrapping;t.magFilter=pixel?THREE.NearestFilter:THREE.LinearFilter;t.minFilter=THREE.LinearMipmapLinearFilter;t.anisotropy=8;return t;}
// Vân tường ố, giữ hạt vuông cho hợp với nhân vật.
function grime(){
  const R=rng(8);return tex(canvas(256,256,(x,w,h)=>{
    x.fillStyle='#e4e4e4';x.fillRect(0,0,w,h);
    for(let i=0;i<5200;i++){const v=170+R()*85|0;x.fillStyle=`rgba(${v},${v},${v},.5)`;x.fillRect(R()*w|0,R()*h|0,1+R()*3|0,1+R()*2|0);}
    for(let i=0;i<70;i++){const X=R()*w|0,Y=R()*h|0,L=20+R()*90|0;for(let j=0;j<L;j++){x.fillStyle=`rgba(40,34,44,${.22*(1-j/L)})`;x.fillRect(X+(R()<.1?1:0),(Y+j)%h,1+R()*3|0,1);}}
    for(let i=0;i<26;i++){const X=R()*w,Y=R()*h,q=5+R()*20;for(let j=0;j<60;j++){x.fillStyle='rgba(70,60,66,.14)';x.fillRect(X+(R()-.5)*q*2|0,Y+(R()-.5)*q|0,2,2);}}
  }),{repeat:true});
}
const soft=(()=>{let t;return()=>t||(t=tex(canvas(128,128,(x)=>{const g=x.createRadialGradient(64,64,0,64,64,64);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.25,'rgba(255,255,255,.42)');g.addColorStop(.6,'rgba(255,255,255,.09)');g.addColorStop(1,'rgba(255,255,255,0)');x.fillStyle=g;x.fillRect(0,0,128,128);}),{pixel:false}));})();
const FBM=`float h2(vec2 p){p=fract(p*vec2(127.1,311.7));p+=dot(p,p+34.5);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<5;i++){s+=a*vn(p);p=p*2.03+17.1;a*=.5;}return s;}`;

const ROWS=9,DZ=5.2,HALF=2.75; // chín cặp nhà, mỗi nhà rộng 5,2 m, lòng hẻm 5,5 m
export const rowZ=i=>-i*DZ;
export const ROWN=ROWS;

export function buildSet(stage,assets){
  const S=stage.scene,R=rng(77),set={power:new Float32Array(ROWS*2).fill(1),actors:{},t:{value:0}};
  const grit=grime();
  const wallMat=new THREE.MeshStandardMaterial({vertexColors:true,map:grit,roughness:.72,metalness:0});
  const metalMat=new THREE.MeshStandardMaterial({vertexColors:true,map:grit,roughness:.38,metalness:.45});
  const B=new Boxes(),M=new Boxes(),W=[],signs=[];
  const paints=['#7f8f86','#a88f6c','#6d7f95','#9b6f62','#8a87a0','#7d9a8c','#a57f7f','#6f7a6a','#94815f'];
  const names=['TẠP HÓA','XÔI CÔ BA','SỬA XE','KARAOKE','HỦ TIẾU','TIỆM NET','CẮT TÓC','BIDA','CƠM TẤM'],hues=['#ff4a6a','#ffb347','#38e0ff','#ff5ad0','#ffd23f','#5cff9a','#7f9dff','#ff7a3a','#fff0b0'];
  let sn=0;
  for(let i=0;i<ROWS;i++)for(const sd of [-1,1]){
    const z=rowZ(i)-DZ/2,fl=2+Math.floor(R()*2.4),fh=3.15,H=fl*fh+.5,back=R()*.35,x=sd*(HALF+back+2.5),c=new THREE.Color(paints[(i*2+(sd>0?1:0)*3+1)%9]).multiplyScalar(.8+R()*.4),f=sd*(HALF+back),id=i*2+(sd>0?1:0);
    B.box(x,0,z,5,H,DZ-.06,c);B.box(x-sd*.06,H,z,5.2,.22,DZ,c,{shade:.8});
    for(let k=1;k<fl+1;k++)B.box(f-sd*.02,k*fh-.12,z,.3,.2,DZ-.02,c,{shade:1.25});
    // Tầng trệt: cửa cuốn hoặc cửa mở, mái hiên sọc.
    const open=R()<.4,dw=3.3;
    if(!open)for(let q=0;q<17;q++)M.box(f-sd*(.02+q%2*.025),.05+q*.15,z,.05,.145,dw,q%2?'#5d6672':'#747e8a');
    W.push({x:f-sd*.03,y:open?1.35:2.78,z,w:dw,h:open?2.5:.24,sd,id,kind:open?2:3});
    B.box(f-sd*.06,0,z-dw/2-.12,.18,2.9,.2,c,{shade:.6});B.box(f-sd*.06,0,z+dw/2+.12,.18,2.9,.2,c,{shade:.6});
    const aw=['#b8323a','#23786c','#b97a22','#8b4d74','#345b9a'][Math.floor(R()*5)];
    for(let q=0;q<9;q++)B.box(f-sd*.62,2.82,z-dw/2+.2+q*dw/9,1.3,.05,dw/9,q%2?aw:'#d8ccb4',{rz:sd*.27});
    // Bảng hiệu đèn.
    if(R()<.78&&sn<16){signs.push({x:f-sd*.09,y:3.62,z,w:Math.min(3.6,2.2+R()*1.4),h:.72,sd,id,text:names[sn%9],hue:hues[(sn*2)%9],n:sn});M.box(f-sd*.04,3.2,z,.1,.86,3.8,'#22242c');sn++;}
    if(R()<.45){const y=4.3+R()*1.2,zz=z+(R()-.5)*3.6;M.box(f-sd*.55,y,zz,.9,1.5,.12,'#1b1d24');signs.push({x:f-sd*.55,y:y+.75,z:zz+.075,w:.8,h:1.38,face:1,id,text:['NET','PHỞ','ATM','WC','SIM','XÔI'][Math.floor(R()*6)],hue:hues[Math.floor(R()*9)],n:sn+50});}
    for(let k=1;k<fl;k++){
      const y=k*fh+.95;
      for(const o of [-1.25,1.25]){
        const on=R()<.74;W.push({x:f-sd*.035,y:y+.62,z:z+o,w:1.25,h:1.35,sd,id,kind:Math.floor(R()*2),dark:!on,hue:R()});
        for(const [a,b,w,h] of [[0,-.08,1.45,.1],[0,1.32,1.45,.1],[-.68,0,.1,1.4],[.68,0,.1,1.4],[0,0,.06,1.4]])B.box(f-sd*.08,y+b,z+o+a,.12,h,w,'#d6cfc0',{shade:.55});
      }
      // Ban công, lồng sắt, quần áo phơi, cục nóng máy lạnh.
      if(R()<.62){
        B.box(f-sd*.48,k*fh+.02,z,.98,.12,4.3,c,{shade:.7});
        for(let q=0;q<=20;q++)M.box(f-sd*.94,k*fh+.14,z-2.1+q*.21,.03,R()<.03?.7:.92,.03,'#39404c');
        M.box(f-sd*.94,k*fh+1.05,z,.05,.05,4.25,'#4a5260');
        if(R()<.5)for(let q=0;q<22;q++)M.box(f-sd*.94,k*fh+1.05,z-2.1+q*.2,.025,1.6,.025,'#2c323c');
        if(R()<.7)for(let q=0;q<5;q++){const h=.5+R()*.4;B.box(f-sd*.8,k*fh+2.05-h,z-1.7+q*.78,.04,h,.42,['#c94f57','#4f7fc9','#e6d9bf','#5aa06b','#b06bb8'][Math.floor(R()*5)]);}
        for(let q=0;q<3;q++)if(R()<.6){const zz=z-1.8+R()*3.6;B.box(f-sd*.75,k*fh+.14,zz,.26,.24,.26,'#a4553a');for(let l=0;l<7;l++)B.box(f-sd*.75+(R()-.5)*.4,k*fh+.36+R()*.35,zz+(R()-.5)*.4,.12,.12,.12,R()<.5?'#2f6b3a':'#3f8a4a');}
      }
      if(R()<.5){const zz=z+(R()<.5?-2.05:2.05);M.box(f-sd*.3,k*fh+.3,zz,.42,.62,.82,'#a9adb0');M.box(f-sd*.52,k*fh+.38,zz,.02,.46,.5,'#3a3f45');}
    }
    // Mái: bồn nước, ăng-ten.
    if(R()<.55){for(const [a,b] of [[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])M.box(x+a,H,z+b,.07,1,.07,'#4a5260');M.box(x,H+1,z,1.3,1.4,1.3,'#8b959e');}
    if(R()<.6){const ax=x-sd*1.4;M.box(ax,H,z+1,.05,2.6,.05,'#6a727c');for(let q=0;q<5;q++)M.box(ax,H+1.6+q*.2,z+1,.9-q*.13,.03,.03,'#6a727c');}
    // Đồ trước cửa: ghế nhựa, thùng xốp, chậu cây.
    for(let q=0;q<2+R()*3;q++){
      const zz=z+(R()-.5)*4,xx=f-sd*(.35+R()*.45),k=R();
      if(k<.5){const col=R()<.65?'#c4312f':'#2f63c4';for(const [a,b] of [[-.13,-.13],[.13,-.13],[-.13,.13],[.13,.13]])B.box(xx+a,0,zz+b,.05,.42,.05,col,{shade:.8});B.box(xx,.42,zz,.36,.05,.36,col);}
      else if(k<.75){B.box(xx,0,zz,.55,.38,.42,'#d9d4c8');B.box(xx,.38,zz,.58,.06,.45,'#c9c3b4');}
      else{B.box(xx,0,zz,.36,.34,.36,'#8d4a34');for(let l=0;l<14;l++)B.box(xx+(R()-.5)*.55,.34+R()*.7,zz+(R()-.5)*.55,.13,.13,.13,R()<.5?'#2a5f34':'#3b8145');}
    }
  }
  // Hai bức tường nhìn ra bãi trống đầu hẻm: cửa sổ, ống nước, đồng hồ điện, chữ phun quảng cáo.
  const front=[];
  for(const sd of [-1,1]){
    for(let k=0;k<4;k++){const w0=4+R()*2.5,x=sd*(HALF+5.35+k*6.2),H=(2+Math.floor(R()*3))*3.15,c=new THREE.Color(paints[(k*3+(sd>0?4:1))%9]).multiplyScalar(.75+R()*.35);B.box(x,0,-2.6-R()*1.2,6.1,H,5,c);B.box(x,H,-2.4,6.2,.22,5.4,c,{shade:.8});}
    const c=new THREE.Color(paints[sd>0?5:1]);for(let k=1;k<4;k++)B.box(sd*(HALF+2.7),k*3.15-.12,.02,5,.2,.16,c,{shade:1.2});
    M.box(sd*(HALF+.35),0,.1,.11,7,.11,'#8a9094');M.box(sd*(HALF+4.6),0,.1,.09,6,.09,'#7d8488');for(let q=0;q<3;q++)M.box(sd*(HALF+.95+q*.5),1.5,.12,.36,.5,.2,'#9aa0a2');
    for(const [a,b,on] of [[1.5,4.4,1],[3.6,4.4,0],[1.5,7.3,0],[3.6,7.3,1],[8.2,4.2,1],[14,4.4,1],[20,4,1]]){front.push([sd*(HALF+a),b,a>5?.45:.03,on,sd>0?1:0]);const z=a>5?.5:.06;B.box(sd*(HALF+a),b-.78,z,1.5,.1,.2,'#d6cfc0',{shade:.6});B.box(sd*(HALF+a),b+.7,z,1.5,.1,.2,'#d6cfc0',{shade:.6});}
  }
  // Cuối hẻm bít lại bằng tường thấp để thấy trời.
  B.box(0,0,rowZ(ROWS)-.4,7,2.3,.4,'#6d6a70');
  // Trụ điện và mớ dây.
  const poles=[];
  for(let i=0;i<5;i++){const sd=i%2?1:-1,x=sd*(HALF-.12),z=rowZ(i*2)-.2;poles.push([x,z,sd]);M.box(x,0,z,.24,8.6,.24,'#77736e');for(const y of [7.9,7.3,6.7])M.box(x-sd*.1,y,z,1.5,.1,.12,'#4c4a4c');M.box(x-sd*.28,4.6,z,.4,.6,.34,'#5b6168');M.box(x+.02,5.6,z+.24,.44,.7,.3,'#83888c');}
  const wire=[];
  const cable=(a,b,sag,r=.014)=>{const n=12,pts=[];for(let i=0;i<=n;i++){const k=i/n;pts.push(V3(lerp(a[0],b[0],k),lerp(a[1],b[1],k)-Math.sin(k*Math.PI)*sag,lerp(a[2],b[2],k)));}wire.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts),n,r,4));};
  for(let i=0;i<poles.length-1;i++){const [x,z]=poles[i],[X,Z]=poles[i+1];for(let q=0;q<19;q++){const y=6.3+R()*1.7;cable([x+(R()-.5)*1.3,y,z],[X+(R()-.5)*1.3,6.3+R()*1.7,Z],.35+R()*1.25,.009+R()*.017);}}
  for(const [x,z,sd] of poles){for(let q=0;q<15;q++)cable([x,5.9+R()*1.7,z],[(R()<.5?-1:1)*(HALF+.2),4+R()*4,z-5+R()*10],.2+R()*.7,.008+R()*.01);
    for(let q=0;q<7;q++){const r=.24+R()*.24;const g=new THREE.TorusGeometry(r,.014,4,18);g.rotateY(R()*.7-.35);g.translate(x-sd*.12+(R()-.5)*.3,5.5+R()*.9,z+.22+R()*.1);wire.push(g);}}
  const wg=merge(wire),wm=new THREE.Mesh(wg,new THREE.MeshStandardMaterial({color:0x0b0b10,roughness:.45}));wm.castShadow=true;
  const alley=set.alley=new THREE.Group();const bm=B.mesh(wallMat),mm=M.mesh(metalMat);alley.add(bm,mm,wm);S.add(alley);set.wires=wm;

  // Cửa sổ và cửa nhà: sáng tắt theo từng nhà qua mảng power.
  const atlas=tex(canvas(256,64,(x)=>{
    const paint=(o,f)=>{x.save();x.translate(o,0);f();x.restore();};
    paint(0,()=>{x.fillStyle='#ffc46a';x.fillRect(0,0,64,64);x.fillStyle='#ffe2a0';x.fillRect(8,0,48,26);x.fillStyle='#d98f48';for(let i=0;i<6;i++){x.fillRect(i*4,0,2,64);x.fillRect(62-i*4,0,2,64);}x.fillStyle='#8a5428';x.fillRect(24,40,16,24);x.fillRect(27,32,10,10);});
    paint(64,()=>{x.fillStyle='#ffd58a';x.fillRect(0,0,64,64);x.fillStyle='#fff3cf';x.fillRect(20,0,24,14);x.fillStyle='#b97a3c';for(let i=0;i<8;i++)x.fillRect(0,20+i*6,64,2);});
    paint(128,()=>{x.fillStyle='#ffce86';x.fillRect(0,0,64,64);x.fillStyle='#fff4d6';x.fillRect(4,3,56,7);for(let r=0;r<3;r++)for(let i=0;i<9;i++){x.fillStyle=['#d8584e','#4d9a8a','#e7b24c','#6a7ed0','#c98ab8'][(i*3+r*2)%5];x.fillRect(4+i*6.4,16+r*13,5,9);}x.fillStyle='#8a5a34';for(let r=0;r<4;r++)x.fillRect(2,26+r*13-13,60,2);});
    paint(192,()=>{x.fillStyle='#ffe9b8';x.fillRect(0,0,64,64);});
  }));
  const wp=[],wu=[],wd=[],wi=[];
  for(const w of W){const k=wp.length/3;for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){wp.push(w.x,w.y+b*w.h/2,w.z+a*w.w/2*w.sd);wu.push((w.kind+(a*.49+.5))/4,b*.5+.5);wd.push(w.id,w.dark?.03:1,w.hue??.5);}wi.push(k,k+2,k+1,k,k+3,k+2);}
  for(const [x,y,z,on,id] of front){const k=wp.length/3;for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){wp.push(x+a*.65,y+b*.7,z+.02);wu.push((a*.49+.5)/4,b*.5+.5);wd.push(id,on?1:.03,.3);}wi.push(k,k+1,k+2,k,k+2,k+3);}
  const winMat=new THREE.ShaderMaterial({uniforms:{map:{value:atlas},power:{value:set.power},gain:{value:1},fogColor:{value:new THREE.Color()},fogDensity:{value:.02}},side:THREE.DoubleSide,
    vertexShader:'attribute vec3 d;varying vec2 u;varying float p,h,z;uniform float power['+ROWS*2+'];void main(){u=uv;p=power[int(d.x+.5)]*d.y;h=d.z;vec4 m=modelViewMatrix*vec4(position,1.);z=-m.z;gl_Position=projectionMatrix*m;}',
    fragmentShader:'uniform sampler2D map;uniform float gain,fogDensity;uniform vec3 fogColor;varying vec2 u;varying float p,h,z;void main(){vec3 c=texture2D(map,u).rgb;c*=c;c=mix(c,c*vec3(.55,.9,1.35),step(.82,h));c=c*p*gain*1.9+vec3(.012,.016,.028);float f=1.-exp(-fogDensity*fogDensity*z*z);gl_FragColor=vec4(mix(c,fogColor,f),1.);}'});
  const wGeo=new THREE.BufferGeometry();wGeo.setAttribute('position',new THREE.Float32BufferAttribute(wp,3));wGeo.setAttribute('uv',new THREE.Float32BufferAttribute(wu,2));wGeo.setAttribute('d',new THREE.Float32BufferAttribute(wd,3));wGeo.setIndex(wi);
  const wins=new THREE.Mesh(wGeo,winMat);alley.add(wins);set.winMat=winMat;

  // Chữ đèn nê-ông.
  set.signs=signs.map(s=>{
    const w=Math.round(s.w*64),h=Math.round(s.h*64),t=tex(canvas(w,h,(x)=>{
      x.fillStyle='#05060c';x.fillRect(0,0,w,h);let z=s.face?h*.5:h*.78;x.textAlign='center';x.textBaseline='middle';
      do{x.font=`700 ${z}px SairaB`;z-=1;}while(x.measureText(s.text).width>w*.88);
      x.shadowColor=s.hue;x.shadowBlur=9;x.fillStyle=s.hue;x.fillText(s.text,w/2,h/2+h*.05);x.shadowBlur=0;x.fillStyle='rgba(255,255,255,.75)';x.fillText(s.text,w/2,h/2+h*.05);
      x.strokeStyle=s.hue;x.lineWidth=2.5;x.strokeRect(3,3,w-6,h-6);}),{pixel:false});
    const m=new THREE.Mesh(new THREE.PlaneGeometry(s.w,s.h),new THREE.MeshBasicMaterial({map:t}));m.position.set(s.x,s.y,s.z);if(!s.face)m.rotation.y=-s.sd*Math.PI/2;alley.add(m);return {...s,m};
  });

  // Chữ phun trên tường và cổng hẻm.
  const spray=(s,x,y,z,w,c,al=.7)=>{const t=tex(canvas(512,128,(g)=>{g.globalAlpha=al;g.fillStyle=c;let q=104;do{g.font=`700 ${q}px SairaB`;q-=2;}while(g.measureText(s).width>500);g.textAlign='center';g.textBaseline='middle';g.fillText(s,256,68);const e=rng(s.length);g.globalCompositeOperation='destination-out';for(let i=0;i<900;i++){g.globalAlpha=e()*.8;g.fillRect(e()*512|0,e()*128|0,2+e()*3,2);}}),{pixel:false});const m=new THREE.Mesh(new THREE.PlaneGeometry(w,w/4),new THREE.MeshStandardMaterial({map:t,transparent:true,roughness:.8,depthWrite:false}));m.position.set(x,y,z);m.receiveShadow=true;alley.add(m);};
  spray('KHOAN CẮT BÊ TÔNG',-HALF-2.6,2.25,.035,2.7,'#23315e');spray('CẤM ĐỔ RÁC',HALF+2.9,2.3,.035,2.6,'#a8262a');spray('BƠM VÁ XE',HALF+3,1.35,.035,1.9,'#2b2b38');spray('RÚT HẦM CẦU',-HALF-2.9,1.35,.035,2,'#5a2030');
  {const t=tex(canvas(768,128,(g)=>{g.fillStyle='#0f3f9a';g.fillRect(0,0,768,128);g.strokeStyle='#e8eefc';g.lineWidth=6;g.strokeRect(9,9,750,110);g.fillStyle='#fff';g.font='700 104px SairaB';g.textAlign='center';g.textBaseline='middle';g.fillText('HẺM 7',384,72);}),{pixel:false}),m=new THREE.Mesh(new THREE.PlaneGeometry(4.3,.72),new THREE.MeshBasicMaterial({map:t}));m.position.set(0,5.1,.19);alley.add(m);set.gate=m;
    const g=new Boxes();g.box(0,4.68,.08,4.5,.84,.18,'#30343c');for(const d of [-1,1]){g.box(d*(HALF-.12),0,.1,.13,5.5,.13,'#6b727a');g.box(d*2.45,5,.1,.6,.09,.09,'#6b727a');}g.box(0,5.6,.1,5.4,.08,.08,'#6b727a');alley.add(g.mesh(metalMat));}
  // Đèn treo giữa hẻm, mỗi hai nhà một bóng, cũng là nguồn sáng thật.
  set.bulbs=[];
  const bulbGeo=new THREE.SphereGeometry(.11,10,8);
  for(let i=0;i<5;i++){
    const z=rowZ(i*2)-3,m=new THREE.Mesh(bulbGeo,new THREE.MeshBasicMaterial({color:0xffc070})),l=new THREE.PointLight(0xffa850,0,17,1.7),g=halo(0xffa850,3);
    m.position.set((i%2?-.6:.6),4.55,z);l.position.set(m.position.x,4.35,z);g.position.copy(m.position);alley.add(m,g);S.add(l);
    set.bulbs.push({m,l,g,row:i*2});
  }
  // Mặt đường ướt.
  const roadTex=(()=>{const R=rng(3);return tex(canvas(512,512,(x,w,h)=>{x.fillStyle='#4a4a50';x.fillRect(0,0,w,h);for(let i=0;i<26000;i++){const v=48+R()*56|0;x.fillStyle=`rgb(${v},${v},${v+5})`;x.fillRect(R()*w|0,R()*h|0,2,2);}for(let i=0;i<9;i++){let a=R()*w,b=R()*h;x.fillStyle='#26262c';for(let j=0;j<170;j++){x.fillRect(a|0,b|0,2,2);a+=(R()-.5)*5;b+=R()*3;}}for(let i=0;i<7;i++){x.fillStyle='rgba(30,30,36,.5)';x.fillRect(R()*w|0,R()*h|0,40+R()*80|0,30+R()*60|0);}}),{repeat:true});})();
  roadTex.repeat.set(12,30);
  const road=new THREE.MeshStandardMaterial({map:roadTex,roughness:.5,metalness:0,color:0x8a8a94});
  road.onBeforeCompile=s=>{
    Object.assign(s.uniforms,stage.reflectU);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 wP;').replace('#include <begin_vertex>','#include <begin_vertex>\nwP=(modelMatrix*vec4(position,1.)).xyz;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 wP;uniform sampler2D tRef;uniform mat4 mRef;uniform float seed,time,wet;'+FBM+`
      vec2 drops(vec2 p,float t){vec2 s=vec2(0.);for(int k=0;k<2;k++){vec2 q=p*(3.2+float(k)*1.7)+float(k)*7.3,i=floor(q),f=fract(q)-.5;float r=h2(i+float(k)*3.1),ph=fract(t*(1.1+r*.7)+r*9.);vec2 o=f-(vec2(h2(i+4.2),h2(i+8.6))-.5)*.5;float d=length(o),w=sin((d-ph*.5)*62.)*exp(-pow((d-ph*.5)*17.,2.))*(1.-ph);s+=normalize(o+1e-4)*w;}return s;}`)
      .replace('#include <roughnessmap_fragment>',`float pud=smoothstep(.40,.60,fbm(wP.xz*.55+3.));float roughnessFactor=mix(.62,.12,pud*wet);diffuseColor.rgb*=mix(1.,.38,pud*wet);`)
      .replace('#include <opaque_fragment>',`{
        vec2 rj=vec2(h2(gl_FragCoord.xy+seed*31.7),h2(gl_FragCoord.yx*1.3+seed*57.1))-.5;float dist=length(cameraPosition-wP);
        vec2 rp=drops(wP.xz,time)*(.35+.65*pud);vec3 off=vec3(rp.x*.22+rj.x*mix(.6,.05,pud),0.,rp.y*.22+rj.y*mix(1.5,.16,pud));
        vec4 q=mRef*vec4(wP+off*min(1.,dist*.2),1.);vec3 rc=texture2D(tRef,q.xy/q.w).rgb;
        float fr=pow(1.-clamp(dot(normalize(cameraPosition-wP),vec3(0.,1.,0.)),0.,1.),3.);
        outgoingLight+=min(rc,vec3(14.))*mix(.1,.95,fr)*mix(.42,1.,pud)*wet;}
      #include <opaque_fragment>`);
  };
  const ground=new THREE.Mesh(new THREE.PlaneGeometry(160,400),road);ground.rotation.x=-Math.PI/2;ground.position.z=-120;ground.receiveShadow=true;S.add(ground);stage.noReflect.push(ground);set.ground=ground;

  // Trời giông và đường chân trời thành phố.
  const sky=new THREE.Mesh(new THREE.SphereGeometry(700,40,24),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{t:{value:0},low:{value:new THREE.Color(0x182338)},high:{value:new THREE.Color(0x04060c)},hot:{value:new THREE.Color(0xff3a18)},hotDir:{value:V3(0,.16,1).normalize()},hotK:{value:0},flash:{value:0}},
    vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
    fragmentShader:'varying vec3 d;uniform float t,hotK,flash;uniform vec3 low,high,hot,hotDir;'+FBM+`void main(){vec3 n=normalize(d);float e=max(n.y,0.);vec2 p=n.xz/(e+.22);float c=fbm(p*1.5+t*.03+fbm(p*2.6-t*.02)*1.6),c2=fbm(p*3.4+9.-t*.05);float cl=smoothstep(.28,.82,c*.7+c2*.35);
      vec3 o=mix(low,high,smoothstep(0.,.6,e))*(.35+1.1*cl);float q=max(dot(n,hotDir),0.);o+=hot*hotK*(pow(q,24.)*1.4+pow(q,5.)*.32)*(.25+1.5*cl);o+=vec3(.6,.72,1.)*flash*(.12+1.6*pow(cl,2.)*pow(max(dot(n,normalize(vec3(.25,.4,1.))),0.),3.));gl_FragColor=vec4(o,1.);}`}));
  sky.renderOrder=-10;S.add(sky);set.sky=sky.material.uniforms;
  const cityC=canvas(2048,256,(x,w,h)=>{
    const R=rng(41);x.clearRect(0,0,w,h);
    const tower=(X,W,H,c)=>{x.fillStyle=c;x.fillRect(X,h-H,W,H);for(let a=2;a<W-2;a+=4)for(let b=4;b<H-4;b+=5)if(R()<.2){x.fillStyle=R()<.75?'#c98a45':'#6fa0c8';x.fillRect(X+a,h-H+b,2,2);}};
    for(let i=0;i<150;i++)tower(R()*w|0,14+R()*30|0,30+R()*80|0,'#0c1220');
    // Hai toà tháp quen thuộc của thành phố, vẽ cách điệu.
    for(let i=0;i<9;i++)tower(640+i*4,64-i*8,96+i*16,'#0e1526');x.fillStyle='#0e1526';x.fillRect(671,0,2,60);
    for(let j=0;j<170;j++){const q=13+Math.sin(j/170*2.6)*15;x.fillStyle='#0e1526';x.fillRect(300-q/2,h-170+j,q,1);}x.fillRect(296,h-122,34,4);
  });
  const city=new THREE.Mesh(new THREE.CylinderGeometry(420,420,150,48,1,true,0,6.2832),new THREE.MeshBasicMaterial({map:tex(cityC),transparent:true,side:THREE.BackSide,fog:false,color:0xffffff}));city.position.y=60;city.renderOrder=-9;S.add(city);set.city=city;

  // ---------- mưa ----------
  const N=9000,rg=new THREE.InstancedBufferGeometry();rg.setAttribute('position',new THREE.Float32BufferAttribute([-1,0,0,1,0,0,1,1,0,-1,1,0],3));rg.setIndex([0,1,2,0,2,3]);
  const seed=new Float32Array(N*4),Q=rng(9);for(let i=0;i<N*4;i++)seed[i]=Q();rg.setAttribute('s',new THREE.InstancedBufferAttribute(seed,4));rg.instanceCount=N;
  const rain=new THREE.Mesh(rg,new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,uniforms:{t:{value:0},k:{value:1},c:{value:new THREE.Color(.5,.62,.85)},wind:{value:.6},box:{value:V3(16,12,26)},len:{value:.34}},
    vertexShader:`attribute vec4 s;uniform float t,wind,len;uniform vec3 box;varying float a;varying vec2 q;void main(){vec3 c=cameraPosition+vec3(0.,0.,0.);float v=11.+s.w*4.;vec3 p=vec3(s.x,s.y,s.z)*box;p.y-=t*v;p.x+=t*wind;p=mod(p-c,box)+c-box*.5;vec3 dir=normalize(vec3(-wind,v,0.));vec3 e=normalize(cameraPosition-p),r=normalize(cross(dir,e));float d=distance(cameraPosition,p);p+=dir*position.y*len*(.6+s.w)+r*position.x*(.0035+.0009*d);a=smoothstep(.5,2.,d)*(1.-smoothstep(9.,14.,d))*step(0.,p.y);q=position.xy;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
    fragmentShader:'uniform vec3 c;uniform float k;varying float a;varying vec2 q;void main(){float e=(1.-q.x*q.x)*sin(q.y*3.14);gl_FragColor=vec4(c*k*a*e*.55,1.);}'}));
  rain.frustumCulled=false;S.add(rain);stage.noReflect.push(rain);set.rain=rain.material.uniforms;set.rainMesh=rain;

  // ---------- khói, sáng, tàn lửa ----------
  const smokeMat=(blend)=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,blending:blend,uniforms:{t:{value:0},c:{value:new THREE.Color(1,1,1)},k:{value:1},s:{value:0},sc:{value:2}},side:THREE.DoubleSide,
    vertexShader:'varying vec2 u;varying float z;void main(){u=uv;vec4 m=modelViewMatrix*vec4(position,1.);z=-m.z;gl_Position=projectionMatrix*m;}',
    fragmentShader:'varying vec2 u;varying float z;uniform float t,k,s,sc;uniform vec3 c;'+FBM+'void main(){vec2 p=u*vec2(sc,sc*.6)+vec2(t*.07+s,s*3.1-t*.03);float n=fbm(p+fbm(p*1.7+t*.05)*1.1);vec2 e=u*2.-1.;float m=smoothstep(1.,.15,length(e));float a=smoothstep(.3,.95,n)*m*k*smoothstep(.4,3.,z);gl_FragColor=vec4(c*a*2.6,a);}'});
  set.smokes=[];
  for(let i=0;i<14;i++){const m=new THREE.Mesh(new THREE.PlaneGeometry(1,1),smokeMat(THREE.AdditiveBlending));m.material.uniforms.s.value=i*3.7;m.renderOrder=5;S.add(m);set.smokes.push(m);}
  set.smoke=(i,x,y,z,w,h,c,k,{ry=0,sc=2}={})=>{const m=set.smokes[i],u=m.material.uniforms;m.visible=k>0;m.position.set(x,y,z);m.scale.set(w,h,1);m.rotation.y=ry;u.c.value.set(c);u.k.value=k;u.sc.value=sc;u.t.value=set.t.value;return m;};
  function halo(c,s){const m=new THREE.Sprite(new THREE.SpriteMaterial({map:soft(),color:c,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));m.scale.setScalar(s);return m;}
  set.halos=[];for(let i=0;i<16;i++){const h=halo(0xffffff,1);S.add(h);set.halos.push(h);}
  set.halo=(i,x,y,z,s,c,k)=>{const h=set.halos[i];h.visible=k>0;h.position.set(x,y,z);h.scale.setScalar(s);h.material.color.set(c).multiplyScalar(k);return h;};
  // Chùm hạt: tàn lửa, tia lửa, bụi điện tử. Vị trí là hàm của thời gian nên quay lại khung nào cũng giống nhau.
  set.parts=[];
  for(let j=0;j<6;j++){
    const n=1400,g=new THREE.InstancedBufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3));g.setIndex([0,1,2,0,2,3]);const a=new Float32Array(n*4),r=rng(100+j);for(let i=0;i<n*4;i++)a[i]=r();g.setAttribute('s',new THREE.InstancedBufferAttribute(a,4));g.instanceCount=n;
    const m=new THREE.Mesh(g,new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{t:{value:0},mode:{value:0},o:{value:V3(0,0,0)},box:{value:V3(8,6,8)},dir:{value:V3(0,1,0)},sp:{value:8},c0:{value:new THREE.Color(0xffc070)},c1:{value:new THREE.Color(0xff3a10)},k:{value:4},size:{value:.014},life:{value:1.4},g:{value:5}},
      vertexShader:`attribute vec4 s;uniform float t,mode,sp,size,life,g;uniform vec3 o,box,dir;varying float a,h;
        void main(){vec3 p,v;float q=1.;h=s.w;
          if(mode<.5){p=vec3(s.x,s.y,s.z)*box;p+=dir*t*(.4+s.w)*sp;p.x+=sin(t*(1.+s.w*2.)+s.y*20.)*.25;p.z+=cos(t*(1.2+s.x)+s.w*20.)*.25;p=mod(p,box)-box*.5+o;q=.35+.65*abs(sin(t*(4.+s.x*9.)+s.w*40.));v=dir*sp;}
          else{float L=life*(.35+s.w*.65),u=t/L;float th=s.x*6.2832,z=s.y*2.-1.,r=sqrt(1.-z*z);v=vec3(r*cos(th),z,r*sin(th))*sp*(.25+s.z)+dir*sp*.6;float dr=(1.-exp(-1.7*t))/1.7;p=o+v*dr+vec3(0.,-g*t*t*.5,0.);if(p.y<.02)p.y=.02;q=t<0.||u>1.?0.:(1.-u);v=v*exp(-1.7*t)+vec3(0.,-g*t,0.);}
          a=q;vec4 m=viewMatrix*vec4(p,1.);vec3 vv=(viewMatrix*vec4(v,0.)).xyz;vec2 d=length(vv.xy)>.001?normalize(vv.xy):vec2(0.,1.);float st=mode<.5?1.:1.+min(length(vv)*.35,7.);vec2 c=vec2(-d.y,d.x)*position.x+d*position.y*st;m.xy+=c*size*(.5+s.z)*step(.001,q)*smoothstep(.7,1.7,-m.z);gl_Position=projectionMatrix*m;}`,
      fragmentShader:'uniform vec3 c0,c1;uniform float k;varying float a,h;void main(){gl_FragColor=vec4(mix(c1,c0,a*a)*k*a*(.4+h),1.);}'}));
    m.frustumCulled=false;m.renderOrder=6;S.add(m);set.parts.push(m);
  }
  set.embers=(i,t,o,box,{sp=.5,dir=[0,1,0],k=4,size=.014,c0=0xffc070,c1=0xff3a10,n=500}={})=>{const m=set.parts[i],u=m.material.uniforms;m.visible=true;m.geometry.instanceCount=n;u.mode.value=0;u.t.value=t+50;u.o.value.set(...o);u.box.value.set(...box);u.sp.value=sp;u.dir.value.set(...dir);u.k.value=k;u.size.value=size;u.c0.value.set(c0);u.c1.value.set(c1);};
  set.burst=(i,t,o,{sp=9,dir=[0,.4,0],k=10,size=.016,life=1.3,g=6,c0=0xffe0a0,c1=0xff4a10,n=700}={})=>{const m=set.parts[i],u=m.material.uniforms;m.visible=t>=0&&t<life;m.geometry.instanceCount=n;u.mode.value=1;u.t.value=t;u.o.value.set(...o);u.sp.value=sp;u.dir.value.set(...dir);u.k.value=k*.24;u.size.value=size;u.life.value=life;u.g.value=g;u.c0.value.set(c0);u.c1.value.set(c1);};
  // Tia sét: dải gấp khúc phát sáng nối hai điểm.
  set.bolts=[];for(let i=0;i<10;i++){const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(64*3),3));const ix=[];for(let j=0;j<31;j++)ix.push(j*2,j*2+1,j*2+2,j*2+1,j*2+3,j*2+2);g.setIndex(ix);const m=new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,transparent:true,depthWrite:false,fog:false}));m.frustumCulled=false;S.add(m);set.bolts.push(m);}
  set.bolt=(i,a,b,{seed=1,amp=.5,w=.03,c=0x9fd0ff,k=6}={})=>{
    const m=set.bolts[i],P=m.geometry.attributes.position,r=rng(seed*977+i*31),A=V3(...a),D=V3(...b).sub(A),L=D.length(),cam=stage.camera.position;m.visible=k>0;m.material.color.set(c).multiplyScalar(k);
    const s1=V3(r()-.5,r()-.5,r()-.5).cross(D).normalize(),s2=s1.clone().cross(D).normalize();let ox=0,oy=0;
    for(let j=0;j<32;j++){const q=j/31,e=Math.sin(q*Math.PI);ox=ox*.72+(r()-.5)*amp;oy=oy*.72+(r()-.5)*amp;const p=A.clone().addScaledVector(D,q).addScaledVector(s1,ox*e*L*.11).addScaledVector(s2,oy*e*L*.11),n=D.clone().cross(cam.clone().sub(p)).normalize().multiplyScalar(w*(.4+r()*.8));P.setXYZ(j*2,p.x+n.x,p.y+n.y,p.z+n.z);P.setXYZ(j*2+1,p.x-n.x,p.y-n.y,p.z-n.z);}
    P.needsUpdate=true;return m;};
  // Vòng sóng: tiếng còi, bụi đất, sóng phát.
  set.rings=[];for(let i=0;i<8;i++){const m=new THREE.Mesh(new THREE.RingGeometry(.93,1,72),new THREE.MeshBasicMaterial({color:0xffffff,side:THREE.DoubleSide,transparent:true,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));S.add(m);set.rings.push(m);}
  set.ring=(i,x,y,z,s,c,k,{rx=0,ry=0}={})=>{const m=set.rings[i];m.visible=k>.002;m.position.set(x,y,z);m.scale.setScalar(Math.max(.001,s));m.rotation.set(rx,ry,0);m.material.color.set(c).multiplyScalar(k);};
  // Chùm sáng đèn pha.
  const coneMat=()=>new THREE.ShaderMaterial({transparent:true,depthWrite:false,side:THREE.DoubleSide,blending:THREE.AdditiveBlending,uniforms:{c:{value:new THREE.Color(1,1,1)},k:{value:1}},vertexShader:'varying vec3 n,e;varying float y;void main(){y=uv.y;vec4 m=modelViewMatrix*vec4(position,1.);n=normalize(normalMatrix*normal);e=normalize(-m.xyz);gl_Position=projectionMatrix*m;}',fragmentShader:'varying vec3 n,e;varying float y;uniform vec3 c;uniform float k;void main(){float f=pow(abs(dot(normalize(n),normalize(e))),1.6);gl_FragColor=vec4(c*k*f*pow(y,2.2),1.);}'});
  set.cones=[];for(let i=0;i<6;i++){const g=new THREE.CylinderGeometry(.04,1,1,40,1,true);g.translate(0,-.5,0);const m=new THREE.Mesh(g,coneMat());S.add(m);set.cones.push(m);}
  set.cone=(i,a,dir,len,rad,c,k)=>{const m=set.cones[i];m.visible=k>0;m.position.set(...a);m.quaternion.setFromUnitVectors(V3(0,-1,0),V3(...dir).normalize());m.scale.set(rad,len,rad);m.material.uniforms.c.value.set(c);m.material.uniforms.k.value=k;};

  // ---------- đèn phim ----------
  set.amb=new THREE.HemisphereLight(0x35507a,0x0a0a12,.6);S.add(set.amb);
  set.key=new THREE.SpotLight(0xffffff,0,0,.6,.6,1.2);set.key.castShadow=true;set.key.shadow.mapSize.set(2048,2048);set.key.shadow.bias=-.0006;set.key.shadow.normalBias=.03;set.key.shadow.radius=4;S.add(set.key,set.key.target);
  set.rimA=new THREE.SpotLight(0xffffff,0,0,.8,.7,1.2);set.rimB=new THREE.SpotLight(0xffffff,0,0,.8,.7,1.2);S.add(set.rimA,set.rimA.target,set.rimB,set.rimB.target);
  set.fill=new THREE.PointLight(0xffffff,0,30,1.6);S.add(set.fill);set.storm=new THREE.DirectionalLight(0xa9c4ff,0);S.add(set.storm,set.storm.target);
  set.spot=(l,p,to,c,k,ang=.6)=>{l.position.set(...p);l.target.position.set(...to);l.target.updateMatrixWorld();l.color.set(c);l.intensity=k;l.angle=ang;if(l.castShadow){l.shadow.camera.near=.5;l.shadow.camera.far=60;}};

  // ---------- diễn viên và đạo cụ ----------
  const Sp=assets.sprites,hot=(r,g,b)=>r>215&&g<150&&b<120?1:0;
  const bright=(r,g,b)=>r>240&&g>200&&b<200&&r-b>60?1:0;
  const A=set.actors;
  for(const [n,id] of [['ba','1'],['co','2'],['sau','3'],['chin','4']])for(const s of [0,1])A[n+s]=new Actor(Sp,`${id}${s}.`,{});
  // Đèn pha xe của Chú Sáu.
  for(const s of [0,1])A['sau'+s].opt={glow:(r,g,b,x,y,w)=>x>w*.72&&r>235&&g>190?1:0,glowK:7};
  A.king=new Actor(Sp,'KING.',{px:.085,max:7,puff:1.3,mat:steel,drop:0,back:.25,glow:(r,g,b,x,y,w,h)=>{const u=x/w,v=y/h;if(u>.395&&u<.605&&v>.1&&v<.345&&r>200&&g<215)return 1.5;if(u>.42&&u<.58&&v>.4&&v<.68&&r>230&&g<140)return 1;return 0;},glowK:6});
  A.king.pose('dung');
  A.vua=new Actor(Sp,'',{px:.07,mat:steel,drop:0,glow:hot,glowK:5});
  for(let i=0;i<7;i++)A['bo'+i]=new Actor(Sp,'',{px:.034,mat:steel,drop:0,glow:hot,glowK:5});
  for(let i=0;i<4;i++)A['khien'+i]=new Actor(Sp,'',{px:.03,mat:steel,drop:0,glow:hot,glowK:5});
  for(let i=0;i<6;i++)A['drone'+i]=new Actor(Sp,'',{px:.026,mat:steel,drop:0,glow:(r,g,b)=>hot(r,g,b)||(b>140&&g>200&&r<150?1:0),glowK:5});
  A.trau=new Actor(Sp,'',{px:.036,mat:steel,drop:0,max:9,puff:1.9,glow:(r,g,b)=>hot(r,g,b)||(g>180&&r<140&&b<160?1:0),glowK:5});
  A.loa=new Actor(Sp,'',{px:.02,drop:0,max:9,puff:2.2});A.cu=new Actor(Sp,'',{px:.02,drop:0,glow:(r,g,b)=>g>200&&r<150?1:0,glowK:5});A.dep=new Actor(Sp,'',{px:.0135,drop:-12*.0135,max:2,puff:1});A.may=new Actor(Sp,'PHONE.',{px:.02,drop:0,glow:(r,g,b,x,y,w,h)=>r>200&&g<190&&x>8&&x<44&&y>12&&y<60?1:0,glowK:3});A.may2=new Actor(Sp,'PHONE.',{px:.02,drop:0,glow:(r,g,b,x,y)=>g>200&&x>8&&x<44&&y>12&&y<60?1:0,glowK:3});A.o=new Actor(Sp,'',{px:.0065,drop:0,max:2,strip:false,glow:(r,g,b)=>g>200&&r<150?1.6:r>190?.16:0,glowK:2.4});
  for(const k in A)S.add(A[k].group);
  // Màn hình phát cảnh chơi thật.
  set.screen=(()=>{const t=new THREE.DataTexture(new Uint8Array(360*640*4),360,640,THREE.RGBAFormat);t.colorSpace=THREE.SRGBColorSpace;t.magFilter=THREE.NearestFilter;t.minFilter=THREE.LinearFilter;t.flipY=true;
    const g=new THREE.Group(),scr=new THREE.Mesh(new THREE.PlaneGeometry(.9,1.6),new THREE.MeshBasicMaterial({map:t})),m=new Boxes();
    m.box(0,-.88,-.05,1.04,1.76,.08,'#20232c');m.box(0,-.84,-.006,.96,.04,.02,'#3a4050');const b=m.mesh(metalMat);scr.position.z=.012;g.add(b,scr);S.add(g);return {g,t,scr};})();
  set.all=[...set.smokes,...set.halos,...set.parts,...set.bolts,...set.rings,...set.cones,set.screen.g,...Object.values(A).map(a=>a.group)];
  set.steelMat=metalMat;
  // Trạng thái mặc định trước mỗi lần đặt cảnh.
  set.clear=()=>{
    for(const o of set.all)o.visible=false;alley.visible=true;ground.visible=true;city.visible=true;rain.visible=true;set.wires.visible=true;
    set.power.fill(1);set.bulbK=1;set.rain.k.value=1;set.rain.wind.value=.6;set.rain.len.value=.34;
    set.sky.low.value.set(0x182338);set.sky.high.value.set(0x04060c);set.sky.hotK.value=0;set.sky.flash.value=0;set.sky.hot.value.set(0xff3a18);
    S.fog.color.set(0x070a14);S.fog.density=.022;stage.reflectU.wet.value=1;set.city.material.color.setScalar(1);
    set.amb.color.set(0x35507a);set.amb.groundColor.set(0x0a0a12);set.amb.intensity=.6;for(const l of [set.key,set.rimA,set.rimB,set.fill,set.storm])l.intensity=0;set.winMat.uniforms.gain.value=1;
    for(const k in A)A[k].glow(1);
  };
  // Áp công suất điện vào bóng đèn, bảng hiệu, cửa sổ.
  set.apply=t=>{
    set.t.value=t;set.sky.t.value=t;set.rain.t.value=t+40;const w=set.winMat.uniforms;w.fogColor.value.copy(S.fog.color);w.fogDensity.value=S.fog.density;
    for(const b of set.bulbs){const p=(set.power[b.row]+set.power[b.row+1])/2*set.bulbK,on=p>.01;b.m.material.color.set(0xffc070).multiplyScalar(.02+p*7);b.l.intensity=p*26;b.g.visible=on;b.g.material.color.set(0xffa850).multiplyScalar(p*.34);}
    set.gate.material.color.setScalar(.03+(set.power[0]+set.power[1])*.8);
    for(const s of set.signs){const p=set.power[s.id]*(s.n%5===2?(noise(t*13,s.n)>-.35?1:.25):1);s.m.material.color.setScalar(p*2.4+.015);}
  };
  set.lightning=(k,dir=[-.4,1,.3],c=0xa9c4ff)=>{set.storm.position.set(dir[0]*30,dir[1]*30,dir[2]*30);set.storm.color.set(c);set.storm.intensity=k*5;set.sky.flash.value=k;};
  set.clear();return set;
}
function merge(list){
  const p=[],n=[],ix=[];for(const g of list){const k=p.length/3,P=g.attributes.position.array,N=g.attributes.normal.array,I=g.index.array;for(let i=0;i<P.length;i++){p.push(P[i]);n.push(N[i]);}for(let i=0;i<I.length;i++)ix.push(I[i]+k);}
  const o=new THREE.BufferGeometry();o.setAttribute('position',new THREE.Float32BufferAttribute(p,3));o.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));o.setIndex(ix);return o;
}
// Tên phim dựng bằng khối kim loại: chữ được chấm thành ô vuông rồi đắp khối vát cạnh.
export function voxelText(text,{font='700 34px SairaB',cell=.1,depth=.34,gap=.985}={}){
  const c=document.createElement('canvas'),x=c.getContext('2d',{willReadFrequently:true});x.font=font;const w=Math.ceil(x.measureText(text).width)+6,h=Math.ceil(parseInt(font.split(' ')[1])*1.7);c.width=w;c.height=h;x.font=font;x.textBaseline='alphabetic';x.fillStyle='#fff';x.fillText(text,3,h*.76);
  const d=x.getImageData(0,0,w,h).data,cells=[];for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(d[(j*w+i)*4+3]>118)cells.push([i,j]);
  const g=new THREE.BoxGeometry(cell*gap,cell*gap,depth),m=new THREE.InstancedMesh(g,new THREE.MeshStandardMaterial({color:0xffffff,roughness:.28,metalness:.85}),cells.length);
  let x0=1e9,x1=0,y0=1e9,y1=0;for(const [i,j] of cells){x0=Math.min(x0,i);x1=Math.max(x1,i);y0=Math.min(y0,j);y1=Math.max(y1,j);}
  m.userData.home=cells.map(([i,j])=>[(i-(x0+x1)/2)*cell,(h*.76-j)*cell]);m.userData.width=(x1-x0+1)*cell;m.userData.top=(h*.76-y0)*cell;m.castShadow=m.receiveShadow=true;m.frustumCulled=false;return m;
}
