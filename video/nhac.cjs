// Trộn tiếng một tập: nhạc phim, tiếng động, giọng nói. Nhạc tự lùi xuống khi có người nói.
//   node video/nhac.cjs <tập> <tệp.wav> [--khong-thoai]
const fs=require('node:fs');require('../scripts/load.cjs');
const {Dan,co,SR,hz}=require('./dan-nhac.cjs'),{doc,tep}=require('./phu-de.cjs');
if(!co())throw Error('Chưa có mẫu nhạc cụ. Chạy: node video/tai-mau.cjs');
const {Phoi,NHAC}=require('./phoi.cjs');
// Tiếng động. Mỗi mục nhận dàn (d), giây (s), độ to (g).
const GAME=(d,ten,s,g=1,r=1)=>{const b=E.synth(E.game.sfx[ten],SR),o=new Float32Array(b);d.cong(o,o,s,.5*g,0,.2);};
const T={
  dam:(d,s,g)=>d.dam(s,.7*g,false),
  set(d,s,g){let y=0,z=0;const r=d.rnd,o=d.tao(1.9,(t,k)=>{const x=r()*2-1;y+=(x-y)*(.75*Math.exp(-t*7)+.03);z+=(y-z)*.02;return ((t<.05?x*1.4:0)+(y-z)*Math.exp(-t*3)*(1+.8*Math.sin(t*61)*Math.exp(-t*4))*2.2)*(1-k);});d.cong(o,o,s,.62*g,0,.5);d.tram(s+.03,{g:.7*g,tu:120,den:34,d:1.6});},
  dien(d,s,g){const r=d.rnd;let q=0;const o=d.tao(.9,(t,k)=>{q+=(90+60*Math.sin(t*23))/SR;return ((q%1)>.5?1:-1)*(r()<.5+.4*Math.sin(t*51)?1:.15)*(1-k)*.5;});d.cong(o,o,s,.22*g,0,.3);},
  vut:(d,s,g)=>d.gio(s,.45,1.3*g,.45),nem:(d,s,g)=>{d.gio(s,.26,1.5*g,.3,-.5,.8);GAME(d,'dep',s,.7*g);},vutxa:(d,s,g)=>{d.gio(s,1.1,1.2*g,.12,.2,-.6);d.cong(...[0,1].map(()=>{let p=0;return d.tao(.75,(t,k)=>{p+=(1500-1200*k)/SR;return Math.sin(p*6.283)*(1-k)**1.5*.4;});}),s,.35*g,-.2,.5);},
  loe(d,s,g){d.go('chuonggio',s,{g:.3*g,xa:.6});d.go('chum_keo',s,{g:.18*g,loc:/bow_20/,d:.9,xa:.6});},
  hut:(d,s,g)=>d.gio(s,1.1,.8*g,.95,-.2,.2),
  chan(d,s,g){d.go('de',s,{g:1.1*g,loc:/Hit2/,xa:.8});d.go('de',s+.004,{g:.7*g,loc:/Hit1/,r:.5,xa:.9});d.go('tam',s,{g:.35*g,xa:.8,d:3});d.tram(s,{g:1.3*g,tu:140,den:27,d:3});d.go('gong',s,{g:.55*g,loc:/fff/,r:.6,d:4,u:2,xa:.6});d.go('trongcai',s,{g:.9*g,loc:/ff/,xa:.6});let p=0;const o=d.tao(3,(t,k)=>{p+=2637/SR;return Math.sin(p*6.283)*Math.exp(-t*1.5)*.3+Math.sin(p*6.283*2.76)*Math.exp(-t*3)*.12;});d.cong(o,o,s,.35*g,0,.8);},
  roi(d,s,g){d.go('de',s,{g:.6*g,loc:/Hit3/,r:.8,xa:.4});d.go('taiko',s,{g:.5*g,loc:/ff/,xa:.3});d.go('de',s+.16,{g:.25*g,loc:/Hit3/,r:.9,xa:.4});d.go('de',s+.25,{g:.12*g,loc:/Hit3/,r:.92,xa:.4});},
  de(d,s,g){const o=d.tao(.4,t=>Math.sin(6.283*4300*t)*(Math.sin(6.283*27*t)>0?1:0)*Math.min(1,t*20)*(t<.34?1:0));d.cong(o,o,s,.09*g,.4,.4);},
  tim:(d,s,g)=>d.tim(s,g),cup(d,s,g){d.go('trongcai_moi',s,{g:.55*g,xa:.4});d.go('bo',s,{g:.3*g,r:.6,xa:.4});},
  hot:(d,s,g)=>GAME(d,'alarm',s,.35*g),
  chong(d,s,g){for(const [m,x] of [[62,1.35],[69,.72],[75,1.5]]){let q=0;const o=d.tao(1.5,(t,k)=>{q+=hz(m)*(1+(x-1)*k)/SR;return (Math.sin(q*6.283)+.4*Math.sin(q*12.566))*k*(1-k)**.3*.5;});d.cong(o,o,s,.16*g,0,.6);}},
  bop(d,s,g){d.go('bo',s,{g:1.1*g,xa:.35});d.go('bo',s+.012,{g:.8*g,r:.7,xa:.35});GAME(d,'bop',s,.8*g);d.go('taiko',s,{g:.8*g,loc:/ff/,xa:.3});},
  tinh(d,s,g){d.go('tam',s,{g:.42*g,xa:.6});const o=d.tao(1.1,t=>Math.sin(6.283*3136*t)*Math.exp(-t*5));d.cong(o,o,s,.12*g,-.3,.6);},
  huyt(d,s,g){let p=0;const o=d.tao(.24,(t,k)=>{p+=(1700-1100*k)/SR;return Math.sin(p*6.283)*.5*Math.min(1,k*5);});d.cong(o,o,s,.35*g,.2,.3);},
  vo(d,s,g){let y=0;const o=d.tao(1.3,(t,k)=>{const x=d.rnd()<.03+.3*Math.exp(-t*9)?d.rnd()*2-1:0;y+=(x-y)*.35;return y*(1-k)**2*2.4;});d.cong(o,o,s,.5*g,.1,.35);d.tram(s,{g:.9*g,tu:110,den:36,d:1.2});},
  dong(d,s,g){d.go('de',s,{g:.55*g,loc:/Hit1/,r:1.15,xa:.4});d.go('mo',s,{g:.6*g,xa:.3});d.go('taiko',s,{g:.5*g,loc:/ff/,xa:.3});}
};
// Động cơ xe máy: xung nổ đều, lên ga rồi về số. moi: vòng máy theo tiến trình 0..1.
const may=(d,s,g,dai,moi,pan=0)=>{let q=0,y=0;const o=d.tao(dai,(t,k)=>{q+=moi(k)/SR;const f=q%1,x=(Math.exp(-f*7)*2-.6)+(d.rnd()-.5)*.5*Math.exp(-f*4);y+=(x-y)*.32;return Math.tanh(y*2)*Math.min(1,k*14)*Math.min(1,(1-k)*7);});d.cong(o,o,s,.24*g,pan,.18);};
Object.assign(T,{
  timm:(d,s,g)=>d.tim(s,1.5*g),
  ...Object.fromEntries([62,64,65,67,69,74].map((m,i)=>['kham'+i,(d,s,g)=>{d.go('de',s,{g:.6*g,loc:/Hit1/,r:1.1+i*.08,xa:.6});d.go('tam',s,{g:.35*g,r:1+i*.05,xa:.6});d.tram(s,{g:.6*g,tu:140,den:45,d:.9});const o=d.tao(1.6,t=>(Math.sin(6.283*hz(m+24)*t)+.4*Math.sin(6.283*hz(m+31)*t))*Math.exp(-t*3.4));d.cong(o,o,s,.13*g,(i%2?.4:-.4),.7);}])),
  tach(d,s,g){d.go('bo',s,{g:1.3*g,r:1.25,xa:.7});d.go('bo',s+.006,{g:1*g,r:.8,xa:.9});d.go('de',s+.01,{g:.5*g,loc:/Hit1/,r:.6,xa:.9});d.tram(s+.02,{g:1.4*g,tu:160,den:24,d:3.4});d.gio(s+.02,1.6,1.4*g,.05,-.3,.3);d.go('gong',s+.02,{g:.6*g,loc:/fff/,r:.5,d:4,u:2,xa:.7});},
  gio(d,s,g){let y=0,z=0;const o=d.tao(2.6,(t,k)=>{const f=.02+.02*Math.sin(t*2.1);y+=((d.rnd()*2-1)-y)*.25;z+=(y-z)*f*2;return z*3*Math.sin(Math.PI*k);});d.cong(o,o,s,.55*g,-.15,.5);},
  tan(d,s,g){let y=0;const o=d.tao(2.2,(t,k)=>{const x=d.rnd()<.02+.12*(1-k)?d.rnd()*2-1:0;y+=(x-y)*.7;return y*Math.sin(Math.PI*Math.sqrt(k))*1.6;});d.cong(o,o,s,.4*g,.25,.7);d.go('chuonggio',s,{g:.45*g,xa:.7});d.gio(s,1.7,.7*g,.3,.1,.8);},
  ngac(d,s,g){d.go('uon',s,{g:.4*g,loc:/flexatone1/,xa:.4});},
  phun(d,s,g){d.gio(s,.3,1.5*g,.1,-.2,.6);d.go('uon',s,{g:.22*g,loc:/slap1/,r:1.5,xa:.4});},
  roixuong(d,s,g){let p=0;const o=d.tao(.42,(t,k)=>{p+=(1500-1250*k)/SR;return Math.sin(p*6.283+Math.sin(t*50)*.6)*Math.min(1,k*8)*.6;});d.cong(o,o,s,.26*g,0,.4);},
  mayxe:(d,s,g)=>may(d,s,.8*g,1.15,k=>42+95*Math.min(1,k*2.2)*(k>.62?.72+(k-.62)*.9:1),-.15),
  xuoc(d,s,g){let y=0;const o=d.tao(.34,(t,k)=>{y+=((d.rnd()*2-1)-y)*(.12+.55*Math.abs(Math.sin(t*26)));return y*Math.sin(Math.PI*k)*1.8;});d.cong(o,o,s,.5*g,.1,.25);},
  phanh(d,s,g){let p=0,q=0;const o=d.tao(.62,(t,k)=>{p+=(2350-500*k+70*Math.sin(t*90))/SR;q+=(1730-380*k)/SR;return (Math.sin(p*6.283)*.5+Math.sin(q*6.283)*.4+(d.rnd()-.5)*.4)*Math.min(1,k*12)*(1-k)**.6;});d.cong(o,o,s,.2*g,.2,.4);may(d,s,.4*g,.7,k=>90-55*k);},
  bong(d,s,g){let p=0;const o=d.tao(.16,(t,k)=>{p+=(230+420*k)/SR;return Math.sin(p*6.283)*Math.exp(-t*24);});d.cong(o,o,s,.42*g,0,.25);},
  phithuyen(d,s,g){let p=0,q=0;const o=d.tao(3,(t,k)=>{const f=72+26*Math.sin(t*5.2)+34*k;p+=f/SR;q+=f*3.02/SR;return (Math.tanh(Math.sin(p*6.283)*2.4)*.7+Math.sin(q*6.283+Math.sin(t*31)*1.4)*.35)*Math.min(1,k*5)*Math.min(1,(1-k)*3);});d.cong(o,o,s,.34*g,0,.5);},
  coi(d,s,g){d.go('coi',s,{g:.75*g,loc:/Short/,xa:.4});GAME(d,'tuyt',s,.5*g);},
  chuongnho(d,s,g){d.go('chuong',s,{g:.5*g,i:2,r:.75,xa:.9,d:3.4,u:1});},
  leng(d,s,g){d.go('tam',s,{g:.3*g,r:1.4,xa:.3,d:.4});d.go('tam',s+.07,{g:.2*g,r:1.7,xa:.3,d:.3});d.go('de',s+.03,{g:.14*g,loc:/Hit2/,r:2.4,xa:.3,d:.3});},
  chongchen(d,s,g){for(let i=0;i<9;i++){const t=i*i*.006+d.rnd()*.03;d.go('tam',s+t,{g:(.34-.02*i)*g,r:.8+d.rnd()*1.1,xa:.35,d:.3});}d.go('de',s,{g:.3*g,loc:/Hit3/,r:1.6,xa:.3,d:.6});d.go('taiko',s,{g:.7*g,loc:/ff/,xa:.3});d.tram(s,{g:.6*g,tu:120,den:42,d:.6});}
});
// Bộ lọc kệ: nâng hoặc hạ phần thấp (cao=false) hay phần cao của một kênh. Loa điện thoại không phát được dưới 100 Hz nên phải nhường chỗ cho tiếng giữa.
function ke(x,f,db,cao){const A=10**(db/40),w=6.2832*f/SR,c=Math.cos(w),a=Math.sin(w)/2*Math.SQRT2,q=2*Math.sqrt(A)*a,m=cao?-1:1;
  const b0=A*((A+1)-m*(A-1)*c+q),b1=2*A*m*((A-1)-m*(A+1)*c),b2=A*((A+1)-m*(A-1)*c-q),a0=(A+1)+m*(A-1)*c+q,a1=-2*m*((A-1)+m*(A+1)*c),a2=(A+1)+m*(A-1)*c-q;
  let u=0,v=0,y1=0,y2=0;for(let i=0;i<x.length;i++){const X=x[i],y=(b0*X+b1*u+b2*v-a1*y1-a2*y2)/a0;v=u;u=X;y2=y1;y1=y;x[i]=y;}return x;}
