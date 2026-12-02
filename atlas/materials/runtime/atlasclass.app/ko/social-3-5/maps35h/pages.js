// Maps and the five themes, page by page: text on the left; for the figure on the right the camera, the one lit thing
// and which scene's readout shows. Every number and place comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "1장", title: "지도와 다섯 가지 주제", sub: "지도 읽기와 장소를 보는 다섯 가지 방법",
    body: `
      <p class="lede"><b>지도</b>는 어떤 장소를 위에서 내려다본 모습으로 그린 그림입니다.</p>
      <p>이 지도는 미국을 보여 줍니다. 북쪽이 위입니다. <b>나침반 장미</b>는 네 가지 <b>기본 방위</b>인 북, 동, 남, 서를 보여 줍니다.</p>
      <p>그 사이에는 <b>중간 방위</b>인 북동, 남동, 남서, 북서가 있습니다. 빨간 바늘이 하나씩 차례로 이름을 알려 주는 것을 보세요.</p>`,
    cam: { target: at('cover', -95, 36.5), az: 0, el: 58, dist: 84 }, lit: 'rose', look: { grid: 0 }, scene: 'cover',
    fig: "미국과 나침반 장미",
  },
  {
    kicker: "1.1 · 3학년", title: "지도의 구성 요소", sub: "제목, 나침반 장미, 범례, 축척",
    body: `
      <p class="lede">대부분의 지도에는 같은 요소가 있습니다. 각 요소는 지도를 읽는 데 도움이 됩니다.</p>
      <ul class="rules">
        <li><b>제목</b>: 지도가 무엇을 보여 주는지 알려 줍니다.</li>
        <li><b>나침반 장미</b>: 방위를 보여 줍니다.</li>
        <li><b>범례</b>(<b>키</b>): 각 기호가 무슨 뜻인지 알려 줍니다.</li>
        <li><b>축척</b>: 실제로 얼마나 떨어져 있는지 알려 줍니다.</li>
      </ul>
      <p>이 마을 지도에서 범례를 보면 지붕이 어두운 건물이 학교입니다. 걷는 사람은 집에서 출발해 동쪽으로 ${M.EAST1}블록, 북쪽으로 ${M.NORTH1}블록 가면 학교에 닿습니다.</p>`,
    cam: { target: [ST.town + 2.2, 0, 0.6], az: 0, el: 50, dist: 50 }, lit: 'walk', look: { grid: 0 }, scene: 'town',
    fig: "마을 지도: 학교 가는 길",
  },
  {
    kicker: "1.2 · 3학년", title: "축척과 거리", sub: "실제로는 얼마나 멀까?",
    body: `
      <p class="lede">지도는 그것이 보여 주는 장소보다 훨씬 작습니다. <b>축척</b>은 얼마나 작게 그렸는지 알려 줍니다.</p>
      <p>이 지도에서 축척 막대 한 칸은 ${M.SCALE.miles}마일을 뜻합니다. 막대를 밀브룩에서 파인 힐까지 대 보세요. ${M.SCALE.lengths}번 들어갑니다.</p>
      <div class="eq">${M.SCALE.lengths} × ${M.SCALE.miles}마일 = ${M.MILES2}마일</div>
      <p>그러니 두 마을은 약 ${M.MILES2}마일 떨어져 있습니다. 구불구불한 길은 두 마을을 잇는 직선보다 깁니다.</p>`,
    cam: { target: [ST.scale, 0, 0.4], az: 0, el: 46, dist: 42 }, lit: 'ruler', look: { grid: 0 }, scene: 'scale',
    fig: "축척 막대로 재기",
  },
  {
    kicker: '1.3 · Grade 3', title: "대륙과 대양", sub: "가장 큰 땅과 물",
    body: `
      <p class="lede">지구에는 일곱 개의 <b>대륙</b>과 다섯 개의 <b>대양</b>이 있습니다.</p>
      <p>대륙을 큰 것부터 작은 것 순서로 말하면 ${M.CONTINENTS.slice(0, -1).join(', ')}와(과) ${M.CONTINENTS.at(-1)}입니다. 남극 대륙은 남극점 둘레에 있어서 이 지도의 아래쪽 밖에 있습니다.</p>
      <p>대양을 큰 것부터 작은 것 순서로 말하면 ${M.OCEANS.slice(0, -1).join(', ')}와(과) ${M.OCEANS.at(-1)}입니다. 지구 표면의 약 71퍼센트는 물입니다.</p>
      <p>미국은 북아메리카에 있습니다. 그림은 대륙을 한 번에 하나씩 밝힙니다.</p>`,
    cam: { target: at('world', 10, 12), az: 0, el: 62, dist: 150 }, lit: 'cont', look: { grid: 0 }, scene: 'world',
    fig: "대륙과 대양",
  },
  {
    kicker: "1.4 · 4학년", title: "위도와 경도", sub: "모든 장소에 주소를 주는 격자",
    body: `
      <p class="lede"><b>위도</b>와 <b>경도</b>의 선은 지구 위에 격자를 만듭니다. 모든 장소는 이 격자 위에 한 자리를 가집니다.</p>
      <ul class="rules">
        <li><b>위도</b> 선은 동서 방향으로 뻗습니다. 어떤 장소가 <b>적도</b>에서 북쪽이나 남쪽으로 얼마나 떨어져 있는지 알려 줍니다. 적도는 0°입니다.</li>
        <li><b>경도</b> 선은 남북 방향으로 뻗습니다. 어떤 장소가 <b>본초 자오선</b>에서 동쪽이나 서쪽으로 얼마나 떨어져 있는지 알려 줍니다. 본초 자오선은 0°이며 런던을 지납니다.</li>
      </ul>
      <p>적도는 지구를 북반구와 남반구의 두 <b>반구</b>로 나눕니다. 본초 자오선은 지구를 서반구와 동반구로 나누는 데 쓰입니다.</p>
      ${rows(['city', 'latitude', 'longitude'], M.CITIES.map(c => [c.name, M.fmtLat(c.lat), M.fmtLon(c.lon)]))}`,
    cam: { target: at('world', 10, 12), az: 0, el: 62, dist: 150 }, lit: 'city', look: { grid: 1 }, scene: 'world',
    fig: "적도, 본초 자오선, 도시 네 곳",
  },
  {
    kicker: "1.5 · 3학년", title: "지리의 다섯 가지 주제", sub: "장소를 보는 다섯 가지 방법",
    body: `
      <p class="lede">지리학자는 어떤 장소에 대해 다섯 가지 종류의 질문을 합니다. 이것이 <b>지리의 다섯 가지 주제</b>입니다.</p>
      <ul class="rules">
        <li><b>위치</b>: 어디에 있나요? 정확한 위치는 주소와 같습니다. 상대적 위치는 비교합니다. 그 마을은 강의 동쪽에 있습니다.</li>
        <li><b>장소</b>: 어떤 곳인가요? 언덕과 강은 자연적 특징입니다. 집과 도로는 인문적 특징입니다.</li>
        <li><b>인간과 환경의 상호작용</b>: 사람과 땅은 서로를 어떻게 바꾸나요? 농부는 밭을 갑니다. 사람들은 강을 건너려고 다리를 놓습니다.</li>
        <li><b>이동</b>: 사람, 물건, 생각은 어떻게 오가나요? 트럭으로, 배로, 전화로 오갑니다.</li>
        <li><b>지역</b>: 어떤 구역에 공통점이 있나요? 강 동쪽의 농장들은 농업 지역을 이룹니다.</li>
      </ul>`,
    cam: { target: [ST.themes, 0.4, 0.2], az: 0, el: 36, dist: 50 }, lit: 'themes', look: { grid: 0 }, scene: 'themes',
    fig: "강 유역, 한 번에 한 주제씩",
  },
];

