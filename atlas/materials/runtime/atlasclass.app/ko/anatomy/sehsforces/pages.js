// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const jump = s => M.jumpAt(M.U(s, 'third'));
const sprintT = s => M.sprintT(M.U(s, 'sprint'));
const SHOE_LABEL = `${M.SHOE.m} kg 선수`;
const shotT = s => M.S_T * M.smooth(0.08, 0.74, M.U(s, 'flight'));

export const PAGES = [
  {
    kicker: "11장", title: "스포츠에서의 힘", sub: "스칼라와 벡터, 이동 거리와 변위",
    body: `
      <p class="lede">스포츠의 모든 움직임은 몸이나 물체가 밀리고 당겨지는 것입니다. 생체 역학은 그 움직임을 몇 가지 양으로 설명하며, 각 양에서 가장 먼저 알아야 할 것은 방향이 있는지 여부입니다.</p>
      <ul>
        <li><b>스칼라</b>는 크기만 있습니다. 이동 거리, 속력, 질량, 시간, 에너지가 그렇습니다.</li>
        <li><b>벡터</b>는 크기와 방향이 있습니다. 변위, 속도, 가속도, 힘, 운동량이 그렇습니다. 화살표로 그립니다.</li>
      </ul>
      <p><b>이동 거리</b>는 지나온 경로의 길이입니다. <b>변위</b>는 출발점에서 도착점까지 위치가 바뀐 직선 거리로, 방향을 함께 갖습니다.</p>
      <p>그림에서 윙어(위에서 본 모습, 가상)는 ${M.RUN_S}초 동안 동쪽으로 ${M.LEGS[0][0]} m, 북쪽으로 ${M.LEGS[1][1]} m, 서쪽으로 ${-M.LEGS[2][0]} m 달립니다. 이동 거리는 ${M.LEG_LEN.join(' + ')} = ${M.DIST} m이지만 동쪽과 서쪽 구간이 상쇄되므로 변위는 북쪽으로 ${M.DISP} m입니다.</p>
      <div class="eq">${tex(String.raw`\text{speed} = \frac{\text{distance}}{\text{time}} = \frac{${M.DIST}}{${M.RUN_S}} = ${f(M.SPEED_AVG, 1)}\ \text{m/s} \qquad \text{velocity} = \frac{\text{displacement}}{\text{time}} = \frac{${M.DISP}}{${M.RUN_S}} = ${f(M.VEL_AVG, 1)}\ \text{m/s north}`)}</div>
      <p>${M.LAP} m 트랙을 한 바퀴 돌면 이동 거리는 ${M.LAP} m이고 변위는 0이므로, 아무리 빨리 달려도 한 바퀴의 평균 속도는 0입니다. 벡터는 머리와 꼬리를 이어 더합니다. 빨간 변위 화살표는 세 구간 화살표의 합입니다.</p>`,
    cam: { target: [ST.vectors - 1.9, 4.2, 0], az: -6, el: 8, dist: 50 }, lit: 'displacement', look: {}, scene: 'vectors',
    fig: "거리와 변위",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "변위, 속도, 가속도: 100 m", sub: "구간 기록, 속도–시간 그래프, 스프린터가 가속을 멈추는 때",
    body: `
      <p class="lede">100 m 경주는 운동학의 모든 것을 보여 주는 수업입니다. 스프린터는 정지 상태에서 출발해 세게 가속하고, 경주의 후반은 거의 일정한 속력으로 보냅니다.</p>
      <p><b>속도</b>는 변위의 변화율이고, <b>가속도</b>는 속도의 변화율(m/s²)입니다. 속도–시간 그래프에서 기울기는 가속도, 선 아래 넓이는 변위입니다.</p>
      <p>그림은 가상의 엘리트 스프린터를 표준 지수 스프린트 곡선으로 모형화하며, 최고 속력은 ${M.SPRINT.vmax} m/s입니다. 이 모형으로 계산한 10 m마다의 시간은 다음과 같습니다.</p>
      ${tbl(['to', "시간 (s)", "10 m 구간 기록(s)", "평균 속력(m/s)"], M.SPLITS.map(s => [`${s.x} m`, f(s.t, 2), f(s.split, 2), f(s.vbar, 2)]))}
      <p>처음 10 m에는 ${f(M.SPLITS[0].split, 2)}초가 걸리고, 그 뒤 10 m마다 시간이 줄어 구간 기록이 ${f(M.SPLITS[9].split, 2)}초 근처에서 안정됩니다. 달린 ${f(M.T100, 2)}초에 반응 시간 ${M.SPRINT.react}초를 더하면 총성부터의 기록은 ${f(M.TIME100, 2)}초입니다.</p>
      <p>가속도는 출발에서 가장 크고(여기서는 ${f(M.A0, 1)} m/s²), 그래서 출발대에서의 추진 구간이 그토록 중요합니다. 약 50–60 m에서는 거의 0이 됩니다. 실제 스프린터는 끝 근처에서 조금 <i>감속</i>하며, 우승자는 흔히 가장 적게 느려진 사람입니다.</p>`,
    cam: { target: [ST.sprint, 4.4, 0], az: -6, el: 8, dist: 62 }, lit: 'velocity', look: {}, scene: 'sprint',
    fig: "100 m 단거리 달리기",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "뉴턴의 제1법칙과 제2법칙", sub: "관성, 스프린트 출발에서의 F = ma",
    body: `
      <p class="lede">뉴턴의 법칙은 힘과 운동을 연결합니다. 처음 두 법칙은 선수의 속도가 언제, 얼마나 바뀌는지를 말합니다.</p>
      <p><b>첫째 법칙(관성).</b> 물체는 균형이 맞지 않는 힘(알짜힘)이 작용하지 않는 한 정지해 있거나 일정한 속도로 직선 운동을 합니다. 페널티 지점의 공은 차기 전까지 그대로 있고, 최고 속력의 스프린터는 계속 가기 위해 앞으로 향하는 알짜힘이 필요 없으며 저항과 균형을 이룰 만큼의 힘만 있으면 됩니다.</p>
      <p><b>둘째 법칙.</b> 물체의 가속도는 알짜힘에 비례하고 같은 방향입니다.</p>
      <div class="eq">${tex(String.raw`F_{\text{net}} = ma`)}</div>
      <p>그림은 출발대를 떠나는 스프린터의 자유 물체 도형입니다. 무게(${f(M.W_SPRINT)} N)와 트랙의 수직 항력은 수직 방향으로 균형을 이루므로 수직 가속도는 없습니다. 수평 방향에서는 트랙이 스파이크에 가하는 마찰력이 균형을 이루지 않습니다. 질량 ${M.SPRINT.m} kg과 모형의 출발 가속도 ${f(M.A0, 2)} m/s²로 계산하면</p>
      <div class="eq">${tex(String.raw`F = ma = ${M.SPRINT.m} \times ${f(M.A0, 2)} = ${f(M.F_START)}\ \text{N}`)}</div>
      <p>속력이 붙으면 알짜힘은 줄어듭니다. ${M.T_1S}초 뒤 ${f(M.F_1S)} N, ${M.T_4S}초 뒤 ${f(M.F_4S)} N입니다. 속도(파랑)는 계속 오르지만 점점 더 천천히 오릅니다. 더 무거운 선수는 같은 가속도를 내려면 더 큰 힘이 필요합니다. 이것이 질량으로 재는 관성입니다.</p>`,
    cam: { target: [ST.newton - 3.4, 3.4, 0], az: -6, el: 8, dist: 46 }, lit: 'netforce', look: {}, scene: 'newton',
    fig: "스프린트 출발의 자유 물체 도형",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "뉴턴의 셋째 법칙과 지면 반력", sub: "점프에서의 작용과 반작용",
    body: `
      <p class="lede">선수는 자신을 되밀어 주는 무언가를 밀어야만 가속할 수 있습니다. 되미는 것은 보통 땅입니다.</p>
      <p><b>셋째 법칙.</b> 물체 A가 물체 B에 힘을 가하면 B도 A에 크기가 같고 방향이 반대인 힘을 가합니다. 두 힘은 <i>서로 다른</i> 물체에 작용하므로 결코 상쇄되지 않습니다.</p>
      <p>그림에서 점퍼는 땅을 아래로 밀고(파랑), 땅은 같은 크기의 힘으로 선수를 위로 밉니다. 이것이 <b>지면 반력(GRF)</b>(빨강)입니다. 가만히 서 있을 때 GRF는 선수의 무게 ${f(M.J_W)} N과 같고 알짜힘은 0입니다.</p>
      <p>점프하려면 더 세게 밉니다. 평균 GRF를 가상의 ${M.JUMP.F} N으로 하고 ${M.JUMP.push}초 동안 작용하면</p>
      <div class="eq">${tex(String.raw`F_{\text{net}} = ${M.JUMP.F} - ${f(M.J_W)} = ${f(M.J_NET)}\ \text{N} \qquad a = \frac{${f(M.J_NET)}}{${M.JUMP.m}} = ${f(M.J_A, 2)}\ \text{m/s}^2`)}</div>
      <div class="eq">${tex(String.raw`v = at = ${f(M.J_A, 2)} \times ${M.JUMP.push} = ${f(M.J_V, 2)}\ \text{m/s} \qquad h = \frac{v^2}{2g} = ${f(M.J_H, 2)}\ \text{m}`)}</div>
      <p>지구도 선수의 힘을 느끼지만 질량이 워낙 커서 가속도는 측정할 수 없을 만큼 작습니다. 같은 법칙이 수영 선수(물을 뒤로 밀기), 조정 선수(물에 닿은 노), 스프린터(트랙을 뒤쪽 아래로 밀면 트랙이 앞쪽 위로 밀어 줌)를 움직입니다.</p>`,
    cam: { target: [ST.third - 0.4, 4.0, 0], az: -8, el: 8, dist: 40 }, lit: 'grf', look: {}, scene: 'third',
    fig: "점프에서의 작용과 반작용",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "운동량과 충격량", sub: "부드러운 착지, 뻣뻣한 착지, 태클",
    body: `
      <p class="lede">운동량은 움직이는 질량이며, 이를 바꾸려면 힘이 일정 시간 작용해야 합니다. 그 시간이 얼마나 긴지가 필요한 힘의 크기를 정합니다.</p>
      <div class="eq">${tex(String.raw`p = mv \qquad \text{impulse} = F\,\Delta t = \Delta p`)}</div>
      <p><b>운동량</b>(kg m/s)은 벡터입니다. <b>충격량</b>(N s)은 힘–시간 그래프 아래의 넓이이며 운동량의 변화와 같습니다.</p>
      <p><b>착지.</b> 질량 ${M.DROP.m} kg의 선수가 높이 ${M.DROP.h} m의 상자에서 내려와 ${f(M.L_V, 2)} m/s로 착지하며, 없애야 할 운동량은 ${f(M.L_P)} kg m/s입니다. 어떻게 착지하든 충격량은 같지만 힘은 다릅니다.</p>
      ${tbl(['landing', "멈추는 데 걸리는 시간", "추가로 받는 평균 힘"], [["뻣뻣하게, 다리를 쭉 편 채", `${M.DROP.stiff} s`, `${f(M.F_STIFF)} N`], ["부드럽게, 무릎과 엉덩이를 굽힌 채", `${M.DROP.soft} s`, `${f(M.F_SOFT)} N`]])}
      <p>그림에서 두 힘–시간 곡선은 넓이가 같습니다. 관절을 굽히면 시간이 ${f(M.DROP.soft / M.DROP.stiff, 2)}배로 늘어나 힘이 ${f(M.DROP.soft / M.DROP.stiff, 2)}배 작아집니다. 같은 원리가 충격 완충 매트, 패드 장갑, 공을 받을 때 손을 뒤로 “빼 주는” 동작을 설명합니다. (이 힘들은 체중에 더해집니다.)</p>
      <p><b>태클.</b> 충돌에서는 전체 운동량이 보존됩니다. 질량 ${M.TACKLE.m1} kg의 포워드가 ${M.TACKLE.v1} m/s로 달리다가 반대 방향에서 ${-M.TACKLE.v2} m/s로 달려오는 질량 ${M.TACKLE.m2} kg의 백과 만나 함께 움직입니다.</p>
      <div class="eq">${tex(String.raw`v = \frac{${M.TACKLE.m1}\times${M.TACKLE.v1} + ${M.TACKLE.m2}\times(${M.TACKLE.v2})}{${M.TACKLE.m1}+${M.TACKLE.m2}} = \frac{${M.T_P1} - ${-M.T_P2}}{${M.TACKLE.m1 + M.TACKLE.m2}} = ${f(M.T_V, 2)}\ \text{m/s}`)}</div>
      <p>두 선수는 포워드의 방향으로 계속 움직입니다. 운동량이 더 큰 쪽이 충돌에서 이깁니다.</p>`,
    cam: { target: [ST.landing, 5.6, 0], az: -6, el: 8, dist: 62 }, lit: 'soft', look: {}, scene: 'landing',
    fig: "같은 충격량, 두 가지 착지",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "포물체 운동", sub: "포환던지기의 비행",
    body: `
      <p class="lede">포환이 손을 떠나면 선수는 더 이상 그 경로를 바꿀 수 없습니다. 중력만이(무거운 포환에는 공기 저항이 아주 작습니다) 떨어질 곳을 정합니다.</p>
      <p>던지는 순간의 속도를 서로 독립인 두 부분으로 다룹니다.</p>
      <ul>
        <li><b>수평</b>: 수평 방향의 힘이 없으므로 수평 속도는 일정합니다(첫째 법칙). 그림에서 같은 시간 간격으로 찍은 점들은 가로로 같은 간격입니다.</li>
        <li><b>수직</b>: 중력이 내내 ${M.G} m/s²로 포환을 아래로 가속시킵니다(둘째 법칙). 그래서 올라가는 동안 느려지고, 꼭대기에서 멈추고, 내려오면서 빨라집니다.</li>
      </ul>
      <p>가상의 던지기: ${M.SHOT.v} m/s, ${M.SHOT.deg}°, ${M.SHOT.h} m 높이에서 놓습니다.</p>
      <div class="eq">${tex(String.raw`v_x = ${M.SHOT.v}\cos${M.SHOT.deg}^\circ = ${f(M.S_VX, 2)}\ \text{m/s} \qquad v_y = ${M.SHOT.v}\sin${M.SHOT.deg}^\circ = ${f(M.S_VY, 2)}\ \text{m/s}`)}</div>
      <p>${f(M.S_VY, 2)} / ${M.G} = ${f(M.S_TUP, 2)}초 동안 올라가 ${f(M.S_TOP, 2)} m의 정점에 이르고, 모두 ${f(M.S_T, 2)}초 뒤에 떨어집니다(${M.SHOT.h} + ${f(M.S_VY, 2)}<i>t</i> − ½ × ${M.G}<i>t</i>² = 0을 풂). 사거리는 수평 속력에 비행 시간을 곱한 값입니다.</p>
      <div class="eq">${tex(String.raw`R = v_x\,t = ${f(M.S_VX, 2)} \times ${f(M.S_T, 2)} = ${f(M.S_R, 2)}\ \text{m}`)}</div>
      <p>경로는 <b>포물선</b>입니다. 공기 저항이 작은 한 멀리뛰기 선수의 질량 중심, 던지거나 찬 공, 다이버가 모두 포물선을 그립니다.</p>`,
    cam: { target: [ST.flight, 3.0, 0], az: -6, el: 6, dist: 58 }, lit: 'gravity', look: {}, scene: 'flight',
    fig: "포환의 비행",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "던지는 속력, 각도, 높이", sub: "투사체가 얼마나 멀리 가는지 결정하는 것",
    body: `
      <p class="lede">던지는 순간의 세 가지가 투사체의 사거리를 정합니다. 속력, 각도, 높이입니다. 속력이 가장 중요합니다.</p>
      <p>앞 페이지의 던지기(${M.SHOT.v} m/s, ${M.SHOT.deg}°, ${M.SHOT.h} m)에서 한 번에 한 요인씩 바꾸면</p>
      ${tbl(['release', "속력 (m/s)", 'angle', "높이 (m)", "도달 거리(m)"], M.CASES.map(c => [c.name, f(c.v, 1), `${c.deg}°`, f(c.h, 1), f(c.R, 2)]))}
      <ul>
        <li><b>속력</b>: 사거리는 대략 속력의 제곱에 따라 늘어나므로 1 m/s가 더해지면 ${f(M.CASES[1].R - M.CASES[0].R, 2)} m가 늘어납니다. 투척 선수들이 파워를 훈련하는 이유입니다.</li>
        <li><b>각도</b>: 던진 높이와 떨어지는 높이가 같으면 가장 좋은 각도는 45°입니다. 떨어지는 지점보다 높은 곳에서 던지면 가장 좋은 각도는 45°보다 <i>작습니다</i>. 이 던지기에서는 ${f(M.S_OPT, 1)}°로 ${f(M.S_OPT_R, 2)} m가 나옵니다. 실제로 포환던지기 선수는 37° 가까이에서 던지는데, 더 평평한 각도에서 더 빠르게 밀 수 있기 때문입니다.</li>
        <li><b>높이</b>: 더 높이 던지면 비행 시간이 길어지며, 키가 큰 투척 선수는 조금 유리합니다.</li>
      </ul>
      <p>멀리뛰기 선수는 약 18–22°로 도약하며 45°보다 훨씬 낮습니다. 도약 속력(여기서는 가상의 ${M.LONG.v} m/s)에서는 짧은 발 접촉 시간에 큰 수직 속도를 만들 수 없으므로 수평 속력을 지킵니다. 도약 각도 ${M.LONG.deg}°에 착지 높이가 같다면 질량 중심은 공중에서 ${f(M.LONG_R, 2)} m를 이동하며, 기록되는 점프는 도약판 앞의 거리와 착지 뒤의 거리를 더합니다.</p>`,
    cam: { target: [ST.release, 4.0, 0], az: -6, el: 6, dist: 58 }, lit: 'angle', look: {}, scene: 'release',
    fig: "던지는 각도에 따른 도달 거리",
  },
  {
    kicker: "B.2.1 · IB SEHS", title: "질량 중심", sub: "균형점, 포스베리 플롭",
    body: `
      <p class="lede">질량 중심은 물체 전체의 질량이 한 점에 모여 있다고 볼 수 있는 점입니다. 중력은 이 점을 통해 작용하며, 공중에서는 팔다리가 어떻게 움직이든 포물선을 그립니다.</p>
      <p>똑바로 서 있을 때 사람의 질량 중심은 대략 엉덩이 높이, 키의 약 55%이며 엉치뼈 바로 앞에 있습니다. 몸의 모양이 바뀔 때마다 움직이며, 몸을 접거나 활처럼 휘면 몸 <i>밖</i>에 놓일 수도 있습니다. 몸 질량에서 각 분절의 비율(근삿값)은 다음과 같습니다.</p>
      ${tbl(['segment', "체중에서 차지하는 비율"], M.SEG.map(([n, x]) => [n, `${Math.round(100 * x)}%`]))}
      <p><b>포즈버리 플롭.</b> 높이뛰기 선수는 머리부터 등을 바 쪽으로 향하게 해서 바를 넘고 몸을 활처럼 휘게 합니다. 머리, 팔, 다리가 바 양쪽 아래로 늘어지므로 몸의 모든 부분이 바 위를 지나가는데도 질량 중심은 바 <i>아래</i>로 지나갈 수 있습니다. 그림에서 휜 몸을 호로 모형화하면 넘는 순간 질량 중심은 ${M.FLOP.bar} m 바보다 ${f(M.COM_BELOW * 100)} cm 아래에 있습니다. 선수는 자신의 질량 중심이 올라가는 높이보다 높은 바를 넘습니다.</p>
      <p><b>안정성.</b> 질량 중심이 낮고 받침면이 넓을수록 물체는 안정합니다. 레슬링 선수는 몸을 낮추고 발을 넓게 벌리며, 세트 자세의 스프린터는 질량 중심을 받침면 가장자리에 가깝게 앞쪽으로 두어 앞으로 쓰러지듯 달려 나갑니다.</p>`,
    cam: { target: [ST.com - 2, 3.4, 0], az: -14, el: 10, dist: 44 }, lit: 'center', look: {}, scene: 'com',
    fig: "바 아래를 지나는 질량 중심",
  },
  {
    kicker: "B.2.1 · IB SEHS HL", title: "충돌과 반발 계수", sub: "공이 얼마나 잘 튀는지, 그리고 그것이 중요한 이유",
    body: `
      <p class="lede">공이 땅, 라켓, 배트에 부딪히면 운동 에너지 일부가 열, 소리, 변형으로 사라집니다. 반발 계수 <i>e</i>는 얼마나 튕기는 힘이 남는지를 나타냅니다.</p>
      <div class="eq">${tex(String.raw`e = \frac{\text{relative speed of separation}}{\text{relative speed of approach}} \qquad \text{dropped on a fixed surface: } e = \sqrt{\frac{h_{\text{bounce}}}{h_{\text{drop}}}}`)}</div>
      <p><i>e</i>는 0(완전 비탄성: 물체가 붙어 버림, 태클처럼)에서 1(완전 탄성: 에너지 손실 없음)까지입니다. 테니스 규정은 공을 콘크리트에 ${M.ITF.drop} cm 높이에서 떨어뜨려 시험하며, ${M.ITF.lo}에서 ${M.ITF.hi} cm 사이로 튀어 올라야 하므로 <i>e</i>는 ${f(M.E_LO, 2)}에서 ${f(M.E_HI, 2)} 사이입니다. 그림의 공은 ${M.BALL.bounce} cm 튀어 오릅니다.</p>
      <div class="eq">${tex(String.raw`e = \sqrt{\frac{${M.BALL.bounce}}{${M.BALL.drop}}} = ${f(M.E_BALL, 2)} \qquad v_{\text{in}} = ${f(M.V_IN, 2)}\ \text{m/s} \rightarrow v_{\text{out}} = ${f(M.V_OUT, 2)}\ \text{m/s}`)}</div>
      <p>튕길 때마다 이전 높이의 <i>e</i>² = ${f(M.E_BALL ** 2, 2)}배에 이릅니다. ${M.BALL.drop} cm, 그다음 ${[1, 2, 3].map(n => f(M.heightN(n))).join(', ')} cm입니다.</p>
      <p><i>e</i>는 두 표면, 충돌 속력, 온도에 따라 달라집니다. 스쿼시공은 차가우면 거의 튀지 않아서 경기 전에 데우고, 클레이 코트는 잔디보다 느리고 높게 튑니다. 라켓의 줄, 배트의 “스위트 스폿”, 골프공의 속은 모두 에너지를 얼마나 돌려주는지에 맞춰 설계됩니다.</p>`,
    cam: { target: [ST.bounce - 0.5, 2.6, 0], az: -6, el: 6, dist: 58 }, lit: 'tennis', look: {}, scene: 'bounce',
    fig: "테니스공의 튕김",
  },
  {
    kicker: "B.2.1 · IB SEHS HL", title: "마찰", sub: "정지 마찰과 운동 마찰, 접지와 미끄러짐",
    body: `
      <p class="lede">마찰은 두 표면이 서로 미끄러지는 것을 막는 힘입니다. 선수는 땅을 박차려면 마찰이 필요하고, 때로는 마찰이 되도록 적기를 바랍니다.</p>
      <p>정지 마찰력은 표면을 미끄러뜨리려는 힘과 같은 크기로 한계까지 작용합니다. 일단 미끄러지면 운동 마찰력은 대략 일정하며 조금 더 작습니다.</p>
      <div class="eq">${tex(String.raw`F_{\text{static}} \le \mu_s R \qquad F_{\text{kinetic}} = \mu_k R`)}</div>
      <p>여기서 <i>R</i>은 수직 항력, μ는 두 표면의 마찰 계수입니다. 그림에서 선수는 질량 ${M.SLED.m} kg의 훈련용 썰매를 밉니다(가상의 계수 μ<sub>s</sub> = ${M.SLED.us}, μ<sub>k</sub> = ${M.SLED.uk}). <i>R</i> = ${M.SLED.m} × ${M.G} = ${f(M.SLED_R)} N이므로</p>
      <ul>
        <li>미는 힘이 μ<sub>s</sub><i>R</i> = ${f(M.F_SMAX)} N에 이를 때까지 썰매는 움직이지 않습니다. 정지 마찰력은 미는 힘과 함께 커집니다.</li>
        <li>미끄러지기 시작하면 마찰력은 μ<sub>k</sub><i>R</i> = ${f(M.F_K)} N으로 떨어집니다. 일정한 속력으로 계속 움직이려면 그만큼만 밀면 됩니다(첫째 법칙: 알짜힘이 없으면 가속도도 없음).</li>
      </ul>
      <p>마찰은 표면의 종류와 얼마나 세게 눌렀는지에 달려 있고, 접촉 면적에는 달려 있지 않습니다. 스포츠는 마찰을 양쪽으로 다룹니다. 스파이크, 스터드, 초크, 고무 밑창은 접지를 위해 μ를 높이고(μ<sub>s</sub> = ${M.SHOE.us}인 마른 코트에서 ${SHOE_LABEL}는 미끄러지기 전까지 옆으로 최대 ${f(M.SHOE_F)} N을 밀 수 있습니다), 스키는 왁스를 바르고, 컬링 얼음은 쓸고, 봅슬레이 날은 광을 내어 μ를 낮춥니다.</p>`,
    cam: { target: [ST.friction, 3.6, 0], az: -6, el: 8, dist: 56 }, lit: 'fric', look: {}, scene: 'friction',
    fig: "썰매에 작용하는 마찰",
  },
  {
    kicker: "B.2.1 · IB SEHS HL", title: "일, 에너지, 일률", sub: "점프의 에너지는 어디서 오는가",
    body: `
      <p class="lede">힘이 물체를 힘의 방향으로 움직일 때 일을 하며, 일률은 그 일을 얼마나 빨리 하는지입니다. 폭발적인 스포츠는 일률의 문제입니다.</p>
      <div class="eq">${tex(String.raw`W = Fd \qquad E_k = \tfrac12 mv^2 \qquad E_p = mgh \qquad P = \frac{W}{t} = Fv`)}</div>
      <p>셋째 법칙 페이지의 스쿼트 점프를 봅시다. ${M.JUMP.m} kg, 지면 반력 ${M.JUMP.F} N이 ${M.JUMP.push}초 동안 작용합니다. 미는 동안 엉덩이는 ${f(M.J_D, 3)} m 올라가므로</p>
      <div class="eq">${tex(String.raw`W = ${M.JUMP.F} \times ${f(M.J_D, 3)} = ${f(M.W_PUSH)}\ \text{J} = \underbrace{${f(M.KE_TO)}\ \text{J}}_{E_k\ \text{at take-off}} + \underbrace{${f(M.PE_PUSH)}\ \text{J}}_{E_p\ \text{gained in the push}}`)}</div>
      <p>공중에서는 운동 에너지가 위치 에너지로 바뀌어 선수를 ${f(M.J_H, 2)} m 더 높입니다. 미는 동안의 평균 일률은 ${f(M.W_PUSH)} J / ${M.JUMP.push} s = ${f(M.P_AVG)} W이고, 도약하는 순간(<i>Fv</i>)에는 ${f(M.P_PEAK)} W에 이릅니다. 같은 일을 절반의 시간에 하면 일률은 두 배가 됩니다. 플라이오메트릭 훈련과 올림픽 리프트 훈련이 힘을 <i>빠르게</i> 쓰는 것을 목표로 하는 이유입니다.</p>
      <p>에너지는 보존되지만 형태가 바뀝니다. 장대높이뛰기 선수는 약 ${M.VAULT.v} m/s로 달려 들어오는데, 그 운동 에너지가 모두 높이가 된다면 질량 중심을 ${f(M.VAULT_H, 1)} m 들어 올립니다(v²/2g). 질량 중심의 도약 높이와 장대 꼭대기에서 미는 힘을 더하면 선수들이 약 6 m를 넘는 이유가 됩니다.</p>`,
    cam: { target: [ST.work, 3.6, 0], az: -6, el: 8, dist: 46 }, lit: 'workdone', look: {}, scene: 'work',
    fig: "점프에서의 에너지",
  },
  {
    kicker: "B.2.2 · IB SEHS", title: "유체 역학: 항력", sub: "공기와 물은 운동에 저항하며, 속력이 클수록 더 커집니다",
    body: `
      <p class="lede">공기와 물은 유체이며, 그 속에서 움직이는 모든 물체는 저항을 받습니다. 이 저항인 항력은 자전거 선수, 수영 선수, 스키 선수가 빠른 속도로 움직일 때 가장 크게 맞서는 힘입니다.</p>
      <p>항력은 운동 방향과 반대로 작용합니다. 항력에는 세 가지 형태가 있습니다.</p>
      <ul>
        <li><b>표면(마찰) 항력</b>: 유체가 표면을 따라 스치면서 생기는 항력으로, 매끄러운 수영복, 제모한 피부, 수영 모자로 줄일 수 있습니다.</li>
        <li><b>형상(압력) 항력</b>: 몸 뒤쪽의 저압 후류에서 생기는 항력으로, <b>유선형</b> 모양과 작은 정면 면적으로 줄일 수 있습니다.</li>
        <li><b>조파 항력</b>: 수영에서 수면에 파도를 일으키느라 쓰이는 에너지로, 출발이나 턴 뒤에 더 깊이 잠수해 헤엄치면 줄어듭니다.</li>
      </ul>
      <div class="eq">${tex(String.raw`F_D = \tfrac12 \rho v^2 C_D A`)}</div>
      <p>ρ는 유체의 밀도(공기는 ${M.RHO} kg/m³이고, 물은 약 800배), <i>v</i>는 유체에 대한 상대 속력, <i>C</i><sub>D</sub>는 항력 계수(모양에 따라 정해짐), <i>A</i>는 정면 면적입니다. 항력은 속력의 <b>제곱</b>에 비례해 커집니다. 가상의 자전거 선수가 ${M.V_RIDE} m/s로 달릴 때를 봅시다.</p>
      ${tbl(['position', "C<sub>D</sub>A (m²)", "항력 (N)", "항력에 대한 일률(W)"], [['upright', M.CDA.upright, f(M.D_UP, 1), f(M.P_UP)], ['tucked', M.CDA.tuck, f(M.D_TUCK, 1), f(M.P_TUCK)]])}
      <p>필요한 일률은 항력 × 속력이므로 속력의 <b>세제곱</b>에 비례해 커집니다. 몸을 웅크리면 여기서 ${f(M.P_UP - M.P_TUCK)} W를 아낄 수 있습니다. 선수들이 몸을 웅크리고, 스킨슈트를 입고, 무리를 지어 달리는 이유가 이것입니다. 다른 선수의 후류 속에서 달리는 <b>드래프팅</b>은 항력을 크게 줄입니다.</p>`,
    cam: { target: [ST.drag + 0.5, 3.0, 0], az: -6, el: 8, dist: 66 }, lit: 'dragf', look: {}, scene: 'drag',
    fig: "자전거 선수에게 작용하는 항력",
  },
  {
    kicker: "B.2.2 · IB SEHS HL", title: "부력, 양력, 마그누스 효과", sub: "뜨기, 날기, 공을 휘게 하기",
    body: `
      <p class="lede">유체는 몸을 옆으로, 또 위로도 밀 수 있습니다. 수영 선수가 뜨고, 원반이 활공하고, 회전하는 공이 휘는 것이 그 덕분입니다.</p>
      <p><b>부력.</b> 유체 속의 물체는 자신이 밀어낸 유체의 무게와 같은 힘으로 위로 밀립니다(아르키메데스의 원리). 폐에 공기가 가득 차면 수영 선수가 더 높이 뜹니다. 부력은 <b>부력 중심</b>(가슴께)에 작용하고 무게는 질량 중심(엉덩이 근처)에 작용하므로, 다리가 가라앉으면서 몸이 회전하려 합니다. 힘찬 발차기가 필요한 이유 중 하나입니다.</p>
      <p><b>양력</b>은 흐름에 수직인 방향으로 작용합니다. 원반이나 창이 <b>받음각</b>을 가진 채 날면 공기를 아래로 휘게 하고, (작용 반작용 법칙에 따라) 위로 밀려 올라 더 멀리 납니다. 스키 점퍼가 V자로 몸을 벌리는 것도 같은 이유입니다. 양력은 항력과 같은 꼴인 ½ρ<i>v</i>²<i>C</i><sub>L</sub><i>A</i>로 나타냅니다.</p>
      <p><b>마그누스 효과.</b> 회전하는 공은 공기를 끌고 돌기 때문에 공을 떠나는 흐름이 한쪽으로 휘고, 공은 (작용 반작용 법칙에 따라) 반대쪽으로 밀립니다. 공은 표면이 스치는 공기 흐름과 같은 방향으로 움직이는 쪽으로 밀립니다. 탑스핀은 테니스공을 떨어뜨리고, 백스핀은 골프공을 떠오르게 하며, 사이드스핀은 프리킥을 휘게 합니다.</p>
      <p>그림(위에서 본 모습, 가상의 수치)에서 ${M.KICK.m} kg의 공을 사이드스핀을 주어 ${M.KICK.v} m/s로 찹니다. <i>C</i><sub>L</sub> = ${M.KICK.cl}로 놓으면 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`F = \tfrac12 \rho C_L A v^2 = \tfrac12 \times ${M.RHO} \times ${M.KICK.cl} \times ${f(M.K_A, 4)} \times ${M.KICK.v}^2 = ${f(M.K_F, 2)}\ \text{N} \qquad a = \frac{F}{m} = ${f(M.K_ACC, 1)}\ \text{m/s}^2`)}</div>
      <p>공이 ${M.KICK.dist} m를 가는 ${f(M.K_T, 1)} s 동안 ½<i>at</i>² = ${f(M.K_BEND, 1)} m만큼 휩니다. 수비벽 바깥쪽으로 차도 목표 쪽으로 휘어 들어오며, 회전이 없었다면 빗나갔을 것입니다.</p>`,
    cam: { target: [ST.magnus - 0.5, 4.4, 0], az: -4, el: 8, dist: 56 }, lit: 'magnusf', look: {}, scene: 'magnus',
    fig: "프리킥에서의 마그누스 효과",
  },
  {
    kicker: "B.2.3 · IB SEHS", title: "동작 분석", sub: "국면, 영상 분석, 힘판",
    body: `
      <p class="lede">생체역학자는 하나의 기술을 여러 국면으로 나누어 각각 측정하고, 좋은 기술의 모델과 선수를 비교합니다. 측정에는 주로 두 가지 도구를 씁니다. 영상과 힘판입니다.</p>
      <p><b>국면.</b> 대부분의 기술은 <b>준비</b>(백스윙, 도움닫기, 점프 전의 몸 낮추기), <b>실행</b>(동작 자체), <b>마무리</b>(팔로스루, 착지)로 나뉩니다. 국면을 따로 분석하면 힘이 어디서 만들어지고 어디서 손실되는지 알 수 있습니다.</p>
      <p><b>영상 분석</b>은 관절에 표식을 붙여 동작을 촬영하고, 각도, 변위, 속도를 프레임마다 측정합니다. 프레임 속도가 한계가 됩니다. 초당 ${M.FPS[0]} 프레임에서는 ${M.SPRINT.vmax} m/s로 달리는 단거리 선수가 프레임 사이에 ${f(100 * M.FRAME_MOVE[0])} cm 움직이고, 초당 ${M.FPS[1]} 프레임에서는 ${f(100 * M.FRAME_MOVE[1], 1)} cm 움직입니다. 카메라 한 대로는 한 평면의 2차원 자료를, 여러 대로는 3차원 자료를 얻습니다.</p>
      <p><b>힘판</b>은 지면 반력을 초당 여러 번 측정합니다. 그림은 가상의 ${M.CMJ.m} kg 선수가 한 반동 점프이며, 힘은 체중 단위로 나타냈습니다.</p>
      ${tbl(['phase', "시작(s)", "끝(s)"], M.PHASES.map(p => [p.name, f(p.from, 2), f(p.to, 2)]))}
      <p>체중선 아래에서는 아래로 가속하고, 위에서는 위로 가속합니다. 처음부터 (F − W) × Δt를 더하면 알짜 충격량이 되고, 이를 질량으로 나누면 도약 속도가 나옵니다. 그 값은 ${f(M.CMJ_V, 2)} m/s이므로 점프 높이는 ${f(M.CMJ_V, 2)}² / (2 × ${M.G}) = ${f(100 * M.CMJ_H)} cm이고 공중에 떠 있는 시간은 ${f(M.CMJ_FT, 2)} s입니다. 최대 힘은 체중의 ${f(M.PEAK_BW, 1)}배였습니다.</p>
      <p>코치는 같은 자료로 다리 사이의 비대칭을 찾고, 피로를 추적하며, 부상에서 복귀할 준비가 되었는지 판단합니다.</p>`,
    cam: { target: [ST.analysis + 1.5, 2.8, 0], az: -6, el: 8, dist: 60 }, lit: 'trace', look: {}, scene: 'analysis',
    fig: "힘판 기록 곡선",
  },
];

