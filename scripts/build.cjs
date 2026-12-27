// npm run build — tạo bản HTML tự chạy trong dist/, không cần máy chủ.
const fs=require('node:fs'),path=require('node:path');
const manifest=require('../src/manifest.cjs');
const root=path.resolve(__dirname,'..'),dist=path.join(root,'dist');
const read=f=>fs.readFileSync(f,'utf8'),web=f=>read(path.join(root,'web',f)),join=files=>files.map(read).join('\n');
const shell=web('index.html'),modules=join(manifest.modules),scripts=join(manifest.all);
require('../src/stories/stories.js');require('../src/stories/classic.js');require('../src/stories/finale.js');
// Trang chủ mở sẵn truyện mới nhất.
const HOME=7;
const output=path.join(dist,'phien-ban');
fs.mkdirSync(output,{recursive:true});
fs.writeFileSync(path.join(dist,'xem-meme.html'),web('xem-meme.html').replace('{{CODE}}',()=>modules));
for(let i=0;i<=7;i++){
  const file=i===6?path.join(dist,'hem7avenfer.html'):i?path.join(output,'0'+(i===7?6:i)+'-'+H7[i].key+'.html'):path.join(dist,'index.html');
  const code='globalThis.H7_START='+(i||HOME)+';\n'+scripts;
  new Function(code);
  fs.writeFileSync(file,shell.replace('{{TITLE}}',i?H7[i].title:'Sáu câu chuyện và bản gốc').replace('{{CODE}}',()=>code));
  console.log(path.basename(file),fs.statSync(file).size);
}
