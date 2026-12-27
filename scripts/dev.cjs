// npm run dev — mở bản xem thử, tự dựng lại mỗi khi tải trang.
// Thêm --lan để điện thoại cùng Wi-Fi vào được:  npm run dev -- --lan
const {spawnSync}=require('node:child_process'),http=require('node:http'),fs=require('node:fs'),os=require('node:os'),path=require('node:path');
const dist=path.resolve(__dirname,'..','dist'),lan=process.argv.includes('--lan');
const port=+(process.argv.find(a=>a.startsWith('--port='))?.slice(7)||5173);
const types={'.html':'text/html; charset=utf-8','.png':'image/png','.jpg':'image/jpeg','.webmanifest':'application/manifest+json'};
const server=http.createServer((req,res)=>{
  const name=path.basename(new URL(req.url,'http://x').pathname)||'index.html',file=path.join(dist,name);
  if(name.endsWith('.html')){
    const r=spawnSync(process.execPath,[path.join(__dirname,'build.cjs')],{encoding:'utf8'});
    if(r.status){console.error(r.stderr);res.statusCode=500;res.setHeader('content-type','text/plain; charset=utf-8');return res.end(r.stderr);}
  }
  if(!fs.existsSync(file)||!fs.statSync(file).isFile()){res.statusCode=404;return res.end('404');}
  res.setHeader('content-type',types[path.extname(file)]||'application/octet-stream');
  res.setHeader('cache-control','no-store');res.end(fs.readFileSync(file));
});
server.listen(port,lan?'0.0.0.0':'127.0.0.1',()=>{
  console.log('Máy này:    http://localhost:'+port);
  if(lan)for(const a of Object.values(os.networkInterfaces()).flat())if(a.family==='IPv4'&&!a.internal)console.log('Điện thoại: http://'+a.address+':'+port);
});
