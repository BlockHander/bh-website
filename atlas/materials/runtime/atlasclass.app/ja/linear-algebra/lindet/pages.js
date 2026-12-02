// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const dt = A => String.raw`\begin{vmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{vmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const A = M.A3;

export const PAGES = [
  {
    kicker: "第3章", title: "行列式", sub: "行列は空間をどれだけ伸ばすか",
    body: `
      <p class="lede">正方行列には、空間をどれだけ伸ばすかを表す数が1つある。それが<b>行列式</b>である。単位立方体に ${tex.inline(String.raw`A = ${mt(A)}`)} を施すと、立方体は<i>A</i>の列を辺とする斜めの箱、すなわち<b>平行六面体</b>になる。その体積は ${tex.inline(String.raw`|\det A| = ${M.D3}`)} である。</p>
      <p>立方体だけでなく、どの領域も体積が同じ倍率で変わる。体積2の球は、ゆがんだ体積 ${2 * M.D3} の球になる。平面では、2 × 2の行列式が面積を何倍にするかを表す。</p>
      <p>符号は、行列が空間の向きを保つ（正）か、鏡像にする（負）かを表す。そして行列式が0とは、行列が空間を平らにつぶすということで、これはまさに元に戻せないときである。この1つの判定 ${tex.inline(String.raw`\det A \ne 0`)} が、可逆行列の定理の条件の一覧に加わる。</p>`,
    cam: cam('open', 11, { az: -30, el: 18, dy: 0.2 }), lit: 'oBox', look: {}, scene: 'open',
    fig: "単位立方体が体積5の箱になる",
  },
  {
    kicker: '3.1', title: "面積としての2 × 2の行列式", sub: "長方形から切り取った ad − bc",
    body: `
      <p class="lede">${tex.inline(String.raw`A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}`)}、${tex.inline(String.raw`\det A = ad - bc`)} のとき、${tex.inline(String.raw`|\det A|`)} は列 ${tex.inline(String.raw`\langle a, c\rangle`)} と ${tex.inline(String.raw`\langle b, d\rangle`)} を2辺とする平行四辺形の面積である。</p>
      <p>図では ${tex.inline(String.raw`A = ${mt(M.AR)}`)} の場合にこれを確かめる。平行四辺形を囲む長方形は ${tex.inline(`(a + b)(c + d) = ${M.BOX[0]} \\times ${M.BOX[1]} = ${M.BOX[0] * M.BOX[1]}`)} である。平行四辺形の外側には、面積 ${tex.inline(String.raw`\tfrac12 ac`)} の三角形が2つ、面積 ${tex.inline(String.raw`\tfrac12 bd`)} の三角形が2つ、面積 <i>bc</i> の小さな長方形が2つある。</p>
      <div class="eq">${tex(String.raw`(a + b)(c + d) - ac - bd - 2bc = ad - bc`)}</div>
      <p>この数値では ${tex.inline(`${M.BOX[0] * M.BOX[1]} - ${M.PIECE_SUM} = ${M.ARD} = 3(2) - 1(1)`)} である。左辺を展開すれば、この位置にある任意の平行四辺形について公式が証明できる。</p>
      <p>表記：行列式は縦線を使って ${tex.inline(String.raw`${dt(M.AR)} = ${M.ARD}`)} とも書く。行列による変換 ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} はすべての面積を ${tex.inline(String.raw`|\det A|`)} 倍する。単位正方形はこの平行四辺形に移り、どんな図形も小さな正方形で敷き詰められるからである。</p>`,
    cam: cam('area', 11.5, { az: 4, dy: 0.2 }), lit: 'aPar', look: {}, scene: 'area',
    fig: "ad − bc：長方形から角を除いたもの",
  },
  {
    kicker: '3.2', title: "余因子展開", sub: "任意の大きさの行列式",
    body: `
      <p class="lede"><i>n</i> × <i>n</i>の行列式は、(<i>n</i> − 1) × (<i>n</i> − 1)の行列式から組み立てられる。<i>A</i>の第<i>i</i>行と第<i>j</i>列を取り除いて<b>小行列式</b> ${tex.inline('A_{ij}')} を得る。<b>余因子</b>は ${tex.inline(String.raw`C_{ij} = (-1)^{i+j}\det A_{ij}`)} で、符号は市松模様に並ぶ。すると、第1行に沿って</p>
      <div class="eq">${tex(String.raw`\det A = a_{11}C_{11} + a_{12}C_{12} + \cdots + a_{1n}C_{1n}`)}</div>
      <p>冒頭の行列では：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${dt(A)} &= ${A[0][0]}${dt(M.minor(A, 0, 0))} - ${A[0][1]}${dt(M.minor(A, 0, 1))} + ${A[0][2]}${dt(M.minor(A, 0, 2))} \\ &= ${A[0][0]}(${M.COF[0]}) - ${A[0][1]}(${-M.COF[1]}) + 0 = ${M.D3} \end{aligned}`)}</div>
      <p>どの行、どの列に沿って展開しても同じ数になるので、0が最も多いものを選ぶ。<b>三角</b>行列では、第1列に沿った展開を繰り返すと、対角成分の積だけが残る：${tex.inline(String.raw`\det\begin{bmatrix} 2 & 7 & 1 \\ 0 & 3 & 5 \\ 0 & 0 & 4 \end{bmatrix} = 2 \cdot 3 \cdot 4 = 24`)}。</p>
      <p>余因子展開は定義であって、計算法ではない。25 × 25の行列式には ${tex.inline("25! \\approx 1.6 \\times 10^{25}")} 個の項がある。行基本変形（次のページ）なら約 ${tex.inline(String.raw`\tfrac23 n^3`)} 回の演算で済み、<i>n</i> = 25 ではおよそ1万回である。</p>
      <p>図では、箱の第3の辺が第1の辺と平行にずれていく。箱は傾くが、体積は ${M.D3} のままである。ある列の定数倍を別の列に加えても、行列式は変わらない。</p>`,
    cam: cam('cof', 11, { az: -34, el: 16, dy: 0.2 }), lit: 'cBox', look: {}, scene: 'cof',
    fig: "箱は傾くが、体積は5のまま",
  },
  {
    kicker: '3.3', title: "行列式の性質", sub: "行基本変形がしていること",
    body: `
      <p class="lede">行基本変形のそれぞれは、行列式を決まった仕方で変える。</p>
      <ul>
        <li><b>置換</b>（ある行の定数倍を別の行に加える）：変化しない。</li>
        <li><b>入れ替え</b>（2つの行を交換する）：符号が反転する。</li>
        <li>ある行を<i>k</i>倍する<b>スカラー倍</b>：行列式が<i>k</i>倍になる。</li>
      </ul>
      <p>${tex.inline(String.raw`\det A^T = \det A`)} なので、列に対する操作でも同じことが成り立ち、図はそれを示している。${tex.inline(String.raw`${mt(M.PR)}`)} から出発して、第2列を、それ自身から第1列の ⅓ を引いたものに置き換える。平行四辺形は垂直に近づくようにずらされるが、面積は ${M.det2(M.PR)} のままである。次に第2列を2倍にすると、面積は ${g(M.det2(M.PR_SCALED))} に倍増する。</p>
      <p>これが実用的な計算法になる。置換と入れ替えだけを使って階段形<i>U</i>まで行を簡約すると ${tex.inline(String.raw`\det A = (-1)^r \cdot (\text{product of the diagonal of } U)`)} となる。ここで<i>r</i>は入れ替えの回数である。</p>
      <div class="eq">${tex(String.raw`${dt([[1, 2, 3], [2, 5, 7], [1, 3, 5]])} = ${dt([[1, 2, 3], [0, 1, 1], [0, 1, 2]])} = ${dt([[1, 2, 3], [0, 1, 1], [0, 0, 1]])} = 1`)}</div>
      <p>そして重要な事実も説明がつく。行の簡約によって、0でない行列式が0になることも、その逆も決して起こらない。したがって、<b>Aが可逆であるのは det A ≠ 0 のときに限る</b>。同じ行を2つもつ行列、零行をもつ行列、列が従属な行列では、行列式は0である。<i>n</i> × <i>n</i>行列について ${tex.inline(String.raw`\det(kA) = k^n \det A`)} にも注意する。すべての行がスカラー倍されるからである。</p>`,
    cam: cam('props', 11.5, { az: -4, dy: 0.5 }), lit: 'pPar', look: {}, scene: 'props',
    fig: "置換は面積を保ち、スカラー倍は面積を2倍にする",
  },
  {
    kicker: '3.4', title: "積の行列式", sub: "伸びの倍率は掛け合わされる",
    body: `
      <p class="lede">同じ大きさの正方行列について、</p>
      <div class="eq">${tex(String.raw`\det(AB) = (\det A)(\det B)`)}</div>
      <p>伸びとして見れば、これは意外ではない。<i>AB</i>は<i>B</i>を施してから<i>A</i>を施す。<i>B</i>はすべての面積を ${tex.inline(String.raw`|\det B|`)} 倍し、続いて<i>A</i>が ${tex.inline(String.raw`|\det A|`)} 倍する。図では、</p>
      <div class="eq">${tex(String.raw`B = ${mt(M.PB)},\ \det B = ${M.det2(M.PB)}; \quad A = ${mt(M.PA)},\ \det A = ${M.det2(M.PA)}; \quad AB = ${mt(M.PAB)},\ \det AB = ${M.det2(M.PAB)}`)}</div>
      <p>単位正方形は面積 ${M.det2(M.PB)} の平行四辺形になり、次に面積 ${M.det2(M.PAB)} のものになる。</p>
      <p>帰結：${tex.inline(String.raw`\det(A^{-1}) = 1/\det A`)}。これは ${tex.inline(String.raw`\det A \cdot \det A^{-1} = \det I = 1`)} だからである。また ${tex.inline(String.raw`\det(A^k) = (\det A)^k`)}。しかし和はこううまくはいかない。${tex.inline(String.raw`\det(A + B)`)} は一般に ${tex.inline(String.raw`\det A + \det B`)} にならない。たとえば ${tex.inline(String.raw`\det I + \det I = 2`)} だが、2 × 2行列では ${tex.inline(String.raw`\det(2I) = 4`)} である。</p>`,
    cam: cam('prod', 12, { az: 4, dy: 0.4 }), lit: 'mSq', look: {}, scene: 'prod',
    fig: "面積は2倍、次に3倍：合わせて6倍",
  },
  {
    kicker: '3.5', title: "向き：負の行列式", sub: "鏡像",
    body: `
      <p class="lede">面積が負になることはないが、行列式は負になりうる。符号は<b>向き</b>を表す。<b>e</b>₁から<b>e</b>₂へのように、第1列から第2列へ反時計回りに回ると行列式は正、時計回りだと負である。</p>
      <p>図は、単位行列から、行列 ${tex.inline(String.raw`\begin{bmatrix} 1 - 2t & 0 \\ 0 & 1 \end{bmatrix}`)} を通って、反転 ${tex.inline(String.raw`${mt(M.REF)}`)} へと滑らかに動かす。行列式は1から0（旗が縦の直線につぶれる）を通り、−1（旗が左右逆に読める形で現れる）へと下がる。一方の向きからもう一方の向きへ行列を連続的に変えていく道筋は、必ず行列式0を通る。伸ばしたり回したりするだけで、左手を右手にする方法はない。</p>
      <p>2つの列を入れ替えると辺の順序が入れ替わるので、符号が反転する。3次元では、符号は列が ${tex.inline(String.raw`\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3`)} のような右手系か、左手系かを表す。物理の<b>外積</b>はここから来ている。${tex.inline(String.raw`\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w}) = \det[\,\mathbf{u}\ \mathbf{v}\ \mathbf{w}\,]`)} は符号つきの体積である。</p>`,
    cam: cam('orient', 10.5, { az: 0, dy: 0.7 }), lit: 'rFlag', look: {}, scene: 'orient',
    fig: "行列式0を通って鏡像へ",
  },
  {
    kicker: '3.6', title: "クラメルの公式", sub: "行列式の比としての解",
    body: `
      <p class="lede">可逆な<i>n</i> × <i>n</i>行列<i>A</i>について、${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} の解の成分は</p>
      <div class="eq">${tex(String.raw`x_i = \frac{\det A_i(\mathbf{b})}{\det A}`)}</div>
      <p>ここで ${tex.inline(String.raw`A_i(\mathbf{b})`)} は<i>A</i>の第<i>i</i>列を<b>b</b>で置き換えたものである。${tex.inline(String.raw`A = ${mt(M.CA)}`)}、${tex.inline(String.raw`\mathbf{b} = ${cv(M.CB)}`)} のとき：</p>
      <div class="eq">${tex(String.raw`x_1 = \frac{${dt(M.CA1)}}{${dt(M.CA)}} = \frac{${M.CD1}}{${M.CD}} = ${M.CD1 / M.CD}, \qquad x_2 = \frac{${dt(M.CA2)}}{${M.CD}} = \frac{${M.CD2}}{${M.CD}} = ${M.CD2 / M.CD}`)}</div>
      <p>図は ${tex.inline('x_1')} の場合に、なぜそうなるかを示す。${tex.inline(String.raw`\mathbf{a}_1, \mathbf{a}_2`)} を2辺とする青い平行四辺形の面積は det <i>A</i> である。第1の辺を ${tex.inline(String.raw`x_1\mathbf{a}_1`)} に伸ばすと、面積は ${tex.inline('x_1')} 倍になる。次にその辺を ${tex.inline(String.raw`\mathbf{a}_2`)} に沿って ${tex.inline(String.raw`\mathbf{b} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2`)} に届くまで滑らせる。これはずらし（せん断）なので面積は変わらない。したがって、<b>b</b>と ${tex.inline(String.raw`\mathbf{a}_2`)} を2辺とする面積 ${tex.inline(String.raw`\det A_1(\mathbf{b})`)} の平行四辺形は、青い平行四辺形の ${tex.inline('x_1')} 倍である。</p>
      <p>クラメルの公式は、2 × 2や3 × 3の連立方程式や証明に適している。成分が変わると解がどう変わるかがわかるからである。大きな連立方程式では遅すぎるので、計算機は行を簡約する。<i>I</i>の列に適用すると<b>余因子行列の公式</b> ${tex.inline(String.raw`A^{-1} = \tfrac{1}{\det A}\operatorname{adj} A`)} が得られ、2 × 2ではおなじみの「入れ替えて符号を変える」になる。</p>`,
    cam: cam('cramer', 12.5, { az: 4, dy: 0.9 }), lit: 'kB', look: {}, scene: 'cramer',
    fig: "面積の比としてのx₁",
  },
];

const mstr = X => `[[${X.map(r => r.map(x => g(x, 2)).join(', ')).join('], [')}]]`;
const vol = X => g(M.det3(X), 2);
export const PLATES = {
  oBox: { text: "Aで運ばれた単位立方体：Aの3つの列を辺とする箱。体積は1から |det A| = 5 まで大きくなる。", facts: s => { const X = M.openAt(P('open', s)); return [["今の容積", vol(X)], ["det A", `${M.D3}`]]; } },
  oBoxCols: { text: "e₁、e₂、e₃の像：Aの列 ⟨2, 0, 1⟩、⟨1, 2, 0⟩、⟨0, 1, 1⟩ を最大の強さで表示。", facts: () => [0, 1, 2].map(j => [`column ${j + 1}`, `⟨${M.col(A, j).join(', ')}⟩`]) },
  aPar: { text: "⟨3, 1⟩ と ⟨1, 2⟩ を2辺とする平行四辺形。面積は 3·2 − 1·1 = 5。", facts: () => [['ad', '6'], ['bc', '1'], ['area', `${M.ARD}`]] },
  aCols: { text: "Aの2つの列：⟨a, c⟩ と ⟨b, d⟩。", facts: () => [["⟨a, c⟩", '⟨3, 1⟩'], ["⟨b, d⟩", '⟨1, 2⟩']] },
  aBox: { text: "平行四辺形を収める長方形。縦横は (a + b) と (c + d)。", facts: () => [['size', `${M.BOX[0]} × ${M.BOX[1]}`], ['area', `${M.BOX[0] * M.BOX[1]}`]] },
  aCut: { text: "平行四辺形の外側にあるもの：4つの三角形と2つの正方形、合わせて7平方単位。", facts: () => M.PIECES.map((p, k) => [`${p.kind === 'tri' ? 'triangle' : 'square'} ${k + 1}`, g(p.area)]) },
  cBox: { text: "Aの列を辺とする箱。第3列を a₃ + s·a₁ で置き換えたもの。1つの辺に沿って傾けても底面と高さは変わらないので、体積も変わらない。", facts: s => [['volume', vol(M.cofAt(P('cof', s)))]] },
  cBoxCols: { text: "列。第3列が第1列と平行にずれていく。", facts: s => { const X = M.cofAt(P('cof', s)); return [["第3列", `⟨${M.col(X, 2).map(v => g(v, 2)).join(', ')}⟩`]]; } },
  pGhost: { text: "列の操作をする前の [[3, 1], [1, 2]] の平行四辺形。", facts: () => [['area', '5']] },
  pPar: { text: "その時点の行列の平行四辺形。", facts: s => { const X = M.propsAt(P('props', s)); return [['matrix', mstr(X)], ['det', g(M.det2(X), 2)], ['step', M.propsStage(P('props', s))]]; } },
  pCols: { text: "第1列 ⟨3, 1⟩ は固定。第2列は垂直に近づくようにずらされ、次に2倍にされる。", facts: s => { const X = M.propsAt(P('props', s)); return [["第2列", `⟨${M.col(X, 1).map(v => g(v, 2)).join(', ')}⟩`]]; } },
  mUnit: { text: "単位正方形、面積1。", facts: () => [['area', '1']] },
  mSq: { text: "Bによる単位正方形、さらにAによるもの。その面積は2つの伸びの倍率の積である。", facts: s => [["現在の面積", g(M.det2(M.prodAt(P('prod', s))), 2)], ["det B", `${M.det2(M.PB)}`], ["det AB", `${M.det2(M.PAB)}`]] },
  rGhost: { text: "変形前の旗：左から右へ読み、旗竿は左側。", facts: () => [['det', '1']] },
  rFlag: { text: "[[1 − 2t, 0], [0, 1]] による旗。t = ½ では直線（det 0）、t = 1 では鏡像（det −1）になる。", facts: s => [['det', g(M.det2(M.orientAt(P('orient', s))), 2)]] },
  rCols: { text: "第1列は ⟨1, 0⟩ から ⟨0, 0⟩ を通って ⟨−1, 0⟩ へ動く。第1列から第2列への回転は、反時計回りから時計回りに変わる。", facts: s => [["第1列", `⟨${g(M.orientAt(P('orient', s))[0][0], 2)}, 0⟩`]] },
  kA: { text: "Aの列を2辺とする平行四辺形。面積は det A = 5。", facts: () => [['a₁', '⟨2, 1⟩'], ['a₂', '⟨1, 3⟩'], ['area', `${M.CD}`]] },
  kB: { text: "第1の辺を x₁a₁ = 2a₁ に伸ばし、a₂ に沿って b まで滑らせたもの。伸ばすと面積は2倍になり、滑らせても面積は変わらない。", facts: s => { const v = M.cramerSide(P('cramer', s)); return [["第1の辺", `⟨${v.map(x => g(x, 2)).join(', ')}⟩`], ['area', g(M.det2([[v[0], M.CA[0][1]], [v[1], M.CA[1][1]]]), 2)]]; } },
  kb: { text: "b = 2a₁ + a₂：連立方程式の右辺。", facts: () => [['x₁', `${M.CX[0]}`], ['x₂', `${M.CX[1]}`]] },
  kCols: { text: "a₂、2つの平行四辺形が共有する辺。", facts: () => [['a₂', '⟨1, 3⟩']] },
};
