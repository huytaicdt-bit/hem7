// Chạy trong Chrome: dựng từng khung rồi gửi về máy chủ render.cjs để ghép thành phim.
import {Stage} from './stage.js';
import {buildSet} from './set.js';
import {makeFilm,FPS} from './film.js';
const Q=new URLSearchParams(location.search),num=(k,d)=>Q.has(k)?+Q.get(k):d,log=m=>fetch('/log',{method:'POST',body:String(m)});
addEventListener('error',e=>log('LỖI '+e.message+' '+(e.filename||'').split('/').pop()+':'+e.lineno));
addEventListener('unhandledrejection',e=>log('LỖI '+(e.reason?.stack||e.reason)));
const ce=console.error;console.error=(...a)=>{log('gl: '+a.join(' ').slice(0,1500));ce(...a);};
(async()=>{
  const w=num('w',1920),h=num('h',804),N=num('n',24);
  await Promise.all(['700 20px SairaB','20px SairaM','20px BVN'].map(f=>document.fonts.load(f,'HẺM ưởợ')));
  const raw=await (await fetch('/sprites')).json(),sprites={};
  for(const k in raw){const [sw,sh,b]=raw[k],s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);sprites[k]={w:sw,h:sh,px:new Uint32Array(u.buffer)};}
  const canvas=document.getElementById('c'),stage=new Stage(canvas,w,h),x=stage.gl.getContext(),di=x.getExtension('WEBGL_debug_renderer_info');
  const clips=async(n,f)=>new Uint8Array(await (await fetch(`/clip?n=${n}&f=${f}`)).arrayBuffer());
  const set=buildSet(stage,{sprites}),film=makeFilm(stage,set,{clips,portrait:h>w});
  await log('card '+(di?x.getParameter(di.UNMASKED_RENDERER_WEBGL):'?')+' | phim '+film.length+' giây');
  const list=Q.get('times')?Q.get('times').split(',').map(s=>Math.round(+s*FPS)):Array.from({length:num('to',1)-num('from',0)},(_,i)=>i+num('from',0));
  const buf=new Uint8Array(w*h*4);let t0=performance.now();
  for(let i=0;i<list.length;i++){
    await film.prepare(list[i]);film.frame(list[i],N);stage.read(buf);
    await fetch('/frame?i='+i,{method:'POST',body:buf});
    if(i%48===47){await log(`${i+1}/${list.length} khung, ${((performance.now()-t0)/48|0)} ms/khung`);t0=performance.now();}
  }
  await fetch('/done',{method:'POST'});
})();
