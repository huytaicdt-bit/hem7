// Nạp toàn bộ mã game vào Node cho các bài kiểm tra và bản dựng trailer.
const parts=['engine','bots','atlas','heroes','cinema','city','stories','classic','finale','art','interface','poster','memes','game'];
for(const f of parts)require('./'+f);
exports.parts=[...parts,'player'];
const only=process.argv.find(a=>a.startsWith('--only='));
exports.ids=only?only.slice(7).split(',').map(Number):[1,2,3,4,5,6,7];
