// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const PLANE_CAM = { target: [ST.plane - 0.4, -0.4, 0], az: 24, el: 14, dist: 30 };

export const PAGES = [
  {
    kicker: "第2章", title: "波動関数", sub: "ボルンの規則とシュレーディンガー方程式",
    body: `
      <p class="lede">量子力学では、粒子について知りうるすべてのことが、複素数の値をとる1つの関数、すなわち<b>波動関数</b> Ψ(<i>x</i>, <i>t</i>) に含まれています。それは何かの媒質の中の波ではなく、直接測定することもできません。与えるのは確率です。</p>
      <p>図は複素数の波をらせんとして描いています。実部は紙面の上向き、虚部は手前向きです。各点には大きさと位相があり、時間が進むと位相が回ります。</p>
      <p>この章では規則を整理します。Ψ が何を意味するか(ボルンの規則)、そこから平均をどう求めるか(期待値)、運動量がどう入るか(演算子として)、Ψ が時間とともにどう変わるか(シュレーディンガー方程式)、そして確率が決して変わらない特別な状態(定常状態)です。</p>`,
    cam: PLANE_CAM, lit: 'wave1', look: {}, scene: 'plane',
    fig: "らせんとして描いた複素数の波",
  },
  {
    kicker: '2.1', title: "ボルンの規則", sub: "|Ψ|² は確率密度",
    body: `
      <p class="lede">マックス・ボルンの解釈(1926年)では、時刻 <i>t</i> に粒子が <i>a</i> と <i>b</i> の間に見つかる確率は、そこでの |Ψ|<sup>2</sup> の下の面積です。</p>
      <div class="eq">${tex(String.raw`P(a < x < b) = \int_a^b |\Psi(x,t)|^2\,dx, \qquad |\Psi|^2 = \Psi^*\Psi`)}</div>
      <p>つまり |Ψ|<sup>2</sup> は<i>単位長さあたり</i>の確率で、Ψ の単位は 1/√長さ です。粒子はどこかにいるので、全体は 1 でなければなりません。これを満たす波動関数は<b>規格化</b>されています。</p>
      <div class="eq">${tex(String.raw`\int_{-\infty}^{\infty} |\Psi(x,t)|^2\,dx = 1`)}</div>
      <p><b>規格化。</b>0 から <i>L</i> までの箱の中で Ψ = <i>A x</i>(<i>L</i> − <i>x</i>)、外側で 0 とします。すると ∫<i>A</i><sup>2</sup><i>x</i><sup>2</sup>(<i>L</i> − <i>x</i>)<sup>2</sup> <i>dx</i> = <i>A</i><sup>2</sup><i>L</i><sup>5</sup>/${M.NORM_A2} なので、<i>A</i> = √(${M.NORM_A2}/<i>L</i><sup>5</sup>) です。</p>
      <p><b>例。</b>図の状態は、幅 <i>L</i> の箱の最低準位にある粒子で、ψ = √(2/<i>L</i>) sin(π<i>x</i>/<i>L</i>) です。最初の 1/4 に見つかる確率は、</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{2}{L}\int_0^{L/4}\sin^2\frac{\pi x}{L}\,dx = \frac14 - \frac{1}{2\pi} \\ &= ${M.BORN_P.toFixed(4)}\end{aligned}`)}</div>
      <p>1/4 より小さいのは、壁の近くで |ψ|<sup>2</sup> が小さいからです。測定は確定した1つの場所を与えます。ボルンの規則が教えるのは、同じように用意した多数の粒子で、各場所がどれだけの頻度で現れるかです。</p>`,
    cam: { target: [ST.born, -0.6, 0], az: 0, el: 4, dist: 27 }, lit: 'area', look: {}, scene: 'born',
    fig: "|ψ|² の下の面積は確率",
  },
  {
    kicker: '2.2', title: "期待値", sub: "多数の測定の平均",
    body: `
      <p class="lede">同じ状態 Ψ に用意した多数の粒子で <i>x</i> を測定します。結果はばらつき、そのヒストグラムが |Ψ|<sup>2</sup> を埋めていきます。その平均が<b>期待値</b>です。</p>
      <div class="eq">${tex(String.raw`\langle x\rangle = \int x\,|\Psi|^2\,dx, \qquad \langle x^2\rangle = \int x^2|\Psi|^2\,dx`)}</div>
      <p>そして、そのばらつきが標準偏差です。</p>
      <div class="eq">${tex(String.raw`\sigma_x = \sqrt{\langle x^2\rangle - \langle x\rangle^2}`)}</div>
      <p>⟨<i>x</i>⟩ は、どの1回の測定でも得られると期待される値ではありません。粒子が決して見つからない場所(節)であることもあります。</p>
      <p><b>例。</b>箱の基底状態で、|ψ|<sup>2</sup> = (2/<i>L</i>) sin<sup>2</sup>(π<i>x</i>/<i>L</i>) です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\langle x\rangle &= \frac{L}{2} \\ \langle x^2\rangle &= L^2\Big(\frac13 - \frac{1}{2\pi^2}\Big) = ${M.X2.toFixed(4)}\,L^2 \\ \sigma_x &= L\sqrt{\frac{1}{12} - \frac{1}{2\pi^2}} = ${M.SIGMA.toFixed(3)}\,L\end{aligned}`)}</div>
      <p>幅 ${M.L} nm の箱の中の電子では、σ<sub><i>x</i></sub> = ${M.SIGMA.toFixed(2)} nm です。図は ${M.EXP.n} 回の測定を描いていて、回数が増えるにつれて、平均とばらつきがこれらの値に落ち着きます。</p>
      <p>同じやり方は <i>x</i> の任意の関数に使えます。たとえば ⟨<i>V</i>⟩ = ∫<i>V</i>(<i>x</i>)|Ψ|<sup>2</sup> <i>dx</i> です。</p>`,
    cam: { target: [ST.expect, -0.4, 0], az: 0, el: 4, dist: 27 }, lit: 'mean', look: {}, scene: 'expect',
    fig: "測定が |ψ|² を埋めていく",
  },
  {
    kicker: '2.3', title: "演算子としての運動量", sub: "p̂ = −iħ ∂/∂x",
    body: `
      <p class="lede">波数が確定した波 Ψ = <i>e</i><sup><i>i</i>(<i>kx</i> − ω<i>t</i>)</sup> は、ド・ブロイの運動量 <i>p</i> = ħ<i>k</i> をもちます。これを微分すると、その <i>k</i> が前に出てきます。</p>
      <div class="eq">${tex(String.raw`-i\hbar\frac{\partial}{\partial x}e^{i(kx-\omega t)} = \hbar k\,e^{i(kx-\omega t)}`)}</div>
      <p>そこで量子力学では、運動量は<b>演算子</b>、つまり Ψ に作用する指示になります。</p>
      <div class="eq">${tex(String.raw`\hat p = -i\hbar\frac{\partial}{\partial x}, \qquad \langle p\rangle = \int \Psi^*\Big(-i\hbar\frac{\partial\Psi}{\partial x}\Big)dx`)}</div>
      <p>平面波は <i>p̂</i> の<b>固有関数</b>です。作用させると、同じ関数に数(その運動量)をかけたものが返ってきます。|Ψ|<sup>2</sup> = 1 がどこでも成り立つことに注意してください。運動量が確定していると、不確定性原理が求めるとおり、位置はまったく不明になります。</p>
      <p><b>例。</b>λ = ${M.PW.lam} nm の電子では <i>k</i> = 2π/λ = ${M.PW_K.toFixed(2)} nm<sup>−1</sup> なので、</p>
      <div class="eq">${tex(String.raw`\begin{aligned}p &= \hbar k = ${ts(M.PW_P, 3)}\ \text{kg}\cdot\text{m/s} \\ E &= \frac{\hbar^2k^2}{2m_e} = ${M.PW_E.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p>箱の中の定常波のような実数の波動関数では ⟨<i>p</i>⟩ = 0 です。上の積分は純虚数になり、期待値は実数でなければならないので、0 になります。これは <i>e</i><sup><i>ikx</i></sup> と <i>e</i><sup>−<i>ikx</i></sup> が半々で、左向きと右向きに動いているものです。</p>`,
    cam: PLANE_CAM, lit: 'wave1', look: {}, scene: 'plane',
    fig: "確定した運動量: e^(ikx)",
  },
  {
    kicker: '2.4', title: "シュレーディンガー方程式", sub: "Ψ が時間とともにどう変わるか",
    body: `
      <p class="lede">エルヴィン・シュレーディンガーの方程式(1926年)は、力学における <i>F</i> = <i>ma</i> にあたる、量子力学の方程式です。現在の Ψ と位置エネルギー <i>V</i>(<i>x</i>) が与えられると、それ以後のあらゆる時刻の Ψ が決まります。</p>
      <div class="eq">${tex(String.raw`i\hbar\frac{\partial\Psi}{\partial t} = -\frac{\hbar^2}{2m}\frac{\partial^2\Psi}{\partial x^2} + V(x)\Psi`)}</div>
      <p>右辺は<b>ハミルトニアン</b>、つまり全エネルギーの演算子 <i>Ĥ</i> = <i>p̂</i><sup>2</sup>/2<i>m</i> + <i>V</i> が Ψ に作用したものです。</p>
      <p>自由粒子(<i>V</i> = 0)では、ħω = ħ<sup>2</sup><i>k</i><sup>2</sup>/2<i>m</i>、つまり <i>E</i> = <i>p</i><sup>2</sup>/2<i>m</i> であれば、平面波が解になります。ω は <i>k</i><sup>2</sup> に比例して増えるので、波数を2倍にすると位相は4倍の速さで回ります(図の2つのらせん)。波の山は<b>位相速度</b> ω/<i>k</i> = ħ<i>k</i>/2<i>m</i>、つまり粒子の速さの半分で動きます。${M.PW.lam} nm の電子では、<i>v</i> = <i>p</i>/<i>m</i> = ${sci(M.PW_V)} m/s で、山は ${sci(M.PW_VPH)} m/s です。(第4章では、波束、つまり粒子そのものが、本来の速さで動くことを示します。)</p>
      <p>方程式は線形です。Ψ<sub>1</sub> と Ψ<sub>2</sub> が解なら、<i>c</i><sub>1</sub>Ψ<sub>1</sub> + <i>c</i><sub>2</sub>Ψ<sub>2</sub> も解です。これが二重スリットの背後にある<b>重ね合わせの原理</b>です。そして、全確率を常に 1 に保つので、一度規格化した波動関数は規格化されたままです。</p>`,
    cam: PLANE_CAM, lit: 'wave2', look: {}, scene: 'plane',
    fig: "k が2倍なら ω は4倍",
  },
  {
    kicker: '2.5', title: "定常状態", sub: "変数分離",
    body: `
      <p class="lede"><i>V</i> が時間に依存しないとき、Ψ(<i>x</i>, <i>t</i>) = ψ(<i>x</i>)φ(<i>t</i>) と置いてみます。方程式は2つに分かれます。φ(<i>t</i>) = <i>e</i><sup>−<i>iEt</i>/ħ</sup> であり、ψ は<b>時間に依存しないシュレーディンガー方程式</b>を満たさなければなりません。</p>
      <div class="eq">${tex(String.raw`-\frac{\hbar^2}{2m}\frac{d^2\psi}{dx^2} + V\psi = E\psi, \quad\text{that is}\quad \hat H\psi = E\psi`)}</div>
      <p>その解は、エネルギーが確定した状態です。どの状態でも位相だけが回るので、|Ψ|<sup>2</sup> = |ψ|<sup>2</sup> は決して変わりません。これが<b>定常状態</b>です(図の上)。その中ではどの期待値も一定です。</p>
      <p>動くものはすべて、異なるエネルギーの定常状態の重ね合わせです。そのうちの2つでは、</p>
      <div class="eq">${tex(String.raw`|\Psi|^2 = \tfrac12\big[\psi_1^2 + \psi_2^2 + 2\psi_1\psi_2\cos\big((E_2 - E_1)t/\hbar\big)\big]`)}</div>
      <p>これは周期 <i>h</i>/(<i>E</i><sub>2</sub> − <i>E</i><sub>1</sub>) で左右に揺れ動きます(下)。</p>
      <p><b>例。</b>幅 ${M.L} nm の箱の中の電子は、<i>E</i><sub>1</sub> = ${M.E1.toFixed(3)} eV、<i>E</i><sub>2</sub> = 4<i>E</i><sub>1</sub> = ${M.E2.toFixed(3)} eV です(第3章)。(ψ<sub>1</sub> + ψ<sub>2</sub>)/√2 では、</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T &= \frac{h}{E_2 - E_1} = \frac{${ts(M.H_EV, 3)}\ \text{eV}\cdot\text{s}}{${M.DE.toFixed(3)}\ \text{eV}} = ${M.PERIOD.toFixed(2)}\ \text{fs} \\ \langle x\rangle &= \frac{L}{2} - \frac{16L}{9\pi^2}\cos\omega t\end{aligned}`)}</div>
      <p>⟨<i>x</i>⟩ は中央の両側に ${M.XAMP.toFixed(3)}<i>L</i> だけ振れます。エネルギーを測ると、${M.E1.toFixed(3)} eV か ${M.E2.toFixed(3)} eV がそれぞれ半分ずつの確率で得られ、平均の ${M.E_MEAN.toFixed(3)} eV が得られることはありません。</p>`,
    cam: { target: [ST.slosh, -1.4, 0], az: 14, el: 8, dist: 30 }, lit: 'super', look: {}, scene: 'slosh',
    fig: "定常状態と、揺れ動く2つの状態",
  },
];

