// Chapter 5 of Statics, page by page: structural analysis (simple trusses, the method of joints, zero-force members,
// the method of sections, frames and machines). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.SOL_A, B = M.SOL_B, PL = M.PLI;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -6, el: o.el ?? 8, dist: o.dist ?? 24 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const nm = k => k.replace(/(\d)/g, '<sub>$1</sub>');
const st = v => Math.abs(v) < 1e-9 ? '0' : v > 0 ? `${f(v, 2)} kN(引張)` : `${f(-v, 2)} kN(圧縮)`;

export const PAGES = [
  {
    kicker: "第5章", title: "トラス", sub: "橋を支える三角形",
    body: `
      <p class="lede"><b>トラス</b>は、まっすぐな部材を両端でつないだ骨組みです。三角形でできているので、部材がのびたり縮んだりしないかぎり形が変わらず、軽くて非常に剛です。</p>
      <p>静力学では、二つの仮定を置いて解析します。節点は摩擦のないピンで、荷重は節点にだけ働きます。すると、すべての部材は二力部材(4.3)になり、引っ張られる<b>引張</b>(赤)か、押される<b>圧縮</b>(青)のどちらかです。</p>
      <p>このプラット形トラスは、スパン ${M.SPAN} m を 4 つの格間 ${M.PANEL} m に分け、高さが ${M.DEPTH} m で、床版の内側の各節点に ${M.CASE_A.L1} kN を受けます。対称性から、各支点は ${f(A.R0, 0)} kN を受け持ちます。</p>
      <p>部材は <i>m</i> = ${M.MEMBERS.length} 本、節点は <i>j</i> = ${Object.keys(M.JOINTS).length} 個です。各節点から二つの式が得られ、<i>m</i> + 3 = 2<i>j</i>(${M.MEMBERS.length} + 3 = 16)なので、部材力も三つの反力も静力学だけで求められます。このトラスは静定です。</p>
      <p>下弦材は引張、上弦材は圧縮で、トラスは高いはりのように働きます(第6章)。</p>`,
    cam: cam('truss', 1.4), lit: 'truss', scene: 'truss', look: {},
    fig: "床版の荷重を受けるプラット形トラス",
  },
  {
    kicker: '5.1', title: "節点法", sub: "ピンを一つずつ",
    body: `
      <p class="lede">節点を切り離します。力はピンで交わるので、節点は質点です(第2章)。式は二つなので、未知の部材は一つの節点につき最大二本です。そうなっている節点から始めます。</p>
      <p>L<sub>0</sub> では、支点が上向きに ${f(M.J0.R, 0)} kN で押し、二本の部材が集まります。45° の端柱 L<sub>0</sub>U<sub>1</sub> と下弦材 L<sub>0</sub>L<sub>1</sub> です。どちらも引張(ピンから離れる向きに引く)と仮定します。</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ 30 + F_{L_0U_1}\sin 45^\circ = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ \ F_{L_0L_1} + F_{L_0U_1}\cos 45^\circ = 0`)}</div>
      <p>よって <i>F</i><sub>L0U1</sub> = ${f(M.J0.L0U1, 2)} kN で、負なので端柱は<b>圧縮</b>、${f(-M.J0.L0U1, 2)} kN です。そして <i>F</i><sub>L0L1</sub> = ${f(M.J0.L0L1, 0)} kN、<b>引張</b>です。</p>
      <p>未知数が二つだけ残っている節点に進み、同じことを繰り返します。すべての力は次のとおりです。</p>
      ${tbl(['member', 'force'], ['L0L1', 'L1L2', 'U1U2', 'L0U1', 'U1L1', 'U1L2', 'U2L2'].map(k => [nm(k), st(M.kN(A, k))]))}`,
    cam: cam('joints', 1.4, { dx: -0.8, dist: 9 }), lit: 'joints', scene: 'joints', look: {},
    fig: "節点 L₀ とその三つの力",
  },
  {
    kicker: '5.2', title: "零部材", sub: "計算する前に見つける",
    body: `
      <p class="lede">荷重によっては、何も受け持たない部材があります。二つの規則で、見ただけで分かります。</p>
      <p><b>1.</b> 荷重のない節点に、一直線上にない二本の部材だけが集まっているとき、二本とも零部材です。</p>
      <p><b>2.</b> 荷重のない節点に三本の部材が集まり、そのうち二本が一直線上にあるとき、残りの一本は零部材です。</p>
      <p>支間中央に ${M.CASE_B.L2} kN の荷重を一つかけます。L<sub>1</sub> では、二本の弦材が一直線上にあり、荷重もないので、鉛直材 U<sub>1</sub>L<sub>1</sub> の力はゼロです(規則 2)。L<sub>3</sub> も同じで、U<sub>2</sub> では二本の上弦材が一直線上にあります。${M.ZEROS_B.map(nm).join(', ')} は、いずれも何も受け持ちません。</p>
      ${tbl(['member', 'force'], ['L0U1', 'U1U2', 'U1L2', 'L1L2', 'U1L1'].map(k => [nm(k), st(M.kN(B, k))]))}
      <p>無用なわけではありません。弦材が座屈しないように支え、荷重が動けば、すぐに力を受け持ちます。最初のページの床版の荷重では、U<sub>1</sub>L<sub>1</sub> は ${f(M.kN(A, 'U1L1'), 0)} kN を受け持ちます。</p>`,
    cam: cam('zero', 1.4), lit: 'zero', scene: 'zero', look: {},
    fig: "一つの荷重を受けたときの零部材",
  },
  {
    kicker: '5.3', title: "断面法", sub: "切って、モーメントをとる",
    body: `
      <p class="lede">トラスの奥深くにある部材一本の力を求めるのに、節点を一つずつたどる必要はありません。その部材(と、多くてもほかの二本)を通ってトラスを切り、どちらか一方を剛体として扱います。式は三つです(第4章)。</p>
      <p>二つ目の格間を通って切ります。左側の部分は、${f(A.R0, 0)} kN の反力と、L<sub>1</sub> の ${M.CASE_A.L1} kN の荷重を受けます。三つの未知の作用線のうち二つが交わる点を、モーメントの点に選びます。</p>
      <div class="eq">${tex(String.raw`\Sigma M_{L_2} = 0:\ \ -30(6) + 20(3) - F_{U_1U_2}(3) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma M_{U_1} = 0:\ \ -30(3) + F_{L_1L_2}(3) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ 30 - 20 - F_{U_1L_2}\sin 45^\circ = 0`)}</div>
      ${tbl(['member', 'force'], ['U1U2', 'L1L2', 'U1L2'].map(k => [nm(k), st(M.SEC[k])]))}
      <p>どの式からも答えが直接一つ出て、節点法と同じ値になります。斜材は格間の<b>せん断力</b> 30 − 20 = 10 kN を受け持つので、10/sin 45° = ${f(M.SEC.U1L2, 2)} kN が必要です。</p>`,
    cam: cam('sections', 1.4, { dx: 0.6 }), lit: 'sections', scene: 'sections', look: {},
    fig: "一つの格間を切ったトラス",
  },
  {
    kicker: '5.4', title: "ラーメンと機械", sub: "三つ以上の力を受ける部材",
    body: `
      <p class="lede"><b>ラーメン</b>や<b>機械</b>には、三か所以上で力を受けるか、両端のあいだに荷重がかかる部材が少なくとも一つあります。その部材は二力部材ではないので、ばらばらにして、各部品に三つの式をすべて当てはめます。</p>
      <p>ラーメンは静止して荷重を支え、機械は動いて、入力の力を別の出力の力に変えます。ペンチは機械です。</p>
      <p>各取っ手をピンから <i>a</i> = ${PL.a * 1000} mm のところで ${PL.F} N で握ります。ボルトは、反対側のピンから <i>b</i> = ${PL.b * 1000} mm のところにあります。片方の半分だけを取り出して、ピンのまわりのモーメントをとります。</p>
      <div class="eq">${tex(String.raw`\Sigma M_\text{pin} = 0:\ \ 100(0.15) - F_\text{grip}(0.03) = 0`)}</div>
      <p>よって、握る力は ${f(PL.grip, 0)} N で、機械的倍率は <i>a</i>/<i>b</i> = ${f(PL.MA, 0)} です。同じ半分で ΣF<sub>y</sub> = 0 をとると、ピンは手の力とボルトの力を合わせた ${f(PL.pin, 0)} N を受けることが分かります。</p>
      <p>ピンの位置とボルトの上で、二つの半分のあいだにはたらく力は、それぞれの側で大きさが等しく向きが反対です。二つの自由物体図に、そのように描きましょう。</p>`,
    cam: cam('pliers', 1.6, { dist: 10 }), lit: 'pliers', scene: 'pliers', look: {},
    fig: "ボルトをはさむペンチ",
  },
];

export const PLATES = {
  truss: { text: "どの部材も、長さの方向に引く力(赤、引張)か押す力(青、圧縮)を受け持つ。",
    facts: () => [["上弦材 U<sub>1</sub>U<sub>2</sub>", st(M.kN(A, 'U1U2'))], ["下弦材 L<sub>1</sub>L<sub>2</sub>", st(M.kN(A, 'L1L2'))], ["端柱 L<sub>0</sub>U<sub>1</sub>", st(M.kN(A, 'L0U1'))], ['reactions', `各 ${f(A.R0, 0)} kN`]] },
  joints: { text: "一つのピンとそれにかかる三つの力:反力と二つの部材の力。これらがつり合う。",
    facts: () => [['reaction', `${f(M.J0.R, 0)} kN`], ["L<sub>0</sub>U<sub>1</sub>", st(M.J0.L0U1)], ["L<sub>0</sub>L<sub>1</sub>", st(M.J0.L0L1)]] },
  zero: { text: "支間中央に荷重を一つかけると、三本の鉛直材は何も受け持たない。",
    facts: () => [['zero-force', M.ZEROS_B.map(nm).join(', ')], ["U<sub>1</sub>L<sub>2</sub>", st(M.kN(B, 'U1L2'))]] },
  sections: { text: "切り離した左側の部分は、反力、一つの荷重、切断した三本の部材の力でつり合う。",
    facts: () => ['U1U2', 'L1L2', 'U1L2'].map(k => [nm(k), st(M.SEC[k])]) },
  pliers: { text: "それぞれの半分は、ピンのまわりのてこになる。長い取っ手には小さな力、短い顎には大きな力。",
    facts: () => [['hand', `${PL.F} N`], ['grip', `${f(PL.grip, 0)} N`], ['pin', `${f(PL.pin, 0)} N`], ['advantage', `${f(PL.MA, 0)}×`]] },
};
