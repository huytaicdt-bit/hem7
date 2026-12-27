// Đấu trường: các võ sĩ là quả bóng tự nảy, vũ khí tự xoay. Kết quả do vật lý quyết định, hạt giống khác là trận khác.
//   node video/dau-truong.cjs dep,bua          thử 400 hạt giống, liệt kê những trận gay cấn nhất
//   node video/dau-truong.cjs --moi dep,xoi    chọn trận hay nhất rồi in dòng khai báo tập mới
require('../scripts/load.cjs');if(E.game.episode!==8)E.game.select(8);
const S=require('./san-khau.cjs');
const {P,N,K,act,M,muc,trang,vang,do_,la,xanh,chuTo,no,nhan,tua,nv}=S;
const {cam,anh,sang,loe,set,net,vong,khoi,dagiac,manhVang,tocTron,cotSang,hatBay,rung,tho,clamp,ease,lerp,ra,nay,vao}=P;
const post=o=>Object.assign(P.S.post,o);
const X0=9,X1=171,Y0=74,Y1=240;
// dai: tầm vũ khí tính từ mép bóng, quay: tốc độ xoay, st: sát thương, tang: mỗi lần trúng cộng thêm bao nhiêu.
const VO_SI={
  dep:{ten:'DÉP BÀ TƯ',mau:'#c07af0',vk:K.DEP,k:3.2,dai:17,quay:.115,st:5,tang:.9,di:1.75,mo:'Trúng càng nhiều, dép càng đau',mat:()=>[act(1,'oai'),48,40,22]},
  bua:{ten:'BÚA THẦN SẤM',mau:'#4fa8ff',vk:K.BUA,k:1.15,dai:23,quay:.075,st:8,tang:.55,di:1.5,mo:'Chậm mà nặng'},
  xoi:{ten:'XÔI CÔ BA',mau:'#ff6a9a',vk:null,k:1,dai:15,quay:.1,st:4,tang:.45,di:1.7,dinh:110,mo:'Dính là chậm',mat:()=>[act(2,'oai'),48,40,24]},
  ngon:{ten:'HAI NGÓN',mau:'#3cb86a',vk:null,k:1,dai:13,quay:.13,st:4,tang:.35,di:1.6,do:4,mo:'Chặn được là phản đòn',mat:()=>[K.DUM_MAT,34,40,38]}
};
class Tran{
  constructor(ai,hat){
    this.R=E.rng(hat);this.t=0;this.dung=0;this.ev=[];this.fx=[];this.so=[];this.het=0;const n=ai.length,q=this.r=n>2?14.5:19;
    this.ds=ai.map((id,i)=>{const a=this.R()*6.283,g=n===2?[[45,157],[135,157]]:[[40,112],[140,112],[40,202],[140,202]];
      return {id,...VO_SI[id],dai:VO_SI[id].dai*q/15,x:g[i][0],y:g[i][1],vx:Math.cos(a)*VO_SI[id].di,vy:Math.sin(a)*VO_SI[id].di,goc:this.R()*6.283,chieu:i%2?-1:1,hp:100,cho:0,dau:0,cham:0,trung:0,q,vet:[]};});
  }
  dau(p,n=1){const L=p.q+p.dai*n;return [p.x+Math.cos(p.goc)*L,p.y+Math.sin(p.goc)*L];}
  keu(ten,g=1){this.ev.push([this.t,ten,g]);}
  mat(p,n,ai){p.hp=Math.max(0,p.hp-n);p.dau=9;this.so.push({x:p.x,y:p.y-p.q-6,n:Math.round(n),l:34,c:ai?.mau||trang});
    if(p.hp<=0&&!p.chet){p.chet=this.t;this.dung=16;this.keu('vo',1);this.keu('bop',1);this.fx.push({x:p.x,y:p.y,t:this.t,to:1,c:p.mau,n});}}
  buoc(){
    this.t++;for(const s of this.so){s.l--;s.y-=.45;}this.so=this.so.filter(s=>s.l>0);this.fx=this.fx.filter(c=>this.t-c.t<90);for(const p of this.ds){p.x0=p.x;p.y0=p.y;p.goc0=p.goc;p.vet.unshift([p.x,p.y,p.goc]);p.vet.length=Math.min(p.vet.length,12);p.tre=Math.max(p.hp,(p.tre??100)-.45);}
    if(this.het&&this.t>this.het)return this.nhay();
    if(this.dung>0){this.dung--;return;}
    const song=this.ds.filter(p=>!p.chet);
    for(const p of song){
      const m=p.cham>0?.45:1;if(p.cham)p.cham--;if(p.cho)p.cho--;if(p.dau)p.dau--;if(p.va)p.va--;
      // Lâu quá thì cả hai nóng máu dần lên, trận nào cũng có hồi kết.
      const nong=1+Math.min(1,this.t/2400);p.goc+=p.quay*p.chieu*m*nong;p.x+=p.vx*m*nong;p.y+=p.vy*m*nong;
      if(p.x<X0+p.q){p.x=X0+p.q;p.vx=Math.abs(p.vx);this.keu('bong',.35);}if(p.x>X1-p.q){p.x=X1-p.q;p.vx=-Math.abs(p.vx);this.keu('bong',.35);}
      if(p.y<Y0+p.q){p.y=Y0+p.q;p.vy=Math.abs(p.vy);this.keu('bong',.35);}if(p.y>Y1-p.q){p.y=Y1-p.q;p.vy=-Math.abs(p.vy);this.keu('bong',.35);}
      const v=Math.hypot(p.vx,p.vy)||1,g=v+(p.di-v)*.03;p.vx*=g/v;p.vy*=g/v;
    }
    for(let i=0;i<song.length;i++)for(let j=i+1;j<song.length;j++){
      const a=song[i],b=song[j];let dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)||1;
      if(d<a.q+b.q){dx/=d;dy/=d;const o=(a.q+b.q-d)/2;a.x-=dx*o;a.y-=dy*o;b.x+=dx*o;b.y+=dy*o;const v=(a.vx-b.vx)*dx+(a.vy-b.vy)*dy;if(v>0){a.vx-=v*dx;a.vy-=v*dy;b.vx+=v*dx;b.vy+=v*dy;this.keu('bong',.7);}}
      // Hai vũ khí chạm nhau: cùng bật ngược chiều.
      if(!a.va&&!b.va){let gan=99,px=0,py=0;for(let u=.25;u<=1;u+=.25)for(let w=.25;w<=1;w+=.25){const [x,y]=this.dau(a,u),[X,Y]=this.dau(b,w),k=Math.hypot(x-X,y-Y);if(k<gan){gan=k;px=(x+X)/2;py=(y+Y)/2;}}
        if(gan<5.5){a.chieu*=-1;b.chieu*=-1;a.va=b.va=20;a.cho=Math.max(a.cho,7);b.cho=Math.max(b.cho,7);this.dung=3;this.fx.push({x:px,y:py,t:this.t,va:1,c:'#fff3c0',n:0});this.keu('dong',.6);
          for(const [p,e] of [[a,b],[b,a]])if(p.do)this.mat(e,p.do,p);continue;}}
      for(const [p,e] of [[a,b],[b,a]]){
        if(p.cho||e.chet||p.chet)continue;let cham=false;for(let u=.4;u<=1;u+=.2){const [x,y]=this.dau(p,u);if(Math.hypot(x-e.x,y-e.y)<e.q+3)cham=true;}
        if(!cham)continue;
        p.trung++;this.mat(e,p.st,p);p.st+=p.tang;p.cho=30;const [x,y]=this.dau(p),k=Math.hypot(e.x-p.x,e.y-p.y)||1;e.vx=(e.x-p.x)/k*3.1;e.vy=(e.y-p.y)/k*3.1;p.vx*=.8;p.vy*=.8;
        if(p.dinh)e.cham=p.dinh;this.dung=Math.max(this.dung,5);if(!e.chet)this.fx.push({x,y,t:this.t,c:p.mau,n:p.st});this.keu({dep:'bop',bua:'zap',xoi:'xoi',ngon:'bop'}[p.id],{dep:.75,bua:1.1,xoi:1.1,ngon:.6}[p.id]);if(p.id==='bua')this.keu('dam',.5);
      }
    }
    const con=this.ds.filter(p=>!p.chet);if(con.length<=1&&!this.het){this.thang=con[0];this.het=this.t+70;}
  }
  nhay(){const p=this.thang;if(p){p.x+=(90-p.x)*.12;p.y+=(157-p.y)*.12;p.goc+=.1;}}
}
// ---------- Hình ----------
// Chân dung tròn của võ sĩ, dựng một lần ở độ nét cao.
const mat_={};
function mat(id){if(mat_[id])return mat_[id];
  const p=VO_SI[id],v=new P.Vai(44,44,6),Q=v.width/2,L=v.data,ghi=(i,j,c)=>{L[j*v.width+i]=c;},goi=c=>typeof c==='number'?c:(m=>(0xff000000|m[2]<<16|m[1]<<8|m[0])>>>0)(P.rgb(c));
  const dam=goi(M(p.mau,'#0a0716',.62)),vua=goi(M(p.mau,'#0a0716',.4)),sg=goi(M(p.mau,'#ffffff',.45)),m=goi(p.mau),d=goi(muc),im=p.mat&&p.mat();
  for(let j=0;j<v.height;j++)for(let i=0;i<v.width;i++){const x=(i+.5-Q)/6,y=(j+.5-Q)/6,r=Math.hypot(x,y);if(r>21.6)continue;
    if(r>20.2){ghi(i,j,d);continue;}if(r>18.2){ghi(i,j,x+y<-6?sg:x+y>14?vua:m);continue;}if(r>17.4){ghi(i,j,d);continue;}
    ghi(i,j,x*.7+y>4?dam:vua);if(im){const [s,u0,v0,R]=im,u=Math.floor(u0+x/17.4*R),w=Math.floor(v0+y/17.4*R);if(u>=0&&w>=0&&u<s.width&&w<s.height){const c=s.data[w*s.width+u];if(c)ghi(i,j,c);}}}
  if(!im){const X=22,Y=22;for(let i=0;i<14;i++)v.o(X-4+i*.1,Y-5+i*.1,8-i*.5,7-i*.5,M(p.mau,'#ffffff',.04+i*.012),.35);for(const s of [-1,1]){v.o(X+s*6,Y-1,4.3,4.6,muc);v.o(X+s*6,Y-1,3.4,3.7,'#ffffff');v.o(X+s*5.2,Y-.2,1.5,1.9,muc);for(let i=0;i<9;i++)v.r(X+s*(2+i),Y-3.4-i*.42,1.2,2.4,muc);}
    for(const [w,c] of [[3.4,muc],[1.9,vang]]){v.l(X+2,Y+5,X-2.6,Y+9.6,c,w);v.l(X-2.6,Y+9.6,X+2.6,Y+9.6,c,w);v.l(X+2.6,Y+9.6,X-1.6,Y+14.6,c,w);}}
  return mat_[id]=v;}
