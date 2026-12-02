// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Chords and spellings come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T, rn, spell } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const kn = k => T.keyName(k);
// a four-voice score: soprano and alto on the treble staff, tenor and bass on the bass staff, numerals under
const satb = (chords, nums, { key, d = 'h', label, bpm = 66, marks = [] } = {}) => score({
  key, play: true, bpm, label, under: nums,
  staves: [{ clef: 'treble', voices: [0, 1].map(v => ({ notes: chords.map((c, i) => c[v] + d + (marks[i]?.[v] ?? '')).join(' '), stem: v ? 'down' : 'up' })) },
    { clef: 'bass', voices: [2, 3].map(v => ({ notes: chords.map((c, i) => c[v] + d + (marks[i]?.[v] ?? '')).join(' '), stem: v === 2 ? 'up' : 'down' })) }],
});
// chords in one staff, one per half note: pairs of applied chord and target
const pairs = (k, nums, { clef = 'treble', label, oct = 4 } = {}) => score({
  clef, key: k, play: true, bpm: 72, label, under: nums,
  notes: nums.map(n => M.tok(T.roman(k, n).notes.map(x => T.note({ ...T.parse(x), oct: T.parse(x).oct - T.parse(T.roman(k, n).notes[0]).oct + oct })), 'h')).join(' '),
});

const { G_PHRASE } = M;
const G_PLAIN = G_PHRASE.satb.map(c => c.map(n => (n === 'C#5' ? 'C5' : n)));
const LAD = M.LADDER;

