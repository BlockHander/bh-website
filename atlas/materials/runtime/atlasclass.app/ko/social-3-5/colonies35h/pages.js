// Exploration and the thirteen colonies, page by page: text on the left; for the figure the camera, the one lit thing
// and which scene's readout shows. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const fmt = n => n.toLocaleString('en-US');
const S = n => M.SETTLE.find(s => s[0] === n);
const COLCAM = { target: at('cols', -77, 38.2), az: 0, el: 60, dist: 76 };

export const PAGES = [
  {
    kicker: "4장", title: "탐험과 13개 식민지", sub: "서쪽으로 항해하고 해안에 정착하기",
    body: `
      <p class="lede">${M.FIRST}년에 영국인 식민지 개척자들이 버지니아의 제임스타운에 요새를 지었어요. ${M.LAST}년까지 영국은 대서양 연안에 식민지를 ${M.COLONIES.length}개 가지고 있었어요.</p>
      <p><b>식민지</b>는 멀리 떨어진 나라가 다스리는 정착지예요. 이 식민지들은 영국(나중에 그레이트브리튼이라고 불렀어요)이 다스렸어요.</p>
      <p>그림에서는 식민지를 순서대로 하나씩 세워요. 식민지는 나중에 생긴 오늘날의 주 경계선으로 그려져 있어요.</p>`,
    cam: COLCAM, lit: 'colonies', look: { reg: 0 }, scene: 'cols',
    fig: "13개 식민지가 하나씩 세워져요",
  },
  {
    kicker: "4.1 · 5학년", title: "유럽 사람들이 탐험한 까닭", sub: "아시아로 가는 더 빠른 길",
    body: `
      <p class="lede">1400년대에 유럽 사람들은 아시아의 향신료, 비단, 금을 원했어요. 육지로 가는 길은 멀고, 느리고, 돈이 많이 들었어요.</p>
      <p>뱃사람들은 바다로 아시아에 닿기를 바랐어요. 나침반 같은 새로운 배와 도구 덕분에 육지에서 더 멀리 항해할 수 있었어요.</p>
      <p><b>크리스토퍼 콜럼버스</b>는 서쪽으로 항해하면 아시아에 닿을 수 있다고 믿었어요. 스페인이 그의 항해 비용을 댔어요. 그의 배 세 척(${M.SAIL.ships.join(', ').replace(/, ([^,]*)$/, ' and $1')})은 ${M.SAIL.left}에 스페인을 떠났어요. 카나리아 제도에 들렀다가 대서양을 건넜어요.</p>
      <p>${M.SAIL.landfall}에 그들은 바하마의 한 섬에 닿았어요. 콜럼버스는 아시아 가까이에 왔다고 생각했어요. 하지만 그가 닿은 곳은 아메리카였어요. 유럽 사람들은 몰랐지만, 그곳에는 이미 수백만 명이 살고 있었어요.</p>`,
    cam: { target: at('voyage', -42, 30), az: 0, el: 60, dist: 84 }, lit: 'voyage', look: { reg: 0 }, scene: 'voyage',
    fig: "콜럼버스의 첫 항해, 1492년",
  },
  {
    kicker: "4.2 · 5학년", title: "스페인, 프랑스, 영국", sub: "북아메리카의 세 제국",
    body: `
      <p class="lede">콜럼버스 이후 유럽 나라들은 아메리카의 땅을 차지하려고 서로 앞다투었어요.</p>
      ${rows(['country', "처음으로 오래 이어진 마을", "원한 것"], [
        ['Spain', `${S("세인트오거스틴")[0]}, ${S("세인트오거스틴")[2]}`, "금과 은, 그리고 자기 종교를 퍼뜨리는 것"],
        ['England', `${S("제임스타운")[0]}, ${S("제임스타운")[2]}`, "농사지을 땅, 그리고 팔 수 있는 재물"],
        ['France', `${S("퀘벡")[0]}, ${S("퀘벡")[2]}`, "모피, 원주민 나라들과 거래했어요"],
      ])}
      <p>플로리다의 세인트오거스틴은 지금의 미국 땅에서 유럽 사람들이 세운 가장 오래된 도시예요. 네덜란드도 뉴네덜란드라는 식민지를 세웠는데, 영국이 1664년에 차지해서 뉴욕이라고 이름을 바꿨어요.</p>`,
    cam: { target: at('emp', -88, 37), az: 0, el: 58, dist: 80 }, lit: 'england', look: { reg: 0 }, scene: 'emp',
    fig: "스페인, 영국, 프랑스가 정착해요",
  },
  {
    kicker: "4.3 · 5학년", title: "제임스타운과 플리머스", sub: "최초의 영국 식민지",
    body: `
      <p class="lede">${M.JAMESTOWN.year}년 5월에 영국인 식민지 개척자 약 ${M.JAMESTOWN.colonists}명이 버지니아의 제임스강 가에 요새를 지었어요. 그들은 그곳을 <b>제임스타운</b>이라고 이름 붙였어요.</p>
      <p>처음 몇 해는 힘들었어요. 많은 개척자가 굶주림과 질병으로 죽었어요. 그곳에 살던 파우하탄 사람들은 그들과 음식을 거래했고, 때로는 싸우기도 했어요.</p>
      <p>그러다 개척자들이 영국에 팔려고 <b>담배</b>를 재배하기 시작했고, 식민지는 커졌어요. ${M.JAMESTOWN.assembly}년에 버지니아의 개척자들은 법을 만들 자신들의 의회를 직접 뽑았어요. 같은 해에 처음으로 노예가 된 아프리카 사람들이 버지니아로 끌려왔어요.</p>
      <p>${M.PLYMOUTH.year}년에 <b>필그림</b>(청교도 순례자)들이 승객 ${M.PLYMOUTH.passengers}명과 함께 <b>메이플라워호</b>를 타고 항해해 매사추세츠에 플리머스를 세웠어요. 배에서 내리기 전에 남자들은 함께 공정한 법을 만들기로 약속하는 <b>메이플라워 서약</b>에 서명했어요. 왐파노아그 사람들은 그들이 땅에서 농사짓는 법을 배우도록 도왔어요.</p>`,
    cam: { target: [ST.fort, 0.4, 0.6], az: 0, el: 40, dist: 44 }, lit: 'fort', look: { reg: 0 }, scene: 'fort',
    fig: "제임스타운: 요새, 배, 담배",
  },
  {
    kicker: "4.4 · 5학년", title: "세 식민지 지역", sub: "땅이 지역마다 어떻게 모습을 만들었을까",
    body: `
      <p class="lede">식민지는 세 지역으로 자랐어요. 지역마다 땅과 기후가 사람들이 사는 방식을 만들었어요.</p>
      ${rows(['region', "땅과 기후", "사람들이 생계를 꾸린 방법"], M.REGIONS.map(r => [r.name, r.land, r.work]))}
      <p>뉴잉글랜드의 마을에서는 남자들이 지역의 일을 투표로 정하는 <b>타운 미팅</b>(마을 회의)을 열었어요. 중부 식민지의 필라델피아는 가장 큰 도시가 되었어요.</p>`,
    cam: COLCAM, lit: 'regions', look: { reg: 1 }, scene: 'cols',
    fig: "뉴잉글랜드, 중부 식민지, 남부 식민지",
  },
  {
    kicker: "4.5 · 5학년", title: "식민지의 노예제", sub: "속박당한 사람들",
    body: `
      <p class="lede"><b>노예제</b>는 사람이 다른 사람의 소유가 되어 돈도 받지 못하고 억지로 일해야 하는 것을 뜻해요.</p>
      <p>아프리카 사람들은 붙잡혀 사슬에 묶인 채 배에 실려 대서양을 건너왔어요. 많은 사람이 오는 길에 죽었어요. 살아남은 사람들은 식민지 개척자들에게 팔렸어요. 그들의 자녀도 노예가 되었어요.</p>
      <p>노예제는 13개 식민지 모두에서 합법이었어요. 노예가 된 사람들 대부분은 남부의 대농장에서 일했어요.</p>
      ${rows(['year', "식민지의 사람들", "흑인"], M.POP.map(([y, t, b]) => [y, fmt(t), fmt(b)]))}
      <p>${M.POP[2][0]}년에는 식민지 사람 약 ${Math.round(1 / M.SHARE_1750)}명 중 1명이 흑인이었고, 그들 대부분은 노예였어요. 노예가 된 사람들은 여러 방법으로 저항했어요. 일을 천천히 하고, 도망치고, 자기들의 음악과 믿음을 지키고, 때로는 봉기를 일으켰어요.</p>`,
    cam: { target: [ST.pop, 2.2, 0], az: 0, el: 14, dist: 40 }, lit: 'black', look: { reg: 0 }, scene: 'pop',
    fig: "식민지의 인구, 1650–1750",
  },
];

