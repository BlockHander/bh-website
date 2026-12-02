// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const q = w => `“${w}”`;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Từ thông dụng và đọc trôi chảy", sub: "những từ bạn thuộc lòng, và đọc trôi chảy",
    body: `
      <p class="lede">Có những từ cứ xuất hiện lại và lại.</p>
      <p>${M.CARDS0.slice(0, 4).map(q).join(', ')} và ${q(M.CARDS0[4])} có trong hầu như mọi cuốn sách.</p>
      <p>Hãy học thuộc chúng. Rồi bạn có thể đọc chúng chỉ bằng một cái nhìn, không cần đánh vần.</p>`,
    cam: cam('open', 23, { dy: 0.2, el: 8 }), lit: 'top0', look: {}, scene: 'open',
    fig: "Thẻ từ",
  },
  {
    kicker: "3.1 · Mẫu giáo", title: "Từ đọc ngay", sub: "nhận ra thật nhanh",
    body: `
      <p class="lede">${q(M.TARGET1)} là từ chúng ta thấy nhiều nhất.</p>
      <p>Hãy nhìn câu này: <b>${M.WORDS1.join(' ')}</b></p>
      <p>${q(M.TARGET1)} có trong câu ${M.COUNT1} lần. Chữ đầu tiên bắt đầu bằng chữ T viết hoa. Nó vẫn là cùng một từ.</p>`,
    cam: cam('sight', 23, { dy: -0.3 }), lit: 'found1', look: {}, scene: 'sight',
    fig: `Tìm ${q(M.TARGET1)}`,
  },
  {
    kicker: "3.2 · Lớp 1 và lớp 2", title: "Từ khó", sub: "học thuộc một phần",
    body: `
      <p class="lede">Hầu hết các từ đọc đúng như các chữ cái của chúng. Một vài từ có một phần khó.</p>
      <ul class="rules">${M.HEART2.map(h => `<li>Trong <b>${h.w}</b>, ${h.pieces[h.odd]} đọc là /${h.says}/.</li>`).join('')}</ul>
      <p>Hãy đánh vần phần còn lại của từ. Học thuộc phần màu đỏ.</p>`,
    cam: cam('tricky', 21, { dy: 0 }), lit: 'heart20', look: {}, scene: 'tricky',
    fig: "Các phần khó",
  },
  {
    kicker: "3.3 · Lớp 1 và lớp 2", title: "Đọc trôi chảy", sub: "các từ theo nhóm",
    body: `
      <p class="lede">Đọc hay nghe như đang nói chuyện.</p>
      <p>Đừng dừng lại sau mỗi từ. Hãy đọc những từ đi cùng nhau thành một nhóm.</p>
      <p>${M.PHR3.map(p => p.join(' ')).join(' / ')}</p>
      <p>Đó là ${M.PHR3.length} nhóm, không phải ${M.PHR3.flat().length} lần dừng.</p>`,
    cam: cam('phrases', 33, { dy: 0.2 }), lit: 'phrase3', look: {}, scene: 'phrases',
    fig: "Các từ theo nhóm",
  },
  {
    kicker: "3.4 · Lớp 1 và lớp 2", title: "Đọc có cảm xúc", sub: "dấu kết câu cho giọng bạn biết cách đọc",
    body: `
      <p class="lede">Hãy nhìn dấu ở cuối câu. Nó cho giọng của bạn biết phải làm gì.</p>
      <ul class="rules">
        <li><b>Dấu chấm</b> (.): giọng đi xuống và dừng lại.</li>
        <li><b>Dấu hỏi</b> (?): giọng đi lên.</li>
        <li><b>Dấu chấm than</b> (!): đọc thật mạnh.</li>
      </ul>`,
    cam: cam('expression', 22, { dy: 0.4 }), lit: 'voice41', look: {}, scene: 'expression',
    fig: "Ba dấu kết câu",
  },
  {
    kicker: "3.5 · Lớp 1 và lớp 2", title: "Kiểm tra và sửa", sub: "có nghĩa không?",
    body: `
      <p class="lede">Người đọc giỏi biết kiểm tra. Có nghĩa không?</p>
      <p>Ở đây một bạn đọc “${M.SENT5.slice(0, M.AT5).join(' ')} ${M.MISS5}.” Câu đó không có nghĩa.</p>
      <p>Vì vậy bạn dừng lại, nhìn lại từ đó, và đọc lại: <b>${M.SENT5.join(' ')}</b></p>`,
    cam: cam('fix', 22, { dy: 0.5 }), lit: 'fix5', look: {}, scene: 'fix',
    fig: "Đọc lại để sửa một từ",
  },
];

// breakdowns, one per assembly in world.js
const each = (xs, f) => Object.fromEntries(xs.flatMap(f));
export const PLATES = {
  cards0: { text: "Những từ cần thuộc lòng.", facts: () => [['cards', `${M.CARDS0.length}`]] },
  top0: { text: "Từ đang được đọc.", facts: s => [['word', M.CARDS0[Math.max(M.card0(s.c), 1) - 1]]] },
  sent1: { text: "Một câu có các từ đọc ngay.", facts: () => [['words', `${M.WORDS1.length}`]] },
  scan1: { text: "Từ chúng ta đang đọc.", facts: s => [['word', M.WORDS1[Math.max(M.scan1(s.c), 1) - 1]]] },
  found1: { text: `Mỗi chữ ${q(M.TARGET1)} chúng ta đã tìm thấy.`, facts: s => [['found', `${M.found1(s.c)} of ${M.COUNT1}`]] },
  ...each(M.HEART2, (h, r) => [[`heart2${r}`, { text: `${h.w}: ${h.pieces[h.odd]} là phần khó.`, facts: () => [['sounds', `${h.pieces.length}`], ["phần khó", `${h.pieces[h.odd]} đọc là /${h.says}/`]] }]]),
  words3: { text: "Các từ của câu.", facts: () => [['words', `${M.PHR3.flat().length}`]] },
  phrase3: { text: "Một nhóm từ được đọc cùng nhau.", facts: s => [['group', `${Math.max(M.p3(s.c), 1)} of ${M.PHR3.length}`], ['words', M.PHR3[Math.max(M.p3(s.c), 1) - 1].join(' ')]] },
  ...each(M.SENT4, (t, r) => [[`sent4${r}`, { text: `${t.words.join(' ')}${t.end}`, facts: () => [["dấu kết câu", t.end]] }],
    [`voice4${r}`, { text: `Giọng ${t.voice}.`, facts: () => [["dấu kết câu", t.end]] }]]),
  sent5: { text: "Câu cần đọc.", facts: () => [['words', `${M.SENT5.length}`]] },
  fix5: { text: `${q(M.MISS5)} không có nghĩa. ${q(M.RIGHT5)} thì có nghĩa.`, facts: () => [['misread', M.MISS5], ['fixed', M.RIGHT5]] },
  read5: { text: "Chỗ bạn đang đọc.", facts: s => [['word', `${Math.max(M.read5(s.c), 1)} of ${M.SENT5.length}`]] },
};
