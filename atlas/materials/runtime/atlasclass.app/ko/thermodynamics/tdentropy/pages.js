// The chapter, page by page (engineering thermodynamics, chapter 6: entropy): text on the left, and for the figure on
// the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const X = M.XFER, B1 = M.B1, A = M.AIR;

export const PAGES = [
  {
    kicker: "6단원", title: "엔트로피", sub: "제2법칙에 필요한 물성",
    body: `
      <p class="lede">5장에서 서술한 제2법칙은 사이클과 장치에 관한 것입니다. <b>엔트로피</b>는 이 법칙을 <i>T</i>나 <i>h</i>처럼 모든 상태가 가진 하나의 물성으로 바꿔 주며, 그래서 제2법칙을 어떤 과정에든 한 단계씩 적용할 수 있습니다.</p>
      <p>${X.TH} K의 블록과 ${X.TL} K의 블록을 맞대고, 뜨거운 쪽에서 찬 쪽으로 열 ${X.Q} kJ이 넘어가게 해 봅시다. 에너지는 보존됩니다. 한쪽이 ${X.Q} kJ을 잃고 다른 쪽이 그만큼 얻습니다. 하지만 엔트로피의 장부는 맞지 않습니다. 뜨거운 블록의 엔트로피는 ${X.Q}/${X.TH} = ${f(-M.DS_H, 2)} kJ/K만큼 줄고, 찬 블록의 엔트로피는 ${X.Q}/${X.TL} = ${f(M.DS_L, 2)} kJ/K만큼 늘어납니다. 합계는 ${f(M.S_GEN, 2)} kJ/K만큼 증가합니다.</p>
      <p>엔트로피는 언제나 늘어나거나, 기껏해야 그대로입니다. 이것이 가장 일반적인 형태의 제2법칙이며, 이 단원이 그것을 쌓아 갑니다. 엔트로피의 정의, 엔트로피 변화를 구하는 방법, T–s 선도, 그리고 실제 터빈과 압축기에서 '등엔트로피'가 뜻하는 것입니다.</p>`,
    cam: { target: [ST.transfer - 0.6, 0, 0], az: 0, el: 8, dist: 41 }, lit: 'sbars', look: {}, scene: 'transfer',
    fig: "뜨거운 쪽에서 찬 쪽으로 가는 열",
  },
  {
    kicker: '6.1', title: "클라우지우스 부등식과 엔트로피", sub: "dS = δQ/T, 가역 경로를 따라",
    body: `
      <p class="lede">아무 사이클이나 잡고, 사이클이 받는 열을 조각마다 그것이 경계를 넘는 곳의 절대 온도로 나누어 모두 더합니다. 클라우지우스는 그 결과가 결코 양수가 되지 않음을 보였습니다.</p>
      <div class="eq">${tex(String.raw`\oint \frac{\delta Q}{T} \le 0`)}</div>
      <p>등호는 내부 가역 사이클에서만 성립합니다. 한 바퀴 적분이 영인 양은 물성이므로, 가역 과정에서 δ<i>Q</i>/<i>T</i>는 어떤 물성의 변화량입니다. 클라우지우스는 이를 <b>엔트로피</b> <i>S</i>라 이름 붙였습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}dS &= \left(\frac{\delta Q}{T}\right)_\text{int rev} \\ \Delta S &= \int_1^2 \left(\frac{\delta Q}{T}\right)_\text{int rev}\end{aligned}`)}</div>
      <p>단위는 kJ/K이고, 비엔트로피 <i>s</i>의 단위는 kJ/(kg·K)입니다. 공학에서는 엔트로피의 변화만 중요하며, 절대 영점은 <b>제3법칙</b>이 정합니다(0 K의 순수한 결정은 엔트로피가 영입니다). <i>S</i>는 물성이므로 두 상태 사이의 Δ<i>S</i>는 가역이든 아니든 모든 과정에서 같습니다. 위의 적분은 그 값을 가역 경로를 따라 계산하는 방법일 뿐입니다.</p>
      <p>가장 쉬운 경우는 하나의 온도에서 열이 더해지는 <b>등온 열 전달</b>입니다. Δ<i>S</i> = <i>Q</i>/<i>T</i>.</p>
      <p><b>예제.</b> 물 ${M.BOIL.m} kg을 1 atm에서 끓입니다. 필요한 열은 <i>h</i><sub>fg</sub> = ${B1.hfg} kJ/kg이고, 모두 ${B1.T} °C = ${f(M.BOIL_TK, 2)} K에서 들어가므로</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta s &= \frac{h_{fg}}{T} = \frac{${B1.hfg}}{${f(M.BOIL_TK, 2)}} \\ &= ${f(M.BOIL_DS, 4)}\ \text{kJ/(kg}\cdot\text{K)}\end{aligned}`)}</div>
      <p>이며, 이는 증기표의 <i>s</i><sub>fg</sub> = ${B1.sfg}과 같습니다. T–s 선도에서 이 경로는 돔을 가로지르는 직선이고, 그 아래 넓이가 열입니다.</p>`,
    cam: { target: [ST.boil - 2.2, -0.3, 0], az: 0, el: 6, dist: 37 }, lit: 'boilArea', look: {}, scene: 'boil',
    fig: "한 온도에서 끓기",
  },
  {
    kicker: '6.2', title: "엔트로피 생성과 엔트로피 증가", sub: "S_gen ≥ 0",
    body: `
      <p class="lede">가역이 아닌 과정에서는 클라우지우스 부등식이 Δ<i>S</i> ≥ ∫δ<i>Q</i>/<i>T</i>를 줍니다. 그 차이가 비가역성이 만들어 낸 <b>엔트로피 생성</b> <i>S</i><sub>gen</sub>입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta S_\text{sys} &= \int_1^2 \frac{\delta Q}{T} + S_\text{gen} \\ S_\text{gen} &\ge 0\end{aligned}`)}</div>
      <p>엔트로피는 열과 함께(열린계에서는 질량과 함께) 들어오고 나갈 수 있지만, <i>생성</i>될 수만 있고 소멸되지는 않습니다. 고립계나 계와 주위를 합한 것에서는 아무것도 경계를 넘지 않으므로</p>
      <div class="eq">${tex(String.raw`\Delta S_\text{total} = S_\text{gen} \ge 0`)}</div>
      <p>이것이 <b>엔트로피 증가 원리</b>입니다. <i>S</i><sub>gen</sub> > 0일 때만 과정이 일어날 수 있고, <i>S</i><sub>gen</sub> = 0이면 가역이며, <i>S</i><sub>gen</sub> &lt; 0이면 불가능합니다.</p>
      <p><b>예제.</b> 두 블록: ${X.Q} kJ이 ${X.TH} K에서 ${X.TL} K로 이동합니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}S_\text{gen} &= -\frac{${X.Q}}{${X.TH}} + \frac{${X.Q}}{${X.TL}} \\ &= ${f(M.DS_H, 3)} + ${f(M.DS_L, 3)} \\ &= ${f(M.S_GEN, 3)}\ \text{kJ/K}\end{aligned}`)}</div>
      <p>양수이므로 열은 이 방향으로 흐릅니다. 거꾸로, 찬 쪽에서 뜨거운 쪽으로 ${X.Q} kJ이 간다면 <i>S</i><sub>gen</sub> = −${f(M.S_GEN, 3)} kJ/K가 되어 금지됩니다. 이는 클라우지우스의 서술을 다시 확인해 줍니다. 두 온도가 가까울수록 생성되는 엔트로피는 줄어듭니다. 온도 차가 전혀 없다면 열 전달은 가역이겠지만 무한히 느릴 것입니다.</p>`,
    cam: { target: [ST.transfer - 0.6, 0, 0], az: 0, el: 8, dist: 41 }, lit: 'sgen', look: {}, scene: 'transfer',
    fig: "생성된 엔트로피",
  },
  {
    kicker: '6.3', title: "T–s 선도", sub: "넓이는 열이다",
    body: `
      <p class="lede">내부 가역 과정에서는 δ<i>Q</i> = <i>T</i> d<i>S</i>이므로</p>
      <div class="eq">${tex(String.raw`Q_\text{int rev} = \int_1^2 T\, dS`)}</div>
      <p>이며, 이는 <b>T–s 선도에서 과정 아래의 넓이</b>입니다. 여기서 <i>T</i>는 영점에서부터 잰 켈빈 온도입니다. P–v 선도는 일을 넓이로 보여 주고, T–s 선도는 열을 보여 줍니다.</p>
      <p>이 선도에서 특히 간단한 과정이 두 가지 있습니다.</p>
      <ul><li><b>등온</b> 과정은 수평선이고, 열은 <i>T</i>Δ<i>s</i>입니다.</li><li>가역 단열 과정은 열이 오가지 않고 엔트로피도 생기지 않으므로 <i>s</i>가 고정됩니다. 이것이 <b>등엔트로피</b> 과정이며 수직선입니다.</li></ul>
      <p>그러므로 등온선 두 개와 가역 단열선 두 개로 이루어진 카르노 사이클은 직사각형입니다. 윗변 아래의 넓이는 <i>q</i><sub>H</sub>, 아랫변 아래의 넓이는 <i>q</i><sub>L</sub>이고, 직사각형 자체가 알짜 일입니다.</p>
      <p><b>예제.</b> 5장의 카르노 사이클: 공기가 ${M.CT.TH} K와 ${M.CT.TL} K 사이에서 각 등온 과정마다 부피가 두 배가 됩니다. Δ<i>s</i> = <i>R</i> ln 2 = (${A.R}) ln 2 = ${f(M.CT_DS, 4)} kJ/(kg·K).</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q_H &= T_H\,\Delta s = (${M.CT.TH})(${f(M.CT_DS, 4)}) \\ &= ${f(M.CT_QH, 2)}\ \text{kJ/kg} \\ q_L &= T_L\,\Delta s = ${f(M.CT_QL, 2)}\ \text{kJ/kg} \\ w_\text{net} &= (T_H - T_L)\,\Delta s \\ &= ${f(M.CT_W, 2)}\ \text{kJ/kg}\end{aligned}`)}</div>
      <p>그리고 η = (<i>T</i><sub>H</sub> − <i>T</i><sub>L</sub>)/<i>T</i><sub>H</sub> = ${f(100 * M.CT_ETA, 1)}%입니다. 카르노 효율을 그림에서 곧바로 읽어 낸 것입니다.</p>`,
    cam: { target: [ST.ts - 0.2, -0.4, 0], az: 0, el: 4, dist: 24 }, lit: 'wArea', look: {}, scene: 'ts',
    fig: "T–s 선도 위의 카르노 사이클",
  },
  {
    kicker: '6.4', title: "기체, 액체, 고체의 엔트로피 변화", sub: "T ds 관계식으로부터",
    body: `
      <p class="lede">가역 과정에 대한 제1법칙에 단위 질량당 δ<i>Q</i> = <i>T</i> d<i>S</i>와 δ<i>W</i> = <i>P</i> d<i>V</i>를 대입하면 <b>깁스 방정식</b>, 곧 <i>T</i> d<i>s</i> 관계식이 나옵니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T\,ds &= du + P\,dv \\ T\,ds &= dh - v\,dP\end{aligned}`)}</div>
      <p>이 식은 물성끼리만 연결하므로 모든 과정에서 성립합니다. <b>이상 기체</b>에서는 d<i>h</i> = <i>c</i><sub>p</sub> d<i>T</i>와 <i>v</i> = <i>RT</i>/<i>P</i>를 넣고, 비열을 상수로 보아 적분하면</p>
      <div class="eq">${tex(String.raw`\begin{aligned}s_2 - s_1 &= c_p \ln\frac{T_2}{T_1} - R \ln\frac{P_2}{P_1} \\ &= c_v \ln\frac{T_2}{T_1} + R \ln\frac{v_2}{v_1}\end{aligned}`)}</div>
      <p><b>예제.</b> 공기가 ${M.GS.T1} K, ${M.GS.P1} kPa에서 ${M.GS.T2} K, ${M.GS.P2} kPa로 갑니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Delta s &= (${A.cp})\ln\frac{${M.GS.T2}}{${M.GS.T1}} \\ &\quad - (${A.R})\ln\frac{${M.GS.P2}}{${M.GS.P1}} \\ &= ${f(M.GS_A, 4)} - ${f(M.GS_A - M.GS_DS, 4)} \\ &= ${f(M.GS_DS, 4)}\ \text{kJ/(kg}\cdot\text{K)}\end{aligned}`)}</div>
      <p>그림은 일정한 압력에서 가열한 뒤 일정한 온도에서 압축하는 한 경로를 택했지만, 같은 두 상태 사이라면 어떤 경로든 같은 답을 줍니다.</p>
      <p><b>액체나 고체</b>는 거의 압축되지 않으므로 d<i>v</i> ≈ 0이고 d<i>u</i> = <i>c</i> d<i>T</i>입니다. 따라서 Δ<i>s</i> = <i>c</i> ln(<i>T</i><sub>2</sub>/<i>T</i><sub>1</sub>)입니다. 물을 ${M.LIQ.T1} °C에서 ${M.LIQ.T2} °C로 데우면 Δ<i>s</i> = (${M.LIQ.c}) ln(${f(M.LIQ.T2 + M.K0, 2)}/${f(M.LIQ.T1 + M.K0, 2)}) = ${f(M.LIQ_DS, 4)} kJ/(kg·K)입니다. 항상 켈빈으로 계산합니다.</p>
      <p>증기와 냉매는 표에서 <i>s</i>를 읽습니다. 돔 안에서는 <i>s</i> = <i>s</i><sub>f</sub> + <i>x s</i><sub>fg</sub>입니다.</p>`,
    cam: { target: [ST.gas - 2.5, -0.4, 0], az: 0, el: 5, dist: 37 }, lit: 'gpath', look: {}, scene: 'gas',
    fig: "같은 상태, 같은 Δs",
  },
  {
    kicker: '6.5', title: "등엔트로피 과정", sub: "가역 단열",
    body: `
      <p class="lede">열 전달도 비가역성도 없는 과정은 엔트로피를 그대로 유지합니다. <i>s</i><sub>2</sub> = <i>s</i><sub>1</sub>입니다. 단열이 잘 된 터빈, 압축기, 노즐은 이에 가깝기 때문에 <b>등엔트로피 과정</b>은 이들을 평가하는 이상적인 기준입니다.</p>
      <p>비열이 일정한 이상 기체에서는 6.4의 관계식에 Δ<i>s</i> = 0을 넣습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\frac{T_2}{T_1} &= \left(\frac{P_2}{P_1}\right)^{(k-1)/k} = \left(\frac{v_1}{v_2}\right)^{k-1} \\ Pv^k &= \text{const}\end{aligned}`)}</div>
      <p>이는 3장의 다변 과정에서 <i>n</i> = <i>k</i>일 때의 <i>Pv</i><sup><i>k</i></sup> = 상수와 같은 식입니다.</p>
      <p><b>예제.</b> 공기가 압축기에 ${M.IS.P1} kPa, ${M.IS.T1} K로 들어가 ${M.IS.P2} kPa로 나옵니다. 압축이 등엔트로피라면</p>
      <div class="eq">${tex(String.raw`T_2 = (${M.IS.T1})\left(\frac{${M.IS.P2}}{${M.IS.P1}}\right)^{0.4/1.4} = ${f(M.IS_T2, 1)}\ \text{K}`)}</div>
      <p>압축하면 열이 전혀 들어가지 않는데도 온도가 ${f(M.IS_T2 - M.IS.T1, 0)} K 올라갑니다. 기체에 한 일이 내부 에너지로 나타나는 것입니다. 정상 유동 압축기(운동 에너지와 위치 에너지의 변화는 무시)로 보면 일은</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w_s &= h_2 - h_1 = c_p (T_2 - T_1) \\ &= (${A.cp})(${f(M.IS_W / A.cp, 1)}) = ${f(M.IS_W, 1)}\ \text{kJ/kg}\end{aligned}`)}</div>
      <p>압축하면서 식히는 등온 압축은 일이 더 적게 듭니다. ${M.IS.T1} K로 유지하면 기체가 더 조밀한 상태로 남아 밀어 넣는 데 일이 덜 듭니다. 대형 압축기가 중간 냉각기를 쓰는 이유입니다.</p>`,
    cam: { target: [ST.isen - 2.1, -0.4, 0], az: 0, el: 5, dist: 37 }, lit: 'isentrope', look: {}, scene: 'isen',
    fig: "등엔트로피 압축",
  },
  {
    kicker: '6.6', title: "등엔트로피 효율", sub: "실제 장치가 이상에 얼마나 가까운가",
    body: `
      <p class="lede">실제 압축기나 터빈은 단열이지만 가역은 아닙니다. 마찰과 혼합이 엔트로피를 만들어, 출구 상태는 T–s 선도에서 이상적인 상태의 오른쪽에 놓입니다. <b>등엔트로피 효율</b>은 같은 입구 상태에서 같은 출구 압력까지 가는 등엔트로피 장치와 비교한 값입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\eta_C &= \frac{w_s}{w_a} = \frac{h_{2s} - h_1}{h_{2a} - h_1} \\ \eta_T &= \frac{w_a}{w_s} = \frac{h_1 - h_{2a}}{h_1 - h_{2s}} \\ \eta_N &= \frac{V_{2a}^2}{V_{2s}^2}\end{aligned}`)}</div>
      <p>압축기는 이상보다 일이 <i>더</i> 들고, 터빈은 <i>덜</i> 내놓으며, 노즐은 출구 운동 에너지가 더 작습니다. 각 비는 1보다 작도록 정의되어 있습니다.</p>
      <p><b>예제.</b> 6.5의 압축기는 η<sub>C</sub> = ${M.EFF.eta}입니다. 그러면</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w_a &= \frac{w_s}{\eta_C} = \frac{${f(M.IS_W, 1)}}{${M.EFF.eta}} = ${f(M.EFF_WA, 1)}\ \text{kJ/kg} \\ T_{2a} &= ${M.IS.T1} + \frac{${f(M.EFF_WA, 1)}}{${A.cp}} = ${f(M.EFF_T2, 1)}\ \text{K}\end{aligned}`)}</div>
      <p>추가된 ${f(M.EFF_WA - M.IS_W, 1)} kJ/kg은 결국 공기를 가열합니다. 이상적인 경우보다 ${f(M.EFF_T2 - M.IS_T2, 1)} K 더 뜨겁게 나옵니다. 엔트로피는 다음만큼 늘어납니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}s_{2a} - s_1 &= (${A.cp})\ln\frac{${f(M.EFF_T2, 1)}}{${M.IS.T1}} \\ &\quad - (${A.R})\ln\frac{${M.IS.P2}}{${M.IS.P1}} \\ &= ${f(M.EFF_S2, 4)}\ \text{kJ/(kg}\cdot\text{K)}\end{aligned}`)}</div>
      <p>열 전달이 없으므로 이는 모두 생성된 엔트로피입니다. 실제 경로는 점선으로 그렸습니다. 평형 상태들의 연속이 아니라서 양 끝만 알 수 있기 때문입니다.</p>`,
    cam: { target: [ST.eff + 2.1, -0.6, 0], az: 0, el: 4, dist: 35 }, lit: 'actual', look: {}, scene: 'eff',
    fig: "이상적인 압축기와 실제 압축기",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  hotb: { text: `${X.Q} kJ을 잃어도 온도가 ${X.TH} K로 유지될 만큼 큰 블록. ${X.TH} K에서 빠져나가는 열은 엔트로피 Q/T를 함께 가져갑니다.`, facts: () => [['ΔS', `${f(M.DS_H, 3)} kJ/K`]] },
  coldb: { text: `${X.TL} K의 블록. 같은 열이 더 낮은 온도에 들어오면 더 많은 엔트로피를 가져옵니다.`, facts: () => [['ΔS', `+${f(M.DS_L, 3)} kJ/K`]] },
  wall: { text: "둘 사이의 막대가 500 K의 온도 차를 가로질러 열을 나릅니다. 이 온도 차가 비가역성입니다. 엔트로피는 막대 안에서 생성됩니다.", facts: () => [['ΔT', `${X.TH - X.TL} K`]] },
  heat: { text: "지금까지 전달된 열.", facts: s => [['Q', `${(X.Q * M.xferF(s.c)).toFixed(0)} kJ`]] },
  sbars: { text: "각 블록의 엔트로피 변화 Q/T. 찬 블록이 얻는 양이 뜨거운 블록이 잃는 양보다 큽니다.", facts: s => [["뜨거운 쪽 ΔS", `${f(M.DS_H * M.xferF(s.c), 3)} kJ/K`], ["찬 쪽 ΔS", `${f(M.DS_L * M.xferF(s.c), 3)} kJ/K`]] },
  sgen: { text: "생성된 엔트로피: 두 블록을 합친 고립계의 전체 변화. 제2법칙이 요구하듯 양수입니다.", facts: s => [['S_gen', `${f(M.S_GEN * M.xferF(s.c), 3)} kJ/K`]] },
  beaker: { text: "대기압에 열려 있는 냄비. 물이 끓는 동안 온도는 포화 온도에 머뭅니다.", facts: () => [['P', "101.325 kPa"], ['T', `${B1.T} °C`]] },
  water: { text: "일정한 온도와 압력에서 액체에서 증기로 바뀌는 물 1 kg.", facts: s => [["건도 x", M.boilX(s.c).toFixed(2)], ['s', `${f(B1.sf + M.boilX(s.c) * B1.sfg, 4)} kJ/(kg·K)`]] },
  flame: { text: "더해진 열, 모두 한 온도에서: Δs = q/T.", facts: s => [["지금까지의 q", `${(B1.hfg * M.boilX(s.c)).toFixed(0)} kJ/kg`]] },
  dome: { text: "T–s 선도 위의 물의 포화 돔. 왼쪽은 압축 액체, 오른쪽은 과열 증기, 안쪽은 혼합물입니다.", facts: () => [["임계점", "647.1 K, s = 4.407"]] },
  boilLine: { text: "1 atm에서 끓음: 돔을 가로지르는 수평선, 포화 액체에서 포화 증기까지.", facts: () => [['s_f', `${B1.sf}`], ['s_g', `${B1.sg}`], ['s_fg', `${B1.sfg} kJ/(kg·K)`]] },
  boilArea: { text: "경로 아래의 넓이 T 곱하기 Δs는 가역 과정에서 더해진 열입니다.", facts: s => [['q', `${(B1.hfg * M.boilX(s.c)).toFixed(0)} / ${B1.hfg} kJ/kg`]] },
  boilNow: { text: "99.97 °C 선 위의 지금 상태.", facts: s => [['x', M.boilX(s.c).toFixed(2)]] },
  qlArea: { text: "아랫변 아래의 넓이: 차가운 열원으로 방출한 열.", facts: () => [['q_L', `${f(M.CT_QL, 2)} kJ/kg`]] },
  wArea: { text: "직사각형 안의 넓이: 들어온 열 빼기 나간 열, 곧 사이클의 알짜 일.", facts: () => [['w_net', `${f(M.CT_W, 2)} kJ/kg`], ['η', `${f(100 * M.CT_ETA, 1)}%`]] },
  rect: { text: "T–s 선도 위의 카르노 사이클: 등온선은 수평, 등엔트로피선은 수직. 열은 수평인 변에서만 오갑니다.", facts: () => [['q_H', `${f(M.CT_QH, 2)} kJ/kg`], ["Δs", `${f(M.CT_DS, 4)} kJ/(kg·K)`]] },
  ctNow: { text: "지금 상태, 시계 방향으로 진행: 동력 사이클.", facts: s => { const [ss, T] = M.ctAt(s.c); return [['T', `${T.toFixed(0)} K`], ["s − s₁", f(ss, 4)]]; } },
  agas: { text: "비열이 일정한 이상 기체로 다룬 공기 킬로그램.", facts: s => { const st = M.gsAt(s.c); return [['T', `${st.T.toFixed(0)} K`], ['P', `${st.P.toFixed(0)} kPa`], ["s − s₁", f(st.s, 4)]]; } },
  apiston: { text: "먼저 기체를 일정한 압력에서 가열하고, 그다음 온도를 일정하게 유지하며 압축합니다.", facts: s => [['leg', M.frac(s.c / M.GS.run) < 0.47 ? "100 kPa에서 가열" : "500 K에서 압축"]] },
  isobars: { text: "T–s 선도 위의 등압선. 같은 온도에서는 압력이 높을수록 엔트로피가 낮습니다.", facts: () => [["T가 같을 때의 간격", `R ln 3 = ${f(A.R * Math.log(3), 4)}`]] },
  gpath: { text: "가열하면 엔트로피가 더해지고, 온도를 일정하게 하며(냉각하며) 압축하면 일부가 빠져나갑니다. 순 변화는 어떤 경로든 같습니다.", facts: () => [['heating', `+${f(M.GS_A, 4)}`], ['compressing', f(M.GS_DS - M.GS_A, 4)], ["Δs", `${f(M.GS_DS, 4)} kJ/(kg·K)`]] },
  gnow: { text: "T–s 선도 위의 지금 상태.", facts: s => { const st = M.gsAt(s.c); return [["s − s₁", `${f(st.s, 4)} kJ/(kg·K)`]]; } },
  igas: { text: "열 전달도 마찰도 없이 압축된 공기: 온도는 오르지만 엔트로피는 그대로입니다.", facts: s => { const P = M.isP(s.c); return [['P', `${P.toFixed(0)} kPa`], ['T', `${M.isT(P).toFixed(1)} K`], ['v', `${f(M.isV(P), 3)} m³/kg`]]; } },
  ipiston: { text: "천천히 움직이는 마찰 없는 피스톤.", facts: () => [['Pv^k', 'constant']] },
  insul: { text: "단열재: 열이 드나들지 않으므로 과정은 단열입니다.", facts: () => [['Q', '0']] },
  isentrope: { text: "공기를 등엔트로피로 압축할 때 압력에 따른 온도: T는 P^0.286으로 오릅니다.", facts: () => [["800 kPa에서의 T₂", `${f(M.IS_T2, 1)} K`]] },
  isotherm: { text: "같은 압력 상승을 일정한 온도에서 하는 경우로, 진행하며 냉각이 필요합니다.", facts: () => [['T', "300 K"]] },
  inow: { text: "지금의 상태.", facts: s => { const P = M.isP(s.c); return [['P', `${P.toFixed(0)} kPa`], ['T', `${M.isT(P).toFixed(1)} K`]]; } },
  eIsobars: { text: "입구 압력과 출구 압력. 두 압축기 모두 상태 1에서 출발해 800 kPa 등압선에서 끝납니다.", facts: () => [['P₂/P₁', '8']] },
  ideal: { text: "등엔트로피 압축기: T–s 선도에서 곧장 위로.", facts: () => [['T₂s', `${f(M.IS_T2, 1)} K`], ['w_s', `${f(M.IS_W, 1)} kJ/kg`]] },
  actual: { text: "η_C = 0.85인 실제 압축기: 더 뜨겁게, 엔트로피는 더 커져서 끝납니다. 양 끝 사이의 상태는 평형 상태가 아니므로 점선입니다.", facts: () => [['T₂a', `${f(M.EFF_T2, 1)} K`], ["s₂a − s₁", `${f(M.EFF_S2, 4)} kJ/(kg·K)`]] },
  wbars: { text: "킬로그램당 일: 이상과 실제. 두 값의 비가 등엔트로피 효율입니다.", facts: () => [['w_s', `${f(M.IS_W, 1)} kJ/kg`], ['w_a', `${f(M.EFF_WA, 1)} kJ/kg`], ['η_C', `${M.EFF.eta}`]] },
};
