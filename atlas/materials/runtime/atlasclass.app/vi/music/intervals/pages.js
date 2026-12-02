// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Notes, intervals, keys and rhythms come from model.js (and ../theory.js); every score is drawn by ../score.js
// and plays. Melodies are our own unless named.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const degs = ns => ns.map(deg).join(', ');
const q = (ns, d = 'q') => ns.map(n => n + d).join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const kn = k => T.keyName(k);
const ws = ns => M.steps(ns).map(x => x === 1 ? 'H' : x === 2 ? 'W' : 'W+H');
const nat = T.scale(M.MINOR_TONIC, 'natural'), harm = T.scale(M.MINOR_TONIC, 'harmonic'), mel = T.scale(M.MINOR_TONIC, 'melodic');
const dMaj = T.scale('D4', 'major');
const lowered = dMaj.map((n, i) => n !== nat[i] ? i + 1 : 0).filter(Boolean);       // 3, 6, 7
const IV = M.IVL_SHOW;
const ivRow = v => [`${sh(M.IVL_LOW)}–${sh(v.hi)}`, `<b>${v.iv}</b>`, M.longIv(v.iv), `${M.letters(M.IVL_LOW, v.hi)}`, `${M.halfSteps(M.IVL_LOW, v.hi)}`];
const cl = M.TRANSPOSERS[0];

