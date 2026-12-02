// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The fact text and every part of it come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const text = `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0"><p><b>${M.HEADING}</b></p><p>${M.TEXT.join(' ')}</p></blockquote>`;

export const PAGES = [
  {
    kicker: "Chương 5", title: "Đọc để học", sub: "những cuốn sách đưa ra sự thật",
    body: `
      <p class="lede">Một số cuốn sách kể chuyện. Những cuốn sách khác dạy <b>sự thật</b> về những điều có thật.</p>
      ${text}
      <p>Chương này chỉ cách học từ một cuốn sách như vậy.</p>`,
    cam: cam('open', 22, { dy: 0.2, el: 8 }), lit: 'book0', look: {}, scene: 'open',
    fig: "Những cuốn sách dạy học",
  },
  {
    kicker: "5.1 · Mẫu giáo đến lớp 2", title: "Hỏi và trả lời", sub: "ai, cái gì, khi nào, ở đâu",
    body: `
      <p class="lede">Hãy đặt câu hỏi khi đọc. Rồi tìm câu trả lời trong lời văn.</p>
      <p><b>${M.SENT1.join(' ')}</b></p>
      <ul class="rules">${M.ASK1.map(a => `<li>${a[0]} <b>${M.answer1(a)}</b></li>`).join('')}</ul>`,
    cam: cam('ask', 28, { dy: 0.4 }), lit: 'answer1', look: {}, scene: 'ask',
    fig: "Câu hỏi và câu trả lời",
  },
  {
    kicker: "5.2 · Mẫu giáo và lớp 1", title: "Chủ đề chính", sub: "và các chi tiết chính",
    body: `
      <p class="lede"><b>Chủ đề chính</b> là điều một văn bản chủ yếu nói về.</p>
      <p>Ở đây chủ đề chính là <b>${M.TOPIC2.toLowerCase()}</b>.</p>
      <p><b>Các chi tiết chính</b> là những sự thật cho biết thêm về chủ đề:</p>
      <ul class="rules">${M.DETAILS2.map(d => `<li>${d}</li>`).join('')}</ul>`,
    cam: cam('topic', 27, { dy: 0 }), lit: 'topic2', look: {}, scene: 'topic',
    fig: "Một chủ đề và các chi tiết của nó",
  },
  {
    kicker: "5.3 · Lớp 1 và lớp 2", title: "Các phần của một trang", sub: "các yếu tố trình bày văn bản",
    body: `
      <p class="lede">Những cuốn sách dạy học có các phần giúp bạn.</p>
      <ul class="rules">${M.FEATURES3.map(([n, d]) => `<li><b>${n}</b> ${d}.</li>`).join('')}</ul>
      <p>Hãy nhìn các phần này trước khi đọc.</p>`,
    cam: cam('features', 24, { dy: 0.3 }), lit: 'now3', look: {}, scene: 'features',
    fig: "Tiêu đề, tranh, chú thích, từ in đậm",
  },
  {
    kicker: "5.4 · Lớp 1 và lớp 2", title: "Những hình ảnh dạy học", sub: "một sơ đồ",
    body: `
      <p class="lede"><b>Sơ đồ</b> là một bức tranh có chú thích. Nó có thể cho thấy điều mà chỉ lời nói không làm được.</p>
      <p>Sơ đồ này cho thấy một con ếch lớn lên như thế nào: ${M.CYCLE4.map(s => s[0]).join(', ')}.</p>
      <p>Các mũi tên cho thấy thứ tự. Chúng đi vòng tròn, vì ếch lại đẻ trứng.</p>`,
    cam: cam('cycle', 24, { dy: 0 }), lit: 'now4', look: {}, scene: 'cycle',
    fig: "Vòng đời của một con ếch",
  },
  {
    kicker: "5.5 · Lớp 2", title: "Các bước theo thứ tự", sub: "đầu tiên, tiếp theo, sau đó, cuối cùng",
    body: `
      <p class="lede">Có những văn bản chỉ cách làm một việc. Các bước đi theo thứ tự.</p>
      <ul class="rules">${M.STEPS5.map(([w, s]) => `<li><b>${w}:</b> ${s}</li>`).join('')}</ul>
      <p>Những từ như first, next, then và last cho thấy thứ tự.</p>`,
    cam: cam('steps', 30, { dy: 0 }), lit: 'now5', look: {}, scene: 'steps',
    fig: "Trồng một hạt giống",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  shelf0: { text: "Những cuốn sách dạy sự thật.", facts: () => [['books', M.BOOKS0.join(', ')]] },
  book0: { text: `Cuốn sách chúng ta đọc: ${M.HEADING}.`, facts: () => [['topic', M.BOOKS0[0].toLowerCase()]] },
  sent1: { text: "Một câu trong sách.", facts: () => [['words', `${M.SENT1.length}`]] },
  asks1: { text: "Những câu hỏi để hỏi khi bạn đọc.", facts: () => M.ASK1.map(a => [a[0], M.answer1(a)]) },
  answer1: { text: "Những từ trả lời câu hỏi.", facts: s => { const a = M.ASK1[Math.max(M.q1(s.c), 1) - 1]; return [[a[0], M.answer1(a)]]; } },
  topic2: { text: "Văn bản chủ yếu nói về điều gì.", facts: () => [['topic', M.TOPIC2.toLowerCase()]] },
  details2: { text: "Những sự thật về chủ đề.", facts: () => [['details', `${M.DETAILS2.length}`]] },
  links2: { text: "Mỗi chi tiết nói về chủ đề.", facts: () => [['topic', M.TOPIC2.toLowerCase()]] },
  page3: { text: "Một trang trong một cuốn sách dạy học.", facts: () => [['parts', `${M.FEATURES3.length}`]] },
  heading3: { text: "Tiêu đề cho biết trang nói về điều gì.", facts: () => [['heading', M.HEADING]] },
  picture3: { text: "Bức tranh cho thấy một con nòng nọc.", facts: () => [['shows', "một con nòng nọc"]] },
  caption3: { text: "Chú thích nói về bức tranh.", facts: () => [['caption', M.CAPTION3]] },
  print3: { text: "Các từ trên trang.", facts: () => [['lines', '4']] },
  bold3: { text: "Một từ in đậm là từ quan trọng.", facts: () => [['word', M.BOLD3]] },
  now3: { text: "Phần của trang mà chúng ta đang xem.", facts: s => { const [n, d] = M.FEATURES3[Math.max(M.f3(s.c), 1) - 1]; return [[n, d]]; } },
  ...each(M.CYCLE4, ([n, d], i) => [[`stage4${i}`, { text: `${n}: ${d}.`, facts: () => [['stage', `${i + 1} of ${M.CYCLE4.length}`]] }]]),
  arrows4: { text: "Các mũi tên cho thấy thứ tự.", facts: () => [['stages', `${M.CYCLE4.length}`]] },
  now4: { text: "Giai đoạn chúng ta đang xem.", facts: s => [['stage', M.CYCLE4[Math.max(M.s4(s.c), 1) - 1][0]]] },
  ...each(M.STEPS5, ([w, st], i) => [[`step5${i}`, { text: `${w}: ${st}`, facts: () => [['step', `${i + 1} of ${M.STEPS5.length}`]] }]]),
  now5: { text: "Bước chúng ta đang làm.", facts: s => { const [w, st] = M.STEPS5[Math.max(M.s5(s.c), 1) - 1]; return [[w, st]]; } },
};
