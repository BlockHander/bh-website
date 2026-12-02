// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js. Religious tradition is told as tradition ("according to
// the Hebrew Bible"); dates are historians' and marked "about" where they are approximate.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const yr = M.yr;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const L0 = { abe: 0, king: 0, exile: 0 };

export const PAGES = [
  {
    kicker: "4장", title: "고대 이스라엘과 유대교", sub: "히브리 사람들과 한 분이신 하느님에 대한 믿음",
    body: `
      <p class="lede">이집트와 메소포타미아의 큰 강 유역 사이에는 지중해를 따라 좁은 땅이 놓여 있습니다. 고대에는 이곳을 ${red("가나안")}이라고 불렀습니다.</p>
      <p>이곳에는 작은 민족인 <b>히브리</b> 사람들이 살았고, 이들은 나중에 <b>이스라엘</b> 사람, 그리고 <b>유대</b> 사람이라고 불렸습니다. 이들의 왕국은 크지 않았고 강한 제국이 거듭 이들을 정복했습니다. 그러나 이들의 종교인 <b>유대교</b>, 곧 한 분이신 하느님을 섬기는 믿음은 약 3,000년 동안 이어졌습니다. 유대교는 다른 두 세계 종교인 기독교와 이슬람교에 영향을 주었습니다.</p>
      <p>우리가 아는 것의 많은 부분은 유대교의 성스러운 책인 <b>히브리 성경</b>에서 나옵니다. 이 장은 성경이 전하는 대로 그 이야기를 들려주고, 역사학자와 고고학자가 연대를 매긴 대로 역사를 들려줍니다.</p>`,
    cam: { target: camAt('map', 38, 32), az: 0, el: 62, dist: 62 }, lit: 'canaan', look: L0, scene: 'map',
    fig: "두 강 유역 사이의 가나안",
  },
  {
    kicker: '4.1', title: "아브라함과 히브리 사람들", sub: "여정과 약속",
    body: `
      <p class="lede">히브리 성경에 따르면 히브리 사람들의 이야기는 메소포타미아의 도시 우르에서 온 목동 <b>아브라함</b>에서 시작합니다.</p>
      <ul class="rules">
        <li>창세기는 하느님이 아브라함에게 고향을 떠나 새로운 땅, ${red("가나안")}(으)로 가라고 말씀하셨다고 합니다. 아브라함은 가족과 양 떼를 데리고 먼저 북쪽의 하란으로, 그다음 남쪽으로 갔습니다.</li>
        <li>하느님은 아브라함과 <b>계약</b>, 곧 지켜야 할 약속을 맺으셨습니다. 아브라함과 그 자손이 하느님께 충실하면 하느님은 그들에게 그 땅을 주고 큰 민족이 되게 하신다는 것이었습니다.</li>
        <li>아브라함의 손자 야곱은 <b>이스라엘</b>이라고도 불렸습니다. 성경은 그의 열두 아들이 이스라엘 열두 지파의 시조가 되었다고 말합니다.</li>
      </ul>
      <p>성경 밖에서는 아브라함의 기록이 발견되지 않았으므로 역사학자들은 그의 연대를 정할 수 없습니다. 전승은 그를 약 4,000년 전 사람으로 봅니다. “이스라엘”이라는 민족을 가장 오래전에 언급한 것은 ${yr(M.STELE)}년경 이집트 돌비석인 메르넵타 석비입니다.</p>`,
    cam: { target: camAt('map', 40.5, 33.5), az: 0, el: 62, dist: 50 }, lit: 'abraham', look: { ...L0, abe: 1 }, scene: 'map',
    fig: "창세기가 전하는 아브라함의 여정",
  },
  {
    kicker: '4.2', title: "모세와 십계명", sub: "이집트에서 나온 출애굽",
    body: `
      <p class="lede">히브리 성경은 기근이 든 때에 야곱의 가족이 이집트로 옮겨 갔다고 말합니다. 나중에 이스라엘 사람들은 그곳에서 노예가 되었습니다.</p>
      <ul class="rules">
        <li>출애굽기는 하느님이 <b>모세</b>를 뽑아 이들을 이집트에서 이끌어 내게 하신 이야기를 들려줍니다. 자유를 향한 이 여정을 <b>출애굽</b>이라고 합니다. 유대인은 해마다 봄 <b>유월절</b> 축제에서 이를 기억합니다.</li>
        <li>성경은 가는 길에 시내산에서 하느님이 모세에게 돌판 두 개에 새긴 <b>십계명</b>을 주셨다고 말합니다. 이스라엘 사람들은 가나안에 닿기 전 40년 동안 사막을 떠돌았습니다.</li>
      </ul>
      <p>그림은 이를 줄여서 보여 줍니다. 앞의 계명들은 하느님께 대한 의무이고, 나머지는 다른 사람을 대하는 방법입니다. (유대교와 기독교 전통은 번호를 조금 다르게 매깁니다.) 고고학자들은 출애굽의 직접적인 증거를 찾지 못했고 역사학자들은 이야기 가운데 얼마나 일어났는지 논쟁하지만, 이 이야기는 유대교 신앙의 중심에 있습니다.</p>`,
    cam: { target: [ST.tab, 2.2, 0], az: 0, el: 12, dist: 21 }, lit: 'law', look: L0, scene: 'tab',
    fig: "두 돌판",
  },
  {
    kicker: '4.3', title: "한 분이신 하느님과 토라", sub: "유대교의 믿음",
    body: `
      <p class="lede">대부분의 고대 민족은 많은 신을 섬겼습니다. 이스라엘 사람들은 오직 한 분만 섬기게 되었습니다. 한 분의 하느님을 믿는 것을 <b>일신교</b>라고 합니다.</p>
      <ul class="rules">
        <li>유대인은 하느님이 전능하시고, 어디에나 계시며, 사람들이 어떻게 행동하는지 마음에 두신다고 믿습니다. 하느님은 볼 수 없으므로 유대교는 우상을 만드는 것을 금지합니다.</li>
        <li>모세의 다섯 권의 책인 <b>토라</b>에는 유대교의 법과 초기 역사가 담겨 있습니다. 토라의 책은 ${M.BOOKS.join(', ')}입니다. 토라는 손으로 두루마리에 쓰며, 기도하고 공부하는 집인 <b>회당(시너고그)</b>에서 소리 내어 읽습니다.</li>
        <li>토라는 히브리 성경인 <b>타나크</b>의 세 부분 가운데 첫째입니다.</li>
      </ul>
      ${rows(['part', "담고 있는 것"], M.TANAKH)}
      <p>유대교는 <b>정의</b>와 <b>올바름</b>을 가르칩니다. 다른 사람을 공정하게 대하고, 가난한 사람과 나그네를 돕고, 일곱째 날인 <b>안식일</b>에 쉬라는 것입니다. 이사야와 예레미야 같은 예언자들은 이 법을 어기는 통치자들에게 경고했습니다.</p>`,
    cam: { target: [ST.scroll + 1, 1.6, 0], az: 0, el: 14, dist: 27 }, lit: 'book', look: L0, scene: 'scroll',
    fig: "토라 두루마리",
  },
  {
    kicker: '4.4', title: "이스라엘 왕국과 유다 왕국", sub: "다윗, 솔로몬, 둘로 갈라진 왕국",
    body: `
      <p class="lede">성경은 열두 지파가 적에 맞서 자신들을 하나로 묶어 줄 왕을 요구했다고 말합니다. 첫 왕은 사울이었습니다. 다음 왕 <b>다윗</b>은 ${yr(M.DAVID)}년경 <b>예루살렘</b>을 수도로 삼았습니다.</p>
      <ul class="rules">
        <li>지혜로 이름난 다윗의 아들 <b>솔로몬</b>은 ${yr(M.SOLOMON)}년경 예루살렘에 이스라엘 사람들의 예배 중심인 첫 큰 <b>성전</b>을 지었습니다.</li>
        <li>솔로몬이 죽은 ${yr(M.SPLIT)}년경 이후 왕국은 둘로 갈라졌습니다. 북쪽의 ${blue("이스라엘")}은(는) 사마리아를 수도로 삼았고, 남쪽의 ${red("유다")}은(는) 예루살렘을 수도로 삼았습니다. “유대인”이라는 이름은 유다에서 왔습니다.</li>
        <li>${yr(M.ASSYRIA)}년경 아시리아 제국이 이스라엘을 정복하고 많은 사람을 끌고 갔습니다. 이들은 “잃어버린 열 지파”로 기억됩니다.</li>
      </ul>
      <p>역사학자와 고고학자들은 다윗과 솔로몬의 왕국이 실제로 얼마나 크고 부유했는지를 두고 지금도 논쟁합니다. 이들의 연대는 대부분 성경에서 나왔고, 이집트, 아시리아, 바빌론의 기록과 맞추어 확인한 것입니다.</p>`,
    cam: { target: camAt('map', 36.2, 32), az: 0, el: 62, dist: 36 }, lit: 'judah', look: { ...L0, king: 1 }, scene: 'king',
    fig: "하나의 왕국이 둘이 되다",
  },
  {
    kicker: '4.5', title: "유배와 귀환", sub: "바빌론과 제2성전",
    body: `
      <p class="lede">유다는 이스라엘보다 한 세기 넘게 더 이어졌습니다. 그러다 바빌로니아 사람들이 왔습니다.</p>
      <ul class="rules">
        <li>${yr(M.EXILE.fall)}년에 바빌로니아 왕 네부카드네자르 2세는 예루살렘과 성전을 무너뜨리고 수천 명의 유다 사람을 바빌론으로 끌고 갔습니다. 이것이 <b>바빌론 유배</b>입니다.</li>
        <li>고향에서 멀리 떨어지고 성전도 없는 유배자들은 모여서 기도하고, 법을 공부하고, 안식일을 지키며 신앙을 이어 갔습니다. 유대교는 어디서든 실천할 수 있는 종교가 되었습니다.</li>
        <li>${yr(M.EXILE.cyrus)}년에 페르시아 왕 <b>키루스 대왕</b>이 바빌론을 정복하고 유배자들을 고향으로 돌려보냈습니다. 많은 사람이 돌아와 ${yr(M.EXILE.temple2)}년경 완공된 <b>제2성전</b>을 지었습니다.</li>
      </ul>
      <p>모두가 돌아간 것은 아닙니다. 많은 유대인은 바빌론에 남았고, 그곳의 큰 공동체는 이후 2,500년 동안 이어졌습니다.</p>`,
    cam: { target: camAt('map', 40, 33.5), az: 0, el: 62, dist: 50 }, lit: 'exile', look: { ...L0, exile: 1 }, scene: 'exile',
    fig: "바빌론으로, 그리고 다시 돌아오다",
  },
  {
    kicker: '4.6', title: "디아스포라", sub: "고향에서 멀리 떨어진 유대인 공동체",
    body: `
      <p class="lede">로마 시대에 유대인은 지중해 둘레와 동쪽의 도시들에 살았습니다. 고향 밖에 사는 유대인을 그리스어로 “흩어짐”이라는 뜻의 <b>디아스포라</b>라고 합니다.</p>
      <ul class="rules">
        <li>유대아는 로마의 지배 아래 들어갔습니다. 66년(CE)에 유대인들이 반란을 일으켰습니다. ${M.TEMPLE_FALL}년(CE)에 로마는 예루살렘을 차지하고 제2성전을 무너뜨렸습니다. 성전은 다시 세워진 적이 없습니다.</li>
        <li>또 한 번의 반란이 실패한 뒤(${M.BAR_KOKHBA[0]}–${M.BAR_KOKHBA[1]}년 CE), 로마는 유대인이 예루살렘에 들어오지 못하게 막았고 더 많은 유대인이 그 땅을 떠났습니다.</li>
        <li>성전이 없어지자 유대인의 삶은 회당, 가족, 유대 율법 학자인 <b>랍비</b>들의 가르침을 중심으로 이루어졌습니다. 이들의 토론은 <b>탈무드</b>에 기록되었습니다.</li>
      </ul>
      <p>어디에 살든 유대인 공동체는 거의 2,000년 동안 믿음과 율법, 기도에 쓰는 히브리어를 지켰습니다.</p>`,
    cam: { target: camAt('dias', 24, 37), az: 0, el: 62, dist: 80 }, lit: 'diaspora', look: L0, scene: 'dias',
    fig: "디아스포라",
  },
  {
    kicker: '4.7', title: "유대교의 영향", sub: "기독교, 이슬람교, 그리고 세계에 미친",
    body: `
      <p class="lede">유대교는 아브라함의 한 분이신 신을 섬기는 세 종교 가운데 가장 오래되었습니다. 나머지 두 종교는 여기에서 자라났습니다.</p>
      ${rows(['faith', 'began', "유대교와의 관계"], M.FAITHS.map(f => [f.name, f.name === 'Judaism' ? "3,000년도 더 전" : `about ${yr(f.from)}`, f.what]))}
      <ul class="rules">
        <li><b>그리스도교</b>는 유대인 사이에서 시작되었습니다. 예수는 유대인 스승이었고 첫 추종자들도 유대인이었습니다. 그리스도교인은 히브리 성경을 자신들 성경의 <b>구약</b>으로 간직합니다.</li>
        <li><b>이슬람</b>은 아브라함, 모세와 다른 히브리 예언자들이 한 분이신 신의 사자였다고 가르치며, 꾸란은 그들의 이야기를 많이 전합니다.</li>
        <li>모든 사람에게 가치가 있다는 것, 법은 왕에게도 적용된다는 것, 주마다 쉬는 날이 있다는 것 같은 히브리 성경의 생각은 세계 많은 곳의 법과 믿음을 빚었습니다.</li>
      </ul>`,
    cam: { target: [ST.roots, 0, -1.8], az: 0, el: 40, dist: 46 }, lit: 'judaism', look: L0, scene: 'roots',
    fig: "하나의 뿌리에서 나온 세 믿음",
  },
];

