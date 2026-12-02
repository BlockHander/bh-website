// Chapter 4, page by page: finite wings. Tip vortices, downwash and induced drag, the spanwise lift, aspect ratio and
// the finite-wing lift slope. Every number from model.js (Prandtl's lifting-line theory, solved there).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const F = M.FLIGHT;

export const PAGES = [
  {
    kicker: "4장", title: "유한 날개", sub: "날개 끝에서 일어나는 일",
    body: `
      <p class="lede">2장의 에어포일은 끝이 없는 날개를 자른 단면이었습니다. 실제 날개는 끝이 있고, 날개 끝에서 날개 아래의 높은 압력이 압력이 낮은 윗면으로 새어 올라갑니다.</p>
      <p>이렇게 새어 나간 흐름은 하류로 가면서 한 쌍의 <b>날개 끝 와류</b>로 말립니다. 공기가 각 날개 끝 바깥에서는 위로, 안쪽에서는 아래로 돕니다. 이 와류는 모든 비행기 뒤에 수 킬로미터나 이어지고 매우 강해서, 관제 당국은 큰 비행기 뒤의 비행기 간격을 넓혀 와류가 약해지기를 기다립니다.</p>
      <p>날개 단면에 양력을 주는 순환은 날개 끝에서 그냥 끝날 수 없습니다. 와선은 공기 중에서 끊어질 수 없기 때문입니다(헬름홀츠의 정리). 양력선 이론은 날개를 스팬을 따라 놓인 <b>속박 와류</b>로 보고, 이것이 각 날개 끝에서 뒤로 꺾여 후류 와류가 되는 말굽 모양을 그립니다.</p>
      <p class="hintline">파란 점이 두 와류를 타고 하류로 갑니다. 날개를 클릭하면 수치를 볼 수 있습니다.</p>`,
    cam: { target: at('vortex', 2.4, 1.0, 0), az: -38, el: 22, dist: 23 }, lit: 'vortex', scene: 'vortex', look: {},
    fig: "날개 끝 와류를 끌고 가는 날개",
  },
  {
    kicker: '4.1', title: "내리흐름과 유도항력", sub: "유한 날개에서 양력의 대가",
    body: `
      <p class="lede">후류 와류는 날개 위치의 공기를 아래로 밉니다. 이것이 <b>내리흐름</b> <i>w</i>입니다. 그러면 각 단면은 <b>유도각</b> α<sub><i>i</i></sub> ≈ <i>w</i>/<i>V</i><sub>∞</sub>만큼 아래로 기운 <b>국소 상대풍</b>을 만나고, 더 작은 유효 받음각을 받습니다.</p>
      <div class="eq">${tex(String.raw`\alpha_\text{eff} = \alpha - \alpha_i`)}</div>
      <p>양력은 이 국소 바람에 수직이므로 α<sub><i>i</i></sub>만큼 뒤로 기웁니다. 자유류를 기준으로 하면 뒤쪽 성분이 생기는데, 이것이 <b>유도항력</b>입니다. 날개가 유한한 스팬으로 양력을 만들기 때문에 생기는 항력입니다.</p>
      <div class="eq">${tex(String.raw`D_i \approx L\,\alpha_i, \qquad C_{D,i} = \frac{C_L^2}{\pi e\, AR}`)}</div>
      <p>${f(F.W / 1000, 0)} kN인 비행기가 ${M.RECT.b} m × ${M.RECT.c} m 날개로 ${F.V} m/s(해수면)로 날면 <i>C<sub>L</sub></i> = ${f(F.CL, 3)}입니다. 유도각은 약 ${f(F.ai / M.DEG, 2)}°, 내리흐름은 약 ${f(F.w, 1)} m/s, 유도항력은 ${f(F.Di, 0)} N입니다.</p>
      <p class="hintline">단면 하나의 측면도입니다. 각도는 실제보다 다섯 배 크게 그렸습니다.</p>`,
    cam: { target: at('downwash', -1.0, 1.9), az: 0, el: 4, dist: 14 }, lit: 'downwash', scene: 'downwash', look: {},
    fig: "내리흐름 때문에 뒤로 기운 양력",
  },
  {
    kicker: '4.2', title: "스팬을 따른 양력", sub: "타원 분포라는 이상",
    body: `
      <p class="lede">양력은 각 날개 끝에서 영이 되고 가운데에서 최대가 됩니다. 이것이 스팬을 따라 어떻게 나뉘는지가 내리흐름을 정하고, 내리흐름이 유도항력을 정합니다.</p>
      <p>프란틀은 스팬과 양력이 주어졌을 때 양력이 <b>타원형</b>으로 분포하면 유도항력이 가장 작다는 것을 보였습니다. 그러면 내리흐름이 스팬 전체에서 같고, 다음이 성립합니다.</p>
      <div class="eq">${tex(String.raw`\alpha_i = \frac{C_L}{\pi AR}, \qquad C_{D,i} = \frac{C_L^2}{\pi AR}\quad (e = 1)`)}</div>
      <p>꼬임이 없는 타원 평면형 날개가 이렇게 됩니다. 다른 모양은 <b>스팬 효율</b> <i>e</i> &lt; 1입니다. 스팬과 면적이 같은 이 두 날개에 양력선 이론을 풀면 다음과 같습니다.</p>
      <table class="data">
        <tr><th>평면형</th><th><i>e</i></th><th>α − α<sub>L0</sub> = ${f(M.ALPHA / M.DEG, 0)}°일 때 <i>C<sub>L</sub></i></th></tr>
        <tr><td>타원</td><td>${f(M.ell.e, 3)}</td><td>${f(M.ell.CL, 3)}</td></tr>
        <tr><td>직사각형, <i>AR</i> ${f(M.rect.AR, 2)}</td><td>${f(M.rect.e, 3)}</td><td>${f(M.rect.CL, 3)}</td></tr>
      </table>
      <p>직사각형은 손해가 크지 않습니다. 날개를 테이퍼 지게 하면 타원의 이점을 거의 다 얻으면서 만들기가 훨씬 쉽습니다.</p>
      <p class="hintline">빨간 막대: 단위 길이당 양력. 파란 화살표: 내리흐름. 타원 날개 밑에서도 있고, 직사각형의 날개 끝에서 가장 셉니다.</p>`,
    cam: { target: at('distribution', 0, 1.9), az: -10, el: 24, dist: 18 }, lit: 'distribution', scene: 'distribution', look: {},
    fig: "타원 날개와 직사각형 날개",
  },
  {
    kicker: '4.3', title: "가로세로비", sub: "길고 가느다란 날개",
    body: `
      <p class="lede"><b>가로세로비</b>는 날개가 얼마나 길고 가느다란지를 나타냅니다. 스팬의 제곱을 면적으로 나눈 값입니다.</p>
      <div class="eq">${tex(String.raw`AR = \frac{b^2}{S}`)}</div>
      <p>유도항력은 1/<i>AR</i>에 비례합니다. 같은 양력을 더 긴 스팬에 퍼뜨리면 더 많은 공기를 더 부드럽게 아래로 밉니다. 면적이 ${f(M.rect.S, 0)} m²로 같은 직사각형 날개 두 개:</p>
      <table class="data">
        <tr><th></th><th><i>AR</i></th><th><i>e</i></th><th>${F.V} m/s, ${f(F.W / 1000, 0)} kN에서 <i>D<sub>i</sub></i></th></tr>
        <tr><td>${M.RECT.b} m × ${M.RECT.c} m</td><td>${f(M.rect.AR, 2)}</td><td>${f(M.rect.e, 3)}</td><td>${f(F.Di, 0)} N</td></tr>
        <tr><td>${M.GLIDER.b} m × ${M.GLIDER.c} m</td><td>${f(M.glider.AR, 0)}</td><td>${f(M.glider.e, 3)}</td><td>${f(F.DiG, 0)} N</td></tr>
      </table>
      <p>고성능 글라이더의 가로세로비가 20 이상인 이유이고, <i>C<sub>L</sub></i>이 큰 저속에서 유도항력이 가장 중요한 이유입니다. 윙렛은 스팬을 늘리지 않고도 같은 이점의 일부를 되찾아 줍니다.</p>`,
    cam: { target: at('aspect', 0.5, 2.3), az: -4, el: 5, dist: 22 }, lit: 'aspect', scene: 'aspect', look: {},
    fig: "면적은 같고 가로세로비는 다르다",
  },
  {
    kicker: '4.4', title: "유한 날개의 양력 기울기", sub: "날개는 에어포일보다 양력이 작다",
    body: `
      <p class="lede">내리흐름이 받음각의 일부를 먹어 버리므로, 유한 날개는 같은 양력을 얻으려면 에어포일보다 더 큰 받음각이 필요합니다. 양력 기울기 <i>a</i>는 에어포일의 <i>a</i><sub>0</sub>보다 작습니다.</p>
      <div class="eq">${tex(String.raw`a = \frac{a_0}{1 + \dfrac{a_0}{\pi e\, AR}}`)}</div>
      <p><i>AR</i> ${f(M.RECT.b / M.RECT.c, 2)}인 타원 날개에서는 라디안당 ${f(M.slopeFormula(6.25), 2)}이고, 2π = ${f(M.A0, 2)}과 비교됩니다. 직사각형 날개에 대한 양력선 이론은 다음을 줍니다.</p>
      <table class="data">
        <tr><th><i>AR</i></th><th><i>a</i> (라디안당)</th><th>도당</th></tr>
        ${M.SLOPES.map(s => `<tr><td>${s.AR}</td><td>${f(s.ll, 2)}</td><td>${f(s.ll * M.DEG, 4)}</td></tr>`).join('')}
        <tr><td>∞ (에어포일)</td><td>${f(M.A0, 2)}</td><td>${f(M.A0 * M.DEG, 4)}</td></tr>
      </table>
      <p>가로세로비가 작은 날개(전투기, 전익기)는 양력을 얻으려면 큰 받음각이 필요하고, 여객기와 글라이더는 에어포일의 기울기에 가깝습니다.</p>`,
    cam: { target: at('slope', 0.35, 2.3), az: -4, el: 4, dist: 14.5 }, lit: 'slope', scene: 'slope', look: {},
    fig: "유한 날개의 양력 기울기",
  },
];

