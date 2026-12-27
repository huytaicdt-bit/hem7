// Phim trường: máy quay có khẩu độ và cửa trập thật (gộp nhiều mẫu mỗi khung), mặt đường ướt phản chiếu, xử lý màu điện ảnh.
import * as THREE from './lib/three.module.min.js';
export {THREE};

export const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v));
export const lerp=(a,b,k)=>a+(b-a)*k;
export const ease=k=>{k=clamp(k);return k*k*(3-2*k);};
export const easeIn=k=>{k=clamp(k);return k*k*k;};
export const easeOut=k=>{k=1-clamp(k);return 1-k*k*k;};
export const ramp=(t,a,b)=>clamp((t-a)/(b-a));
export const pulse=(t,at,fall)=>t<at?0:Math.exp(-(t-at)/fall);
export function rng(seed){let s=seed>>>0;return()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};}
// Nhiễu trơn một chiều cho máy quay cầm tay.
const NT=(()=>{const r=rng(5);return Array.from({length:512},()=>r()*2-1);})();
export const noise=(t,k=0)=>{const x=t+k*37.7,i=Math.floor(x),f=x-i,u=f*f*(3-2*f);return lerp(NT[i&511],NT[(i+1)&511],u);};

const QUAD=new THREE.PlaneGeometry(2,2),FLAT=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
const VS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
const pass=(fs,uniforms,extra={})=>new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:'varying vec2 v;'+fs,uniforms,depthTest:false,depthWrite:false,...extra});

