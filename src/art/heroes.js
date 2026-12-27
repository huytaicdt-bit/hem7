// Khung cử động của biệt đội: thân, tay, chân ghép theo khớp nên một người có nhiều dáng.
// Lưới vẽ rộng 48 × 48 đơn vị, tâm người ở x = 24, bàn chân chạm y = 46.
globalThis.H7Heroes=function(E,{paint,heads}){
  const ink='#150f29',night='#292044',cream='#fff5cb',gold='#ffbd45',sun='#fff498';
  const skin='#ffbe86',skinHi='#ffdb98',skinLo='#c96551';
  const shift=({r,o,l,p},dx,dy)=>({
    r:(x,y,w,h,c)=>r(x+dx,y+dy,w,h,c),o:(x,y,a,b,c)=>o(x+dx,y+dy,a,b,c),
    l:(x,y,X,Y,c,w)=>l(x+dx,y+dy,X+dx,Y+dy,c,w),
    p:(pts,c)=>p(pts.map((v,i)=>v+(i%2?dy:dx)),c)
  });
  // [nền, sáng, tối] của áo, quần, giày. Hàng thứ hai là đội Hẻm 7/1.
  const wear={
    1:[[['#a34ad0','#e48bea','#552584'],['#3a3157','#5d5284',night],['#ff4a5c','#ff9b86','#8f1b3c']],
       [['#1f9e8c','#7be8c4','#125365'],['#3a3157','#5d5284',night],['#ffb13f','#ffe08a','#a65a1e']]],
    2:[[['#e94783','#ff9caa','#8a2d58'],['#3a3157','#5d5284',night],['#7a4a3a','#b9795a','#43242c']],
       [['#3f8fe0','#a2dbff','#214a94'],['#3a3157','#5d5284',night],['#7a4a3a','#b9795a','#43242c']]],
    3:[[['#1f9a59','#7be37f','#125246'],['#3d4569','#6d779f','#232747'],['#4a4560','#8f8aac','#241f3a']],
       [['#e2762a','#ffc469','#8c3a27'],['#3d4569','#6d779f','#232747'],['#4a4560','#8f8aac','#241f3a']]],
    4:[[['#4163b0','#83b9ff','#203577'],['#2b3a6d','#4c62a4','#1a2148'],['#3f3959','#8982a0','#1d1833']],
       [['#8a6a3d','#dcb878','#50372a'],['#4b3a35','#7d6353','#2b1f22'],['#3f3959','#8982a0','#1d1833']]]
  };
  // Mỗi dáng: cổ, hông, [khuỷu, bàn tay] sau/trước, [gối, bàn chân] sau/trước, nét mặt.
  const poses={
    // Màn ăn mừng và các phản ứng. Hai tay để trống cho đạo cụ riêng.
    dap:  {n:[24,30],h:[24,39],ab:[[13,34],[8,38]],af:[[35,34],[40,38]],lb:[[16,41],[12,44]],lf:[[32,41],[36,44]],m:'shout',free:true},
    xoay: {n:[24,26],h:[24,35],ab:[[14,25],[12,17]],af:[[34,25],[36,17]],lb:[[20,38],[17,40]],lf:[[27,38],[31,40]],free:true},
    gio:  {n:[24,28],h:[24,38],ab:[[12,28],[9,20]],af:[[36,28],[39,20]],lb:[[19,41],[17,44]],lf:[[29,41],[31,44]],free:true},
    tuc:  {n:[24,27],h:[24,37],ab:[[13,32],[11,26]],af:[[35,32],[37,26]],lb:[[17,41],[15,44]],lf:[[31,41],[33,44]],m:'angry',free:true},
    che:  {n:[24,30],h:[24,39],ab:[[15,34],[16,39]],af:[[34,32],[25,24]],lb:[[20,41],[18,44]],lf:[[28,41],[30,44]],m:'tired',free:true},
    cui:  {n:[26,31],h:[23,39],ab:[[15,34],[19,34]],af:[[33,34],[25,34]],lb:[[19,41],[17,44]],lf:[[27,41],[30,44]],m:'tired',free:true},
    dung: {n:[24,28],h:[24,38],ab:[[15,32],[15.5,37]],af:[[33,32],[32.5,37]],lb:[[20.5,41],[19.5,44]],lf:[[27.5,41],[28.5,44]]},
    chay1:{n:[26,28],h:[23,37.5],ab:[[17,31],[21,35.5]],af:[[34,32],[37,27]],lb:[[18,40],[12.5,40.5]],lf:[[30,38.5],[33,44]]},
    chay2:{n:[26,26.5],h:[24,36.5],ab:[[18,31.5],[18,36]],af:[[33,31.5],[34,36]],lb:[[22,41],[18,42.5]],lf:[[28,41],[27,45]]},
    chay3:{n:[26,28],h:[23,37.5],ab:[[18,33],[13,30]],af:[[32,32],[31,37]],lb:[[25,41],[23,45]],lf:[[29,40],[35,41]]},
    danh: {n:[25,28],h:[23,38],ab:[[15,31],[11,34]],af:[[33,27],[35,18.5]],lb:[[18.5,41],[15,44]],lf:[[30,41],[32,44]],m:'shout'},
    nem:  {n:[27,28.5],h:[23,38],ab:[[17,33],[14,37]],af:[[37,28],[44,27]],lb:[[18,41],[13,44]],lf:[[31,40],[34,44]],m:'shout'},
    nhay: {n:[25,26],h:[23,35],ab:[[14,26],[10,20]],af:[[34,24],[38,16]],lb:[[17,37],[12,40]],lf:[[30,34],[31,40]],m:'shout'},
    oai:  {n:[24,28],h:[24,38],ab:[[13.5,32],[17,36.5]],af:[[34.5,32],[31,36.5]],lb:[[19,41.5],[16,44]],lf:[[29,41.5],[32,44]],m:'angry'},
    coi:  {n:[27,31],h:[22,38],ab:[[17,34],[14,31]],af:[[33,37],[32,42]],lb:[[18,41],[15,44]],lf:[[28,37],[33,43]],m:'angry',free:true},
    kham: {n:[24,29],h:[24,38],ab:[[15,34],[19,37]],af:[[33,34],[29,37]],lb:[[20.5,41],[19.5,44]],lf:[[27.5,41],[28.5,44]],m:'tired'}
  };
  function limb(t,a,b,c,w,[base,light,shade]){
    const walk=(w,dx,col)=>{
      for(const [p,q] of [[a,b],[b,c]])for(let i=0;i<=8;i++)
        t.o(p[0]+(q[0]-p[0])*i/8+dx,p[1]+(q[1]-p[1])*i/8+dx,w,w,col);
    };
    walk(w+.55,0,ink);walk(w,0,shade);walk(w-.55,-.35,base);
    t.l(a[0]-w*.5,a[1]-w*.3,b[0]-w*.5,b[1]-w*.3,light,.6);
  }
  function fist(t,[x,y],k=1){
    t.o(x,y,3.1*k,2.9*k,ink);t.o(x,y,2.6*k,2.4*k,skinLo);t.o(x-.35,y-.45,2.1*k,1.85*k,skin);
    t.o(x-.7,y-.9,1.2*k,.9*k,skinHi);
    for(let i=-1;i<=1;i++)t.r(x+i*1.25-.2,y+.5,.5,1.1,skinLo);
  }
  function boot(t,[x,y],[base,light,shade]){
    t.o(x+.7,y-.2,4,2.6,ink);t.o(x+.7,y-.4,3.5,2.1,shade);t.o(x+.3,y-.8,2.9,1.5,base);
    t.r(x-1.6,y-1.8,2.4,.7,light);t.r(x-2.6,y+1.1,6.6,.8,ink);
  }
  function torso(t,id,pose,look){
    const [[x,y],[hx,hy]]=[pose.n,pose.h],[base,light,shade]=look;
    const lx=(hx-x)*.5+x;
    t.p([x-7.4,y-1.2,x+7.4,y-1.2,x+7.2,y+3,hx+5.9,hy+1.6,hx-5.9,hy+1.6,x-7.2,y+3],ink);
    t.p([x-6.7,y-.7,x+6.7,y-.7,x+6.4,y+3,hx+5.2,hy+1,hx-5.2,hy+1,x-6.4,y+3],shade);
    t.p([x-6.4,y-.6,x+4.6,y-.6,x+4.4,y+3,hx+2.9,hy+.7,hx-4.9,hy+.7,x-6,y+3],base);
    t.l(x-5.6,y+.2,hx-4.3,hy-.4,light,.9);
    if(id===1){
      for(const [dx,dy] of [[-3.5,4],[3,5.5],[-1,8],[4,1.5]]){
        const X=lx+dx,Y=y+dy;t.r(X-1,Y,2.5,.5,light);t.r(X,Y-1,.5,2.5,light);t.r(X,Y,.5,.5,gold);
      }
      for(let i=0;i<8;i++)t.o(x-3.7+i*1.05,y+.6+Math.sin(i*.45)*1.7,.45,.5,'#fffce0');
    }else if(id===2){
      t.p([lx-3.6,y+3,lx+3.8,y+3,hx+4.4,hy+1,hx-4.4,hy+1],'#fff2bd');
      t.l(lx-3.4,y+3,lx+3.6,y+3,'#79c493',1);t.r(hx-2,hy-3,4,2.2,'#f3cf8c');
      t.l(x,y-.4,lx,y+3,shade,.7);
    }else if(id===4){
      t.r(hx-5.1,hy-1.4,10.2,1.9,ink);t.r(hx-1.3,hy-1.4,2.7,1.9,gold);t.r(hx-.6,hy-.9,1.3,.8,shade);
      t.p([x-1.6,y-.5,x+1.6,y-.5,x+.9,y+5,x,y+6.2,x-.9,y+5],night);
      t.r(lx-4.6,y+3,3,2.7,shade);t.r(lx-4.6,y+3,3,.6,light);t.o(lx+3.4,y+3.7,1.3,1.4,gold);t.r(lx+3,y+3,.8,.8,sun);
      for(const d of [-1,1])t.r(x+d*5-1.2,y-.9,2.4,1,gold);
    }else{
      t.r(x-6,y+4,11,1.5,sun);t.r(x-6,y+4,11,.5,cream);t.l(x+.5,y-.3,hx+.4,hy,shade,.8);
    }
  }
  // Khăn rằn của Bà Tư bay phía sau như áo choàng.
  function scarf(t,[x,y],wave,flip=1){
    const pts=[];
    for(let i=0;i<=6;i++)pts.push([x-3-i*2.5*flip,y+1+i*.75+Math.sin(i*.9+wave)*1.5]);
    const poly=[...pts.map(([a,b])=>[a,b-2.4]),...pts.slice().reverse().map(([a,b],i)=>[a,b+3.2+(6-i)*.35])].flat();
    t.p(poly,'#f5efe2');
    for(let i=0;i<6;i++){
      const [a,b]=pts[i],[c,d]=pts[i+1];
      for(let j=0;j<4;j++)if((i+j)%2)t.p([a,b-2.2+j*1.6,c,d-2.2+j*1.6,c,d-.7+j*1.6,a,b-.7+j*1.6],'#35304f');
    }
    t.l(pts[0][0],pts[0][1]-2.4,pts[6][0],pts[6][1]-2.4,'#a8a1b8',.5);
  }
  const prop={
    1(t,[x,y]){t.o(x+.5,y-5,2.9,4.9,ink);t.o(x+.5,y-5,2.4,4.4,'#fe3442');t.o(x+.1,y-5.8,1.6,2.9,'#ff7a66');
      t.l(x-1.4,y-4.6,x+.5,y-7,cream,.8);t.l(x+.5,y-7,x+2.2,y-4.6,cream,.8);},
    2(t,[x,y]){t.p([x-5.5,y-4,x+5.5,y-4,x+4,y+1,x-4,y+1],'#78302b');t.r(x-5,y-4,10,1.3,'#ffaa47');
      for(let i=-2;i<=2;i++)t.o(x+i*1.9,y-4.6-Math.abs(2-Math.abs(i))*.4,1.8,1.7,i===0?'#ff6f2c':'#fff3c0');},
    4(t,[x,y]){t.l(x,y-1,x+3,y-10,ink,2);t.l(x+.3,y-1,x+3.2,y-9.6,'#a7643a',1.1);t.l(x,y-1.4,x+2.8,y-9.4,'#dc9a5d',.4);}
  };
  function draw(id,name,side){
    const bare=name.endsWith('0'),pose=bare?name.slice(0,-1):name,q=bare?{...poses[pose],free:true}:poses[name],look=wear[id][side];name=pose;
    return paint(24,24,(t,blink)=>{
      const head=shift(t,q.n[0]-(id===3?13:11.5),q.n[1]-(id===3?17.5:id===2?17.6:18.2)+(id===1?.2:0));
      if(id===1)scarf(t,q.n,name.charCodeAt(4)||0,q.n[0]<q.h[0]?-1:1);
      heads[id].back(head);
      limb(t,[q.n[0]-5.8,q.n[1]+1.5],...q.ab,1.95,look[0]);fist(t,q.ab[1],.95);
      limb(t,[q.h[0]-2.6,q.h[1]],...q.lb,2.05,look[1]);boot(t,q.lb[1],look[2]);
      limb(t,[q.h[0]+2.6,q.h[1]],...q.lf,2.15,look[1]);boot(t,q.lf[1],look[2]);
      torso(t,id,q,look[0]);
      if(!q.free&&id===2&&name!=='danh'&&name!=='nem'&&name!=='nhay')prop[2](t,[q.af[1][0]-3,q.af[1][1]]);
      if(name==='xoay'&&id===1){
        heads[id].back(head);
        head.l(7,6,16,6,'#8b4188',1.5);
        scarf(t,q.n,1,-1);
      }else heads[id].front(head,blink,q.m);
      if(id===4){t.l(q.n[0]+1,q.n[1]-2.6,q.n[0]+4.4,q.n[1]-2.4,gold,1.3);t.r(q.n[0]+4,q.n[1]-3.6,2.2,2,sun);}
      if(!q.free&&(id!==2||name==='danh'||name==='nem'||name==='nhay'))prop[id]?.(t,q.af[1]);
      limb(t,[q.n[0]+5.8,q.n[1]+1.7],...q.af,2.05,look[0]);fist(t,q.af[1]);
    },id);
  }
  // Chú Sáu và chiếc xe ôm: bánh quay theo góc, có dáng bốc đầu.
  function bike(name,side){
    const [coat,pants,shoe]=wear[3][side],up=name==='nhay',cheer=name==='danh'||name==='nem'||up,spin={chay1:0,chay2:.52,chay3:1.04}[name]||0;
    const spr=paint(28,24,(t,b)=>{
      const k=shift(t,11,9.5);
      heads[3].back(k);
      limb(t,[21,28],[25,31],[33.5,28.5],1.8,coat);
      for(const x of [12,42]){
        t.o(x,40.8,5.9,5.7,ink);t.o(x,40.8,4.5,4.3,'#7683a3');t.o(x,40.8,3.5,3.3,'#29335b');
        for(let i=0;i<3;i++){const d=spin+i*1.05;t.l(x-Math.cos(d)*3.4,40.8-Math.sin(d)*3.2,x+Math.cos(d)*3.4,40.8+Math.sin(d)*3.2,'#8fa0c8',.5);}
        t.o(x,40.8,1.3,1.3,'#e4eeff');
      }
      t.p([4,31,25,31,29,37,35,36,37,28,42,28,45,36,39,36,35,42,18,42,10,36,3,35],ink);
      t.p([5,31.5,24,31.5,28.5,38,35.5,37,37.5,29,41,29,43.5,35,38,35.4,34,41,18.5,41,11,35.4,4.5,34],'#952540');
      t.p([5,31.5,23,31.5,26.5,36,11,35,5,33.5],'#ff5850');t.l(8,31.6,22,31.6,'#ffc089',.8);
      t.p([36,27,41,27,45,35.5,37,34.5],'#f13b48');t.l(37.5,28,40.6,33.4,cream,.7);
      t.r(4,30.5,4,2,'#ffb139');t.r(9,29,15,2.6,night);t.r(10,29,12,.7,'#9884a0');
      t.o(42.5,27,3.8,3.3,ink);t.o(42.5,27,3.2,2.7,'#ee4445');t.o(44.4,27,2.1,2.2,gold);t.o(45,26.6,1.2,1.2,cream);
      limb(t,[21,31],[31,33],[28,40],2.2,pants);boot(t,[28.5,41.3],shoe);
      torso(t,3,{n:[22,27.2],h:[20,32]},coat);
      heads[3].front(k,b,cheer?'shout':name==='kham'?'tired':undefined);
      if(cheer){limb(t,[27,28],[34,24],[36,16],2,coat);fist(t,[36,15.5]);}
      else{limb(t,[27,28.5],[31,32],[37,28],2,coat);fist(t,[37.5,27.6],.9);}
    },3);
    return up?turn(spr,-.42,24,82):spr;
  }
  function turn(s,angle,ax,ay){
    const spin=src=>{
      if(!src)return null;
      const out=new Uint32Array(src.length),c=Math.cos(angle),d=Math.sin(angle);
      for(let y=0;y<s.height;y++)for(let x=0;x<s.width;x++){
        const u=Math.round(ax+(x-ax)*c+(y-ay)*d),v=Math.round(ay-(x-ax)*d+(y-ay)*c);
        if(u>=0&&v>=0&&u<s.width&&v<s.height)out[y*s.width+x]=src[v*s.width+u];
      }
      return out;
    };
    return {...s,data:spin(s.data),blink:spin(s.blink)};
  }
  const cache=new Map();
  // act(1..4, dáng, 0 = Hẻm 7, 1 = Hẻm 7/1). Thêm số 0 sau tên dáng để bỏ đạo cụ, như 'danh0'.
  const act=(id,name='dung',side=0)=>{
    const key=id+name+side;
    if(!cache.has(key))cache.set(key,id===3&&!name.endsWith('0')&&!poses[name].free?bike(name,side):draw(id,name,side));
    return cache.get(key);
  };
  // Vẽ theo bàn chân: (x, y) là điểm chạm đất, k là độ phóng.
  act.put=(id,name,x,y,k=1,flip=false,side=0,tint,down=false)=>{
    const s=act(id,name,side);
    E.sprS(s,x-s.w*k/2,down?y-k:y-(s.h-1)*k,k,flip,tint,down);
  };
  act.poses=Object.keys(poses);
  // Chỗ đặt đạo cụ trong bàn tay trước, tính từ điểm chạm đất.
  act.hand=(name,k=1,flip=false)=>{const [x,y]=poses[name.replace(/0$/,'')].af[1];return [(x-24)*k/2*(flip?-1:1),(y-46)*k/2];};

  // ---------- Vua Hết Pin và đạo cụ của Ngày Hết Pin ----------
  function king(state){
    return paint(46,42,(t)=>{
      const {r,o,l,p}=t,cast=state==='danh',hurt=state==='dau',cx=46;
      const cable='#241c33',cableHi='#54456e',glow=hurt?'#ffd46e':'#ff5a2c';
      // Áo choàng bện từ dây sạc cũ.
      p([cx-15,27,cx+15,27,cx+27,50,cx+33,81,cx+20,78,cx+12,82,cx,78,cx-12,82,cx-20,78,cx-33,81,cx-27,50],ink);
      p([cx-14,28,cx+14,28,cx+25,50,cx+31,79,cx+19,76,cx+12,80,cx,76,cx-12,80,cx-19,76,cx-31,79,cx-25,50],'#5a1626');
      p([cx-14,28,cx-4,28,cx-9,54,cx-13,78,cx-19,76,cx-31,79,cx-25,50],'#8e2430');
      p([cx+14,28,cx+20,38,cx+25,50,cx+31,79,cx+24,77,cx+19,52],'#38101f');
      for(let i=0;i<7;i++){
        const x=cx-24+i*8;
        for(let y=32;y<78;y+=.5){
          const X=cx+(x-cx)*(.45+(y-28)*.0135)+Math.sin(y*.21+i*2)*1.6;
          o(X,y,1.05,.6,cable);r(X-.6,y,.5,.5,(y*2|0)%7<2?cableHi:'#3a2f50');
        }
        const X=cx+(x-cx)*1.12+Math.sin(16.4+i*2)*1.6;
        r(X-1.6,77,3.2,3.4,'#c9cde0');r(X-1.6,77,1,3.4,'#fff');r(X-1,80.4,.7,1.3,gold);r(X+.4,80.4,.7,1.3,gold);
      }
      // Chân và ủng.
      for(const d of [-1,1]){
        r(cx+d*7-3.6,56,7.2,18,ink);r(cx+d*7-3,56,6,17,'#3a4160');r(cx+d*7-3,56,2,17,'#5e6a92');
        for(let i=0;i<3;i++)r(cx+d*7-3,59+i*5,6,1,'#20253f');
        o(cx+d*8,76,6.6,4.2,ink);o(cx+d*8,75.6,6,3.6,'#5e6a92');o(cx+d*8-1,74.6,4,2,'#8d9ac2');r(cx+d*8-6,78,12,1.6,'#20253f');
      }
      // Thân là viên pin, chỉ còn một vạch đỏ.
      p([cx-13,32,cx+13,32,cx+11,58,cx-11,58],ink);p([cx-12.3,32.6,cx+12.3,32.6,cx+10.4,57.3,cx-10.4,57.3],'#3a4160');
      p([cx-12.3,32.6,cx-4,32.6,cx-5,57.3,cx-10.4,57.3],'#566086');
      r(cx-6.5,36,13,17,ink);r(cx-2.5,34.4,5,2,'#aab4d6');r(cx-5.7,36.8,11.4,15.4,'#170d1e');
      for(let i=0;i<4;i++)r(cx-4.8,38+i*3.6,9.6,2.6,i===3?glow:'#30203a');
      r(cx-4.8,48.8,9.6,.7,'#ffd2a0');r(cx-11,55,22,3.6,ink);r(cx-10.4,55.4,20.8,2.4,'#8a6334');r(cx-2.5,54.6,5,4,gold);r(cx-1.7,55.4,3.4,2.4,'#6d3a1b');
      // Vai là hai ổ cắm, nhìn như hai gương mặt ngơ ngác.
      for(const d of [-1,1]){
        const x=cx+d*16;
        p([x-7,30,x+7,30,x+6,41,x-6,41],ink);r(x-6,30.8,12,9.4,'#d9d2c4');r(x-6,30.8,12,1.6,'#fffaf0');r(x+4.4,32,1.6,8.2,'#9c93a0');
        r(x-3,33.6,1.6,2.6,ink);r(x+1.4,33.6,1.6,2.6,ink);o(x,38.2,1.2,1,ink);
      }
      // Tay: móng là chấu phích cắm.
      for(const d of [-1,1]){
        const a=[cx+d*19,40],b=cast?[cx+d*31,38]:hurt?[cx+d*30,46]:[cx+d*24,51],c=cast?[cx+d*36,24]:hurt?[cx+d*37,40]:[cx+d*25,61];
        limb(t,a,b,c,3.4,['#46506f','#8d9ac2','#262c48']);
        o(c[0],c[1],4.9,4.6,ink);o(c[0],c[1],4.3,4,'#6a76a0');o(c[0]-.8,c[1]-.9,2.8,2.4,'#a9b6dc');
        const f=cast?-1:1;
        for(let i=-1;i<=1;i++){r(c[0]+i*2.6-.8,c[1]+(f>0?3:-8),1.7,5,ink);r(c[0]+i*2.6-.4,c[1]+(f>0?3:-7.5),1,4.4,gold);}
      }
      // Mũ trùm và gương mặt là màn hình điện thoại nứt.
      p([cx,1,cx+15,7,cx+18,22,cx+15,34,cx-15,34,cx-18,22,cx-15,7],ink);
      p([cx,2,cx+14,7.6,cx+17,22,cx+14,33,cx-14,33,cx-17,22,cx-14,7.6],'#8e2430');
      p([cx,2,cx-14,7.6,cx-17,22,cx-14,33,cx-10,33,cx-11,10],'#c93b3c');p([cx+9,6,cx+14,7.6,cx+17,22,cx+14,33,cx+11,33],'#5a1626');
      r(cx-11,7,22,27,ink);r(cx-10,7.8,20,25.4,'#8d9ac2');r(cx-9.4,8.4,19,24.4,'#3a4160');
      r(cx-8.6,10,17.2,20.6,'#12060f');r(cx-2,8.9,4,.6,ink);o(cx,31.7,.8,.6,ink);
      for(let i=0;i<10;i++)r(cx-8.6,10+i*2.1,17.2,.5,'#250d1b');
      for(const d of [-1,1]){
        const x=cx+d*4.4;
        if(hurt){l(x-2,14,x+2,18,'#ffd46e',.9);l(x+2,14,x-2,18,'#ffd46e',.9);}
        else{p([x-d*3.4,16.6,x+d*3.6,13,x+d*3.6,17,x-d*.6,18.8],'#ff3b2f');p([x-d*2,16.8,x+d*3,14.4,x+d*2.8,16.4,x-d*.4,17.8],'#ffb36b');r(x-.5,15.6,1.4,1.2,'#fff6da');}
      }
      // Miệng là biểu tượng pin 1%.
      r(cx-5.6,21.6,11.2,6,'#ff5a2c');r(cx-4.8,22.4,9.6,4.4,'#12060f');r(cx+5.6,23.4,1.2,2.4,'#ff5a2c');
      if(hurt)l(cx-4,25.8,cx+3.6,23.4,'#ffd46e',.8);else{r(cx-4.2,23,1.5,3.2,'#ff3b2f');for(let i=0;i<4;i++)r(cx-1.6+i*1.6,23+(i%2),.8,2.2,'#5a1626');}
      l(cx+8.4,10.4,cx+3,15,'#e9efff',.4);l(cx+3,15,cx+5.4,19.4,'#e9efff',.4);l(cx+3,15,cx-1.4,12,'#e9efff',.4);l(cx+5.4,19.4,cx+8.4,21,'#e9efff',.4);
      // Vương miện ba củ sạc.
      for(const [dx,h] of [[-9,0],[0,-1.4],[9,0]]){r(cx+dx-2.6,3+h,5.2,5.4,ink);r(cx+dx-2,3.6+h,4,4.2,gold);r(cx+dx-2,3.6+h,1.2,4.2,sun);
        r(cx+dx-1.5,.6+h,.9,3,'#e4eeff');r(cx+dx+.6,.6+h,.9,3,'#aab4d6');}
      r(cx-12,8,24,1.6,'#c77b25');r(cx-12,8,24,.6,sun);
    });
  }
  // Máy cũ của Chú Sáu: kieu 'met' | 'ngu' | 'day'
  const phone=kieu=>paint(13,19,({r,o,l,p})=>{
    const full=kieu==='day';
    r(3,1.6,20,34,ink);r(2,3,22,31,ink);r(3,2.6,20,32,'#7a86ab');r(3,2.6,3,32,'#b6c2e4');r(4.4,4,17.4,29,'#2c3454');
    r(5.4,6.6,15.4,22.6,full?'#0e3a40':'#1c1226');r(11,5,4.4,.7,ink);o(13,31.2,1.3,1.1,'#7a86ab');
    const c=full?'#7dffb0':'#ff9b6b';
    if(kieu==='met'){for(const d of [-1,1]){r(13+d*3.7-1.4,14,2.8,.9,c);r(13+d*3.7-.7,14.9,1.5,1.6,c);}l(10.8,20.6,12.4,19.6,c,.8);l(13.4,19.6,15.2,20.6,c,.8);o(18.4,18.6,.7,1.1,'#7fd0ff');}
    else if(kieu==='ngu'){for(const d of [-1,1]){l(13+d*3.7-1.4,14.8,13+d*3.7,15.8,c,.8);l(13+d*3.7,15.8,13+d*3.7+1.4,14.8,c,.8);}o(13,19.8,1.1,.9,c);}
    else{for(const d of [-1,1]){l(13+d*3.7-1.4,15.4,13+d*3.7,14,c,.9);l(13+d*3.7,14,13+d*3.7+1.4,15.4,c,.9);}p([10,18.4,16,18.4,15,20.8,11,20.8],c);}
    r(8.4,23.4,9.2,4,c);r(9,24,8,2.8,'#12060f');r(17.6,24.6,.8,1.6,c);r(9.4,24.4,full?7.2:1,2,full?c:'#ff3b2f');
    l(20.8,7,17.6,9.6,'#dfe8ff',.4);l(17.6,9.6,20.6,11.8,'#dfe8ff',.4);l(17.6,9.6,14.6,7,'#dfe8ff',.4);
  });
  // Loa kéo hát karaoke cuối tuần.
  const speaker=paint(15,22,({r,o,l,p})=>{
    r(8,0,14,1.8,'#8d9ac2');r(8,0,1.8,6,'#8d9ac2');r(20.2,0,1.8,6,'#5e6a92');
    r(3,5,24,35,ink);r(4,6,22,33,'#2a2540');r(4,6,3,33,'#4a4268');
    o(15,14,5.6,5.4,ink);o(15,14,4.6,4.4,'#5c5479');o(15,14,2,1.9,'#ffb13f');
    o(15,28.4,8.4,8.2,ink);o(15,28.4,7.4,7.2,'#4a4268');o(15,28.4,5,4.8,'#241e38');o(15,28.4,2.4,2.3,'#ff5a7c');o(14.2,27.6,.9,.9,cream);
    for(let i=0;i<6;i++)r(5.4+i*3.4,7.2,2,1.4,['#ff5a7c','#ffb13f','#7dffb0','#62d8ff','#cf8bff','#ffb13f'][i]);
    o(8,41,2.4,2.2,ink);o(22,41,2.4,2.2,ink);
  });
  // Ổ cắm duy nhất còn điện.
  const socket=paint(14,14,({r,o})=>{
    r(2,2,24,24,ink);r(3,3,22,22,'#d9d2c4');r(3,3,22,2,'#fffaf0');r(22.6,5,2.4,20,'#9c93a0');r(5,6,17,17,'#f2ece0');
    r(9,9.6,2,4.6,ink);r(16,9.6,2,4.6,ink);o(13.5,18.4,1.8,1.6,ink);o(21,21,1,1,'#64ffa6');
  });
  const KING={dung:king('dung'),danh:king('danh'),dau:king('dau')};
  const crop=(s,x,y,w,h)=>{
    const data=new Uint32Array(w*h);
    for(let j=0;j<h;j++)data.set(s.data.subarray((y+j)*s.width+x,(y+j)*s.width+x+w),j*w);
    return {w:w/4,h:h/4,width:w,height:h,id:0,data,blink:null};
  };
  return {act,KING,KING_MAT:crop(KING.dung,56,0,72,72),PHONE:{met:phone('met'),ngu:phone('ngu'),day:phone('day')},LOA:speaker,SOCKET:socket};
};
