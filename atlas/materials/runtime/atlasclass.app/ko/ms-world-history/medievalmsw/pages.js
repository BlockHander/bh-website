// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const pct = x => `${Math.round(x * 100)}%`;

export const PAGES = [
  {
    kicker: "11장", title: "중세 유럽과 일본", sub: "c. 500–1350 CE",
    body: `
      <p class="lede">서로마 제국이 476년에 무너진 뒤, 유럽은 여러 작은 왕국으로 갈라졌습니다. 이후 천 년을 <b>중세</b>라고 부릅니다. 고대 로마와 근대 세계 사이의 시대입니다.</p>
      <p>강한 중앙 정부가 없자 유럽 사람들은 땅과 충성을 바탕으로 한 새 질서를 만들었습니다. 이를 <b>봉건제</b>라고 합니다. 그리고 기독교 교회는 어디에나 미치는 유일한 조직이 되었습니다. 유라시아의 반대편에서 일본은 중국과 한국의 문물을 받아들인 뒤, 천황, 쇼군, 사무라이가 있는 자기만의 사회를 만들었습니다. 유럽의 영주와 기사와 놀랄 만큼 닮은 사회였습니다.</p>
      <p>그림은 프랑크 왕 <b>샤를마뉴</b>가 ${red('red')}에 수도 아헨을 중심으로 제국을 세우는 모습과, 그가 죽은 뒤 제국이 갈라지는 모습을 보여 줍니다.</p>`,
    cam: { target: camAt('eu', 12, 48), az: 0, el: 62, dist: 58 }, lit: 'empire', look: { plague: 0, jp: 0 }, scene: 'eu',
    fig: "샤를마뉴의 제국",
  },
  {
    kicker: '11.1', title: "로마 이후의 유럽", sub: "샤를마뉴의 제국",
    body: `
      <p class="lede">게르만 민족들은 옛 로마 땅에 왕국을 세웠습니다. 가장 강한 민족은 오늘날의 프랑스와 독일 지역에 살던 <b>프랑크족</b>이었습니다.</p>
      <p><b>샤를마뉴</b>는 ${M.CHARLES.king}에 프랑크의 왕이 되었습니다. 그는 서유럽 대부분을 정복하고 가는 곳마다 기독교를 퍼뜨렸습니다. ${M.CHARLES.crowned} 크리스마스에 교황 레오 삼세가 로마에서 그에게 황제의 관을 씌웠습니다. 로마가 무너진 뒤 처음으로 서유럽에 황제가 생겼고, 그 황제는 교황이 관을 씌워 준 황제였습니다.</p>
      <ul class="rules">
        <li>그는 자신을 대신해 땅을 다스리는 귀족들을 살피도록 관리를 보냈습니다.</li>
        <li>그는 학교를 세우고 수도사들에게 옛 책을 베껴 쓰게 했습니다. 그래서 고대의 학문이 많이 살아남았습니다.</li>
      </ul>
      <p>그가 ${M.CHARLES.died}에 죽은 뒤 제국은 오래가지 못했습니다. ${M.CHARLES.verdun}의 베르됭 조약으로 세 손자가 제국을 나누어 가졌습니다. ${M.VERDUN.map(([n, , p]) => p === 'red' ? red(n) : p === 'blue' ? blue(n) : `${n} (gray)`).join(', ')}. 서프랑크와 동프랑크는 시간이 지나 각각 프랑스와 독일로 자랐습니다. 한편 스칸디나비아에서 온 바이킹이 해안과 강을 공격했고, 사람들은 보호를 받으려고 지역 영주에게 의지했습니다.</p>`,
    cam: { target: camAt('eu', 7, 47), az: 0, el: 62, dist: 44 }, lit: 'verdun', look: { plague: 0, jp: 0 }, scene: 'eu',
    fig: "베르됭 조약이 제국을 나누다",
  },
  {
    kicker: '11.2', title: "봉건제", sub: "충성의 대가로 땅을",
    body: `
      <p class="lede"><b>봉건제</b>는 땅과 충성, 군사 봉사를 맞바꾸는 제도였습니다.</p>
      <table class="data">
        <tr><th>신분</th><th>역할</th></tr>
        ${M.RANKS.map(R => `<tr><td>${R.eu}</td><td>${R.euWhat}</td></tr>`).join('')}
      </table>
      <p>땅을 내려 준 사람은 <b>영주</b>이고, 땅을 받은 사람은 그의 <b>가신</b>이며, 그 땅은 <b>봉토</b>였습니다. 가신은 충성을 맹세하고 영주를 위해 싸우겠다고 약속했습니다. 그림에서 ${red('fiefs')}은(는) 피라미드를 따라 내려가고 ${blue('service')}은(는) 다시 위로 올라갑니다.</p>
      <p>기사는 어릴 때부터 말을 타고 싸우는 법을 익혔고, <b>기사도</b>라는 명예의 규범을 따라야 했습니다. 용감하고 충성스러우며 교회와 약한 사람을 지켜야 한다는 것입니다.</p>`,
    cam: { target: [ST.feudal - 1.4, 2.2, 0], az: 0, el: 12, dist: 30 }, lit: 'fiefs', look: { plague: 0, jp: 0 }, scene: 'feudal',
    fig: "봉토는 아래로, 봉사는 위로",
  },
  {
    kicker: '11.3', title: "장원과 교회", sub: "중세의 일상 생활",
    body: `
      <p class="lede">중세 유럽 사람들 대부분은 <b>장원</b>에 사는 농민이었습니다. 장원은 영주의 영지로, 영주의 저택과 마을, 밭, 방앗간, 교회가 있었습니다.</p>
      <ul class="rules">
        <li>많은 농민이 <b>농노</b>였습니다. 농노는 노예는 아니었지만 영주의 허락 없이는 장원을 떠날 수 없었고, 자기 밭뿐 아니라 영주의 밭에서도 일했습니다.</li>
        <li><b>삼포제</b>에서는 밭 하나에 가을에 씨를 뿌리고, 하나에는 봄에 뿌리고, 나머지 하나는 묵혀 쉬게 했습니다. 그림처럼 해마다 밭이 차례로 바뀌어서 땅이 계속 기름졌습니다.</li>
        <li>장원은 필요한 거의 모든 것을 스스로 만들었습니다. 거래도 돈도 많지 않았습니다.</li>
      </ul>
      <p><b>로마 가톨릭 교회</b>는 삶의 중심에 있었습니다. 로마의 교황이 교회를 이끌었고, 사제들은 세례를 주고 혼인시키고 장례를 치렀습니다. 모든 사람은 생산한 것의 십분의 일(${pct(M.TITHE)})을 교회에 <b>십일조</b>로 바쳐야 했습니다. 수도원의 수도사와 수녀는 기도하고, 아픈 사람을 돌보고, 책을 손으로 베껴 썼습니다.</p>`,
    cam: { target: [ST.manor - 0.5, 0, 0], az: 0, el: 42, dist: 34 }, lit: 'church', look: { plague: 0, jp: 0 }, scene: 'manor',
    fig: "장원과 세 개의 밭",
  },
  {
    kicker: '11.4', title: "십자군 전쟁", sub: "성지를 위한 전쟁",
    body: `
      <p class="lede">예루살렘은 유대교, 기독교, 이슬람교 모두에게 성스러운 도시입니다. 1000년대에 이슬람교를 믿는 셀주크 튀르크가 서남아시아 대부분을 차지하고 비잔티움 제국을 위협했습니다.</p>
      <p>비잔티움 황제는 교황에게 도움을 청했습니다. ${M.CRUSADE.called}에 프랑스 클레르몽에서 교황 우르바노 이세가 기독교인들에게 성지를 되찾자고 호소했습니다. 수천 명이 응했습니다. 이 <b>첫 번째 십자군</b>은 콘스탄티노플과 아나톨리아, 안티오키아를 거쳐 행진했고, ${M.CRUSADE.jerusalem}에 예루살렘을 차지하면서 많은 주민을 죽였습니다.</p>
      <p>십자군은 해안을 따라 작은 ${red("십자군 국가")}을(를) 세웠습니다. 이후의 십자군은 대부분 실패했고, 이슬람의 지도자 살라딘이 ${M.CRUSADE.saladin}에 예루살렘을 되찾았습니다.</p>
      <p>십자군 전쟁은 기독교인과 이슬람교인 사이에 오래가는 불신을 남겼고, 유럽의 유대인 공동체에 대한 공격도 낳았습니다. 한편 무역은 늘어났습니다. 유럽 사람들은 동방의 향신료, 설탕, 비단을 원하게 되었고, 그것을 실어 나른 이탈리아의 항구 도시들은 부유해졌습니다.</p>`,
    cam: { target: camAt('cru', 20, 39), az: 0, el: 62, dist: 62 }, lit: 'crusade', look: { plague: 0, jp: 0 }, scene: 'cru',
    fig: "클레르몽에서 예루살렘까지, 1095–1099",
  },
  {
    kicker: '11.5', title: "마그나카르타와 흑사병", sub: "왕의 권력을 제한하다; 유럽을 바꾼 전염병",
    body: `
      <p class="lede">${M.MAGNA}에 영국 귀족들은 존 왕에게 <b>마그나카르타</b>(“대헌장”)를 받아들이게 했습니다. 왕도 법을 따라야 한다는 내용이었습니다. 왕은 회의의 동의 없이 재산을 빼앗거나 어떤 세금을 걷을 수 없었고, 자유민은 합법적인 재판 없이 가둘 수 없었습니다.</p>
      <p>1200년대 후반에 영국 왕들은 귀족과 도시 지도자들을 회의에 불러 모으기 시작했고, 이것이 <b>의회</b>가 되었습니다. 제한된 정부로 가는 초기의 걸음이었습니다.</p>
      <p>그러다 재앙이 닥쳤습니다. 쥐에 붙은 벼룩과 사람 사이로 퍼지는 전염병인 <b>흑사병</b>이 1347년에 흑해에서 온 배를 타고 시칠리아에 닿았습니다. 1351년에는 그림처럼 유럽 전역을 휩쓸었고, 유럽 사람의 삼분의 일에서 절반쯤이 목숨을 잃었습니다.</p>
      <p>많은 사람이 죽어 일손이 모자랐습니다. 살아남은 농민들은 더 나은 임금을 요구하거나 도시로 떠날 수 있었고, 농노제는 약해졌습니다. 전염병을 막지 못한 교회에 대한 믿음을 잃은 사람도 많았습니다.</p>`,
    cam: { target: camAt('eu', 12, 48), az: 0, el: 62, dist: 58 }, lit: 'plague', look: { plague: 1, jp: 0 }, scene: 'plague',
    fig: "흑사병, 1347–1351",
  },
  {
    kicker: '11.6', title: "초기 일본", sub: "받아들이고 자기 것으로 바꾼 섬들",
    body: `
      <p class="lede">일본은 한국과 중국의 해안 바깥에 있는 섬의 줄기입니다. 땅의 약 ${pct(M.JAPAN.mountains)}이(가) 산이어서 사람들은 좁은 평야와 해안을 따라 살았고, 바다는 그들을 지켜 주면서 먹여 주기도 했습니다.</p>
      <ul class="rules">
        <li>일본에서 가장 오래된 종교인 <b>신토</b>(신도)는 산, 나무, 강 같은 자연과 조상에 깃든 영혼인 <b>가미</b>를 섬깁니다.</li>
        <li>500년대 중반에 <b>불교</b>가 한국에서 들어왔습니다. 많은 일본인이 신토와 함께 불교를 믿었습니다.</li>
        <li><b>쇼토쿠 태자</b>(${M.JAPAN.shotoku[0]}–${M.JAPAN.shotoku[1]})는 학자들을 중국에 보냈습니다. 전승에 따르면 그는 ${M.JAPAN.constitution}에 십칠조 헌법을 썼는데, 불교와 유교 사상에 바탕을 둔 관리들의 규칙이었습니다.</li>
        <li>일본은 중국의 문자를 받아들였고, 수도도 중국의 도시 계획을 따라 만들었습니다.</li>
      </ul>
      <p>${M.JAPAN.heian}부터 이어진 <b>헤이안 시대</b>에 헤이안쿄(지금의 교토)에 있던 천황의 궁정은 시, 고운 옷, 예절을 소중히 여겼습니다. 궁정의 여인 <b>무라사키 시키부</b>는 1000년대 초에 <i>겐지 이야기</i>를 썼는데, 흔히 세계 최초의 소설이라고 불립니다.</p>`,
    cam: { target: camAt('japan', 134, 37.5), az: 0, el: 62, dist: 44 }, lit: 'buddhism', look: { plague: 0, jp: 0 }, scene: 'japan',
    fig: "일본과 한국에서 온 길",
  },
  {
    kicker: '11.7', title: "쇼군과 사무라이", sub: "봉건 일본, 그리고 유럽과의 비교",
    body: `
      <p class="lede">궁정이 시를 즐기는 동안 지방의 귀족들은 사병을 길렀습니다. ${M.JAPAN.kamakura}에 내전이 끝난 뒤 <b>미나모토노 요리토모</b>는 가마쿠라에 군사 정부를 세웠습니다. ${M.JAPAN.shogun}에 천황은 그를 최고 장군인 <b>쇼군</b>에 임명했습니다. 천황은 여전히 자리를 지켰지만, 이후 일곱 세기 가까이 대부분의 기간 동안 쇼군이 나라를 다스렸습니다.</p>
      <p>일본의 전사는 <b>사무라이</b>였습니다. 사무라이는 영주를 섬기며 훗날 <b>무사도</b>(“무사의 길”)라고 불린 규범에 따라 살았습니다. 영주에 대한 충성, 용기, 목숨보다 소중한 명예였습니다. ${M.JAPAN.mongols[0]}과(와) ${M.JAPAN.mongols[1]}에는 사무라이와 거센 폭풍이 몽골의 침입을 물리쳤습니다.</p>
      <table class="data">
        <tr><th>유럽</th><th>일본</th></tr>
        ${M.RANKS.map(R => `<tr><td>${R.eu}</td><td>${R.jp}</td></tr>`).join('')}
      </table>
      <p>두 제도 모두 땅을 충성과 봉사와 맞바꾸었고, 명예의 규범을 가진 전사 계급이 있었습니다. 하지만 일본의 천황은 권력이 없어도 신성하게 여겨졌고, 일본의 불교와 신토에는 교황 같은 단 한 명의 지도자가 없었습니다.</p>`,
    cam: { target: [ST.feudal - 1.4, 2.2, 0], az: 0, el: 12, dist: 30 }, lit: 'knights', look: { plague: 0, jp: 1 }, scene: 'feudal',
    fig: "봉건 일본",
  },
];

