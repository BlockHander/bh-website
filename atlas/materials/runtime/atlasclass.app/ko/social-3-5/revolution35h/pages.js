// The American Revolution, page by page: text on the left; for the figure the camera, the one lit thing and which
// scene's readout shows. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const ev = y => M.EVENTS.find(e => e[0] === y);

export const PAGES = [
  {
    kicker: "5장", title: "미국 독립 혁명", sub: "차에 매긴 세금에서 새로운 나라까지",
    body: `
      <p class="lede">${M.FROM}년에 열세 식민지 사람들은 영국인이라는 것이 자랑스러웠습니다. ${M.TO}년이 되자 그들은 새로운 독립 국가인 아메리카 합중국이 되었습니다.</p>
      <p><b>혁명</b>은 큰 변화이고, 흔히 정부를 바꾸려는 싸움입니다. 연표는 그 단계를 하나씩 차례로 보여 줍니다.</p>
      ${rows(['year', 'event'], M.EVENTS.map(([y, e]) => [y, e]))}`,
    cam: { target: [ST.line, 0.9, -0.4], az: 0, el: 30, dist: 56 }, lit: 'events', look: {}, scene: 'line',
    fig: "독립으로 가는 길, 1754–1783",
  },
  {
    kicker: "5.1 · 5학년", title: "프렌치 인디언 전쟁", sub: "영국이 이기고, 돈이 필요해지다",
    body: `
      <p class="lede">${M.WAR.from}년부터 ${M.WAR.to}년까지 영국과 프랑스는 북아메리카를 두고 싸웠습니다. 많은 원주민 부족도 싸웠고, 대부분 프랑스 편에 섰습니다.</p>
      <p>영국이 이겼습니다. 프랑스는 캐나다와 미시시피강 동쪽 땅을 영국에, 강 서쪽 땅을 스페인에 내주었습니다.</p>
      <p>전쟁은 영국에 엄청난 돈이 들게 했습니다. 왕은 원주민 부족과 평화를 지키려고 애팔래치아산맥을 따라 <b>1763년 포고선</b>을 긋고, 식민지 사람들에게 그 서쪽에는 정착하지 말라고 했습니다. 많은 식민지 사람들이 화가 났습니다.</p>`,
    cam: { target: at('war', -86, 39), az: 0, el: 58, dist: 76 }, lit: 'britain', look: {}, scene: 'war',
    fig: "전쟁 전후의 북아메리카",
  },
  {
    kicker: "5.2 · 5학년", title: "세금과 저항", sub: "“대표 없이 과세 없다”",
    body: `
      <p class="lede">전쟁 비용을 대려고 영국의 법을 만드는 사람들인 의회가 식민지에 세금을 매겼습니다.</p>
      ${rows(['year', 'law', "세금이 매겨진 것"], M.TAXES)}
      <p>식민지 사람들은 영국 의회에 대표를 보내지 못했습니다. 그들은 자기들이 뽑은 의회만 세금을 매길 수 있다고 했습니다. “대표 없이 과세 없다.” 많은 사람이 영국 물건을 사지 않는 <b>불매 운동</b>을 했습니다.</p>
      <p>${M.MASSACRE.date}에 영국 군인들이 보스턴에서 군중에게 총을 쏘아 ${M.MASSACRE.killed}명이 죽었습니다. 이것이 <b>보스턴 학살 사건</b>입니다. ${M.PARTY.date}에 식민지 사람들이 배 세 척에 올라 차 상자 ${M.PARTY.chests}개를 보스턴 항구에 던졌습니다. 이것이 <b>보스턴 차 사건</b>입니다. 그 보복으로 영국은 항구를 닫았습니다.</p>`,
    cam: { target: [ST.party, 0.6, 0.6], az: 0, el: 36, dist: 40 }, lit: 'tea', look: {}, scene: 'party',
    fig: "보스턴 차 사건, 1773",
  },
  {
    kicker: "5.3 · 5학년", title: "전쟁이 시작되다", sub: "렉싱턴과 콩코드",
    body: `
      <p class="lede">${M.BATTLE.date}에 영국 군인들이 식민지 사람들의 총과 화약을 빼앗으려고 보스턴에서 콩코드로 행군했습니다.</p>
      <p>폴 리비어를 비롯한 기수들이 전날 밤 시골에 위험을 알렸습니다. 미닛맨이라 불린 식민지 <b>민병대</b>가 렉싱턴에서, 그리고 콩코드에서 군인들을 맞았습니다. 총성이 울렸고, 영국군은 내내 총격을 받으며 보스턴으로 돌아갔습니다.</p>
      <p>미국 독립 혁명이 시작되었습니다. 식민지의 지도자들이 모인 두 번째 대륙 회의는 <b>조지 워싱턴</b>을 새 대륙군의 지휘관으로 뽑았습니다.</p>`,
    cam: { target: [ST.march, 0.4, 0.2], az: 0, el: 36, dist: 42 }, lit: 'redcoats', look: {}, scene: 'march',
    fig: "콩코드로 갔다가 돌아온 행군",
  },
  {
    kicker: "5.4 · 5학년", title: "독립 선언서", sub: `${M.DECL.date}`,
    body: `
      <p class="lede">${M.DECL.date}에 ${M.DECL.place}의 대륙 회의가 <b>독립 선언서</b>를 채택했습니다. 식민지들이 이제 자유롭고 독립된 주라고 선언한 글입니다.</p>
      <p>이 글은 대부분 ${M.DECL.author}의 손으로 쓰였습니다. 가장 유명한 구절은 이것입니다.</p>
      <blockquote>“${M.QUOTE}”</blockquote>
      <p>이 글에는 왕이 식민지에 저지른 잘못이 적혀 있습니다. ${M.DECL.signers}명이 서명했습니다.</p>
      <p>그때 “모든 사람”에는 모두가 진짜로 들어 있지 않았습니다. 노예가 된 사람들, 여성, 아메리카 원주민은 이 권리를 얻지 못했습니다. 그 뒤로 사람들은 이 약속이 모두에게 이루어지도록 애써 왔습니다.</p>`,
    cam: { target: [ST.decl, 0, 0], az: 0, el: 62, dist: 36 }, lit: 'signers', look: {}, scene: 'decl',
    fig: "선언서와 서명들",
  },
  {
    kicker: "5.5 · 5학년", title: "독립을 얻다", sub: "새러토가, 밸리포지, 요크타운",
    body: `
      <p class="lede">전쟁은 여덟 해 동안 이어졌습니다. 대륙군은 영국군보다 작고 가난했지만 포기하지 않았습니다.</p>
      <ul class="rules">
        <li><b>새러토가, ${M.WIN.saratoga}</b>: 미국의 승리입니다. 이 승리로 프랑스는 ${M.WIN.france}년에 미국 편으로 전쟁에 들어오기로 했습니다.</li>
        <li><b>밸리포지</b>: 워싱턴의 군대는 1777–78년의 추운 겨울을 이곳에서 굶주리며 보냈고, 더 잘 싸우도록 훈련했습니다.</li>
        <li><b>요크타운</b>: 미국과 프랑스 군대가 영국 군대를 가두었고, 프랑스 함대가 영국 배를 막았습니다. 영국군은 ${M.WIN.yorktown}에 항복했습니다.</li>
      </ul>
      <p>${M.WIN.treaty}에 서명된 <b>파리 조약</b>에서 영국은 미국을 인정했습니다. 미국의 땅은 서쪽으로 미시시피강까지 이르렀습니다.</p>`,
    cam: { target: at('win', -84, 38), az: 0, el: 58, dist: 70 }, lit: 'us1783', look: {}, scene: 'win',
    fig: "1783년의 미국",
  },
];

