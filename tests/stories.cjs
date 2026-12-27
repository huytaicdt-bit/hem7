// Chạy Node.js trực tiếp, không cần máy chủ hay thư viện ngoài.
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path');
const {files:sources,ids}=require('../scripts/load.cjs');
const G=E.game, root=path.join(__dirname,'..','dist'), full=process.argv.includes('--full');
const start=fs.readFileSync(path.join(__dirname,'..','web','start.js'),'utf8');
const bundled=[start,...sources.map(f=>fs.readFileSync(f,'utf8'))].join('\n');
{
  const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
  assert.equal((html.match(/<canvas /g)||[]).length,1);
  assert(html.includes('width="360" height="640"')&&!html.includes('aspect-ratio:9/16'));
  assert(!/<button|<h1|<p |fillText\(|strokeText\(/.test(html));
  const scripts=[...html.matchAll(/<script>([\s\S]+?)<\/script>/g)];
  assert.equal(scripts.length,1);
  assert(scripts[0][1].trim()===bundled.trim(),'index.html cũ hơn mã nguồn: hãy chạy npm run build');
  new Function(scripts[0][1]);
  assert(!/\{\{\w+|<script[^>]+src=|https?:\/\//.test(html));
}
// Link mở sẵn đúng truyện, link lạ thì về truyện mới nhất.
for(const [search,id] of [[undefined,8],['',8],['?truyen=1',1],['?truyen=05',5],['?truyen=6',7],['?truyen=goc',6],['?utm=zalo&truyen=3&x=1',3],['?truyen=7',8],['?truyen=33',8],['?truyen=constructor',8]]){
  const page={location:{search}};require('node:vm').runInNewContext(start,page);
  assert.equal(page.H7_START,id,String(search));
}
const until=(test,limit=15000)=>{
  let i=0;while(!test()&&i<limit){E.tick();i++;}
  assert(test(),'Treo tại '+G.title+' / '+G.s.step+' / '+G.s.phase);
};
assert.deepEqual([E.W,E.H,E.buf.BYTES_PER_ELEMENT],[360,640,4]);
assert.equal(H7[6].cuts.flat().length,42);
const portraits=new Set();
for(let ep=1;ep<=8;ep++){
  G.select(ep);
  H7UI(E,H7).menu(40,new Set(),false);
  assert(E.buf.every(p=>(p>>>24)===255));
  assert(new Set(E.buf).size>600);
  const details=E.buf.filter((p,k)=>k%2&&E.buf[k-1]!==p).length;
  assert(details>1100,'Phải có chi tiết điểm ảnh riêng ở độ phân giải mới');
  portraits.add(E.buf.slice(66*E.W,300*E.W).join(','));
}
assert.equal(portraits.size,8);
let count=0;
const maxRows=[];
for(const id of ids){
  E.mode='demo'; E.input=null;G.select(id);G.preview(32);
  assert(E.compose(G.song,8000).every(Number.isFinite));
  E.reset(1);
  for(const f of G.flow){
    if(f.stage){assert(E.typeWidth(f.goal)<=174);assert(E.typeWidth(f.name)<=174);continue;}
    for(const line of f.lines){
      if(line[3])assert(G.sfx[line[3]]);
      const n=E.lines(line[1],['hd','nar','guest','ma','unknown','la'].includes(line[0])?152:['pin','cu','vua','dum'].includes(line[0])?119:122).length;
      maxRows.push(n);assert(n<=4,line[1]);
    }
  }
  const draw=G.draw,times=[];
  for(const seed of [1,2,3,4]){
    E.reset(seed);
    const phases=new Set(), steps=new Set();let top=0;
    G.draw=function(e){
      const s=G.s;top=Math.max(top,s.team||0);steps.add(s.step);phases.add(s.phase);
      if((full&&seed===1)||s.t<2||s.ult===46||e.frame%29===0||s.lt===8&&s.phase==='cut')draw.call(G,e);
    };
    until(()=>E.dead,20000);
    assert(E.won);assert(steps.has(9)&&steps.has(7)&&steps.has(5)&&steps.has(3)&&steps.has(1));
    assert.equal(G.s.money,[0,0,3,300,300,8,300,100,6][id]);
    if(id===1)assert.equal(G.s.beat,4);
    if(id===3)assert(phases.has('viewer'));
    if(id===7){assert(phases.has('cinema'));assert.equal(top,9,'phải đủ 9 người');}
    assert(G.highlight?.length===E.buf.length,'thiếu khung khoe');
    if(id===5)assert(phases.has('choice'));
    times.push((E.frame/60).toFixed(1));count++;
  }
  G.draw=draw;
  console.log('#'+id,G.title,times.join(' / '),'s');
  // Kiểm tra từng điểm tiếp tục và điểm số sau khi thua.
  E.mode='play';E.input=()=>({});
  for(const step of [1,3,5,7]){
    G.select(id);E.reset(9);G.s.score=357;G.enter(step);
    G.s.score=900;E.over(900,false);E.reset(9);
    assert.equal(G.s.step,step);assert.equal(G.s.score,357);assert.equal(G.s.bars,4);
  }
}
E.mode='play';G.select(1);E.reset(12);E.input=()=>({});
for(let i=0;i<92;i++)E.tick();
assert.equal(G.s.li,0);
G.skip();assert.equal(G.s.phase,'intro');
G.enter(3);G.s.phase='play';E.input=()=>({ap:true,px:30,pdown:true});E.tick();
assert(G.s.x<90&&G.s.h===1);
G.enter(7);G.s.phase='play';E.input=()=>({});
until(()=>G.s.beat===1&&G.s.delay===0);
for(let i=0;i<190;i++)E.tick();
assert.equal(G.s.bars,4);
E.input=()=>({ap:true});E.tick();E.input=()=>({});
until(()=>E.dead,1200);assert.equal(E.won,false);
E.reset(19);assert.equal(G.s.step,7);assert.equal(G.s.beat,0);
G.select(3);E.reset(7);G.enter(7);G.s.phase='viewer';G.s.t=28;E.input=()=>({ap:true});E.tick();
assert(G.s.done&&G.s.h===0);
G.select(5);E.reset(7);G.enter(7);G.choice();
E.input=()=>({pdown:true,px:20});until(()=>G.s.step===-1);
E.input=()=>({ap:true});until(()=>G.s.phase==='return');until(()=>G.s.phase==='choice');
assert.equal(G.s.x,90);E.input=()=>({r:true});until(()=>G.s.step===8);
E.input=()=>({ap:true});until(()=>E.dead);
assert(E.won);
console.log('PASS',count,'runs /',ids.length*4,'checkpoints / both endings / controls / missed beats / max dialog rows',Math.max(...maxRows));
