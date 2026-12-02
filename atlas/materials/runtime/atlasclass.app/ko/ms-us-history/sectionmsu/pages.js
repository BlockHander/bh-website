// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, NP } from './world.js';

const row = (...c) => `<tr>${c.map(x => `<td>${x}</td>`).join('')}</tr>`;
const BAL = { target: [ST.balance, 3.2, 0], az: 0, el: 10, dist: 44 };
const MAP = { target: NP(-92, 37), az: 0, el: 58, dist: 70 };

export const PAGES = [
  {
    kicker: "8장", title: "지역주의와 노예제", sub: '1820–1861',
    body: `
      <p class="lede">1820년대에 이르러 북부와 남부는 점점 멀어지고 있었습니다. <b>지역주의</b>는 나라 전체보다 자기 지역에 충성하는 마음을 뜻합니다.</p>
      <p>가장 깊은 차이는 노예제였습니다. 새로운 주가 생길 때마다 같은 질문이 나왔습니다. 자유주가 될까, 노예주가 될까? 그림은 저울입니다. 자유주마다 파란 블록이 왼쪽 접시에, 노예주마다 빨간 블록이 오른쪽 접시에 올라갑니다. 주마다 표가 두 장인 상원에서는 균형이 같아야 어느 쪽도 상대를 표로 이길 수 없었습니다.</p>
      <p>이 단원에서는 사십 년 동안 균형을 지킨 타협들과 그것이 끝내 실패한 이유를 따라갑니다.</p>`,
    cam: BAL, lit: 'scales', look: {}, scene: 'balance',
    fig: "자유주와 노예주, 1789–1861",
  },
  {
    kicker: '8.1', title: "두 개의 경제", sub: "북부의 공장, 남부의 면화",
    body: `
      <p class="lede">북부와 남부는 먹고사는 방식이 달랐고, 그것이 각자 정부에 바라는 것을 정했습니다.</p>
      <table class="data"><tr><th></th><th>북부</th><th>남부</th></tr>
        ${row('work', "농장, 공장, 가게, 무역", "농장과 대농장")}
        ${row('labor', "자유로운 노동자, 그중 다수가 이민자", "1860년까지 노예가 된 사람이 거의 4백만 명")}
        ${row("도시와 철도", 'many', 'few')}
        ${row("의회에 바란 것", "공장을 보호하는 관세", "낮은 관세; 노예제 보호")}</table>
      <p>${M.GIN}에 일라이 휘트니의 <b>조면기</b>는 면화에서 씨를 빠르게 빼낼 수 있게 했습니다. 면화 재배는 큰 이익이 되었고, 농장주들은 서쪽의 앨라배마, 미시시피, 루이지애나, 텍사스로 옮겨 갔습니다. 노예제는 사라지기는커녕 커졌습니다. 막대는 인구 조사마다 노예가 된 사람의 수를 보여 줍니다. ${M.ENSLAVED[0][0]}에는 약 ${M.ENSLAVED[0][1]}백만 명이던 것이 ${M.ENSLAVED.at(-1)[0]}에는 약 ${M.ENSLAVED.at(-1)[1]}백만 명이 되어 ${Math.floor(M.growth())}배가 넘었습니다. 수십만 명이 가족과 헤어져 새 면화 농장으로 팔려 갔습니다.</p>
      <p>노예가 된 사람들은 저항했습니다. 도망치고, 일을 느리게 하고, 가족과 신앙을 지켜 냈으며, 1831년 버지니아에서 냇 터너가 그랬듯 때로는 반란을 일으켰습니다.</p>`,
    cam: { target: [ST.census, 3.2, 0], az: 0, el: 12, dist: 40 }, lit: 'census', look: {}, scene: 'census',
    fig: "인구 조사별 노예가 된 사람의 수",
  },
  {
    kicker: '8.2', title: "미주리 타협", sub: `${M.MISSOURI.year}`,
    body: `
      <p class="lede">1819년에는 자유주가 ${M.MISSOURI.before}개, 노예주가 ${M.MISSOURI.before}개였습니다. 미주리가 노예주로 들어오려고 하자 균형이 깨질 상황이었습니다.</p>
      <p>켄터키의 헨리 클레이는 <b>미주리 타협</b>(${M.MISSOURI.year})을 마련하는 데 힘썼습니다.</p>
      <ul class="rules">
        <li>미주리는 노예주로 들어왔습니다.</li>
        <li>매사추세츠에서 갈라져 나온 메인은 자유주로 들어와 균형을 지켰습니다. ${M.MISSOURI.before + 1}개와 ${M.MISSOURI.before + 1}개였습니다.</li>
        <li>루이지애나 매입지의 나머지 땅에서는 북위 36°30′ 북쪽에서 노예제가 금지되었습니다.</li>
      </ul>
      <p>나이 든 토머스 제퍼슨은 이 위기를 “밤중의 화재 경보”라고 불렀습니다. 앞으로 더 깊은 분열이 올 것을 알리는 경보라고 두려워한 것입니다.</p>`,
    cam: BAL, lit: 'slave', look: {}, scene: 'balance',
    fig: "1820년의 균형",
  },
  {
    kicker: '8.3', title: "1850년 타협", sub: "캘리포니아와 도망 노예법",
    body: `
      <p class="lede">멕시코에서 얻은 땅 때문에 이 문제가 다시 열렸습니다. 1850년에 캘리포니아가 자유주로 들어오려고 하자 자유주 ${M.countBy(1850, 'F')}개 대 노예주 ${M.countBy(1850, 'S')}개가 될 상황이었습니다.</p>
      <p>이제 늙은 클레이는 한 번 더 거래를 제안했습니다. <b>1850년의 타협</b>입니다.</p>
      <table class="data"><tr><th>북부를 위한 것</th><th>남부를 위한 것</th></tr>
        ${row("캘리포니아가 자유주로 들어옴", "엄격한 <b>도망 노예법</b>")}
        ${row("워싱턴 D.C.에서 노예 거래 금지", "뉴멕시코와 유타 준주는 노예제 여부를 스스로 결정(<b>주민 주권</b>)")}</table>
      <p>도망 노예법은 북부 사람들에게 노예 상태에서 도망친 사람을 잡는 일을 도우라고 요구했고, 붙잡힌 사람에게서 배심 재판을 받을 권리를 빼앗았습니다. 이 법은 노예제에 별로 관심이 없던 많은 북부 사람들도 화나게 했습니다. ${M.C1850.tom}에 해리엇 비처 스토의 소설 <i>톰 아저씨의 오두막</i>은 노예제의 잔혹함을 수십만 독자에게 보여 주었습니다.</p>`,
    cam: BAL, lit: 'free', look: {}, scene: 'balance',
    fig: "균형이 기운다",
  },
  {
    kicker: '8.4', title: "피 흘리는 캔자스와 드레드 스콧", sub: '1854–1859',
    body: `
      <p class="lede">1850년대에 타협은 무너졌습니다.</p>
      <p><b>캔자스-네브래스카 법</b>(${M.KN})은 캔자스와 네브래스카의 정착민이 노예제에 대해 투표하게 했고, 미주리 타협선을 폐지했습니다. 노예제 찬성파와 반대파 정착민이 캔자스로 몰려가 싸웠고, 이것을 “피 흘리는 캔자스”라고 합니다. 노예제가 퍼지는 것을 반대하던 북부 사람들은 <b>공화당</b>을 만들었습니다.</p>
      <p>노예였던 <b>드레드 스콧</b>은 자유 준주에서 산 적이 있다는 이유로 자유를 요구하는 소송을 냈습니다. ${M.DRED.date}에 대법원은 ${M.DRED.vote}으로 그에게 불리하게 판결했습니다. 흑인은 시민이 될 수 없고, 의회는 준주에서 노예제를 금지할 수 없다는 것이었습니다.</p>
      <p>${M.DEBATES}에 일리노이에서 상원 의원에 출마한 에이브러햄 링컨은 이렇게 경고했습니다. “${M.HOUSE_DIVIDED}” 그는 스티븐 더글러스에게 졌지만, 토론으로 유명해졌습니다. ${M.BROWN}에 노예제 폐지론자 <b>존 브라운</b>은 노예들의 반란을 일으키려고 버지니아의 하퍼스페리에 있는 연방 무기고를 습격했습니다. 그는 교수형을 당했고, 많은 북부 사람들은 그를 순교자라고 불렀으며 남부 사람들은 몸서리쳤습니다.</p>`,
    cam: MAP, lit: 'kansas', look: { kansas: 1 }, scene: 'map',
    fig: "자유주와 노예주, 그리고 캔자스",
  },
  {
    kicker: '8.5', title: "링컨의 당선과 탈퇴", sub: '1860–1861',
    body: `
      <p class="lede">${M.ELECTION}에 공화당의 에이브러햄 링컨이 대통령으로 뽑혔습니다. 그는 남부에서 선거인단 표를 한 표도 얻지 못하고 이겼습니다.</p>
      <p>링컨은 노예제가 있는 곳에서 그것을 끝내지는 않겠지만 퍼지는 것은 막겠다고 약속했습니다. 많은 남부 백인은 노예제와 자신들의 생활 방식이 살아남을 수 없다고 믿었습니다. ${M.SECEDE[0][1]}에 사우스캐롤라이나가 연방에서 나갔음을 선언하며 <b>탈퇴</b>했습니다. ${M.SECEDE[6][1]}에는 ${M.seceded(M.SECEDE[6][2])}개 주가 탈퇴했습니다. 이들은 제퍼슨 데이비스를 대통령으로 하는 <b>아메리카 연합국</b>을 세웠습니다.</p>
      <p>링컨은 탈퇴가 불법이며 연방은 깨질 수 없다고 말했습니다. 전쟁이 시작된 뒤인 1861년 봄에 네 개 주가 더 떠났습니다. 경계에 있던 노예주 네 곳, ${M.BORDER.join(', ')}은 연방에 남았습니다. 탈퇴한 주들이 떠난 순서대로 솟아오르는 것을 보세요.</p>`,
    cam: MAP, lit: 'confederacy', look: { secede: 1 }, scene: 'map',
    fig: "탈퇴, 1860년 12월 – 1861년 6월",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  scales: { text: "자유주와 노예주의 균형. 상원에서는 주마다 표가 두 장이었습니다.", facts: s => { const y = M.balYear(s.c); return [['year', `${Math.floor(y)}`], ['free', `${M.countBy(y, 'F')}`], ['slave', `${M.countBy(y, 'S')}`]]; } },
  free: { text: "노예제가 금지되었거나 끝나 가던 자유주.", facts: s => [['now', `${M.countBy(M.balYear(s.c), 'F')}`], ["1861년에", `${M.countBy(1862, 'F')}`]] },
  slave: { text: "노예제가 합법이던 노예주.", facts: s => [['now', `${M.countBy(M.balYear(s.c), 'S')}`], ["1861년에", `${M.countBy(1862, 'S')}`]] },
  census: { text: "인구 조사별 미국의 노예가 된 사람의 수(백만 명, 반올림).", facts: () => M.ENSLAVED.map(([y, v]) => [`${y}`, `${v} million`]) },
  gin: { text: "일라이 휘트니의 조면기(1793년)는 면화와 노예제를 훨씬 더 큰 이익이 나는 것으로 만들었습니다.", facts: () => [] },
  land: { text: "종이 부조로 만든 북아메리카.", facts: () => [] },
  freestates: { text: "1861년의 자유주.", facts: () => [] },
  slavestates: { text: "연방에 남은 노예주: 경계주.", facts: () => [["경계 주", M.BORDER.join(', ')]] },
  kansas: { text: "자유주 정착민과 노예제 찬성 정착민이 싸운 캔자스. 1861년 1월에 자유주로 들어왔습니다.", facts: () => [["문제가 열린 계기", `캔자스-네브래스카 법, ${M.KN}`]] },
  confederacy: { text: "탈퇴해서 남부 연합을 세운 열한 개 주.", facts: s => [["지금까지 탈퇴한 수", `${M.seceded(M.secYear(s.c))} of ${M.SECEDE.length}`], ['first', `사우스캐롤라이나, ${M.SECEDE[0][1]}`]] },
  line: { text: "루이지애나 매입지에 그은 북위 36°30′의 미주리 타협선.", facts: () => [['drawn', `${M.MISSOURI.year}`], ['repealed', `${M.KN}`]] },
};
