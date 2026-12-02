// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Chords, numerals and figures come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T, sh } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ch = (ns, d = 'w') => `[${ns.join(' ')}]${d}`;
const names = ns => ns.map(n => sh(n)).join(' ');
// a Roman numeral for reading: 'V65' → V⁶₅, 'viio7' → vii°⁷
export const rn = num => { const m = /^(.*?)(7|65|43|42|64|6)?$/.exec(num), base = m[1].replace(/o/g, '°'), f = T.figParts(m[2] ?? '');
  return base + (f.length === 2 ? `<sup>${f[0]}</sup><sub>${f[1]}</sub>` : f.length ? `<sup>${f[0]}</sup>` : ''); };
const QN = T.QUALITY_NAMES;
const fig = f => f.join('/');

// the examples the pages play
const G7 = M.STACK, CTRI = T.chord('C4', 'M');
const INV = M.positions(M.INV_TRIAD), INV_NUM = ['i', 'i6', 'i64'];             // E minor as i in E minor
const SEVPOS = M.sevPos;
const DIM43 = { bass: 'F3', q: 'ø7', inv: 2 };                                // spell: a half-diminished 4/3 chord over F
const DIM43_ROOT = T.transpose(DIM43.bass, '-d5'), DIM43_NOTES = T.chord(DIM43_ROOT, DIM43.q);   // F is the fifth: root a d5 below
const DIM43_NUM = T.analyze('C', [DIM43.bass, ...DIM43_NOTES.filter(n => T.name(n) !== T.name(DIM43.bass)).map(n => T.transpose(n, 'P8'))]);

