// Dựng cảnh kiểu trailer: máy quay phóng to, khung thoại có gương mặt, thẻ huy hiệu, chớp sáng.
globalThis.H7Cinema=function(E,ART){
  const {act,KING,PHONE,LOA,SOCKET,CU,DEP,VUA,VUA_DANH,BO,KHIEN,DRONE,TRAU}=ART;
  const {rect:r,rectb:box,line,ring,glow,sprS:sp,textC:txt,center:mid,mix:M}=E;
  const ink='#090716',white='#fff6df',gold='#ffd46e',ember='#ff6a35',ice='#7fe9ff';
  const who={pin:['VUA HẾT PIN',ember],ba:['BÀ TƯ','#d49bff'],co:['CÔ BA','#ff8fb4'],sau:['CHÚ SÁU','#6ee089'],
    chin:['ÔNG CHÍN','#8fb6ff'],cu:['CỤC PHÁT CŨ','#f0e2a2'],nar:['','#d8cde8'],xom:['HÀNG XÓM','#ffe08a']};
  const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),ease=v=>{v=clamp(v);return v*v*(3-2*v);};
  const pop=(t,n=10)=>{const v=clamp(t/n);return 1+Math.sin(v*Math.PI)*.18*(1-v)+(v-1)*.35;};
  const shot=new Uint32Array(E.W*E.H);
  // Phóng khung hình quanh (x, y). Điểm ảnh to ra như cảnh cận trong game cũ.
  function camera(k,x=90,y=160){
    if(k<=1.001)return;
    shot.set(E.buf);
    const w=E.W/k,h=E.H/k,l=clamp(x*2-w/2,0,E.W-w),t=clamp(y*2-h/2,0,E.H-h),col=new Int32Array(E.W);
    for(let i=0;i<E.W;i++)col[i]=Math.min(E.W-1,l+i/k|0);
    for(let j=0;j<E.H;j++){
      const row=Math.min(E.H-1,t+j/k|0)*E.W,d=j*E.W;
      for(let i=0;i<E.W;i++)E.buf[d+i]=shot[row+col[i]];
    }
  }
  function fade(k){if(k<.995)E.darken(Math.max(0,k));}
  function whiteout(a){if(a>0)glow(90,160,400,400,'#ffffff',clamp(a));}
  const base=new Map();
  // Phố hẻm vẽ một lần rồi dùng lại; n là phần đèn còn sáng (1 là sáng hết).
  function street(n=1){
    if(!base.has('street')){
      E.off(0,0);
      E.grad(0,250,['#0c0a26','#2a1550','#7a2f6a','#e0705a','#ffb271']);
      const R=E.rng(77);
      for(let i=0;i<90;i++)E.fine(R.int(0,179),R.int(0,150),M('#fff4d8','#2a1550',R()));
      for(let y=-26;y<=26;y++){const w=Math.sqrt(676-y*y);if(y<4||y%4)r(118-w,150+y,w*2,1,M('#ffe9b0','#ff8f6a',(y+26)/52));}
      for(let k=0;k<3;k++)for(let x=-4;x<184;){
        const w=R.int(9,20),h=R.int(24,62)-k*11,c=M('#5a2a66',ink,.3+k*.24);
        r(x,232-h+k*8,w,h+60,c);r(x+2,230-h+k*8,w*.5,3,c);
        for(let a=2;a<w-3;a+=4)for(let b=4;b<h;b+=6)if(R.chance(.32))r(x+a,232-h+k*8+b,1.5,2.5,M(gold,c,.35));
        x+=w+1;
      }
      const wall=['#3d3560','#2c4168','#47305a','#24506a','#523458'];
      for(let i=0;i<5;i++){
        const x=i*37-3,h=[70,86,62,92,74][i],y=282-h,c=wall[i];
        r(x,y,36,h,c);r(x,y,36,2,M(c,'#ffffff',.3));r(x+32,y,4,h,M(c,ink,.5));r(x,y+h-26,36,3,M(c,ink,.6));
        for(let j=0;j<8;j++)r(x+j*4.5,y+h-24,4.5,4,j%2?['#e25357','#2a9d8f','#e9a23b','#c65b8d','#4b7bd1'][i]:'#f3e6cf');
        r(x+7,y+h-19,21,19,M(c,ink,.55));for(let j=0;j<8;j++)r(x+8,y+h-18+j*2.2,19,1,M(c,ink,.3));
      }
      for(let j=0;j<4;j++)for(let x=0;x<180;x+=.5)E.fine(x,176+j*3+Math.sin(x/180*Math.PI)*(9+j*2),ink);
      r(0,282,180,38,'#1a1730');r(0,282,180,1.5,'#8e86b8');for(let x=4;x<180;x+=26)r(x,300,14,2,'#a5895e');
      base.set('street',E.buf.slice());
    }
    E.buf.set(base.get('street'));
    for(let i=0;i<5;i++){
      const x=i*37-3,h=[70,86,62,92,74][i],y=282-h,on=(i+1)/5<=n+.001;
      for(let f=0;f<Math.floor((h-30)/17);f++)for(let j=0;j<2;j++){
        const X=x+6+j*14,Y=y+7+f*17;
        r(X-1,Y-1,11,12,ink);r(X,Y,9,10,on?gold:'#1c1833');
        if(on){r(X,Y,9,4,'#fff1bd');glow(X+4,Y+5,11,11,gold,.18);}r(X+4,Y,1,10,ink);
      }
    }
    if(n<1)E.darken(.55+.45*n);
  }
  // Phòng ngai của Vua Hết Pin: cột sạc dự phòng, dây chằng chịt.
  function hall(t){
    if(!base.has('hall')){
      E.off(0,0);E.grad(0,320,['#0a0514','#2a0c22','#5b1a2c','#2a0c22','#0a0514']);
      const R=E.rng(303);
      for(let i=0;i<5;i++){
        const x=i*40-8;r(x,0,24,262,'#1a0a1c');r(x+2,0,5,262,'#3d1830');
        for(let y=6;y<250;y+=15){r(x+3,y,18,12,'#2c1330');r(x+3,y,18,2,'#5d2a48');r(x+6,y+5,2,2,R.chance(.3)?ember:'#170a1a');r(x+10,y+5,2,2,'#170a1a');}
      }
      for(let j=0;j<13;j++){const a=R.int(0,180),b=R.int(0,180),d=R.int(24,88);
        for(let x=0;x<=1;x+=.004)r(a+(b-a)*x,Math.sin(x*Math.PI)*d+j*3-8,1.2,1.2,j%3?'#120818':'#4a2140');}
      for(let i=0;i<6;i++){r(36-i*5,232+i*9,108+i*10,9,M('#3a1530',ink,i/9));r(36-i*5,232+i*9,108+i*10,1,'#8c3a4a');}
      r(44,112,92,122,'#150818');r(47,115,86,119,'#331228');
      for(let i=0;i<4;i++)for(const x of [47,121]){sp(SOCKET,x-1,117+i*27,1);}
      r(40,104,100,9,'#c77b25');r(40,104,100,2,gold);
      r(0,286,180,34,'#0d0615');base.set('hall',E.buf.slice());
    }
    E.buf.set(base.get('hall'));
    glow(90,150,95,90,ember,.2+.06*Math.sin(t/15));
    for(let i=0;i<26;i++){const y=300-(t*.5+i*37)%300;r((i*53+Math.sin(t/30+i)*5)%180,y,1+i%2,1+i%2,i%3?ember:gold);}
  }
  function king(t,pose='dung',x=90,y=262,k=2){
    glow(x,y-46*k/2,56*k/2,56*k/2,ember,.24);
    sp(KING[pose],x-23*k,y-42*k+Math.sin(t/22)*1.2,k);
    if(pose==='danh')for(const d of [-1,1])for(let i=0;i<9;i++){
      const a=i*.7+t*.13*d,q=(7+i%3*3)*k/2;r(x+d*36*k/2+Math.cos(a)*q,y-66*k/2+Math.sin(a)*q,1.5,1.5,i%2?gold:ember);
    }
  }
  function rays(t,c,cx=90,cy=150){
    E.cls(ink);
    for(let i=0;i<34;i++){
      const a=i*2.399,q=((t*4+i*53)%190)+22,L=5+q*.1;
      line(cx+Math.cos(a)*q,cy+Math.sin(a)*q,cx+Math.cos(a)*(q+L),cy+Math.sin(a)*(q+L),i%4?M(c,ink,.55):c);
    }
  }
  function star(x,y,s,c=white){r(x-s,y-.75,s*2,1.5,c);r(x-.75,y-s,1.5,s*2,c);glow(x,y,s*1.6,s*1.6,c,.6);}
  function bolt(x,y,X,Y,t,c=ice){
    let u=x,v=y;for(let i=1;i<=8;i++){const a=x+(X-x)*i/8+(i<8?Math.sin(i*77+(t>>2)*3)*9:0),b=y+(Y-y)*i/8;
      for(let d=-1;d<=1;d++)line(u+d*.5,v,a+d*.5,b,d?c:white);u=a;v=b;}
  }
  function speed(t,c='#ffffff'){for(let i=0;i<24;i++){const y=(i*41)%300,x=180-((t*9+i*67)%260),w=18+i%5*9;r(x,y,w,1,M(c,ink,.35+(i%4)*.14));}}
  // Khung thoại: gương mặt, tên, chữ hiện dần theo lời.
  function say(key,text,t,y=22,rate=.75){
    const [name,c]=who[key],n=Math.floor(t*rate),face=key!=='nar'&&key!=='xom',x=face?38:14;
    const rows=E.lines(text,166-x),h=Math.max(face?33:20,16+rows.length*13);
    r(5,y,170,h,c);r(6,y+1,168,h-2,'#0d0a20');r(6,y+1,168,1,M(c,white,.4));
    if(face){
      const top=y+3,y0=Math.max(0,top*2-140)*E.W,keep=E.buf.slice(y0,(top+130)*2*E.W);
      r(8,top,27,27,M(c,ink,.72));
      if(key==='pin')sp(KING.dung,-24.5,top-7,2);
      else if(key==='cu')sp(CU,8.5,top+6,1.5);
      else{const id={ba:1,co:2,sau:3,chin:4}[key],talk=(t>>3)%2&&n<text.length;act.put(id,talk?'danh':'dung',id===3?25.5:21,top+38,2);}
      // Chỉ giữ phần nằm trong ô mặt.
      for(let j=0;j<keep.length;j++){const p=y0+j,X=p%E.W,Y=p/E.W|0;if(X<16||X>=70||Y<top*2||Y>=(top+27)*2)E.buf[p]=keep[j];}
      box(8,y+3,27,27,c);
    }
    if(name)E.type(name,x,y+5,c);
    let left=n;rows.forEach((row,i)=>{E.type(row.slice(0,Math.max(0,left)),x,y+(name?17:7)+i*13,white);left-=row.length+1;});
  }
  function tag(name,sub,t,c,y=258){
    const x=-190+ease(t/9)*190;
    r(x,y,176,43,ink);r(x,y+2,172,39,M(c,ink,.72));r(x,y+2,6,39,c);r(x+172,y+2,3,39,c);
    E.type(name,x+13,y+7,white,2);E.type(sub,x+13,y+30,M(c,white,.45));
  }
  function card(big,small,t,c=gold,y=150){
    const k=E.typeWidth(big,3)<172?3:E.typeWidth(big,2)<174?2:1;
    mid(big,91.5,y+1.5,M(c,ink,.55),k);mid(big,90,y,dy=>dy<3?white:c,k);
    if(small)mid(small,90,y+k*13+4,M(c,white,.35));
  }
  function battery(x,y,w,pct,c){
    const h=w*.46;r(x,y,w,h,ink);r(x+1,y+1,w-2,h-2,c);r(x+3,y+3,w-6,h-6,ink);r(x+w,y+h*.3,w*.07,h*.4,c);
    r(x+5,y+5,Math.max(pct?w*.06:0,(w-10)*pct/100),h-10,c);
  }
  // Chín người đứng hai hàng; n là số người đã vào vị trí.
  const row=[[1,0,24],[2,0,66],[3,0,112],[4,0,158],[1,1,22],[2,1,60],[3,1,118],[4,1,158]];
  function crew(n,t,y=280,pose='oai'){
    for(let i=4;i<8;i++)if(i<n)act.put(row[i][0],pose,row[i][2],y-46-Math.abs(Math.sin(t/11+i))*2,2.5,i>5,1);
    if(n>8){glow(90,y-112,30,26,'#8dffc4',.45);sp(CU,64.5,y-128+Math.sin(t/12)*2,3);for(let i=1;i<4;i++)for(let a=-2.3;a<-.8;a+=.03)E.fine(90+Math.cos(a)*i*8,y-126+Math.sin(a)*i*8,'#8dffc4');}
    for(let i=0;i<4;i++)if(i<n)act.put(row[i][0],pose,row[i][2],y-Math.abs(Math.sin(t/13+i))*1.6,3,i>2,0);
  }
  const emblem={
    ba(){sp(DEP,67.5,123,9);},co(){act.put(2,'dung',90,214,4);},sau(t){for(const q of [30,27,9])ring(90,150,q,ice);for(let i=0;i<8;i++){const a=i*.785+t*.12;line(90,150,90+Math.cos(a)*27,150+Math.sin(a)*27,white);}},
    chin(){r(72,146,30,13,gold);r(72,146,30,3,'#fff6c4');E.circ(102,154,11,gold);E.circ(102,154,5,ink);r(66,148,7,6,'#c77b25');for(let i=0;i<3;i++)ring(108,136,7+i*5,white);},
    twin(){mid('7/1',90,138,white,3);},cu(){sp(CU,64.5,136,3);for(let i=1;i<4;i++)for(let a=-2.3;a<-.8;a+=.02)E.fine(90+Math.cos(a)*i*8,133+Math.sin(a)*i*8,'#8dffc4');}
  };
  function badge(key,t,c){
    rays(t,c);const q=44*pop(t);
    if(key==='co'){const g=E.buf.slice();emblem.co(t);for(let j=0;j<E.H;j++)for(let i=0;i<E.W;i++){const X=i/2-90,Y=j/2-150;if(X*X+Y*Y>1500)E.buf[j*E.W+i]=g[j*E.W+i];}}
    else emblem[key](t);
    for(let i=0;i<5;i++)ring(90,150,q-i*.5,i<3?white:c);glow(90,150,62,62,c,.16);star(90+q*.72,150-q*.72,6);
  }
  // Loa kéo hát hết cỡ, tới lúc cúp thì cả xóm mừng.
  function karaoke(t,off){
    street(off?.3:1);const on=!off,b=on?Math.abs(Math.sin(t/5)):0;
    if(on)for(let i=0;i<11;i++){const x=52+(i*37+t)%122,y=232-(t*1.1+i*29)%150;E.type(i%2?'LÀ':'LA',x,y,['#ff8fb4',gold,ice,'#a7ff9a'][i%4]);}
    glow(45,240,58,52,on?'#ff5a7c':'#30203a',on?.4:.1);sp(LOA,12-b,204-b*2,3.6+b*.06);
    act.put(3,on?'danh':'kham',132,285,2,true);
    if(off&&t%40<34)E.pops.length=0;
  }
  function socketFace(t,x=90,y=170,k=2){glow(x,y,34,34,'#a7ffcf',.35+.1*Math.sin(t/9));sp(SOCKET,x-7*k,y-7*k,k);}
  function logo(t,c=ember){
    rays(t,c,90,140);glow(90,140,95,72,c,.32);for(let i=0;i<4;i++)ring(90,140,72+i*.5,i%2?c:gold);
    r(8,106,164,70,c);r(9,107,162,68,ink);r(9,107,162,1,M(c,white,.5));
    mid('HẺM 7',90,117,dy=>dy<3?white:gold,3);mid('AVENJER',90,152,white,2);
  }
  function eyes(t){hall(t);king(t,'dung',90,262,2);camera(3.4+t*.004,90,196);}

  // Phân đoạn mở màn trong game. Mỗi mục: [số khung, hàm vẽ, tiếng động].
  const opening=[
    [96,t=>{hall(t);king(t,'dung');camera(1+ease(t/96)*.35,90,180);fade(ease(t/30));say('pin','Điện thoại.',t-22);},'big'],
    [82,t=>{street(1);act.put(2,t<36?'danh':'kham',90,284,3);r(104,t<36?176:214,15,25,ink);r(105.5,(t<36?176:214)+2,12,20,t<36?'#8ff0ff':'#21142c');if(t>=36)battery(68,104,42,3,ember);camera(1.35,95,225);},'swap'],
    [116,t=>{karaoke(t,t>58);if(t<58)say('pin','Loa kéo.',t);else say('xom','Trời ơi, may quá!',t-66);},'bip'],
    [104,t=>{street(1-ease(t/70));act.put(3,'kham',90,284,3);camera(1.3,90,228);say('pin','Người chạy xe thâu đêm.',t);},'swap'],
    [150,t=>{eyes(t);say('pin','Đứa nào rồi cũng hết pin.',t);if(t>132)fade(1-(t-132)/16);},'alarm'],
    [96,t=>{rays(t,ember);battery(48,118,82*pop(t),t%30<18?4:0,ember);card('CÒN 1%','',t,gold,176);whiteout((8-t)/8);},'big'],
    [120,t=>{logo(t);r(0,183,180,28,'#090716');r(0,183,180,1,ember);r(0,210,180,1,ember);card('NGÀY HẾT PIN','',t,ember,191);whiteout((10-t)/10);if(t>106)fade(1-(t-106)/14);},'ult']
  ];
  return {camera,fade,whiteout,street,hall,king,rays,star,bolt,speed,say,tag,card,battery,crew,badge,karaoke,socketFace,logo,eyes,ease,clamp,pop,opening,
    length:opening.reduce((n,s)=>n+s[0],0),
    at(t){let i=0;while(i<opening.length-1&&t>=opening[i][0]){t-=opening[i][0];i++;}return [i,t];},
    starts(i){return opening.slice(0,i).reduce((n,s)=>n+s[0],0);},
    play(t){E.off(0,0);const [i,k]=this.at(t);opening[i][1](k);E.off(0,0);return i;}
  };
};