export const PLATES = {
  wave1: { text: "らせんとして描いた平面波 e^(i(kx − ωt))。実部は上向き、虚部は手前向き。左端の矢印は、x = 0 での ψ を複素平面上の点として表したもので、ω で回る。", facts: () => [['momentum', "p = ħk"], ['|ψ|²', "どこでも 1"]] },
  wave2: { text: "2倍の波数をもつ波。運動量は2倍、エネルギーは4倍なので、位相は4倍の速さで回る。", facts: () => [['k', '2k'], ["ω = ħk²/2m", '4ω']] },
  modsq: { text: "平面波の確率密度。どの x でも同じ。運動量が確定していると、位置はまったく不明になる。", facts: () => [['|e^(iθ)|²', '1']] },
  walls: { text: "無限に深い井戸型ポテンシャルの壁。粒子はその外側にはいられないので、そこでは ψ は 0。", facts: () => [['width', 'L']] },
  psi: { text: "波動関数そのもの。その値は確率ではなく、負にも複素数にもなりうる。", facts: () => [['ψ(x)', "√(2/L) sin(πx/L)"], ['units', '1/√length']] },
  rho: { text: "確率密度 |ψ|²。単位長さあたりの確率で、全体の面積は 1。", facts: () => [['peak', "x = L/2 で 2/L"], ['area', '1']] },
  area: { text: "粒子が 0 と b の間に見つかる確率。b までの |ψ|² の下の面積。", facts: s => { const b = M.bornB(s.c); return [['b', `${b.toFixed(2)}L`], ['P(0 < x < b)', M.wellP(1, b, 1).toFixed(3)]]; } },
  hist: { text: "測定された位置のヒストグラム。それぞれ、同じ状態にある新しい粒子での測定で、面積が 1 になるようにスケールしている。", facts: s => [['measurements', `${M.expN(s.c)}`]] },
  density: { text: "|ψ|²。測定が積み重なるにつれて、ヒストグラムが近づく曲線。", facts: () => [['⟨x⟩', '0.5L'], ['σx', `${M.SIGMA.toFixed(3)}L`]] },
  mean: { text: "測定の累積平均。⟨x⟩ = ∫x|ψ|² dx = L/2 に近づく。", facts: s => { const n = M.expN(s.c); return [["ここまでの平均", n > 1 ? `${M.runMean(n).toFixed(3)}L` : '—'], ['⟨x⟩', '0.500L']]; } },
  spread: { text: "平均の両側に標準偏差1つ分。σx に近づく。", facts: s => { const n = M.expN(s.c); return [["ここまでのばらつき", n > 1 ? `${M.runSigma(n).toFixed(3)}L` : '—'], ['σx', `${M.SIGMA.toFixed(3)}L`]]; } },
  stat: { text: "基底状態 Ψ₁ = φ₁(x)e^(−iE₁t/ħ)。形は決して変わらず、位相だけが回る。", facts: () => [["E₁(1 nm、電子)", `${M.E1.toFixed(3)} eV`]] },
  statrho: { text: "|Ψ₁|² = |φ₁|²。位相が打ち消し合うので、確率密度はどの瞬間でも同じ。", facts: () => [["時間とともに変化する", 'no']] },
  super: { text: "(φ₁ + φ₂)/√2 の |Ψ|²。交差項が (E₂ − E₁)/ħ で回るので、確率が一方の側から他方の側へ揺れ動く。", facts: s => [['period', `${M.PERIOD.toFixed(2)} fs`], ["現在の ⟨x⟩", `${M.xMean(M.sloshW(s.c)).toFixed(2)}L`]] },
  xmean: { text: "⟨x⟩ = L/2 − (16L/9π²) cos ωt。井戸の中央を中心に振れる。", facts: s => [['⟨x⟩', `${M.xMean(M.sloshW(s.c)).toFixed(3)}L`], ['amplitude', `${M.XAMP.toFixed(3)}L`]] },
};
