// Dựng trailer dọc 1080 × 1920, 30 hình/giây, dài 26 ô nhịp ở 125 BPM (49,92 giây).
// Dùng: node trailer/pixel.cjs [đường dẫn ffmpeg] [tệp ra]. Hình và tiếng đều sinh từ mã game.
const {spawn,spawnSync}=require('node:child_process'),fs=require('node:fs'),path=require('node:path'),os=require('node:os');
require('../scripts/load.cjs');
const G=E.game,A=G.kit,C=A.CINE,{act,CU,DEP,KING,PHONE,SOCKET}=A,ink='#090716',white='#fff6df',gold='#ffd46e',ember='#ff6a35',mint='#8dffc4';
const FPS=30,BEAT=.48,T=BEAT*60; // mọi cảnh tính theo khung 60 hình/giây như trong game
const frameAt=b=>Math.round(b*BEAT*FPS);
const hero=[,['BÀ TƯ','#d49bff','ba'],['CÔ BA','#ff8fb4','co'],['CHÚ SÁU','#6ee089','sau'],['ÔNG CHÍN','#8fb6ff','chin']];
const {ease}=C;

function cap(text,t,c=gold,y=204){
  const x=-190+ease(t/7)*190+(t>70?(t-70)*14:0),k=E.typeWidth(text,2)<=170?2:1,h=k===2?25:18;
  if(x>185)return;
  E.rect(x,y,180,h,ink);E.rect(x,y,180,1.5,c);E.rect(x,y+h-1.5,180,1.5,c);
  E.center(text,x+90,y+(k===2?6:5),dy=>dy<3?white:c,k);
}
function badge(key,t,c){C.badge(key,t,c);C.camera(1.7+t*.006,90,150);C.whiteout((5-t)/8);}
function run(t,pose='danh'){return t<34?'chay'+[1,2,3,2][(t/5|0)%4]:pose;}
function intro(id,t){
  const [name,c]=hero[id],stop=ease(t/30),side=id>2;
  E.grad(0,320,[ink,E.mix(c,ink,.55),E.mix(c,'#ffb271',.35),E.mix(c,ink,.55),ink]);C.speed(t*1.5,c);
  E.rect(0,246,180,74,'#120e24');E.rect(0,246,180,1.5,c);E.glow(90,170,86,80,c,.4);
  const k=id===3?5:5.6;
  act.put(id,run(t,id===2?'nem':id===3?'nhay':'danh'),90+(side?1:-1)*(1-stop)*130+(id===1?-6:0),246,k,side);
  if(t>=34)C.star(id===4?136:128,id===3?128:134,Math.max(1,12-(t-34)*.6));
  C.whiteout((36-t)/6*(t>=30&&t<36));
  C.tag(name,A.HEROES[id-1].say,t-10,c);
}
function throwSlipper(t){
  C.hall(t);const hit=t>=74;
  C.king(t,hit&&t<104?'dau':'dung',90+(hit?Math.sin(t)*Math.max(0,3-(t-74)*.1):0),196,2);
  E.rect(0,286,180,34,'#0d0615');
  act.put(1,t<20?run(t):t<46?'oai':'nem',t<20?-20+t*4:58,300,3.4);
  if(t>=46&&t<74){const k=(t-46)/28,x=78+12*k,y=232-120*k-Math.sin(k*3.14)*18;
    for(let i=1;i<6;i++)E.glow(x-i*2.2,y+i*7,8-i,8-i,'#ff5a5a',.4-i*.06);
    E.sprS(DEP,x-6,y-10,2.4,(t>>2)&1,undefined,(t>>3)&1);}
  if(hit){C.star(90,112,Math.max(1,30-(t-74)*.8),gold);C.whiteout((80-t)/6);if(t<100)E.center('BỐP!',90,66-(t-74)*.3,gold,3);}
  C.camera(1+.12*ease((t-60)/20),90,150);
  if(t<72)C.say('ba','Một phần trăm dư sức đánh mày rồi.',t-14,8);
}
function clash(t){
  C.rays(t,t%16<8?ember:'#d49bff',90,150);C.king(t,'danh',90,196+Math.sin(t/3)*2,2);
  act.put(1,'danh',88,306,3.6);C.bolt(56,60,82,214,t,gold);C.bolt(124,60,100,214,t,ember);
  for(let i=0;i<4;i++)E.ring(92,214,(t*1.6+i*18)%72,i%2?gold:white);
  E.glow(92,214,46,34,gold,.6);C.whiteout((8-t)/8);if(t>98)C.whiteout((t-98)/17);
}
function rally(t){
  C.street(ease((t-34)/70));act.put(1,t<26?'oai':'danh',88,288,5);C.camera(1.16-.12*ease(t/110),90,210);
  C.say('ba','Cả hẻm đâu, ra đây bà biểu!',t-4);
}
function gather(t){
  C.street(1);const n=Math.min(9,1+Math.floor(t/12.5));C.crew(n,t,288,t%50<25?'oai':'nhay');
  const s=n+'/9';E.rect(56,40,68,34,ink);E.rectb(56,40,68,34,n===9?mint:gold);E.center(s,90,48,n===9?mint:gold,2);
}
function twins(t){
  E.grad(0,320,['#0b1a3a','#1c5a86','#8ad8e8','#1c5a86','#0b1a3a']);C.speed(t*1.5,'#7fe9ff');
  E.rect(0,246,180,74,'#120e24');E.rect(0,246,180,1.5,'#7fe9ff');
  [1,2,3,4].forEach((id,i)=>{const k=ease((t-i*5)/16);act.put(id,t>40?'nhay':'dung',[24,64,112,156][i],246-(1-k)*260,2.7,i>1,1);});
  C.tag('HẺM 7/1','HẺM TRÊN XUỐNG PHỤ NÈ!',t-10,'#7fe9ff');
}
function router(t){
  E.grad(0,320,[ink,'#17503d','#8dffc4','#17503d',ink]);C.speed(t*1.5,mint);E.rect(0,246,180,74,'#120e24');E.rect(0,246,180,1.5,mint);
  E.glow(90,165,86,70,mint,.45);const y=150+Math.sin(t/9)*4;
  E.sprS(CU,90-8.5*7,y+(1-ease(t/18))*140,7);
  for(let i=1;i<5;i++)if(t>14+i*5)for(let a=-2.3;a<-.8;a+=.012)E.rect(90+Math.cos(a)*i*15,y-6+Math.sin(a)*i*15,1.6,1.6,mint);
  C.tag('CỤC PHÁT CŨ','CON CŨNG ĐƯỢC TÍNH HẢ BÀ?',t-10,mint);
}
function socketJoke(t){
  C.street(.2);E.darken(.6);C.socketFace(t,90,132,5);
  C.crew(9,0,300,'dung');
  if(t%46<5)C.bolt(90,120,130,150,t,gold);
  if(t>18)C.say('sau','Ai có ổ nối dài hông?',t-18);
}
const P=globalThis.H7Poster(E,globalThis.H7);
function posters(t){
  const beat=Math.min(3,t/T|0),k=t-beat*T,pick=[[0,0,0,0],[2,2,3,11],[5,4,2,3],[4,1,0,6]][beat];
  P.state.name=['TƯ MẬP','BÉ NA','ANH HAI','CẢ XÓM'][beat];
  [P.state.who,P.state.sky,P.state.rank,P.state.quote]=pick;P.draw(t);
  C.camera(1+.22*(1-ease(k/10)),90,150);C.whiteout((5-k)/7);
}
function finalLogo(t){C.logo(t);E.rect(0,186,180,31,ink);E.rect(0,186,180,1,ember);E.rect(0,216,180,1,ember);E.center('NGÀY HẾT PIN',90,193,gold,2);
  C.whiteout((12-t)/12);}
