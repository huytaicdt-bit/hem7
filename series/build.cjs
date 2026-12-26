// node series/build.cjs — tạo bản HTML tự chạy, không cần máy chủ.
const fs=require('node:fs'),path=require('node:path');
const root=path.resolve(__dirname,'..');
const load=file=>fs.readFileSync(path.join(__dirname,file),'utf8');
const shell=load('shell.html');
const scripts=['engine','stories','art','interface','game','player'].map(p=>load(p+'.js')).join('\n');
require('./stories.js');
const output=path.join(root,'phien-ban');
fs.mkdirSync(output,{recursive:true});
for(let i=0;i<=5;i++){
  const file=i?path.join(output,'0'+i+'-'+H7[i].key+'.html'):path.join(root,'index.html');
  const code='globalThis.H7_START='+(i||1)+';\n'+scripts;
  new Function(code);
  fs.writeFileSync(file,shell.replace('{{TITLE}}',i?H7[i].title:'Năm câu chuyện').replace('{{CODE}}',()=>code));
  console.log(path.basename(file),fs.statSync(file).size);
}
