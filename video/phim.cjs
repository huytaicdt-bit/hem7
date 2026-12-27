// Máy quay phim: dựng thẳng ở 1080 × 1920 với phông nhiều lớp, máy quay tự do, ánh sáng cộng dồn và hậu kỳ.
// Toạ độ thế giới giữ như game: khung hình là 180 × 320, gốc ở góc trên trái, máy quay mặc định nhìn vào (90, 160).
// HEM7_NGANG=1: khổ ngang 1280 × 720, chỉ dùng cho ảnh bìa.
const NGANG=!!process.env.HEM7_NGANG,W=NGANG?1280:1080,H=NGANG?720:1920,U=NGANG?4:6,LW=W/4,LH=H/4,GX=W/2,GY=H/2;
const F=new Uint32Array(W*H),F2=new Uint32Array(W*H),L=new Float32Array(LW*LH*3),RA=Buffer.alloc(W*H*3);
const clamp=(v,a=0,b=1)=>v<a?a:v>b?b:v,ease=v=>{v=clamp(v);return v*v*(3-2*v);},lerp=(a,b,k)=>a+(b-a)*k;
const vao=v=>clamp(v)**3,ra=v=>1-(1-clamp(v))**3,nay=v=>{v=clamp(v);return 1+2.7*(v-1)**3+1.7*(v-1)**2;};
const mauCache={};
const rgb=c=>typeof c==='number'?[c&255,c>>>8&255,c>>>16&255]:typeof c!=='string'?c:mauCache[c]||(mauCache[c]=[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)));
const goi=(r,g,b)=>(0xff000000|b<<16|g<<8|r)>>>0;
const cam={x:90,y:160,z:1,g:0};
// am: ánh sáng chung nhân vào mọi lớp. post: thông số hậu kỳ của khung đang vẽ.
const S={am:[1,1,1],post:{}};
function moi(){F.fill(0xff000000);L.fill(0);cam.x=90;cam.y=160;cam.z=1;cam.g=0;S.am=[1,1,1];S.post={song:[]};S.sau=[];}
// Lớp có p=1 đi theo máy quay trọn vẹn, p càng nhỏ càng ở xa, p=0 dính vào màn hình.
const zo=p=>cam.z>=1?1+(cam.z-1)*p:cam.z**p;
function P(x,y,p=1){const z=zo(p)*U,a=(x-90-(cam.x-90)*p)*z,b=(y-160-(cam.y-160)*p)*z,c=Math.cos(cam.g),s=Math.sin(cam.g);return [GX+a*c-b*s,GY+a*s+b*c];}
const bang=[new Uint32Array(256),new Uint32Array(256),new Uint32Array(256)];
function anh(im,x,y,o={}){
  const p=o.p??1,k=o.k||1,z=zo(p)*U,q=im.width/im.w,sx=k*(o.kx??1)*z/q,sy=k*(o.ky??1)*z/q,g=(o.goc||0)+cam.g,c=Math.cos(g),s=Math.sin(g);
  if(Math.abs(sx)<1e-4||Math.abs(sy)<1e-4)return;
  const w=im.width,h=im.height,ax=(o.ax??.5)*w,ay=(o.ay??1)*h,[X,Y]=P(x,y,p),d=im.data,lat=o.lat?-1:1,nga=o.nga||0;
  let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;
  const gioA=o.gio?o.gio.a:0,le=Math.abs(gioA)+Math.abs(nga)*h;
  for(const [u,v] of [[-ax-le,-ay],[w-ax+le,-ay],[-ax-le,h-ay],[w-ax+le,h-ay]]){const a=u*sx*lat,b=v*sy,m=X+a*c-b*s,n=Y+a*s+b*c;x0=Math.min(x0,m);x1=Math.max(x1,m);y0=Math.min(y0,n);y1=Math.max(y1,n);}
  x0=Math.max(0,Math.floor(x0));x1=Math.min(W,Math.ceil(x1));y0=Math.max(0,Math.floor(y0));y1=Math.min(o.y1??H,Math.ceil(y1));if(x0>=x1||y0>=y1)return;
  const am=o.am||S.am,t=o.nh?rgb(o.nh):null,tk=o.nh?(o.nk??1):0;
  for(let i=0;i<3;i++)for(let v=0;v<256;v++){let q=Math.min(255,v*am[i]);if(t)q=q*(1-tk)+t[i]*tk;bang[i][v]=(q|0)<<(i*8);}
  const [B0,B1,B2]=bang,a=o.a??1,al=Math.round(a*256),be=256-al,ix=c/sx*lat,iy=s/sx*lat,jx=-s/sy,jy=c/sy;
  let vien=0,vx=0,vy=0,vc=0;if(o.vien){[vx,vy]=o.vien.d||[lat,-1];const v=rgb(o.vien.c);vc=goi(v[0],v[1],v[2]);vien=o.vien.n||2;vx=Math.round(vx*vien);vy=Math.round(vy*vien);}
  const cao=o.cat??h; // cat: chỉ vẽ phần trên của hình tới hàng này
  for(let j=y0;j<y1;j++){
    let u=(x0+.5-X)*ix+(j+.5-Y)*iy+ax,v=(x0+.5-X)*jx+(j+.5-Y)*jy+ay;const row=j*W;
    for(let i=x0;i<x1;i++,u+=ix,v+=jx){
      if(v<0||v>=cao)continue;
      let uu=u;if(nga)uu+=(v-ay)*nga;if(gioA)uu+=Math.sin(v*o.gio.f+o.gio.t)*gioA*Math.max(0,(v/h-o.gio.tu)/(1-o.gio.tu));
      if(uu<0||uu>=w)continue;
      const a0=uu|0,b0=v|0,px=d[b0*w+a0];if(!px)continue;
      let r;
      if(vien){const m=a0+vx,n=b0+vy;r=m<0||n<0||m>=w||n>=h||!d[n*w+m]?vc:(0xff000000|B0[px&255]|B1[px>>>8&255]|B2[px>>>16&255]);}
      else r=0xff000000|B0[px&255]|B1[px>>>8&255]|B2[px>>>16&255];
      if(al<256){const q=F[row+i];r=0xff000000|((q&255)*be+(r&255)*al>>8)|(((q>>>8&255)*be+(r>>>8&255)*al)&0xff00)|(((q>>>16&255)*be+(r>>>16&255)*al<<8)&0xff0000);}
      F[row+i]=r;
    }
  }
}
// ---------- Vải vẽ nhỏ để dựng phông: 2 điểm ảnh cho mỗi đơn vị thế giới ----------
class Vai{
  constructor(w,h,q=2){this.w=w;this.h=h;this.q=q;this.width=w*q;this.height=h*q;this.data=new Uint32Array(this.width*this.height);}
  r(x,y,w,h,c,a=1){const q=this.q,[r,g,b]=rgb(c),v=goi(r,g,b),x0=Math.max(0,Math.round(x*q)),x1=Math.min(this.width,Math.round((x+w)*q)),y0=Math.max(0,Math.round(y*q)),y1=Math.min(this.height,Math.round((y+h)*q));
    for(let j=y0;j<y1;j++)for(let i=x0;i<x1;i++){const n=j*this.width+i;if(a>=1||!this.data[n])this.data[n]=v;else{const p=this.data[n];this.data[n]=goi((p&255)*(1-a)+r*a|0,(p>>>8&255)*(1-a)+g*a|0,(p>>>16&255)*(1-a)+b*a|0);}}return this;}
  o(x,y,rx,ry,c,a=1){for(let d=-ry;d<=ry;d+=1/this.q){const e=Math.sqrt(Math.max(0,1-d*d/ry/ry))*rx;this.r(x-e,y+d,e*2,1/this.q,c,a);}return this;}
  doc(y0,y1,cs){const n=cs.length-1,A=cs.map(rgb),q=this.q;for(let y=Math.round(y0*q);y<Math.round(y1*q);y++){const m=clamp((y/q-y0)/(y1-y0))*n,k=Math.min(n-1,m|0),f=m-k;
    // Pha màu kiểu chấm xen kẽ cho nền trời, giữ chất điểm ảnh.
    for(let x=0;x<this.width;x++){const z=((x&1)*2+(y&1)*3-2)*.006,g=clamp(f+z);this.data[y*this.width+x]=goi(...A[k].map((v,i)=>v+(A[k+1][i]-v)*g|0));}}return this;}
  l(x0,y0,x1,y1,c,w=.5){const n=Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0))*this.q)+1;for(let i=0;i<=n;i++)this.r(x0+(x1-x0)*i/n-w/2,y0+(y1-y0)*i/n-w/2,w,w,c);return this;}
}
// Chép phần vẽ kiểu game (vùng đệm 360 × 640) thành ảnh rời, điểm chưa vẽ thì trong suốt.
const tam=new Uint32Array(E.W*E.H),kho=new Map();
function chup(key,fn,[x,y,w,h]=[0,0,180,320]){
  if(kho.has(key))return kho.get(key);tam.fill(0);E.layer(tam,fn);
  const im={w,h,width:w*2,height:h*2,data:new Uint32Array(w*h*4)};for(let j=0;j<h*2;j++)im.data.set(tam.subarray((y*2+j)*E.W+x*2,(y*2+j)*E.W+(x+w)*2),j*w*2);kho.set(key,im);return im;
}
// ---------- Hình khối và ánh sáng ----------
function px(i,j,v,a){const n=j*W+i;if(a>=1){F[n]=v;return;}const q=F[n],al=a*256|0,be=256-al;F[n]=0xff000000|((q&255)*be+(v&255)*al>>8)|(((q>>>8&255)*be+(v>>>8&255)*al)&0xff00)|(((q>>>16&255)*be+(v>>>16&255)*al<<8)&0xff0000);}
function khoi(x,y,w,h,c,a=1,p=1){const [X,Y]=P(x,y,p),z=zo(p)*U;manh(X,Y,w*z,h*z,c,a);}
function manh(X,Y,w,h,c,a=1){const [r,g,b]=rgb(c),v=goi(r,g,b),x0=Math.max(0,Math.round(X)),x1=Math.min(W,Math.round(X+w)),y0=Math.max(0,Math.round(Y)),y1=Math.min(H,Math.round(Y+h));for(let j=y0;j<y1;j++){if(a>=1)F.fill(v,j*W+x0,Math.max(j*W+x0,j*W+x1));else for(let i=x0;i<x1;i++)px(i,j,v,a);}}
function dagiac(pt,c,a=1,p=1,man=false){const q=man?pt:pt.map(([x,y])=>P(x,y,p)),[r,g,b]=rgb(c),v=goi(r,g,b);let y0=H,y1=0;for(const t of q){y0=Math.min(y0,t[1]);y1=Math.max(y1,t[1]);}
  for(let j=Math.max(0,y0|0);j<Math.min(H,y1+1);j++){const xs=[];for(let i=0;i<q.length;i++){const A=q[i],B=q[(i+1)%q.length];if((A[1]<=j)!==(B[1]<=j))xs.push(A[0]+(j-A[1])*(B[0]-A[0])/(B[1]-A[1]));}xs.sort((a,b)=>a-b);
    for(let i=0;i+1<xs.length;i+=2)for(let x=Math.max(0,Math.round(xs[i]));x<Math.min(W,Math.round(xs[i+1]));x++)px(x,j,v,a);}}
