// Chapter 4 of Statics, page by page: equilibrium of a rigid body (conditions, supports and their reactions, free-body
// diagrams and the three equations in 2D, two- and three-force members, equilibrium in 3D, and constraints and
// statical determinacy). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const SB = M.SB, BR = M.BR, PT = M.PLT;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 8, dist: o.dist ?? 15 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "4장", title: "강체의 평형", sub: "힘과 모멘트가 모두 균형을 이룬다",
    body: `
      <p class="lede">질점은 힘만 균형을 이루면 된다. 실제 물체는 돌 수도 있으므로 조건이 하나 더 필요하다. 모멘트도 균형을 이루어야 한다.</p>
      <div class="eq">${tex(String.raw`\Sigma \mathbf F = \mathbf 0, \qquad \Sigma \mathbf M_O = \mathbf 0`)}</div>
      <p>평면에서는 식이 셋이다. Σ<i>F</i><sub>x</sub> = 0, Σ<i>F</i><sub>y</sub> = 0, 그리고 원하는 아무 점 O에 대한 Σ<i>M</i><sub>O</sub> = 0이다.</p>
      <p>${M.BM.P} kN 하중이 A에 핀, B에 롤러가 있는 ${M.BM.L} m 보 위에 놓여 있다. A에 대해 모멘트를 잡으면 A의 미지수가 사라진다.</p>
      <div class="eq">${tex(String.raw`\Sigma M_A = 0:\ \ 6B_y - 12a = 0 \ \Rightarrow\ B_y = 2a`)}</div>
      <p>하중이 A에서 ${M.A_TEXT} m이면 <i>B</i><sub>y</sub> = ${f(M.R_TEXT.By, 0)} kN이고, Σ<i>F</i><sub>y</sub> = 0에서 <i>A</i><sub>y</sub> = ${f(M.R_TEXT.Ay, 0)} kN이 남는다. 그림처럼 하중을 굴려 보면 하중에 가까운 지지점이 늘 더 많이 받는다.</p>`,
    cam: cam('beam', 1.0, { dist: 19 }), lit: 'beam', scene: 'beam', look: {},
    fig: "보 위를 굴러가는 하중",
  },
  {
    kicker: '4.1', title: "지지점과 반력", sub: "지지점은 운동을 막는 방향으로 되민다",
    body: `
      <p class="lede">지지점은 물체가 움직이지 못하게 막는 방향마다 힘을 가하고, 회전을 막는다면 모멘트도 가한다. 이것이 <b>반력</b>이며, 자유물체도의 미지수이다.</p>
      ${tbl(['support', 'unknowns', "지지점이 가할 수 있는 것"], M.SUPPORTS.map(s => [s.name, s.n, s.what]))}
      <p><b>롤러</b>는 면 쪽으로 들어가는 운동만 막으므로 면에 수직인 힘 하나를 준다. <b>핀</b>은 모든 방향의 미끄러짐을 막지만 부재가 회전하게 두므로 힘 성분 둘을 준다. <b>고정 지지</b>는 회전도 막으므로 모멘트가 더해진다. <b>케이블</b>이나 양 끝이 핀인 링크는 자기 직선을 따라 당긴다.</p>
      <p>미지수를 어느 방향으로 그리든 상관없다. 답이 음수이면 반대 방향으로 작용한다는 뜻일 뿐이다. 중요한 것은 지지점이 줄 수 있는 반력을 빠짐없이 그리고, 줄 수 없는 반력은 그리지 않는 것이다.</p>`,
    cam: cam('supports', 1.3, { dx: -0.8, dist: 24 }), lit: 'supports', scene: 'supports', look: {},
    fig: "네 가지 지지와 그 반력",
  },
  {
    kicker: '4.2', title: "2차원에서 풀기", sub: "자유물체도, 그다음 식 셋",
    body: `
      <p class="lede">순서는 이렇다. 물체를 떼어 내고, 모든 지지를 그 반력으로 바꾸고, 모든 하중을 분해한 뒤 식 셋을 쓴다. 이때 가능한 한 많은 미지수가 사라지도록 모멘트 점을 고른다.</p>
      <p>이 보는 ${SB.xP} m 지점에 3-4-5 경사의 ${SB.P} kN 하중(<i>F</i><sub>x</sub> = ${f(SB.Px, 0)} kN, <i>F</i><sub>y</sub> = ${f(SB.Py, 0)} kN)을 받고, 마지막 3 m 구간에 ${SB.w} kN/m의 하중을 받는다. 후자는 ${SB.xW} m 지점에 작용하는 ${f(SB.W, 0)} kN과 같다(3.6).</p>
      <div class="eq">${tex(String.raw`\Sigma M_A = 0:\ \ 6B_y - 12(2) - 12(4.5) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ A_y + B_y - 12 - 12 = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ \ A_x - 9 = 0`)}</div>
      ${tbl(['reaction', 'value'], [["<i>B</i><sub>y</sub>", `위로 ${f(SB.By, 0)} kN`], ["<i>A</i><sub>y</sub>", `위로 ${f(SB.Ay, 0)} kN`], ["<i>A</i><sub>x</sub>", `오른쪽으로 ${f(SB.Ax, 0)} kN`]])}
      <p>네 번째 식, 곧 B에 대한 모멘트로 검산하자. −11(6) + 12(4) + 12(1.5) = −66 + 48 + 18 = 0. 균형이 맞는다.</p>`,
    cam: cam('solve', 1.3, { dist: 19 }), lit: 'solve', scene: 'solve', look: {},
    fig: "떼어 낸 보와 그 반력",
  },
  {
    kicker: '4.3', title: "2력 부재", sub: "크기가 같고 방향이 반대이며 부재를 따른다",
    body: `
      <p class="lede">두 점에서만 하중을 받고 그 사이에는 하중이 없는 부재가 <b>2력 부재</b>이다. 이것이 평형을 이루려면 두 힘이 크기가 같고 방향이 반대이며 두 점을 지나는 직선을 따라야 한다.</p>
      <p>그래서 방향은 계산하지 않고도 알 수 있고, 미지수는 크기 하나만 남는다. 버팀대, 링크, 트러스 막대는 2력 부재이다.</p>
      <p>버팀대 CD가 길이 ${BR.L} m인 브래킷 보를 받치며, 보는 끝에서 ${BR.P} kN을 받는다. 버팀대는 45°로 놓여 있으므로 D에서 그 직선을 따라 보를 민다. 보의 핀 A에 대해 모멘트를 잡으면 다음과 같다.</p>
      <div class="eq">${tex(String.raw`\Sigma M_A = 0:\ \ F_{CD}\sin 45^\circ(2) - 6(3) = 0`)}</div>
      <p>따라서 <i>F</i><sub>CD</sub> = ${f(BR.F, 2)} kN이고 압축이다. 버팀대가 하중보다 벽에 더 가깝게 붙어 있으므로 하중의 두 배가 넘는 힘을 받는다.</p>`,
    cam: cam('twoforce', 1.6, { dx: -0.3, dist: 16 }), lit: 'twoforce', scene: 'twoforce', look: {},
    fig: "2력 버팀대로 받친 브래킷",
  },
  {
    kicker: '4.4', title: "3력 부재", sub: "세 힘이 한 점에서 만난다",
    body: `
      <p class="lede">물체가 정확히 세 힘을 받고 평형을 이루면 세 힘의 작용선은 모두 한 점을 지나야 한다(또는 모두 평행해야 한다). 그렇지 않으면 세 번째 힘이 나머지 두 힘의 교점에 대해 모멘트를 가지게 된다.</p>
      <p>브래킷 보 AB는 3력 부재이다. ${BR.P} kN 하중, D의 버팀대 힘, A의 핀 힘이 작용한다. 하중의 작용선(<i>x</i> = 3 m)과 버팀대의 작용선(<i>y</i> = <i>x</i> − 2)은 K (${BR.K.map(v => f(v, 0)).join(', ')}) m에서 만난다. 따라서 A의 핀 힘은 AK를 따라, 3에 대해 1의 기울기로 향해야 한다.</p>
      <p>식도 일치한다. 보에서 Σ<i>F</i><sub>x</sub> = 0이면 <i>A</i><sub>x</sub> = ${f(BR.Ax, 0)} kN이고 Σ<i>F</i><sub>y</sub> = 0이면 <i>A</i><sub>y</sub> = 6 − 9 = ${f(BR.Ay, 0)} kN이다. 이는 ${f(BR.A, 2)} kN으로, K를 지나는 3 대 1 직선을 따라 A를 안쪽 아래로 당긴다.</p>
      <p>버팀대가 하중이 누르는 것보다 더 세게 위로 밀기 때문에 핀은 아래로 당긴다.</p>`,
    cam: cam('threeforce', 1.8, { dx: -0.2, dist: 16 }), lit: 'threeforce', scene: 'threeforce', look: {},
    fig: "K에서 만나는 세 작용선",
  },
  {
    kicker: '4.5', title: "3차원에서의 평형", sub: "식 여섯",
    body: `
      <p class="lede">공간에서 ΣF = 0과 ΣM = 0은 각각 식이 셋이어서 모두 여섯이다. 더 일반적인 지지(볼 소켓 이음, 저널 베어링, 힌지)로 받친 물체는 여섯 식이 모두 필요할 수 있다.</p>
      <p>${PT.a} m × ${PT.b} m 슬래브가 A (0, 0), B (${PT.a}, 0), C (0, ${PT.b}) m의 기둥 위에 놓여 있고, (${PT.x}, ${PT.y}) m 지점에서 ${PT.P} kN을 받는다. 모든 힘이 수직이므로 쓸모 있는 식은 셋뿐이다. Σ<i>F</i><sub>z</sub>와 A를 지나는 <i>x</i>축, <i>y</i>축에 대한 모멘트이다.</p>
      <div class="eq">${tex(String.raw`\Sigma M_x = 0:\ \ 3C_z - 30(1.2) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma M_y = 0:\ \ 30(2) - 4B_z = 0`)}</div>
      ${tbl(['column', 'reaction'], [['C', `${f(PT.C, 0)} kN`], ['B', `${f(PT.B, 0)} kN`], ['A', `${PT.P} − ${f(PT.B, 0)} − ${f(PT.C, 0)} = ${f(PT.A, 0)} kN`]])}
      <p>하중을 선 BC 너머로 옮기면 <i>A</i><sub>z</sub>가 음수로 나온다. 기둥 A가 슬래브를 아래로 당겨야 한다는 뜻인데, 밀기만 하는 기둥이라면 슬래브가 넘어지게 된다.</p>`,
    cam: cam('plate', 1.4, { dx: -0.2, az: -30, el: 22, dist: 16 }), lit: 'plate', scene: 'plate', look: {},
    fig: "세 기둥 위의 슬래브",
  },
  {
    kicker: '4.6', title: "구속과 정정", sub: "충분한 지지, 그리고 알맞은 지지",
    body: `
      <p class="lede">식 셋으로 미지수 셋을 구할 수 있다. 반력을 정역학만으로 구할 수 있는지는 반력이 몇 개인지, 어떻게 배치되었는지에 달려 있다.</p>
      ${tbl(['beam', 'reactions', 'verdict'], M.DET.map(d => [d.name, d.r, d.verdict]))}
      <p><b>부정정</b>: 반력이 식보다 많다. 여분의 지지는 <b>잉여</b>이며, 그 몫을 구하려면 정역학이 아니라 보의 강성(재료역학)이 필요하다.</p>
      <p><b>불안정 구속</b>: 반력의 수는 충분하지만 모두 평행하거나 모두 한 점을 지나 모든 운동에 저항하지 못한다. 평평한 면 위의 롤러 셋은 수직 힘 셋만 주므로 보가 옆으로 굴러가는 것을 막을 것이 없다. 그림의 살짝 미는 장면이 이를 보여 준다.</p>
      <p>풀기 전에 미지수를 세어 보고, 그 작용선들이 양방향 미끄러짐과 회전에 저항할 수 있는지 확인하자.</p>`,
    cam: cam('determinacy', 2.1, { dist: 18 }), lit: 'determinacy', scene: 'determinacy', look: {},
    fig: "보 셋, 지지 방식 셋",
  },
];

