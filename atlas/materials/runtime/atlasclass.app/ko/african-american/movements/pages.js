// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js. Sources: the AP African American Studies CED
// (effective Fall 2024), Unit 4, for content and framing; quotations are public domain (US government works) with a URL,
// or a single short line from a later work, attributed.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const law = s => M.LAW.find(e => e.short === s).y;
const org = k => M.BIG4.find(o => o.key === k);
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const miss = M.REG.find(r => r.st === 'Miss.');
const ratio = Math.round(M.WEALTH.white / M.WEALTH.black);

export const PAGES = [
  {
    kicker: '4.1–4.2', title: "네그리튀드, 네그리스모, 디아스포라 연대", sub: "흑인 자유 운동이 세계로 나아가다",
    body: `
      <p class="lede">제2차 세계대전 전후 수십 년 동안, 대서양 양안의 아프리카계 작가, 예술가, 활동가들은 국내의 인종차별과 해외의 식민주의가 하나의 체제이며 아프리카 디아스포라의 사람들이 함께 맞서야 한다고 주장했다.</p>
      <p><b>네그리튀드</b>(프랑스어로 “흑인임”)는 1930년대부터 1950년대까지 이어진 정치, 문화, 문학 운동으로, 카리브해와 아프리카 출신의 프랑스어권 작가들이 파리에서 시작했다. 마르티니크의 <b>에메 세제르</b>와 세네갈의 <b>레오폴 상고르</b>가 대표적이다. 이들은 식민주의와, 식민지 사람들이 유럽 문화에 동화하라는 압박에 항의했다. 같은 시기 스페인어권 카리브해에서는 <b>네그리스모</b>가 일어나 라틴아메리카의 음악, 민속, 문학, 예술에 아프리카가 기여한 바를 기렸다. 쿠바 시인 <b>니콜라스 기옌</b>과 아프리카계 쿠바 화가 <b>위프레도 람</b>이 가장 잘 알려진 인물이다. 람의 <i>The Jungle</i>(1943)은 서아프리카와 중앙아프리카의 가면 같은 얼굴들을 사탕수수밭에 배치한다.</p>
      <p>두 운동 모두 할렘 르네상스의 <b>뉴 니그로</b> 운동에서 영향을 받았고, 이 셋은 서로를 강화했다. 파리는 아프리카계 미국인 공연자, 참전 군인, 작가들이 아프리카인, 카리브해 사람들과 만나는 중심지였다. <b>랭스턴 휴스</b>는 프랑스어와 스페인어 시인들을 번역해 두 운동을 이었다. <b>루아 메일루 존스</b>는 그곳에서 <i>Les Fétiches</i>(1938)를 그렸다. 서로 다른 아프리카 공동체의 가면 다섯 개가 조상에게서 이어받은 유산의 힘과 보호를 전한다. 이 운동들은 문화적 자부심과 정치적 해방이라는 목표를 공유했지만, 흑인임이나 아프리카와의 관계를 늘 같은 방식으로 상상한 것은 아니었다.</p>
      <p><i>Discourse on Colonialism</i>(${M.DISCOURSE})에서 세제르는 식민주의가 식민지 사람들을 문명화했다는 주장을 거부했다. 그와 다른 이들은 인종 이데올로기가 식민지 착취, 폭력, 강제 노동을 정당화했다고 주장했다. NAACP의 <i>The Crisis</i> 문예 편집자였던 <b>제시 레드먼 파우셋</b> 같은 아프리카계 미국인들은 인종차별과 식민주의를 아프리카계 사람들의 인간성을 부정하는 서로 이어진 방식이라고 비판했다.</p>
      <p><b>흑인 자유 운동</b>(1940년대 중반부터 1970년대)에는 짐 크로 법을 끝낸 <b>민권운동</b>과 흑인의 의식과 자부심을 높인 <b>블랙 파워 운동</b>이 모두 포함된다. 이 운동은 국경을 넘나들었다. <b>가나</b>가 ${M.GHANA} 영국으로부터 독립을 얻었을 때, 마틴 루서 킹 주니어, 맬컴 엑스, 마야 앤절로, 파울리 머리, 현대 범아프리카주의의 아버지 W.E.B. 듀보이스가 모두 방문했다. 독립 기념식에서 킹은 리처드 닉슨 부통령에게 앨라배마로 오라고 말했다. “where we are seeking the same kind of freedom the Gold Coast is celebrating”라는 이유였다. 1960년에는 조 루이스가 흑인 대표단과 함께 아바나를 방문해, 짐 크로를 피하려는 아프리카계 미국인 관광객에게 쿠바를 홍보했다. 1963년에는 앤절로, 줄리언 메이필드 등이 아크라의 미국 대사관 앞에서 워싱턴 행진을 지지하고 아파르트헤이트에 반대하는 청원을 했다. <b>${M.YEAR_OF_AFRICA}</b>는 “Year of Africa”(아프리카의 해)였다. 아프리카 ${M.yearOfAfrica().length}개국이 독립을 선언했다.</p>
      <p>그림은 ${M.WORLD.from}부터 ${M.WORLD.to}까지를 보여 준다. ${red('red')}은 아프리카와 카리브해 국가들이 유럽의 지배에서 독립하면서 퍼져 나가는 모습이고, ${blue('blue')}은 미국이며, 회색은 오래전에 자유를 얻은 흑인 국가들(아이티, 라이베리아, 에티오피아)이다. 작가와 활동가들이 오간 길을 따라 디아스포라의 거점들이 호선으로 이어진다.</p>
      <table class="data">
        <tr><th>주제</th><th></th></tr>
        <tr><td>4.1–4.2</td><td>네그리튀드와 네그리스모, 반식민주의와 흑인 정치 사상</td></tr>
        <tr><td>4.3</td><td>제2차 세계대전: 더블 V 캠페인과 제대군인원호법</td></tr>
        <tr><td>4.4–4.5</td><td>인종 분리, 브라운 대 교육위원회, 레드라이닝</td></tr>
        <tr><td>4.6–4.8</td><td>민권 단체, 여성의 리더십, 예술과 자유</td></tr>
        <tr><td>4.9–4.14</td><td>블랙 파워, 블랙 아츠, 블랙 팬서, 블랙 이즈 뷰티풀, 흑인 페미니즘</td></tr>
        <tr><td>4.15–4.21</td><td>부와 대표성, 다양성, 음악, 스크린, 스포츠, 과학, 아프로퓨처리즘</td></tr>
      </table>
      <p>4단원은 AP 시험의 약 20–25%를 차지한다.</p>`,
    cam: { target: [ST.world - 0.5, 0, 0.8], az: 0, el: 66, dist: 78 }, lit: 'independence', look: {}, scene: 'world',
    fig: "탈식민화와 디아스포라, 1930–1990",
  },
  {
    kicker: '4.3', title: "더블 V 캠페인과 제대군인원호법", sub: "해외에서의 승리, 그리고 국내에서의 승리",
    body: `
      <p class="lede">미국이 제2차 세계대전에 참전했을 때 군대는 여전히 인종이 분리되어 있었지만, 이백만 명이 넘는 아프리카계 미국인이 징집 등록을 하거나 입대해 군의 모든 부문에서 복무했다.</p>
      <p>앨라배마주 터스키기에서 훈련받은 <b>터스키기 에어맨</b>은 미군 최초의 아프리카계 미국인 조종사였다. 이들은 육군 항공대 소속으로 북아프리카와 유럽에서 비행했고, 항공기의 도색 때문에 “Red Tails”로 불렸다. 메리 매클라우드 베순과 엘리너 루스벨트는 여군 부대에 흑인 여성의 자리를 마련하라고 압박했다. 찰리티 애덤스 소령이 이끈 ${M.WAR.bn6888}명의 여성으로 이루어진 <b>제6888 중앙우편지휘대대</b>는 유럽에 있는 미군을 위한 밀린 우편물을 분류했다.</p>
      <p><b>더블 V.</b> ${M.WAR.letter} 위치타의 구내식당 노동자 제임스 G. 톰프슨은 대표적인 흑인 신문 <i>Pittsburgh Courier</i>에 “Should I Sacrifice to Live ‘Half-American’?”이라는 제목으로 편지를 썼다. 그는 해외의 파시즘과 국내의 짐 크로에 대한 <b>이중 승리</b>를 제안했다. <i>Courier</i>는 이를 전국적인 캠페인으로 만들어, 지면에 더블 V 상징을 싣고 배지와 포스터를 만들었다. 흑인 참전 군인들은 인종 분리에 맞서 싸우려고 돌아왔고, 군복을 입었다는 이유로 공격받은 이들도 있었다.</p>
      <p><b>제대군인원호법</b>(${M.WAR.giBill})은 인종 중립적인 문구로 쓰였다. 흑인 참전 군인 ${M.WAR.veterans}백만 명을 포함해 모든 참전 군인에게 대학 등록금, 저리 주택담보대출, 사업 자금 대출을 제공했다. 그러나 이 법은 짐 크로의 영향 아래 있던 주 기관, 대학, 은행이 지역에서 집행했다. 많은 흑인 참전 군인은 혜택을 덜 받거나 전혀 받지 못했다. 거부, 협박, 정원이 너무 적은 인종 분리 대학, 더 높은 불명예 제대 비율이 모두 한몫했다. ${M.LOANS.year}에 ${M.LOANS.cities}개 미시시피 도시에서 보훈청이 보증한 주택, 사업, 농장 대출 ${n(M.LOANS.total)}건 가운데 <b>${M.LOANS.black}</b>건만 흑인 참전 군인에게 돌아갔다(<i>Ebony</i> 조사, 역사가 아이라 카츠넬슨이 인용). 전쟁 뒤 백인 중산층을 만든 이 법은 인종 간 부의 격차를 벌렸다.</p>
      <p>그림은 이 대출 하나하나를 정육면체 하나로 나타내며, ${red("붉은 정육면체 두 개")}은 따로 떨어져 서 있다. 그 옆에는 더블 V가 서 있는데, ${blue('blue')}은 해외에서의 승리를, ${red('red')}은 국내에서의 승리를 뜻하고, 꼬리가 붉은 훈련기가 머리 위를 돈다.</p>`,
    cam: { target: [ST.war + 0.1, 2.7, 0], az: 0, el: 10, dist: 36 }, lit: 'black', look: {}, scene: 'war',
    fig: "미시시피의 VA 대출, 1947년",
  },
  {
    kicker: '4.4', title: "인종 분리와 민권운동의 기원", sub: "“separate but equal”에서 브라운 판결까지",
    body: `
      <p class="lede">Through the mid-twentieth century African Americans in the South and the North faced discrimination, violence and segregation in schools, housing, transportation and voting. The Civil Rights movement grew from the need to end segregation and to win federal protection for the rights promised by the Reconstruction Amendments and the Civil Rights Act of 1875.</p>
      <p>In <b>Plessy v. Ferguson</b> (${M.PLESSY}) the Supreme Court had upheld state segregation laws as long as facilities were “separate but equal.” They were never equal. The NAACP’s lawyers, led by Charles Hamilton Houston and then <b>Thurgood Marshall</b>, attacked the doctrine case by case, first in graduate and law schools (<i>Gaines</i>, ${law("Gaines")}; <i>Sweatt v. Painter</i>, ${law("Sweatt v. Painter")}), then in public schools. Five cases from Kansas, South Carolina, Virginia, Delaware and the District of Columbia were decided together as <b>Brown v. Board of Education</b>.</p>
      <p>On 17 May ${M.BROWN_Y} a unanimous Court held that state-sanctioned school segregation violated the Fourteenth Amendment’s equal protection clause: “Separate educational facilities are inherently unequal.” It cited social science, including the <b>doll test</b> of the psychologists <b>Mamie and Kenneth Clark</b>, in which many Black children preferred a white doll to a Black one: evidence of segregation’s harm to children’s self-esteem. Gordon Parks photographed the test in Harlem in ${law("인형 실험")}.</p>
      <!-- Brown v. Board of Education, 347 U.S. 483 (1954), opinion of the Court (public domain): https://www.archives.gov/milestone-documents/brown-v-board-of-education -->
      <p><b>Resistance.</b> Integration came slowly and against fierce opposition. In ${law("남부 선언")} 101 Southern members of Congress signed the Southern Manifesto against the decision. Some states cut funds to integrated schools while supporting white ones; some white families moved to suburbs or private academies; police were sometimes used to block integration, and Prince Edward County, Virginia, closed its public schools from ${law("폐쇄된 학교들")} to 1964 rather than integrate. Many Black teachers in the South lost their jobs as schools merged. <b>De facto segregation</b>, by neighborhood rather than law, persisted.</p>
      <p>Students carried the decision into the schools: the <b>Little Rock Nine</b> at Central High School (${law('Little Rock Nine')}), escorted by federal troops after Arkansas’s governor called out the National Guard to keep them out; six-year-old <b>Ruby Bridges</b> in New Orleans (${law("Ruby Bridges")}); James Meredith at the University of Mississippi (1962).</p>
      <p>The figure is the strip from ${M.BROWN.from} to ${M.BROWN.to}: ${red('red')} pins above it mark the fight against segregation, ${blue('blue')} pins below it segregation and resistance to integration. Behind it, from 1957, nine students walk from one school to the other.</p>`,
    cam: { target: [ST.brown, 1.0, -1.2], az: 0, el: 16, dist: 50 }, lit: 'timeline', look: {}, scene: 'brown',
    fig: "플레시에서 민권법까지",
  },
  {
    kicker: '4.5', title: "레드라이닝과 주택 차별", sub: "부를 쌓을 수 있던 곳과 그럴 수 없던 곳",
    body: `
      <p class="lede">대부분의 미국 가정에서 집은 다음 세대에 물려주는 부의 주된 저장소다. 20세기 내내 아프리카계 미국인은 집값이 오르는 곳에서 집을 사지 못하도록 막혔고, 그때 벌어진 격차가 지금도 흑인의 부를 좌우한다.</p>
      <p>${M.HOLC.maps} 사이에 연방 <b>주택소유자대부공사</b>(HOLC)는 200개가 넘는 도시의 동네를 대출 위험도에 따라 등급을 매겼다. A등급은 초록색(“Best”), B는 파란색(“Still Desirable”), C는 노란색(“Definitely Declining”), D는 빨간색(“Hazardous”)이었다. 감정인들은 흑인 주민이 산다는 이유로 동네를 으레 빨간색으로 표시했다. 필라델피아와 캠던의 1937년 지도는 CED에 실린 사례 중 하나다. <b>연방주택청</b>의 <i>Underwriting Manual</i>(${M.HOLC.fhaManual})은 인종 제한 약정과 인종 분리 동네를 선호했다. <b>레드라이닝</b>, 곧 어떤 지역의 흑인과 다른 유색인에게 “위험하다”는 구실로 주택담보대출을 내주지 않는 관행은 20세기 중반에 절정에 달했다.</p>
      <p>그 영향은 겹겹이 쌓였다. 대출이 없으면 레드라이닝 지역의 집은 공정한 조건으로 사거나 팔거나 수리할 수 없었고, 집값은 뒤처졌다. 흑인 동네는 대중교통, 깨끗한 물과 공기, 공원, 건강한 식품, 의료가 부족한 경우가 많아 인종별 건강 격차가 깊어졌다. 교통이 제 구실을 하지 못하는 곳에서 아프리카계 미국인은 <b>지트니</b>(택시처럼 운행하는 소형 버스)를 운행하고 자신들의 버스 회사를 세웠다. 자원이 풍부한 백인 동네로 이사한 흑인 가정은 때로 폭도의 공격을 받았다.</p>
      <p>NAACP는 법원과 의회에서 주택 차별에 맞서 싸웠고, ${M.HOLC.fairHousing}의 <b>공정주택법</b>은 주택 매매와 임대에서의 차별을 금지했다. 랭스턴 휴스의 시 “Harlem”에서 제목을 따온 로레인 핸스베리의 희곡 <b>A Raisin in the Sun</b>(${M.HOLC.raisin})은 백인 동네에 집을 산 시카고의 한 흑인 가족을 따라가는데, 이들에게 이사 오지 말라며 돈을 제시한다.</p>
      <p>그림은 HOLC가 등급을 매긴 방식 그대로 등급을 매긴 도식적인 도시다. ${blue('blue')} A와 B 구획은 가장자리에, 회색 C 구획이 그 안쪽에, ${red('red')} D 구획은 강과 철도 옆 오래된 중심부에 있다. 주택담보대출은 파란 구획에만 내려오고, 집값도 그곳에서만 오른다.</p>`,
    cam: { target: [ST.city, 0.4, 0.3], az: 22, el: 42, dist: 30 }, lit: 'gradeD', look: {}, scene: 'city',
    fig: "대출 위험도로 등급이 매겨진 도시",
  },
  {
    kicker: '4.6', title: "주요 민권 단체", sub: "빅 포와 비폭력 직접행동",
    body: `
      <p class="lede">민권운동은 배경과 견해가 다른 아프리카계 미국인들을 인종차별과 불평등을 끝낸다는 공동의 목표로 묶었다. 이 운동은 “빅 포”라 불린 전국 단체 네 곳이 이끌었고, 지역 지부를 통해 전국 운동을 수천 개의 지역 캠페인으로 바꿔 냈다.</p>
      <table class="data">
        <tr><th>단체</th><th>창립</th><th>알려진 일</th></tr>
        <tr><td>전미유색인지위향상협회 (NAACP)</td><td>${org('naacp').y}</td><td>${org('naacp').how}; 지부 서기였던 로자 파크스가 몽고메리 버스 보이콧(1955년)을 여는 데 힘을 보탰다</td></tr>
        <tr><td>인종평등회의 (CORE)</td><td>${org('core').y}, 시카고</td><td>${org('core').how}</td></tr>
        <tr><td>남부기독교지도자회의 (SCLC)</td><td>${org('sclc').y}</td><td>${org('sclc').how}</td></tr>
        <tr><td>학생비폭력조정위원회 (SNCC)</td><td>${org('sncc').y}</td><td>${org('sncc').how}</td></tr>
      </table>
      <p>이들은 <b>비폭력적이고 직접적이며 인종을 가리지 않는</b> 방법을 공유했다. 행진, 연좌 농성, 소송, 경제적 보이콧, 대중 매체의 활용이 그것이다. “Nonviolence and Racial Justice”(1957년)에서 킹은 비폭력 저항이 기독교 원칙과 마하트마 간디의 본보기에서 나왔다고 설명했다. 비폭력 시위는 흔히 폭력으로 맞닥뜨렸고, 이는 때로 무장 자위라는 대응을 낳았다.</p>
      <p><b>캠페인.</b> <b>버밍햄 어린이 십자군</b>(1963년)의 참가자 중에는 일자리나 집을 잃을 일이 없는 어린이들이 있었다. 경찰이 이들에게 개를 풀고 소방 호스로 물을 뿜는 모습이 방송되어 미국인과 세계를 충격에 빠뜨렸다. A. 필립 랜돌프, <b>베이어드 러스틴</b>(일부 지도자가 밀어내려 한, 공개적으로 동성애자였던 고문), 민권, 종교, 노동 단체의 연합이 조직한 <b>일자리와 자유를 위한 워싱턴 행진</b>(1963년)에는 ${n(M.MARCH.crowd)}명이 넘는 사람이 모였다. 킹은 “I Have a Dream” 연설을 했고, SNCC의 존 루이스는 인종 폭력으로부터의 보호를 요구했다. <b>프리덤 서머</b>(1964년)는 흑인 주민이 유권자 등록과 투표를 준비하도록 미시시피에 ${M.FREEDOM_SCHOOLS}개의 프리덤 스쿨을 세웠다. 젊은 활동가 세 명(한 명은 아프리카계 미국인, 두 명은 유대계)이 살해된 사건은 운동과 미시시피 자유민주당의 창당에 불을 붙였다.</p>
      <p><b>법.</b> <b>1964년 민권법</b>은 공공시설에서의 법적 인종 분리를 끝냈고 인종, 피부색, 종교, 성별, 출신 국가를 이유로 한 차별을 금지했다. 셀마에서의 행진 뒤 통과된 <b>${M.VRA} 투표권법</b>은 문해력 시험 같은 차별적 장벽을 불법으로 하고 유권자 등록을 위해 연방 심사관을 보냈다. 미시시피에서 흑인 유권자 등록률은 2년 만에 ${miss.before}%에서 ${miss.after}%로 올랐다.</p>
      <p>그림은 ${M.ORGS.from}부터 ${M.ORGS.to}까지의 운동이다. ${blue('blue')} 막대는 네 단체의 활동 연도를, 핀은 캠페인을 나타내며, 그 뒤에는 남부 7개 주의 흑인 유권자 등록률이 있다. 1965년 3월은 회색, 1967년은 ${red('red')}이다(미국 민권위원회).</p>`,
    cam: { target: [ST.orgs + 0.6, 2.2, -1.0], az: 0, el: 20, dist: 48 }, lit: 'after', look: {}, scene: 'orgs',
    fig: "빅 포와 투표권법",
  },
  {
    kicker: '4.7', title: "흑인 여성의 리더십과 풀뿌리 조직 활동", sub: "집단 중심 지도자, 지역의 힘",
    body: `<p class="lede">흑인 여성은 민권운동의 핵심 지도자였지만, 운동 단체 안에서 성차별을 겪는 일이 잦았다. 흑인 여성 활동가들의 오랜 전통 위에서, 엘라 베이커와 패니 루 헤이머 같은 지도자들은 운동이 인종 차별과 성차별 모두에 맞서야 한다고 주장했다.</p>
      <p>“민권운동의 어머니”인 <b>엘라 베이커</b>는 NAACP와 SCLC에서 일했고 ${M.WOMEN.snccFounded} 학생들이 SNCC를 세우도록 도왔다. 그는 한 명의 카리스마 있는 인물을 중심으로 한 지도자 중심 조직보다 풀뿌리 조직 활동과 <b>집단 중심 리더십</b>(많은 지역 지도자가 결정을 나누는 방식)을 선호했다. SNCC 창립을 다룬 에세이 “Bigger than a Hamburger”(1960년)에서 그는 연좌 농성이 식당 카운터의 자리 하나에 관한 것이 아니라, 아프리카계 미국인이 미국 생활의 모든 부문에 완전히 포함되기를 요구하는 것이라고 주장했다.</p>
      <p>미시시피의 소작농이던 <b>패니 루 헤이머</b>는 유권자 등록을 하려다 쫓겨난 뒤 SNCC 조직가이자 미시시피 자유민주당의 지도자가 되었으며, “sick and tired of being sick and tired”라고 말한 것으로 기억된다. <b>도로시 하이트</b>는 ${M.WOMEN.heightYears}년 동안 전미흑인여성협의회를 이끌었고 워싱턴 행진 준비에도 참여했다. <b>셉티마 클라크</b>는 어른들이 글을 읽고 유권자 시험을 통과하도록 가르치는 시민 학교를 세웠다. 1964년 SNCC의 여성들은 입장문 “Women in the Movement”에서 운동 안에서 여성의 자리에 관한 문제를 제기했다.</p>
      <p><b>남부 바깥에서.</b> <b>글로리아 리처드슨</b>은 메릴랜드의 케임브리지 비폭력행동위원회를 이끌었는데, 이는 남부 바깥에서 여성이 이끈 최초의 민권 단체였다. 이 단체는 주택과 일자리에 관한 케임브리지 조약(${M.WOMEN.cambridge})을 요구했다. 시카고에서는 지역사회단체조정위원회가 학교 인종 분리에 항의하고, 이어 주택과 일자리 차별에 항의했다. ${M.WOMEN.boycott} 2월 3일에는 뉴욕시 공립학교 학생의 거의 절반인 <b>${n(M.WOMEN.boycotters)}</b>명의 학생이 인종 분리에 항의해 등교를 거부했고, 흑인과 푸에르토리코계 가족들이 하나로 뭉쳤다. 미국 역사상 하루 동안 열린 가장 큰 민권 시위였다.</p>
      <p>그림은 두 가지 리더십을 나란히 놓는다. 모든 메시지가 거쳐 가는 ${blue('blue')} 지도자와, 메시지가 여러 방향으로 동시에 퍼지는 지역 조직가들의 ${red('red')} 망이다. 그 뒤로 보이콧이 채워지는데, 인물 하나가 학생 ${n(M.BOYCOTT_PER)}명을 나타낸다.</p>`,
    cam: { target: [ST.women, 0.4, -0.8], az: 0, el: 36, dist: 30 }, lit: 'group', look: {}, scene: 'women',
    fig: "지도자 중심과 집단 중심",
  },
  {
    kicker: '4.8', title: "예술, 음악, 그리고 자유의 정치", sub: "자유의 노래와 저항 예술",
    body: `<p class="lede">흑인 예술가, 시인, 음악가들은 인종 평등을 위한 투쟁이 미국 바깥에서도 멀리 들리게 했고, 다른 곳의 아프리카계 후손들이 벌이는 비슷한 투쟁을 힘차게 했다.</p>
      <p><b>해외의 시인과 공연자.</b> 네그리스모의 대표적인 목소리인 쿠바 시인 <b>니콜라스 기옌</b>은 센트럴 고등학교 사태 뒤에 “Little Rock”(${M.SONGS.guillen})을 써서, 미국 바깥의 독자들에게 미국과 라틴아메리카의 반흑인 인종차별을 이어 보여 주었다. 프랑스에서 경력을 쌓은 <b>조세핀 베이커</b>는 해외에서는 평등을 설파하면서 국내에서는 인종 분리를 유지하는 민주주의의 이중 잣대를 비판했다.</p>
      <p><b>저항 음악.</b> 재즈 베이시스트 <b>찰스 밍거스</b>는 ${M.SONGS.littleRock} 주 방위군을 동원해 통합을 막은 아칸소 주지사 오벌 포버스에 관한 “Fables of Faubus”를 썼다. 콜롬비아 레코드는 1959년에 가사가 있는 형태로 발매하려 하지 않아 연주곡으로 나왔다. ${M.SONGS.mingus} 밍거스는 가사를 붙인 “Original Faubus Fables”를 녹음했는데, 인종 분리를 조롱하는 콜 앤드 리스폰스다.</p>
      <p><b>자유의 노래.</b> 신앙과 음악이 운동을 지탱했다. 자유의 노래는 흑인 교회의 <b>찬송가, 영가, 가스펠, 노동조합 노래</b>를 바꾼 것이었고, 교회는 운동에 음악뿐 아니라 모임 장소도 내주었다. 이 노래들은 스타보다 집단이 불렀고, 대중 집회, 행진, 체포 현장, 감옥 안에서 불렸다. 목숨을 건 활동가들을 하나로 묶고, 가사로 방향을 제시하며, 더 정의로운 미래에 대한 희망을 노래했다. 킹은 “<b>We Shall Overcome</b>”을 운동의 찬가라 불렀고 ${M.SONGS.overcome} 연설의 제목으로 삼았다. “Ain’t Gonna Let Nobody Turn Me Around”도 즐겨 불린 노래였다. <i>Why We Can’t Wait</i>(1964년)에서 킹은 자유의 노래를 “soul of the movement”라고 표현했다.</p>
      <p>그림은 자유의 노래의 뿌리인 아프리카 음악 전통의 패턴, <b>콜 앤드 리스폰스</b>다. ${red('red')} 지도자가 한 구절을 선창하면 ${blue('blue')} 합창이 함께 높아지며 응답한다. 그 뒤로는 행진하는 사람들이 길 위에서 노래한다.</p>`,
    cam: { target: [ST.songs, 0.6, -1.4], az: 0, el: 30, dist: 30 }, lit: 'chorus', look: {}, scene: 'songs',
    fig: "콜 앤드 리스폰스",
  },
  {
    kicker: '4.9–4.12', title: "블랙 파워, 블랙 아츠, 그리고 블랙 이즈 뷰티풀", sub: "자결, 자기방어, 자부심",
    body: `<p class="lede">1960년대 중반이 되자 일부 아프리카계 미국인은 민권운동이 통합, 평등권, 비폭력에 집중하는 것으로는 자신들이 매일 겪는 무력함과 위험에 답할 수 없다고 믿었다. 많은 이가 <b>블랙 파워</b>로 돌아섰다. 자결, 무장 자위를 정당한 것으로 옹호하는 입장, 문화적 자부심에 뿌리를 둔 달라진 흑인 의식이었다.</p>
      <p><b>이슬람 민족</b>(NOI)은 ${M.POWER.noi} 디트로이트에서 창립되어 ${M.POWER.elijah}부터 시카고의 <b>일라이저 무하마드</b>가 이끌었으며, 이슬람 신앙과 실천을 자체 신화와 흑인 민족주의와 섞었다. 구성원들은 성을 버리고, 노예제가 앗아 간 아프리카 이름 대신 “X”를 쓰는 경우가 많았다. 반명예훼손연맹 등은 NOI 지도부가 반유대주의적이고 동성애 혐오적인 견해를 가졌다고 비판했고, 많은 무슬림 지도자는 NOI를 주류 이슬람 단체로 보지 않는다. 가장 유명한 목사 <b>맬컴 엑스</b>는 아프리카계 미국인이 통합을 우선시하기보다 자신들의 경제, 사회, 정치 기관을 세워야 한다고 촉구했다. “The Ballot or the Bullet”(${M.POWER.ballot})에서 그는 흑인 미국인에게 투표하라고, 그리고 정부가 보호해 주지 않는 곳에서는 수정헌법 제2조를 들어 스스로를 지키라고 촉구했다. 그의 생각은 바뀌었다. NOI를 떠나 메카 순례에서 수니파 이슬람을 받아들이고 엘하지 말리크 엘샤바즈가 되었으며, 흑인의 권리를 세계 앞에서 논증해야 할 인권으로 규정했다. 그는 ${M.POWER.malcolmDies} 암살되었다.</p>
      <p><b>자기방어를 위한 블랙 팬서당</b>은 맬컴 엑스가 죽은 뒤, 무장하지 않은 흑인이 경찰에게 살해되는 가운데 ${M.POWER.panthers} 대학생 <b>휴이 P. 뉴턴</b>과 <b>바비 실</b>이 오클랜드에서 창립했다. 이 당은 “We want freedom”으로 시작하는 <b>10대 강령</b>을 내걸어 주택, 의료, 교육, 일자리와 경찰 폭력 및 대규모 투옥의 종식을 요구했다. 무장 순찰의 근거로 수정헌법 제2조를 들었고, 무장 저항을 주장해 경찰과 치명적인 총격전을 벌이기도 했으며, FBI는 방첩 계획을 통해 이 당을 국가 안보의 위협으로 다루었다. 여성이 당원의 약 절반을 차지하며 많은 지부를 이끌었고, 이 당의 <b>생존 프로그램</b>은 수십 개 도시에서 학생들에게 무료 아침 식사를 제공하고 무료 진료소, 법률 지원, 의류 모으기 활동을 운영했다.</p>
      <p><b>블랙 아츠 운동</b>(${M.POWER.bam[0]}–${M.POWER.bam[1]})은 아미리 바라카 등과 연결되며, 예술을 해방의 도구로, 흑인 예술을 그 원천, 형식, 목적에서 구별되는 것으로 보았지만 하나의 통일된 비전을 가진 것은 아니었다. 할렘 르네상스처럼 새로운 예술가들을 선배들과 이었고, 흑인 잡지, 출판사, 극장을 세웠으며 최초의 아프리카계 미국인학 프로그램을 만드는 데 일조했다. 멕시코에서 제작된 엘리자베스 캐틀릿의 판화 <i>Negro es Bello II</i>(${M.POWER.catlett})는 이 구호를 전 세계에 알렸다. <b>블랙 이즈 뷰티풀</b>은 자연스러운 머리(아프로, 콘로), 다시키, 머리 두건, 아프리카식 및 이슬람식 이름, ${M.POWER.kwanzaa}부터의 콰안자, 산코파 새 같은 아칸족 아딘크라 상징을 기리며 백인의 미적 기준을 거부했다. ${M.POWER.afrocentricity}에 몰레피 케테 아산테가 이름 붙인 <b>아프리카 중심주의</b>는 아프리카와 아프리카계 후손을 역사의 중심에 놓는다. 비판자들은 이 사상이 아프리카 민족들 사이의 차이를 흐릴 수 있고, 유럽 중심주의에 맞서기보다 그 거울이 될 수 있다고 주장한다.</p>
      <p>그림은 두 전략을 행마다 나란히 놓는다. ${blue('blue')} 민권 쪽과 ${red('red')} 블랙 파워 쪽이다. 많은 사람과 단체가 둘 사이를 오갔다. 논쟁은 강조점에 관한 것이었지 벽이 아니었다.</p>
      <table class="data"><tr><th></th><th>민권</th><th>블랙 파워</th></tr>${M.ROWS.map(r => `<tr><td>${r.name}</td><td>${r.cr}</td><td>${r.bp}</td></tr>`).join('')}</table>`,
    cam: { target: [ST.power - 0.8, 0, 0.4], az: 0, el: 54, dist: 38 }, lit: 'blackpower', look: {}, scene: 'power',
    fig: "두 가지 전략",
  },
  {
    kicker: '4.13–4.14', title: "흑인 페미니즘, 우머니즘, 교차성", sub: "맞물린 억압 체계",
    body: `<p class="lede">제러나 리, 소저너 트루스, 해리엇 터브먼에서 1960년대 활동가들에 이르기까지, 흑인 여성은 언제나 자유와 인종 및 성 평등을 위한 투쟁의 중심에 있었다. 1970년대에 흑인 페미니즘 운동은 그 역사를 바탕으로 인종차별과 성차별을 함께 겪는 흑인 여성 특유의 경험에 이름을 붙였다.</p>
      <p>보스턴을 기반으로 한 흑인 페미니스트이자 레즈비언 단체 <b>콤바히 강 공동체</b>는 ${M.COMBAHEE.raid} 해리엇 터브먼이 콤바히 강에서 벌여 ${M.COMBAHEE.freed}명이 넘는 사람을 해방한 습격에서 이름을 따왔다. 이들의 <b>성명</b>(${M.TERMS[0].y})은 흑인 여성의 해방이 모두를 해방시킬 것이라고 주장했다. 인종차별, 성차별, 계급주의, 동성애 혐오라는 모든 억압 체계를 한꺼번에 무너뜨려야 하기 때문이다. “If Black women were free,” 하고 성명은 말했다. “it would mean that everyone else would have to be free.”</p>
      <p>흑인 페미니스트들은 주류의, 대체로 백인 중심인 페미니즘과 흑인 정치 운동 양쪽에서 자신들이 주변화되는 데 이의를 제기했다. 작가 <b>앨리스 워커</b>는 페미니즘 운동 안의 인종차별과 흑인 공동체 안의 성차별에 모두 반대하는 흑인 여성의 페미니즘을 가리키는 <b>우머니스트</b>(${M.TERMS[1].y}에 정의)라는 말을 만들었다. 법학자 <b>킴벌리 크렌쇼</b>는 <b>교차성</b>(${M.TERMS[2].y})을 내놓았다. 흑인 여성의 경험은 인종과 성별을 따로 보아서는 이해할 수 없는데, 그들의 정체성이 불평등과 특권의 체계와 상호작용하기 때문이다. 사회학자 <b>퍼트리샤 힐 콜린스</b>는 <b>맞물린 억압 체계</b>(${M.TERMS[3].y})를 설명했다. 인종, 성별, 계급, 성적 지향, 장애는 서로 이어져 있고, 이들이 제도와 상호작용하면서 교육, 건강, 주거, 투옥, 부에서 불평등한 결과를 낳는다. 이 생각들은 클로디아 존스, 벨 훅스, 오드리 로드, 앤절라 데이비스, 토니 모리슨 같은 작가들의 작업 위에 세워졌다.</p>
      <p><b>문학에서.</b> 아프리카계 미국인으로는 처음으로 퓰리처상을 받은(${M.BROOKS.pulitzer}) <b>그웬덜린 브룩스</b>는 ${M.BROOKS.maud}에 유일한 소설 <i>Maud Martha</i>를 발표했다. 시카고 사우스사이드에서 자라는 흑인 소녀의 단상들이다. “We’re the Only Colored People Here”에서 모드 마사와 남편은 시내 영화관에 가고, 그녀는 백인의 공간에서 인종과 계급이 자신들에게 어떻게 낙인찍히는지를 느낀다. 브룩스와 로드는 인종, 성별, 계급이 함께 사람들이 보이는 방식과 그들에게 열린 역할, 기회를 어떻게 형성하는지 보여 준다.</p>
      <p>그림은 세 체계를 한데 밀어 넣는다. ${red('red')} 인종, ${blue('blue')} 성별, 회색 계급이다. 셋이 모두 겹치는 곳에 한 사람이 서 있고, 그 삶은 이들 가운데 어느 하나만으로는 설명되지 않는다. 아래 띠는 이 용어들의 연도를 보여 준다.</p>`,
    cam: { target: [ST.inter, 2.6, 0.6], az: 0, el: 10, dist: 30 }, lit: 'intersection', look: {}, scene: 'inter',
    fig: "맞물린 체계들",
  },
  {
    kicker: '4.15–4.16', title: "경제 성장, 정치적 대표성, 그리고 다양한 흑인 사회", sub: "성취와 여전히 남은 격차",
    body: `<p class="lede">인종 분리 철폐로 학교, 일자리, 사무실의 문이 열렸고 흑인 중산층이 성장했다. 그러나 주택과 고용 차별 탓에 앞선 세대가 모으지 못한 부는 물려받을 수 없었고, 큰 격차가 남아 있다.</p>
      <p><b>부와 교육.</b> ${M.WEALTH.y} 흑인 가계의 중위 자산은 $${n(M.WEALTH.black)}, 백인 가계는 $${n(M.WEALTH.white)}로 약 ${ratio}배 차이가 났다(연방준비제도). 대학 졸업자가 크게 늘어 ${M.DEGREE.y}에는 아프리카계 미국인 성인의 ${M.DEGREE.pct}%가 학사 이상의 학위를 가졌다. 도시화는 흑인 기업에 일자리와 시장을 만들어 주었고, 일부는 지금도 운영 중인 흑인 소유의 식당, 은행, 출판사가 흑인 공동체에 서비스를 제공했다.</p>
      <p><b>정치적 힘.</b> 1965년 투표권법은 투표에서 차별하는 주법과 지방법을 금지했고, 흑인의 투표력과 대표성은 흑인 중산층과 함께 커졌다. 흑인 선출직 공직자는 ${M.OFFICIALS[0][0]} 약 ${n(M.OFFICIALS[0][1])}명에서 ${M.OFFICIALS[1][0]} 약 ${n(M.OFFICIALS[1][1])}명으로 ${M.OFFICIALS_FOLD}배 늘었고, 한 해 가운데 가장 크게 늘어난 해는 ${M.BIGGEST_YEAR}였다. 최초의 흑인 여성 연방 하원의원(${M.FIRSTS[0].y})인 <b>셜리 치점</b>은 <b>의회 흑인 간부회의</b>(${M.FIRSTS[1].y})를 공동 창립했다. <b>콜린 파월</b>은 최초의 흑인 국무장관(${M.FIRSTS[2].y})이 되었고, 이어 최초의 흑인 여성 국무장관 <b>콘돌리자 라이스</b>가 뒤를 이었다. 파월은 1994년 하워드 대학교 졸업식 연설을 했다. <b>버락 오바마</b>는 ${M.FIRSTS[4].y} 대통령으로, <b>카멀라 해리스</b>는 ${M.FIRSTS[5].y} 부통령으로 당선되었다. 케힌데 와일리가 그린 공식 초상화와 (미셸 오바마의 경우) 에이미 셰럴드가 그린 초상화는 국립초상화미술관에 걸려 있다.</p>
      <p><b>더 다양해진 흑인 사회.</b> ${M.POP.from}부터 ${M.POP.to}까지 흑인 인구는 ${M.POP.growth}% 늘어 약 ${M.POP.millions}백만 명이 되었고, 이는 전체 인구의 거의 ${M.POP.share}%에 해당한다(퓨 리서치 센터). 흑인 이민자는 거의 두 배로 늘었는데 대부분 아프리카와 카리브해 출신이며, 흑인이면서 히스패닉이거나 다인종이라고 밝히는 사람도 늘고 있다. “Black”은 미국에서 노예가 되었던 사람들의 후손(스스로를 아프리카계 미국인이라 부를 수 있다), 최근의 이민자(아프로콜롬비아인처럼 국적을 말할 수 있다), 다인종인 사람들이 공유하는 아프리카 유산과 경험을 가리킨다. 신앙으로 보면 흑인 성인의 약 3분의 2가 개신교도이고 ${M.FAITH.none}%는 종교가 없으며, 젊은 층에서 더 많다. 흑인 교회는 지금도 조직하고, 가르치고, 공동체의 가치를 토론하는 장소이며, 교회 지도자들은 흑인 공동체 안팎의 문제로 신도들을 결집해 왔다.</p>
      <p>그림은 그래프 세 개다. ${M.WEALTH.y}의 가계 중위 자산(${red("Black")}, ${blue('white')}), ${M.OFFICIALS[0][0]}과 ${M.OFFICIALS[1][0]}의 흑인 선출직 공직자, 흑인 성인의 신앙(${red("개신교")}, ${blue('unaffiliated')})이다.</p>`,
    cam: { target: [ST.data + 0.1, 2.6, 0], az: 0, el: 6, dist: 36 }, lit: 'wealth', look: {}, scene: 'data',
    fig: "부, 대표성, 신앙",
  },
  {
    kicker: '4.17–4.19', title: "음악, 무대와 스크린, 스포츠", sub: "스피리추얼에서 힙합까지, 미쇼에서 올림픽까지",
    body: `<p class="lede">아메리카 대륙에 처음 도착한 때부터 아프리카계 미국인은 아프리카에 뿌리를 둔 요소, 곧 <b>즉흥 연주, 콜 앤드 리스폰스, 당김음, 이야기하기</b>와 춤이 결합된 음악 위에 자신들의 음악을 쌓았다. 이들이 만든 전통인 스피리추얼, 블루스, 재즈, 가스펠, R&amp;B, 힙합은 미국과 세계의 음악을 바꿔 놓았다.</p>
      <p><b>시스터 로제타 소프</b>, 보 디들리, 리틀 리처드 같은 연주자들은 가스펠과 블루스에 새로운 리듬과 전기 악기를 입혀 <b>로큰롤</b>의 토대를 놓았다. 재즈는 아프로쿠바 리듬과 만나 <b>라틴 재즈</b>가 되었다. 민족음악학자 포샤 몰츠비는 “The Evolution of African American Music”(1980년)에서 이러한 연속성을 추적한다. 이 음악은 인종차별 속에서도 기쁨, 희망, 창의성, 사회 비판을 담고 있다.</p>
      <p><b>힙합</b>은 1970년대 브롱크스에서 젊은 흑인과 라틴계 뉴요커들 사이에서 태어났다. DJ들은 동네 파티에서 제임스 브라운 같은 가수의 음반을 틀었고, DJ 쿨 헉은 춤꾼인 <b>비보이와 비걸</b>이 동작을 선보일 수 있도록 “the break”를 늘렸다. 그랜드마스터 플래시 같은 DJ들은 라임과 턴테이블 기법(믹싱, 스크래칭)을 더했고, 이것이 랩이 되었다. <b>그래피티</b> “writers”는 벽과 지하철 차량을 뒤덮었고, 장미셸 바스키아도 거기서 시작했다. 힙합은 흑인 자유 운동과 블랙 아츠 운동에서 자라났으며 팬서와 아프리카 중심주의의 스타일, 흑인 민족주의, 재즈와 시를 빌려 왔고, 블랙 파워가 쇠퇴한 뒤에는 퀸 라티파에서 켄드릭 라마까지 정치적 투쟁을 세계로 실어 날랐다.</p>
      <p><b>무대와 스크린.</b> 초기 영화 속 인종차별적 이미지에 맞서, <b>오스카 미쇼</b>는 1920년대부터 <i>The Betrayal</i>(1948년)까지 흑인 배우로만 구성된 영화를 거의 ${M.SCREEN.micheaux}편 만들어 흑인의 삶을 현실적이고 복합적으로 보여 주었다. 흑인 연극은 대이동 이주민이 정착한 곳에서 꽃을 피웠고, 정치극에서 흑인의 기쁨을 담은 뮤지컬까지 이어졌다. 오거스트 윌슨의 <i>Fences</i>는 ${M.SCREEN.fences} 브로드웨이에서 개막했다. 돈 코르넬리우스의 <b>Soul Train</b>(${M.SCREEN.soulTrain}부터 전국 방송)은 흑인 음악과 춤을 텔레비전에 가져왔다. 1970년대 이후 텔레비전은 흑인 삶의 폭넓은 모습을 더 많이 보여 주었다. <i>The Jeffersons</i>와 <i>The Fresh Prince of Bel-Air</i>의 신분 상승, <i>Good Times</i>와 <i>Black-ish</i>의 강한 가족이 그 예다.</p>
      <p><b>스포츠.</b> 흑인 기수들은 초기 켄터키 더비 대부분에서 우승했고, 첫 대회(${M.SPORTS.derby})에서는 ${M.SPORTS.lewis}가 우승했다. 핼리팩스의 흑인 선수들은 마리타임 유색인 하키 리그(${M.SPORTS.hockey})를 세웠다. 백인 리그에서 배제된 흑인 선수들은 <b>니그로 리그</b>를 키웠고, ${M.SPORTS.robinson} <b>재키 로빈슨</b>이 메이저 리그 야구에 합류할 때까지 이어졌다. 제시 오언스는 ${M.SPORTS.owens} 금메달 ${M.SPORTS.golds}개를 땄지만 돌아와서는 차별을 마주했다. 선수들은 자신의 영향력을 활용했다. <b>무함마드 알리</b>는 ${M.SPORTS.ali} 종교적 이유로 육군 입대를 거부했고, “The real enemy of my people is right here”라고 말한 것으로 널리 인용된다. <b>토미 스미스와 존 카를로스</b>는 ${M.SPORTS.mexico} 시상대에서 주먹을 들어 올렸고, ${M.SPORTS.kneel} <b>콜린 캐퍼닉</b>과 다른 NFL 선수들은 경찰의 폭력에 항의하며 국가 연주 중에 무릎을 꿇기 시작했다.</p>
      <p>그림은 ${M.MUSIC.from}–${M.MUSIC.to} 띠 위에 가계도로 그린 이 전통이다. ${red('red')}은 아프리카계 미국인의 계보이고 ${blue('blue')}은 그 계보가 바깥에서 빚어낸 장르들이며, 스피리추얼에서 힙합까지 맥박이 계보를 따라 흐른다.</p>`,
    cam: { target: [ST.culture - 1.4, 2.6, 0], az: 0, el: 8, dist: 46 }, lit: 'tradition', look: {}, scene: 'culture',
    fig: "스피리추얼에서 힙합까지",
  },
  {
    kicker: '4.20–4.21', title: "과학, 흑인학, 아프로퓨처리즘", sub: "지식, 돌봄, 그리고 상상된 미래",
    body: `<p class="lede">아프리카계 미국인 과학자, 발명가, 의사들은 농업, 의학, 기술, 우주 비행을 바꿔 놓았고, 그러면서도 자기 분야의 기관에서 배제되는 일이 잦았다. 아프리카계 미국인학과 아프로퓨처리즘의 상상력은 흑인의 과거와 미래가 어떤 모습일 수 있는지 묻는다.</p>
      <p><b>과학과 기술.</b> 노예로 태어난 <b>조지 워싱턴 카버</b>는 터스키기 대학의 식물학자가 되어 토양이 고갈되지 않도록 윤작법을 개발했고 시어도어 루스벨트 대통령에게 농업에 관해 조언했다. NASA에서 수학자 <b>캐서린 존슨</b>은 궤적을 계산했고 1962년 존 글렌의 비행 궤도를 검산했으며 달을 향한 비행에도 참여했다. 엔지니어 <b>메리 잭슨</b>은 1977년 근무하는 모습이 사진에 담겼다. 의사이자 엔지니어인 <b>메이 제미슨</b>은 ${M.JEMISON.y} 우주에 간 최초의 아프리카계 미국인 여성이 되었다.</p>
      <p><b>의학.</b> 보스턴의 노예였던 아프리카인 <b>오네시모스</b>는 종두법(천연두 물질을 접종하는 방법)을 설명했고, 이는 1721년의 유행을 억제하는 데 도움이 되었다. <b>대니얼 헤일 윌리엄스</b>는 시카고에 프로비던트 병원(1891년)을 세웠는데, 이는 미국 최초의 흑인 소유 병원이었으며 1893년에는 심장 수술을 했다. 미국의사협회에서 배제된 흑인 의사들은 전미의사협회를 세웠고 메해리, 하워드 등 HBCU에서 수련했다. 흑인 의사들은 최초의 인종 비분리 병원과 무료 지역 진료소를 짓는 데 일조했다. <b>키즈메키아 코벳</b>은 모더나 COVID-19 백신 개발을 도왔다. 이 역사 곁에는 학대도 있다. 1840년대에 J. 매리언 심스가 아나카, 루시, 베치 같은 노예 여성들에게 마취 없이 한 실험, 흑인 남성들을 수십 년 동안 치료하지 않고 방치한 미국 공중보건국의 터스키기 매독 연구, 그리고 동의 없이 채취되어 현대 의학을 세운 <b>헨리에타 랙스</b>의 세포(HeLa)가 그것이다. 우생학은 장애가 있는 흑인에 대한 차별을 키웠고 강제 불임 시술도 포함되었다. <b>미국 장애인법</b>(1990년)은 민권법을 토대로 장애에 따른 차별을 금지했다.</p>
      <p><b>흑인학</b>은 흑인 표현의 세계적 영향과 인종 불평등을 연구하는 주된 방법으로 남아 있으며, 계속 발전하는 방법으로 전통 학문이 빠뜨린 것을 살펴본다. <b>아프로퓨처리즘</b>은 예술, 음악, 영화, 패션, 문학, 건축에서 억압 없는 흑인의 과거와 과학과 기술이 빚어낸 아프리카 중심의 미래를 상상한다. 그 뿌리는 필리스 휘틀리의 자유에 대한 환상, 벤저민 배네커의 별 연감, 에드워드 A. 존슨의 소설 <i>Light Ahead for the Negro</i>(1904년)까지 거슬러 올라가며, 대표작들은 1970년대부터 나왔다. 선 라의 음악과 영화 <i>Space Is the Place</i>에서 영화 <i>Black Panther</i>(2018년)까지 이어진다. <i>Star Trek</i>의 우후라 중위를 연기한 니셸 니컬스는 킹의 권유로 이 드라마에 남았고, 이후 NASA를 위해 여성과 소수자 우주비행사를 모집했다.</p>
      <p>그림은 이렇다. 우주선이 종이 지구 둘레를 돌고, 그 아래에 ${M.FUTURE.from}–${M.FUTURE.to} 띠가 있으며, 아래에는 과학과 의학을 나타내는 ${blue('blue')} 핀, 위에는 상상된 미래를 나타내는 ${red('red')} 핀이 있다.</p>`,
    cam: { target: [ST.future - 0.6, 2.2, 0], az: 0, el: 10, dist: 56 }, lit: 'orbit', look: {}, scene: 'future',
    fig: "과학과 상상된 미래",
  },
];

