// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Scales, steps, altered degrees, cadences and letters come from model.js (and ../theory.js); every score is
// drawn by ../score.js and plays. The examples are written for this book.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen, parseVoice } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const q = ns => ns.map(n => n + 'q').join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const N = M.NAME;
// a scale with its altered degrees marked red (the ! mark)
const marked = (tonic, m) => { const alt = new Set(M.altered(m).map(a => a.deg)); return T.scale(tonic, m).map((n, i) => `${n}w${alt.has(i % 7 + 1) ? '!' : ''}`).join(' '); };
const altWords = m => M.altered(m).map(a => `${a.dir > 0 ? 'raised' : 'lowered'} ${deg(a.deg)}`).join(' and ');
// phrases on a grand staff: melody over bass, the chords under each half-note onset, letters and cadences over the phrase
function phrases(ks, label, { bpm = 100 } = {}) {
  const mel = ks.map(k => M.PHRASES[k].mel).join(' | '), bass = ks.map(k => M.PHRASES[k].bass).join(' | '), ls = M.letters(ks);
  const on = src => { let t = 0; return parseVoice(src).filter(e => !e.bar).map(e => { const o = t; t += e.dur; return o; }); };
  const cols = [...new Set([...on(mel), ...on(bass)])].sort((a, b) => a - b), P = M.PHRASE_LEN;
  const chords = ks.flatMap(k => M.PHRASES[k].chords);
  const under = cols.map(t => t % 2 === 0 ? chords[t / 2] : '');
  const over = cols.map((t, i) => t % P === 0 ? ls[t / P] : (cols[i + 1] ?? Infinity) % P === 0 || i === cols.length - 1 ? M.cadence(ks[Math.floor(t / P)]) : '');
  return score({ key: M.KEY, time: '4/4', staves: [{ clef: 'treble', voices: [{ notes: mel }] }, { clef: 'bass', voices: [{ notes: bass }] }], under, over, play: true, bpm, label });
}