module.exports={T,GAME,ke};
function tron(id,file,thoai){
  const t=require('./dung.cjs').moc(require('./tap.cjs')[id]()),dai=t.dai,p=new Phoi(dai,t.bpm||150),d=new Dan(dai,31);Object.assign(T,t.tiengRieng?.(T,GAME)||{});
  const goc=Math.random;Math.random=E.rng(9);
  (t.nhac||NHAC[id])(p,t);for(const [s,ten,g] of t.dong){if(T[ten])T[ten](d,s,g);else if(E.game.sfx[ten])GAME(d,ten,s,g);else throw Error('Không có tiếng '+ten);}
  const N=p.d.N,V=new Float32Array(N),im=new Float32Array(N).fill(1),[mL,mR]=p.d.xong({vang:.95,dai:2.8}),[L,R]=d.xong({vang:.7,dai:1.8});
  for(const x of [mL,mR]){ke(x,95,-6,false);ke(x,1900,7,true);ke(x,6500,4,true);}for(const x of [L,R]){ke(x,80,-3,false);ke(x,2500,3,true);}
  for(const l of t.loi){
    if(!thoai||!fs.existsSync(tep(l.key)))continue;let v=doc(l.key);
    if(l.ai==='dum'){ // Đùm nói vang trong nắp nồi, trầm hơn một chút.
      const n=Math.round(v.length*1.07),o=new Float32Array(n+9000);for(let i=0;i<n;i++){const p=i/1.07,j=p|0;o[i]=(v[j]||0)*(1-p+j)+(v[j+1]||0)*(p-j);}
      for(const [k,g] of [[190,.26],[430,.16],[2900,.08]])for(let i=o.length-1;i>=k;i--)o[i]+=o[i-k]*g;v=o.map(x=>Math.tanh(x*.9));}
    const a0=Math.round(l.s*SR);for(let i=0;i<v.length&&a0+i<N;i++)V[a0+i]+=Math.tanh(v[i]*2)*.7;
    for(let i=Math.max(0,Math.round((l.s-.06)*SR)),b=Math.min(N,Math.round((l.s+l.dai+.06)*SR));i<b;i++)im[i]=0;
  }
  // Cân nhạc và tiếng động về mức chuẩn, nén chung nhẹ tay để giữ độ chênh to nhỏ của nhạc phim.
  const rms=(A,B)=>{let s=0,n=0;const w=SR*.4|0,x=[];for(let a=0;a+w<N;a+=w){s=0;for(let i=a;i<a+w;i+=7)s+=A[i]*A[i]+B[i]*B[i];x.push(Math.sqrt(s/w*3.5));}x.sort((a,b)=>b-a);return x[x.length*.15|0]||1e-6;};
  const gm=.125/rms(mL,mR),gs=Math.min(1.1,.15/rms(L,R));let g=1,env=0,dinh=1e-4;
  for(let i=0;i<N;i++){g+=(im[i]-g)*(im[i]<g?.0025:.00016);const a=gm*(.22+.78*g),b=gs*(.27+.73*g);let x=mL[i]*a+L[i]*b,y=mR[i]*a+R[i]*b;const m=Math.max(Math.abs(x),Math.abs(y));env+=(m-env)*(m>env?.02:.00012);const c=env>.55?(.55/env)**.6:1;x*=c;y*=c;L[i]=Math.tanh(x*1.05+V[i]);R[i]=Math.tanh(y*1.05+V[i]);dinh=Math.max(dinh,Math.abs(L[i]),Math.abs(R[i]));}
  Math.random=goc;const b=Buffer.alloc(44+N*4),k=.89/dinh;b.write('RIFF');b.writeUInt32LE(36+N*4,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(2,22);b.writeUInt32LE(SR,24);b.writeUInt32LE(SR*4,28);b.writeUInt16LE(4,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(N*4,40);
  for(let i=0;i<N;i++){const e=Math.min(1,(N-i)/500);b.writeInt16LE(L[i]*k*e*32767|0,44+i*4);b.writeInt16LE(R[i]*k*e*32767|0,46+i*4);}fs.writeFileSync(file,b);
}
if(require.main===module)tron(process.argv[2],process.argv[3],!process.argv.includes('--khong-thoai'));
