// Đồ nghề chung cho các tập phim: diễn viên, đạo cụ, chữ lớn, tựa mở đầu.
const P=require('./phim.cjs'),N=require('./phong.cjs'),{chu,cau}=require('./phu-de.cjs');
const K=E.game.kit,{act,BUA,DEP,DUM,GANG,VIEN,CHEN,NHEN,MAM}=K,M=E.mix;
const {anh,chup,cam,S,vong,sang,clamp,ease,lerp,ra,vao,nay}=P;
const muc='#0a0716',trang='#fff6df',vang='#ffd23f',do_='#ff4957',la='#7dff9a',xanh='#7fe9ff',DAT=N.DAT;
const bong=(x,y,r,a=.45)=>vong(x,y+.6,0,r,'#05030c',a,1,.16);
// Một người trong hẻm. dang có số 0 ở cuối là tay không.
function nv(id,dang,x,y,k,o={}){
  let s=act(id,dang,o.ben||0);if(s.blink&&(E.frame+17*id)%218<8)s=o.nham===false?s:{...s,data:s.blink};
  if(o.bong!==0)bong(x,Math.max(y,o.datBong??y),8.5*k*(o.bong??1)*.9);
  anh(s,x,y,{k,ax:.5,ay:(s.h-1)/s.h,...o});
}
const tay=(dang,k,lat)=>act.hand(dang,k,lat);
// Bà Tư cầm đồ: 'bua', 'gang' hay 'dep' có sẵn trong tay.
function ba(dang,x,y,k,o={}){
  const {cam:c,goc:g=0,...q}=o;nv(1,dang.replace(/0$/,'')+(c==='dep'?'':'0'),x,y,k,q);const [hx,hy]=tay(dang.replace(/0$/,''),k,q.lat);
  if(c==='bua')anh(BUA,x+hx+Math.sin(g)*5*k,y+hy-Math.cos(g)*5*k,{k:k*.5,goc:g,ay:.5,vien:q.vien,am:q.am});
  if(c==='gang')anh(GANG[o.vienChe??6],x+hx,y+hy-3.2*k,{k:k*.42,ay:.5,lat:q.lat,am:q.am});
  return [x+hx,y+hy];
}
// Tách áo choàng lá chuối khỏi thân để tà áo bay riêng.
const tach={};
function ao(d){if(tach[d])return tach[d];const s=DUM[d],w=s.width,h=s.height,A=new Uint32Array(s.data.length),B=s.data.slice(),xanhLa=p=>{const r=p&255,g=p>>>8&255,b=p>>>16&255;return p&&g>r*1.25&&g>b*1.12;};
  for(let y=h*.44|0;y<h;y++){let a=w,b=-1;for(let x=0;x<w;x++)if(xanhLa(s.data[y*w+x])){a=Math.min(a,x);b=Math.max(b,x);}if(b<0)continue;let l=0;for(let x=a-3;x<=b+3;x++){if(x<0||x>=w)continue;const p=s.data[y*w+x];if(xanhLa(p)){l=p;A[y*w+x]=p;B[y*w+x]=0;}else if(x<a||x>b){if(p){A[y*w+x]=p;B[y*w+x]=0;}}else A[y*w+x]=l||p;}}
  return tach[d]=[{...s,data:A},{...s,data:B}];}
