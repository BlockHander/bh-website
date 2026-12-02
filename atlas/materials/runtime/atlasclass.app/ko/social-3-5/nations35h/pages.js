// Native nations of North America, page by page: text on the left; for the figure the camera, the one lit thing and
// which scene's readout shows. Every number and place comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const MAPCAM = { target: at('areas', -97, 38.5), az: 0, el: 56, dist: 76 };
const DIO = k => ({ target: [ST[k], 0.6, 0.4], az: 0, el: 34, dist: 42 });

export const PAGES = [
  {
    kicker: "3장", title: "북아메리카의 원주민 국가", sub: "땅이 저마다의 삶의 방식을 만든 과정",
    body: `
      <p class="lede">유럽 사람들이 오기 전, 사람들은 수천 년 동안 북아메리카에서 살았습니다. 그들은 수백 개의 <b>부족</b>을 이루었고, 각자 자기만의 언어, 믿음, 정부가 있었습니다.</p>
      <p>비슷한 곳에 살던 부족들은 흔히 비슷하게 살았습니다. 역사학자들은 그들을 <b>문화권</b>으로 묶습니다. 각 문화권의 땅, 물, 기후가 집, 음식, 옷을 만들었습니다.</p>
      ${rows(["문화권", "그 문화권의 일부 부족"], M.AREAS.map(a => [a.name, a.nations.join(', ')]))}
      <p>그림은 한 번에 한 문화권씩 밝힙니다. 경계선은 대략만 그렸습니다.</p>`,
    cam: MAPCAM, lit: 'area', look: { today: 0 }, scene: 'areas',
    fig: "북아메리카의 문화권",
  },
  {
    kicker: "3.1 · 5학년", title: "동부 삼림 지대", sub: "롱하우스와 세 자매",
    body: `
      <p class="lede">동부 삼림 지대에는 울창한 숲, 많은 강, 추운 겨울이 있었습니다.</p>
      <p><b>하우데노사우니</b>(이로쿼이)는 느릅나무 껍질을 덮은 나무 기둥으로 만든 <b>롱하우스</b>에서 살았습니다. 한 씨족의 여러 가족이 롱하우스 하나를 함께 썼습니다. 씨족의 어머니들이 추장을 뽑았습니다.</p>
      <p>그들은 <b>세 자매</b>를 함께 길렀습니다. 옥수수는 키 크게 자라고, 콩은 옥수수 줄기를 타고 오르고, 넓은 호박잎은 흙에 그늘을 드리웁니다. 그림은 밭 하나에 심어서 자라게 합니다.</p>
      <p>다섯 부족인 ${M.NATIONS5.slice(0, -1).join(', ')}와(과) ${M.NATIONS5.at(-1)}은(는) 평화의 대법 아래 모여 <b>하우데노사우니 연맹</b>을 이루었습니다. 터스카로라가 ${M.TUSCARORA}쯤 합류해 여섯 부족이 되었습니다.</p>`,
    cam: DIO('woodlands'), lit: 'sisters', look: { today: 0 }, scene: 'woodlands',
    fig: "롱하우스와 세 자매 밭",
  },
  {
    kicker: "3.2 · 5학년", title: "대평원", sub: "들소와 말",
    body: `
      <p class="lede">대평원은 풀의 바다입니다. 한때 <b>들소</b>(버펄로)의 커다란 무리가 이곳을 돌아다녔습니다.</p>
      <p>라코타, 샤이엔, 코만치 같은 부족들은 들소 떼를 따라다녔습니다. 그들의 집은 <b>티피</b>였습니다. 들소 가죽을 덮은 기둥 집이라 빨리 걷어서 들고 갈 수 있었습니다.</p>
      <p>그들은 들소의 모든 부분을 썼습니다.</p>
      ${rows(['part', "용도"], M.BISON_USES)}
      <p>스페인 식민지 사람들이 아메리카에 말을 들여왔습니다. 1700년대에는 많은 평원 부족이 말을 타고 사냥하고 이동했습니다.</p>`,
    cam: DIO('plains'), lit: 'bison', look: { today: 0 }, scene: 'plains',
    fig: "티피 야영지와 들소 떼",
  },
  {
    kicker: "3.3 · 5학년", title: "남서부", sub: "메마른 땅의 푸에블로",
    body: `
      <p class="lede">남서부는 덥고 건조하며 비가 적게 옵니다.</p>
      <p>호피와 주니 같은 <b>푸에블로</b> 사람들은 <b>어도비</b>로 집을 지었습니다. 어도비는 진흙과 짚을 햇볕에 말린 벽돌입니다. 두꺼운 어도비 벽은 낮에는 시원하고 밤에는 따뜻합니다.</p>
      <p>집은 층층이 쌓았고, 위층은 아래층보다 안쪽으로 들어가 있었습니다. 사람들은 <b>사다리</b>를 타고 지붕으로 올라갔습니다. 옥수수, 콩, 호박을 키웠고 물 한 방울도 아껴 썼습니다.</p>
      <p><b>디네</b>(나바호)는 문이 떠오르는 해를 향해 동쪽을 보는 둥근 집인 <b>호건</b>을 지었습니다.</p>`,
    cam: DIO('southwest'), lit: 'pueblo', look: { today: 0 }, scene: 'southwest',
    fig: "푸에블로와 호건",
  },
  {
    kicker: "3.4 · 5학년", title: "북서 해안", sub: "삼나무와 연어",
    body: `
      <p class="lede">북서 해안은 비가 많이 오고, 키 큰 삼나무 숲이 있고, 강에는 물고기가 가득합니다.</p>
      <p>해마다 <b>연어</b>가 강을 거슬러 올라옵니다. 틀링깃, 하이다, 치누크 같은 부족들은 일 년 내내 먹을 만큼 잡아서 말렸습니다.</p>
      <p>가까이에 먹을 것이 많아서 한곳에 머물 수 있었습니다. 그들은 삼나무로 큰 <b>판자집</b>을 지었고, 삼나무 한 그루로 카누를 깎았으며, 한 가족의 역사를 들려주는 동물을 새긴 <b>토템 기둥</b>을 세웠습니다.</p>
      <p><b>포틀래치</b>에서는 한 가족이 잔치를 열고 중요한 일을 기념해 선물을 나누어 주었습니다.</p>`,
    cam: DIO('northwest'), lit: 'totem', look: { today: 0 }, scene: 'northwest',
    fig: "판자집, 토템 기둥, 연어 떼",
  },
  {
    kicker: "3.5 · 5학년", title: "오늘날의 원주민 부족", sub: "스스로 가진 정부",
    body: `
      <p class="lede">원주민 부족은 과거에만 있는 것이 아닙니다. 오늘날 미국에는 수백만 명의 원주민이 삽니다.</p>
      <p>미국은 부족 ${M.TRIBES}개를 인정합니다. 각 부족은 <b>주권</b>을 가진 국가입니다. 자기 정부가 있고, 자기 법을 만들고, 자기 학교, 법원, 경찰을 운영합니다.</p>
      <p>나바호 네이션은 땅이 가장 넓어서 애리조나, 뉴멕시코, 유타에 걸쳐 약 ${M.NAVAJO_MI2.toLocaleString('en-US')}제곱마일입니다. 그림은 세 부족의 수도를 표시합니다.</p>
      ${rows(['nation', 'capital'], M.CAPS.map(c => [c[0], c[1]]))}`,
    cam: MAPCAM, lit: 'today', look: { today: 1 }, scene: 'areas',
    fig: "오늘날 원주민 부족 세 곳의 수도",
  },
];