export const PAGES = [
  {
    kicker: "Chương 8", title: "Điệu thức và hình thức", sub: "bảy điệu thức; câu nhạc, đoạn nhạc và các phần của một bản nhạc",
    body: `
      <p class="lede">Chơi các phím trắng từ C đến C và bạn nghe một thang âm trưởng. Chơi cùng những phím ấy từ D đến D và bạn nghe một thứ khác: các nửa cung đã di chuyển, nên thang âm có hình dạng và âm thanh khác.</p>
      <p>Bảy thang âm đó, mỗi thang bắt đầu từ một phím trắng, là các <b>điệu thức</b>. Hình đưa chủ âm đi lên các phím trắng: các nửa cung (xanh lam) vẫn nằm giữa E–F và B–C, nhưng chúng rơi vào những bậc khác nhau của mỗi điệu thức.</p>
      ${score({ clef: 'treble', notes: q(M.whiteScale('ionian')), under: ['1', '2', '3', '4', '5', '6', '7', '8'], play: true, bpm: 120, label: "C đến C trên các phím trắng: C Ionian, thang âm trưởng" })}
      ${score({ clef: 'treble', notes: q(M.whiteScale('dorian')), under: ['1', '2', '3', '4', '5', '6', '7', '8'], play: true, bpm: 120, label: "D đến D trên các phím trắng: D Dorian" })}
      <p>Nửa sau của chương nói về <b>hình thức</b>: các câu nhạc liên hệ với nhau thế nào (các chữ a, a′, b), hai câu nhạc tạo thành một <b>đoạn nhạc</b> ra sao, và tên các phần của cả bản nhạc, từ phần dạo đầu đến coda.</p>
      <p>Kỳ thi hỏi về cả hai trong nhạc nghe và nhạc viết. Nhấn <b>Phát</b> ở mọi ví dụ, và mở một phần phân tích trong hình để nghe nó.</p>`,
    cam: { target: [ST.ladder - 0.6, 2.2, 0.6], az: -4, el: 20, dist: 66 }, lit: 'ladder', look: {}, scene: 'ladder',
    fig: "Bảy chủ âm, một bộ phím",
  },
  {
    kicker: '8.1', title: "Bảy điệu thức", sub: "Ionian, Dorian, Phrygian, Lydian, Mixolydian, Aeolian, Locrian",
    body: `
      <p class="lede"><b>Điệu thức</b> là thang âm bảy nốt có mẫu cung và nửa cung riêng. Bảy điệu thức là bảy cách bắt đầu thang âm các phím trắng.</p>
      ${tbl(['mode', "phím trắng", 'steps', 'third'], M.MODES.map(m => [N(m), `${M.WHITE[M.MODES.indexOf(m)]} to ${M.WHITE[M.MODES.indexOf(m)]}`, M.steps(M.whiteScale(m)).join(' '), M.family(m)]))}
      <p>Hai điệu thức quen thuộc: <b>Ionian</b> là thang âm trưởng và <b>Aeolian</b> là thứ tự nhiên. Mỗi điệu thức có đúng hai nửa cung; điều thay đổi là chúng rơi vào giữa những bậc nào.</p>
      <p>Hãy nghe các điệu thức phím trắng nối tiếp nhau:</p>
      <p>${M.MODES.map(m => listen(q(M.whiteScale(m)), { bpm: 150, text: N(m) })).join(' ')}</p>
      <p>Bất kỳ điệu thức nào cũng có thể bắt đầu trên bất kỳ cao độ nào. Một điệu thức trên chủ âm khác dùng các nốt của thang âm trưởng mà trong đó nó là cùng bậc: Dorian là thang âm từ ${deg(2)} của một giọng trưởng, nên G Dorian có các nốt của ${sh(M.parentMajor('G4', 'dorian') + '4')} trưởng (một dấu giáng), và E Mixolydian, thang âm từ ${deg(5)}, có các nốt của ${sh(M.parentMajor('E4', 'mixolydian') + '4')} trưởng.</p>
      ${score({ clef: 'treble', notes: q(M.modeScale('G4', 'dorian')), play: true, bpm: 120, label: "G Dorian: G A B giáng C D E F G" })}
      <p>Vì vậy riêng hóa biểu không gọi tên một điệu thức: một dấu giáng có thể là F trưởng, D thứ, G Dorian hoặc bất kỳ điệu nào khác. Chủ âm quyết định.</p>`,
    cam: { target: [ST.ladder - 0.2, 1.0, 2.6], az: 0, el: 34, dist: 50 }, lit: 'whitekeys', look: {}, scene: 'ladder',
    fig: "Chủ âm leo lên; các nửa cung giữ nguyên",
  },
  {
    kicker: '8.1', title: "Các điệu thức có quãng ba trưởng", sub: "Ionian, Lydian, Mixolydian, so với thang âm trưởng",
    body: `
      <p class="lede">Ba điệu thức có quãng ba trưởng phía trên chủ âm, nên nghe như trưởng. Mỗi điệu dễ học nhất như thang âm trưởng với nhiều nhất một bậc bị đổi.</p>
      ${tbl(['mode', "so với trưởng", `on ${sh(M.BRIGHT.tonic)}`], M.BRIGHT.modes.map(m => [N(m), M.altered(m).length ? altWords(m) : "như nhau", T.scale(M.BRIGHT.tonic, m).slice(0, 7).map(sh).join(' ')]))}
      <p><b>Lydian</b> nâng ${deg(4)}: từ chủ âm lên ${deg(4)} là một quãng bốn tăng, một âm thanh sáng, lơ lửng.</p>
      ${score({ clef: 'treble', notes: marked(M.BRIGHT.tonic, 'lydian'), play: true, bpm: 120, label: "C Lydian với bậc bốn nâng lên, F thăng, màu đỏ" })}
      <p><b>Mixolydian</b> hạ ${deg(7)}: không có âm dẫn, và hợp âm trên bậc bảy bị hạ (♭VII) thường đi thẳng về I, một âm thanh phổ biến trong nhạc dân gian và rock.</p>
      ${score({ clef: 'treble', notes: marked(M.BRIGHT.tonic, 'mixolydian'), play: true, bpm: 120, label: "C Mixolydian với bậc bảy hạ xuống, B giáng, màu đỏ" })}
      <p>Một giai điệu G Mixolydian: hãy nghe F♮ ở chỗ G trưởng sẽ có F♯.</p>
      ${score({ clef: 'treble', time: '4/4', notes: "G4q B4q D5q B4q | C5q E5q D5q B4q | A4q F4q! G4q A4q | F4q! D4q G4h", play: true, bpm: 104, label: "Một giai điệu G Mixolydian; các nốt F bình màu đỏ" })}
      <p>Trong hình, khuông nhạc trên là C trưởng và khuông dưới là điệu thức; bậc khác biệt màu đỏ, và nốt mà nó thay thế màu xanh lam.</p>`,
    cam: { target: [ST.bright - 0.8, 1.0, 0], az: -2, el: 6, dist: 62 }, lit: 'brightMode', look: {}, scene: 'bright',
    fig: "Lydian và Mixolydian so với trưởng",
  },
  {
    kicker: '8.1', title: "Các điệu thức có quãng ba thứ", sub: "Aeolian, Dorian, Phrygian, Locrian, so với thứ tự nhiên",
    body: `
      <p class="lede">Bốn điệu thức có quãng ba thứ phía trên chủ âm và nghe như thứ. So mỗi điệu với thang âm thứ tự nhiên (Aeolian) trên cùng chủ âm.</p>
      ${tbl(['mode', "so với thứ tự nhiên", `on ${sh(M.DARK.tonic)}`], M.DARK.modes.map(m => [N(m), M.altered(m).length ? altWords(m) : "như nhau", T.scale(M.DARK.tonic, m).slice(0, 7).map(sh).join(' ')]))}
      <p><b>Dorian</b> nâng ${deg(6)}: một thang âm thứ có quãng sáu trưởng, sáng hơn thứ tự nhiên.</p>
      ${score({ clef: 'treble', notes: marked(M.DARK.tonic, 'dorian'), play: true, bpm: 120, label: "A Dorian với bậc sáu nâng lên, F thăng, màu đỏ" })}
      <p><b>Phrygian</b> hạ ${deg(2)}: một nửa cung ngay trên chủ âm, một âm thanh tối nghe thấy trong nhiều nhạc Tây Ban Nha và flamenco.</p>
      ${score({ clef: 'treble', notes: marked(M.DARK.tonic, 'phrygian'), play: true, bpm: 120, label: "A Phrygian với bậc hai hạ xuống, B giáng, màu đỏ" })}
      <p><b>Locrian</b> hạ cả ${deg(2)} và ${deg(5)}. Hợp âm ba chủ của nó là giảm, nên nó là điệu thức kém vững nhất và hiếm nhất trong âm nhạc thực tế.</p>
      ${score({ clef: 'treble', notes: marked(M.DARK.tonic, 'locrian'), play: true, bpm: 120, label: "A Locrian với bậc hai và bậc năm hạ xuống, B giáng và E giáng, màu đỏ" })}
      <p>Sắp từ sáng nhất đến tối nhất, mỗi điệu thức hạ thêm một bậc: ${M.BY_BRIGHT.map(N).join(', ')}.</p>`,
    cam: { target: [ST.dark - 0.8, 1.0, 0], az: -2, el: 6, dist: 62 }, lit: 'darkMode', look: {}, scene: 'dark',
    fig: "Dorian, Phrygian, Locrian so với thứ",
  },
  {
    kicker: '8.1', title: "Gọi tên điệu thức của một giai điệu", sub: "chủ âm, quãng ba, bậc đặc trưng",
    body: `
      <p class="lede">Để gọi tên điệu thức của một đoạn nhạc, nghe hay viết, hãy tìm ba điều theo thứ tự.</p>
      <ol>
        <li><b>Chủ âm.</b> Cao độ mà giai điệu lắng xuống: thường là nốt cuối, thường là nốt đầu, và là nốt nó luôn trở về.</li>
        <li><b>Quãng ba.</b> Quãng ba trưởng phía trên chủ âm nghĩa là Ionian, Lydian hoặc Mixolydian; quãng ba thứ là Aeolian, Dorian, Phrygian hoặc Locrian.</li>
        <li><b>Bậc đặc trưng.</b> So với giọng trưởng song song hoặc thứ tự nhiên: ${deg(4)} nâng lên là Lydian, ${deg(7)} hạ xuống là Mixolydian, ${deg(6)} nâng lên là Dorian, ${deg(2)} hạ xuống là Phrygian.</li>
      </ol>
      ${score({ clef: 'treble', time: '4/4', notes: M.FIND.notes.split(' ').map(t => t === '|' ? t : M.degOf(parseVoice(t)[0].notes[0], M.FIND.tonic) === 6 ? t + '!' : t).join(' '), under: M.FIND_NOTES.map(n => `${M.degOf(n, M.FIND.tonic)}`), play: true, bpm: 100, label: "Một giai điệu trên D với các nốt B bình màu đỏ" })}
      <p>Giai điệu này bắt đầu và kết thúc ở D, và D–F là quãng ba thứ: một điệu thức thứ. D thứ tự nhiên sẽ có B♭; ở đây mọi B đều là bình (đỏ), một ${deg(6)} nâng lên. Điệu thức là D ${N(M.FIND_MODE[0])}.</p>
      <p>Hãy để ý hóa biểu: nhạc điệu thức thường được viết với hóa biểu của thang âm trưởng mà các nốt của nó thuộc về, hoặc với hóa biểu trưởng hay thứ thông thường của chủ âm cộng dấu hóa bất thường. Dù cách nào, chủ âm và các bậc quyết định, không phải hóa biểu.</p>
      ${score({ clef: 'treble', key: 'F', time: '3/4', notes: "G4q A4q Bb4q | D5h C5q | Bb4q A4q F4q | G4h.", play: true, bpm: 96, label: "Một giai điệu có một dấu giáng xoay quanh G: G Dorian" })}
      <p>Một dấu giáng, nhưng giai điệu xoay quanh G và kết ở đó, với B♭ (quãng ba thứ) và E♮ (${deg(6)} nâng lên so với G thứ): G Dorian.</p>`,
    cam: { target: [ST.find + 0.4, 1.6, 0], az: -2, el: 6, dist: 70 }, lit: 'melody', look: {}, scene: 'find',
    fig: "Tìm âm kết, rồi nốt đặc trưng",
  },
  {
    kicker: '8.2', title: "Các câu nhạc và chữ cái của chúng", sub: "a a, a a′, a b",
    body: `
      <p class="lede"><b>Câu nhạc</b> là một ý nhạc kết thúc bằng một chỗ kết. Các câu nghe giống nhau làm âm nhạc thống nhất và dễ nhớ; các câu khác nhau mang lại sự đa dạng và tương phản.</p>
      <p>Các câu nhạc được so sánh theo giai điệu và đánh nhãn bằng chữ thường:</p>
      <ul>
        <li><b>a a</b>: một câu và sự lặp lại nguyên văn của nó.</li>
        <li><b>a a′</b> (“a phẩy”): một câu và một lần lặp có biến đổi, thường cùng phần mở đầu với phần kết đổi khác.</li>
        <li><b>a b</b>: hai câu tương phản về giai điệu.</li>
      </ul>
      ${phrases(M.ROW.slice(0, 2), "Câu a, rồi a phẩy: cùng ô nhịp đầu, một phần kết mới")}
      ${phrases(M.ROW.slice(2), "Câu b, rồi lại a")}
      <p>Bốn câu trong hình được ghi chữ ${M.ROW_L.map(l => `<i>${l}</i>`).join(' ')}. Câu 2 bắt đầu như câu 1 nhưng kết khác, nên là <i>a′</i>; câu 3 có giai điệu mới, <i>b</i>; câu 4 lặp lại y hệt câu 1, nên lại là <i>a</i>.</p>
      <p>Chữ cái mô tả giai điệu. Hai câu có thể chung giai điệu nhưng kết bằng các chỗ kết khác nhau (a a′), hoặc chung chỗ kết mà vẫn là a b.</p>`,
    cam: { target: [ST.letters, 0.6, 0], az: -2, el: 6, dist: 84 }, lit: 'ph1', look: {}, scene: 'letters',
    fig: "a, a′, b, a",
  },
  {
    kicker: '8.2', title: "Đoạn nhạc", sub: "câu tiền và câu hậu",
    body: `
      <p class="lede">Hai câu nhạc có thể kết hợp thành một <b>đoạn nhạc</b>: câu đầu, <b>câu tiền</b>, kết bằng một chỗ kết chưa dứt; câu sau, <b>câu hậu</b>, đáp lại bằng một chỗ kết dứt khoát.</p>
      <p>Như câu hỏi và câu trả lời, câu tiền dừng trên một âm thanh chưa trọn, thường là <b>nửa kết</b> trên V, và câu hậu về nghỉ bằng một kết trọn, thường là <b>kết trọn hoàn hảo</b>.</p>
      ${phrases(M.PARALLEL, "Một đoạn nhạc trong C trưởng: câu tiền kết trên V, một nửa kết; câu hậu kết V7 về I, một kết trọn hoàn hảo")}
      <p>Ở đây câu tiền kết trên V (${M.PHRASES.a.chords.slice(-2).join('–')}): một ${M.CAD_NAME[M.cadence('a')]}. Câu hậu kết ${M.PHRASES.a2.chords.slice(-2).join('–')} với ${deg(1)} trong giai điệu: một ${M.CAD_NAME[M.cadence('a2')]}. Chỗ kết thứ hai mạnh hơn chỗ kết thứ nhất, nên hai câu tạo thành một đoạn nhạc.</p>
      <p>Phép thử là các chỗ kết. Nếu cả hai câu đều kết dứt khoát, hoặc câu sau kết yếu hơn câu đầu, hai câu không phải là một đoạn nhạc.</p>
      <p>Trong hình mỗi câu mang chỗ kết của nó: xanh lam cho chưa dứt, đỏ cho dứt khoát.</p>`,
    cam: { target: [ST.period, 4.0, 0], az: -2, el: 6, dist: 58 }, lit: 'parallel', look: {}, scene: 'period',
    fig: "Câu hỏi, rồi câu trả lời",
  },
  {
    kicker: '8.2', title: "Đoạn nhạc song song và tương phản", sub: "so sánh phần mở đầu",
    body: `
      <p class="lede">Một đoạn nhạc là <b>song song</b> khi hai câu của nó giống nhau về giai điệu, và <b>tương phản</b> khi chúng khác nhau về giai điệu.</p>
      <ul>
        <li>Trong <b>đoạn nhạc song song</b> câu hậu bắt đầu như câu tiền, rồi đổi để đạt chỗ kết mạnh hơn: <i>a a′</i>.</li>
        <li>Trong <b>đoạn nhạc tương phản</b> câu hậu có giai điệu khác: <i>a b</i>.</li>
      </ul>
      ${phrases(M.CONTRAST, "Một đoạn nhạc tương phản: câu hậu bắt đầu bằng giai điệu mới và kết bằng một kết trọn hoàn hảo")}
      <p>Câu hậu này bắt đầu trên A và đi xuống, trong khi câu tiền đi lên từ E đến C: một giai điệu mới, nên đoạn nhạc là ${M.periodKind(M.CONTRAST)}. Các chỗ kết của nó giống đoạn nhạc song song: ${M.cadence('a')}, rồi ${M.cadence('b')}.</p>
      <p>Hãy nghe ô nhịp đầu hoặc hai ô nhịp đầu của mỗi câu: nếu câu hậu bắt đầu bằng giai điệu của câu tiền, đoạn nhạc là song song. Phần kết sẽ khác nhau dù trong trường hợp nào, vì các chỗ kết phải khác.</p>`,
    cam: { target: [ST.period, -0.6, 0], az: -2, el: 6, dist: 70 }, lit: 'contrasting', look: {}, scene: 'period',
    fig: "Song song ở trên, tương phản ở dưới",
  },
  {
    kicker: '8.2', title: "Nhóm câu và đoạn nhạc kép", sub: "khi các câu thuộc về nhau nhưng không phải một đoạn nhạc",
    body: `
      <p class="lede">Không phải cặp hay bộ câu nhạc nào cũng là đoạn nhạc. Các nhóm lớn hơn được gọi tên bằng cùng một phép thử, độ mạnh của các chỗ kết.</p>
      <ul>
        <li><b>Nhóm câu</b> là ba hay nhiều câu thuộc về nhau nhưng không ghép đôi thành câu tiền và câu hậu: thường là vài chỗ kết chưa dứt trước một chỗ kết dứt khoát ở cuối.</li>
        <li><b>Đoạn nhạc kép</b> là bốn câu thành hai cặp, trong đó chỗ kết ở câu thứ hai yếu hơn chỗ kết ở câu thứ tư: toàn thể là một đoạn nhạc làm từ hai nửa gồm hai câu.</li>
        <li>Hai câu cùng kết dứt khoát là một <b>cặp câu</b>, không phải đoạn nhạc: câu đầu không đặt câu hỏi.</li>
      </ul>
      ${phrases(M.GROUP, "Ba câu nhạc: nửa kết, nửa kết, kết trọn hoàn hảo")}
      <p>Ba câu này kết bằng ${M.GROUP.map(k => M.cadence(k)).join(', ')}: hai chỗ kết chưa dứt, rồi một chỗ kết dứt khoát. Chúng được ghi chữ ${M.GROUP_L.map(l => `<i>${l}</i>`).join(' ')}, và cùng nhau tạo thành một nhóm câu.</p>
      <p>Các sách giáo khoa khác nhau về một số tên gọi này; kỳ thi yêu cầu bạn nhận biết đoạn nhạc (song song và tương phản) và các chữ a, a′, b.</p>`,
    cam: { target: [ST.group, 0.6, 0], az: -2, el: 6, dist: 74 }, lit: 'group', look: {}, scene: 'group',
    fig: "Ba câu nhạc, một kết luận",
  },
  {
    kicker: '8.3', title: "Các phần của một bài hát", sub: "dạo đầu, đoạn lời, điệp khúc, refrain, khúc đệm, đoạn cầu",
    body: `
      <p class="lede">Các bản nhạc dài hơn được xây từ các phần, và những phần phổ biến có tên riêng. Trong kỳ thi, các tên này chỉ cho bạn một vị trí trong đoạn trích (“trong đoạn cầu…”); bạn sẽ không bị yêu cầu tự đánh nhãn các phần.</p>
      <ul>
        <li><b>Dạo đầu</b>: đoạn mở đầu trước chất liệu chính, xác lập giọng, tốc độ và tâm trạng.</li>
        <li><b>Đoạn lời</b>: một phần có nhạc trở lại với lời mới mỗi lần.</li>
        <li><b>Điệp khúc</b>: một phần trở lại với cùng nhạc và cùng lời, thường là ý chính của bài hát.</li>
        <li><b>Refrain</b>: một hai dòng lời và nhạc trở lại ở cuối mỗi đoạn lời; từ này cũng dùng cho cả một điệp khúc.</li>
        <li><b>Khúc đệm</b>: một đoạn giữa các phần chính, thường là nhạc cụ.</li>
        <li><b>Đoạn cầu</b>: một phần tương phản, thường nghe một lần, dẫn trở lại chất liệu quen thuộc.</li>
      </ul>
      ${score({ clef: 'treble', time: '4/4', key: 'G', notes: "D4q G4q G4q A4q | B4q A4q G4q E4q | D4q E4q G4q A4q | B4h A4h | B4q D5q D5q B4q | G4w", over: ['verse', ...Array(13).fill(''), 'refrain'], play: true, bpm: 104, label: "Một đoạn lời kết bằng một refrain dài hai ô nhịp" })}
      <p>Bài hát trong hình có ${M.count(M.SONG, 'verse')} đoạn lời, ${M.count(M.SONG, 'chorus')} điệp khúc (xanh lam: phần trở lại), một khúc đệm, một đoạn cầu và một coda, tổng cộng ${M.bars(M.SONG)} ô nhịp; khối đỏ là phần đang phát.</p>`,
    cam: { target: [ST.form, 2.0, 0], az: -2, el: 6, dist: 82 }, lit: 'song', look: {}, scene: 'form',
    fig: "Một bài hát, từng phần một",
  },
  {
    kicker: '8.3', title: "Coda và codetta", sub: "phần kết của một phần và của cả bản nhạc",
    body: `
      <p class="lede">Hai phần khép mọi thứ lại. <b>Coda</b> (tiếng Ý, “cái đuôi”) kết thúc cả bản nhạc hoặc một chương; <b>codetta</b> (“cái đuôi nhỏ”) kết thúc một phần bên trong nó.</p>
      <ul>
        <li><b>Codetta</b> đến sau chỗ kết cuối của một phần và xác nhận nó, thường bằng cách lặp lại chỗ kết hoặc giữ chủ âm, trước phần kế tiếp hoặc một đoạn lặp.</li>
        <li><b>Coda</b> đến sau phần chính cuối cùng và chỗ kết cấu trúc cuối của bản nhạc. Nó có thể là vài hợp âm hoặc một đoạn dài, nhưng không thêm phần chính mới.</li>
      </ul>
      ${score({ key: M.KEY, time: '4/4', staves: [{ clef: 'treble', voices: [{ notes: `${M.PHRASES.a2.mel} | B4h C5h | B4h C5h | C5w` }] }, { clef: 'bass', voices: [{ notes: `${M.PHRASES.a2.bass} | G2h C3h | G2h C3h | C3w` }] }],
        under: ['I', '', '', '', 'V7', '', 'I', 'V', 'I', 'V', 'I', 'I'], over: ['', '', '', '', '', '', 'PAC', 'codetta'], play: true, bpm: 100, label: "Một câu nhạc kết bằng kết trọn hoàn hảo, rồi một codetta lặp lại V về I" })}
      <p>Câu nhạc khép bằng một kết trọn hoàn hảo; ba ô nhịp sau đó không thêm gì mới, chỉ lặp lại V–I và lắng trên chủ âm: một codetta.</p>
      <p>Dòng thời gian phía dưới trong hình là một bản nhạc hai phần, ${M.PIECE.map(([n]) => n).join(', ')}: phần A đầu tiên kết bằng một codetta, và sự trở lại của A được theo sau bởi một coda, tổng cộng ${M.bars(M.PIECE)} ô nhịp.</p>`,
    cam: { target: [ST.form, -2.6, 0], az: -2, el: 6, dist: 74 }, lit: 'piece', look: {}, scene: 'form',
    fig: "Codetta kết thúc một phần; coda kết thúc cả bản nhạc",
  },
];

