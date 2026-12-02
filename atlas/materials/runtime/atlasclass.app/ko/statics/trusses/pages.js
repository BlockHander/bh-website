// Chapter 5 of Statics, page by page: structural analysis (simple trusses, the method of joints, zero-force members,
// the method of sections, frames and machines). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.SOL_A, B = M.SOL_B, PL = M.PLI;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -6, el: o.el ?? 8, dist: o.dist ?? 24 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const nm = k => k.replace(/(\d)/g, '<sub>$1</sub>');
const st = v => Math.abs(v) < 1e-9 ? '0' : v > 0 ? `${f(v, 2)} kN (T)` : `${f(-v, 2)} kN (C)`;

export const PAGES = [
  {
    kicker: "5장", title: "트러스", sub: "다리를 떠받치는 삼각형",
    body: `
      <p class="lede"><b>트러스</b>는 곧은 부재들을 양 끝에서 이은 뼈대이다. 삼각형으로 이루어져 있어 부재가 늘어나거나 줄어들지 않고는 모양이 바뀌지 않으므로 가볍고 매우 단단하다.</p>
      <p>정역학에서는 두 가정으로 분석한다. 절점은 마찰 없는 핀이고, 하중은 절점에만 작용한다. 그러면 모든 부재가 2력 부재(4.3)가 되어 당겨지는 <b>인장</b>(빨강) 또는 눌리는 <b>압축</b>(파랑) 상태에 있다.</p>
      <p>이 프랫 트러스는 ${M.SPAN} m의 경간을 ${M.PANEL} m짜리 패널 네 개로 나누고 높이가 ${M.DEPTH} m이며, 안쪽 상판 절점마다 ${M.CASE_A.L1} kN을 받는다. 대칭이므로 각 지지점이 ${f(A.R0, 0)} kN을 받는다.</p>
      <p>부재는 <i>m</i> = ${M.MEMBERS.length}개, 절점은 <i>j</i> = ${Object.keys(M.JOINTS).length}개이다. 절점마다 식이 둘이고 <i>m</i> + 3 = 2<i>j</i> (${M.MEMBERS.length} + 3 = 16)이므로 부재의 힘과 반력 셋을 모두 정역학으로 구할 수 있다. 이 트러스는 정정이다.</p>
      <p>아래 현재는 인장, 위 현재는 압축이다. 트러스는 깊은 보처럼 작용한다(6장).</p>`,
    cam: cam('truss', 1.4), lit: 'truss', scene: 'truss', look: {},
    fig: "상판 하중을 받는 프랫 트러스",
  },
  {
    kicker: '5.1', title: "절점법", sub: "한 번에 핀 하나씩",
    body: `
      <p class="lede">절점 하나를 떼어 낸다. 힘들이 핀에서 만나므로 질점(2장)이 되어 식이 둘이고, 따라서 절점마다 미지의 부재는 많아야 둘이다. 이 조건이 성립하는 곳에서 시작한다.</p>
      <p>L<sub>0</sub>에서는 지지점이 ${f(M.J0.R, 0)} kN으로 위로 밀고, 45° 단부 기둥 L<sub>0</sub>U<sub>1</sub>과 아래 현재 L<sub>0</sub>L<sub>1</sub> 두 부재가 만난다. 둘 다 인장(핀에서 멀어지는 방향으로 당김)이라고 가정하자.</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ 30 + F_{L_0U_1}\sin 45^\circ = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_x = 0:\ \ F_{L_0L_1} + F_{L_0U_1}\cos 45^\circ = 0`)}</div>
      <p>따라서 <i>F</i><sub>L0U1</sub> = ${f(M.J0.L0U1, 2)} kN으로 음수이므로 단부 기둥은 <b>압축</b> ${f(-M.J0.L0U1, 2)} kN이다. 그러면 <i>F</i><sub>L0L1</sub> = ${f(M.J0.L0L1, 0)} kN, <b>인장</b>이다.</p>
      <p>미지수가 둘만 남은 절점으로 넘어가 같은 일을 반복한다. 모든 힘은 다음과 같다.</p>
      ${tbl(['member', 'force'], ['L0L1', 'L1L2', 'U1U2', 'L0U1', 'U1L1', 'U1L2', 'U2L2'].map(k => [nm(k), st(M.kN(A, k))]))}`,
    cam: cam('joints', 1.4, { dx: -0.8, dist: 9 }), lit: 'joints', scene: 'joints', look: {},
    fig: "절점 L₀와 그 세 힘",
  },
  {
    kicker: '5.2', title: "영력 부재", sub: "계산하기 전에 찾아내자",
    body: `
      <p class="lede">주어진 하중에서 아무 힘도 받지 않는 부재가 있다. 두 규칙으로 살펴보기만 해도 찾을 수 있다.</p>
      <p><b>1.</b> 하중이 없고 부재가 둘뿐이며 일직선이 아닌 절점에서는 두 부재 모두 영력 부재이다.</p>
      <p><b>2.</b> 하중이 없고 부재가 셋이며 그중 둘이 일직선인 절점에서는 나머지 하나가 영력 부재이다.</p>
      <p>경간 중앙에 ${M.CASE_B.L2} kN 하중 하나를 놓는다. L<sub>1</sub>에서는 두 현재가 일직선이고 가해지는 하중이 없으므로 수직재 U<sub>1</sub>L<sub>1</sub>은 0이다(규칙 2). L<sub>3</sub>에서도 같고, 두 위 현재가 일직선인 U<sub>2</sub>에서도 같다. ${M.ZEROS_B.map(nm).join(', ')} 모두 아무 힘도 받지 않는다.</p>
      ${tbl(['member', 'force'], ['L0U1', 'U1U2', 'U1L2', 'L1L2', 'U1L1'].map(k => [nm(k), st(M.kN(B, k))]))}
      <p>이들이 쓸모없는 것은 아니다. 현재가 좌굴하지 않도록 잡아 주고, 하중이 옮겨지면 곧바로 힘을 받는다. 첫 페이지의 상판 하중에서는 U<sub>1</sub>L<sub>1</sub>이 ${f(M.kN(A, 'U1L1'), 0)} kN을 받는다.</p>`,
    cam: cam('zero', 1.4), lit: 'zero', scene: 'zero', look: {},
    fig: "하중 하나를 받는 영력 부재",
  },
  {
    kicker: '5.3', title: "단면법", sub: "잘라서 모멘트를 잡는다",
    body: `
      <p class="lede">트러스 깊숙한 곳에 있는 한 부재의 힘을 구하려면 절점을 하나씩 따라갈 필요가 없다. 그 부재(와 많아야 다른 둘)를 지나도록 트러스를 자르고, 한쪽 부분을 강체(4장)로 보아 식 셋을 쓴다.</p>
      <p>두 번째 패널을 지나도록 자른다. 왼쪽 부분은 ${f(A.R0, 0)} kN 반력과 L<sub>1</sub>의 ${M.CASE_A.L1} kN 하중을 받는다. 미지의 세 작용선 중 둘이 만나는 점에서 모멘트를 잡는다.</p>
      <div class="eq">${tex(String.raw`\Sigma M_{L_2} = 0:\ \ -30(6) + 20(3) - F_{U_1U_2}(3) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma M_{U_1} = 0:\ \ -30(3) + F_{L_1L_2}(3) = 0`)}</div>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ \ 30 - 20 - F_{U_1L_2}\sin 45^\circ = 0`)}</div>
      ${tbl(['member', 'force'], ['U1U2', 'L1L2', 'U1L2'].map(k => [nm(k), st(M.SEC[k])]))}
      <p>식마다 바로 답이 하나씩 나왔고, 이는 절점법으로 구한 값과 같다. 대각재는 패널의 <b>전단력</b> 30 − 20 = 10 kN을 받으므로 10/sin 45° = ${f(M.SEC.U1L2, 2)} kN이 필요하다.</p>`,
    cam: cam('sections', 1.4, { dx: 0.6 }), lit: 'sections', scene: 'sections', look: {},
    fig: "한 패널을 절단한 트러스",
  },
  {
    kicker: '5.4', title: "프레임과 기계", sub: "세 점 이상에서 힘을 받는 부재",
    body: `
      <p class="lede"><b>프레임</b>이나 <b>기계</b>에는 세 점 이상에서 힘을 받거나 양 끝 사이에서 하중을 받는 부재가 적어도 하나 있다. 그 부재들은 2력 부재가 아니므로 분해해서 각 조각에 식 셋을 모두 적용한다.</p>
      <p>프레임은 가만히 서서 하중을 지탱하고, 기계는 움직이면서 입력 힘을 다른 출력 힘으로 바꾼다. 펜치는 기계이다.</p>
      <p>각 손잡이를 핀에서 <i>a</i> = ${PL.a * 1000} mm 지점에서 ${PL.F} N으로 쥔다. 볼트는 핀에서 반대편으로 <i>b</i> = ${PL.b * 1000} mm에 있다. 한쪽 절반만 따로 떼어 핀에 대한 모멘트를 구하면 다음과 같다.</p>
      <div class="eq">${tex(String.raw`\Sigma M_\text{pin} = 0:\ \ 100(0.15) - F_\text{grip}(0.03) = 0`)}</div>
      <p>따라서 쥐는 힘은 ${f(PL.grip, 0)} N이고 기계적 이득은 <i>a</i>/<i>b</i> = ${f(PL.MA, 0)}이다. 같은 절반에서 ΣF<sub>y</sub> = 0을 적용하면 핀이 손의 힘과 볼트의 힘을 합한 ${f(PL.pin, 0)} N을 받는다는 것을 알 수 있다.</p>
      <p>두 절반 사이의 힘은 핀과 볼트에서 각각 크기가 같고 방향이 반대이다. 두 자유물체도에 그렇게 그린다.</p>`,
    cam: cam('pliers', 1.6, { dist: 10 }), lit: 'pliers', scene: 'pliers', look: {},
    fig: "볼트를 조이는 펜치",
  },
];

