// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const C = M.SC60;

export const PAGES = [
  {
    kicker: "5장", title: "강체의 평면 운동학", sub: "물체의 모든 점이 움직이는 방식",
    body: `
      <p class="lede">질점은 속도가 하나입니다. 강체는 점마다 속도가 다르며, 이 챕터의 일은 몇 개의 수, 즉 한 점의 운동과 물체가 회전하는 빠르기로부터 그 모두를 구하는 것입니다.</p>
      <p>평면에서 움직이는 물체는 세 가지 중 하나를 합니다.</p>
      <ul>
        <li><b>병진</b>: 물체 안의 모든 선이 방향을 유지하므로 모든 점의 속도와 가속도가 같습니다. 직선이나 곡선을 따라 움직일 수 있습니다(관람차의 곤돌라).</li>
        <li><b>고정축에 대한 회전</b>: 모든 점이 축을 중심으로 원운동을 합니다(플라이휠, 문).</li>
        <li><b>일반 평면 운동</b>: 둘이 동시에 일어납니다(구르는 바퀴, 연결봉).</li>
      </ul>
      <p>반지름 ${M.WH.r} m의 바퀴가 미끄러짐 없이 ${M.WH.v} m/s로 구르므로 ${tex.inline(String.raw`\omega = v/r = ${M.W_WH}\text{ rad/s}`)}로 회전합니다. 접촉점은 그 순간 정지해 있습니다. 다른 모든 점은 바퀴가 접촉점을 중심으로 회전하는 것처럼 움직입니다. 중심은 ${M.WH.v} m/s, 꼭대기는 바퀴 속력의 두 배인 ${g(M.V_TOP)} m/s, 차축과 같은 높이의 점들은 ${g(M.V_SIDE, 2)} m/s로 45° 아래나 위 방향입니다. 테두리의 한 점은 사이클로이드를 그리며, 도로에 닿을 때마다 정지합니다.</p>
    `,
    cam: cam('open', 20, { az: -3, el: 4 }), lit: 'wVel', look: {}, scene: 'open',
    fig: "꼭대기는 두 배 빠르게 움직인다",
  },
  {
    kicker: '5.1', title: "고정축에 대한 회전", sub: "θ, ω, α와 그것이 실어 나르는 점들",
    body: `
      <p class="lede">고정축을 중심으로 회전하는 물체는 직선 위의 질점이 위치 하나로 기술되듯이 각도 하나 θ로 기술됩니다. <b>각속도</b>와 <b>각가속도</b>는 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \omega = \frac{d\theta}{dt}, \qquad \alpha = \frac{d\omega}{dt} \\ \alpha\,d\theta = \omega\,d\omega \end{gathered}`)}</div>
      <p>α가 일정하면 1장의 공식이 그대로 이어집니다. ${tex.inline(String.raw`\omega = \omega_0 + \alpha t`)}, ${tex.inline(String.raw`\theta = \omega_0 t + \tfrac12\alpha t^2`)}, ${tex.inline(String.raw`\omega^2 = \omega_0^2 + 2\alpha\theta`)}.</p>
      <p>반지름 <i>r</i>의 점은 원 위를 움직이므로 1장의 법선 및 접선 성분이 그 운동을 줍니다.</p>
      <div class="eq">${tex(String.raw`v = \omega r, \qquad a_t = \alpha r, \qquad a_n = \omega^2 r`)}</div>
      <p>반지름 ${M.FW.r} m의 플라이휠이 정지 상태에서 α = ${M.FW.al} rad/s²로 출발합니다. ${M.FW.T} s 후 ${tex.inline(String.raw`\omega = ${M.W_FW}\text{ rad/s}`)}이고 ${tex.inline(String.raw`\theta = \tfrac12(${M.FW.al})(${M.FW.T})^2 = ${M.TH_FW}\text{ rad}`)}만큼 회전하여 한 바퀴에 조금 못 미칩니다. 그때 테두리의 한 점은 ${g(M.VR_FW, 2)} m/s로 움직이며</p>
      <div class="eq">${tex(String.raw`\begin{gathered} a_t = ${n(M.AT_FW, 2)}, \quad a_n = ${M.W_FW}^2(${M.FW.r}) = ${n(M.AN_FW, 2)} \\ a = \sqrt{a_t^2 + a_n^2} = ${n(M.A_FW, 2)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>가속도의 거의 전부가 축을 향합니다. 그림은 그다음 관성으로 돌게 하다가 정지시킵니다. ω 대 <i>t</i> 그래프에서 기울기는 α이고 넓이는 회전한 각도입니다.</p>
    `,
    cam: cam('spin', 23, { az: 2, el: 4, dx: 0.4 }), lit: 'fAcc', look: {}, scene: 'spin',
    fig: "기울기 α, 넓이 θ",
  },
  {
    kicker: '5.2', title: "기어와 벨트", sub: "맞닿는 곳에서는 속력이 같다",
    body: `
      <p class="lede">맞물린 두 기어, 또는 미끄러지지 않는 벨트로 연결된 두 풀리는 속력을 하나로 공유합니다. 접촉점에서 이(또는 벨트)가 함께 움직이기 때문입니다. 이 한 가지 사실이 두 회전을 이어 줍니다.</p>
      <div class="eq">${tex(String.raw`v = \omega_A r_A = \omega_B r_B \qquad \frac{\omega_B}{\omega_A} = \frac{r_A}{r_B}`)}</div>
      <p>반지름 ${M.GR.rA} m의 기어 A가 ${M.GR.wA} rad/s로 회전하며 반지름 ${M.GR.rB} m의 기어 B를 구동합니다. 이가 맞물리는 곳에서 두 테두리는 ${tex.inline(String.raw`${M.GR.wA}(${M.GR.rA}) = ${g(M.V_PITCH)}\text{ m/s}`)}로 움직이므로</p>
      <div class="eq">${tex(String.raw`\omega_B = \frac{${g(M.V_PITCH)}}{${M.GR.rB}} = ${g(M.W_B)}\text{ rad/s}`)}</div>
      <p>방향은 반대입니다. 큰 기어는 ${M.GR.rB / M.GR.rA}배 느리게 돌며, 이는 두 테두리에 이가 같은 간격으로 놓여 있으므로 잇수의 비(여기서는 8 대 20)와 같습니다. 벨트는 교차시키지 않는 한 방향을 뒤집지 않고 유지합니다.</p>
    `,
    cam: cam('gears', 18, { az: 2, el: 6 }), lit: 'gV', look: {}, scene: 'gears',
    fig: "테두리 속력은 같고 회전은 다르다",
  },
  {
    kicker: '5.3', title: "상대속도", sub: "A의 속도로부터 구하는 B의 속도",
    body: `
      <p class="lede">물체의 한 점 A에서 보면, 다른 어느 점 B도 A로부터의 거리가 고정되어 있으므로 A를 중심으로 한 원 위에서만 움직일 수 있습니다. 따라서 B의 속도는 A의 속도에 A에 대한 회전 성분을 더한 것입니다.</p>
      <div class="eq">${tex(String.raw`\mathbf v_B = \mathbf v_A + \boldsymbol\omega\times\mathbf r_{B/A}`)}</div>
      <p>평면에서는 ${tex.inline(String.raw`\omega\,\mathbf k\times(x\,\mathbf i + y\,\mathbf j) = \omega(-y\,\mathbf i + x\,\mathbf j)`)}입니다. 상대 성분은 ω에 거리를 곱한 값으로 AB 선에 수직입니다.</p>
      <p>슬라이더-크랭크: 크랭크 OA(${M.SC.r} m)가 일정하게 ${M.SC.w} rad/s로 반시계 방향으로 회전하고, 연결봉 AB(${M.SC.l} m)가 O를 지나는 선을 따라 슬라이더 B를 구동합니다. θ = ${M.SC.deg}°에서 A는 크랭크에 수직으로 ${tex.inline(String.raw`\omega r = ${g(Math.hypot(...C.vA))}\text{ m/s}`)}로 움직이고, ${tex.inline(String.raw`\mathbf v_A = (${n(C.vA[0], 3)},\ ${n(C.vA[1], 3)})`)}이며, ${tex.inline(String.raw`\mathbf r_{B/A} = (${n(C.rBA[0], 4)},\ ${n(C.rBA[1], 4)})`)} m입니다. B는 <i>x</i> 방향으로만 움직입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mathbf j: \quad 0 &= ${n(C.vA[1], 3)} + ${n(C.rBA[0], 4)}\,\omega_{AB} \\ \mathbf i: \quad v_B &= ${n(C.vA[0], 3)} + ${n(-C.rBA[1], 4)}\,\omega_{AB} \end{aligned}`)}</div>
      <p>따라서 ${tex.inline(String.raw`\omega_{AB} = ${n(C.wAB, 2)}\text{ rad/s}`)} (시계 방향)이고 ${tex.inline(String.raw`v_B = ${n(C.vB, 2)}\text{ m/s}`)}입니다. 슬라이더는 O를 향해 ${g(-C.vB, 2)} m/s로 움직입니다. B의 가는 화살표는 두 성분을 더한 것입니다. 그래프는 한 바퀴 내내 v<sub>B</sub>를 보여 줍니다. 크랭크와 연결봉이 일직선이 되는 두 사점에서 0입니다.</p>
    `,
    cam: cam('crank', 19, { az: -2 }), lit: 'cRel', look: {}, scene: 'crank',
    fig: "두 부분이 B의 속도를 이룬다",
  },
  {
    kicker: '5.4', title: "순간 중심", sub: "지금 이 순간 물체가 회전하는 중심점",
    body: `
      <p class="lede">평면 운동을 하는(병진이 아닌) 물체에는 어느 순간 속도가 0인 점이 하나 있습니다. 물체 밖에 있을 수도 있으며, 이것이 <b>순간 중심</b>(속도 영 순간 중심) IC입니다. 그 순간에는 모든 점이 물체가 IC를 중심으로 회전하는 것처럼 움직입니다.</p>
      <div class="eq">${tex(String.raw`v = \omega\,r_{/IC}`)}</div>
      <p>방향은 IC에서 그 점으로 그은 선에 수직입니다. IC를 찾으려면 두 점의 속도에 수직인 선을 그리면 되고, 두 선이 IC에서 만납니다. 구르는 바퀴의 IC는 도입부에서 보았듯이 접촉점입니다.</p>
      <p>길이 ${M.LD.L} m의 사다리가 윗단 A는 벽에, 아랫단 B는 바닥에 닿은 채 미끄러지며, B는 ${M.LD.vB} m/s로 끌려 나갑니다. 사다리가 바닥과 ${M.LD.deg}°를 이루면 v<sub>B</sub>에 수직인 선은 B를 지나는 연직선이고 v<sub>A</sub>에 수직인 선은 A를 지나는 수평선이므로, IC는 B 위 ${n(M.LD.L * Math.sin(M.LD.deg * Math.PI / 180), 2)} m, A에서 바깥쪽으로 ${n(M.LD.L * Math.cos(M.LD.deg * Math.PI / 180), 2)} m에 있습니다.</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \omega = \frac{${M.LD.vB}}{${n(M.LD.L * Math.sin(M.LD.deg * Math.PI / 180), 2)}} = ${n(M.W_LD, 2)}\text{ rad/s} \\ v_A = ${n(M.W_LD, 2)}\,(${n(M.LD.L * Math.cos(M.LD.deg * Math.PI / 180), 3)}) = ${n(M.VA_LD, 2)}\text{ m/s} \end{gathered}`)}</div>
      <p>아래 방향입니다. 중점 G는 IC로부터 언제나 ${M.LD.L / 2} m입니다(모서리와 함께 만드는 직사각형의 대각선의 절반). 따라서 ${tex.inline(String.raw`v_G = ${n(M.W_LD, 2)}(${M.LD.L / 2}) = ${n(M.VG_LD, 2)}\text{ m/s}`)}이고, G는 모서리를 중심으로 한 원 위를 움직입니다. IC는 사다리가 미끄러지면서 함께 움직입니다. IC는 속도에 대한 중심일 뿐 가속도에 대한 중심은 아닙니다.</p>
    `,
    cam: cam('ladder', 17, { az: 2, el: 4 }), lit: 'lIC', look: {}, scene: 'ladder',
    fig: "움직이는 점을 중심으로 한 회전",
  },
  {
    kicker: '5.5', title: "상대가속도", sub: "A의 가속도로부터 구하는 B의 가속도",
    body: `
      <p class="lede">속도 규칙을 미분하면 가속도 규칙이 됩니다. A에서 보면 B는 A를 중심으로 한 원 위를 움직이므로, 상대가속도는 접선 성분과 법선 성분을 가집니다.</p>
      <div class="eq">${tex(String.raw`\mathbf a_B = \mathbf a_A + \boldsymbol\alpha\times\mathbf r_{B/A} - \omega^2\,\mathbf r_{B/A}`)}</div>
      <p>먼저 속도로부터 ω를 구하세요. ω는 제곱으로 들어갑니다. IC는 여기서 도움이 되지 않습니다. IC 자신의 가속도는 0이 아니기 때문입니다.</p>
      <p>같은 슬라이더-크랭크를 θ = ${M.SC.deg}°에서 봅니다. 크랭크가 일정하게 회전하므로 A의 가속도는 전부 O를 향하며 ${tex.inline(String.raw`\omega^2 r = ${g(Math.hypot(...C.aA))}\text{ m/s}^2`)}입니다. ${tex.inline(String.raw`\mathbf a_A = (${n(C.aA[0], 2)},\ ${n(C.aA[1], 2)})`)}. 5.3쪽의 ${tex.inline(String.raw`\omega_{AB}^2 = ${n(C.wAB ** 2, 3)}`)}를 쓰면 법선 성분은 ${tex.inline(String.raw`-\omega_{AB}^2\,\mathbf r_{B/A} = (${n(-(C.wAB ** 2) * C.rBA[0], 3)},\ ${n(-(C.wAB ** 2) * C.rBA[1], 3)})`)}입니다. B의 가속도는 <i>x</i> 방향뿐이므로</p>
      <div class="eq">${tex(String.raw`\begin{aligned} 0 &= ${n(C.aA[1], 2)} + ${n(C.rBA[0], 4)}\,\alpha_{AB} + ${n(-(C.wAB ** 2) * C.rBA[1], 3)} \\ a_B &= ${n(C.aA[0], 2)} + ${n(-C.rBA[1], 4)}\,\alpha_{AB} ${n(-(C.wAB ** 2) * C.rBA[0], 3)} \end{aligned}`)}</div>
      <p>따라서 ${tex.inline(String.raw`\alpha_{AB} = ${n(C.aAB, 2)}\text{ rad/s}^2`)} (반시계 방향)이고 ${tex.inline(String.raw`a_B = ${n(C.aB, 2)}\text{ m/s}^2`)}입니다. 그래프는 한 바퀴 동안의 a<sub>B</sub>를 보여 줍니다. 바깥쪽 사점에서 O를 향해 ${tex.inline(String.raw`r\omega^2(1 + r/l)`)} = ${g(-M.crank(0).aB, 2)} m/s²로 가장 크고, 안쪽 사점에서는 ${g(M.crank(Math.PI).aB, 2)} m/s²로 더 작습니다. 피스톤 엔진이 흔들리는 것은 바로 이 불균일 때문입니다.</p>
    `,
    cam: cam('crankacc', 19, { az: 2 }), lit: 'xRel', look: {}, scene: 'crankacc',
    fig: "세 부분이 B의 가속도를 이룬다",
  },
  {
    kicker: '5.6', title: "미끄러짐 없는 구름", sub: "중심과 회전이 서로 묶여 있다",
    body: `
      <p class="lede">미끄러짐 없이 구르는 바퀴는 원주만큼 나아갈 때마다 한 바퀴 돌므로 중심과 회전이 서로 묶여 있습니다.</p>
      <div class="eq">${tex(String.raw`v_G = \omega r, \qquad a_G = \alpha r`)}</div>
      <p>접촉점의 속도는 0이지만 가속도는 0이 아닙니다. G에서 바로 아래 거리 <i>r</i>에 있는 접촉점 C까지 상대가속도 규칙을 적용하면, α 성분은 뒤쪽으로 ${tex.inline(String.raw`\alpha r`)}이며 ${tex.inline(String.raw`a_G`)}를 정확히 상쇄하고 남는 것은</p>
      <div class="eq">${tex(String.raw`a_C = \omega^2 r \quad\text{straight up}`)}</div>
      <p>반지름 ${M.RL.r} m의 원판이 ${M.RL.v} m/s로 구르며 ${M.RL.a} m/s²로 빨라지고 있으므로 ω = ${M.W_RL} rad/s, α = ${M.AL_RL} rad/s²입니다. 접촉점은 ${tex.inline(String.raw`${M.W_RL}^2(${M.RL.r}) = ${g(M.A_CONTACT[1])}\text{ m/s}^2`)}로 위쪽으로 가속합니다. 다음 점이 내려오는 동안 이 점은 지면에서 들어올려지고 있는 것입니다. 꼭대기 점은 앞쪽으로 ${tex.inline(String.raw`a_G + \alpha r = ${g(M.A_TOP[0])}`)} m/s², 아래로 ${g(-M.A_TOP[1])} m/s²이며 합쳐서 ${g(Math.hypot(...M.A_TOP), 2)} m/s²입니다. 그림이 빨라지는 동안 ω² 성분은 속력의 제곱에 따라 커지지만 a<sub>G</sub>는 그대로입니다.</p>
    `,
    cam: cam('roll', 20, { az: -2, el: 4 }), lit: 'rContact', look: {}, scene: 'roll',
    fig: "정지해 있지만 가속한다",
  },
];

