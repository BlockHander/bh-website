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
    kicker: '1.1–1.2', title: "非裔美国人研究与非洲大陆", sub: "一门学科,与多样的地貌",
    body: `
      <p class="lede">非裔美国人研究把多个学科(历史、文学、艺术、宗教、政治、经济、地理)与严谨的学术探究结合起来,研究美国以及整个<b>非洲侨民</b>(非洲人及其后裔在大陆之外形成的社群)中非洲裔人民的历史、文化和贡献。</p>
      <p><b>一个根基深厚的领域。</b>早在大学开设黑人历史课程之前,黑人作家、艺术家、传教士和活动家就在研究和书写黑人历史。这一领域在 1960 年代和 1970 年代得以正式确立。随着民权运动让位于黑人权力运动,黑人学生第一次大批进入以白人为主的大学。在<b>黑人校园运动</b>(${F.campus[0]}–${F.campus[1]})中,数十万黑人学生与拉丁裔、亚裔和白人支持者一起,在 ${F.colleges.toLocaleString('en-US')} 多所大学里抗议,要求有机会学习黑人历史和经历,并要求更多的黑人学生、教师和管理人员。经过黑人学生联盟及其盟友领导的长期罢课,<b>旧金山州立学院</b>设立了四年制学院里第一个黑人研究系(CED 把时间定在 ${F.sfsu} 年);到 ${F.hunter} 年,亨特学院已开设黑人和波多黎各研究,全国黑人研究理事会于 ${F.ncbs} 年召开了第一次会议。</p>
      <p>这一领域始于<b>非洲</b>:人类的诞生地,也是非裔美国人的祖先故乡。非裔美国人研究的成果打破了一种旧的误解,即早期非洲是一个没有历史的地方。它记录了一个多样的大陆,其中有复杂的社会,在跨大西洋奴隶贸易之前很久就与更广阔的世界相连,其在艺术、建筑、技术、政治、宗教和音乐上的创新,塑造着非裔美国人的经历和身份认同。</p>
      <p><b>地貌。</b>非洲是${M.CONTINENT.rank}大陆(约 ${M.CONTINENT.mkm2} 百万 km²),与${M.CONTINENT.seas.slice(0, 3).join(', ')}和${M.CONTINENT.seas[3]}相邻。五条大河,即${M.RIVERS.map(r => r.name).join(', ')},连接着内陆各地区。它有五个主要气候带:</p>
      <table class="data">
        <tr><th>气候带</th><th>例如</th><th>人们如何生活与贸易</th></tr>
        <tr><td>沙漠</td><td>撒哈拉、纳米布</td><td>${M.ZONES[2].life}</td></tr>
        <tr><td>半干旱</td><td>萨赫勒</td><td>${M.ZONES[3].life}</td></tr>
        <tr><td>热带草原</td><td>萨赫勒以南的西非;东非</td><td>${M.ZONES[4].life}</td></tr>
        <tr><td>热带雨林</td><td>刚果盆地;几内亚海岸</td><td>${M.ZONES[1].life}</td></tr>
        <tr><td>地中海式</td><td>最北和最南的海岸</td><td>${M.ZONES[0].life}</td></tr>
      </table>
      <p><b>为什么重要。</b>人口中心在<b>萨赫勒和热带草原</b>兴起,有三个原因:尼日尔河等河流运送人和货物;肥沃的土地支持农业和驯养动物的放牧;而且这些草原位于北面的撒哈拉和南面的森林之间,所以同时参与两边的贸易。海洋在大陆边缘起着同样的作用:红海、地中海和印度洋把早期非洲社会与更广阔的世界连接起来。</p>
      <p>图中是带有气候带的大陆,各带依次升起:<span style="color:var(--red)">红色</span>是热带草原,<span style="color:var(--blue)">蓝色</span>是雨林,浅灰色是半干旱地带,深灰色是地中海沿岸,沙漠保持原色。五条河用黑色画出。这些气候带是简化的示意图,不是气候调查。</p>
      <table class="data">
        <tr><th>主题</th><th></th></tr>
        <tr><td>1.1–1.2</td><td>什么是非裔美国人研究?非洲大陆</td></tr>
        <tr><td>1.3</td><td>人口增长与民族语言多样性</td></tr>
        <tr><td>1.4</td><td>非洲的古代社会</td></tr>
        <tr><td>1.5</td><td>苏丹诸帝国:加纳、马里和桑海</td></tr>
        <tr><td>1.6–1.7</td><td>学习传统;本土宇宙观与宗教融合</td></tr>
        <tr><td>1.8</td><td>南部和东部非洲的文化与贸易</td></tr>
        <tr><td>1.9–1.10</td><td>刚果王国;亲属关系与政治领导</td></tr>
        <tr><td>1.11</td><td>全球非洲人</td></tr>
      </table>
      <p>第 1 单元约占 AP 考试的 20–25%。</p>`,
    cam: { target: camAt('af', 17.5, 1), az: 0, el: 64, dist: 86 }, lit: 'savanna', look: {}, scene: 'zones',
    fig: "非洲的气候带与河流",
  },
  {
    kicker: '1.3', title: "人口增长与民族语言多样性", sub: `班图人扩张,${yt(M.BANTU.y0)}–${yt(M.BANTU.y1)}`,
    body: `
      <p class="lede">在两千多年里,说班图语的人群从西非和中非的故乡扩散到大陆南半部的大部分地区。他们的语言、作物和工具也随之传播。</p>
      <p><b>原因。</b>技术创新,首先是<b>工具</b>(后来是铁器),以及农业创新,即<b>香蕉、山药和谷物</b>的种植,使西非和中非的农民能养活更多人。人口增长引发了一长串迁徙,约从 ${yt(M.BANTU.y0)} 到 ${yt(M.BANTU.y1)},称为<b>班图人扩张</b>。这不是一次行军,而是许多代人的许多次短距离迁移,农耕社群在旧村落稍远一点的地方建立新村落。</p>
      <p><b>路线。</b>历史学家和语言学家描述了从今天尼日利亚和喀麦隆交界地带出发的两股大的人流:一股向南穿过赤道雨林,走向中非的大西洋海岸;另一股沿森林北缘向东到大湖地区,再向南走向南部非洲。(地图展示的是教科书中的这一说法;细节仍在研究和争论中,同时运用语言学、考古学和遗传学。)其他语系的地区不在其内:撒哈拉和北非、非洲之角,以及西南部的科伊桑人。</p>
      <p><b>影响。</b>说班图语的人群的语言影响遍及整个大陆。今天,班图语系有${M.BANTU.languages}种语言,通行于西非、中非和南部非洲,其中包括${M.BANTU_TODAY.join(', ')}。整个非洲有数千个族群和 ${M.BANTU.africaLangs} 种语言。</p>
      <p><b>与非裔美国人的联系。</b>非裔美国人的基因祖源中,有很大一部分来自说班图语系语言的西非和中西非社群。历史学家追溯美洲的刚果语词汇,或中非人命名、建造和礼拜的方式时,追溯的就是这段历史。</p>
      <p>图中是从 ${yt(M.BANTU.y0)} 到 ${yt(M.BANTU.y1)}:说班图语的人群(<span style="color:var(--red)">红色</span>)从故乡扩散,而其他语系的地区保持<span style="color:var(--blue)">蓝色</span>。黑线是两股人流。</p>`,
    cam: { target: camAt('af', 20, -4), az: 0, el: 62, dist: 82 }, lit: 'bantu', look: { bantu: 1 }, scene: 'bantu',
    fig: "班图人扩张",
  },
  {
    kicker: '1.4', title: "非洲的古代社会", sub: "努比亚、阿克苏姆和诺克",
    body: `
      <p class="lede">世界上最早的几个复杂的大规模社会出现在非洲。它们采矿、耕种、贸易、建造和书写,对后来的黑人作家意义重大,这些作家回应了“非洲没有历史”的说法。</p>
      <p><b>埃及与努比亚。</b>两者都在约公元前 3000 年沿尼罗河兴起。<b>努比亚</b>(也称<b>库施</b>)位于今天苏丹和埃及南部的上游,是埃及黄金和奢侈品的来源,这使两者陷入冲突。约公元前 750 年,库施征服埃及,其国王作为<b>第二十五王朝</b>统治了约一个世纪,被称为“黑人法老”。后来库施的首都南迁到<b>麦罗埃</b>,那里是炼铁中心,发展出自己的文字系统,并把统治者葬在约 ${M.MEROE.pyramids} 座陡边金字塔之下。</p>
      <p><b>阿克苏姆。</b>阿克苏姆帝国(今天的厄立特里亚和埃塞俄比亚)约在公元前 100 年兴起。<b>红海</b>把它与从地中海和罗马帝国到印度的贸易网络联系起来,它的位置促成了它的兴起。阿克苏姆铸造自己的钱币,使用自己的文字<b>吉兹语</b>(Ge’ez)。在<b>埃扎纳王</b>治下,约在 330 年代或 340 年代,它按 CED 的说法成为第一个接受基督教的非洲社会,而且是按自己的方式接受的,远早于殖民主义或奴隶贸易。吉兹语至今仍是埃塞俄比亚东正教会的礼仪语言。它雕刻的花岗岩石碑依然矗立;阿克苏姆方尖碑高约 ${M.AKSUM.stela} m。</p>
      <p><b>诺克。</b>在今天的尼日利亚,诺克社会约从公元前 500 年起,是西非最早的冶铁社会之一。它以陶器、石器和写实的<b>陶俑雕塑</b>闻名,雕塑表现有精细发型和首饰的人和动物:这是撒哈拉以南非洲有复杂定居社会的最古老的现存证据。考古学家从 1940 年代起发掘出它的历史;诺克雕塑与后来的伊费和贝宁陶俑相似,说明它们之间可能存在传承。</p>
      <p><b>为什么古代非洲对黑人作家很重要。</b>从 1700 年代末起,非裔美国作家借助宗教和世俗文本中的古代非洲,反驳非洲人没有政府或文化的种族主义说法。这些文本是非裔美国人研究早期经典的一部分。1829 年,戴维·沃克写道:</p>
      <blockquote>“When we take a retrospective view of the arts and sciences—the wise legislators—the Pyramids, and other magnificent buildings—the turning of the channel of the river Nile, by the sons of Africa or of Ham, among whom learning originated, and was carried thence into Greece …”<br>— 戴维·沃克,<i>Appeal to the Coloured Citizens of the World</i>,1829</blockquote>
      <p>二十世纪中叶,显示非洲古代社会复杂性的研究,为非洲人要求自治和脱离欧洲殖民列强而独立的主张提供了依据。</p>
      <p>图中把这些社会放在一条从公元前 3200 年到公元 1000 年的时间轴上(<span style="color:var(--red)">红色</span>是努比亚,<span style="color:var(--blue)">蓝色</span>是阿克苏姆,深灰色是埃及,黑色是诺克),后面是麦罗埃的金字塔、一尊诺克头像,以及阿克苏姆的石碑和钱币。年代为大致时间。</p>`,
    // Walker: https://docsouth.unc.edu/nc/walker/walker.html (Article II)
    cam: { target: [ST.anc + 0.4, 1.2, -0.8], az: 0, el: 38, dist: 50 }, lit: 'aksum', look: {}, scene: 'anc',
    fig: "努比亚、诺克和阿克苏姆",
  },
  {
    kicker: '1.5', title: "苏丹诸帝国:加纳、马里和桑海", sub: "黄金、盐与伊斯兰教",
    body: `
      <p class="lede">七世纪到十六世纪之间,西非萨赫勒地区先后兴起三个大帝国,每一个都从前一个的衰落中成长起来:<b>加纳</b>(7–13 世纪)、<b>马里</b>(13–17 世纪)和<b>桑海</b>(15–16 世纪)。</p>
      <p><b>黄金与贸易。</b>它们拥有来自南面矿山的丰富<b>黄金</b>,又处在商路交汇处:骆驼商队穿越撒哈拉从北非而来,带来盐(开采自塔哈扎等地)、铜、马、布匹和书籍,带回黄金、象牙、可乐果和被奴役的人。古加纳位于今天的毛里塔尼亚和马里,而不是现代的加纳共和国,后者在 1957 年独立时取了这个古帝国的名字。</p>
      <p><b>伊斯兰教。</b>北非的商人、学者和官员随商队而来,带来了伊斯兰教,它在西非的城市和宫廷中传播开来。</p>
      <p><b>马里。</b>马里由松迪亚塔·凯塔于约 ${sud("松迪亚塔")} 年建立,在<b>曼萨·穆萨</b>(在位 ${M.MUSA.reign};<i>mansa</i> 在曼德语中意为统治者)治下达到巅峰。财富和跨撒哈拉商路使它的统治者能够繁育强壮的北非马,购买钢制武器,从而扩张对邻国的权力。曼萨·穆萨使马里成为贸易、学术和文化交流的中心。他于 ${M.MUSA.hajj} 年途经开罗前往麦加的<b>朝觐</b>,使他的名声传遍地中海;南欧的商人和地图绘制者开始筹划与马里的黄金贸易。${M.CATALAN.by}于 ${M.CATALAN.place} 年在${M.CATALAN.y}绘制的<b>加泰罗尼亚地图集</b>,画出他头戴金冠、手持金球:一位欧洲制图师眼中马里的财富及伊斯兰教在其中的地位。</p>
      <blockquote>“The negroes possess some admirable qualities. They are seldom unjust, and have a greater abhorrence of injustice than any other people. Their sultan shows no mercy to anyone who is guilty of the least act of it. There is complete security in their country.”<br>— 伊本·白图泰,摩洛哥旅行家,谈 ${M.SUD_EVENTS.find(e => e.short === 'Ibn Battuta').y}–1353 年的马里(H. A. R. 吉布译,1929)</blockquote>
      <p><b>桑海</b>从加奥统治,是三个帝国中最后也是最大的一个。松尼·阿里于 ${sud("松尼·阿里")} 年占领廷巴克图;阿斯基亚·穆罕默德(在位 1493–1528)扩大了帝国,并支持伊斯兰学术。随着葡萄牙船只探索大西洋海岸,贸易开始从撒哈拉转向海洋,耗尽了桑海的财富;${sud("通迪比")} 年,一支摩洛哥军队在通迪比打败了它。</p>
      <p><b>联系。</b>苏丹诸帝国从塞内冈比亚延伸到今天的科特迪瓦和尼日利亚。直接被运到北美的被奴役非洲人,大多来自两个地区:西非和中西非。</p>
      <p>图中是从 ${M.SUD.y0} 年到 ${M.SUD.y1} 年:加纳(深灰色)壮大后衰落,马里(<span style="color:var(--red)">红色</span>)在其上崛起,桑海(<span style="color:var(--blue)">蓝色</span>)从加奥扩展;商队穿越撒哈拉,曼萨·穆萨前往麦加的路线画在 ${M.MUSA.hajj} 年。各帝国的边界为大致范围。</p>`,
    // Ibn Battuta: Travels in Asia and Africa 1325–1354, tr. H. A. R. Gibb (London: Routledge, 1929), via https://sourcebooks.fordham.edu/source/1354-ibnbattuta.asp
    cam: { target: camAt('af', 12, 18.5), az: 0, el: 60, dist: 60 }, lit: 'mali', look: { sudan: 1 }, scene: 'sudan',
    fig: "加纳、马里和桑海",
  },
  {
    kicker: '1.6–1.7', title: "学习传统、宇宙观与宗教融合", sub: "廷巴克图、格里奥与交融的信仰",
    body: `
      <p class="lede">西非帝国以两种方式保存知识:在贸易城市的书籍和学校里,以及在格里奥的记忆和表演中。</p>
      <p><b>廷巴克图。</b>在马里,后来在桑海,廷巴克图的图书贸易、大学和学者群体十分兴盛,吸引了天文学家、数学家、建筑师和法学家。它的清真寺,金加雷贝尔(约 ${M.LEARN.djinguereber} 年始建)和桑科雷,既是礼拜的地方,也是教学的地方。北非旅行家利奥·阿非利加努斯在 1500 年代初访问此地,写道:</p>
      <blockquote>“Here are great store of doctors, judges, priests, and other learned men, that are bountifully maintained at the king’s cost and charges. And hither are brought divers manuscripts or written books out of Barbary, which are sold for more money than any other merchandise.”<br>— 利奥·阿非利加努斯,<i>A Geographical Historie of Africa</i>,约翰·波里的英译本,${M.LEARN.pory} 年(拼写已现代化)</blockquote>
      <p><b>格里奥</b>是受人尊敬的历史学家、说书人和音乐家,他们保存并分享一个社群的历史、传统和习俗,常常伴着科拉琴的音乐。格里奥有女性也有男性,他们在故事中保存着出生、死亡和婚姻的知识。曼德格里奥世代传唱<b>松迪亚塔史诗</b>,讲的是马里建国者的故事,已有数百年。</p>
      <p><b>宇宙观与宗教融合。</b>当一些非洲社会的统治者接受了伊斯兰教(马里和桑海)或基督教(刚果)时,他们的臣民常常把新信仰与本土的精神信仰和宇宙观融合起来:这就是<b>宗教融合</b>(syncretism)。非洲人把这些融合的习俗带到了美洲。到达北美的被奴役非洲人中,约 ${pct(M.FAITH.christian)} 来自非洲的基督教社会,约 ${pct(M.FAITH.muslim)} 来自穆斯林社会。</p>
      <p>可追溯到西非和中西非的习俗(祖先崇拜、占卜、治疗,以及集体歌舞)留存在离散社群的宗教中,如${M.SYNC.join(', ')}。被奴役的非洲人及其后代有时在领导起义之前举行这些信仰的仪式来增强自己。在尼日利亚的约鲁巴人中,<b>桑戈权杖</b>(oshe Shango)是一根舞杖,顶部是一位手持双刃斧的女子,用来纪念桑戈,这位雷电的奥里沙(神)和被神化的奥约国王。</p>
      <p>图中:廷巴克图的清真寺和手稿(<span style="color:var(--red)">红色</span>,随伊斯兰教而来的学问)、一位格里奥和听众以及一根桑戈权杖(<span style="color:var(--blue)">蓝色</span>,此前就已存在的东西),还有这两股交织成一股的线。</p>`,
    // Leo Africanus: The History and Description of Africa, ed. R. Brown (Hakluyt Society, 1896), vol. 3, pp. 824–825, both sentences checked against the scan's text; source: https://archive.org/download/no94v3works01hakluoft/no94v3works01hakluoft_djvu.txt
    cam: { target: [ST.learn + 1.6, 0.6, 0.2], az: 0, el: 34, dist: 29 }, lit: 'timbuktu', look: {}, scene: 'learn',
    fig: "廷巴克图、格里奥与交织的线",
  },
  {
    kicker: '1.8', title: "南部和东部非洲的文化与贸易", sub: "大津巴布韦与斯瓦希里海岸",
    body: `
      <p class="lede">公元第二个千年里,来自南部非洲内陆的黄金和印度洋贸易,在津巴布韦高原上造就了一座石头都城,在海岸上造就了一串富庶的城邦。</p>
      <p><b>大津巴布韦。</b>津巴布韦王国及其都城大津巴布韦,兴盛于十二至十五世纪。其绍纳人靠黄金、象牙和牛致富,王国与斯瓦希里海岸的贸易相连。它最著名的是<b>石头建筑</b>:用花岗岩石块不用灰浆砌成的墙,既提供防御,又使这座城市成为长途贸易的枢纽。<b>大围场</b>外墙周长约 ${M.ZIMB.wall} m,最高达 ${M.ZIMB.h} m,是宗教和行政活动的场所;其<b>锥形塔</b>高约 ${M.ZIMB.tower} m,可能象征谷仓。这些遗迹至今仍是绍纳国王的显赫、自主和农业成就的象征,并为现代国家津巴布韦提供了名字。</p>
      <p><b>斯瓦希里海岸</b>(来自阿拉伯语 <i>${M.SWA.name}</i>,“海岸”)从索马里延伸到莫桑比克。它的城邦,包括摩加迪沙、马林迪、蒙巴萨、桑给巴尔、基尔瓦和索法拉,把非洲内陆与阿拉伯、波斯、印度和中国的商人联系起来。船只借助<b>季风</b>航行:乘${M.MONSOON.out}去非洲,乘${M.MONSOON.home}返航。黄金、象牙和铜运出去;棉布、珠子和中国瓷器运进来。十一至十五世纪,这些城邦因共同的语言<b>斯瓦希里语</b>(一种含有大量阿拉伯语词汇的班图通用语)和共同的宗教伊斯兰教而联合起来。</p>
      <blockquote>“The inhabitants are pious, honourable, and upright, and they have well-built wooden mosques.”<br>— 伊本·白图泰谈蒙巴萨,1331(吉布译,1929)</blockquote>
      <p><b>衰落。</b>贸易城邦的实力吸引了葡萄牙人。瓦斯科·达伽马于 ${M.SWA.gama} 年到达马林迪后,葡萄牙舰队在 ${M.SWA.kilwaSacked} 年洗劫了基尔瓦和蒙巴萨,并建立堡垒和定居点以控制印度洋贸易;蒙巴萨的耶稣堡于 ${M.SWA.fortJesus} 年接着建成。</p>
      <p>图中:津巴布韦王国(<span style="color:var(--red)">红色</span>)及其大围场,运往索法拉和基尔瓦的黄金,以及斯瓦希里城邦(<span style="color:var(--blue)">蓝色</span>),它们的单桅帆船随季风驶往阿拉伯和印度,再满载而归。</p>`,
    // Ibn Battuta on Mombasa: Gibb 1929, pp. 112–113, via https://sourcebooks.fordham.edu/source/1354-ibnbattuta.asp
    cam: { target: camAt('ind', 52, -1), az: 0, el: 62, dist: 70 }, lit: 'zimbabwe', look: {}, scene: 'swahili',
    fig: "大津巴布韦与斯瓦希里海岸",
  },
  {
    kicker: '1.9–1.10', title: "刚果王国;亲属关系与领导", sub: "刚果的天主教、伊迪亚王后与恩津加女王",
    body: `
      <p class="lede">在中西非,刚果王国按自己的方式选择了基督教,而它与葡萄牙的联盟,把它卷入了它无法控制的大西洋奴隶贸易。</p>
      <p><b>皈依。</b>${K.baptism} 年,${K.joao}国王和他的儿子${K.afonso}自愿让刚果皈依罗马天主教。皈依加强了与葡萄牙的贸易(${K.goods.join(', ')})和刚果的财富。因为贵族是自愿皈依的,教会也不与外国占领相联系,基督教得到了大众的接受,并发展出独特的<b>非洲天主教</b>,把基督教元素与当地艺术和文化结合起来,如刚果的黄铜十字架。</p>
      <p><b>奴隶贸易。</b>作为军事援助的交换,葡萄牙国王要求获得奴隶贸易的通道。刚果的贵族参与其中,但无法限制被卖掉的俘虏数量。${K.letter} 年,阿丰索一世致信葡萄牙的若昂三世,抱怨葡萄牙商人在抓捕自由人,甚至贵族和国王自己的亲属,王国正在被掏空;他请葡萄牙派来牧师和教师,而不是商人。(这封信以葡萄牙语留存;这里是概述。)中西非成为整个跨大西洋贸易史上被奴役者最多的来源地。</p>
      <p><b>前往北美。</b>直接被带到后来成为美国的地方的被奴役非洲人中,约四分之一来自中西非,其中许多人在抵达之前就已是基督徒。在刚果,孩子常以圣徒或出生那天是星期几来命名。所以早期非裔美国人的基督教名字(胡安、若昂、约翰)也可能有非洲的来源,这表明亲属和血统的观念是如何跨越大西洋的。</p>
      <p><b>亲属关系与女性的权力。</b>许多西非和中非社会由通过扩大的亲属关系联结的家族群体构成,亲属关系常常是政治联盟的基础。女性担任精神领袖、政治顾问、市场商人、教育者和农民。</p>
      <table class="data">
        <tr><th></th><th>贝宁的伊迪亚王后</th><th>恩东戈和马塔姆巴的恩津加女王</th></tr>
        <tr><td>时间</td><td>1400 年代末–1500 年代初</td><td>${N.queen}–${N.died} 年在位</td></tr>
        <tr><td>角色</td><td>第一位 <i>iyoba</i>(王太后),儿子奥巴${M.IDIA.oba}的政治顾问</td><td>恩东戈女王,后来(自 ${N.matamba} 年起)是马塔姆巴女王,位于今天的安哥拉</td></tr>
        <tr><td>战争中</td><td>率领军队;贝宁的胜利依靠精神力量和医药知识</td><td>领导了 ${N.war} 年针对葡萄牙的游击战以保住自己的王国;通过贩卖俘虏获取财富和影响力;庇护逃离葡萄牙奴役的人,这些人加入了她的军队</td></tr>
        <tr><td>遗产</td><td>她的 16 世纪象牙吊坠面具成为 ${M.IDIA.festac} 年 FESTAC(第二届世界黑人艺术与文化节)的标志</td><td>整个离散社群中政治和军事才能的象征;她之后,女性在马塔姆巴统治了近 ${N.after} 年</td></tr>
      </table>
      <p>恩津加掌权之时,恰好是在葡萄牙的战争中被俘的恩东戈人,成为 ${N.virginia} 年在弗吉尼亚被带到英国殖民地的第一批大规模被奴役非洲人。</p>
      <p>图中是从 ${M.KO.y0} 年到 ${M.KO.y1} 年:非洲王国用<span style="color:var(--red)">红色</span>,${K.baptism} 年姆班扎刚果升起一个十字架,伊迪亚王后在贝宁,恩津加女王在恩东戈、后来在马塔姆巴;葡萄牙的安哥拉殖民地(<span style="color:var(--blue)">蓝色</span>)从罗安达(${M.ANGOLA.luanda} 年)起扩展,船只从姆平达和罗安达运出俘虏。各王国的轮廓为大致范围。</p>`,
    cam: { target: camAt('af', 12, -1), az: 0, el: 60, dist: 30 }, lit: 'kongo', look: { kongo: 1 }, scene: 'kongo',
    fig: "刚果、贝宁和恩东戈",
  },
  {
    kicker: '1.11', title: "全球非洲人", sub: "伊比利亚半岛和大西洋岛屿上的非洲人",
    body: `
      <p class="lede">在跨大西洋奴隶贸易达到顶峰之前,非洲人和欧洲人就已为贸易、外交、学习和信仰前往对方的土地,葡萄牙还建立了第一批由被奴役的非洲人劳作的种植园经济。</p>
      <p><b>贸易。</b>十五世纪晚期,西非王国与葡萄牙之间在黄金、货物和被奴役者上的贸易稳步增长,绕过了跨撒哈拉商路。葡萄牙在海岸上建造堡垒:阿尔金(${M.POSTS[1].y} 年)和圣若热达米纳,即埃尔米纳(${M.POSTS[3].y} 年)。非洲王国靠买卖俘虏变得更富更强;奴隶贸易是等级制西非社会的常见特征,不过那里的奴隶制通常不同于在美洲发展起来的世袭的、种族化的动产奴隶制。</p>
      <p><b>欧洲的非洲人。</b>贸易使更多欧洲人来到西非,也使更多撒哈拉以南的非洲人来到伊比利亚的港口城市,如<b>里斯本</b>和<b>塞维利亚</b>。非洲的精英、大使和统治者的子女,因外交、教育和宗教使命前往地中海城市。这些城市里自由的和被奴役的非洲人做家仆、船夫、卫兵、艺人和小贩,有些人成为骑士。画作<b>《Chafariz d’El-Rey》</b>(国王喷泉,${ib("喷泉")}–1580)展示了里斯本的人群:${M.IB_PEOPLE[0].name},${M.IB_PEOPLE[0].what.replace(/, shown.*$/, '')},骑马穿过其中。按 CED 的数字,1500 年代非洲人占里斯本人口的 ${pct(M.LISBON_SHARE.ced)};其他历史学家估计接近 ${pct(M.LISBON_SHARE.low)}。在西班牙,${M.IB_PEOPLE[1].name},${M.IB_PEOPLE[1].what}。</p>
      <p><b>美洲的模板。</b>十五世纪中叶,葡萄牙殖民了无人居住的大西洋岛屿<b>佛得角</b>(${M.POSTS[2].y} 年),后来又殖民了<b>圣多美</b>(${M.POSTS[4].y} 年),并建立了由被奴役的非洲人劳作的棉花、靛蓝和糖种植园。到 1500 年,约有 ${M.REMOVED_1500.toLocaleString('en-US')} 名被奴役的非洲人从大陆被带到这些岛屿和欧洲。这些岛上的种植园成为美洲奴隶劳动经济的模板。</p>
      <p>图中是从 ${M.IB.y0} 年到 ${M.IB.y1} 年:葡萄牙(<span style="color:var(--blue)">蓝色</span>)沿海岸推进,它的堡垒和岛屿殖民地按建立的顺序升起,一艘轻快帆船往返于里斯本和埃尔米纳之间。在里斯本的码头上,被带到那里的非洲人(<span style="color:var(--red)">红色</span>)与这座城市的人聚在一起,每个小人代表到 1500 年从非洲被带走的 5,000 人(示意性的数字)。</p>`,
    cam: { target: camAt('eu', -6, 22), az: 0, el: 62, dist: 50 }, lit: 'quay', look: {}, scene: 'iberia',
    fig: "葡萄牙、岛屿与里斯本",
  },
];

