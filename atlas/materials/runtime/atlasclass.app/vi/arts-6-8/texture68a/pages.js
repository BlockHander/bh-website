// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Notes and counts come from model.js (and ../theory.js); every example plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T, sh } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const bar = tune => { let b = 0; return tune.map(([n, d], i) => { const t = (b > 0 && b % 4 === 0 ? '| ' : '') + n + { 0.5: 'e', 1: 'q', 1.5: 'q.', 2: 'h' }[d]; b += d; return t; }).join(' '); };

export const PAGES = [
  {
    kicker: "Chương 7", title: "Giai điệu, hòa âm và kết cấu", sub: "giai điệu, thứ nằm bên dưới nó, và cách các lớp xếp chồng",
    body: `
      <p class="lede">Một <b>giai điệu</b> là một dòng các nốt đơn được nghe nối tiếp nhau thành một bài: phần bạn ngân nga.</p>
      <p>Đây là chủ đề của “Ode to Joy” trong Bản giao hưởng số 9 của Beethoven (1824). Vẽ một đường đi qua các nốt của nó và bạn thấy <b>đường nét</b> của nó, hình dạng của nó: nó leo lên, rơi xuống, leo lên lần nữa rồi lắng lại.</p>
      ${score({ clef: 'treble', time: '4/4', notes: bar(M.ODE), play: true, bpm: 110, label: "Ode to Joy, trong C trưởng" })}
      <p>Một giai điệu được chia thành các <b>câu nhạc</b>, những câu văn của âm nhạc. Đây là một câu nhạc duy nhất gồm ${M.beats(M.ODE) / 4} ô nhịp; nó kết thúc bằng việc nghỉ ở ${sh(M.ODE.at(-1)[0])}, như để lấy hơi.</p>
      <p>Chương này nói về giai điệu và những thứ gắn kết với nó: <b>hòa âm</b> (các hợp âm bên dưới), <b>kết cấu</b> (có bao nhiêu lớp âm thanh vang lên cùng lúc) và <b>âm sắc</b> (màu của mỗi âm thanh).</p>`,
    cam: cam('melody', 72, { dx: 0, dy: 3 }), lit: 'contour', look: {}, scene: 'melody',
    fig: "Đường nét của “Ode to Joy”",
  },
  {
    kicker: '7.1', title: "Bước liền bậc và bước nhảy", sub: "một giai điệu di chuyển như thế nào",
    body: `
      <p class="lede">Từ nốt này sang nốt kế tiếp, một giai điệu có thể <b>lặp lại</b>, di chuyển <b>liền bậc</b> (đến tên chữ cái kế tiếp), hoặc <b>nhảy</b> (bỏ qua một hay nhiều nốt).</p>
      ${tbl(['tune', 'repeats', 'steps', 'leaps'], [["“Ode to Joy”", M.countOf(M.ODE, 'repeat'), M.countOf(M.ODE, 'step'), M.countOf(M.ODE, 'leap')], ["“Twinkle, Twinkle”", M.countOf(M.TWINKLE, 'repeat'), M.countOf(M.TWINKLE, 'step'), M.countOf(M.TWINKLE, 'leap')]])}
      <p>Một giai điệu chủ yếu di chuyển liền bậc được gọi là <b>tiến hành liền bậc</b>: êm và dễ hát. Một giai điệu có nhiều bước nhảy là <b>tiến hành nhảy cách</b>: gập ghềnh và kịch tính.</p>
      <p>“Twinkle, Twinkle” mở đầu bằng một bước nhảy quãng ${M.biggestLeap(M.TWINKLE)}, từ ${sh(M.TWINKLE[1][0])} lên ${sh(M.TWINKLE[2][0])}, rồi đi xuống liền bậc. Một bước nhảy thường được theo sau bởi một bước liền bậc theo hướng ngược lại, điều này cân bằng đường nét.</p>
      ${listen(M.tokens(M.TWINKLE), { bpm: 110, text: "“Twinkle, Twinkle”" })}`,
    cam: cam('steps', 52, { dy: 3.2 }), lit: 'twinkle', look: {}, scene: 'steps',
    fig: "Bước liền bậc và bước nhảy",
  },
  {
    kicker: '7.2', title: "Hòa âm", sub: "các hợp âm dưới một giai điệu",
    body: `
      <p class="lede"><b>Hòa âm</b> là hai hoặc nhiều nốt vang lên cùng lúc, và cách các hợp âm di chuyển bên dưới một giai điệu.</p>
      <p>“Twinkle, Twinkle” có thể được phối hòa âm chỉ bằng ba hợp âm chính của Chương 6, I, IV và V. Mỗi nốt giai điệu thuộc về hợp âm bên dưới nó:</p>
      ${tbl(['chord', 'notes'], Object.entries(M.CHORDS).map(([k, ns]) => [k, ns.map(sh).join(' ')]))}
      <p>Các nốt hòa quyện êm với nhau là <b>thuận tai</b> (consonant). Các nốt xung đột và muốn chuyển tiếp là <b>nghịch tai</b> (dissonant). Nghịch tai không xấu: nó tạo ra căng thẳng, và <b>sự giải quyết</b> về một âm thuận tai cho cảm giác như đã đến nơi.</p>
      ${listen(`${M.tokens(M.TWINKLE)} ||| ${M.harmonyTokens()}`, { bpm: 100, text: "Giai điệu và hợp âm cùng nhau" })}`,
    cam: cam('harmony', 50, { dx: 0.5, dy: 3 }), lit: 'chords', look: {}, scene: 'harmony',
    fig: "Các hợp âm dưới “Twinkle”",
  },
  {
    kicker: '7.3', title: "Kết cấu", sub: "có bao nhiêu lớp, và chúng liên hệ với nhau thế nào",
    body: `
      <p class="lede">Trong âm nhạc, <b>kết cấu</b> là cách các lớp âm thanh khớp với nhau. Có ba loại chính:</p>
      ${tbl(['texture', "bạn nghe thấy gì", 'example'], M.TEXTURES.map(([n, d], i) => [n, d, ["một người hát một mình", "một ca sĩ với một cây guitar đang rải hợp âm", "một bài hát đuổi, mỗi giọng là một tuyến riêng"][i]]))}
      <p>Trong bài hát đuổi “Row, Row, Row Your Boat”, ${M.ROUND_VOICES} nhóm hát cùng một giai điệu, mỗi nhóm bắt đầu sau nhóm trước ${M.ROUND_WAIT} ô nhịp. Mỗi giọng là một giai điệu đầy đủ, nên kết cấu là phức điệu.</p>
      ${listen(M.ROW, { bpm: 150, text: "Một giọng" })} ${listen(M.round(), { bpm: 150, text: `Một bài hát đuổi ${M.ROUND_VOICES} giọng` })}
      <p>Kết cấu mỏng nghe rõ ràng và đơn giản; kết cấu dày nghe phong phú và nhộn nhịp. Các nhà soạn nhạc thường thay đổi kết cấu để đánh dấu một đoạn mới.</p>`,
    cam: cam('texture', 58, { dx: 3, dy: 4 }), lit: 'tex_polyphonic', look: {}, scene: 'texture',
    fig: "Một, hai và ba lớp",
  },
  {
    kicker: '7.4', title: "Âm sắc", sub: "màu của một âm thanh",
    body: `
      <p class="lede"><b>Âm sắc</b> (timbre, đọc “TAM-ber”) là điều làm cho một cây sáo và một chiếc trumpet nghe khác nhau dù chúng chơi cùng một nốt, to bằng nhau.</p>
      <p>Các nhạc cụ của dàn nhạc chia thành bốn họ, theo cách chúng tạo ra âm thanh:</p>
      ${tbl(['family', "tạo ra âm thanh bằng cách", 'instruments'], M.FAMILIES.map(([n, eg], i) => [n, ["cung kéo hoặc ngón tay làm dây đàn rung", "luồng hơi thổi ngang qua một lỗ hoặc qua một lưỡi gà", "đôi môi người chơi rung vào ống thổi hình chiếc cốc", "bị gõ, bị lắc hoặc bị cạo"][i], eg]))}
      <p>Hình này vẽ một sóng đơn giản hóa cho mỗi họ. Một sóng trơn nghe thuần và mềm; một sóng có nhiều nhấp nhô sắc nghe sáng và vo ve.</p>
      ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'flute', text: "Sáo flute" })} ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'trumpet', text: "Trumpet" })} ${listen('C5q E5q G5q C6h', { bpm: 100, timbre: 'strings', text: "Dây" })}`,
    cam: cam('timbre', 50, { dy: 3.4 }), lit: 'wave', look: {}, scene: 'timbre',
    fig: "Bốn nhóm nhạc cụ, bốn dạng sóng",
  },
];

