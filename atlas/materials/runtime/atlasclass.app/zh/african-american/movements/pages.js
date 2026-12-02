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
    kicker: '4.1–4.2', title: "Négritude、Negrismo 与散居海外黑人的团结", sub: "黑人自由运动走向世界",
    body: `
      <p class="lede">在第二次世界大战前后的几十年里,大西洋两岸的非洲裔作家、艺术家和活动家提出:国内的种族主义和海外的殖民主义是同一个体系,非洲侨民应当团结起来共同反抗。</p>
      <p><b>Négritude</b>(法语,意为“黑人性”)是 1930 年代到 1950 年代的一场政治、文化和文学运动,由来自加勒比地区和非洲的法语作家在巴黎发起,其中有马提尼克的<b>艾梅·塞泽尔</b>(Aimé Césaire)和塞内加尔的<b>利奥波德·桑戈尔</b>(Léopold Senghor)。他们抗议殖民主义,也抗议殖民地人民被迫同化于欧洲文化的压力。与此同时,说西班牙语的加勒比地区兴起了 <b>Negrismo</b>,颂扬非洲对拉丁美洲音乐、民间传说、文学和艺术的贡献;古巴诗人<b>尼古拉斯·纪廉</b>(Nicolás Guillén)和古巴黑人画家<b>威尔弗雷多·林</b>(Wifredo Lam)是其中最知名的人物,林的作品 <i>The Jungle</i>(1943)把西非和中非面具般的面孔放进了甘蔗田里。</p>
      <p>这两场运动都借鉴了哈莱姆文艺复兴中的<b>新黑人</b>运动,三者相互呼应。巴黎是一个枢纽,非裔美国表演者、退伍军人和作家在这里遇见非洲人和加勒比人;<b>兰斯顿·休斯</b>(Langston Hughes)翻译法语和西班牙语诗人的作品,把这些运动联系了起来。<b>Loïs Mailou Jones</b> 在巴黎画下了 <i>Les Fétiches</i>(1938):五个来自不同非洲社群的面具,表达了祖先传统中的力量与庇护。这些运动有共同的文化自豪感和政治解放的目标,但对黑人身份以及与非洲的关系,想象并不总是一样。</p>
      <p>在 <i>Discourse on Colonialism</i>(${M.DISCOURSE})中,塞泽尔驳斥殖民主义使被殖民者“开化”的说法;他和其他人指出,种族意识形态为殖民剥削、暴力和强迫劳动辩护。非裔美国人如 NAACP 机关刊物 <i>The Crisis</i> 的文学编辑<b>杰西·雷德蒙·福塞特</b>(Jessie Redmon Fauset),谴责种族主义和殖民主义是对非洲裔人民进行非人化的两种相连方式。</p>
      <p><b>黑人自由运动</b>(1940 年代中期到 1970 年代)既包括终结《吉姆·克罗法》的<b>民权运动</b>,也包括提升黑人意识和自豪感的<b>黑人权力运动</b>。它是跨国的。<b>加纳</b>于 ${M.GHANA} 年从英国手中赢得独立时,小马丁·路德·金、马尔科姆·X、玛雅·安杰卢、保利·默里,以及现代泛非主义之父 W.E.B. 杜波依斯都前往访问。独立庆典上,金对副总统理查德·尼克松说,请来亚拉巴马看看,“where we are seeking the same kind of freedom the Gold Coast is celebrating.” 1960 年,乔·路易斯随一个黑人代表团前往哈瓦那,向躲避《吉姆·克罗法》的非裔美国游客推介古巴;1963 年,安杰卢、朱利安·梅菲尔德等人在美国驻阿克拉大使馆外请愿,声援华盛顿大游行并反对种族隔离。<b>${M.YEAR_OF_AFRICA}</b> 是“非洲之年”:有 ${M.yearOfAfrica().length} 个非洲国家宣布独立。</p>
      <p>图中展示 ${M.WORLD.from} 到 ${M.WORLD.to} 年:${red('red')}随着非洲和加勒比国家摆脱欧洲统治而扩展;${blue('blue')}是美国;灰色是早已自由的黑人国家(海地、利比里亚、埃塞俄比亚)。弧线连接侨民社群的各个中心,作家和活动家在其间往来。</p>
      <table class="data">
        <tr><th>主题</th><th></th></tr>
        <tr><td>4.1–4.2</td><td>Négritude 与 Negrismo;反殖民主义与黑人政治思想</td></tr>
        <tr><td>4.3</td><td>第二次世界大战:双 V 运动与《退伍军人安置法》</td></tr>
        <tr><td>4.4–4.5</td><td>种族隔离,布朗诉教育委员会案;红线划分</td></tr>
        <tr><td>4.6–4.8</td><td>民权组织;女性的领导;艺术与自由</td></tr>
        <tr><td>4.9–4.14</td><td>黑人权力、黑人艺术、黑豹党、黑就是美;黑人女性主义</td></tr>
        <tr><td>4.15–4.21</td><td>财富与代表性;多样性;音乐、银幕、体育;科学;非洲未来主义</td></tr>
      </table>
      <p>第 4 单元约占 AP 考试的 20–25%。</p>`,
    cam: { target: [ST.world - 0.5, 0, 0.8], az: 0, el: 66, dist: 78 }, lit: 'independence', look: {}, scene: 'world',
    fig: "去殖民化与散居海外的黑人,1930–1990",
  },
  {
    kicker: '4.3', title: "双 V 运动与《退伍军人安置法》", sub: "海外的胜利,国内的胜利",
    body: `
      <p class="lede">美国参加第二次世界大战时,军队仍然实行种族隔离,但仍有 两百多万非裔美国人登记服兵役或入伍,在各个军种服役。</p>
      <p><b>塔斯基吉飞行员</b>在亚拉巴马州塔斯基吉受训,是美国军队中的第一批非裔飞行员;他们为陆军航空队在北非和欧洲作战,因战机的标记被称为“红尾”。玛丽·麦克劳德·贝休恩和埃莉诺·罗斯福为黑人女性争取在陆军妇女队中的位置;<b>第 6888 中央邮政处营</b>由查里蒂·亚当斯少校率领的 ${M.WAR.bn6888} 名女兵组成,负责分拣积压的、寄给美国驻欧洲部队的邮件。</p>
      <p><b>双 V 运动。</b>${M.WAR.letter} 年,威奇托一名餐厅工人詹姆斯·G·汤普森给当时一份重要的黑人报纸<i>匹兹堡信使报</i>写信,题为“Should I Sacrifice to Live ‘Half-American’?”。他提出<b>双重胜利</b>:既战胜海外的法西斯主义,也战胜国内的《吉姆·克罗法》。<i>信使报</i>把它变成一场全国性运动,版面上印着双 V 标志,还有徽章和海报。黑人退伍军人回国后为反对种族隔离而斗争,有些人因穿军装而遭到袭击。</p>
      <p><b>《退伍军人安置法》</b>(${M.WAR.giBill})在文字上不分种族:所有退伍军人,包括 ${M.WAR.veterans} 百万黑人退伍军人,都能得到大学学费、低息住房抵押贷款和创业贷款。但它由各州机构、大学和银行在地方上执行,而这些都受《吉姆·克罗法》约束。许多黑人退伍军人得到的福利更少,甚至一无所得:拒绝办理、恐吓、名额太少的种族隔离大学,以及更高的不名誉退伍率,都起了作用。${M.LOANS.year} 年,在密西西比州 ${M.LOANS.cities} 个城市中,退伍军人管理局担保的 ${n(M.LOANS.total)} 笔住房、商业和农场贷款里,只有 <b>${M.LOANS.black}</b> 笔给了黑人退伍军人(<i>Ebony</i> 杂志的一项调查,历史学家艾拉·卡茨纳尔森引用)。这项战后造就了白人中产阶级的法案,拉大了种族之间的财富差距。</p>
      <p>图中为每一笔贷款放下一个方块;${red("两个红色方块")}单独分开。旁边是双 V,${blue('blue')}代表海外的胜利,${red('red')}代表国内的胜利,一架红尾教练机在头顶盘旋。</p>`,
    cam: { target: [ST.war + 0.1, 2.7, 0], az: 0, el: 10, dist: 36 }, lit: 'black', look: {}, scene: 'war',
    fig: "密西西比州的退伍军人管理局贷款,1947 年",
  },
  {
    kicker: '4.4', title: "种族隔离与民权运动的起源", sub: "从“隔离但平等”到布朗案",
    body: `
      <p class="lede">Through the mid-twentieth century African Americans in the South and the North faced discrimination, violence and segregation in schools, housing, transportation and voting. The Civil Rights movement grew from the need to end segregation and to win federal protection for the rights promised by the Reconstruction Amendments and the Civil Rights Act of 1875.</p>
      <p>In <b>Plessy v. Ferguson</b> (${M.PLESSY}) the Supreme Court had upheld state segregation laws as long as facilities were “separate but equal.” They were never equal. The NAACP’s lawyers, led by Charles Hamilton Houston and then <b>Thurgood Marshall</b>, attacked the doctrine case by case, first in graduate and law schools (<i>Gaines</i>, ${law("盖恩斯案")}; <i>Sweatt v. Painter</i>, ${law("Sweatt v. Painter")}), then in public schools. Five cases from Kansas, South Carolina, Virginia, Delaware and the District of Columbia were decided together as <b>Brown v. Board of Education</b>.</p>
      <p>On 17 May ${M.BROWN_Y} a unanimous Court held that state-sanctioned school segregation violated the Fourteenth Amendment’s equal protection clause: “Separate educational facilities are inherently unequal.” It cited social science, including the <b>doll test</b> of the psychologists <b>Mamie and Kenneth Clark</b>, in which many Black children preferred a white doll to a Black one: evidence of segregation’s harm to children’s self-esteem. Gordon Parks photographed the test in Harlem in ${law("娃娃实验")}.</p>
      <!-- Brown v. Board of Education, 347 U.S. 483 (1954), opinion of the Court (public domain): https://www.archives.gov/milestone-documents/brown-v-board-of-education -->
      <p><b>Resistance.</b> Integration came slowly and against fierce opposition. In ${law("《南方宣言》")} 101 Southern members of Congress signed the Southern Manifesto against the decision. Some states cut funds to integrated schools while supporting white ones; some white families moved to suburbs or private academies; police were sometimes used to block integration, and Prince Edward County, Virginia, closed its public schools from ${law("学校关闭")} to 1964 rather than integrate. Many Black teachers in the South lost their jobs as schools merged. <b>De facto segregation</b>, by neighborhood rather than law, persisted.</p>
      <p>Students carried the decision into the schools: the <b>Little Rock Nine</b> at Central High School (${law('Little Rock Nine')}), escorted by federal troops after Arkansas’s governor called out the National Guard to keep them out; six-year-old <b>Ruby Bridges</b> in New Orleans (${law("鲁比·布里奇斯")}); James Meredith at the University of Mississippi (1962).</p>
      <p>The figure is the strip from ${M.BROWN.from} to ${M.BROWN.to}: ${red('red')} pins above it mark the fight against segregation, ${blue('blue')} pins below it segregation and resistance to integration. Behind it, from 1957, nine students walk from one school to the other.</p>`,
    cam: { target: [ST.brown, 1.0, -1.2], az: 0, el: 16, dist: 50 }, lit: 'timeline', look: {}, scene: 'brown',
    fig: "从普莱西案到《民权法案》",
  },
  {
    kicker: '4.5', title: "红线划分与住房歧视", sub: "哪里能积累财富,哪里不能",
    body: `
      <p class="lede">对大多数美国家庭来说,住房是传给下一代的主要财富。整个二十世纪,非裔美国人被挡在房价上涨的地区之外,由此拉开的差距至今仍影响着黑人的财富。</p>
      <p>在 ${M.HOLC.maps} 之间,联邦<b>房主贷款公司</b>(HOLC)为 200 多个城市的社区按放贷风险评级。A 级标为绿色(“最佳”),B 级为蓝色(“仍然理想”),C 级为黄色(“肯定衰落”),D 级为红色(“危险”)。评估员常常因为黑人居民住在某处就把那里标成红色;1937 年的费城与卡姆登地图就是 CED 展示的一例。<b>联邦住房管理局</b>的《<i>Underwriting Manual</i>》(${M.HOLC.fhaManual})倾向于种族限制性契约和种族隔离的社区。<b>红线划分</b>,即以“危险”风险为借口,拒绝向某一地区的黑人和其他有色人种发放抵押贷款,在二十世纪中叶达到顶峰。</p>
      <p>影响不断叠加。没有贷款,红线区的房子无法按公平条件买卖或修缮,价值停滞不前。黑人社区往往公共交通、清洁的水和空气、公园、健康食品和医疗服务都更少,加深了种族之间的健康差距。公共交通缺位时,非裔美国人经营<b>吉特尼</b>(像出租车一样运营的小巴),并创办自己的公交公司。搬进资源充足的白人社区的黑人家庭,有时会遭到暴徒围攻。</p>
      <p>NAACP 在法庭和国会中与住房歧视斗争,${M.HOLC.fairHousing} 年的<b>《公平住房法》</b>禁止在住房买卖和租赁中的歧视。洛林·汉斯贝里的剧作<b>《阳光下的葡萄干》</b>(${M.HOLC.raisin}),剧名取自兰斯顿·休斯的诗《Harlem》,讲的是芝加哥一户黑人家庭在白人社区买了房子,被人出钱劝他们不要搬进去。</p>
      <p>图中是一座示意性的城市,按 HOLC 的方式评级:边缘有 ${blue('blue')} 个 A 级和 B 级街区,灰色是 C 级,河流和铁路旁的老城区有 ${red('red')} 个 D 级街区。抵押贷款只落在蓝色街区上,也只有它们的价值在增长。</p>`,
    cam: { target: [ST.city, 0.4, 0.3], az: 22, el: 42, dist: 30 }, lit: 'gradeD', look: {}, scene: 'city',
    fig: "按放贷风险评级的城市",
  },
  {
    kicker: '4.6', title: "主要的民权组织", sub: "四大组织,与非暴力直接行动",
    body: `
      <p class="lede">民权运动把背景和观点各异的非裔美国人团结在同一个目标之下:终结种族歧视与不平等。四个全国性组织,即“四大组织”,通过地方分会领导运动,把一场全国运动变成成千上万场地方行动。</p>
      <table class="data">
        <tr><th>组织</th><th>成立时间</th><th>以何闻名</th></tr>
        <tr><td>全国有色人种协进会(NAACP)</td><td>${org('naacp').y}</td><td>${org('naacp').how};分会书记罗莎·帕克斯帮助发起了蒙哥马利公交抵制运动(1955)</td></tr>
        <tr><td>种族平等大会(CORE)</td><td>${org('core').y},芝加哥</td><td>${org('core').how}</td></tr>
        <tr><td>南方基督教领袖会议(SCLC)</td><td>${org('sclc').y}</td><td>${org('sclc').how}</td></tr>
        <tr><td>学生非暴力协调委员会(SNCC)</td><td>${org('sncc').y}</td><td>${org('sncc').how}</td></tr>
      </table>
      <p>它们共同采用<b>非暴力、直接行动、不分种族</b>的方式:游行、静坐、诉讼、经济抵制,以及利用大众媒体。在“Nonviolence and Racial Justice”(1957)中,金阐述非暴力抵抗源自基督教原则和圣雄甘地的榜样。非暴力抗议常常遭到暴力对待,这有时引发了武装自卫的回应。</p>
      <p><b>行动。</b>在<b>伯明翰儿童十字军</b>(1963)中,领导者包括孩子,因为他们不会丢掉工作或住房;电视画面里,警察放出警犬、用消防水龙冲击孩子们,震惊了美国和全世界。<b>为工作和自由向华盛顿进军</b>(1963)由 A. 菲利普·伦道夫、<b>贝亚德·拉斯廷</b>(一位公开的同性恋顾问,一些领导人曾试图把他边缘化)和由民权、宗教与劳工团体组成的联盟组织,吸引了超过 ${n(M.MARCH.crowd)} 人参加;金发表了“I Have a Dream”演讲,SNCC 的约翰·刘易斯要求保护人们免受种族暴力。<b>自由之夏</b>(1964)在密西西比州开设了 ${M.FREEDOM_SCHOOLS} 所自由学校,帮助黑人居民准备登记和投票;三名年轻活动家(一名非裔美国人和两名犹太人)遇害,激励了整个运动,也促成了密西西比自由民主党的成立。</p>
      <p><b>法律。</b><b>1964 年《民权法案》</b>终结了公共场所的法律上的种族隔离,并禁止基于种族、肤色、宗教、性别或民族出身的歧视。<b>${M.VRA} 年《选举权法案》</b>在塞尔玛游行之后通过,禁止识字测试等歧视性障碍,并派联邦审查员为选民登记。在密西西比州,黑人登记率在两年内从 ${miss.before}% 升到 ${miss.after}%。</p>
      <p>图中是从 ${M.ORGS.from} 到 ${M.ORGS.to} 年的运动:${blue('blue')}条形代表四个组织存在的年份,图钉代表各场行动,后面是南方七个州的黑人登记率,1965 年 3 月为灰色,1967 年为${red('red')}(美国民权委员会)。</p>`,
    cam: { target: [ST.orgs + 0.6, 2.2, -1.0], az: 0, el: 20, dist: 48 }, lit: 'after', look: {}, scene: 'orgs',
    fig: "四大组织与《选举权法案》",
  },
  {
    kicker: '4.7', title: "黑人女性的领导与基层组织", sub: "以群体为中心的领导,地方的力量",
    body: `
      <p class="lede">黑人女性是民权运动的核心领导者,虽然她们在运动组织内部常常遭遇性别歧视。在黑人女性活动家的悠久传统之上,埃拉·贝克和范妮·卢·哈默等领导者坚持要求运动同时面对种族歧视和性别歧视。</p>
      <p><b>埃拉·贝克</b>(Ella Baker)被称为“民权运动之母”,曾在 NAACP 和 SCLC 工作,并于 ${M.WOMEN.snccFounded} 年帮助学生创立了 SNCC。她主张基层组织和<b>以群体为中心的领导</b>(由许多地方领导者共同决策),而不是围绕某一位魅力型人物建立、以领袖为中心的组织。在谈 SNCC 成立的文章“Bigger than a Hamburger”(1960)中,她指出静坐的意义不止于午餐柜台的一个座位:它们要求非裔美国人在美国生活的每个方面都得到完全的接纳。</p>
      <p><b>范妮·卢·哈默</b>(Fannie Lou Hamer)是密西西比州的佃农,因试图登记投票而被赶出家园,后来成为 SNCC 的组织者和密西西比自由民主党的领导者;人们记得她说过,她“sick and tired of being sick and tired”。<b>多萝西·海特</b>担任全国黑人妇女委员会主席 ${M.WOMEN.heightYears} 年,并参与了华盛顿大游行的工作。<b>塞普蒂马·克拉克</b>创办公民学校,教成年人识字并通过选民测试。1964 年,SNCC 的女性在一份立场文件“Women in the Movement”中提出了女性在运动中的位置问题。</p>
      <p><b>南方之外。</b><b>格洛丽亚·理查森</b>在马里兰州领导剑桥非暴力行动委员会,这是南方以外第一个由女性领导的民权组织;它推动了关于住房和就业的《剑桥条约》(${M.WOMEN.cambridge})。在芝加哥,社区组织协调委员会先抗议学校种族隔离,之后又抗议住房和就业歧视。${M.WOMEN.boycott} 年 2 月 3 日,<b>${n(M.WOMEN.boycotters)}</b> 名学生(几乎占纽约市公立学校学生的一半)罢课抗议种族隔离,黑人家庭和波多黎各家庭团结一致:这是美国历史上单日规模最大的民权抗议。</p>
      <p>图中把两种领导方式并排放置:${blue('blue')}的领导者,所有信息都要经过他;和${red('red')}的地方组织者网络,信息同时沿着许多路径传递。后面是罢课的人群逐渐填满,每个小人代表 ${n(M.BOYCOTT_PER)} 名学生。</p>`,
    cam: { target: [ST.women, 0.4, -0.8], az: 0, el: 36, dist: 30 }, lit: 'group', look: {}, scene: 'women',
    fig: "以领袖为中心与以群体为中心",
  },
  {
    kicker: '4.8', title: "艺术、音乐与自由的政治", sub: "自由之歌与抗议艺术",
    body: `
      <p class="lede">黑人艺术家、诗人和音乐家让争取种族平等的斗争在美国之外也被听见,并增强了其他地方非洲裔后代的类似斗争。</p>
      <p><b>海外的诗人和表演者。</b>古巴诗人<b>尼古拉斯·纪廉</b>是 Negrismo 的重要声音,他在中央高中危机之后写了“Little Rock”(${M.SONGS.guillen}),为国外的读者把美国和拉丁美洲的反黑人种族主义联系了起来。<b>约瑟芬·贝克</b>在法国成就了自己的事业,她批评一种在海外宣扬平等、在国内却维持种族隔离的双重标准的民主。</p>
      <p><b>抗议音乐。</b>爵士贝斯手<b>查尔斯·明格斯</b>写了“Fables of Faubus”,讽刺阿肯色州州长奥瓦尔·福布斯,后者曾在 ${M.SONGS.littleRock} 年动用国民警卫队阻止学校融合。1959 年,哥伦比亚唱片公司不肯发行带歌词的版本,于是它以纯器乐形式发行;${M.SONGS.mingus} 年,明格斯录制了带歌词的“Original Faubus Fables”,用一唱一和的方式嘲讽种族隔离。</p>
      <p><b>自由之歌。</b>信仰和音乐支撑着这场运动。自由之歌改编自黑人教会中的<b>赞美诗、灵歌、福音歌曲和工会歌曲</b>,教会不但给了运动音乐,也给了运动聚会的场所。它们多由群体而不是明星来唱,在群众集会、游行、被捕和牢房里唱起:把冒着生命危险的活动家团结起来,用歌词指明方向,表达对更公正未来的希望。金称“<b>We Shall Overcome</b>”是运动的圣歌,并在 ${M.SONGS.overcome} 年的一次演讲中用它做标题;“Ain’t Gonna Let Nobody Turn Me Around”是另一首深受喜爱的歌。在 <i>Why We Can’t Wait</i>(1964)中,金把自由之歌称为运动的“soul of the movement”。</p>
      <p>图中是<b>呼应式演唱</b>(call and response),一种源自非洲音乐传统、是自由之歌根源的形式:${red('red')}的领唱者唱出一句,${blue('blue')}的合唱队回应,一起升高。后面是在路上高唱的游行者。</p>`,
    cam: { target: [ST.songs, 0.6, -1.4], az: 0, el: 30, dist: 30 }, lit: 'chorus', look: {}, scene: 'songs',
    fig: "呼应式演唱",
  },
  {
    kicker: '4.9–4.12', title: "黑人权力、黑人艺术与黑就是美", sub: "自决、自卫与自豪",
    body: `
      <p class="lede">到 1960 年代中期,一些非裔美国人认为,民权运动关注融合、平等权利和非暴力,并没有回应他们每天面对的无力和危险。许多人转向<b>黑人权力</b>:自决、认为武装自卫正当合理的主张,以及植根于文化自豪感的、转变后的黑人意识。</p>
      <p><b>伊斯兰民族</b>(NOI)于 ${M.POWER.noi} 年在底特律成立,自 ${M.POWER.elijah} 年起由芝加哥的<b>以利亚·穆罕默德</b>领导,把伊斯兰信仰与实践和自己的神话及黑人民族主义结合起来。成员放弃自己的姓,常常改用“X”,代表被奴隶制夺走的非洲姓名。反诽谤联盟等组织批评 NOI 的领导者持有反犹主义和恐同观点,许多穆斯林领袖也不把它视为主流穆斯林团体。它最著名的牧师<b>马尔科姆·X</b>呼吁非裔美国人建立自己的经济、社会和政治机构,而不是把融合放在首位。在“The Ballot or the Bullet”(${M.POWER.ballot})中,他呼吁黑人投票,并在政府不保护他们时自卫,援引第二修正案。他的想法后来改变了:他离开 NOI,前往麦加朝圣时皈依逊尼派伊斯兰教,改名 el-Hajj Malik el-Shabazz,并把黑人权利表述为应当向全世界申诉的人权。他于 ${M.POWER.malcolmDies} 年遇刺身亡。</p>
      <p><b>黑豹党(自卫黑豹党)</b>于 ${M.POWER.panthers} 年在奥克兰由大学生<b>休伊·P·牛顿</b>和<b>鲍比·西尔</b>创立,当时马尔科姆·X 刚刚去世,警察不断杀害手无寸铁的黑人。他们提出<b>十点纲领</b>,开篇是“We want freedom”,要求住房、医疗、教育、工作,以及结束警察暴行和大规模监禁。黑豹党援引第二修正案进行武装巡逻;它号召武装抵抗,导致与警察发生致命枪战,联邦调查局通过反间谍计划把它视为对国家安全的威胁。女性约占成员的一半,并领导着许多分部,它的<b>生存计划</b>在几十个城市为学童提供免费早餐,开设免费诊所,提供法律援助和衣物捐赠。</p>
      <p><b>黑人艺术运动</b>(${M.POWER.bam[0]}–${M.POWER.bam[1]})与阿米里·巴拉卡等人相关,把艺术看作解放的工具,认为黑人艺术在来源、形式和目的上自成一体,不过它并没有单一的愿景。和哈莱姆文艺复兴一样,它把新的艺术家与前辈联系起来;它创办了黑人杂志、出版社和剧院,并帮助创立了最早的非裔美国人研究专业。伊丽莎白·卡特利特在墨西哥制作的版画 <i>Negro es Bello II</i>(${M.POWER.catlett})把这句口号传遍世界。<b>黑就是美</b>颂扬自然发型(阿福罗头、玉米辫)、达希基衫和头巾、非洲和伊斯兰的名字、宽扎节(始于 ${M.POWER.kwanzaa} 年)以及阿坎族的阿丁克拉符号,如桑科法鸟,拒绝白人的审美标准。<b>非洲中心主义</b>由莫莱菲·凯特·阿桑特于 ${M.POWER.afrocentricity} 提出,把非洲和非洲裔人民放在历史的中心;批评者认为它可能抹平非洲各民族之间的差异,变成欧洲中心主义的镜像,而不是对它的挑战。</p>
      <p>图中把两种策略逐行并排放置:${blue('blue')}的民权一侧和${red('red')}的黑人权力一侧。许多人和团体在两者之间转换;争论在于侧重点,而不是一堵墙。</p>
      <table class="data"><tr><th></th><th>民权</th><th>黑人权力</th></tr>${M.ROWS.map(r => `<tr><td>${r.name}</td><td>${r.cr}</td><td>${r.bp}</td></tr>`).join('')}</table>`,
    cam: { target: [ST.power - 0.8, 0, 0.4], az: 0, el: 54, dist: 38 }, lit: 'blackpower', look: {}, scene: 'power',
    fig: "两种策略",
  },
  {
    kicker: '4.13–4.14', title: "黑人女性主义、womanism 与交叉性", sub: "相互交织的压迫体系",
    body: `
      <p class="lede">从贾蕾娜·李、索杰纳·特鲁斯和哈丽特·塔布曼,到 1960 年代的活动家,黑人女性一直是争取自由以及种族与性别平等斗争的核心。1970 年代,黑人女性主义运动继承这段历史,为黑人女性同时承受种族主义和性别歧视的特殊经历命名。</p>
      <p><b>康巴希河集体</b>(Combahee River Collective)是波士顿的一个黑人女性主义者和女同性恋者团体,名称取自哈丽特·塔布曼 ${M.COMBAHEE.raid} 年突袭康巴希河、解放了 ${M.COMBAHEE.freed} 多人的行动。它的<b>声明</b>(${M.TERMS[0].y})认为,黑人女性的解放将使所有人获得自由,因为那需要同时摧毁所有压迫体系:种族主义、性别歧视、阶级歧视和恐同。“If Black women were free,”声明说,“it would mean that everyone else would have to be free.”</p>
      <p>黑人女性主义者既挑战自己在主流的、以白人为主的女性主义中被边缘化的处境,也挑战在黑人政治运动中的边缘化。作家<b>艾丽斯·沃克</b>创造了 <b>womanist</b>(${M.TERMS[1].y} 年给出定义)一词,指一种既反对女性主义运动中的种族主义、也反对黑人社群中的性别歧视的黑人女性的女性主义。法学学者<b>金伯莉·克伦肖</b>提出<b>交叉性</b>(intersectionality,${M.TERMS[2].y}):不能把种族和性别分开来理解黑人女性的经历,因为她们的身份与不平等和特权的体系相互作用。社会学家<b>帕特里夏·希尔·柯林斯</b>描述了<b>相互交织的压迫体系</b>(${M.TERMS[3].y}):种族、性别、阶级、性取向和能力相互关联,它们与各机构的互动在教育、健康、住房、监禁和财富方面造成不平等的结果。这些思想建立在克劳迪娅·琼斯、贝尔·胡克斯、奥德雷·洛德、安杰拉·戴维斯和托妮·莫里森等作家的基础之上。</p>
      <p><b>在文学中。</b><b>格温德琳·布鲁克斯</b>是第一位获得普利策奖的非裔美国人(${M.BROOKS.pulitzer}),她于 ${M.BROOKS.maud} 年出版了唯一的长篇小说 <i>Maud Martha</i>:一个在芝加哥南区长大的黑人女孩的片段。在“We’re the Only Colored People Here”一章中,莫德·玛莎和丈夫去市中心的电影院,她感觉到种族和阶级怎样在白人空间里给他们打上标记。布鲁克斯和洛德展示了种族、性别和阶级如何一起塑造人们被看待的方式、可以扮演的角色以及他们的机会。</p>
      <p>图中把三个体系滑到一起:${red('red')}种族,${blue('blue')}性别,灰色是阶级。三者重叠的地方站着一个人,他的生活无法由其中任何一个单独解释。下方的时间轴标出这些术语出现的年代。</p>`,
    cam: { target: [ST.inter, 2.6, 0.6], az: 0, el: 10, dist: 30 }, lit: 'intersection', look: {}, scene: 'inter',
    fig: "相互交织的体系",
  },
  {
    kicker: '4.15–4.16', title: "经济增长、政治代表性与多元的黑人美国", sub: "取得的进步,与仍然存在的差距",
    body: `
      <p class="lede">去隔离打开了学校、工作和办公室的大门,黑人中产阶级也随之壮大。但住房和就业歧视使前几代人无法积累的财富不能继承下来,巨大的差距依然存在。</p>
      <p><b>财富与教育。</b>${M.WEALTH.y} 年,黑人家庭的财富中位数为 $${n(M.WEALTH.black)},白人家庭为 $${n(M.WEALTH.white)},约是前者的 ${ratio} 倍(美联储)。大学毕业生人数成倍增加:到 ${M.DEGREE.y} 年,${M.DEGREE.pct}% 的非裔美国成年人拥有学士或更高学位。城市化为黑人企业创造了工作和市场,黑人经营的餐馆、银行和出版社(有些至今仍在经营)为黑人社区服务。</p>
      <p><b>政治权力。</b>1965 年《选举权法案》禁止各州和地方制定在投票上歧视的法律,黑人的投票力量和代表性随着黑人中产阶级一同增长。黑人民选官员从 ${M.OFFICIALS[0][0]} 年的约 ${n(M.OFFICIALS[0][1])} 人增加到 ${M.OFFICIALS[1][0]} 年的约 ${n(M.OFFICIALS[1][1])} 人,增长了 ${M.OFFICIALS_FOLD} 倍;单年增幅最大的是 ${M.BIGGEST_YEAR} 年。<b>雪莉·奇泽姆</b>是第一位当选国会议员的黑人女性(${M.FIRSTS[0].y}),她帮助创立了<b>国会黑人党团</b>(${M.FIRSTS[1].y})。<b>科林·鲍威尔</b>成为第一位黑人国务卿(${M.FIRSTS[2].y}),继任者是<b>康多莉扎·赖斯</b>,第一位担任该职的黑人女性;鲍威尔曾在 1994 年的霍华德大学毕业典礼上发表演讲。<b>巴拉克·奥巴马</b>于 ${M.FIRSTS[4].y} 年当选总统,<b>卡玛拉·哈里斯</b>于 ${M.FIRSTS[5].y} 年当选副总统。他们的官方肖像由凯欣德·怀利绘制,米歇尔·奥巴马的肖像由艾米·谢拉德绘制,悬挂在国家肖像美术馆。</p>
      <p><b>更多元的黑人美国。</b>从 ${M.POP.from} 年到 ${M.POP.to} 年,黑人人口增长了 ${M.POP.growth}%,达到约 ${M.POP.millions} 百万,接近全国的 ${M.POP.share}%(皮尤研究中心)。黑人移民的数量几乎翻了一番,主要来自非洲和加勒比地区,越来越多的人认同自己既是黑人又是西班牙裔,或属于多种族。“黑人”指的是共同的非洲传统和共同的经历,涵盖在美国被奴役者的后代(他们可能称自己为非裔美国人)、近期移民(他们可能说出自己的国籍,如非裔哥伦比亚人)和多种族者。在信仰上,约三分之二的黑人成年人是新教徒,${M.FAITH.none}% 没有宗教归属,年轻人中更多。黑人教会仍是组织、教育和讨论社区价值观的地方,其领袖也动员会众关注黑人社区内外的问题。</p>
      <p>图中有三张图表:${M.WEALTH.y} 年的家庭财富中位数(${red("Black")}、${blue('white')}),${M.OFFICIALS[0][0]} 和 ${M.OFFICIALS[1][0]} 年的黑人民选官员,以及黑人成年人的信仰(${red("新教")}、${blue('unaffiliated')})。</p>`,
    cam: { target: [ST.data + 0.1, 2.6, 0], az: 0, el: 6, dist: 36 }, lit: 'wealth', look: {}, scene: 'data',
    fig: "财富、代表性、信仰",
  },
  {
    kicker: '4.17–4.19', title: "音乐、舞台与银幕,以及体育", sub: "从灵歌到嘻哈,从米肖到奥运会",
    body: `
      <p class="lede">从最初抵达美洲起,非裔美国人就在非洲元素的基础上创造了自己的音乐:<b>即兴、呼应、切分音、讲故事</b>,以及与舞蹈融为一体的音乐。他们创造的传统,灵歌、布鲁斯、爵士、福音、节奏布鲁斯(R&amp;B)和嘻哈,改变了美国乃至全世界的音乐。</p>
      <p><b>罗塞塔·萨普修女</b>(Sister Rosetta Tharpe)、博·迪德利和小理查德等表演者,给福音和布鲁斯加上新的节奏和电子乐器,奠定了<b>摇滚乐</b>的基础;爵士与古巴黑人节奏相遇,产生了<b>拉丁爵士乐</b>。民族音乐学家波蒂娅·莫尔特斯比在“The Evolution of African American Music”(1980)中追溯了这些延续。这些音乐在种族主义之中承载着喜悦、希望、创造力和对社会的批判。</p>
      <p><b>嘻哈</b>于 1970 年代诞生在布朗克斯,由年轻的黑人和拉丁裔纽约人创造。DJ 在街区派对上播放詹姆斯·布朗等艺术家的唱片;DJ 酷赫克把“the break”拉长,好让舞者,即 <b>b-boy 和 b-girl</b>,展示他们的舞步;大师闪光(Grandmaster Flash)等 DJ 加上韵脚和唱盘技巧(混音、搓碟),形成了说唱。<b>涂鸦</b>“作者”布满墙面和地铁车厢;让-米歇尔·巴斯奎特就是从这里开始的。嘻哈从黑人自由运动和黑人艺术运动中生长出来,借鉴了黑豹党和非洲中心主义的风格、黑人民族主义、爵士和诗歌;黑人权力运动衰落之后,它把政治斗争带向世界,从拉蒂法女王到肯德里克·拉马尔。</p>
      <p><b>舞台与银幕。</b>针对早期电影里的种族主义形象,<b>奥斯卡·米肖</b>从 1920 年代到 <i>The Betrayal</i>(1948)拍了近 ${M.SCREEN.micheaux} 部全黑人演员的电影,把黑人的生活表现得真实而复杂。黑人戏剧在大迁徙的移民定居之处繁荣起来,从政治戏剧到表现黑人欢乐的音乐剧;奥古斯特·威尔逊的 <i>Fences</i> 于 ${M.SCREEN.fences} 年在百老汇上演。唐·科尼利厄斯的<b>《灵魂列车》</b>(Soul Train,自 ${M.SCREEN.soulTrain} 年起在全国播出)把黑人音乐和舞蹈带上了电视。自 1970 年代以来,电视展现了更多元的黑人生活:<i>The Jeffersons</i> 和 <i>The Fresh Prince of Bel-Air</i>中的向上流动,<i>Good Times</i> 和 <i>Black-ish</i>中坚强的家庭。</p>
      <p><b>体育。</b>早期肯塔基赛马会的冠军大多是黑人骑师,从第一届(${M.SPORTS.derby})的 ${M.SPORTS.lewis} 开始。哈利法克斯的黑人运动员创办了滨海诸省有色人种冰球联盟(${M.SPORTS.hockey});被白人联盟拒之门外的黑人球员创建了<b>黑人联盟</b>,直到<b>杰基·罗宾逊</b>于 ${M.SPORTS.robinson} 年加入美国职业棒球大联盟。杰西·欧文斯在 ${M.SPORTS.owens} 年赢得 ${M.SPORTS.golds} 枚金牌,回国后仍遭到歧视。运动员利用自己的平台发声:<b>穆罕默德·阿里</b>于 ${M.SPORTS.ali} 年以宗教理由拒绝入伍,并被广泛引述说过:“The real enemy of my people is right here”;<b>汤米·史密斯和约翰·卡洛斯</b>于 ${M.SPORTS.mexico} 年在领奖台上举起拳头;${M.SPORTS.kneel} 年,<b>科林·卡佩尼克</b>和其他 NFL 球员开始在国歌奏响时单膝跪地,抗议警察暴行。</p>
      <p>图中的传统是一棵家谱树,位于 ${M.MUSIC.from}–${M.MUSIC.to} 的时间轴上方:${red('red')}是非裔美国人的这一脉,${blue('blue')}是它在自身之外所影响的音乐类型;一道脉搏从灵歌一直传到嘻哈。</p>`,
    cam: { target: [ST.culture - 1.4, 2.6, 0], az: 0, el: 8, dist: 46 }, lit: 'tradition', look: {}, scene: 'culture',
    fig: "从灵歌到嘻哈",
  },
  {
    kicker: '4.20–4.21', title: "科学、黑人研究与非洲未来主义", sub: "知识、关怀与想象中的未来",
    body: `
      <p class="lede">非裔美国科学家、发明家和医生改变了农业、医学、技术和太空飞行,却常被挡在本领域的机构之外。非裔美国人研究和非洲未来主义的想象则在追问:黑人的过去和未来可以是什么样子。</p>
      <p><b>科学与技术。</b><b>乔治·华盛顿·卡弗</b>出生时是奴隶,后来成为塔斯基吉学院的植物学家,发展出轮作方法以防止土壤耗竭,并就农业问题为西奥多·罗斯福总统出谋划策。在 NASA,数学家<b>凯瑟琳·约翰逊</b>计算轨道,为约翰·格伦 1962 年的飞行核对轨道,也参与了登月飞行的工作;工程师<b>玛丽·杰克逊</b>1977 年工作时留下了照片。医生兼工程师<b>梅·杰米森</b>于 ${M.JEMISON.y} 年成为首位进入太空的非裔美国女性。</p>
      <p><b>医学。</b>波士顿一位被奴役的非洲人<b>奥尼西莫斯</b>讲述了种痘法(variolation,用天花物质接种),这帮助遏制了 1721 年的疫情。<b>丹尼尔·黑尔·威廉斯</b>在芝加哥创办了普罗维登特医院(1891),这是美国第一家黑人拥有的医院,并于 1893 年做了心脏手术。被美国医学会拒之门外的黑人医生创立了全国医学协会,并在梅哈里、霍华德等历史上的黑人院校接受培训;黑人医生帮助建起了第一批不实行种族隔离的医院和免费的社区诊所。<b>Kizzmekia Corbett</b> 参与研发了 Moderna COVID-19 疫苗。这段历史旁边还有虐待:1840 年代 J. 马里恩·西姆斯在没有麻醉的情况下对安娜卡、露西和贝齐等被奴役女性做实验;美国公共卫生署的塔斯基吉梅毒研究,使黑人男性几十年得不到治疗;以及未经同意从<b>海瑞埃塔·拉克斯</b>身上取走的细胞(HeLa),它们奠定了现代医学的基础。优生学加重了对残障黑人的歧视,包括强制绝育;<b>《美国残疾人法案》</b>(1990)在民权法的基础上禁止基于残疾的歧视。</p>
      <p><b>黑人研究</b>仍是研究黑人表达的全球影响和种族不平等的主要途径,它用不断发展的方法考察传统学科所遗漏的内容。<b>非洲未来主义</b>(Afrofuturism)想象没有压迫的黑人过去,以及由科学和技术塑造的、以非洲为中心的未来,体现在艺术、音乐、电影、时尚、文学和建筑中。它的根源可追溯到菲莉丝·惠特利对自由的憧憬和本杰明·班尼克的星象历书,以及爱德华·A·约翰逊的小说 <i>Light Ahead for the Negro</i>(1904);其经典作品出现在 1970 年代以后,从太阳神拉的音乐和电影 <i>Space Is the Place</i>,到电影<i>黑豹</i>(2018)。妮雪儿·尼科尔斯在<i>Star Trek</i> 中饰演乌胡拉中尉,在金的劝说下留在剧中,后来为 NASA 招募女性和少数族裔宇航员。</p>
      <p>图中:一艘飞船绕着纸质的地球飞行,下方是时间轴 ${M.FUTURE.from}–${M.FUTURE.to},下面有 ${blue('blue')} 个代表科学和医学的图钉,上面有 ${red('red')} 个代表想象中的未来的图钉。</p>`,
    cam: { target: [ST.future - 0.6, 2.2, 0], az: 0, el: 10, dist: 56 }, lit: 'orbit', look: {}, scene: 'future',
    fig: "科学与想象中的未来",
  },
];

