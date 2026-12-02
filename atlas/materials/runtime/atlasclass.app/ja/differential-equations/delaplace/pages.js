// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const pair = (a, b, dist, az = 0) => ({ target: [(CENTER[a][0] + CENTER[b][0]) / 2, (CENTER[a][1] + CENTER[b][1]) / 2, 0], az, el: 4, dist });

export const PAGES = [
  {
    kicker: "第5章", title: "ラプラス変換", sub: "微積分を代数に変える",
    body: `
      <p class="lede">ラプラス変換は、時間 <i>t</i> の関数を、新しい変数 <i>s</i> の関数に変えます。導関数は <i>s</i> を掛けることになるので、微分方程式が代数の問題になります。</p>
      <div class="eq">${tex(String.raw`F(s) = \mathcal{L}\{f\}(s) = \int_0^\infty e^{-st} f(t)\,dt`)}</div>
      <p>上のシートは ${t(String.raw`f(t) = e^{t/2}`)} についての ${t(String.raw`e^{-st}f(t)`)} を示し、赤い面積は1つの数です。<i>s</i> を変えると面積も変わります。下のシートは、それぞれの面積を高さとして記録します。その曲線が変換です。</p>
      <p>変換が力を発揮するのは、前の章で苦労した場面です。オンとオフが切り替わる外力（5.3）、突然の衝撃（5.4）、そしてどんな入力に対する応答でも（5.5）です。</p>`,
    cam: pair('defT', 'defS', 23, 12), lit: 'area', look: {}, scene: 'def',
    fig: "s ごとの面積",
  },
  {
    kicker: '5.1', title: "定義と表", sub: "よく使う関数の変換",
    body: `
      <p class="lede">${t(String.raw`f(t) = e^{at}`)} では積分は ${t(String.raw`\int_0^\infty e^{-(s - a)t}\,dt`)} となり、有限なのは <i>s</i> &gt; <i>a</i> のときだけです。</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{e^{at}\} = \frac{1}{s - a}, \qquad s > a`)}</div>
      <p><i>a</i> = ½、<i>s</i> = ${M.S_EX} のとき、赤い面積は ${t(String.raw`1/1.5`)} = ${f(M.F_EX, 4)} です。<i>s</i> が ½ に近づくと被積分関数の減衰が遅くなって面積は大きくなり、½ で無限大になります。それが破線です。</p>
      <table class="data">
        <tr><th><i>f</i>(<i>t</i>)</th><td>1</td><td>${t('t^n')}</td><td>${t('e^{at}')}</td><td>${t(String.raw`\sin bt`)}</td><td>${t(String.raw`\cos bt`)}</td></tr>
        <tr><th><i>F</i>(<i>s</i>)</th><td>${t(String.raw`\frac1s`)}</td><td>${t(String.raw`\frac{n!}{s^{n+1}}`)}</td><td>${t(String.raw`\frac{1}{s - a}`)}</td><td>${t(String.raw`\frac{b}{s^2 + b^2}`)}</td><td>${t(String.raw`\frac{s}{s^2 + b^2}`)}</td></tr>
      </table>
      <p>変換は線形で、${t('e^{at}')} を掛けると平行移動になります：${t(String.raw`\mathcal{L}\{e^{at}f\} = F(s - a)`)}。部分積分から、変換を役立てる規則が得られます。</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{y'\} = sY - y(0), \qquad \mathcal{L}\{y''\} = s^2Y - sy(0) - y'(0)`)}</div>
      <p>積分が存在するのは、<i>f</i> が区分的に連続で、${t(String.raw`Ce^{at}`)} より速くは増えないときです。</p>`,
    cam: pair('defT', 'defS', 22), lit: 'transform', look: {}, scene: 'def',
    fig: "L{e^(t/2)} = 1/(s − ½)",
  },
  {
    kicker: '5.2', title: "初期値問題を解く", sub: "変換し、解き、逆変換する",
    body: `
      <p class="lede">初期条件も含めて方程式を変換し、<i>Y</i>(<i>s</i>) について解き、表から <i>y</i>(<i>t</i>) を読み取ります。</p>
      <p>${t(String.raw`y'' - y' - 2y = 0,\ y(0) = 1,\ y'(0) = 0`)} の場合：</p>
      <div class="eq">${tex(String.raw`\begin{aligned} (s^2Y - s) - (sY - 1) - 2Y &= 0 \\ (s^2 - s - 2)\,Y &= s - 1 \\ Y &= \frac{s - 1}{(s - 2)(s + 1)} = \frac{1/3}{s - 2} + \frac{2/3}{s + 1} \end{aligned}`)}</div>
      <p>各部分は表にあるので、</p>
      <div class="eq">${tex(String.raw`y = \tfrac13 e^{2t} + \tfrac23 e^{-t}`)}</div>
      <p>初期条件は最初に入れてあるので、合わせるべき定数は残りません。${t(String.raw`s^2 - s - 2`)} の根、つまり <i>Y</i> の<b>極</b>は特性方程式の根で、極 <i>p</i> ごとに項 ${t('e^{pt}')} が現れます。2 の極は解を増大させます。<i>t</i> = 2 では解は ${f(M.yivp(2))} で、ほとんどが青い項によるものです。</p>`,
    cam: cam('ivp', 22, { az: -5 }), lit: 'ivpNow', look: {}, scene: 'ivp',
    fig: "y = ⅓e^(2t) + ⅔e^(−t)",
  },
  {
    kicker: '5.3', title: "ステップ関数", sub: "オンとオフが切り替わる外力",
    body: `
      <p class="lede">単位ステップ ${t('u_c(t)')} は、<i>t</i> = <i>c</i> の前では 0、後では 1 です。1 から 4 までオンになるパルスは ${t(String.raw`u_1(t) - u_4(t)`)} です。</p>
      <p>関数を <i>c</i> だけ遅らせると、その変換に ${t('e^{-cs}')} が掛かります。</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{u_c(t)\,f(t - c)\} = e^{-cs}F(s), \qquad \mathcal{L}\{u_c\} = \frac{e^{-cs}}{s}`)}</div>
      <p>${t(String.raw`y' + y = u_1(t) - u_4(t),\ y(0) = 0`)} の場合：</p>
      <div class="eq">${tex(String.raw`Y = \frac{e^{-s} - e^{-4s}}{s(s + 1)}, \qquad \frac{1}{s(s + 1)} = \frac1s - \frac{1}{s + 1}`)}</div>
      <p>そして ${t(String.raw`\tfrac1s - \tfrac{1}{s+1}`)} は ${t(String.raw`1 - e^{-t}`)} の変換です。これを 1 と 4 だけずらすと、</p>
      <div class="eq">${tex(String.raw`y = u_1(t)\left(1 - e^{-(t-1)}\right) - u_4(t)\left(1 - e^{-(t-4)}\right)`)}</div>
      <p>外力がオンのあいだ、応答は 1 に向かって上がり、<i>t</i> = 4 で ${f(M.ystep(M.OFF), 3)} に達し、そのあと減衰します。1つの式が、3つの時間帯すべてをカバーします。</p>`,
    cam: cam('step', 21, { az: 5 }), lit: 'stepNow', look: {}, scene: 'step',
    fig: "y′ + y = u₁(t) − u₄(t)",
  },
  {
    kicker: '5.4', title: "インパルス", sub: "デルタ関数",
    body: `
      <p class="lede">ハンマーの一撃は、ほぼ一瞬で有限の力積を与えます。<i>t</i> = <i>c</i> での理想化された一撃が<b>デルタ関数</b> δ(<i>t</i> − <i>c</i>) で、<i>c</i> 以外ではどこでもゼロ、全体の面積は 1 です。</p>
      <p>これは、面積 1 のますます高く狭いパルスの極限で、その変換は、それらの変換の極限です。</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{\delta(t - c)\} = e^{-cs}`)}</div>
      <p>${t(String.raw`y'' + 2y' + 2y = \delta(t - \pi)`)} の質量が静止していて、<i>t</i> = π で叩かれます。</p>
      <div class="eq">${tex(String.raw`Y = \frac{e^{-\pi s}}{(s + 1)^2 + 1} \quad\Rightarrow\quad y = u_\pi(t)\,e^{-(t - \pi)}\sin(t - \pi)`)}</div>
      <p>一撃までは何も起こりません。そのあと質量は、力積の大きさである速度 1 で静止から動き出し、揺れて落ち着きます。<i>t</i> = π + π/4 で最も高く上がり、${t(String.raw`e^{-\pi/4}/\sqrt2`)} ≈ ${f(M.IMP_PEAK, 3)} になります。</p>`,
    cam: cam('impulse', 22, { az: 8, dx: -1.6, dy: 0.8 }), lit: 'delta', look: {}, scene: 'impulse',
    fig: "t = π での一撃",
  },
  {
    kicker: '5.5', title: "畳み込み", sub: "どんな入力に対する応答でも",
    body: `
      <p class="lede">積の変換は変換の積ではありませんが、<b>畳み込み</b>の変換は変換の積です。</p>
      <div class="eq">${tex(String.raw`(h * g)(t) = \int_0^t h(t - \tau)\,g(\tau)\,d\tau, \qquad \mathcal{L}\{h * g\} = H(s)\,G(s)`)}</div>
      <p>静止状態から始まる ${t(String.raw`y'' + 2y' + 2y = g(t)`)} では、<b>伝達関数</b> ${t(String.raw`H = \frac{1}{s^2 + 2s + 2}`)} を使って ${t(String.raw`Y = H(s)G(s)`)} となります。その逆変換 ${t(String.raw`h(t) = e^{-t}\sin t`)} は 5.4 のインパルス応答で、</p>
      <div class="eq">${tex(String.raw`y(t) = \int_0^t e^{-(t - \tau)}\sin(t - \tau)\;g(\tau)\,d\tau`)}</div>
      <p>これは一撃の和として読めます。それより前の各時刻 τ の入力は小さな力積 ${t(String.raw`g(\tau)\,d\tau`)} で、時刻 <i>t</i> でのその効果は、それに ${t(String.raw`h(t - \tau)`)} を掛けたものです。</p>
      <p>上のシートは、反転した応答 ${t(String.raw`h(t - \tau)`)} をパルス ${t(String.raw`g = u_1 - u_4`)} に沿ってずらします。2つの積の赤い面積が <i>y</i>(<i>t</i>) で、下にプロットされます。1つの <i>h</i> が、あらゆる入力への応答を与えます。</p>`,
    cam: pair('convTau', 'convY', 23, -6), lit: 'product', look: {}, scene: 'conv',
    fig: "y = h ∗ g",
  },
];

const ff = (x, n = 2) => f(x, n);
const sAt = s => M.defS(M.clk(s, 'def'));
export const PLATES = {
  integrand: { text: "e^(−st) と f(t) = e^(t/2) の積：合わせて e^(−(s − ½)t)、s > ½ のとき減衰します。", facts: s => [['s', ff(sAt(s))], ["減衰率", ff(sAt(s) - M.A1)]] },
  area: { text: "0 から ∞ までのその下の面積。値は F(s) です。", facts: s => [['area', ff(M.Fdef(sAt(s)), 4)]] },
  transform: { text: "F(s) = 1/(s − ½)：各点が、上のシートの面積1つに対応します。", facts: () => [['F(2)', ff(M.F_EX, 4)]] },
  pole: { text: "s = ½ では被積分関数が減衰しなくなり、面積は無限大です。変換が存在するのは s > ½ のときだけです。", facts: () => [['s', '½']] },
  sNow: { text: "現在の s と、高さとして表した面積。", facts: s => [['s', ff(sAt(s))], ['F(s)', ff(M.Fdef(sAt(s)), 4)]] },
  ivpA: { text: "極 s = 2 からの項：係数 1/3、増大します。", facts: () => [["t = 2 で", ff(Math.exp(4) / 3, 3)]] },
  ivpB: { text: "極 s = −1 からの項：係数 2/3、減衰します。", facts: () => [["t = 2 で", ff(2 / 3 * Math.exp(-2), 4)]] },
  ivpSol: { text: "それらの和が解です：y(0) = 1/3 + 2/3 = 1、y′(0) = 2/3 − 2/3 = 0。", facts: () => [['y(2)', ff(M.yivp(2), 3)]] },
  ivpNow: { text: "減衰する項（灰色）と増大する項（青）を、動く t で積み重ねたもの。",
    facts: s => { const t = M.grow(M.clk(s, 'ivp'), M.IVP_T); return [['t', ff(t)], ['⅔e^(−t)', ff(2 / 3 * Math.exp(-t), 3)], ['⅓e^(2t)', ff(Math.exp(2 * t) / 3, 3)]]; } },
  pulse: { text: "外力：t = 1 から t = 4 まで 1、それ以外は 0。", facts: () => [['on', '1'], ['off', '4']] },
  stepSol: { text: "解の全体を1つの式で。", facts: () => [['y(4)', ff(M.ystep(4), 4)], ['y(10)', ff(M.ystep(10), 4)]] },
  stepNow: { text: "時間とともに変わる応答：外力が始まるまで始まりません。", facts: s => { const t = M.grow(M.clk(s, 'step'), M.STEP_T); return [['t', ff(t)], ['y', ff(M.ystep(t), 3)]]; } },
  kicked: { text: "静止している質量、y″ + 2y′ + 2y = δ(t − π)。", facts: s => [['y', ff(M.yimp(M.grow(M.clk(s, 'impulse'), M.IMP_T)), 3)]] },
  delta: { text: "t = π でのインパルス。高さはなく面積 1 だけなので、矢印で描いています。", facts: () => [['at', "t = π"], ['area', '1']] },
  impSol: { text: "応答：ゼロ、そのあと e^(−(t−π)) sin(t − π)。", facts: () => [["ピークは", `t = ${ff(M.IMP_PEAK_T, 3)}`], ['peak', ff(M.IMP_PEAK, 3)]] },
  input: { text: "入力パルス g。", facts: () => [['g', "u₁(τ) − u₄(τ)"]] },
  flipped: { text: "h(t − τ)：向きを反転したインパルス応答。始まりは τ = t です。", facts: s => [['t', ff(M.convT(M.clk(s, 'conv')))]] },
  product: { text: "h(t − τ)g(τ)。その面積 ∫₀ᵗ h(t − τ)g(τ) dτ が、時刻 t での応答です。", facts: s => [['area', ff(M.conv(M.convT(M.clk(s, 'conv'))), 4)]] },
  convSol: { text: "すべての t での y = h ∗ g：パルスへの応答。", facts: () => [["最大になる時刻", `t ≈ ${ff(M.CONV_MAX[0], 2)}`], ['highest', ff(M.CONV_MAX[1], 3)]] },
  convNow: { text: "現在の t と、高さとして表したその面積。", facts: s => { const t = M.convT(M.clk(s, 'conv')); return [['t', ff(t)], ['y', ff(M.conv(t), 4)]]; } },
};
