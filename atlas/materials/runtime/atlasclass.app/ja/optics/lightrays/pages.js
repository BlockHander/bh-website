// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const st = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const deg = x => `${x.toFixed(1)}°`;
const n = M.N_GLASS, ex = M.prismPath(M.NRED, M.PR_EX), exB = M.prismPath(M.NBLUE, M.PR_EX);

export const PAGES = [
  {
    kicker: "第1章", title: "光と光線", sub: "速さ、屈折率、そして光がたどる経路",
    body: `
      <p class="lede">A からの光は、考えられる多くの経路で B に届きますが、実際にたどるのは1つだけです。空気とガラスの境界を越えるとき、その経路は曲がります。</p>
      <p>図では、空気中の A からガラス中の B への試行経路が、前後に動く点で表面を横切ります。その下のグラフは、各区間の長さを、そこで光がどれだけゆっくり進むかで重みづけして足し合わせたものです。光が実際にたどる経路は、その曲線の底にあります。</p>
      <p>この章では、この1つの考え方から幾何光学を組み立てます。光は物質中では <i>c</i>/<i>n</i> で進み、時間が最小になる経路をたどります(フェルマーの原理)。ここから、反射の法則、スネルの法則、光ファイバーでの全反射、プリズムによる白色光の色への分散が導かれます。</p>
      <p>光線は、光が進む向きに沿って引いた線です。光が出会う物体や開口が、数百ナノメートルという波長よりずっと大きいときは、光線で光をよく表せます。そうでないときのための波の見方は、第5章から第7章で扱います。</p>
    `,
    cam: { target: [ST.snell, -2.4, 0], az: 0, el: 6, dist: 48 }, lit: 'sPath', look: {}, scene: 'snell',
    fig: "時間が最小になる経路",
  },
  {
    kicker: '1.1', title: "光の速さと屈折率", sub: "ガラス中ではより遅いが、振動数は同じ",
    body: `
      <p class="lede">真空中では、すべての光は <i>c</i> = 299 792 458 m/s でぴったり進みます(1983年からメートルはこの値によって定義されています)。物質中ではそれより遅くなり、その比を<b>屈折率</b>といいます。</p>
      <div class="eq">${tex(String.raw`n = \frac{c}{v}`)}</div>
      <p>空気は <i>n</i> = 1.0003 で、ほとんどの用途では1とみなせます。水は ${M.N_WATER}、ふつうのガラスは約 ${n.toFixed(2)}、ダイヤモンドは ${M.N_DIAMOND} です。屈折率 ${n.toFixed(2)} のガラスの中では、光は次の速さで進みます。</p>
      <div class="eq">${tex(String.raw`v = \frac{c}{n} = ${st(M.vIn(n))}\ \text{m/s}`)}</div>
      <p>波がガラスに入るとき、その<b>振動数は変わりません</b>。表面に届く波頭1つにつき、内側で波頭が1つできるので、波頭は届くのと同じ頻度で表面を離れます。同じ頻度でより遅い波頭は間隔がつまるので、波長は同じ比だけ縮みます。</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{\lambda_0}{n} = \frac{${M.LAM0}\ \text{nm}}{${n.toFixed(2)}} = ${M.lamIn(n).toFixed(0)}\ \text{nm}, \qquad f = \frac{c}{\lambda_0} = ${st(M.FREQ)}\ \text{Hz}`)}</div>
      <p>図はこれを縮尺どおりに描いています。空気中の赤い波とガラス中の青い波は、表面でいっしょに上下し、ガラスには、空気中の1波長の長さの中に、その波長が 1.5 個入っています。色は振動数によって決まるので、水中でも赤い光は赤く見えます。</p>
      <p>厚さ <i>d</i> のガラスを光が通るのにかかる時間は、真空 <i>nd</i> を通るのと同じです。この積である<b>光路長</b> <i>nd</i> を、次の2ページで最小にします。</p>
    `,
    cam: { target: [ST.index, 0, 0], az: 0, el: 6, dist: 32 }, lit: 'idxIn', look: {}, scene: 'index',
    fig: "ガラスに入る波",
  },
  {
    kicker: '1.2', title: "フェルマーの原理と反射", sub: "鏡を経由する最短経路",
    body: `
      <p class="lede"><b>フェルマーの原理</b>(1662年)は、光は2点の間を、最も時間のかからない経路に沿って進む、というものです。より正確には、経路を少しずらしても、1次の近似で時間が変わらない経路です。</p>
      <p>鏡の上に光源 <i>A</i> と目 <i>B</i> があるとします。1つの物質の中では、最小の時間は最短の長さにあたります。図では、試行経路が鏡の <i>P</i> に触れ、下のグラフが <i>P</i> を動かしたときの長さを描いています。最短は ${M.FMIN.toFixed(2)} 単位で、<i>x</i> = ${f(M.FX, 0)} のときです。</p>
      <p>これを見つけるコツは、<i>A</i> を鏡に映すことです。<i>A</i> から <i>P</i> までのどの経路も、<i>A</i> の像から <i>P</i> への破線の経路と同じ長さなので、<i>B</i> への最短経路は、その像からの直線で、それは次の位置で鏡を横切ります。</p>
      <div class="eq">${tex(String.raw`x_P = \frac{x_A y_B + x_B y_A}{y_A + y_B} = ${f(M.FX, 0).replace('−', '-')}`)}</div>
      <p>ここで <i>A</i> = (${f(M.FA.x, 0)}, ${M.FA.y})、<i>B</i> = (${M.FB.x}, ${M.FB.y}) です。経路の長さは、その直線の長さ √(${M.FB.x - M.FA.x}² + ${M.FA.y + M.FB.y}²) = ${M.FMIN.toFixed(2)} と同じです。</p>
      <p>直線は、鏡の両側で鏡と等しい角度をつくります。これが<b>反射の法則</b>です。入射角は反射角に等しく、どちらも法線から測り、入射光線、法線、反射光線は同じ平面の中にあります。</p>
      <div class="eq">${tex(String.raw`\theta_i = \theta_r`)}</div>
      <p>アレクサンドリアのヘロンは、1世紀に、鏡についてのこの最短経路の性質を証明しました。同じ像のトリックで、平面鏡は像をつくります(第2章)。</p>
    `,
    cam: { target: [ST.fermat, -1.4, 0], az: 0, el: 6, dist: 46 }, lit: 'fPath', look: {}, scene: 'fermat',
    fig: "鏡を経由する最短経路",
  },
  {
    kicker: '1.3', title: "スネルの法則", sub: "境界を越える、時間が最小の経路",
    body: `
      <p class="lede">空気中の <i>A</i> からガラス中の <i>B</i> へは、直線がいちばん速い経路ではありません。光が速い空気中を少し長く進み、ガラス中の距離を短くしたほうが得です。ライフガードが、泳ぐ前に浜辺を走るのと同じです。</p>
      <p>経路に沿った時間は、その光路長を <i>c</i> で割ったものなので、光は <i>n</i><sub>1</sub>·<i>AP</i> + <i>n</i><sub>2</sub>·<i>PB</i> を最小にします。これを <i>x</i> で微分してゼロとおくと、(<i>x</i> − <i>x</i><sub>A</sub>)/<i>AP</i> = sin θ<sub>1</sub> と (<i>x</i><sub>B</sub> − <i>x</i>)/<i>PB</i> = sin θ<sub>2</sub> が得られ、次の式になります。</p>
      <div class="eq">${tex(String.raw`n_1 \sin\theta_1 = n_2 \sin\theta_2`)}</div>
      <p>これが<b>スネルの法則</b>で、984年にバグダッドのイブン・サフルが、1621年にウィレブロルト・スネルが、それぞれ見つけました。図では、最小の光路長は ${M.SMIN.toFixed(2)} 単位で、直線の ${M.SSTRAIGHT.toFixed(2)} より短く、<i>x</i> = ${M.SX.toFixed(2)} で境界を横切ります。そこでは次のようになります。</p>
      <div class="eq">${tex(String.raw`${M.N1.toFixed(2)} \sin ${M.anglesAt(M.SX)[0].toFixed(1)}^\circ = ${M.N2.toFixed(2)} \sin ${M.anglesAt(M.SX)[1].toFixed(1)}^\circ`)}</div>
      <p>光がより遅い物質(<i>n</i> が大きい)に入るときは、法線に<b>近づく</b>ように曲がり、出るときは離れるように曲がります。法線から ${M.SNELL_EX.th1}° でガラスに当たった光線は、次の角度で進み続けます。</p>
      <div class="eq">${tex(String.raw`\theta_2 = \sin^{-1}\!\left(\frac{${M.N_AIR.toFixed(2)} \sin ${M.SNELL_EX.th1}^\circ}{${n.toFixed(2)}}\right) = ${M.SNELL_EX2.toFixed(1)}^\circ`)}</div>
      <p>どの境界でも、光の一部は θ<sub>r</sub> = θ<sub>1</sub> で反射もします。ガラスへの垂直入射では約 4% です(量は第7章で扱います)。</p>
    `,
    cam: { target: [ST.snell, -1.8, 0], az: 0, el: 6, dist: 46 }, lit: 'sNormal', look: {}, scene: 'snell',
    fig: "最短時間から導くスネルの法則",
  },
  {
    kicker: '1.4', title: "全反射と光ファイバー", sub: "ガラスに閉じ込められた光",
    body: `
      <p class="lede">屈折率が大きい側から小さい側へ進むとき、光は法線から離れるように曲がります。<b>臨界角</b> θ<sub>c</sub> では、屈折した光線は表面すれすれに進み(θ<sub>2</sub> = 90°)、それを超えると光はまったく外へ出ず、表面がすべてを反射します。</p>
      <div class="eq">${tex(String.raw`\sin\theta_c = \frac{n_2}{n_1} \qquad (n_1 > n_2)`)}</div>
      <p>ガラス(${n.toFixed(2)})から空気へは θ<sub>c</sub> = ${deg(M.CRIT_GLASS)}、水からは ${deg(M.CRIT_WATER)}、ダイヤモンドからはわずか ${deg(M.CRIT_DIAMOND)} で、カットされたダイヤモンドが光を閉じ込め、上面から送り返すのはこのためです。全反射は、数パーセントを吸収する金属鏡よりも完全です。</p>
      <p><b>光ファイバー</b>は、わずかに屈折率が低いクラッドの中にあるガラスのコアです。ここでは ${M.CORE} と ${M.CLAD} です。コアの壁に θ<sub>c</sub> = ${deg(M.CRIT_FIBER)} を超えて当たった光は、反射をくり返しながらコアの中にとどまります。入射面でのスネルの法則から、ファイバーが受け入れる光の円錐が決まります。その<b>開口数</b>は次のとおりです。</p>
      <div class="eq">${tex(String.raw`\text{NA} = \sin\theta_{\max} = \sqrt{n_1^2 - n_2^2} = ${M.NA.toFixed(3)}`)}</div>
      <p>したがって、ファイバーは軸から θ<sub>max</sub> = ${M.ACCEPT.toFixed(1)}° までの光を取り込みます。</p>
      <p>図では、入射角が ${M.FIB.lo}° から ${M.FIB.hi}° まで変わります。円錐の内側では、光線はファイバーに沿って導かれ、${M.ACCEPT.toFixed(1)}° を過ぎると、臨界角より小さい角度で壁に当たってクラッドへ漏れ出します。長距離のファイバーは、シリカの吸収が最も小さい 1550 nm の赤外線を伝え、1キロメートルあたり約 0.2 dB を失います。光が半分残るのは、約 15 km です。</p>
    `,
    cam: { target: [ST.fiber - 3.2, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'fGuided', look: {}, scene: 'fiber',
    fig: "光ファイバーに導かれる光",
  },
  {
    kicker: '1.5', title: "分散とプリズム", sub: "屈折率は色によって違う",
    body: `
      <p class="lede">ガラスの屈折率は1つの数ではなく、青に近づくほど大きくなります。そのため、スネルの法則で色ごとに曲がる量が違い、白色光はスペクトルに広がります。これが<b>分散</b>で、ニュートンが1666年にプリズムで調べました。</p>
      <p>ガラスメーカーは、3つの標準の輝線で屈折率を示します。青い水素のF線(${M.LINES.F} nm)、黄色いヘリウムのd線(${M.LINES.d} nm)、赤い水素のC線(${M.LINES.C} nm)です。図の高屈折率フリント N-SF11 では、<i>n</i><sub>F</sub> = ${M.NBLUE.toFixed(4)}、<i>n</i><sub>d</sub> = ${M.ND.toFixed(4)}、<i>n</i><sub>C</sub> = ${M.NRED.toFixed(4)} です。<b>アッベ数</b>は、そのガラスがどれだけ分散しにくいかを表します。</p>
      <div class="eq">${tex(String.raw`V_d = \frac{n_d - 1}{n_F - n_C} = \frac{${(M.ND - 1).toFixed(4)}}{${(M.NBLUE - M.NRED).toFixed(4)}} = ${M.abbe(M.SF11).toFixed(1)}`)}</div>
      <p>クラウンガラス N-BK7 では <i>V</i><sub>d</sub> ≈ ${M.abbe(M.BK7).toFixed(0)} で、色の広がりはおよそ ${(M.abbe(M.BK7) / M.abbe(M.SF11)).toFixed(1)} 分の1になります。</p>
      <p>頂角 <i>A</i> のプリズムは、光線を<b>偏角</b> δ だけ曲げます。光線がプリズムを対称に通るとき偏角は最小になり、その最小値から屈折率が直接求まります。</p>
      <div class="eq">${tex(String.raw`n = \frac{\sin\frac{A + \delta_{\min}}{2}}{\sin\frac{A}{2}}`)}</div>
      <p>逆に見ると、このプリズムの黄色い光での最小偏角は δ<sub>min</sub> = 2 sin⁻¹(${M.ND.toFixed(4)} × sin 30°) − 60° = ${M.minDev(M.ND).toFixed(2)}° です。</p>
      <p>このプリズムへの入射角 ${M.PR_EX}° では、赤は ${deg(ex.dev)}、青は ${deg(exB.dev)} の偏角で出ていき、${deg(exB.dev - ex.dev)} の幅に広がります。雨粒は水で同じことをしていて、虹はこうして太陽光を分けています。</p>
    `,
    cam: { target: [ST.prism + 2.2, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'pBlue', look: {}, scene: 'prism',
    fig: "プリズムは白色光を広げる",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
export const PLATES = {
  idxGlass: { text: `屈折率 ${n.toFixed(2)} のガラス。光は c/n で通り抜けるので、真空で1つ入る長さに、${n.toFixed(2)} 個の波長が入る。`, facts: () => [['n', n.toFixed(2)], ['v', `${sci(M.vIn(n))} m/s`]] },
  idxAir: { text: `空気中(n ≈ 1)の波、${M.LAM0} nm で描いてある。波頭は c で右へ進む。`, facts: () => [['λ₀', `${M.LAM0} nm`], ['f', `${sci(M.FREQ)} Hz`]] },
  idxIn: { text: "ガラス中の同じ波。振動数は同じなので色も同じだが、より遅いので、波頭の間隔はつまっている。", facts: () => [['λ', `${M.lamIn(n).toFixed(0)} nm`], ['f', `${sci(M.FREQ)} Hz`], ['v', `${sci(M.vIn(n))} m/s`]] },
  fMirror: { text: "盤の下側に沿った平面鏡。A からの光は、その上の1点を経由して B に届く。", facts: () => [['A', `(${M.FA.x}, ${M.FA.y})`], ['B', `(${M.FB.x}, ${M.FB.y})`]] },
  fPath: { text: "A から鏡上の P を経て B への試行経路。光は最短のものをたどり、そこでは法線からの角度が等しい。", facts: s => fx(s, 'fermat', c => { const x = M.fermatX(c), [a, b] = M.angleRefl(x); return [["P の x", f(x, 2)], ['length', M.pathRefl(x).toFixed(2)], ['θi', deg(a)], ['θr', deg(b)]]; }) },
  fImage: { text: "A の像。鏡の下で、A が鏡の上にあるのと同じ距離にある。A から P までの経路は、像から P への破線の経路と同じ長さなので、B への最短経路は、像からの直線に沿っている。", facts: () => [["最小の長さ", M.FMIN.toFixed(2)], ["x のとき", f(M.FX, 0)]] },
  fPlot: { text: "P の位置に対する、A から P を経て B への経路の長さ。点は現在の経路で、青い点が最小、つまり光がたどる経路。", facts: s => fx(s, 'fermat', c => [['length', M.pathRefl(M.fermatX(c)).toFixed(2)], ['least', M.FMIN.toFixed(2)]]) },
  sGlass: { text: `屈折率 ${M.N2.toFixed(2)} のガラス。表面の下にある。光はここでより遅いので、経路1単位が ${M.N2.toFixed(2)} 倍に数えられる。`, facts: () => [['n', M.N2.toFixed(2)]] },
  sPath: { text: "空気中の A から表面上の P を経てガラス中の B への試行経路。光は時間が最小のもの、つまり光路 n₁·AP + n₂·PB が最小のものをたどる。", facts: s => fx(s, 'snell', c => { const x = M.snellX(c); return [["P の x", f(x, 2)], ["光路", M.opl(x).toFixed(3)], ['least', M.SMIN.toFixed(3)]]; }) },
  sNormal: { text: "P での法線。角度はここから測る。最小の経路では n₁ sin θ₁ が n₂ sin θ₂ に等しい。", facts: s => fx(s, 'snell', c => { const [a, b] = M.anglesAt(M.snellX(c)); return [['θ₁', deg(a)], ['θ₂', deg(b)], ["n₁ sin θ₁", (M.N1 * M.sind(a)).toFixed(3)], ["n₂ sin θ₂", (M.N2 * M.sind(b)).toFixed(3)]]; }) },
  sPlot: { text: "経路が表面を横切る位置に対する光路長。青で示した最小が、光がたどる経路。", facts: () => [["最小になる x", M.SX.toFixed(2)], ["光路", M.SMIN.toFixed(3)], ["直線", M.SSTRAIGHT.toFixed(3)]] },
  fCore: { text: `屈折率 ${M.CORE} のコア。光は壁での全反射でその中を進む。`, facts: () => [['n₁', `${M.CORE}`], ["臨界角", deg(M.CRIT_FIBER)]] },
  fClad: { text: `屈折率 ${M.CLAD} のクラッド。コアより少し低く、臨界角を超えるとコアの壁が全反射する。`, facts: () => [['n₂', `${M.CLAD}`]] },
  fCone: { text: "受光円錐: 軸からこの角度以内で端面に入った光は導かれ、それを超えると漏れ出る。", facts: () => [['NA', M.NA.toFixed(3)], ['half-angle', deg(M.ACCEPT)]] },
  fIn: { text: "空気中の光線。軸に対して θ で端面の中心に当たる。", facts: s => fx(s, 'fiber', c => [['θ', deg(M.fiberIn(c))], ['limit', deg(M.ACCEPT)]]) },
  fGuided: { text: "コアの中の光線。壁には、軸との角度を 90° から引いた角度で当たり、臨界角を過ぎると全反射する。", facts: s => fx(s, 'fiber', c => { const a = M.fiberIn(c); return [["軸との角度", deg(M.insideOf(a))], ["壁面で", deg(M.wallOf(a))], ['guided', a <= M.ACCEPT ? 'yes' : "いいえ: 漏れる"]]; }) },
  prism: { text: `高屈折率フリントガラス(ショットの N-SF11)の正三角形のプリズム、頂角 ${M.APEX}°。`, facts: () => [["n_C(赤)", M.NRED.toFixed(4)], ["<i>n</i><sub>d</sub>", M.ND.toFixed(4)], ["n_F(青)", M.NBLUE.toFixed(4)]] },
  pWhite: { text: "白色光: すべての可視波長がいっしょに、左の面に当たる。", facts: s => fx(s, 'prism', c => [['θ', deg(M.prismIn(c))]]) },
  pRed: { text: "赤い光(656 nm)。ガラスの屈折率が最も小さいので、曲がり方が最も小さい。", facts: s => fx(s, 'prism', c => [['n', M.NRED.toFixed(4)], ['deviation', deg(M.prismPath(M.NRED, M.prismIn(c)).dev)]]) },
  pBlue: { text: "青い光(486 nm)。屈折率が大きいので、より大きく曲がる。", facts: s => fx(s, 'prism', c => [['n', M.NBLUE.toFixed(4)], ['deviation', deg(M.prismPath(M.NBLUE, M.prismIn(c)).dev)]]) },
  pNormal: { text: "光が入る面の法線と、そこから測った入射角。", facts: s => fx(s, 'prism', c => [['θ', deg(M.prismIn(c))]]) },
};