const cmp = key => s => { const a = M.cmpAt(s, key); return [['mode', `${sh(a.C.tonic)} ${N(a.m)}`], ["so với", M.refName(a.m)], ["khác ở", M.altText(a.m) || "không có bậc"], ['notes', T.scale(a.C.tonic, a.m).slice(0, 7).map(sh).join(' ')]]; };
const ph = (ks, ls) => () => [...ks.map((k, i) => [`câu nhạc ${i + 1} (${ls[i]})`, M.CAD_NAME[M.cadence(k)]])];
export const PLATES = {
  whitekeys: { text: "Các phím trắng có hai nửa cung ở những chỗ cố định, E–F và B–C. Bạn gọi phím nào là chủ âm thì các nửa cung ấy vẫn đứng yên, nên mỗi phím xuất phát cho một mẫu các bước khác: một điệu thức khác.", facts: () => [["nửa cung", "E–F, B–C"], ["phím trắng trong một quãng tám", '7']] },
  ladder: { text: "Tám phím trắng từ mỗi chủ âm: C Ionian, D Dorian, E Phrygian, F Lydian, G Mixolydian, A Aeolian, B Locrian. Các bước thay đổi vì các nửa cung rơi vào những bậc khác nhau.", facts: s => { const a = M.ladderAt(s); return [['mode', `${sh(a.sc[0])} ${N(a.m)}`], ['steps', M.steps(a.sc).join(' ')], ['third', a.m && M.family(a.m)]]; } },
  brightRef: { text: "C trưởng, mốc tham chiếu cho các điệu thức có quãng ba trưởng: Ionian giống hệt, Lydian nâng 4̂, Mixolydian hạ 7̂.", facts: () => [['notes', T.scale(M.BRIGHT.tonic, 'major').slice(0, 7).map(sh).join(' ')]] },
  brightMode: { text: "Một điệu thức quãng ba trưởng trên C, với bậc khác C trưởng màu đỏ.", facts: cmp('bright') },
  darkRef: { text: "A thứ tự nhiên (Aeolian), mốc tham chiếu cho các điệu thức có quãng ba thứ: Dorian nâng 6̂, Phrygian hạ 2̂, Locrian hạ 2̂ và 5̂.", facts: () => [['notes', T.scale(M.DARK.tonic, 'natural').slice(0, 7).map(sh).join(' ')]] },
  darkMode: { text: "Một điệu thức quãng ba thứ trên A, với các bậc khác A thứ tự nhiên màu đỏ.", facts: cmp('dark') },
  melody: { text: "Giai điệu bắt đầu và kết thúc ở D (xanh lam), quãng ba của nó là F (thứ), và B của nó là bình (đỏ), một 6̂ nâng lên so với D thứ: D Dorian.", facts: () => [['final', sh(M.FIND.tonic)], ['third', T.interval(M.FIND.tonic, 'F4').long], ["bậc đặc trưng", "B♮, 6̂ nâng lên"], ['mode', `D ${N(M.FIND_MODE[0])}`]] },
  ...Object.fromEntries(M.ROW.map((k, i) => [`ph${i}`, { text: "Một câu nhạc, giai điệu của nó được vẽ thành một đường (cao hơn là cao độ cao hơn) và chỗ kết của nó là nhãn ở cuối. Chữ của nó so sánh giai điệu của nó với các câu khác.", facts: () => [['letter', M.ROW_L[i]], ['cadence', M.CAD_NAME[M.cadence(k)]], ['chords', M.PHRASES[k].chords.join(' ')]] }])),
  parallel: { text: "Một đoạn nhạc song song: câu tiền kết bằng một nửa kết, câu hậu bắt đầu giống vậy và kết bằng một kết trọn hoàn hảo.", facts: ph(M.PARALLEL, M.letters(M.PARALLEL)) },
  contrasting: { text: "Một đoạn nhạc tương phản: cùng các chỗ kết, nhưng câu hậu có giai điệu mới.", facts: ph(M.CONTRAST, M.letters(M.CONTRAST)) },
  group: { text: "Ba câu nhạc thuộc về nhau, chỉ có chỗ kết cuối là dứt khoát: một nhóm câu, không phải đoạn nhạc.", facts: ph(M.GROUP, M.GROUP_L) },
  song: { text: "Một hình thức bài hát: dạo đầu, đoạn lời và điệp khúc hai lần (có khúc đệm ở giữa), một đoạn cầu, một điệp khúc cuối và một coda. Các điệp khúc (xanh lam) trở lại với cùng lời và nhạc.", facts: s => { const a = M.sectionAt(M.SONG, M.U(s, 'form')); return [['now', M.SONG[a.i][0]], ['measures', `${M.SONG[a.i][1]}`], ['total', `${M.bars(M.SONG)} measures`]]; } },
  piece: { text: "Một bản nhạc hai phần: A, khép bằng một codetta; một B tương phản; lại A, khép bằng một coda kết thúc bản nhạc.", facts: s => { const a = M.sectionAt(M.PIECE, M.U(s, 'form')); return [['now', M.PIECE[a.i][0]], ['measures', `${M.PIECE[a.i][1]}`], ['total', `${M.bars(M.PIECE)} measures`]]; } },
};
