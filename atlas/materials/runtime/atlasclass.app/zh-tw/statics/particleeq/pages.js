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
    kicker: "第2章", title: "質點的平衡", sub: "ΣF = 0",
    body: `
      <p class="lede">物體靜止或以等速度運動時，處於<b>平衡</b>。依牛頓第一定律，這正好發生在作用於它的力之和為零時：<b>ΣF</b> = <b>0</b>。</p>
      <p>當所有的力都交於一點時，物體可以當作<b>質點</b>。這裡有一個 ${R.m} kg 的木箱掛在由兩條纜索拉住的環上。環上有三個力：兩條纜索的張力與木箱的重量，<i>W</i> = <i>mg</i> = ${R.m} × ${M.G} = ${f(R.W, 0)} N。</p>
      <p>每個靜力學問題的第一步都是畫<b>自由體圖</b>：把物體單獨畫出來，與接觸它的一切分離，再畫出那些東西施加在它上面的每一個力。不多畫別的。圖中環上的三個力就是從它身上長出來的。</p>
      <p>纜索只能沿著自身的長度拉。所以每個張力的方向在計算之前就已知，只有大小未知。兩個未知數，而在平面上有兩個方程式：ΣF<sub>x</sub> = 0 與 ΣF<sub>y</sub> = 0。</p>`,
    cam: cam('ring', 1.5, { dx: -0.2 }), lit: 'ring', scene: 'ring', look: {},
    fig: "環與它的自由體圖",
  },
  {
    kicker: '2.1', title: "彈簧", sub: "F = ks",
    body: `
      <p class="lede">線性彈性彈簧以正比於伸長量的力往回拉（若被壓縮則是往外推）：<i>F</i> = <i>ks</i>。</p>
      <p><i>k</i> 是以 N/m 為單位的<b>勁度係數</b>，<i>s</i> = <i>l</i> − <i>l</i><sub>0</sub> 是<b>變形量</b>：彈簧現在的長度減去未伸長的長度。</p>
      <p>把一個 ${S.m} kg 的載重掛在 <i>k</i> = ${S.k} N/m、<i>l</i><sub>0</sub> = ${S.l0} m 的彈簧上。靜止時，彈簧承受全部重量：</p>
      <div class="eq">${tex(String.raw`s = \frac{W}{k} = \frac{8(9.81)}{400} = 0.196\ \text{m}`)}</div>
      <p>所以它掛起來長 ${f(S.l, 3)} m。圖中用手把載重慢慢放下：手還承擔一部分時（藍色），彈簧被拉得較短。彈簧的伸長量就量出了它的力，彈簧秤就是這樣運作的。</p>`,
    cam: cam('spring', 1.7), lit: 'spring', scene: 'spring', look: {},
    fig: "承受載重的彈簧",
  },
  {
    kicker: '2.2', title: "纜索與滑輪", sub: "滑輪只改變力的方向，不改變它的大小",
    body: `
      <p class="lede">靜力學把纜索視為無重量且不可伸長，把滑輪視為無摩擦。這樣，纜索沿著它的各處都有<b>相同的張力</b>，即使它繞過滑輪而彎曲。</p>
      <p>一個 ${P.m} kg 的方塊用繞過滑輪的纜索懸掛，所以兩側的張力都是 <i>T</i> = ${f(P.W)} N，不論自由端往哪個角度離開。</p>
      <p>然而滑輪的軸承受兩個張力。當自由端與鉛直方向成 θ 角時，兩者相加為</p>
      <div class="eq">${tex(String.raw`F_\text{axle} = 2T\cos\tfrac{\theta}{2}`)}</div>
      ${tbl(['θ', "軸的載重"], [[`0°`, `${f(M.axleOf(0))} N (2<i>T</i>)`], [`${P.th}°`, `${f(P.axle)} N`], [`90°`, `${f(M.axleOf(90))} N (√2 <i>T</i>)`]])}
      <p>把繩子直接折回去的滑輪，承受兩倍的載重。支架就必須按這個載重來設計。</p>`,
    cam: cam('pulley', 1.9), lit: 'pulley', scene: 'pulley', look: {},
    fig: "繞過無摩擦滑輪的纜索",
  },
  {
    kicker: '2.3', title: "共平面力系", sub: "兩個方程式，兩個未知數",
    body: `
      <p class="lede">回到環。設 <i>x</i> 向右、<i>y</i> 向上，寫出每個力的分量，並讓兩個總和都等於零。</p>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ \ T_2\cos 45^\circ - T_1\cos 30^\circ = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ T_1\sin 30^\circ + T_2\sin 45^\circ - 1962 = 0`)}</div>
      <p>第一式給出 <i>T</i><sub>2</sub> = 1.225 <i>T</i><sub>1</sub>；把它代入第二式：</p>
      ${tbl(['', 'tension'], [["<i>T</i><sub>1</sub>（30° 纜索）", `${f(R.T1)} N`], ["<i>T</i><sub>2</sub>（45° 纜索）", `${f(R.T2)} N`]])}
      <p>兩個張力算出來都是正的，所以兩條纜索確實都在拉：假設的方向是對的。若得到負值，就表示纜索必須推，而這是不可能的。</p>
      <p>首尾相接地畫，平衡的三個力會封閉成一個三角形（在這組裝置的右方）。這裡每個張力都比重量小，但把纜索拉得更平，它們就會超過重量。</p>`,
    cam: cam('solve', 1.5, { dx: 0.4, dist: 13 }), lit: 'solve', scene: 'solve', look: {},
    fig: "環的力三角形",
  },
  {
    kicker: '2.4', title: "最大的安全載重", sub: "哪一條纜索先斷",
    body: `
      <p class="lede">設計時把問題倒過來：已知每條纜索能承受多少，木箱最重可以掛多重？</p>
      <p>2.3 的方程式是線性的，所以每個張力都是重量的固定比例：<i>T</i><sub>1</sub> = ${f(M.K1, 3)} <i>W</i>，<i>T</i><sub>2</sub> = ${f(M.K2, 3)} <i>W</i>。若任一條纜索在 ${M.CAP} N 時斷裂，45° 的纜索會先達到：</p>
      <div class="eq">${tex(String.raw`W_\text{max} = \frac{2000}{0.897} = 2231\ \text{N}, \quad m_\text{max} = \frac{2231}{9.81} = 227\ \text{kg}`)}</div>
      <p>在那個載重下，纜索 1 只承受 ${f(M.K1 * M.WMAX, 0)} N。圖中木箱從 100 kg 增加到 260 kg；超過 ${f(M.MMAX, 0)} kg 後，45° 的纜索變成紅色。</p>
      <p>一定要把每個構件對照它自己的極限來檢查：決定性的那一個，不一定是看起來最陡的那個。</p>`,
    cam: cam('maxload', 1.5), lit: 'maxload', scene: 'maxload', look: {},
    fig: "載重增加直到有纜索斷裂的裝置",
  },
  {
    kicker: '2.5', title: "三維系統", sub: "三個方程式，三個未知數",
    body: `
      <p class="lede">在空間中，ΣF = 0 給出三個方程式，ΣF<sub>x</sub> = ΣF<sub>y</sub> = ΣF<sub>z</sub> = 0，足以求出三個未知的張力。</p>
      <p>一個 ${D.m} kg 的木箱（<i>W</i> = ${f(D.W, 0)} N）掛在環 O 上，纜索通往 A (${D.A.join(', ')}) m、B (${D.B.join(', ')}) m 與 C (${D.C.join(', ')}) m。把每個張力寫成 <i>T</i> 乘上它的單位向量（第 1.5 節）：OA 與 OB 長 3 m，OC 長 5 m。</p>
      <div class="eq">${tex(String.raw`x:\ -\tfrac23 T_A + \tfrac23 T_B = 0`)}</div>
      <div class="eq">${tex(String.raw`y:\ -\tfrac13 T_A - \tfrac13 T_B + \tfrac35 T_C = 0`)}</div>
      <div class="eq">${tex(String.raw`z:\ \tfrac23 T_A + \tfrac23 T_B + \tfrac45 T_C - 981 = 0`)}</div>
      <p>所以 <i>T</i><sub>A</sub> = <i>T</i><sub>B</sub>，接著 <i>T</i><sub>C</sub> = (10/9)<i>T</i><sub>A</sub>，而 (20/9)<i>T</i><sub>A</sub> = 981 N：</p>
      ${tbl(['cable', 'tension'], [['OA', `${f(D.TA, 2)} N`], ['OB', `${f(D.TB, 2)} N`], ['OC', `${f(D.TC, 2)} N`]])}`,
    cam: cam('threed', 1.8, { az: -30, el: 14, dist: 13 }), lit: 'threed', scene: 'threed', look: {},
    fig: "用三條纜索懸掛的木箱",
  },
];

export const PLATES = {
  ring: { text: "把環單獨分離出來：沿著纜索的兩個纜索張力，以及向下懸掛的重量。它們的和為零。",
    facts: () => [["<i>W</i> = <i>mg</i>", `${f(R.W, 0)} N`], ["<i>T</i><sub>1</sub>", `${f(R.T1)} N`], ["<i>T</i><sub>2</sub>", `${f(R.T2)} N`]] },
  spring: { text: "彈簧力是 k 乘上伸長量。當有手幫忙托住載重時，彈簧伸長得較少。",
    facts: s => { const p = M.springAt(M.T(s, 'spring')); return [["伸長量 <i>s</i>", `${f(p.s, 3)} m`], ["彈簧力 <i>ks</i>", `${f(p.F)} N`], ['hand', `${f(p.hand)} N`]]; } },
  pulley: { text: "兩側的張力相同。軸承受它們的向量和。",
    facts: s => { const th = M.pulleyAt(M.T(s, 'pulley')); return [["<i>T</i>", `${f(P.W)} N`], ['θ', `${f(th, 0)}°`], ["軸的載重", `${f(M.axleOf(th))} N`]]; } },
  solve: { text: "平衡的三個力，首尾相接，構成一個封閉的三角形。",
    facts: () => [["<i>W</i>", `${f(R.W, 0)} N`], ["<i>T</i><sub>1</sub>", `${f(R.T1)} N`], ["<i>T</i><sub>2</sub>", `${f(R.T2)} N`]] },
  maxload: { text: `每個張力都隨載重等比例增加。45° 的纜索先達到 ${M.CAP} N。`,
    facts: s => { const m = M.loadAt(M.T(s, 'maxload')), W = m * M.G; return [['mass', `${f(m, 0)} kg`], ["<i>T</i><sub>1</sub>", `${f(M.K1 * W, 0)} N`], ["<i>T</i><sub>2</sub>", `${f(M.K2 * W, 0)} N`]]; } },
  threed: { text: "空間中的三條纜索拉住環。每個張力都沿著自己的纜索作用。",
    facts: () => [["<i>T</i><sub>A</sub>", `${f(D.TA, 2)} N`], ["<i>T</i><sub>B</sub>", `${f(D.TB, 2)} N`], ["<i>T</i><sub>C</sub>", `${f(D.TC, 2)} N`]] },
};
