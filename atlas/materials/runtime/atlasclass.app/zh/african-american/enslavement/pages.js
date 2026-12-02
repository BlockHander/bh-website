// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js. Quotations are from public-domain texts, each
// checked against the archive named in the comment beside it.
import * as M from './model.js';
import { ST } from './world.js';

const n = M.n, pct = x => `${Math.round(x * 100)}%`;
const T = M.TRADE, C1790 = M.CENSUS[0], C1860 = M.CENSUS.at(-1);
const flag = i => `${M.FLAGS[i][0]}(${(M.FLAGS[i][1] / 1e6).toFixed(1)} 百万)`;
const NOLOOK = { trade: 0, dom: 0, revolt: 0, maroon: 0, emig: 0, ugrr: 0 };
const look = k => ({ ...NOLOOK, [k]: 1 });

export const PAGES = [
  {
    kicker: '2.1–2.2', title: "非洲探险者与通往美国的奴隶贸易", sub: "第 2 单元:自由、奴役与抵抗,16 世纪–1865 年",
    body: `
      <p class="lede">最早到达美洲的非洲人身份多样:有的是征服战争中的士兵,有的是被奴役的劳工,也有自由的技工。一个世纪之内,大西洋奴隶贸易就使非洲人成为横渡大洋前往美洲的最大群体,这种贸易持续了 350 多年。</p>
      <p><b>征服中的非洲人。</b><b>胡安·加里多</b>出生在刚果王国,作为自由人经里斯本来到西班牙,在西班牙军队中服役;${M.GARRIDO.florida} 年他随胡安·庞塞·德莱昂的远征队航行到今天的佛罗里达,是已知最早到达后来的美国的非洲人。他靠在征服原住民的战争中当兵保住了自由。<b>埃斯特万尼科</b>(Esteban)是一名来自 ${M.ESTEVANICO.from} 的被奴役的穆斯林,${M.ESTEVANICO.forced} 年西班牙远征队遇难后,他是四名幸存者之一;他作为治疗者、向导和翻译走过得克萨斯和西南部,最后被反抗西班牙人的祖尼人杀死。不过,大多数非洲人是作为矿山和田地里被奴役的劳工而来,为欧洲人创造利润。</p>
      <p><b>规模。</b>${T.years[0]} 年到 ${T.years[1]} 年间,约有 ${(T.embarked / 1e6).toFixed(1)} 百万非洲人被强行押上驶往美洲的船,共约 ${n(T.voyages)} 次已知航程,约 ${(T.landed / 1e6).toFixed(1)} 百万人活着渡过大洋。1800 年代以前,来到美洲的人中,来自非洲的比来自其他任何地方的都多。五个最大的运送国是 ${flag(0)}、${flag(1)}、${flag(2)}、${flag(3)} 和 ${flag(4)}。</p>
      <p><b>前往美国。</b>在幸存者中,只有约 ${pct(T.usShare)}(大约 ${n(T.usArrived)} 人)是从非洲直接运到后来成为美国的地方;多数人去了巴西和加勒比地区。直接抵达的人中有 ${pct(T.charleston)} 在南卡罗来纳的<b>查尔斯顿</b>登陆,那里是这项贸易的中心。</p>
      <table class="data">
        <tr><th>非洲地区</th><th>抵达美国的人所占比例</th></tr>
        ${M.REGIONS.map(r => `<tr><td>${r.name}</td><td>${r.share}%</td></tr>`).join('')}
      </table>
      <p>塞内冈比亚和中西非(安哥拉)合计提供了近一半。被掳走的人来自许多民族,其中有<b>沃洛夫人</b>、<b>阿坎人</b>、<b>伊博人</b>和<b>约鲁巴人</b>,近一半来自信奉伊斯兰教或基督教的地区。每个群体定居何处,决定了南方各黑人社区里非洲语言、习俗和信仰的混合面貌。</p>
      <p>图示:各地区按抵达人数所占比例凸起为<span style="color:var(--red)">红色</span>,前往查尔斯顿的航程逐条画出,<span style="color:var(--blue)">蓝色</span>是巴西和加勒比地区,大多数被掳走的人在那里上岸。</p>`,
    cam: { target: [ST.atl + 0.2, 0, 0.4], az: 0, el: 62, dist: 74 }, lit: 'crossings', look: look('trade'), scene: 'trade',
    fig: "通往后来成为美国之地的贸易",
  },
  {
    kicker: '2.3–2.4', title: "掳掠、中间航道与海上的反抗", sub: "三段旅程与奴隶船",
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
    fig: "平面图中的奴隶船",
  },
  {
    kicker: '2.5', title: "奴隶拍卖与国内奴隶贸易", sub: "“第二次中间航道”",
    body: `
      <p class="lede">After Congress banned bringing enslaved people from abroad in ${M.IMPORT_BAN}, the trade turned inward. Over a million African Americans were sold from the upper South to the cotton and sugar lands of the lower South: the largest forced migration in American history.</p>
      <p>With imports banned, the enslaved population grew mainly through births, and the demand for laborers in the <b>lower South</b> (South Carolina, Georgia, Florida, Alabama, Mississippi, Louisiana and Texas) made enslaved people there especially valuable as commodities. Traders bought people in the <b>upper South</b>, in states like Virginia, Maryland, Kentucky, Tennessee and Missouri, and moved them south in chained columns called <b>coffles</b>, marching hundreds of miles, or by ship round Florida to New Orleans. The removal of Indigenous nations, as on the Trail of Tears, opened the land they were forced onto.</p>
      <p>About ${n(M.DOM.moved)} people were displaced this way between ${M.DOM.from} and ${M.DOM.to}: about ${M.DOM_RATIO.toFixed(1)} times the roughly ${n(T.usArrived)} who had come straight from Africa. Historians call it the <b>Second Middle Passage</b>. It broke up families, as children, spouses and parents were sold apart.</p>
      <p><b>The auction.</b> At auctions enslavers wielded the law and the doctrine of white supremacy over people’s bodies and minds: people were stripped and inspected, and those who resisted sale could be whipped in front of their families. Broadsides like one for an auction at the Charleston courthouse (1859) listed people by name and age alongside livestock and goods.</p>
      <p><b>Writing against it.</b> African American writers described the sale of human beings to counter the claim that slavery was benign. <b>Solomon Northup</b>, a free New Yorker kidnapped in Washington in 1841 and sold to Louisiana, told in <i>Twelve Years a Slave</i> (1853) of being driven to “Freeman’s slave pen” in New Orleans and sold there, separated from the other captives he had come to know.</p>
      <!-- Solomon Northup, Twelve Years a Slave (1853): https://www.gutenberg.org/ebooks/45631 -->
      <p>The figure: the upper South in <span style="color:var(--blue)">blue</span>, which sold people; the lower South in <span style="color:var(--red)">red</span>, which bought them; and the routes south, on foot and by sea.</p>`,
    cam: { target: [ST.atl - 8.2, 0, -4.3], az: 0, el: 58, dist: 28 }, lit: 'coffles', look: look('dom'), scene: 'dom',
    fig: "国内奴隶贸易",
  },
  {
    kicker: '2.6', title: "劳动、文化与经济", sub: "棉花、人口普查与谁掌握财富",
    body: `
      <p class="lede">被奴役的人及其劳动是美国经济的基础,南北皆然,而他们和他们的后代却被排除在他们所体现和创造的财富之外。</p>
      <table class="data">
        <tr><th></th><th>作物</th><th>劳作方式</th><th>由此产生的文化</th></tr>
        ${M.SYSTEMS.map(s => `<tr><td>${s.name}</td><td>${s.crops}</td><td>${s.how}</td><td>${s.culture}</td></tr>`).join('')}
      </table>
      <p>在<b>集体劳动制</b>下,被奴役者在监工的看管下从日出干到日落,并用节奏切分的劳动号子来保持节奏。在低地地区种植水稻和靛蓝所用的<b>任务制</b>下,他们单独劳动,完成每日定额,监视较少,这有助于保存源自非洲的习俗,例如<b>古拉</b>克里奥尔语。</p>
      <p><b>棉花与人口普查。</b>伊莱·惠特尼的轧棉机(${M.GIN} 年)使短绒棉在整个南方有利可图,产量猛增,从 ${M.COTTON[0][0]} 年的 ${n(M.COTTON[0][1] * 1000)} 包增到 ${M.COTTON.at(-1)[0]} 年的 ${n(M.COTTON.at(-1)[1] * 1000)} 包。被奴役人口从 ${C1790[0]} 年的 ${n(C1790[2])} 人增加到 ${C1860[0]} 年的 ${n(C1860[2])} 人,约为原来的 ${M.GROWTH.toFixed(1)} 倍。</p>
      <table class="data">
        <tr><th>人口普查</th><th>被奴役者</th><th>自由黑人</th></tr>
        ${M.CENSUS.map(([y, f, e]) => `<tr><td>${y}</td><td>${n(e)}</td><td>${n(f)}</td></tr>`).join('')}
      </table>
      <p><b>南方与北方。</b>奴隶制把各地区联系在一起。北方的银行、保险公司、船运公司和纺织厂从被奴役者种出的棉花中获利,因此那些很少参与非洲贸易的城市,也从奴隶制经济中受益。而且由于被奴役者没有工资,也没有拥有财产的法律权利,奴隶制造成了沿种族界线的财富差距,在它终结后很久仍然存在。</p>
      <p>图示:图纸上的人口普查,被奴役者为<span style="color:var(--red)">红色</span>(前排每个人像代表 250,000 人),自由黑人为灰色,棉花为<span style="color:var(--blue)">蓝色</span>(每包代表 250,000 包)。</p>`,
    cam: { target: [ST.eco, 2.4, 0.8], az: 0, el: 20, dist: 31 }, lit: 'enslavedpop', look: {}, scene: 'eco',
    fig: "棉花与人口普查,1790–1860 年",
  },
  {
    kicker: '2.7–2.8', title: "奴隶制与美国法律;种族的社会建构", sub: "奴隶法典、标志性案例与 partus sequitur ventrem",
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
    fig: "法律,1650–1870 年",
  },
  {
    kicker: '2.9–2.10', title: "创造非裔美国文化;黑人的自豪与称谓", sub: "音乐、工艺、语言与称谓之问",
    body: `
      <p class="lede">在许多非洲民族以及他们与欧洲邻居和原住民邻居的相遇中,被奴役者创造了一种新的文化:非裔美国文化。</p>
      <p><b>工艺与记忆。</b>非裔美国人把非洲的审美带进陶器,并使缝被成为讲述故事和保存记忆的媒介。<b>戴维·德雷克</b>(“Dave”)是南卡罗来纳埃奇菲尔德被奴役的陶工,他在大型炻器罐上签名并注明日期,比如 1858 年的那一件,还在一些罐上刻了诗句,而当时该州规定教被奴役者读书是犯罪。低地地区用盘绕的甜草编成的<b>簸米篮</b>沿袭了塞内冈比亚的样式。</p>
      <p><b>乐器与音乐。</b>被奴役的音乐家用葫芦和兽皮重新做出西非的乐器:沙锤、鼓和<b>班卓琴</b>。他们把基督教赞美诗与非洲的表演方式(<b>呼应式唱法</b>、拍手、即兴、切分)融合起来,创造了灵歌,它是福音音乐和布鲁斯的基础;路易斯安那的塞内冈比亚人和中西非人塑造了布鲁斯,其音乐体系与塞内冈比亚的<i>fodet</i>相符。</p>
      <p><b>灵歌</b>(也称悲歌和欢庆歌)唱出艰难与希望,让信仰和社群得以延续,并带有暗语:表达解救的歌可以暗示乘“地下铁路”逃跑的计划。<b>语言</b>也在融合:习惯跨语言做生意的非洲人创造了克里奥尔语,例如<b>古拉语</b>,把西非语言和欧洲语言混合在一起。</p>
      <p><b>我们该怎么称呼自己。</b>直到 1820 年代后期,“African”一直是美国人对非洲裔最常用的称呼,自由黑人机构如非洲卫理圣公会就选用这个名称。后来,由白人领袖创立、目的是把自由黑人送回非洲的<b>美国殖民协会</b>(${M.ACS} 年),把这个名称变成了一件武器。许多人的回应是强调自己是美国人,他们在给<i>Freedom’s Journal</i>(${M.FREEDOMS_JOURNAL} 年)、<i>The Liberator</i> 和 <i>The Colored American</i> 的信中,以及从 ${M.CONVENTIONS} 年起的有色人种大会上,讨论了“Colored American”之类的名称。后来的几代人选择了 Afro-American、Black 和 African American。</p>
      <table class="data">
        <tr><th>名称</th><th>兴起时间</th></tr>
        ${M.NAMES.map(x => `<tr><td>${x.name}</td><td>${x.era}</td></tr>`).join('')}
      </table>
      <p>图示:从非洲带来的形式为<span style="color:var(--red)">红色</span>(班卓琴、鼓、盘绕的篮子),在美国重新创造的形式为<span style="color:var(--blue)">蓝色</span>(被子、德雷克的罐子),它们身后依次升起各种称谓(日期为大致时间)。</p>`,
    cam: { target: [ST.cult, 0.9, -0.4], az: 0, el: 24, dist: 34 }, lit: 'african', look: {}, scene: 'cult',
    fig: "工艺、音乐与称谓",
  },
  {
    kicker: '2.11–2.13', title: "斯托诺、莫斯堡、海地与美国的起义", sub: "避难与反抗",
    body: `
      <p class="lede">被奴役者每天都在抵抗,有时还起来反抗。西属佛罗里达提供的自由、海地革命和黑人教会的信仰,都助长了这场斗争。</p>
      <p><b>日常抵抗。</b>被奴役者放慢干活的速度、弄坏工具、拿取食物并逃跑。教会把社群聚在一起庆祝、哀悼、分享消息,在北方还组织行动,这些日常的行动支撑着更大的废奴运动。</p>
      <p><b>西属佛罗里达。</b>从 1600 年代起,从卡罗来纳和佐治亚逃出奴役的人逃往圣奥古斯丁(1565 年建立),西班牙向皈依天主教的人提供自由。${M.MOSE.y} 年总督在<b>弗朗西斯科·梅嫩德斯</b>的领导下建立了<b>Gracia Real de Santa Teresa de Mose</b>;他是一位塞内冈比亚人,曾在亚马西战争中与英国人作战:这就是莫斯堡,是今天美国境内第一个得到官方认可的自由黑人城镇。</p>
      <p><b>斯托诺</b>(${M.STONO.y} 年)。受这一许诺的部分鼓舞,来自安哥拉地区的<b>杰米</b>在南卡罗来纳带领 ${M.STONO.rebels} 名被奴役者起义,其中许多是来自刚果王国、说葡萄牙语的天主教徒,他们一路向佛罗里达进发,一路烧毁种植园。殖民地镇压了这场起义,通过了 ${M.STONO.code} 年的严酷法典,并入侵佛罗里达,于 ${M.MOSE.destroyed} 年摧毁了莫斯堡。</p>
      <p><b>海地</b>(${M.HAITI.from}–${M.HAITI.to} 年)。这是唯一一场推翻了殖民地、蓄奴政府的被奴役者起义,它把法国最富有的殖民地圣多明各变成了海地,一个没有奴隶制的黑人共和国,也是美洲第二个独立的国家。逃亡奴隶社区传播消息并领导袭击,许多战士曾在刚果的内战中当过兵。战争的代价使拿破仑把路易斯安那卖给美国(${M.HAITI.louisiana} 年),使美国的面积几乎翻了一番,也为奴隶制打开了新的土地;法国在 ${M.HAITI.abolished[0]} 年到 ${M.HAITI.abolished[1]} 年间废除了整个帝国的奴隶制;蔗糖生产转移到古巴、巴西和美国。难民,即带着被他们奴役的人的种植园主,来到巴尔的摩、纽约和费城,助长的恐惧推动通过了《客籍法和惩治叛乱法》(1798 年)。海地为换取法国的承认(${M.HAITI.indemnity} 年)向法国支付赔款,持续了约 ${M.HAITI.years} 年。对许多非裔美国人来说,海地显示了美国革命没有兑现的承诺,它始终是黑人自由和主权的象征。</p>
      <p><b>美国的起义。</b>${M.REVOLTS[0].y} 年,从圣多明各带到南卡罗来纳–佐治亚海岸一个西班牙殖民地的非洲人,发动了今天美国境内已知最早的起义,并逃到附近的原住民社区。${M.DESLONDES.y} 年,<b>查尔斯·德斯隆德</b>受海地启发,在<b>德国海岸起义</b>中带领多达 ${M.DESLONDES.people} 人向新奥尔良进发,这是美国本土规模最大的一次,最终被暴力镇压。信仰激励了<b>丹马克·维西</b>1822 年在查尔斯顿策划的起义和<b>纳特·特纳</b>1831 年在弗吉尼亚的起义。${M.CREOLE.y} 年,<b>麦迪逊·华盛顿</b>在从弗吉尼亚驶往新奥尔良的奴隶船<i>Creole</i>号上领导了一场哗变,并把船开到巴哈马,英国已于 ${M.CREOLE.britishAbolition} 年在那里废除了奴隶制:${M.CREOLE.freed} 人获得自由。</p>
      <p>图示:起义为<span style="color:var(--red)">红色</span>,避难地为<span style="color:var(--blue)">蓝色</span>,每一项在它发生的那一年升起。</p>`,
    cam: { target: [ST.atl - 7.0, 0, -3.0], az: 0, el: 60, dist: 28 }, lit: 'revolts', look: look('revolt'), scene: 'revolt',
    fig: "起义与避难地,1526–1841 年",
  },
  {
    kicker: '2.14–2.15', title: "北方的黑人组织;逃亡奴隶社会", sub: "自由社区与自我解放的社区",
    body: `
      <p class="lede">自由黑人在城市里建立了属于自己的机构,而在整个离散族群中,逃出奴役的人在奴隶主势力够不到的地方建立起完整的社区。</p>
      <p><b>自由社区。</b>自由黑人人口从 ${C1790[0]} 年的 ${n(C1790[1])} 人增加到 ${C1860[0]} 年的 ${n(C1860[1])} 人,约占全体美国黑人的 ${pct(M.FREE_1860)}。住在南方的自由黑人比北方多,但无论在哪里,与被奴役者相比他们都是少数。在费城、纽约、新奥尔良和其他城市,他们成立了<b>互助会</b>,出资办学校、开商店和建立独立的教会,并支持黑人作家和演说家。</p>
      <p><b>黑人女性活动家。</b><b>玛丽亚·W·斯图尔特</b>在波士顿,是第一位发表政治宣言的黑人女性,也是最早面向公众演讲的美国女性之一。在演讲“Why Sit Ye Here and Die?”(${M.STEWART.speech} 年)中,她抗议北方自由黑人女性只能做狭窄的、低贱的工作。黑人女性活动家指出,种族歧视和性别歧视在她们的生活中交织在一起;她们既为废奴而斗争,也为妇女权利而斗争,为妇女参政运动开辟了道路,并预示了至今仍是非裔美国人政治核心的有关种族、性别和阶级的争论。</p>
      <p><b>逃亡奴隶社区。</b>逃出奴役、在隐蔽之处自由生活的人被称为<b>maroons</b>。有些社区只维持了几年,有些则维持了一个世纪;他们由自我解放者和在其中自由出生的人组成,在这些社区里,源自非洲的语言和习俗相互融合并兴盛起来,即使他们要面对疾病、饥饿和随时被抓的威胁。</p>
      <table class="data">
        <tr><th>社区</th><th>地点与时间</th></tr>
        ${M.MAROONS.map(m => `<tr><td>${m.name}</td><td>${m.note}</td></tr>`).join('')}
      </table>
      <p>逃亡奴隶社区在西属美洲称为 <i>palenques</i>,在巴西称为 <i>quilombos</i>,<b>帕尔马雷斯</b>在巴西维持了近一个世纪。他们的首领为保卫自由而作战,如巴拿马的<b>巴亚诺</b>对抗西班牙,牙买加的<b>南妮女王</b>对抗英国人;也有些首领签订了条约,条约要求他们协助镇压奴隶起义。</p>
      <p>图示:逃亡奴隶社区为<span style="color:var(--blue)">蓝色</span>,一个接一个出现在它们所逃离的奴隶社会之上,奴隶社会为<span style="color:var(--red)">红色</span>。</p>`,
    cam: { target: [ST.atl - 3.2, 0, -0.2], az: 0, el: 62, dist: 50 }, lit: 'maroons', look: look('maroon'), scene: 'maroon',
    fig: "整个离散族群中的逃亡奴隶社区",
  },
  {
    kicker: '2.16–2.18', title: "巴西、原住民领地与关于移民的争论", sub: "离散族群的比较,以及去哪里才自由",
    body: `
      <p class="lede">Slavery took different shapes across the diaspora and the continent, and free Black Americans debated whether freedom was to be won in the United States or found beyond it.</p>
      <p><b>Brazil</b> received more enslaved Africans than anywhere else: about half of the roughly ten million who survived the crossing, forced into sugar, gold, coffee, ranching and urban work. So many were African-born that communities preserved practices still alive today, such as <b>capoeira</b>, a martial art set to music and call and response, and the <b>congada</b>, honoring the king of Kongo and Our Lady of the Rosary. In ${M.BRAZIL.male} Muslim Africans led the <b>Malê</b> revolt in Salvador. Manumission was frequent under Iberian law and Catholic custom, so Brazil’s free population of African descent grew large long before ${M.BRAZIL.abolished}, when it became the last country in the Americas to abolish slavery. In the United States, by contrast, the enslaved population kept growing after the ${M.IMPORT_BAN} ban, through births, to about four million: some half of all enslaved people in the Americas by the Civil War.</p>
      <p><b>African Americans in Indigenous territory.</b> Some freedom seekers found refuge among the <b>Seminoles</b> of Florida, were welcomed as kin, and fought beside them against removal in the Second Seminole War (${M.SEMINOLE_WAR[0]}–${M.SEMINOLE_WAR[1]}). But the five large Indigenous nations of the Southeast also enslaved Black people, adopted slave codes and patrols, and took the people they enslaved with them on the Trail of Tears. Codifying racial slavery hardened racial lines, cut Black–Indigenous kinship ties and made mixed-race members outsiders.</p>
      <p><b>Emigration.</b> As abolition spread in Latin America and the Caribbean, some African Americans looked for freedom abroad. In ${M.CUFFEE.y} the merchant <b>Paul Cuffee</b> took ${M.CUFFEE.people} African Americans to Freetown, Sierra Leone. <b>Martin R. Delany</b>, in <i>The Condition, Elevation, Emigration, and Destiny of the Colored People of the United States</i> (${M.DELANY.book}), argued that Black Americans were “a nation within a nation,” denied equality, and urged emigration to Central or South America. Black-led emigration of this kind, rooted in Black nationalism, unity and self-determination, was distinct from the white-led American Colonization Society, which founded Liberia (1822) to remove free Black people from the US.</p>
      <!-- Delany (1852), ch. 1: https://www.gutenberg.org/ebooks/17154 -->
      <p><b>Staying.</b> Anti-emigrationists, Frederick Douglass among them, insisted on their birthright as Americans: abolition and equality were the nation’s own ideals, and they meant to win full citizenship at home. Even so, the Fugitive Slave Acts left formerly enslaved abolitionists open to recapture in the North, and many, Douglass included, spent years in Britain and Ireland, campaigning from there. Both sides pointed to the same paradox: a nation celebrating its independence while denying citizenship to millions and profiting from their labor.</p>
      <p>The figure: Brazil in <span style="color:var(--red)">red</span>; emigrants’ routes and destinations in <span style="color:var(--blue)">blue</span>, the Colonization Society’s Liberia and Indian Territory in gray.</p>`,
    cam: { target: [ST.atl - 2.0, 0, -0.8], az: 0, el: 62, dist: 60 }, lit: 'emigration', look: look('emig'), scene: 'emig',
    fig: "巴西、印第安领地与移民路线",
  },
  {
    kicker: '2.19–2.20', title: "激进抵抗、废奴主义与地下铁路", sub: "沃克、加奈特、塔布曼",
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
    fig: "地下铁路",
  },
  {
    kicker: '2.21–2.22', title: "奴隶叙事中的艺术、摄影与性别", sub: "用文字和图像画出的自画像",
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
    fig: "叙事与肖像",
  },
  {
    kicker: '2.23', title: "南北战争与黑人社区", sub: "为自由和公民权而战",
    body: `
      <p class="lede">非裔美国人使南北战争成为一场反对奴隶制的战争:他们逃向联邦军战线,为军队劳动和护理,并在军中作战。</p>
      <p>军队一靠近,成千上万被奴役者就逃向联邦军战线。男性当了士兵和劳工;女性当了厨师、护士、洗衣工和间谍。北方的自由黑人社区为逃出奴役的难民募捐,并到南方创办学校、提供医疗。</p>
      <p><b>士兵。</b>黑人起初被禁止作战,一旦联邦需要兵员,尤其是在《解放宣言》(${M.EMANCIPATION} 年)之后,黑人男子就被征召入伍。在陆军和海军服役的约 ${n(M.USCT.total)} 人中,约 ${n(M.USCT.free)} 人是北方的自由人,约 ${n(M.USCT.freed)} 人是被联邦军队和《解放宣言》解放的曾被奴役的男子。他们入伍的条件并不平等:黑人士兵每月军饷 $${M.USCT.payBlack},白人列兵是 $${M.USCT.payWhite},直到国会在 ${M.USCT.equalPay} 年使两者相同,被俘的黑人士兵还面临被奴役或处死的风险。对许多人来说,服役证明了他们要求公民权的理由。马萨诸塞第 54 团中有弗雷德里克·道格拉斯的两个儿子,该团在 ${M.FORT_WAGNER} 年进攻了瓦格纳堡。</p>
      <p><b>在家乡。</b>北方的黑人社区遭到反对黑人服兵役和公民权的人的暴力对待;在 ${M.DRAFT_RIOTS} 年纽约征兵暴动中,暴徒(主要是对征兵不满的爱尔兰移民工人)袭击了黑人街区,杀害了纽约的黑人。黑人士兵为拯救联邦、终结奴隶制而长久感到自豪,尽管他们很晚才得到表彰;保罗·劳伦斯·邓巴的诗,如“The Colored Soldiers”(1895 年),以及战争的照片,保存了他们的服役记录。</p>
      <p>图示:每个人像代表 ${n(M.USCT.per)} 名士兵,北方的自由人为<span style="color:var(--blue)">蓝色</span>,曾被奴役的男子为<span style="color:var(--red)">红色</span>;旁边是一个月的军饷。</p>`,
    cam: { target: [ST.war + 0.4, 0.9, 0.2], az: 0, el: 36, dist: 40 }, lit: 'freedmen', look: {}, scene: 'war',
    fig: "联邦的黑人士兵",
  },
  {
    kicker: '2.24', title: "自由纪念日", sub: "纪念仍在继续的自由斗争",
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
    fig: "贯穿一年的自由纪念日",
  },
];

