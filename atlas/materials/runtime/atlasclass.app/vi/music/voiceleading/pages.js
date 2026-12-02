// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every voicing, numeral, interval and error comes from model.js (computed with ../theory.js); every score is
// drawn by ../score.js and plays. The voice-leading rules are the CED's (PIT-4, PIT-2, PIT-3, FOR-1) and the AP scoring
// guidelines' Definitions of Common Voice-Leading Errors (DCVLE).
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n);
const rn = M.rnHTML;
const prog = e => e.nums.map(rn).join('–');
// a four-voice (or soprano–bass) example on a grand staff: soprano and alto on the treble staff, tenor and bass on the
// bass staff; mark(v, i) → '!' (red) or '~' (blue) for voice v's note in chord i
function satb(e, { d = 'h', mark = () => '', under = e.nums, label, bpm = 60, time, over } = {}) {
  const n = e.chords[0].length, dur = i => e.durs?.[i] ?? d, bar = i => e.bars?.includes(i) ? ' |' : '';
  const line = v => e.chords.map((c, i) => c[v] + dur(i) + mark(v, i) + bar(i)).join(' ');
  const staves = n === 4 ? [{ clef: 'treble', voices: [{ notes: line(0), stem: 'up' }, { notes: line(1), stem: 'down' }] }, { clef: 'bass', voices: [{ notes: line(2), stem: 'up' }, { notes: line(3), stem: 'down' }] }]
    : [{ clef: 'treble', voices: [{ notes: line(0) }] }, { clef: 'bass', voices: [{ notes: line(1) }] }];
  return score({ staves, key: e.key, time, under, over, play: true, bpm, label: label ?? `${prog(e).replace(/<[^>]+>/g, '')} trong ${e.keyName}, ${n === 4 ? "bốn bè" : "soprano và bè trầm"}` });
}
const pairMark = (e, err) => { const vs = err.voices.split('').map(v => 'SATB'.indexOf(v)); return (v, i) => vs.includes(v) ? '!' : ''; };
const tendMark = e => (v, i) => { const t = e.tend.find(x => x.v === v && (x.at === i || x.at + 1 === i)); return t ? (t.kind === 'seventh' ? '!' : '~') : ''; };
const P = M.PHRASE, CP = M.CP, [EA0, , , , EA4] = M.ERRORS_A, [, EB1, EB2] = M.ERRORS_B;
const [PAC, IAC, IAC6, PIC] = M.CAD_A, [HC, PHC, PC, DC] = M.CAD_B, [S0, S1, S2] = M.SEVENTH, [I65, I43, I42] = M.INV_A, [LT7, LT43, LTH] = M.INV_B;
const cpE = { key: M.CP_KEY, keyName: T.keyName(M.CP_KEY), chords: CP.chords, nums: CP.nums };
const motE = { key: 'C', keyName: "C trưởng", chords: M.MOTIONS.flatMap(m => m.chords), nums: M.MOTIONS.flatMap(m => [m.name, '']), bars: [1, 3, 5] };
const ivText = e => e.ivs ? e.ivs.map(i => `${i.gen}`) : null;

