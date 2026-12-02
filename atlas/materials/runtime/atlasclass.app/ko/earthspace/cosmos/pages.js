// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pct = x => `${Math.round(100 * x)}%`;

export const PAGES = [
  {
    kicker: "2장", title: "빅뱅", sub: "우주가 뜨겁고 밀도가 높은 상태에서 팽창하며 시작되었다는 증거",
    body: `
      <p class="lede">약 ${M.AGE}십억 년 전 우주는 매우 뜨겁고 밀도가 높았으며, 그 뒤로 계속 팽창하며 식어 왔습니다. 이것이 <b>빅뱅 이론</b>이며, 세 가지 주된 증거에 기초합니다.</p>
      <p>첫째, 먼 은하에서 오는 빛은 붉은 쪽으로 늘어나 있고, 은하가 멀수록 더 많이 늘어납니다. 은하들이 서로 멀어지고 있으며 공간이 팽창하고 있다는 뜻입니다. 둘째, 하늘 전체가 마이크로파로 희미하게 빛납니다. 초기 우주의 열이 식고 남은 것입니다. 셋째, 가장 오래된 별과 가스는 거의 전부 수소와 헬륨이며, 그 비율은 뜨거운 초기 우주가 만들어 냈을 비율과 같습니다.</p>
      <p>그림은 첫 번째 증거를 보여 줍니다. 서로 멀어지는 은하의 판입니다. 아무 은하나 하나를 고향(빨강)으로 고르면, 다른 모든 은하가 그로부터 멀어지고, 멀수록 더 빠르게 멀어집니다.</p>`,
    cam: { target: [ST.expand, 0, 0], az: 0, el: 52, dist: 30 }, lit: 'home', look: {}, scene: 'expand',
    fig: "팽창하는 우주",
  },
  {
    kicker: '2.1', title: "먼 은하에서 온 빛", sub: "스펙트럼과 스펙트럼선이 얼마나 이동했는가",
    body: `
      <p class="lede">별빛을 스펙트럼으로 펼치면 원자가 특정 파장을 흡수한 자리에 어두운 선이 가로지릅니다. 원소마다 바코드처럼 고유한 무늬가 있어, 이 선들로 별이나 은하가 무엇으로 이루어졌는지 알 수 있습니다.</p>
      <p><b>그림.</b> 위쪽 띠는 실험실의 수소로, 선이 정지 파장에 있습니다. Hα는 ${M.LINES[0][1]} nm, Hβ는 ${M.LINES[1][1]} nm 등입니다. 아래쪽 띠는 은하입니다. 무늬가 같으므로 같은 수소이지만, 모든 선이 더 긴 파장에 있습니다. 빛이 붉은 쪽 끝으로 늘어난 것이며, 이를 <b>적색 편이</b>라고 합니다.</p>
      <p>이동량은 다음과 같이 측정합니다.</p>
      <div class="eq">${tex(String.raw`z = \frac{\lambda_{\text{seen}} - \lambda_{\text{rest}}}{\lambda_{\text{rest}}}`)}</div>
      <p>한 은하의 모든 선은 같은 <i>z</i>를 가집니다. 너무 멀지 않은 은하라면 은하가 우리에게서 멀어지는 속도는 약 ${tex.inline(String.raw`v \approx cz`)}입니다.</p>
      <p><b>예</b> (가상의 은하). 실험실에서 ${M.EX.rest} nm인 Hα가 ${M.EX.seen} nm에서 관측됩니다.</p>
      <div class="eq">${tex(String.raw`z = \frac{${M.EX.seen} - ${M.EX.rest}}{${M.EX.rest}} = ${M.EX_Z.toFixed(4)}`)}</div>
      <div class="eq">${tex(String.raw`v \approx ${M.EX_Z.toFixed(4)} \times ${k(M.C_KMS)}\ \text{km/s} \approx ${k(M.EX_V)}\ \text{km/s}`)}</div>
      <p>안드로메다 같은 가까운 은하 몇 개는 청색 편이를 보입니다. 우리 쪽으로 다가오고 있다는 뜻입니다. 그러나 우리 국부 은하군 밖의 거의 모든 은하는 적색 편이를 보입니다.</p>`,
    cam: { target: [ST.spectra - 1.6, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'shift', look: {}, scene: 'spectra',
    fig: "붉은 쪽으로 이동한 스펙트럼",
  },
  {
    kicker: '2.2', title: "허블의 법칙", sub: "은하가 멀수록 더 빠르게 멀어진다",
    body: `
      <p class="lede">1929년 에드윈 허블은 베스토 슬라이퍼가 측정한 적색 편이와 헨리에타 리빗의 변광성 방법으로 얻은 거리를 바탕으로 은하의 속도를 거리에 대해 그렸습니다. 점들은 원점을 지나는 직선을 따라 놓였습니다.</p>
      <div class="eq">${tex(String.raw`v = H_0\, d`)}</div>
      <p>기울기 <i>H</i><sub>0</sub>이 <b>허블 상수</b>입니다. 은하까지의 거리는 메가파섹으로 재며 (1 Mpc ≈ ${(M.MPC_LY / 1e6).toFixed(2)}백만 광년), 오늘날의 측정값은 <i>H</i><sub>0</sub>이 Mpc당 약 ${M.H0_LO}에서 ${M.H0_HI} km/s 사이입니다. 이 단원에서는 ${M.H0}를 사용합니다. (허블 자신의 값은 ${M.H_1929} 근처였습니다. 그의 거리 값이 너무 작았기 때문입니다.)</p>
      <p><b>예.</b> 2.1쪽의 은하는 약 ${k(M.EX_V)} km/s로 멀어지고 있으므로 거리는 약 ${k(M.EX_V)} ÷ ${M.H0} ≈ ${k(M.EX_D)} Mpc, 대략 ${k(M.EX_D * M.MPC_LY / 1e6)}백만 광년입니다.</p>
      <p><b>거꾸로 돌려 보기.</b> 모든 은하가 줄곧 지금의 속도로 움직여 왔다면, 그들이 한곳에 모여 있던 때로부터 지난 시간은 거리를 속도로 나눈 <i>d</i>/<i>v</i> = 1/<i>H</i><sub>0</sub>이며 모든 은하에서 같습니다.</p>
      <div class="eq">${tex(String.raw`\frac{1}{H_0} = \frac{${(M.MPC_KM / 1e19).toFixed(3)} \times 10^{19}\ \text{km}}{${M.H0}\ \text{km/s}} \approx ${F(M.AGE_H)}\ \text{Gyr}`)}</div>
      <p>팽창은 일정하지 않았습니다 (중력이 속도를 늦췄고, 암흑 에너지가 최근 수십억 년 동안 속도를 높였습니다). 그러나 정밀하게 구한 답은 이와 가깝습니다. 약 ${M.AGE}십억 년입니다.</p>`,
    cam: { target: [ST.hubble, 0, 0], az: 0, el: 4, dist: 33 }, lit: 'fit', look: {}, scene: 'hubble',
    fig: "허블의 법칙",
  },
  {
    kicker: '2.3', title: "팽창하는 우주", sub: "중심도 가장자리도 없다: 공간 자체가 늘어난다",
    body: `
      <p class="lede">허블 법칙은 우리가 중심에 있다는 뜻이 아닙니다. 공간 자체가 고르게 팽창한다면 <i>어느</i> 은하에서 보아도 정확히 이렇게 보입니다.</p>
      <p><b>그림.</b> 모든 거리가 두 배가 될 때까지 늘어나는 판 위의 은하 격자입니다. 고향에서 한 칸 떨어져 있던 은하는 두 칸 떨어지게 됩니다. 한 칸 이동한 것입니다. 두 칸 떨어져 있던 은하는 네 칸 떨어지게 됩니다. 같은 시간에 두 칸 이동했으므로 두 배 빠르게 움직인 것입니다. 속도가 거리에 비례하며, 이것이 허블 법칙입니다. 다른 은하를 고향으로 삼아도 화살표는 똑같아 보입니다.</p>
      <p>부풀어 오르는 빵 반죽 속의 건포도나, 불어나는 풍선 위의 점을 떠올려 보세요. 어떤 건포도도 중심이 아니며, 각각은 다른 모든 건포도가 멀어지는 모습을 봅니다.</p>
      <p>적색 편이는 이렇게 늘어나는 공간에서 생깁니다. 팽창하는 공간을 지나는 빛은 공간과 함께 늘어나므로, 오래 이동할수록 파장이 더 길어집니다. 은하 자체와 그 안의 별과 행성은 중력으로 묶여 있어 팽창하지 않습니다.</p>
      <p><b>빅뱅</b>은 공간의 한 점에서 일어난 폭발이 아니었습니다. 약 ${M.AGE}십억 년 전, 모든 공간이 어디서나 동시에 뜨겁고 밀도 높은 상태였던 것입니다.</p>`,
    cam: { target: [ST.expand, 0, 0], az: 0, el: 52, dist: 30 }, lit: 'gals', look: {}, scene: 'expand',
    fig: "모든 은하가 서로 멀어진다",
  },
  {
    kicker: '2.4', title: "우주 배경 복사", sub: "뜨거웠던 초기 우주의 잔광",
    body: `
      <p class="lede">1965년 아노 펜지어스와 로버트 윌슨은 하늘의 모든 방향에서 똑같이 오는 희미한 마이크로파 잡음을 발견했습니다. 몇 해 전에 예측되었던 빅뱅의 남은 열이었습니다. 이것이 <b>우주 배경 복사</b>(CMB)입니다.</p>
      <p><b>어디서 오는가.</b> 처음 ${k(M.REC_YR)}년쯤 동안 우주는 빛을 산란시키는 하전 입자들로 이루어진 빛나는 안개였습니다. 약 ${k(M.T_REC)} K로 식자 전자와 원자핵이 결합해 원자가 되었고, 안개가 걷히며 빛이 자유로워졌습니다. 그 뒤 우주는 약 ${k(Math.round(M.STRETCH / 100) * 100)}배 팽창했고, 그 빛도 함께 늘어났습니다.</p>
      <div class="eq">${tex(String.raw`T_{\text{today}} = \frac{${k(M.T_REC)}\ \text{K}}{${k(Math.round(M.STRETCH / 100) * 100)}} \approx ${M.T_CMB}\ \text{K}`)}</div>
      <p><b>그림</b>은 온도별로 빛나는 물체(<b>흑체</b>)의 스펙트럼을 보여 줍니다. 우주가 식으면 곡선이 빈 법칙 ${tex.inline(String.raw`\lambda_{\text{peak}} = b/T`)}에 따라 더 긴 파장 쪽으로 이동하여, ${k(M.T_REC)} K일 때의 근적외선에서 오늘날의 마이크로파로 바뀌며 최대 파장은 ${M.peakMM(M.T_CMB).toFixed(2)} mm 근처입니다. 1990년 COBE 위성이 CMB의 스펙트럼을 측정했는데, ${M.T_CMB} K 흑체와 거의 완벽하게 일치했습니다.</p>
      <p>CMB는 모든 방향에서 약 ${k(M.RIPPLE)}분의 1 수준까지 같습니다. 이 아주 작은 물결이 훗날 중력이 만든 은하와 은하단의 씨앗입니다.</p>`,
    cam: { target: [ST.cmb, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'today', look: {}, scene: 'cmb',
    fig: "식어 가는 배경 복사",
  },
  {
    kicker: '2.5', title: "최초의 원소", sub: "4분의 3은 수소, 4분의 1은 헬륨",
    body: `
      <p class="lede">처음 몇 분 동안 우주는 양성자와 중성자가 융합할 만큼 뜨거웠지만, 너무 빨리 식어서 약 ${M.BBN.end}분 뒤에는 핵융합이 멈췄습니다. 헬륨보다 무거운 것은 거의 만들어질 시간이 없었습니다.</p>
      <p>원자핵이 살아남을 수 있게 된 약 ${M.BBN.minutes}분 무렵에는 양성자 일곱 개당 중성자가 약 한 개 있었습니다. 거의 모든 중성자가 헬륨-4(양성자 2개와 중성자 2개)에 갇혔습니다. <b>그림</b>에서는 중성자 ${M.NP.n}개와 양성자 ${M.NP.p}개로 시작합니다. 중성자 ${M.NP.n}개가 양성자 ${M.NP.n}개와 함께 헬륨 원자핵 하나가 되고, 양성자 ${M.NP.p - M.NP.n}개는 수소로 남습니다. 질량으로 따지면 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\text{helium} = \frac{4}{${M.NP.n + M.NP.p}} = ${pct(M.HE_MASS).replace('%', '\\%')}, \qquad \text{hydrogen} = ${pct(1 - M.HE_MASS).replace('%', '\\%')}`)}</div>
      <p>질량이 아니라 원자 수로 세면 헬륨 원자핵이 네 배 무거우므로 수소 ${Math.round(1 / M.HE_NUM)}개당 헬륨 약 1개입니다.</p>
      <p><b>증거.</b> 많은 별이 자기만의 원소를 더하기 전에 만들어진 가스 구름과 가장 오래된 별은 질량으로 수소가 약 ${pct(1 - M.OBS_HE)}, 헬륨이 약 ${pct(M.OBS_HE)}이고 리튬이 미량 들어 있습니다. 빅뱅 이론이 예측하는 그대로입니다. 그보다 무거운 모든 것은 나중에 별 속에서 만들어졌습니다 (1단원).</p>
      <p>은하의 적색 편이, 우주 배경 복사, 가장 가벼운 원소들의 양은 모두 같은 역사를 가리킵니다. 약 ${M.AGE}십억 년 전에 뜨겁고 밀도 높은 상태로 시작해 그 뒤로 계속 팽창하며 식어 온 우주입니다.</p>`,
    cam: { target: [ST.abund + 0.2, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'helium', look: {}, scene: 'abund',
    fig: "처음 몇 분",
  },
];

export const PLATES = {
  // 2.1
  lab: { text: "가스가 움직이지 않는 실험실에서 측정한 수소의 가시광선 스펙트럼선, 곧 정지 파장.", facts: () => M.LINES.map(([n, l]) => [n, `${l} nm`]) },
  galaxy: { text: "먼 은하의 빛에 나타난 같은 선으로, 모두 더 길고 더 붉은 파장 쪽으로 이동했습니다.", facts: s => [["관측된 Hα", `${F(M.shifted(M.LINES[0][1], M.zAt(s.c)))} nm`]] },
  shift: { text: "적색 편이 z: 각 선의 파장 변화를 정지 파장으로 나눈 값. 한 은하의 모든 선은 같은 z를 줍니다.", facts: s => { const z = M.zAt(s.c); return [['z', z.toFixed(3)], ["멀어지는 속도 ≈ cz", `${k(z * M.C_KMS)} km/s`]]; } },
  far: { text: "우리에게서 멀어지는 은하. 그 빛은 더 긴 파장으로 늘어나 우리에게 도달합니다.", facts: () => [] },
  // 2.2
  data: { text: "각 점은 은하 하나입니다. 거리(밝기를 아는 별이나 초신성의 밝기로 구함)와 속도(적색 편이로 구함)를 나타냅니다. 가상의 자료입니다.", facts: () => [['galaxies', `${M.SURVEY.length}`]] },
  fit: { text: "원점을 지나는 가장 잘 맞는 직선. 기울기가 허블 상수입니다.", facts: () => [['H₀', `Mpc당 ${M.H0} km/s`], ['1/H₀', `${F(M.AGE_H)}십억 년`]] },
  probe: { text: "직선 위의 은하 하나. 속도는 H₀에 거리를 곱한 값입니다.", facts: s => { const d = M.hubD(s.c); return [['distance', `${k(d)} Mpc`], ['speed', `${k(M.H0 * d)} km/s`]]; } },
  // 2.3
  space: { text: "모든 곳에서 고르게 늘어나는 공간의 2차원 단면.", facts: s => [["거리 ×", F(M.scale(s.c), 2)]] },
  gals: { text: "공간이 늘어나면서 서로 멀어지는 은하들. 각 화살표는 고향에서 은하까지의 거리에 비례합니다.", facts: () => [] },
  home: { text: "고향: 아무 은하나. 어느 은하에서 보아도 나머지 모두가 멀어지며, 멀수록 더 빠릅니다.", facts: () => [] },
  // 2.4
  spectrum: { text: "그때 우주의 온도에서의 흑체 스펙트럼. 더 뜨거울수록 최대 파장이 더 짧습니다.", facts: s => { const T = M.tempAt(s.c); return [['temperature', `${T >= 10 ? k(T) : T.toFixed(2)} K`], ['peak', `${M.peakMM(T) < 0.01 ? `${F(M.peakMM(T) * 1000, 2)} μm` : `${F(M.peakMM(T), 2)} mm`}`]]; } },
  today: { text: "오늘날 측정한 우주 배경 복사: 거의 완벽한 흑체.", facts: () => [['temperature', `${M.T_CMB} K`], ['peak', `${M.peakMM(M.T_CMB).toFixed(2)} mm`]] },
  // 2.5
  particles: { text: "처음 몇 분 동안의 자유 양성자와 중성자. 자유 중성자는 약 15분 만에 붕괴하므로 남은 중성자는 곧 헬륨에 갇혔습니다.", facts: () => [["중성자 : 양성자", `${M.NP.n} : ${M.NP.p}`]] },
  helium: { text: "헬륨-4 원자핵: 양성자 두 개와 중성자 두 개로, 살아남을 만큼 단단히 결합되어 있습니다.", facts: () => [["질량 비율", pct(M.HE_MASS)]] },
  share: { text: "질량 기준으로 나온 혼합 비율로, 가장 오래된 가스와 별에서 관측되는 값과 일치합니다.", facts: () => [['hydrogen', pct(1 - M.HE_MASS)], ['helium', pct(M.HE_MASS)]] },
};