export const PAGES = [
  {
    kicker: "Chương 2", title: "Nhạc lý cơ bản II", sub: "giọng thứ, quãng, giai điệu, âm sắc, kết cấu và thủ pháp tiết tấu",
    body: `
      <p class="lede">Chương 1 dựng các thang âm trưởng từ cung và nửa cung. Chương này thêm điệu thức thứ, đo chính xác khoảng cách giữa hai cao độ bất kỳ, rồi lắng nghe âm nhạc được tạo ra thế nào: giai điệu, nhạc cụ, các lớp âm, và những tiết tấu kéo ngược nhịp.</p>
      <p>Hình chơi một giai điệu ngắn giọng D thứ. Mỗi bước từ nốt này sang nốt kế là một <b>quãng</b>, được gọi tên theo kích thước và loại của nó: ${M.OPEN_IV.slice(0, 3).map(iv => `${iv} (${M.longIv(iv)})`).join(', ')} và cứ thế.</p>
      ${score({ clef: 'treble', key: M.MINOR_KEY, time: '4/4', notes: `${q(M.OPEN_MEL.slice(0, 4))} | ${q(M.OPEN_MEL.slice(4, 8))} | ${M.OPEN_MEL[8]}h ${M.OPEN_MEL[9]}h`, over: ['', ...M.OPEN_IV], play: true, bpm: 96, label: "Một giai điệu giọng D thứ với quãng giữa mỗi cặp nốt được viết phía trên" })}
      <p>Chương này bao gồm thang âm và giọng thứ, cách các giọng liên hệ nhau, các thang âm khác, quãng và thể đảo của chúng, nhạc cụ chuyển giọng, âm sắc, giai điệu, kết cấu, và các thủ pháp tiết tấu như đảo phách và hemiola. Kỳ thi yêu cầu bạn nghe tất cả những điều này cũng như đọc chúng, nên mọi ví dụ đều phát được.</p>`,
    cam: { target: [ST.open + 0.4, 2.2, 0], az: -6, el: 16, dist: 56 }, lit: 'omel', look: {}, scene: 'open',
    fig: "Một giai điệu, từng quãng một",
  },
  {
    kicker: '2.1', title: "Thang âm thứ tự nhiên", sub: "W H W W H W W; hóa biểu giọng thứ",
    body: `
      <p class="lede">Thang âm thứ gồm tám nốt từ chủ âm đến quãng tám của nó, mỗi tên nốt dùng một lần, như thang âm trưởng, nhưng với mẫu các bước khác. Dạng cơ bản của nó là thang âm <b>thứ tự nhiên</b>.</p>
      ${tex(ws(nat).join('\\;'))}
      <p>Các nửa cung của nó nằm giữa ${deg(2)} và ${deg(3)}, và giữa ${deg(5)} và ${deg(6)}. So với thang âm trưởng trên cùng chủ âm, thứ tự nhiên hạ ${degs(lowered)} một nửa cung: D trưởng có ${dMaj.map(sh).join(' ')}; D thứ có ${nat.map(sh).join(' ')}.</p>
      ${score({ clef: 'treble', key: M.MINOR_KEY, notes: q(nat), under: nat.map((_, i) => `${i % 7 + 1}`), play: true, bpm: 120, label: "Thang âm D thứ tự nhiên, một dấu giáng ở hóa biểu" })}
      <p>Các bậc của thang âm giữ tên của chúng (chủ âm, thượng chủ âm, trung âm …), với một thay đổi: trong thứ tự nhiên ${deg(7)} nằm thấp hơn chủ âm một cung, nên nó là <b>âm hạ chủ</b>, không phải âm dẫn.</p>
      <p>Mỗi giọng thứ dùng hóa biểu mà thang âm thứ tự nhiên của nó cần: D thứ có ${M.sigText('d')} (B♭), C thứ có ${M.sigText('c')}, E thứ có ${M.sigText('e')}. Hãy nghe sự khác biệt mà ${deg(3)} bị hạ tạo ra:</p>
      ${listen(`${q(dMaj.slice(0, 5))} D4h`, { bpm: 110, text: "D trưởng: 1 2 3 4 5 1" })} ${listen(`${q(nat.slice(0, 5))} D4h`, { bpm: 110, text: "D thứ: 1 2 3 4 5 1" })}`,
    cam: { target: [ST.minor, 1.8, 0], az: -4, el: 16, dist: 66 }, lit: 'mscale', look: {}, scene: 'minor',
    fig: "D thứ, ba dạng",
  },
  {
    kicker: '2.1', title: "Thứ hòa thanh và thứ giai điệu", sub: "nâng 7̂, và 6̂ cùng 7̂, để có âm dẫn",
    body: `
      <p class="lede">Âm nhạc giọng thứ thường mượn âm dẫn của thang âm trưởng. Hai dạng biến đổi của thứ tự nhiên làm điều này, và giai điệu dùng cả ba dạng.</p>
      <ul>
        <li><b>Thứ hòa thanh</b> nâng ${deg(7)} một nửa cung (trong D thứ, C lên C♯). ${deg(7)} nâng lên là một âm dẫn, ${M.longIv(M.LT('harmonic'))} dưới chủ âm. Giữa ${deg(6)} và ${deg(7)} nó để lại một <b>quãng hai tăng</b> (B♭–C♯, ${M.halfSteps('Bb4', 'C#5')} nửa cung), âm thanh đặc trưng của thang âm.</li>
        <li><b>Thứ giai điệu</b> nâng cả ${deg(6)} và ${deg(7)} khi đi lên (B♮ và C♯), làm mượt quãng hai tăng; khi đi xuống nó trở về thứ tự nhiên (C♮, B♭), vì một dòng đi xuống không cần âm dẫn.</li>
      </ul>
      ${score({ clef: 'treble', key: M.MINOR_KEY, notes: q(harm), under: ws(harm).concat('').map((w, i) => i ? ws(harm)[i - 1] : ''), play: true, bpm: 120, label: "D thứ hòa thanh với các bước của nó; một quãng hai tăng giữa B giáng và C thăng" })}
      ${score({ clef: 'treble', key: M.MINOR_KEY, notes: q(M.formNotes('melodic')), play: true, bpm: 132, label: "D thứ giai điệu đi lên với B bình và C thăng, đi xuống với C bình và B giáng" })}
      <p>Các nốt nâng lên được viết như dấu hóa bất thường trong bản nhạc; hóa biểu vẫn là của thứ tự nhiên. Hình chơi D thứ ở từng dạng, đi lên và đi xuống, với các nốt nâng lên màu xanh lam.</p>
      ${tbl(['form', 'up', 'down'], [['natural', T.scale(M.MINOR_TONIC, 'natural').map(sh).join(' '), "như nhau"], ['harmonic', harm.map(sh).join(' '), "như nhau"], ['melodic', mel.map(sh).join(' '), nat.slice().reverse().map(sh).join(' ')]])}`,
    cam: { target: [ST.minor + 0.6, 1.2, 0.6], az: 6, el: 24, dist: 58 }, lit: 'mkb', look: {}, scene: 'minor',
    fig: "Tự nhiên, hòa thanh, giai điệu",
  },
  {
    kicker: '2.2', title: "Giọng tương đối", sub: "một hóa biểu, một giọng trưởng và một giọng thứ",
    body: `
      <p class="lede">Mỗi hóa biểu phục vụ hai giọng: một giọng trưởng và <b>giọng thứ tương đối</b> của nó. Chúng chung cả bảy nốt nhưng có chủ âm khác nhau. D trưởng và B thứ đều có hai dấu thăng; chủ âm của chúng là D và B.</p>
      <p>Chủ âm của giọng thứ tương đối là ${deg(6)} của thang âm trưởng, thấp hơn chủ âm trưởng một quãng ba thứ. Hình chơi G trưởng rồi E thứ: cùng bảy phím, một dấu thăng, nhưng nốt chủ khác nhau.</p>
      ${score({ clef: 'treble', key: M.REL_MAJOR, time: '4/4', notes: "G4q B4q D5q B4q | C5q A4q F#4q A4q | G4h. rq", play: true, bpm: 100, label: "Một câu nhạc giọng G trưởng: một dấu thăng, kết ở G" })}
      ${score({ clef: 'treble', key: M.REL_MINOR, time: '4/4', notes: "E4q G4q B4q G4q | A4q F#4q D#4q F#4q | E4h. rq", play: true, bpm: 100, label: "Một câu nhạc giọng E thứ: cùng một dấu thăng, thêm D thăng nâng lên, kết ở E" })}
      <p>Vì vậy riêng hóa biểu không gọi tên giọng. Hãy xem nhạc lắng xuống ở đâu, đặc biệt là các nốt và hợp âm đầu và cuối, và tìm ${deg(7)} nâng lên của giọng thứ: một D♯ trong bản nhạc một dấu thăng chỉ về E thứ.</p>
      ${tbl(['signature', ...[0, 1, 2, 3, 4].map(n => n ? `${n}♯` : 'none'), ...[1, 2, 3, 4].map(n => `${n}♭`)], [['major', ...[0, 1, 2, 3, 4, -1, -2, -3, -4].map(n => sh(T.fromCount(n) + '4'))], ["thứ tương đối", ...[0, 1, 2, 3, 4, -1, -2, -3, -4].map(n => sh(T.key(T.fromCount(n, 'minor')).tonic + '4').toLowerCase())]])}
      <p>Hóa biểu giọng thứ được viết giống hệt hóa biểu giọng trưởng tương đối của nó: C thứ với ba dấu giáng, F♯ thứ với ba dấu thăng.</p>
      ${score({ clef: 'bass', key: 'c', notes: q(T.keyScale('c', 'natural', 2).slice(0, 5)) + ' C3h', play: true, bpm: 110, label: "C thứ trong khóa F: ba dấu giáng" })}
      <p>Trưởng và thứ là hai <b>điệu thức</b> của một giọng. Đi từ G trưởng sang G thứ là <b>đổi điệu thức</b>; đi sang giọng thứ tương đối là đổi giọng. Ở phần nghe của kỳ thi, bạn có thể được hỏi nhạc có chuyển từ trưởng sang thứ tương đối của nó không, nhưng không bao giờ phải gọi tên giọng.</p>`,
    cam: { target: [ST.relative - 0.4, 1.4, 0], az: -4, el: 12, dist: 56 }, lit: 'rmin', look: {}, scene: 'relative',
    fig: "Hai giọng, một hóa biểu",
  },
  {
    kicker: '2.3', title: "Quan hệ giữa các giọng", sub: "song song, gần, xa",
    body: `
      <p class="lede">Khi âm nhạc chuyển sang một giọng mới, quan hệ của giọng mới với giọng cũ quyết định nó có vẻ đi xa tới đâu. Các hóa biểu cho bạn biết.</p>
      <ul>
        <li><b>Giọng song song</b> chung chủ âm nhưng không chung hóa biểu: D trưởng (${M.sigText('D')}) và D thứ (${M.sigText('d')}).</li>
        <li><b>Giọng gần</b> có hóa biểu chênh nhau không quá một dấu hóa so với giọng gốc. Với D trưởng: ${M.closeOf('D').map(kn).join(', ')}. Đây là những giọng âm nhạc chuyển tới thường nhất. Giọng tương đối luôn là một trong số đó.</li>
        <li><b>Giọng xa</b> chênh nhau hơn một dấu hóa. Giọng song song luôn là giọng xa: D trưởng và D thứ chênh nhau ba dấu hóa.</li>
      </ul>
      <p>Cách thứ hai để tìm các giọng gần: đó là những giọng có hợp âm ba chủ là các hợp âm ba trưởng và thứ của giọng gốc. Trong D trưởng, chúng nằm trên ${M.CLOSE_DEG.map(c => `${deg(c.d)} (${kn(c.key)})`).join(', ')}.</p>
      ${tbl(["từ D trưởng tới", 'signature', 'difference', 'relationship'], M.TARGETS.map(t => { const r = M.relation(M.HOME, t); return [kn(t), M.sigText(t), `${r.d}`, `${r.kind ? r.kind + ', ' : ''}${r.close ? 'closely' : 'distantly'} related`]; }))}
      <p>Trong hình, các giọng trưởng chạy dọc phía trên theo thứ tự hóa biểu, các giọng thứ tương đối bên dưới; D trưởng màu xanh lam, và dải tô bóng chứa mọi giọng chênh không quá một dấu hóa so với nó. Giọng thứ cũng hoạt động theo cách đó: các giọng gần của A thứ là ${M.closeOf('a').map(kn).join(', ')}.</p>
      ${listen(`D4q F#4q A4q D5q A4q F#4q D4h ${q(['D4', 'F4', 'A4', 'D5', 'A4', 'F4'])} D4h`, { bpm: 120, text: "D trưởng, rồi D thứ: đổi điệu thức" })}`,
    cam: { target: [ST.related - 0.6, 0.0, 0], az: -2, el: 6, dist: 54 }, lit: 'rtiles', look: {}, scene: 'related',
    fig: "Các giọng quanh D trưởng",
  },
  {
    kicker: '2.4', title: "Các thang âm khác", sub: "bán cung, toàn cung, ngũ cung",
    body: `
      <p class="lede">Ngoài trưởng và thứ, ba thang âm khác thường cung cấp giai điệu.</p>
      <ul>
        <li><b>Thang âm bán cung</b> (chromatic) có đủ mười hai cao độ, mỗi nốt cách nốt kế một nửa cung. Thường được ghi bằng dấu thăng khi đi lên và dấu giáng khi đi xuống.</li>
        <li><b>Thang âm toàn cung</b> có sáu nốt, mỗi nốt cách nốt kế một cung. Không có nửa cung, không nốt nào nghe như chủ âm, nên âm nhạc có vẻ lơ lửng.</li>
        <li><b>Thang âm ngũ cung</b> có năm cao độ lấy từ một thang âm trưởng hoặc thứ. <b>Ngũ cung trưởng</b> là ${degs([1, 2, 3, 5, 6])} của thang âm trưởng; <b>ngũ cung thứ</b> là ${degs([1, 3, 4, 5, 7])} của thứ tự nhiên. Không có nửa cung, đó là thang âm của nhiều giai điệu dân gian. Các phím đen của piano là một ngũ cung: ${T.scale('Gb4', 'pentatonic').slice(0, 5).map(sh).join(' ')}.</li>
      </ul>
      ${M.OTHER.map(o => score({ clef: 'treble', notes: q(o.notes, 'e'), beam: false, play: true, bpm: 132, label: `Thang âm ${o.title.toLowerCase()} trên C` }) + `<p style="margin-top:-6px"><b>${o.title}</b> on C: ${o.notes.slice(0, -1).map(sh).join(' ')} (${ws(o.notes).join(' ')})</p>`).join('')}`,
    cam: { target: [ST.scales - 0.2, 1.8, 0], az: -4, el: 16, dist: 50 }, lit: 'oscale', look: {}, scene: 'scales',
    fig: "Bốn thang âm khác trên C",
  },
  {
    kicker: '2.5', title: "Kích thước và loại của quãng", sub: "đếm tên nốt; đếm nửa cung",
    body: `
      <p class="lede"><b>Quãng</b> là khoảng cách giữa hai cao độ, được gọi tên theo <b>kích thước</b> (hai, ba, năm …) và <b>loại</b> (đúng, trưởng, thứ, tăng hoặc giảm): quãng hai trưởng, quãng bảy giảm.</p>
      <p><b>Kích thước</b>: đếm các tên nốt từ nốt thấp lên nốt cao, tính cả hai đầu. C lên E là C, D, E: một quãng ba, bất kể dấu hóa. Trong hình, các chấm xanh lam đếm các dòng và khe.</p>
      <p><b>Loại</b>: đếm nửa cung. Quãng một, quãng bốn, quãng năm và quãng tám là quãng <b>đúng</b>; quãng hai, ba, sáu và bảy là <b>trưởng</b> hoặc <b>thứ</b> (nhỏ hơn một nửa cung). Lớn hơn quãng đúng hoặc trưởng một nửa cung là <b>tăng</b>; nhỏ hơn quãng đúng hoặc thứ một nửa cung là <b>giảm</b>.</p>
      ${tbl(['notes', 'interval', 'name', 'letters', "nửa cung"], IV.map(ivRow))}
      <p>Một cách tắt: mỗi nốt của thang âm trưởng phía trên nốt thấp là một quãng trưởng hoặc đúng phía trên nó (C đến ${T.scale('C4').slice(1).map(sh).join(', ')}: ${M.MAJOR_ABOVE.slice(1).join(', ')}). So nốt cao với thang âm, rồi điều chỉnh.</p>
      ${score({ clef: 'treble', notes: IV.map(v => `[${M.IVL_LOW} ${v.hi}]h`).join(' '), over: IV.map(v => v.iv), play: true, bpm: 100, label: "Mười ba quãng phía trên C giữa, từ quãng hai thứ đến quãng tám" })}
      <p>Một số quãng có tên riêng: <b>quãng một</b> (hay prime), hai nốt cùng cao độ, và <b>ba cung</b> (tritone), sáu nửa cung, quãng bốn tăng hoặc quãng năm giảm. Hai quãng đó là <b>tương đương đồng âm</b>: nghe giống nhau nhưng được ghi khác nhau. D lên G♯ là ${M.longIv(M.ivName('D4', 'G#4'))}; D lên A♭ là ${M.longIv(M.ivName('D4', 'Ab4'))}.</p>`,
    cam: { target: [ST.ivl - 0.4, 1.2, 0], az: -4, el: 14, dist: 46 }, lit: 'istaff', look: {}, scene: 'ivl',
    fig: "Kích thước và loại phía trên C",
  },
  {
    kicker: '2.5', title: "Quãng hòa thanh và giai điệu; thuận âm", sub: "cùng lúc hoặc lần lượt; bước liền bậc và bước nhảy; vững và không vững",
    body: `
      <p class="lede"><b>Quãng hòa thanh</b> cho hai nốt vang cùng lúc; <b>quãng giai điệu</b> cho chúng vang lần lượt.</p>
      ${score({ clef: 'treble', notes: "C4h E4h [C4 E4]w", under: ['melodic', '', 'harmonic'], play: true, bpm: 80, label: "Một quãng ba trưởng, giai điệu rồi hòa thanh" })}
      <p>Quãng giai điệu có hai loại: <b>bước liền bậc</b> chuyển sang tên nốt kế tiếp (C lên D), và <b>bước nhảy</b> là bất cứ gì lớn hơn (C lên E).</p>
      <p>Quãng <b>thuận</b> thì vững: chúng không có xu hướng tự nhiên di chuyển. Quãng <b>nghịch</b> không vững và có xu hướng di chuyển, hay <b>giải quyết</b>, tới âm thanh vững hơn.</p>
      ${tbl(['', 'intervals'], [["thuận âm hoàn hảo", "quãng một, quãng năm đúng, quãng tám"], ["thuận âm không hoàn hảo", "quãng ba và quãng sáu trưởng và thứ"], ['dissonances', "quãng hai, quãng bảy, quãng tăng và giảm (ba cung)"], ['depends', "quãng bốn đúng: nghịch âm so với bè trầm, thuận âm giữa các bè trên"]])}
      <p>Quãng ba cung cho thấy lực kéo của một nghịch âm. Trong hình, một quãng năm giảm (${M.RESOLVE[0].from.map(sh).join('–')}) giải quyết <b>vào trong</b>, mỗi nốt đi một nửa cung, tới một quãng ba (${M.RESOLVE[0].to.map(sh).join('–')}); thể đảo của nó, quãng bốn tăng (${M.RESOLVE[1].from.map(sh).join('–')}), giải quyết <b>ra ngoài</b> tới một quãng sáu (${M.RESOLVE[1].to.map(sh).join('–')}).</p>
      ${score({ clef: 'treble', notes: M.RESOLVE.flatMap(r => [`[${r.from.join(' ')}]h!`, `[${r.to.join(' ')}]h~`]).join(' '), under: M.RESOLVE.flatMap(r => [M.ivName(...r.from), M.ivName(...r.to)]), play: true, bpm: 60, label: "Một quãng năm giảm giải quyết vào trong thành quãng ba trưởng; một quãng bốn tăng giải quyết ra ngoài thành quãng sáu thứ" })}`,
    cam: { target: [ST.conso, 1.0, 0], az: -4, el: 14, dist: 52 }, lit: 'cdis', look: {}, scene: 'conso',
    fig: "Ba cung giải quyết",
  },
  {
    kicker: '2.6', title: "Thể đảo và quãng kép", sub: "kích thước cộng lại bằng chín; quãng vượt quá quãng tám",
    body: `
      <p class="lede">Để <b>đảo</b> một quãng, chuyển nốt thấp của nó lên một quãng tám (hoặc nốt cao của nó xuống một quãng tám). Quãng và thể đảo của nó cùng tạo thành một quãng tám đúng.</p>
      <ul>
        <li>Kích thước luôn cộng lại bằng <b>chín</b>: quãng hai đảo thành quãng bảy, quãng ba thành quãng sáu, quãng bốn thành quãng năm.</li>
        <li>Các loại hoán đổi: ${M.INV_RULES.map(([a, b]) => a === b ? `<b>${a}</b> vẫn là ${b}` : `<b>${a}</b> trở thành ${b}`).join(', ')}.</li>
      </ul>
      ${tbl(['interval', 'inversion', 'sizes'], M.INV_STAGES.filter(g => g.kind === 'invert').map(g => [`${sh(g.lo)}–${sh(g.hi)}: ${M.longIv(g.iv)}`, `${sh(g.hi)}–${sh(g.lo)}: ${M.longIv(g.inv)}`, `${T.ivl(g.iv).size} + ${T.ivl(g.inv).size} = 9`]))}
      ${score({ clef: 'treble', notes: M.INV_STAGES.filter(g => g.kind === 'invert').map(g => `[${g.lo} ${g.hi}]h [${g.hi} ${T.transpose(g.lo, 'P8')}]h`).join(' | '), over: M.INV_STAGES.filter(g => g.kind === 'invert').flatMap(g => [g.iv, g.inv]), play: true, bpm: 80, label: "Bốn quãng phía trên C giữa và thể đảo của chúng" })}
      <p>Đảo là cách nhanh để gọi tên một quãng lớn: C lên A khó đếm, nhưng thể đảo của nó, A lên C, là quãng ba thứ, nên C–A là quãng sáu trưởng.</p>
      <p>Các quãng tới một quãng tám là <b>quãng đơn</b>. Thêm một quãng tám và quãng trở thành <b>quãng kép</b>: kích thước tăng thêm bảy và loại giữ nguyên. Quãng ba trưởng cộng một quãng tám là <b>${M.longIv(M.INV_STAGES[4].inv)}</b>; quãng năm đúng cộng một quãng tám là ${M.longIv(T.interval('C4', 'G5').name)}; quãng hai trưởng cộng một quãng tám là ${M.longIv(T.interval('C4', 'D5').name)}. Quãng kép chứa cùng các lớp cao độ như dạng đơn của nó, ở các quãng tám khác, nên hai quãng nghe giống nhau.</p>
      ${score({ clef: 'treble', notes: `[${M.COMPOUND.lo} ${M.COMPOUND.hi}]h [${M.COMPOUND.lo} ${T.transpose(M.COMPOUND.hi, 'P8')}]h`, over: [M.INV_STAGES[4].iv, M.INV_STAGES[4].inv], play: true, bpm: 70, label: "Một quãng ba trưởng và một quãng mười trưởng phía trên C giữa" })}`,
    cam: { target: [ST.invert, 3.6, 0], az: -3, el: 8, dist: 50 }, lit: 'inv', look: {}, scene: 'invert',
    fig: "Lên một quãng tám",
  },
  {
    kicker: '2.7', title: "Nhạc cụ chuyển giọng", sub: "cao độ viết và cao độ vang (cao độ concert)",
    body: `
      <p class="lede"><b>Nhạc cụ chuyển giọng</b> vang một cao độ khác với cao độ được viết trong bè của nó. Tổng phổ cho ban nhạc kèn và dàn nhạc thường chứa vài nhạc cụ loại này, nên các nốt của chúng phải được chuyển về <b>cao độ concert</b> trước khi bạn phân tích hòa âm.</p>
      <p>${cl.name.replace('Clarinet', 'clarinet')} vang thấp hơn nốt viết ${M.longIv(cl.iv)}: viết ${T.show(M.WRITTEN)} vang ${T.show(cl.sounds)}. Để tìm cao độ concert, hạ mỗi nốt viết xuống theo độ chuyển giọng; để viết một bè từ cao độ concert, nâng mỗi nốt lên. Hóa biểu cũng di chuyển theo.</p>
      ${tbl(['instrument', 'sounds', "C5 viết vang"], [...M.TRANSPOSERS.map(t => [`${t.name} (cũng là ${t.also})`, `thấp hơn ${M.longIv(t.iv)}`, T.show(t.sounds)])])}
      <p>Tên nhạc cụ là cao độ concert của nốt C được viết của nó. Một số nhạc cụ chỉ chuyển giọng theo quãng tám: ${M.OCTAVE_T.slice(0, 3).map(([i, d]) => `${i} sounds ${d}`).join(', ')} so với nốt viết.</p>
      <p>Một clarinet B♭ chơi giai điệu C trưởng ở cao độ concert này đọc nó cao hơn một quãng hai trưởng, trong ${kn(T.name(M.toWrite('C4', cl.iv)))}:</p>
      ${score({ clef: 'treble', key: 'C', time: '4/4', notes: M.MT_TUNE, play: true, bpm: 110, timbre: 'clarinet', label: "Một giai điệu ở cao độ concert trong C trưởng" })}
      ${score({ clef: 'treble', key: T.name(M.toWrite('C4', cl.iv)), time: '4/4', notes: M.transTokens(M.MT_TUNE, cl.iv), label: "Cùng giai điệu được viết cho clarinet giọng B giáng, cao hơn một quãng hai trưởng, trong D trưởng" })}
      ${listen(M.MT_TUNE, { bpm: 110, timbre: 'clarinet', text: "Bè clarinet, như nó vang" })}
      <p>Bè được viết và giai điệu ở cao độ concert nghe giống nhau. Trong kỳ thi, độ chuyển giọng luôn được nêu rõ (ví dụ, “Clarinet giọng B♭, vang thấp hơn cao độ ghi một quãng hai trưởng”); bạn không cần học thuộc, chỉ cần áp dụng, dù các nhạc cụ chuyển giọng theo quãng tám (như contrabass) có thể không được đánh dấu.</p>`,
    cam: { target: [ST.transpose, 1.6, 0], az: -3, el: 12, dist: 58 }, lit: 'tsound', look: {}, scene: 'transpose',
    fig: "C viết, ba âm vang",
  },
  {
    kicker: '2.8', title: "Âm sắc", sub: "màu sắc của âm thanh; các họ nhạc cụ và nhóm hòa tấu",
    body: `
      <p class="lede"><b>Âm sắc</b> là chất lượng khiến sáo flute và trumpet nghe khác nhau trên cùng một cao độ. Nó đến từ cách âm thanh được tạo ra: dây kéo cung, lưỡi gà rung, môi rung, dây gảy hoặc gõ.</p>
      <p>Mỗi âm có cao độ là hỗn hợp của một âm cơ bản và các <b>họa âm</b> cao hơn; hỗn hợp đó, cùng cách âm thanh bắt đầu và tắt dần, tạo nên âm sắc. Hình cho thấy các công thức mà bộ tổng hợp của cuốn sách này dùng cho sáu âm sắc của nó. Chúng là các <b>bản xấp xỉ tổng hợp</b>, không phải bản thu: đủ gần để nghe rằng âm sắc khác nhau, chứ không phải âm thanh của một dàn nhạc thật.</p>
      <p>${M.TIMBRES.map(tb => listen(M.TIMBRE_TUNE, { bpm: 96, timbre: tb.key, text: tb.name })).join(' ')}</p>
      ${tbl(['family', 'members'], M.FAMILIES.map(([f, m]) => [f, m]))}
      <p><b>Nhạc cụ hơi</b> gồm cả kèn gỗ và kèn đồng. <b>Nhóm nhịp điệu</b> (cốt lõi của một nhóm jazz) gồm một nhạc cụ hòa âm như piano hoặc guitar, một nhạc cụ bè trầm (thường là contrabass) và thường là một bộ trống. Trong <b>basso continuo</b> thời Baroque, một nhạc cụ hòa âm (thường là harpsichord) và một nhạc cụ bè trầm (như cello) tạo nên cốt lõi âm thanh. Giọng người cũng có âm sắc: soprano, alto, tenor và bass, từ cao xuống thấp.</p>
      <p>Một số <b>hình thức biểu diễn</b> tiêu chuẩn: dàn nhạc dây, tứ tấu đàn dây (hai violin, viola, cello), hợp xướng SATB, ngũ tấu kèn đồng, tam tấu jazz, piano độc tấu.</p>
      <p>Âm sắc cũng thay đổi theo <b>âm khu</b>, phần âm vực của nhạc cụ đang được dùng. Âm khu thoải mái nhất của nó là <b>tessitura</b>; các nhà soạn nhạc đôi khi đi tới các cực để tạo hiệu ứng.</p>
      ${listen(M.transTokens(M.TIMBRE_TUNE, '-P8'), { bpm: 96, timbre: 'clarinet', text: "Clarinet, âm khu thấp" })} ${listen(M.TIMBRE_TUNE, { bpm: 96, timbre: 'clarinet', text: "Clarinet, âm khu giữa" })}`,
    cam: { target: [ST.timbre, 0.4, 0], az: -2, el: 4, dist: 58 }, lit: 'tclarinet', look: {}, scene: 'timbre',
    fig: "Sáu âm sắc, từng họa âm một",
  },
  {
    kicker: '2.9', title: "Đặc điểm giai điệu", sub: "đường nét, đi liền bậc và đi cách quãng, âm khu và âm vực, mô-típ, đặt lời",
    body: `
      <p class="lede"><b>Giai điệu</b> là cao độ và tiết tấu cùng nhau: một chuỗi cao độ theo thời gian tạo thành một phát biểu âm nhạc. Giai điệu đến từ các thang âm và điệu thức và thường được xây từ các mô-típ và câu nhạc.</p>
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '4/4', notes: M.MELODY.split(' | ').slice(0, 4).join(' | '), label: "Một giai điệu của riêng chúng ta trong G trưởng, ô nhịp 1 đến 4" })}
      ${score({ clef: 'treble', key: M.MEL_KEY, notes: M.MELODY.split(' | ').slice(4).join(' | '), play: true, bpm: 110, label: "Ô nhịp 5 đến 7; Phát sẽ vang cả giai điệu" }).replace(/data-play="[^"]*"/, `data-play="${M.MELODY}"`)}
      <ul>
        <li><b>Đường nét</b> là hình dạng của nó: sự lên xuống của các cao độ. Giai điệu này leo tới điểm cao nhất, ${T.show(M.MEL_HI)}, ở ô nhịp 3, rồi hạ trở lại.</li>
        <li>Chuyển động <b>liền bậc</b> đi theo bậc; <b>cách quãng</b> đi bằng bước nhảy. Giai điệu này phần lớn liền bậc: ${M.STEPS_N} bước liền bậc và ${M.LEAPS_N} bước nhảy (xanh lam và đỏ trong hình).</li>
        <li><b>Âm khu</b> là mức cao hay thấp của giai điệu, hoặc một phần của nó; <b>âm vực</b> là khoảng từ nốt thấp nhất đến cao nhất: ở đây ${T.show(M.MEL_LO)} đến ${T.show(M.MEL_HI)}, một ${M.longIv(M.MEL_RANGE)}.</li>
        <li><b>Mô-típ</b> là một ý tưởng ngắn xuất hiện lại và được phát triển. Ô nhịp 1 (${M.MOTIVE.map(sh).join(' ')}) trở lại cao hơn một quãng bốn ở ô nhịp 3 (${M.MOTIVE_UP.map(sh).join(' ')}) và lần nữa ở ô nhịp 5. Một mô-típ có thể được phát triển chỉ ở cao độ, chỉ ở tiết tấu, hoặc cả hai.</li>
      </ul>
      <p>Trong nhạc hát, lời được đặt vào giai điệu. Một nốt cho mỗi âm tiết là <b>syllabic</b>; nhiều nốt trên một âm tiết là <b>melismatic</b>, và mỗi đoạn như vậy là một <b>melisma</b>.</p>
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '4/4', notes: "G4q A4q B4q G4q | D5h B4h", under: ["Hát", 'we', 'a', 'new', 'song', 'now'], play: true, bpm: 100, label: "Syllabic: một nốt cho mỗi âm tiết" })}
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '4/4', notes: "G4e A4e B4e C5e D5e C5e B4e A4e | B4h G4h", under: ['Glo—', '', '', '', '', '', '', '', 'ri-', 'a'], play: true, bpm: 100, label: "Melismatic: tám nốt trên âm tiết Glo" })}`,
    cam: { target: [ST.melody + 1.0, 0.6, 0], az: -3, el: 4, dist: 62 }, lit: 'mel', look: {}, scene: 'melody',
    fig: "Đường nét, bước liền bậc và bước nhảy",
  },
  {
    kicker: '2.10', title: "Dời giọng giai điệu", sub: "cùng giai điệu ở một mức cao độ mới",
    body: `
      <p class="lede"><b>Dời giọng</b> một giai điệu là chuyển nó sang một mức cao độ mới trong khi giữ nguyên các quãng và tiết tấu. Đó là cùng một giai điệu, cao hơn hoặc thấp hơn, và thường trong một giọng mới.</p>
      <p>Một giai điệu C trưởng dời lên một cung (quãng hai trưởng) thuộc giọng D trưởng:</p>
      ${score({ clef: 'treble', key: M.MT_KEY, time: '4/4', notes: M.MT_TUNE, play: true, bpm: 110, label: "Một giai điệu trong C trưởng" })}
      ${score({ clef: 'treble', key: M.MT_KEY2, time: '4/4', notes: M.MT_UP, play: true, bpm: 110, label: "Cùng giai điệu được dời lên một quãng hai trưởng sang D trưởng" })}
      <p>Mọi quãng giữa các nốt kề nhau không đổi (${M.MT_IVS.join(', ')}), nên giai điệu vẫn nhận ra là cùng một giai điệu.</p>
      <p>Một phương pháp chắc chắn:</p>
      <ol>
        <li>Viết hóa biểu của giọng mới (lên một quãng hai trưởng từ C: ${kn(M.MT_KEY2)}, ${M.sigText(M.MT_KEY2)}).</li>
        <li>Chuyển mọi nốt đi cùng số tên nốt (quãng hai: lên một tên nốt), giữ nguyên tiết tấu.</li>
        <li>Kiểm tra mọi dấu hóa: nốt được nâng trong bản gốc cũng được nâng trong bản sao. ${sh('F#4')} trong C thành ${sh(T.transpose('F#4', M.MT_IV))} trong D.</li>
      </ol>
      <p>Cùng giai điệu đó xuống một quãng ba thứ thuộc giọng ${kn(T.name(T.transpose('C4', '-m3')))}:</p>
      ${score({ clef: 'treble', key: T.name(T.transpose('C4', '-m3')), time: '4/4', notes: M.transTokens(M.MT_TUNE, '-m3'), play: true, bpm: 110, label: "Giai điệu được dời xuống một quãng ba thứ sang A trưởng" })}`,
    cam: { target: [ST.mtrans + 0.6, 3.2, 0], az: -3, el: 8, dist: 54 }, lit: 'td', look: {}, scene: 'mtrans',
    fig: "Lên một cung",
  },
  {
    kicker: '2.11', title: "Các loại kết cấu", sub: "đơn âm, hòa âm, phức điệu, dị âm",
    body: `
      <p class="lede"><b>Kết cấu</b> là cách các lớp âm nhạc kết hợp thành một âm thanh. Nó phụ thuộc vào số lượng dòng nhạc, loại dòng nhạc nào, và chúng khớp nhau ra sao; âm sắc, mật độ và khoảng cách giữa các nốt, và âm vực chúng bao phủ cũng góp phần định hình nó.</p>
      <ul>
        <li><b>Đơn âm</b>: một dòng giai điệu duy nhất, đơn độc hoặc được nhân đôi theo đồng âm hay quãng tám.</li>
        <li><b>Hòa âm</b>: một giai điệu được nâng đỡ bởi các hợp âm. Trong <b>hòa âm hợp âm</b> mọi bè di chuyển cùng tiết tấu, như trong thánh ca; trong <b>giai điệu có đệm</b> các hợp âm di chuyển theo mẫu riêng của chúng dưới giai điệu.</li>
        <li><b>Phức điệu</b>: hai hay nhiều dòng giai điệu độc lập cùng lúc. Nó là <b>mô phỏng</b> khi các dòng lần lượt đảm nhận cùng một ý tưởng, <b>không mô phỏng</b> khi không như vậy. Việc soạn nhạc phức điệu, và kết cấu tạo thành, là <b>đối vị</b> (contrapuntal).</li>
        <li><b>Dị âm</b>: hai hay nhiều người biểu diễn chơi các phiên bản của cùng một giai điệu cùng lúc, có thể một bản được tô điểm.</li>
      </ul>
      <p>Các thuật ngữ vừa là danh từ vừa là tính từ: hòa âm, một đoạn hòa âm. <b>Canon</b> là sự mô phỏng nghiêm ngặt suốt bản nhạc; <b>hỏi và đáp</b> luân phiên câu nhạc của người dẫn với câu đáp của cả nhóm.</p>
      ${M.TEXTURES.map(x => score({ staves: x.voices.length === 3 ? [{ clef: 'treble', voices: [{ notes: x.voices[0], stem: 'up' }, { notes: x.voices[1], stem: 'down' }] }, { clef: 'bass', voices: [{ notes: x.voices[2] }] }] : [{ clef: 'treble', voices: x.voices.map((v, i) => ({ notes: v, stem: x.voices.length > 1 ? (i ? 'down' : 'up') : 'auto' })) }], time: '4/4', play: true, bpm: 100, label: `${x.name}: ${x.sub}` }) + `<p style="margin-top:-6px"><b>${x.name}</b>: ${x.sub}</p>`).join('')}`,
    cam: { target: [ST.texture - 0.6, 0.4, 0], az: -2, el: 4, dist: 58 }, lit: 'xhomo', look: {}, scene: 'texture',
    fig: "Một giai điệu, bốn kết cấu",
  },
  {
    kicker: '2.12', title: "Thủ pháp kết cấu", sub: "bè trầm Alberti, bè trầm đi bộ, ostinato, mô phỏng và hơn nữa",
    body: `
      <p class="lede">Ngoài loại của nó, một kết cấu còn được mô tả bằng các thủ pháp xây dựng nên nó.</p>
      <ul>
        <li><b>Bè trầm Alberti</b>: một phần đệm chia mỗi hợp âm thành mẫu thấp, cao, giữa, cao, thường gặp trong nhạc phím đàn thời Cổ điển.</li>
        <li><b>Bè trầm đi bộ</b>: một dòng bè trầm gồm các nốt đều đặn (thường là nốt đen), phần lớn đi theo bậc, đặc trưng của jazz và của nhiều nhạc Baroque.</li>
        <li><b>Ostinato</b>: một mẫu ngắn được lặp đi lặp lại, thường ở bè trầm.</li>
        <li><b>Mô phỏng</b>: một bè lặp lại ý tưởng vừa được bè khác nêu; <b>canon</b> duy trì điều đó suốt bản nhạc. <b>Giai điệu đối</b> là giai điệu thứ hai đặt đối lập với giai điệu chính.</li>
        <li><b>Nhân đôi</b>: hai bè chơi cùng một dòng, theo đồng âm hay quãng tám. <b>Solo</b> là một người biểu diễn; <b>soli</b> là một nhóm chơi cùng nhau như nhóm nổi bật; <b>tutti</b> là tất cả mọi người. <b>Phần đệm</b> là chất liệu nâng đỡ giai điệu.</li>
      </ul>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[0].voices[0] }] }, { clef: 'treble', voices: [{ notes: M.DEVICES[0].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "Bè trầm Alberti: C G E G dưới một giai điệu" })}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[1].voices[0] }] }, { clef: 'bass', voices: [{ notes: M.DEVICES[1].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "Một bè trầm đi bộ bằng nốt đen dưới các hợp âm kéo dài" })}
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[2].voices[0] }] }, { clef: 'bass', voices: [{ notes: M.DEVICES[2].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "Một ostinato: cùng một mẫu bè trầm dài một ô nhịp, hai lần" })}
      <p><i>Frère Jacques</i>, một bài hát đuổi dân gian Pháp, là một canon: bè thứ hai vào sau một ô nhịp với cùng giai điệu.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.DEVICES[3].voices[0] }] }, { clef: 'treble', voices: [{ notes: M.DEVICES[3].voices[1] }] }], time: '4/4', play: true, bpm: 100, label: "Frère Jacques như một canon: bè thứ hai vào sau một ô nhịp, thấp hơn một quãng tám" })}`,
    cam: { target: [ST.devices - 0.6, 0.4, 0], az: -2, el: 4, dist: 58 }, lit: 'dalb', look: {}, scene: 'devices',
    fig: "Bốn thủ pháp kết cấu",
  },
  {
    kicker: '2.13', title: "Đảo phách, hemiola và đa tiết tấu", sub: "tiết tấu kéo ngược nhịp",
    body: `
      <p class="lede">Một số thủ pháp tiết tấu làm sinh động âm nhạc bằng cách thách thức tính đều đặn của nhịp.</p>
      <p><b>Đảo phách</b> đặt dấu nhấn lên một phách yếu hoặc một phần yếu của phách.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5e G4q> G4q> G4q> C5e | C5q G4e> G4q> G4e> C5q", play: true, bpm: 96, label: "Đảo phách: các nốt được nhấn bắt đầu lệch phách" })}
      <p><b>Hemiola</b> là bất kỳ cách sắp xếp tiết tấu và nhịp nào theo tỉ lệ 3 chọi 2: ba nốt bằng nhau trong thời gian của hai, hoặc hai nốt trong thời gian của ba. Nó thường xuất hiện dưới dạng</p>
      <ul>
        <li>hai ô nhịp ba được nhấn mạnh-yếu, mạnh-yếu, mạnh-yếu thay vì mạnh-yếu-yếu, mạnh-yếu-yếu (ba nốt trắng trải qua hai ô nhịp 3/4: hàng thứ hai của hình), thường ngay trước một chỗ kết; hoặc</li>
        <li>các ô nhịp hai kép (6/8) đặt cạnh các ô nhịp nghe như ba đơn (3/4), nhịp đập nốt móc đơn giữ nguyên.</li>
      </ul>
      ${score({ clef: 'treble', time: '3/4', notes: "C5q> G4q G4q | C5q> G4q G4q | C5h> A4q_ | A4q F4h> | G4h.", play: true, bpm: 100, label: "Hai ô nhịp 3/4, rồi một hemiola: ba nốt trắng trải qua hai ô nhịp" })}
      ${score({ clef: 'treble', time: '6/8', notes: "C5e> G4e G4e C5e> G4e G4e | C5e> G4e C5e> G4e C5e> G4e", play: true, bpm: 180, label: "Sáu nốt móc đơn nhóm thành hai nhóm ba, rồi thành ba nhóm hai" })}
      <p>Khi nghe cùng lúc thay vì lần lượt, hai cách nhóm tạo thành một <b>đa tiết tấu</b> (hay <b>tiết tấu chéo</b>): hai hay nhiều tiết tấu cùng lúc không bắt nguồn từ nhau và không đặt gốc trong cùng một nhịp. Ba chống hai là loại phổ biến nhất.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: "C5q3 C5q3 C5q3 | C5q3 C5q3 C5q3" }] }, { clef: 'bass', voices: [{ notes: "C3q C3q | C3q C3q" }] }], time: '2/4', play: true, bpm: 72, label: "Ba chống hai: bộ ba nốt đen trên các nốt đen" })}`,
    cam: { target: [ST.hemiola - 0.6, -0.4, 0], az: -2, el: 4, dist: 56 }, lit: 'hhem', look: {}, scene: 'hemiola',
    fig: "Dấu nhấn chống lại nhịp",
  },
  {
    kicker: '2.13', title: "Dấu nhấn, nốt lấy đà, dấu ngân; tiết tấu không đều", sub: "dấu nhấn trường độ, nốt lấy đà, dấu ngân, các cách chia mượn, nhịp bất đối xứng và nhịp thay đổi",
    body: `
      <p class="lede">Ba thủ pháp nữa định hình cách cảm nhận một tiết tấu.</p>
      <ul>
        <li><b>Dấu nhấn trường độ</b> là sự nhấn mạnh một nốt có được đơn giản vì nó dài hơn các nốt xung quanh.</li>
        <li><b>Anacrusis</b> (nốt lấy đà) là một hay nhiều nốt trước phách mạnh đầu tiên của một câu nhạc.</li>
        <li><b>Dấu ngân</b> (𝄐) trên một nốt hay dấu lặng nghĩa là giữ nó lâu hơn giá trị của nó.</li>
      </ul>
      ${score({ clef: 'treble', key: M.MEL_KEY, time: '3/4', notes: "D4q | G4q G4e A4e B4q | A4h. | B4e C5e D5h | G4h.^", play: true, bpm: 100, label: "Một giai điệu bắt đầu bằng nốt lấy đà một phách, với các nốt dài làm dấu nhấn trường độ, kết bằng dấu ngân" })}
      <p>Bản thân phách có thể được chia hoặc nhóm không đều:</p>
      <ul>
        <li><b>Các cách chia mượn</b>: một cách chia kép trong nhịp đơn, ba trong thời gian của hai (một <b>bộ ba</b>), hoặc một cách chia đơn trong nhịp kép, hai trong thời gian của ba (một <b>bộ đôi</b>). Cả phách cũng có thể được mượn: ba nốt đen bộ ba trong thời gian của hai nốt đen. Các phách chia thành năm, bảy và v.v. là <b>cách chia không đều</b>.</li>
        <li>Trong một <b>nhịp đối xứng</b>, dấu nhấn lặp lại đều đặn ở mọi cấp độ nhịp đập. Một nhịp <b>bất đối xứng</b> (không đều) có các phách độ dài không bằng nhau: 5/8 nhóm các nốt móc đơn của nó 3 + 2 hoặc 2 + 3.</li>
        <li>Các số chỉ nhịp thay đổi thường xuyên, như một ô nhịp 3/4 rồi một ô nhịp 4/4, tạo nên nhịp <b>thay đổi</b> (hỗn hợp).</li>
      </ul>
      ${score({ clef: 'treble', time: '2/4', notes: "C5e G4e C5e3 G4e3 G4e3 | C5e3 G4e3 G4e3 C5q", play: true, bpm: 72, label: "Bộ ba được mượn vào 2/4" })}
      ${score({ clef: 'treble', time: '6/8', notes: "C5e G4e G4e C5e. G4e. | C5q. C5q.", play: true, bpm: 150, label: "Một bộ đôi được mượn vào 6/8: hai nốt móc đơn chấm dôi trong thời gian của ba nốt móc đơn" })}
      ${score({ clef: 'treble', time: '5/8', notes: "C5e> G4e G4e C5e> G4e | C5e> G4e G4e C5e> G4e", beam: false, play: true, bpm: 200, label: "Năm-tám, nhóm ba cộng hai" })}`,
    cam: { target: [ST.irregular - 0.6, -0.4, 0], az: -2, el: 4, dist: 56 }, lit: 'q58', look: {}, scene: 'irregular',
    fig: "Các phách không đều",
  },
];

