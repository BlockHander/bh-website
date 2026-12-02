// Chapter 2 of Statics, page by page: equilibrium of a particle (the free-body diagram, springs, cables and pulleys,
// coplanar force systems, a design load, and three-dimensional systems). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const R = M.RING, S = M.SPR, P = M.PUL, D = M.D3;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 12 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Cân bằng của một chất điểm", sub: "ΣF = 0",
    body: `
      <p class="lede">Một vật ở trạng thái <b>cân bằng</b> khi nó đứng yên, hoặc chuyển động với vận tốc không đổi. Theo định luật I Newton, điều đó xảy ra đúng khi các lực tác dụng lên nó cộng lại bằng không: <b>ΣF</b> = <b>0</b>.</p>
      <p>Khi mọi lực đồng quy tại một điểm, vật có thể được coi là một <b>chất điểm</b>. Ở đây một thùng ${R.m} kg treo từ một vòng được giữ bởi hai dây cáp. Ba lực tác dụng lên vòng: hai lực căng của dây cáp và trọng lượng của thùng, <i>W</i> = <i>mg</i> = ${R.m} × ${M.G} = ${f(R.W, 0)} N.</p>
      <p>Bước đầu tiên trong mọi bài toán tĩnh học là <b>biểu đồ vật thể tự do</b>: vẽ riêng vật, tách rời khỏi mọi thứ tiếp xúc với nó, và vẽ mọi lực mà những thứ đó tác dụng lên nó. Không gì khác. Trong hình, ba lực của vòng mọc ra từ nó.</p>
      <p>Một dây cáp chỉ có thể kéo, dọc theo chiều dài của chính nó. Vậy hướng của mỗi lực căng đã biết trước khi tính toán; chỉ độ lớn là chưa biết. Hai ẩn số, và trong mặt phẳng có hai phương trình: ΣF<sub>x</sub> = 0 và ΣF<sub>y</sub> = 0.</p>`,
    cam: cam('ring', 1.5, { dx: -0.2 }), lit: 'ring', scene: 'ring', look: {},
    fig: "Một vòng và biểu đồ vật thể tự do của nó",
  },
  {
    kicker: '2.1', title: "Lò xo", sub: "F = ks",
    body: `
      <p class="lede">Một lò xo đàn hồi tuyến tính kéo ngược lại với lực tỉ lệ với độ giãn của nó (hoặc đẩy, nếu bị nén): <i>F</i> = <i>ks</i>.</p>
      <p><i>k</i> là <b>độ cứng</b> tính bằng N/m, và <i>s</i> = <i>l</i> − <i>l</i><sub>0</sub> là <b>độ biến dạng</b>: chiều dài hiện tại của lò xo trừ chiều dài tự nhiên của nó.</p>
      <p>Một vật nặng ${S.m} kg được treo vào một lò xo có <i>k</i> = ${S.k} N/m và <i>l</i><sub>0</sub> = ${S.l0} m. Khi đứng yên, lò xo chịu toàn bộ trọng lượng:</p>
      <div class="eq">${tex(String.raw`s = \frac{W}{k} = \frac{8(9.81)}{400} = 0.196\ \text{m}`)}</div>
      <p>nên nó dài ${f(S.l, 3)} m. Trong hình, vật được hạ xuống bằng tay: khi tay còn đỡ một phần của nó (màu xanh), lò xo giãn ít hơn. Độ giãn của lò xo đo lực của nó, đó là cách một lực kế lò xo hoạt động.</p>`,
    cam: cam('spring', 1.7), lit: 'spring', scene: 'spring', look: {},
    fig: "Một lò xo chịu một vật nặng",
  },
  {
    kicker: '2.2', title: "Dây cáp và ròng rọc", sub: "ròng rọc đổi hướng của lực, không đổi độ lớn",
    body: `
      <p class="lede">Tĩnh học coi dây cáp là không trọng lượng và không giãn, còn ròng rọc là không ma sát. Khi đó dây cáp chịu <b>cùng một lực căng</b> ở mọi nơi dọc theo nó, kể cả khi nó uốn qua ròng rọc.</p>
      <p>Một khối ${P.m} kg treo từ một dây cáp vắt qua ròng rọc, nên lực căng là <i>T</i> = ${f(P.W)} N ở cả hai phía, dù đầu tự do rời đi ở góc nào.</p>
      <p>Tuy nhiên, trục của ròng rọc chịu cả hai lực căng. Với đầu tự do lệch góc θ so với phương thẳng đứng, hai lực cộng lại thành</p>
      <div class="eq">${tex(String.raw`F_\text{axle} = 2T\cos\tfrac{\theta}{2}`)}</div>
      ${tbl(['θ', "tải lên trục"], [[`0°`, `${f(M.axleOf(0))} N (2<i>T</i>)`], [`${P.th}°`, `${f(P.axle)} N`], [`90°`, `${f(M.axleOf(90))} N (√2 <i>T</i>)`]])}
      <p>Một ròng rọc quay sợi dây ngược thẳng lại chính nó chịu tải gấp đôi. Đó là điều mà giá đỡ của nó phải được thiết kế để chịu.</p>`,
    cam: cam('pulley', 1.9), lit: 'pulley', scene: 'pulley', look: {},
    fig: "Một dây cáp vắt qua ròng rọc không ma sát",
  },
  {
    kicker: '2.3', title: "Hệ lực đồng phẳng", sub: "hai phương trình, hai ẩn số",
    body: `
      <p class="lede">Trở lại cái vòng. Với <i>x</i> sang phải và <i>y</i> hướng lên, viết các thành phần của mỗi lực và cho cả hai tổng bằng không.</p>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ \ T_2\cos 45^\circ - T_1\cos 30^\circ = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ T_1\sin 30^\circ + T_2\sin 45^\circ - 1962 = 0`)}</div>
      <p>Phương trình đầu cho <i>T</i><sub>2</sub> = 1.225 <i>T</i><sub>1</sub>; thế vào phương trình thứ hai:</p>
      ${tbl(['', 'tension'], [["<i>T</i><sub>1</sub> (dây cáp 30°)", `${f(R.T1)} N`], ["<i>T</i><sub>2</sub> (dây cáp 45°)", `${f(R.T2)} N`]])}
      <p>Cả hai lực căng đều dương, nên cả hai dây cáp thật sự kéo: các hướng đã đoán là đúng. Một đáp số âm sẽ có nghĩa là dây cáp phải đẩy, điều mà nó không thể làm được.</p>
      <p>Vẽ đầu nối đuôi, ba lực cân bằng khép kín thành một tam giác (bên phải của giàn treo). Ở đây mỗi lực căng nhỏ hơn trọng lượng, nhưng làm các dây cáp thoải đi thì chúng tăng vượt qua nó.</p>`,
    cam: cam('solve', 1.5, { dx: 0.4, dist: 13 }), lit: 'solve', scene: 'solve', look: {},
    fig: "Tam giác lực của vòng",
  },
  {
    kicker: '2.4', title: "Tải trọng an toàn lớn nhất", sub: "dây cáp nào đứt trước",
    body: `
      <p class="lede">Thiết kế đảo ngược câu hỏi: biết mỗi dây cáp chịu được bao nhiêu, thì treo được một thùng nặng đến mức nào?</p>
      <p>Các phương trình ở 2.3 là tuyến tính, nên mỗi lực căng là một phần cố định của trọng lượng: <i>T</i><sub>1</sub> = ${f(M.K1, 3)} <i>W</i> và <i>T</i><sub>2</sub> = ${f(M.K2, 3)} <i>W</i>. Nếu một trong hai dây cáp đứt ở ${M.CAP} N, dây cáp 45° chạm tới giá trị đó trước:</p>
      <div class="eq">${tex(String.raw`W_\text{max} = \frac{2000}{0.897} = 2231\ \text{N}, \quad m_\text{max} = \frac{2231}{9.81} = 227\ \text{kg}`)}</div>
      <p>Ở tải đó, dây cáp 1 chỉ chịu ${f(M.K1 * M.WMAX, 0)} N. Trong hình, thùng lớn dần từ 100 kg đến 260 kg; vượt quá ${f(M.MMAX, 0)} kg thì dây cáp 45° chuyển sang màu đỏ.</p>
      <p>Luôn kiểm tra mọi thanh theo giới hạn riêng của nó: thanh quyết định không phải lúc nào cũng là thanh trông có vẻ dốc nhất.</p>`,
    cam: cam('maxload', 1.5), lit: 'maxload', scene: 'maxload', look: {},
    fig: "Giàn treo chịu tải cho đến khi một dây cáp đứt",
  },
  {
    kicker: '2.5', title: "Hệ ba chiều", sub: "ba phương trình, ba ẩn số",
    body: `
      <p class="lede">Trong không gian, ΣF = 0 cho ba phương trình, ΣF<sub>x</sub> = ΣF<sub>y</sub> = ΣF<sub>z</sub> = 0, đủ cho ba lực căng chưa biết.</p>
      <p>Một thùng ${D.m} kg (<i>W</i> = ${f(D.W, 0)} N) treo từ vòng O trên các dây cáp đến A (${D.A.join(', ')}) m, B (${D.B.join(', ')}) m và C (${D.C.join(', ')}) m. Viết mỗi lực căng bằng <i>T</i> nhân với vectơ đơn vị của nó (chương 1.5): OA và OB dài 3 m, OC dài 5 m.</p>
      <div class="eq">${tex(String.raw`x:\ -\tfrac23 T_A + \tfrac23 T_B = 0`)}</div>
      <div class="eq">${tex(String.raw`y:\ -\tfrac13 T_A - \tfrac13 T_B + \tfrac35 T_C = 0`)}</div>
      <div class="eq">${tex(String.raw`z:\ \tfrac23 T_A + \tfrac23 T_B + \tfrac45 T_C - 981 = 0`)}</div>
      <p>Vậy <i>T</i><sub>A</sub> = <i>T</i><sub>B</sub>, rồi <i>T</i><sub>C</sub> = (10/9)<i>T</i><sub>A</sub>, và (20/9)<i>T</i><sub>A</sub> = 981 N:</p>
      ${tbl(['cable', 'tension'], [['OA', `${f(D.TA, 2)} N`], ['OB', `${f(D.TB, 2)} N`], ['OC', `${f(D.TC, 2)} N`]])}`,
    cam: cam('threed', 1.8, { az: -30, el: 14, dist: 13 }), lit: 'threed', scene: 'threed', look: {},
    fig: "Một thùng treo từ ba dây cáp",
  },
];

export const PLATES = {
  ring: { text: "Cái vòng được tách rời: hai lực căng của dây cáp dọc theo các dây cáp và trọng lượng treo bên dưới. Tổng của chúng bằng không.",
    facts: () => [["<i>W</i> = <i>mg</i>", `${f(R.W, 0)} N`], ["<i>T</i><sub>1</sub>", `${f(R.T1)} N`], ["<i>T</i><sub>2</sub>", `${f(R.T2)} N`]] },
  spring: { text: "Lực lò xo bằng k nhân độ giãn. Khi có tay giúp đỡ vật nặng, lò xo giãn ít hơn.",
    facts: s => { const p = M.springAt(M.T(s, 'spring')); return [["độ giãn <i>s</i>", `${f(p.s, 3)} m`], ["lực lò xo <i>ks</i>", `${f(p.F)} N`], ['hand', `${f(p.hand)} N`]]; } },
  pulley: { text: "Lực căng như nhau ở cả hai phía. Trục chịu tổng vectơ của chúng.",
    facts: s => { const th = M.pulleyAt(M.T(s, 'pulley')); return [["<i>T</i>", `${f(P.W)} N`], ['θ', `${f(th, 0)}°`], ["tải lên trục", `${f(M.axleOf(th))} N`]]; } },
  solve: { text: "Ba lực cân bằng, trượt đầu nối đuôi, tạo thành một tam giác khép kín.",
    facts: () => [["<i>W</i>", `${f(R.W, 0)} N`], ["<i>T</i><sub>1</sub>", `${f(R.T1)} N`], ["<i>T</i><sub>2</sub>", `${f(R.T2)} N`]] },
  maxload: { text: `Mỗi lực căng tăng cùng với tải. Dây cáp 45° chạm tới ${M.CAP} N trước.`,
    facts: s => { const m = M.loadAt(M.T(s, 'maxload')), W = m * M.G; return [['mass', `${f(m, 0)} kg`], ["<i>T</i><sub>1</sub>", `${f(M.K1 * W, 0)} N`], ["<i>T</i><sub>2</sub>", `${f(M.K2 * W, 0)} N`]]; } },
  threed: { text: "Ba dây cáp trong không gian giữ cái vòng. Mỗi lực căng tác dụng dọc theo dây cáp của nó.",
    facts: () => [["<i>T</i><sub>A</sub>", `${f(D.TA, 2)} N`], ["<i>T</i><sub>B</sub>", `${f(D.TB, 2)} N`], ["<i>T</i><sub>C</sub>", `${f(D.TC, 2)} N`]] },
};
