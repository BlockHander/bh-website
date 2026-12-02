// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const deg = th => th * 180 / Math.PI;
const BAL = [3, 4, 5, 6].map(n => M.lineNm(2, n));
const BASE = 6.626e-34 / (0.145 * 40);                                              // a baseball's wavelength

export const PAGES = [
  {
    kicker: "第5章", title: "原子", sub: "原子核から、量子化された軌道、物質波へ",
    body: `
      <p class="lede">1900年、原子の内部がどうなっているかを知る人はいませんでした。それから数十年のうちに、5つの実験がその姿を描き出しました。小さくて重い原子核、鋭い波長でしか出ない光、エネルギー準位、決まった塊でしかエネルギーを失わない電子、そして波のように回折する電子です。</p>
      <p>この図はボーアの1913年のモデルで、これらをつなぐ橋です。電子は特定の軌道でしか陽子のまわりを回れず、そのエネルギーは <i>E<sub>n</sub></i> = −13.6 eV/<i>n</i><sup>2</sup> です。<i>n</i> = 3 から <i>n</i> = 2 に下がると、${f(M.EX3_E, 2)} eV の光子を1個出します。それが水素の赤い線、${f(M.EX3_L, 0)} nm です。</p>
      <p>ボーアのモデルが最終的な答えではなく、量子力学ではその軌道が波動関数に置き換わります。それでも水素のエネルギーは正確に合い、考え方をつなぐ手がかりになります。</p>`,
    cam: { target: [ST.bohr - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'photon', look: {}, scene: 'bohr',
    fig: "電子が n = 3 から n = 2 に落ちる",
  },
  {
    kicker: '5.1', title: "原子核", sub: "ラザフォード散乱",
    body: `
      <p class="lede">J. J. トムソンは、原子を正電荷の球の中に電子が散らばったものと考えました。1909年、ガイガーとマースデンは数百原子の厚さの金箔にアルファ粒子を撃ち込みました。ほぼすべてがまっすぐ通り抜けましたが、約8000個に1個は90°より大きく跳ね返されました。</p>
      <p>広がった電荷ではこうはなりません。ラザフォードは1911年に、正電荷のすべてと質量のほぼすべてが、小さな<b>原子核</b>に集まっていると考えたときだけ結果に合うことを示しました。衝突パラメータ <i>b</i> で通過するアルファ粒子は双曲線に沿って反発され、角 θ だけ曲がります。</p>
      <div class="eq">${tex(String.raw`b = \frac{d}{2}\cot\frac{\theta}{2}, \qquad N(\theta) \propto \frac{1}{\sin^4(\theta/2)}`)}</div>
      <p>ここで <i>d</i> は正面衝突での最接近距離で、そこでは運動エネルギーがすべて電気的な位置エネルギーになっています。</p>
      <p><b>例。</b>${M.RU.K} MeV のアルファ粒子(電荷 2<i>e</i>)が金(<i>Z</i> = ${M.RU.Z})にまっすぐ向かいます。<i>ke</i><sup>2</sup> = ${M.KE2} MeV·fm のとき、</p>
      <div class="eq">${tex(String.raw`d = \frac{k(2e)(${M.RU.Z}e)}{K} = \frac{(${M.KE2})(2)(${M.RU.Z})}{${M.RU.K}}\ \text{fm} = ${M.D_HEAD.toFixed(1)}\ \text{fm}`)}</div>
      <p>つまり原子核の大きさは 30 fm より小さく(金の半径は約 ${f(M.RU.R, 0)} fm)、直径約 0.14 nm の原子と比べると約 20,000 分の1です。中心から <i>d</i>/2 = ${f(M.EX1_B90, 1)} fm 以内を狙ったアルファ粒子は、90°より大きく曲げられます。</p>`,
    cam: { target: [ST.rutherford - 0.4, 0, 0], az: 0, el: 4, dist: 31 }, lit: 'alphas', look: {}, scene: 'rutherford',
    fig: "ほとんどのアルファ粒子は通り抜け、ごく一部が跳ね返る",
  },
  {
    kicker: '5.2', title: "線スペクトル", sub: "リュードベリの式",
    body: `
      <p class="lede">1つの元素の高温の気体は、プランクの滑らかな曲線では光りません。いくつかの鋭い波長で光を出し、これはその元素の指紋になります。通り抜ける光からは、まったく同じ波長を吸収します。水素の可視光の線は ${BAL.map(l => f(l, 1)).join(', ')} nm にあります。</p>
      <p>1885年にバルマーがパターンを見つけ、リュードベリがそれを一般化しました。水素のすべての線は次の式に合います。</p>
      <div class="eq">${tex(String.raw`\frac{1}{\lambda} = R\left(\frac{1}{n_f^2} - \frac{1}{n_i^2}\right), \qquad R = 1.097\times 10^{7}\ \text{m}^{-1}`)}</div>
      <p>ここで整数 <i>n<sub>i</sub></i> &gt; <i>n<sub>f</sub></i> です。それぞれの <i>n<sub>f</sub></i> が1つの系列をつくります。<i>n<sub>f</sub></i> = 1 は紫外線のライマン系列、2 は可視光のバルマー系列、3 は赤外線のパッシェン系列です。<i>n<sub>i</sub></i> が大きくなるにつれ、線はある極限に向かって密集します。</p>
      <p><b>例。</b>バルマー系列の最初の線、<i>n<sub>i</sub></i> = 3 のとき、</p>
      <div class="eq">${tex(String.raw`\frac{1}{\lambda} = (1.097\times10^7)\left(\frac{1}{4} - \frac{1}{9}\right) = 1.524\times 10^{6}\ \text{m}^{-1}, \qquad \lambda = ${M.HALPHA.toFixed(1)}\ \text{nm}`)}</div>
      <p>バルマー系列は <i>n<sub>i</sub></i> → ∞ で終わり、λ = 4/<i>R</i> = ${f(M.BALMER_LIMIT, 1)} nm です。光の式に整数が現れることは、原子の中に数えられる何かがあるという手がかりでした。</p>`,
    cam: { target: [ST.spectra - 0.2, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'balmer', look: {}, scene: 'spectra',
    fig: "3つの系列、それぞれが極限に向かって密集する",
  },
  {
    kicker: '5.3', title: "ボーアのモデル", sub: "Eₙ = −13.6 eV / n²",
    body: `
      <p class="lede">軌道を回る電子は加速度運動をするので、古典論では電磁波を放射してらせんを描き、約 10<sup>−11</sup> s で陽子に落ち込んでしまいます。ボーアはそれを単に禁じました。彼の仮説は次のとおりです。電子は角運動量が ħ = <i>h</i>/2π の整数倍になる軌道だけを動く。その軌道上では放射しない。軌道の間を飛び移るときだけ、<i>hf</i> = <i>E<sub>i</sub></i> − <i>E<sub>f</sub></i> の光子を出したり吸収したりする。</p>
      <p><i>mvr</i> = <i>n</i>ħ とクーロン力 <i>mv</i><sup>2</sup>/<i>r</i> = <i>ke</i><sup>2</sup>/<i>r</i><sup>2</sup> を組み合わせると、</p>
      <div class="eq">${tex(String.raw`r_n = n^2 a_0,\ \ a_0 = ${M.A0}\ \text{nm}, \qquad E_n = -\frac{13.6\ \text{eV}}{n^2}`)}</div>
      <p>基底状態は <i>n</i> = 1 で、静止した自由電子より 13.6 eV 低く、これが水素のイオン化エネルギーです。この状態で電子は 2.19 × 10<sup>6</sup> m/s、約 <i>c</i>/137 で動いています。</p>
      <p><b>例。</b><i>n</i> = 3 から <i>n</i> = 2 への遷移では、</p>
      <div class="eq">${tex(String.raw`E = 13.6\left(\frac{1}{4} - \frac{1}{9}\right) = ${M.EX3_E.toFixed(2)}\ \text{eV}, \qquad \lambda = \frac{${M.HC.toFixed(0)}}{${M.EX3_E.toFixed(3)}} = ${M.EX3_L.toFixed(0)}\ \text{nm}`)}</div>
      <p>ボーアの式はリュードベリの式と同じで、<i>R</i> = 13.6 eV/<i>hc</i> = 1.097 × 10<sup>7</sup> m<sup>−1</sup> を当てはめではなく導出で得ています。電子が2個以上ある原子では成り立たず、軌道そのものも誤りだとわかりましたが、エネルギーは量子力学の中に残りました。</p>`,
    cam: { target: [ST.bohr - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'levels', look: {}, scene: 'bohr',
    fig: "軌道は n²a₀、準位は −13.6/n²",
  },
  {
    kicker: '5.4', title: "フランク・ヘルツの実験", sub: "衝突で調べるエネルギー準位",
    body: `
      <p class="lede">スペクトルは光を通して準位を見せます。1914年、ジェームズ・フランクとグスタフ・ヘルツは、電子を原子にぶつけて準位を見つけました。</p>
      <p>熱い陰極から出た電子は、電圧 <i>V</i> の格子に向かって水銀蒸気の中で加速されます。格子を過ぎると、小さな逆電圧がエネルギーの足りない電子を押し戻すので、陽極の電流は、余裕のあるエネルギーで到達した電子を数えます。</p>
      <p><i>V</i> を上げると電流は増えますが、<i>V</i> が ${M.FH.ex} V に達すると急に下がります。${M.FH.ex} eV をもつ電子は、そのエネルギーをちょうど水銀原子に渡して第1励起状態に上げることができ、あとにエネルギーが残らないからです。${(2 * M.FH.ex).toFixed(1)} V では2回、${(3 * M.FH.ex).toFixed(1)} V では3回それができます。それより少ないエネルギーの衝突は弾性衝突で、水銀原子は ${M.FH.ex} eV を受け取るか、何も受け取らないかのどちらかです。</p>
      <p>励起された原子はその後下の準位に戻り、次の波長の紫外線を出します。</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{hc}{E} = \frac{${M.HC.toFixed(0)}\ \text{eV}\cdot\text{nm}}{${M.FH.ex}\ \text{eV}} = ${M.FH_L.toFixed(0)}\ \text{nm}`)}</div>
      <p>これは水銀の強い 253.7 nm の線です。同じ隔たりを、衝突でも光でも見たことになります。</p>`,
    cam: { target: [ST.franck - 1.4, -0.6, 0], az: 0, el: 4, dist: 32 }, lit: 'fhcurve', look: {}, scene: 'franck',
    fig: "4.9 ボルトごとに現れる谷",
  },
  {
    kicker: '5.5', title: "物質波", sub: "λ = h/p",
    body: `
      <p class="lede">光が波なのに粒子でもあるなら、粒子もまた波なのかもしれません。1924年、ルイ・ド・ブロイは、すべての粒子に波長があると提案しました。</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{p}`)}</div>
      <p>これでボーアの規則が説明できます。軌道に波長がちょうど整数個おさまるとき、その軌道は許され、2π<i>r</i> = <i>n</i>λ となります。λ = <i>h</i>/<i>mv</i> を使うと、これはまさに <i>mvr</i> = <i>n</i>ħ です。ほかの軌道では、波が自分自身と干渉して打ち消し合います。</p>
      <p><i>V</i> ボルトで加速された電子では、<i>p</i> = √(2<i>meV</i>)、λ = 1.226 nm/√<i>V</i> です。</p>
      <p><b>例。</b>1927年、デヴィソンとジャーマーは ${M.DG.V} eV の電子をニッケルの結晶に当て、${M.DG.th}° に強い反射を見つけました。予想される波長は、</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{1.226}{\sqrt{${M.DG.V}}}\ \text{nm} = ${M.DG_L.toFixed(3)}\ \text{nm}`)}</div>
      <p>表面の原子列(<i>d</i> = ${M.DG.d} nm)を回折格子とみなすと、ピークには <i>d</i> sin θ = λ が必要です。(${M.DG.d})(sin ${M.DG.th}°) = ${M.DG_LX.toFixed(3)} nm。電子は回折します。</p>
      <p>投げられた野球ボール(40 m/s で 0.145 kg)の波長は λ = ${f(BASE * 1e34, 2)} × 10<sup>−34</sup> m で、波の効果が現れるにはあまりに小さすぎます。物質波が意味をもつのは原子のスケールだけで、そこが量子力学の舞台です。</p>`,
    cam: { target: [ST.waves - 0.4, -0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'standing', look: {}, scene: 'waves',
    fig: "波としての電子",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  gold: { text: "大きく拡大して描いた金の原子核。半径は約 7 fm で、陽子79個と中性子118個をもつ。", facts: () => [['Z', `${M.RU.Z}`], ['radius', `${f(M.RU.R, 1)} fm`]] },
  closest: { text: "正面衝突の最接近距離の円。7.7 MeV のアルファ粒子が止まって引き返す位置。", facts: () => [['d', `${M.D_HEAD.toFixed(1)} fm`], ["K → U", `${M.RU.K} MeV`]] },
  alphas: { text: "さまざまな衝突パラメータで撃ち込まれたアルファ粒子。ねらいが中心に近いほど、曲がり方は鋭くなる。", facts: () => [["90° になる b", `${f(M.EX1_B90, 1)} fm`], ["162° になる b", `${f(M.D_HEAD * 0.08, 1)} fm`]] },
  thomson: { text: "トムソンの原子では電荷が広がっているので、アルファ粒子が曲げられても1度の何分の一かにすぎない。", facts: () => [] },
  lyman: { text: "ライマン系列：n = 1 への遷移で、すべて紫外線。", facts: s => { const n = M.SERIES[0].ns[M.spIndex(s.c)]; return [['line', `${n} → 1`], ['λ', `${M.lineNm(1, n).toFixed(1)} nm`], ['limit', `${(1e9 / M.RH).toFixed(1)} nm`]]; } },
  balmer: { text: "バルマー系列：n = 2 への遷移。最初の4本は可視光。", facts: s => { const n = M.SERIES[1].ns[M.spIndex(s.c)]; return [['line', `${n} → 2`], ['λ', `${M.lineNm(2, n).toFixed(1)} nm`], ['limit', `${M.BALMER_LIMIT.toFixed(1)} nm`]]; } },
  paschen: { text: "パッシェン系列：n = 3 への遷移で、赤外線。", facts: s => { const n = M.SERIES[2].ns[M.spIndex(s.c)]; return [['line', `${n} → 3`], ['λ', `${M.lineNm(3, n).toFixed(1)} nm`], ['limit', `${(9e9 / M.RH).toFixed(1)} nm`]]; } },
  orbits: { text: "ボーアの軌道 n = 1, 2, 3。半径は a₀, 4a₀, 9a₀。", facts: () => [['r₁', `${M.rn(1).toFixed(4)} nm`], ['r₂', `${M.rn(2).toFixed(4)} nm`], ['r₃', `${M.rn(3).toFixed(4)} nm`]] },
  proton: { text: "陽子。水素の原子核。", facts: () => [] },
  electron: { text: "定常状態にある電子：角運動量 nħ で、放射しない。", facts: s => { const n = M.boU(s.c) > M.BO.jump ? 2 : 3; return [['n', `${n}`], ['E', `${M.En(n).toFixed(2)} eV`], ['r', `${M.rn(n).toFixed(3)} nm`]]; } },
  photon: { text: "3 → 2 の遷移で出る光子：Hα 線。", facts: () => [['E', `${M.EX3_E.toFixed(3)} eV`], ['λ', `${M.EX3_L.toFixed(0)} nm`]] },
  levels: { text: "水素のエネルギー準位 Eₙ = −13.6 eV / n²。ゼロは静止した自由電子。", facts: () => [1, 2, 3, 4].map(n => [`E${n}`, `${M.En(n).toFixed(2)} eV`]) },
  tube: { text: "陰極、水銀蒸気、+V の格子、そして格子よりわずかに低い電位に保たれた陽極板。", facts: s => [['V', `${M.fhV(s.c).toFixed(1)} V`]] },
  fhelectron: { text: "管を横切る電子。原子を励起できるようになるまで、距離とともにエネルギーが増える。", facts: s => [['excitations', `${Math.floor(M.fhV(s.c) / M.FH.ex)}`]] },
  mercury: { text: "電子のエネルギーがちょうど 4.9 eV になった所で衝突される水銀原子。", facts: () => [["第1励起状態", `${M.FH.ex} eV`]] },
  uv: { text: "励起された原子が出す紫外線の光子。", facts: () => [['λ', `${M.FH.line} nm`]] },
  fhcurve: { text: "格子電圧に対する陽極板の電流：ピークは 4.9 V ごとに現れ、それぞれの後に急に下がる。", facts: s => { const v = M.fhV(s.c); return [['V', `${v.toFixed(1)} V`], ['current', `${M.current(v).toFixed(2)} (arb.)`]]; } },
  standing: { text: "軌道を1周するド・ブロイ波。波長がちょうど n 個おさまる。打ち消し合わずに収まるのはこの場合だけ。", facts: s => [['n', `${M.dbN(s.c)}`], ['2πr', `${M.dbN(s.c)} λ`]] },
  nickel: { text: "ニッケル結晶の表面。", facts: () => [['d', `${M.DG.d} nm`]] },
  beam: { text: "54 V で加速された電子。", facts: () => [['K', `${M.DG.V} eV`], ['λ', `${M.DG_L.toFixed(3)} nm`]] },
  lobe: { text: "散乱強度を角度に対して描いたもの(極座標グラフ)：50° にピークがあり、波長 0.167 nm の波の回折から予想されるとおり。", facts: () => [['θ', `${M.DG.th}°`], ["d sin θ", `${M.DG_LX.toFixed(3)} nm`]] },
};
