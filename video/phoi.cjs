// Phối khí: các mảng dùng lại được (dây chạy, kèn đồng, trống trận, đàn tranh) và nhạc riêng của từng tập, tính bằng nhịp.
const {Dan}=require('./dan-nhac.cjs');
const HA={Dm:[38,'m'],Bb:[34,''],C:[36,''],F:[41,''],Gm:[43,'m'],A:[33,''],D:[38,''],Eb:[39,''],Am:[45,'m'],G:[43,''],Dsus:[38,'s'],Cm:[36,'m'],Ab:[32,''],E:[40,''],Em:[40,'m'],B:[35,'']};
const ba3=q=>q==='m'?3:q==='s'?5:4;
class Phoi{
  constructor(dai,bpm){this.d=new Dan(dai);this.b=60/bpm;this.sau=0;}
  t(n){return n*this.b;}
  // Chuỗi hoà âm: [[nhịp, tên],...]
  luc(ha,n){let k=ha[0][1];for(const [a,x] of ha)if(n>=a-1e-6)k=x;return HA[k];}
  // Dây ngắn chạy móc kép, nhấn 3-3-2.
  chay(a,z,ha,{g=1,buoc=.25,cao=true,len,thua=false}={}){
    const N=[1,.42,.5,.9,.42,.5,.86,.5,1,.42,.5,.9,.42,.5,.86,.6],M=[0,0,12,7,0,12,7,0,0,0,12,7,0,12,'b',7];let i=0;
    for(let n=a;n<z-.01;n+=buoc,i++){const [r,q]=this.luc(ha,n),k=N[i%16]*g*(len?len((n-a)/(z-a)):1),m=M[i%16]==='b'?12+ba3(q):M[i%16],s=this.t(n);if(thua&&N[i%16]<.6)continue;
      this.d.not('cello_ngan',s,r+12+(m%12===0?0:m-12<0?m:m),{g:.62*k,pan:.25,xa:.28});this.d.not('viola_ngan',s,r+24+(m>12?m-12:m),{g:.42*k,pan:.05,xa:.3});if(cao)this.d.not('violin_ngan',s,r+36+(i%2?ba3(q):[0,7,12,7][(i>>1)%4]),{g:.34*k,pan:-.35,xa:.35});if(N[i%16]>.8)this.d.not('bass_ngan',s,r+(r<33?12:0),{g:.6*k,pan:.3,xa:.25});}
  }
  // Dây kéo dài làm nền.
  nen(a,z,ten,{g=1,a:vao=.25,len,run=false,cao=1}={}){const [r,q]=HA[ten],s=this.t(a),d=this.t(z-a),o={d,a:vao,u:.5,len,xa:.5};this.d.not('bass_dai',s,r+(r<33?12:0),{...o,g:.5*g,pan:.3});this.d.not(run?'cello_run':'cello_dai',s,r+12,{...o,g:.42*g,pan:.25});this.d.not('viola_dai',s,r+24+ba3(q)-(ba3(q)>7?12:0),{...o,g:.3*g,pan:.1});this.d.not('viola_dai',s,r+19,{...o,g:.3*g,pan:0});if(cao){this.d.not(run?'violin_run':'violin_dai',s,r+36,{...o,g:.26*g,pan:-.3});this.d.not(run?'violin_run':'violin_dai',s,r+36+ba3(q),{...o,g:.22*g,pan:-.45});}}
  // Kèn đồng cả bè.
  dong(a,z,ten,{g=1,cao=true,ngan=false}={}){const [r,q]=HA[ten],s=this.t(a),d=this.t(z-a),o={d,a:.01,u:ngan?.12:.45,xa:.42,len:k=>.8+.2*k*k},T=ngan?'_ngan':'_dai',c3=ba3(q),R=r<34?r+12:r;
    this.d.not('tuba'+T,s,r<29?r+12:r,{...o,g:.62*g});this.d.not('trom'+T,s,R+7,{...o,g:.5*g,pan:.4});this.d.not('trom'+T,s,R+12,{...o,g:.55*g,pan:.55});this.d.not('horn'+T,s,R+12+c3,{...o,g:.42*g,pan:-.4});this.d.not('horn'+T,s,R+19,{...o,g:.42*g,pan:-.5});this.d.not('horn'+T,s,R+24,{...o,g:.42*g,pan:-.3});if(cao){this.d.not('trum'+T,s,R+31,{...o,g:.26*g,pan:.2});this.d.not('trum'+T,s,R+24+c3,{...o,g:.26*g,pan:.3});}}
  // Giai điệu kèn cor nhiều cây, có thể thêm trumpet và violin phía trên. gd: [[nhịp, nốt, dài],...]
  ken(a,gd,{g=1,tren=0,tram=.5}={}){for(const [n,m,l] of gd){const s=this.t(a+n),d=this.t(l)*.96,o={d,a:.018,u:.22,xa:.45,len:k=>.86+.14*Math.sin(k*3)};
    this.d.not('horn_dai',s,m,{...o,g:.62*g,pan:-.45,tuyen:-.05});this.d.not('horn_dai',s+.012,m,{...o,g:.55*g,pan:-.2,tuyen:.06});if(tram)this.d.not('trom_dai',s,m-12,{...o,g:.5*tram*g,pan:.35});
    if(tren){this.d.not('trum_dai',s,m+12>84?m:m+12,{...o,g:.24*tren*g,pan:.25});this.d.not('violin_dai',s,m+12,{...o,a:.05,g:.36*tren*g,pan:-.35});this.d.not('violin_dai',s+.01,m+24>88?m+12:m+24,{...o,a:.05,g:.26*tren*g,pan:-.5});}}}
  tranh(a,gd,{g=1,rung=true}={}){for(const [n,m,l=1] of gd)this.d.not(rung&&l>=1?'tranh_rung':'tranh',this.t(a+n),m,{g:.75*g,d:Math.max(.5,this.t(l)),u:.7,pan:-.12,xa:.4,lech:.003});}
  don(a,z,g=1){this.d.go('snare_lan',this.t(a),{g:.4*g,d:this.t(z-a),u:.04,len:k=>k*k,xa:.3});this.d.go('timpani_lan',this.t(a),{g:.45*g,i:0,d:this.t(z-a),u:.05,len:k=>k*k});}
  ca(a,z,ten,g=1,o={}){const [r,q]=HA[ten];this.d.ca(this.t(a),[r+12,r+24,r+24+ba3(q),r+31,r+36],this.t(z-a),{g,...o});}
  dam(n,g=1,to=true){this.d.dam(this.t(n),g,to);}
  gam(n,m=26,l=3,g=1){this.d.gam(this.t(n),m,this.t(l),g);}
  dang(n,l=3,g=1,m=62){this.d.dang(this.t(n),this.t(l),g,m);}
  bung(a,gd,g=1){for(const [n,m] of gd){this.d.not(m<55?'cello_bung':'violin_bung',this.t(a+n),m,{g:.6*g,pan:m<55?.25:-.3,xa:.3});}}
}
// Trống trận. muc 1: thưa, 2: hành quân, 3: dồn dập.
Phoi.prototype.trong=function(a,z,muc=2,g=1){const X={1:['X...x...','........'],2:['X..x..x.','..x.X.xx'],3:['X.xxX.xx','X.xxXxXx']}[muc];let i=0;for(let n=a;n<z-.01;n+=.25,i++){const c=X[(i>>3)%2][i%8],s=this.t(n);
  if(c==='X'){this.d.go('taiko',s,{g:.62*g,loc:/ff/,r:.72,pan:-.35,xa:.35});this.d.go('trongcai',s,{g:.5*g,loc:/ff/,xa:.3});this.d.go('tom',s,{g:.32*g,r:.8,pan:.3});}else if(c==='x')this.d.go(i%2?'tom_cao':'taiko',s,{g:.34*g,r:.95,pan:i%4<2?.35:-.2,xa:.35});
  if(muc>1&&i%2===1)this.d.go('snare',s,{g:.13*g*(muc-1),loc:/hi_sn/,pan:.1,xa:.25});}};
