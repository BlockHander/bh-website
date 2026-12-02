// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js. Quotations are public domain; each source's
// URL is noted beside it.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const yt = M.yearText, pct = x => `${Math.round(x * 100)}%`;
const sud = s => M.SUD_EVENTS.find(e => e.short === s).y, ko = s => M.KO_EVENTS.find(e => e.short === s).y, ib = s => M.IB_EVENTS.find(e => e.short === s).y;
const E = k => M.EMPIRES.find(e => e.key === k), F = M.FIELD, N = M.NJINGA, K = M.KONGO;

export const PAGES = [
  {
    kicker: '1.1–1.2', title: "아프리카계 미국인학과 아프리카 대륙", sub: "하나의 학문, 그리고 다채로운 지형",
    body: `
      <p class="lede">아프리카계 미국인학은 여러 학문(역사, 문학, 예술, 종교, 정치, 경제, 지리)을 학술 연구의 엄밀함과 결합해 미국과 <b>아프리카 디아스포라</b>, 곧 아프리카인과 그 후손이 대륙 바깥에 이룬 공동체 전체에 걸친 아프리카계 사람들의 역사, 문화, 기여를 연구한다.</p>
      <p><b>깊은 뿌리를 가진 분야.</b> 흑인 작가, 예술가, 설교자, 활동가들은 대학이 흑인 역사를 가르치기 훨씬 전부터 흑인 역사를 연구하고 기록했다. 이 분야는 1960년대와 1970년대에 공식화되었다. 민권운동이 블랙 파워로 넘어가던 시기에 흑인 학생들이 처음으로 백인 위주의 대학에 대거 들어갔다. <b>블랙 캠퍼스 운동</b>(${F.campus[0]}–${F.campus[1]})에서 수십만 명의 흑인 학생이 라틴계, 아시아계, 백인 지지자들과 함께 ${F.colleges.toLocaleString('en-US')}개가 넘는 대학에서 흑인의 역사와 경험을 공부할 기회, 그리고 더 많은 흑인 학생, 교수, 행정가를 요구하며 시위했다. 흑인학생연합과 동맹 세력이 이끈 긴 파업 끝에 <b>샌프란시스코 주립대학</b>이 4년제 대학 최초로 흑인학과를 설치했다(CED는 ${F.sfsu}으로 본다). 헌터 칼리지는 ${F.hunter}까지 흑인 및 푸에르토리코학을 가르쳤고, 전미흑인학협의회는 ${F.ncbs} 첫 회의를 열었다.</p>
      <p>이 분야는 <b>아프리카</b>에서 시작한다. 인류의 요람이자 아프리카계 미국인의 조상이 살던 땅이다. 아프리카계 미국인학 연구는 초기 아프리카가 역사 없는 곳이었다는 낡은 오해를 걷어 낸다. 연구는 대서양 노예무역 훨씬 이전부터 더 넓은 세계와 이어져 있던 복합 사회들의 다채로운 대륙을 기록하며, 예술, 건축, 기술, 정치, 종교, 음악에서 이룬 혁신은 아프리카계 미국인의 경험과 정체성에 영향을 준다.</p>
      <p><b>지형.</b> 아프리카는 ${M.CONTINENT.rank} 대륙(약 ${M.CONTINENT.mkm2}백만 km²)이다. 맞닿은 바다: ${M.CONTINENT.seas.slice(0, 3).join(', ')}, ${M.CONTINENT.seas[3]}. 큰 강 다섯 개, 곧 ${M.RIVERS.map(r => r.name).join(', ')}가 내륙 지역을 잇는다. 주요 기후대는 다섯 가지다.</p>
      <table class="data">
        <tr><th>기후대</th><th>예</th><th>사람들이 살고 교역한 방식</th></tr>
        <tr><td>사막</td><td>사하라, 나미브</td><td>${M.ZONES[2].life}</td></tr>
        <tr><td>반건조 지대</td><td>사헬</td><td>${M.ZONES[3].life}</td></tr>
        <tr><td>사바나 초원</td><td>사헬 이남의 서아프리카, 동아프리카</td><td>${M.ZONES[4].life}</td></tr>
        <tr><td>열대 우림</td><td>콩고 분지, 기니 해안</td><td>${M.ZONES[1].life}</td></tr>
        <tr><td>지중해성</td><td>최북단과 최남단 해안</td><td>${M.ZONES[0].life}</td></tr>
      </table>
      <p><b>중요한 이유.</b> 인구 중심지는 세 가지 이유로 <b>사헬과 사바나</b>에 자리 잡았다. 니제르강 같은 강이 사람과 물자를 실어 날랐고, 비옥한 땅이 농사와 가축 사육을 뒷받침했으며, 이 초원이 북쪽의 사하라와 남쪽의 숲 사이에 있어 양쪽의 교역에 모두 닿았기 때문이다. 대륙의 가장자리에서는 바다가 같은 일을 했다. 홍해, 지중해, 인도양이 초기 아프리카 사회를 더 넓은 세계와 이었다.</p>
      <p>그림은 기후대가 하나씩 솟아오르는 대륙이다. <span style="color:var(--red)">빨강</span>은 사바나, <span style="color:var(--blue)">파랑</span>은 열대 우림, 연한 회색은 반건조 지대, 짙은 회색은 지중해 연안이고 사막은 무늬 없이 둔다. 큰 강 다섯 개는 검은색으로 그렸다. 이 구분은 단순화한 도식이지 기후 조사가 아니다.</p>
      <table class="data">
        <tr><th>주제</th><th></th></tr>
        <tr><td>1.1–1.2</td><td>아프리카계 미국인학이란? 아프리카 대륙</td></tr>
        <tr><td>1.3</td><td>인구 증가와 민족언어적 다양성</td></tr>
        <tr><td>1.4</td><td>아프리카의 고대 사회</td></tr>
        <tr><td>1.5</td><td>수단 제국: 가나, 말리, 송하이</td></tr>
        <tr><td>1.6–1.7</td><td>배움의 전통, 토착 우주관과 종교 혼합</td></tr>
        <tr><td>1.8</td><td>남아프리카와 동아프리카의 문화와 교역</td></tr>
        <tr><td>1.9–1.10</td><td>콩고 왕국, 친족과 정치적 리더십</td></tr>
        <tr><td>1.11</td><td>세계의 아프리카인</td></tr>
      </table>
      <p>1단원은 AP 시험의 약 20–25%를 차지한다.</p>`,
    cam: { target: camAt('af', 17.5, 1), az: 0, el: 64, dist: 86 }, lit: 'savanna', look: {}, scene: 'zones',
    fig: "아프리카의 기후대와 강",
  },
  {
    kicker: '1.3', title: "인구 증가와 민족언어적 다양성", sub: `반투족 확장, ${yt(M.BANTU.y0)}–${yt(M.BANTU.y1)}`,
    body: `
      <p class="lede">이천 년에 걸쳐 반투어를 쓰는 민족들은 서아프리카와 중앙아프리카의 고향에서 대륙 남쪽 절반의 대부분으로 퍼져 나갔다. 이들의 언어, 작물, 도구가 함께 갔다.</p>
      <p><b>원인.</b> 기술 혁신, 특히 (나중에는 철로 된) <b>도구</b>와 <b>바나나, 얌, 곡물</b> 재배라는 농업 혁신 덕분에 서아프리카와 중앙아프리카의 농민들은 더 많은 사람을 먹일 수 있었다. 인구 증가는 ${yt(M.BANTU.y0)}경부터 ${yt(M.BANTU.y1)}까지 이어진 긴 이주의 연쇄, 곧 <b>반투족 확장</b>을 일으켰다. 이것은 하나의 행군이 아니라 여러 세대에 걸친 짧은 이동이 모인 것으로, 농경 공동체가 옛 마을에서 조금 떨어진 곳에 새 마을을 세웠다.</p>
      <p><b>경로.</b> 역사가와 언어학자들은 오늘날 나이지리아와 카메룬의 접경 지대에서 뻗어 나간 큰 흐름을 둘로 설명한다. 하나는 적도 우림을 지나 남쪽으로 중앙아프리카의 대서양 해안을 향한 흐름이고, 다른 하나는 숲의 북쪽 가장자리를 따라 동쪽으로 대호수 지역까지 간 뒤 남쪽으로 남아프리카를 향한 흐름이다. (지도는 교과서의 이 설명을 보여 주며, 세부 사항은 언어학, 고고학, 유전학을 함께 써서 아직 연구되고 논쟁 중이다.) 다른 어족의 땅인 사하라와 북아프리카, 아프리카의 뿔, 남서부의 코이산족은 이 확장에서 빠져 있었다.</p>
      <p><b>영향.</b> 반투어를 쓰는 민족들의 언어적 영향은 대륙 전역에 퍼졌다. 오늘날 반투어족에는 서아프리카, 중앙아프리카, 남아프리카에서 쓰이는 ${M.BANTU.languages}의 언어가 있으며, 그 예로 ${M.BANTU_TODAY.join(', ')}가 있다. 아프리카 전체에는 수천 개의 민족 집단과 ${M.BANTU.africaLangs}개의 언어가 있다.</p>
      <p><b>아프리카계 미국인과의 연결.</b> 아프리카계 미국인의 유전적 조상 가운데 큰 부분은 반투어족 언어를 쓰는 서아프리카와 서중앙아프리카의 공동체에서 왔다. 역사가들이 아메리카 대륙에서 키콩고어 단어나 이름 짓기, 건축, 예배의 중앙아프리카 방식을 추적할 때, 그들은 이 역사를 추적하는 것이다.</p>
      <p>그림은 ${yt(M.BANTU.y0)}부터 ${yt(M.BANTU.y1)}까지를 보여 준다. 반투어를 쓰는 민족들(<span style="color:var(--red)">빨강</span>)이 고향에서 퍼져 나가고, 다른 어족의 땅은 <span style="color:var(--blue)">파랑</span>으로 남는다. 검은 선은 두 흐름이다.</p>`,
    cam: { target: camAt('af', 20, -4), az: 0, el: 62, dist: 82 }, lit: 'bantu', look: { bantu: 1 }, scene: 'bantu',
    fig: "반투족 확장",
  },
  {
    kicker: '1.4', title: "아프리카의 고대 사회", sub: "누비아, 악숨, 노크",
    body: `
      <p class="lede">세계에서 가장 오래된 복합 대규모 사회 가운데 여럿이 아프리카에서 생겨났다. 이들은 채굴하고, 농사짓고, 교역하고, 건축하고, 문자를 썼으며, 아프리카에는 역사가 없다는 주장에 맞서던 후대의 흑인 작가들에게 중요했다.</p>
      <p><b>이집트와 누비아.</b> 둘 다 기원전 3000년경 나일강을 따라 등장했다. 오늘날의 수단과 이집트 남부 상류에 있던 <b>누비아</b>(<b>쿠시</b>라고도 한다)는 이집트의 금과 사치품의 원천이었고, 이 때문에 두 나라는 충돌했다. 기원전 750년경 쿠시는 이집트를 정복했고, 그 왕들은 약 한 세기 동안 “Black Pharaohs”(검은 파라오)라 불린 <b>제이십오왕조</b>로 통치했다. 훗날 쿠시의 수도는 철 제련의 중심지인 <b>메로에</b>로 남쪽 이동했고, 이곳에서 독자적인 문자 체계를 발전시켰으며 통치자들을 가파른 피라미드 약 ${M.MEROE.pyramids}기 아래에 묻었다.</p>
      <p><b>악숨.</b> 악숨 제국(오늘날의 에리트레아와 에티오피아)은 기원전 100년경 등장했다. <b>홍해</b>가 지중해와 로마 제국에서 인도까지 이어지는 교역망과 이 나라를 묶었고, 그 위치가 성장을 뒷받침했다. 악숨은 자체 동전을 주조했고 자체 문자인 <b>게에즈</b>로 글을 썼다. <b>에자나 왕</b> 치세인 330년대 또는 340년대에, CED의 표현으로는 아프리카 사회 가운데 처음으로 기독교를 받아들였으며, 식민주의나 노예무역 훨씬 이전에 스스로의 방식으로 그렇게 했다. 게에즈는 지금도 에티오피아 정교회의 전례 언어다. 새긴 화강암 석비가 지금도 서 있으며, 악숨의 오벨리스크는 높이가 약 ${M.AKSUM.stela} m다.</p>
      <p><b>노크.</b> 오늘날의 나이지리아에 있던 노크 사회는 기원전 500년경부터 서아프리카에서 가장 이른 제철 사회 가운데 하나였다. 도기, 석기, 머리 모양과 장신구가 세밀한 사람과 동물의 사실적인 <b>테라코타 조각</b>으로 알려져 있으며, 사하라 이남 아프리카에서 복합적이고 정착한 사회의 가장 오래된 증거다. 고고학자들은 1940년대부터 그 역사를 밝혀냈고, 노크 조각이 후대의 이페와 베냉 테라코타와 닮은 것은 조상 관계의 가능성을 시사한다.</p>
      <p><b>고대 아프리카가 흑인 작가들에게 중요했던 이유.</b> 1700년대 후반부터 아프리카계 미국인 작가들은 아프리카인에게는 정부도 문화도 없다는 인종차별적 주장에 맞서려고 종교 문헌과 세속 문헌에서 고대 아프리카를 가리켰다. 이 글들은 아프리카계 미국인학의 초기 정전의 일부다. 1829년 데이비드 워커는 이렇게 썼다.</p>
      <blockquote>“When we take a retrospective view of the arts and sciences—the wise legislators—the Pyramids, and other magnificent buildings—the turning of the channel of the river Nile, by the sons of Africa or of Ham, among whom learning originated, and was carried thence into Greece …”<br>— 데이비드 워커, <i>Appeal to the Coloured Citizens of the World</i>, 1829년</blockquote>
      <p>20세기 중반에는 아프리카의 고대 사회가 복합적이었음을 보여 주는 연구가 유럽 식민 열강으로부터의 자치와 독립을 요구한 아프리카인들의 주장을 뒷받침했다.</p>
      <p>그림은 기원전 3200년부터 기원후 1000년까지 하나의 띠에 사회들을 놓는다(<span style="color:var(--red)">빨강</span>은 누비아, <span style="color:var(--blue)">파랑</span>은 악숨, 짙은 회색은 이집트, 검정은 노크). 그 뒤로 메로에의 피라미드, 노크의 두상, 악숨의 석비와 동전이 있다. 연대는 대략적이다.</p>`,
    // Walker: https://docsouth.unc.edu/nc/walker/walker.html (Article II)
    cam: { target: [ST.anc + 0.4, 1.2, -0.8], az: 0, el: 38, dist: 50 }, lit: 'aksum', look: {}, scene: 'anc',
    fig: "누비아, 노크, 악숨",
  },
  {
    kicker: '1.5', title: "수단 제국: 가나, 말리, 송하이", sub: "금, 소금, 이슬람",
    body: `
      <p class="lede">7세기에서 16세기 사이에 서아프리카의 사헬에서 세 개의 큰 제국이 차례로 일어났고, 각각은 앞선 제국이 쇠퇴하면서 자라났다. <b>가나</b>(7–13세기), <b>말리</b>(13–17세기), <b>송하이</b>(15–16세기)다.</p>
      <p><b>금과 교역.</b> 이 제국들은 남쪽 광산에서 나는 <b>금</b>이 풍부했고 교역로가 만나는 곳에 있었다. 낙타 대상은 북아프리카에서 사하라를 건너 소금(타가자 같은 곳에서 채굴), 구리, 말, 천, 책을 가져왔고, 금, 상아, 콜라 열매, 노예가 된 사람들을 싣고 돌아갔다. 고대 가나는 오늘날의 모리타니와 말리에 있었으며, 1957년 독립하면서 옛 제국의 이름을 따온 오늘날의 가나 공화국에 있지 않았다.</p>
      <p><b>이슬람.</b> 북아프리카의 상인, 학자, 관리들이 대상과 함께 와서 이슬람을 들여왔고, 이슬람은 서아프리카의 도시와 궁정에 퍼졌다.</p>
      <p><b>말리.</b> ${sud("순디아타")}경 순디아타 케이타가 세운 말리는 <b>만사 무사</b>(${M.MUSA.reign} 재위, <i>mansa</i>는 만데어 사용자 사이에서 통치자를 뜻한다) 아래에서 절정에 이르렀다. 부와 사하라 횡단 교역로 덕분에 통치자들은 강한 북아프리카 말을 길러 내고 강철 무기를 살 수 있었고, 그리하여 이웃에 대한 힘을 넓혔다. 만사 무사는 말리를 교역, 학문, 문화 교류의 중심지로 만들었다. ${M.MUSA.hajj} 카이로를 거쳐 간 메카 <b>순례(하지)</b>로 그의 명성은 지중해 전역에 퍼졌고, 남유럽의 상인과 지도 제작자들은 말리의 금을 거래할 계획을 세우기 시작했다. ${M.CATALAN.y}에서 ${M.CATALAN.by}가 ${M.CATALAN.place}에 그린 <b>카탈루냐 지도첩</b>은 그가 금관을 쓰고 금빛 구를 든 모습으로 나온다. 한 유럽 지도 제작자가 본 말리의 부와 그 안에서 이슬람이 차지한 자리다.</p>
      <blockquote>“The negroes possess some admirable qualities. They are seldom unjust, and have a greater abhorrence of injustice than any other people. Their sultan shows no mercy to anyone who is guilty of the least act of it. There is complete security in their country.”<br>— 모로코의 여행가 이븐 바투타, ${M.SUD_EVENTS.find(e => e.short === 'Ibn Battuta').y}–1353년의 말리에 대해 (H. A. R. 깁 번역, 1929년)</blockquote>
      <p><b>송하이</b>는 가오에서 통치했으며 세 제국 가운데 마지막이자 가장 컸다. 소니 알리는 ${sud("Sunni Ali")} 팀북투를 점령했고, 아스키아 무함마드(1493–1528년 재위)는 제국을 넓히고 이슬람 학문을 후원했다. 포르투갈 배들이 대서양 해안을 탐험하면서 교역이 사하라에서 바다로 옮겨 가기 시작해 송하이의 부를 빼앗았고, ${sud("Tondibi")} 모로코 군대가 톤디비에서 송하이를 무찔렀다.</p>
      <p><b>연결.</b> 수단 제국들은 세네감비아에서 오늘날의 코트디부아르와 나이지리아 쪽으로 뻗어 있었다. 북아메리카로 직접 끌려온 노예가 된 아프리카인 대부분은 서아프리카와 서중앙아프리카 두 지역에서 왔다.</p>
      <p>그림은 ${M.SUD.y0}부터 ${M.SUD.y1}까지를 보여 준다. 가나(짙은 회색)가 자라났다가 사그라들고, 그 위로 말리(<span style="color:var(--red)">빨강</span>)가 일어나며, 송하이(<span style="color:var(--blue)">파랑</span>)가 가오에서 퍼져 나간다. 대상은 사하라를 건너고, ${M.MUSA.hajj}에는 만사 무사의 메카 순례길이 그려진다. 제국의 국경은 대략적이다.</p>`,
    // Ibn Battuta: Travels in Asia and Africa 1325–1354, tr. H. A. R. Gibb (London: Routledge, 1929), via https://sourcebooks.fordham.edu/source/1354-ibnbattuta.asp
    cam: { target: camAt('af', 12, 18.5), az: 0, el: 60, dist: 60 }, lit: 'mali', look: { sudan: 1 }, scene: 'sudan',
    fig: "가나, 말리, 송하이",
  },
  {
    kicker: '1.6–1.7', title: "배움의 전통, 우주관, 종교 혼합", sub: "팀북투, 그리오, 뒤섞인 신앙",
    body: `
      <p class="lede">서아프리카 제국들은 두 가지 방식으로 지식을 보존했다. 교역 도시의 책과 학교, 그리고 그리오의 기억과 공연이다.</p>
      <p><b>팀북투.</b> 말리와 이어 송하이에서 팀북투에는 책 교역, 대학, 학자 공동체가 번성해 천문학자, 수학자, 건축가, 법학자를 끌어들였다. 이곳의 모스크인 진게레베르(${M.LEARN.djinguereber}경 착공)와 상코레는 예배뿐 아니라 가르침의 장소이기도 했다. 1500년대 초 이곳을 방문한 북아프리카의 여행가 레오 아프리카누스는 이렇게 썼다.</p>
      <blockquote>“Here are great store of doctors, judges, priests, and other learned men, that are bountifully maintained at the king’s cost and charges. And hither are brought divers manuscripts or written books out of Barbary, which are sold for more money than any other merchandise.”<br>— 레오 아프리카누스, <i>A Geographical Historie of Africa</i>, 존 포리의 영어 번역, ${M.LEARN.pory} (철자는 현대화)</blockquote>
      <p><b>그리오</b>는 공동체의 역사, 전통, 관습을 간직하고 전하던 존경받는 역사가, 이야기꾼, 음악가였으며, 흔히 코라 연주에 맞춰 이야기했다. 그리오는 남성뿐 아니라 여성도 있었고, 출생, 죽음, 결혼에 관한 지식을 이야기 속에 보존했다. 만데족 그리오들은 수 세기 동안 말리의 건국자 이야기인 <b>순디아타 서사시</b>를 전해 왔다.</p>
      <p><b>우주관과 종교 혼합.</b> 일부 아프리카 사회의 통치자들이 이슬람(말리와 송하이) 또는 기독교(콩고)를 받아들이자, 백성들은 새로운 신앙을 토착 영적 신앙과 우주관에 섞는 경우가 많았다. 이것이 <b>종교 혼합</b>이다. 아프리카인들은 이렇게 뒤섞인 관습을 아메리카 대륙으로 가져갔다. 북아메리카에 도착한 노예가 된 아프리카인의 약 ${pct(M.FAITH.christian)}는 아프리카의 기독교 사회에서, 약 ${pct(M.FAITH.muslim)}는 이슬람 사회에서 왔다.</p>
      <p>서아프리카와 서중앙아프리카에서 기원을 찾을 수 있는 관습(조상 숭배, 점술, 치유, 집단 노래와 춤)은 ${M.SYNC.join(', ')} 같은 디아스포라 종교에 살아남아 있다. 노예가 된 아프리카인과 그 후손은 반란을 이끌기 전에 힘을 얻기 위해 이런 신앙의 의식을 치르기도 했다. 나이지리아 요루바족의 <b>오셰 샹고</b>는 쌍날 도끼를 든 여인이 꼭대기에 있는 춤 지팡이로, 천둥과 번개의 오리샤(신)이자 오요의 신격화된 왕인 샹고를 기린다.</p>
      <p>그림은 이렇다. 팀북투의 모스크와 필사본(<span style="color:var(--red)">빨강</span>, 이슬람과 함께 온 배움), 그리오와 청중과 오셰 샹고(<span style="color:var(--blue)">파랑</span>, 이전부터 있던 것), 그리고 하나로 꼬이는 두 가닥.</p>`,
    // Leo Africanus: The History and Description of Africa, ed. R. Brown (Hakluyt Society, 1896), vol. 3, pp. 824–825, both sentences checked against the scan's text; source: https://archive.org/download/no94v3works01hakluoft/no94v3works01hakluoft_djvu.txt
    cam: { target: [ST.learn + 1.6, 0.6, 0.2], az: 0, el: 34, dist: 29 }, lit: 'timbuktu', look: {}, scene: 'learn',
    fig: "팀북투, 그리오, 그리고 꼬임",
  },
  {
    kicker: '1.8', title: "남아프리카와 동아프리카의 문화와 교역", sub: "그레이트 짐바브웨와 스와힐리 해안",
    body: `
      <p class="lede">기원후 2천 년기에 남아프리카 내륙의 금과 인도양 교역은 짐바브웨 고원에 석조 수도를, 해안에는 부유한 도시국가들의 사슬을 세웠다.</p>
      <p><b>그레이트 짐바브웨.</b> 짐바브웨 왕국과 그 수도 그레이트 짐바브웨는 12세기부터 15세기까지 번성했다. 쇼나족은 금, 상아, 소로 부유해졌고 왕국은 스와힐리 해안의 교역과 이어져 있었다. 가장 유명한 것은 <b>석조 건축</b>으로, 모르타르 없이 맞춘 화강암 벽돌의 벽은 방어가 되었고 도시를 장거리 교역의 중심지로 만들었다. 바깥 벽이 둘레 약 ${M.ZIMB.wall} m, 높이 최대 ${M.ZIMB.h} m인 <b>대 울타리</b>는 종교와 행정 활동의 장소였으며, 높이 약 ${M.ZIMB.tower} m의 <b>원뿔형 탑</b>은 곡물 저장고를 상징했을 것이다. 이 유적은 쇼나 왕들의 위상, 자율성, 농업적 성취의 상징으로 남아 있으며 오늘날 짐바브웨라는 국가에 이름을 주었다.</p>
      <p><b>스와힐리 해안</b>(아랍어 <i>${M.SWA.name}</i>, “coasts”에서)은 소말리아에서 모잠비크까지 뻗어 있다. 모가디슈, 말린디, 몸바사, 잔지바르, 킬와, 소팔라 같은 도시국가들은 아프리카 내륙을 아랍, 페르시아, 인도, 중국 상인들과 이었다. 배는 <b>몬순</b>을 탔다. 아프리카로는 ${M.MONSOON.out}을 타고 가고, 돌아올 때는 ${M.MONSOON.home}을 탔다. 금, 상아, 구리가 나갔고 면직물, 구슬, 중국 도자기가 들어왔다. 11세기에서 15세기 사이 도시국가들은 아랍어 단어가 풍부한 반투어 공용어인 <b>스와힐리어</b>라는 공통 언어와 이슬람이라는 공통 종교로 하나가 되었다.</p>
      <blockquote>“The inhabitants are pious, honourable, and upright, and they have well-built wooden mosques.”<br>— 이븐 바투타, 1331년의 몸바사에 대해 (깁 번역, 1929년)</blockquote>
      <p><b>쇠퇴.</b> 교역 국가들의 힘은 포르투갈인을 끌어들였다. ${M.SWA.gama} 바스쿠 다 가마가 말린디에 도착한 뒤 포르투갈 함대는 ${M.SWA.kilwaSacked} 킬와와 몸바사를 약탈했고 인도양 교역을 통제하려고 요새와 정착지를 세웠다. 몸바사의 예수 요새는 ${M.SWA.fortJesus}에 뒤를 이었다.</p>
      <p>그림은 이렇다. 대 울타리가 있는 짐바브웨 왕국(<span style="color:var(--red)">빨강</span>), 소팔라와 킬와로 운반되는 금, 그리고 몬순을 따라 아라비아와 인도로 건너갔다 돌아오는 다우선을 가진 스와힐리 도시국가들(<span style="color:var(--blue)">파랑</span>)이다.</p>`,
    // Ibn Battuta on Mombasa: Gibb 1929, pp. 112–113, via https://sourcebooks.fordham.edu/source/1354-ibnbattuta.asp
    cam: { target: camAt('ind', 52, -1), az: 0, el: 62, dist: 70 }, lit: 'zimbabwe', look: {}, scene: 'swahili',
    fig: "그레이트 짐바브웨와 스와힐리 해안",
  },
  {
    kicker: '1.9–1.10', title: "콩고 왕국, 친족과 리더십", sub: "콩고의 가톨릭, 이디아 여왕과 은징가 여왕",
    body: `
      <p class="lede">서중앙아프리카의 콩고 왕국은 스스로의 방식으로 기독교를 택했고, 포르투갈과의 동맹은 이 왕국이 통제할 수 없는 대서양 노예무역으로 끌어들였다.</p>
      <p><b>개종.</b> ${K.baptism} ${K.joao}과 그의 아들 ${K.afonso}은 자발적으로 콩고를 로마 가톨릭으로 개종시켰다. 개종은 포르투갈과의 교역(${K.goods.join(', ')})과 콩고의 부를 강화했다. 귀족이 스스로 개종했고 교회가 외세의 점령과 결부되지 않았기에 기독교는 대중의 수용을 얻었고, 콩고의 놋쇠 십자가처럼 기독교 요소를 현지의 예술과 문화에 결합한 독특한 <b>아프리카 가톨릭</b>이 자라났다.</p>
      <p><b>노예무역.</b> 군사적 도움의 대가로 포르투갈 왕들은 노예무역에 대한 접근을 요구했다. 콩고의 귀족들은 여기에 가담했지만, 팔려 가는 포로의 수를 제한할 수 없었다. ${K.letter} 아폰수 1세는 포르투갈의 주앙 3세에게 편지를 보내, 포르투갈 상인들이 자유인은 물론 귀족과 왕의 친족까지 붙잡아 가서 왕국이 텅 비어 가고 있다고 호소하고, 상인 대신 사제와 교사를 보내 달라고 청했다. (이 편지는 포르투갈어로 남아 있으며, 여기에 쓴 것은 요약이다.) 서중앙아프리카는 대서양 노예무역의 전 역사를 통틀어 노예가 된 사람들의 가장 큰 공급지가 되었다.</p>
      <p><b>북아메리카로.</b> 훗날 미국이 된 땅으로 직접 끌려온 노예가 된 아프리카인의 약 4분의 1이 서중앙아프리카에서 왔고, 이들 중 다수는 도착하기 전부터 기독교인이었다. 콩고에서는 아이들에게 성인의 이름이나 태어난 요일의 이름을 붙이는 일이 많았다. 그래서 초기 아프리카계 미국인의 기독교식 이름(후안, 주앙, 존)도 아프리카에 기원이 있을 수 있으며, 이는 친족과 혈통에 대한 생각이 대서양을 건넜다는 표시다.</p>
      <p><b>친족과 여성의 힘.</b> 서아프리카와 중앙아프리카의 많은 사회는 확대된 친족으로 이어진 가족 집단으로 이루어졌고, 친족은 흔히 정치 동맹의 토대였다. 여성은 영적 지도자, 정치 자문, 시장 상인, 교육자, 농민으로 일했다.</p>
      <table class="data">
        <tr><th></th><th>베냉의 이디아 여왕</th><th>은동고와 마탐바의 은징가 여왕</th></tr>
        <tr><td>시기</td><td>1400년대 말–1500년대 초</td><td>${N.queen}–${N.died} 여왕</td></tr>
        <tr><td>역할</td><td>최초의 <i>iyoba</i>(왕의 어머니), 아들 ${M.IDIA.oba} 오바의 정치 자문</td><td>오늘날의 앙골라에 있는 은동고의 여왕, 이어 (${N.matamba}부터) 마탐바의 여왕</td></tr>
        <tr><td>전쟁에서</td><td>군대를 이끌었고, 베냉의 승리를 위해 영적인 힘과 의술 지식에 의지했다</td><td>왕국을 지키려고 포르투갈에 맞서 ${N.war}년간 게릴라전을 이끌었다. 부와 영향력을 얻으려고 포로를 거래했다. 포르투갈의 노예 생활에서 탈출한 사람들에게 은신처를 주었고, 이들은 그의 군대에 합류했다</td></tr>
        <tr><td>유산</td><td>그의 16세기 상아 펜던트 가면은 ${M.IDIA.festac} FESTAC(제2회 세계 흑인 예술 문화 축제)의 상징이 되었다</td><td>디아스포라 전역에서 정치적, 군사적 기량의 상징. 그가 죽은 뒤 거의 ${N.after}년 동안 여성들이 마탐바를 통치했다</td></tr>
      </table>
      <p>은징가는 포르투갈의 전쟁에서 사로잡힌 은동고 사람들이 ${N.virginia} 버지니아에서 영국 식민지로 끌려온 노예가 된 아프리카인의 첫 대규모 집단이 되던 바로 그때 권력을 잡았다.</p>
      <p>그림은 ${M.KO.y0}부터 ${M.KO.y1}까지를 보여 준다. <span style="color:var(--red)">빨강</span>의 아프리카 왕국들, ${K.baptism} 음반자 콩고에서 솟는 십자가, 베냉의 이디아 여왕과 은동고, 이어 마탐바의 은징가 여왕이 있고, 포르투갈의 앙골라 식민지(<span style="color:var(--blue)">파랑</span>)는 루안다(${M.ANGOLA.luanda})에서 자라나며 배들이 음핀다와 루안다에서 포로를 싣고 떠난다. 왕국들의 윤곽은 대략적이다.</p>`,
    cam: { target: camAt('af', 12, -1), az: 0, el: 60, dist: 30 }, lit: 'kongo', look: { kongo: 1 }, scene: 'kongo',
    fig: "콩고, 베냉, 은동고",
  },
  {
    kicker: '1.11', title: "세계의 아프리카인", sub: "이베리아와 대서양 섬들의 아프리카인",
    body: `
      <p class="lede">대서양 노예무역이 절정에 이르기 전에도 아프리카인과 유럽인은 교역, 외교, 학문, 신앙을 위해 서로의 땅을 오갔고, 포르투갈은 노예가 된 아프리카인이 일하는 최초의 플랜테이션 경제를 세웠다.</p>
      <p><b>교역.</b> 15세기 후반 서아프리카 왕국과 포르투갈 사이의 금, 물자, 노예가 된 사람들의 교역은 사하라 횡단 교역로를 우회하며 꾸준히 늘었다. 포르투갈은 해안에 아르갱(${M.POSTS[1].y})과 상조르제 다 미나, 곧 엘미나(${M.POSTS[3].y}) 같은 요새를 세웠다. 아프리카 왕국들은 포로 교역으로 더 부유하고 강해졌다. 노예 교역은 위계적인 서아프리카 사회의 흔한 특징이었지만, 그곳의 노예제는 대개 아메리카에서 발전한 세습적이고 인종적인 동산 노예제와는 달랐다.</p>
      <p><b>유럽의 아프리카인.</b> 교역은 더 많은 유럽인을 서아프리카로, 더 많은 사하라 이남 아프리카인을 <b>리스본</b>과 <b>세비야</b> 같은 이베리아의 항구 도시로 데려왔다. 아프리카의 엘리트, 대사, 통치자의 자녀들은 외교, 교육, 종교 사절로 지중해 도시를 방문했다. 이 도시들의 자유인과 노예가 된 아프리카인은 가사 하인, 뱃사공, 경비, 연예인, 행상으로 일했고, 일부는 기사가 되었다. 그림 <b>Chafariz d’El-Rey</b>(왕의 분수, ${ib("Chafariz")}–1580년)는 리스본의 인파를 보여 주며, ${M.IB_PEOPLE[0].name}, ${M.IB_PEOPLE[0].what.replace(/, shown.*$/, '')}가 그 사이를 말 타고 지나간다. CED의 수치로는 1500년대 리스본 인구의 ${pct(M.LISBON_SHARE.ced)}가 아프리카인이었으며, 다른 역사가들은 ${pct(M.LISBON_SHARE.low)}에 가까웠다고 추정한다. 스페인에서는 ${M.IB_PEOPLE[1].name}, ${M.IB_PEOPLE[1].what}.</p>
      <p><b>아메리카의 본보기.</b> 15세기 중반 포르투갈은 무인도였던 대서양의 <b>카보베르데</b>(${M.POSTS[2].y})와 이어 <b>상투메</b>(${M.POSTS[4].y})를 식민지로 삼아, 노예가 된 아프리카인이 일하는 면화, 쪽, 사탕수수 플랜테이션을 세웠다. 1500년까지 약 ${M.REMOVED_1500.toLocaleString('en-US')}명의 노예가 된 아프리카인이 대륙에서 이 섬들과 유럽으로 끌려갔다. 이 섬의 플랜테이션은 아메리카의 노예 노동 경제의 본보기가 되었다.</p>
      <p>그림은 ${M.IB.y0}부터 ${M.IB.y1}까지를 보여 준다. 포르투갈(<span style="color:var(--blue)">파랑</span>)이 해안을 따라 내려가고, 요새와 섬 식민지가 세워진 순서대로 솟아오르며, 카라벨선이 리스본과 엘미나 사이를 오간다. 리스본의 부두에는 그곳으로 끌려온 아프리카인들(<span style="color:var(--red)">빨강</span>)이 도시 사람들 곁에 모여 있으며, 1500년까지 아프리카에서 끌려간 5,000명마다 인물 하나다(도식적인 집계).</p>`,
    cam: { target: camAt('eu', -6, 22), az: 0, el: 62, dist: 50 }, lit: 'quay', look: {}, scene: 'iberia',
    fig: "포르투갈, 섬들, 리스본",
  },
];

