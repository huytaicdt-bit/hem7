(function(E,stories,initial){
  'use strict';
  const G=E.game,cv=document.getElementById('c'),ctx=cv.getContext('2d',{alpha:false});
  ctx.imageSmoothingEnabled=false;
  const pixels=new Uint8ClampedArray(E.buf.buffer),image=ctx.createImageData(E.W,E.H);
  const ui=globalThis.H7UI(E,stories),studio=globalThis.H7Poster(E,stories),order=ui.order,keys=new Set(),cleared=new Set();
  let mode='menu',n=initial,muted=false,panel=null,lastPhase='',motion=0;
  let finger=null,x=90,action=false,pick;
  try{for(let i=1;i<=8;i++)if(localStorage.getItem('h7-clear-'+i))cleared.add(i);}catch{}
  const speak=str=>cv.setAttribute('aria-label',str);
  function release(){action=false;pick=undefined;finger=null;keys.clear();}
  // Giữ nguyên thế giới và ảnh xuất. Chỉ mở rộng vùng hiển thị quanh sân chơi.
  let left=0,top=0,pad=false;
  function resize(width,height){
    if(!width||!height)return;
    const scale=Math.min(width/E.W,height/E.H);
    cv.width=Math.round(width/scale);
    cv.height=Math.round(height/scale);
    left=Math.floor((cv.width-E.W)/2);
    top=Math.floor((cv.height-E.H)/2);
    finger=null;
    pad=showPad();
    backdrop();
    ctx.putImageData(image,left,top);
  }
  function backdrop(){
    const w=cv.width,h=cv.height,bottom=top+E.H;
    if(w===E.W&&h===E.H)return;
    const rand=E.rng(77);
    function block(x,y,a,b,color){
      ctx.fillStyle=color;ctx.fillRect(x,y,a,b);
    }
    // Phố đêm chỉ vẽ lại khi đổi kích thước hoặc bật/tắt vùng kéo.
    block(0,0,w,h,'#101630');
    for(let i=0;i<w*h/1800;i++)block(rand.int(0,w),rand.int(0,h),2,2,'#6973a4');
    for(const base of top?[top,h]:[h]){
      for(let x=0;x<w;x+=36){
        const roof=base-rand.int(2,7)*(top?8:46);
        block(x,roof,34,base-roof,'#080e21');
        block(x,roof,34,2,'#384065');
        for(let y=roof+8;y<base-4;y+=12)for(let j=5;j<32;j+=10)
          block(x+j,y,5,6,rand.chance(.18)?'#c48864':'#222e50');
      }
    }
    if(pad){
      const y=bottom+Math.floor((h-bottom)/2);
      block(left+16,y-1,E.W-32,2,'#52668b');
      for(const dir of [-1,1])for(let i=0;i<6;i++)
        block(left+180+dir*(162-i*2)-2,y-2*i-2,4,4*i+4,'#95bcdd');
      block(left+161,y-6,38,12,'#152441');
      block(left+165,y-3,30,6,'#ffce76');
    }
  }
  function showPad(){
    return top>=28&&!poster&&gallery<0&&mode==='game'&&!E.dead&&G.s.phase==='play'&&!celebrating();
  }
  function present(){
    const drag=showPad();
    if(drag!==pad){pad=drag;backdrop();}
    image.data.set(pixels);ctx.putImageData(image,left,top);
  }
  let gallery=-1,poster=false,notice='',noticeUntil=0;
  const place=id=>order.indexOf(id)+1;
  const album=()=>G.frames.length+(G.highlight?1:0);
  const cleanTop=new Uint32Array(E.W*40),cleanBottom=new Uint32Array(E.W*50);
  function remember(){
    cleanTop.set(E.buf.subarray(0,cleanTop.length));
    cleanBottom.set(E.buf.subarray(E.buf.length-cleanBottom.length));
  }
  function showPhoto(id){
    gallery=(id+album())%album();
    noticeUntil=0;release();
    speak((G.frames[gallery]?.[2]||'Khoảnh khắc của bạn')+'. Phím trái, phải xem ảnh. S lưu ảnh. Esc đóng.');
    refresh();
  }
  function closePhotos(){
    gallery=-1;noticeUntil=0;
    if(panel)speak(panel.items[panel.focus][0]);else return select(n);
    refresh();
  }
  // Khung hình đẹp nhất của lượt vừa chơi, đóng thêm dòng khoe điểm.
  function drawHighlight(){
    E.off(0,0);E.buf.set(G.highlight);
    E.rect(0,0,62,14,'#000');
    const c=stories[n].color,y=262;
    E.rect(0,y,180,58,'#090d1f');E.rect(0,y,180,1.5,c);
    E.center('KHOẢNH KHẮC CỦA BẠN',90,y+6,'#fff6df');
    E.textC((studio.state.name?studio.state.name+'  /  ':'')+'ĐIỂM '+Math.max(E.score||0,G.s?.score||0),90,y+22,'#ffd46e');
    E.textC('HẺM 7 AVENJER  /  '+G.title,90,y+41,c);
  }
  // Toàn màn hình và bảng chia sẻ chỉ mở được khi ngón tay đã nhấc lên, nên việc đó đợi tới sự kiện click.
  let tapping=false,waiting=null;
  cv.addEventListener('pointerdown',()=>{tapping=true;waiting=null;});
  cv.addEventListener('click',()=>{const job=waiting;waiting=null;job?.();});
  const onGesture=job=>{if(tapping)waiting=job;else job();};
  const nav=globalThis.navigator||{},agent=nav.userAgent||'',root=document.documentElement;
  const enterFull=root&&(root.requestFullscreen||root.webkitRequestFullscreen);
  const installed=nav.standalone||globalThis.matchMedia?.('(display-mode: standalone), (display-mode: fullscreen)').matches;
  const canFull=!!enterFull&&!!(document.fullscreenEnabled||document.webkitFullscreenEnabled)&&!installed&&!window.Hem7Android;
  const isFull=()=>!!(document.fullscreenElement||document.webkitFullscreenElement);
  const fullLabel=()=>isFull()?'Thu nhỏ màn hình':'Toàn màn hình';
  function toggleFull(){
    if(canFull)onGesture(()=>{
      const fail=()=>{notice='KHÔNG PHÓNG TO ĐƯỢC';noticeUntil=performance.now()+1500;refresh();};
      try{(isFull()?(document.exitFullscreen||document.webkitExitFullscreen).call(document):enterFull.call(root))?.catch?.(fail);}catch{fail();}
    });
  }
  // iPhone lưu ảnh qua bảng chia sẻ. Trình duyệt trong Zalo, Facebook thường chặn tải tệp nên hiện ảnh để nhấn giữ.
  const iphone=/iPhone|iPad|iPod/.test(agent)||/Macintosh/.test(agent)&&nav.maxTouchPoints>1;
  const embedded=/; wv\)|Zalo|FBAN|FBAV|Instagram/i.test(agent);
  let sheet=null;
  function closeSheet(){sheet?.remove();sheet=null;}
  function showSheet(url){
    closeSheet();release();
    if(mode==='game'&&!E.dead)pause();
    sheet=document.createElement('div');sheet.id='luu-anh';
    const tip=document.createElement('div'),img=document.createElement('img'),close=document.createElement('div');
    tip.textContent='Nhấn giữ vào ảnh để lưu';img.src=url;img.alt='Ảnh Hẻm 7';close.textContent='Đóng';
    sheet.append(tip,img,close);
    sheet.addEventListener('click',e=>{if(e.target!==img)closeSheet();});
    document.body.append(sheet);
  }
  function sharePhoto(url,name){
    onGesture(()=>{
      try{
        const bytes=Uint8Array.from(atob(url.split(',')[1]),c=>c.charCodeAt(0));
        const files=[new File([bytes],name,{type:'image/png'})];
        if(!nav.canShare?.({files}))return showSheet(url);
        nav.share({files}).catch(e=>{if(e.name!=='AbortError')showSheet(url);});
      }catch{showSheet(url);}
    });
  }
  function savePhoto(){
    if(poster){
      studio.draw(0);
      return exportPhoto(E.buf.slice(),'hem7-poster-'+Date.now()%1e6+'.png');
    }
    const id=gallery>=0?gallery:G.moment();
    const raw=E.buf.slice();
    raw.set(cleanTop);
    if(id>=0||(!poster&&gallery<0&&celebrating()))raw.set(cleanBottom,raw.length-cleanBottom.length);
    exportPhoto(raw,'hem7-'+n+'-'+(id<0?'tran-'+E.frame:'anh-'+(id+1))+'.png');
  }
  function exportPhoto(raw,name){
    try{
      const source=document.createElement('canvas'),full=document.createElement('canvas');
      source.width=E.W;source.height=E.H;
      const paint=source.getContext('2d'),data=paint.createImageData(E.W,E.H);
      data.data.set(new Uint8ClampedArray(raw.buffer));paint.putImageData(data,0,0);
      full.width=E.W*3;full.height=E.H*3;
      const out=full.getContext('2d');
      out.imageSmoothingEnabled=false;out.drawImage(source,0,0,full.width,full.height);
      const link=document.createElement('a');
      link.download=name;
      link.href=full.toDataURL('image/png');
      const app=window.Hem7Android;
      if(app){if(!app.savePhoto(link.href.split(',')[1]))throw new Error('PNG');}
      else if(iphone)sharePhoto(link.href,name);
      else if(embedded)onGesture(()=>showSheet(link.href));
      else link.click();
      notice=!app&&(iphone||embedded)?'CHỌN CÁCH LƯU ẢNH':'ĐÃ TẠO ẢNH PNG';E.sfx('coin');
    }catch{notice='CHỤP MÀN HÌNH ĐỂ LƯU';}
    noticeUntil=performance.now()+1500;
    speak(notice);
  }
  function refresh(){
    if(poster){
      studio.draw(motion);ui.poster(studio.cast[studio.state.who].c);
    }else if(gallery>=0){
      if(G.frames[gallery])G.drawPhoto(gallery);else drawHighlight();
      remember();ui.photos(gallery,muted,album());
    }else if(mode==='menu')ui.menu(motion,cleared,muted,!muted&&E.audioBlocked(),canFull?isFull():null);
    else if(panel)ui.modal(panel,motion,muted);
    else {remember();ui.hud(muted);}
    if(performance.now()<noticeUntil)ui.toast(notice);
    present();
  }
  function select(id){
    n=id;G.select(n);E.loadBest();
    E.prepareMusic([1]);
    if(mode==='menu'){E.volume(.29);E.stageMusic(1);if(motion)E.sfx('talk');}
    speak((n===6?'Bản gốc':'Truyện '+place(n))+'. '+G.title+'. '+stories[n].hook+' Dùng phím mũi tên để chọn, Enter để chơi.');
    refresh();
  }
  function home(){
    release();E.mode='title';
    mode='menu';panel=null;select(n);
  }
  E.input=()=>{
    const inp={l:keys.has('ArrowLeft')||keys.has('KeyA'),r:keys.has('ArrowRight')||keys.has('KeyD'),
      ap:action,swapTo:pick,pdown:finger!==null,px:x};
    action=false;pick=undefined;return inp;
  };
  function openPoster(){
    release();poster=true;noticeUntil=0;
    speak('Xưởng poster. Trái, phải đổi người. Lên, xuống đổi nền. C đổi câu, D đổi danh hiệu, V tự viết, T ký tên, R trộn, S lưu ảnh, Esc đóng.');
    refresh();
  }
  function closePoster(){
    poster=false;noticeUntil=0;
    if(panel)speak(panel.items[panel.focus][0]);else return select(n);
    refresh();
  }
  function ask(kind){
    if(typeof window.prompt!=='function')return;
    const v=kind==='name'?window.prompt('Ký tên lên poster (tối đa 14 chữ):',studio.state.name):window.prompt('Viết câu của bạn (tối đa 60 chữ):',studio.state.own||studio.state.draft);
    keys.clear();
    if(v===null||v===undefined)return;
    if(kind==='name')studio.setName(v);else studio.setQuote(v);
  }
  function tapPoster(u,v){
    if(v>=303){
      if(u<41)studio.shuffle();else if(u<86)ask('name');else if(u<149)return savePhoto();else return closePoster();
    }else if(v<80)studio.rank();
    else if(v<232)u<56&&v>205?studio.sky():studio.who();
    else if(v<284){
      // Chạm vào câu tự viết là để sửa. Chỉ nút Đổi câu mới thay bằng câu có sẵn.
      if(v<248?u>132:studio.state.own)ask('quote');else studio.quote();
    }
    else ask('name');
    E.sfx('swap');refresh();
  }
  function start(retry=false){
    release();if(!retry)G.select(n);
    mode='game';panel=null;lastPhase='';E.mode='play';E.reset();E.prepareMusic([2,3,4]);
    sync();G.draw(E);refresh();
  }
  function dialog(kind,items){
    release();E.volume(kind==='pause'?.15:.26);mode=kind;panel={kind,items,focus:0};
    speak((kind==='pause'?'Tạm dừng':kind==='won'?G.winText:'Mất sóng')+'. '+items[0][0]);
    refresh();
  }
  function resume(){
    release();mode='game';panel=null;E.volume(G.s.phase==='play'||G.s.phase==='intro'?.45:.25);
    lastPhase='';sync();G.draw(E);refresh();
  }
  function pause(){
    if(mode==='pause')return resume();
    if(mode!=='game'||E.dead)return;
    const items=[['Tiếp tục',resume],['Chơi từ đầu',()=>start()],['Về chọn truyện',home]];
    if(canFull)items.splice(1,0,[fullLabel(),toggleFull]);
    dialog('pause',items);
  }
  function toggle(blocked){
    if(muted||!blocked)muted=E.toggleMute();
    if(!muted)E.sfx('coin');
    if(mode==='game')G.draw(E);
    refresh();
  }
  E.results=()=>{
    if(E.won){cleared.add(n);try{localStorage.setItem('h7-clear-'+n,'1');}catch{}}
    const items=E.won?[
      [n===order.at(-1)?'Về chọn truyện':n===6?'Chơi bảy truyện':'Truyện tiếp theo',()=>{if(n===order.at(-1))home();else{select(n===6?1:order[place(n)]);start();}}],
      ['Làm poster khoe',openPoster],
      ['Chơi lại từ đầu',()=>start()]
    ]:[['Thử lại màn '+G.s.st.stage,()=>start(true)],['Chơi từ đầu',()=>start()]];
    if(E.won)items.push([G.highlight?'Khoảnh khắc của bạn':'Xem lại ảnh',()=>showPhoto(G.highlight?album()-1:0)]);
    if(n!==order.at(-1)||!E.won)items.push(['Về chọn truyện',home]);
    E.sfx(E.won?'wifi':'hurt');dialog(E.won?'won':'lost',items);
  };
  const celebrating=()=>G.s.phase==='party'||G.celebrating();
  function skip(){
    if(mode!=='game'||E.dead||(G.s.phase!=='cut'&&G.s.phase!=='cinema'&&!celebrating()))return;
    release();G.skip();sync();G.draw(E);refresh();
  }
  window.addEventListener('keydown',e=>{
    const k=e.code;
    if(e.ctrlKey||e.metaKey||e.altKey)return;
    const go=k==='Space'||k==='Enter';
    const shift=k==='ArrowUp'||k==='ArrowLeft'?-1:k==='ArrowDown'||k==='ArrowRight'?1:0;
    if(shift||go)e.preventDefault();
    if(e.repeat)return;
    if(sheet){if(k==='Escape')closeSheet();return;}
    const blocked=E.audioBlocked();E.theme();
    if(k==='KeyM')return toggle(blocked);
    if(k==='KeyZ')return toggleFull();
    if(poster){
      if(k==='ArrowLeft'||k==='ArrowRight'){for(let i=k==='ArrowLeft'?studio.cast.length-1:1;i--;)studio.who();}
      else if(shift)studio.sky();
      else if(k==='KeyC')studio.quote();else if(k==='KeyD')studio.rank();else if(k==='KeyR')studio.shuffle();
      else if(k==='KeyV')ask('quote');else if(k==='KeyT')ask('name');
      else if(k==='KeyS'||go)return savePhoto();
      else if(k==='Escape'||k==='KeyP')return closePoster();
      return refresh();
    }
    if(gallery>=0){
      if(shift)return showPhoto(gallery+shift);
      if(k==='KeyS'||go)return savePhoto();
      if(k==='Escape'||k==='KeyP')closePhotos();
      return;
    }
    if(k==='KeyS'&&mode==='game'&&!E.dead&&(G.s.phase==='play'||celebrating()||G.moment()>=0))return savePhoto();
    if(k==='Escape'||k==='KeyP')return pause();
    if(mode==='menu'){
      if(k==='KeyG'&&cleared.has(n))return showPhoto(0);
      if(k==='KeyO')return openPoster();
      if(shift)select(n===6?(shift>0?1:order.at(-1)):order[(place(n)-1+shift+order.length)%order.length]);
      if(/^Digit[1-7]$/.test(k))select(order[Number(k.slice(-1))-1]);
      if(k==='Digit0')select(6);
      if(go)start();
      return;
    }
    if(panel){
      if(shift){
        const count=panel.items.length;
        panel.focus=(panel.focus+shift+count)%count;
        speak(panel.items[panel.focus][0]);refresh();
      }
      if(go)panel.items[panel.focus][1]();
      return;
    }
    if(E.dead)return;
    if(k==='KeyF')return skip();
    if(G.s.phase==='play'&&/^Digit[1-4]$/.test(k)){pick=Number(k.slice(-1))-1;return;}
    keys.add(k);if(go)action=true;
  });
  window.addEventListener('keyup',e=>keys.delete(e.code));
  function point(e){
    const b=cv.getBoundingClientRect();
    return [((e.clientX-b.left)*cv.width/b.width-left)*E.worldWidth/E.W,
      ((e.clientY-b.top)*cv.height/b.height-top)*E.worldHeight/E.H];
  }
  cv.addEventListener('pointerdown',e=>{
    e.preventDefault();
    const [u,v]=point(e),blocked=E.audioBlocked();E.theme();
    if(u<0||u>=E.worldWidth||v<0)return;
    if(v>=E.worldHeight){
      if(pad)beginDrag(e,u);
      return;
    }
    if(poster)return tapPoster(u,v);
    if(gallery>=0){
      if(v<21&&u>132)return u>=158?closePhotos():toggle(blocked);
      if(v>=294&&u>=48&&u<132)return savePhoto();
      return showPhoto(gallery+(u<90?-1:1));
    }
    if(mode==='menu'){
      const edge=canFull?46:52;
      if(canFull&&u>=129&&u<153&&v>=29&&v<55)return toggleFull();
      if(cleared.has(n)&&u>=edge&&u<148&&v>=29&&v<55&&!blocked)return showPhoto(0);
      if(u<edge&&v>=29&&v<55)return select(n===6?1:6);
      if(u>=150&&v>=29&&v<55)return toggle(blocked);
      if(n===6&&v>=244&&v<282)return select(1);
      if(n!==6&&v>=187&&v<285){
        const id=order[Math.min(order.length-1,Math.floor((v-187)/14))];
        if(id===n)start();else select(id);
      }else if(v>=285)n!==6&&u>=122?openPoster():start();
      return;
    }
    if(panel){
      if(u>=132&&v<42)return toggle(blocked);
      const tight=panel.items.length>4,i=Math.floor((v-(tight?178:184))/(tight?25:30));
      if(u>=6&&u<174&&i>=0&&i<panel.items.length)panel.items[i][1]();
      return;
    }
    if(E.dead)return;
    if(v<20&&u>=134)return u>=158?pause():toggle(blocked);
    if(celebrating())return v>=295&&u>=59&&u<126?savePhoto():skip();
    if(G.s.phase==='play'&&v<20&&u>=46&&u<69)return savePhoto();
    if(G.s.phase==='cinema'){if(v>=295&&u<=56)skip();else action=true;return;}
    if(G.s.phase==='cut'&&v>=295){
      if(u<=56)return skip();
      if(G.moment()>=0&&u<126)return savePhoto();
    }
    if(G.s.phase==='cut'||G.s.phase==='return'||G.s.phase==='intro'||v<160){
      action=true;return;
    }
    if(v>=301&&u<109&&G.s.phase==='play'&&!(n===1&&G.s.st.stage===4)){
      pick=Math.min(3,Math.max(0,Math.floor((u-4)/26)));return;
    }
    beginDrag(e,u);
  });
  function beginDrag(e,u){
    if(finger!==null)return;
    finger=e.pointerId;x=u;cv.setPointerCapture?.(finger);
  }
  cv.addEventListener('pointerdown',()=>{tapping=false;});
  cv.addEventListener('pointerup',()=>{if(E.audioBlocked())E.theme();});
  cv.addEventListener('pointermove',e=>{if(e.pointerId===finger)x=point(e)[0];});
  for(const event of ['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(event,e=>{
    if(e.pointerId===finger)finger=null;
  });
  function lostFocus(){release();if(mode==='game'&&!E.dead)pause();}
  window.addEventListener('blur',lostFocus);
  // Thoát toàn màn hình giữa trận (phím Esc, vuốt cạnh) thì tạm dừng để không thua oan.
  for(const event of ['fullscreenchange','webkitfullscreenchange'])document.addEventListener(event,()=>{
    if(!isFull())lostFocus();
    const item=panel?.items.find(i=>i[1]===toggleFull);
    if(item)item[0]=fullLabel();
    refresh();
  });
  document.addEventListener('visibilitychange',()=>{
    if(document.hidden)lostFocus();
    E.holdAudio(!!document.hidden);
    if(!document.hidden)E.theme();
  });
  function sync(){
    const s=G.s,mark=s.phase+'/'+s.step+'/'+s.li+'/'+!!celebrating();
    if(lastPhase===mark)return;
    lastPhase=mark;noticeUntil=0;
    if(s.phase!=='play')finger=null;
    if(celebrating())return speak('Ăn mừng. S lưu ảnh. F bỏ qua.');
    speak(s.phase==='cinema'?'Đoạn mở màn. Phím F để bỏ qua.':s.phase==='cut'?s.lines[s.li][1]:G.title+'. '+s.st.goal);
  }
  let last=performance.now(),acc=0,paint=0;
  function loop(now){
    const dt=Math.min(90,now-last);last=now;
    if(mode!=='game'){
      if(now-paint>=55){motion+=3;refresh();paint=now;}
    }else{
      acc+=dt;let frames=0;
      while(acc>=1000/60&&frames<5&&mode==='game'){E.tick();acc-=1000/60;frames++;}
      if(frames){sync();refresh();}
    }
    requestAnimationFrame(loop);
  }
  const bounds=cv.getBoundingClientRect();
  resize(bounds.width,bounds.height);
  if(window.ResizeObserver)new ResizeObserver(([{contentRect:r}])=>resize(r.width,r.height)).observe(cv);
  else window.addEventListener('resize',()=>{
    const r=cv.getBoundingClientRect();resize(r.width,r.height);
  });
  E.holdAudio(!!document.hidden);select(n);requestAnimationFrame(loop);E.theme(false);E.prepareMusic([1,2,3]);
})(globalThis.E,globalThis.H7,globalThis.H7_START);
