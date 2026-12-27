// Ảnh bìa cho bảy tập: câu "NẾU...?!" to ở trên, ảnh game nghiêng trong khung trắng, huy hiệu số tập, thanh vàng ở đáy.
//   node video/bia.cjs [tập,tập] [--so=số của tập đăng đầu tiên] [--chrome=đường dẫn] [--ffmpeg=đường dẫn]
// Bộ máy phim vẽ ảnh trong khung, Chrome hoặc Edge ghép chữ. Xuất JPG dọc 1080 × 1920 và ngang 1280 × 720 vào video/out/bia/.
process.env.HEM7_NGANG='1';
const {spawnSync}=require('node:child_process'),fs=require('node:fs'),path=require('node:path'),os=require('node:os'),{pathToFileURL}=require('node:url');
require('../scripts/load.cjs');E.game.select(8);
const S=require('./san-khau.cjs'),{P,N,K,DEP,BUA,GANG,NHEN,muc,trang,vang,do_,xanh,nv,dum,mat}=S,{chanDung}=require('./dau-truong.cjs');
const {anh,sang,set,net,vong,khoi,manhVang,dagiac}=P;

// Thứ tự là thứ tự đăng. Mỗi tập: [dòng vàng, dòng trắng, thanh vàng ở đáy, màu nền, màu logo trong video/logo/].
const CHU={
  '01-bua-sam':['NẾU BÀ TƯ','CẦM BÚA?!','AI DÁM ĐỠ?','#0b1c5c','lua'],
  '05-dep-dau-bua':['NẾU DÉP','ĐẤU BÚA?!','ĐOÁN COI AI GỤC','#1c1056','lua'],
  '02-gang-vo-cuc':['NẾU BÀ','BÚNG TAY?!','THỨ GÌ BIẾN MẤT?','#24085c','lua'],
  '07-trum-hai-ngon':['NẾU ĐÁNH GÌ','CŨNG ĐỠ?!','TRỪ ĐÚNG 1 MÓN','#4a1a04','xanh'],
  '04-dau-phi-thuyen':['NẾU UFO','ĐẬU HẺM?!','GỬI XE BAO NHIÊU?','#04352f','lua'],
  '06-bon-phe':['NẾU CHỈ','1 PHE SỐNG?!','BẠN THEO PHE NÀO?','#4c0618','bac'],
  '03-anh-nhen':['NẾU NHỆN','VỀ HẺM?!','LẤY GÌ MÀ ĐU?','#071650','lua']
};

