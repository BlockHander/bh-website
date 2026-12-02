// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, L = M.LEVER, Bl = M.BELL, S = M.SPUR, C = M.COMP, W = M.WORM, Rk = M.RACK, Bt = M.BELT, Bk = M.BIKE, Tk = M.TACKLE, Gb = M.GEARBOX, Cr = M.CAR;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "6단원", title: "메커니즘", sub: "운동과 힘 바꾸기",
    body: `
      <p class="lede">기구는 입력된 운동과 힘을 받아 제품에 필요한 출력으로 바꿉니다. 더 빠르게 또는 느리게, 더 세게 또는 약하게, 둥글게 또는 곧게, 이쪽으로 또는 저쪽으로 바꿉니다.</p>
      <p>이 단원은 네 가지 <b>운동</b>으로 시작해서, 가장 단순한 기구인 <b>지레</b>와 모든 기구가 공유하는 개념인 <b>기계적 이득</b>, <b>속도비</b>, <b>효율</b>을 다룹니다.</p>
      <p>이어서 <b>링크 장치</b>, <b>기어</b>(평기어, 아이들러, 복합 기어, 웜, 랙과 피니언, 베벨 기어), <b>벨트와 체인</b>, <b>캠</b>을 각각 풀이한 예와 함께 다루고, 제품에 쓸 기구를 고르는 것으로 마무리합니다.</p>`,
    cam: { target: [ST.motion, 2.6, 0], az: 10, el: 14, dist: 54 }, lit: 'rotary', look: {}, scene: 'motion',
    fig: "네 가지 진행",
  },
  {
    kicker: "A3.3 · IB 디자인 기술 HL", title: "운동의 종류", sub: "직선, 회전, 왕복, 진동",
    body: `
      ${tbl(['motion', "정의", 'examples'], M.MOTIONS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>대부분의 기계는 한 종류의 운동을 받아 다른 종류의 운동을 내놓습니다. 전기 모터는 <b>회전</b> 운동을 내는데, 기구가 이를 직소 날의 <b>왕복</b> 운동(크랭크와 슬라이더), 자동차 창문의 <b>직선</b> 운동(랙과 피니언), 와이퍼가 쓸어 내는 <b>진동</b> 운동(크랭크와 로커)으로 바꿀 수 있습니다.</p>
      <p>모든 기구는 힘과 거리도 맞바꿉니다. 출력 힘을 입력 힘보다 크게 만들 수 있지만, 그 대신 더 짧은 거리를 움직이게 해야 합니다. 그래서 들인 일(힘 × 거리)은 얻은 일보다 결코 작지 않습니다.</p>`,
    cam: { target: [ST.motion, 2.6, 0], az: 0, el: 8, dist: 50 }, lit: 'reciprocating', look: {}, scene: 'motion',
    fig: "직선, 회전, 왕복, 진동",
  },
  {
    kicker: "A3.3 · IB 디자인 기술 HL", title: "지레", sub: "기계적 이득과 속도비",
    body: `
      <p class="lede"><b>지레</b>는 <b>받침점</b>이라는 회전축을 중심으로 도는 단단한 막대입니다. 한 점에 가한 <b>힘</b>(effort)이 다른 점에 있는 <b>짐</b>(load)을 움직입니다.</p>
      ${tbl(['class', 'arrangement', 'examples'], M.CLASSES.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>받침점에 대한 모멘트를 잡으면, 힘 × 그 거리 = 짐 × 그 거리입니다. 받침점에서 힘 쪽이 ${L.a} m, 짐 쪽이 ${L.b} m인 지렛대로 ${L.load} N의 짐을 들어 올리는 데 드는 힘은 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`E = \frac{${L.load}\times${L.b}}{${L.a}} = ${f(L.effort, 0)}\ \text{N}, \qquad \text{MA} = \frac{\text{load}}{\text{effort}} = \frac{${L.load}}{${f(L.effort, 0)}} = ${f(L.MA, 0)}`)}</div>
      <p><b>기계적 이득</b>(MA)은 짐 ÷ 힘입니다. <b>속도비</b>(VR)는 힘이 움직인 거리 ÷ 짐이 움직인 거리입니다. 여기서는 힘 쪽 끝이 ${f(L.MA, 0)}배 더 멀리 움직이므로 VR = ${f(L.MA, 0)}이기도 합니다. 마찰이 없으면 MA = VR이고, 실제 기구에서는 MA가 더 작습니다.</p>
      <p>2종 지레는 MA가 언제나 1보다 큽니다. 3종 지레는 MA가 1보다 작습니다. 팔뚝이 그렇듯, 힘을 내주고 거리와 속도를 얻습니다.</p>`,
    cam: { target: [ST.lever + 1.6, 4.4, 0], az: 0, el: 8, dist: 44 }, lit: 'effort', look: {}, scene: 'lever',
    fig: "제1종 지레, 그리고 제2종과 제3종",
  },
  {
    kicker: "A3.3 · IB 디자인 기술 HL", title: "링크 장치", sub: "벨 크랭크와 평행 운동",
    body: `
      <p class="lede"><b>링크 장치</b>는 회전축으로 이어진 단단한 링크의 모임입니다. 운동을 필요한 곳으로 전달하며 방향, 크기, 힘을 바꿀 수 있습니다.</p>
      ${tbl(['linkage', "하는 일", 'examples'], M.LINKS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p><b>벨 크랭크</b>는 모서리에 회전축이 있는 L자형 지레입니다. 그림에서 입력 팔은 ${Bl.a} mm, 출력 팔은 ${Bl.b} mm입니다. ${Bl.x} mm 움직이는 ${Bl.F} N의 밀기는 다음 값을 줍니다.</p>
      <div class="eq">${tex(String.raw`F_\text{out} = ${Bl.F}\times\frac{${Bl.a}}{${Bl.b}} = ${f(Bl.Fout, 0)}\ \text{N}, \qquad x_\text{out} = ${Bl.x}\times\frac{${Bl.b}}{${Bl.a}} = ${f(Bl.xout, 0)}\ \text{mm}`)}</div>
      <p>입력과 직각 방향입니다. 마찰을 무시하면 입력 일과 출력 일은 ${Bl.F} × ${Bl.x} = ${f(Bl.Fout, 0)} × ${f(Bl.xout, 0)} N mm로 같습니다.</p>
      <p>오른쪽의 <b>평행 링크</b>는 양쪽 끝에서 같은 간격으로 회전하는 같은 길이의 링크 두 개를 씁니다. 네 개의 회전축은 언제나 평행사변형을 이루므로 쟁반은 상자 밖으로 휘어 나오는 동안에도 수평을 유지합니다.</p>`,
    cam: { target: [ST.link, 3.4, 0], az: 0, el: 8, dist: 56 }, lit: 'bellcrank', look: {}, scene: 'link',
    fig: "벨 크랭크와 평행 링크 장치",
  },
  {
    kicker: "A3.3 · IB 디자인 기술 HL", title: "기어", sub: "속도비, 아이들러, 토크",
    body: `
      <p class="lede"><b>평기어</b>는 평행한 축에 달린 톱니바퀴입니다. 맞물린 이는 미끄러지지 않으므로 구동이 정확하며, 두 기어는 반대 방향으로 돕니다.</p>
      <p>구동 기어의 이 하나가 피동 기어의 이 하나를 밀므로, 둘의 속도는 이의 수에 반비례합니다.</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{\text{teeth on driven}}{\text{teeth on driver}} = \frac{${S.z2}}{${S.z1}} = ${f(S.VR, 0)}, \qquad n_\text{out} = \frac{${S.n1}}{${f(S.VR, 0)}} = ${r0(S.n2)}\ \text{rpm}`)}</div>
      <p>출력은 ${f(S.VR, 0)}배 느리게 돌고, 마찰을 무시하면 <b>토크</b>(돌리는 힘)는 ${f(S.VR, 0)}배입니다. 작은 기어가 큰 기어를 구동하면 힘을 위해 감속하고, 큰 기어가 작은 기어를 구동하면 속도를 위해 증속합니다.</p>
      <p>둘 사이에 있는 이 ${S.zi}개짜리 기어는 <b>아이들러</b>입니다. ${r0(S.ni)} rpm으로 돌지만 비에서는 사라집니다(${S.zi}/${S.z1} × ${S.z2}/${S.zi} = ${S.z2}/${S.z1}). 피동 기어를 구동 기어와 <b>같은</b> 방향으로 돌게 하거나 축 사이의 틈을 이을 때 씁니다.</p>`,
    cam: { target: [ST.gears + 1.2, 4.2, 0], az: 0, el: 6, dist: 52 }, lit: 'driven', look: {}, scene: 'gears',
    fig: "구동 기어, 아이들러, 피구동 기어",
  },
  {
    kicker: "B3.3 · IB 디자인 기술 HL", title: "복합 기어 열", sub: "좁은 공간에서 큰 비율 얻기",
    body: `
      <p class="lede">평기어 한 쌍은 피동 기어가 엄청나게 커지지 않는 한 약 6:1보다 크게 줄이기가 어렵습니다. <b>복합 기어 열</b>은 한 축에 기어 두 개를 두어 비가 곱해지게 합니다.</p>
      <p>그림에서 모터 피니언 A(이 ${C.A}개)가 B(이 ${C.B}개)를 구동합니다. B의 축에는 C(이 ${C.C}개)가 고정되어 있고 C가 D(이 ${C.D}개)를 구동합니다. B와 C는 함께 돕니다.</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{B}{A}\times\frac{D}{C} = \frac{${C.B}}{${C.A}}\times\frac{${C.D}}{${C.C}} = ${f(C.VR1, 0)}\times${f(C.VR2, 0)} = ${f(C.VR, 0)}`)}</div>
      <div class="eq">${tex(String.raw`n_D = \frac{${C.n}\ \text{rpm}}{${f(C.VR, 0)}} = ${r0(C.nD)}\ \text{rpm}`)}</div>
      <p>가운데 축은 ${C.n} ÷ ${f(C.VR1, 0)} = ${r0(C.nB)} rpm으로 돕니다. 한 쌍으로 같은 비를 얻으려면 이가 ${C.A * C.VR}개인 기어가 필요합니다. 맞물린 쌍마다 방향이 뒤집히므로 두 쌍을 지나면 D는 모터와 같은 방향으로 돕니다. 시계, 믹서, 전동 드라이버, 기어박스가 복합 기어 열입니다.</p>`,
    cam: { target: [ST.compound + 1.5, 4.6, 0], az: 20, el: 10, dist: 54 }, lit: 'gBC', look: {}, scene: 'compound',
    fig: "2단 복합 기어 열",
  },
  {
    kicker: "A3.3 · IB 디자인 기술 HL", title: "웜, 랙, 베벨", sub: "축이나 운동을 바꾸는 기어",
    body: `
      ${tbl(['gear', "하는 일", "사용된 곳"], [
        ["<b>웜과 웜휠</b>", "나사 모양의 웜이 90° 축에 달린 웜휠을 구동함. 한 단계에서 큰 감속. 대개 거꾸로 구동할 수 없음(자기 잠금)", "기타 줄감개, 대문, 호이스트"],
        ["<b>랙과 피니언</b>", "톱니가 있는 막대에 맞물려 도는 피니언: 회전 ↔ 직선", "자동차 조향 장치, 드릴 프레스, 미닫이 대문"],
        ["<b>베벨 기어</b>", "원뿔 모양 기어, 축이 비스듬하며 대개 90°", "손 드릴, 자동차의 차동 장치"],
      ])}
      <p>단조 <b>웜</b>은 한 바퀴에 웜휠을 이 하나만큼 밀므로, 이가 ${W.z}개인 웜휠이면 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{\text{teeth on wheel}}{\text{starts on worm}} = \frac{${W.z}}{${W.starts}} = ${W.VR}, \qquad ${W.n}\ \text{rpm} \to ${r0(W.nout)}\ \text{rpm}`)}</div>
      <p>대가는 효율입니다. 웜이 웜휠의 이를 가로질러 미끄러지므로 입력의 많은 부분이 열로 사라집니다.</p>
      <p><b>랙과 피니언</b>은 한 바퀴에 피니언의 피치원 둘레만큼 랙을 움직입니다. 모듈 ${Rk.m} mm에 이가 ${Rk.z}개인 피니언은 피치원 지름이 ${Rk.z} × ${Rk.m} = ${Rk.d} mm입니다.</p>
      <div class="eq">${tex(String.raw`\text{travel per turn} = \pi d = \pi\times${Rk.d} = ${f(Rk.travel, 1)}\ \text{mm}`)}</div>`,
    cam: { target: [ST.special - 1, 3.8, 0], az: 14, el: 10, dist: 60 }, lit: 'worm', look: {}, scene: 'special',
    fig: "웜과 웜휠, 랙과 피니언, 한 쌍의 베벨",
  },
  {
    kicker: "A3.3 · IB 디자인 기술 HL", title: "도르래, 벨트, 체인", sub: "멀리 떨어진 축 사이의 구동",
    body: `
      <p class="lede"><b>벨트</b>는 어느 정도 떨어진 축에 달린 풀리 두 개를 잇습니다. 두 테두리는 벨트의 속도로 움직이므로, 회전 속도는 지름에 반비례합니다.</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{\text{driven diameter}}{\text{driver diameter}} = \frac{${Bt.d2}}{${Bt.d1}} = ${f(Bt.VR, 0)}, \qquad n_\text{out} = \frac{${Bt.n1}}{${f(Bt.VR, 0)}} = ${r0(Bt.n2)}\ \text{rpm}`)}</div>
      <p>벨트는 조용하고, 싸고, 윤활이 필요 없으며 충격을 흡수합니다. 평벨트나 V벨트는 과부하가 걸리면 <b>미끄러질</b> 수 있는데, 이는 기계를 보호하지만 비를 부정확하게 만듭니다. 톱니 벨트(타이밍 벨트)는 미끄러지지 않으므로 3D 프린터처럼 축이 보조를 맞춰야 하는 곳에 씁니다.</p>
      <p><b>체인과 스프로킷</b>은 이로 같은 방식으로 작동하므로 마찬가지로 미끄러지지 않습니다. 자전거에서 이가 ${Bk.ring}개인 체인링이 이가 ${Bk.sprocket}개인 스프로킷을 구동하면 페달 한 바퀴에 뒷바퀴가 ${f(Bk.turns, 0)}바퀴 돕니다. 지름 ${Bk.wheel} m의 바퀴는 그러면 다음만큼 굴러갑니다.</p>
      <div class="eq">${tex(String.raw`${f(Bk.turns, 0)}\times\pi\times${Bk.wheel} = ${f(Bk.dist, 2)}\ \text{m per turn of the pedals}`)}</div>
      <p>여기서 비는 <i>증속</i>입니다. 내준 힘의 대가로 속도를 얻습니다.</p>`,
    cam: { target: [ST.belt - 0.2, 3.6, 0], az: 0, el: 6, dist: 38 }, lit: 'belt', look: {}, scene: 'belt',
    fig: "벨트 구동",
  },
  {
    kicker: "A3.3 · IB 디자인 기술 HL", title: "캠과 종동절", sub: "회전 운동을 시간에 맞춘 상승과 하강으로",
    body: `
      <p class="lede"><b>캠</b>은 회전하는 축에 달린 모양 있는 원판입니다. 가장자리에 얹힌 <b>종동절</b>은 캠이 돌 때 오르내리며, 회전 운동을 설계자가 그리는 어떤 타이밍의 왕복 운동으로 바꿉니다.</p>
      ${tbl(['cam', "종동절의 운동"], [["<b>편심</b>(중심에서 벗어난 원)", "매끄럽게 이어지는 오르내림"], ["<b>배 모양</b>", "긴 <b>정지</b>(움직임 없음) 뒤에 상승과 하강"], ["<b>달팽이형(낙하)</b>", "천천히 오르다가 갑자기 떨어짐. 한 방향으로만 돌 수 있음"], ["<b>하트형</b>", "일정한 속도로 꾸준히 오르내림"]])}
      <p>그림의 배 모양 캠은 기초원이 ${M.CAM.R0} mm이고, 코가 <b>칼날형</b> 종동절을 ${M.CAM.lift} mm 들어 올립니다. <b>변위 그래프</b>는 캠의 각도에 따른 종동절의 상승을 보여 줍니다. 180° 동안 정지, 90° 동안 상승, 90° 동안 하강입니다. 캠이 한 바퀴 돌면 한 주기입니다.</p>
      <p>종동절은 <b>칼날형</b>(정밀하지만 빨리 닳음), <b>롤러형</b>(마찰이 적어 빠른 캠에 적합), <b>평면형</b>이 있습니다. 중력이나 스프링이 종동절을 캠에 붙여 둡니다. 캠은 자동차 엔진의 밸브 타이밍을 맞추고 많은 오토마타와 장난감을 구동합니다.</p>`,
    cam: { target: [ST.cam + 1.5, 4.2, 0], az: 0, el: 6, dist: 54 }, lit: 'cam', look: {}, scene: 'cam',
    fig: "배 모양 캠과 변위 그래프",
  },
  {
    kicker: "A3.3 · IB 디자인 기술 HL", title: "효율", sub: "입력한 일에 대한 출력한 일",
    body: `
      <p class="lede">마찰, 휨, 미끄러짐은 모든 기구에 들인 일의 일부를 대부분 열로 낭비합니다. <b>효율</b>은 유용한 일로 나오는 비율입니다.</p>
      <div class="eq">${tex(String.raw`\eta = \frac{\text{useful work out}}{\text{work in}} = \frac{\text{MA}}{\text{VR}}`)}</div>
      <p>그림의 도르래 장치는 움직도르래를 붙드는 줄 구간이 ${Tk.n}개이므로 VR = ${Tk.VR}입니다. ${Tk.effort} N의 힘으로 ${Tk.load} N을 들어 올립니다.</p>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${Tk.load}}{${Tk.effort}} = ${f(Tk.MA, 1)}, \qquad \eta = \frac{${f(Tk.MA, 1)}}{${Tk.VR}} = ${r0(Tk.eff * 100)}\%`)}</div>
      <p>짐을 ${Tk.h} m 들어 올리려면 줄을 ${f(Tk.n * Tk.h, 1)} m 당겨야 합니다. 들인 일은 ${Tk.effort} × ${f(Tk.n * Tk.h, 1)} = ${r0(Tk.win)} J, 얻은 유용한 일은 ${Tk.load} × ${Tk.h} = ${r0(Tk.wout)} J입니다. 나머지 ${r0(Tk.win - Tk.wout)} J은 도르래의 베어링과 줄을 데웁니다.</p>
      <p>동력에도 같은 것이 적용됩니다. ${Gb.pin} W를 받아 ${Gb.pout} W를 내놓는 기어박스는 효율이 ${r0(Gb.eff * 100)}%입니다. 윤활, 볼 베어링, 더 적은 단 수가 효율을 높입니다.</p>`,
    cam: { target: [ST.eff - 0.5, 5, 0], az: 0, el: 6, dist: 52 }, lit: 'work', look: {}, scene: 'eff',
    fig: "복합 도르래와 그 일",
  },
  {
    kicker: "B3.3 · IB 디자인 기술 HL", title: "메커니즘 고르기", sub: "장난감 자동차의 변속기",
    body: `
      <p class="lede">기구를 고르는 일은 제품에 필요한 운동과 쓸 수 있는 운동에서 시작합니다. 운동의 종류, 속도와 힘, 방향, 공간, 비용, 소음, 효율을 따집니다.</p>
      <p>장난감 자동차의 작은 모터는 ${Cr.motor} rpm으로 돌고, 바퀴는 약 ${Cr.wheel} rpm으로 돌아야 합니다. 필요한 비는 다음과 같습니다.</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{${Cr.motor}}{${Cr.wheel}} = ${f(Cr.VR, 0)}`)}</div>
      ${tbl(['option', 'for', 'against'], [
        [`<b>웜과 웜휠</b>, 이 ${f(Cr.VR, 0)}개`, "한 단계, 컴팩트, 구동을 90° 꺾어 차축으로 전달", `낮은 효율(일반적으로 약 ${r0(Cr.worm * 100)}%), 배터리가 빨리 닳음`],
        [`<b>복합 평기어</b>, ${Cr.p}→${Cr.g1}와 ${Cr.p}→${Cr.g2}`, `${Cr.VR1} × ${Cr.VR2} = ${f(Cr.VR1 * Cr.VR2, 0)}. 효율은 약 ${r0(Cr.eff2 * 100)}%(일반적으로 단마다 ${r0(Cr.spur * 100)}%)`, "부품이 더 많고, 평행한 축이 필요합니다"],
        ["<b>벨트</b>", "조용하고 싸며, 미끄러져서 모터를 보호함", `${f(Cr.VR, 0)}:1 풀리는 너무 커질 것임`],
      ])}
      <p>배터리 장난감에는 복합 기어 열이 이깁니다. 싼 성형 단 두 개가 비를 주고 에너지는 거의 낭비하지 않습니다. 웜은 차고 문이나 잭처럼 느리고 자기 잠금이 되는 구동에 알맞습니다. 그런 곳에서는 짐이 미끄러져 되돌아오지 않는 것이 효율보다 중요합니다.</p>`,
    cam: { target: [ST.choose + 1.4, 4.4, 0], az: 14, el: 8, dist: 48 }, lit: 'stage2', look: {}, scene: 'choose',
    fig: "바퀴를 구동하는 2단 변속기",
  },
];

