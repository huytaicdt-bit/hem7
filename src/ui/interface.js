// Chữ 5 x 7 cho nhãn lớn. Dấu thanh được ghép từ từng điểm trên lưới.
(function(E){
  const letters={
    A:[14,17,17,31,17,17,17],B:[30,17,17,30,17,17,30],C:[15,16,16,16,16,16,15],
    D:[30,17,17,17,17,17,30],Đ:[30,9,9,29,9,9,30],E:[31,16,16,30,16,16,31],
    F:[31,16,16,30,16,16,16],G:[15,16,16,23,17,17,15],H:[17,17,17,31,17,17,17],
    I:[14,4,4,4,4,4,14],J:[7,2,2,2,2,18,12],K:[17,18,20,24,20,18,17],
    L:[16,16,16,16,16,16,31],M:[17,27,21,21,17,17,17],N:[17,25,25,21,19,19,17],
    O:[14,17,17,17,17,17,14],P:[30,17,17,30,16,16,16],Q:[14,17,17,17,21,18,13],
    R:[30,17,17,30,20,18,17],S:[15,16,16,14,1,1,30],T:[31,4,4,4,4,4,4],
    U:[17,17,17,17,17,17,14],V:[17,17,17,17,17,10,4],W:[17,17,17,21,21,21,10],
    X:[17,17,10,4,10,17,17],Y:[17,17,10,4,4,4,4],Z:[31,1,2,4,8,16,31],
    0:[14,17,19,21,25,17,14],1:[4,12,4,4,4,4,14],2:[14,17,1,6,8,16,31],
    3:[30,1,1,14,1,1,30],4:[2,6,10,18,31,2,2],5:[31,16,16,30,1,1,30],
    6:[14,16,16,30,17,17,14],7:[31,1,2,4,8,8,8],8:[14,17,17,14,17,17,14],
    9:[14,17,17,15,1,1,14],' ':[0], '!':[4,4,4,4,4,0,4], '?':[14,17,1,2,4,0,4],
    '.':[0,0,0,0,0,0,4],',':[0,0,0,0,0,4,4,8],':':[0,4,4,0,4,4,0],
    '(':[2,4,8,8,8,4,2],')':[8,4,2,2,2,4,8],'"':[10,10,10],
    '╯':[1,1,1,1,2,4,24],'°':[14,10,14],'□':[0,0,31,17,17,17,31],
    '︵':[0,0,14,17],'┻':[4,4,4,4,4,31,31],'━':[0,0,0,0,0,31,31],
    '/':[1,1,2,4,8,16,16],'-':[0,0,0,14],'+':[0,4,4,31,4,4],
    '<':[0,2,4,8,4,2],'>':[0,8,4,2,4,8],'%':[25,25,2,4,8,19,19]
  };
  const marks={
    '\u0302':[[2,-3],[1,-2],[3,-2]],'\u0306':[[1,-3],[3,-3],[2,-2]],
    '\u0301':[[3,-3],[2,-2]],'\u0300':[[1,-3],[2,-2]],'\u0309':[[2,-4],[3,-4],[3,-3],[2,-2]],
    '\u0303':[[0,-2],[1,-3],[2,-3],[3,-2],[4,-3]],'\u0323':[[2,8]],
    '\u031b':[[4,0],[5,-1],[5,-2]]
  };
  const cache=new Map();
  function character(ch){
    if(cache.has(ch))return cache.get(ch);
    const [base,...diacritics]=ch.normalize('NFD');
    const rows=letters[base]||letters['?'],points=[];
    const narrow=' .,:!'.includes(base);
    rows.forEach((row,y)=>{for(let x=0;x<5;x++)if(row&(16>>x))points.push([x-(narrow?1:0),y]);});
    const stacked=diacritics.includes('\u0302')||diacritics.includes('\u0306');
    for(const m of diacritics){
      const shift=stacked&&!['\u0302','\u0306','\u0323','\u031b'].includes(m);
      for(const [x,y] of marks[m]||[])points.push([x+(shift?1:0),y-(shift?2:0)]);
    }
    const glyph={points,width:narrow?4:diacritics.includes('\u031b')?7:6};
    cache.set(ch,glyph);return glyph;
  }
  // Kiểu chữ nhỏ dùng cùng nét và dấu với chữ tiêu đề ở độ phân giải gốc.
  E.compact=(ch,x,y,c,k)=>{
    if(!letters[ch.normalize('NFD')[0]])return false;
    const glyph=character(ch);
    for(const [dx,dy] of glyph.points){
      const top=dy<0?dy:Math.round(dy*10/7);
      const bottom=dy<0?dy+1:Math.round((dy+1)*10/7);
      const left=Math.round(dx*1.2),right=Math.round((dx+1)*1.2);
      E.rect(x+left*k/2,y+top*k/2,(right-left)*k/2,(bottom-top)*k/2,c);
    }
    return true;
  };
  const lettersOf=str=>Array.from(String(str).toUpperCase().normalize('NFC'),character);
  E.typeWidth=(str,k=1)=>Math.max(0,lettersOf(str).reduce((w,g)=>w+g.width,0)-1)*k;
  E.type=(str,x,y,c,k=1)=>{
    for(const g of lettersOf(str)){
      for(const [dx,dy] of g.points)E.rect(x+dx*k,y+dy*k,k,k,typeof c==='function'?c(dy):c);
      x+=g.width*k;
    }
  };
  E.center=(str,x,y,c,k=1)=>E.type(str,Math.round(x-E.typeWidth(str,k)/2),y,c,k);
  E.lines=(str,width,measure=E.typeWidth)=>{
    const out=[];let row='';
    for(const word of str.split(' ')){
      const tmp=row?row+' '+word:word;
      if(row&&measure(tmp)>width){out.push(row);row=word;}else row=tmp;
    }
    return row?out.concat(row):out;
  };
})(globalThis.E);

