// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, D = M.DIV, L = M.LDR, N = M.NTC, Tr = M.TR, A = M.ADC, P = M.PWM, Le = M.LED, Pk = M.PACK, Fa = M.FAN;
const cap = s => s[0].toUpperCase() + s.slice(1);
const tt = (fn, two = true) => (two ? M.INPUTS : [[0], [1]]).map(r => [...r.map(String), String(fn(...r))]);

export const PAGES = [
  {
    kicker: "7장", title: "전자 시스템", sub: "감지하고, 판단하고, 작동하기",
    body: `
      <p class="lede">야간 조명, 온도 조절기, 휴대 전화, 로봇 청소기는 모두 똑같은 세 가지를 합니다. 무언가를 감지하고, 무엇을 할지 결정하고, 행동합니다.</p>
      <p>이 단원은 전자 제품을 <b>피드백</b>이 있거나 없는 입력, 처리, 출력의 <b>시스템</b>으로 다룹니다. <b>분압기</b> 속 <b>센서</b>로 입력을 만들고, <b>트랜지스터</b>로 부하를 켜고 끄며, <b>논리 게이트</b>와 <b>마이크로컨트롤러</b>(<b>ADC</b> 입력과 <b>PWM</b> 출력)로 결정을 내리고, <b>액추에이터</b>(LED마다 필요한 저항 포함)를 구동하며, 이 모두에 <b>배터리</b>로 전력을 공급합니다.</p>
      <p>마지막에는 온실 환기팬을 위한 폐루프 제어기를 설계합니다.</p>`,
    cam: { target: [ST.ipo, 2.4, 0], az: 10, el: 12, dist: 58 }, lit: 'b_process', look: {}, scene: 'ipo',
    fig: "입력, 처리, 출력",
  },
  {
    kicker: "A3.4 · IB 디자인 기술 HL", title: "시스템과 제어", sub: "입력, 처리, 출력, 개루프와 폐루프",
    body: `
      <p class="lede"><b>시스템</b>은 블록으로 그립니다. <b>입력</b>(센서나 스위치)은 세상의 변화를 전기 신호로 바꾸고, <b>처리</b>는 무엇을 할지 결정하며, <b>출력</b>(액추에이터)은 세상에 작용합니다.</p>
      ${tbl(['control', "작동 방식", 'examples'], M.LOOPS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p><b>개루프</b> 토스터는 빵이 어떤 상태이든 정해진 시간 동안 가열합니다. 간단하고 싸지만 스스로 바로잡을 수 없습니다. <b>폐루프</b> 온도 조절기는 방의 온도를 재서 설정 온도를 유지하도록 히터를 켜고 끕니다. 출력이 입력으로 <b>되먹임</b>됩니다.</p>
      <p>폐루프는 비용이 더 들지만(센서, 더 많은 처리) 열어 둔 문 같은 외란에 대처할 수 있습니다. 그림에서 신호는 먼저 블록을 한 번 지나가고(개루프), 그다음 피드백 경로를 돌아 다시 지나갑니다(폐루프).</p>`,
    cam: { target: [ST.ipo, 2.2, 0], az: 0, el: 8, dist: 56 }, lit: 'feedback', look: {}, scene: 'ipo',
    fig: "개루프, 그다음 폐루프",
  },
  {
    kicker: "A3.4 · IB 디자인 기술 HL", title: "전위 분배기", sub: "저항을 전압으로 바꾸기",
    body: `
      <p class="lede">대부분의 센서는 <b>저항</b>이 변하지만, 처리 회로에는 변하는 <b>전압</b>이 필요합니다. 전원에 직렬로 연결한 저항 두 개는 저항의 비로 전압을 나눕니다. 이것이 <b>분압기</b>입니다.</p>
      <div class="eq">${tex(String.raw`V_\text{out} = V_\text{in}\times\frac{R_2}{R_1 + R_2}`)}</div>
      <p>여기서 <i>V</i><sub>out</sub>은 아래쪽 저항 <i>R</i><sub>2</sub>의 양단에서 얻습니다. 전원이 ${D.vin} V이고 <i>R</i><sub>1</sub> = ${D.r1} kΩ, <i>R</i><sub>2</sub> = ${D.r2} kΩ이면 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`V_\text{out} = ${D.vin}\times\frac{${D.r2}}{${D.r1} + ${D.r2}} = ${f(D.vout, 2)}\ \text{V}`)}</div>
      <p>그림에서 <i>R</i><sub>2</sub>는 ${M.DIV_R2[0]}에서 ${M.DIV_R2[1]} kΩ까지 움직이는 가변 저항입니다. <i>R</i><sub>1</sub>에 비해 클수록 전원에서 차지하는 몫이 커져, <i>V</i><sub>out</sub>은 ${f(M.vdiv(D.vin, D.r1, M.DIV_R2[0]), 2)} V에서 ${f(M.vdiv(D.vin, D.r1, M.DIV_R2[1]), 2)} V로 올라갑니다. 두 저항이 같으면 <i>V</i><sub>out</sub>은 전원의 절반입니다.</p>`,
    cam: { target: [ST.divider - 0.5, 3.8, 0], az: 0, el: 6, dist: 42 }, lit: 'meter', look: {}, scene: 'divider',
    fig: "전위 분배기와 그 출력",
  },
  {
    kicker: "A3.4 · IB 디자인 기술 HL", title: "센서", sub: "LDR, 서미스터, 스위치",
    body: `
      <p class="lede">센서를 분압기에 넣으면 출력 전압이 세상을 따라 변합니다.</p>
      <p><b>광의존 저항</b>(LDR)은 어두울 때 약 ${L.dark} kΩ에서 밝은 빛에서는 약 ${L.bright} kΩ으로 내려갑니다. LDR을 ${L.rf} kΩ 저항 아래쪽에 두고 ${L.vin} V 전원에 연결하면 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\text{bright: } ${L.vin}\times\frac{${L.bright}}{${L.rf}+${L.bright}} = ${f(L.vBright, 2)}\ \text{V}, \qquad \text{dark: } ${L.vin}\times\frac{${L.dark}}{${L.rf}+${L.dark}} = ${f(L.vDark, 2)}\ \text{V}`)}</div>
      <p>그래서 <i>V</i><sub>out</sub>은 어두울 때 높습니다. 야간 조명의 입력입니다. 둘의 위치를 바꾸면 밝을 때 높아집니다.</p>
      <p><b>NTC 서미스터</b>는 따뜻해질수록 저항이 줄어듭니다. 25 °C에서 ${N.r25} kΩ, 50 °C에서 ${f(M.ntcR(50), 2)} kΩ입니다. ${N.rf} kΩ 저항 위쪽에 두면 <i>V</i><sub>out</sub>은 온도에 따라 ${f(M.ntcV(25), 2)} V에서 ${f(M.ntcV(50), 2)} V로 오릅니다. 화재 경보기나 팬 제어기의 입력입니다.</p>
      ${tbl(['switch', "작동 방식"], M.SWITCHES.map(([n, d]) => [`<b>${n}</b>`, d]))}
      <p>스위치는 켜짐과 꺼짐, 두 상태만 줍니다. 디지털 입력입니다. 분압기는 연속된 범위를 줍니다. 아날로그 입력입니다.</p>`,
    cam: { target: [ST.sensors + 0.3, 3.8, 0], az: 0, el: 6, dist: 46 }, lit: 'ldr', look: {}, scene: 'sensors',
    fig: "전위 분배기 속의 LDR",
  },
  {
    kicker: "A3.4 · IB 디자인 기술 HL", title: "스위치로서의 트랜지스터", sub: "작은 전류로 큰 전류를 켜고 끄기",
    body: `
      <p class="lede">센서의 분압기는 아주 작은 전류만 공급할 수 있어서, 램프를 켜거나 모터를 돌리기에는 부족합니다. <b>트랜지스터</b>는 그 작은 전류로 더 큰 전류를 켜고 끕니다.</p>
      <p><b>NPN 바이폴라 트랜지스터</b>에서는 <b>베이스</b>(B)로 흐르는 전류가 <b>컬렉터</b>(C)에서 <b>이미터</b>(E)로 최대 <i>h</i><sub>FE</sub>배 큰 전류가 흐르게 합니다. 베이스 전압이 약 ${Tr.vbe} V보다 낮으면 베이스 전류가 흐르지 않고 트랜지스터는 꺼져 있습니다.</p>
      <p>여기서는 ${Tr.vs} V 전원이 ${Tr.rl} Ω 저항을 거쳐 빨간색 LED(${Tr.vf} V)를 구동합니다. 완전히 켜지면(트랜지스터 양단에 약 ${Tr.vce} V가 남음) LED가 끌어 쓰는 전류는 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`I_C = \frac{${Tr.vs} - ${Tr.vf} - ${Tr.vce}}{${Tr.rl}} = ${f(Tr.isat, 1)}\ \text{mA}`)}</div>
      <p><i>h</i><sub>FE</sub> = ${Tr.hfe}이면 베이스 전류 ${f(Tr.ibNeed, 3)} mA가 필요하고, ${Tr.rb} kΩ 베이스 저항을 지나려면 다음 전압이 필요합니다.</p>
      <div class="eq">${tex(String.raw`V_\text{in} = ${Tr.vbe} + ${f(Tr.ibNeed, 3)}\ \text{mA}\times${Tr.rb}\ \text{k}\Omega = ${f(Tr.vinNeed, 2)}\ \text{V}`)}</div>
      <p>그 이상이면 트랜지스터는 <b>포화</b>되어 닫힌 스위치가 됩니다. 어두울 때 LDR 분압기의 ${f(L.vDark, 2)} V면 충분합니다. <b>MOSFET</b>은 같은 일을 전압만으로 켜고, 입력 전류가 거의 없으며, 모터 같은 큰 부하에 알맞습니다.</p>`,
    cam: { target: [ST.transistor - 2, 3.8, 0], az: 0, el: 6, dist: 48 }, lit: 'npn', look: {}, scene: 'transistor',
    fig: "LED를 켜고 끄는 트랜지스터",
  },
  {
    kicker: "A3.4 · IB 디자인 기술 HL", title: "논리 게이트", sub: "1과 0으로 내리는 결정",
    body: `
      <p class="lede">디지털 신호는 <b>1</b>(높음, 켜짐)과 <b>0</b>(낮음, 꺼짐)의 두 상태를 가집니다. <b>논리 게이트</b>는 이들을 결합합니다. <b>진리표</b>는 입력의 모든 조합에 대한 출력을 나열합니다.</p>
      ${tbl(['A', 'B', 'AND', 'OR', 'NAND', 'NOR', 'XOR'], M.INPUTS.map(([a, b]) => [a, b, M.GATES.AND(a, b), M.GATES.OR(a, b), M.GATES.NAND(a, b), M.GATES.NOR(a, b), M.GATES.XOR(a, b)].map(String)))}
      ${tbl(['A', 'NOT'], tt(M.GATES.NOT, false))}
      <p><b>AND</b>는 입력이 모두 1일 때만 1이고, <b>OR</b>는 하나라도 1이면 1이며, <b>NOT</b>은 뒤집습니다. <b>NAND</b>와 <b>NOR</b>는 AND와 OR 뒤에 NOT이 붙은 것이고, <b>XOR</b>는 입력이 다르면 1입니다.</p>
      <p>게이트를 결합해 결정을 만듭니다. 자동차 실내등은 운전석 문 OR 조수석 문이 열리면 켜지고, 프레스는 보호 덮개가 닫혀 있고 AND 버튼이 눌려 있을 때만 작동하며, 경보기는 (문이 열렸거나 OR 창문이 깨졌고) AND 경보가 설정되어 있으면 울립니다. 어떤 논리든 NAND 게이트만으로 만들 수 있으며, 칩은 이렇게 만들어집니다.</p>`,
    cam: { target: [ST.logic + 0.4, 2.4, 0], az: 0, el: 6, dist: 40 }, lit: 'g_AND', look: {}, scene: 'logic',
    fig: "AND, OR, NOT 게이트",
  },
  {
    kicker: "B3.4 · IB 디자인 기술 HL", title: "마이크로컨트롤러", sub: "프로그램할 수 있는 과정, ADC와 PWM",
    body: `
      <p class="lede"><b>마이크로컨트롤러</b>는 칩 하나에 프로세서, 메모리, 입출력 핀이 들어 있는 작은 컴퓨터입니다. 동작은 프로그램이므로 값싼 칩 하나가 게이트로 가득한 기판을 대신하며, 설계는 코드를 다시 써서 바꿉니다.</p>
      <p><b>아날로그–디지털 변환기</b>(ADC)는 전압을 수로 읽습니다. 기준 전압이 ${A.vref} V인 ${A.bits}비트 ADC는 0에서 ${A.vref} V까지를 2<sup>${A.bits}</sup> = ${A.levels}단계로 나누며, 한 단계는 약 ${f(A.step, 2)} mV입니다. 분압기의 ${f(A.vin, 2)} V는 다음과 같이 읽힙니다.</p>
      <div class="eq">${tex(String.raw`\frac{${f(A.vin, 2)}}{${A.vref}}\times${A.levels - 1} \approx ${A.read}`)}</div>
      <p>마이크로컨트롤러의 출력은 디지털, 곧 켜짐 또는 꺼짐입니다. LED를 어둡게 하거나 모터를 느리게 하려면 <b>펄스 폭 변조</b>(PWM)를 씁니다. 출력을 빠르게 켜고 끄면서 <b>듀티비</b>, 곧 한 주기에서 켜져 있는 비율을 바꿉니다. ${P.f} Hz에서는 주기가 ${P.period} ms이고, 듀티비 ${r0(P.duty * 100)}%는 매 주기 중 ${P.on} ms 동안 켜져 있으며 평균은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`V_\text{avg} = ${r0(P.duty * 100)}\%\times${P.v}\ \text{V} = ${f(P.avg, 2)}\ \text{V}`)}</div>
      <p>LED는 눈에 보이지 않을 만큼 빠르게 깜박이므로 더 어둡게 보이고, 모터는 관성이 펄스를 매끄럽게 하여 느린 속도로 만듭니다. 스위치가 늘 완전히 켜지거나 완전히 꺼지므로 낭비되는 전력이 적습니다.</p>`,
    cam: { target: [ST.micro + 0.2, 3.6, 0], az: 0, el: 6, dist: 50 }, lit: 'pwm', look: {}, scene: 'micro',
    fig: "PWM: 듀티비와 평균 전압",
  },
  {
    kicker: "B3.4 · IB 디자인 기술 HL", title: "액추에이터", sub: "모터, 서보, LED",
    body: `
      ${tbl(['actuator', "하는 일"], M.ACTUATORS.map(([n, d]) => [`<b>${n}</b>`, d]))}
      <p><b>LED</b>에는 <b>직렬 저항</b>이 필요합니다. 순방향 전압에 이르면 전류가 가파르게 늘어 타 버리기 때문입니다. 저항이 전원의 나머지 전압을 받아 전류를 정합니다. 빨간색 LED(${Le.vf} V)를 ${Le.vs} V 전원에서 ${Le.i} mA로 켜려면 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`R = \frac{V_s - V_f}{I} = \frac{${Le.vs} - ${Le.vf}}{${Le.i / 1000}} = ${r0(Le.r)}\ \Omega`)}</div>
      <p>저항에는 표준값(E12 계열)이 있으므로 그다음으로 큰 값인 ${Le.e12} Ω을 고릅니다. 전류가 최대치보다 안전하게 낮은 ${f(Le.i2, 1)} mA로 유지되고, 저항은 <i>I</i>²<i>R</i> = ${f(Le.p, 3)} W를 소비하므로 ¼ W 저항이면 충분합니다.</p>
      <p>취미용 <b>서보</b>는 20 ms마다 보내는 펄스가 정한 각도를 유지합니다. 그림에서 ${M.SERVO.min} ms 펄스는 0°, ${M.SERVO.max} ms는 ${M.SERVO.deg}°이므로 ${f((M.SERVO.min + M.SERVO.max) / 2, 1)} ms이면 ${r0(M.servoDeg((M.SERVO.min + M.SERVO.max) / 2))}°의 중앙에 옵니다. 모터, 솔레노이드, 릴레이는 큰 전류를 끌어 쓰고 꺼질 때 전압 스파이크가 생기므로, 보호 다이오드를 단 트랜지스터를 통해 구동합니다.</p>`,
    cam: { target: [ST.actuators - 1, 3.2, 0], az: 0, el: 6, dist: 48 }, lit: 'rseries', look: {}, scene: 'actuators',
    fig: "저항이 달린 LED, 그리고 서보",
  },
  {
    kicker: "B3.4 · IB 디자인 기술 HL", title: "전원", sub: "전지, 용량, 수명",
    body: `
      <p class="lede">휴대용 제품은 <b>전지</b>로 작동하며, <b>배터리</b>는 전지 여러 개를 묶은 것입니다. <b>직렬</b>로 연결한 전지는 전압이 더해지고, <b>병렬</b>로 연결한 전지는 전압은 그대로이고 용량이 더해집니다.</p>
      ${tbl(['cell', 'voltage', 'type', "일반적인 용량(mAh)"], M.CELLS.map(([n, v, t, c]) => [n, `${v} V`, t, `${c}`]))}
      <p>${Pk.v} V AA 전지 네 개를 직렬로 연결하면 ${Pk.n} × ${Pk.v} = ${Pk.V} V이고, 용량은 그대로 ${Pk.mah} mAh입니다. mAh로 나타낸 <b>용량</b>은 전류 × 시간이므로, ${Pk.i} mA를 쓰는 기기는 다음 시간 동안 작동합니다.</p>
      <div class="eq">${tex(String.raw`t = \frac{\text{capacity}}{\text{current}} = \frac{${Pk.mah}\ \text{mAh}}{${Pk.i}\ \text{mA}} = ${Pk.hours}\ \text{h}`)}</div>
      <p>(실제로는 더 짧습니다. 큰 전류에서나 추울 때는 용량이 줄어듭니다.) 저장된 에너지는 ${Pk.V} V × ${Pk.mah / 1000} Ah = ${Pk.wh} Wh입니다.</p>
      <p>전원을 고를 때는 전압, 용량, 크기와 질량, 비용, 재충전 가능 여부, 안전(리튬 이온 전지에는 보호 회로가 필요합니다), 폐기를 따집니다. 어댑터를 통한 교류 전원은 고정된 제품에, 충전식 배터리를 곁들인 태양 전지는 야외 제품에 알맞습니다.</p>`,
    cam: { target: [ST.power + 2.5, 4, 0], az: 0, el: 6, dist: 50 }, lit: 'packv', look: {}, scene: 'power',
    fig: "직렬로 연결한 전지, 방전되는 전지 묶음",
  },
  {
    kicker: "B3.4 · IB 디자인 기술 HL", title: "전자 시스템 고르기", sub: "온실 환기팬 제어기",
    body: `
      <p class="lede">온실은 과열되면 안 됩니다. 폐루프 제어기는 너무 더우면 팬을 켜고, 식으면 다시 끕니다.</p>
      <ul>
        <li><b>입력</b>: ${N.vin} V에 연결된 ${N.rf} kΩ 저항 위의 NTC 서미스터. ${Fa.on} °C에서 서미스터는 ${f(Fa.r, 2)} kΩ이고 <i>V</i><sub>out</sub> = ${N.vin} × ${N.rf} ÷ (${f(Fa.r, 2)} + ${N.rf}) = ${f(Fa.v, 2)} V입니다.</li>
        <li><b>처리</b>: 마이크로컨트롤러가 ${A.bits}비트 ADC로 이를 ${Fa.adc}으로 읽고, ${Fa.off} °C에서는 ${Fa.adcOff}로 읽습니다.</li>
        <li><b>출력</b>: 팬을 켜고 끄는 MOSFET(교류 전원 팬이라면 릴레이).</li>
      </ul>
      <p>팬이 한 온도에서 켜지고 꺼진다면, 공기 온도가 그 근처에 있는 동안 계속 깜박이듯 켜졌다 꺼졌다 할 것입니다. 그래서 프로그램은 임계값을 둘 둡니다. <b>${Fa.on} °C에서 켜고 ${Fa.off} °C에서 끕니다</b>. 이 간격을 <b>히스테리시스</b>라고 합니다. 그림은 팬이 꺼져 있을 때 오르고 켜져 있을 때 내리는 온도를 두 선 사이에 그립니다.</p>
      <p>비교기와 트랜지스터로 된 고정 회로 대신 마이크로컨트롤러를 고르는 것은 임계값을 코드로 바꿀 수 있고, 데이터를 기록하거나 디스플레이를 더할 수 있으며, 비용이 적게 들기 때문입니다. 순수한 아날로그 회로는 만들고 인증하기가 더 간단할 것입니다. 어느 쪽이든 설계자는 센서의 범위, 액추에이터의 전류, 전원, 제품의 환경(습기, 열)을 확인합니다.</p>`,
    cam: { target: [ST.choose, 4.4, 0], az: 0, el: 6, dist: 52 }, lit: 'temp', look: {}, scene: 'choose',
    fig: "두 임계값 사이로 유지되는 온실 온도",
  },
];

export const PLATES = {
  b_input: { text: "입력: 센서나 스위치가 세상의 변화를 신호로 바꿉니다.", facts: () => [['examples', "LDR, 서미스터, 스위치, 마이크"]] },
  b_process: { text: "처리: 출력이 무엇을 할지 결정합니다.", facts: () => [['examples', "트랜지스터, 논리 게이트, 마이크로컨트롤러"]] },
  b_output: { text: "출력: 액추에이터가 세상에 작용합니다.", facts: () => [['examples', "모터, LED, 부저, 히터"]] },
  signal: { text: "블록에서 블록으로 전해지는 신호.", facts: s => [['loop', M.U(s, 'ipo') < 0.5 ? 'open' : 'closed']] },
  feedback: { text: "피드백: 출력을 측정해 되먹임하므로 시스템이 스스로 바로잡을 수 있습니다.", facts: s => [['loop', M.U(s, 'ipo') < 0.5 ? "열림: 없음" : 'closed']] },
  battery: { text: "전원.", facts: () => [['V_in', `${D.vin} V`]] },
  dwires: { text: "직렬 회로: 두 저항에 같은 전류가 흐릅니다.", facts: s => [['current', `${f(D.vin / (D.r1 + M.r2At(M.U(s, 'divider'))), 3)} mA`]] },
  r1: { text: "R1, 위쪽의 고정 저항.", facts: () => [['R1', `${D.r1} kΩ`]] },
  r2: { text: "R2, 아래쪽의 가변 저항.", facts: s => [['R2', `${f(M.r2At(M.U(s, 'divider')), 1)} kΩ`]] },
  meter: { text: "R2 양단의 V_out: V_in × R2 ÷ (R1 + R2).", facts: s => [['V_out', `${f(M.vdiv(D.vin, D.r1, M.r2At(M.U(s, 'divider'))), 2)} V`]] },
  supply5: { text: "전원.", facts: () => [['V_in', `${L.vin} V`]] },
  rfixed: { text: "분압기 위쪽의 고정 저항.", facts: () => [['R', `${L.rf} kΩ`]] },
  ldr: { text: "광의존 저항: 빛이 늘어나면 저항이 줄어듭니다.", facts: s => [["현재 R", `${f(M.ldrR(M.lightAt(M.U(s, 'sensors'))), 1)} kΩ`], ['range', `${L.bright}–${L.dark} kΩ`]] },
  lamp: { text: "LDR에 닿는 빛.", facts: s => [['light', `${r0(100 * M.lightAt(M.U(s, 'sensors')))}%`]] },
  vldr: { text: "LDR 양단의 V_out: 어두우면 높고 밝으면 낮습니다.", facts: s => [['V_out', `${f(M.vdiv(L.vin, L.rf, M.ldrR(M.lightAt(M.U(s, 'sensors')))), 2)} V`]] },
  npn: { text: "NPN 트랜지스터: 베이스 전류가 컬렉터 전류를 켜고 끕니다.", facts: s => { const v = M.vinAt(M.U(s, 'transistor')), { ib, ic } = M.trAt(v); return [['V_in', `${f(v, 2)} V`], ['I_B', `${f(ib, 3)} mA`], ['I_C', `${f(ic, 1)} mA`]]; } },
  twires: { text: "컬렉터 회로: 전원, 저항, LED, 트랜지스터.", facts: () => [['supply', `${Tr.vs} V`], ['resistor', `${Tr.rl} Ω`]] },
  tled: { text: "컬렉터 전류로 켜진 LED.", facts: () => [["완전히 켜짐", `${f(Tr.isat, 1)} mA`]] },
  tin: { text: "입력 전압과 베이스 저항.", facts: () => [['R_B', `${Tr.rb} kΩ`], ["이 값 이상에서 완전히 켜짐", `${f(Tr.vinNeed, 2)} V`]] },
  ...Object.fromEntries(['AND', 'OR', 'NOT'].map(n => [`g_${n}`, { text: `${n} 게이트.`, facts: s => { const [a, b] = M.logicAt(M.U(s, 'logic')); return n === 'NOT' ? [['A', `${a}`], ['Q', `${M.GATES.NOT(a)}`]] : [['A', `${a}`], ['B', `${b}`], ['Q', `${M.GATES[n](a, b)}`]]; } }])),
  mcu: { text: "마이크로컨트롤러: 칩 하나에 프로세서, 메모리, 입출력 핀.", facts: () => [['ADC', `${A.bits}비트, ${A.levels}단계`]] },
  pled: { text: "PWM으로 구동하는 LED: 밝기가 듀티비를 따라갑니다.", facts: s => [['duty', `${r0(100 * M.dutyAt(M.U(s, 'micro')))}%`]] },
  pwm: { text: "PWM 신호: 주파수는 일정하고 듀티비가 변합니다.", facts: s => [['frequency', `${P.f} Hz`], ['period', `${P.period} ms`], ['duty', `${r0(100 * M.dutyAt(M.U(s, 'micro')))}%`]] },
  avg: { text: "평균 전압: 듀티비 × 5 V.", facts: s => [['average', `${f(P.v * M.dutyAt(M.U(s, 'micro')), 2)} V`]] },
  ledckt: { text: "LED 회로: 전원, 직렬 저항, LED.", facts: () => [['supply', `${Le.vs} V`]] },
  rseries: { text: "직렬 저항이 LED의 전류를 정합니다.", facts: () => [['calculated', `${r0(Le.r)} Ω`], ["선택한 값(E12)", `${Le.e12} Ω`], ['power', `${f(Le.p, 3)} W`]] },
  red_led: { text: "빨간색 LED.", facts: () => [['V_f', `${Le.vf} V`], ['I', `${f(Le.i2, 1)} mA`]] },
  servo: { text: "서보: 제어 펄스의 폭이 각도를 정합니다.", facts: s => { const ms = M.pulseAt(M.U(s, 'actuators')); return [['pulse', `${f(ms, 2)} ms`], ['angle', `${r0(M.servoDeg(ms))}°`]]; } },
  dial: { text: "서보가 움직이는 각도 범위.", facts: () => [['range', `0–${M.SERVO.deg}°`]] },
  cells: { text: "직렬로 연결한 AA 전지: 전압이 더해집니다.", facts: s => [['cells', `${M.cellsAt(M.U(s, 'power'))}`]] },
  packv: { text: "묶음의 전압.", facts: s => [['V', `${f(Pk.v * M.cellsAt(M.U(s, 'power')), 1)} V`], ['capacity', `${Pk.mah} mAh`]] },
  drain: { text: "기기가 일정한 전류를 쓸 때 남는 전하량.", facts: () => [['current', `${Pk.i} mA`], ['life', `${Pk.hours} h`]] },
  temp: { text: "온실 온도: 팬이 꺼져 있으면 오르고, 켜져 있으면 내립니다.", facts: s => [['now', `${f(M.tempAt(M.U(s, 'choose')), 1)} °C`], ['fan', M.fanOn(M.U(s, 'choose')) ? 'on' : 'off']] },
  ontemp: { text: `팬이 ${Fa.on} °C에서 켜집니다.`, facts: () => [['V_out', `${f(Fa.v, 2)} V`], ['ADC', `${Fa.adc}`]] },
  offtemp: { text: `팬이 ${Fa.off} °C에서 꺼집니다.`, facts: () => [['V_out', `${f(Fa.voff, 2)} V`], ['ADC', `${Fa.adcOff}`]] },
  fan: { text: "환기팬, 시스템의 출력.", facts: s => [['state', M.fanOn(M.U(s, 'choose')) ? 'on' : 'off']] },
  bead: { text: "NTC 서미스터 비드: 시스템의 센서.", facts: s => [['R', `${f(M.ntcR(M.tempAt(M.U(s, 'choose'))), 2)} kΩ`]] },
};
