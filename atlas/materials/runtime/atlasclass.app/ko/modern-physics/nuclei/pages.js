// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const MS = M.MASS;
const lam = Math.LN2 / (M.RA.half * M.YEAR), NRA = M.NA / M.RA.A;

export const PAGES = [
  {
    kicker: "6단원", title: "원자핵", sub: "크기, 결합, 붕괴, 핵분열과 핵융합",
    body: `
      <p class="lede">원자핵은 양성자와 중성자로 이루어져 있으며, 이 둘을 합쳐 <b>핵자</b>라고 부릅니다. 핵자들은 양성자 사이의 전기적 반발력에 맞서 강한 핵력으로 묶여 있습니다. 원자핵은 <sup>A</sup>X로 나타내며, 양성자 수는 <i>Z</i>, 중성자 수는 <i>N</i>, 질량수는 <i>A</i> = <i>Z</i> + <i>N</i>입니다.</p>
      <p>그림은 이 단원을 하나로 묶어 주는 그래프, 곧 <i>A</i>에 따른 핵자당 결합 에너지를 보여 줍니다. 가벼운 원자핵에서는 가파르게 올라가고, 철과 니켈 근처에서 약 8.8 MeV로 최대가 되며, 우라늄 쪽으로 가면서 서서히 내려갑니다. 원자핵은 가능하면 이 곡선의 위쪽으로 움직입니다. 가벼운 핵은 융합하면서, 무거운 핵은 쪼개지면서 에너지를 내놓습니다.</p>
      <p>이어서 원자핵의 크기, 어떤 핵이 붕괴하는 이유, 방사성 붕괴 법칙, 그리고 원자력과 별을 뒷받침하는 수치들을 다룹니다.</p>
    `,
    cam: { target: [ST.binding - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'curve', look: {}, scene: 'binding',
    fig: "핵자당 결합 에너지",
  },
  {
    kicker: '6.1', title: "크기와 밀도", sub: "R = 1.2 fm A^(1/3)",
    body: `
      <p class="lede">러더퍼드의 실험 같은 산란 실험을 더 빠른 입자로 하면 원자핵의 크기를 잴 수 있습니다. 모든 원자핵은 하나의 규칙을 따릅니다.</p>
      <div class="eq">${tex(String.raw`R = R_0A^{1/3}, \qquad R_0 = 1.2\ \text{fm}`)}</div>
      <p>여기서 1 fm = 10<sup>−15</sup> m입니다. 부피는 <i>R</i><sup>3</sup> ∝ <i>A</i>에 비례합니다. 가방에 공을 채워 넣을 때처럼 핵자마다 같은 공간을 차지합니다. 핵물질은 거의 압축되지 않는 액체입니다.</p>
      <p><b>예제.</b> 철-56의 <i>R</i> = 1.2 × 56<sup>1/3</sup> = ${f(M.radius(56), 2)} fm이고, 우라늄-238은 ${f(M.radius(238), 2)} fm입니다. 모든 원자핵의 밀도는 같습니다.</p>
      <div class="eq">${tex(String.raw`\rho = \frac{m_u}{\frac43\pi R_0^3} = \frac{1.66\times10^{-27}\ \text{kg}}{\frac43\pi(1.2\times10^{-15}\ \text{m})^3} = ${ts(M.DENS, 1)}\ \text{kg/m}^3`)}</div>
      <p>이 물질 한 찻숟가락의 무게는 약 십억 톤에 달합니다. 중성자별은 이것으로 이루어져 있습니다.</p>
    `,
    cam: { target: [ST.size - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'u238', look: {}, scene: 'size',
    fig: "같은 축척으로 그린 원자핵 네 개",
  },
  {
    kicker: '6.2', title: "결합 에너지", sub: "핵에너지를 결정하는 곡선",
    body: `
      <p class="lede">원자핵은 따로 떨어진 양성자와 중성자의 질량 합보다 가볍습니다(3장). 그 차이가 결합 에너지입니다. 원자 질량을 쓰면 전자가 상쇄되므로,</p>
      <div class="eq">${tex(String.raw`B = \left(Zm_{\text{H}} + Nm_n - M\right)c^2, \qquad 1\ \text{u} = ${M.U}\ \text{MeV}/c^2`)}</div>
      <p><b>예제.</b> 헬륨-4: 2(${M.MH}) + 2(${M.MN}) − ${MS.He4} = ${f(2 * M.MH + 2 * M.MN - MS.He4, 6)} u이므로 <i>B</i> = ${f(M.HE_B, 1)} MeV, 핵자당으로는 ${f(M.HE_B / 4, 2)} MeV입니다. 이렇게 가벼운 원자핵치고는 이례적으로 단단히 묶여 있습니다.</p>
      <p>핵자당 <i>B</i>/<i>A</i>는 가벼운 원자핵에서 빠르게 올라갑니다. 핵자가 하나 더해질 때마다 결합할 이웃이 더 많아지기 때문입니다. 그리고 니켈-62(${f(M.NI_BA, 3)} MeV)와 철-56(${f(M.FE_BA, 3)} MeV)에서 최대가 됩니다. 그 너머에서는 양성자들의 반발력이 서서히 우세해집니다. 이 반발력은 원자핵 전체에 걸쳐 작용하지만 강한 핵력은 가까운 이웃에만 작용하기 때문이며, 우라늄-238은 ${f(M.perN(92, 238, MS.U238), 2)} MeV까지 내려갑니다.</p>
      <p>이 곡선은 바이츠제커의 공식과 거의 일치합니다. 이 공식은 원자핵을 전하를 띤 액체 방울로 보고, 부피 항에서 표면 항과 쿨롱 반발 항을 빼고, 양성자와 중성자 수가 다를 때의 불이익까지 뺍니다.</p>
    `,
    cam: { target: [ST.binding - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'iron', look: {}, scene: 'binding',
    fig: "철 근처의 봉우리",
  },
  {
    kicker: '6.3', title: "방사성 붕괴", sub: "N = N₀e^(−λt)",
    body: `
      <p class="lede">불안정한 원자핵은 무작위 순간에 붕괴합니다. 나이를 먹지 않으므로, 다음 1초 안에 붕괴할 확률은 일정한 값 λ, 곧 <b>붕괴 상수</b>입니다. 그래서 시료는 지수적으로 줄어들며, <b>반감기</b>마다 절반이 됩니다.</p>
      <div class="eq">${tex(String.raw`N = N_0e^{-\lambda t}, \qquad T_{1/2} = \frac{\ln 2}{\lambda}`)}</div>
      <p>초당 붕괴 횟수인 <b>방사능</b>은 <i>A</i> = λ<i>N</i>이며 베크렐(1 Bq = 1회 붕괴/s)로 잽니다. 같은 반감기로 줄어듭니다.</p>
      <p><b>예제.</b> 라듐-226 한 그램(<i>T</i><sub>½</sub> = ${M.RA.half}년)에는 <i>N</i> = ${sci(NRA)}개의 원자핵이 있고, λ = ln 2/(${M.RA.half} × 3.156 × 10<sup>7</sup> s) = ${sci(lam)} s<sup>−1</sup>입니다.</p>
      <div class="eq">${tex(String.raw`A = \lambda N = ${ts(M.RA_ACT)}\ \text{Bq}`)}</div>
      <p>이는 라듐을 기준으로 정의되었던 단위인 퀴리와 거의 같습니다. <b>탄소 연대 측정</b>은 탄소-14(<i>T</i><sub>½</sub> = ${M.C14.half}년)를 이용합니다. 살아 있는 생물은 일정한 비율을 유지하다가 죽은 뒤부터 붕괴하기 시작합니다. 살아 있을 때 방사능의 1/8인 뼈는 반감기를 세 번 지났으므로 ${M.EX3_T.toLocaleString('en-US')}년 된 것입니다.</p>
    `,
    cam: { target: [ST.decay - 0.4, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'law', look: {}, scene: 'decay',
    fig: "반감기마다 절반이 남는다",
  },
  {
    kicker: '6.4', title: "알파, 베타, 감마", sub: "세 가지 붕괴 방식, 각각의 Q",
    body: `
      <p class="lede">생성물의 질량이 모핵보다 작을 때만 붕괴가 일어날 수 있습니다. 질량 차이가 방출되는 에너지 <i>Q</i>입니다.</p>
      <p><b>알파 붕괴</b>: 무거운 원자핵이 <sup>4</sup>He 원자핵을 내보냅니다. 우라늄-238의 경우,</p>
      <div class="eq">${tex(String.raw`\begin{aligned}{}^{238}\text{U} &\to {}^{234}\text{Th} + \alpha \\ Q &= (${MS.U238} - ${MS.Th234} - ${MS.He4})(${M.U}) = ${M.QA.toFixed(2)}\ \text{MeV}\end{aligned}`)}</div>
      <p>운동량은 같은 크기로 나뉘므로, 가벼운 알파 입자가 에너지 대부분을 가져갑니다. 매번 ${f(M.KA, 2)} MeV이며, 날카로운 선으로 나타납니다.</p>
      <p><b>베타 붕괴</b>: 중성자가 양성자로 바뀌고 전자와 반중성미자가 나옵니다. 탄소-14 → 질소-14는 ${f(M.QB * 1000, 0)} keV를 방출합니다. 생성물이 셋이므로 에너지는 어떤 비율로도 나뉠 수 있어서, 전자는 <i>Q</i>까지 퍼진 에너지로 나옵니다. 1930년 파울리는 이 퍼짐을 보고 눈에 보이지 않는 입자, 곧 중성미자가 나머지를 가져간다는 것을 알았습니다. (β<sup>+</sup> 붕괴는 양성자를 중성자로 바꾸고 양전자를 방출합니다.)</p>
      <p><b>감마 붕괴</b>: 들뜬 상태에 있는 원자핵이 더 낮은 상태로 내려오며 광자를 내놓습니다. 원자와 같지만 에너지는 백만 배입니다. 코발트-60은 베타 붕괴하여 니켈-60이 되며, 이 니켈은 ${M.CO60[0]} MeV와 ${M.CO60[1]} MeV의 감마선을 내놓습니다.</p>
    `,
    cam: { target: [ST.modes, -0.4, 0], az: 0, el: 4, dist: 33 }, lit: 'beta', look: {}, scene: 'modes',
    fig: "알파, 베타, 감마",
  },
  {
    kicker: '6.5', title: "핵분열과 핵융합", sub: "곡선의 양쪽 끝에서 올라가기",
    body: `
      <p class="lede">느린 중성자를 흡수한 우라늄-235 원자핵은 흔들리고 늘어나다가 둘로 쪼개지면서 중성자 두세 개를 내놓습니다. 전형적인 분열 하나는 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}{}^{235}\text{U} + n &\to {}^{141}\text{Ba} + {}^{92}\text{Kr} + 3n \\ Q &= ${M.QF.toFixed(0)}\ \text{MeV}\end{aligned}`)}</div>
      <p>방사성 파편은 붕괴하면서 더 많은 에너지를 내놓아, 핵분열 한 번당 모두 합쳐 약 200 MeV가 됩니다. 1킬로그램당 ${sci(M.FISS_JKG, 1)} J이며, 연소로 얻는 에너지의 수백만 배입니다. 나온 중성자는 더 많은 원자핵을 쪼갤 수 있는데, 이것이 <b>연쇄 반응</b>이며 원자로에서는 이를 제어합니다.</p>
      <p>가벼운 쪽 끝에서는 원자핵이 융합하면서 에너지를 내놓습니다. 지금 건설 중인 핵융합로는 중수소와 삼중수소를 사용합니다.</p>
      <div class="eq">${tex(String.raw`{}^{2}\text{H} + {}^{3}\text{H} \to {}^{4}\text{He} + n, \qquad Q = ${M.QDT.toFixed(1)}\ \text{MeV}`)}</div>
      <p>원자핵끼리 서로 밀어내므로 핵융합은 어렵습니다. 강한 핵력이 미치는 거리 안으로 들어올 만큼 빠르게 충돌해야 하며, 이를 위해 약 100 million 켈빈의 온도가 필요합니다. 태양은 15 million 켈빈에서 터널 효과(양자 효과)를 이용해 천천히 이를 해냅니다. 태양의 양성자–양성자 연쇄 반응은 양성자 네 개를 헬륨-4로 바꾸며 ${f(M.QPP, 1)} MeV를 내놓습니다.</p>
    `,
    cam: { target: [ST.fission + 0.2, 0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'fragments', look: {}, scene: 'fission',
    fig: "우라늄은 쪼개지고, 수소는 융합한다",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const sz = (A, nm) => ({ text: `${nm}, 다른 것들과 같은 축척으로 그림: 양성자는 회색, 중성자는 흰색.`, facts: () => [['A', `${A}`], ['R', `${M.radius(A).toFixed(2)} fm`]] });
export const PLATES = {
  he4: sz(4, 'Helium-4'), c12: sz(12, 'Carbon-12'), fe56: sz(56, 'Iron-56'), u238: sz(238, 'Uranium-238'),
  scalebar: { text: "5 fm 축척 막대. 원자는 약 100,000배 더 크다.", facts: () => [] },
  curve: { text: "안정한 원자핵의 골짜기를 따라 바이츠제커의 공식으로 구한 핵자당 결합 에너지.", facts: s => { const A = M.bcA(s.c); return [['A', A.toFixed(0)], ['B/A', `${M.semf(A).toFixed(2)} MeV`]]; } },
  data: { text: "원자 질량으로 구한 측정값.", facts: () => M.NUC.filter(n => ['⁴He', '⁵⁶Fe', '²³⁸U'].includes(n[0])).map(([nm, Z, A, m]) => [nm, `${M.perN(Z, A, m).toFixed(3)} MeV`]) },
  iron: { text: "곡선의 봉우리, A = 60 근처. 이를 넘어서면 다른 것으로 바뀌어 에너지를 내놓을 수 있는 핵이 없다.", facts: () => [['⁶²Ni', `${M.NI_BA.toFixed(3)} MeV`], ['⁵⁶Fe', `${M.FE_BA.toFixed(3)} MeV`]] },
  arrows: { text: "핵융합은 가파른 왼쪽을 올라가고, 핵분열은 오른쪽에서 곡선의 가운데를 향해 미끄러져 내려간다.", facts: () => [] },
  sample: { text: "방사성 원자핵 144개(파란색). 각각 무작위 순간에 붕괴하며, 회색 점은 이미 붕괴한 것이다.", facts: s => { const t = M.deT(s.c); return [['left', `${M.LIFE.filter(l => l > t).length}`], ['t', `${t.toFixed(2)} T½`]]; } },
  law: { text: "지수 법칙: 반감기가 한 번 지나면 절반, 두 번 지나면 4분의 1, 이런 식으로 줄어든다.", facts: s => { const t = M.deT(s.c); return [["N/N₀ 기댓값", (2 ** -t).toFixed(3)]]; } },
  count: { text: "시료의 실제 개수. 무작위이므로 곡선 주위에서 흔들린다.", facts: s => { const t = M.deT(s.c); return [['N/N₀', (M.LIFE.filter(l => l > t).length / M.DE.n).toFixed(3)]]; } },
  alpha: { text: "알파 붕괴: ⁴He 원자핵이 Q의 거의 전부를 가지고 나간다.", facts: () => [['Q', `${M.QA.toFixed(2)} MeV`], ["Kα", `${M.KA.toFixed(2)} MeV`]] },
  beta: { text: "베타 붕괴: 중성자가 양성자로 바뀌고, 전자와 반중성미자가 에너지를 나눠 갖는다.", facts: () => [['Q', `${(M.QB * 1000).toFixed(0)} keV`]] },
  gammad: { text: "감마 붕괴: 들뜬 원자핵이 광자를 내놓고 바닥 상태로 안정된다.", facts: () => [['γ₁', `${M.CO60[0]} MeV`], ['γ₂', `${M.CO60[1]} MeV`]] },
  spectrum: { text: "탄소-14의 베타 붕괴에서 나오는 전자의 에너지 분포: 0에서 Q까지 연속적이다.", facts: () => [['Q', `${(M.QB * 1000).toFixed(0)} keV`]] },
  uranium: { text: "우라늄-235(실제 235개보다 적은 핵자로 그림).", facts: () => [['Z', '92'], ['N', '143']] },
  neutrons: { text: "중성자: 하나가 흡수되고, 두세 개가 방출된다.", facts: () => [] },
  fragments: { text: "전기적 반발로 서로 밀려난 두 분열 파편: 에너지의 대부분이 이들의 운동 에너지이다.", facts: () => [["Q (즉발)", `${M.QF.toFixed(0)} MeV`], ["붕괴를 포함한 합계", "≈ 200 MeV"]] },
  fusion: { text: "중수소와 삼중수소가 융합하여 헬륨-4와 빠른 중성자가 된다.", facts: () => [['Q', `${M.QDT.toFixed(1)} MeV`], ['neutron', "14.1 MeV"], ['⁴He', "3.5 MeV"]] },
};
