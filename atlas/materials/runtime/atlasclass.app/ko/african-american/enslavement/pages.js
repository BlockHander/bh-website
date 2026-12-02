// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js. Quotations are from public-domain texts, each
// checked against the archive named in the comment beside it.
import * as M from './model.js';
import { ST } from './world.js';

const n = M.n, pct = x => `${Math.round(x * 100)}%`;
const T = M.TRADE, C1790 = M.CENSUS[0], C1860 = M.CENSUS.at(-1);
const flag = i => `${M.FLAGS[i][0]}(${(M.FLAGS[i][1] / 1e6).toFixed(1)}백만)`;
const NOLOOK = { trade: 0, dom: 0, revolt: 0, maroon: 0, emig: 0, ugrr: 0 };
const look = k => ({ ...NOLOOK, [k]: 1 });

export const PAGES = [
  {
    kicker: '2.1–2.2', title: "아프리카 탐험가들과 미국으로 향한 노예 무역", sub: "2단원: 자유, 노예제, 저항, 16세기–1865년",
    body: `
      <p class="lede">아메리카에 처음 온 아프리카인들은 정복의 병사, 노예 노동자, 자유로운 숙련 노동자 등 여러 역할로 왔다. 한 세기 안에 대서양 노예 무역은 아프리카인을 아메리카로 건너가는 가장 큰 집단으로 만들었고, 이 무역은 350년 넘게 이어졌다.</p>
      <p><b>정복에 나선 아프리카인.</b> 콩고 왕국에서 태어난 <b>후안 가리도</b>는 자유인으로 리스본을 거쳐 스페인에 왔고 스페인군에서 복무했다. ${M.GARRIDO.florida}년 후안 폰세 데 레온의 원정대와 함께 오늘날의 플로리다로 항해했는데, 훗날 미국이 된 땅에 닿은 최초의 아프리카인으로 알려져 있다. 그는 원주민을 정복하는 전쟁에서 군인으로 싸우며 자유를 지켰다. ${M.ESTEVANICO.from} 출신의 노예가 된 무슬림 <b>에스테바니코</b>(에스테반)는 ${M.ESTEVANICO.forced}년 난파한 스페인 원정대의 생존자 네 명 중 한 명이었다. 치료사, 길잡이, 통역사로서 텍사스와 남서부를 가로질렀고, 스페인에 맞서던 주니족에게 죽임을 당했다. 그러나 대부분의 아프리카인은 광산과 농장의 노예 노동자로 와서 유럽인을 위해 이익을 만들어 냈다.</p>
      <p><b>규모.</b> ${T.years[0]}년부터 ${T.years[1]}년 사이에 약 ${(T.embarked / 1e6).toFixed(1)}백만 명의 아프리카인이 아메리카행 배에 강제로 실렸고, 알려진 항해만 약 ${n(T.voyages)}회였으며, 약 ${(T.landed / 1e6).toFixed(1)}백만 명이 항해에서 살아남았다. 1800년대 이전에는 아프리카에서 온 사람이 아메리카에 온 다른 어느 지역 사람보다 많았다. 가장 많이 실어 나른 다섯 나라는 ${flag(0)}, ${flag(1)}, ${flag(2)}, ${flag(3)}, ${flag(4)}였다.</p>
      <p><b>미국으로.</b> 살아남은 사람 가운데 약 ${pct(T.usShare)}, 대략 ${n(T.usArrived)}명만이 아프리카에서 훗날 미국이 된 땅으로 곧바로 끌려왔고, 대부분은 브라질과 카리브해로 갔다. 곧바로 온 사람의 ${pct(T.charleston)}는 이 무역의 중심지인 사우스캐롤라이나의 <b>찰스턴</b>에 내렸다.</p>
      <table class="data">
        <tr><th>아프리카 지역</th><th>미국 도착자 중 비율</th></tr>
        ${M.REGIONS.map(r => `<tr><td>${r.name}</td><td>${r.share}%</td></tr>`).join('')}
      </table>
      <p>세네감비아와 서중앙아프리카(앙골라)가 합쳐서 거의 절반을 공급했다. 포로들은 <b>월로프</b>, <b>아칸</b>, <b>이그보</b>, <b>요루바</b> 등 여러 민족 출신이었고, 거의 절반은 이슬람교나 기독교가 퍼져 있던 지역에서 왔다. 각 집단이 어디에 정착했는지가 남부 흑인 공동체마다 아프리카의 언어, 관습, 신앙이 섞이는 모습을 결정했다.</p>
      <p>그림: 도착자 비율만큼 <span style="color:var(--red)">붉게</span> 솟은 지역들, 하나씩 그려지는 찰스턴행 항로, 그리고 대부분의 포로가 도착한 <span style="color:var(--blue)">푸른</span> 브라질과 카리브해.</p>`,
    cam: { target: [ST.atl + 0.2, 0, 0.4], az: 0, el: 62, dist: 74 }, lit: 'crossings', look: look('trade'), scene: 'trade',
    fig: "미국이 된 땅으로 향한 무역",
  },
  {
    kicker: '2.3–2.4', title: "포획, 중간 항로, 바다 위의 저항", sub: "세 단계의 여정과 노예선",
    body: `
      <p class="lede">Captives endured a journey in three parts: capture and a march to the coast, the Middle Passage across the Atlantic, and a “final passage” to the place they would be made to work.</p>
      <table class="data">
        <tr><th>passage</th><th>what it meant</th></tr>
        ${M.JOURNEY.map(j => `<tr><td>${j.name}</td><td>${j.time}</td></tr>`).join('')}
      </table>
      <p><b>Africa.</b> The trade raised the reward for violence: rulers and raiders seized neighbors and war captives to sell, sometimes armed with guns bought from Europeans. Some coastal states grew rich on the trade while interior societies lived under constant threat of capture, and communities lost the people who would have led them, raised families and carried on their traditions.</p>
      <p><b>The Middle Passage</b> could last up to ${M.BROOKS.days} days. Captives were beaten, starved, raped and crowded below decks among disease; about ${pct(M.DIED)} of those embarked died on the way (${n(T.embarked)} embarked, ${n(T.landed)} landed, by SlaveVoyages’ estimates). <b>Olaudah Equiano</b>, describing his own crossing in 1789, recalled the hold’s stench and his despair: “I now wished for the last friend, death, to relieve me.” When he refused to eat, he was flogged.</p>
      <p><b>Resistance at sea.</b> Captives resisted individually and together: hunger strikes, leaping overboard rather than live enslaved, and revolts organized across differences of language. Resistance made the trade costlier and more dangerous, and ships were built for it, with barricades, nets and guns. In ${M.AMISTAD.revolt} <b>${M.AMISTAD.leader}</b>, a ${M.AMISTAD.people} man from ${M.AMISTAD.from}, led the captives of the schooner <i>La Amistad</i> to take the ship; after two years in the courts the Supreme Court declared them free (${M.AMISTAD.decision}), a case that won the cause of abolition public sympathy.</p>
      <p><b>The diagram.</b> Abolitionists circulated the plan of the Liverpool ship <i>Brooks</i> (${M.BROOKS.year}) to show the Middle Passage’s inhumanity. It packs ${M.BROOKS.drawn} people into rows like cargo, yet diagrams like it showed only about half the number such ships carried, and left out the barricades, nets and force-feeding instruments used against resistance. Black artists since, such as Willie Cole in his woodblock <i>Stowage</i> (1997), have reworked the image to honor the ancestors.</p>
      <p><b>Writing back.</b> Formerly enslaved Africans answered in poems and in a new genre, the <b>slave narrative</b>: history, literature and political argument at once, written to end the trade, show Black humanity and claim a place in American society. Phillis Wheatley, the first African American to publish a book of poetry (${M.WHEATLEY.published}), wrote:</p>
      <!-- Phillis Wheatley, Poems on Various Subjects, Religious and Moral (London, 1773): https://www.gutenberg.org/ebooks/409 -->
      <blockquote>’Twas mercy brought me from my Pagan land,<br>Taught my benighted soul to understand<br>That there’s a God, that there’s a Saviour too:<br>Once I redemption neither sought nor knew.<br>Some view our sable race with scornful eye,<br>“Their colour is a diabolic die.”<br>Remember, Christians, Negroes, black as Cain,<br>May be refin’d, and join th’ angelic train.</blockquote>
      <p>Readers still debate the poem: it thanks providence for the crossing, yet its last lines rebuke white Christians who scorn Black people, claiming spiritual equality.</p>
      <!-- Equiano, The Interesting Narrative (1789), ch. 2: https://www.gutenberg.org/ebooks/15399 -->`,
    cam: { target: [ST.ship + 1.6, 0.6, 0.6], az: 0, el: 50, dist: 44 }, lit: 'captives', look: {}, scene: 'ship',
    fig: "평면도로 본 노예선",
  },
  {
    kicker: '2.5', title: "노예 경매와 국내 노예 무역", sub: "“제2의 중간 항로”",
    body: `
      <p class="lede">After Congress banned bringing enslaved people from abroad in ${M.IMPORT_BAN}, the trade turned inward. Over a million African Americans were sold from the upper South to the cotton and sugar lands of the lower South: the largest forced migration in American history.</p>
      <p>With imports banned, the enslaved population grew mainly through births, and the demand for laborers in the <b>lower South</b> (South Carolina, Georgia, Florida, Alabama, Mississippi, Louisiana and Texas) made enslaved people there especially valuable as commodities. Traders bought people in the <b>upper South</b>, in states like Virginia, Maryland, Kentucky, Tennessee and Missouri, and moved them south in chained columns called <b>coffles</b>, marching hundreds of miles, or by ship round Florida to New Orleans. The removal of Indigenous nations, as on the Trail of Tears, opened the land they were forced onto.</p>
      <p>About ${n(M.DOM.moved)} people were displaced this way between ${M.DOM.from} and ${M.DOM.to}: about ${M.DOM_RATIO.toFixed(1)} times the roughly ${n(T.usArrived)} who had come straight from Africa. Historians call it the <b>Second Middle Passage</b>. It broke up families, as children, spouses and parents were sold apart.</p>
      <p><b>The auction.</b> At auctions enslavers wielded the law and the doctrine of white supremacy over people’s bodies and minds: people were stripped and inspected, and those who resisted sale could be whipped in front of their families. Broadsides like one for an auction at the Charleston courthouse (1859) listed people by name and age alongside livestock and goods.</p>
      <p><b>Writing against it.</b> African American writers described the sale of human beings to counter the claim that slavery was benign. <b>Solomon Northup</b>, a free New Yorker kidnapped in Washington in 1841 and sold to Louisiana, told in <i>Twelve Years a Slave</i> (1853) of being driven to “Freeman’s slave pen” in New Orleans and sold there, separated from the other captives he had come to know.</p>
      <!-- Solomon Northup, Twelve Years a Slave (1853): https://www.gutenberg.org/ebooks/45631 -->
      <p>The figure: the upper South in <span style="color:var(--blue)">blue</span>, which sold people; the lower South in <span style="color:var(--red)">red</span>, which bought them; and the routes south, on foot and by sea.</p>`,
    cam: { target: [ST.atl - 8.2, 0, -4.3], az: 0, el: 58, dist: 28 }, lit: 'coffles', look: look('dom'), scene: 'dom',
    fig: "국내 노예 무역",
  },
  {
    kicker: '2.6', title: "노동, 문화, 경제", sub: "면화, 인구 조사, 부를 쥔 사람들",
    body: `
      <p class="lede">노예가 된 사람들과 그들의 노동은 남부와 북부를 가리지 않고 미국 경제의 토대였다. 그러나 그들과 후손은 자신들이 구현하고 만들어 낸 부에서 배제되었다.</p>
      <table class="data">
        <tr><th></th><th>작물</th><th>일하는 방식</th><th>거기서 생겨난 것</th></tr>
        ${M.SYSTEMS.map(s => `<tr><td>${s.name}</td><td>${s.crops}</td><td>${s.how}</td><td>${s.culture}</td></tr>`).join('')}
      </table>
      <p><b>집단 노동제</b>에서 노예들은 감독관의 감시 아래 해 뜰 때부터 질 때까지 함께 일했고, 속도를 맞추려고 당김음 리듬의 노동요를 만들었다. 저지대에서 쌀과 인디고에 쓰인 <b>과업제</b>에서는 감시를 덜 받으며 하루 할당량만큼 혼자 일했고, 이는 크리올어인 <b>걸라어</b> 같은 아프리카에 뿌리를 둔 관습이 이어지는 데 도움이 되었다.</p>
      <p><b>면화와 인구 조사.</b> 일라이 휘트니의 조면기(${M.GIN})는 남부 전역에서 단섬유 면화를 수익성 있게 만들었고, 생산량은 ${M.COTTON[0][0]}년 ${n(M.COTTON[0][1] * 1000)} 베일에서 ${M.COTTON.at(-1)[0]}년 ${n(M.COTTON.at(-1)[1] * 1000)} 베일로 치솟았다. 노예 인구는 ${C1790[0]}년 ${n(C1790[2])}명에서 ${C1860[0]}년 ${n(C1860[2])}명으로, 약 ${M.GROWTH.toFixed(1)}배가 되었다.</p>
      <table class="data">
        <tr><th>인구 조사</th><th>노예</th><th>자유 흑인</th></tr>
        ${M.CENSUS.map(([y, f, e]) => `<tr><td>${y}</td><td>${n(e)}</td><td>${n(f)}</td></tr>`).join('')}
      </table>
      <p><b>북부와 남부.</b> 노예제는 두 지역을 하나로 묶었다. 북부의 은행, 보험사, 해운업자, 방직 공장은 노예들이 기른 면화로 이익을 얻었고, 그래서 아프리카 무역에는 거의 참여하지 않은 도시들도 노예제 경제의 혜택을 보았다. 또 노예들은 임금을 받지 못했고 재산을 소유할 법적 권리도 없었기 때문에, 노예제는 그것이 끝난 뒤에도 오래도록 이어진 인종에 따른 부의 격차를 굳혀 놓았다.</p>
      <p>그림: 모눈종이 위의 인구 조사, 노예는 <span style="color:var(--red)">붉게</span>(250,000명마다 앞쪽에 인물 하나), 자유 흑인은 회색으로, 면화는 <span style="color:var(--blue)">푸르게</span>(250,000 베일마다 한 베일).</p>`,
    cam: { target: [ST.eco, 2.4, 0.8], az: 0, el: 20, dist: 31 }, lit: 'enslavedpop', look: {}, scene: 'eco',
    fig: "면화와 인구 조사, 1790–1860년",
  },
  {
    kicker: '2.7–2.8', title: "노예제와 미국 법, 인종의 사회적 구성", sub: "노예법, 주요 판례, partus sequitur ventrem",
    body: `
      <p class="lede">Law made slavery what it was in the United States: race-based, inherited and lifelong. Codes and court decisions sorted people by race and tied freedom, rights and citizenship to it.</p>
      <p><b>Partus sequitur ventrem.</b> English common law gave a child its father’s status. In 1656 <b>Elizabeth Key</b>, daughter of an enslaved African mother and a free English father, sued for her freedom in Virginia and won. Six years later Virginia’s assembly settled “doubts” about such children:</p>
      <!-- Laws of Virginia, Act XII, December 1662 (Hening, Statutes at Large, vol. 2, p. 170), via Encyclopedia Virginia: https://encyclopediavirginia.org/primary-documents/negro-womens-children-to-serve-according-to-the-condition-of-the-mother-1662/ -->
      <blockquote>“all children borne in this country shalbe held bond or free only according to the condition of the mother”</blockquote>
      <p>The rule made slavery hereditary through enslaved women. It denied enslaved parents any claim to their children, let enslavers disown the children they fathered, most often through rape, and turned enslaved women’s reproductive lives into a source of profit.</p>
      <p><b>Slave codes</b> across the Americas, from Virginia’s (1705) to French Louisiana’s <b>Code Noir</b> (1724) and Spain’s Código Negro, restricted movement, gatherings, weapons and even fine clothing. After the <b>Stono Rebellion</b> (1739) South Carolina’s <b>Negro Act of 1740</b> forbade enslaved people to gather, drum, learn to read or travel abroad, presumed all Black people enslaved, and condemned to death any enslaved person who struck a white person even in self-defense. Free states, too, kept Black people down: some barred them from entering, others from voting (New York) or testifying against white people (Ohio); before the Fifteenth Amendment (1870) only Wisconsin and Iowa had let Black men vote.</p>
      <p><b>The Constitution</b> (1787) protected slavery without naming it: Article I counted “three fifths of all other Persons” for representation, and Article IV required the return of any “Person held to Service or Labour” who escaped to another state. The word “slavery” entered the Constitution only with the Thirteenth Amendment (1865), which abolished it.</p>
      <p><b>Dred Scott v. Sandford</b> (${M.DRED.decided}). Dred Scott, enslaved, sued for freedom on the ground that he had lived on free soil. The Supreme Court ruled ${M.DRED.vote} that no Black person, enslaved or free, was or could ever be a citizen. Chief Justice ${M.DRED.chief} wrote that people of African descent had long been</p>
      <!-- Dred Scott v. Sandford, 60 U.S. 393 (1857), opinion of the Court: https://www.law.cornell.edu/supremecourt/text/60/393 -->
      <blockquote>“regarded as beings of an inferior order, and altogether unfit to associate with the white race, either in social or political relations; and so far inferior, that they had no rights which the white man was bound to respect”</blockquote>
      <p><b>Race as a social construction.</b> African American Studies, like biology, treats race as socially constructed, not a clear biological division: there is more genetic variation within so-called races than between them. Racial categories grew up alongside slavery. The law, not skin color alone, defined who was Black, and states differed on how much ancestry counted until the later “one-drop rule” classed anyone with any African ancestry as Black (<b>hypodescent</b>), denying many African Americans their European and Indigenous heritage.</p>`,
    cam: { target: [ST.law + 1.6, 0.5, 1.8], az: 0, el: 26, dist: 66 }, lit: 'timeline', look: {}, scene: 'law',
    fig: "법, 1650–1870년",
  },
  {
    kicker: '2.9–2.10', title: "아프리카계 미국인 문화의 형성, 흑인의 자긍심과 명칭", sub: "음악, 공예, 언어, 그리고 이름의 문제",
    body: `
      <p class="lede">수많은 아프리카 민족과, 유럽인 및 원주민 이웃과의 만남에서 노예가 된 사람들은 새로운 문화를 만들어 냈다. 아프리카계 미국인의 문화였다.</p>
      <p><b>공예와 기억.</b> 아프리카계 미국인은 아프리카의 미감을 도자기에 가져왔고 퀼트를 이야기와 기억의 매체로 만들었다. 사우스캐롤라이나 에지필드에서 노예로 살던 도공 <b>데이비드 드레이크</b>(“Dave”)는 1858년의 것처럼 큰 석기 항아리에 서명하고 날짜를 적었으며, 일부에는 시구를 새겼다. 당시 그 주는 노예에게 글을 가르치는 일을 범죄로 정하고 있었다. 저지대의 감아 올린 향모 <b>쌀 키 바구니</b>는 세네감비아의 형태를 따른다.</p>
      <p><b>악기와 음악.</b> 노예 음악가들은 박과 가죽으로 서아프리카 악기를 다시 만들었다. 딸랑이, 북, <b>밴조</b>였다. 이들은 기독교 찬송가를 아프리카의 연주 방식(<b>콜 앤드 리스폰스</b>, 박수, 즉흥 연주, 당김음)과 섞어 영가를 만들었고, 이는 가스펠과 블루스의 토대가 되었다. 루이지애나의 세네감비아인과 서중앙아프리카인은 블루스를 빚었는데, 그 음악 체계는 세네감비아의 <i>fodet</i>와 일치한다.</p>
      <p><b>영가</b>(슬픔의 노래, 희년의 노래라고도 한다)는 고난과 희망을 노래했고, 신앙과 공동체를 살려 두었으며, 암호 같은 뜻도 실었다. 해방을 노래하는 곡은 지하철도로 도망칠 계획을 알리는 신호가 될 수 있었다. <b>언어</b>도 섞였다. 여러 언어 사이에서 교역하던 아프리카인들은 서아프리카어와 유럽어를 섞어 <b>걸라어</b> 같은 크리올어를 만들었다.</p>
      <p><b>우리를 무엇이라 부를 것인가.</b> 1820년대 후반까지 미국에서 아프리카계 사람들을 가장 흔히 부른 이름은 “African”이었고, 아프리카 감리교 감독교회 같은 자유 흑인 기관들이 고른 이름이었다. 그러다 자유 흑인을 아프리카로 보내려고 백인 지도자들이 세운 <b>미국 식민 협회</b>(${M.ACS})가 그 이름을 무기로 만들었다. 많은 사람은 자신들이 미국인임을 강조하며 응답했고, <i>Freedom’s Journal</i>(${M.FREEDOMS_JOURNAL}), <i>The Liberator</i>, <i>The Colored American</i>에 보낸 편지와 ${M.CONVENTIONS}년부터의 유색인 대회에서 “Colored American” 같은 이름을 논의했다. 이후 세대는 Afro-American, Black, African American을 골랐다.</p>
      <table class="data">
        <tr><th>이름</th><th>쓰이기 시작한 때</th></tr>
        ${M.NAMES.map(x => `<tr><td>${x.name}</td><td>${x.era}</td></tr>`).join('')}
      </table>
      <p>그림: 아프리카에서 가져온 형태는 <span style="color:var(--red)">붉게</span>(밴조, 북, 감아 올린 바구니), 아메리카에서 새로 만든 형태는 <span style="color:var(--blue)">푸르게</span>(퀼트, 드레이크의 항아리), 그 뒤로 순서대로 떠오르는 이름들(연도는 대략).</p>`,
    cam: { target: [ST.cult, 0.9, -0.4], az: 0, el: 24, dist: 34 }, lit: 'african', look: {}, scene: 'cult',
    fig: "공예, 음악, 이름",
  },
  {
    kicker: '2.11–2.13', title: "스토노, 포트 모세, 아이티, 미국의 반란", sub: "피난처와 반란",
    body: `
      <p class="lede">노예가 된 사람들은 날마다 저항했고, 때로는 봉기했다. 스페인령 플로리다의 자유 제안, 아이티 혁명, 흑인 교회의 신앙이 모두 이 투쟁에 힘을 보탰다.</p>
      <p><b>일상의 저항.</b> 노예들은 일을 늦추고, 도구를 부수고, 음식을 가져가고, 도망쳤다. 교회는 공동체를 모아 축하하고, 애도하고, 소식을 나누게 했으며 북부에서는 조직하게 했다. 이런 일상의 행동이 노예제 폐지로 향하는 더 큰 운동을 떠받쳤다.</p>
      <p><b>스페인령 플로리다.</b> 1600년대부터 캐롤라이나와 조지아에서 노예 생활을 피해 달아난 사람들이 세인트오거스틴(1565년 건설)으로 도망쳤고, 스페인은 가톨릭으로 개종한 이들에게 자유를 주었다. ${M.MOSE.y}년 총독은 야마시 전쟁에서 영국에 맞서 싸운 세네감비아 출신 <b>프란시스코 메넨데스</b>를 앞세워 <b>그라시아 레알 데 산타 테레사 데 모세</b>를 세웠다. 오늘날 미국 땅에서 처음 공인된 자유 흑인 마을인 포트 모세였다.</p>
      <p><b>스토노</b>(${M.STONO.y}). 그 약속에 부분적으로 자극받아 앙골라 지역 출신 <b>짐미</b>는 사우스캐롤라이나에서 ${M.STONO.rebels}명의 노예를 이끌었다. 이들 중 다수는 콩고 왕국에서 온 포르투갈어를 쓰는 가톨릭 신자였고, 플로리다로 행진하며 농장을 불태웠다. 식민지는 반란을 진압하고 ${M.STONO.code}년의 가혹한 법을 통과시켰으며, 플로리다를 침공해 ${M.MOSE.destroyed}년에 포트 모세를 파괴했다.</p>
      <p><b>아이티</b>(${M.HAITI.from}–${M.HAITI.to}). 식민 지배와 노예제를 가진 정부를 무너뜨린 유일한 노예 반란은 프랑스의 가장 부유한 식민지 생도맹그를 흑인 공화국 아이티로 바꾸었다. 노예제가 없는, 아메리카에서 두 번째로 독립한 나라였다. 마룬들이 소식을 퍼뜨리고 공격을 이끌었고, 싸운 이들 중 다수는 콩고 내전의 병사였다. 전쟁의 비용 때문에 나폴레옹은 루이지애나를 미국에 팔았고(${M.HAITI.louisiana}), 미국 영토는 거의 두 배로 커졌으며 노예제가 퍼질 땅이 열렸다. 프랑스는 ${M.HAITI.abolished[0]}년부터 ${M.HAITI.abolished[1]}년까지 제국 전역에서 노예제를 폐지했고, 설탕 생산은 쿠바, 브라질, 미국으로 옮겨 갔다. 노예 소유주가 노예를 데리고 온 피난민이 볼티모어, 뉴욕, 필라델피아에 닿았고, 이는 외국인·선동 금지법(1798) 통과를 부른 공포를 키웠다. 아이티는 독립을 승인받는 대가로(${M.HAITI.indemnity}) 프랑스에 약 ${M.HAITI.years}년 동안 배상금을 냈다. 많은 아프리카계 미국인에게 아이티는 미국 독립혁명이 지키지 않은 약속을 보여 주었고, 흑인의 자유와 주권의 상징으로 남았다.</p>
      <p><b>미국의 반란.</b> ${M.REVOLTS[0].y}년 산토도밍고에서 사우스캐롤라이나–조지아 해안의 스페인 식민지로 끌려온 아프리카인들이 오늘날 미국 땅에서 알려진 가장 이른 반란을 일으키고 근처 원주민 공동체로 달아났다. ${M.DESLONDES.y}년 아이티에 자극받은 <b>찰스 데슬롱드</b>는 <b>저먼 코스트 봉기</b>에서 최대 ${M.DESLONDES.people}명을 이끌고 뉴올리언스로 향했고, 이는 미국 땅에서 가장 큰 봉기였으나 폭력적으로 진압되었다. 신앙은 <b>덴마크 베시</b>가 계획한 찰스턴의 봉기(1822)와 버지니아의 <b>냇 터너</b>의 반란(1831)을 이끌었다. ${M.CREOLE.y}년 <b>매디슨 워싱턴</b>은 버지니아에서 뉴올리언스로 가던 노예선 <i>Creole</i>호에서 선상 반란을 이끌고 배를 영국이 노예제를 폐지한(${M.CREOLE.britishAbolition}) 바하마로 몰았고, ${M.CREOLE.freed}명이 자유를 얻었다.</p>
      <p>그림: <span style="color:var(--red)">붉은</span> 반란과 <span style="color:var(--blue)">푸른</span> 피난처가 각각 그 해에 솟아오른다.</p>`,
    cam: { target: [ST.atl - 7.0, 0, -3.0], az: 0, el: 60, dist: 28 }, lit: 'revolts', look: look('revolt'), scene: 'revolt',
    fig: "반란과 피난처, 1526–1841년",
  },
  {
    kicker: '2.14–2.15', title: "북부의 흑인 조직, 마룬 사회", sub: "자유 공동체와 스스로 해방한 공동체",
    body: `
      <p class="lede">자유 흑인들은 도시에 자신들의 기관을 세웠고, 디아스포라 전역에서 노예 생활을 벗어난 사람들은 노예 소유주의 손이 닿지 않는 곳에 공동체 전체를 일구었다.</p>
      <p><b>자유 공동체.</b> 자유 흑인 인구는 ${C1790[0]}년 ${n(C1790[1])}명에서 ${C1860[0]}년 ${n(C1860[1])}명으로 늘었고, 이는 전체 흑인 미국인의 약 ${pct(M.FREE_1860)}였다. 북부보다 남부에 자유 흑인이 더 많이 살았지만, 어디서나 노예에 비하면 소수였다. 필라델피아, 뉴욕, 뉴올리언스 등지에서 그들은 학교, 사업, 독립 교회를 위해 돈을 대고 흑인 작가와 연설가를 지원하는 <b>상호부조회</b>를 세웠다.</p>
      <p><b>흑인 여성 활동가.</b> 보스턴의 <b>마리아 W. 스튜어트</b>는 정치 선언문을 낸 최초의 흑인 여성이자 대중 앞에서 연설한 최초의 미국 여성 중 한 명이었다. 강연 “Why Sit Ye Here and Die?”(${M.STEWART.speech})에서 그는 북부의 자유 흑인 여성에게 열린 좁고 허드렛일 같은 일자리에 항의했다. 흑인 여성 활동가들은 인종 차별과 성차별이 자신들의 삶에서 얽힌 방식에 주목했고, 노예제 폐지와 여성 권리를 함께 위해 싸우며 참정권 운동으로 가는 길을 열었다. 이는 지금도 아프리카계 미국인 정치의 중심에 있는 인종, 성, 계급 논쟁을 앞서 보여 주었다.</p>
      <p><b>마룬.</b> 노예 생활에서 도망쳐 숨은 곳에서 자유롭게 산 사람들을 <b>마룬</b>이라 불렀다. 어떤 공동체는 몇 해, 어떤 공동체는 한 세기를 이어 갔다. 이들은 스스로 해방한 사람들과 그 사이에서 자유롭게 태어난 사람들로 이루어졌고, 질병, 굶주림, 끊임없는 포획의 위협에 맞서면서도 아프리카에 뿌리를 둔 언어와 관습이 섞이고 번성했다.</p>
      <table class="data">
        <tr><th>공동체</th><th>장소와 시기</th></tr>
        ${M.MAROONS.map(m => `<tr><td>${m.name}</td><td>${m.note}</td></tr>`).join('')}
      </table>
      <p>마룬은 스페인령 아메리카에서는 <i>palenques</i>, 브라질에서는 <i>quilombos</i>라 불렸고, 브라질의 <b>팔마리스</b>는 거의 한 세기를 이어 갔다. 지도자들은 자유를 지키려 전쟁을 벌였다. 파나마에서 스페인에 맞선 <b>바야노</b>와 자메이카에서 영국에 맞선 <b>여왕 내니</b>가 그랬다. 다른 이들은 노예 반란을 진압하는 일을 돕도록 의무를 지우는 조약에 서명했다.</p>
      <p>그림: <span style="color:var(--blue)">푸른</span> 마룬 공동체들이 하나씩 나타난다. 이들이 벗어난 노예 사회는 <span style="color:var(--red)">붉게</span> 깔려 있다.</p>`,
    cam: { target: [ST.atl - 3.2, 0, -0.2], az: 0, el: 62, dist: 50 }, lit: 'maroons', look: look('maroon'), scene: 'maroon',
    fig: "디아스포라 전역의 마룬 공동체",
  },
  {
    kicker: '2.16–2.18', title: "브라질, 원주민 영토, 이주 논쟁", sub: "디아스포라의 비교, 그리고 자유로울 수 있는 곳",
    body: `
      <p class="lede">Slavery took different shapes across the diaspora and the continent, and free Black Americans debated whether freedom was to be won in the United States or found beyond it.</p>
      <p><b>Brazil</b> received more enslaved Africans than anywhere else: about half of the roughly ten million who survived the crossing, forced into sugar, gold, coffee, ranching and urban work. So many were African-born that communities preserved practices still alive today, such as <b>capoeira</b>, a martial art set to music and call and response, and the <b>congada</b>, honoring the king of Kongo and Our Lady of the Rosary. In ${M.BRAZIL.male} Muslim Africans led the <b>Malê</b> revolt in Salvador. Manumission was frequent under Iberian law and Catholic custom, so Brazil’s free population of African descent grew large long before ${M.BRAZIL.abolished}, when it became the last country in the Americas to abolish slavery. In the United States, by contrast, the enslaved population kept growing after the ${M.IMPORT_BAN} ban, through births, to about four million: some half of all enslaved people in the Americas by the Civil War.</p>
      <p><b>African Americans in Indigenous territory.</b> Some freedom seekers found refuge among the <b>Seminoles</b> of Florida, were welcomed as kin, and fought beside them against removal in the Second Seminole War (${M.SEMINOLE_WAR[0]}–${M.SEMINOLE_WAR[1]}). But the five large Indigenous nations of the Southeast also enslaved Black people, adopted slave codes and patrols, and took the people they enslaved with them on the Trail of Tears. Codifying racial slavery hardened racial lines, cut Black–Indigenous kinship ties and made mixed-race members outsiders.</p>
      <p><b>Emigration.</b> As abolition spread in Latin America and the Caribbean, some African Americans looked for freedom abroad. In ${M.CUFFEE.y} the merchant <b>Paul Cuffee</b> took ${M.CUFFEE.people} African Americans to Freetown, Sierra Leone. <b>Martin R. Delany</b>, in <i>The Condition, Elevation, Emigration, and Destiny of the Colored People of the United States</i> (${M.DELANY.book}), argued that Black Americans were “a nation within a nation,” denied equality, and urged emigration to Central or South America. Black-led emigration of this kind, rooted in Black nationalism, unity and self-determination, was distinct from the white-led American Colonization Society, which founded Liberia (1822) to remove free Black people from the US.</p>
      <!-- Delany (1852), ch. 1: https://www.gutenberg.org/ebooks/17154 -->
      <p><b>Staying.</b> Anti-emigrationists, Frederick Douglass among them, insisted on their birthright as Americans: abolition and equality were the nation’s own ideals, and they meant to win full citizenship at home. Even so, the Fugitive Slave Acts left formerly enslaved abolitionists open to recapture in the North, and many, Douglass included, spent years in Britain and Ireland, campaigning from there. Both sides pointed to the same paradox: a nation celebrating its independence while denying citizenship to millions and profiting from their labor.</p>
      <p>The figure: Brazil in <span style="color:var(--red)">red</span>; emigrants’ routes and destinations in <span style="color:var(--blue)">blue</span>, the Colonization Society’s Liberia and Indian Territory in gray.</p>`,
    cam: { target: [ST.atl - 2.0, 0, -0.8], az: 0, el: 62, dist: 60 }, lit: 'emigration', look: look('emig'), scene: 'emig',
    fig: "브라질, 인디언 준주, 이주 경로",
  },
  {
    kicker: '2.19–2.20', title: "급진적 저항, 노예제 폐지론, 지하철도", sub: "Walker, Garnet, Tubman",
    body: `
      <p class="lede">Some Black abolitionists answered slavery’s daily violence with calls for direct action, even revolt; thousands of freedom seekers took that action themselves.</p>
      <p><b>Radical resistance.</b> In the 1830s and 1840s advocates of radical resistance rejected <b>moral suasion</b>, the strategy of changing hearts by appeals to conscience, and urged enslaved people to win freedom by any means, violence included. <b>David Walker</b>’s <i>Appeal to the Coloured Citizens of the World</i> (1829), smuggled into the South sewn into sailors’ clothing, answered Thomas Jefferson’s claims of Black inferiority, addressed the whole diaspora, and rejected colonization:</p>
      <!-- David Walker, Appeal (Boston, 3rd edition, 1830): https://docsouth.unc.edu/nc/walker/walker.html -->
      <blockquote>“America is more our country, than it is the whites—we have enriched it with our blood and tears.”</blockquote>
      <p>At the National Convention of Colored Citizens in Buffalo in 1843, <b>Henry Highland Garnet</b> called on the enslaved to rise: “Let your motto be resistance! resistance! resistance!” The convention, divided, declined by a narrow vote to adopt the address.</p>
      <!-- Garnet, An Address to the Slaves of the United States of America (1843; printed 1848 with Walker's Appeal): https://cuny.manifoldapp.org/read/an-address-to-the-slaves-of-the-united-states-of-america -->
      <p>Frederick Douglass, at first a moral-suasion abolitionist, came to agree that freedom had to be taken. In 1857 he told a celebration of West Indian emancipation:</p>
      <!-- Frederick Douglass, "West India Emancipation," Canandaigua, N.Y., August 3, 1857: https://en.wikisource.org/wiki/West_India_Emancipation -->
      <blockquote>“If there is no struggle there is no progress. … Power concedes nothing without a demand. It never did and it never will.”</blockquote>
      <p><b>The Underground Railroad</b> was a covert network of Black and white abolitionists who gave transportation, shelter and other help to people fleeing the South for the free North, Canada and Mexico. An estimated ${n(M.UGRR.reached)} people reached freedom through it; it was larger than early accounts suggested, and it ran on freedom seekers’ own determination, since they took the first step. So many escaped that Congress passed the Fugitive Slave Acts of ${M.UGRR.fsa[0]} and ${M.UGRR.fsa[1]}, which let enslavers seize them even in free states.</p>
      <p><b>Harriet Tubman</b> escaped from Maryland in ${M.UGRR.tubman.escaped} and went back again and again, guiding family and others north and signaling with spirituals. The CED gives at least ${M.UGRR.tubman.trips} trips and about ${M.UGRR.tubman.people} people. Because the work was secret, counts differ: Sarah Bradford’s biography, based on interviews with Tubman, gave larger numbers, while the historian Kate Clifford Larson counts about 13 trips and some 70 people. In the Civil War she served the Union as a scout, spy and nurse, and in the <b>Combahee River raid</b> (${M.UGRR.tubman.combahee}), which freed ${M.UGRR.tubman.freed} people, she became the first American woman to lead a major military operation.</p>
      <p>The figure: the slave states in <span style="color:var(--red)">red</span>, free soil in <span style="color:var(--blue)">blue</span>, and three routes north and south to freedom.</p>`,
    cam: { target: [ST.atl - 8.4, 0, -4.6], az: 0, el: 58, dist: 32 }, lit: 'ugrr', look: look('ugrr'), scene: 'ugrr',
    fig: "지하철도",
  },
  {
    kicker: '2.21–2.22', title: "노예 서사 속의 예술, 사진, 젠더", sub: "글과 그림으로 그린 자화상",
    body: `
      <p class="lede">Formerly enslaved writers and activists made their own images: narratives that argued for freedom, and photographs that showed them as citizens.</p>
      <p><b>Photography.</b> Nineteenth-century Black leaders took up the new technology to counter racist caricatures, presenting themselves with dignity as citizens worthy of equal rights. <b>Frederick Douglass</b> was the most photographed American man of his century. <b>Sojourner Truth</b> sold <i>cartes de visite</i>, small card-mounted portraits, to fund her work, alongside speaking tours and recruiting Black soldiers; her portraits made Black women’s leadership visible. Portraits of Truth, Douglass and <b>Harriet Tubman</b> showed what freedom made possible, and contemporary artists keep reworking these leaders’ images.</p>
      <p><b>The narratives</b> told of suffering under slavery, of learning to read and of escape, stressing enslaved people’s humanity to win readers to abolition. Gender shaped them. Men’s narratives, like Douglass’s, emphasized autonomy and manhood; women’s narratives worked within nineteenth-century ideals of modesty and domestic life to expose what those ideals hid: enslaved women’s constant vulnerability to sexual violence. Laws against rape did not protect enslaved women, who resisted by fighting back, by using plants to end pregnancies, by running away with their children and, in extremity, by infanticide.</p>
      <p><b>Harriet Jacobs</b>, as “${M.JACOBS.pseudonym},” published <i>Incidents in the Life of a Slave Girl, Written by Herself</i> (${M.JACOBS.published}), the first narrative by an enslaved African American woman. To escape her enslaver’s pursuit she hid for nearly ${M.JACOBS.hidden} years in a tiny garret in her grandmother’s house.</p>
      <!-- Harriet A. Jacobs, Incidents in the Life of a Slave Girl (Boston, 1861): https://www.gutenberg.org/ebooks/11030 -->
      <blockquote>“Slavery is terrible for men; but it is far more terrible for women.”</blockquote>
      <p>She ended, turning the domestic novel’s convention on its head: “Reader, my story ends with freedom; not in the usual way, with marriage.” Women’s narratives in the US and the Caribbean, such as <i>The History of Mary Prince</i> (1831), advanced both abolition and feminism.</p>
      <table class="data">
        <tr><th>year</th><th>book</th><th>by</th></tr>
        ${M.BOOKS.map(b => `<tr><td>${b.y}</td><td><i>${b.title}</i></td><td>${b.who}</td></tr>`).join('')}
      </table>
      <p>The figure: books by women in <span style="color:var(--red)">red</span> and by men in <span style="color:var(--blue)">blue</span>, shelved as they appeared, and a carte de visite.</p>`,
    cam: { target: [ST.shelf + 0.2, 1.1, 0.6], az: 0, el: 18, dist: 33 }, lit: 'women', look: {}, scene: 'shelf',
    fig: "서사와 초상",
  },
  {
    kicker: '2.23', title: "남북 전쟁과 흑인 공동체", sub: "자유와 시민권을 위한 싸움",
    body: `
      <p class="lede">아프리카계 미국인들은 북군 전선으로 도망치고, 군을 위해 일하고 간호하고, 직접 싸우면서 남북 전쟁을 노예제에 맞선 전쟁으로 만들었다.</p>
      <p>군대가 가까이 오자마자 수천 명의 노예가 북군 전선으로 도망쳤다. 남성은 병사와 노동자로, 여성은 요리사, 간호사, 세탁부, 첩보원으로 일했다. 북부의 자유 흑인 공동체는 노예 신분에서 벗어난 피난민을 위해 돈을 모으고, 남부로 가서 학교를 세우고 의료를 제공했다.</p>
      <p><b>병사.</b> 처음에는 전투에서 제외되었던 흑인 남성은 북군이 병력을 필요로 하자, 특히 노예 해방 선언(${M.EMANCIPATION}) 이후 입대했다. 육군과 해군에서 복무한 약 ${n(M.USCT.total)}명 가운데 약 ${n(M.USCT.free)}명은 북부의 자유인이었고, 약 ${n(M.USCT.freed)}명은 북군과 해방 선언으로 풀려난 전직 노예였다. 이들은 불평등한 조건으로 입대했다. 의회가 ${M.USCT.equalPay}년 급여를 같게 할 때까지 흑인 병사는 한 달 $${M.USCT.payBlack}을 받았고 백인 일병은 $${M.USCT.payWhite}을 받았으며, 포로가 된 흑인 병사는 노예로 팔리거나 죽을 위험이 있었다. 많은 이에게 복무는 시민권 주장을 증명했다. 프레더릭 더글러스의 아들 둘이 복무한 매사추세츠 제54연대는 ${M.FORT_WAGNER}년 와그너 요새를 공격했다.</p>
      <p><b>고향에서.</b> 북부의 흑인 공동체는 흑인의 군 복무와 시민권에 반대하는 이들의 폭력을 맞닥뜨렸다. ${M.DRAFT_RIOTS}년 뉴욕 징병 폭동에서는 주로 징병에 분개한 아일랜드계 이민 노동자들로 이루어진 폭도가 흑인 거주지를 공격해 뉴욕의 흑인들을 죽였다. 흑인 병사들은 연방을 지키고 노예제를 끝낸 일에 오래도록 자부심을 가졌지만 명예를 얻는 데는 오래 걸렸다. 폴 로런스 던바의 시 “The Colored Soldiers”(1895)와 전쟁 사진들이 이들의 복무를 간직하고 있다.</p>
      <p>그림: 병사 ${n(M.USCT.per)}명당 인물 하나, 북부 자유인은 <span style="color:var(--blue)">푸르게</span>, 전직 노예는 <span style="color:var(--red)">붉게</span>, 그 옆에는 한 달 급여.</p>`,
    cam: { target: [ST.war + 0.4, 0.9, 0.2], az: 0, el: 36, dist: 40 }, lit: 'freedmen', look: {}, scene: 'war',
    fig: "북군의 흑인 병사들",
  },
  {
    kicker: '2.24', title: "자유의 날", sub: "자유를 향한 계속되는 투쟁을 기리며",
    body: `
      <p class="lede">Slavery ended in stages, and African Americans have marked each with celebrations of their own: freedom days.</p>
      <p>The <b>Emancipation Proclamation</b> (January 1, 1863) was a war measure: it freed people held in the Confederate states still at war. Slavery went on in the border states loyal to the Union until the <b>Thirteenth Amendment</b> (ratified December 6, 1865), which freed about ${n(M.ENSLAVED_1865)} people, nearly a third of the South’s population:</p>
      <!-- US Constitution, Amendment XIII, section 1 (1865): https://www.archives.gov/milestone-documents/13th-amendment -->
      <blockquote>“Neither slavery nor involuntary servitude, except as a punishment for crime whereof the party shall have been duly convicted, shall exist within the United States, or any place subject to their jurisdiction.”</blockquote>
      <p>The amendment did not reach the nearly ${n(M.IT_ENSLAVED)} people enslaved by Indigenous nations; treaties ended slavery in Indian Territory in ${M.IT_TREATIES}, without making the freed people tribal citizens.</p>
      <p><b>Juneteenth.</b> On June 19, ${M.JUNETEENTH.y}, Union general Gordon Granger read General Order No. 3 in Galveston, Texas, the last state of the rebellion to hear the news:</p>
      <!-- General Order No. 3, June 19, 1865 (National Archives): https://www.archives.gov/news/articles/juneteenth-original-document -->
      <blockquote>“The people of Texas are informed that, in accordance with a proclamation from the Executive of the United States, all slaves are free. This involves an absolute equality of personal rights and rights of property between former masters and slaves …”</blockquote>
      <p>It was the first such document to speak of racial equality. Early Juneteenths, also called Jubilee Day and Emancipation Day, brought spirituals, new clothes as a sign of freedom, feasting and dancing. It became a federal holiday in ${M.JUNETEENTH.holiday}, more than 150 years after the first celebration.</p>
      <p><b>Many freedom days.</b> African Americans had celebrated freedom days since New York’s abolition was marked on July 5, 1827, and abolitionists kept the First of August for emancipation in the British West Indies (1834). Freedom days honor the ancestors’ part in ending slavery, the embrace of a fraught freedom amid continuing struggles for equal rights, and the joy and validation communities found among themselves despite the nation’s slow recognition.</p>
      <table class="data">
        <tr><th>day</th><th>marks</th><th>since</th></tr>
        ${M.DAYS.map(d => `<tr><td>${d.name}</td><td>${d.what}</td><td>${d.y}</td></tr>`).join('')}
      </table>
      <p>The figure: the year as a wheel, with US freedom days in <span style="color:var(--red)">red</span> and the West Indies’ First of August in <span style="color:var(--blue)">blue</span>.</p>`,
    cam: { target: [ST.days - 0.6, 0, 0.4], az: 0, el: 62, dist: 30 }, lit: 'usdays', look: {}, scene: 'days',
    fig: "한 해에 걸친 자유의 날",
  },
];

