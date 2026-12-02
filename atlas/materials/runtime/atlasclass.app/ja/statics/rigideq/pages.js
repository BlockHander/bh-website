// Chapter 4 of Statics, page by page: equilibrium of a rigid body (conditions, supports and their reactions, free-body
// diagrams and the three equations in 2D, two- and three-force members, equilibrium in 3D, and constraints and
// statical determinacy). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const SB = M.SB, BR = M.BR, PT = M.PLT;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 15 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第4章", title: "剛体のつり合い", sub: "力もモーメントもつり合う",
    body: `
      <p class="lede">質点は、力がつり合えば十分です。現実の物体は回ることもできるので、条件がもう一つ要ります。モーメントもつり合わなければなりません。</p>
      <div class="eq">${tex(String.raw`\Sigma \mathbf F = \mathbf 0, \qquad \Sigma \mathbf M_O = \mathbf 0`)}</div>
      <p>平面では、これは三つの式になります。Σ<i>F</i><sub>x</sub> = 0、Σ<i>F</i><sub>y</sub> = 0、そして好きな点 O のまわりの Σ<i>M</i><sub>O</sub> = 0 です。</p>
      <p>${M.BM.P} kN の荷重が、A がピン、B がローラーの長さ ${M.BM.L} m のはりの上にあります。A のまわりでモーメントをとると、A の未知数は消えます。</p>
      <div class="eq">${tex(String.raw`\Sigma M_A = 0:\ \ 6B_y - 12a = 0 \ \Rightarrow\ B_y = 2a`)}</div>
      <p>荷重が A から ${M.A_TEXT} m のとき、<i>B</i><sub>y</sub> = ${f(M.R_TEXT.By, 0)} kN で、Σ<i>F</i><sub>y</sub> = 0 から <i>A</i><sub>y</sub> = ${f(M.R_TEXT.Ay, 0)} kN が残ります。図のように荷重を転がしていくと、荷重に近いほうの支点が、いつも大きな力を受け持ちます。</p>`,
    cam: cam('beam', 1.0, { dist: 19 }), lit: 'beam', scene: 'beam', look: {},
    fig: "はりの上を転がる荷重",
  },
  {
    kicker: '4.1', title: "支点と反力", sub: "支点は、動きを止める向きに押し返す",
    body: `
      <p class="lede">支点は、物体が動くのを妨げる向きにそれぞれ力を及ぼし、回転を妨げるときはモーメントも及ぼします。これらが<b>反力</b>で、自由物体図の未知数です。</p>
      ${tbl(['support', 'unknowns', "支点が及ぼせる力"], M.SUPPORTS.map(s => [s.name, s.n, s.what]))}
      <p><b>ローラー</b>は、面へ向かう動きだけを止めるので、面に垂直な一つの力を出します。<b>ピン</b>は、どの向きのすべりも止めますが、部材が回転するのは許すので、二つの力の成分を出します。<b>固定支点</b>は回転も止めるので、モーメントが加わります。<b>ケーブル</b>や、両端がピンのリンクは、自分の線に沿って引きます。</p>
      <p>未知数を描く向きは、どちらでもかまいません。答えが負になれば、逆向きに働いているというだけです。大切なのは、支点が出せる反力をすべて描き、出せないものは描かないことです。</p>`,
    cam: cam('supports', 1.3, { dx: -0.8, dist: 24 }), lit: 'supports', scene: 'supports', look: {},
    fig: "四つの支点とその反力",
  },
  {
    kicker: '4.2', title: "2次元で解く", sub: "自由物体、それから三つの式",
    body: `
      <p class="lede">手順はこうです。物体を切り離し、すべての支点をその反力に置き換え、すべての荷重を分解し、それから三つの式を立てます。モーメントをとる点は、できるだけ多くの未知数が消える点を選びます。</p>
      <p>このはりは、3-4-5 の勾配をもつ ${SB.P} kN の荷重を ${SB.xP} m の位置に受け(<i>F</i><sub>x</sub> = ${f(SB.Px, 0)} kN、<i>F</i><sub>y</sub> = ${f(SB.Py, 0)} kN)、最後の 3 m に ${SB.w} kN/m の分布荷重を受けます。これは ${SB.xW} m の位置に働く ${f(SB.W, 0)} kN と同じです(3.6)。</p>
      <div class="eq">${tex(String.raw`\Sigma M_A = 0:\ \ 6B_y - 12(2) - 12(4.5) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ A_y + B_y - 12 - 12 = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ \ A_x - 9 = 0`)}</div>
      ${tbl(['reaction', 'value'], [["<i>B</i><sub>y</sub>", `上向きに ${f(SB.By, 0)} kN`], ["<i>A</i><sub>y</sub>", `上向きに ${f(SB.Ay, 0)} kN`], ["<i>A</i><sub>x</sub>", `右向きに ${f(SB.Ax, 0)} kN`]])}
      <p>四つ目の式、B のまわりのモーメントで確かめます。−11(6) + 12(4) + 12(1.5) = −66 + 48 + 18 = 0。つり合っています。</p>`,
    cam: cam('solve', 1.3, { dist: 19 }), lit: 'solve', scene: 'solve', look: {},
    fig: "切り離したはりとその反力",
  },
  {
    kicker: '4.3', title: "二力部材", sub: "等しく、反対向きで、部材に沿う",
    body: `
      <p class="lede">二点だけで荷重を受け、そのあいだには荷重がない部材を<b>二力部材</b>といいます。つり合うには、二つの力が大きさが等しく、向きが反対で、その二点を結ぶ直線に沿っていなければなりません。</p>
      <p>したがって、計算しなくても向きが分かり、未知数は大きさ一つだけです。支柱、リンク、トラスの棒は二力部材です。</p>
      <p>支柱 CD は、長さ ${BR.L} m のブラケットのはりを支えており、はりの先端には ${BR.P} kN がかかっています。支柱は 45° の向きで、その線に沿ってはりの D を押します。はり上のピン A のまわりのモーメントをとります。</p>
      <div class="eq">${tex(String.raw`\Sigma M_A = 0:\ \ F_{CD}\sin 45^\circ(2) - 6(3) = 0`)}</div>
      <p>から <i>F</i><sub>CD</sub> = ${f(BR.F, 2)} kN(圧縮)が求まります。支柱は荷重の二倍以上を受け持ちます。荷重より壁に近いところにつながっているからです。</p>`,
    cam: cam('twoforce', 1.6, { dx: -0.3, dist: 16 }), lit: 'twoforce', scene: 'twoforce', look: {},
    fig: "二力部材の支柱で支えられたブラケット",
  },
  {
    kicker: '4.4', title: "三力部材", sub: "三つの力は一点で交わる",
    body: `
      <p class="lede">物体がちょうど三つの力でつり合っているとき、それらの作用線はすべて一点を通らなければなりません(またはすべて平行です)。そうでないと、残りの一つの力は、他の二つの交点のまわりにモーメントをもってしまいます。</p>
      <p>ブラケットのはり AB は三力部材です。${BR.P} kN の荷重、D での支柱の力、A でのピンの力が働きます。荷重の線(<i>x</i> = 3 m)と支柱の線(<i>y</i> = <i>x</i> − 2)は K (${BR.K.map(v => f(v, 0)).join(', ')}) m で交わります。よって、A でのピンの力は AK に沿った向き、つまり 3 分の 1 の勾配でなければなりません。</p>
      <p>式も一致します。はりについて Σ<i>F</i><sub>x</sub> = 0 から <i>A</i><sub>x</sub> = ${f(BR.Ax, 0)} kN、Σ<i>F</i><sub>y</sub> = 0 から <i>A</i><sub>y</sub> = 6 − 9 = ${f(BR.Ay, 0)} kN です。合わせて ${f(BR.A, 2)} kN で、K を通る 3 対 1 の直線に沿って、A を壁側へ、かつ下向きに引きます。</p>
      <p>ピンが下に引くのは、支柱が荷重の押し下げる力より強く押し上げているからです。</p>`,
    cam: cam('threeforce', 1.8, { dx: -0.2, dist: 16 }), lit: 'threeforce', scene: 'threeforce', look: {},
    fig: "K で交わる三つの作用線",
  },
  {
    kicker: '4.5', title: "3次元でのつり合い", sub: "六つの式",
    body: `
      <p class="lede">空間では、ΣF = 0 と ΣM = 0 がそれぞれ三つの式になり、合わせて六つです。より一般的な支点(ボールソケット継手、ジャーナル軸受、ヒンジ)で支えられた物体では、六つすべてが必要になることがあります。</p>
      <p>${PT.a} m × ${PT.b} m のスラブが、A (0, 0)、B (${PT.a}, 0)、C (0, ${PT.b}) m の柱の上にのり、(${PT.x}, ${PT.y}) m に ${PT.P} kN の荷重を受けています。力はすべて鉛直なので、役に立つ式は三つだけです。Σ<i>F</i><sub>z</sub> と、A を通る <i>x</i> 軸と <i>y</i> 軸のまわりのモーメントです。</p>
      <div class="eq">${tex(String.raw`\Sigma M_x = 0:\ \ 3C_z - 30(1.2) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma M_y = 0:\ \ 30(2) - 4B_z = 0`)}</div>
      ${tbl(['column', 'reaction'], [['C', `${f(PT.C, 0)} kN`], ['B', `${f(PT.B, 0)} kN`], ['A', `${PT.P} − ${f(PT.B, 0)} − ${f(PT.C, 0)} = ${f(PT.A, 0)} kN`]])}
      <p>荷重を線 BC より先へ動かすと、<i>A</i><sub>z</sub> は負になります。つまり柱 A がスラブを下に引かなければならなくなり、押すだけの柱ではスラブが傾いてしまいます。</p>`,
    cam: cam('plate', 1.4, { dx: -0.2, az: -30, el: 22, dist: 16 }), lit: 'plate', scene: 'plate', look: {},
    fig: "三本の柱の上のスラブ",
  },
  {
    kicker: '4.6', title: "拘束と静定性", sub: "十分な数の、正しい支点",
    body: `
      <p class="lede">三つの式で求められる未知数は三つです。反力が静力学だけで求められるかどうかは、その数と、その配置で決まります。</p>
      ${tbl(['beam', 'reactions', 'verdict'], M.DET.map(d => [d.name, d.r, d.verdict]))}
      <p><b>不静定</b>:式より反力のほうが多い場合です。余分な支点は<b>冗長</b>で、その分担を求めるにははりの剛性(材料力学)が必要で、静力学では求まりません。</p>
      <p><b>拘束が不十分</b>:反力の数は足りていても、すべてが平行(またはすべてが一点を通る)で、あらゆる動きに抵抗できない場合です。平らな面の上の三つのローラーは、三つの鉛直な力を出すだけで、はりが横に転がるのを止めるものがありません。図で軽く押すと、そのことが分かります。</p>
      <p>解く前に、未知数を数え、その作用線が両方向のすべりと回転に抵抗できるかを確かめましょう。</p>`,
    cam: cam('determinacy', 2.1, { dist: 18 }), lit: 'determinacy', scene: 'determinacy', look: {},
    fig: "三本のはりと三種類の支点",
  },
];