export const PLATES = {
  vortex: { text: `날개 아래의 압력은 위보다 높습니다. 각 날개 끝에서 공기가 아래에서 위로 새어 올라가고, 날개 뒤에서 그 흐름이 서로 반대로 도는 두 와류로 말려 천천히 가라앉으며 멀어집니다.`,
    facts: () => [["뒤에서 본 회전 방향", "각 날개 끝 바깥은 위로, 안쪽은 아래로"], ["와류가 싣고 가는 것", "날개의 순환이 후류로 이어진다"], ["와류의 대가", "유도항력"]] },
  downwash: { text: `자유류에 내리흐름을 더한 것이 각 단면이 실제로 만나는 바람입니다. 양력은 그 바람에 수직이므로 뒤로 기울고, 그 뒤쪽 성분이 유도항력입니다.`,
    facts: () => [['C_L', f(F.CL, 3)], ["α_i ≈ C_L/(π AR)", `${f(F.ai / M.DEG, 2)}°`], ["내리흐름 w", `${f(F.w, 2)} m/s`], ['C_D,i', f(F.CDi, 5)], ['D_i', `${f(F.Di, 0)} N`]] },
  distribution: { text: `양력선 이론은 날개를 세기 Γ가 스팬을 따라 변하는 와류로 바꿉니다. Γ가 변하는 곳마다 후류 와류가 떨어져 나가고, 그것들이 모여 내리흐름을 만듭니다. 타원형 Γ는 어디서나 같은 내리흐름을 줍니다.`,
    facts: () => [["타원: e", f(M.ell.e, 4)], ["직사각형: e", f(M.rect.e, 4)], ["직사각형: 날개 끝 / 중앙의 내리흐름", f(M.rect.w(M.RECT.b / 2 * 0.98) / M.rect.w(0), 2)], ["스팬도 면적도 같다", `${M.RECT.b} m, ${f(M.rect.S, 0)} m²`]] },
  aspect: { text: `두 곡선은 모두 C_L²/(π e AR)인 포물선이고, 긴 날개의 곡선은 기울기가 약 4분의 1입니다. 경비행기는 C_L ≈ ${f(F.CL, 2)}에서 날며, 속도를 줄이거나 선회하면 C_L이 커지고 유도항력도 빠르게 커집니다.`,
    facts: s => { const CL = M.arCL(s.c); return [['C_L', f(CL, 3)], [`C_D,i, AR ${f(M.rect.AR, 2)}`, f(M.cdi(CL, M.rect.e, M.rect.AR), 5)], [`C_D,i, AR ${f(M.glider.AR, 0)}`, f(M.cdi(CL, M.glider.e, M.glider.AR), 5)]]; } },
  slope: { text: `각 선은 양력선 이론으로 구한, 받음각에 따른 직사각형 날개의 C_L입니다. 빨간 점은 AR 6.25 선을 따라 움직이고, 회색 선은 에어포일 자체입니다.`,
    facts: s => { const a = M.slopeA(s.c), ll = M.SLOPES.find(x => x.AR === 6.25).ll; return [["α − α_L0", `${f(a / M.DEG, 1)}°`], ["날개 C_L (AR 6.25)", f(ll * a, 3)], ["에어포일 c_l", f(M.A0 * a, 3)]]; } },
};