function cta(t){
  C.street(1);E.rect(0,10,180,126,ink);E.rect(0,10,180,1.5,ember);E.rect(0,135,180,1.5,ember);
  E.center('HẺM 7',90,28,dy=>dy<3?white:gold,3);E.center('AVENJER',90,62,white,2);
  E.center('CHƠI NGAY TRÊN TRÌNH DUYỆT',90,90,mint);E.center('6 TRUYỆN  +  XƯỞNG POSTER',90,104,white);E.center('NHỚ SẠC PIN TRƯỚC!',90,118,'#ffb271');
  C.crew(9,t,290,t%44<22?'nhay':'oai');C.whiteout((6-t)/8);if(t>100)C.fade(1-(t-100)/16);
}

// Cảnh chơi thật: bot tự chơi cùng hạt giống, chạy tới đúng khoảnh khắc rồi mới quay.
const live=(ep,step,seed,ready,text,c)=>({
  setup(){E.mode='demo';E.input=null;G.select(ep);E.reset(seed);G.enter(step);let n=0;while(!ready(G.s)&&n++<9000&&!E.dead&&G.s.step===step)E.tick();
    if(!ready(G.s))throw Error('không gặp khoảnh khắc: '+text);E.events=[];this.f0=E.frame;this.at=0;},
  step(t){while(this.at<t){E.tick();this.at++;}},
  draw(t){this.step(t);E.off(0,0);if(text)cap(text,t,c);E.off(0,0);}
});
const clip=draw=>({draw});
const {hall,king,camera,say,eyes,fade}=C;
// [số phách, cảnh, tiếng động [phách, tên, âm lượng]..., lời thoại [ai, câu, khung bắt đầu]]
const shots=[
  [4,clip(t=>{hall(t);king(t,'dung');camera(1+ease(t/115)*.35,90,180);fade(ease(t/40));say('pin','Điện thoại.',t-46);}),[],['pin','Điện thoại.',46]],
  [3,clip(t=>{C.opening[1][1](t);if(t>=36&&t<42)C.whiteout(.2);}),[[1.25,'hurt',.4]]],
  [5,clip(t=>C.karaoke(t,t>72)&&0||(t<=72?say('pin','Loa kéo.',t-6):say('xom','Trời ơi, may quá!',t-82))),[[2.5,'hurt',.5]],['pin','Loa kéo.',6]],
  [4,clip(t=>{C.street(1-ease(t/80));act.put(3,'kham',90,284,3);camera(1.3,90,228);say('pin','Người chạy xe thâu đêm.',t-4);}),[],['pin','Người chạy xe thâu đêm.',4]],
  [6,clip(t=>{eyes(t);say('pin','Đứa nào rồi cũng hết pin.',t-8);if(t>150)fade(1-(t-150)/16);}),[],['pin','Đứa nào rồi cũng hết pin.',8]],
  [2,clip(()=>{E.cls('#020106');})],
  [4,clip(t=>{C.rays(t,ember);C.battery(48,108,82*C.pop(t),t%30<18?4:0,ember);C.card('CÒN 1%','CẢ HẺM CÙNG HẾT PIN',t,gold,166);C.camera(1.28+.2*(1-ease(t/14))+t*.0009,90,158);C.whiteout((8-t)/8);}),[[0,'big',.7]]],
  [4,clip(throwSlipper),[[1.6,'dep',.9],[2.57,'bop',1],[2.57,'big',.5]],['ba','Một phần trăm dư sức đánh mày rồi.',14]],
  [4,clip(clash),[[0,'boom',.8],[2,'boom',.6]]],
  [4,clip(rally),[[1.2,'swap',.4]],['ba','Cả hẻm đâu, ra đây bà biểu!',4]],
  [4,clip(gather),[.4,.9,1.3,1.7,2.2,2.6,3.05,3.5].map(b=>[b,'bip',1.4])],
  ...[1,2,3,4].flatMap(id=>[[1,clip(t=>badge(hero[id][2],t,hero[id][1])),[[0,'boom',.8]]],[3,clip(t=>intro(id,t)),[[1.2,['','dep','xoi','bip','tuyt'][id],1.2]]]]),
  [1,clip(t=>badge('twin',t,'#7fe9ff')),[[0,'boom',.8]]],[3,clip(twins),[[1.4,'swap',.8]]],
  [1,clip(t=>badge('cu',t,mint)),[[0,'boom',.8]]],[3,clip(router),[[.8,'wifi',.8]]],
  [4,clip(socketJoke),[[0,'spoon',.5]],['sau','Ai có ổ nối dài hông?',18]],
  [3,live(1,1,5,s=>s.en.some(e=>e.k==='khien'&&e.y>34),'NÉ BỌ, PHÁ KHIÊN!','#7fe9ff')],
  [3,live(7,1,3,s=>s.t%430===236&&s.en.length>1,'CÚP ĐIỆN CŨNG ĐÁNH!',gold)],
  [3,live(2,3,4,s=>s.t>330&&s.en.length>1,'MỖI TRUYỆN MỘT TRÒ!',mint)],
  [3,live(3,5,3,s=>s.en.some(e=>e.k==='trau'&&e.t===8),'TRÂU NGỐN DATA!','#ff8fb4')],
  [4,clip(posters),[0,1,2,3].map(b=>[b,'coin',1])],
  [4,live(7,5,3,s=>s.team===7&&s.joined===30,'GỌI ĐỦ CHÍN NGƯỜI!',mint)],
  [4,live(7,5,3,s=>s.ult>0&&s.ult<4,'',mint),[[0,'ult',.7],[2.5,'big',.8]]],
  [4,clip(finalLogo),[[0,'big',.9],[0,'boom',1]]],
  [4,clip(cta),[[0,'wifi',.7]]]
];
let sum=0;const plan=shots.map(([beats,shot,fx=[],talk])=>{const o={from:sum,beats,shot,fx,talk};sum+=beats;return o;});
const TOTAL=sum;
module.exports={plan,TOTAL,FPS,BEAT,T,frameAt};

