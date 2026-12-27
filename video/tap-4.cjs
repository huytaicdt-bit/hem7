// Tập 4: Tiến Sĩ Đùm đậu phi thuyền trước hẻm. 150 nhịp mỗi phút.
const S=require('./san-khau.cjs'),{P,N,K,MAM,CHEN,DUM,DEP,VIEN,muc,trang,vang,do_,la,xanh,DAT,nv,dum,mat,chuTo,no,nhan,tua,FL}=S;
const {anh,cam,sang,loe,set,hatBay,manhVang,bui,tocTron,tocNgang,rung,tho,soi,khoi,net,vong,cotSang,clamp,ease,lerp,vao,ra,nay}=P;
const post=o=>Object.assign(P.S.post,o),LA={c:'#b9ffd0',d:[1,-1],n:1.4},LAT={c:'#b9ffd0',d:[-1,-1],n:1.4},XANH={c:'#bfe0ff',d:[1,-1],n:1.4};
function thuyen(x,y,k,t,a=1){sang(x,y+4*k,34*k,xanh,.3*a);anh(MAM,x,y,{k,ay:.5,goc:Math.sin(t*.03)*.03,vien:{c:'#dff6ff',d:[1,-1],n:1.4}});for(let i=0;i<7;i++){const b=t*.09+i*.9,X=Math.cos(b)*17*k,z=Math.sin(b);if(z>-.2)sang(x+X,y+3.4*k+z*1.6*k,3.6*k,i%2?la:'#ffe08a',.9*a);}}
function chum(x,y0,w0,w1,t,a=1){for(let y=y0;y<DAT;y+=5){const k=(y-y0)/(DAT-y0);sang(x,y,lerp(w0,w1,k),'#8fe9ff',.13*a*(1+.25*Math.sin(t*.3-y*.2)),{det:.35});}P.dagiac([[x-w0*.7,y0],[x+w0*.7,y0],[x+w1*.8,DAT],[x-w1*.8,DAT]],'#9ff0ff',.1*a);for(let i=0;i<3;i++){const k=((t*.02+i/3)%1);vong(x,lerp(DAT,y0,k),lerp(w1,w0,k)*.8,1.4,'#dffcff',.35*a,1,.2);}}
module.exports=()=>({
  ten:'Tiến Sĩ Đùm đậu phi thuyền trước hẻm',bpm:150,tua:tua('NẾU TIẾN SĨ ĐÙM','ĐẬU XE TRƯỚC HẺM?',la,2.5),
  canh:[
    {nhip:6,ve(t){ // Xâm lăng: phi thuyền rẽ mây hạ xuống, cả hẻm mất điện.
      const u=ease(t/100),f=FL(t,[0,52,96]);cam.z=lerp(1.02,1.3,ease(t/144));cam.y=lerp(116,150,ease(t/144));cam.g=-.05+t*.0005;tho(t,1.2);rung(t,.9+f*2.4);N.hem(t,{luc:'bao',den:i=>t<10?(i*7)%3>0:t<50&&(t+i*5)%14<5,chop:f*.6});
      const y=lerp(56,96,u);chum(90,y+18,20,52,t,clamp(t/16));thuyen(90,y,4.4,t);for(let i=0;i<34;i++){const a=(i*31+t*1.7)%130;khoi(52+(i*37)%76+Math.sin(t*.06+i)*4,DAT-a,1.8+i%3,1.8+i%3,i%3?'#8e86b8':'#bff4ff',.8*(1-a/130));}
      nv(2,'kham0',22,DAT,3.1,{vien:XANH,am:[.7,.86,1.05]});nv(3,'kham0',156,DAT,3.1,{lat:true,vien:{c:'#bfe0ff',d:[-1,-1],n:1.4},am:[.7,.86,1.05]});nv(1,'dung',52,DAT,2.6,{vien:XANH,am:[.6,.76,1]});
      if(f>.25)for(let i=0;i<3;i++)set(30+i*62,-60,40+i*50,80,(t>>2)+i*9,{w:.8,nhanh:2});soi(DAT,{a:.5,t});loe(90,y+12,.8+f*.6,'#bff4ff');for(let i=0;i<5;i++)bui(90+(i-2)*22,DAT,(t+i*11)%44,{n:8,r:10,hat:i,c:'#8fa3c8',a:.4});
      post({lanh:'#0a1c34',tp:1.12,sac:2+f*4});
    },tieng:[[0,'dam',1],[0,'phithuyen',1.1],[.86,'set',.8],[1.6,'set',.8]],thoai:[[.05,'xe_mo']]},
    {nhip:4,ve(t){ // Đáp xuống kiểu siêu anh hùng rồi vươn thẳng dậy.
      const r=t<9,u=t-9,k=4.1,y=r?lerp(-60,DAT,(t/9)**2):DAT;cam.z=r?1.25:lerp(1.75,1.22,ra(u/40));cam.x=90;cam.y=r?140:lerp(176,140,ra(u/40));cam.g=r?0:.05*Math.exp(-u*.08);rung(t,r?1:Math.max(.2,8-u*.35));
      N.hem(t,{luc:'bao',den:.1,chop:r?0:Math.max(0,.8-u*.05)});chum(90,-60,22,46,t,.7);if(!r)for(let i=0;i<9;i++){const a=(i-4)*.32,L=30+(i*13)%30;net(90+Math.sin(a)*8,DAT+2+Math.abs(i-4)*.6,90+Math.sin(a)*L*2,DAT+6+(4-Math.abs(i-4))*L*.16,1.1,'#05030c',.9);}
      const nen=r?1:u<26?lerp(.62,1,nay(u/26)):1;dum(r?'dau':u<20?'dung':'danh',90,y,k,{bong:r?.3:1,ky:nen,kx:1+(1-nen)*.35,bay:r?0:4-Math.min(2.6,u*.1),nhanh:1.6,vien:LA});if(u>20){mat(90,DAT,k,.5);loe(90+16.5*k,DAT-34*k,.9*clamp((u-20)/8),'#b9ffd0');}
      if(!r){manhVang(90,DAT,u,{n:50,c:['#39406a','#2a2140','#8fa3c8'],v:6,s:5,huong:-1.57,xoe:2.4});for(let i=0;i<3;i++)bui(90,DAT,u-i*3,{n:20,r:24,song:60,hat:i,c:'#8fa3c8'});P.S.post.song.push({x:90,y:DAT,r:u*8,w:36,a:60*clamp(1-u/30)});}
      soi(DAT,{a:.5,t});mua(t);post({lanh:'#062a1c',tp:1.14,sac:r?3:Math.max(2,12-u*.5),vuot:r?[0,70]:null,danh:u>=0&&u<2?'den':u>=2&&u<4?'trang':null});
    },tieng:[[0,'huyt',.8],[.15,'dam',1.4],[.15,'vo',1]],thoai:[[.34,'xe_quy']]},
    {nhip:3,ve(t){ // Còi. Nhạc tắt cái rụp.
      const u=ra(t/18),x=lerp(-46,50,u);cam.z=1.18+(t>=20?Math.max(0,.2-(t-20)*.01):0);cam.x=94;cam.y=150;rung(t,t>=20?Math.max(0,3.4-(t-20)*.12):0);N.hem(t,{luc:'hoang',den:1});dum(t<20?'danh':'dung',136,DAT,3,{lat:true,bay:.6,nhanh:.5,vien:LAT});
      nv(4,t<20?'chay'+[1,2,3,2][(t/4|0)%4]:'danh',x,DAT,4.1,{goc:t<20?.12:-.03,vien:{c:'#ffd9a0',d:[1,-1],n:1.4}});if(t<24)for(let i=0;i<3;i++)bui(x-16,DAT,(t+i*6)%18,{n:5,r:6,song:18,hat:i});
      if(t>=20){for(let i=0;i<4;i++)vong(x+32,DAT-70,(t-20)*2.6+i*8,1.4,i%2?trang:'#8fb6ff',clamp(1-(t-20)/46));no('TUÝT!',100,62,t-20,'#8fb6ff',2.3);}soi(DAT,{a:.42,t});post({sac:t>=20?Math.max(1.5,9-(t-20)*.4):1.5,vuot:t<8?[-(8-t)*22,0]:null});
    },tieng:[[0,'xuoc',1.2],[.33,'coi',1.6]]},
    {nhip:4,ve(t){ // Vé phóng thẳng vào ống kính.
      cam.z=1.24;cam.y=146;cam.x=86;tho(t);rung(t,t>34?Math.max(0,4-(t-34)*.25):0);N.hem(t,{luc:'hoang',den:1});thuyen(150,112,2.6,t,.6);nv(4,'nem',48,DAT,4.7,{kx:t<6?1.1:1,vien:{c:'#ffd9a0',d:[1,-1],n:1.4}});soi(DAT,{a:.42,t});
      const e=clamp((t-24)/11);if(t>24)P.S.sau.push(()=>{const k=lerp(.12,1,e**2),g=lerp(-2.4,-.07,ra(e)),x=lerp(96,112,e),y=lerp(140,110,e);anh(P.chup('ve5',()=>{E.rect(0,0,80,48,muc);E.rect(1,1,78,46,'#fff3c4');E.rect(1,1,78,15,do_);for(let i=0;i<11;i++)E.circ(4+i*7.2,47,2,muc);E.center('VÉ GỬI XE',40,5,trang,1);E.center('5.000 Đ',40,23,muc,1.5);},[0,0,80,48]),x,y,{p:0,k:1.55*k,ay:.5,goc:g});});
      if(t>35&&t<52)P.S.post.song.push({x:104,y:112,r:(t-35)*8,w:26,a:40*(1-(t-35)/17)});post({sac:t>35?Math.max(1.5,8-(t-35)*.5):1.5,chop:t>=35&&t<38?.35:0});
    },tieng:[[.4,'vut',1],[.58,'bop',1]],thoai:[[.06,'xe_nam']]},
    {nhip:4,ve(t){ // Khoe đa vũ trụ.
      const u=ra(t/24);cam.z=lerp(1.5,1.1,u)+t*.0015;cam.y=lerp(120,144,u);cam.g=.06-t*.001;tho(t);rung(t,Math.max(.6,4-t*.2));N.vuTru(t,'#3ab07a',{toc:3});
      for(let i=0;i<5;i++){const [x,y,r]=[[34,70,24],[148,60,20],[24,160,16],[160,150,22],[90,34,18]][i],m=r*ra((t-i*4)/16);if(m<=0)continue;sang(x,y,m*1.9,i%2?'#a78bff':la,.4,{p:.7});for(let k=0;k<4;k++)vong(x,y,m-k*2.6,1.3,k%2?trang:i%2?'#a78bff':la,.9-k*.18,.7,1);for(let k=0;k<16;k++){const a=k*.393+t*.09*(i%2?1:-1);khoi(x+Math.cos(a)*(m+3),y+Math.sin(a)*(m+3),1.6,1.6,trang,.9,.7);}dum('dung',x,y+m*.62,m*.017,{p:.7,bong:0,bay:0,am:[.5,.9,.7]});}
      khoi(-100,DAT+16,400,200,'#04100c');dum('danh',88,DAT+20,4.5,{bong:0,bay:4,nhanh:2,vien:LA});mat(88,DAT+20,4.5,.6);loe(88+74,DAT+20-34.5*4.5,1.1,'#b9ffd0');for(let i=0;i<3;i++)set(88,DAT-60,88+Math.cos(i*2.1+t*.1)*110,80+Math.sin(i*2.1+t*.1)*110,(t>>2)+i*7,{c:la,w:.8});
      post({lanh:'#062a1c',tp:1.14,sac:3});
    },tieng:[[0,'dam',1.1],[0,'loe',.8]],thoai:[[.12,'xe_vu']]},
    {nhip:4,ve(t){ // Đấu súng viễn tây: chỉ có gió, và ánh mắt.
      cam.z=1+t*.0016;tho(t,.5);N.nenDoc(['#2a1608','#a85a24','#ffb35a','#a85a24','#2a1608']);sang(90,120,120,'#ffd08a',.3);hatBay(t,{n:46,c:['#ffe0a8','#c98a52'],vx:1.1,vy:-.05,sg:0,a:.6});nv(4,'dung',90,338,14.5,{bong:0,nham:false,vien:{c:'#ffe0a8',d:[1,-1],n:1.4},am:[1,.9,.82]});
      post({lanh:'#2a1004',am:'#ffeccc',tp:1.14,dai:.95,toi:1.2});
    },tieng:[[0,'gio',.9],[.02,'chuongnho',1]],thoai:[[.24,'xe_le']]},
    {nhip:6,ve(t){ // Lục khắp người, đồ rơi lả tả.
      const T=82,tim=t<T;cam.z=tim?1.2:lerp(1.2,1.75,ease((t-T)/16));cam.x=90;cam.y=tim?150:lerp(150,124,ease((t-T)/16));tho(t);rung(t,tim?.7:0);N.hem(t,{luc:'hoang',den:1,mo:tim?0:1});
      dum(tim?((t/9|0)%2?'dung':'danh'):'so',90+(tim?Math.sin(t*.9)*2:0),DAT,4,{lat:tim&&(t/18|0)%2===1,ky:tim?1+Math.sin(t*.8)*.02:1,bay:tim?2.6:.7,nhanh:tim?2:.4,vien:{c:'#ffd9a0',d:[1,-1],n:1.4}});
      if(tim)for(let i=0;i<12;i++){const s=i*7,u=t-s;if(u<0)continue;const h=i%2?1:-1,x=90+h*(12+u*(.7+i%3*.3)),y=DAT-66-u*2.1+u*u*.055;if(y<DAT)anh([DEP,VIEN[i%6],CHEN[0],VIEN[(i+3)%6],DEP,CHEN[1]][i%6],x,y,{k:1.7,ay:.5,goc:u*.12*h});else anh([DEP,VIEN[i%6],CHEN[0],VIEN[(i+3)%6],DEP,CHEN[1]][i%6],90+h*(20+i*5),DAT+1,{k:1.4,goc:h*.2});}
      else for(let i=0;i<4;i++){const y=(t*1.4+i*19)%60;vong(62+i*18,60+y,0,1.7,'#bff0ff',.95,1,1.6);}soi(DAT,{a:.42,t});if(!tim&&t>96)nhan('SỐ DƯ: 0 Đ',46,t-96,do_,.95);post({sac:1.5,dai:tim?0:.5*ease((t-T)/12)});
    },tieng:[[.05,'xoi',.9],[.25,'leng',.8],[.5,'xoi',.9],[.72,'leng',.9],[.95,'xoi',.9],[1.15,'leng',.8],[1.37,'xuoc',.6]],thoai:[[1.62,'xe_hong']]},
    {nhip:5,ve(t){ // Nguyên núi chén giáng xuống.
      const R=[46,56,66,76],u=t-46;cam.z=1.18;cam.y=152;cam.x=lerp(74,96,ease(t/50));tho(t);rung(t,R.reduce((n,r)=>Math.max(n,t>=r?4.6*Math.exp(-(t-r)*.16):0),0));N.hem(t,{luc:'hoang',den:1});dum('so',138,DAT,2.9,{bay:.8,vien:{c:'#ffd9a0',d:[1,-1],n:1.4}});nv(4,'nem',44,DAT,4.6,{vien:{c:'#ffd9a0',d:[1,-1],n:1.4}});
      R.forEach((r,i)=>{const e=clamp((t-r+12)/12),x=[104,164,122,84][i];if(e>0){anh(CHEN[5-(i%2)],x,lerp(-40,DAT+i%2*3,e*e),{k:2.6,ky:t>=r?1-.12*Math.exp(-(t-r)*.3):1.05});if(t>=r){bui(x,DAT,t-r,{n:10,r:9,hat:i});manhVang(x,DAT-20,t-r,{n:7,c:['#f4efe2','#d9ecff'],v:2.4,s:2,hat:i});}}});
      soi(DAT,{a:.42,t});post({sac:u>0?Math.max(1.5,7-u*.3):1.5});
    },tieng:[[.77,'chongchen',1],[.93,'chongchen',1],[1.1,'chongchen',1],[1.27,'chongchen',1.1]],thoai:[[.06,'xe_rua']]},
    {nhip:5,ve(t){ // Rửa chén oai như cứu thế giới.
      const u=t/120;cam.z=1.12+u*.16;cam.x=92+Math.sin(t*.03)*4;cam.y=146;cam.g=-.04+u*.07;tho(t);N.tiaNang(t,'#2a9d6a',{cx:122,cy:84,n:12,toc:.008});for(let i=0;i<6;i++)cotSang(122,84,6,28,200,i*1.047+t*.01,'#b9ffd0',.9);khoi(-100,DAT+6,400,200,'#06180f');dum('danh',66,DAT+10,4.2,{bong:0,bay:3.4,nhanh:1.5,vien:LA});
      const x=66+16.5*4.2,y=DAT+10-37*4.2;anh(CHEN[0],x,y-4,{k:3.6,ay:.5,goc:Math.sin(t*.28)*.45,vien:{c:'#ffffff',d:[1,-1],n:1.3}});loe(x+6,y-10,.8+.4*Math.sin(t*.2),'#dfffea');for(let i=0;i<30;i++){const a=(t*(.7+i%4*.2)+i*17)%170,r=2+i%5;vong(30+(i*43)%130+Math.sin(t*.05+i)*5,DAT+8-a,r-.7,.8,i%3?'#c9f3ff':trang,.85);khoi(29+(i*43)%130+Math.sin(t*.05+i)*5,DAT+7-a-r*.4,1,1,trang,.8);}
      for(let i=0;i<5-(t/26|0);i++)anh(CHEN[0],146,DAT+9-i*7,{k:2.2});hatBay(t,{c:['#ffffff','#b9ffd0'],n:40,vy:-.8});nhan('HAI NGÓN LÀ SẠCH',50,t-8,la,.86);post({lanh:'#062a1c',tp:1.1,sac:2});
    },tieng:[[0,'dam',.9],[.1,'bong',1],[.5,'bong',1],[.9,'bong',1],[1.3,'bong',1],[1.65,'tinh',1]]},
    {nhip:4,ve(t){ // Chiếc thứ hai tới đậu. Quay về khung đầu.
      const u=ease(t/84);cam.z=1.1+u*.06;cam.y=lerp(150,132,u);tho(t);rung(t,u*1.4);N.hem(t,{luc:t<30?'hoang':'bao',den:i=>t<30||(t+i*5)%14<6&&t<74,chop:t>=28&&t<36?.7:0});dum('so',30,DAT,2,{vien:XANH});nv(4,t<40?'dung':'danh',150,DAT,3.4,{lat:true,vien:{c:'#bfe0ff',d:[-1,-1],n:1.4}});const y=lerp(-70,60,ra(t/80));chum(90,y+18,20,52,t,clamp((t-20)/30));thuyen(90,y,4.4,t);soi(DAT,{a:.48,t});
      if(t>44)no('TUÝT!',120,120,t-44,'#8fb6ff',1.4);post({lanh:'#0a1c34',sac:2,chop:t>86?clamp((t-86)/10):0});
    },tieng:[[0,'phithuyen',1],[.73,'coi',1.3]]}
  ]
});
const mua=t=>P.mua(t,{a:.35});