const regFacts = () => M.REGIONS.map(r => [r.name.split(' (')[0], `${r.share}%`]);
export const PLATES = {
  regions: { text: "포로가 미국이 된 땅으로 곧바로 끌려온 아프리카 지역들, 도착자 비율만큼 솟아 있다(SlaveVoyages 자료를 바탕으로 한 CED의 지도). 세네감비아와 서중앙아프리카가 거의 절반을 공급했고, 2.7%는 출신을 알 수 없다.", facts: regFacts },
  landings: { text: "포로 대부분이 도착한 브라질과 카리브해: 브라질 한 곳만 항해에서 살아남은 사람의 약 절반을 받았다.", facts: () => [["브라질로", "약 절반"], ["미국으로 직접", `about ${pct(T.usShare)}`]] },
  crossings: { text: "찰스턴으로 가는 항로, 지역별로 그려진다. 항로는 도식이다. 배들은 여러 길로, 여러 항구로 항해했다.", facts: s => { const r = M.crossNow(s.c); return [['region', r.name], ["선적지", r.portName], ["미국 도착자 비율", `${r.share}%`]]; } },
  charleston: { text: "사우스캐롤라이나 찰스턴: 미국에서 이 무역의 중심지.", facts: () => [["아프리카에서 직접 온 도착자", pct(T.charleston)], ["미국 전체", `about ${n(T.usArrived)}`]] },
  lowersouth: { text: "하남부(CED의 목록): 사우스캐롤라이나, 조지아, 플로리다, 앨라배마, 미시시피, 루이지애나, 텍사스. 면화와 설탕이 이곳을 사람을 사들이는 곳으로 만들었다.", facts: () => [['states', M.LOWER.join(', ')]] },
  uppersouth: { text: "담배 농지가 쇠퇴하고 면화 가격이 오르자 노예 소유주들이 사람들을 남쪽으로 판 상남부.", facts: () => [['states', M.UPPER.join(', ')]] },
  coffles: { text: "국내 노예 무역: 코플은 육로로 나체즈까지 행진했고, 배는 플로리다를 돌아 뉴올리언스로 항해했다.", facts: s => [['year', `${Math.round(M.domYear(s.c))}`], ["이동한 사람, 1808–1860년", `over ${n(M.DOM.moved)}`], ["아프리카에서 직접 온 사람과 비교", `${M.DOM_RATIO.toFixed(1)}×`]] },
  haiti: { text: "프랑스의 가장 부유한 식민지 생도맹그가 아이티가 된다: 노예 소유 식민지를 무너뜨린 유일한 노예 반란.", facts: () => [['revolution', `${M.HAITI.from}–${M.HAITI.to}`], ["루이지애나 매각", `${M.HAITI.louisiana}`], ["프랑스에 낸 배상금", `${M.HAITI.indemnity}년부터, 약 ${M.HAITI.years}년`]] },
  revolts: { text: "노예들의 봉기, 각각 그 해에 솟아오른다.", facts: s => { const e = M.revAt(M.revYear(s.c)); return [['year', `${Math.round(M.revYear(s.c))}`], ['latest', e ? `${e.name}, ${e.y}` : '—']]; } },
  refuges: { text: "자유의 장소: 스페인령 플로리다의 포트 모세(1738)와 Creole호의 사람들이 1841년에 자유를 얻은 바하마.", facts: () => [['Fort Mose', `${M.MOSE.y}–${M.MOSE.destroyed}`], ["Creole호", `${M.CREOLE.y}`]] },
  maroons: { text: "마룬 공동체: 디아스포라 전역의 늪, 산, 숲에서 자유롭게 사는 스스로 해방한 사람들.", facts: s => { const m = M.maroonNow(s.c); return [['now', m.name], ["어디서, 언제", m.note]]; } },
  plantations: { text: "마룬이 벗어난 노예 사회: 미국 남부, 카리브해, 브라질의 농장 해안.", facts: () => [] },
  brazil: { text: "브라질: 중간 항로에서 살아남은 사람의 약 절반이 여기에 상륙했고, 아메리카에서 마지막으로 노예제를 폐지한 나라였다.", facts: () => [['abolition', `${M.BRAZIL.abolished}`], ["말레 반란", `${M.BRAZIL.male}`], ["팔마르스", `${M.BRAZIL.palmares[0]}–${M.BRAZIL.palmares[1]}`]] },
  indian: { text: "인디언 준주(오늘날의 오클라호마): 연방 정부가 체로키, 치카소, 촉토, 머스코기(크리크), 세미놀 국가를, 이들 중 일부가 노예로 삼은 사람들과 함께 이주시킨 곳.", facts: () => [["원주민 국가들이 노예로 삼은 사람", `nearly ${n(M.IT_ENSLAVED)}`], ["노예제 종식", `${M.IT_TREATIES} treaties`]] },
  emigration: { text: "이주와 식민화: 푸른색은 흑인이 주도한 사업, 회색은 백인이 주도한 미국 식민 협회의 라이베리아.", facts: s => { const e = M.emigNow(s.c); return [['to', `${e.name}, ${e.y}`], ['who', e.who]]; } },
  free: { text: "자유 땅: 1860년의 자유주, 캐나다(1834년부터 영국 제국 전역에서 노예제 폐지), 멕시코(1829년 폐지).", facts: () => [["자유 주", `${M.FREE.length}`]] },
  slavestates: { text: "1860년의 15개 노예주.", facts: () => [['states', `${M.LOWER.length + M.UPPER.length}`]] },
  ugrr: { text: "여러 경로 중 세 가지: 메릴랜드 동부 해안에서 필라델피아와 뉴욕을 거쳐 캐나다 세인트캐서린스로(터브먼의 북행길), 켄터키에서 오하이오강을 건너 디트로이트로, 텍사스에서 멕시코로.", facts: () => [["자유에 이름", `추정 ${n(M.UGRR.reached)}`], ["도망노예법", M.UGRR.fsa.join(', ')]] },
  ship: { text: "브룩스 판화를 따라 평면도로 그린 노예선의 두 갑판. 도식이며 판화의 복제가 아니다.", facts: () => [['crossing', `최대 ${M.BROOKS.days}일`]] },
  captives: { text: "1789년 판화가 그린 사람들, 빽빽이 채워 넣는 대로 한 줄씩 채워진다: 이런 배가 실제로 실은 인원의 약 절반.", facts: s => [["지금까지 그려진 사람", `${M.shipFill(s.c)} of ${M.BROOKS.drawn}`], ["항해 중 사망", `about ${pct(M.DIED)}`]] },
  omitted: { text: "도해가 빠뜨린 것: 반란 때 선원들이 물러나 숨던 바리케이드, 포로가 바다로 뛰어드는 것을 막으려 난간에 친 그물, 그리고 총.", facts: () => [] },
  journey: { text: "세 단계의 여정: 포획과 해안까지의 행군, 중간 항로, 내륙으로 가는 마지막 항로.", facts: s => { const j = M.journeyNow(s.c); return [['now', j.name], ['', j.time]]; } },
  toll: { text: "승선 인원과 상륙 인원, 1501–1866년(SlaveVoyages 추정).", facts: () => [['embarked', n(T.embarked)], ['landed', n(T.landed)], ['died', pct(M.DIED)]] },
  enslavedpop: { text: "인구 조사로 집계된 노예: 1808년 수입 금지 이후 인구는 주로 출생으로 늘었다.", facts: s => { const y = M.ecoYear(s.c); return [['year', `${Math.round(y)}`], ['enslaved', n(M.lerpSeries(M.CENSUS, y, 2))], ['1790 → 1860', `×${M.GROWTH.toFixed(1)}`]]; } },
  freepop: { text: "인구 조사로 집계된 자유 흑인.", facts: s => { const y = M.ecoYear(s.c); return [['year', `${Math.round(y)}`], ['free', n(M.lerpSeries(M.CENSUS, y, 1))]]; } },
  cotton: { text: "연간 면화 베일 수(Historical Statistics of the United States). 이 통계는 1850년에서 끝나고, 이후에는 자료마다 다르다.", facts: s => { const y = Math.min(M.ecoYear(s.c), 1850); return [['year', `${Math.round(y)}`], ['bales', y < 1800 ? '—' : n(M.lerpSeries(M.COTTON, y) * 1000)]]; } },
  timeline: { text: "법전, 판례, 수정헌법, 1650–1870년: 띠 위의 붉은 핀은 노예제를 더 단단히 죄었고, 아래의 푸른 핀은 노예제에 맞서거나 끝냈다.", facts: s => { const y = M.lawYear(s.c), e = M.lawAt(y); return [['year', `${Math.round(y)}`], ['latest', e ? `${e.y}: ${e.text}` : '—']]; } },
  partus: { text: "Partus sequitur ventrem: 아이는 어머니의 신분을 따랐다. 자유인인 아버지, 흔히 노예 소유주 자신은 자유를 물려줄 수 없었고, 그 혈통은 계속 노예로 남는다.", facts: () => [["버지니아", '1662'], ["영국 관습법", "아버지의 신분"]] },
  african: { text: "서아프리카와 중앙아프리카에서 가져온 형태: 박 밴조, 북, 감아 올린 향모 바구니.", facts: s => { const o = M.objNow(s.c); return [['now', o.name], ['', o.note]]; } },
  american: { text: "아메리카에서 새로 만든 형태: 천을 덧붙인 퀼트, 그리고 데이비드 드레이크가 서명하고 시구를 새긴 석기.", facts: s => { const o = M.objNow(s.c); return [['now', o.name], ['', o.note]]; } },
  names: { text: "아프리카계 미국인들이 스스로 고른 이름, 떠오른 순서대로. 시대는 대략이며, 여러 이름이 동시에 쓰였다.", facts: () => M.NAMES.map(x => [x.name, x.era]) },
  women: { text: "여성의 책: 필리스 휘틀리의 시, 메리 프린스와 소저너 트루스의 서사, 해리엇 제이컵스의 Incidents.", facts: () => M.BOOKS.filter(b => b.pal === 'red').map(b => [`${b.y}`, b.who]) },
  men: { text: "남성의 책: 에퀴아노, 워커, 더글러스, 노섭.", facts: () => M.BOOKS.filter(b => b.pal === 'blue').map(b => [`${b.y}`, b.who]) },
  carte: { text: "Carte de visite: 카드에 붙인 작은 사진으로, 수천 장씩 팔리고 교환되었다. 소저너 트루스는 자신의 활동 자금을 마련하려고 자기 것을 팔았다.", facts: () => [['size', "약 2½ × 4 in"], ['use', "팔리고, 교환되고, 수집됨"]] },
  freemen: { text: "북부의 자유 흑인 남성: 복무한 200,000명 중 약 50,000명.", facts: () => [['served', `about ${n(M.USCT.free)}`]] },
  freedmen: { text: "북군과 노예 해방 선언으로 풀려난 전직 노예 남성: 약 150,000명.", facts: s => [['served', `about ${n(M.USCT.freed)}`], ["대열을 지음", `${n(M.soldiersIn(s.c))} of ${n(M.USCT.total)}`]] },
  pay: { text: "월급: 흑인 병사는 의복비를 뗀 뒤 $7을 받았고 백인 일병은 $13을 받았으며, 의회가 1864년 급여를 같게 할 때까지 이어졌다.", facts: () => [["백인 일병", `$${M.USCT.payWhite}`], ["흑인 병사", `$${M.USCT.payBlack}, 이후 $${M.USCT.payWhite}`]] },
  wheel: { text: "한 해, 맨 위가 1월이고 바늘이 한 바퀴를 돈다.", facts: s => [['day', `${Math.round(M.wheelDay(s.c))}`]] },
  usdays: { text: "미국의 자유의 날: 해방의 날, 준틴스, 7월 5일, 수정헌법 제13조 비준.", facts: () => M.DAYS.filter(d => d.pal === 'red').map(d => [d.name, `${d.y}`]) },
  westindies: { text: "8월 1일: 영국령 서인도 제도의 노예 해방(1834), 아프리카계 미국인 폐지론자들이 오랫동안 기념했다.", facts: () => [['since', '1834']] },
};