export const PLATES = {
  euland: { text: "아일랜드에서 러시아 평원까지의 유럽.", facts: () => [] },
  empire: { text: "수도 아헨에서 뻗어 나가는 샤를마뉴의 제국.", facts: s => { const e = M.empEvent(s.c); return [['year', `${Math.round(M.empYear(s.c))} CE`], ['latest', e ? e[1] : "샤를마뉴 이전의 프랑크족"]]; } },
  verdun: { text: "베르됭 조약은 제국을 샤를마뉴의 세 손자에게 나누어 주었다.", facts: () => M.VERDUN.map(([n, who]) => [n, who]) },
  plague: { text: "흑사병이 곳곳에 차례로 닿는 모습. 날짜는 도식적으로 나타낸 것이다.", facts: s => [['year', `${Math.floor(M.plagueYear(s.c))}`], ['deaths', "유럽 인구의 삼분의 일에서 절반쯤"]] },
  magna: { text: "잉글랜드, 존 왕이 러니미드에서 마그나카르타를 받아들인 곳.", facts: () => [['sealed', `${M.MAGNA}`]] },
  king: { text: "맨 위: 유럽에는 왕이, 일본에서는 천황이 군림하고 쇼군이 다스렸다.", facts: () => [["유럽", M.RANKS[0].euWhat], ['Japan', M.RANKS[0].jpWhat]] },
  lords: { text: "유럽의 영주와 일본의 다이묘: 큰 땅의 주인들.", facts: () => [["유럽", M.RANKS[1].euWhat], ['Japan', M.RANKS[1].jpWhat]] },
  knights: { text: "유럽의 기사와 일본의 사무라이: 영주에게 충성을 맹세한 전사들.", facts: () => [["유럽", M.RANKS[2].euWhat], ['Japan', M.RANKS[2].jpWhat]] },
  peasants: { text: "대부분의 사람들: 땅을 일구는 농민.", facts: () => [["유럽", M.RANKS[3].euWhat], ['Japan', M.RANKS[3].jpWhat]] },
  fiefs: { text: "봉토: 영주가 가신에게 내려 준 땅.", facts: s => [['now', M.feudStep(s.c)]] },
  service: { text: "가신이 돌려줘야 했던 것: 충성, 병사, 노동, 곡식.", facts: s => [['now', M.feudStep(s.c)]] },
  crops: { text: "세 밭: 가을 작물, 봄 작물, 휴경지가 해마다 돌아간다.", facts: s => [0, 1, 2].map(f => [`field ${f + 1}`, M.FIELDS[M.fieldRole(f, M.manorYear(s.c))]]) },
  lordhouse: { text: "영주의 저택, 영주의 집.", facts: () => [] },
  village: { text: "농노들의 오두막.", facts: () => [] },
  church: { text: "모든 가정이 십일조를 바쳐야 했던 교구 교회.", facts: () => [['tithe', `수확의 십분의 일(${pct(M.TITHE)})`]] },
  mill: { text: "영주의 방앗간. 농노는 곡식을 빻는 대가로 곡식을 바쳤다.", facts: () => [] },
  serfs: { text: "농노: 장원에 묶여 영주의 밭과 자기 밭에서 일했다.", facts: () => [] },
  cruland: { text: "프랑스에서 성지까지, 유럽과 서남아시아.", facts: () => [] },
  crusade: { text: "첫 번째 십자군의 길.", facts: s => [['year', `${Math.floor(M.crusYear(s.c))}`]] },
  states: { text: "지중해 동쪽 해안을 따라 세워진 십자군 국가들.", facts: () => [["예루살렘 점령", `${M.CRUSADE.jerusalem}`], ["살라딘이 되찾음", `${M.CRUSADE.saladin}`]] },
  byzantium: { text: "동로마 제국인 비잔티움 제국은 콘스탄티노플에서 다스려졌다.", facts: () => [] },
  crucities: { text: "십자군이 지나간 길 위의 장소들.", facts: () => [] },
  jpland: { text: "일본, 한국, 그리고 중국의 가장자리.", facts: () => [] },
  japan: { text: "일본: 큰 섬 네 개와 작은 섬 수천 개.", facts: () => [['mountains', `땅의 약 ${pct(M.JAPAN.mountains)}`]] },
  korea: { text: "한국, 중국과 일본을 잇는 다리.", facts: () => [] },
  buddhism: { text: "한국 왕국 백제에서 건너간 불교.", facts: () => [['arrived', 'mid-500s']] },
  capitals: { text: "일본의 수도들: 나라, 그다음 헤이안쿄(교토), 그리고 쇼군의 가마쿠라.", facts: s => { const e = M.jpEvent(s.c); return [['year', `${Math.round(M.jpYear(s.c))} CE`], ['latest', e ? e[1] : '']]; } },
};