const c = s => s.c;
export const PLATES = {
  usmap: { text: "위에서 내려다본 미국. 대부분의 지도에서 북쪽은 위입니다.", facts: () => [["지도의 위쪽", 'north']] },
  rose: { text: "나침반 장미는 방위를 보여 줍니다. 빨간 바늘이 하나씩 차례로 이름을 알려 줍니다.", facts: s => { const d = M.DIRS[M.dirAt(c(s)).k]; return [['pointing', `${d[0]} (${d[1]})`], ['cardinal', "북, 동, 남, 서"], ['intermediate', "북동, 남동, 남서, 북서"]]; } },
  town: { text: "가상의 마을입니다. 가로(street)는 동서로, 세로(avenue)는 남북으로 뻗습니다.", facts: () => [["가로로 늘어선 블록", String(M.TOWN.cols - 1)]] },
  river: { text: "대부분의 지도에서 물은 파란색으로 그립니다.", facts: () => [['symbol', "파란 선"]] },
  school: { text: "학교: 범례는 그 기호를 지붕이 어두운 건물로 보여 줍니다.", facts: () => [["집에서부터", `동쪽 ${M.EAST1}, 북쪽 ${M.NORTH1}`]] },
  key: { text: "범례는 지도의 각 기호가 무슨 뜻인지 알려 줍니다.", facts: () => [['symbols', "집, 학교, 공원, 강"]] },
  bar: { text: "축척 막대: 막대의 한 칸은 한 블록을 뜻합니다.", facts: () => [["1칸", "1블록"]] },
  rose1: { text: "나침반 장미. 북쪽이 위이므로 동쪽은 오른쪽입니다.", facts: () => [['up', 'north'], ['right', 'east']] },
  walk: { text: `학교 가는 길: 동쪽으로 ${M.EAST1}블록, 그다음 북쪽으로 ${M.NORTH1}블록.`, facts: s => { const w = M.walker(c(s)); return [['east', `${M.EAST1}블록 중 ${Math.floor(w.x + 1e-6)}블록`], ['north', `${M.NORTH1}블록 중 ${Math.floor(w.y + 1e-6)}블록`]]; } },
  county: { text: "가상의 두 마을이 있는 카운티 지도.", facts: () => [['towns', "Millbrook, Pine Hill"]] },
  bar2: { text: `이 지도에서 축척 막대 한 칸은 ${M.SCALE.miles}마일을 뜻합니다.`, facts: () => [["1칸", `${M.SCALE.miles} miles`]] },
  ruler: { text: "한 마을에서 다른 마을까지 이어 붙인 축척 막대.", facts: s => { const n = M.laid2(c(s)); return [["붙인 칸 수", `${n} of ${M.SCALE.lengths}`], ['distance', `${n * M.SCALE.miles} miles`]]; } },
  world: { text: "종이에 납작하게 펼친 온 세계. 지구본은 늘어나지 않은 모습을 보여 줍니다.", facts: () => [['continents', String(M.CONTINENTS.length)], ['oceans', String(M.OCEANS.length)]] },
  cont: { text: "대륙은 지구에서 가장 큰 일곱 개의 땅덩어리 중 하나입니다.", facts: s => [['lit', M.contAt(c(s))], ['largest', M.CONTINENTS[0]], ['smallest', M.CONTINENTS.at(-1)]] },
  equator: { text: "적도: 위도 0°, 북극과 남극의 한가운데를 지나는 선.", facts: () => [['latitude', '0°']] },
  meridian: { text: "본초 자오선: 경도 0°. 런던의 그리니치를 지납니다.", facts: () => [['longitude', '0°']] },
  city: { text: "도시의 위도와 경도: 두 선이 만나는 곳.", facts: s => { const cy = M.CITIES[M.cityAt(c(s)).k]; return [['city', cy.name], ['latitude', M.fmtLat(cy.lat)], ['longitude', M.fmtLon(cy.lon)]]; } },
  valley: { text: "가상의 강 유역: 언덕, 강, 마을, 도로, 농장.", facts: () => [['themes', String(M.THEMES.length)]] },
  themes: { text: "지리의 다섯 가지 주제. 지금 읽는 주제에 속하는 것이 빨간색입니다.", facts: s => { const t = M.THEMES[M.themeAt(c(s))]; return [['theme', t[0]], ['asks', t[1]]]; } },
};
