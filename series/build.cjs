// node series/build.cjs — tạo bản HTML tự chạy, không cần máy chủ.
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const load=file=>fs.readFileSync(path.join(__dirname,file),'utf8');
const shell=load('shell.html');
const modules=['engine','bots','atlas','heroes','cinema','city','stories','classic','finale','art','interface','poster','memes','game'].map(p=>load(p+'.js')).join('\n');
const scripts=modules+'\n'+load('player.js');
const preview=load('meme-preview.html').replace('{{CODE}}',()=>modules);
fs.writeFileSync(path.join(root,'xem-meme.html'),preview);
require('./stories.js');require('./classic.js');require('./finale.js');
// Trang chủ mở sẵn truyện mới nhất.
const HOME=7;
const output=path.join(root,'phien-ban');
fs.mkdirSync(output,{recursive:true});
for(let i=0;i<=7;i++){
  const file=i===6?path.join(root,'hem7avenfer.html'):i?path.join(output,'0'+(i===7?6:i)+'-'+H7[i].key+'.html'):path.join(root,'index.html');
  const code='globalThis.H7_START='+(i||HOME)+';\n'+scripts;
  new Function(code);
  fs.writeFileSync(file,shell.replace('{{TITLE}}',i?H7[i].title:'Sáu câu chuyện và bản gốc').replace('{{CODE}}',()=>code));
  console.log(path.basename(file),fs.statSync(file).size);
}
