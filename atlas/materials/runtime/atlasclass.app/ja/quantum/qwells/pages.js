// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const OSC_CAM = { target: [ST.osc + 0.6, -0.2, 0], az: 0, el: 4, dist: 29 };
const S = M.FIN.states;

export const PAGES = [
  {
    kicker: "第3章", title: "束縛状態", sub: "井戸型ポテンシャル、エネルギー準位、調和振動子",
    body: `
      <p class="lede">粒子を、壁、ばね、引力のいずれかで1つの領域に閉じ込めると、そのエネルギーはもう任意の値をとれません。収まる定常波だけが許され、それぞれが固有のエネルギーをもちます。ここが、量子力学の「量子」の由来です。</p>
      <p>図は最も単純な場合を示しています。通り抜けられない2つの壁の間に閉じ込められた粒子です。許されるエネルギーは 1、4、9、16…と増え、許される状態はどれも、前の状態より山が1つ多い定常波です。</p>
      <p>この章では、3つのポテンシャル、すなわち無限に深い井戸型ポテンシャル、有限の井戸、調和振動子について、時間に依存しないシュレーディンガー方程式 <i>Ĥ</i>ψ = <i>E</i>ψ を解き、どんな状態もこれらのエネルギー状態からつくられることを示します。</p>`,
    cam: { target: [ST.well - 0.4, 0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'wstates', look: {}, scene: 'well',
    fig: "箱の中の粒子: 準位は n² に比例",
  },
  {
    kicker: '3.1', title: "無限に深い井戸型ポテンシャル", sub: "Eₙ = n²π²ħ²/2mL²",
    body: `
      <p class="lede">0 &lt; <i>x</i> &lt; <i>L</i> で <i>V</i> = 0、その外側で <i>V</i> = ∞ とします。粒子は壁の中にはいられないので、そこでは ψ = 0 で、ψ は連続なので ψ(0) = ψ(<i>L</i>) = 0 です。内側では、方程式は −(ħ<sup>2</sup>/2<i>m</i>)ψ″ = <i>E</i>ψ で、解は sin <i>kx</i>、<i>E</i> = ħ<sup>2</sup><i>k</i><sup>2</sup>/2<i>m</i> です。</p>
      <p><i>x</i> = <i>L</i> で 0 になるには <i>kL</i> = <i>n</i>π が必要で、箱の幅に半波長が整数個入ることを意味します。したがって、</p>
      <div class="eq">${tex(String.raw`\psi_n(x) = \sqrt{\frac{2}{L}}\sin\frac{n\pi x}{L}, \qquad E_n = \frac{n^2\pi^2\hbar^2}{2mL^2}, \quad n = 1, 2, 3, \dots`)}</div>
      <p><i>n</i> = 0 はありません。ψ がどこでも 0 になってしまうからです。最低エネルギーは 0 ではなく、これは閉じ込められた粒子に対して不確定性原理が求めるとおりです。</p>
      <p><b>例。</b>幅 ${M.L} nm の箱の中の電子を考えます。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E_1 &= \frac{\pi^2(\hbar c)^2}{2m_ec^2L^2} = \frac{\pi^2(197.3\ \text{eV}\cdot\text{nm})^2}{2(511\,000\ \text{eV})(1\ \text{nm})^2} \\ &= ${M.E[0].toFixed(3)}\ \text{eV}\end{aligned}`)}</div>
      <p>したがって <i>E</i><sub>2</sub> = ${M.E[1].toFixed(3)} eV、<i>E</i><sub>3</sub> = ${M.E[2].toFixed(3)} eV です。2 から 1 に落ちると ${(M.E[1] - M.E[0]).toFixed(3)} eV を放出し、これは波長 ${f(M.LAM21, 0)} nm の赤外線の光子です。箱の幅を半分にすると、すべての準位が4倍に上がります。これが、小さい量子ドットほど青く光る理由です。</p>
      <p>原子核の大きさの箱(${M.NUC.L} fm)に閉じ込められた陽子では <i>E</i><sub>1</sub> = ${M.NUC_E1.toFixed(1)} MeV です。質量が重く、箱がはるかに小さいため、エネルギーのスケールは eV から MeV、つまり原子核物理のエネルギーに移ります。</p>`,
    cam: { target: [ST.well - 0.4, 0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'wlevels', look: {}, scene: 'well',
    fig: "準位は E₁ の 1、4、9、16 倍",
  },
  {
    kicker: '3.2', title: "重ね合わせと完全性", sub: "どんな状態も φₙ の和",
    body: `
      <p class="lede">井戸の状態は<b>正規直交</b>で、∫ψ<sub><i>m</i></sub>ψ<sub><i>n</i></sub> <i>dx</i> = δ<sub><i>mn</i></sub>(<i>m</i> = <i>n</i> なら 1、そうでなければ 0)であり、さらに<b>完全</b>です。箱の中の許されるどんな関数も、それらの和(フーリエ正弦級数)で表せます。</p>
      <div class="eq">${tex(String.raw`\Psi(x,0) = \sum_n c_n\psi_n(x), \qquad c_n = \int \psi_n(x)\,\Psi(x,0)\,dx`)}</div>
      <p>各項は固有の位相 <i>e</i><sup>−<i>iE<sub>n</sub>t</i>/ħ</sup> で時間発展し、これによってどんな初期状態に対しても方程式が解けます。係数にも意味があります。エネルギーの測定で <i>E</i><sub><i>n</i></sub> が得られる確率は |<i>c</i><sub><i>n</i></sub>|<sup>2</sup> なので、</p>
      <div class="eq">${tex(String.raw`\sum_n |c_n|^2 = 1, \qquad \langle H\rangle = \sum_n |c_n|^2 E_n`)}</div>
      <p>図は、箱の左半分に一様に広がった粒子を、1項ずつ組み立てています。係数 |<i>c</i><sub><i>n</i></sub>|<sup>2</sup>(青)は各エネルギーが得られる確率で、足していくと 1 に近づきます。</p>
      <p><b>例。</b>Ψ = √(30/<i>L</i><sup>5</sup>) <i>x</i>(<i>L</i> − <i>x</i>) では、奇数の <i>n</i> に対して <i>c</i><sub><i>n</i></sub> = 8√15/(<i>n</i>π)<sup>3</sup>、偶数の <i>n</i> に対して 0 です(この状態は中央について対称なので、反対称な状態は含まれません)。すると、</p>
      <div class="eq">${tex(String.raw`|c_1|^2 = \frac{960}{\pi^6} = ${M.PAR_C1SQ.toFixed(4)}, \qquad \langle H\rangle = \frac{5\hbar^2}{mL^2} = ${M.PAR_H.toFixed(4)}\,E_1`)}</div>
      <p>この放物線はほぼ基底状態そのものであり、平均エネルギーは <i>E</i><sub>1</sub> をわずかに上回るだけです。それを下回ることは決してありません。最低準位より低い ⟨<i>H</i>⟩ をもつ状態はなく、これが変分法の考え方です。</p>`,
    cam: { target: [ST.expand, -1.6, 0], az: 0, el: 4, dist: 28 }, lit: 'sum', look: {}, scene: 'expand',
    fig: "φₙ から状態を組み立てる",
  },
  {
    kicker: '3.3', title: "有限の井戸型ポテンシャル", sub: "禁制領域にしみ出す裾",
    body: `
      <p class="lede">壁を有限にします。幅 <i>L</i> の井戸の内側で <i>V</i> = 0、外側で <i>V</i> = <i>V</i><sub>0</sub> とします。束縛状態(<i>E</i> &lt; <i>V</i><sub>0</sub>)では、内側の ψ はこれまでと同じように振動します。古典的な粒子がけっしていられない外側では、方程式は ψ″ = κ<sup>2</sup>ψ となり、</p>
      <div class="eq">${tex(String.raw`\kappa = \frac{\sqrt{2m(V_0 - E)}}{\hbar}, \qquad \psi \propto e^{-\kappa|x|}`)}</div>
      <p>波は壁の中にしみ込み、<b>しみ込みの深さ</b> 1/κ の程度で減衰します。壁で ψ と ψ′ をつなぐと、特定のエネルギーだけが満たす条件が得られます。<i>z</i> = <i>kL</i>/2、<i>z</i><sub>0</sub> = (<i>L</i>/2)√(2<i>mV</i><sub>0</sub>)/ħ とすると、偶関数の状態は <i>z</i> tan <i>z</i> = √(<i>z</i><sub>0</sub><sup>2</sup> − <i>z</i><sup>2</sup>)、奇関数の状態は −<i>z</i> cot <i>z</i> = √(<i>z</i><sub>0</sub><sup>2</sup> − <i>z</i><sup>2</sup>) を満たし、数値的に解きます。</p>
      <p><b>例。</b>深さ ${M.FW.V0.toFixed(2)} eV、幅 ${M.FW.L.toFixed(2)} nm の井戸の中の電子では <i>z</i><sub>0</sub> = ${M.FIN.z0.toFixed(3)} で、束縛状態は ${M.FIN_N} 個許されます(<i>z</i><sub>0</sub> が π/2 を超えるごとに1つで、切り上げます)。</p>
      <table class="data">
        <tr><th></th>${S.map((_, j) => `<td><i>n</i> = ${j + 1}</td>`).join('')}</tr>
        <tr><th><i>E</i> (eV)</th>${S.map(s => `<td>${s.E.toFixed(3)}</td>`).join('')}</tr>
        <tr><th>無限に深い井戸</th>${M.FIN_INF.map(e => `<td>${e.toFixed(3)}</td>`).join('')}</tr>
        <tr><th>1/κ (nm)</th>${M.FIN_DEPTH.map(d => `<td>${d.toFixed(3)}</td>`).join('')}</tr>
      </table>
      <p>どの準位も、無限に深い井戸の準位より下にあります。しみ出すことで波は実質的に広くなり、波長が長くなるからです。縁に最も近い最上位の状態が、最も遠くまでしみ出します。1次元の井戸は、どれほど浅くても、少なくとも1つの束縛状態をもちます。</p>`,
    cam: { target: [ST.finite + 0.3, -0.6, 0], az: 0, el: 4, dist: 28 }, lit: 'bound', look: {}, scene: 'finite',
    fig: "3つの束縛状態。壁の中にしみ出す",
  },
  {
    kicker: '3.4', title: "調和振動子", sub: "Eₙ = (n + ½)ħω",
    body: `
      <p class="lede">なめらかな谷の底の近くでは、ポテンシャルはどれも放物線 <i>V</i> = ½<i>m</i>ω<sup>2</sup><i>x</i><sup>2</sup> になります。そのため量子調和振動子は、分子の振動、固体中の原子、そしてプランクが推測したように光の各モードを表します。</p>
      <p>その準位は等間隔です。</p>
      <div class="eq">${tex(String.raw`E_n = \Big(n + \frac12\Big)\hbar\omega, \quad n = 0, 1, 2, \dots \qquad \psi_0 = \Big(\frac{m\omega}{\pi\hbar}\Big)^{1/4}e^{-m\omega x^2/2\hbar}`)}</div>
      <p>基底状態は、<b>零点エネルギー</b> ½ħω をもつガウス関数です。振動子は完全に静止することが決してできません。各 φ<sub><i>n</i></sub> は、そのガウス関数に <i>n</i> 次のエルミート多項式をかけたもので、<i>n</i> 個の節をもちます。</p>
      <p>エネルギー <i>E</i> の古典的な振動子は、<i>V</i> = <i>E</i> のところで折り返します。量子的な振動子は、その<b>折り返し点</b>の外側でも見つかります。基底状態では、時間の ${(100 * M.HO_OUTSIDE).toFixed(1)}% です(1 − erf 1、赤い裾)。</p>
      <p><b>例。</b>一酸化炭素は、波数 ${M.CO.nu} cm<sup>−1</sup> の赤外線を吸収します。<i>n</i> = 0 から 1 への遷移です。結合をばねとして扱うと、</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\hbar\omega &= hc\,\tilde\nu = ${M.CO_HW.toFixed(4)}\ \text{eV}, \quad \lambda = ${M.CO_LAM.toFixed(2)}\ \mu\text{m} \\ E_0 &= \tfrac12\hbar\omega = ${M.CO_ZPE.toFixed(3)}\ \text{eV} \\ \sqrt{\hbar/\mu\omega} &= ${M.CO_X0.toFixed(1)}\ \text{pm}\end{aligned}`)}</div>
      <p>ここで μ = ${(M.CO_MU / M.U).toFixed(3)} u は C と O の換算質量です。絶対零度でも、2つの原子は約 ${M.CO_X0.toFixed(0)} pm だけ揺れ動きます。結合の長さは 113 pm です。</p>`,
    cam: OSC_CAM, lit: 'outside', look: {}, scene: 'osc',
    fig: "放物線の中の等間隔な準位",
  },
  {
    kicker: '3.5', title: "はしご演算子", sub: "a⁺ と a⁻ が準位を上り下りする",
    body: `
      <p class="lede">ディラックは、微分方程式を解かずに振動子の準位を見つけました。次のように定義します。</p>
      <div class="eq">${tex(String.raw`\hat a_\pm = \frac{1}{\sqrt{2\hbar m\omega}}\big(\mp i\hat p + m\omega\hat x\big)`)}</div>
      <p>[<i>x̂</i>, <i>p̂</i>] = <i>i</i>ħ(第5章)から、次が導かれます。</p>
      <div class="eq">${tex(String.raw`[\hat a_-, \hat a_+] = 1, \qquad \hat H = \hbar\omega\Big(\hat a_+\hat a_- + \frac12\Big)`)}</div>
      <p>したがって <i>Ĥ</i>(<i>â</i><sub>+</sub>ψ) = (<i>E</i> + ħω)(<i>â</i><sub>+</sub>ψ) となり、<i>â</i><sub>+</sub> はエネルギー <i>E</i> の状態を <i>E</i> + ħω の状態に、<i>â</i><sub>−</sub> は <i>E</i> − ħω の状態に変えます。これらが<b>上昇演算子と下降演算子</b>です。規格化された状態 |<i>n</i>⟩ では、</p>
      <div class="eq">${tex(String.raw`\hat a_+|n\rangle = \sqrt{n+1}\,|n+1\rangle, \qquad \hat a_-|n\rangle = \sqrt{n}\,|n-1\rangle`)}</div>
      <p>エネルギーはポテンシャルの底より下にはならないので、はしごには最下段があるはずです。<i>â</i><sub>−</sub>|0⟩ = 0 です。この1階の方程式から、ガウス型の基底状態がすぐに得られ、<i>Ĥ</i>|0⟩ = ½ħω|0⟩ です。ほかの状態はすべて |<i>n</i>⟩ = (<i>â</i><sub>+</sub>)<sup><i>n</i></sup>|0⟩/√<i>n</i>! です。</p>
      <p>同じ代数は物理のあらゆるところで使われます。光の量子論では、<i>â</i><sub>+</sub> はあるモードに光子を1個つくり、<i>â</i><sub>−</sub> は1個消します。プランクのかたまり <i>nhf</i> は、このはしごの段です。</p>`,
    cam: OSC_CAM, lit: 'ladder', look: {}, scene: 'osc',
    fig: "a⁺ で上がり、a⁻ で下がる",
  },
];

