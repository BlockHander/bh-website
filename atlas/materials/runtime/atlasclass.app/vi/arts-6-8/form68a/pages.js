// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Sections, chords and dates come from model.js; every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Chương 8", title: "Phong cách và hình thức âm nhạc", sub: "một bản nhạc được xây dựng như thế nào, và phong cách của nó đến từ đâu",
    body: `
      <p class="lede"><b>Hình thức</b> là kế hoạch của một bản nhạc: các đoạn của nó, và thứ tự chúng xuất hiện.</p>
      <p>Các nhạc sĩ gán nhãn cho các đoạn bằng chữ cái. Cùng một âm nhạc thì cùng một chữ cái; âm nhạc mới thì lấy chữ cái tiếp theo. “Twinkle, Twinkle” có ba đoạn:</p>
      ${tbl(['section', 'words'], M.TW_FORM.map(l => [l, M.TW_WORDS[l]]))}
      <p>Vì vậy hình thức của nó là <b>${M.TW_FORM.join(' ')}</b>. Việc A quay lại ở cuối làm nó có cảm giác trọn vẹn.</p>
      ${listen(M.tokens(M.TW_FORM), { bpm: 140, text: "A B A" })}
      <p>Nghe hình thức nghĩa là nghe <b>sự lặp lại</b> (có thứ gì quay lại) và <b>sự tương phản</b> (có thứ gì mới). Chương này đi từ các hình thức ngắn đến cả bài hát, rồi đến các phong cách âm nhạc xuyên suốt lịch sử.</p>`,
    cam: cam('open', 52, { dy: 2.4 }), lit: 'twinkleForm', look: {}, scene: 'open',
    fig: "“Twinkle” theo dạng A B A",
  },
  {
    kicker: '8.1', title: "Hình thức hai đoạn và ba đoạn", sub: "A B, và A B A",
    body: `
      <p class="lede">Hai hình thức đơn giản nhất có hai hoặc ba đoạn.</p>
      ${tbl(['form', 'letters', "điều gì xảy ra"], M.FORMS.map(([n, ls, d]) => [n, ls.join(' '), d]))}
      <p>Hình thức <b>hai đoạn</b> giống như một câu hỏi và một câu trả lời. Mỗi đoạn thường được lặp lại: A A B B.</p>
      <p>Hình thức <b>ba đoạn</b> giống như một chiếc bánh mì kẹp: đoạn B tương phản nằm giữa hai lát A. Nhiều bài ru con, điệu minuet và bản ballad nhạc pop có hình thức ba đoạn.</p>
      <p>Để phân biệt chúng, hãy nghe ở cuối: âm nhạc mở đầu có quay lại không?</p>`,
    cam: cam('binary', 40, { dy: 3.2 }), lit: 'f_ternary', look: {}, scene: 'binary',
    fig: "Hai đoạn và ba đoạn",
  },
  {
    kicker: '8.2', title: "Rondo, và chủ đề và các biến tấu", sub: "một chủ đề quay lại, một chủ đề thay đổi",
    body: `
      <p class="lede">Hai hình thức dài hơn được xây dựng quanh một chủ đề chính.</p>
      ${tbl(['form', 'letters', "điều gì xảy ra"], M.LONG.map(([n, ls, d]) => [n, ls.join(' '), d]))}
      <p>Trong một bản <b>rondo</b>, A là chủ đề giống điệp khúc mà bạn cứ liên tục trở về; B và C là những chuyến đi nhánh.</p>
      <p>Trong <b>chủ đề và các biến tấu</b>, chủ đề được nêu ra, rồi lặp lại với những thay đổi: tiết tấu mới, nốt tô điểm, một giọng thứ, một nhạc cụ mới. Bạn vẫn nhận ra giai điệu bên dưới. Mozart đã viết mười hai biến tấu trên giai điệu của “Twinkle, Twinkle” (K. 265, khoảng 1781–82).</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${M.TW.A.split(' | ').slice(0, 2).join(' | ')}`, play: true, bpm: 120, label: "Chủ đề, câu đầu tiên" })}
      ${score({ clef: 'treble', time: '4/4', notes: `${M.VARIATION.split(' | ').slice(0, 2).join(' | ')}`, play: true, bpm: 120, label: "Một biến tấu bằng các nốt móc đơn (viết riêng cho cuốn sách này)" })}`,
    cam: cam('rondo', 56, { dy: 3.2 }), lit: 'variations', look: {}, scene: 'rondo',
    fig: "Một bản rondo và một bộ biến tấu",
  },
  {
    kicker: '8.3', title: "Đoạn lời và điệp khúc", sub: "hình thức của hầu hết các bài hát phổ biến",
    body: `
      <p class="lede">Hầu hết các bài hát pop, rock, country và hip-hop dùng <b>hình thức đoạn lời–điệp khúc</b>.</p>
      ${tbl(['section', "nó là gì"], Object.entries(M.KINDS).map(([, d]) => d.split(': ')))}
      <p>Một thứ tự thường gặp: ${M.SONG.map(s => s[0]).join(', ')}. Điệp khúc xuất hiện ${M.choruses} lần, nên đó là phần ai cũng nhớ và hát theo.</p>
      <p>Các đoạn lời dùng chung âm nhạc nhưng kể câu chuyện bằng lời mới. Đoạn chuyển tạo sự tương phản, để điệp khúc cuối nghe tươi mới. Theo chữ cái, bài hát này là ${M.SONG.map(s => s[1] === 'V' ? 'A' : s[1] === 'C' ? 'B' : s[1] === 'B' ? 'C' : '').filter(Boolean).join(' ')}, không tính đoạn dạo đầu và đoạn kết.</p>`,
    cam: cam('song', 66, { dy: 2.6 }), lit: 'songForm', look: {}, scene: 'song',
    fig: "Một bài hát đoạn lời–điệp khúc",
  },
  {
    kicker: '8.4', title: "Nhạc blues 12 ô nhịp", sub: "một mẫu hợp âm đứng sau hàng nghìn bài hát",
    body: `
      <p class="lede"><b>Blues</b> phát triển từ các bài hát lao động và thánh ca của người Mỹ gốc Phi ở miền Nam nước Mỹ vào cuối những năm 1800 và đầu những năm 1900. Hình thức nổi tiếng nhất của nó là <b>blues 12 ô nhịp</b>: mười hai ô nhịp chỉ trên ba hợp âm.</p>
      ${tbl(['line', 'bars', 'chords'], [0, 1, 2].map(r => [`${r + 1}`, `${r * 4 + 1}–${r * 4 + 4}`, M.BLUES.slice(r * 4, r * 4 + 4).join(' ')]))}
      <p>Trong ${M.BLUES.length} ô nhịp, I chiếm ${M.bars('I')}, IV chiếm ${M.bars('IV')} và V chiếm ${M.bars('V')}. Lời hát thường cũng theo các dòng: một dòng được hát, lặp lại, rồi được đáp lại.</p>
      <p>Jazz, rock and roll và rhythm and blues đều phát triển từ nó; các bài rock and roll thời đầu dùng mẫu 12 ô nhịp hết lần này đến lần khác.</p>
      ${listen(M.bluesTokens(), { bpm: 160, text: "Nhạc blues 12 ô nhịp ở giọng C" })}`,
    cam: cam('blues', 54, { dy: 4.6 }), lit: 'blues', look: {}, scene: 'blues',
    fig: "Mười hai ô nhịp, ba hợp âm",
  },
  {
    kicker: '8.5', title: "Các phong cách qua thời gian", sub: "các thời kì và thể loại",
    body: `
      <p class="lede">Một <b>phong cách</b> hay <b>thể loại</b> là một họ âm nhạc có chung những đặc điểm: nhạc cụ, tiết tấu, hình thức và những người mà nó được tạo ra để phục vụ.</p>
      ${tbl(["thời kì của nhạc cổ điển phương Tây", 'about', 'composers'], M.ERAS.map(([n, a, b, w]) => [n, `${a}–${b === 2000 ? 'today' : b}`, w]))}
      ${tbl(["phong cách phổ biến", "hình thành", 'where'], M.GENRES.map(([n, y, p]) => [n, n === 'the blues' ? "cuối những năm 1800–đầu những năm 1900" : n === 'jazz' ? "đầu những năm 1900" : `${Math.floor(y / 10) * 10}s`, p]))}
      <p>Mỗi nền văn hóa cũng có truyền thống riêng: dàn nhạc cồng chiêng gamelan ở Indonesia, mariachi ở Mexico, những chiếc trống nói của Tây Phi. Khi gặp một loại âm nhạc lạ, hãy hỏi: ai tạo ra nó, cho dịp nào, và nó dùng những nhạc cụ, tiết tấu và hình thức nào?</p>`,
    cam: cam('eras', 76, { dy: 2.2 }), lit: 'genres', look: {}, scene: 'eras',
    fig: "Các thời kì và thể loại",
  },
];

export const PLATES = {
  twinkleForm: { text: "“Twinkle, Twinkle” theo từng đoạn.", facts: () => [['form', M.TW_FORM.join(' ')], ['sections', `${M.TW_FORM.length}`]] },
  ...Object.fromEntries(M.FORMS.map(([n, ls, d]) => [`f_${n}`, { text: `Hình thức ${n[0].toUpperCase() + n.slice(1)}: ${d}.`, facts: () => [['letters', ls.join(' ')]] }])),
  rondoForm: { text: "Hình thức rondo: chủ đề A quay lại giữa các đoạn mới.", facts: () => [['letters', M.RONDO.join(' ')], ["số lần nghe thấy A", `${M.RONDO.filter(l => l === 'A').length}`]] },
  variations: { text: "Chủ đề và các biến tấu: chủ đề, rồi các phiên bản đã thay đổi của nó.", facts: () => [['letters', M.VARS.join(' ')], ['variations', `${M.VARS.length - 1}`]] },
  songForm: { text: "Một bài hát đoạn lời–điệp khúc, các đoạn được vẽ dài bằng thời gian chúng kéo dài.", facts: s => { const [n, k] = M.SONG[M.songAt(s).k]; return [['now', n], ['is', M.KINDS[k].split(': ')[1]]]; } },
  blues: { text: "Nhạc blues 12 ô nhịp: ba dòng, mỗi dòng bốn ô nhịp.", facts: s => { const k = M.barAt(s).k; return [['bar', `${k + 1} of ${M.BLUES.length}`], ['chord', M.BLUES[k]]]; } },
  eras: { text: "Các thời kì của nhạc cổ điển phương Tây, với niên đại làm tròn.", facts: () => M.ERAS.map(([n, a, b]) => [n, `${a}–${b === 2000 ? 'today' : b}`]) },
  genres: { text: "Bốn phong cách phổ biến, vào khoảng thời điểm mỗi phong cách hình thành.", facts: () => M.GENRES.map(([n, , p]) => [n, p]) },
};