// Ảnh trong khung thấy x từ 25 tới 250, y từ 70 tới 250. Đáp án luôn bị giấu: chỉ là bóng đen hoặc dấu hỏi.
const vien=(c,n=1.4)=>({c,d:[1,-1],n}),BONG={nh:'#07040f',nk:1,vien:vien('#fff3c0',1.2)};
const nen=(c,cx,cy)=>{N.tiaNang(7,c,{cx,cy,n:13,toi:.12});sang(cx,cy,130,c,.12);};
const hoi=(x,y,k)=>anh(P.chup('hoi',()=>{for(const [c,n] of [[muc,1],[vang,0]])for(const [a,b,w,h] of [[1,1,5,2],[0,2,2,2],[5,2,2,3],[3,5,3,2],[3,7,2,1],[3,9,2,2]])E.rect(a+1-n,b-n,w+n*2,h+n*2,c);},[0,0,9,12]),x,y,{k,ay:.5,goc:.06});
const mo=(x,y,r)=>{for(let i=0;i<3;i++)vong(x+i*r*.55,y+Math.sin(i*2)*r*.2,0,r*.12,'#c9f3ff',1,1,1.6);};
// Hình tan thành bụi từ phải sang trái.
function tan(im,x,y,k){
  const R=E.rng(8),d=new Uint32Array(im.data.length),q=im.width/im.w;
  for(let j=0;j<im.height;j+=2)for(let i=0;i<im.width;i+=2){
    const u=i/im.width,di=R()<(u-.52)*2;
    if(!di)for(let a=0;a<2;a++)for(let b=0;b<2;b++){const n=(j+a)*im.width+i+b;d[n]=im.data[n];}
    else if(im.data[j*im.width+i]&&R()<.5){const f=(u-.2)*(20+R()*50);khoi(x+(i/q-im.w/2)*k+f,y+(j/q-im.h)*k-f*(.3+R()*.8),2.6-u,2.6-u,R()<.3?'#fff3c0':'#07040f');}
  }
  anh({...im,data:d},x,y,{k,...BONG});
}
const ANH={
  '01-bua-sam'(){
    const k=8,X=100,Y=280,bx=X+5.45*k+4,by=Y-13.8*k-32,dx=206,dy=300,m=4.1;nen('#1d56d8',bx,by);
    dum('dung',dx,dy,m,{bong:0,bay:2,...BONG,vien:vien('#8fd8ff',2)});for(const d of [-1,1])dagiac([[dx+d*1.1*m,dy-30*m],[dx+d*4.6*m,dy-32.4*m],[dx+d*4.2*m,dy-29.4*m],[dx+d*1.8*m,dy-28.4*m]],vang);sang(dx,dy-30*m,30,vang,.25);
    for(let i=0;i<4;i++)set(bx+[-60,30,80,-20][i],60,bx,by,i*7+2,{w:1.1});nv(1,'danh0',X,Y,k,{bong:0,nham:false,vien:vien('#bfe9ff')});anh(BUA,bx,by,{k:3.5,ay:.5,goc:.08,vien:vien('#ffffff')});sang(bx,by-10,34,xanh,.3);
  },
  // Găng đã giơ, thứ đang tan biến thì chưa nói là gì.
  '02-gang-vo-cuc'(){
    const X=88,Y=276,x=204,y=244;nen('#6a2be0',x,y-40);tan(K.CHEN[5],x,y,4.6);hoi(x-12,y-44,3.2);
    nv(1,'danh0',X,Y,8,{bong:0,nham:false,vien:vien('#ffe08a')});anh(GANG[6],142,140,{k:3.2,ay:.5,goc:.12,vien:vien('#ffffff')});
  },
  '03-anh-nhen'(){
    const k=8.6,X=137,Y=234;N.hem(20,{luc:'dem',den:1,mo:1});khoi(-80,-10,340,340,'#1433a0',.3);
    for(let j=0;j<5;j++){let p=null;for(let x=-80;x<=260;x+=6){const y=92+j*8+Math.sin(x*.03+j)*9+((x-X)**2<1600?6:0);if(p)net(...p,x,y,2.2,j%2?'#05040c':'#2b2350');p=[x,y];}}
    for(let i=0;i<6;i++){const a=i*1.05+.4;set(X+Math.cos(a)*34,Y-14*k+Math.sin(a)*26,X+Math.cos(a)*92,Y-12*k+Math.sin(a)*80,i*5+1,{w:.8,nhanh:1,c:i%2?'#ffe08a':'#7fd8ff'});}
    anh(NHEN.treo,X,Y,{k,ay:23/24,vien:vien('#ffffff'),goc:.08});mo(X-k*6,Y-k*6,k*4);
  },
  // Giá tiền bị che: phải coi mới biết phi thuyền gửi bao nhiêu.
  '04-dau-phi-thuyen'(){
    const ux=160,uy=104;nen('#0f8a7a',ux,uy+20);dagiac([[ux-26,uy+8],[ux+26,uy+8],[ux+76,uy+230],[ux-76,uy+230]],'#a8fff0',.3);anh(K.MAM,ux,uy,{k:3.2,ay:.5,goc:-.06,vien:vien('#ffffff')});nv(4,'danh',92,272,7.6,{bong:0,nham:false,vien:vien('#fff3c0')});
    anh(P.chup('ve',()=>{E.rect(0,0,80,44,muc);E.rect(1.5,1.5,77,41,'#fff3c4');E.rect(1.5,1.5,77,14,do_);E.center('VÉ GỬI XE',40,4.5,trang,1);E.rect(6,18,48,22,muc);E.center('???',30,21.5,vang,2);E.center('Đ',65,22,muc,1.7);},[0,0,80,44]),190,212,{k:1.4,ay:.5,goc:-.07});
  },
  '05-dep-dau-bua'(){
    const cx=137,cy=164;dagiac([[-80,60],[158,60],[116,260],[-80,260]],'#8a35c8');dagiac([[158,60],[260,60],[260,260],[116,260]],'#1672d8');net(158,58,116,262,2.4,trang);
    chanDung('dep',72,160,42,{vien:{c:'#ffffff',d:[1,-1],n:4}});chanDung('bua',203,160,42,{vien:{c:'#ffffff',d:[1,-1],n:4}});
    const sao=(R,c)=>{const pt=[];for(let i=0;i<28;i++){const g=i*Math.PI/14+.1,q=i%2?R*.5:R*(1+(i%4?.18:0));pt.push([cx+Math.cos(g)*q,cy+Math.sin(g)*q]);}dagiac(pt,c);};sao(50,muc);sao(45,vang);sao(30,trang);manhVang(cx,cy,10,{n:40,c:[vang,trang,xanh],v:6,s:5,dat:999,g:0});
    anh(DEP,cx-14,cy-6,{k:7.6,ay:.5,goc:.9,vien:vien('#ffffff',1)});anh(BUA,cx+18,cy+10,{k:2.6,ay:.5,goc:-1.1,vien:vien('#ffffff')});
  },
  // Bốn phe xếp hàng, kẻ sống sót chỉ là cái bóng.
  '06-bon-phe'(){
    const x=137,y=136,r=50;N.tiaNang(7,'#ff2a4e',{cx:x,cy:y,n:13,toi:.1});vong(x,y,0,r+5,'#fff0c8');vong(x,y,0,r+2.4,muc);vong(x,y,0,r,'#0d0718');
    for(const d of [-1,1]){dagiac([[x+d*8,y-14],[x+d*34,y-27],[x+d*32,y-6],[x+d*12,y-2]],'#ffe27a');dagiac([[x+d*15,y-13],[x+d*26,y-17],[x+d*25,y-7],[x+d*16,y-5]],do_);}hoi(x,y+25,3.2);
    ['dep','bua','xoi','ngon'].forEach((id,i)=>chanDung(id,x+(i-1.5)*50,222,21,{vien:{c:'#ffffff',d:[1,-1],n:5}}));
  },
  // Hắn đỡ được mọi thứ. Món duy nhất đỡ không nổi thì bị bôi đen.
  '07-trum-hai-ngon'(){
    const k=4.6,X=84,Y=292,sx=206,sy=204;nen('#e8650c',sx,sy);dum('danh',X,Y,k,{bong:0,bay:2,vien:vien('#e6ffd0')});mat(X,Y,k,.3);anh(BUA,X+16.5*k+2,Y-34.5*k-10,{k:2.4,ay:.5,goc:.5,vien:vien('#ffffff')});
    for(let i=5;i>0;i--)anh(DEP,sx+i*9,sy+i*10,{k:11.5,ay:.5,goc:-.7,a:.12,nh:'#ffffff',nk:1});anh(DEP,sx,sy,{k:12.4,ay:.5,goc:-.7,...BONG});hoi(sx,sy,4.6);
  }
};