const c = s => s.c;
export const PLATES = {
  timeline: { text: "연표는 일어난 순서대로 사건을 늘어놓습니다.", facts: () => [['from', String(M.FROM)], ['to', String(M.TO)]] },
  events: { text: "각 기둥은 독립으로 가는 길의 사건 하나입니다.", facts: s => { const e = M.eventAt(M.lineYear(c(s))); return e ? [['year', String(e[0])], ['event', e[1]]] : [['year', "1754년 이전"]]; } },
  namap: { text: "전쟁이 바꾼, 누가 차지했는지에 따른 북아메리카.", facts: () => [['war', `${M.WAR.from}–${M.WAR.to}`]] },
  britain: { text: "영국의 땅: 식민지, 그다음 캐나다와 미시시피강 동쪽 땅.", facts: () => [['won', String(M.WAR.to)]] },
  france: { text: "프랑스의 땅, 1763년에 모두 내줌.", facts: () => [['lost', String(M.WAR.to)]] },
  spain: { text: "스페인은 미시시피강 서쪽의 루이지애나를 받았습니다.", facts: () => [['from', String(M.WAR.to)]] },
  proclamation: { text: "1763년 포고선: 애팔래치아산맥 서쪽에는 식민지 사람이 살 수 없음.", facts: () => [['drawn', '1763']] },
  harbor: { text: "차를 실은 배들이 묶여 있던 보스턴 항구.", facts: () => [['date', M.PARTY.date]] },
  teaship: { text: "그날 밤 올라탄 차 배 세 척 중 하나.", facts: () => [['ships', '3']] },
  tea: { text: `세금이 붙은 차 상자를 바다에 던짐: 모두 ${M.PARTY.chests}개.`, facts: s => [["뱃전 너머로 보임", `${Math.floor(M.dumped(c(s)))} of ${M.CRATES}`], ["전체", String(M.PARTY.chests)]] },
  patriots: { text: "자유의 아들들, 영국의 세금에 항의한 식민지 사람들.", facts: () => [['protest', "차 조례"]] },
  road: { text: "보스턴에서 서쪽으로 렉싱턴과 콩코드로 가는 길.", facts: () => [['date', M.BATTLE.date]] },
  redcoats: { text: "영국 군인들. 군복 때문에 붉은 외투라 불렸습니다.", facts: s => [['marching', M.U(c(s)) < 0.5 ? "콩코드로 가는 길" : "보스턴으로 돌아오는 길"]] },
  militia: { text: "식민지 민병대: 싸우는 훈련을 받은 농부와 마을 사람들.", facts: () => [['towns', "렉싱턴, 콩코드"]] },
  declaration: { text: "독립 선언서: 식민지들은 자유롭고 독립된 주입니다.", facts: () => [['adopted', M.DECL.date], ["주로 쓴 사람", M.DECL.author]] },
  signers: { text: `서명이 채워집니다. 모두 ${M.DECL.signers}개.`, facts: s => [['signed', `${M.signed(c(s))} of ${M.DECL.signers}`]] },
  quill: { text: "문서는 깃펜과 잉크로 썼습니다.", facts: () => [['place', M.DECL.place]] },
  usmap: { text: "전쟁 뒤의 북아메리카.", facts: () => [['treaty', M.WIN.treaty]] },
  us1783: { text: "1783년의 미국: 대서양에서 미시시피강까지.", facts: () => [["서쪽 끝", "미시시피강"], ['states', '13']] },
  yorktown: { text: "마지막 큰 전투가 끝난 요크타운.", facts: () => [['surrender', M.WIN.yorktown]] },
  fleet: { text: "프랑스 군함이 영국 해군이 자기 군대를 구하지 못하게 막았습니다.", facts: () => [['ally', `${M.WIN.france}부터의 프랑스`]] },
};
