// Chapter 6, page by page: airplane performance. The four forces, the drag polar and the best lift-to-drag ratio,
// drag against speed, gliding, and turns and the stall. Every number from model.js (a hypothetical light airplane).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const A = M.AC, G = M.GLIDE;
const kt = v => v * 3600 / 1852;

export const PAGES = [
  {
    kicker: "6단원", title: "비행기 성능", sub: "네 가지 힘",
    body: `
      <p class="lede">지금까지의 내용은 비행기 전체에 작용하는 네 가지 힘, 곧 <b>양력</b>, <b>무게</b>, <b>추력</b>, <b>항력</b>으로 모입니다. 정상 수평 비행에서 이 힘들은 둘씩 균형을 이룹니다.</p>
      <div class="eq">${tex(String.raw`L = W, \qquad T = D`)}</div>
      <p>이 장에서는 가상의 4인승 비행기 한 대를 따라갑니다. 무게 ${f(A.W / 1000, 0)} kN, 4장의 ${A.b} m × ${f(A.S / A.b, 1)} m 날개(<i>S</i> = ${A.S} m², <i>AR</i> = ${f(A.AR, 2)})입니다. 해수면에서 ${A.Vcr} m/s로 순항할 때 ${f(A.W / 1000, 0)} kN을 떠받치는 데 추력은 ${f(A.Dcr, 0)} N이면 충분하며, 양항비는 ${f(A.W / A.Dcr, 1)}입니다.</p>
      <p>성능은 이 균형에서 무엇이 따라 나오는지를 묻습니다. 얼마나 느리게 날 수 있는지, 얼마나 멀리 활공하는지, 얼마나 급하게 선회하는지입니다.</p>
      <p class="hintline">추력과 항력은 양력과 무게보다 5배 크게 그렸습니다.</p>`,
    cam: { target: at('forces', 0, 2.2, 0), az: -24, el: 14, dist: 23 }, lit: 'forces', scene: 'forces', look: {},
    fig: "50 m/s의 수평 순항",
  },
  {
    kicker: '6.1', title: "항력 극곡선", sub: "최대 양항비",
    body: `
      <p class="lede">비행기 전체의 항력 계수는 양력과 무관한 부분(표면 마찰과 압력 항력, 3장)에 4장의 유도항력을 더한 것입니다.</p>
      <div class="eq">${tex(String.raw`C_D = C_{D,0} + K C_L^2, \qquad K = \frac{1}{\pi e\, AR}`)}</div>
      <p>비행기 전체의 효율 <i>e</i>는 날개 하나만의 효율보다 낮습니다. 동체와 꼬리가 양력 분포를 망치기 때문입니다. 여기서는 <i>C<sub>D</sub></i><sub>,0</sub> = ${A.CD0}, <i>e</i> = ${A.e}로, 고정 착륙 장치 연습기의 전형적인 값이고 <i>K</i> = ${f(A.K, 4)}입니다.</p>
      <p>원점에서 극곡선 위의 한 점까지 그은 직선의 기울기는 <i>C<sub>L</sub></i>/<i>C<sub>D</sub></i> = <i>L</i>/<i>D</i>입니다. 가장 가파른 직선은 곡선에 딱 접하고, 그 점에서 항력의 두 부분이 같습니다.</p>
      <div class="eq">${tex(String.raw`C_{L} = \sqrt{\frac{C_{D,0}}{K}}, \qquad \left(\frac{L}{D}\right)_\text{max} = \frac{1}{2\sqrt{K\,C_{D,0}}}`)}</div>
      <p>이 비행기에서는 <i>C<sub>L</sub></i> = ${f(A.CLmd, 3)}이고 (<i>L</i>/<i>D</i>)<sub>max</sub> = ${f(A.LDmax, 1)}입니다. 여객기는 17에서 20에 이르고, 가장 좋은 글라이더는 50 이상입니다.</p>`,
    cam: { target: at('polar', 0, 2.4), az: 0, el: 4, dist: 17 }, lit: 'polar', scene: 'polar', look: {},
    fig: "항력 극곡선과 그 접선",
  },
  {
    kicker: '6.2', title: "속도에 따른 항력", sub: "최소 항력 속도",
    body: `
      <p class="lede">수평 비행에서는 모든 속도에서 양력이 무게와 같아야 합니다. 느리게 날면 날개에 더 큰 <i>C<sub>L</sub></i>이 필요해 유도항력이 커지고, 빠르게 날면 유해 항력이 동압과 함께 커집니다.</p>
      <div class="eq">${tex(String.raw`D = \tfrac12 \rho V^2 S\, C_{D,0} + \frac{K W^2}{\tfrac12 \rho V^2 S}`)}</div>
      <p>첫째 항은 <i>V</i>²에 비례해 커지고 둘째 항은 1/<i>V</i>²에 비례해 줄어듭니다. 둘의 합은 두 항이 같을 때, 곧 최대 <i>L</i>/<i>D</i>일 때 가장 작습니다.</p>
      <div class="eq">${tex(String.raw`V_\text{md} = \sqrt{\frac{2W}{\rho S}}\left(\frac{K}{C_{D,0}}\right)^{1/4}`)}</div>
      <p>해수면의 이 비행기에서는 <i>V</i><sub>md</sub> = ${f(A.Vmd, 1)} m/s이고 그때의 항력은 ${f(A.Dmin, 0)} N으로, 무게를 ${f(A.LDmax, 1)}로 나눈 값입니다. 이 속도보다 느리면 더 느리게 날수록 추력이 <i>더</i> 필요합니다. 이 영역이 조종사가 느린 최종 접근에서 만나는 <b>역조종 영역</b>입니다.</p>
      <p class="hintline">비행기는 곡선의 왼쪽 끝인 ${f(A.Vs, 1)} m/s에서 실속합니다(6.4).</p>`,
    cam: { target: at('drag', 0, 2.4), az: 0, el: 4, dist: 17 }, lit: 'drag', scene: 'drag', look: {},
    fig: "유해 항력, 유도항력, 전체 항력",
  },
  {
    kicker: '6.3', title: "활공", sub: "엔진을 끄고 얼마나 멀리",
    body: `
      <p class="lede">엔진을 끄면 비행기는 높이를 속도와 바꿉니다. 경로를 따른 중력의 성분이 항력과 균형을 이루고, 나머지 무게는 양력이 떠받칩니다.</p>
      <div class="eq">${tex(String.raw`D = W\sin\gamma, \quad L = W\cos\gamma \quad\Rightarrow\quad \tan\gamma = \frac{1}{L/D}`)}</div>
      <p>활공각은 <i>L</i>/<i>D</i>에만 달려 있고 무게와는 무관합니다. 가장 완만한 활공은 (<i>L</i>/<i>D</i>)<sub>max</sub>일 때이며 γ = ${f(A.gamma / M.DEG, 1)}°이므로, 이 비행기는 ${f(G.h / 1000, 0)} km 상공에서 ${f(G.dist / 1000, 1)} km를 활공할 수 있고, 속도는 약 ${f(A.Vmd, 0)} m/s, 하강률은 ${f(A.sink, 1)} m/s입니다.</p>
      <p>더 무거운 비행기도 같은 각으로 활공하지만 더 빠를 뿐입니다. 2001년 대서양 위에서 연료가 떨어진 에어버스 A330(에어 트랜짓 236편)은 약 120 km를 활공해 아조레스 제도에 착륙했습니다.</p>
      <p class="hintline">실제 각도로 그렸습니다. 항력은 5배 크게 그렸습니다.</p>`,
    cam: { target: at('glide', 0, 1.2), az: -8, el: 14, dist: 30 }, lit: 'glide', scene: 'glide', look: {},
    fig: "최대 양항비로 하는 활공",
  },
  {
    kicker: '6.4', title: "실속 속도와 선회", sub: "급선회가 더 일찍 실속하는 이유",
    body: `
      <p class="lede">비행기가 날 수 있는 가장 느린 속도는 날개가 <i>C<sub>L,</sub></i><sub>max</sub>에 이르는 속도입니다(2장). 플랩을 내리지 않은 상태에서 <i>C<sub>L,</sub></i><sub>max</sub> = ${A.CLmax}이면:</p>
      <div class="eq">${tex(String.raw`V_s = \sqrt{\frac{2W}{\rho S\, C_{L,\max}}}`)}</div>
      <p>해수면에서 ${f(A.Vs, 1)} m/s(${f(kt(A.Vs), 0)}노트)입니다. 플랩은 <i>C<sub>L,</sub></i><sub>max</sub>를 높여 더 느리게 착륙하게 해 줍니다.</p>
      <p>선회하려면 비행기가 φ만큼 경사집니다. 양력이 안쪽으로 기울고, 그 수직 성분은 여전히 무게를 떠받쳐야 하므로 양력은 무게의 <i>n</i>배로 커집니다. 이것이 <b>하중 배수</b>이고, 실속 속도도 함께 커집니다.</p>
      <div class="eq">${tex(String.raw`n = \frac{L}{W} = \frac{1}{\cos\phi}, \qquad V_{s,\text{turn}} = V_s\sqrt{n}, \qquad R = \frac{V^2}{g\tan\phi}`)}</div>
      <table class="data">
        <tr><th>경사각 φ</th><th><i>n</i></th><th>실속 속도</th><th>${M.TURN.V} m/s에서의 반지름</th></tr>
        ${M.TURN_TABLE.map(r => `<tr><td>${r.d}°</td><td>${f(r.n, 2)}</td><td>${f(r.Vs, 1)} m/s</td><td>${r.d ? `${f(r.R, 0)} m` : 'straight'}</td></tr>`).join('')}
      </table>
      <p>60°에서는 날개가 무게의 두 배를 지고 실속 속도가 ${f((Math.SQRT2 - 1) * 100, 0)}% 커집니다. 저속의 급선회가 위험한 이유입니다.</p>`,
    cam: { target: at('turn', 0, 2.0), az: -14, el: 28, dist: 19 }, lit: 'turn', scene: 'turn', look: {},
    fig: "경사 선회",
  },
];