export const PAGES = [
  {
    kicker: "Chương 7", title: "Chức năng thứ cấp", sub: "át phụ và hợp âm cảm âm phụ, và cách viết chúng",
    body: `
      <p class="lede">Một hợp âm không phải chủ có thể được làm cho nghe, trong chốc lát, như một chủ. Bạn làm điều đó bằng cách đặt át của chính nó phía trước nó, mượn từ giọng của hợp âm ấy.</p>
      <p>Hình này chơi một câu nhạc trong C trưởng. Hợp âm thứ ba của nó, D–F♯–A–C, không thuộc giọng: F♯ là chromatic. Nó là hợp âm bảy át của G, nên nó kéo về G như V7 kéo về I, và trong khoảnh khắc ấy G nghe như nhà. Rồi câu nhạc trở lại C.</p>
      ${satb(M.OPEN.satb, M.OPEN.nums, { label: "C trưởng: I, IV, V sáu-năm của V, V, I bốn bè, bè trầm đi lên F, F thăng, G" })}
      <p>Đây là <b>chuyển chủ tạm (tonicization)</b>, và hợp âm làm điều đó có một <b>chức năng phụ</b>: một <b>át phụ</b> (át ứng dụng, V/x hoặc V7/x) hoặc một <b>hợp âm cảm âm phụ</b> (vii°/x, vii°7/x hoặc viiø7/x). Số La Mã sau dấu gạch chéo gọi tên hợp âm được chuyển chủ: V<sup>6</sup><sub>5</sub>/V đọc là “năm-sáu-năm của năm”.</p>
      <p>Chương này nói về cách viết các hợp âm phụ trong mọi giọng, nghe và tìm chúng trong âm nhạc, phân biệt một lần chuyển chủ tạm với một lần chuyển giọng, và viết chúng cho bốn bè.</p>`,
    cam: { target: [ST.open + 0.2, -0.9, 0.6], az: -3, el: 10, dist: 50 }, lit: 'applied', look: { lt: 0 }, scene: 'open',
    fig: "Một át ứng dụng và đích của nó",
  },
  {
    kicker: '7.1', title: "Chuyển chủ tạm", sub: "một chủ tạm thời, tạo bằng một bậc âm giai bị biến đổi",
    body: `
      <p class="lede">Giọng bắt đầu và kết thúc một tác phẩm là giọng <b>chủ</b> (chính) của nó. Các hợp âm khác có thể được làm cho nghe như thể chúng là chủ tạm thời: quá trình đó là <b>chuyển chủ tạm (tonicization)</b>.</p>
      <p>Để G nghe như một chủ khi đang ở C trưởng, âm nhạc cần cảm âm của G, F♯, thay cho F. Bậc âm giai bị biến đổi đó (${deg(4)} nâng lên thành ♯${deg(4)}) được ghi bằng một dấu hóa trong bản nhạc, và đó là điều bạn thấy và nghe đầu tiên. Trong hình, F trượt lên F♯ và G dâng lên như chủ tạm thời.</p>
      <p>Chuyển chủ tạm là <b>cục bộ và ngắn ngủi</b>: nó kéo dài một hai hợp âm, không có kết rõ ràng trong giọng mới, và giọng chính không đổi. Âm nhạc vẫn ở C trưởng, và phần phân tích vẫn ở C, với các số La Mã có gạch chéo đánh dấu các hợp âm mượn.</p>
      <p>So sánh hai câu nhạc trong ${kn('G')}. Câu đầu thuộc giọng: I, IV, ii, V. Ở câu thứ hai, một nốt đổi, C thành C♯, và ii thành V/V: kết nửa ở V nay nghe như một sự đến đích nhỏ trên một chủ.</p>
      ${listen(M.prog(G_PLAIN), { bpm: 66, text: "Thuộc giọng: I IV ii V" })}
      ${satb(G_PHRASE.satb, G_PHRASE.nums, { key: 'G', label: "G trưởng: I, IV, V của V, V bốn bè, soprano đi lên B, C, C thăng, D" })}`,
    cam: { target: [ST.tonic + 0.2, 0.9, 0], az: -4, el: 22, dist: 26 }, lit: 'tmp', look: { lt: 0 }, scene: 'tonic',
    fig: "F thành F♯; G thành một chủ",
  },
  {
    kicker: '7.1', title: "Các át phụ", sub: "V/x và V7/x: át của một hợp âm ba trưởng hoặc thứ",
    body: `
      <p class="lede">Cách phổ biến nhất để chuyển chủ một hợp âm là đặt át của chính nó phía trước: một <b>át phụ</b> (<b>secondary dominant</b>, hay <b>át ứng dụng</b>). V/V (“năm của năm”) là át của át.</p>
      <p>Trong C trưởng, V là G–B–D. Át của chính nó là D–F♯–A (V/V), hoặc khi có nốt bảy là D–F♯–A–C (V7/V). Nó giải quyết đến V đúng như V giải quyết đến I, dùng sức mạnh của tiến trình át-đến-chủ để khẳng định một chủ mới, tạm thời.</p>
      <p>V là hợp âm được chuyển chủ nhiều nhất, nhưng <b>bất kỳ hợp âm ba trưởng hoặc thứ nào</b> cũng có thể: V/ii giải quyết đến ii, V/IV đến IV, V/vi đến vi. Một hợp âm ba giảm không thể là chủ, dù chỉ trong chốc lát, nên vii° trong giọng trưởng (và ii° trong giọng thứ) không bao giờ được chuyển chủ. Hình này đi qua năm đích trong C trưởng, với V7 của mỗi đích phía trên nó.</p>
      ${tbl(['target', 'V/x', 'V7/x'], LAD.map(l => [`${rn(l.t)} (${spell(M.KEY, l.t)})`, `${rn('V/' + l.t)}: ${spell(M.KEY, 'V/' + l.t)}`, `${rn('V7/' + l.t)}: ${spell(M.KEY, 'V7/' + l.t)}`]))}
      ${pairs(M.KEY, LAD.flatMap(l => [`V7/${l.t}`, l.t]), { label: "C trưởng: mỗi hợp âm bảy át ứng dụng được theo sau bởi đích của nó, ii, iii, IV, V, vi" })}
      <p>V/IV trong giọng trưởng chính là hợp âm ba chủ; chỉ nốt bảy (B♭ trong C) làm nó nghe như hợp âm ứng dụng. Các át phụ gần như luôn cần dấu hóa, và chúng xuất hiện dưới dạng hợp âm ba hoặc hợp âm bảy át, ở bất kỳ thể đảo nào phù hợp ngữ cảnh: V<sup>6</sup>/V, V<sup>6</sup><sub>5</sub>/V, V<sup>4</sup><sub>2</sub>/IV.</p>`,
    cam: { target: [ST.ladder, -0.2, 0], az: 0, el: 6, dist: 66 }, lit: 'diatonic', look: { lt: 0 }, scene: 'ladder',
    fig: "Mỗi đích và át của nó",
  },
  {
    kicker: '7.1', title: "Viết các át phụ", sub: "lên một quãng năm, một hợp âm ba trưởng, một quãng bảy thứ",
    body: `
      <p class="lede">Để viết V7/x: tìm gốc của hợp âm đích x, đi lên một quãng năm đúng, và xây một hợp âm bảy át ở đó (một hợp âm ba trưởng và một quãng bảy thứ). Để các dấu hóa rơi vào chỗ chúng phải ở.</p>
      <ol>
        <li>Tìm đích: trong ${kn("Eb")}, V là ${spell("Eb", 'V')}.</li>
        <li>Đi lên một quãng năm đúng từ gốc của nó: ${sh(T.roman("Eb", 'V').notes[0])} → ${sh(T.roman("Eb", 'V7/V').notes[0])}.</li>
        <li>Xây một hợp âm ba trưởng và một quãng bảy thứ: ${spell("Eb", 'V7/V')}.</li>
      </ol>
      <p>Có hai kiểu biến đổi:</p>
      <ul>
        <li>Quãng ba của hợp âm là <b>cảm âm tạm thời</b>, thấp hơn gốc của đích một bán cung. Nó thường là một nốt được nâng: một dấu thăng, hoặc một <b>dấu hoàn</b> trong giọng có dấu giáng (A♮ trong V7/V của E♭ trưởng, B♮ trong V7/vi).</li>
        <li>Nốt bảy đôi khi cần một nốt hạ: V7/IV trong C là ${spell('C', 'V7/IV')}, với B♭ (một dấu giáng, hoặc một dấu hoàn trong giọng có dấu thăng).</li>
      </ul>
      ${pairs("Eb", ['V7/V', 'V', 'V7/vi', 'vi', 'V7/ii', 'ii'], { label: "E giáng trưởng: V7 của V đến V, V7 của vi đến vi, V7 của ii đến ii, với các dấu hoàn và dấu giáng" })}
      <p>Trong giọng thứ, các đích là hợp âm ba trưởng và thứ III, iv, V, VI và VII (ii° là hợp âm giảm). Trong ${kn('g')}: ${['V7/III', 'V7/iv', 'V7/VI'].map(n => `${rn(n)} = ${spell('g', n)}`).join('; ')}.</p>
      <p>Các thể đảo theo bè trầm: với cảm âm tạm thời ở bè trầm là V<sup>6</sup>/x hoặc V<sup>6</sup><sub>5</sub>/x; với nốt bảy ở bè trầm là V<sup>4</sup><sub>2</sub>/x.</p>`,
    cam: { target: [ST.ladder + 2, 0.4, 0], az: -2, el: 6, dist: 52 }, lit: 'vx', look: { lt: 0 }, scene: 'ladder',
    fig: "V7/x, được viết trên mỗi đích",
  },
  {
    kicker: '7.1', title: "Chuyển chủ tạm hay chuyển giọng?", sub: "nghe và tìm các át phụ",
    body: `
      <p class="lede">Một lần chuyển chủ tạm là thoáng qua: một hai hợp âm, và không có kết rõ ràng trong giọng mới. Khi một giọng mới được xác nhận bằng một kết và âm nhạc ở lại đó, giọng đã đổi: đó là <b>chuyển giọng (modulation)</b>.</p>
      <p>Hai hàng của hình bắt đầu giống nhau. Ở hàng đầu, G được chuyển chủ trong hai hợp âm và câu nhạc khép lại bằng một kết trong C: giọng không hề đổi. Ở hàng thứ hai, âm nhạc ổn định ở G và xác nhận nó bằng một kết hoàn toàn đủ trong G.</p>
      ${listen(M.prog(M.MODUL.tonic.nums.map((n, i) => M.voiced(M.MODUL.tonic.keys[i], n)), 'q'), { bpm: 84, text: "Chuyển chủ tạm: trở về C" })}
      ${listen(M.prog(M.MODUL.modul.nums.map((n, i) => M.voiced(M.MODUL.modul.keys[i], n)), 'q'), { bpm: 84, text: "Chuyển giọng: một kết trong G" })}
      <p>Tìm một át phụ:</p>
      <ul>
        <li><b>Trong bản nhạc</b>, tìm các dấu hóa không có trong hóa biểu (và không phải ${deg(6)} và ${deg(7)} nâng của giọng thứ). Một dấu thăng hoặc dấu hoàn đi lên theo bán cung thường là một cảm âm tạm thời; tìm hợp âm mà nó dẫn tới.</li>
        <li><b>Bằng tai</b>, nghe một nốt chromatic kéo lên theo bán cung, thường ở bè trầm (♯${deg(4)} → ${deg(5)} dưới V<sup>6</sup>/V → V), và một hợp âm trưởng ở chỗ mong đợi một hợp âm thứ (ii thành V/V, iii thành V/vi).</li>
        <li>Rồi gọi tên đích: hợp âm mà hợp âm ứng dụng giải quyết đến. Hợp âm phụ là V hoặc V7 của nó.</li>
      </ul>`,
    cam: { target: [ST.modul, -0.3, 0], az: 0, el: 6, dist: 62 }, lit: 'tonicrow', look: { lt: 0 }, scene: 'modul',
    fig: "Hai hợp âm trong G, hoặc phần còn lại của bản nhạc",
  },
  {
    kicker: '7.2', title: "Viết bè cho các át phụ", sub: "cảm âm tạm thời đi lên; nốt bảy đi xuống",
    body: `
      <p class="lede">Một át phụ được viết bè như bất kỳ át nào: mọi quy tắc nhân đôi và nối bè của V và V7 đều áp dụng, tính từ hợp âm mà nó chuyển chủ.</p>
      <ul>
        <li><b>Cảm âm tạm thời</b> (quãng ba của V/x) giải quyết <b>đi lên một bán cung</b> đến gốc của đích, và <b>không bao giờ được nhân đôi</b>.</li>
        <li><b>Nốt bảy của hợp âm</b> V7/x giải quyết <b>đi xuống theo bậc</b>.</li>
        <li>Như với V7 → I, một V7/x đầy đủ giải quyết đến một đích không đầy đủ (gốc ba lần, bỏ quãng năm), và một V7/x không đầy đủ (bỏ quãng năm, gốc nhân đôi) đến một đích đầy đủ.</li>
        <li>Tránh quãng năm và quãng tám song song, như mọi khi. Giữ nốt chromatic ở bè đã có dạng tự nhiên (F ở một bè, F♯ ở cùng bè đó ngay sau), thay vì để F và F♯ rơi vào các bè khác nhau của hai hợp âm liền kề (một đối quan hệ chéo, cross relation).</li>
      </ul>
      ${satb(M.SATB72.satb, M.SATB72.nums, { label: "C trưởng: I, V7 của V, V, I bốn bè; F thăng đi lên G, C đi xuống B", marks: [[], ['~', '!', '', ''], ['~', '!', '', '']] })}
      <p>Trong hình, mỗi bè là một đường qua cao độ. Nốt F♯ của alto (màu đỏ) đi lên một bán cung đến G; nốt C của soprano, nốt bảy (màu xanh), đi xuống B. Các bè khác lấy những nốt gần nhất.</p>`,
    cam: { target: [ST.satb, 2.4, 0], az: -4, el: 8, dist: 50 }, lit: 'lt72', look: { lt: 0 }, scene: 'satb',
    fig: "V7/V → V bốn bè",
  },
  {
    kicker: '7.2', title: "Ngụ ý một át phụ", sub: "một bè trầm dưới ♯4̂ → 5̂",
    body: `
      <p class="lede">Khi bạn viết một bè trầm dưới một giai điệu cho trước, hai đường nhạc ngụ ý các hợp âm. Một cao độ chromatic trong giai điệu có thể ngụ ý một lần chuyển chủ tạm.</p>
      <p>Phổ biến nhất: ♯${deg(4)} đi lên ${deg(5)}. F♯ lên G trong C trưởng là cảm âm của G đi đến chủ của nó, nên nó ngụ ý V/V (hoặc V7/V) đi đến V. Hãy phối F♯ với bè trầm ở D (V/V ở thể gốc), đừng bao giờ để F♯ cũng ở bè trầm: điều đó sẽ nhân đôi cảm âm tạm thời.</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.BASS72.sop.map((n, i) => n + 'q' + (i === 4 ? '!' : '')).join(' ') }] }, { clef: 'bass', voices: [{ notes: M.BASS72.bass.map(n => n + 'q').join(' ') }] }],
        time: '3/4', under: M.BASS72.nums, play: true, bpm: 76, label: "C trưởng, soprano E D C A F thăng G trên bè trầm C B C F D G: I, V6, I, IV, V của V, V" })}
      <p>Cùng ý tưởng cũng áp dụng cho bè trầm: một bè trầm ${deg(4)}, ♯${deg(4)}, ${deg(5)} (F, F♯, G) đặt cảm âm tạm thời ở bè trầm, V<sup>6</sup>/V hoặc V<sup>6</sup><sub>5</sub>/V, như trong câu nhạc mở đầu của chương này. Các nốt chromatic khác chỉ về các đích khác: ♯${deg(1)} → ${deg(2)} ngụ ý V/ii, ♯${deg(5)} → ${deg(6)} ngụ ý V/vi, và ♭${deg(7)} → ${deg(6)} là nốt bảy của V7/IV.</p>
      <p>Hãy ghi nhãn các hòa âm ngụ ý bằng số La Mã và số Ả Rập, viết dấu gạch chéo cho hợp âm ứng dụng (V/V, V<sup>6</sup>/V).</p>`,
    cam: { target: [ST.bass, 2.4, 0], az: -4, el: 8, dist: 50 }, lit: 'sharp4', look: { lt: 0 }, scene: 'bass',
    fig: "♯4̂ → 5̂ trên bè trầm",
  },
  {
    kicker: '7.3', title: "Các hợp âm cảm âm phụ", sub: "vii°/x, vii°7/x và viiø7/x",
    body: `
      <p class="lede">Một hợp âm cũng có thể được chuyển chủ bằng hợp âm cảm âm của chính nó: một <b>hợp âm cảm âm</b> <b>phụ</b> (ứng dụng), còn gọi là hợp âm bảy giảm phụ. Gốc của nó là cảm âm của hợp âm được chuyển chủ.</p>
      <p>vii°7/V trong C trưởng chuyển chủ G: gốc của nó là cảm âm F♯ của G (♯${deg(4)} của C), và nó chồng ba quãng ba thứ, ${spell(M.KEY, 'viio7/V')}. vii°7/ii chuyển chủ ii (D thứ) và được xây trên C♯, ♯${deg(1)}.</p>
      <ul>
        <li><b>Giảm hoàn toàn</b> (vii°7/x, ba quãng ba thứ) có thể chuyển chủ <b>bất kỳ</b> hợp âm ba trưởng hoặc thứ nào.</li>
        <li><b>Nửa giảm</b> (viiø7/x, một quãng ba trưởng ở trên cùng) chỉ xuất hiện tự nhiên trong điệu trưởng, nên nó chỉ có thể chuyển chủ các hợp âm ba <b>trưởng</b>: viiø7/V (${spell(M.KEY, 'viiø7/V')}) và viiø7/IV, không bao giờ viiø7/ii.</li>
        <li>Hợp âm ba, vii°/x, được dùng như vii° thuộc giọng: chỉ ở <b>thể đảo một</b>, vii°<sup>6</sup>/x. Các hợp âm bảy có thể ở bất kỳ thể đảo nào mà ngữ cảnh cần.</li>
      </ul>
      ${pairs(M.KEY, ['viio7/V', 'V', 'viiø7/V', 'V', 'viio6/ii', 'ii'], { label: "C trưởng: vii bảy giảm của V đến V, vii bảy nửa giảm của V đến V, vii sáu giảm của ii đến ii" })}
      <p>Bằng tai, một hợp âm bảy giảm có âm thanh căng, đối xứng: mọi quãng ba đều cùng cỡ. Hãy nghe sự căng thẳng ấy được giải quyết đến một hợp âm ba trưởng hoặc thứ có gốc cao hơn gốc của hợp âm một bán cung.</p>`,
    cam: { target: [ST.lt - 2.6, 1.2, 0], az: -4, el: 14, dist: 44 }, lit: 'dim7', look: { lt: 0 }, scene: 'lt',
    fig: "Ba quãng ba thứ trên F♯",
  },
  {
    kicker: '7.3', title: "Viết các hợp âm cảm âm phụ", sub: "đi xuống một bán cung, rồi chồng các quãng ba",
    body: `
      <p class="lede">Để viết vii°7/x: tìm gốc của đích, đi xuống một quãng hai thứ đến cảm âm của nó, và chồng ba quãng ba thứ. Với viiø7/x, làm quãng ba cuối thành quãng ba trưởng.</p>
      <p>Cảm âm luôn thấp hơn gốc của đích một bán cung, viết bằng chữ cái kế bên dưới: với E♭ cảm âm là D (không phải C♯). Quãng bảy giảm phía trên nó khi đó là một quãng ba thứ trên quãng năm, thường là một nốt giáng: E♭ trong vii°7/V của C, D♭ trong vii°7/IV.</p>
      ${tbl(['target', 'vii°7/x', "viiø7/x (chỉ các đích trưởng)"], LAD.map(l => [rn(l.t), spell(M.KEY, 'viio7/' + l.t), l.tgt.quality === 'M' ? spell(M.KEY, 'viiø7/' + l.t) : '—']))}
      <p>Trong ${kn(M.MINOR)}, dạng giảm hoàn toàn dùng được cho mọi đích: ${M.minorTargets(M.MINOR).map(n => `${rn('viio7/' + n)} = ${spell(M.MINOR, 'viio7/' + n)}`).join('; ')}.</p>
      ${pairs(M.MINOR, ['viio7/iv', 'iv', 'viio7/V', 'V'], { label: "A thứ: vii bảy giảm của iv đến iv, vii bảy giảm của V đến V", oct: 4 })}
      <p>Hình giờ mang vii°7/x trên mỗi đích. Nó chung ba nốt với V7/x: vii°7/V (F♯ A C E♭) là V7/V (D F♯ A C) không có gốc, thêm E♭ ở trên cùng. Cả hai dẫn đến cùng một đích qua cùng một cảm âm tạm thời.</p>`,
    cam: { target: [ST.ladder + 2, 0.4, 0], az: 2, el: 6, dist: 52 }, lit: 'viix', look: { lt: 1 }, scene: 'ladder',
    fig: "vii°7/x, được viết trên mỗi đích",
  },
  {
    kicker: '7.4', title: "Viết bè cho các hợp âm cảm âm phụ", sub: "mọi bè đi theo bậc",
    body: `
      <p class="lede">Hãy viết bè cho các hợp âm cảm âm phụ như bạn làm với vii° và vii°7 thuộc giọng, tính từ đích: cùng các cách nhân đôi và giải quyết áp dụng.</p>
      <ul>
        <li>Gốc, tức <b>cảm âm tạm thời</b>, đi lên một bán cung đến gốc của đích. Đừng nhân đôi nó.</li>
        <li><b>Nốt bảy</b> giải quyết <b>đi xuống theo bậc</b> (trong vii°7/V của C, E♭ xuống D).</li>
        <li>Quãng năm thường đi xuống theo bậc; quãng ba có thể đi lên hoặc xuống (ở đây A đi xuống G, nên cảm âm của C, B, không bị nhân đôi trong V).</li>
        <li>vii°<sup>6</sup>/x, hợp âm ba, nhân đôi quãng ba của nó (bè trầm), như vii°<sup>6</sup> vẫn làm.</li>
      </ul>
      ${satb(M.SATB74.satb, M.SATB74.nums, { label: "C trưởng: IV, vii bảy giảm của V, V, I bốn bè; F thăng đi lên G, E giáng đi xuống D", marks: [[], ['', '', '~', '!'], ['', '', '~', '!']] })}
      <p>Trong hình, mọi bè của vii°7/V đi theo bậc đến V: F♯ (bè trầm) lên G, E♭ (tenor) xuống D, C (soprano) xuống B, A (alto) xuống G.</p>`,
    cam: { target: [ST.ltvl, 2.4, 0], az: -4, el: 8, dist: 50 }, lit: 'lt74', look: { lt: 0 }, scene: 'ltvl',
    fig: "vii°7/V → V bốn bè",
  },
  {
    kicker: '7.4', title: "Các lỗi với hợp âm phụ", sub: "nốt có khuynh hướng chưa giải quyết, nhân đôi, song song",
    body: `
      <p class="lede">Hầu hết lỗi với hợp âm ứng dụng đến từ việc quên rằng các nốt biến đổi của chúng là nốt có khuynh hướng.</p>
      <ul>
        <li><b>Cảm âm tạm thời không đi lên</b> (ở đây F♯ đi xuống D), hoặc bị nhân đôi.</li>
        <li><b>Nốt bảy không đi xuống</b>: nó nhảy quãng hoặc đi lên (ở đây E♭ nhảy lên G).</li>
        <li><b>Quãng năm hoặc quãng tám song song</b>, đặc biệt khi V/x và đích của nó đều ở thể gốc, gốc cách nhau một quãng năm.</li>
        <li><b>Viết sai tên nốt</b>: cảm âm bị viết đồng âm khác tên (G♭ thay vì F♯) hoặc hợp âm được xây trên sai nốt.</li>
      </ul>
      ${satb(M.ERRORS.wrong, M.ERRORS.nums, { d: 'w', label: "Sai: vii bảy giảm của V đến V với nốt bảy nhảy lên và cảm âm đi xuống", marks: [['', '', '!', '!'], ['', '', '!', '!']] })}
      ${satb(M.ERRORS.right, M.ERRORS.nums, { d: 'w', label: "Đúng: nốt bảy đi xuống D và cảm âm đi lên G", marks: [['', '', '~', '!'], ['', '', '~', '!']] })}
      <p>Hai phiên bản trên dùng cùng các hợp âm. Trong kỳ thi, hãy kiểm tra từng hợp âm ứng dụng: cảm âm của nó có thấp hơn gốc của hợp âm kế một bán cung không, và nó có đi đến đó không? Nốt bảy của nó có đi bậc xuống không?</p>`,
    cam: { target: [ST.errors - 1.4, 2.4, 0], az: -2, el: 8, dist: 54 }, lit: 'wrong', look: { lt: 0 }, scene: 'errors',
    fig: "Đúng và sai",
  },
];