const c = s => s.c;
export const PLATES = {
  namap: { text: "수천 년 동안 원주민 부족의 고향이었던 북아메리카.", facts: () => [["표시된 문화권", String(M.AREAS.length)]] },
  area: { text: "문화권: 땅 때문에 비슷한 삶의 방식을 가지게 된 부족들.", facts: s => { const a = M.AREAS[M.areaAt(c(s))]; return [['area', a.name], ['nations', a.nations.join(', ')]]; } },
  today: { text: `오늘날 미국은 부족 ${M.TRIBES}개를 인정하며, 각 부족은 자기 정부를 가지고 있습니다.`, facts: s => { const k = M.CAPS[M.capAt(c(s))]; return [['nation', k[0]], ['capital', k[1]]]; } },
  longhouse: { text: "롱하우스: 아치 모양으로 휜 기둥에 느릅나무 껍질을 덮은 집. 한 씨족의 가족들이 집을 따라 살았고, 가족마다 자기 불이 있었습니다.", facts: () => [['people', "하우데노사우니"], ['material', "나무와 느릅나무 껍질"]] },
  sisters: { text: "세 자매: 옥수수는 콩을 받쳐 주고, 호박은 그늘을 드리워 잡초를 막습니다.", facts: s => [['now', M.stage(c(s))]] },
  camp: { text: "티피: 기둥과 들소 가죽으로 만들어 들소 떼를 따라 빨리 접어 옮길 수 있었습니다.", facts: () => [['people', "라코타"], ['material', "기둥과 들소 가죽"]] },
  bison: { text: "들소는 음식, 옷, 집, 도구를 주었습니다.", facts: s => { const u = M.BISON_USES[M.useAt(c(s))]; return [[u[0], u[1]]]; } },
  rider: { text: "말은 스페인 식민지에서 와서 평원을 가로질러 북쪽으로 퍼졌습니다.", facts: () => [['by', "1700년대"]] },
  pueblo: { text: "푸에블로: 층층이 쌓은 어도비 집으로, 사다리를 타고 오릅니다.", facts: () => [['stories', String(M.STORIES)], ['material', "어도비(햇볕에 말린 진흙과 짚)"]] },
  climber: { text: "사다리가 지붕에서 지붕으로 이어졌습니다.", facts: s => [['story', String(Math.min(M.STORIES, Math.floor(M.climb(c(s))) + 1))]] },
  hogan: { text: "디네의 호건: 통나무와 흙으로 지은 둥근 집으로, 문이 동쪽을 향합니다.", facts: () => [["문이 향하는 쪽", 'east']] },
  plankhouse: { text: "판자집: 삼나무 뼈대 위에 삼나무 판자를 덮은 집.", facts: () => [['material', 'cedar']] },
  totem: { text: "토템 기둥: 한 가족의 이야기를 들려주는 동물을 삼나무에 새겼습니다.", facts: () => [['material', 'cedar']] },
  salmon: { text: "연어는 해마다 강을 거슬러 헤엄칩니다. 말린 연어는 겨울 내내 사람들을 먹였습니다.", facts: () => [["표시된 물고기", String(M.SALMON)]] },
  canoe: { text: "삼나무 한 그루를 깎아 만든 카누.", facts: () => [['material', "삼나무 통나무 하나"]] },
};
