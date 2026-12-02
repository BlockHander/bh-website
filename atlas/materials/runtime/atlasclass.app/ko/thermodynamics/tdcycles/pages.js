// The chapter, page by page (engineering thermodynamics, chapter 7: power and refrigeration cycles): text on the left,
// and for the figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.AIR, O = M.OT_S, D = M.DI_S, K0 = M.K0;
const RK_CARNOT = 1 - (M.RK_T1 + K0) / (M.RK.T3 + K0);
const VC_CARNOT = 1 / ((M.VC_T3 + K0) / (M.VC_T1 + K0) - 1);
const OT_MEP = M.OT_W / (O[0].v - O[1].v);

export const PAGES = [
  {
    kicker: "7장", title: "동력 사이클과 냉동 사이클", sub: "세상을 움직이는 기계들",
    body: `
      <p class="lede">세상 전기의 거의 전부는 사이클을 따라 도는 작동 유체에서 나옵니다. 석탄, 원자력, 태양열 발전소에서는 물과 증기가, 가스 터빈에서는 공기와 연소 기체가 그 역할을 합니다. 자동차 엔진은 실린더마다 분당 수천 번 사이클을 돌립니다. 냉장고와 에어컨은 그 사이클을 거꾸로 돌립니다.</p>
      <p>앞 단원들이 필요한 도구를 모두 마련해 주었습니다. 물성표, 장치마다 쓰는 제1법칙, 그리고 제2법칙이 정하는 한계입니다. 이 단원에서는 이들을 모아 고전적인 <b>이상 사이클</b>을 다룹니다. 이상 사이클은 비가역성을 모두 없앤 모형이어서 분석이 간단하고 교훈이 분명합니다.</p>
      <ul><li>피스톤 기관의 <b>오토</b> 사이클과 <b>디젤</b> 사이클</li><li>가스 터빈의 <b>브레이턴</b> 사이클</li><li>그림에 그려진 증기 발전소의 <b>랭킨</b> 사이클</li><li><b>증기 압축식 냉동</b> 사이클</li></ul>
      <p>사이클마다 묻는 것은 같습니다. 열이 얼마나 들어가고, 일이 얼마나 나오며, 무엇이 효율을 결정하는가입니다.</p>`,
    cam: { target: [ST.rankine - 6.8, 0, 0], az: 0, el: 5, dist: 30 }, lit: 'plant', look: {}, scene: 'rankine',
    fig: "증기 발전소",
  },
  {
    kicker: '7.1', title: "오토 사이클", sub: "이상적인 불꽃 점화 기관",
    body: `
      <p class="lede">실제 기관은 공기 속에서 연료를 태우고 생성물을 배출합니다. <b>공기 표준 가정</b>은 이를 내부 가역 과정으로 이루어진 닫힌 사이클을 도는 일정한 질량의 공기, 즉 이상 기체로 바꿉니다. 연소는 들어오는 열로, 배기는 나가는 열로 모형화합니다. 여기서 비열은 상온에서의 상수로 둡니다(<i>c</i><sub>v</sub> = ${A.cv}, <i>k</i> = ${A.k}).</p>
      <p>가솔린 기관에서는 불꽃이 아주 빨리 튀므로 열이 거의 일정한 부피에서 들어갑니다. <b>오토 사이클</b>은 다음과 같습니다.</p>
      <ol><li><b>1→2</b> 등엔트로피 압축</li><li><b>2→3</b> 일정한 부피에서 열 흡수</li><li><b>3→4</b> 등엔트로피 팽창, 즉 동력 행정</li><li><b>4→1</b> 일정한 부피에서 열 방출</li></ol>
      <p>효율은 <b>압축비</b> <i>r</i> = <i>v</i><sub>1</sub>/<i>v</i><sub>2</sub>에만 달려 있습니다.</p>
      <div class="eq">${tex(String.raw`\eta_\text{Otto} = 1 - \frac{1}{r^{\,k-1}}`)}</div>
      <p><b>예제.</b> <i>r</i> = ${M.OT.r}, 압축 시작 때 공기는 ${M.OT.P1} kPa, ${M.OT.T1} K이고 ${M.OT.qin} kJ/kg의 열이 더해집니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= ${M.OT.T1}(${M.OT.r})^{0.4} = ${f(O[1].T, 1)}\ \text{K} \\ T_3 &= T_2 + \frac{${M.OT.qin}}{${A.cv}} = ${f(O[2].T, 0)}\ \text{K} \\ T_4 &= T_3 / ${M.OT.r}^{0.4} = ${f(O[3].T, 1)}\ \text{K} \\ q_\text{out} &= c_v(T_4 - T_1) = ${f(M.OT_QOUT, 1)}\ \text{kJ/kg} \\ \eta &= 1 - \frac{${f(M.OT_QOUT, 1)}}{${M.OT.qin}} = ${f(100 * M.OT_ETA, 1)}\%\end{aligned}`)}</div>
      <p>1 − 1/${M.OT.r}<sup>0.4</sup>이 예측한 그대로입니다. 최고 압력은 ${f(O[2].P / 1000, 2)} MPa입니다. 한 행정 동안 같은 일을 하게 하는 일정한 압력인 <b>평균 유효 압력</b>은 <i>w</i>/(<i>v</i><sub>1</sub> − <i>v</i><sub>2</sub>) = ${f(OT_MEP, 0)} kPa입니다.</p>
      <p><i>r</i>이 클수록 효율은 높아지지만, 그러면 연료와 공기의 혼합기가 불꽃이 튀기 전에 저절로 점화되어(<b>노킹</b>) 가솔린 기관은 대략 8에서 12 정도로 제한됩니다.</p>`,
    cam: { target: [ST.otto - 2.25, -0.3, 0], az: 0, el: 5, dist: 38 }, lit: 'otLoop', look: {}, scene: 'otto',
    fig: "오토 사이클",
  },
  {
    kicker: '7.2', title: "디젤 사이클", sub: "압축 점화",
    body: `
      <p class="lede">디젤 기관은 공기만 압축하며, 공기가 매우 뜨거워져서 행정 꼭대기에서 분사된 연료가 저절로 점화됩니다. 연료는 피스톤이 내려가기 시작할 때 타므로, 이상적인 <b>디젤 사이클</b>에서는 열이 <b>일정한 압력</b>에서 들어갑니다. 나머지 세 과정은 오토 사이클과 같습니다.</p>
      <p>연료가 타는 동안 피스톤이 움직인 정도를 나타내는 <b>단절비</b> <i>r</i><sub>c</sub> = <i>v</i><sub>3</sub>/<i>v</i><sub>2</sub>를 쓰면</p>
      <div class="eq">${tex(String.raw`\eta_\text{Diesel} = 1 - \frac{r_c^{\,k} - 1}{k\,(r_c - 1)\,r^{\,k-1}}`)}</div>
      <p>마지막 인수는 항상 1보다 크므로, 같은 <i>r</i>에서 디젤 사이클은 오토 사이클보다 효율이 낮습니다. 그러나 노킹을 걱정할 필요가 없어서 디젤 기관은 <i>r</i> = 12에서 24로 작동하고, 결국 더 효율적입니다.</p>
      <p><b>예제.</b> <i>r</i> = ${M.DI.r}, <i>r</i><sub>c</sub> = ${M.DI.rc}, 시작 상태는 ${M.DI.P1} kPa, ${M.DI.T1} K입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= ${M.DI.T1}(${M.DI.r})^{0.4} = ${f(D[1].T, 1)}\ \text{K} \\ T_3 &= r_c T_2 = ${f(D[2].T, 1)}\ \text{K} \\ q_\text{in} &= c_p(T_3 - T_2) = ${f(M.DI_QIN, 1)}\ \text{kJ/kg} \\ T_4 &= T_3 (r_c/r)^{0.4} = ${f(D[3].T, 1)}\ \text{K} \\ q_\text{out} &= c_v(T_4 - T_1) = ${f(M.DI_QOUT, 1)}\ \text{kJ/kg} \\ \eta &= 1 - \frac{${f(M.DI_QOUT, 1)}}{${f(M.DI_QIN, 1)}} = ${f(100 * M.DI_ETA, 1)}\%\end{aligned}`)}</div>
      <p>공식도 같은 ${f(100 * M.etaDiesel(M.DI.r, M.DI.rc), 1)}%를 줍니다. 꼭대기에서의 압력은 ${f(D[1].P / 1000, 2)} MPa이며, 연료가 타는 동안 그대로 유지됩니다.</p>`,
    cam: { target: [ST.diesel - 2.25, -0.3, 0], az: 0, el: 5, dist: 38 }, lit: 'diLoop', look: {}, scene: 'diesel',
    fig: "디젤 사이클",
  },
  {
    kicker: '7.3', title: "브레이턴 사이클", sub: "가스 터빈과 제트 엔진",
    body: `
      <p class="lede">가스 터빈은 정상 유동 기계입니다. 압축기가 공기를 압축하고, 연소실에서 그 속의 연료가 타며, 뜨거운 기체가 터빈을 지나며 팽창해 압축기와 (같은 축을 통해) 발전기나 프로펠러를 함께 구동합니다. 이 열린 고리를 닫힌 고리로 모형화하면 이상적인 <b>브레이턴 사이클</b>이 됩니다.</p>
      <ol><li><b>1→2</b> 등엔트로피 압축</li><li><b>2→3</b> 일정한 압력에서 열 흡수</li><li><b>3→4</b> 등엔트로피 팽창</li><li><b>4→1</b> 일정한 압력에서 열 방출</li></ol>
      <p><b>압력비</b> <i>r</i><sub>p</sub> = <i>P</i><sub>2</sub>/<i>P</i><sub>1</sub>를 쓰면</p>
      <div class="eq">${tex(String.raw`\eta_\text{Brayton} = 1 - \frac{1}{r_p^{\,(k-1)/k}}`)}</div>
      <p><b>예제.</b> <i>r</i><sub>p</sub> = ${M.BR.rp}, 들어오는 공기는 ${M.BR.T1} K, 터빈 입구는 ${M.BR.T3} K입니다. 각 장치는 4장의 정상 유동 장치이며 <i>w</i> = Δ<i>h</i> = <i>c</i><sub>p</sub>Δ<i>T</i>입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= ${M.BR.T1}(${M.BR.rp})^{0.4/1.4} = ${f(M.BR_T2, 1)}\ \text{K} \\ T_4 &= ${M.BR.T3}/(${M.BR.rp})^{0.4/1.4} = ${f(M.BR_T4, 1)}\ \text{K} \\ w_C &= c_p(T_2 - T_1) = ${f(M.BR_WC, 1)}\ \text{kJ/kg} \\ w_T &= c_p(T_3 - T_4) = ${f(M.BR_WT, 1)}\ \text{kJ/kg} \\ w_\text{net} &= w_T - w_C = ${f(M.BR_W, 1)}\ \text{kJ/kg} \\ q_\text{in} &= c_p(T_3 - T_2) = ${f(M.BR_QIN, 1)}\ \text{kJ/kg} \\ \eta &= ${f(M.BR_W, 1)}/${f(M.BR_QIN, 1)} = ${f(100 * M.BR_ETA, 1)}\%\end{aligned}`)}</div>
      <p>공기 ${M.BR.m} kg/s로 이 발전소는 ${f(M.BR_POWER, 2)} MW를 냅니다. <b>역일 비율</b> <i>w</i><sub>C</sub>/<i>w</i><sub>T</sub> = ${f(100 * M.BR_BWR, 1)}%에 주목하세요. 터빈이 만든 일의 거의 절반이 곧바로 압축기로 되돌아갑니다. 증기 발전소의 펌프는 퍼센트의 몇 분의 일밖에 쓰지 않습니다. 그래서 가스 터빈에는 효율이 아주 높은 압축기와 터빈이 필요하고, 그런 장치가 나오기 전에는 실용적이지 못했습니다.</p>`,
    cam: { target: [ST.brayton - 1.5, 0, 0], az: 0, el: 8, dist: 42 }, lit: 'bwork', look: {}, scene: 'brayton',
    fig: "가스 터빈",
  },
  {
    kicker: '7.4', title: "랭킨 사이클", sub: "이상적인 증기 발전소",
    body: `
      <p class="lede">증기 발전소는 액체 물을 고압으로 펌프질하고, 끓여 과열하고, 그 증기를 터빈에서 팽창시킨 뒤 응축해 다시 액체로 만듭니다. 액체를 펌프질하는 데는 일이 거의 들지 않으며, 이것이 증기 사이클의 큰 장점입니다. 이상적인 <b>랭킨 사이클</b>은 다음과 같습니다.</p>
      <ol><li><b>1→2</b> 등엔트로피 펌프질</li><li><b>2→3</b> 보일러에서 일정한 압력으로 열 흡수</li><li><b>3→4</b> 터빈에서 등엔트로피 팽창</li><li><b>4→1</b> 응축기에서 일정한 압력으로 열 방출</li></ol>
      <p><b>예제.</b> 증기가 ${M.RK.PH / 1000} MPa, ${M.RK.T3} °C로 터빈에 들어가고, 응축기는 ${M.RK.PL} kPa입니다. 표에서 <i>h</i><sub>1</sub> = ${f(M.RK_H1, 2)}, <i>h</i><sub>3</sub> = ${f(M.RK_H3, 1)} kJ/kg, <i>s</i><sub>3</sub> = ${M.RK_S3} kJ/(kg·K)입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w_P &= v_1(P_2 - P_1) \\ &= (0.00101)(${M.RK.PH} - ${M.RK.PL}) \\ &= ${f(M.RK_WP, 2)}\ \text{kJ/kg} \\ x_4 &= \frac{s_3 - s_f}{s_{fg}} \\ &= \frac{${M.RK_S3} - 0.6492}{7.4996} = ${f(M.RK_X4, 4)} \\ h_4 &= 191.81 + (${f(M.RK_X4, 4)})(2392.1) \\ &= ${f(M.RK_H4, 1)}\ \text{kJ/kg} \\ q_\text{in} &= h_3 - h_2 = ${f(M.RK_QIN, 1)}\ \text{kJ/kg} \\ w_T &= h_3 - h_4 = ${f(M.RK_WT, 1)}\ \text{kJ/kg} \\ \eta &= \frac{w_T - w_P}{q_\text{in}} = \frac{${f(M.RK_W, 1)}}{${f(M.RK_QIN, 1)}} = ${f(100 * M.RK_ETA, 1)}\%\end{aligned}`)}</div>
      <p>${M.RK.m} kg/s이면 ${f(M.RK_POWER, 1)} MW입니다. 같은 최고 온도와 최저 온도 사이의 카르노 기관은 ${f(100 * RK_CARNOT, 1)}%에 이릅니다. 열의 대부분이 물이 ${M.RK.T3} °C보다 훨씬 낮을 때 들어가기 때문입니다.</p>
      <p>실제 발전소는 <b>응축기 압력을 낮추고</b>, <b>보일러 압력과 과열 온도를 높이고</b>, 터빈 중간에서 증기를 <b>재가열</b>하고, <b>재생</b>을 통해 효율을 높입니다. 재생은 터빈에서 뽑아낸 증기로 급수를 예열하는 것입니다. 출구 건도도 중요합니다. 90% 아래로 내려가면 물방울이 마지막 터빈 날개를 침식합니다.</p>`,
    cam: { target: [ST.rankine - 3.6, -0.2, 0], az: 0, el: 5, dist: 47 }, lit: 'rcycle', look: {}, scene: 'rankine',
    fig: "랭킨 사이클",
  },
  {
    kicker: '7.5', title: "증기 압축식 냉동", sub: "모든 냉장고 속의 사이클",
    body: `
      <p class="lede">증기 동력 사이클을 거꾸로 돌리고 터빈을 값싼 밸브로 바꾸면 <b>이상적인 증기 압축식 냉동 사이클</b>이 됩니다. 거의 모든 냉장고, 에어컨, 열펌프에 들어 있는 사이클입니다.</p>
      <ol><li><b>1→2</b> 포화 증기가 등엔트로피로 압축되어 과열 증기가 되어 나갑니다.</li><li><b>2→3</b> 일정한 압력에서 응축하며 방 안으로 열을 방출합니다.</li><li><b>3→4</b> 액체가 팽창 밸브를 지나며 <b>교축</b>되어 <i>h</i><sub>4</sub> = <i>h</i><sub>3</sub>인 채로 차가운 액체-증기 혼합물이 됩니다.</li><li><b>4→1</b> 일정한 압력에서 증발하며 차가운 공간에서 열을 가져옵니다.</li></ol>
      <p><b>예제.</b> R-134a, ${M.VC.PL / 1000}와 ${M.VC.PH / 1000} MPa 사이, ${M.VC.m} kg/s. R-134a 표에서 <i>h</i><sub>1</sub> = ${M.VC.PL / 1000} MPa에서의 <i>h</i><sub>g</sub> = ${M.VC_H1} kJ/kg입니다. ${M.VC.PH / 1000} MPa에서 <i>s</i><sub>2</sub> = <i>s</i><sub>1</sub>이면 <i>h</i><sub>2</sub> = ${M.VC_H2} kJ/kg이고, <i>h</i><sub>3</sub> = ${M.VC.PH / 1000} MPa에서의 <i>h</i><sub>f</sub> = ${M.VC_H3} kJ/kg = <i>h</i><sub>4</sub>입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot Q_L &= \dot m (h_1 - h_4) \\ &= ${M.VC.m}(${f(M.VC_H1 - M.VC_H4, 2)}) = ${f(M.VC_QL, 2)}\ \text{kW} \\ \dot W_\text{in} &= \dot m (h_2 - h_1) \\ &= ${M.VC.m}(${f(M.VC_H2 - M.VC_H1, 2)}) = ${f(M.VC_W, 2)}\ \text{kW} \\ \dot Q_H &= \dot m (h_2 - h_3) = ${f(M.VC_QH, 2)}\ \text{kW} \\ \text{COP}_R &= \frac{${f(M.VC_QL, 2)}}{${f(M.VC_W, 2)}} = ${f(M.VC_COP, 2)}\end{aligned}`)}</div>
      <p>냉매 자신의 온도 ${f(M.VC_T1, 1)} °C와 ${f(M.VC_T3, 1)} °C 사이에서 작동하는 가역 냉동기는 ${f(VC_CARNOT, 2)}에 이릅니다. 이상 사이클이 카르노 사이클에 못 미치는 곳은 교축 밸브와, 압축기에서 나오는 과열 증기입니다. 교축 밸브를 그대로 두는 것은, 그 작은 일을 회수하려고 터빈을 다는 비용이 절약되는 양보다 훨씬 크기 때문입니다.</p>
      <p>여기서 엔탈피는 IIR 기준(0 °C 포화 액체에서 <i>h</i> = 200 kJ/kg)을 씁니다. 다른 기준의 표는 모든 <i>h</i>를 같은 상수만큼 이동시킬 뿐이므로, 위의 모든 차이는 달라지지 않습니다.</p>`,
    cam: { target: [ST.vcr - 3.1, -0.2, 0], az: 0, el: 6, dist: 40 }, lit: 'vbars', look: {}, scene: 'vcr',
    fig: "냉동기의 사이클",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const pvPlates = (key, S, legs, run, extra) => ({
  [`${key}Gas`]: { text: "연료와 공기의 혼합기와 배기를 대신하는 공기 킬로그램: 공기 표준 모형.", facts: s => { const st = M.cycleAt(legs, s.c, run); return [['T', `${st.T.toFixed(0)} K`], ['P', `${st.P.toFixed(0)} kPa`], ['v', `${f(st.v, 3)} m³/kg`]]; } },
  [`${key}Piston`]: { text: "피스톤은 하사점(부피 최대)과 상사점(부피 최소) 사이를 움직입니다.", facts: () => [["v₁ / v₂", f(S[0].v / S[1].v, 0)]] },
  [`${key}Heat`]: { text: "들어오는 열은 연소를, 나가는 열은 배기를 대신합니다.", facts: s => [['now', ['compressing', "가해진 열", 'expanding', "방출 열"][M.cycleAt(legs, s.c, run).i]]] },
  [`${key}Work`]: { text: "P–v 선도에서 고리가 둘러싼 넓이가 한 사이클의 알짜 일입니다.", facts: () => extra.work },
  [`${key}Now`]: { text: "지금의 상태, 시계 방향으로 진행합니다.", facts: s => { const st = M.cycleAt(legs, s.c, run); return [['T', `${st.T.toFixed(0)} K`], ['P', `${st.P.toFixed(0)} kPa`]]; } },
  [`${key}Loop`]: { text: extra.loop, facts: () => S.map((st, i) => [`state ${i + 1}`, `${st.T.toFixed(0)} K, ${st.P.toFixed(0)} kPa`]) },
});

export const PLATES = {
  ...pvPlates('ot', O, M.OT_LEGS, M.OT.run, { loop: "오토 사이클: 압축, 일정한 부피에서 열 흡수, 팽창, 일정한 부피에서 열 방출.", work: [['w_net', `${f(M.OT_W, 1)} kJ/kg`], ['η', `${f(100 * M.OT_ETA, 1)}%`]] }),
  ...pvPlates('di', D, M.DI_LEGS, M.DI.run, { loop: "디젤 사이클: 오토 사이클과 같지만 열이 일정한 압력에서 들어갑니다.", work: [['w_net', `${f(M.DI_W, 1)} kJ/kg`], ['η', `${f(100 * M.DI_ETA, 1)}%`]] }),
  compressor: { text: "압력을 열 배로 높이는 축류 압축기. 이상적으로는 등엔트로피입니다.", facts: () => [['T₂', `${f(M.BR_T2, 1)} K`], ['w_C', `${f(M.BR_WC, 1)} kJ/kg`]] },
  combustor: { text: "연료가 압축된 공기 속에서 거의 일정한 압력으로 탑니다.", facts: () => [['q_in', `${f(M.BR_QIN, 1)} kJ/kg`], ['T₃', `${M.BR.T3} K`]] },
  turbine: { text: "뜨거운 기체가 터빈을 지나며 팽창해 대기압으로 돌아갑니다.", facts: () => [['T₄', `${f(M.BR_T4, 1)} K`], ['w_T', `${f(M.BR_WT, 1)} kJ/kg`]] },
  shaft: { text: "축 하나: 터빈이 압축기를 구동하고, 남은 것이 발전기를 구동합니다.", facts: () => [["역일 비율", `${f(100 * M.BR_BWR, 1)}%`], ["알짜 동력", `${f(M.BR_POWER, 2)} MW`]] },
  airflow: { text: "공기가 흡입되고, 압축되고, 가열되고, 배출됩니다. 이상 사이클은 일정한 압력의 열 방출로 고리를 닫습니다.", facts: () => [['ṁ', `${M.BR.m} kg/s`]] },
  bwork: { text: "터빈 일, 압축기 일(터빈에서 되돌려 받음), 그리고 남는 알짜 일.", facts: () => [['w_T', `${f(M.BR_WT, 1)}`], ['w_C', `${f(M.BR_WC, 1)}`], ['w_net', `${f(M.BR_W, 1)} kJ/kg`]] },
  plant: { text: "고리로 본 증기 발전소: 같은 물이 계속 돕니다.", facts: () => [['ṁ', `${M.RK.m} kg/s`], ["알짜 동력", `${f(M.RK_POWER, 1)} MW`]] },
  boiler: { text: "보일러는 압축된 액체를 가열해 끓이고 증기를 과열하며, 모두 3 MPa에서 일어납니다.", facts: () => [['q_in', `${f(M.RK_QIN, 1)} kJ/kg`], ["끓는 온도", `${M.RK_TB} °C`]] },
  rturbine: { text: "터빈은 증기를 응축기 압력까지 팽창시키며, 이상적으로는 엔트로피가 일정합니다.", facts: () => [['w_T', `${f(M.RK_WT, 1)} kJ/kg`], ["출구 건도", f(M.RK_X4, 4)]] },
  condenser: { text: "응축기는 습한 배기를 다시 액체로 바꾸며 냉각수로 열을 방출합니다.", facts: () => [['q_out', `${f(M.RK_QOUT, 1)} kJ/kg`], ['T', `${f(M.RK_T1, 2)} °C`]] },
  pump: { text: "펌프가 액체를 보일러 압력까지 높입니다. 액체는 부피가 작아서 비용이 적게 듭니다.", facts: () => [['w_P', `${f(M.RK_WP, 2)} kJ/kg`]] },
  rflows: { text: "보일러에서 열이 들어가고, 터빈에서 일이 나오고, 응축기에서 열이 나가고, 펌프에서 약간의 일이 들어갑니다.", facts: () => [['η', `${f(100 * M.RK_ETA, 1)}%`]] },
  rdome: { text: "켈빈 온도로 나타낸 물의 T–s 선도.", facts: () => [["임계점", "647.1 K"]] },
  rcycle: { text: "T–s 선도 위의 이상적인 랭킨 사이클. 펌프 구간은 너무 짧아 보이지 않고, 가열은 액체선을 따르고, 끓음은 돔을 가로지르며, 과열은 3 MPa 등압선을 오르고, 터빈은 곧장 아래로 내려갑니다.", facts: () => [['η', `${f(100 * M.RK_ETA, 1)}%`], ["카르노, 같은 T 범위", `${f(100 * RK_CARNOT, 1)}%`]] },
  rnow: { text: "지금의 물, 사이클을 한 바퀴 도는 중.", facts: () => [['loop', "펌프 → 보일러 → 터빈 → 응축기"]] },
  vloop: { text: "네 개의 구성 요소를 도는 R-134a.", facts: () => [['ṁ', `${M.VC.m} kg/s`]] },
  vcomp: { text: "압축기는 포화 증기를 받아 응축기 압력의 과열 증기로 내보냅니다.", facts: () => [["h₁ → h₂", `${M.VC_H1} → ${M.VC_H2} kJ/kg`], ['Ẇ', `${f(M.VC_W, 2)} kW`]] },
  vcond: { text: "냉장고 뒤쪽에 있는 응축기 코일이 주방으로 열을 방출합니다.", facts: () => [['Q̇_H', `${f(M.VC_QH, 2)} kW`]] },
  valve: { text: "팽창 밸브 또는 모세관: 교축이므로 압력과 온도는 떨어지지만 엔탈피는 그대로입니다.", facts: () => [['h', `${M.VC_H3} kJ/kg`], ["통과 후의 건도", f(M.VC_X4, 3)]] },
  vevap: { text: "차가운 공간 안에 있는 증발기: 냉매가 끓으며 열을 흡수합니다.", facts: () => [['Q̇_L', `${f(M.VC_QL, 2)} kW`], ['T', `${f(M.VC_T1, 2)} °C`]] },
  vbars: { text: "제거한 열에 압축기 동력을 더하면 방출한 열이 됩니다.", facts: () => [['COP_R', f(M.VC_COP, 2)], ["카르노 한계", f(VC_CARNOT, 2)]] },
};
