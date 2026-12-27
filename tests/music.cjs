// Có luồng phụ thì không bản nhạc nào được soạn trên luồng chính, kể cả khi đổi truyện liên tục.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const html=fs.readFileSync(path.join(__dirname,'..','dist','index.html'),'utf8'),listeners={};
let raf,time=0,main=0;const jobs=[],started=[];
const node=()=>({gain:{value:1,cancelScheduledValues(){},setValueAtTime(){},linearRampToValueAtTime(){}},connect(){}});
class Audio{constructor(){this.state='running';}get currentTime(){return time/1000;}createGain(){return node();}
  createBuffer(c,n,sr){return {duration:n/sr,getChannelData:()=>new Float32Array(n)};}
  createBufferSource(){return {connect(){},start(){if(this.loop)started.push(this.buffer.duration);},stop(){}};}}
class Worker{postMessage(score){jobs.push({score,done:()=>this.onmessage({data:{mix:score.mix,pcm:new Float32Array(44100)}})});}terminate(){}}
const cv={setAttribute(){},addEventListener(){},getBoundingClientRect:()=>({width:360,height:640,left:0,top:0}),getContext:()=>({createImageData:(x,y)=>({data:new Uint8ClampedArray(x*y*4)}),putImageData(){}})};
const ctx={document:{getElementById:()=>cv,createElement:()=>cv,addEventListener(){}},localStorage:{getItem(){},setItem(){}},performance:{now:()=>time},AudioContext:Audio,Worker,Blob:class{},URL:{createObjectURL:()=>'',revokeObjectURL(){}},
  requestAnimationFrame:f=>raf=f,addEventListener:(k,f)=>(listeners[k]??=[]).push(f)};
ctx.window=ctx;vm.runInNewContext(html.match(/<script>([\s\S]+?)<\/script>/)[1],ctx);
const E=ctx.E,compose=E.compose;E.compose=(...a)=>{main++;return compose(...a);};
const key=code=>{for(const k of ['keydown','keyup'])for(const f of listeners[k])f({code,preventDefault(){}});},flush=()=>{while(jobs.length)jobs.shift().done();};
const tick=n=>{while(n--)raf(time+=17);};
flush();const first=started.length;assert(first>0,'nhạc màn chờ phải tự nối vào khi dựng xong');
key('ArrowDown');assert.equal(main,0);flush();assert(started.length>first,'đổi truyện phải đổi nhạc');
key('Enter');flush();tick(3);
for(const step of [1,3,5,7]){E.game.enter(step);tick(2);flush();tick(1);}
key('Escape');key('ArrowDown');key('ArrowDown');key('Enter');key('ArrowUp');key('Enter');flush();tick(2);
for(const step of [1,3,5,7]){E.game.enter(step);tick(2);flush();}
assert.equal(main,0,'có bản nhạc bị soạn trên luồng chính');
console.log('PASS',started.length,'lần nối nhạc, không lần nào soạn trên luồng chính.');
