const fs=require('node:fs'),path=require('node:path'),os=require('node:os');
const {pathToFileURL}=require('node:url');
const {execFileSync}=require('node:child_process');
const chrome=process.env.CHROME_PATH||[
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
].find(p=>fs.existsSync(p))||'chromium';
const profile=fs.mkdtempSync(path.join(os.tmpdir(),'hem7-icon-'));
try{
  const gallery=process.argv.includes('--gallery');
  const html=pathToFileURL(path.resolve(__dirname,gallery?'../android/icon-gallery.html':'../android/icon.html'));
  const dom=execFileSync(chrome,['--headless','--disable-gpu','--no-first-run',
    '--user-data-dir='+profile,'--dump-dom',html.href],{encoding:'utf8',timeout:30000,maxBuffer:8*1024*1024});
  if(gallery){
    const dir=path.resolve(__dirname,'../android/icons');
    const images=[...dom.matchAll(/href="data:image\/png;base64,([^"]+)"/g)];
    if(images.length!==11)throw Error('Thiếu mẫu icon');
    fs.mkdirSync(dir,{recursive:true});
    images.forEach((m,i)=>fs.writeFileSync(path.join(dir,i?'hem7-'+String(i).padStart(2,'0')+'.png':'gallery.png'),Buffer.from(m[1],'base64')));
    return;
  }
  const png=dom.match(/href="data:image\/png;base64,([^"]+)"/);
  if(!png)throw Error('Không xuất được icon từ HTML');
  fs.writeFileSync(path.resolve(__dirname,'../android/res/drawable-nodpi/hero.png'),Buffer.from(png[1],'base64'));
}finally{
  fs.rmSync(profile,{recursive:true,force:true,maxRetries:5});
}
