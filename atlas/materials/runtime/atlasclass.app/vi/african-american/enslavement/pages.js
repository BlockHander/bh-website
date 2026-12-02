// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js. Quotations are from public-domain texts, each
// checked against the archive named in the comment beside it.
import * as M from './model.js';
import { ST } from './world.js';

const n = M.n, pct = x => `${Math.round(x * 100)}%`;
const T = M.TRADE, C1790 = M.CENSUS[0], C1860 = M.CENSUS.at(-1);
const flag = i => `${M.FLAGS[i][0]} (${(M.FLAGS[i][1] / 1e6).toFixed(1)} triệu)`;
const NOLOOK = { trade: 0, dom: 0, revolt: 0, maroon: 0, emig: 0, ugrr: 0 };
const look = k => ({ ...NOLOOK, [k]: 1 });

export const PAGES = [
  {
    kicker: '2.1–2.2', title: "Các nhà thám hiểm châu Phi và việc buôn bán nô lệ đến Hoa Kỳ", sub: "Chương 2: Tự do, Chế độ nô lệ và Sự kháng cự, thế kỷ 16–1865",
    body: `
      <p class="lede">Những người châu Phi đầu tiên ở châu Mỹ đến với nhiều vai trò: là lính chinh phục, là lao động nô lệ và là thợ lành nghề tự do. Trong vòng một thế kỷ, việc buôn bán nô lệ qua Đại Tây Dương đã khiến người châu Phi trở thành nhóm người đông nhất vượt đại dương đến châu Mỹ, một cuộc buôn bán kéo dài hơn 350 năm.</p>
      <p><b>Người châu Phi trong cuộc chinh phục.</b> <b>Juan Garrido</b>, sinh ra ở Vương quốc Kongo, đến Tây Ban Nha qua Lisbon khi còn là người tự do và phục vụ trong quân đội Tây Ban Nha; năm ${M.GARRIDO.florida} ông đi thuyền cùng đoàn thám hiểm của Juan Ponce de León đến Florida ngày nay, người châu Phi đầu tiên được biết đến đặt chân tới vùng đất sau này thành Hoa Kỳ. Ông giữ được tự do nhờ đi lính trong cuộc chinh phục các dân tộc bản địa. <b>Estevanico</b> (Esteban), một người Hồi giáo bị bắt làm nô lệ từ ${M.ESTEVANICO.from}, là một trong bốn người sống sót của một đoàn thám hiểm Tây Ban Nha bị đắm tàu năm ${M.ESTEVANICO.forced}; là thầy thuốc, người dẫn đường và thông dịch viên, ông đi qua Texas và vùng Tây Nam, và bị người Zuni đang chống lại người Tây Ban Nha giết chết. Tuy nhiên, hầu hết người châu Phi đến với tư cách lao động nô lệ trong các mỏ và cánh đồng, tạo ra lợi nhuận cho người châu Âu.</p>
      <p><b>Quy mô.</b> Từ ${T.years[0]} đến ${T.years[1]} có khoảng ${(T.embarked / 1e6).toFixed(1)} triệu người châu Phi bị ép lên các con tàu đi châu Mỹ, trong khoảng ${n(T.voyages)} chuyến đi đã biết, và khoảng ${(T.landed / 1e6).toFixed(1)} triệu người sống sót qua chuyến vượt biển. Trước những năm 1800, số người đến châu Mỹ từ châu Phi nhiều hơn từ bất kỳ nơi nào khác. Năm nước vận chuyển nhiều nhất là ${flag(0)}, ${flag(1)}, ${flag(2)}, ${flag(3)} và ${flag(4)}.</p>
      <p><b>Đến Hoa Kỳ.</b> Chỉ khoảng ${pct(T.usShare)} số người sống sót, khoảng ${n(T.usArrived)} người, được đưa thẳng từ châu Phi đến vùng đất sau này thành Hoa Kỳ; hầu hết đến Brazil và vùng Caribe. ${pct(T.charleston)} số người đến thẳng đã cập bến ở <b>Charleston</b>, Nam Carolina, trung tâm của cuộc buôn bán này.</p>
      <table class="data">
        <tr><th>Vùng châu Phi</th><th>tỷ lệ người đến Hoa Kỳ</th></tr>
        ${M.REGIONS.map(r => `<tr><td>${r.name}</td><td>${r.share}%</td></tr>`).join('')}
      </table>
      <p>Senegambia và Tây Trung Phi (Angola) cộng lại cung cấp gần một nửa. Những người bị bắt giữ đến từ nhiều dân tộc, trong đó có người <b>Wolof</b>, <b>Akan</b>, <b>Igbo</b> và <b>Yoruba</b>, và gần một nửa đến từ các vùng nơi Hồi giáo hoặc Kitô giáo được thực hành. Nơi mỗi nhóm định cư đã định hình sự pha trộn các ngôn ngữ, thực hành và tín ngưỡng châu Phi trong mỗi cộng đồng Da đen ở miền Nam.</p>
      <p>Hình: các vùng nổi lên màu <span style="color:var(--red)">đỏ</span> theo tỷ lệ người đến, các chuyến vượt biển đến Charleston được vẽ từng chuyến một, và màu <span style="color:var(--blue)">xanh</span> là Brazil và vùng Caribe, nơi hầu hết người bị bắt giữ cập bến.</p>`,
    cam: { target: [ST.atl + 0.2, 0, 0.4], az: 0, el: 62, dist: 74 }, lit: 'crossings', look: look('trade'), scene: 'trade',
    fig: "Việc buôn bán đến vùng sau này thành Hoa Kỳ",
  },
  {
    kicker: '2.3–2.4', title: "Bị bắt giữ, Hành trình Trung gian và sự kháng cự trên biển", sub: "hành trình ba phần và con tàu nô lệ",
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
    fig: "Con tàu nô lệ trong bản vẽ mặt bằng",
  },
  {
    kicker: '2.5', title: "Các cuộc đấu giá nô lệ và việc buôn bán nô lệ nội địa", sub: "“Hành trình Trung gian thứ hai”",
    body: `
      <p class="lede">After Congress banned bringing enslaved people from abroad in ${M.IMPORT_BAN}, the trade turned inward. Over a million African Americans were sold from the upper South to the cotton and sugar lands of the lower South: the largest forced migration in American history.</p>
      <p>With imports banned, the enslaved population grew mainly through births, and the demand for laborers in the <b>lower South</b> (South Carolina, Georgia, Florida, Alabama, Mississippi, Louisiana and Texas) made enslaved people there especially valuable as commodities. Traders bought people in the <b>upper South</b>, in states like Virginia, Maryland, Kentucky, Tennessee and Missouri, and moved them south in chained columns called <b>coffles</b>, marching hundreds of miles, or by ship round Florida to New Orleans. The removal of Indigenous nations, as on the Trail of Tears, opened the land they were forced onto.</p>
      <p>About ${n(M.DOM.moved)} people were displaced this way between ${M.DOM.from} and ${M.DOM.to}: about ${M.DOM_RATIO.toFixed(1)} times the roughly ${n(T.usArrived)} who had come straight from Africa. Historians call it the <b>Second Middle Passage</b>. It broke up families, as children, spouses and parents were sold apart.</p>
      <p><b>The auction.</b> At auctions enslavers wielded the law and the doctrine of white supremacy over people’s bodies and minds: people were stripped and inspected, and those who resisted sale could be whipped in front of their families. Broadsides like one for an auction at the Charleston courthouse (1859) listed people by name and age alongside livestock and goods.</p>
      <p><b>Writing against it.</b> African American writers described the sale of human beings to counter the claim that slavery was benign. <b>Solomon Northup</b>, a free New Yorker kidnapped in Washington in 1841 and sold to Louisiana, told in <i>Twelve Years a Slave</i> (1853) of being driven to “Freeman’s slave pen” in New Orleans and sold there, separated from the other captives he had come to know.</p>
      <!-- Solomon Northup, Twelve Years a Slave (1853): https://www.gutenberg.org/ebooks/45631 -->
      <p>The figure: the upper South in <span style="color:var(--blue)">blue</span>, which sold people; the lower South in <span style="color:var(--red)">red</span>, which bought them; and the routes south, on foot and by sea.</p>`,
    cam: { target: [ST.atl - 8.2, 0, -4.3], az: 0, el: 58, dist: 28 }, lit: 'coffles', look: look('dom'), scene: 'dom',
    fig: "Việc buôn bán nô lệ nội địa",
  },
  {
    kicker: '2.6', title: "Lao động, văn hóa và kinh tế", sub: "bông, điều tra dân số và ai nắm giữ của cải",
    body: `
      <p class="lede">Những người bị nô lệ và sức lao động của họ là nền tảng của nền kinh tế Mỹ, cả Bắc lẫn Nam, dù họ và con cháu họ bị gạt ra khỏi khối của cải mà họ là hiện thân và đã tạo ra.</p>
      <table class="data">
        <tr><th></th><th>cây trồng</th><th>cách người ta làm việc</th><th>điều nảy sinh từ đó</th></tr>
        ${M.SYSTEMS.map(s => `<tr><td>${s.name}</td><td>${s.crops}</td><td>${s.how}</td><td>${s.culture}</td></tr>`).join('')}
      </table>
      <p>Trong <b>hệ thống đội nhóm</b>, những người bị nô lệ làm việc cùng nhau từ rạng đông đến hoàng hôn dưới sự canh chừng của một quản đốc, và sáng tác các bài hát lao động với nhịp đảo phách để giữ nhịp. Trong <b>hệ thống khoán việc</b>, dùng cho lúa gạo và chàm ở vùng đất thấp, họ làm việc một mình theo định mức hằng ngày với ít sự giám sát hơn, điều này giúp bảo tồn các thực hành gốc châu Phi như ngôn ngữ creole <b>Gullah</b>.</p>
      <p><b>Bông và điều tra dân số.</b> Máy tỉa hạt bông của Eli Whitney (${M.GIN}) khiến bông sợi ngắn có lãi trên khắp miền Nam, và sản lượng tăng vọt, từ ${n(M.COTTON[0][1] * 1000)} kiện năm ${M.COTTON[0][0]} lên ${n(M.COTTON.at(-1)[1] * 1000)} năm ${M.COTTON.at(-1)[0]}. Dân số nô lệ tăng từ ${n(C1790[2])} năm ${C1790[0]} lên ${n(C1860[2])} năm ${C1860[0]}, gấp khoảng ${M.GROWTH.toFixed(1)} lần.</p>
      <table class="data">
        <tr><th>điều tra dân số</th><th>bị nô lệ</th><th>người Da đen tự do</th></tr>
        ${M.CENSUS.map(([y, f, e]) => `<tr><td>${y}</td><td>${n(e)}</td><td>${n(f)}</td></tr>`).join('')}
      </table>
      <p><b>Bắc và Nam.</b> Chế độ nô lệ gắn kết hai miền với nhau. Các ngân hàng, hãng bảo hiểm, chủ tàu và nhà máy dệt miền Bắc hưởng lợi từ bông do người bị nô lệ trồng, nên những thành phố ít tham gia buôn bán với châu Phi vẫn được hưởng lợi từ nền kinh tế nô lệ. Và vì người bị nô lệ không nhận lương và không có quyền hợp pháp sở hữu tài sản, chế độ nô lệ đã làm bám rễ một khoảng cách giàu nghèo theo chủng tộc kéo dài rất lâu sau khi nó kết thúc.</p>
      <p>Hình: điều tra dân số trên giấy kẻ ô, người bị nô lệ màu <span style="color:var(--red)">đỏ</span> (một hình người phía trước cho mỗi 250,000), người Da đen tự do màu xám, và bông màu <span style="color:var(--blue)">xanh</span> (một kiện cho mỗi 250,000 kiện).</p>`,
    cam: { target: [ST.eco, 2.4, 0.8], az: 0, el: 20, dist: 31 }, lit: 'enslavedpop', look: {}, scene: 'eco',
    fig: "Bông và điều tra dân số, 1790–1860",
  },
  {
    kicker: '2.7–2.8', title: "Chế độ nô lệ và luật pháp Mỹ; sự kiến tạo xã hội của chủng tộc", sub: "các bộ luật nô lệ, các vụ án mang tính bước ngoặt và partus sequitur ventrem",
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
    fig: "Luật pháp, 1650–1870",
  },
  {
    kicker: '2.9–2.10', title: "Tạo dựng văn hóa người Mỹ gốc Phi; niềm tự hào Da đen và cách gọi tên", sub: "âm nhạc, thủ công, ngôn ngữ và câu hỏi về một cái tên",
    body: `
      <p class="lede">Từ nhiều dân tộc châu Phi và những cuộc gặp gỡ của họ với láng giềng châu Âu và bản địa, những người bị nô lệ đã tạo ra một nền văn hóa mới: văn hóa người Mỹ gốc Phi.</p>
      <p><b>Thủ công và ký ức.</b> Người Mỹ gốc Phi mang thẩm mỹ châu Phi vào nghề gốm và biến nghề chắp vá vải (quilting) thành phương tiện kể chuyện và lưu giữ ký ức. Thợ gốm <b>David Drake</b> (“Dave”), bị nô lệ ở Edgefield, Nam Carolina, đã ký tên và ghi ngày lên những chiếc bình gốm lớn, như chiếc năm 1858, và khắc vài câu thơ lên một số bình, vào thời bang này coi việc dạy người bị nô lệ biết đọc là tội. Những chiếc <b>rổ sàng gạo</b> bện từ cỏ ngọt ở vùng đất thấp theo các kiểu dáng Senegambia.</p>
      <p><b>Nhạc cụ và âm nhạc.</b> Từ quả bầu và da thú, các nhạc công bị nô lệ dựng lại các nhạc cụ Tây Phi: lục lạc, trống và <b>đàn banjo</b>. Họ hòa thánh ca Kitô giáo với lối biểu diễn châu Phi (<b>hỏi và đáp</b>, vỗ tay, ứng tác, đảo phách) để tạo ra các bài thánh ca spiritual, nền tảng của gospel và blues; người Senegambia và Tây Trung Phi ở Louisiana đã định hình blues, với hệ thống âm nhạc khớp với <i>fodet</i> của Senegambia.</p>
      <p><b>Các bài spiritual</b> (còn gọi là bài ca đau buồn và bài ca jubilee) nói lên gian khổ và hy vọng, giữ cho đức tin và cộng đồng sống mãi, và mang những ý nghĩa mã hóa: các bài ca về sự giải thoát có thể báo hiệu kế hoạch trốn thoát trên Đường sắt ngầm. <b>Ngôn ngữ</b> cũng hòa trộn: những người châu Phi quen buôn bán qua nhiều ngôn ngữ đã tạo ra các ngôn ngữ creole như <b>Gullah</b>, pha trộn tiếng Tây Phi và tiếng châu Âu.</p>
      <p><b>Gọi chúng ta là gì.</b> “African” là tên gọi phổ biến nhất cho người gốc châu Phi ở Mỹ cho đến cuối những năm 1820, được các tổ chức Da đen tự do như Giáo hội Giám lý Tin Lành Phi (African Methodist Episcopal Church) chọn. Rồi <b>Hội Thực dân hóa Mỹ</b> (${M.ACS}), do các nhà lãnh đạo da trắng lập ra để đưa người Da đen tự do về châu Phi, biến cái tên này thành một thứ vũ khí. Nhiều người đáp lại bằng cách nhấn mạnh rằng họ là người Mỹ, và trong những lá thư gửi <i>Freedom’s Journal</i> (${M.FREEDOMS_JOURNAL}), <i>The Liberator</i> và <i>The Colored American</i>, cũng như tại các Hội nghị Người Da màu từ ${M.CONVENTIONS}, họ tranh luận những tên gọi như “Colored American.” Các thế hệ sau chọn Afro-American, Black và African American.</p>
      <table class="data">
        <tr><th>tên gọi</th><th>thời điểm nổi lên</th></tr>
        ${M.NAMES.map(x => `<tr><td>${x.name}</td><td>${x.era}</td></tr>`).join('')}
      </table>
      <p>Hình: các hình thức mang từ châu Phi sang màu <span style="color:var(--red)">đỏ</span> (banjo, trống, rổ bện), các hình thức được tạo mới ở châu Mỹ màu <span style="color:var(--blue)">xanh</span> (chăn quilt, bình của Drake), và các tên gọi nổi lên phía sau chúng theo thứ tự (niên đại chỉ là xấp xỉ).</p>`,
    cam: { target: [ST.cult, 0.9, -0.4], az: 0, el: 24, dist: 34 }, lit: 'african', look: {}, scene: 'cult',
    fig: "Thủ công, âm nhạc và tên gọi",
  },
  {
    kicker: '2.11–2.13', title: "Stono, Fort Mose, Haiti và các cuộc nổi dậy ở Hoa Kỳ", sub: "nơi ẩn náu và nổi dậy",
    body: `
      <p class="lede">Những người bị nô lệ chống cự mỗi ngày, và đôi khi nổi dậy. Lời mời tự do của Florida thuộc Tây Ban Nha, Cách mạng Haiti và đức tin của các nhà thờ Da đen đều nuôi dưỡng cuộc đấu tranh.</p>
      <p><b>Kháng cự hằng ngày.</b> Những người bị nô lệ làm chậm công việc, làm hỏng dụng cụ, lấy thức ăn và bỏ trốn. Các nhà thờ tập hợp cộng đồng để ăn mừng, than khóc, chia sẻ tin tức và, ở miền Bắc, tổ chức, và những hành động thường ngày này nuôi dưỡng phong trào lớn hơn hướng tới bãi bỏ nô lệ.</p>
      <p><b>Florida thuộc Tây Ban Nha.</b> Từ những năm 1600, những người trốn khỏi chế độ nô lệ ở Carolina và Georgia chạy đến St. Augustine (thành lập 1565), nơi Tây Ban Nha trao tự do cho những ai theo Công giáo. Năm ${M.MOSE.y}, viên thống đốc lập nên <b>Gracia Real de Santa Teresa de Mose</b> dưới quyền <b>Francisco Menéndez</b>, một người Senegambia từng chiến đấu chống người Anh trong Chiến tranh Yamasee: Fort Mose, thị trấn Da đen tự do đầu tiên được chính thức công nhận ở vùng ngày nay là Hoa Kỳ.</p>
      <p><b>Stono</b> (${M.STONO.y}). Một phần được truyền cảm hứng từ lời hứa đó, <b>Jemmy</b>, từ vùng Angola, dẫn ${M.STONO.rebels} người bị nô lệ ở Nam Carolina, nhiều người trong số họ là tín đồ Công giáo nói tiếng Bồ Đào Nha từ Vương quốc Kongo, đốt các đồn điền khi họ tiến về phía Florida. Thuộc địa đã đàn áp cuộc nổi dậy, thông qua bộ luật hà khắc năm ${M.STONO.code}, và xâm lược Florida, phá hủy Fort Mose năm ${M.MOSE.destroyed}.</p>
      <p><b>Haiti</b> (${M.HAITI.from}–${M.HAITI.to}). Cuộc nổi dậy duy nhất của những người bị nô lệ lật đổ được một chính quyền thuộc địa có nô lệ đã biến thuộc địa giàu nhất của Pháp, Saint-Domingue, thành Haiti, một nước cộng hòa Da đen không có chế độ nô lệ và là quốc gia độc lập thứ hai ở châu Mỹ. Những người maroon truyền tin và dẫn đầu các cuộc tấn công, và nhiều chiến binh từng là lính trong các cuộc nội chiến ở Kongo. Chi phí của cuộc chiến khiến Napoleon bán Louisiana cho Hoa Kỳ (${M.HAITI.louisiana}), gần như nhân đôi diện tích nước này và mở đất cho chế độ nô lệ; Pháp bãi bỏ chế độ nô lệ trên khắp đế quốc từ ${M.HAITI.abolished[0]} đến ${M.HAITI.abolished[1]}; sản xuất đường chuyển sang Cuba, Brazil và Hoa Kỳ. Những người tị nạn, các chủ đồn điền cùng những người họ bắt làm nô lệ, đến Baltimore, New York và Philadelphia, nuôi dưỡng nỗi sợ góp phần thông qua Đạo luật Người ngoại quốc và Chống nổi loạn (1798). Haiti phải trả cho Pháp một khoản bồi thường để được công nhận (${M.HAITI.indemnity}) trong khoảng ${M.HAITI.years} năm. Với nhiều người Mỹ gốc Phi, Haiti cho thấy lời hứa chưa được giữ của Cách mạng Mỹ, và nó vẫn là biểu tượng của tự do và chủ quyền của người Da đen.</p>
      <p><b>Các cuộc nổi dậy ở Hoa Kỳ.</b> Năm ${M.REVOLTS[0].y}, những người châu Phi được đưa từ Santo Domingo đến một thuộc địa Tây Ban Nha trên bờ biển Nam Carolina–Georgia đã dẫn đầu cuộc nổi dậy sớm nhất được biết ở vùng ngày nay là Hoa Kỳ và trốn đến các cộng đồng bản địa gần đó. Năm ${M.DESLONDES.y}, <b>Charles Deslondes</b>, được Haiti truyền cảm hứng, dẫn tới ${M.DESLONDES.people} người tiến về New Orleans trong <b>Cuộc nổi dậy Bờ biển Đức</b>, cuộc lớn nhất trên đất Mỹ, trước khi nó bị đàn áp tàn bạo. Đức tin truyền cảm hứng cho cuộc nổi dậy do <b>Denmark Vesey</b> lên kế hoạch ở Charleston (1822) và cuộc nổi loạn của <b>Nat Turner</b> ở Virginia (1831). Năm ${M.CREOLE.y}, <b>Madison Washington</b> dẫn đầu một cuộc binh biến trên con tàu nô lệ <i>Creole</i>, đi từ Virginia đến New Orleans, và lái nó đến Bahamas, nơi nước Anh đã bãi bỏ chế độ nô lệ (${M.CREOLE.britishAbolition}): ${M.CREOLE.freed} người được tự do.</p>
      <p>Hình: các cuộc nổi dậy màu <span style="color:var(--red)">đỏ</span> và các nơi ẩn náu màu <span style="color:var(--blue)">xanh</span>, mỗi cái nổi lên vào năm của nó.</p>`,
    cam: { target: [ST.atl - 7.0, 0, -3.0], az: 0, el: 60, dist: 28 }, lit: 'revolts', look: look('revolt'), scene: 'revolt',
    fig: "Các cuộc nổi dậy và nơi ẩn náu, 1526–1841",
  },
  {
    kicker: '2.14–2.15', title: "Tổ chức của người Da đen ở miền Bắc; các xã hội maroon", sub: "các cộng đồng tự do và các cộng đồng tự giải phóng",
    body: `
      <p class="lede">Người Da đen tự do xây dựng các thiết chế của riêng họ trong các thành phố, và khắp cộng đồng diaspora, những người trốn khỏi chế độ nô lệ đã dựng nên những cộng đồng trọn vẹn ngoài tầm với của chủ nô.</p>
      <p><b>Các cộng đồng tự do.</b> Dân số Da đen tự do tăng từ ${n(C1790[1])} năm ${C1790[0]} lên ${n(C1860[1])} năm ${C1860[0]}, khoảng ${pct(M.FREE_1860)} tổng số người Mỹ Da đen. Ở miền Nam có nhiều người Da đen tự do hơn miền Bắc, nhưng ở đâu họ cũng ít so với những người bị nô lệ. Ở Philadelphia, New York, New Orleans và các thành phố khác, họ lập nên các <b>hội tương trợ</b> chi trả cho trường học, doanh nghiệp và các nhà thờ độc lập và hỗ trợ các nhà văn và diễn giả Da đen.</p>
      <p><b>Các nhà hoạt động nữ Da đen.</b> <b>Maria W. Stewart</b>, ở Boston, là người phụ nữ Da đen đầu tiên công bố một tuyên ngôn chính trị và là một trong những phụ nữ Mỹ đầu tiên diễn thuyết trước công chúng. Trong bài giảng “Why Sit Ye Here and Die?” (${M.STEWART.speech}), bà phản đối thứ việc làm hạn hẹp, thấp kém dành cho phụ nữ Da đen tự do ở miền Bắc. Các nhà hoạt động nữ Da đen thu hút sự chú ý đến việc phân biệt chủng tộc và giới giao nhau như thế nào trong đời họ; họ đấu tranh cho cả việc bãi nô lẫn quyền của phụ nữ, mở đường cho phong trào đòi quyền bầu cử và dự báo các cuộc tranh luận về chủng tộc, giới và giai cấp vẫn còn là trung tâm của chính trị người Mỹ gốc Phi.</p>
      <p><b>Người maroon.</b> Những người trốn khỏi chế độ nô lệ và sống tự do ở những nơi ẩn giấu được gọi là <b>maroon</b>. Một số cộng đồng tồn tại vài năm, số khác cả thế kỷ; họ gồm những người tự giải phóng và những người sinh ra tự do giữa họ, và trong đó các ngôn ngữ và thực hành gốc châu Phi hòa trộn và nảy nở, ngay cả khi người maroon đối mặt với bệnh tật, đói và mối đe dọa bị bắt thường trực.</p>
      <table class="data">
        <tr><th>cộng đồng</th><th>ở đâu và khi nào</th></tr>
        ${M.MAROONS.map(m => `<tr><td>${m.name}</td><td>${m.note}</td></tr>`).join('')}
      </table>
      <p>Các cộng đồng maroon được gọi là <i>palenque</i> ở châu Mỹ thuộc Tây Ban Nha và <i>quilombo</i> ở Brazil, nơi <b>Palmares</b> tồn tại gần một thế kỷ. Các lãnh đạo của họ gây chiến để bảo vệ tự do, như <b>Bayano</b> chống Tây Ban Nha ở Panama và <b>Queen Nanny</b> chống người Anh ở Jamaica; những người khác ký các hiệp ước buộc họ giúp dẹp các cuộc nổi dậy của nô lệ.</p>
      <p>Hình: các cộng đồng maroon màu <span style="color:var(--blue)">xanh</span>, xuất hiện lần lượt trên các xã hội nô lệ, màu <span style="color:var(--red)">đỏ</span>, mà họ đã trốn thoát.</p>`,
    cam: { target: [ST.atl - 3.2, 0, -0.2], az: 0, el: 62, dist: 50 }, lit: 'maroons', look: look('maroon'), scene: 'maroon',
    fig: "Các cộng đồng maroon khắp diaspora",
  },
  {
    kicker: '2.16–2.18', title: "Brazil, lãnh thổ bản địa và cuộc tranh luận về di cư", sub: "so sánh diaspora, và nơi để được tự do",
    body: `
      <p class="lede">Slavery took different shapes across the diaspora and the continent, and free Black Americans debated whether freedom was to be won in the United States or found beyond it.</p>
      <p><b>Brazil</b> received more enslaved Africans than anywhere else: about half of the roughly ten million who survived the crossing, forced into sugar, gold, coffee, ranching and urban work. So many were African-born that communities preserved practices still alive today, such as <b>capoeira</b>, a martial art set to music and call and response, and the <b>congada</b>, honoring the king of Kongo and Our Lady of the Rosary. In ${M.BRAZIL.male} Muslim Africans led the <b>Malê</b> revolt in Salvador. Manumission was frequent under Iberian law and Catholic custom, so Brazil’s free population of African descent grew large long before ${M.BRAZIL.abolished}, when it became the last country in the Americas to abolish slavery. In the United States, by contrast, the enslaved population kept growing after the ${M.IMPORT_BAN} ban, through births, to about four million: some half of all enslaved people in the Americas by the Civil War.</p>
      <p><b>African Americans in Indigenous territory.</b> Some freedom seekers found refuge among the <b>Seminoles</b> of Florida, were welcomed as kin, and fought beside them against removal in the Second Seminole War (${M.SEMINOLE_WAR[0]}–${M.SEMINOLE_WAR[1]}). But the five large Indigenous nations of the Southeast also enslaved Black people, adopted slave codes and patrols, and took the people they enslaved with them on the Trail of Tears. Codifying racial slavery hardened racial lines, cut Black–Indigenous kinship ties and made mixed-race members outsiders.</p>
      <p><b>Emigration.</b> As abolition spread in Latin America and the Caribbean, some African Americans looked for freedom abroad. In ${M.CUFFEE.y} the merchant <b>Paul Cuffee</b> took ${M.CUFFEE.people} African Americans to Freetown, Sierra Leone. <b>Martin R. Delany</b>, in <i>The Condition, Elevation, Emigration, and Destiny of the Colored People of the United States</i> (${M.DELANY.book}), argued that Black Americans were “a nation within a nation,” denied equality, and urged emigration to Central or South America. Black-led emigration of this kind, rooted in Black nationalism, unity and self-determination, was distinct from the white-led American Colonization Society, which founded Liberia (1822) to remove free Black people from the US.</p>
      <!-- Delany (1852), ch. 1: https://www.gutenberg.org/ebooks/17154 -->
      <p><b>Staying.</b> Anti-emigrationists, Frederick Douglass among them, insisted on their birthright as Americans: abolition and equality were the nation’s own ideals, and they meant to win full citizenship at home. Even so, the Fugitive Slave Acts left formerly enslaved abolitionists open to recapture in the North, and many, Douglass included, spent years in Britain and Ireland, campaigning from there. Both sides pointed to the same paradox: a nation celebrating its independence while denying citizenship to millions and profiting from their labor.</p>
      <p>The figure: Brazil in <span style="color:var(--red)">red</span>; emigrants’ routes and destinations in <span style="color:var(--blue)">blue</span>, the Colonization Society’s Liberia and Indian Territory in gray.</p>`,
    cam: { target: [ST.atl - 2.0, 0, -0.8], az: 0, el: 62, dist: 60 }, lit: 'emigration', look: look('emig'), scene: 'emig',
    fig: "Brazil, Lãnh thổ Da đỏ và các tuyến đường di cư",
  },
  {
    kicker: '2.19–2.20', title: "Kháng cự cấp tiến, phong trào bãi nô và Đường sắt ngầm", sub: "Walker, Garnet, Tubman",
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
    fig: "Đường sắt ngầm",
  },
  {
    kicker: '2.21–2.22', title: "Nghệ thuật, nhiếp ảnh và giới trong các tự truyện nô lệ", sub: "chân dung tự họa bằng lời và hình ảnh",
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
    fig: "Tự truyện và chân dung",
  },
  {
    kicker: '2.23', title: "Nội chiến và các cộng đồng Da đen", sub: "chiến đấu vì tự do và quyền công dân",
    body: `
      <p class="lede">Người Mỹ gốc Phi đã biến Nội chiến thành cuộc chiến chống chế độ nô lệ: bằng cách chạy đến phòng tuyến Liên bang, bằng cách làm việc và chăm sóc thương binh cho quân đội, và bằng cách chiến đấu trong đó.</p>
      <p>Hàng nghìn người bị nô lệ chạy đến phòng tuyến Liên bang ngay khi các đạo quân đến gần. Đàn ông làm lính và lao động; phụ nữ làm đầu bếp, y tá, thợ giặt và gián điệp. Các cộng đồng Da đen tự do ở miền Bắc quyên tiền cho những người tị nạn khỏi chế độ nô lệ và xuống miền Nam lập trường học và chăm sóc y tế.</p>
      <p><b>Những người lính.</b> Lúc đầu bị cấm chiến đấu, đàn ông Da đen được tuyển mộ khi Liên bang cần người, nhất là sau Tuyên bố Giải phóng Nô lệ (${M.EMANCIPATION}). Trong khoảng ${n(M.USCT.total)} người phục vụ trong lục quân và hải quân, khoảng ${n(M.USCT.free)} là người tự do từ miền Bắc và khoảng ${n(M.USCT.freed)} là những người từng bị nô lệ được quân Liên bang và Tuyên bố giải phóng. Họ nhập ngũ với điều kiện bất bình đẳng: một lính Da đen được trả $${M.USCT.payBlack} một tháng so với $${M.USCT.payWhite} của một binh nhì da trắng cho đến khi Quốc hội cân bằng lương năm ${M.USCT.equalPay}, và lính Da đen bị bắt có nguy cơ bị làm nô lệ hoặc bị giết. Với nhiều người, việc phục vụ đã chứng minh quyền công dân của họ. Trung đoàn 54 Massachusetts, trong đó có hai con trai của Frederick Douglass, đã tấn công Pháo đài Wagner năm ${M.FORT_WAGNER}.</p>
      <p><b>Ở hậu phương.</b> Các cộng đồng Da đen ở miền Bắc gặp bạo lực từ những người phản đối việc người Da đen nhập ngũ và có quyền công dân; trong các cuộc bạo loạn quân dịch ở New York năm ${M.DRAFT_RIOTS}, đám đông, phần lớn là công nhân nhập cư Ireland bất bình với lệnh quân dịch, tấn công các khu phố Da đen và giết người New York Da đen. Những người lính Da đen giữ niềm tự hào lâu dài vì đã cứu Liên bang và chấm dứt chế độ nô lệ, dù họ được tôn vinh chậm trễ; các bài thơ như “The Colored Soldiers” (1895) của Paul Laurence Dunbar và những bức ảnh của cuộc chiến lưu giữ sự phục vụ của họ.</p>
      <p>Hình: một hình người cho mỗi ${n(M.USCT.per)} lính, người miền Bắc tự do màu <span style="color:var(--blue)">xanh</span> và những người từng bị nô lệ màu <span style="color:var(--red)">đỏ</span>; bên cạnh là lương một tháng.</p>`,
    cam: { target: [ST.war + 0.4, 0.9, 0.2], az: 0, el: 36, dist: 40 }, lit: 'freedmen', look: {}, scene: 'war',
    fig: "Lính Da đen của Liên bang",
  },
  {
    kicker: '2.24', title: "Những ngày Tự do", sub: "tưởng nhớ cuộc đấu tranh vì tự do vẫn đang tiếp diễn",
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
    fig: "Những ngày Tự do trong năm",
  },
];

