// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every letter, word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.join(', ');

export const PAGES = [
  {
    kicker: "Chương 2", title: "Ngữ âm", sub: "đánh vần các từ",
    body: `
      <p class="lede">Để đọc một từ mới, hãy nói âm của từng chữ cái.</p>
      <p>Rồi đẩy các âm lại với nhau. Việc này gọi là <b>ghép âm</b>.</p>
      <p>${M.BLEND0.join(', ')}. Hãy nói chúng nhanh dần, nhanh dần: <b>${M.BLEND0.join('')}</b>!</p>`,
    cam: cam('open', 20, { dy: 0.3, el: 8 }), lit: 'word0', look: {}, scene: 'open',
    fig: "Ghép c, a, t",
  },
  {
    kicker: "2.1 · Mẫu giáo", title: "Nguyên âm ngắn", sub: "a, e, i, o, u",
    body: `
      <p class="lede">${list(M.VOWELS)} là các <b>nguyên âm</b>. Các chữ cái còn lại là phụ âm.</p>
      <p>Ở đây chữ đầu là ${M.FRAME1[0]} và chữ cuối là ${M.FRAME1[1]}. Chỉ nguyên âm ở giữa thay đổi.</p>
      <p>Mỗi nguyên âm mới tạo ra một từ mới: ${list(M.WORDS1)}.</p>`,
    cam: cam('vowels', 22, { dy: 0.4 }), lit: 'slot1', look: {}, scene: 'vowels',
    fig: "Một khung, năm nguyên âm",
  },
  {
    kicker: "2.2 · Lớp 1", title: "Hai chữ cái, một âm", sub: "sh, ch, ck",
    body: `
      <p class="lede">Đôi khi hai chữ cái tạo ra <b>một âm</b>.</p>
      <p><b>sh</b> trong ship, <b>ch</b> trong chin và <b>ck</b> trong duck mỗi cặp tạo ra một âm.</p>
      <p>Vì vậy ${M.DIG2[0].w} có ${M.DIG2[0].w.length} chữ cái nhưng chỉ có ${M.DIG2[0].pieces.length} âm. Hãy đếm các ô âm, không đếm chữ cái.</p>`,
    cam: cam('digraphs', 22, { dy: 0.1 }), lit: 'dig20', look: {}, scene: 'digraphs',
    fig: "Hai chữ cái trong một ô",
  },
  {
    kicker: "2.3 · Lớp 1", title: "Chữ e câm", sub: "cap và cape",
    body: `
      <p class="lede">Thêm chữ <b>e</b> vào cuối ${M.PAIRS3[0][0]}, và nó đọc là <b>${M.PAIRS3[0][1]}</b>.</p>
      <p>Bạn không nghe thấy chữ e. Nhưng nó làm nguyên âm đứng trước đọc đúng <b>tên</b> của nó. Đó là một <b>nguyên âm dài</b>.</p>
      <ul class="rules">${M.PAIRS3.map(([a, b]) => `<li>${a} → <b>${b}</b></li>`).join('')}</ul>`,
    cam: cam('silente', 22, { dy: 0.1 }), lit: 'e30', look: {}, scene: 'silente',
    fig: "Một chữ e ở cuối",
  },
  {
    kicker: "2.4 · Lớp 1 và lớp 2", title: "Nhóm nguyên âm", sub: "hai nguyên âm, một âm dài",
    body: `
      <p class="lede">Hai nguyên âm có thể làm việc như một <b>đội</b>.</p>
      <p>Cùng nhau, chúng tạo ra một âm nguyên âm dài.</p>
      <ul class="rules">${M.TEAMS4.map(t => `<li><b>${t.team}</b> trong ${t.w} đọc là ${t.says} dài</li>`).join('')}</ul>`,
    cam: cam('teams', 20, { dy: 0 }), lit: 'team40', look: {}, scene: 'teams',
    fig: "Nhóm nguyên âm",
  },
  {
    kicker: "2.5 · Lớp 1 và lớp 2", title: "Từ dài chia thành các phần", sub: "mỗi phần có một âm nguyên âm",
    body: `
      <p class="lede">Một từ dài sẽ dễ hơn khi chia thành các phần.</p>
      <p>Mỗi phần có một <b>nguyên âm</b>. Khi có hai phụ âm đứng ở giữa, hãy tách từ ở giữa chúng.</p>
      <p>${list(M.WORDS5.map(p => `${p.join('·')}`))}. Hãy đọc từng phần, rồi ghép chúng lại.</p>`,
    cam: cam('parts', 22, { dy: 0 }), lit: 'long51', look: {}, scene: 'parts',
    fig: "Tách các từ dài",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  sounds0: { text: "Hãy nói từng âm một.", facts: s => [['said', `${M.said0(s.c)} of ${M.BLEND0.length}`]] },
  word0: { text: "Các âm, được ghép thành một từ.", facts: () => [['word', M.BLEND0.join('')], ['sounds', `${M.BLEND0.length}`]] },
  frame1: { text: "Hai chữ cái này giữ nguyên.", facts: () => [['first', M.FRAME1[0]], ['last', M.FRAME1[1]]] },
  slot1: { text: "Nguyên âm ngắn ở giữa.", facts: s => [['word', M.WORDS1[Math.max(M.v1(s.c), 1) - 1]]] },
  vowels1: { text: "Năm nguyên âm.", facts: () => [['vowels', M.VOWELS.join(' ')]] },
  words1: { text: "Một khung, năm từ.", facts: () => [['words', `${M.WORDS1.length}`]] },
  ...each(M.DIG2, ({ w, pieces }, r) => [[`dig2${r}`, { text: `${w}: hai chữ cái tạo ra một âm.`, facts: () => [['letters', `${w.length}`], ['sounds', `${pieces.length}`]] }],
    [`chips2${r}`, { text: "Mỗi âm một ô.", facts: () => [['chips', `${pieces.length}`]] }]]),
  ...each(M.PAIRS3, ([a, b], r) => [[`word3${r}`, { text: `${a} có nguyên âm ngắn. ${b} có nguyên âm dài.`, facts: () => [['short', a], ['long', b]] }],
    [`e3${r}`, { text: "Chữ e câm. Nó làm nguyên âm đọc đúng tên của nó.", facts: () => [['vowel', a[1]], ['says', `tên của nó, ${a[1]}`]] }]]),
  ...each(M.TEAMS4, (t, r) => [[`team4${r}`, { text: `${t.team} là một nhóm nguyên âm.`, facts: () => [['word', t.w], ['sound', `long ${t.says}`]] }]]),
  ...each(M.WORDS5, (p, r) => [[`long5${r}`, { text: `${p.join('·')}: mỗi phần có một nguyên âm.`, facts: () => [['parts', `${p.length}`], ['vowels', `${M.vowelsIn(p.join(''))}`]] }]]),
};
