// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date, number and quotation comes from model.js (sources there).
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const L = M.THINKERS;

export const PAGES = [
  {
    kicker: "13장", title: "과학 혁명과 계몽주의", sub: "새로운 앎의 방법, 새로운 정부 사상",
    body: `
      <p class="lede">수 세기 동안 유럽 사람들은 큰 물음에 답할 때 고대의 저술가와 교회를 따랐습니다. ${M.COPERNICUS}년경부터 ${M.DOCS.at(-1).y}년경까지 점점 더 많은 사람이 새로운 방법으로, 곧 스스로 관찰하고 시험하고 생각해서 답을 찾기 시작했습니다.</p>
      <p>먼저 사람들이 우주를 보는 눈을 바꾼 <b>과학 혁명</b>이 왔습니다. 그다음에는 사상가들이 이성을 써서 사람들이 어떻게 다스려져야 하는지 묻는 <b>계몽주의</b>가 왔습니다. 이들의 생각은 독립 선언문과 미국 헌법을 만드는 데 도움이 되었습니다.</p>
      <p>그림은 ${red('red')}에서 이 시대의 위대한 책 가운데 일부가 쓰인 도시들을, 시간이 흐르는 순서대로 보여 줍니다.</p>`,
    cam: { target: camAt(8, 49), az: 0, el: 62, dist: 46 }, lit: 'places', look: {}, scene: 'eu',
    fig: "새로운 생각이 시작된 곳",
  },
  {
    kicker: '13.1', title: "태양이 중심", sub: "코페르니쿠스, 케플러, 갈릴레이",
    body: `
      <p class="lede">고대 그리스 시대부터 대부분의 유럽 사람들은 지구가 우주의 중심에 가만히 서 있고, 태양과 달, 행성, 별이 그 둘레를 돈다고 믿었습니다. 교회도 이 견해를 가르쳤습니다.</p>
      <ul class="rules">
        <li>${M.COPERNICUS}년에 폴란드의 천문학자 <b>니콜라우스 코페르니쿠스</b>는 ${red("태양")}이(가) 중심에 있고 ${blue('Earth')}은(는) 그 둘레를 도는 행성이라고 주장하는 책을 펴냈습니다.</li>
        <li>${M.KEPLER}년에 <b>요하네스 케플러</b>는 꼼꼼한 측정으로 행성이 완전한 원이 아니라 타원(길쭉한 원)을 그리며 움직인다는 것을 보였습니다.</li>
        <li>${M.GALILEO.scope}년부터 <b>갈릴레오 갈릴레이</b>는 하늘을 향해 망원경을 돌렸습니다. 그는 달의 산을 보았고, ${M.GALILEO.moons}년에는 목성을 도는 위성을 보았습니다. 모든 것이 지구를 도는 것은 아니라는 증거였습니다.</li>
      </ul>
      <p>갈릴레이가 코페르니쿠스를 지지한 일은 그를 곤경에 빠뜨렸습니다. ${M.GALILEO.trial}년에 교회 재판소는 그에게 자기 견해를 철회하도록 강요했고, 그는 남은 평생을 가택 연금 상태로 보냈습니다.</p>`,
    cam: { target: [ST.sky, 0, 0.4], az: 0, el: 48, dist: 25 }, lit: 'center', look: {}, scene: 'sky',
    fig: "지구 중심에서 태양 중심으로",
  },
  {
    kicker: '13.2', title: "아이작 뉴턴", sub: "하늘과 땅에 같은 하나의 법칙",
    body: `
      <p class="lede">${M.NEWTON.principia}년에 영국의 과학자 <b>아이작 뉴턴</b>은 지금까지 쓰인 가장 중요한 과학책 가운데 하나인 <i>프린키피아</i>를 펴냈습니다.</p>
      ${rows(["뉴턴의 생각", "무엇을 말하는가"], M.LAWS)}
      <p>하나의 중력 법칙이 떨어지는 사과와 행성을 똑같이 설명했습니다. 뉴턴은 그림에서처럼 아주 높은 산 위에 대포가 있다고 상상했습니다. 느린 포탄은 땅으로 떨어집니다. 더 빠른 포탄은 더 멀리 떨어집니다. 충분히 빠르게 쏘면 포탄은 땅에 닿지 않고 지구를 한 바퀴 빙 돌며 떨어집니다. 바로 <b>궤도</b>입니다.</p>`,
    cam: { target: [ST.cannon, 0.8, 0], az: 0, el: 6, dist: 30 }, lit: 'ball', look: {}, scene: 'cannon',
    fig: "뉴턴의 대포",
  },
  {
    kicker: '13.3', title: "과학적 방법", sub: "베이컨과 데카르트",
    body: `
      <p class="lede">새로운 과학자들에게는 무엇이 참인지 알아내는 믿을 만한 방법이 필요했습니다. 두 사상가가 이를 만드는 데 도움을 주었습니다.</p>
      <ul class="rules">
        <li>영국의 저술가 <b>프랜시스 베이컨</b>은 ${M.BACON}년에 사람들이 옛 책을 믿기만 할 것이 아니라 관찰하고 실험해서 자연을 알아야 한다고 주장했습니다.</li>
        <li>프랑스의 사상가 <b>르네 데카르트</b>는 ${M.DESCARTES}년에 이성이 증명할 때까지는 모든 것을 의심해야 한다고 썼습니다. 그가 의심할 수 없었던 단 하나는 자신이 생각하고 있다는 것이었습니다. “나는 생각한다, 고로 존재한다.”</li>
      </ul>
      <p>두 사람의 생각이 합쳐져 <b>과학적 방법</b>이 되었습니다. 그림 속 순환처럼 질문하고, 가설을 세우고, 시험하고, 관찰하고 측정하고, 다른 사람이 확인할 수 있는 결론을 내리는 것입니다. 현미경, 망원경, 기압계(${M.TORRICELLI}) 같은 새로운 도구도 도움이 되었습니다.</p>
      <p>이 과학자들 가운데 많은 사람은 신앙이 깊었습니다. 그들은 하느님이 세상을 움직이는 법칙을 발견하고 있다고 믿었습니다.</p>`,
    cam: { target: [ST.method, -0.3, 0], az: 0, el: 6, dist: 40 }, lit: 'step', look: {}, scene: 'method',
    fig: "과학적 방법",
  },
  {
    kicker: '13.4', title: "계몽주의", sub: "이성을 정부와 사회에 적용하다",
    body: `
      <p class="lede">이성으로 자연을 설명할 수 있다면, 사람들이 어떻게 살고 어떻게 다스려져야 하는지도 이성으로 알 수 있지 않을까 하고 사상가들은 물었습니다. 이 움직임을 <b>계몽주의</b>라고 합니다.</p>
      ${rows(['thinker', "큰 생각"], L.map(t => [`${t.name}<br><small>${t.book}, ${t.y}</small>`, t.idea]))}
      <p>핵심 생각은 <b>자연권</b>이었습니다. 자연권은 모든 사람이 태어날 때부터 가지는 것으로, 어떤 정부도 빼앗을 수 없습니다. 로크의 말로는 “생명, 자유, 재산”입니다. 루소는 자기 책을 이렇게 시작했습니다. “사람은 자유롭게 태어났으나, 어디에서나 쇠사슬에 묶여 있다.”</p>`,
    cam: { target: camAt(4, 49), az: 0, el: 62, dist: 34 }, lit: 'places', look: {}, scene: 'eu',
    fig: "사상가들이 글을 쓴 곳",
  },
  {
    kicker: '13.5', title: "삼권 분립", sub: "몽테스키외의 삼권",
    body: `
      <p class="lede">${L[1].y}년에 프랑스의 저술가 <b>몽테스키외</b>는 정부의 권력이 나뉘어 어떤 한 사람이나 집단도 그것을 모두 쥐지 못해야만 자유가 안전하다고 주장했습니다.</p>
      ${rows(['branch', "하는 일", "미국에서는"], M.BRANCHES)}
      <p>각 부는 다른 부를 제한, 곧 <b>견제</b>할 수 있어서 세 부가 <b>균형</b>을 이룹니다. 그림은 견제를 하나씩 보여 줍니다.</p>
      <p>미국 헌법을 쓴 사람들은 몽테스키외를 꼼꼼히 공부했습니다. 제임스 매디슨은 ${M.FED47}년에 이렇게 썼습니다. “이 문제에서 늘 묻고 인용하는 신탁은 저 유명한 몽테스키외이다.”</p>`,
    cam: { target: [ST.branches, 1.4, 0], az: 0, el: 16, dist: 37 }, lit: 'check', look: {}, scene: 'branches',
    fig: "견제와 균형",
  },
  {
    kicker: '13.6', title: "정부를 세운 생각들", sub: "계몽주의에서 헌법까지",
    body: `
      <p class="lede">계몽주의의 생각은 책 속에만 머물지 않았습니다. 새 정부의 법에 쓰였습니다.</p>
      <ul class="rules">
        <li><b>독립 선언문</b>(${M.DOCS[1].y})은 로크의 생각을 이어받았습니다. “모든 사람은 평등하게 창조되었고, 창조주로부터 빼앗길 수 없는 어떤 권리를 부여받았으며, 그 가운데에는 생명과 자유와 행복 추구가 있다.” 선언문은 정부가 “피치자의 동의”에서 권력을 얻는다고 말합니다.</li>
        <li><b>미국 헌법</b>(${M.DOCS[2].y})은 몽테스키외를 따라 권력을 세 부로 나누었습니다. <b>권리 장전</b>(${M.DOCS[4].y})은 볼테르가 지키려 한 말과 종교의 자유 같은 자유를 보호합니다.</li>
        <li>${M.DOCS[3].y}년에 프랑스 혁명의 <b>인간과 시민의 권리 선언</b>은 모든 사람이 자유롭게, 권리에서 평등하게 태어난다고 선언했습니다.</li>
      </ul>
      <p>이 약속은 처음에는 모든 사람에게 지켜지지 않았습니다. 노예가 된 사람들과 여성은 빠졌습니다. 그러나 자연권과 평등이라는 생각은 이들이 나중에 그 권리를 요구할 말을 주었습니다.</p>`,
    cam: { target: [ST.time, 0.8, 0], az: 0, el: 30, dist: 42 }, lit: 'docs', look: {}, scene: 'time',
    fig: "책에서 건국 문서로",
  },
];

