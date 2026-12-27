// Tải mẫu nhạc cụ thật (dây, kèn đồng, trống, đàn tranh) rồi cắt gọn vào video/mau/.
//   node video/tai-mau.cjs
// Nguồn: VSCO 2 Community Edition và Versilian Community Sample Library, cả hai giấy phép CC0:
// dùng thoải mái, kể cả kiếm tiền, không bắt buộc ghi công. https://github.com/sgossner
const fs=require('node:fs'),path=require('node:path');
const RA=path.join(__dirname,'mau'),KHO={vsco:'VSCO-2-CE',vcsl:'VCSL'};
// [tên thư mục, kho, mẫu đường dẫn, số giây giữ lại tối đa]
const LAY=[
  ['violin_ngan','vsco',/Violin Section\/Spic\/.*_v2_rr\d/,1.2],['violin_dai','vsco',/Violin Section\/susVib\/.*_v2/,7],['violin_run','vsco',/Violin Section\/Trem\/.*_v2/,6],['violin_bung','vsco',/Violin Section\/Pizz\/.*v2.*/,1.4],
  ['viola_ngan','vsco',/Viola Section\/spic\/.*_v2_rr\d/,1.2],['viola_dai','vsco',/Viola Section\/susvib\/.*_v2/,7],
  ['cello_ngan','vsco',/Cello Section\/spic\/.*_v2_RR\d/,1.4],['cello_dai','vsco',/Cello Section\/susvib\/.*_v3/,7],['cello_run','vsco',/Cello Section\/trem\/.*_v2/,6],['cello_bung','vsco',/Cello Section\/pizzT\/.*v2.*/i,1.6],
  ['bass_ngan','vsco',/Solo Contrabass\/Spic\/.*(_[EFGACD]#?0_v3|_[CDE]1_v3|_[AF]#?1_v1)_rr\d/,1.4],['bass_dai','vsco',/Solo Contrabass\/SusVib\/.*_v3/,6],
  ['horn_dai','vsco',/F Horn\/sus\/.*(A#1_v3|A2_v3|C1_v3|C3_v4|D#1_v3|D2_v4|D4_v1|F2_v3|F4_v1|G1_v3)_/,5],['horn_nhe','vsco',/F Horn\/sus\/.*_v1_/,6],['horn_ngan','vsco',/F Horn\/stac\/.*_v3_rr\d/,1.4],
  ['trom_dai','vsco',/Tenor Trombone\/sus\/.*_v[34]_/,5],['trom_ngan','vsco',/Tenor Trombone\/stac\/.*_v4_rr\d/,1.4],
  ['tuba_dai','vsco',/Tuba\/sus\/.*(_v3_|F0_v1|D3_v1)/,5],['tuba_ngan','vsco',/Tuba\/stac\/.*_v2_rr[12]_/,1.2],
  ['trum_dai','vsco',/Trumpet\/sus\/.*_v3_/,5],['trum_ngan','vsco',/Trumpet\/stac\/.*_v3_rr\d/,1.2],
  ['harp','vsco',/Strings\/Harp\//,4],['clar_ngan','vsco',/Clarinet\/stac\/.*v2.*rr1/i,1.2],['bas_ngan','vsco',/Bassoon\/stac\/.*v2.*rr1/i,1.2],
  ['tranh','vcsl',/Dan Tranh\/Normal\/.*_ff_/,5],['tranh_nhe','vcsl',/Dan Tranh\/Normal\/.*_mf_/,5],['tranh_rung','vcsl',/Dan Tranh\/Vibrato\/.*_ff_/,5],['tranh_ve','vcsl',/Dan Tranh\/Tremolo\//,5],['tranh_vuot','vcsl',/Dan Tranh\/Gliss\//,6],['tranh_fx','vcsl',/Dan Tranh\/FX\//,6],
  ['sao','vcsl',/Baroque Tenor Recorder\/SusVib\//,6],['piano','vcsl',/Upright Piano, Knight\/Sustains\/.*vl1.*_(A|C#|F)-?\d/,6],['chuong','vcsl',/Tubular Bells 1\/.*_(ff|fff|f)_/,6],
  ['timpani','vcsl',/Timpani 1\/Hit\/.*_v4_/,4],['timpani_lan','vcsl',/Timpani 1\/Roll\/.*_v[45]_/,5],
  ['taiko','vsco',/ethnic\/giant\/(mallet|sticks|hand)\/.*_(f|ff|fff)_/,2.5],['trongcai','vcsl',/Bass Drum 2\/bassdrum_hit_(ff|f|mf1)/,4],['trongcai_dan','vcsl',/Bass Drum 2\/bassdrum_cresc/,6],['trongcai_moi','vcsl',/Bass Drum 1\/.*_v7_/,3],
  ['tom','vcsl',/Legacy Toms\/tenor_lower\/.*_(ff|fff)_/,2],['tom_cao','vcsl',/Legacy Toms\/tenor_higher\/.*_(ff|fff)_/,2],['snare','vcsl',/Rope Tension\/(Hi|Low)\/.*(hi_sn_Main_vl[34]|low_sn_Main_vl3)/,1.2],['snare_lan','vsco',/^Percussion\/Snare2-rollSN_v[35]/,6],
  ['gong','vcsl',/Gong 1\/gong_(f|fff|scrape_mf)\./,9],['chum','vcsl',/Clash Cymbals 1\/cymbal_crash1_ff/,5],['chum_dan','vcsl',/Suspended Cymbal 1\/susCymb1_cresc/,8],['chum_danh','vcsl',/Suspended Cymbal 1\/susCymb1_hit_(f|fff)1/,5],['chum_keo','vcsl',/Suspended Cymbal 1\/susCymb1_(bow|scrape)/,6],
  ['de','vcsl',/Struck Idiophones\/Anvil\/.*_v3_/,2.5],['chuonggio','vcsl',/Bell Tree\/Stroke\//,5],['tam','vsco',/^Percussion\/Triangle3-Hit_v2/,4],['coi','vcsl',/Ball Whistle\//,3],['uon','vcsl',/Flexatone\//,4],['bo','vcsl',/Slapstick\//,1.5],['mo','vcsl',/Slit Drum\/.*_v3_/,1.5],['trongda','vcsl',/Frame Drum\/HDrumL_Hit_v3/,2]
];
function docWav(b){
  let p=12,f;for(;p<b.length;){const id=b.toString('latin1',p,p+4),n=b.readUInt32LE(p+4);
    if(id==='fmt ')f={fmt:b.readUInt16LE(p+8),ch:b.readUInt16LE(p+10),sr:b.readUInt32LE(p+12),bit:b.readUInt16LE(p+22)};
    if(id==='data'){const w=f.bit/8,m=Math.min(n,b.length-p-8)/w/f.ch|0,o=Array.from({length:f.ch},()=>new Float32Array(m));
      for(let i=0;i<m;i++)for(let c=0;c<f.ch;c++){const q=p+8+(i*f.ch+c)*w;o[c][i]=w===2?b.readInt16LE(q)/32768:w===3?b.readIntLE(q,3)/8388608:f.fmt===3?b.readFloatLE(q):b.readInt32LE(q)/2147483648;}
      return {sr:f.sr,ch:o};}
    p+=8+n+(n&1);}
  throw Error('wav hỏng');
}
// Cắt khoảng lặng đầu, giới hạn độ dài, đưa về 44,1 kHz 16 bit.
function gon({sr,ch},giay){
  const L=ch[0],R=ch[1]||L;let dinh=0;for(let i=0;i<L.length;i++)dinh=Math.max(dinh,Math.abs(L[i]),Math.abs(R[i]));
  let a=0;while(a<L.length&&Math.max(Math.abs(L[a]),Math.abs(R[a]))<dinh*.012)a++;a=Math.max(0,a-sr*.004|0);
  const k=sr/44100,n=Math.min(giay*44100,(L.length-a)/k-2)|0,st=ch.length>1,b=Buffer.alloc(44+n*(st?4:2)),g=.98/dinh*32767;
  b.write('RIFF');b.writeUInt32LE(b.length-8,4);b.write('WAVEfmt ',8);b.writeUInt32LE(16,16);b.writeUInt16LE(1,20);b.writeUInt16LE(st?2:1,22);b.writeUInt32LE(44100,24);b.writeUInt32LE(44100*(st?4:2),28);b.writeUInt16LE(st?4:2,32);b.writeUInt16LE(16,34);b.write('data',36);b.writeUInt32LE(b.length-44,40);
  for(let i=0;i<n;i++){const q=a+i*k,j=q|0,f=q-j,e=Math.min(1,(n-i)/2600)*g;b.writeInt16LE((L[j]*(1-f)+L[j+1]*f)*e|0,44+i*(st?4:2));if(st)b.writeInt16LE((R[j]*(1-f)+R[j+1]*f)*e|0,46+i*4);}
  return b;
}
(async()=>{
  const viec=[];
  for(const kho in KHO){
    const r=await fetch(`https://api.github.com/repos/sgossner/${KHO[kho]}/git/trees/master?recursive=1`,{headers:{'user-agent':'hem7-video'}});if(!r.ok)throw Error('GitHub '+r.status);
    const cay=(await r.json()).tree.filter(t=>t.type==='blob'&&/\.wav$/i.test(t.path));
    for(const [ten,k,re,giay] of LAY)if(k===kho){const ds=cay.filter(t=>re.test(t.path));if(!ds.length)console.log('KHÔNG THẤY',ten);for(const t of ds)viec.push({ten,giay,kho,duong:t.path});}
  }
  let xong=0,byte=0;console.log(viec.length,'mẫu');
  const chay=async()=>{for(let v;v=viec.shift();){
    const to=path.join(RA,v.ten,path.basename(v.duong));if(fs.existsSync(to)){xong++;continue;}
    for(let lan=0;;lan++)try{
      const r=await fetch(`https://raw.githubusercontent.com/sgossner/${KHO[v.kho]}/master/${v.duong.split('/').map(encodeURIComponent).join('/')}`);if(!r.ok)throw Error(r.status);
      const b=gon(docWav(Buffer.from(await r.arrayBuffer())),v.giay);fs.mkdirSync(path.dirname(to),{recursive:true});fs.writeFileSync(to,b);byte+=b.length;break;
    }catch(e){if(lan>3){console.log('hỏng',v.duong,e.message);break;}}
    if(++xong%100===0)console.log(xong,(byte/1e6|0)+' MB');
  }};
  await Promise.all(Array.from({length:16},chay));console.log('Xong',xong,'mẫu,',(byte/1e6|0)+' MB vào video/mau');
})();
