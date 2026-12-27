// Xưởng poster: mọi nhân vật, nền, câu nói đều vừa khung và khác nhau; chữ người dùng nhập được làm sạch.
const assert=require('node:assert/strict');require('../scripts/load.cjs');
E.game.select(7);
const P=H7Poster(E,H7),seen=new Set();
for(let i=0;i<P.cast.length;i++){
  for(const rank of P.cast[i].ranks){assert(E.typeWidth(rank)<=170,rank);}
  P.state.who=i;P.draw(0);assert(E.buf.every(p=>p>>>24===255));seen.add(E.buf.slice().join());
}
assert.equal(seen.size,P.cast.length);
for(const q of P.quotes){assert(E.lines(q,160).length<=2,q);assert.equal(P.clean(q,60),q);}
assert.equal(P.clean('  tài <b>đẹp</b> trai 😎 ',14),'TÀI BĐẸPB TRAI'.slice(0,14).trim().replace('BĐẸPB','BĐẸP/B').slice(0,14).trim());
P.setName('Nguyễn Thị Ánh Tuyết');assert(P.state.name.length<=14);
P.setQuote('Đi làm thì trễ, đi cứu hẻm thì sớm!');assert(E.lines(P.state.own,160).length<=3);P.draw(0);
P.setQuote('W'.repeat(80));assert(E.lines(P.state.own,160).length<=3);for(const row of E.lines(P.state.own,160))assert(E.typeWidth(row)<=160,row);P.draw(0);
// Mắt nhân vật không được nhắm khi lưu, và nút Trộn không xoá câu tự viết.
const still=new Set();for(let f=0;f<218;f++){E.frame=f;P.draw(0);still.add(E.buf.slice().join().length+':'+E.buf.reduce((a,b)=>(a*31+b)>>>0,7));}assert.equal(still.size,1);
const mine=P.state.own;P.shuffle(()=>.5);assert.equal(P.state.own,mine);P.setName('');P.setQuote('');P.shuffle(()=>.99);P.draw(0);P.shuffle(()=>0);P.draw(0);
console.log('PASS',P.cast.length,'nhân vật,',P.quotes.length,'câu, tên và câu tự viết.');
