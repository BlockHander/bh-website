// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const ev = (es, y) => { let e = null; for (const x of es) if (x[0] <= y) e = x; return e; };

export const PAGES = [
  {
    kicker: "第 9 章", title: "伊斯兰教、非洲与美洲", sub: "约公元 600–1500 年",
    body: `
      <p class="lede">罗马的西部帝国分崩离析之时，别处兴起了伟大的文明：西南亚有了新的信仰和帝国，西非有了贸易帝国，美洲有了石头建成的城市。</p>
      <p>公元 ${M.MUHAMMAD.hijra} 年，一位名叫穆罕默德的商人带着追随者离开麦加前往麦地那。大约一个世纪之内，从西班牙到印度的土地都处在穆斯林的统治之下，他所传的宗教<b>伊斯兰教</b>也在这些地方传播开来。在西非，<b>加纳</b>和<b>马里</b>的国王靠穿越撒哈拉运来的黄金变得富有。在美洲，<b>玛雅人</b>、<b>阿兹特克人</b>和<b>印加人</b>建造了城市、道路和历法，与非洲、亚洲和欧洲完全没有来往。</p>
      <p>图中用 ${red('red')} 显示随着年代推移穆斯林统治的土地，从 ${M.MUHAMMAD.died} 的阿拉伯半岛，到 ${M.SPREAD[2].y} 前的西班牙和中亚。</p>`,
    cam: { target: camAt('islam', 30, 28), az: 0, el: 62, dist: 84 }, lit: 'rule', look: { mali: 0 }, scene: 'islam',
    fig: "穆斯林的统治从阿拉伯半岛扩展",
  },
  {
    kicker: '9.1', title: "伊斯兰教的兴起", sub: "穆罕默德与五功",
    body: `
      <p class="lede">穆罕默德约在公元 ${M.MUHAMMAD.born} 年出生于麦加，这是阿拉伯半岛上的一座商业城镇。穆斯林相信，从约 ${M.MUHAMMAD.first} 起，真主通过天使吉卜利勒向他传达启示。这些启示后来被记录下来，成为伊斯兰教的圣书<b>《古兰经》</b>。</p>
      <p>穆罕默德教导说，神只有一位（安拉，阿拉伯语中“神”的意思）。麦加的许多领袖靠朝拜城里众多神灵的朝圣者赚钱，因此反对他。${M.MUHAMMAD.hijra}，他和追随者迁到麦地那。这次迁徙叫做<b>希吉拉</b>，是伊斯兰历的第 1 年。到 ${M.MUHAMMAD.mecca}，穆罕默德回到麦加，他在 ${M.MUHAMMAD.died} 去世时，阿拉伯半岛大部分地区已信奉伊斯兰教。</p>
      <p>伊斯兰教与犹太教和基督教有许多共同的先知，其中有亚伯拉罕、摩西和耶稣。它的修行概括为<b>五功</b>：</p>
      <table class="data">
        ${M.PILLARS.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>`,
    cam: { target: camAt('islam', 40, 23), az: 0, el: 64, dist: 26 }, lit: 'hijra', look: { mali: 0 }, scene: 'islam',
    fig: "从麦加到麦地那，622 年",
  },
  {
    kicker: '9.2', title: "哈里发国家", sub: "一个由许多民族组成的帝国",
    body: `
      <p class="lede">穆罕默德去世后，他的追随者推选出称为<b>哈里发</b>（“继承人”）的领袖。阿拉伯军队很快从衰弱的拜占庭帝国和波斯帝国手中夺取了叙利亚、伊拉克、埃及和波斯。</p>
      <ul class="rules">
        <li>关于由谁来领导的分歧，使穆斯林分成了<b>逊尼派</b>和<b>什叶派</b>，这是今天伊斯兰教的两大派别。</li>
        <li><b>倭马亚</b>哈里发定都大马士革。到${M.SPREAD[2].y}，他们的帝国从西班牙一直延伸到印度河。</li>
        <li>${M.ABBASID.from}，<b>阿拔斯</b>王朝掌权，并于${M.ABBASID.baghdad}建起新都<b>巴格达</b>。那里的学者在智慧宫等地方翻译希腊、波斯和印度的书籍，并在此基础上有所创新。</li>
        <li>数学家${M.KHWARIZMI}写了一本书，“<b>代数</b>”这个词就来自这本书；穆斯林学者还把我们称为阿拉伯数字的印度数字传播开来。</li>
      </ul>
      <p>大多数被征服的人可以保留自己的宗教。基督徒和犹太人作为“有经人”，缴纳一种特别税，不必服兵役。久而久之，许多人皈依了伊斯兰教，阿拉伯语也成了学术的语言。</p>`,
    cam: { target: camAt('islam', 30, 28), az: 0, el: 62, dist: 84 }, lit: 'wisdom', look: { mali: 0 }, scene: 'islam',
    fig: "从西班牙到印度河",
  },
  {
    kicker: '9.3', title: "黄金与盐", sub: "横跨撒哈拉的贸易",
    body: `
      <p class="lede">撒哈拉是世界上最大的热带沙漠。骆驼商队穿过沙漠，在北非和西非之间做买卖。</p>
      <p>西非有${red('gold')}，却缺少盐。撒哈拉有${blue('salt')}，南方炎热地区的人需要盐来保持健康，也要用盐防止食物变质。商人在中途相会，黄金运往北方，盐运往南方，就像图中那样。</p>
      <p><b>加纳</b>王国（不是今天的加纳国）靠对这种贸易征税变得富有。国王控制着黄金贸易，并对每一批运进来的盐收税。阿拉伯作家称它为“黄金之地”。</p>
      <p>商人也带来了思想。穆斯林商人把伊斯兰教带到西非的贸易城镇，许多统治者和城里人成了穆斯林。</p>`,
    cam: { target: camAt('sahara', -2, 22), az: 0, el: 62, dist: 52 }, lit: 'caravan', look: { mali: 0 }, scene: 'sahara',
    fig: "黄金向北，盐向南",
  },
  {
    kicker: '9.4', title: "马里帝国", sub: "松迪亚塔与曼萨·穆萨",
    body: `
      <p class="lede">加纳衰落后，尼日尔河沿岸兴起了一个新帝国。大约在${M.MALI.from}，一位名叫<b>松迪亚塔</b>的首领建立了<b>马里</b>帝国。它控制着金矿和贸易城镇，比加纳更加强大。</p>
      <p>马里最有名的统治者<b>曼萨·穆萨</b>是穆斯林。${M.MUSA.hajj}，他前往麦加朝圣，随行的有数千人，还有驮着黄金的骆驼。他在开罗送出了大量黄金，使那里的金价多年下跌。欧洲的地图绘制者开始把马里画上地图。</p>
      <p>曼萨·穆萨带回了学者和建筑师。他在<b>廷巴克图</b>建造了一座大清真寺，约在${M.MUSA.mosque}建成，这座城市成了伊斯兰学术的中心，有藏着手抄书的图书馆。</p>
      <p>在图中，${red('red')}马里从核心地区向外扩展，然后曼萨·穆萨动身前往麦加。</p>`,
    cam: { target: camAt('sahara', 10, 21), az: 0, el: 62, dist: 70 }, lit: 'musa', look: { mali: 1 }, scene: 'mali',
    fig: "马里，以及通往麦加之路",
  },
  {
    kicker: '9.5', title: "玛雅人", sub: "雨林中的城邦",
    body: `
      <p class="lede">玛雅人生活在今天墨西哥南部和危地马拉一带。他们的城市在<b>古典时期</b>最为兴盛，时间约从${M.MAYA.from}到公元${M.MAYA.classicEnd}。</p>
      <ul class="rules">
        <li>玛雅人从来不是一个统一的帝国。每个城邦，比如蒂卡尔，都有自己的国王，城邦之间常常打仗。</li>
        <li>他们建造石砌的<b>金字塔</b>，顶上有神庙，还建了球场和宫殿。</li>
        <li>他们种玉米、豆子和南瓜，在森林里开垦田地，还修建了高台田和梯田。</li>
        <li>他们的祭司观测天空，制定了精确的<b>历法</b>，并用符号表示<b>零</b>。</li>
        <li>他们有完整的<b>象形文字</b>书写系统，刻在石碑上，也画在书里。</li>
      </ul>
      <p>大约${M.MAYA.classicEnd}以后，人们离开了南方的大城市，可能是因为干旱、战争和耕地太少。北方的玛雅城市延续了下来，今天这一地区仍生活着数百万玛雅人。</p>`,
    cam: { target: camAt('am', -92, 17), az: 0, el: 62, dist: 34 }, lit: 'maya', look: { mali: 0 }, scene: 'am',
    fig: "玛雅人",
  },
  {
    kicker: '9.6', title: "阿兹特克人", sub: "湖中之城",
    body: `
      <p class="lede">墨西卡人，后来被称为阿兹特克人，作为贫穷的流浪者来到墨西哥谷地。大约在${M.AZTEC.founded}，他们在特斯科科湖的一座岛上建立了<b>特诺奇蒂特兰</b>。</p>
      <p>他们修建<b>浮田</b>来获得更多土地：把湖底的淤泥堆成小块田地，用篱笆和树固定住，就像图中那样。这些田地非常肥沃，一年可以收获好几次。堤道把小岛和湖岸连了起来。</p>
      <p>${M.AZTEC.alliance}，墨西卡人与另外两座城市结成三方联盟，开始征服邻近的民族。被征服的民族必须进贡<b>贡品</b>：粮食、布匹、羽毛、黄金，还有用来祭神的俘虏。到${M.AZTEC.height}，特诺奇蒂特兰已是世界上最大的城市之一。</p>
      <p>那一年，埃尔南·科尔特斯率领的西班牙人到来了。在痛恨阿兹特克统治的各民族帮助下，加上天花等疾病的作用，他们在${M.AZTEC.fall}攻下了特诺奇蒂特兰。</p>`,
    cam: { target: [ST.city, 0, 0.6], az: 0, el: 44, dist: 30 }, lit: 'chinampas', look: { mali: 0 }, scene: 'city',
    fig: "特诺奇蒂特兰和它的浮田",
  },
  {
    kicker: '9.7', title: "印加人", sub: "安第斯山中的帝国",
    body: `
      <p class="lede">印加起初是安第斯山脉高处<b>库斯科</b>周围的一个小王国。从${M.INCA.pachacuti}起，统治者<b>帕查库提</b>、他的儿子和孙子征服了一个帝国，沿南美洲西部绵延约 4,000 km。</p>
      <ul class="rules">
        <li>一张${red('roads')}网络，总长约${M.INCA.roadKm.toLocaleString('en-US')} km，穿过高山和沙漠，沿途有索桥、仓库和接力传信的跑步信使。</li>
        <li>印加人没有文字。官员们用<b>奇普</b>记事，这是打了结的绳子，绳结大多代表数字。</li>
        <li>农民在陡峭的山坡上开出<b>梯田</b>，种植土豆和玉米。</li>
        <li>人们不用钱纳税，而是为国家服劳役，叫作<b>米塔</b>：修路、耕种国家的土地或当兵。</li>
      </ul>
      <p>${M.INCA.fall - 1}，弗朗西斯科·皮萨罗率领的西班牙人到来时，印加正在发生内战，两兄弟都声称自己应当继承王位。到${M.INCA.fall}，他们俘虏并杀死了印加统治者，占领了库斯科。</p>`,
    cam: { target: camAt('am', -86, 0), az: 0, el: 62, dist: 82 }, lit: 'road', look: { mali: 0 }, scene: 'am',
    fig: "美洲的三个文明",
  },
];

