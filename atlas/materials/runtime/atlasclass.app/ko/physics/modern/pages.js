// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
// scientific notation: HTML, and the same inside tex
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const nuc = (A, Z, s) => `<sup>${A}</sup><sub>${Z}</sub>${s}`;
const L = M.LEVELS;

export const PAGES = [
  {
    kicker: "19장", title: "현대 물리학", sub: "광자, 원자, 원자핵",
    body: `
      <p class="lede">1900년 무렵, 빛과 원자는 파동과 입자의 물리가 말하던 대로 행동하지 않게 되었다. 빛은 에너지 덩어리로 도착했다. 원자 속 전자는 정해진 준위에만 있을 수 있었다. 원자핵은 무작위한 순간에 쪼개졌다.</p>
      <p>그림에서 수소 원자의 전자가 준위 3에서 준위 2로 내려온다. 전자는 ${f(M.dE(3, 2), 2)} eV를 잃고, 그 에너지는 파장 ${f(M.lamOf(M.dE(3, 2)), 0)} nm의 광자 하나가 되어 나간다. 붉은빛이다. 우주 어디의 수소 원자든 정확히 이 색을 내며, 천문학자들은 이것으로 별에서 수소를 찾아낸다.</p>
      <p>이 단원은 그 생각을 빛에서 원자핵까지 따라간다. 광자와 물질파, 원자의 에너지 준위와 그것이 만드는 스펙트럼, 뜨거운 물체의 빛, 금속에서 전자를 떼어 내는 빛, 전자에 부딪혀 튕기는 광자, 그리고 쪼개지고 합쳐지고 붕괴하며 에너지를 내놓는 원자핵 자체를 다룬다.</p>`,
    cam: { target: [ST.spec + 0.1, -1.0, 0], az: 10, el: 6, dist: 30 }, lit: 'emitted', look: {}, scene: 'spec',
    fig: "전자가 한 준위 내려온다",
  },
  {
    kicker: '19.1', title: "양자론과 파동–입자 이중성", sub: "빛은 광자로 이루어지고, 물질에는 파장이 있다",
    body: `
      <p class="lede">빛은 파동이다. 회절하고 간섭한다. 그러나 흡수되고 방출될 때는 <b>광자</b>라는 덩어리로 일어난다. 광자는 질량도 전하도 없고, 진동수가 정하는 에너지를 가진다:</p>
      <div class="eq">${tex(String.raw`E = hf = \frac{hc}{\lambda}`)}</div>
      <p><i>h</i>는 플랑크 상수로, ${sci(M.H)} J·s 또는 ${sci(M.H_EV)} eV·s이다. eV와 nm 단위로는 <i>hc</i> = ${M.HC} eV·nm이므로 광자 에너지를 빠르게 구할 수 있다.</p>
      <p><b>예제.</b> 파장 ${M.PH.lam} nm인 초록빛:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f &= \frac{c}{\lambda} = ${ts(M.PH_F)}\ \text{Hz} \\ E &= hf = ${M.PH_E.toFixed(2)}\ \text{eV}\end{aligned}`)}</div>
      <p><i>hc</i>/λ = ${M.HC}/${M.PH.lam}로 구해도 같다. 유리(<i>n</i> = ${M.PH.n.toFixed(2)}) 속에서 광자는 <i>c</i>/<i>n</i> = ${sci(M.PH_V)} m/s로 느려지고 파장은 ${f(M.PH_LAMG, 0)} nm로 짧아지지만, 진동수는 그대로이므로 에너지도 그대로이다.</p>
      <p>광자는 운동량 <i>p</i> = <i>h</i>/λ도 가진다. 드브로이는 이것을 거꾸로 생각했다. 운동량이 <i>p</i>인 모든 입자는 다음과 같은 파장을 가진다:</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{p}`)}</div>
      <p>${sci(M.EL.v)} m/s로 움직이는 전자는 <i>p</i> = ${sci(M.EL_P)} kg·m/s, λ = ${sci(M.EL_LAM)} m로 결정 속 원자 간격과 비슷하므로 결정이 전자를 회절시킨다. 야구공(${f(M.BALL.v, 0)} m/s로 움직이는 ${M.BALL.m} kg)의 파장은 λ = ${sci(M.BALL_LAM)} m로, 너무 작아서 결코 볼 수 없다.</p>
      <p>전자를 한 번에 하나씩 두 슬릿에 쏘아 보자. 전자는 각각 입자처럼 한 점에 닿는다. 그런데 그 점들이 쌓이면 밝고 어두운 무늬가 나타나고, 그 위치는 두 슬릿을 모두 지나는 파동이 간섭하는 바로 그 자리이다. 어느 한 그림만으로는 전체 진실이 아니다. 이것이 <b>파동–입자 이중성</b>이다. 양자론은 또한 원자 속에 붙잡힌 전자처럼 속박된 계의 에너지는 정해진 값만 가질 수 있다고 말한다.</p>`,
    cam: { target: [ST.dual - 0.3, 0.3, 0], az: 4, el: 6, dist: 30 }, lit: 'screen', look: {}, scene: 'dual',
    fig: "전자가 하나씩 간섭무늬를 만든다",
  },
  {
    kicker: '19.2', title: "원자 구조의 보어 모형", sub: "정수배의 파장이 들어맞는 궤도",
    body: `
      <p class="lede">원자는 양성자와 중성자로 이루어진 작고 밀도 높은 원자핵과 그 주위의 전자로 이루어진다. 원자핵은 <sup><i>A</i></sup><sub><i>Z</i></sub>X로 쓴다. <i>Z</i>는 양성자 수(어떤 원소인가)이고 <i>A</i>는 양성자와 중성자의 수를 더한 값이다. 같은 원소의 동위 원소는 <i>Z</i>가 같고 <i>A</i>가 다르다. 전자가 양성자보다 많거나 적은 원자는 이온이다.</p>
      <p>보어의 수소 모형에서 전자는 양성자 주위를 원운동하며, 전자를 계속 돌게 하는 것은 쿨롱 힘이다:</p>
      <div class="eq">${tex(String.raw`\frac{k e^2}{r^2} = \frac{m v^2}{r}`)}</div>
      <p>허용되는 원은 일부뿐이다. 둘레가 전자의 드브로이 파장의 정수배인 원만 허용되며, 그래서 전자의 파동이 스스로 닫히는 정상파가 된다:</p>
      <div class="eq">${tex(String.raw`2\pi r = n\lambda, \quad n = 1, 2, 3, \dots`)}</div>
      <p><b>예제.</b> 가장 작은 궤도는 <i>r</i> = ${sci(M.R1)} m이다. 힘의 식을 속력에 대해 풀고 파장을 구하자:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v &= \sqrt{\frac{k e^2}{m r}} = ${ts(M.bohrV(1))}\ \text{m/s} \\ \lambda &= \frac{h}{mv} = ${ts(M.bohrLam(1))}\ \text{m} \\ 2\pi r &= ${ts(2 * Math.PI * M.R1)}\ \text{m}\end{aligned}`)}</div>
      <p>둘레가 파장 하나와 같다. 이것이 <i>n</i> = 1 궤도이다. 그다음 궤도들의 반지름은 4배, 9배이고, 파장이 2개, 3개 들어간다.</p>
      <p>허용된 궤도마다 고유한 에너지가 있다. 수소의 경우:</p>
      <table class="data">
        <tr><th><i>n</i></th>${L.map((_, i) => `<td>${i + 1}</td>`).join('')}<td>∞</td></tr>
        <tr><th><i>E</i> (eV)</th>${L.map(e => `<td>${f(e, 2)}</td>`).join('')}<td>0</td></tr>
      </table>
      <p>전자가 속박되어 있으므로 에너지는 음수이다. 0은 원자에서 막 벗어난 전자의 에너지이다. 이 모형은 여기서 준위를 설명하는 데만 쓰이며, 오비탈의 모양에 대해서는 아무 말도 하지 않는다.</p>`,
    cam: { target: [ST.bohr - 0.6, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'orbit', look: {}, scene: 'bohr',
    fig: "파장 1개, 2개, 3개가 들어맞는 궤도",
  },
  {
    kicker: '19.3', title: "방출 스펙트럼과 흡수 스펙트럼", sub: "준위 사이를 한 번 뛸 때마다 광자 하나",
    body: `
      <p class="lede">원자 속 전자는 두 준위 사이의 에너지만큼을 정확히 얻거나 잃어야 준위를 바꿀 수 있다. 이것이 빛으로 일어날 때는 광자 하나가 그 에너지를 나른다:</p>
      <div class="eq">${tex(String.raw`hf = \frac{hc}{\lambda} = \Delta E = |E_\text{upper} - E_\text{lower}|`)}</div>
      <p><b>에너지 준위 도표</b>는 각 준위를 그 에너지 높이의 가로대로 그린다. 한 칸 내려오면 광자를 <b>방출</b>하고, 한 칸 올라가면 광자를 <b>흡수</b>한다. 에너지가 그 간격과 같은 광자만 흡수되고, 나머지는 그냥 통과한다.</p>
      <p><b>예제.</b> 그림에서 수소 원자는 전자가 준위 2에 있는 상태로 시작한다:</p>
      <table class="data">
        <tr><th>전이</th><th>Δ<i>E</i> (eV)</th><th>λ = ${M.HC}/Δ<i>E</i> (nm)</th><th></th></tr>
        ${M.SPEC_STEPS.map(([a, b]) => `<tr><td>${a} → ${b}</td><td>${f(M.dE(a, b), 2)}</td><td>${f(M.lamOf(M.dE(a, b)), 0)}</td><td>${b > a ? "흡수, 청록색" : M.lamOf(M.dE(a, b)) > 700 ? "방출, 적외선" : "방출, 빨간색"}</td></tr>`).join('')}
      </table>
      <p>흡수한 에너지 ${f(M.dE(2, 4), 2)} eV는 두 번 내려오며 내보낸 에너지 ${f(M.dE(4, 3), 2)} + ${f(M.dE(3, 2), 2)}와 같다.</p>
      <p>한 원소의 뜨거운 기체는 그 원소 고유의 전이에 해당하는 파장에서만 빛을 낸다. 밝은 선으로 이루어진 <b>방출 스펙트럼</b>이다. 같은 원소의 차가운 기체에 흰빛을 통과시키면 바로 그 파장들이 빠져나간다. 연속된 띠 위에 어두운 선이 생기는 <b>흡수 스펙트럼</b>이다. 원소마다 준위가 달라서, 그 선으로 원소를 알아낼 수 있다.</p>
      <p>전자를 완전히 떼어 내는 데 필요한 에너지가 <b>이온화 에너지</b>이다. 바닥 상태에서 가장 크다. 수소는 <i>n</i> = 1에서 ${f(M.IONIZE, 1)} eV, <i>n</i> = 2에서는 ${f(-L[1], 2)} eV뿐이다.</p>`,
    cam: { target: [ST.spec + 0.1, -1.0, 0], az: 0, el: 4, dist: 30 }, lit: 'levels', look: {}, scene: 'spec',
    fig: "광자 하나를 흡수하고 둘을 방출한다",
  },
  {
    kicker: '19.4', title: "흑체 복사", sub: "뜨거운 물체의 빛은 온도에만 달려 있다",
    body: `
      <p class="lede"><b>흑체</b>는 자기에게 닿는 모든 복사를 흡수한다. 가열하면 연속 스펙트럼의 빛을 내는데, 그 모양은 무엇으로 만들어졌는지와 상관없이 온도에만 달려 있다. 별, 전등 필라멘트, 사람의 피부는 모두 흑체에 가깝다.</p>
      <p>온도가 오르면 흑체는 모든 파장에서 더 많은 복사를 내고, 봉우리는 더 짧은 파장으로 옮겨 간다. 쇠막대가 처음엔 둔한 붉은색으로, 다음엔 주황색으로, 그다음엔 흰색으로 달아오르는 것과 같다. <b>빈의 법칙</b>이 그 봉우리의 위치를 정한다:</p>
      <div class="eq">${tex(String.raw`\lambda_\text{max} = \frac{b}{T}, \quad b = 2.90\times 10^{-3}\ \text{m}\cdot\text{K}`)}</div>
      <table class="data">
        <tr><th></th><th><i>T</i> (K)</th><th>λ<sub>max</sub></th></tr>
        <tr><td>태양 표면</td><td>${M.SUN.T}</td><td>${f(M.SUN_LAM, 0)} nm, 가시광선</td></tr>
        <tr><td>전등 필라멘트</td><td>${M.LAMP.T}</td><td>${f(M.LAMP_LAM, 0)} nm, 적외선</td></tr>
        <tr><td>사람</td><td>${M.BODY.T}</td><td>${f(M.BODY_LAM, 2)} μm, 적외선</td></tr>
      </table>
      <p>복사되는 전체 일률, 곧 곡선 아래 넓이에 표면적을 곱한 값은 온도의 4제곱에 비례해 커진다(<b>슈테판–볼츠만</b>):</p>
      <div class="eq">${tex(String.raw`P = A\sigma T^4, \quad \sigma = 5.67\times 10^{-8}\ \text{W/(m}^2\cdot\text{K}^4)`)}</div>
      <p><b>예제.</b> 반지름 ${sci(M.SUN.R)} m, 온도 ${M.SUN.T} K인 구, 곧 태양:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= 4\pi R^2 = ${ts(M.SUN_A)}\ \text{m}^2 \\ \sigma T^4 &= ${ts(M.SUN_FLUX)}\ \text{W/m}^2 \\ P &= A\sigma T^4 = ${ts(M.SUN_P)}\ \text{W}\end{aligned}`)}</div>
      <p>온도를 두 배로 하면 일률은 2<sup>4</sup> = 16배가 된다. 파동 이론은 흑체가 짧은 파장에서 한없이 복사해야 한다고 예측했다. 플랑크는 에너지가 <i>hf</i>의 덩어리로 방출된다고 가정해 곡선을 바로잡았고, 이것이 양자론의 첫걸음이었다.</p>`,
    cam: { target: [ST.bb, 0.2, 0], az: 0, el: 4, dist: 29 }, lit: 'peak', look: {}, scene: 'bb',
    fig: "더 뜨거울수록 더 밝고 더 푸르다",
  },
  {
    kicker: '19.5', title: "광전 효과", sub: "광자 하나가 전자 하나를 떼어 낸다",
    body: `
      <p class="lede">깨끗한 금속에 빛을 비추면 전자가 튀어나올 수 있다. 이 현상은 빛을 파동으로만 보아서는 설명할 수 없다:</p>
      <p><b>한계 진동수</b>보다 낮으면 빛이 아무리 밝아도 전자가 나오지 않는다. 그보다 높으면 빛이 약해도 전자가 곧바로 나온다. 전자의 최대 운동 에너지는 빛의 밝기가 아니라 진동수에 따라 달라진다. 빛이 더 밝으면 더 빠른 전자가 아니라 더 많은 전자가 나온다.</p>
      <p>아인슈타인의 설명은 이렇다. 광자 하나는 자신의 에너지 <i>hf</i> 전부를 전자 하나에 준다. 전자를 떼어 내는 데는 적어도 금속의 <b>일함수</b> φ가 필요하고, 남은 에너지가 운동 에너지가 된다:</p>
      <div class="eq">${tex(String.raw`K_\text{max} = hf - \phi`)}</div>
      <p><b>예제.</b> 어떤 금속의 일함수가 φ = ${f(M.PE.phi, 2)} eV이다. 이 금속의 한계 진동수와, ${M.PE.lamA} nm와 ${M.PE.lamB} nm의 빛이 일으키는 결과:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}f_0 &= \frac{\phi}{h} = ${ts(M.PE_F0)}\ \text{Hz} \\ E_{${M.PE.lamA}} &= \frac{${M.HC}}{${M.PE.lamA}} = ${M.PE_EA.toFixed(2)}\ \text{eV} \\ K_\text{max} &= ${M.PE_EA.toFixed(2)} - ${M.PE.phi.toFixed(2)} = ${M.PE_KA.toFixed(2)}\ \text{eV} \\ E_{${M.PE.lamB}} &= \frac{${M.HC}}{${M.PE.lamB}} = ${M.PE_EB.toFixed(2)}\ \text{eV} < \phi\end{aligned}`)}</div>
      <p>${M.PE.lamB} nm의 광자는 아무리 밝아도 전자를 떼어 내지 못한다. 전자를 떼어 낼 수 있는 가장 긴 파장은 ${M.HC}/${f(M.PE.phi, 2)} = ${f(M.PE_LAM0, 0)} nm이다.</p>
      <p><i>K</i><sub>max</sub>를 재려면 틈 사이에 전자를 되밀어 내는 방향으로 전압을 걸고, 전류가 막 멈출 때까지 높인다. 이 <b>정지 전압</b>에서는 가장 빠른 전자도 되돌려 보내진다. <i>e</i>Δ<i>V</i><sub>s</sub> = <i>K</i><sub>max</sub>이므로 ${M.PE.lamA} nm에서 Δ<i>V</i><sub>s</sub> = ${f(M.PE_VS, 2)} V이다.</p>
      <p><i>K</i><sub>max</sub>를 <i>f</i>에 대해 그린 그래프는 기울기가 <i>h</i>인 직선이며, 이 기울기는 어떤 금속이든 같다. 이 직선은 <i>f</i>축과 한계 진동수 <i>f</i><sub>0</sub>에서 만나고, 뒤로 연장하면 <i>K</i>축과 −φ에서 만난다.</p>`,
    cam: { target: [ST.photo + 0.5, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'kgraph', look: {}, scene: 'photo',
    fig: "한계 진동수보다 낮으면 전자가 나오지 않는다",
  },
  {
    kicker: '19.6', title: "콤프턴 산란", sub: "광자가 전자에 부딪혀 튕겨 나간다",
    body: `
      <p class="lede">고체 속 전자에 산란된 X선은 입사할 때보다 파장이 길어져 나오고, 더 크게 꺾일수록 더 길어진다. 파동이라면 자신의 파장 그대로 산란할 것이다. 충돌해서 에너지를 내준 입자라면 그렇지 않다.</p>
      <p>콤프턴은 이를 광자와 정지해 있는 자유 전자의 충돌로 보고, 광자에 <i>E</i> = <i>hf</i>와 <i>p</i> = <i>h</i>/λ를 쓰면서 에너지와 운동량이 모두 보존된다고 했다. 산란된 광자는 에너지가 작아지므로 파장이 다음만큼 길어진다.</p>
      <div class="eq">${tex(String.raw`\Delta\lambda = \frac{h}{m_e c}(1 - \cos\theta)`)}</div>
      <p>여기서 θ는 광자가 꺾이는 각이다. <i>h</i>/(<i>m</i><sub>e</sub><i>c</i>) = ${sci(M.H / (M.ME * M.C))} m이므로, 이 이동은 파장이 짧은 X선과 감마선에서만 의미가 있다.</p>
      <p><b>예제.</b> 파장 ${f(M.CO.lam, 4)} nm의 X선 광자가 θ = ${M.CO.th}°로 산란된다:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta\lambda &= \frac{h}{m_e c}(1 - \cos ${M.CO.th}^\circ) \\ &= ${f(M.CO_SHIFT, 5)}\ \text{nm} \\ \lambda' &= ${f(M.CO.lam, 4)} + ${f(M.CO_SHIFT, 5)} = ${f(M.CO_LAM2, 5)}\ \text{nm} \\ E &= ${M.HC}/${f(M.CO.lam, 4)} = ${f(M.CO_E0, 0)}\ \text{keV} \\ E' &= ${M.HC}/${f(M.CO_LAM2, 5)} = ${f(M.CO_E2, 1)}\ \text{keV}\end{aligned}`)}</div>
      <p>전자는 광자가 잃은 ${f(M.CO_KE, 1)} keV를 받아 되튄다. 운동량은 벡터이며 두 축 방향 모두에서 보존된다. 광자는 <i>x</i> 방향으로 <i>p</i> = <i>h</i>/λ = ${sci(M.CO_P0)} kg·m/s로 들어와 <i>y</i> 방향으로 <i>h</i>/λ′ = ${sci(M.CO_P2)} kg·m/s로 나가므로, 전자가 가져야 하는 운동량은(kg·m/s 단위로)</p>
      <div class="eq">${tex(String.raw`\begin{aligned}p_x &= ${ts(M.CO_P0)} \\ p_y &= -${ts(M.CO_P2)} \\ p_e &= \sqrt{p_x^2 + p_y^2} = ${ts(M.CO_PE)} \\ \phi &= \tan^{-1}\frac{|p_y|}{p_x} = ${f(M.CO_PHI, 1)}^\circ\end{aligned}`)}</div>
      <p>전자는 <i>x</i>축 아래쪽 ${f(M.CO_PHI, 1)}° 방향으로 날아간다. 운동량 도표에서는 충돌 전 광자의 운동량이 충돌 후 광자의 운동량과 전자의 운동량을 머리와 꼬리를 이어 더한 것과 같다.</p>`,
    cam: { target: [ST.comp + 0.6, 0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'pdiag', look: {}, scene: 'comp',
    fig: "2차원에서 보존되는 운동량",
  },
  {
    kicker: '19.7', title: "핵분열과 핵융합", sub: "사라진 질량이 에너지가 된다",
    body: `
      <p class="lede">원자핵 속 양성자들은 서로 밀어내는데도 원자핵은 뭉쳐 있다. 이를 붙잡는 것은 <b>강한 핵력</b>으로, 모든 핵자를 가까운 이웃 핵자와 끌어당긴다. 핵반응은 핵자를 재배열한다. 이때 핵자 수, 전하, 운동량, 에너지가 보존되며, 질량도 에너지로 센다:</p>
      <div class="eq">${tex(String.raw`E = mc^2, \quad 1\ \text{u} = 931\ \text{MeV}/c^2`)}</div>
      <p>생성물의 질량이 반응물보다 작으면, 사라진 질량은 에너지가 되어 생성물의 운동 에너지나 광자로 빠져나간다.</p>
      <p><b>핵융합</b>은 가벼운 원자핵을 합친다. 중수소와 삼중수소가 융합하여 헬륨과 중성자가 된다:</p>
      <table class="data">
        <tr><th>반응 전 (u)</th><td><sup>2</sup>H ${M.MU.H2}</td><td><sup>3</sup>H ${M.MU.H3}</td><td>${M.FU_IN.toFixed(6)}</td></tr>
        <tr><th>반응 후 (u)</th><td><sup>4</sup>He ${M.MU.He4}</td><td>n ${M.MU.n}</td><td>${M.FU_OUT.toFixed(6)}</td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta m &= ${M.FU_IN.toFixed(6)} - ${M.FU_OUT.toFixed(6)} \\ &= ${M.FU_DM.toFixed(6)}\ \text{u} \\ E &= (${M.FU_DM.toFixed(6)})(931) \\ &= ${M.FU_E.toFixed(1)}\ \text{MeV}\end{aligned}`)}</div>
      <p>두 생성물은 크기가 같고 방향이 반대인 운동량으로 날아가므로, 가벼운 중성자가 에너지의 대부분인 ${M.FU_KN.toFixed(1)} MeV를 가져가고 헬륨은 ${M.FU_KHE.toFixed(1)} MeV를 가져간다.</p>
      <p><b>핵분열</b>은 무거운 원자핵을 쪼갠다. 느린 중성자 하나를 흡수한 우라늄-235는 쪼개질 수 있다:</p>
      <div class="eq">${tex(String.raw`\text{n} + {}^{235}_{92}\text{U} \rightarrow {}^{141}_{56}\text{Ba} + {}^{92}_{36}\text{Kr} + 3\,\text{n}`)}</div>
      <p>핵자 수(236)와 전하(92)가 맞는다. 질량(${M.MU.U235} u, ${M.MU.Ba141} u, ${M.MU.Kr92} u)을 계산하면 Δ<i>m</i> = ${M.FI_DM.toFixed(6)} u가 남고, 원자핵 하나에서 ${f(M.FI_E, 0)} MeV(${sci(M.FI_J)} J)가 나온다. 여기처럼 입자가 원자핵에 부딪혀 일어나면 <b>유도</b> 핵분열이고, 불안정한 원자핵이 저절로 쪼개지면 <b>자발</b> 핵분열이다. 나온 중성자 3개는 더 많은 원자핵을 쪼갤 수 있다.</p>`,
    cam: { target: [ST.nuc - 0.2, -0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'massbar', look: {}, scene: 'nuc',
    fig: "원자핵이 쪼개지고, 두 원자핵이 합쳐진다",
  },
  {
    kicker: '19.8', title: "핵붕괴와 반감기", sub: "원자핵 하나는 무작위이지만, 많으면 예측할 수 있다",
    body: `
      <p class="lede">불안정한 원자핵은 바깥에서 밀어 주지 않아도 저절로 하나 이상의 다른 원자핵으로 바뀌거나, 같은 원자핵의 더 낮은 에너지 준위로 바뀔 수 있다. 이것이 <b>방사성 붕괴</b>이다.</p>
      <p>원자핵 하나가 언제 붕괴할지는 예측할 수 없다. 같은 동위 원소의 모든 원자핵은 나이와 상관없이 매초 붕괴할 확률이 같다. 원자핵이 많으면 이 확률 때문에 남은 수가 예측 가능하게 줄어든다. <b>반감기</b> <i>t</i><sub>½</sub>는 그중 절반이 붕괴하는 데 걸리는 시간이다:</p>
      <div class="eq">${tex(String.raw`N = N_0 e^{-\lambda t}, \quad \lambda = \frac{\ln 2}{t_{1/2}}`)}</div>
      <p>λ는 <b>붕괴 상수</b>이다. 반감기가 지날 때마다 남은 수가 절반이 되므로, 같은 법칙을 <i>N</i> = <i>N</i><sub>0</sub>(½)<sup><i>t</i>/<i>t</i><sub>½</sub></sup>로 쓸 수도 있다.</p>
      <p><b>예제.</b> 가상의 동위 원소의 반감기가 <i>t</i><sub>½</sub> = ${f(M.DEC.half)} h이고, 시료에 처음 ${sci(M.EX.N0, 1)}개의 원자핵이 있다:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\lambda &= \frac{0.693}{${f(M.DEC.half)}\ \text{h}} = ${M.DEC_L.toFixed(4)}\ \text{h}^{-1} \\ N(${f(M.EX.t)}\ \text{h}) &= ${ts(M.EX.N0, 1)}\,(\tfrac12)^{3} \\ &= ${ts(M.EX_N, 1)} \\ N(${f(M.EX.t2)}\ \text{h}) &= ${ts(M.EX.N0, 1)}\,e^{-${(M.DEC_L * M.EX.t2).toFixed(3)}} \\ &= ${ts(M.EX_N2)}\end{aligned}`)}</div>
      <p>${f(M.EX.t)} h는 반감기 세 번이므로 8분의 1이 남는다. ${f(M.EX.t2)} h는 반감기의 정수배가 아니므로 지수 함수가 필요하다.</p>
      <p>그림은 원자핵 ${M.DEC.N0}개를 따라간다. 반감기가 한 번 지나면 남은 수는 정확히 ${M.DEC.N0 / 2}개가 아니라 ${M.decCount(M.DEC.half)}개이다. 원자핵이 적으면 우연이 드러나기 때문이다. 실제 시료처럼 수십억 개가 있으면 곡선을 거의 정확히 따른다. 반감기는 1초의 몇 분의 일부터 수십억 년까지 다양하다.</p>`,
    cam: { target: [ST.dec, 0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'ncurve', look: {}, scene: 'dec',
    fig: "반감기마다 절반이 남는다",
  },
  {
    kicker: '19.9', title: "방사성 붕괴의 종류", sub: "알파, 베타, 감마",
    body: `
      <p class="lede">원자핵이 어떻게 붕괴하는지는 동위 원소에 따라 다르다. 어떤 붕괴에서든 핵자 수와 전하는 붕괴 전후가 같다.</p>
      <p><b>알파 붕괴.</b> 원자핵이 알파 입자, 곧 헬륨-4 원자핵(양성자 2개, 중성자 2개)을 내놓는다. <i>A</i>는 4, <i>Z</i>는 2 줄어든다.</p>
      <div class="eq">${tex(String.raw`{}^{238}_{92}\text{U} \rightarrow {}^{234}_{90}\text{Th} + {}^{4}_{2}\text{He}`)}</div>
      <p><b>베타 마이너스 붕괴.</b> 원자핵 속의 중성자가 양성자로 바뀌면서 전자와 반중성미자를 내놓는다. <i>A</i>는 그대로이고 <i>Z</i>는 1 늘어난다.</p>
      <div class="eq">${tex(String.raw`{}^{14}_{6}\text{C} \rightarrow {}^{14}_{7}\text{N} + {}^{0}_{-1}e + \bar{\nu}`)}</div>
      <p><b>베타 플러스 붕괴.</b> 양성자가 중성자로 바뀌면서 <b>양전자</b>(전자의 반입자로, 질량은 같고 전하는 +<i>e</i>)와 중성미자를 내놓는다. <i>Z</i>는 1 줄어든다.</p>
      <div class="eq">${tex(String.raw`{}^{22}_{11}\text{Na} \rightarrow {}^{22}_{10}\text{Ne} + {}^{0}_{+1}e + \nu`)}</div>
      <p><b>감마 붕괴.</b> 알파 붕괴나 베타 붕괴 뒤에 들뜬 상태로 남은 원자핵이 더 낮은 준위로 내려오면서 높은 에너지의 광자를 내놓는다. <i>A</i>와 <i>Z</i>는 변하지 않는다.</p>
      <div class="eq">${tex(String.raw`{}^{60}_{28}\text{Ni}^{*} \rightarrow {}^{60}_{28}\text{Ni} + \gamma`)}</div>
      <p>중성미자는 전하가 없고 질량이 거의 없으며 물질과 거의 상호작용하지 않는다. 베타 붕괴에서 중성미자는 에너지의 일부를 가져가며, <b>렙톤 수</b>의 균형도 맞춘다. 전자나 양전자와 그 중성미자는 각각 +1과 −1로 센다.</p>
      <table class="data">
        <tr><th>붕괴</th><th>방출</th><th>Δ<i>A</i></th><th>Δ<i>Z</i></th></tr>
        <tr><td>α</td><td>${nuc(4, 2, "He")}</td><td>−4</td><td>−2</td></tr>
        <tr><td>β<sup>−</sup></td><td>e<sup>−</sup>와 반중성미자</td><td>0</td><td>+1</td></tr>
        <tr><td>β<sup>+</sup></td><td>e<sup>+</sup>와 중성미자</td><td>0</td><td>−1</td></tr>
        <tr><td>γ</td><td>광자</td><td>0</td><td>0</td></tr>
      </table>`,
    cam: { target: [ST.types, -0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'betam', look: {}, scene: 'types',
    fig: "알파, 베타 마이너스, 베타 플러스, 감마",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const nm = x => `${x.toFixed(0)} nm`, eV = (x, n = 2) => `${f(x, n)} eV`;
const ab = k => { const s = M.sums(k); return [['nucleons', `${s.A[0]} → ${s.A[1]}`], ['charge', `${s.Z[0]} → ${s.Z[1]}`]]; };
export const PLATES = {
  photon: { text: `파장 ${M.PH.lam} nm인 초록빛의 광자 하나. 빛이 어떻게 퍼지거나 약해지든, 빛은 같은 에너지를 가진 광자 하나씩 흡수된다.`, facts: () => [["E = hc/λ", eV(M.PH_E)], ['f', `${sci(M.PH_F)} Hz`], ["p = h/λ", `${sci(M.PH_P)} kg·m/s`]] },
  slits: { text: "좁은 슬릿 두 개. 전자는 각각 두 슬릿에서 퍼져 나가는 파동으로 통과하고, 스크린의 한 점에서 발견된다.", facts: () => [["전자 λ", `${sci(M.EL_LAM)} m`], ['at', `${sci(M.EL.v)} m/s`]] },
  screen: { text: "정면에서 본 스크린. 점 하나가 전자 하나의 도착이다. 하나씩 보면 무작위 같지만, 모이면 파동이 만드는 무늬가 된다.", facts: s => [["지금까지의 전자", `${M.dualN(s.c)}`]] },
  nucleus: { text: "수소의 원자핵: 양성자 하나. 쿨롱 힘으로 전자를 붙잡는다.", facts: () => [['charge', '+e'], ["n = 1에서의 힘", `${sci(M.BOHR_F1)} N`]] },
  orbit: { text: "허용된 궤도: 둘레가 전자 파장의 정수배이므로 파동이 스스로 닫힌다.", facts: s => { const n = M.bohrN(s.c); return [['n', `${n}`], ['radius', `${sci(M.bohrR(n))} m`], ["둘레를 도는 파장 수", `${n}`], ['E', eV(M.lev(n))]]; } },
  electron: { text: "전자. 양성자(회색)를 향한 쿨롱 인력이 속도(파란색)의 방향을 돌리는 구심력이다.", facts: s => { const n = M.bohrN(s.c); return [['speed', `${sci(M.bohrV(n))} m/s`], ["λ = h/mv", `${sci(M.bohrLam(n))} m`]]; } },
  levels: { text: "축척에 맞게 그린 수소의 에너지 준위. 0은 전자가 막 자유로워진 상태이고, 위로 갈수록 간격이 좁아진다.", facts: s => [["현재 준위", `${Math.round(M.specLevel(s.c))}`], ['E', eV(M.levE(M.specLevel(s.c)))], ["n = 1에서 이온화하려면", eV(M.IONIZE, 1)]] },
  atomE: { text: "한 준위에 있거나 두 준위 사이를 뛰는 전자.", facts: s => [['E', eV(M.levE(M.specLevel(s.c)))]] },
  emitted: { text: "전자가 내려올 때 나오는 광자들. 각각 두 준위 사이의 에너지를 정확히 지닌다.", facts: () => [['4 → 3', `${eV(M.dE(4, 3))}, ${nm(M.lamOf(M.dE(4, 3)))}`], ['3 → 2', `${eV(M.dE(3, 2))}, ${nm(M.lamOf(M.dE(3, 2)))}`]] },
  absorbed: { text: "에너지가 준위 2와 4 사이의 간격과 같은 광자가 흡수된다. 어떤 간격과도 맞지 않는 광자는 그냥 통과한다.", facts: () => [['2 → 4', `${eV(M.dE(2, 4))}, ${nm(M.lamOf(M.dE(2, 4)))}`]] },
  strip: { text: "수소 스펙트럼 중 가시광선 부분: 방출에서는 밝은 선, 흡수에서는 같은 파장이 빠진 어두운 선. 모두 준위 2에서 끝나거나 시작한다.", facts: () => [3, 4, 5].map(n => [`${n} → 2`, nm(M.lamOf(M.dE(n, 2)))]) },
  planck: { text: "흑체 스펙트럼: 파장마다 복사되는 일률. 모양은 온도만으로 정해진다.", facts: s => [['T', `${M.bbT(s.c).toFixed(0)} K`]] },
  peak: { text: "곡선의 봉우리는 λmax = b/T에 있다. 온도가 오르면 더 짧은 파장으로 옮겨 간다.", facts: s => [['λmax', nm(M.wien(M.bbT(s.c)) * 1e9)], ['T', `${M.bbT(s.c).toFixed(0)} K`]] },
  area: { text: "곡선 아래 넓이: 1제곱미터당 복사되는 전체 일률 σT⁴. T의 4제곱에 비례해 커진다.", facts: s => [['σT⁴', `${(M.SIGMA * M.bbT(s.c) ** 4 / 1e6).toFixed(1)} MW/m²`]] },
  band: { text: "가시광선 영역, 400~700 nm. 약 4000 K보다 낮으면 빛의 대부분이 적외선이다.", facts: () => [] },
  metal: { text: `일함수가 φ = ${M.PE.phi.toFixed(2)} eV인 깨끗한 금속 표면: 전자 하나를 떼어 내는 데 필요한 최소 에너지.`, facts: () => [['φ', eV(M.PE.phi)], ["한계 f₀", `${sci(M.PE_F0)} Hz`]] },
  light: { text: "각각 에너지 hf를 지닌 광자로 도착하는 빛. 진동수가 높을수록 광자 하나당 에너지가 크고 파장은 짧다.", facts: s => [['f', `${sci(M.peF(s.c))} Hz`], ['hf', eV(M.H_EV * M.peF(s.c))]] },
  pelec: { text: "광자 하나에 전자 하나씩 튀어나오며, 운동 에너지는 최대 hf − φ이다. 한계 아래에서는 하나도 나오지 않는다.", facts: s => { const k = M.kmax(M.peF(s.c)); return [['K_max', k > 0 ? eV(k) : "튀어나온 전자 없음"]]; } },
  kgraph: { text: "진동수에 대한 K_max: 기울기가 h인 직선. f축과 한계에서 만나고, 연장하면 K축과 −φ에서 만난다.", facts: s => [['f', `${sci(M.peF(s.c))} Hz`], ['K_max', eV(Math.max(M.kmax(M.peF(s.c)), 0))], ['slope', `${sci(M.H_EV)} eV·s`]] },
  xray: { text: `입사하는 X선 광자, ${f(M.CO.lam, 4)} nm.`, facts: () => [['E', `${f(M.CO_E0, 0)} keV`], ["p = h/λ", `${sci(M.CO_P0)} kg·m/s`]] },
  scattered: { text: `${M.CO.th}°로 꺾인 산란 광자: 에너지가 작아졌으므로 파장이 더 길다.`, facts: () => [['λ′', `${f(M.CO_LAM2, 5)} nm`], ['E′', `${f(M.CO_E2, 1)} keV`], ['p′', `${sci(M.CO_P2)} kg·m/s`]] },
  recoil: { text: "전에는 정지해 있던 전자가 광자가 잃은 에너지와 운동량을 받아 튕겨 나간다.", facts: () => [["운동 에너지", `${f(M.CO_KE, 1)} keV`], ['momentum', `${sci(M.CO_PE)} kg·m/s`], ['direction', `x 아래 ${f(M.CO_PHI, 1)}°`]] },
  pdiag: { text: "충돌 전 운동량 = 충돌 후 운동량. 입사 광자의 운동량(빨간색)은 산란 광자와 전자(파란색)의 운동량을 머리와 꼬리를 이어 더한 것이다.", facts: () => [["충돌 전 p", `${sci(M.CO_P0)}`], ["p′ 광자", `${sci(M.CO_P2)}`], ["p 전자", `${sci(M.CO_PE)}`]] },
  fission: { text: "우라늄-235가 중성자를 흡수하여 바륨-141, 크립톤-92, 중성자 3개로 쪼개진다.", facts: () => [["손실된 질량", `${M.FI_DM.toFixed(6)} u`], ['energy', `${f(M.FI_E, 0)} MeV`]] },
  fusion: { text: "중수소(양성자 1개, 중성자 1개)와 삼중수소(양성자 1개, 중성자 2개)가 융합하여 헬륨-4와 중성자가 된다.", facts: () => [['energy', `${M.FU_E.toFixed(1)} MeV`], ["중성자가 받는 에너지", `${M.FU_KN.toFixed(1)} MeV`], ["헬륨이 받는 에너지", `${M.FU_KHE.toFixed(1)} MeV`]] },
  massbar: { text: "핵융합 전후의 질량, 5.000 u부터 시작. 빨간 조각은 에너지로 바뀐 질량이다.", facts: () => [['before', `${M.FU_IN.toFixed(6)} u`], ['after', `${M.FU_OUT.toFixed(6)} u`], ["Δm × 931", `${M.FU_E.toFixed(1)} MeV`]] },
  sample: { text: `가상의 동위 원소 원자핵 ${M.DEC.N0}개. 빨간색은 아직 붕괴하지 않은 것. 다음에 어느 것이 붕괴할지는 순전히 우연이다.`, facts: s => { const tt = M.decT(s.c); return [['time', `${tt.toFixed(1)} h`], ['left', `${M.decCount(tt)}`]]; } },
  ncurve: { text: "N = N₀e^(−λt): 남은 수는 반감기마다 절반이 된다. 파란 점은 시료에서 센 개수이다.", facts: s => { const tt = M.decT(s.c); return [['t', `${tt.toFixed(1)} h`], ['N₀e^(−λt)', M.decN(tt).toFixed(1)], ['counted', `${M.decCount(tt)}`], ['t½', `${f(M.DEC.half)} h`]]; } },
  alpha: { text: "우라늄-238이 알파 입자, 곧 헬륨-4 원자핵을 내놓고 토륨-234가 된다.", facts: () => ab('alpha') },
  betam: { text: "탄소-14에서 중성자가 양성자로 바뀌면서 전자와 반중성미자를 내놓는다. 원자핵은 질소-14가 된다.", facts: () => ab('betam') },
  betap: { text: "나트륨-22에서 양성자가 중성자로 바뀌면서 양전자와 중성미자를 내놓는다. 원자핵은 네온-22가 된다.", facts: () => ab('betap') },
  gamma: { text: "베타 붕괴 뒤에 들뜬 상태로 남은 니켈-60 원자핵이 바닥 상태로 내려오면서 감마선 광자를 내놓는다.", facts: () => ab('gamma') },
};