const chanDung=(id,x,y,r,o={})=>anh(mat(id),x,y,{k:r/20.2,ay:.5,am:[1.02,1.02,1.05],...o});
function vuKhi(id,x,y,goc,q,dai,k,o={}){
  const C=Math.cos(goc),D=Math.sin(goc),L=q+dai,tx=x+C*L,ty=y+D*L;
  if(id==='ngon'){for(const d of [-1,1]){const a=goc+d*.13,A=Math.cos(a),B=Math.sin(a),w=q*.27;for(const [e,c,z] of [[w*1.45,muc,1.5],[w,'#dfe8f8',0],[w*.35,'#ffffff',0]])net(x+A*(q-2),y+B*(q-2),x+A*(L+2+z*.4),y+B*(L+2+z*.4),e,c);for(let i=1;i<4;i++){const l=lerp(q,L,i/3.4);net(x+A*l-B*w*.5,y+B*l+A*w*.5,x+A*l+B*w*.5,y+B*l-A*w*.5,w*.22,'#5f6a86');}}}
  else if(id==='xoi')for(let i=0;i<4;i++){const l=q+q*.2+i*dai*.27,X=x+C*l,Y=y+D*l,r=q*.26;vong(X,Y,0,r*1.2,muc);vong(X,Y,0,r,i===3?'#ff6f2c':'#ffe9a8');vong(X-r*.25,Y-r*.3,0,r*.42,'#ffffff');}
  else{const l=q+dai*.62-(q+dai*.62-q)*0,h=lerp(q,L,id==='bua'?.55:.5);anh(id==='bua'?K.BUA:K.DEP,x+C*h,y+D*h,{k,ay:.5,goc:goc+Math.PI/2,vien:{c:id==='bua'?'#d8f4ff':'#ffd0f0',d:[1,-1],n:1.3},...o});}
  return [tx,ty];
}
// Sân đấu: sàn gạch hẻm, vòng số 7, thành phát sáng.
let nenSan;
function sanGach(){if(nenSan)return nenSan;const v=new P.Vai(X1-X0,Y1-Y0,3),R=E.rng(12);
  for(let j=0;j<10;j++)for(let i=0;i<9;i++){const c=(i+j)%2?'#2a2056':'#1c1540';v.r(i*18,j*18,18,18,c);v.r(i*18,j*18,18,.7,M(c,'#ffffff',.09));v.r(i*18,j*18+17.3,18,.7,M(c,'#000000',.4));v.r(i*18+17.3,j*18,.7,18,M(c,'#000000',.4));for(let n=0;n<5;n++)v.r(i*18+R()*17,j*18+R()*17,1,1,M(c,R()<.5?'#000000':'#ffffff',.12));}
  const X=81,Y=83;for(const [r,c] of [[54,'#ffd23f'],[52.6,null],[47,'#ff6a9a'],[46.2,null]])if(c)for(let a=0;a<6.283;a+=.004)v.r(X+Math.cos(a)*r,Y+Math.sin(a)*r,1,1,c,.5);
  for(let i=0;i<30;i++)v.r(X-20,Y-30+i*.3,40,.4,'#ffd23f',.18);for(let i=0;i<46;i++)v.r(X+13-i*.52,Y-21+i,8.4,1.1,'#ffd23f',.3);return nenSan=v;}
