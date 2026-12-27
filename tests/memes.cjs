// Chạy với mã game thật, kể cả va chạm, âm thanh và chuyển cảnh.
const assert=require('node:assert/strict');
require('../scripts/load.cjs');
const G=E.game;
E.mode='play';E.input=()=>({});
function play(stage,h=0){
  G.select(7);E.reset(19);G.enter(stage*2-1);
  return Object.assign(G.s,{phase:'play',t:100,h,inv:0,cd:120,swapT:0});
}
function hit(s){
  s.inv=0;s.eb.push({x:s.x,y:264,vx:0,vy:0});E.tick();
}
let s=play(1);s.kills=20;E.tick();
assert.equal(s.reaction?.id,'siu','Hạ con bọ cuối phải khởi động cảnh Siu');
const score=s.score;
for(let t=0;t<125;t++)E.tick();
assert.equal(s.score,score);assert.equal(s.step,1);
assert.equal(E.events.filter(e=>e.n==='siu').length,1);
G.skip();assert.equal(s.step,2);assert.equal(s.phase,'cut');
for(const [h,id] of ['siu','cook','drift'].entries()){
  s=play(2,h);G.stageWin();assert.equal(s.reaction.id,id);
  for(let t=0;t<190&&s.phase==='play';t++)E.tick();
  assert.equal(s.step,4);
}
for(const [h,id] of ['rage','flip','horn','fine'].entries()){
  s=play(3,h);s.bars=2;hit(s);assert.equal(s.reaction.id,id);
  G.update(E,{r:true});assert(s.x>90,'Phải điều khiển được trong lúc tức giận');
  hit(s);assert.equal(s.reaction.id,'respect');assert(!s.shield);
  hit(s);assert(E.dead&&!E.won);assert(['elastic','facepalm'].includes(s.reaction.id));
  E.reset(22);assert(!G.s.reaction);assert.equal(G.s.step,5);
}
s=play(3);s.boss={x:60,y:40,t:5,max:238,hp:32};E.tick();
assert.equal(s.reaction.id,'tantrum');
G.stageWin();assert(!s.reaction,'Nhường chỗ cho cảnh lộ mặt trùm');
s=play(3);s.boss={x:60,y:40,t:5,max:238,hp:132};s.ult=71;
E.tick();assert.equal(s.reaction.id,'cinema');
s=play(4);s.money=95;s.coins=[{x:10,y:288,v:5}];E.tick();
assert.equal(s.reaction.id,'rain');
G.enter(9);G.skip();assert.equal(s.reaction.id,'party');assert(!E.dead);
G.skip();assert(E.dead&&E.won);
const lastEvent=E.events.length;
for(let i=0;i<40;i++)G.update(E,{});
assert.equal(E.events.length,lastEvent,'Không hô tiếp sau khi bỏ qua ăn mừng');
const M=G.memes;
// Chữ trong câu meme phải đọc được ở cả khung dọc và bảng nhỏ trong trận.
for(const [id,title] of Object.entries({
  cook:'LET HER COOK',drift:'DEAL WITH IT',cinema:'ABSOLUTE CINEMA',
  tea:'THIS IS FINE.',flip:'(╯°□°)╯︵ ┻━┻',elastic:'CÒN CÁI NỊT'
})){
  assert.equal(M.clips[id].title,title);
  assert(E.textW(title)<=104,id);
  for(const ch of title)assert(E.compact(ch,10,10,'#fff',1),'Thiếu ký tự '+ch);
}
for(const id of ['siu','crowd']){
  const pcm=E.synth(G.sfx[id]);
  assert(pcm.every(n=>Number.isFinite(n)&&Math.abs(n)<=1)&&pcm.some(n=>Math.abs(n)>.1));
}
M.draw('blink',14);
let eyes=0;
for(let y=125;y<155;y++)for(let x=61;x<119;x++)eyes+=E.buf[y*720+x*2]===E.C('#fff7da');
assert(eyes>140,'Mắt phải nằm trên mặt Vua Hết Pin');
G.select(6);M.draw('blink',14);
let redEyes=0;
for(let y=137;y<148;y++)for(let x=66;x<115;x++){
  const pixel=E.buf[y*720+x*2];
  if((pixel&255)>180&&(pixel>>8&255)<130)redEyes++;
}
assert(redEyes<8,'Vua Mất Sóng bị chồng hai cặp mắt');
G.select(7);
const images=new Set();
for(const id of ['siu','cook','drift','cinema','party','rage','flip','horn','fine','tantrum','blink','elastic','tea','carry','loading','facepalm','respect','ask','disco','rain']){
  const scene=M.clips[id];
  const frames=new Set();
  for(const k of [.15,.5,.85]){
    M.draw(id,Math.floor(scene.duration*k),0);
    assert(E.buf.every(p=>(p>>>24)===255));
    frames.add(require('node:crypto').createHash('sha256').update(E.buf).digest('hex'));
  }
  assert(frames.size>1,id+' đứng hình');images.add([...frames][1]);
  for(const [,sound] of scene.cues)assert(G.sfx[sound],sound);
}
assert.equal(images.size,20);
console.log('PASS 20 reactions, score, controls, rescue, reveal, retry, skip and finale');