const yrFact = y => ['year', `${Math.round(y)}`];
export const PLATES = {
  independence: { text: `유럽의 지배에서 독립한 아프리카와 카리브해 국가들, 각 나라가 독립한 해에 떠오른다 (Britannica). “아프리카의 해”인 ${M.YEAR_OF_AFRICA}에는 아프리카 ${M.yearOfAfrica().length}개국이 독립을 선언했다.`, facts: s => { const y = M.worldYear(s.c); return [yrFact(y), ["1950년 이후 독립", `${M.independentBy(y)}`]]; } },
  oldstates: { text: "오래전에 독립한 흑인 국가들: 아이티(1804년), 라이베리아(1847년), 그리고 1936–1941년 이탈리아에 점령당했으나 식민지가 된 적 없는 에티오피아.", facts: () => [["아이티", '1804'], ["라이베리아", '1847'], ["에티오피아", "식민지가 된 적 없음"]] },
  usa: { text: "미국: 활동가들이 아프리카의 탈식민화와 연결 지은 민권운동과 블랙 파워 운동.", facts: () => [["흑인 자유 운동", 'mid-1940s–1970s']] },
  hubs: { text: "디아스포라의 거점: 할렘(뉴 니그로 운동), 파리(네그리튀드), 아바나(네그리스모), 마르티니크(세제르), 다카르(상고르), 아크라(가나, 1957년).", facts: () => M.HUBS.map(h => [h.name, h.note]) },
  links: { text: "거점 사이의 연결, 생겨난 순서대로 그렸다. 여행, 번역, 잡지, 방문.", facts: s => { const l = M.linkNow(M.worldYear(s.c)); return [yrFact(M.worldYear(s.c)), ['latest', l ? `${l.y}: ${l.what}` : '—']]; } },
  loans: { text: `${M.LOANS.year} 미시시피 도시 ${M.LOANS.cities}곳에서 VA가 보증한 주택, 사업, 농장 대출: 모두 ${n(M.LOANS.total)}건(Ebony 조사, 아이라 카츠넬슨이 인용).`, facts: s => [['shown', n(M.loansShown(s.c))], ["백인 참전 군인에게", n(M.LOANS.total - M.LOANS.black)]] },
  black: { text: `이 ${n(M.LOANS.total)}건의 대출 가운데 ${M.LOANS.black}건이 흑인 참전 군인에게 돌아갔다. 제대군인원호법은 문면상 인종 중립적이었지만, 짐 크로 아래에서 지역별로 집행되었다.`, facts: () => [["흑인 참전 군인에게", `${M.LOANS.black}`], ['share', `${(100 * M.LOANS.black / M.LOANS.total).toFixed(2)}%`]] },
  doublev: { text: `더블 V: 해외의 파시즘과 국내의 짐 크로에 대한 승리. 제임스 G. 톰프슨이 ${M.WAR.letter} Pittsburgh Courier에 보낸 편지에서 나왔다.`, facts: () => [['abroad', 'fascism'], ["집에서", "Jim Crow"]] },
  tuskegee: { text: "터스키기 훈련기: 미군 최초의 아프리카계 미국인 조종사였던 터스키기 에어맨은 항공기의 도색 때문에 “Red Tails”로 불렸다.", facts: () => [["복무지", "북아프리카, 유럽"]] },
  timeline: { text: `플레시(${M.PLESSY})에서 브라운(${M.BROWN_Y})까지의 법적 경로와 뒤이은 저항. 위쪽 빨강은 인종 분리에 맞선 싸움, 아래쪽 파랑은 인종 분리와 저항이다.`, facts: s => { const y = M.brownYear(s.c), e = M.lawAt(y); return [yrFact(y), ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
  schools: { text: "분리되고 불평등한 두 학교 체제: 브라운 판결 이전 남부 주들은 흑인 학교에 훨씬 적은 돈을 썼다.", facts: () => [['doctrine', "“separate but equal”(1896년)"], ['overturned', `${M.BROWN_Y}`]] },
  nine: { text: `리틀록 나인은 ${law('Little Rock Nine')} 연방군의 보호를 받으며 센트럴 고등학교에 들어갔다.`, facts: () => [['students', `${M.LITTLE_ROCK}`]] },
  gradeA: { text: "A등급, “Best”: HOLC 지도에서 초록색. 도시 가장자리의, 거의 언제나 백인이 사는 더 새로운 교외.", facts: () => [['loans', 'readily'], ["지도 색깔", 'green']] },
  gradeB: { text: "B등급, “Still Desirable”: HOLC 지도에서 파란색.", facts: () => [['loans', 'yes'], ["지도 색깔", 'blue']] },
  gradeC: { text: "C등급, “Definitely Declining”: HOLC 지도에서 노란색. 낡은 주택이나 가까이 사는 흑인 주민 때문인 경우가 많았다.", facts: () => [['loans', 'limited'], ["지도 색깔", 'yellow']] },
  gradeD: { text: "D등급, “Hazardous”: HOLC 지도에서 빨간색. 흑인 주민이 살기 때문인 경우가 많았다. 연방이 보증하는 주택담보대출이 거부되었다. 이것이 레드라이닝이다.", facts: () => [['loans', 'withheld'], ["지도 색깔", 'red']] },
  rail: { text: "강과 철도: 가장 오래된 주택과 D등급 동네가 흔히 있던 산업 지대의 가장자리.", facts: () => [] },
  mortgages: { text: "연방이 보증하는 주택담보대출은 A와 B등급 구획으로 흘러들어 집값이 올랐고, D 구획은 하나도 받지 못했다.", facts: () => [['to', "A와 B"], ["공정주택법", `${M.HOLC.fairHousing}`]] },
  orgs: { text: "빅 포: NAACP(1909년), CORE(1942년), SCLC(1957년), SNCC(1960년). 각 막대는 활동한 해가 쌓이며 자란다.", facts: () => M.BIG4.map(o => [o.name, `${o.y}: ${o.how}`]) },
  events: { text: "몽고메리에서 셀마까지, 1955–1965년의 캠페인.", facts: s => { const y = M.orgYear(s.c); return [yrFact(y)]; } },
  before: { text: "투표권법 이전인 1965년 3월, 남부 7개 주의 흑인 유권자 등록(미국 민권위원회).", facts: () => M.REG.map(r => [r.name, `${r.before}%`]) },
  after: { text: "투표권법 2년 뒤인 1967년의 흑인 유권자 등록(미국 민권위원회).", facts: () => M.REG.map(r => [r.name, `${r.before}% → ${r.after}%`]) },
  leader: { text: "지도자 중심 집단: 결정과 메시지가 한 사람을 거친다.", facts: () => [['links', `${M.NET.n}, 모두 중심으로`]] },
  group: { text: "엘라 베이커의 집단 중심 리더십: 많은 지역 지도자가 각각 여럿과 연결되어 있어, 누구 한 사람이 없어도 일이 이어진다.", facts: () => [['links', `${M.NET.n * 2}, 서로 사이에서`]] },
  boycott: { text: `${M.WOMEN.boycott} 2월 3일의 뉴욕시 학교 보이콧: 도시 학생의 거의 절반인 ${n(M.WOMEN.boycotters)}명이 인종 분리에 항의해 등교하지 않았다.`, facts: s => [['shown', `${n(M.boycottShown(s.c) * M.BOYCOTT_PER)}`], ["인물 하나", `${n(M.BOYCOTT_PER)} students`]] },
  songleader: { text: "노래 선창자가 한 구절을 선창한다: 콜.", facts: () => [['pattern', "콜 앤드 리스폰스"]] },
  chorus: { text: "합창이 함께 응답한다: 리스폰스. 자유의 노래는 찬송가, 영가, 가스펠, 노동조합 노래에서 나와 집단이 불렀다.", facts: () => [['anthem', "“We Shall Overcome”"]] },
  march: { text: "자유의 노래를 부르는 행진자들: 행진에서, 체포 현장에서, 감옥에서.", facts: () => [] },
  civilrights: { text: "민권 전략: 비폭력 직접행동, 법원, 투표를 통한 통합과 평등권.", facts: s => { const r = M.rowNow(s.c); return [[r.name, r.cr]]; } },
  blackpower: { text: "블랙 파워 전략: 자결, 흑인이 운영하는 기관, 자기방어, 문화적 자부심.", facts: s => { const r = M.rowNow(s.c); return [[r.name, r.bp]]; } },
  race: { text: "인종: 불평등과 특권의 한 체계.", facts: () => [] },
  gender: { text: "성별: 첫째 체계와 상호작용하는 둘째 체계.", facts: () => [] },
  class: { text: "계급: 셋째 체계. 콜린스는 성적 지향과 장애를 더하며, 체계들은 맞물려 있다.", facts: () => [] },
  intersection: { text: "체계들이 만나는 곳: 모든 체계에 동시에 영향을 받는 삶으로, 어느 하나만으로는 설명되지 않는다.", facts: () => [['term', "교차성(크렌쇼, 1989년)"]] },
  terms: { text: "이름 붙이기: 콤바히 강 공동체(1977년), 우머니스트(워커, 1983년), 교차성(크렌쇼, 1989년), 맞물린 억압 체계(콜린스, 1990년).", facts: () => M.TERMS.map(t => [`${t.y}`, t.what]) },
  wealth: { text: `${M.WEALTH.y}의 가계 중위 자산(연방준비제도, 소비자금융조사): 백인 가계는 흑인 가계의 약 ${ratio}배를 보유했다.`, facts: () => [["Black", `$${n(M.WEALTH.black)}`], ['white', `$${n(M.WEALTH.white)}`]] },
  officials: { text: `미국의 흑인 선출직 공직자: ${M.OFFICIALS[0][0]} 약 ${n(M.OFFICIALS[0][1])}명, ${M.OFFICIALS[1][0]} 약 ${n(M.OFFICIALS[1][1])}명(정치경제연구공동센터, CED 인용).`, facts: () => [['increase', `${M.OFFICIALS_FOLD}-fold`], ["가장 큰 연간 증가", `${M.BIGGEST_YEAR}`]] },
  faith: { text: "흑인 성인의 신앙(퓨 리서치 센터, 2021년): 약 3분의 2가 개신교, 5명 중 1명이 무종교.", facts: () => [["개신교", "약 3분의 2"], ['unaffiliated', `${M.FAITH.none}%`]] },
  tradition: { text: "아프리카계 미국인 음악 전통을 장르별로: 스피리추얼, 블루스, 재즈, 가스펠, R&B, 소울, 펑크, 힙합. 연도는 대략적이다.", facts: s => [yrFact(M.musicYear(s.c))] },
  influence: { text: "그 전통이 바깥에서 빚어낸 장르: 가스펠과 블루스에 전기 악기를 더한 로큰롤, 재즈와 아프로쿠바 리듬에서 나온 라틴 재즈.", facts: () => [["rock and roll", "Tharpe, Bo Diddley, Little Richard"]] },
  globe: { text: "지구, 그리고 캐서린 존슨 같은 NASA 수학자들이 계산한 궤도.", facts: () => [["검산된 글렌의 궤도", '1962']] },
  orbit: { text: `궤도에서: 메이 제미슨이 ${M.JEMISON.y} ${M.JEMISON.mission}를 타고 비행해 우주에 간 최초의 아프리카계 미국인 여성이 되었다.`, facts: () => [['mission', M.JEMISON.mission], ['year', `${M.JEMISON.y}`]] },
  sciline: { text: "과학과 의학(파랑, 아래)과 상상된 미래(빨강, 위), 1721–2020년.", facts: s => { const y = M.futureYear(s.c), e = M.sciAt(y); return [yrFact(y), ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};