function khanGia(t,y,k,n,q,hung){for(let i=0;i<n;i++){const id=1+(i*7+n)%4,x=(i+.5)*200/n-10,nh=Math.abs(Math.sin(t*.13*(1+hung*.6)+i*1.9))*(1.5+hung*5)*k*.35;anh(act(id,(t+i*13)%50<25+hung*20?'nhay0':'dung0',0),x,y-nh,{k,p:q.p??1,ay:1,lat:i%2>0,am:q.am,vien:q.vien});}}
function nenDau(t,hung=0){
  N.nenDoc(['#080516','#1b1140','#3a1a55','#120a2a','#05030c']);for(let i=0;i<4;i++)cotSang([-10,60,120,190][i],-20,6,40,230,Math.sin(t*.018+i*1.7)*.45+(i-1.5)*-.2,['#ff6a9a','#7fe9ff','#ffd23f','#c07af0'][i],1.5+hung,.9);
  khanGia(t+9,72,1.25,11,{p:.96,am:[.28,.22,.42],vien:{c:'#7a5fc0',d:[0,-1],n:1.2}},hung);khanGia(t,79,1.55,9,{am:[.5,.42,.66],vien:{c:'#ffc8e8',d:[0,-1],n:1.2}},hung);
}
function sanDau(T,t,hung){
  nenDau(t,hung);const w=X1-X0,h=Y1-Y0,neon=['#ff5fa8','#ffd23f'][T.fx.some(f=>f.to&&T.t-f.t<60)?(t>>2)%2:0];
  khoi(X0-5,Y0-5,w+10,h+22,muc);khoi(X0-4,Y0-4,w+8,h+8,'#4a3488');khoi(X0-4,Y1+4,w+8,11,'#2a1c58');for(let i=0;i<9;i++)khoi(X0+3+i*18,Y1+7,12,4.6,i%2?'#ff5fa8':'#ffd23f',.8);
  anh(sanGach(),X0,Y0,{ax:0,ay:0,k:1});for(const [a,b,c,d] of [[X0-2,Y0-2,w+4,1.6],[X0-2,Y1+.4,w+4,1.6],[X0-2,Y0-2,1.6,h+4],[X1+.4,Y0-2,1.6,h+4]])khoi(a,b,c,d,neon);
  for(let i=0;i<=8;i++){sang(X0+w*i/8,Y0,15,neon,.26);sang(X0+w*i/8,Y1,15,neon,.26);}for(let i=1;i<8;i++){sang(X0,Y0+h*i/8,15,neon,.26);sang(X1,Y0+h*i/8,15,neon,.26);}
}
const manHinh=(x,y)=>{const [X,Y]=P.P(x,y);return [X/6,Y/6];};
function dauVe(T,f,u,hung){
  const t=T.t,L=p=>[lerp(p.x0??p.x,p.x,u),lerp(p.y0??p.y,p.y,u),lerp(p.goc0??p.goc,p.goc,u)],song=T.ds.filter(p=>!p.chet);
  for(const p of song){const [x,y]=L(p);vong(x+1.5,y+p.q*.72,0,p.q*1.02,'#05030c',.5,1,.55);sang(x,y+p.q*.5,p.q*2.6,p.mau,.2);}
  // Vệt quét của vũ khí và bóng mờ của thân.
  for(const p of song){const n=p.vet.length;for(let i=8;i>=3;i-=2)if(i<n)vong(p.vet[i][0],p.vet[i][1],0,p.q*(1-i*.04),p.mau,.13*(1-i/12));
    const goc=[L(p),...p.vet];for(let i=0;i+1<Math.min(9,goc.length);i++){const [a,b,g]=goc[i],[c,d,h]=goc[i+1],r0=p.q+p.dai*.25,r1=p.q+p.dai*1.02;dagiac([[a+Math.cos(g)*r0,b+Math.sin(g)*r0],[a+Math.cos(g)*r1,b+Math.sin(g)*r1],[c+Math.cos(h)*r1,d+Math.sin(h)*r1],[c+Math.cos(h)*r0,d+Math.sin(h)*r0]],i<2?'#ffffff':p.mau,.42*(1-i/9));}}
  for(const p of song){const [x,y,g]=L(p),l=T.dung&&p.dau?Math.sin(f*3)*1.4:0,manh=clamp((p.st-VO_SI[p.id].st)/7);
    const [tx,ty]=vuKhi(p.id,x+l,y,g,p.q,p.dai,p.k*p.q/15*1.06);sang(tx,ty,11+manh*9,p.id==='bua'?xanh:p.mau,.3+manh*.3);
    if(p.id==='bua'&&f%5<3)set(tx,ty,tx+Math.cos(f*1.7)*24,ty+Math.sin(f*2.3)*24,(f>>1)*3,{w:.42,nhanh:1,a:.9});
    if(manh>.25)for(let i=0;i<5;i++){const a=f*.12+i*1.257;sang(x+Math.cos(a)*(p.q+3),y+Math.sin(a)*(p.q+3),7+manh*5,do_,.5*manh);}
    if(p.cham)for(let i=0;i<6;i++){const a=i*1.047+f*.02,X=x+Math.cos(a)*p.q,Y=y+Math.sin(a)*p.q;vong(X,Y,0,p.q*.2,muc);vong(X,Y,0,p.q*.16,'#fff0b8');}
    const v=Math.hypot(p.vx,p.vy);chanDung(p.id,x+l,y,p.q+1.6,{goc:clamp(p.vx*.05,-.2,.2),kx:p.dau>5?1.12:1+v*.008,ky:p.dau>5?.88:1-v*.006,nh:p.dau>6?'#ffffff':p.hp<30?do_:null,nk:p.dau>6?.6:(.12+.12*Math.sin(f*.25)),vien:{c:'#ffffff',d:[1,-1],n:3}});
    if(p.hp<30&&f%4===0)sang(x,y,p.q*2,do_,.35);}
  for(const e of T.fx){const a=t-e.t+u-1;if(a<0)continue;const to=e.to?1:clamp(e.n/14,.25,.9);
    if(e.to){manhVang(e.x,e.y,a,{n:70,c:[e.c,'#ffffff',vang],v:4.6,s:5,g:0,dat:999,song:70,hat:t-a|0});for(let i=0;i<3;i++)vong(e.x,e.y,a*(3-i*.7),2.4*clamp(1-a/44),i%2?vang:'#ffffff',clamp(1-a/44));sang(e.x,e.y,110,e.c,1.5*Math.exp(-a*.07));loe(e.x,e.y,1.8*Math.exp(-a*.07),e.c);P.S.post.song.push({x:e.x,y:e.y,r:a*5,w:34,a:80*clamp(1-a/36)});}
    else{const q=e.va?.5:to;manhVang(e.x,e.y,a,{n:e.va?16:12+to*20|0,c:[e.c,'#ffffff','#ffd98a'],v:2.4+q*2.2,s:1.6+q*2,g:0,dat:999,song:26+q*20,hat:e.t});sang(e.x,e.y,20+q*28,e.c,.8*Math.exp(-a*.24));if(a<16)loe(e.x,e.y,(.35+q*.8)*Math.exp(-a*.2),e.c);if(!e.va){vong(e.x,e.y,a*2.6,2*clamp(1-a/18),'#ffffff',clamp(1-a/18));if(e.n>=8)P.S.post.song.push({x:e.x,y:e.y,r:a*4.4,w:16,a:26*to*clamp(1-a/20)});}
      if(a<8&&!e.va){const r=(9+to*13)*(1-a/9);for(let i=0;i<8;i++){const g=i*.785+e.t,z=i%2?.45:1;net(e.x,e.y,e.x+Math.cos(g)*r*z*1.7,e.y+Math.sin(g)*r*z*1.7,2.2*(1-a/8),'#ffffff');}}}}
  // Số máu mất nằm sau hậu kỳ để luôn đọc được.
  for(const s of T.so){const [x,y]=manHinh(s.x,s.y),tuoi=34-s.l,k=(s.n>=10?1.7:1.15)*(tuoi<5?lerp(.4,1.35,tuoi/5):1);P.S.sau.push(()=>chuTo('-'+s.n,clamp(x,16,164),clamp(y,66,236),k,s.n>=10?'#ff5a6a':trang,{a:clamp(s.l/10)}));}
}
// Bảng máu dính vào màn hình, trượt xuống sau khi tựa bay đi.
function bangMau(T,f){const u=ra(f/18);P.S.sau.push(()=>{const n=T.ds.length;T.ds.forEach((p,i)=>{
  const w=n===2?80:80,x=i%2?94:6,y=(n===2?38:26+(i>>1)*22)-(1-u)*60,h=n===2?8:5,lat=i%2>0,hp=p.hp/100;p.tre??=100;
  khoi(x-1.5,y-1.5,w+3,h+3,muc,1,0);khoi(x,y,w,h,'#3a1730',1,0);khoi(lat?x+w-w*p.tre/100:x,y,w*p.tre/100,h,'#ffffff',.85,0);khoi(lat?x+w-w*hp:x,y,w*hp,h,p.dau>5?'#ffffff':p.mau,1,0);khoi(lat?x+w-w*hp:x,y,w*hp,h*.28,M(p.mau,'#ffffff',.5),1,0);
  chuTo(p.ten,x+w/2,y-(n===2?9:8),(n===2?.52:.5)*(E.typeWidth(p.ten,2)>140?.92:1)*1.15,p.chet?'#7d7698':p.mau);
  if(n===2)chuTo(String(Math.ceil(p.hp)),lat?x+w-17:x+17,y+h+8,.95,trang);
});if(n===2)chuTo('VS',90,42,.7,vang);});}
function chay(ai,hat){const T=new Tran(ai,hat);let dan=null,doi=0,sat=0;while(!T.het&&T.t<4200){T.buoc();if(T.ds.length===2){const d=T.ds[0].hp-T.ds[1].hp;const n=Math.sign(d);if(n&&n!==dan){if(dan)doi++;dan=n;}}if(!sat&&T.ds.filter(p=>p.hp<30).length>=T.ds.length)sat=T.t;}
  return {hat,giay:T.t/60,thang:T.thang?.id,con:T.thang?.hp||0,doi,sat,T};}
