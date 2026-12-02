// Chapter 3, page by page: drag. Pressure drag and skin friction; the boundary layer; laminar and turbulent friction;
// separation; streamlining; the drag crisis. Every number from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const e = (x, n = 2) => { const p = Math.floor(Math.log10(x)); return `${(x / 10 ** p).toFixed(n)} × 10<sup>${p}</sup>`; };
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const P = M.PLATE;

export const PAGES = [
  {
    kicker: "3장", title: "항력", sub: "압력 항력과 표면 마찰",
    body: `
      <p class="lede">점성이 없는 이상 유동에서는 물체에 항력이 전혀 생기지 않습니다. 실제 공기는 조금 끈적이고, 그 끈적임이 두 가지 방식으로 항력을 만듭니다.</p>
      <p><b>표면 마찰</b>: 공기가 표면을 따라 비벼 댑니다. <b>압력 항력</b>(또는 형상 항력): 흐름이 물체 뒤에서 떨어져 나가 압력이 낮은 후류가 생기고, 그래서 앞면이 받는 힘과 뒷면이 받는 힘이 균형을 이루지 못합니다.</p>
      <p>해수면에서 ${P.V} m/s 바람을 받는, 한 변이 1 m인 같은 정사각형 판 (<i>q</i> = ${f(P.q, 1)} Pa):</p>
      <table class="data">
        <tr><th></th><th>주된 원인</th><th>항력</th></tr>
        <tr><td>정면</td><td>압력, <i>C<sub>D</sub></i> ≈ ${P.CD_NORMAL}</td><td>${f(P.Dn, 1)} N</td></tr>
        <tr><td>옆면</td><td>마찰, 양면</td><td>${f(P.Df, 3)} N</td></tr>
      </table>
      <p>옆면일 때가 약 ${Math.round(P.ratio / 10) * 10}배 작습니다. 항력은 양력처럼 계수에 동압과 면적을 곱해서 씁니다.</p>
      <div class="eq">${tex(String.raw`D = q_\infty S\, C_D`)}</div>
      <p class="hintline">항력 화살표: 정면은 1 N당 8 cm, 옆면은 눈에 보이도록 그보다 열 배 길게 그렸습니다.</p>`,
    cam: { target: at('kinds', 0.4, 1.5), az: -18, el: 12, dist: 16 }, lit: 'kinds', scene: 'kinds', look: {},
    fig: "같은 판, 정면과 옆면",
  },
  {
    kicker: '3.1', title: "경계층", sub: "점성이 있는 곳",
    body: `
      <p class="lede">표면에 닿은 공기는 표면에 붙어 속도가 영입니다(<b>점착 조건</b>). 조금 떨어지면 공기는 자유류 속도로 움직입니다. 속도가 영에서 올라가는 이 얇은 층이 <b>경계층</b>이고, 마찰은 거의 모두 여기서 일어납니다.</p>
      <p>평판에서 경계층은 앞전에서 두께 0으로 시작해 하류로 갈수록 두꺼워집니다. 층류일 때 두께(자유류 속도의 99%에 이르는 높이)는 블라지우스에 따라 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\delta \approx \frac{5.0\,x}{\sqrt{Re_x}}, \qquad Re_x = \frac{\rho V x}{\mu}`)}</div>
      <p>그래서 √<i>x</i>에 비례해 커집니다. ${P.V} m/s 바람 속의 1 m 판에서 뒷전의 두께는 ${f(M.deltaLam(1) * 1000, 1)} mm에 불과합니다(<i>Re</i> = ${e(P.Re)}). 그림에서는 40배 두껍게 그렸습니다.</p>
      <p>경계층 바깥의 흐름은 거의 이상 유동입니다. 그래서 앞 장의 비점성 이론이 양력을 제대로 맞혔습니다. 경계층 안에서는 벽면의 전단응력 τ<sub><i>w</i></sub> = μ(∂<i>u</i>/∂<i>y</i>)가 표면 마찰입니다.</p>
      <p class="hintline">파란 화살표: 각 높이에서의 속도. 빨간 탐침이 움직이며 δ를 잽니다.</p>`,
    cam: { target: at('layer', 0, 1.0), az: -10, el: 8, dist: 13.5 }, lit: 'layer', scene: 'layer', look: {},
    fig: "평판을 따라 자라는 경계층",
  },
  {
    kicker: '3.2', title: "층류와 난류", sub: "매끄러운 층, 그다음 소용돌이",
    body: `
      <p class="lede">앞전 가까이에서 경계층은 <b>층류</b>입니다. 공기가 매끄러운 층을 이루어 서로 미끄러집니다. 더 가면 작은 교란이 커지면서 소용돌이로 가득한 <b>난류</b>가 됩니다. 매끄러운 판에서 이 변화, 곧 <b>천이</b>는 대략 <i>Re<sub>x</sub></i> = ${e(M.RE_CRIT, 0)}에서 일어나고, 거칠기나 흐트러진 자유류가 있으면 더 일찍 일어납니다.</p>
      <p>난류 경계층은 더 두껍고, 소용돌이가 빠른 공기를 벽 쪽으로 끌어내려 벽 근처의 속도 분포가 더 꽉 차므로 더 세게 비빕니다. 길이 <i>L</i>인 판 전체의 마찰 계수는 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`C_f = \frac{1.328}{\sqrt{Re_L}}\ \ \text{laminar}, \qquad C_f \approx \frac{0.074}{Re_L^{1/5}}\ \ \text{turbulent}`)}</div>
      <p><i>Re<sub>L</sub></i> = 10⁶일 때 층류는 ${f(M.cfLam(1e6) * 1000, 2)} × 10⁻³, 난류는 ${f(M.cfTurb(1e6) * 1000, 2)} × 10⁻³로 ${f(M.cfTurb(1e6) / M.cfLam(1e6), 1)}배입니다. 실제의 매끄러운 판은 천이점까지 층류이고 그 뒤로는 난류입니다(빨간 점).</p>`,
    cam: { target: at('cf', 0.8, 2.0), az: -6, el: 5, dist: 21 }, lit: 'cf', scene: 'cf', look: {},
    fig: "레이놀즈 수에 따른 마찰",
  },
  {
    kicker: '3.3', title: "박리", sub: "흐름이 떨어져 나갈 때",
    body: `
      <p class="lede">물체의 뒤쪽에서는 압력이 다시 올라갑니다. 이것이 <b>역압력 구배</b>입니다. 자유류는 이 언덕을 오를 운동량이 있지만, 경계층 깊은 곳의 느린 공기는 그렇지 못합니다. 그 공기는 멈추고 거꾸로 흐르다가 흐름이 표면에서 <b>박리</b>되어 넓고 어지러운 후류를 남깁니다.</p>
      <p>이상 유동(왼쪽)에서 원기둥 둘레의 압력은 <i>C<sub>p</sub></i> = 1 − 4 sin²θ로 앞뒤가 같으므로 힘이 상쇄되어 <i>c<sub>d</sub></i> = 0입니다.</p>
      <p>보통의 레이놀즈 수에서 실제 유동(오른쪽)은 θ = ${f(M.CYL.sep / Math.PI * 180, 0)}° 근처에서 박리하고, 뒷면 전체가 <i>C<sub>p</sub></i> ≈ ${f(M.CYL.cpBase, 1)}인 후류 속에 놓입니다. 앞면은 여전히 밀고, 뒷면은 이제 끌어당깁니다. 이 단순화한 압력을 적분하면 <i>c<sub>d</sub></i> = ${f(M.CD_REAL, 2)}이고, 긴 원기둥에서 측정한 약 ${M.CD_CYL_MEASURED}에 가깝습니다.</p>
      <div class="eq">${tex(String.raw`c_d = \tfrac12 \oint C_p \cos\theta\, d\theta`)}</div>
      <p>박리는 날개를 실속시키는 원인이기도 합니다. 실속각을 넘으면 경계층이 윗면에서 떨어져 나갑니다.</p>`,
    cam: { target: at('separation', 0.6, 1.8), az: -4, el: 8, dist: 21 }, lit: 'separation', scene: 'separation', look: {},
    fig: "원기둥 둘레의 이상 유동과 박리 유동",
  },
  {
    kicker: '3.4', title: "유선형", sub: "압력이 회복되게 하라",
    body: `
      <p class="lede">압력 항력을 줄이는 방법은 길고 완만하게 가늘어지는 꼬리입니다. 그러면 압력이 천천히 올라 경계층이 거의 끝까지 붙어 있고, 뒷면이 앞면이 뒤로 밀리는 만큼 거의 세게 앞으로 밀립니다.</p>
      <p>대신 표면이 늘어 마찰이 커지지만, 마찰은 훨씬 작습니다. 잘 다듬은 유선형 지지대의 항력은 자기 두께의 약 10분의 1인 둥근 철사와 비슷합니다. 초기 비행기의 지지대와 철사에 유선형 덮개를 씌운 이유이고, 에어포일이 지금의 모양인 이유입니다.</p>
      <p>날개 단면에서는 두 종류를 합쳐 <b>형상 항력</b> <i>c<sub>d</sub></i>라고 합니다. 표면 마찰에 박리로 생기는 압력 항력을 더한 것입니다. 양력은 실제 유한 날개에 한 종류의 항력을 더 만듭니다(4장).</p>`,
    cam: { target: at('streamline', 0.4, 1.6), az: -6, el: 8, dist: 16 }, lit: 'streamline', scene: 'streamline', look: {},
    fig: "항력이 거의 같은 지지대와 철사",
  },
  {
    kicker: '3.5', title: "항력 위기", sub: "골프공에 딤플이 있는 이유",
    body: `
      <p class="lede">매끄러운 구의 항력 계수는 넓은 레이놀즈 수 범위에서 ${f(M.cdSmooth(1e5), 2)} 근처에 머물다가, <i>Re</i> = 3 × 10⁵ 부근에서 약 4분의 1로 떨어집니다. 이것이 <b>항력 위기</b>입니다.</p>
      <p>그보다 낮을 때는 층류 경계층이 구의 가장 넓은 지점 앞에서 일찍 박리하여 넓은 후류를 남깁니다. 그보다 높으면 경계층이 먼저 난류가 됩니다. 난류 경계층은 소용돌이가 벽에 운동량을 계속 공급해 가장 넓은 지점을 한참 지나도록 표면에 붙어 있고, 마찰은 늘지만 후류가 좁아져 압력 항력이 줄어듭니다.</p>
      <p>딤플은 경계층을 일찍 난류로 바꿉니다. 지름 ${f(M.GOLF.d * 1000, 1)} mm 골프공을 ${M.GOLF.V} m/s로 치면 <i>Re</i> = ${e(M.GOLF.Re)}로, 매끄러운 구의 위기보다는 낮고 딤플 공의 위기보다는 높으므로, 딤플 덕에 항력이 대략 절반이 되어 공이 훨씬 멀리 날아갑니다.</p>
      <p class="hintline">곡선은 측정된 경향을 그린 스케치이고 실측 데이터가 아닙니다. 항력 위기를 지나면 회색 후류가 좁아집니다.</p>`,
    cam: { target: at('crisis', -0.4, 2.0), az: -6, el: 5, dist: 20 }, lit: 'crisis', scene: 'crisis', look: {},
    fig: "레이놀즈 수에 따른 구의 항력",
  },
];

export const PLATES = {
  kinds: { text: `정면에서는 공기가 앞에 쌓이고(고압) 뒤에서는 후류로 뒤엉킵니다(저압). 옆면에서는 두 면을 따라 비벼 댈 뿐입니다. 같은 판, 같은 바람인데 항력은 수백 배 차이가 납니다.`,
    facts: () => [["5 m/s에서의 q", `${f(P.q, 2)} Pa`], ["정면: C_D q S", `${P.CD_NORMAL} × ${f(P.q, 2)} × 1 = ${f(P.Dn, 1)} N`], ["옆면: 2 C_f q S", `2 × ${f(M.cfLam(P.Re), 5)} × ${f(P.q, 2)} = ${f(P.Df, 3)} N`], ['Re_L', e(P.Re)]] },
  layer: { text: `화살표 한 묶음은 한 지점의 속도 분포입니다. 벽에서는 0이고 빨간 가장자리에서는 5 m/s 전체입니다. 벽의 항력이 점점 더 많은 공기로 퍼져 나가므로 경계층은 갈수록 두꺼워집니다.`,
    facts: s => { const x = M.probeX(s.c); return [["x에서의 탐침", `${f(x, 2)} m`], ['Re_x', e(M.reOf(M.PLATE.V, x))], ["δ = 5.0x/√Re_x", `${f(M.deltaLam(x) * 1000, 2)} mm`], ["벽면 전단응력 τ_w", `${f(M.tauW(x), 4)} Pa`]]; } },
  cf: { text: `파란 곡선은 층류 평판, 검은 곡선은 앞전부터 난류인 평판입니다. 실제의 매끄러운 판은 층류로 시작하고, 천이 뒤에는 난류 곡선보다 1700/Re만큼 아래에서 달립니다.`,
    facts: s => { const Re = M.cfRe(s.c); return [['Re_L', e(Re)], ["층류 C_f", `${f(M.cfLam(Re) * 1000, 3)} × 10⁻³`], ["난류 C_f", `${f(M.cfTurb(Re) * 1000, 3)} × 10⁻³`], ["매끄러운 판", `${f(M.cfPlate(Re) * 1000, 3)} × 10⁻³`]]; } },
  separation: { text: `화살표는 각 원기둥 둘레의 C_p이며, 흡입인 곳은 빨간색입니다. 왼쪽은 앞뒤가 거울처럼 대칭이라 항력이 없습니다. 오른쪽은 뒤쪽 절반이 거의 일정한 흡입을 받는 후류 속에 있어서 원기둥이 하류로 끌려갑니다.`,
    facts: () => [["이상 c_d", f(Math.abs(M.CD_IDEAL), 3)], ["박리각", `${f(M.CYL.sep / Math.PI * 180, 0)}°`], ["배면 압력 C_p", f(M.CYL.cpBase, 1)], ["단순화한 c_d", f(M.CD_REAL, 2)], ["긴 원기둥의 측정값", `≈ ${M.CD_CYL_MEASURED}`]] },
  streamline: { text: `지지대의 공기는 꼬리에서 매끄럽게, 거의 흐트러짐 없이 떠납니다. 철사는 작아도 자기 지름만큼 넓은 후류를 남깁니다. 같은 길이의 빨간 화살표: 항력이 거의 같습니다.`,
    facts: () => [['strut', "꼬리 근처까지 붙어 있음, 대부분 마찰"], ['wire', "박리, 대부분 압력 항력"], ["항력이 같아지는 두께비", `약 ${M.STRUT.ratio} 대 1`]] },
  crisis: { text: `항력 화살표와 후류는 매끄러운 구의 곡선을 따릅니다. 항력 위기를 지나면 난류 경계층이 뒤쪽까지 붙어 있고 후류가 줄어 항력이 사분의 삼쯤 줄어듭니다.`,
    facts: s => { const Re = M.crisisRe(s.c); return [["Re", e(Re)], ["매끄러운 구 C_D (스케치)", f(M.cdSmooth(Re), 2)], ["딤플 공 C_D (스케치)", f(M.cdDimpled(Re), 2)], ["골프 드라이브 Re", e(M.GOLF.Re)]]; } },
};
