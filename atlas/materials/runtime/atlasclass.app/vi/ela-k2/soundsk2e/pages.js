// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every letter, word and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const list = xs => xs.join(', ');
const snd = xs => xs.map(s => `/${s}/`).join(' ');

export const PAGES = [
  {
    kicker: "Chương 1", title: "Chữ cái và âm", sub: "bảng chữ cái, chữ in và các âm trong từ",
    body: `
      <p class="lede">Bảng chữ cái có ${M.ABC.length} chữ cái.</p>
      <p>Mỗi chữ cái có một <b>tên</b>. Mỗi chữ cái cũng đại diện cho một <b>âm</b>. Ta ghép các âm lại để tạo thành từ.</p>
      <p>Hãy đọc các chữ cái cùng thẻ màu đỏ: a, b, c, cho đến z.</p>`,
    cam: cam('open', 31, { el: 8 }), lit: 'said', look: {}, scene: 'open',
    fig: "Bảng chữ cái",
  },
  {
    kicker: "1.1 · Mẫu giáo", title: "Cách ta đọc một trang", sub: "từ trái sang phải, từ trên xuống dưới",
    body: `
      <p class="lede">Ta đọc từ <b>trái sang phải</b>.</p>
      <p>Hết một dòng, ta đi <b>xuống</b> dòng tiếp theo. Rồi ta lại bắt đầu từ bên trái.</p>
      <p>Giữa hai từ có một <b>khoảng cách</b>. Trang này có ${M.LINES1.length} dòng và ${M.WORDS1} từ.</p>
      <p>Đường màu đỏ chỉ từ mà ta đang đọc.</p>`,
    cam: cam('print', 27, { dy: 0.3 }), lit: 'finger1', look: {}, scene: 'print',
    fig: "Đọc một trang",
  },
  {
    kicker: "1.2 · Mẫu giáo", title: "Chữ to và chữ nhỏ", sub: "chữ hoa và chữ thường",
    body: `
      <p class="lede">Mỗi chữ cái có hai dạng: chữ <b>hoa</b> và chữ <b>thường</b>.</p>
      <p>${list(M.PAIRS2.map(([C, s]) => `${C} and ${s}`))} là các cặp. Mỗi cặp có cùng tên và cùng âm.</p>
      <p>Hãy xem mỗi chữ thường di chuyển xuống dưới chữ hoa của nó.</p>`,
    cam: cam('cases', 20, { dy: -0.3 }), lit: 'match2', look: {}, scene: 'cases',
    fig: "Ghép chữ hoa với chữ thường",
  },
  {
    kicker: "1.3 · Mẫu giáo", title: "Các từ vần với nhau", sub: "các âm cuối giống nhau",
    body: `
      <p class="lede">Các từ <b>vần</b> với nhau khi chúng kết thúc bằng cùng các âm.</p>
      <p>Các thẻ màu xanh đọc là -at. Chúng đứng yên. Chỉ có chữ đầu thay đổi.</p>
      <p>${list(M.RHYMES3)}: tất cả đều vần với nhau.</p>`,
    cam: cam('rhyme', 23, { dy: 0.1 }), lit: 'onset3', look: {}, scene: 'rhyme',
    fig: "Các từ kết thúc bằng -at",
  },
  {
    kicker: "1.4 · Mẫu giáo", title: "Vỗ tay theo từng phần", sub: 'syllables',
    body: `
      <p class="lede">Có từ chỉ có một phần. Có từ có nhiều phần hơn. Các phần đó gọi là <b>âm tiết</b>.</p>
      <p>Mỗi phần, hãy vỗ tay một lần.</p>
      <ul class="rules">${M.WORDS4.map(p => `<li><b>${p.join('·')}</b>: ${p.length} ${p.length === 1 ? 'clap' : 'claps'}</li>`).join('')}</ul>`,
    cam: cam('syllables', 21, { dy: 0 }), lit: 'butterfly4', look: {}, scene: 'syllables',
    fig: "Vỗ tay theo âm tiết",
  },
  {
    kicker: "1.5 · Mẫu giáo và lớp 1", title: "Các âm trong một từ", sub: "mỗi âm một thẻ",
    body: `
      <p class="lede">Hãy đọc một từ thật chậm. Lắng nghe từng âm.</p>
      <p>Mỗi âm bạn nghe thấy, hãy đẩy một thẻ vào một ô.</p>
      <p><b>${M.WORDS5[0].w}</b> có ${M.WORDS5[0].sounds.length} âm: ${snd(M.WORDS5[0].sounds)}.</p>
      <p><b>${M.WORDS5[1].w}</b> có ${M.WORDS5[1].sounds.length} âm: ${snd(M.WORDS5[1].sounds)}.</p>`,
    cam: cam('sounds', 21, { dy: 0.2 }), lit: 'chips50', look: {}, scene: 'sounds',
    fig: "Ô âm",
  },
];

