// Tập 3: Anh Nhện về Hẻm 7. 150 nhịp mỗi phút.
const S=require('./san-khau.cjs'),{P,N,K,M,act,NHEN,muc,trang,vang,do_,la,xanh,DAT,nv,nhen,chuTo,no,nhan,tua,FL}=S;
const {anh,cam,sang,loe,set,hatBay,manhVang,bui,tocTron,tocNgang,rung,tho,soi,khoi,net,vong,cotSang,clamp,ease,lerp,vao,ra,nay}=P;
const post=o=>Object.assign(P.S.post,o),HONG={c:'#ffd6ea',d:[1,-1],n:1.4},to=(x0,y0,x1,y1,w=.8)=>{net(x0,y0,x1,y1,w*2.4,'#9fb4ff',.35);net(x0,y0,x1,y1,w,'#ffffff');};
const day=(y,o=0,x0=90)=>{for(let j=0;j<4;j++){let px=-60,py=null;for(let x=-60;x<=240;x+=6){const g=Math.exp(-((x-x0)**2)/900)*o,Y=y+j*3.6+Math.sin((x+60)/300*Math.PI)*(8+j*2)+g;if(py!==null)net(px,py,x,Y,1.1,j%2?'#0b0918':'#241d42');px=x;py=Y;}}};
const sau=(x,y,k,o={})=>nv(3,o.dang||'dung',x,y,k,o);
const om=(x,y,k,t,d='ngoi')=>{anh(NHEN[d],x-20*k*.4,y-9.5*k,{k:k*.8,ay:.5,goc:-.04});sau(x,y,k,{vien:HONG});};
module.exports=()=>({
  ten:'Anh Nhện về Hẻm 7',bpm:150,tua:tua('NẾU ANH NHỆN','VỀ HẺM 7?','#ff9ec6',2),
  canh:[
    {nhip:5,ve(t){ // Đu giữa rừng cao ốc, máy bám theo và nghiêng theo cú đu.
      const a=t/60*Math.PI,g=Math.sin(a)*.95,x=90+Math.sin(g)*42,y=70+Math.cos(g)*74;cam.z=1.18+Math.cos(a)*.12;cam.x=lerp(90,x,.5);cam.y=lerp(150,y,.4);cam.g=-g*.2;tho(t);rung(t,.5);N.caoOc(t,{luc:'hoang',dich:t*7+Math.sin(a)*30});
      tocNgang(t,{n:26,a:.35,c:'#ffd6ea'});to(90+t*.1,-80,x+8,y-34);for(let i=5;i>0;i--){const b=(t-i*2.2)/60*Math.PI,h=Math.sin(b)*.95;nhen('du',90+Math.sin(h)*42-i*3,70+Math.cos(h)*74+34,3.6,{a:.12,goc:-h*.5});}nhen('du',x,y+34,3.7,{goc:-g*.5,vien:HONG});loe(118,112,.7,'#ffd9a0',.1);
      post({sac:2,vuot:[Math.cos(a)*14,0],lanh:'#20103a',tp:1.08});
    },tieng:[[0,'vut',1.2],[.5,'vut',1],[1,'vut',1.2],[1.5,'vut',1]],thoai:[[.05,'nhen_mo']]},
    {nhip:5,ve(t){ // Vào tới hẻm: bắn tơ, tơ không dính vào đâu. Đứng lơ lửng, rồi rơi.
      const TREO=22,ROI=96,k=ease(t/TREO),x=lerp(-40,90,k),r=t-ROI,y=t<TREO?lerp(40,104,Math.sin(k*1.57)):r<0?104+Math.sin(t*.12)*1.4:104+r*r*.32;cam.z=t<TREO?1.1:r<0?lerp(1.1,1.5,ease((t-TREO)/60)):1.35;cam.x=lerp(80,92,k);cam.y=r<0?128:128+r*2.6;tho(t);
      N.hem(t,{luc:'hoang',den:1});if(t>6&&r<0)to(x+10,y-30,x+26+t*.2,Math.max(-120,y-40-(t-6)*7));nhen('du',x,y+34,3.6,{vien:HONG,goc:t<TREO?.3*(1-k):r>0?r*.05:Math.sin(t*.1)*.05});
      if(t>40&&r<0)for(let i=0;i<3;i++)if(t>40+i*12)chuTo('?',116+i*13,92-i*9+Math.sin(t*.1+i)*2,.9+i*.15,vang,{p:1,goc:.12*i});if(r>0)tocTron(x,y,t,{a:.4,n:30});soi(DAT,{a:.42,t});post({sac:r>0?6:1.5,vuot:r>0?[0,r*3]:t<TREO?[(1-k)*50,0]:null});
    },tieng:[[0,'vut',1.1],[.15,'phun',1],[1.6,'roixuong',1]],thoai:[[.32,'nhen_dau']]},
    {nhip:3,ve(t){ // Trúng chùm dây điện.
      const d=t<46,f=d&&t%26<4,v=Math.sin(t*.5)*Math.max(0,12-t*.18);cam.z=1.5+(t<4?.2:0);cam.x=90;cam.y=122;rung(t,d?5-t*.07:0);N.hem(t,{luc:'dem',den:d?.3:0,chop:f?.7:0});day(76,16+v);
      nhen('treo',90,166+v,4.2,f?{nh:'#ffffff',nk:.92,vien:{c:'#7fe9ff',d:[1,0],n:1.4}}:{vien:HONG});if(d)for(let i=0;i<7;i++){const a=i*.9+t*.7;set(90,92+v,90+Math.cos(a)*70,100+Math.sin(a)*70,(t>>1)*5+i,{w:.8,nhanh:1,c:i%2?'#ffe08a':'#7fd8ff'});}
      if(d){sang(90,110,80,xanh,f?.5:.3);manhVang(90,90,t,{n:40,c:['#ffe08a','#ffffff','#7fe9ff'],v:4,s:2.4});}else{bui(90,120,t-46,{n:10,r:10,c:'#6d678a'});hatBay(t,{n:14,c:['#ffce76']});}soi(DAT,{a:.42,t});if(t>4&&d)no('XẸT!',90,206,t-4,xanh,2);post({danh:t<2?'trang':t<4?'den':null,sac:d?7:2,lanh:'#0a1440'});
    },tieng:[[0,'set',1.1],[0,'dien',1.3],[.35,'dien',1.1],[.85,'vo',.6]]},
    {nhip:4,ve(t){ // Chú Sáu trờ tới, đèn xe quét ngang.
      const u=ra(t/22),x=lerp(260,122,u);cam.z=1.2;cam.x=94;cam.y=150;cam.g=.02;tho(t);N.hem(t,{luc:'dem',den:.35});day(66,14);nhen('treo',72,150+Math.sin(t*.06)*2,3.4,{vien:{c:'#fff0c0',d:[1,0],n:1.4}});
      sau(x,DAT,3.9,{lat:true,dang:t<26?'dung':'danh',goc:t<22?-.1*(1-u)-(t>14?.05:0):0,vien:{c:'#9fb4ff',d:[-1,-1],n:1.3}});for(let i=0;i<9;i++)sang(x-36-i*9,DAT-26,8+i*3.4,'#fff0c0',.24*(1-i/10));loe(x-34,DAT-27,1.1,'#fff0c0');if(t<34)for(let i=0;i<3;i++)bui(x+34,DAT,(t+i*5)%22,{n:6,r:6,hat:i});
      soi(DAT,{a:.5,t});if(t>26&&t<60)for(let i=0;i<3;i++)vong(x-30,DAT-58,(t-26)*2+i*9,1,vang,clamp(1-(t-26)/34));post({vuot:t<14?[(14-t)*4,0]:null,sac:2,lanh:'#0a1030'});
    },tieng:[[0,'mayxe',1.2],[.42,'bip',1.6],[.56,'bip',1.6]],thoai:[[.24,'nhen_hai']]},
    {nhip:5,ve(t){ // Mặt đối mặt, lộn ngược.
      cam.z=1.12+t*.0011;cam.x=88;cam.y=140;cam.g=-.02;tho(t);N.hem(t,{luc:'dem',den:.35,mo:1});day(26,30,96);nhen('treo',96+Math.sin(t*.035)*4,196,5.8,{goc:Math.sin(t*.035)*.05,vien:{c:'#fff0c0',d:[1,0],n:1.4}});sang(170,170,70,'#fff0c0',.35);
      for(let i=0;i<3;i++){const y=126+((t*.9+i*19)%60);vong(76+i*17,y,0,1.7,'#bff0ff',.95,1,1.6);}post({lanh:'#0a1030',sac:1.5,dai:.5,toi:.95});
    },tieng:[],thoai:[[.1,'nhen_cao']]},
    {nhip:3,ve(t){ // Rồ ga.
      const g=Math.sin(t*1.7)*(.5+t*.012);cam.z=1.25+ease(t/72)*.35;cam.x=lerp(84,100,t/72);cam.y=164;cam.g=-.04-t*.0008;rung(t,.6+t*.03);N.hem(t,{luc:'dem',den:.4});om(88,DAT+g*.6,4.7,t);for(let i=0;i<5;i++)bui(34-i*4,DAT,(t*1.4+i*8)%30,{n:7,r:9,song:30,hat:i,c:'#8d86ad'});
      for(let i=0;i<8;i++)sang(128+i*9,DAT-32,9+i*3,'#fff0c0',.2);loe(128,DAT-33,.7+t*.012,'#fff0c0');manhVang(48,DAT,t%14,{n:12,c:['#ffce76','#ff8a4a'],v:3,s:1.6,huong:3.5,xoe:.8,song:14});soi(DAT,{a:.5,t});post({sac:2+t*.06,zoom:t*.0014,zx:100,zy:150,tp:1.1,lanh:'#0a1030'});
    },tieng:[[0,'mayxe',1.1],[.4,'mayxe',1.3],[.8,'mayxe',1.6]],thoai:[[.12,'nhen_om']]},
    {nhip:6,ve(t){ // Rượt đuổi tốc độ cao, quay như phim hành động.
      const v=t*17,n=t%48,nhay=t>50&&t<98?Math.sin((t-50)/48*Math.PI):0,y=DAT-nhay*56,x=92+Math.sin(t*.07)*10;cam.z=1.3-nhay*.12;cam.x=lerp(92,x,.6);cam.y=150-nhay*18;cam.g=-.09+Math.sin(t*.06)*.06;rung(t,nhay>0?.7:2.4);N.hem(t,{luc:'dem',dich:v,den:1});
      tocNgang(t,{n:60,a:.6,c:'#ffe9c0',v:34});to(x-22,y-44,x-50,y-72+Math.sin(t*.4)*8);anh(NHEN.du,x-56,y-66+Math.sin(t*.3)*6,{k:3,ay:.5,goc:-.9+Math.sin(t*.3)*.16,vien:HONG});sau(x+12,y,4.2,{dang:'nhay',goc:nhay?lerp(-.3,.22,(t-50)/48):-.14,datBong:DAT,vien:HONG});
      for(let i=0;i<9;i++)sang(x+50+i*9,y-30,8+i*3,'#fff0c0',.2);loe(x+48,y-30,.9,'#fff0c0');if(!nhay)for(let i=0;i<4;i++)manhVang(x-26,DAT,(t+i*4)%16,{n:12,c:['#ffce76','#ff7a3a','#ffffff'],v:5,s:1.8,huong:3.4,xoe:.7,song:16,hat:i+t%3});if(t>=98&&t<130)bui(x,DAT,t-98,{n:16,r:14});
      soi(DAT,{a:.45,t:t*2});if(t>10)P.S.sau.push(()=>chuTo('Á'.repeat(4+(t/9|0)%4)+'!',84,62+Math.sin(t*.5)*3,1.25+Math.sin(t*.4)*.08,'#ffb3d4',{goc:-.12}));P.S.post.song.push({x,y:DAT,r:(t-98)*6,w:24,a:t>=98&&t<120?34*(1-(t-98)/22):0});post({sac:5,vuot:[44,nhay?-6:0],tp:1.12,lanh:'#0a1030'});
    },tieng:[[0,'mayxe',1.8],[.3,'vut',1.2],[.83,'mayxe',2],[.86,'vut',1.2],[1.63,'dam',.8],[1.65,'xuoc',1],[2,'bip',1.4]]},
    {nhip:4,ve(t){ // Kẹt xe. Đứng im.
      cam.z=1.04;cam.y=162;N.hem(t*.2,{luc:'hoang',den:.9});const o={am:[.92,.88,.95]};for(const [i,x] of [6,60,130,182].entries())sau(x,DAT-20,2.7,{...o,dang:'kham',lat:i%2>0,ben:1});khoi(-60,DAT-20,300,.1,muc);om(92,DAT,3.5,t,'met');for(const x of [20,162])sau(x,DAT+3,3.2,{dang:'kham',ben:1});
      for(let i=0;i<6;i++){const y=DAT-20-(t*.35+i*13)%50;vong(20+i*30,y,0,3+i%3,'#a59cc0',.18);}soi(DAT+3,{a:.35,t:t*.3});if(t>8)nhan('KẸT XE',52,t-8,do_,1.05);if(t>26)nhan('3 TIẾNG SAU',78,t-26,vang,.9);post({bh:.8,toi:.9,am:'#ffeedd'});
    },tieng:[[0,'xuoc',.8],[.5,'bip',.7],[.75,'bip',.9],[1.2,'bip',.6],[.3,'de',.6]]},
    {nhip:6,ve(t){ // Máy ngước lên toà nhà cao nhất xóm. Rất oai. Có ba tầng.
      const u=ease(t/66);cam.z=lerp(2.1,1.08,ease((t-34)/52));cam.x=lerp(104,90,u);cam.y=lerp(206,146,u);tho(t,.7);N.hem(t,{luc:'sang',den:1,noc:false});
      const X=56,s=1.02,T=DAT-122;for(let i=0;i<7;i++)cotSang(X+31,T-4,8,34,170,Math.PI+(i-3)*.32+Math.sin(t*.01)*.05,'#fff0c0',.55);khoi(X-2,T-2,66,126,muc);khoi(X,T,62,122,'#2a9d8f');khoi(X,T,62,3,'#a5f0df');khoi(X+56,T,6,122,'#1f7a70');for(let j=0;j<3;j++){const y=T+13+j*37;khoi(X+7,y,46,19,'#0f3f48');khoi(X+9,y+2,19,15,vang);khoi(X+32,y+2,19,15,'#fff1bd');khoi(X+4,y+23,52,2,trang);for(let i=0;i<13;i++)khoi(X+5+i*4,y+23,1,9,trang);}
      anh(P.chup('co7',()=>{E.rect(1,1,1.5,30,'#cfd8ee');E.rect(2.5,2,20,12,do_);E.star?.();E.type('7',9,4,vang,1);},[0,0,26,32]),X+30,T,{gio:{a:2,f:.15,t:-t*.2,tu:0}});
      sau(154,DAT,2.8,{dang:'danh',lat:true,vien:{c:'#fff0c0',d:[1,-1],n:1.3}});nhen('dung',30,DAT,2.7,{vien:{c:'#fff0c0',d:[1,-1],n:1.3}});soi(DAT,{a:.42,t});loe(X+31,T-2,.7*u,'#fff0c0');if(t>84)no('3 TẦNG',88,64,t-84,vang,1.75);if(t>112)for(let i=0;i<3;i++)if(t>112+i*9)for(const [r,c] of [[2.6,muc],[1.8,trang]])vong(24+i*7,DAT-74,0,r,c);
      post({sac:1.4,toi:.7});
    },tieng:[[0,'phanh',.8],[1.4,'dam',.8],[1.9,'de',.7]],thoai:[[.1,'nhen_toi']]},
    {nhip:5,ve(t){ // Thôi kệ, vẫn leo lên đu.
      if(t<66){const k=ease((t-6)/50);cam.z=1.3;cam.y=lerp(170,96,k);cam.x=90;cam.g=.04;tho(t);N.hem(t,{luc:'sang',den:1,noc:false});const X=60,T=DAT-122;khoi(X-2,T-2,66,126,muc);khoi(X,T,62,122,'#2a9d8f');khoi(X,T,62,3,'#a5f0df');for(let j=0;j<3;j++){const y=T+13+j*37;khoi(X+7,y,46,19,'#0f3f48');khoi(X+9,y+2,19,15,vang);khoi(X+32,y+2,19,15,'#fff1bd');khoi(X+4,y+23,52,2,trang);}
        nhen('dung',91+(t%12<6?1.5:-1.5),lerp(DAT,T+2,k),2.7,{goc:(t%12<6?.1:-.1),vien:HONG});soi(DAT,{a:.4,t});if(t>8)nhan('THÔI KỆ!',226,t-8,'#ffb3d4',1);post({sac:1.4});}
      else{const u=t-66,a=-Math.PI/2+u/60*Math.PI,g=Math.sin(a)*.95,x=90+Math.sin(g)*42,y=70+Math.cos(g)*74;cam.z=1.2;cam.x=lerp(90,x,.5);cam.y=lerp(150,y,.4);cam.g=-g*.2;rung(u,.5);N.caoOc(u,{luc:'hoang',dich:u*7});tocNgang(u,{n:26,a:.35,c:'#ffd6ea'});to(90,-80,x+8,y-34);nhen('du',x,y+34,3.7,{goc:-g*.5,vien:HONG});loe(118,112,.7,'#ffd9a0',.1);post({sac:2,vuot:[14,0],chop:Math.max(clamp(1-u/8),clamp((u-46)/8)),lanh:'#20103a'});}
    },tieng:[[.1,'bong',1],[.35,'bong',1],[.6,'bong',1],[1.1,'vut',1.4]]}
  ]
});