function net(x0,y0,x1,y1,w,c,a=1,p=1){const A=P(x0,y0,p),B=P(x1,y1,p),z=zo(p)*U,d=Math.hypot(B[0]-A[0],B[1]-A[1])||1,nx=-(B[1]-A[1])/d*w*z/2,ny=(B[0]-A[0])/d*w*z/2;dagiac([[A[0]+nx,A[1]+ny],[B[0]+nx,B[1]+ny],[B[0]-nx,B[1]-ny],[A[0]-nx,A[1]-ny]],c,a,1,true);}
function vong(x,y,r,w,c,a=1,p=1,det=1){const [X,Y]=P(x,y,p),z=zo(p)*U,R=r*z,O=(r+w)*z,[m,g,b]=rgb(c),v=goi(m,g,b);for(let j=Math.max(0,Y-O*det|0);j<Math.min(H,Y+O*det);j++){const dy=(j-Y)/det,o=Math.sqrt(Math.max(0,O*O-dy*dy)),n=dy*dy<R*R?Math.sqrt(R*R-dy*dy):0;for(const [s,e] of [[X-o,X-n],[X+n,X+o]])for(let i=Math.max(0,s|0);i<Math.min(W,e);i++)px(i,j,v,a);}}
// Ánh sáng cộng dồn: mềm, vẽ ở vùng đệm nhỏ rồi phóng lên khi hậu kỳ.
function sang(x,y,r,c,a=.6,{p=1,det=1,man=false}={}){const [X,Y]=man?[x,y]:P(x,y,p),z=man?1:zo(p)*U,R=r*z/4,Ry=R*det,cx=X/4,cy=Y/4,[m,g,b]=rgb(c);if(a<=0||R<=0)return;
  for(let j=Math.max(0,cy-Ry|0);j<Math.min(LH,cy+Ry);j++)for(let i=Math.max(0,cx-R|0);i<Math.min(LW,cx+R);i++){const dx=(i+.5-cx)/R,dy=(j+.5-cy)/Ry,t=1-dx*dx-dy*dy;if(t>0){const k=t*t*a,n=(j*LW+i)*3;L[n]+=m*k;L[n+1]+=g*k;L[n+2]+=b*k;}}}