export const PLATES = {
  land: { text: "유럽. 과학 혁명과 계몽주의가 시작된 곳입니다.", facts: () => [] },
  places: { text: "이 시대의 위대한 책 가운데 일부가 쓰인 도시들.", facts: () => M.PLACES.map(p => [`${p.name}, ${p.y}`, p.who]) },
  orbits: { text: "중심을 도는 궤도. 크기, 거리, 속력은 실제 비율이 아닙니다.", facts: () => [["케플러", `${M.KEPLER}: 원이 아니라 타원`]] },
  center: { text: "중심에 있는 것: 옛 견해에서는 지구, 코페르니쿠스의 견해에서는 태양.", facts: s => [['now', M.helio(s.c) > 0.5 ? "태양이 중심" : "지구가 중심"], ["코페르니쿠스", `${M.COPERNICUS}`]] },
  earth: { text: "지구: 하루에 한 번 자전하고 1년에 한 번 태양을 도는 행성.", facts: () => [] },
  planets: { text: "태양에 가장 가까운 행성들.", facts: () => M.ORBITS.map(([n]) => [n, '']) },
  globe: { text: "모든 것을 중심으로 끌어당기는 지구.", facts: () => [] },
  mountain: { text: "뉴턴이 상상한 산. 꼭대기가 공기보다 높을 만큼 높습니다.", facts: () => [] },
  paths: { text: "앞선 발사들의 경로: 더 빠를수록 지구를 따라 더 멀리 떨어집니다.", facts: () => [] },
  ball: { text: "날아가는 포탄: 내내 지구 쪽으로 떨어지지만, 옆으로 너무 빨리 움직여서 땅이 그 아래로 휘어져 멀어집니다.", facts: s => [['shot', `${M.shotOf(s.c) + 1} of ${M.CANNON.shots.length}`], ['speed', `궤도 속력의 ${Math.round(100 * M.CANNON.shots[M.shotOf(s.c)])}%`]] },
  cycle: { text: "과학적 방법: 질문과 시험의 순환.", facts: () => M.METHOD.map((t, i) => [`${i + 1}`, t]) },
  step: { text: "순환이 지금 와 있는 단계.", facts: s => [['step', M.METHOD[M.cycStep(s.c)]]] },
  reason: { text: "이성과 증거: 베이컨은 실험을, 데카르트는 추론을 강조했습니다.", facts: () => [["베이컨", `${M.BACON}`], ["데카르트", `${M.DESCARTES}`]] },
  branches: { text: "세 부의 정부, 각각 맡은 일이 있습니다.", facts: () => M.BRANCHES.map(([n, w, who]) => [n, `${w} (${who})`]) },
  check: { text: "견제: 한 부가 다른 부를 제한하는 것.", facts: s => [['now', M.CHECKS[M.chkI(s.c)][2]]] },
  timeline: { text: "코페르니쿠스에서 권리 장전까지의 해들.", facts: s => [['year', `${Math.round(M.tlYear(s.c))}`]] },
  ideas: { text: "과학과 사상의 위대한 책들.", facts: () => M.EVENTS.filter(([y]) => !M.DOCS.some(d => d.y === y)).map(([y, t]) => [`${y}`, t]) },
  docs: { text: "계몽주의의 생각을 법에 담은 건국 문서들.", facts: () => M.DOCS.map(d => [`${d.y}`, `${d.name}: ${d.what}`]) },
  cursor: { text: "연표가 닿은 해.", facts: s => [['year', `${Math.round(M.tlYear(s.c))}`]] },
};
