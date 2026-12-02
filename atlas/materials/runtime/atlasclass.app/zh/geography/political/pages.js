// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dz = 0.6, dist = 96) => ({ target: [X, 0, dz], az: 0, el: 62, dist });
const n = x => x.toLocaleString('en-US');
const S = M.PLANS.map(P => M.seats(P));
const euIn = y => M.EU[y].filter(c => c !== 'Luxembourg' && c !== 'Malta').concat(M.EU[y].filter(c => c === 'Luxembourg' || c === 'Malta')).join(', ');

export const PAGES = [
  {
    kicker: "第 4 章", title: "政治模式与过程", sub: "国家、边界与主权",
    body: `
      <p class="lede">地球的陆地表面几乎全部被各个国家瓜分，它们之间的界线是人类划出的最具影响力的线条之一。政治地理学要问的是：这张地图是如何形成的，它为谁服务，又是什么力量把它撕开或维系在一起。</p>
      <p>本单元从部分走向力量。首先是基本词汇：<b>国家</b>、<b>民族</b>、<b>主权</b>，以及民族与国家吻合或不吻合的各种情形。然后是绘制这张地图的过程：<b>殖民主义</b>、<b>帝国主义</b>、<b>独立</b>和<b>权力下放</b>。接着是<b>边界</b>：它们如何分类、如何形成，以及它们在海上和一国内部如何发挥作用。最后是<b>政府形式</b>，以及挑战或加强主权的<b>离心力</b>和<b>向心力</b>，从分离主义运动到欧洲联盟。</p>
      <p>空间尺度贯穿始终：边界争端既是地方的也是全球的，超国家组织在国家之上运作，选区重划则在国家之下进行。</p>
      <p>图中是世界各国，每个国家被升到四种高度之一，使相邻的两个国家高度不同，每条边界都用墨线勾出；在${red('red')}中，本章涉及的国家逐个出现。</p>
      <table class="data">
        <tr><th>主题</th><th></th></tr>
        <tr><td>4.1</td><td>政治地理导论</td></tr>
        <tr><td>4.2</td><td>政治过程</td></tr>
        <tr><td>4.3</td><td>政治权力与领域性</td></tr>
        <tr><td>4.4</td><td>界定政治边界</td></tr>
        <tr><td>4.5</td><td>政治边界的功能</td></tr>
        <tr><td>4.6</td><td>内部边界</td></tr>
        <tr><td>4.7</td><td>治理形式</td></tr>
        <tr><td>4.8</td><td>界定权力下放的因素</td></tr>
        <tr><td>4.9</td><td>对主权的挑战</td></tr>
        <tr><td>4.10</td><td>离心力和向心力的后果</td></tr>
      </table>
      <p>第4单元约占AP考试的12–17%。</p>`,
    cam: { target: [ST.cover + 0.5, 0, 0.6], az: 0, el: 64, dist: 76 }, lit: 'example', look: {}, scene: 'cover',
    fig: "世界各国",
  },
  {
    kicker: '4.1', title: "政治地理导论", sub: "国家、民族以及两者如何吻合",
    body: `
      <p class="lede"><b>国家</b>是一个政治单位：拥有固定人口、政府和<b>主权</b>的领土，主权即不受外来干涉、自主治理的公认权利。<b>民族</b>是一群人：共享一种文化，通常还有共同的语言、宗教、历史和归属感。</p>
      <p><b>国家。</b>主权领土国家的现代观念通常追溯到《威斯特伐利亚和约》（${M.WESTPHALIA}），该条约承认每位统治者在自己疆界内的权威，从而结束了三十年战争。《蒙得维的亚公约》（${M.MONTEVIDEO}）列出了国家所需的条件：${M.CRITERIA.join(', ')}。实际上，其他国家的承认也很重要：台湾满足所有标准，却只被少数几个国家承认，而拥有${M.UN.members}个成员国的联合国既没有接纳它，也没有接纳${M.UN.observers.join(' and ')}，它们只是观察员。“国家”一词在日常中也说成“country”。</p>
      <p><b>民族。</b>一个民族的存在并不需要领土或政府。本尼迪克特·安德森称民族是“想象的共同体”：没有一个成员认识其他成员中的多数人，但他们感到彼此紧密相连。<b>民族主义</b>是认为一个民族应当拥有自己的国家的信念，或是对该国家的忠诚。</p>
      <table class="data">
        <tr><th>术语</th><th>含义</th><th>例子</th></tr>
        <tr><td>民族国家</td><td>人民几乎都属于同一个民族的国家</td><td>${M.KINDS[0].eg}</td></tr>
        <tr><td>多民族国家</td><td>包含两个或更多民族的国家</td><td>英国（英格兰、苏格兰、威尔士、北爱尔兰）、俄罗斯</td></tr>
        <tr><td>跨国民族</td><td>生活在两个或更多国家的民族</td><td>${M.KINDS[2].eg}；库尔德人</td></tr>
        <tr><td>无国家民族</td><td>没有自己国家的民族</td><td>${M.KINDS[3].eg}、巴勒斯坦人</td></tr>
        <tr><td>自治或半自治地区</td><td>国家的一部分，在某些事务上享有自治权</td><td>${M.KINDS[4].eg}、香港</td></tr>
      </table>
      <p><b>库尔德人</b>是无国家的跨国民族的典型例子。对其人数的估计从约${M.KURDS.lo}百万到${M.KURDS.hi}百万不等，主要居住在${M.KURDS.states.slice(0, 3).join(', ')}和${M.KURDS.states[3]}交界的地区。第一次世界大战后，《色佛尔条约》（1920）曾许诺给他们建国的机会；划定现代土耳其边界的《洛桑条约》（1923）取消了这一许诺。伊拉克${M.KURDS.krg}年的宪法承认了<b>库尔德斯坦地区</b>，它拥有自己的议会和安全部队：这是一个自治区。其${M.KURDS.vote}年的公投中，${M.KURDS.yes}%赞成独立，但没有国家承认，数周后巴格达收回了有争议的城市基尔库克。</p>
      <p>真正的民族国家很少。即使是日本和冰岛也有少数民族（日本的阿伊努人和琉球人），大多数国家都是多民族国家。民族分布图与国家分布图之间的错位，是本单元冲突的主要根源。</p>
      <p>图中：${red('red')}为库尔德人占多数的土地（大致范围），横跨四个国家；${blue('blue')}为伊拉克自治的库尔德斯坦地区。下方是五种吻合情形的示意图：平台是国家，小人是人民，红色是所涉及的民族。</p>`,
    cam: { target: [ST.nation, 0, -0.4], az: 0, el: 58, dist: 60 }, lit: 'kurds', look: {}, scene: 'nation',
    fig: "民族与国家",
  },
  {
    kicker: '4.2', title: "政治过程", sub: "殖民主义、帝国主义、独立与权力下放",
    body: `
      <p class="lede">政治地图是历史过程的产物。<b>殖民主义</b>和<b>帝国主义</b>在世界大部分地区划定了边界；<b>独立运动</b>和<b>民族自决</b>把殖民地变成了国家；而<b>权力下放</b>则不断改变着国家内部和国家之间的版图。</p>
      <p><b>殖民主义</b>是一个国家在其边界以外的领土上定居并直接控制；<b>帝国主义</b>是国家权力通过统治、武力或经济控制向其他民族更广泛的延伸。欧洲的第一波殖民主义（从1500年代起）占领了美洲和沿海贸易据点；第二波在1800年代后期，占领了非洲以及亚洲和太平洋的大部分地区。在柏林会议（${M.BERLIN[0]}–${M.BERLIN[1]}）上，欧洲列强制定了瓜分非洲的规则；到1914年，只有埃塞俄比亚和利比里亚保持独立。</p>
      <table class="data">
        <tr><th>1914年的列强</th><th>地图上的非洲领地</th></tr>
        ${M.EMPIRES.map(p => `<tr><td>${p}</td><td>${Object.keys(M.AFRICA).filter(c => M.AFRICA[c][0] === p).length}</td></tr>`).join('')}
      </table>
      <p><b>独立。</b>两次世界大战削弱了殖民列强，《联合国宪章》（1945）确认了各民族的<b>自决权</b>，即一个民族选择自己政府的权利。各殖民地通过谈判（加纳，${M.AFRICA.Ghana[1]}，常被称为撒哈拉以南非洲的第一个独立国家）或战争（阿尔及利亚脱离法国，${M.AFRICA.Algeria[1]}；安哥拉和莫桑比克脱离葡萄牙，${M.AFRICA.Angola[1]}）赢得独立。在${M.YEAR_OF_AFRICA}年，即“非洲年”，有${M.inYear(M.YEAR_OF_AFRICA).length}个非洲国家独立。新国家大多保留了殖民时期的边界，非洲统一组织（1963）选择尊重而不是重新划定这些边界，因此许多国家内部包含彼此敌对的民族，或使一个民族分处几个国家。</p>
      <p><b>权力下放</b>是中央政府向各地区转移权力，或是一个国家分裂成更小的国家：${M.USSR.end}年的苏联、从${M.YUGO.from}年起的南斯拉夫、${M.SSUDAN.free}年南苏丹脱离时的苏丹。权力下放可以是和平的（捷克斯洛伐克的“天鹅绒式分离”，1993），也可以是暴力的（南斯拉夫）。主题4.8和4.9会再回到这一点。</p>
      <p>图中：1914年到2014年的非洲。${red("红色")}为殖民统治（英国领地最高，法国次之，其他列强最低；第一次世界大战后德国殖民地转交给委任统治国）；每个国家在独立时变为${blue('blue')}，并短暂升高。厄立特里亚和南苏丹在作为埃塞俄比亚和苏丹一部分期间显示为蓝色。西撒哈拉（灰色）从未成为国家。</p>`,
    cam: { target: [ST.process, 0, 0.6], az: 0, el: 70, dist: 72 }, lit: 'free', look: {}, scene: 'process',
    fig: "非洲，1914–2014",
  },
  {
    kicker: '4.3', title: "政治权力与领域性", sub: "对空间及其中资源的控制",
    body: `
      <p class="lede">政治权力在地理上表现为对人民、土地和资源的控制。<b>领域性</b>是人、他们的文化和经济体系与土地的联系：通过宣示和捍卫来控制一个区域的尝试。</p>
      <p><b>领域性</b>在各个尺度上都起作用：帮派的地盘、封闭式社区、国家的边界、对海域的主张。中国自2013年起在南沙群岛建造的人工岛，以及在南海的“九段线”，就是海上的领域性：主张对其下的鱼类、石油和天然气的权利，2016年被一个国际仲裁庭驳回。</p>
      <p><b>新殖民主义</b>是一个国家被另一个国家或公司，通过经济、政治或文化压力而不是直接统治所控制：对贷款及其附带条件的依赖、对单一原材料出口的依赖，或对拥有矿山和种植园的外国公司的依赖。加纳首任总统夸梅·恩克鲁玛于1965年提出了这一概念。批评者认为，穷国的债务以及一些在非洲土地和矿山上的外国投资中存在新殖民主义模式。</p>
      <p><b>咽喉要道</b>是难以绕开的航线上的狭窄之处：海峡或运河。控制其中之一的一方对必须通过的贸易拥有权力。${M.HORMUZ.year}年，经霍尔木兹海峡每天通过约${M.HORMUZ.mbd}百万桶石油，约占世界消费量的${M.HORMUZ.share}%（美国能源信息署），所以关闭它的威胁会推动世界油价波动。</p>
      <table class="data">
        <tr><th>咽喉要道</th><th>重要性</th></tr>
        ${M.CHOKE.map(k => `<tr><td>${k.name}</td><td>${k.what}</td></tr>`).join('')}
      </table>
      <p><b>破碎地带</b>是夹在更强大的外部势力之间、内部又因民族、宗教或政治冲突而分裂的地区，使地方争端变成代理人战争。地理学家索尔·科恩把中东，以及冷战期间的东南亚和撒哈拉以南非洲称为破碎地带；位于德国和俄罗斯之间的东欧，在两次世界大战中都是破碎地带。2011年之后的叙利亚内战，俄罗斯、伊朗、土耳其和美国都卷入其中，显示了这种模式。</p>
      <p>图中：${red('red')}个咽喉要道，被点名的那个升高，油轮行驶在穿过它们的航线上；${blue('blue')}为作为破碎地带的中东。</p>`,
    cam: MAP(ST.power + 0.5, 0.2, 80), lit: 'choke', look: {}, scene: 'power',
    fig: "咽喉要道",
  },
  {
    kicker: '4.4', title: "界定政治边界", sub: "边界是何时、如何划定的",
    body: `
      <p class="lede">边界有两种分类方式：按<b>何时</b>划定，相对于土地定居的时间（先成、后成、强加、残遗）；以及按<b>如何</b>划定，沿着什么划定（适应边界、几何边界，以及河流和山脉等自然特征）。</p>
      <table class="data">
        <tr><th>类型</th><th>含义</th><th>例子</th></tr>
        ${M.BTYPES.map(b => `<tr><td>${b.name}</td><td>${b.note}</td><td>${b.eg} (${b.when})</td></tr>`).join('')}
      </table>
      <p><b>先成</b>边界先于居民出现：美国和加拿大之间的北纬${M.US_CANADA}度线，于1818年定在五大湖以西，1846年延伸到太平洋，当时大部分土地还没有人定居。（它同时也是几何边界。）<b>后成</b>边界是在定居之后划定的，往往在冲突之后，随着文化的发展而形成；中国与越南的边界在两千年的接触中几经变动，1999年以条约确定。<b>适应</b>（或民族）边界是为适应语言或宗教等文化分界而划定的后成边界：1947年英属印度按宗教分治为印度和巴基斯坦（东巴基斯坦于1971年成为孟加拉国），使约15百万人流离失所。</p>
      <p><b>强加</b>边界是外部势力强加于一个地区、无视当地既有文化的边界：非洲的殖民边界，或美国和苏联于1945年选定、用以瓜分朝鲜半岛的北纬38度线。<b>残遗</b>边界不再起边界的作用，但仍在景观中留下痕迹：${M.INNER.from}–${M.INNER.to}年的东西德边界及柏林墙（${M.INNER.wall[0]}–${M.INNER.wall[1]}）；哈德良长城；中国的长城。</p>
      <p><b>几何</b>边界是沿纬线或经线划出的直线，常见于划界者对其所划土地了解甚少的遥远地区：埃及和苏丹之间的北纬${M.EGYPT_SUDAN}度线、美国的许多州界。<b>自然</b>边界沿着河流（格兰德河）、山脉（法国和西班牙之间的比利牛斯山）或湖泊；它们看似自然，但河流会改道，分水岭也存在争议。</p>
      <p>一条边界可以有几个标签：朝鲜半岛的边界是强加的，划定时也是几何的；美国与加拿大的边界线是先成的，也是几何的。</p>
      <p>图中：六条真实的边界，每种类型一条，一侧为${red('red')}，另一侧为${blue('blue')}；各块面板依次升起。轮到残遗边界时，两侧升到同一高度：这条边界已从土地上消失。</p>`,
    cam: { target: [ST.types, 0, 0.8], az: 0, el: 66, dist: 80 }, lit: 'superimposed', look: {}, scene: 'types',
    fig: "六条边界",
  },
  {
    kicker: '4.5', title: "政治边界的功能", sub: "从条约到边防哨所，再到海上",
    body: `
      <p class="lede">边界标示主权的界限：一个国家的法律、税收和武装力量到哪里为止，另一个国家的从哪里开始。建立一条边界需要经过四个阶段，每个阶段都可能引发争议。</p>
      <table class="data">
        <tr><th>阶段</th><th>边界是</th></tr>
        ${M.STAGES.map(s => `<tr><td>${s.name}</td><td>${s.what}</td></tr>`).join('')}
      </table>
      <p>边界在条约的法律语言中被<b>界定</b>，画在地图上时被<b>划定</b>，用界桩、围栏或围墙在实地标出时被<b>标定</b>，国家加以执行时被<b>管理</b>：谁和什么可以通过，涉及海关和护照。许多边界已界定但从未标定；喜马拉雅山区的印度—中国边界从未达成一致，两国军队于2020年在那里发生了冲突。</p>
      <p><b>争端</b>有多种类型：<b>定义性</b>争端（关于条约的措辞）、<b>位置性</b>争端（关于边界线在实地的走向，如河流边界改道时）、<b>运作性</b>争端（关于边界如何运作：移民、走私）和<b>分配性</b>争端（关于跨越边界的资源，如油田或水源）。边界可以反映或创造权力：它们可能分割一个民族或联合一个国家，随着政治、经济和文化条件的变化，边界可以被重新划定。</p>
      <p><b>海洋。</b>《联合国海洋法公约》（UNCLOS）于${M.UNCLOS.signed}年签署，${M.UNCLOS.force}年起生效，从沿海国的基线（沿海岸的低潮线）向外划分各区域。一海里等于${M.NMI}公里。</p>
      <table class="data">
        <tr><th>区域</th><th>向外延伸至</th><th>沿海国</th></tr>
        <tr><td>领海</td><td>${M.UNCLOS.terr}海里（${(M.UNCLOS.terr * M.NMI).toFixed(1)}公里）</td><td>拥有主权，与陆地相同；外国船只只享有无害通过权</td></tr>
        <tr><td>毗连区</td><td>${M.UNCLOS.contig}海里</td><td>可以执行海关、税收、移民和污染方面的法律</td></tr>
        <tr><td>专属经济区（EEZ）</td><td>${M.UNCLOS.eez}海里（${n(Math.round(M.UNCLOS.eez * M.NMI))}公里）</td><td>只有它可以捕鱼并开采石油、天然气和矿产；其他国家可以在其中航行和飞越</td></tr>
        <tr><td>公海</td><td>以外</td><td>没有任何国家拥有主权</td></tr>
      </table>
      <p>当两处海岸之间的距离不足${2 * M.UNCLOS.eez}海里时，它们的专属经济区会重叠，必须通过协议划分，这是争端的常见来源（南海、东地中海的天然气田）。国家可以主张专属经济区以外的大陆架，最远可达${M.UNCLOS.shelf}海里。美国尚未批准UNCLOS，但遵守其中关于各区域的规则。</p>
      <p>图中：后方是四个阶段，被点名的那个升高；前方是按比例绘制的各区域：${red('red')}为领海和毗连区，${blue('blue')}为专属经济区，还有一艘船驶出穿过它们。</p>`,
    cam: { target: [ST.sea - 2.0, 0, -1.2], az: 0, el: 44, dist: 50 }, lit: 'eez', look: {}, scene: 'sea',
    fig: "陆地和海上的边界",
  },
  {
    kicker: '4.6', title: "内部边界", sub: "选区、重新划分选区与格里蝾螈式选区划分",
    body: `
      <p class="lede">一个国家内部的边界把它分成省、县、市和投票选区。这些线划在哪里，决定了谁代表谁，所以它们也是政治性的。</p>
      <p><b>议席重新分配与重新划分选区。</b>美国众议院有${M.HOUSE.seats}个席位，每次人口普查之后按各州人口分配（<b>议席重新分配</b>）。2020年人口普查之后，得克萨斯州增加了${M.HOUSE.gained.Texas}个席位，${Object.keys(M.HOUSE.gained).filter(s => s !== 'Texas').join(', ')}各增加一个；${M.HOUSE.lost.join(', ')}各减少一个。然后各州重新划定选区界线，使各选区人口相等（<b>重新划分选区</b>），在大多数州由州议会自己进行。</p>
      <p><b>格里蝾螈式选区划分</b>是为使某个政党或群体获得优势而划定选区。这个词出现于${M.GERRY}年，当时马萨诸塞州州长埃尔布里奇·格里签署成为法律的一个选区，被说成形状像一只蝾螈。它通过两种做法起作用：</p>
      <ul>
        <li><b>集中</b>：把对方的选民集中到少数几个选区，他们在这些选区以巨大的、“浪费的”差距获胜；</li>
        <li><b>打散</b>：把对方的选民稀稀拉拉地分散到许多选区，使他们在每个选区都是少数。</li>
      </ul>
      <table class="data">
        <tr><th>同样的${M.VOTES.red + M.VOTES.blue}名选民（假设）</th><th>红方席位</th><th>蓝方席位</th></tr>
        ${M.PLANS.map((P, i) => `<tr><td>${P.name}: ${P.how}</td><td>${S[i].red}</td><td>${S[i].blue}</td></tr>`).join('')}
      </table>
      <p>在${M.VOTES.red}名红方选民和${M.VOTES.blue}名蓝方选民的情况下，比例为${(100 * M.VOTES.red / (M.VOTES.red + M.VOTES.blue)).toFixed(0)}%对${(100 * M.VOTES.blue / (M.VOTES.red + M.VOTES.blue)).toFixed(0)}%，仅靠选区划分就能让红方在${M.GRID.seats}个席位中获得从${Math.min(...S.map(x => x.red))}个到${Math.max(...S.map(x => x.red))}个的任何结果。</p>
      <p><b>法律与限制。</b>1965年的《投票权法》产生了<b>少数族裔占多数的选区</b>，其划定目的是使少数族裔能够选出自己的候选人；最高法院在<i>Shaw v. Reno</i>案（1993）中裁定，主要依据种族划定的选区可以被判为违宪，在<i>Rucho v. Common Cause</i>案（2019）中裁定联邦法院无法裁决党派性的选区划分，把问题留给各州。一些州（加利福尼亚、亚利桑那、密歇根）把重新划分选区交给独立委员会。其他地方的内部边界同样影响代表权：在英国，由独立的边界委员会划定选区。</p>
      <p>图中：五十名选民，${red('red')}${M.VOTES.red}和${blue('blue')}${M.VOTES.blue}，分布在三张各含五个选区的地图下；每个选区的旗帜代表其获胜者，席位堆叠在右侧。</p>`,
    cam: { target: [ST.district - 0.6, 0.4, 0.6], az: 0, el: 50, dist: 42 }, lit: 'pack', look: {}, scene: 'district',
    fig: "同样的选票，三种地图",
  },
  {
    kicker: '4.7', title: "治理形式", sub: "单一制国家和联邦制国家",
    body: `
      <p class="lede">国家在中央政府和各地区之间分配权力，大体有两种方式。<b>单一制国家</b>把权力集中在中央政府；<b>联邦制国家</b>则依据宪法，由中央政府与拥有各自权力的州或省共享权力。</p>
      <p><b>单一制国家</b>由中央统治：存在地区和地方政府，但它们只拥有中央政府借给它们的权力，而中央政府可以收回。这种形式适合国土紧凑、文化统一的国家。法国是典型的例子，由巴黎通过各省（其省长由政府任命）进行管理；日本、中国、瑞典和世界上大多数国家都是单一制。</p>
      <p><b>联邦制国家</b>划分主权：宪法把一些权力给予中央政府，另一些保留给各州，双方都无法废除对方。这种形式适合国土辽阔（美国、俄罗斯、巴西、澳大利亚）或有多个民族或语言（瑞士、比利时、印度、尼日利亚、埃塞俄比亚）的国家，因为它让各地区自行管理自己的学校、警察或语言。德国的联邦制度有${M.LANDER}个州（Länder），是1945年之后设计的，目的是防止权力再次集中。</p>
      <p>按这里的统计共有${M.FEDERAL.length + M.FED_SMALL.length}个联邦制国家（地图上的${M.FEDERAL.length}个加上${M.FED_SMALL.join(', ')}个），但其中包括许多最大的国家，世界上约五分之二的人口生活在联邦制国家（联邦论坛）。</p>
      <p><b>介于两者之间。</b>单一制国家可以<b>下放</b>权力而不成为联邦：</p>
      <table class="data">
        <tr><th>单一制国家</th><th>下放给</th></tr>
        ${M.DEVOLVED.map(d => `<tr><td>${d.country === 'Greenland' ? 'Denmark' : d.country}</td><td>${d.what}</td></tr>`).join('')}
      </table>
      <p>利弊：单一制国家能迅速行动、一视同仁，但可能忽视地区性少数群体，从而助长分离主义；联邦制国家能容纳多样性，但可能行动迟缓、各州之间不平等，还可能固化地区分歧。</p>
      <p>图中：${red('red')}为地图上的联邦制国家，${blue('blue')}为下放了权力的单一制国家。前方是两种模式：在单一制国家，权力从中央向外流向只拥有中央所借权力的各省；在联邦制国家，${blue('blue')}各州拥有自己的权力，权力双向流动。</p>`,
    cam: { target: [ST.govern, 0, 3.2], az: 0, el: 60, dist: 102 }, lit: 'federal', look: {}, scene: 'govern',
    fig: "单一制与联邦制",
  },
  {
    kicker: '4.8', title: "界定权力下放的因素", sub: "是什么把各地区从国家拉开",
    body: `
      <p class="lede">若干因素把国家推向<b>权力下放</b>，即把权力转移给各地区或这些地区脱离出去：${M.FACTORS.join(', ')}。大多数实际案例是几种因素的结合。</p>
      <p><b>自然地理。</b>距离、山脉和水域把各地区与核心分隔开。像印度尼西亚（分布在数千个岛屿上）或菲律宾这样的<b>分散型国家</b>很难把它们整合起来，亚齐、东帝汶（2002年独立）和棉兰老岛都爆发过分离主义。远离首都的岛屿（科西嘉、格陵兰）往往有自己的认同。</p>
      <p><b>民族分离主义。</b>集中在一个地区、有自己语言或宗教的民族，可能谋求自治或独立：苏格兰、加泰罗尼亚、巴斯克地区、佛兰德、科索沃、加拿大的魁北克（1980年的公投失败，1995年险些成功）。</p>
      <p><b>恐怖主义</b>，即为迫使政治变革而对平民使用暴力，被一些分离主义运动所使用：北爱尔兰冲突中的爱尔兰共和军、巴斯克地区的埃塔、科西嘉的FLNC、俄罗斯的车臣分离分子。它可能赢得让步，也可能使国家对他们更加强硬。</p>
      <p><b>经济和社会问题。</b>发展不平衡在两个方向上都助长怨恨：较富裕的地区反对补贴较贫困的地区（加泰罗尼亚、佛兰德、意大利北部），较贫困或被忽视的地区则抗议遭到剥削或排斥（苏格兰围绕北海石油的争论）。</p>
      <p><b>收复失地主义</b>是一个国家对邻国领土提出主张，因为那里居住着本民族的人：俄罗斯2014年从乌克兰吞并克里米亚，理由是保护讲俄语的居民；纳粹德国夺取苏台德地区（1938）；索马里为欧加登与埃塞俄比亚交战（1977–1978）。</p>
      <table class="data">
        <tr><th>地区</th><th>因素</th><th></th></tr>
        ${M.DEVO.map(r => `<tr><td>${r.name}</td><td>${r.f.map(i => M.FACTORS[i]).join(', ')}</td><td>${r.what}</td></tr>`).join('')}
      </table>
      <p>苏格兰议会（${M.SCOT.parl}）显示出旨在满足一个地区的权力下放；其${M.SCOT.y}年的公投（${M.SCOT.yes}%赞成，${M.SCOT.no}%反对）则显示压力仍在持续。</p>
      <p>图中：${red('red')}为各个地区，被点名的那个升高；前方是因素矩阵，适用某项因素的地方为红色方块。</p>`,
    cam: { target: [ST.devo, 0, -0.8], az: 0, el: 60, dist: 70 }, lit: 'matrix', look: {}, scene: 'devo',
    fig: "正在分离的地区",
  },
  {
    kicker: '4.9', title: "对主权的挑战", sub: "解体、超国家机构与不断变化的气候",
    body: `
      <p class="lede">国家主权受到来自下方的挑战，即权力下放与解体；来自上方的挑战，即国家让渡部分权力的超国家组织；还有跨越边界的挑战，即没有任何国家能单独解决的问题，如气候变化。</p>
      <p><b>权力下放与解体。</b>苏联于${M.USSR.end}年沿着各加盟共和国的界线解体为${M.USSR.republics}个独立国家。南斯拉夫从${M.YUGO.from}年起分裂为${M.YUGO.states}个国家（斯洛文尼亚、克罗地亚、波斯尼亚和黑塞哥维那、塞尔维亚、黑山、北马其顿和科索沃），其间的战争带来了“种族清洗”和斯雷布雷尼察种族灭绝（1995）。捷克斯洛伐克于1993年和平分离。苏丹南部以非洲人为主，大多信奉基督教或万物有灵论，与阿拉伯人、穆斯林占多数的北部进行了几十年的战争；在${M.SSUDAN.vote}年的公投中，${M.SSUDAN.yes}%投票赞成脱离，南苏丹成为最新的联合国会员国。</p>
      <p><b>超国家组织</b>是由三个或更多国家组成的联合体，为了共同目标（贸易、防务、环境）而让渡部分主权。</p>
      <table class="data">
        <tr><th>组织</th><th>成立</th><th>成员</th></tr>
        ${M.SUPRA.map(o => `<tr><td>${o.name}</td><td>${o.y}</td><td>${o.n}${o.note ? ` (${o.note})` : ''}</td></tr>`).join('')}
      </table>
      <p><b>欧洲联盟</b>走得最远：商品、资本、服务和人员自由流动的单一市场；大多数成员国使用共同货币欧元；法律高于各国法律。它从1958年的六个成员国发展到${M.euCount(2019)}个，直到英国在${M.LEFT['United Kingdom']}年离开，此前2016年的公投主要围绕主权问题展开。北约是军事联盟，其成员承诺对一国的攻击就是对所有国家的攻击；非洲联盟和东盟协调政治与贸易；北极理事会汇集了八个北极国家。</p>
      <table class="data">
        <tr><th>加入欧洲经济共同体或欧盟</th><th></th></tr>
        ${Object.keys(M.EU).map(y => `<tr><td>${y}</td><td>${euIn(y)}</td></tr>`).join('')}
      </table>
      <p><b>气候变化。</b>海平面上升威胁着地势低洼的岛国（图瓦卢、基里巴斯、马尔代夫）的领土，引出了一个问题：一个国家在失去土地后能否继续存在；2023年，澳大利亚同意给予图瓦卢人迁往澳大利亚的权利。北极冰层融化开辟了新的航道和海底资源，北极国家对大陆架提出相互竞争的主张。</p>
      <p>图中：${red('red')}为每个国家，自其加入欧洲经济共同体或欧盟的那一年起（东德随${M.EAST_JOIN}年统一，英国在${M.LEFT['United Kingdom']}年后离开）；${blue('blue')}为站在它们之上的、因苏联、南斯拉夫和捷克斯洛伐克解体而诞生的国家；坐标纸上是数量变化。</p>`,
    cam: { target: [ST.sover, 1.0, 0.6], az: 0, el: 56, dist: 66 }, lit: 'eu', look: {}, scene: 'sover',
    fig: "欧洲，1950–2026",
  },
  {
    kicker: '4.10', title: "离心力和向心力的后果", sub: "是什么使国家分裂，又是什么使它维系在一起",
    body: `
      <p class="lede"><b>离心力</b>使国家分裂，并可能导致其失败；<b>向心力</b>使国家团结。国家能否维系，取决于两者之间的平衡，而这种平衡是会变化的。</p>
      <p><b>离心力</b>：<b>民族主义</b>，即一个民族对自身而非对国家的忠诚；<b>发展不平衡</b>，即一个地区繁荣而另一个被忽视；<b>无国家民族</b>和分离主义运动；宗教分裂；软弱或腐败的政府。当它们占上风时，国家可能解体，或成为<b>失败国家</b>，即无法再提供安全或基本服务、无法控制其领土的国家：1991年后的索马里，二十年没有有效的中央政府；因内战而分裂的也门和南苏丹；有时还有阿富汗。失败国家可能成为武装团体的避风港，并把难民送过边界。</p>
      <p><b>向心力</b>：作为共同公民认同的<b>民族主义</b>，通过旗帜、国歌、节日和国家叙事建立起来；<b>共享的机构</b>，教授同一种语言和历史的公立学校、法院、军队；<b>共享的基础设施</b>，把各地区彼此连接并与首都相连的公路、铁路和通信（美国州际公路系统，${M.INTERSTATE}年批准；中国的高速铁路网）；共同的外部威胁；以及各地区之间公平分享财富和权力。</p>
      <table class="data">
        <tr><th>离心力（分裂）</th><th>向心力（团结）</th></tr>
        <tr><td>民族主义、分离主义</td><td>公民民族主义、共同的认同</td></tr>
        <tr><td>发展不平衡</td><td>共享的基础设施和经济一体化</td></tr>
        <tr><td>国内的无国家民族</td><td>包容少数群体的制度（权力下放、联邦制）</td></tr>
        <tr><td>宗教或语言的分裂</td><td>共同的语言或对多种语言的包容</td></tr>
      </table>
      <p><b>后果。</b>同一个国家可以同时表现出两者。有四种官方语言的瑞士，靠联邦制、直接民主和强烈的公民认同维系在一起。分为荷兰语区和法语区的比利时，权力下放程度之深，使它在2010–2011年有541天没有民选政府。南斯拉夫在1980年之后，民族主义压倒了共同的认同，在战争中分崩离析。民族主义本身也有两面性：它使民族国家团结，却使多民族国家分裂。</p>
      <p>作为一种应对措施，<b>权力下放</b>可以导致两种结果：自治可能满足一个地区（苏格兰、加泰罗尼亚的自治章程），也可能助长更多要求。超国家合作可以把国家联结在一起，也可能像英国脱欧那样，以主权的名义引发反弹。</p>
      <p>图中是一个模型，不是数据：一个由六个地区组成的国家，有三个${red('red')}离心力向外拉，三个${blue('blue')}向心力向内推，各自时升时降；只要红色超过蓝色，国家就会裂开。</p>`,
    cam: { target: [ST.forces, 0, 0.4], az: 0, el: 52, dist: 46 }, lit: 'centrifugal', look: {}, scene: 'forces',
    fig: "离心力与向心力",
  },
];

