// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const eV = (x, n = 2) => `${f(x, n)} eV`;

export const PAGES = [
  {
    kicker: "第1章", title: "量子という考え方", sub: "とびとびのエネルギーと、波としての粒子",
    body: `
      <p class="lede">電子を1個ずつ二重スリットに撃ちます。どの電子も、粒子らしく1点に着きます。ところが何千個も撃つと、点は縞模様に積み重なります。両方のスリットを同時に通った波の干渉パターンです。</p>
      <p>日常の経験にあてはまる絵はありません。古典物理学は世界を、位置をもつ粒子と、広がって干渉する波に分けていました。1900年から1927年にかけての一連の実験は、光も物質もその両方であり、どちらでもないことを示しました。波のように伝わり、粒子のように検出されるのです。</p>
      <p>この章はその流れをたどります。プランクのエネルギーのかたまり、アインシュタインの光子、ド・ブロイの物質波、確率ではなく<i>振幅</i>を足さなければならないことを迫る二重スリット、そして粒子を波で記述することからくる不確定性原理です。</p>`,
    cam: { target: [ST.slits - 0.6, -0.4, 0], az: 6, el: 6, dist: 32 }, lit: 'pattern', look: {}, scene: 'slits',
    fig: "電子を1個ずつ撃つと、縞ができる",
  },
  {
    kicker: '1.1', title: "プランクの量子", sub: "黒体放射のスペクトルと E = nhf",
    body: `
      <p class="lede">熱い物体は、温度だけで決まるスペクトルで光ります。1900年ごろ、古典物理学はその曲線を導けませんでした。</p>
      <p>熱い空洞の中の放射を、定常波、つまりモードとして扱います。単位波長あたりのモードの数は 1/λ<sup>4</sup> に比例して増え、古典統計は各モードに平均エネルギー <i>kT</i> を与えます。合わせると<b>レイリー・ジーンズの法則</b>になり、長波長ではよく合いますが、短波長では無限大に発散します。これが「紫外破綻」です(図の青)。</p>
      <p>1900年、マックス・プランクは、振動数 <i>f</i> のモードは整数個のかたまりでしかエネルギーをもてないと仮定して、合う曲線を見つけました(赤)。</p>
      <div class="eq">${tex(String.raw`E_n = nhf, \quad n = 0, 1, 2, \dots`)}</div>
      <p>各 <i>n</i> にボルツマン因子 <i>e</i><sup>−<i>E</i><sub><i>n</i></sub>/<i>kT</i></sup> で重みをつけると、モードの平均エネルギーは次のようになります。</p>
      <div class="eq">${tex(String.raw`\langle E\rangle = \frac{hf}{e^{hf/kT} - 1}`)}</div>
      <p><i>f</i> が低いと、かたまりは <i>kT</i> に比べて小さく、⟨<i>E</i>⟩ → <i>kT</i> という古典的な答えになります。<i>f</i> が高いと、かたまり1つに必要なエネルギーが熱で通常まかなえる量を超えるので、モードはほぼ空のままで、曲線は下がります。</p>
      <p><b>例。</b>太陽の表面はおよそ ${M.SUN.T} K です。${M.SUN.lam} nm のモードを考えます。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}hf &= \frac{hc}{\lambda} = \frac{${M.HC.toFixed(1)}}{${M.SUN.lam}} = ${M.SUN_HF.toFixed(2)}\ \text{eV}, \quad kT = ${M.SUN_KT.toFixed(3)}\ \text{eV} \\ \langle E\rangle &= \frac{${M.SUN_HF.toFixed(2)}}{e^{${M.SUN_X.toFixed(2)}} - 1} = ${M.SUN_AVG.toFixed(4)}\ \text{eV}\end{aligned}`)}</div>
      <p>古典物理学ではそのモードに ${M.SUN_KT.toFixed(2)} eV を与え、約 ${f(M.SUN_RATIO, 0)} 倍も多すぎます。ピークは λ<sub>max</sub> = <i>b</i>/<i>T</i> = ${f(M.SUN_PEAK, 0)} nm にあり(ウィーンの法則、<i>b</i> = ${sci(M.WIEN, 3)} m·K)、可視光の帯の真ん中です。</p>
      <p><i>h</i> = ${sci(M.H, 4)} J·s は<b>プランク定数</b>です。2019年からは定義によって厳密な値とされ、キログラムはこれをもとに定義されています。</p>`,
    cam: { target: [ST.bb, -0.1, 0], az: 0, el: 4, dist: 29 }, lit: 'rj', look: {}, scene: 'bb',
    fig: "プランクの曲線と古典論の曲線",
  },
  {
    kicker: '1.2', title: "光子", sub: "光は量子1個ずつ吸収される",
    body: `
      <p class="lede">1905年、アインシュタインはプランクよりさらに進みました。光そのものが量子(のちに<b>光子</b>と呼ばれる)の形をとり、それぞれが次のエネルギーをもつというのです。</p>
      <div class="eq">${tex(String.raw`E = hf = \frac{hc}{\lambda}, \qquad p = \frac{h}{\lambda}`)}</div>
      <p><b>光電効果</b>がそれを示します。光が金属から電子を飛び出させるのは、どれほど明るくてもしきい振動数より高いときだけです。それより上では、最も速い電子のエネルギーは明るさではなく振動数とともに増えます。光子1個がすべてのエネルギーを電子1個に与え、電子は脱出するのに<b>仕事関数</b> φ を必要とします。</p>
      <div class="eq">${tex(String.raw`K_\text{max} = hf - \phi`)}</div>
      <p><b>例。</b>φ = ${eV(M.PE.phi)} の金属に ${M.PE.lam} nm の光を当てます。<i>hf</i> = ${M.HC.toFixed(1)}/${M.PE.lam} = ${eV(M.PE_E)} なので <i>K</i><sub>max</sub> = ${eV(M.PE_K)} で、最も速い電子は ${sci(M.PE_V)} m/s で飛び出します。しきい値は <i>f</i><sub>0</sub> = φ/<i>h</i> = ${sci(M.PE_F0)} Hz、波長では ${f(M.PE_LAM0, 0)} nm です。ミリカンの測定(1916年)は、直線の傾きがどの金属でも <i>h</i> であることを確かめました。</p>
      <p>光子は運動量ももちます。コンプトン(1923年)は X 線を電子で散乱させ、散乱された波長が次の分だけ長くなることを見つけました。</p>
      <div class="eq">${tex(String.raw`\Delta\lambda = \frac{h}{m_e c}(1 - \cos\theta), \qquad \frac{h}{m_e c} = ${M.COMPTON.toFixed(3)}\ \text{pm}`)}</div>
      <p>これは、光子が <i>p</i> = <i>h</i>/λ をもつとしたときのビリヤードの玉の衝突から出る値とちょうど一致します。θ = ${M.CO.th}° では、ずれは ${M.CO_SHIFT.toFixed(2)} pm です。波長 0.07 nm の X 線では大きいのですが、500 nm の光では見えません。</p>`,
    cam: { target: [ST.photo - 0.3, 0, 0], az: 0, el: 6, dist: 31 }, lit: 'kgraph', look: {}, scene: 'photo',
    fig: "限界以下では電子が出ない",
  },
  {
    kicker: '1.3', title: "物質波", sub: "電子にも λ = h/p",
    body: `
      <p class="lede">1924年、ルイ・ド・ブロイは逆のことを提案しました。光の波が運動量 <i>p</i> = <i>h</i>/λ をもつなら、運動量 <i>p</i> の粒子は次の波長をもつというのです。</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{p}`)}</div>
      <p>静止から電圧 <i>V</i> で加速された電子は <i>p</i> = √(2<i>m</i><sub>e</sub><i>eV</i>) なので、λ = <i>h</i>/√(2<i>m</i><sub>e</sub><i>eV</i>) ≈ 1.226/√<i>V</i> nm です(<i>V</i> はボルト)。</p>
      <p>1927年、ベル研究所のクリントン・デイヴィソンとレスター・ジャーマーは、${M.DG.V} eV の電子をニッケルの結晶に当て、各角度で数えました。計数は ${M.DG.th}° でピークになりました。ニッケル原子の表面の列は ${M.DG.d} nm 間隔で、間隔 <i>d</i> の回折格子は <i>d</i> sin θ = λ となる向きに最初のピークを出します。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{1.226}{\sqrt{${M.DG.V}}} = ${M.DG_LAM.toFixed(3)}\ \text{nm} \\ d\sin\theta &= ${M.DG.d}\sin ${M.DG.th}^\circ \\ &= ${M.DG_BRAGG.toFixed(3)}\ \text{nm}\end{aligned}`)}</div>
      <p>一致は ${f(100 * M.DG_ERR, 1)}% の範囲です。同じ年に G. P. トムソンは薄い金属膜に電子を通して回折の輪を見ました。デイヴィソンとトムソンは1937年のノーベル賞を共同受賞しました。</p>
      <p>なぜ日常生活では見えないのでしょうか。${M.BALL.m} kg の野球のボールが ${M.BALL.v} m/s で飛ぶときの λ = ${sci(M.BALL_LAM)} m は、陽子よりも約 10<sup>19</sup> 倍小さい値です。波の効果が大切になるのは、λ が周囲の大きさと同程度のときだけで、原子の中の電子にとってはそれがすべてです。</p>`,
    cam: { target: [ST.dg - 1.0, 0.6, 0], az: 0, el: 6, dist: 30 }, lit: 'polar', look: {}, scene: 'dg',
    fig: "電子が結晶で回折する",
  },
  {
    kicker: '1.4', title: "二重スリットと1個の電子", sub: "振幅を足してから2乗する",
    body: `
      <p class="lede">電子を二重スリットに、装置の中に常に1個しかないほどゆっくり送ります。どの電子も1点に着きます。それでも点は明るい縞と暗い縞をつくります。クラウス・イェンソンは1961年に、実際のスリットで電子を使って初めてこれを行い、1989年には外村彰の率いる日立のチームが、電子1個ずつ縞ができていく様子を記録しました。</p>
      <p>各電子が片方のスリットだけを通るなら、パターンは1つのスリットのパターンの和 |ψ<sub>1</sub>|<sup>2</sup> + |ψ<sub>2</sub>|<sup>2</sup> となり、暗い縞はありません(青)。実際の量子力学では、各経路に複素数の<b>振幅</b>を与え、振幅を足してから2乗します。</p>
      <div class="eq">${tex(String.raw`P = |\psi_1 + \psi_2|^2 = |\psi_1|^2 + |\psi_2|^2 + 2\,\text{Re}(\psi_1^*\psi_2)`)}</div>
      <p>最後の項が干渉です。2つの振幅がずれて届くところではほかの項を打ち消し、電子はまったく着きません。</p>
      <p><b>例。</b>${M.SL.V} eV の電子では λ = 1.226/√${M.SL.V} = ${M.SL_LAM.toFixed(4)} nm です。スリットの間隔が ${f(M.SL.d * 1e6, 1)} μm、スクリーンまでが ${f(M.SL.D, 1)} m のとき、明るい縞の間隔は次のとおりです。</p>
      <div class="eq">${tex(String.raw`\Delta y = \frac{\lambda D}{d} = \frac{(${ts(M.SL_LAM * 1e-9, 3)})(${M.SL.D.toFixed(1)})}{${ts(M.SL.d, 1)}} = ${M.SL_DY.toFixed(1)}\ \mu\text{m}`)}</div>
      <p>各電子がどちらを通ったかを知るために、スリットに検出器を置くと、縞は消えます。パターンは |ψ<sub>1</sub>|<sup>2</sup> + |ψ<sub>2</sub>|<sup>2</sup> になります。経路がわかると、和から振幅の1つが取り除かれるのです。</p>`,
    cam: { target: [ST.slits - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'pattern', look: {}, scene: 'slits',
    fig: "足すのは振幅であり、確率ではない",
  },
  {
    kicker: '1.5', title: "不確定性原理", sub: "幅の狭い波束には多くの波長が必要",
    body: `
      <p class="lede">波数 <i>k</i> の単一の波は正確な運動量 <i>p</i> = ħ<i>k</i>(ħ = <i>h</i>/2π)をもち、空間全体に広がっています。どこかにいる粒子をつくるには、異なる <i>k</i> の波を足します。ある領域では強め合い、ほかでは打ち消し合って、<b>波束</b>になります。</p>
      <p>波束が狭いほど、必要な <i>k</i> の範囲は広くなります(図は波束を縮めたり緩めたりしています)。ガウス型の波束では、2つの広がり(標準偏差)の積はちょうど ½ です。σ<sub><i>x</i></sub>σ<sub><i>k</i></sub> = ½ です。ほかの形ではもっと大きくなります。<i>p</i> = ħ<i>k</i> なので、これがハイゼンベルクの<b>不確定性原理</b>です(1927年。同じ年にケナードがこの厳密な形を証明しました)。</p>
      <div class="eq">${tex(String.raw`\sigma_x\,\sigma_p \ge \frac{\hbar}{2}, \qquad \hbar = ${ts(M.HBAR, 4)}\ \text{J}\cdot\text{s}`)}</div>
      <p>これは測定器の限界ではありません。波が単一の波長をもちながら1か所にいることができないのと同じように、位置も運動量も確定した粒子は存在しません。</p>
      <p><b>例。</b>電子が σ<sub><i>x</i></sub> = ${M.UN.dx} nm の範囲、つまり原子の大きさ程度に閉じ込められているとします。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\sigma_p &\ge \frac{\hbar}{2\sigma_x} = ${ts(M.UN_DP)}\ \text{kg}\cdot\text{m/s} \\ \sigma_v &= \frac{\sigma_p}{m_e} \ge ${ts(M.UN_DV)}\ \text{m/s} \\ \frac{\sigma_p^2}{2m_e} &\ge ${M.UN_KE.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p>閉じ込めるだけで、運動エネルギーがおよそ1電子ボルトかかります。化学のスケールです。これが、電子が原子核に落ち込めない理由です。電子をもっと近くに押し込めると、運動エネルギーは、位置エネルギーが下がるよりも速く上がります。</p>`,
    cam: { target: [ST.packet, -0.6, 0], az: 0, el: 4, dist: 29 }, lit: 'widths', look: {}, scene: 'packet',
    fig: "x では狭く、k では広い",
  },
];

const nm = x => `${f(x, 0)} nm`;
export const PLATES = {
  source: { text: `電子銃。${M.SL.V} V で加速された電子が、常に1個しか飛んでいないほどゆっくり送られる。`, facts: () => [["λ = h/p", `${M.SL_LAM.toFixed(4)} nm`]] },
  slits: { text: "二重スリット。電子にとってスクリーンへの道を1つずつ与え、各経路が固有の振幅をもつ。", facts: () => [["間隔 d", `${f(M.SL.d * 1e6, 1)} μm`], ["縞の間隔", `${M.SL.D.toFixed(1)} m 離れて ${M.SL_DY.toFixed(1)} μm`]] },
  screen: { text: "正面から見たスクリーン。電子は1点に着く。どこに着くかはランダムで、確率は |ψ₁ + ψ₂|²。", facts: s => [["ここまでの電子", `${M.dualN(s.c)}`]] },
  pattern: { text: "赤: |ψ₁ + ψ₂|²。電子がつくるパターンで、振幅が打ち消し合うところに暗い縞がある。青: |ψ₁|² + |ψ₂|²。片方のスリットだけを通る粒子ならこうなる。", facts: () => [["干渉項", "2 Re(ψ₁*ψ₂)"]] },
  band: { text: "可視光の帯、400 から 700 nm。約 4000 K 以下では、黒体の光の大部分は赤外線。", facts: () => [] },
  planck: { text: "プランクの法則。各モードは整数個の量子 hf をもつ。高い振動数のモードは熱で供給できる以上のエネルギーが必要なので、曲線は下がる。灰色: 4000 K での同じ曲線。", facts: s => [['T', `${M.bbT(s.c).toFixed(0)} K`], ["λmax = b/T", nm(M.WIEN / M.bbT(s.c) * 1e9)]] },
  rj: { text: "レイリー・ジーンズの法則。どのモードも kT をもち、モードの数は 1/λ⁴ で増えるので、短波長で無限大のパワーを予測する。", facts: () => [["1モードあたりの平均", 'kT'], ["500 nm、5800 K での値", `プランクの値の ${M.SUN_RATIO.toFixed(0)} 倍`]] },
  peak: { text: "ピーク。λmax = b/T で、温度が上がると短い波長に移る。", facts: s => [['λmax', nm(M.WIEN / M.bbT(s.c) * 1e9)]] },
  metal: { text: `清浄な金属で、仕事関数は φ = ${M.PE.phi.toFixed(2)} eV。電子1個を飛び出させるのに必要な最小のエネルギー。`, facts: () => [["限界振動数 f₀", `${sci(M.PE_F0)} Hz`], ["最も長い λ", nm(M.PE_LAM0)]] },
  light: { text: "エネルギー hf をもつ光子として届く光。ビームが明るいと、光子の数が増え、光子が大きくなるわけではない。", facts: s => [['f', `${sci(M.peF(s.c))} Hz`], ['hf', eV(M.H_EV * M.peF(s.c))]] },
  pelec: { text: "光子1個につき電子1個が飛び出し、運動エネルギーは最大 hf − φ。しきい値より下では、1個も出ない。", facts: s => { const k = M.kmax(M.peF(s.c)); return [['K_max', k > 0 ? eV(k) : "電子は出ない"]]; } },
  kgraph: { text: "K_max と振動数。傾き h の直線で、どの金属でも同じ。f₀ で軸と交わり、延長すると K 軸と −φ で交わる。", facts: () => [["傾き h", `${sci(M.H_EV, 3)} eV·s`], ['f₀', `${sci(M.PE_F0)} Hz`]] },
  crystal: { text: `ニッケルの結晶。表面の原子の列は ${M.DG.d} nm 間隔で、その程度の波長の波に対して回折格子としてはたらく。`, facts: () => [["列の間隔 d", `${M.DG.d} nm`]] },
  beam: { text: `${M.DG.V} V で加速された電子が、結晶に正面から当たる。`, facts: () => [["λ = h/√(2meV)", `${M.DG_LAM.toFixed(3)} nm`]] },
  polar: { text: "各角度で出てくる電子の数(模式図。衝突点からの距離が計数に対応)。50° にピークがあり、隣り合う列からの波が同じ位相で届く。", facts: () => [["ピークは", `${M.DG.th}°`], ["d sin θ", `${M.DG_BRAGG.toFixed(3)} nm`], ["ド・ブロイ波長 λ", `${M.DG_LAM.toFixed(3)} nm`]] },
  detector: { text: "検出器。角度を変えながら振って、散乱された電子を数える。", facts: s => [['angle', `${M.dgTh(s.c).toFixed(0)}°`]] },
  psi: { text: "波束。包絡線 |ψ|(灰色)の中の ψ の実部(赤)。下の波の和である。", facts: s => [['σx', M.pkS(s.c).toFixed(2)]] },
  phik: { text: "波束をつくる波。1本の棒が1つの波で、波数 k = p/ħ に対する振幅を表す。", facts: s => [["中心 k₀", `${M.PK.k0}`], ['σk', M.pkSk(M.pkS(s.c)).toFixed(2)]] },
  widths: { text: "位置の広がりと波数の広がり。一方を縮めると他方が広がり、積は ½ のまま。", facts: s => [['σx', M.pkS(s.c).toFixed(2)], ['σk', M.pkSk(M.pkS(s.c)).toFixed(2)], ['σx·σk', (M.pkS(s.c) * M.pkSk(M.pkS(s.c))).toFixed(2)]] },
};
