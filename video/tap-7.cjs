// Tập 7: giới thiệu trùm. Cảnh chơi thật quay qua máy quay phim, xen các cảnh dựng. 150 nhịp mỗi phút.
const S=require('./san-khau.cjs'),{P,N,K,act,BUA,DEP,DUM,muc,trang,vang,do_,la,xanh,DAT,nv,ba,dum,mat,NGON,chuTo,no,nhan,tua,FL}=S;
const {anh,cam,sang,loe,set,mua,hatBay,manhVang,bui,tocTron,tocNgang,rung,tho,soi,khoi,net,vong,cotSang,clamp,ease,lerp,vao,ra,nay}=P;
const G=E.game;
const post=o=>Object.assign(P.S.post,o),LA={c:'#b9ffd0',d:[1,-1],n:1.4};
// Chạy game thật tới lúc Đùm giơ hai ngón, ép dùng đúng người cần quay. cham(f) bằng 0 thì khung đó game đứng.
const quay=(hat,ai,luc,ve,{cham=()=>1,truoc=70}={})=>{const o={
  mo(){E.mode='demo';E.input=null;G.select(8);E.reset(hat);G.enter(5);let n=0;while(n++<6000&&!(G.s.phase==='play'&&G.s.boss&&G.s.boss.t%330===(luc+330-truoc)%330)){G.s.meter=0;E.tick();}
    this.lam=()=>{const s=G.s;s.h=ai;s.swapT=0;s.meter=Math.min(s.meter,40);s.inv=Math.max(s.inv,2);E.off(0,0);E.tick();s.swapT=0;};for(let i=0;i<truoc;i++)this.lam();
    E.events=[];this.acc=0;this.f=0;this.hp=G.s.boss.hp;this.trung=-99;this.C={x:G.s.boss.x+30,y:96,z:1.9,g:.05};},
  buoc(){this.acc+=cham(this.f);if(this.acc>=1){this.acc--;this.lam();this.anh=E.buf.slice();const b=G.s.boss;if(b){if(b.hp<this.hp-3)this.trung=this.f;this.hp=b.hp;this.b=[b.x+30,b.y+34];}}
    const [x,y]=this.b||[90,80],C=this.C,z=1.42;C.z+=(z-C.z)*.12;const m=90-90/C.z,n=160-160/C.z;C.x+=(clamp(x,90-m,90+m)-C.x)*.12;C.y+=(clamp(y+42,160-n+22,160+n)-C.y)*.12;C.g*=.9;this.f++;},
  ve(t){Object.assign(cam,this.C);const d=this.f-this.trung;if(d<16){cam.z+=.12*Math.exp(-d*.25);rung(t,3.4*Math.exp(-d*.2));}P.dan(this.anh);const [x,y]=this.b||[90,80];if(d<16){sang(x,y,60,vang,.6*Math.exp(-d*.25));loe(x,y,1.1*Math.exp(-d*.25),'#ffe0a0');P.S.post.song.push({x,y,r:d*6,w:24,a:34*(1-d/16)});}
    post({sac:d<12?7-d*.4:t<8?8-t:1.2,toi:.9,loa:.7,tp:1.1,vuot:t<6?[(6-t)*26,0]:null,danh:d===0?'trang':null});ve?.call(this,t,x,y,d);}
  };return o;};