export const PLATES = {
  states: { text: `世界各国，每个国家处于四种高度之一，使相邻的国家高度不同，每条边界都清晰可见：政区图。联合国有${M.UN.members}个会员国。`, facts: () => [["联合国会员国", `${M.UN.members}`], ['observers', M.UN.observers.join(', ')]] },
  example: { text: "本章涉及的国家，逐个出现：一个民族国家、一个多民族国家、最新的国家、一个联邦、一个单一制国家、一个分散型国家。", facts: s => { const e = M.coverNow(s.c); return [['state', e.name], ['', e.what]]; } },
  kurds: { text: `库尔德人占多数的土地，大致范围，横跨${M.KURDS.states.join(', ')}：一个人数可能有${M.KURDS.lo}–${M.KURDS.hi}百万、却没有国家的民族。`, facts: () => [['people', `约${M.KURDS.lo}–${M.KURDS.hi}百万（估计）`], ['states', M.KURDS.states.join(', ')]] },
  krg: { text: `伊拉克的库尔德斯坦地区：依据伊拉克${M.KURDS.krg}年宪法享有自治，拥有自己的议会和武装力量。其${M.KURDS.vote}年的独立公投未获承认。`, facts: () => [['autonomy', `${M.KURDS.krg} constitution`], ['referendum', `${M.KURDS.vote}：${M.KURDS.yes}%赞成`]] },
  ...Object.fromEntries(M.KINDS.map(k => [k.key, { text: `${k.name}：${{ nstate: "一个国家，一个民族（几乎）。", multinational: "一个国家，多个民族。", multistate: "一个民族分布在两个或更多国家。", stateless: "一个民族（红色），在几个国家中都是少数，却没有自己的国家。", autonomous: "一个国家的某个地区（升高），在某些事务上享有自治权。" }[k.key]}`, facts: () => [['example', k.eg], ["已绘制的国家", `${k.states}`]] }])),
  colonies: { text: "非洲的殖民统治：英国领地最高，法国次之，其他列强（德国、比利时、葡萄牙、意大利、西班牙）最低。德国殖民地在第一次世界大战后转交给委任统治国。", facts: s => { const y = M.afYear(s.c); return [['year', Y(y)], ["尚未独立", `${M.AF_STATES.length - M.afFree(y)}`]]; } },
  free: { text: "独立的非洲国家，各自从独立日开始；埃塞俄比亚和利比里亚始终独立（意大利在1936–1941年占领埃塞俄比亚）。", facts: s => { const y = M.afYear(s.c); return [['year', Y(y)], ['independent', `${M.afFree(y)} of ${M.AF_STATES.length}`], [`${M.YEAR_OF_AFRICA}`, `${M.inYear(M.YEAR_OF_AFRICA).length} states`]]; } },
  wsahara: { text: "西撒哈拉：1975年之前属西班牙，此后大部分由摩洛哥控制，波利萨里奥阵线也提出主张；是一个非自治领土，不是国家。", facts: () => [["西班牙统治至", '1975']] },
  shatter: { text: "作为破碎地带的中东：内部因宗教、民族和政治而分裂，并受到外部大国的争夺。", facts: () => [["所示国家", `${M.SHATTER.length}`]] },
  choke: { text: "咽喉要道：贸易必须通过的海峡和运河。谁控制其中之一，谁就对贸易拥有权力。", facts: s => { const k = M.chokeNow(s.c); return [['now', k.name], ['', k.what]]; } },
  tankers: { text: "经过咽喉要道的三条航线上的油轮：从波斯湾到东亚（霍尔木兹、马六甲）、到欧洲（霍尔木兹、曼德海峡、苏伊士、直布罗陀），以及美国墨西哥湾沿岸经巴拿马。", facts: () => M.ROUTES.map(r => [r.name, `所示油轮${r.ships}艘`]) },
  ...Object.fromEntries(M.BTYPES.map(b => [b.key, { text: `${b.name}边界，${b.note}：${b.eg}（${b.when}）。`, facts: () => [['type', b.name], ['example', b.eg], ['drawn', b.when]] }])),
  coast: { text: "一个沿海国家。它的海上区域从基线（沿海岸的低潮线）开始测量。", facts: () => [["海里", `${M.NMI} km`]] },
  terr: { text: `领海，至${M.UNCLOS.terr}海里：拥有主权，与陆地相同，外国船只享有无害通过权。毗连区，至${M.UNCLOS.contig}：海关、移民和污染方面的法律。`, facts: s => [['ship', `向外${Math.round(M.shipAt(s.c))}海里`], ['zone', M.zoneAt(M.shipAt(s.c))]] },
  eez: { text: `专属经济区，至${M.UNCLOS.eez}海里（UNCLOS，${M.UNCLOS.signed}）：只有沿海国家可以捕鱼并开采石油、天然气和矿产。`, facts: s => [['ship', `向外${Math.round(M.shipAt(s.c))}海里（${Math.round(M.shipAt(s.c) * M.NMI)}公里）`], ['zone', M.zoneAt(M.shipAt(s.c))]] },
  high: { text: "公海：在所有专属经济区之外，对所有国家开放。", facts: () => [] },
  ship: { text: "一艘从海岸驶出的外国船只：它能做什么取决于所处的区域。", facts: s => [['distance', `${Math.round(M.shipAt(s.c))} nmi`], ['zone', M.zoneAt(M.shipAt(s.c))]] },
  ...Object.fromEntries(M.STAGES.map(st => [st.key, { text: `一条边界${st.name}：${st.what}。`, facts: () => [['stage', `${M.STAGES.indexOf(st) + 1} of ${M.STAGES.length}`]] }])),
  voters: { text: `一个假设国家的选民：${M.VOTES.red}名红方、${M.VOTES.blue}名蓝方，分布在${M.GRID.cols * M.GRID.rows}个投票站辖区。`, facts: () => [['red', `${M.VOTES.red}`], ['blue', `${M.VOTES.blue}`]] },
  ...Object.fromEntries(M.PLANS.map((P, i) => [P.key, { text: `${P.name[0].toUpperCase() + P.name.slice(1)}: ${P.how}.`, facts: () => [["红党席位", `${S[i].red}`], ["蓝方席位", `${S[i].blue}`], ['districts', S[i].districts.map(d => `${d.red}–${d.blue}`).join(' · ')]] }])),
  seats: { text: "每种方案产生的席位，每个选区一个。", facts: s => { const P = M.PLANS[M.planNow(s.c).k], r = M.seats(P); return [['plan', P.name], ['red', `${r.red}`], ['blue', `${r.blue}`]]; } },
  federal: { text: `联邦制国家：地图上有${M.FEDERAL.length}个（另外还有${M.FED_SMALL.join(', ')}个）。它们的宪法在中央政府和各州之间划分权力。`, facts: () => [["在地图上", `${M.FEDERAL.length}`]] },
  devolved: { text: "向自己的地区下放了权力、但没有成为联邦的单一制国家。", facts: () => M.DEVOLVED.map(d => [d.country, d.what]) },
  unitary: { text: "单一制国家：权力从中央向外流向只拥有中央所借权力的各省。", facts: () => [['example', 'France']] },
  federation: { text: "联邦制国家：宪法赋予各州自己的权力，权力双向流动。", facts: () => [['example', "美国、德国、印度"]] },
  ...Object.fromEntries(M.DEVO.map(r => [r.key, { text: `${r.name}: ${r.what}.`, facts: () => [['factors', r.f.map(i => M.FACTORS[i]).join(', ')]] }])),
  matrix: { text: "每个地区适用哪些权力下放的因素：适用的地方为红色方块。大多数地区是几种因素的结合。", facts: s => { const r = M.DEVO[M.devoNow(s.c).k]; return [['region', r.name], ['factors', r.f.map(i => M.FACTORS[i]).join(', ')]]; } },
  eu: { text: "欧洲联盟（1993年前为欧洲经济共同体），每个国家自其加入起；东德随1990年的统一；英国于2020年离开。", facts: s => { const y = M.euYear(s.c); return [['year', Y(y)], ['members', `${M.euCount(y)}`]]; } },
  newstates: { text: "因苏联（1991）、南斯拉夫（1991年起）和捷克斯洛伐克（1993）解体而诞生的国家。", facts: s => { const y = M.euYear(s.c); return [['year', Y(y)], ["地图上的新国家", `${M.newCount(y)}`]]; } },
  count: { text: "各年份的欧洲经济共同体和欧盟成员国。", facts: s => [['members', `${M.euCount(M.euYear(s.c))}`]] },
  state: { text: "一个由六个地区组成的国家。只要向心力（蓝色）超过离心力（红色），它就能维系；力量大小仅为示意。", facts: s => { const x = M.sums(s.c); return [['centrifugal', x.out.toFixed(1)], ['centripetal', x.inn.toFixed(1)]]; } },
  centrifugal: { text: "离心力使国家分裂：民族主义、发展不平衡、无国家民族和分离主义。", facts: s => M.FORCES.filter(f => f.pal === 'red').map(f => [f.name, M.pull(f, s.c).toFixed(1)]) },
  centripetal: { text: "向心力使国家团结：作为共同认同的民族主义、共享的基础设施、共享的机构。", facts: s => M.FORCES.filter(f => f.pal === 'blue').map(f => [f.name, M.pull(f, s.c).toFixed(1)]) },
};
function Y(y) { return `${Math.floor(y)}`; }
