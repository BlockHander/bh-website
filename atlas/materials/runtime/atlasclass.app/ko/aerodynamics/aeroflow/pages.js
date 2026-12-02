// Chapter 1, page by page: air in flight. Text on the left page; on the right, the camera, the lit scene and what is
// shown. Fluid basics (pressure, continuity, Bernoulli) are the Fluids book's; this chapter starts where air meets a
// wing. Every number from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');   // 101 325
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const A0 = M.isa(0), A11 = M.isa(11000);

export const PAGES = [
  {
    kicker: "1장", title: "비행 중의 공기", sub: "상대풍",
    body: `
      <p class="lede"><b>공기역학</b>은 공기 속을 움직이는 물체에 공기가 가하는 힘을 연구하는 학문입니다. 비행기를 떠받치는 양력과 비행기를 붙잡는 항력이 그 예입니다.</p>
      <p>중요한 것은 <i>상대</i> 운동뿐입니다. 정지한 공기 속을 ${M.AIRSPEED} m/s로 나는 날개가 받는 힘은, 정지한 날개에 공기가 ${M.AIRSPEED} m/s로 불어올 때 받는 힘과 똑같습니다. 그래서 공기역학자는 날개 위에 앉아 지나가는 공기를 봅니다. 다가오는 공기가 <b>상대풍</b>, 곧 <b>자유류</b>이고 그 속도가 <i>V</i><sub>∞</sub>입니다. 풍동은 이 생각을 강철로 만든 장치입니다.</p>
      <p>도구는 <a href="/atlas/atlas/ko/physics/fluids/">유체</a>에서 배운 압력, 연속 방정식, 유선을 따라 적용하는 베르누이 방정식입니다. 이 책은 그것을 날개에 적용하고, 물에서는 거의 없는 공기의 특징을 더합니다. 공기는 고도에 따라 밀도가 변하고, 음속 가까이에서는 압축됩니다.</p>
      <p>날개 단면에는 앞전에서 뒷전까지 이은 <b>시위선</b>을 그립니다. 시위선과 상대풍 사이의 각이 <b>받음각</b> α이고, 여기서는 ${f(M.WIND.alpha * 180 / Math.PI, 0)}°입니다.</p>
      <p class="hintline">파란 점 하나하나는 흐름의 정확한 유선을 따라 움직이는 공기 덩어리입니다. 단면을 클릭하면 무엇인지 볼 수 있습니다.</p>`,
    cam: { target: at('wind', 0, 1.6), az: 0, el: 6, dist: 21 }, lit: 'wing', scene: 'wind', look: {},
    fig: "바람 속에 고정된 날개 단면",
  },
  {
    kicker: '1.1', title: "표준 대기", sub: "높이 올라갈수록 희박하고 차가워진다",
    body: `
      <p class="lede">비행기가 받는 힘은 비행하는 공기의 밀도에 비례하고, 그 밀도는 순항 고도에 이르는 동안 절반 넘게 줄어듭니다. 그래서 기술자는 약속된 평균 상태인 <b>표준대기</b>(미국 표준대기, 1976)로 설계합니다.</p>
      <p>공기는 이상 기체이고, 각 층은 그 위에 있는 공기의 무게를 떠받칩니다.</p>
      <div class="eq">${tex(String.raw`p = \rho R T, \qquad \frac{dp}{dh} = -\rho g`)}</div>
      <p>여기서 공기의 <i>R</i> = ${f(M.R_AIR, 1)} J/(kg·K)입니다. <b>대류권</b>에서는 대류권계면 ${M.TROPO / 1000} km까지 1 km당 온도가 ${f(M.LAPSE * 1000, 1)} K씩 떨어지고, 그 위로 20 km까지는 ${f(M.T11, 2)} K로 일정합니다.</p>
      <table class="data">
        <tr><th><i>h</i></th><th><i>T</i></th><th><i>p</i></th><th>ρ</th></tr>
        ${M.ALTS.map(h => { const a = M.isa(h); return `<tr><td>${h / 1000} km</td><td>${f(a.T, 2)} K</td><td>${g(a.p)} Pa</td><td>${f(a.rho, 4)} kg/m³</td></tr>`; }).join('')}
      </table>
      <p>밀도는 약 ${f(M.RHO_HALF / 1000, 1)} km에서 절반이 됩니다. 11 km를 나는 여객기의 날개는 활주로에서의 ${f(A11.rho / A0.rho * 100, 0)}%밖에 안 되는 밀도의 공기를 만나므로, 같은 양력을 얻으려면 더 빨리 날아야 합니다.</p>
      <p class="hintline">왼쪽: 온도. 오른쪽: 해수면 값에 대한 비율로 나타낸 밀도(파랑)와 압력(회색).</p>`,
    cam: { target: at('isa', 0, 2.6), az: -8, el: 6, dist: 32 }, lit: 'isa', scene: 'isa', look: {},
    fig: "20 km까지의 표준대기",
  },
  {
    kicker: '1.2', title: "동압", sub: "피토관이 재는 것",
    body: `
      <p class="lede">공기를 멈추게 하면 압력이 ½ρ<i>V</i>²만큼 올라갑니다. 이 양에는 <b>동압</b>이라는 이름이 있고, 거의 모든 공기역학적 힘은 계수에 동압을 곱한 꼴로 씁니다.</p>
      <div class="eq">${tex(String.raw`q_\infty = \tfrac12 \rho_\infty V_\infty^2, \qquad p_0 = p + q`)}</div>
      <p><b>피토 정압관</b>은 이것을 바로 읽습니다. 관 끝의 구멍은 바람을 마주 보고 있어 그곳의 공기가 멈추고(<b>정체점</b>), 구멍은 <b>전압</b> <i>p</i><sub>0</sub>를 느낍니다. 옆면의 구멍은 흐트러지지 않은 <b>정압</b> <i>p</i>를 느낍니다. 둘의 차가 <i>q</i>이므로 (저속에서는)</p>
      <div class="eq">${tex(String.raw`V = \sqrt{\frac{2(p_0 - p)}{\rho}}`)}</div>
      <p>해수면에서 ${M.PITOT.vMin} m/s이면 <i>q</i> = ${g(M.qAt(M.PITOT.vMin))} Pa(${f(M.dhWater(M.qAt(M.PITOT.vMin)) * 100, 1)} cm 물기둥), ${M.PITOT.vMax} m/s이면 ${g(M.qAt(M.PITOT.vMax))} Pa(${f(M.dhWater(M.qAt(M.PITOT.vMax)) * 100, 1)} cm)입니다. 속도가 네 배면 압력은 열여섯 배입니다.</p>
      <p>대기 속도계는 해수면 밀도를 써서 <i>q</i>를 속도로 바꿉니다. 높은 곳에서는 낮게 읽습니다. 10 km에서 지시 속도 ${M.EAS} m/s는 실제로는 ${f(M.tasFor(M.EAS, 10000), 0)} m/s입니다. 하지만 날개가 느끼는 것은 <i>q</i>이므로 조종사는 지시 속도를 보고 비행합니다.</p>
      <p class="hintline">전압 쪽 물기둥은 눌려 내려가고 정압 쪽은 올라갑니다. 관을 클릭하면 측정값을 볼 수 있습니다.</p>`,
    cam: { target: at('pitot', -0.3, 1.25), az: -10, el: 10, dist: 12.5 }, lit: 'pitot', scene: 'pitot', look: {},
    fig: "피토 정압관과 마노미터",
  },
  {
    kicker: '1.3', title: "마하수", sub: "음속에 대한 속도",
    body: `
      <p class="lede">공기는 압축될 수 있고, 흐름이 공기를 얼마나 압축하는지는 흐름의 속도가 압력 신호가 전해지는 속도, 곧 <b>음속</b>에 비해 얼마나 큰지에 달려 있습니다.</p>
      <div class="eq">${tex(String.raw`a = \sqrt{\gamma R T}, \qquad M = \frac{V}{a}`)}</div>
      <p>공기의 γ = ${M.GAMMA}입니다. 음속은 온도에만 따라 정해지며, 해수면에서 ${f(A0.a, 1)} m/s, 11 km 위의 차가운 공기에서 ${f(A11.a, 1)} m/s입니다.</p>
      <p>그래서 같은 속도라도 높은 곳에서는 <b>마하수</b>가 더 큽니다. ${M.MACH.V} m/s를 유지하는 제트기는 활주로의 <i>M</i> = ${f(M.machAt(M.MACH.V, 0), 3)}에서 대류권계면 위의 <i>M</i> = ${f(M.machAt(M.MACH.V, 11000), 3)}까지 올라갑니다.</p>
      <table class="data">
        <tr><th>영역</th><th><i>M</i></th></tr>
        <tr><td>거의 비압축성</td><td>0.3 미만</td></tr>
        <tr><td>아음속</td><td>0.3에서 약 0.8</td></tr>
        <tr><td>천음속</td><td>약 0.8에서 1.2</td></tr>
        <tr><td>초음속</td><td>1.2에서 5</td></tr>
        <tr><td>극초음속</td><td>약 5 초과</td></tr>
      </table>
      <p><i>M</i> = 1을 넘으면 어떻게 되는지는 5장에서 다룹니다.</p>`,
    cam: { target: at('mach', 0.9, 2.3), az: -6, el: 5, dist: 19 }, lit: 'mach', scene: 'mach', look: {},
    fig: "고도가 높아지면 음속이 떨어진다",
  },
  {
    kicker: '1.4', title: "레이놀즈 수", sub: "모형이 작은 비행기가 아닌 이유",
    body: `
      <p class="lede">공기는 조금 끈적이기도 합니다. 그 끈적임이 얼마나 중요한지는 공기의 관성력과 점성력의 비인 <b>레이놀즈 수</b>로 나타냅니다.</p>
      <div class="eq">${tex(String.raw`Re = \frac{\rho V L}{\mu}`)}</div>
      <p>날개에서 <i>L</i>은 시위 길이입니다. 해수면에서 점성 계수는 μ = ${f(M.MU0 * 1e5, 3)} × 10⁻⁵ Pa·s이므로, 시위 ${M.RE.chord} m인 날개가 ${M.RE.V} m/s로 날면 <i>Re</i> = ${f(M.RE_FULL / 1e6, 2)}백만입니다. 모양이 같고 <i>Re</i>와 <i>M</i>이 같은 두 흐름은 크기만 다른 같은 흐름입니다. 풍동은 이 원리로 작동합니다.</p>
      <p>문제는 이것입니다. 같은 속도에서 1:10 모형의 <i>Re</i>는 ${f(M.RE_MODEL / 1e6, 3)}백만으로 열 배 작고, 표면의 얇은 공기층이 다르게 움직입니다(3장). 속도로 <i>Re</i>를 맞추면 ${M.V_MATCH} m/s, 마하 ${f(M.M_MATCH, 2)}이 되어 마하수가 틀립니다. 해결책은 더 조밀한 공기입니다. ${M.P_MATCH}기압(같은 온도)에서는 ρ가 ${M.P_MATCH}배 커져 <i>Re</i>가 맞습니다. 큰 연구용 풍동은 공기를 가압하거나 냉각해서 밀도를 높입니다.</p>
      <p class="hintline">모형의 공기(오른쪽)는 열 배 작은 물체 둘레를 열 배 빠르게 흐릅니다. 무늬는 같지만 점성 흐름은 같지 않습니다.</p>`,
    cam: { target: at('re', 0.6, 1.5), az: -12, el: 8, dist: 18 }, lit: 're', scene: 're', look: {},
    fig: "날개와 그 1:10 모형",
  },
];

