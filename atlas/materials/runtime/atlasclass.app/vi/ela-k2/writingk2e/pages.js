// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every model sentence and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Chương 6", title: "Ghi", sub: "ý kiến, sự kiện và câu chuyện",
    body: `
      <p class="lede">Người viết đặt ý của mình vào các câu.</p>
      <p>Mỗi câu bắt đầu bằng một <b>chữ hoa</b>. Câu kết thúc bằng một <b>dấu chấm</b>, dấu hỏi hoặc dấu chấm than.</p>
      <p>Ta viết để nói điều mình nghĩ, để dạy các sự kiện và để kể chuyện.</p>`,
    cam: cam('open', 22, { dy: 0.3, el: 8 }), lit: 'write0', look: {}, scene: 'open',
    fig: "Một trang viết",
  },
  {
    kicker: "6.1 · Mẫu giáo và lớp 1", title: "Điều tôi nghĩ", sub: "viết nêu ý kiến",
    body: `
      <p class="lede"><b>Ý kiến</b> là điều bạn nghĩ hoặc thích.</p>
      <ul class="rules">${M.OPIN1.map(([r, s]) => `<li><b>${cap(r)}:</b> ${s}</li>`).join('')}</ul>
      <p>Hãy nêu ý kiến của bạn. Đưa ra các lí do. Rồi kết thúc.</p>`,
    cam: cam('opinion', 24, { dy: 0.2 }), lit: 'opinion1', look: {}, scene: 'opinion',
    fig: "Một ý kiến và các lí do của nó",
  },
  {
    kicker: "6.2 · Lớp 2", title: "Từ nối", sub: "because, and, also",
    body: `
      <p class="lede"><b>Từ nối</b> nối các ý của bạn lại với nhau.</p>
      <p><b>Because</b> nối một ý kiến với lí do của nó: ${M.LINK2[0].join(' ')}</p>
      <p><b>Also</b> thêm một lí do nữa: ${M.LINK2[1].join(' ')}</p>`,
    cam: cam('linking', 24, { dy: 0.2 }), lit: 'link20', look: {}, scene: 'linking',
    fig: "Nối các ý",
  },
  {
    kicker: "6.3 · Mẫu giáo đến lớp 2", title: "Viết để dạy", sub: "một chủ đề và các sự kiện",
    body: `
      <p class="lede">Có những bài viết để dạy. Nó nói về các <b>sự kiện</b> của một <b>chủ đề</b>.</p>
      <p>Hãy nêu chủ đề trước. Rồi đưa ra các sự kiện về nó. Kết thúc bằng một câu kết.</p>
      <p>Ở đây chủ đề là ${M.TOPIC3.toLowerCase()}. Có ${M.INFO3.filter(([r]) => r === 'fact').length} sự kiện.</p>`,
    cam: cam('inform', 27, { dx: -0.6, dy: 0 }), lit: 'topic3', look: {}, scene: 'inform',
    fig: "Một chủ đề và các sự kiện của nó",
  },
  {
    kicker: "6.4 · Mẫu giáo đến lớp 2", title: "Kể một câu chuyện", sub: "đầu tiên, tiếp theo, sau đó, cuối cùng",
    body: `
      <p class="lede">Một câu chuyện kể lại điều đã xảy ra, <b>theo thứ tự</b>.</p>
      <ul class="rules">${M.STORY4.map(([w, s]) => `<li><b>${w}</b>, ${s[0].toLowerCase()}${s.slice(1)}</li>`).join('')}</ul>
      <p>Các từ chỉ thời gian như first, next, then và last cho thấy thứ tự.</p>`,
    cam: cam('narrate', 30, { dy: 0 }), lit: 'now4', look: {}, scene: 'narrate',
    fig: "Một câu chuyện trong bốn bước",
  },
  {
    kicker: "6.5 · Lớp 1 và lớp 2", title: "Làm cho nó hay hơn", sub: "thêm chi tiết",
    body: `
      <p class="lede">Người viết giỏi đọc lại bài của mình và làm cho nó hay hơn.</p>
      <p>Lần thử đầu: <b>${M.BEFORE5.join(' ')}</b></p>
      <p>Con chó loại nào? Ở đâu? Hãy thêm chi tiết: <b>${M.AFTER5.join(' ')}</b></p>
      <p>${M.BEFORE5.length} từ đã trở thành ${M.AFTER5.length}. Bây giờ người đọc có thể hình dung ra nó.</p>`,
    cam: cam('revise', 28, { dy: 0.2 }), lit: 'added5', look: {}, scene: 'revise',
    fig: "Thêm chi tiết",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  page0: { text: "Một trang gồm các câu.", facts: () => [['sentences', `${M.PAGE0.length}`]] },
  write0: { text: "Câu đầu tiên trên trang.", facts: () => [["bắt đầu bằng", "một chữ hoa"], ["kết thúc bằng", "một dấu chấm"]] },
  ...each(M.OPIN1, ([r, s], i) => [[['opinion1', 'reason1a', 'reason1b', 'ending1'][i], { text: s, facts: () => [['part', r]] }]]),
  ...each(M.LINK2, ([a, w, b], r) => [[`chunks2${r}`, { text: `${a} ${w} ${b}`, facts: () => [["từ nối", w]] }], [`link2${r}`, { text: `“${w}” nối hai phần lại với nhau.`, facts: () => [['word', w]] }]]),
  topic3: { text: `Chủ đề là ${M.TOPIC3.toLowerCase()}.`, facts: () => [['topic', M.TOPIC3.toLowerCase()]] },
  facts3: { text: "Một câu chủ đề, rồi đến các sự kiện.", facts: () => M.INFO3.slice(0, -1).map(([r, s]) => [r, s]) },
  ending3: { text: "Phần kết khép lại bài viết.", facts: () => [['ending', M.INFO3.at(-1)[1]]] },
  ...each(M.STORY4, ([w, s], i) => [[`panel4${i}`, { text: `${w}, ${s[0].toLowerCase()}${s.slice(1)}`, facts: () => [['step', `${i + 1} of ${M.STORY4.length}`]] }]]),
  order4: { text: "Các bước đi theo thứ tự.", facts: () => [["từ chỉ thời gian", M.STORY4.map(([w]) => w.toLowerCase()).join(', ')]] },
  now4: { text: "Bước mà ta đang kể.", facts: s => { const [w, st] = M.STORY4[Math.max(M.s4(s.c), 1) - 1]; return [[w, st]]; } },
  draft5: { text: "Các từ của lần thử đầu.", facts: () => [["lần thử đầu", M.BEFORE5.join(' ')]] },
  added5: { text: "Các chi tiết cho biết loại nào và ở đâu.", facts: () => [['added', `${M.ADDED5.length} words`], ['words', `${M.BEFORE5.length} → ${M.AFTER5.length}`]] },
};