export const PAGES = [
  {
    kicker: "Chương 3", title: "Hợp âm ba và hợp âm bảy", sub: "các loại hợp âm, chữ số La Mã, thể đảo và bè trầm đánh số",
    body: `
      <p class="lede">Hợp âm là ba hay nhiều cao độ được nghe cùng lúc. Trong âm nhạc mà khóa học này nghiên cứu, hợp âm được dựng bằng cách xếp chồng các quãng ba, và bốn ký hiệu gọi tên bất kỳ hợp âm nào: âm gốc, loại hợp âm, bậc của nó trong giọng, và nốt nào nằm ở bè trầm.</p>
      <p>Hình chơi bốn hợp âm trong giọng C trưởng. Mỗi hợp âm là một chồng nốt trên khuông nhạc (mỗi nốt nằm trên một dòng hoặc một khe kế tiếp nốt trước) và một nhóm phím trên bàn phím, với âm gốc màu đỏ.</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${ch(M.OPEN[0].notes, 'h')} ${ch(M.OPEN[1].notes, 'h')} | ${ch(M.OPEN[2].notes, 'h')} ${ch(M.OPEN[3].notes, 'h')} | ${ch(M.OPEN[0].notes)}`, under: [...M.OPEN_PROG, 'I'], play: true, bpm: 72, label: "I, vi, IV, V7 và I giọng C trưởng, dưới dạng các chồng nốt tròn và nốt trắng kèm chữ số La Mã" })}
      <p>Chương này gọi tên hợp âm theo ba cách. <b>Loại hợp âm</b> (trưởng, thứ, giảm, tăng; năm loại hợp âm bảy) mô tả các quãng trong chồng nốt. <b>Chữ số La Mã</b> cho biết bậc của âm gốc và, qua kiểu chữ và ký hiệu, cả loại hợp âm. <b>Chữ số Ả Rập</b>, từ lối viết tắt thời Baroque gọi là bè trầm đánh số, cho biết thành viên nào của hợp âm nằm ở bè trầm.</p>
      <p>Kỳ thi hỏi cả ba, bằng ký hiệu và bằng tai: khoảng một nửa số câu trắc nghiệm là câu nghe, còn các câu chép hòa âm và bè trầm đánh số được trả lời bằng chữ số La Mã và chữ số.</p>`,
    cam: { target: [ST.open + 0.2, 1.4, 0], az: -4, el: 18, dist: 56 }, lit: 'progression', look: {}, scene: 'open',
    fig: "Bốn hợp âm, xếp chồng quãng ba",
  },
  {
    kicker: '3.1', title: "Hợp âm là gì", sub: "quãng ba xếp chồng; âm gốc, quãng ba, quãng năm và quãng bảy",
    body: `
      <p class="lede"><b>Hợp âm</b> là ba hay nhiều cao độ vang lên cùng nhau. Thuật ngữ này cũng bao gồm các cao độ nghe lần lượt mà tai gộp thành một, thường gặp nhất là <b>hợp âm rải</b> (một hợp âm chơi từng nốt một).</p>
      <p>Âm nhạc phương Tây dùng hai loại cơ bản, cả hai đều dựng từ các <b>quãng ba xếp chồng</b>: các nốt nằm trên những dòng kề nhau, hoặc những khe kề nhau, của khuông nhạc.</p>
      <ul>
        <li><b>Hợp âm ba</b> có ba cao độ khác nhau: một quãng ba rồi một quãng ba nữa.</li>
        <li><b>Hợp âm bảy</b> có bốn: thêm một quãng ba nữa ở trên cùng.</li>
      </ul>
      <p>Khi xếp chồng như vậy, mỗi <b>thành viên của hợp âm</b> có một tên. Nốt dưới cùng, nơi hợp âm được dựng lên, là <b>âm gốc</b>; phía trên là <b>quãng ba</b>, <b>quãng năm</b> và, trong hợp âm bảy, <b>quãng bảy</b>, đặt tên theo quãng của chúng so với âm gốc. Trong hình, ${names(G7)} được dựng lên từ ${sh(G7[0])}: ${M.STACK_IVL.slice(1).map((iv, i) => `${M.ROLES[i + 1]} ${sh(G7[i + 1])} là một ${iv.long} phía trên nó`).join(', ')}.</p>
      ${score({ clef: 'treble', notes: `${CTRI.map(n => n + 'q').join(' ')} ${ch(CTRI, 'h')} | ${G7.map(n => n + 'q').join(' ')} ${ch(G7)}`, under: ['root', 'third', 'fifth', 'triad', 'root', 'third', 'fifth', 'seventh', "hợp âm bảy"], play: true, bpm: 88, label: "Một hợp âm ba C trưởng và một hợp âm bảy G, mỗi hợp âm được rải rồi vang lên cùng lúc" })}
      <p>Tên các thành viên đi theo các nốt dù hợp âm được dàn trải hay sắp xếp lại thế nào: ${sh(G7[0])} là âm gốc của hợp âm này ở mọi quãng tám và mọi bè. Một nốt được nhân đôi (cùng một tên nốt hai lần) không thêm thành viên nào.</p>`,
    cam: { target: [ST.stack + 0.6, 1.4, 0], az: -4, el: 18, dist: 46 }, lit: 'members', look: {}, scene: 'stack',
    fig: "Âm gốc, quãng ba, quãng năm, quãng bảy",
  },
  {
    kicker: '3.1', title: "Các loại hợp âm ba", sub: "trưởng, thứ, giảm, tăng",
    body: `
      <p class="lede">Hai quãng ba của một hợp âm ba có thể mỗi quãng là trưởng (bốn nửa cung) hoặc thứ (ba). Bốn cách kết hợp là bốn <b>loại</b> hợp âm ba, và mỗi loại có âm thanh riêng.</p>
      ${tbl(['quality', 'symbol', "quãng ba dưới", "quãng ba trên", 'fifth', "trên C"], M.TRIADS.map(t => [t.name, { M: 'M', m: 'm', d: "d hoặc °", A: "A hoặc +" }[t.q], t.thirds[0].name, t.thirds[1].name, t.fifth.name, names(t.notes)]))}
      <p>Hợp âm ba trưởng và thứ có chung quãng năm đúng và khác nhau ở quãng ba: hợp âm trưởng có quãng ba trưởng ở dưới, hợp âm thứ có quãng ba thứ ở dưới. Hợp âm ba giảm xếp chồng hai quãng ba thứ nên quãng năm của nó là quãng năm giảm; hợp âm ba tăng xếp chồng hai quãng ba trưởng nên quãng năm của nó là quãng năm tăng. Hình giữ âm gốc ở C và chỉ đổi các quãng ba, chúng lớn lên và nhỏ lại như những khối bên cạnh khuông nhạc.</p>
      ${score({ clef: 'treble', notes: M.TRIADS.map(t => ch(t.notes, 'h')).join(' '), under: M.TRIADS.map(t => t.name), play: true, bpm: 60, label: "Các hợp âm ba trưởng, thứ, giảm và tăng trên C" })}
      <p>Bằng tai: trưởng nghe sáng và vững; thứ tối hơn nhưng vẫn vững; giảm căng thẳng, do quãng năm nghịch tai; tăng chênh vênh, như thể có thể đi theo nhiều hướng.</p>
      <p>Lead sheet gọi tên hợp âm ba bằng chữ cái của âm gốc và chữ viết tắt cho loại hợp âm: ${M.TRIADS.map(t => `<b>${M.leadSym('C', t.q)}</b> (C ${t.name})`).join(', ')}. Hợp âm ba giảm cũng được viết C°, hợp âm ba tăng được viết Caug.</p>
      ${listen(M.TRIADS.map(t => ch(t.notes, 'h')).reverse().join(' '), { bpm: 60, text: "Cùng bốn hợp âm ấy, theo thứ tự ngược lại" })}`,
    cam: { target: [ST.quality - 1.0, 1.2, 0], az: -4, el: 16, dist: 50 }, lit: 'thirds', look: {}, scene: 'quality',
    fig: "Hai quãng ba, bốn loại",
  },
  {
    kicker: '3.2', title: "Hợp âm ba diatonic trong giọng trưởng", sub: "một hợp âm ba trên mỗi bậc của thang âm; chữ số La Mã",
    body: `
      <p class="lede">Hợp âm ba dựng trên mỗi bậc của thang âm một giọng, chỉ dùng các nốt của giọng đó, là hợp âm ba <b>diatonic</b>. Một giọng có bảy hợp âm như vậy, và một <b>chữ số La Mã</b> gọi tên mỗi hợp âm theo bậc của âm gốc.</p>
      <p>Kiểu chữ cho biết loại hợp âm: <b>chữ hoa</b> cho hợp âm ba trưởng, <b>chữ thường</b> cho hợp âm thứ; chữ thường kèm ° là giảm, chữ hoa kèm + là tăng. Trong mọi giọng trưởng, mô hình đều giống nhau:</p>
      ${tbl(['degree', ...M.MAJOR.map(c => deg(c.d))], [['triad', ...M.MAJOR.map(c => rn(c.num))], ['quality', ...M.MAJOR.map(c => c.q)], ["trong D trưởng", ...M.MAJOR.map(c => names(c.notes))]])}
      ${score({ clef: 'treble', key: M.MAJ_KEY, notes: M.MAJOR.map(c => ch(c.notes, 'h')).join(' '), under: M.MAJOR.map(c => c.num), play: true, bpm: 80, label: "Bảy hợp âm ba diatonic của D trưởng cùng chữ số La Mã" })}
      <p>Ba hợp âm trưởng (I, IV, V), ba hợp âm thứ (ii, iii, vi), một hợp âm giảm (vii°). Các loại này đến từ vị trí các nửa cung của thang âm, không phải từ giọng: C trưởng cho cùng mô hình chỉ trên các phím trắng.</p>
      <p>Hợp âm cũng được gọi theo bậc của âm gốc: hợp âm ba <b>chủ</b> (I), <b>thượng chủ</b> (ii), <b>trung âm</b> (iii), <b>hạ át</b> (IV), <b>át</b> (V), <b>hạ trung âm</b> (vi) và hợp âm ba <b>âm dẫn</b> (vii°).</p>`,
    cam: { target: [ST.major - 0.2, 1.6, 0], az: -3, el: 16, dist: 62 }, lit: 'majorTriads', look: {}, scene: 'major',
    fig: "Các hợp âm ba của D trưởng",
  },
  {
    kicker: '3.2', title: "Hợp âm ba diatonic trong giọng thứ", sub: "âm dẫn nâng lên làm V thành trưởng và vii° thành giảm",
    body: `
      <p class="lede">Giọng thứ dùng hơn một dạng thang âm. Các hợp âm trên ${deg(5)} và ${deg(7)} thường lấy <b>âm dẫn nâng lên</b> của thứ hòa thanh; phần còn lại đến từ thứ tự nhiên.</p>
      ${tbl(['degree', ...M.MINOR.map(c => deg(c.d))], [['triad', ...M.MINOR.map(c => rn(c.num))], ['quality', ...M.MINOR.map(c => c.q)], ["trong D thứ", ...M.MINOR.map(c => names(c.notes))]])}
      ${score({ clef: 'treble', key: M.MIN_KEY, notes: M.MINOR.map(c => ch(c.notes, 'h')).join(' '), under: M.MINOR.map(c => c.num), play: true, bpm: 80, label: "Bảy hợp âm ba diatonic của D thứ, với C thăng trong V và vii giảm" })}
      <p>Trong D thứ, âm dẫn là ${sh(M.LT_MINOR)}, viết như một dấu hóa bất thường vì nó không có trong hóa biểu. Nó làm bậc át thành <b>trưởng</b> (${names(T.roman(M.MIN_KEY, 'V').notes)}), nên nó kéo về chủ như V trong giọng trưởng, và làm hợp âm ba trên ${deg(7)} thành <b>giảm</b> (${names(T.roman(M.MIN_KEY, 'viio').notes)}), hợp âm ba âm dẫn.</p>
      <p>Không có nốt nâng lên, thứ tự nhiên cho một <b>v</b> thứ (${names(M.NATURAL_V.notes)}) và một <b>VII</b> trưởng trên âm hạ chủ ${sh(M.SUBTONIC)} (${names(M.NATURAL_VII.notes)}). Cả hai đều xuất hiện, nhưng ít hơn: v thứ không có âm dẫn, và VII thường dẫn tới III.</p>
      ${listen(`${ch(M.NATURAL_V.notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'i').notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'V').notes, 'h')} ${ch(T.roman(M.MIN_KEY, 'i').notes, 'h')}`, { bpm: 72, text: "v–i, rồi V–i" })}
      <p>Hợp âm trung âm vẫn là trưởng (III) vì nó thường dùng ${deg(7)} tự nhiên; với nốt nâng lên nó sẽ là hợp âm tăng (${names(M.III_AUG)}), điều này hiếm. Vậy trong giọng thứ: i, ii°, III, iv, V, VI, vii°.</p>`,
    cam: { target: [ST.minor - 0.2, 1.8, 0], az: -3, el: 16, dist: 62 }, lit: 'minorTriads', look: {}, scene: 'minor',
    fig: "Các hợp âm ba của D thứ",
  },
  {
    kicker: '3.3', title: "Thể đảo", sub: "thể gốc, thể đảo thứ nhất, thể đảo thứ hai",
    body: `
      <p class="lede">Các nốt của hợp âm có thể sắp xếp theo thứ tự và khoảng cách bất kỳ. Điều quan trọng là <b>bè trầm</b>, nốt thấp nhất: nó quyết định <b>thể</b> của hợp âm.</p>
      <ul>
        <li><b>Thể gốc</b>: âm gốc nằm ở bè trầm.</li>
        <li><b>Thể đảo thứ nhất</b>: quãng ba nằm ở bè trầm.</li>
        <li><b>Thể đảo thứ hai</b>: quãng năm nằm ở bè trầm.</li>
      </ul>
      <p>Hình đảo một hợp âm ba E thứ bằng cách nâng nốt thấp nhất của nó lên một quãng tám: ${INV.map((p, i) => `${p.slice().sort((a, b) => T.midi(a) - T.midi(b)).map(sh).join('–')} (${M.INV_NAMES[i]})`).join(', then ')}. Hợp âm vẫn là E thứ mọi lúc; chỉ có bè trầm thay đổi.</p>
      ${score({ clef: 'treble', notes: INV.map(p => ch(p, 'h')).join(' '), under: INV_NUM, play: true, bpm: 72, label: "Một hợp âm ba E thứ ở thể gốc, thể đảo thứ nhất và thể đảo thứ hai" })}
      <p>Chỉ bè trầm được tính. Các nốt trên có thể ở thứ tự hay quãng tám bất kỳ, và hợp âm vẫn giữ nguyên thể:</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B4', 'E5'], 'h')} ${ch(['E4', 'B4', 'G5'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: "G2h G3h" }] }], under: ['i6', 'i6'], play: true, bpm: 72, label: "E thứ với G ở bè trầm, dàn theo hai cách: đều là thể đảo thứ nhất" })}
      <p>Thể đảo nghe nhẹ hơn thể gốc, và thể đảo thứ hai kém vững nhất. Để tìm thể, hãy viết hợp âm theo các quãng ba để tìm âm gốc, rồi hỏi thành viên nào thấp nhất.</p>`,
    cam: { target: [ST.inversion + 0.4, 1.6, 0], az: -4, el: 18, dist: 46 }, lit: 'inv', look: {}, scene: 'inversion',
    fig: "Một hợp âm ba, ba bè trầm",
  },
  {
    kicker: '3.3', title: "Bè trầm đánh số", sub: "Chữ số Ả Rập: các quãng phía trên bè trầm",
    body: `
      <p class="lede">Các nhà soạn nhạc Baroque chỉ viết một dòng bè trầm với các con số bên dưới, và người chơi phím đàn tự điền các hợp âm. Những con số ấy, các <b>chữ số</b>, là các quãng phía trên bè trầm, và chúng ta vẫn dùng chúng để ghi thể đảo.</p>
      <p>Mỗi chữ số đếm quãng từ bè trầm lên tới một thành viên của hợp âm, theo tên nốt. Quãng tám không quan trọng: quãng mười tính là 3, quãng mười hai tính là 5 (quãng tương đương ở quãng tám nào cũng được). Trong hình, ba nốt, ${names(M.FIG_UP)}, đứng yên trong khi bè trầm di chuyển, và các quãng của chúng phía trên bè trầm trở thành các chữ số:</p>
      ${tbl(['bass', ...M.FIG_UP.map(n => `tới ${sh(n)}`), 'figure', 'position'], M.FIGS.map((f, i) => [sh(f.bass), ...f.each.map(e => `${e.iv.name} → ${e.fig}`), fig(f.figs), M.INV_NAMES[i]]))}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.FIG_BASS.map(() => ch(M.FIG_UP, 'h')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.FIG_BASS.map(b => b + 'h').join(' ') }] }], under: M.FIGS.map(f => fig(f.figs)), play: true, bpm: 66, label: "D, G và B phía trên bè trầm G, rồi B, rồi D: chữ số 5/3, 6/3 và 6/4" })}
      <p>Các chữ số đầy đủ được rút gọn còn phần cốt yếu, viết sau chữ số La Mã:</p>
      ${tbl(['position', "chữ số đầy đủ", 'written', "G trưởng trong G"], [["thể gốc", '5/3', 'none', rn('I')], ["thể đảo thứ nhất", '6/3', '6', rn('I6')], ["thể đảo thứ hai", '6/4', '6/4', rn('I64')]])}
      <p>Vì vậy một chữ số La Mã mang đủ mọi thông tin: V<sup>6</sup> trong C là hợp âm ba G trưởng (V) với quãng ba của nó, B, ở bè trầm. Chữ số La Mã và các chữ số cùng gọi tên bậc của âm gốc, loại hợp âm và nốt bè trầm.</p>`,
    cam: { target: [ST.figures - 1.0, 0.8, 0], az: -3, el: 8, dist: 40 }, lit: 'figs', look: {}, scene: 'figures',
    fig: "Các quãng phía trên bè trầm",
  },
  {
    kicker: '3.3', title: "Thực hiện một bè trầm đánh số", sub: "dấu hóa trong các chữ số; ký hiệu lead sheet",
    body: `
      <p class="lede">Để <b>thực hiện</b> một bè trầm đánh số là dựng từng hợp âm mà nó ngụ ý: đọc các chữ số như quãng phía trên mỗi nốt bè trầm, ghi theo giọng, và đặt cho hợp âm một chữ số La Mã.</p>
      <p>Hai dấu làm thay đổi một nốt so với hóa biểu:</p>
      <ul>
        <li>Một chữ số có <b>gạch chéo</b> hoặc <b>dấu cộng</b> (6+) nâng nốt đó lên một nửa cung.</li>
        <li>Một <b>dấu hóa đứng một mình</b>, không có số, áp dụng cho <b>quãng ba</b> phía trên bè trầm: ♯ dưới A nghĩa là C♯.</li>
      </ul>
      <p>Hình thực hiện dòng bè trầm này trong D thứ (một dấu giáng), từng hợp âm một:</p>
      ${score({ clef: 'bass', key: M.REAL_KEY, notes: M.REAL.map(c => c.bass + 'h').join(' '), under: M.REAL.map(c => c.fig === '' ? '' : c.fig), play: true, bpm: 80, label: "Một bè trầm đánh số trong D thứ: D, E với 6 nâng lên, F với 6, G, A với dấu thăng, D" })}
      ${tbl(['bass', 'figure', 'means', 'chord', 'numeral'], M.REAL.map(c => [sh(c.bass), c.fig || "không có (5/3)", c.fig === '6+' ? "quãng 3 và quãng 6 nâng lên" : c.fig === '♯' ? "quãng 3 nâng lên và quãng 5" : c.fig === '6' ? "quãng 3 và quãng 6" : "quãng 3 và quãng 5", names(c.pcs.map(n => n + '4')), rn(c.num)]))}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.REAL.map(c => ch(c.up, 'h')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.REAL.map(c => c.bass + 'h').join(' ') }] }], key: M.REAL_KEY, under: M.REAL.map(c => c.num), over: M.REAL.map(c => c.sym), play: true, bpm: 80, label: "Phần thực hiện trong D thứ: i, vii giảm 6, i6, iv, V, i, với ký hiệu lead sheet phía trên" })}
      <p>Các nốt nâng lên là âm dẫn, ${sh(M.LT_MINOR)}: các chữ số cung cấp điều mà thứ hòa thanh cần và hóa biểu còn thiếu.</p>
      <p><b>Ký hiệu lead sheet</b>, in phía trên giai điệu trong nhạc pop và jazz, gọi tên hợp âm bằng chữ cái của âm gốc và loại hợp âm, không liên quan đến giọng: Dm là D thứ, A là A trưởng. Một gạch chéo thêm bè trầm khi nó không phải âm gốc: Dm/F là hợp âm ba D thứ trên F, cùng hợp âm với i<sup>6</sup> trong D thứ.</p>`,
    cam: { target: [ST.realize + 0.2, 0.8, 0], az: -2, el: 6, dist: 60 }, lit: 'realization', look: {}, scene: 'realize',
    fig: "Một bè trầm đánh số, được thực hiện",
  },
  {
    kicker: '3.4', title: "Các loại hợp âm bảy", sub: "hợp âm bảy trưởng, át, thứ, nửa giảm và giảm hoàn toàn",
    body: `
      <p class="lede">Hợp âm bảy là hợp âm ba thêm một quãng ba nữa ở trên, một quãng bảy phía trên âm gốc. Loại của nó phụ thuộc vào cả hai: loại hợp âm ba và độ lớn của quãng bảy.</p>
      ${tbl(['name', 'symbol', 'triad', 'seventh', "trên E"], M.SEVENTHS.map(c => [c.name, `${M.SEV_ABBR[c.q]}`, QN[c.triad], c.seventh.name, names(c.notes)]))}
      <p>Tên hai chữ cái đọc theo cùng cách: chữ đầu là hợp âm ba, chữ sau là quãng bảy. <b>Trưởng-trưởng</b> (MM7, hay M7): hợp âm ba trưởng và quãng bảy trưởng. <b>Trưởng-thứ</b> (Mm7): hợp âm ba trưởng và quãng bảy thứ, gọi là <b>hợp âm bảy át</b> khi nó được dựng trên ${deg(5)} và đóng vai trò át. <b>Thứ-thứ</b> (mm7, hay m7). <b>Nửa giảm</b> (ø7, giảm-thứ): hợp âm ba giảm với quãng bảy thứ. <b>Giảm hoàn toàn</b> (°7, giảm-giảm): hợp âm ba giảm với quãng bảy giảm, ba quãng ba thứ xếp chồng.</p>
      ${score({ clef: 'treble', notes: M.SEVENTHS.map(c => ch(c.notes, 'h')).join(' '), under: M.SEVENTHS.map(c => M.SEV_ABBR[c.q]), play: true, bpm: 60, label: "Năm loại hợp âm bảy trên E" })}
      <p>Bằng tai, hãy nghe quãng bảy trước: quãng bảy trưởng là một nghịch âm chói, sát, cách quãng tám một nửa cung; quãng bảy thứ mềm hơn. Rồi nghe hợp âm ba bên dưới. Hợp âm bảy giảm hoàn toàn, dựng từ các quãng ba thứ bằng nhau, là hợp âm căng thẳng và đối xứng nhất.</p>`,
    cam: { target: [ST.sevenths - 1.0, 1.0, 0], az: -4, el: 16, dist: 52 }, lit: 'thirds7', look: {}, scene: 'sevenths',
    fig: "Ba quãng ba, năm loại",
  },
  {
    kicker: '3.4', title: "Hợp âm bảy diatonic", sub: "hợp âm bảy át; quãng bảy như một nghịch âm",
    body: `
      <p class="lede">Một hợp âm bảy trên mỗi bậc của thang âm cho ra các hợp âm bảy diatonic của giọng. Chúng được gọi như hợp âm ba, thêm số 7 sau chữ số La Mã.</p>
      ${tbl(['', ...[1, 2, 3, 4, 5, 6, 7].map(deg)], [['major', ...M.SEV_MAJOR.map(c => rn(c.num))], ['quality', ...M.SEV_MAJOR.map(c => M.SEV_ABBR[c.q])], ['minor', ...M.SEV_MINOR.map(c => rn(c.num))], ['quality', ...M.SEV_MINOR.map(c => M.SEV_ABBR[c.q])]])}
      ${score({ clef: 'treble', notes: M.SEV_MAJOR.map(c => ch(c.notes, 'h')).join(' '), under: M.SEV_MAJOR.map(c => c.num), play: true, bpm: 72, label: "Các hợp âm bảy diatonic của C trưởng" })}
      <p>Trong cả giọng trưởng và thứ (với âm dẫn nâng lên), hợp âm trên ${deg(5)} là hợp âm bảy trưởng-thứ: <b>hợp âm bảy át</b>, V<sup>7</sup>. Hợp âm bảy âm dẫn là nửa giảm trong giọng trưởng (vii<sup>ø7</sup>) và giảm hoàn toàn trong giọng thứ (vii<sup>°7</sup>). Hợp âm bảy thượng chủ là thứ trong giọng trưởng (ii<sup>7</sup>) và nửa giảm trong giọng thứ (ii<sup>ø7</sup>).</p>
      <p>Quãng bảy phía trên âm gốc là một nghịch âm, nên quãng bảy của hợp âm là một <b>nghịch âm của hợp âm</b>: một thành viên có xu hướng tự nhiên <b>giải quyết</b>, thường đi xuống theo bậc. Trong V<sup>7</sup>–I giọng C (trong hình), quãng bảy ${sh(M.RES_SEVENTH)} đi xuống ${sh(T.transpose(M.RES_SEVENTH, '-m2'))} trong khi âm dẫn ${sh(M.RES_LT)} đi lên C.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(M.RES_FROM.up, 'h')} ${ch(M.RES_TO.up, 'h')}` }] }, { clef: 'bass', voices: [{ notes: `${M.RES_FROM.bass}h ${M.RES_TO.bass}h` }] }], under: ['V7', 'I'], play: true, bpm: 60, label: "V7 về I giọng C trưởng: F đi xuống E, B đi lên C" })}`,
    cam: { target: [ST.resolve - 1.0, 0.6, 0], az: -3, el: 8, dist: 38 }, lit: 'chordal7', look: {}, scene: 'resolve',
    fig: "Quãng bảy đi xuống",
  },
  {
    kicker: '3.5', title: "Thể đảo và chữ số của hợp âm bảy", sub: '7, 6/5, 4/3, 4/2',
    body: `
      <p class="lede">Có bốn thành viên, hợp âm bảy có thêm một thể so với hợp âm ba: <b>thể đảo thứ ba</b>, với quãng bảy ở bè trầm.</p>
      ${tbl(['bass', 'position', "chữ số đầy đủ", 'written', "G7 trong C"], SEVPOS.map((p, i) => [M.ROLES[i], M.INV_NAMES[i], ['7/5/3', '6/5/3', '6/4/3', '6/4/2'][i], T.figParts(T.SEVENTH_FIGS[i]).join('/'), rn(M.SEV_INV_NUMS[i])]))}
      <p>Các chữ số được viết giữ lại những quãng giúp xác định âm gốc và quãng bảy. Ở thể đảo thứ nhất, quãng bảy là <b>5</b> phía trên bè trầm và âm gốc là <b>6</b>; ở thể thứ hai, quãng bảy là <b>3</b> và âm gốc là <b>4</b>; ở thể thứ ba, âm gốc là <b>2</b> phía trên bè trầm (chính là quãng bảy) và quãng ba là <b>4</b>.</p>
      ${score({ clef: 'bass', notes: SEVPOS.map(p => ch(p, 'h')).join(' '), under: M.SEV_INV_NUMS, play: true, bpm: 66, label: "G7 ở thể gốc, thể đảo thứ nhất, thứ hai và thứ ba trên khuông nhạc bè trầm" })}
      <p>Hình xoay G7 qua bốn thể của nó, bè trầm màu đỏ. Hãy để ý quãng hai (F với G) xuất hiện ở mọi thể đảo: một quãng bảy, khi lộn ngược, là một quãng hai.</p>
      <p>Vì quãng bảy của nó phải đi xuống, V<sup>4</sup><sub>2</sub> (quãng bảy ở bè trầm) giải quyết về I<sup>6</sup>, bè trầm bước xuống quãng ba của hợp âm ba chủ:</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B3', 'D4', 'G4'], 'h')} ${ch(['C4', 'E4', 'G4'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: "F2h E2h" }] }], under: ['V42', 'I6'], play: true, bpm: 60, label: "V4/2 giải quyết về I6 giọng C: F ở bè trầm đi xuống E" })}`,
    cam: { target: [ST.seventhinv + 0.6, 1.4, 0], az: -4, el: 18, dist: 46 }, lit: 'sevInv', look: {}, scene: 'seventhinv',
    fig: "G7, bốn bè trầm",
  },
  {
    kicker: '3.5', title: "Gọi tên mọi hợp âm", sub: "âm gốc, loại hợp âm, bậc và bè trầm, trên giấy và bằng tai",
    body: `
      <p class="lede">Mọi nhãn trong chương này trả lời cùng những câu hỏi: âm gốc là gì, loại hợp âm là gì, âm gốc nằm trên bậc nào của giọng, và thành viên nào ở bè trầm?</p>
      <p>Từ các nốt đến nhãn:</p>
      <ol>
        <li>Sắp xếp lại các nốt thành các quãng ba xếp chồng (tên nốt cách nhau một dòng hoặc một khe). Đáy của chồng là <b>âm gốc</b>.</li>
        <li>Đo các quãng ba (và quãng bảy) để biết <b>loại hợp âm</b>.</li>
        <li>Tìm bậc của âm gốc trong giọng để có <b>chữ số La Mã</b>, viết hoa hay thường theo loại hợp âm.</li>
        <li>Xem thành viên nào thấp nhất để có <b>chữ số</b>.</li>
      </ol>
      <p>Từ nhãn đến các nốt, làm ngược lại. Một hợp âm bảy nửa giảm ở thể 4/3 trên ${sh(DIM43.bass)}: ở 4/3 bè trầm là quãng năm, nên âm gốc thấp hơn một quãng năm giảm, ${sh(DIM43_ROOT)}. Xếp chồng ${names(DIM43_NOTES)} và đặt ${sh(DIM43.bass)} ở đáy: trong C trưởng đây là ${rn(DIM43_NUM)}.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: `${ch(['B3', 'D4', 'A4'], 'h')} ${ch(['C4', 'E4', 'G4'], 'h')}` }] }, { clef: 'bass', voices: [{ notes: "F3h E3h" }] }], under: [DIM43_NUM, 'I6'], play: true, bpm: 60, label: "vii nửa giảm 4/3 trong C, trên F, tiến tới I6" })}
      <p>Bằng tai, bè trầm là dòng cần theo dõi: hát nốt thấp nhất của mỗi hợp âm và quyết định xem nó có phải âm gốc không. Rồi đến loại hợp âm: trưởng hay thứ, có hay không có quãng bảy. Trong một chuỗi hợp âm, ngữ cảnh thu hẹp các lựa chọn: trong giọng trưởng, hợp âm ba trưởng là I, IV hoặc V.</p>
      ${listen(`${ch(['C3', 'E4', 'G4', 'C5'], 'h')} ${ch(['F3', 'A4', 'C5', 'D5'], 'h')} ${ch(['G3', 'B3', 'D4', 'F4'], 'h')} ${ch(['C3', 'C4', 'E4', 'G4'], 'h')}`, { bpm: 60, text: "Nghe: I, ii⁶₅, V⁷, I trong C" })}`,
    cam: { target: [ST.seventhinv + 0.4, 0.2, 0.6], az: 8, el: 26, dist: 42 }, lit: 'keysSI', look: {}, scene: 'seventhinv',
    fig: "Âm gốc, loại hợp âm, bè trầm",
  },
];

