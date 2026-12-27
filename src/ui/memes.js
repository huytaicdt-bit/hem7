// Tiểu phẩm Hẻm 7. Mốc thời gian tính theo nhịp game (60 hình/giây).
globalThis.H7Memes=function(E,kit){
  'use strict';
  const {act,DEP,CU,KING,DUM,VUA_DAU,VUA}=kit;
  const {sin,cos,PI,abs,min,max}=Math, clamp=x=>max(0,min(1,x));
  const {rect:r,oval:o,circ:dot,line,glow,center:txt,sprS:sp}=E;
  const ink='#100e26',white='#fff7da',gold='#ffda57',red='#ff4957',mint='#6cfde1',pink='#ff7eb8';
  const clip=(title,line,duration,cues,accent=gold)=>({title,line,duration,cues,accent});
  const clips={
    siu:clip('SIUUUUUU!','ỦA, DÉP AI VẬY BÂY?',150,[[0,'stage'],[25,'wind'],[54,'slam'],[54,'siu'],[88,'crowd'],[112,'bop']]),
    cook:clip('LET HER COOK','ĂN TẠI ĐÂY HAY MANG VỀ?',131,[[0,'xoi'],[14,'spoon'],[36,'wind'],[77,'bop'],[91,'bling']],pink),
    drift:clip('DEAL WITH IT','HAI CHỤC. KHỎI THỐI.',133,[[0,'motor'],[29,'wind'],[44,'boom'],[70,'bling'],[98,'bip']],mint),
    cinema:clip('ABSOLUTE CINEMA','AI CHO ĐẬU XE Ở ĐÂY?',86,[[14,'tuyt'],[25,'bling']],white),
    party:clip('HẺM 7 VÔ ĐỊCH!','HẺM BẢY!  HẺM BẢY!  HẺM BẢY!',180,[[0,'ult'],[26,'crowd'],[49,'boom'],[73,'bling'],[97,'tuyt'],[121,'crowd'],[151,'wifi']]),
    rage:clip('FFFFFUUUUUUUU-','TỚI CÔNG CHUYỆN VỚI BÀ!',91,[[5,'motor'],[30,'slam'],[41,'wind']],red),
    flip:clip('(╯°□°)╯︵ ┻━┻','CHỊ DẬY TỪ BA GIỜ SÁNG ĐÓ!',90,[[0,'spoon'],[27,'wind'],[52,'bop'],[65,'spoon']],pink),
    horn:clip('BÍP BÍP BÍP!','ỦA RỒI GIỜ AI ĐỀN?',90,[[0,'bip'],[15,'bip'],[24,'bip'],[30,'bip'],[35,'bip'],[40,'bip'],[45,'snap']],mint),
    fine:clip('PHẠT!','CHỐNG NGƯỜI THI HÀNH CÔNG VỤ HẢ?',90,[[0,'tuyt'],[24,'wind'],[43,'slam']],red),
    tantrum:clip('TRÙM ĂN VẠ!','ỦA GAME GÌ KỲ VẬY?!',76,[[0,'snap'],[21,'bop'],[41,'bop'],[61,'bop']],red),
    blink:clip('ỦA ALO?','MÁU TUI ĐÂU?!',49,[[0,'talk'],[16,'talk']],mint),
    elastic:clip('CÒN CÁI NỊT','LỤC HẾT TÚI RỒI!',50,[[6,'snap'],[32,'bop']]),
    tea:clip('THIS IS FINE.','TRÀ CÒN NÓNG LẮM.',88,[[12,'spoon'],[52,'snore']],gold),
    carry:clip('GÁNH CÒNG LƯNG','XUỐNG ĐI MẤY ĐỨA!',66,[[0,'bop'],[19,'bop'],[37,'bop']],mint),
    loading:clip('LOADING...','MẠNG NHÀ AI ĐÓ BÂY?',56,[[0,'talk'],[19,'talk'],[38,'talk']],pink),
    facepalm:clip('HẾT CỨU','BỮA SAU MÌNH TÍNH TIẾP.',50,[[9,'bop'],[17,'bop'],[25,'bop']],red),
    respect:clip('HẢO HÁN!','CẢ HẺM ĐỠ GIÙM!',83,[[10,'bling'],[39,'coin']],mint),
    ask:clip('AI HỎI?','BÀ HỎI HỒI NÀO?',54,[[14,'talk'],[25,'talk']],pink),
    disco:clip('NHẠC LÊN!','CẢ HẺM QUẨY NÀO!',79,[[0,'disco'],[36,'disco']],mint),
    rain:clip('SẮP ĐỦ RỒI MÀ!','THIẾU CÓ MỘT MIẾNG...',74,[[0,'sigh']], '#86ceff')
  };
  // Dàn tiếng hô tự tổng hợp: hơi xát, nguyên âm sáng chuyển về âm u trầm.
  function chant(sr,n){
    const out=new Float32Array(Math.floor(sr*.88));
    for(let j=0;j<n;j++){
      let phase=0,prev=0;
      for(let i=0;i<out.length;i++){
        const t=i/sr-j*.013;
        if(t<0)continue;
        const air=Math.random()*2-1,u=clamp((t-.115)*6);
        const f=(n===1?315:230+j*11)*(1-.46*u+.018*sin(32*t+j)-.14*t);
        phase+=2*PI*f/sr;
        const voice=.54*sin(phase)+.29*sin(phase*2)+.15*sin(phase*3)+.13*(1-u)*sin(phase*8);
        const mix=clamp((t-.057)*24);
        out[i]+=(mix*voice+(1-mix)*.37*(air-prev)+.06*air)*min(1,t*45)*clamp((.87-i/sr)*3)*.42/Math.sqrt(n);
        prev=air;
      }
    }
    return out;
  }
  const sounds={
    siu:{d:.88,render:sr=>chant(sr,1)},crowd:{d:.88,render:sr=>chant(sr,7)},
    motor:{w:'saw',f:[57,174],d:.57,v:.15,curve:.5},
    wind:{w:'noise',f:[300,4700],d:.42,v:.19,a:.12},
    slam:{w:'sin',f:[164,35],d:.39,v:.62},
    bling:{w:'tri',f:[990],arp:[0,7,12,19],ar:14,d:.42,v:.23},
    snap:{w:'tri',f:[1200,97],d:.3,v:.26},
    disco:{w:'sq',f:[165],arp:[0,12,7,10,12],ar:10,d:.53,v:.095},
    sigh:{w:'tri',f:[480,170],d:.82,v:.18,arp:[0,0,-3,-7],ar:5}
  };
  // Bốc thăm lời thoại riêng để không ảnh hưởng tới đội hình địch.
  const pick=list=>list[Math.floor(Math.random()*list.length)];
  function cue(id,t){
    for(const [at,name] of clips[id].cues)if(t===at)E.sfx(name);
  }
  function start(s,id){
    const alt={siu:'AI CHỌI DÉP BÀ ĐÓ?',cook:'THÊM HÀNH PHI HÔNG?',drift:'ĐI ĐÂU? HAI CHỤC!',rage:'DÁM ĐỤNG VÀO HẺM BÀ?'};
    const line=alt[id]?pick([clips[id].line,clips[id].line,alt[id]]):clips[id].line;
    s.reaction={id,age:0,hero:s.h,line,side:s.boss?s.boss.x>60:s.x>90};
    s.cooldown=165;
    cue(id,0);
  }
  function tick(s){
    const a=s.reaction;
    if(++a.age>=clips[a.id].duration){
      if(!E.dead&&s.phase!=='party')s.reaction=null;
      else a.age--;
    }else cue(a.id,a.age);
  }
  function react(s,id){
    if(!s.reaction&&!s.cooldown&&!s.ult)start(s,id);
  }
  function kill(s,weapon){
    s.combo=(s.t-s.lastKill<=94&&weapon===s.chainWeapon)?s.combo+1:1;
    s.chainWeapon=weapon;s.lastKill=s.t;
    if(s.kills>=20&&s.st.stage===1)return;
    if(s.combo===3&&weapon==='xoi')react(s,'cook');
    else if(s.combo%5===0)react(s,pick(['disco','carry']));
    else if(s.kills===10)react(s,'carry');
  }
  function boss(s,b){
    if(s.ult||b.y<20)return;
    if(!b.cried&&b.hp<=b.max*.15){
      if(s.reaction&&['respect','rage','flip','horn','fine','cinema'].includes(s.reaction.id))return;
      b.cried=true;start(s,'tantrum');
    }else if(!b.blinked&&b.hp<b.max*.85&&b.t<250){
      b.blinked=true;react(s,'blink');
    }
  }
  function hurt(s){
    if(s.h===3&&s.bars===2)start(s,'tea');
    else if(s.bars===3)start(s,'loading');
    else start(s,['rage','flip','horn','fine'][s.h]);
  }
  function lose(s){
    E.pops=[];E.flashT=0;
    start(s,pick(['elastic','facepalm']));
  }

  // Diễn trên một khoảng sân rộng 180, chân nhân vật ở y=220.
  const put=act.put,hop=t=>abs(sin(t*.15)),walk=t=>'chay'+[1,2,3,2][Math.floor(t/5)%4];
  function star(x,y,s,c){
    r(x-s,y-.5,2*s,1,c);r(x-.5,y-s,1,2*s,c);dot(x,y,s*.38,white);
  }
  function burst(x,y,t,c,n=18){
    if(t<0||t>=39)return;
    for(let i=0;i<n;i++){
      const a=i*2*PI/n,d=(1-(1-t/40)**3)*(19+i%3*6);
      const X=x+cos(a)*d,Y=y+sin(a)*d+t*t*.009;
      line(X,Y,X-cos(a)*(7-t*.16),Y-sin(a)*(7-t*.16),c);
      dot(X,Y,1-t/50,i%3?c:white);
    }
  }
  function confetti(t){
    for(let i=0;i<50;i++){
      const x=(i*71+12*sin(i+t*.07)+180)%180,y=(i*31+t*(1+i%3*.4))%237;
      if(y>72)r(x,y,1.5+sin(i+t*.2),3,[mint,pink,gold,white][i%4]);
    }
  }
  function smoke(x,y,t){
    for(let j=0;j<8;j++){
      const k=(t+j*7)%42;
      dot(x-k*.9,y-k*.51+sin(j*2)*4,2+k*.16,E.mix('#fceace','#53486c',k/45));
    }
  }
  function shades(x,y,t){
    if(t<0)return;
    y-=68*(1-clamp(t/13)**2);
    r(x-21,y-4,42,3,ink);
    for(const d of [-10,10]){
      r(x+d-8,y-3,16,7,ink);r(x+d-6,y+4,12,2,ink);
      for(let i=0;i<3;i++)r(x+d-2*i,y-3+i*2,2,2,white);
    }
    if(t>13&&t<32)star(x+16,y-4,6*sin((t-13)*PI/19),mint);
  }
  function siu(t){
    const arc=clamp((t-25)/29),x=25+46*clamp(t/25)+19*arc;
    const y=220-43*4*arc*(1-arc);
    o(x,221,24+arc*12,4,ink);
    if(t<25){
      smoke(x-9,218,t);put(1,walk(t),x,y-3*hop(t),4.4);
    }else if(t<54){
      // Hai dáng nghiêng kẹp giữa mặt trước và lưng, khăn đổi hướng khi quay.
      for(let i=0;i<4;i++)line(x-46,y-9+i*4,x-24,y-20+i*5,white);
      const side=arc>.14&&arc<.31||arc>.62&&arc<.79;
      const a=act(1,arc>.28&&arc<.68?'xoay':arc>.8?'gio':'nhay');
      const w=side?14:24;
      sp({...a,w},x-w*2.45,y-23*4.9,4.9,arc>.48&&arc<.81);
    }else{
      const p=t-54,tilt=p<13?sin(p*3)*3*(1-p/13):0;
      glow(90,211,93,35,gold,.6);
      for(const d of [-1,1]){
        const reach=min(58,p*4);
        for(let j=0;j<reach;j++){
          const u=90+d*(23+j),v=220+j*.32+3*sin(j*.44);
          r(u,v,1.5,2,ink);r(u,v,1,.5,gold);
        }
        burst(90+28*d,215,p,gold);
      }
      if(p<28)for(let j=0;j<90;j++){
        const a=2*PI*j/90;
        r(90+cos(a)*p*4,219+sin(a)*p*.68,3,1.5,white);
      }
      if(E.game.s?.st?.stage===2&&t>=67){
        // Khi phá trụ, hai người vừa gia nhập hẻm cùng hô với Bà Tư.
        put(2,'nhay',20,216-hop(t)*11,2.3);
        put(3,'nhay',159,216-hop(t)*11,2.1,true);
      }
      put(1,t>=112?'kham':'dap',90+tilt,220+tilt,5.9);
      if(t>=91){
        const v=t-112;
        const X=v<0?90:90+min(56,v*2),Y=v<0?77+26*((v+21)/21)**2:min(191,103-2*v+.14*v*v);
        if((t>>2)&1)sp(DEP,X-10,Y,4);else E.sideways(DEP,X-12,Y,4);
        burst(90,115,v,red,10);
        if(v>=0)txt('?!',130,121,white,2);
      }
    }
  }
  function cook(t){
    const p=clamp((t-36)/41),z=4*p*(1-p);
    put(2,t<36?(t%12<6?'tuc':'gio'):t<77?'gio':'oai',90,220,5.1);
    for(const i of [-1,0,1])dot(90+13*i,122+abs(i)*5,11,white);
    r(69,124,42,10,white);r(69,134,42,2,'#c1bfe9');
    if(t<36){
      const x=90+sin(t*.35)*21;
      for(let i=0;i<4;i++)line(x+i,166,x-13+i,207,'#b36a3c');
    }
    for(let i=0;i<27;i++){
      const y=195-abs(sin(i*2))*8-z*(72+i%6*4);
      dot(90+cos(i+t*.19)*(18+z*26),y,3.5,i%4?white:'#ff8623');
    }
    r(60,197,60,20,ink);r(62,198,56,15,'#aa3443');r(57,195,66,5,gold);
    r(66,202,36,2,'#ed7254');star(90,208,5,gold);
    shades(90,162,t-78);
  }
  function drift(t){
    const x=22+94*clamp(t/40)-20*clamp((t-40)/14);
    if(t>39)burst(47,174,t-40,gold,26);
    smoke(x-36,215,t);
    o(x,221,60,5,ink);
    put(3,t<30?'nhay':t<53?walk(t):'dung',x,220,5.1,t>42&&t<50);
    shades(x-10,155,t-57);
  }
  function festival(t){
    for(let i=0;i<5;i++){
      burst(19+i*36,94+i%2*31,(t+i*23)%55,[pink,gold,mint][i%3]);
      const x=i*37+10;
      r(x-9,148,18,22,ink);r(x-7,150,14,16,'#ed9960');
      dot(x,158,4,ink);r(x-4,162,8,5,ink);
      line(x+2,165,x+6+sin(t*.21+i)*3,155,ink);
    }
    confetti(t);
    sp(CU,73,112+3*sin(t*.13),2);
    for(let i=0;i<44;i++){
      const a=i*PI/22;
      dot(90+16*sin(a)**3,94-(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a)),1.4,pink);
    }
    put(2,'danh',30,213-hop(t)*9,3.1);
    put(4,'gio',146,213-hop(t+12)*9,3.1,true);
    const y=225-hop(t+7)*6;
    put(1,'gio',90,y,4.4);
    const Y=y-70-5*clamp(t/25);
    glow(123,Y,25,26,gold,.6);sp(DEP,113,Y-23,4,false,'#cb7716');sp(DEP,113,Y-25,4,false,gold);
    for(let i=0;i<3;i++){
      line(116,Y-13+i,122,Y-21+i,'#8b4c12');line(122,Y-21+i,129,Y-13+i,'#8b4c12');
    }
    r(119,Y-6,7,6,'#cf831d');r(115,Y-1,15,3,gold);
    star(129,Y-23,4+hop(t)*3,white);
    put(3,walk(t),90+69*sin(t*.045),238,2.1,cos(t*.045)<0);
  }
  function flip(t){
    const q=max(0,t-26),a=min(PI,q*.126),x=90+q*1.3+max(0,q-26)*2.4,y=193-min(75,q*3.5)+max(0,q-26)**2*.165;
    put(2,q?'gio':'cui',83,220,5);
    const pos=(u,v)=>[x+cos(a)*u-sin(a)*v,y+sin(a)*u+cos(a)*v];
    for(let i=-37;i<=37;i++)dot(...pos(i,0),4,i%8===0?'#ff8871':red);
    for(const d of [-1,1])for(let i=1;i<26;i++)dot(...pos(31*d,i),2,'#ca3446');
    for(let i=0;i<18;i++){
      const X=90+sin(i)*(19+q*1.6),Y=185-q*(3+i%4)+q*q*.11;
      if(Y>237)continue;
      dot(X,Y,i%5?2:5,i%3?white:gold);
      if(i%5===0)line(X,Y,X+sin(q)*14,Y+cos(q)*14,white);
    }
  }
  function bossArt(id,t){
    const angry=id==='tantrum',blink=t%17<5;
    const x=90+sin(t*.21)*(angry?10:3),y=170+(angry?hop(t)*13:0);
    const king=E.game.episode>6,body=E.game.episode===8?DUM:KING;
    const sprite=king?body[angry?'dau':'dung']:angry?VUA_DAU:VUA;
    const k=king?2.65:1.65,eyeY=y-(king?34:25),spacing=king?7:13;
    // Hình router có lề phải rộng. Lấy tâm mặt làm trục khi lật.
    const mirror=angry&&t%18<9,face=king?sprite.w/2:angry?30.5:28.5;
    sp(sprite,x-(mirror?sprite.w-face:face)*k,y-sprite.h*k/2,k,mirror);
    if(!angry)r(x-spacing-8,eyeY-6,spacing*2+16,12,ink);
    for(const d of [-1,1]){
      if(angry){
        for(let j=0;j<25;j++)dot(x+d*(spacing+j*2),eyeY+3-j*1.4+j*j*.21+3*sin(j+t),2.4,mint);
        burst(x+d*46,209,t%20,red,9);
      }else{
        o(x+d*spacing,eyeY,7,blink?1:7,white);
        dot(x+d*spacing+sin(t*.18)*2,eyeY,blink?1:3.8,ink);
      }
    }
  }

  function perform(id,t,h){
    const p=hop(t),j=sin(t*2.3)*2;
    o(90,221,54,5,ink);
    switch(id){
      case 'siu':return siu(t);
      case 'cook':return cook(t);
      case 'drift':return drift(t);
      case 'party':return festival(t);
      case 'flip':return flip(t);
      case 'blink':case 'tantrum':return bossArt(id,t);
      case 'cinema':
        r(56,155,68,48,red);r(63,161,54,37,ink);
        for(const x of [55,119])r(x,193,6,27,red);
        put(4,t<14?'dung':'gio',90,223-p*2,6);
        if(t>=14)for(const d of [-1,1]){
          const x=90+d*45;
          for(let i=-2;i<=2;i++)r(x+3*i,131+abs(i)*2,2.5,11,'#ffd392');
        }
        break;
      case 'rage':
        if(t>22)for(let i=0;i<24;i++){
          const x=90+52*cos(i*5),u=(i*13+t*2)%96;
          line(x,213-u,x+8*sin(i+t*.2),196-u,red);
          dot(x,213-u,2,gold);
        }
        put(1,t<22?'cui':t<32?'tuc':'dap',90+j,220,5.5);
        if(t>22){
          glow(90,157,27,12,red,.7);
          for(const d of [-1,1]){
            dot(90+j+d*8,159,2.7,red);
            sp(DEP,80+54*d,170-26*clamp((t-22)/18)+p*9,4);
            for(const v of [-1,1]){
              r(119+d*3,129+v*4,3,v>0?7:3,red);
              r(117+d*5,130+v*3,6,2,red);
            }
          }
        }
        break;
      case 'horn':
        smoke(70,151,t);smoke(130,151,t+11);
        put(3,t<45?'dung':'kham',90+(t<45?j:0),220,5);
        if(t<45)txt('BÍP!',132,126-p*8,gold,1+t/36);
        else{
          const v=t-45,x=118+v,y=min(218,174-v*4+v*v*.13);
          r(x-7,y-2,12,5,red);dot(x-8,y,4,ink);r(x+4,y-6,4,12,gold);
        }
        break;
      case 'fine':
        put(4,t<42?'kham':'tuc',90,220,5.3);
        r(57,177,66,43,ink);r(59,179,62,39,white);
        for(let i=0;i<4;i++)r(63,184+i*8,min(51,max(0,5*t-i*51)),1,ink);
        if(t<43){
          const x=65+t*5%51,y=184+Math.floor(t*5/51)*8;
          for(let i=0;i<4;i++)line(x+i,y,x+10+i,y-24,gold);
        }else{
          const u=clamp((t-43)/7);
          r(47,179,86,34,red);E.rectb(49,181,82,30,white);txt('PHẠT!',90,189,white,3-u);
          burst(90,183,t-43,gold);
        }
        break;
      case 'elastic':{
        put(h+1,t<10?'cui':'gio',90,220,5.5);
        for(const d of [-1,1])o(90+d*21,202,8,6,white);
        const y=min(224,197+.055*max(0,t-10)**2);
        o(119,y,11,6,gold);o(119,y,9,4,ink);
        star(127,y-4,2+p*3,white);
        break;
      }
      case 'tea':{
        for(let i=0;i<17;i++){
          const x=i*12,y=207-24*abs(sin(i*.67+t*.13));
          o(x,y,11,38,red);o(x,216,9,222-y,gold);
        }
        put(4,'cui',90,220,5.5);
        const y=184-14*p;
        E.ring(107,y+5,5,white);r(88,y,18,12,white);o(97,y,9,2,'#955432');
        for(let i=0;i<12;i++)dot(98+sin(i*.4+t*.14)*2,y-i,1,white);
        break;
      }
      case 'carry':
        put(h+1,'cui',90+j,221-3*p,4.2);
        for(let i=1;i<4;i++)put((h+i)%4+1,'gio',88+(i-2)*31,148-3*p-14*(i%2===0),2.2,i>2);
        break;
      case 'loading':
        put(h+1,'kham',90,220,4.7);
        for(let i=0;i<9;i++){
          const a=i*.7+t*.17;
          dot(90+13*cos(a),108+13*sin(a),3,E.mix(ink,mint,i/8));
        }
        break;
      case 'facepalm':case 'respect':case 'disco':
        if(id==='disco'){
          for(let i=0;i<18;i++)line(90,89,(i*27+t*3)%180,223,[pink,mint,gold][i%3]);
          dot(90,99,15,white);
          for(let i=0;i<9;i++)r(81+i%3*6,90+Math.floor(i/3)*6,5,5,[pink,mint,gold][(i+(t>>3))%3]);
        }
        for(let i=0;i<4;i++){
          const dance=id==='disco',up=hop(t+i*9);
          const pose=dance?(up>.55?'gio':'dap'):t<i*6+5?'dung':id==='respect'?'cui':'che';
          put(i+1,pose,26+i*43,209-(dance?up*17:up*2),2.65,i>1);
          if(id==='respect')star(26+i*43,134,2+up*5,mint);
        }
        break;
      case 'ask':
        put(1,t<13?'dung':'oai',90,220,6,t<13);
        txt('?',131,114-p*11,pink,3);break;
      case 'rain':
        put(h+1,'cui',90,225,5.5);
        for(let i=0;i<56;i++){
          const x=i*47%180,y=88+(i*13+t*4)%138;
          line(x,y,x-3,y+8,'#88bced');
        }
        break;
    }
  }
  function mono(buf,from,to){
    for(let i=from;i<to;i++){
      const p=buf[i],v=((p&255)*3+(p>>8&255)*6+(p>>16&255))/10|0;
      buf[i]=(0xff000000|v*65793)>>>0;
    }
  }
  function backdrop(c,t){
    E.grad(0,320,['#0a0825','#342154',E.mix('#52285e',c,.58),'#ffb664','#402040','#090c23']);
    glow(90,165,96,108,c,.45);
    for(let i=0;i<28;i++){
      const a=i*.224+t*.002;
      for(let q=0;q<3;q++)line(90+cos(a)*49,168+sin(a)*49,90+cos(a+q*.017)*129,168+sin(a+q*.017)*129,E.mix(c,ink,.41));
      star(i*71%180,18+i*39%133,1+sin(i+t*.1),white);
    }
    for(let i=0;i<18;i++){
      const x=i*11,h=17+i*37%47;
      r(x,210-h,12,h,'#241735');r(x+2,207-h,7,3,'#241735');
      for(let j=0;j<h/7-1;j++)r(x+2,215-h+j*7,5,2,(i+j)%3?'#573352':gold);
    }
    r(0,210,180,38,'#352044');r(0,210,180,2,c);
    for(let i=0;i<31;i++)r(i*61%180,214+i*13%33,3+i%9,.5,'#815372');
    for(let i=0;i<11;i++)line(90,204,(i-5)*68+90,256,'#5d3956');
    glow(90,220,88,16,c,.43);
  }
  function draw(id,t,h=0,caption=clips[id].line){
    E.off(0,0);
    const {accent:c,title}=clips[id],loss=id==='elastic'||id==='facepalm';
    backdrop(c,t);
    const head=id==='siu'&&t<54?'BÀ TƯ LẤY ĐÀ':id==='drift'&&t<70?'CHÚ SÁU':title;
    const scale=min(3,163/E.typeWidth(head))*(id==='siu'&&t>=54&&t<64?.87+.013*(t-54):1);
    const y=53+sin(t*.09)*1.5;
    txt('HẺM 7  /  '+(id==='party'?'TOÀN ĐỘI':loss?'THỬ LẠI':E.game.s?.done?'QUA MÀN':'AVENJER'),90,24,c);
    txt(head,90,y+3,ink,scale);
    txt(head,90,y,dy=>dy<3?white:c,scale);
    perform(id,t,h);
    if(id==='cinema'&&t>=14)mono(E.buf,0,E.buf.length);
    if(id==='siu'&&t<112)caption=t<54?'CẢ HẺM NÍN THỞ...':'CẢ HẺM ĐỒNG THANH!';
    r(0,247,180,73,ink);r(0,247,180,1.5,c);
    const rows=E.lines(caption,155);
    rows.forEach((row,i)=>txt(row,90,267+(i-(rows.length-1)/2)*15,white));
    for(let i=0;i<3;i++)r(77+i*10,288,6,1,i===1?c:'#604569');
  }
  // Cửa sổ diễn ở góc xa trùm, lời thoại dưới chân. Chừa vùng kéo,
  // thanh hợp lực, số bọ lọt và các nút chọn người.
  const layer=new Uint32Array(E.buf.length);
  const portrait={width:360,height:360,w:180,h:180,data:layer.subarray(136*360,496*360)};
  function inset(s){
    if(s.boss&&abs(s.boss.x-60)>15)s.reaction.side=s.boss.x>60;
    const {id,age,hero,line:caption,side}=s.reaction;
    const {accent:c,title}=clips[id],x=side?3:137,y=55;
    E.layer(layer,()=>{
      E.cls(ink);glow(90,164,115,128,c,.61);
      perform(id,age,hero);
      if(id==='cinema'&&age>=14)mono(portrait.data,0,portrait.data.length);
    });
    r(x-1,y-1,42,42,c);sp(portrait,x,y,40/180);
    const width=s.st.stage===3||s.leak?108:180;
    if(s.swapT>0)r(0,282,180,20,ink);
    r(0,282,width,20,ink);r(0,282,width,1,c);
    E.textC(title,width/2,285,c);
    E.textC(caption,width/2,294,white,min(1,(width-4)/E.textW(caption)));
  }
  return {clips,sounds,start,tick,cue,draw,inset,kill,boss,hurt,lose,react};
};