export const PLATES = {
  wing: { text: `이 단면은 주코프스키 에어포일로, 이상 유동을 정확한 식으로 쓸 수 있는 모양입니다. 공기는 그 정확한 해로 그렸습니다. 멀리 앞에서 공기는 <i>V</i><sub>∞</sub>로 직선을 따라 움직이고, 단면 가까이에서 유선이 휘고 모입니다. 힘은 같은 곳에서 압력이 달라지는 데서 생깁니다.`,
    facts: () => [["자유류 속도", `${M.AIRSPEED} m/s`], ["받음각", `${f(M.WIND.alpha * 180 / Math.PI, 0)}°`], ['frame', "날개 기준: 공기가 움직이고 날개는 정지"]] },
  isa: { text: `온도는 대류권에서 직선으로 떨어지고 11 km 위에서는 일정합니다. 압력은 각 층이 그 위 공기의 무게를 떠받치기 때문에 떨어지고, 밀도는 <i>p</i> = ρ<i>RT</i>에서 정해집니다.`,
    facts: s => { const a = M.isa(M.climbH(s.c)); return [['altitude', `${f(a.h / 1000, 2)} km`], ['T', `${f(a.T, 2)} K`], ['p', `${g(a.p)} Pa`], ['ρ', `${f(a.rho, 4)} kg/m³ = 해수면의 ${f(a.rho / M.SL.rho * 100, 1)}%`]]; } },
  pitot: { text: `앞쪽 구멍은 정지한 공기, 곧 전압을 느낍니다. 옆 구멍은 흐름 자체의 압력을 느낍니다. 둘 사이의 마노미터에서 물기둥의 무게가 그 차이 ½ρ<i>V</i>²와 균형을 이룹니다.`,
    facts: s => { const v = M.pitotV(s.c), qq = M.qAt(v); return [["대기 속도 V", `${f(v, 1)} m/s`], ["q = ½ρV²", `${g(qq)} Pa`], ["물기둥 Δh = q/(ρ_w g)", `${f(M.dhWater(qq) * 100, 2)} cm`], ["속도로 환산 √(2q/ρ)", `${f(M.vFromQ(qq), 1)} m/s`]]; } },
  mach: { text: `음속은 온도를 따라갑니다. 대류권에서는 온도와 함께 떨어지고 그 위에서는 일정합니다. 제트기의 속도는 고정이므로 마하수가 올라갑니다.`,
    facts: s => { const h = M.machH(s.c), a = M.isa(h); return [['altitude', `${f(h / 1000, 2)} km`], ['T', `${f(a.T, 2)} K`], ["a = √(γRT)", `${f(a.a, 1)} m/s`], ["M = V/a", f(M.MACH.V / a.a, 3)]]; } },
  re: { text: `모양도, 공기도, 속도도 같고 크기만 다르므로 <i>Re</i>가 열 배 다릅니다. 모형의 흐름을 날개의 흐름과 정말 같게 하려면 속도가 아니라 ρ를 열 배 높이거나(또는 μ를 열 배 낮추어야) 합니다. 속도를 바꾸면 마하수가 달라지기 때문입니다.`,
    facts: () => [["실물 크기: ρVc/μ", `${f(M.RE_FULL / 1e6, 2)} × 10⁶`], ["모형: ρVc/μ", `${f(M.RE_MODEL / 1e6, 3)} × 10⁶`], ["맞추는 데 필요한 속도", `${M.V_MATCH} m/s (M ${f(M.M_MATCH, 2)})`], ["맞추는 데 필요한 밀도", `해수면의 ${M.P_MATCH}배`]] },
};