// Bản dọc gom mọi thứ vào vùng 3:4 ở giữa (y từ 240 tới 1680), chừa đáy vùng đó cho dòng giờ hoặc lượt xem của ứng dụng.
const tepLogo=m=>path.join(__dirname,'logo','logo-'+m+'.png');
// Viền tròn bằng bóng chữ, vì nét viền của trình duyệt mọc gai ở các dấu tiếng Việt.
const vienTron=n=>[0,8].flatMap(d=>Array.from({length:40},(_,i)=>`${(Math.cos(i*Math.PI/20)*n).toFixed(1)}px ${(Math.sin(i*Math.PI/20)*n+d).toFixed(1)}px 0 #000`)).join();
const trangBia=(the,[a,b,c,mau,logo],so,doc)=>`<!doctype html><meta charset="utf-8"><style>
*{box-sizing:border-box;margin:0}
body{width:${doc?1080:1280}px;height:${doc?1920:720}px;overflow:hidden;position:relative;background:${mau};font:900 100px/1 Montserrat,"Segoe UI",Arial,sans-serif}
div{position:absolute;white-space:nowrap}
.nen{inset:-80px;background:url(${the}) center/cover;filter:blur(${doc?26:20}px) brightness(.42) saturate(1.15)}
.toi{inset:0;background:radial-gradient(circle,transparent 25%,#05030fb0 100%),${mau}66}
.the{${doc?'left:135px;top:738px;width:810px;height:648px;transform:rotate(4deg);border:14px':'left:596px;top:92px;width:640px;height:512px;transform:rotate(3.5deg);border:12px'} solid #fff;border-radius:6px;background:url(${the}) center/cover;box-shadow:0 22px 50px #000c}
.so{${doc?'left:846px;top:690px;width:176px;height:176px;font-size:72px;border:9px':'left:1132px;top:36px;width:124px;height:124px;font-size:50px;border:7px'} solid #fff;display:grid;place-items:center;border-radius:50%;background:#ee1c2e;color:#fff;box-shadow:0 8px 20px #0009;letter-spacing:-.03em}
.logo{position:absolute;${doc?'left:44px;top:712px;width:366px;transform:rotate(-5deg)':'left:40px;top:22px;width:214px'};filter:brightness(1.28) saturate(1.2) ${[[3,0],[-3,0],[0,3],[0,-3]].map(([x,y])=>`drop-shadow(${x*(doc?1.6:1)}px ${y*(doc?1.6:1)}px 0 #08040c)`).join(' ')} drop-shadow(0 10px 14px #000c)}
.chu{letter-spacing:-.015em}
.v{color:#000;text-shadow:${vienTron(doc?22:17)},0 ${doc?34:26}px 26px #000a}
.thanh{background:#ffd21f;color:#0a0a0a;border:${doc?9:7}px solid #0a0a0a;border-radius:${doc?30:24}px;padding:.34em .55em .36em;font-size:${doc?78:46}px;box-shadow:0 10px 24px #0009}
</style><div class="nen"></div><div class="toi"></div><div class="the"></div><div class="so">#${so}</div><img class="logo" src="${pathToFileURL(tepLogo(logo)).href}">
<script>
const doc=${doc},them=(lop,chu)=>{const e=document.createElement('div');e.className=lop;e.textContent=chu;document.body.append(e);return e;};
const vua=(e,co,rong)=>{e.style.fontSize=co+'px';e.style.fontSize=Math.min(co,co*rong/e.offsetWidth)+'px';};
const cho=(e,y)=>{e.style.left=(doc?540-e.offsetWidth/2:44)+'px';e.style.top=y-e.offsetHeight/2+'px';};
document.fonts.load('900 100px Montserrat').then(()=>{
  // Viền của cả hai dòng vẽ trước, ruột chữ vẽ sau, để viền dòng dưới không che dấu dòng trên.
  for(const lop of ['v','r'])${JSON.stringify([a,b])}.forEach((s,i)=>{const e=them('chu '+lop,s);vua(e,doc?190:134,doc?940:540);if(lop==='r')e.style.color=i?'#fff':'#ffd21f';cho(e,doc?[392,598][i]:[244,396][i]);});
  const t=them('thanh',${JSON.stringify(c)});vua(t,doc?78:46,doc?900:520);cho(t,doc?1452:584);
});
</script>`;

const co=k=>process.argv.find(a=>a.startsWith('--'+k+'='))?.slice(k.length+3),thay=ds=>ds.find(f=>fs.existsSync(f));
const ff=co('ffmpeg')||process.env.FFMPEG||thay([path.join(__dirname,'cong-cu','ffmpeg.exe')])||'ffmpeg';
const chrome=co('chrome')||process.env.CHROME||thay(['C:/Program Files/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Google/Chrome/Application/chrome.exe','C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe','/Applications/Google Chrome.app/Contents/MacOS/Google Chrome','/usr/bin/google-chrome','/usr/bin/chromium']);
if(!chrome)throw Error('Cần Chrome hoặc Edge để ghép chữ: thêm --chrome=đường dẫn');
const chay=(lenh,ts,input)=>{const r=spawnSync(lenh,ts,{input,maxBuffer:1e8,timeout:60000});if(r.error||r.status)throw r.error||Error(String(r.stderr));};
const thuTu=Object.keys(CHU),chi=process.argv.slice(2).find(a=>!a.startsWith('--'))?.split(',')||thuTu,dau=Number(co('so')||1);
for(const id of chi){if(!CHU[id])throw Error('Không có tập '+id);if(!fs.existsSync(tepLogo(CHU[id][4])))throw Error('Thiếu logo: chạy node video/logo.cjs trước');}
const ra=path.join(__dirname,'out','bia'),tam=fs.mkdtempSync(path.join(os.tmpdir(),'hem7-bia-'));fs.mkdirSync(ra,{recursive:true});
try{
  for(const id of chi){
    P.moi();E.frame=20;ANH[id]();Object.assign(P.S.post,{toi:.2,loa:.3,hat:.2,bh:1.2,tp:1.08});P.hauKy(0);
    chay(ff,['-y','-v','error','-f','rawvideo','-pix_fmt','rgb24','-s',P.W+'x'+P.H,'-i','-','-vf','crop=900:720:380:0',path.join(tam,id+'.png')],P.RA);
    for(const kieu of ['doc','ngang']){
      const goc=path.join(tam,id+'-'+kieu),tep=path.join(ra,`bia-${id}-${kieu}.jpg`);
      fs.writeFileSync(goc+'.html',trangBia(id+'.png',CHU[id],dau+thuTu.indexOf(id),kieu==='doc'));
      chay(chrome,['--headless=new','--disable-gpu','--hide-scrollbars','--no-first-run','--force-device-scale-factor=1','--user-data-dir='+path.join(tam,'ho-so'),'--virtual-time-budget=2000','--window-size='+(kieu==='doc'?'1080,1920':'1280,720'),'--screenshot='+goc+'.png',pathToFileURL(goc+'.html').href]);
      chay(ff,['-y','-v','error','-i',goc+'.png','-q:v','2','-pix_fmt','yuvj444p',tep]);
      console.log(path.basename(tep),(fs.statSync(tep).size/1e6).toFixed(2)+' MB');
    }
  }
}finally{try{fs.rmSync(tam,{recursive:true,force:true,maxRetries:5,retryDelay:300});}catch{}}