export const PLATES = {
  islamland: { text: "西南亚、北非和南欧，最早的哈里发国就在这里统治。", facts: () => [] },
  rule: { text: "到图中所示年份为止，穆斯林统治下的土地。", facts: s => { const e = M.islEvent(s.c); return [['year', `${Math.round(M.islYear(s.c))} CE`], ['latest', e ? e[1] : "穆罕默德第一次得到启示之前"]]; } },
  hijra: { text: "希吉拉：穆罕默德和他的追随者从麦加迁往麦地那。伊斯兰历由此开始。", facts: () => [['year', `${M.MUHAMMAD.hijra} CE`]] },
  cities: { text: "麦加和麦地那，伊斯兰教的圣城；大马士革和巴格达，哈里发的首都；穆斯林统治下西班牙的科尔多瓦。", facts: () => [["巴格达建城", `${M.ABBASID.baghdad} CE`]] },
  wisdom: { text: "巴格达的书籍：学者们翻译希腊、波斯和印度的科学著作，并写出新的著作。", facts: () => [["阿拔斯王朝始于", `${M.ABBASID.from} CE`]] },
  saharaland: { text: "北非和西非，中间隔着撒哈拉。", facts: () => [] },
  ghana: { text: "加纳：靠对黄金和盐的贸易征税而富有的帝国。", facts: () => [['capital', "可能是库姆比·萨莱"]] },
  mali: { text: "马里：由松迪亚塔建立，统治着尼日尔河流域的金矿和贸易城镇。", facts: s => [['year', `${Math.round(M.maliYear(s.c))} CE`]] },
  caravan: { text: "横穿撒哈拉的商队之路，从西吉勒马萨经塔加扎的盐矿到廷巴克图。", facts: () => [] },
  gold: { text: "来自西非金矿的黄金，向北运到北非，再运往欧洲。", facts: () => [] },
  salt: { text: "来自塔加扎的盐，向南运去，那里盐很少，又很需要。", facts: () => [] },
  places: { text: "商队路线两端的城镇。", facts: () => [] },
  musa: { text: "曼萨·穆萨前往麦加的朝圣之旅，途经开罗。", facts: () => [['year', `${M.MUSA.hajj}`], ['reign', `约${M.MUSA.reign[0]}–${M.MUSA.reign[1]}年`]] },
  amland: { text: "中美洲和南美洲。", facts: () => [] },
  maya: { text: "玛雅城邦。", facts: () => [["古典时期", `约公元 ${M.MAYA.from}–${M.MAYA.classicEnd} 年`]] },
  aztec: { text: "阿兹特克帝国，由特诺奇蒂特兰统治。", facts: () => [["三国同盟", `${M.AZTEC.alliance}`], ['fell', `${M.AZTEC.fall}`]] },
  inca: { text: "印加帝国，由库斯科统治。", facts: () => [["开始征服", `${M.INCA.pachacuti}`], ['fell', `${M.INCA.fall}`]] },
  road: { text: "沿安第斯山的印加道路，是一个大得多的道路网的主干。", facts: () => [["道路总长", `约${M.INCA.roadKm.toLocaleString('en-US')}公里`]] },
  amcities: { text: "三座都城：蒂卡尔、特诺奇蒂特兰和库斯科。", facts: s => { const e = ev(M.AM_EVENTS, M.amYear(s.c)); return [['year', `${Math.round(M.amYear(s.c))} CE`], ['latest', e ? e[1] : '']]; } },
  lake: { text: "特斯科科湖，特诺奇蒂特兰周围的浅湖。", facts: () => [] },
  island: { text: "特诺奇蒂特兰，由堤道与湖岸相连。", facts: () => [['founded', `about ${M.AZTEC.founded}`]] },
  templo: { text: "城中心的大神庙：顶上有两座神殿的金字塔。", facts: () => [] },
  chinampas: { text: "浮田：向湖中延伸的肥沃泥土田地，种玉米、豆子和南瓜。", facts: s => [['now', M.cityStep(s.c)]] },
};
