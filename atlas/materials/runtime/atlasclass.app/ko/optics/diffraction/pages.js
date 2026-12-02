// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const S = M.SS;
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const st = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const g532 = [1, 2, 3, 4].map(m => M.orderAngle(m, 532));

export const PAGES = [
  {
    kicker: "6단원", title: "회절", sub: "슬릿, 구멍, 회절 격자",
    body: `
      <p class="lede">모서리를 지나거나 구멍을 통과한 빛은 그림자 속으로 퍼집니다. 5단원과 같은 간섭이지만, 이번에는 하나의 구멍 안 모든 점에서 나온 파동끼리의 간섭입니다. 이것이 상이 얼마나 선명할 수 있는지에 대한 엄격한 한계를 정합니다.</p>
      <p>그림에서는 1 mm당 수백 개의 슬릿이 있는 회절 격자가 흰빛을 나눕니다. 곧장 지나가는 빛은 모든 색이 함께 있고, 양옆에서는 색마다 다른 각도로 나갑니다. 파랑이 가장 적게, 빨강이 가장 많이 꺾이며, 이것이 차수마다 되풀이됩니다. 슬릿이 촘촘해질수록 부채꼴은 더 넓게 벌어집니다.</p>
      <p>이 단원은 파동이 퍼지는 모습을 설명하는 호이겐스의 원리에서 출발해, 슬릿 하나와 둥근 렌즈의 무늬를 구하고, 회절 격자와 원자 간격을 알려 주는 X선 회절로 끝납니다.</p>
    `,
    cam: { target: [ST.grating + 4, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'orders', look: {}, scene: 'grating',
    fig: "회절 격자는 빛을 여러 차수로 퍼뜨린다",
  },
  {
    kicker: '6.1', title: "호이겐스의 원리", sub: "모든 점이 새로운 파원",
    body: `
      <p class="lede">크리스티안 하위헌스(1678): 파면 위의 모든 점은 작은 구면 요소파의 파원이 되고, 잠시 뒤의 파면은 그 요소파들에 모두 접하는 면입니다.</p>
      <p>열린 공간의 파동에서는 같은 평면 마루가 다시 만들어질 뿐입니다. 장벽의 틈에서는 가장자리의 요소파 옆에 이를 바로잡아 줄 요소파가 없으므로, 틈을 지난 마루가 그림자 속으로 휘어 들어갑니다. 이것이 <b>회절</b>입니다. 이후 프레넬이 요소파끼리 간섭한다는 점을 더했고, 이로써 다음 쪽의 밝고 어두운 방향이 나옵니다.</p>
      <p>파동이 얼마나 퍼지는지는 틈 <i>a</i>를 파장과 비교해서 정해집니다. 처음으로 어두워지는 방향은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\sin\theta = \frac{\lambda}{a}`)}</div>
      <p>그림에서 틈은 ${M.HUY.hi}λ에서 ${M.HUY.lo}λ로 좁아지고, 점선은 ±${M.spreadOf(M.HUY.hi).toFixed(0)}°에서 ±${M.spreadOf(M.HUY.lo).toFixed(0)}°로 벌어집니다. 출입문(약 1미터)은 빛의 파장으로 2백만 개 너비이므로, 빛은 거의 퍼지지 않고 지나가 선명한 그림자를 만듭니다. 파장이 1미터쯤인 소리는 문 너머로 퍼져 갑니다. 이 차이 때문에 일상적인 크기에서는 기하광학이 빛에 잘 맞습니다.</p>
    `,
    cam: { target: [ST.huygens + 2.2, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'spread', look: {}, scene: 'huygens',
    fig: "틈을 지나 퍼지는 파동",
  },
  {
    kicker: '6.2', title: "단일 슬릿", sub: "슬릿의 두 반쪽이 상쇄되는 곳이 어둡다",
    body: `
      <p class="lede">너비가 <i>a</i>인 슬릿을 두 반쪽으로 나눕니다. 위쪽 가장자리에서 나온 광선이 아래쪽 가장자리에서 나온 광선보다 λ만큼 더 멀리 가는 각도에서는, 위쪽 절반의 모든 요소파에 대해 아래쪽 절반에 반 파장 뒤처진 짝이 있어 둘씩 상쇄됩니다. 그곳이 어둡습니다.</p>
      <div class="eq">${tex(String.raw`a\sin\theta = m\lambda, \qquad m = \pm 1, \pm 2, \ldots \quad \text{(dark)}`)}</div>
      <p>모든 요소파를 더하면 세기는 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`I = I_0\left(\frac{\sin\beta}{\beta}\right)^{2}, \qquad \beta = \frac{\pi a \sin\theta}{\lambda}`)}</div>
      <p>중앙의 밝은 띠는 양쪽 첫 번째 어두운 무늬까지 뻗으므로, <i>L</i> 떨어진 스크린에서 폭은 <b>2λ<i>L</i>/<i>a</i></b>이며, 옆 띠의 두 배입니다. 첫 번째 옆 띠는 중앙의 ${(M.SIDE1 * 100).toFixed(1)}%만큼만 밝습니다. 헬륨-네온 빛(${S.lam} nm), ${S.ex.toFixed(2)} mm 슬릿, ${S.L.toFixed(2)} m 떨어진 스크린에서는 중앙 폭이 ${M.SS_W.toFixed(1)} mm입니다.</p>
      <p>그림에서 슬릿은 ${S.hi} mm에서 ${S.lo} mm로 좁아지고 무늬는 퍼집니다. 구멍이 좁을수록 빛은 더 넓게 퍼집니다. 구멍의 크기와 빛이 퍼지는 각도 사이의 이 반비례 관계가 회절의 핵심입니다. 이중 슬릿의 무늬(5단원)는 이 무늬를 잘게 나눈 것입니다. 슬릿 너비는 포락선을 정하고, 슬릿 간격은 그 안의 무늬를 정합니다.</p>
    `,
    cam: { target: [ST.single, 3.8, 0], az: 0, el: 6, dist: 34 }, lit: 'central', look: {}, scene: 'single',
    fig: "단일 슬릿 무늬",
  },
  {
    kicker: '6.3', title: "원형 구멍과 분해능", sub: "레일리 기준",
    body: `
      <p class="lede">렌즈나 거울은 둥근 구멍입니다. 멀리 있는 점광원은 이를 통해 한 점이 아니라 <b>에어리 무늬</b>로 상이 맺힙니다. 희미한 고리가 둘린 밝은 원판이며, 첫 번째 어두운 고리는 다음 위치에 있습니다.</p>
      <div class="eq">${tex(String.raw`\sin\theta = 1.22\,\frac{\lambda}{D}`)}</div>
      <p>1.22는 둥근 모양에서 나옵니다. 베셀 함수 <i>J</i><sub>1</sub>의 첫 번째 영점 ${M.FIRST_ZERO}을 π로 나눈 값입니다.</p>
      <p>두 별이나 종이 위의 두 점처럼 두 점광원은 에어리 원판이 합쳐지지 않을 때만 구별할 수 있습니다. 레일리 경은 한쪽의 중심이 다른 쪽의 첫 번째 어두운 고리에 놓일 때 두 광원이 <b>겨우 분해된다</b>고 보았습니다. 이때 두 세기를 더하면 봉우리 사이가 약 ${(73.5).toFixed(1)}%까지 내려갑니다. 그림에서 간격은 이 한계의 ${M.AI.lo}배에서 ${M.AI.hi}배까지 변합니다.</p>
      <p>지름 ${M.EYE.D * 1000} mm인 눈동자가 초록빛(${M.EYE.lam * 1e9} nm)을 볼 때:</p>
      <div class="eq">${tex(String.raw`\theta = 1.22\,\frac{${M.EYE.lam * 1e9} \times 10^{-9}\ \text{m}}{${M.EYE.D} \ \text{m}} = ${st(M.EYE_TH)}\ \text{rad}`)}</div>
      <p>약 ${(M.EYE_TH * 180 / Math.PI * 60).toFixed(2)}분이며, 눈의 실제 시력에 가깝습니다. 허블 우주 망원경의 ${M.HUBBLE.D} m 거울은 ${sci(M.HUBBLE_TH)} rad, 즉 ${(M.HUBBLE_TH * M.RAD2ARCSEC).toFixed(3)}초에 이릅니다. 망원경이 클수록 더 어두운 빛뿐 아니라 더 가는 세부도 볼 수 있습니다. 같은 한계가 현미경의 분해능을 대략 파장의 절반으로 제한하고, 블루레이 디스크를 읽는 레이저 점의 크기도 정합니다.</p>
    `,
    cam: { target: [ST.airy, 1.6, 0], az: 0, el: 6, dist: 34 }, lit: 'sumAiry', look: {}, scene: 'airy',
    fig: "레일리 기준",
  },
  {
    kicker: '6.4', title: "회절 격자", sub: "많은 슬릿, 또렷한 방향",
    body: `
      <p class="lede"><b>회절 격자</b>는 간격 <i>d</i>로 똑같이 늘어선 아주 많은 슬릿(또는 홈)입니다. 모든 슬릿에서 나온 파동은 이웃한 파동의 경로 차가 파장의 정수배인 곳에서만 위상이 같습니다.</p>
      <div class="eq">${tex(String.raw`d\sin\theta = m\lambda`)}</div>
      <p>이중 슬릿과 같은 조건이지만, 광원이 수천 개이면 밝은 선이 아주 가늘어지고 그 사이의 빛은 거의 모두 상쇄됩니다. 1 mm당 ${M.GR.lpmm}줄인 격자는 <i>d</i> = ${M.dOf(M.GR.lpmm).toFixed(0)} nm입니다. 초록 레이저 빛(532 nm)은 1차에서 ${g532[0].toFixed(1)}°, 2차에서 ${g532[1].toFixed(1)}°, 3차에서 ${g532[2].toFixed(1)}°로 나옵니다. 4차는 sin θ > 1이어야 하므로 없습니다.</p>
      <p>파장마다 각도가 다르므로 회절 격자는 분광기가 됩니다. 프리즘보다 선형적이고 분산이 큽니다. 그림에서 줄 수는 1 mm당 ${M.GR.lo}줄에서 ${M.GR.hi}줄로 촘촘해지고, 색깔 있는 차수는 바깥으로 벌어집니다.</p>
      <p>두 파장이 얼마나 가까워도 분리할 수 있는지가 <b>분해능</b>이며, 빛을 받은 줄 수 <i>N</i>에 차수를 곱한 값입니다.</p>
      <div class="eq">${tex(String.raw`R = \frac{\lambda}{\Delta\lambda} = mN`)}</div>
      <p>나트륨의 두 노란 선 ${M.NA_D[0]} nm와 ${M.NA_D[1]} nm를 가르려면 <i>R</i> ≈ ${M.NA_R.toFixed(0)}이 필요하고, 1차에서는 줄이 적어도 ${M.linesNeeded(1)}개 있어야 합니다. CD나 DVD의 무지개빛 광택은 트랙 간격이 반사 회절 격자로 작용하기 때문입니다.</p>
    `,
    cam: { target: [ST.grating + 4, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'gAngle', look: {}, scene: 'grating',
    fig: "회절 격자",
  },
  {
    kicker: '6.5', title: "X선 회절", sub: "격자로서의 결정",
    body: `
      <p class="lede">X선의 파장은 약 0.1 nm로, 고체 속 원자 간격과 비슷합니다. 결정의 원자면은 각각 X선 빔을 조금씩 반사하고, 반사파는 위상이 같은 각도에서만 서로 더해집니다.</p>
      <p>바로 아래 면에서 반사하는 광선은 2<i>d</i> sin θ만큼 더 가며, θ는 원자면에서 잰 스침각입니다. 강하게 반사하려면 이것이 파장의 정수배여야 하며, 이를 <b>브래그 조건</b>이라고 합니다(W. H. 브래그와 W. L. 브래그, 1913).</p>
      <div class="eq">${tex(String.raw`2d\sin\theta = m\lambda`)}</div>
      <p>암염은 한 변이 ${M.NACL.a.toFixed(3)} nm인 입방 단위 격자를 이루고, 한 무리의 원자면은 서로 ${M.NACL.d.toFixed(3)} nm 떨어져 있습니다. 구리 Kα X선(λ = ${M.CU_KA} nm)은 이 면에서 다음 각도로 반사합니다.</p>
      <div class="eq">${tex(String.raw`\theta_1 = \sin^{-1}\frac{${M.CU_KA}}{2(${M.NACL.d.toFixed(3)})} = ${M.braggAngle(1).toFixed(2)}^\circ, \qquad \theta_2 = ${M.braggAngle(2).toFixed(2)}^\circ`)}</div>
      <p>그림에서 빔의 각도는 ${M.BR.lo}°에서 ${M.BR.hi}°까지 변하고, 우회 거리(빨강)는 ${M.braggAngle(1).toFixed(1)}°에서 파장 한 개만큼 커집니다. 거꾸로 측정한 각도로 간격을 알아내고, 간격으로 구조를 알아냅니다. 이렇게 소금과 금속의 원자 배열이, 그리고 1953년에는 DNA의 이중 나선이 밝혀졌습니다.</p>
    `,
    cam: { target: [ST.bragg, -0.4, 0], az: 0, el: 6, dist: 42 }, lit: 'extra', look: {}, scene: 'bragg',
    fig: "브래그 반사",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
const deg = x => `${x.toFixed(1)}°`;
export const PLATES = {
  gap: { text: "장벽의 틈은 파장 몇 개 너비입니다. 반복하는 동안 좁아졌다 넓어집니다.", facts: s => fx(s, 'huygens', c => [['a', `${M.gapOf(c).toFixed(1)} λ`]]) },
  plane: { text: "평면파가 들어옵니다. 곧은 마루가 한 파장 간격으로 나란합니다.", facts: () => [] },
  spread: { text: "틈을 지난 마루: 가운데는 곧고, 양쪽 가장자리에서는 그림자 쪽으로 휘어집니다.", facts: s => fx(s, 'huygens', c => [["첫 번째 어두운 곳", `±${deg(M.spreadOf(M.gapOf(c)))}`]]) },
  wavelets: { text: "틈을 가로지르는 여러 점에서 나온 호이겐스 요소파. 각각 반원으로 퍼지고, 새 마루는 모든 요소파에 접합니다.", facts: () => [] },
  slitPattern: { text: "1 m 떨어진 스크린에서 헬륨-네온 빛이 슬릿 하나를 지날 때의 세기.", facts: s => fx(s, 'single', c => [['a', `${M.slitA(c).toFixed(3)} mm`], ['λ', `${S.lam} nm`]]) },
  darks: { text: "첫 번째 어두운 무늬, a sin θ = ±λ인 곳: 슬릿의 두 반쪽이 상쇄됩니다.", facts: s => fx(s, 'single', c => [['at', `±${M.darkY(1, M.slitA(c)).toFixed(2)} mm`]]) },
  central: { text: "중앙의 밝은 띠는 폭이 2λL/a로, 옆 띠의 두 배입니다.", facts: s => fx(s, 'single', c => [['width', `${M.centralWidth(M.slitA(c)).toFixed(1)} mm`]]) },
  starA: { text: "첫 번째 점광원의 상: 에어리 원판과 희미한 고리.", facts: () => [["첫 번째 어두운 고리", "sin θ = 1.22 λ/D"]] },
  starB: { text: "두 번째 광원의 상: 같은 모양이며 둘 사이의 각도 간격만큼 옮겨져 있습니다.", facts: s => fx(s, 'airy', c => [['separation', `${M.sepOf(c).toFixed(2)} × 1.22λ/D`]]) },
  sumAiry: { text: "더한 두 세기: 검출기나 망막이 받는 빛. 레일리 한계 아래에서는 봉우리 사이의 골이 사라집니다.", facts: s => fx(s, 'airy', c => { const sep = M.sepOf(c), dx = sep * M.FIRST_ZERO, mid = 2 * M.airy(dx / 2), peak = 1 + M.airy(dx); return [["봉우리 사이의 골", `최댓값의 ${(mid / peak * 100).toFixed(0)}%`]]; }) },
  grating: { text: "회절 격자: 나란한 많은 슬릿이 고르게 늘어서 있습니다.", facts: s => fx(s, 'grating', c => { const lp = M.gratingLines(c); return [["1 mm당 줄 수", lp.toFixed(0)], ['d', `${M.dOf(lp).toFixed(0)} nm`]]; }) },
  beamIn: { text: "흰빛이며, 여기서는 세 가지 색: 파랑 450 nm, 초록 532 nm, 빨강 650 nm.", facts: () => [] },
  orders: { text: "차수. 0차에서는 모든 색이 곧장 지나가고, 더 높은 차수에서는 색마다 제 각도로 나옵니다.", facts: s => fx(s, 'grating', c => { const lp = M.gratingLines(c); return M.GR.lam.map(l => [`${l} nm, m = 1`, deg(M.orderAngle(1, l, lp))]); }) },
  gAngle: { text: "초록빛의 1차 각도. sin θ = λ/d인 곳입니다.", facts: s => fx(s, 'grating', c => [['θ₁', deg(M.orderAngle(1, 532, M.gratingLines(c)))]]) },
  crystal: { text: `암염, 원자면 간격 ${M.NACL.d.toFixed(3)} nm (나트륨과 염소가 번갈아 놓임).`, facts: () => [['d', `${M.NACL.d.toFixed(3)} nm`]] },
  xIn: { text: `구리 Kα X선, λ = ${M.CU_KA} nm.`, facts: s => fx(s, 'bragg', c => [['θ', deg(M.braggTheta(c))]]) },
  xOut: { text: "잇따른 원자면에서의 반사. 위상이 같을 때만 강하게 더해집니다.", facts: s => fx(s, 'bragg', c => { const p = M.braggPath(M.braggTheta(c)); return [["2d sin θ", `${p.toFixed(2)} λ`], ["위상이 같음", Math.abs(p - Math.round(p)) < 0.05 && Math.round(p) > 0 ? 'yes' : 'no']]; }) },
  extra: { text: "아래쪽 광선의 추가 경로: 들어갈 때 d sin θ, 나올 때 d sin θ.", facts: s => fx(s, 'bragg', c => [["2d sin θ", `${(2 * M.NACL.d * Math.sin(M.braggTheta(c) * Math.PI / 180)).toFixed(4)} nm`]]) },
  glance: { text: "원자면에서 잰 스침각 θ (다른 광학 단원처럼 법선에서 재지 않습니다).", facts: s => fx(s, 'bragg', c => [['θ', deg(M.braggTheta(c))], ["m = 1인 곳", deg(M.braggAngle(1))]]) },
};