const regFacts = () => M.REGIONS.map(r => [r.name.split(' (')[0], `${r.share}%`]);
export const PLATES = {
  regions: { text: "被直接运往后来成为美国之地的人来自的非洲地区,按抵达人数所占比例凸起(CED 的地图,据 SlaveVoyages 数据)。塞内冈比亚和中西非提供了近一半;2.7% 来源不明。", facts: regFacts },
  landings: { text: "巴西和加勒比地区,绝大多数被掳走的人在此上岸:仅巴西就接收了渡过大洋幸存者的约一半。", facts: () => [["前往巴西", "约一半"], ["直接前往美国", `about ${pct(T.usShare)}`]] },
  crossings: { text: "前往查尔斯顿的航程,按地区逐一画出。路线只是示意:船只走过许多不同的航路,驶往许多港口。", facts: s => { const r = M.crossNow(s.c); return [['region', r.name], ["运出地", r.portName], ["占抵达美国人数的比例", `${r.share}%`]]; } },
  charleston: { text: "南卡罗来纳的查尔斯顿:美国奴隶贸易的中心。", facts: () => [["直接从非洲抵达的人数", pct(T.charleston)], ["美国总计", `about ${n(T.usArrived)}`]] },
  lowersouth: { text: "下南部(CED 的名单):南卡罗来纳、佐治亚、佛罗里达、亚拉巴马、密西西比、路易斯安那和得克萨斯。棉花和甘蔗使它成为买人的地区。", facts: () => [['states', M.LOWER.join(', ')]] },
  uppersouth: { text: "上南部,随着烟草地力竭、棉价上涨,那里的奴隶主把人向南卖出。", facts: () => [['states', M.UPPER.join(', ')]] },
  coffles: { text: "国内奴隶贸易:锁链队徒步走向纳奇兹,船只绕过佛罗里达驶往新奥尔良。", facts: s => [['year', `${Math.round(M.domYear(s.c))}`], ["被迁移的人,1808–1860 年", `over ${n(M.DOM.moved)}`], ["对比直接从非洲来的", `${M.DOM_RATIO.toFixed(1)}×`]] },
  haiti: { text: "法国最富有的殖民地圣多明各变成海地:这是唯一一场推翻蓄奴殖民地的被奴役者起义。", facts: () => [['revolution', `${M.HAITI.from}–${M.HAITI.to}`], ["出售路易斯安那", `${M.HAITI.louisiana}`], ["向法国支付的赔款", `从 ${M.HAITI.indemnity} 起,约 ${M.HAITI.years} 年`]] },
  revolts: { text: "被奴役者的起义,每一次在它发生的那一年升起。", facts: s => { const e = M.revAt(M.revYear(s.c)); return [['year', `${Math.round(M.revYear(s.c))}`], ['latest', e ? `${e.name}, ${e.y}` : '—']]; } },
  refuges: { text: "自由之地:西属佛罗里达的莫斯堡(1738 年)和巴哈马,Creole 号上的人 1841 年在那里获得自由。", facts: () => [['Fort Mose', `${M.MOSE.y}–${M.MOSE.destroyed}`], ["Creole 号", `${M.CREOLE.y}`]] },
  maroons: { text: "逃亡奴隶社区:自我解放的人在整个离散族群的沼泽、山地和森林中自由生活。", facts: s => { const m = M.maroonNow(s.c); return [['now', m.name], ["地点，时间", m.note]]; } },
  plantations: { text: "逃亡奴隶逃离的奴隶社会:美国南方、加勒比地区和巴西的种植园海岸。", facts: () => [] },
  brazil: { text: "巴西:渡过中间航道幸存的人中约有一半在此上岸;它是美洲最后一个废除奴隶制的国家。", facts: () => [['abolition', `${M.BRAZIL.abolished}`], ["马莱起义", `${M.BRAZIL.male}`], ["帕尔马雷斯", `${M.BRAZIL.palmares[0]}–${M.BRAZIL.palmares[1]}`]] },
  indian: { text: "印第安领地(今俄克拉何马),联邦政府把切罗基、奇克索、乔克托、马斯科吉(克里克)和塞米诺尔各民族,连同其中一些人奴役的人,迁到了这里。", facts: () => [["被这些民族奴役的人", `nearly ${n(M.IT_ENSLAVED)}`], ["奴隶制终结", `${M.IT_TREATIES} treaties`]] },
  emigration: { text: "移民与殖民:蓝色是黑人主导的行动,灰色是由白人主导的美国殖民协会的利比里亚。", facts: s => { const e = M.emigNow(s.c); return [['to', `${e.name}, ${e.y}`], ['who', e.who]]; } },
  free: { text: "自由的土地:1860 年的自由州、加拿大(自 1834 年起整个大英帝国废除奴隶制)和墨西哥(1829 年废奴)。", facts: () => [["自由州", `${M.FREE.length}`]] },
  slavestates: { text: "1860 年的十五个蓄奴州。", facts: () => [['states', `${M.LOWER.length + M.UPPER.length}`]] },
  ugrr: { text: "众多路线中的三条:从马里兰东岸经费城和纽约到加拿大的圣凯瑟琳斯(塔布曼向北的路);从肯塔基渡过俄亥俄河到底特律;从得克萨斯进入墨西哥。", facts: () => [["获得自由", `估计 ${n(M.UGRR.reached)}`], ["《逃亡奴隶法》", M.UGRR.fsa.join(', ')]] },
  ship: { text: "一艘奴隶船的两层甲板平面图,依据《布鲁克斯号》版画绘制。是示意图,不是该版画的复制品。", facts: () => [['crossing', `最长 ${M.BROOKS.days} 天`]] },
  captives: { text: "1789 年那幅版画所画的人,随着一排一排地填满:约为这类船实际载人数的一半。", facts: s => [["已画出", `${M.shipFill(s.c)} of ${M.BROOKS.drawn}`], ["死于航途", `about ${pct(M.DIED)}`]] },
  omitted: { text: "示意图略去的东西:起义时船员退守的屏障、沿栏杆防止被掳者跳海的网,以及枪炮。", facts: () => [] },
  journey: { text: "三段旅程:被捕并被押往海岸,中间航道,以及深入内陆的最后航程。", facts: s => { const j = M.journeyNow(s.c); return [['now', j.name], ['', j.time]]; } },
  toll: { text: "上船与上岸人数,1501–1866 年(SlaveVoyages 估计)。", facts: () => [['embarked', n(T.embarked)], ['landed', n(T.landed)], ['died', pct(M.DIED)]] },
  enslavedpop: { text: "人口普查统计的被奴役者:1808 年禁止进口之后,人口主要靠出生增长。", facts: s => { const y = M.ecoYear(s.c); return [['year', `${Math.round(y)}`], ['enslaved', n(M.lerpSeries(M.CENSUS, y, 2))], ['1790 → 1860', `×${M.GROWTH.toFixed(1)}`]]; } },
  freepop: { text: "人口普查统计的自由黑人。", facts: s => { const y = M.ecoYear(s.c); return [['year', `${Math.round(y)}`], ['free', n(M.lerpSeries(M.CENSUS, y, 1))]]; } },
  cotton: { text: "每年棉花的包数(《美国历史统计》)。该数列止于 1850 年;此后各来源说法不一。", facts: s => { const y = Math.min(M.ecoYear(s.c), 1850); return [['year', `${Math.round(y)}`], ['bales', y < 1800 ? '—' : n(M.lerpSeries(M.COTTON, y) * 1000)]]; } },
  timeline: { text: "法典、案例与修正案,1650–1870 年:时间条上方的红色标记使奴隶制更加严密,下方的蓝色标记向它挑战或终结了它。", facts: s => { const y = M.lawYear(s.c), e = M.lawAt(y); return [['year', `${Math.round(y)}`], ['latest', e ? `${e.y}: ${e.text}` : '—']]; } },
  partus: { text: "Partus sequitur ventrem:孩子继承母亲的身份。自由的父亲(往往就是奴隶主本人)无法把自由传给孩子,这条血脉仍是奴隶。", facts: () => [["弗吉尼亚", '1662'], ["英国普通法", "父亲的身份"]] },
  african: { text: "从西非和中非带来的形式:葫芦班卓琴、鼓、盘绕的甜草篮。", facts: s => { const o = M.objNow(s.c); return [['now', o.name], ['', o.note]]; } },
  american: { text: "在美国重新创造的形式:贴花被子,以及戴维·德雷克签名并刻有诗句的炻器。", facts: s => { const o = M.objNow(s.c); return [['now', o.name], ['', o.note]]; } },
  names: { text: "非裔美国人给自己选择的称谓,按兴起的先后排列。年代只是大致的;有几种同时在用。", facts: () => M.NAMES.map(x => [x.name, x.era]) },
  women: { text: "女性写的书:菲利斯·惠特利的诗集,玛丽·普林斯和索杰纳·特鲁斯的叙事,哈丽雅特·雅各布斯的 Incidents。", facts: () => M.BOOKS.filter(b => b.pal === 'red').map(b => [`${b.y}`, b.who]) },
  men: { text: "男性写的书:艾奎亚诺、沃克、道格拉斯、诺瑟普。", facts: () => M.BOOKS.filter(b => b.pal === 'blue').map(b => [`${b.y}`, b.who]) },
  carte: { text: "Carte de visite:贴在卡片上的小照片,成千上万地出售和交换。索杰纳·特鲁斯出售自己的照片来为她的工作筹款。", facts: () => [['size', "约 2½ × 4 英寸"], ['use', "出售、交换、收藏"]] },
  freemen: { text: "来自北方的自由黑人男子:在 200,000 名服役者中约 50,000 人。", facts: () => [['served', `about ${n(M.USCT.free)}`]] },
  freedmen: { text: "曾被奴役的男子,被联邦军队和《解放宣言》解放:约 150,000 人。", facts: s => [['served', `about ${n(M.USCT.freed)}`], ["列队", `${n(M.soldiersIn(s.c))} of ${n(M.USCT.total)}`]] },
  pay: { text: "每月军饷:黑人士兵扣除服装费后得到 $7,白人列兵是 $13,直到国会在 1864 年使两者相同。", facts: () => [["白人列兵", `$${M.USCT.payWhite}`], ["黑人士兵", `$${M.USCT.payBlack},然后是 $${M.USCT.payWhite}`]] },
  wheel: { text: "一年,1 月在顶部,指针绕一圈。", facts: s => [['day', `${Math.round(M.wheelDay(s.c))}`]] },
  usdays: { text: "美国的自由纪念日:解放日、六月节、7 月 5 日,以及第十三修正案的批准。", facts: () => M.DAYS.filter(d => d.pal === 'red').map(d => [d.name, `${d.y}`]) },
  westindies: { text: "8 月 1 日:英属西印度群岛的解放(1834 年),长期受到非裔美国废奴主义者的庆祝。", facts: () => [['since', '1834']] },
};
