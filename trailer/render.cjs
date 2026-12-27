// Quay trailer điện ảnh bằng Chrome (có card đồ hoạ) rồi nén bằng ffmpeg.
//   node trailer/render.cjs <ffmpeg> still <giây,giây,...> <tệp.png>      xem thử vài khung
//   node trailer/render.cjs <ffmpeg> film <tệp.mp4> [từ giây] [đến giây]  quay phim (chưa có tiếng)
// Tuỳ chọn: --thoai=en (phụ đề khớp bản lồng tiếng Anh)  --size=1920x804  --n=24 (số mẫu mỗi khung)
const {spawn,spawnSync}=require('node:child_process'),http=require('node:http'),fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const args=process.argv.slice(2),opt=Object.fromEntries(args.filter(a=>a.startsWith('--')).map(a=>a.slice(2).split('='))),[ff,mode,...rest]=args.filter(a=>!a.startsWith('--'));
const [W,H]=(opt.size||'1920x804').split('x').map(Number),N=+(opt.n||24),FPS=24;
const chromePath=opt.chrome||['C:/Program Files/Google/Chrome/Application/chrome.exe','/usr/bin/google-chrome','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(fs.existsSync);
process.argv=process.argv.slice(0,2);require('../scripts/load.cjs');
const G=E.game,K=G.kit;
function sprites(){
  const o={},add=(n,s)=>{o[n]=[s.width,s.height,Buffer.from(s.data.buffer,s.data.byteOffset,s.data.byteLength).toString('base64')];};
  for(const id of [1,2,3,4])for(const s of [0,1])for(const p of K.act.poses)add(`${id}${s}.${p}`,K.act(id,p,s));
  for(const k of ['KING','PHONE'])for(const p in K[k])add(k+'.'+p,K[k][p]);
  for(const k of ['DEP','CU','VUA','VUA_DANH','BO','KHIEN','DRONE','TRAU','LOA','SOCKET'])add(k,K[k]);
  return JSON.stringify(o);
}
// Cảnh chơi thật: máy tự chơi tới đúng khoảnh khắc rồi trả từng khung 360 × 640.
const LIVE=[
  [7,5,3,s=>s.team===7&&s.joined===30],[3,5,3,s=>s.en.some(e=>e.k==='trau'&&e.t===8)],[7,5,3,s=>s.ult>0&&s.ult<4],[1,1,5,s=>s.en.some(e=>e.k==='khien'&&e.y>34)]
];
const made={};
function clip(n,f){
  const key=n+':'+f;if(made[key])return made[key];
  const [ep,step,seed,ready]=LIVE[n];E.mode='demo';E.input=null;G.select(ep);E.reset(seed);G.enter(step);let i=0;
  while(!ready(G.s)&&i++<9000&&!E.dead&&G.s.step===step)E.tick();if(!ready(G.s))throw Error('không gặp khoảnh khắc '+n);
  for(let k=0;k<90;k++){E.off(0,0);made[n+':'+k]=Buffer.from(E.buf.buffer.slice(0));E.tick();E.tick();}
  return made[key]||made[n+':89'];
}
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.ttf':'font/ttf'};
let sink,finish;const done=new Promise(r=>finish=r);
const body=q=>new Promise(ok=>{const a=[];q.on('data',d=>a.push(d));q.on('end',()=>ok(Buffer.concat(a)));});
const srv=http.createServer(async(q,r)=>{
  const u=new URL(q.url,'http://x');
  try{
    if(q.method==='POST'){
      const b=await body(q);
      if(u.pathname==='/log')console.log(b.toString());
      if(u.pathname==='/log'&&b.toString().startsWith('LỖI'))finish(1);
      if(u.pathname==='/frame'&&!sink.stdin.write(b))await new Promise(k=>sink.stdin.once('drain',k));
      r.end('ok');if(u.pathname==='/done')finish(0);return;
    }
    if(u.pathname==='/sprites')return r.end(sprites());
    if(u.pathname==='/clip')return r.end(clip(+u.searchParams.get('n'),+u.searchParams.get('f')));
    const f=path.join(__dirname,u.pathname==='/'?'index.html':u.pathname);
    if(!f.startsWith(__dirname)||!fs.existsSync(f)){r.statusCode=404;return r.end();}
    r.setHeader('content-type',types[path.extname(f)]||'application/octet-stream');r.end(fs.readFileSync(f));
  }catch(e){console.error(e);r.statusCode=500;r.end();finish(1);}
});
srv.listen(0,'127.0.0.1',async()=>{
  const raw=['-y','-hide_banner','-loglevel','error','-f','rawvideo','-pix_fmt','rgba','-s',`${W}x${H}`,'-r',String(FPS),'-i','-'];let q,out;
  if(mode==='still'){const n=rest[0].split(',').length,c=+(opt.cols||Math.min(n,H>W?6:2)),w=+(opt.w||(H>W?320:960));out=rest[1];q='times='+rest[0];sink=spawn(ff,[...raw,'-vf',`vflip,scale=${w}:-2:flags=lanczos,tile=${c}x${Math.ceil(n/c)}:padding=6`,'-frames:v','1',out],{stdio:['pipe','inherit','inherit']});}
  else{out=rest[0];const a=Math.round((+rest[1]||0)*FPS),b=Math.round((+rest[2]||1)*FPS);q=`from=${a}&to=${b}`;sink=spawn(ff,[...raw,'-vf','vflip,format=yuv420p','-c:v','libx264','-preset','fast','-crf','12','-video_track_timescale','12288',out],{stdio:['pipe','inherit','inherit']});}
  const closed=new Promise(r=>sink.on('close',r)),prof=fs.mkdtempSync(path.join(os.tmpdir(),'hem7-chrome-'));
  const ch=spawn(chromePath,['--headless=new','--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist','--force-high-performance-gpu','--no-first-run','--no-default-browser-check','--disable-extensions','--disable-background-timer-throttling','--disable-renderer-backgrounding','--user-data-dir='+prof,'--window-size=800,600',`http://127.0.0.1:${srv.address().port}/?${q}&w=${W}&h=${H}&n=${N}&thoai=${opt.thoai||'vi'}`],{stdio:'ignore'});
  const t0=Date.now(),code=await done;sink.stdin.end();await closed;
  if(process.platform==='win32')spawnSync('taskkill',['/pid',String(ch.pid),'/t','/f'],{stdio:'ignore'});else ch.kill();
  await new Promise(r=>setTimeout(r,600));try{fs.rmSync(prof,{recursive:true,force:true});}catch{}
  console.log(code?'HỎNG':'xong '+out+', '+((Date.now()-t0)/1000|0)+' giây');process.exit(code);
});