export const PLATES = {
  land: { text: "서남아시아와 이집트: 서쪽의 나일강, 동쪽의 티그리스강과 유프라테스강, 그 사이의 아라비아 사막.", facts: () => [] },
  rivers: { text: "나일강, 그리고 유프라테스강과 티그리스강: 가나안의 양쪽에 있는 최초 문명의 강 유역.", facts: () => [] },
  canaan: { text: "가나안: 요르단강과 지중해 사이의 땅. 이집트와 메소포타미아의 교차로에 있습니다.", facts: () => [] },
  kingdom: { text: "성경이 묘사한 사울, 다윗, 솔로몬의 통일 왕국(윤곽을 단순화함).", facts: () => [["다비드", `about ${yr(M.DAVID)}`], ["제1성전", `about ${yr(M.SOLOMON)}`]] },
  israel: { text: "갈라진 뒤 북쪽의 이스라엘 왕국.", facts: s => [['capital', "사마리아"], ['now', M.kingStage(M.kingYear(s.c))], ["아시리아에 멸망함", `about ${yr(M.ASSYRIA)}`]] },
  judah: { text: "남쪽의 유다 왕국. 예루살렘과 성전이 있었습니다.", facts: s => [['capital', "예루살렘"], ['year', `about ${yr(Math.round(M.kingYear(s.c) / 10) * 10)}`], ["바빌론에 멸망함", yr(M.EXILE.fall)]] },
  abraham: { text: "창세기가 전하는 우르에서 가나안까지의 아브라함의 여정. 역사학자들은 성경 밖에서 이를 보여 주는 기록이 없습니다.", facts: () => [['from', "메소포타미아의 우르"], ["경유지", "하란"], ['to', "가나안"]] },
  exile: { text: "유배의 길: 예루살렘에서 비옥한 초승달 지대를 따라 사막을 돌아 바빌론까지.", facts: s => { const y = M.exYear(s.c); return [['year', `about ${yr(Math.round(y))}`], ['now', M.exStage(y)]]; } },
  places: { text: "이야기와 역사 속의 장소들.", facts: () => [["우르", "창세기에 따른 아브라함의 고향 도시"], ["예루살렘", "다윗과 유다의 수도"], ["사마리아", "이스라엘의 수도"], ["바빌론", "유배자들이 끌려간 곳"], ["니네베", "아시리아의 수도"]] },
  sinai: { text: "시내산: 성경은 모세가 계명을 받은 곳이라고 말합니다. 정확히 어디였는지는 알려지지 않았습니다.", facts: () => [] },
  tablets: { text: "돌판 두 개에 새긴 십계명.", facts: () => M.TEN.map((t, i) => [`${i + 1}`, t]) },
  law: { text: "지금 읽는 계명.", facts: s => [['number', `${M.tabStep(s.c) + 1} of ${M.TEN.length}`], ['commandment', M.TEN[M.tabStep(s.c)]]] },
  scroll: { text: "토라 두루마리: 양피지에 히브리어로 손으로 쓴 모세의 다섯 권의 책.", facts: () => M.BOOKS.map((b, i) => [`book ${i + 1}`, b]) },
  book: { text: "두루마리가 펼쳐진 책.", facts: s => [['book', M.BOOKS[M.bookAt(s.c)]]] },
  tanakh: { text: "히브리 성경, 타나크: 이름은 세 부분의 첫 글자를 따서 만들었습니다.", facts: () => M.TANAKH },
  diasland: { text: "로마 아래의 지중해 세계.", facts: () => [] },
  jerusalem: { text: "예루살렘: 로마가 무너뜨릴 때까지 제2성전이 서 있던 곳.", facts: () => [["성전이 무너짐", `${M.TEMPLE_FALL} CE`], ["반란이 진압됨", `${M.BAR_KOKHBA[1]} CE`]] },
  diaspora: { text: "디아스포라: 고향 밖에 사는 유대인. 그리스어로 “흩어짐”이라는 뜻.", facts: () => [] },
  communities: { text: "로마 시대와 그 이후의 유대인 공동체 몇 곳.", facts: () => M.COMMUNITIES.map(([n]) => [n, '']) },
  timeline: { text: "아브라함의 한 분이신 하느님을 믿는 세 종교를 하나의 연표에 나타냄.", facts: s => [['year', yr(Math.round(M.rootsYear(s.c) / 10) * 10)]] },
  judaism: { text: "유대교: 셋 가운데 가장 오래됨.", facts: () => [['begins', "3,000년도 더 전"]] },
  daughters: { text: "기독교와 이슬람교는 둘 다 유대교의 유일신 신앙에서 자라났습니다.", facts: () => M.FAITHS.slice(1).map(f => [f.name, `대략 ${yr(f.from)}부터`]) },
};