// ---------- hình ----------
async function renderPart(ff,file,list){
  const p=spawn(ff,['-y','-hide_banner','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s','360x640','-r',String(FPS),'-i','-','-vf','scale=1080:1920:flags=neighbor,format=yuv420p','-c:v','libx264','-preset','fast','-crf','17','-threads','2','-video_track_timescale','15360',file],{stdio:['pipe','inherit','inherit']});
  const done=new Promise((ok,no)=>p.on('close',c=>c?no(Error('ffmpeg '+c)):ok()));
  for(const i of list){
    const {from,beats,shot}=plan[i],a=frameAt(from),b=frameAt(from+beats);
    shot.setup?.();
    for(let f=a;f<b;f++){
      E.off(0,0);if(!shot.setup)E.frame=(f-a)*2;shot.draw(Math.round((f/FPS-from*BEAT)*60));E.off(0,0);
      if(!p.stdin.write(Buffer.from(E.buf.buffer.slice(0))))await new Promise(r=>p.stdin.once('drain',r));
    }
  }
  p.stdin.end();await done;
}

// ---------- tiếng ----------
function sound(file){
  const SR=E.SR||44100,N=Math.round(frameAt(TOTAL)/FPS*SR),L=new Float32Array(N),R=new Float32Array(N),rnd=E.rng(125);
  const at=b=>Math.round(b*BEAT*SR),hz=m=>440*2**((m-69)/12);
  Math.random=E.rng(9);
  const put=(buf,b,g=1,pan=0)=>{const s=Math.round(b*BEAT*SR),l=g*Math.min(1,1-pan),r=g*Math.min(1,1+pan);for(let i=0;i<buf.length&&s+i<N;i++)if(s+i>=0){L[s+i]+=buf[i]*l;R[s+i]+=buf[i]*r;}};
  const make=(sec,fn)=>{const n=Math.round(sec*SR),o=new Float32Array(n);for(let i=0;i<n;i++)o[i]=fn(i/SR,i/n);return o;};
  // Trống trận: mặt trống trầm rơi cao độ, thêm tiếng da và phòng vang.
  let ph=0,lp=0;
  const taiko=(f=62,d=.7)=>{ph=0;lp=0;return make(d,(t,k)=>{ph+=f*(1+1.6*Math.exp(-t*38))/SR;lp+=((rnd()*2-1)-lp)*.09;return Math.tanh((Math.sin(ph*6.2832)*Math.exp(-t*6)+lp*2.4*Math.exp(-t*24))*1.7)*(1-k);});};
  const hit=(d=3)=>{ph=0;lp=0;return make(d,(t,k)=>{ph+=(38+70*Math.exp(-t*16))/SR;lp+=((rnd()*2-1)-lp)*(.32*Math.exp(-t*3)+.02);return Math.tanh((Math.sin(ph*6.2832)*Math.exp(-t*1.7)*1.3+lp*1.9*Math.exp(-t*2.6))*1.5)*(1-k)**.6;});};
  const snare=(d=.24)=>{lp=0;return make(d,(t,k)=>{const n=rnd()*2-1;lp+=(n-lp)*.5;return ((n-lp)*.6+Math.sin(t*1180)*.35*Math.exp(-t*30))*(1-k)**2.4;});};
  const riser=d=>{lp=0;return make(d,(t,k)=>{lp+=((rnd()*2-1)-lp)*(.02+.5*k*k);return lp*k*k*1.2+Math.sin(6.2832*(70*t+180*t*t/d))*.16*k*k;});};
  // Dàn dây/hợp xướng: ba răng cưa lệch nhẹ qua bộ lọc thông thấp mở dần.
  const pad=(m,d,cut=.09,open=0,det=1)=>{const f=hz(m),q=[0,.33,.71];let y=0,z=0;return make(d,(t,k)=>{let s=0;for(let j=0;j<3;j++){q[j]+=f*(1+(j-1)*.004*det)/SR;s+=2*(q[j]%1)-1;}const c=cut+open*k;y+=(s/3-y)*c;z+=(y-z)*c;return z*Math.min(1,t*14)*Math.min(1,(1-k)*7);});};
  const pluck=(m,d=.2,bright=.24)=>{const f=hz(m);let q=0,y=0;return make(d,(t,k)=>{q+=f/SR;y+=((2*(q%1)-1)-y)*bright*(1-.7*k);return y*(1-k)**1.5*Math.min(1,t*400);});};
  const low=(m,d)=>{ph=0;return make(d,(t,k)=>{ph+=hz(m)/SR;return Math.tanh(Math.sin(ph*6.2832)*1.5)*Math.min(1,t*30)*Math.min(1,(1-k)*8);});};
  const sec=b=>b*BEAT;
  // 0–22: đe dọa. Tim đập, nền trầm, mỗi cảnh một cú nện.
  put(low(26,sec(22)),0,.24);put(pad(38,sec(22),.012,.05,2),0,.6,-.3);put(pad(45,sec(22),.01,.04,2),0,.4,.3);
  for(let b=0;b<16;b+=2){put(taiko(50,.5),b,.5);put(taiko(46,.4),b+.5,.3);}
  for(const b of [0,4,12,16])put(hit(2.4),b,.55);
  for(let b=16;b<22;b+=.5)put(pluck(b%1?50:38,.3,.1),b,.35,b%1?-.4:.4);
  put(riser(sec(5)),17,.55);
  // Loa kéo ráng hát, rồi tắt ngóm giữa câu.
  const lala=[74,74,72,74,77,74,72,69,67,69,72,74],kara=72/T;
  lala.forEach((m,i)=>{const b=7+i*.25;if(b<7+kara){put(make(.12,(t,k)=>Math.sign(Math.sin(6.2832*hz(m)*t))*(1-k)*.5+Math.sin(6.2832*hz(m-12)*t)*.3),b,.17,i%2?.2:-.2);if(i%2===0)put(taiko(90,.12),b,.4);}});
  put(make(.6,(t,k)=>Math.sign(Math.sin(6.2832*(520*t-420*t*t)))*(1-k)*.4),7+kara,.2);
  // 24: CÒN 1%.
  put(hit(3.4),24,.95);put(low(26,sec(4)),24,.4);for(let b=25;b<28;b++){put(pluck(81,.09,.5),b,.2,.4);put(pluck(76,.09,.5),b+.5,.13,-.4);}put(riser(sec(1.5)),26.5,.5);
  // Từng ô nhịp có hợp âm: Rê thứ, Si giáng, Fa, Đô; chốt bằng Rê trưởng.
  const chord={d:[38,[50,53,57,62]],b:[34,[50,53,58,62]],f:[41,[48,53,57,65]],c:[36,[48,52,55,64]],g:[31,[50,55,58,62]],a:[33,[49,52,57,64]],D:[38,[50,54,57,62,66]]};
  function bar(b,key,power){
    const [root,notes]=chord[key];put(low(root-12,sec(3.9)),b,.13*power);put(pluck(root+12,.5,.35),b,.3*power);
    notes.forEach((m,i)=>{put(pad(m,sec(4.05),.05,.05*power),b,.42*power,(i%2?1:-1)*.5);if(power>.9)put(pad(m+12,sec(4.05),.07,.06),b,.18,(i%2?-1:1)*.7);});
    for(let i=0;i<16;i++){const m=[root+12,root+12,notes[1],root+12,notes[2],root+12,notes[1],root+12][i%8];put(pluck(m,.17,.16+.1*power),b+i/4,.3*power,(i%2?.35:-.35));}
    for(const i of [0,3,6,8,11,14])put(taiko(i%8?74:56,.6),b+i/4,(i%8?.4:.66)*power);
    if(power>.6)for(const i of [4,12])put(snare(.3),b+i/4,.42*power,.1);
    if(power>.9)for(let i=0;i<16;i+=2)put(snare(.04),b+i/4,.18,-.3);
  }
  put(hit(2.6),28,.7);['d','b'].forEach((k,i)=>bar(28+i*4,k,.75));
  put(hit(2),36,.6);bar(36,'g',.6);bar(40,'a',.8);
  for(let i=0;i<16;i++)put(snare(.12),42+i/8,.12+.03*i);put(riser(sec(3)),41,.6);
  // Motif gốc của game cất lên khi cả hẻm lộ diện, trở lại ở phần chơi thật.
  const theme=E.compose({...G.song,bpm:125,busy:.2,drums:'none',arp:false,bass:Array(16).fill(0),echo:true});
  const cut=(a,n)=>{const o=theme.slice(at(a),at(a+n));for(let i=0;i<400;i++)o[o.length-1-i]*=i/400;return o;};
  put(hit(3),44,.9);['d','b','g','a','d','b'].forEach((k,i)=>bar(44+i*4,k,1));put(cut(0,24),44,1.5,-.12);
  put(hit(3),72,.95);['d','b','g','a','d','a'].forEach((k,i)=>bar(72+i*4,k,1.05));put(cut(0,24),72,1.6,.12);put(riser(sec(3)),93,.7);
  // 68–72: im bặt. Chỉ còn dế kêu và ổ cắm rè rè.
  for(const b of [68.4,69.6,70.8])put(make(.34,t=>Math.sin(6.2832*4300*t)*(Math.sin(6.2832*28*t)>0?1:0)*.5),b,.09,.5);
  put(make(sec(3.6),t=>Math.sign(Math.sin(6.2832*100*t))*(rnd()<.02?1:.25)),68.1,.018);put(riser(sec(.8)),71.2,.4);
  // 96: tên game, 100: câu chốt.
  put(hit(4),96,1.05);bar(96,'D',.9);put(cut(0,4),96,1.2);put(hit(3.4),100,.7);
  chord.D[1].forEach((m,i)=>put(pad(m,sec(4),.09,0),100,.5,(i%2?1:-1)*.5));put(low(26,sec(3.8)),100,.4);[62,66,69,74,78,81].forEach((m,i)=>put(pluck(m,.9,.3),100+i*.25,.34,(i%2?.5:-.5)));
  // Tiếng động theo cảnh và tiếng nói bíp bíp của từng nhân vật.
  const fx=(n,b,g)=>put(E.synth(G.sfx[n],SR),b,g);
  for(const s of plan){
    for(const [b,n,g] of s.fx)fx(n,s.from+b,g*.8);
    if(s.talk){const [who,text,t0]=s.talk,deep=who==='pin';
      for(let i=0;i<text.length;i+=deep?2:3)if(/\S/.test(text[i]))put(make(deep?.1:.055,(t,k)=>{const f=deep?74+i%3*7:who==='ba'?430+i%4*46:300+i%4*34,p=(f*t)%1;return ((deep?2*p-1:p<.3?1:-1)+(deep?Math.sin(6.2832*f*.5*t):0))*(1-k);}),s.from+(t0+i/.75)/T,deep?.34:.13);
    }
    if(s.shot.setup){
      s.shot.setup();s.shot.step(Math.floor(s.beats*T)-1);
      const seen=new Set();
      for(const e of E.events){const t=e.f-s.shot.f0,k=e.n+(t/5|0);if(!G.sfx[e.n]||seen.has(k)||t<0)continue;seen.add(k);fx(e.n,s.from+t/T,.3);}
    }
  }
  // Ép nhẹ phần đỉnh, bỏ độ lệch một chiều, chừa khoảng 3 dB để nén AAC không vỡ tiếng.
  let peak=0,hl=0,hr=0,pl=0,pr=0;
  for(let i=0;i<N;i++){
    hl=.9985*(hl+L[i]-pl);pl=L[i];hr=.9985*(hr+R[i]-pr);pr=R[i];
    L[i]=Math.tanh(hl*.95);R[i]=Math.tanh(hr*.95);peak=Math.max(peak,Math.abs(L[i]),Math.abs(R[i]));
  }
  const b=Buffer.alloc(44+N*4),g=.7/peak;
  b.write('RIFF');b.writeUInt32LE(36+N*4,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(2,22);b.writeUInt32LE(SR,24);b.writeUInt32LE(SR*4,28);b.writeUInt16LE(4,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(N*4,40);
  for(let i=0;i<N;i++){const end=Math.min(1,(N-i)/(SR*.35));b.writeInt16LE(L[i]*g*end*32767|0,44+i*4);b.writeInt16LE(R[i]*g*end*32767|0,46+i*4);}
  fs.writeFileSync(file,b);
}

if(require.main===module)(async()=>{
  const args=process.argv.slice(2);
  if(args[0]==='--part')return renderPart(args[1],args[2],args[3].split(',').map(Number));
  if(args[0]==='--sound')return sound(args[1]);
  const ff=args[0]||'ffmpeg',out=path.resolve(args[1]||path.join(__dirname,'out','hem7-trailer-50s.mp4'));
  fs.mkdirSync(path.dirname(out),{recursive:true});
  const tmp=fs.mkdtempSync(path.join(os.tmpdir(),'hem7-')),t0=Date.now();
  // Chia cảnh liền nhau thành bốn phần nặng ngang nhau và dựng song song.
  const parts=[[]],goal=TOTAL/4;let n=0;
  plan.forEach((s,i)=>{if(n>=goal*parts.length&&parts.length<4)parts.push([]);parts.at(-1).push(i);n+=s.beats;});
  const go=a=>new Promise((ok,no)=>spawn(process.execPath,[__filename,...a],{stdio:'inherit'}).on('close',c=>c?no(Error(a.join(' '))):ok()));
  await Promise.all([go(['--sound',path.join(tmp,'a.wav')]),...parts.map((p,i)=>go(['--part',ff,path.join(tmp,i+'.mp4'),p.join(',')]))]);
  fs.writeFileSync(path.join(tmp,'list.txt'),parts.map((_,i)=>"file '"+i+".mp4'").join('\n'));
  const r=spawnSync(ff,['-y','-hide_banner','-loglevel','error','-f','concat','-i',path.join(tmp,'list.txt'),'-i',path.join(tmp,'a.wav'),'-c:v','copy','-c:a','aac','-b:a','192k','-movflags','+faststart',out],{stdio:'inherit'});
  fs.rmSync(tmp,{recursive:true});
  if(r.status)process.exit(r.status);
  console.log(path.basename(out),(fs.statSync(out).size/1e6).toFixed(1)+' MB, dựng trong '+((Date.now()-t0)/1000).toFixed(0)+' giây.');
})().catch(e=>{console.error(e);process.exit(1);});
