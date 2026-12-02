// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const best = M.DESIGNS.find(d => d[0] === M.BEST);

export const PAGES = [
  {
    kicker: "4장", title: "에너지", sub: "운동, 충돌, 회로, 그리고 자원",
    body: `
      <p class="lede"><b>에너지</b>는 물건을 움직이고, 빛나게 하고, 뜨겁게 하고, 소리를 내게 하는 것입니다. 에너지는 결코 다 쓰여 없어지지 않습니다. 이곳저곳으로 옮겨 가고 모습을 바꿉니다.</p>
      <p>그림에서 공 두 개가 경사로 두 개를 굴러 내려와 종이컵 두 개에 부딪힙니다. 더 높은 곳에서 놓은 공은 아래에서 더 빠르게 움직이므로 컵을 더 멀리 밉니다.</p>`,
    cam: { target: [ST.ramp - 3, 1.2, 0], az: -22, el: 18, dist: 34 }, lit: 'high1', look: {}, scene: 'ramp',
    fig: "공 두 개, 경사로 두 개",
  },
  {
    kicker: "4.1 · 4학년", title: "속력과 에너지", sub: "빠르게 움직일수록 에너지가 더 많다",
    body: `
      <p class="lede">움직이는 물체에는 <b>운동 에너지</b>가 있습니다. 빠르게 움직일수록 에너지가 더 많습니다.</p>
      <p>경사로의 더 높은 곳에서 놓은 공은 아래에 닿을 때 더 빠르게 움직입니다. 줄 수 있는 에너지가 더 많아서 컵을 더 멀리 밉니다. 한 학급이 이것을 실험했습니다(가상의 결과).</p>
        ${rows(["놓은 높이", "컵이 미끄러진 거리"], M.RAMP_TEST.map(([h, d]) => [`높이 ${h} cm`, `${d} cm`]))}
      <p>규칙을 찾아보세요. ${M.RAMP_TEST[1][0] - M.RAMP_TEST[0][0]} cm 높아질 때마다 컵은 ${M.PER10} cm 더 멀리 미끄러집니다.</p>`,
    cam: { target: [ST.ramp - 3, 1, 0], az: 0, el: 26, dist: 32 }, lit: 'cupHigh1', look: {}, scene: 'ramp',
    fig: "30 cm와 10 cm에서 놓기",
  },
  {
    kicker: "4.2 · 4학년", title: "충돌할 때의 에너지", sub: "물체가 부딪히면 에너지가 옮겨 가고 모습이 바뀐다",
    body: `
      <p class="lede">두 물체가 <b>충돌</b>하면 에너지가 한 물체에서 다른 물체로 옮겨 갑니다.</p>
      <p>빨간 공이 굴러가 파란 공을 칩니다. 빨간 공은 멈춥니다. 파란 공은 굴러갑니다. 에너지가 파란 공으로 옮겨 간 것입니다.</p>
      <p>딱 하는 소리도 들립니다. 에너지의 일부는 <b>소리</b>로, 조금은 <b>열</b>로 바뀌었습니다. 막대는 가상의 단위로 에너지를 셉니다. 빨간 공은 ${M.E_BEFORE}만큼 가지고 있었습니다. 부딪힌 뒤 파란 공은 ${M.E_AFTER}만큼 가지고 있고, ${M.E_LOST}은(는) 소리와 열이 되었습니다. 사라지는 것은 하나도 없습니다.</p>`,
    cam: { target: [ST.crash - 1, 1, -1.2], az: -10, el: 22, dist: 30 }, lit: 'sound2', look: {}, scene: 'crash',
    fig: "공이 가만히 있는 공을 친다",
  },
  {
    kicker: "4.3 · 4학년", title: "움직이는 에너지", sub: "소리, 빛, 열, 전류",
    body: `
      <p class="lede">에너지는 이곳저곳으로 움직입니다. <b>소리</b>, <b>빛</b>, <b>열</b>, <b>전류</b>로 이동할 수 있습니다.</p>
      <p>그림은 <b>회로</b>입니다. 전지, 전선, 스위치, 전구가 한 고리로 이어져 있습니다. 스위치가 닫히면 고리가 이어집니다. 전류가 전지에서 전구로 에너지를 나르고, 전구는 빛과 열을 냅니다.</p>
      <p>스위치가 열리면 고리가 끊어집니다. 전류가 멈추고 전구는 꺼집니다.</p>
      <p>전선은 같은 방식으로 발전소에서 집으로 에너지를 나릅니다.</p>`,
    cam: { target: [ST.circuit, 0.6, 0], az: -14, el: 46, dist: 22 }, lit: 'current3', look: {}, scene: 'circuit',
    fig: "전지, 스위치, 전구",
  },
  {
    kicker: "4.4 · 4학년", title: "에너지 바꾸기", sub: "에너지를 바꾸는 장치 설계하기",
    body: `
      <p class="lede">많은 장치가 에너지를 한 가지 모습에서 다른 모습으로 바꿉니다. 선풍기는 전기 에너지를 운동으로 바꿉니다. 전등은 전기 에너지를 빛으로 바꿉니다.</p>
      <p>한 학급이 햇빛으로 돌아가는 선풍기를 설계합니다. <b>태양광 패널</b>은 빛을 전기 에너지로 바꾸고, <b>모터</b>는 그것을 운동으로 바꿉니다. 이 설계의 기준과 제한 조건입니다(가상의 수).</p>
      <ul class="rules">
        <li>기준: 선풍기가 햇빛에서 1분에 적어도 ${M.NEED.turns}번 돕니다.</li>
        <li>제한 조건: 패널의 값이 $${M.NEED.cost}을 넘지 않습니다.</li>
      </ul>
        ${rows(['design', 'panel', "1분에 도는 횟수", 'cost'], M.DESIGNS.map(([n, p, t, c]) => [n, p, String(t), `$${c}`]))}
      <p>설계 ${M.BEST}만 기준과 제한 조건을 모두 충족합니다.</p>`,
    cam: { target: [ST.device - 1, 2, 0], az: -12, el: 12, dist: 24 }, lit: 'fan4', look: {}, scene: 'device',
    fig: "태양광 패널이 선풍기를 돌린다",
  },
  {
    kicker: '4.5 · Grade 4', title: "에너지 자원", sub: "재생 가능 자원과 재생 불가능 자원",
    body: `
      <p class="lede">우리가 쓰는 에너지는 <b>천연자원</b>에서 나옵니다.</p>
      <ul class="rules">
        <li><b>재생 불가능</b> 자원은 다 쓰면 없어집니다. 석유, 천연가스, 석탄은 <b>화석 연료</b>로, 아주 오랜 옛날의 식물과 동물이 수백만 년에 걸쳐 만들어졌습니다. 원자력 발전소의 연료는 바위에서 캐냅니다.</li>
        <li><b>재생 가능</b> 자원은 자연적으로 다시 채워집니다. 햇빛, 바람, 흐르는 물, 나무와 그 밖의 식물이 그렇습니다.</li>
      </ul>
        ${rows(['source', "미국 에너지의 비율, 2023"], M.SOURCES.map(S => [S.name, `${S.pct}%`]))}
      <p>화석 연료는 미국이 쓴 에너지의 약 ${M.FOSSIL}%를 차지했습니다. 화석 연료를 태우면 연기와 기체가 공기 중으로 나오고, 캐내면 땅이 바뀝니다. 재생 가능 에너지는 오염을 덜 일으키지만, 설치한 곳의 땅도 바꿉니다.</p>
      <p class="small">비율은 미국 에너지정보청의 자료이며 반올림해서 합이 꼭 100%가 되지는 않습니다.</p>`,
    cam: { target: [ST.sources, 3, 0], az: 0, el: 8, dist: 32 }, lit: 'renew5', look: {}, scene: 'sources',
    fig: "미국의 에너지는 어디에서 왔을까, 2023",
  },
];