export const PLATES = {
  walls: { text: "無限に高い壁。粒子は壁の中には決していられないので、波動関数は両端で 0。", facts: () => [["幅 L", `${M.L} nm(電子)`]] },
  wlevels: { text: "許されるエネルギー Eₙ = n²E₁ を縮尺どおりに描いたもの。最低準位の 1、4、9、16 倍。", facts: () => M.E.map((e, i) => [`E${'₁₂₃₄'[i]}`, `${e.toFixed(3)} eV`]) },
  wstates: { text: "定常状態を、それぞれの準位の上に描いたもの。箱の幅に半波長が整数個入る。それぞれが固有の振動数 Eₙ/ħ で脈動する。", facts: () => [['φₙ', "√(2/L) sin(nπx/L)"], ["内側の節", "n − 1"]] },
  target: { text: "組み立てる状態。粒子が箱の左半分に一様に広がっていて、そこでは ψ = √(2/L)、ほかでは 0。", facts: () => [['cₙ', "2(1 − cos(nπ/2))/(nπ)"]] },
  sum: { text: "最初の N 項 cₙφₙ の和。項が増えるたびに段が鋭くなるが、跳びのところのオーバーシュートは決してなくならない(ギブス現象)。", facts: s => [['terms', `${M.expandN(s.c)}`]] },
  coefs: { text: "各 |cₙ|²:エネルギーの測定で Eₙ が得られる確率。4項おきに 0 になる。", facts: s => { const N = M.expandN(s.c); return [['|c₁|²', (M.cHalf(1) ** 2).toFixed(3)], ['|c₂|²', (M.cHalf(2) ** 2).toFixed(3)], [`n = ${N} までの和`, M.HALF_SUM(N).toFixed(3)]]; } },
  pot: { text: `有限の井戸。内側では V = 0、外側では ${M.FW.V0.toFixed(2)} eV。`, facts: () => [["深さ V₀", `${M.FW.V0.toFixed(2)} eV`], ['width', `${M.FW.L.toFixed(2)} nm`], ['z₀', M.FIN.z0.toFixed(3)]] },
  leak: { text: "E < V のところは、古典的な粒子は決していられない。量子的な粒子はそこで見つかり、その波は e^(−κ|x|) のように減衰する。", facts: () => S.map((s, j) => [`1/κ、準位 ${j + 1}`, `${M.FIN_DEPTH[j].toFixed(3)} nm`]) },
  flevels: { text: "3つの束縛準位。両側の減衰する裾を、内側の波とつなげることができるエネルギー。", facts: () => S.map((s, j) => [`level ${j + 1}`, `${s.E.toFixed(3)} eV`]) },
  olevels: { text: "振動子の準位 (n + ½)ħω。等間隔で、底から半段上から始まる。", facts: () => [['spacing', 'ħω'], ['lowest', '½ħω']] },
  ostates: { text: "定常状態 φₙ を、それぞれの準位の上に描いたもの。n 個の節をもち、n が大きいほど広がり、それぞれ (n + ½)ω で脈動する。", facts: () => [['φ₀', "ガウス関数"], ['φₙ', 'Hₙ(ξ)e^(−ξ²/2)']] },
  inf: { text: "比較のために、同じ幅の無限に深い井戸の最初の2つの準位。有限の井戸の準位のほうが低い。", facts: () => M.FIN_INF.slice(0, 2).map((e, j) => [`level ${j + 1}`, `${e.toFixed(3)} eV`]) },
  bound: { text: "各準位の上に描いた束縛状態。内側は余弦または正弦、外側は減衰する指数関数。", facts: () => S.map((s, j) => [`E${'₁₂₃'[j]}`, `${s.E.toFixed(3)} eV`]) },
  parab: { text: "放物線のポテンシャル V = ½mω²x²。ばねにつけた質量、またはなめらかな谷の底。", facts: () => [['ξ', 'x/√(ħ/mω)']] },
  outside: { text: "古典的な折り返し点(ξ = ±1)の外側、V > E のところでの基底状態の確率。", facts: () => [['probability', `${(100 * M.HO_OUTSIDE).toFixed(1)}%`]] },
  ladder: { text: "上昇演算子 a⁺ は状態を1段、ħω だけ上げ、下降演算子 a⁻ は下げる。|0⟩ より下には何もない。a⁻|0⟩ = 0。", facts: s => { const l = M.ladderAt(s.c); return [['state', `|${Math.round(l.n)}⟩`], ['energy', `${M.hoE(Math.round(l.n))} ħω`]]; } },
};
