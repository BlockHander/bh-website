// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const of = k => M.WORDS1.filter(([, x]) => x === k).map(([w]) => w).join(', ');

export const PAGES = [
  {
    kicker: "Chương 7", title: "Ngữ pháp và từ", sub: "các từ làm việc cùng nhau như thế nào",
    body: `
      <p class="lede">Các từ giống như những khối. Chúng ta ghép chúng lại để tạo thành câu.</p>
      <p>Trong <b>${M.SENT0.map(w => w[0]).join(' ').replace(' .', '.')}</b>, từ frog (con ếch) cho biết ai. Từ jumps (nhảy) cho biết con ếch làm gì.</p>
      <p>Chương này nói về các loại từ và cách xây dựng câu hay.</p>`,
    cam: cam('open', 18, { dy: 0.3, el: 8 }), lit: 'verb0', look: {}, scene: 'open',
    fig: "Một câu làm từ các khối",
  },
  {
    kicker: "7.1 · Mẫu giáo và lớp 1", title: "Danh từ và động từ", sub: "từ chỉ tên và từ chỉ hành động",
    body: `
      <p class="lede"><b>Danh từ</b> chỉ tên một người, một nơi hoặc một vật: ${of('noun')}.</p>
      <p><b>Động từ</b> là một hành động, điều bạn làm: ${of('verb')}.</p>
      <p>Hãy xem mỗi từ đi vào khay của nó.</p>`,
    cam: cam('sort', 24, { dy: 0.2 }), lit: 'verbs1', look: {}, scene: 'sort',
    fig: "Phân loại danh từ và động từ",
  },
  {
    kicker: "7.2 · Mẫu giáo và lớp 1", title: "Nhiều hơn một", sub: "thêm -s hoặc -es",
    body: `
      <p class="lede">Để chỉ nhiều hơn một, chúng ta thường thêm <b>-s</b>: ${M.PL2.filter(([, e]) => e === 's').map(([w]) => `${w}, ${w}s`).join('; ')}.</p>
      <p>Khi một từ kết thúc bằng s, x, ch hoặc sh, hãy thêm <b>-es</b>: ${M.PL2.filter(([, e]) => e === 'es').map(([w]) => `${w}, ${w}es`).join('; ')}.</p>
      <p>Hãy nói boxes. Bạn có thể nghe thấy phần thêm ở cuối.</p>`,
    cam: cam('plural', 22, { dy: 0.1 }), lit: 'end22', look: {}, scene: 'plural',
    fig: "Một và nhiều hơn một",
  },
  {
    kicker: "7.3 · Mẫu giáo và lớp 1", title: "Chữ hoa và dấu kết câu", sub: "sửa một câu",
    body: `
      <p class="lede">Dùng <b>chữ hoa</b> cho:</p>
      <ul class="rules">
        <li>từ đầu tiên của một câu</li>
        <li>tên người, như Sam</li>
        <li>các ngày trong tuần, như Monday</li>
        <li>từ I</li>
      </ul>
      <p>Kết thúc một câu kể bằng <b>dấu chấm</b>: <b>${M.FIXED3.join(' ')}${M.END3}</b></p>`,
    cam: cam('caps', 24, { dy: 0.2 }), lit: 'end3', look: {}, scene: 'caps',
    fig: "Sửa chữ hoa và dấu kết câu",
  },
  {
    kicker: "7.4 · Lớp 1 và lớp 2", title: "Câu hoàn chỉnh", sub: "một phần chỉ tên và một phần kể",
    body: `
      <p class="lede">Một câu hoàn chỉnh có hai phần.</p>
      <p><b>Phần chỉ tên</b> cho biết ai hoặc cái gì. <b>Phần kể</b> cho biết họ làm gì.</p>
      <ul class="rules">${M.SENT4.map(([a, b]) => `<li><b>${a}</b> ${b}</li>`).join('')}</ul>
      <p>“${M.SENT4[0][0]}” đứng một mình thì không phải là câu. Con chim làm gì?</p>`,
    cam: cam('sentences', 24, { dy: 0.2 }), lit: 'telling40', look: {}, scene: 'sentences',
    fig: "Xây dựng câu",
  },
  {
    kicker: "7.5 · Lớp 1 và lớp 2", title: "Các thành phần của từ", sub: "từ mới từ những từ cũ",
    body: `
      <p class="lede"><b>Tiền tố</b> đứng ở đầu một từ. Nó làm thay đổi nghĩa của từ.</p>
      <ul class="rules">${M.PARTS5.filter(([p]) => M.PREFIX5.includes(p)).map(([p, w, m]) => `<li><b>${p}</b> + ${w} = <b>${p}${w}</b>: ${m}</li>`).join('')}</ul>
      <p>Hai từ nhỏ cũng có thể tạo thành một từ mới, gọi là <b>từ ghép</b>:</p>
      <ul class="rules">${M.PARTS5.filter(([p]) => !M.PREFIX5.includes(p)).map(([p, w, m]) => `<li>${p} + ${w} = <b>${p}${w}</b>: ${m}</li>`).join('')}</ul>`,
    cam: cam('wordparts', 26, { dx: 1.2, dy: 0.2 }), lit: 'part50', look: {}, scene: 'wordparts',
    fig: "Tiền tố và từ ghép",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  the0: { text: "“The” đứng trước một danh từ.", facts: () => [['kind', "một từ nhỏ"]] },
  noun0: { text: "“frog” là một danh từ: người mà câu nói về.", facts: () => [['kind', 'noun']] },
  verb0: { text: "“jumps” là một động từ: điều con ếch làm.", facts: () => [['kind', 'verb']] },
  end0: { text: "Dấu chấm kết thúc câu.", facts: () => [['mark', '.']] },
  nouns1: { text: "Danh từ gọi tên một người, một nơi hoặc một vật.", facts: () => [['nouns', of('noun')]] },
  verbs1: { text: "Động từ là hành động.", facts: () => [['verbs', of('verb')]] },
  words1: { text: "Các từ cần phân loại.", facts: s => [['sorted', `${M.sort1(s.c)} of ${M.WORDS1.length}`]] },
  ...each(M.PL2, ([w, e], r) => [[`word2${r}`, { text: `Một ${w}.`, facts: () => [['one', w], ['more', `${w}${e}`]] }], [`end2${r}`, { text: `Thêm -${e} để chỉ nhiều hơn một.`, facts: () => [['ending', `-${e}`]] }]]),
  sent3: { text: "Câu đã được sửa.", facts: () => M.CAPS3.map(j => [M.FIXED3[j].replace(',', ''), M.WHY3[j]]) },
  end3: { text: "Dấu chấm kết thúc một câu kể.", facts: () => [["dấu kết câu", M.END3]] },
  ...each(M.SENT4, ([a, b], r) => [[`naming4${r}`, { text: `${a}: phần chỉ tên.`, facts: () => [['tells', "ai hoặc cái gì"]] }], [`telling4${r}`, { text: `${b.replace('.', '')}: phần kể.`, facts: () => [['tells', "họ làm gì"]] }]]),
  ...each(M.PARTS5, ([p, w, m], r) => [[`base5${r}`, { text: `Từ ${w}.`, facts: () => [['word', w]] }], [`part5${r}`, { text: `${p}${w}: ${m}.`, facts: () => [["từ mới", `${p}${w}`]] }]]),
};
