// npm run build — tạo bản HTML tự chạy trong dist/, không cần máy chủ.
const fs=require('node:fs'),path=require('node:path');
const manifest=require('../src/manifest.cjs');
const root=path.resolve(__dirname,'..'),dist=path.join(root,'dist');
const read=f=>fs.readFileSync(f,'utf8'),web=f=>read(path.join(root,'web',f)),join=files=>files.map(read).join('\n');
const pages={
  'index.html':join([path.join(root,'web','start.js'),...manifest.all]),
  'xem-meme.html':join(manifest.modules),
};
// Ảnh xem trước khi chia sẻ link phải ghi địa chỉ đầy đủ, nên chỉ có khi dựng với SITE_URL=https://...
let site='';
if(process.env.SITE_URL){
  const url=new URL(process.env.SITE_URL.replace(/\/*$/,'/'));
  if(url.protocol!=='https:')throw new Error('SITE_URL phải bắt đầu bằng https://');
  site=`<meta property="og:url" content="${url.href}">\n<meta property="og:image" content="${new URL('chia-se.jpg',url).href}">\n<meta property="og:image:width" content="1200">\n<meta property="og:image:height" content="630">\n`;
}
fs.rmSync(dist,{recursive:true,force:true});
fs.cpSync(path.join(root,'web','static'),dist,{recursive:true});
for(const [name,code] of Object.entries(pages)){
  new Function(code);
  const html=web(name).replace('{{SITE}}',()=>site).replace('{{CODE}}',()=>code);
  fs.writeFileSync(path.join(dist,name),html);
  console.log(name,(Buffer.byteLength(html)/1024).toFixed(0)+' KB');
}
