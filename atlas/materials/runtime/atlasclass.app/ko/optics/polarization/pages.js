// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = M.fresnel(M.TH_B);

export const PAGES = [
  {
    kicker: "7장", title: "편광", sub: "빛이 흔들리는 방향",
    body: `
      <p class="lede">빛은 횡파입니다. 전기장은 진행 방향에 수직으로 진동합니다. 어느 방향으로 진동하는지가 편광이며, 눈에는 보이지 않지만 선글라스에서 모든 LCD 화면까지 기술 곳곳에 쓰입니다.</p>
      <p>그림에서는 사방으로 진동하는 비편광이 편광판 두 개를 만납니다. 첫 번째는 그중 절반을 통과시키며, 이제 한 방향으로만 진동합니다. θ만큼 돌린 두 번째는 그 빛의 cos² θ만큼을 통과시키고, 90°에서는 아무것도 지나지 못합니다.</p>
      <p>이 단원은 편광 상태에 이름을 붙인 뒤, 빛이 어떻게 편광되는지 따라갑니다. 편광판을 지날 때, 브루스터 각에서 반사될 때, 한 방향을 느리게 하는 결정 속에서, 그리고 하늘에서 산란될 때입니다.</p>
    `,
    cam: { target: [ST.malus, -1.2, 0], az: 28, el: 14, dist: 40 }, lit: 'after', look: {}, scene: 'malus',
    fig: "두 편광판을 지나는 빛",
  },
  {
    kicker: '7.1', title: "편광 상태", sub: "직선, 원, 타원",
    body: `
      <p class="lede">빛줄기를 가로지르는 어떤 전기장이든 <i>y</i> 성분과 <i>z</i> 성분의 합입니다. 각 성분은 빛의 진동수로 진동하며, 중요한 것은 한쪽이 다른 쪽보다 얼마나 뒤처지는지, 곧 위상 φ입니다.</p>
      <div class="eq">${tex(String.raw`E_y = E\cos(kx-\omega t), \quad E_z = E\cos(kx-\omega t-\varphi)`)}</div>
      <ul>
        <li><b>φ = 0 또는 π:</b> 두 성분이 함께 오르내리고 전기장은 한 직선을 따라 앞뒤로 진동합니다. 이것이 <b>직선</b> 편광이며, 여기서는 ±45°입니다.</li>
        <li>두 성분이 같고 <b>φ = ±π/2</b>: 한쪽이 최대일 때 다른 쪽은 0이고, 전기장은 일정한 길이로 돕니다. 이것이 <b>원</b> 편광이며, 끝점이 빛줄기를 따라 나선을 그립니다.</li>
        <li>그 밖의 경우: 일반적인 경우인 <b>타원</b> 편광입니다.</li>
      </ul>
      <p>그림에서 φ가 한 바퀴 돌며 오른쪽의 끝에서 본 모습이 세 가지를 모두 차례로 지납니다. 태양이나 전구의 빛은 <b>비편광</b>입니다. 방향이 따라갈 수 없을 만큼 빠르게 무작위로 바뀌므로 평균적으로 선호하는 방향이 없습니다.</p>
    `,
    cam: { target: [ST.states + 2, 0, 0], az: 22, el: 18, dist: 48 }, lit: 'eField', look: {}, scene: 'states',
    fig: "빛줄기를 따른 전기장",
  },
  {
    kicker: '7.2', title: "편광판과 말뤼스의 법칙", sub: "I = I₀ cos² θ",
    body: `
      <p class="lede">편광판은 투과축 방향의 전기장 성분을 통과시키고 나머지는 흡수합니다. 에드윈 랜드의 플라스틱 편광판(1929년부터)은 한 방향으로 정렬한 긴 분자로 이 일을 합니다.</p>
      <p>투과축과 θ의 각을 이루는 직선 편광은 <i>E</i> cos θ 성분을 유지하고, 세기는 전기장의 제곱에 비례하므로</p>
      <div class="eq">${tex(String.raw`I = I_0\cos^{2}\theta`)}</div>
      <p>이것이 말뤼스의 법칙입니다(에티엔루이 말뤼스, 1809). 모든 방향에 걸쳐 평균하면 비편광은 첫 편광판에서 정확히 절반을 잃습니다. cos² θ의 평균이 ½이기 때문입니다.</p>
      <p>90°로 놓인 두 편광판은 아무것도 통과시키지 않습니다. 그 사이에 45°로 세 번째를 끼워 넣으면 빛이 다시 지나갑니다. ½ × cos² 45° × cos² 45° = ${M.THREE_POL.toFixed(3)}로, 원래의 팔분의 일입니다. 편광판은 막기만 하는 것이 아니라 새로운 방향을 정합니다. LCD 화면이 이렇게 작동합니다. 교차한 편광판 사이의 액정이 화소마다 빛의 방향을 돌리거나 돌리지 않습니다.</p>
    `,
    cam: { target: [ST.malus, -1.2, 0], az: 28, el: 14, dist: 40 }, lit: 'malusPlot', look: {}, scene: 'malus',
    fig: "말뤼스의 법칙",
  },
  {
    kicker: '7.3', title: "반사에 의한 편광", sub: "브루스터 각",
    body: `
      <p class="lede">유리나 물에서 반사하는 빛은 두 성분에 대해 다르게 반사합니다. 입사면에 수직인 전기장인 <b>s</b>와 입사면 안에 있는 전기장인 <b>p</b>입니다.</p>
      <p>한 각도에서는 p 성분이 전혀 반사하지 않아 반사광이 순수한 s 편광이 됩니다. 데이비드 브루스터가 1815년에 이를 발견했습니다.</p>
      <div class="eq">${tex(String.raw`\tan\theta_B = \frac{n_2}{n_1}`)}</div>
      <p>유리(<i>n</i> = ${M.BR.n2.toFixed(2)})에서는 θ<sub>B</sub> = ${M.TH_B.toFixed(1)}°이고, 물에서는 ${M.TH_B_WATER.toFixed(1)}°입니다. 이 각도에서 반사 광선과 굴절 광선은 정확히 90°를 이룹니다. 유리 속의 p 전기장은 반사 방향으로 곧장 복사해야 하는데 진동하는 전하는 그렇게 할 수 없습니다.</p>
      <p>그림에서 각은 ${M.BR.lo}°에서 ${M.BR.hi}°까지 변합니다. 정면에서는 두 성분이 모두 ${(M.R0 * 100).toFixed(0)}% 반사하고, θ<sub>B</sub>에서 p는 0이 되고 s는 ${(f.Rs * 100).toFixed(1)}%입니다. 도로나 호수에서 오는 눈부심은 이런 이유로 대부분 수평으로 편광되어 있으며, 그래서 편광 선글라스의 투과축은 수직입니다.</p>
    `,
    cam: { target: [ST.brewster - 3.5, -3.4, 0], az: 0, el: 6, dist: 40 }, lit: 'reflected', look: {}, scene: 'brewster',
    fig: "브루스터 각",
  },
  {
    kicker: '7.4', title: "복굴절과 파장판", sub: "한 방향이 다른 방향보다 느리다",
    body: `
      <p class="lede">어떤 결정에서는 한 축을 따라 편광된 빛이 다른 축을 따라서보다 느리게 나아갑니다. 이 결정에는 두 개의 굴절률이 있습니다. 방해석의 값은 ${M.CC.no.toFixed(3)}과 ${M.CC.ne.toFixed(3)}로 매우 달라서, 방해석 덩어리로 보면 무엇이든 상이 두 개로 보입니다.</p>
      <p>두 축이 모두 빛줄기를 가로지르게 잘라낸 얇은 판은 느린 성분이 다음 위상만큼 뒤처지게 합니다.</p>
      <div class="eq">${tex(String.raw`\Gamma = \frac{2\pi\,\Delta n\, t}{\lambda}`)}</div>
      <p>축과 45°로 편광된 빛을 보내 두 성분이 같게 합니다. <b>1/4 파장판</b>(Γ = π/2)은 이것을 원형으로 바꾸고, <b>1/2 파장판</b>(Γ = π)은 다시 직선으로 바꾸되 다른 쪽 대각선으로 뒤집습니다. 그림에서 Γ는 0에서 π까지 변했다가 돌아옵니다.</p>
      <p>석영은 Δ<i>n</i> = ${(M.QZ.ne - M.QZ.no).toFixed(4)}만큼만 다르므로 나트륨 빛(${M.QZ.lam} nm)용 1/4 파장판의 두께는 ${M.QUARTER.toFixed(1)} µm입니다. 방해석이라면 ${M.QUARTER_CALCITE.toFixed(2)} µm로 너무 얇아서 만들 수 없습니다. 원 편광은 많은 3D 영화 안경이 두 눈에 서로 다른 영상을 보내는 방법입니다.</p>
    `,
    cam: { target: [ST.plate + 3, 0, 0], az: 22, el: 18, dist: 50 }, lit: 'outLight', look: {}, scene: 'plate',
    fig: "파장판",
  },
  {
    kicker: '7.5', title: "산란에 의한 편광", sub: "파란 하늘, 붉은 노을",
    body: `
      <p class="lede">햇빛은 공기 분자마다 전자를 그 전기장 방향으로 흔듭니다. 흔들리는 전하는 자기 운동선 방향을 제외한 모든 방향으로 복사합니다.</p>
      <p>분자는 파장보다 훨씬 작으므로 1/λ⁴에 비례해 산란합니다(레일리 경, 1871). 450 nm의 파란빛은 700 nm의 빨간빛보다 ${M.BLUE_RED.toFixed(2)}배 강하게 산란하여 하늘이 파랗게 빛납니다. (햇빛에는 보라색이 적고 우리 눈도 보라색에 덜 민감하므로, 하늘은 보라색이 아닙니다.) 해 질 녘에는 빛이 아주 많은 공기를 지나므로 파란빛 대부분이 도중에 산란되어 나가고 붉은빛이 남습니다.</p>
      <p>해에서 90° 떨어진 하늘을 보세요. 눈에 닿는 빛은 시선에 수직인 흔들림에서만 나올 수 있으므로 강하게 편광되어 있습니다. 그림에서 곧장 위로 산란된 빛은 <i>z</i> 방향으로만 진동합니다. 그곳을 보면서 편광 선글라스를 돌리면 하늘이 어두워집니다. 꿀벌은 이 무늬를 읽어서 길을 찾습니다.</p>
    `,
    cam: { target: [ST.scatter - 3, -0.8, 0], az: 22, el: 14, dist: 44 }, lit: 'scatterUp', look: {}, scene: 'scatter',
    fig: "레일리 산란",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
const deg = x => `${x.toFixed(1)}°`;
const pct = x => `${(x * 100).toFixed(1)}%`;
export const PLATES = {
  eY: { text: "빛줄기를 따라 코사인 파동인 전기장의 y 성분.", facts: () => [] },
  eZ: { text: "z 성분. 같은 파동이 위상 φ만큼 뒤로 옮겨져 있습니다.", facts: s => fx(s, 'states', c => [['φ', `${(M.phiOf(c) / Math.PI).toFixed(2)}π`]]) },
  eField: { text: "빛줄기를 따른 각 점의 전체 전기장: y와 z 성분을 화살표로 더한 것.", facts: s => fx(s, 'states', c => [['state', M.stateName(M.phiOf(c))]]) },
  endOn: { text: "끝에서 본 빛줄기: 한 주기 동안 전기장 끝이 그리는 경로. 직선, 원, 또는 타원.", facts: s => fx(s, 'states', c => [['state', M.stateName(M.phiOf(c))]]) },
  unpol: { text: "비편광: 전기장이 무작위로 방향을 바꾸며 진동합니다.", facts: () => [['intensity', 'I₀']] },
  pol1: { text: "첫 번째 편광판, 투과축은 수직입니다. 비편광의 절반을 통과시킵니다.", facts: () => [['passes', "½ I₀"]] },
  between: { text: "편광판 사이의 빛: 첫 번째 축을 따라 직선 편광되어 있습니다.", facts: () => [['intensity', "½ I₀"]] },
  pol2: { text: "두 번째 편광판(검광판)은 첫 번째에서 θ만큼 돌아가 있습니다.", facts: s => fx(s, 'malus', c => [['θ', deg(M.malusAngle(c))]]) },
  after: { text: "둘을 모두 지난 빛: 두 번째 축을 따라 편광되고 세기는 ½ I₀ cos² θ입니다.", facts: s => fx(s, 'malus', c => [['intensity', `${(0.5 * M.malus(M.malusAngle(c))).toFixed(3)} I₀`]]) },
  malusPlot: { text: "말뤼스의 법칙: 두 편광판을 지난 세기와 둘 사이의 각의 관계.", facts: s => fx(s, 'malus', c => [['θ', deg(M.malusAngle(c))], ["cos² θ", M.malus(M.malusAngle(c)).toFixed(3)]]) },
  glass: { text: `유리, n = ${M.BR.n2.toFixed(2)}.`, facts: () => [["브루스터 각", deg(M.TH_B)]] },
  incident: { text: "비편광이 도착합니다: s(종이 면에 수직)와 p(종이 면 안) 성분이 같습니다.", facts: s => fx(s, 'brewster', c => [['θ', deg(M.brTheta(c))]]) },
  reflected: { text: "반사광. p 성분은 브루스터 각에서 사라져 순수한 s 편광이 됩니다.", facts: s => fx(s, 'brewster', c => { const r = M.fresnel(M.brTheta(c)); return [["s 반사", pct(r.Rs)], ["p 반사", pct(r.Rp)]]; }) },
  refracted: { text: "유리로 들어가는 빛. 스넬의 법칙에 따라 법선 쪽으로 꺾입니다.", facts: s => fx(s, 'brewster', c => [["굴절각", deg(M.snellT(M.brTheta(c)))]]) },
  fresnelPlot: { text: "각도마다 공기에서 유리로 반사되는 s와 p 빛의 비율(프레넬 방정식). p 곡선은 브루스터 각에서 0에 닿습니다.", facts: () => [['head-on', pct(M.R0)], ["p가 0인 곳", deg(M.TH_B)]] },
  plate: { text: "파장판: 두 축이 빛줄기를 가로지르는 복굴절 결정의 얇은 조각.", facts: s => fx(s, 'plate', c => [['Γ', `${(M.gammaOf(c) / (2 * Math.PI)).toFixed(3)} λ`], ["석영 두께", `${M.thickOf(M.gammaOf(c)).toFixed(1)} µm`]]) },
  axes: { text: "빠른 축(빨강)과 느린 축(파랑). 느린 축을 따라 편광된 빛이 뒤처집니다.", facts: () => [["석영, 빠름", `n = ${M.QZ.no}`], ["석영, 느림", `n = ${M.QZ.ne}`]] },
  inLight: { text: "축과 45°로 직선 편광되어 도착하는 빛.", facts: () => [] },
  outLight: { text: "나가는 빛: 느린 성분이 Γ만큼 지연됩니다.", facts: s => fx(s, 'plate', c => [['Γ', `${(M.gammaOf(c) / (2 * Math.PI)).toFixed(3)} λ`]]) },
  exitEnd: { text: "끝에서 본 나가는 빛: Γ = 0에서는 직선, 1/4 파장에서는 원, 1/2 파장에서는 다른 쪽 대각선.", facts: () => [["1/4 파장 석영", `${M.QUARTER.toFixed(1)} µm`]] },
  sunlight: { text: "비편광 햇빛: 전기장이 y와 z 방향으로 같은 양씩 있습니다.", facts: () => [] },
  molecule: { text: "공기 분자는 파장보다 약 천 배 작습니다. 전자가 전기장과 함께 진동하며 복사합니다.", facts: () => [] },
  scatterUp: { text: "곧장 위로 산란된 빛. y 진동은 자기 선 방향으로 복사할 수 없으므로 z 성분만 이쪽으로 옵니다: 편광됩니다.", facts: () => [] },
  forward: { text: "계속 나아가는 빛줄기. 파란빛 일부가 산란되어 나갔습니다.", facts: () => [] },
  scatterPlot: { text: "700 nm 빨간빛과 비교한 파장에 따른 레일리 산란.", facts: s => fx(s, 'scatter', c => [['λ', `${M.lamOf(c).toFixed(0)} nm`], ['relative', `${M.rayleighRel(M.lamOf(c)).toFixed(2)}×`]]) },
};