export const PLATES = {
  beam: { text: "切り離したはり:荷重と二つの支点反力。力もモーメントもつり合う。",
    facts: s => { const a = M.beamA(M.T(s, 'beam')), r = M.reactions(a); return [["荷重の位置", `${f(a, 2)} m`], ["<i>A</i><sub>y</sub>", `${f(r.Ay, 2)} kN`], ["<i>B</i><sub>y</sub>", `${f(r.By, 2)} kN`]]; } },
  supports: { text: "ローラー、ピン、固定支点、ケーブル。それぞれが出せる反力つき。",
    facts: () => M.SUPPORTS.map(s => [s.name, `${s.n} unknown${s.n > 1 ? 's' : ''}`]) },
  solve: { text: "支点を反力に置き換えたもの:未知数は三つ、式も三つ。",
    facts: () => [["<i>A</i><sub>x</sub>", `${f(SB.Ax, 0)} kN`], ["<i>A</i><sub>y</sub>", `${f(SB.Ay, 0)} kN`], ["<i>B</i><sub>y</sub>", `${f(SB.By, 0)} kN`]] },
  twoforce: { text: "取り外した支柱:各ピンに一つの力、等しく反対向きで、CD に沿う。",
    facts: () => [["<i>F</i><sub>CD</sub>", `${f(BR.F, 2)} kN(圧縮)`], ['angle', '45°']] },
  threeforce: { text: "はりにかかる三つの力。荷重、支柱の押す力、ピンの引く力は、すべて K を通る。",
    facts: () => [['K', `(${BR.K.map(v => f(v, 0)).join(', ')}) m`], ["<i>A</i><sub>x</sub>, <i>A</i><sub>y</sub>", `${f(BR.Ax, 0)}, ${f(BR.Ay, 0)} kN`], ["|<i>F</i><sub>A</sub>|", `${f(BR.A, 2)} kN`]] },
  plate: { text: "一つの荷重と三本の柱の反力を受けるスラブ。すべて鉛直。",
    facts: () => [["<i>A</i><sub>z</sub>", `${f(PT.A, 0)} kN`], ["<i>B</i><sub>z</sub>", `${f(PT.B, 0)} kN`], ["<i>C</i><sub>z</sub>", `${f(PT.C, 0)} kN`]] },
  determinacy: { text: "三本のはり:うまく配置した三つの反力、五つの反力、すべて平行な三つの反力。",
    facts: () => M.DET.map(d => [d.name, `${d.r} reactions`]) },
};