// Chạy thử cảnh chơi để lấy đúng lúc game phát tiếng.
const tiengThat=(c,them=[])=>{c.mo();const o=[],dem={},M={dep:.4,bop:.75,ting:.8,xoi:.8,tuyt:1,swap:.3,zap:.5,boom:.5};for(let f=0;f<c.nhip*24;f++){const n=E.events.length;c.buoc(f);for(const e of E.events.slice(n)){if(!(e.n in M)||f-(dem[e.n]??-99)<7)continue;dem[e.n]=f;o.push([f/60,e.n==='ting'?'keng':e.n,M[e.n]]);}}return [...o,...them];};
module.exports=()=>{
  const t={
  ten:'Trùm chặn mọi thứ bằng hai ngón tay',bpm:150,yPhuDe:222,tua:tua('TRÙM KHÓ NHẤT:','HAI NGÓN TAY',la,2.3),
  tiengRieng:(T,GAME)=>({keng(d,s,g){d.go('de',s,{g:.7*g,loc:/Hit2/,r:1.4,xa:.6});d.go('tam',s,{g:.2*g,xa:.6,d:1});}}),
  chuanBi(){for(const c of this.canh)if(c.that&&!c.tieng)c.tieng=tiengThat(c,c.them);},
  canh:[
    {nhip:5,ve(t){ // Cả hẻm ném đủ thứ, hai ngón tay chặn hết.
      const D=[14,34,52,68,84,98,108],f=FL(t,[...D,0]),d=D.findLast(x=>t>=x)??-20,u=t-d;cam.z=1.16+t*.0014+(u<10?.08*Math.exp(-u*.3):0);cam.x=94;cam.y=112;cam.g=-.03+t*.0004;tho(t);rung(t,.4+3*Math.exp(-u*.25));N.hem(t,{luc:'bao',den:.3,chop:f*.4});
      const k=4.3,X=74,Y=DAT+4,nx=X+NGON[0]*k,ny=Y+NGON[1]*k;dum('danh',X,Y,k,{bay:3,nhanh:1.8,vien:LA,am:[.72+f*.4,.88+f*.3,.95+f*.3]});mat(X,Y,k,.6);
      D.forEach((s,i)=>{const im=[BUA,K.CHEN[0],DEP,K.CHEN[1],BUA,K.VIEN[2],BUA][i]===DEP?K.VIEN[0]:[BUA,K.CHEN[0],K.VIEN[0],K.CHEN[1],BUA,K.VIEN[2],BUA][i],h=t-s,kk=im===BUA?2.4:3;if(h<-14)return;if(h<0){const e=1+h/14,a=[-.7,.2,-.3,.5,-.9,0,-.5][i];for(let j=0;j<4;j++)anh(im,lerp(230,nx+4,clamp(e-j*.06)),lerp(ny+a*160,ny,clamp(e-j*.06)),{k:kk,ay:.5,goc:h*.4,a:1-j*.26});}else if(h<60)anh(im,nx+4+h*(1.1+i%3*.5),ny-h*(2-i%2)+h*h*.09,{k:kk,ay:.5,goc:h*.3});});
      if(u<30){manhVang(nx,ny,u,{n:26,c:['#ffffff',vang,la],v:4.4,s:2,song:28,hat:d});sang(nx,ny,56,'#eaffd8',1*Math.exp(-u*.2));loe(nx,ny,1.5*Math.exp(-u*.16),'#dfffe8');P.S.post.song.push({x:nx,y:ny,r:u*5.5,w:20,a:34*clamp(1-u/22)});vong(nx,ny,u*3.4,1.6*clamp(1-u/20),'#ffffff',clamp(1-u/20));}
      soi(DAT+4,{a:.5,t});mua(t,{a:.4});post({lanh:'#06301c',tp:1.13,sac:2+5*Math.exp(-u*.3),danh:t===98||t===99?'den':t===100?'trang':null});
    },tieng:[[0,'dam',1],[0,'set',.8],...[14,34,52,68,84,98,108].map((s,i)=>[s/60,'keng',.9+i*.05]),[98/60,'dam',.8]],thoai:[[.05,'trum_mo']]},
    {nhip:5,that:1,...quay(3,2,186,function(t){if(t>10)nhan('CẢNH CHƠI THẬT',256,t-10,la,.62);})},
    {nhip:4,that:1,...quay(5,1,180,function(t){if(t>14)no('CHẶN!',90,176,t-14,'#ff9ab8',1.7);}),thoai:[[.05,'trum_xoi']],them:[[.3,'keng',.8]]},
    {nhip:3,that:1,...quay(4,3,196,function(t){if(t>10)no('CHẶN LUÔN!',90,190,t-10,'#8fb6ff',1.35);}),them:[[0,'coi',1],[.3,'keng',.9]]},
    {nhip:3,ve(t){ // Cận mặt: hắn cười, máy tiến vào, nhạc nín.
      cam.z=1.05+t*.0035;cam.g=-.05+t*.0006;tho(t,.6);khoi(-200,-200,700,700,'#04140c');N.tiaNang(t,'#0f5a34',{cx:90,cy:140,n:10,toc:.004});const k=9.2,Y=446;dum('danh',84,Y,k,{bong:0,bay:1.4,vien:LA,am:[.8,.92,.95]});mat(84,Y,k,.5+.2*Math.sin(t*.4));if(t>38)loe(107,Y-31*k,ra((t-38)/8)*1.3,'#ffe27a');if(t>12)no('HAI NGÓN LÀ ĐỦ',90,52,t-12,la,1);post({dai:0,toi:1.2,tp:1.15,sac:2,lanh:'#06301c'});
    },tieng:[[0,'vut',.8],[.63,'loe',.9]]},
    {nhip:5,ve(t){ // Bà Tư rút dép. Nắng rọi như thánh tích.
      const u=ra(t/26),h=t>=74;cam.z=h?1.5+(t-74)*.003:lerp(1.75,1.12,u);cam.x=h?104:lerp(104,92,u);cam.y=h?112:lerp(96,142,u);cam.g=h?.05:-.04+t*.0008;tho(t);rung(t,h?3.6*Math.exp(-(t-74)*.12):2*Math.exp(-t*.1));
      N.tiaNang(t,'#ff4a5e',{cx:112,cy:92,n:14,toc:.009});for(let i=0;i<8;i++)cotSang(112,92,5,30,210,i*.785+t*.012,i%2?'#fff0c0':'#ff8a9a',.7);khoi(-100,DAT+4,400,200,'#1a0610');const [hx,hy]=(nv(1,'danh0',72,DAT+6,4.9,{bong:0,vien:{c:'#ffe0a8',d:[1,-1],n:1.4}}),S.tay('danh',4.9)),x=72+hx,y=DAT+6+hy-20;sang(x,y+4,60,vang,.2);anh(DEP,x,y,{k:6.6+(h?1.2:0),ay:.5,goc:Math.sin(t*.12)*.07,vien:{c:'#fff3c0',d:[1,-1],n:1.4}});loe(x+8,y-24,.55+.25*Math.sin(t*.25),'#ffe9b0');hatBay(t,{n:50,vy:-.9});for(let k=0;k<2;k++)P.S.post.song.push({x,y,r:((t+k*30)%60)*3.6,w:18,a:13*(1-((t+k*30)%60)/60)});
      if(h)no('TRỪ DÉP!',90,46,t-74,vang,1.55);post({sac:h?8-(t-74)*.2:Math.max(2,7-t*.3),tp:1.12,lanh:'#3a0410',danh:t===74||t===75?'do':null,chop:t<5?1-t/5:0});
    },tieng:[[0,'dam',1],[0,'loe',1],[1.23,'dam',1]],thoai:[[.15,'trum_dep']]},
    {nhip:7,that:1,...quay(6,0,196,function(t,x,y,d){if(t>20&&t<150)nhan('DÉP: XUYÊN HẾT',226,t-20,do_,.8);},{truoc:16,cham:f=>f>132?.34:1})},
    {nhip:4,ve(t){ // Dép bay chậm rồi in vô mặt nạ.
      const CH=58,h=t-CH,k=4.6,Y=DAT+30;if(h<0){const u=t/CH,x=lerp(6,84,u**1.3);cam.z=1.2+u*.55;cam.x=lerp(70,98,u);cam.y=lerp(134,106,u);cam.g=-.08+u*.12;tho(t);N.hem(t*.2,{luc:'bao',den:.2,mo:1});dum(t<30?'danh':'so',118,Y,k,{bay:1.6,nhanh:.3,vien:{c:'#ffd9a0',d:[-1,-1],n:1.4}});for(let i=5;i>=0;i--)anh(DEP,x-i*5,104+i*.6,{k:3.8,ay:.5,goc:t*.16-i*.12,a:i?.16:1,vien:i?null:{c:'#fff3c0',d:[1,-1],n:1.3}});sang(x,104,34,vang,.4);tocNgang(t*.3,{n:22,a:.35,c:'#fff0c8'});mua(t,{cham:.08,a:.5});post({dai:.5,sac:3+u*4,zoom:.03+u*.04,zx:118,zy:86,toi:1.1,lanh:'#1a1030'});}
      else{const x=lerp(118,150,ra(h/20));cam.z=1.6-ra(h/30)*.35;cam.x=108;cam.y=lerp(104,128,ra(h/24));cam.g=.1*Math.exp(-h*.1);rung(t,9*Math.exp(-h*.13));N.hem(t,{luc:'bao',den:1,chop:Math.max(0,.8-h*.05)});tocTron(118,92,t,{n:60,a:.5*clamp(1-h/24),trong:.2});dum('dau',x,Y,k,{goc:.12+ra(h/20)*.2,vien:{c:'#ffd9a0',d:[-1,-1],n:1.4}});anh(DEP,lerp(98,40,ra(h/26)),lerp(94,150,(h/38)**2),{k:3.8,ay:.5,goc:-h*.3});manhVang(116,94,h,{n:60,c:['#dfe8f8','#ffffff',vang],v:5.4,s:3.4,song:46});sang(116,92,90,'#fff0c0',1.3*Math.exp(-h*.1));loe(116,92,1.8*Math.exp(-h*.1),'#ffe0a0');P.S.post.song.push({x:116,y:92,r:h*7,w:34,a:84*clamp(1-h/28)});if(h>5)no('BỐP!',66,72,h-5,vang,2.5);
        post({danh:h<2?'den':h<4?'trang':h<6?'do':null,sac:Math.max(2,14-h*.5),chop:t>90?(t-90)/6:0});}
    },tieng:[[0,'hut',.9],[58/60,'bop',1.4],[58/60,'chan',.7],[58/60,'vo',.8]]},
    {nhip:10,ve(t){ // Kết: tên game, cả nhóm tạo dáng, mời chơi.
      cam.z=1.22-ra(t/40)*.16+t*.0003;cam.y=158;tho(t,.7);rung(t,4*Math.exp(-t*.12));N.hem(t,{luc:'hoang',den:1});cotSang(20,-20,8,40,260,.35+Math.sin(t*.02)*.1,'#ffd98a',1);cotSang(160,-20,8,40,260,-.35-Math.sin(t*.024)*.1,'#7dff9a',1);
      dum('dung',90,DAT-14,3,{bay:2,nhanh:1.4,am:[.5,.62,.6],vien:LA});mat(90,DAT-14,3,.6);[1,2,3,4].forEach((id,i)=>nv(id,id===1?'danh':(t+i*9)%48<24?'nhay':'oai',[62,30,122,156][i],DAT+(i===0?6:2),i===0?3.2:2.5,{lat:i>1,vien:{c:'#ffd9a0',d:[1,-1],n:1.4}}));soi(DAT+6,{a:.45,t});hatBay(t,{n:50});
      P.S.sau.push(()=>{const q=t<5?lerp(1.8,1,t/5):1;chuTo('HẺM 7',90,36,2.05*q,vang,{goc:-.03});if(t>6)chuTo('AVENJER',90,66,1.45*(t<11?lerp(1.8,1,(t-6)/5):1),trang,{goc:-.03});});if(t>40)nhan('CHƠI MIỄN PHÍ',93,t-40,la,.8);post({sac:t<20?9-t*.35:1.5,chop:Math.max(clamp(1-t/8),clamp((t-232)/8)),tp:1.08});
    },tieng:[[0,'dam',1.2],[.1,'dam',.7],[0,'crowd',.7]],thoai:[[.75,'trum_choi']]}
  ]};
  return t;
};