export const PLATES = {
  progression: { text: "Bốn hợp âm C trưởng, mỗi hợp âm viết thành một chồng quãng ba. Thể gốc: âm gốc là nốt thấp nhất, nên tên của mỗi hợp âm nằm ở đáy chồng của nó.", facts: s => { const c = M.OPEN[M.openAt(s).k]; return [['chord', rn(c.num)], ['notes', names(c.notes)], ['quality', QN[c.quality]]]; } },
  keys0: { text: "Hợp âm đang vang, được nhấn: âm gốc màu đỏ. Các quãng ba xếp chồng mỗi lần bỏ qua một tên phím: C, E, G bỏ D và F.", facts: s => { const c = M.OPEN[M.openAt(s).k]; return [['keys', names(c.notes)]]; } },
  members: { text: "Các thành viên của hợp âm, xếp chồng quãng ba từ âm gốc. Mỗi thành viên được đặt tên theo quãng của nó phía trên âm gốc, ở quãng tám hay bè nào cũng vậy.", facts: () => M.STACK.map((n, i) => [M.ROLES[i], `${sh(n)}${i ? ` (${M.STACK_IVL[i].name})` : ''}`]) },
  keysStack: { text: "Trên bàn phím, một chồng quãng ba dùng cách một tên nốt: G, B, D, F bỏ A, C và E.", facts: () => [['letters', M.STACK.map(n => T.name(n)).join(' ')]] },
  triad: { text: "Một âm gốc, C; chỉ quãng ba và quãng năm di chuyển. Mỗi loại là một cặp quãng ba khác nhau.", facts: s => { const c = M.TRIADS[M.qualityAt(s).k]; return [['quality', c.name], ['notes', names(c.notes)], ["lead sheet", M.leadSym('C', c.q)]]; } },
  thirds: { text: "Hai quãng ba của hợp âm ba dưới dạng các khối, chiều cao là số nửa cung của mỗi quãng: quãng ba trưởng là 4, quãng ba thứ là 3. Cùng nhau chúng tạo thành quãng năm: 7 nửa cung cho quãng năm đúng, 6 cho giảm, 8 cho tăng.", facts: s => { const c = M.TRIADS[M.qualityAt(s).k]; return [["quãng ba dưới", `${c.thirds[0].name} (${c.thirds[0].semis})`], ["quãng ba trên", `${c.thirds[1].name} (${c.thirds[1].semis})`], ['fifth', `${c.fifth.name} (${c.fifth.semis})`]]; } },
  keysQ: { text: "Hợp âm ba trưởng và thứ khác nhau một phím: quãng ba, cách nhau một nửa cung.", facts: s => [['keys', names(M.TRIADS[M.qualityAt(s).k].notes)]] },
  majorTriads: { text: "Bảy hợp âm ba của D trưởng, trên các bậc 1 đến 7, mọi nốt đều thuộc giọng. Chữ số hoa là trưởng, chữ thường là thứ, ° là giảm.", facts: s => { const c = M.MAJOR[M.diatAt(s, 'major').k]; return [['chord', `${rn(c.num)} (${c.degree})`], ['notes', names(c.notes)], ['quality', QN[c.q]], ['pattern', M.MAJOR.map(x => rn(x.num)).join(' ')]]; } },
  keysMaj: { text: "Các hợp âm ba của D trưởng trên bàn phím: F♯ và C♯ đến từ hóa biểu.", facts: s => [['keys', names(M.MAJOR[M.diatAt(s, 'major').k].notes)]] },
  minorTriads: { text: "Bảy hợp âm ba của D thứ. V và vii° lấy âm dẫn nâng lên, C♯ (xanh lam), từ thứ hòa thanh; phần còn lại dùng thứ tự nhiên.", facts: s => { const c = M.MINOR[M.diatAt(s, 'minor').k]; return [['chord', `${rn(c.num)} (${c.degree})`], ['notes', names(c.notes)], ['quality', QN[c.q]], ['pattern', M.MINOR.map(x => rn(x.num)).join(' ')]]; } },
  keysMin: { text: "D thứ: B♭ từ hóa biểu, C♯ thêm vào như dấu hóa bất thường trong V và vii°.", facts: s => [['keys', names(M.MINOR[M.diatAt(s, 'minor').k].notes)]] },
  inv: { text: "Cùng một hợp âm ba E thứ ở ba thể. Thành viên ở bè trầm, màu đỏ, gọi tên thể.", facts: s => { const a = M.inversionAt(s, 'inversion', M.INV_TRIAD); return [['position', M.INV_NAMES[a.k]], ['bass', `${sh(a.bass)} (${M.ROLES[a.k]})`], ['figure', ['5/3', '6', '6/4'][a.k]]]; } },
  keysInv: { text: "Bè trầm, phím thấp nhất được nhấn, màu đỏ; phần còn lại của hợp âm màu xanh lam.", facts: s => [['keys', names(M.inversionAt(s, 'inversion', M.INV_TRIAD).now)]] },
  upper: { text: "Ba nốt của hợp âm ba G trưởng đứng nguyên chỗ trong khi bè trầm đổi bên dưới chúng.", facts: () => [['notes', names(M.FIG_UP)]] },
  fbass: { text: "Bè trầm lần lượt lấy từng thành viên của hợp âm ba G trưởng: âm gốc, quãng ba, quãng năm.", facts: s => { const k = M.figAt(s).k; return [['bass', sh(M.FIG_BASS[k])], ['member', M.ROLES[k]]]; } },
  figs: { text: "Mỗi nốt trên được đo lên từ bè trầm, theo tên nốt; bỏ quãng tám, nên quãng mười là 3 và quãng mười hai là 5. Chữ số liệt kê phần còn lại.", facts: s => { const f = M.FIGS[M.figAt(s).k]; return [...f.each.map(e => [`${sh(f.bass)} tới ${sh(e.n)}`, `${e.iv.long} → ${e.fig}`]), ['figure', fig(f.figs)]]; } },
  fbline: { text: "Dữ kiện: một dòng bè trầm trong D thứ với các chữ số bên dưới. Không có chữ số nghĩa là hợp âm 5/3; 6+ nâng quãng sáu; ♯ đứng một mình nâng quãng ba.", facts: () => M.REAL.map(c => [sh(c.bass), c.fig || '(5/3)']) },
  realization: { text: "Mỗi hợp âm được dựng từ bè trầm và chữ số của nó, trong ba bè trên. Các nốt nâng lên (xanh lam) là âm dẫn, C♯.", facts: s => { const c = M.REAL[M.realAt(s).k]; return [["bè trầm, chữ số", `${sh(c.bass)}, ${c.fig || '5/3'}`], ['chord', names(c.pcs.map(n => n + '4'))], ['numeral', rn(c.num)], ["lead sheet", c.sym]]; } },
  seventh: { text: "Một hợp âm bảy trên E: một hợp âm ba và một quãng bảy phía trên âm gốc. Năm loại, một âm gốc.", facts: s => { const c = M.SEVENTHS[M.seventhAt(s).k]; return [['quality', `${c.name} (${M.SEV_ABBR[c.q]})`], ['notes', names(c.notes)], ['triad', QN[c.triad]], ['seventh', c.seventh.long]]; } },
  thirds7: { text: "Ba quãng ba của hợp âm dưới dạng các khối: trưởng màu đỏ (4 nửa cung), thứ màu xanh lam (3). Thanh bên cạnh là quãng bảy, 11, 10 hoặc 9 nửa cung.", facts: s => { const c = M.SEVENTHS[M.seventhAt(s).k]; return [['thirds', c.thirds.map(t => t.name).join(' + ')], ['seventh', `${c.seventh.name} (${c.seventh.semis} nửa cung)`]]; } },
  keysS: { text: "Năm loại trên các phím: các nốt trên trượt xuống từng nửa cung một.", facts: s => [['keys', names(M.SEVENTHS[M.seventhAt(s).k].notes)]] },
  v7: { text: "V7 về I trong C trưởng. Quãng bảy (đỏ) đi xuống một bậc, âm dẫn (xanh lam) đi lên chủ âm, bè trầm nhảy từ G lên C.", facts: () => [['V7', names([M.RES_FROM.bass, ...M.RES_FROM.up])], ['I', names([M.RES_TO.bass, ...M.RES_TO.up])]] },
  chordal7: { text: "Quãng bảy của hợp âm là một nghịch âm thuộc về hợp âm. Nó được kỳ vọng giải quyết, hầu như luôn đi xuống theo bậc.", facts: () => [["quãng bảy của V7", sh(M.RES_SEVENTH)], ["giải quyết về", sh(T.transpose(M.RES_SEVENTH, '-m2'))], ["quãng phía trên G", T.interval(M.RES_FROM.bass, M.RES_SEVENTH).long]] },
  sevInv: { text: "G7 ở bốn thể của nó. Mỗi thể đảo nâng nốt thấp nhất lên một quãng tám; bè trầm (đỏ) gọi tên thể và chữ số.", facts: s => { const a = M.inversionAt(s, 'seventhinv', M.SEV_INV); return [['position', M.INV_NAMES[a.k]], ['bass', `${sh(a.bass)} (${M.ROLES[a.k]})`], ['numeral', rn(M.SEV_INV_NUMS[a.k])]]; } },
  keysSI: { text: "Phím bè trầm màu đỏ: G, B, D, rồi F, quãng bảy của hợp âm, cho V⁴₂.", facts: s => [['keys', names(M.inversionAt(s, 'seventhinv', M.SEV_INV).now)]] },
};
