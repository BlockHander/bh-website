// Chapter 3 of Statics, page by page: force system resultants (the moment of a force in scalar and vector form,
// Varignon's theorem, the moment about an axis, couples, equivalent systems and distributed loads). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const VR = M.VAR, CR = M.CR, AX = M.AX, EQ = M.EQ, DL = M.DL;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 12 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const vec = v => `(${v.map(c => f(c, 0)).join(', ')})`;

export const PAGES = [
  {
    kicker: "第3章", title: "モーメント", sub: "力が物体を回そうとする効果",
    body: `
      <p class="lede">力は物体を前に押し進めることもあれば、回すこともあります。点 O のまわりに物体を回そうとする傾向が、O のまわりの力の<b>モーメント</b>です。</p>
      <div class="eq">${tex(String.raw`M_O = F\,d`)}</div>
      <p><i>d</i> は<b>腕の長さ</b>で、O から力の<i>作用線</i>までの垂直距離です。力が加えられている点までの距離ではありません。モーメントの単位は N·m で、静力学では反時計回りを正とします。</p>
      <p>ボルトから ${M.WR.r} m のレンチを ${M.WR.F} N で引くと、取っ手に直角のとき ${f(M.WR.M90, 0)} N·m になります。取っ手から 30° の向きにすると、作用線がボルトの近くを通り、<i>d</i> = ${M.WR.r} sin 30° = ${f(M.WR.r * 0.5, 3)} m、<i>M</i> = ${f(M.WR.F * M.WR.r * 0.5, 0)} N·m になります。</p>
      <p>作用線が O を通る力は、どんなに大きくても、O のまわりのモーメントがまったくありません。</p>`,
    cam: cam('wrench', 1.7, { dx: 0.2, dist: 14 }), lit: 'wrench', scene: 'wrench', look: {},
    fig: "レンチにかかる力と腕の長さ",
  },
  {
    kicker: '3.1', title: "バリニョンの定理", sub: "成分ごとのモーメント",
    body: `
      <p class="lede">ある点のまわりの力のモーメントは、その力の各成分のその点のまわりのモーメントの和に等しくなります。<i>d</i> を求めるのは難しいことが多いのに対し、成分を求めるのはほとんど難しくありません。</p>
      <p>${VR.F} N の力が、ピン O の右 ${VR.x} m、上 ${VR.y} m にある点 A でブラケットに働いています。向きは 3-4-5 の勾配に沿い、<i>F</i><sub>x</sub> = ${f(VR.Fx, 0)} N、<i>F</i><sub>y</sub> = ${f(VR.Fy, 0)} N です。</p>
      <div class="eq">${tex(String.raw`M_O = xF_y - yF_x`)}</div>
      ${tbl(['component', 'arm', 'moment'], [["<i>F</i><sub>y</sub> = 300 N 上向き", `${VR.x} m`, `+${f(VR.MFy, 0)} N·m`], ["<i>F</i><sub>x</sub> = 400 N 右向き", `${VR.y} m`, `${f(VR.MFx, 0)} N·m`], ["<b>合計</b>", '', `<b>+${f(VR.M, 0)} N·m</b>`]])}
      <p>上向きの成分はブラケットを反時計回りに、右向きの成分は時計回りに回します。合計は反時計回りに ${f(VR.M, 0)} N·m なので、力そのものの腕の長さは ${f(VR.M, 0)}/${VR.F} = ${f(VR.d, 1)} m でなければなりません。</p>`,
    cam: cam('varignon', 1.4, { dx: -0.2, dist: 14 }), lit: 'varignon', scene: 'varignon', look: {},
    fig: "ブラケットにかかる力とその二つの成分",
  },
  {
    kicker: '3.2', title: "外積", sub: "3次元での M = r × F",
    body: `
      <p class="lede">3次元では、モーメントはベクトルです。<b>M</b><sub>O</sub> = <b>r</b> × <b>F</b> で、<b>r</b> は O から力の作用線上のどの点へのベクトルでもかまいません。向きは、力が物体を回そうとする軸に沿い、右手の法則で決まります。</p>
      <div class="eq">${tex(String.raw`\mathbf M_O = \begin{vmatrix}\mathbf i & \mathbf j & \mathbf k\\ r_x & r_y & r_z\\ F_x & F_y & F_z\end{vmatrix}`)}</div>
      <p>力 <b>F</b> = ${vec(CR.F)} N が、曲がった管の端に働いています。壁の O から端までは <b>r</b> = (${CR.r.join(', ')}) m です。</p>
      ${tbl(['', 'expansion', 'N·m'], [["<i>M</i><sub>x</sub>", "<i>r</i><sub>y</sub><i>F</i><sub>z</sub> − <i>r</i><sub>z</sub><i>F</i><sub>y</sub>", f(CR.M[0], 0)], ["<i>M</i><sub>y</sub>", "<i>r</i><sub>z</sub><i>F</i><sub>x</sub> − <i>r</i><sub>x</sub><i>F</i><sub>z</sub>", f(CR.M[1], 0)], ["<i>M</i><sub>z</sub>", "<i>r</i><sub>x</sub><i>F</i><sub>y</sub> − <i>r</i><sub>y</sub><i>F</i><sub>x</sub>", f(CR.M[2], 0)]])}
      <p>よって <b>M</b><sub>O</sub> = {${CR.M.map(c => f(c, 0)).join(', ')}} N·m で、大きさは ${f(CR.Mm)} N·m です。壁はこのモーメントに耐えなければなりません。管は <i>x</i> まわりにねじられ、<i>y</i> と <i>z</i> まわりに曲げられます。順序は大切です。<b>F</b> × <b>r</b> は逆向きのベクトルになります。</p>`,
    cam: cam('cross', 1.5, { az: -34, el: 16, dist: 14 }), lit: 'cross', scene: 'cross', look: {},
    fig: "曲がった管にかかる力とそのモーメント r × F",
  },
  {
    kicker: '3.3', title: "軸まわりのモーメント", sub: "M_a = u · (r × F)",
    body: `
      <p class="lede">ドアは、蝶番の線のまわりにしか回れません。大切なのは、ある点のまわりのモーメント全体ではなく、そのうち軸に沿った部分です。</p>
      <div class="eq">${tex(String.raw`M_a = \mathbf u_a\cdot(\mathbf r\times\mathbf F)`)}</div>
      <p>下の蝶番から <b>r</b> = (${AX.r.join(', ')}) m の取っ手に、押す力 <b>F</b> = ${vec(AX.F)} N が働いています。蝶番の線は <i>z</i> 軸で、<b>u</b> = <b>k</b> です。蝶番の点のまわりのモーメント全体は <b>r</b> × <b>F</b> = ${vec(AX.MO)} N·m ですが、ドアを回すのは <i>z</i> 成分だけです。</p>
      <div class="eq">${tex(String.raw`M_z = r_xF_y - r_yF_x = 0.9(-200) - 0(100) = -180\ \text{N}\cdot\text{m}`)}</div>
      <p>これは、押す力のうちドアに直角な <i>F</i><sub>y</sub> の成分に、蝶番から取っ手までの 0.9 m をかけたものです。<i>F</i><sub>x</sub> は蝶番の線に向かってまっすぐ向かい、<i>F</i><sub>z</sub> はそれと平行に走ります。どちらもドアを回せません。<b>r</b> × <b>F</b> の残りの二つの成分は、蝶番に荷重をかけるだけです。</p>`,
    cam: cam('axis', 1.8, { az: -40, el: 14, dist: 13 }), lit: 'axis', scene: 'axis', look: {},
    fig: "ドアを押す力と蝶番まわりのモーメント",
  },
  {
    kicker: '3.4', title: "偶力", sub: "純粋な回転の効果",
    body: `
      <p class="lede"><b>偶力</b>は、大きさが等しく、向きが反対で、作用線が平行な二つの力が、距離 <i>d</i> だけ離れているものです。力の和はゼロなので、偶力は物体を前に押し進められず、回すことしかできません。</p>
      <div class="eq">${tex(String.raw`M = F\,d`)}</div>
      <p>直径 ${M.CPL.D} m のハンドルを、二つの手が ${M.CPL.F} N ずつ、反対向きに押します。<i>M</i> = ${M.CPL.F} × ${M.CPL.D} = ${f(M.CPL.M)} N·m です。</p>
      <p>どの点のまわりでモーメントをとっても答えは同じです。偶力のモーメントは、どこで測るかによりません。偶力のモーメントは<b>自由ベクトル</b>です。図では、手がリムをぐるっと一周しても、モーメントは変わりません。</p>
      <p>だから、偶力は物体のどこへ動かしても効果が変わりません。次のページでこの性質を使います。</p>`,
    cam: cam('couple', 1.6), lit: 'couple', scene: 'couple', look: {},
    fig: "ハンドルを持つ二つの手:偶力",
  },
  {
    kicker: '3.5', title: "等価な力系", sub: "たくさんの力を一つの合力に",
    body: `
      <p class="lede">物体にかかる力の組はどれも、物体が受ける効果を変えずに、点 O の一つの力 <b>F</b><sub>R</sub> と一つの偶力 <b>M</b><sub>O</sub> に置き換えられます。</p>
      <div class="eq">${tex(String.raw`F_R = \Sigma F, \qquad M_O = \Sigma M_O`)}</div>
      ${tbl(['load', 'at', "O のまわりのモーメント"], [...EQ.loads.map(l => [`${f(Math.abs(l.P), 0)} kN ${l.P < 0 ? 'down' : 'up'}`, `${l.x} m`, `${f(l.x * l.P)} kN·m`]), ["<b>和</b>", '', `<b>${f(EQ.MO)} kN·m</b>`]])}
      <p>よって <i>F</i><sub>R</sub> = −4 − 6 + 2 = ${f(EQ.FR, 0)} kN(下向きに ${f(-EQ.FR, 0)} kN)、<i>M</i><sub>O</sub> = ${f(EQ.MO, 0)} kN·m(時計回り)です。</p>
      <p>平行な力の場合は、偶力をなくせます。<b>F</b><sub>R</sub> を、O のまわりのそれ自身のモーメントが <i>M</i><sub>O</sub> に等しくなるまで、はりに沿ってずらします。それは O から <i>d</i> = ${f(-EQ.MO, 0)}/${f(-EQ.FR, 0)} = ${f(EQ.d, 3)} m の位置です。そこに ${f(-EQ.FR, 0)} kN の力を一つ置くと、三つの荷重とまったく同じ働きをします。</p>`,
    cam: cam('equiv', 1.3, { dist: 17 }), lit: 'equiv', scene: 'equiv', look: {},
    fig: "一つの力にまとめた三つの荷重",
  },
  {
    kicker: '3.6', title: "分布荷重", sub: "面積と図心",
    body: `
      <p class="lede">屋根の雪、ダムにかかる水、床自身の重さ。これらははりに沿って広がる荷重で、kN/m で表す強さ <i>w</i>(<i>x</i>) で表されます。</p>
      <p>その合力は全荷重、つまり荷重曲線の下の<b>面積</b>で、その面積の<b>図心</b>を通って作用します。</p>
      <div class="eq">${tex(String.raw`F_R = \int_0^L w\,dx, \qquad \bar x = \frac{\int_0^L x\,w\,dx}{\int_0^L w\,dx}`)}</div>
      <p>この荷重は、長さ ${DL.L} m のはりの上で、ゼロから <i>w</i><sub>0</sub> = ${DL.w0} kN/m まで増える三角形です。面積は ½(${DL.w0})(${DL.L}) = ${f(DL.F)} kN で、三角形の図心は、高い端の側へ三分の二のところ、${f(DL.xbar, 0)} m にあります。</p>
      <p>支点反力を求めるには、この ${f(DL.F)} kN の一つの力があれば十分です。(はりの内部で何が起こるかについては、第6章で荷重を広げたまま扱います。)</p>`,
    cam: cam('distributed', 1.4, { dist: 15 }), lit: 'distributed', scene: 'distributed', look: {},
    fig: "三角形の荷重とその合力",
  },
];

