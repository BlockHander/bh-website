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
    kicker: "6단원", title: "열화학", sub: "반응열",
    body: `
      <p class="lede">모든 화학 반응과 상태 변화는 변화하는 물질과 그 주변 사이에서 에너지를 이동시킵니다. 열화학은 그 에너지를 열로 측정합니다.</p>
      <p>컵 속에서 산과 염기가 반응합니다. 반응이 내놓은 에너지는 물로 들어가고, 온도계는 ${f(M.CAL_DT)} °C 올라갑니다. 이 온도 상승, 물의 질량, 물이 1도 올라가는 데 필요한 열로부터 반응열을 구할 수 있습니다.</p>
      <p>이 단원에서는 열로서의 에너지를 따라갑니다. 열이 어느 쪽으로 흐르는지, 어떻게 측정하는지, 녹거나 끓을 때 어떻게 되는지, 그리고 반응열을 결합, 생성 엔탈피 표, 반응식의 합으로 어떻게 구하는지 다룹니다.</p>
    `,
    cam: { target: [ST.cal + 0.9, -0.2, 0], az: 16, el: 10, dist: 31 }, lit: 'thermo', look: {}, scene: 'cal',
    fig: "반응으로 물이 따뜻해진다",
  },
  {
    kicker: '6.1', title: "흡열 과정과 발열 과정", sub: "열이 흐르는 방향",
    body: `
      <p class="lede"><b>계</b>는 연구 대상인 물질입니다. 예를 들어 염과 그것이 녹아 들어가는 물입니다. <b>주위</b>는 그 밖의 모든 것입니다. 계가 얻은 에너지는 주위가 잃고, 그 반대도 마찬가지입니다.</p>
      <p>계가 주위로부터 열을 흡수하면 <b>흡열</b> 과정이고, 주위로 열을 내놓으면 <b>발열</b> 과정입니다. 온도계는 주위의 온도를 읽습니다. 흡열 과정에서는 내려가고 발열 과정에서는 올라갑니다.</p>
      <p>결합을 끊거나 입자를 인력에 맞서 떼어 놓으려면 항상 에너지가 필요합니다. 결합이나 인력이 형성될 때는 항상 에너지가 방출됩니다. 형성되는 것이 방출하는 에너지가 끊는 데 드는 에너지보다 크면 발열 과정입니다.</p>
      <p>이는 반응뿐 아니라 물리적 변화에도 적용됩니다. 녹음과 끓음은 흡열이고, 어는 것과 응축은 발열입니다. 용해는 어느 쪽도 될 수 있습니다. NH<sub>4</sub>NO<sub>3</sub>은 녹일 때 1 mol당 ${f(S.cold.dH)} kJ을 흡수하고, CaCl<sub>2</sub>은 1 mol당 ${f(-S.hot.dH)} kJ을 방출합니다.</p>
      <p><b>예제.</b> ${S.cold.html} ${f(M.PACK.salt)} g(${S.cold.M} g/mol)이 ${f(M.PACK.T0)} °C의 물 ${f(M.PACK.water)} g에 녹습니다. 이때 열을 흡수하며(<i>q</i> > 0), 이 열은 용액 ${f(M.PACK.salt + M.PACK.water)} g에서 나오므로 용액의 ΔT는 음수입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n &= \frac{${f(M.PACK.salt)}}{${S.cold.M}} = ${M.packN('cold').toFixed(3)}\ \text{mol} \\ q &= ${M.packN('cold').toFixed(3)} \times ${f(S.cold.dH)} = ${M.packQ('cold').toFixed(2)}\ \text{kJ} \\ \Delta T &= \frac{-${(M.packQ('cold') * 1000).toFixed(0)}}{(${f(M.PACK.salt + M.PACK.water)})(${M.C_WATER})} = ${t(M.packDT('cold'))}\ {}^\circ\text{C}\end{aligned}`)}</div>
      <p>냉찜질 팩은 ${f(M.PACK.T0 + M.packDT('cold'))} °C까지 내려갑니다. 같은 질량의 ${S.hot.html}은 물을 ${f(M.packDT('hot'))} °C 데워서 ${f(M.PACK.T0 + M.packDT('hot'))} °C가 되게 합니다.</p>
    `,
    cam: { target: [ST.exo, 0.7, 0], az: 0, el: 8, dist: 31 }, lit: 'heatOut', look: {}, scene: 'exo',
    fig: "열이 들어가고 나온다",
  },
  {
    kicker: '6.2', title: "에너지 도표", sub: "반응물, 생성물, 그리고 그 사이의 오르막",
    body: `
      <p class="lede">에너지 도표는 반응하는 계의 엔탈피 <i>H</i>를 반응 진행도에 따라 그린 것입니다. 반응물은 왼쪽, 생성물은 오른쪽에 있습니다.</p>
      <p>두 준위의 높이 차이가 <b>반응 엔탈피</b>입니다.</p>
      <div class="eq">${tex(String.raw`\Delta H = H_\text{products} - H_\text{reactants}`)}</div>
      <p>발열 반응에서는 생성물이 더 낮아 Δ<i>H</i> < 0입니다. 사라진 에너지는 열로 빠져나간 것입니다. 메테인의 연소 ${CH4} + 2 ${O2} → ${CO2} + 2 ${H2O}(l)는 Δ<i>H</i> = ${f(M.DH_COMB)} ${kJr}입니다.</p>
      <p>흡열 반응에서는 생성물이 더 높아 Δ<i>H</i> > 0입니다. N<sub>2</sub> + ${O2} → 2 NO는 Δ<i>H</i> = ${sg(M.DH_NO)} ${kJr}입니다.</p>
      <p>두 준위 사이에는 언덕이 있습니다. 반응물 위로 솟은 이 언덕의 높이가 <b>활성화 에너지</b> <i>E</i><sub>a</sub>이며, 충돌하는 입자가 재배열되는 데 필요한 에너지입니다. 이것은 반응이 얼마나 빠른지를 정할 뿐, 얼마나 많은 열을 내놓는지와는 관계없습니다. Δ<i>H</i>는 계의 처음과 나중 상태에만 달려 있습니다.</p>
    `,
    cam: { target: [ST.diag, 0.4, 0], az: 0, el: 4, dist: 43 }, lit: 'dHexo', look: {}, scene: 'diag',
    fig: "발열과 흡열",
  },
  {
    kicker: '6.3', title: "열전달과 열평형", sub: "뜨거운 쪽에서 차가운 쪽으로, 온도가 같아질 때까지",
    body: `
      <p class="lede">온도는 물질을 이루는 입자의 평균 운동 에너지를 나타냅니다. 뜨거운 물체가 차가운 물체에 닿으면 경계에서 입자들이 충돌하고, 평균적으로 빠른 입자는 느린 입자에게 에너지를 잃습니다.</p>
      <p>온도 차이 때문에 일어나는 이런 에너지 이동이 <b>열</b>입니다. 열은 항상 높은 온도에서 낮은 온도로 흐르며, 두 온도가 같아지면 멈춥니다. 이것이 <b>열평형</b>입니다.</p>
      <p>열이 밖으로 빠져나가지 않으면, 뜨거운 물체가 잃은 열은 모두 차가운 물체가 얻습니다.</p>
      <div class="eq">${tex(String.raw`q_\text{hot} = -q_\text{cold}`)}</div>
      <p><b>예제.</b> ${f(EQ.TCu)} °C의 구리 ${f(EQ.mCu)} g(<i>c</i> = ${M.C_CU} J/g °C)을 ${f(EQ.TW)} °C의 물 ${f(EQ.mW)} g에 넣습니다. 잃은 열과 얻은 열을 같다고 놓고 최종 온도를 구하세요.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&(${f(EQ.mCu)})(${M.C_CU})(${f(EQ.TCu)} - T_f) \\ &\quad = (${f(EQ.mW)})(${M.C_WATER})(T_f - ${f(EQ.TW)}) \\ &T_f = ${M.T_FINAL.toFixed(1)}\ {}^\circ\text{C}\end{aligned}`)}</div>
      <p>구리는 ${f(EQ.TCu - M.T_FINAL)} °C 내려가고, 물은 ${f(M.T_FINAL - EQ.TW)} °C만 올라갑니다. 둘 다 같은 ${(M.Q_EQ / 1000).toFixed(2)} kJ의 열을 주고받았지만, 물은 1도당 훨씬 많은 에너지가 필요합니다.</p>
    `,
    cam: { target: [ST.equil, 0.2, 0], az: 8, el: 6, dist: 30 }, lit: 'flow', look: {}, scene: 'equil',
    fig: "구리와 물이 같은 온도에 이른다",
  },
  {
    kicker: '6.4', title: "열용량과 열량 측정", sub: "q = mcΔT",
    body: `
      <p class="lede">시료를 데우는 데 필요한 열은 질량과 온도 상승에 비례합니다.</p>
      <div class="eq">${tex(String.raw`q = mc\,\Delta T`)}</div>
      <p><i>c</i>는 <b>비열</b>로, 1 g을 1 °C 올리는 데 필요한 열입니다. <b>열용량</b> <i>C</i> = <i>mc</i>는 물체 전체를 1 °C 올리는 데 필요한 열입니다. <i>q</i>가 양수이면 시료가 열을 얻었다는 뜻입니다.</p>
      <table class="data">
        <tr><th>물질</th><td>물</td><td>알루미늄</td><td>철</td><td>구리</td></tr>
        <tr><th><i>c</i> (J/g °C)</th><td>${M.C_WATER}</td><td>${M.C_AL}</td><td>${M.C_FE}</td><td>${M.C_CU}</td></tr>
      </table>
      <p><b>열량계</b>는 질량을 아는 물 안에서 어떤 과정을 일으키고, 물의 온도가 얼마나 변하는지 측정합니다. 커피컵 열량계에서는 컵이 열을 가두므로, 반응이 방출한 열은 용액이 얻은 열과 같습니다. <i>q</i><sub>rxn</sub> = −<i>q</i><sub>soln</sub>.</p>
      <p><b>예제.</b> 모두 ${f(CAL.Ti)} °C인 ${CAL.M.toFixed(2)} M HCl ${f(CAL.V)} mL와 ${CAL.M.toFixed(2)} M NaOH ${f(CAL.V)} mL를 섞습니다. 온도가 ${f(CAL.Tf)} °C로 올라갑니다. 용액을 물 ${f(M.CAL_MASS)} g으로 보세요.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q_\text{soln} &= (${f(M.CAL_MASS)})(${M.C_WATER})(${f(M.CAL_DT)}) \\ &= ${M.CAL_Q.toFixed(0)}\ \text{J} \\ n_{\text{H}_2\text{O}} &= (${(CAL.V / 1000).toFixed(3)})(${CAL.M.toFixed(2)}) = ${M.CAL_N.toFixed(4)}\ \text{mol} \\ \Delta H &= \frac{-${(M.CAL_Q / 1000).toFixed(2)}\ \text{kJ}}{${M.CAL_N.toFixed(4)}\ \text{mol}} \\ &= ${t(M.CAL_DH)}\ \text{kJ/mol}\end{aligned}`)}</div>
      <p>반응이 방출한 열을 물이 얻었으므로 부호는 음수입니다. 컵이나 공기로 열이 새면 측정된 Δ<i>T</i>가 너무 작아지고, 따라서 Δ<i>H</i>의 크기도 너무 작아집니다.</p>
    `,
    cam: { target: [ST.cal + 0.9, -0.2, 0], az: 6, el: 6, dist: 29 }, lit: 'tcurve', look: {}, scene: 'cal',
    fig: "커피컵 열량계",
  },
  {
    kicker: '6.5', title: "상변화의 에너지", sub: "가열 곡선의 평평한 구간",
    body: `
      <p class="lede">${f(M.HEAT.m)} g의 얼음을 ${f(M.HEAT.T0)} °C에서 ${f(M.HEAT.T1)} °C의 수증기가 될 때까지 일정한 속도로 가열합니다. 온도는 오르다가 얼음이 녹는 동안 멈추고, 다시 오르다가 물이 끓는 동안 다시 멈춥니다.</p>
      <p>기울어진 구간에서는 열이 입자를 더 빠르게 만듭니다. <i>q</i> = <i>mc</i>Δ<i>T</i>이며, 상마다 <i>c</i>가 다릅니다. 평평한 구간에서는 열이 운동 에너지가 아니라 입자 사이의 인력을 이겨 입자를 떼어 놓는 데 쓰이므로 온도가 일정합니다. 이때 <i>q</i> = <i>n</i>Δ<i>H</i>이고, <b>융해 엔탈피</b> Δ<i>H</i><sub>fus</sub> = ${M.DH_FUS} kJ/mol, <b>기화 엔탈피</b> Δ<i>H</i><sub>vap</sub> = ${M.DH_VAP} kJ/mol입니다.</p>
      <table class="data">
        <tr><th>단계</th><th>방법</th><th><i>q</i> (kJ)</th></tr>
        ${M.HEAT_STEPS.map(([name, q], i) => `<tr><td>${name}</td><td>${[`<i>mc</i><sub>얼음</sub>Δ<i>T</i>`, `<i>n</i>Δ<i>H</i><sub>fus</sub>`, `<i>mc</i><sub>물</sub>Δ<i>T</i>`, `<i>n</i>Δ<i>H</i><sub>vap</sub>`, `<i>mc</i><sub>수증기</sub>Δ<i>T</i>`][i]}</td><td>${q.toFixed(2)}</td></tr>`).join('')}
        <tr><th>합계</th><td></td><td>${M.HEAT_TOTAL.toFixed(1)}</td></tr>
      </table>
      <p>여기서 <i>n</i> = ${f(M.HEAT.m)}/${M.M_H2O} = ${M.HEAT_N.toFixed(3)} mol입니다. 끓는 데 압도적으로 많은 열이 필요합니다. 녹을 때는 인력이 느슨해질 뿐이지만, 끓을 때는 분자가 완전히 떨어지기 때문입니다.</p>
      <p>거꾸로 진행하면 각 단계는 같은 열을 방출합니다. 응축과 응고는 발열 반응이며, Δ<i>H</i> = −Δ<i>H</i><sub>vap</sub>, −Δ<i>H</i><sub>fus</sub>입니다.</p>`,
    cam: { target: [ST.phase - 0.3, 0.5, 0], az: 4, el: 5, dist: 35 }, lit: 'hcurve', look: {}, scene: 'phase',
    fig: "물의 가열 곡선",
  },
  {
    kicker: '6.6', title: "반응 엔탈피", sub: "ΔH는 쓰인 반응식에 따라 정해진다",
    body: `
      <p class="lede">압력이 일정할 때 반응이 흡수하거나 방출하는 열이 반응의 <b>엔탈피 변화</b> Δ<i>H</i>입니다. 이는 반응 1몰당으로 나타냅니다. 즉 계수를 몰 수로 보고, 균형 맞춘 반응식대로 한 번 반응하는 경우입니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered}2\,\text{H}_2(g) + \text{O}_2(g) \rightarrow 2\,\text{H}_2\text{O}(l) \\ \Delta H = ${t(M.DH_H2)}\ \text{kJ/mol}_\text{rxn}\end{gathered}`)}</div>
      <p>${H2} 2 mol과 ${O2} 1 mol이 반응해 물 2 mol이 생길 때마다 ${f(-M.DH_H2)} kJ이 방출된다는 뜻입니다. 반응식이 바뀌면 Δ<i>H</i>도 바뀝니다.</p>
      <table class="data">
        <tr><th>반응식</th><th>Δ<i>H</i> (kJ)</th></tr>
        <tr><td>2 ${H2} + ${O2} → 2 ${H2O}</td><td>${f(M.DH_H2)}</td></tr>
        <tr><td>${H2} + ½ ${O2} → ${H2O}</td><td>${f(M.DH_H2 / 2)}</td></tr>
        <tr><td>2 ${H2O} → 2 ${H2} + ${O2}</td><td>${sg(-M.DH_H2)}</td></tr>
      </table>
      <p>계수를 절반으로 하면 Δ<i>H</i>도 절반이 되고, 반응을 거꾸로 하면 Δ<i>H</i>의 부호가 바뀝니다.</p>
      <p><b>예제.</b> ${f(M.BURN.g)} g의 ${H2}이(가) 연소할 때 방출되는 열은 얼마일까요?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{H}_2} &= \frac{${f(M.BURN.g)}}{${M.M_H2}} = ${(M.BURN.g / M.M_H2).toFixed(3)}\ \text{mol} \\ n_\text{rxn} &= \frac{${(M.BURN.g / M.M_H2).toFixed(3)}}{2} = ${M.BURN_NRXN.toFixed(3)}\ \text{mol} \\ q &= ${M.BURN_NRXN.toFixed(3)} \times (${t(M.DH_H2)}) \\ &= ${t(M.BURN_Q, 0)}\ \text{kJ}\end{aligned}`)}</div>
      <p>약 ${f(-M.BURN_Q, 0)} kJ이 열로 방출됩니다. 그림에서 각 사건은 반응 1몰이며, 사건마다 방출된 열이 ${f(-M.DH_H2)} kJ씩 늘어납니다.</p>`,
    cam: { target: [ST.rxn - 0.3, 0.2, 0], az: 0, el: 6, dist: 27 }, lit: 'heatbar', look: {}, scene: 'rxn',
    fig: "반응 1몰당 같은 열",
  },
  {
    kicker: '6.7', title: "결합 엔탈피", sub: "끊을 때 에너지 흡수, 만들 때 에너지 방출",
    body: `
      <p class="lede">반응은 두 단계로 생각할 수 있습니다. 먼저 반응물의 모든 결합을 끊고, 다음에 생성물의 모든 결합을 만듭니다. 결합을 끊으려면 에너지가 들고, 결합을 만들면 에너지가 방출됩니다.</p>
      <p><b>결합 엔탈피</b>는 기체 상태에서 결합 1몰을 끊는 데 필요한 에너지입니다. 표에는 여러 분자에 대한 평균값이 실려 있습니다.</p>
      <table class="data">
        <tr><th>결합</th>${Object.keys(M.BE).map(b => `<td>${b}</td>`).join('')}</tr>
        <tr><th>kJ/mol</th>${Object.values(M.BE).map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H = &\textstyle\sum(\text{bonds broken}) \\ &- \textstyle\sum(\text{bonds formed})\end{aligned}`)}</div>
      <p><b>예제.</b> ${CH4}(g) + 2 ${O2}(g) → ${CO2}(g) + 2 ${H2O}(g). 구조를 그려 결합 수를 세어 봅니다. C–H 4개와 O=O 2개가 끊어지고, C=O 2개와 O–H 4개가 만들어집니다. 반응 1몰당 kJ로 계산하면 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{in} &= 4(${M.BE['C–H']}) + 2(${M.BE['O=O']}) = ${M.BE_IN} \\ \text{out} &= 2(${M.BE['C=O']}) + 4(${M.BE['O–H']}) = ${M.BE_OUT} \\ \Delta H &= ${M.BE_IN} - ${M.BE_OUT} = ${M.DH_BOND}\ \text{kJ}\end{aligned}`)}</div>
      <p>만들어지는 결합이 끊어지는 결합보다 강하므로 이 반응은 발열 반응입니다. 실측값은 ${f(M.DH_COMB_G)} kJ입니다. 추정값이 가깝지만 정확하지는 않은데, 표의 값이 이 분자 속 결합이 아니라 평균값이기 때문입니다.</p>`,
    cam: { target: [ST.bond + 1.2, 0.6, 0], az: 0, el: 5, dist: 34 }, lit: 'dHbond', look: {}, scene: 'bond',
    fig: "끊어진 결합, 생성된 결합",
  },
  {
    kicker: '6.8', title: "생성 엔탈피", sub: "원소로부터 측정한 모든 화합물",
    body: `
      <p class="lede"><b>표준 생성 엔탈피</b> Δ<i>H</i>°<sub>f</sub>는 표준 상태(1 atm, 보통 25 °C)의 원소로부터 화합물 1몰이 생성될 때의 엔탈피 변화입니다.</p>
      <p>${O2}(g), ${H2}(g), C(s, 흑연)처럼 표준 상태의 원소는 Δ<i>H</i>°<sub>f</sub> = 0입니다. 생성은 원소로부터 정의되므로 원소가 기준점 0입니다.</p>
      <table class="data">
        <tr><th>물질</th><td>${CH4}(g)</td><td>${CO2}(g)</td><td>${H2O}(l)</td><td>${H2O}(g)</td></tr>
        <tr><th>Δ<i>H</i>°<sub>f</sub> (kJ/mol)</th><td>${f(D.CH4)}</td><td>${f(D.CO2)}</td><td>${f(D.H2Ol)}</td><td>${f(D.H2Og)}</td></tr>
      </table>
      <p>모든 반응은 종이 위에서 반응물을 원소로 분해한 뒤 생성물을 만드는 과정으로 생각할 수 있습니다. 그러면 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H^\circ_\text{rxn} = &\textstyle\sum n\,\Delta H^\circ_f(\text{products}) \\ &- \textstyle\sum n\,\Delta H^\circ_f(\text{reactants})\end{aligned}`)}</div>
      <p><b>예제.</b> ${CH4}(g) + 2 ${O2}(g) → ${CO2}(g) + 2 ${H2O}(l):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H^\circ &= [${t(D.CO2)} + 2(${t(D.H2Ol)})] \\ &\quad - [${t(D.CH4)} + 2(0)] \\ &= ${t(M.DH_COMB)}\ \text{kJ/mol}_\text{rxn}\end{aligned}`)}</div>
      <p>각 Δ<i>H</i>°<sub>f</sub>에 계수를 곱하고 상태에 주의하세요. 물이 기체이면 대신 ${f(M.DH_COMB_G)} kJ이 됩니다.</p>`,
    cam: { target: [ST.form + 1.2, 0.2, 0], az: 0, el: 5, dist: 36 }, lit: 'dHform', look: {}, scene: 'form',
    fig: "원소를 거쳐서",
  },
  {
    kicker: '6.9', title: "헤스 법칙", sub: "단계를 더하면 ΔH도 더한다",
    body: `
      <p class="lede">엔탈피는 <b>상태 함수</b>입니다. Δ<i>H</i>는 과정의 처음과 끝에만 달려 있고 경로와는 무관합니다. 따라서 반응이 여러 단계의 합이면 Δ<i>H</i>도 각 단계의 합입니다. 이것이 <b>헤스 법칙</b>입니다.</p>
      <p>탄소는 곧바로 ${CO2}로 연소할 수도 있고, 먼저 CO가 된 뒤 ${CO2}로 연소할 수도 있습니다.</p>
      <table class="data">
        <tr><td>C(s) + ½ ${O2}(g) → CO(g)</td><td>${f(M.HESS.co)} kJ</td></tr>
        <tr><td>CO(g) + ½ ${O2}(g) → ${CO2}(g)</td><td>${f(M.HESS_2)} kJ</td></tr>
        <tr><th>C(s) + ${O2}(g) → ${CO2}(g)</th><th>${f(M.HESS.co2)} kJ</th></tr>
      </table>
      <p>주어진 반응식들을 더해 목표 반응식을 만들려면, 식을 <b>뒤집고</b> Δ<i>H</i>의 부호를 바꾸거나, 식에 어떤 수를 <b>곱하고</b> Δ<i>H</i>에도 같은 수를 곱한 다음, 양쪽에 나타나는 것을 소거하며 더하세요.</p>
      <p><b>예제.</b> 세 연소 반응으로부터 2 C(s) + ${H2}(g) → C<sub>2</sub>H<sub>2</sub>(g)의 Δ<i>H</i>를 구하세요.</p>
      <table class="data">
        <tr><td>(1) C(s) + ${O2} → ${CO2}</td><td>${f(M.ACET.c)}</td><td>× 2</td></tr>
        <tr><td>(2) ${H2} + ½ ${O2} → ${H2O}(l)</td><td>${f(M.ACET.h2)}</td><td>그대로</td></tr>
        <tr><td>(3) C<sub>2</sub>H<sub>2</sub> + ⁵⁄₂ ${O2} → 2 ${CO2} + ${H2O}(l)</td><td>${f(M.ACET.c2h2)}</td><td>뒤집기</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta H &= 2(${t(M.ACET.c)}) + (${t(M.ACET.h2)}) \\ &\quad + ${t(-M.ACET.c2h2)} \\ &= ${sg(M.ACET_DH).replace('−', '-')}\ \text{kJ}\end{aligned}`)}</div>
      <p>${CO2}, 물, ⁵⁄₂ ${O2}이(가) 소거되어 목표 반응식이 남습니다. 답은 양수입니다. 아세틸렌은 그 구성 원소보다 ${f(M.ACET_DH)} kJ 높은 곳에 있습니다.</p>`,
    cam: { target: [ST.hess + 0.4, 0.2, 0], az: 0, el: 5, dist: 32 }, lit: 'direct', look: {}, scene: 'hess',
    fig: "두 경로, 하나의 ΔH",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const T1 = x => `${x.toFixed(1)} °C`;