const zf = k => s => { const z = M.ZONES.find(x => x.key === k); return [['zone', z.name], ['life', z.life]]; };
const empFacts = k => s => { const e = E(k), y = M.sudYear(s.c); return [['flourished', `约 ${yt(e.d0)}–${e.d1}`], ['capital', e.capital], ["所示年份", `${Math.round(y)}`]]; };
const koFacts = s => { const y = M.koYear(s.c), e = M.koEventAt(y); return [['year', `${Math.round(y)}`], ['latest', e ? `${e.y}: ${e.text}` : '—']]; };

export const PLATES = {
  med: { text: "地中海气候带:非洲最北的海岸和最南的好望角,冬季温和多雨,夏季干燥。示意图。", facts: zf('med') },
  forest: { text: "热带雨林:刚果盆地和几内亚海岸。人们种植可乐果树和山药,并把黄金向北运到热带草原。示意图。", facts: zf('forest') },
  sahel: { text: "半干旱地区:撒哈拉南缘的萨赫勒、非洲之角和卡拉哈里。这里的牧民用牲畜做贸易。示意图。", facts: zf('sahel') },
  savanna: { text: "热带草原:位于沙漠与森林之间、尼日尔河等河流沿岸的肥沃土地,适合种谷物和养牛。人口中心在这里和萨赫勒兴起。示意图。", facts: zf('savanna') },
  rivers: { text: "CED 中的五条大河:尼罗河、尼日尔河、刚果河、赞比西河和奥兰治河,它们在大陆各地区之间运送人和货物。", facts: () => M.RIVERS.map(r => [r.name, `约${r.km.toLocaleString('en-US')}公里`]) },
  bantu: { text: "说班图语的人群,约在公元前 1500 年到公元 500 年之间,从今天尼日利亚和喀麦隆的交界地带向外扩散。年代和区域为大致范围。", facts: s => [['year', yt(M.bantuYear(s.c))], ["今天的语言", M.BANTU_TODAY.join(', ')]] },
  others: { text: "其他语系的地区:北非和非洲之角的亚非语系、萨赫勒和尼罗河谷部分地区的尼罗-撒哈拉语系、西南部的科伊桑语系,以及西非的其他尼日尔-刚果语系语言。", facts: () => [["非洲的语言", M.BANTU.africaLangs]] },
  streams: { text: "教科书说法中的两股人流:向西再向南穿过雨林;向东绕过雨林到大湖地区,再向南。", facts: s => [['year', yt(M.bantuYear(s.c))], ['carried', M.BANTU_TECH.join(', ')]] },
  ghana: { text: "加纳位于今天的毛里塔尼亚和马里,靠对黄金和盐贸易征税致富。这里的轮廓为大致范围。", facts: empFacts('ghana') },
  mali: { text: "马里在曼萨·穆萨治下的鼎盛时期:从大西洋到尼日尔河湾以远,有廷巴克图和加奥。这里的轮廓为大致范围。", facts: empFacts('mali') },
  songhai: { text: "桑海从加奥统治:苏丹诸帝国中最后也是最大的一个,直到通迪比之战(1591)。这里的轮廓为大致范围。", facts: empFacts('songhai') },
  towns: { text: "萨赫勒和撒哈拉的城镇:都城、尼日尔河的河港,以及塔哈扎的盐矿。", facts: () => M.TOWNS.map(t => [t.name, t.what]) },
  caravans: { text: "骆驼商队几周就能穿越撒哈拉:盐和货物向南,黄金向北。", facts: () => [['south', M.GOODS.south.join(', ')], ['north', M.GOODS.north.join(', ')]] },
  hajj: { text: `曼萨·穆萨于 ${M.MUSA.hajj} 年前往麦加朝圣,带着大商队和大量黄金;在开罗,这使马里的名声传遍整个地中海。`, facts: () => [['year', `${M.MUSA.hajj}`], ["途经", "瓦拉塔、图瓦特、开罗"], ["加泰罗尼亚地图集", `${M.CATALAN.y}`]] },
  kongo: { text: "刚果王国,位于刚果河河口以南,都城是姆班扎刚果。这里的轮廓为大致范围。", facts: koFacts },
  ndongo: { text: "恩东戈,位于宽扎河畔,是恩戈拉的王国;恩津加自 1624 年起统治它,被葡萄牙赶向东方后,自 1631 年起统治马塔姆巴。轮廓为大致范围。", facts: koFacts },
  benin: { text: "贝宁王国(位于今天的尼日利亚,不是现代的贝宁共和国),由奥巴从贝宁城统治。", facts: () => [['iyoba', "伊迪亚王后,第一位"], ["奥巴", M.IDIA.oba]] },
  angola: { text: "葡萄牙的安哥拉殖民地,从罗安达(1576)沿宽扎河而上,建立在与恩东戈的战争和奴隶贸易之上。", facts: koFacts },
  cross: { text: "刚果的天主教:1491 年由恩津加·阿·恩库乌国王和他的儿子采纳;刚果制造的十字架融合了基督教和刚果的形式。", facts: () => [['baptism', `${K.baptism}`], ["阿丰索一世", K.afonsoReign]] },
  idia: { text: "伊迪亚王后,贝宁的第一位 iyoba(王太后):儿子奥巴·埃西吉的顾问,她率领军队,并在战争中运用精神力量和医药知识。", facts: () => [['war', `伊达战争,${M.IDIA.war} 年`], ['FESTAC', `${M.IDIA.festac}`]] },
  njinga: { text: "恩东戈和马塔姆巴的恩津加女王:外交家、将军,也是在位近四十年的女王;她与葡萄牙作战约 30 年。", facts: () => [['queen', `${N.queen}–${N.died}`], ["马塔姆巴", `from ${N.matamba}`], ["与葡萄牙议和", `${N.treaty}`]] },
  slaveships: { text: "船只从刚果河口的姆平达,后来从罗安达,把俘虏运过大西洋。中西非是整个贸易中最大的来源地。", facts: () => [["前往美国", "约四分之一来自中西非"]] },
  anctime: { text: "非洲的古代社会在一条时间轴上,公元前 3200 年到公元 1000 年。时间跨度为大致范围。", facts: s => { const y = M.ancYear(s.c), e = M.ancEventAt(y); return [['year', yt(y)], ['latest', e ? e.text : '—']]; } },
  meroe: { text: "麦罗埃,后来库施的都城:王室金字塔比埃及的更陡也更小,每座都带一间祭祀小堂;是炼铁中心,有自己的文字。", facts: () => [['pyramids', `about ${M.MEROE.pyramids}`], ['script', M.MEROE.script]] },
  nok: { text: "一尊诺克陶俑头像:写实,发型精致,眼睛穿孔。诺克是西非最早的冶铁社会之一。", facts: () => [['dated', "约公元前 900 年–公元 200 年"], ['iron', "约公元前 500 年起"]] },
  aksum: { text: "阿克苏姆的花岗岩石碑,被雕成有假门假窗的多层建筑,标示王室陵墓。", facts: () => [["阿克苏姆方尖碑", `约 ${M.AKSUM.stela} m`], ["大石碑(已倒)", `约 ${M.AKSUM.greatStela} m`]] },
  coin: { text: "埃扎纳王的一枚钱币。阿克苏姆铸造自己的钱币;埃扎纳皈依之后,钱币上有了十字架。", facts: () => [["钱币始于", "公元 200 年代末"], ["埃扎纳皈依", `about ${M.AKSUM.ezana}`]] },
  timbuktu: { text: "廷巴克图的一座清真寺,用泥砖建成,墙上插着棕榈木桩(torons)以便重新抹灰时搭脚手架。金加雷贝尔和桑科雷既是清真寺,也是学校。", facts: () => [["金加雷贝尔", `约 ${M.LEARN.djinguereber} 年始建`], ["利奥·阿非利加努斯", "1500 年代初访问"]] },
  books: { text: "手稿:法律、神学、天文、数学和医学的书籍在廷巴克图被购买、抄写和讲授;许多保存在家族图书馆中。", facts: () => [['traded', "比其他任何商品都值钱(利奥·阿非利加努斯)"]] },
  griot: { text: "一位带着科拉琴的格里奥:历史学家、说书人和音乐家,有女性也有男性,保存着一个社群的历史、出生、死亡和婚姻。", facts: () => [['epic', "松迪亚塔,马里的建国者"], ['instrument', "科拉琴,一种竖琴琵琶"]] },
  wand: { text: "一根桑戈权杖(oshe Shango),约鲁巴人的舞杖:一个手柄,一位女子,她头上是桑戈的双刃斧,桑戈是雷电的奥里沙,也是被神化的奥约国王。", facts: () => [['people', "约鲁巴(尼日利亚)"], ['orisha', "桑戈"]] },
  braid: { text: "宗教融合:伊斯兰教和基督教在非洲与本土宇宙观融合,而融合的信仰又被带到美洲。", facts: () => [["来自基督教社会", pct(M.FAITH.christian)], ["来自穆斯林社会", pct(M.FAITH.muslim)], ["在美洲", M.SYNC.join(', ')]] },
  zimbabwe: { text: "津巴布韦王国位于它的高原上,在赞比西河和林波波河之间。这里的轮廓为大致范围。", facts: () => [['flourished', `${M.ZIMB.from}–${M.ZIMB.to}`], ['people', "绍纳"], ['wealth', "黄金、象牙、牛"]] },
  enclosure: { text: "大围场:一个干砌石墙围成的椭圆,中间有一条窄窄的内通道和锥形塔,用于宗教和行政生活。", facts: () => [["外墙", `周长约 ${M.ZIMB.wall} m,最高 ${M.ZIMB.h} m`], ['tower', `约 ${M.ZIMB.tower} m`], ['population', M.ZIMB.pop]] },
  swahili: { text: "斯瓦希里城邦:从摩加迪沙到索法拉的穆斯林、说斯瓦希里语的港口,彼此独立。", facts: () => [['language', "斯瓦希里语(班图语)"], ['religion', "伊斯兰教"], ["被葡萄牙洗劫", `${M.SWA.kilwaSacked}`]] },
  ports: { text: "印度洋贸易的另一边海岸:亚丁、霍尔木兹、坎贝和卡利卡特,以及它们之外的中国。", facts: () => M.PORTS.map(p => [p.name, `北纬 ${p.lat.toFixed(1)}°`]) },
  dhows: { text: "单桅帆船(用缝合木板造的帆船)随季风航行:乘东北季风去非洲,乘西南季风返航。", facts: s => [['now', M.frac(s.c / (M.RUN / 2)) < 0.5 ? "驶往非洲" : "驶回家乡"], ['out', M.SWA_GOODS.out.join(', ')], ['in', M.SWA_GOODS.in.join(', ')]] },
  gold: { text: "来自津巴布韦高原的黄金,运到索法拉,再沿海岸运到基尔瓦,基尔瓦因控制这项贸易而致富。", facts: () => [['route', "大津巴布韦 – 索法拉 – 基尔瓦"]] },
  portugal: { text: "葡萄牙,自 1440 年代起主导与西非的大西洋贸易。", facts: s => { const y = M.ibYear(s.c), e = M.ibEventAt(y); return [['year', `${Math.round(y)}`], ['latest', e ? e.text : '—']]; } },
  spain: { text: "卡斯蒂利亚和阿拉贡:塞维利亚和里斯本一样,有大量非洲人口,有被奴役的也有自由的。", facts: () => [['port', "塞维利亚"]] },
  voyage: { text: "葡萄牙沿西非海岸南下的航行,从阿尔金到几内亚湾和圣多美。", facts: s => [['year', `${Math.round(M.ibYear(s.c))}`]] },
  posts: { text: "葡萄牙的堡垒和岛屿殖民地。无人居住的佛得角和圣多美岛上,建起了由被奴役的非洲人劳作的种植园。", facts: () => M.POSTS.filter(p => !p.pt).map(p => [p.name, `${p.y}`]) },
  shuttle: { text: "里斯本和埃尔米纳之间的航线:黄金和俘虏向北;布匹、金属制品和马匹向南。", facts: () => [["埃尔米纳", `${M.POSTS[3].y}`]] },
  quay: { text: "里斯本的非洲人:仆人、船夫、卫兵、小贩、艺人和少数骑士,有被奴役的也有自由的。后排统计到 1500 年为止从非洲被带走的人,每个小人代表 5,000 人(示意)。", facts: s => [["到 1500 年被带走的人", `about ${M.REMOVED_1500.toLocaleString('en-US')}`], ["占里斯本人口的比例", `${pct(M.LISBON_SHARE.low)}–${pct(M.LISBON_SHARE.ced)}(估计)`], ['year', `${Math.round(M.ibYear(s.c))}`]] },
};
