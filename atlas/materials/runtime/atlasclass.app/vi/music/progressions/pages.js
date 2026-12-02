// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every chord and numeral comes from model.js (and ../theory.js); every four-part example is one model.js
// progression (checked with T.vlErrors), drawn by ../score.js on a grand staff and played.
import * as M from './model.js';
import { ST, rnHtml } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const sh = n => T.show(n, false);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const KEY = k => T.keyName(k);
const spell = (k, rn) => T.roman(k, rn).names.map(n => sh(n + '4')).join('–');
const R = rnHtml;
const prog = p => p.chords.map(c => R(c.rn)).join(' – ');
// a progression on a grand staff (S and A in the treble, T and B in the bass), each chord one value of `durs`,
// barlines where the meter's measures end
function satb(p, { durs = p.chords.map(() => 'w'), time = null, under = p.chords.map(c => c.rn), label, bpm = 72 } = {}) {
  const bar = time ? T.meter(time).bar : 4, len = d => T.DUR[d[0]] * (d.endsWith('.') ? 1.5 : 1);
  const line = v => { let t = 0; return p.chords.map((c, i) => { t += len(durs[i]); const end = i < p.chords.length - 1 && Math.abs(t % bar) < 1e-6; return `${c.n[v]}${durs[i]}${end ? ' |' : ''}`; }).join(' '); };
  return score({ key: p.key, time, staves: [{ clef: 'treble', voices: [{ notes: line(0), stem: 'up' }, { notes: line(1), stem: 'down' }] }, { clef: 'bass', voices: [{ notes: line(2), stem: 'up' }, { notes: line(3), stem: 'down' }] }],
    under, play: true, bpm, label: label ?? `${KEY(p.key)}: ${p.chords.map(c => c.rn).join(', ')}, bốn bè` });
}
const fnOf = rn => ({ I: 'tonic', i: 'tonic', vi: "chủ hoặc tiền át", VI: "chủ hoặc tiền át", iii: "chủ (hiếm)", III: "giọng trưởng song song (relative major)", IV: 'predominant', iv: 'predominant', ii: 'predominant', iio: 'predominant', V: 'dominant', viio: 'dominant' })[rn];
// the triads that hold a scale degree (major key): for harmonizing a soprano note
const HARM_KEY = 'C', TRIADS = ['I', 'ii', 'iii', 'IV', 'V', 'vi'];
const holders = d => { const n = T.name(T.keyScale(HARM_KEY)[d - 1]); return TRIADS.filter(rn => M.holds(HARM_KEY, rn).includes(n)); };
const Q7 = (k, rn) => T.QUALITY_NAMES[T.roman(k, rn).quality];