export const PLATES = {
  wrench: { text: "腕の長さは、力の作用線に直角に測る。力が取っ手のほうへ向きを変えると、腕もモーメントも小さくなる。",
    facts: s => { const w = M.wrenchAt(M.T(s, 'wrench')); return [['force', `${M.WR.F} N`], ["取っ手との角", `${f(w.th, 0)}°`], ["腕 <i>d</i>", `${f(w.d, 3)} m`], ["<i>M</i><sub>O</sub>", `${f(w.M)} N·m`]]; } },
  varignon: { text: "力とその二つの成分。各成分の腕の長さは、A のただの座標になる。",
    facts: () => [["<i>xF</i><sub>y</sub>", `${f(VR.MFy, 0)} N·m`], ["−<i>yF</i><sub>x</sub>", `${f(VR.MFx, 0)} N·m`], ["<i>M</i><sub>O</sub>", `${f(VR.M, 0)} N·m`]] },
  cross: { text: "モーメントベクトルは r と F の両方に垂直で、力が管を回そうとする軸に沿う。",
    facts: () => [["<b>r</b>", `(${CR.r.join(', ')}) m`], ["<b>F</b>", `${vec(CR.F)} N`], ["<b>M</b><sub>O</sub>", `${vec(CR.M)} N·m`], ["|<b>M</b><sub>O</sub>|", `${f(CR.Mm)} N·m`]] },
  axis: { text: "蝶番の線から離れたところで、押す力のうちドアに直角な部分だけがドアを回す。",
    facts: () => [["<b>r</b> × <b>F</b>", `${vec(AX.MO)} N·m`], ["蝶番の線のまわり", `${f(AX.Ma, 0)} N·m`]] },
  couple: { text: "大きさが等しく向きが反対で、作用線が平行な力。手がどこにあっても、モーメントは F に手の間の距離をかけたもの。",
    facts: () => [["それぞれの手", `${M.CPL.F} N`], ["<i>d</i>", `${M.CPL.D} m`], ["<i>M</i>", `${f(M.CPL.M)} N·m`]] },
  equiv: { text: "三つの荷重と一つの合力。全体の力も、O のまわりのモーメントも同じ。",
    facts: () => [["<i>F</i><sub>R</sub>", `下向きに ${f(-EQ.FR, 0)} kN`], ["<i>M</i><sub>O</sub>", `${f(EQ.MO, 0)} kN·m`], ["作用点", `${f(EQ.d, 3)} m`]] },
  distributed: { text: "はりに沿って広がる荷重。合力はその下の面積で、面積の図心を通る。",
    facts: () => [["<i>w</i><sub>0</sub>", `${DL.w0} kN/m`], ["<i>F</i><sub>R</sub> = ½<i>w</i><sub>0</sub><i>L</i>", `${f(DL.F)} kN`], ["<i>x̄</i> = ⅔<i>L</i>", `${f(DL.xbar, 0)} m`]] },
};
