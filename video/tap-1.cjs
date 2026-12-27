// Tập 1: Bà Tư cầm búa Thần Sấm. 150 nhịp mỗi phút, một nhịp là 24 khung hình.
const S=require('./san-khau.cjs'),{P,N,BUA,DEP,DUM,muc,trang,vang,do_,la,xanh,DAT,nv,ba,dum,mat,NGON,chuTo,no,nhan,tua,FL}=S;
const {anh,cam,sang,loe,set,mua,hatBay,manhVang,bui,tocTron,tocNgang,rung,tho,soi,khoi,net,vong,cotSang,tia,clamp,ease,lerp,vao,ra,nay}=P,E_=E;
const post=o=>Object.assign(P.S.post,o),LANH={c:'#9fe4ff',d:[1,-1],n:1.4},LANHT={c:'#9fe4ff',d:[-1,-1],n:1.4},NONG={c:'#ffb36a',d:[1,-1],n:1.4};
const BAO={lanh:'#0a1838',tp:1.12,bh:1.1};
module.exports=()=>({
  ten:'Bà Tư cầm búa Thần Sấm',bpm:150,tua:tua('NẾU BÀ TƯ CẦM','BÚA THẦN SẤM?',xanh,2.7),
  canh:[
    {nhip:4,ve(t){ // Sét đánh thẳng vào búa, máy lùi gấp rồi trườn tới.
      const f=FL(t,[0,40,70]),u=ra(t/16);cam.z=lerp(1.9,1.16,u)+t*.0011;cam.x=lerp(80,84,u);cam.y=lerp(104,150,u);cam.g=lerp(-.09,-.02,u);tho(t);rung(t,f*2.6);
      N.hem(t,{luc:'bao',den:.5,chop:f*.8});
      dum('dung',152,DAT,1.55,{am:f>.5?[.9,1,1.2]:[.16,.24,.3],vien:LANHT,lat:true});mat(152,DAT,1.55,.8);
      const [hx,hy]=ba('danh',58,DAT,4.6,{cam:'bua',goc:Math.sin(t*.3)*.05,vien:LANH,am:[.72+f*.4,.82+f*.4,1.05+f*.3]});
      const bx=hx,by=hy-30;for(let i=0;i<3;i++)if(t%46<30)set(bx+(i-1)*34+20,-70,bx,by,(t>>2)+i*50,{w:i===1?1.5:.6,a:i===1?1:.7});
      for(let i=0;i<5;i++)set(bx+(i-2)*4,by+6,bx+Math.cos(i*1.3+t*.2)*30,by+20+Math.sin(i*2+t*.3)*24,(t>>1)*7+i,{w:.45,nhanh:0,a:.8});
      soi(DAT,{a:.5,t});sang(bx,by,56,xanh,.26+f*.34);loe(bx,by,.8+f*.5);mua(t,{a:.4});P.S.post.song.push({x:bx,y:by,r:t*5,w:26,a:t<40?26*(1-t/40):0});
      post({...BAO,sac:2+f*5,chop:t<2?.0:f*.12,chopMau:'#cfeaff',zoom:t<12?.045*(1-t/12):0,zx:bx,zy:by});
    },tieng:[[0,'set',1.2],[0,'dam',1],[.67,'set',.7],[1.17,'set',.8]],thoai:[[.05,'bua_mo']]},
    {nhip:3,ve(t){ // Máy ngước từ ủng lên mặt nạ.
      const f=FL(t,[22,48]),u=ease(t/52);cam.z=2.3-u*.35;cam.x=96;cam.y=lerp(196,118,u);cam.g=.05-u*.03;tho(t,1.4);rung(t,f);
      N.hem(t,{luc:'bao',den:.25,chop:f});dum('dung',92,DAT,2.7,{bay:2.6,nhanh:1.5,am:f>.4?[.05,.06,.1]:[.55,.72,.86],vien:f>.4?{c:'#ffffff',d:[1,-1],n:2}:LANHT});
      mat(92,DAT,2.7,.35+.5*clamp((t-44)/10));if(t>46)loe(98.5,DAT-83.5,ra((t-46)/8)*.9,'#ffe27a');soi(DAT,{a:.5,t});mua(t+90,{a:.5});post({...BAO,sac:2+f*3,vuot:t<7?[(7-t)*26,0]:null});
    },tieng:[[0,'vut',1],[.36,'set',.6],[.75,'loe',.8]]},
    {nhip:1,ve(t){ // Lấy đà.
      const u=t<14?ease(t/14):1,v=t<14?0:(t-14)/10;cam.z=1.9;cam.x=70+v*30;cam.y=150;cam.g=-.08+v*.22;rung(t,1);
      N.hem(t,{luc:'bao',den:.4,chop:.3});const n=t<14;ba(n?'danh':'nem',66-u*5+v*12,DAT,4.6,{cam:n?'bua':null,goc:-.2-u*1.2,kx:n?1+u*.06:1.14,ky:n?1-u*.09:.95,goc_:0,vien:LANH});
      if(!n)for(let i=0;i<6;i++)anh(BUA,104+v*70-i*7,120-i*2,{k:2.3,goc:1.5+v*4-i*.25,ay:.5,a:1-i*.16});soi(DAT,{a:.5,t});mua(t+140,{a:.5});post({...BAO,sac:4,vuot:n?null:[70,10]});
    },tieng:[[.2,'nem',1.4],[.24,'vut',1.2]]},
    {nhip:5,ve(t){ // Hai nhịp bay vun vút, ba nhịp đạn bay chậm.
      const nhanh=t<44;
      if(nhanh){const d=t*16;cam.z=1.45;cam.x=90;cam.y=128;cam.g=-.1+t*.002;rung(t,2.2);N.hem(t,{luc:'bao',dich:d,den:.5,chop:.25+.2*Math.sin(t),noc:t%30<16});
        tocNgang(t,{a:.6,c:'#cfeaff',n:46});const x=lerp(66,98,ease(t/44)),y=122+Math.sin(t*.5)*2;for(let i=1;i<9;i++)anh(BUA,x-i*8,y+i*1.2,{k:2.7,goc:t*.62-i*.3,ay:.5,a:.34-i*.035,nh:'#8fe6ff',nk:.55});
        for(let i=0;i<3;i++)set(x-10,y,x-70-i*16,y-26+i*28,(t>>1)*3+i,{w:.7,nhanh:1});anh(BUA,x,y,{k:2.8,goc:t*.62,ay:.5,vien:LANH});sang(x,y,54,xanh,.6);loe(x,y,.7);post({...BAO,sac:4,vuot:[46,0],vuotNhe:1});
      }else{ // Mọi thứ gần như đứng yên, chỉ còn búa và hai ngón tay đang giơ lên.
        const u=t-44,k=u/76,e=ease(k);cam.z=1.7+k*.55;cam.x=lerp(96,104,e);cam.y=lerp(128,112,e);cam.g=lerp(.1,-.03,e);tho(t,.8);N.hem(44+u*.08,{luc:'bao',den:.3,chop:.12});
        dum(k<.42?'dung':'danh',144,DAT,2.55,{lat:true,bay:1.2,nhanh:.25,vien:LANHT,am:[.62,.8,.95]});const tx=144-NGON[0]*2.55,ty=DAT+NGON[1]*2.55,x=lerp(34,tx-15,k**1.25),y=lerp(122,ty+3,k);
        for(let i=1;i<6;i++)anh(BUA,x-i*5,y-i*.4,{k:2.5,goc:.5+u*.033-i*.08,ay:.5,a:.2-i*.03,nh:'#8fe6ff',nk:.7});for(let i=0;i<3;i++)set(x-6,y,x-34-i*9,y-22+i*22,(u>>3)+i*9,{w:.5,nhanh:1,a:.9});
        anh(BUA,x,y,{k:2.6,goc:.5+u*.033,ay:.5,vien:LANH});sang(x,y,46,xanh,.5);if(k>.42)sang(tx,ty,16+k*10,la,.6*k);mat(144,DAT,2.55,.6);
        mua(20+u*.05,{cham:.12,a:.8,n:170});post({...BAO,sac:3*k,dai:.5*ease(k*3),toi:.9,zoom:.03*k,zx:tx,zy:ty});}
    },tieng:[[0,'vut',1.1],[.2,'dien',1],[.73,'hut',1]]},
    {nhip:5,ve(t){ // Cú chặn. Ba khung đen trắng rồi im bặt.
      const k=2.55,tx=144-NGON[0]*k,ty=DAT+NGON[1]*k,u=ra(t/30);cam.z=lerp(2.9,2.45,u)+t*.0012;cam.x=lerp(tx,tx+14,u);cam.y=ty+16;cam.g=-.04*(1-u);rung(t,Math.max(0,5-t*.25));
      if(t<8)P.manh(0,0,1080,1920,'#5f7f8f');else N.hem(50,{luc:'bao',den:.2,chop:Math.max(0,.6-t*.03)});
      dum('danh',144,DAT,k,{lat:true,bay:t<30?4:1,nhanh:t<30?2:.6,vien:{c:'#b9ffd0',d:[-1,-1],n:1.4},am:[.75,.95,.95]});anh(BUA,tx-14+(t<26?Math.sin(t*2.4)*(1.6-t*.06):0),ty+3,{k:2.6,goc:Math.PI/2,ay:.5,vien:LANH});
      if(t<8)tocTron(tx-4,ty+2,t,{c:'#ffffff',trong:.12});sang(tx-3,ty,34-u*12,'#eaffef',.9-u*.5);loe(tx-3,ty,1.3-u*.9,'#b9ffd0');mua(24+t*.02,{cham:.12,a:.7*clamp((t-26)/20),n:140});
      P.S.post.song.push({x:tx-3,y:ty,r:4+t*4.6,w:24,a:t<44?60*(1-t/44):0},{x:tx-3,y:ty,r:t*2.4,w:14,a:t<40?26*(1-t/40):0});
      post({lanh:'#062a1c',tp:1.14,sac:Math.max(1,12-t*.5),dai:.5,toi:1,danh:t<2?'trang':t<4?'den':t<6?'trang':null});
    },tieng:[[0,'chan',1.5]],thoai:[[.75,'bua_hai']]},
    {nhip:3,ve(t){ // Cảnh rộng đứng yên. Hài nằm ở chỗ không ai nhúc nhích.
      cam.z=1.06;cam.y=164;N.hem(t,{luc:'bao',den:.6});for(const [i,id] of [2,3,4].entries())nv(id,id===3?'dung0':'dung',[18,44,72][i],DAT,2,{vien:LANH,am:[.75,.86,1]});ba('dung',108,DAT,3.7,{vien:LANH,am:[.75,.86,1]});
      const v=t<34?t/34:1,y=DAT-7-(1-v*v)*150;anh(BUA,158,y,{k:1.6,goc:t<34?t*.24:1.57,ay:.5});if(t>=34){bui(158,DAT,t-34,{n:12,r:7});rung(t,Math.max(0,1.6-(t-34)*.1));}
      soi(DAT,{a:.5,t});mua(t,{a:.28});for(let i=0;i<3;i++)if(t>8+i*18)for(const [r,c] of [[4.6,muc],[3.2,trang]])vong(96+i*12,112,0,r,c);post({...BAO,bh:.85});
    },tieng:[[.57,'roi',1.3],[.15,'de',.9],[.75,'de',.9]]},
    {nhip:6,ve(t){ // Tim đập, tay với xuống chân. Rồi dép giơ lên giữa hào quang.
      if(t<62){const d=t%24,b=d<5?1-d/5:d>8&&d<13?.6*(1-(d-8)/5):0;cam.z=2.5+t*.004+b*.05;cam.x=100;cam.y=182;cam.g=.03;tho(t,.8);N.hem(t,{luc:'bao',den:.15});
        ba('coi',86,DAT,5.2,{vien:{c:'#ff6a78',d:[1,1],n:1.4},am:[.5,.5,.66]});sang(116,DAT-6,26+b*16,do_,.35+t*.008);soi(DAT,{a:.6,t});mua(t,{a:.3});post({lanh:'#2a0616',tp:1.15,toi:1.15,dai:.5,sac:b*5});}
      else{const u=t-62,e=ra(u/14);cam.z=lerp(1.75,1.12,e)+u*.0012;cam.y=lerp(104,146,e);cam.x=lerp(110,94,e);cam.g=lerp(.12,-.03,e);rung(u,Math.max(.25,4-u*.25));N.tiaNang(u,'#e0304a',{cx:112,cy:92,n:13,toc:.01});
        for(let i=0;i<5;i++)cotSang(112+(i-2)*6,92,6,30,190,(i-2)*.36+Math.sin(u*.02)*.1,'#ff9a6a',.8);khoi(-100,DAT+6,400,200,'#12040c');
        nv(1,'danh0',78,DAT+8,5.4,{vien:{c:'#ffd08a',d:[1,-1],n:1.6},bong:0});const [hx,hy]=S.tay('danh',5.4),x=78+hx,y=DAT+8+hy-14;sang(x,y,60+Math.sin(u*.4)*6,'#ff5a4a',.38);
        anh(DEP,x,y,{k:lerp(9,6.4,e),goc:.1+Math.sin(u*.2)*.05,ay:.5,vien:{c:'#ffe9b0',d:[1,-1],n:1}});loe(x+3,y-12,1.2*e,'#ffc08a');hatBay(u,{n:50,vy:-1.2});P.S.post.song.push({x,y,r:u*4.4,w:26,a:u<40?34*(1-u/40):0});
        post({am:'#fff0e4',tp:1.12,sac:Math.max(1.5,8-u*.4),chop:u<3?.7:0,toi:.9});}
    },tieng:[[0,'tim',1],[.4,'tim',1.1],[.8,'tim',1.2],[1.03,'dam',1.1],[1.03,'loe',1]],thoai:[[.12,'bua_ba']]},
    {nhip:5,ve(t){ // Chạy tán loạn, đèn tắt từng nhà theo nhịp trống.
      const d=t*2.6;cam.z=1.28;cam.y=168;cam.g=-.03;tho(t);const tat=t/12|0;rung(t,t%12<4?1.6-(t%12)*.4:0);N.hem(t,{luc:'dem',dich:-d*.8,den:i=>i>5-tat});
      const c=i=>'chay'+[1,2,3,2][((t+i*3)/4|0)%4];nv(4,c(2),178-t*.95,DAT,3.3,{lat:true,goc:-.1});nv(3,'nhay',148-t*.85,DAT-Math.abs(Math.sin(t/7))*8,3,{lat:true,goc:-.08,datBong:DAT});nv(2,c(0),104-t*.55,DAT,3.8,{lat:true,goc:-.13});
      for(let i=0;i<6;i++)bui(120-t*.6+i*18,DAT,(t+i*8)%30,{n:5,r:5,song:30,hat:i});soi(DAT,{a:.4,t});tocNgang(-t,{n:16,a:.25});post({lanh:'#140a30',sac:2,toi:1,tp:1.1});
    },tieng:[...[0,1,2,3,4,5,6,7,8].map(i=>[i*.2,'cup',.9]),[0,'hot',.8]],thoai:[[.04,'bua_co']]},
    {nhip:4,ve(t){ // Hiệu ứng chóng mặt: phông phóng ra, mặt đứng yên.
      const u=ease(t/90);cam.z=lerp(1.05,2.3,u);cam.x=90;cam.y=130;tho(t,1.4);N.hem(t,{luc:'lua',den:.4,mo:1});cam.z=1.18+u*.12;cam.y=150;rung(t,.7);
      dum('so',90,300,5.3,{bong:0,bay:1.6,nhanh:2,am:[1,.9,.9],vien:{c:'#ffb36a',d:[1,-1],n:1.4}});for(let i=0;i<6;i++){const y=(t*1.8+i*23)%100;vong(50+i*17,64+y,0,1.7,'#bff0ff',.95,1,1.6);}
      post({lanh:'#3a0410',tp:1.16,toi:1.2,sac:3+u*4,zoom:.04+u*.05,zx:90,zy:130,dai:.5});
    },tieng:[[0,'chong',1]],thoai:[[.06,'bua_khoan']]},
    {nhip:7,ve(t){
      const Q=[[42,150],[52,112],[78,78],[118,60],[158,76],[172,112],[146,120],[127,112]],pos=v=>{const a=clamp(v,0,Q.length-1.001),j=a|0,g=a-j,p=n=>Q[clamp(n,0,Q.length-1)];return [0,1].map(n=>{const a=p(j-1)[n],b=p(j)[n],c=p(j+1)[n],d=p(j+2)[n];return .5*(2*b+(c-a)*g+(2*a-5*b+4*c-d)*g*g+(3*b-a-3*c+d)*g*g*g);});};
      const NEM=20,HIT=132,k=2.7;
      if(t<NEM){const u=t/NEM;cam.z=2+u*.5;cam.x=70+u*16;cam.y=134;cam.g=-.12;rung(t,1.4);N.tiaNang(t,'#e0304a',{cx:60,cy:120});tocTron(80,120,t,{c:'#ffd0c0',a:.4});khoi(-100,DAT,400,200,'#12040c');nv(1,t<11?'danh':'nem',62+u*8,DAT,5,{goc:t<11?-.12*u:.1,kx:t<11?1:1.12,vien:NONG});post({tp:1.15,sac:4,vuot:t>11?[50,-14]:null});return;}
      if(t<HIT){ // Dép lượn vòng qua hai ngón tay. Giữa đường thời gian chậm lại.
        const a=t-NEM,s=a<30?a/30*3:a<92?3+ease((a-30)/62)*3.2:6.2+vao((a-92)/20)*.8,[x,y]=pos(s),ch=a>=30&&a<92;cam.z=ch?1.75:1.35;const e=ch?ease((a-30)/12)*(1-ease((a-82)/10)):0;cam.z=lerp(1.3,1.85,e);cam.x=lerp(96,lerp(104,x,.35),e);cam.y=lerp(140,lerp(118,y,.3),e);cam.g=lerp(-.06,.17,ease(a/100));tho(t);rung(t,ch?.2:1.6);
        N.hem(20+a*(ch?.1:1),{luc:'lua',den:.3,mo:1});dum(a>80?'so':'danh',112,DAT,k,{bay:ch?1:2.6,nhanh:ch?.3:1.6,vien:{c:'#ff9a5a',d:[x>112?1:-1,-1],n:1.6},am:[.85,.72,.74]});
        for(let i=1;i<26;i++){const v=s-i*.085;if(v<=0)break;const [m,n]=pos(v);vong(m,n,0,3.6*(1-i/27),i<8?'#ffe08a':'#ff5a4a',.55*(1-i/26));if(i%4===0)sang(m,n,12,'#ff5a4a',.18);}
        for(let i=3;i>0;i--){const [m,n]=pos(s-i*.05);anh(DEP,m,n,{k:3.6,goc:(a-i*2)*(ch?.12:.5),ay:.5,a:.25});}anh(DEP,x,y,{k:3.9,goc:a<30?a*.5:ch?15+(a-30)*.13:23+a*.5,ay:.5,vien:NONG});sang(x,y,30,'#ff5a4a',.6);if(ch&&a%30<16)loe(x,y,.7,'#ffb08a');
        soi(DAT,{a:.45,t,c:'#1a0608'});hatBay(ch?a*.15:a,{n:46,vy:-1});post({lanh:'#3a0410',tp:1.16,sac:ch?2:5,dai:.5,toi:1,zoom:ch?0:.05,zx:x,zy:y});return;}
      const u=t-HIT,hx=127,hy=112;cam.z=lerp(1.9,1.25,ra(u/18));cam.x=lerp(hx,96,ra(u/18));cam.y=lerp(hy,138,ra(u/18));cam.g=.1*Math.exp(-u*.14);rung(u,Math.max(0,9-u*.34));
      if(u<8)P.manh(0,0,1080,1920,u<4?'#ffffff':'#8a1020');else N.tiaNang(u,vang,{cx:hx,cy:hy,n:15,toc:.014});tocTron(hx,hy,u,{c:u<8?'#0a0716':'#fff3c0',trong:.2,a:.9});if(u>=8)khoi(-100,DAT,400,200,'#1a0a08');
      const v=u<8?0:(u-8);dum('dau',112-v*1.6,DAT-v*2.2+v*v*.02,k,{bong:0,goc:-v*.035,kx:u<8?.8:1,ky:u<8?1.12:1,bay:0});anh(DEP,hx+4+v*.8,hy-v*1.3,{k:4.4,goc:.6+v*.3,ay:.5});manhVang(hx,hy,u,{n:44,c:['#fff6df','#ffd23f','#dfe8f8','#8d97b2'],v:6,s:4});
      if(u>6)no('BỐP!',84,64,u-7,vang,2.5);P.S.post.song.push({x:hx,y:hy,r:u*7,w:34,a:u<34?80*(1-u/34):0});post({tp:1.14,sac:Math.max(2,18-u),zoom:Math.max(0,.24-u*.012),zx:hx,zy:hy,danh:u<2?'vang':u<4?'do':u<6?'trang':null});
    },tieng:[[.18,'nem',1.5],[.2,'vut',1.2],[.83,'hut',.8],[1.85,'vut',1],[2.2,'bop',2],[2.2,'dam',1.5]]},
    {nhip:2,ve(t){ // Bay khuất sau dãy nhà, còn lại một đốm sáng.
      const u=t/48;cam.z=1.15-u*.1;cam.y=130-ease(u)*26;cam.x=92;tho(t);rung(t,Math.max(0,3-t*.2));N.hem(t,{luc:'hoang',den:.8});const x=lerp(120,58,ease(u)),y=lerp(140,14,ra(u))+0,k=lerp(2.6,.12,ra(u*1.1));
      if(t<38){for(let i=1;i<9;i++){const v=Math.max(0,u-i*.018);vong(lerp(120,58,ease(v)),lerp(140,14,ra(v))-k*14,0,k*7*(1-i/10),'#fff3d8',.12);}anh(DUM.dau,x,y,{k,goc:-t*.42,ay:.5});}else{const s=t-38;loe(58,14,1.5*Math.sin(Math.min(1,s/9)*Math.PI),'#fff3d8',1);}
      nv(1,'oai0',44,DAT,3.4,{vien:NONG});soi(DAT,{a:.4,t});post({sac:2});
    },tieng:[[0,'vutxa',1.2],[.64,'tinh',1.2]]},
    {nhip:6,ve(t){ // Cắm đầu xuống đường.
      const ROI=12,u=t-ROI;cam.z=1.12+t*.0009;cam.y=158;cam.x=94;tho(t);rung(u,u>=0?Math.max(0,6-u*.3):0);N.hem(t,{luc:'hoang',den:u<0?1:u%7<3&&u<30?.2:1});
      const y=u<0?lerp(-90,DAT,t/ROI):DAT;if(u>=0)vong(112,DAT+2,0,40,'#07040c',.9,1,.18);
      anh(DUM.dau,112,y+4,{k:2.5,ay:1,goc:Math.PI,ax:.5,ky:1,...{ay:0}});if(u>=0&&u<70)for(let i=0;i<5;i++){}
      nv(1,'dung',36,DAT,3.6,{vien:NONG});if(u>=0){manhVang(112,DAT,u,{n:40,c:['#4a4070','#2a2140','#8e86b8'],v:4.6,s:4.6,huong:-1.57,xoe:2.2});for(let i=0;i<3;i++)bui(112,DAT,u-i*4,{n:18,r:17,song:70,hat:i+3});}
      for(let i=0;i<5&&u>20;i++){const a=t/11+i*1.257;anh(chuSao(),112+Math.cos(a)*36,DAT-6+Math.sin(a)*8,{k:1.5+Math.sin(a)*.3,ay:.5});}soi(DAT,{a:.42,t});
      if(u>72)nhan('BÚA 0 - 1 DÉP',58,u-72,vang,.98);P.S.post.song.push({x:112,y:DAT,r:u*6,w:30,a:u>=0&&u<34?50*(1-u/34):0});post({sac:u>=0?Math.max(1.5,10-u*.5):2,vuot:t<ROI?[0,60]:null});
    },tieng:[[0,'huyt',1],[.2,'dam',1.2],[.2,'vo',1],[1.4,'tinh',1]],thoai:[[.55,'bua_sao']]},
    {nhip:6,ve(t){ // Búa cũng có việc: đóng bảng hiệu. Mỗi nhát trúng một nhịp.
      const luc=[12,36,60,84,108,132],i=luc.filter(l=>t>=l).length,d=i?t-luc[i-1]:99,den=luc[i]-t,cuoi=t>=132;cam.z=1.1+i*.035+(d<6?.05*(1-d/6):0);cam.x=lerp(90,104,i/6);cam.y=lerp(156,130,i/6);cam.g=(i%2?-.02:.02)*Math.min(1,i);tho(t,.6);rung(t,Math.max(0,(cuoi?6:2.6)-d*.35));
      N.hem(t,{luc:cuoi?'bao':'hoang',den:1,chop:cuoi?FL(d,[0,8]):0});P.khoi(76,46,96,54,muc);P.khoi(77.5,47.5,93,51,'#7b4a32');P.khoi(77.5,47.5,93,2.5,'#c98a52');for(let k=0;k<4;k++)P.khoi(77.5,58+k*11,93,.7,'#5f3624');
      const lac=d<10?Math.sin(d*1.7)*.03*(1-d/10):0;chuTo('HẺM 7',124,64,1.05,vang,{p:1,goc:lac});chuTo('CHƠI MIỄN PHÍ',124,86,.5,trang,{p:1,goc:lac});
      const g=d<5?.95:den<8&&den>0?lerp(-.55,.95,vao(1-den/8)):lerp(.95,-.55,ease((d-5)/8));const [hx,hy]=ba('danh',58,DAT,4.5,{cam:'bua',goc:g,vien:cuoi?LANH:NONG});
      const px=96,py=84;if(d<14){P.S.post.song.push({x:px,y:py,r:d*5,w:16,a:18*(1-d/14)});for(let k=0;k<10;k++){const a=k*.63+i,l=d*2.4;P.net(px+Math.cos(a)*l,py+Math.sin(a)*l,px+Math.cos(a)*(l+7),py+Math.sin(a)*(l+7),.9,k%2?vang:trang,1-d/14);}sang(px,py,34,cuoi?xanh:'#ffd9a0',1-d/14);}
      if(cuoi)for(let k=0;k<3;k++)set(px+(k-1)*30,-60,px,py,(t>>1)+k*20,{w:k===1?1.8:.8});soi(DAT,{a:.45,t});post({sac:d<8?6-d*.7:1.5,...(cuoi?BAO:{}),chop:t>136?clamp((t-136)/8):0,chopMau:'#e6f6ff'});
    },tieng:[[.2,'dong',1],[.6,'dong',1],[1,'dong',1.1],[1.4,'dong',1.1],[1.8,'dong',1.2],[2.2,'set',1.2],[2.2,'dam',1]],thoai:[[.1,'bua_dinh']]}
  ]
});
const chuSao=()=>P.chup('sao5',()=>{for(let i=-3;i<=3;i+=.5){const w=3.4-Math.abs(i);E.rect(8-w,8+i,w*2,.5,i<0?'#fff6df':'#ffd23f');}},[0,0,16,16]);
