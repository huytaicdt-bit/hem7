(function(E,stories,initial){
  'use strict';
  const G=E.game,cv=document.getElementById('c'),ctx=cv.getContext('2d',{alpha:false});
  ctx.imageSmoothingEnabled=false;
  const pixels=new Uint8ClampedArray(E.buf.buffer),image=ctx.createImageData(E.W,E.H);
  const ui=globalThis.H7UI(E,stories),keys=new Set(),cleared=new Set();
  let mode='menu',n=initial,muted=false,panel=null,lastPhase='',motion=0;
  let finger=null,x=90,action=false;
  try{for(let i=1;i<=6;i++)if(localStorage.getItem('h7-clear-'+i))cleared.add(i);}catch{}
  const speak=str=>cv.setAttribute('aria-label',str);
  function release(){action=false;finger=null;keys.clear();}
  function present(){
    image.data.set(pixels);ctx.putImageData(image,0,0);
  }
  function refresh(){
    if(mode==='menu')ui.menu(motion,cleared,muted);
    else if(panel)ui.modal(panel,motion,muted);
    else ui.hud(muted);
    present();
  }
  function select(id){
    n=id;G.select(n);E.loadBest();
    speak((n===6?'Bản gốc':'Truyện '+n)+'. '+G.title+'. '+stories[n].hook+' Dùng phím mũi tên để chọn, Enter để chơi.');
    refresh();
  }
  function home(){
    release();E.music(false);E.holdAudio(false);E.mode='title';
    mode='menu';panel=null;select(n);
  }
  E.input=()=>{
    const inp={l:keys.has('ArrowLeft')||keys.has('KeyA'),r:keys.has('ArrowRight')||keys.has('KeyD'),
      ap:action,pdown:finger!==null,px:x};
    action=false;return inp;
  };
  function start(retry=false){
    release();if(!retry)G.select(n);
    mode='game';panel=null;lastPhase='';E.mode='play';E.theme();E.reset();E.prepareMusic([4]);
    sync();G.draw(E);refresh();
  }
  function dialog(kind,items){
    release();E.holdAudio(true);mode=kind;panel={kind,items,focus:0};
    speak((kind==='pause'?'Tạm dừng':kind==='won'?G.winText:'Mất sóng')+'. '+items[0][0]);
    refresh();
  }
  function resume(){
    release();mode='game';panel=null;E.holdAudio(false);
    lastPhase='';sync();G.draw(E);refresh();
  }
  function pause(){
    if(mode==='pause')return resume();
    if(mode!=='game'||E.dead)return;
    dialog('pause',[['Tiếp tục',resume],['Chơi từ đầu',()=>start()],['Về chọn truyện',home]]);
  }
  function toggle(){
    muted=E.toggleMute();refresh();
  }
  E.results=()=>{
    if(E.won){cleared.add(n);try{localStorage.setItem('h7-clear-'+n,'1');}catch{}}
    const items=E.won?[
      [n===5?'Về chọn truyện':n===6?'Chơi năm truyện':'Truyện tiếp theo',()=>{if(n===5)home();else{select(n===6?1:n+1);start();}}],
      ['Chơi lại từ đầu',()=>start()]
    ]:[['Thử lại màn '+G.s.st.stage,()=>start(true)],['Chơi từ đầu',()=>start()]];
    if(n!==5||!E.won)items.push(['Về chọn truyện',home]);
    E.music(false);dialog(E.won?'won':'lost',items);
  };
  function skip(){
    if(mode!=='game'||E.dead||G.s.phase!=='cut')return;
    release();G.skip();sync();G.draw(E);refresh();
  }
  window.addEventListener('keydown',e=>{
    const k=e.code;
    if(e.ctrlKey||e.metaKey||e.altKey)return;
    const go=k==='Space'||k==='Enter';
    const shift=k==='ArrowUp'||k==='ArrowLeft'?-1:k==='ArrowDown'||k==='ArrowRight'?1:0;
    if(shift||go)e.preventDefault();
    if(e.repeat)return;
    if(k==='KeyM')return toggle();
    if(k==='Escape'||k==='KeyP')return pause();
    if(mode==='menu'){
      if(shift)select(n===6?(shift>0?1:5):(n-1+shift+5)%5+1);
      if(/^Digit[1-6]$/.test(k))select(Number(k.slice(-1)));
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
    keys.add(k);if(go)action=true;
  });
  window.addEventListener('keyup',e=>keys.delete(e.code));
  function point(e){
    const b=cv.getBoundingClientRect();
    return [(e.clientX-b.left)*E.worldWidth/b.width,(e.clientY-b.top)*E.worldHeight/b.height];
  }
  cv.addEventListener('pointerdown',e=>{
    e.preventDefault();
    const [u,v]=point(e);
    if(mode==='menu'){
      if(u<52&&v>=29&&v<55)return select(n===6?1:6);
      if(u>=150&&v>=29&&v<55)return toggle();
      if(n===6&&v>=244&&v<282)return select(1);
      if(n!==6&&v>=188&&v<284){
        const id=Math.min(5,Math.floor((v-188)/19)+1);
        if(id===n)start();else select(id);
      }else if(v>=284)start();
      return;
    }
    if(panel){
      if(u>=132&&v<42)return toggle();
      const i=Math.floor((v-184)/30);
      if(u>=6&&u<174&&i>=0&&i<panel.items.length)panel.items[i][1]();
      return;
    }
    if(E.dead)return;
    if(v<20&&u>=134)return u>=158?pause():toggle();
    if(G.s.phase==='cut'&&u<=56&&v>=295)return skip();
    if(G.s.phase==='cut'||G.s.phase==='return'||G.s.phase==='intro'||v<160){
      action=true;return;
    }
    if(finger!==null)return;
    finger=e.pointerId;x=u;cv.setPointerCapture?.(finger);
  });
  cv.addEventListener('pointermove',e=>{if(e.pointerId===finger)x=point(e)[0];});
  for(const event of ['pointerup','pointercancel','lostpointercapture'])cv.addEventListener(event,e=>{
    if(e.pointerId===finger)finger=null;
  });
  function lostFocus(){release();if(mode==='game'&&!E.dead)pause();}
  window.addEventListener('blur',lostFocus);
  document.addEventListener('visibilitychange',()=>{if(document.hidden)lostFocus();});
  function sync(){
    const s=G.s,mark=s.phase+'/'+s.step+'/'+s.li;
    if(lastPhase===mark)return;
    lastPhase=mark;
    if(s.phase!=='play')finger=null;
    speak(s.phase==='cut'?s.lines[s.li][1]:G.title+'. '+s.st.goal);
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
  select(n);requestAnimationFrame(loop);E.prepareMusic([1,2,3]);
})(globalThis.E,globalThis.H7,globalThis.H7_START);