// Chủ đề Bà Tư: ngũ cung Rê, nhảy quãng năm lên rồi leo tiếp.
const BA=[[0,62,.75],[.75,69,1.75],[2.5,67,.5],[3,69,.5],[3.5,72,.5],[4,74,2],[6,72,.5],[6.5,69,.5],[7,67,1]];
const BA2=[[0,62,.5],[.5,69,1],[1.5,72,.5],[2,74,1.5]];
// Chủ đề Đùm: bò nửa cung ở quãng trầm rồi nhảy quãng ba cung.
const DUM=[[0,38,1],[1,39,1],[2,38,.5],[2.5,44,1.5]];
const NHAC={
  '01-bua-sam'(p){
    p.dam(0,1.1);p.gam(0,26,3.5,.9);p.chay(0,7,[[0,'Dm'],[4,'Bb'],[5.5,'C']],{g:.95});p.trong(0,7,2,.8);p.ken(.5,[[0,62,.5],[.5,69,1.5],[2,67,.5],[2.5,72,.75]],{g:.9,tren:.4});p.dam(4,.9);p.gam(4,22,3,1);p.ca(4,7,'Bb',.9);
    p.don(6.4,8,1);p.dong(7,7.8,'C',{g:.9});p.dam(8,.9);p.chay(8,9.8,[[0,'Dm']],{g:1.15});p.trong(8,9.8,3,1);p.ken(8,[[0,74,.75],[.75,77,1]],{g:.9,tren:.8});
    p.dang(12.75,2.9,1.1,61);p.d.tim(p.t(10.4),.8);p.d.tim(p.t(11.4),.9);p.d.tim(p.t(12.1),1);
    p.d.not('violin_run',p.t(13.1),86,{g:.05,d:p.t(4),a:.8,u:1,xa:.8});for(const [n,m,l] of [[14.7,38,1.1],[15.8,39,.9],[16.7,32,1.6]]){p.d.not('tuba_dai',p.t(n),m,{g:.42,d:p.t(l),a:.03,u:.4,xa:.5});p.d.not('bass_dai',p.t(n),m,{g:.4,d:p.t(l),u:.4,xa:.5});}
    p.tranh(19,[[0,57,.5],[.95,50,2]],{g:.55});
    for(const n of [21,22,23])p.d.tim(p.t(n),1);p.nen(21,23.5,'Dm',{g:.7,run:true,cao:0,len:k=>.2+.8*k*k});p.dang(23.52,2.4,1,62);
    p.dam(23.58,1.25);p.gam(23.58,26,3.2,.9);p.ca(23.58,26.9,'Dm',1.6,{a:.05});p.nen(23.58,26.9,'Dm',{g:1.1});p.d.go('tranh_vuot',p.t(23.4),{g:.7,loc:/Up_Med_ff/,xa:.4});p.ken(23.58,[[0,62,.5],[.5,69,1],[1.5,72,.5],[2,74,1.3]],{g:1.05,tren:1});
    p.chay(27,32,[[0,'Dm'],[29.5,'Eb'],[31,'A']],{g:1.1});p.trong(27,32,3,1);p.dong(27,27.4,'Dm',{ngan:true});p.dong(29.5,29.9,'Eb',{ngan:true});p.dong(31,31.4,'A',{ngan:true});p.don(30,32,.8);
    p.gam(32,25,3.8,1);for(const [i,m] of [62,63,68,69,74].entries())p.d.not(i%2?'violin_run':'viola_dai',p.t(32),m,{g:.24,d:p.t(3.9),a:.4,u:.1,len:k=>.3+k,xa:.5,tuyen:-.6+i*.3});p.d.tim(p.t(33),1);p.d.tim(p.t(34),1.1);p.d.tim(p.t(35),1.2);
    p.dam(36,.8,false);p.don(36,36.8,.8);p.dam(36.83,1);p.chay(36.83,38,[[0,'Dm']],{g:1.2});p.trong(36.83,38,3,1);p.ca(38,41.2,'Bb',1.1,{len:k=>.5+.5*k});p.d.not('tranh_ve',p.t(38.1),74,{g:.42,d:p.t(1.5),xa:.5});p.d.not('tranh_ve',p.t(39.6),77,{g:.46,d:p.t(1.5),xa:.5});p.nen(38,41.2,'Gm',{g:.55,run:true});p.dang(41.35,3,1.2,64);
    p.dam(41.5,1.5);p.gam(41.5,26,2.4,1.1);p.dong(41.5,43,'Dm',{g:1.1});p.ca(41.5,45,'Dm',1.5,{a:.03});p.chay(41.5,45,[[0,'Dm'],[43,'Bb'],[44,'C']],{g:1.1});p.trong(41.5,45,3,1);p.ken(41.5,BA2,{g:1.15,tren:1});p.dong(43,44,'Bb',{g:1});p.dong(44,44.9,'C',{g:1});
    p.dam(45.5,1.4);p.dong(45.5,46.2,'D',{g:1.1});p.bung(47,[[0,50],[.5,57],[1,54],[1.5,57],[2,50],[2.5,57],[3,55],[3.5,49],[4,50]],.8);p.d.not('bas_ngan',p.t(47),50,{g:.4});p.d.not('bas_ngan',p.t(48),45,{g:.4});p.tranh(48.6,[[0,74,.5],[.5,72,.5],[1,69,1]],{g:.55});
    ['Bb','C','Dm','F','G'].forEach((h,i)=>{p.dong(51.5+i,52.1+i,h,{g:.75+i*.08,ngan:i<4});p.dam(51.5+i,.62+i*.1,i>2);p.nen(51.5+i,52.5+i,h,{g:.6+i*.1});});p.chay(52.5,56.5,[[0,'C'],[53.5,'Dm'],[54.5,'F'],[55.5,'G']],{g:.8});p.trong(53.5,56.5,2,.8);p.don(55.3,56.45,1);p.dam(56.5,1.3);p.gam(56.5,26,.6,1);
  },
  // Vũ trụ và hợp xướng, đếm sáu viên, lặng, TÁCH, rồi sáo và đàn tranh buồn.
  '02-gang-vo-cuc'(p){
    p.dam(0,1.1);p.gam(0,26,3.5,.7);[['Dm',0,1.5],['Bb',1.5,1.5],['F',3,1],['C',4,1]].forEach(([h,a,l])=>{p.ca(a,a+l,h,1.2,{a:.1});p.nen(a,a+l,h,{g:.9});});p.ken(.5,[[0,62,.75],[.75,69,1.5],[2.25,72,.5],[2.75,74,1.6]],{g:.95,tren:.6});for(let i=0;i<18;i++)p.d.not('harp',p.t(i*.25),[62,69,74,77,81,86,89,86,81][i%9],{g:.3,pan:-.3+i%5*.15,xa:.6});p.don(4,5,.9);
    [62,64,65,67,69,70].forEach((m,i)=>{const n=5.32+i*.875;p.dam(n,.45+i*.1,i>3);p.dong(n,n+.5,['Dm','C','Bb','Gm','F','A'][i],{ngan:true,g:.7+i*.07});p.d.not('chuong',p.t(n),m+12,{g:.4,d:1.5,xa:.6});p.d.not('piano',p.t(n),m+12,{g:.4,d:1.4,xa:.5});});p.chay(5,10.8,[[0,'Dm'],[7,'Gm'],[9,'A']],{g:.7,len:k=>.5+k*.6});p.dang(11,2.4,.8);
    p.dam(11,1);p.chay(11,17,[[0,'Dm'],[13,'Eb'],[15,'E']],{g:1.15});p.trong(11,17,3,.9);p.dong(13,13.5,'Eb',{ngan:true});p.dong(15,15.5,'E',{ngan:true});p.don(15,17,1);p.ca(14,17,'Eb',.9,{len:k=>.4+.6*k});
    p.dam(17,.8,false);p.ca(17,20.8,'Gm',1.2,{a:.3,len:k=>1-k*.4});p.nen(17,20.8,'Gm',{g:.8});p.d.tim(p.t(18),1);p.d.tim(p.t(19.4),1);
    p.d.not('violin_run',p.t(21),86,{g:.05,d:p.t(2.8),a:.5,u:.05,xa:.8});p.d.tim(p.t(21),1);p.d.tim(p.t(22.2),1.1);
    p.dam(24,1.7);p.gam(24,24,3,1.1);p.ca(24,26.2,'Dm',1.5,{a:.02,len:k=>1-k*.5});p.dong(24,25.6,'Dm',{g:1});p.d.go('chum_keo',p.t(24.2),{g:.3,xa:.8});
    const S=[[26.6,74,1.4],[28,77,.7],[28.7,76,.6],[29.3,74,1.2],[30.6,69,1.6],[32.2,70,1],[33.2,69,.8]];for(const [n,m,l] of S)p.d.not('sao',p.t(n),m,{g:.4,d:p.t(l),a:.06,u:.35,xa:.75,pan:-.1});[['Dm',26.5,2.7],['Bb',29.2,2.6],['Gm',31.8,2.1]].forEach(([h,a,l])=>{p.nen(a,a+l,h,{g:.42,cao:0});});for(const [n,m] of [[26.5,50],[27.5,57],[28.5,62],[29.2,46],[30.2,53],[31.2,58],[31.8,43],[32.8,50],[33.4,55]])p.d.not('piano',p.t(n),m,{g:.34,d:1.8,xa:.6});
    p.bung(34,[[0,50],[.5,57]],.8);p.d.not('tranh_vuot',p.t(35),74,{g:0});p.dam(35.25,1);[['D',35.25,1.75],['G',37,1.5],['A',38.5,1.25],['D',39.75,1.2]].forEach(([h,a,l])=>{p.nen(a,a+l,h,{g:1});p.dong(a,a+.5,h,{ngan:true,g:.8});p.ca(a,a+l,h,.8,{a:.08});});p.ken(35.25,[[0,74,.75],[.75,78,.5],[1.25,81,.5],[1.75,83,.75],[2.5,81,.75],[3.25,76,1.2],[4.5,78,1]],{g:.85,tren:1});p.trong(35.25,40.5,2,.6);p.tranh(36.5,[[0,74,.25],[.25,78,.25],[.5,81,.5]],{g:.5});
    p.dam(41,.7,false);p.bung(41,[[0,50],[.5,57],[1,54],[1.5,57],[2,49],[2.5,57],[3,52],[3.5,45]],.9);p.d.not('bas_ngan',p.t(41.1),38,{g:.6});p.d.not('bas_ngan',p.t(42),45,{g:.5});p.d.not('bas_ngan',p.t(43),37,{g:.5});p.d.not('bas_ngan',p.t(44),45,{g:.5});p.dang(46,1.6,.7);
    p.dam(46,1.2);p.ca(46,47.9,'Dm',1.4,{a:.03});p.dong(46,46.8,'Dm',{g:1});p.dong(47,47.8,'A',{g:1});p.don(46.8,47.9,1);
  },
  // Bay lượn anh hùng, hụt chân, rượt đuổi đêm, kẹt xe, khải hoàn hụt.
  '03-anh-nhen'(p){
    p.dam(0,1);const BAY=[[0,69,.5],[.5,74,1],[1.5,76,.5],[2,78,1.25],[3.25,76,.5],[3.75,74,.5],[4.25,81,.75]];p.ken(0,BAY,{g:1,tren:1});p.chay(0,5,[[0,'D'],[1.5,'G'],[3,'Bb'],[4,'C']],{g:1});p.trong(0,5,2,.9);[['D',0,1.5],['G',1.5,1.5],['Bb',3,1],['C',4,1]].forEach(([h,a,l])=>p.nen(a,a+l,h,{g:.8}));p.ca(3,5,'Bb',.8);
    p.dam(5,.9);p.dong(5,5.9,'D',{g:.8});for(const [n,m] of [[6.4,62],[6.9,66],[7.4,69],[7.9,68]])p.d.not('violin_bung',p.t(n),m,{g:.6,xa:.4});p.d.not('bas_ngan',p.t(8.4),38,{g:.6});p.d.not('violin_run',p.t(6),86,{g:.06,d:p.t(3),a:.4,u:.05,xa:.8});p.d.go('tranh_vuot',p.t(9.05),{g:.6,loc:/Dwn/,xa:.4});
    p.dam(10,1.2);p.gam(10,25,2.4,.9);p.chay(10,12,[[0,'Eb']],{g:1.1});p.trong(10,12,3,.8);p.bung(12.4,[[0,45]],1);
    p.bung(13,[[0,45],[.5,52],[1,57],[1.5,52],[2,43],[2.5,50],[3,55],[3.5,50]],1);p.d.not('bas_ngan',p.t(13),45,{g:.5});p.d.not('bas_ngan',p.t(15),43,{g:.5});
    p.nen(17,22,'Dm',{g:.45,run:true,cao:0});p.tranh(17.3,[[0,69,.5],[.5,74,.5],[1,77,1.5],[2.6,76,.4],[3,74,.4],[3.4,69,1.4]],{g:.65});for(const n of [17,18,19,20,21])p.d.go('mo',p.t(n),{g:.25,xa:.4});
    p.chay(22,25,[[0,'Dm'],[24,'A']],{g:1,len:k=>.35+.75*k});p.trong(22,25,2,.8);p.don(23,25,1.1);p.dang(25,2.8,1);
    p.dam(25,1.3);p.gam(25,26,2.4,.8);p.chay(25,30.9,[[0,'Dm'],[27,'F'],[28,'C'],[29,'Gm'],[30,'A']],{g:1.25});p.trong(25,30.9,3,1.1);p.ken(25,[[0,74,.5],[.5,81,1],[1.5,79,.5],[2,84,1],[3,82,.5],[3.5,79,.5],[4,77,1],[5,76,.9]],{g:1.05,tren:1});for(const [n,h] of [[25,'Dm'],[25.75,'Dm'],[27,'F'],[27.75,'F'],[28,'C'],[29,'Gm'],[29.75,'Gm'],[30,'A'],[30.5,'A']])p.dong(n,n+.3,h,{ngan:true,g:.95});p.ca(27,30.9,'F',.9);
    p.bung(32,[[0,43],[1,50],[2,42]],.9);p.d.not('tuba_ngan',p.t(32),43,{g:.4});p.d.not('tuba_ngan',p.t(33),38,{g:.35});p.d.not('bas_ngan',p.t(34),42,{g:.5});
    p.dam(35,.8,false);p.don(35,38,1);p.nen(35,38.4,'A',{g:.8,run:true,len:k=>.3+.7*k});p.ca(35,38.4,'A',1.1,{len:k=>.2+.8*k});p.dam(38.5,1.3);p.ken(35.5,[[0,69,.75],[.75,74,.75],[1.5,76,1.4],[3,81,1.6]],{g:1,tren:1});p.dong(38.5,39.9,'D',{g:1.1});p.d.not('bas_ngan',p.t(40.2),50,{g:.6});p.d.not('bas_ngan',p.t(40.5),45,{g:.5});
    p.bung(41,[[0,50],[.25,57],[.5,62],[.75,57],[1,54],[1.25,57],[1.5,62],[1.75,69]],.9);p.don(42.4,43.7,1);p.dam(43.75,1.2);p.ken(43.75,[[0,69,.5],[.5,74,1],[1.5,76,.7]],{g:1,tren:1});p.chay(43.75,46,[[0,'D'],[45,'C']],{g:1.1});p.trong(43.75,46,2,1);p.nen(43.75,46,'D',{g:.9});
  },
  // Xâm lăng, chủ đề Đùm, cắt cụt vì tiếng còi, viễn tây, rồi anh hùng rửa chén.
  '04-dau-phi-thuyen'(p){
    p.dam(0,1.2);p.gam(0,25,4,1.1);p.dam(3,1);p.gam(3,24,3,1.1);for(const [i,m] of [61,62,67,68,73].entries())p.d.not(i%2?'violin_run':'viola_dai',p.t(0),m,{g:.2,d:p.t(6),a:.6,u:.1,len:k=>.4+.7*k,xa:.6,pan:-.5+i*.25});p.ken(.5,[[0,50,1],[1,51,1],[2,50,.5],[2.5,56,1.2],[4,55,.5],[4.5,56,1.3]],{g:1.05,tram:1});p.ca(2,6,'Cm',1.1,{len:k=>.4+.6*k});p.don(4.5,6,1);p.dang(6.1,2,.8);
    p.dam(6.37,1.6);p.gam(6.37,26,3.4,1.2);p.ca(6.37,9.8,'Dm',1.6,{a:.03});p.dong(6.37,7.4,'Dm',{g:1.1});p.trong(7,9.9,3,1);p.chay(7,9.9,[[0,'Dm'],[8.5,'Eb']],{g:1.1});p.ken(7,[[0,62,.5],[.5,63,.5],[1,62,.25],[1.25,68,1.6]],{g:1.1,tren:.6,tram:1});
    p.chay(10,10.8,[[0,'Dm']],{g:1});p.trong(10,10.8,2,.9);
    p.bung(13,[[0,50],[.5,57],[1,54],[1.5,57],[2,50],[2.5,57],[3,49],[3.5,45]],.95);for(const [n,m] of [[13,50],[14,45],[15,50],[16,44]])p.d.not('bas_ngan',p.t(n),m,{g:.45});
    p.dam(17,1.3);p.gam(17,24,3.4,1.1);p.ca(17,20.9,'Cm',1.6,{a:.05});p.nen(17,20.9,'Cm',{g:.9,run:true});p.trong(17,20.9,2,1);p.ken(17,[[0,60,1],[1,61,.5],[1.5,66,1],[2.5,67,1.3]],{g:1.1,tren:.9,tram:1});p.don(19.6,20.9,1);
    p.d.not('violin_run',p.t(21.1),81,{g:.06,d:p.t(3.6),a:.4,u:.3,xa:.8});p.d.tim(p.t(22.6),.9);p.d.tim(p.t(23.6),1);
    p.bung(25,[[0,50],[.25,53],[.5,57],[.75,53],[1,51],[1.25,54],[1.5,58],[1.75,54],[2,52],[2.25,55],[2.5,59],[2.75,55],[3,53],[3.2,57]],.9);p.d.go('snare_lan',p.t(26.5),{g:.2,d:p.t(1.9),u:.03,len:k=>k});for(const [n,m,l] of [[29.6,45,.7],[30.3,44,.7]])p.d.not('trom_dai',p.t(n),m,{g:.45,d:p.t(l),a:.03,u:.25,xa:.5});
    p.dam(31,.8,false);p.chay(31,35.8,[[0,'Gm'],[33.5,'A']],{g:.85});for(const n of [32.92,33.33,33.75,34.17])p.dam(n,.8);p.don(34.5,36,1.1);
    p.dam(36,1.3);[['D',36,1.5],['A',37.5,1],['Bb',38.5,1.25],['C',39.75,1.1]].forEach(([h,a,l])=>{p.nen(a,a+l,h,{g:1});p.dong(a,a+l*.85,h,{g:.8});p.ca(a,a+l,h,1.3,{a:.06});});p.ken(36,[[0,62,.5],[.5,69,1],[1.5,73,.5],[2,76,.5],[2.5,77,1],[3.5,76,.5],[4,79,.9]],{g:1.05,tren:1});p.chay(36,40.9,[[0,'D'],[37.5,'A'],[38.5,'Bb'],[39.75,'C']],{g:.9});p.trong(36,40.9,2,.9);
    p.gam(42.2,25,2.6,1.1);p.dam(42.2,1.1);p.ca(42.2,44.8,'Cm',1.1,{len:k=>.4+.6*k});p.ken(42.4,[[0,50,.5],[.5,51,.5],[1,56,1.2]],{g:1,tram:1});p.don(43.4,44.9,1);
  },
  // Nhạc trùm: chủ đề Đùm to dần, nín trước chiếc dép, rồi Bà Tư thắng.
  '07-trum-hai-ngon'(p){
    p.dam(0,1.2);p.gam(0,26,3,1);p.chay(0,5,[[0,'Dm'],[3,'Eb']],{g:1.05});p.trong(0,5,2,1);p.ken(0,[[0,62,1],[1,63,1],[2,62,.5],[2.5,68,2.2]],{g:1.1,tren:.7,tram:1});p.ca(2.5,5,'Dm',1);
    p.dam(5,1);p.chay(5,17,[[0,'Dm'],[7,'Bb'],[8,'Eb'],[10,'Gm'],[12,'Eb'],[14,'A']],{g:1.1});p.trong(5,14,3,.95);p.ken(5,[[0,74,.5],[.5,75,.5],[1,74,.5],[1.5,80,1],[3,79,.5],[3.5,75,1.3]],{g:.9,tren:.9});for(const [n,h] of [[10,'Gm'],[10.75,'Gm'],[12,'Eb'],[12.75,'Eb'],[14,'A']])p.dong(n,n+.4,h,{ngan:true,g:1});p.dam(10,.9);p.dam(14,1);p.ca(10,17,'Gm',.9,{len:k=>.4+.6*k});p.trong(14,17,3,1.1);p.don(15.3,17,1);
    p.dam(17,1);p.gam(17,25,2.6,1);p.nen(17,19.8,'Eb',{g:.7,run:true});p.d.tim(p.t(18),1);p.d.tim(p.t(19),1.1);p.dang(20,2.4,1);
    p.dam(20,1.1);p.ca(20,24.8,'D',1.3,{a:.1});p.nen(20,24.8,'D',{g:.9});p.d.go('tranh_vuot',p.t(19.9),{g:.6,loc:/Up/,xa:.4});p.ken(20,[[0,62,.5],[.5,69,1],[1.5,72,.5],[2,74,1],[3.08,81,1.6]],{g:1,tren:.9});p.dam(23.08,1.2);p.dong(23.08,24.7,'D',{g:1.05});p.don(24,25,.9);
    p.dam(25,1.2);p.chay(25,31.8,[[0,'Dm'],[27,'F'],[29,'Bb'],[30.5,'C']],{g:1.2});p.trong(25,30.6,3,1.1);p.ken(25,BA.filter(x=>x[0]<6.4),{g:1.1,tren:1});p.ca(27,31.8,'F',1,{len:k=>.5+.5*k});for(const [n,h] of [[25,'Dm'],[27,'F'],[29,'Bb'],[30.5,'C']])p.dong(n,n+.6,h,{g:.8});
    p.d.not('violin_run',p.t(32),86,{g:.09,d:p.t(2.3),a:.2,u:.04,xa:.8});p.d.tim(p.t(32),1);p.d.tim(p.t(33),1.1);p.d.tim(p.t(33.8),1.2);p.dang(34.4,2.4,1.1);
    p.dam(34.42,1.6);p.gam(34.42,26,1.6,1.1);p.dong(34.42,35.6,'Dm',{g:1.1});p.ca(34.42,35.9,'Dm',1.4,{a:.02});
    p.dam(36,1.3);[['D',36,2],['G',38,1.5],['A',39.5,1.5],['Bb',41,1.5],['C',42.5,1.5],['D',44,1.7]].forEach(([h,a,l])=>{p.nen(a,a+l,h,{g:1});p.dong(a,a+l*.8,h,{g:.85});p.ca(a,a+l,h,1.1,{a:.06});});p.ken(36,[[0,62,.75],[.75,69,1.25],[2,71,.5],[2.5,74,1],[3.5,76,1.5],[5,77,1],[6,74,.5],[6.5,79,1.5],[8,81,1.6]],{g:1,tren:1});p.chay(36,44,[[0,'D'],[38,'G'],[39.5,'A'],[41,'Bb'],[42.5,'C']],{g:.85});p.trong(36,44,2,.85);p.don(43,44,1);p.dam(44,1.3);
  }
};
module.exports={Phoi,NHAC,BA,BA2,DUM};