function dum(dang,x,y,k,o={}){
  if(o.bong!==0)bong(x,y,17*k*(o.bong??1));const q={k,ax:.5,ay:40.5/42,...o},[A,B]=ao(dang),bay=o.bay??1.4;
  if(bay&&!o.goc)anh(A,x,y,{...q,gio:{a:bay*3,f:.045,t:-E.frame*.13*(o.nhanh||1),tu:.42}});else anh(A,x,y,q);
  anh(B,x,y,q);
}
const NGON=[16.5,-34.5]; // đầu hai ngón tay của Đùm, tính theo cỡ 1
const nhen=(d,x,y,k,o={})=>anh(NHEN[d],x,y,{k,ax:.5,ay:23/24,...o});
// Mắt Đùm loé vàng.
function mat(x,y,k,a=1,lat=false){for(const d of [-1,1])sang(x+d*2.4*k,y-31*k,4*k,'#ffe27a',a);}
// Chữ lớn trong cảnh. Dính vào màn hình (p=0) nếu không nói khác.
const chuAnh=(s,c,k=2,vien=muc)=>chup('chu'+s+c+k+vien,()=>chu(s,90,14,c,k,vien),[0,0,180,40]);
function chuTo(s,x,y,k,c,o={}){const cu=E.typeWidth(s,2);anh(chuAnh(s,c,cu<170?2:cu<235?1.5:1,o.vienChu),x,y,{k,ay:20/40,p:0,am:[1,1,1],...o});}
// Chữ nổ truyện tranh: phình ra, nghiêng, rung rồi đứng.
const no=(s,x,y,t,...a)=>{if(t>=0)S.sau.push(()=>noVe(s,x,y,t,...a));};
function noVe(s,x,y,t,c=vang,k=2.4,o={}){
  const q=t<4?lerp(.3,1.35,t/4):lerp(1.35,1,ease((t-4)/7)),g=(o.goc??-.09)+Math.sin(t*2)*Math.max(0,.05-t*.003),n=11,w=E.typeWidth(s,2)/2*k*q*.62+15,h=13*k*q;
  for(const [m,col] of [[1.14,muc],[1,c],[.82,trang]]){const pt=[];for(let i=0;i<n*2;i++){const a=i*Math.PI/n+.1+g,r=(i%2?.82:1.32+(i%4?.1:0))*m;pt.push([x+Math.cos(a)*w*r,y+Math.sin(a)*h*r]);}P.dagiac(pt,col,1,0);}
  chuTo(s,x,y,k*q*.62,do_,{goc:g});
}
// Dòng chú thích kiểu biển phim, trượt vào.
const nhan=(s,y,t,...a)=>{if(t>=0)S.sau.push(()=>nhanVe(s,y,t,...a));};
function nhanVe(s,y,t,c=vang,k=1){const u=ra(t/10),w=(E.typeWidth(s,2)*k*.5+9)*u;P.khoi(90-w-1,y-8*k-1,w*2+2,16*k+2,muc,1,0);P.khoi(90-w,y-8*k,w*2,1.2,c,1,0);P.khoi(90-w,y+8*k-1.2,w*2,1.2,c,1,0);if(t>4)chuTo(s,90,y+.3,k,trang);}
// Tựa câu hỏi mở đầu: có ngay từ khung đầu tiên để làm ảnh bìa, rồi vụt đi.
function tua(d1,d2,c=vang,het=2.6){return (s,ve)=>{
  if(s>het)return;const u=vao((s-het+.22)/.22),x=90-u*260,w1=E.typeWidth(d1,2),w2=E.typeWidth(d2,2),dap=1;
  chuTo(d1,x,34,(w1<150?1:150/w1*(w1<170?1:w1/ (E.typeWidth(d1,1.5))))*.98,trang,{goc:-.035});chuTo(d2,x+u*30,58,(w2<118?1.36:w2<170?160/w2:160/E.typeWidth(d2,1.5))*dap,c,{goc:-.035});
};}
const FL=(t,luc)=>{let a=0;for(const l of luc){const d=t-l;if(d>=0)a=Math.max(a,d<3?1:d<6?.25:d<9?.8*Math.exp(-(d-6)*.2):.8*Math.exp(-(d-6)*.16));}return a;};
// Hạ nhịp: trả thời gian cảnh khi có đoạn quay chậm [từ, đến, tốc độ].
function cham(t,ds){let o=0;for(let i=0;i<t;i++){let v=1;for(const [a,b,q] of ds)if(i>=a&&i<b)v=q;o+=v;}return o;}
module.exports={P,N,K,M,act,BUA,DEP,DUM,GANG,VIEN,CHEN,NHEN,MAM,muc,trang,vang,do_,la,xanh,DAT,nv,ba,dum,nhen,mat,tay,NGON,chuTo,no,nhan,tua,FL,cham,bong,chu,cau};
