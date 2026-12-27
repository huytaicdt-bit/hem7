// Phố đêm và hiệu ứng ánh sáng. Bộ nhớ đệm chỉ chứa các lớp tĩnh của truyện hiện tại.
globalThis.H7City=function(E,story,ep){
  const {rect:r,oval,glow,line:L,px:dot,fine:pt,mix:M,rectb:box}=E;
  const a=story.color,ink='#090d20',gold='#ffbf72', lit='#fff4c3';
  const cache=new Map();
  function moon(x,y,radius,pale){
    const light=pale?'#ffdba4':M(a,'#d7eeff',.52);
    glow(x,y,radius*2.5,radius*2.5,light,.17);
    glow(x,y,radius*1.48,radius*1.48,a,.28);
    for(let i=-radius*2;i<=radius*2;i++){
      const v=i*.5,w=Math.floor(2*Math.sqrt(Math.max(0,radius*radius-v*v)))*.5;
      r(x-w,y+v,w*2+.5,.5,M(lit,light,(v/radius+1)*.5));
    }
    for(const [dx,dy,s] of [[-.4,.12,.18],[.52,.21,.16],[-.07,-.43,.13],[.27,.54,.09],[-.46,-.13,.11]]){
      oval(x+dx*radius,y+dy*radius,radius*s,radius*s*.76,M(a,light,.73));
    }
  }
  function haze(x,y,w,c){
    for(let i=0;i<8;i++){
      const dx=w*((i*17)%11)/15,h=2+(i*7)%6;
      r(x+dx,y-h+1,w*(.15+i%3*.09),h,c);
    }
    r(x-6,y-1,w,1,c);r(x+4,y+1,w*.67,.6,c);
  }
  function skyline(base,rng,sky){
    for(let k=0;k<3;k++){
      const col=M(sky,ink,.40+k*.20);
      for(let x=-2;x<180;){
        const w=rng.int(8,17)+k*3,h=rng.int(23,54)-k*6;
        const top=base-h+k*3;
        r(x,top,w,h+2,col);r(x+1,top-2,w*.62,2,col);
        r(x+w-3,top,3,h,M(col,ink,.25));
        if(rng.chance(.46)){
          r(x+3,top-10,1,9,col);dot(x+3,top-10,'#c66088');L(x+2,top-6,x+5,top-6,col);
        }
        for(let dx=2;dx<w-3;dx+=3.5)for(let yy=top+3;yy<base;yy+=5)
          if(rng.chance(.4))r(x+dx,yy,1.5,2,M(col,rng.chance(.45)?a:gold,rng.range(.15,.46)));
        x+=w+1;
      }
    }
  }
  function road(y){
    r(0,y,180,320-y,'#101629');r(0,y,180,1,'#7181a4');r(0,y+1.5,180,1,'#070e22');
    const rng=E.rng(5181+ep);
    for(let i=0;i<160;i++){
      const x=rng.int(1,179),k=rng.int(3,25);
      r(x,y+k,rng.int(1,8),.5,M('#141a31',x<48?gold:a,rng.range(.07,.42)*(1-k/30)));
    }
    for(let x=-3;x<180;x+=23)r(x,y+15,13,1.5,'#897459');
  }
  function homes(y,front){
    const rng=E.rng(6537+ep),night=front?0:.52;
    const lamp=M(gold,ink,night),high=M(a,ink,.45+night*.65);
    const roofs=[-4,32,68,111,144,184];
    for(let i=0;i<5;i++){
      const x=roofs[i],w=roofs[i+1]-x-1,h=[46,56,41,59,48][i],top=y-h;
      const wall=M(['#35324f','#26385a','#3c2c4e','#313152','#1e4353'][i],ink,night);
      r(x,top,w,h,wall);r(x,top,2,h,ink);r(x+w-4,top,4,h,M(ink,wall,.65));
      // Bồn nước, đường gờ và cửa sổ trên lầu.
      if(i===1||i===3){
        r(x+7,top-6,2,6,ink);r(x+18,top-6,2,6,ink);r(x+5,top-10,16,7,ink);
        for(let j=0;j<5;j++)r(x+6+j*3,top-9,2,5,j<3?M(wall,high,.5):wall);
        r(x+5,top-10,16,1,high);
        L(x+25,top-15,x+25,top,ink);L(x+21,top-13,x+30,top-13,ink);
      }
      r(x-.5,top-1,w+1,2,ink);r(x,top-1,w,1,high);
      r(x+3,top+1,1,h-7,M(ink,wall,.35));
      for(let j=0;j<3;j++){
        const X=x+5+(w-7)*j/3,Y=top+4,open=(j+i*3)%4!==1;
        r(X,Y,7,10,ink);
        if(open){
          r(X+.75,Y+1,5.5,8,M(lamp,'#9d4147',.34));r(X+1,Y+1,4.5,3.5,lamp);
          if(j===1)r(X+2,Y+3,3,6,M(wall,ink,.28));
          glow(X+3,Y+4,7,8,lamp,front ? .23:.05);
        }else r(X+1,Y+1,5,8,M(wall,high,.23));
        r(X+3,Y,1,10,ink);r(X-1,Y+9,9,1.5,M(wall,high,.35));
      }
      if(h>50){
        for(let j=0;j<w-4;j+=4)r(x+3+j,top+13,.75,6,ink);
        r(x+1,top+12,w-2,1,ink);r(x-1,top+18,w+2,2,ink);r(x,top+18,w,.5,high);
        for(let j=0;j<3;j++){r(x+7+j*5,top+13,4,4,M(wall,j===1?gold:a,.22));}
      }
      // Cửa cuốn và mái hiên sọc.
      r(x+4,y-21,w-7,21,ink);
      for(let j=0;j<9;j++)r(x+5,y-19+j*2,w-9,1.5,M(wall,ink,.35+j*.04));
      const stripe=M(i===0?'#e25357':i===4?'#0a97a2':'#94455c',ink,night);
      for(let j=0;j<8;j++){
        const X=x+w*j/8,col=j%2?stripe:M(lamp,wall,.18);
        r(X,y-23,w/8,3,col);r(X,y-20,w/8,2,M(col,ink,.26));r(X+.35,y-18,w/8-.7,1,M(col,ink,.38));
      }
      r(x,y-23,w,.5,high);r(x+1,y-17,w-2,.8,ink);
      if(i===0||i===4){
        const cx=i===0?17:161,c=i===0?'#ff9671':'#64f2d0';
        glow(cx,y-29,22,12,c,front ? .4:.14);
        r(cx-14,y-34,28,10,ink);box(cx-14,y-34,28,10,M(c,ink,night));
        E.textC(i===0?'XÔI':'GIỮ XE',cx,y-31,M(c,ink,night));
      }
      for(let j=0;j<12;j++)r(x+rng.int(0,w-2),top+rng.int(2,h-2),1,.5,M(wall,ink,.5));
    }
    road(y);
  }
  function wires(y,front){
    for(const x of [26,152]){
      r(x,y-86,2.5,86,ink);r(x,y-85,.5,84,'#536485');r(x-6,y-83,14,1.5,ink);
      for(let i=-1;i<=1;i++)r(x+i*5,y-85,1.5,3,ink);
      r(x-2,y-62,6,8,ink);r(x-1,y-61,4,6,'#243256');
    }
    for(let j=0;j<3;j++){
      for(let x=0;x<180;x+=.5){
        const h=y-82+j*3+Math.sin((x-26)/126*Math.PI)*(7+j*2);
        pt(x,h,ink);if(j===0)pt(x,h+.5,ink);
      }
    }
    for(let i=0;i<5;i++){
      const x=31+i*29.5,h=y-76+Math.sin((x-26)/126*Math.PI)*11;
      const c=M(i%2?a:gold,ink,front ? .05:.25);
      L(x,h,x,h+3,ink);glow(x,h+3,6,6,c,front ? .5:.20);
      oval(x,h+3,1.2,1.6,c);pt(x-.5,h+2.5,lit);
    }
  }
  // Cả một khu phố bên kia khe nứt. Vẽ một lần rồi lật từng hàng điểm ảnh.
  const storm=['','#ff715c','#40fbd5','#4bdbff','#ff944d','#69e4eb','#ff639d','#ff7a3d','#5dff9a'][ep];
  function otherSide(){
    const before=E.buf.slice(),rng=E.rng(941+ep);
    E.grad(0,184,[ink,M(ink,storm,.28),M('#46184f',storm,.63),'#211738']);
    for(let i=0;i<73;i++)pt(rng.int(0,179),rng.int(0,132),M(storm,lit,.5));
    const cx=ep%2?32:144;
    glow(cx,94,56,56,storm,.5);
    for(let y=-24;y<=24;y++){
      const w=Math.sqrt(576-y*y);
      if(y<5||y%4!==0)r(cx-w,y+94,w*2,1,M(storm,lit,(24-y)/52));
    }
    skyline(163,rng,storm);
    for(let i=0;i<9;i++){
      const x=i*22-4,y=rng.int(117,155);
      r(x,y,19,176-y,'#171333');r(x-1,y,21,2,M(ink,storm,.49));
      r(x,y+2,2,164-y,M(ink,storm,.24));
      if(i%3===1){L(x+6,y,x+6,y-13,'#221a3e');r(x+4,y-10,7,1,ink);dot(x+6,y-13,lit);}
      for(let j=y+5;j<162;j+=7){
        for(let k=4;k<=14;k+=5)r(x+k,j,3,4,rng.chance(.5)?M(storm,lit,.22):M(ink,storm,.33));
        r(x,j+4,20,1,'#0b0a20');
      }
    }
    const sky=E.buf.slice(0,368*E.W);
    E.buf.set(before);return sky;
  }
  let twin=null;
  const roofY=new Float32Array(181);
  const reflected=[1,.39].map(scale=>Int32Array.from({length:420},(_,y)=>
    Math.max(0,332-Math.floor(y/scale))*E.W));
  function collision(f,mini=false){
    if(!twin)twin=otherSide();
    const s=E.game.s,peak=!mini&&s?.boss?.raged,
          depth=mini?0:Math.min(3,s?.st?.stage||1),
          t=f*(peak?1.5:1),shift=(Math.sin(t/127)*17)|0;
    const high=mini?34:69+depth*10+(peak?13:0);
    const lean=ep%2?1:-1,scale=mini?.38:1;
    // Mép vỡ tiến xuống khi trùm nổi giận. Mặt phố ngược trượt theo chiều riêng.
    const {buf,W}=E,rows=reflected[mini?1:0];
    for(let x=0;x<=180;x++)roofY[x]=high+scale*(lean*(90-x)*.45+Math.sin(t/90)*9+
      Math.sin(x*.09+t*.018)*6+Math.sin(x*.28-t*.023)*3+Math.sin(x*.71+t*.014)*1.7);
    const seam=x=>roofY[x|0];
    for(let j=0;j<180;j++){
      const y=seam(j),n=Math.floor(y*2);
      // Cắt theo cột để hai đô thị có đường chân trời độc lập.
      const xx=((j+shift+180)%180)*2;
      for(let row=mini?18:0;row<n;row++){
        const source=rows[row]+xx;
        const dest=row*W+j*2;
        buf[dest]=twin[source];buf[dest+1]=twin[source+1];
      }
    }
    for(let x=0;x<180;x+=13)glow(x,seam(x),18,mini?6:12,storm,.27);
    for(let x=0;x<180;x++){
      const y=seam(x),h=Math.max(1,Math.abs(y-seam(x+1)));
      r(x,y-1,1,h+1.5,storm);
      r(x,y,1,h,'#fff3e1');
      if((x+Math.floor(t/2))%53<16)pt(x,y+3,storm);
      if(x%37===16){
        const dir=x%2?1:-1;
        L(x,y,x+6,y+9*dir,storm);L(x+6,y+9*dir,x+4,y+10*dir,storm);
        L(x+4,y+10*dir,x+11,y+16*dir,storm);
      }
    }
    for(let j=0;j<24;j++){
      const x=(j*71+t*.07)%180,p=(j*47+t*.36)%43,y=seam(x)+(j%2?1:-1)*p*scale;
      const c=M(j%3?storm:lit,ink,p/52);
      r(x,y,1+j%3,1,c);if(j%4===1)r(x+1,y-1,1,3,c);
    }
  }
  function base(sky){
    const dawn=sky==='dawn',cols=dawn?['#201441','#ac4c70','#f59070','#ffca8a']:story.sky;
    const rng=E.rng(528+ep);
    E.grad(0,260,[cols[0],M(cols[0],cols[1],.7),cols[1],M(cols[2],ink,.15),cols[3]]);
    for(let i=0;i<88;i++){
      const x=rng.int(0,358)*.5,y=rng.int(3,182);
      pt(x,y,M(lit,cols[0],rng.range(.25,.82)));
    }
    moon(ep%2?144:33,118,17,dawn);
    for(let j=0;j<7;j++){
      const x=rng.int(-22,166),y=rng.int(110,169);
      haze(x,y,rng.int(18,57),M(cols[1],cols[2],.14+(y-110)/150));
    }
    glow(82,192,135,46,cols[3],.52);
    skyline(227,rng,cols[2]);homes(280,false);wires(280,false);
  }
  return {
    draw(sky,dark,f){
      if(sky==='black'){E.cls(ink);return;}
      const key=sky==='dawn'?'dawn':'night';
      if(!cache.has(key)){
        E.off(0,0);base(sky);cache.set(key,E.buf.slice());
      }else E.buf.set(cache.get(key));
      E.off(0,0);
      if(sky!=='dawn')collision(f);
      E.off(E.shx||0,E.shy||0);
      for(let i=0;i<17;i++){
        const x=(53*i+17)%180,y=(i*29)%139+20;
        if((f+17*i)%130<10){L(x-1,y,x+1,y,lit);L(x,y-1,x,y+1,lit);}
      }
      for(let i=0;i<8;i++)r((i*47+f*.05)%180,284+(i*7)%14,2+.5*i,.5,'#49546c');
    },
    border(x){return roofY[Math.max(0,Math.min(179,x|0))];},
    street(y){homes(y,true);},
    banner(t){
      E.off(0,0);
      E.grad(0,123,[story.sky[0],story.sky[1],story.sky[2],story.sky[3]]);
      for(let i=0;i<50;i++)pt((i*37+53)%180,12+(i*19)%65,i%9===0?lit:'#a5adc7');
      moon(136,42,20,false);
      for(let i=0;i<4;i++)haze((i*41+t*.065)%224-40,43+i*5,25,M(story.sky[1],story.sky[2],.37));
      skyline(98,E.rng(4433+ep),story.sky[2]);collision(t,true);homes(126,true);wires(126,true);
      glow(89,104,90,37,a,.14);
    }
  };
};
