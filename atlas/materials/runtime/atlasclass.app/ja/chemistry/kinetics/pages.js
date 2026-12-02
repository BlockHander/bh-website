// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

// 3.47 × 10⁻⁵, as HTML; and the same inside tex
const sci = (x, d = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${(m < 0 ? '−' : '') + Math.abs(m).toFixed(d)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, d = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(d)}\\times10^{${e}}`; };
const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const D = M.DECAY, N2O5 = "N<sub>2</sub>O<sub>5</sub>", NO2 = "NO<sub>2</sub>", O2 = "O<sub>2</sub>", NO3 = "NO<sub>3</sub>", CO2 = "CO<sub>2</sub>";
const N2O2 = "N<sub>2</sub>O<sub>2</sub>", H2O2 = "H<sub>2</sub>O<sub>2</sub>", H2O = "H<sub>2</sub>O";
const tA = D.avg[1], A1 = M.A(tA), RAT = M.useRate(D.at), LATER = M.A(D.later);
const TR = M.INIT.trials, R0 = M.RATES0;
const kUnits = M.INIT.k;
const MK = M.MECH_K, MR = M.MECH_RATE, MECH_RATE = MK * MR.no2 ** 2;

export const PAGES = [
  {
    kicker: "第5章", title: "反応速度論", sub: "どれだけ速く、どの経路で進むか",
    body: `
      <p class="lede">熱力学は、反応が進むかどうかを教えてくれる。反応速度論は、反応がどれだけ速く、どんな段階で進むかを教えてくれる。</p>
      <p>容器の中で ${N2O5} 個の分子（黒）が分解する：2 ${N2O5} → 4 ${NO2} + ${O2}。1つ分解するごとに、${NO2}（青）が2個と、${O2}（灰色）が半個できる。グラフは、その進行に合わせて濃度を追う。</p>
      <p>反応は最初が最も速く、${N2O5} が減るにつれて遅くなる。${D.half} 秒で半分がなくなり、さらに ${D.half} 秒で残りの半分がなくなる。</p>
      <p>この章では、反応の速さを測り、速さと濃度を結ぶ<b>速度式</b>を求め、濃度が時間とともにどう変わるかを追う。そのあと内側を見る。分子の衝突、越えなければならないエネルギー障壁、反応が進む段階の順序、そして触媒がより速い経路をつくるしくみである。</p>
    `,
    cam: { target: [ST.decay - 0.9, 2.8, 0], az: 10, el: 6, dist: 46 }, lit: 'box', look: {}, scene: 'decay',
    fig: "N₂O₅ の分解",
  },
  {
    kicker: '5.1', title: "反応速度", sub: "単位時間あたりの濃度変化",
    body: `
      <p class="lede">反応の<b>速度</b>とは、反応物の濃度が減る速さ、または生成物の濃度が増える速さのことで、M/s で表す。</p>
      <p>係数によって、各速度の比が決まる。2 ${N2O5} → 4 ${NO2} + ${O2} では、${NO2} は ${N2O5} が消費される速さの2倍で生成し、${O2} は半分の速さで生成する。それぞれを係数で割ると一致する。これが<b>反応速度</b>である。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{rate} &= -\frac{1}{2}\frac{\Delta[\mathrm{N_2O_5}]}{\Delta t} \\ &= \frac{1}{4}\frac{\Delta[\mathrm{NO_2}]}{\Delta t} = \frac{\Delta[\mathrm{O_2}]}{\Delta t}\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>t</i> (s)</th>${M.DTABLE.map(([t]) => `<td>${t}</td>`).join('')}</tr>
        <tr><th>[${N2O5}] (M)</th>${M.DTABLE.map(([, a]) => `<td>${+a.toPrecision(3)}</td>`).join('')}</tr>
      </table>
      <p><b>平均の速度。</b>0 から ${tA} s までで、Δ[${N2O5}]/Δ<i>t</i> = (${+A1.toPrecision(3)} − ${D.A0.toFixed(3)}) M / ${tA} s = ${sci(M.AVG)} M/s。したがって ${N2O5} は ${sci(-M.AVG)} M/s で消費され、${NO2} は ${sci(-2 * M.AVG)} M/s で、${O2} は ${sci(-M.AVG / 2)} M/s で生成する。</p>
      <p><b>瞬間の速度。</b>赤い接線の傾き：<i>t</i> = ${D.at} s では、${N2O5} は ${sci(RAT)} M/s で消費されている。${N2O5} が減るにつれて速度が下がるので、平均より小さい。</p>
      <p>反応の速さは、反応物の濃度、温度、固体の反応物の表面積、触媒に左右される。濃度に応じて変わる性質（吸光度による色、気体の圧力、電気伝導度）は、どれも速度の測定に使える。</p>
    `,
    cam: { target: [ST.decay + 2.3, 3.0, 0], az: -5, el: 3, dist: 30 }, lit: 'tangent', look: {}, scene: 'decay',
    fig: "速度は傾き",
  },
  {
    kicker: '5.2', title: "速度式", sub: "初期速度法を使って実験から求める",
    body: `
      <p class="lede"><b>速度式</b>は、反応物の濃度で速度を表す式である：速度 = <i>k</i>[A]<sup><i>m</i></sup>[B]<sup><i>n</i></sup>。</p>
      <p><i>m</i> と <i>n</i> は各反応物についての<b>次数</b>で、その和が全体の次数になる。<i>k</i> は<b>速度定数</b>で、温度が一定なら一定、温度が高いほど大きい。次数は実験で求める必要がある。全体の反応式では、次数は係数と一致するとは限らない。</p>
      <p><b>初期速度法。</b>2 NO + ${O2} → 2 ${NO2} では、速度 = −Δ[${O2}]/Δ<i>t</i> で、ごく初めに測る（<i>t</i> = 0 での接線）：</p>
      <table class="data">
        <tr><th>試行</th><th>[NO]<sub>0</sub> (M)</th><th>[${O2}]<sub>0</sub> (M)</th><th>初期速度 (M/s)</th></tr>
        ${TR.map(([a, b], i) => `<tr><td>${i + 1}</td><td>${a.toFixed(3)}</td><td>${b.toFixed(3)}</td><td>${sci(R0[i], 1)}</td></tr>`).join('')}
      </table>
      <p>試行1 → 2：[NO] が2倍になり、[${O2}] は変わらず、速度は ×${(R0[1] / R0[0]).toFixed(0)} = 2<sup>${M.ORDER_M}</sup> になる。したがって NO について2次である。試行1 → 3：[${O2}] が2倍になると速度も2倍になる。${O2} について1次である。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{rate} &= k[\mathrm{NO}]^2[\mathrm{O_2}] \\ k &= \frac{${sciT(R0[0], 1)}}{(0.010)^2(0.010)} \\ &= ${sciT(kUnits, 1)}\ \mathrm{M^{-2}\,s^{-1}}\end{aligned}`)}</div>
      <p><i>k</i> の単位は、速度が M/s になるように決まる。単位から全体の次数がわかる：0次は M/s、1次は s<sup>−1</sup>、2次は M<sup>−1</sup> s<sup>−1</sup>、3次は M<sup>−2</sup> s<sup>−1</sup>。図の棒は、各試行の現在の速度を表す。反応物が消費されるにつれて、すべて下がっていく。</p>
    `,
    cam: { target: [ST.initial + 0.9, 2.8, 0], az: -4, el: 3, dist: 45 }, lit: 'tangents0', look: {}, scene: 'initial',
    fig: "3回の実験と3つの初期速度",
  },
  {
    kicker: '5.3', title: "濃度の時間変化", sub: "積分形速度式、半減期、直線によるテスト",
    body: `
      <p class="lede">単純な次数ごとに、[A] を時間の関数として表せる。データのプロット方法のうち、直線になるものが次数を教えてくれる。</p>
      <table class="data">
        <tr><th></th><th>0次</th><th>1次</th><th>2次</th></tr>
        <tr><td>速度</td><td><i>k</i></td><td><i>k</i>[A]</td><td><i>k</i>[A]<sup>2</sup></td></tr>
        <tr><td><i>t</i> での [A]</td><td>[A]<sub>0</sub> − <i>kt</i></td><td>ln[A] = ln[A]<sub>0</sub> − <i>kt</i></td><td>1/[A] = 1/[A]<sub>0</sub> + <i>kt</i></td></tr>
        <tr><td>直線になるプロット</td><td>[A] 対 <i>t</i></td><td>ln[A] 対 <i>t</i></td><td>1/[A] 対 <i>t</i></td></tr>
        <tr><td>傾き</td><td>−<i>k</i></td><td>−<i>k</i></td><td>+<i>k</i></td></tr>
      </table>
      <p>5.1 の ${N2O5} のデータを3通りにプロットした：直線になるのは ln[A] 対 <i>t</i> だけなので、この分解は1次であり、傾きは −<i>k</i> = −${sci(M.kD, 2)} s<sup>−1</sup> である。</p>
      <p><b>半減期。</b>1次反応では、濃度が半分になる時間は、どの濃度でも同じである：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t_{1/2} &= \frac{\ln 2}{k} = \frac{0.693}{${sciT(M.kD)}\ \mathrm{s^{-1}}} \\ &= ${D.half}\ \mathrm{s}\end{aligned}`)}</div>
      <p>${D.tmax} s は半減期 ${D.tmax / D.half} 回分なので、${D.A0.toFixed(3)} M は ${D.A0.toFixed(3)}/2<sup>${D.tmax / D.half}</sup> = ${+M.A(D.tmax).toPrecision(3)} M になる。放射性崩壊も1次である。0次と2次では、[A] が減るにつれて半減期が変わる。</p>
      <p><b>例。</b>${D.later} s 後の [${N2O5}]：ln[A] = ln ${D.A0.toFixed(3)} − (${sci(M.kD)})(${D.later}) = ${f(Math.log(LATER), 3)}、よって [A] = ${LATER.toFixed(4)} M。</p>
    `,
    cam: { target: [ST.plots, 2.6, 0], az: -3, el: 3, dist: 58 }, lit: 'lnplot', look: {}, scene: 'plots',
    fig: "直線になるのはどのグラフ？",
  },
  {
    kicker: '5.4', title: "素反応", sub: "1回の衝突、そして書き下せる1つの速度式",
    body: `
      <p class="lede"><b>素反応</b>とは、1個の分子が分解する、または2個の分子が衝突するといった、ただ1つの分子レベルの出来事です。その速度式は反応式から決まります。</p>
      <p>2つの分子は、出会ったときにしか反応できません。1秒あたりのA–Bの出会いの回数は [A] × [B] に比例します。図では、A–Bの組はすべて線で表され、2つが近いときは赤になります。Aを2倍にすると、組の数は ${M.PAIRS.left[0] * M.PAIRS.left[1]} から ${M.PAIRS.right[0] * M.PAIRS.right[1]} に倍増し、出会いの回数も平均して同じように倍増します。</p>
      <table class="data">
        <tr><th>素反応</th><th>分子数</th><th>速度式</th></tr>
        <tr><td>A → 生成物</td><td>単分子</td><td><i>k</i>[A]</td></tr>
        <tr><td>A + B → 生成物</td><td>二分子</td><td><i>k</i>[A][B]</td></tr>
        <tr><td>2 A → 生成物</td><td>二分子</td><td><i>k</i>[A]<sup>2</sup></td></tr>
        <tr><td>A + B + C → 生成物</td><td>三分子</td><td><i>k</i>[A][B][C]</td></tr>
      </table>
      <p>素反応に限り、指数は係数と一致します。3個の粒子が同時に出会うことはまれなので、三分子反応はまれです。四分子反応は知られていません。</p>
      <p>単分子反応には相手が要りません。どの分子も毎秒同じ確率で反応するので、反応する数は分子の数に比例します。だから 5.1 の ${N2O5} の箱は一次で減少するのです。</p>`,
    cam: { target: [ST.pairs, 2.6, 0], az: 6, el: 10, dist: 36 }, lit: 'pairsR', look: {}, scene: 'pairs',
    fig: "A と B のどの組も衝突しうる",
  },
  {
    kicker: '5.5', title: "衝突モデル", sub: "十分な勢いで、正しい向きで",
    body: `
      <p class="lede">衝突によって生成物ができるのは、分子が適切な<b>向き</b>で出会い、かつ両者がもつエネルギーが<b>活性化エネルギー</b> <i>E</i><sub>a</sub> 以上のときだけです。</p>
      <p>NO + O<sub>3</sub> → ${NO2} + ${O2} では、NOのNがオゾンの端のOに衝突しなければなりません。図では3回試します。O側から当たると跳ね返ります。N側から当たってもゆっくりだと跳ね返ります。N側から速く当たると、Oが移ります。気体中の衝突の大半は失敗に終わります。</p>
      <p><b>エネルギーには分布があります。</b>どの温度でも、分子の運動エネルギーには幅があり、これを<b>マクスウェル・ボルツマン分布</b>（下図）といいます。<i>E</i><sub>a</sub> 以上の裾（赤）の分子だけが反応できます。</p>
      <table class="data">
        <tr><th><i>T</i></th><td>${M.MB.T1} K</td><td>${M.MB.T2} K</td></tr>
        <tr><th><i>E</i> ≥ ${M.MB.Ea} kJ/mol の分子の割合</th><td>${M.FRAC.T1.toFixed(3)}</td><td>${M.FRAC.T2.toFixed(3)}</td></tr>
      </table>
      <p>温度を上げると曲線は平らになって右へ動きますが、曲線の下の面積は1のままです。ここでは ${M.MB.T2 - M.MB.T1} K の上昇で、障壁を越える分子が ${(M.FRAC.T2 / M.FRAC.T1).toFixed(1)} 倍になります。わずかな温度変化が、速度の大きな変化を生むことがあります。衝突の頻度も増えますが、その効果ははるかに小さいです。</p>`,
    cam: { target: [ST.collide, -1.2, 0], az: 0, el: 4, dist: 46 }, lit: 'tail', look: {}, scene: 'collide',
    fig: "向きと、エネルギー分布の裾",
  },
  {
    kicker: '5.6', title: "反応のエネルギー図", sub: "障壁を越え、生成物へ下る",
    body: `
      <p class="lede"><b>エネルギー図</b>は、反応する分子が反応物から生成物へ変わる間のエネルギーを描いたものです。</p>
      <p>頂上にあるのが<b>遷移状態</b>（活性錯合体、‡）で、結合が半分切れ、半分できた状態です。振動1回より短い時間しか続かず、取り出すことはできません。</p>
      <p>反応物から頂上までの上りは <i>E</i><sub>a</sub> = ${M.PROF.Ea} kJ/mol です。反応物から生成物への下りは Δ<i>H</i> = ${f(M.PROF.dH, 0)} kJ/mol で、この反応は発熱反応です。逆反応は ${M.PROF.Ea} − (${f(M.PROF.dH, 0)}) = ${M.EaRev} kJ/mol を上らなければなりません。</p>
      <p>ほとんどの組は途中まで上って戻ります。図のボールが越えるまでに3回戻るのと同じです。加熱すると、頂上に届くエネルギーをもつ組が増えるので、<i>k</i> は大きくなります。その関係を表すのが<b>アレニウスの式</b>です。</p>
      <div class="eq">${tex(String.raw`k = A\,e^{-E_a/RT}`)}</div>
      <p><i>A</i> は適切な向きでの衝突の数を表し、指数関数の部分は十分なエネルギーをもつ分子の割合を表します。<i>E</i><sub>a</sub> が大きいほど <i>k</i> は小さくなり、<i>k</i> の温度依存性は強くなります。ln <i>k</i> を 1/<i>T</i> に対してプロットすると、傾き −<i>E</i><sub>a</sub>/<i>R</i> の直線になります。</p>`,
    cam: { target: [ST.profile, 1.0, 0], az: -4, el: 3, dist: 35 }, lit: 'ea', look: {}, scene: 'profile',
    fig: "障壁を越える",
  },
  {
    kicker: '5.7', title: "反応機構", sub: "反応が実際にたどる段階",
    body: `
      <p class="lede">ほとんどの反応は、いくつかの素反応に分かれて進みます。その一連の流れが<b>反応機構</b>で、各段階を足し合わせると全体の反応式にならなければなりません。</p>
      <p>約500 K以下では、NO<sub>2</sub> + CO → NO + ${CO2} は2段階で進みます。図で再生されます。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mathrm{NO_2 + NO_2} &\to \mathrm{NO_3 + NO} \\ \mathrm{NO_3 + CO} &\to \mathrm{NO_2 + CO_2} \\ \hline \mathrm{NO_2 + CO} &\to \mathrm{NO + CO_2}\end{aligned}`)}</div>
      <p>段階を足して、両辺にあるものを消すと、${NO3}、そして1個の ${NO2} になります。</p>
      <p>${NO3} は<b>中間体</b>です。ある段階でできて、後の段階で使われます（図の赤）。全体の反応式には現れません。</p>
      <p><b>触媒</b>はその逆で、早い段階で使われ、後の段階で再びできます。やはり全体の反応式には現れませんが、最初から存在しています。</p>
      <p>反応機構は仮説です。正しい反応式になり、測定した速度式（5.8）と一致しなければなりません。中間体が見つかれば裏づけになります。一致すれば反応機構はもっともらしいといえますが、証明されたことにはなりません。</p>`,
    cam: { target: [ST.mech, 1.3, 0], az: 0, el: 4, dist: 38 }, lit: 'intermediate', look: {}, scene: 'mech',
    fig: "NO₂ + CO を段階ごとに見る",
  },
  {
    kicker: '5.8', title: "反応機構と速度式", sub: "遅い段階が速さを決める",
    body: `
      <p class="lede">反応は最も遅い段階、つまり<b>律速段階</b>より速くは進めません。それが最初の段階なら、速度式はその遅い段階自身の速度式になります。</p>
      <p>NO<sub>2</sub> + CO では、段階1が遅い素反応なので、速度式はそこから読み取れます。</p>
      <div class="eq">${tex(String.raw`\text{rate} = k_1[\mathrm{NO_2}]^2`)}</div>
      <p>CO は現れません。COは速い段階2にしか加わらず、段階2は段階1が ${NO3} をつくるのと同じ速さでそれを消費します。この反応は ${NO2} について二次、COについて零次で、実験結果と一致します。全体の反応式からは <i>k</i>[${NO2}][CO] と推測しがちですが、これは誤りです。</p>
      <p><b>例。</b><i>k</i><sub>1</sub> = ${MK} M<sup>−1</sup> s<sup>−1</sup>、[${NO2}] = ${MR.no2.toFixed(2)} M のとき、速度 = ${MK} × ${MR.no2.toFixed(2)}<sup>2</sup> = ${MECH_RATE.toFixed(3)} M/s です。[CO] が ${MR.co.toFixed(2)} M でもその2倍でも同じです。[${NO2}] を2倍にすると ${(4 * MECH_RATE).toFixed(3)} M/s になります。</p>
      <p>中間体を用いた速度式は未完成です。中間体は実験室で濃度を設定できないからです。遅い段階が後にあって中間体を使う場合は、5.9 を見てください。</p>`,
    cam: { target: [ST.mech, 0.8, 0], az: 0, el: 4, dist: 41 }, lit: 'step1', look: {}, scene: 'mech',
    fig: "段階1がボトルネック",
  },
  {
    kicker: '5.9', title: "前駆平衡近似", sub: "遅い段階の前の速い平衡",
    body: `
      <p class="lede">速くて可逆な段階が遅い段階の前にあると、最初の段階は平衡に達し、その平衡が中間体の濃度を決めます。</p>
      <p>2 NO + ${O2} → 2 ${NO2} の反応機構：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\text{1 (fast):}\ \ \mathrm{NO + NO} \rightleftharpoons \mathrm{N_2O_2} \\ &\text{2 (slow):}\ \ \mathrm{N_2O_2 + O_2} \to \mathrm{2\,NO_2}\end{aligned}`)}</div>
      <p>遅い段階から、速度 = <i>k</i><sub>2</sub>[${N2O2}][${O2}] となりますが、${N2O2} は中間体です。段階1は、段階2を1回越える（ボール）間に何度も行き来するので、正反応と逆反応の速度は等しくなります。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}k_1[\mathrm{NO}]^2 &= k_{-1}[\mathrm{N_2O_2}] \\ [\mathrm{N_2O_2}] &= K_1[\mathrm{NO}]^2,\ \ K_1 = k_1/k_{-1} \\ \text{rate} &= k_2K_1[\mathrm{NO}]^2[\mathrm{O_2}]\end{aligned}`)}</div>
      <p>これは 5.2 で測定した速度式で、<i>k</i> = <i>k</i><sub>2</sub><i>K</i><sub>1</sub> です。<i>K</i><sub>1</sub> = ${M.PRE.K1} M<sup>−1</sup>、<i>k</i><sub>2</sub> = ${M.PRE.k2} M<sup>−1</sup> s<sup>−1</sup> のとき、<i>k</i> = ${sci(M.PRE_KOBS, 1)} M<sup>−2</sup> s<sup>−1</sup> です。</p>
      <p>三分子の1段階の反応 2 NO + ${O2} → 2 ${NO2} でも、同じ速度式になります。速度式だけでは、両者のどちらかを決められません。</p>`,
    cam: { target: [ST.pre, 0.5, 0], az: -4, el: 3, dist: 35 }, lit: 'preBall', look: {}, scene: 'pre',
    fig: "行き来してから進む",
  },
  {
    kicker: '5.10', title: "多段階反応のエネルギー図", sub: "段階ごとに山が1つ、中間体ごとに谷が1つ",
    body: `
      <p class="lede">反応機構のエネルギー図には、素反応ごとに障壁が1つ、中間体ごとに谷が1つあります。</p>
      <p>NO<sub>2</sub> + CO の場合、最初の山が段階1で、その頂上が最初の遷移状態です。谷は ${NO3} + NO + CO で、中間の段階です。2つ目の山が段階2です。</p>
      <p>各段階の <i>E</i><sub>a</sub> は、その直前の谷から測ります。段階1のほうが大きいので、段階1が遅くなります。<b>律速段階は活性化エネルギーが最大の段階</b>です。</p>
      <p>全体の Δ<i>H</i> は、経路によらず、生成物から反応物を引いたものです。生成エンタルピーから求めると：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H &= (${M.HF.NO} + (${M.HF.CO2})) \\ &\quad - (${M.HF.NO2} + (${M.HF.CO})) \\ &= ${M.MULTI_DH.toFixed(1)}\ \text{kJ/mol}\end{aligned}`)}</div>
      <p>エネルギー図の読み方：山の数が段階の数、山の間の谷が中間体、最も高い障壁が遅い段階を示し、両端の高さの差が Δ<i>H</i> の符号を決めます。</p>`,
    cam: { target: [ST.multi, -0.6, 0], az: -4, el: 3, dist: 35 }, lit: 'ea1', look: {}, scene: 'multi',
    fig: "2つの段階、2つの障壁",
  },
  {
    kicker: '5.11', title: "触媒", sub: "障壁の低い新しい経路",
    body: `
      <p class="lede"><b>触媒</b>は、活性化エネルギーのより低い新しい反応機構を与えて、反応を速めます。ある段階で使われ、後の段階で再びできるので、消費されません。</p>
      <p>過酸化水素はゆっくり分解します。2 ${H2O2} → 2 ${H2O} + ${O2}。ヨウ化物イオンがこれを速めます。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\text{1 (slow):}\ \ \mathrm{H_2O_2 + I^-} \to \mathrm{H_2O + IO^-} \\ &\text{2 (fast):}\ \ \mathrm{H_2O_2 + IO^-} \to \mathrm{H_2O + O_2 + I^-}\end{aligned}`)}</div>
      <p>I<sup>−</sup> は反応に入り、再び出てきます。IO<sup>−</sup> は中間体です。遅い段階から得られる速度式は <i>k</i>[${H2O2}][I<sup>−</sup>] で、触媒は全体の反応式には現れなくても、速度式には現れることがあります。</p>
      <p><i>E</i><sub>a</sub> は約 ${M.CAT.Ea} から約 ${M.CAT.EaCat} kJ/mol に下がります。${M.CAT.T} K で、ほかに何も変えなければ、<i>e</i><sup>Δ<i>E</i><sub>a</sub>/<i>RT</i></sup> により <i>k</i> は約 ${sci(M.SPEEDUP, 0)} 倍になります。始めと終わりの高さは動かないので、Δ<i>H</i>（${M.CAT.dH} kJ）は変わらず、反応が到達する平衡も変わりません。正反応も逆反応も同じように速まります。</p>
      <p><b>触媒の種類。</b><b>酸・塩基</b>触媒では、反応物がプロトンを受け取るか放出し、反応が速くなります。<b>表面</b>触媒（たとえば金属）では、反応物が表面に結合し、新しい中間体ができたり、適切な向きで近づけられたりします。<b>酵素</b>は反応物を活性部位に結合させ、これらと同じ方法で働きます。</p>`,
    cam: { target: [ST.cat, -1.1, 0], az: -4, el: 3, dist: 35 }, lit: 'catpath', look: {}, scene: 'cat',
    fig: "より低い経路",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const decay = s => M.decayT(M.clk(s, 'decay'));
