// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Notes, steps and counts come from model.js (and ../theory.js); every score plays.
import * as M from './model.js';
import { ST } from './world.js';
import { score, listen } from '../score.js';

const { T, sh } = M;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 14 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const q = ns => ns.map(n => n + 'q').join(' ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const L = ns => ns.map(sh).join(' ');
const sc = (ns, label) => score({ clef: 'treble', notes: `${q(ns.slice(0, 4))} | ${q(ns.slice(4))}`, under: ns.map(sh), play: true, bpm: 110, label });

export const PAGES = [
  {
    kicker: "Chương 6", title: "Gam, quãng và hợp âm", sub: "những viên gạch xây nên giai điệu và hòa âm",
    body: `
      <p class="lede">Một <b>gam</b> là một tập hợp các nốt đi lên theo thứ tự, trong một quãng tám từ một nốt xuất phát đến cùng chữ cái ở phía trên. Hầu hết các giai điệu được xây dựng từ một gam.</p>
      <p>Các bước giữa các nốt có hai cỡ. Một <b>nửa cung</b> (H) là từ một phím đến phím kế tiếp ngay; một <b>cung</b> (W) bỏ qua một phím. <b>Gam trưởng</b> luôn dùng cùng một mẫu:</p>
      <p class="lede">${M.MAJOR.join(' ')}</p>
      ${sc(M.C_MAJ, "Âm giai C trưởng")}
      <p>Bắt đầu từ C, mẫu đó chỉ dùng các phím trắng. Các nửa cung rơi vào chỗ không có phím đen ở giữa: ${sh(M.C_MAJ[2])}–${sh(M.C_MAJ[3])} và ${sh(M.C_MAJ[6])}–${sh(M.C_MAJ[7])}.</p>`,
    cam: cam('scale', 52, { dy: 2.6 }), lit: 'scale', look: {}, scene: 'scale',
    fig: "Gam C trưởng, từng bước",
  },
  {
    kicker: '6.1', title: "Gam trưởng ở các giọng khác", sub: "cùng một mẫu, một nốt xuất phát mới",
    body: `
      <p class="lede">Bắt đầu mẫu gam trưởng từ bất kì nốt nào và nó vẫn nghe là “trưởng”, chỉ cao hơn hoặc thấp hơn. Nhưng nó có thể cần đến các phím đen.</p>
      <p>Từ G, mẫu ${M.MAJOR.join(' ')} cho ra ${L(M.G_MAJ)}. Nốt thứ 7 phải là <b>${sh(M.black(M.G_MAJ)[0])}</b>, không phải F, để giữ một cung trước nó và một nửa cung sau nó.</p>
      ${sc(M.G_MAJ, "Gam G trưởng")}
      <p>Đó là lí do giọng G trưởng có một dấu thăng trong hóa biểu của nó. Giọng D trưởng cần hai: ${M.black(M.D_MAJ).map(sh).join(' and ')}.</p>
      <p>Dù ở giọng nào, nốt đầu tiên, <b>âm chủ</b>, cho cảm giác như về nhà: một giai điệu kết thúc ở nó nghe như đã xong.</p>`,
    cam: cam('gmaj', 52, { dy: 2.6 }), lit: 'gmaj', look: {}, scene: 'gmaj',
    fig: "G trưởng cần F♯",
  },
  {
    kicker: '6.2', title: "Gam thứ", sub: "một mẫu khác, một âm thanh tối hơn",
    body: `
      <p class="lede"><b>Gam thứ tự nhiên</b> dùng một mẫu các bước khác:</p>
      <p class="lede">${M.MINOR.join(' ')}</p>
      ${sc(M.A_MIN, "Gam A thứ tự nhiên")}
      <p>Nốt thứ ba của nó thấp hơn nửa cung so với gam trưởng, điều này tạo nên âm thanh của giọng thứ. Nhiều người nghe thấy giọng trưởng là tươi sáng và giọng thứ là tối hơn hay buồn hơn, dù âm nhạc ở giọng nào cũng có thể vui hay buồn.</p>
      <p>A thứ dùng các nốt giống C trưởng, chỉ bắt đầu từ ${sh(M.A_MIN[0])}. Những giọng chung một hóa biểu như thế này được gọi là các giọng <b>song song</b>: A thứ là giọng thứ song song của C trưởng.</p>`,
    cam: cam('minor', 52, { dy: 2.6 }), lit: 'minor', look: {}, scene: 'minor',
    fig: "A thứ tự nhiên",
  },
  {
    kicker: '6.3', title: "Quãng", sub: "khoảng cách giữa hai nốt",
    body: `
      <p class="lede">Một <b>quãng</b> là khoảng cách giữa hai nốt. Để gọi tên nó, hãy đếm các tên chữ cái từ nốt dưới lên nốt trên, đếm cả hai nốt.</p>
      ${tbl(["từ C lên đến", "số chữ cái đã đếm", 'interval', "nửa cung"], M.IVL_TO.map(n => { const i = M.ivlOf(M.IVL_FROM, n); return [sh(n), `${i.size}`, M.NUMBER[i.size], `${i.semis}`]; }))}
      <p>C lên đến E bao gồm C, D, E: ba chữ cái, nên đó là quãng 3. Hai nốt chơi cùng lúc tạo thành quãng <b>hòa thanh</b>; nốt này nối tiếp nốt kia thì là quãng <b>giai điệu</b>.</p>
      <p>Số nửa cung giúp phân biệt các quãng có cùng số: một <b>quãng 3 trưởng</b> gồm ${M.M3} nửa cung, một <b>quãng 3 thứ</b> gồm ${M.m3}.</p>
      ${listen(M.IVL_TO.map(n => `[${M.IVL_FROM} ${n}]h`).join(' '), { bpm: 70, text: "Mọi quãng đi lên từ C" })}`,
    cam: cam('ivl', 44, { dy: 2.6 }), lit: 'top', look: {}, scene: 'ivl',
    fig: "Các quãng đi lên từ C",
  },
  {
    kicker: '6.4', title: "Hợp âm ba", sub: "ba nốt xếp chồng theo quãng ba",
    body: `
      <p class="lede">Một <b>hợp âm</b> là ba nốt trở lên vang lên cùng nhau. Hợp âm cơ bản là <b>hợp âm ba</b>: một <b>nốt gốc</b>, nốt cách nó quãng 3 ở trên, và nốt cách nó quãng 5 ở trên.</p>
      <p>Trên khuông nhạc, một hợp âm ba ở vị trí cơ bản trông như người tuyết: ba nốt trên ba dòng kẻ liên tiếp, hoặc ba khe.</p>
      ${tbl(['triad', 'notes', "các quãng ba, tính bằng nửa cung"], M.TRIADS.map(t => [M.triadName(t), L(t.notes), M.thirds(t).join(' + ')]))}
      <p>Một hợp âm ba <b>trưởng</b> xếp một quãng 3 trưởng ở dưới một quãng 3 thứ (${M.M3} + ${M.m3}). Một hợp âm ba <b>thứ</b> thì ngược lại (${M.m3} + ${M.M3}).</p>
      ${listen(M.TRIADS.map(t => `[${t.notes.join(' ')}]h`).join(' '), { bpm: 80, text: "Hợp âm ba trưởng và thứ" })}`,
    cam: cam('triad', 44, { dy: 2.6 }), lit: 'triads', look: {}, scene: 'triad',
    fig: "Hợp âm ba trưởng và thứ",
  },
  {
    kicker: '6.5', title: "Các hợp âm chính", sub: "I, IV và V",
    body: `
      <p class="lede">Xây một hợp âm ba trên mỗi nốt của một gam và bạn có các hợp âm của giọng đó, được gọi tên bằng số La Mã theo vị trí của chúng trong gam.</p>
      <p>Ba hợp âm trong số đó làm phần lớn công việc. Trong C trưởng, chúng là:</p>
      ${tbl(['chord', "xây trên", 'notes'], M.PRIMARY.map(c => [c.num, `nốt thứ ${M.NUMBER[c.d] ?? '1st'}, ${sh(c.notes[0])}`, L(c.notes)]))}
      <p>Cùng nhau, ba hợp âm chứa mọi nốt của gam (${M.covered.map(n => T.show(n + '4', false)).join(' ')}), nên chúng có thể phối hòa âm cho gần như bất kì giai điệu đơn giản nào trong giọng đó. Vô số bài dân ca, rock và country chỉ dùng I, IV và V.</p>
      ${listen(M.PROG.map(i => `[${M.PRIMARY[i].notes.join(' ')}]h`).join(' '), { bpm: 80, text: "I – IV – V – I" })}`,
    cam: cam('prim', 40, { dy: 3.6, el: 10 }), lit: 'primary', look: {}, scene: 'prim',
    fig: "I, IV và V trong C trưởng",
  },
];

const staffP = { text: "Một khuông nhạc khóa Sol.", facts: () => [['lines', '5']] };
const kbP = { text: "Một bàn phím: mỗi phím cách phím kế tiếp nửa cung.", facts: () => [["nửa cung trong một quãng tám", '12']] };
export const PLATES = {
  ...Object.fromEntries(['scale', 'gmaj', 'minor', 'ivl', 'triad'].flatMap(k => [[`staff_${k}`, staffP], [`kb_${k}`, kbP]])), kb_prim: kbP,
  scale: { text: "Gam C trưởng.", facts: () => [['notes', L(M.C_MAJ)], ['steps', M.MAJOR.join(' ')]] },
  gmaj: { text: "Gam G trưởng.", facts: () => [['notes', L(M.G_MAJ)], ["phím đen", M.black(M.G_MAJ).map(sh).join(', ')]] },
  minor: { text: "Gam A thứ tự nhiên.", facts: () => [['notes', L(M.A_MIN)], ['steps', M.MINOR.join(' ')]] },
  bottom: { text: "Nốt dưới của mọi quãng ở đây: C.", facts: () => [['note', T.show(M.IVL_FROM)]] },
  top: { text: "Nốt trên, mỗi lần cao hơn một bậc.", facts: s => { const n = M.IVL_TO[M.ivlAt(s).k], i = M.ivlOf(M.IVL_FROM, n); return [["nốt trên", sh(n)], ['interval', M.NUMBER[i.size]], ["nửa cung", `${i.semis}`]]; } },
  triads: { text: "Một hợp âm ba: nốt gốc, nốt ba và nốt năm.", facts: s => { const t = M.TRIADS[M.triadAt(s).k]; return [['chord', M.triadName(t)], ['notes', L(t.notes)], ['thirds', M.thirds(t).join(' + ')]]; } },
  primary: { text: "Ba hợp âm chính của C trưởng.", facts: () => M.PRIMARY.map(c => [c.num, L(c.notes)]) },
};
