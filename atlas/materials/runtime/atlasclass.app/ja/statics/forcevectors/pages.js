// Chapter 1 of Statics, page by page: force vectors (after the order of a first engineering-mechanics course:
// scalars and vectors, the parallelogram law, components, Cartesian vectors, position vectors, the dot product).
// Text on the left page; on the right, the camera, the lit scene and what is shown. Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const P = M.PAR, C = M.CMP, CA = M.CART, PL = M.POLE, D = M.DOT;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 13 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第1章", title: "力のベクトル", sub: "力とは何か、力はどう足し合わせるか",
    body: `
      <p class="lede"><b>静力学</b>は、加速しない物体を調べる分野です。橋、クレーン、棚、骨がその例です。静力学の問題はすべて、一つの要求に行き着きます。物体にはたらく力がつり合わなければならない、ということです。</p>
      <p>そこでまず、力とは何かを確認します。力は<b>ベクトル</b>です。<b>大きさ</b>(どれだけ強いか、単位はニュートン)、<b>向き</b>(角度、または力が働く直線)、<b>作用点</b>(物体のどこに働くか)をもちます。</p>
      <p>質量や長さのようなスカラーは、大きさしかもちません。二つのスカラーは数のように足せますが、二つの力はそうはいきません。300 N の引く力と 400 N の引く力を合わせると、二つの力のなす角しだいで、100 N から 700 N までのどんな値にもなります。</p>
      <p>図では、${M.EYE.F} N の一つの力がアイボルトを引き、その向きが <i>x</i> 軸から反時計回りに測って ${M.EYE.a0}° から ${M.EYE.a1}° まで振れます。大きさは変わりませんが、ボルトへの効果は変わります。</p>`,
    cam: cam('eyebolt', 1.3), lit: 'eyebolt', scene: 'eyebolt', look: {},
    fig: "アイボルトにかかる一つの力",
  },
  {
    kicker: '1.1', title: "平行四辺形の法則", sub: "二つの力を足す",
    body: `
      <p class="lede">一点に働く二つの力は、その二つが作る平行四辺形の対角線として足し合わされます。この対角線が<b>合力</b> <b>F</b><sub>R</sub> です。</p>
      <p>平行四辺形の半分は三角形です。<b>F</b><sub>2</sub> を、その尾が <b>F</b><sub>1</sub> の頭にくるようにずらします(頭から尾へつなぐ)。すると <b>F</b><sub>R</sub> は最初の尾から最後の頭へ向かいます。あとは三角形の二つの法則から答えが出ます。</p>
      <div class="eq">${tex(String.raw`F_R^2 = F_1^2 + F_2^2 - 2F_1F_2\cos\phi`)}</div>
      <div class="eq">${tex(String.raw`\frac{F_2}{\sin\alpha} = \frac{F_R}{\sin\phi}`)}</div>
      <p>ここで φ は三角形の二辺のあいだの角で、ここでは 180° − ${P.between}° = ${P.inner}° です。</p>
      ${tbl(['', 'magnitude', 'direction'], [["<b>F</b><sub>1</sub>", `${P.F1} N`, `${P.a1}°`], ["<b>F</b><sub>2</sub>", `${P.F2} N`, `${P.a2}°`], ["<b>F</b><sub>R</sub>", `${f(P.R)} N`, `${f(P.aR)}°`]])}
      <p>正弦定理から、<b>F</b><sub>R</sub> は <b>F</b><sub>1</sub> から ${f(P.alpha)}° だけ先を向くので、${P.a1}° + ${f(P.alpha)}° = ${f(P.aR)}° です。${f(P.R)} N は ${P.F1} + ${P.F2} = ${P.F1 + P.F2} N より小さいことに注意してください。角度をなす力は、一部が互いに打ち消し合います。</p>`,
    cam: cam('parallelogram', 1.5, { dx: -0.4 }), lit: 'parallelogram', scene: 'parallelogram', look: {},
    fig: "平行四辺形の法則",
  },
  {
    kicker: '1.2', title: "直交成分", sub: "一つの力を二つに",
    body: `
      <p class="lede">平面内の力はどれも、足すと元に戻る互いに垂直な二つの<b>成分</b>に置き換えられます。<b>F</b> = <i>F</i><sub>x</sub><b>i</b> + <i>F</i><sub>y</sub><b>j</b> です。</p>
      <p><i>x</i> 軸からの角を θ とすると、<i>F</i><sub>x</sub> = <i>F</i> cos θ、<i>F</i><sub>y</sub> = <i>F</i> sin θ です。図には角度の代わりに勾配の三角形が与えられることが多く、その場合は三角関数がいりません。各成分は、力に「その辺÷斜辺」をかけたものです。</p>
      <p>この ${C.F} N の力は、${C.rise}-${C.run}-${C.hyp} の勾配に沿っています。</p>
      <div class="eq">${tex(String.raw`F_x = 500\left(\tfrac{4}{5}\right) = 400\ \text{N}, \quad F_y = 500\left(\tfrac{3}{5}\right) = 300\ \text{N}`)}</div>
      <p>確かめ:√(${f(C.Fx, 0)}² + ${f(C.Fy, 0)}²) = ${f(Math.hypot(C.Fx, C.Fy), 0)} N、角は tan⁻¹(3/4) = ${f(C.a, 2)}° です。</p>
      <p>成分の符号は向きを表します。左向きの力の <i>F</i><sub>x</sub> は負です。符号は、忘れてしまう図の中ではなく、数の中に残しておきましょう。</p>`,
    cam: cam('components', 1.3, { dx: -0.2 }), lit: 'components', scene: 'components', look: {},
    fig: "500 N の力とその成分",
  },
  {
    kicker: '1.3', title: "たくさんの力を足す", sub: "成分を合計する",
    body: `
      <p class="lede">力が三つ以上になると、平行四辺形は面倒です。すべての力を成分に分解し、<i>x</i> 成分を足し、<i>y</i> 成分を足して、一つの合力に組み立て直します。</p>
      ${tbl(['force', "<i>F</i><sub>x</sub> (N)", "<i>F</i><sub>y</sub> (N)"], [
        ...M.SUM.map(s => [`${s.name} = ${s.F} N`, f(s.x), f(s.y)]),
        ["<b>和</b>", `<b>${f(M.SUMX)}</b>`, `<b>${f(M.SUMY)}</b>`]])}
      <p><b>F</b><sub>3</sub> は 12-5-13 の勾配に沿って右下を向くので、その成分は 260(12/13) = 240 N と −260(5/13) = −100 N です。</p>
      <div class="eq">${tex(String.raw`F_R = \sqrt{(\Sigma F_x)^2 + (\Sigma F_y)^2}, \quad \theta = \tan^{-1}\frac{\Sigma F_y}{\Sigma F_x}`)}</div>
      <p>よって <i>F</i><sub>R</sub> = ${f(M.SUMR)} N で、<i>x</i> 軸から上へ ${f(M.SUMA)}° です。図では、力を頭から尾へつなぐと、赤い合力が多角形を閉じます。同じ答えを作図で表したものです。</p>`,
    cam: cam('sum', 1.4, { dx: -0.2 }), lit: 'sum', scene: 'sum', look: {},
    fig: "頭から尾へつないだ三つの力",
  },
  {
    kicker: '1.4', title: "3次元のデカルトベクトル", sub: "三つの成分と三つの角",
    body: `
      <p class="lede">空間では、力は三つの成分をもちます。<b>F</b> = <i>F</i><sub>x</sub><b>i</b> + <i>F</i><sub>y</sub><b>j</b> + <i>F</i><sub>z</sub><b>k</b> で、これは対角線がその力になる箱の辺です。</p>
      <p>向きは、+<i>x</i>、+<i>y</i>、+<i>z</i> 軸とのなす<b>方向角</b> α、β、γ で表します。これらの余弦は単位ベクトル <b>u</b> = <b>F</b>/<i>F</i> の成分なので、互いに関係しています。</p>
      <div class="eq">${tex(String.raw`\cos^2\alpha + \cos^2\beta + \cos^2\gamma = 1`)}</div>
      <p>この ${CA.F} N の力は α = ${CA.alpha}°、β = ${CA.beta}° です。すると cos²γ = 1 − 0.25 − 0.5 = 0.25 なので cos γ = ±0.5 です。力は上向きなので γ = ${f(CA.gamma, 0)}° です。</p>
      ${tbl(['component', 'value'], [["<i>F</i><sub>x</sub> = <i>F</i> cos α", `${f(CA.Fx)} N`], ["<i>F</i><sub>y</sub> = <i>F</i> cos β", `${f(CA.Fy)} N`], ["<i>F</i><sub>z</sub> = <i>F</i> cos γ", `${f(CA.Fz)} N`]])}
      <p>静力学では、ここでのように <i>z</i> を上向きにとります。3次元の力の足し算は、1.3 とまったく同じで、列が一つ増えるだけです。</p>`,
    cam: cam('cartesian', 1.0, { az: -32, el: 18, dist: 11 }), lit: 'cartesian', scene: 'cartesian', look: {},
    fig: "900 N の力とその成分の箱",
  },
  {
    kicker: '1.5', title: "直線に沿った力", sub: "位置ベクトルと F = F u",
    body: `
      <p class="lede">ケーブルや支柱は、自分の長さの方向に引きます。図に角度ではなく二つの点が与えられたときは、力を「大きさ × その直線に沿った単位ベクトル」で書きます。</p>
      <p>支線ケーブルが、高さ ${PL.A[2]} m の柱の頂点 A (${PL.A.join(', ')}) m から固定点 B (${PL.B.join(', ')}) m まで張られ、${f(PL.F / 1000)} kN で引いています。A から B への<b>位置ベクトル</b>は、先端から始点を引いたものです。</p>
      <div class="eq">${tex(String.raw`\mathbf r_{AB} = \{4\,\mathbf i + 4\,\mathbf j - 7\,\mathbf k\}\ \text{m}`)}</div>
      <div class="eq">${tex(String.raw`r_{AB} = \sqrt{4^2+4^2+7^2} = 9\ \text{m}`)}</div>
      <p>長さで割って単位ベクトルにし、力をかけます。</p>
      <div class="eq">${tex(String.raw`\mathbf F = 1800\left(\tfrac{4}{9}\mathbf i + \tfrac{4}{9}\mathbf j - \tfrac{7}{9}\mathbf k\right)\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\mathbf F = \{800\,\mathbf i + 800\,\mathbf j - 1400\,\mathbf k\}\ \text{N}`)}</div>
      <p>ケーブルは柱の頂点を固定点のほうへ、つまり外向き、横向き、下向きに引きます。下向きの ${f(-PL.Fv[2], 0)} N の成分があるので、支線つきの柱には頑丈な基礎が必要です。</p>`,
    cam: cam('cable', 1.4, { az: -30, el: 12, dist: 12 }), lit: 'cable', scene: 'cable', look: {},
    fig: "柱から固定点へ張った支線ケーブル",
  },
  {
    kicker: '1.6', title: "内積", sub: "力のどれだけが直線に沿って働くか",
    body: `
      <p class="lede">二つのベクトルの<b>内積</b> <b>A</b> · <b>B</b> = <i>A</i><sub>x</sub><i>B</i><sub>x</sub> + <i>A</i><sub>y</sub><i>B</i><sub>y</sub> + <i>A</i><sub>z</sub><i>B</i><sub>z</sub> = <i>AB</i> cos θ は、静力学に必要な二つのことを与えます。二本の直線のなす角と、力のうち直線に沿った部分です。</p>
      <p>力 <b>F</b> = {${D.F.map(c => f(c, 0)).join(', ')}} N が、(${D.u.join(', ')}) の方向に走る管に働いており、その単位ベクトルは <b>u</b> = (2/7, 3/7, 6/7) です。管に沿った部分は次のとおりです。</p>
      <div class="eq">${tex(String.raw`F_\parallel = \mathbf F\cdot\mathbf u = \tfrac{300(2) - 200(3) + 600(6)}{7}`)}</div>
      <div class="eq">${tex(String.raw`F_\parallel = \tfrac{3600}{7} = 514.3\ \text{N}`)}</div>
      <p>力の大きさは √(300² + 200² + 600²) = ${f(D.Fm, 0)} N なので、力と管のなす角は cos⁻¹(${f(D.par)}/${f(D.Fm, 0)}) = ${f(D.theta)}° で、直角方向の部分は √(${f(D.Fm, 0)}² − ${f(D.par)}²) = ${f(D.perp)} N です。</p>
      <p>管に沿った部分は管を長さの方向に引き、直角方向の部分は管を曲げます。第3章では、軸まわりのモーメントを求めるのに、同じ積を使います。</p>`,
    cam: cam('dot', 2.0, { dx: -0.2, az: -26, el: 14, dist: 11 }), lit: 'dot', scene: 'dot', look: {},
    fig: "管に射影した力",
  },
];