const zf = k => s => { const z = M.ZONES.find(x => x.key === k); return [['zone', z.name], ['life', z.life]]; };
const empFacts = k => s => { const e = E(k), y = M.sudYear(s.c); return [['flourished', `${yt(e.d0)}–${e.d1}(약)`], ['capital', e.capital], ["표시된 연도", `${Math.round(y)}`]]; };
const koFacts = s => { const y = M.koYear(s.c), e = M.koEventAt(y); return [['year', `${Math.round(y)}`], ['latest', e ? `${e.y}: ${e.text}` : '—']]; };

export const PLATES = {
  med: { text: "지중해성 지대: 아프리카 최북단 해안과 최남단의 곶으로, 겨울은 온화하고 비가 오며 여름은 건조하다. 도식.", facts: zf('med') },
  forest: { text: "열대 우림: 콩고 분지와 기니 해안. 사람들은 콜라나무와 얌을 기르고 금을 북쪽 사바나로 교역했다. 도식.", facts: zf('forest') },
  sahel: { text: "반건조 지대: 사하라 남쪽 가장자리의 사헬, 아프리카의 뿔, 칼라하리. 이곳의 목축민은 가축을 교역했다. 도식.", facts: zf('sahel') },
  savanna: { text: "사바나 초원: 사막과 숲 사이, 니제르강 같은 강가에 있는 곡물과 소를 키우기 좋은 비옥한 땅. 인구 중심지가 이곳과 사헬에서 자랐다. 도식.", facts: zf('savanna') },
  rivers: { text: "CED의 큰 강 다섯 개: 대륙의 지역들 사이로 사람과 물자를 실어 나른 나일강, 니제르강, 콩고강, 잠베지강, 오렌지강.", facts: () => M.RIVERS.map(r => [r.name, `약 ${r.km.toLocaleString('en-US')} km`]) },
  bantu: { text: "오늘날의 나이지리아와 카메룬 접경 지대에서 기원전 1500년경부터 기원후 500년경 사이에 퍼져 나간 반투어 사용 민족. 연대와 지역은 대략적이다.", facts: s => [['year', yt(M.bantuYear(s.c))], ["오늘날의 언어", M.BANTU_TODAY.join(', ')]] },
  others: { text: "다른 어족의 땅: 북아프리카와 아프리카의 뿔의 아프로아시아어족, 사헬 일부와 나일 계곡의 나일사하라어족, 남서부의 코이산어족, 서아프리카의 다른 니제르콩고어족 언어.", facts: () => [["아프리카의 언어", M.BANTU.africaLangs]] },
  streams: { text: "교과서 설명의 두 흐름: 우림을 지나 서쪽과 남쪽으로, 우림을 돌아 동쪽 대호수 지역까지 간 뒤 남쪽으로.", facts: s => [['year', yt(M.bantuYear(s.c))], ['carried', M.BANTU_TECH.join(', ')]] },
  ghana: { text: "오늘날의 모리타니와 말리에 있던 가나는 금과 소금 교역에 세금을 매겨 부유해졌다. 여기에 그린 윤곽은 대략적이다.", facts: empFacts('ghana') },
  mali: { text: "만사 무사 치하 절정기의 말리: 대서양에서 니제르강 굽이 너머까지, 팀북투와 가오를 포함한다. 여기에 그린 윤곽은 대략적이다.", facts: empFacts('mali') },
  songhai: { text: "가오에서 통치한 송하이: 톤디비(1591년)까지 이어진 마지막이자 가장 큰 수단 제국. 여기에 그린 윤곽은 대략적이다.", facts: empFacts('songhai') },
  towns: { text: "사헬과 사하라의 도시들: 수도, 니제르강의 강 항구, 타가자의 소금 광산.", facts: () => M.TOWNS.map(t => [t.name, t.what]) },
  caravans: { text: "낙타 대상은 몇 주 만에 사하라를 건넜다. 소금과 물자는 남쪽으로, 금은 북쪽으로.", facts: () => [['south', M.GOODS.south.join(', ')], ['north', M.GOODS.north.join(', ')]] },
  hajj: { text: `${M.MUSA.hajj} 만사 무사의 메카 순례. 대규모 대상과 많은 금을 이끌었고, 카이로에서 말리를 지중해 전역에 알렸다.`, facts: () => [['year', `${M.MUSA.hajj}`], ["경유지", "왈라타, 투아트, 카이로"], ["카탈루냐 지도첩", `${M.CATALAN.y}`]] },
  kongo: { text: "콩고강 하구 남쪽의 콩고 왕국, 수도는 음반자 콩고. 여기에 그린 윤곽은 대략적이다.", facts: koFacts },
  ndongo: { text: "콴자강 유역의 은동고, 은골라의 왕국. 은징가는 1624년부터 이곳을 통치했고, 포르투갈에 밀려 동쪽으로 간 뒤 1631년부터 마탐바를 통치했다. 윤곽은 대략적이다.", facts: koFacts },
  benin: { text: "베냉 왕국(오늘날의 나이지리아에 있으며 현재의 베냉 공화국이 아님). 베냉시티에서 오바가 통치했다.", facts: () => [['iyoba', "최초의 이디아 여왕"], ["Oba", M.IDIA.oba]] },
  angola: { text: "포르투갈의 앙골라 식민지. 루안다(1576년)에서 콴자강을 따라 올라가며, 은동고와의 전쟁과 노예무역 위에 세워졌다.", facts: koFacts },
  cross: { text: "콩고의 가톨릭: 1491년 은징가 아 은쿠우 왕과 그의 아들이 받아들였다. 콩고에서 만든 십자가는 기독교와 콩고의 형식을 섞었다.", facts: () => [['baptism', `${K.baptism}`], ["Afonso I", K.afonsoReign]] },
  idia: { text: "베냉 최초의 이요바(왕의 어머니) 이디아 여왕: 아들 에시기 오바의 조언자로서 군대를 이끌었고 전쟁에서 영적 지식과 의술 지식을 썼다.", facts: () => [['war', `이다 전쟁, ${M.IDIA.war}`], ['FESTAC', `${M.IDIA.festac}`]] },
  njinga: { text: "은동고와 마탐바의 은징가 여왕: 외교관, 장군, 거의 사십 년간의 여왕. 약 30년 동안 포르투갈과 싸웠다.", facts: () => [['queen', `${N.queen}–${N.died}`], ["Matamba", `from ${N.matamba}`], ["포르투갈과의 화평", `${N.treaty}`]] },
  slaveships: { text: "배들은 콩고 하구의 음핀다에서, 나중에는 루안다에서 포로를 싣고 대서양을 건넜다. 서중앙아프리카는 이 무역 전체에서 가장 큰 공급지였다.", facts: () => [["미국으로", "약 4분의 1이 서중앙아프리카에서 왔다"]] },
  anctime: { text: "하나의 띠에 놓은 아프리카의 고대 사회, 기원전 3200년–기원후 1000년. 기간은 대략적이다.", facts: s => { const y = M.ancYear(s.c), e = M.ancEventAt(y); return [['year', yt(y)], ['latest', e ? e.text : '—']]; } },
  meroe: { text: "후대 쿠시의 수도 메로에: 이집트의 것보다 가파르고 작으며 각각 제물 예배당이 딸린 왕실 피라미드. 철 제련의 중심지이자 자체 문자가 있었다.", facts: () => [['pyramids', `about ${M.MEROE.pyramids}`], ['script', M.MEROE.script]] },
  nok: { text: "노크의 테라코타 두상: 사실적이며 정교한 머리 모양과 뚫린 눈이 있다. 노크는 서아프리카에서 가장 먼저 제철을 한 사회 가운데 하나였다.", facts: () => [['dated', "기원전 900년경–기원후 200년경"], ['iron', "기원전 500년경부터"]] },
  aksum: { text: "악숨의 화강암 석비는 가짜 문과 창이 있는 여러 층 건물처럼 새겨져 왕실 무덤을 표시했다.", facts: () => [["악숨의 오벨리스크", `약 ${M.AKSUM.stela} m`], ["대석비(쓰러짐)", `약 ${M.AKSUM.greatStela} m`]] },
  coin: { text: "에자나 왕의 동전. 악숨은 자체 동전을 주조했고, 에자나가 개종한 뒤에는 십자가가 새겨졌다.", facts: () => [["동전 시작", "기원후 200년대 후반"], ["에자나가 개종한다", `about ${M.AKSUM.ezana}`]] },
  timbuktu: { text: "팀북투의 모스크는 진흙 벽돌에 야자나무 말뚝(토론)을 비계로 꽂아 만들며, 덧바를 때 발판으로 쓴다. 진게레베르와 상코레는 모스크이자 학교였다.", facts: () => [["Djinguereber", `${M.LEARN.djinguereber}경 착공`], ["레오 아프리카누스", "1500년대 초 방문"]] },
  books: { text: "필사본: 법, 신학, 천문학, 수학, 의학 서적이 팀북투에서 사고, 베끼고, 가르쳐졌고, 많은 수가 가문 도서관에 남아 있다.", facts: () => [['traded', "다른 어떤 상품보다 더 비싸게 (레오 아프리카누스)"]] },
  griot: { text: "코라를 든 그리오: 여성도 남성도 있는 역사가, 이야기꾼, 음악가로, 공동체의 역사와 출생, 죽음, 결혼을 간직한다.", facts: () => [['epic', "말리의 건국자 순디아타"], ['instrument', "코라, 하프 류트"]] },
  wand: { text: "오셰 샹고, 요루바족의 춤 지팡이: 손잡이, 여인, 그리고 그 머리 위에 천둥의 오리샤이자 오요의 신격화된 왕 샹고의 쌍날 도끼가 있다.", facts: () => [['people', "요루바족(나이지리아)"], ['orisha', "샹고"]] },
  braid: { text: "종교 혼합: 아프리카에서 이슬람과 기독교가 토착 우주관과 섞였고, 이렇게 섞인 신앙이 아메리카 대륙으로 건너갔다.", facts: () => [["기독교 사회에서", pct(M.FAITH.christian)], ["이슬람 사회에서", pct(M.FAITH.muslim)], ["아메리카 대륙에서", M.SYNC.join(', ')]] },
  zimbabwe: { text: "잠베지강과 림포포강 사이 고원 위의 짐바브웨 왕국. 여기에 그린 윤곽은 대략적이다.", facts: () => [['flourished', `${M.ZIMB.from}–${M.ZIMB.to}`], ['people', "쇼나족"], ['wealth', "금, 상아, 소"]] },
  enclosure: { text: "대 울타리: 좁은 안쪽 통로와 원뿔형 탑이 있는 마른 돌담의 타원형으로, 종교와 행정 생활을 위한 곳이다.", facts: () => [["바깥 성벽", `둘레 약 ${M.ZIMB.wall} m, 높이 최대 ${M.ZIMB.h} m`], ['tower', `약 ${M.ZIMB.tower} m`], ['population', M.ZIMB.pop]] },
  swahili: { text: "스와힐리 도시국가: 모가디슈에서 소팔라까지, 이슬람을 믿고 스와힐리어를 쓰며 서로 독립한 항구들.", facts: () => [['language', "스와힐리어(반투어)"], ['religion', "이슬람교"], ["포르투갈에 약탈당함", `${M.SWA.kilwaSacked}`]] },
  ports: { text: "인도양 교역의 다른 해안: 아덴, 호르무즈, 캄베이, 캘리컷, 그리고 그 너머의 중국.", facts: () => M.PORTS.map(p => [p.name, `북위 ${p.lat.toFixed(1)}°`]) },
  dhows: { text: "널빤지를 꿰매 만든 범선 다우는 몬순을 타고 건넜다. 아프리카로는 북동 몬순으로, 돌아올 때는 남서 몬순으로.", facts: s => [['now', M.frac(s.c / (M.RUN / 2)) < 0.5 ? "아프리카로 항해" : "돌아오는 항해"], ['out', M.SWA_GOODS.out.join(', ')], ['in', M.SWA_GOODS.in.join(', ')]] },
  gold: { text: "짐바브웨 고원의 금은 소팔라로, 그리고 해안을 따라 킬와로 운반되었고, 킬와는 이 교역을 장악해 부유해졌다.", facts: () => [['route', "그레이트 짐바브웨 – 소팔라 – 킬와"]] },
  portugal: { text: "1440년대부터 서아프리카와의 대서양 교역을 이끈 포르투갈.", facts: s => { const y = M.ibYear(s.c), e = M.ibEventAt(y); return [['year', `${Math.round(y)}`], ['latest', e ? e.text : '—']]; } },
  spain: { text: "카스티야와 아라곤: 세비야도 리스본처럼 노예와 자유인을 합친 아프리카 인구가 많았다.", facts: () => [['port', "세비야"]] },
  voyage: { text: "아르갱에서 기니만과 상투메까지 서아프리카 해안을 따라 내려간 포르투갈의 항해.", facts: s => [['year', `${Math.round(M.ibYear(s.c))}`]] },
  posts: { text: "포르투갈의 요새와 섬 식민지. 무인도였던 카보베르데와 상투메에는 노예가 된 아프리카인이 일하는 플랜테이션이 세워졌다.", facts: () => M.POSTS.filter(p => !p.pt).map(p => [p.name, `${p.y}`]) },
  shuttle: { text: "리스본과 엘미나 사이의 항로: 금과 포로는 북쪽으로, 천, 금속 제품, 말은 남쪽으로.", facts: () => [["엘미나", `${M.POSTS[3].y}`]] },
  quay: { text: "리스본의 아프리카인: 하인, 뱃사공, 경비, 행상, 연예인, 소수의 기사, 노예와 자유인. 뒷줄은 1500년까지 아프리카에서 끌려간 사람 수이며, 인물 하나가 5,000명(도식).", facts: s => [["1500년까지 끌려감", `about ${M.REMOVED_1500.toLocaleString('en-US')}`], ["리스본에서 차지한 비율", `${pct(M.LISBON_SHARE.low)}–${pct(M.LISBON_SHARE.ced)}(추정)`], ['year', `${Math.round(M.ibYear(s.c))}`]] },
};
