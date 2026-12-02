// The chapter, page by page (AP Physics 2, Unit 9: thermodynamics): text on the left, and for the figure on the
// right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
const sg = (x, n = 0) => (x > 1e-9 ? '+' : '') + f(x, n);                           // with its sign either way
const exp10 = x => Math.floor(Math.log10(Math.abs(x)));
// 5.74 × 10⁻²³ as HTML, and as tex
const sci = (x, n = 2) => { const e = exp10(x); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const tsci = (x, n = 2) => { const e = exp10(x); return String.raw`${(x / 10 ** e).toFixed(n)} \times 10^{${e}}`; };
const L = x => `${x.toFixed(1)} L`;
const P = M.PIST, PR = Object.fromEntries(M.PROC.map(p => [p.key, p]));

export const PAGES = [
  {
    kicker: "16장", title: "열역학", sub: "기체, 열, 엔트로피",
    body: `
      <p class="lede">기체는 직선으로 날아다니며 서로, 그리고 벽에 부딪혀 튕기는 원자들의 무리이다. 기체가 하는 모든 일, 곧 피스톤을 미는 힘부터 데워지고 식는 방식까지가 이 운동에서 나온다.</p>
      <p>실린더에서는 무거운 피스톤 아래의 기체로 열이 들어간다. 원자들이 빨라지고, 기체가 팽창하여 추를 들어 올리며, 그래프에서는 기체의 상태가 등압선을 따라 미끄러진다. 열의 일부는 원자들의 운동으로 들어가고, 나머지는 피스톤을 들어 올리는 일로 다시 빠져나갔다.</p>
      <p>이 단원은 열역학을 원자에서부터 쌓아 올린다. 압력과 온도는 어디서 나오는지, 이상 기체 법칙, 열이 흐르는 방식, 열과 일을 셈하는 제1법칙, 비열과 열전도, 그리고 열이 왜 한쪽으로만 흐르는지를 다룬다.</p>`,
    cam: { target: [ST.piston - 0.6, 0.3, 0], az: 10, el: 9, dist: 42 }, lit: 'pvPath', look: {}, scene: 'piston',
    fig: "열이 들어가고, 일이 나온다",
  },
  {
    kicker: '16.1', title: "압력의 분자 운동론", sub: "부딪힐 때마다 미는 힘",
    body: `
      <p class="lede">기체의 원자들은 동시에 모든 방향으로 움직인다. 원자가 벽에 부딪히면 튕겨 나가고, 벽은 작은 힘을 받는다. 기체의 압력은 매 순간 일어나는 수십억 번의 이런 충돌이 만든 것이다.</p>
      <p>질량이 <i>m</i>인 원자 하나가 속력 <i>v</i><sub><i>x</i></sub>로 벽에 정면으로 부딪혀 곧장 되튄다고 하자. 탄성 충돌이다. 벽에 수직인 방향의 운동량은 +<i>mv</i><sub><i>x</i></sub>에서 −<i>mv</i><sub><i>x</i></sub>로 바뀐다. 운동량은 보존되므로, 원자가 잃은 만큼을 벽이 얻는다:</p>
      <div class="eq">${tex(String.raw`\Delta p_\text{wall} = 2mv_x`)}</div>
      <p>벽에 작용하는 힘은 벽에 부딪히는 모든 원자에 대해 더한, 단위 시간당 벽이 얻는 운동량이다. 이것을 벽의 넓이로 나누면 압력이다:</p>
      <div class="eq">${tex(String.raw`P = \frac{F_\perp}{A}`)}</div>
      <p>원자가 빠를수록 충돌 한 번이 주는 운동량이 커지고 <i>또한</i> 더 자주 부딪히므로, 압력은 속력에 따라 커진다. 상자 속 원자가 많을수록 충돌도 많아져 압력이 커진다.</p>
      <p>압력은 벽에만 있는 것이 아니다. 기체 속 어디에 놓은 면이든 양쪽에서 부딪히므로, 압력은 기체 전체에 존재한다.</p>
      <p><b>예제.</b> 아르곤 원자(<i>m</i> = ${sci(M.M_AR)} kg) 하나가 ${f(M.V_KIN, 0)} m/s로 벽에 정면으로 부딪힌다. 이 원자가 벽에 주는 운동량은</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta p &= 2(${tsci(M.M_AR)})(${f(M.V_KIN, 0)}) \\ &= ${tsci(M.DP_KIN)}\ \text{kg}\cdot\text{m/s}\end{aligned}`)}</div>
      <p>그림에서 추적하는 원자는 한 바퀴 도는 동안 오른쪽 벽에 ${M.KIN_HITS}번 부딪힌다. 다른 원자들도 각자의 충격을 더하며, 느린 원자일수록 충격이 더 작다.</p>`,
    cam: { target: [ST.kin - 1.0, -0.1, 0], az: 18, el: 12, dist: 25 }, lit: 'wall', look: {}, scene: 'kin',
    fig: "벽에 부딪히는 원자들",
  },
  {
    kicker: '16.2', title: "온도의 분자 운동론", sub: "원자들의 평균 운동 에너지",
    body: `
      <p class="lede">온도는 기체의 원자가 얼마나 빠르게 움직이는지를 나타내는 양이다. 더 정확히 말하면, 절대 온도 <i>T</i>는 원자들의 평균 운동 에너지에 비례한다:</p>
      <div class="eq">${tex(String.raw`K_\text{avg} = \tfrac{3}{2}k_BT = \tfrac{1}{2}mv_\text{rms}^2`)}</div>
      <p><i>k</i><sub>B</sub> = ${sci(M.KB)} J/K는 볼츠만 상수이고, <i>T</i>는 켈빈 단위이다. <i>v</i><sub>rms</sub>, 곧 <b>제곱평균제곱근 속력</b>은 <i>v</i><sup>2</sup>의 평균의 제곱근으로, 평균 운동 에너지를 가진 원자가 갖는 속력이다.</p>
      <p><b>예제.</b> ${M.MB.T1} K의 아르곤:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_\text{avg} &= \tfrac{3}{2}(${tsci(M.KB)})(${M.MB.T1}) \\ &= ${tsci(M.kAvg(M.MB.T1))}\ \text{J} \\ v_\text{rms} &= \sqrt{\frac{2K_\text{avg}}{m}} \\ &= \sqrt{\frac{2(${tsci(M.kAvg(M.MB.T1))})}{${tsci(M.M_AR)}}} \\ &= ${f(M.vrms(M.MB.T1), 0)}\ \text{m/s}\end{aligned}`)}</div>
      <p>어떤 원자도 한 속력을 오래 유지하지 못한다. 충돌로 원자들이 끊임없이 에너지를 주고받기 때문이다. 어느 순간에든 속력은 <b>맥스웰–볼츠만 분포</b>로 퍼져 있다. 거의 멈춘 원자가 몇 개, 대부분은 중간 근처, 그리고 빠른 원자들이 길게 꼬리를 이룬다.</p>
      <p>기체를 데우면 곡선 전체가 더 빠른 속력 쪽으로 옮겨 간다. 봉우리는 오른쪽으로 이동하며 낮아지고 더 넓게 퍼진다. 곡선 아래 넓이, 곧 원자의 수는 그대로이다. ${M.MB.T1} K의 세 배인 ${M.MB.hi} K에서는 <i>v</i><sub>rms</sub>가 √3배가 되어 ${f(M.vrms(M.MB.hi), 0)} m/s이다.</p>
      <p>같은 온도에서는 모든 기체가 같은 <i>K</i><sub>avg</sub>를 가지므로 가벼운 원자가 더 빠르게 움직인다. 아르곤 원자의 질량이 열 배이므로, 헬륨의 <i>v</i><sub>rms</sub>는 아르곤의 ${f(M.RMS_HE, 2)}배이다.</p>`,
    cam: { target: [ST.mb - 0.5, -0.3, 0], az: 0, el: 4, dist: 29 }, lit: 'mbHot', look: {}, scene: 'mb',
    fig: "속력의 분포",
  },
  {
    kicker: '16.3', title: "이상 기체 법칙", sub: "PV = nRT",
    body: `
      <p class="lede"><b>이상 기체</b>는 기체의 가장 단순한 모형이며, 아주 조밀하거나 응축될 만큼 차갑지 않다면 실제 기체도 이 모형을 잘 따른다. 이 모형은 다음을 가정한다.</p>
      <ul><li>원자는 다양한 속력으로 무작위한 방향으로 움직인다.</li><li>원자 자체의 부피는 기체의 부피에 비해 무시할 수 있다.</li><li>서로, 그리고 벽과의 충돌은 탄성 충돌이다.</li><li>원자는 충돌하는 동안에만 서로 힘을 미친다.</li></ul>
      <p>이런 기체에서 압력, 부피, 온도는 <b>이상 기체 법칙</b>으로 묶인다:</p>
      <div class="eq">${tex(String.raw`PV = nRT = Nk_BT`)}</div>
      <p><i>n</i>은 몰 단위의 양이고 <i>R</i> = ${M.R} J/(mol·K)이다. 또는 <i>N</i>이 원자의 수이고 <i>k</i><sub>B</sub>가 볼츠만 상수이다. (<i>N</i> = <i>nN</i><sub>A</sub>, <i>R</i> = <i>N</i><sub>A</sub><i>k</i><sub>B</sub>.) <i>P</i>는 파스칼, <i>V</i>는 m³, <i>T</i>는 켈빈 단위이다.</p>
      <p><b>예제.</b> 기체 ${f(M.LAW.n, 3)} mol이 0 °C = ${M.K0} K에서 단단한 ${L(M.LAW.V)} 상자(${f(M.LAW.V / 1000, 4)} m³)를 채운다:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P &= \frac{nRT}{V} = \frac{(${f(M.LAW.n, 3)})(${M.R})(${M.K0})}{${f(M.LAW.V / 1000, 4)}} \\ &= ${tsci(M.lawP(0))}\ \text{Pa}\end{aligned}`)}</div>
      <p>부피를 고정하고 기체를 데우면 압력은 절대 온도에 비례해 올라가서, 0 °C에서 ${f(M.lawP(0) / 1000)} kPa, 100 °C에서 ${f(M.lawP(100) / 1000)} kPa이다. °C로 나타낸 <i>T</i>에 대해 그래프를 그리면 점들이 직선 위에 놓인다. 이를 더 낮은 온도로 연장하면 −${M.K0} °C에서 압력이 0이 되고, 다른 기체나 다른 양의 직선도 마찬가지이다. 그 온도가 <b>절대 영도</b>, 0 K이며, 원자의 운동 에너지가 0이 되는 온도이다.</p>`,
    cam: { target: [ST.law - 2.0, -0.3, 0], az: 6, el: 6, dist: 39 }, lit: 'zero', look: {}, scene: 'law',
    fig: "온도에 따른 압력",
  },
  {
    kicker: '16.4', title: "열에너지 전달과 평형", sub: "뜨거운 쪽에서 차가운 쪽으로, 온도가 같아질 때까지",
    body: `
      <p class="lede">온도가 다른 두 물체가 열적으로 접촉하면 에너지가 뜨거운 쪽에서 차가운 쪽으로 이동한다. 이렇게 온도 차 때문에 전달되는 에너지가 <b>열</b> <i>Q</i>이다.</p>
      <p>열은 세 가지 방식으로 전달될 수 있다:</p>
      <ul><li><b>전도:</b> 접촉한 원자들이 충돌하고, 평균적으로 빠른 쪽이 느린 쪽에 에너지를 준다. 맞닿은 면의 고체에서 일어난다.</li><li><b>대류:</b> 따뜻한 유체가 에너지를 싣고 이동한다. 난방기에서 따뜻한 공기가 올라가는 것과 같다.</li><li><b>복사:</b> 사이에 물질이 없어도 전자기파가 에너지를 나른다. 햇빛이 지구를 데우는 것이 그 예이다.</li></ul>
      <p>열은 저절로 뜨거운 쪽에서 차가운 쪽으로 흐르며, 스스로 반대로 흐르는 일은 없다. 원자들은 언제나 양방향으로 에너지를 주고받는다. 하지만 에너지가 더 뜨거운 물체에 몰려 있는 방법보다 고르게 나누어지는 방법이 압도적으로 많으므로, 고르게 나누어진 상태가 압도적으로 가능성이 높다.</p>
      <p>온도가 같아지면 두 물체는 <b>열평형</b> 상태에 있다. 충돌에서는 여전히 에너지가 오가지만 양쪽이 같으므로 <i>순</i> 이동은 없고, 두 온도는 그대로 유지된다.</p>
      <p><b>예제.</b> 같은 금속으로 질량이 같은 두 덩어리가 ${M.EQ.TA} °C와 ${M.EQ.TB} °C에서 맞닿는다. 한쪽이 1도 잃을 때마다 다른 쪽이 1도 얻으므로 중간인 ${M.T_EQ} °C에서 만난다. 열은 처음 온도 차가 가장 클 때 가장 빠르게 흐르고, 온도가 가까워질수록 느려진다.</p>`,
    cam: { target: [ST.equil + 0.4, -0.5, 0], az: 8, el: 8, dist: 34 }, lit: 'flow', look: {}, scene: 'equil',
    fig: "두 금속 덩어리가 한 온도에 이른다",
  },
  {
    kicker: '16.5', title: "열역학 제1법칙", sub: "ΔU = Q + W",
    body: `
      <p class="lede">계의 <b>내부 에너지</b> <i>U</i>는 계를 이루는 원자와 분자의 운동 에너지와 위치 에너지의 합이다. 이상 기체의 원자는 충돌 사이에 서로 힘을 미치지 않으므로 내부 위치 에너지가 없다. 단원자 이상 기체에서는</p>
      <div class="eq">${tex(String.raw`U = \tfrac{3}{2}nRT = \tfrac{3}{2}Nk_BT`)}</div>
      <p>기체의 내부 에너지를 바꾸는 방법은 두 가지이다. 가열하거나, 일을 해 주는 것이다. 이것이 에너지 보존인 <b>열역학 제1법칙</b>이다:</p>
      <div class="eq">${tex(String.raw`\Delta U = Q + W`)}</div>
      <p><i>Q</i>는 가열로 기체 <i>안으로</i> 전달된 에너지(빠져나가면 음수)이다. <i>W</i>는 기체에 <i>한</i> 일이다. 압력이 일정(또는 평균)할 때,</p>
      <div class="eq">${tex(String.raw`W = -P\,\Delta V`)}</div>
      <p>기체가 팽창하면 피스톤을 밀어내어 주변에 일을 하므로, 기체에 한 일은 음수이다. 기체를 압축하면 <i>W</i>는 양수이다.</p>
      <p><b>예제.</b> 무거운 피스톤 아래의 기체 ${f(P.n, 3)} mol이 ${L(P.VA)}에서 ${L(P.VB)}까지 가열되는 동안 압력이 ${f(P.P / 1000, 0)} kPa로 유지된다:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}W &= -(${tsci(P.P, 2)})(${f((P.VB - P.VA) / 1000, 4)}) = ${t(M.W_AB, 0)}\ \text{J} \\ \Delta U &= \tfrac{3}{2}nR\Delta T = \tfrac{3}{2}P\Delta V \\ &= ${t(M.DU_AB, 0)}\ \text{J} \\ Q &= \Delta U - W = ${t(M.DU_AB, 0)} + ${t(-M.W_AB, 0)} \\ &= ${t(M.Q_AB, 0)}\ \text{J}\end{aligned}`)}</div>
      <p>${f(M.Q_AB, 0)} J의 열 중에서 ${f(M.DU_AB, 0)} J은 더 빨라진 원자로 기체 속에 남고(온도가 ${f(M.T_A, 0)} K에서 ${f(M.T_B, 0)} K로 오른다), ${f(-M.W_AB, 0)} J은 추를 들어 올리는 일로 빠져나간다. A로 다시 식히면 모든 항의 부호가 바뀐다.</p>`,
    cam: { target: [ST.piston - 3.7, -0.6, 0], az: 12, el: 8, dist: 25 }, lit: 'bars', look: {}, scene: 'piston',
    fig: "열, 일, 내부 에너지",
  },
  {
    kicker: '16.6', title: "PV 선도에서의 과정", sub: "경로 아래의 넓이가 일이다",
    body: `
      <p class="lede">기체의 상태는 압력–부피 그래프 위의 한 점이고, 과정은 한 점에서 다른 점으로 가는 경로이다. 일의 크기는 경로 아래의 넓이이다:</p>
      <div class="eq">${tex(String.raw`|W| = \text{area under the } P\text{–}V \text{ curve}`)}</div>
      <p>오른쪽으로(팽창하며) 움직이면 기체에 한 일은 음수이고, 왼쪽으로(압축하며) 움직이면 양수이다. 온도가 일정한 곡선인 <b>등온선</b>은 쌍곡선으로, <i>PV</i> = 일정하다. 원점에서 먼 등온선일수록 더 뜨겁다. 단원자 기체에서는 <i>U</i> = (3/2)<i>PV</i>이므로, ΔU는 양 끝점으로부터 읽을 수 있다.</p>
      <p>상태 A(${f(M.PV.PA, 0)} kPa, ${L(M.PV.VA)})에서 출발하는 네 가지 과정:</p>
      <table class="data">
        <tr><th>과정</th><th>고정된 양</th><th><i>W</i> (J)</th><th>Δ<i>U</i> (J)</th><th><i>Q</i> (J)</th></tr>
        ${M.PROC.map(p => `<tr><td>${p.name}</td><td>${{ isobaric: "<i>P</i>", isothermal: "<i>T</i>", adiabatic: "<i>Q</i> = 0", isochoric: "<i>V</i>" }[p.key]}</td><td>${f(p.W, 0)}</td><td>${f(p.dU, 0)}</td><td>${f(p.Q, 0)}</td></tr>`).join('')}
      </table>
      <ul><li><b>등압</b>(압력 일정): 평평한 경로. <i>W</i> = −<i>P</i>Δ<i>V</i> = −(${f(M.PV.PA, 0)} kPa)(${f((M.PV.VB - M.PV.VA) / 1000, 3)} m³).</li>
      <li><b>등적</b>(부피 일정): 넓이가 없는 수직 경로이므로 <i>W</i> = 0이고 Δ<i>U</i> = <i>Q</i>이다.</li>
      <li><b>등온</b>(온도 일정): 등온선을 따라가므로 Δ<i>U</i> = 0이고 <i>Q</i> = −<i>W</i>이다. 한 일 1 J마다 열 1 J이 들어온다.</li>
      <li><b>단열</b>(열 출입 없음, <i>Q</i> = 0): Δ<i>U</i> = <i>W</i>. 팽창하는 기체는 자기 내부 에너지로 일을 하고 식으므로, 경로가 등온선보다 가파르게 내려간다.</li></ul>
      <p>같은 처음 상태와 나중 상태를 서로 다른 경로로 이을 수 있고, 그러면 <i>W</i>와 <i>Q</i>가 달라진다. Δ<i>U</i>는 양 끝 상태에만 달려 있다.</p>`,
    cam: { target: [ST.pv - 0.3, -0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'pvNow', look: {}, scene: 'pv',
    fig: "한 상태에서 출발하는 네 가지 과정",
  },
  {
    kicker: '16.7', title: "비열과 열전도율", sub: "얼마나 많은 열이 데우는지, 열이 얼마나 빨리 지나가는지",
    body: `
      <p class="lede">물체의 온도를 바꾸는 데 필요한 열은 질량과 온도 변화에 비례한다:</p>
      <div class="eq">${tex(String.raw`Q = mc\,\Delta T`)}</div>
      <p><b>비열</b> <i>c</i>는 1 kg을 1 K(또는 1 °C) 데우는 데 필요한 에너지이다. 물질의 성질이어서 그 물질의 어느 시료든 같으며, 여기서는 온도에 따라 변하지 않는다고 본다.</p>
      <table class="data">
        <tr><th>물질</th>${Object.keys(M.C_SP).map(k => `<td>${k}</td>`).join('')}</tr>
        <tr><th><i>c</i> (J/(kg·K))</th>${Object.values(M.C_SP).map(v => `<td>${v}</td>`).join('')}</tr>
      </table>
      <p><b>예제.</b> 물과 알루미늄 각각 ${f(M.HEAT.m, 3)} kg에 ${f(M.HEAT.Q / 1000, 1)} kJ이 들어간다. 물은 Δ<i>T</i> = ${f(M.HEAT.Q, 0)}/((${f(M.HEAT.m, 3)})(${M.C_SP.water})) = ${f(M.heatDT(M.HEAT.Q, 'water'))} K 오르고, 알루미늄은 ${f(M.heatDT(M.HEAT.Q, 'aluminum'))} K 오른다. 물의 비열이 크기 때문에 물은 천천히 데워지고 천천히 식는다.</p>
      <p>열은 판이나 막대를 통해 물질과 모양이 정하는 비율로 전도된다:</p>
      <div class="eq">${tex(String.raw`\frac{Q}{\Delta t} = \frac{kA\,\Delta T}{L}`)}</div>
      <p><i>A</i>는 단면적, <i>L</i>은 열이 이동하는 길이, Δ<i>T</i>는 그 양 끝의 온도 차, <i>k</i>는 물질의 <b>열전도율</b>이다. 구리 ${M.K_TH.copper}, 알루미늄 ${M.K_TH.aluminum}, 유리 ${f(M.K_TH.glass, 2)}, 나무 ${f(M.K_TH.wood, 2)} W/(m·K).</p>
      <p><b>예제.</b> <i>A</i> = ${sci(M.ROD.A, 1)} m², <i>L</i> = ${f(M.ROD.L, 2)} m인 구리 막대가 ${M.ROD.TH} °C와 ${M.ROD.TC} °C를 잇는다:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{Q}{\Delta t} &= \frac{(${M.ROD.k})(${tsci(M.ROD.A, 1)})(${M.ROD.TH - M.ROD.TC})}{${f(M.ROD.L, 2)}} \\ &= ${f(M.ROD_RATE)}\ \text{W}\end{aligned}`)}</div>
      <p>같은 막대가 유리라면 ${f(M.ROD_GLASS, 4)} W만 전달한다. 넓이가 두 배면 전달되는 열의 비율도 두 배가 되고, 길이가 두 배면 절반이 된다.</p>`,
    cam: { target: [ST.cond - 1.3, -0.4, 0], az: 6, el: 8, dist: 34 }, lit: 'rod', look: {}, scene: 'cond',
    fig: "같은 열, 다른 상승 폭, 막대를 따라 전도되는 열",
  },
  {
    kicker: '16.8', title: "엔트로피와 열역학 제2법칙", sub: "에너지는 퍼져 나가고, 퍼진 채로 있다",
    body: `
      <p class="lede">칸막이를 들어 올리면 기체가 빈 쪽 절반으로 퍼진다. 아무것도 밀어 넣지 않는다. 원자들은 그저 움직일 뿐이고, 원자 ${M.ENT.n}개가 상자 전체에 퍼지는 방법이 한쪽 절반에 모여 있는 방법보다 훨씬 많다. ${M.ENT.n}개가 한꺼번에 다시 왼쪽 절반에 모여 있을 확률은 (½)<sup>${M.ENT.n}</sup>, 약 ${sci(M.ALL_LEFT, 0)}이다.</p>
      <p><b>엔트로피</b>는 계의 에너지가 원자들 사이와 공간에 얼마나 퍼져 있는지를 나타낸다. 엔트로피는 상태 함수여서, 계가 어떻게 그 상태에 이르렀는지가 아니라 계의 상태에만 달려 있다. 스스로 놓아둔 계는 엔트로피가 가장 큰 상태, 곧 평형을 향해 움직인다.</p>
      <p><b>열역학 제2법칙</b>: 고립계의 전체 엔트로피는 결코 줄어들지 않는다. 기체가 퍼지는 것, 열이 뜨거운 쪽에서 차가운 쪽으로 흐르는 것, 마찰과 같은 비가역 과정에서는 엔트로피가 늘어난다. 이상적인 가역 과정에서만 일정하게 유지된다.</p>
      <p>그래서 열은 저절로 뜨거운 쪽에서 차가운 쪽으로 흐른다. 두 물체에 퍼진 에너지는 뜨거운 물체에 몰린 에너지보다 엔트로피가 크다.</p>
      <p>고립되지 <i>않은</i> 계의 엔트로피는 주변의 엔트로피가 적어도 그만큼 늘어난다면 줄어들 수 있다. 냉동실에서 얼어붙는 물은 엔트로피를 잃지만, 냉동실이 부엌으로 내보내는 열이 부엌의 엔트로피를 더 많이 늘린다.</p>`,
    cam: { target: [ST.entropy - 1.5, -0.2, 0], az: 10, el: 10, dist: 27 }, lit: 'sbar', look: {}, scene: 'entropy',
    fig: "기체가 진공으로 퍼진다",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const K = x => `${x.toFixed(0)} K`, J = x => `${f(x, 0)} J`;
export const PLATES = {
  gasbox: { text: `${M.KIN.T} K의 아르곤. 각 원자는 벽(실제 기체에서는 다른 원자)에 부딪힐 때까지 직선으로 움직이고, 탄성적으로 튕겨 나간다.`, facts: () => [['temperature', K(M.KIN.T)], ['v_rms', `${f(M.V_KIN, 0)} m/s`], ['K_avg', `${sci(M.kAvg(M.KIN.T))} J`]] },
  tracer: { text: "추적하는 원자 하나. 튕기는 사이에는 속도(파란색)가 일정하고, 벽에서는 벽에 수직인 성분이 반대가 되며 나머지 성분은 그대로이다.", facts: s => { const g = M.KIN_GAS[0], l = M.kinLaps(s.c); return [["x 방향으로 움직임", M.going(g, l) > 0 ? "오른쪽 벽을 향해" : "왼쪽 벽을 향해"], ["한 바퀴당 오른쪽 벽에 부딪히는 횟수", `${M.KIN_HITS}`]]; } },
  wall: { text: "튕길 때마다 원자의 벽 수직 방향 운동량이 반대가 되므로, 벽은 2mvₓ를 얻는다. 힘은 모든 충돌로 초당 얻는 운동량이고, 압력은 단위 넓이당 그 힘이다.", facts: () => [["정면 충돌 한 번이 주는 충격", `${sci(M.DP_KIN)} kg·m/s`], ['P', 'F⊥/A']] },
  mbCold: { text: `${M.MB.T1} K에서 아르곤 원자들의 속력. 곡선의 높이는 각 속력을 가진 원자의 수이고, 곡선 아래 넓이는 원자의 수이다.`, facts: () => [["가장 가능성 높은 속력", `${f(M.vPeak(M.MB.T1), 0)} m/s`], ['v_rms', `${f(M.vrms(M.MB.T1), 0)} m/s`]] },
  mbHot: { text: "온도가 오르내리는 같은 기체. 더 뜨거우면 봉우리가 더 빠른 속력 쪽으로 이동하며 낮아지고 곡선이 넓어진다. 넓이, 곧 원자의 수는 변하지 않는다.", facts: s => [['T', K(M.mbT(s.c))], ['v_rms', `${f(M.vrms(M.mbT(s.c)), 0)} m/s`], ['K_avg', `${sci(M.kAvg(M.mbT(s.c)))} J`]] },
  vrms: { text: "제곱평균제곱근 속력: 평균 운동 에너지를 가진 원자의 속력. √T에 비례하므로 온도를 4배로 하면 2배가 된다.", facts: s => [["현재 v_rms", `${f(M.vrms(M.mbT(s.c)), 0)} m/s`], ["300 K에서", `${f(M.vrms(M.MB.T1), 0)} m/s`]] },
  rigid: { text: `크기를 바꿀 수 없는 상자 속의 기체 ${M.LAW.n.toFixed(3)} mol, 원자 ${f(M.LAW_N / 1e23, 2)} × 10²³개. 데우면 원자가 빨라지고, 벽에 더 세게, 더 자주 부딪힌다.`, facts: s => [['T', `${M.lawT(s.c).toFixed(0)} °C = ${(M.lawT(s.c) + M.K0).toFixed(0)} K`], ['P', `${f(M.lawP(M.lawT(s.c)) / 1000)} kPa`]] },
  pushes: { text: "기체가 각 벽에 가하는 힘으로, 모든 방향에서 제곱미터당 같다. 부피가 일정할 때 절대 온도에 비례한다.", facts: s => [['P', `${f(M.lawP(M.lawT(s.c)) / 1000)} kPa`]] },
  ptLine: { text: `${L(M.LAW.V)} 속 ${M.LAW.n.toFixed(3)} mol의 압력과 온도의 관계를 0 °C와 100 °C 사이에서 측정한 그래프. 직선이다.`, facts: () => [["0 °C에서", `${f(M.lawP(0) / 1000)} kPa`], ["100 °C에서", `${f(M.lawP(100) / 1000)} kPa`]] },
  ptLine2: { text: `같은 상자에 기체가 절반이면 모든 온도에서 압력이 절반이다. 기울기는 다르지만 0이 되는 곳은 같다.`, facts: () => [["0 °C에서", `${f(M.lawP(0, M.LAW.n2) / 1000)} kPa`], ["100 °C에서", `${f(M.lawP(100, M.LAW.n2) / 1000)} kPa`]] },
  zero: { text: "두 직선을 연장하면 같은 온도 −273 °C에서 압력이 0이 된다. 어떤 기체든 그렇다. 이것이 절대 영도, 0 K이며 켈빈 온도 눈금의 0이다.", facts: () => [["절대 영도", `−${M.K0} °C = 0 K`]] },
  blockA: { text: `더 뜨거운 금속 덩어리. 원자들은 정해진 자리를 중심으로 B보다 더 세게 진동하며, 맞닿은 곳에서 B의 원자들에게 에너지를 전달한다.`, facts: s => [['temperature', `${f(M.tA(s.c))} °C`]] },
  blockB: { text: "더 차가운 금속 덩어리로, A와 같은 금속에 질량도 같다. A가 잃는 에너지를 정확히 얻는다.", facts: s => [['temperature', `${f(M.tB(s.c))} °C`]] },
  flow: { text: "뜨거운 쪽에서 차가운 쪽으로 흐르는 에너지의 순 흐름. 온도 차가 가장 클 때 가장 크고, 온도가 같아지면 멈춘다. 이것이 열평형이다.", facts: s => [["A − B", `${f(M.tA(s.c) - M.tB(s.c))} °C`], ["순 흐름", M.tA(s.c) - M.tB(s.c) > 0.5 ? "A → B" : "없음: 평형"]] },
  tgraph: { text: "시간에 따른 두 온도. 처음에는 빠르게, 나중에는 더 느리게 가까워지며 같은 최종 온도에 이른다.", facts: s => [['A', `${f(M.tA(s.c))} °C`], ['B', `${f(M.tB(s.c))} °C`], ['final', `${M.T_EQ} °C`]] },
  cylinder: { text: `단원자 이상 기체 ${P.n.toFixed(3)} mol. 내부 에너지는 원자의 운동 에너지뿐이므로 U = (3/2)nRT이고, 온도에 따라 오르내린다.`, facts: s => [['V', L(M.pistV(s.c))], ['T', K(M.pistT(s.c))], ['U', J(1.5 * P.n * M.R * M.pistT(s.c))]] },
  piston: { text: `추 아래의 자유로운 피스톤. 기체가 무엇을 하든 추가 압력을 ${f(P.P / 1000, 0)} kPa로 유지한다. 등압 과정이다.`, facts: s => [['P', `${f(P.P / 1000, 0)} kPa`], ['V', L(M.pistV(s.c))]] },
  heatQ: { text: "A에서 B로 팽창하는 동안 기체로 열이 들어가고, 다시 압축되는 동안 열이 나간다.", facts: s => [["A에서의 Q", J(M.pistQ(M.pistV(s.c)))]] },
  bars: { text: "상태 A에서의 제1법칙: 들어온 열(Q)과 기체에 한 일(W)을 더하면 내부 에너지 변화(ΔU)이다. 팽창할 때 W는 음수이다. 기체가 추를 들어 올리는 일을 하기 때문이다.", facts: s => { const v = M.pistV(s.c); return [['Q', J(M.pistQ(v))], ['W', J(M.pistW(v))], ["ΔU = Q + W", J(M.pistDU(v))]]; } },
  pvPath: { text: "압력–부피 그래프 위의 기체 상태. 압력이 일정하면 평평한 선을 따라 움직이며, 팽창하면서 더 뜨거운 등온선을 가로지른다.", facts: s => [['P', `${f(P.P / 1000, 0)} kPa`], ['V', L(M.pistV(s.c))], ['T', K(M.pistT(s.c))]] },
  work: { text: "경로 아래의 넓이: 일의 크기 PΔV. 팽창할 때 기체에 한 일은 음수이다.", facts: s => [['W', J(M.pistW(M.pistV(s.c)))]] },
  isobaric: { text: "압력이 일정하다. 기체가 팽창하며 따뜻해진다. 들어온 열은 U의 증가량에 기체가 한 일을 더한 것이다.", facts: () => [['W', J(PR.isobaric.W)], ['ΔU', J(PR.isobaric.dU)], ['Q', J(PR.isobaric.Q)]] },
  isothermal: { text: "온도가 일정하며, 등온선 PV = 일정을 따라간다. U는 변하지 않으므로, 들어온 열은 기체가 한 일과 같다.", facts: () => [['W', J(PR.isothermal.W)], ['ΔU', "0 J"], ['Q', J(PR.isothermal.Q)]] },
  adiabatic: { text: "열이 들어오지도 나가지도 않는다. 기체는 자기 내부 에너지로 일을 하므로 식는다. 경로가 등온선 아래로 내려간다.", facts: () => [['W', J(PR.adiabatic.W)], ['ΔU', J(PR.adiabatic.dU)], ['Q', "0 J"]] },
  isochoric: { text: "부피가 일정하다. 넓이가 없는 수직 경로이므로 일이 없다. 열 1 J이 들어오고 나갈 때마다 U가 그만큼 변한다.", facts: () => [['W', "0 J"], ["ΔU = Q", J(PR.isochoric.dU)]] },
  pvNow: { text: "지금 진행 중인 과정과 그 경로 아래의 넓이, 곧 일의 크기. A에서 출발했다가 같은 경로를 따라 되돌아오는 역과정에서는 모든 부호가 바뀐다.", facts: s => { const p = M.PROC[M.pvStage(s.c)], u = M.pvU(s.c); return [['process', p.name], ["지금까지의 W", J(M.pvWork(p, u))], ["전체 W", J(p.W)]]; } },
  water: { text: `물 ${M.HEAT.m.toFixed(3)} kg. 비열이 크므로 같은 열로 가장 적게 데워진다.`, facts: s => [["들어온 Q", `${f(M.heatQ(s.c) / 1000, 2)} kJ`], ['ΔT', `${f(M.heatDT(M.heatQ(s.c), 'water'))} K`], ['c', `${M.C_SP.water} J/(kg·K)`]] },
  alum: { text: `알루미늄 ${M.HEAT.m.toFixed(3)} kg. 물과 같은 열로 ${f(M.C_SP.water / M.C_SP.aluminum, 2)}배 더 많이 데워진다.`, facts: s => [["들어온 Q", `${f(M.heatQ(s.c) / 1000, 2)} kJ`], ['ΔT', `${f(M.heatDT(M.heatQ(s.c), 'aluminum'))} K`], ['c', `${M.C_SP.aluminum} J/(kg·K)`]] },
  hot: { text: `${M.ROD.TH} °C로 유지되는 열저장고: 식지 않고 열을 공급한다.`, facts: () => [['T', `${M.ROD.TH} °C`]] },
  cold: { text: `${M.ROD.TC} °C로 유지되는 열저장고: 데워지지 않고 열을 흡수한다.`, facts: () => [['T', `${M.ROD.TC} °C`]] },
  rod: { text: "열은 막대를 따라 원자에서 원자로, 뜨거운 끝에서 차가운 끝으로 전도된다. 정상 상태에서는 모든 단면을 매초 같은 에너지가 지나간다.", facts: () => [["Q/Δt = kAΔT/L", `${f(M.ROD_RATE)} W`], ["k (구리)", `${M.ROD.k} W/(m·K)`], ["유리라면", `${f(M.ROD_GLASS, 4)} W`]] },
  gradient: { text: "막대를 따라 온도는 뜨거운 쪽에서 차가운 쪽으로 직선으로 내려간다. 더 가파르게 내려갈수록(ΔT가 클수록, L이 짧을수록) 열이 더 빨리 흐른다.", facts: () => [['ΔT/L', `${f((M.ROD.TH - M.ROD.TC) / M.ROD.L, 0)} K/m`]] },
  expand: { text: `원자 ${M.ENT.n}개. 칸막이가 사라지면 원자들이 건너가는 것을 막는 것이 없다. 원자들은 상자 전체에 퍼지고 퍼진 채로 있다.`, facts: s => [["왼쪽 절반", `${M.entLeft(s.c)}`], ["오른쪽 절반", `${M.ENT.n - M.entLeft(s.c)}`]] },
  partition: { text: "칸막이를 들어 올리는 데에는 기체에 일을 하지도 열을 더하지도 않는다. 퍼지는 것은 저절로 일어난다. 비가역 과정이다.", facts: () => [] },
  sbar: { text: "기체의 엔트로피는 퍼지면서 커지고, 최댓값인 평형에서 유지된다. 상자는 고립되어 있으므로 다시 줄어들 수 없다.", facts: s => [['spread', `${(100 * M.entSpread(s.c)).toFixed(0)}%`], ["모두 다시 왼쪽에 모여 있을 확률", `${sci(M.ALL_LEFT, 0)}`]] },
};
