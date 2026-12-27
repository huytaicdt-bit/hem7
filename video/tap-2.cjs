// Tập 2: Bà Tư đeo găng tay vô cực. 150 nhịp mỗi phút.
const S=require('./san-khau.cjs'),{P,N,K,GANG,VIEN,CHEN,DUM,muc,trang,vang,do_,la,xanh,DAT,nv,ba,dum,mat,chuTo,no,nhan,tua,FL}=S;
const {anh,cam,sang,loe,hatBay,manhVang,bui,tocTron,tocNgang,rung,tho,soi,khoi,net,vong,cotSang,clamp,ease,lerp,vao,ra,nay}=P;
const post=o=>Object.assign(P.S.post,o),CHE=K.MAU_CHE,VANG={c:'#ffe08a',d:[1,-1],n:1.4};
const nui=(n,o={})=>{for(let i=0;i<7;i++)if(i<n)anh(CHEN[5-(i%2)],[14,40,66,93,119,146,170][i],DAT,{k:2.3,goc:Math.sin((o.t||0)*.05+i)*.012,...o.o});};
const tro=(t,n=70,k=1)=>{const R=E.rng(4);for(let i=0;i<n;i++){const x=((R()*240+t*(.25+R()*.3)*k)%240)-30,y=((R()*330+Math.sin(t*.02+i)*8-t*.16*k)%330+330)%330;khoi(x,y,.6+R()*1.5,.6+R()*1.5,i%3?'#b9aecb':'#ffd9b0',.35+R()*.5,.5+R()*.8);}};
module.exports=()=>({
  ten:'Bà Tư đeo găng tay vô cực',bpm:150,tua:tua('NẾU BÀ TƯ ĐEO','GĂNG VÔ CỰC?',vang,2),
  canh:[
    {nhip:5,ve(t){ // Găng giơ giữa vũ trụ, sáu viên chè quay quanh.
      const u=ra(t/20);cam.z=lerp(1.8,1.12,u)+t*.0012;cam.x=lerp(104,92,u);cam.y=lerp(104,140,u);cam.g=lerp(.14,-.03,u)+t*.0004;tho(t);rung(t,Math.max(0,3-t*.14));
      N.vuTru(t,'#8a4ae0',{toc:1.6});for(let i=0;i<6;i++)cotSang(106,92,5,26,190,i*1.047+t*.012,CHE[i],1.1);
      const r=t*.05;const vien=(sau)=>{for(let i=0;i<6;i++){const a=r+i*1.047,z=Math.sin(a);if((z<0)!==sau)continue;const x=106+Math.cos(a)*58,y=96+z*17-6;anh(VIEN[i],x,y,{k:1.7+z*.5,ay:.5});sang(x,y,20+z*6,CHE[i],.55);}};vien(true);
      khoi(-100,DAT+4,400,200,'#0d0620');nv(1,'danh0',70,DAT+6,5,{vien:VANG,bong:0,am:[.95,.9,1.05]});const [hx,hy]=S.tay('danh',5);const gx=70+hx,gy=DAT+6+hy-14;anh(GANG[6],gx,gy,{k:2.5,ay:.5,goc:Math.sin(t*.1)*.04,vien:VANG});
      sang(gx,gy,52+Math.sin(t*.3)*5,vang,.34);loe(gx,gy-8,.8+.3*Math.sin(t*.2),'#ffd98a');vien(false);hatBay(t,{c:CHE,n:50,vy:-.9});for(let k=0;k<2;k++)P.S.post.song.push({x:gx,y:gy,r:((t+k*30)%60)*3.4,w:18,a:15*(1-((t+k*30)%60)/60)});
      post({lanh:'#180630',tp:1.1,sac:Math.max(1.5,6-t*.3)});
    },tieng:[[0,'dam',1],[0,'loe',1]],thoai:[[.05,'bung_mo']]},
    {nhip:6,ve(t){ // Từng viên khảm vào găng, mỗi viên một góc máy.
      const o=21,n=Math.min(5,t/o|0),u=t-n*o,cho=[[11,16.4],[17.4,14.6],[24,14.8],[30,17.4],[14.4,27],[24.4,27]][n],c=CHE[n],k=5.6,gx=90,gy=140,vx=gx+(cho[0]-20)*k/2*1,vy=gy+(cho[1]-23)*k/2*1,cuoi=t>=126;
      const g=[-.2,.16,-.1,.22,-.16,0][n];cam.z=(cuoi?1.1:1.55)+(u<8?(8-u)*.05:0)+u*.004;cam.x=cuoi?90:lerp(90,vx,.7);cam.y=cuoi?140:lerp(140,vy,.7);cam.g=cuoi?0:g+u*.002;rung(u,u>8?Math.max(0,3.4-(u-8)*.35):.2);
      N.nenDoc(['#07030f',c,'#07030f']);khoi(-200,-200,700,700,'#07030f',cuoi?.35:.55,0);N.vuTru(t,c,{toc:.6,n:60});if(cuoi)for(let i=0;i<6;i++)cotSang(90,140,6,24,200,i*1.047+t*.02,CHE[i],1.4);
      anh(GANG[u>8?n+1:n],gx,gy,{k,ay:.5,vien:{c,d:[1,-1],n:1.4}});
      if(u<=8){const e=vao(u/8),a=n*1.9;for(let i=0;i<5;i++){const f=clamp(e-i*.06);anh(VIEN[n],lerp(vx+Math.cos(a)*130,vx,f),lerp(vy+Math.sin(a)*130,vy,f),{k:lerp(6,2.3,f),ay:.5,a:1-i*.2});}}
      else{const h=u-8;sang(vx,vy,60*Math.exp(-h*.1)+10,c,1.1*Math.exp(-h*.13)+.2);loe(vx,vy,1.5*Math.exp(-h*.13)+.2,c);for(let i=0;i<14;i++){const a=i*.45+n,l=h*4;net(vx+Math.cos(a)*l,vy+Math.sin(a)*l,vx+Math.cos(a)*(l+12),vy+Math.sin(a)*(l+12),1,i%2?trang:c,clamp(1-h/14));}P.S.post.song.push({x:vx,y:vy,r:h*6,w:20,a:30*clamp(1-h/16)});}
      post({tp:1.14,sac:u>8?Math.max(1,9-(u-8)):2,chop:u>8&&u<11?.35:0,chopMau:c});
    },tieng:[0,1,2,3,4,5].map(i=>[.13+i*.35,'kham'+i,1]),thoai:[[.1,'bung_du']]},
    {nhip:6,ve(t){ // Đùm hốt hoảng, máy lia theo.
      const u=t/144;cam.z=1.05+ease(u)*.35;cam.x=90;cam.y=132;tho(t,1.6);rung(t,.9+u);cam.g+=.05*Math.sin(t*.05);const z=cam.z;cam.z=1.1+u*1.1;N.hem(t,{luc:'lua',den:.4,mo:1,chop:FL(t,[0,60,110])*.4});cam.z=z;
      tocTron(90,120,t,{c:'#ffb08a',a:.28,n:40});dum('so',90,292,5,{bong:0,bay:2.4,nhanh:2.2,vien:{c:'#ffd08a',d:[1,-1],n:1.4}});for(let i=0;i<6;i++){const y=(t*2.1+i*23)%100;vong(48+i*17,60+y,0,1.7,'#bff0ff',.95,1,1.6);}
      if(t>66)for(let i=0;i<40;i++){const R=(i*37)%100/100,a=(t-66)*.9*R;khoi(118+R*46+a*.5,60+(i*29)%180-a*.4,2.2,2.2,i%2?'#6fae7a':'#ffb36a',clamp(1-a/60)*clamp((t-66)/14));}
      post({lanh:'#3a0410',tp:1.15,dai:.5,sac:3+u*3,toi:1.1});
    },tieng:[[0,'dam',.6]],thoai:[[.08,'bung_dung']]},
    {nhip:4,ve(t){ // Quay chậm kiểu "Khôôông".
      const u=t/96;cam.z=1.25+u*.4;cam.x=lerp(84,96,u);cam.y=134;cam.g=-.07+u*.1;tho(t,.7);N.hem(t*.15,{luc:'lua',den:.3,mo:1});
      for(let i=4;i>0;i--)nv(2,'danh0',74+u*22-i*4,DAT+4,5.4,{a:.12,bong:0});nv(2,'danh0',74+u*22,DAT+4,5.4,{kx:1+u*.04,vien:{c:'#ffc08a',d:[1,-1],n:1.4},goc:.06+u*.05});for(let i=0;i<3;i++){const y=122+i*3+t*(.1+i*.05);vong(108+i*7+u*22,y,0,1.5,'#bff0ff',.9,1,1.5);}
      hatBay(t*.25,{n:60,vy:-.7});soi(DAT+4,{a:.35,t:t*.2,c:'#1a0608'});post({lanh:'#3a0c10',tp:1.12,dai:.5,sac:3,zoom:.05,zx:110,zy:100});
    },tieng:[[0,'hut',.8]],thoai:[[.12,'bung_co']]},
    {nhip:3,ve(t){ // Cận kính lão, sáu màu lấp lánh trong tròng kính. Im phăng phắc.
      cam.z=1+t*.0012;tho(t,.5);P.manh(0,0,1080,1920,'#07040f');sang(90,130,120,'#5a2a90',.4);nv(1,'dung0',90,330,15,{bong:0,nham:false,am:[.8,.74,.95],vien:{c:'#ffcf7a',d:[1,-1],n:1.4}});
      for(const d of [-1,1])for(let i=0;i<6;i++){const a=t*.05+i*1.047;sang(90+d*30+Math.cos(a)*11,146+Math.sin(a)*7,6,CHE[i],.8);}
      post({dai:.95,toi:1.3,tp:1.15,sac:1.5});
    },tieng:[[0,'timm',.8],[.8,'timm',.8]],thoai:[[.24,'bung_ke']]},
    {nhip:2,ve(t){ // TÁCH!
      const x=90,y=146;cam.z=1.2+t*.02;rung(t,Math.max(0,9-t*.4));if(t<9)P.manh(0,0,1080,1920,'#ffffff');else N.vuTru(t*3,'#ffb040',{toc:4});tocTron(x,y,t,{c:t<9?'#0a0716':'#fff3c0',trong:.16,a:.95});
      anh(GANG[6],x,y,{k:6.4+t*.12,ay:.5,goc:t<4?-.1:.05});if(t>=6)no('TÁCH!',90,66,t-6,vang,2.6);sang(x-10,y-40,60,trang,1.1*Math.exp(-t*.1));P.S.post.song.push({x,y,r:t*9,w:40,a:90*clamp(1-t/30)},{x,y,r:t*5,w:20,a:40*clamp(1-t/30)});
      post({danh:t<2?'den':t<4?'vang':t<6?'trang':t<8?'do':null,sac:12-t*.3,zoom:.1,zx:x,zy:y,chop:t>26?ease((t-26)/18):0});
    },tieng:[[0,'tach',1.3]]},
    {nhip:8,ve(t){ // Dư chấn: tro bay, sáo buồn. Ai cũng kiểm tra xem mình còn không.
      const i=t<64?0:t<128?1:2,u=t-i*64;cam.z=1.35+u*.0016;cam.y=150;cam.x=[84,92,96][i]+u*.05*(i===1?-1:1);tho(t,.8);N.hem(t*.3,{luc:'dem',den:.12,may_:1});
      const o={vien:{c:'#cfd8ff',d:[1,-1],n:1.3},am:[.6,.62,.8]};if(i===0){nv(3,'kham0',52,DAT,4,o);nv(4,'kham',118,DAT,4,{...o,lat:true,vien:{c:'#cfd8ff',d:[-1,-1],n:1.3}});}else if(i===1)nv(2,'kham0',90,DAT,5.4,o);else dum('so',92,DAT,3.4,{bay:.8,nhanh:.4,...o});
      cotSang(118,-10,8,60,260,.0,'#b9c4ff',.6);tro(t,90);soi(DAT,{a:.45,t:t*.4});if(u>12)nhan(['CÒN TAY...','CÒN CHÂN...','CÒN NGUYÊN?'][i],62,u-12,i===2?la:trang,.95);
      post({bh:.45,lanh:'#0a1030',tp:1.06,dai:.5,toi:1.1,chop:t<22?1-t/22:u<5&&i?.0:0,den:i&&u<6?.6*(1-u/6):0});
    },tieng:[[.1,'gio',1],[1.4,'gio',.8]]},
    {nhip:7,ve(t){ // Chồng chén dơ tan thành bụi.
      const TAN=30,u=t-TAN;cam.z=1.22-ease(t/120)*.1;cam.x=lerp(70,96,ease(t/60));cam.y=152;tho(t);rung(u,u>0?Math.max(0,2-u*.05):0);N.hem(t,{luc:t<TAN?'dem':'sang',den:1});nui(t<TAN?7:4,{t});
      if(u>=0){const R=E.rng(6);for(let i=0;i<460;i++){const x=100+R()*80,y=DAT-R()*74,t0=R()*26,a=u-t0;if(a<0){khoi(x,y,2.2,2.2,['#f4efe2','#d9ecff','#ffe1ea','#a9713f'][i%4]);continue;}const X=x+a*(.6+R()*1.2)+Math.sin(a*.1+i)*3,Y=y-a*(.4+R()*1.1),s=2.4*(1-a/80);if(s>.2)khoi(X,Y,s,s,['#f4efe2','#d9ecff','#ffe1ea','#ffce76'][i%4],clamp(1.2-a/80));}sang(140,150,70,'#ffe0a0',.5*clamp(1-u/60));}
      nv(2,t<44?'kham0':'nhay',50,DAT-(t<44?0:Math.abs(Math.sin((t-44)/9))*12),4,{datBong:DAT,kx:t<44?1:1+Math.sin((t-44)/4.5)*.03,vien:{c:'#ffe0a8',d:[1,-1],n:1.3}});soi(DAT,{a:.42,t});if(t>110)no('SẠCH!',116,70,t-110,la,1.9);
      post({sac:1.5,chop:u>=0&&u<8?.5*(1-u/8):0});
    },tieng:[[.5,'tan',1],[1.83,'tinh',1]],thoai:[[.08,'bung_chen']]},
    {nhip:5,ve(t){ // Vui chưa được hai giây.
      const u=ra(t/14);cam.z=lerp(1.7,1.28,u)+t*.0009;cam.x=lerp(56,88,u);cam.y=150;cam.g=-.02;tho(t,.7);N.hem(t,{luc:'sang',den:1});nui(4,{t});const lun=clamp((t-30)/40);
      nv(2,'cui',140,DAT,3.3,{lat:true,ky:1-lun*.12,vien:{c:'#ffe0a8',d:[1,-1],n:1.3}});ba('nem',58,DAT,4.7,{cam:'gang',vien:VANG});const [hx,hy]=S.tay('nem',4.7);sang(58+hx,DAT+hy-10,30,vang,.5);loe(58+hx,DAT+hy-14,.7*Math.exp(-t*.03)+.2,'#ffd98a');
      if(t>66)for(let i=0;i<4;i++){const y=DAT-54+((t-66)*1.1+i*9)%38;vong(150+i*4,y,0,1.5,'#8fe4ff',.95,1,1.6);}soi(DAT,{a:.42,t});post({sac:1.5,vuot:t<6?[(6-t)*24,0]:null});
    },tieng:[[0,'vut',.8],[1.2,'ngac',1]],thoai:[[.06,'bung_rua']]},
    {nhip:2,ve(t){
      cam.z=1.2+t*.012;cam.g=t*.002;cam.x=100;cam.y=130;N.vuTru(t*2,'#8a4ae0',{toc:2.4});for(let i=0;i<6;i++)cotSang(106,92,5,26,190,i*1.047+t*.03,CHE[i],1.2);khoi(-100,DAT+4,400,200,'#0d0620');nv(1,'danh0',70,DAT+6,5,{vien:VANG,bong:0});const [hx,hy]=S.tay('danh',5),gx=70+hx,gy=DAT-8+hy;anh(GANG[6],gx,gy,{k:2.5,ay:.5,vien:VANG});sang(gx,gy,40+t,vang,.4);loe(gx,gy,1+t*.03,'#ffd98a');
      if(t>3)nhan('BÚNG NỮA NÈ!',232,t-3,vang,1);post({tp:1.12,sac:3,zoom:t*.002,zx:gx,zy:gy,chop:t>36?clamp((t-36)/12):0});
    },tieng:[[0,'hut',1]]}
  ]
});
