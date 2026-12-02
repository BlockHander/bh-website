// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';
const sup = n => String(n).replace(/[-−0-9]/g, ch => '⁻⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['-−0123456789'.indexOf(ch)]), sciU = (x, n) => { const [m, e] = x.toExponential(n).split('e'); return `${m} × 10${sup(+e)}`; };   // plain-text 4.0 × 10²

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
// a number in scientific notation, as HTML (3.2 × 10⁻⁴) and inside tex
const sci = (x, n = 1) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const st = (x, n = 1) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n)}\\times10^{${e}}`; };
const H3O = "H<sub>3</sub>O<sup>+</sup>", OH = "OH<sup>−</sup>", HA = "CH<sub>3</sub>COOH", AC = "CH<sub>3</sub>COO<sup>−</sup>";
const tH3O = String.raw`\mathrm{H_3O^+}`, tOH = String.raw`\mathrm{OH^-}`, tHA = String.raw`\mathrm{CH_3COOH}`, tA = String.raw`\mathrm{CH_3COO^-}`;
const PKA = f(M.PKA), Ka = sci(M.KA);
const T = M.TITR, x1 = M.EX1.H;

export const PAGES = [
  {
    kicker: "8장", title: "산과 염기", sub: "양성자를 주고받다",
    body: `
      <p class="lede">산은 양성자, 즉 H<sup>+</sup> 이온을 내놓습니다. 염기는 양성자를 받습니다. 이 단원의 모든 반응은 이 한 가지 움직임입니다.</p>
      <p>그림에서는 뷰렛의 수산화 나트륨이 아세트산 속으로 떨어집니다. OH<sup>−</sup>가 하나씩 ${HA} 분자에서 양성자를 가져가고, 그래프는 염기가 들어감에 따라 변하는 pH를 기록합니다. 처음에는 천천히 오르다가 산이 모두 소모되면 갑자기 치솟고, 그 뒤에는 다시 천천히 오릅니다.</p>
      <p>이 단원은 물과 pH 눈금에서 시작합니다. 물은 스스로 양성자를 주고받습니다. 이어서 강산과 약산, 구조가 산의 세기를 정하는 방식, 적정, 그리고 산이나 염기를 넣어도 pH를 일정하게 유지하는 혼합물인 완충 용액을 다룹니다. 마지막으로 pH가 용해되는 정도를 어떻게 바꾸는지 살펴봅니다.</p>
    `,
    cam: { target: [ST.titr + 0.6, 0.6, 0], az: 6, el: 6, dist: 38 }, lit: 'curve', look: {}, scene: 'titr',
    fig: "적정이 진행되는 모습",
  },
  {
    kicker: '8.1', title: "물, pH, pOH", sub: "물이 스스로에게 양성자를 내어 준다",
    body: `
      <p class="lede">순수한 물에서는 가끔 한 분자가 다른 분자에게 양성자를 넘겨줍니다.</p>
      <div class="eq">${tex(String.raw`2\,\mathrm{H_2O}(l) \rightleftharpoons ${tH3O}(aq) + ${tOH}(aq)`)}</div>
      <p>이때의 평형 상수가 <b>물의 이온곱 상수</b>입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_w &= [${tH3O}][${tOH}] \\ &= 1.0\times10^{-14}\ \text{at 25 °C}\end{aligned}`)}</div>
      <p>순수한 물에서는 이온이 쌍으로 생기므로 [${H3O}] = [${OH}] = 1.0 × 10<sup>−7</sup> M입니다. 두 값이 같으면 용액은 <b>중성</b>이고, [${H3O}]가 더 크면 <b>산성</b>, [${OH}]가 더 크면 <b>염기성</b>입니다. 모든 수용액에는 두 이온이 다 들어 있고, 둘의 곱은 항상 <i>K</i><sub>w</sub>입니다.</p>
      <p>이렇게 작은 농도는 로그로 나타냅니다. <b>pH</b> = −log[${H3O}], <b>pOH</b> = −log[${OH}]입니다. <i>K</i><sub>w</sub>에 −log를 취하면 25 °C에서 pH + pOH = 14.00이 됩니다. 그림의 빨간 막대와 파란 막대의 합은 항상 14입니다. pH가 1 달라지면 [${H3O}]는 10배 달라집니다.</p>
      <p><b>예제.</b> [${H3O}] = ${sci(x1)} M일 때 pH = ${f(M.p(x1))}, pOH = ${f(14 - M.p(x1))}, [${OH}] = <i>K</i><sub>w</sub>/[${H3O}] = ${sci(M.KW / x1)} M입니다. pH의 소수 자릿수는 농도의 유효 숫자 개수와 같습니다.</p>
      <table class="data">
        <tr><th>온도</th>${M.KW_T.map(([c]) => `<td>${c} °C</td>`).join('')}</tr>
        <tr><th><i>K</i><sub>w</sub></th>${M.KW_T.map(([, k]) => `<td>${sci(k, k < 1e-14 ? 2 : k > 2e-14 ? 2 : 1)}</td>`).join('')}</tr>
        <tr><th>순수한 물의 pH</th>${M.KW_T.map(([, k]) => `<td>${f(M.neutralPH(k))}</td>`).join('')}</tr>
      </table>
      <p>이온화는 열을 흡수하므로 <i>K</i><sub>w</sub>는 온도가 오르면 커집니다. 50 °C의 물은 pH가 ${f(M.neutralPH(M.KW_T[2][1]))}이지만 [${H3O}]와 [${OH}]가 여전히 같으므로 중성입니다. pH 7이 중성인 것은 25 °C에서만 그렇습니다.</p>
    `,
    cam: { target: [ST.water, 0.5, 0], az: 6, el: 8, dist: 27 }, lit: 'pair', look: {}, scene: 'water',
    fig: "자체 이온화와 pH 척도",
  },
  {
    kicker: '8.2', title: "강산과 강염기", sub: "완전히 이온화된다",
    body: `
      <p class="lede"><b>강산</b>은 물에서 완전히 이온화합니다. 산 분자는 남지 않고 이온만 남습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\mathrm{HCl}(aq) + \mathrm{H_2O}(l) \\ &\rightarrow ${tH3O}(aq) + \mathrm{Cl^-}(aq)\end{aligned}`)}</div>
      <p>따라서 [${H3O}]는 산의 농도와 같습니다. 왼쪽 병은 ${M.ION.c.toFixed(2)} M HCl입니다. 화학식 단위 ${M.ION.n}개가 모두 ${H3O}와 Cl<sup>−</sup>가 되었고, pH는 −log ${M.ION.c.toFixed(2)} = ${f(M.STRONG_PH)}입니다.</p>
      <p>알아 둘 강산은 HCl, HBr, HI, HNO<sub>3</sub>, HClO<sub>4</sub>, H<sub>2</sub>SO<sub>4</sub>(첫 번째 양성자)입니다. 강염기는 1족 원소의 수산화물(LiOH, NaOH, KOH …)과 Ca, Sr, Ba의 수산화물입니다. 이들은 완전히 해리하며, Ba(OH)<sub>2</sub> 하나당 OH<sup>−</sup>가 두 개 생깁니다.</p>
      <table class="data">
        <tr><th>용액</th><th>[${H3O}] 또는 [${OH}]</th><th>pH</th></tr>
        <tr><td>${M.EX2.hno3.toFixed(3)} M HNO<sub>3</sub></td><td>[${H3O}] = ${M.EX2.hno3.toFixed(3)} M</td><td>${f(M.ex2Acid)}</td></tr>
        <tr><td>${M.EX2.baoh2.toFixed(4)} M Ba(OH)<sub>2</sub></td><td>[${OH}] = 2 × ${M.EX2.baoh2.toFixed(4)} = ${(2 * M.EX2.baoh2).toFixed(3)} M</td><td>14.00 − ${f(14 - M.ex2Base)} = ${f(M.ex2Base)}</td></tr>
      </table>
      <p>염기는 먼저 [${OH}]를 구하고, 다음에 pOH, 그다음에 pH = 14.00 − pOH를 구합니다.</p>
    `,
    cam: { target: [ST.ion, 0.3, 0], az: 6, el: 12, dist: 31 }, lit: 'strong', look: {}, scene: 'ion',
    fig: "강산과 약산 비교",
  },
  {
    kicker: '8.3', title: "약산과 약염기", sub: "평형 상태에서 조금만 이온화된다",
    body: `
      <p class="lede"><b>약산</b>은 일부만 이온화됩니다. 대부분의 분자는 그대로 남아 있고, 이온화는 <b>산 해리 상수</b> <i>K</i><sub>a</sub>를 갖는 평형입니다:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${tHA} + \mathrm{H_2O} \\ &\rightleftharpoons ${tH3O} + ${tA}\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}K_a &= \frac{[${tH3O}][${tA}]}{[${tHA}]} \\ &= ${st(M.KA)}\end{aligned}`)}</div>
      <p><b>예시.</b> 오른쪽 병에는 ${M.ION.c.toFixed(2)} M 아세트산이 들어 있습니다. <i>x</i> = [${H3O}] = [${AC}]라 하겠습니다. <i>K</i><sub>a</sub>가 작으므로 <i>x</i>는 ${M.ION.c.toFixed(2)}에 비해 작고,</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{x^2}{${M.ION.c.toFixed(2)} - x} &\approx \frac{x^2}{${M.ION.c.toFixed(2)}} = ${st(M.KA)} \\ x &= ${st(M.APPROX_X, 2)}\ \text{M} \\ \text{pH} &= ${f(M.p(M.APPROX_X))}\end{aligned}`)}</div>
      <p>근사가 타당한지 확인하세요. <i>x</i>는 ${M.ION.c.toFixed(2)}의 ${f(100 * M.APPROX_X / M.ION.c, 1)}%로 5% 미만이므로 무시해도 안전했습니다(정확히 풀면 pH ${f(M.WEAK_PH)}). <b>이온화 백분율</b> 100<i>x</i>/[HA]<sub>0</sub>은 ${f(M.WEAK_PCT, 1)}%입니다. HCl과 같은 농도인데도 pH는 ${f(M.STRONG_PH)}이 아니라 ${f(M.p(M.APPROX_X))}입니다. 병 속에서는 어느 순간에도 ${M.ION.n}개의 분자 중 많아야 한 개가 해리되어 있고, 시간에 대해 평균하면 ${f(M.WEAK_PCT, 1)}%입니다.</p>
      <p>산을 10배 묽혀 ${M.DILUTE.c.toFixed(3)} M로 만들면 [${H3O}]는 줄어들지만 이온화 백분율은 ${f(M.DILUTE_PCT, 1)}%로 커집니다.</p>
      <p><b>약염기</b>는 물에서 양성자를 가져가며, <b>염기 해리 상수</b> <i>K</i><sub>b</sub>를 갖습니다. ${M.NH3.c.toFixed(2)} M NH<sub>3</sub>의 경우 <i>K</i><sub>b</sub> = ${sci(M.KB_NH3)}입니다:</p>
      <div class="eq">${tex(String.raw`\mathrm{NH_3} + \mathrm{H_2O} \rightleftharpoons \mathrm{NH_4^+} + ${tOH}`)}</div>
      <p>[${OH}] = √(<i>K</i><sub>b</sub> × ${M.NH3.c.toFixed(2)}) = ${sci(M.NH3_OH, 2)} M, pOH = ${f(M.p(M.NH3_OH))}, pH = ${f(M.NH3_PH)}.</p>
      <p>산과 그 짝염기에서는 <i>K</i><sub>a</sub> × <i>K</i><sub>b</sub> = <i>K</i><sub>w</sub>입니다. 아세트산 이온의 <i>K</i><sub>b</sub>는 ${sci(M.KB_AC)}입니다. 산이 강할수록 그 짝염기는 약합니다.</p>`,
    cam: { target: [ST.ion, 0.3, 0], az: -6, el: 12, dist: 31 }, lit: 'weak', look: {}, scene: 'ion',
    fig: "강산과 약산 비교",
  },
  {
    kicker: '8.4', title: "산-염기 반응", sub: "양성자가 이동한다",
    body: `
      <p class="lede"><b>브뢴스테드–로리</b> 반응에서는 산이 양성자를 주고 염기가 양성자를 받습니다. 그림에서는 수산화 이온이 아세트산에서 양성자를 가져갑니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&${tHA} + ${tOH} \\ &\rightarrow ${tA} + \mathrm{H_2O}\end{aligned}`)}</div>
      <p>산에서 남은 ${AC}는 <b>짝염기</b>이고, 염기는 <b>짝산</b> H<sub>2</sub>O가 됩니다. 짝을 이루는 한 쌍은 H<sup>+</sup> 하나만큼 차이가 납니다. 파란 구름은 음전하입니다. 처음에는 수산화 이온에 있다가 마지막에는 아세트산 이온의 두 O 원자가 나누어 가집니다. 물은 산으로도 염기로도 작용할 수 있으며, 이를 <b>양쪽성</b>이라 합니다.</p>
      <p>산과 강염기의 반응, 또는 염기와 강산의 반응은 사실상 끝까지 진행됩니다. 따라서 먼저 양론을 계산하고, 그다음에 평형을 다룹니다. 몰수가 같아지는 지점에서는 다음과 같습니다.</p>
      <table class="data">
        <tr><th>혼합</th><th>알짜 이온 반응식</th><th>용액</th></tr>
        <tr><td>강산 + 강염기</td><td>H<sub>3</sub>O<sup>+</sup> + OH<sup>−</sup> → 2H<sub>2</sub>O</td><td>중성, pH 7</td></tr>
        <tr><td>약산 + 강염기</td><td>HA + OH<sup>−</sup> → A<sup>−</sup> + H<sub>2</sub>O</td><td>염기성: A<sup>−</sup>는 약염기</td></tr>
        <tr><td>강산 + 약염기</td><td>B + H<sub>3</sub>O<sup>+</sup> → BH<sup>+</sup> + H<sub>2</sub>O</td><td>산성: BH<sup>+</sup>는 약산</td></tr>
      </table>
      <p>약산과 약염기는 분자로, 강산과 강염기는 이온으로 쓰고, Na<sup>+</sup> 같은 구경꾼 이온은 쓰지 않습니다.</p>
      <p><b>부분 중화.</b> ${M.MIX4.ca.toFixed(2)} M ${HA} ${M.MIX4.va.toFixed(1)} mL를 ${M.MIX4.cb.toFixed(2)} M NaOH ${M.MIX4.vb.toFixed(1)} mL와 섞습니다. 산은 ${(M.mix4.na * 1000).toFixed(1)} mmol, OH<sup>−</sup>는 ${(M.mix4.nb * 1000).toFixed(1)} mmol입니다. 염기가 모두 소모되어 ${HA} ${(M.mix4.HA * 1000).toFixed(1)} mmol과 ${AC} ${(M.mix4.A * 1000).toFixed(1)} mmol이 남습니다. 약산과 그 짝염기가 함께 있는 <b>완충 용액</b>(8.8)이며, pH = p<i>K</i><sub>a</sub> = ${f(M.mix4.pH)}입니다.</p>
    `,
    cam: { target: [ST.react + 2.0, 0.6, 0], az: 0, el: 12, dist: 20 }, lit: 'proton', look: {}, scene: 'react',
    fig: "양성자가 이동한다",
  },
  {
    kicker: '8.5', title: "적정", sub: "곡선 읽기",
    body: `
      <p class="lede"><b>적정</b>에서는 농도를 아는 염기를 산에 넣어 산이 모두 반응할 때까지 가합니다. 그 지점이 <b>당량점</b>이며, 넣은 염기의 몰수 = 처음 산의 몰수입니다.</p>
      <p>여기서는 ${T.Ca.toFixed(3)} M ${HA} ${T.Va.toFixed(1)} mL를 ${T.Cb.toFixed(3)} M NaOH로 적정합니다. 당량점은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_b &= \frac{C_a V_a}{C_b} = \frac{(${T.Ca.toFixed(3)})(${T.Va.toFixed(1)}\ \text{mL})}{${T.Cb.toFixed(3)}} \\ &= ${M.VEQ.toFixed(1)}\ \text{mL}\end{aligned}`)}</div>
      <table class="data">
        <tr><th>넣은 NaOH</th><th>플라스크 속</th><th>pH</th></tr>
        <tr><td>0 mL</td><td>약산만 있음</td><td>${f(M.PH0)}</td></tr>
        <tr><td>${M.VHALF.toFixed(2)} mL, 반당량점</td><td>[${HA}] = [${AC}]</td><td>p<i>K</i><sub>a</sub> = ${PKA}</td></tr>
        <tr><td>${M.VEQ.toFixed(1)} mL, 당량점</td><td>${M.EQ_A.toFixed(4)} M ${AC}만 있음</td><td>${f(M.PH_EQ)}</td></tr>
        <tr><td>${M.PAST.V.toFixed(1)} mL</td><td>과량의 OH<sup>−</sup>, ${sci(M.PAST_OH, 2)} M</td><td>${f(M.PAST_PH)}</td></tr>
      </table>
      <p>당량점 전에는 플라스크에 산과 그 짝염기가 함께 있는 완충 용액이어서 pH가 천천히 오릅니다. 중간 지점에서는 산의 절반이 바뀌어 [HA] = [A<sup>−</sup>]이므로 pH = p<i>K</i><sub>a</sub>입니다(파란색). 그래서 곡선에서 p<i>K</i><sub>a</sub>를 읽을 수 있습니다. 당량점에서는 약염기인 아세트산 이온만 남으므로 [${OH}] = √(<i>K</i><sub>b</sub> × ${M.EQ_A.toFixed(4)}) = ${sci(M.EQ_OH, 1)} M이고, pH는 ${f(M.PH_EQ)}로 7보다 큽니다. 플라스크의 페놀프탈레인은 pH ${T.ind} 이상에서 분홍색(여기서는 빨간색)으로 변하며, 이는 가파르게 뛰는 구간과 정확히 겹칩니다.</p>
      <p>강산을 강염기로 적정하면 pH 7에서 당량점에 이르고, 약염기를 강산으로 적정하면 7보다 낮은 pH에서 이릅니다. H<sub>2</sub>SO<sub>3</sub> 같은 이양성자산은 당량점이 두 개이며, 두 번째에는 첫 번째와 같은 양의 염기가 더 필요합니다.</p>
    `,
    cam: { target: [ST.titr + 2.2, -0.2, 0], az: -4, el: 3, dist: 30 }, lit: 'halfeq', look: {}, scene: 'titr',
    fig: "NaOH로 적정하는 약산",
  },
  {
    kicker: '8.6', title: "구조와 산의 세기", sub: "어떤 양성자는 왜 더 쉽게 떨어질까",
    body: `
      <p class="lede">산이 양성자를 얼마나 쉽게 내놓는지는 H가 얼마나 강하게 붙들려 있는지, 그리고 양성자가 떠난 뒤 짝염기가 얼마나 안정한지에 달려 있다.</p>
      <p><b>H–X 산.</b> 17족에서 아래로 내려갈수록 할로젠 원자가 커지고, H–X 결합은 길어지며 약해지고, 산은 강해진다. 여기서는 결합 세기가 극성보다 더 크게 작용한다. F는 전기음성도가 가장 크지만, 약산인 것은 HF뿐이다.</p>
      <table class="data">
        <tr><th></th>${M.HX.map(([n]) => `<td>${n}</td>`).join('')}</tr>
        <tr><th>H–X 결합 엔탈피 (kJ/mol)</th>${M.HX.map(([, e]) => `<td>${e}</td>`).join('')}</tr>
        <tr><th>물에서</th>${M.HX.map(([, , k]) => `<td>${k ? `약산, <i>K</i><sub>a</sub> = ${sci(k)}` : 'strong'}</td>`).join('')}</tr>
      </table>
      <p><b>옥소산</b>은 H가 O에 붙어 있는 산이다. 전기음성도가 더 큰 중심 원자는 O–H 결합의 전자 밀도를 끌어당기고, 남은 음전하를 안정하게 한다.</p>
      <table class="data">
        <tr><th></th>${M.HOX.map(([n]) => `<td>${n}</td>`).join('')}</tr>
        <tr><th>X의 전기음성도</th>${M.HOX.map(([, e]) => `<td>${e.toFixed(1)}</td>`).join('')}</tr>
        <tr><th><i>K</i><sub>a</sub></th>${M.HOX.map(([, , k]) => `<td>${sci(k)}</td>`).join('')}</tr>
      </table>
      <p>중심 원자에 O 원자가 더 많이 붙어 있어도 같은 효과가 나타나며, 그 효과는 더 크다. 그림에서 각 산은 양성자(빨간색)를 내놓고, 파란 구름은 짝염기의 음전하가 어디에 있는지 보여 준다. ClO<sup>−</sup>에서는 O 한 개에, ClO<sub>2</sub><sup>−</sup>에서는 두 개에, ClO<sub>3</sub><sup>−</sup>에서는 세 개에 나뉘어 있다. 공명으로 퍼진 전하는 더 안정하므로, HOCl(<i>K</i><sub>a</sub> = ${sci(M.OXO[0].Ka)})은 약산이고, HClO<sub>2</sub>(<i>K</i><sub>a</sub> = ${sci(M.OXO[1].Ka)})는 훨씬 강하며, HClO<sub>3</sub>와 HClO<sub>4</sub>는 강산이다.</p>
      <p><b>카복실산.</b> 아세트산(p<i>K</i><sub>a</sub> ${PKA})은 에탄올(p<i>K</i><sub>a</sub> 약 16)보다 훨씬 강한 산이다. 둘 다 O–H에서 H를 내놓는데도 그렇다. 아세트산 이온의 전하는 공명으로 O 원자 두 개에 나뉘지만, 에톡시화 이온의 전하는 O 한 개에 있기 때문이다.</p>`,
    cam: { target: [ST.struct, 0.3, 0], az: 0, el: 14, dist: 30 }, lit: 'hclo3', look: {}, scene: 'struct',
    fig: "HOCl, HClO₂, HClO₃이 양성자를 내놓는 과정",
  },
  {
    kicker: '8.7', title: "pH와 pKa", sub: "어느 쪽이 우세한가",
    body: `
      <p class="lede">용액의 pH를 그 안에 있는 산의 p<i>K</i><sub>a</sub>와 비교하면, 산의 어느 형태가 더 많은지 알 수 있다.</p>
      <table class="data">
        <tr><th>pH &lt; p<i>K</i><sub>a</sub></th><td>[HA] &gt; [A<sup>−</sup>]: 대부분 양성자화됨</td></tr>
        <tr><th>pH = p<i>K</i><sub>a</sub></th><td>[HA] = [A<sup>−</sup>]</td></tr>
        <tr><th>pH &gt; p<i>K</i><sub>a</sub></th><td>[A<sup>−</sup>] &gt; [HA]: 대부분 양성자가 떨어짐</td></tr>
      </table>
      <p>pH가 p<i>K</i><sub>a</sub>에서 1단위 멀어질 때마다 [A<sup>−</sup>]/[HA]는 10배씩 변한다. 아세트산(p<i>K</i><sub>a</sub> ${PKA})의 경우 pH ${f(M.PKA - 1)}에서 산 형태는 ${f(100 * M.fracHA(M.PKA - 1), 0)}%이고, pH ${f(M.PKA + 1)}에서는 ${f(100 * M.fracHA(M.PKA + 1), 0)}%이다.</p>
      <p>그림에서 빨간 선은 pH를 훑으며 움직인다. 검은 곡선은 아직 양성자를 가진 아세트산의 비율이고, 파란 곡선은 아세트산 이온으로 존재하는 비율이다. 두 곡선은 p<i>K</i><sub>a</sub>에서 만난다. 스무 개의 분자가 담긴 트레이가 개수를 세어 준다.</p>
      <p><b>지시약.</b> 산–염기 지시약은 약산 HIn이며, 두 형태의 색이 다르다. 지시약은 그 p<i>K</i><sub>a</sub> ± 1 정도의 범위에서 색이 변한다. 적정에서는 변색 범위가 당량점의 pH를 포함하는 지시약을 고른다.</p>
      <table class="data">
        <tr><th>지시약</th><th>변색 pH 범위</th></tr>
        ${M.INDICATORS.map(([n, a, b]) => `<tr><td>${n}</td><td>${a.toFixed(1)}–${b.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>NaOH로 아세트산을 적정할 때(당량점 pH ${f(M.PH_EQ)})에는 페놀프탈레인이 필요하다. 메틸 레드는 당량점보다 훨씬 앞에서 색이 변해 버린다.</p>`,
    cam: { target: [ST.dist - 0.4, 0.1, 0], az: -4, el: 4, dist: 29 }, lit: 'tray', look: {}, scene: 'dist',
    fig: "pH에 따른 아세트산과 아세트산 이온",
  },
  {
    kicker: '8.8', title: "완충 용액", sub: "pH를 일정하게 유지하기",
    body: `
      <p class="lede"><b>완충 용액</b>에는 약산과 그 짝염기가 모두 많은 양으로 들어 있다. 강산이나 강염기를 조금 넣어도 pH가 거의 변하지 않는다.</p>
      <p>두 성분은 각각 한 종류의 침입자를 맡아, 강산이나 강염기를 약한 것으로 바꾼다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered}${tH3O} + ${tA} \\ \rightarrow ${tHA} + \mathrm{H_2O} \\[4pt] ${tOH} + ${tHA} \\ \rightarrow ${tA} + \mathrm{H_2O}\end{gathered}`)}</div>
      <p>병의 부피는 ${M.BUF.V.toFixed(2)} L이고 각 성분이 ${(M.BUF.HA * M.BUF.mol).toFixed(3)} mol씩 들어 있다. 그려진 분자 하나는 ${M.BUF.mol.toFixed(3)} mol을 뜻하며, 파란 구름 하나는 아세트산 이온 하나를 나타낸다. H<sub>3</sub>O<sup>+</sup> 세 개가 떨어져 흡수되고, 이어서 OH<sup>−</sup> 세 개가 들어간다.</p>
      <table class="data">
        <tr><th>1.00 L에 넣는 양</th><th>완충 용액</th><th>순수한 물</th></tr>
        <tr><td>없음</td><td>${PKA}</td><td>7.00</td></tr>
        <tr><td>HCl ${M.BUF.mol.toFixed(3)} mol</td><td>${f(M.BUF_ACID)}</td><td>${f(M.WATER_ACID)}</td></tr>
        <tr><td>NaOH ${M.BUF.mol.toFixed(3)} mol</td><td>${f(M.BUF_BASE)}</td><td>${f(14 - M.WATER_ACID)}</td></tr>
      </table>
      <p>HCl을 넣으면 아세트산 이온은 ${((M.BUF.A - 1) * M.BUF.mol).toFixed(3)} mol로 줄고 아세트산은 ${((M.BUF.HA + 1) * M.BUF.mol).toFixed(3)} mol로 늘어난다. 넣은 산은 이제 거의 이온화하지 않는 약산이 되었고 두 성분의 비도 거의 변하지 않았으므로, pH는 ${f(M.PKA - M.BUF_ACID)}만큼만 내려간다. 물에서는 같은 양의 산이 pH를 5단위 떨어뜨린다.</p>
      <p>HCl과 NaCl처럼 강산과 그 염은 완충 용액이 아니다. Cl<sup>−</sup>는 H<sub>3</sub>O<sup>+</sup>를 흡수하기에는 너무 약한 염기이다.</p>`,
    cam: { target: [ST.buffer + 0.2, 0.6, 0], az: 0, el: 10, dist: 27 }, lit: 'added', look: {}, scene: 'buffer',
    fig: "완충 용액은 산과 염기를 흡수한다",
  },
  {
    kicker: '8.9', title: "헨더슨–하셀바흐 식", sub: "비율로 구하는 pH",
    body: `
      <p class="lede"><i>K</i><sub>a</sub> 식의 양변에 −log를 취하고 pH에 대해 풀면 다음과 같다.</p>
      <div class="eq">${tex(String.raw`\text{pH} = \text{p}K_a + \log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]}`)}</div>
      <p>완충 용액의 pH는 두 성분의 <i>비</i>로 정해진다. 양이 같으면 pH = p<i>K</i><sub>a</sub>이고, 염기가 산보다 10배 많으면 p<i>K</i><sub>a</sub> + 1, 10분의 1이면 p<i>K</i><sub>a</sub> − 1이다. 그림에서는 비가 변하고, 점은 p<i>K</i><sub>a</sub>를 지나는 기울기 1의 직선 위를 오르내린다.</p>
      <p>강산이나 강염기를 넣어 반응한 뒤의 양을 사용한다. 두 성분은 같은 부피를 공유하므로, 몰수의 비를 써도 몰 농도의 비를 쓴 것과 같다.</p>
      <p><b>예.</b> ${EX9A()} </p>
      <p><b>완충 용액 설계.</b> 아세트산과 아세트산 소듐으로 pH ${M.EX9.target.toFixed(2)}를 만들려면:</p>
      <div class="eq">${tex(String.raw`\frac{[\mathrm{A^-}]}{[\mathrm{HA}]} = 10^{\,${M.EX9.target.toFixed(2)} - ${PKA}} = ${f(M.ex9Ratio)}`)}</div>
      <p>p<i>K</i><sub>a</sub>가 원하는 pH와 약 1 이내인 산을 고른다. 완충 용액을 물로 묽혀도 비는 변하지 않으므로 pH도 그대로이다.</p>`,
    cam: { target: [ST.hh - 1.6, -0.2, 0], az: -4, el: 4, dist: 26 }, lit: 'line', look: {}, scene: 'hh',
    fig: "짝산-짝염기 비율에 따른 pH",
  },
  {
    kicker: '8.10', title: "완충 용량", sub: "완충 용액이 감당할 수 있는 양",
    body: `
      <p class="lede"><b>완충 용량</b>은 pH가 급격히 변하기 전까지 완충 용액이 받아들일 수 있는 강산이나 강염기의 양이다. 두 성분의 양이 많을수록 커진다.</p>
      <p>그림의 두 완충 용액은 ${HA}와 ${AC}의 양이 각각 같으므로 pH가 ${PKA}으로 같다. 하나는 각 성분이 ${M.CAP.lo.toFixed(3)} M이고, 다른 하나는 ${M.CAP.hi.toFixed(2)} M이다. 두 용액에 HCl을 넣는다. H<sub>3</sub>O<sup>+</sup> 하나가 아세트산 이온 하나를 소모하며, 아세트산 이온이 다 떨어지면 다음 산은 반응할 상대가 없어 pH가 빠르게 내려간다. 묽은 완충 용액은 리터당 ${M.CAP.lo.toFixed(3)} mol에서, 진한 완충 용액은 ${M.CAP.hi.toFixed(2)}에서 바닥난다.</p>
      <table class="data">
        <tr><th>리터당 HCl ${M.CAP.ex.toFixed(3)} mol을 넣은 뒤</th><th>pH</th></tr>
        <tr><td>${M.CAP.lo.toFixed(3)} M 완충 용액</td><td>${PKA} + log(${(M.CAP.lo - M.CAP.ex).toFixed(3)}/${(M.CAP.lo + M.CAP.ex).toFixed(3)}) = ${f(M.capHH(M.CAP.lo))}</td></tr>
        <tr><td>${M.CAP.hi.toFixed(2)} M 완충 용액</td><td>${PKA} + log(${(M.CAP.hi - M.CAP.ex).toFixed(2)}/${(M.CAP.hi + M.CAP.ex).toFixed(2)}) = ${f(M.capHH(M.CAP.hi))}</td></tr>
        <tr><td>순수한 물</td><td>−log ${M.CAP.ex.toFixed(3)} = ${f(M.CAP_WATER)}</td></tr>
      </table>
      <p>비도 중요하다. 산에 대한 완충 용량은 A<sup>−</sup>의 양이고, 염기에 대한 완충 용량은 HA의 양이다. 양이 같으면 둘 다 똑같이 막아 주고, HA보다 A<sup>−</sup>가 많으면 염기보다 산을 더 많이 받아들인다.</p>`,
    cam: { target: [ST.cap + 0.6, 0.2, 0], az: -4, el: 4, dist: 27 }, lit: 'dilute', look: {}, scene: 'cap',
    fig: "pH는 같고 농도는 10배 차이 나는 두 완충 용액",
  },
  {
    kicker: '8.11', title: "pH와 용해도", sub: "산은 약염기의 염을 녹인다",
    body: `
      <p class="lede">음이온이 약염기인 염은 pH가 내려갈수록 더 잘 녹는다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\mathrm{CaF_2}(s) \rightleftharpoons \mathrm{Ca^{2+}}(aq) + 2\,\mathrm{F^-}(aq) \\ \mathrm{F^-} + ${tH3O} \rightarrow \mathrm{HF} + \mathrm{H_2O}\end{gathered}`)}</div>
      <p>F<sup>−</sup>는 약산 HF의 짝염기이다. 산성 용액에서는 H<sub>3</sub>O<sup>+</sup>가 F<sup>−</sup>를 HF로 만들어 용액에서 제거한다. 그러면 [F<sup>−</sup>]가 줄어 <i>Q</i>가 <i>K</i><sub>sp</sub>보다 작아지고, 고체가 더 녹는다(르샤틀리에). 그림에서 중성인 물 속의 결정은 이온을 이따금 내놓았다가 다시 붙잡는다. 산성 용액에서는 떠난 F<sup>−</sup>가 하나씩 HF로 붙잡혀 결정이 녹는다.</p>
      <table class="data">
        <tr><th>산에서 더 잘 녹음</th><td>염기성 음이온의 염: OH<sup>−</sup>, F<sup>−</sup>, CO<sub>3</sub><sup>2−</sup>, PO<sub>4</sub><sup>3−</sup>, S<sup>2−</sup> (Mg(OH)<sub>2</sub>, CaF<sub>2</sub>, CaCO<sub>3</sub> …)</td></tr>
        <tr><th>pH의 영향을 받지 않음</th><td>강산의 짝염기의 염: Cl<sup>−</sup>, Br<sup>−</sup>, I<sup>−</sup> (AgCl, PbI<sub>2</sub> …)</td></tr>
      </table>
      <p>같은 논리가 반대 방향으로도 적용된다. pH를 높이면 공통 이온인 OH<sup>−</sup>가 더해져 Mg(OH)<sub>2</sub>의 용해도가 낮아진다. 여기서 중요한 것은 변화의 방향이며, 특정 pH에서의 용해도를 계산할 필요는 없다.</p>`,
    cam: { target: [ST.sol, 0.4, 0], az: 0, el: 14, dist: 26 }, lit: 'acid', look: {}, scene: 'sol',
    fig: "중성 물과 산성 용액에서의 CaF₂",
  },
];
function EX9A() {
  return `완충 용액은 CH<sub>3</sub>COONa ${M.EX9.A.toFixed(2)} M과 ${HA} ${M.EX9.HA.toFixed(2)} M로 이루어져 있다: pH = ${PKA} + log(${M.EX9.A.toFixed(2)}/${M.EX9.HA.toFixed(2)}) = ${PKA} + ${f(Math.log10(M.EX9.A / M.EX9.HA))} = ${f(M.ex9PH)}.`;
}