export const PLATES = {
  eyebolt: { text: `一つの力について知るべきことは三つ。${M.EYE.F} N という大きさ、<i>x</i> 軸からの角、そして力が働くアイボルトです。ここで変わるのは角だけです。`,
    facts: s => { const a = M.eyeAt(M.T(s, 'eyebolt')), [x, y] = M.polar(M.EYE.F, a); return [['magnitude', `${M.EYE.F} N`], ['direction', `${f(a)}°`], ["<i>F</i><sub>x</sub>", `${f(x)} N`], ["<i>F</i><sub>y</sub>", `${f(y)} N`]]; } },
  parallelogram: { text: "一点にかかる二つの力とその合力。合力は、二つの力が作る平行四辺形の対角線、または頭から尾へつないだ三角形の第三の辺。",
    facts: () => [["<i>F</i><sub>1</sub>", `${P.F1} N、${P.a1}°`], ["<i>F</i><sub>2</sub>", `${P.F2} N、${P.a2}°`], ["<i>F</i><sub>R</sub>", `${f(P.R)} N、${f(P.aR)}°`]] },
  components: { text: "力と、足すと元に戻る互いに垂直な二つの成分。3-4-5 の勾配では、成分は力の 4/5 と 3/5 になる。",
    facts: () => [["<i>F</i>", `${C.F} N`], ["<i>F</i><sub>x</sub> = <i>F</i>(4/5)", `${f(C.Fx, 0)} N`], ["<i>F</i><sub>y</sub> = <i>F</i>(3/5)", `${f(C.Fy, 0)} N`], ['angle', `${f(C.a, 2)}°`]] },
  sum: { text: "ガセットプレートにかかる三つの力を頭から尾へつないだもの。合力が多角形を閉じ、その成分は各力の成分の和になる。",
    facts: () => [["Σ<i>F</i><sub>x</sub>", `${f(M.SUMX)} N`], ["Σ<i>F</i><sub>y</sub>", `${f(M.SUMY)} N`], ["<i>F</i><sub>R</sub>", `${f(M.SUMR)} N`], ['direction', `${f(M.SUMA)}°`]] },
  cartesian: { text: "空間の力は、その三つの成分が作る箱の対角線。方向角の余弦は、単位ベクトルの成分になる。",
    facts: () => [["α, β, γ", `${CA.alpha}°, ${CA.beta}°, ${f(CA.gamma, 0)}°`], ["<i>F</i><sub>x</sub>", `${f(CA.Fx)} N`], ["<i>F</i><sub>y</sub>", `${f(CA.Fy)} N`], ["<i>F</i><sub>z</sub>", `${f(CA.Fz)} N`]] },
  cable: { text: "柱にかかるケーブルの力は A から B へ向かう。その単位ベクトルは、r<sub>AB</sub> をケーブルの長さで割ったもの。",
    facts: () => [["<b>r</b><sub>AB</sub>", `(${PL.r.join(', ')}) m`], ['length', `${f(PL.L, 0)} m`], ["<b>F</b>", `(${PL.Fv.map(c => f(c, 0)).join(', ')}) N`]] },
  dot: { text: "力は、管に沿った部分(F · u)と、直角方向の部分に分かれる。二つは垂直で、足すと F に戻る。",
    facts: () => [["<i>F</i>", `${f(D.Fm, 0)} N`], ["管に沿って", `${f(D.par)} N`], ["直角方向", `${f(D.perp)} N`], ['angle', `${f(D.theta)}°`]] },
};
