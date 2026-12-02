// Chapter 3, page by page: the forces still water puts on walls, gates and floating things, and water that moves
// as a solid. Text on the left page; on the right, the camera, the one lit thing and the readout. Numbers from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 5 });
const kN = (F, n = 1) => `${f(F / 1000, n)} kN`;
const ph = (k, s) => M.phase(k, s);
const Q = M.GATE, R = M.ARC.R;

export const PAGES = [
  {
    kicker: "3장", title: "면에 작용하는 힘과 부력", sub: "압력을 모두 더하기",
    body: `
      <p class="lede">2장에서는 정지한 물속 모든 점의 압력을 구했습니다. 댐, 수문, 선체를 설계하는 엔지니어에게는 전체가 필요합니다. 하나의 힘으로, 크기가 얼마이고 어디에 작용하는지 알아야 합니다.</p>
      <p>폭 ${M.WALL.b} m 수직 벽이 깊이 ${M.WALL.H} m의 물을 막고 있을 때, 압력은 수면의 0에서 바닥의 γ<i>H</i> = ${f(M.GAMMA * M.WALL.H / 1000, 1)} kPa까지 커집니다. 화살표로 그리면 삼각형이 되며, 이것이 <b>압력 프리즘</b>입니다. 이 프리즘의 부피가 힘이고, 힘은 그 도심을 지나 작용합니다.</p>
      <div class="eq">${tex(String.raw`F_R = \tfrac12(\gamma H)(H)(b) = ${f(M.wallF() / 1000, 1)}\ \text{kN}`)}</div>
      <p>삼각형의 도심은 넓은 쪽에서 3분의 1 높이에 있으므로 <i>F<sub>R</sub></i>은 바닥 위 ${f(M.WALL.H / 3, 0)} m, 수면 아래 ${f(M.wallYR(M.WALL.H), 0)} m에 작용합니다. 힘은 깊이의 <i>제곱</i>에 비례해 커집니다. 물이 두 배로 깊어지면 힘은 네 배가 되며, 댐이 바닥에서 가장 두꺼운 까닭입니다.</p>
      <p>대기압은 벽의 양쪽을 모두 밀어 상쇄되므로 계산에서 뺍니다. 이 장의 모든 압력은 게이지압입니다.</p>`,
    cam: cam('prism', 3.4, { dy: 1.4, dx: -0.6, az: -28, el: 12 }), lit: 'prismP', look: {}, scene: 'prism',
    fig: "벽과 압력 프리즘",
  },
  {
    kicker: '3.1', title: "평면에 작용하는 힘", sub: "F = γ h_c A",
    body: `
      <p class="lede">어떤 각도의 평평한 면이든, 그 면 위에서 <i>p dA</i> = γ<i>h dA</i>를 모두 더합니다. <i>h dA</i>의 적분은 면적에 도심의 깊이를 곱한 값이므로 결과는 간단합니다.</p>
      <div class="eq">${tex(String.raw`F_R = \gamma\,h_c\,A`)}</div>
      <p>크기는 모양이나 기울기와 관계없이 도심에서의 압력에 면적을 곱한 값입니다. 방향은 면에 수직입니다.</p>
      <p>수문은 ${Q.L} m × ${Q.b} m이고 ${Q.theta}°로 기운 벽에 있으며, 윗변은 경사면을 따라 ${Q.y1} m 내려간 곳에 있습니다. 도심은 경사면을 따라 ${f(M.gateYc(), 2)} m 내려간 곳이므로</p>
      <div class="eq">${tex(String.raw`h_c = ${f(M.gateYc(), 2)}\sin ${Q.theta}^\circ = ${f(M.gateHc(), 3)}\ \text{m}, \qquad F_R = ${big(M.GAMMA)}(${f(M.gateHc(), 3)})(${f(M.gateA(), 1)}) = ${f(M.gateF() / 1000, 1)}\ \text{kN}`)}</div>
      <p>수위가 오르내리면 <i>h<sub>c</sub></i>도 1대 1로 따라 변하고, 힘도 그렇게 변합니다.</p>`,
    cam: cam('plane', 3.2, { dy: 1.7, dx: -1.2, az: -26, el: 12 }), lit: 'gate', look: {}, scene: 'plane',
    fig: "기울어진 수문",
  },
  {
    kicker: '3.2', title: "압력 중심", sub: "힘이 작용하는 곳",
    body: `
      <p class="lede">힘은 도심에 작용하지 않습니다. 압력은 깊이에 따라 커지므로 면의 아랫부분이 더 세게 밀리고, 합력은 더 아래인 <b>압력 중심</b>에 작용합니다. 자유 표면선에 대한 모멘트를 맞추면</p>
      <div class="eq">${tex(String.raw`y_R = y_c + \frac{I_{xc}}{y_c A}`)}</div>
      <p>여기서 <i>y</i>는 자유 표면에서 면을 따라 잰 거리이고, <i>I<sub>xc</sub></i>는 도심을 지나는 수평축에 대한 면적의 2차 모멘트입니다(직사각형은 <i>bh</i>³/12).</p>
      ${rows(["수문의 윗변", 'y_c', 'y_R', "y_R − y_c"], [0, 0.5, 1.5, 3].map(d => [`아래로 ${f(d, 1)} m`, `${f(M.copYc(d), 2)} m`, `${f(M.copYR(d), 3)} m`, `${f((M.copYR(d) - M.copYc(d)) * 100, 1)} cm`]))}
      <p>수면에 닿아 있는 ${M.COP.h} m 수문의 압력 중심은 위에서 3분의 2 지점에 있습니다. 수문을 더 내리면 면에 걸리는 압력이 더 균일해져 둘 사이의 간격이 1/<i>y<sub>c</sub></i>로 줄어듭니다. 3.1의 기울어진 수문에서는 <i>y<sub>R</sub></i> = 경사면을 따라 ${f(M.gateYR(), 3)} m이며, 도심보다 ${f((M.gateYR() - M.gateYc()) * 100, 1)} cm 아래입니다.</p>`,
    cam: cam('cop', 3.4, { dy: 2.4, dx: -0.4, az: -22, el: 6 }), lit: 'gate2', look: {}, scene: 'cop',
    fig: "더 깊이 내려가는 수문",
  },
  {
    kicker: '3.3', title: "곡면", sub: "힘을 두 성분으로 나누기",
    body: `
      <p class="lede">곡면에서는 압력 화살표가 사방을 향하므로 성분으로 나누어 더합니다. 면에 닿은 물의 자유 물체도를 그려 힘의 평형을 세웁니다.</p>
      <ul>
        <li><b>수평 성분</b> <i>F<sub>H</sub></i>는 면을 수직으로 투영한 면에 작용하는 힘과 같습니다. ${R} m × ${M.ARC.b} m의 평평한 직사각형이므로 ${kN(M.arcFH(), 2)}입니다.</li>
        <li><b>수직 성분</b> <i>F<sub>V</sub></i>는 면 위쪽에서 자유 표면까지 있는 물의 무게와 같습니다. 사분원 모양의 물이므로 γ(π<i>R</i>²/4)<i>b</i> = ${kN(M.arcFV(), 2)}입니다.</li>
      </ul>
      <div class="eq">${tex(String.raw`F_R = \sqrt{F_H^2 + F_V^2} = ${f(M.arcF() / 1000, 1)}\ \text{kN}, \qquad \tan\theta = \frac{F_V}{F_H} \Rightarrow \theta = ${f(M.arcAngle() * 180 / Math.PI, 1)}^\circ`)}</div>
      <p>원형 수문에는 합력이 작용하는 위치를 쉽게 찾는 방법이 있습니다. 모든 압력 화살표가 반지름을 따라 향하므로 합력은 원의 중심을 지납니다. 여수로의 곡면(테인터) 수문이 중심의 핀을 축으로 도는 것도 이 때문입니다. 물이 미는 힘이 그 축에 대해 모멘트를 만들지 않습니다.</p>`,
    cam: cam('curved', 3.6, { dy: 1.4, dx: -0.4, az: -18, el: 8 }), lit: 'comps', look: {}, scene: 'curved',
    fig: "사분원 수문",
  },
  {
    kicker: '3.4', title: "부력", sub: "아르키메데스 원리",
    body: `
      <p class="lede">물에 잠긴 물체의 모든 표면은 압력을 받고, 바닥이 윗면보다 깊으므로 전체 힘은 위쪽입니다. 그 크기는 물체가 밀어낸 유체의 무게와 정확히 같습니다.</p>
      <div class="eq">${tex(String.raw`F_B = \gamma V_\text{displaced}`)}</div>
      <p>이 힘은 밀어낸 부피의 도심인 <b>부력 중심</b>을 지나 작용합니다. (물체를 물로 바꿔 놓았다고 생각해 보세요. 그 물은 제자리에 떠 있을 테니, 주변 압력은 정확히 그 무게를 떠받쳐야 합니다.)</p>
      <p>콘크리트 공은 지름이 ${f(M.BALL.r * 200, 0)} cm이고 부피는 ${f(M.ballV(), 4)} m³, 무게는 ${f(M.ballW(), 0)} N입니다. 완전히 잠기면 ${f(M.ballV() * M.RHO_W, 1)} kg의 물을 밀어내므로 <i>F<sub>B</sub></i> = ${f(M.buoyF(2 * M.BALL.r), 0)} N이고, 케이블이 지탱하는 힘은 공 무게의 ${f(M.tension(2 * M.BALL.r) / M.ballW() * 100, 0)}%인 ${f(M.tension(2 * M.BALL.r), 0)} N뿐입니다.</p>
      <p>일부만 잠기면 밀어낸 부피는 구면 캡이며, 깊이 <i>s</i>에 대해 π<i>s</i>²(3<i>r</i> − <i>s</i>)/3입니다. 부력은 처음에는 천천히, 다음에는 빠르게, 그다음에는 다시 천천히 커집니다. 완전히 잠기면 더는 커지지 않습니다. 깊이는 상관없습니다.</p>`,
    cam: cam('buoy', 2.6, { dy: 1.0, el: 8 }), lit: 'sphere', look: {}, scene: 'buoy',
    fig: "물속으로 내려가는 공",
  },
  {
    kicker: '3.5', title: "안정성", sub: "어떤 물체는 바로 선 채 뜨는 까닭",
    body: `
      <p class="lede">떠 있는 물체는 무게 중심 G를 지나는 무게와, 부력 중심 B를 지나는 부력이 크기가 같고 하나의 연직선 위에 있을 때 평형을 이룹니다. 그 평형이 <i>안정</i>한지는 물체가 기울 때 무슨 일이 일어나는지에 달려 있습니다.</p>
      <p>상자를 기울이면 밀어낸 물의 모양이 바뀝니다. 낮은 쪽은 더 많이, 높은 쪽은 더 적게 밀어내므로 B는 낮은 쪽으로 움직입니다. 이제 부력의 작용선은 중심선과 <b>경심</b> M에서 만납니다. M이 G보다 위에 있으면 무게와 부력이 우력을 이루어 상자를 다시 바로 세웁니다.</p>
      <div class="eq">${tex(String.raw`\overline{GM} = \overline{KB} + \frac{I}{V} - \overline{KG}`)}</div>
      <p>여기서 <i>I</i>는 횡요축에 대한 수선면의 2차 모멘트이고 <i>V</i>는 밀어낸 부피입니다. 폭 ${M.BARGE.B} m인 이 상자가 ${f(M.draft(), 1)} m 깊이로 떠 있으면 <i>BM</i> = <i>B</i>²/(12<i>d</i>) = ${f(M.BM(), 3)} m, <i>KB</i> = ${f(M.KB(), 2)} m, <i>KG</i> = ${f(M.KG(), 2)} m이므로 <i>GM</i> = ${f(M.GM(), 3)} m로 안정합니다.</p>
      <p>수선면이 넓으면 <i>I</i>가 커집니다. 뗏목이 잘 기울지 않고 통나무가 쉽게 구르는 이유입니다.</p>`,
    cam: cam('stability', 2.6, { dy: 1.3, el: 4, az: -6 }), lit: 'barge', look: {}, scene: 'stability',
    fig: "떠서 흔들리는 상자",
  },
  {
    kicker: '3.6', title: "강체 운동: 가속", sub: "기울어진 자유 표면",
    body: `
      <p class="lede">유체 정역학은 전단 없이 움직이는 유체도 다룹니다. 모든 입자가 같은 가속도를 가져, 마치 굳은 고체처럼 움직이는 경우입니다. 이때는 유체 요소에 대한 뉴턴의 제2법칙이 정수압 평형을 대신합니다.</p>
      <div class="eq">${tex(String.raw`\frac{\partial p}{\partial x} = -\rho a_x, \qquad \frac{\partial p}{\partial z} = -\rho(g + a_z)`)}</div>
      <p>자유 표면을 포함한 등압선은 유효 중력 <b>g</b> − <b>a</b>에 수직이 되도록 기웁니다.</p>
      <div class="eq">${tex(String.raw`\tan\theta = \frac{a_x}{g + a_z}`)}</div>
      <p><i>a<sub>x</sub></i> = ${M.CART.a} m/s²이면 수면은 ${f(M.surfDeg(M.CART.a), 1)}° 기울고, ${M.CART.w} m 길이의 탱크에서 물은 뒷벽을 따라 ${f(M.rearRise(M.CART.a) * 100, 1)} cm 올라갑니다. 유조차가 물을 쏟지 않고 제동하려면 이만큼의 여유 높이가 필요합니다.</p>`,
    cam: cam('accel', 2.4, { dy: 0.8, el: 8 }), lit: 'cart', look: {}, scene: 'accel',
    fig: "가속하는 수레 위의 탱크",
  },
  {
    kicker: '3.7', title: "강체 운동: 회전", sub: "포물면 모양의 자유 표면",
    body: `
      <p class="lede">물이 든 통을 일정하게 돌리면, 벽이 물 전체를 끌어 같은 속도가 된 뒤에는 물이 고체처럼 돕니다. 모든 입자는 원을 그리며 <i>rω</i>²의 가속도로 축을 향합니다. 이를 공급하려면 압력이 바깥으로 갈수록 커져야 하고, ∂<i>p</i>/∂<i>r</i> = ρ<i>rω</i>²이며, 자유 표면은 포물면이 됩니다.</p>
      <div class="eq">${tex(String.raw`z = z_0 + \frac{\omega^2 r^2}{2g}`)}</div>
      <p>반지름 ${f(M.SPIN.R * 100, 0)} cm인 통을 ${M.SPIN.w} rad/s(${f(M.rpm(M.SPIN.w), 0)} rpm)로 돌리면 벽의 물이 중심의 물보다 ${f(M.paraRise(M.SPIN.w) * 100, 1)} cm 높이 섭니다. 포물면은 둘러싼 원기둥 부피의 정확히 절반을 담으므로 중심은 그 절반인 ${f(M.paraRise(M.SPIN.w) * 50, 1)} cm 내려가고, 벽은 나머지 절반만큼 올라갑니다.</p>
      <p>녹은 유리나 수은이 든 통을 돌리면 표면은 완벽한 포물면 거울이 됩니다. 액체 거울 망원경은 이렇게 만듭니다.</p>`,
    cam: cam('spin', 2.0, { dy: 0.55, el: 22 }), lit: 'spin', look: {}, scene: 'spin',
    fig: "회전하는 물통",
  },
];