export const PAGES = [
  {
    kicker: "Chương 5", title: "Các tiến trình hợp âm", sub: "chức năng tiền át, vi và iii, các kết, và hợp âm sáu-bốn",
    body: `
      <p class="lede">Chords in a key have jobs. The tonic is home; the dominant pulls back to it; the <b>predominant</b> leads to the dominant. Phrases move through them in that order: tonic, predominant, dominant, tonic (T–PD–D–T).</p>
      <p>The figure maps the chords of ${KEY(M.MAP_KEY)} by function, in four columns, and walks four phrases across it: ${M.PHRASES.map(p => p.path.map(([, rn]) => R(rn)).join(' – ')).join('; ')}. Each move goes rightward, or stays within its column: progressions in 18th-century style rarely go backward from dominant to predominant.</p>
      ${tbl(['function', "hợp âm (trưởng)", "hợp âm (thứ)"], [["chủ (T)", `${R('I')}; ${R('vi')} thay thế; ${R('iii')} (hiếm)`, `${R('i')}; ${R('VI')}; ${R('III')}`], ["tiền át (PD)", `${R('IV')}, ${R('ii')} (và các hợp âm bảy của chúng); ${R('vi')} (yếu)`, `${R('iv')}, ${R('iio6')}`], ["át (D)", `${R('V')}, ${R('V7')}, ${R('viio')}`, `${R('V')}, ${R('V7')}, ${R('viio')}`]])}
      ${listen(M.PHRASES.map(ph => ph.path.map(([, rn]) => `[${M.tileNotes(rn).map(n => T.transpose(n, '-P8')).join(' ')}]q`).join(' ') + ' rq').join(' '), { bpm: 84, text: "Chơi bốn câu nhạc" })}
      <p>This chapter adds the predominant chords to the tonic–dominant phrases of the last chapter: IV and ii, their seventh chords, the submediant and mediant, the cadences that use a predominant, and the four ways a second-inversion triad, a <b>six-four chord</b>, may appear.</p>`,
    cam: { target: [ST.map, -0.6, 0], az: -4, el: 10, dist: 66 }, lit: 'map', look: {}, scene: 'map',
    fig: "Chủ, tiền át, át, chủ",
  },
  {
    kicker: '5.1', title: "Chức năng tiền át", sub: "IV và ii dẫn đến át",
    body: `
      <p class="lede">Một câu nhạc có thể đi thẳng từ chủ sang át rồi về (T–D–T). Chèn một <b>tiền át</b> trước át (T–PD–D–T) thì đi xa chủ hơn trước, nên sự trở về qua át khẳng định giọng mạnh hơn.</p>
      <p>Hai hợp âm tiền át là <b>hạ át</b>, ${R('IV')} (${spell('C', 'IV')} trong C trưởng), và <b>thượng âm</b>, ${R('ii')} (${spell('C', 'ii')}). Chúng chung ${deg(4)} và ${deg(6)}, và cả hai thường đặt ${deg(4)} ở bè trầm, rồi bè trầm đi bậc lên ${deg(5)} dưới át: ${R('IV')} ở thể gốc, ${R('ii')} ở thể đảo một thành ${R('ii6')}.</p>
      ${satb(M.PREDOM, { label: "C trưởng: I, IV, ii6, V, I bốn bè" })}
      <p>Ở đây vùng tiền át có hai hợp âm: ${R('IV')} chuyển sang ${R('ii6')} trên cùng bè trầm F, chỉ bè soprano đổi (C sang D). Các nhà soạn nhạc làm việc như vậy: <b>nền</b> T–PD–D–T được làm đầy ở <b>bề mặt</b> (tiền cảnh) bằng nhiều hợp âm hơn, mỗi vùng được mở rộng theo nhiều tổ hợp tuân theo quy ước của nhạc điệu tính.</p>
      <ul>
        <li>${R('IV')}–${R('V')} không có âm chung: cho các bè trên đi xuống, ngược với bè trầm đi lên, để tránh quãng năm và quãng tám song song.</li>
        <li>Trong ${R('ii6')}, nhân đôi bè trầm (${deg(4)}), quãng ba của hợp âm.</li>
        <li>Thứ tự là điểm mấu chốt: át thường không quay lại tiền át (${R('V')}–${R('IV')} là một <b>retrogression</b>, bị tránh trong phong cách thế kỷ 18).</li>
      </ul>`,
    cam: { target: [ST.predom, 6.0, 0], az: -4, el: 6, dist: 44 }, lit: 'pdMajor', look: {}, scene: 'predom',
    fig: "Các tiền át trong C trưởng",
  },
  {
    kicker: '5.1', title: "Các tiền át trong giọng thứ, và dưới một giai điệu", sub: "iv và ii°⁶; chọn một tiền át cho nốt soprano",
    body: `
      <p class="lede">Trong giọng thứ, các tiền át là <b>${R('iv')}</b>, một hợp âm ba thứ, và <b>${R('iio')}</b>, một hợp âm ba giảm. ${R('iio')} hầu như luôn được dùng ở thể đảo một, ${R('iio6')}, giữ quãng năm giảm của nó khỏi bè trầm.</p>
      ${satb(M.IV_MINOR, { label: "A thứ: i, iv, V, i bốn bè" })}
      ${satb(M.PREDOM_MINOR, { label: "A thứ: i, ii°6, V, i bốn bè" })}
      <p>Trong ${KEY('a')}, ${R('iv')} là ${spell('a', 'iv')} và ${R('iio6')} là ${spell('a', 'iio')} trên D. Cả hai giữ ${deg(6)}, F, nốt này đi xuống một bán cung đến ${deg(5)}, E, trong át (màu xanh trong hình). Đừng bao giờ đưa ${deg(6)} lên cảm âm nâng, G♯: quãng hai tăng giai điệu ấy là lỗi nối bè.</p>
      <p><b>Phối hòa âm cho một giai điệu.</b> Chọn một tiền át chứa nốt soprano. Trong một giọng trưởng:</p>
      ${tbl(['soprano', "các tiền át có chứa nó", "các hợp âm ba khác"], [4, 6, 2, 1].map(d => [deg(d), holders(d).filter(r => ['IV', 'ii'].includes(r)).map(R).join(', ') || '–', holders(d).filter(r => !['IV', 'ii'].includes(r)).map(R).join(', ')]))}
      <p>Một nốt soprano ${deg(4)} hoặc ${deg(6)} trước át đi tự nhiên với ${R('IV')} hoặc ${R('ii')}; ${deg(2)} đi với ${R('ii')}; ${deg(1)} đi với ${R('IV')}. Sau đó bè trầm, thường là ${deg(4)}, đi lên ${deg(5)} cho V.</p>`,
    cam: { target: [ST.predom, -5.4, 0], az: -4, el: 6, dist: 44 }, lit: 'pdMinor', look: {}, scene: 'predom',
    fig: "ii°⁶ trong A thứ",
  },
  {
    kicker: '5.2', title: "Thượng trung âm", sub: "vi: thay thế cho chủ hoặc tiền át yếu",
    body: `
      <p class="lede">Hợp âm ba bậc thượng trung âm, ${R('vi')} (${R('VI')} trong giọng thứ), chung hai nốt với chủ và hai nốt với hạ át. Nó có thể thay cho chủ, hoặc dẫn tiếp đến một tiền át, và bản thân nó là một tiền át yếu hơn.</p>
      ${tbl(['chord', `in ${KEY('G')}`, "chung với vi"], ['I', 'vi', 'IV'].map(rn => [R(rn), spell('G', rn), rn === 'vi' ? '–' : M.holds('G', rn).filter(n => M.holds('G', 'vi').includes(n)).map(n => sh(n + '4')).join(', ')]))}
      <p>Vị trí thường gặp của nó là giữa chủ và một tiền át, với bè trầm đi xuống theo quãng ba, ${deg(1)}–${deg(6)}–${deg(4)}: ${prog(M.VI)}.</p>
      ${satb(M.VI, { label: "G trưởng: I, vi, IV, V, I bốn bè" })}
      <p>Từ ${R('I')} đến ${R('vi')}, hai bè trên giữ âm chung và một bè đi bậc lên; từ ${R('vi')} đến ${R('IV')}, lại có hai bè giữ. Trong giọng thứ, ${R('VI')} là hợp âm ba trưởng trên bậc ${deg(6)} hạ (${spell('a', 'VI')} trong A thứ) và hoạt động theo cách tương tự.</p>
      <p>Vì ${R('vi')} có thể được nghe như một chủ, một át đi đến nó thay vì ${R('I')} nghe như một bất ngờ: trang kế tiếp.</p>`,
    cam: { target: [ST.vi, 1.8, 0], az: -4, el: 6, dist: 40 }, lit: 'viProg', look: {}, scene: 'vi',
    fig: "I – vi – IV – V – I",
  },
  {
    kicker: '5.2', title: "Tiến trình lừa (deceptive)", sub: "V đến vi thay vì V đến I",
    body: `
      <p class="lede">Một số tiến trình đủ đặc trưng để được đặt tên. Trong <b>tiến trình lừa (deceptive)</b>, át đi đến một hợp âm khác chủ, hầu như luôn là thượng trung âm: ${R('V')}–${R('vi')} trong giọng trưởng, ${R('V')}–${R('VI')} trong giọng thứ.</p>
      ${satb(M.DECEPTIVE, { label: "D trưởng: I, IV, V, vi bốn bè" })}
      <p>Bè trầm, vốn sẽ đi từ ${deg(5)} xuống ${deg(1)}, đi bậc lên ${deg(6)} (màu đỏ trong hình); hợp âm bóng mờ là ${R('I')} mà tai mong đợi. Các bè trên cư xử như thể chủ đã đến:</p>
      <ul>
        <li>cảm âm đi lên ${deg(1)} (màu xanh), và ${deg(2)} đi xuống ${deg(1)};</li>
        <li>bè còn lại đi xuống, nên <b>quãng ba</b> của ${R('vi')} (nốt chủ) được nhân đôi;</li>
        <li>các bè trên đi ngược với bè trầm đang lên, tránh quãng năm và quãng tám song song.</li>
      </ul>
      <p>Trong giọng thứ, quãng ba nhân đôi còn quan trọng hơn: đưa cảm âm đi bất cứ đâu ngoài lên chủ sẽ tạo ra quãng hai tăng.</p>
      ${satb(M.DECEPTIVE_MINOR, { label: "A thứ: i, iv, V, VI bốn bè" })}`,
    cam: { target: [ST.deceptive + 0.6, 1.8, 0], az: -4, el: 6, dist: 42 }, lit: 'decProg', look: {}, scene: 'deceptive',
    fig: "V – vi, và I đã không đến",
  },
  {
    kicker: '5.3', title: "Các hợp âm bảy tiền át", sub: "ii⁷ và IV⁷: nốt bảy được chuẩn bị và đi xuống",
    body: `
      <p class="lede">Thêm một nốt bảy vào hợp âm ba tiền át không làm đổi chức năng của nó. ${R('ii7')} và thể đảo một ${R('ii65')} (với ${deg(4)} ở bè trầm, như ${R('IV')} và ${R('ii6')}) là phổ biến nhất; ${R('IV7')} cũng xuất hiện.</p>
      ${tbl(['chord', "trong một giọng trưởng", "trong một giọng thứ"], [['ii7', 'iiø7'], ['IV7', 'iv7']].map(([maj, min]) => [`${R(maj)} / ${R(min.replace('ø7', 'ø7'))}`, `${Q7('F', maj)}: ${spell('F', maj)} trong F`, `${Q7('a', min)}: ${spell('a', min)} trong A thứ`]))}
      <p>Như với hầu hết các hợp âm bảy, <b>nốt bảy của hợp âm giải quyết đi xuống theo bậc</b>. Nó thường cũng được <b>chuẩn bị</b>: cùng cao độ ấy vang lên ở cùng bè trong hợp âm trước. Trong ví dụ, nốt F của bè tenor được giữ từ ${R('I')} và đi xuống E trong ${R('V')}.</p>
      ${satb(M.SEVENTH, { label: "F trưởng: I, ii65, V, I bốn bè; nốt F của tenor được giữ, rồi đi xuống E" })}
      <p>Nốt bảy cũng có thể được <b>giữ lại</b>: giữ ở cùng bè sang hợp âm kế trước khi giải quyết. Điều này xảy ra khi ${R('ii7')} hoặc ${R('ii65')} chuyển đến hợp âm sáu-bốn kết, nơi nốt bảy trở thành quãng bốn trên bè trầm rồi đi xuống (5.6):</p>
      ${satb(M.RETAINED, { durs: ['h', 'h', 'h', 'h', 'w'], time: '4/4', under: ['I', 'ii65', 'V64', '5/3', 'I'], label: "C trưởng: I, ii65, V sáu-bốn năm-ba, I; nốt C của soprano được giữ, rồi đi xuống B" })}`,
    cam: { target: [ST.seventh, 1.8, 0], az: -4, el: 6, dist: 38 }, lit: 'sevProg', look: {}, scene: 'seventh',
    fig: "ii⁶₅: nốt bảy được giữ, rồi đi xuống",
  },
  {
    kicker: '5.4', title: "Trung âm", sub: "iii, hiếm trong giọng trưởng; III, giọng trưởng song song trong giọng thứ",
    body: `
      <p class="lede">Hợp âm ba bậc trung âm hiếm khi được dùng trong các tiến trình thế kỷ 18. Trong giọng trưởng, ${R('iii')} (${spell('C', 'iii')} trong C) chung hai nốt với chủ và hai nốt với át, nên nó vừa không rời nhà rõ ràng, vừa không hướng mạnh về nhà.</p>
      <p>Khi ${R('iii')} xuất hiện, nó thường phối cho ${deg(7)} khi soprano đi xuống từ ${deg(1)} về ${deg(6)}, và đi tiếp đến ${R('IV')} hoặc ${R('vi')} (màu xanh trong hình):</p>
      ${satb(M.MEDIANT, { label: "C trưởng: I, iii, IV, V, I bốn bè" })}
      <p>Trong giọng thứ, trung âm phổ biến hơn. ${R('III')} là hợp âm ba trưởng trên bậc ${deg(3)} hạ, được xây bằng bậc ${deg(7)} tự nhiên (${spell('a', 'III')} trong A thứ, G hoàn, không phải G♯), và nó là hợp âm chủ của <b>giọng trưởng song song</b>. Một câu nhạc giọng thứ chuyển đến ${R('III')} nghiêng về giọng đó.</p>
      ${satb(M.MEDIANT_MINOR, { label: "A thứ: i, III, iv, V, i bốn bè" })}`,
    cam: { target: [ST.mediant, -0.6, 0], az: -4, el: 6, dist: 68 }, lit: 'iiiMajor', look: {}, scene: 'mediant',
    fig: "iii trong C trưởng; III trong A thứ",
  },
  {
    kicker: '5.5', title: "Các kết và chức năng tiền át", sub: "các kết plagal, nửa Phrygian và kết lừa",
    body: `
      <p class="lede">Kết hoàn toàn (${R('V')}–${R('I')}) và kết nửa (kết ở ${R('V')}) khép các câu nhạc bằng át. Ba kiểu kết nữa liên quan đến tiền át hoặc thay thế chủ.</p>
      <ul>
        <li><b>Kết plagal</b>: ${R('IV')}–${R('I')} (${R('iv')}–${R('i')} trong giọng thứ). Tiền át đi thẳng đến chủ; nó thường theo sau một kết hoàn toàn như một phần kéo dài ngắn.</li>
        <li><b>Kết nửa Phrygian</b>: ${R('iv6')}–${R('V')}, <b>chỉ ở giọng thứ</b>. Bè trầm đi xuống một bán cung, ${deg(6)} đến ${deg(5)}, trong khi soprano thường đi lên ${deg(5)}, các bè ngoài mở ra từ quãng sáu đến quãng tám. Chuyển động bán cung đi xuống ở bè trầm gợi nhớ điệu thức Phrygian, vì thế có tên này.</li>
        <li><b>Kết lừa (deceptive)</b>: ${R('V')}–${R('vi')} (${R('V')}–${R('VI')}) ở cuối câu nhạc. Nó tránh ${R('V')}–${R('I')} của kết hoàn toàn bằng cách đặt một hợp âm không phải chủ vào chỗ lẽ ra là chủ, nên câu nhạc phải tiếp tục.</li>
      </ul>
      ${M.CADENCES.map(c => satb(c.p, { label: `Kết ${c.name} trong ${KEY(c.p.key)}: ${c.p.chords.map(x => x.rn).join(', ')}` })).join(' ')}
      <p>Trong kỳ thi, hãy gọi tên một kết từ hai hợp âm cuối: nghe bè trầm. Đi xuống một quãng năm (hoặc lên một quãng bốn) đến chủ là kết hoàn toàn; ${deg(4)} đến ${deg(1)} là plagal; đi xuống một bán cung đến ${deg(5)} trong giọng thứ là Phrygian; đi lên một bậc từ ${deg(5)} đến ${deg(6)} là kết lừa.</p>`,
    cam: { target: [ST.cadences, 1.8, 0], az: -4, el: 6, dist: 44 }, lit: 'cadences', look: {}, scene: 'cadences',
    fig: "Plagal, nửa Phrygian, lừa",
  },
  {
    kicker: '5.6', title: "Hợp âm sáu-bốn kết", sub: "V⁶₄–⁵₃: một nốt lưu kép trên át",
    body: `
      <p class="lede">Một hợp âm ba ở thể đảo hai, <b>hợp âm sáu-bốn</b>, có quãng năm ở bè trầm và quãng bốn phía trên nó. Vì quãng bốn đó là một nghịch âm với bè trầm, các hợp âm sáu-bốn chỉ xuất hiện trong bốn ngữ cảnh: <b>kết</b>, <b>pedal</b> (lân cận), <b>qua</b> và <b>rải</b>.</p>
      <p><b>Hợp âm sáu-bốn kết</b> đến ngay trước át, thường ở một chỗ kết. Các nốt của nó là các nốt của hợp âm ba chủ, nhưng nó không đóng vai trò chủ: trên chính nốt trầm của át, quãng sáu và quãng bốn của nó đi xuống theo bậc đến quãng năm và quãng ba của ${R('V')}. Nó là một nốt trang trí của át, một nốt lưu kép.</p>
      ${satb(M.CAD64, { durs: ['h', 'h', 'h', 'h', 'w'], time: '4/4', under: ['I', 'IV', 'V64', '5/3', 'I'], label: "G trưởng: I, IV, V sáu-bốn năm-ba, I; bè trầm D được giữ trong khi B đi xuống A và G đi xuống F thăng" })}
      <p>Trong ${KEY('G')}, trên bè trầm D được giữ: quãng sáu, ${sh(M.SUSP[0].from)}, đi xuống ${sh(M.SUSP[0].to)}; quãng bốn, ${sh(M.SUSP[1].from)}, đi xuống ${sh(M.SUSP[1].to)}. Vì thế nhãn của nó là ${R('V')} với số <sup>6</sup><sub>4</sub>–<sup>5</sup><sub>3</sub>: một át mà các bè trên chuyển động.</p>
      <p>Nó nằm trên một <b>phách mạnh hơn</b> ${R('V')} mà nó giải quyết đến: ở đây là phách 1, với ${R('V')} ở phách 3.</p>`,
    cam: { target: [ST.cad64, 6.0, 0], az: -4, el: 6, dist: 44 }, lit: 'susp', look: {}, scene: 'cad64',
    fig: "Sáu xuống năm, bốn xuống ba",
  },
  {
    kicker: '5.6', title: "Viết hợp âm sáu-bốn kết", sub: "cách vào, nhân đôi, giải quyết, bè trầm ghi số",
    body: `
      <p class="lede">Hợp âm sáu-bốn kết theo sau một tiền át (${R('IV')}, ${R('ii6')}, ${R('ii65')}) và giải quyết đến ${R('V')} hoặc ${R('V7')} trên cùng nốt trầm.</p>
      <ul>
        <li><b>Nhân đôi bè trầm</b>, ${deg(5)}, nốt được giữ vào ${R('V')}.</li>
        <li><b>Quãng sáu và quãng bốn trên bè trầm luôn giải quyết đi xuống theo bậc</b>, đến quãng năm và quãng ba; bè nhân đôi bè trầm thường giữ nguyên.</li>
        <li>Đặt nó trên một phách mạnh hơn ${R('V')}.</li>
        <li>Trong <b>bè trầm ghi số (figured bass)</b>, <sup>6</sup><sub>4</sub>–<sup>5</sup><sub>3</sub> dưới một nốt trầm nói đúng điều này: số 6 chuyển sang 5 và số 4 sang 3.</li>
      </ul>
      ${satb(M.RETAINED, { durs: ['h', 'h', 'h', 'h', 'w'], time: '4/4', under: ['I', 'ii65', 'V64', '5/3', 'I'], label: "C trưởng: I, ii65, V sáu-bốn năm-ba, I bốn bè" })}
      <p>Từ ${R('ii65')}, nốt bảy của hợp âm, C, có thể được giữ vào hợp âm sáu-bốn, nơi nó là quãng bốn trên G, rồi đi xuống B cùng phần giải quyết còn lại (màu đỏ trong hình). Nốt bảy vẫn giải quyết đi xuống theo bậc; nó chỉ bị trì hoãn.</p>
      <p>Lỗi thường gặp: hợp âm sáu-bốn trên phách yếu rồi ${R('V')} trên phách mạnh; quãng bốn đi lên thay vì đi xuống; và coi hợp âm sáu-bốn là chủ, đi tiếp đến ${R('IV')} hoặc ${R('vi')} thay vì đến ${R('V')}.</p>`,
    cam: { target: [ST.cad64, -5.4, 0], az: -4, el: 6, dist: 44 }, lit: 'retained', look: {}, scene: 'cad64',
    fig: "ii⁶₅ vào V⁶₄–⁵₃",
  },
  {
    kicker: '5.7', title: "Hợp âm sáu-bốn qua", sub: "phối hòa âm cho một nốt qua ở bè trầm",
    body: `
      <p class="lede"><b>Hợp âm sáu-bốn qua</b> phối hòa âm cho nốt giữa của một đoạn âm giai ba nốt ở bè trầm, đi lên hoặc đi xuống: nốt trầm là một nốt qua, và hợp âm sáu-bốn được xây trên nó.</p>
      ${satb(M.PASSING, { durs: ['h', 'q', 'h.'], time: '3/4', label: "C trưởng: I, V sáu-bốn, I6; bè trầm đi lên C, D, E" })}
      <p>Trong ${prog(M.PASSING)} bè trầm leo ${M.PASSING.chords.map(c => sh(c.n[3])).join('–')} dưới một hợp âm chủ đổi thể đảo; ${R('V64')} (${spell('C', 'V')}) lấp khoảng trống. Chiều ngược lại, ${R('I6')}–${R('V64')}–${R('I')}, đi xuống.</p>
      <ul>
        <li>Nó rơi vào <b>phách yếu</b>.</li>
        <li><b>Nhân đôi quãng năm</b> của hợp âm: bè trầm.</li>
        <li><b>Tất cả các bè đi theo bậc</b> (hoặc giữ một âm chung).</li>
      </ul>
      <p>Cùng nốt qua ở bè trầm ấy có thể được phối bằng ${R('viio6')}: ${R('I')}–${R('viio6')}–${R('I6')}.</p>`,
    cam: { target: [ST.passing, 1.8, 0], az: -4, el: 6, dist: 32 }, lit: 'passing', look: {}, scene: 'passing',
    fig: "Một hợp âm sáu-bốn trên bè trầm qua",
  },
  {
    kicker: '5.7', title: "Hợp âm sáu-bốn pedal", sub: "chuyển động lân cận trên bè trầm được giữ",
    body: `
      <p class="lede">Trong <b>hợp âm sáu-bốn</b> <b>pedal</b> (hay <b>lân cận</b>), bè trầm đứng yên trong khi quãng ba và quãng năm của một hợp âm ba ở thể gốc đi bậc lên các nốt lân cận trên của chúng rồi quay lại.</p>
      ${satb(M.PEDAL, { durs: ['q', 'q', 'h'], time: '4/4', label: "C trưởng: I, IV sáu-bốn, I trên C được giữ" })}
      <p>Trên chủ C, E đi lên F và G lên A, tạo thành ${R('IV64')} (${spell('C', 'IV')} với C ở bè trầm), rồi cả hai đi xuống trở lại. Trên bè trầm át, cùng chuyển động đó cho ${R('V')}–${R('I64')}–${R('V')}.</p>
      <ul>
        <li>Hợp âm sáu-bốn thường rơi vào <b>phách yếu</b>, giữa hai lần xuất hiện của cùng một hợp âm.</li>
        <li>Bè trầm được giữ (một nốt pedal), và được nhân đôi trong hợp âm sáu-bốn.</li>
        <li>Chỉ hai bè lân cận chuyển động; bè trên còn lại giữ.</li>
      </ul>`,
    cam: { target: [ST.pedal, 1.8, 0], az: -4, el: 6, dist: 32 }, lit: 'pedal', look: {}, scene: 'pedal',
    fig: "Các nốt lân cận trên một pedal",
  },
  {
    kicker: '5.7', title: "Hợp âm sáu-bốn rải", sub: "bè trầm rải một hợp âm",
    body: `
      <p class="lede"><b>Hợp âm sáu-bốn rải</b> là sản phẩm phụ khi bè trầm phác họa một hợp âm ba trong lúc các bè trên giữ: khi bè trầm đến quãng năm, hợp âm ở thể đảo hai trong chốc lát, nhưng chưa có hòa âm mới nào đến.</p>
      ${satb(M.ARPEG, { durs: ['q', 'q', 'q', 'q'], time: '4/4', label: "C trưởng: I, I6, I sáu-bốn, I; bè trầm rải C, E, G" })}
      <p>Bè trầm có thể rải cả hợp âm ba, như trên, hoặc luân phiên gốc và quãng năm, như trong phần đệm điệu van hoặc hành khúc:</p>
      ${score({ key: 'C', time: '3/4', staves: [{ clef: 'treble', voices: [{ notes: "rq [E4 G4 C5]q [E4 G4 C5]q | rq [E4 G4 C5]q [E4 G4 C5]q | rq [F4 G4 B4]q [F4 G4 B4]q | rq [E4 G4 C5]h" }] }, { clef: 'bass', voices: [{ notes: "C3q rq rq | G2q rq rq | G2q rq rq | C3q rh" }] }], under: ['I', '', '', 'I64', '', '', 'V7', '', '', 'I'], play: true, bpm: 132, label: "Một điệu van: bè trầm luân phiên C và G dưới hợp âm C trưởng, rồi V7 đến I" })}
      <p>Bốn hợp âm sáu-bốn, đặt cạnh nhau:</p>
      ${tbl(['type', 'bass', 'beat', "các bè trên"], [['cadential', "giữ vào V (5̂)", 'strong', "6 và 4 đi xuống 5 và 3"], ['passing', "một nốt qua (bậc, bậc)", 'weak', "đi theo bậc; quãng năm được nhân đôi"], ["pedal (lân cận)", 'held', 'weak', "nốt lân cận trên rồi quay lại"], ['arpeggiated', "nhảy quãng trong cùng một hợp âm", 'any', 'hold']].map(r => [`<b>${r[0]}</b>`, r[1].replace('5̂', deg(5)), r[2], r[3]]))}`,
    cam: { target: [ST.arpeggiated, 1.8, 0], az: -4, el: 6, dist: 34 }, lit: 'arpeggiated', look: {}, scene: 'arpeggiated',
    fig: "Một hợp âm, bè trầm của nó được rải",
  },
];

