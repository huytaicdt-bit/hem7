// Dàn nhạc: chơi mẫu nhạc cụ thật trong video/mau, thêm hợp xướng tổng hợp, vang phòng hoà nhạc và các tiếng trailer.
const fs=require('node:fs'),path=require('node:path');
const SR=44100,MAU=path.join(__dirname,'mau'),PC={C:0,D:2,E:4,F:5,G:7,A:9,B:11};
const co=()=>fs.existsSync(MAU);
const hz=m=>440*2**((m-69)/12);
function doc(f){
  const b=fs.readFileSync(f),st=b.readUInt16LE(22),n=(b.length-44)/2/st|0,L=new Float32Array(n+4),R=st>1?new Float32Array(n+4):L;
  for(let i=0;i<n;i++){L[i]=b.readInt16LE(44+i*2*st)/32768;if(st>1)R[i]=b.readInt16LE(46+i*4)/32768;}
  // Cân độ to theo đoạn 60 ms mạnh nhất, để nốt nào cũng ngang nhau.
  let to=0;const w=2646;for(let a=0;a+w<Math.min(n,SR*2);a+=w){let s=0;for(let i=a;i<a+w;i+=3)s+=L[i]*L[i]+R[i]*R[i];to=Math.max(to,s/w*1.5);}
  return {L,R,n,g:.2/Math.sqrt(to+1e-9)};
}
// Tên nốt trong hai bộ mẫu lệch nhau một quãng tám, bảng này ghi C3 là nốt mấy.
const C4LA60={harp:1,sao:1};
// Đàn tranh thu hơi cao so với chuẩn.
const LECH={tranh:-.25,tranh_nhe:-.2,tranh_rung:-.3,tranh_ve:-.05};
const kho={};
function nap(ten){
  if(kho[ten])return kho[ten];
  const dir=path.join(MAU,ten),ds=[];
  for(const f of fs.readdirSync(dir).sort()){
    const m=/(?:^|_)([A-Ga-g])(#?)(-?\d)(?=[_.])/.exec(f);
    ds.push({f:path.join(dir,f),ten:f,m:m?(+m[3]+(C4LA60[ten]?1:2))*12+PC[m[1].toUpperCase()]+(m[2]?1:0):null});
  }
  return kho[ten]=ds;
}
const mau=s=>s.pcm||(s.pcm=doc(s.f));
// Biến đổi Fourier nhanh, dùng cho tiếng vang.
function fft(re,im,nguoc){
  const n=re.length;for(let i=1,j=0;i<n;i++){let b=n>>1;for(;j&b;b>>=1)j^=b;j^=b;if(i<j){let t=re[i];re[i]=re[j];re[j]=t;t=im[i];im[i]=im[j];im[j]=t;}}
  for(let len=2;len<=n;len<<=1){
    const h=len>>1,a=(nguoc?2:-2)*Math.PI/len,wr=new Float64Array(h),wi=new Float64Array(h);for(let k=0;k<h;k++){wr[k]=Math.cos(a*k);wi[k]=Math.sin(a*k);}
    for(let i=0;i<n;i+=len)for(let k=0;k<h;k++){const p=i+k,q=p+h,xr=re[q]*wr[k]-im[q]*wi[k],xi=re[q]*wi[k]+im[q]*wr[k];re[q]=re[p]-xr;im[q]=im[p]-xi;re[p]+=xr;im[p]+=xi;}
  }
  if(nguoc)for(let i=0;i<n;i++){re[i]/=n;im[i]/=n;}
}
class Dan{
  constructor(dai,hat=7){this.dai=dai;this.N=Math.ceil(dai*SR);for(const k of ['L','R','vL','vR'])this[k]=new Float32Array(this.N);this.rnd=E.rng(hat);this.luan={};}
  // Cộng một đoạn tiếng vào dàn. xa: phần gửi sang tiếng vang.
  cong(L,R,s,g=1,pan=0,xa=.35){
    const a=Math.round(s*SR),l=g*Math.min(1,1-pan),r=g*Math.min(1,1+pan);
    for(let i=Math.max(0,-a),n=Math.min(L.length,this.N-a);i<n;i++){const x=L[i]*l,y=R[i]*r;this.L[a+i]+=x*(1-xa*.35);this.R[a+i]+=y*(1-xa*.35);this.vL[a+i]+=x*xa;this.vR[a+i]+=y*xa;}
  }
  // Chơi một mẫu: r là tốc độ, d là độ dài nốt, a là thời gian vào tiếng, u là thời gian tắt. len: vẽ độ to theo tiến trình nốt.
  choi(p,s,{r=1,g=1,d=99,a=.004,u=.2,pan=0,xa=.35,len,nguoc=false,rung=0}={}){
    const het=(p.n-3)/r/SR,D=Math.min(d,Math.max(.03,het-u)),n=Math.min(Math.ceil((D+u)*SR),(p.n-4)/r|0),L=new Float32Array(n),R=new Float32Array(n);
    let q=0;for(let i=0;i<n;i++){
      const t=i/SR,j0=q|0,f=q-j0,j=nguoc?p.n-1-j0:j0,jj=nguoc?j-1:j+1;if(j0>=p.n-2)break;
      const e=(t<a?t/a:1)*(t>D?Math.max(0,1-(t-D)/u)**1.5:1)*(len?len(Math.min(1,t/D)):1)*p.g;
      L[i]=(p.L[j]*(1-f)+(p.L[jj]||0)*f)*e;R[i]=(p.R[j]*(1-f)+(p.R[jj]||0)*f)*e;q+=rung?r*(1+Math.sin(t*34)*rung*Math.min(1,t*3)):r;
    }
    this.cong(L,R,s,g,pan,xa);
  }
  not(ten,s,m,o={}){
    const ds=nap(ten);let gan=99;for(const x of ds)gan=Math.min(gan,Math.abs(x.m-m));
    const cung=ds.filter(x=>Math.abs(x.m-m)===gan),k=this.luan[ten]=(this.luan[ten]||0)+1,x=cung[k%cung.length];
    this.choi(mau(x),s+(o.lech??.006)*(this.rnd()-.5)*2,{...o,r:2**((m-x.m+(o.tuyen||0)+(LECH[ten]||0))/12)});
  }
  // Tiếng không cao độ. loc: chọn theo tên tệp.
  go(ten,s,o={}){
    const ds=nap(ten).filter(x=>!o.loc||o.loc.test(x.ten)),k=this.luan[ten]=(this.luan[ten]||0)+1;this.choi(mau(ds[(o.i??k)%ds.length]),s,o);
  }
  // Hợp xướng "a", dựng bằng bảng sóng có định âm giọng người.
  ca(s,ms,d,{g=1,a=.35,u=.6,len,nu=true}={}){
    const n=Math.ceil((d+u)*SR),F=nu?[[820,1,90],[1180,.6,110],[2850,.22,160],[3700,.1,200]]:[[620,1,80],[1060,.5,100],[2450,.16,150],[2800,.1,180]],T=2048;
    for(const m of ms)for(let v=0;v<4;v++){
      const f=hz(m)*(1+(this.rnd()-.5)*.012),bang=new Float32Array(T+1);
      for(let h=1;h*f<7000&&h<60;h++){let A=0;for(const [c,q,w] of F)A+=q/(1+((h*f-c)/w)**2);A=(A+.02)/h**.35;const ph=this.rnd()*6.28;for(let i=0;i<=T;i++)bang[i]+=Math.sin(i/T*6.28318*h+ph)*A;}
      let dinh=0;for(const x of bang)dinh=Math.max(dinh,Math.abs(x));
      const L=new Float32Array(n),vt=4.8+this.rnd(),vp=this.rnd()*6,tre=this.rnd()*.05;let q=this.rnd()*T,no=0;
      for(let i=0;i<n;i++){const t=i/SR-tre;if(t<0)continue;q+=f*(1+Math.sin(t*vt*6.28+vp)*.006*Math.min(1,t*1.5))*T/SR;q%=T;const j=q|0,x=(bang[j]+(bang[j+1]-bang[j])*(q-j))/dinh;no+=((this.rnd()*2-1)-no)*.2;
        L[i]=(x+no*.05)*Math.min(1,t/a)*(t>d?Math.max(0,1-(t-d)/u)**1.6:1)*(len?len(Math.min(1,t/d)):1);}
      this.cong(L,L,s,g*.05,(v-1.5)*.45,.75);
    }
  }
  tao(d,fn){const n=Math.ceil(d*SR),o=new Float32Array(n);for(let i=0;i<n;i++)o[i]=fn(i/SR,i/n);return o;}
  // Cú trầm rung ghế.
  tram(s,{g=1,tu=95,den=30,d=2.2}={}){let p=0;const o=this.tao(d,(t,k)=>{p+=(den+(tu-den)*Math.exp(-t*9))/SR;return Math.tanh(Math.sin(p*6.2832)*1.6)*Math.exp(-t*1.6)*(1-k)*Math.min(1,t*300);});this.cong(o,o,s,g*.5,0,.05);}
  // Cú đánh trailer: trống cái, taiko, cồng và cú trầm chồng nhau.
  dam(s,g=1,to=true){
    this.go('trongcai',s,{g:.9*g,loc:/ff/,xa:.4});this.go('taiko',s,{g:.75*g,loc:/ff/,r:.72,pan:-.3,xa:.45});this.go('taiko',s+.008,{g:.7*g,loc:/ff/,r:.6,pan:.3,xa:.45});this.go('timpani',s,{g:.35*g,i:0,r:.94,xa:.4});this.tram(s,{g:g*.95});
    if(to){this.go('chum',s,{g:.3*g,d:2.6,u:1.5,xa:.5});this.go('gong',s,{g:.3*g,loc:/fff/,r:.75,d:3,u:2,xa:.5});}
  }
  // Kèn đồng gầm. m là nốt trầm.
  gam(s,m,d=1.6,g=1,duoi=1){
    const len=k=>Math.min(1,.55+k*3)*(1-k*.45);
    for(const [t,n,q,p] of [['tuba_dai',m,.7,-.1],['tuba_dai',m+12,.5,.1],['trom_dai',m+12,.75,-.5],['trom_dai',m+12,.7,.5],['trom_dai',m+19,.4,.3],['horn_dai',m+24,.45,-.4],['horn_dai',m+12,.5,.4],['bass_dai',m,.6,.2],['cello_run',m+12,.4,0]])this.not(t,s,n,{g:q*g,d,u:.7*duoi,a:.012,len,pan:p,xa:.5,tuyen:(this.rnd()-.5)*.12});
    let p1=0,p2=0,y=0;const f=hz(m+12),o=this.tao(d+.5,(t,k)=>{p1+=f/SR;p2+=f*1.007/SR;const x=Math.tanh(((p1%1)*2-1+(p2%1)*2-1)*2.2);y+=(x-y)*(.03+.12*Math.exp(-t*3));return y*Math.min(1,t*60)*(1-k)**1.2;});this.cong(o,o,s,.2*g,0,.4);
  }
  // Dâng lên rồi tắt đúng lúc s: chũm chọe ngược, dây rung, gió.
  dang(s,d=2,g=1,m=62){
    const L=k=>k*k;const c=nap('chum')[0];this.choi(mau(c),s-d,{nguoc:true,r:Math.max(.5,mau(c).n/SR/d*.96),g:.42*g,d,u:.02,a:.05,xa:.2,len:k=>k**1.2});
    let y=0,z=0,p=0;const o=this.tao(d,(t,k)=>{y+=((this.rnd()*2-1)-y)*(.02+.45*k*k);z+=(y-z)*.4;p+=(90+900*k*k)/SR;return (z*1.4+Math.sin(p*6.28)*.12)*k*k*k;});this.cong(o,o,s-d,.55*g,0,.25);
    for(const n of [m,m+1,m+7])this.not('violin_run',s-d,n+12,{g:.22*g,d:d-.02,u:.03,a:.1,len:L,pan:(n-m-3)*.1});this.not('cello_run',s-d,m-12,{g:.4*g,d:d-.02,u:.03,a:.1,len:L});
    this.go('timpani_lan',s-d,{g:.3*g,d:d-.02,u:.04,len:L,i:1});
  }
  gio(s,d=.6,g=1,len=.5,pan0=-.7,pan1=.7){let y=0,z=0;const o=this.tao(d,(t,k)=>{const e=k<len?(k/len)**2:((1-k)/(1-len))**1.6;y+=((this.rnd()*2-1)-y)*(.05+.38*e);z+=(y-z)*(.3);return (y-z*.5)*e;}),A=o.map((x,i)=>x*(1-(pan0+(pan1-pan0)*i/o.length))),B=o.map((x,i)=>x*(1+(pan0+(pan1-pan0)*i/o.length)));this.cong(A,B,s,g*.9,0,.2);}
  tim(s,g=1){this.tram(s,{g:.8*g,tu:80,den:42,d:.34});this.tram(s+.17,{g:.5*g,tu:70,den:38,d:.3});}
  // Vang phòng lớn rồi trộn xong. Trả về [trái, phải].
  xong({vang=.9,dai=2.6}={}){
    const N=this.N,M=Math.ceil(dai*SR);let size=1;while(size<N+M)size<<=1;const r=E.rng(5),out=[];
    for(const [kho,tuoi] of [[this.L,this.vL],[this.R,this.vR]]){
      const ir=new Float64Array(size),ii=new Float64Array(size);let a=0,b=0,e=0;
      for(let i=0;i<M;i++){const t=i/SR,x=r()*2-1;a+=(x-a)*Math.max(.06,.55*Math.exp(-t*1.5));b+=(a-b)*.012;ir[i+900]=(a-b)*Math.exp(-t*6.9/dai)*Math.min(1,t*90)*(1-i/M);}
      for(let j=0;j<9;j++)ir[(300+r()*3200)|0]+=(r()*2-1)*2.4*(1-j/12);for(let i=0;i<size;i++)e+=ir[i]*ir[i];e=1/Math.sqrt(e);
      const xr=new Float64Array(size),xi=new Float64Array(size);xr.set(tuoi);fft(ir,ii);fft(xr,xi);
      for(let i=0;i<size;i++){const x=xr[i]*ir[i]-xi[i]*ii[i];xi[i]=xr[i]*ii[i]+xi[i]*ir[i];xr[i]=x;}fft(xr,xi,true);
      const o=new Float32Array(N);for(let i=0;i<N;i++)o[i]=kho[i]+xr[i]*e*vang;out.push(o);
    }
    return out;
  }
}
module.exports={Dan,nap,mau,doc,co,hz,SR,fft};
