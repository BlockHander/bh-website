// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n - 1)}\\times10^{${e}}`; };
const { MASS: A } = M;
const pctH = 100 - M.PCT_C;
const ion = (el, q) => `${el}<sup>${Math.abs(q) > 1 ? Math.abs(q) : ''}${q > 0 ? '+' : '−'}</sup>`;

export const PAGES = [
  {
    kicker: "1장", title: "원자 구조와 성질", sub: "몰, 전자껍질, 스펙트럼",
    body: `
      <p class="lede">원자는 너무 작아서 하나씩 셀 수 없습니다. 화학은 무게를 재어 원자를 세고, 전자가 어디에 있는지로 원자의 행동을 설명합니다.</p>
      <p>이 그림은 원자의 <b>껍질 모형</b>입니다. 원자핵에는 양성자(빨강)와 중성자가 있습니다. 전자는 원자핵에 끌려 그 둘레의 껍질에 놓여 있습니다. 그림은 양성자와 전자를 하나씩 더해 가며 수소 <i>Z</i> = 1에서 칼슘 <i>Z</i> = 20까지 나아갑니다.</p>
      <p>가장 바깥 껍질의 전자가 <b>원자가 전자</b>(빨강)입니다. 원자가 잃거나 얻거나 공유하는 전자이므로, 원소의 행동을 결정합니다.</p>
      <p>이 단원에서는 몰로 원자를 세고, 질량 스펙트럼에서 동위 원소를 읽고, 화합물과 혼합물의 조성을 구합니다. 이어서 쿨롱 법칙으로 원자를 껍질별로 쌓고, 광전자 스펙트럼으로 껍질을 확인하며, 주기성과 이온의 전하를 설명합니다.</p>`,
    cam: { target: [ST.shell + 1.0, 0, 0], az: 16, el: 10, dist: 33 }, lit: 'valence', look: {}, scene: 'shell',
    fig: "전자를 하나씩 더해 만드는 원자",
  },
  {
    kicker: '1.1', title: "무게를 재어 원자 세기", sub: "몰과 몰 질량",
    body: `
      <p class="lede">각 접시에는 같은 수의 원자가 올라갑니다. 왼쪽은 탄소, 오른쪽은 마그네슘입니다. 마그네슘 접시는 언제나 ${f(A.Mg / A.C)}배 무겁습니다.</p>
      <p>원자의 질량은 매우 작아서 <b>원자 질량 단위</b>(amu)로 나타냅니다. 1 amu = ${sci(M.AMU_G, 5)} g입니다. 탄소 원자의 평균 질량은 ${A.C} amu, 마그네슘 원자의 평균 질량은 ${A.Mg} amu입니다.</p>
      <p><b>몰</b>은 입자 ${sci(M.NA, 4)}개이며, 이 수가 <b>아보가드로 수</b> <i>N</i><sub>A</sub>입니다. 원자 1몰의 질량(g)이 원자 하나의 질량(amu)과 같아지도록 정한 수입니다. 이 질량이 <b>몰 질량</b>이며, 탄소는 ${A.C} g/mol, 마그네슘은 ${A.Mg} g/mol입니다.</p>
      <div class="eq">${tex(String.raw`n = \frac{m}{M} \qquad N = n\,N_\text{A}`)}</div>
      <p>여기서 <i>n</i>은 물질량(mol), <i>m</i>은 질량, <i>M</i>은 몰 질량, <i>N</i>은 입자 수입니다. 마그네슘 ${f(M.EX1.g)} g에는 원자가 몇 개 있을까요?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n &= \frac{${f(M.EX1.g)}\ \text{g}}{${A.Mg}\ \text{g/mol}} = ${M.EX1.mol.toFixed(4)}\ \text{mol} \\ N &= ${M.EX1.mol.toFixed(4)} \times ${sciT(M.NA, 4)} = ${sciT(M.EX1.atoms)}\end{aligned}`)}</div>
      <p>화합물의 몰 질량은 구성 원자의 몰 질량의 합입니다. H<sub>2</sub>O는 2(${A.H}) + ${f(A.O)} = ${f(M.molar({ H: 2, O: 1 }))} g/mol입니다.</p>`,
    cam: { target: [ST.mole, -0.2, 0], az: 10, el: 14, dist: 25 }, lit: 'pileMg', look: {}, scene: 'mole',
    fig: "원자 수는 같고 질량은 다르다",
  },
  {
    kicker: '1.2', title: "동위 원소와 평균 질량", sub: "원소의 질량 스펙트럼",
    body: `
      <p class="lede">한 원소의 원자는 모두 양성자 수가 같지만, 중성자 수는 항상 같지는 않습니다. 이런 것들을 <b>동위 원소</b>라 하며, 질량이 서로 다릅니다.</p>
      <p>원소의 <b>질량 스펙트럼</b>에는 동위 원소마다 봉우리가 하나씩 나타납니다. 봉우리의 위치는 동위 원소의 질량이고, 높이는 <b>상대 존재비</b>, 즉 그 동위 원소가 차지하는 원자의 백분율입니다. 마그네슘에는 세 가지가 있습니다.</p>
      <table class="data">
        <tr><th>동위 원소</th>${M.MG_ISO.map(i => `<td><sup>${i.A}</sup>Mg</td>`).join('')}</tr>
        <tr><th>질량 (amu)</th>${M.MG_ISO.map(i => `<td>${i.m.toFixed(3)}</td>`).join('')}</tr>
        <tr><th>존재비 (%)</th>${M.MG_ISO.map(i => `<td>${i.pct.toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p>주기율표의 <b>평균 원자량</b>은 모든 원자에 대한 평균이므로, 각 동위 원소는 존재비만큼 반영됩니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${M.MG_ISO.map(i => `${i.m.toFixed(3)}(${(i.pct / 100).toFixed(4)})`).join(' \\ &+ ')} \\ &= ${M.MG_AVG.toFixed(2)}\ \text{amu}\end{aligned}`)}</div>
      <p>그림에서는 원자를 한 번에 하나씩 셉니다. 처음에는 봉우리와 빨간 평균값이 들쭉날쭉하지만, 개수가 늘수록 실제 스펙트럼과 ${M.MG_AVG.toFixed(2)} amu에 가까워집니다.</p>
      <p>질량이 ${M.MG_AVG.toFixed(2)} amu인 마그네슘 원자는 하나도 없습니다. 이것은 평균값입니다. 평균은 가장 많은 동위 원소에 가장 가깝습니다. 염소는 <sup>35</sup>Cl이 ${M.CL_ISO[0].pct}%, <sup>37</sup>Cl이 ${M.CL_ISO[1].pct}%이므로, 평균 ${M.CL_AVG.toFixed(2)} amu는 37보다 35에 훨씬 가깝습니다.</p>`,
    cam: { target: [ST.ms, 0.1, 0], az: -6, el: 4, dist: 25 }, lit: 'avg', look: {}, scene: 'ms',
    fig: "마그네슘의 질량 스펙트럼",
  },
  {
    kicker: '1.3', title: "일정 성분비", sub: "질량 백분율과 실험식",
    body: `
      <p class="lede">순수한 화합물은 어떤 시료든 조성이 같습니다. 같은 원소가 질량 기준으로 같은 비율로 들어 있습니다. 이것이 <b>일정 성분비 법칙</b>입니다.</p>
      <p>화합물 속 원소의 <b>질량 백분율</b>은 화합물 1몰 속 그 원소의 질량을 몰 질량으로 나눈 값입니다. 에텐 C<sub>2</sub>H<sub>4</sub>의 경우:</p>
      <div class="eq">${tex(String.raw`\%\,\text{C} = \frac{2(${A.C})}{${f(M.molar(M.ETHENE))}} \times 100 = ${M.PCT_C.toFixed(1)}\%`)}</div>
      <p><b>실험식</b>은 원자 수의 가장 간단한 정수비를 나타냅니다. 에텐과 사이클로프로페인 C<sub>3</sub>H<sub>6</sub>은 둘 다 CH<sub>2</sub> 단위로 나뉘므로 실험식이 CH<sub>2</sub>로 같고 질량 백분율도 C ${M.PCT_C.toFixed(1)}%, H ${pctH.toFixed(1)}%로 같습니다. 질량 자료만으로는 실험식을 알 수 있을 뿐, 분자식은 알 수 없습니다.</p>
      <p>질량 백분율에서 화학식으로 되돌아가려면, 100 g을 잡아 각 백분율을 그대로 그램으로 보고, 몰로 바꾼 다음 가장 작은 값으로 나눕니다. 어떤 화합물이 C ${M.EX3.pct.C}%, H ${M.EX3.pct.H}%, O ${M.EX3.pct.O}%입니다.</p>
      <table class="data">
        <tr><th></th><th>그램</th><th>몰</th><th>÷ 최솟값</th></tr>
        ${Object.entries(M.EX3.pct).map(([el, p]) => `<tr><th>${el}</th><td>${p}</td><td>${p} / ${A[el]} = ${M.EX3.mol[el].toFixed(3)}</td><td>${(M.EX3.mol[el] / M.EX3.min).toFixed(2)}</td></tr>`).join('')}
      </table>
      <p>비는 1 : 2 : 1이므로 실험식은 CH<sub>2</sub>O입니다. 포도당 C<sub>6</sub>H<sub>12</sub>O<sub>6</sub>이 이 조성입니다.</p>`,
    cam: { target: [ST.comp + 0.6, 0.3, 0], az: 8, el: 8, dist: 26 }, lit: 'massbar', look: {}, scene: 'comp',
    fig: "실험식이 같은 두 화합물",
  },
  {
    kicker: '1.4', title: "혼합물은 조성이 다양하다", sub: "혼합물의 조성",
    body: `
      <p class="lede"><b>혼합물</b>은 화학적으로 결합하지 않은 두 가지 이상의 물질입니다. 순수한 화합물과 달리, 혼합물의 조성은 시료마다 달라질 수 있습니다.</p>
      <p>그림의 시료는 염화 나트륨과 염화 칼륨의 혼합물입니다. 순수한 염마다 염소의 질량 백분율이 일정하게 정해져 있습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{NaCl:}\ \frac{${A.Cl}}{${f(M.NACL)}} &= ${M.CL_NACL.toFixed(2)}\%\ \text{Cl} \\ \text{KCl:}\ \frac{${A.Cl}}{${f(M.KCL)}} &= ${M.CL_KCL.toFixed(2)}\%\ \text{Cl}\end{aligned}`)}</div>
      <p>혼합 비율이 바뀌면 염소의 백분율은 이 두 값 사이의 직선을 따라 변합니다. <i>x</i>가 NaCl의 질량 분율이라면 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\%\,\text{Cl} = ${M.CL_NACL.toFixed(2)}\,x + ${M.CL_KCL.toFixed(2)}\,(1 - x)`)}</div>
      <p>원소 분석은 이 과정을 거꾸로 합니다. 어떤 시료의 Cl 질량 백분율이 ${f(M.EX4.pctCl, 1)}%라고 하면 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`x = \frac{${f(M.EX4.pctCl, 1)} - ${M.CL_KCL.toFixed(2)}}{${M.CL_NACL.toFixed(2)} - ${M.CL_KCL.toFixed(2)}} = ${M.EX4.x.toFixed(3)}`)}</div>
      <p>따라서 이 시료는 NaCl이 질량의 ${f(100 * M.EX4.x, 1)}%입니다. 시료의 순도도 같은 방식으로 구합니다. 불순물에 측정하는 원소가 전혀 들어 있지 않으면, 불순물 때문에 질량 백분율이 순수한 화합물의 값보다 낮아집니다.</p>`,
    cam: { target: [ST.mix - 0.3, 0.2, 0], az: 0, el: 4, dist: 37 }, lit: 'clLine', look: {}, scene: 'mix',
    fig: "조성이 변하는 혼합물",
  },
  {
    kicker: '1.5', title: "껍질 속의 전자", sub: "쿨롱 법칙과 전자 배치",
    body: `
      <p class="lede">원자는 작고 밀도가 높은 양전하의 원자핵과 그 둘레의 음전하를 띤 전자로 이루어져 있습니다. 원자 번호 <i>Z</i>는 양성자의 수이며, 중성 원자에서는 전자의 수와도 같습니다.</p>
      <p>전자를 붙잡아 두는 것은 원자핵과의 정전기적 인력입니다. <b>쿨롱 법칙</b>에 따르면 두 전하 사이의 힘은 전하량이 클수록 커지고, 거리의 제곱에 따라 작아집니다.</p>
      <div class="eq">${tex(String.raw`F \propto \frac{q_1 q_2}{r^2}`)}</div>
      <p>따라서 원자핵의 양성자가 많거나 전자가 핵에 가까울수록 전자는 더 단단히 붙잡혀 있고, 떼어 내는 데 더 많은 에너지가 필요합니다.</p>
      <p>전자는 핵에서 점점 멀어지는 <b>전자 껍질</b>(<i>n</i> = 1, 2, 3, …)에 들어가며, 각 껍질에는 <b>부껍질</b>이 있습니다. s에는 전자가 2개, p에는 6개 들어갑니다. 전자는 에너지가 가장 낮은 부껍질부터 채워지며(<b>쌓음 원리</b>), 순서는 1s, 2s, 2p, 3s, 3p, 4s입니다. 오른쪽의 오비탈 도표는 각 오비탈을 상자로 나타내며, 상자 하나에는 스핀이 반대인 전자가 최대 2개 들어갑니다. 그 결과가 <b>전자 배치</b>입니다.</p>
      <table class="data">
        ${[7, 11, 17, 20].map(z => `<tr><th>${M.SYM[z]} (<i>Z</i> = ${z})</th><td>${M.configText(z)}</td></tr>`).join('')}
      </table>
      <p>안쪽의 채워진 껍질에 있는 전자가 <b>내각 전자</b>입니다. 내각 전자는 원자핵과 원자가 전자 사이에 있으면서 원자가 전자를 <b>가립니다</b>. 나트륨의 3s 전자 하나는 양성자 11개의 인력을 느끼지만 내각 전자 10개 때문에 일부가 상쇄되어, 느슨하게 붙잡혀 있습니다.</p>
      <p>이온의 전자 배치는 전자의 수로 정해집니다. Na<sup>+</sup>는 전자가 10개로 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup>이고, Cl<sup>−</sup>는 전자가 18개로 아르곤의 전자 배치와 같습니다.</p>`,
    cam: { target: [ST.shell + 1.1, 0, 0], az: 6, el: 6, dist: 33 }, lit: 'valence', look: {}, scene: 'shell',
    fig: "전자 껍질과 부껍질이 채워지는 순서",
  },
  {
    kicker: '1.6', title: "전자 껍질 측정하기", sub: "광전자 분광법",
    body: `
      <p class="lede">광전자 분광법(PES)은 껍질 모형을 직접 확인해 줍니다. 에너지가 높은 광자가 원자에서 전자를 떼어 내고, 각 전자가 빠져나오는 데 필요했던 에너지를 측정합니다.</p>
      <p>그 에너지가 전자의 <b>결합 에너지</b>입니다. 광자의 에너지는 알고 있으므로, 전자가 떠날 때의 운동 에너지로 구할 수 있습니다. 결합 에너지 = 광자 에너지 − 운동 에너지입니다.</p>
      <p>같은 부껍질의 전자는 결합 에너지가 같으므로, 부껍질마다 봉우리가 하나씩 나타납니다. 봉우리의 <b>위치</b>는 결합 에너지, 즉 그 부껍질이 얼마나 강하게 붙잡혀 있는지를 나타냅니다. 봉우리의 <b>높이</b>는 그 부껍질에 있는 전자의 수에 비례합니다. 규소의 경우는 다음과 같습니다.</p>
      <table class="data">
        <tr><th>부껍질</th>${M.PES.Si.map(([l]) => `<td>${l}</td>`).join('')}</tr>
        <tr><th>결합 에너지 (MJ/mol)</th>${M.PES.Si.map(([, e]) => `<td>${e}</td>`).join('')}</tr>
        <tr><th>상대 높이</th>${M.PES.Si.map(([, , k]) => `<td>${k}</td>`).join('')}</tr>
      </table>
      <p>결합 에너지는 왼쪽으로 갈수록 커지게 그리며, 그림에서는 178과 0.79가 한 축에 들어가도록 로그 눈금을 썼습니다. 봉우리 다섯 개는 부껍질 다섯 개, 즉 1s<sup>2</sup> 2s<sup>2</sup> 2p<sup>6</sup> 3s<sup>2</sup> 3p<sup>2</sup>에 해당하며, 높이를 모두 더하면 규소의 원자 번호인 ${M.SI_ELECTRONS}이 됩니다.</p>
      <p>이 스펙트럼은 쿨롱 법칙을 따릅니다. 1s 전자는 원자핵에 가장 가깝고 가려지지 않으므로 봉우리가 왼쪽 끝에 있습니다. 같은 부껍질이라도 양성자가 더 많은 원소에서는 결합 에너지가 더 높습니다. 1s는 나트륨에서 ${M.PES.Na[0][1]} MJ/mol, 마그네슘에서 ${M.PES.Mg[0][1]} MJ/mol입니다.</p>`,
    cam: { target: [ST.pes - 1.3, 0.1, 0], az: -4, el: 5, dist: 33 }, lit: 'spectrum', look: {}, scene: 'pes',
    fig: "규소의 광전자 스펙트럼",
  },
  {
    kicker: '1.7', title: "주기적 경향성", sub: "크기, 이온화 에너지, 전기음성도",
    body: `
      <p class="lede">같은 주기에서 오른쪽으로 갈수록 원자는 작아지고 전자를 더 단단히 붙잡습니다. 같은 족에서 아래로 갈수록 원자는 커지고 전자를 덜 단단히 붙잡습니다. 쿨롱 법칙과 껍질 모형이 둘 다 설명합니다.</p>
      <p><b>주기를 따라</b> 오른쪽으로 갈수록 원소의 양성자는 하나씩 늘지만 새 전자는 같은 껍질에 들어갑니다. 원자핵과 안쪽 전자(원자 실)는 그대로이므로 가려막기 효과는 거의 변하지 않고, 원자가 전자가 더 세게 끌려옵니다. <b>족을 따라</b> 아래로 가면 원소마다 껍질이 하나씩 늘어, 원자가 전자는 더 멀리 있고 더 많은 안쪽 전자에 가려집니다.</p>
      <table class="data">
        <tr><th>3주기</th>${M.ROWS[1].map(s => `<td>${s}</td>`).join('')}</tr>
        <tr><th>반지름 (pm)</th>${M.ROWS[1].map(s => `<td>${M.RADIUS[s]}</td>`).join('')}</tr>
        <tr><th><i>IE</i><sub>1</sub> (kJ/mol)</th>${M.ROWS[1].map(s => `<td>${M.IE1[M.zOf(s)]}</td>`).join('')}</tr>
      </table>
      <p><b>원자 반지름</b>은 주기를 따라 오른쪽으로 갈수록 줄고 족을 따라 아래로 갈수록 커집니다. 기체 상태 원자에서 전자 하나를 떼어 내는 데 필요한 에너지인 <b>제1 이온화 에너지</b>는 반대로 변합니다. 알칼리 금속에서 가장 낮고 비활성 기체에서 가장 높습니다. 2주기의 붕소와 산소(3주기에서는 알루미늄과 황)에서 나타나는 작은 감소 두 번은 부껍질 구조 때문이며, 전체적인 경향은 쿨롱 힘에 따른 것입니다.</p>
      <p><b>전기음성도</b>는 공유한 결합의 전자를 끌어당기는 원자의 힘으로, 이온화 에너지를 따릅니다. 주기를 따라 커지고 족을 따라 작아지므로 플루오린이 전기음성도가 가장 큰 원소입니다. 원자가 전자를 얻을 때의 에너지 변화인 <b>전자 친화도</b>도 주기를 따라 오른쪽으로 갈수록 더 유리해지는 경향이 있습니다.</p>
      <p>이온은 원자와 크기가 다릅니다. 양이온은 바깥 전자를 잃어 원자보다 작고, 음이온은 여분의 전자가 나머지 전자들에게 밀려나므로 원자보다 큽니다.</p>`,
    cam: { target: [ST.trend, -0.5, 0], az: 0, el: 3, dist: 38 }, lit: 'radii', look: {}, scene: 'trend',
    fig: "원자 반지름과 제1 이온화 에너지",
  },
  {
    kicker: '1.8', title: "원자가 전자가 이온을 만든다", sub: "이온 화합물의 전하와 화학식",
    body: `
      <p class="lede">나트륨의 원자가 전자는 1개이고 염소는 7개입니다. 둘이 반응하면 나트륨은 전자를 잃고 염소는 전자를 얻으며, 두 이온은 서로 끌어당깁니다.</p>
      <p>주요 족 원소의 원자가 전자 수는 족에서 알 수 있고, 이온의 전형적인 전하는 거기서 알 수 있습니다. 금속은 원자가 전자를 잃고, 비금속은 원자가 껍질을 채울 만큼 전자를 얻습니다. 어느 쪽이든 이온은 비활성 기체의 전자 배치를 갖습니다.</p>
      <table class="data">
        <tr><th>족</th><td>1</td><td>2</td><td>13</td><td>15</td><td>16</td><td>17</td></tr>
        <tr><th>원자가 전자</th><td>1</td><td>2</td><td>3</td><td>5</td><td>6</td><td>7</td></tr>
        <tr><th>이온</th><td>${ion("Na", 1)}</td><td>${ion("Mg", 2)}</td><td>${ion("Al", 3)}</td><td>${ion('N', -3)}</td><td>${ion('O', -2)}</td><td>${ion("Cl", -1)}</td></tr>
      </table>
      <p>나트륨은 다음 전자가 내각 전자이기 때문에 +1에서 멈춥니다. 제1 이온화 에너지는 ${M.IE_NA[0]} kJ/mol이지만 제2 이온화 에너지는 ${M.IE_NA[1]} kJ/mol입니다. 그 전자는 두 번째 껍질에 있어 원자핵에 더 가깝고, 떠난 3s 전자에 의한 가림 효과도 없기 때문입니다.</p>
      <p>이온 사이의 인력도 쿨롱 힘이며, 이온 화합물은 전체 전하가 0이므로 화학식은 전하가 균형을 이루도록 정해집니다. NaCl, MgCl<sub>2</sub>, Na<sub>2</sub>O, Al<sub>2</sub>O<sub>3</sub>가 그 예입니다. 같은 족의 원소는 전하가 같은 이온을 만들므로 같은 형태의 화합물을 만듭니다. Na<sub>2</sub>O와 K<sub>2</sub>O, MgCl<sub>2</sub>와 CaCl<sub>2</sub>가 그렇습니다.</p>
      <p>고체에서는 반대 전하의 이온이 서로를 둘러싸며 <b>결정 격자</b>를 이룹니다. 염화 나트륨에서는 각 Na<sup>+</sup> 주위에 Cl<sup>−</sup>가 6개, 각 Cl<sup>−</sup> 주위에 Na<sup>+</sup>가 6개 있습니다.</p>`,
    cam: { target: [ST.ionic - 0.6, 0, 0], az: 4, el: 8, dist: 31 }, lit: 'transfer', look: {}, scene: 'ionic',
    fig: "전자 하나가 이동하면 두 이온이 서로 끌어당긴다",
  },
];

const F = (x, n = 2) => f(x, n);
const shellFacts = (s, pick) => { const z = M.shellZ(s.c), sh = M.shells(z), nv = sh.findLastIndex(k => k > 0); return pick(z, sh, nv); };
export const PLATES = {
  scales: { text: "저울 두 대입니다. 각 접시는 쌓인 더미의 질량에 비례해 내려가므로, 마그네슘 접시는 항상 약 두 배 더 내려갑니다.", facts: s => { const n = M.moleN(s.c); return [["각각의 더미", `${F(n, 3)} mol`], ['carbon', `${F(n * A.C)} g`], ['magnesium', `${F(n * A.Mg)} g`]]; } },
  pileC: { text: `탄소 원자, 평균 질량은 각각 ${A.C} amu입니다. 1몰의 질량은 ${A.C} g입니다. 공 하나는 ${M.MOLE.per} mol을 나타냅니다.`, facts: s => { const n = M.moleN(s.c); return [['moles', F(n, 3)], ['atoms', n ? sci(n * M.NA) : '0'], ['mass', `${F(n * A.C)} g`]]; } },
  pileMg: { text: `마그네슘 원자, 평균 질량은 각각 ${A.Mg} amu이므로 1몰당 ${A.Mg} g입니다. 원자 수는 탄소 더미와 같고, 질량은 ${f(A.Mg / A.C)}배입니다.`, facts: s => { const n = M.moleN(s.c); return [['moles', F(n, 3)], ['mass', `${F(n * A.Mg)} g`], ["질량비 Mg : C", f(A.Mg / A.C)]]; } },
  peaks: { text: "마그네슘의 동위 원소마다 봉우리가 하나씩 있습니다. 센 원자의 수가 늘수록 봉우리 높이는 동위 원소의 존재비에 가까워집니다.", facts: s => { const n = M.msCounts(s.c), t = n[0] + n[1] + n[2]; return M.MG_ISO.map((i, k) => [`${i.A}Mg (${i.m.toFixed(3)} amu)`, t ? `${t}개 중 ${n[k]}개 셈` : '—']); } },
  avg: { text: `빨간 선은 지금까지 센 원자의 평균 질량이고, 가는 파란 선은 평균 원자량 ${M.MG_AVG.toFixed(2)} amu입니다. 평균은 존재비를 가중치로 한 값이므로 ²⁴Mg에 가깝습니다.`, facts: s => { const n = M.msCounts(s.c), t = n[0] + n[1] + n[2]; return [["센 이온 수", `${t}`], ["이동 평균", t ? `${M.msAvg(n).toFixed(3)} amu` : '—'], ["평균 원자량", `${M.MG_AVG.toFixed(3)} amu`]]; } },
  ethene: { text: "에텐, C₂H₄: 탄소 두 개가 이중 결합으로 연결되어 있고, 각 탄소에 수소가 두 개씩 붙어 있습니다. CH₂ 단위 두 개로 나뉩니다.", facts: () => [["몰 질량", `${f(M.molar(M.ETHENE))} g/mol`], ["실험식", 'CH₂'], ["C의 질량 %", M.PCT_C.toFixed(1)]] },
  cyclo: { text: "사이클로프로페인, C₃H₆: 탄소 세 개가 고리를 이루고, 각 탄소에 수소가 두 개씩 붙어 있습니다. CH₂ 단위 세 개로, 에텐과 조성은 같지만 다른 분자입니다.", facts: () => [["몰 질량", `${f(M.molar(M.CYCLO))} g/mol`], ["실험식", 'CH₂'], ["C의 질량 %", M.PCT_C.toFixed(1)]] },
  massbar: { text: "CH₂ 화합물의 질량을 원소별로 나눈 것입니다. 에텐 시료든 사이클로프로페인 시료든 모두 이 비율을 가집니다. 이것이 일정 성분비 법칙입니다.", facts: () => [['C', `${M.PCT_C.toFixed(1)} %`], ['H', `${pctH.toFixed(1)} %`], ['CH₂', `${f(M.molar({ C: 1, H: 2 }))} g/mol`]] },
  sample: { text: "NaCl(빨간 Na⁺)과 KCl(파란 K⁺) 화학식 단위의 혼합물이며, 각각 Cl⁻를 하나씩 가집니다. 수가 계속 달라집니다. 혼합물에는 정해진 조성이 없기 때문입니다.", facts: s => { const k = M.mixK(s.c); return [["NaCl 단위체 수", `${k}`], ["KCl 단위체 수", `${M.MIX.units - k}`], ["NaCl의 질량", `${F(100 * M.massFracNaCl(k), 1)} %`]]; } },
  clLine: { text: `질량으로 본 NaCl의 백분율에 대한 Cl의 백분율입니다. 순수한 KCl(${M.CL_KCL.toFixed(2)} %)에서 순수한 NaCl(${M.CL_NACL.toFixed(2)} %)까지 이어지는 직선입니다. 빨간 점이 시료입니다.`, facts: s => { const x = M.massFracNaCl(M.mixK(s.c)); return [["NaCl의 질량", `${F(100 * x, 1)} %`], ["Cl의 질량", `${F(M.pctCl(x))} %`]]; } },
  nucleus: { text: "양성자(빨강)와 중성자가 지름 약 10⁻¹⁵ m의 원자핵 안에 빽빽이 모여 있으며, 원자보다 훨씬 작습니다. 전자를 붙잡는 것은 양성자의 전하입니다.", facts: s => { const z = M.shellZ(s.c); return [['element', M.SYM[z]], ['protons', `${z}`], ["중성자 (가장 흔한 동위 원소)", `${M.NEUTRONS[z]}`]]; } },
  core: { text: "내각 전자는 안쪽 전자껍질을 채웁니다. 이 전자들은 원자핵과 원자가 전자 사이에 있으며, 원자핵 전하의 일부를 가려 줍니다.", facts: s => shellFacts(s, (z, sh, nv) => [["안쪽 전자", `${sh.slice(0, nv).reduce((a, b) => a + b, 0)}`], ["채워진 껍질", `${nv}`]]) },
  valence: { text: "원자가 전자는 전자가 들어 있는 가장 바깥 껍질에 있습니다. 원자핵에서 가장 멀고 내각 전자가 가려 주기 때문에 가장 떼어 내기 쉬우며, 결합에 참여합니다.", facts: s => shellFacts(s, (z, sh, nv) => [['element', `${M.SYM[z]} (Z = ${z})`], ["원자가 전자 껍질", `n = ${nv + 1}`], ["원자가 전자", `${sh[nv]}`]]) },
  orbitals: { text: "각 칸은 오비탈이며, 스핀이 반대인 전자 두 개가 들어갑니다. 부껍질은 에너지가 낮은 순서로 채워지고, p 부껍질에서는 전자가 짝을 짓기 전에 칸마다 하나씩 먼저 들어갑니다.", facts: s => { const z = M.shellZ(s.c); return [['electrons', `${z}`], ['configuration', M.configText(z).replace(/<sup>(\d+)<\/sup>/g, (_, d) => d.replace(/\d/g, x => '⁰¹²³⁴⁵⁶⁷⁸⁹'[x]))]]; } },
  siatom: { text: "규소 원자: 세 개의 껍질에 전자 14개, 1s² 2s² 2p⁶ 3s² 3p². 광자가 하나 부딪칠 때마다 전자 하나가 튀어나옵니다.", facts: () => [['configuration', "1s² 2s² 2p⁶ 3s² 3p²"], ["원자가 전자", '4']] },
  photo: { text: "에너지를 아는 광자(빨강)가 들어가고 전자(파랑)가 나옵니다. 각 전자는 광자의 에너지에서 결합 에너지를 뺀 만큼의 에너지를 가지고 나가므로, 느린 전자는 단단히 묶여 있던 전자입니다.", facts: s => { const n = M.pesCounts(s.c); return [["검출된 전자", `${n.reduce((a, b) => a + b, 0)} of ${M.PES_SEQ.length}`]]; } },
  spectrum: { text: "광전자 분광도: 부껍질마다 봉우리가 하나씩 나타납니다. 왼쪽부터 1s, 2s, 2p, 3s, 3p입니다. 2p 봉우리는 다른 봉우리의 세 배입니다. 전자가 2개가 아니라 6개이기 때문입니다.", facts: s => { const n = M.pesCounts(s.c); return M.PES.Si.map(([l, e], i) => [`${l}, ${e} MJ/mol`, F(n[i] / M.PES_RUN.atoms, 1)]); } },
  radii: { text: "공유 결합 반지름에 따라 축척을 맞춘 원자들: 위쪽은 2주기와 3주기, 아래쪽은 칼륨과 칼슘입니다. 각 주기에서는 오른쪽으로 갈수록 작아지고, 각 족에서는 아래로 갈수록 커집니다.", facts: s => { const e = M.WALK[M.trendI(s.c)]; return [['element', e], ['radius', `${M.RADIUS[e]} pm`], ["원자가 전자", `${M.valence(e)}`], ["원자가 전자 껍질", `n = ${M.ROW_OF(e)}`]]; } },
  ieplot: { text: "원자 번호에 따른 제1 이온화 에너지. 비활성 기체에서 봉우리, 알칼리 금속에서 골이 나타나며, 각 주기마다 오른쪽으로 갈수록 오르는 톱니 모양입니다.", facts: s => { const e = M.WALK[M.trendI(s.c)]; return [['element', e], ['IE₁', `${M.IE1[M.zOf(e)]} kJ/mol`]]; } },
  na: { text: `나트륨, 2, 8, 1. 하나뿐인 3s 전자를 잃고(${M.IE_NA[0]} kJ/mol) Na⁺가 됩니다. 네온과 같은 전자 배치에 껍질이 하나 줄어서 더 작습니다.`, facts: () => [["원자 반지름", `${M.RADIUS.Na} pm`], ["Na⁺ 반지름", `${M.ION_R.Na} pm`]] },
  cl: { text: "염소, 2, 8, 7. 전자를 얻어 세 번째 껍질을 채우고 아르곤과 같은 전자 배치의 Cl⁻가 됩니다. 전자가 늘어 더 큽니다.", facts: () => [["원자 반지름", `${M.RADIUS.Cl} pm`], ["Cl⁻ 반지름", `${M.ION_R.Cl} pm`]] },
  transfer: { text: "이동하는 전자는 느슨하게 붙들려 있던 나트륨의 3s 전자입니다. 이 전자는 염소의 세 번째 껍질로 가서 그 껍질을 8개로 채웁니다.", facts: s => { const t = M.ionicT(s.c); return [['stage', t < 2 ? "나트륨 위" : t < 4 ? 'crossing' : t < 5 ? "염소 위" : "서로 끌어당기는 이온"]]; } },
  lattice: { text: "고체 염화 나트륨: Na⁺(빨강)와 Cl⁻가 세 방향으로 번갈아 놓여 있으며, 각 이온은 반대 전하의 이온 6개에 둘러싸여 있습니다. 화학식 NaCl은 비율 1 : 1을 나타냅니다.", facts: () => [['ratio', "Na⁺ : Cl⁻ = 1 : 1"], ["각 이온의 이웃 이온", '6']] },
};
export const PRACTICE = {};   // the paid questions are in problems/atoms.mjs
