// Toàn màn hình và lưu ảnh trên từng loại trình duyệt, cùng các tệp để chia sẻ và cài lên điện thoại.
const assert=require('node:assert/strict'),fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const dist=path.join(__dirname,'..','dist'),html=fs.readFileSync(path.join(dist,'index.html'),'utf8');
const code=html.match(/<script>([\s\S]+?)<\/script>/)[1];
class Target{
  constructor(){this.on={};}
  setAttribute(k,v){this[k]=v;}
  addEventListener(k,f){(this.on[k]??=[]).push(f);}
  emit(k,o){for(const f of this.on[k]||[])f({...o,preventDefault(){}});}
  getContext(){return {createImageData:(x,y)=>({data:new Uint8ClampedArray(x*y*4)}),putImageData(){},drawImage(){}};}
  getBoundingClientRect(){return {width:360,height:640,left:0,top:0};}
  toDataURL(){return 'data:image/png;base64,AAAA';}
}
function open({agent='',full=true,share,bridge}={}){
  const cv=new Target(),body=[],downloads=[],shared=[],document=new Target();
  const root=full?{requestFullscreen(){document.fullscreenElement=root;document.emit('fullscreenchange');return Promise.resolve();}}:{};
  Object.assign(document,{documentElement:root,fullscreenEnabled:full,getElementById:()=>cv,
    exitFullscreen(){document.fullscreenElement=null;document.emit('fullscreenchange');return Promise.resolve();},
    body:{append:e=>body.push(e)},
    createElement(kind){
      const e=new Target();
      return Object.assign(e,{kind,children:[],append(...c){this.children.push(...c);},remove(){body.splice(body.indexOf(e),1);},click(){downloads.push(e.download);}});
    }});
  const ctx=Object.assign(new Target(),{document,performance:{now:()=>0},requestAnimationFrame(){},atob,File:class{constructor(b,name){this.name=name;}},
    navigator:{userAgent:agent,...(share&&{canShare:()=>true,share(d){shared.push(d.files[0].name);return share();}})},Hem7Android:bridge});
  ctx.window=ctx;vm.runInNewContext(code,ctx);
  const down=(x,y)=>cv.emit('pointerdown',{clientX:x*2,clientY:y*2,pointerId:1});
  const tap=(x,y)=>{down(x,y);cv.emit('pointerup',{pointerId:1});cv.emit('click',{});};
  return {ctx,cv,body,downloads,shared,document,down,tap,G:ctx.E.game,key:k=>{ctx.emit('keydown',{code:k});ctx.emit('keyup',{code:k});},label:()=>cv['aria-label']};
}
(async()=>{
  const settle=()=>new Promise(r=>setImmediate(r));
  // Chạm xuống chưa được phóng to, phải đợi nhấc tay thì trình duyệt mới cho.
  let p=open();p.down(141,42);assert(!p.document.fullscreenElement);p.cv.emit('click',{});assert(p.document.fullscreenElement);
  p.tap(141,42);assert(!p.document.fullscreenElement);
  p.key('KeyZ');assert(p.document.fullscreenElement);
  // Thoát toàn màn hình giữa trận thì tạm dừng, còn đang ở menu thì không.
  assert(!p.label().includes('Tạm dừng'));
  p.key('Enter');p.document.exitFullscreen();assert(p.label().includes('Tạm dừng'));
  // Dòng thứ hai trong bảng tạm dừng bật lại, và bảng vẫn mở.
  p.tap(90,228);assert(p.document.fullscreenElement);assert(p.label().includes('Tạm dừng'));
  p.tap(90,258);assert(!p.label().includes('Tạm dừng'),'dòng thứ ba phải là chơi từ đầu');
  // Không hỗ trợ: không có nút, bấm chỗ đó hay phím Z đều vô hại. Bản Android cũng vậy.
  for(const o of [{full:false},{bridge:{savePhoto:()=>true}}]){
    p=open(o);const before=p.label();p.tap(141,42);p.key('KeyZ');assert(!p.document.fullscreenElement);assert.equal(p.label(),before);
    p.key('Enter');p.key('Escape');p.tap(90,228);assert(!p.label().includes('Tạm dừng'));
  }
  // Lưu ảnh: máy tính và Chrome Android tải tệp, iPhone mở bảng chia sẻ, trong Zalo thì hiện ảnh để nhấn giữ.
  const poster=p=>{p.key('KeyO');p.down(110,308);const early=p.shared.length+p.body.length;p.cv.emit('click',{});return early;};
  const iphone='Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Safari';
  p=open({agent:'Mozilla/5.0 (Linux; Android 15) Chrome/140 Mobile'});poster(p);assert.equal(p.downloads.length,1);assert.equal(p.body.length,0);
  p=open({agent:iphone,share:()=>Promise.resolve()});assert.equal(poster(p),0,'phải đợi nhấc tay');assert.equal(p.shared.length,1);await settle();assert.equal(p.body.length+p.downloads.length,0);
  p=open({agent:iphone,share:()=>Promise.reject(Object.assign(new Error,{name:'AbortError'}))});poster(p);await settle();assert.equal(p.body.length,0,'người chơi tự huỷ');
  p=open({agent:iphone,share:()=>Promise.reject(new Error)});poster(p);await settle();assert.equal(p.body.length,1);
  p=open({agent:iphone});poster(p);assert.equal(p.body.length,1);
  p=open({agent:'Mozilla/5.0 (Linux; Android 15; wv) Chrome/140 Mobile Zalo android'});poster(p);assert.equal(p.body.length,1);assert.equal(p.downloads.length,0);
  assert.equal(p.body[0].children[1].src,'data:image/png;base64,AAAA');
  p.body[0].emit('click',{target:p.body[0].children[1]});assert.equal(p.body.length,1,'nhấn vào ảnh không được đóng');
  p.key('Escape');assert.equal(p.body.length,0);
  // Ứng dụng Android dùng WebView nhưng lưu thẳng vào máy, không hiện bảng nào.
  const saved=[];p=open({agent:'Mozilla/5.0 (Linux; Android 15; wv) Chrome/140 Mobile',bridge:{savePhoto:b=>saved.push(b)>0}});poster(p);
  assert.deepEqual(saved,['AAAA']);assert.equal(p.body.length+p.downloads.length,0);
  // Tệp đi kèm bản web.
  for(const [,f] of html.matchAll(/<link [^>]*href="([^"]+)"/g))assert(fs.existsSync(path.join(dist,f)),f);
  const manifest=JSON.parse(fs.readFileSync(path.join(dist,'game.webmanifest'),'utf8'));
  for(const i of manifest.icons){const b=fs.readFileSync(path.join(dist,i.src));assert.equal(b.readUInt32BE(16)+'x'+b.readUInt32BE(20),i.sizes);}
  assert(fs.existsSync(path.join(dist,'chia-se.jpg')));assert(!html.includes('{{'));
  console.log('PASS toàn màn hình, tạm dừng khi thoát, 7 kiểu lưu ảnh, tệp cài đặt và chia sẻ');
})().catch(e=>{console.error(e);process.exit(1);});
