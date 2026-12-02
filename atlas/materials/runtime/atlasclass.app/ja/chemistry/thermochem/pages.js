// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
const sg = (x, n = 1) => (x > 0 ? '+' : '') + f(x, n);                              // with its sign either way
const S = M.SALTS, CAL = M.CAL, EQ = M.EQ, D = M.DHF;
const H2O = "H<sub>2</sub>O", CO2 = "CO<sub>2</sub>", CH4 = "CH<sub>4</sub>", O2 = "O<sub>2</sub>", H2 = "H<sub>2</sub>";
const kJr = "kJ/mol<sub>rxn</sub>";

export const PAGES = [
  {
    kicker: "第6章", title: "熱化学", sub: "反応熱",
    body: `
      <p class="lede">あらゆる化学反応と状態変化は、変化する物質と周囲のすべてとの間でエネルギーをやりとりします。熱化学は、そのエネルギーを熱として測定します。</p>
      <p>カップの中で、酸と塩基が反応します。反応で放出されたエネルギーは水に移り、温度計は ${f(M.CAL_DT)} °C 上がります。この上昇と、水の質量、水が1度あたりに必要とする熱から、反応熱を求められます。</p>
      <p>この章では、熱としてのエネルギーを追います。熱がどちらへ流れるか、どう測るか、融解や沸騰の間に何が起こるか、そして反応熱が結合、生成エンタルピーの表、反応の足し合わせからどう求められるかを学びます。</p>`,
    cam: { target: [ST.cal + 0.9, -0.2, 0], az: 16, el: 10, dist: 31 }, lit: 'thermo', look: {}, scene: 'cal',
    fig: "反応で水が温まる",
  },
  {
    kicker: '6.1', title: "吸熱過程と発熱過程", sub: "熱が流れる向き",
    body: `
      <p class="lede"><b>系</b>は調べている物質のことで、たとえば塩と、それが溶ける水です。<b>外界</b>はそれ以外のすべてです。系が得たエネルギーは外界が失い、その逆も同じです。</p>
      <p>系が外界から熱を吸収する過程は<b>吸熱</b>、外界へ熱を放出する過程は<b>発熱</b>です。温度計は外界の温度を示します。吸熱過程では下がり、発熱過程では上がります。</p>
      <p>結合を切ったり、引力に逆らって粒子を引き離したりするには、必ずエネルギーが必要です。結合や引力ができるときは、必ずエネルギーが放出されます。生成するものが放出するエネルギーが、切断に必要なエネルギーより大きいとき、その過程は発熱です。</p>
      <p>これは反応だけでなく物理変化にもあてはまります。融解と沸騰は吸熱、凝固と凝縮は発熱です。溶解はどちらにもなります。NH<sub>4</sub>NO<sub>3</sub> は溶けるとき 1 mol あたり ${f(S.cold.dH)} kJ を吸収し、CaCl<sub>2</sub> は 1 mol あたり ${f(-S.hot.dH)} kJ を放出します。</p>
      <p><b>例。</b>${f(M.PACK.salt)} g の ${S.cold.html}（${S.cold.M} g/mol）が、${f(M.PACK.water)} g の水（${f(M.PACK.T0)} °C）に溶けます。熱を吸収し（<i>q</i> > 0）、その熱は ${f(M.PACK.salt + M.PACK.water)} g の溶液から奪われるので、溶液の ΔT は負になります：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n &= \frac{${f(M.PACK.salt)}}{${S.cold.M}} = ${M.packN('cold').toFixed(3)}\ \text{mol} \\ q &= ${M.packN('cold').toFixed(3)} \times ${f(S.cold.dH)} = ${M.packQ('cold').toFixed(2)}\ \text{kJ} \\ \Delta T &= \frac{-${(M.packQ('cold') * 1000).toFixed(0)}}{(${f(M.PACK.salt + M.PACK.water)})(${M.C_WATER})} = ${t(M.packDT('cold'))}\ {}^\circ\text{C}\end{aligned}`)}</div>
      <p>冷却パックは ${f(M.PACK.T0 + M.packDT('cold'))} °C まで下がります。同じ質量の ${S.hot.html} は、水を ${f(M.packDT('hot'))} °C 温めて ${f(M.PACK.T0 + M.packDT('hot'))} °C にします。</p>`,
    cam: { target: [ST.exo, 0.7, 0], az: 0, el: 8, dist: 31 }, lit: 'heatOut', look: {}, scene: 'exo',
    fig: "熱の出入り",
  },
  {
    kicker: '6.2', title: "エネルギー図", sub: "反応物、生成物、そのあいだの山",
    body: `
      <p class="lede">エネルギー図は、反応する系のエンタルピー <i>H</i> を、反応の進行度に対してプロットしたものです。左が反応物、右が生成物です。</p>
      <p>両者の高さの差が<b>反応エンタルピー</b>です：</p>
      <div class="eq">${tex(String.raw`\Delta H = H_\text{products} - H_\text{reactants}`)}</div>
      <p>発熱反応では生成物が低いので Δ<i>H</i> < 0 です。失われたエネルギーは熱として出ていきました。メタンの燃焼 ${CH4} + 2 ${O2} → ${CO2} + 2 ${H2O}(l) では Δ<i>H</i> = ${f(M.DH_COMB)} ${kJr} です。</p>
      <p>吸熱反応では生成物が高いので Δ<i>H</i> > 0 です。N<sub>2</sub> + ${O2} → 2 NO では Δ<i>H</i> = ${sg(M.DH_NO)} ${kJr} です。</p>
      <p>2つの準位の間には山があります。反応物からの山の高さが<b>活性化エネルギー</b> <i>E</i><sub>a</sub> で、衝突する粒子が組み替わるために必要なエネルギーです。これは反応の速さを決めますが、放出される熱の量は決めません。Δ<i>H</i> は、系の始状態と終状態だけで決まります。</p>`,
    cam: { target: [ST.diag, 0.4, 0], az: 0, el: 4, dist: 43 }, lit: 'dHexo', look: {}, scene: 'diag',
    fig: "発熱と吸熱",
  },
  {
    kicker: '6.3', title: "熱の移動と熱平衡", sub: "熱は高温から低温へ、温度が等しくなるまで",
    body: `
      <p class="lede">温度は、物質を構成する粒子の平均運動エネルギーの尺度です。熱いものが冷たいものに触れると、境界で粒子どうしが衝突し、平均すると速い粒子が遅い粒子にエネルギーを渡します。</p>
      <p>温度差によるこのエネルギーの移動が<b>熱</b>です。熱は必ず高温側から低温側へ流れ、2つが同じ温度になると止まります。これが<b>熱平衡</b>です。</p>
      <p>熱が外へ逃げなければ、高温の物体が失った熱量はすべて、低温の物体が得ます：</p>
      <div class="eq">${tex(String.raw`q_\text{hot} = -q_\text{cold}`)}</div>
      <p><b>例。</b>${f(EQ.mCu)} g の銅（<i>c</i> = ${M.C_CU} J/g °C、${f(EQ.TCu)} °C）を、${f(EQ.mW)} g の水（${f(EQ.TW)} °C）に入れます。失った熱と得た熱を等しいとおいて、最終温度を求めます：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&(${f(EQ.mCu)})(${M.C_CU})(${f(EQ.TCu)} - T_f) \\ &\quad = (${f(EQ.mW)})(${M.C_WATER})(T_f - ${f(EQ.TW)}) \\ &T_f = ${M.T_FINAL.toFixed(1)}\ {}^\circ\text{C}\end{aligned}`)}</div>
      <p>銅は ${f(EQ.TCu - M.T_FINAL)} °C 下がり、水はわずか ${f(M.T_FINAL - EQ.TW)} °C しか上がりません。どちらも同じ ${(M.Q_EQ / 1000).toFixed(2)} kJ の熱をやりとりしましたが、水は1度あたりにずっと多くのエネルギーを必要とします。</p>`,
    cam: { target: [ST.equil, 0.2, 0], az: 8, el: 6, dist: 30 }, lit: 'flow', look: {}, scene: 'equil',
    fig: "銅と水が同じ温度になる",
  },
  {
    kicker: '6.4', title: "熱容量と熱量測定", sub: "q = mcΔT",
    body: `
      <p class="lede">試料を温めるのに必要な熱は、質量と温度上昇に比例します：</p>
      <div class="eq">${tex(String.raw`q = mc\,\Delta T`)}</div>
      <p><i>c</i> は<b>比熱容量</b>で、1 g を 1 °C 温めるのに必要な熱です。<b>熱容量</b> <i>C</i> = <i>mc</i> は、物体全体を 1 °C 温めるのに必要な熱です。<i>q</i> が正なら、試料が熱を得たことを意味します。</p>
      <table class="data">
        <tr><th>物質</th><td>水</td><td>アルミニウム</td><td>鉄</td><td>銅</td></tr>
        <tr><th><i>c</i> (J/g °C)</th><td>${M.C_WATER}</td><td>${M.C_AL}</td><td>${M.C_FE}</td><td>${M.C_CU}</td></tr>
      </table>
      <p><b>熱量計</b>は、質量のわかっている水の中で過程を行い、水の温度変化を測ります。コーヒーカップ熱量計ではカップが熱を閉じ込めるので、反応が放出した熱は溶液が得た熱に等しくなります：<i>q</i><sub>rxn</sub> = −<i>q</i><sub>soln</sub>。</p>
      <p><b>例。</b>${f(CAL.V)} mL の ${CAL.M.toFixed(2)} M HCl と ${f(CAL.V)} mL の ${CAL.M.toFixed(2)} M NaOH を、ともに ${f(CAL.Ti)} °C で混ぜます。温度は ${f(CAL.Tf)} °C まで上がります。溶液を ${f(M.CAL_MASS)} g の水とみなします：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q_\text{soln} &= (${f(M.CAL_MASS)})(${M.C_WATER})(${f(M.CAL_DT)}) \\ &= ${M.CAL_Q.toFixed(0)}\ \text{J} \\ n_{\text{H}_2\text{O}} &= (${(CAL.V / 1000).toFixed(3)})(${CAL.M.toFixed(2)}) = ${M.CAL_N.toFixed(4)}\ \text{mol} \\ \Delta H &= \frac{-${(M.CAL_Q / 1000).toFixed(2)}\ \text{kJ}}{${M.CAL_N.toFixed(4)}\ \text{mol}} \\ &= ${t(M.CAL_DH)}\ \text{kJ/mol}\end{aligned}`)}</div>
      <p>反応が、水の得た熱を放出したので、符号は負です。カップや空気を通して熱が逃げると、測定される Δ<i>T</i> が小さくなり、Δ<i>H</i> の大きさも小さくなります。</p>`,
    cam: { target: [ST.cal + 0.9, -0.2, 0], az: 6, el: 6, dist: 29 }, lit: 'tcurve', look: {}, scene: 'cal',
    fig: "コーヒーカップ熱量計",
  },
  {
    kicker: '6.5', title: "状態変化のエネルギー", sub: "加熱曲線の平らな部分",
    body: `
      <p class="lede">${f(M.HEAT.m)} g の氷を ${f(M.HEAT.T0)} °C から ${f(M.HEAT.T1)} °C の水蒸気まで、一定の割合で加熱します。温度は上がり、氷が融ける間は止まり、再び上がり、水が沸騰する間にまた止まります。</p>
      <p>傾いた部分では、熱が粒子を速く動かします。<i>q</i> = <i>mc</i>Δ<i>T</i> で、相ごとに固有の <i>c</i> をもちます。平らな部分では、熱は運動エネルギーではなく、粒子どうしの引力に逆らって引き離すことに使われるため、温度は変わりません。ここでは <i>q</i> = <i>n</i>Δ<i>H</i> で、<b>融解エンタルピー</b> Δ<i>H</i><sub>fus</sub> = ${M.DH_FUS} kJ/mol、<b>蒸発エンタルピー</b> Δ<i>H</i><sub>vap</sub> = ${M.DH_VAP} kJ/mol です。</p>
      <table class="data">
        <tr><th>段階</th><th>求め方</th><th><i>q</i> (kJ)</th></tr>
        ${M.HEAT_STEPS.map(([name, q], i) => `<tr><td>${name}</td><td>${[`<i>mc</i><sub>ice</sub>Δ<i>T</i>`, `<i>n</i>Δ<i>H</i><sub>fus</sub>`, `<i>mc</i><sub>water</sub>Δ<i>T</i>`, `<i>n</i>Δ<i>H</i><sub>vap</sub>`, `<i>mc</i><sub>steam</sub>Δ<i>T</i>`][i]}</td><td>${q.toFixed(2)}</td></tr>`).join('')}
        <tr><th>合計</th><td></td><td>${M.HEAT_TOTAL.toFixed(1)}</td></tr>
      </table>
      <p>ここで <i>n</i> = ${f(M.HEAT.m)}/${M.M_H2O} = ${M.HEAT_N.toFixed(3)} mol です。沸騰が圧倒的に多くの熱を必要とします。融解は引力をゆるめるだけですが、沸騰は分子を完全に引き離すからです。</p>
      <p>逆向きに進めると、各段階は同じ熱を放出します。凝縮と凝固は発熱で、Δ<i>H</i> = −Δ<i>H</i><sub>vap</sub> と −Δ<i>H</i><sub>fus</sub> です。</p>`,
    cam: { target: [ST.phase - 0.3, 0.5, 0], az: 4, el: 5, dist: 35 }, lit: 'hcurve', look: {}, scene: 'phase',
    fig: "水の加熱曲線",
  },
  {
    kicker: '6.6', title: "反応エンタルピー", sub: "ΔH は書かれた反応式に対応する",
    body: `
      <p class="lede">圧力が一定のとき、反応が吸収または放出する熱が<b>エンタルピー変化</b> Δ<i>H</i> です。反応1モルあたりで表します。つまり、書かれた係数をモル数とみなして、つり合った反応式を1回進めた量です。</p>
      <div class="eq">${tex(String.raw`\begin{gathered}2\,\text{H}_2(g) + \text{O}_2(g) \rightarrow 2\,\text{H}_2\text{O}(l) \\ \Delta H = ${t(M.DH_H2)}\ \text{kJ/mol}_\text{rxn}\end{gathered}`)}</div>
      <p>これは、${H2} 2 mol と ${O2} 1 mol が使われ、水 2 mol ができるごとに ${f(-M.DH_H2)} kJ が放出されるということです。反応式を変えると Δ<i>H</i> も変わります。</p>
      <table class="data">
        <tr><th>反応式</th><th>Δ<i>H</i> (kJ)</th></tr>
        <tr><td>2 ${H2} + ${O2} → 2 ${H2O}</td><td>${f(M.DH_H2)}</td></tr>
        <tr><td>${H2} + ½ ${O2} → ${H2O}</td><td>${f(M.DH_H2 / 2)}</td></tr>
        <tr><td>2 ${H2O} → 2 ${H2} + ${O2}</td><td>${sg(-M.DH_H2)}</td></tr>
      </table>
      <p>係数を半分にすると Δ<i>H</i> も半分になります。反応を逆にすると Δ<i>H</i> の符号が変わります。</p>
      <p><b>例題。</b>${f(M.BURN.g)} g の ${H2} が燃えると、どれだけの熱が放出されますか。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{H}_2} &= \frac{${f(M.BURN.g)}}{${M.M_H2}} = ${(M.BURN.g / M.M_H2).toFixed(3)}\ \text{mol} \\ n_\text{rxn} &= \frac{${(M.BURN.g / M.M_H2).toFixed(3)}}{2} = ${M.BURN_NRXN.toFixed(3)}\ \text{mol} \\ q &= ${M.BURN_NRXN.toFixed(3)} \times (${t(M.DH_H2)}) \\ &= ${t(M.BURN_Q, 0)}\ \text{kJ}\end{aligned}`)}</div>
      <p>約 ${f(-M.BURN_Q, 0)} kJ が熱として出ていきます。図では、1回の出来事が反応1モルに当たり、そのたびに放出される熱に ${f(-M.DH_H2)} kJ が加わります。</p>`,
    cam: { target: [ST.rxn - 0.3, 0.2, 0], az: 0, el: 6, dist: 27 }, lit: 'heatbar', look: {}, scene: 'rxn',
    fig: "反応1 mol あたり、熱は同じ",
  },
  {
    kicker: '6.7', title: "結合エンタルピー", sub: "切るにはエネルギーが必要、つくると放出される",
    body: `
      <p class="lede">反応は2段階で考えられます。まず反応物のすべての結合を切り、次に生成物のすべての結合をつくります。結合を切るにはエネルギーが必要で、つくるとエネルギーが放出されます。</p>
      <p><b>結合エンタルピー</b>は、気相で結合1モルを切るのに必要なエネルギーです。表には多くの分子での平均値が載っています。</p>
      <table class="data">
        <tr><th>結合</th>${Object.keys(M.BE).map(b => `<td>${b}</td>`).join('')}</tr>
        <tr><th>kJ/mol</th>${Object.values(M.BE).map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H = &\textstyle\sum(\text{bonds broken}) \\ &- \textstyle\sum(\text{bonds formed})\end{aligned}`)}</div>
      <p><b>例題。</b>${CH4}(g) + 2 ${O2}(g) → ${CO2}(g) + 2 ${H2O}(g)。構造式を描いて結合を数えます。切れるのは C–H 4本と O=O 2本、できるのは C=O 2本と O–H 4本です。反応1モルあたり kJ で表すと、</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{in} &= 4(${M.BE['C–H']}) + 2(${M.BE['O=O']}) = ${M.BE_IN} \\ \text{out} &= 2(${M.BE['C=O']}) + 4(${M.BE['O–H']}) = ${M.BE_OUT} \\ \Delta H &= ${M.BE_IN} - ${M.BE_OUT} = ${M.DH_BOND}\ \text{kJ}\end{aligned}`)}</div>
      <p>できる結合のほうが切れる結合より強いので、この反応は発熱です。実測値は ${f(M.DH_COMB_G)} kJ で、見積もりは近いものの正確ではありません。表の値は平均であり、この分子の結合そのものの値ではないからです。</p>`,
    cam: { target: [ST.bond + 1.2, 0.6, 0], az: 0, el: 5, dist: 34 }, lit: 'dHbond', look: {}, scene: 'bond',
    fig: "切れる結合、できる結合",
  },
  {
    kicker: '6.8', title: "生成エンタルピー", sub: "単体から測定したすべての化合物",
    body: `
      <p class="lede"><b>標準生成エンタルピー</b> Δ<i>H</i>°<sub>f</sub> は、化合物1モルが標準状態（1 atm、通常は 25 °C）の単体から生成するときのエンタルピー変化です。</p>
      <p>${O2}(g)、${H2}(g)、C(s, 黒鉛) のように標準状態の単体では、Δ<i>H</i>°<sub>f</sub> = 0 です。生成は単体から定義されるので、単体が基準のゼロです。</p>
      <table class="data">
        <tr><th>物質</th><td>${CH4}(g)</td><td>${CO2}(g)</td><td>${H2O}(l)</td><td>${H2O}(g)</td></tr>
        <tr><th>Δ<i>H</i>°<sub>f</sub> (kJ/mol)</th><td>${f(D.CH4)}</td><td>${f(D.CO2)}</td><td>${f(D.H2Ol)}</td><td>${f(D.H2Og)}</td></tr>
      </table>
      <p>どんな反応も、紙の上では、反応物をいったん単体に分解し、そこから生成物をつくる過程として考えられます。すると次の式になります。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H^\circ_\text{rxn} = &\textstyle\sum n\,\Delta H^\circ_f(\text{products}) \\ &- \textstyle\sum n\,\Delta H^\circ_f(\text{reactants})\end{aligned}`)}</div>
      <p><b>例題。</b>${CH4}(g) + 2 ${O2}(g) → ${CO2}(g) + 2 ${H2O}(l):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H^\circ &= [${t(D.CO2)} + 2(${t(D.H2Ol)})] \\ &\quad - [${t(D.CH4)} + 2(0)] \\ &= ${t(M.DH_COMB)}\ \text{kJ/mol}_\text{rxn}\end{aligned}`)}</div>
      <p>各 Δ<i>H</i>°<sub>f</sub> に係数をかけ、状態にも注意しましょう。水が気体なら、代わりに ${f(M.DH_COMB_G)} kJ になります。</p>`,
    cam: { target: [ST.form + 1.2, 0.2, 0], az: 0, el: 5, dist: 36 }, lit: 'dHform', look: {}, scene: 'form',
    fig: "元素を経由して",
  },
  {
    kicker: '6.9', title: "ヘスの法則", sub: "段階を足せば、ΔH も足せる",
    body: `
      <p class="lede">エンタルピーは<b>状態関数</b>です。Δ<i>H</i> は、過程の始まりと終わりだけで決まり、経路には依存しません。したがって、反応がいくつかの段階の和なら、その Δ<i>H</i> も各段階の和です。これが<b>ヘスの法則</b>です。</p>
      <p>炭素は、直接 ${CO2} に燃えることも、まず CO になってから ${CO2} になることもできます。</p>
      <table class="data">
        <tr><td>C(s) + ½ ${O2}(g) → CO(g)</td><td>${f(M.HESS.co)} kJ</td></tr>
        <tr><td>CO(g) + ½ ${O2}(g) → ${CO2}(g)</td><td>${f(M.HESS_2)} kJ</td></tr>
        <tr><th>C(s) + ${O2}(g) → ${CO2}(g)</th><th>${f(M.HESS.co2)} kJ</th></tr>
      </table>
      <p>与えられた式を足して目的の式にするには、式を1つ<b>逆向き</b>にしてその Δ<i>H</i> の符号を変えるか、式を<b>何倍か</b>して Δ<i>H</i> も同じ倍数にします。そのうえで足し合わせ、両辺に現れるものを消します。</p>
      <p><b>例。</b>3つの燃焼反応から、2 C(s) + ${H2}(g) → C<sub>2</sub>H<sub>2</sub>(g) の Δ<i>H</i> を求めます。</p>
      <table class="data">
        <tr><td>(1) C(s) + ${O2} → ${CO2}</td><td>${f(M.ACET.c)}</td><td>× 2</td></tr>
        <tr><td>(2) ${H2} + ½ ${O2} → ${H2O}(l)</td><td>${f(M.ACET.h2)}</td><td>そのまま</td></tr>
        <tr><td>(3) C<sub>2</sub>H<sub>2</sub> + ⁵⁄₂ ${O2} → 2 ${CO2} + ${H2O}(l)</td><td>${f(M.ACET.c2h2)}</td><td>逆向き</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H &= 2(${t(M.ACET.c)}) + (${t(M.ACET.h2)}) \\ &\quad + ${t(-M.ACET.c2h2)} \\ &= ${sg(M.ACET_DH).replace('−', '-')}\ \text{kJ}\end{aligned}`)}</div>
      <p>${CO2}、水、⁵⁄₂ ${O2} が消えて、目的の式が残ります。答えは正です。アセチレンは、その構成元素より ${f(M.ACET_DH)} kJ 高いところにあります。</p>
      `,
    cam: { target: [ST.hess + 0.4, 0.2, 0], az: 0, el: 5, dist: 32 }, lit: 'direct', look: {}, scene: 'hess',
    fig: "2つの経路、1つの ΔH",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const T1 = x => `${x.toFixed(1)} °C`;
export const PLATES = {
  coldpack: { text: `${M.PACK.salt.toFixed(1)} g の NH₄NO₃ が ${M.PACK.water.toFixed(1)} g の水に溶けるようす。溶けるときに熱を吸収するので、まわりの水は冷えます。吸熱です。`, facts: s => [['dissolved', `${(100 * M.packU(s.c)).toFixed(0)}%`], ["溶解エンタルピー", `+${S.cold.dH} kJ/mol`], ['temperature', T1(M.packT('cold', s.c))]] },
  hotpack: { text: `${M.PACK.salt.toFixed(1)} g の CaCl₂ が ${M.PACK.water.toFixed(1)} g の水に溶けるようす。イオンは水を強く引きつけます。その引力ができるときに放出される熱が、結晶を壊すのに必要な熱より大きいので、水は温まります。発熱です。`, facts: s => [['dissolved', `${(100 * M.packU(s.c)).toFixed(0)}%`], ["溶解エンタルピー", `${f(S.hot.dH)} kJ/mol`], ['temperature', T1(M.packT('hot', s.c))]] },
  heatIn: { text: "周囲から系へ流れ込む熱。塩が溶けている間だけ流れます。", facts: s => [["ここまでに吸収した熱", `${(M.packQ('cold') * M.packU(s.c)).toFixed(2)} kJ`]] },
  heatOut: { text: "系から周囲へ流れ出る熱。温度計は周囲を測っているので、示す値は上がります。", facts: s => [["ここまでに放出した熱", `${(-M.packQ('hot') * M.packU(s.c)).toFixed(2)} kJ`]] },
  exoDiag: { text: "メタンの燃焼。生成物は反応物より下にあり、その差が熱として出ていきます。", facts: () => [['ΔH', `${f(M.DH_COMB)} kJ/mol rxn`]] },
  endoDiag: { text: "高温のエンジンのように、窒素と酸素が NO になる反応。生成物は反応物より上にあり、その差は熱として吸収されました。", facts: () => [['ΔH', `${sg(M.DH_NO)} kJ/mol rxn`]] },
  dHexo: { text: "ΔH = H(生成物) − H(反応物)。下向き：負で、発熱です。", facts: () => [['ΔH', `${f(M.DH_COMB)} kJ/mol rxn`]] },
  dHendo: { text: "ΔH = H(生成物) − H(反応物)。上向き：正で、吸熱です。", facts: () => [['ΔH', `${sg(M.DH_NO)} kJ/mol rxn`]] },
  eaExo: { text: "活性化エネルギー：反応物から見て、障壁がどれだけ高いか。決めるのは反応速度で、ΔH ではありません。", facts: () => [] },
  eaEndo: { text: "吸熱反応の活性化エネルギーは、障壁が生成物より上にあるため、少なくとも ΔH と同じ大きさです。", facts: () => [] },
  tgraph: { text: "2つの温度を時間に対して表したもの。同じ最終温度に近づき、その後はそのままです。熱平衡です。", facts: s => [['copper', T1(M.tCu(s.c))], ['water', T1(M.tW(s.c))], ['final', T1(M.T_FINAL)]] },
  copper: { text: `${EQ.mCu.toFixed(1)} g の銅、c = ${M.C_CU} J/g °C。熱容量はわずか ${M.CCU.toFixed(1)} J/°C なので、温度が変わりやすいです。`, facts: s => [['temperature', T1(M.tCu(s.c))], ["熱容量 mc", `${M.CCU.toFixed(1)} J/°C`]] },
  water: { text: `${EQ.mW.toFixed(1)} g の水、c = ${M.C_WATER} J/g °C：熱容量は ${M.CW.toFixed(0)} J/°C で、銅の20倍以上です。`, facts: s => [['temperature', T1(M.tW(s.c))], ["熱容量 mc", `${M.CW.toFixed(0)} J/°C`]] },
  flow: { text: "熱：境界での衝突で、高温の物体の速く動く粒子から、低温の物体の遅い粒子へ移るエネルギー。温度が近づくにつれて遅くなり、等しくなると止まります。", facts: s => [["ここまでに移った熱", `${M.eqQ(s.c).toFixed(0)} J`], ["合計", `${M.Q_EQ.toFixed(0)} J`]] },
  cup: { text: "入れ子にした2つの発泡カップとふた。発泡材は熱を伝えにくいので、反応の熱はほぼすべて溶液に残ります。カップ自体の熱容量は無視できるものとします。", facts: () => [] },
  soln: { text: `${M.CAL_MASS.toFixed(1)} g の溶液。比熱は水と同じとします。H₃O⁺（赤）と OH⁻（青）が出会って水になり、熱を放出します。`, facts: s => [['temperature', T1(M.calT(s.c))], ["ここまでに得た熱", `${(M.CAL_MASS * M.C_WATER * (M.calT(s.c) - CAL.Ti)).toFixed(0)} J`]] },
  thermo: { text: "温度計は溶液、つまり反応の周囲の温度を測ります。上昇は、反応が発熱であることを意味します。", facts: s => [['reading', T1(M.calT(s.c))]] },
  tcurve: { text: `温度は、溶液を混ぜるまで ${CAL.Ti.toFixed(1)} °C で一定で、その後 ${CAL.Tf.toFixed(1)} °C まで急に上がります。`, facts: s => [["現在の T", T1(M.calT(s.c))], ['ΔT', `${M.CAL_DT.toFixed(1)} °C`], ["q = mcΔT", `${M.CAL_Q.toFixed(0)} J`]] },
  hcurve: { text: "加えた熱に対する温度。1つの相が温まる間は傾き、相変化の間は 0 °C と 100 °C で平らになります。", facts: s => { const q = M.heatQ(s.c); return [["加えた熱", `${q.toFixed(1)} kJ`], ['temperature', T1(M.heatT(q))], ['now', M.heatStage(q)]]; } },
  sample: { text: "水の分子：振動する格子に固定され、次にたがいにすべり合い、やがて自由に飛び回ります。平らな段階の熱は、分子を引き離すのに使われます。", facts: s => { const q = M.heatQ(s.c); return [["液体または気体", `${(100 * M.melted(q)).toFixed(0)}%`], ['gas', `${(100 * M.boiled(q)).toFixed(0)}%`]]; } },
  mix: { text: "2個の H₂ と1個の O₂ が2個の H₂O になります。反応式を書かれたとおりに1回進めた量です。1回の閃光が放出された熱です。", facts: s => [["反応のモル数", M.rxnDone(s.c).toFixed(2)]] },
  heatbar: { text: `放出された熱：反応1モルあたり ${f(-M.DH_H2)} kJ なので、等しい刻みで増えます。`, facts: s => [['released', `${(-M.DH_H2 * M.rxnDone(s.c)).toFixed(1)} kJ`], ['ΔH', `${f(M.DH_H2)} kJ/mol rxn`]] },
  atoms: { text: "メタンと酸素分子2個が原子にばらばらになり、その後、二酸化炭素と水分子2個として結びつきます。", facts: s => { const b = M.bondStep(s.c); return [["切断される結合", `${Math.min(Math.floor(b), 6)} / 6`], ["生成される結合", `${Math.max(Math.floor(b) - 6, 0)} / 6`]]; } },
  ladder: { text: "エンタルピーを段階ごとに示したもの：結合が切れるたびにその結合エンタルピーの分だけ上がり、結合ができるたびにその分だけ下がります。", facts: s => [["現在の H", `${f(M.bondH(M.bondStep(s.c)), 0)} kJ`], ["最上段（自由原子）", `+${M.BE_IN} kJ`]] },
  dHbond: { text: "はしごの終点：切れた結合から、できた結合を引いた値。", facts: () => [['broken', `${M.BE_IN} kJ`], ['formed', `${M.BE_OUT} kJ`], ['ΔH', `${M.DH_BOND} kJ`]] },
  elements: { text: "標準状態の炭素、水素、酸素。標準生成エンタルピーは定義上 0 であり、すべての ΔH°f を測る基準の水準になります。", facts: () => [['ΔH°f', '0']] },
  reactants: { text: "CH₄ 1 mol と O₂ 2 mol。", facts: () => [["Σ nΔH°f", `${f(D.CH4)} kJ`]] },
  products: { text: "CO₂ 1 mol と液体の H₂O 2 mol。", facts: () => [["Σ nΔH°f", `${f(D.CO2 + 2 * D.H2Ol)} kJ`]] },
  formPath: { text: "上向き：CH₄ を元素に分解する。生成の逆の過程です。下向き：元素から CO₂ と 2 つの H₂O を生成する。", facts: () => [['up', `+${f(-D.CH4)} kJ`], ['down', `${f(D.CO2 + 2 * D.H2Ol)} kJ`]] },
  dHform: { text: "反応は反応物から生成物へ直接進みます。ΔH は、元素を経由する経路の場合と同じです。", facts: () => [['ΔH°rxn', `${f(M.DH_COMB)} kJ`]] },
  hessTop: { text: "黒鉛と酸素：単体なので H = 0。", facts: () => [] },
  hessMid: { text: "一酸化炭素と、まだ反応していない酸素。すべての経路がここを通るわけではありません。", facts: () => [["CO の ΔH°f", `${f(D.CO)} kJ/mol`]] },
  hessBot: { text: "二酸化炭素。", facts: () => [["CO₂ の ΔH°f", `${f(D.CO2)} kJ/mol`]] },
  direct: { text: "炭素を直接 CO₂ になるまで燃やす。", facts: () => [['ΔH', `${f(M.HESS.co2)} kJ`]] },
  twostep: { text: "炭素から CO、そして CO から CO₂ へ。2つの段階を足すと1つの反応になります。始まりも終わりも同じなので、ΔH も同じです。", facts: () => [["段階1", `${f(M.HESS.co)} kJ`], ["段階2", `${f(M.HESS_2)} kJ`], ['sum', `${f(M.HESS.co + M.HESS_2)} kJ`]] },
};
