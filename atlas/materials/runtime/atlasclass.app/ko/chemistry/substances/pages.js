// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
// a × 10ⁿ in HTML, three significant figures
const sci = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const G = M.GAS, E4 = M.EX4, D = M.DALTON, E7 = M.EX7, CHR = M.CHROM, BE = M.BEER;
const [pA, pB] = CHR.spots.map(s => s.rf * CHR.front);
const zmin = (() => { let z = 9, p = 0; for (let P = 5; P <= 800; P += 5) { const v = M.zAtP(M.REAL.gases.CO2, P); if (v < z) { z = v; p = P; } } return [z, p]; })();
const lam = M.EX11.nm * 1e-9;

export const PAGES = [
  {
    kicker: "3장", title: "물질과 혼합물의 성질", sub: "입자 사이에 작용하는 힘",
    body: `
      <p class="lede">물은 100 °C에서 끓습니다. 모양이 같고 더 무거운 분자인 황화 수소는 ${f(M.BP[4].bp, 0)} °C에서 끓습니다. 차이는 분자 안의 결합이 아니라 분자 사이의 인력에서 나옵니다.</p>
      <p>그림은 액체 상태의 물입니다. 분자는 각각 뒤척이고, 빨간 연결선은 <b>수소 결합</b>입니다. 한 분자의 수소가 다음 분자의 산소 쪽으로 흔들리며 결합이 생겼다 끊어집니다. 이 인력이 액체를 붙잡아 줍니다.</p>
      <p>이 단원에서는 입자 사이의 힘에 이름을 붙이고 순위를 매긴 다음, 그 힘이 정하는 성질을 따라갑니다. 고체가 114 °C에서 녹는지 3550 °C에서 녹는지, 기체가 용기를 어떻게 누르고 언제 <i>PV</i> = <i>nRT</i>를 따르지 않게 되는지, 무엇이 무엇에 녹는지, 혼합물을 어떻게 분리하는지를 다룹니다. 마지막은 빛입니다. 분자가 빛을 어떻게 흡수하는지, 흡광도로 농도를 어떻게 재는지 배웁니다.</p>`,
    cam: { target: [ST.ifm, 0, 0], az: 24, el: 16, dist: 17 }, lit: 'hbond', look: {}, scene: 'ifm',
    fig: "액체 상태의 물",
  },
  {
    kicker: '3.1', title: "분자 간 힘", sub: "분자 사이의 인력",
    body: `
      <p class="lede"><b>분자 간 힘</b>은 서로 떨어진 입자들 사이에 작용하는 인력이다. 모두 쿨롱 힘이다. 한 입자의 부분 전하 또는 완전한 전하가 다른 입자의 반대 전하를 끌어당긴다. 이 힘은 분자 내부의 공유 결합보다 훨씬 약하다. 그래서 물을 끓이면 수소와 산소가 아니라 수증기가 생긴다.</p>
      <p><b>런던 분산력</b>은 모든 분자 사이에 작용한다. 전자가 순간적으로 치우치면서 일시적 쌍극자가 생기고, 이웃 분자에 쌍극자를 유도한다. 이 힘은 전자 수(더 크고 더 <b>분극되기 쉬운</b> 전자 구름)와 분자 사이의 접촉 면적이 클수록 커진다.</p>
      <p><b>쌍극자-쌍극자 힘</b>은 극성 분자 사이에서 이 힘들에 더해진다. 한 분자의 δ+ 쪽이 다음 분자의 δ− 쪽을 끌어당긴다. <b>수소 결합</b>은 그중 가장 강한 경우다. N, O, F에 결합한 H가 다른 분자의 N, O, F에 있는 비공유 전자쌍에 끌린다. 이온이 극성 분자의 반대 전하를 띤 쪽을 끌어당기는 힘은 <b>이온-쌍극자</b> 힘이다.</p>
      <table class="data">
        <tr><th></th><th>전자 수</th><th>가장 강한 힘</th><th>끓는점 (°C)</th></tr>
        ${M.BP.map(r => `<tr><td>${r.f}</td><td>${r.e}</td><td>${r.force}</td><td>${f(r.bp, 1)}</td></tr>`).join('')}
      </table>
      <p>할로젠 원소에서는 분산력만 작용하며, 전자 수가 많아질수록 커진다. 물은 표에서 전자 수가 가장 적은데도 H<sub>2</sub>S보다 끓는점이 ${f(M.BP[5].bp - M.BP[4].bp, 0)} °C 높다. 수소 결합 때문이다. 이성질체인 ${M.ISOMERS[0].f}(끓는점 ${f(M.ISOMERS[0].bp, 0)} °C)과 ${M.ISOMERS[1].f}(${f(M.ISOMERS[1].bp, 1)} °C)는 전자 수가 같다. 에탄올에만 수소 결합을 할 수 있는 O–H가 있다.</p>`,
    cam: { target: [ST.ifm, 0, 0], az: -12, el: 8, dist: 14 }, lit: 'dipole', look: {}, scene: 'ifm',
    fig: "쌍극자와 수소 결합",
  },
  {
    kicker: '3.2', title: "고체의 성질", sub: "입자를 붙잡는 힘이 고체의 성질을 결정한다",
    body: `
      <p class="lede">고체의 성질은 입자가 무엇이고 무엇이 입자를 제자리에 붙잡고 있는지에 따라 정해진다.</p>
      <table class="data">
        <tr><th>고체</th><th>입자</th><th>결합력</th><th>예, 녹는점</th></tr>
        ${M.SOLIDS.map(s => `<tr><td>${s.name}</td><td>${s.particles}</td><td>${s.force}</td><td>${s.ex}, ${s.key === 'network' ? '≈' : ''}${s.mp} °C</td></tr>`).join('')}
      </table>
      <p><b>이온 결정</b>은 단단하지만 잘 부서진다. 한 층이 밀려 이동하면 같은 전하끼리 나란히 놓여 서로 밀어내기 때문이다. 이온이 움직일 수 있는 녹았을 때나 용해되었을 때만 전기가 통한다.</p>
      <p><b>공유 결합 그물 고체</b>(다이아몬드, SiO<sub>2</sub>)는 하나의 거대한 분자다. 녹으려면 공유 결합을 끊어야 하므로 녹는점이 매우 높다. 흑연은 전기가 통하는 예외다. 각 층 안에서 전자가 비편재화되어 있기 때문이다.</p>
      <p><b>분자 결정</b>은 녹는점이 낮다. 녹을 때 분자 간 힘만 이겨내면 되기 때문이다. <b>금속 결정</b>은 고체 상태에서도 전기가 통하고 전성이 있다. 원자가 전자가 비편재화되어 자유롭게 움직일 수 있고, 양이온은 결합이 깨지지 않은 채 미끄러질 수 있다.</p>
      <p>이들 대부분은 입자가 반복되는 격자를 이루는 <b>결정성</b> 고체다. 유리 같은 <b>비정질</b> 고체는 장거리 규칙성이 없다.</p>`,
    cam: { target: [ST.solid, 0.2, 0], az: 0, el: 12, dist: 40 }, lit: 'electrons', look: {}, scene: 'solid',
    fig: "고체의 네 가지 종류",
  },
  {
    kicker: '3.3', title: "고체, 액체, 기체", sub: "같은 입자가 더 단단히, 또는 더 느슨하게 붙들려 있다",
    body: `
      <p class="lede">세 가지 상은 입자들이 얼마나 가까이 있는지, 얼마나 자유롭게 움직이는지에서 다릅니다. 그림은 같은 입자를 세 가지 상으로 보여 줍니다.</p>
      <p><b>고체</b>에서는 입자들이 서로 맞닿아 고정된 위치에서 그 둘레를 진동합니다. <b>액체</b>에서도 입자들은 여전히 맞닿아 있으므로 액체는 고체와 밀도가 비슷하지만, 입자들이 서로 미끄러져 지나가기 때문에 액체는 흐르고 용기의 모양을 따릅니다. <b>기체</b>에서는 입자들이 멀리 떨어져 있고 충돌 사이에 직선으로 날아다니므로, 기체는 용기를 가득 채우고 쉽게 압축됩니다.</p>
      <p>어떤 온도에서 물질이 어느 상에 있는지는 분자 간 힘이 입자의 운동 에너지와 어떻게 비교되는지에 달려 있습니다. 녹거나 끓을 때는 인력을 이겨 내도록 에너지가 더해지며, 상변화가 일어나는 동안 온도는 일정하게 유지됩니다.</p>
      <p>힘이 약할수록 분자는 액체에서 더 쉽게 빠져나갑니다. 즉 <b>증기 압력</b>은 더 높고 끓는점은 더 낮습니다. 이것이 지난 페이지의 표를 달리 읽은 것입니다.</p>`,
    cam: { target: [ST.phase, 0.1, 0], az: 0, el: 14, dist: 34 }, lit: 'gasbox', look: {}, scene: 'phase',
    fig: "고체, 액체, 기체",
  },
  {
    kicker: '3.4', title: "이상 기체 법칙", sub: "압력, 부피, 온도, 양",
    body: `
      <p class="lede">기체의 압력은 입자가 벽에 부딪히는 힘을 단위 넓이당으로 나타낸 것이다. 이상 기체의 경우 압력은 양, 온도, 부피에 따라 하나의 식으로 정해진다.</p>
      <div class="eq">${tex(String.raw`PV = nRT,\qquad R = ${M.R}\ \tfrac{\text{L}\cdot\text{atm}}{\text{mol}\cdot\text{K}}`)}</div>
      <p><i>T</i>는 켈빈 단위여야 한다. 그림에서는 ${G.n.toFixed(4)} mol의 기체가 피스톤 아래에 있다. 온도가 일정할 때 부피를 절반으로 줄이면 입자가 벽에 두 배 자주 부딪혀 압력이 두 배가 된다. 부피가 일정할 때 기체를 가열하면 입자가 더 세게, 더 자주 부딪힌다. <i>P</i>는 <i>T</i>에 비례해 증가한다.</p>
      <p><b>예.</b> ${E4.n.toFixed(3)} mol의 기체가 ${E4.t} °C, ${E4.V.toFixed(2)} L에 있을 때:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{nRT}{V} \\ &= \frac{(${E4.n.toFixed(3)})(${M.R})(${(E4.t + 273.15).toFixed(2)})}{${E4.V.toFixed(2)}} \\ &= ${M.EX4P.toFixed(3)}\ \text{atm}\end{aligned}`)}</div>
      <p>혼합 기체에서는 각 기체가 혼자 있는 것처럼 행동한다. <b>돌턴의 법칙</b>: 전체 압력은 <b>부분 압력</b>의 합이며, 각 부분 압력은 전체 압력에 몰분율을 곱한 값이다. <i>P</i><sub>A</sub> = <i>X</i><sub>A</sub><i>P</i><sub>total</sub>. ${D.gases.map(([g, n]) => `${n.toFixed(3)} mol ${g}`).join(', ')}의 전체 압력이 ${D.P.toFixed(2)} atm일 때 <i>X</i><sub>N<sub>2</sub></sub> = ${(D.gases[0][1] / M.daltonN).toFixed(3)}이고 <i>P</i><sub>N<sub>2</sub></sub> = ${(D.gases[0][1] / M.daltonN * D.P).toFixed(2)} atm이다.</p>`,
    cam: { target: [ST.piston, 0.3, 0], az: 18, el: 14, dist: 22 }, lit: 'gas', look: {}, scene: 'piston',
    fig: "피스톤 속의 기체",
  },
  {
    kicker: '3.5', title: "기체 분자 운동론", sub: "온도는 평균 운동 에너지이다",
    body: `
      <p class="lede"><b>기체 분자 운동론</b>은 하나의 모형으로 기체 법칙을 설명한다. 입자는 크기가 무시할 만큼 작고, 끊임없이 무작위로 움직이며, 탄성 충돌을 하고, 입자 사이에 인력이 없다.</p>
      <p>기체의 입자들은 모두 같은 속력을 갖지 않는다. <b>맥스웰-볼츠만 분포</b>는 각 속력을 가진 입자의 비율을 보여 준다. 핵심 사실은 입자의 평균 운동 에너지가 켈빈 온도에 비례한다는 것이다.</p>
      <div class="eq">${tex(String.raw`KE = \tfrac12 mv^2, \qquad \overline{KE} \propto T`)}</div>
      <p>기체를 가열하면 곡선이 오른쪽으로 퍼지며 납작해진다. 빠른 분자가 더 많아지고 가장 확률이 높은 속력이 커진다(빨간색: N<sub>2</sub>, 300 K에서 ${M.MB.T[1]} K로, 봉우리가 ${M.vPeak(M.MB.M, 300).toFixed(0)}에서 ${M.vPeak(M.MB.M, M.MB.T[1]).toFixed(0)} m/s로 이동). 각 곡선 아래의 넓이는 변하지 않는다. 모든 분자를 나타내기 때문이다.</p>
      <p>같은 온도에서는 모든 기체의 평균 운동 에너지가 같다. 그러면 가벼운 입자는 더 빨리 움직여야 한다. 300 K에서 He(파란색)는 ${M.vPeak(M.MB.He, 300).toFixed(0)} m/s, N<sub>2</sub>는 ${M.vPeak(M.MB.M, 300).toFixed(0)} m/s에서 봉우리를 이루며, 분포가 더 넓다.</p>`,
    cam: { target: [ST.mb, 0.2, 0], az: -4, el: 4, dist: 28 }, lit: 'hot', look: {}, scene: 'mb',
    fig: "기체 속 분자의 속력",
  },
  {
    kicker: '3.6', title: "이상 기체로부터의 벗어남", sub: "입자의 크기와 인력이 드러날 때",
    body: `
      <p class="lede">실제 입자는 공간을 차지하고 서로 끌어당긴다. 이상 기체 법칙은 둘 다 무시하며, 둘 다 중요하지 않을 때, 즉 낮은 압력과 높은 온도에서 잘 맞는다.</p>
      <p>그림은 <i>PV</i>/<i>nRT</i>를 나타내며, 이상 기체에서는 정확히 1이다. 두 가지 효과가 이 값을 1에서 벗어나게 한다.</p>
      <p><b>인력</b>은 중간 압력과 낮은 온도에서, 입자가 서로 끌어당길 만큼 가깝고 느릴 때 작용한다. 인력은 벽과의 충돌을 약하게 하므로 실제 압력은 이상 기체보다 <i>작고</i> <i>PV</i>/<i>nRT</i>는 1보다 낮아진다. ${M.REAL.T} K의 CO<sub>2</sub>는 ${zmin[1]} atm 근처에서 ${f(zmin[0])}에 이른다.</p>
      <p><b>입자의 부피</b>는 높은 압력에서, 입자가 용기의 상당한 부분을 채울 때 작용한다. 움직일 수 있는 공간이 <i>V</i>보다 작으므로 실제 부피는 이상 기체보다 <i>크고</i> <i>PV</i>/<i>nRT</i>는 1보다 높아진다.</p>
      <p>분자 간 힘이 더 강한 기체(더 크고, 더 분극되기 쉽거나, 극성인 분자)일수록 더 많이 벗어난다. 인력이 거의 없는 He는 부피 효과만 나타낸다.</p>
      <p>이 곡선들은 반데르발스 식에서 나온 것이다. AP 시험은 그 계산이 아니라 이유를 묻는다.</p>`,
    cam: { target: [ST.real, 0.1, 0], az: -4, el: 4, dist: 28 }, lit: 'co2', look: {}, scene: 'real',
    fig: "실제 기체: P에 대한 PV/nRT",
  },
  {
    kicker: '3.7–3.8', title: "용액과 그 입자", sub: "몰 농도, 그리고 용액을 가까이서 본 모습",
    body: `
      <p class="lede"><b>용액</b>은 균일 혼합물이다. 조성이 어디서나 같고, 입자가 너무 작아 가라앉거나 걸러지지 않는다. 양이 더 많은 물질이 <b>용매</b>이고, 그 안에 녹아 있는 것이 <b>용질</b>이다.</p>
      <p><b>몰 농도</b>는 용액 1 L당 용질의 몰수이다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}M &= \frac{\text{mol solute}}{\text{L solution}} \\ &= \frac{${E7.g.toFixed(3)}\ \text{g} \div ${M.NACL.toFixed(2)}\ \text{g/mol}}{${(E7.mL / 1000).toFixed(4)}\ \text{L}} \\ &= ${M.EX7M.toFixed(3)}\ M\end{aligned}`)}</div>
      <p>NaCl은 녹으면서 이온으로 나뉘므로 이 용액은 Na<sup>+</sup>이 ${M.EX7M.toFixed(3)} <i>M</i>, Cl<sup>−</sup>이 ${M.EX7M.toFixed(3)} <i>M</i>이다. 이 용액 ${M.DIL.V1.toFixed(1)} mL를 ${M.DIL.V2.toFixed(1)} mL로 묽혀도 용질의 몰수는 그대로이므로 <i>M</i><sub>1</sub><i>V</i><sub>1</sub> = <i>M</i><sub>2</sub><i>V</i><sub>2</sub>에서 ${M.DILM.toFixed(3)} <i>M</i>이 된다.</p>
      <p>용액의 입자 그림은 두 가지를 정확히 나타내야 한다. <b>비율</b>: CaCl<sub>2</sub>(<i>aq</i>)에는 Ca<sup>2+</sup> 하나당 Cl<sup>−</sup>이 둘 있고, CaCl<sub>2</sub> 단위는 없다. <b>방향</b>: 물은 부분 음전하를 띤 산소를 양이온 쪽으로, 부분 양전하를 띤 수소를 음이온 쪽으로 향한다. 이런 이온-쌍극자 인력이 그림처럼 각 이온을 물의 껍질 속에 붙잡고 있다.</p>`,
    cam: { target: [ST.soln, 0, 0], az: 10, el: 10, dist: 25 }, lit: 'cation', look: {}, scene: 'soln',
    fig: "물속의 NaCl",
  },
  {
    kicker: '3.9', title: "혼합물의 분리", sub: "크로마토그래피와 증류",
    body: `
      <p class="lede">혼합물의 성분은 분자 간 힘의 차이를 이용해 분리할 수 있습니다.</p>
      <p><b>종이 크로마토그래피</b>에서는 용매인 <b>이동상</b>이 종이인 <b>고정상</b>을 타고 올라가며, 기준선에 찍은 혼합물을 실어 나릅니다. 각 성분은 종이에 붙어 있는 시간과 용매와 함께 이동하는 시간이 있으며, 종이에 더 강하게 끌리는 성분은 덜 이동합니다. 각 성분은 <b>이동 비율(Rf)</b>로 나타냅니다:</p>
      <div class="eq">${tex(String.raw`R_f = \frac{\text{spot's distance}}{\text{solvent front's distance}}`)}</div>
      <p>여기서 용매 앞선은 ${CHR.front.toFixed(1)} cm, 점 A는 ${pA.toFixed(1)} cm, 점 B는 ${pB.toFixed(1)} cm 이동했습니다: <i>R</i><sub>f</sub> = ${(pA / CHR.front).toFixed(2)}, ${(pB / CHR.front).toFixed(2)}. B가 종이에 더 강하게 붙잡혀 있습니다. 나란히 전개한 순수한 A는 혼합물의 A와 같은 높이까지 올라가므로 A임을 확인할 수 있습니다. 컬럼 크로마토그래피도 종이 대신 충전된 컬럼을 쓸 뿐 같은 원리입니다.</p>
      <p><b>증류</b>는 끓는점 차이로 액체를 분리합니다. ${M.DISTIL[0][0]}(끓는점 ${M.DISTIL[0][1]} °C)와 ${M.DISTIL[1][0]}(끓는점 ${M.DISTIL[1][1].toFixed(0)} °C)의 혼합물을 가열하면, 분자 간 힘이 더 약한 성분인 에탄올이 더 많은 증기가 생기고, 이를 응축해 따로 모읍니다.</p>
      <p>거름은 용액을 분리하지 못합니다. 용질 입자는 어떤 거름종이도 통과하기 때문입니다.</p>`,
    cam: { target: [ST.chrom, 0.2, 0], az: 14, el: 6, dist: 36 }, lit: 'spotB', look: {}, scene: 'chrom',
    fig: "전개되는 크로마토그램",
  },
  {
    kicker: '3.10', title: "용해도", sub: "비슷한 것이 비슷한 것을 녹인다",
    body: `
      <p class="lede">용질이 용매와 만들 수 있는 인력이 끊어야 하는 인력과 비슷할 때 용질은 그 용매에 잘 녹습니다.</p>
      <p>용해가 일어나면 용질–용질 인력과 용매–용매 인력이 끊어지고 용질–용매 인력이 생깁니다. 새로 생기는 인력이 훨씬 약하면 용질은 녹지 않습니다.</p>
      <p>그림에서는 물과 헥세인에 아이오딘과 소금을 넣고 흔든 뒤 가라앉혔습니다. 물과 헥세인은 섞이지 않습니다. 물 분자는 서로 수소 결합으로 붙어 있는데, 헥세인은 이를 대신할 수 없기 때문입니다. 밀도가 더 작은 헥세인은 위에 뜹니다.</p>
      <p>비극성인 I<sub>2</sub>는 헥세인 쪽에 있게 되는데, 헥세인과의 분산력이 I<sub>2</sub>끼리 가졌던 분산력을 대신하기 때문입니다. Na<sup>+</sup>와 Cl<sup>−</sup>는 물에 남습니다. 물에서는 이온–쌍극자 힘이 결정 격자를 깨는 데 드는 에너지를 보상할 수 있지만, 헥세인에는 이들에게 줄 쌍극자가 없습니다.</p>
      <p>규칙은 <b>비슷한 것은 비슷한 것을 녹인다</b>입니다. 극성 물질과 이온성 물질은 극성 용매에 녹고, 비극성 물질은 비극성 용매에 녹습니다. 에탄올은 물과 수소 결합을 할 수 있어서 모든 비율로 물과 섞입니다.</p>`,
    cam: { target: [ST.solub, -0.2, 0], az: 16, el: 12, dist: 20 }, lit: 'iodine', look: {}, scene: 'solub',
    fig: "흔든 뒤 가라앉힘",
  },
  {
    kicker: '3.11–3.12', title: "빛, 스펙트럼, 광자", sub: "빛의 종류에 따라 분자에 일어나는 일",
    body: `
      <p class="lede">빛은 <b>광자</b> 단위로 존재하며, 각 광자는 진동수로 정해지는 에너지를 가집니다. 분자는 그 에너지가 분자가 일으킬 수 있는 변화와 일치할 때만 광자를 흡수합니다.</p>
      <table class="data">
        <tr><th>영역</th><th>파장</th><th>들뜨게 하는 것</th></tr>
        <tr><td>마이크로파</td><td>1 mm–1 m</td><td>분자 회전</td></tr>
        <tr><td>적외선</td><td>700 nm–1 mm</td><td>분자 진동</td></tr>
        <tr><td>가시광선, 자외선</td><td>10–700 nm</td><td>전자 전이</td></tr>
      </table>
      <p>파장과 진동수는 빛의 속력으로 연결되고, 에너지는 진동수에 따라 정해집니다.</p>
      <div class="eq">${tex(String.raw`c = \lambda\nu,\qquad E = h\nu = \frac{hc}{\lambda}`)}</div>
      <p><b>예제.</b> 초록빛, λ = ${M.EX11.nm} nm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\nu &= \frac{c}{\lambda} = \frac{${sciT(M.C, 4)}}{${sciT(lam)}} \\ &= ${sciT(M.nu(lam))}\ \text{s}^{-1}\\ E &= h\nu = (${sciT(M.H, 4)})(${sciT(M.nu(lam))}) \\ &= ${sciT(M.EX11E)}\ \text{J}\end{aligned}`)}</div>
      <p>광자 1몰당 ${sci(M.EX11E)} J × ${sci(M.NA, 4)} mol<sup>−1</sup> = ${M.EX11kJ.toFixed(0)} kJ/mol로, 결합 에너지와 비슷한 크기입니다. 자외선이 결합을 끊을 수 있는 이유입니다.</p>
      <p>파장이 짧을수록 진동수가 높고 광자 하나의 에너지가 큽니다. 빛이 광자 하나가 전자 하나에 에너지를 전달하는 덩어리로 에너지를 전달한다는 것은 <b>광전 효과</b>로 알 수 있습니다. 문턱 진동수보다 낮으면 빛이 아무리 밝아도 금속에서 전자가 나오지 않습니다.</p>`,
    cam: { target: [ST.spec + 0.6, -0.4, 0], az: 0, el: 6, dist: 33 }, lit: 'wave', look: {}, scene: 'spec',
    fig: "스펙트럼과 그것이 들뜨게 하는 것",
  },
  {
    kicker: '3.13', title: "비어–람베르트 법칙", sub: "흡광도는 농도를 나타낸다",
    body: `      <p class="lede">한 파장의 빛을 용액에 통과시키면 일부가 흡수됩니다. <b>흡광도</b> <i>A</i>는 빛을 흡수하는 화학종의 농도에 비례합니다.</p>
      <div class="eq">${tex(String.raw`A = \varepsilon b c`)}</div>
      <p><i>b</i>는 큐벳을 통과하는 빛의 경로 길이(cm), <i>c</i>는 몰 농도, ε는 <b>몰 흡광 계수</b>(M<sup>−1</sup> cm<sup>−1</sup>)로, 그 파장에서 물질이 갖는 고유한 성질입니다. 보통 흡광도가 최대인 파장 λ<sub>max</sub>를 선택하는데, 이 파장에서는 <i>c</i>가 변할 때 <i>A</i>가 가장 크게 변합니다.</p>
      <p>미지 시료의 농도를 구하려면 농도를 아는 표준 용액을 측정하여 <i>A</i>를 <i>c</i>에 대해 그립니다. 그러면 원점을 지나고 기울기가 ε<i>b</i>인 직선이 됩니다. 여기서 ε = ${sci(BE.eps)} M<sup>−1</sup> cm<sup>−1</sup>, <i>b</i> = ${BE.b.toFixed(2)} cm입니다.</p>
      <table class="data">
        <tr><th><i>c</i> (10<sup>−5</sup> M)</th>${BE.stds.map(c => `<td>${(c * 1e5).toFixed(1)}</td>`).join('')}</tr>
        <tr><th><i>A</i></th>${BE.stds.map(c => `<td>${M.absorb(c).toFixed(3)}</td>`).join('')}</tr>
      </table>
      <p>미지 시료의 측정값이 <i>A</i> = ${BE.unk.toFixed(3)}이면 <i>c</i> = ${BE.unk.toFixed(3)} ÷ (${sci(BE.eps)} × ${BE.b.toFixed(2)}) = ${sci(M.UNKC)} M입니다.</p>
      <p>큐벳에 묻은 지문처럼 빛을 흡수하거나 산란시키는 다른 요인은 <i>A</i>를 높이므로, 그로부터 계산한 농도도 높아집니다.</p>`,
    cam: { target: [ST.beer - 0.6, -0.2, 0], az: 4, el: 8, dist: 38 }, lit: 'calib', look: {}, scene: 'beer',
    fig: "농도에 따른 흡광도",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const n0 = x => x.toFixed(0);
export const PLATES = {
  water: { text: "물 분자: 굽은 모양이며 산소는 δ−, 두 수소는 δ+입니다. 액체 상태에서는 구르고 미끄러지지만 서로 접촉을 유지합니다.", facts: () => [["O–H 결합", `${M.WATER.oh} Å`], ["H–O–H 각", `${M.WATER.angle}°`], ['b.p.', "100.0 °C"]] },
  dipole: { text: "물 분자 하나. 산소의 전기음성도가 더 커서 전자 밀도가 산소 쪽으로 치우칩니다. O는 δ−, 각 H는 δ+입니다. 굽은 모양 때문에 쌍극자가 상쇄되지 않아 분자는 극성입니다.", facts: () => [['δ−', "비공유 전자쌍이 2개인 O"], ['δ+', "각 H"]] },
  hbond: { text: "수소 결합: O에 결합한 H가 다른 분자의 O에 있는 비공유 전자쌍에 끌립니다. 액체에서 각각은 잠깐만 유지되지만 항상 많이 존재합니다.", facts: s => [["현재의 수소 결합", `${M.hbonds(s.c).length / 3}`], ["H···O가 다음 값보다 작을 때 표시 ", `${M.WATER.cut} Å`]] },
  ionic: { text: "염화 나트륨: Na⁺(파란색)와 Cl⁻(흰색)가 정육면체 격자에서 번갈아 놓여 있고, 각 이온은 반대 이온 여섯 개로 둘러싸여 있습니다. 강한 쿨롱 인력 때문에 녹는점이 높고 잘 부서집니다.", facts: () => [['m.p.', "801 °C"], ['conducts', "녹거나 용해되었을 때만"]] },
  network: { text: "다이아몬드: 각 탄소가 결정 전체에 걸쳐 다른 탄소 네 개와 공유 결합합니다. 녹이려면 공유 결합을 끊어야 합니다.", facts: () => [['m.p.', "≈ 3550 °C"], ['conducts', 'no']] },
  molecular: { text: "고체 아이오딘: I₂ 분자가 분산력만으로 제자리에 붙어 있습니다. 녹을 때 I–I 결합은 그대로입니다.", facts: () => [['m.p.', "114 °C"], ['conducts', 'no']] },
  metallic: { text: "구리: 양이온의 격자입니다. 결합이 끊어지지 않은 채 층이 미끄러질 수 있어서 금속은 펴지고 늘어납니다.", facts: () => [['m.p.', "1085 °C"], ['conducts', "예, 고체 상태에서도"]] },
  electrons: { text: "원자가 전자는 어느 한 원자에만 속하지 않습니다. 비편재화되어 자유롭게 움직이며 전류를 운반하고 양이온을 붙잡아 줍니다.", facts: () => [['carriers', 'electrons'], ['bonding', 'metallic']] },
  solidbox: { text: "고체: 입자들이 서로 접촉한 채 제자리를 지키며 그 자리에서 진동합니다. 모양과 부피가 일정합니다.", facts: () => [['spacing', 'touching'], ['motion', 'vibration']] },
  liquidbox: { text: "액체: 입자들이 여전히 접촉하고 고체만큼 가깝지만 서로를 스쳐 지나갑니다. 부피는 일정하고 모양은 일정하지 않습니다.", facts: () => [['spacing', 'touching'], ['motion', "미끄러지며 구르는"]] },
  gasbox: { text: "기체: 입자들이 멀리 떨어져 있고 서로 또는 벽에 부딪힐 때까지 직선으로 움직입니다. 용기를 가득 채우고 쉽게 압축됩니다.", facts: () => [['spacing', "멀리 떨어져 있음"], ['motion', "자유 비행"]] },
  cylinder: { text: `실린더에는 기체 ${G.n.toFixed(4)} mol이 들어 있습니다. n이 일정하므로 P는 T와 V에만 의존합니다.`, facts: () => [['n', `${G.n.toFixed(4)} mol`]] },
  piston: { text: "피스톤이 부피를 정합니다. T가 일정할 때 피스톤을 밀어 넣으면 입자들이 밀집해 단위 제곱센티미터당 충돌이 초당 더 많아집니다.", facts: s => [['V', `${M.gasV(s.c).toFixed(3)} L`]] },
  gas: { text: "기체. 벽에 부딪히는 충돌 하나하나가 작은 힘이고, 압력은 그 힘들의 합을 넓이로 나눈 값입니다. T가 오르면 입자가 빨라집니다.", facts: s => { const V_ = M.gasV(s.c), T = M.gasT(s.c); return [['V', `${V_.toFixed(3)} L`], ['T', `${n0(T)} K`], ["P = nRT/V", `${M.gasP(G.n, T, V_).toFixed(3)} atm`]]; } },
  cold: { text: "300 K의 질소. 봉우리는 가장 가능성 높은 속력이고, 오른쪽으로 길게 늘어진 꼬리는 아주 빠른 소수의 분자입니다.", facts: () => [["최빈 속력", `${n0(M.vPeak(M.MB.M, 300))} m/s`], ["평균 운동 에너지", `${sci(M.keAvg(300))} J`]] },
  hot: { text: "같은 질소를 가열한 모습. 곡선이 납작해지고 오른쪽으로 이동합니다. 빠른 분자가 더 많아지며, 평균 운동 에너지는 T에 비례합니다.", facts: s => { const T = M.mbT(s.c); return [['T', `${n0(T)} K`], ["최빈 속력", `${n0(M.vPeak(M.MB.M, T))} m/s`], ["평균 운동 에너지", `${sci(M.keAvg(T))} J`]]; } },
  light: { text: "300 K의 헬륨: 질소와 평균 운동 에너지가 같지만, 7배 가벼운 입자가 그 에너지를 가지므로 더 빠릅니다.", facts: () => [["몰 질량", `${M.MB.He} g/mol`], ["최빈 속력", `${n0(M.vPeak(M.MB.He, 300))} m/s`]] },
  ideal: { text: "이상 기체: 모든 압력에서 PV/nRT = 1입니다.", facts: () => [['PV/nRT', '1']] },
  co2: { text: "CO₂: 분극되기 쉽고 분산력이 강합니다. 먼저 인력이 우세해 Z가 감소하고, 높은 압력에서는 분자 자체의 부피가 우세해 Z가 증가합니다.", facts: s => { const p = M.realP(s.c); return [['P', `${n0(p)} atm`], ['PV/nRT', f(M.zAtP(M.REAL.gases.CO2, p), 3)]]; } },
  he: { text: "헬륨: 전자가 두 개이고 인력이 거의 없습니다. 원자의 부피만 드러나므로 Z가 1보다 위에서 꾸준히 증가합니다.", facts: s => { const p = M.realP(s.c); return [['P', `${n0(p)} atm`], ['PV/nRT', f(M.zAtP(M.REAL.gases.He, p), 3)]]; } },
  cation: { text: "물속의 나트륨 이온. 물 분자의 산소가 이온 쪽을 향하고, 각 물 분자의 δ− 쪽이 양이온을 향합니다. 이온–쌍극자 인력입니다.", facts: () => [['ion', 'Na⁺'], ["물이 이쪽으로 향하는 부분은", "O (δ−)"]] },
  anion: { text: "물속의 염화 이온. 이웃한 물 분자마다 수소 하나를 이온 쪽으로 향합니다. δ+ 쪽이 음이온을 향합니다.", facts: () => [['ion', 'Cl⁻'], ["물이 이쪽으로 향하는 부분은", "H (δ+)"]] },
  solvent: { text: `용매. NaCl ${M.EX7mol.toFixed(4)} mol이 들어 있는 용액 ${E7.mL.toFixed(1)} mL의 농도는 ${M.EX7M.toFixed(3)} M입니다.`, facts: () => [['[Na⁺]', `${M.EX7M.toFixed(3)} M`], ['[Cl⁻]', `${M.EX7M.toFixed(3)} M`]] },
  beaker: { text: "이동상은 모세관 현상으로 올라갑니다. 용매 전선은 용매가 어디까지 올라갔는지 보여 줍니다.", facts: s => [['front', `${M.chromFront(s.c).toFixed(2)} cm`]] },
  strip: { text: "고정상: 크로마토그래피 종이이며 극성인 셀룰로스입니다. 연필 기준선은 혼합물을 찍은 위치를 나타냅니다.", facts: () => [['baseline', "용매 높이보다 위"]] },
  spotA: { text: "성분 A: 종이에 덜 강하게 붙잡혀 용매를 따라갑니다.", facts: s => { const fr = M.chromFront(s.c); return [['moved', `${(M.CHROM.spots[0].rf * fr).toFixed(2)} cm`], ['R_f', '0.75']]; } },
  spotB: { text: "성분 B: 종이에 더 강하게 끌려 뒤처집니다.", facts: s => { const fr = M.chromFront(s.c); return [['moved', `${(M.CHROM.spots[1].rf * fr).toFixed(2)} cm`], ['R_f', '0.30']]; } },
  stdA: { text: "자기 줄의 순수한 A: 혼합물의 A 점과 R_f가 같으므로 혼합물에 A가 들어 있습니다.", facts: () => [['R_f', '0.75']] },
  waterlayer: { text: "물: 극성이고 수소 결합을 하며 밀도는 1.00 g/mL입니다. 헥세인과 섞이지 않습니다.", facts: () => [['IMFs', "수소 결합, 쌍극자, 분산력"]] },
  hexane: { text: "헥세인, C₆H₁₄: 비극성이고 밀도는 0.66 g/mL여서 물 위에 뜹니다.", facts: () => [['IMFs', "분산력만"]] },
  iodine: { text: "I₂: 비극성입니다. 헥세인과의 분산 인력은 고체일 때 I₂끼리 가졌던 인력과 비슷하지만, 물과의 분산 인력으로는 물의 수소 결합을 대신할 수 없습니다.", facts: s => [['settled', `${(100 * M.solubU(s.c)).toFixed(0)} %`]] },
  ions: { text: "Na⁺와 Cl⁻: 이온–쌍극자 힘으로 물에 붙잡혀 있습니다. 쌍극자가 없는 헥세인은 이들을 격자에서 끌어내는 데 드는 에너지를 보상할 수 없습니다.", facts: () => [['solvent', 'water']] },
  spectrum: { text: "파장의 로그 눈금으로 나타낸 전자기 스펙트럼. 왼쪽으로 한 칸 갈 때마다 진동수와 광자당 에너지가 10배가 됩니다.", facts: s => { const l = 10 ** M.specLog(s.c); return [['λ', `${sci(l)} m`], ['region', M.region(M.specLog(s.c)).name]]; } },
  wave: { text: "빛과 스펙트럼을 가로지르는 파장(압축된 눈금으로 그림). E = hc/λ.", facts: s => { const l = 10 ** M.specLog(s.c); return [['λ', `${sci(l)} m`], ['ν', `${sci(M.nu(l))} s⁻¹`], ["광자 1개당 E", `${sci(M.Ephoton(l))} J`]]; } },
  molecule: { text: "빛에 반응하는 HCl: 마이크로파는 분자를 회전시키고, 적외선은 결합을 진동시키며, 가시광선과 자외선은 전자를 들뜨게 합니다.", facts: s => [['now', M.region(M.specLog(s.c)).does]] },
  cuvette: { text: `큐벳 속의 용액, 경로 길이 ${BE.b.toFixed(2)} cm. 색이 진할수록 농도가 높고 빛이 더 많이 흡수됩니다.`, facts: s => { const c = M.beerC(s.c); return [['c', `${sci(c)} M`], ['A', M.absorb(c).toFixed(3)]]; } },
  beam: { text: "램프에서 들어가는 빛과 투과되어 나오는 빛. 투과되는 비율은 10^(−A)입니다.", facts: s => { const A = M.absorb(M.beerC(s.c)); return [['A', A.toFixed(3)], ["투과율(%)", `${(100 * M.transmit(A)).toFixed(1)} %`]]; } },
  calib: { text: "표준 용액 다섯 개와 이들을 지나는 직선: A = εbc, 원점을 지나고 기울기가 εb인 직선입니다.", facts: () => [["기울기 εb", `${sci(BE.eps * BE.b)} M⁻¹`], ['standards', `${BE.stds.length}`]] },
  unknown: { text: "미지 시료: 흡광도에서 선까지 가로로, 거기서 아래로 내려가 농도를 읽거나, εb로 나누세요.", facts: () => [['A', BE.unk.toFixed(3)], ['c', `${sci(M.UNKC)} M`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/substances.mjs
