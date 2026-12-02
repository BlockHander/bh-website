// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, yr = M.yr, span = M.span;
const B = Object.fromEntries(M.BATTLES.map(b => [b.key, b]));

export const PAGES = [
  {
    kicker: "7장", title: "고대 그리스", sub: "도시 국가, 민주주의, 큰 생각들",
    body: `
      <p class="lede">고대 그리스는 하나의 나라였던 적이 없습니다. 언어와 신, 이야기, 올림픽 경기를 함께 나누면서도 자주 서로 싸운, 작고 독립된 도시 국가 수백 개였습니다.</p>
      <p>기원전 800년경부터 300년경까지, 이 작은 도시들은 오늘날에도 세계가 쓰는 생각을 만들어 냈습니다. <b>민주주의</b>, 역사 쓰기, 연극, 철학, 그리고 새로운 과학과 예술, 건축입니다.</p>
      <p>그림은 그리스 세계를 <span style="color:var(--red)">붉은색</span>으로 보여 줍니다. 그리스 본토, 에게해의 섬들, 소아시아(오늘날의 튀르키예) 해안, 그리고 이주민을 새 식민지로 실어 나르는 배들입니다.</p>`,
    cam: { target: camAt('sea', 19.5, 38.8), az: 0, el: 62, dist: 58 }, lit: 'greeks', look: { war: 0 }, scene: 'sea',
    fig: "그리스 세계",
  },
  {
    kicker: '7.1', title: "산과 바다와 폴리스", sub: "그리스가 하나가 아니라 여러 도시였던 까닭",
    body: `
      <p class="lede">그리스는 바위투성이 산과 짧은 강, 적은 평지 농지, 수백 개의 섬이 있는 땅입니다. 산과 바다가 공동체들을 서로 떼어 놓아서, 각 공동체는 저마다 <b>폴리스</b>, 곧 도시 국가로 자랐습니다.</p>
      <ul class="rules">
        <li>폴리스는 도시와 그 둘레의 농지로 이루어졌고, 자기만의 정부와 법, 군대가 있었습니다. 그 한가운데에는 높고 튼튼한 언덕인 <b>아크로폴리스</b>와, 시장이자 모임 장소인 <b>아고라</b>가 있었습니다.</li>
        <li>좋은 농지가 부족했기 때문에 그리스 사람들은 바다로 나가 고기를 잡고 올리브 기름, 포도주, 도자기를 팔았습니다.</li>
        <li>폴리스가 너무 붐비면 이주민을 보내 지중해와 흑해 둘레에 <b>식민지</b>를 세웠습니다. 시라쿠사(${yr(M.COLONIES[0].y)}년경)와 비잔티온(${yr(M.COLONIES[3].y)}년경)이 그런 곳입니다.</li>
      </ul>
      <p>그전에도 이곳에는 다른 민족이 살았습니다. 크레타섬의 <b>미노아</b> 사람들(${span(...M.EARLY.minoan)}년경)과 본토의 호전적인 <b>미케네</b> 사람들(${span(...M.EARLY.mycenae)}년경)입니다. 나중의 그리스 사람들은 호메로스의 <i>일리아스</i>에 나오는 트로이 전쟁처럼 그 시대의 이야기를 전했습니다. 전통에 따르면 첫 올림픽 경기는 ${yr(M.OLYMPICS)}년에 열렸습니다.</p>`,
    cam: { target: camAt('sea', 18, 39), az: 0, el: 62, dist: 56 }, lit: 'colonies', look: { war: 0 }, scene: 'sea',
    fig: "도시 국가와 식민지",
  },
  {
    kicker: '7.2', title: "아테네", sub: "최초의 민주주의",
    body: `
      <p class="lede">초기 그리스 도시들은 왕이, 그다음에는 소수의 부유한 가문이 다스렸습니다. ${yr(M.ATHENS.cleisthenes)}년에 아테네의 지도자 <b>클레이스테네스</b>가 시민에게 권력을 주었습니다. 이것이 “국민이 다스린다”는 뜻의 <b>민주주의</b>의 시작이었습니다.</p>
      <ul class="rules">
        <li><b>직접 민주주의</b>였습니다. 시민은 프닉스라는 언덕에서 1년에 약 ${M.ATHENS.meetings}번 열리는 <b>민회</b>에서 법을 직접 투표로 정했습니다. 어느 시민이든 발언할 수 있었습니다.</li>
        <li>${M.ATHENS.tribes}개 부족에서 해마다 제비뽑기로 뽑은 <b>${M.ATHENS.council}인 평의회</b>가 민회에서 다룰 일을 준비했습니다. 수백 명의 시민으로 이루어진 배심원단이 재판을 맡았습니다.</li>
        <li>1년에 한 번, 민회는 투표수가 ${k(M.ATHENS.quorum)}표 이상이면 위험한 지도자를 10년 동안 내쫓는 <b>도편 추방</b>을 할 수 있었습니다.</li>
      </ul>
      <p>그러나 부모가 아테네 사람인(그리고 ${yr(M.ATHENS.citizenLaw)}년 이후에는 양쪽 부모가 모두 아테네 사람인) 자유로운 성인 남자만 시민이었습니다. 여성, 노예, 아테네에 사는 외국인은 합치면 주민의 대부분이었지만 투표할 수 없었습니다. 그림에서는 <span style="color:var(--red)">붉은색</span> 시민이 투표하고, 그 뒤의 사람들은 투표할 수 없습니다.</p>`,
    cam: { target: [ST.polis - 5.5, 0.4, 0.4], az: 0, el: 34, dist: 24 }, lit: 'hands', look: { war: 0 }, scene: 'athens',
    fig: "민회의 투표",
  },
  {
    kicker: '7.3', title: "스파르타", sub: "전쟁을 위해 세운 도시",
    body: `
      <p class="lede">그리스 남쪽의 스파르타는 그리스에서 가장 강한 군대를 만들었고, 삶 전체를 군대를 중심으로 꾸렸습니다.</p>
      <ul class="rules">
        <li>스파르타는 군대를 이끄는 <b>왕 ${M.SPARTA.kings}명</b>, ${M.SPARTA.elderAge}세가 넘는 <b>${M.SPARTA.elders}인의 원로 회의</b>, 날마다의 일을 맡도록 해마다 뽑는 <b>에포로스 ${M.SPARTA.ephors}명</b>이 다스렸습니다. 스파르타 남자들의 민회는 원로 회의의 계획을 승인하거나 거부했습니다.</li>
        <li>${M.SPARTA.school}살이 되면 소년들은 집을 떠나 군인으로 훈련받았습니다. 억세고 순종적이 되도록 적은 음식으로 힘들게 살았습니다. 남자들은 평생 대부분 군대에서 복무했습니다.</li>
        <li>스파르타 여성은 건강하고 튼튼해야 했습니다. 땅을 가질 수 있었고 아테네 여성보다 자유로웠습니다.</li>
        <li>일은 스파르타의 땅을 일구는 노예인 <b>헬로트</b>가 했습니다. 헬로트는 스파르타 사람보다 훨씬 많았고, 스파르타 사람들은 그들이 반란을 일으킬까 봐 두려워했습니다.</li>
      </ul>
      <p>아테네는 무역과 예술, 토론을 소중히 여겼고, 스파르타는 규율과 복종, 전쟁을 소중히 여겼습니다.</p>`,
    cam: { target: [ST.polis + 5.5, 0.4, 0], az: 0, el: 34, dist: 24 }, lit: 'kings', look: { war: 0 }, scene: 'sparta',
    fig: "왕, 원로, 군인, 헬로트",
  },
  {
    kicker: '7.4', title: "페르시아와의 전쟁, 그리고 서로 간의 전쟁", sub: `${span(B.marathon.y, M.WAR.pelop[1])}`,
    body: `
      <p class="lede">당시 가장 큰 제국이던 <b>페르시아 제국</b>은 소아시아의 그리스 도시들을 다스렸습니다. 이 도시들이 아테네의 도움을 받아 반란을 일으키자 페르시아는 그리스를 침공했습니다.</p>
      <ul class="rules">
        <li><b>마라톤</b>, ${yr(B.marathon.y)}년: 다리우스 왕의 군대가 아테네 근처에 상륙했고, 수가 적은 아테네 사람들이 그 군대를 물리쳤습니다. 전설에 따르면 한 주자가 아테네까지 달려가 소식을 전했습니다.</li>
        <li><b>테르모필레</b>, ${yr(B.thermopylae.y)}년: 다리우스의 아들 크세르크세스가 거대한 군대를 이끌고 침공했습니다. 좁은 길목에서 스파르타 사람 약 300명과 동맹군이 며칠 동안 막다가 죽었습니다.</li>
        <li><b>살라미스</b>, ${yr(B.salamis.y)}년: 아테네 해군이 페르시아 함대 대부분을 가두어 침몰시켰습니다. 1년 뒤 플라타이아이에서 그리스가 육지에서 이겼고, 페르시아는 포기했습니다.</li>
      </ul>
      <p>그 뒤 아테네는 도시들의 동맹인 <b>델로스 동맹</b>(${yr(M.WAR.league)}년)을 이끌며 그로 인해 부유하고 강해졌습니다. 스파르타와 그 동맹은 아테네를 두려워했고, ${yr(M.WAR.pelop[0])}년에 <b>펠로폰네소스 전쟁</b>이 시작되었습니다. 전쟁은 스파르타가 이긴 ${yr(M.WAR.pelop[1])}년까지 이어졌습니다. 긴 전쟁으로 그리스 도시들은 약해졌습니다.</p>`,
    cam: { target: camAt('sea', 25, 39), az: 0, el: 62, dist: 38 }, lit: 'battles', look: { war: 1 }, scene: 'war',
    fig: "페르시아 전쟁",
  },
  {
    kicker: '7.5', title: "황금기", sub: "페리클레스, 파르테논, 철학자들",
    body: `
      <p class="lede">페르시아 전쟁이 끝난 뒤 지도자 <b>페리클레스</b>(약 ${span(...M.PARTH.pericles)}년부터 아테네를 이끎) 아래에서 아테네는 황금기를 맞았습니다.</p>
      <ul class="rules">
        <li>아테네는 신전을 다시 지었습니다. 아테나 여신의 신전인 <b>파르테논</b>은 ${span(...M.PARTH.built)}에 지어졌으며, 그림처럼 양쪽 끝에 기둥이 ${M.PARTH.cols}개씩, 양옆에 ${M.PARTH.side}개씩 있습니다.</li>
        <li>작가들은 연극을 위해 <b>비극</b>과 <b>희극</b>을 만들어 냈습니다. 헤로도토스는 페르시아 전쟁을 다룬 최초의 역사책 가운데 하나를 썼고, 히포크라테스는 병이 저주가 아니라 자연적인 원인에서 생긴다고 가르쳤습니다.</li>
      </ul>
      <p>“지혜를 사랑하는 사람”이라는 뜻의 그리스 <b>철학자</b>들은 이성을 써서 사람이 어떻게 살아야 하는지 물었습니다.</p>
      <table class="data">
        <tr><th>누구</th><th>살았던 때</th><th>유명한 점</th></tr>
        ${M.TEACHERS.slice(0, 3).map(([n, l, w]) => `<tr><td>${n}</td><td>${l}</td><td>${w}</td></tr>`).join('')}
      </table>
      <p>소크라테스는 재판을 받아 ${yr(-399)}년에 사형을 선고받았습니다. 제자 플라톤이 그의 생각을 기록했고, 플라톤의 제자 아리스토텔레스는 마케도니아의 젊은 왕자 알렉산드로스를 가르쳤습니다.</p>`,
    cam: { target: [ST.golden + 1, 0.8, 0], az: -16, el: 28, dist: 40 }, lit: 'newcol', look: { war: 0 }, scene: 'golden',
    fig: "파르테논이 올라갑니다",
  },
  {
    kicker: '7.6', title: "알렉산드로스 대왕", sub: "그리스 문화가 동쪽으로 퍼지다",
    body: `
      <p class="lede">그리스 북쪽에는 <b>마케도니아</b> 왕국이 있었습니다. 마케도니아의 왕 필리포스 2세는 ${yr(M.ALEX.chaeronea)}년 카이로네이아 전투에서 약해진 그리스 도시들을 정복했습니다.</p>
      <p>그의 아들 <b>알렉산드로스</b>는 20살에 왕이 되어 ${span(...M.ALEX.reign)}에 걸쳐 다스렸습니다. ${yr(M.MARCH[0][3])}년에 그는 페르시아 제국을 침공했습니다. 약 10년의 전쟁 끝에 이집트에서 인도 끝까지 모두 정복했고, 한 번도 전투에서 지지 않았습니다. 지친 병사들이 더 나아가기를 거부했고, 그는 ${yr(M.ALEX.reign[1])}년에 ${M.ALEX.age}살의 나이로 바빌론에서 죽었습니다.</p>
      <p>그의 장군들은 제국을 여러 왕국으로 나누었지만 그리스 문화는 그 왕국들에 퍼졌습니다. 그리스, 페르시아, 이집트, 인도의 방식이 섞인 이 문화를 <b>헬레니즘</b> 문화라고 합니다. 가장 위대한 도시는 이집트의 <b>알렉산드리아</b>로, 거대한 도서관이 있었고 유클리드가 기하학을 쓴 곳이었습니다.</p>`,
    cam: { target: camAt('alex', 48, 32), az: 0, el: 62, dist: 62 }, lit: 'march', look: { war: 0 }, scene: 'alex',
    fig: "알렉산드로스의 행군",
  },
];

