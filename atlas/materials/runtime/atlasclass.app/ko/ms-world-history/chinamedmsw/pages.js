// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k;
const D = Object.fromEntries(M.DYN.map(d => [d.key, d]));
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const L0 = { canal: 0, ts: 0 };

export const PAGES = [
  {
    kicker: "10장", title: "중세 중국과 몽골", sub: "수나라부터 명나라까지",
    body: `
      <p class="lede">220년에 한나라가 무너진 뒤 중국은 350년이 넘게 나뉘어 있었습니다. 그러다 ${M.REUNIFY}에 다시 통일되었고, 이후 천 년 가까이 대부분의 시기에 지구에서 가장 부유하고 발명이 활발한 땅이었습니다.</p>
      <p>이 단원은 그 시기의 왕조들을 따라갑니다. <b>수</b>, <b>당</b>, <b>송</b>, 몽골의 <b>원</b>, 그리고 <b>명</b>입니다. 그림은 ${D.sui.a}부터 ${D.ming.b} CE까지 세월이 흐르면서 각 왕조가 다스린 땅을 ${red('red')}으로 보여 줍니다.</p>
      ${rows(['dynasty', 'ruled'], M.DYN.map(d => [d.name, `${d.a}–${d.b}`]))}`,
    cam: { target: camAt('map', 104, 34), az: 0, el: 62, dist: 72 }, lit: 'dyn', look: L0, scene: 'map',
    fig: "중세 중국의 왕조들",
  },
  {
    kicker: '10.1', title: "다시 통일된 중국", sub: "수나라와 대운하",
    body: `
      <p class="lede"><b>수</b> 왕조는 40년이 채 안 되게(${D.sui.a}–${D.sui.b}) 이어졌지만 중국을 다시 하나로 맞추었습니다. 수의 군대는 ${M.REUNIFY}에 남북을 다시 통일했습니다.</p>
      <ul class="rules">
        <li>수의 가장 큰 사업은 ${blue("대운하")}였습니다. 수백만 명의 강제 노동자가 북쪽의 황허와 남쪽의 양쯔강을 잇는 운하를 팠습니다. 운하는 ${M.CANAL.done}까지 완성되었습니다.</li>
        <li>부유하고 비가 많은 남쪽의 쌀과 다른 곡물을 이제 배에 실어 북쪽의 수도와 군대를 먹이도록 보낼 수 있었습니다. 운하는 중국의 두 반쪽을 이어 주었습니다.</li>
        <li>공사는 가혹했고, 수나라는 한국에서 돈이 많이 드는 전쟁도 치렀습니다. 무거운 세금과 강제 노동이 반란을 불렀고, 왕조는 ${D.sui.b}에 무너졌습니다.</li>
      </ul>
      <p>뒤의 왕조들이 운하를 고치고 늘렸습니다. 일부는 오늘날에도 쓰이며, 지금까지 만들어진 운하 가운데 가장 긴 것 중 하나입니다.</p>`,
    cam: { target: camAt('map', 114, 35), az: 0, el: 62, dist: 46 }, lit: 'canal', look: { ...L0, canal: 1 }, scene: 'canal',
    fig: "대운하",
  },
  {
    kicker: '10.2', title: "당나라와 송나라", sub: "두 번의 황금기",
    body: `
      <p class="lede">${blue("당")}(${D.tang.a}–${D.tang.b})은 비단길을 따라 중앙아시아 깊숙이 뻗는 큰 제국을 세웠습니다. 수도 장안에는 백만 명이 살았을 수도 있어서 세계에서 가장 큰 도시였을지도 모릅니다.</p>
      <ul class="rules">
        <li><b>측천무후</b>는 ${M.WU[0]}부터 ${M.WU[1]}까지 다스렸고, 자기 이름으로 황제가 되어 중국을 다스린 유일한 여성입니다.</li>
        <li>인도에서 들어온 <b>불교</b>가 널리 퍼졌습니다. 이백과 두보 같은 시인들은 지금도 외우는 시를 썼습니다.</li>
      </ul>
      <p>당이 무너진 뒤 중국은 ${red("송")}(${D.song.a}–${D.song.b})이 설 때까지 다시 갈라졌습니다. 송은 다스린 땅이 더 작았고, ${M.SONG_SOUTH}에는 침략자에게 북쪽을 빼앗겨 수도를 남쪽의 항저우로 옮겼습니다. 그래도 이전의 어느 땅보다 부유해졌습니다.</p>
      <ul class="rules">
        <li>참파(베트남)에서 ${M.CHAMPA}쯤 들여온 빨리 익는 벼 덕분에 농부들이 해마다 두 번 수확할 수 있었습니다. 중국의 인구는 ${M.SONG_PEOPLE}백만 명쯤까지 늘었습니다.</li>
        <li>붐비는 도시에서, 운하를 따라, 바다를 통해 무역이 번성했고 새로운 발명이 퍼졌습니다.</li>
      </ul>`,
    cam: { target: camAt('map', 103, 33), az: 0, el: 62, dist: 66 }, lit: 'song', look: { ...L0, ts: 1 }, scene: 'ts',
    fig: "약 750년의 당나라, 약 1100년의 송나라",
  },
  {
    kicker: '10.3', title: "과거 시험과 성리학", sub: "배운 사람들이 하는 정치",
    body: `
      <p class="lede">거대한 제국을 다스리려고 중국의 황제들은 숙련된 관리가 수천 명 필요했습니다. 많은 관리를 유교 경전에 대한 어려운 필기시험인 <b>과거 시험</b>으로 뽑았습니다.</p>
      <ul class="rules">
        <li>과거는 수나라 때 시작되어 당나라 때 커졌고 송나라 때 관직에 나아가는 주된 길이 되었습니다. ${M.EXAM.end}까지 이어졌습니다.</li>
        <li>그림에 나오듯 세 단계가 있었습니다. 각 단계마다 응시자 가운데 적은 비율만 합격했습니다.</li>
        <li>원칙적으로는 누구든 태생이 아니라 재능으로 올라설 수 있었습니다. 실제로는 몇 해씩 공부하는 데 돈이 많이 들었기 때문에 합격한 사람 대부분은 부유한 집안 출신이었습니다. 여성은 시험을 볼 수 없었습니다.</li>
      </ul>
      <p>송나라의 사상가들은 유교의 가르침에 불교와 도교의 생각을 섞어 <b>성리학</b>을 만들었습니다. 위대한 스승 <b>주희</b>(${M.EXAM.zhuxi[0]}–${M.EXAM.zhuxi[1]})는 공부, 자기 수양, 가족과 군주에 대한 의무를 가르쳤습니다. ${M.EXAM.texts}부터 그의 글이 과거의 공식 교재가 되었습니다.</p>`,
    cam: { target: [ST.exam, 1.2, 0], az: 0, el: 24, dist: 30 }, lit: 'passers', look: L0, scene: 'exam',
    fig: "과거의 세 단계",
  },
  {
    kicker: '10.4', title: "세상을 바꾼 발명", sub: "인쇄술, 나침반, 화약, 지폐",
    body: `
      <p class="lede">중세 중국은 유럽보다 몇 세기 앞서 세계에 가장 중요한 발명 몇 가지를 주었습니다.</p>
      <ul class="rules">
        <li><b>인쇄술</b>: 인쇄공은 한 쪽 전체를 나무 판에 새기고, 먹을 바르고, 종이를 눌러 찍었습니다. 날짜가 있는 가장 오래된 인쇄본인 불교 경전 금강경은 ${M.DIAMOND}에 만들어졌습니다. ${M.BISHENG}년대에 필승이라는 인쇄공이 흙으로 활자를 만들었습니다.</li>
        <li><b>나침반</b>은 남북을 가리키는 자석 바늘로, 구름이 해와 별을 가릴 때도 뱃사람이 길을 찾게 해 주었습니다. 중국 배들은 ${M.COMPASS}쯤 이것을 썼습니다.</li>
        <li><b>화약</b>은 아마 약을 찾던 사람들이 발견했을 것입니다. 처음 기록된 제조법은 ${M.POWDER}의 것이고, 곧 불꽃놀이, 불화살, 폭탄, 로켓에 쓰였습니다.</li>
        <li><b>지폐</b>는 약 ${M.MONEY}부터 정부가 인쇄했고, 무거운 청동 동전 꾸러미보다 훨씬 가벼워서 들고 다니기 좋았습니다.</li>
      </ul>
      <p>이 생각들 가운데 많은 것이 나중에 교역로를 따라 유럽에 닿았고 유럽을 바꾸는 데 도움이 되었습니다.</p>`,
    cam: { target: [ST.inv - 0.3, 1.0, 0], az: 0, el: 26, dist: 37 }, lit: 'print', look: L0, scene: 'inv',
    fig: "네 가지 발명",
  },
  {
    kicker: '10.5', title: "몽골 제국", sub: "칭기즈 칸과 쿠빌라이 칸",
    body: `
      <p class="lede">중국 북쪽의 초원인 스텝에는 유목하며 가축을 기르고 말을 아주 잘 타는 <b>몽골</b> 사람들이 살았습니다. ${M.MONGOL.genghis[0]}에 테무진이라는 지도자가 이들을 하나로 묶고 “세계의 지배자”라는 뜻의 <b>칭기즈 칸</b>이라는 칭호를 얻었습니다.</p>
      <ul class="rules">
        <li>빠르고 규율이 잘 잡힌 기마 궁수 부대는 중국 북부, 중앙아시아, 페르시아를 정복했고, 맞서는 도시는 흔히 파괴했습니다. ${M.MONGOL.genghis[1]}에 그가 죽은 뒤 아들과 손자들은 러시아까지 밀고 들어갔고 ${M.MONGOL.baghdad}에 바그다드를 차지했습니다.</li>
        <li>${red("몽골 제국")}는 세계가 본 가장 큰 육지 제국이 되었습니다. 몽골은 교역로를 안전하게 지켜서 물건과 생각이 중국과 유럽 사이를 오갔습니다.</li>
        <li>칭기즈 칸의 손자 <b>쿠빌라이 칸</b>은 ${M.MONGOL.yuan}에 자기 왕조를 <b>원</b>이라 이름 짓고 ${M.MONGOL.songEnd}에 송나라 정복을 끝냈습니다. 처음으로 외국인이 새 수도 다두(오늘날의 베이징)에서 중국 전체를 다스렸습니다.</li>
        <li>베네치아 사람 <b>마르코 폴로</b>는 몇 해 동안 쿠빌라이 칸을 섬겼다고 말했습니다. 그의 책은 유럽 사람들을 놀라게 했습니다.</li>
      </ul>
      <p>원은 한 세기도 가지 못했습니다. 반란군이 ${M.MONGOL.yuanEnd}에 몽골을 몰아냈습니다.</p>`,
    cam: { target: camAt('mongol', 76, 40), az: 0, el: 62, dist: 84 }, lit: 'empire', look: L0, scene: 'mongol',
    fig: "퍼져 나가는 몽골 제국",
  },
  {
    kicker: '10.6', title: "명나라와 정화", sub: "위대한 항해, 그리고 안으로 향한 방향 전환",
    body: `
      <p class="lede">몽골을 몰아낸 반란군 지도자는 <b>명</b> 왕조(${D.ming.a}–${D.ming.b})를 세웠습니다. 명은 만리장성을 돌과 벽돌로 다시 쌓았고, 베이징에 황제의 궁전인 <b>자금성</b>(${M.ZHENG.city[0]}–${M.ZHENG.city[1]})을 지었습니다.</p>
      <ul class="rules">
        <li>${M.ZHENG.from}부터 ${M.ZHENG.to}까지 제독 <b>정화</b>는 동남아시아, 인도, 아라비아, 동아프리카까지 인도양을 건너는 대항해를 ${M.ZHENG.voyages}번 이끌었습니다.</li>
        <li>그의 첫 함대에는 거대한 “보물선” ${M.ZHENG.ships}척, 더 작은 배 ${M.ZHENG.small}척이 넘게, 그리고 사람 약 ${k(M.ZHENG.men)}명이 있었습니다. 가장 큰 배가 얼마나 컸는지는 역사학자들 사이에서 아직 논쟁이 있지만, 수십 년 뒤의 콜럼버스의 배보다 훨씬 컸습니다.</li>
        <li>함대는 비단과 도자기를 싣고 가서 명나라 황제의 힘을 보여 주려고 선물, 사신, 심지어 아프리카의 기린까지 데리고 돌아왔습니다.</li>
      </ul>
      <p>그러다 항해가 멈추었습니다. 관리들은 비용이 너무 많이 들고, 제국은 북쪽 국경을 지켜야 한다고 말했습니다. 명은 외국인과의 무역을 제한하고 안으로 돌아섰는데, 마침 유럽의 뱃사람들이 세계를 탐험하기 시작하던 때였습니다.</p>`,
    cam: { target: camAt('sea', 78, 10), az: 0, el: 62, dist: 80 }, lit: 'voyage', look: L0, scene: 'sea',
    fig: "정화의 항해",
  },
];