const yrFact = y => ['year', `${Math.round(y)}`];
export const PLATES = {
  independence: { text: `非洲和加勒比国家摆脱欧洲统治而独立,每个国家在其独立之年升起(Britannica)。“非洲之年” ${M.YEAR_OF_AFRICA} 有 ${M.yearOfAfrica().length} 个非洲国家宣布独立。`, facts: s => { const y = M.worldYear(s.c); return [yrFact(y), ["1950 年以来独立", `${M.independentBy(y)}`]]; } },
  oldstates: { text: "很早就独立的黑人国家:海地(1804)、利比里亚(1847),以及从未被殖民、但在 1936–1941 年被意大利占领的埃塞俄比亚。", facts: () => [["海地", '1804'], ["利比里亚", '1847'], ["埃塞俄比亚", "从未被殖民"]] },
  usa: { text: "美国:民权运动和黑人权力运动,活动家把它们与非洲的去殖民化联系在一起。", facts: () => [["黑人自由运动", 'mid-1940s–1970s']] },
  hubs: { text: "侨民社群的中心:哈莱姆(新黑人运动)、巴黎(Négritude)、哈瓦那(Negrismo)、马提尼克(塞泽尔)、达喀尔(桑戈尔)、阿克拉(加纳,1957)。", facts: () => M.HUBS.map(h => [h.name, h.note]) },
  links: { text: "各中心之间的联系,按形成顺序绘出:旅行、翻译、期刊和访问。", facts: s => { const l = M.linkNow(M.worldYear(s.c)); return [yrFact(M.worldYear(s.c)), ['latest', l ? `${l.y}: ${l.what}` : '—']]; } },
  loans: { text: `${M.LOANS.year} 年密西西比州 ${M.LOANS.cities} 个城市中由退伍军人管理局担保的住房、商业和农场贷款:共 ${n(M.LOANS.total)} 笔(Ebony 杂志的一项调查,艾拉·卡茨纳尔森引用)。`, facts: s => [['shown', n(M.loansShown(s.c))], ["给白人退伍军人", n(M.LOANS.total - M.LOANS.black)]] },
  black: { text: `在这 ${n(M.LOANS.total)} 笔贷款中,有 ${M.LOANS.black} 笔给了黑人退伍军人。《退伍军人安置法》字面上不分种族,却由地方在《吉姆·克罗法》之下执行。`, facts: () => [["给黑人退伍军人", `${M.LOANS.black}`], ['share', `${(100 * M.LOANS.black / M.LOANS.total).toFixed(2)}%`]] },
  doublev: { text: `双 V 运动:战胜海外的法西斯主义,也战胜国内的《吉姆·克罗法》,源自詹姆斯·G·汤普森 ${M.WAR.letter} 年写给《匹兹堡信使报》的信。`, facts: () => [['abroad', 'fascism'], ["在家中", "吉姆·克罗"]] },
  tuskegee: { text: "塔斯基吉教练机:塔斯基吉飞行员是美国军队中第一批非裔飞行员,因战机的标记被称为“红尾”。", facts: () => [["服役于", "北非、欧洲"]] },
  timeline: { text: `从普莱西案(${M.PLESSY})到布朗案(${M.BROWN_Y})的法律之路,以及随后的抵制。上方红色:反对种族隔离的斗争;下方蓝色:种族隔离与抵制。`, facts: s => { const y = M.brownYear(s.c), e = M.lawAt(y); return [yrFact(y), ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
  schools: { text: "两套学校体系,隔离而不平等:布朗案之前,南方各州在黑人学校上的花费少得多。", facts: () => [['doctrine', "“隔离但平等”(1896)"], ['overturned', `${M.BROWN_Y}`]] },
  nine: { text: `小石城九人于 ${law('Little Rock Nine')} 年在联邦军队的保护下进入中央高中。`, facts: () => [['students', `${M.LITTLE_ROCK}`]] },
  gradeA: { text: "A 级,“最佳”:在 HOLC 地图上为绿色;城市边缘较新的、几乎全是白人的郊区。", facts: () => [['loans', 'readily'], ["地图颜色", 'green']] },
  gradeB: { text: "B 级,“仍然理想”:在 HOLC 地图上为蓝色。", facts: () => [['loans', 'yes'], ["地图颜色", 'blue']] },
  gradeC: { text: "C 级,“肯定衰落”:在 HOLC 地图上为黄色,常常是因为住房较旧或附近有黑人居民。", facts: () => [['loans', 'limited'], ["地图颜色", 'yellow']] },
  gradeD: { text: "D 级,“危险”:在 HOLC 地图上为红色,常常是因为黑人居民住在那里。联邦担保的抵押贷款被拒绝发放:这就是红线划分。", facts: () => [['loans', 'withheld'], ["地图颜色", 'red']] },
  rail: { text: "河流和铁路:工业边缘地带,最老的住房和被评为 D 级的社区常在这里。", facts: () => [] },
  mortgages: { text: "联邦担保的抵押贷款流向被评为 A 级和 B 级的街区,它们的价值随之增长;D 级街区一笔也没有。", facts: () => [['to', "A 和 B"], ["《公平住房法》", `${M.HOLC.fairHousing}`]] },
  orgs: { text: "四大组织:NAACP(1909)、CORE(1942)、SCLC(1957)、SNCC(1960),每根条形随其活跃的年数而增长。", facts: () => M.BIG4.map(o => [o.name, `${o.y}: ${o.how}`]) },
  events: { text: "1955–1965 年的各场行动,从蒙哥马利到塞尔玛。", facts: s => { const y = M.orgYear(s.c); return [yrFact(y)]; } },
  before: { text: "南方七个州的黑人选民登记情况,1965 年 3 月,《选举权法案》之前(美国民权委员会)。", facts: () => M.REG.map(r => [r.name, `${r.before}%`]) },
  after: { text: "1967 年的黑人选民登记情况,《选举权法案》通过两年后(美国民权委员会)。", facts: () => M.REG.map(r => [r.name, `${r.before}% → ${r.after}%`]) },
  leader: { text: "以领袖为中心的团体:决定和信息都经过一个人。", facts: () => [['links', `${M.NET.n},全都指向中心`]] },
  group: { text: "埃拉·贝克以群体为中心的领导:许多地方领导者,各自与其他几位相连,所以没有哪一位在场,工作也能继续。", facts: () => [['links', `${M.NET.n * 2},彼此之间`]] },
  boycott: { text: `${M.WOMEN.boycott} 年 2 月 3 日的纽约市学校抵制:${n(M.WOMEN.boycotters)} 名学生,几乎占全市学生的一半,不去上学以抗议种族隔离。`, facts: s => [['shown', `${n(M.boycottShown(s.c) * M.BOYCOTT_PER)}`], ["一个小人", `${n(M.BOYCOTT_PER)} students`]] },
  songleader: { text: "领唱者唱出一句:呼。", facts: () => [['pattern', "呼应式演唱"]] },
  chorus: { text: "合唱队一起回应:应。自由之歌由群体来唱,来源于赞美诗、灵歌、福音歌曲和工会歌曲。", facts: () => [['anthem', "“We Shall Overcome”"]] },
  march: { text: "游行者高唱自由之歌:在游行中、被捕时和牢房里。", facts: () => [] },
  civilrights: { text: "民权策略:通过非暴力直接行动、法院和选票争取融合与平等权利。", facts: s => { const r = M.rowNow(s.c); return [[r.name, r.cr]]; } },
  blackpower: { text: "黑人权力策略:自决、由黑人经营的机构、自卫和文化自豪感。", facts: s => { const r = M.rowNow(s.c); return [[r.name, r.bp]]; } },
  race: { text: "种族:一个不平等与特权的体系。", facts: () => [] },
  gender: { text: "性别:第二个体系,与第一个相互作用。", facts: () => [] },
  class: { text: "阶级:第三个。柯林斯又加上性取向和能力;这些体系相互交织。", facts: () => [] },
  intersection: { text: "体系交汇之处:一个被它们同时塑造的生活,其中任何一个单独都无法解释。", facts: () => [['term', "交叉性(克伦肖,1989)"]] },
  terms: { text: "命名:康巴希河集体(1977)、womanist(沃克,1983)、intersectionality(克伦肖,1989)、interlocking systems of oppression(柯林斯,1990)。", facts: () => M.TERMS.map(t => [`${t.y}`, t.what]) },
  wealth: { text: `${M.WEALTH.y} 年的家庭财富中位数(美联储,消费者金融调查):白人家庭的财富约是黑人家庭的 ${ratio} 倍。`, facts: () => [["Black", `$${n(M.WEALTH.black)}`], ['white', `$${n(M.WEALTH.white)}`]] },
  officials: { text: `美国的黑人民选官员:${M.OFFICIALS[0][0]} 年约 ${n(M.OFFICIALS[0][1])} 人,${M.OFFICIALS[1][0]} 年约 ${n(M.OFFICIALS[1][1])} 人(政治与经济研究联合中心,经 CED 转引)。`, facts: () => [['increase', `${M.OFFICIALS_FOLD}-fold`], ["单年最大增幅", `${M.BIGGEST_YEAR}`]] },
  faith: { text: "黑人成年人中的信仰(皮尤研究中心,2021):约三分之二是新教徒,五分之一没有宗教归属。", facts: () => [["新教", "约三分之二"], ['unaffiliated', `${M.FAITH.none}%`]] },
  tradition: { text: "非裔美国人的音乐传统,一个流派接一个流派:灵歌、布鲁斯、爵士、福音、R&B、灵魂乐、放克、嘻哈。年代为大致时间。", facts: s => [yrFact(M.musicYear(s.c))] },
  influence: { text: "它在自身之外所影响的类型:摇滚乐,来自加上电子乐器的福音与布鲁斯;拉丁爵士乐,来自爵士与古巴黑人节奏。", facts: () => [["摇滚乐", "萨普、博·迪德利、小理查德"]] },
  globe: { text: "地球,以及凯瑟琳·约翰逊等 NASA 数学家所计算的轨道。", facts: () => [["核对过的格伦轨道", '1962']] },
  orbit: { text: `在轨道上:梅·杰米森于 ${M.JEMISON.y} 年乘 ${M.JEMISON.mission} 飞行,是首位进入太空的非裔美国女性。`, facts: () => [['mission', M.JEMISON.mission], ['year', `${M.JEMISON.y}`]] },
  sciline: { text: "科学与医学(蓝色,下方)和想象中的未来(红色,上方),1721–2020。", facts: s => { const y = M.futureYear(s.c), e = M.sciAt(y); return [yrFact(y), ['last', e ? `${e.y}: ${e.text}` : '—']]; } },
};
