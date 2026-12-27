// Người mới chỉ kéo mỗi 0,65 giây. Không né đạn, không đổi người trừ khi màn yêu cầu.
const assert=require('node:assert/strict');
require('../scripts/load.cjs');
const G=E.game;
E.mode='play';
let passed=0;
for(let id=1;id<=7;id++){
  for(let seed=1;seed<=10;seed++){
    G.select(id);E.reset(seed);
    for(let stage=1;stage<=4;stage++){
      G.enter(stage*2-1);
      const s=G.s;s.phase='play';let tx=90;
      for(let j=0;j<3600&&!s.done&&!E.dead;j++){
        if(j%39===0){
          const next=s.coins.filter(c=>c.y<260).sort((a,b)=>b.y-a.y)[0];
          const bug=s.en.filter(e=>e.y>0).sort((a,b)=>b.y-a.y)[0];
          tx=s.boss?s.boss.x+30:s.tower?s.tower.x:next?next.x:bug?bug.x:90;
          if(s.phase==='choice')tx=143;
        }
        const prompt=stage===4&&(id===1||s.phase==='viewer');
        G.update(E,{pdown:true,px:tx,ap:prompt&&j%48===0});
        if(s.step===8)break;
      }
      assert((s.done||s.step===8)&&!E.dead,'Không qua màn '+[id,seed,stage].join('/'));
      passed++;
    }
  }
}
G.select(3);E.reset(3);G.enter(5);
const s=G.s;
s.phase='play';s.h=3;G.fire();
s.eb.push({x:90,y:243,vx:0,vy:1});
G.update(E,{});assert.equal(s.eb.length,0);
s.sh=[];s.cd=12;s.inv=0;s.bars=1;
s.eb.push({x:90,y:263,vx:0,vy:1});
G.update(E,{});
assert(!s.shield&&!E.dead&&s.bars===1);
s.inv=0;s.eb.push({x:90,y:263,vx:0,vy:1});
G.update(E,{});assert(E.dead);
console.log('PASS '+passed+' stages, no advanced dodges, whistle and single rescue');