function tia(x0,y0,x1,y1,w,c,a=.6,p=1){const A=P(x0,y0,p),B=P(x1,y1,p),n=Math.ceil(Math.hypot(A[0]-B[0],A[1]-B[1])/24)+1;for(let i=0;i<=n;i++)sang(lerp(A[0],B[0],i/n),lerp(A[1],B[1],i/n),w*U,c,a,{man:true});}
// Vệt loá ngang của ống kính phim.
function loe(x,y,a=1,c='#8fd0ff',p=1){const [X,Y]=P(x,y,p);sang(X,Y,900,c,.5*a,{man:true,det:.012});sang(X,Y,620,'#ffffff',.6*a,{man:true,det:.007});sang(X,Y,150,c,.6*a,{man:true});for(const [k,r,q] of [[-.5,40,.16],[-.9,70,.1],[.45,26,.16],[1.3,90,.07]])sang(GX-(X-GX)*k,GY-(Y-GY)*k,r,c,q*a*2,{man:true});}
// Cột sáng xiên từ trên xuống.
function cotSang(x,y,w0,w1,len,goc,c,a,p=1){const n=26;for(let i=0;i<n;i++){const k=i/n;sang(x+Math.sin(goc)*len*k,y+Math.cos(goc)*len*k,lerp(w0,w1,k),c,a*(1-k)*.16,{p});}}
// Tia sét gãy khúc có nhánh. hat đổi thì hình tia đổi.
function set(x0,y0,x1,y1,hat,{w=1.1,c='#7fd8ff',a=1,nhanh=3,p=1}={}){
  const R=E.rng(hat*7919+13),pt=[[x0,y0],[x1,y1]];let d=Math.hypot(x1-x0,y1-y0)*.16;
  for(let k=0;k<5;k++){for(let i=pt.length-2;i>=0;i--){const [a,b]=[pt[i],pt[i+1]];pt.splice(i+1,0,[(a[0]+b[0])/2+(R()-.5)*2*d,(a[1]+b[1])/2+(R()-.5)*d]);}d*=.52;}
  for(let i=0;i+1<pt.length;i++){net(...pt[i],...pt[i+1],w*2.2,c,.5*a,p);if(i%2===0)sang(pt[i][0],pt[i][1],13*w,c,.16*a,{p});}
  for(let i=0;i+1<pt.length;i++)net(...pt[i],...pt[i+1],w,'#ffffff',a,p);
  for(let b=0;b<nhanh;b++){const i=4+R.int(0,pt.length-10),[x,y]=pt[i],g=Math.atan2(y1-y0,x1-x0)+(R()-.5)*2,l=16+R()*34;set(x,y,x+Math.cos(g)*l,y+Math.sin(g)*l,hat+b*31+1,{w:w*.5,c,a:a*.8,nhanh:0,p});}
}
// ---------- Thời tiết và mảnh vụn ----------
function mua(t,{n=150,goc=.18,v=9,c='#a9c4ff',a=.35,dai=11,cham=1}={}){const R=E.rng(3);for(let i=0;i<n;i++){const s=.5+R(),x=R()*240-30,y=((R()*380+t*v*s*cham)%380)-30,l=dai*s*Math.max(.12,cham);net(x+Math.sin(goc)*(y-160)*-1,y,x+Math.sin(goc)*(y+l-160)*-1,y+l,.28*s,c,a*s*.8,.35+s*.5);}}
function hatBay(t,{n=60,c=['#ffce76','#ff8a4a'],vx=.25,vy=-.45,s=.9,a=.9,hat=4,p=1.2,sg=.25}={}){const R=E.rng(hat);for(let i=0;i<n;i++){const q=.4+R()*1.2,x=((R()*260+t*vx*q+Math.sin(t*.03+i)*6)%260+260)%260-40,y=((R()*380+t*vy*q)%380+380)%380-30,k=s*q,al=a*(.6+.4*Math.sin(t*.13+i*2));khoi(x,y,k,k,c[i%c.length],al,p*q*.6+.4);if(sg)sang(x,y,k*5,c[i%c.length],sg*al*.5,{p:p*q*.6+.4});}}
// Mảnh văng từ một điểm: bay theo đường đạn, nảy đất.
function manhVang(x,y,t,{n=30,c=['#cfc6e6','#8e86b8'],v=3,g=.09,s=2.4,hat=9,dat=212,huong=0,xoe=6.28,song=80}={}){if(t<0||t>song)return;const R=E.rng(hat);for(let i=0;i<n;i++){const a=huong+(R()-.5)*xoe,u=v*(.3+R()),vx=Math.cos(a)*u,vy=Math.sin(a)*u-1,X=x+vx*t*.9;let Y=y+vy*t+g*t*t/2;if(Y>dat)Y=dat-Math.abs(Math.sin((Y-dat)*.12))*3;const k=s*(.4+R())*(1-t/song);khoi(X-k/2,Y-k/2,k,k,c[i%c.length],1);}}
function bui(x,y,t,{n=14,c='#b9aed6',r=9,v=1.3,song=46,hat=2,a=.7}={}){if(t<0||t>song)return;const R=E.rng(hat),k=t/song;for(let i=0;i<n;i++){const d=(i%2?1:-1)*(.3+R()),X=x+d*r*1.6*ra(k)*v*1.6,Y=y-R()*r*k*1.6,s=r*(.35+R()*.7)*(.5+k)*(1-k*k);vong(X,Y,0,s*.6,c,a*(1-k)*.8,1,.8);}}
// Vệt tốc độ toả tròn từ tâm, tính theo điểm ảnh màn hình.
function tocTron(x,y,t,{n=70,c='#ffffff',a=.8,trong=.42,p=1}={}){const [X,Y]=P(x,y,p),R=E.rng((t>>1)+1);for(let i=0;i<n;i++){const g=R()*6.283,r0=(trong+R()*.3)*1100,r1=r0+300+R()*900,w=.004+R()*.012;dagiac([[X+Math.cos(g)*r0,Y+Math.sin(g)*r0],[X+Math.cos(g-w)*r1,Y+Math.sin(g-w)*r1],[X+Math.cos(g+w)*r1,Y+Math.sin(g+w)*r1]],c,a,1,true);}}
function tocNgang(t,{n=40,c='#ffffff',a=.5,v=26,g=0,hat=5,w=.6}={}){const R=E.rng(hat);for(let i=0;i<n;i++){const y=R()*360-20,l=20+R()*70,s=.6+R(),x=280-((t*v*s+R()*420)%420);net(x,y+x*g,x+l,y+(x+l)*g,w*s,c,a*s*.7,.3);}}
// Rung tay máy: nhiễu trơn. k là độ mạnh.
const nhieu=(t,s)=>Math.sin(t*1.3+s)*.5+Math.sin(t*2.7+s*2.1)*.3+Math.sin(t*.61+s*5)*.4;
function rung(t,k){if(k<=0)return;cam.x+=nhieu(t,1)*k;cam.y+=nhieu(t,7)*k;cam.g+=nhieu(t*.8,3)*k*.004;}
const tho=(t,k=1)=>{cam.x+=nhieu(t*.028,1)*1.1*k;cam.y+=nhieu(t*.024,7)*1.1*k;cam.g+=nhieu(t*.02,3)*.0035*k;};
// Mặt đường ướt: soi ngược phần hình phía trên vạch đất y.
function soi(y,{a=.4,t=0,c='#0c0a20',het=330}={}){const [,Y0]=P(90,y);if(Math.abs(cam.g)>.2)return;const z=cam.z*U,[r,g,b]=rgb(c);for(let j=Math.max(0,Math.ceil(Y0));j<Math.min(H,P(90,het)[1]);j++){const d=j-Y0,src=Math.round(Y0-d*1.25-2);if(src<0)continue;const lac=Math.sin(d*.09/cam.z+t*.12)*(1.5+d*.02)|0,k=a*Math.max(0,1-d/(120*z));if(k<=0)break;
    for(let i=0;i<W;i++){const s=F[src*W+clamp(i+lac,0,W-1)],n=j*W+i,q=F[n];F[n]=goi((q&255)*(1-k)+(s&255)*k|0,(q>>>8&255)*(1-k)+(s>>>8&255)*k|0,(q>>>16&255)*(1-k)+(s>>>16&255)*k|0);}}}
