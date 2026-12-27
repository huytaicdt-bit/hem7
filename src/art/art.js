// Pixel art chung cho bìa, cảnh chuyện và các màn chơi.
globalThis.H7Art = function({E,ep,story,HEROES,WHO,BA,CO,XEOM,ONG,CU,VUA,VUA_DANH,VUA_DAU,VUA_MAT,DEP,BO,KHIEN,DRONE,TRAU,act,KING,PHONE,LOA,SOCKET,DUM,BUA,GANG,VIEN,CHEN,MAM,LA,CINE:C,wifiIcon}){
  const {rect:r,rectb:box,circ:dot,textC:txt,line,px,sprS:sp,ring}=E;
  const ink='#090e20',white='#fff6df',yellow='#ffd878',red='#ff555f',a=story.color;
  const frame=(x,y,w,h,c=a,b=ink)=>{r(x,y,w,h,b);box(x,y,w,h,c);};
  const label=(str,x,y,c=a,k=1)=>{
    const w=E.textW(str,k)+10;
    frame(Math.round(x-w/2),y-4,w,8+6*k,c);
    txt(str,x,y,c,k);
  };
  const bob=()=>Math.round(Math.sin(E.frame/17)*2);
  function bolt(x,y,x1,y1,c=white){
    let u=x,v=y;
    for(let i=1;i<=9;i++){
      const h=x+(x1-x)*i/9+(i===9?0:Math.sin(i*91+(E.frame>>2))*8),j=y+(y1-y)*i/9;
      line(u-1,v,h-1,j,'#6a89fe');line(u+1,v,h+1,j,a);line(u,v,h,j,c);
      u=h;v=j;
    }
  }
  function rain(dir=1,x=0,y=0,w=180,h=255){
    for(let i=0;i<Math.floor(w*h/600);i++){
      const X=x+i*37%w,Y=y+((i*53+dir*E.frame%h+h)%h);
      line(X,Y,X-1,Y+4,'#537cad');px(X-1,Y+4,'#92cbdb');
    }
  }
  function router(x,y){
    E.glow(x,y+10,24,12,'#7bffc5',.2);
    sp(CU,x-17,y,2);r(x+11,y+2,4,3,yellow);px(x-10,y+11,E.frame%30<15?a:white);
  }
  function clock(x,y,time){
    frame(x-41,y,82,24,a);txt(time,x,y+7,white,2);
    for(let i=0;i<6;i++)r(x-37+i*13,y+20,8,1,i<3?a:'#27474e');
  }
  function wheel(x,y){
    dot(x,y,12,ink);ring(x,y,10,a);ring(x,y,8,'#405baa');dot(x+2,y-2,5,'#699ff9');dot(x+4,y-4,2,white);
  }
  function cam(x,y){
    frame(x-20,y,40,24,a,'#263459');r(x-11,y-4,9,4,ink);wheel(x,y+12);
    dot(x+15,y+5,2,E.frame%40>20?red:white);
  }
  function heart(x,y,c){
    r(x-3,y,3,3,c);r(x+1,y,3,3,c);r(x-2,y+2,5,2,c);r(x-1,y+4,3,1,c);px(x,y+5,c);
  }
  function bowl(x,y){
    for(let i=-2;i<=2;i++)dot(x+i*3,y+Math.abs(i),4,'#fff1bd');
    r(x-10,y+2,21,3,red);r(x-8,y+5,17,3,'#9d233c');r(x-4,y+8,9,2,white);
  }
  function picture(x,y,w,h,n=4){
    frame(x,y,w,h,'#ffd291','#803938');
    r(x+2,y+2,w-4,h-4,'#dd9056'); r(x+2,y+h-12,w-4,10,'#904438');
    r(x+5,y+5,18,12,'#47223a');r(x+6,y+6,16,10,'#ffca6c');
    r(x+13,y+6,2,10,'#8b3c36');r(x+6,y+10,16,2,'#8b3c36');
    if(n>=1){r(x+4,y+h-15,w-8,4,'#64253b');dot(x+16,y+h-20,6,'#54ad79');r(x+8,y+h-16,16,2,'#196461');}
    if(n>=2){r(x+26,y+h-21,14,6,ink);r(x+24,y+h-23,18,2,white);r(x+31,y+h-25,4,3,ink);}
    if(n>=3){
      const X=x+w-12,Y=y+13;
      ring(X,Y,8,'#82403d');
      for(let i=0;i<2;i++){const d=E.frame/15+i*2.1;line(X,Y,X+Math.cos(d)*7,Y+Math.sin(d)*7,'#283848');}
      r(X-1,Y+8,2,7,'#82403d');
    }
    if(n>=4){
      const X=x+w-33,Y=y+h-34;
      r(X-5,Y+5,11,16,'#5d3760');dot(X,Y+1,6,'#4b243d');dot(X+4,Y-3,3,'#45203b');
      r(X-9,Y+9,6,3,'#fac589');line(X-10,Y+10,X-13,Y+6,white);dot(X-13,Y+6,1,white);
    }
  }
  // [đoạn, câu thoại, tựa ảnh, chú thích, cảnh]. Giữ nguyên câu gốc trong truyện.
  const frames={
    1:[[0,5,'AI NÓI TRƯỚC?','21:01  /  GIỌNG TRONG CHÒI','echo'],
       [4,1,'99 LẦN','99 ĐOẠN BĂNG  /  MỘT NGƯỜI ĐỠ','loop'],
       [6,2,'SAO ÔNG RA?','CẢ HẺM VÀO NHÀ HẾT RỒI...','guard']],
    2:[[0,2,'HAI BÀ TƯ','HAI CHIẾC DÉP. ĐỀU BÊN TRÁI.','double'],
       [4,0,'MÌNH LÀ TRÙM?','MỖI LẦN BẮN TRÚNG CỘT BÊN KIA...','mirror'],
       [9,2,'CÁCH 2 MÉT','TÀI XẾ: ANH ĐỨNG DƯỚI NHÀ EM.','ride']],
    3:[[2,0,'300 NGƯỜI XEM','SỐ ĐƠN CHỐT ĐƯỢC  /  00','shop'],
       [6,1,'ĐỪNG THẢ TIM','ĐÃ HẠ TRÙM  /  ĐANG PHÁT LẠI','live'],
       [8,1,'MÁ CÒN COI?','NGƯỜI XEM CUỐI CÙNG LÀ MÁ','last']],
    4:[[0,2,'BẮT LỘN HẢ?','CAM 07  /  NGHI LẤY 300.000 Đ','accused'],
       [4,0,'MƯA BAY LÊN','CAM 07  /  CÓ GÌ SAI SAI','reverse'],
       [9,1,'TIỀN THÌ OAN','CÒN CÁI GHẾ NHỰA THÌ...','chair']],
    5:[[0,3,'AI GỌI MÁ?','CĂN NHÀ ĐÃ DỠ MƯỜI NĂM','kitchen'],
       [6,2,'CÒN 8 GIÂY','ĐỂ TRẢ LỜI MỘT TIẾNG GỌI','eight'],
       [8,1,'TƯ ƠI!','VÔ ĂN CƠM CON!','answer']],
    6:[[0,5,'MỘT VẠCH','KHI TRÙM CHỌN NHẦM HẺM','slipper'],
       [6,5,'ĐỠ ĐÒN CUỐI','CẢ HẺM NÍN THỞ. RỒI... KHÒ.','sleep'],
       [9,1,'CÓ WI-FI RỒI!','CỨU XONG THẾ GIỚI THÌ...','battery']],
    7:[[0,4,'CÒN 1%','NGƯỜI TA THÌ NGHỈ. BÀ THÌ KHÔNG.','one'],
       [4,3,'ĐỦ MẶT CHƯA?','MỘT HẺM  /  CHÍN NGƯỜI  /  MỘT Ổ CẮM','nine'],
       [6,5,'CHÚ CŨNG VẬY','HAI CHÚ CHÁU, MỖI ĐỨA CÒN 1%','rest'],
       [8,3,'TRĂNG RẰM KÌA','CẤT ĐIỆN THOẠI LÀ THẤY LIỀN','moon']],
    8:[[0,2,'NẶNG GÌ ĐÂU?','CẢ ĐA HẺM KHÔNG AI NHẤC NỔI','lift'],
       [4,0,'HAI NGÓN?','TRÚNG BÚA THẦN SẤM  /  KHÔNG TRẦY','two'],
       [4,2,'THỬ CÁI NÀY','THẦN SẤM LÙI RA CHO BÀ LÀM','slipper'],
       [8,2,'TÁCH!','MỘT NỬA... ĐỐNG CHÉN DƠ','dishes']]
  }[story.classic?6:ep];
  function portrait(sprite,x,y,k,flip=false,invert=false){
    const w=sprite.w*k/2;
    E.glow(x,y-sprite.h*k*.45,w+19,sprite.h*k*.67,a,.29);
    if(!invert)E.oval(x,y,w,3,ink);
    sp(sprite,Math.round(x-w),y-sprite.h*k,k,flip,undefined,invert);
  }
  function chair(x,y){
    const c='#ed2b43',hi='#ff987a';
    for(const dx of [-16,10]){
      r(x+dx,y-47,6,45,'#870e35');r(x+dx,y-47,4,44,c);
      r(x+dx,y-18,2,15,hi);
    }
    r(x-16,y-49,32,9,c);r(x-15,y-48,29,2,hi);
    r(x-19,y-24,38,7,c);r(x-19,y-24,38,2,hi);
    r(x-18,y-17,36,3,'#870e35');
  }
  // Kéo cảnh phố lên để mặt đường nằm ngay trên khung thoại của ảnh.
  function stage(lit,y=205){C.street(lit);const n=(282-y)*2*E.W;E.buf.copyWithin(0,n);E.grad(y+2.5,320,['#161932','#0d1024',ink]);}
  function night(k){E.glow(90,130,420,420,'#0b1240',k);}
  function fullMoon(x,y,q){
    E.glow(x,y,q*2.3,q*2.3,'#ffe9b0',.4);
    for(let j=-q*2;j<=q*2;j++){const w=Math.sqrt(q*q-j*j/4);r(x-w,y+j/2,w*2,.5,E.mix('#fff8df','#ffd58c',(j/q+2)/4));}
    for(const [dx,dy,k] of [[-.4,.1,.2],[.45,.25,.15],[-.05,-.45,.14],[.25,.6,.1]])E.oval(x+dx*q,y+dy*q,k*q,k*q*.75,'#f3cf93');
  }
  function shotPin(prop){
    if(prop==='one'){
      stage(.2);E.glow(90,140,70,62,a,.35);C.battery(58,72,60,1,E.frame%40<26?red:'#7d2434');
      act.put(1,'nhay',86,204,4.4);for(let i=0;i<5;i++)C.star([20,160,30,150,132][i],[100,92,170,160,112][i],2+(E.frame/9+i)%3,yellow);
    }else if(prop==='nine'){stage(1);C.crew(9,E.frame,205);}
    else if(prop==='rest'){
      stage(0);night(.55);fullMoon(146,92,13);E.glow(92,180,86,42,'#ffb36b',.4);
      act.put(3,'kham',57,205,3.2);portrait(PHONE.met,138,204,3);
      for(const x of [57,138])C.battery(x-13,x<90?116:130,24,1,E.frame%50<32?red:'#7d2434');
    }else{
      stage(0);night(.62);fullMoon(90,134,52);
      for(const [i,x] of [[0,30],[1,70],[2,112],[3,154]])act.put(i+1,'dung',x,204,2.6,x>90,0,'#130c26');
      chairDark(50,204);chairDark(134,204);
    }
  }
  // Bà Tư cầm búa. Dùng dáng tay không rồi đặt búa vào lòng bàn tay.
  function bua(pose,x,y,k,flip=false){
    act.put(1,pose+'0',x,y,k,flip);const [hx,hy]=act.hand(pose,k,flip),q=k*.5;
    sp(BUA,x+hx-8*q,y+hy-19*q,q,flip);
  }
  function portal(x,y,q){
    E.glow(x,y,q*1.7,q*1.7,a,.4);dot(x,y,q,'#061a1c');
    for(let i=0;i<5;i++)for(let j=0;j<46;j++){const v=j/46,w=i*1.257+v*4.4+E.frame/16;px(x+Math.cos(w)*q*v,y+Math.sin(w)*q*v,j%7<2?white:E.mix(a,'#1b6f8a',v));}
    for(let j=0;j<3;j++)ring(x,y,q+j*.6,j===1?white:a);
  }
  function shotBua(prop){
    if(prop==='lift'){
      stage(.4);bolt(150,66,122,112);E.glow(96,140,80,70,a,.35);act.put(2,'kham0',34,204,3);
      bua('danh',88,204,4.6);C.star(131,104,9,white);
    }else if(prop==='two'){
      C.rays(E.frame,a,96,140);E.glow(90,140,80,74,a,.3);sp(DUM.danh,28,82,2.9);
      sp(BUA,118,68+bob()/2,1.6,false,undefined,true);C.star(124,99,10,white);r(0,205,180,3,ink);
    }else if(prop==='slipper'){
      C.rays(E.frame,'#ff6a7d',90,140);act.put(1,'nhay',80,204,5);E.glow(114,96,24,24,red,.5);sp(DUM.so,132,161,1);
    }else{
      stage(.8);E.glow(92,140,80,70,yellow,.4);sp(GANG[6],99,76,2.2);act.put(1,'danh0',62,204,4.4);sp(CHEN[2],140,204-CHEN[2].h*2,2);
      for(let i=0;i<30;i++)r(136+(i*17)%40,110+(i*23+E.frame)%62,1+i%2,1+i%2,i%3?'#f4efe2':'#b9b0d8');
    }
  }
  function chairDark(x,y){const c='#130c26';r(x-8,y-22,2,22,c);r(x+6,y-22,2,22,c);r(x-8,y-22,16,8,c);r(x-9,y-11,18,3,c);}
  function shot(id,g){
    const [step,li,title,tag,prop]=frames[id];
    const [key,speech]=story.cuts[step===9?5:step/2][li];
    const voice=WHO[key],wave=bob(),mid=E.center;
    E.off(0,0);g.scene('red',0,E.frame);E.off(0,0);
    E.grad(198,320,['#161932','#090c1a',ink]);
    for(let j=0;j<7;j++)r(j*31,200+j%2*2,18,1,'#485479');
    if(ep===7||ep===8){(ep===7?shotPin:shotBua)(prop);E.off(0,0);}
    else if(ep===1){
      rain(1,0,60,180,138);
      if(prop==='loop'){
        for(let i=0;i<3;i++){
          frame(10+i*55,84,50,54,a,'#161b34');
          txt('21:01',35+i*55,90,white);
          fallen(35+i*55,131);
        }
        portrait(CO,88,207,4);bolt(162,60,126,123);
      }else if(prop==='guard'){
        portrait(ONG,48,200,6);
        portrait(CU,130,197,4,true);
        label('CÒN CON?',128,126,yellow);
        r(151,167,9,3,yellow);
      }else{
        bolt(136,39,125,153);clock(116,94,'21:01');
        portrait(BA,57,201,6);portrait(DEP,129,177+wave,5,true);
      }
    }else if(ep===2){
      if(prop==='ride'){
        portrait(XEOM,128,147,3,true,true);
        portrait(XEOM,53,201,4);
        label('HẺM 7/1',134,177,yellow);
      }else{
        portrait(BA,128,161,5,true,true);
        portrait(prop==='double'?BA:CO,49,204,6);
        if(prop==='double'){
          portrait(DEP,101,135+wave,4);portrait(DEP,79,116-wave,4,false,true);
          for(let j=0;j<10;j++){
            const angle=j*.628;
            line(90+Math.cos(angle)*14,113+Math.sin(angle)*14,90+Math.cos(angle)*20,113+Math.sin(angle)*20,yellow);
          }
        }else bolt(129,155,91,200);
      }
    }else if(ep===3){
      for(let j=0;j<13;j++)heart(6+j*13,182-(j*53+E.frame*.32)%107,a);
      if(prop==='live'){
        portrait(VUA_MAT,90,163+wave,3);
        frame(26,167,128,12,white);r(28,169,124,8,red);txt('HỒI SINH  100%',90,170,white);
      }else{
        portrait(CO,prop==='last'?42:64,202,prop==='last'?4:6);
        if(prop==='last'){portrait(BA,111,203,6,true);r(86,149,14,25,ink);r(88,151,10,18,'#78def0');heart(93,157,red);}
        else {cam(133,112);bowl(122,178);bowl(144,186);}
      }
      frame(8,76,49,15,white,'#c51f4b');txt('LIVE '+(prop==='last'?1:300),32,81,white);
    }else if(!story.classic&&ep===4){
      rain(-1,0,60,180,137);portrait(XEOM,73,202,5);
      if(prop==='chair')chair(147,184);
      else if(prop==='reverse'){cam(141,108);bowl(133,158+wave);}
      else{label('300K',142,135,yellow,2);}
      for(const x of [9,170])for(const y of [70,195]){
        line(x,y,x+(x<90?9:-9),y,white);line(x,y,x,y+(y<100?9:-9),white);
      }
      r(18,75,63,13,ink);dot(23,81,3,red);txt(prop==='reverse'?'<<  CAM 07':'REC  CAM 07',53,79,white,1,ink);
    }else if(ep===5){
      E.glow(114,137,86,76,yellow,.47);
      picture(66,83,105,83);
      for(let i=0;i<9;i++)for(const y of [78,167])r(69+11*i,y,6,3,yellow);
      portrait(BA,52,206,6);
      if(prop==='kitchen')portrait(CO,114,206,3,true);
      else label(prop==='answer'?'DẠ!':'00:08',123,188,white,2);
    }else if(prop==='slipper'){
      portrait(VUA_MAT,118,133+wave/2,2);portrait(BA,46,204,6);
      portrait(DEP,114,188+wave,6);
    }else if(prop==='sleep'){
      portrait(CO,39,170,4);portrait(XEOM,121,170,3,true);
      E.sideways(ONG,50,155,4);label('Z Z Z',91,101,white);
    }else{
      portrait(XEOM,77,203,5);
      frame(112,92,49,23,white);r(161,99,4,8,white);r(115,95,3,17,red);txt('1%',140,99,red,2);
    }
    // Bìa ảnh dùng trọn khung dọc. Nút điều khiển nằm trên lớp giao diện riêng.
    E.grad(0,65,[ink,'#11172f',ink]);
    r(0,64,180,1,a);r(0,207,180,1,a);
    txt('HẺM 7 AVENJER',90,10,a);
    const k=E.typeWidth(title,2)<=170?2:1;
    mid(title,90,32,ink,k);mid(title,90,30,dy=>dy>=4?a:white,k);
    txt(tag,90,53,yellow);
    const who=voice.name||'HẺM 7';
    mid(who,90,220,voice.col);
    const scale=E.typeWidth(speech,2)<158?2:1,lines=E.lines(speech,156);
    lines.forEach((l,j)=>mid(l,90,249-7*(lines.length-1)+(scale===2?-3:0)+j*14,white,scale));
    r(25,277,130,1,'#33415c');txt(story.title,90,284,a);
    txt(story.classic?'BẢN GỐC  -  0'+(id+1):'HẺM 7  /  0'+(ep>6?ep-1:ep)+'  -  0'+(id+1),90,303,'#899fc9');
  }
  function world(y,lit=1){
    for(let i=0;i<10;i++){
      const x=i*19-4,h=10+(i*29%16);
      r(x,y,18,h,'#2d1d50');r(x,y+h,18,3,'#100e26');
      for(let j=0;j<3;j++)r(x+3+j*5,y+4,3,5,(i+1)/10<=lit?yellow:'#110c27');
    }
    E.spr(BA,84,y+30,true,undefined,true);
  }
  function street(y){ E.game.city.street(y); }
  function fallen(x,y){E.sideways(ONG,x-18,y-24,2);}
  function viewerArt(count){
    frame(38,24,104,74,a,'#21112c');
    r(43,29,28,11,'#d22255');txt('LIVE',57,32,white);
    txt(count+' XEM',110,32,white);sp(CO,63,50,2);bowl(93,78);
    for(let i=0;i<Math.min(count,6);i++)heart(116+(i%2)*8,83-(E.frame/3+7*i)%37,a);
    if(count===0)r(40,26,100,70,ink);
  }
  function renderArt(code,g){
    const f=E.frame, z=bob(),s=g.s;
    if(ep===8){
      if(code==='hammer'){bolt(24,14,82,52);E.glow(90,64,50,38,'#8fd8ff',.4);sp(BUA,74,18+z,2);label('TỪ TRÊN TRỜI',90,99,yellow);}
      if(code==='lift'||code==='dum')g.enemy(60,34,1,'dung');
      if(code==='portal'){portal(90,62,32);label('CỔNG ĐA HẺM',90,99);}
      if(code==='two'){g.enemy(60,34,1,'danh');sp(BUA,116,14,1,false,undefined,true);C.star(123,34,6,white);}
      if(code==='slipper'){E.glow(90,62,48,40,red,.4);sp(DEP,75,28+z,6);label('HÀNG THẬT',90,99,yellow);}
      if(code==='scared')g.enemy(60+(f>>1)%2,34,1,'so');
      if(code==='leaf'||code==='wrap'){E.glow(90,62,54,42,a,.35);sp(LA[code==='leaf'?'rach':'lanh'],57,28+z/2,3);}
      if(code==='balls')VIEN.forEach((v,i)=>sp(v,16+i*25,34+Math.abs(Math.sin(f/14+i))*34,2.6));
      if(code==='glove'){E.glow(90,62,60,46,yellow,.35);sp(GANG[6],62,20+z/2,2.8);}
      if(code==='dishes'){for(let i=0;i<4;i++){const q=CHEN[2+i%2],x=14+i*40;if(i<2)sp(q,x,96-q.h*2,2);else for(let j=0;j<34;j++)r(x+(j*13)%34,96-((j*7+f*.5)%60),1+j%2,1+j%2,j%3?'#f4efe2':'#b9b0d8');}}
      if(code==='stall'){sp(DUM.dung,44,24,2);bowl(58,92);bowl(122,92);label('XÔI ĐÙM',90,24,yellow);}
      if(code==='ufo'){sp(MAM,46,24+z,2);label('GỬI XE  5K',90,96,yellow,1);}
      return;
    }
    if(ep===7){
      if(code==='lowbat'){C.battery(48,34,80,1,f%36<22?red:'#6d2030');txt('CÒN 1%',90,84,white,2);}
      if(code==='king')g.enemy(60,36,1,'danh');
      if(code==='leech'){
        for(let i=0;i<7;i++)line(20+i*24,18,90,70,'#ffb36b');
        for(let j=0;j<6;j++){const w=5+j*3;line(90-w,48+j*9,90+w+3,57+j*9,'#8fa2cc');line(90+w,48+j*9,90-w-3,57+j*9,'#5d6d9c');}
        sp(SOCKET,83,34,1);bolt(90,44,30+f%120,24,yellow);label('CÂU TRỘM ĐIỆN',90,96,red);
      }
      if(code==='twins')for(let i=0;i<4;i++)act.put(i+1,(f>>4)%4===i?'danh':'dung',27+i*42,20,1.9,i>1,1,undefined,true);
      if(code==='cracked'){
        E.glow(90,62,58,46,a,.35);r(38,93,104,8,'#5a1626');for(let i=0;i<8;i++)r(40+i*13,90+i%3*2,12,9,i%2?'#8e2430':'#5a1626');
        sp(PHONE.met,70.5,32+z/2,3);for(const d of [-1,1])txt('Z',90+d*34,44+z,'#fff0dc');
      }
      if(code==='socket'){C.socketFace(f,90,56,4);label('Ổ CẮM DUY NHẤT',90,96,white);}
      if(code==='full'){for(let i=0;i<12;i++){const d=i*.524+f/90;line(90+Math.cos(d)*32,58+Math.sin(d)*32,90+Math.cos(d)*46,58+Math.sin(d)*46,'#8dffc4');}sp(PHONE.day,70.5,26+z/2,3);label('100%',90,97,'#8dffc4');}
      if(code==='yard')fullMoon(90,60,30);
      if(code==='call'){sp(PHONE.day,18,34+(f>>2)%2,3);label('47 CUỘC GỌI NHỠ',116,46,red);label('BÀ TƯ',116,66,white,2);}
      if(code==='update'){frame(18,36,144,56,'#7fe9ff');txt('ĐANG CẬP NHẬT',90,46,white,2);box(30,68,120,9,'#7fe9ff');r(32,70,2+f%90/12,5,'#7fe9ff');txt('CÒN LẠI 99 GIỜ',90,82,'#7fe9ff');}
      return;
    }
    if(code==='flash')bolt(90,19,144,247);
    if(code==='night')clock(90,49,'21:00');
    if(code==='battery'){frame(55,37,70,33,red);r(125,47,4,14,red);r(58,40,3,27,red);txt('1%',90,48,white,2);}
    if(['fall','snore','boss'].includes(code))g.enemy(60,40+z,1);
    if(code==='clock'||code==='watch'||code==='strike'||code==='dawn'||code==='sleep'){
      clock(90,35,code==='clock'?'21:00':code==='dawn'?'21:02':'21:01');
      if(code==='clock')label('LẦN 100',90,76);
      if(code==='strike')bolt(90,61,124,239);
      if(code==='watch')router(90,73);
      if(code==='dawn'||code==='sleep')router(90,72+z);
    }
    if(code==='rewind'){
      clock(90,26,'21:01');label('CHƠI LẠI',90,72,white,2);
      const x=Math.max(113,164-s.lt*.65);
      for(let i=0;i<9;i++)r(x,82+i,i*.7+1,1,a);
      for(let i=0;i<4;i++)r(0,25+(i*59+f)%205,180,1,'#425567');
    }
    if(code==='online'){router(90,63);for(const d of [12,18,24])ring(90,58,d+E.frame%20*.15,a);}
    if(code==='crack'){sp(DEP,80,45,4);label('BỐP!',90,82,yellow);}
    if(code==='tape'||code==='old'){router(90,50+z);label('NHÀ BÀ TƯ',90,82,yellow);}
    if(code==='shifts'){frame(30,24,120,77,yellow);['BẢNG PHÂN CA','T2   BÀ TƯ','T3   CÔ BA','T4   CHÚ SÁU','CA ĐÊM   ...'].forEach((t,i)=>txt(t,90,32+i*14,i===0?yellow:white));router(139,83);}
    if(code==='echo'){
      for(let i=0;i<3;i++){frame(9+i*55,30,51,58);fallen(35+i*55,65);txt('21:01',35+i*55,74,white);}
      label('BẢN GHI 99/99',90,99);
    }
    if(['slippers','mirror','glue','window','stairs','ride','sign'].includes(code)){
      world(14);
      if(code==='slippers'){const t=Math.min(26,s.lt);sp(DEP,68+t/2,94-t,3);sp(DEP,98-t/2,42+t,3);}
      if(code==='mirror')label('HẺM 7',90,80);
      if(code==='glue'){for(let i=0;i<17;i++)dot(8+i*10,78+Math.sin(i/5)*8,5,white);}
      if(code==='window'){frame(49,42,82,58,white,'#412446');dot(90,59,10,'#f7b67a');dot(86,60,1,ink);dot(93,60,1,ink);label('CÔ ƠI, NHÀ CON!',90,76,white);}
      if(code==='sign')label('HẺM 7 / ?',90,77);
      if(code==='stairs'||code==='ride'){for(let i=0;i<15;i++)r(8+i*4,48+i*4,12,4,'#8a74c1');label(code==='ride'?'ĐÓN KHÁCH  2M':'HẺM 7/1',115,76,yellow);}
    }
    if(code==='broken')label('404',90,51,red,3);
    if(code.startsWith('live'))viewerArt(+code.slice(4));
    if(code==='camera')cam(90+Math.sin(f/22)*30,48);
    if(code==='replay'){g.enemy(60,43+Math.abs(z)*4,1);label('XEM LẠI   100%',90,28,red);}
    if(code==='review'){label('1/5  -  BÀ TƯ',90,37);sp(BA,72,51,3);}
    if(['reverse','forward','split','theft','chair'].includes(code)){
      frame(16,22,148,79,a);r(18,76,144,23,'#222b3e');
      rain(code==='reverse'||code==='split'?-1:1,18,24,code==='split'?68:141,67);
      if(code==='split'){rain(1,91,24,69,67);r(89,24,2,75,a);}
      sp(XEOM,42,50,2);r(119,46,22,40,'#60698c');r(121,56,18,4,ink);
      const k=Math.min(1,(s.lt%100)/53);
      if(code==='chair'){r(73,72,17,4,red);r(73,76,3,11,red);r(87,76,3,11,red);}
      else {
        const X=code==='reverse'?119-k*54:code==='theft'?124-k*34:65+k*54;
        frame(X,53,13,8,'#188252','#b1ff99');
        if(code==='theft')r(X+12,55,145-X,4,white);
        bowl(36,78);dot(39,code==='reverse'?94-k*19:75+k*19,2,white);
      }
      txt('CAM 07',50,29,white);dot(26,31,2,red);
    }
    if(code==='bill'||code==='paid'){g.drawBill(90,33,code==='paid'?0:300,f);if(code==='paid')label('ĐÃ THU',90,63,'#68ffad',2);}
    if(code==='network'){label('NHÀ MÁ - ĐÃ LƯU',90,45,white,2);wifiIcon(82,71,4,a,ink);}
    if(['kitchen','fade','meal','record','film'].includes(code)){
      picture(35,27,110,70);if(code==='fade')E.darken(.5);
      if(code==='film')label('00:08',90,78);
      if(code==='kitchen'){const j=Math.min(24,(s.lt%92)*.7);dot(65,68+j,2,white);line(65,68+j,69,63+j,white);if(j===24)txt('KENG!',87,88,white);}
      if(code==='meal'||code==='record'){bowl(90,265);if(code==='record')label('REC',90,38,red);}
    }
    if(code==='files'){frame(18,32,144,61);txt('MÁ GỌI ĐI ĂN   00:08',90,48,white);txt('ĂN XÔI VỚI BA  17:42',90,70,a);}
  }

  const g8=()=>E.game.guarding();
  return {
    preview(t){
      E.off(0,0);E.frame=t;
      this.city.banner(t);
      if(ep===1){if(t%113<12)bolt(90,0,123,91);rain(1,0,0,180,120);clock(69,26,'21:01');}
      if(ep===2){world(0);sp(DEP,120,44+bob(),3);}
      if(ep===3){cam(70,25+bob());for(let i=0;i<7;i++)heart(104+i*5,71-(t/4+13*i)%61,a);}
      if(ep===8){E.glow(98,60,62,50,a,.35);sp(DUM.danh,52,20+bob()/2,2);sp(BUA,117,3+bob()/2,1,false,undefined,true);if(t%90<9)bolt(150,0,126,30);}
      if(ep===7){E.glow(98,60,62,50,a,.35);sp(KING.danh,52,20+bob()/2,2);}
      if(story.classic){this.enemy(55,17+bob(),1);}
      else if(ep===4){rain(-1);cam(72,22);label('REC',111,32,red);}
      if(ep===5)picture(33,9,96,52);

      const order=[[0],[1,2,0,3],[3,2,0,1],[3,0,1,2],[0,1,2,3],[3,2,0,1],[0],[3,2,0,1],[1,2,0,3]][ep];
      for(let i=0;i<4;i++){
        const X=[20,58,100,154][i],k=[2,2.4,3.4,2.2][i];
        E.oval(X,132,k*4.5,1.8,ink);
        act.put(order[i]+1,['dung','oai','danh','oai'][i],X,132+(i===2?bob()/2:0),k,i===3);
      }
      if(ep===1)router(138,117);
    },
    frames,
    moment(){
      const s=this.s;
      return s.phase==='cut'?frames.findIndex(([step,li])=>step===s.step&&li===s.li):-1;
    },
    drawPhoto(id){shot(id,this);},
    drawCut(){
      const id=this.moment();
      if(id!==-1)return this.drawPhoto(id);
      const s=this.s,f=E.frame,[who,speech,code]=s.lines[s.li],h=WHO[who];
      this.scene(code==='online'||code==='dawn'||code==='shifts'||code==='stairs'?'dawn':'red',.32,f);
      street(277);
      if(ep===1&&s.step<8)rain(1);
      const cast=story.classic?(s.step===9?[2]:s.step===2?[0,1,2]:[0,1,2,3]):code==='meal'||code==='record'?[0,1]:s.step===0?[[0],[0,3],[0],[0,1],[0,2,3],[0,1],[0],[0,1,2],[0,1]][ep]:s.step===9&&ep===7?[0,2]:[0,1,2,3];
      cast.forEach((id,i)=>{
        const hero=HEROES[id],x=90+(i-(cast.length-1)/2)*42;
        E.oval(x,277,14,2,ink);
        const down=id===3&&['rewind','sleep','dawn','snore','crack','old','fall'].includes(code);
        if(down){fallen(x,280);if(code!=='rewind'&&code!=='fall')txt('Z Z',x,235+bob(),white);}
        else{
          const talk=hero.spr===h.spr,hot=talk&&/!/.test(speech);
          const armed=ep===8&&id===0&&(s.step===2||s.step===0&&s.li>1);
          if(armed)bua(hot&&(f>>4)%3?'danh':'dung',x,277+(talk?Math.min(0,bob()):0),2,x>95);
          else act.put(id+1,hot&&(f>>4)%3?'danh':talk?'oai':'dung',x,277+(talk?Math.min(0,bob()):0),2,x>95);
        }
      });
      renderArt(code,this);
      if(code==='black')E.cls('#020309');
      E.off(0,0);
      txt(s.step===9?'SAU PHẦN KẾT':s.step===-1?'TRONG KÝ ỨC':story.title,90,6,a,1,ink);
      frame(5,111,170,103,h.col);
      r(6,112,168,19,'#181e37');
      const active=h.spr, tx=active?active.w>16?46:43:13;
      if(active){const k=active.w>20?1:2;sp(active,25-Math.round(active.w*k/2),164-active.h*k/2,k);}
      E.type(h.name||'HẺM 7',12,119,h.col);
      E.text((s.li+1)+'/'+s.lines.length,149,118,white);
      let n=s.lt;
      E.lines(speech,165-tx).forEach((row,i)=>{E.type(row.slice(0,Math.max(0,n)),tx,143+i*14,white);n-=row.length+1;});
      if(s.lt>=speech.length)txt('TIẾP  >',144+(f>>5)%2,202,a);
      r(0,295,180,25,ink);txt('CHẠM HOẶC SPACE ĐỂ TIẾP',90,305,white);
    },
    // Trùm cao 76 đơn vị. (x + 30) là tim, y + 32 là lõi phát sóng.
    enemy(x,y,hp,pose='dung'){
      const c=x+30;
      if(ep===7){
        sp(KING[pose],c-46,y-8,2);
        if(pose==='danh')for(const d of [-1,1])E.glow(c+d*36,y+12,15,14,'#ffb04a',.5);
        E.glow(c,y+11,19,13,'#ff4a2a',.16);return;
      }
      if(ep===8){sp(DUM[pose],c-46,y-8,2);if(pose==='danh')C.star(c+33.5,y+2,4+Math.sin(E.frame/5)*2,white);return;}
      sp(pose==='dau'?VUA_DAU:pose==='danh'?VUA_DANH:VUA,c-28,y-6,1);
      for(const d of [-14,14])E.glow(c+d,y-3,6,6,'#7dfff0',.35+.15*Math.sin(E.frame/7));
      if(pose!=='dau')for(const d of [-8,8])E.glow(c+d,y+17,9,6,'#ff2142',.22);
      E.glow(c,y+32,8,8,'#3cdcd2',.4);
      if(ep===1&&hp<.5){sp(CU,c-8.5,y+27,1);r(c+2,y+26,5,2,yellow);}
      if(ep===2){r(c-17,y+10,34,13,'#1a1e2a');txt('404',c,y+12,pose==='dau'?white:a,2);}
      if(ep===3){wheel(c,y+32);heart(c+22,y+4,red);if(this.s.bonus)bowl(c,y+14);}
      if(ep===4&&!story.classic){r(c-20,y+45,40,9,white);txt('NỢ 300K',c,y+47,red);}
      if(ep===5){for(let j=0;j<6;j++)r(c-18+j*6.4,y+8,4,2,yellow);r(c-11,y+43,22,9,ink);txt('00:08',c,y+45,white);}
    },
    reveal(){
      const s=this.s,x=s.boss.x+30,y=46;
      if(ep===7){
        const p=Math.min(1,(s.t-s.done)/50);
        if(p<.55){this.enemy(x-30,40+p*22,.1,'dau');E.glow(x,70,70*p+20,70*p+20,'#fff1c8',p);}
        else{E.glow(x,74,54,48,a,.5);sp(PHONE.met,x-19.5,46,3);label('ỦA?',x,116,white,2);}
        return;
      }
      if(ep===8){
        const p=Math.min(1,(s.t-s.done)/50);
        if(p<.5){this.enemy(x-30,40+p*22,.1,'dau');E.glow(x,70,70*p+20,70*p+20,'#fff1c8',p);}
        else{E.glow(x,74,54,48,a,.5);sp(LA.rach,x-33,42,3);label('LÁ CHUỐI?',Math.max(40,Math.min(140,x)),116,white);}
        return;
      }
      if(story.classic){this.enemy(x-30,y,.2,'dau');return;}
      if(ep===3){const p=Math.min(1,(s.t-s.done)/55);frame(20,20,140,6,red);r(21,21,p*138,4,red);this.enemy(x-30,39+Math.sin(p*12)*8,1,'dau');label('XEM LẠI!',90,124,red);}
      else if(ep===2){sp(DEP,x-21,y,3);sp(DEP,x+2,y,3);label('LỖI 404',90,106,white);}
      else if(ep===5)picture(45,25,90,60);
      else{router(x,y);label(ep===1?'LẦN 99':'PHÁT NGƯỢC',90,98);}
    },
    clues(){
      const s=this.s,st=s.st.stage;
      if(st===1&&s.kills>=s.lastNote+5&&s.kills<20){
        s.lastNote+=5; s.warning=76;
        E.sfx(ep===5?'spoon':'coin');
      }
      if(ep===1&&st===1&&s.t%71===1){s.predict=E.R.range(30,150);}
      if(st<4){
        if(ep===4&&!story.classic)s.distort=Math.max(0,48-(s.t+48)%360);
        if(ep===5)s.distort=Math.max(0,74-(s.t+74)%480);
        if((ep===4&&s.distort===48)||(ep===5&&s.distort===74))E.sfx(ep===4?'swap':'spoon');
      }
    },
    status(st){
      const s=this.s;
      if(s.phase!=='play'||s.done)return;
      if(st===1){
        if(ep===1&&s.t%71>0&&s.t%71<=20&&s.predict){
          txt('V',s.predict,25,yellow,1,ink);
        }
        if(s.warning>0&&!story.classic){
          const j=s.lastNote/5;
          const msg=[null,['','CANH CHỖ DẤU V!','LẦN 98...','ĐỪNG RA CHÒI!'],['','HAI HẺM','HAI BÀ TƯ','MỘT ĐỊA CHỈ'],['','BÀ ƠI NỮA ĐI!','THẢ TIM!','ĐÃ BÁN 0 PHẦN'],['','MƯA BAY LÊN?','CUỘN BĂNG CŨ','XÔI TỰ NHẢY?'],['','LỒNG BÀN XANH','NỒI CÁ KHO','QUẠT GÃY CÁNH'],[],['','PIN TỤT RỒI!','CÚP ĐIỆN!','BẬT ĐÈN PIN LÊN!'],['','SÉT GIẬT LAN!','BÚA NHẸ HỀU!','ĐỪNG BỂ NỒI XÔI!']][ep][j];
          label(msg,90,41);
        }
        if(ep===3)label('LIVE  '+Math.min(300,48+s.kills*13)+' XEM',90,22,white);
      }
      if(st===2&&s.tower){
        const progress=1-s.tower.hp/s.tower.max;
        if(ep===1)txt('BĂNG '+Math.ceil(progress*99)+'/99',138,25,a);
        if(ep===3&&s.bonus)txt('MỜ HÌNH',142,25,white);
      }
      if(st===2&&s.t<240&&s.swapT===0)txt('SPACE / CHẠM TRÊN ĐỂ ĐỔI',90,293,a,1,ink);
      if(st<4&&s.distort)label(ep===4?'<< TUA NGƯỢC':'KENG! DỪNG HÌNH',90,185,a);
      if(st===3&&ep===7&&s.boss){
        // Bảng điểm danh: thêm một người, sáng thêm một ô.
        E.text('ĐỘI HÌNH '+s.team+'/9',84,25,s.team===9?'#8dffc4':yellow);
        for(let i=0;i<9;i++)r(134+i*4,26,3,4,i<s.team?(i<4?yellow:'#8dffc4'):'#3a2f4c');
      }
      if(st===3&&s.boss&&g8())label(s.h===0?'DÉP! TRÚNG LÀ ĐAU!':'ĐỔI SANG BÀ TƯ!',90,s.taunt?222:206,s.h===0?a:(E.frame>>3)&1?yellow:white);
      if(st===3&&ep===1&&s.t<225&&s.swapT===0)txt('THỬ ĐỔI SANG ÔNG CHÍN',63,294,yellow,1,ink);
      if(s.leak>0&&st!==4)txt('LỌT '+Math.min(3,s.leak)+'/3',149,288,yellow,1,ink);
    },
    // Cúp điện từng đợt: chỉ còn vầng đèn pin quanh người chơi và mắt đỏ của bầy bọ.
    blackout(){
      const s=this.s,k=s.t%430;if(k<250||s.done)return;
      const n=Math.min(1,(k-250)/14,(430-k)/14),cx=s.x*2,cy=520,B=E.buf;
      for(let y=36;y<604;y++){
        const w=y<cy?46+(cy-y)*.34:46,p=y*E.W;
        for(let x=0;x<E.W;x++){
          const d=Math.abs(x-cx)/w,q=y<cy?(y<120?.45:1):1,v=1-n*(d<.75?1-q:d<1.1?.72*(d-.75)/.35:.74);
          if(v<.995){const c=B[p+x],m=Math.max(0,v*256)|0;
            B[p+x]=(0xff000000|((c&255)*m>>8)|(((c>>>8&255)*m)&0xff00)|((((c>>>16&255)*m)<<8)&0xff0000))>>>0;}
        }
      }
      for(const e of s.en)E.glow(e.x+(e.dir<0?-6:6),e.y,7,6,'#ff3a3a',.85*n);
      if(k<330)label('CÚP ĐIỆN!',90,68,yellow);
    },
    decor(st){
      const s=this.s, f=E.frame;
      if(ep===8&&f%210<7&&s.phase==='play')bolt(20+f%7*3,60,46,150,'#c9f5ff');
      if(ep===7&&st===2)for(let i=0;i<6;i++){const x=8+i*33;for(let t=0;t<=1;t+=.012)px(x+((s.tower?.x??90)-x)*t,250-t*(250-(s.tower?.y??0))+Math.sin(t*3.14)*30,(t*50-f/3+i*7)%14<3&&s.tower?yellow:'#3a2347');}
      if(ep===7&&st===4&&s.bill)for(let t=0;t<=1;t+=.01)px(16+(s.bill.x-16)*t,96+(s.bill.y-54)*t+Math.sin(t*3.14)*26,(t*40-f/4)%8<2?'#8dffc4':'#2c2140');
      if(ep!==2&&s.phase==='play'&&!s.done&&!s.ult){
        // Xe từ phố ngược chạy dọc mép nứt, lướt qua đúng lúc hai phố áp sát.
        const x=(s.t+130*ep)%540-24;
        if(x<204){
          const y=this.city.border(x)-22;
          E.spr(XEOM,x-11,y,false,undefined,true);
          for(let i=0;i<3;i++)r(x-13-i*3,y+3+i*3,5,1,a);
        }
      }
      if(ep===1){
        rain();if(f%240<6)bolt(156,15,144,100,'#7998c3');
        if(st===1)txt('21:00',90,84,'#5886a0',3);
        if(st===2&&s.tower&&s.tower.hp<65){
          frame(6,138,43,40,'#619cb0');fallen(27,167);txt('21:01',27,170,a);
        }
      }
      if(ep===2){
        world(15,st===2&&s.tower?s.tower.hp/s.tower.max:1);
        if(st===1)label('HẺM 7',90,72);
        if(st===3&&s.boss){
          const x=s.boss.x+30;
          if(s.t%150<45)line(s.x,32,x,59,a);
          if(!s.ult)E.spr(this.hero().spr,s.x-6,35,true,undefined,true);

        }
      }
      if(ep===3)for(let i=0;i<10;i++)heart(i*29%176,260-(f/2+i*31)%236,'#932456');
      if(ep===4&&!story.classic)rain(st===4?1:-1);
      if(ep===5){
        if(st===1&&s.kills>=5)picture(50,60,80,51,Math.floor(s.kills/5));
        if(st===2&&s.tower){picture(45,50,90,59);r(0,176,180,Math.ceil((1-s.tower.hp/92)*3),a);}
        if(st===3){for(let i=0;i<12;i++){r(0,i*23,5,10,ink);r(175,i*23,5,10,ink);}}
      }
    },
    towerArt(T){
      let x=T.x,y=T.y+16;
      if(ep===3||(ep===4&&!story.classic)){cam(x,y);if(this.s.bonus)bowl(x,y+11);}
      if(ep===1){label('21:01',x,y+12,yellow);if(T.hp<55)E.spr(ONG,x-6,y+27);}
      if(ep===2){frame(x-12,y,24,20);txt('7',x,y+5,white,2);}
      if(ep===8)portal(x,y+8,17);
      if(ep===5)label('00:08',x,y+7,yellow);
      if(ep===7){sp(SOCKET,x-10.5,y-3,1.5);if(E.frame%24<9)bolt(x,y-22,x+(E.frame%48<24?26:-26),y+2,yellow);}
    },
    dropArt(b){
      const s=this.s,x=b.x,y=b.y;
      if(ep===2){label('HẺM '+['- - -','7 - -','7 / -','7 / 1'][s.money],90,53,white,2);}
      if(ep===3){
        bowl(x,y+17);for(let j=0;j<Math.floor(s.money/25);j++)E.spr(HEROES[j%4].spr,j*15,265);
      }
      if(ep===4){this.drawBill(x,y,300-s.money,E.frame);router(26,82);if(s.magnet)ring(26,90,10+s.magnet%15,a);}
      if(ep===8){E.glow(x,y+24,34,36,a,.35);sp(GANG[s.money],x-22,y-4,2.2);}
      if(ep===5){picture(51,42,78,51);txt('00:0'+s.money,89,81,white,1,ink);}
      if(ep===7){
        const k=s.money>=100?'day':s.money>=50?'ngu':'met';
        sp(SOCKET,6,86,1.5);
        E.glow(x,y+24,30,34,s.money>=50?'#8dffc4':a,.35);sp(PHONE[k],x-13,y+4,2);
      }
      for(const c of s.coins){
        if(ep===7){const big=c.v===10;C.battery(c.x-(big?10:8),c.y-5,big?20:16,100,big?yellow:'#8dffc4');txt('+'+c.v,c.x+.5,c.y-2.5,ink);}
        if(ep===2){frame(c.x-8,c.y-9,17,19,a);txt(['7','/','1'][s.money],c.x,c.y-5,white,2);}
        if(ep===3||ep===4){frame(c.x-8,c.y-5,16,10,'#23374d',c.v===50?'#ffb5cf':'#8dfba7');txt(String(c.v),c.x,c.y-2,ink);}
        if(c.pull&&c.y>90){line(26,90,c.x,c.y,a);ring(c.x,c.y,10,a);}
        if(ep===8){E.glow(c.x,c.y,16,16,'#fff4c8',.35);sp(VIEN[s.money]||VIEN[5],c.x-10,c.y-10,2.5);}
        if(ep===5){frame(c.x-9,c.y-7,18,14,yellow);r(c.x-5,c.y-4,10,8,'#ffb570');for(let j=-1;j<=1;j++)for(const d of [-8,6])r(c.x+d,c.y+j*4,2,2,white);}
      }
      for(const q of s.stamps){frame(q.x-10,q.y-6,21,12,'#ff897e','#bc1d37');txt(ep===4?'PHẠT':ep===3?'HUỶ':ep===7?'RÚT':ep===8?'CHÉN':'XOÁ',q.x,q.y-2,white);}
    },
    progress(){
      const n=this.s.money;
      if(ep===1)return;
      r(0,15,180,20,ink);
      const max=[0,0,3,300,300,8,0,100,6][ep];
      frame(18,17,144,6,a);r(19,18,142*n/max,4,a);
      txt(['','','MẢNH BẢNG '+n+'/3','ĐÃ GIAO '+n+'/300  -  XEM '+Math.max(1,300-n),(story.classic?'ĐÃ GÓP ':'THU HỒI ')+n+'/300K','ĐÃ LƯU '+n+'/8 GIÂY','','ĐÃ SẠC '+Math.min(100,n)+'%','CHÈ VÔ CỰC '+n+'/6'][ep],90,26,white,1,ink);
    },
    drawRelay(){
      const s=this.s;
      E.off(0,0);
      clock(90,18,s.done?'21:02':'21:01');
      wifiIcon(112,4,s.bars,a,ink);
      router(90,198);
      for(let i=0;i<4;i++){
        const hero=HEROES[[3,0,1,2][i]],x=24+i*44,active=i<s.beat;
        frame(x-19,237,38,57,active?hero.col:'#354069');
        if(i===s.beat&&!s.delay)box(x-20,236,40,59,E.frame%36<20?yellow:white);
        sp(hero.spr,x-hero.spr.w,245,2);
        txt(hero.name.split(' ')[1],x,284,active?white:'#a6abc9');
        r(60+16*i,228-3*i,11,4+3*i,active?a:'#283754');
      }
      if(s.bolt||s.done){
        const action=['','CÒI CHẶN SÉT','DÉP HẤT SÉT','XÔI GHIM DÂY','KÉO DÂY RA'];
        if(s.bolt){bolt(90,42,90,175);bolt(90,175,24+44*(s.beat-1),238,this.hero().col);}
        if(s.beat===2)sp(DEP,82,163,3);
        if(s.beat===3)bowl(90,172);
        if(s.beat===4)line(90,176,168,217,yellow);
        label(action[s.beat],90,75,white);
      }else if(s.beat>0&&!s.delay){
        label('ĐỔI CA',90,79,yellow,2);
        txt('GỌI '+HEROES[s.beat-1].name,90,110,white,2,ink);
        txt('SPACE / CHẠM PHÍA TRÊN',90,136,a,1,ink);
        if(s.beat>1){frame(25,149,130,8,white);r(26,150,128*(1-s.charge/225),6,s.charge>166?red:yellow);}
      }else if(s.beat>0)txt('CHUẨN BỊ ĐỔI CA',90,83,a,1,ink);
      txt('ĐÃ ĐỠ '+s.beat+'/4 CÚ SÉT',90,307,white);
      E.drawParts();
    },
    drawChoice(){
      const s=this.s; E.off(0,0);this.scene('red',.3,E.frame);
      if(s.phase==='viewer'){
        viewerArt(1);label('CÒN 1 NGƯỜI XEM',90,119,white,2);
        txt('TÚI ÁO BÀ TƯ RUNG...',90,152,a);
        sp(BA,66+bob(),179,4);r(100+bob(),224,9,14,ink);r(101+bob(),225,7,11,a);
        label('ĐỔI SANG BÀ TƯ',90,273);txt('SPACE / CHẠM PHÍA TRÊN',90,305,white);
      }else if(s.phase==='return'){
        E.darken(.28);picture(47,44,86,62);
        txt('KẾT 1/2',90,132,a);txt('TÁM GIÂY MÃI MÃI',90,158,white,2);
        label('CHẠM ĐỂ CHỌN LẠI',90,231);
      }else{
        txt('BÀ MUỐN VỀ ĐÂU?',90,34,white,2);
        picture(8,82,72,59);sp(CO,120,88,3);bowl(155,130);
        label('BẾP XƯA',44,160,yellow);label('HẺM HÔM NAY',136,160,a);
        for(const d of [-1,1]){
          const X=90+48*d;
          if(s.side===d){box(X-39,73,78,111,white);r(X-34,176,68*s.hold/60,4,white);}
          txt(d<0?'<':'>',X,200,white,2);
        }
        sp(BA,s.x-12,244,2);r(0,292,180,28,ink);txt('ĐI SANG MỘT BÊN VÀ ĐỨNG 1 GIÂY',90,304,a);
      }
    },
  };
};