// ---------- click a thing: what it is, with its live numbers ----------
const r2 = x => f(x, 2);
export const PLATES = {
  burette: { text: `뷰렛은 측정된 부피의 적정액을 흘려 준다. 뷰렛에는 ${T.Cb.toFixed(3)} M NaOH가 들어 있으며, 넣은 부피는 눈금에서 읽는다.`, facts: s => [["첨가한 NaOH", `${M.titrV(s).toFixed(1)} mL`], ["첨가한 OH⁻의 몰수", `${(T.Cb * M.titrV(s)).toFixed(2)} mmol`]] },
  flask: { text: `${T.Ca.toFixed(3)} M 아세트산 ${T.Va.toFixed(1)} mL(${(T.Ca * T.Va).toFixed(2)} mmol)에 페놀프탈레인을 한 방울 넣는다. 페놀프탈레인은 pH ${T.ind} 위에서 분홍색이 된다.`, facts: s => { const V = M.titrV(s), nA = T.Ca * T.Va, nB = T.Cb * V; return [["남은 CH₃COOH", `${Math.max(nA - nB, 0).toFixed(2)} mmol`], ["생성된 CH₃COO⁻", `${Math.min(nA, nB).toFixed(2)} mmol`], ["과량의 OH⁻", `${Math.max(nB - nA, 0).toFixed(2)} mmol`]]; } },
  curve: { text: "적정 곡선: 완충 구간에서는 완만하게 오르고, 당량점에서 가파르게 뛰며, 그 뒤에는 남은 염기 때문에 다시 완만하게 오른다.", facts: s => { const V = M.titrV(s); return [['V', `${V.toFixed(1)} mL`], ['pH', r2(M.titrPH(V))]]; } },
  halfeq: { text: "당량점의 절반에서는 산의 절반이 아세트산 이온이 되어 있다. [HA] = [A⁻]이므로 pH = pKa이다. 이렇게 곡선에서 pKa를 읽는다.", facts: () => [['volume', `${M.VHALF.toFixed(2)} mL`], ["pH = pKa", PKA], ["Ka", '1.8 × 10⁻⁵']] },
  equiv: { text: "당량점에서는 산이 모두 반응했다. 약염기인 아세트산 이온만 남으므로 pH는 7보다 크다.", facts: () => [['volume', `${M.VEQ.toFixed(1)} mL`], ['[CH₃COO⁻]', `${M.EQ_A.toFixed(4)} M`], ['pH', r2(M.PH_EQ)]] },
  waters: { text: "액체 상태의 물. 25 °C에서는 어느 순간이든 분자 10억 개 중 약 두 개만 이온화되어 있다.", facts: () => [["[H₃O⁺] = [OH⁻]", "1.0 × 10⁻⁷ M"], ["Kw", '1.0 × 10⁻¹⁴']] },
  pair: { text: "자동 이온화: 물 분자 하나가 다른 분자에 양성자(빨간색)를 내주어 H₃O⁺와 OH⁻가 생긴다. 역반응인 중화도 평형에서 같은 빈도로 일어난다.", facts: s => [['now', M.pairState(s).ions ? "H₃O⁺ + OH⁻" : "2 H₂O"]] },
  scale: { text: "25 °C에서의 pH와 pOH: 어떤 용액이든 [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴이므로 pH + pOH = 14.00입니다.", facts: s => { const pH = M.scalePH(s); return [['pH', r2(pH)], ['pOH', r2(14 - pH)], ['[H₃O⁺]', `${sciU(10 ** -pH, 1)} M`], ['[OH⁻]', `${sciU(10 ** (pH - 14), 1)} M`]]; } },
  strong: { text: "강산은 완전히 이온화됩니다. 용기에는 H₃O⁺와 Cl⁻만 있고 HCl 분자는 없습니다.", facts: () => [["[HCl] 형식 농도", "0.10 M"], ['[H₃O⁺]', "0.10 M"], ['pH', r2(M.STRONG_PH)]] },
  weak: { text: "약산은 조금만 이온화됩니다. 분자가 분리되었다가 다시 결합하는 평형 상태입니다. 파란 구름은 아세트산 이온이 존재하는 동안 그 위치를 나타냅니다.", facts: s => [["현재 이온화된 양", `${M.ionizedNow(s)} of ${M.ION.n}`], ["평균적으로", `${M.WEAK_PCT.toFixed(1)}%`], ['[H₃O⁺]', `${sciU(M.WEAK_X, 2)} M`], ['pH', r2(M.WEAK_PH)]] },
  acetic: { text: "아세트산 CH₃COOH는 O–H의 H를 수산화 이온에 내주고, 짝염기인 아세트산 이온 CH₃COO⁻이 됩니다. 전하는 두 O 원자가 나누어 가집니다.", facts: s => [['now', M.reactState(s).hop < 0.5 ? 'CH₃COOH' : 'CH₃COO⁻']] },
  hydroxide: { text: "강염기인 수산화 이온은 양성자를 받아 짝산인 물이 됩니다.", facts: s => [['now', M.reactState(s).hop < 0.5 ? 'OH⁻' : 'H₂O']] },
  proton: { text: "양성자 H⁺입니다. 산에서 염기로 이동합니다. 브뢴스테드–로리 반응에서 짝이 바뀌는 것은 이것뿐입니다.", facts: () => [['acid', "H⁺를 내놓음"], ['base', "H⁺를 받음"]] },
  hocl: { text: "하이포아염소산입니다. H가 떨어져 나가면 ClO⁻의 음전하가 O 하나에 있게 됩니다. 약산입니다.", facts: () => [["Ka", '3.0 × 10⁻⁸'], ["Cl에 붙은 O 원자", '1']] },
  hclo2: { text: "아염소산입니다. ClO₂⁻의 전하는 공명에 의해 두 O 원자가 나누어 가집니다. 훨씬 더 강한 산입니다.", facts: () => [["Ka", '1.1 × 10⁻²'], ["Cl에 붙은 O 원자", '2']] },
  hclo3: { text: "염소산입니다. ClO₃⁻의 전하는 세 O 원자에 퍼져 있습니다. 강산입니다.", facts: () => [["Ka", "큼 (강산)"], ["Cl에 붙은 O 원자", '3']] },
  fractions: { text: "pH에 따른 아세트산의 각 형태 비율입니다. pH = pKa에서 두 비율이 같습니다.", facts: s => { const pH = M.distPH(s), fr = M.fracHA(pH); return [['pH', r2(pH)], ['CH₃COOH', `${(100 * fr).toFixed(0)}%`], ['CH₃COO⁻', `${(100 * (1 - fr)).toFixed(0)}%`]]; } },
  tray: { text: "변화시키는 pH에서의 아세트산 분자 20개 중 양성자를 가진 분자의 수입니다.", facts: s => { const pH = M.distPH(s); return [["pH − pKa", r2(pH - M.PKA)], ['protonated', `20개 중 ${Math.round(20 * M.fracHA(pH))}개`]]; } },
  buffer: { text: "아세트산–아세트산 이온 완충 용액입니다. 아세트산 이온(파란 구름)은 더해진 H₃O⁺를 흡수하고, 아세트산은 더해진 OH⁻에 양성자를 내줍니다.", facts: s => { const b = M.bufNow(s); return [['CH₃COOH', `${(b.HA * M.BUF.mol).toFixed(3)} mol`], ['CH₃COO⁻', `${(b.A * M.BUF.mol).toFixed(3)} mol`], ['pH', r2(b.pH)]]; } },
  added: { text: "강산을 넣고 이어서 강염기를 넣습니다. 한 번에 0.010 mol씩입니다. 각각은 물과 완충 용액의 약한 짝으로 바뀝니다.", facts: s => [["순수하게 흡수된 양성자", `${M.bufNet(s)}`]] },
  gauge: { text: "완충 용액의 pH(빨강)와, 같은 양을 넣었을 때 순수한 물의 pH(회색)를 비교한 것입니다.", facts: s => { const b = M.bufNow(s); return [['buffer', r2(b.pH)], ['water', r2(b.water)]]; } },
  line: { text: "pH = pKa + log([A⁻]/[HA]): pKa를 지나는 기울기 1의 직선입니다.", facts: s => { const L = M.hhLog(s); return [['[A⁻]/[HA]', r2(10 ** L)], ["로그 비", r2(L)], ['pH', r2(M.PKA + L)]]; } },
  bars: { text: "아세트산(회색)과 아세트산 이온(파랑)의 농도입니다. 합은 항상 0.20 M입니다.", facts: s => { const L = M.hhLog(s), a = 0.2 * 10 ** L / (1 + 10 ** L); return [['[HA]', `${(0.2 - a).toFixed(3)} M`], ['[A⁻]', `${a.toFixed(3)} M`]]; } },
  dilute: { text: "두 성분이 각각 0.050 M인 완충 용액입니다. 리터당 아세트산 이온 0.050 mol이 소모될 때까지 pH 4.74 근처를 유지합니다.", facts: s => { const x = M.capX(s); return [["첨가한 HCl", `${x.toFixed(3)} mol/L`], ['pH', r2(M.capPH(M.CAP.lo, x))]]; } },
  conc: { text: "두 성분이 각각 0.50 M인 완충 용액입니다. pH는 같고 용량은 열 배입니다.", facts: s => { const x = M.capX(s); return [["첨가한 HCl", `${x.toFixed(3)} mol/L`], ['pH', r2(M.capPH(M.CAP.hi, x))]]; } },
  reserve: { text: "각 완충 용액에 남은 아세트산 이온입니다. 산에 대한 용량이 이 양입니다. 0이 되면 완충 용액은 다 쓴 것입니다.", facts: s => { const x = M.capX(s); return [["0.050 M 완충 용액", `${Math.max(M.CAP.lo - x, 0).toFixed(3)} mol/L`], ["0.50 M 완충 용액", `${Math.max(M.CAP.hi - x, 0).toFixed(3)} mol/L`]]; } },
  neutral: { text: "중성인 물 속의 CaF₂: 일부 이온이 결정에서 떨어져 나왔다가 되돌아옵니다. 용해와 침전이 균형을 이루어 녹는 양은 적습니다.", facts: () => [['pH', '7']] },
  acid: { text: "산 속의 CaF₂: 떨어져 나온 F⁻는 H₃O⁺와 만나 HF가 되어 돌아올 수 없으므로 결정은 계속 녹습니다.", facts: () => [['pH', '2'], ["F⁻ + H₃O⁺", "→ HF + H₂O"]] },
};
