// Phụ đề chữ lớn có viền, hiện từng chữ theo lời đọc. Nằm trên vùng TikTok và Shorts không che (y < 258).
const fs=require('node:fs'),path=require('node:path');
const thoai=JSON.parse(fs.readFileSync(path.join(__dirname,'thoai.json'),'utf8'));
const MAU={nar:'#ffffff',ba:'#e2b4ff',co:'#ffa9c4',sau:'#8bf0a0',chin:'#a9c8ff',dum:'#8dffa8',nhen:'#ffb3d4'};
const tep=key=>path.join(__dirname,'giong',key+'.wav');
function doc(key){
  const b=fs.readFileSync(tep(key));let p=12;
  while(b.toString('latin1',p,p+4)!=='data')p+=8+b.readUInt32LE(p+4);
  const n=b.readUInt32LE(p+4)/2|0,o=new Float32Array(n);for(let i=0;i<n;i++)o[i]=b.readInt16LE(p+8+i*2)/32768;return o;
}
// Thiếu tệp giọng thì ước lượng độ dài theo số chữ, phụ đề vẫn chạy.
const cau=key=>{
  const c=thoai.cau[key];if(!c)throw Error('Thiếu câu thoại '+key);
  return {ai:c.ai,chu:c.hien||c.chu,dai:fs.existsSync(tep(key))?doc(key).length/44100:.35+c.chu.length*.055};
};
// Chữ viền đen: vẽ lệch tám hướng rồi phủ màu lên trên.
function chu(str,x,y,c,k=1.5,vien='#0a0716'){
  const d=Math.min(1.4,k*.7);
  for(const [dx,dy] of [[-1,0],[1,0],[0,-1],[0,1],[-1,-1],[1,-1],[-1,1],[1,1],[0,2],[1,2],[-1,2]])E.center(str,x+dx*d,y+dy*d,vien,k);
  E.center(str,x,y,c,k);
}
function ve(t,s){
  const l=(t.loi||[]).findLast(l=>s>=l.s-.02&&s<l.het);
  if(!l||l.an)return;
  const k=1.5,rows=E.lines(l.chu,112),n=(s-l.s)/Math.max(.2,l.dai*.92)*l.chu.length+2;
  let at=0;const y0=(t.yPhuDe||226)+(rows.length===1?9:rows.length>2?-9:0);
  rows.forEach((row,i)=>{
    // Giữ chỗ cho cả dòng để chữ không nhảy khi hiện dần.
    const words=row.split(' ');let x=90-E.typeWidth(row,k)/2;
    for(const w of words){
      const wide=E.typeWidth(w,k);
      if(at<n){const moi=n-at<w.length+3;chu(w,x+wide/2,y0+i*19-(moi?1.5:0),moi&&l.ai==='nar'?'#ffe066':MAU[l.ai],k);}
      x+=wide+4*k+k;at+=w.length+1;
    }
  });
}
module.exports={ve,chu,cau,doc,tep,MAU};
