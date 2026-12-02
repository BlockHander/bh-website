// Regions of the United States, page by page: text on the left; for the figure the camera, the one lit thing and which
// scene's readout shows. Every number and place comes from model.js.
import * as M from './model.js';
import { mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const R = k => M.REGIONS.find(r => r.key === k);
const res = w => M.RESOURCES.find(r => r[0] === w);
const MAPCAM = which => ({ target: at(which, -96, 36.5), az: 0, el: 56, dist: 72 });

export const PAGES = [
  {
    kicker: "2장", title: "미국의 지역", sub: "땅, 물, 자원, 그리고 주",
    body: `
      <p class="lede">미국에는 주가 ${M.STATES}개 있습니다. 지리학자는 주들을 <b>지역</b>으로 묶습니다. 지역은 장소들에 공통점이 있는 구역입니다.</p>
      <p>흔한 방법 하나는 지역 ${M.REGIONS.length}개를 쓰는 것입니다: ${M.REGIONS.slice(0, -1).map(r => r.name).join(', ')} 그리고 ${M.REGIONS.at(-1).name}. 한 지역의 주들은 서로 가깝고, 흔히 지형, 기후, 먹고사는 방식이 비슷합니다.</p>
      ${rows(['region', 'states'], M.REGIONS.map(r => [r.name, String(r.states.length)]))}
      <p>모든 책이 선을 똑같이 긋지는 않습니다. 어떤 책은 델라웨어, 메릴랜드, 웨스트버지니아를 다른 지역에 넣습니다. 이 지도 밖에 있는 알래스카와 하와이는 서부에 속합니다.</p>`,
    cam: MAPCAM('regions'), lit: 'region', look: {}, scene: 'regions',
    fig: "다섯 지역",
  },
  {
    kicker: '2.1 · Grade 4', title: "산과 평원", sub: "땅의 모양",
    body: `
      <p class="lede"><b>지형</b>은 산, 골짜기, 평원처럼 땅이 자연스럽게 이룬 모양입니다.</p>
      <ul class="rules">
        <li><b>로키산맥</b>은 서부를 지납니다. 높고 험합니다.</li>
        <li><b>애팔래치아산맥</b>은 동부를 지납니다. 훨씬 오래되어서 닳아 낮고 둥글어졌습니다.</li>
        <li><b>대평원</b>은 두 산맥 사이에 있습니다. 넓고 평평해서 농사와 목축에 알맞은 땅입니다.</li>
        <li>낮고 평평한 <b>해안 평야</b>는 대서양과 멕시코만을 따라 이어집니다.</li>
      </ul>
      <p>그림에서는 높은 땅이 더 높이 솟아 있습니다.</p>`,
    cam: MAPCAM('land'), lit: 'mountains', look: {}, scene: 'land',
    fig: "산맥과 평원",
  },
  {
    kicker: "2.2 · 4학년", title: "강, 호수, 해안", sub: "물이 있는 곳",
    body: `
      <p class="lede"><b>미시시피강</b>은 미네소타의 이타스카호에서 시작해 남쪽으로 흘러 멕시코만에 이릅니다.</p>
      <p>더 작은 강들이 많이 흘러 들어옵니다. 배와 바지선이 이 강을 따라 곡식과 물건을 나릅니다.</p>
      <p>다섯 개의 <b>오대호</b>는 미국과 캐나다 사이에 있습니다. 슈피리어호, 미시간호, 휴런호, 이리호, 온타리오호입니다. 미시간호는 전부 미국 안에 있는 유일한 호수입니다.</p>
      <p>미국은 태평양, 대서양, 멕시코만에 해안이 있습니다. 많은 큰 도시가 배가 닿을 수 있는 해안, 호숫가, 강가에서 자랐습니다.</p>`,
    cam: MAPCAM('land'), lit: 'river', look: {}, scene: 'land',
    fig: "미시시피강은 남쪽으로 흐릅니다",
  },
  {
    kicker: "2.3 · 4학년", title: "천연자원", sub: "땅과 물이 주는 것",
    body: `
      <p class="lede"><b>천연자원</b>은 물, 흙, 나무, 석유처럼 사람들이 쓰는 자연의 것입니다.</p>
      <ul class="rules">
        <li><b>재생 가능한</b> 자원은 다시 자라거나 채워집니다. 숲, 농작물, 물고기, 바람, 햇빛이 그렇습니다.</li>
        <li><b>재생 불가능한</b> 자원은 만들어지는 데 수백만 년이 걸립니다. 한번 쓰면 사라집니다. 석유, 석탄, 천연가스가 그렇습니다.</li>
      </ul>
      <p>각 지역은 가진 것을 씁니다. ${R('southwest').name}의 텍사스는 다른 어떤 주보다 석유를 많이 뽑아 올립니다. ${R('west').name}의 와이오밍은 석탄을 가장 많이 캡니다. ${M.NAMES[res('Corn')[5]]}은(는) ${R('midwest').name}의 비옥한 땅에서 옥수수를 기릅니다. 워싱턴주는 사과를 가장 많이 기릅니다. 메인주는 바닷가재로 유명합니다.</p>`,
    cam: MAPCAM('res'), lit: 'nonrenew', look: {}, scene: 'res',
    fig: "자원과 그 나오는 곳",
  },
  {
    kicker: "2.4 · 4학년", title: "주와 주도", sub: "모든 주는 어떻게 짜여 있나",
    body: `
      <p class="lede">주마다 <b>주도</b>가 있습니다. 주 정부가 모이는 도시입니다.</p>
      <p>모든 주는 거의 같은 방식으로 움직입니다. 주마다 자기 헌법이 있고, 주를 이끄는 <b>주지사</b>, 법을 만드는 <b>주 의회</b>, 자기 법원이 있습니다.</p>
      <p>주도가 항상 가장 큰 도시는 아닙니다.</p>
      ${rows(['state', 'capital', "가장 큰 도시"], M.CAPITALS.map(r => [M.NAMES[r[0]], r[1], r[4]]))}
      <p>오하이오에서는 주도와 가장 큰 도시가 같습니다. 바로 콜럼버스입니다.</p>`,
    cam: MAPCAM('caps'), lit: 'state', look: {}, scene: 'caps',
    fig: "주, 주도, 가장 큰 도시",
  },
];

const c = s => s.c;
export const PLATES = {
  regmap: { text: `미국: 주 ${M.STATES}개.`, facts: () => [['states', String(M.STATES)], ['regions', String(M.REGIONS.length)]] },
  region: { text: "그림에서 이름이 불린 지역을 빨간색으로 밝혔습니다.", facts: s => { const r = M.REGIONS[M.regionAt(c(s))]; return [['region', r.name], ['states', String(r.states.length)]]; } },
  landmap: { text: "미국의 땅. 높은 곳이 더 높이 솟아 있습니다.", facts: () => [['ranges', M.RANGES.length + ' shown']] },
  mountains: { text: "서부의 로키산맥과 동부의 애팔래치아산맥, 그 사이의 대평원.", facts: () => M.RANGES.map(r => ['range', r.name]) },
  river: { text: "미시시피강: 미네소타의 이타스카호에서 남쪽으로 멕시코만까지.", facts: () => [['starts', "미네소타의 이타스카호"], ['ends', "멕시코만"]] },
  resmap: { text: "천연자원이 나오는 곳.", facts: () => [['shown', String(M.RESOURCES.length)]] },
  nonrenew: { text: "재생 불가능: 석유와 석탄은 만들어지는 데 수백만 년이 걸렸습니다.", facts: () => M.RESOURCES.filter(r => r[1] === 'nonrenewable').map(r => [r[0], M.NAMES[r[5]]]) },
  renew: { text: "재생 가능: 농작물, 나무, 물고기는 조심해서 쓰면 다시 자랍니다.", facts: () => M.RESOURCES.filter(r => r[1] === 'renewable').map(r => [r[0], M.NAMES[r[5]]]) },
  capmap: { text: "주도가 있는 오십 개의 주.", facts: () => [['states', String(M.STATES)]] },
  state: { text: "주도에 핀이 꽂힌 주 하나.", facts: s => { const r = M.CAPITALS[M.capAt(c(s))]; return [['state', M.NAMES[r[0]]], ['capital', r[1]]]; } },
  city: { text: "사람이 가장 많이 사는, 그 주의 가장 큰 도시.", facts: s => { const r = M.CAPITALS[M.capAt(c(s))]; return [["가장 큰 도시", r[4]]]; } },
};
