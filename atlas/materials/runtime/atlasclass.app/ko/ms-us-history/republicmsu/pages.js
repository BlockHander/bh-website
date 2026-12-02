// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP, AP } from './world.js';

const k = n => n.toLocaleString('en-US');
const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const MAPCAM = { target: NP(-98, 39), az: 0, el: 58, dist: 78 };

export const PAGES = [
  {
    kicker: "6단원", title: "초기 공화국", sub: '1789–1825',
    body: `
      <p class="lede">헌법은 종이 위의 계획이었어요. 초기 대통령들은 그것을 실제로 작동하게 해야 했고, 그러는 동안 나라의 크기를 두 배로 키웠어요.</p>
      <p>그림에서 빨간 땅은 1803년의 <b>루이지애나 매입</b>이고, 검은 선은 루이스와 클라크가 태평양으로 간 경로예요.</p>
      <table class="data"><tr><th>대통령</th><th>재임 기간</th><th>정당</th></tr>${M.PRESIDENTS.map(([n, a, b, p]) => row(n, `${a}–${b}`, p)).join('')}</table>`,
    cam: MAPCAM, lit: 'purchase', look: {}, scene: 'lp',
    fig: "루이지애나 매입과 루이스와 클라크",
  },
  {
    kicker: '6.1', title: "워싱턴이 선례를 만들다", sub: '1789–1797',
    body: `
      <p class="lede">조지 워싱턴은 ${M.INAUG.date}에 ${M.INAUG.city}에서 취임 선서를 했어요. 그가 한 모든 일이 <b>선례</b>, 곧 뒤의 대통령들에게 본보기가 되었어요.</p>
      <ul class="rules">
        <li><b>내각.</b> 헌법에는 내각이 나오지 않아요. 워싱턴은 자신에게 조언할 각 부처의 장을 골랐어요: ${M.CABINET.map(([j, w]) => `${w} (${j})`).join(', ')}.</li>
        <li><b>법 집행.</b> ${M.WHISKEY}에 펜실베이니아 서부의 농부들이 위스키에 매긴 세금에 맞서 반란을 일으켰어요. 워싱턴은 민병대를 이끌고 <b>위스키 반란</b>을 끝냈고, 연합 규약 아래의 옛 정부와 달리 새 정부가 법을 집행할 수 있음을 보여 주었어요.</li>
        <li><b>두 번의 임기.</b> 그는 두 번의 임기 뒤에 물러났어요. 프랭클린 루스벨트 때까지 모든 대통령이 그를 따랐고, 수정헌법 제22조(1951년)가 이것을 법으로 만들었어요.</li>
      </ul>
      <p>워싱턴은 <b>고별 연설</b>(${M.FAREWELL})에서 미국인들에게 격렬한 정당 싸움과 외국과의 영구적인 동맹을 경계하라고 경고했어요.</p>`,
    cam: { target: [ST.pres - 5, 1.6, 0.8], az: 0, el: 18, dist: 40 }, lit: 'cabinet', look: {}, scene: 'pres',
    fig: "워싱턴과 그의 내각",
  },
  {
    kicker: '6.2', title: "해밀턴, 제퍼슨, 그리고 최초의 정당들", sub: "나라에 대한 두 가지 전망",
    body: `
      <p class="lede">워싱턴의 경고는 너무 늦었어요. 그의 내각이 이미 최초의 정당으로 갈라져 있었어요.</p>
      <table class="data"><tr><th></th><th>연방파</th><th>민주공화파</th></tr>
        ${row('leader', "알렉산더 해밀턴", "토머스 제퍼슨")}
        ${row("연방 정부", 'strong', "제한적이며 주에 더 많은 권한을")}
        ${row("헌법을 읽는 방식", "<b>느슨하게</b>: 의회는 “necessary and proper”(필요하고 적절한) 일을 할 수 있어요", "<b>엄격하게</b>: 분명히 허용된 일만 할 수 있어요")}
        ${row("경제", "무역, 은행, 제조업", "농부와 땅")}
        ${row("지지가 가장 강한 곳", "뉴잉글랜드와 도시", "남부와 서부")}</table>
      <p>해밀턴의 계획은 연방 정부가 주들의 전쟁 빚을 갚고 <b>국립 은행</b>(${M.BANK})을 만드는 것이었어요. 제퍼슨은 헌법이 의회에 은행을 세울 권한을 주지 않았다고 주장했어요.</p>
      <p>1800년 선거에서 제퍼슨은 연방파인 존 애덤스 대통령을 꺾었고, 권력은 한 정당에서 다른 정당으로 평화롭게 넘어갔어요. 제퍼슨은 이것을 “1800년의 혁명”이라고 불렀어요. 석판은 대통령의 정당을 보여 줘요. 파란색은 연방파, 빨간색은 민주공화파예요.</p>`,
    cam: { target: [ST.pres, 1.6, 0.4], az: 0, el: 16, dist: 56 }, lit: 'republicans', look: {}, scene: 'pres',
    fig: "정당별로 본 초기 대통령 다섯 명",
  },
  {
    kicker: '6.3', title: "Marbury v. Madison", sub: `사법 심사, ${M.MARBURY.date.split(', ')[1]}`,
    body: `
      <p class="lede">1803년 연방 대법원은 헌법과 충돌하는 법을 무효로 만들 수 있는 힘을 주장했어요.</p>
      <p>윌리엄 마버리는 애덤스 대통령이 임기 마지막 날들에 치안 판사로 지명했지만, 임명장이 전해지지 않았어요. 그는 연방 대법원에 제퍼슨의 국무장관 제임스 매디슨에게 임명장을 전하라고 명령해 달라고 요청했어요.</p>
      <p>대법원장 <b>존 마셜</b>은 마버리가 임명장을 받을 자격이 있다고 판결했지만, ${M.MARBURY.act} 가운데 그가 사건을 곧바로 연방 대법원에 가져올 수 있게 한 부분은 헌법이 허락한 범위를 넘는다고 했어요. 그래서 법의 그 부분은 무효였어요. 마셜은 이렇게 썼어요.</p>
      <blockquote>“${M.SAY}”</blockquote>
      <p>이 힘인 <b>사법 심사</b>로 법원은 의회와 대통령을 견제할 수 있는 대등한 부가 되었어요. 그림은 이것을 저울로 보여 줘요. 헌법은 충돌하는 어떤 법보다 무거워요.</p>`,
    cam: { target: [ST.court, 2.4, 0], az: 0, el: 10, dist: 30 }, lit: 'constitution', look: {}, scene: 'court',
    fig: "사법 심사",
  },
  {
    kicker: '6.4', title: "루이지애나 매입", sub: "그리고 루이스와 클라크, 1803–1806년",
    body: `
      <p class="lede">1803년 미국은 프랑스에서 루이지애나를 사서 땅이 거의 두 배가 되었어요.</p>
      <p>제퍼슨은 서부 농부들이 미시시피강을 따라 곡식을 실어 보내는 항구인 뉴올리언스만 사고 싶었어요. 하지만 프랑스의 통치자 나폴레옹은 유럽 전쟁에 쓸 돈이 필요해서 루이지애나 전체를 내놓았어요. 조약은 ${M.LP.date}에 서명되었고, 약 ${k(M.LP.sqmi)}제곱마일을 $${k(M.LP.cost)}에 샀어요. 제곱마일당 약 $${Math.round(M.perSqMi())}, 에이커당 약 ${Math.round(100 * M.perAcre())}센트예요.</p>
      <p>제퍼슨은 헌법을 엄격하게 읽어야 한다고 믿었고, 헌법은 땅을 사는 것에 대해 아무 말도 하지 않아요. 그래도 그는 놓치기에는 기회가 너무 좋다고 판단해서 땅을 샀어요.</p>
      <p>그는 <b>메리웨더 루이스</b>와 <b>윌리엄 클라크</b>를 보내 그 땅을 탐험하게 했어요. 이들의 탐험대는 ${M.LC.left}에 떠나 미주리강을 거슬러 올라갔고, 통역을 해 준 쇼쇼니족 여성 <b>사카가웨아</b>의 도움으로 로키산맥을 넘어 ${M.LC.pacific}에 태평양에 닿았어요. ${M.LC.back}에 지도, 식물과 동물에 대한 기록, 그곳에 사는 부족 국가들에 대한 지식을 가지고 돌아왔어요.</p>`,
    cam: MAPCAM, lit: 'lewisclark', look: {}, scene: 'lp',
    fig: "루이스와 클라크의 경로",
  },
  {
    kicker: '6.5', title: "1812년 전쟁", sub: '1812–1815',
    body: `
      <p class="lede">미국은 ${M.WAR.declared}에 영국과 다시 전쟁을 시작했어요.</p>
      <p><b>원인.</b> 프랑스와 전쟁 중이던 영국은 미국 배를 세워 수천 명의 미국 선원을 붙잡아 자기 해군에서 일하게 했어요(<b>강제 징용</b>). 서부의 정착민들은 영국이 원주민 부족들에게 무기를 준다고 영국을 탓했어요. 쇼니족 지도자 <b>테쿰세</b>는 부족들을 하나로 모아 미국의 팽창에 맞서고 있었어요. 의회의 “전쟁 매파”는 캐나다를 차지하기를 바라기도 했어요.</p>
      <p><b>전쟁.</b> 미국의 캐나다 공격은 실패했어요. 미국은 이리호와 템스강에서 이겼고, 템스강에서는 테쿰세가 죽었어요. ${M.WAR.burned}, 영국군은 백악관을 포함한 워싱턴 D.C.를 불태웠어요. 하지만 볼티모어의 맥헨리 요새가 버텨 냈고, 프랜시스 스콧 키는 이를 보고 “The Star-Spangled Banner”를 썼어요.</p>
      <p><b>결과.</b> 겐트 조약(${M.WAR.ghent})은 국경을 바꾸지 않았어요. 소식이 닿기 전에 앤드루 잭슨이 뉴올리언스 전투(${M.WAR.orleans})에서 이겼어요. 미국인들은 나라에 대한 새로운 자부심을 느꼈고, 미시시피강 동쪽의 원주민 부족 국가들은 영국이라는 동맹을 잃었어요.</p>
      <p>빨간 핀은 미국의 승리, 파란 핀은 영국의 승리예요.</p>`,
    cam: { target: NP(-82, 38), az: 0, el: 58, dist: 52 }, lit: 'war1812', look: { war: 1 }, scene: 'lp',
    fig: "1812년 전쟁",
  },
  {
    kicker: '6.6', title: "먼로 선언", sub: M.MONROE.date,
    body: `
      <p class="lede">전쟁이 끝나고 미국인들은 크게 하나가 되었다고 느껴서 제임스 먼로 대통령 시기를 “화합의 시대”라고 불렀어요. 연방파는 사라졌어요.</p>
      <p>그동안 라틴아메리카의 스페인 식민지 대부분이 독립을 얻었어요. 먼로는 유럽 강대국들이 그곳을 되찾으려 할까 봐 걱정했어요. 그는 ${M.MONROE.date} 의회에 보낸 메시지에서 이렇게 선언했어요.</p>
      <blockquote>“${M.DOCTRINE}.”</blockquote>
      <p>그 대신 미국은 유럽의 전쟁에 끼어들지 않기로 했어요. 이 <b>먼로 선언</b>은 이후 한 세기 동안 미국 외교 정책의 길잡이가 되었어요. 처음에는 미국에 이를 강제할 만큼 강한 해군이 없었어요. 라틴아메리카와 무역하고 싶었던 영국의 해군이 대신 그 일을 했어요.</p>`,
    cam: { target: AP(-45, 18), az: 0, el: 58, dist: 84 }, lit: 'usa1823', look: {}, scene: 'doc',
    fig: "1823년의 아메리카와 유럽",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  washington: { text: "조지 워싱턴, 1789–1797년 대통령. 어느 정당에도 속하지 않았어요.", facts: () => [['inaugurated', M.INAUG.date]] },
  federalists: { text: "연방파: 강한 연방 정부, 헌법을 느슨하게 읽기, 무역과 제조업.", facts: () => [['leader', "알렉산더 해밀턴"], ['president', "존 애덤스, 1797–1801년"]] },
  republicans: { text: "민주공화파: 제한적인 연방 정부, 헌법을 엄격하게 읽기, 농부.", facts: () => [['leader', "토머스 제퍼슨"]] },
  cabinet: { text: "워싱턴의 첫 내각: 대통령에게 조언한 각 부처의 장.", facts: () => M.CABINET.map(([j, w]) => [j, w]) },
  scales: { text: "정의의 저울: 법과 헌법이 충돌하면 헌법이 이겨요.", facts: () => [['case', "Marbury v. Madison"], ['decided', M.MARBURY.date]] },
  constitution: { text: "헌법, 최고의 법.", facts: () => [["대법원장", M.MARBURY.chief]] },
  law: { text: `${M.MARBURY.act}의 제13절. 대법원은 이 부분이 헌법의 범위를 넘는다고 판단했어요.`, facts: s => [['status', M.struck(s.c) > 0.5 ? 'void' : 'challenged']] },
  na: { text: "종이 부조로 만든 북아메리카.", facts: () => [] },
  us1803: { text: "1803년의 미국, 대서양에서 미시시피강까지.", facts: () => [] },
  purchase: { text: "루이지애나 매입: 1803년 프랑스에서 샀어요.", facts: () => [['area', `약 ${k(M.LP.sqmi)}제곱마일`], ['price', `$${k(M.LP.cost)}`], ["에이커당", `약 ${Math.round(100 * M.perAcre())}¢`]] },
  lewisclark: { text: "루이스와 클라크의 경로, 세인트루이스 근처에서 태평양까지.", facts: s => [['now', M.trekStep(s.c)]] },
  war1812: { text: "1812년 전쟁의 전투들.", facts: () => [['declared', M.WAR.declared], ['peace', M.WAR.ghent]] },
  atl: { text: "1823년의 대서양 세계.", facts: () => [] },
  newnations: { text: "스페인과 포르투갈에서 독립한 라틴아메리카의 새 나라들, 그리고 프랑스에서 독립한 아이티.", facts: () => [] },
  usa1823: { text: "유럽에 아메리카에 새 식민지를 만들지 말라고 경고한 미국.", facts: () => [["의회에 보낸 메시지", M.MONROE.date]] },
  europe: { text: "유럽 강대국들. 선언은 이들에게 아메리카에 새 식민지를 만들지 말라고 경고했어요.", facts: () => [] },
};