export const PLATES = {
  forces: { text: `양력과 무게는 추력과 항력보다 약 ${f(A.W / A.Dcr, 0)}배 큽니다. 이 비율 L/D가 이 장의 나머지를 이끌어 갑니다.`,
    facts: () => [["무게 = 양력", `${f(A.W, 0)} N`], ["50 m/s에서 추력 = 항력", `${f(A.Dcr, 0)} N`], ["순항 중 C_L", f(M.CLat(A.Vcr), 3)], ["순항 중 L/D", f(A.W / A.Dcr, 1)]] },
  polar: { text: `곡선 위의 각 점은 한 양력 계수, 곧 한 속도에서의 비행기입니다. 빨간 직선은 원점에서 그 점까지 이은 것이며 기울기가 L/D입니다. 파란 직선은 곡선에 닿는 직선 중 가장 가파른 것입니다.`,
    facts: s => { const CL = M.polarCL(s.c); return [['C_L', f(CL, 3)], ['C_D', f(M.CD(CL), 4)], ['L/D', f(CL / M.CD(CL), 2)], ["최대 L/D", `C_L ${f(A.CLmd, 3)}에서 ${f(A.LDmax, 2)}`]]; } },
  drag: { text: `유해 항력은 V²에 비례해 커지고 유도항력은 1/V²에 비례해 줄어듭니다. 빨간 전체 항력은 둘이 만나는 곳에서 최소입니다.`,
    facts: s => { const v = M.dragV(s.c); return [['V', `${f(v, 1)} m/s`], ['C_L', f(M.CLat(v), 3)], ['parasite', `${f(M.Dpar(v), 0)} N`], ['induced', `${f(M.Dind(v), 0)} N`], ['total', `${f(M.Dtot(v), 0)} N`]]; } },
  glide: { text: `추력이 없으면 경로를 따라 기운 무게의 성분이 항력에 맞서 비행기를 앞으로 끕니다.`,
    facts: () => [["최대 L/D", f(A.LDmax, 2)], ["활공각 γ", `${f(A.gamma / M.DEG, 2)}°`], ["최대 활공 속도", `${f(A.Vmd, 1)} m/s`], ["하강률", `${f(A.sink, 2)} m/s`], [`${f(G.h, 0)} m 상공에서`, `${f(G.dist / 1000, 2)} km`]] },
  turn: { text: `빨간 양력은 날개와 함께 기웁니다. 그 수직 성분은 검은 무게와 균형을 이루고, 파란 안쪽 성분이 비행기를 선회시키는 힘입니다.`,
    facts: s => { const phi = M.bankAt(s.c), n = M.nOf(phi); return [["경사각 φ", `${f(phi / M.DEG, 1)}°`], ["하중 배수 n", f(n, 3)], ["실속 속도", `${f(A.Vs * Math.sqrt(n), 1)} m/s`], ["50 m/s에서의 반지름", `${f(M.radius(M.TURN.V, phi), 0)} m`]]; } },
};