export const PLATES = {
  coldpack: { text: `${M.PACK.salt.toFixed(1)} g의 NH₄NO₃이(가) ${M.PACK.water.toFixed(1)} g의 물에 녹는 모습. 녹을 때 열을 흡수하므로 주변의 물이 차가워집니다. 흡열 반응입니다.`, facts: s => [['dissolved', `${(100 * M.packU(s.c)).toFixed(0)}%`], ["용해 엔탈피", `+${S.cold.dH} kJ/mol`], ['temperature', T1(M.packT('cold', s.c))]] },
  hotpack: { text: `${M.PACK.salt.toFixed(1)} g의 CaCl₂이(가) ${M.PACK.water.toFixed(1)} g의 물에 녹는 모습. 이온이 물을 강하게 끌어당기며, 이 인력이 만들어질 때 방출되는 열이 결정을 깨는 데 드는 열보다 커서 물이 따뜻해집니다. 발열 반응입니다.`, facts: s => [['dissolved', `${(100 * M.packU(s.c)).toFixed(0)}%`], ["용해 엔탈피", `${f(S.hot.dH)} kJ/mol`], ['temperature', T1(M.packT('hot', s.c))]] },
  heatIn: { text: "주변에서 계로 흐르는 열. 염이 녹는 동안에만 흐릅니다.", facts: s => [["지금까지 흡수한 열", `${(M.packQ('cold') * M.packU(s.c)).toFixed(2)} kJ`]] },
  heatOut: { text: "계에서 주변으로 흐르는 열. 온도계는 주변의 온도를 재므로 값이 오릅니다.", facts: s => [["지금까지 방출한 열", `${(-M.packQ('hot') * M.packU(s.c)).toFixed(2)} kJ`]] },
  exoDiag: { text: "메테인의 연소. 생성물이 반응물보다 아래에 있으며, 그 차이만큼이 열로 방출됩니다.", facts: () => [['ΔH', `${f(M.DH_COMB)} kJ/mol 반응`]] },
  endoDiag: { text: "뜨거운 엔진에서처럼 질소와 산소가 NO를 만드는 반응. 생성물이 반응물보다 위에 있으며, 그 차이만큼 열을 흡수했습니다.", facts: () => [['ΔH', `${sg(M.DH_NO)} kJ/mol 반응`]] },
  dHexo: { text: "ΔH = H(생성물) − H(반응물). 아래를 향하면 음수이며 발열 반응입니다.", facts: () => [['ΔH', `${f(M.DH_COMB)} kJ/mol 반응`]] },
  dHendo: { text: "ΔH = H(생성물) − H(반응물). 위를 향하면 양수이며 흡열 반응입니다.", facts: () => [['ΔH', `${sg(M.DH_NO)} kJ/mol 반응`]] },
  eaExo: { text: "활성화 에너지: 장벽이 반응물보다 얼마나 높은 곳에 있는가를 나타냅니다. ΔH가 아니라 반응 속도를 결정합니다.", facts: () => [] },
  eaEndo: { text: "흡열 반응의 활성화 에너지는 ΔH 이상입니다. 장벽이 생성물보다 위에 있기 때문입니다.", facts: () => [] },
  tgraph: { text: "시간에 따른 두 온도. 두 온도는 같은 최종 온도에 이르고 그 뒤로 유지됩니다. 열평형입니다.", facts: s => [['copper', T1(M.tCu(s.c))], ['water', T1(M.tW(s.c))], ['final', T1(M.T_FINAL)]] },
  copper: { text: `${EQ.mCu.toFixed(1)} g의 구리, c = ${M.C_CU} J/g °C. 열용량이 ${M.CCU.toFixed(1)} J/°C에 불과해 온도가 쉽게 변합니다.`, facts: s => [['temperature', T1(M.tCu(s.c))], ["열용량 mc", `${M.CCU.toFixed(1)} J/°C`]] },
  water: { text: `${EQ.mW.toFixed(1)} g의 물, c = ${M.C_WATER} J/g °C. 열용량은 ${M.CW.toFixed(0)} J/°C로 구리의 20배가 넘습니다.`, facts: s => [['temperature', T1(M.tW(s.c))], ["열용량 mc", `${M.CW.toFixed(0)} J/°C`]] },
  flow: { text: "열: 더 뜨거운 물체의 빠르게 움직이는 입자에서 더 차가운 물체의 느린 입자로, 경계에서의 충돌을 통해 전달되는 에너지. 두 온도가 가까워질수록 느려지고, 같아지면 멈춥니다.", facts: s => [["지금까지 전달된 열", `${M.eqQ(s.c).toFixed(0)} J`], ["전체", `${M.Q_EQ.toFixed(0)} J`]] },
  cup: { text: "겹쳐 놓은 두 개의 폼 컵과 뚜껑. 폼은 열을 잘 전하지 않으므로 반응열이 거의 모두 용액에 남습니다. 컵 자체의 열용량은 무시할 수 있다고 봅니다.", facts: () => [] },
  soln: { text: `${M.CAL_MASS.toFixed(1)} g의 용액으로, 비열은 물과 같다고 봅니다. H₃O⁺(빨강)와 OH⁻(파랑)가 만나 물이 되면서 열을 방출합니다.`, facts: s => [['temperature', T1(M.calT(s.c))], ["지금까지 얻은 열", `${(M.CAL_MASS * M.C_WATER * (M.calT(s.c) - CAL.Ti)).toFixed(0)} J`]] },
  thermo: { text: "온도계는 반응의 주변인 용액의 온도를 잽니다. 온도가 오르면 발열 반응입니다.", facts: s => [['reading', T1(M.calT(s.c))]] },
  tcurve: { text: `온도는 용액을 섞기 전까지 ${CAL.Ti.toFixed(1)} °C로 일정하다가, 섞은 뒤 ${CAL.Tf.toFixed(1)} °C까지 빠르게 오릅니다.`, facts: s => [["현재 T", T1(M.calT(s.c))], ['ΔT', `${M.CAL_DT.toFixed(1)} °C`], ["q = mcΔT", `${M.CAL_Q.toFixed(0)} J`]] },
  hcurve: { text: "가해진 열에 따른 온도. 한 상이 따뜻해지는 동안은 기울어지고, 상변화가 일어나는 동안은 0 °C와 100 °C에서 평평합니다.", facts: s => { const q = M.heatQ(s.c); return [["가해진 열", `${q.toFixed(1)} kJ`], ['temperature', T1(M.heatT(q))], ['now', M.heatStage(q)]]; } },
  sample: { text: "물 분자의 모습: 진동하는 격자에 고정되어 있다가, 서로 미끄러져 지나가다가, 자유롭게 날아다닙니다. 평평한 구간의 열은 분자를 떼어 놓는 데 쓰입니다.", facts: s => { const q = M.heatQ(s.c); return [["액체 또는 기체", `${(100 * M.melted(q)).toFixed(0)}%`], ['gas', `${(100 * M.boiled(q)).toFixed(0)}%`]]; } },
  mix: { text: "H₂ 두 개와 O₂ 한 개가 H₂O 두 개가 됩니다. 반응식대로 한 번 진행한 것입니다. 각 폭발은 방출된 열입니다.", facts: s => [["반응 몰수", M.rxnDone(s.c).toFixed(2)]] },
  heatbar: { text: `방출된 열: 반응 1몰당 ${f(-M.DH_H2)} kJ이므로 일정한 간격으로 늘어납니다.`, facts: s => [['released', `${(-M.DH_H2 * M.rxnDone(s.c)).toFixed(1)} kJ`], ['ΔH', `${f(M.DH_H2)} kJ/mol 반응`]] },
  atoms: { text: "메테인과 산소 분자 두 개가 원자로 분해된 뒤, 이산화 탄소와 물 분자 두 개로 결합합니다.", facts: s => { const b = M.bondStep(s.c); return [["끊어지는 결합", `6 중 ${Math.min(Math.floor(b), 6)}`], ["형성되는 결합", `6 중 ${Math.max(Math.floor(b) - 6, 0)}`]]; } },
  ladder: { text: "단계별 엔탈피: 결합이 끊어질 때마다 그 결합 엔탈피만큼 올라가고, 결합이 만들어질 때마다 그만큼 내려갑니다.", facts: s => [["현재 H", `${f(M.bondH(M.bondStep(s.c)), 0)} kJ`], ["꼭대기 (자유 원자)", `+${M.BE_IN} kJ`]] },
  dHbond: { text: "사다리가 끝나는 곳: 끊은 결합에서 만든 결합을 뺀 값입니다.", facts: () => [['broken', `${M.BE_IN} kJ`], ['formed', `${M.BE_OUT} kJ`], ['ΔH', `${M.DH_BOND} kJ`]] },
  elements: { text: "표준 상태의 탄소, 수소, 산소입니다. 이들의 생성 엔탈피는 정의상 0이며, 모든 ΔH°f를 측정하는 기준 수준입니다.", facts: () => [['ΔH°f', '0']] },
  reactants: { text: "CH₄ 1 mol과 O₂ 2 mol.", facts: () => [["Σ nΔH°f", `${f(D.CH4)} kJ`]] },
  products: { text: "CO₂ 1 mol과 액체 H₂O 2 mol.", facts: () => [["Σ nΔH°f", `${f(D.CO2 + 2 * D.H2Ol)} kJ`]] },
  formPath: { text: "위: CH₄를 원소로 분해하는 과정으로, 생성의 역반응입니다. 아래: 원소로부터 CO₂와 H₂O 2분자를 생성하는 과정입니다.", facts: () => [['up', `+${f(-D.CH4)} kJ`], ['down', `${f(D.CO2 + 2 * D.H2Ol)} kJ`]] },
  dHform: { text: "반응은 반응물에서 생성물로 바로 진행하며, ΔH는 원소를 거치는 경로와 같습니다.", facts: () => [['ΔH°rxn', `${f(M.DH_COMB)} kJ`]] },
  hessTop: { text: "흑연과 산소: 원소, H = 0.", facts: () => [] },
  hessMid: { text: "일산화 탄소와 아직 반응하지 않은 산소입니다. 모든 경로가 여기를 거쳐야 하는 것은 아닙니다.", facts: () => [["CO의 ΔH°f", `${f(D.CO)} kJ/mol`]] },
  hessBot: { text: "이산화 탄소.", facts: () => [["CO₂의 ΔH°f", `${f(D.CO2)} kJ/mol`]] },
  direct: { text: "탄소가 바로 CO₂로 연소됨.", facts: () => [['ΔH', `${f(M.HESS.co2)} kJ`]] },
  twostep: { text: "탄소에서 CO로, 다시 CO에서 CO₂로 갑니다. 두 단계를 더하면 한 번에 가는 것과 같습니다. 출발점도, 도착점도, ΔH도 같습니다.", facts: () => [["1단계", `${f(M.HESS.co)} kJ`], ["2단계", `${f(M.HESS_2)} kJ`], ['sum', `${f(M.HESS.co + M.HESS_2)} kJ`]] },
};
