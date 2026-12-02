// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const p3 = x => +x.toPrecision(3);
// 1.34 × 10<sup>−5</sup>
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const AB = M.AB, [AE, BE] = M.AB_EQ, [S1, S2] = M.DIR.starts;
const HX = M.HI.exps, HT = M.HI_TABLE, NS = M.NO_STEPS;
const H2 = "H<sub>2</sub>", I2 = "I<sub>2</sub>", N2O4 = "N<sub>2</sub>O<sub>4</sub>", NO2 = "NO<sub>2</sub>", AG = "Ag<sup>+</sup>", CL = "Cl<sup>−</sup>";
const ice = M.ICE, [eh, , ec] = M.HI_EQ[0];

export const PAGES = [
  {
    kicker: "7장", title: "평형", sub: "정반응과 역반응이 균형을 이룬다",
    body: `
      <p class="lede">많은 반응은 끝까지 진행되지 않습니다. 반응은 두 방향으로 동시에 일어나며, 두 방향의 속도가 같아지는 지점에서 멈춘 것처럼 보입니다. 이것이 <b>화학 평형</b>입니다.</p>
      <p>상자에는 처음에 A(파란색)인 분자가 ${AB.N}개 들어 있습니다. A는 B(빨간색)로 바뀌고, B는 다시 A로 바뀝니다: A ⇌ B. 처음에는 정반응만 일어날 수 있습니다. B가 늘어날수록 역반응이 빨라지고, 결국 A가 B로 바뀌는 횟수와 B가 A로 바뀌는 횟수가 정확히 같아집니다.</p>
      <p>그때부터는 A ${AB.N * AE}개 대 B ${AB.N * BE}개 정도로 개수가 거의 변하지 않지만, 개별 분자는 여전히 바뀝니다. 겉으로는 달라 보이지 않아도 반응이 멈춘 것은 아닙니다.</p>
      <p>이 단원에서는 평형을 설명하고, <i>Q</i>와 <i>K</i>로 평형을 나타내고, 평형 상태의 양을 계산하고, 평형이 교란에 어떻게 반응하는지 예측하며, 같은 개념을 물에 녹는 염에 적용합니다.</p>`,
    cam: { target: [ST.box + 0.9, -0.3, 0], az: 12, el: 9, dist: 39 }, lit: 'molB', look: {}, scene: 'box',
    fig: "닫힌 용기 속의 A ⇌ B",
  },
  {
    kicker: '7.1', title: "평형은 동적이다", sub: "반응 속도는 같고, 양은 일정하다",
    body: `
      <p class="lede">가역 과정은 정반응 속도와 역반응 속도가 같을 때 <b>평형</b>에 도달합니다. 이때 두 과정은 계속되지만 양은 일정하게 유지됩니다.</p>
      <p>밀폐된 병 속의 물은 증발하고 응축합니다. 포화 용액 속의 염은 녹고 석출됩니다. 액체 위의 기체는 녹아 들어가고 빠져나옵니다. 어느 경우든 아무것도 빠져나갈 수 없는 닫힌 계에서만 정상 상태에 이릅니다.</p>
      <p>그림에서 A ⇌ B는 속도 <i>k</i><sub>f</sub>[A]로 정반응이, 속도 <i>k</i><sub>r</sub>[B]로 역반응이 일어나며,</p>
      <table class="data">
        <tr><th><i>k</i><sub>f</sub></th><td>${AB.kf.toFixed(2)} s<sup>−1</sup></td><th><i>k</i><sub>r</sub></th><td>${AB.kr.toFixed(2)} s<sup>−1</sup></td></tr>
      </table>
      <p><i>t</i> = 0에서 [A] = ${AB.total.toFixed(2)} M, [B] = 0입니다. 정반응 속도는 ${f(M.rateF(AB.total), 3)} M/s이고 역반응 속도는 0입니다. A가 소모되면 정반응 속도는 줄고, B가 쌓이면 역반응 속도는 커집니다. 두 속도는 ${f(M.RATE_EQ, 3)} M/s에서 만나며, 이때 [A] = ${f(AE)} M, [B] = ${f(BE)} M입니다.</p>
      <p>같아지는 것은 <i>속도</i>이지 <i>농도</i>가 아닙니다. 여기서는 B가 A의 세 배입니다. 평형에서는 모든 반응물과 생성물이 존재하며, 색, 압력, 고체의 질량 같은 관찰 가능한 성질은 더 이상 변하지 않습니다.</p>`,
    cam: { target: [ST.box + 1.2, -0.6, 0], az: -6, el: 3, dist: 38 }, lit: 'rates', look: {}, scene: 'box',
    fig: "속도가 만나고, 농도가 일정해진다",
  },
  {
    kicker: '7.2', title: "반응이 진행되는 방향", sub: "더 빠른 방향이 우세하다가, 속도가 같아지면 멈춘다",
    body: `
      <p class="lede">정반응 속도가 역반응 속도보다 크면 전체적으로 반응물이 생성물로 바뀝니다. 역반응 속도가 더 크면 생성물이 반응물로 바뀝니다. 두 속도가 같으면 알짜 변화가 없으며, 계는 평형 상태입니다.</p>
      <p>그림은 같은 반응을 반대쪽에서 출발하여 두 번 실행합니다.</p>
      <table class="data">
        <tr><th></th><th>[A]<sub>0</sub> (M)</th><th>[B]<sub>0</sub> (M)</th><th>정반응 속도</th><th>역반응 속도</th><th>알짜 변화</th></tr>
        <tr><td>실행 1</td><td>${S1[0]}</td><td>${S1[1]}</td><td>${f(M.rateF(S1[0]), 3)}</td><td>${f(M.rateR(S1[1]), 3)}</td><td>A → B</td></tr>
        <tr><td>실행 2</td><td>${S2[0]}</td><td>${S2[1]}</td><td>${f(M.rateF(S2[0]), 3)}</td><td>${f(M.rateR(S2[1]), 3)}</td><td>B → A</td></tr>
      </table>
      <p>속도의 단위는 M/s입니다. 실행 1은 B를, 실행 2는 A를 만들며, 둘 다 [A] = ${f(AE)} M, [B] = ${f(BE)} M에서 끝납니다. 같은 원자가 같은 부피, 같은 온도에 있기만 하면 어느 방향에서 출발해도 같은 평형에 도달합니다.</p>
      <p>농도-시간 그래프에서 평형은 모든 곡선이 평평해진 지점입니다. 곡선이 만날 필요는 없습니다. 교차는 두 농도가 우연히 같아지는 순간을 나타낼 뿐입니다.</p>`,
    cam: { target: [ST.dir + 2.5, 2.3, 0], az: -6, el: 3, dist: 22 }, lit: 'run2', look: {}, scene: 'dir',
    fig: "두 번의 실험, 하나의 평형",
  },
  {
    kicker: '7.3', title: "반응 지수와 K", sub: "혼합물이 어디에 있고 어디로 향하는가",
    body: `      <p class="lede">반응 <i>a</i>A + <i>b</i>B ⇌ <i>c</i>C + <i>d</i>D에서 <b>반응 지수</b>는 생성물을 반응물로 나눈 값이며, 각각 계수만큼 거듭제곱합니다.</p>
      <div class="eq">${tex(String.raw`Q_c = \frac{[\mathrm{C}]^c[\mathrm{D}]^d}{[\mathrm{A}]^a[\mathrm{B}]^b}`)}</div>
      <p><i>Q</i>는 언제든 계산할 수 있습니다. 평형에서는 일정한 값을 갖는데, 이것이 <b>평형 상수</b> <i>K</i>이며 반응과 온도에만 의존합니다. 기체의 경우 부분 압력으로 <i>Q</i><sub>p</sub>와 <i>K</i><sub>p</sub>를 구합니다.</p>
      <p><b>순수한 고체와 순수한 액체는 식에서 제외</b>하며, 용매인 물도 제외합니다. 이들의 농도는 변하지 않기 때문입니다. CaCO<sub>3</sub>(s) ⇌ CaO(s) + CO<sub>2</sub>(g)에서 <i>K</i><sub>c</sub> = [CO<sub>2</sub>]이고 <i>K</i><sub>p</sub> = <i>P</i><sub>CO<sub>2</sub></sub>입니다.</p>
      <p><i>Q</i>와 <i>K</i>를 비교하면 혼합물이 어느 쪽으로 진행하는지 알 수 있습니다.</p>
      <table class="data">
        <tr><td><i>Q</i> &lt; <i>K</i></td><td>생성물이 너무 적음: 정반응 진행</td></tr>
        <tr><td><i>Q</i> &gt; <i>K</i></td><td>생성물이 너무 많음: 역반응 진행</td></tr>
        <tr><td><i>Q</i> = <i>K</i></td><td>평형 상태: 알짜 변화 없음</td></tr>
      </table>
      <p>그림(로그 눈금)에서 실행 1은 <i>Q</i> = ${S1[1]}/${S1[0]} = ${f(M.Qab(S1), 3)}에서 시작해 올라가고, 실행 2는 ${f(M.Qab(S2), 0)}에서 시작해 내려갑니다. 둘 다 <i>K</i> = [B]/[A] = ${M.K_AB}에서 멈춥니다. <i>K</i> 값은 단위 없이 씁니다.</p>`,
    cam: { target: [ST.dir + 2.5, -3.4, 0], az: -6, el: 3, dist: 22 }, lit: 'kline', look: {}, scene: 'q',
    fig: "Q가 K에 가까워진다",
  },
  {
    kicker: '7.4', title: "K 계산하기", sub: "평형에서 측정한 양으로부터",
    body: `
      <p class="lede">계가 평형에 이르면 모든 농도(또는 부분 압력)를 한 번 측정하여 식에 넣습니다. 그 결과가 <i>K</i>입니다.</p>
      <p>430 °C에서 H<sub>2</sub>(g) + I<sub>2</sub>(g) ⇌ 2HI(g), 출발 조건이 다른 세 번의 실험(M):</p>
      <table class="data">
        <tr><th></th><th>초기 [${H2}], [${I2}], [HI]</th><th>평형 [${H2}], [${I2}], [HI]</th><th><i>K</i><sub>c</sub></th></tr>
        ${HX.map((e, k) => `<tr><td>${k + 1}</td><td>${e.map(v => v.toFixed(3)).join(', ')}</td><td>${HT[k].join(', ')}</td><td>${f(M.kFrom(HT[k]), 1)}</td></tr>`).join('')}
      </table>
      <p>실험 1의 경우:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_c &= \frac{[\mathrm{HI}]^2}{[\mathrm{H_2}][\mathrm{I_2}]} \\ &= \frac{(${HT[0][2]})^2}{(${HT[0][0]})(${HT[0][1]})} = ${f(M.kFrom(HT[0]), 1)}\end{aligned}`)}</div>
      <p>출발 조건이 어떻든, HI만으로 시작하더라도, 모든 실험은 자료의 정밀도 범위 안에서 같은 <i>K</i>를 줍니다. 그림의 막대는 이 값들로 수렴합니다.</p>
      <p><b>압력으로 구하기.</b> ${N2O4}와 ${NO2}가 들어 있는 플라스크가 평형일 때 <i>P</i><sub>NO<sub>2</sub></sub> = ${M.KP_EX.pNO2} atm, <i>P</i><sub>N<sub>2</sub>O<sub>4</sub></sub> = ${M.KP_EX.pN2O4} atm이므로 <i>K</i><sub>p</sub> = ${M.KP_EX.pNO2}²/${M.KP_EX.pN2O4} = ${f(M.KP_EX.Kp)}입니다.</p>`,
    cam: { target: [ST.hi + 2.7, 2.1, 0], az: -14, el: 10, dist: 21 }, lit: 'exp3', look: {}, scene: 'hi',
    fig: "세 가지 출발, 하나의 K",
  },
  {
    kicker: '7.5', title: "K의 크기", sub: "어느 쪽이 유리한가",
    body: `
      <p class="lede"><i>K</i>가 크면 평형에서 생성물이 유리하고, <i>K</i>가 작으면 반응물이 유리합니다.</p>
      <p>A ⇌ B에서 <i>K</i> = [B]/[A]는 평형에서의 분자 수의 비입니다. 각 상자에는 ${M.MAG.N}가 들어 있습니다.</p>
      <table class="data">
        <tr><th><i>K</i></th>${M.MAG.Ks.map((K, k) => `<td>${['9', '1', '1/9'][k]}</td>`).join('')}</tr>
        <tr><th>B : A</th>${M.MAG.Ks.map(K => `<td>${M.magB(K)} : ${M.MAG.N - M.magB(K)}</td>`).join('')}</tr>
      </table>
      <p>분자들은 A 하나와 B 하나씩 자리를 계속 바꾸므로 비가 유지됩니다. 실제 <i>K</i> 값의 범위는 훨씬 넓습니다.</p>
      <table class="data">
        <tr><th>반응, 25 °C</th><th><i>K</i></th></tr>
        ${M.BIG.map(r => `<tr><td>${r.eq}</td><td>≈ 10<sup>${r.log10K < 0 ? '−' : ''}${Math.abs(Math.round(r.log10K))}</sup></td></tr>`).join('')}
        <tr><td>AgCl(s) ⇌ ${AG}(aq) + ${CL}(aq)</td><td>${sci(M.KSP.AgCl)}</td></tr>
      </table>
      <p><i>K</i> ≫ 1이면 반응은 사실상 완결까지 진행되고, <i>K</i> ≪ 1이면 생성물이 거의 만들어지지 않습니다.</p>
      <p><i>K</i>는 속도에 대해서는 아무것도 말해 주지 않습니다. 수소와 산소는 섞여 있어도 몇 년 동안 반응하지 않을 수 있습니다. <i>K</i>는 결국 어디에 도달하는지만 알려 줍니다.</p>`,
    cam: { target: [ST.mag, 0.1, 0], az: 8, el: 13, dist: 36 }, lit: 'bigK', look: {}, scene: 'mag',
    fig: "K = 9, 1, 1/9",
  },
  {
    kicker: '7.6', title: "평형 결합하기", sub: "뒤집고, 곱하고, 더하기",
    body: `
      <p class="lede">반응을 뒤집거나, 계수를 바꾸거나, 더하면 평형 상수는 세 가지 규칙에 따라 바뀝니다.</p>
      <table class="data">
        <tr><th>반응식의 변경</th><th>새 <i>K</i></th></tr>
        <tr><td>반응을 뒤집는다</td><td>1/<i>K</i></td></tr>
        <tr><td>모든 계수에 <i>n</i>을 곱한다</td><td><i>K</i><sup><i>n</i></sup></td></tr>
        <tr><td>두 반응식을 더한다</td><td><i>K</i><sub>1</sub><i>K</i><sub>2</sub></td></tr>
      </table>
      <p>각 규칙은 평형 상수식에서 나옵니다. 뒤집으면 분수가 거꾸로 됩니다. 계수를 두 배로 하면 모든 항이 제곱됩니다. 더하면 두 분수가 합쳐지고, 공통 물질은 약분됩니다.</p>
      <p><b>예.</b> (1) A ⇌ B, <i>K</i><sub>1</sub> = ${sci(M.PROPS.K1)}; (2) B ⇌ C, <i>K</i><sub>2</sub> = ${sci(M.PROPS.K2)}.</p>
      <table class="data">
        <tr><td>A ⇌ C</td><td><i>K</i><sub>1</sub><i>K</i><sub>2</sub> = ${f(M.K_SUM)}</td></tr>
        <tr><td>B ⇌ A</td><td>1/<i>K</i><sub>1</sub> = ${sci(M.K_REV)}</td></tr>
        <tr><td>2A ⇌ 2B</td><td><i>K</i><sub>1</sub><sup>2</sup> = ${sci(M.K_POW)}</td></tr>
      </table>
      <p>그림의 로그 눈금에서 반응을 더하면 화살표가 이어지고, 뒤집으면 화살표가 반대로 뒤집히며, 계수를 두 배로 하면 복사본이 겹쳐 쌓입니다.</p>`,
    cam: { target: [ST.props + 1.1, 0.1, 0], az: -6, el: 3, dist: 22 }, lit: 'overall', look: {}, scene: 'props',
    fig: "로그 눈금으로 본 K",
  },
  {
    kicker: '7.7', title: "평형 농도", sub: "ICE 표",
    body: `      <p class="lede"><i>K</i>와 처음 양이 주어지면 <b>ICE 표</b>(처음, 변화, 평형)로 평형에서의 양을 구할 수 있습니다.</p>
      <p>7.4의 실험 1은 ${H2}와 ${I2}를 각각 ${HX[0][0].toFixed(3)} M씩 가지고 시작합니다. ${H2} <i>x</i> M이 반응한다고 하면, 계수가 변화량을 정합니다.</p>
      <table class="data">
        <tr><th></th><th>${H2}</th><th>${I2}</th><th>2HI</th></tr>
        <tr><td>I</td><td>${HX[0][0].toFixed(3)}</td><td>${HX[0][1].toFixed(3)}</td><td>0</td></tr>
        <tr><td>C</td><td>−<i>x</i></td><td>−<i>x</i></td><td>+2<i>x</i></td></tr>
        <tr><td>E</td><td>${HX[0][0].toFixed(3)} − <i>x</i></td><td>${HX[0][1].toFixed(3)} − <i>x</i></td><td>2<i>x</i></td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}${M.HI.K} &= \frac{(2x)^2}{(${HX[0][0].toFixed(3)} - x)^2} \\ \frac{2x}{${HX[0][0].toFixed(3)} - x} &= \sqrt{${M.HI.K}} = ${f(ice.rootK, 3)} \\ x &= ${f(ice.x, 4)}\end{aligned}`)}</div>
      <p>따라서 [${H2}] = [${I2}] = ${p3(eh)} M, [HI] = ${p3(ec)} M이며, 이는 7.4에서 측정한 값입니다.</p>
      <p><b><i>K</i>가 작을 때.</b> ${N2O4}(g) ⇌ 2${NO2}(g), <i>K</i><sub>c</sub> = ${sci(M.SMALL.K)}, ${M.SMALL.n0.toFixed(2)} M ${N2O4}에서 시작: 4<i>x</i><sup>2</sup>/(${M.SMALL.n0.toFixed(2)} − <i>x</i>) = <i>K</i>. 반응하는 양이 적으므로 ${M.SMALL.n0.toFixed(2)} − <i>x</i> ≈ ${M.SMALL.n0.toFixed(2)}로 놓습니다: <i>x</i> ≈ ${tex.inline(String.raw`\sqrt{${sciT(M.SMALL.K)}/4}`)} = ${f(M.SMALL.xApprox, 4)}. 이는 ${M.SMALL.n0.toFixed(2)}의 ${f(M.SMALL.pct, 1)}%로, 근삿값을 믿어도 될 만큼 작습니다(정확한 값은 ${f(M.SMALL.xExact, 4)}).</p>`,
    cam: { target: [ST.hi + 2.6, -5.2, 0], az: -6, el: 3, dist: 19 }, lit: 'change', look: {}, scene: 'ice',
    fig: "초기, 변화, 평형",
  },
  {
    kicker: '7.8', title: "평형을 그려 보기", sub: "입자 세기",
    body: `      <p class="lede">닫힌 상자의 입자 그림은 데이터처럼 읽을 수 있습니다. 입자 종류별로 개수를 세어 <i>Q</i>를 계산하세요.</p>
      <p>A<sub>2</sub>(g) + B<sub>2</sub>(g) ⇌ 2AB(g)에서 <i>Q</i> = [AB]²/([A<sub>2</sub>][B<sub>2</sub>])입니다. 각 농도는 개수를 부피로 나눈 값입니다. 양쪽의 분자 수가 같으면 부피가 약분되므로 개수를 그대로 대입할 수 있습니다.</p>
      <table class="data">
        <tr><th></th><th>A<sub>2</sub></th><th>B<sub>2</sub></th><th>AB</th><th><i>Q</i></th></tr>
        ${M.PART.boxes.map((b, k) => `<tr><td>${['start', 'equilibrium', "또 다른 혼합물"][k]}</td><td>${b[0]}</td><td>${b[1]}</td><td>${b[2]}</td><td>${M.qPart(b)}</td></tr>`).join('')}
      </table>
      <p>가운데 상자는 평형 상태입니다. ${M.PART.boxes[1][2]}²/(${M.PART.boxes[1][0]} × ${M.PART.boxes[1][1]}) = ${M.K_PART} = <i>K</i>. 모든 상자에는 같은 수의 A 원자 ${2 * M.PART.boxes[0][0]}개와 B 원자 ${2 * M.PART.boxes[0][1]}개가 들어 있으며, 배열만 다릅니다.</p>
      <p>왼쪽 상자(<i>Q</i> = 0 &lt; <i>K</i>)는 AB를 만듭니다. 오른쪽 상자(<i>Q</i> = ${M.qPart(M.PART.boxes[2])} &gt; <i>K</i>)는 AB가 다시 A<sub>2</sub>와 B<sub>2</sub>로 바뀌어, 가운데 상자와 같아질 때까지 AB 쌍이 하나씩 줄어듭니다.</p>
      <p>평형 상태의 그림에는 항상 생성물 입자뿐 아니라 반응물 입자도 있습니다. 각각의 개수는 <i>K</i>의 크기를 반영합니다.</p>`,
    cam: { target: [ST.part, 0, 0], az: 6, el: 12, dist: 37 }, lit: 'equil', look: {}, scene: 'part',
    fig: "A₂ + B₂ ⇌ 2AB, 입자 수 세기",
  },
  {
    kicker: '7.9', title: "르 샤틀리에 원리", sub: "평형은 되받아 밀어낸다",
    body: `      <p class="lede"><b>르 샤틀리에 원리</b>: 평형 상태의 계가 교란을 받으면, 그 교란을 일부 상쇄하는 방향으로 이동합니다.</p>
      <p>${N2O4}(g) ⇌ 2${NO2}(g)의 Δ<i>H</i>° = +57.2 kJ/mol로, 정반응은 흡열 반응입니다. ${NO2}는 갈색이고 ${N2O4}는 무색이므로, 평형 이동이 색 변화로 나타납니다. 그림은 세 가지 자극(M)을 줍니다.</p>
      <table class="data">
        <tr><th>자극</th><th>이동</th><th>새 [${N2O4}], [${NO2}]</th></tr>
        <tr><td>${NO2} 첨가</td><td>${N2O4} 쪽으로</td><td>${f(NS.s1[0], 3)}, ${f(NS.s1[1], 3)}</td></tr>
        <tr><td>부피를 절반으로 줄임</td><td>기체 분자 수가 적은 쪽으로: ${N2O4}</td><td>${f(NS.s2[0], 3)}, ${f(NS.s2[1], 3)}</td></tr>
        <tr><td>온도를 높임</td><td>흡열 방향으로: ${NO2}</td><td>${f(NS.s3[0], 3)}, ${f(NS.s3[1], 3)}</td></tr>
      </table>
      <p>첨가한 ${NO2}는 일부만 소모됩니다. [${NO2}]는 처음보다 높은 값에서 안정됩니다. 부피를 절반으로 줄이면 두 농도가 모두 두 배가 되고, 이후 평형 이동이 늘어난 밀집도를 일부 줄입니다.</p>
      <p>그 밖의 자극:</p>
      <table class="data">
        <tr><td>생성물을 제거하거나 반응물을 첨가</td><td>생성물 쪽으로 이동</td></tr>
        <tr><td>온도를 낮춤</td><td>발열 방향으로 이동</td></tr>
        <tr><td>촉매 첨가</td><td>이동 없음. 평형에 더 빨리 도달함</td></tr>
        <tr><td>부피 일정한 상태에서 비활성 기체 첨가</td><td>이동 없음. 농도가 변하지 않음</td></tr>
        <tr><td>양쪽의 기체 몰수가 같을 때 부피 변화</td><td>이동 없음</td></tr>
      </table>`,
    cam: { target: [ST.stress + 2.7, 2.2, 0], az: -6, el: 3, dist: 22 }, lit: 'no2', look: {}, scene: 'stress',
    fig: "세 가지 변화, 세 가지 이동",
  },
  {
    kicker: '7.10', title: "Q로 보는 르 샤틀리에 원리", sub: "자극은 Q나 K를 움직이고, 계는 그에 따라 이동한다",
    body: `      <p class="lede">7.9의 모든 평형 이동은 7.3의 규칙을 따릅니다. 자극이 주어지면 <i>Q</i> ≠ <i>K</i>가 되고, 반응은 둘이 다시 같아질 때까지 진행됩니다.</p>
      <p>${N2O4} ⇌ 2${NO2}에서 <i>Q</i> = [${NO2}]²/[${N2O4}]이고, 처음 온도에서 <i>K</i> = ${M.NO.K1.toFixed(2)}입니다.</p>
      <table class="data">
        <tr><th>자극</th><th>직후의 <i>Q</i></th><th><i>K</i></th><th>결론</th></tr>
        <tr><td>${NO2} 첨가</td><td>${f(NS.s1in[1], 2)}²/${f(NS.s1in[0], 2)} = ${f(M.Qno(...NS.s1in), 2)}</td><td>${M.NO.K1.toFixed(2)}</td><td><i>Q</i> &gt; <i>K</i>: 역반응</td></tr>
        <tr><td>부피를 절반으로 줄임</td><td>${f(M.Qno(...NS.s2in), 2)}</td><td>${M.NO.K1.toFixed(2)}</td><td><i>Q</i> &gt; <i>K</i>: 역반응</td></tr>
        <tr><td>가열</td><td>${f(M.Qno(...NS.s2), 2)}</td><td>${M.NO.K2.toFixed(2)}</td><td><i>Q</i> &lt; <i>K</i>: 정반응</td></tr>
      </table>
      <p>부피를 절반으로 줄이면 모든 농도가 두 배가 됩니다. 분자는 제곱이 되고 분모는 그렇지 않으므로 <i>Q</i>는 두 배가 됩니다: (2[${NO2}])²/(2[${N2O4}]) = 2<i>Q</i>.</p>
      <p>농도나 부피를 바꾸면 <i>Q</i>는 변하지만 <i>K</i>는 변하지 않습니다. <i>K</i>를 바꾸는 것은 온도 변화뿐입니다. 여기서는 정반응이 흡열 반응이므로 가열하면 <i>K</i>가 커집니다. 발열 반응이라면 가열할 때 <i>K</i>가 작아집니다.</p>`,
    cam: { target: [ST.stress + 2.7, -3.95, 0], az: -6, el: 3, dist: 22 }, lit: 'qno', look: {}, scene: 'qk',
    fig: "Q가 K에서 벗어났다가 되돌아온다",
  },
  {
    kicker: '7.11', title: "용해 평형", sub: "용해도곱, Ksp",
    body: `      <p class="lede"><b>포화 용액</b>에서는 고체가 녹는 속도와 이온이 그 위에서 다시 결합하는 속도가 같습니다. 이때의 평형 상수가 <b>용해도곱</b> <i>K</i><sub>sp</sub>입니다.</p>
      <p>AgCl(s) ⇌ ${AG}(aq) + ${CL}(aq). 고체는 식에 쓰지 않습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_{sp} &= [\mathrm{Ag^+}][\mathrm{Cl^-}] \\ &= ${sciT(M.KSP.AgCl)}\ \ \text{at }25\,{}^\circ\mathrm{C}\end{aligned}`)}</div>
      <p><b>몰 용해도</b> <i>s</i>는 1 L당 녹는 고체의 몰수입니다. AgCl 1 mol은 ${AG} 1 mol과 ${CL} 1 mol을 내므로 <i>s</i>² = <i>K</i><sub>sp</sub>, <i>s</i> = ${sci(M.S_AGCL, 3)} M입니다.</p>
      <p><b>이온 비가 다를 때.</b> Ag<sub>2</sub>CrO<sub>4</sub>(s) ⇌ 2${AG}(aq) + CrO<sub>4</sub><sup>2−</sup>(aq), <i>K</i><sub>sp</sub> = ${sci(M.KSP.Ag2CrO4)}. [CrO<sub>4</sub><sup>2−</sup>] = <i>s</i>, [${AG}] = 2<i>s</i>이면:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}(2s)^2 s = 4s^3 &= ${sciT(M.KSP.Ag2CrO4)} \\ s &= ${sciT(M.S_AG2CRO4, 2)}\ \mathrm{M}\end{aligned}`)}</div>
      <p>Ag<sub>2</sub>CrO<sub>4</sub>는 <i>K</i><sub>sp</sub>가 더 작지만 더 많이 녹습니다. 이온 비가 같은 염끼리만 <i>K</i><sub>sp</sub>로 용해도를 비교하고, 그렇지 않으면 <i>s</i>를 비교하세요.</p>
      <p>반대로도 구할 수 있습니다. 측정한 용해도로 <i>K</i><sub>sp</sub>를 구할 수 있습니다.</p>`,
    cam: { target: [ST.sat - 2.1, 0.2, 0], az: 10, el: 16, dist: 19 }, lit: 'ions', look: {}, scene: 'sat',
    fig: "포화 AgCl",
  },
  {
    kicker: '7.12', title: "공통 이온 효과", sub: "이미 들어 있는 이온은 용해도를 낮춘다",
    body: `      <p class="lede">염은 자신의 이온 중 하나가 이미 들어 있는 용액에서 덜 녹습니다.</p>
      <p>AgCl을 물 대신 ${M.KSP.NaCl.toFixed(2)} M NaCl에 녹입니다. NaCl에서 나온 ${CL}가 르 샤틀리에의 예측대로 AgCl(s) ⇌ ${AG} + ${CL}을 고체 쪽으로 밀어 줍니다. <i>K</i><sub>sp</sub>는 변하지 않지만 용해도는 변합니다.</p>
      <table class="data">
        <tr><th></th><th>I</th><th>C</th><th>E</th></tr>
        <tr><td>[${AG}]</td><td>0</td><td>+<i>s</i></td><td><i>s</i></td></tr>
        <tr><td>[${CL}]</td><td>${M.KSP.NaCl.toFixed(2)}</td><td>+<i>s</i></td><td>${M.KSP.NaCl.toFixed(2)} + <i>s</i></td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}${sciT(M.KSP.AgCl)} &= s\,(${M.KSP.NaCl.toFixed(2)} + s) \approx ${M.KSP.NaCl.toFixed(2)}\,s \\ s &= ${sciT(M.S_COMMON)}\ \mathrm{M}\end{aligned}`)}</div>
      <p><i>s</i>는 매우 작아서 ${M.KSP.NaCl.toFixed(2)} + <i>s</i> ≈ ${M.KSP.NaCl.toFixed(2)}입니다. 물에서는 <i>s</i> = ${sci(M.S_AGCL, 2)} M이므로, 공통 이온 때문에 용해도가 약 ${Math.round(M.COMMON_RATIO / 100) * 100}분의 1로 줄어듭니다.</p>
      <p>그림의 오른쪽 비커에는 ${CL}와 Na<sup>+</sup>가 가득 차 있어서, 결정에서 떨어져 나온 ${AG}는 곧 다시 붙잡힙니다.</p>`,
    cam: { target: [ST.sat, 0.2, 0], az: 0, el: 14, dist: 28 }, lit: 'common', look: {}, scene: 'common',
    fig: "물과 NaCl 용액 속의 AgCl",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const conc = c => { const t = M.boxT(c), [a, b] = M.abConc(AB.total, 0, t); return { t, a, b }; };
const dirQ = (c, k) => { const t = M.dirT(c), y = M.abConc(...M.DIR.starts[k], t); return [['t', `${f(t, 1)} s`], ['[A]', `${f(y[0], 3)} M`], ['[B]', `${f(y[1], 3)} M`], ['Q', f(M.Qab(y), 3)], ["정반응 − 역반응", `${f(M.rateF(y[0]) - M.rateR(y[1]), 3)} M/s`]]; };
const hiF = k => s => { const y = M.HI_RUNS[k](M.hiT(s.c)); return [['[H₂]', `${f(y[0], 4)} M`], ['[I₂]', `${f(y[1], 4)} M`], ['[HI]', `${f(y[2], 4)} M`], ["Qc", y[0] * y[1] > 1e-9 ? f(M.kFrom(y), 1) : '∞'], ["Kc", `${M.HI.K}`]]; };
const noF = s => { const t = M.noT(s.c), [n, d, K] = M.noAt(t); return [['t', `${f(t, 1)} s`], ['[N₂O₄]', `${f(n, 3)} M`], ['[NO₂]', `${f(d, 3)} M`], ['Q', f(M.Qno(n, d), 3)], ['K', f(K)]]; };
const magF = k => () => { const K = M.MAG.Ks[k], b = M.magB(K); return [['K', ['9', '1', '1/9'][k]], ['B', `${b}`], ['A', `${M.MAG.N - b}`], ['B/A', f(b / (M.MAG.N - b), 3)]]; };
const partF = k => () => { const b = M.PART.boxes[k]; return [['A₂', `${b[0]}`], ['B₂', `${b[1]}`], ['AB', `${b[2]}`], ["Q = AB²/(A₂·B₂)", `${M.qPart(b)}`], ['K', `${M.K_PART}`]]; };
const sciP = (x, n = 2) => sci(x, n).replace(/<sup>(.*?)<\/sup>/, (_, e) => e.replace(/[−\d]/g, ch => '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['−0123456789'.indexOf(ch)]));
export const PLATES = {
  box: { text: `닫힌 상자: 아무것도 드나들 수 없으므로 ${AB.N} 분자는 서로 바뀔 수만 있습니다. 닫힌 계여야 가역 반응이 평형에 도달할 수 있습니다.`, facts: s => { const t = M.boxT(s.c), nb = M.countB(t); return [['t', `${f(t, 1)} s`], ['A', `${AB.N - nb}`], ['B', `${nb}`]]; } },
  molA: { text: "반응물 A의 분자들. 각 분자는 kf에 비례하는 확률로 무작위로 B가 됩니다. A가 많을수록 B가 더 빨리 생깁니다.", facts: s => { const { a } = conc(s.c); return [['[A]', `${f(a, 3)} M`], ["정반응 속도 kf[A]", `${f(M.rateF(a), 3)} M/s`]]; } },
  molB: { text: "생성물 B의 분자들. 각 분자는 kr에 비례하는 확률로 다시 A가 됩니다. 방금 바뀐 분자는 잠시 부풀어 오릅니다.", facts: s => { const { b } = conc(s.c); return [['[B]', `${f(b, 3)} M`], ["역반응 속도 kr[B]", `${f(M.rateR(b), 3)} M/s`]]; } },
  conc: { text: "[A]는 줄고 [B]는 늘다가 둘 다 점선에서 일정해집니다. 평형에서는 일정하게 유지되지만 같지는 않습니다.", facts: s => { const { t, a, b } = conc(s.c); return [['t', `${f(t, 1)} s`], ['[A]', `${f(a, 3)} M`], ['[B]', `${f(b, 3)} M`], ["평형에서", `${f(AE)} M, ${f(BE)} M`]]; } },
  rates: { text: "정반응 속도 kf[A]는 A가 소모되면서 줄고, 역반응 속도 kr[B]는 B가 쌓이면서 늘어납니다. 둘이 만나는 곳에서는 알짜 변화가 없습니다. 바로 평형입니다.", facts: s => { const { a, b } = conc(s.c); return [['forward', `${f(M.rateF(a), 3)} M/s`], ['reverse', `${f(M.rateR(b), 3)} M/s`], ["평형에서", `각각 ${f(M.RATE_EQ, 3)} M/s`]]; } },
  run1: { text: "실험 1은 대부분 A로 시작합니다. 정반응 속도가 더 커서 속도가 같아질 때까지 B가 생깁니다.", facts: s => dirQ(s.c, 0) },
  run2: { text: "실험 2는 대부분 B로 시작합니다. 역반응 속도가 더 커서 A가 생깁니다. 결과는 실험 1이 끝나는 곳과 같습니다.", facts: s => dirQ(s.c, 1) },
  kline: { text: `K는 평형에서 Q가 갖는 값으로, 이 온도에서 이 반응은 ${M.K_AB}입니다. 선 아래에서는 Q < K이므로 반응이 정반응으로 진행되고, 선 위에서는 역반응으로 진행됩니다.`, facts: () => [["K = kf/kr", `${M.K_AB}`], ["평형에서의 [B]/[A]", `${f(BE)}/${f(AE)}`]] },
  exp1: { text: "실험 1: H₂와 I₂를 같은 양으로 넣고 HI는 없음. Q가 K에 도달할 때까지 HI가 생성됩니다.", facts: hiF(0) },
  exp2: { text: "실험 2: H₂를 I₂의 두 배로 넣음. I₂는 거의 다 소모되지만 같은 K가 나옵니다.", facts: hiF(1) },
  exp3: { text: "실험 3: HI만 넣음. Q는 무한대에서 시작하고 반응은 역방향으로 진행되어 같은 K에 이릅니다.", facts: hiF(2) },
  ice: { text: "시간에 따른 실험 1. H₂와 I₂는 함께 줄어들고(처음 양과 계수가 같음), HI는 두 배 빠르게 늘어납니다.", facts: s => { const y = M.HI_RUNS[0](M.hiT(s.c)); return [["[H₂] = [I₂]", `${f(y[0], 4)} M`], ['[HI]', `${f(y[2], 4)} M`]]; } },
  change: { text: "ICE 표의 C 행: 계수비 1 : 1 : 2에 따라 H₂와 I₂는 각각 x만큼 줄고 HI는 2x만큼 늘어납니다.", facts: () => [['x', `${f(ice.x, 4)} M`], ['2x', `${f(2 * ice.x, 4)} M`], ["평형에서의 [H₂]", `${f(eh, 4)} M`]] },
  bigK: { text: "K = 9: 평형에서 B가 A의 아홉 배입니다. 생성물이 유리합니다.", facts: magF(0) },
  oneK: { text: "K = 1: 평형에서 A와 B의 양이 같습니다.", facts: magF(1) },
  smallK: { text: "K = 1/9: A가 B의 아홉 배입니다. 반응물이 유리하지만 생성물은 항상 어느 정도 존재합니다.", facts: magF(2) },
  step1: { text: "반응 (1), A ⇌ B. 화살표는 log K₁입니다. 반응을 뒤집으면 부호가 바뀌고, 반응을 두 배로 하면 값도 두 배가 됩니다.", facts: () => [['K₁', sciP(M.PROPS.K1)], ["log K₁", f(Math.log10(M.PROPS.K1))]] },
  step2: { text: "반응 (2), B ⇌ C, 또는 반응 (1)의 복사본 하나 더. 반응 (1) 뒤에 이어 붙입니다.", facts: () => [['K₂', sciP(M.PROPS.K2)], ["log K₂", f(Math.log10(M.PROPS.K2))]] },
  overall: { text: "전체 반응. 로그 눈금에서 이 반응의 K는 위에 있는 화살표들의 합입니다. 반응을 더하면 K는 곱해집니다.", facts: s => [['now', ["A ⇌ C: K₁K₂", "B ⇌ A: 1/K₁", "2A ⇌ 2B: K₁²"][M.propPhase(s.c)]], ['K', [f(M.K_SUM), sciP(M.K_REV), sciP(M.K_POW)][M.propPhase(s.c)]]] },
  start: { text: "A₂와 B₂만 있을 때: Q = 0으로 K보다 작으므로 AB가 생성됩니다.", facts: partF(0) },
  equil: { text: "평형 상태: Q = K가 되는 개수입니다. 분자들은 계속 반응하지만, AB가 생성되는 속도와 분해되는 속도가 같습니다.", facts: partF(1) },
  other: { text: "같은 원자들이지만 AB가 평형일 때보다 많습니다: Q > K이므로 AB가 A₂와 B₂로 분해됩니다.", facts: partF(2) },
  n2o4: { text: "N₂O₄, 무색. NO₂를 더하거나 부피를 절반으로 줄이면 늘어나고, 혼합물을 가열하면 줄어듭니다.", facts: noF },
  no2: { text: "NO₂, 갈색. N₂O₄ 하나에서 두 개가 생기며 열을 흡수합니다. 어떤 변화를 주든 계는 그 변화를 일부 상쇄합니다.", facts: noF },
  qno: { text: "Q = [NO₂]²/[N₂O₄]. NO₂를 더하거나 부피를 절반으로 줄이면 Q가 K보다 커지고, Q = K가 될 때까지 반응이 역방향으로 진행됩니다.", facts: noF },
  kno: { text: "농도나 부피가 변해도 K는 그대로입니다. 정반응이 흡열 반응이므로 가열하면 K가 커지고, Q가 K보다 작아져 NO₂가 더 생성됩니다.", facts: () => [["가열 전의 K", f(M.NO.K1)], ["가열 후의 K", f(M.NO.K2)], ['ΔH°', "+57.2 kJ/mol"]] },
  beaker: { text: "순수한 물 속의 포화 AgCl: 바닥에는 고체, 용액에는 이온이 있으며, 용해와 침전이 같은 속도로 일어납니다.", facts: () => [["Ksp", sciP(M.KSP.AgCl)], ["몰 용해도", `${sciP(M.S_AGCL, 3)} M`]] },
  solid: { text: "고체 AgCl, 이온 결정 격자. 고체의 \"농도\"는 변하지 않으므로 Ksp에 포함하지 않습니다. 고체가 조금이라도 있기만 하면 양은 상관없습니다.", facts: () => [["Ksp = [Ag⁺][Cl⁻]", sciP(M.KSP.AgCl)]] },
  ions: { text: "용액 속의 Ag⁺(파랑)와 Cl⁻(빨강). 이온이 결정에서 떨어져 나오고 다른 이온은 결정에 다시 붙습니다. 포화 용액에서는 두 속도가 같습니다.", facts: () => [["[Ag⁺] = [Cl⁻] = s", `${sciP(M.S_AGCL, 3)} M`], ['[Ag⁺][Cl⁻]', sciP(M.KSP.AgCl)]] },
  beaker2: { text: "0.10 M NaCl 속의 포화 AgCl. Ksp는 같지만 녹는 AgCl의 양은 훨씬 적습니다.", facts: () => [["Ksp", sciP(M.KSP.AgCl)], ['solubility', `${sciP(M.S_COMMON)} M`]] },
  solid2: { text: "NaCl 용액 속의 고체 AgCl. Ag⁺가 떨어져 나와도 곧바로 Cl⁻를 만나기 때문에 떨어져 나오는 이온이 더 적습니다.", facts: () => [["이 경우의 용해도", `${sciP(M.S_COMMON)} M`], ["물에서", `${sciP(M.S_AGCL)} M`]] },
  ions2: { text: "소수의 Ag⁺ 이온. NaCl 때문에 [Cl⁻]가 0.10 M 근처로 고정되므로 [Ag⁺]는 Ksp/0.10이 되어야 합니다.", facts: () => [["[Ag⁺] = Ksp/[Cl⁻]", `${sciP(M.S_COMMON)} M`]] },
  common: { text: "녹은 NaCl에서 나온 Na⁺(회색)와 Cl⁻. Cl⁻가 공통 이온이고, Na⁺는 관여하지 않습니다.", facts: () => [['[Cl⁻]', `${M.KSP.NaCl.toFixed(2)} M`], ["용해도 감소", `약 ${Math.round(M.COMMON_RATIO / 100) * 100}배`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/equilibrium.mjs
