// Khách ghé hẻm trong truyện "Nếu Như": Tiến Sĩ Đùm, búa sấm, găng rửa chén, viên chè và Anh Nhện Mùng.
// Nhân vật nhại tự vẽ: áo choàng lá chuối, mặt nạ nắp nồi, đồ mùng. Không lấy hình của phim nào.
globalThis.H7Khach=function(E,{paint}){
  const ink='#150f29',cream='#fff5cb',gold='#ffbd45',sun='#fff498';
  const steel='#aab4c8',steelHi='#eef4ff',steelLo='#5f6a86',steelDk='#343c56';
  const leaf='#2f8f4a',leafHi='#7fd668',leafLo='#175a38',leafDk='#0d3a2a',string='#e9d28a';

  // Tiến Sĩ Đùm, lưới 92 × 84, tâm x = 46, chân chạm y = 80.
  function dum(state){
    return paint(46,42,({r,o,l,p})=>{
      const cx=46,hurt=state==='dau',stop=state==='danh',scared=state==='so';
      // Áo choàng: ba lớp lá chuối, gân lá và mép rách.
      p([cx-17,26,cx+17,26,cx+30,52,cx+34,80,cx+24,76,cx+17,82,cx+8,77,cx,82,cx-8,77,cx-17,82,cx-24,76,cx-34,80,cx-30,52],ink);
      p([cx-16,27,cx+16,27,cx+28,52,cx+32,78,cx+24,74,cx+17,80,cx+8,75,cx,80,cx-8,75,cx-17,80,cx-24,74,cx-32,78,cx-28,52],leafLo);
      p([cx-16,27,cx-5,27,cx-12,54,cx-17,79,cx-24,74,cx-32,78,cx-28,52],leaf);
      p([cx+16,27,cx+21,36,cx+28,52,cx+32,78,cx+25,75,cx+20,52],leafDk);
      for(let i=0;i<5;i++){l(cx-14-i*2.6,34+i*8,cx-22-i*2,37+i*8.4,leafHi,.7);l(cx+15+i*2.4,36+i*8,cx+21+i*2,40+i*8,leaf,.7);}
      l(cx-12,28,cx-25,75,leafHi,1);l(cx+12,28,cx+25,75,leaf,.8);
      // Áo giáp ghép từ mâm inox.
      p([cx-13,31,cx+13,31,cx+11,60,cx-11,60],ink);p([cx-12.2,31.8,cx+12.2,31.8,cx+10.2,59,cx-10.2,59],steelLo);
      p([cx-12.2,31.8,cx-1,31.8,cx-2,59,cx-10.2,59],steel);l(cx-10.6,33,cx-9.4,57,steelHi,1.3);
      for(let i=0;i<4;i++){r(cx-10.5,38+i*5,21,1,steelDk);r(cx-10.5,39+i*5,9,.6,steelHi);}
      // Dây lạt cột bánh thay cho thắt lưng.
      r(cx-11.5,54,23,4.4,ink);r(cx-11,54.6,22,3.2,string);r(cx-11,54.6,22,1,cream);o(cx,56.2,3.4,2.9,ink);o(cx,56.2,2.7,2.2,gold);
      l(cx-2,58,cx-7,66,string,1.2);l(cx+2,58,cx+6,67,string,1.2);
      for(const d of [-1,1]){
        r(cx+d*6.5-3.6,60,7.2,15,ink);r(cx+d*6.5-3,60,6,14,steelLo);r(cx+d*6.5-3,60,2.2,14,steel);r(cx+d*6.5-3.4,66,6.8,2.4,steelDk);r(cx+d*6.5-3.4,66,6.8,.7,steelHi);
        o(cx+d*7.6,76.6,6.4,3.8,ink);o(cx+d*7.6,76.2,5.7,3.1,steel);o(cx+d*7.6-1.2,75.4,3.4,1.5,steelHi);r(cx+d*7.6-6,78.6,12,1.4,steelDk);
      }
      // Vai áo là hai cái tô inox úp.
      for(const d of [-1,1]){o(cx+d*15,33,7,6,ink);o(cx+d*15,32.6,6.2,5.2,steelLo);o(cx+d*15-1,31.6,4.6,3.6,steel);o(cx+d*15-2,30.4,2,1.2,steelHi);}
      // Tay: khuỷu và bàn tay theo dáng.
      const arm=(a,b,c)=>{
        for(const [w,col,s] of [[3.9,ink,0],[3.2,steelLo,0],[2.1,steel,-.7]])for(const [m,n] of [[a,b],[b,c]])for(let i=0;i<=10;i++)o(m[0]+(n[0]-m[0])*i/10+s,m[1]+(n[1]-m[1])*i/10+s,w,w,col);
        o(b[0],b[1],2.2,2.2,steelHi);
      };
      const hand=(x,y)=>{o(x,y,4.6,4.4,ink);o(x,y,3.9,3.7,steelLo);o(x-.7,y-.8,2.7,2.4,steelHi);};
      if(stop){
        arm([cx-17,36],[cx-24,48],[cx-17,55]);hand(cx-17,55);
        // Hai ngón tay huyền thoại.
        arm([cx+17,35],[cx+29,37],[cx+33,24]);
        for(const dx of [-2.4,1.6]){r(cx+33+dx-1.3,9,3.4,15,ink);r(cx+33+dx-.7,9.6,2.2,14,steel);r(cx+33+dx-.7,9.6,.9,14,steelHi);r(cx+33+dx-.7,15,2.2,.8,steelDk);}
        hand(cx+33,24.6);r(cx+30,25.4,5,1,steelDk);
      }else if(scared){
        for(const d of [-1,1]){arm([cx+d*17,36],[cx+d*26,34],[cx+d*21,22]);hand(cx+d*21,21);}
      }else if(hurt){
        for(const d of [-1,1]){arm([cx+d*17,36],[cx+d*29,40],[cx+d*37,32]);hand(cx+d*37,32);for(let i=-1;i<=1;i++)l(cx+d*37+i*2.4,31,cx+d*39+i*3.4,25,steelHi,1.4);}
      }else{
        arm([cx-17,36],[cx-25,46],[cx-9,49]);arm([cx+17,36],[cx+25,46],[cx+9,49]);hand(cx-8,49);hand(cx+8,49);
      }
      // Mũ trùm lá chuối, cuống lá chĩa lên.
      p([cx-2,2,cx+2,2,cx+17,10,cx+20,26,cx+15,35,cx-15,35,cx-20,26,cx-17,10],ink);
      p([cx-1.6,3,cx+1.6,3,cx+16,10.6,cx+19,26,cx+14,34,cx-14,34,cx-19,26,cx-16,10.6],leafLo);
      p([cx-1.6,3,cx-16,10.6,cx-19,26,cx-14,34,cx-10,34,cx-12,12],leafHi);p([cx-1,3,cx-12,11,cx-14,26,cx-9,34,cx-4,34,cx-4,8],leaf);
      p([cx+10,8,cx+16,10.6,cx+19,26,cx+14,34,cx+11,34],leafDk);l(cx,2,cx+3,-3,ink,2.6);l(cx+.4,2,cx+3,-2,leafHi,1.2);
      // Mặt nạ: nắp nồi, núm nắp nằm giữa trán.
      o(cx,21.4,12.4,12.8,ink);o(cx,21.2,11.6,12,steelLo);o(cx-.8,20.4,10.4,10.8,steel);
      for(let a=0;a<6.28;a+=.03)r(cx-.4+Math.cos(a)*9.4,20.8+Math.sin(a)*9.8,.8,.8,a>2.4&&a<4.8?steelHi:steelDk);
      l(cx-7.5,13.5,cx-3.5,11,steelHi,1.5);o(cx,11,3.1,2.4,ink);o(cx,10.6,2.4,1.7,'#2a2f45');o(cx-.7,10.1,1,.6,steelHi);
      for(const d of [-1,1]){
        const x=cx+d*4.7;
        if(hurt){l(x-2.4,16.4,x+2.4,20.8,ink,1.2);l(x+2.4,16.4,x-2.4,20.8,ink,1.2);}
        else if(scared){o(x,18.4,3.7,4,ink);o(x,18.4,3,3.3,'#fff');o(x,19,1,1.2,ink);}
        else{p([x-d*3.6,19.2,x+d*3.6,15.4,x+d*3.8,19.4,x-d*1,21.4],ink);p([x-d*2,19.2,x+d*2.7,16.8,x+d*2.7,18.8,x-d*.6,20.2],'#ffe27a');r(x-.6,18,1.4,1.4,'#fff');}
      }
      l(cx,17.6,cx,23,steelDk,1);
      if(scared||hurt){o(cx,27.4,3,2.5,ink);o(cx,27.6,2.2,1.6,'#7a2140');}
      else{r(cx-5.4,25.6,10.8,4,ink);for(let i=0;i<5;i++)r(cx-4.8+i*2.1,26.2,1.3,2.8,'#1d2338');r(cx-5.4,25.6,10.8,.6,steelHi);}
      for(const [x,y] of [[-9.4,16],[9.2,16],[-8.8,26.6],[8.6,26.6]])o(cx+x,y,.9,.9,steelDk);
      if(hurt)for(let i=0;i<5;i++){const a=3.5+i*.57;l(cx+Math.cos(a)*18,20+Math.sin(a)*17,cx+Math.cos(a)*22,20+Math.sin(a)*21,sun,1.2);}
    });
  }
  // Búa sấm: đầu búa thợ hồ, cán quấn băng keo điện. Vẽ đứng, đầu búa ở trên.
  const BUA=paint(16,21,({r,o,l})=>{
    r(13.4,14,5.6,25,ink);r(14.2,14,4,24,'#7b4a32');r(14.2,14,1.4,24,'#c98a52');
    for(let i=0;i<4;i++){r(13.8,22+i*4,4.8,2.2,'#23283f');r(13.8,22+i*4,4.8,.6,'#59648c');}
    o(16.2,39,2.6,2.2,ink);o(16.2,39,1.6,1.3,gold);
    r(2,2,28.4,14.4,ink);r(3,3,26.4,12.4,steelLo);r(3,3,26.4,5,steel);r(3,3,26.4,1.4,steelHi);
    r(3,3,3.4,12.4,steelHi);r(26,3,3.4,12.4,steelDk);r(6.4,3,1,12.4,steelDk);r(25,3,1,12.4,steelDk);
    l(17.6,4.4,14,9.4,gold,1.5);l(14,9.2,18.4,9.2,gold,1.4);l(18.2,9.4,14.6,14,gold,1.5);l(17.4,4.6,14.4,8.8,sun,.6);
  });
  // Găng rửa chén màu vàng, sáu ổ đựng viên chè.
  const CHE=['#ff5a5a','#ff9d3d','#ffe15a','#63e08a','#5cc8ff','#c58bff'];
  const gang=n=>paint(20,23,({r,o,l,p})=>{
    const y='#ffc933',hi='#fff08a',lo='#d98a1e';
    for(const [x,top,w] of [[8,8,6],[14.4,4,6],[21,4.6,6],[27.4,9,5.4]]){o(x+w/2,top+2,w/2+.8,3.2,ink);r(x-.8,top+1.6,w+1.6,18,ink);o(x+w/2,top+2.2,w/2,2.4,y);r(x,top+2,w,17,y);r(x+.6,top+2,1.4,13,hi);}
    p([1.6,17,6,14.4,12,24,9,31],ink);p([2.8,17.6,5.6,15.8,11,24.6,9.4,29],y);l(4,17.6,9,25,hi,1);
    r(7,17,26.8,20,ink);r(8,18,24.8,18,y);r(8,18,3,18,hi);r(29.6,18,3.2,18,lo);
    r(5.6,35,29,9.6,ink);r(6.6,36,27,7.4,hi);r(6.6,39.4,27,4,lo);for(let i=0;i<7;i++)r(8+i*3.8,36,1,7.4,y);
    const at=[[11,16.4],[17.4,14.6],[24,14.8],[30,17.4],[14.4,27],[24.4,27]];
    at.forEach(([x,Y],i)=>{const k=i===4?4.3:i===5?4.3:2.7;o(x,Y,k,k,ink);if(i<n){o(x,Y,k-.8,k-.8,CHE[i]);o(x-k*.3,Y-k*.35,k*.28,k*.24,'#fff');}else o(x,Y,k-1,k-1,lo);});
  });
  // Viên chè trôi nước, mỗi viên một màu.
  const VIEN=CHE.map(c=>paint(8,8,({o})=>{o(8,8,6.6,6.4,ink);o(8,8,5.8,5.6,c);o(7,7,4.2,4,E.mix(c,'#ffffff',.35));o(5.8,5.6,1.7,1.4,'#fff');o(10.6,11,1.4,1,E.mix(c,ink,.4));}));
  // Chồng chén dơ. n là số cái.
  const chen=n=>paint(18,4+n*3,({r,o})=>{
    const H=(4+n*3)*2;
    for(let i=0;i<n;i++){
      const y=H-6-i*6,x=18+[0,1.6,-1.4,.8,-1.8,1.2][i%6],c=['#f4efe2','#d9ecff','#ffe1ea'][i%3];
      o(x,y+2,11,3.6,ink);o(x,y+1.6,10,2.8,E.mix(c,'#6d6a90',.35));o(x,y-.2,13,3,ink);o(x,y-.4,12.2,2.3,c);o(x,y-.4,8,1.2,'#a9713f');
      r(x-7,y+1.2,3,.8,'#5f8dd8');r(x+3,y+1.2,3,.8,'#5f8dd8');
    }
  });
  // Anh Nhện Mùng: đồ may từ mùng ngủ hồng viền ren, mắt là hai cái nắp chai.
  function nhen(state){
    const poses={
      du:   {n:[24,24],h:[27,34],ab:[[17,18],[21,8]],af:[[30,17],[25,7]],lb:[[20,38],[14,43]],lf:[[33,38],[38,42]]},
      treo: {n:[24,30],h:[24,21],ab:[[15,35],[12,41]],af:[[33,35],[36,41]],lb:[[17,16],[22,9]],lf:[[31,16],[26,9]],down:true},
      dung: {n:[24,28],h:[24,38],ab:[[15,33],[19,37]],af:[[33,33],[29,37]],lb:[[20,41],[19,44]],lf:[[28,41],[29,44]]},
      ngoi: {n:[24,28],h:[21,37],ab:[[29,33],[35,32]],af:[[31,34],[37,33]],lb:[[29,37],[31,43]],lf:[[31,38],[33,44]]},
      met:  {n:[25,31],h:[22,39],ab:[[17,37],[14,42]],af:[[33,37],[34,43]],lb:[[27,38],[30,44]],lf:[[31,39],[36,44]]}
    };
    const q=poses[state],red='#ff86b8',redHi='#ffc4dc',redLo='#b8407f',blue='#2fae9c',blueHi='#9bf0cf',blueLo='#176060';
    return paint(24,24,(t,b)=>{
      const {r,o,l,p}=t;
      const limb=(a,m,c,w,[base,hi,lo])=>{for(const [k,col,s] of [[w+.6,ink,0],[w,lo,0],[w-.6,base,-.35]])for(const [u,v] of [[a,m],[m,c]])for(let i=0;i<=8;i++)o(u[0]+(v[0]-u[0])*i/8+s,u[1]+(v[1]-u[1])*i/8+s,k,k,col);l(a[0]-w*.4,a[1],m[0]-w*.4,m[1],hi,.5);};
      const R=[red,redHi,redLo],B=[blue,blueHi,blueLo],s=q.down?-1:1;
      const glove=([x,y])=>{o(x,y,2.9,2.7,ink);o(x,y,2.2,2,red);o(x-.5,y-.6,1,.8,redHi);};
      limb([q.n[0]-5,q.n[1]+1.4*s],...q.ab,1.8,B);glove(q.ab[1]);
      limb([q.h[0]-2.4,q.h[1]],...q.lb,2,B);limb([q.h[0]+2.4,q.h[1]],...q.lf,2,B);
      for(const [x,y] of [q.lb[1],q.lf[1]]){o(x+.6,y,3.4,2.3,ink);o(x+.6,y-.2,2.7,1.6,red);}
      const [x,y]=q.n,[hx,hy]=q.h;
      p([x-6.6,y,x+6.6,y,hx+5,hy+1*s,hx-5,hy+1*s],ink);p([x-5.8,y,x+5.8,y,hx+4.2,hy,hx-4.2,hy],red);p([x-5.8,y,x-2,y,hx-2,hy,hx-4.2,hy],redHi);
      for(let i=1;i<4;i++)l(x-5+i*.4,y+(hy-y)*i/4,x+5-i*.4,y+(hy-y)*i/4,redLo,.5);l(x,y,hx,hy,redLo,.5);
      for(let i=0;i<6;i++)o(hx-5+i*2,hy+.8*s,1.3,1.1,i%2?'#fff':'#ffd9e8');
      o((x+hx)/2,(y+hy)/2,1.7,1.5,ink);for(const d of [-1,1])for(const e of [-1,1])l((x+hx)/2,(y+hy)/2,(x+hx)/2+d*3.2,(y+hy)/2+e*2.4,ink,.6);
      // Đầu trùm mùng, kẻ ô lưới.
      const Y=y-8.4*s;
      o(x,Y,8.6,8.2,ink);o(x,Y,7.8,7.4,redLo);o(x-.4,Y-.4,7.2,6.8,red);o(x-2.4,Y-2.6,3.2,2.6,redHi);
      for(let i=-2;i<=2;i++){l(x+i*3,Y-Math.sqrt(Math.max(0,46-i*i*9)),x+i*3,Y+Math.sqrt(Math.max(0,46-i*i*9)),redLo,.5);l(x-Math.sqrt(Math.max(0,50-i*i*9)),Y+i*3,x+Math.sqrt(Math.max(0,50-i*i*9)),Y+i*3,redLo,.5);}
      for(const d of [-1,1]){const X=x+d*3.3;o(X,Y+.4*s,3.2,state==='met'||b?1.4:3.2,ink);o(X,Y+.4*s,2.5,state==='met'||b?.8:2.5,'#fff');if(!b&&state!=='met')o(X+(state==='treo'?0:.4),Y+.8*s,.9,.9,'#c4d8ff');}
      limb([q.n[0]+5,q.n[1]+1.4*s],...q.af,1.9,B);glove(q.af[1]);
    },5);
  }
  // Dưới mặt nạ chỉ là một miếng lá chuối rách. kieu: 'rach' | 'lanh'
  const la=kieu=>paint(22,20,({r,o,l,p})=>{
    const ok=kieu==='lanh';
    // Miếng lá vuông như người ta cắt để gói xôi, gân song song, mép quăn.
    p([3,9,12,7,20,8.6,30,4,41,3,39.6,13,41.4,22,40,34,29,36,20,34.6,12,38,2,37,4,26,2.4,17],ink);
    p([4.4,10.2,12,8.4,20,10,30,5.4,39.6,4.4,38.2,13,40,22,38.8,32.8,29,34.6,20,33.2,12,36.6,3.4,35.8,5.4,26,3.8,17],leaf);
    p([4.4,10.2,12,8.4,20,10,23,8.8,17,34,12,36.6,3.4,35.8,5.4,26,3.8,17],leafHi);p([33,5,39.6,4.4,38.2,13,40,22,38.8,32.8,31,34.2],leafLo);
    for(let i=0;i<6;i++)l(6+i*6,12-i*.9,5.4+i*6,34-i*.4,i<3?leaf:leafDk,.6);l(4.6,22.6,39.6,18.4,cream,1.1);
    if(ok){r(2,20,40.4,3.6,ink);r(2.4,20.6,39.4,2.4,string);r(20.6,4,3.8,33,ink);r(21.2,4.6,2.6,32,string);for(const d of [-1,1]){o(22.5+d*4,6,4,2.8,ink);o(22.5+d*4,6,3,1.8,string);}}
    else p([33,3,27,10,31,13,25,20,33,14.6,30.6,10.4,38.6,3.4],ink);
    for(const d of [-1,1]){o(22+d*6.6,25,2.6,ok?1.2:2.9,ink);if(!ok){o(22+d*6.6-.6,24,.9,1,'#fff');}}
    if(ok)for(const d of [-1,1])o(22+d*10.6,28.4,1.8,1,'#ff9aa8');else o(29.6,29.8,.9,1.6,'#8fe4ff');
    if(ok){o(22,29,2.6,1.8,ink);r(19,27,6,1.4,leaf);}else{l(19.6,31.2,22,29.6,ink,1);l(22,29.6,24.6,31.2,ink,1);}
  });
  const DUM={dung:dum('dung'),danh:dum('danh'),dau:dum('dau'),so:dum('so')};
  const cut=(s,x,y,w,h)=>{const data=new Uint32Array(w*h);for(let j=0;j<h;j++)data.set(s.data.subarray((y+j)*s.width+x,(y+j)*s.width+x+w),j*w);return {w:w/4,h:h/4,width:w,height:h,id:0,data,blink:null};};
  // Phi thuyền là cái mâm, nóc là lồng bàn xanh.
  const MAM=paint(44,24,({r,o,l})=>{
    o(44,20,22,18,ink);o(44,20,21,17,'#1d8a72');o(42,18,18,14,'#39c79c');
    for(let i=-4;i<=4;i++)l(44+i*2,4,44+i*5,30,'#127058',.7);for(let j=0;j<5;j++)r(24+Math.abs(4-j)*.8,9+j*5,40-Math.abs(4-j)*1.6,.7,'#127058');
    o(44,3.4,2.6,2,ink);o(44,3.4,1.8,1.3,gold);l(32,9,28,18,'#a8ffdc',1.6);
    o(44,31,42,9,ink);o(44,30.4,41,8,steelLo);o(44,29.4,40,6.4,steel);o(44,28.4,30,4,steelHi);o(44,28.4,26,3,steel);
    for(let i=0;i<9;i++){const x=8+i*9,y=33+Math.sin(i/8*Math.PI)*4;o(x,y,2.1,1.8,ink);o(x,y,1.4,1.1,i%2?gold:'#ff5f6d');}
    r(34,38,20,4,ink);r(35,38.6,18,2.6,steelDk);for(const x of [37,44,51])o(x,42,2.6,1.8,'#7fe9ff');
  });
  return {DUM,DUM_MAT:cut(DUM.dung,56,0,72,72),BUA,GANG:[0,1,2,3,4,5,6].map(gang),VIEN,CHEN:[1,2,3,4,5,6].map(chen),
    NHEN:Object.fromEntries(['du','treo','dung','ngoi','met'].map(k=>[k,nhen(k)])),MAM,LA:{rach:la('rach'),lanh:la('lanh')},MAU_CHE:CHE};
};
