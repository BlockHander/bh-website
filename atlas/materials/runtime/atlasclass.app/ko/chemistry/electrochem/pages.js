// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';
const sup = n => String(n).replace(/[0-9]/g, ch => '⁰¹²³⁴⁵⁶⁷⁸⁹'[ch]);   // plain-text exponent

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sg = (x, n = 1) => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const ts = (x, n = 1) => (x < 0 ? '-' : '+') + Math.abs(x).toFixed(n);
const C = M.CACO3, W = M.WATER;
const eHalf = h => `${h.ion} + ${h.n > 1 ? h.n : ''}e<sup>−</sup> → ${h.metal || h.key}`;

export const PAGES = [
  {
    kicker: "9장", title: "열역학과 전기화학", sub: "반응이 어느 방향으로 진행되는지, 그리고 반응이 할 수 있는 일",
    body: `
      <p class="lede">어떤 반응은 저절로 일어나고 어떤 반응은 그렇지 않습니다. 두 양이 이를 결정합니다. 반응이 열로 내놓는 에너지, 그리고 물질과 에너지가 얼마나 퍼져 나가는가입니다.</p>
      <p>그림에서 아연은 구리 이온에 전자를 줍니다. Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu 반응은 저절로 일어나므로 둘로 나눌 수 있습니다. 한 비커에서는 아연이 전자를 잃고, 다른 비커에서는 구리 이온이 전자를 얻으며, 전자(빨간색)는 그 사이에 도선을 따라 이동하게 됩니다. 전자는 그 과정에서 일을 할 수 있습니다. 전구를 켜거나 휴대폰을 작동시킬 수 있습니다. 전압계는 그 밀어내는 힘인 ${f(M.E_ZNCU)} V를 나타냅니다.</p>
      <p>이 단원에서는 퍼짐인 <b>엔트로피</b>를 측정하고, 이를 엔탈피와 합쳐 과정이 자발적인지 알려 주는 <b>깁스 자유 에너지</b>를 정의합니다. 그다음 자유 에너지를 평형 상수와 연결하고, 표준 상태와 비표준 상태에서의 전지 전압과 연결합니다. 마지막에는 반대로, 저절로는 일어나지 않는 반응을 전류를 흘려 진행시키는 과정을 다룹니다.</p>
    `,
    cam: { target: [ST.cell, 0.9, 0], az: 18, el: 10, dist: 31 }, lit: 'electrons', look: {}, scene: 'cell',
    fig: "아연–구리 갈바니 전지",
  },
  {
    kicker: '9.1', title: "엔트로피", sub: "물질과 에너지가 퍼져 나가는 정도",
    body: `
      <p class="lede"><b>엔트로피</b> <i>S</i>는 계의 물질과 에너지가 얼마나 분산되어 있는지를 나타냅니다. 전체 에너지가 같을 때 입자와 에너지를 배열할 수 있는 방법의 수, 즉 <b>미시 상태</b>의 수로 정해집니다.</p>
      <p>왼쪽 아래의 기체 입자 ${M.NGAS}개를 두 배의 부피로 퍼지게 해 보세요. 각 입자가 있을 수 있는 자리가 두 배가 되므로 배열의 수는 2<sup>${M.NGAS}</sup> = ${M.WAYS.toLocaleString('en-US')}배가 됩니다. ${M.NGAS}개가 모두 한순간에 왼쪽 절반에 다시 모여 있을 확률은 ${M.WAYS.toLocaleString('en-US')}분의 1입니다. 퍼진 배열이 모인 배열보다 압도적으로 많기 때문에 기체는 퍼져 나갑니다.</p>
      <p>엔트로피는 다음과 같을 때 증가합니다.</p>
      <table class="data">
        <tr><th>변화</th><th>이유</th></tr>
        <tr><td>고체 → 액체 → 기체</td><td>입자가 움직일 자유를 얻음: <i>S</i>(s) &lt; <i>S</i>(l) &lt; <i>S</i>(g)</td></tr>
        <tr><td>기체가 팽창함</td><td>퍼져 나갈 부피가 더 커짐</td></tr>
        <tr><td>온도가 오름</td><td>입자의 운동 에너지 분포가 더 넓어짐</td></tr>
        <tr><td>반응에서 기체의 몰수가 늘어남</td><td>기체 입자가 가장 많이 분산되어 있음</td></tr>
      </table>
      <p>따라서 CaCO<sub>3</sub>(s) → CaO(s) + CO<sub>2</sub>(g)는 Δ<i>S</i> &gt; 0이고(고체에서 기체가 생김), N<sub>2</sub>(g) + 3H<sub>2</sub>(g) → 2NH<sub>3</sub>(g)는 Δ<i>S</i> &lt; 0입니다(기체 4 mol이 2 mol이 됨).</p>
    `,
    cam: { target: [ST.spread, -0.1, 0], az: 14, el: 10, dist: 27 }, lit: 'gasfull', look: {}, scene: 'spread',
    fig: "공간이 넓을수록 배열 수가 늘어난다",
  },
  {
    kicker: '9.2', title: "절대 엔트로피와 엔트로피 변화", sub: "ΔS° = ΣS°(생성물) − ΣS°(반응물)",
    body: `
      <p class="lede">0 K의 완전한 결정은 배열이 하나뿐이며 엔트로피가 0입니다. 0 K보다 높은 모든 물질은 J/(mol·K) 단위의 양의 <b>표준 몰 엔트로피</b> <i>S</i>°를 가집니다.</p>
      <p>빨간 점은 물이 따뜻해지는 동안을 따라갑니다. <i>S</i>°는 각 상 안에서는 꾸준히 오르고, 상변화마다 뛰어오릅니다. 녹을 때는 Δ<i>S</i><sub>fus</sub> = Δ<i>H</i><sub>fus</sub>/<i>T</i> = ${(W.Hfus / 1000).toFixed(2)} kJ ÷ ${W.tm.toFixed(0)} K = ${M.dSfus.toFixed(1)} J/(mol·K)만큼, 끓을 때는 ${M.dSvap.toFixed(1)} J/(mol·K)만큼 뜁니다. 끓음은 녹음보다 입자를 훨씬 더 멀리 퍼지게 합니다.</p>
      <p>Δ<i>H</i><sub>f</sub>°와 달리 원소의 <i>S</i>°는 0이 아닙니다. 표를 이용하면 반응의 엔트로피 변화는 생성물에서 반응물을 뺀 값이며, 각각에 계수를 곱합니다.</p>
      <table class="data">
        <tr><th></th><th>N<sub>2</sub>(g)</th><th>H<sub>2</sub>(g)</th><th>NH<sub>3</sub>(g)</th></tr>
        <tr><th><i>S</i>° (J/mol·K)</th><td>${M.S0.N2}</td><td>${M.S0.H2}</td><td>${M.S0.NH3}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta S^\circ &= 2(${M.S0.NH3}) \\ &\quad - [${M.S0.N2} + 3(${M.S0.H2})] \\ &= ${M.SP.toFixed(1)} - ${M.SR.toFixed(1)} \\ &= ${t(M.DS_NH3, 1)}\ \text{J/K}\end{aligned}`)}</div>
      <p>9.1에서 예측한 대로 음수입니다. 기체 4 mol이 2 mol이 되기 때문입니다.</p>
    `,
    cam: { target: [ST.abs + 0.3, -0.45, 0], az: -6, el: 4, dist: 39 }, lit: 'scurve', look: {}, scene: 'abs',
    fig: "물의 엔트로피, 0~600 K",
  },
  {
    kicker: '9.3', title: "깁스 자유 에너지", sub: "ΔG° = ΔH° − TΔS°",
    body: `
      <p class="lede">Δ<i>G</i>° &lt; 0일 때 그 과정은 <b>열역학적으로 자발적</b>이라고 합니다. <b>깁스 자유 에너지</b> 변화는 두 가지 추진력을 함께 나타냅니다.</p>
      <div class="eq">${tex(String.raw`\Delta G^\circ = \Delta H^\circ - T\,\Delta S^\circ`)}</div>
      <p>열을 방출하는 것(Δ<i>H</i>° &lt; 0)과 퍼져 나가는 것(Δ<i>S</i>° &gt; 0)은 모두 Δ<i>G</i>°를 음수로 만듭니다. 온도에 따라 엔트로피 항이 얼마나 크게 작용하는지가 달라집니다.</p>
      <table class="data">
        <tr><th>Δ<i>H</i>°</th><th>Δ<i>S</i>°</th><th>자발적인 조건</th></tr>
        <tr><td>−</td><td>+</td><td>모든 <i>T</i>에서</td></tr>
        <tr><td>+</td><td>−</td><td>어떤 <i>T</i>에서도 아님</td></tr>
        <tr><td>−</td><td>−</td><td>낮은 <i>T</i>에서</td></tr>
        <tr><td>+</td><td>+</td><td>높은 <i>T</i>에서</td></tr>
      </table>
      <p><b>예.</b> 석회암의 분해 반응 CaCO<sub>3</sub>(s) → CaO(s) + CO<sub>2</sub>(g)에서 Δ<i>H</i>° = ${sg(M.DH)} kJ, Δ<i>S</i>° = ${sg(M.DS)} J/K입니다. 먼저 J을 kJ로 바꿉니다. 298 K에서:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta G^\circ &= ${M.DH.toFixed(1)} - (298)(${(M.DS / 1000).toFixed(4)}) \\ &= ${ts(M.dG(298))}\ \text{kJ}\end{aligned}`)}</div><p>양수이므로 298 K에서는 자발적이지 않습니다.</p>
      <p>Δ<i>G</i>° = 0이 되는 온도 <i>T</i> = Δ<i>H</i>°/Δ<i>S</i>° = ${M.TX.toFixed(0)} K보다 높으면 자발적이 됩니다. 이때 Δ<i>H</i>°와 Δ<i>S</i>°는 <i>T</i>에 따라 크게 변하지 않는다고 가정합니다. 그래서 석회 가마는 뜨겁게 가열합니다. Δ<i>G</i>°는 표에서도 구할 수 있습니다. Δ<i>G</i>°<sub>rxn</sub> = ΣΔ<i>G</i><sub>f</sub>°(생성물) − ΣΔ<i>G</i><sub>f</sub>°(반응물).</p>`,
    cam: { target: [ST.gibbs, 0, 0], az: -6, el: 3, dist: 29 }, lit: 'dgline', look: {}, scene: 'gibbs',
    fig: "온도에 따른 ΔG°",
  },
  {
    kicker: '9.4', title: "열역학적 조절과 속도론적 조절", sub: "자발적이라고 해서 빠른 것은 아니다",
    body: `
      <p class="lede">Δ<i>G</i>°는 과정이 일어날 수 있는지를 알려 줄 뿐, 얼마나 빠른지는 알려 주지 않습니다. 자발적이지만 측정할 만한 속도로 일어나지 않는 과정은 <b>속도론적 지배</b>를 받습니다. 활성화 에너지가 너무 높기 때문입니다.</p>
      <p>그림에서 생성물은 반응물보다 아래에 있으므로 Δ<i>G</i>° &lt; 0입니다. 그러나 빨간색 반응물은 우물 속에서 흔들릴 뿐 장벽의 꼭대기에 이르지 못합니다. 이 온도에서는 <i>E</i><sub>a</sub> 이상의 에너지를 가진 충돌이 거의 없기 때문입니다. 촉매가 작용하는 경로(파란색)에서는 장벽이 낮아 반응이 진행됩니다. 촉매는 속도만 바꿉니다. Δ<i>G</i>°와 <i>K</i>는 두 경로에서 같습니다.</p>
      <p><b>예.</b> 다이아몬드가 흑연으로 변하는 반응의 Δ<i>G</i>°는 ${f(M.DIAMOND.dG, 1)} kJ/mol이지만, 다이아몬드는 오래 유지됩니다. 메테인과 산소의 혼합물은 연소가 매우 자발적인데도 불꽃이 활성화 에너지를 공급하기 전까지 몇 년 동안 안정합니다.</p>
      <p>그 반대는 성립하지 않습니다. Δ<i>G</i>° &gt; 0인 과정은 촉매로 진행시킬 수 없습니다. 외부 에너지가 필요합니다(9.7).</p>`,
    cam: { target: [ST.kin, -0.95, 0], az: -6, el: 3, dist: 28 }, lit: 'uncat', look: {}, scene: 'kin',
    fig: "자발적이지만 진행되지 않음",
  },
  {
    kicker: '9.5', title: "자유 에너지와 평형", sub: "ΔG° = −RT ln K",
    body: `
      <p class="lede">반응 혼합물은 <i>G</i>가 최소가 될 때까지 내려갑니다. 그 최소점이 평형 혼합물입니다. 최소점의 위치는 Δ<i>G</i>°가 결정합니다.</p>
      <div class="eq">${tex(String.raw`\Delta G^\circ = -RT \ln K`)}</div>
      <table class="data">
        <tr><th>Δ<i>G</i>°</th><th><i>K</i></th><th>평형에서</th></tr>
        <tr><td>&lt; 0</td><td>&gt; 1</td><td>대부분 생성물</td></tr>
        <tr><td>= 0</td><td>= 1</td><td>비슷한 양</td></tr>
        <tr><td>&gt; 0</td><td>&lt; 1</td><td>대부분 반응물</td></tr>
      </table>
      <p>그림에서 A ⇌ B의 Δ<i>G</i>°를 바꾸면 최소점(검은색)이 A만 있는 상태와 B만 있는 상태 사이를 오갑니다. 298 K에서 <i>RT</i> = ${(M.RT / 1000).toFixed(2)} kJ/mol이므로, Δ<i>G</i>°가 ${(M.RT * Math.LN10 / 1000).toFixed(1)} kJ/mol 변할 때마다 <i>K</i>는 10배씩 변합니다. Δ<i>G</i>°가 몇 kJ이면 <i>K</i>는 1에 가깝고, 수십 kJ이면 <i>K</i>는 1에서 크게 벗어납니다.</p>
      <p><b>예.</b> N<sub>2</sub>O<sub>4</sub>(g) ⇌ 2NO<sub>2</sub>(g), Δ<i>G</i>° = ${sg(M.N2O4.dG)} kJ/mol. <i>R</i>의 단위가 J이므로 Δ<i>G</i>°도 J로 바꿔야 합니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K &= e^{-\Delta G^\circ/RT} = e^{-${(M.N2O4.dG * 1000).toFixed(0)}/(8.314)(298)} \\ &= ${M.K_N2O4.toFixed(3)}\end{aligned}`)}</div>
      <p>Δ<i>G</i>°는 <i>K</i>를 정하고, Δ<i>G</i>(도 기호 없음)는 혼합물이 지금 어디에 있는지에 따라 달라집니다. <i>Q</i> &lt; <i>K</i>이면 Δ<i>G</i> &lt; 0이므로 정반응이 진행됩니다. 평형에서는 <i>Q</i> = <i>K</i>이고 Δ<i>G</i> = 0입니다.</p>`,
    cam: { target: [ST.equil, -0.9, 0], az: -6, el: 3, dist: 35 }, lit: 'gcurve', look: {}, scene: 'equil',
    fig: "G가 최소일 때가 평형이다",
  },
  {
    kicker: '9.6', title: "용해의 자유 에너지", sub: "어떤 염은 녹고 어떤 염은 녹지 않는 이유",
    body: `
      <p class="lede">용해도 다른 과정과 같습니다. Δ<i>G</i>° &lt; 0일 때 자발적이며, 엔탈피와 엔트로피가 모두 영향을 줍니다.</p>
      <p><b>엔탈피.</b> 결정 격자에서 이온을 떼어 내고 물 분자를 서로 떨어뜨리는 데는 에너지가 듭니다. 물 분자가 각 이온 둘레에 모이면(이온–쌍극자 인력) 에너지가 방출됩니다. 두 크기가 비슷하므로 용해 Δ<i>H</i>°는 작을 수 있고 부호도 어느 쪽이든 될 수 있어 예측하기 어렵습니다.</p>
      <p><b>엔트로피.</b> 이온이 질서 정연한 결정을 떠나 용액 전체로 퍼지면 엔트로피가 증가합니다. 그러나 각 이온이 물 분자의 껍질을 붙잡아 두므로 엔트로피가 감소하며, 작고 전하가 큰 이온일수록 더 크게 감소합니다. 따라서 알짜 Δ<i>S</i>°도 부호가 어느 쪽이든 될 수 있습니다.</p>
      <p><b>예.</b> NaCl(s) → Na<sup>+</sup>(aq) + Cl<sup>−</sup>(aq):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta G^\circ &= ${ts(M.NACL.dH)} - (298)(${(M.NACL.dS / 1000).toFixed(4)}) \\ &= ${ts(M.NACL.dH)} - ${M.NACL_TDS.toFixed(1)} = ${ts(M.NACL_DG)}\ \text{kJ}\end{aligned}`)}</div>
      <p>소금의 용해는 약간 흡열이지만, 엔트로피 증가 덕분에 자발적입니다. 그림의 용액은 포화 상태입니다. 이온이 격자를 떠나는 속도와 돌아오는 속도가 같습니다.</p>`,
    cam: { target: [ST.diss, 0.0, 0], az: 18, el: 12, dist: 26 }, lit: 'hydrated', look: {}, scene: 'diss',
    fig: "물에 녹는 염",
  },
  {
    kicker: '9.7', title: "짝지어진 반응", sub: "자발적인 반응이 비자발적인 반응을 진행시킬 수 있다",
    body: `
      <p class="lede">Δ<i>G</i>° &gt; 0인 반응도 공통 중간체를 통해 Δ<i>G</i>°가 더 큰 음수인 반응과 짝지으면 진행시킬 수 있습니다. 더해지는 반응들의 자유 에너지는 그대로 더해집니다.</p>
      <p>구리는 Cu<sub>2</sub>S에서 얻을 수 있지만, 가열만으로는 얻을 수 없습니다.</p>
      <table class="data">
        <tr><th>반응</th><th>Δ<i>G</i>° (kJ)</th></tr>
        <tr><td>Cu<sub>2</sub>S(s) → 2Cu(s) + S(s)</td><td>${sg(M.COUPLE.up)}</td></tr>
        <tr><td>S(s) + O<sub>2</sub>(g) → SO<sub>2</sub>(g)</td><td>${sg(M.COUPLE.down)}</td></tr>
        <tr><th>Cu<sub>2</sub>S(s) + O<sub>2</sub>(g) → 2Cu(s) + SO<sub>2</sub>(g)</th><th>${sg(M.COUPLE_NET)}</th></tr>
      </table>
      <p>첫 단계에서 만들어져 둘째 단계에서 쓰이는 황이 공통 중간체이며, 두 반응을 더하면 소거됩니다. 전체 반응은 자발적입니다. <i>K</i> = <i>e</i><sup>−Δ<i>G</i>°/<i>RT</i></sup>이므로 Δ<i>G</i>° 값을 더하면 <i>K</i> 값은 곱해집니다.</p>
      <p>살아 있는 세포도 같은 방식으로 반응을 짝짓습니다. 글루탐산에서 글루타민을 만드는 반응(Δ<i>G</i>° ≈ ${sg(M.ATP.glu)} kJ/mol)은 ATP 가수분해(${sg(M.ATP.atp)})와 짝지어져 전체로는 ${sg(M.ATP.glu + M.ATP.atp)}가 됩니다. 외부 에너지원도 비자발적인 과정을 진행시킬 수 있습니다. 광합성의 빛, 전기분해의 전류가 그 예입니다(9.11).</p>`,
    cam: { target: [ST.couple, -1.2, 0], az: -6, el: 3, dist: 28 }, lit: 'downhill', look: {}, scene: 'couple',
    fig: "오르막을 내리막이 감당한다",
  },
  {
    kicker: '9.8', title: "갈바니 전지와 전해 전지", sub: "둘로 나뉜 산화·환원 반응",
    body: `
      <p class="lede">전기화학 전지에서는 산화와 환원이 서로 다른 전극에서 일어나고, 전자는 도선을 통해 두 전극 사이를 이동합니다.</p>
      <p><b>산화</b>(전자를 잃음)는 <b>산화 전극</b>에서, <b>환원</b>(전자를 얻음)은 <b>환원 전극</b>에서 일어납니다. 외부 도선에서 전자는 항상 산화 전극에서 환원 전극으로 흐릅니다.</p>
      <p>이 <b>갈바니</b>(볼타) 전지에서는 반응이 자발적이므로 저절로 진행되며 전기적 일을 합니다.</p>
      <table class="data">
        <tr><td>산화 전극(아연)</td><td>Zn(s) → Zn<sup>2+</sup>(aq) + 2e<sup>−</sup></td><td>전극의 질량이 줄어듭니다</td></tr>
        <tr><td>환원 전극(구리)</td><td>Cu<sup>2+</sup>(aq) + 2e<sup>−</sup> → Cu(s)</td><td>구리가 석출되고 푸른색이 옅어집니다</td></tr>
      </table>
      <p><b>염다리</b>가 없으면 전하가 쌓여(산화 전극 비커에는 양이온이 많아지고 환원 전극 비커에는 부족해져) 전류가 곧바로 멈춥니다. 염다리의 이온이 이동해 이를 균형 있게 합니다. 음이온(NO<sub>3</sub><sup>−</sup>)은 산화 전극 쪽으로, 양이온(K<sup>+</sup>)은 환원 전극 쪽으로 이동합니다.</p>
      <p><b>전기분해</b> 전지에서는 외부 전원이 비자발적인 반응을 강제로 진행시킵니다(9.11). 이름의 의미는 그대로여서 산화는 산화 전극에서 일어나지만, 부호는 뒤바뀝니다. 갈바니 전지에서 산화 전극은 (−)극이고, 전기분해 전지에서는 전원의 (+)단자에 연결됩니다.</p>`,
    cam: { target: [ST.cell, 0.8, 0], az: 8, el: 8, dist: 30 }, lit: 'anode', look: {}, scene: 'cell',
    fig: "여기서는 산화, 저기서는 환원",
  },
  {
    kicker: '9.9', title: "전지 전위와 자유 에너지", sub: "ΔG° = −nFE°",
    body: `
      <p class="lede">전지의 표준 전위는 환원 전극의 반쪽 반응이 전자를 끌어당기는 세기에서 산화 전극의 반쪽 반응이 끌어당기는 세기를 뺀 값입니다.</p>
      <div class="eq">${tex(String.raw`E^\circ_\text{cell} = E^\circ_\text{cathode} - E^\circ_\text{anode}`)}</div>
      <p>두 값은 모두 표준 <b>환원</b> 전위표에서 가져옵니다. 위쪽에 있는 것이 환원되고, 아래쪽이 산화 전극이 되어 그 반쪽 반응은 거꾸로 진행됩니다. 반쪽 반응에 계수를 곱해도 전위는 곱하지 않습니다. 전위는 물질의 고유한 성질이지 물질의 양에 따라 달라지지 않기 때문입니다.</p>
      <p><i>E</i>°<sub>cell</sub>이 양수이면 자발적인 반응, 즉 갈바니 전지입니다.</p>
      <div class="eq">${tex(String.raw`\Delta G^\circ = -nFE^\circ`)}</div>
      <p>여기서 <i>n</i>은 이동한 전자의 몰수이고, <i>F</i> = ${M.F.toLocaleString('en-US')} C/mol e<sup>−</sup>는 전자 1몰의 전하량입니다.</p>
      <p><b>예.</b> Zn | Cu: <i>E</i>° = ${f(M.half('Cu').E)} − (${f(M.half('Zn').E)}) = ${f(M.E_ZNCU)} V, <i>n</i> = 2.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta G^\circ &= -(2)(${M.F})(${f(M.E_ZNCU)}) \\ &= ${t(M.DG_ZNCU * 1000, 0)}\ \text{J} = ${t(M.DG_ZNCU, 0)}\ \text{kJ}\end{aligned}`)}</div>
      <table class="data">
        <tr><th><i>E</i>°</th><th>Δ<i>G</i>°</th><th><i>K</i></th><th>전지</th></tr>
        <tr><td>&gt; 0</td><td>&lt; 0</td><td>&gt; 1</td><td>갈바니</td></tr>
        <tr><td>&lt; 0</td><td>&gt; 0</td><td>&lt; 1</td><td>전원 필요: 전기분해</td></tr>
      </table>`,
    cam: { target: [ST.ladder + 0.2, -0.45, 0], az: -6, el: 3, dist: 30 }, lit: 'ecell', look: {}, scene: 'ladder',
    fig: "표준 환원 전위",
  },
  {
    kicker: '9.10', title: "비표준 조건에서의 전지 전위", sub: "전지가 방전된다",
    body: `
      <p class="lede"><i>E</i>°는 1 M, 1 atm에서의 전위입니다. 이 조건에서 벗어나면 전지 전위는 반응 지수에 따라 달라지며, 이를 <b>네른스트 식</b>으로 나타냅니다.</p>
      <div class="eq">${tex(String.raw`E = E^\circ - \frac{RT}{nF}\ln Q`)}</div>
      <p>Zn + Cu<sup>2+</sup> → Zn<sup>2+</sup> + Cu에서 <i>Q</i> = [Zn<sup>2+</sup>]/[Cu<sup>2+</sup>]입니다. 르 샤틀리에 원리로 생각해 보세요. 반응물이 많으면(<i>Q</i> &lt; 1) 반응이 더 세게 밀어 <i>E</i> &gt; <i>E</i>°이고, 생성물이 많으면(<i>Q</i> &gt; 1) <i>E</i> &lt; <i>E</i>°입니다.</p>
      <p><b>예제.</b> [Zn<sup>2+</sup>] = ${M.NEX.zn.toFixed(2)} M, [Cu<sup>2+</sup>] = ${M.NEX.cu.toFixed(1)} M이므로 <i>Q</i> = ${M.NEX.zn / M.NEX.cu}입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= ${f(M.E_ZNCU)} - \frac{(8.314)(298)}{(2)(${M.F})}\ln ${M.NEX.zn / M.NEX.cu} \\ &= ${f(M.E_NEX, 3)}\ \text{V}\end{aligned}`)}</div>
      <p>전지가 작동하면 Zn<sup>2+</sup>은 쌓이고 Cu<sup>2+</sup>은 줄어들어 <i>Q</i>는 커지고 <i>E</i>는 작아집니다. 빨간 점은 [Zn<sup>2+</sup>] = ${M.NERNST.zn0} M에서 시작하는 전지를 따라갑니다. <i>Q</i>가 <i>K</i>에 이르면 <i>E</i> = 0, Δ<i>G</i> = 0이 되어 전지는 평형에 도달합니다. 즉 방전된 전지입니다.</p>
      <p><b>농도차 전지</b>는 양쪽에 같은 반쪽 반응이 있어 <i>E</i>° = 0이지만, 농도가 다르면 전압이 생깁니다. 묽은 쪽이 산화 전극입니다. 그곳에서 산화가 일어나 이온이 더 진해지고, 두 농도가 같아질 때까지 전지가 작동합니다.</p>
    `,
    cam: { target: [ST.nernst - 0.4, -0.2, 0], az: -6, el: 3, dist: 29 }, lit: 'nline', look: {}, scene: 'nernst',
    fig: "Q가 K에 가까워질수록 E가 감소한다",
  },
  {
    kicker: '9.11', title: "전기분해와 패러데이 법칙", sub: "전류계와 시계로 전자 수 세기",
    body: `
      <p class="lede"><b>전기분해</b>에서는 외부 전원이 반응과 반대 방향으로 전자를 밀어 넣어 Δ<i>G</i>° &gt; 0인 반응을 일으킵니다. 전원은 적어도 <i>E</i>°<sub>cell</sub>의 크기만큼은 공급해야 하며, 실제로는 그보다 더 필요합니다.</p>
      <p>그림에서 전지는 왼쪽 전극인 산화 전극에서 전자를 끌어내는데, 여기서 구리가 Cu<sup>2+</sup>로 산화됩니다. 전자는 오른쪽 전극인 환원 전극으로 밀려 들어가고, 여기서 Cu<sup>2+</sup>이 환원되어 석출됩니다. 구리 정련과 전기 도금이 이렇게 이루어집니다.</p>
      <p>전하량은 전류와 시간의 곱, <i>q</i> = <i>It</i>이며, 전자 1 mol은 <i>F</i> 쿨롱의 전하를 띱니다. 그러면 반쪽 반응의 계수가 전자의 몰수를 생성물의 몰수로 바꿔 줍니다.</p>
      <p><b>예제.</b> Cu<sup>2+</sup>(aq)에 ${M.CU.I.toFixed(2)} A를 ${M.CU.min.toFixed(1)}분 동안 흘립니다. 시간을 초로 나타내면:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q &= (${M.CU.I.toFixed(2)})(${M.CU.min * 60}) = ${M.CU_Q}\ \text{C} \\ n_{e^-} &= ${M.CU_Q}/${M.F} = ${M.CU_MOLE.toFixed(4)}\ \text{mol} \\ n_\text{Cu} &= ${M.CU_MOLE.toFixed(4)}/2 = ${(M.CU_MOLE / 2).toFixed(4)}\ \text{mol} \\ m &= (${(M.CU_MOLE / 2).toFixed(4)})(${M.CU.M}) = ${M.CU_MASS.toFixed(2)}\ \text{g}\end{aligned}`)}</div>
      <p>Cu<sup>2+</sup> 하나당 전자는 2개이고, Ag<sup>+</sup> 하나당 1개입니다. 같은 전류로 은은 구리보다 2배 많은 몰수가 석출됩니다.</p>
    `,
    cam: { target: [ST.electro, 0.9, 0], az: 10, el: 8, dist: 26 }, lit: 'ecath', look: {}, scene: 'electro',
    fig: "전해 전지",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  anode: { text: "아연 산화 전극. 아연 원자는 전자 2개씩을 내놓고 Zn²⁺ 이온이 되어 떠나므로, 전극의 질량은 서서히 줄고 [Zn²⁺]는 증가합니다.", facts: () => [['half-reaction', "Zn → Zn²⁺ + 2e⁻"], ["E° (환원 기준)", `${f(M.half('Zn').E)} V`], ['sign', "음극"]] },
  cathode: { text: "구리 환원 전극. 용액 속 Cu²⁺ 이온이 전자 2개씩을 받아 구리 금속으로 석출됩니다. 전극의 질량은 늘고 푸른 용액은 옅어집니다.", facts: () => [['half-reaction', "Cu²⁺ + 2e⁻ → Cu"], ['E°', `${f(M.half('Cu').E)} V`], ['sign', "양극"]] },
  electrons: { text: "전자는 방출되는 아연에서 나와 도선과 계기를 지나, 전자를 받는 구리로 이동합니다. 용액에서 전하를 나르는 것은 전자가 아니라 이온입니다.", facts: () => [['direction', "산화 전극 → 환원 전극"], ["Zn 원자 하나당", "2 e⁻"]] },
  meter: { text: "전압계는 전지 전위를 나타냅니다. 25 °C의 1 M 용액에서는 표준 전위를 나타냅니다.", facts: () => [['E°cell', `${f(M.E_ZNCU)} V`], ["ΔG° = −nFE°", `${f(M.DG_ZNCU, 0)} kJ`]] },
  bridge: { text: "KNO₃ 용액이 든 관. 이 관의 이온이 두 비커를 전기적으로 중성으로 유지합니다. NO₃⁻은 Zn²⁺이 생성되는 산화 전극 쪽으로, K⁺은 Cu²⁺이 소모되는 환원 전극 쪽으로 이동합니다.", facts: () => [["음이온 →", 'anode'], ["양이온 →", 'cathode']] },
  solid: { text: "고체에서는 각 입자가 격자 속 고정된 자리를 중심으로 진동합니다. 배열 수가 적어 엔트로피가 낮습니다.", facts: () => [['entropy', 'lowest']] },
  liquid: { text: "액체의 입자는 고체만큼 가깝지만 서로 미끄러져 지나갈 수 있어, 가능한 배열이 훨씬 많습니다.", facts: () => [['entropy', "고체보다 높음"]] },
  gashalf: { text: `기체 입자 ${M.NGAS}개가 벽에 의해 상자의 절반에 갇혀 있습니다.`, facts: () => [['particles', `${M.NGAS}`], ['volume', 'V']] },
  gasfull: { text: `같은 입자 ${M.NGAS}개가 두 배의 부피에 있습니다. 각 입자의 공간이 두 배가 되므로 배열 수는 2${sup(M.NGAS)}배가 되어 엔트로피가 더 높습니다.`, facts: () => [['volume', '2V'], ["배열 수 ×", M.WAYS.toLocaleString('en-US')], ["모두 왼쪽에", `${M.WAYS.toLocaleString('en-US')}분의 1`]] },
  scurve: { text: "0 K부터의 물의 표준 몰 엔트로피. 각 상 안에서는 증가하고, 273 K와 373 K에서 급등합니다. (얼음 구간은 직선으로 그렸으며, 실제 곡선은 더 완만하게 시작합니다.)", facts: s => { const T = M.absT(s.c); return [['T', `${T.toFixed(0)} K`], ['phase', M.phase(T)], ['S°', `${M.Sw(T).toFixed(1)} J/(mol·K)`]]; } },
  dsbars: { text: "N₂ + 3H₂ → 2NH₃에서 계수를 포함한 양쪽의 전체 표준 엔트로피. 생성물 쪽이 더 작으므로 ΔS°는 음수입니다.", facts: () => [["ΣS° 반응물", `${M.SR.toFixed(1)} J/K`], ["ΣS° 생성물", `${M.SP.toFixed(1)} J/K`], ['ΔS°', `${f(M.DS_NH3, 1)} J/K`]] },
  dgline: { text: "석회암 분해에 대한 ΔG° = ΔH° − TΔS°. 흡열 반응이지만 엔트로피가 이끕니다. 교차 온도보다 높을 때만 자발적입니다.", facts: s => { const T = M.gibbsT(s.c), g = M.dG(T); return [['T', `${T.toFixed(0)} K`], ['ΔG°', `${f(g, 1)} kJ`], ['favoured', g < 0 ? 'yes' : 'no'], ['crossover', `${M.TX.toFixed(0)} K`]]; } },
  cases: { text: "나머지 세 가지 부호 경우를 (ΔH°, ΔS°)로 표시했습니다. (−, +)는 모든 T에서 자발적이고, (+, −)는 어떤 T에서도 자발적이지 않으며, (−, −)는 교차 온도보다 낮을 때만 자발적입니다.", facts: () => [["각 직선의 기울기", '−ΔS°'], ["T = 0에서의 값", 'ΔH°']] },
  uncat: { text: "반응 자체의 경로. 생성물의 자유 에너지가 더 낮지만 장벽이 높아, 반응물은 우물 속에서 흔들리기만 할 뿐 거의 넘어가지 못합니다. 이 반응은 속도론적 제어를 받습니다.", facts: () => [['ΔG°', '< 0'], ['Eₐ', 'large'], ['rate', "측정할 수 없을 만큼 느림"]] },
  cat: { text: "촉매가 있는 경로. 장벽이 낮아 입자가 자주 넘어갑니다. 시작과 끝은 같으므로 ΔG°와 K는 변하지 않습니다.", facts: () => [['ΔG°', 'unchanged'], ['Eₐ', 'lower'], ['rate', 'faster']] },
  gcurve: { text: "모두 A인 상태(왼쪽)에서 모두 B인 상태(오른쪽)까지, A와 B 혼합물의 자유 에너지. 섞이면 G가 낮아지므로 곡선은 양 끝 사이에서 최솟값을 가지며, 이것이 평형 혼합물입니다.", facts: s => { const g = M.eqG(s.c); return [['ΔG°', `${f(g, 1)} kJ/mol`], ['K', M.Kof(g).toPrecision(3)], ["평형에서 B의 비율", M.xiEq(g).toFixed(3)]]; } },
  klink: { text: "298 K에서 log K에 대한 ΔG°. K = 1, ΔG° = 0을 지나는 직선입니다. ΔG°가 음수이면 K는 1보다 큽니다.", facts: s => { const g = M.eqG(s.c); return [['ΔG°', `${f(g, 1)} kJ/mol`], ["log K", f(Math.log10(M.Kof(g)), 2)]]; } },
  lattice: { text: "격자 속의 Na⁺와 Cl⁻. 각 이온은 반대 이온 여섯 개로 둘러싸여 있습니다. 이온을 끄집어내려면 에너지가 듭니다.", facts: () => [['lattice', "끊으려면 열을 흡수함"]] },
  hydrated: { text: "격자를 떠나 물 껍질에 싸인 이온. O 쪽은 Na⁺를, H 쪽은 Cl⁻를 향합니다. 껍질이 만들어질 때 에너지가 방출되지만 물은 더 질서 있게 배열됩니다.", facts: () => [["ΔH°soln (NaCl)", `${sg(M.NACL.dH)} kJ/mol`], ["298 K에서의 TΔS°", `${sg(M.NACL_TDS)} kJ/mol`], ['ΔG°soln', `${sg(M.NACL_DG)} kJ/mol`]] },
  water: { text: "극성인 물 분자. 부분적으로 음전하를 띤 O 하나와 부분적으로 양전하를 띤 H 두 개로 이루어져 있습니다.", facts: () => [] },
  uphill: { text: "Cu₂S → 2Cu + S. 자유 에너지가 올라가는 반응으로, 단독으로는 자발적이지 않습니다.", facts: () => [['ΔG°', `${sg(M.COUPLE.up)} kJ`]] },
  downhill: { text: "S + O₂ → SO₂. 가파르게 내려가는 반응입니다. 첫 단계에서 생긴 황을 소모하므로 두 단계가 서로 연결됩니다.", facts: () => [['ΔG°', `${sg(M.COUPLE.down)} kJ`]] },
  net: { text: "두 단계의 합. 중간체 S는 소거되며, ΔG°는 두 ΔG° 값의 합입니다.", facts: () => [["ΔG° 합계", `${sg(M.COUPLE_NET)} kJ`], ['favoured', 'yes']] },
  ladder: { text: "표준 환원 전위로, 반쪽 반응을 환원 형태로 나타냈습니다. 값이 높을수록 왼쪽의 산화제가 강하고, 낮을수록 오른쪽의 환원제가 강합니다. 2H⁺/H₂가 0의 기준입니다.", facts: () => M.HALF.map(h => [eHalf(h).replace(/<[^>]+>/g, ''), `${f(h.E)} V`]).map(([a, b]) => [a.replace('e−', 'e⁻'), b]) },
  ecell: { text: "두 단에서 만든 전지. 높은 쪽이 환원되고(환원 전극), 낮은 쪽이 산화됩니다(산화 전극). E°cell은 둘 사이의 높이 차이이며, 갈바니 전지에서는 항상 양수입니다.", facts: s => { const L = M.ladderAt(s.c), [a, c] = M.PAIRS[L.k]; return [["산화 전극 | 환원 전극", `${a} | ${c}`], ['E°cell', `${f(M.Ecell(a, c))} V`], ['n', `${M.nOf(a, c)}`], ['ΔG°', `${f(M.dGcell(a, c), 0)} kJ`]]; } },
  nline: { text: "아연–구리 전지의 네른스트 식을 log Q에 대해 나타냈습니다. Q = 1에서 E = E°이고, Q가 10배 커질 때마다 E는 0.030 V씩 감소하여 Q = K에서 0이 됩니다.", facts: s => { const x = M.nernstLogQ(s.c), k = M.nernstConc(x); return [["log Q", f(x, 1)], ['[Cu²⁺]', `${k.cu.toPrecision(2)} M`], ['E', `${f(M.E_nernst(x), 3)} V`]]; } },
  ebath: { text: "황산 구리(II) 용액. Cu²⁺ 이온은 음극인 환원 전극으로, SO₄²⁻ 이온은 양극인 산화 전극으로 이동합니다.", facts: () => [['ions', "Cu²⁺, SO₄²⁻"]] },
  eanode: { text: "+ 단자에 연결된 산화 전극. 구리 원자가 산화되어 녹아 나가므로 전극이 얇아집니다.", facts: () => [['half-reaction', "Cu → Cu²⁺ + 2e⁻"]] },
  ecath: { text: "− 단자에 연결된 환원 전극. Cu²⁺ 이온이 전자를 받아 구리로 석출되므로 전극이 두꺼워집니다.", facts: s => { const tm = M.plateMin(s.c), m = M.CU.I * tm * 60 / M.F / 2 * M.CU.M; return [['time', `${tm.toFixed(1)} min`], ['charge', `${(M.CU.I * tm * 60).toFixed(0)} C`], ["구리가 도금됨", `${m.toFixed(3)} g`]]; } },
  ewire: { text: "전지는 반응이 저절로 밀어내는 방향과 반대로, 전자를 산화 전극에서 퍼내 환원 전극으로 밀어 넣습니다.", facts: () => [['current', `${M.CU.I.toFixed(2)} A`], ['F', `${M.F} C/mol e⁻`]] },
  battery: { text: "외부 전원. 자발적이지 않은 반응을 일으키려면 E°cell의 크기보다 더 많이 공급해야 합니다.", facts: () => [['current', `${M.CU.I.toFixed(2)} A`]] },
};