const jf = s => [['phase', jump(s).name], ['force', `${f(jump(s).F)} N`]];
export const PLATES = {
  legs: { text: "다리 구간마다 하나의 벡터, 즉 크기와 방향이 있습니다. 머리와 꼬리를 이어 더하면 변위가 됩니다.", facts: () => M.LEGS.map(([x, y], i) => [`leg ${i + 1}`, `${Math.abs(x || y)} m ${x > 0 ? 'east' : x < 0 ? 'west' : 'north'}`]) },
  distance: { text: "거리: 경로의 길이이며 스칼라입니다.", facts: () => [["전 구간", `${M.DIST} m`], ["평균 속도", `${f(M.SPEED_AVG, 1)} m/s`]] },
  displacement: { text: "변위: 출발점에서 도착점까지의 직선이며 벡터입니다.", facts: () => [["전 구간", `북쪽으로 ${M.DISP} m`], ["평균 속도", `북쪽으로 ${f(M.VEL_AVG, 1)} m/s`]] },
  runner: { text: "위에서 본 윙어(가상).", facts: () => [['time', `${M.RUN_S} s`]] },
  lane: { text: "10 m마다 표시한 100 m 레인. 각 표시를 지날 때마다 구간 기록이 나타납니다.", facts: () => [["처음 10 m", `${f(M.SPLITS[0].split, 2)} s`], ["마지막 10 m", `${f(M.SPLITS[9].split, 2)} s`]] },
  sprinter: { text: "가상의 엘리트 단거리 선수: v = vmax(1 − e^(−t/τ)).", facts: s => [['time', `${f(Math.min(sprintT(s), M.T100), 2)} s`], ['position', `${f(Math.min(M.xAt(sprintT(s)), 100), 1)} m`]] },
  velocity: { text: "시간에 따른 속도: 기울기는 가속도이고, 넓이는 달린 거리입니다.", facts: s => [['velocity', `${f(M.vAt(sprintT(s)), 2)} m/s`], ['acceleration', `${f(M.aAt(sprintT(s)), 2)} m/s²`]] },
  ground: { text: "트랙이 위로(수직항력) 그리고 앞으로(스파이크에 작용하는 마찰력) 밉니다.", facts: () => [["수직 항력", `${f(M.W_SPRINT)} N`]] },
  athlete: { text: `단거리 선수, ${M.SPRINT.m} kg.`, facts: () => [['weight', `${f(M.W_SPRINT)} N`], ['inertia', "선수의 질량으로 정해집니다"]] },
  netforce: { text: "앞쪽으로 향하는 비평형 힘. F = ma: 최고 속력에 가까워질수록 줄어듭니다.", facts: () => [["시작 시점", `${f(M.F_START)} N`], [`${M.T_1S}초 후`, `${f(M.F_1S)} N`], [`${M.T_4S}초 후`, `${f(M.F_4S)} N`]] },
  weightreaction: { text: "무게와 수직항력: 평형을 이루므로 수직 방향 가속도는 없습니다.", facts: () => [['each', `${f(M.W_SPRINT)} N`]] },
  vel: { text: "힘이 작용하는 동안 커지는 선수의 속도.", facts: () => [["최고 속력", `${M.SPRINT.vmax} m/s`]] },
  floor: { text: "지면: 선수가 미는 힘과 똑같은 크기로 선수를 되밉니다.", facts: jf },
  jumper: { text: `스쿼트 점프를 하는 ${M.JUMP.m} kg의 선수(가상의 수치).`, facts: () => [['weight', `${f(M.J_W)} N`], ["점프 높이", `${f(M.J_H, 2)} m`]] },
  grf: { text: "지면 반력: 지면이 선수에게 작용하는 힘. 체중보다 크면 선수는 위로 가속합니다.", facts: s => [['now', `${f(jump(s).F)} N`], ['net', `${f(jump(s).F - (jump(s).F > 0 ? M.J_W : 0))} N`]] },
  onground: { text: "선수가 지면을 미는 힘: 지면 반력과 크기가 같고 방향이 반대이며, 지면에 작용합니다.", facts: s => [['now', `아래로 ${f(jump(s).F)} N`]] },
  jweight: { text: "무게: 지구가 선수를 당기는 힘으로, 일정합니다.", facts: () => [['weight', `${f(M.J_W)} N`]] },
  stiff: { text: "뻣뻣한 착지는 몸을 짧은 시간에 멈추게 하므로 힘이 큽니다.", facts: () => [['time', `${M.DROP.stiff} s`], ["추가로 받는 평균 힘", `${f(M.F_STIFF)} N`], ['impulse', `${f(M.L_P)} N s`]] },
  soft: { text: "부드러운 착지는 관절을 굽혀 같은 충격량을 더 긴 시간에 나눕니다.", facts: () => [['time', `${M.DROP.soft} s`], ["추가로 받는 평균 힘", `${f(M.F_SOFT)} N`], ['impulse', `${f(M.L_P)} N s`]] },
  thrower: { text: "투척 선수: 포환이 날아가는 경로는 모두 놓는 순간에 정해집니다.", facts: () => [['speed', `${M.SHOT.v} m/s`], ['angle', `${M.SHOT.deg}°`], ['height', `${M.SHOT.h} m`]] },
  path: { text: "비행 경로인 포물선. 같은 시간 간격의 점들은 가로로 같은 간격으로 놓입니다.", facts: () => [['range', `${f(M.S_R, 2)} m`], ["비행 시간", `${f(M.S_T, 2)} s`], ['peak', `${f(M.S_TOP, 2)} m`]] },
  shot: { text: `${M.SHOT.m} kg의 포환.`, facts: s => { const p = M.shotAt(shotT(s)); return [['time', `${f(shotT(s), 2)} s`], ['position', `가로로 ${f(p.x, 1)} m, 위로 ${f(Math.max(p.y, 0), 1)} m`]]; } },
  svel: { text: "속도와 그 수평 성분, 수직 성분.", facts: s => { const p = M.shotAt(shotT(s)); return [['horizontal', `${f(p.vx, 2)} m/s (일정)`], ['vertical', `${f(p.vy, 2)} m/s`]]; } },
  gravity: { text: "무게는 비행 중 유일한 힘입니다. 수직 속도를 매초 9.81 m/s씩 바꿉니다.", facts: () => [['weight', `${f(M.SHOT.m * M.G, 1)} N`], ['acceleration', `아래로 ${M.G} m/s²`]] },
  ghosts: { text: "같은 투척을 30°와 45°로 놓았을 때.", facts: () => [['30°', `${f(M.rangeOf(M.SHOT.v, 30, M.SHOT.h), 2)} m`], ['45°', `${f(M.rangeOf(M.SHOT.v, 45, M.SHOT.h), 2)} m`]] },
  optimum: { text: "땅보다 높은 곳에서 놓으면 최적 각도는 45°보다 작습니다.", facts: () => [['optimum', `${f(M.S_OPT, 1)}°`], ['range', `${f(M.S_OPT_R, 2)} m`]] },
  angle: { text: "놓는 각도를 바꿔 가며 살피기: 속력과 높이는 그대로 둡니다.", facts: s => { const d = M.sweepDeg(M.U(s, 'release')); return [['angle', `${f(d)}°`], ['range', `${f(M.rangeOf(M.SHOT.v, d, M.SHOT.h), 2)} m`]]; } },
  bar: { text: "끝에서 본 바.", facts: () => [['height', `${M.FLOP.bar} m`]] },
  arch: { text: "아치형 몸: 머리와 다리가 바 양쪽 아래로 늘어집니다.", facts: () => [["다음으로 모형화됨", "호"]] },
  center: { text: "질량 중심: 공중에서 포물선을 그리며, 여기서는 바 아래를 지납니다.", facts: () => [["바를 넘는 순간", `${f(M.COM_Y, 2)} m 위`], ["바보다 아래로", `${f(M.COM_BELOW * 100)} cm`]] },
  stander: { text: "똑바로 서 있을 때 질량 중심은 엉덩이 근처에 있습니다.", facts: () => [['about', "키의 55%"]] },
  ruler: { text: "테니스공 반발 시험: 콘크리트 위에 떨어뜨려 공의 아랫부분까지 높이를 잽니다.", facts: () => [['drop', `${M.ITF.drop} cm`], ["허용되는 반발", `${M.ITF.lo}–${M.ITF.hi} cm`]] },
  tennis: { text: "공: 튕길 때마다 속력의 일부만 되돌려 줍니다.", facts: () => [['e', f(M.E_BALL, 2)], ["들어오는 속력, 나가는 속력", `${f(M.V_IN, 2)}, ${f(M.V_OUT, 2)} m/s`]] },
  heights: { text: "시간에 따른 높이: 튀어 오르는 높이는 직전의 e²배입니다.", facts: () => [1, 2, 3].map(n => [`bounce ${n}`, `${f(M.heightN(n))} cm`]) },
  turf: { text: "표면: 썰매 바닥과 함께 μ를 정합니다.", facts: () => [['μs', `${M.SLED.us}`], ['μk', `${M.SLED.uk}`]] },
  sled: { text: `${M.SLED.m} kg의 썰매.`, facts: () => [["수직 항력", `${f(M.SLED_R)} N`]] },
  push: { text: "선수가 미는 힘.", facts: s => [['now', `${f(M.pushAt(M.U(s, 'friction')))} N`]] },
  fric: { text: "마찰력: 정지해 있을 때는 미는 힘과 같고, 미끄러질 때는 운동 마찰력의 값입니다.", facts: s => [['now', `${f(M.frictionAt(M.U(s, 'friction')))} N`], ['state', M.slipAt(M.U(s, 'friction')) ? 'kinetic' : 'static']] },
  limits: { text: "정지 마찰력의 한계와 운동 마찰력.", facts: () => [["μs R", `${f(M.F_SMAX)} N`], ["μk R", `${f(M.F_K)} N`]] },
  wjumper: { text: "제3법칙 쪽의 스쿼트 점프.", facts: () => [["도약 속력", `${f(M.J_V, 2)} m/s`], ["미는 거리", `${f(M.J_D, 3)} m`]] },
  workdone: { text: "지면 반력이 한 일: 힘 × 거리.", facts: () => [['work', `${f(M.W_PUSH)} J`], ["평균 일률", `${f(M.P_AVG)} W`]] },
  ke: { text: "운동 에너지: ½mv².", facts: () => [["도약 순간에", `${f(M.KE_TO)} J`]] },
  pe: { text: "스쿼트 맨 아래에서 얻은 위치 에너지: mgh.", facts: () => [["도약 순간에", `${f(M.PE_PUSH)} J`], ["최고점에서", `${f(M.PE_PUSH + M.PE_TOP)} J`]] },
  cyclist: { text: "낮게 웅크린 선수: 정면 면적이 작아져 C<sub>D</sub>A가 낮습니다.", facts: () => [["C<sub>D</sub>A", `${M.CDA.tuck} m²`]] },
  bike: { text: "자전거: 바퀴와 크랭크가 속력에 맞춰 돕니다.", facts: s => [['speed', `${f(M.rideV(M.U(s, 'drag')), 1)} m/s`]] },
  dragf: { text: "웅크렸을 때의 항력: ½ρv²C<sub>D</sub>A. 속력이 두 배가 되면 4배가 됩니다.", facts: s => { const v = M.rideV(M.U(s, 'drag')); return [['speed', `${f(v, 1)} m/s`], ['drag', `${f(M.dragOf(M.CDA.tuck, v), 1)} N`], ['power', `${f(M.dragOf(M.CDA.tuck, v) * v)} W`]]; } },
  upright: { text: "몸을 세우고 앉은 같은 선수.", facts: s => { const v = M.rideV(M.U(s, 'drag')); return [['drag', `${f(M.dragOf(M.CDA.upright, v), 1)} N`]]; } },
  speed: { text: "속도: 정지한 공기에 대한 속력.", facts: s => [['speed', `${f(M.rideV(M.U(s, 'drag')), 1)} m/s`]] },
  wall: { text: "수비 벽.", facts: () => [['distance', `${M.WALL} m`], ["공이 지나는 높이", `옆으로 ${f(-M.K_WALL_Y, 1)} m`]] },
  goal: { text: "골문.", facts: () => [['width', `${2 * M.GOAL_HALF} m`]] },
  straight: { text: "회전이 없으면 공은 발사 방향 그대로 곧게 날아갑니다.", facts: () => [["빗나가는 거리", `중심에서 ${f(M.K_BEND, 1)} m`]] },
  kick: { text: "회전하는 공과 휘어진 경로.", facts: () => [['speed', `${M.KICK.v} m/s`], ['bend', `${f(M.K_BEND, 1)} m`]] },
  magnusf: { text: "마그누스 힘: 경로에 수직이며, 표면이 지나가는 공기와 같은 방향으로 움직이는 쪽을 향합니다.", facts: () => [['force', `${f(M.K_F, 2)} N`], ["옆 방향 가속도", `${f(M.K_ACC, 1)} m/s²`]] },
  kvel: { text: "공의 속도.", facts: () => [['speed', `${M.KICK.v} m/s`]] },
  plate: { text: "힘판: 딱딱한 판 아래에 변형률계 또는 압전 센서가 있습니다.", facts: () => [['measures', "지면 반력"]] },
  cmjumper: { text: `${M.CMJ.m} kg의 선수, 반동 점프(가상의 기록).`, facts: () => [["점프 높이", `${f(100 * M.CMJ_H)} cm`]] },
  trace: { text: "시간에 따른 힘. 체중 위쪽의 넓이에서 아래쪽의 넓이를 뺀 값이 알짜 충격량입니다.", facts: () => [["도약 속도", `${f(M.CMJ_V, 2)} m/s`], ["비행 시간", `${f(M.CMJ_FT, 2)} s`], ['peak', `체중의 ${f(M.PEAK_BW, 1)}배`]] },
  bodyweight: { text: "체중선.", facts: () => [["체중", `${f(M.CMJ_W)} N`]] },
};