export const PLATES = {
  floor1: { text: "평평한 바닥. 컵은 부딪힌 뒤 바닥을 따라 미끄러진다.", facts: () => [] },
  high1: { text: `공을 ${M.HIGH[0]} cm 높이에서 놓았다. 아래에서 더 빠르게 움직인다.`, facts: s => [["지금 속력", `${M.lane(s.c, M.HIGH[0] / 10, M.HIGH[1] / 5).v.toFixed(1)} (그림의 단위)`]] },
  low1: { text: `공을 ${M.LOW[0]} cm 높이에서 놓았다. 아래에서 더 느리게 움직인다.`, facts: s => [["지금 속력", `${M.lane(s.c, M.LOW[0] / 10, M.LOW[1] / 5).v.toFixed(1)} (그림의 단위)`]] },
  cupHigh1: { text: "더 빠른 공에 맞은 컵. 더 많은 에너지가 컵을 더 멀리 민다.", facts: () => [['slid', `${M.HIGH[1]} cm`]] },
  cupLow1: { text: "더 느린 공에 맞은 컵. 더 짧게 미끄러진다.", facts: () => [['slid', `${M.LOW[1]} cm`]] },
  floor2: { text: "매끄러운 바닥. 공들이 일직선으로 구른다.", facts: () => [] },
  ballA2: { text: "구르는 공. 부딪힐 때까지 운동 에너지가 있다.", facts: s => [['energy', `${M.bars2(s.c)[0]} units`]] },
  ballB2: { text: "맞은 공. 에너지가 그 공으로 옮겨 가서 굴러간다.", facts: s => [['energy', `${M.bars2(s.c)[1]} units`]] },
  sound2: { text: "딱 하는 소리. 에너지의 일부는 소리가 되고 조금은 열이 되었다.", facts: () => [["소리와 열", `${M.E_LOST} unit`]] },
  bars2: { text: "가상의 단위로 나타낸 에너지. 합계는 부딪히기 전과 후가 같다.", facts: s => { const [a, b, l] = M.bars2(s.c); return [["구르는 공", String(a)], ["맞은 공", String(b)], ["소리와 열", String(l)], ['total', String(a + b + l)]]; } },
  board3: { text: "회로를 올려 둔 판.", facts: () => [] },
  battery3: { text: "전지는 에너지를 저장하고 전류를 고리 둘레로 밀어 보낸다.", facts: () => [] },
  wires3: { text: "전선: 전류가 끝까지 지나가는 길.", facts: () => [] },
  switch3: { text: "스위치는 고리를 잇거나 끊는다.", facts: s => [['switch', M.isOn(s.c) ? 'closed' : 'open']] },
  bulb3: { text: "전구. 전류가 가는 철사를 뜨겁게 달궈 빛이 난다.", facts: s => [['bulb', M.isOn(s.c) ? 'on' : 'off']] },
  light3: { text: "빛과 열: 전구에서 나오는 에너지.", facts: () => [] },
  current3: { text: "전류는 고리가 닫혀 있을 때만 흐른다.", facts: s => [['current', M.isOn(s.c) ? 'flowing' : 'stopped']] },
  table4: { text: "학급이 선풍기를 실험하는 탁자.", facts: () => [] },
  sun4: { text: "태양, 빛에너지의 근원.", facts: () => [] },
  rays4: { text: "햇빛이 에너지를 패널로 나른다.", facts: () => [] },
  panel4: { text: "태양광 패널은 빛에너지를 전기 에너지로 바꾼다.", facts: () => [['design', `${M.BEST}, ${best[1]}`]] },
  wire4: { text: "전선이 전류를 모터로 나른다.", facts: () => [] },
  motor4: { text: "모터는 전기 에너지를 운동으로 바꾼다.", facts: () => [] },
  fan4: { text: `돌아가는 선풍기. 설계 ${M.BEST}은(는) 1분에 ${best[2]}번 돈다.`, facts: () => [["1분에 도는 횟수", String(best[2])], ['cost', `$${best[3]}`]] },
  base5: { text: "막대 하나는 2023년에 미국이 쓴 전체 에너지에서 한 에너지원이 차지한 비율이다.", facts: () => [["화석 연료에서 나옴", `${M.FOSSIL}%`]] },
  ...Object.fromEntries(M.SOURCES.map(S => [`${S.key}5`, { text: `${S.name[0].toUpperCase() + S.name.slice(1)}: ${S.kind}.`, facts: () => [['share', `${S.pct}%`]] }])),
};