const ladderNum = s => M.LADDER[M.ladderAt(s).k];
export const PLATES = {
  prog: { text: "Một câu nhạc trong C trưởng chuyển chủ tạm V trong chốc lát: IV, rồi V⁶₅/V với F♯ ở bè trầm, rồi V. Bè trầm leo F, F♯, G theo bán cung.", facts: s => { const n = M.OPEN.nums[M.openAt(s).k]; return [['key', "C trưởng"], ['now', n ? rn(n) : 'rest'], ["nốt chromatic", 'F♯']]; } },
  applied: { text: "V⁶₅/V là hợp âm bảy át của G ở thể đảo một. Quãng ba của nó, F♯, là cảm âm của G; nốt bảy của nó, C, đi xuống B.", facts: () => [['notes', spell(M.KEY, 'V65/V')], ['bass', "F♯ (quãng ba)"], ["giải quyết về", `V: ${spell(M.KEY, 'V')}`]] },
  target: { text: "V, hợp âm được chuyển chủ. Được đứng trước bởi át của chính nó, nó nghe trong chốc lát như một chủ; hợp âm kế, I, đưa C trở lại.", facts: () => [['notes', spell(M.KEY, 'V')], ['quality', 'major']] },
  kbo: { text: "Mỗi hợp âm của câu nhạc trên bàn phím. Các phím của hợp âm ứng dụng màu đỏ, của đích màu xanh.", facts: s => { const n = M.OPEN.nums[M.openAt(s).k]; return [['chord', n ? rn(n) : 'rest'], ['keys', n ? M.OPEN.satb[M.openAt(s).k].map(x => T.show(x)).join(' ') : '–']]; } },
  kbt: { text: "C trưởng chỉ dùng các phím trắng. Một phím đen trong C trưởng là một nốt chromatic: một bậc âm giai bị biến đổi.", facts: () => [["C trưởng", T.keyScale(M.KEY).slice(0, 7).map(sh).join(' ')]] },
  ckey: { text: "Giọng chính: chủ mà bản nhạc bắt đầu và kết thúc. Chuyển chủ tạm không làm đổi nó.", facts: () => [['tonic', 'C'], ['signature', "không có dấu thăng hay giáng"]] },
  tmp: { text: "Khi F được nâng lên F♯, các nốt quanh G là của G trưởng, và G nghe như một chủ. F♯ là ♯4̂ trong C và là cảm âm trong G.", facts: s => [["bậc bị biến đổi", `${M.TON_ALTER.from} → ${sh(M.TON_ALTER.to + '4')}`], ["chủ tạm thời", M.TON_LOCAL], ['now', M.tonicAt(s).g > 0.5 ? "G được chuyển chủ" : "C trưởng"]] },
  diatonic: { text: "Bảy hợp âm ba của C trưởng. Năm trong số đó, các hợp âm trưởng và thứ, có thể được chuyển chủ; I đã là chủ, còn vii° là hợp âm giảm nên không thể.", facts: s => [["đích hiện tại", rn(ladderNum(s).t)], ['tonicizable', M.TARGETS.map(rn).join(' ')], ['not', "vii° (giảm)"]] },
  vx: { text: "V7/x: một hợp âm bảy át có gốc cao hơn gốc của đích một quãng năm đúng. Quãng ba của nó là cảm âm tạm thời (màu đỏ khi cần dấu hóa).", facts: s => { const l = ladderNum(s); return [['chord', rn('V7/' + l.t)], ['notes', spell(M.KEY, 'V7/' + l.t)], ["giải quyết về", `${rn(l.t)}: ${spell(M.KEY, l.t)}`]]; } },
  viix: { text: "vii°7/x: một hợp âm bảy giảm có gốc là cảm âm của đích, thấp hơn gốc của nó một bán cung.", facts: s => { const l = ladderNum(s); return [['chord', rn('viio7/' + l.t)], ['notes', spell(M.KEY, 'viio7/' + l.t)], ["giải quyết về", `${rn(l.t)}: ${spell(M.KEY, l.t)}`]]; } },
  tonicrow: { text: "Chuyển chủ tạm: V7/V và V trong C. G nghe như một chủ trong hai hợp âm, nhưng không có kết trong G; câu nhạc kết bằng V7–I trong C.", facts: () => [['key', "C trưởng suốt đoạn"], ['tonicized', "V (G)"], ['cadence', "trong C"]] },
  modrow: { text: "Chuyển giọng: sau V7/V, âm nhạc ở lại G và xác nhận nó bằng một kết hoàn toàn đủ trong G. Giọng đã đổi.", facts: () => [['from', "C trưởng"], ['to', "G trưởng"], ['cadence', "V7–I trong G"]] },
  satb72: { text: "I, V7/V, V, I bốn bè. V7/V đầy đủ giải quyết đến một V không đầy đủ (gốc ba lần), như một V7 đầy đủ giải quyết đến I.", facts: () => [['V7/V', spell(M.KEY, 'V7/V')], ["errors (vlErrors)", `${T.vlErrors(M.SATB72.satb, M.KEY).length}`]] },
  lt72: { text: "F♯, cảm âm tạm thời, đi lên một bán cung đến G, gốc của V. Đừng bao giờ nhân đôi nó.", facts: () => [['from', "F♯4 (alto)"], ['to', 'G4'], ['interval', T.interval('F#4', 'G4').long]] },
  sev72: { text: "C, nốt bảy của V7/V, đi xuống theo bậc đến B, quãng ba của V.", facts: () => [['from', "C5 (soprano)"], ['to', 'B4'], ['interval', T.interval('C5', 'B4').long]] },
  twovoice: { text: "Một soprano và một bè trầm ngụ ý I, V⁶, I, IV, V/V, V: một kết nửa trên một V được chuyển chủ.", facts: () => [['soprano', M.BASS72.sop.map(x => T.show(x)).join(' ')], ['bass', M.BASS72.bass.map(x => T.show(x)).join(' ')]] },
  sharp4: { text: "♯4̂ → 5̂: trong C trưởng, F♯ lên G. Giai điệu mượn cảm âm của G, ngụ ý V/V → V.", facts: () => [['♯4̂', 'F♯'], ['5̂', 'G'], ['implied', "V/V → V"]] },
  kblt: { text: "Hợp âm cảm âm ứng dụng trên bàn phím, rồi V. F♯ và E♭ đều nằm ngoài C trưởng.", facts: s => [['now', M.ltAt(s).half ? rn('viiø7/V') : rn('viio7/V')]] },
  stack: { text: "Ba nốt thấp, F♯ A C, là một hợp âm ba giảm: hai quãng ba thứ trên cảm âm của G.", facts: () => [['root', 'F♯'], ['thirds', "m3 + m3"], ["quãng ngoài", "quãng năm giảm"]] },
  dim7: { text: "vii°7/V: ba quãng ba thứ, F♯ A C E♭. Nốt bảy, E♭, là quãng bảy giảm trên gốc.", facts: () => [['notes', spell(M.KEY, 'viio7/V')], ['quality', "hợp âm bảy giảm hoàn toàn"], ['tonicizes', "V (trưởng) hoặc bất kỳ hợp âm ba thứ nào"]] },
  half7: { text: "viiø7/V: F♯ A C E, một quãng ba trưởng ở trên cùng. Các hợp âm ứng dụng nửa giảm chỉ chuyển chủ các hợp âm ba trưởng.", facts: () => [['notes', spell(M.KEY, 'viiø7/V')], ['quality', "hợp âm bảy nửa giảm"], ['tonicizes', "chỉ các hợp âm ba trưởng"]] },
  satb74: { text: "IV, vii°7/V, V, I bốn bè. Mọi bè của hợp âm ứng dụng đi theo bậc.", facts: () => [['vii°7/V', spell(M.KEY, 'viio7/V')], ["errors (vlErrors)", `${T.vlErrors(M.SATB74.satb, M.KEY).length}`]] },
  lt74: { text: "F♯, ở bè trầm, đi lên một bán cung đến G: cảm âm tạm thời đến gốc của V.", facts: () => [['from', 'F♯3'], ['to', 'G3']] },
  sev74: { text: "E♭, nốt bảy của vii°7/V, đi xuống một bán cung đến D, quãng năm của V.", facts: () => [['from', "E♭4 (tenor)"], ['to', 'D4'], ['interval', T.interval('Eb4', 'D4').long]] },
  right: { text: "Đúng: F♯ đi lên G, E♭ đi xuống D, C đi xuống B, A đi xuống G.", facts: () => [["âm dẫn", "F♯ → G"], ['seventh', "E♭ → D"]] },
  wrong: { text: "Sai: cảm âm tạm thời F♯ đi xuống một quãng ba đến D, và nốt bảy E♭ nhảy lên G. Cả hai nốt có khuynh hướng đều không được giải quyết.", facts: () => [["âm dẫn", "F♯ → D (lẽ ra phải lên G)"], ['seventh', "E♭ → G (lẽ ra phải xuống D)"]] },
};
