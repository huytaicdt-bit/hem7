// Nạp toàn bộ mã game vào Node cho các bài kiểm tra và bản dựng trailer.
const manifest=require('../src/manifest.cjs');
for(const f of manifest.modules)require(f);
exports.files=manifest.all;
const only=process.argv.find(a=>a.startsWith('--only='));
exports.ids=only?only.slice(7).split(',').map(Number):[1,2,3,4,5,6,7,8];