const Lth = s => M.leverAt(M.U(s, 'lever'));
export const PLATES = {
  ...Object.fromEntries(M.MOTIONS.map(([n, d, e]) => [n, { text: `${cap(n)} 운동: ${d}.`, facts: () => [['examples', e]] }])),
  fulcrum: { text: "받침점: 회전축.", facts: () => [] },
  crowbar: { text: "1종 지레: 받침점이 힘과 짐 사이에 있습니다.", facts: s => [['tilt', `${f(Lth(s) * 180 / Math.PI, 0)}°`], ["MA = VR", f(L.MA, 0)]] },
  lload: { text: "받침점 가까이에 있는 하중.", facts: () => [['load', `${L.load} N`], ['arm', `${L.b} m`]] },
  effort: { text: "받침점에서 먼 곳에 가한 힘: 힘은 육분의 일, 거리는 여섯 배.", facts: () => [['effort', `${f(L.effort, 0)} N`], ['arm', `${L.a} m`]] },
  classes: { text: "2종(짐이 가운데)과 3종(힘이 가운데).", facts: () => M.CLASSES.slice(1).map(([n, , e]) => [n, e]) },
  bellcrank: { text: "벨 크랭크: L자형 지레. 운동을 90° 꺾습니다.", facts: () => [['arms', `${Bl.a} mm, ${Bl.b} mm`], ['force', `× ${f(Bl.a / Bl.b, 1)}`], ['distance', `× ${f(Bl.b / Bl.a, 0)}`]] },
  bellin: { text: "입력으로 미는 힘.", facts: () => [['force', `${Bl.F} N`], ['travel', `${Bl.x} mm`]] },
  bellout: { text: "출력으로 드는 힘.", facts: () => [['force', `${f(Bl.Fout, 0)} N`], ['travel', `${f(Bl.xout, 0)} mm`]] },
  parallel: { text: "평행 링크: 네 개의 회전축이 언제나 평행사변형을 이루므로 쟁반이 수평을 유지합니다.", facts: () => [] },
  driver: { text: "모터 축에 달린 구동 기어.", facts: () => [['teeth', `${S.z1}`], ['speed', `${S.n1} rpm`]] },
  idler: { text: "아이들러: 피동 기어의 방향을 뒤집지만 비는 그대로 둡니다.", facts: () => [['teeth', `${S.zi}`], ['speed', `${r0(S.ni)} rpm`]] },
  driven: { text: "피동 기어: 이는 세 배, 속도는 삼분의 일.", facts: () => [['teeth', `${S.z2}`], ['speed', `${r0(S.n2)} rpm`], ['VR', f(S.VR, 0)]] },
  gframe: { text: "축을 잡아 주는 프레임.", facts: () => [] },
  gA: { text: "기어 A, 모터의 피니언.", facts: () => [['teeth', `${C.A}`], ['speed', `${C.n} rpm`]] },
  gBC: { text: "기어 B와 C는 한 축을 공유하므로 함께 돕니다. 비가 곱해집니다.", facts: () => [['B', `${C.B} teeth`], ['C', `${C.C} teeth`], ['speed', `${r0(C.nB)} rpm`]] },
  gD: { text: "기어 D, 출력.", facts: () => [['teeth', `${C.D}`], ['speed', `${r0(C.nD)} rpm`], ['VR', f(C.VR, 0)]] },
  shafts: { text: "축과 모터.", facts: () => [] },
  worm: { text: "웜과 웜휠: 단조 웜이 한 바퀴 돌 때 웜휠의 이가 하나씩 넘어갑니다.", facts: () => [['VR', `${W.VR}`], ['speed', `${W.n} → ${r0(W.nout)} rpm`]] },
  rack: { text: "랙과 피니언: 회전 운동이 직선 운동이 됩니다.", facts: () => [["피치 지름", `${Rk.d} mm`], ["한 바퀴당 이동 거리", `${f(Rk.travel, 1)} mm`]] },
  bevel: { text: "한 쌍의 베벨: 원뿔 기어 두 개가 구동을 90° 꺾습니다.", facts: () => [['teeth', `${M.BEVEL.z} and ${M.BEVEL.z}`], ['VR', '1']] },
  pdriver: { text: "모터에 달린 작은 구동 풀리.", facts: () => [['diameter', `${Bt.d1} mm`], ['speed', `${Bt.n1} rpm`]] },
  pdriven: { text: "큰 피구동 풀리.", facts: () => [['diameter', `${Bt.d2} mm`], ['speed', `${r0(Bt.n2)} rpm`]] },
  belt: { text: "벨트: 한 바퀴 내내 속도가 같으므로 두 테두리가 똑같이 빠릅니다.", facts: () => [['VR', f(Bt.VR, 0)]] },
  cam: { text: "배 모양 캠: 정지, 그다음 상승과 하강.", facts: s => [['angle', `${r0(360 * M.U(s, 'cam'))}°`]] },
  follower: { text: "칼날형 종동절: 곧게 위아래로만 움직이도록 안내됩니다.", facts: s => [['lift', `${f(M.camTop(2 * Math.PI * M.U(s, 'cam')), 1)} mm`]] },
  liftgraph: { text: "변위 그래프: 캠의 각도에 따른 종동절의 상승.", facts: () => [['dwell', '180°'], ['rise', '90°'], ['fall', '90°']] },
  upper: { text: "고정 도르래: 보에 매달린 풀리 두 개.", facts: () => [] },
  lower: { text: "움직도르래와 그 짐: 줄 네 구간이 붙들고 있습니다.", facts: s => [['lifted', `${f(Tk.h * M.hoistAt(M.U(s, 'eff')), 2)} m`]] },
  rope: { text: "네 구간이 하중을 나눠 지므로 줄의 자유 끝은 짐보다 네 배 더 움직입니다. VR = 4.", facts: () => [['VR', `${Tk.VR}`]] },
  teffort: { text: "밧줄 자유단에 가하는 힘.", facts: () => [['effort', `${Tk.effort} N`], ['MA', f(Tk.MA, 1)]] },
  work: { text: "들인 일(힘 × 당긴 거리)과 얻은 유용한 일(짐 × 높이).", facts: s => { const w = M.hoistAt(M.U(s, 'eff')); return [['in', `${r0(Tk.win * w)} J`], ['out', `${r0(Tk.wout * w)} J`], ['efficiency', `${r0(Tk.eff * 100)}%`]]; } },
  motor: { text: "이가 10개인 피니언이 달린 작은 직류 모터.", facts: () => [['speed', `${Cr.motor} rpm`]] },
  stage1: { text: "첫 단, 그리고 같은 축 위의 피니언.", facts: () => [['VR', `${Cr.VR1}`], ['speed', `${r0(Cr.motor / Cr.VR1)} rpm`]] },
  stage2: { text: "둘째 단이 차축과 바퀴를 돌립니다.", facts: () => [['VR', `${Cr.VR2}`], ['overall', f(Cr.VR, 0)], ['speed', `${Cr.wheel} rpm`]] },
};
