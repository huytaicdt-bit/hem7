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
    putImageData(img){assert.equal(img.data.length,360*640*4);}
  }}
  getBoundingClientRect(){return {width:360,height:640,left:315,top:40}}
}
let time=0,raf;
const sources=[];
class Audio{
  get currentTime(){return time/1000;}
  createGain(){
    return {gain:{value:1,cancelScheduledValues(){},setValueAtTime(v){this.value=v;},linearRampToValueAtTime(v){this.value=v;}},connect(){}};
  }
  createBuffer(n,s,sr){return {duration:s/sr,getChannelData:()=>new Float32Array(s)}}
  createBufferSource(){
    return {connect(){},start(now,offset){
      if(this.loop){assert(offset>=0&&offset<this.buffer.duration);sources.push({now,offset});}
    },stop(){this.stopped=true;}};
  }
}
const html=fs.readFileSync(path.join(__dirname,'..','index.html'),'utf8');
const cv=new Target(),document=Object.assign(new Target(),{getElementById:k=>k==='c'?cv:null});
const data={};
const ctx=Object.assign(new Target(),{document,localStorage:{getItem:k=>data[k],setItem:(k,v)=>data[k]=v},performance:{now:()=>0},AudioContext:Audio,requestAnimationFrame:fn=>raf=fn});
ctx.window=ctx;
vm.runInNewContext(html.match(/<script>([\s\S]+?)<\/script>/)[1],ctx);
const {E}=ctx,G=E.game;
function tick(n=1){for(let i=0;i<n;i++)raf(time+=17);}
function press(x,y){cv.emit('pointerdown',{clientX:315+x*2,clientY:40+y*2,pointerId:1});}
function key(code){ctx.emit('keydown',{code});ctx.emit('keyup',{code});}
key('ArrowDown');assert.equal(G.episode,2);key('ArrowUp');
for(const n of [2,3,4,5,1,6]){
  if(n===6)press(20,40);else press(54,198+(n-1)*19);assert.equal(G.episode,n);
  press(90,295);tick(12);assert.equal(G.s.phase,'cut');
  assert.equal(E.scoreMusic.mix,'original');
  press(95,159);tick();
  press(30,307);tick(124);assert.equal(G.s.phase,'play');
  ctx.emit('keydown',{code:'ArrowRight'});tick(12);assert(G.s.x>90);ctx.emit('keyup',{code:'ArrowRight'});
  const x=G.s.x;press(25,250);tick(10);assert(G.s.x<x);
  cv.emit('pointerup',{pointerId:1});
  press(146,8);press(146,8);
  press(167,8);const freeze=G.s.t;tick(5);assert.equal(G.s.t,freeze);
  press(90,198);tick(4);assert(G.s.t>freeze);
  G.enter(3);tick(1);assert.equal(E.scoreMusic.mix,'tower');
  G.enter(5);tick(1);assert.equal(E.scoreMusic.mix,'boss');
  G.enter(7);tick(1);assert.equal(E.scoreMusic.mix,['','relay','twin','live','tape','home','twin'][n]);
  E.over(110,false);tick(54);assert(cv['aria-label'].includes('Mất sóng'));
  key('Enter');tick(2);assert.equal(G.s.step,7);assert.equal(G.s.phase,'intro');
  E.over(250,true);tick(54);assert(cv['aria-label'].includes(G.winText));
  press(90,n===5?198:258);
  assert(cv['aria-label'].includes('Dùng phím'));
}
assert(sources.some(s=>s.offset>.5));
console.log('PASS: single canvas, keyboard, aligned touch targets, mute, pause, retry, results, menu, stage changes and synchronized playback');
