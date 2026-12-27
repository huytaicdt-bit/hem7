// Ghép nhiều khung hình thành một tấm PNG để xem nhanh hoặc làm ảnh bìa.
const zlib=require('node:zlib'),fs=require('node:fs');
const bang=Array.from({length:256},(_,n)=>{for(let k=0;k<8;k++)n=n&1?0xedb88320^(n>>>1):n>>>1;return n>>>0;});
const crc=b=>{let c=~0;for(const x of b)c=bang[(c^x)&255]^(c>>>8);return ~c>>>0;};
const khoi=(t,d)=>{const b=Buffer.concat([Buffer.from(t),d]),o=Buffer.alloc(b.length+8);o.writeUInt32BE(d.length);b.copy(o,4);o.writeUInt32BE(crc(b),b.length+4);return o;};
// giam > 1: thu nhỏ; phong > 1: phóng to nguyên điểm ảnh.
exports.tam=(tep,khung,cot=1,giam=1,phong=1,W=360,H=640)=>{
  const w=W/giam*phong|0,h=H/giam*phong|0,TW=w*Math.min(cot,khung.length),TH=h*Math.ceil(khung.length/cot),raw=Buffer.alloc((TW*3+1)*TH);
  khung.forEach((f,i)=>{const X=i%cot*w,Y=(i/cot|0)*h;for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    const p=f[(y/phong|0)*giam*W+(x/phong|0)*giam],o=(Y+y)*(TW*3+1)+1+(X+x)*3;raw[o]=p&255;raw[o+1]=p>>>8&255;raw[o+2]=p>>>16&255;}});
  const ih=Buffer.alloc(13);ih.writeUInt32BE(TW,0);ih.writeUInt32BE(TH,4);ih[8]=8;ih[9]=2;
  fs.writeFileSync(tep,Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),khoi('IHDR',ih),khoi('IDAT',zlib.deflateSync(raw)),khoi('IEND',Buffer.alloc(0))]));
};
