// Pixel art chung cho bìa, cảnh chuyện và các màn chơi.
globalThis.H7Art = function({E,ep,story,HEROES,WHO,BA,CO,XEOM,ONG,CU,VUA,DEP,BO,wrap,wifiIcon}){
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
  function world(y,lit=1){
    for(let i=0;i<10;i++){
      const x=i*19-4,h=10+(i*29%16);
      r(x,y,18,h,'#2d1d50');r(x,y+h,18,3,'#100e26');
      for(let j=0;j<3;j++)r(x+3+j*5,y+4,3,5,(i+1)/10<=lit?yellow:'#110c27');
    }
    E.spr(BA,84,y+30,true,undefined,true);
  }
  function street(y){
    // Mái ngói, bảng xôi, cửa chớp và chòi gác.
    for(let i=0;i<4;i++){
      const x=i*48-5,h=44+(i%2)*9;
      r(x,y-h,47,h,['#17203b','#272040','#122f43','#23203d'][i]);
      for(let j=0;j<3;j++){
        const X=x+6+j*13;
        r(X,y-h+5,8,11,'#0b142a');
        r(X+1,y-h+6,6,7,((i+j)%3? '#de8660':'#414261'));
        r(X+3,y-h+6,1,7,'#19273e');
        r(X,y-h+14,9,2,'#384062');
      }
      r(x-1,y-h-2,49,3,'#0b0f25');r(x,y-h-3,46,1,'#51758c');
      r(x+5,y-22,35,22,'#090d20');
      for(let j=0;j<7;j++)r(x+5,y-20+j*3,35,1,'#223348');
      for(let j=0;j<8;j++)r(x+j*6,y-25,6,j%2?4:5,j%2?'#cc595c':'#f4b679');
    }
    r(11,y-34,27,9,'#872040');txt('XÔI',24,y-32,white);
    r(140,y-34,35,9,'#1e6573');txt('GIỮ XE',158,y-32,white);
    r(0,y,180,30,'#11172a');r(0,y+1,180,2,'#48435c');
    for(let i=0;i<10;i++){r(i*23,y+9,11,1,'#774853');r(i*21+9,y+12,7,1,'#3b4564');}
  }
  function fallen(x,y){
    for(let j=0;j<ONG.h;j++)for(let i=0;i<ONG.w;i++){
      const c=ONG.d[j*ONG.w+i]; if(c)r(x-18+j*2,y-2-i*2,2,2,c);
    }
  }
  function viewerArt(count){
    frame(38,24,104,74,a,'#21112c');
    r(43,29,28,11,'#d22255');txt('LIVE',57,32,white);
    txt(count+' XEM',110,32,white);sp(CO,63,50,2);bowl(93,78);
    for(let i=0;i<Math.min(count,6);i++)heart(116+(i%2)*8,83-(E.frame/3+7*i)%37,a);
    if(count===0)r(40,26,100,70,ink);
  }
  function renderArt(code,g){
    const f=E.frame, z=bob(),s=g.s;
    if(code==='boss')g.enemy(60,40+z,1);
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
    if(code==='tape'){router(90,50+z);label('NHÀ BÀ TƯ',90,82,yellow);}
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

  return {
    preview(t){
      E.off(0,0);E.frame=t;
      this.scene('red',.2,t);
      dot(134,46,29,E.mix(story.sky[2],a,.24));dot(134,46,23,a);
      dot(129,39,22,story.sky[1]);
      for(let i=0;i<14;i++){
        let x=i*14,h=15+(i*31)%35;
        r(x,112-h,13,h,'#151c39');for(let j=0;j<4;j++)r(x+3+j%2*6,117-h+Math.floor(j/2)*9,3,4,'#886764');
      }
      if(ep===1){if(t%113<12)bolt(90,0,123,91);rain(1,0,0,180,120);clock(69,26,'21:01');}
      if(ep===2){world(0);sp(DEP,120,44+bob(),3);}
      if(ep===3){cam(70,25+bob());for(let i=0;i<7;i++)heart(104+i*5,71-(t/4+13*i)%61,a);}
      if(ep===4){rain(-1);cam(72,22);label('REC',111,32,red);}
      if(ep===5)picture(33,9,96,52);
      for(let x=0;x<180;x++){const y=49+x/20+9*Math.sin(x/60);px(x,y,ink);px(x,y+4,ink);}
      street(126);
      for(let i=0;i<4;i++){
        const hero=HEROES[[[0],[1,2,0,3],[3,2,0,1],[3,0,1,2],[0,1,2,3],[3,2,0,1]][ep][i]].spr;
        const X=[18,54,97,148][i],k=i===2?4:i===1?3:2;
        sp(hero,X-Math.floor(hero.w*k/2),132-hero.h*k+(i===2?bob():0),k,i===3);
      }
      if(ep===1)router(138,117);
    },
    drawCut(){
      const s=this.s,f=E.frame,[who,speech,code]=s.lines[s.li],h=WHO[who];
      this.scene(code==='dawn'||code==='shifts'||code==='stairs'?'dawn':'red',.32,f);
      street(277);
      if(ep===1&&s.step<8)rain(1);
      const cast=code==='meal'||code==='record'?[0,1]:s.step===0?[[0],[0,3],[0],[0,1],[0,2,3],[0,1]][ep]:[0,1,2,3];
      cast.forEach((id,i)=>{
        const hero=HEROES[id],x=90+(i-(cast.length-1)/2)*42;
        const down=id===3&&['rewind','sleep','dawn'].includes(code);
        if(down){fallen(x,280);if(code!=='rewind')txt('Z Z',x,235+bob(),white);}
        else sp(hero.spr,x-hero.spr.w,241+(hero.spr===h.spr?bob():0),2);
      });
      renderArt(code,this);
      if(code==='black')E.cls('#020309');
      E.off(0,0);
      txt(s.step===9?'SAU DANH ĐỀ':s.step===-1?'TRONG KÝ ỨC':story.title,90,6,a,1,ink);
      frame(5,111,170,103,h.col);
      r(6,112,168,19,'#181e37');
      const active=h.spr, tx=active?43:13;
      if(active){const k=active.w>20?1:2;sp(active,25-Math.round(active.w*k/2),164-active.h*k/2,k);}
      E.type(h.name||'HẺM 7',12,119,h.col);
      E.text((s.li+1)+'/'+s.lines.length,149,118,white);
      let n=s.lt;
      E.lines(speech,165-tx).forEach((row,i)=>{E.type(row.slice(0,Math.max(0,n)),tx,143+i*14,white);n-=row.length+1;});
      if(s.lt>=speech.length)txt('TIẾP  >',144+(f>>5)%2,202,a);
      r(0,295,180,25,ink);txt('CHẠM HOẶC SPACE ĐỂ TIẾP',90,305,white);
    },
    enemy(x,y,hp){
      sp(VUA,x,y,2);
      if(ep===1&&hp<.5){router(x+30,y+10);r(x+36,y+6,9,3,yellow);}
      if(ep===2){r(x+8,y+12,44,20,'#291942');txt('404',x+30,y+17,a,2);}
      if(ep===3){wheel(x+30,y+22);heart(x+50,y+2,red);if(this.s.bonus)bowl(x+30,y+22);}
      if(ep===4){r(x+11,y+30,38,11,white);txt('NỢ 300K',x+30,y+33,red);}
      if(ep===5){for(let j=0;j<5;j++)r(x+7+j*10,y+6,5,3,yellow);txt('00:08',x+30,y+33,white);}
    },
    reveal(){
      const s=this.s,x=s.boss.x+30,y=46;
      if(ep===3){const p=Math.min(1,(s.t-s.done)/55);frame(20,20,140,6,red);r(21,21,p*138,4,red);this.enemy(x-30,39+Math.sin(p*12)*8,1);label('XEM LẠI!',90,105,red);}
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
        if(ep===4)s.distort=Math.max(0,48-(s.t+48)%360);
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
        if(s.warning>0){
          const j=s.lastNote/5;
          const msg=[null,['','ĐỢT SAU Ở DẤU V','LẦN 98...','ĐỪNG RA CHÒI!'],['','HAI HẺM','HAI BÀ TƯ','MỘT ĐỊA CHỈ'],['','BÀ ƠI NỮA ĐI!','THẢ TIM!','ĐÃ BÁN 0 PHẦN'],['','MƯA BAY LÊN?','CUỘN BĂNG CŨ','XÔI TỰ NHẢY?'],['','LỒNG BÀN XANH','NỒI CÁ KHO','QUẠT GÃY CÁNH']][ep][j];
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
      if(st===3&&ep===1&&s.t<225&&s.swapT===0)txt('THỬ ĐỔI SANG ÔNG CHÍN',63,294,yellow,1,ink);
      if(s.leak>0&&st!==4)txt('LỌT '+Math.min(3,s.leak)+'/3',149,288,yellow,1,ink);
    },
    decor(st){
      const s=this.s, f=E.frame;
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
          E.spr(this.hero().spr,s.x-6,35,true,undefined,true);
          if(s.ult)for(let i=0;i<4;i++){
            const X=22+i*45;E.spr(HEROES[i].spr,X-6,34,true,undefined,true);
            line(X,51,x,64,HEROES[i].col);
          }
        }
      }
      if(ep===3)for(let i=0;i<10;i++)heart(i*29%176,260-(f/2+i*31)%236,'#932456');
      if(ep===4)rain(st===4?1:-1);
      if(ep===5){
        if(st===1&&s.kills>=5)picture(50,60,80,51,Math.floor(s.kills/5));
        if(st===2&&s.tower){picture(45,50,90,59);r(0,176,180,Math.ceil((1-s.tower.hp/92)*3),a);}
        if(st===3){for(let i=0;i<12;i++){r(0,i*23,5,10,ink);r(175,i*23,5,10,ink);}}
      }
    },
    towerArt(T){
      let x=T.x,y=T.y+16;
      if(ep===3||ep===4){cam(x,y);if(this.s.bonus)bowl(x,y+11);}
      if(ep===1){label('21:01',x,y+12,yellow);if(T.hp<55)E.spr(ONG,x-6,y+27);}
      if(ep===2){frame(x-12,y,24,20);txt('7',x,y+5,white,2);}
      if(ep===5)label('00:08',x,y+7,yellow);
    },
    dropArt(b){
      const s=this.s,x=b.x,y=b.y;
      if(ep===2){label('HẺM '+['- - -','7 - -','7 / -','7 / 1'][s.money],90,53,white,2);}
      if(ep===3){
        bowl(x,y+17);for(let j=0;j<Math.floor(s.money/25);j++)E.spr(HEROES[j%4].spr,j*15,265);
      }
      if(ep===4){this.drawBill(x,y,300-s.money,E.frame);router(26,82);if(s.magnet)ring(26,90,10+s.magnet%15,a);}
      if(ep===5){picture(51,42,78,51);txt('00:0'+s.money,89,81,white,1,ink);}
      for(const c of s.coins){
        if(ep===2){frame(c.x-8,c.y-9,17,19,a);txt(['7','/','1'][s.money],c.x,c.y-5,white,2);}
        if(ep===3||ep===4){frame(c.x-8,c.y-5,16,10,'#23374d',c.v===50?'#ffb5cf':'#8dfba7');txt(String(c.v),c.x,c.y-2,ink);}
        if(c.pull&&c.y>90){line(26,90,c.x,c.y,a);ring(c.x,c.y,10,a);}
        if(ep===5){frame(c.x-9,c.y-7,18,14,yellow);r(c.x-5,c.y-4,10,8,'#ffb570');for(let j=-1;j<=1;j++)for(const d of [-8,6])r(c.x+d,c.y+j*4,2,2,white);}
      }
      for(const q of s.stamps){frame(q.x-10,q.y-6,21,12,'#ff897e','#bc1d37');txt(ep===4?'PHẠT':ep===3?'HUỶ':'XOÁ',q.x,q.y-2,white);}
    },
    progress(){
      const n=this.s.money;
      if(ep===1)return;
      r(0,15,180,20,ink);
      const max=[0,0,3,300,300,8][ep];
      frame(18,17,144,6,a);r(19,18,142*n/max,4,a);
      txt(['','','MẢNH BẢNG '+n+'/3','ĐÃ GIAO '+n+'/300  -  XEM '+Math.max(1,300-n),'THU HỒI '+n+'/300K','ĐÃ LƯU '+n+'/8 GIÂY'][ep],90,26,white,1,ink);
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
        if(s.beat>1){frame(25,149,130,8,white);r(26,150,128*(1-s.charge/138),6,s.charge>98?red:yellow);}
      }else if(s.beat>0)txt('CHUẨN BỊ ĐỔI CA',90,83,a,1,ink);
      txt('ĐÃ ĐỠ '+s.beat+'/4 NHỊP SÉT',90,307,white);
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
