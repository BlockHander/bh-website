// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js. Quotations are from public-domain texts, each
// checked against the archive named in the comment beside it.
import * as M from './model.js';
import { ST } from './world.js';

const n = M.n, pct = x => `${Math.round(x * 100)}%`;
const T = M.TRADE, C1790 = M.CENSUS[0], C1860 = M.CENSUS.at(-1);
const flag = i => `${M.FLAGS[i][0]}（${(M.FLAGS[i][1] / 1e6).toFixed(1)} 百萬）`;
const NOLOOK = { trade: 0, dom: 0, revolt: 0, maroon: 0, emig: 0, ugrr: 0 };
const look = k => ({ ...NOLOOK, [k]: 1 });

export const PAGES = [
  {
    kicker: '2.1–2.2', title: "非洲探險者與通往美國的奴隸貿易", sub: "第 2 單元：自由、奴役與反抗，16 世紀至 1865 年",
    body: `
      <p class="lede">最初的非洲人來到美洲時身分各異：有人是征服戰爭的士兵，有人是被奴役的勞工，也有人是自由的技術工人。不到一個世紀，大西洋奴隸貿易就讓非洲人成為橫渡大洋前往美洲的最大群體，這項貿易持續了 350 多年。</p>
      <p><b>征服中的非洲人。</b><b>胡安·加里多</b>生於剛果王國，經里斯本到西班牙，是自由人，並在西班牙軍隊中服役；${M.GARRIDO.florida} 年他隨胡安·龐塞·德萊昂的遠征隊航向今日的佛羅里達，是已知第一位抵達後來成為美國之地的非洲人。他靠在征服原住民的戰事中當兵來保住自由。<b>埃斯特萬尼科</b>（Esteban）是來自${M.ESTEVANICO.from}、被奴役的穆斯林，是 ${M.ESTEVANICO.forced} 年一支遇難西班牙遠征隊的四名倖存者之一；他當醫者、嚮導與翻譯，走遍德州與美國西南部，最後被抵抗西班牙人的祖尼人殺死。不過，大多數非洲人是以被奴役勞工的身分來到礦場與田地，為歐洲人創造利潤。</p>
      <p><b>規模。</b>${T.years[0]} 到 ${T.years[1]} 年間，約有 ${(T.embarked / 1e6).toFixed(1)} 百萬名非洲人被迫登上前往美洲的船，共約 ${n(T.voyages)} 次已知航程，約 ${(T.landed / 1e6).toFixed(1)} 百萬人撐過橫渡。在 1800 年代以前，從非洲來到美洲的人比從其他任何地方來的都多。五大運送國是 ${flag(0)}、${flag(1)}、${flag(2)}、${flag(3)} 與 ${flag(4)}。</p>
      <p><b>前往美國。</b>倖存者中只有約 ${pct(T.usShare)}，大約 ${n(T.usArrived)} 人，是直接從非洲運到後來的美國；多數人被送往巴西與加勒比地區。直接運來的人中有 ${pct(T.charleston)} 在南卡羅來納的<b>查爾斯頓</b>上岸，那裡是這項貿易的中心。</p>
      <table class="data">
        <tr><th>非洲地區</th><th>抵達美國人數所占比例</th></tr>
        ${M.REGIONS.map(r => `<tr><td>${r.name}</td><td>${r.share}%</td></tr>`).join('')}
      </table>
      <p>塞內甘比亞與中西非（安哥拉）合計供應了將近一半。被俘者來自許多民族，包括<b>沃洛夫人</b>、<b>阿坎人</b>、<b>伊博人</b>與<b>約魯巴人</b>，而且將近一半來自信奉伊斯蘭教或基督教的地區。各群體定居的地方，塑造了南方各黑人社群中非洲語言、習俗與信仰的組合。</p>
      <p>圖解：各地區隆起成<span style="color:var(--red)">紅色</span>，高度代表抵達人數的比例；前往查爾斯頓的航程一條條畫出；<span style="color:var(--blue)">藍色</span>是巴西與加勒比地區，多數被俘者在那裡上岸。</p>`,
    cam: { target: [ST.atl + 0.2, 0, 0.4], az: 0, el: 62, dist: 74 }, lit: 'crossings', look: look('trade'), scene: 'trade',
    fig: "通往後來美國的貿易",
  },
  {
    kicker: '2.3–2.4', title: "捕獲、中間航程與海上反抗", sub: "三段式旅程與奴隸船",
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
    fig: "奴隸船平面圖",
  },
  {
    kicker: '2.5', title: "奴隸拍賣與國內奴隸貿易", sub: "「第二次中間航程」",
    body: `
      <p class="lede">After Congress banned bringing enslaved people from abroad in ${M.IMPORT_BAN}, the trade turned inward. Over a million African Americans were sold from the upper South to the cotton and sugar lands of the lower South: the largest forced migration in American history.</p>
      <p>With imports banned, the enslaved population grew mainly through births, and the demand for laborers in the <b>lower South</b> (South Carolina, Georgia, Florida, Alabama, Mississippi, Louisiana and Texas) made enslaved people there especially valuable as commodities. Traders bought people in the <b>upper South</b>, in states like Virginia, Maryland, Kentucky, Tennessee and Missouri, and moved them south in chained columns called <b>coffles</b>, marching hundreds of miles, or by ship round Florida to New Orleans. The removal of Indigenous nations, as on the Trail of Tears, opened the land they were forced onto.</p>
      <p>About ${n(M.DOM.moved)} people were displaced this way between ${M.DOM.from} and ${M.DOM.to}: about ${M.DOM_RATIO.toFixed(1)} times the roughly ${n(T.usArrived)} who had come straight from Africa. Historians call it the <b>Second Middle Passage</b>. It broke up families, as children, spouses and parents were sold apart.</p>
      <p><b>The auction.</b> At auctions enslavers wielded the law and the doctrine of white supremacy over people’s bodies and minds: people were stripped and inspected, and those who resisted sale could be whipped in front of their families. Broadsides like one for an auction at the Charleston courthouse (1859) listed people by name and age alongside livestock and goods.</p>
      <p><b>Writing against it.</b> African American writers described the sale of human beings to counter the claim that slavery was benign. <b>Solomon Northup</b>, a free New Yorker kidnapped in Washington in 1841 and sold to Louisiana, told in <i>Twelve Years a Slave</i> (1853) of being driven to “Freeman’s slave pen” in New Orleans and sold there, separated from the other captives he had come to know.</p>
      <!-- Solomon Northup, Twelve Years a Slave (1853): https://www.gutenberg.org/ebooks/45631 -->
      <p>The figure: the upper South in <span style="color:var(--blue)">blue</span>, which sold people; the lower South in <span style="color:var(--red)">red</span>, which bought them; and the routes south, on foot and by sea.</p>`,
    cam: { target: [ST.atl - 8.2, 0, -4.3], az: 0, el: 58, dist: 28 }, lit: 'coffles', look: look('dom'), scene: 'dom',
    fig: "國內奴隸貿易",
  },
  {
    kicker: '2.6', title: "勞動、文化與經濟", sub: "棉花、人口普查與誰掌握財富",
    body: `
      <p class="lede">被奴役者與他們的勞動是美國經濟的基石，無論南方或北方，然而他們和他們的後代卻被擋在他們所體現與創造的財富之外。</p>
      <table class="data">
        <tr><th></th><th>作物</th><th>勞動方式</th><th>由此產生的事物</th></tr>
        ${M.SYSTEMS.map(s => `<tr><td>${s.name}</td><td>${s.crops}</td><td>${s.how}</td><td>${s.culture}</td></tr>`).join('')}
      </table>
      <p>在<b>集體勞動制</b>下，被奴役者在監工的看管下一起從日出工作到日落，並創作帶有切分節奏的勞動歌曲來維持步調。在低地用於稻米與靛藍的<b>定額勞動制</b>下，他們單獨完成每日定額，受到的監督較少，這有助於保存以非洲為基礎的習俗，例如<b>古勒</b>克里奧爾語。</p>
      <p><b>棉花與人口普查。</b>艾利·惠特尼的軋棉機（${M.GIN} 年）使短纖維棉花在整個南方有利可圖，產量暴增，從 ${M.COTTON[0][0]} 年的 ${n(M.COTTON[0][1] * 1000)} 包到 ${M.COTTON.at(-1)[0]} 年的 ${n(M.COTTON.at(-1)[1] * 1000)} 包。被奴役人口從 ${C1790[0]} 年的 ${n(C1790[2])} 人增加到 ${C1860[0]} 年的 ${n(C1860[2])} 人，約為 ${M.GROWTH.toFixed(1)} 倍。</p>
      <table class="data">
        <tr><th>人口普查</th><th>被奴役者</th><th>自由黑人</th></tr>
        ${M.CENSUS.map(([y, f, e]) => `<tr><td>${y}</td><td>${n(e)}</td><td>${n(f)}</td></tr>`).join('')}
      </table>
      <p><b>北方與南方。</b>奴隸制把各地區連在一起。北方的銀行、保險公司、航運商與紡織廠從被奴役者種出的棉花中獲利，所以即使是很少參與非洲貿易的城市，也受惠於奴隸制經濟。而且因為被奴役者沒有工資，也沒有擁有財產的法律權利，奴隸制固化了沿種族界線的財富差距，這種差距在奴隸制結束後仍持續很久。</p>
      <p>圖解：方格紙上的人口普查，被奴役者為<span style="color:var(--red)">紅色</span>（前排每一個人形代表 250,000 人），自由黑人為灰色，棉花為<span style="color:var(--blue)">藍色</span>（每一包代表 250,000 包）。</p>`,
    cam: { target: [ST.eco, 2.4, 0.8], az: 0, el: 20, dist: 31 }, lit: 'enslavedpop', look: {}, scene: 'eco',
    fig: "棉花與人口普查，1790–1860",
  },
  {
    kicker: '2.7–2.8', title: "奴隸制與美國法律；種族的社會建構", sub: "奴隸法典、里程碑案例與「子隨母身分」原則（partus sequitur ventrem）",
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
    fig: "法律，1650–1870",
  },
  {
    kicker: '2.9–2.10', title: "創造非裔美國文化；黑人自豪感與命名", sub: "音樂、工藝、語言與名字的問題",
    body: `
      <p class="lede">被奴役者從許多非洲民族及其與歐洲和原住民鄰人的相遇中，創造出一種新文化：非裔美國文化。</p>
      <p><b>工藝與記憶。</b>非裔美國人把非洲美學帶進陶藝，並讓拼布成為講述故事與保存記憶的媒介。陶工<b>戴夫·德雷克</b>（“Dave”）在南卡羅來納州埃奇菲爾德被奴役，他在大型石陶罐上簽名並註明日期，如 1858 年的那一件，還在一些罐上刻詩句，而當時該州把教被奴役者讀書定為犯罪。低地的盤繞甜茅草<b>簸米籃</b>沿用塞內甘比亞的形制。</p>
      <p><b>樂器與音樂。</b>被奴役的音樂家用葫蘆與獸皮重建西非樂器：沙鈴、鼓與<b>班卓琴</b>。他們把基督教聖歌與非洲的表演方式（<b>一呼一應</b>、拍手、即興、切分音）融合，創造出靈歌，也就是福音音樂與藍調的基礎；路易斯安那的塞內甘比亞人與中西非人塑造了藍調，其音樂體系與塞內甘比亞的<i>fodet</i>相符。</p>
      <p><b>靈歌</b>（也稱苦難之歌與歡慶之歌）唱出艱難與希望，維繫信仰與社群，並帶有暗碼般的含意：解放之歌可能暗示經由地下鐵路逃亡的計畫。<b>語言</b>也在融合：習慣跨語言貿易的非洲人創造出<b>古勒語</b>等克里奧爾語，混合西非與歐洲的語言。</p>
      <p><b>我們該怎麼稱呼自己。</b>在美國，直到 1820 年代末，“African”都是非洲裔人最常用的名稱，由非洲衛理聖公會等自由黑人機構選用。後來，白人領袖為了把自由黑人送回非洲而創立的<b>美國殖民協會</b>（${M.ACS} 年），把這個名稱變成了武器。許多人的回應是強調自己是美國人，並在寄給<i>Freedom’s Journal</i>（${M.FREEDOMS_JOURNAL} 年）、<i>The Liberator</i>與<i>The Colored American</i>的信中，以及從 ${M.CONVENTIONS} 年起的有色人種大會上，討論“Colored American”之類的名稱。後來的世代選擇了 Afro-American、Black 與 African American。</p>
      <table class="data">
        <tr><th>名稱</th><th>興起時間</th></tr>
        ${M.NAMES.map(x => `<tr><td>${x.name}</td><td>${x.era}</td></tr>`).join('')}
      </table>
      <p>圖解：從非洲帶來的形制為<span style="color:var(--red)">紅色</span>（班卓琴、鼓、盤繞的籃子），在美國重新創造的形制為<span style="color:var(--blue)">藍色</span>（拼布、德雷克的陶罐），後方依序升起各個名稱（年代為大約）。</p>`,
    cam: { target: [ST.cult, 0.9, -0.4], az: 0, el: 24, dist: 34 }, lit: 'african', look: {}, scene: 'cult',
    fig: "工藝、音樂與名字",
  },
  {
    kicker: '2.11–2.13', title: "斯托諾、莫斯堡、海地與美國的叛亂", sub: "避難與反叛",
    body: `
      <p class="lede">被奴役者每天都在反抗，有時也會起義。西屬佛羅里達提出的自由、海地革命與黑人教會的信仰，都助長了這場鬥爭。</p>
      <p><b>日常反抗。</b>被奴役者放慢工作、弄壞工具、拿取食物、逃跑。教會把社群聚在一起慶祝、哀悼、分享消息，在北方還進行組織，這些日常行動支撐了邁向廢奴的更大運動。</p>
      <p><b>西屬佛羅里達。</b>從 1600 年代起，逃離卡羅來納與喬治亞奴隸制的人逃往聖奧古斯丁（建於 1565 年），西班牙向改信天主教的人提供自由。${M.MOSE.y} 年，總督在<b>方濟各·梅嫩德斯</b>的領導下建立了<b>聖特蕾莎·德·莫斯皇家恩典城</b>（Gracia Real de Santa Teresa de Mose），他是曾在亞馬西戰爭中對抗英國人的塞內甘比亞人：這就是莫斯堡，今日美國境內第一個獲官方認可的自由黑人城鎮。</p>
      <p><b>斯托諾</b>（${M.STONO.y} 年）。部分受這項承諾啟發，來自安哥拉地區的<b>傑米</b>在南卡羅來納率領 ${M.STONO.rebels} 名被奴役者，其中許多是來自剛果王國、說葡萄牙語的天主教徒，他們一路向佛羅里達進發，一路燒毀種植園。殖民地鎮壓了這場叛亂，通過了 ${M.STONO.code} 年的嚴苛法典，並入侵佛羅里達，在 ${M.MOSE.destroyed} 年摧毀了莫斯堡。</p>
      <p><b>海地</b>（${M.HAITI.from}–${M.HAITI.to} 年）。這是唯一一次推翻殖民、蓄奴政府的被奴役者起義，把法國最富有的殖民地聖多明各變成海地，一個沒有奴隸制的黑人共和國，也是美洲第二個獨立國家。馬龍人傳遞消息並領導攻擊，許多戰士曾是剛果內戰中的士兵。戰爭的代價使拿破崙把路易斯安那賣給美國（${M.HAITI.louisiana} 年），使美國的面積幾乎增加一倍，也讓奴隸制得以進入新土地；法國在 ${M.HAITI.abolished[0]} 到 ${M.HAITI.abolished[1]} 年間在整個帝國內廢除奴隸制；蔗糖生產轉移到古巴、巴西與美國。難民，也就是帶著被奴役者的種植園主，抵達巴爾的摩、紐約與費城，助長了恐懼，促成了《外國人與煽動叛亂法》（1798 年）的通過。海地為了獲得法國承認而向法國支付賠款（${M.HAITI.indemnity} 年），持續約 ${M.HAITI.years} 年。對許多非裔美國人來說，海地顯示了美國革命沒有兌現的承諾，並一直是黑人自由與主權的象徵。</p>
      <p><b>美國境內的叛亂。</b>${M.REVOLTS[0].y} 年，從聖多明各被帶到南卡羅來納—喬治亞海岸一處西班牙殖民地的非洲人，發動了今日美國境內已知最早的叛亂，並逃往附近的原住民社群。${M.DESLONDES.y} 年，<b>查爾斯·德斯隆德</b>受海地啟發，在<b>德意志海岸起義</b>中率領多達 ${M.DESLONDES.people} 人朝紐奧良前進，這是美國土地上規模最大的一次，後來遭暴力鎮壓。信仰啟發了<b>丹馬克·韋齊</b>在查爾斯頓計畫的起義（1822 年）與<b>奈特·特納</b>在維吉尼亞的叛亂（1831 年）。${M.CREOLE.y} 年，<b>麥迪遜·華盛頓</b>在從維吉尼亞駛往紐奧良的奴隸船<i>Creole</i>上領導兵變，把船駛到英國已廢除奴隸制（${M.CREOLE.britishAbolition} 年）的巴哈馬：${M.CREOLE.freed} 人獲得自由。</p>
      <p>圖解：叛亂為<span style="color:var(--red)">紅色</span>，避難所為<span style="color:var(--blue)">藍色</span>，各在其發生的年份升起。</p>`,
    cam: { target: [ST.atl - 7.0, 0, -3.0], az: 0, el: 60, dist: 28 }, lit: 'revolts', look: look('revolt'), scene: 'revolt',
    fig: "叛亂與避難所，1526–1841",
  },
  {
    kicker: '2.14–2.15', title: "北方的黑人組織；馬龍社會", sub: "自由社群與自我解放的社群",
    body: `
      <p class="lede">自由黑人在城市中建立了自己的機構，而在整個離散社群中，逃離奴隸制的人建立起奴隸主勢力所及之外的完整社群。</p>
      <p><b>自由社群。</b>自由黑人人口從 ${C1790[0]} 年的 ${n(C1790[1])} 人增加到 ${C1860[0]} 年的 ${n(C1860[1])} 人，約占所有美國黑人的 ${pct(M.FREE_1860)}。住在南方的自由黑人比北方多，但各地的自由黑人與被奴役者相比都是少數。在費城、紐約、紐奧良與其他城市，他們建立了<b>互助會</b>，出資興辦學校、企業與獨立教會，並支持黑人作家與演說者。</p>
      <p><b>黑人女性行動者。</b>波士頓的<b>瑪麗亞·W·斯圖爾特</b>是第一位發表政治宣言的黑人女性，也是最早向公眾演說的美國女性之一。在她的演講“Why Sit Ye Here and Die?”（${M.STEWART.speech} 年）中，她抗議北方自由黑人女性只能從事狹窄、卑微的工作。黑人女性行動者指出種族與性別歧視在她們生活中的交織；她們同時為廢奴與女權而戰，為婦女參政運動開路，並預示了至今仍是非裔美國人政治核心的種族、性別與階級辯論。</p>
      <p><b>馬龍人。</b>逃離奴隸制並生活在隱蔽之處的自由人被稱為<b>馬龍人</b>。有些社群存續幾年，有些長達一個世紀；他們由自我解放者與其中生來自由的人組成，在其中，以非洲為基礎的語言與習俗融合並繁盛，即使馬龍人要面對疾病、飢餓與隨時可能被擄的威脅。</p>
      <table class="data">
        <tr><th>社群</th><th>地點與時間</th></tr>
        ${M.MAROONS.map(m => `<tr><td>${m.name}</td><td>${m.note}</td></tr>`).join('')}
      </table>
      <p>馬龍社群在西屬美洲稱為<i>palenques</i>，在巴西稱為<i>quilombos</i>，其中<b>帕爾馬雷斯</b>存續了近一個世紀。他們的領袖為保衛自由而作戰，如<b>巴亞諾</b>在巴拿馬對抗西班牙，<b>南妮女王</b>在牙買加對抗英國人；也有人簽訂條約，條約規定他們要協助鎮壓奴隸叛亂。</p>
      <p>圖解：馬龍社群為<span style="color:var(--blue)">藍色</span>，在他們所逃離的奴隸社會（<span style="color:var(--red)">紅色</span>）之上一個接一個出現。</p>`,
    cam: { target: [ST.atl - 3.2, 0, -0.2], az: 0, el: 62, dist: 50 }, lit: 'maroons', look: look('maroon'), scene: 'maroon',
    fig: "離散社群中的馬龍社群",
  },
  {
    kicker: '2.16–2.18', title: "巴西、原住民領地與移居之爭", sub: "離散社群的比較，以及在哪裡才能自由",
    body: `
      <p class="lede">Slavery took different shapes across the diaspora and the continent, and free Black Americans debated whether freedom was to be won in the United States or found beyond it.</p>
      <p><b>Brazil</b> received more enslaved Africans than anywhere else: about half of the roughly ten million who survived the crossing, forced into sugar, gold, coffee, ranching and urban work. So many were African-born that communities preserved practices still alive today, such as <b>capoeira</b>, a martial art set to music and call and response, and the <b>congada</b>, honoring the king of Kongo and Our Lady of the Rosary. In ${M.BRAZIL.male} Muslim Africans led the <b>Malê</b> revolt in Salvador. Manumission was frequent under Iberian law and Catholic custom, so Brazil’s free population of African descent grew large long before ${M.BRAZIL.abolished}, when it became the last country in the Americas to abolish slavery. In the United States, by contrast, the enslaved population kept growing after the ${M.IMPORT_BAN} ban, through births, to about four million: some half of all enslaved people in the Americas by the Civil War.</p>
      <p><b>African Americans in Indigenous territory.</b> Some freedom seekers found refuge among the <b>Seminoles</b> of Florida, were welcomed as kin, and fought beside them against removal in the Second Seminole War (${M.SEMINOLE_WAR[0]}–${M.SEMINOLE_WAR[1]}). But the five large Indigenous nations of the Southeast also enslaved Black people, adopted slave codes and patrols, and took the people they enslaved with them on the Trail of Tears. Codifying racial slavery hardened racial lines, cut Black–Indigenous kinship ties and made mixed-race members outsiders.</p>
      <p><b>Emigration.</b> As abolition spread in Latin America and the Caribbean, some African Americans looked for freedom abroad. In ${M.CUFFEE.y} the merchant <b>Paul Cuffee</b> took ${M.CUFFEE.people} African Americans to Freetown, Sierra Leone. <b>Martin R. Delany</b>, in <i>The Condition, Elevation, Emigration, and Destiny of the Colored People of the United States</i> (${M.DELANY.book}), argued that Black Americans were “a nation within a nation,” denied equality, and urged emigration to Central or South America. Black-led emigration of this kind, rooted in Black nationalism, unity and self-determination, was distinct from the white-led American Colonization Society, which founded Liberia (1822) to remove free Black people from the US.</p>
      <!-- Delany (1852), ch. 1: https://www.gutenberg.org/ebooks/17154 -->
      <p><b>Staying.</b> Anti-emigrationists, Frederick Douglass among them, insisted on their birthright as Americans: abolition and equality were the nation’s own ideals, and they meant to win full citizenship at home. Even so, the Fugitive Slave Acts left formerly enslaved abolitionists open to recapture in the North, and many, Douglass included, spent years in Britain and Ireland, campaigning from there. Both sides pointed to the same paradox: a nation celebrating its independence while denying citizenship to millions and profiting from their labor.</p>
      <p>The figure: Brazil in <span style="color:var(--red)">red</span>; emigrants’ routes and destinations in <span style="color:var(--blue)">blue</span>, the Colonization Society’s Liberia and Indian Territory in gray.</p>`,
    cam: { target: [ST.atl - 2.0, 0, -0.8], az: 0, el: 62, dist: 60 }, lit: 'emigration', look: look('emig'), scene: 'emig',
    fig: "巴西、印第安領地與移居路線",
  },
  {
    kicker: '2.19–2.20', title: "激進反抗、廢奴主義與地下鐵路", sub: "沃克、加內特、塔布曼",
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
    fig: "地下鐵路",
  },
  {
    kicker: '2.21–2.22', title: "奴隸自述中的藝術、攝影與性別", sub: "以文字與圖像描繪的自畫像",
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
    fig: "自述與肖像",
  },
  {
    kicker: '2.23', title: "內戰與黑人社群", sub: "為自由與公民權而戰",
    body: `
      <p class="lede">非裔美國人使內戰成為一場反對奴隸制的戰爭：他們逃往聯邦防線、為軍隊工作與護理，並在其中作戰。</p>
      <p>軍隊一靠近，數以千計的被奴役者就逃往聯邦防線。男人擔任士兵與勞工；女人擔任廚師、護士、洗衣工與間諜。北方的自由黑人社群為逃離奴隸制的難民募款，並南下創辦學校、提供醫療。</p>
      <p><b>士兵。</b>黑人起初被禁止作戰，直到聯邦需要兵員，尤其是在《解放宣言》（${M.EMANCIPATION} 年）之後才被徵召。在陸軍與海軍服役的約 ${n(M.USCT.total)} 人中，約 ${n(M.USCT.free)} 人是北方的自由人，約 ${n(M.USCT.freed)} 人是被聯邦軍隊與宣言解放的前奴隸。他們在不平等的條件下入伍：黑人士兵每月薪餉 $${M.USCT.payBlack}，白人二等兵則為 $${M.USCT.payWhite}，直到國會在 ${M.USCT.equalPay} 年使薪餉相等；被俘的黑人士兵有被奴役或被處死的風險。對許多人來說，服役證明了他們對公民權的主張。弗雷德里克·道格拉斯有兩個兒子服役的麻薩諸塞第 54 團，在 ${M.FORT_WAGNER} 年攻擊了瓦格納堡。</p>
      <p><b>在家鄉。</b>北方的黑人社群遭到反對黑人從軍與公民權者的暴力對待；在 ${M.DRAFT_RIOTS} 年的紐約徵兵暴動中，暴民（主要是對徵兵心懷怨恨的愛爾蘭移民工人）攻擊黑人社區，殺害了紐約的黑人。黑人士兵因拯救聯邦、終結奴隸制而長久懷有自豪，儘管他們很晚才得到表彰；保羅·勞倫斯·鄧巴的詩，如“The Colored Soldiers”（1895 年），以及戰爭的照片，保存了他們的服役事蹟。</p>
      <p>圖解：每個人形代表 ${n(M.USCT.per)} 名士兵，北方自由人為<span style="color:var(--blue)">藍色</span>，前奴隸為<span style="color:var(--red)">紅色</span>；旁邊是一個月的薪餉。</p>`,
    cam: { target: [ST.war + 0.4, 0.9, 0.2], az: 0, el: 36, dist: 40 }, lit: 'freedmen', look: {}, scene: 'war',
    fig: "聯邦的黑人士兵",
  },
  {
    kicker: '2.24', title: "自由紀念日", sub: "紀念仍在持續的自由鬥爭",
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
    fig: "一年中的自由紀念日",
  },
];