// breakdowns, one per assembly in world.js
const parts4 = Object.fromEntries(M.WORDS4.map((p, i) => [['dog4', 'rabbit4', 'picnic4', 'butterfly4'][i], { text: `${p.join('·')}: ${p.length} ${p.length === 1 ? 'part' : 'parts'}.`, facts: () => [['claps', `${p.length}`]] }]));
export const PLATES = {
  abc: { text: "26 chữ cái của bảng chữ cái, theo thứ tự.", facts: () => [['letters', `${M.ABC.length}`], ['first', 'a'], ['last', 'z']] },
  said: { text: "Chữ cái mà ta đang đọc bây giờ.", facts: s => [['letter', M.ABC[Math.max(M.said0(s.c), 1) - 1]], ['number', `${Math.max(M.said0(s.c), 1)} of ${M.ABC.length}`]] },
  page1: { text: "Một trang có ba dòng chữ.", facts: () => [['lines', `${M.LINES1.length}`], ['words', `${M.WORDS1}`]] },
  finger1: { text: "Từ chúng ta đang đọc.", facts: s => { const [l, k] = M.where1(Math.max(M.read1(s.c), 1)); return [['line', `${l + 1}`], ['word', M.LINES1[l][k]]]; } },
  caps2: { text: "Các chữ hoa, ở hàng trên cùng.", facts: () => [['capitals', M.PAIRS2.map(p => p[0]).join(' ')]] },
  small2: { text: "Các chữ thường, di chuyển lên chỗ chữ hoa của chúng.", facts: () => [['small', M.PAIRS2.map(p => p[1]).join(' ')]] },
  match2: { text: "Một chữ hoa và chữ thường của nó.", facts: s => { const n = Math.max(M.matched2(s.c), 1); return [['pair', M.PAIRS2[n - 1].join(' and ')]]; } },
  rime3: { text: "Phần cuối -at giữ nguyên.", facts: () => [['ending', '-at']] },
  onset3: { text: "Chữ đầu làm thay đổi từ.", facts: s => [['word', M.RHYMES3[Math.max(M.on3(s.c), 1) - 1]]] },
  list3: { text: "Tất cả các từ này đều vần với nhau.", facts: () => [['words', `${M.RHYMES3.length}`]] },
  ...parts4,
  word50: { text: `${M.WORDS5[0].w}: mỗi âm một chữ cái.`, facts: () => [['letters', `${M.WORDS5[0].w.length}`], ['sounds', `${M.WORDS5[0].sounds.length}`]] },
  chips50: { text: "Mỗi âm một ô.", facts: () => [['sounds', snd(M.WORDS5[0].sounds)]] },
  word51: { text: `${M.WORDS5[1].w}: mỗi âm một chữ cái.`, facts: () => [['letters', `${M.WORDS5[1].w.length}`], ['sounds', `${M.WORDS5[1].sounds.length}`]] },
  chips51: { text: "Mỗi âm một ô.", facts: () => [['sounds', snd(M.WORDS5[1].sounds)]] },
};