export const PLATES = {
  land: { text: "동아시아: 북쪽의 스텝, 서쪽의 산, 동쪽의 바다 사이에 있는 중국.", facts: () => [] },
  dyn: { text: "다스리는 왕조가 가진 땅. 윤곽은 단순하게 그렸습니다.", facts: s => { const y = M.yearOf(s.c); return [['year', `${Math.round(y)} CE`], ['ruling', M.dynName(y)]]; } },
  tang: { text: "가장 번성한 약 750년의 당나라, 중앙아시아까지 뻗음.", facts: () => [['ruled', `${D.tang.a}–${D.tang.b}`], ['capital', 'Chang’an']] },
  song: { text: "약 1100년의 송나라: 더 작은 제국이지만 부유하고, 붐비고, 발명이 활발했습니다.", facts: () => [['ruled', `${D.song.a}–${D.song.b}`], ['capital', `카이펑; ${M.SONG_SOUTH}부터는 항저우`]] },
  rivers: { text: "황허(Huang He)와 양쯔강(창장).", facts: () => [] },
  canal: { text: "황허와 양쯔강을 잇는 대운하. 남쪽의 곡물이 북쪽에 닿을 수 있었습니다.", facts: () => [['finished', `by ${M.CANAL.done}`], ["만든 왕조", "수나라, 강제 노동으로"]] },
  cities: { text: "왕조들의 수도와 운하 위의 도시.", facts: () => Object.values(M.CITY).map(([n]) => [n, '']) },
  levels: { text: "시험은 세 단계였고, 단계마다 더 어려웠습니다.", facts: () => M.LEVELS },
  candidates: { text: "응시자들은 몇 해 동안 유교 경전을 공부했습니다. 그림의 숫자는 모형이지 실제 수가 아닙니다.", facts: () => [["그림에서", `${M.TAKERS.join(' → ')}`]] },
  passers: { text: "합격한 소수는 정부의 관직을 얻고 가족에게 큰 영예를 안겼습니다.", facts: s => [['now', M.onLevel(2, s.c) > 0.5 ? "궁정 시험에서" : M.onLevel(1, s.c) > 0.5 ? "수도 시험에서" : "지방 시험에서"]] },
  cells: { text: "시험장에서 응시자들은 작은 칸이 늘어선 줄에 며칠씩 앉아 글을 썼습니다.", facts: () => [] },
  print: { text: "목판 인쇄: 한 쪽 전체를 나무 판 하나에 새기고 먹을 바르고 종이에 눌러 찍었습니다.", facts: () => [["금강경", `${M.DIAMOND}`], ["활자", `${M.BISHENG}년대, 필승`]] },
  compass: { text: "자석 바늘이 돌아 남북을 가리킵니다.", facts: () => [["바다에서 사용", `약 ${M.COMPASS}까지`]] },
  powder: { text: "화약: 초석, 황, 숯을 섞은 것으로 아주 빠르게 탑니다.", facts: () => [["처음 기록된 제조법", `${M.POWDER}`]] },
  money: { text: "지폐: 무거운 동전 꾸러미 대신, 정부가 값을 치르겠다고 약속하며 인쇄한 종이돈.", facts: s => [["정부가 낸 지폐", `대략 ${M.MONEY}부터`], ['shown', M.notes(s.c) > 0.5 ? "종이 지폐 한 장" : "동전 한 꾸러미"]] },
  steppe: { text: "스텝: 아시아를 가로질러 뻗은 초원으로, 유목하는 몽골 사람들의 고향.", facts: () => [] },
  empire: { text: "몽골 제국. 퍼진 모습은 단순하게 나타냈습니다. 실제로는 여러 번의 원정으로 커졌습니다.", facts: s => { const y = M.mYear(s.c), e = M.mEvent(y); return [['year', `${Math.round(y)}`], ...(e ? [[`${e[0]}`, e[1]]] : [])]; } },
  mplaces: { text: "몽골의 수도 카라코룸과 몽골이 차지한 도시들.", facts: () => M.M_EVENTS.map(([y, t]) => [`${y}`, t]) },
  ocean: { text: "인도양: 정화보다 훨씬 전부터 교역로가 건너던 바다.", facts: () => [] },
  voyage: { text: "진행 중인 항해.", facts: s => { const i = M.voyI(s.c); return [['voyage', `${i + 1} of ${M.ZHENG.voyages}`], ["출발", `${M.VOY[i][0]}`], ['farthest', M.REACH[M.VOY[i][1]]]]; } },
  reached: { text: "앞선 항해에서 닿은 항로.", facts: () => [] },
  fleet: { text: "보물 함대.", facts: () => [["보물선(첫 항해)", `${M.ZHENG.ships}`], ['men', `about ${k(M.ZHENG.men)}`]] },
  ports: { text: "함대가 들른 항구 몇 곳.", facts: () => [] },
};