export const PLATES = {
  beam: { text: "떼어 낸 보: 하중과 두 지지 반력. 힘과 모멘트가 모두 균형을 이룬다.",
    facts: s => { const a = M.beamA(M.T(s, 'beam')), r = M.reactions(a); return [["하중 위치", `${f(a, 2)} m`], ["<i>A</i><sub>y</sub>", `${f(r.Ay, 2)} kN`], ["<i>B</i><sub>y</sub>", `${f(r.By, 2)} kN`]]; } },
  supports: { text: "롤러, 핀, 고정 지지, 케이블과 각각이 줄 수 있는 반력.",
    facts: () => M.SUPPORTS.map(s => [s.name, `${s.n} unknown${s.n > 1 ? 's' : ''}`]) },
  solve: { text: "지지를 반력으로 바꾼 모습: 미지수 셋, 식 셋.",
    facts: () => [["<i>A</i><sub>x</sub>", `${f(SB.Ax, 0)} kN`], ["<i>A</i><sub>y</sub>", `${f(SB.Ay, 0)} kN`], ["<i>B</i><sub>y</sub>", `${f(SB.By, 0)} kN`]] },
  twoforce: { text: "빼낸 버팀대: 각 핀에서 크기가 같고 방향이 반대인 힘 하나씩이 CD를 따른다.",
    facts: () => [["<i>F</i><sub>CD</sub>", `${f(BR.F, 2)} kN (압축)`], ['angle', '45°']] },
  threeforce: { text: "보의 세 힘: 하중, 버팀대가 미는 힘, 핀이 당기는 힘이 모두 K를 지난다.",
    facts: () => [['K', `(${BR.K.map(v => f(v, 0)).join(', ')}) m`], ["<i>A</i><sub>x</sub>, <i>A</i><sub>y</sub>", `${f(BR.Ax, 0)}, ${f(BR.Ay, 0)} kN`], ["|<i>F</i><sub>A</sub>|", `${f(BR.A, 2)} kN`]] },
  plate: { text: "하중 하나와 세 기둥 반력이 모두 수직인 슬래브.",
    facts: () => [["<i>A</i><sub>z</sub>", `${f(PT.A, 0)} kN`], ["<i>B</i><sub>z</sub>", `${f(PT.B, 0)} kN`], ["<i>C</i><sub>z</sub>", `${f(PT.C, 0)} kN`]] },
  determinacy: { text: "보 셋: 잘 배치된 반력 셋, 반력 다섯, 모두 평행한 반력 셋.",
    facts: () => M.DET.map(d => [d.name, `${d.r} reactions`]) },
};
