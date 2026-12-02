// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const CA = [CENTER.ampl, CENTER.steady];
const both = (dist, az = 0) => ({ target: [(CA[0][0] + CA[1][0]) / 2, (CA[0][1] + CA[1][1]) / 2, 0], az, el: 4, dist });

export const PAGES = [
  {
    kicker: "第4章", title: "強制振動", sub: "ばねを押すこと、そして共振",
    body: `
      <p class="lede">ブランコの揺れに合わせて押すと、押すたびに高く上がります。強制方程式は、右辺に外力の項を加えます。</p>
      <div class="eq">${tex(String.raw`my'' + cy' + ky = F(t)`)}</div>
      <p>赤い質量は <i>m</i> = 1、<i>k</i> = 1 なので、固有角振動数 ω₀ = 1 rad/s で揺れます。それを、まさに同じ振動数の cos <i>t</i> で押します。減衰はまったくありません。揺れは1周期ごとに一定量ずつ、際限なく大きくなります。</p>
      <p>この章では特殊解を2つの方法で求め（4.1、4.2）、そのあと外力がばねに何をするかを調べます：うなり（4.3）、共振（4.4）、減衰系の定常応答（4.5）です。</p>`,
    cam: cam('res', 31, { az: 12, el: 6, dx: -1.4, dy: 0.8 }), lit: 'resTrace', look: {}, scene: 'res',
    fig: "y″ + y = cos t",
  },
  {
    kicker: '4.1', title: "未定係数法", sub: "答えの形を推測する",
    body: `
      <p class="lede">強制線形方程式のどの解も、1つの特殊解 <i>Y</i> と、外力のない方程式の一般解の和です。</p>
      <div class="eq">${tex(String.raw`y = c_1y_1 + c_2y_2 + Y`)}</div>
      <p>外力が多項式、指数関数、正弦・余弦、またはそれらの積のとき、<i>Y</i> は同じ形で、係数が未知のものになります。</p>
      <table class="data">
        <tr><th>外力</th><th>仮定する形</th></tr>
        <tr><td>${t('e^{at}')}</td><td>${t('Ae^{at}')}</td></tr>
        <tr><td><i>n</i> 次の多項式</td><td>${t(String.raw`A_nt^n + \cdots + A_0`)}</td></tr>
        <tr><td>${t(String.raw`\cos\beta t`)} または ${t(String.raw`\sin\beta t`)}</td><td>${t(String.raw`A\cos\beta t + B\sin\beta t`)}</td></tr>
      </table>
      <p>仮定した形の項がすでに外力のない方程式の解になっているなら、仮定に <i>t</i>（または ${t('t^2')}）を掛けます。</p>
      <p>${t(String.raw`y'' + 3y' + 2y = 2t + 3`)} では <i>Y</i> = <i>At</i> + <i>B</i> と置きます：${t(String.raw`3A + 2At + 2B = 2t + 3`)} より <i>A</i> = ${M.UA}、<i>B</i> = ${M.UB} で、<i>Y</i> = <i>t</i> です。根が −1 と −2 なので、</p>
      <div class="eq">${tex(String.raw`y = t + c_1e^{-t} + c_2e^{-2t}`)}</div>
      <p>指数関数の項は消えていくので、どの解も最終的に青い直線 <i>Y</i> = <i>t</i> に沿います。<i>y</i>(0) = 1、<i>y</i>′(0) = 0 からは ${t(String.raw`y = t + e^{-t}`)} となります。</p>`,
    cam: cam('undet', 23, { az: -5 }), lit: 'undLive', look: {}, scene: 'undet',
    fig: "y″ + 3y′ + 2y = 2t + 3",
  },
  {
    kicker: '4.2', title: "定数変化法", sub: "どんな外力にも使える特殊解",
    body: `
      <p class="lede">sec <i>t</i> のように外力がそうした形でないときは、定数を変化させます。${t(String.raw`Y = u_1(t)y_1 + u_2(t)y_2`)} の形で探します。</p>
      <p>${t(String.raw`u_1'y_1 + u_2'y_2 = 0`)} を課すと <i>Y</i>′ が簡単なままになり、方程式 ${t(String.raw`y'' + p y' + q y = g`)} から次が得られます。</p>
      <div class="eq">${tex(String.raw`u_1' = -\frac{y_2\,g}{W}, \qquad u_2' = \frac{y_1\,g}{W}`)}</div>
      <p>${t(String.raw`y'' + y = \sec t`)} では ${t(String.raw`y_1 = \cos t,\ y_2 = \sin t`)} をとり、<i>W</i> = 1 です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned} u_1' &= -\sin t\sec t = -\tan t &&\Rightarrow\; u_1 = \ln(\cos t) \\ u_2' &= \cos t\sec t = 1 &&\Rightarrow\; u_2 = t \end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`Y = \cos t\,\ln(\cos t) + t\sin t, \qquad -\tfrac{\pi}{2} < t < \tfrac{\pi}{2}`)}</div>
      <p>図は、動く <i>t</i> での2つの部分を積み重ねます。灰色の ${t(String.raw`u_1\cos t`)}、青の ${t(String.raw`u_2\sin t`)}、そして最後に赤の <i>Y</i> です。この方法は連続な <i>g</i> なら何にでも使えますが、代償として、難しいかもしれない積分が2つ必要です。</p>`,
    cam: cam('varpar', 23, { az: 5 }), lit: 'vpNow', look: {}, scene: 'varpar',
    fig: "y″ + y = sec t",
  },
  {
    kicker: '4.3', title: "うなり", sub: "固有振動数に近い外力",
    body: `
      <p class="lede">減衰のないばね ${t(String.raw`y'' + y = ${M.BF}\cos ${M.BW}t`)} が静止状態から始まります。固有振動数は 1 で、押す力は ${M.BW} です。</p>
      <p>未定係数法から ${t(String.raw`Y = \frac{F}{\omega_0^2 - \omega^2}\cos\omega t`)} が得られ、初期条件が自然な運動を加えます。</p>
      <div class="eq">${tex(String.raw`y = \frac{${M.BF}}{1 - ${M.BW}^2}\left(\cos ${M.BW}t - \cos t\right) = ${f(M.BAMP)}\,\sin(0.1t)\,\sin(0.9t)`)}</div>
      <p>2つ目の形は ${t(String.raw`\cos A - \cos B = 2\sin\frac{B - A}{2}\sin\frac{A + B}{2}`)} から導かれます。平均の振動数 0.9 の速い波が、ゆっくりした包絡線 ${t(String.raw`${f(M.BAMP)}\sin(0.1t)`)} の内側にあります。</p>
      <p>押す力と運動が揃っているあいだ揺れは大きくなり、ずれていくとゼロまで小さくなります。これが ${t(String.raw`\pi/0.1`)} ≈ ${f(M.BEAT_HALF, 1)} 時間単位ごとに起こります。少し音の外れた2本のギターの弦も、同じパターンを音で作ります。大きくなっては消えていく音です。</p>`,
    cam: cam('beats', 22), lit: 'beatNow', look: {}, scene: 'beats',
    fig: "うなり：ω = 0.8、ω₀ = 1",
  },
  {
    kicker: '4.4', title: "共鳴", sub: "ちょうど固有振動数での外力",
    body: `
      <p class="lede">${t(String.raw`y'' + \omega_0^2y = F\cos\omega_0 t`)} では、仮定 ${t(String.raw`A\cos\omega_0t + B\sin\omega_0t`)} は外力のない方程式の解になってしまうので、うまくいきません。<i>t</i> を掛けます。</p>
      <div class="eq">${tex(String.raw`Y = \frac{F}{2\omega_0}\,t\sin\omega_0t`)}</div>
      <p>静止状態から、<i>F</i> = ω₀ = 1 のとき、これが解のすべてです：${t(String.raw`y = \tfrac{t}{2}\sin t`)}。包絡線 ±<i>t</i>/2（青）は際限なく大きくなります。これは ω → ω₀ でのうなりの極限です。うなりの周期 ${t(String.raw`2\pi/|\omega_0 - \omega|`)} が無限大になり、揺れは小さくなる機会をもちません。</p>
      <p>1周期ごとに押す力は速度と揃っているので、いつも正の仕事をし、エネルギーは増え続けます。現実の構造物では何かが限界を迎えます。減衰が振幅を抑えるか（4.5）、ばねがフックの法則に従わなくなるか、壊れるかです。</p>`,
    cam: cam('res', 24, { az: -8, dy: 0.5 }), lit: 'resEnvelope', look: {}, scene: 'res',
    fig: "y = (t/2) sin t",
  },
  {
    kicker: '4.5', title: "減衰のある強制運動", sub: "過渡状態、定常状態、応答曲線",
    body: `
      <p class="lede">減衰を加えます：${t(String.raw`y'' + ${M.SC}y' + y = \cos\omega t`)}。同次の部分は消えていき（<b>過渡状態</b>）、残るのは外力の振動数をもつ波、<b>定常状態</b>です。</p>
      <div class="eq">${tex(String.raw`Y = A(\omega)\cos(\omega t - \varphi), \quad A(\omega) = \frac{F}{\sqrt{(k - m\omega^2)^2 + (c\omega)^2}}`)}</div>
      <p>遅れは ${t(String.raw`\tan\varphi = \frac{c\omega}{k - m\omega^2}`)} です。上のシートは <i>A</i> を ω に対してプロットし、下のシートは動く ω での外力（青）と応答（赤）を示します。</p>
      <ul>
        <li>ゆっくりした外力：<i>A</i> → <i>F</i>/<i>k</i> = 1 で、位相は揃います（φ → 0）。</li>
        <li>ω₀ の近く：<i>A</i> は ω ≈ ${f(M.W_PEAK, 3)} でピークとなり <i>A</i> ≈ ${f(M.A_PEAK)} です。ちょうど ω = 1 では <i>A</i> = 1/<i>c</i> = ${f(M.amp(1), 0)}、φ = π/2 です。</li>
        <li>速い外力：<i>A</i> → 0 で、質量は押す向きと逆に動きます（φ → π）。</li>
      </ul>
      <p>減衰が小さいほど、ピークは高く狭くなります。同じ方程式が RLC 回路 ${t(String.raw`Lq'' + Rq' + q/C = E(t)`)} を動かします。質量にはインダクタンス、減衰には抵抗、剛性には 1/<i>C</i> が対応します。ラジオは、ピークをその局の周波数に合わせて1つの局に同調します。</p>`,
    cam: both(24), lit: 'response', look: {}, scene: 'steady',
    fig: "A(ω) と定常状態",
  },
];

const ff = (x, n = 2) => f(x, n);
const tr = s => M.grow(M.clk(s, 'res'), M.RES_T);
export const PLATES = {
  mass: { text: "ばねにつながれた減衰のない質量、m = 1、k = 1：固有角振動数 1 rad/s、周期 2π。", facts: s => [['y', ff(M.res(tr(s)))]] },
  push: { text: "外力 cos t。ちょうど固有振動数です。", facts: s => [['F(t)', ff(Math.cos(tr(s)))]] },
  resEnvelope: { text: "直線 ±t/2。応答は1回の揺れごとに1度これに触れます。", facts: s => [['t/2', ff(tr(s) / 2)]] },
  resTrace: { text: "y = (t/2) sin t：揺れるたびに、前より少し大きくなります。", facts: s => [['t', ff(tr(s), 1)], ['y', ff(M.res(tr(s)))]] },
  particular: { text: "Y = t：At + B と置き、t の項と定数項を比べると A = 1、B = 0 となります。", facts: () => [['A', `${M.UA}`], ['B', `${M.UB}`]] },
  undFamily: { text: "ほかの初期条件での解。指数関数の項は消えるので、どれもこの直線に合流します。", facts: () => [["(c₁, c₂)", M.UND_FAMILY.map(p => `(${p.map(v => ff(v, 0)).join(', ')})`).join(' ')]] },
  undIVP: { text: "y(0) = 1、y′(0) = 0 の解：c₁ = 1、c₂ = 0。", facts: () => [['y(5)', ff(M.UND_IVP(5), 4)]] },
  undLive: { text: "c₁ と c₂ が円を描くときのもう1つの解。", facts: s => { const [a, b] = M.undC(M.clk(s, 'undet')); return [['c₁', ff(a)], ['c₂', ff(b)]]; } },
  vpBasis: { text: "y″ + y = 0 の解。そのロンスキアンは cos²t + sin²t = 1 です。", facts: () => [['W', '1']] },
  vpEdges: { text: "sec t は ±π/2 で定義されないので、解はその間にあります。", facts: () => [['π/2', ff(Math.PI / 2, 4)]] },
  vpY: { text: "定数変化法による特殊解。", facts: s => { const t = M.vpT(M.clk(s, 'varpar')); return [['t', ff(t)], ['Y', ff(M.Yv(t), 3)]]; } },
  vpNow: { text: "u₁ cos t = cos t ln(cos t)（灰色）と u₂ sin t = t sin t（青）を積み重ねて Y を作ります。",
    facts: s => { const t = M.vpT(M.clk(s, 'varpar')); return [["u₁ cos t", ff(M.u1(t) * Math.cos(t), 3)], ["u₂ sin t", ff(t * Math.sin(t), 3)]]; } },
  beatEnvelope: { text: `±${ff(M.BAMP)} sin(0.1t)。青い点は t = 10π でゼロに戻る所です。`, facts: () => [['amplitude', ff(M.BAMP)], ["無音になる間隔", ff(M.BEAT_HALF, 1)]] },
  beatSol: { text: "完全な解：包絡線の内側の 0.9 の波。", facts: () => [['fast', '0.9'], ['slow', '0.1']] },
  beatNow: { text: "時間とともに変わる応答。", facts: s => { const t = M.grow(M.clk(s, 'beats'), 63); return [['t', ff(t, 1)], ['y', ff(M.beats(t))]]; } },
  response: { text: "c = 0.25 での、外力の振動数に対する定常振幅。", facts: () => [['A(0)', '1'], ['A(1)', ff(M.amp(1))]] },
  peak: { text: `最大の応答、ω = √(1 − c²/2) ≈ ${ff(M.W_PEAK, 4)}。`, facts: () => [['ω', ff(M.W_PEAK, 4)], ['A', ff(M.A_PEAK, 3)]] },
  drive: { text: "現在の外力の振動数とその振幅。", facts: s => { const w = M.steadyW(M.clk(s, 'steady')); return [['ω', ff(w)], ['A', ff(M.amp(w), 3)], ['φ', `${ff(M.phase(w), 3)} rad`]]; } },
  forcing: { text: "押す力 cos ωt。", facts: s => [['ω', ff(M.steadyW(M.clk(s, 'steady')))]] },
  steadyState: { text: "過渡状態のあとに残るもの：同じ振動数で、A(ω) 倍に拡大され、φ だけ遅れます。", facts: s => { const w = M.steadyW(M.clk(s, 'steady')); return [['A', ff(M.amp(w), 3)], ['φ', `${ff(M.phase(w), 3)} rad`]]; } },
};
