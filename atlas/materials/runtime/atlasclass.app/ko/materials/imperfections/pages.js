// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
// a × 10ⁿ in HTML, and in TeX
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const V = M.VAC, F1 = M.FICK1, CB = M.CARB;
const TK = V.tC + M.K0, D950 = M.CARB_D;

export const PAGES = [
  {
    kicker: "2장", title: "결함과 확산", sub: "완벽한 결정은 없고, 원자는 움직인다",
    body: `
      <p class="lede">1장의 완벽한 결정은 존재하지 않습니다. 실제 결정에는 빠진 원자, 여분의 원자, 외부 원자, 어긋난 면이 있으며, 그런 결함이 결정이 어떻게 거동하는지를 상당 부분 정합니다.</p>
      <p>그림은 그중 두 가지가 작용하는 모습을 보여 줍니다. 왼쪽에서는 격자점 하나가 비어 있는데, 이것이 <b>공공</b>입니다. 이웃(빨간색)이 거기로 거듭 뛰어들고, 공공은 반대쪽으로 떠돕니다. 오른쪽에서는 작은 원자(파란색)가 더 큰 원자들 사이의 틈에 있다가 틈에서 틈으로 뜁니다.</p>
      <p>둘 다 <b>확산</b>, 즉 고체 속을 원자가 움직이는 현상입니다. 강철을 표면 경화하는 방법이고, 도펀트가 실리콘 속으로 들어가는 방식이며, 뜨거운 금속이 서서히 변하는 이유입니다.</p>
      <p>이 단원은 점, 선, 경계 결함을 정리한 다음 확산을 측정합니다. 픽의 법칙과, 온도에 따라 확산이 급격히 빨라지는 방식입니다.</p>`,
    cam: { target: [ST.vac, 0.2, 0], az: 0, el: 10, dist: 46 }, lit: 'jumper', look: {}, scene: 'vac',
    fig: "움직이는 공공과 침입 원자",
  },
  {
    kicker: '2.1', title: "공공", sub: "얼마나 많은 자리가 비어 있는가",
    body: `
      <p class="lede"><b>공공</b>은 원자가 없는 격자점입니다. 공공은 제조 실수가 아닙니다. 절대 영도보다 높은 모든 결정에는 얼마간 있어야 하는데, 공공이 더하는 무질서가 자유 에너지를 낮추기 때문입니다. 평형 개수는 온도에 따라 가파르게 늘어납니다.</p>
      <div class="eq">${tex(String.raw`N_v = N\exp\!\left(-\frac{Q_v}{kT}\right)`)}</div>
      <p><i>N</i>은 원자 자리의 수, <i>Q<sub>v</sub></i>는 공공 하나를 만드는 에너지, <i>k</i> = ${(M.KB * 1e5).toFixed(2)} × 10<sup>−5</sup> eV/(atom·K)는 볼츠만 상수, <i>T</i>는 켈빈 온도입니다.</p>
      <p><b>예제: ${V.tC} °C의 구리.</b> <i>Q<sub>v</sub></i> = ${V.Qv} eV/atom, 이 온도에서 ρ = ${V.rho} g/cm<sup>3</sup>, <i>A</i> = ${V.A} g/mol. 세제곱미터당 자리 수:</p>
      <div class="eq">${tex(String.raw`N = \frac{N_A\rho}{A} = \frac{(6.022\times10^{23})(${V.rho}\times10^{6}\ \text{g/m}^3)}{${V.A}\ \text{g/mol}} = ${sciT(M.VAC_N, 3)}\ \text{m}^{-3}`)}</div>
      <div class="eq">${tex(String.raw`N_v = (${sciT(M.VAC_N, 3)})\exp\!\left[-\frac{${V.Qv}}{(${(M.KB * 1e5).toFixed(2)}\times10^{-5})(${TK})}\right] = ${sciT(M.VAC_NV)}\ \text{m}^{-3}`)}</div>
      <p>자리의 약 ${sci(M.VAC_FR)}가 비어 있으며, 대략 ${Math.round(1 / M.VAC_FR / 100) * 100}분의 1입니다. 실온에서 평형 비율은 ${sci(M.VAC_RT, 1)} 근처입니다. 원자가 자리 사이의 틈에 끼어 들어갈 수도 있는데, 이것이 <b>자기 침입 원자</b>입니다. 금속에서는 격자를 크게 일그러뜨리므로 훨씬 드뭅니다.</p>`,
    cam: { target: [ST.vacT, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'cu1000', look: {}, scene: 'vacT',
    fig: "온도에 따른 공공",
  },
  {
    kicker: '2.2', title: "고체 속의 불순물", sub: "고용체, 그리고 조성을 세는 방법",
    body: `
      <p class="lede">순수한 금속은 실제로 쓰이는 일이 드뭅니다. 대부분은 다른 원소를 일부러 녹여 넣은 <b>합금</b>입니다. 첨가한 원자가 새로운 구조를 만들지 않고 모체 결정에 들어맞으면 그 결과가 <b>고용체</b>입니다.</p>
      <p><b>치환형</b> 고용체에서는 용질 원자(빨간색, 왼쪽)가 모체 원자의 자리를 차지합니다. <b>흄-로더리 규칙</b>은 이것이 넓은 범위에서 가능한 조건을 말해 줍니다. 원자 반지름이 약 ±${M.HR.size}% 이내이고, 결정 구조가 같고, 전기 음성도가 비슷하고, 원자가가 비슷해야 합니다.</p>
      <table class="data">
        <tr><th>모체, 용질</th><th>반지름 차이</th><th>구조</th><th>전기 음성도</th><th>결과</th></tr>
        ${M.PAIRS.map(([a, b, r1, r2, st, en, v]) => `<tr><td>${a}, ${b}</td><td>${f(M.sizeDiff(r1, r2), 0)}%</td><td>${st}</td><td>${en}</td><td>${v}</td></tr>`).join('')}
      </table>
      <p><b>침입형</b> 고용체에서는 작은 원자(빨간색, 오른쪽)가 모체 원자 사이의 틈에 자리합니다. 철 속의 탄소가 핵심 사례입니다. 탄소는 격자를 변형시키므로 조금밖에 녹지 않으며, 그 조금이 강철을 만듭니다.</p>
      <p>조성은 <b>무게 백분율</b> 또는 <b>원자 백분율</b>로 나타냅니다. 무게 백분율을 원자 백분율로 바꾸려면,</p>
      <div class="eq">${tex(String.raw`C_1' = \frac{C_1A_2}{C_1A_2 + C_2A_1}\times100`)}</div>
      <p>알루미늄 속 구리 ${M.ALCU.C} wt%의 경우: ${tex.inline(String.raw`C'_\text{Cu} = \frac{(${M.ALCU.C})(${M.ALCU.A_al})}{(${M.ALCU.C})(${M.ALCU.A_al}) + (${100 - M.ALCU.C})(${M.ALCU.A_cu})}\times100 = ${f(M.ALCU_AT)}`)} at% Cu: 무게로 짐작되는 것보다 원자 수가 적은데, 구리 원자가 더 무겁기 때문입니다.</p>`,
    cam: { target: [ST.solutes, 0.4, 0], az: 0, el: 6, dist: 46 }, lit: 'subst', look: {}, scene: 'solutes',
    fig: "치환형과 침입형 고용체",
  },
  {
    kicker: '2.3', title: "전위", sub: "선 결함, 그리고 금속이 휘는 방식",
    body: `
      <p class="lede"><b>전위</b>는 선 결함입니다. 그 둘레에서 격자가 어긋나 있는 원자의 줄입니다. <b>칼날 전위</b>에서는 여분의 반평면(빨간색)이 결정에 끼어 들어 전위선에서 끝나며, 이는 ⊥로 표시합니다.</p>
      <p>결정의 윗부분을 한쪽으로, 아랫부분을 반대쪽으로 밀어 보세요(파란색). 전위는 윗부분 전체가 한꺼번에 미끄러질 필요가 없게 해 줍니다. 대신 여분의 반평면 옆의 결합이 한 줄씩 짝을 바꾸고, 전위는 <b>슬립면</b>을 따라 미끄러집니다. 전위가 결정을 빠져나가면 윗부분은 원자 간격 하나만큼 움직인 것이 됩니다.</p>
      <p>그 간격이 <b>버거스 벡터</b> <b><i>b</i></b>이며, 격자 변형의 크기와 방향입니다. 칼날 전위에서 <b><i>b</i></b>는 선에 수직이고, <b>나사 전위</b>에서는 평행하며 면들이 경사로처럼 선 둘레를 나선으로 감습니다. 실제 전위 대부분은 <b>혼합형</b>입니다. FCC 구리에서 <b><i>b</i></b>는 면 대각선의 절반입니다. <i>a</i>√2/2 = ${f(M.BURGERS, 4)} nm.</p>
      <p>한 줄씩 움직이면 면 전체를 미끄러뜨리는 데 필요한 힘의 작은 일부만 듭니다. 그래서 실제 금속은 완벽한 결정이 필요로 하는 응력보다 수백에서 수천 배 낮은 응력에서 항복합니다. 소성 변형은 전위의 운동<i>입니다</i>(4장).</p>`,
    cam: { target: [ST.edge, 0, 0], az: 0, el: 2, dist: 30 }, lit: 'halfplane', look: {}, scene: 'edge',
    fig: "미끄러져 가는 칼날 전위",
  },
  {
    kicker: '2.4', title: "결정립계와 결정립 크기", sub: "계면 결함, 그리고 그것을 보는 방법",
    body: `
      <p class="lede">면 결함에는 여러 종류가 있습니다. 한쪽에 이웃 원자가 없는 자유 <b>표면</b>, 방향이 다른 두 결정립이 만나는 <b>결정립계</b>, 한쪽 격자가 다른 쪽의 거울상인 <b>쌍정 경계</b>입니다.</p>
      <p>결정립계의 원자는 결합이 덜 단단하므로 경계에는 에너지가 있고 안쪽의 결정립보다 반응성이 큽니다. 금속을 연마하고 산으로 부식시키면 경계가 먼저 공격받습니다. 현미경으로 보면 어두운 선으로 나타나고(그림), 선으로 둘러싸인 모양 하나하나가 결정립입니다.</p>
      <p>결정립 크기는 <b>ASTM 결정립 크기 번호</b> <i>G</i>로 나타냅니다. 100× 배율에서 이미지 1제곱인치당 결정립이 <i>n</i>개이며,</p>
      <div class="eq">${tex(String.raw`n = 2^{G-1}`)}</div>
      <p><i>G</i>가 클수록 결정립이 더 많고 더 작습니다. <i>G</i> = ${M.ASTM.G}이면 100×에서 <i>n</i> = ${M.ASTM_N} 결정립/in<sup>2</sup>입니다. 다른 배율 <i>M</i>에서는 (100/<i>M</i>)<sup>2</sup>을 곱합니다. ${M.ASTM.mag}×에서는 ${f(M.ASTM_NM, 1)} 결정립/in<sup>2</sup>입니다.</p>`,
    cam: { target: [ST.bounds + 0.6, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'onegrain', look: {}, scene: 'bounds',
    fig: "현미경 사진 속의 결정립계",
  },
  {
    kicker: '2.5', title: "확산 메커니즘", sub: "원자가 한 자리에서 다음 자리로 가는 방법",
    body: `
      <p class="lede">원자는 자기 자리에서 1초에 수십억 번 진동합니다. 이따금 결합을 끊고 뛸 만큼의 에너지를 얻습니다. 금속 속 확산의 대부분은 두 가지 메커니즘이 맡습니다.</p>
      <p><b>공공 확산</b>(왼쪽): 원자가 이웃한 공공과 자리를 바꿉니다. 원자와 공공은 반대 방향으로 흐릅니다. 모체 원자가 움직이는 방식(<b>자기 확산</b>)이고 치환형 용질이 움직이는 방식이므로, 속도는 공공이 몇 개인지에 달려 있고, 공공의 수는 온도에 따라 늘어납니다(2.1).</p>
      <p><b>침입 확산</b>(오른쪽): 탄소, 수소, 질소 같은 작은 원자(파란색)가 침입형 틈에서 다음 틈으로 뜁니다. 뛰어들 빈 틈이 늘 있고 작은 원자가 더 쉽게 빠져나가므로, 침입 확산은 대개 공공 확산보다 훨씬 빠릅니다.</p>
      <p>둘 다 <b>활성화 에너지</b>가 필요합니다. 이웃 원자 사이를 비집고 지나가는 데 드는 에너지입니다. 확산이 온도에 그토록 가파르게 의존하는 이유가 이 한 가지 사실입니다(2.8).</p>`,
    cam: { target: [ST.vac, 0.2, 0], az: 12, el: 18, dist: 42 }, lit: 'interstitial', look: {}, scene: 'vac',
    fig: "공공 확산과 침입 확산",
  },
  {
    kicker: '2.6', title: "정상 상태 확산", sub: "픽의 제1법칙",
    body: `
      <p class="lede">원자는 모든 방향으로 뛰지만, 한쪽에 더 많이 있으면 그쪽에서 멀어지는 방향으로 뛰는 원자가 더 많습니다. 알짜 흐름은 농도 기울기를 따라 내려갑니다.</p>
      <p><b>확산 선속</b> <i>J</i>는 단위 시간에 단위 면적을 지나가는 질량(또는 원자 수)입니다. 분포가 시간에 따라 변하지 않을 때, 즉 <b>정상 상태</b>에서는 <b>픽의 제1법칙</b>이 성립합니다.</p>
      <div class="eq">${tex(String.raw`J = -D\frac{dC}{dx}`)}</div>
      <p><i>D</i>는 <b>확산 계수</b>(m<sup>2</sup>/s)입니다. 음의 부호는 원자가 농도가 낮은 쪽으로 흐른다는 뜻입니다.</p>
      <p><b>예제.</b> 700 °C의 강판을 탄소가 확산해 지나가며, 이때 <i>D</i> = ${sci(F1.D, 1)} m<sup>2</sup>/s입니다. 탄소가 풍부한 표면에서 ${F1.x[0] * 1e3} mm와 ${F1.x[1] * 1e3} mm 아래의 농도는 ${F1.C[0]}와 ${F1.C[1]} kg/m<sup>3</sup>입니다.</p>
      <div class="eq">${tex(String.raw`J = -(${sciT(F1.D, 1)})\,\frac{${F1.C[1]} - ${F1.C[0]}}{(${F1.x[1] * 1e3} - ${F1.x[0] * 1e3})\times10^{-3}} = ${sciT(M.J1)}\ \frac{\text{kg}}{\text{m}^2\cdot\text{s}}`)}</div>
      <p>수소 정제가 이 방식으로 이루어집니다. 얇은 팔라듐 판을 수소만 빠르게 확산해 지나가므로 반대편의 기체는 순수합니다.</p>`,
    cam: { target: [ST.fick1, -1, 0], az: 0, el: 6, dist: 34 }, lit: 'carbon', look: {}, scene: 'fick1',
    fig: "판을 통과하는 정상 상태 확산",
  },
  {
    kicker: '2.7', title: "비정상 상태 확산", sub: "픽의 제2법칙, 그리고 표면 경화",
    body: `
      <p class="lede">실제의 확산은 대부분 정상 상태가 아닙니다. 분포가 시간에 따라 변합니다. 이때는 <b>픽의 제2법칙</b>이 지배합니다.</p>
      <div class="eq">${tex(String.raw`\frac{\partial C}{\partial t} = D\,\frac{\partial^2 C}{\partial x^2}`)}</div>
      <p>처음 농도가 <i>C</i><sub>0</sub>인 두꺼운 고체에서 표면을 <i>C<sub>s</sub></i>로 유지하면, 해는 <b>오차 함수</b> erf를 씁니다.</p>
      <div class="eq">${tex(String.raw`\frac{C_x - C_0}{C_s - C_0} = 1 - \operatorname{erf}\!\left(\frac{x}{2\sqrt{Dt}}\right)`)}</div>
      <p><b>침탄</b>은 탄소가 풍부한 기체에 강철을 담가 표면을 경화합니다. <b>예제.</b> ${CB.C0} wt% C인 강철을 ${CB.tC} °C에서 표면을 ${CB.Cs} wt% C로 유지합니다. ${CB.x * 1e3} mm 깊이가 ${CB.Cx} wt% C가 되기까지 얼마나 걸릴까요? ${CB.tC} °C에서 FCC 철 속 탄소의 <i>D</i> = ${sci(D950, 3)} m<sup>2</sup>/s입니다(2.8에서).</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{${CB.Cx} - ${CB.C0}}{${CB.Cs} - ${CB.C0}} &= ${f(M.CARB_RATIO, 4)} = 1 - \operatorname{erf}(z)\\ \operatorname{erf}(z) &= ${f(1 - M.CARB_RATIO, 4)} \;\Rightarrow\; z = ${f(M.CARB_Z, 3)}\\ t &= \frac{x^2}{4Dz^2} = \frac{(${sciT(CB.x, 1)})^2}{4(${sciT(D950, 3)})(${f(M.CARB_Z, 3)})^2} = ${sciT(M.CARB_T, 3)}\ \text{s} \approx ${f(M.CARB_T / 3600, 1)}\ \text{h}\end{aligned}`)}</div>
      <p>그림은 시간을 흘려 보냅니다. 빨간색 분포가 안으로 스며들어 ${f(M.CARB_T / 3600, 1)} h에 ${CB.x * 1e3} mm(파란색)에서 ${CB.Cx} wt%를 넘습니다. 깊이는 √(<i>Dt</i>)에 비례해 늘어납니다. 깊이가 두 배가 되려면 네 배의 시간이 걸립니다.</p>`,
    cam: { target: [ST.fick2, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'carb', look: {}, scene: 'fick2',
    fig: "강철 속으로 확산하는 탄소",
  },
  {
    kicker: '2.8', title: "온도와 확산 계수", sub: "D = D₀ exp(−Q_d/RT)",
    body: `
      <p class="lede">모든 도약에는 활성화 에너지가 필요하므로 확산 계수는 온도에 따라 지수적으로 커집니다.</p>
      <div class="eq">${tex(String.raw`D = D_0\exp\!\left(-\frac{Q_d}{RT}\right),\qquad \log D = \log D_0 - \frac{Q_d}{2.3R}\left(\frac1T\right)`)}</div>
      <p>log <i>D</i>를 1/<i>T</i>에 대해 그리면 각 쌍은 기울기가 −<i>Q<sub>d</sub></i>/2.3<i>R</i>인 직선이 됩니다. 더 가파른 직선일수록 활성화 에너지가 큽니다.</p>
      <table class="data">
        <tr><th>확산 원자</th><th>모체</th><th><i>D</i><sub>0</sub> (m<sup>2</sup>/s)</th><th><i>Q<sub>d</sub></i> (kJ/mol)</th><th>900 °C에서의 <i>D</i></th></tr>
        ${M.DIFF.map(d => `<tr><td>${d[0]}</td><td>${d[1]}</td><td>${sci(d[2], 2)}</td><td>${f(d[3] / 1000, 1)}</td><td>${sci(M.Dof(d, 900 + M.K0), 2)}</td></tr>`).join('')}
      </table>
      <p>침입형인 탄소는 철이 자기 격자 속에서 확산하는 것보다 몇 자릿수나 빠르게 확산합니다. 또 탄소는 FCC 철보다 BCC 철에서 더 빠르게 움직입니다. BCC 격자가 덜 촘촘히 채워져 있기 때문입니다. (900 °C에서 철은 FCC이며, 그 온도에서의 BCC 행은 직선을 연장한 값입니다.)</p>
      <p><b>예제.</b> ${CB.tC} °C의 FCC 철 속 탄소:</p>
      <div class="eq">${tex(String.raw`D = (2.3\times10^{-5})\exp\!\left[-\frac{148{,}000}{(8.314)(${CB.tC + M.K0})}\right] = ${sciT(D950, 3)}\ \text{m}^2/\text{s}`)}</div>`,
    cam: { target: [ST.arr, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'd1', look: {}, scene: 'arr',
    fig: "확산의 아레니우스 그래프",
  },
];

export const PLATES = {
  vacancy: { text: "똑같은 원자로 된 격자에서 한 자리가 비어 있습니다. 이웃이 뛰어들 때마다 빈 자리가 옮겨 갑니다.", facts: () => [["공공 비율, 1000 °C의 Cu", sci(M.VAC_FR)]] },
  jumper: { text: "지금 뛰는 원자: 결합을 끊고, 두 이웃 사이를 비집고 지나, 공공에 내려앉습니다.", facts: () => [['mechanism', "공공 확산"]] },
  interstitial: { text: "더 큰 원자로 된 격자의 틈에 있는 작은 원자가 틈에서 틈으로 뜁니다. 공공은 필요 없습니다.", facts: () => [['mechanism', "침입 확산"], ['examples', "금속 속의 C, H, N"]] },
  vcurve: { text: "구리(Q_v = 0.9 eV)의 평형 공공 비율 exp(−Q_v/kT), 로그 눈금.", facts: s => { const tc = M.vacTC(M.U(s, 'vacT')); return [['T', `${tc.toFixed(0)} °C`], ['N_v/N', sci(M.vacFrac(V.Qv, tc + M.K0))]]; } },
  cu1000: { text: "풀이 예제: 1000 °C의 구리.", facts: () => [['N', `${sci(M.VAC_N, 3)} m⁻³`], ['N_v', `${sci(M.VAC_NV)} m⁻³`]] },
  subst: { text: "구리 속의 니켈: 크기가 비슷하고, 둘 다 FCC이며, 전기 음성도와 원자가도 비슷합니다. 어떤 비율로도 섞입니다.", facts: () => [["반지름 차이", `${f(M.sizeDiff(0.1278, 0.1246), 1)}%`]] },
  inter: { text: "BCC 철 속의 탄소: 탄소 원자가 틈에 있습니다. 틈이 탄소 원자보다 작아서 아주 조금만 녹습니다.", facts: () => [["최대 용해도", "0.022 wt% C"]] },
  crystal: { text: "전위선 방향에서 정면으로 본 결정: 점 하나가 원자의 기둥 하나입니다.", facts: () => [] },
  halfplane: { text: "여분의 반평면. 끝나는 곳이 전위선이며, 그 둘레의 격자는 위쪽에서 압축되고 아래쪽에서 늘어납니다.", facts: () => [["버거스 벡터", "선에 수직(칼날)"], ["b, 구리", `${f(M.BURGERS, 4)} nm`]] },
  shear: { text: "결정에 가해지는 전단 응력. 전위를 슬립면을 따라 한 줄의 결합씩 움직입니다.", facts: () => [] },
  micro: { text: "현미경으로 본 부식된 금속 표면. 경계가 더 빨리 부식되어 어두운 선으로 보입니다.", facts: () => [["ASTM G", "100×에서 n = 2^(G−1)/in²"]] },
  onegrain: { text: "결정립 하나: 모든 방향이 다른 방향의 결정립에 둘러싸인 단결정.", facts: () => [] },
  plate: { text: "한쪽에는 탄소가 풍부한 기체, 반대쪽에는 탄소가 적은 기체가 있는 강판. 분포가 더 이상 변하지 않을 때까지 유지합니다.", facts: () => [['T', "700 °C"], ['D', `${sci(F1.D, 1)} m²/s`]] },
  carbon: { text: "판 속의 탄소 원자, 왼쪽에 더 많습니다. 각각 제멋대로 움직이지만 알짜 흐름은 오른쪽입니다.", facts: () => [] },
  profile: { text: "정상 상태에서 농도는 판을 가로질러 직선으로 떨어집니다. 두 점은 측정한 점입니다.", facts: () => [['dC/dx', `mm당 ${f((F1.C[1] - F1.C[0]) / ((F1.x[1] - F1.x[0]) * 1e3), 2)} kg/m³`]] },
  flux: { text: "선속: 정상 상태에서는 모든 깊이에서 같습니다.", facts: () => [['J', `${sci(M.J1)} kg/(m²·s)`]] },
  carb: { text: "1.20 wt% C로 유지한 표면에서 강철 속으로 들어가는 탄소. 분포는 √(Dt)에 비례해 늘어나는 오차 함수입니다.", facts: s => { const t = M.carbT(M.U(s, 'fick2')); return [['t', `${(t / 3600).toFixed(1)} h`], ["0.5 mm에서의 C", `${f(M.conc(CB.x, t))} wt%`]]; } },
  target: { text: "목표: 0.5 mm에서 0.80 wt% C. 파란색 곡선은 목표에 도달한 순간의 분포입니다.", facts: () => [['t', `${f(M.CARB_T / 3600, 1)} h`], ["950 °C에서의 D", `${sci(D950, 3)} m²/s`]] },
  ...Object.fromEntries(M.DIFF.map((d, k) => [`d${k}`, { text: `${d[1]} 속에서 확산하는 ${d[0]}: ${d[4] ? 'interstitial' : "공공을 통해"}.`, facts: () => [['D₀', `${sci(d[2], 2)} m²/s`], ['Q_d', `${f(d[3] / 1000, 1)} kJ/mol`], ["900 °C에서의 D", `${sci(M.Dof(d, 900 + M.K0), 2)} m²/s`]] }])),
};