export const PLATES = {
  box: { text: `黒いボール1個が ${N2O5} 分子1個です。分解するたびに、${NO2}（青）が2個でき、2個につき ${O2}（灰色）が1個できます。どの分子も毎秒同じ確率で分解するので、分解する数は残っている数に比例します。これが一次です。`,
    facts: s => { const t = decay(s); return [['t', `${t.toFixed(0)} s`], [`${N2O5} left`, `${(100 * M.A(t) / D.A0).toFixed(1)}%`], ['half-life', `${D.half} s`]]; } },
  reactant: { text: `[${N2O5}] と時間の関係：${D.half} 秒ごとに半分になり、しだいにゆるやかに減っていく。`, facts: s => { const t = decay(s); return [['t', `${t.toFixed(0)} s`], [`[${N2O5}]`, `${M.A(t).toFixed(4)} M`]]; } },
  products: { text: `[${NO2}]（青）は [${N2O5}] が減る速さの2倍の速さで増え、[${O2}]（灰色）は半分の速さで増える。合わせると、化学反応式の 4 : 1 の比がわかる。`, facts: s => { const t = decay(s); return [[`[${NO2}]`, `${M.NO2(t).toFixed(4)} M`], [`[${O2}]`, `${M.O2(t).toFixed(4)} M`]]; } },
  tangent: { text: `この瞬間の [${N2O5}] の接線。その傾き（負の数）が現在の Δ[${N2O5}]/Δt で、${N2O5} が消費される瞬間の速さを表す。`,
    facts: s => { const t = decay(s); return [['t', `${t.toFixed(0)} s`], ['slope', `${sci(-M.useRate(t))} M/s`], [`${NO2} の生成速度`, `${sci(2 * M.useRate(t))} M/s`], ["反応速度", `${sci(M.useRate(t) / 2)} M/s`]]; } },
  trials: { text: `NO と ${O2} の3種類の混合物における [${O2}]。実験2では NO の初濃度が実験1の2倍、実験3では ${O2} の初濃度が2倍である。`, facts: s => { const t = M.initT(M.clk(s, 'initial')); return TR.map((_, i) => [`実験 ${i + 1}、[${O2}]`, `${M.o2At(i, t).toFixed(4)} M`]); } },
  tangents0: { text: "t = 0 での接線。傾きは初速度に負の符号をつけたもので、濃度が変化する前に測定する。そのため、各実験の初濃度は正確にわかる。", facts: () => R0.map((r, i) => [`trial ${i + 1}`, `${sci(r, 1)} M/s`]) },
  bars: { text: `反応が進むときの各実験の速度 k[NO]²[${O2}]。直線は初速度を示す。反応物が消費されるにつれてどの速度も小さくなるので、初速度を比べる。`,
    facts: s => { const t = M.initT(M.clk(s, 'initial')); return TR.map(([no0, o20], i) => { const o = M.o2At(i, t), no = no0 - 2 * (o20 - o); return [`trial ${i + 1}`, `${sci(M.INIT.k * no * no * o, 1)} M/s`]; }); } },
  aplot: { text: `[A] と t の関係：曲線になる。${D.half} 秒ごとに半分になるのは、一次反応の減衰の特徴である。`, facts: s => { const t = M.plotsT(M.clk(s, 'plots')); return [['t', `${t.toFixed(0)} s`], ['[A]', `${M.A(t).toFixed(4)} M`]]; } },
  lnplot: { text: "ln[A] と t の関係：直線になるので、この反応は一次である。傾きは −k。", facts: s => { const t = M.plotsT(M.clk(s, 'plots')); return [['ln[A]', f(Math.log(M.A(t)), 3)], ['slope', `−${sci(M.kD)} s⁻¹`]]; } },
  invplot: { text: "1/[A] と t の関係：上に曲がる曲線。二次反応ならここは直線になる。", facts: s => { const t = M.plotsT(M.clk(s, 'plots')); return [['1/[A]', `${(1 / M.A(t)).toFixed(1)} M⁻¹`]]; } },
  pairsL: { text: `A が ${M.PAIRS.left[0]} 個、B が ${M.PAIRS.left[1]} 個：A–B の組は ${M.PAIRS.left[0] * M.PAIRS.left[1]} 通り。組が衝突できる距離にあるあいだ、その線は赤くなる。`, facts: () => [['pairs', `${M.PAIRS.left[0] * M.PAIRS.left[1]}`]] },
  pairsR: { text: `A が2倍：組は ${M.PAIRS.right[0] * M.PAIRS.right[1]} 通りで、衝突は平均して2倍になる。速度 = k[A][B]。`, facts: () => [['pairs', `${M.PAIRS.right[0] * M.PAIRS.right[1]}`], ["左の箱との比", `${(M.PAIRS.right[0] * M.PAIRS.right[1]) / (M.PAIRS.left[0] * M.PAIRS.left[1])}`]] },
  o3: { text: "折れ曲がった形のオゾン。両端の酸素原子は弱く結合している。NO が N 側から十分な勢いでぶつかれば、一方を奪える。", facts: () => [['reaction', "NO + O₃ → NO₂ + O₂"]] },
  no: { text: "一酸化窒素。矢印は速度で、短いほど遅い。向きとエネルギーの両方がそろうのは3回目だけである。", facts: s => [["今回の試行", { wrong: "向きが違う", slow: "エネルギーが小さすぎる", good: 'reacts' }[M.collTry(M.clk(s, 'collide')).kind]]] },
  mbcurve: { text: "各運動エネルギーをもつ分子の数。薄い曲線は 300 K（高い）と 400 K（低く、右に広がる）で、濃い曲線はその間を動く。それぞれの曲線の下の面積は 1 である。", facts: s => { const T = s.reduced ? M.MB.T2 : M.mbT(s.c); return [['T', `${T.toFixed(0)} K`], ["最も多いエネルギー", `${(M.RT(T) / 2).toFixed(2)} kJ/mol`]]; } },
  tail: { text: "Eₐ 以上のエネルギーをもつ分子。温度がわずかに上がるだけで、この裾野は大きく広がる。", facts: s => { const T = s.reduced ? M.MB.T2 : M.mbT(s.c); return [['T', `${T.toFixed(0)} K`], ["Eₐ 以上の割合", M.above(M.MB.Ea, T).toFixed(3)]]; } },
  eaLine: { text: "活性化エネルギー：衝突が反応するために必要な最小のエネルギー。温度によって変わらない。", facts: () => [['Eₐ', `${M.MB.Ea} kJ/mol`]] },
  curve: { text: "反応が進むあいだの、反応する組のエネルギー。頂点が遷移状態である。", facts: () => [['Eₐ', `${M.PROF.Ea} kJ/mol`], ['ΔH', `${M.PROF.dH} kJ/mol`]] },
  ea: { text: "活性化エネルギー：反応物の準位から遷移状態までの差。大きいほど反応は遅い。", facts: () => [["Eₐ（正反応）", `${M.PROF.Ea} kJ/mol`], ["Eₐ（逆反応）", `${M.EaRev} kJ/mol`]] },
  dh: { text: "ΔH：生成物の準位から反応物の準位を引いた値。負なら発熱反応。速度には影響しない。", facts: () => [['ΔH', `${M.PROF.dH} kJ/mol`]] },
  ball: { text: "反応する1組。多くは途中まで登って戻り、十分なエネルギーをもつものだけが頂上を越える。", facts: () => [["最低でも必要", `${M.PROF.Ea} kJ/mol`]] },
  nitro: { text: `${NO2} 分子が2個。段階1では一方からもう一方へ O が1個移る：${NO3} + NO。`, facts: () => [["段階1", "NO₂ + NO₂ → NO₃ + NO"]] },
  co: { text: `CO は段階1のあいだ待っている。段階2で ${NO3} から O を1個受け取り、${CO2} になって ${NO2} を残す。`, facts: () => [["段階2", "NO₃ + CO → NO₂ + CO₂"]] },
  intermediate: { text: `${NO3}：中間体。段階1で生じ、段階2で消費され、全体の反応式には現れない。`, facts: s => [['now', M.mechStep(M.mechT(M.clk(s, 'mech'))) === 1 ? "段階1" : M.mechStep(M.mechT(M.clk(s, 'mech'))) === 3 ? 'done' : "NO₃ が存在する"]] },
  step1: { text: "遅い段階。その速度式 k₁[NO₂]² が、反応全体の速度式になる。", facts: () => [["速度式", 'k₁[NO₂]²'], ["CO に関する次数", '0']] },
  step2: { text: "速い段階：段階1で NO₃ ができるとすぐに使うので、速度には影響しない。", facts: () => [["その段階の速度式", 'k₂[NO₃][CO]']] },
  preCurve: { text: "低い第1の障壁（速い可逆段階）、浅い谷（N₂O₂ + O₂）、高い第2の障壁（遅い段階）。", facts: () => [['K₁', `${M.PRE.K1} M⁻¹`], ['k₂', `${M.PRE.k2} M⁻¹ s⁻¹`]] },
  preBall: { text: "系は第2の障壁を1回越えるまでに、第1の障壁を何度も行き来する。段階1は平衡のままである。", facts: s => { const t = M.preT(M.clk(s, 'pre')), [a, b] = M.crossings(M.PRE_WAY, 1.7, t); return [["段階1、正反応", `${a}`], ["段階1、逆反応", `${b}`], ["段階2", `${M.crossings(M.PRE_WAY, 4.6, t)[0]}`]]; } },
  multiCurve: { text: "山が2つ：素反応が2段階。間の谷が中間段階 NO₃ + NO + CO である。", facts: () => [['steps', '2'], ['ΔH', `${M.MULTI_DH.toFixed(1)} kJ/mol`]] },
  ea1: { text: "反応物から見た段階1の活性化エネルギー。こちらが大きいので、段階1が律速段階である。", facts: () => [["速度式", 'k[NO₂]²']] },
  ea2: { text: "中間体の谷から測った段階2の活性化エネルギー。小さいので、段階2は速い。", facts: () => [["段階2", "NO₃ + CO → NO₂ + CO₂"]] },
  multiDH: { text: "生成エンタルピーから求めた全体の ΔH。どの経路でも同じ値になる。", facts: () => [['ΔH', `${M.MULTI_DH.toFixed(1)} kJ/mol`]] },
  multiBall: { text: "系は2つの障壁を順に1回ずつ越える。", facts: () => [] },
  uncat: { text: "触媒のない経路：高い障壁が1つ。黒いボールは挑戦しても戻される。", facts: () => [['Eₐ', `約 ${M.CAT.Ea} kJ/mol`]] },
  catpath: { text: "I⁻ があるとき：新しい機構の各段階に1つずつ、低い障壁が2つ。赤いボールは越えられる。", facts: () => [["Eₐ（遅い段階）", `約 ${M.CAT.EaCat} kJ/mol`], ["k が大きくなる倍率：", `about ${sci(M.SPEEDUP, 0)}`]] },
  eaCat: { text: "触媒の有無での障壁。触媒は Eₐ を下げるが、始状態と終状態の準位は変わらない。", facts: () => [['without', `${M.CAT.Ea} kJ/mol`], ["I⁻ あり", `${M.CAT.EaCat} kJ/mol`]] },
  catDH: { text: "ΔH は始状態と終状態の準位で決まる。触媒は ΔH を変えない。", facts: () => [['ΔH', `${M.CAT.dH} kJ`]] },
};