export const PLATES = {
  truss: { text: "모든 부재는 길이 방향으로 당김(빨강, 인장) 또는 밂(파랑, 압축)을 받는다.",
    facts: () => [["위 현재 U<sub>1</sub>U<sub>2</sub>", st(M.kN(A, 'U1U2'))], ["아래 현재 L<sub>1</sub>L<sub>2</sub>", st(M.kN(A, 'L1L2'))], ["단부 기둥 L<sub>0</sub>U<sub>1</sub>", st(M.kN(A, 'L0U1'))], ['reactions', `각각 ${f(A.R0, 0)} kN`]] },
  joints: { text: "핀 하나와 그것에 작용하는 세 힘: 반력과 두 부재의 힘이며, 서로 균형을 이룬다.",
    facts: () => [['reaction', `${f(M.J0.R, 0)} kN`], ["L<sub>0</sub>U<sub>1</sub>", st(M.J0.L0U1)], ["L<sub>0</sub>L<sub>1</sub>", st(M.J0.L0L1)]] },
  zero: { text: "경간 중앙의 하중 하나에서는 세 수직재가 아무 힘도 받지 않는다.",
    facts: () => [['zero-force', M.ZEROS_B.map(nm).join(', ')], ["U<sub>1</sub>L<sub>2</sub>", st(M.kN(B, 'U1L2'))]] },
  sections: { text: "떼어 낸 왼쪽 부분은 반력, 하중 하나, 절단한 세 부재의 힘을 받아 균형을 이룬다.",
    facts: () => ['U1U2', 'L1L2', 'U1L2'].map(k => [nm(k), st(M.SEC[k])]) },
  pliers: { text: "각 절반은 핀을 받침점으로 한 지레이다. 긴 손잡이에 작은 힘, 짧은 집게에 큰 힘이 걸린다.",
    facts: () => [['hand', `${PL.F} N`], ['grip', `${f(PL.grip, 0)} N`], ['pin', `${f(PL.pin, 0)} N`], ['advantage', `${f(PL.MA, 0)}×`]] },
};
