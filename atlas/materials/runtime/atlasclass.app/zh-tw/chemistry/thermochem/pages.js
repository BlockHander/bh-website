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
    kicker: "第 6 章", title: "熱化學", sub: "反應熱",
    body: `
      <p class="lede">每個化學反應和每個狀態變化,都會在發生變化的物質與周圍的一切之間轉移能量。熱化學以熱來測量這份能量。</p>
      <p>杯中,酸與鹼發生反應。反應釋出的能量進入水中,溫度計上升 ${f(M.CAL_DT)} °C。由這個溫升、水的質量,以及水每升高一度所需的熱,就能算出反應熱。</p>
      <p>本章追蹤以熱形式存在的能量:它往哪個方向流動、如何測量、在熔化與沸騰時會怎樣,以及反應熱如何由鍵能、生成焓表,以及反應式的相加求得。</p>`,
    cam: { target: [ST.cal + 0.9, -0.2, 0], az: 16, el: 10, dist: 31 }, lit: 'thermo', look: {}, scene: 'cal',
    fig: "反應使水變暖",
  },
  {
    kicker: '6.1', title: "吸熱與放熱過程", sub: "熱流的方向",
    body: `
      <p class="lede"><b>系統</b>是正在研究的物質,例如鹽和溶解它的水。<b>surroundings</b>(環境)是其餘的一切。系統得到的能量,環境就失去;反過來也一樣。</p>
      <p>當系統從環境吸收熱時,這個過程是<b>吸熱</b>(endothermic);當系統向環境放出熱時,則是<b>放熱</b>(exothermic)。溫度計量的是環境的溫度:吸熱過程中讀數下降,放熱過程中讀數上升。</p>
      <p>斷開鍵結,或克服粒子間的吸引力把粒子拉開,一定需要能量。形成鍵結或吸引力,一定會釋出能量。當形成時釋出的能量多於斷開時所需的能量,這個過程就是放熱。</p>
      <p>這不只適用於反應,也適用於物理變化。熔化和沸騰是吸熱;凝固和凝結是放熱。溶解則兩種情形都可能發生:NH<sub>4</sub>NO<sub>3</sub> 每溶解 1 莫耳吸收 ${f(S.cold.dH)} kJ,CaCl<sub>2</sub> 每莫耳釋出 ${f(-S.hot.dH)} kJ。</p>
      <p><b>例題。</b>${f(M.PACK.salt)} g 的 ${S.cold.html}(${S.cold.M} g/mol)溶解在 ${f(M.PACK.water)} g、${f(M.PACK.T0)} °C 的水中。它吸收熱(<i>q</i> > 0),這些熱來自 ${f(M.PACK.salt + M.PACK.water)} g 的溶液,所以溶液的 ΔT 為負值:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n &= \frac{${f(M.PACK.salt)}}{${S.cold.M}} = ${M.packN('cold').toFixed(3)}\ \text{mol} \\ q &= ${M.packN('cold').toFixed(3)} \times ${f(S.cold.dH)} = ${M.packQ('cold').toFixed(2)}\ \text{kJ} \\ \Delta T &= \frac{-${(M.packQ('cold') * 1000).toFixed(0)}}{(${f(M.PACK.salt + M.PACK.water)})(${M.C_WATER})} = ${t(M.packDT('cold'))}\ {}^\circ\text{C}\end{aligned}`)}</div>
      <p>冷敷袋的溫度降到 ${f(M.PACK.T0 + M.packDT('cold'))} °C。相同質量的 ${S.hot.html} 則使水升溫 ${f(M.packDT('hot'))} °C,達到 ${f(M.PACK.T0 + M.packDT('hot'))} °C。</p>`,
    cam: { target: [ST.exo, 0.7, 0], az: 0, el: 8, dist: 31 }, lit: 'heatOut', look: {}, scene: 'exo',
    fig: "吸熱、放熱",
  },
  {
    kicker: '6.2', title: "能量圖", sub: "反應物、產物,以及兩者之間的爬升",
    body: `
      <p class="lede">能量圖將反應系統的焓 <i>H</i> 對反應進程作圖。反應物在左,產物在右。</p>
      <p>兩者的高度差就是<b>反應焓</b>:</p>
      <div class="eq">${tex(String.raw`\Delta H = H_\text{products} - H_\text{reactants}`)}</div>
      <p>在放熱反應中,產物位置較低,所以 Δ<i>H</i> < 0;少掉的能量已以熱的形式離開。甲烷燃燒 ${CH4} + 2 ${O2} → ${CO2} + 2 ${H2O}(l),其 Δ<i>H</i> = ${f(M.DH_COMB)} ${kJr}。</p>
      <p>在吸熱反應中,產物位置較高,所以 Δ<i>H</i> > 0。N<sub>2</sub> + ${O2} → 2 NO 的 Δ<i>H</i> = ${sg(M.DH_NO)} ${kJr}。</p>
      <p>兩個能階之間有一座能障。它高出反應物的高度就是<b>活化能</b> <i>E</i><sub>a</sub>:碰撞的粒子重新排列所需的能量。它決定反應進行得多快,而不是放出多少熱。Δ<i>H</i> 只取決於系統的起點與終點。</p>`,
    cam: { target: [ST.diag, 0.4, 0], az: 0, el: 4, dist: 43 }, lit: 'dHexo', look: {}, scene: 'diag',
    fig: "放熱與吸熱",
  },
  {
    kicker: '6.3', title: "熱傳遞與熱平衡", sub: "由熱流向冷,直到溫度相同",
    body: `
      <p class="lede">溫度衡量物質粒子的平均動能。熱的物體碰到冷的物體時,粒子在交界處碰撞,平均而言,較快的粒子把能量傳給較慢的粒子。</p>
      <p>因溫度差而產生的這種能量轉移就是<b>熱</b>。熱總是由高溫流向低溫,當兩者達到相同溫度時就停止:這就是<b>熱平衡</b>。</p>
      <p>如果沒有熱散失,熱的物體失去的每一焦耳,冷的物體都會得到:</p>
      <div class="eq">${tex(String.raw`q_\text{hot} = -q_\text{cold}`)}</div>
      <p><b>例題。</b>將 ${f(EQ.mCu)} g 的銅(<i>c</i> = ${M.C_CU} J/g °C,${f(EQ.TCu)} °C)投入 ${f(EQ.mW)} g、${f(EQ.TW)} °C 的水中。令失去的熱等於得到的熱,求最終溫度:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&(${f(EQ.mCu)})(${M.C_CU})(${f(EQ.TCu)} - T_f) \\ &\quad = (${f(EQ.mW)})(${M.C_WATER})(T_f - ${f(EQ.TW)}) \\ &T_f = ${M.T_FINAL.toFixed(1)}\ {}^\circ\text{C}\end{aligned}`)}</div>
      <p>銅下降 ${f(EQ.TCu - M.T_FINAL)} °C;水只上升 ${f(M.T_FINAL - EQ.TW)} °C。兩者交換的是同樣的 ${(M.Q_EQ / 1000).toFixed(2)} kJ 的熱,但水每度所需的能量多得多。</p>`,
    cam: { target: [ST.equil, 0.2, 0], az: 8, el: 6, dist: 30 }, lit: 'flow', look: {}, scene: 'equil',
    fig: "銅與水達到同一溫度",
  },
  {
    kicker: '6.4', title: "熱容量與量熱法", sub: "q = mcΔT",
    body: `
      <p class="lede">使樣品升溫所需的熱,與它的質量和溫升成正比:</p>
      <div class="eq">${tex(String.raw`q = mc\,\Delta T`)}</div>
      <p><i>c</i> 是<b>比熱</b>,即使 1 g 物質升高 1 °C 所需的熱。<b>熱容量</b> <i>C</i> = <i>mc</i> 是使整個物體升高 1 °C 所需的熱。<i>q</i> 為正,表示樣品得到熱。</p>
      <table class="data">
        <tr><th>物質</th><td>水</td><td>鋁</td><td>鐵</td><td>銅</td></tr>
        <tr><th><i>c</i> (J/g °C)</th><td>${M.C_WATER}</td><td>${M.C_AL}</td><td>${M.C_FE}</td><td>${M.C_CU}</td></tr>
      </table>
      <p><b>熱量計</b>讓過程在已知質量的水中進行,並測量水溫的變化。在咖啡杯熱量計中,杯子能保住熱,所以反應釋出的熱就是溶液得到的熱:<i>q</i><sub>rxn</sub> = −<i>q</i><sub>soln</sub>。</p>
      <p><b>例題。</b>將 ${f(CAL.V)} mL、${CAL.M.toFixed(2)} M 的 HCl 與 ${f(CAL.V)} mL、${CAL.M.toFixed(2)} M 的 NaOH(兩者皆為 ${f(CAL.Ti)} °C)混合。溫度升到 ${f(CAL.Tf)} °C。將溶液視為 ${f(M.CAL_MASS)} g 的水:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q_\text{soln} &= (${f(M.CAL_MASS)})(${M.C_WATER})(${f(M.CAL_DT)}) \\ &= ${M.CAL_Q.toFixed(0)}\ \text{J} \\ n_{\text{H}_2\text{O}} &= (${(CAL.V / 1000).toFixed(3)})(${CAL.M.toFixed(2)}) = ${M.CAL_N.toFixed(4)}\ \text{mol} \\ \Delta H &= \frac{-${(M.CAL_Q / 1000).toFixed(2)}\ \text{kJ}}{${M.CAL_N.toFixed(4)}\ \text{mol}} \\ &= ${t(M.CAL_DH)}\ \text{kJ/mol}\end{aligned}`)}</div>
      <p>符號為負,是因為反應釋出了水所得到的熱。經由杯子或空氣散失的熱,會使測得的 Δ<i>T</i> 偏小,因此 Δ<i>H</i> 的大小也偏小。</p>`,
    cam: { target: [ST.cal + 0.9, -0.2, 0], az: 6, el: 6, dist: 29 }, lit: 'tcurve', look: {}, scene: 'cal',
    fig: "咖啡杯量熱計",
  },
  {
    kicker: '6.5', title: "相變化的能量", sub: "加熱曲線上的平坦段",
    body: `
      <p class="lede">以穩定的速率加熱 ${f(M.HEAT.m)} g 的冰,從 ${f(M.HEAT.T0)} °C 加熱到 ${f(M.HEAT.T1)} °C 的水蒸氣。溫度先上升,冰熔化時停止上升,接著再上升,水沸騰時又停止。</p>
      <p>在斜坡段,熱使粒子運動加快:<i>q</i> = <i>mc</i>Δ<i>T</i>,每個相各有自己的 <i>c</i>。在平坦段,熱用來克服粒子間的吸引力,把粒子拉開,而不是增加動能,所以溫度不變。此時 <i>q</i> = <i>n</i>Δ<i>H</i>,其中<b>熔化焓</b> Δ<i>H</i><sub>fus</sub> = ${M.DH_FUS} kJ/mol,<b>汽化焓</b> Δ<i>H</i><sub>vap</sub> = ${M.DH_VAP} kJ/mol。</p>
      <table class="data">
        <tr><th>步驟</th><th>算法</th><th><i>q</i> (kJ)</th></tr>
        ${M.HEAT_STEPS.map(([name, q], i) => `<tr><td>${name}</td><td>${[`<i>mc</i><sub>冰</sub>Δ<i>T</i>`, `<i>n</i>Δ<i>H</i><sub>fus</sub>`, `<i>mc</i><sub>水</sub>Δ<i>T</i>`, `<i>n</i>Δ<i>H</i><sub>vap</sub>`, `<i>mc</i><sub>水蒸氣</sub>Δ<i>T</i>`][i]}</td><td>${q.toFixed(2)}</td></tr>`).join('')}
        <tr><th>總計</th><td></td><td>${M.HEAT_TOTAL.toFixed(1)}</td></tr>
      </table>
      <p>這裡 <i>n</i> = ${f(M.HEAT.m)}/${M.M_H2O} = ${M.HEAT_N.toFixed(3)} mol。沸騰所需的熱遠多於其他步驟:熔化只是使吸引力變鬆,而沸騰則使分子完全分離。</p>
      <p>反向進行時,每一步都會釋放相同的熱:凝結與凝固是放熱反應,Δ<i>H</i> 分別為 −Δ<i>H</i><sub>vap</sub> 與 −Δ<i>H</i><sub>fus</sub>。</p>
    `,
    cam: { target: [ST.phase - 0.3, 0.5, 0], az: 4, el: 5, dist: 35 }, lit: 'hcurve', look: {}, scene: 'phase',
    fig: "水的加熱曲線",
  },
  {
    kicker: '6.6', title: "反應焓", sub: "ΔH 對應所寫的方程式",
    body: `
      <p class="lede">在定壓下,反應吸收或釋放的熱稱為<b>焓變</b>Δ<i>H</i>。它以每莫耳反應表示:依照所寫的平衡方程式進行一次,係數視為莫耳數。</p>
      <div class="eq">${tex(String.raw`\begin{gathered}2\,\text{H}_2(g) + \text{O}_2(g) \rightarrow 2\,\text{H}_2\text{O}(l) \\ \Delta H = ${t(M.DH_H2)}\ \text{kJ/mol}_\text{rxn}\end{gathered}`)}</div>
      <p>也就是每使用 2 mol 的 ${H2} 與 1 mol 的 ${O2},生成 2 mol 的水,就釋放 ${f(-M.DH_H2)} kJ。方程式一改,Δ<i>H</i> 也隨之改變:</p>
      <table class="data">
        <tr><th>方程式</th><th>Δ<i>H</i> (kJ)</th></tr>
        <tr><td>2 ${H2} + ${O2} → 2 ${H2O}</td><td>${f(M.DH_H2)}</td></tr>
        <tr><td>${H2} + ½ ${O2} → ${H2O}</td><td>${f(M.DH_H2 / 2)}</td></tr>
        <tr><td>2 ${H2O} → 2 ${H2} + ${O2}</td><td>${sg(-M.DH_H2)}</td></tr>
      </table>
      <p>係數減半,Δ<i>H</i> 也減半;反應逆向,Δ<i>H</i> 變號。</p>
      <p><b>例題。</b>燃燒 ${f(M.BURN.g)} g 的 ${H2} 會釋放多少熱?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{H}_2} &= \frac{${f(M.BURN.g)}}{${M.M_H2}} = ${(M.BURN.g / M.M_H2).toFixed(3)}\ \text{mol} \\ n_\text{rxn} &= \frac{${(M.BURN.g / M.M_H2).toFixed(3)}}{2} = ${M.BURN_NRXN.toFixed(3)}\ \text{mol} \\ q &= ${M.BURN_NRXN.toFixed(3)} \times (${t(M.DH_H2)}) \\ &= ${t(M.BURN_Q, 0)}\ \text{kJ}\end{aligned}`)}</div>
      <p>約有 ${f(-M.BURN_Q, 0)} kJ 的熱釋出。圖中每個事件代表一莫耳反應,每次為放出的熱增加 ${f(-M.DH_H2)} kJ。</p>
    `,
    cam: { target: [ST.rxn - 0.3, 0.2, 0], az: 0, el: 6, dist: 27 }, lit: 'heatbar', look: {}, scene: 'rxn',
    fig: "每莫耳反應,熱量相同",
  },
  {
    kicker: '6.7', title: "鍵焓", sub: "斷鍵吸收能量,成鍵釋出能量",
    body: `
      <p class="lede">反應可以想成兩個階段:先斷開反應物中的所有鍵,再形成產物中的所有鍵。斷鍵需要能量,成鍵則釋放能量。</p>
      <p><b>鍵焓</b>是在氣相中斷開一莫耳某種鍵所需的能量。表中列出的是多種分子的平均值:</p>
      <table class="data">
        <tr><th>鍵</th>${Object.keys(M.BE).map(b => `<td>${b}</td>`).join('')}</tr>
        <tr><th>kJ/mol</th>${Object.values(M.BE).map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H = &\textstyle\sum(\text{bonds broken}) \\ &- \textstyle\sum(\text{bonds formed})\end{aligned}`)}</div>
      <p><b>例題。</b>${CH4}(g) + 2 ${O2}(g) → ${CO2}(g) + 2 ${H2O}(g)。畫出結構並數鍵:斷開 4 個 C–H 與 2 個 O=O;形成 2 個 C=O 與 4 個 O–H。以每莫耳反應的 kJ 計算:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{in} &= 4(${M.BE['C–H']}) + 2(${M.BE['O=O']}) = ${M.BE_IN} \\ \text{out} &= 2(${M.BE['C=O']}) + 4(${M.BE['O–H']}) = ${M.BE_OUT} \\ \Delta H &= ${M.BE_IN} - ${M.BE_OUT} = ${M.DH_BOND}\ \text{kJ}\end{aligned}`)}</div>
      <p>形成的鍵比斷開的鍵更強,所以反應是放熱的。實測值為 ${f(M.DH_COMB_G)} kJ:估計值很接近但不完全相同,因為表中每個數值都是平均值,不是這個分子中的實際鍵。</p>
    `,
    cam: { target: [ST.bond + 1.2, 0.6, 0], az: 0, el: 5, dist: 34 }, lit: 'dHbond', look: {}, scene: 'bond',
    fig: "斷裂的鍵,形成的鍵",
  },
  {
    kicker: '6.8', title: "生成焓", sub: "每種化合物都由其元素量得",
    body: `
      <p class="lede"><b>標準生成焓</b>Δ<i>H</i>°<sub>f</sub>,是一莫耳化合物由其處於標準狀態的元素生成時的焓變(1 atm,通常為 25 °C)。</p>
      <p>處於標準狀態的元素,例如 ${O2}(g)、${H2}(g) 或 C(s, 石墨),其 Δ<i>H</i>°<sub>f</sub> = 0。生成焓是以元素為基準定義的,所以元素就是零點。</p>
      <table class="data">
        <tr><th>物質</th><td>${CH4}(g)</td><td>${CO2}(g)</td><td>${H2O}(l)</td><td>${H2O}(g)</td></tr>
        <tr><th>Δ<i>H</i>°<sub>f</sub> (kJ/mol)</th><td>${f(D.CH4)}</td><td>${f(D.CO2)}</td><td>${f(D.H2Ol)}</td><td>${f(D.H2Og)}</td></tr>
      </table>
      <p>任何反應都可以在紙上這樣進行:先把反應物分解成元素,再生成產物。因此得到</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H^\circ_\text{rxn} = &\textstyle\sum n\,\Delta H^\circ_f(\text{products}) \\ &- \textstyle\sum n\,\Delta H^\circ_f(\text{reactants})\end{aligned}`)}</div>
      <p><b>例題。</b>${CH4}(g) + 2 ${O2}(g) → ${CO2}(g) + 2 ${H2O}(l):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H^\circ &= [${t(D.CO2)} + 2(${t(D.H2Ol)})] \\ &\quad - [${t(D.CH4)} + 2(0)] \\ &= ${t(M.DH_COMB)}\ \text{kJ/mol}_\text{rxn}\end{aligned}`)}</div>
      <p>把每個 Δ<i>H</i>°<sub>f</sub> 乘上其係數,並注意物質的狀態:若生成的是氣態水,結果則為 ${f(M.DH_COMB_G)} kJ。</p>
    `,
    cam: { target: [ST.form + 1.2, 0.2, 0], az: 0, el: 5, dist: 36 }, lit: 'dHform', look: {}, scene: 'form',
    fig: "經由元素",
  },
  {
    kicker: '6.9', title: "赫斯定律", sub: "各步驟相加,ΔH 也相加",
    body: `
      <p class="lede">焓是<b>狀態函數</b>:Δ<i>H</i> 只取決於過程的起點與終點,與路徑無關。所以如果一個反應是幾個步驟的總和,它的 Δ<i>H</i> 就是各步驟的總和。這就是<b>赫斯定律</b>。</p>
      <p>碳可以直接燃燒成 ${CO2},也可以先變成 CO,再變成 ${CO2}:</p>
      <table class="data">
        <tr><td>C(s) + ½ ${O2}(g) → CO(g)</td><td>${f(M.HESS.co)} kJ</td></tr>
        <tr><td>CO(g) + ½ ${O2}(g) → ${CO2}(g)</td><td>${f(M.HESS_2)} kJ</td></tr>
        <tr><th>C(s) + ${O2}(g) → ${CO2}(g)</th><th>${f(M.HESS.co2)} kJ</th></tr>
      </table>
      <p>要讓已知的方程式加總成目標方程式:把其中一個<b>反向</b>,並改變它的 Δ<i>H</i> 的正負號;把其中一個<b>乘以</b>某個係數,並把它的 Δ<i>H</i> 也乘以同樣的係數;然後相加,消去兩側都出現的物質。</p>
      <p><b>例題。</b>由三個燃燒反應求 2 C(s) + ${H2}(g) → C<sub>2</sub>H<sub>2</sub>(g) 的 Δ<i>H</i>:</p>
      <table class="data">
        <tr><td>(1) C(s) + ${O2} → ${CO2}</td><td>${f(M.ACET.c)}</td><td>× 2</td></tr>
        <tr><td>(2) ${H2} + ½ ${O2} → ${H2O}(l)</td><td>${f(M.ACET.h2)}</td><td>不變</td></tr>
        <tr><td>(3) C<sub>2</sub>H<sub>2</sub> + ⁵⁄₂ ${O2} → 2 ${CO2} + ${H2O}(l)</td><td>${f(M.ACET.c2h2)}</td><td>反向</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H &= 2(${t(M.ACET.c)}) + (${t(M.ACET.h2)}) \\ &\quad + ${t(-M.ACET.c2h2)} \\ &= ${sg(M.ACET_DH).replace('−', '-')}\ \text{kJ}\end{aligned}`)}</div>
      <p>${CO2}、水與 ⁵⁄₂ ${O2} 都消去了,只剩目標方程式。答案為正:乙炔的能量比它的組成元素高出 ${f(M.ACET_DH)} kJ。</p>`,
    cam: { target: [ST.hess + 0.4, 0.2, 0], az: 0, el: 5, dist: 32 }, lit: 'direct', look: {}, scene: 'hess',
    fig: "兩條路徑,同一個 ΔH",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const T1 = x => `${x.toFixed(1)} °C`;
export const PLATES = {
  coldpack: { text: `${M.PACK.salt.toFixed(1)} g 的 NH₄NO₃ 溶於 ${M.PACK.water.toFixed(1)} g 的水。溶解時吸收熱,所以周圍的水變冷:這是吸熱過程。`, facts: s => [['dissolved', `${(100 * M.packU(s.c)).toFixed(0)}%`], ["溶解的 ΔH", `+${S.cold.dH} kJ/mol`], ['temperature', T1(M.packT('cold', s.c))]] },
  hotpack: { text: `${M.PACK.salt.toFixed(1)} g 的 CaCl₂ 溶於 ${M.PACK.water.toFixed(1)} g 的水。它的離子與水有很強的吸引力;形成這些吸引力所釋放的能量,多於破壞晶體所需,所以水變熱:這是放熱過程。`, facts: s => [['dissolved', `${(100 * M.packU(s.c)).toFixed(0)}%`], ["溶解的 ΔH", `${f(S.hot.dH)} kJ/mol`], ['temperature', T1(M.packT('hot', s.c))]] },
  heatIn: { text: "熱從環境流入系統。只有在鹽溶解時才會流動。", facts: s => [["目前已吸收的熱量", `${(M.packQ('cold') * M.packU(s.c)).toFixed(2)} kJ`]] },
  heatOut: { text: "熱從系統流出到環境。溫度計測的是環境,所以讀數上升。", facts: s => [["目前已釋出的熱量", `${(-M.packQ('hot') * M.packU(s.c)).toFixed(2)} kJ`]] },
  exoDiag: { text: "甲烷燃燒。產物位在反應物之下;差值以熱的形式釋出。", facts: () => [['ΔH', `${f(M.DH_COMB)} kJ/mol 反應`]] },
  endoDiag: { text: "氮與氧生成 NO,如同在高溫引擎中。產物位在反應物之上;差值是以熱的形式被吸收。", facts: () => [['ΔH', `${sg(M.DH_NO)} kJ/mol 反應`]] },
  dHexo: { text: "ΔH = H(產物) − H(反應物)。向下:為負,放熱。", facts: () => [['ΔH', `${f(M.DH_COMB)} kJ/mol 反應`]] },
  dHendo: { text: "ΔH = H(產物) − H(反應物)。向上:為正,吸熱。", facts: () => [['ΔH', `${sg(M.DH_NO)} kJ/mol 反應`]] },
  eaExo: { text: "活化能:能障高出反應物多少。它決定反應速率,不決定 ΔH。", facts: () => [] },
  eaEndo: { text: "吸熱反應的活化能至少與其 ΔH 一樣大,因為能障位在產物之上。", facts: () => [] },
  tgraph: { text: "兩個溫度對時間的變化。它們趨近相同的最終溫度,之後保持不變:熱平衡。", facts: s => [['copper', T1(M.tCu(s.c))], ['water', T1(M.tW(s.c))], ['final', T1(M.T_FINAL)]] },
  copper: { text: `${EQ.mCu.toFixed(1)} g 的銅,c = ${M.C_CU} J/g °C。它的熱容量只有 ${M.CCU.toFixed(1)} J/°C,所以溫度很容易改變。`, facts: s => [['temperature', T1(M.tCu(s.c))], ["熱容量 mc", `${M.CCU.toFixed(1)} J/°C`]] },
  water: { text: `${EQ.mW.toFixed(1)} g 的水,c = ${M.C_WATER} J/g °C:熱容量為 ${M.CW.toFixed(0)} J/°C,是銅的二十多倍。`, facts: s => [['temperature', T1(M.tW(s.c))], ["熱容量 mc", `${M.CW.toFixed(0)} J/°C`]] },
  flow: { text: "熱:在交界處經由碰撞,能量從較熱物體運動較快的粒子傳給較冷物體運動較慢的粒子。兩者溫度越接近,傳遞越慢,溫度相等時就停止。", facts: s => [["目前已傳遞的熱量", `${M.eqQ(s.c).toFixed(0)} J`], ["總共", `${M.Q_EQ.toFixed(0)} J`]] },
  cup: { text: "兩個套疊的保麗龍杯和一個杯蓋。泡棉的導熱性差,所以反應的熱幾乎全部留在溶液中。杯子本身的熱容量視為可忽略。", facts: () => [] },
  soln: { text: `${M.CAL_MASS.toFixed(1)} g 的溶液,視為具有水的比熱。H₃O⁺(紅)與 OH⁻(藍)相遇並形成水,同時把熱釋放到溶液中。`, facts: s => [['temperature', T1(M.calT(s.c))], ["目前已獲得的熱量", `${(M.CAL_MASS * M.C_WATER * (M.calT(s.c) - CAL.Ti)).toFixed(0)} J`]] },
  thermo: { text: "溫度計測的是溶液,也就是反應的環境。溫度上升表示反應是放熱的。", facts: s => [['reading', T1(M.calT(s.c))]] },
  tcurve: { text: `溫度:在溶液混合之前一直平穩維持在 ${CAL.Ti.toFixed(1)} °C,混合後迅速升到 ${CAL.Tf.toFixed(1)} °C。`, facts: s => [["目前的 T", T1(M.calT(s.c))], ['ΔT', `${M.CAL_DT.toFixed(1)} °C`], ["q = mcΔT", `${M.CAL_Q.toFixed(0)} J`]] },
  hcurve: { text: "溫度對加入熱量的關係。某一相升溫時為斜坡;相變時在 0 °C 與 100 °C 呈平坦。", facts: s => { const q = M.heatQ(s.c); return [["加入的熱量", `${q.toFixed(1)} kJ`], ['temperature', T1(M.heatT(q))], ['now', M.heatStage(q)]]; } },
  sample: { text: "水分子:先是固定在振動的晶格中,接著互相滑動,最後自由飛行。平坦段所加的熱用來把它們分開。", facts: s => { const q = M.heatQ(s.c); return [["液態或氣態", `${(100 * M.melted(q)).toFixed(0)}%`], ['gas', `${(100 * M.boiled(q)).toFixed(0)}%`]]; } },
  mix: { text: "兩個 H₂ 與一個 O₂ 變成兩個 H₂O:依照所寫的方程式進行一次。每次爆發代表釋放的熱。", facts: s => [["反應莫耳數", M.rxnDone(s.c).toFixed(2)]] },
  heatbar: { text: `釋放的熱:每莫耳反應 ${f(-M.DH_H2)} kJ,所以是等量遞增。`, facts: s => [['released', `${(-M.DH_H2 * M.rxnDone(s.c)).toFixed(1)} kJ`], ['ΔH', `${f(M.DH_H2)} kJ/mol 反應`]] },
  atoms: { text: "甲烷與兩個氧分子分解成原子,這些原子再結合成二氧化碳與兩個水分子。", facts: s => { const b = M.bondStep(s.c); return [["斷裂的鍵", `${Math.min(Math.floor(b), 6)} / 6`], ["形成的鍵", `${Math.max(Math.floor(b) - 6, 0)} / 6`]]; } },
  ladder: { text: "逐步的焓:每斷開一個鍵就上升該鍵的鍵焓,每形成一個鍵就下降該鍵的鍵焓。", facts: s => [["目前的 H", `${f(M.bondH(M.bondStep(s.c)), 0)} kJ`], ["頂端(自由原子)", `+${M.BE_IN} kJ`]] },
  dHbond: { text: "階梯的終點:斷開的鍵減去形成的鍵。", facts: () => [['broken', `${M.BE_IN} kJ`], ['formed', `${M.BE_OUT} kJ`], ['ΔH', `${M.DH_BOND} kJ`]] },
  elements: { text: "碳、氫和氧處於標準狀態。依定義,它們的生成焓為零:這是所有 ΔH°f 的量測基準。", facts: () => [['ΔH°f', '0']] },
  reactants: { text: "1 莫耳 CH₄ 與 2 莫耳 O₂。", facts: () => [["Σ nΔH°f", `${f(D.CH4)} kJ`]] },
  products: { text: "1 莫耳 CO₂ 與 2 莫耳液態 H₂O。", facts: () => [["Σ nΔH°f", `${f(D.CO2 + 2 * D.H2Ol)} kJ`]] },
  formPath: { text: "向上:把 CH₄ 分解成各元素,即其生成的逆過程。向下:由元素生成 CO₂ 和兩個 H₂O。", facts: () => [['up', `+${f(-D.CH4)} kJ`], ['down', `${f(D.CO2 + 2 * D.H2Ol)} kJ`]] },
  dHform: { text: "反應直接由反應物變成生成物;ΔH 與經由元素的路徑相同。", facts: () => [['ΔH°rxn', `${f(M.DH_COMB)} kJ`]] },
  hessTop: { text: "石墨與氧氣:皆為元素,H = 0。", facts: () => [] },
  hessMid: { text: "一氧化碳與尚待反應的氧。並非每條途徑都要經過這裡。", facts: () => [["CO 的 ΔH°f", `${f(D.CO)} kJ/mol`]] },
  hessBot: { text: "二氧化碳。", facts: () => [["CO₂ 的 ΔH°f", `${f(D.CO2)} kJ/mol`]] },
  direct: { text: "碳直接燃燒成 CO₂。", facts: () => [['ΔH', `${f(M.HESS.co2)} kJ`]] },
  twostep: { text: "碳變成 CO,再由 CO 變成 CO₂。兩個步驟相加就等於一步完成:起點相同、終點相同,ΔH 也相同。", facts: () => [["步驟 1", `${f(M.HESS.co)} kJ`], ["步驟 2", `${f(M.HESS_2)} kJ`], ['sum', `${f(M.HESS.co + M.HESS_2)} kJ`]] },
};
