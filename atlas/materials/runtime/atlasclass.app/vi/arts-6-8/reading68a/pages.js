// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Notes and counts come from model.js (and ../theory.js); every score is drawn by
// ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const q = ns => ns.map(n => n + 'q').join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const L = ns => ns.map(M.letter).join(' ');
const beatsW = b => `${b} beat${b === 1 ? '' : ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '')}`;

export const PAGES = [
  {
    kicker: "Chương 5", title: "Đọc nhạc", sub: "cao độ và tiết tấu trên giấy",
    body: `
      <p class="lede">Bản nhạc viết ra là một đồ thị: đi <b>lên</b> trên trang là cao độ cao hơn, và <b>từ trái sang phải</b> là thời gian.</p>
      <p>Hình này chơi gam C trưởng. Mỗi nốt nằm cao hơn nốt trước một bậc trên khuông nhạc, và phím của nó là phím trắng kế tiếp bên phải trên bàn phím.</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${q(M.C_SCALE.slice(0, 4))} | ${q(M.C_SCALE.slice(4))}`, under: M.C_SCALE.map(M.letter), play: true, bpm: 100, label: "Âm giai C trưởng, từ C4 đến C5, bằng các nốt đen" })}
      <p>Âm nhạc chỉ dùng bảy tên chữ cái, ${T.LETTERS.split('').join(' ')}, rồi bắt đầu lại. Nốt thứ tám của gam lại là C, cao hơn một <b>quãng tám</b>.</p>
      <p>Chương này nói về khuông nhạc và khóa nhạc, các nốt kéo dài bao lâu, nhịp, dấu thăng và dấu giáng, và những từ chỉ tốc độ và độ to nhỏ. Nhấn <b>Play</b> để nghe bất kì ví dụ nào, hoặc mở một phần của hình.</p>`,
    cam: cam('open', 52, { dx: 0.4, dy: 2.4, az: -6, el: 16 }), lit: 'cscale', look: {}, scene: 'open',
    fig: "Lên khuông nhạc, lên bàn phím",
  },
  {
    kicker: '5.1', title: "Khuông nhạc và khóa nhạc", sub: "dòng kẻ, khe, khóa Sol và khóa Fa",
    body: `
      <p class="lede"><b>Khuông nhạc</b> có năm dòng kẻ và bốn khe. Mỗi dòng hoặc khe là một chữ cái. Một <b>khóa nhạc</b> ở đầu khuông cho biết là chữ cái nào.</p>
      ${tbl(['clef', "các dòng kẻ (từ dưới lên)", "các khe (từ dưới lên)"], [['treble', `${L(M.LINES.treble)}: “${M.SAYINGS.treble[0]}”`, `${L(M.SPACES.treble)}: “${M.SAYINGS.treble[1]}”`], ['bass', `${L(M.LINES.bass)}: “${M.SAYINGS.bass[0]}”`, `${L(M.SPACES.bass)}: “${M.SAYINGS.bass[1]}”`]])}
      <p><b>Khóa Sol</b> dành cho các âm cao hơn: sáo, violin, giai điệu của ca sĩ, tay phải của người chơi piano. <b>Khóa Fa</b> dành cho các âm thấp hơn: kèn tuba, cello, tay trái của người chơi piano. Cùng nhau chúng tạo thành <b>khuông nhạc kép</b>.</p>
      <p><b>Nốt C giữa</b> nằm trên một dòng kẻ ngắn thêm vào, gọi là <b>dòng kẻ phụ</b>, ngay dưới khuông khóa Sol và ngay trên khuông khóa Fa.</p>`,
    cam: cam('staff', 42, { dy: 3.4, el: 6 }), lit: 'walker', look: {}, scene: 'staff',
    fig: "Dòng kẻ và khe của cả hai khóa",
  },
  {
    kicker: '5.2', title: "Giá trị nốt", sub: "mỗi nốt kéo dài bao lâu",
    body: `
      <p class="lede">Hình dạng của một nốt cho biết nó kéo dài bao lâu, đếm bằng <b>phách</b>. Khi một nốt đen được một phách:</p>
      ${tbl(['note', 'beats', "bao nhiêu nốt thì đủ một nốt tròn"], M.VALUES.map(v => [v.name, `${v.beats}`, `${M.count(v)}`]))}
      <p>Mỗi giá trị bằng một nửa giá trị trước nó. Một <b>dấu chấm dôi</b> sau một nốt thêm nửa giá trị của nó nữa: một nốt trắng có chấm dôi kéo dài ${M.dotted(2)} phách.</p>
      <p>Mỗi giá trị nốt có một <b>dấu lặng</b> tương ứng, một khoảng im lặng có cùng độ dài.</p>
      ${listen('C5w', { bpm: 90, text: "Một nốt tròn" })} ${listen('C5q C5q C5q C5q', { bpm: 90, text: "Bốn nốt đen" })} ${listen('C5e C5e C5e C5e C5e C5e C5e C5e', { bpm: 90, text: "Tám nốt móc đơn" })}`,
    cam: cam('values', 48, { dx: -1.5, dy: 3.6, el: 6 }), lit: 'v_q', look: {}, scene: 'values',
    fig: "Một nốt tròn, được chia ra",
  },
  {
    kicker: '5.3', title: "Nhịp và ký hiệu nhịp", sub: "các phách được gom thành ô nhịp",
    body: `
      <p class="lede">Các phách đi theo nhóm gọi là <b>ô nhịp</b>, được phân cách bằng các vạch nhịp. <b>Số chỉ nhịp</b> ở đầu cho biết chúng được gom nhóm như thế nào.</p>
      <ul class="rules"><li><b>Số ở trên:</b> mỗi ô nhịp có bao nhiêu phách.</li><li><b>Số ở dưới:</b> nốt nào được một phách (4 nghĩa là nốt đen).</li></ul>
      ${tbl(["ký hiệu nhịp", "số phách trong một ô nhịp", "cảm giác như"], [['2/4', '2', "một bước hành khúc: MẠNH nhẹ"], ['3/4', '3', "một điệu waltz: MẠNH nhẹ nhẹ"], ['4/4', '4', "hầu hết các bài pop: MẠNH nhẹ vừa nhẹ"]])}
      <p>Phách đầu tiên của mỗi ô nhịp, <b>phách mạnh</b>, là phách mạnh nhất. Trong hình, ${M.BEATS_RUN} phách tạo thành ${M.MEASURES.join(', ')} ô nhịp 2/4, 3/4 và 4/4.</p>
      ${score({ clef: 'treble', time: '3/4', notes: "C5q> G4q G4q | C5q> G4q G4q", play: true, bpm: 120, label: "Hai ô nhịp 3/4, phách mạnh được nhấn" })}`,
    cam: cam('meter', 46, { dx: -2.5, dy: 3.2, el: 6 }), lit: 'm_3', look: {}, scene: 'meter',
    fig: "Các ô nhịp 2, 3 và 4 phách",
  },
  {
    kicker: '5.4', title: "Dấu thăng, dấu giáng và hóa biểu", sub: "dời một nốt đi nửa cung",
    body: `
      <p class="lede">Một <b>nửa cung</b> là khoảng cách từ một phím đến ngay phím kế tiếp trên bàn phím, đen hay trắng.</p>
      <ul class="rules"><li><b>Dấu thăng (♯):</b> nâng một nốt lên nửa cung. F♯ là phím đen ngay bên phải F.</li><li><b>Dấu giáng (♭):</b> hạ một nốt xuống nửa cung. B♭ là phím đen ngay bên trái B.</li><li><b>Dấu bình (♮):</b> hủy một dấu thăng hoặc giáng.</li></ul>
      <p>Một dấu thăng hoặc giáng viết bên cạnh một nốt là <b>dấu hóa bất thường</b>; nó có hiệu lực đến hết ô nhịp.</p>
      <p>Một <b>hóa biểu</b> thì đặt các dấu thăng hoặc giáng ở đầu mỗi dòng nhạc, nên chúng áp dụng cho cả bản nhạc:</p>
      ${tbl(['key', "hóa biểu"], M.SIGS.map(k => [T.keyName(k), M.sigText(k)]))}`,
    cam: cam('acc', 50, { dy: 3, el: 8 }), lit: 'changed', look: {}, scene: 'acc',
    fig: "Dấu hóa bất thường và hóa biểu",
  },
  {
    kicker: '5.5', title: "Nhịp độ và sắc thái", sub: "nhanh đến mức nào và to đến mức nào",
    body: `
      <p class="lede"><b>Nhịp độ</b> (tempo) là tốc độ của phách. Các nhà soạn nhạc viết nó bằng từ tiếng Ý, hoặc bằng số phách mỗi phút.</p>
      ${tbl(['word', 'means', "ví dụ"], M.TEMPOS.map(([w, d, b]) => [w, d, `${b} phách mỗi phút`]))}
      <p><b>Sắc thái</b> (dynamics) là chơi to hay nhỏ:</p>
      ${tbl(['sign', "Tiếng Ý", 'means'], M.DYN)}
      <p><b>Crescendo</b> nghĩa là to dần lên; <b>decrescendo</b> (hay diminuendo) nghĩa là nhỏ dần đi.</p>
      ${listen('{p} C5q {mp} D5q {mf} E5q {f} F5q {f} G5q {mf} F5q {mp} E5q {p} D5q', { bpm: 90, text: "Một crescendo, rồi một decrescendo" })}`,
    cam: cam('expr', 50, { dy: 3, el: 6 }), lit: 'dynamics', look: {}, scene: 'expr',
    fig: "Nhịp độ và sắc thái",
  },
];

export const PLATES = {
  keyboard: { text: "Bảy phím trắng trong một quãng tám, đặt tên từ A đến G, với năm phím đen ở giữa.", facts: () => [["phím trắng trong một quãng tám", '7'], ["phím đen mỗi quãng tám", '5']] },
  staff0: { text: "Khuông nhạc khóa Sol.", facts: () => [['lines', '5'], ['spaces', '4']] },
  cscale: { text: "Gam C trưởng, từ C đến C.", facts: s => { const a = M.openAt(s); return [['notes', `${M.C_SCALE.length}`], ['now', a.k >= 0 ? T.show(M.C_SCALE[a.k]) : '—']]; } },
  treble: { text: "Khóa Sol, dành cho các nốt cao hơn.", facts: () => [['lines', L(M.LINES.treble)], ['spaces', L(M.SPACES.treble)]] },
  bass: { text: "Khóa Fa, dành cho các nốt thấp hơn.", facts: () => [['lines', L(M.LINES.bass)], ['spaces', L(M.SPACES.bass)]] },
  walker: { text: "Một nốt trên khuông nhạc: dòng kẻ hoặc khe của nó cho biết chữ cái của nó.", facts: s => { const [c, n, kind] = M.WALK[M.walkAt(s).k]; return [['clef', c], ["on a", kind], ['letter', M.letter(n)]]; } },
  ...Object.fromEntries(M.VALUES.map(v => [`v_${v.d}`, { text: `${v.name[0].toUpperCase() + v.name.slice(1)}: ${M.count(v)} nốt thì đủ một nốt tròn.`, facts: () => [["phách mỗi nốt", `${v.beats}`], ["cho một nốt tròn", `${M.count(v)}`]] }])),
  ...Object.fromEntries(M.METERS.map((m, i) => [`m_${m.beats}`, { text: `${m.ts}: ${m.beats} phách trong mỗi ô nhịp, phách đầu mạnh.`, facts: s => [['now', `phách ${M.beatAt(s).b % m.beats + 1} trên ${m.beats}`], ["ô nhịp trong hình", `${M.MEASURES[i]}`]] }])),
  staff4: { text: "Một khuông nhạc khóa Sol.", facts: () => [['clef', 'treble']] },
  kb4: { text: "Một quãng tám các phím, từ C đến C. Mỗi phím cách phím kế tiếp nửa cung.", facts: () => [["nửa cung trong một quãng tám", '12']] },
  changed: { text: "Nốt nhạc, đã được thay đổi bởi một dấu hóa bất thường.", facts: s => { const [n, d] = M.ACC[M.accAt(s).k]; return [['note', T.show(n)], ['why', d]]; } },
  ...Object.fromEntries(M.SIGS.map(k => [`sig_${k}`, { text: `Hóa biểu của ${T.keyName(k)}.`, facts: () => [['signature', M.sigText(k)]] }])),
  tempo: { text: "Ba phách ở ba nhịp độ.", facts: () => M.TEMPOS.map(([w, , b]) => [w, `${b} một phút`]) },
  dynamics: { text: "Tám nốt, to dần lên, rồi nhỏ dần đi.", facts: () => [['from', 'p'], ['to', 'f'], ["quay lại", 'p']] },
};