function tim(ai,min=17,max=27,n=400){const o=[];for(let h=1;h<=n;h++){const k=chay(ai,h);if(k.thang&&k.giay>=min&&k.giay<=max)o.push(k);}return o.map(({T,...k})=>({...k,diem:k.doi*4-k.con*.35+(k.sat?8:0)})).sort((a,b)=>b.diem-a.diem);}


// Nhịp thời gian: chậm hẳn lại ngay trước đòn cuối, khựng nhẹ ở mỗi lần có người gục.
const TRUOC=19;
function tocDo(t,ko){const cuoi=ko.at(-1);if(t>=cuoi-TRUOC&&t<cuoi)return TRUOC/96;if(t>=cuoi+14&&t<cuoi+44)return .5;for(const k of ko.slice(0,-1))if(t>=k-6&&t<k+22)return .55;return 1.32;}
function tapDau({ten,ai,hat,dong,loiMo}){return ()=>{
  const T0=chay(ai,hat).T;while(T0.t<T0.het)T0.buoc();
  const ko=T0.ds.filter(p=>p.chet).map(p=>p.chet).sort((a,b)=>a-b),thang=T0.thang,khungCua=[];
  let acc=0,s=0,n=0;while(s<T0.het){acc+=tocDo(s,ko);while(acc>=1-1e-9){acc-=1;s++;khungCua[s]=n;}n++;}
  // Chỉnh màn giới thiệu dài ngắn vài phần mười giây để cú hạ gục rơi đúng phách nhạc.
  const koS=ko.map(k=>khungCua[k]/60),mo_=Math.round(((Math.ceil((2.05+koS.at(-1))/.4)*.4-koS.at(-1))*60))/60;
  let T,f_=0,ac=0,C,cuoiDanh=-99;const n2=ai.length===2;
  const tieng=T0.ev.map(([f,x,g])=>[(khungCua[f]??0)/60,x,g]);
  return {ten,bpm:150,yPhuDe:n2?222:222,tua:tua(...dong,vang,Math.min(2.3,mo_-.05)),
    moc:{vao:mo_/.4,ko:koS.map(x=>(x+mo_)/.4),het:(mo_+n/60)/.4},nhac:nhacDau,
    canh:[
      {giay:mo_,ve(t){ // Giới thiệu: chia đôi hoặc chia tư màn hình, mặt võ sĩ thật to.
        const O=n2?[[44,128],[136,196]]:[[42,112],[138,112],[42,204],[138,204]],cat=24;cam.z=1.04+t*.0007;rung(t,Math.max(.3,3.4*Math.exp(-(t%cat)*.22)*(t<cat*4?1:.3)));
        if(n2){dagiac([[-40,-40],[220,-40],[220,118],[-40,206]],M(VO_SI[ai[0]].mau,'#0a0716',.42));dagiac([[-40,206],[220,118],[220,360],[-40,360]],M(VO_SI[ai[1]].mau,'#0a0716',.42));}
        else{const G=[[-60,-160],[240,-160],[240,480],[-60,480]];[[0,3],[0,1],[3,2],[1,2]].forEach(()=>0);khoi(-60,-60,150,218,M(VO_SI[ai[0]].mau,'#0a0716',.42));khoi(90,-60,150,218,M(VO_SI[ai[1]].mau,'#0a0716',.42));khoi(-60,158,150,240,M(VO_SI[ai[2]].mau,'#0a0716',.42));khoi(90,158,150,240,M(VO_SI[ai[3]].mau,'#0a0716',.42));}
        tocTron(90,158,t,{n:54,a:.16,trong:.2});ai.forEach((id,i)=>{const [x,y]=O[i],v=VO_SI[id],b=n2?(i?1:0):i,h=t-b*cat,nhan_=h>=0?Math.exp(-h*.16):0,r=(n2?35:24)*(1+nhan_*.2),lat=i%2?-1:1,g=(n2?(i?-2.2:-.75):[-.7,-2.44,.7,2.44][i]*(1))+Math.sin(t*.09+i)*.16+nhan_*.7*lat;
          sang(x,y+r*.4,r*2.2,v.mau,.3+(t<20?.12:nhan_*.5));vuKhi(id,x,y,g,r,v.dai*r/15*.92,v.k*r/15);chanDung(id,x,y,r+3,{nh:'#ffffff',nk:t<20?0:nhan_*.5,vien:{c:'#ffffff',d:[1,-1],n:4}});});
        const nut=n2?[[-40,206],[220,118]]:null;if(nut){net(...nut[0],...nut[1],4.5,muc);net(...nut[0],...nut[1],2,'#ffffff');for(let i=0;i<9;i++)sang(-10+i*25,195.8-i*8.46,15,'#fff3c0',.4);}else{for(const [a,b,c,d] of [[90,-60,90,380],[-60,158,240,158]]){net(a,b,c,d,4.5,muc);net(a,b,c,d,2,'#ffffff');}}
        if(t%7<4)for(let i=0;i<2;i++)set(n2?-10:90,n2?196:60,n2?190:90,n2?128:260,(t>>2)+i*9,{w:.7,nhanh:2,c:i?'#ffd98a':xanh});
        const V=t-(n2?cat*2:cat*4);if(V>=0||!n2){if(V>=0)loe(90,158,1.6*Math.exp(-V*.08)+.3,'#fff3c0');}if(V>=0)no(n2?'VS':'ĐẤU!',90,160,V,vang,n2?3:2.6);
        ai.forEach((id,i)=>{if(t<60||!n2){}});post({sac:Math.max(2,9*Math.exp(-(t%cat)*.3)),tp:1.12,chop:t>mo_*60-6?(t-mo_*60+6)/6:0});
      },tieng:[...(n2?[0,1,2]:[0,1,2,3,4]).map((b,i)=>[b*.4,i===(n2?2:4)?'dong':'bop',i===(n2?2:4)?1:.5]),[mo_-.35,'vut',1]],thoai:[[.05,loiMo]]},
      {giay:n/60,mo(){T=new Tran(ai,hat);f_=0;ac=0;C={x:90,y:158,z:1.5,g:-.05};cuoiDanh=-99;},
        buoc(){
          ac+=tocDo(T.t,ko);while(ac>=1-1e-9){ac-=1;T.buoc();}f_++;
          const S_=T.ds.filter(p=>!p.chet),cham=T.t>=ko.at(-1)-TRUOC&&T.t<ko.at(-1),sau=T.t>=ko.at(-1);let a=S_,X,Y;if(cham){const q=T0.ds.find(p=>p.chet===ko.at(-1)),nan=T.ds.find(p=>p.id===q.id);a=[nan,...S_];}
          X=a.reduce((n,p)=>n+p.x,0)/a.length;Y=a.reduce((n,p)=>n+p.y,0)/a.length;if(sau){const e=T.fx.findLast(e=>e.to);if(e&&T.t-e.t<40){X=e.x;Y=e.y;}}
          const xa=Math.max(...S_.map(p=>Math.hypot(p.x-X,p.y-Y))),z=cham?clamp(2-xa*.014,1.3,1.95):sau?1.4:clamp(1.42-xa*.0052,1.03,n2?1.32:1.2),v=cham?.07:.045;C.z+=(z-C.z)*v;const bx=Math.max(0,96-90/C.z),by=Math.max(0,150-140/C.z);
          C.x+=(clamp(X,90-bx,90+bx)-C.x)*v*1.4;C.y+=(clamp(Y,158-by,158+by)-C.y)*v*1.4;C.g+=((cham?-.1:Math.sin(f_*.012)*.022)-C.g)*.05;
        },
        ve(t){
          Object.assign(cam,C);const cuoi=ko.at(-1),cham=T.t>=cuoi-TRUOC&&T.t<cuoi,sau=T.t>=cuoi,e=T.fx.findLast(e=>!e.va),a=e?T.t-e.t+ac:99,luc=e?(e.to?1:clamp(e.n/14,.25,.9)):0,hung=clamp(T.t/cuoi)*.7+(sau?.6:0);
          tho(t,.7);rung(t,a<40?luc*(e.to?8:4.2)*Math.exp(-a*.11):.15);const va=T.fx.findLast(e=>e.va);if(va&&T.t-va.t<10)rung(t+40,1.4*(1-(T.t-va.t)/10));
          sanDau(T,t,hung);dauVe(T,t,ac,hung);khanGia(t+5,322,2.7,6,{p:1.15,am:[.1,.07,.18],vien:{c:'#ff9ad0',d:[0,-1],n:1.5}},hung);hatBay(t,{n:22,c:['#ffd98a','#ff9ac8'],a:.5,sg:.15});
          if(cham){const k=clamp((T.t+ac-cuoi+TRUOC)/TRUOC);tocTron(90,150,t,{n:36,a:.16+k*.2,trong:.5-k*.14});post({dai:.5*ease(k*3),toi:1.25,bh:.75,sac:3+k*6,zoom:.03+k*.05,zx:cam.x,zy:cam.y});}
          else{let d=null;if(e&&e.to){const h=T.t-e.t;d=h<2?'den':h<4?'trang':h<6?'do':null;}else if(e&&e.n>=9.5&&a<2)d='trang';
            post({danh:d,sac:a<20?Math.max(1.4,luc*10*Math.exp(-a*.2)):1.4,zoom:a<10?luc*.045*(1-a/10):0,zx:e?.x,zy:e?.y,tp:1.1,chop:t<8?(1-t/8)*.8:0});}
          bangMau(T,t-14);const g=T.fx.findLast(e=>e.to);if(g){const h=T.t-g.t;if(h>8&&h<(sau?70:52))no(sau?'K.O.!':'BỊ LOẠI!',90,sau?120:118,h-8,vang,sau?3.4:1.9);}
        },thoai:[],tieng:[...tieng,[koS.at(-1)+.25,'crowd',1]]},
      {nhip:8,ve(t){ // Người thắng.
        cam.z=1.28-ra(t/30)*.2+t*.0005;cam.y=158;cam.g=.03*Math.sin(t*.03);tho(t);rung(t,3*Math.exp(-t*.12));const v=VO_SI[thang.id];N.tiaNang(t,v.mau,{cx:90,cy:160,n:14,toc:.008});for(let i=0;i<5;i++)cotSang(i*45,-20,6,36,240,Math.sin(t*.03+i)*.4,['#ffffff',vang][i%2],1.2);khanGia(t,330,3.4,5,{am:[.12,.08,.2],vien:{c:'#ffe9a8',d:[0,-1],n:1.6}},1);
        const y=172+Math.sin(t*.12)*4,g=-1.57+Math.sin(t*.11)*.7,r=40;sang(90,y,110,v.mau,.22);const [tx,ty]=vuKhi(thang.id,90,y,g,r,v.dai*r/15*.9,v.k*r/15);sang(tx,ty,40,thang.id==='bua'?xanh:v.mau,.8);loe(tx,ty,.8+.4*Math.sin(t*.3),'#fff3c0');chanDung(thang.id,90,y,r+3,{kx:1+Math.sin(t*.24)*.03,ky:1-Math.sin(t*.24)*.03,vien:{c:'#ffffff',d:[1,-1],n:4}});
        const R=E.rng(5);for(let i=0;i<90;i++){const x=R()*220-20,Y=((R()*380+t*(1.1+R()*1.6))%380)-30;khoi(x+Math.sin(t*.07+i)*6,Y,2.6*Math.abs(Math.sin(t*.11+i))+.4,3.4,[vang,'#ff6a9a',xanh,la,'#ffffff'][i%5]);}
        P.S.sau.push(()=>chuTo(v.ten,90,32,Math.min(1.25,164/E.typeWidth(v.ten,2)),trang,{goc:-.03}));no('THẮNG!',90,84,t-6,vang,1.8);post({sac:t<14?8-t*.5:1.5,chop:Math.max(clamp(1-t/9),clamp((t-182)/10)),tp:1.1});
      },tieng:[[0,'dam',1],[0,'crowd',.8],[.02,'loe',1]],thoai:[[.7,'dau_het']]}
    ]};
};}
// Nhạc trận đấu: càng về cuối càng dày, tắt hẳn trước đòn quyết định rồi nổ ra đúng phách.
function nhacDau(p,t){
  const {vao,ko}=t.moc,K=Math.round(ko.at(-1)),het=t.dai/.4,A=K-4,V=Math.ceil(vao-.01);
  for(let i=0;i<4&&i<vao-1;i++){p.dam(i,.7+i*.1,i%2===0);p.dong(i,i+.5,['Dm','Eb','Dm','A'][i],{ngan:true,g:.9});}p.chay(0,vao,[[0,'Dm']],{g:.8});p.don(vao-1.6,vao,1);p.dang(vao,1.4,.7);
  const HOA=[['Dm','Dm','Bb','C'],['Dm','F','Gm','A'],['Bb','C','Dm','F'],['Gm','Bb','Eb','A']],n=A-V;let k=0;p.dam(vao,1.2);p.gam(vao,26,3,.9);
  for(let a=V;a<A-.01;a+=8,k++){
    const b=Math.min(A,a+8),m=(a-V)/n,H=HOA[k%4],ha=H.map((h,i)=>[a+i*2,h]).filter(x=>x[0]<b),g=.8+m*.4;
    p.chay(a,b,ha,{g,cao:k>0});p.trong(a,b,m<.3?2:3,.7+m*.35);
    if(k%2===0&&b-a>=7)p.ken(a,(k%4===0?BA:DUMCAO).filter(x=>x[0]<b-a),{g:.8+m*.35,tren:m>.3?.8:.25});
    else for(const [i,[,h]] of ha.entries()){p.dong(i*2+a,i*2+a+.5,h,{ngan:true,g:.7+m*.3});p.dong(i*2+a+.75,i*2+a+1.1,h,{ngan:true,g:.6+m*.3});p.nen(i*2+a,Math.min(b,i*2+a+2),h,{g:.6,run:true});}
    if(m>.45)for(const [i,[,h]] of ha.entries())p.ca(i*2+a,Math.min(b,i*2+a+2),h,.6+m*.5,{a:.08,u:.3});
    if(k>0){p.dam(a,.7+m*.3);p.tranh(a+6,[[0,74,.25],[.25,77,.25],[.5,81,.25],[.75,79,.25],[1,77,.25],[1.25,74,.25],[1.5,69,.5]].filter(x=>a+6+x[0]<b),{g:.5});}if(b-a>3)p.don(b-1.5,b,.6+m*.4);
  }
  for(const x of ko.slice(0,-1)){p.dam(x,1);p.gam(x,25,2,.8);}
  p.dam(A,.8,false);for(let i=0;i<4;i++)p.d.tim(p.t(A+i),.9+i*.12);p.d.not('violin_run',p.t(A),86,{g:.1,d:p.t(3.9),a:.4,u:.05,len:k=>.3+k,xa:.7});p.dang(K,3.6,1.2,62);
  p.dam(K,1.6);p.gam(K,26,3.4,1.1);p.ca(K,K+3,'Dm',1.4,{a:.03});p.dong(K,K+2,'Dm',{g:1.1});
  const W=t.canh[2].tu/.4;p.don(W-1.2,W,.8);p.dam(W,1.3);[['D',0,2],['G',2,1],['A',3,1],['Bb',4,1.5],['C',5.5,1]].forEach(([h,a,l])=>{p.dong(W+a,W+a+l*.9,h,{g:.95});p.nen(W+a,W+a+l,h,{g:.9});p.ca(W+a,W+a+l,h,1,{a:.06});});p.chay(W,W+6.5,[[0,'D'],[W+2,'G'],[W+3,'A'],[W+4,'Bb'],[W+5.5,'C']],{g:.8});p.trong(W,W+6.4,2,.9);p.ken(W,[[0,62,.75],[.75,69,1.25],[2,71,.5],[2.5,74,.5],[3,76,1],[4,77,1.5],[5.5,79,1]],{g:1,tren:1});p.don(W+5.6,W+6.5,1);p.dam(W+6.5,1.3);p.dong(W+6.5,W+7.6,'D',{g:1.1});p.dang(W+8,1.2,.6);
}
const BA=[[0,62,.75],[.75,69,1.75],[2.5,67,.5],[3,69,.5],[3.5,72,.5],[4,74,2],[6,72,.5],[6.5,69,.5],[7,67,1]],DUMCAO=[[0,74,1],[1,77,.5],[1.5,76,.5],[2,74,1],[3,72,1],[4,70,1],[5,74,1],[6,73,1],[7,76,1]];
const tap={
  '05-dep-dau-bua':tapDau({ten:'Dép đấu búa',ai:['dep','bua'],hat:396,dong:['DÉP HAY BÚA?','CHỌN PHE ĐI!'],loiMo:'dau_bua'}),
  '06-bon-phe':tapDau({ten:'Bốn phe, một người sống',ai:['dep','bua','xoi','ngon'],hat:131,dong:['4 PHE VÀO SÂN','AI SỐNG SÓT?'],loiMo:'dau_bon'})
};
module.exports={tap,tim,VO_SI,chanDung,vuKhi};
if(require.main===module){
  const a=process.argv.slice(2).filter(x=>!x.startsWith('--'))[0];if(!a){console.log('Võ sĩ:',Object.keys(VO_SI).join(', '));process.exit();}
  const ai=a.split(','),ds=tim(ai),dem={};for(let h=1;h<=400;h++){const k=chay(ai,h);dem[k.thang||'hoà']=(dem[k.thang||'hoà']||0)+1;}
  console.log('Tỉ lệ thắng trên 400 trận:',Object.entries(dem).map(([k,v])=>k+' '+Math.round(v/4)+'%').join(', '));
  for(const k of ds.slice(0,8))console.log(`hạt ${k.hat}: ${k.giay.toFixed(1)} giây, ${k.thang} thắng còn ${Math.ceil(k.con)} máu, đổi thế dẫn ${k.doi} lần`);
  if(process.argv.includes('--moi')&&ds[0])console.log(`\nThêm vào "tap" trong dau-truong.cjs:\n  '08-${ai.join('-')}':tapDau({ten:'${ai.join(' đấu ')}',ai:${JSON.stringify(ai)},hat:${ds[0].hat},dong:['DÒNG 1','DÒNG 2'],loiMo:'dau_bua'}),`);
}