const c = s => s.c;
export const PLATES = {
  coast: { text: "오늘날의 주 경계선으로 그린 북아메리카의 대서양 연안이에요.", facts: () => [['colonies', String(M.COLONIES.length)]] },
  colonies: { text: "13개 영국 식민지가 세워진 때마다 불이 켜져요.", facts: s => { const y = M.coverYear(c(s)), last = M.COLONIES.filter(k => k[2] <= y).pop(); return [['year', String(Math.round(y))], ['founded', `${M.foundedBy(y)} of ${M.COLONIES.length}`], ...(last ? [['latest', `${last[1]}, ${last[2]}`]] : [])]; } },
  regions: { text: "식민지의 세 지역이에요.", facts: s => { const r = M.REGIONS[M.regionAt(c(s))]; return [['region', r.name], ['land', r.land], ['work', r.work]]; } },
  ocean: { text: "유럽, 아프리카, 아메리카 사이에 있는 대서양이에요.", facts: () => [["콜럼버스가 건넌 곳", '1492']] },
  voyage: { text: "1492년 콜럼버스의 항로: 스페인, 카나리아 제도, 그리고 서쪽으로 대서양 횡단.", facts: s => [["스페인을 떠났어요", M.SAIL.left], ['landed', M.SAIL.landfall], ['now', M.leg(M.sail(c(s)))]] },
  empmap: { text: "세 유럽 제국이 차지하기 시작한 북아메리카예요.", facts: () => M.SETTLE.map(r => [r[1], `${r[0]}, ${r[2]}`]) },
  spain: { text: "누에바에스파냐: 멕시코, 그리고 북쪽의 플로리다.", facts: () => [["첫 마을", "세인트오거스틴, 1565"]] },
  france: { text: "누벨프랑스: 세인트로렌스강을 따라 있었어요.", facts: () => [["첫 마을", "퀘벡, 1608"]] },
  england: { text: "영국령 버지니아, 그리고 나중에 해안을 따라 생긴 다른 식민지들이에요.", facts: () => [["첫 마을", "제임스타운, 1607"]] },
  fort: { text: "제임스 요새: 제임스강 옆에 높은 나무 기둥으로 세운 삼각형이에요.", facts: () => [['built', String(M.JAMESTOWN.year)], ['colonists', `about ${M.JAMESTOWN.colonists}`]] },
  jship: { text: "개척자들은 작은 배 세 척을 타고 왔어요.", facts: () => [['arrived', "1607년 5월"]] },
  tobacco: { text: "영국에 팔린 담배는 버지니아를 부유하게 만들었고 일할 사람이 더 필요해졌어요.", facts: s => [['grown', `${Math.round(100 * M.tobacco(c(s)))}%`]] },
  powhatan: { text: "파우하탄 사람들은 영국인이 오기 훨씬 전부터 이곳에 살았어요.", facts: () => [['homes', "나무껍질로 덮은 집"]] },
  chart: { text: "식민지에 살던 사람 수예요.", facts: () => M.POP.map(([y, t]) => [String(y), fmt(t)]) },
  total: { text: "13개 식민지에 사는 모든 사람이에요(원주민 나라는 세지 않았어요).", facts: () => M.POP.map(([y, t]) => [String(y), fmt(t)]) },
  black: { text: "식민지의 흑인이에요. 대부분 노예였어요.", facts: () => M.POP.map(([y, , b]) => [String(y), fmt(b)]) },
};
