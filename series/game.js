(function(E, stories){
  const PB = { k: '#1a1020', h: '#d8d8e0', s: '#f0b890', g: '#40e0ff', p: '#9a4ac0', b: '#3a2a40', r: '#ff4a4a', m: '#a02030' };
  const BA = E.S([
    '....hhh.....',
    '...hhhhh....',
    '..hhhhhhh...',
    '..hssssshh..',
    '..gggsggg...',
    '..gksgskg...',
    '..sssssss...',
    '...smmms....',
    '....sss.....',
    '..ppppppp.r.',
    '.pppppppprrr',
    '.sppppppp.r.',
    '.spppppps...',
    '..ppppppp...',
    '..bbbbbbb...',
    '..bbb.bbb...',
    '..bbb.bbb...',
    '.rrrr.rrrr..'], PB);
  const PC = { n: '#f0d880', N: '#b89040', s: '#f0b890', k: '#1a1020', m: '#c03040', p: '#ff6a9a', b: '#3a2a40', x: '#ffffff', r: '#ff4a2a', w: '#8a5a2a' };
  const CO = E.S([
    '.....n......',
    '....nnn.....',
    '...nnnnn....',
    '..nnnnnnn...',
    '.NNNNNNNNN..',
    '...sssss....',
    '...ksssk....',
    '...sssss....',
    '....sms.....',
    '..ppppppp...',
    '.ppppppppp..',
    '.sppppppps..',
    '.spppppp.xx.',
    '..ppppppxrxx',
    '..bbbbbbwwww',
    '..bbb.bbb...',
    '..bbb.bbb...',
    '..kkk.kkk...'], PC);
  const PX = { g: '#40c060', w: '#ffffff', s: '#f0b890', k: '#1a1020', j: '#8a5a30', c: '#e03a3a', b: '#3a3a50', y: '#ffee55', v: '#203040', z: '#c0c0d0' };
  const XEOM = E.S([
    '.....gggg.......',
    '....gggggg......',
    '....gwgggg......',
    '....gggggg......',
    '....vvvvvv......',
    '....sssss.......',
    '....sksks.......',
    '....sssss.......',
    '...jjjjjj.......',
    '..jjjjjjjss.....',
    '..jjjjjj..kk....',
    '..jjjjjj.kcc....',
    '.ccccccccccccy..',
    'ccccccccccccccy.',
    '.ccbbbbbbbbccc..',
    '..kkk....kkk....',
    '.kzzzk..kzzzk...',
    '..kkk....kkk....'], PX);
  const PO = { c: '#2a3a8a', y: '#ffd23f', k: '#1a1020', s: '#f0b890', m: '#4a3020', w: '#e8e8e8', u: '#5a8ae0', b: '#20284a', o: '#3a2a20' };
  const ONG = E.S([
    '...cccccc...',
    '..cccyyccc..',
    '..cccccccc..',
    '.kkkkkkkkk..',
    '...sssss....',
    '...ksssk....',
    '...mmmmm....',
    '....sws.....',
    '..uuuuuuu...',
    '.uuuyuuuuu..',
    '.suuuuuuus..',
    '.suuuuuuuso.',
    '..uuuuuuu.o.',
    '..bbbbbbb.o.',
    '..bbb.bbb...',
    '..bbb.bbb...',
    '..kkk.kkk...',
    '.kkkk.kkkk..'], PO);
  const PV = { k: '#0a0614', d: '#2a2440', D: '#3e3660', a: '#ff3a3a', e: '#ff2a2a', w: '#ffffff', t: '#e8e8f0', g: '#40ff80', l: '#7a70a0' };
  const VUA = E.S([
    '....k.........k.........k.....',
    '...kak.......kak.......kak....',
    '....k.........k.........k.....',
    '....k.........k.........k.....',
    '....k.........k.........k.....',
    '..kkkkkkkkkkkkkkkkkkkkkkkkkk..',
    '.kDDDDDDDDDDDDDDDDDDDDDDDDDDk.',
    'kDDDDDDDDDDDlllllDDDDDDDDDDDDk',
    'kddddddddddlkkkkkldddddddddddk',
    'kdddeeeeedddkllkkdddeeeeeddddk',
    'kddeeeeeeedddkkdddeeeeeeedddk.',
    'kddeewwweedddddddddeewwweeddk.',
    'kddeeeeeeedddddddddeeeeeeeddk.',
    'kdddeeeeeddddddddddddeeeeedddk',
    'kddddddddddddddddddddddddddddk',
    'kdddkkkkkkkkkkkkkkkkkkkkkdddk.',
    'kdddktktktktktktktktktktkdddk.',
    'kdddkkkkkkkkkkkkkkkkkkkkkdddk.',
    'kddddddddddddddddddddddddddddk',
    '.kgdgdgdgdddddddddddddddddddk.',
    '..kkkkkkkkkkkkkkkkkkkkkkkkkk..',
    '...k.k.k...............k.k.k..'], PV);
  const BO = E.S(['k.....k', '.k...k.', '.kgggk.', 'gkwgwkg', 'kgggggk', '.kg.gk.', 'k.....k'], { k: '#1a1020', g: '#7a60c0', w: '#ff4a4a' });
  const DEP = E.S(['.rrr.', 'rrrrr', 'rrwrr', 'rrrrr', 'rrrrr', '.rrr.'], { r: '#ff4a4a', w: '#ffd0d0' });
  // ---------- thêm hình ----------
  const CU = E.S([
    '.k......k......k.',
    '.k......k......k.',
    'kkkkkkkkkkkkkkkkk',
    'kwwwwwwwwwwwwwwwk',
    'kwqqqqqqqqqqqqqwk',
    'kwqgqgqgqqyyyyqwk',
    'kwqqqqqqqqyrryqwk',
    'kwqqqqqqqqyyyyqwk',
    'kwwwwwwwwwwwwwwwk',
    'kkkkkkkkkkkkkkkkk'], { k: '#2a2a2a', w: '#d8d0c0', q: '#b0a890', g: '#40c060', y: '#f0e070', r: '#c03030' });
  const HEROES = [
    { spr: BA, name: 'BÀ TƯ', say: 'ĐỨNG LẠI CHO BÀ!', col: '#c07af0', sp: 2.4, cd: 26 },
    { spr: CO, name: 'CÔ BA', say: 'XÔI NÓNG ĐÂY!', col: '#ff6a9a', sp: 2.6, cd: 13 },
    { spr: XEOM, name: 'CHÚ SÁU', say: 'BÍP BÍP! ĐI ĐÂU?', col: '#40c060', sp: 3.6, cd: 6 },
    { spr: ONG, name: 'ÔNG CHÍN', say: 'TUÝT! ĐỖ SAI CHỖ!', col: '#5a8ae0', sp: 2.5, cd: 40 }
  ];
  const WHO = { ba: { spr: BA, name: 'BÀ TƯ', col: '#c07af0' }, co: { spr: CO, name: 'CÔ BA', col: '#ff6a9a' }, sau: { spr: XEOM, name: 'CHÚ SÁU', col: '#40c060' },
    chin: { spr: ONG, name: 'ÔNG CHÍN', col: '#5a8ae0' }, vua: { spr: VUA, name: 'VUA MẤT SÓNG', col: '#ff4a4a' }, cu: { spr: CU, name: 'CỤC PHÁT CŨ', col: '#e0d8a0' },
    hd: { spr: null, name: 'HOÁ ĐƠN', col: '#ffffff' }, nar: { spr: null, name: '', col: '#c0b0d0' } };
  const HOUSES = []; for (let i = 0, x = -4; x < 184; i++) { const w = 22 + (i * 7) % 14, h = 50 + (i * 37) % 46; HOUSES.push({ x, w, h, c: ['#1a2e24', '#22382a', '#16261e', '#2a4030'][i % 4], seed: i }); x += w; }
  const STARS = []; for (let i = 0; i < 40; i++) STARS.push({ x: (i * 53) % 180, y: (i * 89) % 150 + 16 });
  const GY = 280;
  Object.assign(WHO,{
    unknown:{name:'GIỌNG TRONG CHÒI',col:'#95f9ff'},
    sky:{name:'BÀ TƯ TRÊN TRỜI',col:'#cfbcff',spr:BA},ma:{name:'GIỌNG QUEN',col:'#ffdd99'},guest:{name:'KHÁCH',col:'#ffa7a7'}
  });
  let ep, story, FLOW, CHECKPOINT = 0;
  function wifiIcon(x, y, n, c, off) { for (let i = 0; i < 4; i++) { const h = 2 + i * 2; E.rect(x + i * 4, y + 8 - h, 3, h, i < n ? c : off); } }
  function wrap(str, maxw) {
    const words = str.split(' '), lines = []; let cur = '';
    for (const w of words) { const t = cur ? cur + ' ' + w : w; if (E.textW(t) > maxw && cur) { lines.push(cur); cur = w; } else cur = t; }
    if (cur) lines.push(cur); return lines;
  }

  const G = {
    song: { seed: 707, bpm: 150, key: 50, mode: 'minor', prog: [0, 5, 3, 4], bars: 8, busy: 0.3, kick2: true },
    sfx: {
      bop: { w: 'noise', f: [1800, 300], d: 0.12, v: 0.4 }, dep: { w: 'sq', f: [300, 900], d: 0.12, v: 0.12, duty: 0.25 },
      xoi: { w: 'tri', f: [700, 400], d: 0.06, v: 0.2 }, bip: { w: 'sq', f: [880], d: 0.05, v: 0.07, duty: 0.5 },
      tuyt: { w: 'sq', f: [2200, 2600], d: 0.3, v: 0.12, duty: 0.5, arp: [0, 1, 0, 1], ar: 30 }, swap: { w: 'sq', f: [520], d: 0.18, v: 0.16, arp: [0, 7, 12], ar: 20 },
      boom: { w: 'noise', f: [3000, 200], d: 0.25, v: 0.3 }, hurt: { w: 'sq', f: [700, 90], d: 0.45, v: 0.3, duty: 0.5 },
      shot404: { w: 'sq', f: [400, 250], d: 0.08, v: 0.06 }, alarm: { w: 'sq', f: [440, 880], d: 0.6, v: 0.2, duty: 0.5, arp: [0, 0, 12, 12], ar: 8 },
      ult: { w: 'sq', f: [262], d: 0.9, v: 0.25, arp: [0, 4, 7, 12, 16, 19, 24], ar: 18 }, big: { w: 'noise', f: [2500, 50], d: 1.3, v: 0.5, curve: 0.6 },
      wifi: { w: 'sq', f: [660], d: 0.6, v: 0.22, arp: [0, 5, 7, 12, 17, 19, 24], ar: 14 }, talk: { w: 'sq', f: [600], d: 0.04, v: 0.05, duty: 0.25 },
      coin: { w: 'sq', f: [988, 1319], d: 0.12, v: 0.15, duty: 0.5 }, stage: { w: 'sq', f: [392], d: 0.7, v: 0.2, arp: [0, 4, 7, 12], ar: 10 },
      spoon:{w:'tri',f:[1440,1840],d:.38,v:.28},
      snore: { w: 'noise', f: [300, 120], d: 0.5, v: 0.15 }
    },
    select(n) {
      ep=n; this.episode=n; story=stories[n]; CHECKPOINT=0;
      this.id='hem7-'+story.key; this.title=story.title; this.winText=story.win;
      WHO.vua.name=story.boss;
      Object.assign(this,globalThis.H7Art({E,ep,story,HEROES,WHO,BA,CO,XEOM,ONG,CU,VUA,DEP,BO,wrap,wifiIcon}));
      FLOW=[];
      story.cuts.forEach((lines,i)=>{
        FLOW.push({lines});
        if(i<4) FLOW.push({stage:i+1,name:'MÀN '+(i+1)+' - '+story.goals[i][0],goal:story.goals[i][1],
          heroes:i===0?[0]:i===1?[0,1,2]:i===3&&ep===3?[1,2,3]:[0,1,2,3]});
      });
      this.flow=FLOW;
      this.savedScore=0;
    },
    init(){
      this.s={score:CHECKPOINT?this.savedScore:0,step:0,t:0};
      if(!CHECKPOINT)E.stageMusic(1);
      this.enter(CHECKPOINT);
    },
    enter(i){
      const s=this.s,F=FLOW[i];
      s.step=i;s.t=0;E.parts=[];E.pops=[];E.flashT=0;E.shakeT=0;
      if(!F){
        CHECKPOINT=0;
        E.over(s.score,true);
        return;
      }
      if(F.lines) return this.cut(F.lines);
      CHECKPOINT=i; this.savedScore=s.score;
      Object.assign(s,{phase:'intro',st:F,unlocked:F.heroes,h:F.heroes[0],x:90,
        swapT:0,cd:0,bars:4,inv:90,sh:[],eb:[],en:[],boss:null,tower:null,bill:null,
        coins:[],stamps:[],kills:0,money:0,meter:0,ult:0,taunt:null,done:0,lastHit:'',leak:0,
        charge:0,delay:0,bolt:0,beat:0,lastNote:0,magnet:0,
        aimed:false,firstCoin:false,side:0,hold:0,bonus:0,warning:0,distort:0});
      if(ep===1&&F.stage===4) s.h=3;
      E.stageMusic(F.stage);
      E.sfx('stage');
    },
    cut(lines){
      Object.assign(this.s,{phase:'cut',lines,li:0,lt:0});
      this.sound();
    },
    sound(){
      const s=this.s,line=s.lines[s.li];
      if(line[3]) E.sfx(line[3]);
      if(line[2]==='strike'||line[2]==='rewind'){E.shake(3,16);E.flash(3);}
      if(!E.headless) E.music(!(s.step>=8||line[2]==='rewind'||line[2]==='black'||s.step===-1));
    },
    skip(){
      const s=this.s;
      if(s.phase!=='cut'||E.dead)return;
      if(s.step===-1){s.phase='return';s.t=0;return;}
      this.enter(s.step+1);
    },
    update(E,inp){
      const s=this.s; if(E.dead)return; s.t++;
      if(s.phase==='cut'){
        const line=s.lines[s.li][1]; s.lt++;
        if(s.lt<line.length && s.lt%5===0 && line[s.lt]!==' ')E.sfx('talk');
        if((inp.ap&&s.lt>5)||(E.mode==='demo'&&s.lt>line.length+67)){
          if(s.lt<line.length){s.lt=line.length;return;}
          if(s.li+1===s.lines.length)return this.skip();
          s.li++;s.lt=0;this.sound();
        }
        return;
      }
      if(s.phase==='intro'){if(s.t>120 || (inp.ap&&s.t>12)){s.phase='play';s.t=0;}return;}
      if(s.phase==='return'){if(inp.ap&&s.t>15)this.choice();return;}
      if(s.phase==='choice'){
        this.move(inp);
        const side=s.x<62?-1:s.x>118?1:0;
        s.hold=side && side===s.side?s.hold+1:0;s.side=side;
        if(s.hold>=60){
          if(side<0){s.step=-1;this.cut(story.lost);}
          else this.enter(8);
        }
        return;
      }
      if(s.phase==='viewer'){
        if(inp.ap&&s.t>22){s.h=0;s.phase='play';this.stageWin();}
        return;
      }
      this.play(E,inp);
    },
    choice(){
      const s=this.s;Object.assign(s,{phase:'choice',step:7,t:0,x:90,side:0,hold:0,h:0});
      E.pops=[];E.parts=[]; if(!E.headless)E.music(false);
    },
    move(inp){
      const s=this.s,sp=this.hero().sp;
      if(inp.pdown)s.x+=Math.max(-sp,Math.min(sp,(inp.px-s.x)*0.35));
      else s.x+=(Number(!!inp.r)-Number(!!inp.l))*sp;
      s.x=Math.max(12,Math.min(168,s.x));
    },
    hero() { return HEROES[this.s.h]; },
    swap(to) {
      const s = this.s, U = s.unlocked; if (U.length < 2) return;
      s.h = to === undefined ? U[(U.indexOf(s.h) + 1) % U.length] : to; s.swapT = 50; s.cd = 4;
      E.sfx('swap'); E.burst(s.x, GY - 16, 16, [HEROES[s.h].col, '#fff', '#ffd23f'], 2, 20);
    },
    fire() {
      const s = this.s, x = s.x, y = GY - 34;
      if (s.h === 0) { s.sh.push({ k: 'dep', x, y, vx: 0, vy: -4.6, dmg: 7, r: 0 }); E.sfx('dep'); }
      if(ep===2&&s.st.stage===1&&s.t%52<26){
        s.sh.push({k:'dep',x:180-x,y:49,vx:0,vy:3.1,dmg:7,r:0,mirror:true});
      }
      if (s.h === 1) { for (const vx of [-0.9, 0, 0.9]) s.sh.push({ k: 'xoi', x, y, vx, vy: -4.2, dmg: 1.2 }); E.sfx('xoi'); }
      if (s.h === 2) { s.sh.push({ k: 'bip', x: x + (s.t % 12 < 6 ? -4 : 4), y: y + 8, vx: 0, vy: -6.5, dmg: 1 }); if (s.t % 18 < 6) E.sfx('bip'); }
      if (s.h === 3) { s.sh.push({ k: 'tuyt', x, y, vx: 0, vy: -3.2, dmg: 4, w: 10, hitset: [] }); E.sfx('tuyt'); }
    },
    stageWin(){
      const s=this.s; if(s.done)return;
      s.done=s.t; s.score+=500+s.bars*100; s.eb=[]; s.en=[]; s.stamps=[];s.coins=[];s.sh=[];
      s.swapT=0;s.ult=0;s.taunt=null;
      E.pops=[];
      if(ep===1&&s.st.stage===4){if(!E.headless)E.music(false);return;}
      if(s.st.stage===3){E.sfx('big');E.shake(4,24);E.flash(4);s.score+=500;}
      else E.sfx('wifi');
      if(s.st.stage!==3)E.pop(s.st.stage===4?'HOÀN TẤT!':'QUA MÀN!',90,150,story.color,2);
    },
    relay(inp){
      const s=this.s;
      if(s.bolt>0)s.bolt--;
      if(s.t===1){s.delay=87; s.bolt=65; s.beat=1; E.sfx('tuyt');E.shake(2,12);}
      if(s.delay>0){s.delay--;if(!s.delay)E.sfx('swap');return;}
      if(inp.ap){
        s.h=s.beat-1; s.beat++;s.charge=0;s.bolt=65;s.delay=80;
        E.sfx(['','tuyt','dep','xoi','bip'][s.beat]);E.shake(2,14);
        E.burst(90,220,24,[this.hero().col,'#fff'],2,20);
        if(s.beat===4)this.stageWin();
      }else if(s.beat>1&&++s.charge>=138){
        s.charge=0; s.bars--; s.delay=35;
        E.shake(3,20);E.sfx('hurt');E.pop('LỠ NHỊP!',90,135,'#ff6565',2);
        if(!s.bars)E.over(s.score);
      }
    },
    drops(){
      const s=this.s,t=s.t,R=E.R;
      if(!s.bill)s.bill={x:90,y:-40,t:0};
      if(ep===2){
        // Only the next missing fragment drops again after a miss.
        if(!s.coins.length && t%24===6)s.coins.push({x:[32,148,56][s.money],y:-8,v:1});
      }else if(t%(ep===5?52:25)===1){
        let v=ep===5?1:R.chance(.17)?50:10;
        if(ep===4&&t===51)v=50;
        const pull=ep===4&&!s.firstCoin&&v===50;
        if(pull)s.firstCoin=true;
        s.coins.push({x:R.range(15,165),y:-8,v,pull});
      }
      if(t%51===28&&t>70)s.stamps.push({x:s.bill.x+R.range(-22,22),y:60,vx:R.range(-.45,.45),vy:1.75+Math.min(.7,t/1800)});
    },
    collect(){
      const s=this.s,b=s.bill;
      b.t++; b.y+=(40-b.y)*.03; b.x=90+Math.sin(b.t/70)*50;
      for(const c of s.coins){
        c.y+=ep===2?1.28:1.6;
        if(c.pull&&c.y>90){c.x+=(s.x-c.x)*.3; s.magnet=24;}
        if(c.y>238&&c.y<282&&Math.abs(c.x-s.x)<15){
          c.got=true;s.money+=c.v;s.score+=ep===2||ep===5?70:c.v;E.sfx(ep===5?'spoon':'coin');
          E.pop(ep===2?['','7','/','1'][s.money]:ep===5?s.money+'/8':'+'+c.v+(ep===4?'K':''),c.x,225,story.color);
        }
      }
      s.coins=s.coins.filter(c=>!c.got&&c.y<288);
      if(s.magnet)s.magnet--;
      for(const q of s.stamps){q.x+=q.vx;q.y+=q.vy;}
      const target=ep===2?3:ep===5?8:300;
      if(s.money<target)return false;
      s.money=target; E.pops=[];s.coins=[];s.stamps=[];s.sh=[];
      if(ep===3){s.phase='viewer';s.t=0;E.sfx('alarm');if(!E.headless) E.music(false);}
      else if(ep===5)this.choice();
      else this.stageWin();
      return true;
    },
    play(E, inp) {
      const s = this.s, R = E.R, H = this.hero(), st = s.st.stage;
      if(s.done){
        if(s.t-s.done>(st===3?88:65))this.enter(s.step+1);
        return;
      }
      if(st===4&&ep===1)return this.relay(inp);
      if(s.warning)s.warning--;
      if(s.bonus)s.bonus--;
      this.clues();
      const timeScale=s.distort>0?(ep===4?-1:0):1;
      // ---- sinh quái theo màn ----
      if (st === 1 && s.t % 71 === 20) { const n = 3, x0 = ep===1?s.predict:R.range(30, 150); for (let i = 0; i < n; i++) s.en.push({ x: x0, y: -10 - i * 16, x0, ph: i * 0.7, amp: R.range(20, 45), hp: 3, slow: 0, sp: 0.72 + Math.min(0.38, s.t / 3600) }); }
      if (st === 2) {
        if (s.t % 80 === 20 && !s.tower) { const x0 = R.range(30, 150); for (let i = 0; i < 3; i++) s.en.push({ x: x0, y: -10 - i * 16, x0, ph: i * 0.7, amp: R.range(20, 45), hp: 3, slow: 0, sp: 1.0 }); }
        if (s.t === 360) { s.tower = { x: 90, y: -70, hp: 92, max: 92, t: 0, hit: 0 }; E.sfx('alarm'); E.pop(story.tower,90,120,story.color,2); }
      }
      if (st === 3 && s.t === 30) { s.boss = { x: 60, y: -60, hp: 238, max: 238, t: 0, hit: 0 }; E.sfx('alarm'); E.pop(story.boss,90,120,story.color,2); }
      if(st===4)this.drops();
      this.move(inp);
      if(inp.ap)this.swap();
      if (inp.swapTo !== undefined && inp.swapTo !== s.h && s.unlocked.includes(inp.swapTo)) this.swap(inp.swapTo);
      if (--s.cd <= 0) { s.cd = H.cd; this.fire(); }
      if (s.swapT > 0) s.swapT--; if (s.inv > 0) s.inv--;
      // ---- đạn ta ----
      const B = s.boss, T = s.tower;
      for (const b of s.sh) {
        if (b.k === 'dep') { b.r++; b.y += b.vy; b.x += b.vx; if (b.back) b.vy += 0.25; }
        else if (b.k === 'tuyt') { b.y += b.vy; b.w = Math.min(34, b.w + 0.6); }
        else { b.x += b.vx; b.y += b.vy; }
        const near = (ex, ey, rw, rh) => Math.abs(b.x - ex) < rw + (b.w || 3) && Math.abs(b.y - ey) < rh;
        for (const e of s.en) {
          if (e.hp <= 0 || b.gone) continue;
          if (b.k === 'tuyt' ? (!b.hitset.includes(e) && near(e.x, e.y, 6, 8)) : (!b.back && near(e.x, e.y, 9, 9))) {
            e.hp -= b.dmg; e.fl = 3; s.meter += 2;
            if (b.k === 'xoi') { e.slow = 90; b.gone = true; } else if (b.k === 'tuyt') b.hitset.push(e);
            else if (b.k === 'dep') { b.back = true; b.vy = -1; E.sfx('bop'); E.pop('BỐP!', e.x, e.y - 8, '#ffee55'); } else b.gone = true;
            if (e.hp <= 0) { s.score += 10; s.kills++; E.sfx('boom'); E.burst(e.x, e.y, 12, ['#7a60c0', '#ffee55', '#fff'], 2); }
          }
        }
        if (b.k === 'tuyt') for (const q of s.eb) if (Math.abs(q.x - b.x) < b.w && Math.abs(q.y - b.y) < 8) q.gone = true;
        if (!b.gone && !b.back) for (const q of s.stamps) if (!q.gone && Math.abs(q.x - b.x) < 9 + (b.w || 0) && Math.abs(q.y - b.y) < 8) { q.gone = true; if (b.k !== 'tuyt') b.gone = true; s.score += 5; E.burst(q.x, q.y, 8, ['#ff4a4a', '#fff'], 1.5); E.sfx('boom'); }
        const tgt = B && B.y > 0 ? { o: B, x0: B.x, x1: B.x + 60, y0: B.y + 4, y1: B.y + 40 } : (T && T.y > -20 ? { o: T, x0: T.x - 16, x1: T.x + 16, y0: T.y, y1: T.y + 70 } : null);
        if (tgt && !b.gone && !b.back && b.x > tgt.x0 && b.x < tgt.x1 && b.y < tgt.y1 && b.y > tgt.y0) {
          const O = tgt.o; O.hp -= b.dmg; O.hit = 3; s.score += Math.round(b.dmg * 2); s.meter += b.dmg;
          if (b.k === 'dep') { b.back = true; b.vy = -1; E.sfx('bop'); E.shake(2, 6); E.pop('BỐP!', b.x, b.y - 10, '#ffee55', 2); s.lastHit = 'dep'; }
          else { b.gone = true; if (s.t % 4 === 0) E.burst(b.x, b.y, 2, ['#fff', H.col], 1, 8); }
          if(ep===3&&b.k==='xoi'&&!s.bonus){s.bonus=55;E.sfx('xoi');}
          if (O.hp <= 0) {
            if (O === T) { s.tower = null; E.sfx('big'); E.shake(5, 40); E.burst(T.x, T.y + 30, 80, ['#ffee55', '#ff4a4a', '#fff'], 3.5, 50); this.stageWin(); }
            if(O===B)this.stageWin();
            return;
          }
        }
      }
      s.sh = s.sh.filter(b => !b.gone && b.y > -20 && b.y < GY && b.x > -20 && b.x < 200);
      // ---- quái bay ----
      for (const e of s.en) {
        const sp = (e.slow > 0 ? 0.45 : 1) * (e.sp || 0.9); if (e.slow > 0) e.slow--;
        const speed=e.y<0?1:timeScale; e.y += sp*speed; e.ph += speed*0.05 * (e.slow > 0 ? 0.45 : 1); e.x = e.x0 + Math.sin(e.ph) * e.amp;
        if (e.y > GY - 6 && e.hp > 0) { e.hp = 0; E.pop('LAG!', e.x, GY - 20, '#ff6a6a'); s.leak = (s.leak || 0) + 1; }
      }
      if(st===1&&s.kills>=20)return this.stageWin();
      // ---- cột ăng-ten (màn 2) ----
      if (T) {
        T.t++; T.y += (46 - T.y) * 0.03;
        if(ep===3){if(!s.bonus)T.x+=(s.x-T.x)*.023;}
        else T.x=90+Math.sin(T.t/90)*45;
        if (T.hit > 0) T.hit--;
        if (T.y > 20) {
          if (T.t % 80 === 0) { for (const vx of [-0.8, 0, 0.8]) s.eb.push({ x: T.x, y: T.y + 60, vx, vy: 1.8 }); E.sfx('shot404'); }
          if (T.t % 160 === 80) for (let i = 0; i < 2; i++) s.en.push({ x: T.x, y: T.y + 40, x0: T.x + (i ? 25 : -25), ph: i, amp: 15, hp: 3, slow: 0, sp: 1.1 });
        }
      }
      // ---- trùm (màn 3) ----
      if (B && !s.done) {
        B.t++; B.y += (41 - B.y) * 0.03; B.x = 60 + Math.sin(B.t / 80) * 48; if (B.hit > 0) B.hit--;
        const cx = B.x + 30, cy = B.y + 32, rage = B.hp < B.max * 0.5;
        if (B.y > 20) {
          if (B.t % (rage ? 55 : 75) === 0) { for (let i = -2; i <= 2; i++) s.eb.push({ x: cx, y: cy, vx: i * 0.6, vy: 1.9 }); E.sfx('shot404'); }
          if (B.t % 100 === 50) { const a = Math.atan2(GY - 16 - cy, s.x - cx); for (const da of [-0.1, 0.1]) s.eb.push({ x: cx, y: cy, vx: Math.cos(a + da) * 2.4, vy: Math.sin(a + da) * 2.4 }); }
          if (B.t % 240 === 120) for (let i = 0; i < 3; i++) s.en.push({ x: cx, y: cy, x0: cx + (i - 1) * 30, ph: i, amp: 18, hp: 3, slow: 0, sp: 1.3 });
          if (rage && B.t % 170 === 30) { for (let i = 0; i < 9; i++) { const a = 0.35 + i / 8 * 2.44; s.eb.push({ x: cx, y: cy, vx: Math.cos(a) * 1.4, vy: Math.sin(a) * 1.4 }); } E.sfx('shot404'); }
          if (B.t % 200 === 10) s.taunt = { s: R.pick(story.taunts), l: 80 };
          if (rage && !B.raged) { B.raged = true; E.pop('NỔI ĐIÊN!', 90, 110, '#ff4a4a', 2); E.sfx('alarm'); s.taunt = { s: story.taunts[0], l: 90 }; }
        }
      }
      if (s.taunt && --s.taunt.l <= 0) s.taunt = null;
      s.meter = Math.min(s.meter, 155);
      if (st === 3 && s.meter >= 155 && !s.ult && B && B.y > 20 && !s.done) { s.ult = 1; s.meter = 0; E.sfx('ult'); E.pop('HẺM 7 HỢP LỰC!', 90, 150, '#ffd23f', 2); }
      if (s.ult) { s.ult++; if (s.ult === 50) { E.sfx('big'); E.flash(5); E.shake(6, 40); s.eb = []; for (const e of s.en) e.hp = 0; if (B) { B.hp -= 50; B.hit = 20; s.score += 100; if (B.hp <= 0 && !s.done) { this.stageWin();return; } } } if (s.ult > 100) s.ult = 0; }
      // ---- hoá đơn (màn 4) ----
      if(s.bill&&this.collect())return;
      // ---- trúng đòn ----
      for(const q of s.eb){
        if(st===3&&ep===1&&s.h===3&&q.y>160&&Math.abs(s.x-q.x)<35){
          q.vx+=q.x<s.x?-.19:.19;
          if(!s.aimed){s.aimed=true;E.pop('ĐẠN NÉ ÔNG CHÍN!',90,167,story.color);}
        }
        if(st===3&&ep===2&&Math.abs(s.x-q.x)<12 && q.y<125 && s.t%150<45) q.gone=true;
        const scale=ep===3&&s.bonus ? .35 : timeScale;
        q.x+=q.vx*scale; q.y+=q.vy*scale; }
      if (s.inv === 0) {
        let hit = false; const hy = GY - 16;
        for (const q of s.eb) if (!q.gone && Math.abs(q.x - s.x) < 8 && Math.abs(q.y - hy) < 12) { hit = true; q.gone = true; }
        for (const q of s.stamps) if (!q.gone && Math.abs(q.x - s.x) < 11 && Math.abs(q.y - hy) < 12) { hit = true; q.gone = true; }
        for (const e of s.en) if (e.hp > 0 && Math.abs(e.x - s.x) < 11 && Math.abs(e.y - hy) < 14) { hit = true; e.hp = 0; }
        if (s.leak >= 3) { hit = true; s.leak = 0; } // cứ 3 con bọ lọt xuống đường là mất một vạch
        if (hit) {
          s.bars--; s.inv = 126; E.sfx('hurt'); E.shake(5, 20); E.flash(3); E.burst(s.x, hy, 24, ['#40e0ff', '#fff', H.col], 3);
          E.pop(s.bars > 0 ? 'MẤT 1 VẠCH!' : 'MẤT SÓNG!', s.x, hy - 30, '#ff6a6a');
          if (s.bars <= 0) { E.sfx('big'); E.over(s.score); }
        }
      }
      s.eb = s.eb.filter(q => !q.gone && q.y < GY + 4 && q.y > -20 && q.x > -10 && q.x < 190);
      s.stamps = s.stamps.filter(q => !q.gone && q.y < GY + 4);
      s.en = s.en.filter(e => e.hp > 0 && e.y < 340);
    },

    // ---------- vẽ ----------
    scene(sky, dark, f) {
      const SK = { calm: ['#03061a', '#0a1840', '#1a2a5a', '#2a3a6a'], red: ['#020a06', '#062a16', '#0e5a2a', '#3a9a4a'], bill: ['#06100a', '#18301e', '#3a5a40', '#7a9a7a'], dawn: ['#1a2a6a', '#5a5aa0', '#e08a8a', '#ffd08a'], black: ['#000', '#000', '#000', '#000'] }[sky || 'red'];
      E.grad(0,GY,sky==='red'?story.sky:SK);
      if (sky !== 'dawn' && sky !== 'black') for (const st of STARS) if ((st.x + st.y + (f >> 4)) % 7) E.px(st.x, st.y, sky === 'calm' ? '#e0e0ff' : '#a0ffb0');
      if (sky === 'black') { E.rect(0, GY, 180, 40, '#000'); return; }
      for (const h of HOUSES) {
        E.rect(h.x, GY - h.h, h.w, h.h, h.c); E.rect(h.x, GY - h.h, h.w, 3, '#0a140e');
        for (let wy = GY - h.h + 8; wy < GY - 12; wy += 12) for (let wx = h.x + 4; wx < h.x + h.w - 5; wx += 8) {
          const lit = ((wx * 7 + wy * 3 + h.seed) % 5) > 1 && !(dark && ((wx * 13 + wy * 7 + h.seed * 31) % 97) / 97 < dark);
          E.rect(wx, wy, 4, 5, lit ? '#d8f07a' : '#0a140e');
        }
      }
      for (const px of [30, 120]) { E.rect(px, GY - 110, 3, 110, '#2a1a20'); E.rect(px - 6, GY - 108, 15, 2, '#2a1a20'); }
      for (let k = 0; k < 4; k++) for (let x = 0; x < 180; x++) E.px(x, GY - 106 + k * 3 + Math.round(Math.sin((x + k * 20) / 30) * 5 + (x - 75) * (x - 75) / 900), '#140a18');
      E.rect(0, GY, 180, 40, '#26302a'); E.rect(0, GY, 180, 2, '#465a4a');
      for (let x = 0; x < 180; x += 20) E.rect(x + 4, GY + 9, 10, 2, '#d0c060');
    },
    drawBill(x, y, owed, f) {
      E.rect(x - 34, y, 68, 44, '#f4f0e0'); E.rectb(x - 34, y, 68, 44, '#000'); E.rect(x - 34, y + 40, 68, 4, '#d8d0b8');
      E.textC('HOÁ ĐƠN', x, y + 4, '#a00020'); E.rect(x - 26, y + 12, 52, 1, '#999');
      E.rect(x - 22, y + 16, 8, 4, '#000'); E.rect(x + 14, y + 16, 8, 4, '#000'); E.rect(x - 22, y + 14, 10, 1, '#000'); E.rect(x + 12, y + 14, 10, 1, '#000');
      E.textC(owed !== undefined ? 'NỢ ' + owed + 'K' : 'NỢ 300K', x, y + 26, '#000'); E.textC('TRỄ HẠN!', x, y + 34, (f >> 3) & 1 ? '#ff2020' : '#a00020');
    },
    draw(E) {
      const s = this.s, f = E.frame;
      E.off(E.shx, E.shy);
      if(s.phase==='cut')return this.drawCut();
      if(s.phase==='choice'||s.phase==='return'||s.phase==='viewer')return this.drawChoice();
      const st = s.st.stage;
      this.scene('red',.35,f);
      this.decor(st);
      if(st===4&&ep===1&&s.phase==='play')return this.drawRelay();
      const B = s.boss, T = s.tower, Bi = s.bill;
      if(B&&!s.done){
        this.enemy(B.x,B.y,B.hp/B.max);
        if ((f >> 3) & 1) for (const ax of [4, 14, 24]) E.rect(B.x + ax * 2 + 2, B.y + 2, 2, 2, '#ffee55');
        if (B.hit) { E.rect(B.x + 6, B.y + 18, 18, 8, '#fff'); E.rect(B.x + 38, B.y + 18, 18, 8, '#fff'); if (s.lastHit === 'dep') { E.text('X', B.x + 13, B.y + 19, '#000'); E.text('X', B.x + 45, B.y + 19, '#000'); } }
      }
      if (T) {
        for (let i = 0; i < 70; i += 2) { const w = 4 + i * 0.25; E.rect(T.x - w, T.y + i, 2, 2, '#1a1a1a'); E.rect(T.x + w - 2, T.y + i, 2, 2, '#1a1a1a'); if (i % 10 === 0) E.rect(T.x - w, T.y + i, w * 2, 1, '#2a2a2a'); }
        E.rect(T.x - 2, T.y - 8, 4, 10, '#1a1a1a'); E.circ(T.x, T.y - 10, 3, (f >> 3) & 1 ? '#ff2020' : '#600');
        for (const r of [8, 14]) if ((f >> 4) % 2) E.ring(T.x, T.y - 10, r + (f % 16) / 4, '#ff4a4a');
        if (T.hit) E.rect(T.x - 10, T.y + 20, 20, 30, '#ffffff');
      }
      if(T)this.towerArt(T);
      if(Bi)this.dropArt(Bi);
      if(st===3&&s.done)this.reveal();
      for (const e of s.en) { E.sprS(BO, e.x - 7, e.y - 7, 2); if (e.slow > 0) { E.rect(e.x - 4, e.y + 5, 3, 3, '#fff'); E.rect(e.x + 2, e.y + 6, 2, 2, '#fff'); } if (e.fl) { e.fl--; E.rect(e.x - 3, e.y - 3, 6, 6, '#fff'); } }
      for (const b of s.sh) {
        if (b.k === 'dep') {
          if(b.mirror)E.ring(b.x,b.y,8,story.color);
          if ((b.r >> 2) & 1) E.sprS(DEP, b.x - 5, b.y - 6, 2); else { E.rect(b.x - 6, b.y - 4, 12, 8, '#ff4a4a'); E.rect(b.x - 2, b.y - 2, 4, 4, '#ffd0d0'); } }
        else if (b.k === 'xoi') { E.circ(b.x, b.y, 3, '#fff'); E.px(b.x + 1, b.y - 1, '#ff4a2a'); }
        else if (b.k === 'bip') E.text('BÍP', b.x - 5, b.y, '#ffee55', 1, '#402000');
        else for (let i = -b.w; i <= b.w; i++) { const y = b.y + (i * i) / (b.w * 2.2); E.px(b.x + i, y, '#bfe8ff'); E.px(b.x + i, y + 1, '#5a8ae0'); }
      }
      for (const q of s.eb) { E.rect(q.x - 7, q.y - 4, 15, 8, '#2a0010'); E.text(['','404','404','+1','<<','08'][ep],q.x-(ep<=2?5:4),q.y-2,s.distort?story.color:'#ff6969'); }
      const H = this.hero();
      if (!E.dead && !s.ult && (s.inv === 0 || (s.inv >> 2) & 1)) E.sprS(H.spr, s.x - H.spr.w, GY - H.spr.h * 2 + (s.done ? -Math.abs(Math.sin(f / 6)) * 6 : 0), 2);
      if (s.ult) { const k = s.ult; for (let i = 0; i < 4; i++) { const hx = 22 + i * 45; E.sprS(HEROES[i].spr, hx - HEROES[i].spr.w, GY - 36 - Math.max(0, Math.sin(Math.min(1, k / 30) * 3.14) * 30), 2); if (k > 30 && k < 60 && B) { E.line(hx, GY - 40, B.x + 30, B.y + 30, HEROES[i].col); E.line(hx + 1, GY - 40, B.x + 31, B.y + 30, '#fff'); } } }
      E.drawParts();
      E.off(0, 0);
      if (B && s.taunt && B.y > 0) { const w = E.textW(s.taunt.s) + 8, tx = Math.max(2, Math.min(178 - w, B.x + 30 - w / 2)), ty = B.y + 48; E.rect(tx, ty, w, 11, '#fff'); E.rectb(tx, ty, w, 11, '#000'); E.text(s.taunt.s, tx + 4, ty + 3, '#a00020'); }
      if (s.swapT > 0 && !E.dead) { E.textC(H.name, 90, 196 - (50 - s.swapT) * 0.2, H.col, 3, '#000'); E.textC(H.say, 90, 216, '#fff', 1, '#000'); }
      // khung trên
      E.rect(0, 0, 180, 15, '#000'); E.text(String(s.score), 5, 3, '#fff', 2);
      wifiIcon(112,3,s.bars,s.bars<=1?'#ff4a4a':'#40e0ff','#333');
      const bar = (o, name) => { E.rect(0,15,180,19,'#0a0f1a'); E.rect(20, 17, 140, 5, '#300'); E.rect(21, 18, Math.max(0, 138 * o.hp / o.max), 3, '#ff4a4a'); E.text(name, 21, 26, '#ffa696'); };
      if (B && B.y > 0 && !s.done) bar(B,story.boss); if (T && T.y > 0) bar(T,story.tower);
      if (st === 1) E.text('BỌ: ' + Math.min(20, s.kills) + '/20', 70, 5, '#ffee55');
      if(st===4)this.progress();
      // dưới: các anh hùng đã mở + thanh hợp lực
      E.rect(0, 302, 180, 18, '#000');
      for (let i = 0; i < 4; i++) { const x = 6 + i * 26, on = s.unlocked.includes(i); E.rect(x, 305, 22, 12, i === s.h ? HEROES[i].col : (on ? '#2a2a3a' : '#111')); E.textC(on ? HEROES[i].name.split(' ')[1] : '?', x + 11, 309, i === s.h ? '#000' : (on ? '#8a8a9a' : '#444')); }
      if (st === 3) { E.rect(112, 307, 62, 7, '#333'); E.rect(113, 308, Math.min(60, 60 * s.meter / 155), 5, '#ffd23f'); E.text('HỢP LỰC', 120, 296, '#ffd23f'); }
      this.status(st);
      // thẻ tên màn
      if (s.phase === 'intro') {
        const a = s.t;
        E.rect(0, 120, 180, 60, '#000'); E.rect(0, 120, 180, 2, '#ffd23f'); E.rect(0, 178, 180, 2, '#ffd23f');
        E.center(s.st.name,90,132,story.color);
        E.center(s.st.goal,90,150,'#ffffff');
        if ((a >> 4) & 1) E.textC('CHẠM ĐỂ BẮT ĐẦU', 90, 166, '#8a8aa0');
      }
    },
    bot(E) {
      const s = this.s, out = {};
      if(s.phase==='choice')return {r:true};
      if(s.phase==='viewer')return {ap:s.t===45};
      if(s.phase==='play'&&s.st.stage===4&&ep===1)return {ap:s.delay===0&&s.t%28===0};
      if (s.phase !== 'play') return out;
      const H = this.hero(), st = s.st.stage;
      if (s.t % 30 === 0 && s.unlocked.length > 1) {
        const near = s.eb.filter(q => q.y > GY - 120).length + s.stamps.filter(q => q.y > GY - 100).length; let want;
        if (near >= 4 && s.unlocked.includes(3)) want = 3;
        else if ((s.boss && s.boss.y > 20) || s.tower) want = (s.t % 600 < 300) ? 0 : 2;
        else if (st === 4) want = 2; else if (s.en.length >= 4) want = 1; else want = 2;
        if (want !== s.h && s.swapT === 0 && s.unlocked.includes(want)) out.swapTo = want;
      }
      let tx = 90;
      if (s.boss && s.boss.y > 10) tx = s.boss.x + 30 + Math.sin(s.boss.t / 80 + 0.4) * 10;
      else if (s.tower && s.tower.y > 0) tx = s.tower.x;
      else if (st === 4) { let best = null; for (const c of s.coins) if (c.y > 60 && (!best || c.y + c.v > best.y + best.v)) best = c; if (best) tx = best.x; }
      else { let low = null; for (const e of s.en) if (e.y > 0 && (!low || e.y > low.y)) low = e; if (low) tx = low.x; }
      const hy = GY - 16, sp = H.sp; let best = s.x, bv = -1e9;
      const danger = s.eb.concat(s.stamps);
      for (let x = 12; x <= 168; x += 3) {
        const tReach = Math.abs(x - s.x) / sp; let v = -Math.abs(x - tx) * 0.5 - Math.abs(x - s.x) * 0.05;
        for (const q of danger) { if (q.vy <= 0) continue; for (let k = 0; k < 60; k += 2) { const bx = q.x + q.vx * k, by = q.y + q.vy * k; if (Math.abs(by - hy) < 13) { const px = k < tReach ? s.x + Math.sign(x - s.x) * sp * k : x; if (Math.abs(bx - px) < 15) v -= 900 / (1 + k * 0.12); } } }
        for (const e of s.en) { const t = (hy - e.y) / 0.9; if (t > -5 && t < 50 && Math.abs(e.x - x) < 18) v -= 300; }
        if (v > bv) { bv = v; best = x; }
      }
      out.l = best < s.x - 1.5; out.r = best > s.x + 1.5;
      return out;
    }
  };
  G.select(1); E.boot(G);
})(globalThis.E, globalThis.H7);
