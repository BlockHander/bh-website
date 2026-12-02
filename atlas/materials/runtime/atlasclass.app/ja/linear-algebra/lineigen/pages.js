// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 2) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const fr = x => { for (const d of [1, 2, 3, 6]) { const k = Math.round(x * d); if (Math.abs(k / d - x) < 1e-9) return d === 1 ? `${k}` : String.raw`${k < 0 ? '-' : ''}\tfrac{${Math.abs(k)}}{${d}}`; } return n(x); };
const mf = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(fr).join(' & ')).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const ang = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const A = M.A;

export const PAGES = [
  {
    kicker: "第5章", title: "固有値と固有ベクトル", sub: "行列が伸ばすだけの方向",
    body: `
      <p class="lede">ベクトル<b>x</b>を単位円上で1周させ、${tex.inline(String.raw`A = ${mt(A)}`)} における ${tex.inline(String.raw`A\mathbf{x}`)} を見てみよう。像は楕円上を動き、ほとんどの場合<b>x</b>とは別の向きを指す。行列がベクトルを回転させるのである。</p>
      <p>ほとんどの場合、である。${tex.inline(String.raw`\langle 1, 1\rangle`)} に沿うときは、${tex.inline(String.raw`A\mathbf{x}`)} は<b>x</b>と同じ向きで長さが5倍になり、${tex.inline(String.raw`\langle 1, -2\rangle`)} に沿うときは2倍になる。これらの方向が行列の<b>固有ベクトル</b>（ドイツ語の<i>eigen</i>は「固有の」の意）であり、5と2が<b>固有値</b>である。</p>
      <p>これらの方向では、複雑な行列が単なる数の掛け算のように働く。そのためべき乗が簡単になり、固有値は繰り返しの過程がどこに行き着くかを決める。個体数、振動、天気、ウェブページの順位づけなどがその例である。</p>`,
    cam: cam('open', 12.5, { az: 4, dy: 0.2 }), lit: 'oX', look: {}, scene: 'open',
    fig: "Axがxと一直線になるのは、青い線の上だけ",
  },
  {
    kicker: '5.1', title: "固有ベクトルと固有値", sub: "Ax = λx",
    body: `
      <p class="lede"><i>n</i> × <i>n</i>行列<i>A</i>の<b>固有ベクトル</b>とは、あるスカラーλについて ${tex.inline(String.raw`A\mathbf{x} = \lambda\mathbf{x}`)} を満たす<b>零でない</b>ベクトル<b>x</b>のことで、このλを<i>A</i>の<b>固有値</b>という。（零ベクトルは除く。すべてのλについて ${tex.inline(String.raw`A\mathbf{0} = \lambda\mathbf{0}`)} が成り立つからである。）</p>
      <p>確かめるには、掛け算を1回するだけでよい。</p>
      <div class="eq">${tex(String.raw`${mt(A)}${cv(M.V1)} = ${cv(M.app(A, M.V1))} = ${M.L1}${cv(M.V1)}, \qquad ${mt(A)}${cv(M.V2)} = ${cv(M.app(A, M.V2))} = ${M.L2}${cv(M.V2)}`)}</div>
      <p>わかっているλに対する固有ベクトルを求めることは、${tex.inline(String.raw`(A - \lambda I)\mathbf{x} = \mathbf{0}`)} を解くことである。λ = 5 のとき ${tex.inline(String.raw`A - 5I = ${mt(M.minusL(5))}`)} で、どちらの行も ${tex.inline("x_1 = x_2")} を表している。解は ${tex.inline("A - \\lambda I")} の零空間をなす部分空間で、λに対する<b>固有空間</b>と呼ばれる。ここでは ${tex.inline(String.raw`\langle 1, 1\rangle`)} を通る直線である。</p>
      <p>図は12本のベクトルを<b>x</b>から<i>A</i><b>x</b>へ運ぶ。そのうち10本は、伸びながら向きも回転する。青い線上の4本は伸びるだけである。そして λ = 0 が固有値になるのは、${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} が零でない解をもつとき、すなわち<i>A</i>が可逆でないときに限る。</p>
      <p>異なる固有値に対する固有ベクトルは、常に一次独立である。<b>三角</b>行列では、固有値は対角成分である。</p>`,
    cam: cam('eig', 12.5, { az: 4, dy: 0.2 }), lit: 'eVecs', look: {}, scene: 'eig',
    fig: "ほとんどのベクトルは回転し、固有ベクトルは伸びるだけ",
  },
  {
    kicker: '5.2', title: "特性方程式", sub: "det(A − λI) = 0",
    body: `
      <p class="lede">λが固有値であるのは、${tex.inline(String.raw`(A - \lambda I)\mathbf{x} = \mathbf{0}`)} が零でない解をもつとき、すなわち ${tex.inline("A - \\lambda I")} が可逆でないときに限る。</p>
      <div class="eq">${tex(String.raw`\det(A - \lambda I) = 0`)}</div>
      <p>これが<b>特性方程式</b>である。この行列では、</p>
      <div class="eq">${tex(String.raw`\det\begin{bmatrix} 4 - \lambda & 1 \\ 2 & 3 - \lambda \end{bmatrix} = (4 - \lambda)(3 - \lambda) - 2 = \lambda^2 - ${M.TR}\lambda + ${M.DET} = (\lambda - ${M.L2})(\lambda - ${M.L1})`)}</div>
      <p>したがって固有値は ${M.L2} と ${M.L1} である。図ではλを0から ${M.LMAX} まで動かす。左では ${tex.inline("A - \\lambda I")} の列が張る平行四辺形の符号つき面積が ${tex.inline('p(\\lambda)')} で、右では ${tex.inline('p(\\lambda)')} がグラフになっている。λ = ${M.L2} とλ = ${M.L1} では、平行四辺形が線分につぶれ、グラフは0を横切る。</p>
      <p>2 × 2行列では ${tex.inline(String.raw`p(\lambda) = \lambda^2 - (\operatorname{tr} A)\lambda + \det A`)} となる。ここで<b>トレース</b> tr <i>A</i> は対角成分の和である。固有値の和はトレース（${M.L2} + ${M.L1} = ${M.TR}）に等しく、積は行列式（${M.L2} × ${M.L1} = ${M.DET}）に等しい。<i>n</i> × <i>n</i>行列の特性多項式は<i>n</i>次なので、固有値は高々<i>n</i>個である。重根は<b>重複度</b>の分だけ数える。</p>
      <p>ある可逆な<i>P</i>について ${tex.inline("B = P^{-1}AP")} となるとき、2つの行列は<b>相似</b>であるという。相似な行列は特性多項式が同じなので、固有値も同じである。</p>`,
    cam: cam('char', 20, { az: 3, dx: 0.35, dy: 0.2 }), lit: 'cPar', look: {}, scene: 'char',
    fig: "面積 det(A − λI) は λ = 2 と 5 で0",
  },
  {
    kicker: '5.3', title: "対角化", sub: "A = PDP⁻¹",
    body: `
      <p class="lede"><i>n</i> × <i>n</i>行列が<i>n</i>個の一次独立な固有ベクトルをもつなら、それらを<i>P</i>の列に並べ、固有値を同じ順に<i>D</i>の対角に置く。すると列ごとに ${tex.inline("AP = PD")} となるので、</p>
      <div class="eq">${tex(String.raw`A = PDP^{-1}: \quad ${mt(A)} = ${mt(M.P)}${mt(M.D)}${mf(M.PI)}`)}</div>
      <p>右から左へ読む。${tex.inline('P^{-1}')} はベクトルの固有ベクトルの基底に関する座標を求め、<i>D</i>は各座標を対応する固有値だけ伸ばし、<i>P</i>は結果を標準座標に戻す。図では、${tex.inline(String.raw`\tfrac12\mathbf{v}_1`)} と ${tex.inline(String.raw`\tfrac12\mathbf{v}_2`)} を2辺とするセルが、一方向に ${M.L1} 倍、もう一方向に ${M.L2} 倍に伸ばされ、せん断はまったく起きない。固有ベクトルの基底では、<i>A</i>は対角行列なのである。</p>
      <p>得られるのはべき乗の簡単さである。${tex.inline("A^2 = PDP^{-1}PDP^{-1} = PD^2P^{-1}")} であり、一般に</p>
      <div class="eq">${tex(String.raw`A^k = PD^kP^{-1}, \qquad D^k = \begin{bmatrix} ${M.L1}^k & 0 \\ 0 & ${M.L2}^k \end{bmatrix}`)}</div>
      <p>なので、${tex.inline('A^{10}')} は9回ではなく2回の行列の積で済む。<i>n</i>個の異なる固有値をもつ<i>n</i> × <i>n</i>行列は、常に対角化可能である。固有値が重なるものは、対角化できないことがある。${tex.inline(String.raw`\begin{bmatrix} 1 & 1 \\ 0 & 1 \end{bmatrix}`)} は λ = 1 が2重だが、一次独立な固有ベクトルは1つしかないので、対角化できない。</p>`,
    cam: cam('diag', 12, { az: 4, dy: 0.2 }), lit: 'dCell', look: {}, scene: 'diag',
    fig: "固有ベクトルの基底では、Aは伸ばすだけ：5倍と2倍",
  },
  {
    kicker: '5.4', title: "複素固有値", sub: "姿を変えた回転",
    body: `
      <p class="lede">平面の回転はどの方向も動かさずに残さないので、実の固有ベクトルをもたない。代わりに、その特性方程式は複素数の根をもつ。典型的な場合は</p>
      <div class="eq">${tex(String.raw`C = \begin{bmatrix} a & -b \\ b & a \end{bmatrix}, \qquad \lambda = a \pm bi`)}</div>
      <p>である。${tex.inline(String.raw`\det(C - \lambda I) = (a - \lambda)^2 + b^2`)} となり、${tex.inline(String.raw`a - \lambda = \pm bi`)} のとき0になるからである。${tex.inline(String.raw`r = |\lambda| = \sqrt{a^2 + b^2}`)} とおき、φを点 (<i>a</i>, <i>b</i>) の角とする。すると<i>C</i>は、φだけの回転に続いて<i>r</i>倍のスケーリングをするものである。</p>
      <p>図では ${tex.inline(String.raw`C = ${mt(M.C)}`)} を取り、${tex.inline(`\\lambda = ${M.CA} \\pm ${M.CB}i`)}、${tex.inline(String.raw`r = \sqrt{0.89} \approx ${M.CR.toFixed(3)}`)}、${tex.inline(String.raw`\varphi = \arctan(0.5/0.8) \approx ${M.CPHI.toFixed(0)}^\circ`)} とする。${tex.inline(String.raw`\mathbf{x}_0 = ${cv(M.X0)}`)} から出発すると、各ステップで ${M.CPHI.toFixed(0)}° 回転し ${M.CR.toFixed(3)} 倍に縮む。点は原点へ向かってらせんを描く。${M.STEPS} ステップ後の長さは ${tex.inline(String.raw`3(${M.CR.toFixed(3)})^{${M.STEPS}} \approx ${M.norm(M.ORBIT.at(-1)).toFixed(2)}`)} である。</p>
      <p>これが、複素固有値をもつ実の2 × 2行列の一般的な姿である。適切な基底では、回転とスケーリングの組み合わせになる。${tex.inline("|\\lambda| < 1")} ならそのべき乗は内側へ、${tex.inline("|\\lambda| > 1")} なら外側へらせんを描き、${tex.inline("|\\lambda| = 1")} なら閉じた曲線上を永遠に回り続ける。実行列の複素固有値は、必ず共役な対になって現れる。</p>`,
    cam: cam('cplx', 12, { az: 4, dy: 0.2 }), lit: 'xOrbit', look: {}, scene: 'cplx',
    fig: "32°回転し、0.943に縮む：らせん",
  },
  {
    kicker: '5.5', title: "離散力学系", sub: "繰り返しがどこに落ち着くか",
    body: `
      <p class="lede"><b>離散力学系</b>とは ${tex.inline(String.raw`\mathbf{x}_{k+1} = A\mathbf{x}_k`)} のことで、各ステップ後の状態は、直前の状態に行列を掛けたものである。固有ベクトルの基底で ${tex.inline(String.raw`\mathbf{x}_0 = c_1\mathbf{v}_1 + c_2\mathbf{v}_2`)} とすると、</p>
      <div class="eq">${tex(String.raw`\mathbf{x}_k = c_1\lambda_1^k\mathbf{v}_1 + c_2\lambda_2^k\mathbf{v}_2`)}</div>
      <p>となる。したがって、十分時間が経つと最大の固有値が勝ち、その固有ベクトルが系の落ち着く方向になる。</p>
      <p><b>マルコフ連鎖</b>は、その確率版である。晴れの日の翌日が晴れである確率が0.9、雨の日の翌日が晴れである確率が0.5だとする（仮の数値）。状態を ${tex.inline(String.raw`\mathbf{x} = \langle \text{sunny}, \text{rainy}\rangle`)} とすると、</p>
      <div class="eq">${tex(String.raw`P = ${mt(M.MK)}, \qquad \mathbf{x}_{k+1} = P\mathbf{x}_k`)}</div>
      <p><i>P</i>のような<b>確率行列</b>の各列は確率ベクトルなので、λ = 1 は常に固有値である。その固有ベクトルを、和が1になるようにスケーリングしたものが<b>定常状態</b>である。${tex.inline(String.raw`P\mathbf{q} = \mathbf{q}`)} から ${tex.inline("0.1q_1 = 0.5q_2")} が得られ、したがって ${tex.inline(String.raw`\mathbf{q} = \langle \tfrac56, \tfrac16\rangle`)} である。もう1つの固有値は ${tex.inline(`\\operatorname{tr} P - 1 = ${g(M.L_2)}`)} なので、雨の日から始めると、<b>q</b>との差は1日ごとに0.4倍に縮む：${tex.inline(String.raw`\langle 0, 1\rangle \to \langle 0.5, 0.5\rangle \to \langle 0.7, 0.3\rangle \to \langle 0.78, 0.22\rangle \to \cdots`)}。長期的には、今日がどうであれ、6日のうち5日が晴れである。</p>
      <p>Googleの最初のウェブページ順位づけ<b>PageRank</b>（ブリンとペイジ、1998年）は、マルコフ連鎖の定常状態である。想像上のサーファーが、たいてい現在のページからランダムなリンクをたどり、ときどきランダムなページに飛ぶ。ページの順位は、サーファーがそのページで過ごす時間の長期的な割合である。</p>`,
    cam: cam('markov', 13.5, { az: 4, dy: 0.2 }), lit: 'mNow', look: {}, scene: 'markov',
    fig: "雨の日から始めると、予報は ⟨5/6, 1/6⟩ に落ち着く",
  },
];

