// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const MV = M.MEV;

export const PAGES = [
  {
    kicker: "3장", title: "상대론적 에너지", sub: "운동량, E = mc², 입자 반응",
    body: `
      <p class="lede">좌표계에 따라 공간과 시간이 달라진다면 운동량과 에너지도 달라져야 합니다. 그렇지 않으면 운동량 보존이 한 좌표계에서는 성립하고 다른 좌표계에서는 깨집니다. 이 수정은 일상적인 속력에서는 아주 작고 <i>c</i> 근처에서는 엄청나게 큽니다.</p>
      <p>그 중심은 그림의 직각삼각형입니다. 한 변은 입자의 정지 에너지 <i>mc</i><sup>2</sup>로, 절대 변하지 않습니다. 다른 한 변은 운동량에 <i>c</i>를 곱한 값으로, 속력이 빨라질수록 커집니다. 빗변은 전체 에너지 <i>E</i>입니다. 질량이 없는 광자는 이 삼각형이 납작하게 눌린 것입니다. <i>E</i> = <i>pc</i>입니다.</p>
      <p>여기에서 질량 속에 갇힌 에너지, 원자핵 같은 결합계에서 사라진 질량, 그리고 모든 입자 붕괴와 충돌의 계산이 나옵니다.</p>
    `,
    cam: { target: [ST.triangle - 0.8, -0.8, 0], az: 0, el: 4, dist: 32 }, lit: 'total', look: {}, scene: 'triangle',
    fig: "E² = (pc)² + (mc²)²",
  },
  {
    kicker: '3.1', title: "상대론적 운동량", sub: "p = γmv",
    body: `
      <p class="lede">속도에 대한 로런츠 변환을 쓰면, 뉴턴의 운동량 <i>mv</i>는 서로 다른 좌표계에서 본 충돌에서 보존되지 않습니다. 모든 좌표계에서 보존되는 양은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\vec p = \gamma m \vec v = \frac{m\vec v}{\sqrt{1 - v^2/c^2}}`)}</div>
      <p>여기서 <i>m</i>은 입자의 질량이며, 모든 좌표계에서 같습니다. 낮은 속력에서는 γ ≈ 1이므로 뉴턴의 <i>mv</i>와 같습니다. <i>c</i> 근처에서는 속력이 <i>c</i>보다 작게 유지되는 동안에도 운동량은 한없이 커집니다.</p>
      <p><b>예제.</b> ${M.EX1.beta}<i>c</i>로 움직이는 전자는 γ = ${f(M.EX1_RATIO, 2)}이므로, 운동량은 뉴턴 값의 ${f(M.EX1_RATIO, 2)}배입니다.</p>
      <div class="eq">${tex(String.raw`p = (${M.EX1_RATIO.toFixed(2)})(9.109\times 10^{-31})(${M.EX1.beta})(${(M.C / 1e8).toFixed(3)}\times 10^{8}) = ${ts(M.EX1_P)}\ \text{kg}\cdot\text{m/s}`)}</div>
      <p>뉴턴의 제2법칙은 <i>F</i> = <i>dp</i>/<i>dt</i>로 살아남습니다. 일정한 힘은 <i>p</i>를 일정하게 늘리지만, 운동량이 같은 양만큼 늘어날 때마다 속력은 점점 덜 늘어납니다. 오른쪽 그래프에서는 정지 상태에서 일정한 힘이 작용합니다. 뉴턴의 속력은 <i>c</i>를 넘지만, 실제 속력은 거기에 다가가기만 하고 도달하지 못합니다. 그래서 질량이 있는 어떤 입자도 빛의 속력까지 밀어붙일 수 없습니다.</p>
    `,
    cam: { target: [ST.momentum - 0.2, -0.6, 0], az: 0, el: 4, dist: 38 }, lit: 'prel', look: {}, scene: 'momentum',
    fig: "운동량은 한없이 커지지만, 속력은 c보다 작다",
  },
  {
    kicker: '3.2', title: "에너지와 질량", sub: "E = γmc², 그리고 정지 에너지 mc²",
    body: `
      <p class="lede">정지 상태에서 입자를 가속하는 데 한 일은, <i>F</i> = <i>dp</i>/<i>dt</i>와 <i>p</i> = γ<i>mv</i>를 쓰면 입자의 운동 에너지가 됩니다.</p>
      <div class="eq">${tex(String.raw`K = (\gamma - 1)\,mc^2`)}</div>
      <p>이를 <i>K</i> = γ<i>mc</i><sup>2</sup> − <i>mc</i><sup>2</sup>로 나누어 볼 수 있습니다. <b>전체 에너지</b> <i>E</i> = γ<i>mc</i><sup>2</sup>에서, 입자가 정지해 있어도 가지고 있는 <b>정지 에너지</b> <i>E</i><sub>0</sub> = <i>mc</i><sup>2</sup>을 뺀 것입니다. 낮은 속력에서는 (γ − 1)<i>mc</i><sup>2</sup> ≈ ½<i>mv</i><sup>2</sup>으로 뉴턴의 값과 같고, <i>c</i> 근처에서는 한없이 커집니다.</p>
      <p><b>예제.</b> 전자(<i>mc</i><sup>2</sup> = ${MV.e} MeV)를 정지 상태에서 ${f(M.EX2.K, 2)} MV로 가속하면 <i>K</i> = ${f(M.EX2.K, 2)} MeV를 얻습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\gamma &= 1 + \frac{K}{mc^2} = 1 + \frac{${M.EX2.K.toFixed(2)}}{${MV.e}} = ${M.EX2_G.toFixed(3)} \\ \frac{v}{c} &= \sqrt{1 - 1/\gamma^2} = ${M.EX2_B.toFixed(3)}\end{aligned}`)}</div>
      <p>전체 에너지는 ${f(M.EX2_E, 3)} MeV입니다. 뉴턴의 ½<i>mv</i><sup>2</sup> = <i>K</i>를 쓰면 <i>v</i> = ${f(M.EX2_BCL, 2)}<i>c</i>가 되어 빛보다 빠릅니다.</p>
      <p>정지 에너지는 큽니다. 어떤 물질이든 한 그램이면 <i>mc</i><sup>2</sup> = (10<sup>−3</sup> kg)(${(M.C / 1e8).toFixed(3)} × 10<sup>8</sup> m/s)<sup>2</sup> = ${sci(M.GRAM_J)} J이며, 이는 TNT 약 ${f(M.GRAM_TNT / 1000, 0)}천 톤의 에너지입니다. 입자물리학자들은 질량을 MeV/<i>c</i><sup>2</sup> 단위로 잽니다. 전자는 ${MV.e} MeV/<i>c</i><sup>2</sup>, 양성자는 ${MV.p}입니다.</p>
    `,
    cam: { target: [ST.energy - 1.6, -0.8, 0], az: 0, el: 4, dist: 33 }, lit: 'krel', look: {}, scene: 'energy',
    fig: "v → c일 때 한없이 커지는 운동 에너지",
  },
  {
    kicker: '3.3', title: "에너지와 운동량을 함께", sub: "E² = (pc)² + (mc²)²",
    body: `
      <p class="lede"><i>E</i> = γ<i>mc</i><sup>2</sup>과 <i>p</i> = γ<i>mv</i>에서 <i>v</i>를 소거하면 물리학자들이 가장 많이 쓰는 관계식이 나옵니다.</p>
      <div class="eq">${tex(String.raw`E^2 = (pc)^2 + (mc^2)^2, \qquad \frac{v}{c} = \frac{pc}{E}`)}</div>
      <p>그림의 직각삼각형이 바로 이것입니다. 이 식의 장점은 속력이 필요 없다는 것입니다. 운동량은 자기장 속 궤적의 곡률로, 에너지는 열량계로 잽니다. 운동량은 MeV/<i>c</i> 단위로 나타내므로 <i>pc</i>는 MeV 단위입니다.</p>
      <p><b>예제.</b> 양성자의 운동량이 ${(M.EX3.p / 1000).toFixed(2)} GeV/<i>c</i> = ${M.EX3.p} MeV/<i>c</i>입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}E &= \sqrt{${M.EX3.p}^2 + ${MV.p}^2} = ${M.EX3_E.toFixed(0)}\ \text{MeV} \\ K &= E - mc^2 = ${M.EX3_K.toFixed(0)}\ \text{MeV} \\ v &= \frac{pc}{E}\,c = ${M.EX3_B.toFixed(3)}c\end{aligned}`)}</div>
      <p>광자처럼 질량이 없는 입자는 <i>E</i> = <i>pc</i>이고 <i>v</i>/<i>c</i> = <i>pc</i>/<i>E</i> = 1이므로 반드시 <i>c</i>로 움직입니다. <i>pc</i> ≫ <i>mc</i><sup>2</sup>이면 어떤 입자든 <i>E</i> ≈ <i>pc</i>이고 거의 <i>c</i>로 움직이는데, 이를 <b>초상대론적</b> 입자라고 합니다.</p>
      <p>정지 에너지는 모든 좌표계에서 같습니다. <i>E</i>와 <i>p</i>는 변하지만 <i>E</i><sup>2</sup> − (<i>pc</i>)<sup>2</sup>은 변하지 않으며, 이는 시공간 간격이 변하지 않는 것과 같습니다.</p>
    `,
    cam: { target: [ST.triangle - 0.8, -0.8, 0], az: 0, el: 4, dist: 32 }, lit: 'pc', look: {}, scene: 'triangle',
    fig: "에너지–운동량 삼각형",
  },
  {
    kicker: '3.4', title: "질량과 결합 에너지", sub: "결합계는 부분들의 합보다 가볍다",
    body: `
      <p class="lede">에너지에는 질량이 있습니다. 계의 질량은 그 계 자신의 정지 좌표계에서 전체 에너지를 <i>c</i><sup>2</sup>으로 나눈 것입니다. 부분들이 결합하여 에너지를 내놓으면, 결합된 계의 질량은 떨어져 있던 부분들의 질량보다 작아집니다. 그 차이에 <i>c</i><sup>2</sup>을 곱한 것이 <b>결합 에너지</b>이며, 계를 다시 떼어 놓는 데 필요한 에너지입니다.</p>
      <p><b>예제.</b> 양성자와 중성자가 서로를 붙잡아 중수소의 원자핵인 중양성자를 이루며 감마선을 내놓습니다. MeV/<i>c</i><sup>2</sup> 단위로:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}m_p + m_n &= ${MV.p} + ${MV.n} = ${(MV.p + MV.n).toFixed(3)} \\ m_d &= ${MV.d} \\ E_B &= ${(MV.p + MV.n).toFixed(3)} - ${MV.d} = ${M.D_B.toFixed(3)}\ \text{MeV}\end{aligned}`)}</div>
      <p>질량의 ${f(M.D_FRAC * 100, 2)}%이며, 감마선이 이를 가져갑니다. 중양성자에 ${f(M.D_B, 2)} MeV 이상의 감마선을 쏘면 다시 쪼갤 수 있습니다.</p>
      <p>원자도 마찬가지이지만 너무 작아서 알아챌 수 없습니다. 수소의 결합 에너지 13.6 eV는 질량의 ${sci(M.H_FRAC)}입니다. 원자핵의 결합 에너지는 입자당 약 백만 배 크며, 그래서 핵반응이 화학 반응보다 수백만 배 많은 에너지를 내놓습니다(6장).</p>
    `,
    cam: { target: [ST.binding + 0.6, -0.6, 0], az: 0, el: 4, dist: 30 }, lit: 'massbars', look: {}, scene: 'binding',
    fig: "중양성자는 부분들보다 가볍다",
  },
  {
    kicker: '3.5', title: "입자 붕괴", sub: "에너지와 운동량이 모두 보존된다",
    body: `
      <p class="lede">붕괴나 충돌에서는 전체 에너지(정지 에너지 포함)와 전체 운동량이 모두 보존됩니다. 질량은 보존되지 않습니다. 정지 에너지가 운동 에너지로, 또 그 반대로 바뀔 수 있습니다.</p>
      <p><b>예제.</b> 정지한 양전하 파이온(${MV.pi} MeV/<i>c</i><sup>2</sup>)이 뮤온(${MV.mu} MeV/<i>c</i><sup>2</sup>)과 중성미자(질량이 없다고 봅니다)로 붕괴합니다. 파이온의 운동량은 0이었으므로, 두 입자는 크기가 같고 방향이 반대인 운동량 <i>p</i>로 날아갑니다. 에너지 보존:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}m_\pi c^2 &= \sqrt{(pc)^2 + (m_\mu c^2)^2} + pc \\ pc &= \frac{(m_\pi c^2)^2 - (m_\mu c^2)^2}{2\,m_\pi c^2} = ${M.PI_P.toFixed(1)}\ \text{MeV}\end{aligned}`)}</div>
      <p>뮤온의 에너지는 √(${M.PI_P.toFixed(1)}<sup>2</sup> + ${MV.mu}<sup>2</sup>) = ${M.PI_EMU.toFixed(1)} MeV이므로 운동 에너지는 ${f(M.PI_KMU, 2)} MeV뿐이고, 속력은 <i>pc</i>/<i>E</i> = ${f(M.PI_BMU, 3)}<i>c</i>입니다. 중성미자는 거의 <i>c</i>로 ${M.PI_ENU.toFixed(1)} MeV를 가져갑니다. 사라진 정지 에너지 ${f(M.PI_Q, 1)} MeV는 나눠 갖지만 아주 고르지 않게 나눠 갖습니다. 운동량이 같으므로 가벼운 입자가 에너지 대부분을 가져갑니다.</p>
      <p>정지한 상태에서의 붕괴는 모입자의 정지 에너지가 생성물의 정지 에너지 합 이상일 때만 가능합니다. 같은 계산이 가속기가 새 입자를 만드는 데 필요한 <b>문턱</b> 에너지를 정합니다.</p>
    `,
    cam: { target: [ST.decay + 0.6, 0.3, 0], az: 0, el: 4, dist: 28 }, lit: 'muon', look: {}, scene: 'decay',
    fig: "같은 운동량, 다른 에너지",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  rest: { text: "정지 에너지 mc²: 입자가 자기 정지 좌표계에서 가지는 에너지. 모든 관측자가 같은 값에 동의한다.", facts: () => [['electron', `${MV.e} MeV`], ['proton', `${MV.p} MeV`]] },
  pc: { text: "운동량에 c를 곱한 값. 속력이 c에 가까워지면 한없이 커진다.", facts: s => { const p = M.triP(s.c); return [['p', `${p.toFixed(2)} mc`], ['v', `${(p / Math.hypot(p, 1)).toFixed(3)}c`]]; } },
  total: { text: "전체 에너지 E, 곧 빗변. mc²의 길이를 넘어서는 흐린 부분이 운동 에너지이다.", facts: s => { const p = M.triP(s.c), e = Math.hypot(p, 1); return [['E', `${e.toFixed(3)} mc²`], ['K', `${(e - 1).toFixed(3)} mc²`], ["γ = E/mc²", e.toFixed(3)]]; } },
  photon: { text: "광자는 정지 에너지가 없다: 삼각형에 세로 변이 없고, E = pc가 정확히 성립한다.", facts: () => [['mc²', '0'], ['v', 'c']] },
  prel: { text: "v에 따른 p = γmv. 낮은 속력에서는 뉴턴의 mv와 같고, c를 향해 한없이 커진다.", facts: s => { const b = M.momBeta(s.c); return [['v', `${b.toFixed(2)}c`], ['p', `${M.pRel(b).toFixed(2)} mc`], ['γ', M.gamma(b).toFixed(3)]]; } },
  pcl: { text: "뉴턴의 운동량 mv. v = c에서 mc에 이르고 계속 커진다.", facts: () => [] },
  push: { text: "정지 상태에서 일정한 힘을 받을 때의 속력: v/c = (Ft/mc)/√(1 + (Ft/mc)²). 뉴턴의 직선은 Ft = mc에서 c를 넘는다.", facts: s => { const t = 4 * M.phase(s.c, M.MOM.run) / M.MOM.run; return [['Ft/mc', t.toFixed(2)], ['v', `${M.vOfT(t).toFixed(3)}c`]]; } },
  krel: { text: "v에 따른 K = (γ − 1)mc². 낮은 속력에서는 ½mv²와 같고, c 근처에서 한없이 커진다.", facts: s => { const b = M.eneBeta(s.c); return [['v', `${b.toFixed(2)}c`], ['K', `${M.kRel(b).toFixed(3)} mc²`], ['½mv²', `${M.kCl(b).toFixed(3)} mc²`]]; } },
  kcl: { text: "뉴턴의 ½mv². v = c에서도 ½mc²에 불과하다.", facts: () => [] },
  ebar: { text: "전체 에너지 γmc²를 막대로 나타냄: 정지 에너지(회색) 위에 운동 에너지(빨간색).", facts: s => { const b = M.eneBeta(s.c); return [['E', `${M.gamma(b).toFixed(3)} mc²`], ['K', `${M.kRel(b).toFixed(3)} mc²`]]; } },
  nucleons: { text: "양성자(회색)와 중성자(흰색). 떨어져 정지해 있을 때, 질량은 그냥 더해진다.", facts: () => [["mp + mn", `${(MV.p + MV.n).toFixed(3)} MeV/c²`]] },
  gammaray: { text: "둘이 결합할 때 나오는 감마선. 결합 에너지와 함께 사라진 질량을 가져간다.", facts: () => [['E', `${M.D_B.toFixed(3)} MeV`]] },
  massbars: { text: "1874.5 MeV/c²에서 시작한 결합 전후의 질량. 빨간 조각은 감마선으로 떠난 질량이다.", facts: () => [['before', `${(MV.p + MV.n).toFixed(3)} MeV/c²`], ['deuteron', `${MV.d} MeV/c²`], ["결합 에너지", `${M.D_B.toFixed(3)} MeV`]] },
  pion: { text: "붕괴하려는 정지한 양전하 파이온. 에너지는 있지만 운동량은 없다.", facts: () => [['mπc²', `${MV.pi} MeV`], ['p', '0']] },
  muon: { text: "뮤온. 무거워서 운동량이 속력으로는 별로 이어지지 않는다: 에너지 대부분이 정지 에너지이다.", facts: () => [['p', `${M.PI_P.toFixed(2)} MeV/c`], ['E', `${M.PI_EMU.toFixed(2)} MeV`], ['K', `${M.PI_KMU.toFixed(2)} MeV`], ['v', `${M.PI_BMU.toFixed(3)}c`]] },
  neutrino: { text: "중성미자는 질량이 거의 없다: 뮤온과 같은 운동량, E = pc, 거의 c로 움직인다.", facts: () => [['p', `${M.PI_P.toFixed(2)} MeV/c`], ['E', `${M.PI_ENU.toFixed(2)} MeV`]] },
};
