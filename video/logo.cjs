// Logo kim loại kiểu phim điện ảnh của Hẻm 7 Avenjer. Huy hiệu là chiếc dép có quai hình số 7. Xuất PNG nền trong suốt vào video/logo/.
//   node video/logo.cjs [--mau=xanh]                         dựng lại bộ có sẵn, hoặc chỉ một màu
//   node video/logo.cjs --phu="CÂU PHỤ" --ngay="THÁNG 1 2027" --mau=xanh --ten=tap-moi     làm một logo riêng
// --mau: xanh, lua, bac, tim. --phu và --ngay bỏ trống được. Cần Chrome hoặc Edge, phông Big Shoulders Display và Montserrat.
const {spawnSync}=require('node:child_process'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{pathToFileURL}=require('node:url');
// Mỗi màu: [sáng nhất, sáng, vừa, tối, tối nhất, ánh toả].
const MAU={
  xanh:['#f2fff4','#a9e8b6','#4c9c66','#1b5233','#06190f','#39ff88'],
  lua:['#fff8e6','#ffd08a','#e07a35','#7a2a16','#210808','#ff8a3c'],
  bac:['#ffffff','#cfd8e6','#8492a8','#3b4559','#0b0e16','#7fb4ff'],
  tim:['#fbf2ff','#d3b2ff','#8450d8','#3b1a7a','#100524','#b46bff']
};
const trang=({kieu,phu='',ngay='',mau})=>{const [A,B,C,D,F,G]=MAU[mau];return `<!doctype html><meta charset="utf-8"><style>*{margin:0}body{width:2600px;height:1700px;background:transparent;overflow:hidden}.t{font-family:"Big Shoulders Display";font-weight:900;font-size:400px}.p,.n{font-family:Montserrat}.p{font-weight:900}.n{font-weight:600}</style>
<svg xmlns="http://www.w3.org/2000/svg" width="2600" height="1700" color-interpolation-filters="sRGB"><defs>
<linearGradient id="kl" gradientUnits="userSpaceOnUse" x1="0" y1="-330" x2="0" y2="6"><stop offset="0" stop-color="${A}"/><stop offset=".2" stop-color="${B}"/><stop offset=".47" stop-color="${C}"/><stop offset=".53" stop-color="${D}"/><stop offset=".6" stop-color="${C}"/><stop offset=".86" stop-color="${B}"/><stop offset="1" stop-color="${A}"/></linearGradient>
<linearGradient id="mep" gradientUnits="userSpaceOnUse" x1="0" y1="-330" x2="0" y2="6"><stop offset="0" stop-color="#fff"/><stop offset=".45" stop-color="${C}"/><stop offset=".6" stop-color="${D}"/><stop offset="1" stop-color="${B}"/></linearGradient>
<linearGradient id="de" gradientUnits="userSpaceOnUse" x1="-120" y1="-240" x2="120" y2="240"><stop offset="0" stop-color="${C}"/><stop offset=".5" stop-color="${D}"/><stop offset="1" stop-color="${F}"/></linearGradient>
<linearGradient id="vanh" gradientUnits="userSpaceOnUse" x1="-140" y1="-240" x2="140" y2="240"><stop offset="0" stop-color="${A}"/><stop offset=".4" stop-color="${C}"/><stop offset=".55" stop-color="${D}"/><stop offset=".8" stop-color="${B}"/><stop offset="1" stop-color="${C}"/></linearGradient>
<linearGradient id="bay" gradientUnits="userSpaceOnUse" x1="0" y1="-170" x2="0" y2="190"><stop offset="0" stop-color="#fff"/><stop offset=".55" stop-color="${A}"/><stop offset="1" stop-color="${B}"/></linearGradient>
<filter id="vat" x="-5%" y="-10%" width="110%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".006 .32" numOctaves="3" seed="7" result="n"/><feColorMatrix in="n" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  1.5 0 0 0 -.62" result="xuoc"/><feComposite in="xuoc" in2="SourceAlpha" operator="in" result="xuoc"/>
<feGaussianBlur in="SourceAlpha" stdDeviation="5" result="m"/><feSpecularLighting in="m" surfaceScale="9" specularConstant="1.1" specularExponent="22" lighting-color="#fff" result="s"><feDistantLight azimuth="235" elevation="38"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in" result="s"/>
<feSpecularLighting in="m" surfaceScale="9" specularConstant=".7" specularExponent="14" lighting-color="${G}" result="s2"><feDistantLight azimuth="60" elevation="30"/></feSpecularLighting><feComposite in="s2" in2="SourceAlpha" operator="in" result="s2"/>
<feMerge><feMergeNode in="SourceGraphic"/><feMergeNode in="xuoc"/></feMerge></filter>
<filter id="bong" x="-5%" y="-10%" width="110%" height="120%"><feGaussianBlur in="SourceAlpha" stdDeviation="4" result="m"/><feSpecularLighting in="m" surfaceScale="8" specularConstant=".95" specularExponent="26" lighting-color="#fff" result="s"><feDistantLight azimuth="235" elevation="42"/></feSpecularLighting><feComposite in="s" in2="SourceAlpha" operator="in"/></filter>
<filter id="toa" x="-20%" y="-30%" width="140%" height="160%"><feGaussianBlur stdDeviation="26"/></filter><filter id="toa2" x="-20%" y="-60%" width="140%" height="220%"><feGaussianBlur stdDeviation="9"/></filter>
</defs><g id="goc"></g></svg><script>
const kieu=${JSON.stringify(kieu)},phu=${JSON.stringify(phu)},ngay=${JSON.stringify(ngay)},goc=document.getElementById('goc'),NS='http://www.w3.org/2000/svg';
const the=(ten,tt,cha,chu)=>{const e=document.createElementNS(NS,ten);for(const k in tt)e.setAttribute(k,tt[k]);if(chu!=null)e.textContent=chu;cha&&cha.append(e);return e;};
Promise.all(['900 400px "Big Shoulders Display"','900 100px Montserrat','600 100px Montserrat'].map(f=>document.fonts.load(f,'HẺM 7'))).then(()=>{
  const c=document.createElement('canvas').getContext('2d');c.font='900 400px "Big Shoulders Display"';const cao=c.measureText('H').actualBoundingBoxAscent,X=1300,Y=760;
  // Khối chữ và khối dép được vẽ nhiều lớp: ánh toả, viền tối, bề dày, mép sáng, mặt kim loại, vệt bóng.
  const lop=(khoi,mat,day)=>{const id='k'+Math.random().toString(36).slice(2);khoi.id=id;goc.querySelector('defs')||goc.prepend(the('defs',{}));goc.querySelector('defs').append(khoi);const d=t=>the('use',{href:'#'+id,...t},goc);
    d({fill:'${G}',stroke:'${G}','stroke-width':26,filter:'url(#toa)',opacity:.5});d({fill:'#030604',stroke:'#030604','stroke-width':44,'stroke-linejoin':'round',transform:'translate(0,10)'});
    for(let i=day;i>0;i-=2)d({fill:i>day-4?'${C}':'${F}',stroke:i>day-4?'${D}':'${F}','stroke-width':16,'stroke-linejoin':'miter',transform:'translate(0,'+i+')'});
    d({fill:'url(#mep)',stroke:'url(#mep)','stroke-width':16,'stroke-linejoin':'miter'});d({fill:'${F}',stroke:'${F}','stroke-width':5});d({fill:mat,filter:'url(#vat)'});d({fill:'#fff',filter:'url(#bong)'});};
  const chu=(cha,s,x,y,k,ky)=>{for(const [i,t] of [...s].entries()){const e=the('text',{class:'t',x:0,y:0},cha,t),w=e.getComputedTextLength(),h=ky?ky[i]:1;e.setAttribute('transform','translate('+x+','+y+') scale('+k+','+k*h+') translate(0,'+cao+')');x+=(w+9)*k;}return x;};
  const DEP='M-8,-246C62,-262 128,-214 134,-128C139,-62 104,-18 98,44C93,98 108,128 98,178C86,236 36,258 -14,250C-72,241 -98,200 -96,144C-94,88 -112,46 -124,-14C-142,-108 -96,-228 -8,-246Z',BAY='M-84,-150L86,-172L96,-104L18,176L-52,176L14,-88L-74,-76Z';
  const dep=(x,y,k,g)=>{const t='translate('+x+','+y+') rotate('+g+') scale('+k+')',v=(p,o,tt='')=>the('path',{d:p,...o,transform:tt+t},goc);
    v(DEP,{fill:'${G}',stroke:'${G}','stroke-width':30,filter:'url(#toa)',opacity:.55});v(DEP,{fill:'#030604',stroke:'#030604','stroke-width':62,'stroke-linejoin':'round'},'translate(0,10) ');
    for(let i=30;i>0;i-=2)v(DEP,{fill:i>26?'${C}':'${F}',stroke:i>26?'${D}':'${F}','stroke-width':34},'translate(0,'+i+') ');
    v(DEP,{fill:'url(#vanh)',stroke:'url(#vanh)','stroke-width':34,filter:'url(#vat)'});v(DEP,{fill:'none',stroke:'#fff','stroke-width':34,filter:'url(#bong)',opacity:.8});v(DEP,{fill:'url(#de)',stroke:'${F}','stroke-width':7,filter:'url(#vat)'});
    v(BAY,{fill:'${G}',stroke:'${G}','stroke-width':20,filter:'url(#toa2)',opacity:.75});v(BAY,{fill:'${F}',stroke:'${F}','stroke-width':30,'stroke-linejoin':'round'},'translate(0,12) ');v(BAY,{fill:'${C}',stroke:'${D}','stroke-width':14,'stroke-linejoin':'miter'});v(BAY,{fill:'url(#bay)',filter:'url(#vat)'});v(BAY,{fill:'#fff',filter:'url(#bong)'});};
  if(kieu==='huy-hieu'){dep(X,850,2.1,16);return;}
  // Hàng dưới: hai chữ ở hai đầu thòng xuống, ôm lấy câu phụ.
  const cuoi=phu?1.34:1.16,ky=[cuoi,1,1,1,1,1,cuoi],thu=the('g',{},goc),k=1.2,rong=chu(thu,'AVENJER',0,0,k,ky)-9*k;
  const duoi=the('g',{});goc.append(duoi);const x0=X-rong/2;chu(duoi,'AVENJER',x0,Y,k,ky);const o=[...duoi.children],trai=o[1].getBoundingClientRect().left,phai=o[5].getBoundingClientRect().right;thu.remove();
  const tren=the('g',{},goc),kt=.8,yt=Y-cao*kt-46,dh=1.02,rt=chu(the('g',{},goc),'HẺM',0,0,kt)-9*kt;goc.lastChild.remove();const ca=rt+300*dh*.98,xt=X-ca/2;chu(tren,'HẺM',xt,yt,kt);
  lop(tren,'url(#kl)',22);lop(duoi,'url(#kl)',30);dep(xt+rt+178*dh,yt+cao*kt*.5-66,dh*.84,16);
  let day=Y+cao*k*cuoi;
  const dong=(lp,s,y,co,rongMax,gian,to)=>{const e=the('text',{class:lp,x:0,y:0,'font-size':co,'letter-spacing':gian*co},goc,s);const w=(e.getComputedTextLength()-gian*co)*to,f=Math.min(1,rongMax/w);e.setAttribute('transform','translate('+(X-w*f/2)+','+y+') scale('+to*f+','+f+')');return e;};
  if(phu){const y=Y+cao*k+(cuoi-1)*cao*k*.5+66,m=phai-trai-10,e=dong('p',phu,y,92,m,.06,1.22);const nh=tt=>{const q=e.cloneNode(true);for(const a in tt)q.setAttribute(a,tt[a]);e.before(q);};
    nh({fill:'${G}',stroke:'${G}','stroke-width':10,filter:'url(#toa2)',opacity:.8});nh({fill:'#030604',stroke:'#030604','stroke-width':22,'stroke-linejoin':'round'});nh({fill:'${G}',stroke:'${G}','stroke-width':7,'stroke-linejoin':'round'});e.setAttribute('fill','${A}');}
  if(ngay){const e=dong('n',ngay,day+190,96,rong*1.12,.62,1.3),q=e.cloneNode(true);q.setAttribute('stroke','#000');q.setAttribute('stroke-width',12);q.setAttribute('opacity',.55);q.setAttribute('filter','url(#toa2)');e.before(q);e.setAttribute('fill','#f4f7f4');}
});
</script>`;};

const co=k=>process.argv.find(a=>a.startsWith('--'+k+'='))?.slice(k.length+3),thay=ds=>ds.find(f=>fs.existsSync(f));
const ff=co('ffmpeg')||process.env.FFMPEG||thay([path.join(__dirname,'cong-cu','ffmpeg.exe')])||'ffmpeg';
const chrome=co('chrome')||process.env.CHROME||thay(['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/usr/bin/google-chrome','/usr/bin/chromium']);
if(!chrome)throw Error('Cần Chrome hoặc Edge để vẽ logo: thêm --chrome=đường dẫn');
const chay=(lenh,ts)=>{const r=spawnSync(lenh,ts,{maxBuffer:1e8,timeout:60000});if(r.error||r.status)throw r.error||Error(String(r.stderr));return r.stdout;};
const mau=co('mau')||'xanh';if(!MAU[mau])throw Error('Màu có: '+Object.keys(MAU).join(', '));
const rieng=co('phu')!=null||co('ngay')!=null||co('ten')!=null,ds=rieng?[{ten:co('ten')||'logo-rieng',kieu:'chu',phu:co('phu'),ngay:co('ngay'),mau}]:
  [...(co('mau')?[mau]:Object.keys(MAU)).flatMap(m=>[{ten:'logo-'+m,kieu:'chu',mau:m},{ten:'huy-hieu-'+m,kieu:'huy-hieu',mau:m}]),...(mau==='xanh'?[{ten:'logo-neu-ba-cam-bua',kieu:'chu',phu:'NẾU BÀ CẦM BÚA',mau}]:[])];
const ra=path.join(__dirname,'logo'),tam=fs.mkdtempSync(path.join(os.tmpdir(),'hem7-logo-'));fs.mkdirSync(ra,{recursive:true});
try{for(const d of ds){
  if(!/^[\w-]+$/.test(d.ten))throw Error('--ten chỉ gồm chữ không dấu, số và gạch ngang');
  const goc=path.join(tam,d.ten);fs.writeFileSync(goc+'.html',trang(d));
  chay(chrome,['--headless=new','--disable-gpu','--hide-scrollbars','--no-first-run','--force-device-scale-factor=1','--default-background-color=00000000','--user-data-dir='+path.join(tam,'ho-so'),'--virtual-time-budget=2500','--window-size=2600,1700','--screenshot='+goc+'.png',pathToFileURL(goc+'.html').href]);
  // Cắt sát phần có hình, kể cả ánh toả rất mờ, để mép ảnh không lộ khung vuông.
  const W=2600,H=1700,p=chay(ff,['-v','error','-i',goc+'.png','-f','rawvideo','-pix_fmt','rgba','-']);let a=W,b=H,c=-1,e=-1;for(let y=0;y<H;y++)for(let x=0;x<W;x++)if(p[(y*W+x)*4+3]>0){if(x<a)a=x;if(x>c)c=x;if(y<b)b=y;if(y>e)e=y;}
  if(c<0)throw Error(d.ten+': ảnh trống');const tep=path.join(ra,d.ten+'.png');
  chay(ff,['-y','-v','error','-i',goc+'.png','-vf',`crop=${c-a+1}:${e-b+1}:${a}:${b}`,'-pix_fmt','rgba',tep]);console.log(d.ten+'.png',(c-a+1)+' × '+(e-b+1),(fs.statSync(tep).size/1e6).toFixed(2)+' MB');
}}finally{try{fs.rmSync(tam,{recursive:true,force:true,maxRetries:5,retryDelay:300});}catch{}}
