// The chapter, page by page (engineering thermodynamics, chapter 5: the second law): text on the left, and for the
// figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const C = M.CAR, K0 = M.K0;

export const PAGES = [
  {
    kicker: "5장", title: "제2법칙", sub: "열기관, 냉동기, 카르노",
    body: `
      <p class="lede">제1법칙은 에너지가 보존된다고 말합니다. 그러나 과정이 어느 쪽으로 가는지는 말해 주지 않습니다. 뜨거운 커피는 방 안에서 식을 뿐 저절로 다시 데워지지 않습니다. 다시 데워져도 에너지 보존에는 똑같이 어긋나지 않는데도 말입니다. <b>열역학 제2법칙</b>은 어느 쪽으로 가는지, 그리고 어떤 과정이든 유용한 일을 얼마나 줄 수 있는지를 말해 줍니다.</p>
      <p>가장 날카로운 결론은 기관에 관한 것입니다. 발전소의 노는 열 ${M.ENG.QH} MW를 공급합니다. ${M.ENG.W} MW는 일로 나오고, 나머지 ${M.ENG_QL} MW는 강이나 공기에 버려야 합니다. 아무리 영리한 설계도 얼마간 버리는 것을 피할 수 없습니다. 제2법칙에 따르면 저온 열원은 고온 열원만큼 꼭 필요합니다.</p>
      <p>이 단원에서는 기관과 냉동기에 대한 제2법칙을 서술하고, 가역 과정과 실제 과정을 구분하며, 성능의 절대적인 한계를 찾습니다. 두 온도에만 달려 있는 카르노 효율입니다.</p>`,
    cam: { target: [ST.engine - 1.6, 0, 0], az: 0, el: 4, dist: 25 }, lit: 'flows', look: {}, scene: 'engine',
    fig: "열기관",
  },
  {
    kicker: '5.1', title: "열기관과 켈빈-플랑크 서술", sub: "어떤 사이클도 열을 모두 일로 바꾸지 못한다",
    body: `
      <p class="lede"><b>열에너지 저장소</b>는 열을 꺼내거나 더해도 온도가 변하지 않을 만큼 큰 물체입니다. 대기, 호수, 온도를 유지하는 노가 그 예입니다. <b>열기관</b>은 이런 저장소 둘 사이에서 사이클로 작동하는 장치입니다.</p>
      <ol><li><i>T</i><sub>H</sub>의 고온 열원에서 열 <i>Q</i><sub>H</sub>를 받고</li><li>그 일부를 일 <i>W</i><sub>net,out</sub>으로 바꾸고</li><li>나머지 <i>Q</i><sub>L</sub>을 <i>T</i><sub>L</sub>의 저온 열원으로 방출하고</li><li>이를 되풀이합니다.</li></ol>
      <p>한 사이클에서 Δ<i>U</i> = 0이므로 <i>W</i><sub>net,out</sub> = <i>Q</i><sub>H</sub> − <i>Q</i><sub>L</sub>입니다. <b>열효율</b>은 열 중에서 일이 되는 비율입니다.</p>
      <div class="eq">${tex(String.raw`\eta_\text{th} = \frac{W_\text{net,out}}{Q_H} = 1 - \frac{Q_L}{Q_H}`)}</div>
      <p><b>예제.</b> 발전소: η = ${M.ENG.W}/${M.ENG.QH} = ${f(100 * M.ENG_ETA, 0)}%이고, 방출하는 열은 <i>Q</i><sub>L</sub> = ${M.ENG.QH} − ${M.ENG.W} = ${M.ENG_QL} MW입니다.</p>
      <p>기관이 아무것도 방출하지 않을 수 있을까요? 제2법칙의 <b>켈빈-플랑크 서술</b>은 불가능하다고 말합니다. <i>사이클로 작동하면서 하나의 열원에서 열을 받아 알짜 일을 내는 장치는 불가능하다.</i> 모든 열기관은 더 낮은 온도의 열원으로 열을 방출해야 하므로, η = 100%인 열기관은 없습니다.</p>
      <p>이것은 실험적 사실입니다. 이를 깨는 장치를 만든 사람은 아무도 없고, <b>제이종 영구 기관</b>을 만들려는 모든 시도에는 숨은 열원이나 숨은 오류가 있었습니다.</p>`,
    cam: { target: [ST.engine + 0.8, 0, 0], az: 0, el: 4, dist: 31 }, lit: 'kp', look: {}, scene: 'engine',
    fig: "가능한 기관과 불가능한 기관",
  },
  {
    kicker: '5.2', title: "냉동기, 열펌프, 클라우지우스 서술", sub: "열을 높은 곳으로 옮기려면 일이 든다",
    body: `
      <p class="lede">열은 저절로 뜨거운 곳에서 찬 곳으로 흐릅니다. 반대로 옮기려면 장치와 일이 필요합니다. <b>냉동기</b>는 일 <i>W</i><sub>net,in</sub>을 써서 차가운 공간에서 열 <i>Q</i><sub>L</sub>을 빼내고, <i>Q</i><sub>H</sub> = <i>Q</i><sub>L</sub> + <i>W</i><sub>net,in</sub>을 더 따뜻한 주위로 방출합니다. <b>열펌프</b>는 목표만 다른 같은 기계로, <i>Q</i><sub>H</sub>를 전달해 집을 따뜻하게 합니다.</p>
      <p>이들의 성능은 원하는 것을 지불한 것으로 나눈 <b>성능계수</b>로 나타냅니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{COP}_R &= \frac{Q_L}{W_\text{net,in}} \\ \text{COP}_{HP} &= \frac{Q_H}{W_\text{net,in}} = \text{COP}_R + 1\end{aligned}`)}</div>
      <p>효율과 달리 성능계수는 1보다 클 수 있고, 보통 그렇습니다.</p>
      <p><b>예제.</b> 냉동기가 전기 동력 ${M.FR.W} W를 쓰면서 식품 칸에서 열을 ${M.FR.QL} W로 빼냅니다. COP<sub>R</sub> = ${M.FR.QL}/${M.FR.W} = ${f(M.COP_R, 1)}이고, 부엌으로 ${M.FR.QL} + ${M.FR.W} = ${M.FR_QH} W를 방출합니다. 열펌프로 돌리면 같은 기계의 COP<sub>HP</sub> = ${M.FR_QH}/${M.FR.W} = ${f(M.COP_HP, 1)}입니다.</p>
      <p>제2법칙의 <b>클라우지우스 서술</b>은 이렇습니다. <i>사이클로 작동하면서 저온 물체에서 고온 물체로 열을 옮기는 것 외에 아무 효과도 내지 않는 장치를 만드는 것은 불가능하다.</i> 냉동기에는 압축기가 필요합니다. 두 서술은 서로 동등합니다. 하나를 깨는 장치를 보통의 기관이나 냉동기와 합치면 다른 하나도 깰 수 있습니다.</p>`,
    cam: { target: [ST.fridge - 1.6, 0, 0], az: 0, el: 4, dist: 29 }, lit: 'rflows', look: {}, scene: 'fridge',
    fig: "냉동기",
  },
  {
    kicker: '5.3', title: "가역 과정과 비가역 과정", sub: "어떤 실제 과정도 닿지 못하는 이상",
    body: `
      <p class="lede"><b>가역 과정</b>은 거꾸로 되돌릴 수 있어서 계와 주위가 모두 정확히 출발점으로 돌아가고 어디에도 흔적이 남지 않는 과정입니다. 모든 실제 과정은 <b>비가역</b>입니다.</p>
      <p>비가역성의 원인, 곧 <b>비가역 요인</b>은 어디에나 있습니다.</p>
      <ul><li>일을 내부 에너지로 바꾸는 <b>마찰</b></li><li><b>유한한 온도 차를 가로지르는 열 전달</b></li><li>기체가 진공이나 더 낮은 압력으로 <b>자유 팽창</b>하는 것</li><li>서로 다른 물질의 <b>혼합</b></li><li>전기 저항, 비탄성 변형, 화학 반응</li></ul>
      <p>그림의 블록은 ${M.SLIDE.V} m/s로 미끄러지는 ${M.SLIDE.m} kg짜리로, 짧은 거리에서 멈춥니다. 운동 에너지 ${f(M.SLIDE_KE, 0)} J이 블록과 바닥의 내부 에너지로 바뀌어 둘 다 조금 따뜻해집니다. 에너지는 보존됩니다. 그러나 반대로, 바닥이 식으면서 그 에너지가 블록을 다시 원래 속력으로 밀어 올리는 일은 결코 일어나지 않습니다. 블록을 되돌리려면 바깥에서 일 ${f(M.SLIDE_KE, 0)} J을 공급해야 하고, 바닥은 따뜻한 채로 남습니다. 주위가 변한 채로 남는 것입니다.</p>
      <p>가역 과정은 이상화이며, 매우 느리고 마찰이 없으며 아주 작은 차이로 움직이는 과정이 이에 다가갑니다. 가역 과정은 가능한 최선이기 때문에 중요합니다. 가역 기관은 가장 많은 일을 내고, 가역 압축기는 가장 적은 일을 요구합니다. <b>내부 가역</b> 과정은 계 내부에 비가역 요인이 없는 과정이고, <b>완전 가역</b> 과정은 주위에도 없는 과정입니다.</p>`,
    cam: { target: [ST.irrev - 1.2, 0, 0], az: 6, el: 12, dist: 31 }, lit: 'never', look: {}, scene: 'irrev',
    fig: "한쪽으로만 가는 과정",
  },
  {
    kicker: '5.4', title: "카르노 사이클", sub: "완전 가역 기관",
    body: `
      <p class="lede">가능한 최선의 기관은 사디 카르노가 1824년에 제안한, 네 가지 가역 과정의 사이클을 돕니다. 피스톤-실린더에서 돌려 봅시다.</p>
      <ol><li><b>1→2, <i>T</i><sub>H</sub>에서 가역 등온 팽창.</b> 실린더가 고온 열원 위에 놓이고, 기체가 천천히 팽창하며 <i>T</i><sub>H</sub>를 유지하고 <i>Q</i><sub>H</sub>를 받습니다.</li>
      <li><b>2→3, 가역 단열 팽창.</b> 단열재 위에서 기체가 계속 팽창하며 <i>T</i><sub>H</sub>에서 <i>T</i><sub>L</sub>로 식습니다.</li>
      <li><b>3→4, <i>T</i><sub>L</sub>에서 가역 등온 압축.</b> 저온 열원 위에서 기체가 압축되며 <i>Q</i><sub>L</sub>을 방출합니다.</li>
      <li><b>4→1, 가역 단열 압축.</b> 다시 단열재 위에서 압축이 기체를 <i>T</i><sub>H</sub>로 다시 데웁니다.</li></ol>
      <p><b>예제.</b> 1 kg의 공기가 <i>T</i><sub>H</sub> = ${C.TH} K와 <i>T</i><sub>L</sub> = ${C.TL} K 사이에서 ${f(C.v1, 2)}에서 ${f(C.v2, 2)} m³/kg로 등온 팽창합니다. 일정한 <i>T</i>의 이상 기체에서는 <i>q</i> = <i>RT</i> ln(<i>v</i><sub>2</sub>/<i>v</i><sub>1</sub>)이고, 단열선에서는 <i>Tv</i><sup><i>k</i>−1</sup>이 일정하므로 <i>v</i><sub>3</sub>/<i>v</i><sub>4</sub> = <i>v</i><sub>2</sub>/<i>v</i><sub>1</sub> = 2입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q_H &= (${M.AIR.R})(${C.TH})\ln 2 \\ &= ${f(M.QH_C, 2)}\ \text{kJ/kg} \\ q_L &= (${M.AIR.R})(${C.TL})\ln 2 \\ &= ${f(M.QL_C, 2)}\ \text{kJ/kg} \\ w &= q_H - q_L = ${f(M.W_C, 2)}\ \text{kJ/kg} \\ \eta &= ${f(M.W_C, 2)}/${f(M.QH_C, 2)} = ${f(100 * M.ETA_C, 1)}\%\end{aligned}`)}</div>
      <p>이것은 정확히 1 − <i>T</i><sub>L</sub>/<i>T</i><sub>H</sub> = 1 − ${C.TL}/${C.TH}입니다. 거꾸로 돌리면 모든 화살표가 뒤집혀 <b>카르노 냉동기</b>가 됩니다.</p>`,
    cam: { target: [ST.carnot - 1.0, -0.2, 0], az: 0, el: 6, dist: 31 }, lit: 'cnow', look: {}, scene: 'carnot',
    fig: "카르노 사이클",
  },
  {
    kicker: '5.5', title: "카르노 원리", sub: "두 온도가 정하는 한계",
    body: `
      <p class="lede">제2법칙에서 두 가지 <b>카르노 원리</b>가 따라 나옵니다.</p>
      <ol><li>같은 두 열원 사이에서 작동하는 비가역 기관은 언제나 가역 기관보다 효율이 낮다.</li><li>같은 두 열원 사이의 모든 가역 기관은 효율이 같다.</li></ol>
      <p>따라서 가역 기관의 효율은 열원의 온도에만 달려 있고, 이것이 <b>열역학적(켈빈) 온도 눈금</b>을 정의합니다. <i>Q</i><sub>H</sub>/<i>Q</i><sub>L</sub> = <i>T</i><sub>H</sub>/<i>T</i><sub>L</sub>. 이를 쓰면 가능한 최고 성능은</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\eta_\text{th,rev} &= 1 - \frac{T_L}{T_H} \\ \text{COP}_\text{R,rev} &= \frac{1}{T_H/T_L - 1} \\ \text{COP}_\text{HP,rev} &= \frac{1}{1 - T_L/T_H}\end{aligned}`)}</div>
      <p>이며, 온도는 언제나 켈빈입니다. <i>T</i><sub>H</sub>를 높이거나 <i>T</i><sub>L</sub>을 낮추면 한계가 올라가고, 그래서 발전소는 더 높은 증기 온도를 좇습니다.</p>
      <p><b>예제들.</b></p>
      <ul><li>${M.EX_ENG.TH} K와 ${M.EX_ENG.TL} K 사이의 기관: 기껏해야 1 − ${M.EX_ENG.TL}/${M.EX_ENG.TH} = ${f(100 * M.etaMax(M.EX_ENG.TH, M.EX_ENG.TL), 1)}%.</li>
      <li>${M.EX_FR.TH} °C의 부엌에서 ${M.EX_FR.TL} °C를 유지하는 냉동기: COP<sub>R</sub> ≤ 1/(${f(M.EX_FR.TH + K0, 2)}/${f(M.EX_FR.TL + K0, 2)} − 1) = ${f(M.COPR_MAX, 1)}.</li>
      <li>바깥이 ${M.EX_HP.TL} °C일 때 집을 ${M.EX_HP.TH} °C로 유지하는 열펌프: COP<sub>HP</sub> ≤ ${f(M.COPHP_MAX, 1)}.</li>
      <li>어떤 발명가가 ${M.CLAIM.TH} K의 열원에서 ${M.CLAIM.QH} kJ을 받아 ${M.CLAIM.TL} K로 방출하고 ${M.CLAIM.W} kJ을 내는 기관을 주장합니다. η = ${f(100 * M.CLAIM_ETA, 0)}%로, 한계 ${f(100 * M.CLAIM_MAX, 0)}%를 넘습니다. 불가능합니다.</li></ul>
      <p>실제 기계는 이 한계에 훨씬 못 미치지만, 한계는 엔지니어에게 개선의 여지가 얼마나 남았는지 알려 줍니다.</p>`,
    cam: { target: [ST.limits - 0.4, -0.3, 0], az: 0, el: 4, dist: 24 }, lit: 'limNow', look: {}, scene: 'limits',
    fig: "카르노 효율",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  hot: { text: "고온 열에너지 저장소: 노 또는 원자로. 온도가 변하지 않으면서 열을 공급합니다.", facts: () => [['Q_H', `${M.ENG.QH} MW`]] },
  cold: { text: "저온 열에너지 저장소: 강, 호수, 대기. 방출된 열을 흡수합니다.", facts: () => [['Q_L', `${M.ENG_QL} MW`]] },
  engine: { text: "기관은 사이클로 작동하므로 에너지를 저장하지 않습니다. 사이클마다 들어온 열 = 나간 일 + 방출한 열입니다.", facts: () => [['η', `${f(100 * M.ENG_ETA, 0)}%`]] },
  flows: { text: "흐름으로 본 에너지의 흐름: 들어온 열 100단위마다 38은 일로 나가고 62는 방출됩니다.", facts: () => [['Q_H', `${M.ENG.QH} MW`], ['W', `${M.ENG.W} MW`], ['Q_L', `${M.ENG_QL} MW`]] },
  kp: { text: "한 열원에서 온 열을 모두 일로 바꾸고 아무것도 방출하지 않는 기관. 켈빈-플랑크 서술에 따르면 존재할 수 없습니다.", facts: () => [["주장된 η", '100%'], ['status', "제2법칙 위반"]] },
  kitchen: { text: "따뜻한 주위. 냉동기 뒤쪽의 코일이 그곳으로 열을 방출합니다.", facts: () => [['Q_H', `${M.FR_QH} W`]] },
  inside: { text: "열을 빼내는 차가운 식품 칸.", facts: () => [['Q_L', `${M.FR.QL} W`]] },
  fridge: { text: "냉동기: 압축기의 일로 구동되며 열을 찬 곳에서 뜨거운 곳으로 옮기는 사이클.", facts: () => [['COP_R', f(M.COP_R, 1)], ["열펌프로서의 COP", f(M.COP_HP, 1)]] },
  rflows: { text: "제거한 열에 들어간 일을 더하면 방출한 열이 됩니다: Q_H = Q_L + W.", facts: () => [['Q_L', `${M.FR.QL} W`], ['W', `${M.FR.W} W`], ['Q_H', `${M.FR_QH} W`]] },
  clausius: { text: "일을 들이지 않고 열을 찬 곳에서 뜨거운 곳으로 옮기는 장치. 클라우지우스 서술에 따르면 존재할 수 없습니다.", facts: () => [["들어간 W", '0'], ['status', "제2법칙 위반"]] },
  floor: { text: "블록과 바닥 사이의 마찰이 블록의 운동 에너지를 내부 에너지로 바꾸어 둘 다 조금 데웁니다.", facts: s => [["지금까지 흩어진 에너지", `${f(M.SLIDE_KE * (1 - (1 - Math.min(M.slideU(s.c) / 0.6, 1)) ** 2), 1)} J`]] },
  block: { text: `${M.SLIDE.V} m/s로 발사된 ${M.SLIDE.m} kg짜리 블록.`, facts: () => [["시작할 때의 KE", `${f(M.SLIDE_KE, 0)} J`]] },
  never: { text: "역과정: 따뜻한 바닥이 식으면서 블록을 다시 밀어 줍니다. 에너지는 보존되지만 결코 일어나지 않습니다. 마찰은 비가역 요인입니다.", facts: () => [['observed', 'never']] },
  kebars: { text: "운동 에너지는 영으로 줄고, 내부 에너지는 같은 양만큼 늘어납니다.", facts: () => [['total', `${f(M.SLIDE_KE, 0)} J, 보존됨`]] },
  gas: { text: "작동 유체인 공기 킬로그램. 온도는 등온선에서는 고정되고 단열선에서는 변합니다.", facts: s => { const st = M.carAt(M.legOf(s.c), M.legU(s.c)); return [['T', `${st.T.toFixed(0)} K`], ['v', `${f(st.v, 3)} m³/kg`], ['P', `${f(st.P, 0)} kPa`]]; } },
  cpiston: { text: "마찰 없는 피스톤. 기체가 평형 상태들을 지나도록 충분히 천천히 움직입니다.", facts: s => [['process', M.LEGS[M.legOf(s.c)].name]] },
  contact: { text: "실린더는 등온 팽창에서는 고온 열원 위에, 단열 과정에서는 단열재 위에, 등온 압축에서는 저온 열원 위에 놓입니다.", facts: s => [['now', ["고온 열원", 'insulation', "저온 열원", 'insulation'][M.legOf(s.c)]]] },
  cycle: { text: "두 등온선(T_H는 빨강, T_L은 파랑)과 두 단열선. 열은 각각 한 온도의 등온선에서만 오갑니다. 그래서 가역입니다.", facts: () => [['q_H', `${f(M.QH_C, 2)} kJ/kg`], ['q_L', `${f(M.QL_C, 2)} kJ/kg`], ['η', `${f(100 * M.ETA_C, 1)}%`]] },
  cnow: { text: "지금의 상태. 고리가 둘러싼 넓이가 한 사이클의 알짜 일입니다.", facts: s => { const st = M.carAt(M.legOf(s.c), M.legU(s.c)); return [['leg', M.LEGS[M.legOf(s.c)].name], ['T', `${st.T.toFixed(0)} K`], ['w_net', `${f(M.W_C, 2)} kJ/kg`]]; } },
  etaCurve: { text: "300 K의 저온부에 대한 카르노 효율. 처음에는 가파르게 오르다가 1을 향해 점점 더디게 오릅니다.", facts: () => [["600 K에서", '50%'], ["1500 K에서", `${f(100 * M.etaMax(1500), 0)}%`]] },
  example: { text: "800 K와 300 K 사이의 기관: 아무리 완벽한 기관도 열의 이 비율보다 더 많이 일로 바꿀 수 없습니다.", facts: () => [['η_max', `${f(100 * M.etaMax(M.EX_ENG.TH, M.EX_ENG.TL), 1)}%`]] },
  claim: { text: "곡선 위의 주장된 기관: 같은 온도 사이의 가역 기관보다 효율이 높으므로 존재할 수 없습니다.", facts: () => [['claimed', `${f(100 * M.CLAIM_ETA, 0)}%`], ['limit', `${f(100 * M.CLAIM_MAX, 0)}%`]] },
  limNow: { text: "열원 온도와, 300 K로 열을 방출하는 기관이 그 열원으로 낼 수 있는 최선.", facts: s => [['T_H', `${M.limT(s.c).toFixed(0)} K`], ['η_max', `${f(100 * M.etaMax(M.limT(s.c)), 1)}%`]] },
};