export class Stage{
  constructor(canvas,w,h){
    this.w=w;this.h=h;
    const g=this.gl=new THREE.WebGLRenderer({canvas,antialias:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});
    g.setSize(w,h,false);g.toneMapping=THREE.NoToneMapping;g.outputColorSpace=THREE.LinearSRGBColorSpace;
    g.shadowMap.enabled=true;g.shadowMap.type=THREE.PCFSoftShadowMap;g.shadowMap.autoUpdate=false;g.autoClear=true;
    this.scene=new THREE.Scene();this.camera=new THREE.PerspectiveCamera(35,w/h,.05,900);this.mirror=new THREE.PerspectiveCamera(35,w/h,.05,900);
    this.scene.fog=new THREE.FogExp2(0x070a14,.02);this.mirror.matrixAutoUpdate=true;
    const rt=(a,b,type=THREE.HalfFloatType,depth=false)=>new THREE.WebGLRenderTarget(Math.max(1,a|0),Math.max(1,b|0),{type,depthBuffer:depth,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,generateMipmaps:false});
    this.hdr=rt(w,h,THREE.HalfFloatType,true);this.acc=rt(w,h,THREE.FloatType);this.ref=rt(w/2,h/2,THREE.HalfFloatType,true);
    this.down=[];this.up=[];for(let i=0,a=w/2,b=h/2;i<7;i++,a/=2,b/=2){this.down.push(rt(a,b));this.up.push(rt(a,b));}
    this.st=[rt(w/4,h/4),rt(w/4,h/4)];this.ray=[rt(w/4,h/4),rt(w/4,h/4)];
    this.quad=new THREE.Mesh(QUAD);this.quad.frustumCulled=false;this.qs=new THREE.Scene();this.qs.add(this.quad);
    const T=v=>({value:v});
    this.mAdd=pass('uniform sampler2D t;uniform float k;void main(){vec3 c=texture2D(t,v).rgb;gl_FragColor=vec4(min(c,vec3(60.))*k,1.);}',{t:T(null),k:T(1)},{blending:THREE.CustomBlending,blendSrc:THREE.OneFactor,blendDst:THREE.OneFactor,blendEquation:THREE.AddEquation,transparent:true});
    this.mDown=pass(`uniform sampler2D t;uniform vec2 p;uniform float first;
      vec3 s(float x,float y){vec3 c=texture2D(t,v+vec2(x,y)*p).rgb;if(first>.5){float l=max(c.r,max(c.g,c.b));c*=smoothstep(.55,1.6,l);c/=1.+l*.06;}return c;}
      void main(){vec3 c=s(0.,0.)*.125;c+=(s(-2.,-2.)+s(2.,-2.)+s(-2.,2.)+s(2.,2.))*.03125;c+=(s(0.,-2.)+s(0.,2.)+s(-2.,0.)+s(2.,0.))*.0625;c+=(s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.))*.125;gl_FragColor=vec4(c,1.);}`,{t:T(null),p:T(new THREE.Vector2()),first:T(0)});
    this.mUp=pass(`uniform sampler2D t,b;uniform vec2 p;uniform float k;vec3 s(float x,float y){return texture2D(t,v+vec2(x,y)*p).rgb;}
      void main(){vec3 c=s(0.,0.)*4.+(s(-1.,0.)+s(1.,0.)+s(0.,-1.)+s(0.,1.))*2.+s(-1.,-1.)+s(1.,-1.)+s(-1.,1.)+s(1.,1.);gl_FragColor=vec4(texture2D(b,v).rgb+c/16.*k,1.);}`,{t:T(null),b:T(null),p:T(new THREE.Vector2()),k:T(1)});
    // Vệt sáng ngang của ống kính anamorphic.
    this.mStreak=pass(`uniform sampler2D t;uniform float p,first;void main(){vec3 c=vec3(0.);float w=0.;for(int i=-7;i<=7;i++){float f=float(i),g=exp(-f*f/18.);vec3 q=texture2D(t,v+vec2(f*p,0.)).rgb;if(first>.5){float l=max(q.r,max(q.g,q.b));q*=smoothstep(1.2,5.,l);}c+=q*g;w+=g;}gl_FragColor=vec4(c/w,1.);}`,{t:T(null),p:T(0),first:T(0)});
    this.mRay=pass(`uniform sampler2D t;uniform vec2 sun;uniform float step_;void main(){vec3 c=vec3(0.);float w=0.;vec2 d=(sun-v)*step_;for(int i=0;i<16;i++){float g=1.-float(i)/22.;c+=texture2D(t,v+d*float(i)/16.).rgb*g;w+=g;}gl_FragColor=vec4(c/w,1.);}`,{t:T(null),sun:T(new THREE.Vector2(.5,.5)),step_:T(.3)});
    this.mOut=pass(`uniform sampler2D t,bloom,streak,ray,text;uniform vec2 res;uniform float time,exposure,kBloom,kStreak,kRay,fade,flash,ca,vig,grain,sat,contrast,textK,warmK,zoomBlur;uniform vec3 lift,gain,streakTint,flashTint;
      float h(vec2 p){p=fract(p*vec2(443.897,441.423));p+=dot(p,p.yx+19.19);return fract((p.x+p.y)*p.x);}
      vec3 aces(vec3 x){x=mat3(.59719,.076,.0284,.35458,.90834,.13383,.04823,.01566,.83777)*x;vec3 a=x*(x+.0245786)-.000090537,b=x*(.983729*x+.432951)+.238081;return clamp(mat3(1.60475,-.10208,-.00327,-.53108,1.10813,-.07276,-.07367,-.00605,1.07602)*(a/b),0.,1.);}
      vec3 look(vec2 u){vec2 d=(u-.5)*ca*dot(u-.5,u-.5);return vec3(texture2D(t,u+d).r,texture2D(t,u).g,texture2D(t,u-d).b);}
      void main(){vec2 u=v;vec3 c=vec3(0.);
        if(zoomBlur>.001){for(int i=0;i<12;i++)c+=look(.5+(u-.5)*(1.-zoomBlur*float(i)/12.));c/=12.;}else c=look(u);
        vec3 b=texture2D(bloom,u).rgb;
        // Bụi trên mặt kính bắt sáng quanh các nguồn chói.
        float dirt=.75+.5*smoothstep(.45,.9,h(floor(u*vec2(46.,20.)*1.7))*h(floor(u*vec2(19.,9.))));
        c=c+b*kBloom*dirt+texture2D(streak,u).rgb*streakTint*kStreak+texture2D(ray,u).rgb*kRay;
        c*=exposure*(1.+flash*flash*5.);float vg=1.-vig*pow(length((u-.5)*vec2(1.05,.92))*1.35,2.6);c*=max(vg,0.);
        c=aces(c*1.15);
        float l=dot(c,vec3(.2126,.7152,.0722));
        c+=lift*(1.-l)*(1.-l)*.5;c*=mix(vec3(1.),gain,smoothstep(.05,.8,l));c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,sat);
        c=clamp(c,0.,1.);c=mix(c,c*c*(3.-2.*c),contrast);
        c=1.-(1.-c)*(1.-flashTint*flash*flash*flash);c*=fade;
        vec4 x=texture2D(text,u);c=c*(1.-x.a*textK)+x.rgb*textK;
        c=pow(max(c,0.),vec3(1./2.2));
        float n=h(u*res*.5+fract(time*7.13)*97.)+h(u*res+fract(time*3.77)*61.)-1.;c+=n*grain*(.35+.65*(1.-l));
        gl_FragColor=vec4(c,1.);}`,
      {t:T(null),bloom:T(null),streak:T(null),ray:T(null),text:T(null),res:T(new THREE.Vector2(w,h)),time:T(0),exposure:T(1),kBloom:T(.1),kStreak:T(.3),kRay:T(0),fade:T(1),flash:T(0),flashTint:T(new THREE.Vector3(1,1,1)),ca:T(.012),vig:T(.55),grain:T(.05),sat:T(1.05),contrast:T(.35),textK:T(1),warmK:T(0),zoomBlur:T(0),lift:T(new THREE.Vector3(0,.012,.03)),gain:T(new THREE.Vector3(1.06,1,.92)),streakTint:T(new THREE.Vector3(.35,.6,1))});
    // Lớp chữ vẽ bằng canvas 2D rồi chồng lên sau khi chỉnh màu.
    this.tc=document.createElement('canvas');this.tc.width=w;this.tc.height=h;this.t2=this.tc.getContext('2d');this.tt=new THREE.CanvasTexture(this.tc);this.tt.colorSpace=THREE.SRGBColorSpace;this.tt.minFilter=THREE.LinearFilter;this.tt.generateMipmaps=false;this.tt.premultiplyAlpha=true;
    this.mOut.uniforms.text.value=this.tt;
    this.reflectU={tRef:{value:this.ref.texture},mRef:{value:new THREE.Matrix4()},seed:{value:0},time:{value:0},wet:{value:1}};
    this.noReflect=[];this.bias=new THREE.Matrix4().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);
    this.cam={pos:new THREE.Vector3(0,1.6,6),look:new THREE.Vector3(0,1.5,0),fov:35,roll:0,focus:0,aperture:.03,shake:0,shutter:.5};
    this.reset();
  }
  reset(){
    Object.assign(this.cam,{fov:35,roll:0,focus:0,aperture:.03,shake:0,shutter:.5});
    this.post={exposure:1,kBloom:.1,kStreak:.3,kRay:0,sun:null,fade:1,flash:0,flashTint:[1,1,1],ca:.012,vig:.55,grain:.05,sat:1.05,contrast:.35,zoomBlur:0,lift:[0,.012,.03],gain:[1.06,1,.92],streakTint:[.35,.6,1],textK:1};
  }
  draw(mat,target,clear=true){const g=this.gl;this.quad.material=mat;g.setRenderTarget(target);const a=g.autoClear;g.autoClear=clear;g.render(this.qs,FLAT);g.autoClear=a;}
  aim(t,lx,ly,jx,jy){
    const c=this.cam,k=this.camera,s=c.shake;
    k.up.set(0,1,0);k.position.copy(c.pos);k.fov=c.fov;
    if(s)k.position.add(new THREE.Vector3(noise(t*9,1),noise(t*9,2),noise(t*9,3)).multiplyScalar(s*.09));
    k.lookAt(c.look);k.rotateZ(c.roll+(s?noise(t*7,4)*s*.02:0));if(s){k.rotateX(noise(t*8,5)*s*.012);k.rotateY(noise(t*8,6)*s*.012);}
    k.updateProjectionMatrix();k.updateMatrixWorld();
    const D=c.focus||c.pos.distanceTo(c.look),P=k.projectionMatrix.elements,X=lx*c.aperture,Y=ly*c.aperture;
    const fwd=new THREE.Vector3(0,0,-1).applyQuaternion(k.quaternion),up=new THREE.Vector3(0,1,0).applyQuaternion(k.quaternion),right=new THREE.Vector3(1,0,0).applyQuaternion(k.quaternion);
    k.position.addScaledVector(right,X).addScaledVector(up,Y);
    const sx=-P[0]*X/D,sy=-P[5]*Y/D;P[8]+=sx+jx*2/this.w;P[9]+=sy+jy*2/this.h;k.projectionMatrixInverse.copy(k.projectionMatrix).invert();k.updateMatrixWorld();
    const m=this.mirror;m.position.set(k.position.x,-k.position.y,k.position.z);m.up.set(up.x,-up.y,up.z);
    m.lookAt(m.position.x+fwd.x,m.position.y-fwd.y,m.position.z+fwd.z);m.projectionMatrix.copy(k.projectionMatrix);m.projectionMatrix.elements[8]*=-1;m.projectionMatrixInverse.copy(m.projectionMatrix).invert();m.updateMatrixWorld();
    this.reflectU.mRef.value.copy(this.bias).multiply(m.projectionMatrix).multiply(m.matrixWorldInverse);
  }
  // Dựng một khung: update(t) phải đặt lại toàn bộ cảnh theo thời gian t.
  frame(t0,dt,N,update,text){
    const g=this.gl,c=this.cam;
    g.setRenderTarget(this.acc);g.setClearColor(0,1);g.clear();
    for(let i=0;i<N;i++){
      const u=(i+.5)/N;
      if(i===0||c.shutter>0)update(t0+dt*c.shutter*u);
      const r=Math.sqrt(u),a=i*2.399963+t0*3.1,jx=((i*.7548776662)%1)-.5,jy=((i*.5698402910)%1)-.5;
      // Thứ tự mẫu ống kính được trộn để không dính với thời gian cửa trập.
      const q=((i*7+3)%N+.5)/N,rr=Math.sqrt(q);
      this.aim(t0+dt*c.shutter*u,Math.cos(a)*rr,Math.sin(a)*rr,jx,jy);
      if(i===0)g.shadowMap.needsUpdate=true;
      this.reflectU.seed.value=i*.618+.1;this.reflectU.time.value=t0+dt*u;
      g.setClearColor(0,1);
      if(this.reflectOn!==false){for(const o of this.noReflect){o._v=o.visible;o.visible=false;}g.setRenderTarget(this.ref);g.render(this.scene,this.mirror);for(const o of this.noReflect)o.visible=o._v;}
      g.setRenderTarget(this.hdr);g.render(this.scene,this.camera);
      this.mAdd.uniforms.t.value=this.hdr.texture;this.mAdd.uniforms.k.value=1/N;this.draw(this.mAdd,this.acc,false);
    }
    this.finish(t0,text);
  }
  finish(t,text){
    const P=this.post,D=this.down,U=this.up,d=this.mDown.uniforms,u=this.mUp.uniforms;
    let src=this.acc;
    D.forEach((o,i)=>{d.t.value=src.texture;d.p.value.set(1/src.width,1/src.height);d.first.value=i?0:1;this.draw(this.mDown,o);src=o;});
    let last=D[D.length-1];
    for(let i=D.length-2;i>=0;i--){u.t.value=last.texture;u.b.value=D[i].texture;u.p.value.set(1/last.width,1/last.height);u.k.value=.92;this.draw(this.mUp,U[i]);last=U[i];}
    const s=this.mStreak.uniforms;let a=D[1],k=0;
    for(const p of [1,5,17]){s.t.value=a.texture;s.p.value=p/this.w*4;s.first.value=k?0:1;const o=this.st[k&1];this.draw(this.mStreak,o);a=o;k++;}
    const O=this.mOut.uniforms;O.streak.value=a.texture;O.bloom.value=last.texture;O.t.value=this.acc.texture;
    let ry=D[1];
    if(P.sun&&P.kRay>0){
      const v=new THREE.Vector3(...P.sun).project(this.camera),r=this.mRay.uniforms;r.sun.value.set(v.x*.5+.5,v.y*.5+.5);
      [.45,.3].forEach((q,i)=>{r.t.value=ry.texture;r.step_.value=q*2;this.draw(this.mRay,this.ray[i]);ry=this.ray[i];});
      if(v.z>1)O.kRay.value=0;
    }
    O.ray.value=ry.texture;
    for(const n of ['exposure','kBloom','kStreak','fade','flash','ca','vig','grain','sat','contrast','zoomBlur','textK'])O[n].value=P[n];
    O.kRay.value=P.sun?P.kRay:0;for(const n of ['lift','gain','streakTint','flashTint'])O[n].value.set(...P[n]);O.time.value=t;
    this.t2.clearRect(0,0,this.w,this.h);if(text)text(this.t2,this.w,this.h);this.tt.needsUpdate=true;
    this.draw(this.mOut,null);
  }
  read(buf){const x=this.gl.getContext();this.gl.setRenderTarget(null);x.readPixels(0,0,this.w,this.h,x.RGBA,x.UNSIGNED_BYTE,buf);return buf;}
}
