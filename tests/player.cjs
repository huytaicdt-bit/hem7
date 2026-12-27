// Kiểm tra sự kiện của gói HTML bằng thiết bị mô phỏng.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
class Target{
  constructor(){this.listeners={};}
  setAttribute(k,v){this[k]=v}
  addEventListener(k,fn){(this.listeners[k]??=[]).push(fn)}
  emit(k,o){for(const f of this.listeners[k]||[])f({...o,preventDefault(){}})}
  getContext(){return {
    createImageData:(x,y)=>({data:new Uint8ClampedArray(x*y*4)}),
    fillRect(){},
    putImageData(img,x,y){assert.equal(img.data.length,360*640*4);cv.origin=[x,y];}
  }}
  getBoundingClientRect(){return {width:360,height:640,left:315,top:40}}
}
let time=0,raf;
const sources=[],downloads=[];
let active=null;
class Audio{
  constructor(){this.state='running';}
  get currentTime(){return time/1000;}
  createGain(){
    return {gain:{value:1,cancelScheduledValues(){},setValueAtTime(v){this.value=v;},linearRampToValueAtTime(v){this.value=v;}},connect(){}};
  }
  createBuffer(n,s,sr){return {duration:s/sr,getChannelData:()=>new Float32Array(s)}}
  createBufferSource(){
    return {connect(){},start(now,offset){
      if(this.loop){assert(offset>=0&&offset<this.buffer.duration);sources.push({now,offset});active=this;}
    },stop(){this.stopped=true;}};
  }
}
const html=fs.readFileSync(path.join(__dirname,'..','dist','index.html'),'utf8');
const cv=new Target(),document=Object.assign(new Target(),{getElementById:k=>k==='c'?cv:null});
let exported;
document.createElement=kind=>{
  if(kind==='a')return {click(){assert(this.href.startsWith('data:image/png'));downloads.push(this.download);}};
  assert.equal(kind,'canvas');
  return {
    getContext(){return {
      ...cv.getContext(),
      putImageData(img){exported=new Uint32Array(img.data.buffer);},
      drawImage(src,x,y,w,h){
        assert.equal(this.imageSmoothingEnabled,false);
        assert.deepEqual([src.width,src.height,x,y,w,h],[360,640,0,0,1080,1920]);
      }
    };},
    toDataURL(fmt){assert.equal(fmt,'image/png');return 'data:image/png;base64,mock';}
  };
};
const data={};
const ctx=Object.assign(new Target(),{document,localStorage:{getItem:k=>data[k],setItem:(k,v)=>data[k]=v},performance:{now:()=>0},AudioContext:Audio,requestAnimationFrame:fn=>raf=fn});
ctx.window=ctx;
vm.runInNewContext(html.match(/<script>([\s\S]+?)<\/script>/)[1],ctx);
const {E}=ctx,G=E.game;
function tick(n=1){for(let i=0;i<n;i++)raf(time+=17);}
function press(x,y){cv.emit('pointerdown',{clientX:315+x*2,clientY:40+y*2,pointerId:1});}
function key(code){ctx.emit('keydown',{code});ctx.emit('keyup',{code});}
assert(active&&!active.stopped,'waiting screen must start playback');
const titleMusic=active;
assert.equal(G.episode,8);key('ArrowDown');assert.equal(G.episode,1);
function viewport(width,height){
  cv.getBoundingClientRect=()=>({width,height,left:315,top:40});
  ctx.emit('resize');
}
for(const [w,h,left,top] of [[1080,2160,0,40],[1080,2340,0,70],[1080,2400,0,80],[768,1024,60,0],[1200,1920,20,0]]){
  viewport(w,h);
  assert.deepEqual(cv.origin,[left,top]);
  assert.equal(cv.width*h,cv.height*w);
  press(5,5);
  assert.equal(G.episode,1);
  const scale=w/cv.width;
  for(const [row,id] of [[1,2],[0,1]]){
    press((left+108)*scale/2,(top+392+row*32)*scale/2);
    assert.equal(G.episode,id);
  }
}
viewport(360,640);
// Ngày Hết Pin và truyện búa sấm có nhạc riêng. Năm truyện còn lại chung một bản nên lật qua lại nhạc không được ngắt.
assert.notEqual(titleMusic,active);const shared=active;
key('ArrowDown');assert.equal(G.episode,2);assert.equal(shared,active);assert(!active.stopped);
key('ArrowUp');key('ArrowUp');assert.equal(G.episode,8);const own=active;
key('KeyO');key('KeyR');key('Escape');assert(cv['aria-label'].includes('Dùng phím'));
assert.equal(own,active);
document.hidden=true;document.emit('visibilitychange');assert(active.stopped);
document.hidden=false;document.emit('visibilitychange');assert(!active.stopped);
const order=[1,2,3,4,5,7,8],only=process.argv.find(a=>a.startsWith('--only='));
const wanted=only?only.slice(7).split(',').map(Number):[2,3,4,5,1,7,8,6];
let photoCount=0;
for(const n of wanted){
  if(G.episode===6)press(90,262);
  if(n===6)press(20,40);else if(G.episode!==n)press(54,194+order.indexOf(n)*14);assert.equal(G.episode,n);
  press(60,297);tick(12);
  if(n===7){
    assert.equal(G.s.phase,'cinema');tick(20);const at=G.s.t;press(90,150);tick(2);assert(G.s.t>at+20,'chạm để qua cảnh kế');
    press(20,307);tick(2);
  }
  assert.equal(G.s.phase,'cut');
  assert.equal(E.scoreMusic.mix,n===8?'bua1':n===7?'pin1':'original');
  press(95,159);tick();
  press(30,307);tick(148);assert.equal(G.s.phase,'play');
  viewport(360,800);
  press(42,380);
  const drag=E.input();
  assert(drag.pdown&&drag.px===42&&drag.swapTo===undefined);
  viewport(360,640);assert(!E.input().pdown);
  ctx.emit('keydown',{code:'ArrowRight'});tick(12);assert(G.s.x>90);ctx.emit('keyup',{code:'ArrowRight'});
  const x=G.s.x;press(25,250);tick(10);assert(G.s.x<x);
  cv.emit('pointerup',{pointerId:1});
  press(57,9);assert(downloads.at(-1).startsWith('hem7-'+n+'-tran-'));
  press(146,8);assert(active.stopped);
  press(146,8);assert(!active.stopped);
  press(167,8);assert(!active.stopped);const freeze=G.s.t;tick(5);assert.equal(G.s.t,freeze);
  press(90,198);tick(4);assert(G.s.t>freeze);
  G.s.kills=20;tick(33);
  assert(cv['aria-label'].includes('Ăn mừng'));
  const prior=downloads.length;
  press(90,307);assert.equal(downloads.length,prior+1);assert(G.celebrating());
  E.frame--;G.draw(E);E.frame++;
  assert(exported.every((pixel,k)=>pixel===E.buf[k]),'Ảnh ăn mừng dính nút điều khiển');
  key('KeyF');assert.equal(G.s.step,2);
  G.enter(9);G.skip();tick(3);assert.equal(G.s.phase,'party');
  key('KeyS');assert.equal(downloads.length,prior+2);
  G.enter(3);tick(1);assert.equal(E.scoreMusic.mix,n===8?'bua2':n===7?'pin2':'tower');
  Object.assign(G.s,{phase:'play',t:12,h:2});G.stageWin();tick(3);
  press(20,307);assert.equal(G.s.step,4);
  G.enter(5);tick(1);assert.equal(E.scoreMusic.mix,n===8?'bua3':n===7?'pin3':'boss');
  G.s.phase='play';press(43,312);tick(2);assert.equal(G.s.h,1);
  key('Digit4');tick(2);assert.equal(G.s.h,3);
  for(let i=0;i<G.frames.length;i++){photoCount++;
    const [step,li]=G.frames[i];
    G.enter(step);if(G.s.phase==='cinema')press(20,307);G.s.li=li;G.sound();tick(7);
    const current=G.s.li;
    press(90,306);assert.equal(G.s.li,current);
    assert.equal(downloads.at(-1),'hem7-'+n+'-anh-'+(i+1)+'.png');
    assert(!active.stopped);
    E.frame--;G.drawPhoto(i);E.frame++;
    assert(exported.every((pixel,k)=>pixel===E.buf[k]),'raw pixels differ at '+n+'/'+i);
  }
  G.enter(7);tick(1);assert.equal(E.scoreMusic.mix,['','relay','twin','live','tape','home','twin','pin4','bua4'][n]);
  E.over(110,false);tick(54);assert(cv['aria-label'].includes('Mất sóng'));
  key('Enter');tick(2);assert.equal(G.s.step,7);assert.equal(G.s.phase,'intro');
  E.over(250,true);tick(54);assert(cv['aria-label'].includes(G.winText));
  assert(!active.stopped);
  // Poster: đổi người, ký tên, lưu, rồi đóng để về lại bảng kết quả.
  const item=i=>press(90,n===8?198+i*30:192+i*25);
  item(1);press(90,150);ctx.prompt=()=>'Tư Mập';press(60,308);key('KeyC');key('ArrowDown');press(110,308);
  assert(/^hem7-poster-\d+\.png$/.test(downloads.at(-1)));assert.equal(data['h7-ten'],'TƯ MẬP');
  tick(1);press(160,308);assert(cv['aria-label'].length>3);
  item(3);press(156,305);key('KeyS');
  assert.equal(downloads.at(-1),'hem7-'+n+'-anh-2.png');
  press(169,9);
  item(n===8?0:4);
  assert(cv['aria-label'].includes('Dùng phím'));
}
assert(sources.some(s=>s.offset>.5));
const last=wanted.at(-1);
key('KeyG');key('ArrowLeft');key('KeyS');assert.equal(downloads.at(-1),'hem7-'+last+'-anh-'+G.frames.length+'.png');key('Escape');
class GatedAudio extends Audio {
  constructor(){super();this.state='suspended';}
  resume(){this.state='running';this.onstatechange();return Promise.resolve();}
}
const gated=new Target(),cv2=new Target();
Object.assign(gated,{document:Object.assign(new Target(),{getElementById:()=>cv2}),performance:ctx.performance,AudioContext:GatedAudio,requestAnimationFrame(){}});
gated.window=gated;
const count=sources.length;
vm.runInNewContext(html.match(/<script>([\s\S]+?)<\/script>/)[1],gated);
assert.equal(sources.length,count);
cv2.emit('pointerdown',{clientX:315+2*165,clientY:40+2*40,pointerId:7});
assert.equal(sources.length,count+1);assert(!active.stopped);
console.log('PASS: title, gesture unlock, background tab, '+photoCount+' unobstructed photo buffers, gallery and battle capture');
console.log('PASS: single canvas, keyboard, aligned touch targets, mute, pause, retry, results, menu, stage changes and synchronized playback');
