// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const Y = M.YOUNG;
const pct = x => `${(x * 100).toFixed(2)}%`;

export const PAGES = [
  {
    kicker: "5장", title: "간섭", sub: "두 파동, 무늬, 박막",
    body: `
      <p class="lede">레이저 하나를 좁은 슬릿 두 개에 비추면, 그 너머 스크린에는 밝은 선 두 개가 아니라 밝고 어두운 줄무늬가 줄지어 나타납니다. 두 슬릿에서 온 파동이 위상이 같게 도착하는 곳에서는 서로 강해지고, 반 파장 어긋나게 도착하는 곳에서는 상쇄됩니다.</p>
      <p>그림에서 마루는 각 슬릿에서 반원으로 퍼지며, 한쪽은 빨강, 다른 쪽은 파랑입니다. 점이 스크린을 따라 움직이는 동안 두 경로의 길이를 비교합니다. 둘의 차가 파장의 정수배이면 밝고, 그 중간이면 어둡습니다.</p>
      <p>광선으로는 이것을 설명할 수 없고, 빛을 파동으로 봐야 합니다. 이 단원은 파동이 언제 더해지고 상쇄되는지를 설명한 뒤, 그 하나의 규칙을 영의 슬릿, 박막과 코팅, 마이컬슨 간섭계, 뉴턴 링으로 따라갑니다.</p>
    `,
    cam: { target: [ST.young + 5, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'paths', look: {}, scene: 'young',
    fig: "슬릿 두 개",
  },
  {
    kicker: '5.1', title: "중첩과 결맞음", sub: "파동은 더해지지만 세기는 그렇지 않을 수 있다",
    body: `
      <p class="lede">두 빛의 파동이 겹치는 곳에서는 전기장이 더해집니다. 이것이 <b>중첩의 원리</b>이며, 맥스웰 방정식이 선형이기 때문에 성립합니다.</p>
      <p>진폭 <i>A</i>와 진동수가 같고 위상 δ만큼 어긋난 두 파동은 더해져 진폭 2<i>A</i>|cos(δ/2)|인 파동이 됩니다. 세기는 진폭의 제곱에 비례하므로</p>
      <div class="eq">${tex(String.raw`I = 4 I_0 \cos^2\frac{\delta}{2}`)}</div>
      <p>여기서 <i>I</i><sub>0</sub>은 파동 하나만 있을 때의 세기입니다. 위상이 같으면(δ = 0, 2π, …) 세기는 2<i>I</i><sub>0</sub>이 아니라 4<i>I</i><sub>0</sub>이며, 이것이 <b>보강</b> 간섭입니다. 반 주기 어긋나면(δ = π, 3π, …) 세기는 0이고, 이것이 <b>상쇄</b> 간섭입니다. 에너지는 사라지지 않고 옮겨 갈 뿐이며, δ에 대해 평균하면 세기는 2<i>I</i><sub>0</sub>입니다. 그림에서 δ가 한 바퀴 돌며 합이 커졌다가 사라집니다.</p>
      <p>두 파동의 경로차 Δ는 위상차를 만듭니다.</p>
      <div class="eq">${tex(String.raw`\delta = 2\pi\,\frac{\Delta}{\lambda}`)}</div>
      <p>따라서 밝으려면 Δ = <i>m</i>λ이고, 어두우려면 Δ = (<i>m</i> + ½)λ입니다. 이것은 두 파동 사이의 위상이 일정하게 유지될 때만 나타나며, 두 파동은 <b>결맞아야</b> 합니다. 서로 다른 두 전등은 그렇지 않습니다. 위상이 1 나노초에 여러 번 어지럽게 바뀌어 무늬가 흐려집니다. 간섭 실험은 빔 하나를 둘로 나눕니다. 그래도 경로차는 빛의 <b>결맞음 길이</b> 안에 있어야 합니다. 흰빛은 약 1 마이크로미터이고, 그래서 비눗방울 막은 얇을 때만 색을 보입니다. 안정화된 레이저는 수백 미터에 이릅니다.</p>
    `,
    cam: { target: [ST.superpose + 6, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'sum', look: {}, scene: 'superpose',
    fig: "두 파동과 그 합",
  },
  {
    kicker: '5.2', title: "영의 이중 슬릿", sub: "경로차가 파장의 정수배인 곳이 밝다",
    body: `
      <p class="lede">1800년대 초에 이루어진 토머스 영의 실험은 빛이 파동이라는 최초의 설득력 있는 증거였습니다. 하나의 광원에서 나온 빛이 간격 <i>d</i>인 두 슬릿을 지나며, 두 슬릿은 결맞은 두 광원처럼 작용합니다.</p>
      <p>먼 스크린에서 각 θ에 있는 한 점까지, 한 슬릿에서 오는 경로는 <i>d</i> sin θ만큼 더 깁니다. 밝고 어두운 무늬는 다음 위치에 생깁니다.</p>
      <div class="eq">${tex(String.raw`d\sin\theta = m\lambda \ \ \text{(bright)}, \qquad d\sin\theta = \left(m + \tfrac{1}{2}\right)\lambda \ \ \text{(dark)}`)}</div>
      <p><i>L</i> 떨어진 스크린에서 작은 각(sin θ ≈ tan θ = <i>y</i>/<i>L</i>)이면 밝은 무늬는 고르게 떨어져 있습니다.</p>
      <div class="eq">${tex(String.raw`\Delta y = \frac{\lambda L}{d}`)}</div>
      <p>헬륨-네온 레이저(λ = ${Y.lam} nm)가 ${Y.d} mm 떨어진 슬릿을 지나 ${Y.L.toFixed(2)} m 떨어진 스크린에 닿으면 무늬 간격은 ${M.Y_DY.toFixed(2)} mm이고, 첫 번째 밝은 무늬는 중심에서 ${M.Y_TH1.toFixed(3)}°밖에 떨어지지 않습니다. Δ<i>y</i>, <i>L</i>, <i>d</i>를 재면 λ를 잴 수 있으며, 영이 처음으로 빛의 파장을 알아낸 방법이 바로 이것입니다.</p>
      <p>파장 단위로 그린 그림에서 슬릿 간격은 ${M.YF.d}λ, 스크린까지는 ${M.YF.L}λ이므로 무늬 간격은 약 ${M.YF_DY}λ입니다. 스크린 옆의 곡선은 세기 cos²(πΔ/λ)입니다. (실제 슬릿에는 너비도 있습니다. 6단원에서 이것이 바깥쪽 무늬를 어둡게 하는 이유를 설명합니다.)</p>
    `,
    cam: { target: [ST.young + 5, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'screen', look: {}, scene: 'young',
    fig: "영의 이중 슬릿",
  },
  {
    kicker: '5.3', title: "박막", sub: "비눗방울과 코팅 렌즈",
    body: `
      <p class="lede">박막은 두 표면에서 모두 빛을 반사합니다. 두 반사광은 겹치며, 막의 두께가 둘 사이의 경로차를 정합니다.</p>
      <p>두 번째 반사광은 굴절률 <i>n</i>인 막 속을 지나 2<i>t</i>만큼 더 가므로, 추가 광학 경로는 2<i>nt</i>입니다(거의 수직으로 입사할 때). 규칙이 하나 더 있습니다. 굴절률이 <b>더 큰</b> 매질에서 반사하면 파동의 위상이 π(반 파장)만큼 뒤집히고, 굴절률이 더 작은 매질에서 반사하면 뒤집히지 않습니다.</p>
      <p>유리(<i>n</i> = ${M.N_GLASS}) 위의 MgF<sub>2</sub>(<i>n</i> = ${M.N_MGF2}) <b>반사 방지 코팅</b>은 두 반사가 모두 굴절률이 더 큰 쪽에서 일어나 둘 다 뒤집히므로 2<i>nt</i>만 문제가 됩니다. 2<i>nt</i> = λ/2일 때, 즉 1/4 파장 층일 때 상쇄됩니다.</p>
      <div class="eq">${tex(String.raw`t = \frac{\lambda}{4n} = \frac{${M.AR.lam}\ \text{nm}}{4(${M.N_MGF2})} = ${M.AR_T.toFixed(1)}\ \text{nm}`)}</div>
      <p>코팅하지 않은 유리는 각 표면에서 빛의 ((<i>n</i> − 1)/(<i>n</i> + 1))² = ${pct(M.R_BARE)}을 반사하는데, 이 코팅은 ${M.AR.lam} nm에서 이를 약 ${pct(M.R_COATED)}로 낮춥니다. 두 반사의 세기가 같지 않아 상쇄가 완전하지 않고, 스펙트럼의 양 끝으로 갈수록 효과가 약해져서 코팅 렌즈가 희미한 보라색으로 보입니다. 그림에서 코팅은 ${M.FILM.lo} nm에서 ${M.FILM.hi} nm로 두꺼워지고, 반사율의 골은 스펙트럼을 가로질러 λ = 4<i>nt</i>에 놓입니다.</p>
      <p>공기 중의 <b>비눗방울 막</b>은 앞면에서만 한 번 뒤집히므로, 2<i>nt</i> = (<i>m</i> + ½)λ일 때 그 파장을 가장 강하게 반사합니다. ${M.AR.lam} nm를 강하게 반사하는 가장 얇은 막의 두께는 ${M.SOAP_T.toFixed(0)} nm입니다. 막의 액체가 흘러내려 가장 짧은 가시광선 파장의 약 4분의 1보다 얇아지면 모든 색이 상쇄되어, 터지기 직전에 막이 검게 변합니다.</p>
    `,
    cam: { target: [ST.film - 1, 0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'coatRefl', look: {}, scene: 'film',
    fig: "반사 방지 코팅",
  },
  {
    kicker: '5.4', title: "마이컬슨 간섭계", sub: "파장으로 재기",
    body: `
      <p class="lede">앨버트 마이컬슨의 간섭계(1881)는 반투명 거울로 빔 하나를 둘로 나누고, 두 팔을 따라 거울로 보낸 뒤, 검출기에서 다시 합칩니다.</p>
      <p>거울 하나를 <i>d</i>만큼 움직이면 그 빔의 왕복 거리가 2<i>d</i>만큼 길어집니다. 2<i>d</i>가 한 파장만큼 커질 때마다 검출기는 밝고 어두운 한 주기, 즉 무늬 하나를 지납니다.</p>
      <div class="eq">${tex(String.raw`2d = N\lambda`)}</div>
      <p>헬륨-네온 빛(${M.MICH.lam} nm)의 무늬를 ${M.MICH.N}개 세었다면 거울이 움직인 거리는 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`d = \frac{${M.MICH.N} \times ${M.MICH.lam}\ \text{nm}}{2} = ${M.MICH_D.toFixed(4)}\ \text{mm}`)}</div>
      <p>그림에서 거울은 ${M.MF.hi} 파장(훨씬 크게 그려짐)을 움직였다가 돌아오고, 검출기의 밝기는 각 방향으로 ${2 * M.MF.hi}번 오르내립니다.</p>
      <p>마이컬슨과 몰리는 1887년에 이것으로 빛을 나르는 에테르 속에서 지구의 운동을 찾으려 했지만 발견하지 못했습니다. 같은 구조에 팔 길이를 ${M.LIGO.arm} km로 한 것이 LIGO이며, 2015년에 중력파를 처음 검출했습니다. 약 10<sup>−21</sup>의 변형률을 가진 파동이 지나가면 팔 길이가 약 ${(M.LIGO_DL / 1e-18).toFixed(0)} × 10<sup>−18</sup> m 변하는데, 이는 양성자 너비의 약 1/400입니다.</p>
    `,
    cam: { target: [ST.michelson + 0.4, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'mirror2', look: {}, scene: 'michelson',
    fig: "마이컬슨 간섭계",
  },
  {
    kicker: '5.5', title: "뉴턴 링", sub: "렌즈 자체의 반사로 렌즈 검사하기",
    body: `
      <p class="lede">완만하게 휜 렌즈를 평평한 유리판 위에 올려 둡니다. 둘 사이에는 공기 쐐기가 있으며, 중심에서는 두께가 0이고 바깥으로 갈수록 <i>t</i> = <i>r</i>²/2<i>R</i>로 두꺼워집니다. 여기서 <i>R</i>은 렌즈 면의 반지름입니다.</p>
      <p>빛은 렌즈의 아랫면과 유리판의 윗면에서 반사합니다. 두 번째 반사(공기에서 유리로)는 위상이 뒤집히고, 첫 번째는 뒤집히지 않습니다. 따라서 추가 경로 2<i>t</i>가 파장의 정수배인 곳에서 둘이 상쇄되며, 중심도 여기에 해당해 어둡습니다. 어두운 고리는 다음 위치에 있습니다.</p>
      <div class="eq">${tex(String.raw`2t = m\lambda \quad\Rightarrow\quad r_m = \sqrt{m\lambda R}`)}</div>
      <p>나트륨 빛(${M.NR.lam} nm)과 <i>R</i> = ${M.NR.R.toFixed(2)} m일 때, 처음 세 어두운 고리의 반지름은 ${[1, 2, 3].map(m => M.ringR(m).toFixed(3)).join(', ')} mm입니다. <i>r</i>은 √<i>m</i>에 비례해서만 커지므로 고리는 바깥으로 갈수록 촘촘해지고, √λ에 따라 커집니다. 그림에서 파장은 ${M.NR.lo} nm에서 ${M.NR.hi} nm로 변하고 고리가 숨 쉬듯 움직입니다.</p>
      <p>뉴턴은 빛이 파동임을 받아들이지 않은 채 <i>광학</i>(Opticks, 1704)에서 이 고리를 설명했습니다. 광학 기술자들은 지금도 이 효과를 씁니다. 알맞은 모양의 기준면 위에 렌즈를 놓았을 때 렌즈가 좋으면 고른 고리가 몇 개 보이거나 아예 보이지 않고, 그렇지 않은 곳에서는 한쪽으로 치우친 고리가 보입니다.</p>
    `,
    cam: { target: [ST.rings, -0.8, 0], az: 0, el: 6, dist: 48 }, lit: 'ringsTop', look: {}, scene: 'rings',
    fig: "뉴턴 링",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
const pi = d => `${(d / Math.PI).toFixed(2)}π`;
export const PLATES = {
  wave1: { text: "파동 하나, 진폭 1.", facts: () => [['amplitude', '1'], ['intensity', 'I₀']] },
  wave2: { text: "진동수와 진폭이 같은 두 번째 파동으로, 위상 δ만큼 옮겨져 있습니다.", facts: s => fx(s, 'superpose', c => [['δ', pi(M.deltaOf(c))]]) },
  sum: { text: "점마다 더한 두 파동. 진폭은 2|cos(δ/2)|이고, 세기는 파동 하나의 4 cos²(δ/2)배입니다.", facts: s => fx(s, 'superpose', c => { const d = M.deltaOf(c); return [['δ', pi(d)], ['amplitude', M.ampOf(d).toFixed(2)], ['intensity', `${M.intensity(d).toFixed(2)} I₀`]]; }) },
  slits: { text: "좁은 슬릿 두 개가 있는 장벽. 하나의 광원에서 온 빛이 둘 다 지나므로 두 슬릿은 결맞은 광원으로 작용합니다.", facts: () => [["d (그려진 값)", `${M.YF.d} λ`]] },
  screen: { text: "스크린과 그 옆에 그린 세기: 두 경로의 차가 파장의 정수배인 곳이 밝습니다.", facts: () => [["L (그려진 값)", `${M.YF.L} λ`], ["간격 ≈ λL/d", `${M.YF_DY} λ`]] },
  waves: { text: "한 파장 간격의 마루: 왼쪽에서 오는 평면파와 각 슬릿에서 퍼지는 반원. 마루와 마루가 만나는 곳이 밝습니다.", facts: () => [] },
  paths: { text: "스크린 위 한 점으로 가는 두 경로. 파장 단위로 나타낸 둘의 차 Δ가 그 점의 밝기를 정합니다.", facts: s => fx(s, 'young', c => { const y = M.probeY(c); return [['height', `${y.toFixed(2)} λ`], ['Δ', `${Math.abs(M.pathDiff(y)).toFixed(2)} λ`], ['brightness', `${(M.youngI(y) * 100).toFixed(0)}%`]]; }) },
  coatGlass: { text: `굴절률 ${M.N_GLASS}인 유리. 코팅하지 않으면 수직 입사에서 빛의 ${pct(M.R_BARE)}을 반사합니다.`, facts: () => [['n', `${M.N_GLASS}`]] },
  coat: { text: `공기와 유리 사이의 굴절률 ${M.N_MGF2}인 플루오린화 마그네슘 코팅.`, facts: s => fx(s, 'film', c => [['t', `${M.filmT(c).toFixed(0)} nm`], ["550 nm에서 1/4 파장", `${M.AR_T.toFixed(1)} nm`]]) },
  coatIn: { text: "거의 수직으로 내려오는 빛(반사 광선을 구별할 수 있도록 기울여 그림).", facts: () => [] },
  coatRefl: { text: "코팅 윗면에서의 반사(빨강)와 그 아래 유리에서의 반사(파랑). 둘 다 위상이 뒤집히고, 파랑은 2nt만큼 더 갑니다.", facts: s => fx(s, 'film', c => { const th = M.filmT(c); return [['2nt', `${(2 * M.N_MGF2 * th).toFixed(0)} nm`], ["가장 잘 상쇄되는 곳", `${M.filmMin(th).toFixed(0)} nm`]]; }) },
  coatPlot: { text: "가시광선 스펙트럼 전체에 걸친 코팅 표면의 반사율과 코팅하지 않은 유리(회색 선).", facts: s => fx(s, 'film', c => { const th = M.filmT(c), lm = M.filmMin(th); return [["최소인 곳", `${lm.toFixed(0)} nm`], ["550 nm에서의 R", pct(M.filmR(th, 550))]]; }) },
  splitter: { text: "45°로 놓인 반투명 거울: 빛의 절반은 통과시키고 절반은 반사합니다.", facts: () => [] },
  mirror1: { text: "한쪽 팔 끝에 있는 고정 거울.", facts: () => [] },
  mirror2: { text: "움직이는 거울. λ/2 움직일 때마다 왕복 경로가 λ 늘어나고 무늬가 검출기를 하나 지나갑니다.", facts: s => fx(s, 'michelson', c => { const d = M.michD(c); return [['moved', `${d.toFixed(2)} λ`], ["지나간 무늬", (2 * d).toFixed(2)]]; }) },
  laser: { text: `헬륨-네온 레이저, ${M.MICH.lam} nm: 두 팔의 길이 차보다 훨씬 멀리까지 결맞습니다.`, facts: () => [['λ', `${M.MICH.lam} nm`]] },
  detector: { text: "두 빔이 다시 합쳐지는 검출기. 밝기는 cos²(2πd/λ)입니다.", facts: s => fx(s, 'michelson', c => [['brightness', `${(M.michI(M.michD(c)) * 100).toFixed(0)}%`]]) },
  beams: { text: "두 팔로 나뉘었다가 다시 합쳐지는 레이저 빔.", facts: () => [] },
  ringsTop: { text: "위에서 본 반사광의 고리. 렌즈가 유리판에 닿는 중심은 어둡습니다.", facts: s => fx(s, 'rings', c => { const l = M.ringLam(c); return [['λ', `${l.toFixed(0)} nm`], ['r₁', `${M.ringR(1, l).toFixed(3)} mm`], ['r₂', `${M.ringR(2, l).toFixed(3)} mm`]]; }) },
  ringsPlot: { text: "지름을 따라 본 반사광의 밝기: sin²(2πt/λ). 간격이 λ/2의 배수인 곳마다 0입니다.", facts: () => [] },
  gapPlot: { text: `반지름 ${M.NR.R.toFixed(2)} m인 렌즈 면 아래 공기 틈의 두께: t = r²/2R. 고리가 있는 곳에서는 수백 나노미터입니다.`, facts: () => [["r = 1 mm에서의 t", `${M.gap(1).toFixed(0)} nm`]] },
};
