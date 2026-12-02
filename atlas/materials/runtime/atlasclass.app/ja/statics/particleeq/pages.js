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
    kicker: "第2章", title: "質点のつり合い", sub: "ΣF = 0",
    body: `
      <p class="lede">物体が静止しているか、一定の速度で動いているとき、物体は<b>つり合い</b>の状態にあります。ニュートンの第1法則により、これは物体にはたらく力の和がゼロになるとき、ちょうどそのときに起こります。<b>ΣF</b> = <b>0</b> です。</p>
      <p>すべての力が一点で交わるとき、物体は<b>質点</b>として扱えます。ここでは、${R.m} kg の箱が、二本のケーブルで支えられたリングから吊るされています。リングには三つの力が働きます。二つのケーブルの張力と、箱の重さ <i>W</i> = <i>mg</i> = ${R.m} × ${M.G} = ${f(R.W, 0)} N です。</p>
      <p>静力学の問題の最初の一歩は、どれも<b>自由物体図</b>です。物体だけを描き、触れているものすべてから切り離して、それらが物体に及ぼす力をすべて描きます。それ以外は描きません。図では、リングの三つの力がリングから伸びていきます。</p>
      <p>ケーブルは、自分の長さの方向に引くことしかできません。だから、各張力の向きは計算するまえから分かっていて、未知なのは大きさだけです。未知数は二つで、平面では式も二つあります。ΣF<sub>x</sub> = 0 と ΣF<sub>y</sub> = 0 です。</p>`,
    cam: cam('ring', 1.5, { dx: -0.2 }), lit: 'ring', scene: 'ring', look: {},
    fig: "リングとその自由物体図",
  },
  {
    kicker: '2.1', title: "ばね", sub: "F = ks",
    body: `
      <p class="lede">線形の弾性ばねは、のびた長さに比例した力で引き戻します(縮んでいるときは押し返します)。<i>F</i> = <i>ks</i> です。</p>
      <p><i>k</i> は N/m で表す<b>ばね定数</b>、<i>s</i> = <i>l</i> − <i>l</i><sub>0</sub> は<b>変形量</b>で、いまのばねの長さから自然長を引いたものです。</p>
      <p>${S.m} kg の荷重が、<i>k</i> = ${S.k} N/m、<i>l</i><sub>0</sub> = ${S.l0} m のばねに吊るされています。静止しているとき、ばねは重さのすべてを支えます。</p>
      <div class="eq">${tex(String.raw`s = \frac{W}{k} = \frac{8(9.81)}{400} = 0.196\ \text{m}`)}</div>
      <p>よって、ばねの長さは ${f(S.l, 3)} m になります。図では荷重を手でそっと下ろします。手がまだ荷重の一部を支えているあいだ(青)は、ばねののびは小さくなります。ばねののびは力の大きさを表します。ばねばかりはこの性質を使っています。</p>`,
    cam: cam('spring', 1.7), lit: 'spring', scene: 'spring', look: {},
    fig: "荷重を受けるばね",
  },
  {
    kicker: '2.2', title: "ケーブルと滑車", sub: "滑車は力の向きを変えるが、大きさは変えない",
    body: `
      <p class="lede">静力学では、ケーブルは重さがなくのびないものとし、滑車は摩擦がないものとします。すると、ケーブルは滑車の上で曲がっても、全体にわたって<b>同じ張力</b>を伝えます。</p>
      <p>${P.m} kg のブロックが、滑車にかけたケーブルから吊るされています。張力は、自由端がどの向きに出ていても、両側とも <i>T</i> = ${f(P.W)} N です。</p>
      <p>ところが、滑車の車軸は両方の張力を受けます。自由端が鉛直から θ の向きに出ているとき、二つの和は次のようになります。</p>
      <div class="eq">${tex(String.raw`F_\text{axle} = 2T\cos\tfrac{\theta}{2}`)}</div>
      ${tbl(['θ', "車軸にかかる荷重"], [[`0°`, `${f(M.axleOf(0))} N (2<i>T</i>)`], [`${P.th}°`, `${f(P.axle)} N`], [`90°`, `${f(M.axleOf(90))} N (√2 <i>T</i>)`]])}
      <p>ロープをまっすぐ折り返す滑車は、二倍の荷重を受けます。ブラケットは、これに耐えるように設計しなければなりません。</p>`,
    cam: cam('pulley', 1.9), lit: 'pulley', scene: 'pulley', look: {},
    fig: "摩擦のない滑車にかけたケーブル",
  },
  {
    kicker: '2.3', title: "同一平面内の力の系", sub: "二つの式、二つの未知数",
    body: `
      <p class="lede">リングに戻りましょう。<i>x</i> を右向き、<i>y</i> を上向きにとり、各力の成分を書いて、二つの和をどちらもゼロとおきます。</p>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ \ T_2\cos 45^\circ - T_1\cos 30^\circ = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ T_1\sin 30^\circ + T_2\sin 45^\circ - 1962 = 0`)}</div>
      <p>最初の式から <i>T</i><sub>2</sub> = 1.225 <i>T</i><sub>1</sub> です。これを二つ目の式に代入します。</p>
      ${tbl(['', 'tension'], [["<i>T</i><sub>1</sub>(30° のケーブル)", `${f(R.T1)} N`], ["<i>T</i><sub>2</sub>(45° のケーブル)", `${f(R.T2)} N`]])}
      <p>どちらの張力も正の値になったので、どちらのケーブルも実際に引いています。仮定した向きは正しかったのです。答えが負なら、ケーブルが押さなければならないことになり、それはできません。</p>
      <p>頭から尾へつなぐと、つり合っている三つの力は三角形を閉じます(装置の右側)。ここでは、どちらの張力も重さより小さいのですが、ケーブルを水平に近づけると、重さを超えて大きくなります。</p>`,
    cam: cam('solve', 1.5, { dx: 0.4, dist: 13 }), lit: 'solve', scene: 'solve', look: {},
    fig: "リングの力の三角形",
  },
  {
    kicker: '2.4', title: "安全に吊るせる最大の荷重", sub: "どのケーブルが先に切れるか",
    body: `
      <p class="lede">設計では、問いを逆にします。各ケーブルが支えられる大きさが分かっているとき、どれだけ重い箱を吊るせるでしょうか。</p>
      <p>2.3 の式は線形なので、各張力は重さの一定の割合になります。<i>T</i><sub>1</sub> = ${f(M.K1, 3)} <i>W</i>、<i>T</i><sub>2</sub> = ${f(M.K2, 3)} <i>W</i> です。どちらのケーブルも ${M.CAP} N で切れるとすると、45° のケーブルが先にその値に達します。</p>
      <div class="eq">${tex(String.raw`W_\text{max} = \frac{2000}{0.897} = 2231\ \text{N}, \quad m_\text{max} = \frac{2231}{9.81} = 227\ \text{kg}`)}</div>
      <p>その荷重のとき、ケーブル 1 が支えているのは ${f(M.K1 * M.WMAX, 0)} N だけです。図では、箱が 100 kg から 260 kg まで大きくなり、${f(M.MMAX, 0)} kg を超えると 45° のケーブルが赤くなります。</p>
      <p>どの部材も、必ずそれ自身の限界と照らして調べましょう。限界を決めるのは、いちばん傾いて見えるものとは限りません。</p>`,
    cam: cam('maxload', 1.5), lit: 'maxload', scene: 'maxload', look: {},
    fig: "ケーブルが切れるまで荷重をかけた装置",
  },
  {
    kicker: '2.5', title: "3次元の力の系", sub: "三つの式、三つの未知数",
    body: `
      <p class="lede">空間では ΣF = 0 から三つの式、ΣF<sub>x</sub> = ΣF<sub>y</sub> = ΣF<sub>z</sub> = 0 が得られ、三つの未知の張力を求めるのに十分です。</p>
      <p>${D.m} kg の箱(<i>W</i> = ${f(D.W, 0)} N)が、リング O からケーブルで吊るされ、ケーブルは A (${D.A.join(', ')}) m、B (${D.B.join(', ')}) m、C (${D.C.join(', ')}) m に伸びています。各張力を <i>T</i> にその単位ベクトルをかけたものとして書きます(1.5 節)。OA と OB の長さは 3 m、OC は 5 m です。</p>
      <div class="eq">${tex(String.raw`x:\ -\tfrac23 T_A + \tfrac23 T_B = 0`)}</div>
      <div class="eq">${tex(String.raw`y:\ -\tfrac13 T_A - \tfrac13 T_B + \tfrac35 T_C = 0`)}</div>
      <div class="eq">${tex(String.raw`z:\ \tfrac23 T_A + \tfrac23 T_B + \tfrac45 T_C - 981 = 0`)}</div>
      <p>よって <i>T</i><sub>A</sub> = <i>T</i><sub>B</sub> で、<i>T</i><sub>C</sub> = (10/9)<i>T</i><sub>A</sub>、(20/9)<i>T</i><sub>A</sub> = 981 N です。</p>
      ${tbl(['cable', 'tension'], [['OA', `${f(D.TA, 2)} N`], ['OB', `${f(D.TB, 2)} N`], ['OC', `${f(D.TC, 2)} N`]])}`,
    cam: cam('threed', 1.8, { az: -30, el: 14, dist: 13 }), lit: 'threed', scene: 'threed', look: {},
    fig: "三本のケーブルで吊るした箱",
  },
];

export const PLATES = {
  ring: { text: "切り離したリング:ケーブルに沿った二つの張力と、下に吊るされた重さ。その和はゼロ。",
    facts: () => [["<i>W</i> = <i>mg</i>", `${f(R.W, 0)} N`], ["<i>T</i><sub>1</sub>", `${f(R.T1)} N`], ["<i>T</i><sub>2</sub>", `${f(R.T2)} N`]] },
  spring: { text: "ばねの力は、k にのびをかけたもの。手が荷重を支えているあいだは、ばねののびは小さい。",
    facts: s => { const p = M.springAt(M.T(s, 'spring')); return [["のび <i>s</i>", `${f(p.s, 3)} m`], ["ばねの力 <i>ks</i>", `${f(p.F)} N`], ['hand', `${f(p.hand)} N`]]; } },
  pulley: { text: "張力は両側で同じ。車軸は、その二つのベクトル和を受ける。",
    facts: s => { const th = M.pulleyAt(M.T(s, 'pulley')); return [["<i>T</i>", `${f(P.W)} N`], ['θ', `${f(th, 0)}°`], ["車軸にかかる荷重", `${f(M.axleOf(th))} N`]]; } },
  solve: { text: "つり合っている三つの力を頭から尾へつなぐと、閉じた三角形になる。",
    facts: () => [["<i>W</i>", `${f(R.W, 0)} N`], ["<i>T</i><sub>1</sub>", `${f(R.T1)} N`], ["<i>T</i><sub>2</sub>", `${f(R.T2)} N`]] },
  maxload: { text: `各張力は荷重に比例して大きくなる。45° のケーブルが先に ${M.CAP} N に達する。`,
    facts: s => { const m = M.loadAt(M.T(s, 'maxload')), W = m * M.G; return [['mass', `${f(m, 0)} kg`], ["<i>T</i><sub>1</sub>", `${f(M.K1 * W, 0)} N`], ["<i>T</i><sub>2</sub>", `${f(M.K2 * W, 0)} N`]]; } },
  threed: { text: "空間の三本のケーブルがリングを支える。各張力は、それぞれのケーブルに沿って働く。",
    facts: () => [["<i>T</i><sub>A</sub>", `${f(D.TA, 2)} N`], ["<i>T</i><sub>B</sub>", `${f(D.TB, 2)} N`], ["<i>T</i><sub>C</sub>", `${f(D.TC, 2)} N`]] },
};
