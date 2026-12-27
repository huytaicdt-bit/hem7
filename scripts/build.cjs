// npm run build — tạo bản HTML tự chạy trong dist/, không cần máy chủ.
const fs=require('node:fs'),path=require('node:path');
const manifest=require('../src/manifest.cjs');
const root=path.resolve(__dirname,'..'),dist=path.join(root,'dist');
const read=f=>fs.readFileSync(f,'utf8'),web=f=>read(path.join(root,'web',f)),join=files=>files.map(read).join('\n');
const pages={
  'index.html':join([path.join(root,'web','start.js'),...manifest.all]),
  'xem-meme.html':join(manifest.modules),
};
fs.rmSync(dist,{recursive:true,force:true});
fs.mkdirSync(dist,{recursive:true});
for(const [name,code] of Object.entries(pages)){
  new Function(code);
  const html=web(name).replace('{{CODE}}',()=>code);
  fs.writeFileSync(path.join(dist,name),html);
  console.log(name,(Buffer.byteLength(html)/1024).toFixed(0)+' KB');
}
