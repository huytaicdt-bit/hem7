// So sánh trực tiếp với bản nhạc nhúng trong tệp gốc.
const assert=require('node:assert/strict'),fs=require('node:fs'),vm=require('node:vm'),path=require('node:path');
const old=vm.createContext({});
for(const m of fs.readFileSync(path.join(__dirname,'fixtures','ban-goc.html'),'utf8').matchAll(/<script>([\s\S]+?)<\/script>/g))vm.runInContext(m[1],old);
require('../scripts/load.cjs');
const base=old.E.game.song,origin=old.E.compose(base);
for(const [id,def] of Object.entries(old.E.game.sfx)){
  assert.equal(JSON.stringify(E.game.sfx[id]),JSON.stringify(def),id);
}
const mixes=new Map();
for(let i=1;i<=8;i++){
  E.game.select(i);
  assert.equal(JSON.stringify(E.game.song),JSON.stringify(base));
  for(let j=1;j<=4;j++){
    const score=E.arrange(E.game.song,j,i);
    if(mixes.has(score.mix))continue;
    const pcm=E.compose(score);
    // Sáu truyện cũ giữ nguyên độ dài vòng nhạc; Ngày Hết Pin chạy 125 nhịp mỗi phút, truyện búa sấm 140.
    assert.equal(pcm.length,i>6?Math.floor(8*16*(60/(i===7?125:140)/4)*E.SR):origin.length);
    assert(pcm.every(n=>Number.isFinite(n)&&Math.abs(n)<1));
    if(j===1&&i<7)assert(pcm.every((x,k)=>x===origin[k]));
    for(const sample of mixes.values())assert(sample.length!==pcm.length||sample.some((x,k)=>x!==pcm[k]));
    mixes.set(score.mix,pcm);
  }
}
assert.equal(mixes.size,16);
// Kiểm tra bản nhạc được dựng trước cũng khớp với đường phát trực tiếp.
let source;
global.URL={createObjectURL:blob=>blob.text,revokeObjectURL(){}};
global.Blob=class {constructor(parts){this.text=parts.join('');}};
global.Worker=class {
  constructor(code){source=code;}
  postMessage(){}
};
E.headless=false;E.prepareMusic([1,2,3,4]);
let checked=0;
const worker=vm.createContext({self:{postMessage({mix,pcm}){
  assert(pcm.every((x,k)=>x===mixes.get(mix)[k]));checked++;
}}});
vm.runInContext(source,worker);
for(const stage of [1,2,3,4])worker.self.onmessage({data:E.arrange(base,stage,1)});
assert.equal(checked,4);
console.log('PASS',origin.length,'identical PCM samples,',Object.keys(old.E.game.sfx).length,'original SFX definitions,',mixes.size,'mixes, worker matches.');