export const PLATES = {
  oCircle: { text: "単位円（灰色）とAによるその像（赤）：楕円。長軸はどちらの固有ベクトルの方向でもない。", facts: () => [['A', '[[4, 1], [2, 3]]']] },
  oEig: { text: "⟨1, 1⟩ と ⟨1, −2⟩ を通る直線。xがどちらかの上にあるとき、Axもその上にある。", facts: () => [["⟨1, 1⟩ に沿って", "Ax = 5x"], ["⟨1, −2⟩ に沿って", "Ax = 2x"]] },
  oX: { text: "単位円上のx（黒）とAx（赤）。2つの間の角が0になるのは、固有方向の上だけ。", facts: s => { const x = M.circ(P('open', s)); return [['x', ang(x)], ["Ax", ang(M.app(A, x))], ['turn', `${g(M.turn(x), 1)}°`]]; } },
  eLines: { text: "固有空間：Nul(A − 5I)（⟨1, 1⟩ を通る直線）と Nul(A − 2I)（⟨1, −2⟩ を通る直線）。", facts: () => [["λ = 5", "Span{⟨1, 1⟩}"], ["λ = 2", "Span{⟨1, −2⟩}"]] },
  eFan: { text: "30°ずつ離れた12本の単位ベクトルを、Avの途中まで運んで戻す。固有の直線から外れたものは、どれも回転する。", facts: s => [["現在の行列", JSON.stringify(M.eigAt(P('eig', s)).map(r => r.map(x => +x.toFixed(2))))]] },
  eVecs: { text: "4本の単位固有ベクトル：±⟨1, 1⟩/√2 と ±⟨1, −2⟩/√5。それぞれの直線上にとどまり、5倍と2倍に伸ばされる。", facts: () => [['λ₁', `${M.L1}`], ['λ₂', `${M.L2}`]] },
  cPar: { text: "A − λI = [[4 − λ, 1], [2, 3 − λ]] の列を2辺とする平行四辺形。その符号つき面積は (4 − λ)(3 − λ) − 2。", facts: s => { const l = M.lamAt(P('char', s)); return [['λ', g(l)], ['area', g(M.charP(l))]]; } },
  cGraph: { text: "p(λ) = λ² − 7λ + 10 = (λ − 2)(λ − 5)。その根が固有値。", facts: () => [['trace', `${M.TR}`], ['det', `${M.DET}`], ['roots', '2, 5']] },
  cLam: { text: "点 (λ, p(λ))。根は青で示す。", facts: s => { const l = M.lamAt(P('char', s)); return [['λ', g(l)], ['p(λ)', g(M.charP(l))]]; } },
  dLines: { text: "v₁ = ⟨1, 1⟩ と v₂ = ⟨1, −2⟩ を通る直線：Pの列。", facts: () => [['P', '[[1, 1], [1, −2]]']] },
  dCell: { text: "½v₁ と ½v₂ を2辺とするセル（灰色）と、その時点の行列による像（赤）。直線に沿って伸び、せん断は決して起きない。", facts: s => { const B = M.diagAt(P('diag', s)), r1 = M.app(B, M.V1)[0] / M.V1[0], r2 = M.app(B, M.V2)[0] / M.V2[0]; return [["v₁ に沿った伸び", g(r1)], ["v₂ に沿った伸び", g(r2)]]; } },
  dVecs: { text: "半分にしたv₁とv₂をAで運ぶ：Av₁ = 5v₁、Av₂ = 2v₂。", facts: () => [['D', 'diag(5, 2)']] },
  xOrbit: { text: "C = [[0.8, −0.5], [0.5, 0.8]] による x₀ = ⟨3, 0⟩ の軌道：原点へ向かうらせん。", facts: s => { const k = M.orbitAt(P('cplx', s)); return [['step', `${k}`], ['length', g(M.norm(M.ORBIT[k]), 3)]]; } },
  xNow: { text: "Cᵏx₀。各ステップで長さが |λ| = √0.89 ≈ 0.943 倍になり、約32°回転する。", facts: s => { const k = M.orbitAt(P('cplx', s)); return [['k', `${k}`], ['Cᵏx₀', ang(M.ORBIT[k])]]; } },
  mLine: { text: "すべての確率ベクトル ⟨晴れ, 雨⟩。成分は0以上で、和は1。Pは状態をこの線分上にとどめる。", facts: () => [['P', '[[0.9, 0.5], [0.1, 0.5]]']] },
  mSteady: { text: "q = ⟨5/6, 1/6⟩：λ = 1 に対するPの固有ベクトルを、和が1になるようにスケーリングしたもの。Pq = q。", facts: () => [['q', '⟨0.833, 0.167⟩']] },
  mDays: { text: "x₀ = ⟨0, 1⟩（今日は雨）と、それに続く予報 xₖ = Pᵏx₀。", facts: s => { const k = M.dayAt(P('markov', s)); return [['day', `${k}`], ['state', ang(M.STATES[k])]]; } },
  mNow: { text: "今日の予報 xₖ。qまでの距離は、初日の0.4ᵏ倍。", facts: s => { const k = M.dayAt(P('markov', s)), x = M.STATES[k]; return [['day', `${k}`], ['P(sunny)', g(x[0], 3)], ["qとの差", g(M.norm(M.sub(x, M.Q)), 4)]]; } },
};
