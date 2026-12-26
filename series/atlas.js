// Mỗi hình được dựng một lần trên lưới chi tiết rồi lưu thành mảng RGBA.
globalThis.H7Atlas=function(E){
  const ink='#150f29',night='#292044',cream='#fff5cb',gold='#ffbd45',sun='#fff498';
  const skin='#ffbe86',skinHi='#ffdb98',skinLo='#c96551',rose='#f1846c',dark='#662e41';
  function paint(w,h,draw,id=0){
    const width=w*4,height=h*4;
    function raster(blink){
      const data=new Uint32Array(width*height);
      function px(x,y,c){if(x>=0&&x<width&&y>=0&&y<height)data[y*width+x]=E.C(c);}
      function rect(x,y,W,H,c){
        const l=Math.round(x*2),t=Math.round(y*2),r=Math.round((x+W)*2),b=Math.round((y+H)*2);
        for(let j=t;j<b;j++)for(let i=l;i<r;i++)px(i,j,c);
      }
      function oval(x,y,rx,ry,c){
        for(let j=Math.floor((y-ry)*2);j<=(y+ry)*2;j++){
          const d=(j/2-y)/ry;
          if(Math.abs(d)>1)continue;
          const dx=Math.sqrt(1-d*d)*rx;
          for(let i=Math.ceil((x-dx)*2);i<=(x+dx)*2;i++)px(i,j,c);
        }
      }
      function line(x,y,X,Y,c,w=.5){
        const n=Math.max(1,Math.ceil(Math.max(Math.abs(X-x),Math.abs(Y-y))*2));
        for(let i=0;i<=n;i++)rect(x+(X-x)*i/n,y+(Y-y)*i/n,w,w,c);
      }
      function poly(points,c){
        for(let k=0;k<height;k++){
          const y=k/2+.2,xs=[];
          for(let i=0;i<points.length;i+=2){
            const j=(i+2)%points.length,y0=points[i+1],y1=points[j+1];
            if((y0<=y&&y1>y)||(y1<=y&&y0>y))xs.push(points[i]+(y-y0)*(points[j]-points[i])/(y1-y0));
          }
          xs.sort((a,b)=>a-b);
          for(let i=0;i<xs.length-1;i+=2)rect(xs[i],k/2,xs[i+1]-xs[i],.5,c);
        }
      }
      draw({r:rect,o:oval,l:line,p:poly},blink);
      // Viền ngoài một điểm ảnh để nhân vật vẫn rõ trên nền sáng.
      const pixels=data.slice();
      for(let i=0;i<data.length;i++)if(!pixels[i]&&(pixels[i-width]||pixels[i+width]||
        (i%width&&pixels[i-1])||(i%width<width-1&&pixels[i+1])))data[i]=E.C(ink);
      return data;
    }
    return {w,h,width,height,id,data:raster(false),blink:id?raster(true):null};
  }
  function face({o,r,l},x,y,blink,kind){
    o(x-7,y+1,1.5,2,skinLo);o(x+7,y+1,1.5,2,skinLo);
    o(x,y+.3,7.3,6.5,dark);o(x,y+.1,7,6.2,skinLo);
    o(x-.4,y-.2,6.4,5.9,skin);o(x-1,y-.4,5.4,5,skinHi);
    r(x-4,y-4,9,1,'#e99663');
    for(const sign of [-1,1]){
      const X=x+sign*3;
      o(x+sign*4.4,y+2,1.5,.7,rose);
      if(kind===1){
        o(X,y,3.2,2.6,ink);o(X,y,2.7,2.1,'#59cee6');o(X,y+.2,2.1,1.65,'#ffefd8');
        l(X-1.8,y-1,X-.5,y-1.8,'#fff');
      }
      if(blink)r(X-.9,y+.2,2,.55,ink);
      else{
        o(X,y+.1,.92,kind===1?1.24:1.48,ink);r(X-.3,y-.7,.55,.7,'#fff');
        if(kind===2)l(X+sign*.5,y-.7,X+sign*1.5,y-1.3,ink);
      }
      l(X-sign,y-2.3,X+sign*.9,y-(kind===2?2.45:3),kind===1?'#644761':night,.68);
    }
    r(x-.5,y+1.5,1,.5,skinLo);
    if(kind===4||kind===3){
      o(x-1.3,y+2.8,1.6,.8,'#502d32');o(x+1.3,y+2.8,1.6,.8,'#502d32');
      r(x-1,y+3.5,2,.55,dark);
    }else{
      r(x-1.5,y+3,3,.75,dark);r(x-1,y+3.7,2,.45,'#e0465f');
      if(kind===2)r(x-1,y+3,2,.5,cream);
    }
  }
  function clothes(t,id){
    const {r,o,l,p}=t;
    const [base,light,shadow]=id===1?['#a34ad0','#e48bea','#552584']:id===2?
      ['#e94783','#ff9caa','#963057']:['#4163b0','#83b9ff','#203577'];
    for(const d of [-1,1]){
      const x=11.5+d*3;
      r(x-2.3,27,4.7,7,ink);r(x-1.8,28,3.6,4.5,night);r(x-1.4,29,1.5,3,'#434060');
      o(x+d*.6,34,3,1.2,ink);o(x+d*.8,33.5,2.4,.85,id===1?'#ed3b52':'#3f3959');
      r(x-1.4,33,1.7,.45,id===1?'#ff9b78':'#8982a0');
    }
    for(const d of [-1,1]){
      const x=11.5+d*6;
      o(x,22,2.7,4.5,shadow);o(x-.3,21.6,2.35,3.6,base);
      l(x-1.3,20,x-.6,19,light,1);
      o(x+d*.6,25.5,1.85,2,skinLo);o(x+d*.6-.3,25,1.45,1.5,skinHi);
    }
    p([7,17,16,17,17,22,18.5,29.5,5,29.5,6,21],shadow);
    p([7.5,17,15,17,16.4,22,16.9,28,6,28,7,22],base);
    l(7.4,19,6.4,26,light);l(12,19,12,28,shadow);l(11.5,21,11.5,27,light);
    for(let i=0;i<3;i++)r(12,21+i*2.5,.75,.75,cream);
    p([9,17,14,17,12,21],skinLo);p([7,18,9,17,12,21,9,20],light);p([15,17,16,18,13,20,12,21],light);
    if(id===4){
      r(6,26,11,1.8,ink);r(10.6,26,2.5,1.8,gold);r(11.2,26.5,1.2,.6,shadow);
      r(7,21,3,2.7,shadow);r(7,21,3,.6,light);r(14,21,2.5,1.4,gold);
      l(8.5,18,11,23,night);l(14.6,18,11,23,night);r(10.5,23,2.6,1.6,cream);r(12.5,23,1.6,.7,'#9fd9ef');
      for(let j=0;j<2;j++)r(4+j*.8,19.2,0.5,1.5,gold);
      l(19,24,21,32,ink,1.6);l(19,24,21,31,'#955730',.9);r(19,25,1.5,.6,gold);
    }else{
      for(const [x,y] of [[8,23],[15,26],[9,27],[15,21]]){
        r(x-1,y,2.5,.5,light);r(x,y-1,.5,2.5,light);r(x,y,.5,.5,gold);
      }
      if(id===1){
        for(let i=0;i<7;i++)o(8.3+i*1.1,18.5+Math.sin(i*.52)*1.5,.38,.45,'#fffce0');
        o(19,23,2.3,4,ink);o(19,22.7,1.9,3.6,'#ff384d');o(19,22,1.4,2.5,'#fa6554');
        l(17.5,23,19,20.5,cream);l(19,20.5,20.4,23,cream);r(17,25,2,1.5,skinHi);
      }else{
        p([8,23,14,23,15,29,8,29],'#fff2bd');l(8,23,15,23,'#79c493',1);
        p([12,24,23,24,21,29,14,29],'#78302b');r(13,25,9,1.5,'#ffaa47');r(14,27,7,.7,'#d47330');
        for(let i=0;i<5;i++)o(14+i*1.7,23+Math.abs(i-2)*.6,1.65,1.65,i===2?'#ff6f2c':'#fff3c0');
        r(12,24.5,11,.8,'#ffa74d');r(13,24.5,9,.4,cream);
      }
    }
  }
  const BA=paint(12,18,(t,b)=>{
    const {o,r,l}=t;
    o(11.5,3.8,4.7,3.6,'#756493');o(11,3,4,2.6,'#d5cee0');o(10.5,2.2,2.5,1.5,'#fff7ef');
    r(7,4.6,9,1.2,'#7b3987');o(11.5,11,8.6,7.5,'#72648b');o(11,10,8,6.4,'#e2ddee');
    clothes(t,1);face(t,11.5,12,b,1);
    for(let i=0;i<5;i++){
      const x=5.5+i*2.8,y=7-Math.sin(i*.8)*1.45;
      o(x,y,2.4,2.2,'#9f97bd');o(x-.25,y-.5,2.1,1.8,'#f4eeff');
    }
    l(4.5,8.5,4,11.5,'#ccc1dd',1);l(17.5,8,18.5,12,'#aa9abf',1);
    o(4.6,15,.55,.8,gold);o(18.7,15,.55,.8,gold);
  },1);
  const CO=paint(12,18,(t,b)=>{
    const {o,r,p,l}=t;
    o(12,14,8.6,8.8,ink);o(17,18,2.5,4.6,'#482843');
    clothes(t,2);face(t,11.5,13.1,b,2);
    l(3,10,11,19,'#9c2f47');l(20,10,12,19,'#be4056');
    p([.5,10,11.5,.6,23,10,18,12,6,12],'#9c4926');
    p([.5,9.6,11.5,.5,23,9.6,17,10.4,6,10.4],'#ffcf65');
    p([11.5,.8,23,9.5,16,10],'#e39136');p([11.5,.8,7.5,10,3,9.8],'#ffef9a');
    for(let i=0;i<5;i++)l(11.5,1,2+i*4.7,9.6,'#bf702f');
    l(1,9.5,22,9.5,'#ffec9b');r(4,10,16,.6,'#ffd35a');
    o(19,11,1.2,1.3,'#f54665');o(19,10.5,.5,.5,cream);
  },2);
  const ONG=paint(12,18,(t,b)=>{
    const {o,r,p,l}=t;clothes(t,4);face(t,11.5,11.8,b,4);
    o(11.5,5,9.3,4.4,'#283975');o(11,4.5,8.7,3.7,'#4976c6');
    p([3,5,10,1,17,3,9,3,4,6],'#85aff6');r(4,6,15,2,night);r(4,7,15,.6,gold);
    o(11,8.2,7,1.4,ink);l(5,8.3,13,8.3,'#44528d');
    o(11.5,4.7,2,2.1,gold);r(11,3,1,3,sun);r(10,4,3,1,cream);
  },4);
  const XEOM=paint(16,18,(t,b)=>{
    const {r,o,p,l}=t;
    face(t,13,11,b,3);
    o(13,5.9,8.6,4.1,'#15564b');o(12.6,5.4,8,4.1,'#18985b');
    o(11.6,4.6,6.7,3.6,'#50cc6b');o(9.5,4.3,3.3,1.6,'#9be87b');
    p([11,.9,14,.8,16,8,14,8],cream);r(6,7.5,16,1.7,ink);r(7,7,14,.7,sun);
    r(5,8,2,5,'#1d5e52');r(19,8,2,5,'#1d5e52');
    p([8,16,17,16,20,23,17,27,6,24],'#156052');
    p([9,16,16,16,17,22,7,22],'#29af62');l(8,19,15,19,'#ddf791',1);
    r(12.5,17,.8,5,'#137054');
    for(const x of [6,25]){
      o(x,31,4.6,4.5,ink);o(x,31,3,3,'#7683a3');o(x,31,2,2,'#29335b');o(x,31,.9,.9,'#c3ceed');
      l(x-2,30,x,28,'#e4eeff');
    }
    r(4,21,12,3,night);r(5,21,8,.6,'#9884a0');
    p([1,23,15,23,18,28,21,27,22,20,27,20,29,27,24,27,21,31,12,31,6,27,1,26],'#952540');
    p([1,23,13,23,16,27,6,26,1,25],'#ff5850');
    r(1,23,4,1.5,'#ffb139');l(4,23,12,23,'#ffc089');
    p([23,19,26,19,29,27,23,26,20,29],'#f13b48');l(24,21,26,25,cream);
    p([10,22,16,22,18,25,16,29,13,29,14,25,10,24],night);r(13,28,6,1.5,ink);
    r(16,17,8,1.3,ink);l(23,18,25,14,ink,.8);o(25,14,1.5,1,'#a7e0fa');
    o(25,19,2.7,2.3,'#ee4445');o(26.4,19,1.6,1.7,gold);o(27,18.7,1,1,cream);
    l(15,17,18,19,'#51dc77',2);r(18,18,4,2,skinHi);
  },3);
  const BO=paint(7,7,({r,o,l})=>{
    for(const d of [-1,1]){
      l(7,6,7+d*5,1,'#b498f4',1);o(7+d*5,1,1,1,'#ffd397');
      for(let i=0;i<3;i++)l(7+d*3,6+i*1.5,7+d*6,5+i*3,'#daa6ff',1);
    }
    o(7,8,5,5,night);o(7,7,4.3,4.3,'#7b4bbe');o(6,6,3,3,'#c07aff');
    r(3,6,8,4,ink);r(4,7,6,2,'#fb4369');r(5,7,3,1,cream);r(6,11,2,1,'#72f5ff');
  });
  const DEP=paint(5,6,({o,l,r})=>{
    o(5,5.7,4.2,5.5,'#a21f42');o(4.7,5.1,3.7,5,'#fe3442');
    l(1.7,6,4.7,2,'#ffdda1',1);l(4.7,2,7.3,6,'#ffdda1',1);r(4,8,2,1,'#ff8e65');
  });
  const CU=paint(17,10,({r,o,l})=>{
    for(let x of [2,17,31]){r(x,0,1.6,9,night);r(x,.5,.65,6,'#afa4c1');}
    r(1,5,32,14,'#706077');r(.5,4.5,32.5,12,'#f3d89e');r(1,5,31,2,cream);
    r(2,9,29,6,ink);r(3,10,27,4,'#364161');
    for(let x=5;x<16;x+=4)o(x,11.7,1.1,1.2,'#64ffa6');
    r(22,9,7,6,gold);r(24,10,3,4,'#eb4836');l(3,16,27,16,cream);
  });
  const VUA=paint(30,22,({r,o,l,p})=>{
    for(const x of [9,30,51]){
      r(x-1.3,2,3,14,ink);r(x-.5,2,1,12,'#919acf');r(x-2,8,4,5,'#4b5084');
      o(x,2.6,2.3,2.2,'#8c1c4e');o(x,2.5,1.5,1.5,'#ff364e');o(x,2,.72,.72,'#fff8b7');
    }
    p([.5,15,6,10,54,10,59,15,59,34,53,41,7,41,.5,34],ink);
    p([1,15,6,10,54,10,58,15,58,33,53,38,7,38,1,33],'#41416d');
    p([1,15,6,10,54,10,58,15,50,14,8,14],'#7981ba');l(7,10,51,10,'#b7c3fa');
    p([3,16,9,14,51,14,56,16,56,29,51,36,9,36,3,29],'#242442');
    for(const d of [1,-1]){
      const X=x=>30+d*x;
      p([X(2),21,X(21),14,X(26),17,X(24),26,X(6),27],ink);
      p([X(4),22,X(21),16,X(23),18,X(22),24,X(7),25],'#ad1c51');
      p([X(6),22,X(21),17.5,X(20),22.5,X(9),24],'#ff314d');
      l(X(9),22.5,X(18),20,'#ffb283',1);
      o(X(14),21,1.6,1.6,cream);l(X(2),19,X(20),13,'#b2a9fa');
      l(X(27),21,X(27),30,'#ff4963');r(X(20)-2,39,4,3,'#56527c');
    }
    r(12,29,36,6,ink);for(let i=0;i<11;i++)r(14+3*i,30,1.6,4,'#6a6793');
    for(let i=0;i<6;i++)r(9+i*3,37,2,1,'#6dffc3');r(45,37,6,1,'#ff3656');
  });
  return {BA,CO,XEOM,ONG,BO,DEP,CU,VUA};
};
