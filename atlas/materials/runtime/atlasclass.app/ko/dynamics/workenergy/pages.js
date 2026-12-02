// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

export const PAGES = [
  {
    kicker: "3장", title: "일과 에너지", sub: "힘이 거리에 걸쳐 하는 일",
    body: `
      <p class="lede">ΣF = <i>ma</i>는 한 순간의 가속도를 줍니다. 그런데 물을 것은 어딘가에 도착했을 때 얼마나 빠른가인 경우가 많습니다. 언덕 아래에서, 스프링이 미는 끝에서처럼 말입니다. 뉴턴의 법칙을 경로를 따라 적분하면 시간 없이 그 답이 바로 나옵니다.</p>
      <p>법칙의 접선 성분을 ${tex.inline(String.raw`F_t = m v\,dv/ds`)}로 쓰고 위치 1에서 위치 2까지 적분합니다.</p>
      <div class="eq">${tex(String.raw`\int_{s_1}^{s_2} F_t\,ds = \tfrac12 m v_2^2 - \tfrac12 m v_1^2`)}</div>
      <p>좌변은 힘들이 한 <b>일</b>이고, 우변은 <b>운동 에너지</b> ${tex.inline(String.raw`T = \tfrac12 mv^2`)}의 변화량입니다. 둘 다 스칼라이며 단위는 줄(1 J = 1 N·m)이므로 방향을 분해할 필요가 없습니다.</p>
      <p>길이 ${M.PEN.L} m, ${M.PEN.m} kg의 진자를 ${M.PEN.deg}°에서 놓습니다. 내려오는 동안 중력은 ${g(M.PEN_E, 2)} J의 일을 하므로, 호의 모양에 관계없이 바닥에서 ${tex.inline(String.raw`v = \sqrt{2(${n(M.PEN_E, 2)})/${M.PEN.m}} = ${n(M.PEN_V, 2)}\text{ m/s}`)}입니다. 올라갈 때는 그 일을 돌려줍니다. 막대는 에너지가 운동 에너지와 퍼텐셜 에너지 사이에서 오가는 동안에도 총합은 그대로임을 보여 줍니다.</p>
    `,
    cam: cam('open', 19, { az: -4, el: 5, dx: -0.2 }), lit: 'oBars', look: {}, scene: 'open',
    fig: "서로 바뀌는 T와 V",
  },
  {
    kicker: '3.1', title: "힘의 일", sub: "힘 곱하기 이동 방향 거리",
    body: `
      <p class="lede">힘 <b>F</b>는 작용점이 움직이는 동안 일 ${tex.inline(String.raw`U = \int \mathbf F\cdot d\mathbf r`)}을 합니다. 운동 방향의 성분만 셉니다. 면 위를 미끄러지는 물체에 작용하는 수직항력처럼 운동에 수직인 힘은 일을 하지 않습니다.</p>
      <ul>
        <li><b>일정한 힘</b>이 직선 이동 Δ<i>s</i>와 각도 θ를 이룰 때: ${tex.inline(String.raw`U = F\cos\theta\,\Delta s`)}. ${M.CF.deg}° 방향의 ${M.CF.F} N 힘이 ${M.CF.d} m 동안 하는 일은 ${g(M.U_CF, 1)} J입니다.</li>
        <li><b>무게</b>: ${tex.inline(String.raw`U = -W\,\Delta y`)}. 경로에 관계없이 올라갈 때는 음, 내려올 때는 양입니다.</li>
        <li>강성 <i>k</i>의 <b>스프링</b>에서 자유 길이로부터 늘어난 길이를 <i>s</i>라 하면: 거기에 붙은 물체에 ${tex.inline(String.raw`U = -\tfrac12 k(s_2^2 - s_1^2)`)}.</li>
        <li><b>운동 마찰</b>: ${tex.inline(String.raw`U = -\mu_k N\,\Delta s`)}, 항상 음이며 경로의 길이에 의존합니다.</li>
      </ul>
      <p>힘 대 위치의 그래프에서 일은 곡선 아래의 넓이입니다. 스프링의 힘 <i>ks</i>는 직선이므로 두 늘어난 길이 사이의 일은 사다리꼴입니다. ${M.SPR.k} N/m의 스프링에 맞서 블록을 ${M.SPR.s1} m에서 ${M.SPR.s2} m까지 당길 때, 스프링은</p>
      <div class="eq">${tex(String.raw`U = -\tfrac12(${M.SPR.k})(${M.SPR.s2}^2 - ${M.SPR.s1}^2) = ${n(M.U_SPR, 2)}\text{ J}`)}</div>
      <p>의 일을 블록에 합니다. 블록이 바깥으로 움직이는 동안 스프링이 되당기므로 음입니다. 되돌아가게 하면 스프링은 +${g(-M.U_SPR)} J의 일을 합니다. 이 일은 ½<i>k</i>(Δ<i>s</i>)²가 아닙니다. 그 식은 ${g(0.5 * M.SPR.k * (M.SPR.s2 - M.SPR.s1) ** 2)} J밖에 주지 않습니다. 스프링이 이미 늘어나 있었기 때문입니다.</p>
    `,
    cam: cam('work', 20, { az: 3, dy: 0.4 }), lit: 'wArea', look: {}, scene: 'work',
    fig: "일은 F 아래의 넓이다",
  },
  {
    kicker: '3.2', title: "일과 에너지의 원리", sub: "T₁ + ΣU₁₋₂ = T₂",
    body: `
      <p class="lede">질점에 작용하는 모든 힘의 일을 더하면 운동 에너지의 변화량이 됩니다.</p>
      <div class="eq">${tex(String.raw`T_1 + \sum U_{1\to2} = T_2`)}</div>
      <p>자유물체도를 그리고, 어떤 힘이 일을 하는지 정하고, 경로를 따라 그 일을 더하면 속력이 나옵니다. 일을 하지 않는 힘(여기서는 수직항력, 핀의 반력)은 전혀 들어오지 않습니다.</p>
      <p>2장의 경사면을 다시 봅니다. ${M.RAMP.m} kg의 상자를 μ<sub>k</sub> = ${M.RAMP.mu}인 ${M.RAMP.deg}° 경사면에 놓고 ${M.RAMP.d} m 내려간 뒤입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} U_W &= mg\sin\theta\,d = ${n(M.U_W, 2)}\text{ J} \\ U_f &= -\mu_k mg\cos\theta\,d = ${n(M.U_F, 2)}\text{ J} \\ T_2 &= ${n(M.U_W, 2)} - ${n(-M.U_F, 2)} = ${n(M.T_END, 2)}\text{ J} \end{aligned}`)}</div>
      <p>따라서 ${tex.inline(String.raw`v_2 = \sqrt{2T_2/m} = ${n(M.V_END, 2)}\text{ m/s}`)}이며, 가속도나 시간을 구하지 않고도 ΣF = <i>ma</i>가 준 것과 같은 답이 나옵니다. 막대는 상자가 미끄러지는 동안 이를 집계합니다. 무게의 일(양), 마찰의 일(음, 크기로 표시), 그리고 그것들이 남기는 운동 에너지입니다.</p>
      <p>이 원리는 내력의 일을 함께 센다면 질점계에도 적용됩니다. 팽팽하고 늘어나지 않는 줄로 연결된 물체에서는 그 내력의 일이 쌍으로 상쇄됩니다.</p>
    `,
    cam: cam('ramp', 19.5, { az: -3, dx: -0.3 }), lit: 'rBars', look: {}, scene: 'ramp',
    fig: "일의 합산",
  },
  {
    kicker: '3.3', title: "동력과 효율", sub: "일을 하는 빠르기",
    body: `
      <p class="lede"><b>동력</b>은 일을 하는 비율입니다. 움직이는 질점에 작용하는 힘에 대해</p>
      <div class="eq">${tex(String.raw`P = \frac{dU}{dt} = \mathbf F\cdot\mathbf v`)}</div>
      <p>단위는 와트(1 W = 1 J/s)입니다. 기계는 일이 아니라 낼 수 있는 동력으로 등급이 매겨집니다. 같은 들어올림을 천천히 하면 더 작은 모터로 충분합니다.</p>
      <p>호이스트가 ${M.HOIST.m} kg을 일정한 ${M.HOIST.v} m/s로 들어올립니다. 속력이 일정하면 케이블 장력이 무게와 같으므로, 하중에 전달되는 동력은</p>
      <div class="eq">${tex(String.raw`\begin{gathered} P_{\text{out}} = Tv = mgv \\ = (${M.HOIST.m})(${M.G})(${M.HOIST.v}) = ${n(M.P_OUT, 0)}\text{ W} \end{gathered}`)}</div>
      <p>어떤 기계도 받아들인 것을 모두 내보내지는 못합니다. 마찰과 전기적 손실이 일부를 열로 바꿉니다. <b>효율</b>은 ${tex.inline(String.raw`\varepsilon = P_{\text{out}}/P_{\text{in}}`)}입니다. 효율이 ${g(M.HOIST.eff * 100)}%인 모터에서는 ${tex.inline(String.raw`P_{\text{in}} = ${n(M.P_OUT, 0)}/${M.HOIST.eff} = ${n(M.P_IN / 1000, 2)}\text{ kW}`)}이고 ${g((M.P_IN - M.P_OUT) / 1000, 2)} kW가 손실됩니다.</p>
      <p>같은 식으로 자동차 엔진의 크기도 정합니다. 항력과 구름 저항이 합쳐 ${M.CAR.F} N일 때 ${M.CAR.v} m/s로 순항하려면 바퀴에서 ${tex.inline(String.raw`Fv = ${n(M.P_CAR / 1000, 0)}\text{ kW}`)}이 필요하며, 약 20마력입니다. 항력은 <i>v</i>²에 따라 커지므로 순항 동력은 <i>v</i>³에 따라 커집니다.</p>
    `,
    cam: cam('hoist', 19.5, { az: 3, dx: -0.6 }), lit: 'hBars', look: {}, scene: 'hoist',
    fig: "입력 동력, 출력 동력",
  },
  {
    kicker: '3.4', title: "보존력", sub: "처음과 끝에만 달린 일",
    body: `
      <p class="lede">두 점 사이에서 중력이 하는 일은 어떤 경로를 택하든 −<i>W</i>Δ<i>y</i>입니다. 스프링이 하는 일 −½<i>k</i>(<i>s</i>₂² − <i>s</i>₁²)도 마찬가지입니다. 이런 힘을 <b>보존력</b>이라 하며, 각각 <b>퍼텐셜 에너지</b> <i>V</i>를 가져서 그 일이 ${tex.inline(String.raw`U_{1\to2} = V_1 - V_2`)}입니다.</p>
      <div class="eq">${tex(String.raw`V_g = Wy \qquad V_e = \tfrac12 ks^2`)}</div>
      <p>힘은 퍼텐셜의 기울기이며 내리막을 향합니다. ${tex.inline(String.raw`\mathbf F = -\nabla V`)}. 마찰과 항력은 보존력이 아닙니다. 그 일은 물체가 얼마나 멀리 가는지에 달려 있고 언제나 에너지를 빼앗습니다.</p>
      <p>마찰 없는 두 트랙이 ${M.DROP.h} m 높이의 A와 바닥에서 ${M.DROP.w} m 떨어진 B를 잇습니다. 중력은 어느 트랙에서나 같은 일을 하므로 공은 어느 쪽으로든 같은 속력으로 B에 도착합니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_B = \sqrt{2gh} \\ = \sqrt{2(${M.G})(${M.DROP.h})} = ${n(M.V_DROP, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>하지만 같은 시간에 도착하지는 않습니다. 직선 트랙은 ${g(M.LINE.T, 2)} s가 걸리고, 처음에 가파르게 떨어져 일찍 속력을 얻는 곡선 트랙은 ${g(M.CYC.T, 2)} s가 걸립니다. 그 모양은 사이클로이드이며 두 점 사이의 가장 빠른 경로입니다(최단강하곡선). 에너지는 속력을 주고, 시간은 운동방정식만이 줍니다.</p>
    `,
    cam: cam('paths', 16.5, { az: -4 }), lit: 'cSpeed', look: {}, scene: 'paths',
    fig: "같은 높이 차, 같은 속력, 다른 시간",
  },
  {
    kicker: '3.5', title: "에너지 보존", sub: "T₁ + V₁ = T₂ + V₂",
    body: `
      <p class="lede">일을 하는 모든 힘이 보존력일 때는 그 일을 퍼텐셜 에너지로 반대편으로 옮길 수 있고, 남는 것이 보존 법칙입니다.</p>
      <div class="eq">${tex(String.raw`T_1 + V_1 = T_2 + V_2`)}</div>
      <p><i>k</i> = ${M.LAU.k} N/m인 발사기 스프링을 ${M.LAU.m} kg 블록에 맞대어 ${M.LAU.x} m 압축했다가, 위로 휘어 올라가는 매끄러운 트랙으로 놓습니다. 모든 것이 스프링 에너지로 시작합니다.</p>
      <div class="eq">${tex(String.raw`V_e = \tfrac12(${M.LAU.k})(${M.LAU.x})^2 = ${n(M.LAU_E, 1)}\text{ J}`)}</div>
      <p>블록은 ${tex.inline(String.raw`\sqrt{2(${n(M.LAU_E)})/${M.LAU.m}} = ${n(M.LAU_V0, 2)}\text{ m/s}`)}로 스프링을 떠납니다. 트랙을 ${M.LAU_Y} m 올라간 지점에서는 ${g(M.LAU.m * M.G * M.LAU_Y, 2)} J이 중력 에너지이므로</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \tfrac12(${M.LAU.m})v^2 = ${n(M.LAU_E)} - ${n(M.LAU.m * M.G * M.LAU_Y, 3)} \\ \Rightarrow\ v = ${n(M.LAU_VY, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>블록은 ${g(M.LAU_E)} J 전부가 중력 에너지가 되는 ${tex.inline(String.raw`h = ${n(M.LAU_E)}/(${M.LAU.m} \cdot ${M.G}) = ${n(M.LAU_H, 2)}\text{ m}`)}까지 올라간 뒤 미끄러져 내려와, 출발했을 때만큼 스프링을 압축합니다. 트랙의 모양은 이동 시간을 바꾸지만 블록이 도달하는 높이는 바꾸지 않습니다.</p>
      <p>마찰이 있으면 ${tex.inline(String.raw`T_1 + V_1 + U_{\text{nc}} = T_2 + V_2`)}로 쓰며, 비보존력의 일 <i>U</i><sub>nc</sub>는 음이고 열이 되는 에너지입니다.</p>
    `,
    cam: cam('launch', 21, { az: 3, dx: 0.8 }), lit: 'lBars', look: {}, scene: 'launch',
    fig: "스프링, 중력, 운동: 하나의 총량",
  },
  {
    kicker: '3.6', title: "에너지와 힘을 함께: 루프", sub: "출발 높이는 얼마여야 하나",
    body: `
      <p class="lede">에너지는 각 지점에서의 속력을 주고, 법선 방향 식은 그다음 트랙이 공급해야 하는 힘을 줍니다. 이 둘로 고전적인 질문에 답할 수 있습니다. 공이 루프를 돌려면 어느 높이에서 출발해야 할까요?</p>
      <p>반지름 <i>R</i>인 루프의 꼭대기에서 트랙은 <i>N</i>으로 아래로 밀고 중력은 <i>mg</i>로 아래로 당기며, 둘이 합쳐 <i>mv</i>²/<i>R</i>을 공급해야 합니다. 트랙은 밀기만 할 수 있으므로 <i>N</i> ≥ 0이고, 공이 낼 수 있는 가장 느린 속력은</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mg = \frac{mv_{\text{top}}^2}{R} \\ \Rightarrow\ v_{\text{top}} = \sqrt{gR} = ${n(M.V_TOP, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p><i>R</i> = ${M.LOOP.R} m일 때입니다. 놓은 지점(정지, 높이 <i>h</i>)에서 꼭대기(높이 2<i>R</i>)까지의 에너지는</p>
      <div class="eq">${tex(String.raw`\begin{gathered} mgh = mg(2R) + \tfrac12 m(gR) \\ \Rightarrow\ h = 2.5R = ${n(M.H_MIN)}\text{ m} \end{gathered}`)}</div>
      <p>이보다 낮으면 공은 꼭대기에 이르기 전에 트랙을 떠납니다. 바닥에서의 속력은 ${g(M.V_BOT, 2)} m/s이고, 트랙은 다음 힘으로 위로 밀어야 합니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} N = mg + \frac{mv^2}{R} \\ = mg + 5mg = 6mg \end{gathered}`)}</div>
      <p>어떤 루프, 어떤 공이든 공 무게의 여섯 배입니다. (실제 공은 구르기도 하여 에너지 일부가 회전으로 가며, 6장에서 그것을 다시 넣습니다.)</p>
    `,
    cam: cam('loop', 22, { az: -2, dx: -0.4 }), lit: 'pNormal', look: {}, scene: 'loop',
    fig: "루프를 간신히 도는 경우",
  },
];

const P = (scene, s) => M.phase(scene, s);
const pen = s => M.penTh(P('open', s));
export const PLATES = {
  oPend: { text: `${M.PEN.L} m 줄에 매달린 ${M.PEN.m} kg의 추가 ${M.PEN.deg}°에서 흔들린다.`, facts: s => [['angle', `${g(pen(s) * 180 / Math.PI, 1)}°`], ['height', `${g(M.PEN.L * (1 - Math.cos(pen(s))), 2)} m`]] },
  oVel: { text: "추의 속도, 호를 따라.", facts: s => [['v', `${g(Math.sqrt(2 * Math.max(M.penT(pen(s)), 0) / M.PEN.m), 2)} m/s`]] },
  oBars: { text: "운동 에너지 T, 퍼텐셜 에너지 V (바닥에서 0), 그리고 그 합.", facts: s => [['T', `${g(M.penT(pen(s)), 2)} J`], ['V', `${g(M.penV(pen(s)), 2)} J`], ["T + V", `${g(M.PEN_E, 2)} J`]] },
  wSpring: { text: `강성 ${M.SPR.k} N/m의 스프링. 힘은 ks이며 자유 길이 쪽으로 되돌린다.`, facts: s => [['s', `${g(M.sprS(P('work', s)), 3)} m`], ['F', `${g(M.SPR.k * M.sprS(P('work', s)), 1)} N`]] },
  wBlock: { text: "매끄러운 바닥에서 당겼다가 되돌려 놓은 블록.", facts: () => [] },
  wLine: { text: "힘 대 늘어난 길이: F = ks.", facts: () => [['slope', `${M.SPR.k} N/m`]] },
  wArea: { text: "s₁에서 현재 늘어난 길이까지 선 아래의 넓이: 지금까지 스프링에 맞서 한 일.", facts: s => { const sv = Math.max(M.sprS(P('work', s)), M.SPR.s1); return [['area', `${g(0.5 * M.SPR.k * (sv * sv - M.SPR.s1 ** 2), 2)} J`]]; } },
  rCrate: { text: "상자, 그 무게, 수직항력(일 없음), 마찰력.", facts: s => [['s', `${g(M.rampS(P('ramp', s)), 2)} m`]] },
  rBars: { text: "무게의 일(+), 마찰의 일(−, 크기로 그림), 그리고 그것들이 남기는 운동 에너지.", facts: s => { const sd = M.rampS(P('ramp', s)), uw = M.U_W * sd / M.RAMP.d, uf = M.U_F * sd / M.RAMP.d; return [['U_W', `${g(uw, 1)} J`], ['U_f', `${g(uf, 1)} J`], ['T', `${g(uw + uf, 1)} J`]]; } },
  hMotor: { text: "모터가 케이블을 감는 드럼을 돌린다.", facts: () => [['P_in', `${g(M.P_IN / 1000, 2)} kW`], ['ε', `${M.HOIST.eff}`]] },
  hCrate: { text: `${M.HOIST.m} kg이 일정한 속력으로 올라감: 장력은 무게와 같다.`, facts: () => [['T', `${g(M.HOIST.m * M.G, 0)} N`], ['v', `${M.HOIST.v} m/s`]] },
  hBars: { text: "입력 동력, 하중에 전달되는 동력, 그리고 열로 손실되는 차이.", facts: () => [['P_out', `${g(M.P_OUT / 1000, 2)} kW`], ['lost', `${g((M.P_IN - M.P_OUT) / 1000, 3)} kW`]] },
  cLine: { text: "A에서 B까지 마찰 없는 직선 트랙.", facts: () => [['time', `${g(M.LINE.T, 3)} s`]] },
  cCurve: { text: "A에서 B까지 사이클로이드: 처음이 가파르므로 더 일찍 속력을 얻는다.", facts: () => [['time', `${g(M.CYC.T, 3)} s`]] },
  cSpeed: { text: `${M.DROP.h} m 낙하는 어떤 마찰 없는 트랙에서든 바닥에서 √(2gh)를 준다.`, facts: () => [['v_B', `${g(M.V_DROP, 2)} m/s`]] },
  lTrack: { text: "매끄러운 트랙: 평평하다가 y = (x − 2.5)²/2.5로 위로 휜다.", facts: () => [["꼭대기 도달", `${g(M.LAU_H, 2)} m`]] },
  lSpring: { text: `${M.LAU.x} m 압축된 ${M.LAU.k} N/m의 스프링.`, facts: () => [['stored', `${g(M.LAU_E)} J`]] },
  lBlock: { text: `${M.LAU.m} kg의 블록.`, facts: s => { const [x, y] = M.lauPos(P('launch', s)); return [['height', `${g(y, 2)} m`], ['speed', `${g(M.lauV([x, y]), 2)} m/s`]]; } },
  lBars: { text: "스프링 에너지, 중력 에너지, 운동 에너지. 합은 언제나 같은 40 J이다.", facts: s => { const [x, y] = M.lauPos(P('launch', s)), Ve = 0.5 * M.LAU.k * Math.max(-x, 0) ** 2, Vg = M.LAU.m * M.G * y; return [['V_e', `${g(Ve, 1)} J`], ['V_g', `${g(Vg, 1)} J`], ['T', `${g(Math.max(M.LAU_E - Ve - Vg, 0), 1)} J`]]; } },
  pTrack: { text: `반지름 ${M.LOOP.R} m의 루프로 이어지는 경사로.`, facts: () => [["최소 출발 높이", `${M.H_MIN} m`]] },
  pBall: { text: "정확히 2.5R에서 정지 상태로 놓은 공.", facts: s => { const [, y] = M.loopPos(P('loop', s)); return [['height', `${g(y, 2)} m`], ['speed', `${g(M.loopV([0, y]), 2)} m/s`]]; } },
  pNormal: { text: "루프 위에서: 트랙이 미는 힘과 무게. 꼭대기에서 미는 힘은 0이고, 바닥에서는 6mg이다.", facts: () => [["꼭대기에서의 v", `${g(M.V_TOP, 2)} m/s`], ["바닥에서의 N", `${g(M.N_BOT, 1)} N (1 kg당)`]] },
  pBars: { text: "경로에 따른 중력 에너지와 운동 에너지.", facts: () => [['total', `${g(M.LOOP.m * M.G * M.H_MIN, 2)} J`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/workenergy.mjs
