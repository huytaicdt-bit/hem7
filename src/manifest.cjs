// Thứ tự ghép mã game, khai báo tại đây cho cả bản dựng, bài kiểm tra và trailer.
const path=require('node:path');
const modules=[
  'core/engine','art/bots','art/atlas','art/heroes','art/khach','art/cinema','art/city',
  'stories/stories','stories/classic','stories/finale','stories/neu',
  'art/art','ui/interface','ui/poster','ui/memes','game/game',
];
const file=name=>path.join(__dirname,name+'.js');
exports.modules=modules.map(file);
// player chạm vào trang web nên chỉ chạy trong trình duyệt.
exports.all=[...exports.modules,file('core/player')];
