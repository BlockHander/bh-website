// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Notes, intervals and counts come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const q = s => s.split(' ').map(n => n + 'q').join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const SIG = k => { const n = T.count(k); return n ? `${Math.abs(n)} ${n > 0 ? 'sharp' : 'flat'}${Math.abs(n) > 1 ? 's' : ''}` : 'none'; };

export const PAGES = [
  {
    kicker: "Chương 1", title: "Nhạc lý cơ bản I", sub: "cao độ, âm giai trưởng và giọng, tiết tấu, nhịp và sắc thái biểu cảm",
    body: `
      <p class="lede">Âm nhạc là âm thanh được tổ chức theo hai chiều: cao độ (cao hay thấp) và thời gian (khi nào, và trong bao lâu). Ký âm ghi cả hai cùng lúc.</p>
      <p>Hình này chơi âm giai C trưởng. Mỗi nốt leo lên một bậc trên khuông nhạc trong khi phím tương ứng chìm xuống trên bàn phím: càng cao trên trang giấy thì cao độ càng cao, càng sang phải thì càng về sau trong thời gian.</p>
      ${score({ clef: 'treble', time: '4/4', notes: `${q(M.C_SCALE.slice(0, 4).join(' '))} | ${q(M.C_SCALE.slice(4).join(' '))}`, under: M.C_SCALE.map(n => sh(n)), play: true, bpm: 100, label: "Âm giai C trưởng, từ C4 đến C5, bằng các nốt đen" })}
      <p>Chương này trình bày những kiến thức nền tảng mà phần còn lại của khóa học dựa vào: đọc cao độ trên khuông nhạc, bán cung và nguyên cung, âm giai trưởng và hóa biểu, giá trị nốt, nhịp và ký hiệu nhịp, các mẫu tiết tấu, cùng các ký hiệu biểu cảm về tốc độ, cường độ và cách thể hiện nốt.</p>
      <p>Kỳ thi AP có khoảng một nửa là nghe: bạn nghe nhạc rồi nhận biết hoặc viết ra những gì mình nghe. Mọi ví dụ trong cuốn sách này đều phát được. Nhấn <b>Play</b>, và mở một phần phân tích trong hình để nghe nó.</p>`,
    cam: { target: [ST.keys + 0.4, 2.4, 0], az: -6, el: 16, dist: 54 }, lit: 'cscale', look: {}, scene: 'keys',
    fig: "Lên khuông nhạc, lên bàn phím",
  },
  {
    kicker: '1.1', title: "Cao độ và khuông nhạc", sub: "tên nốt theo chữ cái, khóa nhạc, khuông nhạc kép",
    body: `
      <p class="lede">Cao độ là một âm có tần số xác định. Trên khuông nhạc, vị trí của nó trên các dòng và khe cho biết cao độ, còn khóa nhạc cho biết mỗi dòng ứng với chữ cái nào.</p>
      <p>Cao độ dùng bảy tên chữ cái, <b>A B C D E F G</b>, rồi lặp lại. Khoảng cách từ một cao độ đến cao độ kế tiếp cùng tên là một <b>quãng tám</b>; âm cao hơn có tần số gấp đôi (A4 là ${M.A4_HZ} Hz, A5 là ${2 * M.A4_HZ} Hz).</p>
      <ul>
        <li><b>Khóa Sol</b> (khóa G): nét cuộn của nó vòng quanh dòng thứ hai, G4. Các dòng từ dưới lên: ${M.LINES.treble.map(sh).join(' ')}; các khe: ${M.SPACES.treble.map(sh).join(' ')}.</li>
        <li><b>Khóa Fa</b> (khóa F): hai chấm của nó kẹp dòng thứ tư, F3. Các dòng: ${M.LINES.bass.map(sh).join(' ')}; các khe: ${M.SPACES.bass.map(sh).join(' ')}.</li>
      </ul>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: q(M.LINES.treble.join(' ')) }] }], under: M.LINES.treble.map(sh), play: true, label: "Năm dòng của khuông khóa Sol: E G B D F" })}
      ${score({ staves: [{ clef: 'bass', voices: [{ notes: q(M.LINES.bass.join(' ')) }] }], under: M.LINES.bass.map(sh), play: true, label: "Năm dòng của khuông khóa Fa: G B D F A" })}
      <p>Các nốt nằm ngoài khuông nhạc được đặt trên những <b>dòng kẻ phụ</b> ngắn. Nốt Đô giữa, C4, nằm trên một dòng kẻ phụ bên dưới khuông khóa Sol hoặc một dòng kẻ phụ bên trên khuông khóa Fa: đó là cùng một cao độ, cùng một phím đàn. Hai khuông nhạc được nối bằng dấu ngoặc là <b>khuông nhạc kép</b> của nhạc piano.</p>
      <p>Hình này đưa một nốt đi lên khuông khóa Sol và xuống khuông khóa Fa. Nhãn của nó ghi tên theo hệ thống ký hiệu cao độ khoa học: chữ cái, dấu hóa nếu có, và số của quãng tám, số này tăng lên ở mỗi nốt C (B3 nằm ngay dưới C4).</p>`,
    cam: { target: [ST.clefs + 2.6, 0.6, 0], az: -4, el: 10, dist: 60 }, lit: 'walker', look: {}, scene: 'clefs',
    fig: "Một cao độ, hai khóa nhạc",
  },
  {
    kicker: '1.1', title: "Dấu hóa và các khóa Đô", sub: "dấu thăng, dấu giáng, dấu hoàn, đồng âm khác tên; khóa Đô alto và khóa Đô tenor",
    body: `
      <p class="lede">Dấu hóa nâng hoặc hạ cao độ của một nốt: <b>dấu thăng</b> (♯) nâng nó lên một bán cung, <b>dấu giáng</b> (♭) hạ nó xuống một bán cung, và <b>dấu hoàn</b> (♮) hủy cả hai.</p>
      <p>Dấu hóa được viết ở <b>bên trái</b> đầu nốt, trên cùng dòng hoặc khe, dù khi đọc ta nói nó sau tên nốt (F♯, B♭). Nó có hiệu lực với dòng hoặc khe đó cho đến vạch nhịp.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "F4q F#4q F#4q Fn4q | Bb4q B4q Bb4h", play: true, label: "F, F thăng, F thăng, F hoàn; B giáng, B hoàn, B giáng" })}
      <p><b>Các âm đồng âm khác tên</b> là một cao độ được viết theo hai cách: C♯ và D♭, F♯ và G♭, E♯ và F. Cách viết nào đúng tùy vào ngữ cảnh (giọng, âm giai, hợp âm).</p>
      <p><b>Các khóa Đô</b> lấy nốt Đô giữa làm trung tâm. <b>Khóa Đô alto</b> đặt C4 trên dòng giữa (nhạc cho viola); <b>khóa Đô tenor</b> đặt nó trên dòng thứ tư (các bè cello cao, bassoon và trombone). Trong hình, nốt tròn màu xanh trên khuông alto là Đô giữa, cùng cao độ với nốt C trên dòng kẻ phụ nằm giữa khuông khóa Sol và khóa Fa.</p>
      ${score({ clef: 'alto', notes: q(M.LINES.alto.join(' ')), under: M.LINES.alto.map(sh), play: true, timbre: 'strings', label: "Năm dòng của khuông alto: F A C E G" })}
      <p>Trong kỳ thi, các nốt được gọi tên bằng chữ cái (và dấu hóa) và đặt đúng quãng tám: viết giai điệu cao hơn một quãng tám là một cao độ khác.</p>`,
    cam: { target: [ST.clefs + 10.5, 3.2, 0], az: 4, el: 8, dist: 24 }, lit: 'alto', look: {}, scene: 'clefs',
    fig: "Nốt Đô giữa, trong ba khóa nhạc",
  },
  {
    kicker: '1.2', title: "Giá trị tiết tấu", sub: "nốt nhạc và dấu lặng, chấm dôi và dấu nối",
    body: `
      <p class="lede">Hình dạng của một nốt cho biết trường độ của nó. Mỗi giá trị bằng một nửa giá trị trước nó: một nốt tròn kéo dài bằng hai nốt trắng, bốn nốt đen, tám nốt móc đơn hoặc mười sáu nốt móc kép.</p>
      ${tbl(['note', "so với một nốt tròn", "phách trong nhịp 4/4"], M.VALUES.map(v => [v.name, v.n === 1 ? '1' : `1/${v.n}`, `${v.beats}`]))}
      <p>Nốt tròn có đầu rỗng; nốt trắng thêm đuôi; nốt đen có đầu đặc; nốt móc đơn thêm một móc, nốt móc kép thêm hai móc. Các móc của những nốt liền nhau nối thành <b>dấu nối móc</b>. Mỗi giá trị đều có một <b>dấu lặng</b> tương ứng, một khoảng im lặng cùng độ dài.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5w | C5h C5h | C5q C5q C5q C5q | C5e C5e C5e C5e C5e C5e C5e C5e", play: true, bpm: 72, label: "Mỗi ô nhịp một loại: nốt tròn, nốt trắng, nốt đen và nốt móc đơn" })}
      <p>Có hai cách để kéo dài một nốt:</p>
      <ul>
        <li><b>Dấu chấm dôi</b> thêm một nửa giá trị của chính nốt đó: nốt trắng chấm dôi là 2 + 1 = ${M.dotted('h')} phách; nốt đen chấm dôi là ${M.dotted('q')}. <b>Hai chấm dôi</b> thêm một nửa rồi thêm một phần tư: nốt trắng có hai chấm dôi là ${M.doubleDotted('h')} phách.</li>
        <li><b>Dấu nối</b> ghép hai nốt cùng cao độ thành một âm dài bằng cả hai, và có thể băng qua vạch nhịp, điều mà dấu chấm dôi không làm được.</li>
      </ul>
      ${score({ clef: 'treble', time: '3/4', notes: "G4h. | G4q. A4e B4q | C5h_ C5e B4e | A4h. ", play: true, bpm: 88, label: "Một nốt trắng chấm dôi, một nốt đen chấm dôi với nốt móc đơn, và một dấu nối" })}`,
    cam: { target: [ST.values - 1.0, 2.6, 0], az: -2, el: 6, dist: 50 }, lit: 'quarter', look: {}, scene: 'values',
    fig: "Một nốt tròn, được chia nhỏ",
  },
  {
    kicker: '1.3', title: "Bán cung và nguyên cung", sub: "những khoảng cách nhỏ nhất trong nhạc phương Tây",
    body: `
      <p class="lede"><b>Bán cung</b> (nửa cung) là khoảng cách nhỏ nhất giữa hai cao độ: từ một phím bất kỳ trên bàn phím đến phím liền kề, đen hay trắng. <b>Nguyên cung</b> (một cung) bằng hai bán cung.</p>
      <p>Hầu hết các phím trắng cạnh nhau có một phím đen ở giữa, nên chúng cách nhau một nguyên cung: C–D, F–G. Có hai cặp thì không: <b>E–F</b> và <b>B–C</b> là bán cung, không có phím đen ở giữa. Mỗi phím đen cách các phím trắng ở hai bên nó một bán cung.</p>
      ${score({ clef: 'treble', notes: "E4h F4h | B4h C5h | C4h D4h | F#4h G#4h", play: true, under: ['half', '', 'half', '', 'whole', '', 'whole', ''], label: "Bán cung E–F và B–C; nguyên cung C–D và F thăng–G thăng" })}
      <p>Hình này cho thấy từng quãng lần lượt: cung màu đỏ cho bán cung, màu xanh cho nguyên cung. Lưu ý E đến F♯ là một nguyên cung dù có dùng phím đen, vì bên trong nó có hai bán cung (E–F, F–F♯).</p>
      <p>Một bán cung có thể được viết bằng hai chữ cái khác nhau (E–F, gọi là <b>diatonic</b>) hoặc bằng một chữ cái cùng dấu hóa (F–F♯, <b>chromatic</b>). Cả hai nghe giống nhau.</p>`,
    cam: { target: [ST.steps + 0.5, 1.8, 0], az: -4, el: 26, dist: 30 }, lit: 'step', look: {}, scene: 'steps',
    fig: "Bán cung, nguyên cung",
  },
  {
    kicker: '1.4', title: "Âm giai trưởng", sub: "nguyên, nguyên, bán, nguyên, nguyên, nguyên, bán",
    body: `
      <p class="lede">Âm giai trưởng gồm tám nốt từ âm chủ lên đến quãng tám của nó, mỗi chữ cái dùng một lần, với các nguyên cung ở mọi nơi trừ giữa nốt thứ 3 và thứ 4 và giữa nốt thứ 7 và thứ 8.</p>
      ${tex(M.PATTERN.join('\\;'))}
      <p>Trên C, mẫu này rơi hoàn toàn vào các phím trắng. Bắt đầu trên bất kỳ nốt nào khác, ta cần dấu thăng hoặc dấu giáng để giữ các bán cung đúng chỗ. Hình này xây D trưởng: D–E là nguyên, E–F♯ nguyên (nên F phải được nâng lên), F♯–G bán, rồi G–A, A–B, B–C♯ nguyên (nên C phải được nâng lên), và C♯–D bán.</p>
      ${score({ clef: 'treble', notes: q(M.SCALE.join(' ')), under: M.PATTERN.map(w => w === 'H' ? 'half' : 'whole').concat(['']).map((w, i) => i ? M.PATTERN[i - 1] === 'H' ? 'H' : 'W' : ''), play: true, bpm: 120, label: "Âm giai D trưởng với các nguyên cung và bán cung của nó" })}
      <p>Để viết một âm giai trưởng trên âm chủ bất kỳ: viết bảy chữ cái theo thứ tự, rồi thêm dấu thăng hoặc dấu giáng cho đến khi mọi quãng khớp với mẫu. Mỗi chữ cái chỉ xuất hiện một lần, nên bạn không bao giờ trộn G♭ và G trong cùng một âm giai.</p>`,
    cam: { target: [ST.scale + 2.2, 2.0, -0.6], az: -4, el: 22, dist: 46 }, lit: 'pattern', look: {}, scene: 'scale',
    fig: "D trưởng, từng bước",
  },
  {
    kicker: '1.4', title: "Các bậc của âm giai", sub: "âm chủ, thượng âm, trung âm, hạ át, át âm, thượng trung âm, cảm âm",
    body: `
      <p class="lede">Mỗi nốt của một âm giai có một số và một tên cho vị trí của nó phía trên <b>âm chủ</b>, cao độ trung tâm mà âm nhạc quay về.</p>
      ${tbl(['degree', 'name', "trong D trưởng"], T.DEGREES.map((d, i) => [deg(i + 1), d, sh(M.SCALE[i])]))}
      <p>Các tên gọi mô tả vị trí của từng bậc. <b>Át âm</b> (${deg(5)}) cao hơn âm chủ một quãng năm, <b>hạ át</b> (${deg(4)}) thấp hơn nó một quãng năm; <b>trung âm</b> (${deg(3)}) nằm giữa đường từ âm chủ lên át âm và <b>thượng trung âm</b> (${deg(6)}) nằm giữa đường từ âm chủ xuống hạ át. <b>Cảm âm</b> (${deg(7)}) thấp hơn âm chủ một bán cung và hướng lên nó.</p>
      ${score({ clef: 'treble', notes: `${q(M.SCALE.slice(0, 7).join(' '))} D5h`, under: ['1', '2', '3', '4', '5', '6', '7', '1'], play: true, bpm: 100, label: "D trưởng với số bậc của âm giai" })}
      <p>Khi ${deg(7)} thấp hơn âm chủ một nguyên cung, như trong gam thứ tự nhiên (chương sau), nó được gọi là <b>âm hạ chủ (subtonic)</b>.</p>
      <p>Hãy nghe sức hút ấy: chơi âm giai và dừng lại ở ${deg(7)}. Cảm âm nghe chưa trọn vẹn cho đến khi âm chủ theo sau.</p>
      ${listen(`${q(M.SCALE.slice(0, 7).join(' '))} rh`, { bpm: 100, text: "Chơi, dừng ở cảm âm" })}`,
    cam: { target: [ST.scale + 2.2, 1.4, 0.2], az: 2, el: 26, dist: 40 }, lit: 'dscale', look: {}, scene: 'scale',
    fig: "Bảy bậc, một âm chủ",
  },
  {
    kicker: '1.5', title: "Giọng trưởng và hóa biểu", sub: "thứ tự các dấu thăng và giáng; vòng quãng năm",
    body: `
      <p class="lede">Nhạc xây trên một âm giai trưởng là <b>ở giọng đó</b>. Thay vì viết từng dấu thăng hay giáng mỗi lần, bản nhạc đặt chúng một lần, ở đầu mỗi khuông nhạc, thành <b>hóa biểu</b>.</p>
      <p>Dấu thăng luôn được thêm theo thứ tự <b>${T.SHARPS.join(' ')}</b>, và dấu giáng theo thứ tự ngược lại, <b>${T.FLATS.join(' ')}</b>. Một giọng có ba dấu thăng có ba dấu đầu: F♯, C♯, G♯.</p>
      ${score({ clef: 'treble', key: 'E', notes: q(T.scale('E4').join(' ')), play: true, bpm: 120, label: "E trưởng: bốn dấu thăng trong hóa biểu, và âm giai của nó" })}
      <p>Cách đọc một hóa biểu:</p>
      <ul>
        <li><b>Dấu thăng</b>: giọng trưởng cao hơn dấu thăng cuối cùng một bán cung. Dấu thăng cuối là G♯ → A trưởng (${SIG('A')}).</li>
        <li><b>Dấu giáng</b>: giọng trưởng là dấu giáng thứ hai tính từ cuối. Các dấu giáng B♭ E♭ A♭ → E♭ trưởng. Một dấu giáng là F trưởng.</li>
      </ul>
      <p>Các nốt thuộc giọng là <b>diatonic</b>; các nốt ngoài giọng, cần dấu hóa trong bản nhạc, là <b>chromatic</b>.</p>
      <p><b>Vòng quãng năm</b> sắp xếp các giọng sao cho mỗi giọng theo chiều kim đồng hồ cao hơn một quãng năm và có thêm một dấu thăng (hoặc bớt một dấu giáng). Các giọng cạnh nhau chung tất cả trừ một nốt; đó là mức độ gần gũi của chúng. Ở dưới cùng, F♯ và G♭ (sáu dấu thăng, sáu dấu giáng) là đồng âm khác tên: cùng một giọng trên đàn piano.</p>
      ${tbl(['sharps', ...[1, 2, 3, 4, 5, 6, 7].map(String)], [["giọng trưởng", ...[1, 2, 3, 4, 5, 6, 7].map(n => sh(T.fromCount(n)))]])}
      ${tbl(['flats', ...[1, 2, 3, 4, 5, 6, 7].map(String)], [["giọng trưởng", ...[1, 2, 3, 4, 5, 6, 7].map(n => sh(T.fromCount(-n)))]])}`,
    cam: { target: [ST.circle, 0.3, 0], az: 0, el: 4, dist: 48 }, lit: 'circle', look: {}, scene: 'circle',
    fig: "Vòng quãng năm",
  },
  {
    kicker: '1.6', title: "Chia phách đơn và chia phách ghép", sub: "một phách chia hai, một phách chia ba",
    body: `
      <p class="lede"><b>Phách</b> là nhịp đập mà bạn gõ chân theo. Các nhịp nhanh hơn chia nhỏ nó; các nhịp chậm hơn gom nhóm nó. Cùng nhau chúng tạo thành <b>nhịp</b> (meter): ba tốc độ nhịp đập cùng lúc, phần chia, phách và ô nhịp.</p>
      <ul>
        <li>Nhịp <b>đơn</b>: mỗi phách chia thành <b>hai</b>. Trong 2/4, phách là một nốt đen, chia thành hai nốt móc đơn.</li>
        <li>Nhịp <b>ghép</b>: mỗi phách chia thành <b>ba</b>. Trong 6/8, phách là một nốt đen chấm dôi, chia thành ba nốt móc đơn.</li>
      </ul>
      <p>Cả hai hàng của hình có cùng một phách (màu đỏ); chỉ có các phần chia khác nhau (màu xanh). Hãy đếm to: "one-and, two-and" so với "one-and-a, two-and-a".</p>
      ${score({ clef: 'treble', time: '2/4', notes: "C5e C5e G4e G4e | C5q G4q", play: true, bpm: 72, label: "Nhịp đơn hai: phách chia hai" })}
      ${score({ clef: 'treble', time: '6/8', notes: "C5e C5e C5e G4e G4e G4e | C5q. G4q.", play: true, bpm: 72, label: "Nhịp ghép hai: phách chia ba" })}
      <p>Trong kỳ thi, bạn nghe một đoạn trích và nói phách của nó chia hai hay chia ba. Hãy nghe vượt qua tiết tấu của giai điệu để nhận ra phần chia đều đặn bên dưới.</p>`,
    cam: { target: [ST.division, 0.6, 0], az: -2, el: 6, dist: 40 }, lit: 'compound', look: {}, scene: 'division',
    fig: "Hai trên một phách, ba trên một phách",
  },
  {
    kicker: '1.7', title: "Nhịp và ký hiệu nhịp", sub: "nhịp hai, nhịp ba, nhịp bốn; hai con số nghĩa là gì",
    body: `
      <p class="lede">Các phách gom thành ô nhịp, và phách đầu tiên của mỗi ô, <b>phách mạnh đầu ô (downbeat)</b>, là phách mạnh nhất. Hai phách mỗi ô là <b>nhịp hai (duple)</b>, ba phách là <b>nhịp ba (triple)</b>, bốn phách là <b>nhịp bốn (quadruple)</b>.</p>
      <p>Một loại nhịp có hai tên: đơn hay ghép (phách chia thế nào) và hai, ba hay bốn (các phách gom thế nào). 3/4 là nhịp đơn ba; 6/8 là nhịp ghép hai.</p>
      <p><b>Ký hiệu nhịp</b> mã hóa cả hai:</p>
      <ul>
        <li>Số trên là <b>2, 3 hoặc 4</b>: nhịp đơn, và nó đếm số phách. Số dưới là nốt được tính một phách (4 là nốt đen, 8 là nốt móc đơn, 2 là nốt trắng).</li>
        <li>Số trên là <b>6, 9 hoặc 12</b>: nhịp ghép. Chia cho ba để ra số phách (2, 3, 4). Số dưới là <i>phần chia</i>; một phách bằng ba phần chia, tức một nốt chấm dôi.</li>
      </ul>
      ${tbl(["ký hiệu nhịp", 'meter', "số phách mỗi ô nhịp", "phách"], M.METERS.map(m => [m.ts, `${m.kind} ${m.type}`, `${m.beats}`, m.kind === 'compound' ? (m.d === 8 ? "nốt đen chấm dôi" : m.d === 4 ? "nốt trắng chấm dôi" : "nốt móc đơn chấm dôi") : (m.d === 4 ? 'quarter' : m.d === 8 ? 'eighth' : 'half')]))}
      <p><b>C</b> (common time) nghĩa là 4/4; <b>cut time</b>, chữ C có gạch dọc, nghĩa là 2/2.</p>
      <p>Trong hình, chiều cao khối cho biết mỗi phách mạnh đến đâu: phách đầu ô mạnh nhất, và trong 4/4 phách 3 mạnh hơn phách 2 và 4 một chút.</p>
      ${score({ clef: 'treble', time: '3/4', notes: "C5q> G4q G4q | C5q> G4q G4q", play: true, bpm: 100, label: "Nhịp ba-bốn: mạnh, nhẹ, nhẹ" })}`,
    cam: { target: [ST.meter - 0.6, 0.8, 0], az: -2, el: 8, dist: 38 }, lit: 'meter', look: {}, scene: 'meter',
    fig: "Phách mạnh và phách nhẹ",
  },
  {
    kicker: '1.8', title: "Các mẫu tiết tấu", sub: "lấp đầy một phách; cách nối móc cho thấy phách; swing",
    body: `
      <p class="lede">Một phách chỉ có thể được lấp đầy theo vài cách. Hãy học chúng bằng mắt và tai, và việc đọc, viết tiết tấu trở thành việc nhận ra các mẫu.</p>
      <p>Trong nhịp đơn, với phách là nốt đen: một nốt đen; hai nốt móc đơn; bốn nốt móc kép; một nốt móc đơn và hai nốt móc kép (hoặc hai nốt móc kép và một nốt móc đơn); và <b>tiết tấu chấm dôi</b>, một nốt móc đơn chấm dôi và một nốt móc kép (dài, ngắn).</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q C5e C5e C5s C5s C5s C5s C5e. C5s | C5e C5s C5s C5s C5s C5e C5s C5e. C5q", play: true, bpm: 72, label: "Các mẫu phách trong nhịp đơn" })}
      <p>Trong nhịp ghép, với phách là nốt đen chấm dôi: một nốt đen chấm dôi; nốt đen và nốt móc đơn; nốt móc đơn và nốt đen; ba nốt móc đơn; và một nốt móc đơn chấm dôi, nốt móc kép và nốt móc đơn.</p>
      ${score({ clef: 'treble', time: '6/8', notes: "C5q. C5q C5e | C5e C5q C5e C5e C5e | C5e. C5s C5e C5q.", play: true, bpm: 66, label: "Các mẫu phách trong nhịp ghép" })}
      <p>Khi viết tiết tấu, hãy nối móc và gom nhóm sao cho thấy được mọi phách: nối móc trong một phách, không băng qua phách, và không bao giờ băng qua giữa ô nhịp 4/4 (phách 2 và 3).</p>
      <p><b>Swing</b> là một phong cách trình diễn lệch khỏi ký âm: hai nốt móc đơn viết đều được chơi dài-ngắn, nốt thứ hai đến muộn. Trong các hàng dưới của hình, cặp nốt viết là đều còn cặp swing gần với hai phần ba và một phần ba của phách.</p>
      ${listen('C5e C5e C5e C5e C5e C5e C5e C5e', { bpm: 120, text: "Các nốt móc đơn đều" })} ${listen('C5q3 C5e3 C5q3 C5e3 C5q3 C5e3 C5q3 C5e3', { bpm: 120, text: "Các nốt móc đơn swing" })}`,
    cam: { target: [ST.patterns, 0.6, 0], az: -2, el: 6, dist: 40 }, lit: 'beats8', look: {}, scene: 'patterns',
    fig: "Các cách lấp đầy một phách",
  },
  {
    kicker: '1.9', title: "Tốc độ (tempo)", sub: "thuật ngữ tiếng Ý, chỉ số máy đếm nhịp, thay đổi tốc độ",
    body: `
      <p class="lede">Tempo là tốc độ của phách. Nó được ghi bằng một từ, một con số metronome, hoặc cả hai, thường ở đầu một tác phẩm hoặc một đoạn.</p>
      ${tbl(['speed', 'terms'], M.TEMPOS.map(t => [t.group, t.terms.map(x => `<i>${x}</i>`).join(', ')]))}
      <p><b>Chỉ số metronome</b> nêu nốt được tính phách và số phách mỗi phút: “nốt đen = 88” là 88 phách một phút. Hình này đếm ba chỉ số trong cùng ${M.RUN.tempo} giây: ${M.TEMPO_SHOW.map(t => `${M.tempoBeats(t.bpm)} phách ở ${t.bpm}`).join(', ')}.</p>
      <p>Các thay đổi về tempo:</p>
      <ul>${M.CHANGES.map(([it, en]) => `<li><i>${it}</i>: ${en}</li>`).join('')}</ul>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q D5q E5q F5q | G5h G5h", play: true, bpm: 52, label: "Một giai điệu ở tempo chậm" })}
      ${listen('C5q D5q E5q F5q G5h G5h', { bpm: 152, text: "Cũng giai điệu đó ở allegro" })}`,
    cam: { target: [ST.tempo - 1.2, 0.4, 0], az: -2, el: 6, dist: 40 }, lit: 'andante', look: {}, scene: 'tempo',
    fig: "Ba tempo, mười hai giây",
  },
  {
    kicker: '1.10', title: "Cường độ và cách thể hiện nốt", sub: "to nhỏ ra sao; mỗi nốt bắt đầu và kết thúc thế nào",
    body: `
      <p class="lede"><b>Cường độ (dynamics)</b> cho biết to hay nhỏ, luôn tương đối so với phần nhạc xung quanh.</p>
      ${tbl(['mark', "Tiếng Ý", 'meaning'], M.DYNAMICS.map(([m, it, en]) => [`<b><i>${m}</i></b>`, `<i>${it}</i>`, en]))}
      <ul>
        <li>Thay đổi dần dần: <i>crescendo</i> (to dần) và <i>decrescendo</i> hoặc <i>diminuendo</i> (nhỏ dần), viết bằng chữ, viết tắt (<i>cresc.</i>, <i>dim.</i>) hoặc dấu nhấn hình chữ V (&lt; &gt;).</li>
        <li>Thay đổi đột ngột: <i>subito</i> ("đột ngột"), như trong <i>subito p</i>. <b>Cường độ bậc thang (terraced dynamics)</b> nhảy giữa các đoạn to và nhỏ mà không thay đổi dần, như trong nhiều bản nhạc Baroque.</li>
        <li>Một <b>nhấn cường độ</b> trên một nốt: <i>sf</i> hoặc <i>sfz</i> (<i>sforzando</i>).</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', notes: "{pp} C5q D5q E5q F5q | {f} G5q A5q G5q F5q | {p} E5w", play: true, bpm: 96, label: "Một câu nhạc ghi pianissimo, rồi forte, rồi piano" })}
      <p><b>Cách thể hiện nốt (articulation)</b> là cách một nốt bắt đầu (lúc vào) và kết thúc, và các nốt liền nhau được nối với nhau chặt đến đâu: <b>dấu luyến</b> hoặc <b>legato</b> nối chúng mượt mà; chấm <b>staccato</b> làm chúng ngắn và rời; vạch <b>tenuto</b> giữ mỗi nốt đủ giá trị; <b>dấu nhấn</b> (&gt;) và <b>marcato</b> (^) mạnh hơn bắt đầu chúng mạnh hơn. <b>Tremolo</b> là sự lặp lại nhanh một cao độ.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "C5q' D5q' E5q' F5q' | G5q> F5q> E5q- D5q- | C5w", play: true, bpm: 100, label: "Các nốt đen staccato, có dấu nhấn và tenuto" })}
      <p>Trong hình, độ rộng của mỗi khối là thời gian nốt vang lên và chiều cao là độ mạnh khi nó bắt đầu.</p>`,
    cam: { target: [ST.dynamics, 1.0, 0], az: -2, el: 6, dist: 46 }, lit: 'dyn', look: {}, scene: 'dynamics',
    fig: "To, nhỏ, và cách các nốt bắt đầu",
  },
];

