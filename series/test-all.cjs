// Chạy mọi bài kiểm tra song song, mỗi truyện một tiến trình nên xong nhanh hơn chạy lần lượt.
const {spawn}=require('node:child_process'),path=require('node:path'),os=require('node:os');
const jobs=[...[1,2,3,4,5,6,7].map(i=>['test.cjs','--full','--only='+i]),...['1,2','3,4','5,6','7'].map(i=>['test-player.cjs','--only='+i]),['test-audio.cjs'],['test-easy.cjs'],['test-poster.cjs'],['test-music.cjs'],['test-memes.cjs']];
let failed=0,running=0;const t0=Date.now(),limit=Math.max(2,Math.min(6,os.cpus().length-1));
function next(){
  while(running<limit&&jobs.length){
    const [file,...args]=jobs.shift(),label=file+' '+args.join(' ');running++;let out='';
    const p=spawn(process.execPath,[path.join(__dirname,file),...args]);
    p.stdout.on('data',d=>out+=d);p.stderr.on('data',d=>out+=d);
    p.on('close',code=>{
      running--;if(code)failed++;
      console.log((code?'HỎNG  ':'ĐẠT   ')+label+'\n'+out.trim().split('\n').slice(code?-25:-3).map(l=>'      '+l).join('\n'));
      if(jobs.length)next();else if(!running){console.log((failed?failed+' bài hỏng':'Tất cả đều đạt')+', '+((Date.now()-t0)/1000).toFixed(0)+' giây.');process.exitCode=failed?1:0;}
    });
  }
}
next();