export const PLATES = {
  okb: { text: "Mười hai phím trong một quãng tám: mỗi phím cách phím kề một nửa cung, nên số nửa cung của một quãng có thể đếm từng phím một.", facts: () => [["âm vực hiển thị", "C4 đến E5"], ["nửa cung trong một quãng tám", '12']] },
  omel: { text: "Một giai điệu của riêng chúng ta trong D thứ, dùng âm dẫn nâng lên (C♯) của thứ hòa thanh.", facts: s => { const a = M.openAt(s); return [['now', a.k >= 0 ? T.show(M.OPEN_MEL[a.k]) : 'rest'], ['key', kn(M.MINOR_KEY)], ['signature', M.sigText(M.MINOR_KEY)]]; } },
  oiv: { text: "Quãng gọi tên khoảng cách từ nốt này đến nốt kế: kích thước theo tên nốt, loại theo nửa cung.", facts: s => { const a = M.openAt(s); return a.k > 0 ? [['from', T.show(M.OPEN_MEL[a.k - 1])], ['to', T.show(M.OPEN_MEL[a.k])], ['interval', M.longIv(M.OPEN_IV[a.k - 1])], ["nửa cung", `${Math.abs(M.halfSteps(M.OPEN_MEL[a.k - 1], M.OPEN_MEL[a.k]))}`]] : [['intervals', M.OPEN_IV.join(' ')]]; } },
  mscale: { text: "D thứ ở ba dạng. Thứ tự nhiên giữ các nốt của hóa biểu; hòa thanh nâng 7̂ (C♯); giai điệu nâng 6̂ và 7̂ (B♮, C♯) khi đi lên và về tự nhiên khi đi xuống.", facts: s => { const a = M.minorAt(s), f = M.MINOR_SHOW[a.f]; return [['form', M.FORMS[a.f]], ['note', a.k >= 0 ? T.show(f.notes[a.k]) : 'rest'], ["6̂ và 7̂ khi đi lên", M.sixSeven(M.FORMS[a.f]).map(sh).join(', ')], ["7̂ tới 1̂", M.longIv(M.LT(M.FORMS[a.f]))]]; } },
  mkb: { text: "Các nốt nâng lên của thứ hòa thanh và thứ giai điệu màu xanh lam: B♮ và C♯. 7̂ nâng lên là âm dẫn, thấp hơn chủ âm một nửa cung.", facts: () => [["6̂, 7̂ tự nhiên", M.sixSeven('natural').map(sh).join(', ')], ["6̂, 7̂ nâng lên", M.sixSeven('melodic').map(sh).join(', ')], ["B♭ tới C♯", M.longIv(M.ivName('Bb4', 'C#5'))]] },
  rmaj: { text: "G trưởng: một dấu thăng, F♯; chủ âm của nó là G.", facts: () => [['scale', M.REL_SCALES[0].map(sh).join(' ')], ['signature', M.sigText(M.REL_MAJOR)]] },
  rmin: { text: "E thứ, giọng thứ tương đối của G trưởng: cùng một dấu thăng, chủ âm E, thấp hơn G một quãng ba thứ.", facts: () => [['scale', M.REL_SCALES[1].map(sh).join(' ')], ['signature', M.sigText(M.REL_MINOR)], ["G xuống E", M.longIv(M.ivName('E4', 'G4'))]] },
  rkb: { text: "Cả hai thang âm dùng cùng bảy phím; chỉ khác chủ âm, nơi âm nhạc dừng nghỉ.", facts: s => { const a = M.relAt(s); return [['playing', kn(a.h ? M.REL_MINOR : M.REL_MAJOR)], ['note', a.k >= 0 ? T.show(M.REL_SCALES[a.h][a.k]) : 'rest']]; } },
  rband: { text: "Mọi giọng có hóa biểu chênh không quá một dấu hóa so với D trưởng (một, hai hoặc ba dấu thăng), những giọng mà một đoạn D trưởng thường chuyển tới nhất.", facts: () => [["gần", M.CLOSE.map(kn).join(', ')]] },
  rtiles: { text: "Các giọng theo thứ tự hóa biểu: giọng trưởng ở trên, giọng thứ tương đối bên dưới. Khoảng cách dọc hàng là khoảng cách tính bằng dấu hóa.", facts: s => { const t = M.TARGETS[M.relatedAt(s).k], r = M.relation(M.HOME, t); return [['key', kn(t)], ['signature', M.sigText(t)], ["cách D trưởng", `${r.d} accidental${r.d === 1 ? '' : 's'}`], ['so', `${r.close ? 'closely' : 'distantly'} related${r.kind ? ` (${r.kind})` : ''}`]]; } },
  rhome: { text: "D trưởng, giọng gốc: hai dấu thăng. Giọng thứ song song của nó, D thứ, có một dấu giáng; giọng thứ tương đối, B thứ, có hai dấu thăng.", facts: () => [['signature', M.sigText(M.HOME)], ['relative', kn(T.relative(M.HOME))], ['parallel', kn(T.parallel(M.HOME))]] },
  oscale: { text: "Bán cung: mọi nửa cung. Toàn cung: mọi cung. Ngũ cung: năm nốt của thang âm trưởng hoặc thứ, không có nửa cung.", facts: s => { const o = M.OTHER[M.scalesAt(s).k]; return [['scale', o.title], ['notes', `${o.notes.length - 1}`], ['steps', ws(o.notes).join(' ')]]; } },
  skb: { text: "Một quãng tám, C đến C: mười hai nửa cung.", facts: () => [["nửa cung", '12'], ["cung", '6']] },
  istaff: { text: "Kích thước của một quãng là số tên nốt đếm được, tính cả hai nốt: các chấm xanh lam. Dấu hóa không đổi kích thước.", facts: s => { const v = IV[M.ivlAt(s).k]; return [['notes', `${T.show(M.IVL_LOW)}–${T.show(v.hi)}`], ['letters', `${M.letters(M.IVL_LOW, v.hi)}`], ['interval', M.longIv(v.iv)]]; } },
  ikb: { text: "Loại phụ thuộc vào nửa cung: đếm các phím từ nốt thấp đến nốt cao.", facts: s => { const v = IV[M.ivlAt(s).k]; return [["nửa cung", `${M.halfSteps(M.IVL_LOW, v.hi)}`], ['interval', v.iv]]; } },
  cdis: { text: "Ba cung (quãng bốn tăng hoặc quãng năm giảm) là nghịch âm: không vững, có xu hướng giải quyết. Mỗi nốt di chuyển một nửa cung.", facts: () => M.RESOLVE.map(r => [`${r.from.map(sh).join('–')} (${M.ivName(...r.from)})`, `→ ${r.to.map(sh).join('–')} (${M.ivName(...r.to)})`]) },
  ccon: { text: "Quãng ba và quãng sáu là thuận âm không hoàn hảo: âm thanh vững không cần di chuyển.", facts: () => [['consonant', M.CONSO.join(', ')]] },
  ckb: { text: "Mỗi bè giải quyết bằng nửa cung: vào trong từ quãng năm giảm, ra ngoài từ quãng bốn tăng.", facts: s => { const k = M.consoAt(s).k, d = M.RESOLVE.flatMap(r => [r.from, r.to])[k]; return [['now', d.map(sh).join('–')], ['interval', M.longIv(M.ivName(...d))]]; } },
  inv: { text: "Đảo: nốt thấp lên một quãng tám. Đúng vẫn là đúng, trưởng và thứ hoán đổi, tăng và giảm hoán đổi, và các kích thước cộng lại bằng chín. Quãng kép: thêm một quãng tám, cộng bảy vào kích thước.", facts: s => { const g = M.INV_STAGES[M.invAt(s).k]; return [['interval', M.longIv(g.iv)], [g.kind === 'invert' ? 'inversion' : "cộng một quãng tám", M.longIv(g.inv)], ["nửa cung", `${T.interval(g.lo, g.hi).semis} → ${g.kind === 'invert' ? 12 - T.interval(g.lo, g.hi).semis : T.interval(g.lo, g.hi).semis + 12}`]]; } },
  twrit: { text: "Bè cho thấy cao độ viết: điều người chơi đọc và bấm.", facts: () => [['written', T.show(M.WRITTEN)]] },
  tsound: { text: "Cao độ concert là điều vang lên: nốt viết hạ xuống theo độ chuyển giọng của nhạc cụ.", facts: s => { const t = M.TRANSPOSERS[M.transposeAt(s).k]; return [['instrument', t.name], ['written', T.show(M.WRITTEN)], ['sounds', T.show(t.sounds)], ['transposition', `${M.longIv(t.iv)} lower`]]; } },
  tkb: { text: "Giọng viết màu đỏ; giọng vang màu xanh lam, thấp hơn nó theo độ chuyển giọng.", facts: s => { const t = M.TRANSPOSERS[M.transposeAt(s).k]; return [["nửa cung xuống", `${M.halfSteps(t.sounds, M.WRITTEN)}`]]; } },
  ...Object.fromEntries(M.TIMBRES.map(tb => ['t' + tb.key, { text: `${tb.name.toLowerCase()} tổng hợp của cuốn sách này: ${tb.p.length} họa âm với những cường độ tương đối sau, ${tb.decay ? "khởi âm nhanh và tắt dần, như dây bị gõ" : "giữ ở cường độ đầy đủ khi nốt còn vang"}. Một bản xấp xỉ, không phải bản thu.`,
    facts: () => [['family', tb.family], ['partials', `${tb.p.length}`], ['strongest', `partial ${tb.p.indexOf(Math.max(...tb.p)) + 1}`], ['attack', `${(tb.a * 1000).toFixed(0)} ms`]] }])),
  mel: { text: "Giai điệu được vẽ thành cao độ theo thời gian: đường nét của nó. Các nét nối xanh lam là bước liền bậc (liền bậc), nét đỏ là bước nhảy (cách quãng).", facts: s => { const q = M.melodyAt(s), e = M.MEL.find(x => q >= x.t && q < x.t + x.d); return [['now', e ? T.show(e.n) : 'rest'], ['steps', `${M.STEPS_N}`], ['leaps', `${M.LEAPS_N}`], ['range', `${T.show(M.MEL_LO)}–${T.show(M.MEL_HI)}`]]; } },
  mrange: { text: "Âm vực: khoảng từ nốt thấp nhất đến nốt cao nhất.", facts: () => [['lowest', T.show(M.MEL_LO)], ['highest', T.show(M.MEL_HI)], ['span', M.longIv(M.MEL_RANGE)]] },
  mmotive: { text: "Mô-típ (một bước nhảy lên quãng bốn, rồi các bước đi lên) được nêu, lặp lại cao hơn một quãng bốn, và nêu lại lần nữa.", facts: () => [["ô nhịp 1", M.MOTIVE.map(sh).join(' ')], ["ô nhịp 3", M.MOTIVE_UP.map(sh).join(' ')], ["dời đi", M.longIv(M.ivName(M.MOTIVE[0], M.MOTIVE_UP[0]))]] },
  tc: { text: "Giai điệu trong C trưởng.", facts: () => [['notes', M.MT_NOTES.map(sh).join(' ')]] },
  td: { text: "Dời lên một quãng hai trưởng: mọi nốt cao hơn một tên nốt, giờ là giọng D trưởng, mọi quãng và tiết tấu không đổi.", facts: s => { const a = M.mtransAt(s); return [['notes', M.MT_NOTES2.map(sh).join(' ')], ['intervals', M.MT_IVS.join(' ')], ['now', a.k >= 0 ? T.show((a.h ? M.MT_NOTES2 : M.MT_NOTES)[a.k]) : 'rest']]; } },
  ...Object.fromEntries([...M.TEXTURES, ...M.DEVICES].map(x => [x.key, { text: `${x.name}: ${x.sub}. Màu đỏ là giai điệu đang vang, màu xanh lam là các bè khác.`, facts: () => [['voices', `${x.voices.length}`], ['notes', `${x.roll.notes.length}`]] }])),
  ...Object.fromEntries(M.HEMIOLA.map(h => [h.key, { text: `${h.name}: ${h.sub}. Các khối cao hơn là được nhấn.`, facts: () => [['notes', `${h.cells.length}${h.cells2 ? ` against ${h.cells2.length}` : ''}`], ['span', "hai ô nhịp 3/4"]] }])),
  ...Object.fromEntries(M.IRREG.map(g => [g.key, { text: `${g.name}: ${g.sub}. Trên: các phách; dưới: cách chia của chúng.`, facts: () => [['beats', g.beats.map(b => +b.toFixed(2)).join(' + ') + ' eighths'], ['divisions', `${g.divs.length}`]] }])),
};