export const PLATES = {
  staff7: { text: "Một khuông nhạc khóa Sol.", facts: () => [['lines', '5']] },
  ode: { text: "Chủ đề “Ode to Joy”, giọng Đô trưởng.", facts: () => [['notes', `${M.ODE.length}`], ['beats', `${M.beats(M.ODE)}`], ['leaps', `${M.countOf(M.ODE, 'leap')}`]] },
  contour: { text: "Đường nét giai điệu: một đường đi qua các nốt, cho thấy hình dạng của giai điệu.", facts: () => { const [lo, hi] = M.range(M.ODE); return [['lowest', T.show(M.ODE.find(([n]) => T.midi(n) === lo)[0])], ['highest', T.show(M.ODE.find(([n]) => T.midi(n) === hi)[0])]]; } },
  odeSteps: { text: "“Ode to Joy” theo cao độ và thời gian.", facts: () => [['steps', `${M.countOf(M.ODE, 'step')}`], ['leaps', `${M.countOf(M.ODE, 'leap')}`], ['repeats', `${M.countOf(M.ODE, 'repeat')}`]] },
  twinkle: { text: "“Twinkle, Twinkle” theo cao độ và thời gian.", facts: () => [['steps', `${M.countOf(M.TWINKLE, 'step')}`], ['leaps', `${M.countOf(M.TWINKLE, 'leap')}`], ["quãng nhảy lớn nhất", `quãng ${M.biggestLeap(M.TWINKLE)}`]] },
  tune: { text: "Giai điệu, mỗi nốt một khối, khối càng cao thì cao độ càng cao.", facts: () => [['notes', `${M.TWINKLE.length}`]] },
  chords: { text: "Các hợp âm bên dưới giai điệu: I, IV và V.", facts: () => Object.entries(M.CHORDS).map(([k, ns]) => [k, ns.map(sh).join(' ')]) },
  ...Object.fromEntries(M.TEXTURES.map(([n, d, l]) => [`tex_${n}`, { text: `${n[0].toUpperCase() + n.slice(1)}: ${d}.`, facts: () => [["các lớp trong hình", `${l}`]] }])),
  ...Object.fromEntries(M.FAMILIES.map(([n, eg]) => [`fam_${n}`, { text: `${n}.`, facts: () => [['includes', eg]] }])),
  wave: { text: "Dạng sóng đơn giản hóa của mỗi nhóm khi phát âm: trơn với sáo, nhọn hơn với kèn đồng.", facts: s => [['family', M.FAMILIES[M.famAt(s).k][0]]] },
};
