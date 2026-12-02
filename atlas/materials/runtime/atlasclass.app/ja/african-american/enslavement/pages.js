// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js. Quotations are from public-domain texts, each
// checked against the archive named in the comment beside it.
import * as M from './model.js';
import { ST } from './world.js';

const n = M.n, pct = x => `${Math.round(x * 100)}%`;
const T = M.TRADE, C1790 = M.CENSUS[0], C1860 = M.CENSUS.at(-1);
const flag = i => `${M.FLAGS[i][0]}（${(M.FLAGS[i][1] / 1e6).toFixed(1)}百万）`;
const NOLOOK = { trade: 0, dom: 0, revolt: 0, maroon: 0, emig: 0, ugrr: 0 };
const look = k => ({ ...NOLOOK, [k]: 1 });

export const PAGES = [
  {
    kicker: '2.1–2.2', title: "アフリカの探検者とアメリカ合衆国への奴隷貿易", sub: "第2単元：自由、奴隷制、抵抗、16世紀～1865年",
    body: `
      <p class="lede">アメリカ大陸に最初に来たアフリカ人は、征服の兵士、奴隷にされた労働者、自由な熟練工と、さまざまな役割で来た。1世紀のうちに、大西洋奴隷貿易によってアフリカ人は、大洋を渡ってアメリカ大陸へ向かう人々のなかで最大の集団となり、この貿易は350年以上続いた。</p>
      <p><b>征服のなかのアフリカ人。</b>コンゴ王国に生まれた<b>フアン・ガリド</b>は、自由人としてリスボン経由でスペインに来て、スペイン軍に加わった。${M.GARRIDO.florida}年にフアン・ポンセ・デ・レオンの遠征隊とともに現在のフロリダへ航海し、のちにアメリカ合衆国となる地に着いた最初の知られたアフリカ人となった。彼は、先住民の征服で兵士として戦うことで自由を保った。${M.ESTEVANICO.from}出身の奴隷にされたムスリム<b>エステバニコ</b>（エステバン）は、${M.ESTEVANICO.forced}年に難破したスペイン遠征隊の4人の生存者の1人だった。治療者、案内人、通訳として、テキサスと南西部を横断し、スペイン人に抵抗するズニ族に殺された。しかしアフリカ人の大半は、鉱山や畑で働く奴隷にされた労働者として来て、ヨーロッパ人に利益をもたらした。</p>
      <p><b>規模。</b>${T.years[0]}年から${T.years[1]}年のあいだに、約${(T.embarked / 1e6).toFixed(1)}百万人のアフリカ人が、記録のある約${n(T.voyages)}回の航海で、アメリカ大陸行きの船に強制的に乗せられ、約${(T.landed / 1e6).toFixed(1)}百万人が航海を生き延びた。1800年代より前は、アフリカからアメリカ大陸へ来た人のほうが、ほかのどこから来た人よりも多かった。運んだ最大の5か国は、${flag(0)}、${flag(1)}、${flag(2)}、${flag(3)}、${flag(4)}だった。</p>
      <p><b>合衆国へ。</b>生き延びた人のうち、アフリカから直接のちの合衆国に連れてこられたのは約${pct(T.usShare)}、およそ${n(T.usArrived)}人にすぎず、大半はブラジルとカリブ海へ行った。直接来た人の${pct(T.charleston)}は、貿易の中心地だったサウスカロライナ州の<b>チャールストン</b>に上陸した。</p>
      <table class="data">
        <tr><th>アフリカの地域</th><th>合衆国への到着者に占める割合</th></tr>
        ${M.REGIONS.map(r => `<tr><td>${r.name}</td><td>${r.share}%</td></tr>`).join('')}
      </table>
      <p>セネガンビアと中西部アフリカ（アンゴラ）で、合わせて半分近くを供給した。捕らえられた人々は多くの民族の出身で、<b>ウォロフ</b>、<b>アカン</b>、<b>イボ</b>、<b>ヨルバ</b>などがおり、半数近くはイスラームまたはキリスト教が信仰されていた地域の出身だった。それぞれの集団がどこに住みついたかが、南部の各黒人共同体におけるアフリカの言語、習慣、信仰の混ざり方を形づくった。</p>
      <p>図は、到着者の割合に応じて<span style="color:var(--red)">赤</span>く盛り上がる地域、1つずつ描かれるチャールストンへの航海、そして多くの捕らえられた人々が上陸した、<span style="color:var(--blue)">青</span>のブラジルとカリブ海。</p>`,
    cam: { target: [ST.atl + 0.2, 0, 0.4], az: 0, el: 62, dist: 74 }, lit: 'crossings', look: look('trade'), scene: 'trade',
    fig: "のちの合衆国への貿易",
  },
  {
    kicker: '2.3–2.4', title: "捕獲、中間航路、海上での抵抗", sub: "三部からなる旅と奴隷船",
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
    fig: "平面図で見る奴隷船",
  },
  {
    kicker: '2.5', title: "奴隷競売と国内奴隷貿易", sub: "「第二の中間航路」",
    body: `
      <p class="lede">After Congress banned bringing enslaved people from abroad in ${M.IMPORT_BAN}, the trade turned inward. Over a million African Americans were sold from the upper South to the cotton and sugar lands of the lower South: the largest forced migration in American history.</p>
      <p>With imports banned, the enslaved population grew mainly through births, and the demand for laborers in the <b>lower South</b> (South Carolina, Georgia, Florida, Alabama, Mississippi, Louisiana and Texas) made enslaved people there especially valuable as commodities. Traders bought people in the <b>upper South</b>, in states like Virginia, Maryland, Kentucky, Tennessee and Missouri, and moved them south in chained columns called <b>coffles</b>, marching hundreds of miles, or by ship round Florida to New Orleans. The removal of Indigenous nations, as on the Trail of Tears, opened the land they were forced onto.</p>
      <p>About ${n(M.DOM.moved)} people were displaced this way between ${M.DOM.from} and ${M.DOM.to}: about ${M.DOM_RATIO.toFixed(1)} times the roughly ${n(T.usArrived)} who had come straight from Africa. Historians call it the <b>Second Middle Passage</b>. It broke up families, as children, spouses and parents were sold apart.</p>
      <p><b>The auction.</b> At auctions enslavers wielded the law and the doctrine of white supremacy over people’s bodies and minds: people were stripped and inspected, and those who resisted sale could be whipped in front of their families. Broadsides like one for an auction at the Charleston courthouse (1859) listed people by name and age alongside livestock and goods.</p>
      <p><b>Writing against it.</b> African American writers described the sale of human beings to counter the claim that slavery was benign. <b>Solomon Northup</b>, a free New Yorker kidnapped in Washington in 1841 and sold to Louisiana, told in <i>Twelve Years a Slave</i> (1853) of being driven to “Freeman’s slave pen” in New Orleans and sold there, separated from the other captives he had come to know.</p>
      <!-- Solomon Northup, Twelve Years a Slave (1853): https://www.gutenberg.org/ebooks/45631 -->
      <p>The figure: the upper South in <span style="color:var(--blue)">blue</span>, which sold people; the lower South in <span style="color:var(--red)">red</span>, which bought them; and the routes south, on foot and by sea.</p>`,
    cam: { target: [ST.atl - 8.2, 0, -4.3], az: 0, el: 58, dist: 28 }, lit: 'coffles', look: look('dom'), scene: 'dom',
    fig: "国内奴隷貿易",
  },
  {
    kicker: '2.6', title: "労働、文化、経済", sub: "綿花、国勢調査、富を握ったのは誰か",
    body: `
      <p class="lede">奴隷にされた人々とその労働は、北部でも南部でも、アメリカ経済の土台だった。しかし彼らとその子孫は、自分たちが体現し生み出した富から締め出された。</p>
      <table class="data">
        <tr><th></th><th>作物</th><th>働き方</th><th>そこから生まれたもの</th></tr>
        ${M.SYSTEMS.map(s => `<tr><td>${s.name}</td><td>${s.crops}</td><td>${s.how}</td><td>${s.culture}</td></tr>`).join('')}
      </table>
      <p><b>集団労働制</b>では、奴隷にされた人々は日の出から日没まで監督の目のもとでいっしょに働き、ペースを保つために、シンコペーションのリズムをもつ労働歌をつくった。低地地方で米と藍に使われた<b>課業制</b>では、彼らは1日のノルマに従って、監督をあまり受けずに1人で働き、<b>ガラ</b>のクレオール語のようなアフリカ由来の習慣を守る助けになった。</p>
      <p><b>綿花と国勢調査。</b>イーライ・ホイットニーの綿繰り機（${M.GIN}年）は、短繊維の綿花を南部全域で採算の取れるものにし、生産は${M.COTTON[0][0]}年の${n(M.COTTON[0][1] * 1000)}俵から${M.COTTON.at(-1)[0]}年の${n(M.COTTON.at(-1)[1] * 1000)}俵へと急増した。奴隷にされた人口は、${C1790[0]}年の${n(C1790[2])}人から${C1860[0]}年の${n(C1860[2])}人に、約${M.GROWTH.toFixed(1)}倍に増えた。</p>
      <table class="data">
        <tr><th>国勢調査</th><th>奴隷にされた人々</th><th>自由黒人</th></tr>
        ${M.CENSUS.map(([y, f, e]) => `<tr><td>${y}</td><td>${n(e)}</td><td>${n(f)}</td></tr>`).join('')}
      </table>
      <p><b>北部と南部。</b>奴隷制は地域どうしを結びつけていた。北部の銀行、保険会社、海運会社、繊維工場は、奴隷にされた人々が育てた綿花から利益を得たため、アフリカ貿易にほとんど関わらなかった都市も、奴隷制の経済の恩恵を受けた。そして奴隷にされた人々は賃金を得ず、財産を所有する法的権利もなかったため、奴隷制は人種による富の格差を根づかせ、それは奴隷制が終わったあとも長く続いた。</p>
      <p>図は、方眼紙に描いた国勢調査で、奴隷にされた人々は<span style="color:var(--red)">赤</span>（250,000人ごとに手前に1人）、自由黒人は灰色、綿花は<span style="color:var(--blue)">青</span>（250,000俵ごとに1俵）。</p>`,
    cam: { target: [ST.eco, 2.4, 0.8], az: 0, el: 20, dist: 31 }, lit: 'enslavedpop', look: {}, scene: 'eco',
    fig: "綿花と国勢調査、1790～1860年",
  },
  {
    kicker: '2.7–2.8', title: "奴隷制とアメリカの法、人種の社会的構築", sub: "奴隷法、画期的な判例、partus sequitur ventrem",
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
    fig: "法、1650～1870年",
  },
  {
    kicker: '2.9–2.10', title: "アフリカ系アメリカ人の文化の創造、黒人としての誇りと呼び名", sub: "音楽、工芸、言語、そして名前の問い",
    body: `
      <p class="lede">多くのアフリカの民族と、ヨーロッパ人や先住民の隣人との出会いから、奴隷にされた人々は新しい文化、アフリカ系アメリカ人の文化をつくり出した。</p>
      <p><b>工芸と記憶。</b>アフリカ系アメリカ人は、アフリカの美意識を陶芸に持ち込み、キルト作りを物語と記憶の媒体にした。サウスカロライナのエッジフィールドで奴隷にされた陶工<b>デイヴィッド・ドレイク</b>（「デイヴ」）は、1858年のものなど、大きな炻器の壺に署名と日付を入れ、いくつかには詩句を刻んだ。当時その州では、奴隷にされた人々に読み書きを教えることが犯罪とされていた。低地地方のコイル状のスイートグラス製<b>米ふるいかご</b>は、セネガンビアの形に倣っている。</p>
      <p><b>楽器と音楽。</b>奴隷にされた音楽家たちは、ひょうたんと皮から、ガラガラ、太鼓、<b>バンジョー</b>といった西アフリカの楽器を作り直した。キリスト教の賛美歌とアフリカの演奏法（<b>コール・アンド・レスポンス</b>、手拍子、即興、シンコペーション）を混ぜ合わせて、ゴスペルとブルースの土台となるスピリチュアルを生み出した。ルイジアナのセネガンビア人と中西部アフリカ人はブルースを形づくり、その音楽体系はセネガンビアの<i>fodet</i>に対応している。</p>
      <p><b>スピリチュアル</b>（悲しみの歌、ジュビリー・ソングとも呼ばれる）は、苦難と希望を歌い、信仰と共同体を保ち、暗号の意味を運んだ。救いの歌は、地下鉄道での逃亡計画の合図になりえた。<b>言語</b>もまた混ざり合った。言語をまたいで交易することに慣れていたアフリカ人は、西アフリカの言語とヨーロッパの言語を混ぜて、<b>ガラ</b>のようなクレオール語をつくった。</p>
      <p><b>自分たちを何と呼ぶか。</b>1820年代後半まで、合衆国でアフリカ系の人々を指す最も一般的な呼び名は「アフリカン」で、アフリカン・メソジスト監督教会のような自由黒人の組織が選んだものだった。その後、白人の指導者が自由黒人をアフリカへ送るために設立した<b>アメリカ植民協会</b>（${M.ACS}年）が、この名前を武器にした。多くの人は、自分たちはアメリカ人だと強調して応え、<i>Freedom’s Journal</i>（${M.FREEDOMS_JOURNAL}年）、<i>The Liberator</i>、<i>The Colored American</i>への投書や、${M.CONVENTIONS}年からの有色人会議で、「Colored American」のような呼び名を議論した。のちの世代は、Afro-American、Black、African Americanを選んだ。</p>
      <table class="data">
        <tr><th>呼び名</th><th>広まった時期</th></tr>
        ${M.NAMES.map(x => `<tr><td>${x.name}</td><td>${x.era}</td></tr>`).join('')}
      </table>
      <p>図は、アフリカから持ち込まれた形が<span style="color:var(--red)">赤</span>（バンジョー、太鼓、コイル状のかご）、アメリカで新しく作られた形が<span style="color:var(--blue)">青</span>（キルト、ドレイクの壺）、その後ろに順番に立ち上がる呼び名（年代はおおよそ）。</p>`,
    cam: { target: [ST.cult, 0.9, -0.4], az: 0, el: 24, dist: 34 }, lit: 'african', look: {}, scene: 'cult',
    fig: "工芸、音楽、呼び名",
  },
  {
    kicker: '2.11–2.13', title: "ストーノ、フォート・モーゼ、ハイチ、合衆国での反乱", sub: "避難と反乱",
    body: `
      <p class="lede">奴隷にされた人々は日々抵抗し、ときには蜂起した。スペイン領フロリダが差し出した自由、ハイチ革命、黒人教会の信仰が、いずれも闘いを支えた。</p>
      <p><b>日々の抵抗。</b>奴隷にされた人々は、仕事を遅らせ、道具を壊し、食料を取り、逃げた。教会は、祝い、悼み、知らせを分かち合い、北部では組織するために共同体を集め、こうした日々の行いが、奴隷制廃止へ向かうより大きな運動を支えた。</p>
      <p><b>スペイン領フロリダ。</b>1600年代から、カロライナとジョージアで奴隷制から逃れた人々は、カトリックになった者に自由を与えたスペインの町セントオーガスティン（1565年建設）に逃げた。${M.MOSE.y}年、総督は、ヤマシー戦争でイングランドと戦ったセネガンビア人<b>フランシスコ・メネンデス</b>のもとに<b>グラシア・レアル・デ・サンタ・テレサ・デ・モセ</b>を建設した。これがフォート・モーゼで、現在のアメリカ合衆国で公認された最初の自由黒人の町である。</p>
      <p><b>ストーノ</b>（${M.STONO.y}年）。この約束に一部ふれて、アンゴラ地方出身の<b>ジェミー</b>は、サウスカロライナで${M.STONO.rebels}人の奴隷にされた人々を率いた。その多くはコンゴ王国出身のポルトガル語を話すカトリック教徒で、フロリダへ向かって行進しながらプランテーションを焼いた。植民地は反乱を鎮圧し、${M.STONO.code}年の厳しい法典を成立させ、フロリダに侵攻して${M.MOSE.destroyed}年にフォート・モーゼを破壊した。</p>
      <p><b>ハイチ</b>（${M.HAITI.from}～${M.HAITI.to}年）。植民地の奴隷制政府を打倒した、奴隷にされた人々による唯一の反乱は、フランスで最も豊かな植民地サン＝ドマングを、奴隷制のない黒人共和国ハイチに変え、アメリカ大陸で2番目の独立国となった。マルーンは知らせを広めて攻撃を率い、戦士の多くはコンゴの内戦で兵士だった者たちだった。戦争の費用のため、ナポレオンはルイジアナを合衆国に売却し（${M.HAITI.louisiana}年）、合衆国の面積はほぼ倍になって、奴隷制に土地が開かれた。フランスは${M.HAITI.abolished[0]}年から${M.HAITI.abolished[1]}年にかけて帝国全域で奴隷制を廃止し、砂糖の生産はキューバ、ブラジル、合衆国に移った。農園主が奴隷にされた人々を連れて逃れた難民はボルティモア、ニューヨーク、フィラデルフィアに着き、外国人・治安諸法（1798年）の成立を後押しした恐怖をあおった。ハイチは、承認の代償としてフランスに賠償金（${M.HAITI.indemnity}年）を約${M.HAITI.years}年間支払った。多くのアフリカ系アメリカ人にとって、ハイチはアメリカ独立革命の果たされなかった約束を示し、黒人の自由と主権の象徴であり続けた。</p>
      <p><b>合衆国での反乱。</b>${M.REVOLTS[0].y}年、サントドミンゴからサウスカロライナとジョージアの海岸にあるスペイン植民地に連れてこられたアフリカ人が、現在の合衆国で知られている最古の反乱を率い、近くの先住民の共同体へ逃れた。${M.DESLONDES.y}年、ハイチに鼓舞された<b>シャルル・デロンド</b>は、<b>ジャーマン・コースト蜂起</b>で最大${M.DESLONDES.people}人をニューオーリンズへ向けて率いた。合衆国の土地で最大の蜂起だったが、暴力的に鎮圧された。信仰は、チャールストンでの<b>デンマーク・ヴィージー</b>の計画した蜂起（1822年）と、ヴァージニアでの<b>ナット・ターナー</b>の反乱（1831年）を奮い立たせた。${M.CREOLE.y}年、<b>マディソン・ワシントン</b>は、ヴァージニアからニューオーリンズへ向かう奴隷船<i>Creole</i>で反乱を率い、船をバハマまで走らせた。そこではイギリスが奴隷制を廃止しており（${M.CREOLE.britishAbolition}年）、${M.CREOLE.freed}人が自由になった。</p>
      <p>図は、反乱が<span style="color:var(--red)">赤</span>、避難先が<span style="color:var(--blue)">青</span>で、それぞれの年に立ち上がる。</p>`,
    cam: { target: [ST.atl - 7.0, 0, -3.0], az: 0, el: 60, dist: 28 }, lit: 'revolts', look: look('revolt'), scene: 'revolt',
    fig: "反乱と避難先、1526～1841年",
  },
  {
    kicker: '2.14–2.15', title: "北部の黒人の組織化、マルーン社会", sub: "自由な共同体と、自ら解放した共同体",
    body: `
      <p class="lede">自由黒人は都市に自分たちの組織をつくり、ディアスポラ全体で、奴隷制から逃れた人々は、奴隷所有者の手が届かないところに共同体をまるごとつくった。</p>
      <p><b>自由な共同体。</b>自由黒人の人口は、${C1790[0]}年の${n(C1790[1])}人から${C1860[0]}年の${n(C1860[1])}人に増え、黒人のアメリカ人全体の約${pct(M.FREE_1860)}だった。自由黒人は北部より南部のほうに多く住んでいたが、どこでも奴隷にされた人々に比べれば少数だった。フィラデルフィア、ニューヨーク、ニューオーリンズなどの都市で、彼らは<b>相互扶助団体</b>をつくり、学校、事業、独立した教会の費用を出し、黒人の書き手や演説者を支えた。</p>
      <p><b>黒人女性の活動家。</b>ボストンの<b>マリア・W・スチュワート</b>は、政治的な声明文を出版した最初の黒人女性で、公衆に向けて話した最初期のアメリカ人女性の1人だった。講演「Why Sit Ye Here and Die?」（${M.STEWART.speech}年）で、彼女は北部の自由黒人女性に開かれていた、狭く単調な仕事に抗議した。黒人女性の活動家は、人種差別と性差別が自分たちの生活でどう交差するかに注意を促し、奴隷制廃止と女性の権利の両方のために闘って、参政権運動への道を開き、アフリカ系アメリカ人の政治で今も中心にある、人種、ジェンダー、階級をめぐる議論を先取りした。</p>
      <p><b>マルーン。</b>奴隷制から逃れて隠れた場所で自由に暮らした人々は<b>マルーン</b>と呼ばれた。共同体には数年しか続かないものも、1世紀続いたものもあった。自ら解放した人々と、その間に自由に生まれた人々からなり、アフリカに根ざした言語と習慣が混ざり合って栄えたが、マルーンは病気、飢え、捕獲の絶え間ない脅威にも直面した。</p>
      <table class="data">
        <tr><th>共同体</th><th>場所と時期</th></tr>
        ${M.MAROONS.map(m => `<tr><td>${m.name}</td><td>${m.note}</td></tr>`).join('')}
      </table>
      <p>マルーンは、スペイン領アメリカでは<i>palenques</i>、ブラジルでは<i>quilombos</i>と呼ばれ、ブラジルの<b>パルマーレス</b>は1世紀近く続いた。指導者たちは自由を守るために戦い、パナマでスペインと戦った<b>バヤーノ</b>や、ジャマイカでイングランドと戦った<b>クイーン・ナニー</b>がそうだった。ほかの者たちは、奴隷の反乱の鎮圧を手伝う義務を負う条約に署名した。</p>
      <p>図は、<span style="color:var(--blue)">青</span>のマルーン共同体が、彼らが逃れた<span style="color:var(--red)">赤</span>の奴隷社会の上に1つずつ現れる様子。</p>`,
    cam: { target: [ST.atl - 3.2, 0, -0.2], az: 0, el: 62, dist: 50 }, lit: 'maroons', look: look('maroon'), scene: 'maroon',
    fig: "ディアスポラ各地のマルーン共同体",
  },
  {
    kicker: '2.16–2.18', title: "ブラジル、先住民の領土、移住をめぐる議論", sub: "ディアスポラの比較と、どこで自由になるか",
    body: `
      <p class="lede">Slavery took different shapes across the diaspora and the continent, and free Black Americans debated whether freedom was to be won in the United States or found beyond it.</p>
      <p><b>Brazil</b> received more enslaved Africans than anywhere else: about half of the roughly ten million who survived the crossing, forced into sugar, gold, coffee, ranching and urban work. So many were African-born that communities preserved practices still alive today, such as <b>capoeira</b>, a martial art set to music and call and response, and the <b>congada</b>, honoring the king of Kongo and Our Lady of the Rosary. In ${M.BRAZIL.male} Muslim Africans led the <b>Malê</b> revolt in Salvador. Manumission was frequent under Iberian law and Catholic custom, so Brazil’s free population of African descent grew large long before ${M.BRAZIL.abolished}, when it became the last country in the Americas to abolish slavery. In the United States, by contrast, the enslaved population kept growing after the ${M.IMPORT_BAN} ban, through births, to about four million: some half of all enslaved people in the Americas by the Civil War.</p>
      <p><b>African Americans in Indigenous territory.</b> Some freedom seekers found refuge among the <b>Seminoles</b> of Florida, were welcomed as kin, and fought beside them against removal in the Second Seminole War (${M.SEMINOLE_WAR[0]}–${M.SEMINOLE_WAR[1]}). But the five large Indigenous nations of the Southeast also enslaved Black people, adopted slave codes and patrols, and took the people they enslaved with them on the Trail of Tears. Codifying racial slavery hardened racial lines, cut Black–Indigenous kinship ties and made mixed-race members outsiders.</p>
      <p><b>Emigration.</b> As abolition spread in Latin America and the Caribbean, some African Americans looked for freedom abroad. In ${M.CUFFEE.y} the merchant <b>Paul Cuffee</b> took ${M.CUFFEE.people} African Americans to Freetown, Sierra Leone. <b>Martin R. Delany</b>, in <i>The Condition, Elevation, Emigration, and Destiny of the Colored People of the United States</i> (${M.DELANY.book}), argued that Black Americans were “a nation within a nation,” denied equality, and urged emigration to Central or South America. Black-led emigration of this kind, rooted in Black nationalism, unity and self-determination, was distinct from the white-led American Colonization Society, which founded Liberia (1822) to remove free Black people from the US.</p>
      <!-- Delany (1852), ch. 1: https://www.gutenberg.org/ebooks/17154 -->
      <p><b>Staying.</b> Anti-emigrationists, Frederick Douglass among them, insisted on their birthright as Americans: abolition and equality were the nation’s own ideals, and they meant to win full citizenship at home. Even so, the Fugitive Slave Acts left formerly enslaved abolitionists open to recapture in the North, and many, Douglass included, spent years in Britain and Ireland, campaigning from there. Both sides pointed to the same paradox: a nation celebrating its independence while denying citizenship to millions and profiting from their labor.</p>
      <p>The figure: Brazil in <span style="color:var(--red)">red</span>; emigrants’ routes and destinations in <span style="color:var(--blue)">blue</span>, the Colonization Society’s Liberia and Indian Territory in gray.</p>`,
    cam: { target: [ST.atl - 2.0, 0, -0.8], az: 0, el: 62, dist: 60 }, lit: 'emigration', look: look('emig'), scene: 'emig',
    fig: "ブラジル、インディアン準州、移住の経路",
  },
  {
    kicker: '2.19–2.20', title: "急進的な抵抗、奴隷制廃止運動、地下鉄道", sub: "Walker, Garnet, Tubman",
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
    fig: "地下鉄道",
  },
  {
    kicker: '2.21–2.22', title: "奴隷体験記における芸術、写真、ジェンダー", sub: "言葉と絵による自画像",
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
    fig: "体験記と肖像",
  },
  {
    kicker: '2.23', title: "南北戦争と黒人共同体", sub: "自由と市民権のための戦い",
    body: `
      <p class="lede">アフリカ系アメリカ人は、北軍の戦線へ逃げ込むこと、軍のために働き看護すること、軍に加わって戦うことによって、南北戦争を奴隷制に対する戦争にした。</p>
      <p>何千人もの奴隷にされた人々が、軍隊が近づくとすぐに北軍の戦線へ逃げ込んだ。男性は兵士や労働者として、女性は料理人、看護師、洗濯婦、スパイとして働いた。北部の自由黒人の共同体は、奴隷制からの難民のために資金を集め、南部へ行って学校をつくり、医療を提供した。</p>
      <p><b>兵士。</b>はじめは戦うことを禁じられていた黒人男性は、北軍に兵力が必要になると、特に奴隷解放宣言（${M.EMANCIPATION}年）のあと、入隊を認められた。陸軍と海軍で働いた約${n(M.USCT.total)}人のうち、約${n(M.USCT.free)}人は北部の自由人、約${n(M.USCT.freed)}人は北軍と宣言によって解放されたかつての奴隷だった。彼らは不平等な条件で入隊した。${M.USCT.equalPay}年に議会が給与を同じにするまで、黒人兵士の月給は$${M.USCT.payBlack}、白人の二等兵は$${M.USCT.payWhite}で、捕虜になった黒人兵士は奴隷にされるか殺される危険があった。多くの人にとって、従軍は市民権の主張を証明するものだった。フレデリック・ダグラスの息子2人が従軍したマサチューセッツ第54連隊は、${M.FORT_WAGNER}年にワグナー砦を攻撃した。</p>
      <p><b>国内で。</b>北部の黒人共同体は、黒人の従軍と市民権に反対する人々の暴力に遭った。${M.DRAFT_RIOTS}年のニューヨーク徴兵暴動では、徴兵に憤ったアイルランド系移民労働者を中心とする暴徒が黒人地区を襲い、ニューヨークの黒人を殺した。黒人兵士は、合衆国を救い奴隷制を終わらせたことに変わらぬ誇りをもったが、称えられるのは遅かった。ポール・ローレンス・ダンバーの「The Colored Soldiers」（1895年）のような詩や戦争の写真が、彼らの従軍を伝えている。</p>
      <p>図は、兵士${n(M.USCT.per)}人につき1人で、北部の自由人は<span style="color:var(--blue)">青</span>、かつての奴隷は<span style="color:var(--red)">赤</span>。その横に、1か月の給与。</p>`,
    cam: { target: [ST.war + 0.4, 0.9, 0.2], az: 0, el: 36, dist: 40 }, lit: 'freedmen', look: {}, scene: 'war',
    fig: "北軍の黒人兵士",
  },
  {
    kicker: '2.24', title: "自由の日", sub: "自由を求める闘いが続いていることを記念して",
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
    fig: "1年を通じた自由の日",
  },
];

