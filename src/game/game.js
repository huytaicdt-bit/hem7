(function(E, stories){
  const ART=globalThis.H7Atlas(E);
  Object.assign(ART,globalThis.H7Heroes(E,ART));
  Object.assign(ART,globalThis.H7Khach(E,ART));
  const CINE=globalThis.H7Cinema(E,ART);
  const {BA,CO,XEOM,ONG,BO,DEP,CU,VUA_MAT,KHIEN,KHIEN_HA,DRONE,TRAU,KING,PHONE,DUM,BUA,act}=ART;
  // Bốn loại bot: nửa rộng và nửa cao của vùng trúng, điểm, màu nổ.
  const KINDS={
    bo:{spr:BO,hp:3,rw:9,rh:8,pts:10,col:['#2aa04a','#3cdcd0','#fff']},
    khien:{spr:KHIEN,hp:6,rw:12,rh:16,pts:30,col:['#b84226','#e8982a','#fff']},
    drone:{spr:DRONE,hp:5,rw:15,rh:9,pts:25,col:['#5e6c84','#ff4646','#fff']},
    trau:{spr:TRAU,hp:46,rw:18,rh:15,pts:50,col:['#3c4458','#e8982a','#fff']}
  };
  const JOIN=['BÀ TƯ 7/1','CÔ BA 7/1','CHÚ SÁU 7/1','ÔNG CHÍN 7/1','CỤC PHÁT CŨ'];
  const HEROES = [
    { spr: BA, name: 'BÀ TƯ', weapon:'DÉP TỰ TÌM', say:'MẤT SÓNG CHỨ DÉP VẪN CÓ GPS!', col: '#c07af0', sp: 2.4, cd: 26 },
    { spr: CO, name: 'CÔ BA', weapon:'XÔI DÍNH CHÙM', say:'KHÔNG MUA XÔI CŨNG DÍNH!', col: '#ff6a9a', sp: 2.6, cd: 13 },
    { spr: XEOM, name: 'CHÚ SÁU', weapon:'CÒI ĐÔI', say:'HUỶ CUỐC HẢ? CHÚ TỚI RỒI!', col: '#40c060', sp: 3.6, cd: 6 },
    { spr: ONG, name: 'ÔNG CHÍN', weapon:'CÒI CHẮN ĐẠN', say:'TUÝT! ĐẠN CŨNG PHẢI DỪNG!', col: '#5a8ae0', sp: 2.5, cd: 40 }
  ];
  const WHO = { ba: { spr: BA, name: 'BÀ TƯ', col: '#c07af0' }, co: { spr: CO, name: 'CÔ BA', col: '#ff6a9a' }, sau: { spr: XEOM, name: 'CHÚ SÁU', col: '#40c060' },
    chin: { spr: ONG, name: 'ÔNG CHÍN', col: '#5a8ae0' }, vua: { spr: VUA_MAT, name: 'VUA MẤT SÓNG', col: '#ff4a4a' }, cu: { spr: CU, name: 'CỤC PHÁT CŨ', col: '#e0d8a0' },
    hd: { spr: null, name: 'HOÁ ĐƠN', col: '#ffffff' }, nar: { spr: null, name: '', col: '#c0b0d0' } };

  const GY = 280;
  Object.assign(WHO,{
    unknown:{name:'GIỌNG TRONG CHÒI',col:'#95f9ff'},
    sky:{name:'BÀ TƯ HẺM TRÊN',col:'#cfbcff',spr:BA},ma:{name:'GIỌNG QUEN',col:'#ffdd99'},guest:{name:'KHÁCH',col:'#ffa7a7'},
    la:{name:'GIỌNG LẠ',col:'#7fe9ff'},pin:{name:'VUA HẾT PIN',col:'#ff7a45',spr:ART.KING_MAT},may:{name:'MÁY CŨ CỦA CHÚ SÁU',col:'#ffb98a',spr:PHONE.met},dum:{name:'TIẾN SĨ ĐÙM',col:'#7dff9a',spr:ART.DUM_MAT}
  });
  let ep, story, FLOW, CHECKPOINT = 0;
  function wifiIcon(x, y, n, c, off) { for (let i = 0; i < 4; i++) { const h = 2 + i * 2; E.rect(x + i * 4, y + 8 - h, 3, h, i < n ? c : off); } }

  Object.assign(ART,{CINE,KINDS,HEROES});
  const memes=globalThis.H7Memes(E,ART);
  const G = {
    memes,
    kit:ART,
    song: { seed: 707, bpm: 150, key: 50, mode: 'minor', prog: [0, 5, 3, 4], bars: 8, busy: 0.3, kick2: true },
    sfx: {
      ...memes.sounds,
      bop: { w: 'noise', f: [1800, 300], d: 0.12, v: 0.4 }, dep: { w: 'sq', f: [300, 900], d: 0.12, v: 0.12, duty: 0.25 },
      xoi: { w: 'tri', f: [700, 400], d: 0.06, v: 0.2 }, bip: { w: 'sq', f: [880], d: 0.05, v: 0.07, duty: 0.5 },
      tuyt: { w: 'sq', f: [2200, 2600], d: 0.3, v: 0.12, duty: 0.5, arp: [0, 1, 0, 1], ar: 30 }, swap: { w: 'sq', f: [520], d: 0.18, v: 0.16, arp: [0, 7, 12], ar: 20 },
      boom: { w: 'noise', f: [3000, 200], d: 0.25, v: 0.3 }, hurt: { w: 'sq', f: [700, 90], d: 0.45, v: 0.3, duty: 0.5 },
      shot404: { w: 'sq', f: [400, 250], d: 0.08, v: 0.06 }, alarm: { w: 'sq', f: [440, 880], d: 0.6, v: 0.2, duty: 0.5, arp: [0, 0, 12, 12], ar: 8 },
      ult: { w: 'sq', f: [262], d: 0.9, v: 0.25, arp: [0, 4, 7, 12, 16, 19, 24], ar: 18 }, big: { w: 'noise', f: [2500, 50], d: 1.3, v: 0.5, curve: 0.6 },
      wifi: { w: 'sq', f: [660], d: 0.6, v: 0.22, arp: [0, 5, 7, 12, 17, 19, 24], ar: 14 }, talk: { w: 'sq', f: [600], d: 0.04, v: 0.05, duty: 0.25 },
      coin: { w: 'sq', f: [988, 1319], d: 0.12, v: 0.15, duty: 0.5 }, stage: { w: 'sq', f: [392], d: 0.7, v: 0.2, arp: [0, 4, 7, 12], ar: 10 },
      spoon:{w:'tri',f:[1440,1840],d:.38,v:.28},
      zap:{w:'saw',f:[1900,120],d:.22,v:.16,arp:[0,12,5,17,2],ar:55},ting:{w:'tri',f:[2350,2300],d:.5,v:.3,curve:2.4},
      snore: { w: 'noise', f: [300, 120], d: 0.5, v: 0.15 }
    },
    select(n) {
      story=stories[n]; ep=story.classic?4:n; this.episode=n; CHECKPOINT=0;
      this.id='hem7-'+story.key; this.title=story.title; this.winText=story.win;
      this.city=globalThis.H7City(E,story,n);
      WHO.vua.name=story.boss;
      Object.assign(this,globalThis.H7Art({E,ep,story,HEROES,WHO,...ART,CINE,wifiIcon}));
      FLOW=[];
      story.cuts.forEach((lines,i)=>{
        FLOW.push({lines});
        if(i<4) FLOW.push({stage:i+1,name:'MÀN '+(i+1)+' - '+story.goals[i][0],goal:story.goals[i][1],
          heroes:i===0?[0]:i===1?[0,1,2]:i===3&&ep===3?[1,2,3]:[0,1,2,3]});
      });
      this.flow=FLOW;
      this.savedScore=0;this.highlight=null;
    },
    init(){
      this.s={score:CHECKPOINT?this.savedScore:0,step:0,t:0};
      if(!CHECKPOINT)E.stageMusic(1);
      this.enter(CHECKPOINT);
    },
    enter(i){
      const s=this.s,F=FLOW[i];
      if(!F){
        // Đợi hết cả cảnh sau danh đề mới ăn mừng.
        if(s.phase!=='party'){
          s.phase='party';s.t=0;E.pops=[];E.parts=[];
          memes.start(s,'party');
          return;
        }
        if(s.lines)s.li=Math.min(s.li,s.lines.length-1);
        CHECKPOINT=0;
        E.over(s.score,true);
        return;
      }
      s.reaction=null;s.cooldown=0;s.combo=0;s.lastKill=-200;
      s.step=i;s.t=0;E.parts=[];E.pops=[];E.flashT=0;E.shakeT=0;
      if(i===0&&story.cinema){s.phase='cinema';s.lines=F.lines;s.li=0;s.lt=0;E.volume(.33);return;}
      if(F.lines) return this.cut(F.lines);
      CHECKPOINT=i; this.savedScore=s.score;
      Object.assign(s,{phase:'intro',st:F,unlocked:F.heroes,h:F.heroes[0],x:90,
        swapT:0,cd:0,bars:4,inv:115,shield:true,sh:[],eb:[],en:[],boss:null,tower:null,bill:null,
        coins:[],stamps:[],kills:0,money:0,meter:0,ult:0,taunt:null,done:0,lastHit:'',leak:0,
        charge:0,delay:0,bolt:0,beat:0,lastNote:0,magnet:0,
        arcs:[],aimed:false,firstCoin:false,side:0,hold:0,bonus:0,warning:0,distort:0,direction:0,
        face:1,recoil:0,team:4,joined:0});
      if(ep===1&&F.stage===4) s.h=3;
      E.volume(.45);E.stageMusic(F.stage);
      E.sfx('stage');
    },
    cut(lines){
      Object.assign(this.s,{phase:'cut',lines,li:0,lt:0});
      this.sound();
    },
    sound(){
      const s=this.s,line=s.lines[s.li];
      if(this.moment()>=0){
        s.lt=line[1].length;
        if(!line[3])E.sfx(ep===5?'spoon':'swap');
      }
      if(line[3]) E.sfx(line[3]);
      if(line[2]==='flash'||line[2]==='strike'||line[2]==='rewind'){E.shake(3,16);E.flash(3);}
      E.volume((line[2]==='black'||line[2]==='rewind') ? .10 : .25);
    },
    skip(){
      const s=this.s;
      if(!E.dead&&(s.phase==='party'||this.celebrating()))return this.enter(s.step+1);
      if(s.phase==='cinema'&&!E.dead)return this.cut(s.lines);
      if(s.phase!=='cut'||E.dead)return;
      if(s.step===-1){s.phase='return';s.t=0;return;}
      this.enter(s.step+1);
    },
    celebrating(){
      const s=this.s;
      return s.phase==='play'&&s.done&&s.st.stage<=2;
    },
    update(E,inp){
      const s=this.s;
      if(s.reaction&&!E.won)memes.tick(s);
      if(E.dead)return;
      s.t++;
      if(s.phase==='party'){
        if(s.t>=memes.clips.party.duration||inp.ap)this.skip();
        return;
      }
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
      if(s.phase==='cinema'){
        const [i,k]=CINE.at(s.t-1),cue=CINE.opening[i][2];
        if(k===0&&cue)E.sfx(cue);
        if(inp.ap&&s.t>20&&k>8)s.t=i+1<CINE.opening.length?CINE.starts(i+1):CINE.length;
        if(s.t>=CINE.length)this.cut(s.lines);
        return;
      }
      if(s.phase==='intro'){if(s.t>144 || (inp.ap&&s.t>12)){s.phase='play';s.t=0;s.swapT=144;}return;}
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
      E.pops=[];E.parts=[]; E.volume(.21);
    },
    move(inp){
      const s=this.s,sp=this.hero().sp,from=s.x;
      if(inp.pdown)s.x+=Math.max(-sp,Math.min(sp,(inp.px-s.x)*0.35));
      else s.x+=(Number(!!inp.r)-Number(!!inp.l))*sp;
      s.x=Math.max(12,Math.min(168,s.x));
      s.direction=Math.abs(s.x-from)>.15?Math.sign(s.x-from):0;
      if(s.direction)s.face=s.direction;
    },
    hero() { return HEROES[this.s.h]; },
    swap(to) {
      const s = this.s, U = s.unlocked; if (U.length < 2) return;
      s.h = to === undefined ? U[(U.indexOf(s.h) + 1) % U.length] : to; s.swapT = 144; s.cd = 4;
      E.sfx('swap'); E.burst(s.x, GY - 16, 16, [HEROES[s.h].col, '#fff', '#ffd23f'], 2, 20);
    },
    spawn(k,x,y,o){
      const e={k,x,y,x0:x,ph:0,amp:0,hp:KINDS[k].hp,slow:0,sp:.9,t:0,guard:k==='khien'?10:0,...o};
      this.s.en.push(e);return e;
    },
    swarm(x,y,sp,amp,gap=0){
      for(let i=0;i<3;i++)this.spawn('bo',x,y-i*16*(gap?0:1),{x0:x+(i-1)*gap,ph:i*(gap?1:.7),amp,sp});
    },
    fire() {
      const s = this.s, x = s.x, y = GY - 34;if(s.h!==2)s.recoil=9;
      if (s.h === 0) { s.sh.push({ k: 'dep', bua:this.hammer(), x, y, vx: 0, vy: -4.6, dmg: 7, r: 0 }); E.sfx('dep'); }
      if(ep===2&&s.st.stage===1&&s.t%52<26){
        s.sh.push({k:'dep',x:180-x,y:49,vx:0,vy:3.1,dmg:7,r:0,mirror:true});
      }
      if (s.h === 1) { for (const vx of [-0.9, 0, 0.9]) s.sh.push({ k: 'xoi', x, y, vx, vy: -4.2, dmg: 1.8 }); E.sfx('xoi'); }
      if (s.h === 2) { for(const dir of [-1,1])s.sh.push({ k: 'bip', x:x+dir*6, y:y+8, vx:dir*.04, vy:-6.5, dmg:1.25 }); if (s.t % 18 < 6) E.sfx('bip'); }
      if (s.h === 3) { s.sh.push({ k: 'tuyt', x, y, vx: 0, vy: -3.2, dmg: 10, w: 16, hitset: [] }); E.sfx('tuyt'); }
    },
    // Truyện "Nếu bà cầm búa": hai màn đầu bà dùng búa sấm, tới trùm thì quay về với dép.
    hammer(){return ep===8&&this.s.st.stage<3;},
    // Búa trúng một con là sét nhảy sang ba con gần nhất.
    chain(from,to){
      const s=this.s;
      const near=s.en.filter(e=>e!==to&&e.hp>0&&e.y>0&&Math.hypot(e.x-from.x,e.y-from.y)<72).sort((a,b)=>Math.hypot(a.x-from.x,a.y-from.y)-Math.hypot(b.x-from.x,b.y-from.y)).slice(0,3);
      let at=from;
      for(const e of near){
        s.arcs.push({x:at.x,y:at.y,X:e.x,Y:e.y,l:9});at=e;
        if(e.guard>0){e.guard=0;e.fl=2;continue;}
        e.hp-=3;e.fl=3;s.meter+=1;if(e.hp<=0)this.down(e,'zap');
      }
      E.sfx('zap');
    },
    down(e,by){
      const s=this.s,D=KINDS[e.k];
      s.score+=D.pts;s.kills++;memes.kill(s,by);E.sfx(e.k==='trau'?'big':'boom');E.burst(e.x,e.y,e.k==='bo'?12:26,D.col,2.2);
      if(e.k==='trau'){E.shake(3,14);E.pop('TRÂU SẬP!',e.x,e.y-16,'#ffd46e',2);}
    },
    // Tiến Sĩ Đùm giơ hai ngón theo từng đợt. Lúc đó chỉ dép mới trúng.
    guarding(){const B=this.s.boss;return ep===8&&!!B&&B.y>20&&B.t%330>=170;},
    stageWin(){
      const s=this.s; if(s.done)return;
      s.done=s.t; s.score+=500+s.bars*100; s.eb=[]; s.en=[]; s.stamps=[];s.coins=[];s.sh=[];
      s.swapT=0;s.ult=0;s.taunt=null;
      E.pops=[];
      s.reaction=null;
      if(s.st.stage<=2){
        memes.start(s,['siu','cook','drift'][s.h]);
        return;
      }
      if(ep===1&&s.st.stage===4){E.volume(.15);return;}
      if(s.st.stage===3){E.sfx('big');E.shake(4,24);E.flash(4);s.score+=500;}
      else E.sfx('wifi');
      if(s.st.stage!==3)E.pop(s.st.stage===4?(ep===7?'ĐẦY PIN!':'XONG RỒI!'):'QUA MÀN!',90,150,story.color,2);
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
      }else if(s.beat>1&&++s.charge>=225){
        s.charge=0; s.bars--; s.delay=35;
        E.shake(3,20);E.sfx('hurt');E.pop('LỠ NHỊP!',90,135,'#ff6565',2);
        if(!s.bars){memes.lose(s);E.over(s.score);}
      }
    },
    drops(){
      const s=this.s,t=s.t,R=E.R;
      if(!s.bill)s.bill={x:90,y:-40,t:0};
      if(ep===2){
        // Only the next missing fragment drops again after a miss.
        if(!s.coins.length && t%24===6)s.coins.push({x:[32,148,56][s.money],y:-8,v:1});
      }else if(t%(ep===5||ep===8?52:25)===1){
        let v=ep===5||ep===8?1:ep===7?(R.chance(.2)?10:5):R.chance(.17)?50:10;
        if(ep===4&&!story.classic&&t===51)v=50;
        const pull=ep===4&&!story.classic&&!s.firstCoin&&v===50;
        if(pull)s.firstCoin=true;
        s.coins.push({x:R.range(15,165),y:-8,v,pull});
      }
      if(t%66===28&&t>70)s.stamps.push({x:s.bill.x+R.range(-22,22),y:60,vx:R.range(-.45,.45),vy:1.52+Math.min(.45,t/2200)});
    },
    collect(){
      const s=this.s,b=s.bill;
      b.t++; b.y+=(40-b.y)*.03; b.x=90+Math.sin(b.t/70)*50;
      for(const c of s.coins){
        c.y+=ep===2?1.28:1.6;
        if(c.pull&&c.y>90){c.x+=(s.x-c.x)*.3; s.magnet=24;}
        if(c.y>184&&Math.abs(c.x-s.x)<35)c.x+=(s.x-c.x)*.095;
        if(c.y>232&&c.y<282&&Math.abs(c.x-s.x)<20){
          c.got=true;s.money+=c.v;s.score+=ep===2||ep===5||ep===8?70:ep===7?c.v*3:c.v;E.sfx(ep===5?'spoon':'coin');
          E.pop(ep===2?['','7','/','1'][s.money]:ep===5?s.money+'/8':ep===8?s.money+'/6':'+'+c.v+(ep===4?'K':ep===7?'%':''),c.x,225,story.color);
        }
      }
      const target=ep===2?3:ep===5?8:ep===7?100:ep===8?6:300;
      if(s.coins.some(c=>!c.got&&c.y>=288&&s.money>0&&s.money+c.v>=target))memes.react(s,'rain');
      s.coins=s.coins.filter(c=>!c.got&&c.y<288);
      if(s.magnet)s.magnet--;
      for(const q of s.stamps){q.x+=q.vx;q.y+=q.vy;}
      if(s.money<target)return false;
      s.money=target; E.pops=[];s.coins=[];s.stamps=[];s.sh=[];s.reaction=null;
      if(ep===3){s.phase='viewer';s.t=0;E.sfx('alarm');E.volume(.21);}
      else if(ep===5)this.choice();
      else this.stageWin();
      return true;
    },
    play(E, inp) {
      const s=this.s,R=E.R,st=s.st.stage;
      if(s.done){
        if(this.celebrating()){
          if(!s.reaction||inp.ap)this.skip();
        }else if(s.t-s.done>(st===3?88:65))this.enter(s.step+1);
        return;
      }
      if(st===4&&ep===1)return this.relay(inp);
      if(s.cooldown)s.cooldown--;
      if(s.warning)s.warning--;
      if(s.bonus)s.bonus--;
      this.clues();
      const timeScale=s.distort>0?(ep===4?-1:0):1;
      // ---- sinh quái theo màn ----
      if (st === 1 && s.t % 71 === 20) {
        const x0=ep===1?s.predict:R.range(30,150),wave=(s.t-20)/71,mid=Math.max(38,Math.min(142,x0));
        if(wave%8===7)this.spawn('drone',mid,-20,{ty:R.range(66,96),ph:R.range(0,6)});
        else if(wave%4===3)this.spawn('khien',mid,-22);
        else this.swarm(x0,-10,.72+Math.min(.38,s.t/3600),R.range(20,45));
      }
      if (st === 2) {
        if (s.t % 80 === 20 && !s.tower) {
          if(s.t===180)this.spawn('drone',R.range(50,130),-20,{ty:78,ph:R.range(0,6)});
          else this.swarm(R.range(30,150),-10,1,R.range(20,45));
        }
        if (s.t === 360) { s.tower = { x: 90, y: -70, hp: 92, max: 92, t: 0, hit: 0 }; E.sfx('alarm'); E.pop(story.tower,90,120,story.color,2); }
      }
      if (st === 3 && s.t === 30) { s.boss = { x: 60, y: -60, hp: 238, max: 238, t: 0, hit: 0 }; E.sfx('alarm'); E.pop(story.boss,90,120,story.color,2); }
      if(st===4)this.drops();
      this.move(inp);
      if(inp.ap)this.swap();
      if (inp.swapTo !== undefined && inp.swapTo !== s.h && s.unlocked.includes(inp.swapTo)) this.swap(inp.swapTo);
      const H=this.hero();
      if(s.recoil)s.recoil--;
      if (!s.ult && --s.cd <= 0) { s.cd = H.cd; this.fire(); }
      if (s.swapT > 0) s.swapT--; if (s.inv > 0) s.inv--;
      // ---- đạn ta ----
      const B = s.boss, T = s.tower;
      for (const b of s.sh) {
        if (b.k === 'dep') {
          b.r++;
          if(b.back){
            b.vy+=.33;b.vx=(s.x-b.x)*.12;
          }else if(!b.mirror){
            let target=null;
            for(const e of s.en){
              if(e.hp>0&&e.y>=0&&e.y<b.y+4&&Math.abs(e.x-b.x)<55&&(!target||e.y>target.y))target=e;
            }
            const tx=target?target.x:B?B.x+30:T?T.x:b.x;
            b.vx=Math.max(-2.5,Math.min(2.5,(tx-b.x)*.23));
          }
          b.y+=b.vy;b.x+=b.vx;
        }
        else if (b.k === 'tuyt') { b.y += b.vy; b.w = Math.min(44, b.w + 0.8); }
        else { b.x += b.vx; b.y += b.vy; }
        const near = (ex, ey, rw, rh) => Math.abs(b.x - ex) < rw + (b.w || 3) && Math.abs(b.y - ey) < rh;
        for (const e of s.en) {
          if (e.hp <= 0 || b.gone) continue;
          const D=KINDS[e.k];
          if (b.k === 'tuyt' ? (!b.hitset.includes(e) && near(e.x, e.y, D.rw-3, D.rh)) : (!b.back && near(e.x, e.y, D.rw, D.rh))) {
            // Khiên đỡ được 10 sát thương. Tiếng còi Ông Chín bắt hạ khiên ngay.
            if(e.guard>0){
              e.fl=2;e.guard=b.k==='tuyt'?0:e.guard-b.dmg;
              if(b.k==='tuyt')b.hitset.push(e);else if(b.k==='dep'){b.back=true;b.vy=-1;}else b.gone=true;
              E.sfx('bop');E.pop(e.guard>0?'CHẶN!':b.k==='tuyt'?'HẠ KHIÊN!':'VỠ KHIÊN!',e.x,e.y-20,'#ffb35c');
              if(e.guard<=0)E.burst(e.x+7,e.y+4,14,KINDS.khien.col,1.8);
              continue;
            }
            e.hp -= b.dmg; e.fl = 3; s.meter += 2;
            if (b.k === 'xoi') {
              for(const friend of s.en)if(Math.hypot(friend.x-e.x,friend.y-e.y)<38)friend.slow=125;
              E.burst(e.x,e.y,6,['#fff7d8','#ff9950'],1.2,13);b.gone=true;
            } else if (b.k === 'tuyt') b.hitset.push(e);
            else if (b.k === 'dep') { b.back = true; b.vy = -1; E.sfx('bop'); E.pop('BỐP!', e.x, e.y - 8, '#ffee55'); } else b.gone = true;
            if(e.hp<=0)this.down(e,b.k);
            if(b.bua)this.chain(e,e);
          }
        }
        if (b.k === 'tuyt') for (const q of s.eb) if (Math.abs(q.x - b.x) < b.w && Math.abs(q.y - b.y) < 8) q.gone = true;
        if (!b.gone && !b.back) for (const q of s.stamps) if (!q.gone && Math.abs(q.x - b.x) < 9 + (b.w || 0) && Math.abs(q.y - b.y) < 8) { q.gone = true; if (b.k !== 'tuyt') b.gone = true; s.score += 5; E.burst(q.x, q.y, 8, ['#ff4a4a', '#fff'], 1.5); E.sfx('boom'); }
        const tgt = B && B.y > 0 ? { o: B, x0: B.x, x1: B.x + 60, y0: B.y + 4, y1: B.y + 56 } : (T && T.y > -20 ? { o: T, x0: T.x - 16, x1: T.x + 16, y0: T.y, y1: T.y + 70 } : null);
        if (tgt && !b.gone && !b.back && b.x+(b.w||3)>tgt.x0 && b.x-(b.w||3)<tgt.x1 && b.y < tgt.y1 && b.y > tgt.y0) {
          const O = tgt.o;
          if(O===B&&this.guarding()){
            if(b.k!=='dep'){
              b.gone=true;E.burst(b.x,b.y,3,['#fff','#7dff9a'],1.4,10);
              if(!s.blocked||s.t-s.blocked>34){s.blocked=s.t;E.sfx('ting');E.pop('HAI NGÓN!',B.x+30,B.y+66,'#7dff9a');}
              continue;
            }
            b.dmg*=1.6;
          }
          O.hp -= b.dmg; O.hit = b.k==='dep'?12:3; s.score += Math.round(b.dmg * 2); s.meter += b.dmg;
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
        const slow=e.slow>0?.45:1,speed=e.y<0?1:timeScale;if(e.slow>0)e.slow--;
        if(speed>0)e.t++;
        if(e.k==='bo'){
          e.y+=e.sp*slow*speed;e.ph+=speed*.05*slow;
          const x=Math.max(10,Math.min(170,e.x0+Math.sin(e.ph)*e.amp));e.dir=x<e.x?-1:1;e.x=x;
        }else if(e.k==='khien'){
          e.y+=.52*slow*speed;e.x=e.x0+Math.sin(e.t/40)*6;
        }else if(e.k==='drone'){
          if(e.t<560){e.y+=(e.ty-e.y)*.03;e.x=Math.max(22,Math.min(158,e.x0+Math.sin(e.t/60+e.ph)*34));}else e.y-=1.2;
          if(e.t>70&&e.t<560&&speed>0&&e.t%118===70&&!s.ult){
            const a=Math.atan2(GY-16-e.y,s.x-e.x);
            s.eb.push({k:'ping',x:e.x,y:e.y+12,vx:Math.cos(a)*1.45,vy:Math.sin(a)*1.45});E.sfx('shot404');
          }
          if(e.y<-40)e.hp=0;
        }else if(e.k==='trau'){
          // Cào đất hai giây rồi lao thẳng xuống đúng cột đang đứng.
          if(!e.run){e.y+=(150-e.y)*.05;e.x+=Math.max(-.5,Math.min(.5,s.x-e.x))*slow;if(e.t>125){e.run=true;E.sfx('alarm');}}
          else{e.y+=2.5*slow*speed;if(e.t%4===0)E.burst(e.x,e.y-14,2,['#8a8a8a','#cfcfcf'],1,14);}
        }
        if(e.y>GY-6&&e.hp>0){
          e.hp=0;s.leak++;E.pop(e.k==='trau'?'HÚC SẬP MẠNG!':'LỌT RỒI!',e.x,GY-20,'#ff6a6a');
          if(e.k==='trau')E.shake(4,15);
        }
      }
      if(st===1&&s.kills>=20)return this.stageWin();
      // ---- cột ăng-ten (màn 2) ----
      if (T) {
        T.t++; T.y += (46 - T.y) * 0.03;
        if(ep===3){if(!s.bonus)T.x+=(s.x-T.x)*.023;}
        else T.x=90+Math.sin(T.t/90)*45;
        if (T.hit > 0) T.hit--;
        if (T.y > 20) {
          if (T.t % 98 === 0) { for (const vx of [-0.8, 0, 0.8]) s.eb.push({ x: T.x, y: T.y + 60, vx, vy: 1.53 }); E.sfx('shot404'); }
          if(T.t%160===80){
            if((T.t/160|0)%3===2)this.spawn('khien',Math.max(38,Math.min(142,T.x)),T.y+40);
            else for(const d of [-25,25])this.spawn('bo',T.x,T.y+40,{x0:T.x+d,ph:d,amp:15,sp:1.1});
          }
        }
      }
      // ---- trùm (màn 3) ----
      if (B && !s.done) {
        B.t++; B.y += (41 - B.y) * 0.03; B.x = 60 + Math.sin(B.t / 80) * 48; if (B.hit > 0) B.hit--; if(B.atk>0)B.atk--;
        const cx = B.x + 30, cy = B.y + 32, rage = B.hp < B.max * 0.5;
        if (B.y > 20 && !s.ult) {
          if (B.t % (rage ? 74 : 96) === 0) { B.atk=26;for (let i = -2; i <= 2; i++) s.eb.push({ x: cx, y: cy, vx: i * 0.56, vy: 1.54 }); E.sfx('shot404'); }
          if (B.t % 139 === 50) { const a = Math.atan2(GY - 16 - cy, s.x - cx); for (const da of [-0.1, 0.1]) s.eb.push({ x: cx, y: cy, vx: Math.cos(a + da) * 1.85, vy: Math.sin(a + da) * 1.85 }); }
          if(B.t%240===120){
            const turn=(B.t/240|0)%4,x=Math.max(38,Math.min(142,cx));B.atk=30;
            // Trâu ra ngay lượt hai để ai cũng gặp trước khi trùm gục.
            if(turn===2)this.spawn('drone',x,cy,{ty:R.range(104,122),ph:R.range(0,6)});
            else if(turn===3)this.spawn('khien',x,cy+14);
            else if(turn===1){this.spawn('trau',x,cy+10);E.pop('TRÂU NGỐN DATA!',x,cy+44,'#ffd46e');}
            else this.swarm(cx,cy,1.3,18,30);
          }
          if (rage && B.t % 217 === 30) { for (let i = 0; i < 9; i++) { const a = 0.35 + i / 8 * 2.44; s.eb.push({ x: cx, y: cy, vx: Math.cos(a) * 1.4, vy: Math.sin(a) * 1.4 }); } E.sfx('shot404'); }
          if (B.t % 200 === 10) {
            s.taunt = { s: R.pick(story.taunts), l: 80 };
            if(s.h===0)memes.react(s,'ask');
          }
          if (rage && !B.raged) { B.raged = true; E.pop('NỔI ĐIÊN!', 90, 110, '#ff4a4a', 2); E.sfx('alarm'); s.taunt = { s: story.taunts[0], l: 90 }; }
        }
      }
      if (s.taunt && --s.taunt.l <= 0) s.taunt = null;
      s.meter = Math.min(s.meter, 155);
      if(ep===7&&st===3&&B&&!s.done){
        // Trùm càng yếu, hàng xóm kéo ra càng đông. Đủ chín người mới tung được chiêu chung.
        if(s.joined)s.joined--;
        const due=4+[.9,.79,.68,.57,.46].filter(v=>B.hp<B.max*v).length;
        if(s.team<due&&!s.joined&&!s.ult){
          E.pop(JOIN[s.team-4]+' VÔ ĐỘI!',90,150,'#ffe08a');s.team++;s.joined=48;
          E.sfx(s.team===9?'wifi':'swap');E.burst(this.slot(s.team-1),GY-20,22,['#ffe08a','#8dffc4','#fff'],2);
          if(s.team===9){s.eb=[];s.inv=Math.max(s.inv,90);E.flash(3);E.pop('ĐỦ MẶT 9/9!',90,176,'#8dffc4',2);}
        }
        if(s.t%34===0&&!s.ult&&B.y>10)s.sh.push({k:'phu',x:this.slot((s.t/34|0)%s.team),y:GY-22,vx:0,vy:-4.4,dmg:.9});
      }
      if(st===3&&s.meter>=155&&!s.ult&&B&&B.y>20&&!s.done&&(ep!==7||s.team===9&&!s.joined)){
        s.ult=1;s.meter=0;s.taunt=null;s.inv=Math.max(s.inv,130);
        s.sh=[];s.eb=[];s.en=[];E.pops=[];E.sfx('ult');
      }
      if(s.ult){
        s.ult++;
        if(s.ult===72){
          E.sfx('big');E.flash(4);E.shake(5,24);
          B.hp-=50;B.hit=20;s.score+=100;
          if(B.hp<=0){this.stageWin();return;}
          memes.start(s,'cinema');
        }
        if(s.ult>112)s.ult=0;
      }
      if(B)memes.boss(s,B);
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
        for (const q of s.eb) if (!q.gone && Math.abs(q.x - s.x) < 6 && Math.abs(q.y - hy) < 10) { hit = true; q.gone = true; }
        for (const q of s.stamps) if (!q.gone && Math.abs(q.x - s.x) < 11 && Math.abs(q.y - hy) < 12) { hit = true; q.gone = true; }
        for (const e of s.en) if (e.hp > 0 && e.k!=='drone' && Math.abs(e.x - s.x) < KINDS[e.k].rw+2 && Math.abs(e.y - hy) < 14) { hit = true; e.hp = 0; }
        if (s.leak >= 3) { hit = true; s.leak = 0; } // cứ 3 con bọ lọt xuống đường là mất một vạch
        if (hit) {
          if(s.bars===1&&s.shield){
            memes.start(s,'respect');
            s.shield=false;s.inv=210;s.eb=[];s.stamps=[];s.en=[];
            E.pop('HẺM ĐỠ GIÙM!',90,210,'#7cfff4',2);E.sfx('wifi');
            E.burst(s.x,hy,25,['#7cfff4','#fff'],2);
          }else{
          s.bars--; s.inv = 166; E.sfx('hurt'); E.shake(5, 20); E.flash(3); E.burst(s.x, hy, 24, ['#40e0ff', '#fff', H.col], 3);
          E.pop(s.bars > 0 ? 'MẤT 1 VẠCH!' : (ep===7?'SẬP NGUỒN!':'MẤT SÓNG!'), s.x, hy - 30, '#ff6a6a');
          if (s.bars <= 0) { E.sfx('big'); memes.lose(s); E.over(s.score); }
          else memes.hurt(s);
          }
        }
      }
      s.eb = s.eb.filter(q => !q.gone && q.y < GY + 4 && q.y > -20 && q.x > -10 && q.x < 190);
      s.stamps = s.stamps.filter(q => !q.gone && q.y < GY + 4);
      s.en = s.en.filter(e => e.hp > 0 && e.y < 340);
    },

    slot(i){return [16,46,76,106,136,164,31,121,91][i];},

    // ---------- vẽ ----------
    scene(sky,dark,f){ this.city.draw(sky,dark,f); },
    drawBill(x, y, owed, f) {
      E.rect(x - 34, y, 68, 44, '#f4f0e0'); E.rectb(x - 34, y, 68, 44, '#000'); E.rect(x - 34, y + 40, 68, 4, '#d8d0b8');
      E.textC('HOÁ ĐƠN', x, y + 4, '#a00020'); E.rect(x - 26, y + 12, 52, 1, '#999');
      E.rect(x - 22, y + 16, 8, 4, '#000'); E.rect(x + 14, y + 16, 8, 4, '#000'); E.rect(x - 22, y + 14, 10, 1, '#000'); E.rect(x + 12, y + 14, 10, 1, '#000');
      E.textC(owed !== undefined ? 'NỢ ' + owed + 'K' : 'NỢ 300K', x, y + 26, '#000'); E.textC('TRỄ HẠN!', x, y + 34, (f >> 3) & 1 ? '#ff2020' : '#a00020');
    },
    draw(E) {
      const s = this.s, f = E.frame;
      E.off(E.shx, E.shy);
      if(s.phase==='party'||this.celebrating()||(E.dead&&!E.won&&s.reaction)){
        const a=s.reaction;
        return memes.draw(a.id,a.age,a.hero,a.line);
      }
      if(s.phase==='cinema')return void CINE.play(Math.min(s.t,CINE.length-1));
      if(s.phase==='cut')return this.drawCut();
      if(s.phase==='choice'||s.phase==='return'||s.phase==='viewer')return this.drawChoice();
      const st = s.st.stage;
      this.scene('red',.35,f);
      this.decor(st);
      if(st===4&&ep===1&&s.phase==='play')return this.drawRelay();
      const B = s.boss, T = s.tower, Bi = s.bill;
      if(B&&!s.done){
        E.glow(B.x+30,B.y+25,42,27,B.hit?'#ffad78':story.color,B.hit ? .43:.18);
        const pose=B.hit>3&&s.lastHit==='dep'||s.ult>70?'dau':ep===8?(!this.guarding()?'dung':s.sh.some(b=>b.k==='dep'&&!b.back&&b.y<190)?'so':'danh'):B.atk?'danh':'dung';
        this.enemy(B.x,B.y,B.hp/B.max,pose);
      }
      if (T) {
        for (let i = 0; i < 70; i += 2) { const w = 4 + i * 0.25; E.rect(T.x - w, T.y + i, 2, 2, '#1a1a1a'); E.rect(T.x + w - 2, T.y + i, 2, 2, '#1a1a1a'); if (i % 10 === 0) E.rect(T.x - w, T.y + i, w * 2, 1, '#2a2a2a'); }
        E.glow(T.x,T.y-10,15,15,'#ff394a',.38+.12*Math.sin(f/7));
        for(let j=0;j<6;j++){
          const y=T.y+11*j,w=3+j*2.6;
          E.line(T.x-w,y,T.x+w+1,y+11,'#7e93bc');
          E.line(T.x+w,y,T.x-w-1,y+11,'#446398');
        }
        E.rect(T.x - 2, T.y - 8, 4, 10, '#1a1a1a'); E.circ(T.x, T.y - 10, 3, (f >> 3) & 1 ? '#ff2020' : '#600');
        for (const r of [8, 14]) if ((f >> 4) % 2) E.ring(T.x, T.y - 10, r + (f % 16) / 4, '#ff4a4a');
        if (T.hit) E.rect(T.x - 10, T.y + 20, 20, 30, '#ffffff');
      }
      if(T)this.towerArt(T);
      if(Bi)this.dropArt(Bi);
      if(st===3&&s.done)this.reveal();
      if(ep===7&&st===3)for(let i=0;i<Math.min(s.team,8);i++){
        if(i===s.h)continue;
        const pose=s.done?'nhay':i===s.team-1&&s.joined>20?'nhay':(f+i*13)%90<14?'danh':'dung',hop=s.done?Math.abs(Math.sin(f/7+i))*7:0;
        act.put(i%4+1,pose,this.slot(i),GY-1-hop,1.25,this.slot(i)>90,i>3?1:0);
      }
      if(ep===7&&st===3&&s.team===9)E.sprS(CU,this.slot(8)-8.5,GY-50+Math.sin(f/14)*2,1);
      for (const e of s.en) {
        const D=KINDS[e.k],spr=e.k==='khien'&&e.guard<=0?KHIEN_HA:D.spr,y=e.y-spr.h/2;
        const x=e.x-spr.w/2+(e.k==='trau'&&!e.run&&e.t>70?(f>>1&1)-.5:0);
        E.glow(e.x,e.y,D.rw+5,D.rh+5,e.slow?'#f0b14a':e.k==='trau'&&e.t>70?'#ff3a3a':'#3cdcb0',.26);
        E.sprS(spr,x,y,1,e.k==='bo'&&e.dir<0,e.fl&&(e.k!=='trau'||f%9<2)?'#ffffff':undefined);if(e.fl)e.fl--;
        if(e.k==='drone')for(const d of [-20,11])E.rect(e.x+d,y+1,9,1,f>>1&1?'#dfe8ee':'#7a8898');
        if(e.k==='trau'&&!e.run&&e.t>70){
          if(f>>2&1)E.center('!',e.x,y-15,'#ff5a5a',2);
          for(let j=0;j<7;j++)E.rect(e.x-1,e.y+24+j*17+f%17,2,8,'#ff5a5a');
        }
        if(e.slow>0){E.rect(e.x-4,e.y+D.rh-3,3,3,'#fff');E.rect(e.x+2,e.y+D.rh-2,2,2,'#fff');}
      }
      for (const b of s.sh) {
        if (b.k === 'dep') {
          E.glow(b.x,b.y+3,7,10,'#ff6658',.32);
          if(!b.back)for(let i=1;i<4;i++)E.rect(b.x-1+i%2,b.y+4+i*2,1.5,1.5,E.mix('#ffad85','#ba465d',i/4));
          if(b.mirror)E.ring(b.x,b.y,8,story.color);
          const spr=b.bua?BUA:DEP,k=b.bua?1:2;
          if(b.bua)E.glow(b.x,b.y,15,15,'#8fd8ff',.4);
          if ((b.r >> 2) & 1) E.sprS(spr, b.x - spr.w*k/2, b.y - spr.h*k/2, k, false, undefined, b.bua&&(b.r>>3)&1); else E.sideways(spr,b.x-spr.h*k/2,b.y-spr.w*k/2,k); }
        else if(b.k==='phu'){E.glow(b.x,b.y,6,9,'#8dffc4',.5);E.rect(b.x-1,b.y-3,2,7,'#d9ffe9');E.rect(b.x-2.5,b.y-.5,5,2,'#8dffc4');}
        else if (b.k === 'xoi') { E.glow(b.x,b.y,7,7,'#ffbb65',.45); E.circ(b.x,b.y,3.5,'#c77336'); E.circ(b.x, b.y-.5, 3, '#fff4cd'); E.px(b.x + 1, b.y - 1, '#ff4a2a'); }
        else if (b.k === 'bip') {
          E.glow(b.x,b.y,5,11,'#70ff89',.52);
          E.rect(b.x-1.5,b.y,3,7,'#218567');E.rect(b.x-1,b.y,2,5,'#ffe36f');
          E.rect(b.x-.5,b.y-1,1,4,'#fff7e7');
          if(b.vx>0&&(b.y|0)%13===0)E.textC('BÍP!',b.x-6,b.y+8,'#ffec6c',1,'#21132b');
        }
        else for (let i = -b.w; i <= b.w; i++) { const y = b.y + (i * i) / (b.w * 2.2); E.px(b.x + i, y, '#bfe8ff'); E.px(b.x + i, y + 1, '#5a8ae0'); }
      }
      for (const q of s.eb) {         E.glow(q.x,q.y,12,7,'#ff1750',.32);
        E.rect(q.x-7.5,q.y-4.5,16,9,'#a83047');
        E.rect(q.x-7,q.y-4,15,8,'#2a0010'); E.textC(q.k==='ping'?'999':['','404','404','+1','<<','08','','1%','ĐÙM'][ep],q.x+.5,q.y-2,s.distort?story.color:'#ff6969'); }
      const H = this.hero();
      if(!E.dead&&!s.ult){
        E.oval(s.x,GY-.5,H.spr.w*1.18,2,'#060916');
        E.glow(s.x,GY-12,21,21,H.col,.18);
        if(s.direction)for(let j=0;j<4;j++){
          const d=(f*2+j*5)%15;
          E.rect(s.x-s.direction*(8+d),GY-1.5-j*1.3,2+j%2,.5,E.mix(H.col,'#0e0f28',d/16));
        }
        if(s.bars===1&&s.shield)E.ring(s.x,GY-17,21,'#60e7f3');
        if(s.inv===0||s.inv%12<10||s.phase==='intro'){
          const y=s.done?-Math.abs(Math.sin(f/6))*6:s.direction?-Math.abs(Math.sin(f/5))*1.2:0;
          const pose=s.done?'nhay':s.direction?'chay'+[1,2,3,2][(f/5|0)%4]:s.recoil?'danh':'dung';
          const bare=s.h===0&&this.hammer();
          act.put(s.h+1,pose+(bare?'0':''),s.x,GY+y,2,s.face<0);
          if(bare){const [hx,hy]=act.hand(pose,2,s.face<0);E.sprS(BUA,s.x+hx-8,GY+y+hy-18,1);}
        }
      }
      for(const a of s.arcs){CINE.bolt(a.x,a.y,a.X,a.Y,a.l*4,'#7fe9ff');a.l--;}
      s.arcs=s.arcs.filter(a=>a.l>0);
      if(s.ult&&B){
        const k=s.ult,cx=B.x+30,cy=B.y+25;
        for(let i=0;i<4;i++){
          const hero=HEROES[i],hx=22+i*45;
          const y=GY-36-Math.sin(Math.min(1,k/30)*Math.PI)*30;
          const top=this.city.border(hx)+14-Math.min(16,Math.abs(50-k));
          if(ep!==7)act.put(i+1,k<72?'danh':'nhay',hx,y+36,2,hx>cx);
          act.put(i+1,'danh',hx,top,1.3,hx>cx,1,undefined,true);
          if(k>18&&k<80){
            for(const from of [y,top]){
              E.line(hx-1,from,cx-1,cy,hero.col);
              E.line(hx+1,from,cx+1,cy,hero.col);
              E.line(hx,from,cx,cy,'#fff1de');
            }
          }
        }
        if(ep===7)CINE.crew(9,k*2,GY,k<72?'danh':'nhay');
        if(k>18&&k<80)E.glow(cx,cy,39,36,'#ffe685',.7);
        if(ep===7)E.off(0,-55);
        E.rect(9,190,162,25,'#0b0c21');
        E.rect(9,190,162,1,story.color);E.rect(9,214,162,1,story.color);
        E.center(ep===7?'CHÍN NGƯỜI, MỘT Ổ CẮM!':'HAI HẺM HỢP LỰC!',90,196,'#fff4cc');
        E.textC(ep===7?'CẢ HẺM CẮM SẠC CÙNG LÚC!':'TÁM NGƯỜI XÀI CHUNG MỘT VẠCH!',90,207,story.color);
      }
      if(ep===7&&st===1&&s.phase==='play')this.blackout();
      E.drawParts();
      E.off(0, 0);
      if (B && s.taunt && B.y > 0) { const w = E.textW(s.taunt.s) + 8, tx = Math.max(2, Math.min(178 - w, B.x + 30 - w / 2)), ty = B.y + 74; E.rect(tx, ty, w, 11, '#fff'); E.rectb(tx, ty, w, 11, '#000'); E.text(s.taunt.s, tx + 4, ty + 3, '#a00020'); }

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
      if(s.swapT>0&&!s.done&&!E.dead&&!s.ult){
        E.rect(0,282,180,20,'#070d1d');
        E.rect(0,282,180,1,H.col);
        const bua=s.h===0&&this.hammer();
        E.textC(H.name+'  /  '+(bua?'BÚA THẦN SẤM':H.weapon),90,285,H.col);
        E.textC(bua?'NẶNG GÌ ĐÂU, NHẸ HỀU!':H.say,90,294,'#fff8df');
      }
      if(s.reaction&&(!s.ult||s.ult>=78))memes.inset(s);
      // thẻ tên màn
      if (s.phase === 'intro') {
        E.rect(0, 120, 180, 60, '#000'); E.rect(0, 120, 180, 2, '#ffd23f'); E.rect(0, 178, 180, 2, '#ffd23f');
        E.center(s.st.name,90,132,story.color);
        E.center(s.st.goal,90,150,'#ffffff');
        E.textC(st===1?'KÉO NGANG NỬA DƯỚI / TỰ NGẮM, TỰ BẮN':st===2?'CHẠM TÊN ĐỂ ĐỔI NGƯỜI':'CHẠM ĐỂ BẮT ĐẦU',90,166,'#a9bbd4');
      }
      // Giữ lại khung hình đẹp nhất của lượt chơi để khoe sau khi thắng.
      if(s.ult===46||(st===3&&s.done&&s.t-s.done===12&&!this.highlight))this.highlight=E.buf.slice();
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
        for (const e of s.en) { if(e.k==='drone')continue;const t=(hy-e.y)/(e.run?2.5:.9);if(t>-5&&t<50&&Math.abs(e.x-x)<KINDS[e.k].rw+9)v-=e.k==='trau'?900:300; }
        if (v > bv) { bv = v; best = x; }
      }
      out.l = best < s.x - 1.5; out.r = best > s.x + 1.5;
      return out;
    }
  };
  G.select(1); E.boot(G);
})(globalThis.E, globalThis.H7);