const regFacts = () => M.REGIONS.map(r => [r.name.split(' (')[0], `${r.share}%`]);
export const PLATES = {
  regions: { text: "Các vùng châu Phi mà những người bị bắt giữ được đưa thẳng đến vùng sau này thành Hoa Kỳ, nổi lên theo tỷ lệ người đến của chúng (bản đồ của CED, từ dữ liệu SlaveVoyages). Senegambia và Tây Trung Phi cung cấp gần một nửa; 2.7% không rõ nguồn gốc.", facts: regFacts },
  landings: { text: "Brazil và vùng Caribe, nơi đại đa số người bị bắt giữ cập bến: riêng Brazil đã nhận khoảng một nửa số người sống sót qua chuyến vượt biển.", facts: () => [["đến Brazil", "khoảng một nửa"], ["thẳng đến Hoa Kỳ", `about ${pct(T.usShare)}`]] },
  crossings: { text: "Các chuyến vượt biển đến Charleston, vẽ theo từng vùng. Các tuyến đường chỉ mang tính sơ đồ: tàu đi nhiều đường và đến nhiều cảng.", facts: s => { const r = M.crossNow(s.c); return [['region', r.name], ["được chở từ", r.portName], ["tỷ lệ người đến Hoa Kỳ", `${r.share}%`]]; } },
  charleston: { text: "Charleston, Nam Carolina: trung tâm của việc buôn bán ở Hoa Kỳ.", facts: () => [["người đến thẳng từ châu Phi", pct(T.charleston)], ["tổng số ở Hoa Kỳ", `about ${n(T.usArrived)}`]] },
  lowersouth: { text: "Hạ Nam (theo danh sách của CED): Nam Carolina, Georgia, Florida, Alabama, Mississippi, Louisiana và Texas. Bông và đường biến nó thành nơi mua người.", facts: () => [['states', M.LOWER.join(', ')]] },
  uppersouth: { text: "Thượng Nam, nơi các chủ nô bán người về phía nam khi đất trồng thuốc lá cạn kiệt và giá bông tăng.", facts: () => [['states', M.UPPER.join(', ')]] },
  coffles: { text: "Việc buôn bán nô lệ nội địa: các coffle hành quân trên bộ đến Natchez, và tàu đi vòng qua Florida đến New Orleans.", facts: s => [['year', `${Math.round(M.domYear(s.c))}`], ["bị di dời, 1808–1860", `over ${n(M.DOM.moved)}`], ["so với trực tiếp từ châu Phi", `${M.DOM_RATIO.toFixed(1)}×`]] },
  haiti: { text: "Saint-Domingue, thuộc địa giàu nhất của Pháp, trở thành Haiti: cuộc nổi dậy duy nhất của những người bị nô lệ lật đổ được một thuộc địa có nô lệ.", facts: () => [['revolution', `${M.HAITI.from}–${M.HAITI.to}`], ["Louisiana được bán", `${M.HAITI.louisiana}`], ["bồi thường cho Pháp", `từ ${M.HAITI.indemnity}, khoảng ${M.HAITI.years} năm`]] },
  revolts: { text: "Các cuộc nổi dậy của người bị nô lệ, mỗi cuộc nổi lên vào năm của nó.", facts: s => { const e = M.revAt(M.revYear(s.c)); return [['year', `${Math.round(M.revYear(s.c))}`], ['latest', e ? `${e.name}, ${e.y}` : '—']]; } },
  refuges: { text: "Những nơi tự do: Fort Mose ở Florida thuộc Tây Ban Nha (1738) và Bahamas, nơi những người trên tàu Creole được tự do năm 1841.", facts: () => [['Fort Mose', `${M.MOSE.y}–${M.MOSE.destroyed}`], ["tàu Creole", `${M.CREOLE.y}`]] },
  maroons: { text: "Các cộng đồng maroon: những người tự giải phóng sống tự do, trong đầm lầy, núi và rừng khắp diaspora.", facts: s => { const m = M.maroonNow(s.c); return [['now', m.name], ["ở đâu, khi nào", m.note]]; } },
  plantations: { text: "Các xã hội nô lệ mà người maroon đã trốn thoát: miền Nam Hoa Kỳ, vùng Caribe và bờ biển đồn điền của Brazil.", facts: () => [] },
  brazil: { text: "Brazil: khoảng một nửa số người sống sót qua Hành trình Trung gian đã cập bến ở đây; đây là quốc gia cuối cùng ở châu Mỹ bãi bỏ chế độ nô lệ.", facts: () => [['abolition', `${M.BRAZIL.abolished}`], ["Cuộc nổi dậy Malê", `${M.BRAZIL.male}`], ["Palmares", `${M.BRAZIL.palmares[0]}–${M.BRAZIL.palmares[1]}`]] },
  indian: { text: "Lãnh thổ Da đỏ (nay là Oklahoma), nơi chính phủ liên bang cưỡng bức đưa các quốc gia Cherokee, Chickasaw, Choctaw, Muscogee (Creek) và Seminole đến, cùng những người mà một số trong họ bắt làm nô lệ.", facts: () => [["bị các quốc gia bắt làm nô lệ", `nearly ${n(M.IT_ENSLAVED)}`], ["chế độ nô lệ chấm dứt", `${M.IT_TREATIES} treaties`]] },
  emigration: { text: "Di cư và thực dân hóa: màu xanh là các dự án do người Da đen dẫn dắt, màu xám là Liberia của Hội Thực dân hóa Mỹ do người da trắng dẫn dắt.", facts: s => { const e = M.emigNow(s.c); return [['to', `${e.name}, ${e.y}`], ['who', e.who]]; } },
  free: { text: "Đất tự do: các bang tự do năm 1860, Canada (chế độ nô lệ bị bãi bỏ khắp Đế quốc Anh từ 1834) và Mexico (bãi bỏ, 1829).", facts: () => [["các bang tự do", `${M.FREE.length}`]] },
  slavestates: { text: "Mười lăm bang nô lệ năm 1860.", facts: () => [['states', `${M.LOWER.length + M.UPPER.length}`]] },
  ugrr: { text: "Ba trong nhiều tuyến đường: từ Bờ Đông của Maryland qua Philadelphia và New York đến St. Catharines, Canada (đường lên bắc của Tubman); từ Kentucky qua sông Ohio đến Detroit; từ Texas vào Mexico.", facts: () => [["đã đến tự do", `ước tính ${n(M.UGRR.reached)}`], ["Đạo luật Nô lệ Chạy trốn", M.UGRR.fsa.join(', ')]] },
  ship: { text: "Hai tầng của một con tàu nô lệ trong bản vẽ mặt bằng, theo bản in Brooks. Là một sơ đồ, không phải bản sao của bản in.", facts: () => [['crossing', `đến ${M.BROOKS.days} ngày`]] },
  captives: { text: "Những người mà bản in năm 1789 vẽ ra, được lấp đầy từng hàng khi nó xếp họ vào: khoảng một nửa số người mà các tàu loại này chở.", facts: s => [["đã vẽ đến giờ", `${M.shipFill(s.c)} of ${M.BROOKS.drawn}`], ["chết trên chuyến vượt biển", `about ${pct(M.DIED)}`]] },
  omitted: { text: "Những gì các sơ đồ bỏ sót: hàng rào chắn mà thủy thủ đoàn lui về sau khi có nổi dậy, lưới dọc lan can chống người bị bắt nhảy xuống biển, và súng.", facts: () => [] },
  journey: { text: "Hành trình ba phần: bị bắt và hành quân ra bờ biển, Hành trình Trung gian, và chặng cuối vào nội địa.", facts: s => { const j = M.journeyNow(s.c); return [['now', j.name], ['', j.time]]; } },
  toll: { text: "Số người lên tàu và cập bến, 1501–1866 (ước tính của SlaveVoyages).", facts: () => [['embarked', n(T.embarked)], ['landed', n(T.landed)], ['died', pct(M.DIED)]] },
  enslavedpop: { text: "Người bị nô lệ theo điều tra dân số: dân số tăng chủ yếu nhờ sinh đẻ sau lệnh cấm nhập khẩu năm 1808.", facts: s => { const y = M.ecoYear(s.c); return [['year', `${Math.round(y)}`], ['enslaved', n(M.lerpSeries(M.CENSUS, y, 2))], ['1790 → 1860', `×${M.GROWTH.toFixed(1)}`]]; } },
  freepop: { text: "Người Da đen tự do theo điều tra dân số.", facts: s => { const y = M.ecoYear(s.c); return [['year', `${Math.round(y)}`], ['free', n(M.lerpSeries(M.CENSUS, y, 1))]]; } },
  cotton: { text: "Số kiện bông mỗi năm (Historical Statistics of the United States). Chuỗi số liệu dừng ở 1850; sau đó các nguồn khác nhau.", facts: s => { const y = Math.min(M.ecoYear(s.c), 1850); return [['year', `${Math.round(y)}`], ['bales', y < 1800 ? '—' : n(M.lerpSeries(M.COTTON, y) * 1000)]]; } },
  timeline: { text: "Các bộ luật, vụ án và tu chính án, 1650–1870: ghim đỏ phía trên dải siết chặt chế độ nô lệ hơn, ghim xanh phía dưới thách thức hoặc chấm dứt nó.", facts: s => { const y = M.lawYear(s.c), e = M.lawAt(y); return [['year', `${Math.round(y)}`], ['latest', e ? `${e.y}: ${e.text}` : '—']]; } },
  partus: { text: "Partus sequitur ventrem: đứa trẻ mang địa vị của người mẹ. Những người cha tự do, thường chính là chủ nô, không thể truyền tự do của mình, và dòng dõi vẫn bị nô lệ.", facts: () => [["Virginia", '1662'], ["thông luật Anh", "địa vị của người cha"]] },
  african: { text: "Các hình thức mang từ Tây và Trung Phi: đàn banjo bầu, trống, rổ cỏ ngọt bện cuộn.", facts: s => { const o = M.objNow(s.c); return [['now', o.name], ['', o.note]]; } },
  american: { text: "Các hình thức được tạo mới ở châu Mỹ: chăn quilt đính ghép, và đồ gốm có ký tên và khắc chữ của David Drake.", facts: s => { const o = M.objNow(s.c); return [['now', o.name], ['', o.note]]; } },
  names: { text: "Những tên gọi mà người Mỹ gốc Phi tự chọn cho mình, theo thứ tự chúng nổi lên. Các thời kỳ chỉ là xấp xỉ; nhiều tên được dùng cùng lúc.", facts: () => M.NAMES.map(x => [x.name, x.era]) },
  women: { text: "Sách của phụ nữ: thơ của Phillis Wheatley, tự truyện của Mary Prince và Sojourner Truth, Incidents của Harriet Jacobs.", facts: () => M.BOOKS.filter(b => b.pal === 'red').map(b => [`${b.y}`, b.who]) },
  men: { text: "Sách của đàn ông: Equiano, Walker, Douglass, Northup.", facts: () => M.BOOKS.filter(b => b.pal === 'blue').map(b => [`${b.y}`, b.who]) },
  carte: { text: "Một carte de visite: bức ảnh nhỏ dán trên bìa cứng, được bán và trao đổi hàng nghìn bản. Sojourner Truth bán ảnh của bà để gây quỹ cho công việc.", facts: () => [['size', "khoảng 2½ × 4 in"], ['use', "được bán, trao đổi, sưu tập"]] },
  freemen: { text: "Đàn ông Da đen tự do từ miền Bắc: khoảng 50,000 trong 200,000 người phục vụ.", facts: () => [['served', `about ${n(M.USCT.free)}`]] },
  freedmen: { text: "Những người từng bị nô lệ, được quân Liên bang và Tuyên bố Giải phóng Nô lệ giải phóng: khoảng 150,000.", facts: s => [['served', `about ${n(M.USCT.freed)}`], ["xếp hàng", `${n(M.soldiersIn(s.c))} of ${n(M.USCT.total)}`]] },
  pay: { text: "Lương một tháng: một lính Da đen nhận $7 sau khi trừ tiền quân phục so với $13 của một binh nhì da trắng, cho đến khi Quốc hội cân bằng lương năm 1864.", facts: () => [["binh nhì da trắng", `$${M.USCT.payWhite}`], ["lính Da đen", `$${M.USCT.payBlack}, rồi $${M.USCT.payWhite}`]] },
  wheel: { text: "Một năm, tháng Giêng ở trên cùng, kim chỉ chạy một vòng quanh nó.", facts: s => [['day', `${Math.round(M.wheelDay(s.c))}`]] },
  usdays: { text: "Các ngày Tự do ở Hoa Kỳ: Ngày Giải phóng, Juneteenth, 5 tháng 7, và ngày phê chuẩn Tu chính án thứ Mười ba.", facts: () => M.DAYS.filter(d => d.pal === 'red').map(d => [d.name, `${d.y}`]) },
  westindies: { text: "Ngày 1 tháng 8: sự giải phóng ở Tây Ấn thuộc Anh (1834), được các nhà bãi nô người Mỹ gốc Phi kỷ niệm từ lâu.", facts: () => [['since', '1834']] },
};
