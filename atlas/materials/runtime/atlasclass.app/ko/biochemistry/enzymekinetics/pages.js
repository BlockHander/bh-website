// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, LIVE } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const sci = x => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return e === 0 ? `${+m.toFixed(1)}` : `${+m.toFixed(1)} × 10<sup>${e}</sup>`; };
const B = M.BAR, K = M.MM;
const ddG = B.uncat - B.cat, up = M.speedup(ddG);
const S4 = 4 * K.Km, v4 = M.v(S4);
const alphaI = 1 + 10 / M.KI;                       // [I] = 10 µM against Ki = 10 µM: α = 2
const kmApp = alphaI * K.Km;

export const PAGES = [
  {
    kicker: "3장", title: "효소", sub: "얼마나 빠른지, 그리고 어떻게 늦추는지",
    body: `
      <p class="lede">세포 안의 거의 모든 반응은 효소가 촉매합니다. 효소가 없으면 대부분 몇 년이 걸리고, 있으면 밀리초에 끝납니다.</p>
      <p>그림은 한 반응의 자유 에너지를 기질(S)에서 생성물(P)까지 따라갑니다. 회색은 효소가 없는 경로이고, 빨간색은 효소가 있는 경로입니다. 둘 다 같은 수준에서 시작해 같은 수준에서 끝납니다. 효소는 반응이 얼마나 빨리 가는지를 바꿀 뿐, 얼마나 멀리 가는지는 바꾸지 않습니다.</p>
      <p>이 단원은 효소가 장벽을 어떻게 낮추는지를 묻고, 그 결과를 측정합니다. <b>미하엘리스-멘텐 식</b>은 속도가 기질 농도에 따라 어떻게 달라지는지를 기술하며, 모든 효소를 특징짓는 두 상수 <i>K</i><sub>m</sub>과 <i>V</i><sub>max</sub>를 씁니다. 다른 방식으로 그리면 이 상수들은 많은 약물을 포함한 <b>저해제</b>가 어떻게 작용하는지를 드러냅니다. 단원은 이 단순한 식을 따르지 않는 효소, 즉 대사 경로를 조절하는 <b>알로스테릭</b> 효소로 끝납니다.</p>`,
    cam: { target: [ST.barrier, 1.2, 0], az: 0, el: 4, dist: 40 }, lit: 'cat', look: {}, scene: 'barrier',
    fig: "장벽을 넘는 두 경로",
  },
  {
    kicker: '3.1', title: "장벽 낮추기", sub: "전이 상태와 결합하기",
    body: `
      <p class="lede">반응 속도는 장벽의 높이, 즉 활성화 에너지 Δ<i>G</i><sup>‡</sup>에 달려 있습니다. 효소는 기질보다 전이 상태와 더 단단히 결합하여 이를 낮춥니다.</p>
      <p>속도 상수는 장벽에 대해 지수적으로 줄어들므로, ${M.T} K에서 장벽을 ${f1(M.perTenfold)} kJ/mol 없앨 때마다 반응이 10배 빨라집니다.</p>
      <div class="eq">${tex(String.raw`\frac{k_\text{cat}}{k_\text{uncat}} = e^{\Delta\Delta G^\ddagger/RT}, \qquad RT = ${f2(M.RT)}\ \text{kJ/mol}`)}</div>
      <p><b>풀이 예제.</b> 그림에서 효소는 장벽을 ${B.uncat}에서 ${B.cat} kJ/mol로, ${ddG} kJ/mol 낮춥니다. 속도는 <i>e</i><sup>${ddG}/${f2(M.RT)}</sup> ≈ ${sci(up)}배가 됩니다. 실제 효소는 반응을 10<sup>6</sup>배에서 10<sup>17</sup>배까지 빠르게 합니다.</p>
      <p>전체 Δ<i>G</i>(여기서는 ${B.dG} kJ/mol)는 변하지 않으므로 평형도 변하지 않습니다. 효소는 정반응과 역반응을 같은 배수로 빠르게 합니다.</p>
      <p>활성 부위가 이를 해내는 방식은 다음과 같습니다.</p>
      <ul>
        <li><b>결합 에너지.</b> 기질과의 많은 약한 상호작용은 전이 상태에서만 완전히 이루어져, 뒤틀림의 대가를 치르고 반응하는 기를 알맞은 자리에 붙잡아 둡니다.</li>
        <li><b>산-염기 촉매.</b> 히스티딘 같은 곁사슬이 양성자를 주거나 받습니다.</li>
        <li><b>공유 촉매.</b> 곁사슬이 기질과 짧게 지속되는 공유 결합을 만듭니다. 키모트립신에서는 Ser195가 펩타이드 결합을 공격하며, 이 결합은 His57과 Asp102로 반응성이 높아집니다. 이것이 <b>촉매 삼조</b>입니다.</li>
        <li><b>금속 이온</b>은 기질의 방향을 맞추고 전하를 안정화합니다.</li>
      </ul>`,
    cam: { target: [ST.barrier, 1.2, 0], az: 0, el: 4, dist: 40 }, lit: 'ea', look: {}, scene: 'barrier',
    fig: "더 낮은 활성화 에너지",
  },
  {
    kicker: '3.2', title: "미하엘리스-멘텐 반응 속도론", sub: "기질에 따른 반응 속도",
    body: `
      <p class="lede">효소는 기질과 결합한 뒤 변환합니다. E + S ⇌ ES → E + P. [S]가 오르면 더 많은 효소가 바빠지고, 모두 바빠지면 속도가 더는 오르지 않습니다.</p>
      <div class="eq">${tex(String.raw`v_0 = \frac{V_\text{max}[\mathrm{S}]}{K_m + [\mathrm{S}]}`)}</div>
      <p><i>v</i><sub>0</sub>는 생성물이 많이 쌓이기 전에 측정한 <b>초기 속도</b>입니다. <b><i>V</i><sub>max</sub></b>는 효소 분자가 모두 차 있을 때의 속도입니다. <b><i>K</i><sub>m</sub></b>, 즉 미하엘리스 상수는 <i>V</i><sub>max</sub>의 절반이 되는 기질 농도입니다. [S] = <i>K</i><sub>m</sub>이면 <i>v</i><sub>0</sub> = <i>V</i><sub>max</sub>/2입니다.</p>
      <p>이 식은 <b>정상 상태 가정</b>에 바탕을 둡니다. [ES]는 생기는 만큼 빠르게 분해되므로 일정하게 유지됩니다. 그러면 <i>K</i><sub>m</sub> = (<i>k</i><sub>−1</sub> + <i>k</i><sub>2</sub>)/<i>k</i><sub>1</sub>입니다. <i>k</i><sub>2</sub>가 <i>k</i><sub>−1</sub>보다 훨씬 작으면 <i>K</i><sub>m</sub>은 ES의 해리 상수에 가까워지며 <i>K</i><sub>m</sub>이 낮다는 것은 단단한 결합을 뜻합니다. 일반적으로는 순수한 친화도가 아닙니다.</p>
      <ul>
        <li>[S]가 <i>K</i><sub>m</sub>보다 훨씬 작으면 속도는 [S]에 거의 비례합니다(1차).</li>
        <li>[S]가 <i>K</i><sub>m</sub>보다 훨씬 크면 [S]와 상관없이 속도는 거의 <i>V</i><sub>max</sub>입니다(0차).</li>
      </ul>
      <p><b>풀이 예제.</b> 그림의 효소(가상)는 <i>K</i><sub>m</sub> = ${K.Km} µM, <i>V</i><sub>max</sub> = ${K.Vmax} µM/s입니다. <i>K</i><sub>m</sub>의 4배인 [S] = ${S4} µM에서 <i>v</i><sub>0</sub> = ${K.Vmax} × ${S4}/(${K.Km} + ${S4}) = ${f1(v4)} µM/s로, <i>V</i><sub>max</sub>의 ${Math.round(v4 / K.Vmax * 100)}%입니다.</p>`,
    cam: { target: [ST.mm, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'km', look: {}, scene: 'mm',
    fig: "미하엘리스-멘텐 곡선",
  },
  {
    kicker: '3.3', title: "회전수와 효율", sub: "kcat과 kcat/Km",
    body: `
      <p class="lede"><i>V</i><sub>max</sub>는 효소가 얼마나 있는지에 따라 달라집니다. 이를 나누어 없애면 효소 자체의 성질을 얻습니다. 활성 부위 하나가 1초에 몇 개의 기질을 변환하는가입니다.</p>
      <div class="eq">${tex(String.raw`k_\text{cat} = \frac{V_\text{max}}{[\mathrm{E}]_t}`)}</div>
      <p><i>k</i><sub>cat</sub>은 <b>회전수</b>입니다. <b>풀이 예제.</b> 그림의 <i>V</i><sub>max</sub> ${K.Vmax} µM/s와 효소 ${M.E_TOTAL} µM로 <i>k</i><sub>cat</sub> = ${K.Vmax}/${M.E_TOTAL} = ${M.kcat.toLocaleString('en-US')} s<sup>−1</sup>입니다. 효소 분자 하나가 1초에 생성물 ${M.kcat.toLocaleString('en-US')}개를 만들고, ${1000 / M.kcat} ms마다 하나씩 만드는 셈입니다.</p>
      <table class="data">
        <tr><th>효소</th><th>기질</th><th><i>k</i><sub>cat</sub> (s<sup>−1</sup>)</th></tr>
        ${M.KCAT.map(([e, s, k]) => `<tr><td>${e}</td><td>${s}</td><td>${sci(k)}</td></tr>`).join('')}
      </table>
      <p>세포 안에서 기질은 보통 <i>K</i><sub>m</sub>보다 훨씬 낮습니다. 그때 속도는 <i>v</i><sub>0</sub> = (<i>k</i><sub>cat</sub>/<i>K</i><sub>m</sub>)[E][S]이므로, <b>특이성 상수</b>인 <b><i>k</i><sub>cat</sub>/<i>K</i><sub>m</sub></b>은 기질이 적을 때 효소가 얼마나 잘 작동하는지를 재고 두 기질 사이의 선호를 비교합니다.</p>
      <p>이 값은 효소와 기질이 확산으로 만나는 속도, 약 10<sup>8</sup>에서 10<sup>9</sup> M<sup>−1</sup>s<sup>−1</sup>을 넘을 수 없습니다. 아세틸콜린 분해효소, 탄산 탈수효소, 푸마르산 가수분해효소, 삼탄당 인산 이성질화효소 같은 일부 효소는 이에 가깝습니다. 닿는 기질을 거의 전부 변환합니다. 이들은 <b>촉매적으로 완벽</b>합니다.</p>`,
    cam: { target: [ST.es + 1, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'site', look: {}, scene: 'es',
    fig: "회전하는 활성 부위 하나",
  },
  {
    kicker: '3.4', title: "이중 역수 도표", sub: "라인위버-버크",
    body: `
      <p class="lede">미하엘리스-멘텐 식의 양변에 역수를 취하면 곡선이 직선이 되어 <i>K</i><sub>m</sub>과 <i>V</i><sub>max</sub>를 쉽게 읽을 수 있습니다.</p>
      <div class="eq">${tex(String.raw`\frac{1}{v_0} = \frac{K_m}{V_\text{max}}\cdot\frac{1}{[\mathrm{S}]} + \frac{1}{V_\text{max}}`)}</div>
      <p>1/<i>v</i><sub>0</sub>를 1/[S]에 대해 그립니다.</p>
      <ul>
        <li><b>y절편</b>은 1/<i>V</i><sub>max</sub>입니다(기질이 무한대일 때).</li>
        <li><b>x절편</b>은 −1/<i>K</i><sub>m</sub>입니다.</li>
        <li><b>기울기</b>는 <i>K</i><sub>m</sub>/<i>V</i><sub>max</sub>입니다.</li>
      </ul>
      <p>그림의 효소에서 y절편은 1/${K.Vmax} = ${f2(1 / K.Vmax)} s/µM, x절편은 −1/${K.Km} = ${f2(-1 / K.Km)} µM<sup>−1</sup>, 기울기는 ${K.Km}/${K.Vmax} = ${f2(K.Km / K.Vmax)} s입니다.</p>
      <p>이 도표에는 약점이 있습니다. [S]가 가장 낮은 점들이 가장 부정확하고 가장 바깥에 놓여 직선을 가장 많이 끌어당깁니다. 오늘날 <i>K</i><sub>m</sub>과 <i>V</i><sub>max</sub>는 컴퓨터로 곡선에 직접 맞춥니다. 이중 역수 도표가 살아남은 것은 저해제가 어떻게 작용하는지를 한눈에 보여 주기 때문이며, 이것이 다음 페이지의 내용입니다.</p>`,
    cam: { target: [ST.lb + 0.4, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'none', look: {}, scene: 'lb',
    fig: "역수를 취하면 직선이 된다",
  },
  {
    kicker: '3.5', title: "저해제", sub: "경쟁적, 불경쟁적, 혼합형, 비가역적",
    body: `
      <p class="lede">가역적 저해제는 효소에 결합했다가 떨어집니다. 어디에 결합하는가에 따라 어떤 상수가 바뀌는지가 정해지며, 종류마다 이중 역수 도표에 자신만의 흔적을 남깁니다.</p>
      <p><i>α</i> = 1 + [I]/<i>K</i><sub>I</sub>(E에 결합할 때)와 <i>α</i>′ = 1 + [I]/<i>K</i><sub>I</sub>′(ES에 결합할 때)로 정의합니다.</p>
      <table class="data">
        <tr><th>저해제</th><th>결합 대상</th><th>겉보기 <i>K</i><sub>m</sub></th><th>겉보기 <i>V</i><sub>max</sub></th><th>직선</th></tr>
        <tr><td>경쟁적</td><td>E (활성 부위)</td><td><i>αK</i><sub>m</sub></td><td>변화 없음</td><td>y축에서 만남</td></tr>
        <tr><td>불경쟁적</td><td>ES에만</td><td><i>K</i><sub>m</sub>/<i>α</i>′</td><td><i>V</i><sub>max</sub>/<i>α</i>′</td><td>평행</td></tr>
        <tr><td>혼합형</td><td>E와 ES</td><td><i>αK</i><sub>m</sub>/<i>α</i>′</td><td><i>V</i><sub>max</sub>/<i>α</i>′</td><td>y축 왼쪽에서 만남</td></tr>
      </table>
      <p><b>경쟁적</b> 저해제는 경쟁에서 밀어낼 수 있습니다. [S]가 충분히 높으면 효소는 여전히 <i>V</i><sub>max</sub>에 이릅니다. 메탄올 중독은 이렇게 치료하며, 에탄올이 알코올 탈수소효소를 두고 경쟁합니다. <i>α</i> = <i>α</i>′인 혼합형 저해를 <b>비경쟁적</b> 저해라고 하며, <i>V</i><sub>max</sub>는 줄지만 <i>K</i><sub>m</sub>은 변하지 않습니다.</p>
      <p><b>풀이 예제.</b> <i>K</i><sub>I</sub> = ${M.KI} µM인 경쟁적 저해제가 10 µM 있으면 <i>α</i> = 1 + 10/${M.KI} = ${alphaI}입니다. 겉보기 <i>K</i><sub>m</sub>은 2배인 ${kmApp} µM이 되고, <i>V</i><sub>max</sub>는 ${K.Vmax} µM/s로 그대로입니다.</p>
      <p><b>비가역적</b> 저해제는 공유 결합을 하거나 너무 단단히 결합해 결코 떨어지지 않습니다. 아스피린은 사이클로옥시제네이스의 세린을 아세틸화하고, 페니실린은 세균 세포벽을 만드는 트랜스펩티데이스를 아실화합니다.</p>`,
    cam: { target: [ST.lb + 0.4, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'comp', look: {}, scene: 'lb',
    fig: "저해제가 직선을 움직이는 방식",
  },
  {
    kicker: '3.6', title: "조절 효소", sub: "알로스테릭 조절과 공유 스위치",
    body: `
      <p class="lede">경로를 조절하는 효소는 미하엘리스-멘텐 반응 속도론을 따르지 않습니다. 그 곡선은 시그모이드이며, 다른 분자들이 곡선을 옮깁니다.</p>
      <p><b>알로스테릭</b> 효소는 대개 소단위체와 활성 부위가 여러 개이며, 헤모글로빈의 헴처럼 서로 협동합니다. 속도가 좁은 [S] 범위에서 가파르게 오르므로, 기질이 조금 변해도 속도가 크게 바뀝니다. 곡선이 쌍곡선이 아니므로 절반 최대 농도는 <i>K</i><sub>m</sub>이 아니라 <i>K</i><sub>0.5</sub>라고 부릅니다.</p>
      <p><b>이펙터</b>(조절자)는 활성 부위에서 떨어진 <b>조절 부위</b>에 결합합니다. 활성화제는 활성형을 안정화해 곡선을 왼쪽으로, 저해제는 오른쪽으로 옮깁니다. 그림(가상의 수치)에서 <i>K</i><sub>0.5</sub>는 ${M.ALLO.act}와 ${M.ALLO.inh} mM 사이에서 움직입니다. 기질이 ${M.ALLO.K} mM일 때 기질을 전혀 바꾸지 않아도 속도는 <i>V</i><sub>max</sub>의 ${Math.round(M.vAllo(M.ALLO.K, M.ALLO.act) * 100)}%에서 ${Math.round(M.vAllo(M.ALLO.K, M.ALLO.inh) * 100)}% 사이로 오갑니다.</p>
      <p>저해제가 그 경로 자신의 최종 산물일 때가 많은데, 이것이 <b>되먹임 저해</b>입니다. <i>E. coli</i>에서는 피리미딘 경로의 끝인 CTP가 첫 번째 결정 단계인 아스파르트산 트랜스카바모일화효소를 저해하고, ATP가 이를 활성화하여 퓨린과 피리미딘의 공급 균형을 유지합니다.</p>
      <p>효소는 <b>공유 변형</b>으로도 켜고 꺼집니다. 특히 인산화효소가 세린, 트레오닌, 타이로신을 인산화하는 것(인산가수분해효소가 제거), 비활성 <b>자이모겐</b>을 잘라 활성 효소로 만드는 것(트립시노젠에서 트립신), 그리고 세포가 만드는 효소의 양을 바꾸는 것이 있습니다.</p>`,
    cam: { target: [ST.allo, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'effector', look: {}, scene: 'allo',
    fig: "이펙터가 곡선을 옮긴다",
  },
];

export const PLATES = {
  uncat: { text: "효소가 없는 반응: 장벽이 높아서 1초에 넘는 분자가 적다.", facts: () => [["Ea", `${B.uncat} kJ/mol`]] },
  cat: { text: "활성 부위 안의 같은 반응: 효소가 전이 상태와 단단히 결합하므로 장벽이 낮다.", facts: () => [["Ea", `${B.cat} kJ/mol`], ["빨라지는 배수", sci(up)]] },
  ea: { text: "반응물에서 각 언덕 꼭대기까지 잰 활성화 에너지.", facts: () => [["낮아진 양", `${ddG} kJ/mol`], ["10배당", `${f1(M.perTenfold)} kJ/mol`]] },
  dg: { text: "전체 자유 에너지 변화: 효소로 변하지 않으므로 평형도 변하지 않는다.", facts: () => [['ΔG', `${B.dG} kJ/mol`]] },
  mmCurve: { text: "기질 농도별 초기 속도. 쌍곡선형: [S]가 낮으면 1차, 높으면 0차.", facts: s => { const S = M.sNow(s.c); return [['[S]', `${f1(S)} µM`], ['v₀', `${f1(M.v(S))} µM/s`]]; } },
  vmax: { text: "Vmax: 모든 효소가 바쁜 상태. 곡선은 여기에 다가가지만 닿지 못한다.", facts: () => [["Vmax", `${K.Vmax} µM/s`]] },
  km: { text: "Km: Vmax의 절반을 주는 기질 농도.", facts: () => [["Km", `${K.Km} µM`]] },
  enzyme: { text: "효소 분자 하나. 대부분은 활성 부위의 모양을 잡아 주는 뼈대다.", facts: () => [["지금까지의 회전 수", `${LIVE.made}`]] },
  site: { text: "활성 부위: 기질과 결합하고 촉매하는 곁사슬이 늘어선 주머니.", facts: () => [["그림에서", `${M.ES.step} s마다 한 번 회전`]] },
  substrates: { text: "기질(파란색)이 확산되어 들어와 결합하고, 생성물(빨간색)이 방출되어 자리가 다시 비는다.", facts: () => [] },
  none: { text: "이중 역수 도표의 저해되지 않은 효소.", facts: () => [['slope', `${f2(K.Km / K.Vmax)} s`], ['y-intercept', `${f2(1 / K.Vmax)} s/µM`], ['x-intercept', `${f2(-1 / K.Km)} µM⁻¹`]] },
  comp: { text: "경쟁적 저해제: 자유 효소의 활성 부위에 결합한다. 겉보기 Km은 α배로 커지고 Vmax는 그대로여서 직선들이 y축에서 만난다.", facts: s => [['α', f2(M.alphaNow(s.c))], ["겉보기 Km", `${f1(M.alphaNow(s.c) * K.Km)} µM`]] },
  uncomp: { text: "불경쟁적 저해제: ES 복합체에만 결합한다. Km과 Vmax가 모두 α′로 줄어 기울기는 그대로이고 직선들은 평행하다.", facts: s => [['α′', f2(M.alphaNow(s.c))], ["겉보기 Vmax", `${f1(K.Vmax / M.alphaNow(s.c))} µM/s`]] },
  noEff: { text: "이펙터가 결합하지 않은 알로스테릭 효소: 시그모이드 곡선.", facts: () => [['K0.5', `${M.ALLO.K} mM`]] },
  effector: { text: "이펙터가 결합한 같은 효소. 활성화제는 K0.5를 낮추고, 저해제는 높인다.", facts: s => [["지금의 K0.5", `${f1(M.kNow(s.c))} mM`]] },
};