// ---------- Hậu kỳ ----------
const V=new Float32Array(LW*LH*3),T3=new Float32Array(LW*LH*3),VN=new Float32Array(LW*LH);
for(let j=0;j<LH;j++)for(let i=0;i<LW;i++){const x=(i/LW-.5)*1.5,y=(j/LH-.5)*1.7;VN[j*LW+i]=Math.min(1,Math.max(0,(x*x+y*y-.22)*.95));}
const HAT=new Int8Array(1<<18);{const r=E.rng(99);for(let i=0;i<HAT.length;i++)HAT[i]=(r()+r()-1)*8;}
function lamMo(src,r){for(const [dx,n,m] of [[1,LW,LH],[LW,LH,LW]]){const st=dx===1?LW:1;for(let q=0;q<m;q++)for(let c=0;c<3;c++){let s=0;const at=i=>(q*st+clamp(i,0,n-1)*dx)*3+c;for(let i=-r;i<=r;i++)s+=src[at(i)];for(let i=0;i<n;i++){T3[at(i)]=s/(2*r+1);s+=src[at(i+r+1)]-src[at(i-r)];}}src.set(T3);}}
/* post: loa (độ nở sáng), toi (vùng tối 4 góc), chop (loé trắng 0..1, chopMau), den (mờ về đen 0..1), sac (viền lệch màu, px), zoom (nhoè toả tròn), zx, zy, vuot [dx,dy] (nhoè vuốt, px),
   song [{x,y,r,w,a}] (sóng xung kích), am/lanh (pha màu), bh (đậm màu), tp (tương phản), danh ('trang'|'den'|'do': khung đòn đánh hai màu), dai (dải đen phim 0..1), hat (nhiễu phim) */
