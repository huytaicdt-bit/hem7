// Dựng video ngắn 1080 × 1920, 60 hình/giây cho TikTok, Shorts, Reels.
//   node video/dung.cjs <tập,tập|tat-ca> [--ffmpeg=đường dẫn] [--may=4] [--khong-thoai] [--ra=thư mục]
//   thêm --chi-tieng để chỉ trộn lại tiếng cho video đã dựng
//   node video/dung.cjs --xem <tập> <tệp.png> [số khung] [từ giây] [đến giây]   xem nhanh thành một tấm, không cần ffmpeg
const {spawn,spawnSync}=require('node:child_process'),fs=require('node:fs'),path=require('node:path'),os=require('node:os');
require('../scripts/load.cjs');
const FPS=60;E.game.select(8);
const P=require('./phim.cjs'),phuDe=require('./phu-de.cjs'),tap=require('./tap.cjs');
// Nối các cảnh, tính mốc tiếng động, lời thoại và phụ đề trên một dòng thời gian chung.
function moc(t){
  let tu=0;t.loi=[];t.dong=[];t.chuanBi?.();
  for(const c of t.canh){
    c.giay??=c.nhip*60/t.bpm;c.tu=tu;
    for(const [s,key] of c.thoai||[])t.loi.push({s:tu+s,key,...phuDe.cau(key)});
    for(const [s,ten,g=1] of c.tieng||[])t.dong.push([tu+s,ten,g]);
    tu+=c.giay;
  }
  t.dai=tu;const cat=t.canh.map(c=>c.tu+c.giay);
  for(const l of t.loi){const x=l.s+l.dai,c=cat.find(c=>c>=x-.12);l.het=Math.min(x+.5,c??x);}
  return t;
}
// Vẽ các khung từ a tới b. Cảnh chơi thật và đấu trường có trạng thái: vẫn chạy đủ bước, chỉ bỏ phần vẽ.
function* khung(t,a=0,b=1e9,moi=1){
  let n0=0;
  for(const c of t.canh){
    const n1=Math.round((c.tu+c.giay)*FPS),n=n1-n0;
    if(n1>a&&n0<b){
      c.mo?.();
      for(let f=0;f<n&&n0+f<b;f++){
        c.buoc?.(f);const g=n0+f;if(g<a||(g-a)%moi)continue;
        P.moi();if(!c.mo)E.frame=f;c.ve(f,f/n);P.hauKy(g);
        P.phuChu(()=>{c.phu?.(f);phuDe.ve(t,g/FPS);});sauCung(t,g/FPS);
        yield g;
      }
    }
    n0=n1;
  }
}
// Tựa và chữ nổ vẽ bằng nét HD sau hậu kỳ: không bị cháy sáng, không rung theo máy.
function sauCung(t,s){const ds=P.S.sau.slice();if(t.tua&&s<4)ds.push(()=>t.tua(s));if(!ds.length)return;const k=0xff010203;P.F.fill(k);Object.assign(P.cam,{x:90,y:160,z:1,g:0});P.S.am=[1,1,1];for(const f of ds)f();for(let i=0;i<P.F.length;i++){const p=P.F[i];if(p!==k){P.RA[i*3]=p;P.RA[i*3+1]=p>>>8;P.RA[i*3+2]=p>>>16;}}}
function timFf(){const o=process.argv.find(a=>a.startsWith('--ffmpeg='))?.slice(9),nha=path.join(__dirname,'cong-cu','ffmpeg.exe');for(const f of [o,process.env.FFMPEG,nha,'ffmpeg'])if(f&&spawnSync(f,['-version']).status===0)return f;throw Error('Chưa có ffmpeg. Đặt vào video/cong-cu/ffmpeg.exe hoặc thêm --ffmpeg=đường dẫn');}
const HINH=['-c:v','libx264','-preset','fast','-crf','19','-maxrate','18M','-bufsize','36M','-pix_fmt','yuv420p','-colorspace','bt709','-color_primaries','bt709','-color_trc','bt709'];
async function doan(ff,id,a,b,out){
  const p=spawn(ff,['-y','-hide_banner','-loglevel','error','-f','rawvideo','-pix_fmt','rgb24','-s','1080x1920','-r','60','-i','-','-vf','scale=out_color_matrix=bt709:out_range=tv',...HINH,'-threads','2',out],{stdio:['pipe','inherit','inherit']});
  const xong=new Promise((ok,no)=>p.on('close',c=>c?no(Error('ffmpeg '+c)):ok()));
  for(const _ of khung(moc(tap[id]()),a,b))if(!p.stdin.write(Buffer.from(P.RA)))await new Promise(r=>p.stdin.once('drain',r));
  p.stdin.end();await xong;
}
// Chỉnh âm lượng bằng một mức cố định để giữ nguyên chỗ lặng chỗ nổ của nhạc, rồi chặn đỉnh ở tần số mẫu cao.
function chuan(ff,wav){const r=spawnSync(ff,['-hide_banner','-i',wav,'-af','ebur128','-f','null','-'],{encoding:'utf8'}).stderr,I=+/I:\s+(-?[\d.]+) LUFS\s+Threshold/.exec(r.slice(r.lastIndexOf('Summary')))[1];return `volume=${(-14-I).toFixed(2)}dB,aresample=192000,alimiter=limit=0.6:attack=3:release=60:level=false,aresample=48000`;}
const chay=(cmd,arg)=>new Promise((ok,no)=>spawn(cmd,arg,{stdio:'inherit'}).on('close',c=>c?no(Error(path.basename(cmd)+' '+c)):ok()));
async function dung(ff,id,ra,thoai,may,chiTieng){
  if(chiTieng){const out=path.join(ra,'hem7-'+id+'.mp4'),tam=out.replace(/mp4$/,'moi.mp4'),wav=out.replace(/mp4$/,'wav');await chay(process.execPath,[path.join(__dirname,'nhac.cjs'),id,wav,...(thoai?[]:['--khong-thoai'])]);
    await chay(ff,['-y','-hide_banner','-loglevel','error','-i',out,'-i',wav,'-map','0:v','-map','1:a','-c:v','copy','-af',chuan(ff,wav),'-c:a','aac','-ar','48000','-b:a','256k','-shortest','-movflags','+faststart',tam]);fs.renameSync(tam,out);fs.unlinkSync(wav);console.log(path.basename(out),'đã thay tiếng');return;}
  const t=moc(tap[id]()),t0=Date.now(),n=Math.round(t.dai*FPS),lam=fs.mkdtempSync(path.join(os.tmpdir(),'hem7-')),out=path.join(ra,'hem7-'+id+'.mp4');fs.mkdirSync(ra,{recursive:true});
  const wav=path.join(lam,'tieng.wav'),ds=[],o=Math.ceil(n/may/2);for(let a=0;a<n;a+=o)ds.push([a,Math.min(n,a+o),path.join(lam,'d'+String(ds.length).padStart(2,'0')+'.mp4')]);
  const viec=[()=>chay(process.execPath,[path.join(__dirname,'nhac.cjs'),id,wav,...(thoai?[]:['--khong-thoai'])]),...ds.map(([a,b,f])=>()=>chay(process.execPath,[__filename,'--doan',id,a,b,f,'--ffmpeg='+ff]))];
  await Promise.all(Array.from({length:may},async()=>{for(let v;v=viec.shift();)await v();}));
  const list=path.join(lam,'ds.txt');fs.writeFileSync(list,ds.map(d=>`file '${d[2].replace(/\\/g,'/')}'`).join('\n'));
  await chay(ff,['-y','-hide_banner','-loglevel','error','-f','concat','-safe','0','-i',list,'-i',wav,'-c:v','copy','-af',chuan(ff,wav),'-c:a','aac','-ar','48000','-b:a','256k','-shortest','-movflags','+faststart',out]);
  fs.rmSync(lam,{recursive:true});console.log(path.basename(out),t.dai.toFixed(1)+' giây,',(fs.statSync(out).size/1e6).toFixed(1)+' MB, dựng '+((Date.now()-t0)/1000).toFixed(0)+' giây');
}
module.exports={khung,moc,tap};
if(require.main===module)(async()=>{
  const opt=process.argv.slice(2).filter(a=>a.startsWith('--')),v=process.argv.slice(2).filter(a=>!a.startsWith('--')),lay=(k,d)=>opt.find(o=>o.startsWith('--'+k+'='))?.slice(k.length+3)??d;
  if(opt.includes('--doan'))return doan(timFf(),v[0],+v[1],+v[2],v[3]);
  if(opt.includes('--xem')){
    const t=moc(tap[v[0]]()),a=Math.round((+v[3]||0)*FPS),b=Math.round((+v[4]||t.dai)*FPS),n=+(v[2]||24),out=[],q=+lay('co',4),w=1080/q,h=1920/q;
    for(const g of khung(t,a,b,Math.max(1,Math.floor((b-a)/n)))){const o=new Uint32Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=((y*q+(q>>1))*1080+x*q+(q>>1))*3;o[y*w+x]=(P.RA[i]|P.RA[i+1]<<8|P.RA[i+2]<<16|0xff000000)>>>0;}out.push(o);if(out.length>=n)break;}
    require('./png.cjs').tam(v[1],out,+lay('cot',8),1,1,w,h);console.log(v[0],t.dai.toFixed(2)+' giây,',out.length,'khung');return;
  }
  const ff=timFf(),ra=path.resolve(lay('ra',path.join(__dirname,'out')));
  for(const id of v[0]==='tat-ca'?Object.keys(tap):v[0].split(',')){if(!tap[id])throw Error('Không có tập "'+id+'". Có: '+Object.keys(tap).join(', '));await dung(ff,id,ra,!opt.includes('--khong-thoai'),+lay('may',4),opt.includes('--chi-tieng'));}
})().catch(e=>{console.error(e);process.exit(1);});