export const PAGES = [
  {
    kicker: "Chương 4", title: "Chức năng hợp âm, kết và câu nhạc", sub: "đối âm và nối bè bốn phần",
    body: `
      <p class="lede">Một hợp âm trong một bản chorale là bốn giai điệu vang cùng lúc: soprano, alto, tenor và bass. <b>Nối bè (voice leading)</b> là cách mỗi giai điệu trong số đó chuyển tới nốt kế tiếp khi hòa âm thay đổi.</p>
      <p>Hình này chơi một câu nhạc trong ${P.keyName}: ${prog(P)}. Mỗi bè lướt tới cao độ kế tiếp và để lại nốt của nó phía sau; các thanh nối các nốt của mỗi bè thành một đường, và đường của soprano, giai điệu, màu xanh.</p>
      ${satb(P, { label: `Một câu nhạc bốn bè trong ${P.keyName}: ${P.nums.join(', ')}` })}
      <p>Các hợp âm có nhiệm vụ của chúng. ${rn('I')} là <b>chủ</b>, nhà; ${rn('IV')} là một <b>tiền át</b>, dẫn đi xa; ${rn('V')} là <b>át</b>, kéo trở lại chủ. Câu nhạc kết bằng V–I ở thể gốc và ${deg(1)} ở soprano: một <b>kết hoàn toàn đủ</b>, cách kết thúc mạnh nhất.</p>
      <p>Chương này theo các quy ước viết bè thế kỷ 18 (phong cách các bản chorale của Bach): trước hết hai bè, soprano đối với bè trầm; rồi bốn bè, với các quy tắc về khoảng cách, nhân đôi và di chuyển; rồi chức năng hòa âm và các kết khép câu nhạc; và cuối cùng là các hợp âm bảy, mà các nốt có khuynh hướng của chúng phải được giải quyết.</p>
      <p>Trong kỳ thi, các kỹ năng này được kiểm tra trực tiếp: bạn viết bốn bè từ một bè trầm ghi số và từ các số La Mã, thêm một bè trầm cho một giai điệu, ký âm soprano và bè trầm của một tiến trình bạn nghe, và phát hiện các lỗi nối bè. Mỗi lỗi có một mức trừ điểm công bố, và chương này đánh dấu từng lỗi bằng màu đỏ.</p>`,
    cam: { target: [ST.phrase, 2.6, 0], az: -4, el: 8, dist: 58 }, lit: 'chorale', look: {}, scene: 'phrase',
    fig: "Bốn bè, một câu nhạc",
  },
  {
    kicker: '4.1', title: "Nối bè và chuyển động", sub: "song song, cùng hướng, xiên, ngược chiều",
    body: `
      <p class="lede">Nối bè mô tả cách mỗi bè di chuyển từ hợp âm này sang hợp âm kế. Nó phải viết, bố trí và nhân đôi mỗi hợp âm đúng cách, giữ mỗi đường nhạc mượt mà, giữ cho các bè độc lập, và giải quyết các nốt có khuynh hướng theo cách phong cách đòi hỏi (nốt bảy của hợp âm đi xuống theo bậc).</p>
      <p>Giữa hai bè bất kỳ, bước từ hợp âm này sang hợp âm kế là một trong bốn kiểu chuyển động:</p>
      <ul>
        <li><b>Song song</b>: cả hai bè đi cùng hướng với cùng một quãng giai điệu.</li>
        <li><b>Cùng hướng</b>: cả hai đi cùng hướng, với các quãng khác nhau.</li>
        <li><b>Xiên</b>: một bè giữ nốt trong khi bè kia di chuyển.</li>
        <li><b>Ngược chiều</b>: các bè đi theo hướng ngược nhau.</li>
      </ul>
      ${satb(motE, { label: "Soprano và bè trầm từ C trưởng: chuyển động song song, cùng hướng, xiên và ngược chiều" })}
      <p>Hình này bắt đầu mỗi kiểu từ cùng âm thanh C trưởng (${sh(M.MOTIONS[0].s[0])} trên ${sh(M.MOTIONS[0].b[0])}, một quãng mười) và di chuyển cả hai bè; các mũi tên cho thấy mỗi bè đi hướng nào.</p>
      <p>Chuyển động ngược chiều và xiên làm các bè nghe độc lập nhất. Chuyển động song song thì được ở quãng ba, quãng sáu và quãng mười, nhưng chuyển động giữa các bè ngoài nên đa dạng: không bao giờ quá ba quãng ba song song hoặc ba quãng sáu song song liên tiếp. Các quãng <i>đúng</i> song song, quãng năm và quãng tám, là lỗi (4.2): hai bè hòa làm một.</p>`,
    cam: { target: [ST.motion + 0.4, 2.8, 0], az: -4, el: 8, dist: 40 }, lit: 'motion', look: {}, scene: 'motion',
    fig: "Bốn kiểu chuyển động",
  },
  {
    kicker: '4.1', title: "Đối âm soprano–bè trầm", sub: "trước hết là hai bè ngoài tốt",
    body: `
      <p class="lede">Soprano và bè trầm là những bè mà người nghe nghe rõ nhất: giai điệu ở trên, nền tảng của hòa âm ở dưới. Viết bè bắt đầu bằng một cặp bè ngoài mạnh.</p>
      ${satb(cpE, { d: 'q', over: CP.ivs.map(i => `${i.gen}`), label: `Một soprano và bè trầm trong ${T.keyName(M.CP_KEY)}, với quãng trên bè trầm ở mỗi phách`, bpm: 72 })}
      <p>Phía trên khuông nhạc là quãng giữa hai bè ở mỗi phách, một quãng ghép được rút gọn thành quãng đơn (một quãng mười tính là 3). Các quy ước:</p>
      <ul>
        <li><b>Giai điệu.</b> Các bè trên chủ yếu đi theo bậc. Các quãng giai điệu của chúng là quãng hai và quãng ba trưởng và thứ, quãng bốn đúng và quãng năm đúng: không có quãng tăng hay giảm, không có gì lớn hơn quãng năm.</li>
        <li><b>Hòa âm.</b> Nốt đối nốt, các bè ngoài tạo thành các quãng thuận: quãng ba, quãng sáu và quãng mười, với quãng năm đúng và quãng tám để thêm đa dạng. Một quãng bốn so với bè trầm chỉ dùng được trong mẫu sáu-bốn (kết, lân cận hoặc qua).</li>
        <li><b>Độc lập.</b> Đa dạng hóa chuyển động, với nhiều chuyển động ngược chiều. Một quãng năm đúng hoặc quãng tám không được đi đến một quãng cùng loại giữa cùng các bè, theo chuyển động song song hoặc ngược chiều.</li>
        <li><b>Cảm âm</b> ở soprano hoặc bè trầm không bao giờ được nhân đôi và giải quyết đi lên theo bậc đến chủ.</li>
        <li><b>Các nốt chromatic</b> thì được trong ngữ cảnh, nhưng tránh <b>đối quan hệ chéo (cross relation)</b>: nốt chưa biến đổi (F) ở một bè ngay trước dạng biến đổi của nó (F♯) ở bè khác.</li>
      </ul>
      <p>Cặp này có các quãng ${CP.ivs.map(i => i.gen).join(', ')}, và các chuyển động của nó là ${[...new Set(CP.motions)].join(', ')}. Nó kết bằng ${deg(2)}–${deg(1)} trên ${deg(5)}–${deg(1)}: một kết ${CP.cad.name}.</p>`,
    cam: { target: [ST.cp + 1.5, 2.6, 0], az: -3, el: 6, dist: 84 }, lit: 'cpsop', look: {}, scene: 'cp',
    fig: "Hai bè, từng quãng một",
  },
  {
    kicker: '4.1', title: "Bè trầm, hòa âm ngụ ý và câu nhạc", sub: "một bè trầm nói gì về các hợp âm; các câu nhạc kết ở đâu",
    body: `
      <p class="lede">Một bè trầm, đặc biệt dưới một giai điệu, ngụ ý cả các hợp âm. Số La Mã gọi tên chúng, với số Ả Rập cho thể đảo; một phần phân tích chỉ đúng nếu mọi nốt có thể được giải thích bằng các hợp âm mà nó nêu.</p>
      ${satb(cpE, { d: 'q', label: `Cùng soprano và bè trầm ấy, với hòa âm mà chúng ngụ ý`, bpm: 72 })}
      <p>Dưới cặp bè ở trên, ${CP.b.map((n, i) => `${T.show(n, false)} (${rn(CP.nums[i])})`).join(', ')}: nốt soprano ở mỗi phách thuộc hợp âm mà bè trầm ngụ ý. Để giữ cho tiến trình ngụ ý mạnh:</p>
      <ul>
        <li>Các hợp âm ba chủ, thượng âm, hạ át và át (${rn('I')}, ${rn('ii')}, ${rn('IV')}, ${rn('V')}) là đủ cho một tiến trình chấp nhận được.</li>
        <li>Chỉ lặp một hợp âm ở cùng thể từ phách mạnh sang phách yếu (một câu nhạc có thể bắt đầu bằng một lần lặp ở phách yếu).</li>
        <li>Bè trầm nhảy quãng nhiều hơn các bè trên. Các bước nhảy được phép: quãng ba, quãng bốn đúng và quãng năm đúng, quãng sáu và quãng tám, và một quãng năm giảm đi xuống nếu nó được giải quyết. Sau một bước nhảy quãng tám, đổi hướng; hai bước nhảy cùng hướng phải phác họa một hợp âm ba. Cân bằng giữa đi bậc và nhảy quãng, đi lên và đi xuống.</li>
        <li>Các nốt trầm lặp lại bắt đầu ở phách mạnh (trừ khi ở đầu câu nhạc, hoặc cho một nốt lưu).</li>
        <li>Tiết tấu: trong một bản chorale, bè trầm chủ yếu đi bằng nốt đen, với một số nốt trắng và nốt móc đơn. Một bè trầm 4/4 chỉ toàn nốt trắng là không điển hình.</li>
      </ul>
      <p>Âm nhạc được tạo từ các <b>câu nhạc</b>, những ý nhạc trọn vẹn kết thúc bằng một <b>kết (cadence)</b>, một điểm nghỉ chấm câu cho âm nhạc. Các câu nhạc bốn và tám ô nhịp là phổ biến. Một bè trầm ngụ ý một kết ở mỗi cuối câu, và kết cuối phải là một kết hoàn toàn đủ (4.3).</p>
      <p>Khi bạn chép nhạc theo đọc, hãy viết soprano đúng quãng tám của nó; một bè trầm viết lệch một quãng tám vẫn được chấp nhận. Mọi nốt bạn viết phải được giải thích trong các số La Mã của bạn.</p>
      ${listen(CP.b.map(n => n + 'q').join(' '), { bpm: 72, text: "Chơi riêng bè trầm" })}`,
    cam: { target: [ST.cp + 1.5, 1.6, 0], az: 3, el: 10, dist: 80 }, lit: 'cpbass', look: {}, scene: 'cp',
    fig: "Bè trầm ngụ ý các hợp âm",
  },
  {
    kicker: '4.2', title: "Bốn bè: SATB", sub: "âm vực, khoảng cách, thể hẹp và thể rộng",
    body: `
      <p class="lede">Các đường nhạc được gọi theo vị trí của chúng: <b>soprano, alto, tenor và bass</b> (SATB), từ cao xuống thấp. Các bản phối chorale và bài tập bè trầm ghi số được viết theo kết cấu bốn bè này.</p>
      <p>Trên khuông nhạc kép, soprano và alto dùng chung khuông khóa Sol (đuôi soprano hướng lên, alto hướng xuống) còn tenor và bass dùng chung khuông khóa Fa (tenor hướng lên, bass hướng xuống). Mỗi bè giữ trong âm vực của nó:</p>
      ${tbl(['voice', 'range'], 'SATB'.split('').map(v => [M.VOICE_NAMES[v], M.RANGES[v].map(sh).join('–')]))}
      <p>Trong các âm vực đó, nhà soạn nhạc tự do phân bố các nốt hợp âm, nhờ vậy cùng một hợp âm có nhiều <b>cách sắp xếp bè (voicing)</b>. Hai quy tắc chi phối chúng:</p>
      <ul>
        <li><b>Khoảng cách.</b> Các bè trên liền kề (soprano–alto, alto–tenor) cách nhau tối đa một quãng tám. Tenor và bass có thể cách xa hơn.</li>
        <li><b>Thứ tự.</b> Giữ soprano trên alto trên tenor trên bass: không có <b>bè đổi chỗ</b>.</li>
      </ul>
      <p>Ở <b>thể hẹp</b>, ba bè trên gần nhau nhất mà các nốt hợp âm cho phép: không còn nốt hợp âm nào lọt vào giữa các bè kề nhau. Mọi khoảng cách khác là <b>thể rộng</b>. Hình này cho thấy ${rn('I')} trong C theo cả hai cách, với khoảng trống giữa các bè trên liền kề màu xanh.</p>
      ${satb({ key: 'C', keyName: "C trưởng", chords: M.SPACING.map(e => e.chords[0]), nums: ['I', 'I'] }, { under: M.SPACING.map(e => e.name), label: "C trưởng ở thể hẹp, rồi ở thể rộng" })}`,
    cam: { target: [ST.ranges + 0.6, 2.8, 0], az: -4, el: 8, dist: 56 }, lit: 'ranges', look: {}, scene: 'ranges',
    fig: "Bốn âm vực, hai cách bố trí",
  },
  {
    kicker: '4.2', title: "Viết nốt và nhân đôi", sub: "bốn bè, ba nốt hợp âm",
    body: `
      <p class="lede">Một hợp âm ba có ba nốt còn một bản chorale có bốn bè, nên một thành viên của hợp âm bị <b>nhân đôi</b>. Nhân đôi nốt nào là vấn đề quy ước, và cảm âm cùng nốt bảy của hợp âm không bao giờ là nốt đó.</p>
      <p>Trước hết hãy viết đúng mọi hợp âm, với các dấu hóa mà nó cần: trong giọng thứ, ${rn('V')} và ${rn('viio')} cần cảm âm nâng, điều mà hóa biểu không cung cấp. Rồi nhân đôi:</p>
      <ul>
        <li>Trong một hợp âm ba, nhân đôi <b>gốc</b> bất cứ khi nào việc nối bè cho phép. Có thể nhân đôi quãng ba hoặc quãng năm khi điều đó dẫn bè tốt hơn.</li>
        <li>Luôn nhân đôi một <b>nốt không có khuynh hướng</b>: không bao giờ là cảm âm, không bao giờ là nốt bảy của hợp âm.</li>
        <li>Trong một hợp âm <b>sáu-bốn</b>, nhân đôi bè trầm.</li>
        <li>Nếu bỏ quãng năm khỏi một hợp âm bảy ở thể gốc, nhân đôi gốc.</li>
        <li>Sau một V7 đầy đủ ở thể gốc, chủ có thể có ba gốc và một quãng ba, và không có quãng năm.</li>
      </ul>
      <p>Quãng năm (không bao giờ là quãng ba) có thể bị bỏ khỏi một hợp âm ba ở thể gốc. Mọi hợp âm đảo đều được viết đầy đủ.</p>
      ${satb({ key: 'C', keyName: "C trưởng", chords: M.DOUBLING.map(e => e.chords[0]), nums: M.DOUBLING.map(e => e.nums[0]) }, { d: 'w', mark: (v, i) => M.tendency(M.DOUBLING[i], M.DOUBLING[i].chords[0][v]) ? '~' : M.DOUBLING[i].count[M.DOUBLING[i].members[v]] > 1 ? '!' : '', bpm: 50, label: "Sáu hợp âm trong C trưởng, nốt nhân đôi màu đỏ, nốt có khuynh hướng màu xanh" })}
      <p>Trong hình, mỗi bè rơi vào ngăn của thành viên hợp âm mà nó hát. Một ngăn chứa hai bè (màu đỏ) là thành viên được nhân đôi; các thẻ xanh là nốt có khuynh hướng, luôn một mình trong ngăn của chúng.</p>
      ${tbl(['chord', "cách sắp xếp bè (S A T B)", 'members'], M.DOUBLING.map(e => [rn(e.nums[0]), e.chords[0].map(sh).join(' '), M.MEMBERS.map((m, i) => e.count[i] ? `${m}${e.count[i] > 1 ? ` ×${e.count[i]}` : ''}` : '').filter(Boolean).join(', ')]))}`,
    cam: { target: [ST.doubling + 0.6, 3.0, 0], az: -4, el: 10, dist: 52 }, lit: 'members', look: {}, scene: 'doubling',
    fig: "Các bè vào các thành viên hợp âm",
  },
  {
    kicker: '4.2', title: "Quãng năm và quãng tám song song", sub: "các quãng đúng không được lặp lại giữa cùng các bè",
    body: `
      <p class="lede">Nếu hai bè tạo thành một quãng năm đúng, chúng phải chuyển đến một quãng nào đó khác chứ không phải một quãng năm đúng nữa; quãng tám hay quãng một cũng vậy. Hai quãng thuận hoàn toàn liên tiếp làm các bè nghe như một, và đường nhạc bị mất.</p>
      <p>Quy tắc bao gồm ba trường hợp, mỗi trường hợp là một kết nối 0 điểm trong kỳ thi:</p>
      <ul>
        <li><b>Quãng năm và quãng tám song song</b>: cùng một quãng đúng, hợp âm này đến hợp âm khác, các bè đi cùng hướng.</li>
        <li><b>Quãng năm và quãng tám ngược chiều</b>: cùng một quãng đạt được bằng cách đi theo hướng ngược nhau (quãng năm đến quãng mười hai, quãng tám đến quãng mười lăm).</li>
        <li>Quãng năm và quãng tám <b>từ phách này sang phách kia</b>: ở các phách liên tiếp, dù có một hợp âm ở giữa.</li>
      </ul>
      ${satb(EA0, { mark: pairMark(EA0, EA0.errors[0]), label: `${EA0.nums.join(' to ')} với quãng năm song song giữa tenor và bè trầm` })}
      <p>Ở trên, ${prog(EA0)} có tenor và bè trầm ở quãng năm hai lần, ${EA0.chords.map(c => `${T.show(c[2])} over ${T.show(c[3])}`).join(', then ')}. Cách sửa (cuối cùng trong hình) giữ âm chung ${T.show(EA4.chords[0][0], false)} ở soprano và cho alto và tenor đi theo bậc đến các nốt gần nhất của hợp âm mới, nên tenor đến một quãng ba trên bè trầm thay vì một quãng năm:</p>
      ${satb(EA4, { label: `${EA4.nums.join(' to ')} không có song song` })}
      <p>Ba thói quen ngăn được hầu hết các lỗi song song: giữ âm chung trong cùng một bè; cho các bè trên đi theo bậc đến nốt hợp âm gần nhất; và cho chúng đi ngược (ngược chiều) với bè trầm. Một quãng năm đúng có thể chuyển sang quãng năm giảm, và một quãng năm được giữ mà không bè nào di chuyển thì không phải là song song.</p>
      <p>Hình kiểm tra từng ví dụ theo cách mà mã lý thuyết kiểm tra mọi cách sắp xếp bè trong cuốn sách này: so sánh mọi cặp bè trong cả hai hợp âm. ${M.ERRORS_A.filter(e => e.errors.length).map(e => `${e.name}: ${e.errors.map(M.errText).join(', ')}`).join('; ')}.</p>`,
    cam: { target: [ST.errorsA, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'errA', look: {}, scene: 'errorsA',
    fig: "Các lỗi song song, được đánh dấu",
  },
  {
    kicker: '4.2', title: "Quãng năm ẩn, chồng bè, đổi chỗ bè và khoảng cách", sub: "các kiểm tra khác trên mọi kết nối",
    body: `
      <p class="lede">Beyond parallels, a handful of other errors cost points on the exam (each 1 of 2 points for the connection, unless otherwise noted).</p>
      <ul>
        <li><b>Hidden (direct) fifths and octaves.</b> The outer voices move in similar motion into a perfect fifth or octave. Acceptable when the soprano moves by step; an error when the soprano leaps.</li>
        <li><b>Unequal fifths.</b> A diminished fifth moving to a perfect fifth. Rising, it is allowed only between upper voices passing from I to I<sup>6</sup> (I–V<sup>4</sup><sub style="margin-left:-.55em">3</sub>–I<sup>6</sup>, I–vii°<sup>6</sup>–I<sup>6</sup>); falling, it is allowed between upper voices; with the bass, never. A perfect fifth may always move to a diminished one. The diminished fifth's natural resolution is inward, to a third.</li>
        <li><b>Overlapping voices.</b> A voice moves past where its neighbour just was: the lower voice above the upper voice's previous note, or the upper below the lower's.</li>
        <li><b>Crossed voices</b>, within one chord: a lower voice above a higher one.</li>
        <li><b>Spacing</b>: more than an octave between adjacent upper voices.</li>
        <li><b>Melodic leaps</b> that are augmented (an augmented second), a tritone, or larger than a fifth in an upper voice: 0 points.</li>
      </ul>
      ${satb(EB1, { mark: pairMark(EB1, EB1.errors[0]), label: `${EB1.nums.join(' to ')}: quãng tám ẩn, soprano nhảy lên một quãng tám với bè trầm` })}
      <p>Above, soprano and bass rise together into an octave, ${EB1.chords.map(c => `${T.show(c[0], false)}/${T.show(c[3], false)}`).join(' to ')}, the soprano by leap: hidden octaves. Below, the alto leaps up to ${T.show(EB2.chords[1][1])}, above the note the soprano just sang (${T.show(EB2.chords[0][0])}): overlapping voices.</p>
      ${satb(EB2, { mark: pairMark(EB2, EB2.errors[0]), label: `${EB2.nums.join(' to ')}: alto chồng lên soprano` })}
      <p>The figure runs five examples, each with exactly one error: ${M.ERRORS_B.map(e => e.name).join(', ')}.</p>`,
    cam: { target: [ST.errorsB, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'errB', look: {}, scene: 'errorsB',
    fig: "Quãng năm ẩn, chồng bè, đổi chỗ bè",
  },
  {
    kicker: '4.3', title: "Tiến trình hòa âm và chức năng", sub: "chủ, tiền át, át; tiết tấu hòa âm",
    body: `
      <p class="lede">Âm nhạc là <b>điệu tính (tonal)</b> khi các cao độ của nó được tổ chức quanh một cao độ trung tâm, âm chủ, và mọi cao độ khác liên hệ với nó trong một thứ bậc cố định. Đây là hệ thống của nhạc phương Tây từ khoảng 1650 đến 1900, <b>thực hành chung (common practice)</b>, và của nhiều nhạc đại chúng, dân gian và jazz kể từ đó.</p>
      <p>Một <b>tiến trình hòa âm</b> là chuỗi các hợp âm dưới một đoạn nhạc, viết bằng số La Mã (với số Ả Rập cho các thể đảo). Trong nhạc điệu tính, mỗi hợp âm có một <b>chức năng</b>, vai trò của nó trong tiến trình:</p>
      ${tbl(['function', "hợp âm (trưởng)", 'role'], [["chủ (T)", M.FN_TILES.T.map(rn).join(', '), "sự ổn định, nhà"], ["tiền át (PD)", M.FN_TILES.PD.map(rn).join(', '), "dẫn đến át"], ["át (D)", M.FN_TILES.D.map(rn).join(', '), "căng thẳng được giải quyết về chủ"]])}
      <p>Tiến trình cơ bản nhất, tiến trình xác lập một giọng, là <b>chủ–át–chủ</b>. Thêm một tiền át cho ta mô hình câu nhạc T–PD–D–T. Thẻ trong hình nhảy qua ${M.FN_PATH.map(rn).join('–')}.</p>
      <p>Các tiến trình thực hành chung theo những chuẩn mực này. Đi ngược lại chúng, như V đến IV (phổ biến trong một số nhạc đại chúng), được gọi là <b>retrogression</b>, và bị tránh.</p>
      <p><b>Tiết tấu hòa âm</b> là tốc độ mà các hợp âm đổi. Dưới đây, các hợp âm đổi một lần mỗi ô nhịp, rồi hai lần ở ô nhịp thứ ba: tiết tấu hòa âm tăng tốc về phía kết, như nó thường làm.</p>
      ${satb(M.HR, { time: '4/4', label: `${M.HR.nums.join(', ')} trong C trưởng: một hợp âm mỗi ô nhịp, rồi hai` })}`,
    cam: { target: [ST.function, 0.4, 0], az: -3, el: 8, dist: 56 }, lit: 'fnpath', look: {}, scene: 'function',
    fig: "Chủ, tiền át, át",
  },
  {
    kicker: '4.3', title: "Các kết hoàn toàn (authentic)", sub: "V đến I: đủ và thiếu",
    body: `
      <p class="lede"><b>Kết (cadence)</b> là điểm nghỉ kết thúc một câu nhạc, được tạo bởi vài công thức hợp âm chuẩn. Một kết có thể <b>trọn vẹn</b> (hoàn toàn đủ, plagal) hoặc <b>chưa trọn vẹn</b> (nửa, hoàn toàn thiếu, lừa).</p>
      <ul>
        <li><b>Kết hoàn toàn đủ</b> (PAC): V (hoặc V7) đến I, cả hai ở thể gốc, với ${deg(1)} ở soprano lúc cuối. Cách khép mạnh nhất; kết cuối của một bản nhạc phải là kết này.</li>
        <li><b>Kết hoàn toàn thiếu</b> (IAC): cũng V đến I, nhưng một hợp âm bị đảo hoặc soprano kết ở ${deg(3)} hoặc ${deg(5)}.</li>
      </ul>
      ${satb(PAC, { mark: (v, i) => i === 1 && v === 0 ? '~' : '', label: `Một kết hoàn toàn đủ trong ${PAC.keyName}` })}
      ${satb(IAC, { mark: (v, i) => i === 1 && v === 0 ? '~' : '', label: `Một kết hoàn toàn thiếu trong ${IAC.keyName}, soprano kết ở bậc ${IAC.sopDeg}` })}
      <p>Cái thứ hai kết với ${deg(IAC.sopDeg)} ở trên cùng, và cái thứ ba trong hình, ${prog(IAC6)}, đặt át ở thể đảo một: cả hai đều thiếu. Hãy nghe chúng kém dứt khoát đến mức nào.</p>
      <p>Một bản nhạc giọng thứ có thể kết bằng một chủ trưởng: <b>quãng ba Picardy</b>, quãng ba nâng (${T.show(PIC.chords[1][1], false)} trong ${PIC.keyName}) nâng hợp âm cuối lên.</p>
      ${satb(PIC, { mark: (v, i) => i === 1 && v === 1 ? '!' : '', label: `Một quãng ba Picardy trong ${PIC.keyName}: V đến một I trưởng` })}`,
    cam: { target: [ST.cadA, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'cadA', look: {}, scene: 'cadA',
    fig: "V đến I",
  },
  {
    kicker: '4.3', title: "Các kết nửa, plagal và lừa", sub: "kết ở V; IV đến I; V đến vi",
    body: `
      <p class="lede">Các kết còn lại hoặc dừng trước chủ hoặc đến chủ bằng cách khác.</p>
      <ul>
        <li><b>Kết nửa</b> (HC): câu nhạc kết ở V, đến từ bất kỳ hợp âm nào (${rn('I')}, ${rn('IV')}, ${rn('ii6')}…). Nó nghe như một câu hỏi.</li>
        <li><b>Kết nửa Phrygian</b>: trong giọng thứ, ${rn('iv6')}–${rn('V')}. Bè trầm đi xuống một bán cung, ${deg(6)} đến ${deg(5)}, trong khi soprano đi lên.</li>
        <li><b>Kết plagal</b> (PC): ${rn('IV')}–${rn('I')} (${rn('iv')}–${rn('i')} trong giọng thứ), thường được thêm sau một kết hoàn toàn đủ: phần kết “amen” của một bài thánh ca. Nó trọn vẹn.</li>
        <li><b>Kết lừa</b> (DC): ${rn('V')} đi đến ${rn('vi')} (${rn('VI')} trong giọng thứ) thay vì ${rn('I')}. Cảm âm vẫn đi lên chủ, ở đây là quãng ba của ${rn('vi')}, nên quãng ba đó được nhân đôi; các bè trên khác đi xuống.</li>
      </ul>
      ${satb(HC, { mark: (v, i) => i === 1 ? '!' : '', label: `Một kết nửa trong ${HC.keyName}` })}
      ${satb(PHC, { mark: (v, i) => v === 3 ? '~' : '', label: `Một kết nửa Phrygian trong ${PHC.keyName}` })}
      ${satb(PC, { label: `Một kết plagal trong ${PC.keyName}` })}
      ${satb(DC, { mark: (v, i) => i === 1 && v === 1 ? '~' : '', label: `Một kết lừa trong ${DC.keyName}` })}
      <p>Trong cả sáu, chỉ có kết hoàn toàn đủ và kết plagal là trọn vẹn. Các kết đánh dấu điểm cuối của các câu nhạc, và cách các câu nhạc kết thúc định hình hình thức của một bản nhạc.</p>`,
    cam: { target: [ST.cadB, 3.2, 0], az: -4, el: 8, dist: 46 }, lit: 'cadB', look: {}, scene: 'cadB',
    fig: "Nửa, plagal, lừa",
  },
  {
    kicker: '4.4', title: "Các hợp âm bảy trong bốn bè", sub: "V7: viết nốt, nhân đôi, quãng năm bị bỏ",
    body: `
      <p class="lede">Một hợp âm bảy có bốn nốt cho bốn bè, nên không cần nhân đôi gì, trừ khi bỏ quãng năm.</p>
      <ul>
        <li><b>Quãng năm</b> của một hợp âm bảy át ở thể gốc có thể bị bỏ nếu nó giúp nối bè; khi đó gốc được nhân đôi. Đừng bao giờ bỏ quãng ba hoặc nốt bảy.</li>
        <li>Các hợp âm bảy đảo luôn đầy đủ (4.5).</li>
        <li>Đừng bao giờ nhân đôi một nốt có khuynh hướng: cảm âm hoặc nốt bảy của hợp âm.</li>
      </ul>
      <p>V7 đến I ở thể gốc có một sự đánh đổi sẵn có. Khi nốt bảy đi xuống ${deg(3)} và cảm âm đi lên ${deg(1)}, một V7 <b>đầy đủ</b> dẫn đến một I <b>không đầy đủ</b> (ba gốc và một quãng ba), và một V7 <b>không đầy đủ</b> (gốc nhân đôi, không có quãng năm) dẫn đến một I đầy đủ.</p>
      ${satb(S0, { mark: tendMark(S0), label: `${S0.nums.join(', ')} trong ${S0.keyName}: V7 không đầy đủ đến I đầy đủ` })}
      ${satb(S1, { mark: tendMark(S1), label: `${S1.nums.join(', ')} trong ${S1.keyName}: V7 đầy đủ đến I không đầy đủ` })}
      <p>Trong các bản nhạc này và trong hình, nốt bảy và sự giải quyết của nó màu đỏ còn cảm âm và sự giải quyết của nó màu xanh. ${S0.tend.map(t => `${t.kind} ${T.show(t.from, false)} đi đến ${T.show(t.to, false)}`).join('; ')}.</p>`,
    cam: { target: [ST.seventh, 3.0, 0], az: -4, el: 8, dist: 50 }, lit: 'v7', look: {}, scene: 'seventh',
    fig: "V7 đến I",
  },
  {
    kicker: '4.4', title: "Tiếp cận và giải quyết nốt bảy", sub: "vào bằng âm chung hoặc đi bậc; ra đi xuống một bậc",
    body: `
      <p class="lede">Nốt bảy của hợp âm là một nghịch âm, và phong cách xử lý nó cẩn thận ở cả hai phía: bè đến nó thế nào, và đi tiếp đến đâu.</p>
      <ul>
        <li><b>Tiếp cận</b> nó bằng âm chung (nốt được giữ từ hợp âm trước, một nốt bảy được chuẩn bị) hoặc bằng bậc. Nếu cả hai đều không được, một bước nhảy lên là có thể, hoặc hiếm khi là một bước nhảy xuống một quãng ba. Một bước nhảy xuống quãng bốn trở lên vào một nốt bảy bị mất một điểm.</li>
        <li><b>Giải quyết</b> nó đi xuống theo bậc. Một nốt bảy không được giải quyết, hoặc được giải quyết theo cách nào khác, là một kết nối 0 điểm.</li>
        <li>Hai ngoại lệ: trong ${rn('I')}–${rn('V43')}–${rn('I6')} nốt bảy có thể đi lên theo bậc, song song quãng mười với bè trầm; và nốt bảy có thể được giữ sang hợp âm kế trước khi đi xuống (như từ ${rn('ii7')} đến một hợp âm sáu-bốn kết).</li>
      </ul>
      ${satb(S2, { mark: tendMark(S2), label: `${S2.nums.join(', ')} trong ${S2.keyName}: nốt bảy được chuẩn bị như một âm chung` })}
      <p>Ở trên, nốt bảy của ${rn('V7')}, ${T.show(S2.sevenths[0].from, false)}, đã vang lên trong ${rn('IV')} (ở ${M.VOICE_NAMES['SATB'[S2.sevenths[0].v]]}), và đi xuống ${T.show(S2.sevenths[0].to, false)}.</p>
      <p>Cảm âm ở một bè ngoài phải đi lên chủ. Ở một bè trong, nó có thể thay vào đó rơi xuống ${deg(5)} để hợp âm chủ được đầy đủ.</p>
      ${satb(M.V43_UP, { mark: tendMark(M.V43_UP), label: `${M.V43_UP.nums.join(', ')} trong ${M.V43_UP.keyName}: nốt bảy đi lên ở soprano` })}
      <p>Ngoại lệ: ${M.V43_UP.chords.map(c => T.show(c[0], false)).join('–')} ở soprano trên ${M.V43_UP.chords.map(c => T.show(c[3], false)).join('–')} ở bè trầm, nốt bảy đi lên giữa hai hợp âm chủ.</p>`,
    cam: { target: [ST.seventh + 0.4, 3.4, 0], az: 4, el: 10, dist: 44 }, lit: 'v7', look: {}, scene: 'seventh',
    fig: "Quãng bảy đi xuống",
  },
  {
    kicker: '4.5', title: "Các hợp âm bảy át đảo", sub: "V65, V43, V42: một bè trầm đi theo bậc",
    body: `
      <p class="lede">Các hợp âm bảy đảo cho phép bè trầm đi theo bậc giữa các hợp âm, nên chúng xuất hiện trong các tiến trình dài hơn. Việc nối bè vào và ra khỏi chúng mượt mà, ít hoặc không có bước nhảy.</p>
      ${tbl(['figure', 'bass', "giải quyết thông thường"], [[rn('V65'), `quãng ba, ${deg(7)} (cảm âm)`, `lên ${deg(1)}: ${rn('I')}`], [rn('V43'), `quãng năm, ${deg(2)}`, `đến ${deg(1)} hoặc ${deg(3)}: ${rn('I')} hoặc ${rn('I6')}`], [rn('V42'), `nốt bảy, ${deg(4)}`, `xuống ${deg(3)}: ${rn('I6')}`]])}
      <p>Các hợp âm bảy đảo được viết đầy đủ, cả bốn nốt. Các nốt có khuynh hướng của chúng xuất hiện mỗi nốt một lần, không bao giờ nhân đôi, và giải quyết như chúng hướng tới: nốt bảy đi xuống một bậc, cảm âm đi lên.</p>
      ${satb(I65, { mark: tendMark(I65), label: `${I65.nums.join(', ')} trong ${I65.keyName}` })}
      ${satb(I43, { mark: tendMark(I43), label: `${I43.nums.join(', ')} trong ${I43.keyName}` })}
      ${satb(I42, { mark: tendMark(I42), label: `${I42.nums.join(', ')} trong ${I42.keyName}` })}
      <p>Trong ${rn('V42')} nốt bảy ở bè trầm, nên bè trầm phải đi xuống: ${T.show(I42.chords[1][3], false)} đến ${T.show(I42.chords[2][3], false)}, đó là lý do ${rn('V42')} đi đến ${rn('I6')}. Trong ${rn('V65')} cảm âm ở bè trầm, một bè ngoài, nên bè trầm phải đi lên chủ.</p>`,
    cam: { target: [ST.invA, 3.0, 0], az: -4, el: 8, dist: 50 }, lit: 'inv', look: {}, scene: 'invA',
    fig: "Ba thể đảo của V7",
  },
  {
    kicker: '4.5', title: "Các hợp âm bảy cảm âm", sub: "vii°7 và viiø7",
    body: `
      <p class="lede">Hợp âm bảy xây trên cảm âm có hai dạng: <b>giảm hoàn toàn</b> (${rn('viio7')}) và <b>nửa giảm</b> (${rn('viiø7')}). Trong giọng thứ, với cảm âm nâng, nó giảm hoàn toàn; trong giọng trưởng nó nửa giảm (một hợp âm giảm hoàn toàn trong giọng trưởng mượn ${tex.inline('\\flat\\hat{6}')} từ giọng thứ).</p>
      ${tbl(['key', 'chord', 'notes', 'quality'], [[LT7.keyName, rn('viio7'), T.roman(LT7.key, 'viio7').names.map(n => T.show(n + '4', false)).join(' '), T.QUALITY_NAMES[T.roman(LT7.key, 'viio7').quality]], [LTH.keyName, rn('viiø7'), T.roman(LTH.key, 'viiø7').names.map(n => T.show(n + '4', false)).join(' '), T.QUALITY_NAMES[T.roman(LTH.key, 'viiø7').quality]]])}
      <p>Nó có hai chức năng:</p>
      <ul>
        <li><b>Át</b>: nó thay cho V hoặc V7. Nó là V7 không có gốc: trong ${LT7.keyName}, ${T.roman(LT7.key, 'viio7').names.map(n => T.show(n + '4', false)).join(' ')} chung ba nốt với V7 (${T.roman(LT7.key, 'V7').names.map(n => T.show(n + '4', false)).join(' ')}).</li>
        <li><b>Kéo dài chủ</b>: giữa hai hợp âm chủ, trong nối bè theo bậc, như ${rn('i')}–${rn('viio43')}–${rn('i6')}.</li>
      </ul>
      ${satb(LT7, { mark: tendMark(LT7), label: `${LT7.nums.join(', ')} trong ${LT7.keyName}` })}
      ${satb(LT43, { mark: tendMark(LT43), label: `${LT43.nums.join(', ')} trong ${LT43.keyName}` })}
      <p>Hãy giải quyết nó như một át: gốc (cảm âm) đi lên chủ, nốt bảy đi xuống theo bậc, và các quãng năm giảm của nó thu vào thành quãng ba. Mọi thể đảo đều được viết đầy đủ, các nốt có khuynh hướng không nhân đôi.</p>
      <p>Trong ${rn('viiø7')}–${rn('I')}, hãy để ý ${deg(2)} và ${deg(6)}: nếu ${deg(6)} nằm cao hơn ${deg(2)} một quãng năm và cả hai đi xuống, đến ${deg(5)} và ${deg(1)}, chúng tạo thành quãng năm song song. Thay vào đó hãy cho ${deg(2)} đi lên ${deg(3)}.</p>
      ${satb(LTH, { mark: tendMark(LTH), label: `${LTH.nums.join(', ')} trong ${LTH.keyName}` })}`,
    cam: { target: [ST.invB, 3.0, 0], az: -4, el: 8, dist: 50 }, lit: 'ltsev', look: {}, scene: 'invB',
    fig: "Nốt bảy cảm âm",
  },
];

const names = e => e.chords.map(c => c.map(n => T.show(n, false)).join(' ')).join(' → ');
export const PLATES = {
  chorale: { text: `Bốn bè qua ${prog(P)} trong ${P.keyName}. Mỗi bè chuyển đến nốt gần nhất của hợp âm kế; soprano đi lên ${P.chords.map(c => T.show(c[0], false)).join('–')} đến chủ.`, facts: () => [['progression', P.nums.join(' – ')], ['functions', P.fns.join(' – ')], ['cadence', P.cad.name], ['errors', `${P.errors.length}`]] },
  motion: { text: "Hai bè chuyển từ hợp âm này sang hợp âm kế: song song (cùng hướng, cùng quãng), cùng hướng (cùng hướng), xiên (một bè giữ), ngược chiều (hướng ngược nhau).", facts: s => { const m = M.pick(s, 'motion', M.MOTIONS).ex; return [['motion', m.name], ['soprano', m.s.map(n => T.show(n)).join(' → ')], ['bass', m.b.map(n => T.show(n)).join(' → ')], ['intervals', m.ivs.map(i => i.long).join(' → ')]]; } },
  cpsop: { text: "Soprano: chủ yếu đi bậc, vài bước nhảy quãng ba hoặc quãng bốn, kết 2̂–1̂.", facts: () => [['notes', CP.s.map(n => T.show(n)).join(' ')], ["các quãng trên bè trầm", CP.ivs.map(i => i.gen).join(' ')]] },
  cpbass: { text: "Bè trầm: nhảy quãng nhiều hơn soprano (ở đây là quãng bốn), và mỗi nốt là gốc hoặc bè trầm của một hợp âm ngụ ý.", facts: () => [['notes', CP.b.map(n => T.show(n)).join(' ')], ['implies', CP.nums.join(' ')], ['cadence', CP.cad.name]] },
  voicing: { text: "Cùng hợp âm chủ ấy ở thể hẹp (các bè trên gần nhau nhất có thể) và thể rộng.", facts: () => M.SPACING.map(e => [e.name, e.chords[0].map(n => T.show(n)).join(' ')]) },
  ranges: { text: "Mỗi bè giữ trong âm vực riêng của nó; các bè trên ở trong phạm vi một quãng tám của các bè kề.", facts: () => 'SATB'.split('').map(v => [M.VOICE_NAMES[v], M.RANGES[v].map(n => T.show(n)).join('–')]) },
  dchord: { text: "Hợp âm trên khuông nhạc, thành viên được nhân đôi màu đỏ và mọi nốt có khuynh hướng màu xanh.", facts: s => { const e = M.pick(s, 'doubling', M.DOUBLING).ex; return [['chord', `${e.nums[0]} trong C`], ["S A T B", e.chords[0].map(n => T.show(n)).join(' ')]]; } },
  members: { text: "Mỗi bè rơi vào ngăn của thành viên mà nó hát. Hai bè trong một ngăn là nhân đôi; các nốt có khuynh hướng (màu xanh) không bao giờ được nhân đôi.", facts: s => { const e = M.pick(s, 'doubling', M.DOUBLING).ex; return [['rule', e.name], ...M.MEMBERS.map((m, i) => [m, `${e.count[i]}`]).filter(r => r[1] !== '0')]; } },
  errA: { text: "Mọi cặp bè được so sánh trong cả hai hợp âm. Cùng một quãng năm đúng hoặc quãng tám đúng hai lần, khi các bè đã di chuyển, theo cùng hướng hoặc hướng ngược nhau, là một lỗi.", facts: s => { const e = M.pick(s, 'errorsA', M.ERRORS_A).ex; return [['example', e.name], ['chords', names(e)], ['found', e.errors.map(M.errText).join('; ') || 'none']]; } },
  errB: { text: "Các kiểm tra khác: quãng năm và quãng tám ẩn ở các bè ngoài, chồng bè, đổi chỗ bè, khoảng cách.", facts: s => { const e = M.pick(s, 'errorsB', M.ERRORS_B).ex; return [['example', e.name], ['chords', names(e)], ['found', e.errors.map(M.errText).join('; ')]]; } },
  fnT: { text: "Chức năng chủ: I, và các hợp âm chung nốt với nó (vi, iii). Sự ổn định.", facts: () => [['chords', M.FN_TILES.T.join(', ')]] },
  fnPD: { text: "Chức năng tiền át: IV và ii, dẫn đến át.", facts: () => [['chords', M.FN_TILES.PD.join(', ')]] },
  fnD: { text: "Chức năng át: V, V7 và vii°, đều giữ cảm âm, kéo về chủ.", facts: () => [['chords', M.FN_TILES.D.join(', ')]] },
  fnpath: { text: "Một câu nhạc đi qua các chức năng: chủ, tiền át, át, chủ. Đi ngược từ D về PD (V đến IV) là một retrogression.", facts: s => { const f = M.fnAt(s), n = M.FN_PATH[f.k]; return [['chord', n], ['function', M.FN_NAMES[M.fnOf(n)]], ['path', M.FN_PATH.map(M.fnOf).join(' ')]]; } },
  cadA: { text: "Các kết hoàn toàn (authentic): V đến I. Đủ khi cả hai ở thể gốc và soprano kết ở 1̂; ngược lại là thiếu.", facts: s => { const e = M.pick(s, 'cadA', M.CAD_A).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ['cadence', e.name], ["soprano kết ở", `${e.sopDeg}̂`]]; } },
  cadB: { text: "Các kết nửa (kết ở V), nửa Phrygian (iv6–V trong giọng thứ), plagal (IV–I) và lừa (V–vi).", facts: s => { const e = M.pick(s, 'cadB', M.CAD_B).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ['cadence', e.name], ['conclusive', e.cad.conclusive ? 'yes' : 'no']]; } },
  v7: { text: "Hợp âm bảy át giải quyết: nốt bảy của nó đi xuống một bậc, cảm âm của nó đi lên chủ.", facts: s => { const e = M.pick(s, 'seventh', M.SEVENTH).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ...e.tend.map(t => [t.kind, `${T.show(t.from)} → ${T.show(t.to)}`])]; } },
  inv: { text: "V65, V43 và V42: đầy đủ, mỗi hợp âm với bè trầm đi theo bậc.", facts: s => { const e = M.pick(s, 'invA', M.INV_A).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ['bass', e.chords.map(c => T.show(c[3])).join(' → ')], ...e.tend.map(t => [t.kind, `${T.show(t.from)} → ${T.show(t.to)}`])]; } },
  ltsev: { text: "Các hợp âm bảy cảm âm: thay thế cho át (hoặc kéo dài chủ). Gốc đi lên, nốt bảy đi xuống.", facts: s => { const e = M.pick(s, 'invB', M.INV_B).ex; return [['key', e.keyName], ['chords', e.nums.join(' – ')], ...e.tend.map(t => [t.kind, `${T.show(t.from)} → ${T.show(t.to)}`])]; } },
};
