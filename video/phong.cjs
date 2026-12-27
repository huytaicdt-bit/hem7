// Phông nền nhiều lớp cho loạt phim: hẻm lúc hoàng hôn, đêm bão, bình minh, thành phố cao tầng và nền trừu tượng.
const P=require('./phim.cjs'),{Vai,anh,cam,S,sang,khoi,net,clamp,lerp,chup,rgb}=P,M=E.mix;
const DAT=212,muc='#0a0716';
const LUC={
  hoang:{troi:['#0c0a26','#2a1550','#7a2f6a','#e0705a','#ffb271'],xa:'#6a3068',giua:'#3a1c4c',may:'#ff9a7a',trang:'#ffe9b0',den:'#ffcf5c',dat:['#241d40','#151129','#0a0816'],am:[1,1,1],nen:.95},
  bao:{troi:['#04060f','#0a1230','#16264e','#2a4168','#3d5876'],xa:'#1c2c4c',giua:'#111a34',may:'#5a78a8',trang:null,den:'#ffcf5c',dat:['#16203a','#0c1226','#060812'],am:[.62,.76,1.02],nen:.6},
  dem:{troi:['#05051a','#0d0f36','#1f1c5a','#3f2f7a','#6a4a92'],xa:'#2a2358',giua:'#171338',may:'#7a6ab8',trang:'#e6ecff',den:'#ffcf5c',dat:['#1a1838','#100e24','#080712'],am:[.82,.86,1.05],nen:.75},
  lua:{troi:['#0a0208','#2c0612','#7a1420','#d8401f','#ff9a3d'],xa:'#4a1018',giua:'#26080f',may:'#ff6a35',trang:null,den:'#ff8a3d',dat:['#2a0f16','#17070d','#080306'],am:[1.05,.82,.78],nen:.8},
  sang:{troi:['#3b4fa0','#7f7fc8','#e79ab0','#ffc78f','#ffe9b8'],xa:'#a06a96',giua:'#6a4a80',may:'#fff0dc',trang:'#ffe9b8',den:'#ffd98a',dat:['#4a3f66','#2f2848','#1a162c'],am:[1,.96,.94],nen:.88}
};
const kho=new Map(),co=(k,f)=>{if(!kho.has(k))kho.set(k,f());return kho.get(k);};
const troi=l=>co('troi'+l,()=>{const v=new Vai(200,360),q=LUC[l],R=E.rng(12);v.doc(0,360*.72,q.troi).doc(360*.72,360,[q.troi.at(-1),q.troi.at(-1)]);if(l!=='bao'&&l!=='sang')for(let i=0;i<170;i++){const y=R()*170;v.r(R()*200,y,.5,.5,'#fff4d8',(1-y/190)*(.3+R()*.7));}return v;});
const matTroi=l=>co('mt'+l,()=>{const c=LUC[l].trang,v=new Vai(64,64,4);for(let y=-30;y<=30;y+=.25){const w=Math.sqrt(900-y*y);if(l==='dem'||l==='sang'||y<4||(y*4|0)%14>3)v.r(32-w,32+y,w*2,.25,M(c,l==='hoang'?'#ff7a68':'#c9d4ff',clamp((y+30)/62)));}if(l==='dem')for(const [x,y,r] of [[22,24,5],[40,38,7],[36,18,3],[24,42,4]])v.o(x,y,r,r,'#c3cdf0',.6);return v;});
const may=(l,i)=>co('may'+l+i,()=>{const v=new Vai(150,44),R=E.rng(40+i*7),c=LUC[l].may,d=LUC[l].troi[2];for(let k=0;k<26;k++){const x=20+R()*110,w=9+R()*17,y=26-(1-Math.abs(x-75)/75)*R()*14;v.o(x,y+4,w,w*.42,M(c,d,.62));v.o(x-1,y+1.6,w*.9,w*.34,M(c,d,.42));}for(let k=0;k<15;k++){const x=26+R()*98,w=6+R()*11;v.o(x,14+R()*9,w,w*.3,M(c,d,.2));}return v;});
const xa=l=>co('xa'+l,()=>{const v=new Vai(330,130),R=E.rng(77),q=LUC[l];for(let k=0;k<2;k++)for(let x=-4;x<334;){const w=R.int(9,22),h=R.int(34,84)-k*20,c=M(q.xa,q.troi[3],.35-k*.3);v.r(x,130-h,w,h,c);v.r(x+2,127-h,w*.5,3,c);if(R.chance(.3))v.r(x+w/2,130-h-9,.6,9,c);for(let a=2;a<w-2;a+=3)for(let b=4;b<h;b+=5)if(R.chance(.24))v.r(x+a,130-h+b,1,2,M(q.den,c,.45));x+=w+1;}return v;});
const giua=l=>co('giua'+l,()=>{const v=new Vai(340,130),R=E.rng(21),q=LUC[l];for(let x=-6;x<344;){const w=R.int(20,34),h=R.int(44,92),c=M(q.giua,'#000000',R()*.25);v.r(x,130-h,w,h,c);v.r(x,130-h,w,1,M(c,'#ffffff',.18));if(R.chance(.6)){const X=x+w*.3;v.r(X,130-h-10,9,8,M(c,'#ffffff',.08));v.r(X+1,130-h-2,1,2,c);v.r(X+7,130-h-2,1,2,c);}for(let a=3;a<w-4;a+=6)for(let b=6;b<h-4;b+=9)if(R.chance(.4))v.r(x+a,130-h+b,3,4.5,M(q.den,c,R()*.5+.1));x+=w+R.int(0,3);}return v;});
// Mười căn nhà mặt hẻm. Mỗi căn có bản sáng đèn và bản tắt đèn để cho tắt từng nhà.
const TUONG=['#3d3560','#2c4168','#5a2f52','#24506a','#523458','#3a4a3e','#5c3a3a','#2f3a6a','#4c3a62','#2a4a58'],BANG=['TẠP HÓA','CƠM TẤM','HỚT TÓC','SỬA XE','CÀ PHÊ','PHỞ','GIẶT ỦI','CHÈ','BÁNH MÌ','XÔI'];
const CAO=[78,96,70,104,84,92,74,100,82,90],RONG=38;
const nha=(i,on,l)=>co('nha'+i+on+l,()=>{
  const h=CAO[i],v=new Vai(RONG+8,h+16,4),R=E.rng(300+i),q=LUC[l],c=TUONG[i],X=4,Y=16,cam_=['#e25357','#2a9d8f','#e9a23b','#c65b8d','#4b7bd1'][i%5];
  v.r(X,Y,RONG,h,c);for(let k=0;k<60;k++)v.r(X+R()*RONG,Y+R()*h,1+R()*3,.5+R(),M(c,R.chance(.5)?'#ffffff':'#000000',.09));
  v.r(X,Y,RONG,1.6,M(c,'#ffffff',.38));v.r(X+RONG-3.5,Y,3.5,h,M(c,muc,.42));v.r(X,Y,.8,h,M(c,'#ffffff',.2));
  // Nóc nhà: bồn nước, ăng ten, chậu cây.
  if(i%3===0){v.r(X+6,Y-11,12,9,'#8a94ad');v.r(X+6,Y-11,3,9,'#c7d0e4');v.r(X+7,Y-2,1,2,muc);v.r(X+16,Y-2,1,2,muc);}
  else if(i%3===1){v.r(X+24,Y-15,.7,15,'#6b7290');for(let k=0;k<3;k++)v.r(X+20+k,Y-14+k*3,8-k*2,.6,'#6b7290');}
  else for(let k=0;k<4;k++){v.r(X+5+k*8,Y-3,5,3,'#a85a3a');v.o(X+7.5+k*8,Y-5,3,3,'#2f7a44');v.o(X+6.6+k*8,Y-6,1.4,1.4,'#6cc070');}
  const tang=Math.floor((h-34)/19);
  for(let f=0;f<tang;f++){const y=Y+7+f*19;for(let j=0;j<2;j++){const x=X+5+j*15,sg=on&&!((i*3+f*2+j)%5===0);v.r(x-1,y-1,12,13.5,M(c,muc,.65));v.r(x,y,10,11,sg?q.den:'#141230');if(sg){v.r(x,y,10,4,'#fff1bd');if((i+f+j)%3===0){v.r(x+3,y+4,4,7,'#5a3322');v.o(x+5,y+4,2,2,'#5a3322');}if((i+f+j)%3===1)v.r(x,y,3,11,M(q.den,'#c65b8d',.6));}else v.l(x+1,y+8,x+6,y+2,'#39406e',.5);v.r(x+4.8,y,.7,11,muc);v.r(x-1.5,y+12,13,1.4,M(c,'#ffffff',.25));}
    if((i+f)%2){const y1=y+9;for(let k=0;k<17;k++)v.r(X+2+k*2,y1,.5,5,'#aab4d0');v.r(X+2,y1,33,.6,'#cfd8ee');v.r(X+6,y1+1,4,5,['#e25357','#f3e6cf','#4b7bd1'][f%3]);v.r(X+13,y1+1,5,4,['#f3e6cf','#2a9d8f','#e9a23b'][f%3]);}
    else{v.r(X+RONG-11,y+3,8,5.4,'#b9c2d8');v.r(X+RONG-10,y+4,4,3.4,'#5d6786');v.r(X+RONG-11,y+3,8,.6,'#eef2ff');}}
  // Tầng trệt: mái bạt sọc, cửa cuốn, hàng quán.
  const g=Y+h-25;v.r(X+1,g+5,RONG-5,20,M(c,muc,.7));
  if(on){v.r(X+2,g+6,RONG-7,19,'#ffdf8f');v.r(X+2,g+6,RONG-7,5,'#fff3c9');for(let k=0;k<4;k++){v.r(X+4+k*8,g+13,6,3,['#e25357','#6cc070','#4b7bd1','#e9a23b'][(k+i)%4]);v.r(X+4+k*8,g+19,6,6,M('#8a5a34',muc,.15*k));}v.r(X+2,g+17,RONG-7,.8,'#8a5a34');}
  else for(let k=0;k<9;k++)v.r(X+2,g+6+k*2.1,RONG-7,1.2,M(c,'#ffffff',.12));
  for(let k=0;k<9;k++){const w=(RONG+2)/9;v.r(X-1+k*w,g,w,5,k%2?cam_:'#f3e6cf');v.o(X-1+k*w+w/2,g+5,w/2,1.6,k%2?cam_:'#f3e6cf');}
  v.r(X-1,g,RONG+2,.8,'#ffffff',.5);return v;
});
const bien=(i,on)=>chup('bien'+i+on,()=>{const w=E.typeWidth(BANG[i],1)+8;E.rect(1,1,w,13,muc);E.rect(2,2,w-2,11,on?['#ff3d6a','#19c3a6','#ffb02e','#ff6ad5','#3d8bff'][i%5]:'#2c2a48');E.rect(3,3,w-4,9,on?'#1a0f2e':'#15132a');E.type(BANG[i],5,4,on?'#fff6df':'#4a476a');},[0,0,66,16]);
const duong=l=>co('duong'+l,()=>{const v=new Vai(420,190),q=LUC[l],R=E.rng(8);v.doc(0,190,q.dat);v.r(0,0,420,1.4,M(q.dat[0],'#ffffff',.45));v.r(0,1.4,420,7,M(q.dat[0],'#ffffff',.1));v.r(0,8.4,420,1,muc);for(let i=0;i<40;i++)v.r(i*11,1.6,.5,6.6,M(q.dat[0],muc,.4));for(let i=0;i<260;i++){const y=10+R()*170;v.r(R()*420,y,2+R()*8*(y/60),.5,M(q.dat[0],R.chance(.5)?'#ffffff':'#000000',.12));}for(let x=0;x<420;x+=34)v.r(x,52,18,2.4,'#7a7090',.6);return v;});
const day=co('day',()=>{const v=new Vai(420,60,4),R=E.rng(5);for(let j=0;j<9;j++){const a=2+R()*20,b=2+R()*20,s=6+R()*16;for(let x=0;x<420;x+=.25){const k=(x%140)/140;v.r(x,lerp(a,b,x/420)+Math.sin(k*Math.PI)*s,.3,.5,j%3?'#07050f':'#1c1734');}}return v;});
const cot=co('cot',()=>{const v=new Vai(26,150,4);v.r(11,6,4,144,'#241d3a');v.r(11,6,1.2,144,'#4a4070');v.r(1,14,24,2.4,'#241d3a');v.r(4,22,18,2,'#241d3a');for(const x of [2,8,17,23])v.r(x-.8,11,2,3.4,'#7f88a8');v.r(5,30,7,11,'#39406a');v.r(5,30,7,1,'#6b76a8');for(let i=0;i<5;i++)v.l(13,26+i,3+i*4,44+i*3,'#0d0a1c',.5);return v;});
// Dựng hẻm. den: số nhà còn sáng đèn (0..1) hoặc hàm theo thứ tự nhà. chop: chớp trời 0..1.
function hem(t,{luc='hoang',den=1,chop=0,mo=0,may_=1,dich=0,noc=true}={}){
  const q=LUC[luc],c=1+chop*1.5,am=q.am.map((v,i)=>v*q.nen*(1+chop*[1.1,1.25,1.5][i]));
  const nen=q.am.map((v,i)=>1+chop*[1,1.3,1.9][i]);
  anh(troi(luc),90,-34,{ay:0,p:.04,k:1.02,am:nen});
  if(q.trang){sang(118,118,luc==='sang'?110:76,q.trang,luc==='sang'?.2:.24,{p:.1});anh(matTroi(luc),118,118,{ay:.5,p:.1,am:[1,1,1]});}
  for(let i=0;i<5*may_;i++){const w=300,x=((i*97+t*(.05+i*.018)+dich*.12)%w+w)%w-60;anh(may(luc,i%3),x,[44,82,20,112,66][i%5]+(luc==='bao'?-14:0),{ay:.5,p:.13+i*.02,k:luc==='bao'?1.7:1,am:nen,a:luc==='bao'?.9:.55});}
  anh(xa(luc),90-dich*.15,DAT+4,{p:.32,am:nen.map(v=>v*.95)});
  anh(giua(luc),90-dich*.3,DAT+2,{p:.58,am:nen});
  khoi(-200,DAT-14,600,40,LUC[luc].giua,1,.58);
  for(let i=-4;i<9;i++){const k=((i%10)+10)%10,x=i*(RONG-.4)+8-(dich%((RONG-.4)*10)),sg=typeof den==='function'?den(i):(i*7+90)%10/10<den;if(x<-150||x>330)continue;
    anh(nha(k,sg?1:0,luc),x+RONG/2,DAT+.5,{am:sg?am.map(v=>Math.min(1.2,v+.12)):am});if(sg)sang(x+RONG/2,DAT-12,26,q.den,.16);
    const B=bien(k,sg?1:0),wx=x+RONG/2-(E.typeWidth(BANG[k],1)+10)/2+33;if(!mo){anh(B,wx,DAT-23,{ay:1,am:sg?[1.1,1.1,1.1]:am});if(sg)sang(x+RONG/2,DAT-31,20,['#ff3d6a','#19c3a6','#ffb02e','#ff6ad5','#3d8bff'][k%5],.26);}}
  if(noc){anh(cot,28-dich,DAT+1,{p:1.02,am});anh(cot,196-dich,DAT+1,{p:1.02,am});anh(day,90-(dich%140),DAT-138,{ay:0,p:1.02,am});}
  anh(duong(luc),90-(dich%34),DAT,{ay:0,am:nen.map(v=>v*(luc==='bao'?.9:1))});
}
// Dãy cao ốc sát nhau, dùng cho Anh Nhện. Trôi ngang theo dich.
const thapAnh=(k,s,l)=>co('thap'+k+s+l,()=>{const q=LUC[l],R=E.rng(60+k*13+s),w=30+R.int(0,16),h=150+R.int(0,130)-k*20,c=M('#6a56b0','#120d33',.12+k*.3),v=new Vai(w,h);v.r(0,0,w,h,c);v.r(0,0,w,2,M(c,'#ffffff',.35));v.r(0,0,1,h,M(c,'#ffffff',.25));v.r(w-5,0,5,h,M(c,muc,.35));for(let a=3;a<w-6;a+=4)for(let b=6;b<h;b+=7)v.r(a,b,2.4,4.4,R.chance(.55)?M(q.den,c,.05+k*.12+R()*.3):M(c,muc,.3));return v;});
function caoOc(t,{luc='hoang',dich=0}={}){
  const q=LUC[luc];anh(troi(luc),90,-34,{ay:0,p:.04,k:1.02});if(q.trang){sang(118,110,80,q.trang,.4,{p:.08});anh(matTroi(luc),118,110,{ay:.5,p:.08});}
  for(let i=0;i<4;i++)anh(may(luc,i%3),((i*90-dich*.05)%300+300)%300-60,60+i*34,{ay:.5,p:.12,a:.6});
  for(let k=0;k<3;k++)for(let s=0;s<9;s++){const W_=9*36,x=((s*36+k*13-dich*(.22+k*.34))%W_+W_)%W_-70;anh(thapAnh(k,s,luc),x,380,{p:.3+k*.32,a:1});}
}
// Nền tia truyện tranh quay chậm, viền mềm, dùng cho khoảnh khắc phô diễn.
function tiaNang(t,c,{cx=90,cy=120,n=14,toc=.006,toi=.55}={}){
  const [X,Y]=P.P(cx,cy),A=[],B=[],m=rgb(muc),v=rgb(c);for(let i=0;i<=24;i++){const k=i/24,a=Math.min(1,toi*.25+k*.72),b=Math.min(1,toi*.7+k*.5);A.push((0xff000000|(v[2]+(m[2]-v[2])*a|0)<<16|(v[1]+(m[1]-v[1])*a|0)<<8|(v[0]+(m[0]-v[0])*a|0))>>>0);B.push((0xff000000|(v[2]+(m[2]-v[2])*b|0)<<16|(v[1]+(m[1]-v[1])*b|0)<<8|(v[0]+(m[0]-v[0])*b|0))>>>0);}
  const {F,W,H}=P,q=n/6.28318;for(let j=0;j<H;j+=3)for(let i=0;i<W;i+=3){const dx=i-X,dy=j-Y,g=Math.atan2(dy,dx)*q+t*toc*n+n*4,k=Math.min(24,Math.sqrt(dx*dx+dy*dy)/52|0),p=(g-(g|0)<.5?A:B)[k];for(let a=0;a<3&&j+a<H;a++){const o=(j+a)*W+i;F[o]=p;F[o+1]=p;F[o+2]=p;}}
}
function nenDoc(cs){const {F,W,H}=P,n=cs.length-1,A=cs.map(rgb);for(let j=0;j<H;j++){const m=j/H*n,k=Math.min(n-1,m|0),f=m-k,c=A[k].map((v,i)=>v+(A[k+1][i]-v)*f|0);F.fill((0xff000000|c[2]<<16|c[1]<<8|c[0])>>>0,j*W,(j+1)*W);}}
module.exports={hem,caoOc,tiaNang,nenDoc,LUC,DAT,nha,may,troi,TUONG};
// Vũ trụ: tinh vân, sao trôi theo chiều sâu, vòng cổng xoay.
const tinhVan=(i,c)=>co('tv'+i+c,()=>{const v=new Vai(260,380,1),R=E.rng(70+i),m=rgb(c);for(let y=0;y<380;y++)for(let x=0;x<260;x++){let s=0;for(let k=1;k<5;k++)s+=Math.sin(x*.02*k+Math.sin(y*.017*k+i*2)*2.2+i)*Math.cos(y*.015*k+Math.sin(x*.013*k)*1.8)/k;const a=clamp(s*.55+.1);if(a>.02&&((x+y*2)%3||a>.3))v.data[y*260+x]=(0xff000000|(6+m[2]*a*.6|0)<<16|(4+m[1]*a*.6|0)<<8|(8+m[0]*a*.6|0))>>>0;else v.data[y*260+x]=0xff100608;}return v;});
module.exports.vuTru=(t,c='#7a4ad0',{toc=1,n=130}={})=>{
  anh(tinhVan(1,c),90+Math.sin(t*.01)*6,160,{ay:.5,p:.1,k:1.15,goc:t*.0008});const R=E.rng(9);
  for(let i=0;i<n;i++){const g=R()*6.283,z=((R()*300+t*toc*(1+R()))%300)/300,r=(z*z)*230+4,x=90+Math.cos(g)*r,y=150+Math.sin(g)*r*1.3,s=.4+z*1.6;khoi(x,y,s,s,i%5?'#ffffff':'#ffd8a0',.3+z*.7,.2);if(z>.8)net(x,y,90+Math.cos(g)*(r-9*toc),150+Math.sin(g)*(r-9*toc)*1.3,s*.6,'#cfd8ff',.5,.2);}
};