const regFacts = () => M.REGIONS.map(r => [r.name.split(' (')[0], `${r.share}%`]);
export const PLATES = {
  regions: { text: "捕らえられた人々が、のちの合衆国へ直接連れてこられたアフリカの地域を、到着者の割合に応じて盛り上げたもの（SlaveVoyagesのデータに基づくCEDの地図）。セネガンビアと中西部アフリカで半分近くを供給し、2.7%は出身地不明。", facts: regFacts },
  landings: { text: "捕らえられた人々の大多数が上陸したブラジルとカリブ海。ブラジルだけで、航海を生き延びた人全体の約半数を受け入れた。", facts: () => [["ブラジルへ", "約半数"], ["合衆国へ直接", `about ${pct(T.usShare)}`]] },
  crossings: { text: "チャールストンへの航海を地域ごとに描いたもの。経路は図式化したもので、船はさまざまな道を通ってさまざまな港へ向かった。", facts: s => { const r = M.crossNow(s.c); return [['region', r.name], ["出航地", r.portName], ["合衆国への到着者の割合", `${r.share}%`]]; } },
  charleston: { text: "サウスカロライナ州チャールストン：合衆国における貿易の中心地。", facts: () => [["アフリカから直接の到着者", pct(T.charleston)], ["合衆国の合計", `about ${n(T.usArrived)}`]] },
  lowersouth: { text: "下部南部（CEDの一覧）：サウスカロライナ、ジョージア、フロリダ、アラバマ、ミシシッピ、ルイジアナ、テキサス。綿花と砂糖が、ここを人の買い手にした。", facts: () => [['states', M.LOWER.join(', ')]] },
  uppersouth: { text: "上部南部。タバコ畑が痩せ、綿花の価格が上がるにつれ、その奴隷所有者は人々を南へ売った。", facts: () => [['states', M.UPPER.join(', ')]] },
  coffles: { text: "国内奴隷貿易：コフルは陸路でナチェズへ行進し、船はフロリダを回ってニューオーリンズへ向かった。", facts: s => [['year', `${Math.round(M.domYear(s.c))}`], ["移動した人々、1808～1860年", `over ${n(M.DOM.moved)}`], ["アフリカから直接の人々との比較", `${M.DOM_RATIO.toFixed(1)}×`]] },
  haiti: { text: "フランスで最も豊かな植民地サン＝ドマングがハイチになる：奴隷所有の植民地を打倒した、奴隷にされた人々による唯一の反乱。", facts: () => [['revolution', `${M.HAITI.from}–${M.HAITI.to}`], ["ルイジアナ売却", `${M.HAITI.louisiana}`], ["フランスへの賠償金", `${M.HAITI.indemnity}年から、約${M.HAITI.years}年間`]] },
  revolts: { text: "奴隷にされた人々の蜂起。それぞれの年に立ち上がる。", facts: s => { const e = M.revAt(M.revYear(s.c)); return [['year', `${Math.round(M.revYear(s.c))}`], ['latest', e ? `${e.name}, ${e.y}` : '—']]; } },
  refuges: { text: "自由の地：スペイン領フロリダのフォート・モーゼ（1738年）と、クレオール号の人々が1841年に自由になったバハマ。", facts: () => [['Fort Mose', `${M.MOSE.y}–${M.MOSE.destroyed}`], ["クレオール号", `${M.CREOLE.y}`]] },
  maroons: { text: "マルーン共同体：ディアスポラ各地の沼地、山、森で自由に暮らす、自ら解放した人々。", facts: s => { const m = M.maroonNow(s.c); return [['now', m.name], ["どこで、いつ", m.note]]; } },
  plantations: { text: "マルーンが逃れた奴隷社会：合衆国南部、カリブ海、ブラジルのプランテーション海岸。", facts: () => [] },
  brazil: { text: "ブラジル：中間航路を生き延びた人の約半数がここに上陸した。アメリカ大陸で最後に奴隷制を廃止した国。", facts: () => [['abolition', `${M.BRAZIL.abolished}`], ["マレーの反乱", `${M.BRAZIL.male}`], ["パルマーレス", `${M.BRAZIL.palmares[0]}–${M.BRAZIL.palmares[1]}`]] },
  indian: { text: "インディアン準州（現在のオクラホマ）。連邦政府は、チェロキー、チカソー、チョクトー、マスコギー（クリーク）、セミノールの各国を、一部が奴隷にしていた人々とともにここへ移住させた。", facts: () => [["各国に奴隷にされた人々", `nearly ${n(M.IT_ENSLAVED)}`], ["奴隷制の終わり", `${M.IT_TREATIES} treaties`]] },
  emigration: { text: "移住と植民：青は黒人主導の事業、灰色は白人主導のアメリカ植民協会のリベリア。", facts: s => { const e = M.emigNow(s.c); return [['to', `${e.name}, ${e.y}`], ['who', e.who]]; } },
  free: { text: "自由の地：1860年の自由州、カナダ（1834年から大英帝国全域で奴隷制廃止）、メキシコ（1829年に廃止）。", facts: () => [["自由州", `${M.FREE.length}`]] },
  slavestates: { text: "1860年の15の奴隷州。", facts: () => [['states', `${M.LOWER.length + M.UPPER.length}`]] },
  ugrr: { text: "数ある経路のうちの3つ：メリーランドの東海岸地域からフィラデルフィアとニューヨークを通ってカナダのセントキャサリンズへ（タブマンの北への道）、ケンタッキーからオハイオ川を渡ってデトロイトへ、テキサスからメキシコへ。", facts: () => [["自由に達した人々", `推定${n(M.UGRR.reached)}`], ["逃亡奴隷法", M.UGRR.fsa.join(', ')]] },
  ship: { text: "ブルックス号の版画に基づく、奴隷船の2つの甲板の平面図。図式化したもので、版画の写しではない。", facts: () => [['crossing', `最長${M.BROOKS.days}日`]] },
  captives: { text: "1789年の版画が描いた人々。詰め込まれるにつれて1列ずつ埋まる：この種の船が運んだ数の約半分。", facts: s => [["ここまでに描かれた人数", `${M.shipFill(s.c)} of ${M.BROOKS.drawn}`], ["航海中に死亡", `about ${pct(M.DIED)}`]] },
  omitted: { text: "図面が描かなかったもの：反乱のとき乗組員が退いた防壁、捕らえられた人々が海へ飛び込まないよう手すりに張った網、そして銃。", facts: () => [] },
  journey: { text: "三部からなる旅：捕獲と海岸までの行進、中間航路、そして内陸への最終航路。", facts: s => { const j = M.journeyNow(s.c); return [['now', j.name], ['', j.time]]; } },
  toll: { text: "乗船と上陸、1501～1866年（SlaveVoyagesの推計）。", facts: () => [['embarked', n(T.embarked)], ['landed', n(T.landed)], ['died', pct(M.DIED)]] },
  enslavedpop: { text: "国勢調査に数えられた奴隷にされた人々：1808年の輸入禁止のあと、人口は主に出生によって増えた。", facts: s => { const y = M.ecoYear(s.c); return [['year', `${Math.round(y)}`], ['enslaved', n(M.lerpSeries(M.CENSUS, y, 2))], ['1790 → 1860', `×${M.GROWTH.toFixed(1)}`]]; } },
  freepop: { text: "国勢調査に数えられた自由黒人。", facts: s => { const y = M.ecoYear(s.c); return [['year', `${Math.round(y)}`], ['free', n(M.lerpSeries(M.CENSUS, y, 1))]]; } },
  cotton: { text: "年間の綿花の俵数（Historical Statistics of the United States）。この系列は1850年で終わり、それ以降は資料によって異なる。", facts: s => { const y = Math.min(M.ecoYear(s.c), 1850); return [['year', `${Math.round(y)}`], ['bales', y < 1800 ? '—' : n(M.lerpSeries(M.COTTON, y) * 1000)]]; } },
  timeline: { text: "法典、判例、修正条項、1650～1870年：帯の上の赤いピンは奴隷制をより固く縛り、下の青いピンはそれに異議を唱えるか終わらせた。", facts: s => { const y = M.lawYear(s.c), e = M.lawAt(y); return [['year', `${Math.round(y)}`], ['latest', e ? `${e.y}: ${e.text}` : '—']]; } },
  partus: { text: "Partus sequitur ventrem：子は母の身分を受け継いだ。自由な父は、しばしば奴隷所有者自身だったが、自由を伝えることができず、血筋は奴隷のままとなる。", facts: () => [["バージニア", '1662'], ["イングランドのコモン・ロー", "父の身分"]] },
  african: { text: "西アフリカと中央アフリカから持ち込まれた形：ひょうたんのバンジョー、太鼓、コイル状のスイートグラスのかご。", facts: s => { const o = M.objNow(s.c); return [['now', o.name], ['', o.note]]; } },
  american: { text: "アメリカで新しく作られた形：アップリケのキルトと、デイヴィッド・ドレイクの署名と詩句入りの炻器。", facts: s => { const o = M.objNow(s.c); return [['now', o.name], ['', o.note]]; } },
  names: { text: "アフリカ系アメリカ人が自分たちで選んだ呼び名を、広まった順に。時代はおおよそで、いくつかは同時に使われた。", facts: () => M.NAMES.map(x => [x.name, x.era]) },
  women: { text: "女性による本：フィリス・ウィートリーの詩、メアリー・プリンスとソジャーナー・トゥルースの体験記、ハリエット・ジェイコブズのIncidents。", facts: () => M.BOOKS.filter(b => b.pal === 'red').map(b => [`${b.y}`, b.who]) },
  men: { text: "男性による本：イクイアーノ、ウォーカー、ダグラス、ノーサップ。", facts: () => M.BOOKS.filter(b => b.pal === 'blue').map(b => [`${b.y}`, b.who]) },
  carte: { text: "名刺判の肖像（carte de visite）：台紙に貼った小さな写真で、何千枚も売られ交換された。ソジャーナー・トゥルースは自分の活動資金のために売った。", facts: () => [['size', "約2½ × 4インチ"], ['use', "売られ、交換され、集められた"]] },
  freemen: { text: "北部の自由黒人：従軍した200,000人のうち約50,000人。", facts: () => [['served', `about ${n(M.USCT.free)}`]] },
  freedmen: { text: "北軍と奴隷解放宣言によって解放されたかつての奴隷：約150,000人。", facts: s => [['served', `about ${n(M.USCT.freed)}`], ["整列した", `${n(M.soldiersIn(s.c))} of ${n(M.USCT.total)}`]] },
  pay: { text: "月給：黒人兵士は被服費を引かれて$7、白人の二等兵は$13で、1864年に議会が給与を同じにするまで続いた。", facts: () => [["白人の二等兵", `$${M.USCT.payWhite}`], ["黒人兵士", `$${M.USCT.payBlack}、のち$${M.USCT.payWhite}`]] },
  wheel: { text: "1年。1月が上で、針がその周りを1回転する。", facts: s => [['day', `${Math.round(M.wheelDay(s.c))}`]] },
  usdays: { text: "合衆国の自由の日：解放記念日、ジューンティーンス、7月5日、修正第13条の批准。", facts: () => M.DAYS.filter(d => d.pal === 'red').map(d => [d.name, `${d.y}`]) },
  westindies: { text: "8月1日：イギリス領西インド諸島での奴隷解放（1834年）。アフリカ系アメリカ人の奴隷制廃止論者が長く祝ってきた。", facts: () => [['since', '1834']] },
};