function hauKy(t){
  const o={loa:.55,toi:.75,chop:0,den:0,sac:0,zoom:0,bh:1.08,tp:1.06,hat:1,dai:0,...S.post};let src=F;
  if(o.danh){const [tr,sa]={trang:['#0a0716','#ffffff'],den:['#ffffff','#07040f'],do:['#ff2a3c','#0a0308'],vang:['#140a02','#ffd23f']}[o.danh].map(c=>goi(...rgb(c)));for(let i=0;i<F.length;i++){const p=F[i];F[i]=(p&255)*3+(p>>>8&255)*6+(p>>>16&255)>(o.nguong||1150)?tr:sa;}L.fill(0);o.loa=0;o.toi=0;o.hat=0;o.bh=1;}
  const song=(o.song||[]).filter(s=>s.a>0).map(s=>{const [X,Y]=P(s.x,s.y);return {X,Y,r:s.r*cam.z*U,w:s.w*cam.z*U,a:s.a};});
  if(song.length||o.zoom||o.vuot){
    const [zx,zy]=o.zoom?P(o.zx??cam.x,o.zy??cam.y):[GX,GY],N=o.zoom||o.vuot?7:1;
    for(let j=0;j<H;j++)for(let i=0;i<W;i++){
      let x=i,y=j;for(const s of song){const dx=i-s.X,dy=j-s.Y,d=Math.sqrt(dx*dx+dy*dy)||1,e=(d-s.r)/s.w;if(e>-1&&e<1){const m=(1-e*e)**2*s.a/d;x-=dx*m;y-=dy*m;}}
      if(N===1){F2[j*W+i]=F[(y<0?0:y>=H?H-1:y|0)*W+(x<0?0:x>=W?W-1:x|0)];continue;}
      // Nhoè chuyển động: mỗi điểm lấy trung bình dọc hướng máy lia, xen kẽ theo ô để mịn.
      let r=0,g=0,b=0;const lx=o.zoom?(x-zx)*o.zoom:o.vuot[0],ly=o.zoom?(y-zy)*o.zoom:o.vuot[1],le=((i*3+j*5)&7)/8;
      for(let k=0;k<N;k++){const m=(k+le)/N-.5,X=x-lx*m|0,Y=y-ly*m|0,p=F[(Y<0?0:Y>=H?H-1:Y)*W+(X<0?0:X>=W?W-1:X)];r+=p&255;g+=p>>>8&255;b+=p>>>16&255;}
      F2[j*W+i]=goi(r/N|0,g/N|0,b/N|0);
    }src=F2;
  }
  // Nở sáng: vùng chói tràn nhẹ ra xung quanh.
  if(o.loa>0){for(let j=0;j<LH;j++)for(let i=0;i<LW;i++){const p=src[(j*4+2)*W+i*4+1],q=src[(j*4)*W+i*4+3],n=(j*LW+i)*3;for(let c=0;c<3;c++){const v=((p>>>c*8&255)+(q>>>c*8&255))/2+L[n+c]*.5;V[n+c]=Math.max(0,v-165)*1.5;}}lamMo(V,4);lamMo(V,11);}else V.fill(0);
  const am=rgb(o.am||'#ffffff'),la=rgb(o.lanh||'#000000'),cm=rgb(o.chopMau||'#ffffff'),bt=[0,1,2].map(c=>{const b=new Float32Array(1024);for(let v=0;v<1024;v++){let x=v/255;x=x<1?x:1+(x-1)*.25;x=.5+(x-.5)*o.tp;x=x<0?0:x;x=x>.82?.82+(1-Math.exp(-(x-.82)*3.2))*.2:x;b[v]=(x*am[c]/255+(1-Math.min(1,x))*la[c]/255*.5)*255;}return b;});
  const sac=Math.round(o.sac),loa=o.loa,seed=(t*7919)&0x3ffff,chop=o.chop,den=1-o.den,dai=Math.round(o.dai*250),bh=o.bh,ho=o.hat;
  const [T0,T1,T2]=bt,dg=T3;for(let i=0;i<dg.length;i++)dg[i]=L[i]+V[i]*loa;
  const hang=new Float32Array((LW+1)*4);
  for(let j=0;j<H;j++){
    const row=j*W;let n=row*3;if(j<dai||j>=H-dai){RA.fill(0,n,n+W*3);continue;}
    const lj=Math.min(LH-1.001,Math.max(0,(j-1.5)/4)),j0=lj|0,fj=lj-j0;
    for(let i=0;i<=LW;i++){const a=(j0*LW+Math.min(i,LW-1))*3,q=a+LW*3,h=i*4;hang[h]=dg[a]*(1-fj)+dg[q]*fj;hang[h+1]=dg[a+1]*(1-fj)+dg[q+1]*fj;hang[h+2]=dg[a+2]*(1-fj)+dg[q+2]*fj;hang[h+3]=(1-VN[a/3|0]*o.toi)*den;}
    let hi=seed+j*977&0x3ffff;
    for(let i=0;i<W;i++,n+=3){
      const p=src[row+i],h=(i>>2)*4,f=(i&3)*.25,e=1-f;let r=p&255,b=p>>>16&255;if(sac){r=src[row+(i>=sac?i-sac:i)]&255;b=src[row+(i+sac<W?i+sac:i)]>>>16&255;}
      let x=r+hang[h]*e+hang[h+4]*f,y=(p>>>8&255)+hang[h+1]*e+hang[h+5]*f,z=b+hang[h+2]*e+hang[h+6]*f;
      const R=T0[x>1023?1023:x|0],G=T1[y>1023?1023:y|0],B=T2[z>1023?1023:z|0],Y=R*.3+G*.55+B*.15,v=hang[h+3]*e+hang[h+7]*f;
      hi=hi+5&0x3ffff;const nh=HAT[hi]*ho;x=(Y+(R-Y)*bh)*v;y=(Y+(G-Y)*bh)*v;z=(Y+(B-Y)*bh)*v;
      if(chop){x+=(cm[0]-x)*chop;y+=(cm[1]-y)*chop;z+=(cm[2]-z)*chop;}
      x+=nh;y+=nh;z+=nh;RA[n]=x<0?0:x>255?255:x;RA[n+1]=y<0?0:y>255?255:y;RA[n+2]=z<0?0:z>255?255:z;
    }
  }
}
// Phủ lớp chữ vẽ kiểu game (360 × 640) lên trên cùng, sau hậu kỳ nên luôn sắc nét.
const chuBuf=new Uint32Array(E.W*E.H);
function phuChu(fn){chuBuf.fill(0);E.layer(chuBuf,fn);for(let y=0;y<E.H;y++)for(let x=0;x<E.W;x++){const p=chuBuf[y*E.W+x];if(p)for(let j=0;j<3;j++){let n=((y*3+j)*W+x*3)*3;for(let i=0;i<3;i++,n+=3){RA[n]=p;RA[n+1]=p>>>8;RA[n+2]=p>>>16;}}}}
// Đưa cả khung 360 × 640 của game lên màn hình qua máy quay HD.
const khungGame={w:180,h:320,width:360,height:640,data:null};
function dan(buf,o={}){khungGame.data=buf;anh(khungGame,90,160,{ay:.5,...o});}
module.exports={W,H,U,F,L,RA,cam,S,moi,P,anh,Vai,chup,khoi,manh,dagiac,net,vong,sang,tia,loe,cotSang,set,mua,hatBay,manhVang,bui,tocTron,tocNgang,rung,tho,nhieu,soi,hauKy,phuChu,dan,clamp,ease,lerp,vao,ra,nay,rgb};