const f1 = x => x.toFixed(1);
export const PLATES = {
  keyboard: { text: "Mỗi phím là một cao độ. Phím trắng là bảy tên chữ cái; mỗi phím đen nằm giữa hai phím trắng cách nhau một nguyên cung và được gọi theo cả hai tên (C♯ hoặc D♭). Mẫu hai phím đen và ba phím đen lặp lại mỗi quãng tám.", facts: () => [["số phím mỗi quãng tám", "12 (7 trắng, 5 đen)"], ['shown', "C3 đến C6"]] },
  staff: { text: "Năm dòng và bốn khe. Mỗi dòng và khe là một bậc của âm giai; khóa nhạc cố định chữ cái nằm ở đâu.", facts: () => [['lines', '5'], ['spaces', '4'], ['clef', "khóa Sol (khóa G)"]] },
  cscale: { text: "C trưởng chỉ dùng các phím trắng. Các bán cung của nó rơi vào nơi các phím trắng không có phím đen ở giữa: E–F và B–C.", facts: s => { const a = M.openAt(s); return [['now', a.k >= 0 ? T.show(M.C_SCALE[a.k]) : 'rest'], ['frequency', a.k >= 0 ? `${f1(T.freq(M.C_SCALE[a.k]))} Hz` : '–']]; } },
  treble: { text: "Khóa Sol, hay khóa G, là một chữ G cách điệu có nét cuộn vòng quanh dòng mà nó đặt tên: G4, nốt G trên Đô giữa. Dùng cho các giọng và nhạc cụ cao hơn (soprano, violin, sáo, tay phải của piano).", facts: () => [['names', "G4 (dòng thứ hai)"], ['lines', M.LINES.treble.map(sh).join(' ')]] },
  bass: { text: "Khóa Fa, hay khóa F, là một chữ F cách điệu có hai chấm kẹp F3, nốt F dưới Đô giữa. Dùng cho các giọng và nhạc cụ thấp hơn (bass, cello, tuba, tay trái của piano).", facts: () => [['names', "F3 (dòng thứ tư)"], ['lines', M.LINES.bass.map(sh).join(' ')]] },
  alto: { text: "Khóa Đô (khóa C) đánh dấu Đô giữa ở nơi hai nét cong của nó gặp nhau. Là khóa alto, nó nằm trên dòng giữa, khóa của viola; dời lên dòng thứ tư thì là khóa tenor.", facts: () => [["alto: dòng giữa", 'C4'], ["tenor: dòng thứ tư", 'C4'], ["các dòng của khóa alto", M.LINES.alto.map(sh).join(' ')]] },
  walker: { text: "Một cao độ, đọc theo ba cách: vị trí trên khuông nhạc, tên theo hệ thống ký hiệu cao độ khoa học (chữ cái, dấu hóa, quãng tám), và tần số. Số quãng tám tăng lên ở mỗi nốt C.", facts: s => { const a = M.walkAt(s); return [['note', T.show(a.n)], ['frequency', `${f1(M.hz(a.n))} Hz`], ['staff', T.parse(a.n).dia >= T.parse('C4').dia && a.k < 5 ? 'treble' : 'bass']]; } },
  kb11: { text: "Cũng cao độ đó dưới dạng một phím đàn. Đô giữa nằm gần giữa bàn phím piano; đó là C4.", facts: () => [["Đô giữa", `C4, ${f1(T.freq('C4'))} Hz`], ['A4', `${M.A4_HZ} Hz`]] },
  ...Object.fromEntries(M.VALUES.map(v => [v.d === 'w' ? 'whole' : v.d === 'h' ? 'half' : v.d === 'q' ? 'quarter' : v.d === 'e' ? 'eighth' : 'sixteenth',
    { text: `${v.name} kéo dài ${v.n === 1 ? "bốn phách nốt đen" : `1/${v.n} của một nốt tròn`}. Dấu lặng của nó là một khoảng im lặng cùng độ dài.`, facts: () => [["trong một nốt tròn", `${v.n}`], ["phách (phách là nốt đen)", `${v.beats}`], ['dotted', `${v.beats * 1.5} beats`]] }])),
  kb13: { text: "Mười hai bán cung tạo thành một quãng tám. Giữa E và F, và giữa B và C, không có phím đen: những phím trắng ấy cách nhau một bán cung.", facts: () => [["nửa cung trong một quãng tám", '12'], ["bán cung giữa các phím trắng", "E–F, B–C"]] },
  step: { text: "Bán cung: từ một phím đến phím liền kề. Nguyên cung: hai bán cung, bỏ qua một phím.", facts: s => { const p = M.STEPS[M.stepAt(s).k]; return [['from', T.show(p.a)], ['to', T.show(p.b)], ["nửa cung", `${M.semis(p.a, p.b)}`], ['so', `một cung ${p.kind}`]]; } },
  kb14: { text: "D trưởng cần hai phím đen, F♯ và C♯, để giữ các bán cung giữa bậc 3–4 và 7–8.", facts: () => [['sharps', "F♯, C♯"]] },
  dscale: { text: "D trưởng: mỗi chữ cái một lần, từ D đến D, với mẫu cung của âm giai trưởng. Hai dấu thăng của nó là hóa biểu.", facts: s => { const a = M.scaleAt(s); return [['note', T.show(M.SCALE[a.k])], ['degree', `${a.k % 7 + 1} (${T.DEGREES[a.k % 7]})`]]; } },
  pattern: { text: "Các cung của âm giai trưởng: W W H W W W H. Bán cung giữa bậc 3 và 4, và giữa 7 và 8.", facts: () => [['pattern', M.PATTERN.join(' ')], ["nửa cung", `${M.PATTERN.filter(x => x === 'H').length}`], ["cung", `${M.PATTERN.filter(x => x === 'W').length}`]] },
  circle: { text: "Theo chiều kim đồng hồ, mỗi giọng cao hơn giọng trước một quãng năm đúng và thêm một dấu thăng; ngược chiều kim đồng hồ, thấp hơn một quãng năm, thêm một dấu giáng. Các giọng kề nhau khác nhau một dấu hóa.", facts: s => { const k = M.CIRCLE[M.circleAt(s).k]; return [['key', T.keyName(k)], ['signature', SIG(k)], ["lên một quãng năm", T.keyName(M.CIRCLE[(M.CIRCLE.indexOf(k) + 1) % 12])]]; } },
  sig: { text: "Hóa biểu liệt kê các dấu thăng theo thứ tự F C G D A E B, hoặc các dấu giáng theo thứ tự B E A D G C F, trên các dòng và khe nơi chúng nằm trong khóa nhạc.", facts: s => { const k = M.CIRCLE[M.circleAt(s).k]; return [['key', T.keyName(k)], ['accidentals', T.signature(k).map(a => sh(a + '4')).join(' ') || 'none']]; } },
  simple: { text: "Nhịp đơn: phách chia thành hai phần bằng nhau. 2/4, 3/4, 4/4.", facts: () => [['example', '2/4'], ['beat', 'quarter'], ['division', "hai nốt móc đơn"]] },
  compound: { text: "Nhịp ghép: phách chia thành ba. Phách là một nốt chấm dôi. 6/8, 9/8, 12/8.", facts: () => [['example', '6/8'], ['beat', "nốt đen chấm dôi"], ['division', "ba nốt móc đơn"]] },
  meter: { text: "Nhịp: phần chia, phách và ô nhịp đập cùng nhau. Phách đầu ô mạnh nhất.", facts: s => { const m = M.meterAt(s).m; return [["ký hiệu nhịp", m.ts], ['meter', `${m.kind} ${m.type}`], ['beats', `${m.beats}`]]; } },
  beats8: { text: "Bốn cách phổ biến lấp đầy một phách nốt đen. Mỗi cách cộng lại bằng một phách.", facts: () => M.PATTERNS.simple.slice(0, 4).map(p => [p.map(v => (v.endsWith('.') ? 'dotted ' : '') + M.VALUES.find(x => x.d === v[0]).name).join(' + '), `${M.patternLen(p)} beat`]) },
  swing: { text: "Swing: các nốt móc đơn viết đều, chơi dài-ngắn. Tỉ lệ chính xác tùy phong cách và tempo.", facts: () => [['written', "½ + ½ phách"], ["swing (khoảng)", "⅔ + ⅓ phách"]] },
  ...Object.fromEntries(M.TEMPO_SHOW.map(t => [t.it, { text: `${t.it[0].toUpperCase() + t.it.slice(1)} ở nốt đen = ${t.bpm}: ${t.bpm} phách một phút, cứ ${(60 / t.bpm).toFixed(2)} giây một phách.`, facts: () => [["nhịp mỗi phút", `${t.bpm}`], [`phách trong ${M.RUN.tempo} giây`, `${M.tempoBeats(t.bpm)}`]] }])),
  dyn: { text: "Cường độ theo thời gian: pianissimo, crescendo lên fortissimo, piano đột ngột (subito), và diminuendo trở lại pianissimo. Chiều cao là tương đối, không phải đề-xi-ben.", facts: s => [['now', M.dynWord(M.U(s, 'dynamics'))]] },
  artic: { text: "Cách thể hiện nốt tạo hình cho từng nốt: legato nối liền, tenuto giữ đủ độ dài, staccato rút ngắn, accent và marcato nhấn mạnh hơn.", facts: () => M.ARTIC.map(a => [a.name, a.len >= 0.95 ? "đủ độ dài" : a.len < 0.5 ? 'short' : "hơi tách rời"]) },
};