const regFacts = () => M.REGIONS.map(r => [r.name.split(' (')[0], `${r.share}%`]);
export const PLATES = {
  regions: { text: "被俘者直接被帶到後來的美國，其來源的非洲地區，高度代表抵達人數的比例（CED 的地圖，來自 SlaveVoyages 資料）。塞內甘比亞與中西非供應了將近一半；2.7% 來源不明。", facts: regFacts },
  landings: { text: "巴西與加勒比地區，絕大多數被俘者在此上岸：光是巴西就接收了所有撐過橫渡者的約一半。", facts: () => [["前往巴西", "大約一半"], ["直接前往美國", `about ${pct(T.usShare)}`]] },
  crossings: { text: "前往查爾斯頓的航程，依地區畫出。路線是示意性的：船隻走過許多路徑，到過許多港口。", facts: s => { const r = M.crossNow(s.c); return [['region', r.name], ["運出地", r.portName], ["占美國抵達人數的比例", `${r.share}%`]]; } },
  charleston: { text: "南卡羅來納的查爾斯頓：美國這項貿易的中心。", facts: () => [["直接從非洲抵達的人數", pct(T.charleston)], ["美國總計", `about ${n(T.usArrived)}`]] },
  lowersouth: { text: "下南方（CED 的清單）：南卡羅來納、喬治亞、佛羅里達、阿拉巴馬、密西西比、路易斯安那與德州。棉花與蔗糖使它成為買進人口的地區。", facts: () => [['states', M.LOWER.join(', ')]] },
  uppersouth: { text: "上南方，隨著菸草地力耗盡、棉價上漲，那裡的奴隸主把人往南賣。", facts: () => [['states', M.UPPER.join(', ')]] },
  coffles: { text: "國內奴隸貿易：人鏈隊走陸路到納奇茲，船隻繞過佛羅里達駛往紐奧良。", facts: s => [['year', `${Math.round(M.domYear(s.c))}`], ["遷移人數，1808–1860", `over ${n(M.DOM.moved)}`], ["對比直接從非洲運來", `${M.DOM_RATIO.toFixed(1)}×`]] },
  haiti: { text: "法國最富有的殖民地聖多明各變成海地：唯一一次推翻蓄奴殖民地的被奴役者起義。", facts: () => [['revolution', `${M.HAITI.from}–${M.HAITI.to}`], ["出售路易斯安那", `${M.HAITI.louisiana}`], ["對法國的賠款", `從 ${M.HAITI.indemnity} 年起，約 ${M.HAITI.years} 年`]] },
  revolts: { text: "被奴役者的起義，各在其發生的年份升起。", facts: s => { const e = M.revAt(M.revYear(s.c)); return [['year', `${Math.round(M.revYear(s.c))}`], ['latest', e ? `${e.name}, ${e.y}` : '—']]; } },
  refuges: { text: "自由之地：西屬佛羅里達的莫斯堡（1738 年）與巴哈馬，Creole 號上的人在 1841 年於此獲得自由。", facts: () => [['Fort Mose', `${M.MOSE.y}–${M.MOSE.destroyed}`], ["Creole 號", `${M.CREOLE.y}`]] },
  maroons: { text: "馬龍社群：自我解放的人在整個離散社群的沼澤、山區與森林中自由生活。", facts: s => { const m = M.maroonNow(s.c); return [['now', m.name], ["何地、何時", m.note]]; } },
  plantations: { text: "馬龍人逃離的奴隸社會：美國南方、加勒比地區與巴西的種植園海岸。", facts: () => [] },
  brazil: { text: "巴西：撐過中間航程的人中約有一半在此上岸；它是美洲最後一個廢除奴隸制的國家。", facts: () => [['abolition', `${M.BRAZIL.abolished}`], ["馬萊叛亂", `${M.BRAZIL.male}`], ["帕爾馬雷斯", `${M.BRAZIL.palmares[0]}–${M.BRAZIL.palmares[1]}`]] },
  indian: { text: "印第安領地（今日的奧克拉荷馬），聯邦政府把切羅基、奇克索、喬克托、馬斯科吉（克里克）與塞米諾爾各部族及其中一些部族奴役的人遷到這裡。", facts: () => [["被各部族奴役的人", `nearly ${n(M.IT_ENSLAVED)}`], ["奴隸制結束", `${M.IT_TREATIES} treaties`]] },
  emigration: { text: "移居與殖民：藍色是由黑人主導的行動，灰色是白人主導的美國殖民協會的賴比瑞亞。", facts: s => { const e = M.emigNow(s.c); return [['to', `${e.name}, ${e.y}`], ['who', e.who]]; } },
  free: { text: "自由土地：1860 年的自由州、加拿大（自 1834 年起整個大英帝國廢除奴隸制）與墨西哥（1829 年廢奴）。", facts: () => [["自由州", `${M.FREE.length}`]] },
  slavestates: { text: "1860 年的十五個蓄奴州。", facts: () => [['states', `${M.LOWER.length + M.UPPER.length}`]] },
  ugrr: { text: "眾多路線中的三條：從馬里蘭東岸經費城與紐約到加拿大的聖凱瑟琳斯（塔布曼北上的路）；從肯塔基越過俄亥俄河到底特律；從德州進入墨西哥。", facts: () => [["獲得自由", `估計 ${n(M.UGRR.reached)}`], ["《逃亡奴隸法》", M.UGRR.fsa.join(', ')]] },
  ship: { text: "奴隸船的兩層甲板平面圖，仿自布魯克斯版畫。這是示意圖，不是版畫的複製品。", facts: () => [['crossing', `最長 ${M.BROOKS.days} 天`]] },
  captives: { text: "1789 年版畫所畫的人，隨著畫面把他們一排排塞進去而逐一填上：約為這類船實際載運人數的一半。", facts: s => [["已畫出", `${M.shipFill(s.c)} of ${M.BROOKS.drawn}`], ["在橫渡途中死亡", `about ${pct(M.DIED)}`]] },
  omitted: { text: "圖解省略的部分：叛亂時船員退守的屏障、沿欄杆防止被俘者跳海的網，以及槍械。", facts: () => [] },
  journey: { text: "三段式旅程：被捕並押往海岸、中間航程，以及深入內陸的最後航程。", facts: s => { const j = M.journeyNow(s.c); return [['now', j.name], ['', j.time]]; } },
  toll: { text: "登船與上岸人數，1501–1866 年（SlaveVoyages 估計）。", facts: () => [['embarked', n(T.embarked)], ['landed', n(T.landed)], ['died', pct(M.DIED)]] },
  enslavedpop: { text: "人口普查統計的被奴役者：1808 年進口禁令之後，人口主要靠出生增加。", facts: s => { const y = M.ecoYear(s.c); return [['year', `${Math.round(y)}`], ['enslaved', n(M.lerpSeries(M.CENSUS, y, 2))], ['1790 → 1860', `×${M.GROWTH.toFixed(1)}`]]; } },
  freepop: { text: "人口普查統計的自由黑人。", facts: s => { const y = M.ecoYear(s.c); return [['year', `${Math.round(y)}`], ['free', n(M.lerpSeries(M.CENSUS, y, 1))]]; } },
  cotton: { text: "每年棉花包數（《美國歷史統計》）。數列止於 1850 年；之後各來源不一。", facts: s => { const y = Math.min(M.ecoYear(s.c), 1850); return [['year', `${Math.round(y)}`], ['bales', y < 1800 ? '—' : n(M.lerpSeries(M.COTTON, y) * 1000)]]; } },
  timeline: { text: "法典、案例與修正案，1650–1870 年：條帶上方的紅色圖釘使奴隸制更牢固，下方的藍色圖釘則挑戰或終結它。", facts: s => { const y = M.lawYear(s.c), e = M.lawAt(y); return [['year', `${Math.round(y)}`], ['latest', e ? `${e.y}: ${e.text}` : '—']]; } },
  partus: { text: "子隨母身分（Partus sequitur ventrem）：孩子承襲母親的身分。自由的父親，往往就是奴隸主本人，無法把自由傳給孩子，這條血脈仍是被奴役的。", facts: () => [["維吉尼亞", '1662'], ["英國普通法", "父親的身分"]] },
  african: { text: "從西非與中非帶來的形制：葫蘆班卓琴、鼓、盤繞的甜茅草籃。", facts: s => { const o = M.objNow(s.c); return [['now', o.name], ['', o.note]]; } },
  american: { text: "在美國重新創造的形制：貼花拼布，以及戴夫·德雷克簽名並刻字的石陶。", facts: s => { const o = M.objNow(s.c); return [['now', o.name], ['', o.note]]; } },
  names: { text: "非裔美國人為自己選擇的名稱，依其興起的順序排列。年代為大約；有幾個名稱曾同時使用。", facts: () => M.NAMES.map(x => [x.name, x.era]) },
  women: { text: "女性所著的書：菲利斯·惠特利的詩集、瑪麗·普林斯與索傑納·特魯斯的自述、哈莉特·雅各布斯的Incidents。", facts: () => M.BOOKS.filter(b => b.pal === 'red').map(b => [`${b.y}`, b.who]) },
  men: { text: "男性所著的書：艾奎亞諾、沃克、道格拉斯、諾薩普。", facts: () => M.BOOKS.filter(b => b.pal === 'blue').map(b => [`${b.y}`, b.who]) },
  carte: { text: "名片肖像（carte de visite）：貼在卡紙上的小型照片，成千上萬地販售與交換。索傑納·特魯斯販售自己的肖像來資助她的工作。", facts: () => [['size', "約 2½ × 4 英寸"], ['use', "販售、交換、收藏"]] },
  freemen: { text: "來自北方的自由黑人：在服役的 200,000 人中約 50,000 人。", facts: () => [['served', `about ${n(M.USCT.free)}`]] },
  freedmen: { text: "被聯邦軍隊與《解放宣言》解放的前奴隸：約 150,000 人。", facts: s => [['served', `about ${n(M.USCT.freed)}`], ["列隊", `${n(M.soldiersIn(s.c))} of ${n(M.USCT.total)}`]] },
  pay: { text: "每月薪餉：黑人士兵在扣除服裝費後拿到 $7，白人二等兵為 $13，直到國會在 1864 年使薪餉相等。", facts: () => [["白人二等兵", `$${M.USCT.payWhite}`], ["黑人士兵", `$${M.USCT.payBlack}，之後 $${M.USCT.payWhite}`]] },
  wheel: { text: "一年，1 月在上方，指針繞一圈。", facts: s => [['day', `${Math.round(M.wheelDay(s.c))}`]] },
  usdays: { text: "美國的自由紀念日：解放日、六月節、7 月 5 日，以及第十三修正案的批准。", facts: () => M.DAYS.filter(d => d.pal === 'red').map(d => [d.name, `${d.y}`]) },
  westindies: { text: "8 月 1 日：英屬西印度群島的解放（1834 年），長期受到非裔美國廢奴主義者慶祝。", facts: () => [['since', '1834']] },
};