globalThis.H7UI=function(E,stories){
  const {rect:r,rectb:box,line,px,textC:small,center:mid,type:write}=E;
  const navy='#070c1b',paper='#fff9e0',steel='#7994b4',pale='#bbcee8',gold='#ffda76';
  const num=n=>String(n).padStart(2,'0');
  // Thứ tự trên màn chọn. Số 6 trong mã là bản gốc nên từ Ngày Hết Pin trở đi, số trong mã lớn hơn số trên màn hình một đơn vị.
  const order=[1,2,3,4,5,7,8];
  const tone=()=>stories[E.game.episode].color;
  function panel(x,y,w,h,col,fill){
    r(x+2,y,w-4,h,col);r(x,y+2,w,h-4,col);
    r(x+2,y+1,w-4,h-2,fill);r(x+1,y+2,w-2,h-4,fill);
  }
  function triangle(x,y,c){
    for(let j=0;j<=4;j++)r(x+j,y+j,1,9-j*2,c);
  }
  function check(x,y,c){
    for(let d=0;d<2;d++){line(x,y+d,x+2,y+2+d,c);line(x+2,y+2+d,x+7,y-3+d,c);}
  }
  function speaker(x,y,muted,c){
    r(x,y+3,3,5,c);for(let i=0;i<4;i++)r(x+2+i,y+3-i,1,5+2*i,c);
    if(muted){line(x+8,y+3,x+12,y+7,'#ff7685');line(x+12,y+3,x+8,y+7,'#ff7685');}
    else{r(x+8,y+3,1,5,c);r(x+11,y+3,1,5,c);px(x+10,y+2,c);px(x+10,y+8,c);}
  }
  function controls(muted){
    panel(137,1,19,15,'#415477','#14223a');speaker(140,3,muted,paper);
    panel(159,1,19,15,'#415477','#14223a');r(165,5,2,7,paper);r(170,5,2,7,paper);
  }
  function button(text,y,selected,tick,inset=8,w=180-2*inset){
    const col=tone(),bg=selected?col:'#18233c',fg=selected?navy:paper;
    panel(inset,y+2,w,22,navy,navy);
    panel(inset,y,w,22,selected?E.mix(col,navy,.28):'#405779',bg);
    for(let j=2;j<20;j++)r(inset+1,y+j,w-2,1,E.mix(bg,selected?'#ffffff':steel,(20-j)*(selected ? .013:.004)));
    if(selected){
      for(let i=0;i<4;i++){
        const x=inset+w-9-i*4;
        line(x,y+4,x-7,y+17,E.mix(bg,navy,.14));
      }
      r(inset+3,y+1,w-6,1,E.mix(col,paper,.57));r(inset+2,y+19,w-4,2,E.mix(col,navy,.32));
      triangle(inset+8+(tick>>5)%2,y+6,navy);
    }
    mid(text,inset+w/2+(selected&&w<140?3:0),y+8,fg);
  }
  function title(t,a){
    // Hai lớp bóng đổ vuông, từng hàng chữ được tô trên cùng lưới với nhân vật.
    const left='HẺM 7',right='AVENJER';
    const width=E.typeWidth(left,2)+E.typeWidth(right,2)+8,x=(180-width)/2;
    for(let i=0;i<30;i++)px((23*i)%180,(i*13+7)%22,i%3===0?steel:'#273b59');
    const logo=(s,x,c)=>{
      write(s,x+1,14,'#02050f',2);write(s,x+.5,12.5,E.mix(c,navy,.67),2);
      write(s,x,11.5,E.mix(c,navy,.44),2);
      write(s,x,10,j=>j<2?E.mix(c,'#ffffff',.55):j<4?c:E.mix(c,navy,.07*(j-3)),2);
    };
    E.glow(50,18,67,18,a,.12);
    logo(left,x,a);logo(right,x+E.typeWidth(left,2)+8,paper);
    for(const dx of [3,175])for(let j=0;j<3;j++)r(dx-1,14+j*3,3,1,(j+(t>>4))%3===0?a:'#44668a');
  }
  // Bốn góc hướng ra ngoài là phóng to, hướng vào trong là thu nhỏ.
  function corners(x,y,full,c){
    for(const [i,j] of [[0,0],[1,0],[0,1],[1,1]]){
      const cx=x+i*8,cy=y+j*8,out=full?-1:1,dx=(i?-1:1)*out,dy=(j?-1:1)*out;
      const ox=full?cx+(i?-3:3):cx,oy=full?cy+(j?-3:3):cy;
      for(let k=0;k<3;k++){px(ox+dx*k,oy,c);px(ox,oy+dy*k,c);}
    }
  }
  // full: null khi trình duyệt không cho toàn màn hình, còn lại là trạng thái đang bật hay tắt.
  function menu(t,cleared,muted,blocked,full=null){
    const id=E.game.episode,story=stories[id],a=story.color;
    E.off(0,0);E.game.preview(t);
    E.buf.copyWithin(E.W*42,0,E.W*274);
    E.grad(0,32,[navy,story.sky[0]]);
    title(t,a);
    r(0,156,180,164,navy);r(0,155,180,1,a);
    // Tựa truyện và tiến độ nằm trong phần trời, để cả năm hàng đều chạm được.
    panel(5,34,39,14,'#485975',navy);
    small(id===6?'7 TRUYỆN':'BẢN GỐC',24,39,paper);
    panel(155,34,20,16,'#485975',navy);speaker(159,37,muted||blocked,paper);
    const [bx,bw]=full===null?[52,96]:[48,79];
    if(full!==null){panel(131,34,20,16,'#485975',navy);corners(136,37,full,paper);}
    if(blocked){
      panel(bx,34,bw,14,'#485975',navy);
      small('CHẠM ĐỂ BẬT NHẠC',bx+bw/2,39,gold);
    }
    if(!blocked&&cleared.has(id)){
      panel(bx+4,34,bw-8,14,a,navy);small('XEM LẠI ẢNH',bx+bw/2,39,a);
    }
    const hook=E.lines(story.hook,166,E.textW);
    hook.forEach((row,i)=>small(row,90,(hook.length===3?161:165)+i*10,pale));
    if(story.classic){
      mid('NGÀY MẤT SÓNG',90,205,a,2);
      small('BẢN GỐC  /  4 MÀN',90,229,pale);
      button('7 TRUYỆN MỚI',250,false,t);
      button('CHƠI BẢN GỐC',285,true,t);
      small('KỶ LỤC '+E.best,90,312,steel);
      return;
    }
    const cursor=(t>>4)%2;
    order.forEach((i,row)=>{
      const y=187+row*14,active=i===id,c=stories[i].color;
      if(active){
        panel(5,y,170,14,c,E.mix(navy,c,.16));
        for(let i=0;i<164;i++)r(8+i,y+1,1,12,E.mix(navy,c,.31-.21*i/164));
        triangle(9+cursor,y+3,c);
      }else r(9,y+13,162,1,'#223049');
      E.text(num(row+1),18,y+5,active?paper:steel);
      write(stories[i].title,32,y+4,active?paper:pale);
      if(stories[i].fresh&&!cleared.has(i)){panel(142,y+2,20,9,gold,gold);small('MỚI',152,y+4.5,navy);}
      if(cleared.has(i))check(162,y+7,active?a:'#73d3a8');
      else if(!active)r(166,y+5,3,3,c);
    });
    button('CHƠI TRUYỆN '+num(order.indexOf(id)+1),286,true,t,5,116);
    button('POSTER',286,false,t,124,51);
    small((cleared.size-Number(cleared.has(6)))+'/7   /   '+(E.best?'KỶ LỤC '+E.best:'SPACE ĐỂ CHƠI'),90,312,pale);
  }
  function modal(state,t,muted){
    const a=tone(),s=E.game.s,pause=state.kind==='pause',won=state.kind==='won';
    E.off(0,0);
    E.grad(0,320,[navy,stories[E.game.episode].sky[1],navy]);
    for(let i=0;i<80;i++)px(71*i%180,(19*i+37)%320,(i+(t>>4))%6===0?a:'#415079');
    panel(7,9,166,302,a,navy);box(10,12,160,296,'#293b58');
    small('HẺM 7 AVENJER',67,26,a);
    panel(137,18,23,17,'#485975','#12203a');speaker(142,21,muted,paper);
    const txt=pause?'TẠM DỪNG':won?'CHIẾN THẮNG':'MẤT SÓNG!';
    mid(txt,90,52,won?gold:paper,2);
    mid(E.game.title,90,81,a);
    r(19,95,142,1,'#334260');
    if(pause){
      const lines=['KÉO NỬA DƯỚI / PHÍM TRÁI, PHẢI','ĐỂ DI CHUYỂN. TỰ ĐỘNG ĐÁNH.','CHẠM NỬA TRÊN / SPACE','ĐỂ ĐỔI NGƯỜI HOẶC TIẾP THOẠI.'];
      lines.forEach((str,i)=>small(str,90,110+i*16+(i>1?6:0),i%2?pale:gold));
    }else{
      E.lines(won?E.game.winText:'Thử lại từ màn '+s.st.stage,142).forEach((row,i)=>mid(row,90,107+i*15,pale));
      mid(String(E.score),90,140,paper,2);
      small((E.newBest?'KỶ LỤC MỚI!':'KỶ LỤC '+E.best)+(won&&E.game.episode===5?'  /  KẾT 2/2':''),90,165,gold);
    }
    const tight=state.items.length>4;
    state.items.forEach(([text],i)=>button(text,(tight?180:187)+i*(tight?25:30),i===state.focus,t,17));
    if(state.items.length<4)small('CHẠM HOẶC ENTER ĐỂ CHỌN',90,287,steel);
  }
  function photoButton(x,w){
    panel(x,298,w,19,tone(),tone());
    mid('LƯU ẢNH',x+w/2,304,navy);
  }
  function photos(id,muted,count=3){
    controls(muted);
    panel(159,1,19,15,'#415477','#14223a');
    line(165,5,171,11,paper);line(171,5,165,11,paper);
    r(0,295,180,25,navy);
    small('< TRƯỚC',23,305,paper);
    photoButton(48,84);
    small('SAU >',156,305,paper);
    small((id+1)+'/'+count,15,7,tone());
  }
  function toast(msg){
    panel(41,1,94,16,tone(),navy);
    small(msg,88,6,paper);
  }
  function hud(muted){
    const s=E.game.s;
    E.off(0,0);
    if(s.phase==='cinema'){
      r(0,295,180,25,navy);panel(3,298,51,19,'#45637e','#17263e');small('BỎ QUA >>',29,305,pale);
      small('CHẠM ĐỂ XEM CẢNH KẾ',116,305,paper);
    }
    if(s.phase==='cut'){
      const shot=E.game.moment()>=0;
      if(!shot){
        r(0,0,180,17,navy);
        small(s.step===9?'SAU PHẦN KẾT':s.step===-1?'TRONG KÝ ỨC':E.game.title,68,6,tone());
      }
      r(0,295,180,25,navy);
      panel(3,298,51,19,'#45637e','#17263e');
      small('BỎ QUA >>',29,305,pale);
      if(shot){
        photoButton(59,65);mid('TIẾP >',151,304,paper);
      }else small('CHẠM / SPACE ĐỂ TIẾP',116,305,paper);
    }
    if(s.phase==='party'||E.game.celebrating()){
      if(!E.dead){
        r(0,295,180,25,navy);
        panel(3,298,51,19,'#45637e','#17263e');small('BỎ QUA >>',29,305,pale);
        photoButton(59,65);mid('TIẾP >',151,304,paper);
        controls(muted);
      }
      return;
    }
    if(s.phase==='play'){
      panel(48,1,19,15,'#415477','#14223a');r(52,6,11,6,paper);r(54,4,4,2,paper);
      r(55,7,4,4,navy);r(56,8,2,2,tone());
    }
    controls(muted);
  }
  // Nút bấm quanh poster. Khi lưu ảnh, poster được vẽ lại nên không dính các nút này.
  function chip(text,x,y){const w=E.textW(text)+8;panel(x,y,w,11,'#8a7fb0',navy);small(text,x+w/2,y+3.5,paper);}
  function poster(c){
    chip('ĐỔI DANH HIỆU',3,66);chip('ĐỔI NỀN',3,219);chip('ĐỔI NGƯỜI',134,219);chip('ĐỔI CÂU',3,235);chip('TỰ VIẾT',142,235);
    r(0,303,180,17,navy);
    for(const [x,w,text,on] of [[3,36,'TRỘN',0],[42,42,'KÝ TÊN',0],[87,60,'LƯU ẢNH',1],[150,27,'ĐÓNG',0]]){
      panel(x,304,w,15,on?c:'#45637e',on?c:'#17263e');
      if(on)mid(text,x+w/2,308,navy);else small(text,x+w/2,309,paper);
    }
  }
  return {menu,modal,hud,photos,poster,toast,order};
};