// the chord sounding in a scene's progression, for the plates
const nowIn = (s, key, p, from = 0, span = 0.75) => { const k = M.colAt(s, key, p.chords.length, from, span).k; return k >= 0 ? p.chords[k] : null; };
const nowFacts = (s, key, p, from, span) => { const c = nowIn(s, key, p, from, span); return c ? [['now', R(c.rn)], ["các nốt (S A T B)", c.n.map(sh).join(' ')], ['function', /64$/.test(c.rn) ? "một hợp âm sáu-bốn: trang trí" : fnOf(c.rn.replace(/\d+$/, '')) ?? '–']] : [['now', 'rest']]; };
const progFacts = p => [['key', KEY(p.key)], ['progression', prog(p)], ["lỗi nối bè", `${M.errors(p).length}`]];
export const PLATES = {
  map: { text: "Các hợp âm của C trưởng theo chức năng. Các hợp âm chủ là nhà; các hợp âm tiền át dẫn đi xa và hướng về át; các hợp âm át dẫn trở lại chủ. vi nằm ở cột chủ nhưng có thể dẫn tiếp như một tiền át yếu; iii hiếm khi được dùng. Một câu nhạc đi từ trái sang phải, kết ở I, hoặc ở vi trong một tiến trình lừa.", facts: s => { const a = M.phraseAt(s); return [['phrase', a.p.name], ['now', a.j >= 0 ? R(a.p.path[a.j][1]) : 'rest'], ['notes', a.j >= 0 ? T.roman(M.MAP_KEY, a.p.path[a.j][1]).names.map(n => sh(n + '4')).join(' ') : '–']]; } },
  flow: { text: "Thứ tự thường gặp của các chức năng: chủ, tiền át, át, chủ. Chuyển động trong cùng một cột thì được; đi ngược từ át về tiền át (retrogression) bị tránh trong phong cách thế kỷ 18.", facts: () => [['order', "T → PD → D → T"], ['avoided', "D → PD"]] },
  pdMajor: { text: "Hai tiền át liên tiếp: IV, rồi ii⁶ trên cùng bè trầm F (chỉ soprano di chuyển, C sang D), rồi V và I. Trong ii⁶, bè trầm, tức quãng ba của hợp âm, được nhân đôi.", facts: s => [...nowFacts(s, 'predom', M.PREDOM, 0, 0.375), ...progFacts(M.PREDOM)] },
  pdMinor: { text: "ii°⁶ trong A thứ: B D F trên D, quãng ba của nó được nhân đôi. Nốt F của alto, 6̂, đi xuống một bán cung đến E trong V.", facts: s => [...nowFacts(s, 'predom', M.PREDOM_MINOR, 0.5, 0.375), ...progFacts(M.PREDOM_MINOR)] },
  viProg: { text: "I – vi – IV – V – I trong G trưởng. Bè trầm đi xuống theo quãng ba từ G đến E đến C; ở mỗi bước hai bè trên giữ âm chung của chúng.", facts: s => [...nowFacts(s, 'vi', M.VI), ...progFacts(M.VI)] },
  decProg: { text: "Tiến trình lừa. V đi đến vi: bè trầm đi lên một bậc thay vì đi xuống một quãng năm; cảm âm vẫn đi lên chủ, và quãng ba của vi, D, được nhân đôi. Bóng mờ là I được mong đợi.", facts: s => [...nowFacts(s, 'deceptive', M.DECEPTIVE), ["nhân đôi trong vi", sh(M.DECEPTIVE.chords[3].n[0]) + " (quãng ba)"]] },
  sevProg: { text: "ii⁶₅ trong F trưởng: G B♭ D F trên B♭. Nốt bảy, F, được chuẩn bị ở tenor (giữ từ I) và giải quyết đi xuống theo bậc đến E trong V.", facts: s => [...nowFacts(s, 'seventh', M.SEVENTH), ['seventh', `${sh(M.SEVENTH.chords[1].n[M.SEV_VOICE])} → ${sh(M.SEVENTH.chords[2].n[M.SEV_VOICE])}`], ['quality', Q7('F', 'ii7')]] },
  iiiMajor: { text: "iii phối hòa âm cho cảm âm khi soprano đi xuống C, B, A; nó đi tiếp đến IV. Hiếm trong phong cách thế kỷ 18.", facts: s => [...nowFacts(s, 'mediant', M.MEDIANT, 0, 0.375), ['iii', spell('C', 'iii')]] },
  iiiMinor: { text: "III trong A thứ là C trưởng: hợp âm chủ của giọng trưởng song song, được xây bằng bậc 7̂ tự nhiên (G, không phải G♯).", facts: s => [...nowFacts(s, 'mediant', M.MEDIANT_MINOR, 0.5, 0.375), ['III', spell('a', 'III')], ["giọng trưởng song song", KEY(T.relative('a'))]] },
  cadences: { text: "Ba kiểu kết: plagal IV–I trong C trưởng; nửa Phrygian iv⁶–V trong A thứ (bè trầm F xuống E, một bán cung, màu đỏ); lừa V–vi trong C trưởng (bè trầm G lên A, màu xanh).", facts: s => { const all = M.CADENCES.flatMap(c => c.p.chords.map(x => ({ ...x, name: c.name }))), k = M.colAt(s, 'cadences', all.length).k; return [['now', k >= 0 ? `${R(all[k].rn)} (${all[k].name})` : 'rest'], ...M.CADENCES.map(c => [c.name, prog(c.p)])]; } },
  cad64: { text: "I – IV – V⁶₄–⁵₃ – I trong G trưởng. Các nốt của hợp âm sáu-bốn là G, B và D, hợp âm ba chủ, nhưng trên D nó đóng vai trò một át được trang trí.", facts: s => [...nowFacts(s, 'cad64', M.CAD64, 0, 0.375), ...progFacts(M.CAD64)] },
  susp: { text: "Nốt lưu kép: trên bè trầm D được giữ, quãng sáu (B) đi xuống quãng năm (A) và quãng bốn (G) đi xuống quãng ba (F♯). Cả hai giải quyết đi xuống theo bậc.", facts: () => [...M.SUSP.map(x => [`${x.fig} → ${x.res}`, `${sh(x.from)} → ${sh(x.to)}`]), ['bass', `${sh(M.CAD64.chords[M.CAD].n[3])}, được giữ và nhân đôi`]] },
  retained: { text: "ii⁶₅ vào hợp âm sáu-bốn kết trong C trưởng: nốt C của soprano, nốt bảy của ii⁶₅, được giữ làm quãng bốn trên G rồi đi xuống B.", facts: s => [...nowFacts(s, 'cad64', M.RETAINED, 0.5, 0.375), ...progFacts(M.RETAINED)] },
  passing: { text: "Hợp âm sáu-bốn qua: I – V⁶₄ – I⁶. Bè trầm đi qua C–D–E; hợp âm sáu-bốn nằm trên nốt qua, quãng năm của nó (D) được nhân đôi, mọi bè đi theo bậc hoặc được giữ.", facts: s => [...nowFacts(s, 'passing', M.PASSING), ['bass', M.PASSING.chords.map(c => sh(c.n[3])).join(' – ')]] },
  pedal: { text: "Hợp âm sáu-bốn pedal: I – IV⁶₄ – I trên C được giữ. E và G đi bậc lên F và A rồi quay lại.", facts: s => [...nowFacts(s, 'pedal', M.PEDAL), ['bass', `${sh(M.PEDAL.chords[0].n[3])}, được giữ`]] },
  arpeggiated: { text: "Hợp âm sáu-bốn rải: một hợp âm chủ, bè trầm của nó nhảy C–E–G trong khi các bè trên giữ. Hợp âm sáu-bốn chỉ là khoảnh khắc bè trầm chạm tới G.", facts: s => [...nowFacts(s, 'arpeggiated', M.ARPEG), ['bass', M.ARPEG.chords.map(c => sh(c.n[3])).join(' – ')]] },
};
