/*META{"title":"Hẻm 7 Avenjer: Ngày Mất Sóng","accent":"#7aff6a"}META*/
// Game 12 — Hẻm 7 Avenjer: Ngày Mất Sóng. Bản đầy đủ: 4 màn chơi, cảnh chuyện giữa màn, cú lật, cảnh sau danh đề.
(function () {
  const PB = { k: '#1a1020', h: '#d8d8e0', s: '#f0b890', g: '#40e0ff', p: '#9a4ac0', b: '#3a2a40', r: '#ff4a4a', m: '#a02030' };
  const BA = E.S([
    '....hhh.....',
    '...hhhhh....',
    '..hhhhhhh...',
    '..hssssshh..',
    '..gggsggg...',
    '..gksgskg...',
    '..sssssss...',
    '...smmms....',
    '....sss.....',
    '..ppppppp.r.',
    '.pppppppprrr',
    '.sppppppp.r.',
    '.spppppps...',
    '..ppppppp...',
    '..bbbbbbb...',
    '..bbb.bbb...',
    '..bbb.bbb...',
    '.rrrr.rrrr..'], PB);
  const PC = { n: '#f0d880', N: '#b89040', s: '#f0b890', k: '#1a1020', m: '#c03040', p: '#ff6a9a', b: '#3a2a40', x: '#ffffff', r: '#ff4a2a', w: '#8a5a2a' };
  const CO = E.S([
    '.....n......',
    '....nnn.....',
    '...nnnnn....',
    '..nnnnnnn...',
    '.NNNNNNNNN..',
    '...sssss....',
    '...ksssk....',
    '...sssss....',
    '....sms.....',
    '..ppppppp...',
    '.ppppppppp..',
    '.sppppppps..',
    '.spppppp.xx.',
    '..ppppppxrxx',
    '..bbbbbbwwww',
    '..bbb.bbb...',
    '..bbb.bbb...',
    '..kkk.kkk...'], PC);
  const PX = { g: '#40c060', w: '#ffffff', s: '#f0b890', k: '#1a1020', j: '#8a5a30', c: '#e03a3a', b: '#3a3a50', y: '#ffee55', v: '#203040', z: '#c0c0d0' };
  const XEOM = E.S([
    '.....gggg.......',
    '....gggggg......',
    '....gwgggg......',
    '....gggggg......',
    '....vvvvvv......',
    '....sssss.......',
    '....sksks.......',
    '....sssss.......',
    '...jjjjjj.......',
    '..jjjjjjjss.....',
    '..jjjjjj..kk....',
    '..jjjjjj.kcc....',
    '.ccccccccccccy..',
    'ccccccccccccccy.',
    '.ccbbbbbbbbccc..',
    '..kkk....kkk....',
    '.kzzzk..kzzzk...',
    '..kkk....kkk....'], PX);
  const PO = { c: '#2a3a8a', y: '#ffd23f', k: '#1a1020', s: '#f0b890', m: '#4a3020', w: '#e8e8e8', u: '#5a8ae0', b: '#20284a', o: '#3a2a20' };
  const ONG = E.S([
    '...cccccc...',
    '..cccyyccc..',
    '..cccccccc..',
    '.kkkkkkkkk..',
    '...sssss....',
    '...ksssk....',
    '...mmmmm....',
    '....sws.....',
    '..uuuuuuu...',
    '.uuuyuuuuu..',
    '.suuuuuuus..',
    '.suuuuuuuso.',
    '..uuuuuuu.o.',
    '..bbbbbbb.o.',
    '..bbb.bbb...',
    '..bbb.bbb...',
    '..kkk.kkk...',
    '.kkkk.kkkk..'], PO);
  const PV = { k: '#0a0614', d: '#2a2440', D: '#3e3660', a: '#ff3a3a', e: '#ff2a2a', w: '#ffffff', t: '#e8e8f0', g: '#40ff80', l: '#7a70a0' };
  const VUA = E.S([
    '....k.........k.........k.....',
    '...kak.......kak.......kak....',
    '....k.........k.........k.....',
    '....k.........k.........k.....',
    '....k.........k.........k.....',
    '..kkkkkkkkkkkkkkkkkkkkkkkkkk..',
    '.kDDDDDDDDDDDDDDDDDDDDDDDDDDk.',
    'kDDDDDDDDDDDlllllDDDDDDDDDDDDk',
    'kddddddddddlkkkkkldddddddddddk',
    'kdddeeeeedddkllkkdddeeeeeddddk',
    'kddeeeeeeedddkkdddeeeeeeedddk.',
    'kddeewwweedddddddddeewwweeddk.',
    'kddeeeeeeedddddddddeeeeeeeddk.',
    'kdddeeeeeddddddddddddeeeeedddk',
    'kddddddddddddddddddddddddddddk',
    'kdddkkkkkkkkkkkkkkkkkkkkkdddk.',
    'kdddktktktktktktktktktktkdddk.',
    'kdddkkkkkkkkkkkkkkkkkkkkkdddk.',
    'kddddddddddddddddddddddddddddk',
    '.kgdgdgdgdddddddddddddddddddk.',
    '..kkkkkkkkkkkkkkkkkkkkkkkkkk..',
    '...k.k.k...............k.k.k..'], PV);
  const BO = E.S(['k.....k', '.k...k.', '.kgggk.', 'gkwgwkg', 'kgggggk', '.kg.gk.', 'k.....k'], { k: '#1a1020', g: '#7a60c0', w: '#ff4a4a' });
  const DEP = E.S(['.rrr.', 'rrrrr', 'rrwrr', 'rrrrr', 'rrrrr', '.rrr.'], { r: '#ff4a4a', w: '#ffd0d0' });
  // ---------- thêm hình ----------
  const CU = E.S([
    '.k......k......k.',
    '.k......k......k.',
    'kkkkkkkkkkkkkkkkk',
    'kwwwwwwwwwwwwwwwk',
    'kwqqqqqqqqqqqqqwk',
    'kwqgqgqgqqyyyyqwk',
    'kwqqqqqqqqyrryqwk',
    'kwqqqqqqqqyyyyqwk',
    'kwwwwwwwwwwwwwwwk',
    'kkkkkkkkkkkkkkkkk'], { k: '#2a2a2a', w: '#d8d0c0', q: '#b0a890', g: '#40c060', y: '#f0e070', r: '#c03030' });
  const TITLE = 'HẺM 7 AVENJER: NGÀY MẤT SÓNG'; // tên game: đổi ở đây và ở dòng META
  const HEROES = [
    { spr: BA, name: 'BÀ TƯ', say: 'ĐỨNG LẠI CHO BÀ!', col: '#c07af0', sp: 2.4, cd: 26 },
    { spr: CO, name: 'CÔ BA', say: 'XÔI NÓNG ĐÂY!', col: '#ff6a9a', sp: 2.6, cd: 13 },
    { spr: XEOM, name: 'CHÚ SÁU', say: 'BÍP BÍP! ĐI ĐÂU?', col: '#40c060', sp: 3.6, cd: 6 },
    { spr: ONG, name: 'ÔNG CHÍN', say: 'TUÝT! ĐỖ SAI CHỖ!', col: '#5a8ae0', sp: 2.5, cd: 40 }
  ];
  const WHO = { ba: { spr: BA, name: 'BÀ TƯ', col: '#c07af0' }, co: { spr: CO, name: 'CÔ BA', col: '#ff6a9a' }, sau: { spr: XEOM, name: 'CHÚ SÁU', col: '#40c060' },
    chin: { spr: ONG, name: 'ÔNG CHÍN', col: '#5a8ae0' }, vua: { spr: VUA, name: 'VUA MẤT SÓNG', col: '#ff4a4a' }, cu: { spr: CU, name: 'CỤC PHÁT CŨ', col: '#e0d8a0' },
    hd: { spr: null, name: 'HOÁ ĐƠN', col: '#ffffff' }, nar: { spr: null, name: '', col: '#c0b0d0' } };
  const TAUNT = ['MẬT KHẨU SAI!', 'ĐANG TẢI...', 'CÒN 1 VẠCH THÔI!', 'LAG ĐI!', 'HẾT DUNG LƯỢNG!'];
  const HOUSES = []; for (let i = 0, x = -4; x < 184; i++) { const w = 22 + (i * 7) % 14, h = 50 + (i * 37) % 46; HOUSES.push({ x, w, h, c: ['#1a2e24', '#22382a', '#16261e', '#2a4030'][i % 4], seed: i }); x += w; }
  const STARS = []; for (let i = 0; i < 40; i++) STARS.push({ x: (i * 53) % 180, y: (i * 89) % 150 + 16 });
  const GY = 280;

  // ---------- kịch bản: cảnh chuyện và màn chơi nối nhau ----------
  // mỗi dòng: [ai nói, câu, tuỳ chọn {sky, boss, cast, shake, crack, router, bill, sleep}]
  const FLOW = [
    { cut: 'mo', sky: 'calm', cast: ['ba', 'co', 'sau', 'chin'], lines: [
      ['nar', 'HẺM 7. 21 GIỜ. CẢ HẺM ĐANG LƯỚT MẠNG.'],
      ['sau', 'MẠNG CĂNG ĐÉT! TỐI NAY CHẠY XE ÔM CÔNG NGHỆ THÔI.'],
      ['co', 'CON ĐANG LIVESTREAM BÁN XÔI, 300 NGƯỜI XEM!'],
      ['nar', '...BỖNG NHIÊN, CẢ HẺM MẤT SÓNG.', { sky: 'red', dark: 0.8, shake: 1 }],
      ['vua', 'HỠI LOÀI NGƯỜI! TỪ NAY CẢ THẾ GIỚI CHỈ CÒN MỘT VẠCH!', { boss: 1 }],
      ['ba', 'AI TẮT WIFI CỦA BÀ? BÀ ĐANG XEM DỞ PHIM!'],
      ['ba', 'ĐỨNG LẠI ĐÓ CHO BÀ!']] },
    { stage: 1, name: 'MÀN 1: ĐÊM MẤT SÓNG', goal: 'HẠ 20 BỌ HÚT SÓNG', heroes: [0] },
    { cut: 'taphop', sky: 'red', cast: ['ba', 'co', 'sau'], boss: 1, lines: [
      ['co', 'BÀ TƯ ƠI! XÔI GẤC CỦA CON DÍNH ĐƯỢC CẢ BỌ ĐÓ!'],
      ['sau', 'LÊN XE! ĐI ĐÂU CŨNG ĐƯỢC, MIỄN LÀ CÓ WIFI!'],
      ['ba', 'TỪ NAY CHÚNG TA LÀ... BIỆT ĐỘI HẺM 7!'],
      ['nar', 'CHẠM NỬA TRÊN MÀN HÌNH (HOẶC SPACE) ĐỂ ĐỔI NGƯỜI.']] },
    { stage: 2, name: 'MÀN 2: CỘT ĂNG-TEN ĐEN', goal: 'PHÁ CỘT PHÁT SÓNG CỦA ĐỊCH', heroes: [0, 1, 2] },
    { cut: 'chin', sky: 'red', cast: ['ba', 'co', 'sau', 'chin'], boss: 1, lines: [
      ['chin', 'TUÝT! CÁI ĐĨA BAY KIA! ĐỖ SAI CHỖ RỒI!'],
      ['chin', 'TÔI GÁC HẺM NÀY 30 NĂM, CHƯA NGỦ MỘT ĐÊM NÀO.'],
      ['vua', 'ĐƯỢC LẮM. VẬY THÌ CẢ BỐN NGƯỜI... CÙNG MẤT SÓNG!'],
      ['ba', 'BIỆT ĐỘI HẺM 7... HỢP LỰC!']] },
    { stage: 3, name: 'MÀN 3: VUA MẤT SÓNG', goal: 'ĐÁNH BẠI VUA MẤT SÓNG', heroes: [0, 1, 2, 3] },
    { cut: 'twist', sky: 'red', cast: ['ba', 'co', 'sau', 'chin'], boss: 1, lines: [
      ['vua', 'CHIÊU CUỐI... XOÁ SỔ CẢ HẺM!', { shake: 1 }],
      ['chin', 'ĐỂ... TÔI... ĐỠ!', { flash: 1 }],
      ['nar', 'ÔNG CHÍN NGÃ XUỐNG. CẢ HẺM IM LẶNG.', { sleep: 1 }],
      ['co', 'ÔNG CHÍN ƠI!!!', { sleep: 1 }],
      ['chin', '...KHÒ... KHÒ... KHÒ...', { sleep: 1 }],
      ['sau', 'ỔNG... NGỦ GỤC. LẦN ĐẦU SAU 30 NĂM.', { sleep: 1 }],
      ['ba', 'BÀ CHO MÀY ĂN DÉP!', { sleep: 1, shake: 1 }],
      ['nar', 'BỐP! CÁI VỎ SẮT CỦA HẮN VỠ TOANG...', { crack: 1, sleep: 1 }],
      ['ba', 'KHOAN... CÁI NHÃN NÀY... LÀ CỤC PHÁT WIFI CŨ NHÀ BÀ!', { router: 1, sleep: 1 }],
      ['cu', 'BÀ ĐỔI MẠNG MỚI RỒI VỨT TÔI RA BÃI RÁC. KHÔNG AI NHỚ MẬT KHẨU CỦA TÔI NỮA...', { router: 1, sleep: 1 }],
      ['co', 'VẬY... AI LÀM MẤT WIFI CẢ THẾ GIỚI?', { router: 1, sleep: 1 }],
      ['cu', 'TÔI CHỈ HÚT ĐƯỢC WIFI MỘT CON HẺM THÔI MÀ.', { router: 1, sleep: 1 }],
      ['sau', 'VẬY THẾ GIỚI NÀO MẤT WIFI?', { router: 1, sleep: 1 }],
      ['ba', 'THÌ HẺM 7 LÀ CẢ THẾ GIỚI CỦA BÀ CHỨ GÌ.', { router: 1, sleep: 1 }],
      ['chin', '...Ơ. TỈNH RỒI. MÀ KHOAN... THÁNG NÀY CẢ HẺM CHƯA ĐÓNG TIỀN MẠNG.', { router: 1 }],
      ['nar', 'MỘT TỜ GIẤY BAY TỚI. NÓ ĐANG LỚN DẦN...', { router: 1, bill: 1, sky: 'bill' }],
      ['hd', 'TA LÀ HOÁ ĐƠN TIỀN MẠNG! NỢ 300 NGHÌN, CỘNG PHÍ TRỄ HẠN!', { router: 1, bill: 1, sky: 'bill', shake: 1 }],
      ['cu', 'MỌI NGƯỜI GÓP TIỀN ĐI! TÔI SẼ PHÁT LẠI WIFI CHO CẢ HẺM!', { router: 1, bill: 1, sky: 'bill' }]] },
    { stage: 4, name: 'MÀN 4: HOÁ ĐƠN TỬ THẦN', goal: 'GÓP ĐỦ 300 NGHÌN TIỀN MẠNG', heroes: [0, 1, 2, 3] },
    { cut: 'ket', sky: 'dawn', cast: ['ba', 'co', 'sau', 'chin'], lines: [
      ['nar', 'TING! CÓ WIFI LẠI RỒI!', { router: 1, wifi: 1 }],
      ['ba', 'TỪ NAY CỤC PHÁT CŨ Ở LẠI CHÒI BẢO VỆ, PHÁT WIFI CHO KHÁCH GỬI XE.', { router: 1, wifi: 1 }],
      ['chin', 'MẬT KHẨU: HEM7XINCHAO. AI HỎI THÌ PHẢI GỬI XE TRƯỚC.', { router: 1, wifi: 1 }],
      ['cu', 'CẢM ƠN... VÌ ĐÃ NHỚ TỚI TÔI.', { router: 1, wifi: 1 }],
      ['nar', 'BIỆT ĐỘI HẺM 7 SẼ TRỞ LẠI.', { router: 1, wifi: 1 }]] },
    { cut: 'sau', sky: 'black', cast: [], lines: [
      ['nar', 'MỘT LÚC SAU...'],
      ['sau', 'ĐIỆN THOẠI ANH... CÒN 1% PIN.', { cast: ['sau'] }],
      ['nar', 'Ở ĐÂU ĐÓ, MỘT GIỌNG CƯỜI VANG LÊN: "TA LÀ... VUA HẾT PIN!"', { shake: 1 }],
      ['nar', 'HẾT. CẢM ƠN BẠN ĐÃ CHƠI ' + TITLE + '!']] }
  ];
  let CHECKPOINT = 0; // chơi lại từ màn đã tới

  function wifiIcon(x, y, n, c, off) { for (let i = 0; i < 4; i++) { const h = 2 + i * 2; E.rect(x + i * 4, y + 8 - h, 3, h, i < n ? c : off); } }
  function wrap(str, maxw) {
    const words = str.split(' '), lines = []; let cur = '';
    for (const w of words) { const t = cur ? cur + ' ' + w : w; if (E.textW(t) > maxw && cur) { lines.push(cur); cur = w; } else cur = t; }
    if (cur) lines.push(cur); return lines;
  }

  const G = {
    id: 'hem7', title: 'Hẻm 7 Avenjer: Ngày Mất Sóng', sub: 'Vua Mất Sóng hút sạch wifi. Bốn người trong hẻm đứng lên. Nhưng thủ phạm thật là ai?',
    help: '← → hoặc kéo nửa dưới để chạy<br>Space hoặc chạm nửa trên để đổi anh hùng, bỏ qua lời thoại<br>Mất hết vạch wifi là tận thế', unit: 'điểm',
    overText: 'TẬN THẾ: MẤT WIFI!', winText: 'CÓ WIFI LẠI RỒI!',
    song: { seed: 707, bpm: 150, key: 50, mode: 'minor', prog: [0, 5, 3, 4], bars: 8, busy: 0.3, kick2: true },
    sfx: {
      bop: { w: 'noise', f: [1800, 300], d: 0.12, v: 0.4 }, dep: { w: 'sq', f: [300, 900], d: 0.12, v: 0.12, duty: 0.25 },
      xoi: { w: 'tri', f: [700, 400], d: 0.06, v: 0.2 }, bip: { w: 'sq', f: [880], d: 0.05, v: 0.07, duty: 0.5 },
      tuyt: { w: 'sq', f: [2200, 2600], d: 0.3, v: 0.12, duty: 0.5, arp: [0, 1, 0, 1], ar: 30 }, swap: { w: 'sq', f: [520], d: 0.18, v: 0.16, arp: [0, 7, 12], ar: 20 },
      boom: { w: 'noise', f: [3000, 200], d: 0.25, v: 0.3 }, hurt: { w: 'sq', f: [700, 90], d: 0.45, v: 0.3, duty: 0.5 },
      shot404: { w: 'sq', f: [400, 250], d: 0.08, v: 0.06 }, alarm: { w: 'sq', f: [440, 880], d: 0.6, v: 0.2, duty: 0.5, arp: [0, 0, 12, 12], ar: 8 },
      ult: { w: 'sq', f: [262], d: 0.9, v: 0.25, arp: [0, 4, 7, 12, 16, 19, 24], ar: 18 }, big: { w: 'noise', f: [2500, 50], d: 1.3, v: 0.5, curve: 0.6 },
      wifi: { w: 'sq', f: [660], d: 0.6, v: 0.22, arp: [0, 5, 7, 12, 17, 19, 24], ar: 14 }, talk: { w: 'sq', f: [600], d: 0.04, v: 0.05, duty: 0.25 },
      coin: { w: 'sq', f: [988, 1319], d: 0.12, v: 0.15, duty: 0.5 }, stage: { w: 'sq', f: [392], d: 0.7, v: 0.2, arp: [0, 4, 7, 12], ar: 10 },
      snore: { w: 'noise', f: [300, 120], d: 0.5, v: 0.15 }
    },
    init(E) {
      const start = (E.mode === 'play' && CHECKPOINT) ? CHECKPOINT : 0;
      this.s = { step: start, phase: null, x: 90, h: 0, score: 0, t: 0 };
      this.enter(start);
    },
    // ---------- chuyển bước ----------
    enter(i) {
      const s = this.s, F = FLOW[i]; s.step = i; s.t = 0;
      if (!F) { E.over(s.score, true); CHECKPOINT = 0; return; }
      if (F.cut) { s.phase = 'cut'; s.cut = F; s.li = 0; s.lt = 0; s.view = { sky: F.sky, boss: F.boss || 0, cast: F.cast, dark: F.sky === 'red' ? 0.8 : 0 }; this.applyLine(); return; }
      // màn chơi
      if (E.mode === 'play') CHECKPOINT = i;
      s.phase = 'intro'; s.st = F; s.unlocked = F.heroes; s.h = F.heroes[0]; s.x = 90;
      Object.assign(s, { swapT: 0, cd: 0, bars: 4, inv: 90, sh: [], eb: [], en: [], boss: null, tower: null, bill: null, coins: [], stamps: [], kills: 0, money: 0, meter: 0, ult: 0, taunt: null, done: 0, lastHit: '' });
      E.sfx('stage');
    },
    applyLine() {
      const s = this.s, L = s.cut.lines[s.li]; if (!L) return; const o = L[2] || {};
      if (o.sky) s.view.sky = o.sky; if (o.boss) s.view.boss = 1; if (o.cast) s.view.cast = o.cast; if (o.dark !== undefined) s.view.dark = o.dark;
      if (o.shake) E.shake(4, 25); if (o.flash) E.flash(5); if (o.crack) { E.sfx('big'); E.burst(90, 55, 60, ['#ffee55', '#fff', '#888'], 3, 50); }
      if (o.wifi) E.sfx('wifi'); if (L[0] === 'chin' && L[1].includes('KHÒ')) E.sfx('snore');
    },
    // ---------- cập nhật ----------
    update(E, inp) {
      const s = this.s; s.t++;
      if (E.dead) return;
      if (s.phase === 'cut') {
        const L = s.cut.lines[s.li], full = L[1].length; s.lt++;
        const shown = Math.min(full, Math.floor(s.lt * 1.3));
        if (shown < full && s.lt % 4 === 0 && L[1][shown] !== ' ') E.sfx('talk');
        const auto = E.mode !== 'play' && s.lt > full / 1.3 + 50;
        if ((inp.ap || auto || s.lt > 900) && s.lt > 6) {
          if (shown < full && !auto) s.lt = full; // bấm khi chữ đang chạy: hiện hết câu
          else { s.li++; s.lt = 0; if (s.li >= s.cut.lines.length) this.enter(s.step + 1); else this.applyLine(); }
        }
        return;
      }
      if (s.phase === 'intro') { if (s.t > 110 || (inp.ap && s.t > 20)) { s.phase = 'play'; s.t = 0; } return; }
      this.play(E, inp);
    },
    hero() { return HEROES[this.s.h]; },
    swap(to) {
      const s = this.s, U = s.unlocked; if (U.length < 2) return;
      s.h = to === undefined ? U[(U.indexOf(s.h) + 1) % U.length] : to; s.swapT = 50; s.cd = 4;
      E.sfx('swap'); E.burst(s.x, GY - 16, 16, [HEROES[s.h].col, '#fff', '#ffd23f'], 2, 20);
    },
    fire() {
      const s = this.s, x = s.x, y = GY - 34;
      if (s.h === 0) { s.sh.push({ k: 'dep', x, y, vx: 0, vy: -4.6, dmg: 7, r: 0 }); E.sfx('dep'); }
      if (s.h === 1) { for (const vx of [-0.9, 0, 0.9]) s.sh.push({ k: 'xoi', x, y, vx, vy: -4.2, dmg: 1.2 }); E.sfx('xoi'); }
      if (s.h === 2) { s.sh.push({ k: 'bip', x: x + (s.t % 12 < 6 ? -4 : 4), y: y + 8, vx: 0, vy: -6.5, dmg: 1 }); if (s.t % 18 < 6) E.sfx('bip'); }
      if (s.h === 3) { s.sh.push({ k: 'tuyt', x, y, vx: 0, vy: -3.2, dmg: 4, w: 10, hitset: [] }); E.sfx('tuyt'); }
    },
    stageWin() { const s = this.s; if (s.done) return; s.done = s.t; s.score += 500 + s.bars * 100; E.sfx('wifi'); E.pop('QUA MÀN! +' + (500 + s.bars * 100), 90, 150, '#ffd23f', 2); s.eb = []; s.stamps = []; },
    play(E, inp) {
      const s = this.s, R = E.R, H = this.hero(), st = s.st.stage;
      if (s.done) { for (const e of s.en) e.hp = 0; s.en = []; if (s.t - s.done > 120) this.enter(s.step + 1); E.updParts; return; }
      // ---- sinh quái theo màn ----
      if (st === 1 && s.t % 60 === 20) { const n = 3, x0 = R.range(30, 150); for (let i = 0; i < n; i++) s.en.push({ x: x0, y: -10 - i * 16, x0, ph: i * 0.7, amp: R.range(20, 45), hp: 3, slow: 0, sp: 0.8 + Math.min(0.5, s.t / 3000) }); }
      if (st === 2) {
        if (s.t % 80 === 20 && !s.tower) { const x0 = R.range(30, 150); for (let i = 0; i < 3; i++) s.en.push({ x: x0, y: -10 - i * 16, x0, ph: i * 0.7, amp: R.range(20, 45), hp: 3, slow: 0, sp: 1.0 }); }
        if (s.t === 360) { s.tower = { x: 90, y: -70, hp: 110, max: 110, t: 0, hit: 0 }; E.sfx('alarm'); E.pop('CỘT ĂNG-TEN ĐEN!', 90, 120, '#ff4a4a', 2); }
      }
      if (st === 3 && s.t === 30) { s.boss = { x: 60, y: -60, hp: 300, max: 300, t: 0, hit: 0 }; E.sfx('alarm'); E.pop('VUA MẤT SÓNG!', 90, 120, '#ff4a4a', 2); }
      if (st === 4) {
        if (!s.bill) s.bill = { x: 90, y: -40, t: 0 };
        if (s.t % 26 === 0) s.coins.push({ x: R.range(15, 165), y: -8, v: R.chance(0.12) ? 50 : 10 });
        if (s.t % 55 === 30 && s.bill.y > 10) s.stamps.push({ x: s.bill.x + R.range(-25, 25), y: s.bill.y + 30, vx: R.range(-0.6, 0.6), vy: 1.8 + Math.min(1, s.t / 1500) });
      }
      // ---- người chơi ----
      if (inp.pdown && inp.py >= 200) s.x += Math.max(-H.sp, Math.min(H.sp, (inp.px - s.x) * 0.3));
      else if (!inp.pdown) { if (inp.l) s.x -= H.sp; else if (inp.r) s.x += H.sp; }
      s.x = Math.max(12, Math.min(168, s.x));
      if (inp.ap && (!inp.pdown || inp.py < 200)) this.swap();
      if (inp.swapTo !== undefined && inp.swapTo !== s.h && s.unlocked.includes(inp.swapTo)) this.swap(inp.swapTo);
      if (--s.cd <= 0) { s.cd = H.cd; this.fire(); }
      if (s.swapT > 0) s.swapT--; if (s.inv > 0) s.inv--;
      // ---- đạn ta ----
      const B = s.boss, T = s.tower;
      for (const b of s.sh) {
        if (b.k === 'dep') { b.r++; b.y += b.vy; b.x += b.vx; if (b.back) b.vy += 0.25; }
        else if (b.k === 'tuyt') { b.y += b.vy; b.w = Math.min(34, b.w + 0.6); }
        else { b.x += b.vx; b.y += b.vy; }
        const near = (ex, ey, rw, rh) => Math.abs(b.x - ex) < rw + (b.w || 3) && Math.abs(b.y - ey) < rh;
        for (const e of s.en) {
          if (e.hp <= 0 || b.gone) continue;
          if (b.k === 'tuyt' ? (!b.hitset.includes(e) && near(e.x, e.y, 6, 8)) : (!b.back && near(e.x, e.y, 6, 7))) {
            e.hp -= b.dmg; e.fl = 3; s.meter += 2;
            if (b.k === 'xoi') { e.slow = 90; b.gone = true; } else if (b.k === 'tuyt') b.hitset.push(e);
            else if (b.k === 'dep') { b.back = true; b.vy = -1; E.sfx('bop'); E.pop('BỐP!', e.x, e.y - 8, '#ffee55'); } else b.gone = true;
            if (e.hp <= 0) { s.score += 10; s.kills++; E.sfx('boom'); E.burst(e.x, e.y, 12, ['#7a60c0', '#ffee55', '#fff'], 2); }
          }
        }
        if (b.k === 'tuyt') for (const q of s.eb) if (Math.abs(q.x - b.x) < b.w && Math.abs(q.y - b.y) < 8) q.gone = true;
        if (!b.gone && !b.back) for (const q of s.stamps) if (!q.gone && Math.abs(q.x - b.x) < 9 + (b.w || 0) && Math.abs(q.y - b.y) < 8) { q.gone = true; if (b.k !== 'tuyt') b.gone = true; s.score += 5; E.burst(q.x, q.y, 8, ['#ff4a4a', '#fff'], 1.5); E.sfx('boom'); }
        const tgt = B && B.y > 0 ? { o: B, x0: B.x, x1: B.x + 60, y0: B.y + 4, y1: B.y + 40 } : (T && T.y > -20 ? { o: T, x0: T.x - 16, x1: T.x + 16, y0: T.y, y1: T.y + 70 } : null);
        if (tgt && !b.gone && !b.back && b.x > tgt.x0 && b.x < tgt.x1 && b.y < tgt.y1 && b.y > tgt.y0) {
          const O = tgt.o; O.hp -= b.dmg; O.hit = 3; s.score += Math.round(b.dmg * 2); s.meter += b.dmg;
          if (b.k === 'dep') { b.back = true; b.vy = -1; E.sfx('bop'); E.shake(2, 6); E.pop('BỐP!', b.x, b.y - 10, '#ffee55', 2); s.lastHit = 'dep'; }
          else { b.gone = true; if (s.t % 4 === 0) E.burst(b.x, b.y, 2, ['#fff', H.col], 1, 8); }
          if (O.hp <= 0) {
            if (O === T) { s.tower = null; E.sfx('big'); E.shake(5, 40); E.burst(T.x, T.y + 30, 80, ['#ffee55', '#ff4a4a', '#fff'], 3.5, 50); this.stageWin(); }
            if (O === B) { E.sfx('big'); E.shake(6, 50); E.flash(6); s.done = s.t; s.score += 1000; s.eb = []; s.en = []; } // màn 3 kết bằng cảnh chuyện (cú lật)
          }
        }
      }
      s.sh = s.sh.filter(b => !b.gone && b.y > -20 && b.y < GY && b.x > -20 && b.x < 200);
      // ---- quái bay ----
      for (const e of s.en) {
        const sp = (e.slow > 0 ? 0.45 : 1) * (e.sp || 0.9); if (e.slow > 0) e.slow--;
        e.y += sp; e.ph += 0.05 * (e.slow > 0 ? 0.45 : 1); e.x = e.x0 + Math.sin(e.ph) * e.amp;
        if (e.y > GY - 6 && e.hp > 0) { e.hp = 0; E.pop('LAG!', e.x, GY - 20, '#ff6a6a'); s.leak = (s.leak || 0) + 1; }
      }
      if (st === 1 && s.kills >= 20) this.stageWin();
      // ---- cột ăng-ten (màn 2) ----
      if (T) {
        T.t++; T.y += (40 - T.y) * 0.03; T.x = 90 + Math.sin(T.t / 90) * 45; if (T.hit > 0) T.hit--;
        if (T.y > 20) {
          if (T.t % 80 === 0) { for (const vx of [-0.8, 0, 0.8]) s.eb.push({ x: T.x, y: T.y + 60, vx, vy: 1.8 }); E.sfx('shot404'); }
          if (T.t % 160 === 80) for (let i = 0; i < 2; i++) s.en.push({ x: T.x, y: T.y + 40, x0: T.x + (i ? 25 : -25), ph: i, amp: 15, hp: 3, slow: 0, sp: 1.1 });
        }
      }
      // ---- trùm (màn 3) ----
      if (B && !s.done) {
        B.t++; B.y += (34 - B.y) * 0.03; B.x = 60 + Math.sin(B.t / 80) * 48; if (B.hit > 0) B.hit--;
        const cx = B.x + 30, cy = B.y + 32, rage = B.hp < B.max * 0.5;
        if (B.y > 20) {
          if (B.t % (rage ? 55 : 75) === 0) { for (let i = -2; i <= 2; i++) s.eb.push({ x: cx, y: cy, vx: i * 0.6, vy: 1.9 }); E.sfx('shot404'); }
          if (B.t % 100 === 50) { const a = Math.atan2(GY - 16 - cy, s.x - cx); for (const da of [-0.1, 0.1]) s.eb.push({ x: cx, y: cy, vx: Math.cos(a + da) * 2.4, vy: Math.sin(a + da) * 2.4 }); }
          if (B.t % 240 === 120) for (let i = 0; i < 3; i++) s.en.push({ x: cx, y: cy, x0: cx + (i - 1) * 30, ph: i, amp: 18, hp: 3, slow: 0, sp: 1.3 });
          if (rage && B.t % 170 === 30) { for (let i = 0; i < 9; i++) { const a = 0.35 + i / 8 * 2.44; s.eb.push({ x: cx, y: cy, vx: Math.cos(a) * 1.4, vy: Math.sin(a) * 1.4 }); } E.sfx('shot404'); }
          if (B.t % 200 === 10) s.taunt = { s: R.pick(TAUNT), l: 80 };
          if (rage && !B.raged) { B.raged = true; E.pop('NỔI ĐIÊN!', 90, 110, '#ff4a4a', 2); E.sfx('alarm'); s.taunt = { s: 'TẮT WIFI CẢ HẺM!', l: 90 }; }
        }
      }
      if (s.taunt && --s.taunt.l <= 0) s.taunt = null;
      s.meter = Math.min(s.meter, 220);
      if (st === 3 && s.meter >= 220 && !s.ult && B && B.y > 20 && !s.done) { s.ult = 1; s.meter = 0; E.sfx('ult'); E.pop('HẺM 7 HỢP LỰC!', 90, 150, '#ffd23f', 2); }
      if (s.ult) { s.ult++; if (s.ult === 50) { E.sfx('big'); E.flash(5); E.shake(6, 40); s.eb = []; for (const e of s.en) e.hp = 0; if (B) { B.hp -= 50; B.hit = 20; s.score += 100; if (B.hp <= 0 && !s.done) { s.done = s.t; s.score += 1000; } } } if (s.ult > 100) s.ult = 0; }
      // ---- hoá đơn (màn 4) ----
      const Bi = s.bill;
      if (Bi) {
        Bi.t++; Bi.y += (30 - Bi.y) * 0.03; Bi.x = 90 + Math.sin(Bi.t / 70) * 50;
        for (const c of s.coins) { c.y += 1.6; if (!c.got && Math.abs(c.x - s.x) < 13 && c.y > GY - 40 && c.y < GY) { c.got = true; s.money += c.v; s.score += c.v; E.sfx('coin'); E.pop('+' + c.v + 'K', c.x, c.y - 10, '#7aff9a'); } }
        s.coins = s.coins.filter(c => !c.got && c.y < GY + 6);
        for (const q of s.stamps) { q.x += q.vx; q.y += q.vy; }
        if (s.money >= 300) { s.money = 300; this.stageWin(); }
      }
      // ---- trúng đòn ----
      for (const q of s.eb) { q.x += q.vx; q.y += q.vy; }
      if (s.inv === 0) {
        let hit = false; const hy = GY - 16;
        for (const q of s.eb) if (!q.gone && Math.abs(q.x - s.x) < 8 && Math.abs(q.y - hy) < 12) { hit = true; q.gone = true; }
        for (const q of s.stamps) if (!q.gone && Math.abs(q.x - s.x) < 11 && Math.abs(q.y - hy) < 12) { hit = true; q.gone = true; }
        for (const e of s.en) if (e.hp > 0 && Math.abs(e.x - s.x) < 11 && Math.abs(e.y - hy) < 14) { hit = true; e.hp = 0; }
        if (s.leak >= 3) { hit = true; s.leak = 0; } // cứ 3 con bọ lọt xuống đường là mất một vạch
        if (hit) {
          s.bars--; s.inv = 110; E.sfx('hurt'); E.shake(5, 20); E.flash(3); E.burst(s.x, hy, 24, ['#40e0ff', '#fff', H.col], 3);
          E.pop(s.bars > 0 ? 'MẤT 1 VẠCH!' : 'MẤT SÓNG!', s.x, hy - 30, '#ff6a6a');
          if (s.bars <= 0) { E.sfx('big'); E.over(s.score); }
        }
      }
      s.eb = s.eb.filter(q => !q.gone && q.y < GY + 4 && q.y > -20 && q.x > -10 && q.x < 190);
      s.stamps = s.stamps.filter(q => !q.gone && q.y < GY + 4);
      s.en = s.en.filter(e => e.hp > 0 && e.y < 340);
    },
    // ---------- vẽ ----------
    scene(sky, dark, f) {
      const SK = { calm: ['#03061a', '#0a1840', '#1a2a5a', '#2a3a6a'], red: ['#020a06', '#062a16', '#0e5a2a', '#3a9a4a'], bill: ['#06100a', '#18301e', '#3a5a40', '#7a9a7a'], dawn: ['#1a2a6a', '#5a5aa0', '#e08a8a', '#ffd08a'], black: ['#000', '#000', '#000', '#000'] }[sky || 'red'];
      E.grad(0, GY, SK);
      if (sky !== 'dawn' && sky !== 'black') for (const st of STARS) if ((st.x + st.y + (f >> 4)) % 7) E.px(st.x, st.y, sky === 'calm' ? '#e0e0ff' : '#a0ffb0');
      if (sky === 'black') { E.rect(0, GY, 180, 40, '#000'); return; }
      for (const h of HOUSES) {
        E.rect(h.x, GY - h.h, h.w, h.h, h.c); E.rect(h.x, GY - h.h, h.w, 3, '#0a140e');
        for (let wy = GY - h.h + 8; wy < GY - 12; wy += 12) for (let wx = h.x + 4; wx < h.x + h.w - 5; wx += 8) {
          const lit = ((wx * 7 + wy * 3 + h.seed) % 5) > 1 && !(dark && ((wx * 13 + wy * 7 + h.seed * 31) % 97) / 97 < dark);
          E.rect(wx, wy, 4, 5, lit ? '#d8f07a' : '#0a140e');
        }
      }
      for (const px of [30, 120]) { E.rect(px, GY - 110, 3, 110, '#2a1a20'); E.rect(px - 6, GY - 108, 15, 2, '#2a1a20'); }
      for (let k = 0; k < 4; k++) for (let x = 0; x < 180; x++) E.px(x, GY - 106 + k * 3 + Math.round(Math.sin((x + k * 20) / 30) * 5 + (x - 75) * (x - 75) / 900), '#140a18');
      E.rect(0, GY, 180, 40, '#26302a'); E.rect(0, GY, 180, 2, '#465a4a');
      for (let x = 0; x < 180; x += 20) E.rect(x + 4, GY + 9, 10, 2, '#d0c060');
    },
    drawBill(x, y, owed, f) {
      E.rect(x - 34, y, 68, 44, '#f4f0e0'); E.rectb(x - 34, y, 68, 44, '#000'); E.rect(x - 34, y + 40, 68, 4, '#d8d0b8');
      E.textC('HOÁ ĐƠN', x, y + 4, '#a00020'); E.rect(x - 26, y + 12, 52, 1, '#999');
      E.rect(x - 22, y + 16, 8, 4, '#000'); E.rect(x + 14, y + 16, 8, 4, '#000'); E.rect(x - 22, y + 14, 10, 1, '#000'); E.rect(x + 12, y + 14, 10, 1, '#000');
      E.textC(owed !== undefined ? 'NỢ ' + owed + 'K' : 'NỢ 300K', x, y + 26, '#000'); E.textC('TRỄ HẠN!', x, y + 34, (f >> 3) & 1 ? '#ff2020' : '#a00020');
    },
    draw(E) {
      const s = this.s, f = E.frame;
      E.off(E.shx, E.shy);
      if (s.phase === 'cut') return this.drawCut(E);
      const st = s.st.stage;
      this.scene(st === 4 ? 'bill' : (st === 1 ? 'red' : 'red'), st === 1 ? 0.5 : 0.8, f);
      const B = s.boss, T = s.tower, Bi = s.bill;
      if (B) {
        E.sprS(VUA, B.x, B.y, 2);
        if ((f >> 3) & 1) for (const ax of [4, 14, 24]) E.rect(B.x + ax * 2 + 2, B.y + 2, 2, 2, '#ffee55');
        if (B.hit) { E.rect(B.x + 6, B.y + 18, 18, 8, '#fff'); E.rect(B.x + 38, B.y + 18, 18, 8, '#fff'); if (s.lastHit === 'dep') { E.text('X', B.x + 13, B.y + 19, '#000'); E.text('X', B.x + 45, B.y + 19, '#000'); } }
      }
      if (T) {
        for (let i = 0; i < 70; i += 2) { const w = 4 + i * 0.25; E.rect(T.x - w, T.y + i, 2, 2, '#1a1a1a'); E.rect(T.x + w - 2, T.y + i, 2, 2, '#1a1a1a'); if (i % 10 === 0) E.rect(T.x - w, T.y + i, w * 2, 1, '#2a2a2a'); }
        E.rect(T.x - 2, T.y - 8, 4, 10, '#1a1a1a'); E.circ(T.x, T.y - 10, 3, (f >> 3) & 1 ? '#ff2020' : '#600');
        for (const r of [8, 14]) if ((f >> 4) % 2) E.ring(T.x, T.y - 10, r + (f % 16) / 4, '#ff4a4a');
        if (T.hit) E.rect(T.x - 10, T.y + 20, 20, 30, '#ffffff');
      }
      if (Bi) this.drawBill(Bi.x, Bi.y, 300 - s.money, f);
      for (const c of s.coins) { E.rect(c.x - 6, c.y - 3, 12, 7, c.v === 50 ? '#ff7ac0' : '#5ad07a'); E.rectb(c.x - 6, c.y - 3, 12, 7, '#103010'); E.textC(String(c.v), c.x, c.y - 1, '#103010'); }
      for (const q of s.stamps) { E.rect(q.x - 9, q.y - 5, 18, 10, '#ff3030'); E.rectb(q.x - 9, q.y - 5, 18, 10, '#600'); E.textC('PHẠT', q.x, q.y - 2, '#fff'); }
      for (const e of s.en) { E.sprS(BO, e.x - 7, e.y - 7, 2); if (e.slow > 0) { E.rect(e.x - 4, e.y + 5, 3, 3, '#fff'); E.rect(e.x + 2, e.y + 6, 2, 2, '#fff'); } if (e.fl) { e.fl--; E.rect(e.x - 3, e.y - 3, 6, 6, '#fff'); } }
      for (const b of s.sh) {
        if (b.k === 'dep') { if ((b.r >> 2) & 1) E.sprS(DEP, b.x - 5, b.y - 6, 2); else { E.rect(b.x - 6, b.y - 4, 12, 8, '#ff4a4a'); E.rect(b.x - 2, b.y - 2, 4, 4, '#ffd0d0'); } }
        else if (b.k === 'xoi') { E.circ(b.x, b.y, 3, '#fff'); E.px(b.x + 1, b.y - 1, '#ff4a2a'); }
        else if (b.k === 'bip') E.text('BÍP', b.x - 5, b.y, '#ffee55', 1, '#402000');
        else for (let i = -b.w; i <= b.w; i++) { const y = b.y + (i * i) / (b.w * 2.2); E.px(b.x + i, y, '#bfe8ff'); E.px(b.x + i, y + 1, '#5a8ae0'); }
      }
      for (const q of s.eb) { E.rect(q.x - 7, q.y - 4, 15, 8, '#2a0010'); E.text('404', q.x - 5, q.y - 2, '#ff4a4a'); }
      const H = this.hero();
      if (!E.dead && !s.ult && (s.inv === 0 || (s.inv >> 2) & 1)) E.sprS(H.spr, s.x - H.spr.w, GY - H.spr.h * 2 + (s.done ? -Math.abs(Math.sin(f / 6)) * 6 : 0), 2);
      if (s.ult) { const k = s.ult; for (let i = 0; i < 4; i++) { const hx = 22 + i * 45; E.sprS(HEROES[i].spr, hx - HEROES[i].spr.w, GY - 36 - Math.max(0, Math.sin(Math.min(1, k / 30) * 3.14) * 30), 2); if (k > 30 && k < 60 && B) { E.line(hx, GY - 40, B.x + 30, B.y + 30, HEROES[i].col); E.line(hx + 1, GY - 40, B.x + 31, B.y + 30, '#fff'); } } }
      E.drawParts();
      E.off(0, 0);
      if (B && s.taunt && B.y > 0) { const w = E.textW(s.taunt.s) + 8, tx = Math.max(2, Math.min(178 - w, B.x + 30 - w / 2)), ty = B.y + 48; E.rect(tx, ty, w, 11, '#fff'); E.rectb(tx, ty, w, 11, '#000'); E.text(s.taunt.s, tx + 4, ty + 3, '#a00020'); }
      if (s.swapT > 0 && !E.dead) { E.textC(H.name, 90, 196 - (50 - s.swapT) * 0.2, H.col, 3, '#000'); E.textC(H.say, 90, 216, '#fff', 1, '#000'); }
      // khung trên
      E.rect(0, 0, 180, 15, '#000'); E.text(String(s.score), 5, 3, '#fff', 2);
      wifiIcon(150, 3, s.bars, s.bars <= 1 ? '#ff4a4a' : '#40e0ff', '#333'); E.text('WIFI', 128, 5, s.bars <= 1 && (f >> 3) & 1 ? '#ff4a4a' : '#8fa0b0');
      const bar = (o, name) => { E.rect(20, 17, 140, 5, '#300'); E.rect(21, 18, Math.max(0, 138 * o.hp / o.max), 3, '#ff4a4a'); E.text(name, 21, 25, '#ff6a6a'); };
      if (B && B.y > 0 && !s.done) bar(B, 'VUA MẤT SÓNG'); if (T && T.y > 0) bar(T, 'CỘT ĂNG-TEN ĐEN');
      if (st === 1) E.text('BỌ: ' + Math.min(20, s.kills) + '/20', 70, 5, '#ffee55');
      if (st === 4) { E.rect(20, 17, 140, 5, '#132'); E.rect(21, 18, 138 * s.money / 300, 3, '#5ad07a'); E.text('ĐÃ GÓP ' + s.money + '/300K', 21, 25, '#7aff9a'); }
      // dưới: các anh hùng đã mở + thanh hợp lực
      E.rect(0, 302, 180, 18, '#000');
      for (let i = 0; i < 4; i++) { const x = 6 + i * 26, on = s.unlocked.includes(i); E.rect(x, 305, 22, 12, i === s.h ? HEROES[i].col : (on ? '#2a2a3a' : '#111')); E.textC(on ? HEROES[i].name.split(' ')[1] : '?', x + 11, 309, i === s.h ? '#000' : (on ? '#8a8a9a' : '#444')); }
      if (st === 3) { E.rect(112, 307, 62, 7, '#333'); E.rect(113, 308, Math.min(60, 60 * s.meter / 220), 5, '#ffd23f'); E.text('HỢP LỰC', 120, 296, '#ffd23f'); }
      // thẻ tên màn
      if (s.phase === 'intro') {
        const a = s.t;
        E.rect(0, 120, 180, 60, '#000'); E.rect(0, 120, 180, 2, '#ffd23f'); E.rect(0, 178, 180, 2, '#ffd23f');
        E.textC(s.st.name, 90, 132, '#ffd23f', 1); E.textC(s.st.goal, 90, 150, '#ffffff', 1);
        if ((a >> 4) & 1) E.textC('CHẠM ĐỂ BẮT ĐẦU', 90, 166, '#8a8aa0');
      }
    },
    drawCut(E) {
      const s = this.s, f = E.frame, V = s.view, o = (s.cut.lines[s.li] || [])[2] || {};
      this.scene(V.sky, V.dark, f);
      if (V.sky === 'black') { E.rect(0, 0, 180, 320, '#000'); }
      // trùm trên trời / cục phát cũ / hoá đơn
      if (V.boss && !o.router && V.sky !== 'black') { const bx = 60 + Math.sin(f / 80) * 20; E.sprS(VUA, bx, 30, 2); if ((f >> 3) & 1) for (const ax of [4, 14, 24]) E.rect(bx + ax * 2 + 2, 32, 2, 2, '#ffee55'); }
      if (o.router) { const ry = (o.bill ? 74 : 48) + Math.sin(f / 20) * 2; E.sprS(CU, 90 - 17, ry, 2); if (o.wifi) for (const r of [10, 16, 22]) E.ring(90, ry - 4, r, '#40e0ff'); else E.text('NHÀ BÀ TƯ', 72, ry + 22, '#e0d8a0'); }
      if (o.bill) this.drawBill(90, 18 + Math.sin(f / 15) * 3, undefined, f);
      if (o.wifi && V.sky === 'dawn') { for (let i = 0; i < 6; i++) E.px((i * 37 + f) % 180, 40 + (i * 23) % 60, '#fff'); }
      // dàn nhân vật đứng trên đường
      const cast = V.cast || [];
      cast.forEach((w, i) => {
        const C = WHO[w]; if (!C || !C.spr) return; const n = cast.length, x = 90 + (i - (n - 1) / 2) * 42;
        const talking = (s.cut.lines[s.li] || [])[0] === w; const hop = talking ? Math.abs(Math.sin(f / 5)) * 3 : 0;
        if (w === 'chin' && o.sleep) { // ông Chín nằm ngủ
          for (let j = 0; j < C.spr.h; j++) for (let k = 0; k < C.spr.w; k++) { const v = C.spr.d[j * C.spr.w + k]; if (v) E.rect(x - 18 + j * 2, GY - 10 - k * 2 + 12, 2, 2, v); }
          E.text('Z', x + 10, GY - 28 - ((f >> 3) % 8), '#fff'); E.text('Z', x + 16, GY - 38 - ((f >> 4) % 8), '#ccc');
        } else E.sprS(C.spr, x - C.spr.w, GY - C.spr.h * 2 - hop, 2);
      });
      E.drawParts(); E.off(0, 0);
      // hộp thoại
      const L = s.cut.lines[s.li]; if (!L) return;
      const C = WHO[L[0]], shown = L[1].slice(0, Math.floor(s.lt * 1.3));
      const BY = 104; E.rect(4, BY, 172, 78, '#000'); E.rectb(4, BY, 172, 78, C.col); E.rectb(5, BY + 1, 170, 76, '#333');
      let tx = 10;
      if (C.spr) { const k = C.spr.w > 20 ? 1 : 2; E.rect(8, BY + 6, 30, 40, '#14101e'); E.sprS(C.spr, 23 - C.spr.w * k / 2, BY + 26 - C.spr.h * k / 2, k); tx = 42; }
      if (C.name) E.text(C.name, tx, BY + 6, C.col);
      const lines = wrap(shown, 172 - tx - 8); lines.slice(0, 7).forEach((ln, i) => E.text(ln, tx, (C.name ? BY + 16 : BY + 8) + i * 8, '#fff'));
      if (shown.length >= L[1].length && (f >> 4) & 1) E.text('>', 166, BY + 68, C.col);
    },
    bot(E) {
      const s = this.s, out = {};
      if (s.phase !== 'play') return out;
      const H = this.hero(), st = s.st.stage;
      if (s.t % 30 === 0 && s.unlocked.length > 1) {
        const near = s.eb.filter(q => q.y > GY - 120).length + s.stamps.filter(q => q.y > GY - 100).length; let want;
        if (near >= 4 && s.unlocked.includes(3)) want = 3;
        else if ((s.boss && s.boss.y > 20) || s.tower) want = (s.t % 600 < 300) ? 0 : 2;
        else if (st === 4) want = 2; else if (s.en.length >= 4) want = 1; else want = 2;
        if (want !== s.h && s.swapT === 0 && s.unlocked.includes(want)) out.swapTo = want;
      }
      let tx = 90;
      if (s.boss && s.boss.y > 10) tx = s.boss.x + 30 + Math.sin(s.boss.t / 80 + 0.4) * 10;
      else if (s.tower && s.tower.y > 0) tx = s.tower.x;
      else if (st === 4) { let best = null; for (const c of s.coins) if (c.y > 60 && (!best || c.y + c.v > best.y + best.v)) best = c; if (best) tx = best.x; }
      else { let low = null; for (const e of s.en) if (e.y > 0 && (!low || e.y > low.y)) low = e; if (low) tx = low.x; }
      const hy = GY - 16, sp = H.sp; let best = s.x, bv = -1e9;
      const danger = s.eb.concat(s.stamps);
      for (let x = 12; x <= 168; x += 3) {
        const tReach = Math.abs(x - s.x) / sp; let v = -Math.abs(x - tx) * 0.5 - Math.abs(x - s.x) * 0.05;
        for (const q of danger) { if (q.vy <= 0) continue; for (let k = 0; k < 60; k += 2) { const bx = q.x + q.vx * k, by = q.y + q.vy * k; if (Math.abs(by - hy) < 13) { const px = k < tReach ? s.x + Math.sign(x - s.x) * sp * k : x; if (Math.abs(bx - px) < 15) v -= 900 / (1 + k * 0.12); } } }
        for (const e of s.en) { const t = (hy - e.y) / 0.9; if (t > -5 && t < 50 && Math.abs(e.x - x) < 18) v -= 300; }
        if (v > bv) { bv = v; best = x; }
      }
      out.l = best < s.x - 1.5; out.r = best > s.x + 1.5;
      return out;
    }
  };
  if (typeof module !== 'undefined') module.exports = G; else E.boot(G);
})();
