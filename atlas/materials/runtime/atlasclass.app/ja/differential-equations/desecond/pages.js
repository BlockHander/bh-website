// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const [U, C, O] = M.DAMP;

export const PAGES = [
  {
    kicker: "第3章", title: "2階線形方程式", sub: "ばねと特性方程式",
    body: `
      <p class="lede">ばねにつながれた質量は、2階微分を含む方程式に従います。加速度が位置と速度に依存するのです。定数係数の2階線形方程式は、ばね、回路、小さく揺れる振り子、地震の中の建物を表します。</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = 0`)}</div>
      <p>どれも同じ方法で解けます。${t("y = e^{rt}")} と推測すると、方程式は <i>r</i> についての2次方程式になります。その根が実数でも複素数でも重根でも、質量がゆっくり静止に戻るのか、静止点を通り過ぎて揺れるのかを決めます。</p>
      <p>赤いブロックは、<i>m</i> = ${M.MS} kg、<i>k</i> = ${M.KS} N/m、少しの減衰 <i>c</i> = ${M.CS} N·s/m のばねにつるされています。1 m 引き上げて放すと、隣の紙の上に、時間に対する自分の位置を描きます。</p>`,
    cam: cam('spring', 27, { az: 14, el: 6, dx: -2.2, dy: 1.2 }), lit: 'trace', look: { forces: 0 }, scene: 'spring',
    fig: "y(t) を描く減衰ばね",
  },
  {
    kicker: '3.1', title: "ばね・質量の方程式", sub: "2つの力によるニュートンの法則",
    body: `
      <p class="lede"><i>y</i> を静止位置から測ります。つり合っている力のほかに、2つの力がはたらきます。</p>
      <ul>
        <li><b>ばね</b>は伸びに比例して引き戻します：−<i>ky</i>（フックの法則）。青い矢印です。</li>
        <li><b>ダンパー</b>（空気、摩擦、ダッシュポット）は運動に逆らいます：−<i>cy</i>′。灰色の矢印です。</li>
      </ul>
      <p>ニュートンの運動の第2法則 <i>my</i>″ = −<i>ky</i> − <i>cy</i>′ を整理すると、</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = 0`)}</div>
      <p>これは<b>線形</b>（<i>y</i> とその導関数が1乗でしか現れない）で、<b>同次</b>（右辺が 0）です。2つの初期条件、つまり初めの位置と初めの速度が必要で、ここでは <i>y</i>(0) = 1、<i>y</i>′(0) = 0 です。</p>
      <p>減衰がなければ、質量は ${t(String.raw`\omega_0 = \sqrt{k/m} = ${Math.sqrt(M.KS / M.MS)}`)} rad/s で揺れ、周期は ${t(String.raw`2\pi/\omega_0 = \pi`)} ≈ ${f(Math.PI)} s になります。ここでの減衰は揺れを少し遅くして ${f(M.SPRING.w, 3)} rad/s にし、振幅を ${t('e^{-t/4}')} だけ縮めます。</p>`,
    cam: cam('spring', 17, { az: 6, el: 4, dx: -4.2, dy: 1.6 }), lit: 'springForce', look: { forces: 1 }, scene: 'spring',
    fig: "my″ + cy′ + ky = 0",
  },
  {
    kicker: '3.2', title: "特性方程式", sub: "2つの実根",
    body: `
      <p class="lede">${t(String.raw`ay'' + by' + cy = 0`)} に ${t("y = e^{rt}")} を代入してみます。導関数ごとに <i>r</i> が1つ降りてきて、${t('e^{rt}')} は決してゼロにならないので、</p>
      <div class="eq">${tex(String.raw`ar^2 + br + c = 0`)}</div>
      <p>${t(String.raw`y'' + 5y' + 6y = 0`)} ではこれは ${t(String.raw`(r + 2)(r + 3) = 0`)} となり、<i>r</i> = −2 と −3 です。どちらの指数関数も解で、その任意の組み合わせも解です。</p>
      <div class="eq">${tex(String.raw`y = c_1e^{-2t} + c_2e^{-3t}`)}</div>
      <p>初期条件に合わせます：${t(String.raw`c_1 + c_2 = 1`)} と ${t(String.raw`-2c_1 - 3c_2 = 0`)} から ${t(String.raw`c_1 = ${M.REAL.A},\ c_2 = ${M.REAL.B}`)} となります。</p>
      <p>図は、各時刻で2つの項を積み重ねます。青の ${t('3e^{-2t}')} と灰色の ${t('-2e^{-3t}')} を足したものが赤い解です。速いほうの項が先に消えるので、<i>t</i> が大きいときは ${t(String.raw`y \approx 3e^{-2t}`)} となります。ゼロに最も近い根が、解がどれだけゆっくり落ち着くかを決めます。</p>`,
    cam: cam('real', 23), lit: 'realNow', look: {}, scene: 'real',
    fig: "y = 3e^(−2t) − 2e^(−3t)",
  },
  {
    kicker: '3.3', title: "複素根", sub: "減衰と振動の積",
    body: `
      <p class="lede">${t(String.raw`y'' + 2y' + 5y = 0`)} では、特性方程式 ${t(String.raw`r^2 + 2r + 5 = 0`)} の根は ${t(String.raw`r = -1 \pm 2i`)} です。</p>
      <p>オイラーの公式 ${t(String.raw`e^{i\theta} = \cos\theta + i\sin\theta`)} は ${t(String.raw`e^{(-1 + 2i)t}`)} を ${t(String.raw`e^{-t}(\cos 2t + i\sin 2t)`)} に変え、その実部と虚部がそれぞれ実数の解になります。根が ${t(String.raw`\lambda \pm i\mu`)} のとき、</p>
      <div class="eq">${tex(String.raw`y = e^{\lambda t}\left(c_1\cos\mu t + c_2\sin\mu t\right)`)}</div>
      <p><i>y</i>(0) = 1 と <i>y</i>′(0) = 0 から ${t("c_1 = 1")} と ${t(String.raw`-c_1 + 2c_2 = 0`)} となり、${t(String.raw`c_2 = \tfrac12`)} です。</p>
      <p>実部 λ = −1 が<b>包絡線</b>（青）${t(String.raw`\pm\tfrac{\sqrt5}{2}e^{-t}`)} を決め、揺れはその内側で縮んでいきます。虚部 μ = 2 が<b>準振動数</b>を決めます。解は ${t(String.raw`2\pi/\mu = \pi`)} ごとに包絡線に触れます。</p>`,
    cam: cam('complex', 23, { az: 5 }), lit: 'cpxNow', look: {}, scene: 'complex',
    fig: "r = −1 ± 2i",
  },
  {
    kicker: '3.4', title: "重根", sub: "2つ目の解には t が掛かる",
    body: `
      <p class="lede">${t(String.raw`y'' + 4y' + 4y = 0`)}、${t(String.raw`r^2 + 4r + 4 = (r + 2)^2`)} では、根は <i>r</i> = −2 の1つだけ（重根）です。得られる指数関数は ${t('e^{-2t}')} だけで、2階方程式には独立な解が2つ必要です。</p>
      <p>2つ目は ${t('te^{-2t}')} です。確かめましょう。${t("y = te^{-2t}")} とすると、</p>
      <div class="eq">${tex(String.raw`\begin{aligned} y' &= (1 - 2t)e^{-2t} \\ y'' &= (-4 + 4t)e^{-2t} \\ y'' + 4y' + 4y &= (-4 + 4t + 4 - 8t + 4t)\,e^{-2t} = 0 \end{aligned}`)}</div>
      <p>（それを見つける方法の<b>階数低下法</b>は、${t(String.raw`y = v(t)e^{-2t}`)} と置いて ${t(String.raw`v'' = 0`)} を見つけます。）したがって、</p>
      <div class="eq">${tex(String.raw`y = (c_1 + c_2t)e^{-2t}`)}</div>
      <p><i>y</i>(0) = 1、<i>y</i>′(0) = 0 では ${t(String.raw`y = (1 + 2t)e^{-2t}`)} です。赤い曲線はどれも 1 から異なる傾きで始まります。因子 <i>t</i> のおかげで、解は一度上がったりゼロを横切ったりできますが、振動することはありません。</p>`,
    cam: cam('repeated', 23, { az: -5 }), lit: 'repLive', look: {}, scene: 'repeated',
    fig: "r = −2（重根）",
  },
  {
    kicker: '3.5', title: "重ね合わせとロンスキアン", sub: "2つの解がすべての解をつくる",
    body: `
      <p class="lede">${t('y_1')} と ${t('y_2')} が線形同次方程式の解なら、${t(String.raw`c_1y_1 + c_2y_2`)} も解です。これが<b>重ね合わせの原理</b>です。</p>
      <p>それらがすべての解を与える（<b>基本解の組</b>になる）のは、<b>ロンスキアン</b>がゼロでないときちょうどです。</p>
      <div class="eq">${tex(String.raw`W[y_1, y_2] = y_1y_2' - y_1'y_2 \neq 0`)}</div>
      <p>これは、任意の初期値に対して ${t(String.raw`c_1y_1(t_0) + c_2y_2(t_0) = y_0`)}、${t(String.raw`c_1y_1'(t_0) + c_2y_2'(t_0) = y_0'`)} を解ける条件です。アーベルの定理により、<i>W</i> は区間上で決してゼロにならないか、いつもゼロかのどちらかです。</p>
      <p>${t(String.raw`y'' + 4y = 0`)} では ${t(String.raw`W[\cos 2t, \sin 2t] = 2\cos^2 2t + 2\sin^2 2t = ${M.WRONSK}`)} です。どの解も ${t(String.raw`c_1\cos 2t + c_2\sin 2t`)} で、1つの波です。</p>
      <div class="eq">${tex(String.raw`c_1\cos 2t + c_2\sin 2t = R\cos(2t - \delta), \quad R = \sqrt{c_1^2 + c_2^2}`)}</div>
      <p>たとえば ${t(String.raw`3\cos 2t + 4\sin 2t = 5\cos(2t - \delta)`)} は、${t(String.raw`\tan\delta = \tfrac43`)}、δ ≈ ${f(M.EX5_D, 3)} です。図では (${t('c_1')}, ${t('c_2')}) が楕円上を回り、赤い波は振動数を保ったまま、高さ <i>R</i> とずれ δ だけが変わります。</p>`,
    cam: cam('basis', 23), lit: 'combo', look: {}, scene: 'basis',
    fig: "c₁ cos 2t + c₂ sin 2t",
  },
  {
    kicker: '3.6', title: "減衰", sub: "不足、臨界、過剰",
    body: `
      <p class="lede">${t(String.raw`my'' + cy' + ky = 0`)} では根は ${t(String.raw`r = \frac{-c \pm \sqrt{c^2 - 4mk}}{2m}`)} で、${t(String.raw`c^2 - 4mk`)} の符号が運動を分類します。</p>
      <p>質量はどれも <i>m</i> = 1、<i>k</i> = 4 の3つを、1 だけ引き上げて放します。臨界減衰は ${t(String.raw`c = 2\sqrt{mk} = ${M.C_CRIT}`)} です。</p>
      <table class="data">
        <tr><th><i>c</i></th><th>根</th><th>運動</th></tr>
        <tr><td>${U.c}</td><td>${f(U.roots[0][0], 1)} ± ${f(U.w, 3)}<i>i</i></td><td>不足減衰：行き過ぎて振動する</td></tr>
        <tr><td>${C.c}</td><td>${f(C.roots[0][0], 0)}（重根）</td><td>臨界減衰</td></tr>
        <tr><td>${O.c}</td><td>${f(O.roots[0][0], 3)}、${f(O.roots[1][0], 3)}</td><td>過減衰：行き過ぎず、ゆっくり</td></tr>
      </table>
      <p>臨界減衰は、行き過ぎることなく最も速く戻ります。減衰を増やすと、速くなるのではなく遅くなります。過減衰の質量は、ゼロに最も近い根 ${t(String.raw`-3 + \sqrt5`)} ≈ ${f(O.roots[0][0], 3)} に引き止められるのです。臨界の場合は −2 です。車のショックアブソーバーが臨界付近に調整されているのはそのためです。</p>`,
    cam: cam('damping', 31, { az: 8, dx: -2.6, dy: 0.8 }), lit: 'critical', look: {}, scene: 'damping',
    fig: "不足、臨界、過剰",
  },
];

const ff = (x, n = 2) => f(x, n);
const ts = s => M.grow(M.clk(s, 'spring'), M.SPRING_T);
export const PLATES = {
  mass: { text: `剛性 ${M.KS} N/m のばねにつながれた質量 ${M.MS} kg。減衰は軽いです。上向きを正とし、0 は静止してぶら下がる位置です。`,
    facts: s => [['y', `${ff(M.SPRING.y(ts(s)))} m`], ['y′', `${ff(M.SPRING.dy(ts(s)))} m/s`]] },
  trace: { text: "時間に対する位置：縮んでいく振動。", facts: s => [['t', `${ff(ts(s), 1)} s`], ['y', ff(M.SPRING.y(ts(s)))]] },
  springForce: { text: "フックの法則：ばねは −ky で静止位置のほうへ押し戻し、質量が静止位置から遠いほど大きくなります。", facts: s => [['−ky', `${ff(-M.KS * M.SPRING.y(ts(s)))} N`]] },
  damperForce: { text: "減衰は −cy′ で速度に逆らいます：揺れの頂点と底ではゼロ、静止位置を通るときが最大です。", facts: s => [['−cy′', `${ff(-M.CS * M.SPRING.dy(ts(s)))} N`]] },
  realA: { text: "r = −2 からの項。時間が半分進むごとに e 分の1になります。", facts: () => [['c₁', `${M.REAL.A}`]] },
  realB: { text: "r = −3 からの項：負で、より速く消えます。", facts: () => [['c₂', `${M.REAL.B}`]] },
  realSum: { text: "それらの和が、y(0) = 1、y′(0) = 0 の解です。3(−2) + (−2)(−3) = 0 なので、水平に始まります。", facts: () => [['y(1)', ff(M.REAL.y(1), 4)]] },
  realNow: { text: "動く時刻で：青い棒が 3e^(−2t)、その上に灰色の棒 −2e^(−3t)、赤い点がそれらの和です。",
    facts: s => { const t = M.grow(M.clk(s, 'real'), M.REAL_T); return [['t', ff(t)], ['3e^(−2t)', ff(3 * Math.exp(-2 * t), 3)], ['−2e^(−3t)', ff(-2 * Math.exp(-3 * t), 3)], ['y', ff(M.REAL.y(t), 3)]]; } },
  envelope: { text: "±(√5/2)e^(−t)、根の実部で決まります。解はその間にとどまります。", facts: () => [['√5/2', ff(M.CPX_AMP, 4)]] },
  cpxSol: { text: "解の全体 e^(−t)(cos 2t + ½ sin 2t)。", facts: () => [['λ', '−1'], ['μ', '2']] },
  cpxNow: { text: "時間とともに描かれる解。", facts: s => { const t = M.grow(M.clk(s, 'complex'), M.CPX_T); return [['t', ff(t)], ['y', ff(M.CPX.y(t), 3)]]; } },
  period: { text: "解が包絡線に触れる所は π ずつ離れています：準周期 2π/μ。", facts: () => [['2π/μ', ff(Math.PI, 4)]] },
  repBasis: { text: "重根 −2 の2つの基本解。", facts: () => [["W[e^(−2t), te^(−2t)]", 'e^(−4t)']] },
  repSol: { text: "y(0) = 1、y′(0) = 0 の解。", facts: () => [['c₁', '1'], ['c₂', '2']] },
  repLive: { text: "1 から傾き b − 2 で始まる解。b が十分大きいと質量は落ち着く前に上がり、負だと 0 を一度横切ります。",
    facts: s => { const b = M.repB(M.clk(s, 'repeated')); return [['b', ff(b)], ['y′(0)', ff(b - 2)]]; } },
  cos: { text: "cos 2t は y″ + 4y = 0 の解です：その2階導関数は −4 cos 2t です。", facts: () => [['y₁(0)', '1'], ['y₁′(0)', '0']] },
  sin: { text: "sin 2t もこれを解き、cos 2t の定数倍ではありません。", facts: () => [['y₂(0)', '0'], ['y₂′(0)', '2']] },
  combo: { text: "c₁ と c₂ を動かしたときの c₁ cos 2t + c₂ sin 2t：いつも周期 π の波です。",
    facts: s => { const [a, b] = M.basis(M.clk(s, 'basis')); return [['c₁', ff(a)], ['c₂', ff(b)], ['R', ff(Math.hypot(a, b))]]; } },
  amplitude: { text: "直線 ±R、R = √(c₁² + c₂²)：波の高さ。", facts: s => [['R', ff(Math.hypot(...M.basis(M.clk(s, 'basis'))))]] },
  under: { text: `c = ${U.c}：c² = 1 < 16。行き過ぎて、e^(−t/2) の内側で ${ff(U.w, 3)} rad/s で振動します。`, facts: s => [['y', ff(U.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
  critical: { text: `c = ${C.c}：c² = 16 = 4mk。行き過ぎずに最も速く戻ります：y = (1 + 2t)e^(−2t)。`, facts: s => [['y', ff(C.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
  over: { text: `c = ${O.c}：c² = 36 > 16。2つの実根で、遅いほうの ${ff(O.roots[0][0], 3)} が、ゆっくり戻る原因です。`, facts: s => [['y', ff(O.y(M.grow(M.clk(s, 'damping'), M.DAMP_T)), 3)]] },
};