export const PLATES = {
  wall: { text: "벽이 압력 프리즘 전체를 받는다. 바닥의 굽힘 모멘트는 F_R에 H/3을 곱한 값이며, 깊이의 세제곱에 비례해 커진다.", facts: s => { const h = M.wallLevel(ph('prism', s)); return [['depth', `${f(h, 2)} m`], ["F_R = γh²b/2", kN(M.wallF(h))], ["바닥에서의 모멘트", `${f(M.wallF(h) * h / 3 / 1000, 1)} kN·m`]]; } },
  prismP: { text: "압력 프리즘: 각 깊이의 γh를 화살표로 그렸다. 부피가 힘이고, 3분의 1 높이에 있는 도심이 힘이 작용하는 곳이다.", facts: s => { const h = M.wallLevel(ph('prism', s)); return [["바닥 압력 γh", `${f(M.GAMMA * h / 1000, 1)} kPa`], ['F_R', kN(M.wallF(h))], ["작용 깊이", `${f(M.wallYR(h), 2)} m`]]; } },
  gate: { text: "수문: 압력은 어디서나 면에 수직이며 경사면을 따라 내려갈수록 커진다. 합은 도심의 압력에 면적을 곱한 값이다.", facts: s => { const q = M.gateAt(ph('plane', s)); return [['h_c', `${f(M.gateHc(q), 3)} m`], ['A', `${f(M.gateA(q), 2)} m²`], ['F_R', kN(M.gateF(q), 2)], ['y_R', `경사면 아래로 ${f(M.gateYR(q), 3)} m`]]; } },
  gate2: { text: "도심(검정)과 압력 중심(빨강). 둘 사이의 간격은 I/(y_c A)이며 수문이 깊어질수록 줄어든다.", facts: s => { const d = M.copTop(ph('cop', s)); return [["윗변의 깊이", `${f(d, 2)} m`], ['F_R', kN(M.copF(d), 2)], ['y_c', `${f(M.copYc(d), 3)} m`], ['y_R', `${f(M.copYR(d), 3)} m`]]; } },
  arc: { text: "수문에 작용하는 압력, 모든 화살표가 반지름을 따른다. 이들은 원의 중심을 지나는 하나의 힘으로 합쳐진다.", facts: () => [['radius', `${R} m`], ['width', `${M.ARC.b} m`], ["바닥의 압력", `${f(M.GAMMA * R / 1000, 1)} kPa`]] },
  comps: { text: "F_H는 수직 투영면에 작용하는 힘이고, F_V는 수문 위 사분원 모양의 물의 무게이다. 둘의 합력은 중심을 지난다.", facts: () => [["F_H = γ(R/2)(Rb)", kN(M.arcFH(), 2)], ["F_V = γ(πR²/4)b", kN(M.arcFV(), 2)], ['F_R', kN(M.arcF(), 2)], ["수평 아래로의 각도", `${f(M.arcAngle() * 180 / Math.PI, 1)}°`]] },
  sphere: { text: "공에 작용하는 힘: 무게는 아래로, 장력과 부력은 위로. 모든 깊이에서 평형을 이루므로 케이블의 장력은 무게에서 부력을 뺀 값이다.", facts: s => { const sk = M.sunk(ph('buoy', s)); return [['sunk', `${f(M.BALL.r * 200, 0)} 중 ${f(Math.min(Math.max(sk, 0), 2 * M.BALL.r) * 100, 1)} cm`], ["밀어낸 부피 V", `${f(M.capV(sk) * 1000, 1)} L`], ['F_B', `${f(M.buoyF(sk), 0)} N`], ["T = W − F_B", `${f(M.tension(sk), 0)} N`]]; } },
  barge: { text: "G는 상자 안에서 제자리에 있고, 기울면 B가 낮은 쪽으로 움직인다. 부력의 작용선은 G보다 위인 M에서 중심선과 만나므로 우력이 상자를 바로 세운다.", facts: s => { const t = M.rollDeg(ph('stability', s)) * Math.PI / 180; return [['heel', `${f(t * 180 / Math.PI, 1)}°`], ['GM', `${f(M.GM(), 3)} m`], ["옆으로 이동한 B", `${f(M.bShift(t).y * 100, 1)} cm`], ["복원 팔 GZ", `${f(M.rightingArm(Math.abs(t)) * 100, 1)} cm`]]; } },
  cart: { text: "자유 표면은 g − a에 수직이다. 이것은 가속하는 탱크 속의 물이 느끼는 중력이다.", facts: s => { const a = M.accelAt(ph('accel', s)); return [['a_x', `${f(a, 2)} m/s²`], ["tan θ = a/g", f(M.slope(a), 3)], ['θ', `${f(M.surfDeg(a), 1)}°`], ["뒤쪽 상승 높이", `${f(M.rearRise(a) * 100, 1)} cm`]]; } },
  spin: { text: "각 입자는 원 위를 움직이고, 바깥으로 커지는 압력이 구심 가속도를 공급하며, 자유 표면은 압력을 따른다.", facts: s => { const w = M.omegaAt(ph('spin', s)); return [['ω', `${f(w, 2)} rad/s`], ["중심 위로 솟은 벽", `${f(M.paraRise(w) * 100, 1)} cm`], ["중심의 깊이", `${f(M.surfaceAt(0, w) * 100, 1)} cm`], ["벽의 깊이", `${f(M.surfaceAt(M.SPIN.R, w) * 100, 1)} cm`]]; } },
};