const P = (scene, s) => M.phase(scene, s);
const deg = r => ((r * 180 / Math.PI) % 360 + 360) % 360;
const ck = (k, s) => M.crank(M.scTh(P(k, s)));
const lad = s => { const u = P('ladder', s), th = M.ldTh(u), vb = M.ldVB(u); return { th, vb, w: vb / (M.LD.L * Math.sin(th)) }; };

export const PLATES = {
  wWheel: { text: `반지름 ${M.WH.r} m의 바퀴가 미끄러짐 없이 ${M.WH.v} m/s로 구른다.`, facts: () => [['ω', `${M.W_WH} rad/s`]] },
  wVel: { text: "연직선 위의 점들과 차축과 같은 높이의 점들의 속도. 각각 ω 곱하기 지면 접촉점으로부터의 거리이며, 그 선에 수직이다.", facts: () => [['top', `${g(M.V_TOP)} m/s`], ['center', `${M.WH.v} m/s`], ["차축과 같은 높이", `${g(M.V_SIDE, 2)} m/s`]] },
  wIC: { text: "접촉점: 이 순간에는 정지해 있다. 화살표 끝을 지나는 점선이 이 점에서 만난다.", facts: () => [['v', '0']] },
  wCyc: { text: "테두리의 한 점. 경로는 사이클로이드이며, 땅에 닿을 때마다 뾰족한 점이 생긴다.", facts: s => [['rolled', `${g(M.whX(P('open', s)), 2)} m`]] },
  fWheel: { text: `고정 차축에 달린 반지름 ${M.FW.r} m의 플라이휠.`, facts: s => { const f = M.fw(M.fwT(P('spin', s))); return [['ω', `${g(f.w, 2)} rad/s`], ['α', `${g(f.al)} rad/s²`], ['θ', `${g(f.th, 2)} rad`]]; } },
  fPoint: { text: "테두리의 한 점. 속도는 ωr이며 테두리 방향이다.", facts: s => [['v', `${g(M.fw(M.fwT(P('spin', s))).w * M.FW.r, 2)} m/s`]] },
  fAcc: { text: "테두리 점의 가속도: 테두리 방향으로 αr, 차축 방향으로 ω²r.", facts: s => { const f = M.fw(M.fwT(P('spin', s))); return [['aₜ', `${g(f.al * M.FW.r, 2)} m/s²`], ['aₙ', `${g(f.w * f.w * M.FW.r, 2)} m/s²`]]; } },
  fGraph: { text: "ω 대 t: 3 rad/s²로 증가, 일정, 그다음 3 rad/s²로 감소. 색칠한 넓이는 회전한 각도이다.", facts: () => [["전 구간", `${g(6 * Math.PI, 2)} rad (3회전)`]] },
  gA: { text: `기어 A, 반지름 ${M.GR.rA} m, 이 8개.`, facts: () => [['ω', `${M.GR.wA} rad/s`]] },
  gB: { text: `기어 B, 반지름 ${M.GR.rB} m, 이 20개.`, facts: () => [['ω', `${g(M.W_B)} rad/s, 반대 방향`]] },
  gV: { text: "이가 맞물리는 곳에서는 두 테두리가 함께 움직인다.", facts: () => [['v', `${g(M.V_PITCH)} m/s`]] },
  cCrank: { text: `O를 중심으로 일정하게 ${M.SC.w} rad/s로 회전하는 ${M.SC.r} m의 크랭크.`, facts: s => [['θ', `${g(deg(M.scTh(P('crank', s))), 0)}°`]] },
  cMain: { text: "A의 속도는 크랭크에 수직이고, B의 속도는 안내면을 따른다.", facts: s => { const c = ck('crank', s); return [['v_A', `${g(Math.hypot(...c.vA), 2)} m/s`], ['v_B', `${g(c.vB, 2)} m/s`]]; } },
  cRel: { text: "B에서: v_A의 복사본, 그 끝에서 ω_AB × r_B/A. 둘을 더하면 v_B.", facts: s => { const c = ck('crank', s); return [['ω_AB', `${g(c.wAB, 2)} rad/s`]]; } },
  cGraph: { text: "모든 크랭크 각도에 대한 슬라이더의 속도. 두 사점에서 0이다.", facts: () => [["60°일 때", `${g(C.vB, 2)} m/s`]] },
  lLadder: { text: `${M.LD.L} m의 사다리. 아랫단이 ${M.LD.vB} m/s로 끌려 나갔다가 다시 밀려 들어간다.`, facts: s => [['angle', `${g(lad(s).th * 180 / Math.PI, 1)}°`]] },
  lIC: { text: "순간 중심: A와 B의 속도에 수직인 선들이 만나는 곳. 사다리가 미끄러지면 함께 움직인다.", facts: s => [['ω', `${g(lad(s).w, 2)} rad/s`]] },
  lVel: { text: "양 끝의 속도. 각각 ω 곱하기 IC로부터의 거리이다.", facts: s => { const { th, vb, w } = lad(s); return [['v_B', `${g(vb, 2)} m/s`], ['v_A', `${g(Math.abs(w) * M.LD.L * Math.cos(th), 2)} m/s`]]; } },
  lG: { text: "사다리의 중점: 모서리로부터 항상 L/2이므로 원 위를 움직인다.", facts: s => [['v_G', `${g(Math.abs(lad(s).w) * M.LD.L / 2, 2)} m/s`]] },
  xCrank: { text: "5.3쪽의 슬라이더-크랭크.", facts: s => [['θ', `${g(deg(M.scTh(P('crankacc', s))), 0)}°`]] },
  xMain: { text: "A의 가속도(O를 향함)와 B의 가속도(안내면 방향).", facts: s => { const c = ck('crankacc', s); return [['a_A', `${g(Math.hypot(...c.aA), 1)} m/s²`], ['a_B', `${g(c.aB, 2)} m/s²`]]; } },
  xRel: { text: "B에서: a_A의 복사본, 그다음 α_AB × r_B/A, 그다음 −ω_AB² r_B/A. 셋을 더하면 a_B.", facts: s => { const c = ck('crankacc', s); return [['α_AB', `${g(c.aAB, 2)} rad/s²`], ['ω_AB²', `${g(c.wAB ** 2, 2)} rad²/s²`]]; } },
  xGraph: { text: "모든 크랭크 각도에 대한 슬라이더의 가속도.", facts: () => [["60°일 때", `${g(C.aB, 2)} m/s²`], ["0°일 때", `${g(M.crank(0).aB, 2)} m/s²`]] },
  rDisk: { text: `반지름 ${M.RL.r} m의 원판이 구르며 ${M.RL.a} m/s²로 빨라진다.`, facts: s => [['v_G', `${g(M.rlV(M.rlT(P('roll', s))), 2)} m/s`], ['α', `${M.AL_RL} rad/s²`]] },
  rAG: { text: "중심의 가속도(바닥 방향)와 속도.", facts: () => [['a_G', `${M.RL.a} m/s²`]] },
  rContact: { text: "접촉점: 그 순간 정지해 있지만 ω²r로 연직 위로 가속한다.", facts: s => { const v = M.rlV(M.rlT(P('roll', s))); return [['a', `${g(v * v / M.RL.r, 2)} m/s²`]]; } },
  rRim: { text: "꼭대기 점과 중심과 같은 높이의 두 점. 각각 a_G + α × r − ω² r.", facts: s => { const v = M.rlV(M.rlT(P('roll', s))); return [['top', `${g(Math.hypot(...M.rollA(Math.PI / 2, v)), 2)} m/s²`]]; } },
};
export const PRACTICE = {};   // the paid questions are in problems/rigidkinematics.mjs
