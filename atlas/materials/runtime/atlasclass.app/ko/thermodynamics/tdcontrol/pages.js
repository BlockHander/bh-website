// The chapter, page by page (engineering thermodynamics, chapter 4: mass and energy in control volumes): text on the
// left, and for the figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const T = M.TURB, A = M.AIR;

export const PAGES = [
  {
    kicker: "4장", title: "검사체적", sub: "장치를 통과하는 질량과 에너지",
    body: `
      <p class="lede">공학 장치 대부분에는 유체가 흐릅니다. 터빈, 압축기, 펌프, 노즐, 밸브, 열교환기가 그렇습니다. 이런 장치를 통과하는 유체 덩어리 하나를 계속 따라가기는 번거롭습니다. 대신 장치 둘레에 <b>검사 체적</b>을 그리고, 그 표면을 넘나드는 것을 셉니다.</p>
      <p>증기가 ${T.P1 / 1000} MPa, ${T.T1} °C로 터빈에 들어오는데, 매초 ${T.m} kg입니다. 증기는 여러 줄의 날개를 지나며 팽창해 날개를 밀어 돌리고, ${T.P2} kPa의 습증기가 되어 나갑니다. 킬로그램마다 ${f(M.H1, 1)} kJ의 엔탈피가 들어와 ${f(M.H2, 1)} kJ이 나가고, 그 차이 ${f(M.W_T, 1)} kJ은 일로 바뀌어 축으로 빠져나갑니다. ${T.m} kg/s라면 ${f(M.POWER, 2)} MW입니다.</p>
      <p>이 단원에서는 질량과 에너지, 두 보존 법칙을 열린계로 확장합니다. 이 법칙을 쓰면 흔히 쓰는 장치마다 한두 줄의 대수와 물성표 하나로 풀립니다.</p>`,
    cam: { target: [ST.turbine + 0.4, -0.4, 0], az: 6, el: 8, dist: 35 }, lit: 'hbars', look: {}, scene: 'turbine',
    fig: "증기 터빈",
  },
  {
    kicker: '4.1', title: "질량 보존", sub: "들어간 만큼 나온다",
    body: `
      <p class="lede">질량은 만들어지거나 사라지지 않으므로, 검사 체적 안의 질량은 들어오고 나가는 양만큼만 변합니다.</p>
      <div class="eq">${tex(String.raw`\dot m_\text{in} - \dot m_\text{out} = \frac{dm_\text{CV}}{dt}`)}</div>
      <p>단면적이 <i>A</i>인 단면을 지나는 <b>질량 유량</b>은, 유체가 평균 속력 <i>V</i>로 움직이고 밀도가 ρ일 때</p>
      <div class="eq">${tex(String.raw`\dot m = \rho V A = \frac{VA}{v}`)}</div>
      <p>이고, <b>부피 유량</b>은 <i>V̇</i> = <i>VA</i>입니다. 대부분의 장치는 <b>정상 유동</b>으로 작동합니다. 내부의 어떤 것도 시간에 따라 변하지 않으므로 Σ<i>ṁ</i><sub>in</sub> = Σ<i>ṁ</i><sub>out</sub>입니다. 입구와 출구가 하나씩이면 ρ<sub>1</sub><i>V</i><sub>1</sub><i>A</i><sub>1</sub> = ρ<sub>2</sub><i>V</i><sub>2</sub><i>A</i><sub>2</sub>입니다.</p>
      <p><b>예제.</b> 물(ρ = ${M.RHO_W} kg/m³)이 지름 ${M.PIPE.d1 * 100} cm인 관에서 ${f(M.PIPE.V1, 1)} m/s로 흐르다가 ${M.PIPE.d2 * 100} cm로 좁아집니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot m &= (${M.RHO_W})(${f(M.PIPE.V1, 1)})\frac{\pi(${M.PIPE.d1})^2}{4} \\ &= ${f(M.MDOT, 3)}\ \text{kg/s} \\ V_2 &= V_1\frac{A_1}{A_2} = ${f(M.PIPE.V1, 1)}\left(\frac{${M.PIPE.d1 * 100}}{${M.PIPE.d2 * 100}}\right)^2 \\ &= ${f(M.V2, 1)}\ \text{m/s}\end{aligned}`)}</div>
      <p>지름이 절반이면 넓이는 사분의 일이므로 물은 네 배 빠르게 움직입니다. 액체는 거의 압축되지 않으므로 부피 유량도 보존됩니다. 밀도가 변하는 기체는 질량 유량만 보존됩니다.</p>`,
    cam: { target: [ST.mass - 0.5, -0.4, 0], az: 8, el: 12, dist: 24 }, lit: 'sections', look: {}, scene: 'mass',
    fig: "같은 질량, 더 빠른 흐름",
  },
  {
    kicker: '4.2', title: "유동 일과 정상 유동 에너지 방정식", sub: "엔탈피가 나타나는 이유",
    body: `
      <p class="lede">유체는 저절로 검사 체적에 들어가지 않습니다. 뒤에 있는 유체가 밀어 넣습니다. 이 밀어 넣는 일이 <b>유동 일</b>입니다. 압력 <i>P</i>에서 부피 <i>V</i>인 유체 덩어리가 힘 <i>PA</i>에 밀려 거리 <i>L</i>만큼 이동하면 일은 <i>PAL</i> = <i>PV</i>이고, 단위 질량당으로는</p>
      <div class="eq">${tex(String.raw`w_\text{flow} = Pv`)}</div>
      <p>따라서 표면을 지나는 킬로그램마다 내부 에너지 <i>u</i>에 <i>Pv</i>를 더한 양, 즉 <b>엔탈피</b> <i>h</i> = <i>u</i> + <i>Pv</i>와 운동 에너지, 위치 에너지가 함께 들어옵니다. ${M.FW.T} K의 공기에서 <i>Pv</i> = <i>RT</i> = (${A.R})(${M.FW.T}) = ${f(M.FLOWWORK, 1)} kJ/kg입니다. 엔탈피는 흐르는 모든 것에 자연스러운 물성이고, 그래서 표에도 엔탈피가 실려 있습니다.</p>
      <p>이를 바탕으로, 입구와 출구가 하나씩인 정상 유동 장치의 에너지 보존은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot Q - \dot W = \dot m\Big[&h_2 - h_1 + \frac{V_2^2 - V_1^2}{2} \\ &+ g(z_2 - z_1)\Big]\end{aligned}`)}</div>
      <p><i>Q̇</i>은 장치로 들어가는 열 전달률이고 <i>Ẇ</i>는 장치가 내놓는 동력(축 또는 전기)입니다. 단위 질량당으로는 <i>q</i> − <i>w</i> = Δ<i>h</i> + Δke + Δpe입니다. 단위에 주의하세요. m²/s² 단위의 <i>V</i>²/2은 J/kg이므로, kJ/kg 단위의 <i>h</i>에 더하려면 1000으로 나눕니다.</p>
      <p>흐름이 여러 개인 장치에서는 모든 출구에서 모든 입구를 뺀 <i>ṁθ</i>를 합합니다. 여기서 θ = <i>h</i> + <i>V</i>²/2 + <i>gz</i>입니다.</p>`,
    cam: { target: [ST.flow - 1.5, -0.4, 0], az: 10, el: 10, dist: 22 }, lit: 'imagpiston', look: {}, scene: 'flow',
    fig: "유동 일",
  },
  {
    kicker: '4.3', title: "노즐과 디퓨저", sub: "엔탈피를 속력으로 바꾸기",
    body: `
      <p class="lede"><b>노즐</b>은 압력과 엔탈피를 희생해 유체를 빠르게 만들고, <b>디퓨저</b>는 유체를 느리게 하면서 압력을 높입니다. 로켓, 제트 엔진, 정원용 호스, 터빈 단에 쓰입니다.</p>
      <p>축이 없으므로 <i>Ẇ</i> = 0입니다. 유체가 너무 빨리 지나가서 열 교환이 거의 없으므로 <i>Q̇</i> ≈ 0이고, Δpe ≈ 0입니다. 운동 에너지가 핵심이므로 이 항은 남깁니다.</p>
      <div class="eq">${tex(String.raw`h_1 + \frac{V_1^2}{2} = h_2 + \frac{V_2^2}{2}`)}</div>
      <p><b>예제.</b> 공기가 ${M.NOZ.T1} K, ${M.NOZ.V1} m/s로 단열 노즐에 들어가 ${M.NOZ.V2} m/s로 나옵니다. Δ<i>h</i> = <i>c</i><sub>p</sub>Δ<i>T</i>, <i>c</i><sub>p</sub> = ${A.cp} kJ/(kg·K)로 놓으면</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= T_1 - \frac{V_2^2 - V_1^2}{2c_p} \\ &= ${M.NOZ.T1} - \frac{${M.NOZ.V2}^2 - ${M.NOZ.V1}^2}{2(${Math.round(A.cp * 1000)})} \\ &= ${f(M.NOZ_T2, 1)}\ \text{K}\end{aligned}`)}</div>
      <p>공기는 ${f(M.NOZ.T1 - M.NOZ_T2, 1)} K 식습니다. 운동 에너지가 얻은 ${f(M.NOZ_DKE, 1)} kJ/kg만큼 엔탈피가 줄어든 것입니다. (m²/s²과 맞추려고 J/(kg·K) 단위의 ${A.cp * 1000}을 쓴 점에 주의하세요.)</p>
      <p>아음속 노즐은 여기처럼 점점 좁아집니다. 음속을 넘으면 규칙이 뒤집혀 초음속 노즐은 넓어져야 하며, 로켓 노즐이 목 부분을 지나 종 모양인 것도 그 때문입니다.</p>`,
    cam: { target: [ST.nozzle - 2.5, -0.3, 0], az: 0, el: 6, dist: 22 }, lit: 'tcurve', look: {}, scene: 'nozzle',
    fig: "노즐을 지나는 공기",
  },
  {
    kicker: '4.4', title: "터빈과 압축기", sub: "축을 통한 일",
    body: `
      <p class="lede"><b>터빈</b>은 회전하는 날개로 흐르는 유체에서 일을 꺼냅니다. 발전소의 증기 터빈, 제트 엔진의 가스 터빈, 댐의 수력 터빈이 그 예입니다. <b>압축기</b>, <b>펌프</b>, <b>팬</b>은 반대로 축 일을 넣어 유체의 압력을 높입니다.</p>
      <p>열 전달은 보통 축 일에 비해 작고, 운동 에너지와 위치 에너지의 변화도 그렇습니다. 그래서 킬로그램당으로는</p>
      <div class="eq">${tex(String.raw`w_\text{out} = h_1 - h_2 \qquad w_\text{in} = h_2 - h_1`)}</div>
      <p><b>예제: 터빈.</b> 증기가 ${T.P1 / 1000} MPa, ${T.T1} °C로 들어옵니다. 과열 증기표에서 <i>h</i><sub>1</sub> = ${M.T_IN.h} kJ/kg입니다. ${T.P2} kPa, 건도 ${T.x2}로 나갑니다. <i>h</i><sub>2</sub> = <i>h</i><sub>f</sub> + <i>xh</i><sub>fg</sub> = ${M.T_OUT.hf} + ${T.x2}(${M.T_OUT.hfg}) = ${f(M.H2, 1)} kJ/kg.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w &= ${M.T_IN.h} - ${f(M.H2, 1)} \\ &= ${f(M.W_T, 1)}\ \text{kJ/kg} \\ \dot W &= (${T.m})(${f(M.W_T, 1)}) = ${f(M.POWER * 1000, 0)}\ \text{kW} \\ &= ${f(M.POWER, 2)}\ \text{MW}\end{aligned}`)}</div>
      <p><b>예제: 압축기.</b> 공기가 100 kPa, ${M.COMP.T1} K로 들어가 ${M.COMP.T2} K로 나옵니다. <i>ṁ</i> = ${M.COMP.m} kg/s입니다. 그러면 <i>w</i><sub>in</sub> = <i>c</i><sub>p</sub>(<i>T</i><sub>2</sub> − <i>T</i><sub>1</sub>) = (${A.cp})(${M.COMP.T2 - M.COMP.T1}) = ${f(M.W_C, 1)} kJ/kg이고 <i>Ẇ</i><sub>in</sub> = ${f(M.POWER_C, 1)} kW입니다.</p>
      <p>이 출구 상태가 얻을 수 있는 최선인지는 열역학 제2법칙이 답할 문제입니다(6장, 등엔트로피 효율).</p>`,
    cam: { target: [ST.turbine + 0.6, -0.4, 0], az: 0, el: 6, dist: 33 }, lit: 'shaft', look: {}, scene: 'turbine',
    fig: "증기에서 얻는 일",
  },
  {
    kicker: '4.5', title: "교축 밸브", sub: "엔탈피는 일정하고 압력만 떨어진다",
    body: `
      <p class="lede"><b>교축 밸브</b>는 유체의 압력을 급격히 떨어뜨리는 모든 좁아진 부분입니다. 반쯤 닫힌 밸브, 다공성 마개, 긴 모세관이 그렇습니다. 일을 하지 않고, 작고 빨라서 열 교환이 거의 없으며, 운동 에너지 변화도 대개 작습니다. 따라서</p>
      <div class="eq">${tex(String.raw`h_2 = h_1`)}</div>
      <p>이상 기체에서는 <i>h</i>가 일정하면 <i>T</i>도 일정합니다. 그러나 포화 상태에 가까운 액체는 압력이 떨어지면 일부가 끓고(<b>플래시</b>됩니다), 끓는 데 쓰이는 에너지는 유체 자신에게서 나오므로 온도가 급격히 내려갑니다. 모든 냉장고와 에어컨이 이 현상에 의존합니다.</p>
      <p><b>예제.</b> R-134a가 응축기를 포화 액체 상태, ${M.THR.P1} kPa(${f(M.THR_T1, 2)} °C, <i>h</i><sub>1</sub> = ${M.THR_H} kJ/kg)로 나와 ${M.THR.P2} kPa로 교축됩니다. 이 압력에서 <i>T</i><sub>sat</sub> = ${f(M.THR_T2, 2)} °C, <i>h</i><sub>f</sub> = ${M.R120.hf}, <i>h</i><sub>g</sub> = ${M.R120.hg} kJ/kg입니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x_2 &= \frac{h_2 - h_f}{h_g - h_f} \\ &= \frac{${M.THR_H} - ${M.R120.hf}}{${M.R120.hg} - ${M.R120.hf}} = ${f(M.THR_X, 3)}\end{aligned}`)}</div>
      <p>삼분의 일이 증기로 플래시되고, 열을 전혀 빼내지 않았는데도 온도는 ${f(M.THR_T1 - M.THR_T2, 1)} K 떨어집니다. (이 엔탈피는 IIR 기준 상태를 사용합니다. 다른 기준으로 만든 표는 모든 값이 일정한 상수만큼 이동해 있을 뿐이므로 건도는 같게 나옵니다.)</p>`,
    cam: { target: [ST.valve - 0.6, 0.6, 0], az: 0, el: 6, dist: 25 }, lit: 'temps', look: {}, scene: 'valve',
    fig: "교축된 냉매",
  },
  {
    kicker: '4.6', title: "혼합실과 열교환기", sub: "둘 이상의 흐름",
    body: `
      <p class="lede"><b>혼합실</b>은 샤워 밸브에서 뜨거운 물과 찬 물이 만나듯 여러 흐름을 하나로 합칩니다. 일이 없고 (단열되어 있다면) 열도 없으므로, 에너지 방정식에 따라 나가는 엔탈피는 들어오는 엔탈피와 같습니다.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot m_1h_1 + \dot m_2h_2 &= \dot m_3h_3 \\ \dot m_3 &= \dot m_1 + \dot m_2\end{aligned}`)}</div>
      <p><b>예제.</b> ${M.MIX.Tc} °C의 찬물이 ${M.MIX.mc} kg/s로 들어옵니다. ${M.MIX.Th} °C의 뜨거운 물을 얼마나 섞어야 ${M.MIX.T3} °C의 물줄기가 될까요? 액체 물에서는 <i>h</i> ≈ <i>c</i><i>T</i> + 상수이므로</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot m_h(${M.MIX.Th} - ${M.MIX.T3}) &= \dot m_c(${M.MIX.T3} - ${M.MIX.Tc}) \\ \dot m_h &= \frac{(${M.MIX.mc})(${M.MIX.T3 - M.MIX.Tc})}{${M.MIX.Th - M.MIX.T3}} \\ &= ${f(M.MIX_MH, 2)}\ \text{kg/s}\end{aligned}`)}</div>
      <p>이고, ${f(M.MIX_M3, 2)} kg/s가 나옵니다. 뜨거운 물줄기가 내놓는 열은 찬 물줄기가 받아들이는 열과 정확히 같습니다.</p>
      <p><b>열교환기</b>는 섞지 않고 같은 교환을 합니다. 흐름이 벽의 양쪽으로 지나갑니다. 열교환기 전체를 검사 체적으로 잡으면 그 표면을 넘나드는 열은 없고, 유체 하나만 잡으면 벽을 통과하는 열이 나타납니다.</p>
      <p><b>예제.</b> 기름 ${M.HX.mo} kg/s(<i>c</i> = ${f(M.HX.co, 1)} kJ/(kg·K))를 ${M.HX.To1} °C에서 ${M.HX.To2} °C로 식히는데, 물이 ${M.HX.Tw1} °C에서 ${M.HX.Tw2} °C로 데워집니다. 기름이 내놓는 열은 <i>Q̇</i> = (${M.HX.mo})(${f(M.HX.co, 1)})(${M.HX.To1 - M.HX.To2}) = ${f(M.HX_Q, 0)} kW이므로, 물은 <i>ṁ</i> = ${f(M.HX_Q, 0)}/((${M.HX.cw})(${M.HX.Tw2 - M.HX.Tw1})) = ${f(M.HX_MW, 2)} kg/s가 필요합니다.</p>`,
    cam: { target: [ST.mixer - 0.4, 0.6, 0], az: 0, el: 6, dist: 25 }, lit: 'mbars', look: {}, scene: 'mixer',
    fig: "두 흐름이 하나로",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  turbine: { text: "증기가 줄지어 선 굽은 날개를 밀어 회전자를 돌립니다. 압력과 온도가 단마다 떨어지므로 날개는 출구 쪽으로 갈수록 길어집니다.", facts: () => [['in', `${T.P1 / 1000} MPa, ${T.T1} °C`], ['out', `${T.P2} kPa, x = ${T.x2}`]] },
  shaft: { text: "일은 축을 통해 발전기로 나갑니다. 정상 유동이므로 매초 같은 동력입니다.", facts: () => [['w', `${f(M.W_T, 1)} kJ/kg`], ['Ẇ', `${f(M.POWER, 2)} MW`]] },
  steam: { text: `위쪽 관으로 들어와 배기구로 나가는 증기 ${T.m} kg/s. 정상 유동이므로 들어오는 만큼의 질량이 나갑니다.`, facts: () => [['ṁ', `${T.m} kg/s`]] },
  cs: { text: "터빈 둘레에 그린 검사 표면. 질량은 입구와 출구에서, 일은 축이 지나는 곳에서 이 표면을 넘나듭니다.", facts: () => [['crossing', "질량, 일"]] },
  hbars: { text: "킬로그램마다 h₁이 들어오고 h₂가 나갑니다. 열손실이 없고 속력과 높이 변화가 작다면 그 차이가 축 일입니다.", facts: () => [['h₁', `${M.T_IN.h} kJ/kg`], ['h₂', `${f(M.H2, 1)} kJ/kg`], ["w = h₁ − h₂", `${f(M.W_T, 1)} kJ/kg`]] },
  pipe: { text: "지름이 절반으로 좁아지는 관: 넓이는 사분의 일.", facts: () => [['A₁', `${f(M.area(M.PIPE.d1) * 1e4, 3)} cm²`], ['A₂', `${f(M.area(M.PIPE.d2) * 1e4, 3)} cm²`]] },
  water: { text: "정상적으로 흐르는 물. 이웃한 구슬 사이에는 어디서나 같은 질량이 있고, 물이 빨라지는 곳에서는 구슬이 벌어집니다.", facts: () => [['ṁ', `${f(M.MDOT, 3)} kg/s`], ['V̇', `${f(M.VDOT * 1000, 3)} L/s`]] },
  sections: { text: "두 단면. 매초 같은 질량이 각 단면을 지납니다: ρV₁A₁ = ρV₂A₂.", facts: () => [['V₁', `${f(M.PIPE.V1, 1)} m/s`], ['V₂', `${f(M.V2, 1)} m/s`]] },
  inlet: { text: "압력 P의 유체로 가득 찬, 검사 체적으로 이어지는 관.", facts: () => [['P', "입구에서의 유체 압력"]] },
  cvbox: { text: "유체가 흘러 들어가는 장치. 검사 표면 안쪽에 있습니다.", facts: () => [['boundary', "공간에 고정됨"]] },
  plug: { text: "검사 표면을 막 넘으려는 유체 덩어리 하나. u, ke, pe를 함께 가져오며, 뒤의 유체가 밀어 넣습니다.", facts: () => [["가지고 들어오는 에너지", "u + Pv + V²/2 + gz = h + V²/2 + gz"]] },
  imagpiston: { text: "상류의 유체가 피스톤처럼 덩어리를 밉니다. 힘 PA가 덩어리의 길이만큼 작용하므로 일은 PV입니다.", facts: () => [["유동 일", "kg당 Pv"], ["300 K의 공기", `${f(M.FLOWWORK, 1)} kJ/kg`]] },
  nozzle: { text: "단열 노즐: 일도 열도 없습니다. 운동 에너지가 늘어나는 만큼 엔탈피가 줄어듭니다.", facts: () => [["T₁ → T₂", `${M.NOZ.T1} → ${f(M.NOZ_T2, 1)} K`], ["V₁ → V₂", `${M.NOZ.V1} → ${M.NOZ.V2} m/s`]] },
  jet: { text: "노즐이 좁아지면서 공기가 빨라지고, 구슬 사이가 벌어집니다.", facts: () => [["Δke", `${f(M.NOZ_DKE, 1)} kJ/kg`]] },
  vcurve: { text: "노즐을 따라가는 공기의 속력.", facts: () => [['inlet', `${M.NOZ.V1} m/s`], ['exit', `${M.NOZ.V2} m/s`]] },
  tcurve: { text: "노즐을 따라가는 공기의 온도. 속력이 오르면 떨어집니다: c_pΔT = −Δ(V²/2).", facts: () => [['inlet', `${M.NOZ.T1} K`], ['exit', `${f(M.NOZ_T2, 1)} K`]] },
  valve: { text: "반쯤 닫힌 밸브. 냉매가 비집고 지나가며 일도 열 교환도 없이 압력을 잃습니다.", facts: () => [['P', `${M.THR.P1} → ${M.THR.P2} kPa`], ['h', 'unchanged']] },
  r134a: { text: "포화 액체가 들어갑니다. 밸브를 지나면 압력이 포화 압력보다 낮아져서 일부가 증기로 플래시됩니다.", facts: () => [['x₂', f(M.THR_X, 3)]] },
  temps: { text: "양쪽의 온도. 생긴 증기는 나머지 유체에서 증발열을 가져갑니다.", facts: () => [['T₁', `${f(M.THR_T1, 2)} °C`], ['T₂', `${f(M.THR_T2, 2)} °C`]] },
  chamber: { text: "두 흐름이 섞이는 단열된 방. 일도 열도 없으므로 들어오는 엔탈피와 나가는 엔탈피가 같습니다.", facts: () => [['outlet', `${M.MIX.T3} °C`]] },
  cold: { text: "찬 물줄기.", facts: () => [['ṁ', `${M.MIX.mc} kg/s`], ['T', `${M.MIX.Tc} °C`]] },
  hot: { text: "섞인 결과가 40 °C가 되도록 양을 맞춘 뜨거운 물줄기.", facts: () => [['ṁ', `${f(M.MIX_MH, 2)} kg/s`], ['T', `${M.MIX.Th} °C`]] },
  mixed: { text: "섞인 물줄기: 두 유량의 합이며, 두 온도의 사이에 있습니다.", facts: () => [['ṁ', `${f(M.MIX_M3, 2)} kg/s`], ['T', `${M.MIX.T3} °C`]] },
  mbars: { text: "각 흐름의 질량 유량. 출구는 그 합을 실어 나릅니다.", facts: () => [["찬 것 + 뜨거운 것", `${M.MIX.mc} + ${f(M.MIX_MH, 2)} = ${f(M.MIX_M3, 2)} kg/s`]] },
};