export const PLATES = {
  sealand: { text: "동부 지중해: 산, 섬, 바다.", facts: () => [] },
  greeks: { text: "그리스 땅: 본토, 에게해의 섬들, 소아시아 해안.", facts: () => [['city-states', "수백 곳, 저마다 독립"]] },
  persia: { text: "페르시아 제국. 소아시아와 이집트에서 인도까지 다스렸습니다.", facts: () => [["그리스를 침공한 왕들", "다리우스 1세, 크세르크세스"]] },
  poleis: { text: "대표적인 도시 국가 몇 곳.", facts: () => M.POLEIS.map(([n]) => [n, '']) },
  colonies: { text: "그리스 식민지: 오래된 도시에서 온 이주민이 세운 새 도시.", facts: () => M.COLONIES.map(c => [c.name, `${c.from}에서, 약 ${yr(c.y)}`]) },
  armies: { text: "페르시아의 침공: 490 BCE에 다리우스는 바다로, 480 BCE에 크세르크세스는 육지와 바다로.", facts: () => [] },
  battles: { text: "페르시아 전쟁의 큰 전투들.", facts: () => M.BATTLES.map(b => [`${b.name}, ${yr(b.y)}`, b.win]) },
  voters: { text: "시민: 부모가 아테네 사람인 자유로운 성인 남자. 이들만 민회에서 투표했습니다.", facts: () => [["민회 모임", `연간 약 ${M.ATHENS.meetings}`]] },
  speaker: { text: "어느 시민이든 연단에서 민회에 발언할 수 있었습니다.", facts: () => [] },
  hands: { text: "민회는 손을 들어 투표했고, 다수가 결정했습니다.", facts: s => { const v = M.voteCount(s.c); return v ? [['for', `${v.yes}`], ['against', `${v.no}`], ['result', v.yes > v.no ? 'passed' : 'failed']] : [['now', 'debate']]; } },
  nonvoters: { text: "여성, 노예, 외국인: 아테네 주민의 대부분이었지만 아무도 투표할 수 없었습니다.", facts: () => [] },
  kings: { text: "스파르타에는 두 왕가에서 나온 왕이 동시에 둘 있었습니다. 이들이 군대를 이끌었습니다.", facts: () => [['kings', `${M.SPARTA.kings}`]] },
  elders: { text: "원로 회의는 법을 제안하고 중대한 범죄를 재판했습니다.", facts: () => [['members', `${M.SPARTA.elderAge}세가 넘는 남자 ${M.SPARTA.elders}명과 왕들`]] },
  ephors: { text: "해마다 뽑는 에포로스는 날마다의 일을 맡았고 왕을 재판에 세울 수도 있었습니다.", facts: () => [['ephors', `${M.SPARTA.ephors}`]] },
  soldiers: { text: "스파르타의 중무장 보병(호플리테스): 팔랑크스라는 빽빽한 대열로 싸운 보병.", facts: () => [["훈련은 다음 나이에 시작", `${M.SPARTA.school}`]] },
  helots: { text: "헬로트: 스파르타의 식량을 기른 노예 농부. 스파르타 사람보다 훨씬 많았습니다.", facts: () => [] },
  parthenon: { text: "아테네의 아크로폴리스에 있는 아테나 여신의 신전, 파르테논.", facts: s => [['built', span(...M.PARTH.built)], ["올라간 기둥(그림)", `${M.colsUp(s.c)} of ${M.COLS}`]] },
  newcol: { text: "대리석 원통을 쌓아 올려 만드는 기둥.", facts: s => [["올라간 기둥", `${M.colsUp(s.c)} of ${M.COLS}`]] },
  roof: { text: "조각가 페이디아스의 지휘 아래 신과 영웅을 새긴 프리즈, 박공, 지붕.", facts: () => [] },
  teachers: { text: "스승의 사슬: 각자 다음 사람을 가르쳤습니다.", facts: () => M.TEACHERS.map(([n, l]) => [n, l]) },
  alexland: { text: "그리스에서 인도까지의 땅.", facts: () => [] },
  persempire: { text: "알렉산드로스가 정복하기 전의 페르시아 제국.", facts: () => [] },
  empire: { text: "그가 행군하면서 커지는 알렉산드로스의 제국.", facts: s => { const st = M.stopAt(M.marchU(s.c)); return [['reached', st[0]], ['year', yr(st[3])]]; } },
  march: { text: "알렉산드로스의 행군: 마케도니아에서 인도까지, 그리고 바빌론으로 돌아옴.", facts: () => [['reign', span(...M.ALEX.reign)], ["죽은 나이", `${M.ALEX.age}`]] },
  alexcities: { text: "행군 길의 도시들. 알렉산드로스는 알렉산드리아라는 이름의 도시를 많이 세웠습니다.", facts: () => [] },
};
