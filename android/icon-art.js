const {heads,paint}=H7Atlas({C:c=>parseInt(c.length===4?c.slice(1).replace(/./g,s=>s+s):c.slice(1),16)});
const themes=[
 ['Hẻm đêm','ff788c','941f35','200d23'],
 ['Điện xanh','63edff','39428a','0d1238'],
 ['Dép lửa','ffbd46','ff7332','9d1231'],
 ['Trăng tím','cc8aff','62329e','231244'],
 ['Ra chiêu','ff475c','c91231','3e1037'],
 ['Mưa neon','4affd5','0b6878','121434'],
 ['Hoàng hôn','ff9875','fe5369','552354'],
 ['Băng giá','acfaff','4dbdff','23337c'],
 ['Sấm chớp','fff45e','ffb61b','df3814'],
 ['Đêm hội','ffd079','be2348','440f35']
];
const ink='#150d27',paper='#fff7db',gold='#ffd253';
function surface(w,h=w){
  const c=document.createElement('canvas');c.width=w;c.height=h;
  const g=c.getContext('2d');g.imageSmoothingEnabled=false;return g;
}
function render(n,adaptive=false){
 const g=surface(80),[,edge,top,base]=themes[n].map(s=>'#'+s);
 const r=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 const dot=(x,y,c)=>r(x,y,1,1,c);
 const star=(x,y,c=paper)=>{r(x-2,y,5,1,c);r(x,y-2,1,5,c);dot(x,y,'#fff')};
 const grad=g.createLinearGradient(0,0,0,80);grad.addColorStop(0,top);grad.addColorStop(1,base);
 r(0,0,80,80,grad);
 const bottom=[1,3,5,8,9].includes(n),flip=[3,6,8].includes(n);
 const zoom=[1,4,7].includes(n)?1.36:1;
 const x=zoom>1?30:34,y=bottom?4:17;
 if([0,3,5,6,9].includes(n)){
   if(n===3||n===6){
     for(let i=-16;i<=16;i++){
       const w=Math.floor(Math.sqrt(256-i*i));
       r(55-w,23+i,w*2+1,1,n===3?'#ffe0ab':'#ffdf73');
     }
   }
   for(let i=0;i<10;i++){
     const t=n===0?5:23+(i*17+n*3)%26;
     r(i*9-3,t,8,n===0?9+i%4:60,n===0?'#40173f':base);
     for(let j=t+3;j<62&&(n!==0||j===t+3);j+=6)r(i*9,j,2,2,(i+j)%3?gold:edge);
   }
   if(n===0||n===9)for(let i=0;i<80;i+=4)r(i,19+(i/4%2),3,2,edge);
   if(n===5)for(let i=0;i<56;i++)for(let j=0;j<4;j++)dot((i*29)%80-j,(i*47)%80+j,'#63ffdf99');
   if(n===9)for(const a of [10,66]){
     r(a,0,1,16,ink);r(a-3,11,7,14,ink);r(a-5,13,11,10,'#ff3443');r(a-3,13,6,10,'#ff913f');r(a-1,13,2,10,paper);r(a-1,25,3,4,gold);
   }
 }else{
   for(let a=0;a<80;a++)for(let b=0;b<80;b++){
     const dx=a-37,dy=b-42;
     if(Math.sin(Math.atan2(dy,dx)*(n===4?21:14))>.1)dot(a,b,'#fff49d35');
     if((a+b*2)%5===0&&b%3===0&&dx*dx+dy*dy>900)dot(a,b,'#30052f44');
   }
 }
 if(n===1||n===8)for(let j=0;j<2;j++)for(let i=0;i<51;i++)
   r(9+j*54+Math.floor((17-i%17)*.65),i,4-i%17%3,1,paper);
 const hero=paint(12,18,t=>{
   const {r,p,o,l}=t;
   heads[1].back(t);
   const purple=n===5?'#4862ba':'#993ec4';
   r(6,28,11,8,'#332842');r(11,31,1,5,ink);
   o(5,23,2.7,5,'#c75f54');o(4.6,23,2,4.5,'#ffbd88');
   o(6,20,3,3,'#66308d');o(5.5,20,2.5,2.4,purple);
   p([7,16,16,16,19,29,5,29],'#59207f');
   p([7,16,15,16,17,28,5,28],purple);
   l(7,19,6,26,'#d074e6',.8);l(11,20,11,28,'#72269a');
   for(let j=21;j<28;j+=2.5)r(12,j,.8,.8,gold);
   p([7,17,16,17,12,20,10,20],'#f43055');
   heads[1].front(t,false,[2,4,8].includes(n)?'shout':[0,3,9].includes(n)?'':'angry');
 });
 const layer=surface(48,72);
 hero.data.forEach((c,i)=>{if(c){layer.fillStyle='#'+c.toString(16).padStart(6,'0');layer.fillRect(i%48,Math.floor(i/48),1,1)}});
 g.save();
 if(flip){g.translate(80,0);g.scale(-1,1)}
 const hand=bottom?40:52;
 if([2,4,8].includes(n))for(let i=0;i<22;i++)r(4+i,hand-4+Math.floor(i/3),1,6+i%3,'#ff3447');
 g.drawImage(layer.canvas,x-Math.round(23*zoom),y,Math.round(48*zoom),Math.round(72*zoom));
 // Găng tay và dép quai chữ Y, xoay trên lưới nguyên.
 r(46,hand,12,9,ink);r(47,hand+1,9,7,'#9f41c4');
 r(51,hand-2,10,11,ink);r(52,hand-1,8,9,'#d51f47');r(52,hand,7,5,'#ff524c');r(53,hand,5,1,'#ffb483');
 const hot=n===2||n===8;
 const size=[2,5,7].includes(n)?1.27:1;
 for(let a=40;a<80;a++)for(let b=0;b<hand+7;b++){
   const u=Math.round(((a-62)*.94+(b-hand+11)*.34)/size);
   const v=Math.round(((b-hand+11)*.94-(a-62)*.34)/size);
   const d=Math.hypot(u/(v>4?.88:1),v*.58);
   if(d>8.5)continue;
   let c=d>7.1?ink:d>6||u>4?(hot?'#c63521':'#1765c6'):hot?'#ff9323':'#39bdff';
   if(d<5.8&&u<3)c=hot?'#ffd745':'#80e1ff';
   const strap=Math.abs(u)-(v+5)*.7;
   if(v>=-6&&v<=3&&Math.abs(strap)<2.1)c=hot?'#a53129':'#1551a2';
   if(v>=-5&&v<=2&&Math.abs(strap)<1.1)c=paper;
   if(v===-5&&u===0)c=gold;
   if(v===-9&&Math.abs(u)<3)c='#fff';
   dot(a,b,c);
 }
 star(12,hand-18);star(70,hand-22);if(n!==0)star(23,Math.round(y+21*zoom));
 g.restore();
 // Chữ thêu trên áo, biển đèn trong hẻm hoặc chữ nghiêng theo tia sáng.
 const [tx,ty,style]=[
   [12,8,'neon'],[23,60,'shirt'],[10,11,'speed'],[39,46,'shirt'],
   [50,11,'speed'],[56,54,'neon'],adaptive?[19,15,'speed']:[11,11,'speed'],[48,11,'speed'],
   [39,46,'shirt'],[27,46,'shirt']
 ][n];
 const glyphs={H:[9,9,15,9,9,9],7:[15,1,2,4,4,4],A:[6,9,9,15,9,9]};
 if(style==='shirt'){
   r(tx,ty-1,14,9,n===5?'#4862ba':'#993ec4');
   r(tx+3,ty+7,8,1,'#d074e6');
 }else if(style==='neon'){
   r(tx-2,ty-2,18,10,n===0?'#40173f':base);
   r(tx-1,ty-2,16,1,edge);r(tx-1,ty+7,16,1,edge);
   r(tx-3,ty,1,6,edge);r(tx+16,ty,1,6,edge);
 }
 const pixels=[];
 [...'H7A'].forEach((letter,i)=>glyphs[letter].forEach((bits,j)=>{
   for(let k=0;k<4;k++)if(bits&(8>>k)){
     const a=tx+i*5+k,b=ty+j,c=i===1?gold:style==='neon'?edge:paper;
     if(style==='speed'){
       const u=a+i-1+(j<3?1:0);
       pixels.push([u,b,c],[u+1,b,c]);
     }else pixels.push([a,b,c]);
   }
 }));
 for(const [a,b] of pixels){
   if(style==='speed')r(a-1,b-1,3,4,ink);
   else dot(a,b+1,style==='shirt'?'#572277':ink);
 }
 for(const [a,b,c] of pixels)dot(a,b,c);
 if(adaptive){
   // Android cắt 72 dp giữa lớp 108 dp. Kéo dài nền ngoài phần hiển thị.
   const out=surface(480);
   const slices=[[0,1,0,80],[0,80,80,320],[79,1,400,80]];
   for(const [sx,sw,dx,dw] of slices)for(const [sy,sh,dy,dh] of slices)
     out.drawImage(g.canvas,sx,sy,sw,sh,dx,dy,dw,dh);
   return out.canvas;
 }
 for(let j=0;j<80;j++)for(let i=0;i<80;i++){
   const a=Math.min(i,79-i),b=Math.min(j,79-j);
   const gap=[9,6,4,3,2,2,1,1,1][b]||0;
   if(a<gap)g.clearRect(i,j,1,1);
   else if(a<gap+2||b<2||b<([9,6,4,3,2,2,1,1,1][a]||0)+2)dot(i,j,edge);
 }
 const out=surface(640);out.drawImage(g.canvas,0,0,640,640);return out.canvas;
}
