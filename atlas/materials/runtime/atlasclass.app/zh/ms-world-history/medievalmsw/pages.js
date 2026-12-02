// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const pct = x => `${Math.round(x * 100)}%`;

export const PAGES = [
  {
    kicker: "第11章", title: "中世纪的欧洲与日本", sub: "约 500–1350 年",
    body: `
      <p class="lede">西罗马帝国在 476 年灭亡后，欧洲分裂成许多小王国。接下来的一千年称为<b>中世纪</b>，也叫中古时期：它介于古罗马和现代世界之间。</p>
      <p>没有强大的中央政府，欧洲人就在土地和忠诚的基础上建立了新秩序，称为<b>封建制度</b>，基督教会成了唯一遍及各地的机构。在欧亚大陆的另一端，日本向中国和朝鲜半岛学习，然后建立了自己的社会，有天皇、将军和武士，与欧洲的领主和骑士非常相似。</p>
      <p>图中展示的是：法兰克国王<b>查理曼</b>在 ${red('red')} 年从首都亚琛出发建立帝国，以及他死后帝国如何分裂。</p>`,
    cam: { target: camAt('eu', 12, 48), az: 0, el: 62, dist: 58 }, lit: 'empire', look: { plague: 0, jp: 0 }, scene: 'eu',
    fig: "查理曼帝国",
  },
  {
    kicker: '11.1', title: "罗马之后的欧洲", sub: "查理曼帝国",
    body: `
      <p class="lede">日耳曼人在旧罗马的土地上建立了王国。其中最强大的是<b>法兰克人</b>，他们居住在今天的法国和德国一带。</p>
      <p><b>查理曼</b>在 ${M.CHARLES.king} 年成为法兰克国王。他征服了西欧的大部分地区，并一路传播基督教。${M.CHARLES.crowned} 年圣诞节那天，教皇利奥三世在罗马为他加冕称帝：自罗马灭亡以来，西欧第一次有了皇帝，而且是教皇为他加冕的。</p>
      <ul class="rules">
        <li>他派官员去检查替他治理土地的贵族。</li>
        <li>他创办学校，让僧侣抄写古书，所以许多古代知识得以保存。</li>
      </ul>
      <p>他在 ${M.CHARLES.died} 年去世后，帝国没能维持下去。${M.CHARLES.verdun} 年的《凡尔登条约》由他的三个孙子瓜分了帝国：${M.VERDUN.map(([n, , p]) => p === 'red' ? red(n) : p === 'blue' ? blue(n) : `${n} (gray)`).join(', ')}。西法兰克和东法兰克后来逐渐发展成法国和德国。与此同时，来自斯堪的纳维亚的维京海盗袭击海岸和河流沿岸，人们便向当地领主寻求保护。</p>`,
    cam: { target: camAt('eu', 7, 47), az: 0, el: 62, dist: 44 }, lit: 'verdun', look: { plague: 0, jp: 0 }, scene: 'eu',
    fig: "凡尔登分割帝国",
  },
  {
    kicker: '11.2', title: "封建制度", sub: "以土地换忠诚",
    body: `
      <p class="lede"><b>封建制度</b>是一种交换制度：用土地换取忠诚和兵役。</p>
      <table class="data">
        <tr><th>等级</th><th>职责</th></tr>
        ${M.RANKS.map(R => `<tr><td>${R.eu}</td><td>${R.euWhat}</td></tr>`).join('')}
      </table>
      <p>授予土地的人是<b>领主</b>；接受土地的人是他的<b>封臣</b>，那块土地叫<b>封地</b>。封臣宣誓效忠，并承诺为领主作战。图中，${red('fiefs')} 沿金字塔向下传递，${blue('service')} 则向上回报。</p>
      <p>骑士从小接受骑马作战的训练，并要遵守一套叫<b>骑士精神</b>的荣誉准则：勇敢、忠诚，保护教会和弱者。</p>`,
    cam: { target: [ST.feudal - 1.4, 2.2, 0], az: 0, el: 12, dist: 30 }, lit: 'fiefs', look: { plague: 0, jp: 0 }, scene: 'feudal',
    fig: "封地向下，服务向上",
  },
  {
    kicker: '11.3', title: "庄园与教会", sub: "中世纪的日常生活",
    body: `
      <p class="lede">中世纪欧洲的大多数人是农民，他们住在<b>庄园</b>里：庄园是领主的地产，有他的住宅、村庄、田地、磨坊和教堂。</p>
      <ul class="rules">
        <li>许多农民是<b>农奴</b>。他们不是奴隶，但没有领主的允许不能离开庄园，而且除了种自己的地，还要为领主耕种。</li>
        <li>在<b>三圃制</b>下，一块田秋季播种，一块春季播种，另一块休耕休息。如图所示，田地每年轮换，所以土壤能保持肥沃。</li>
        <li>庄园几乎自己生产所需的一切。贸易很少，货币也很少。</li>
      </ul>
      <p><b>罗马天主教会</b>是生活的中心。教皇在罗马领导教会，神父为人们施洗、证婚和主持葬礼。每个人都要向教会缴纳<b>什一税</b>，即收成的十分之一（${pct(M.TITHE)}）。修道院里的僧侣和修女祈祷、照顾病人，并用手抄写书籍。</p>`,
    cam: { target: [ST.manor - 0.5, 0, 0], az: 0, el: 42, dist: 34 }, lit: 'church', look: { plague: 0, jp: 0 }, scene: 'manor',
    fig: "一座庄园和它的三块田",
  },
  {
    kicker: '11.4', title: "十字军东征", sub: "为圣地而战",
    body: `
      <p class="lede">耶路撒冷是犹太教徒、基督徒和穆斯林共同的圣城。1000 年代，信奉伊斯兰教的塞尔柱突厥人占领了西南亚的大部分地区，并威胁拜占庭帝国。</p>
      <p>拜占庭皇帝向教皇求助。${M.CRUSADE.called} 年，教皇乌尔班二世在法国的克莱蒙号召基督徒夺回圣地。成千上万的人响应。这次<b>第一次十字军东征</b>向君士坦丁堡进发，经过安纳托利亚和安条克，在 ${M.CRUSADE.jerusalem} 年攻占耶路撒冷，杀死了城中许多人。</p>
      <p>十字军在沿海建立了一些小的${red("十字军国家")}。后来的几次十字军东征大多失败：穆斯林领袖萨拉丁在 ${M.CRUSADE.saladin} 年重新夺回耶路撒冷。</p>
      <p>十字军东征使基督徒和穆斯林之间留下了长久的不信任，也使欧洲的犹太人社区遭到攻击。它也促进了贸易：欧洲人回国后想要东方的香料、糖和丝绸，运送这些货物的意大利港口城市因此富裕起来。</p>`,
    cam: { target: camAt('cru', 20, 39), az: 0, el: 62, dist: 62 }, lit: 'crusade', look: { plague: 0, jp: 0 }, scene: 'cru',
    fig: "从克莱蒙到耶路撒冷，1095–1099",
  },
  {
    kicker: '11.5', title: "《大宪章》与黑死病", sub: "对国王的限制；改变欧洲的瘟疫",
    body: `
      <p class="lede">${M.MAGNA} 年，英格兰贵族迫使约翰王接受了<b>《大宪章》</b>（“Great Charter”）。它规定国王也必须遵守法律：没有议事会同意，他不能夺取财产或征收某些税，自由人未经合法审判也不能被关押。</p>
      <p>1200 年代后期，英格兰国王开始召集贵族和城镇代表开会，这些会议后来发展成<b>议会</b>。这是走向有限政府的早期步骤。</p>
      <p>随后灾难降临。<b>黑死病</b>是一种瘟疫，由老鼠身上的跳蚤传播，也会人传人。它在 1347 年乘黑海来的船只到达西西里。到 1351 年，它已席卷整个欧洲（如图所示），夺去了大约三分之一到一半欧洲人的生命。</p>
      <p>死了这么多人，劳动力变得很少。幸存的农民可以要求更高的工钱，或者搬到城镇去，农奴制因此削弱。许多人对无法阻止瘟疫的教会失去了信心。</p>`,
    cam: { target: camAt('eu', 12, 48), az: 0, el: 62, dist: 58 }, lit: 'plague', look: { plague: 1, jp: 0 }, scene: 'plague',
    fig: "黑死病，1347–1351",
  },
  {
    kicker: '11.6', title: "早期日本", sub: "善于借鉴和改造的岛国",
    body: `
      <p class="lede">日本是朝鲜半岛和中国沿海外的一串岛屿。大约 ${pct(M.JAPAN.mountains)} 是山地，所以人们居住在狭窄的平原和海岸边，大海既保护他们，也养活他们。</p>
      <ul class="rules">
        <li>日本最古老的宗教<b>神道</b>崇敬<b>神灵</b>，即自然中的精灵，如山、树和河流，以及祖先的灵魂。</li>
        <li>500 年代中叶，<b>佛教</b>从朝鲜半岛传入。许多日本人在信奉神道的同时也信佛教。</li>
        <li><b>圣德太子</b>（${M.JAPAN.shotoku[0]}–${M.JAPAN.shotoku[1]}）派学者前往中国。相传他在 ${M.JAPAN.constitution} 年写下《十七条宪法》，这是以佛教和儒家思想为基础、给官员的规则。</li>
        <li>日本采用了汉字，并按照中国都城的格局建造自己的都城。</li>
      </ul>
      <p>从 ${M.JAPAN.heian} 年起是<b>平安时代</b>，天皇在平安京（今京都）的宫廷崇尚诗歌、华服和礼仪。宫中女官<b>紫式部</b>在 1000 年代初写下了<i>《源氏物语》</i>，常被称为世界上第一部小说。</p>`,
    cam: { target: camAt('japan', 134, 37.5), az: 0, el: 62, dist: 44 }, lit: 'buddhism', look: { plague: 0, jp: 0 }, scene: 'japan',
    fig: "日本与来自朝鲜半岛的路",
  },
  {
    kicker: '11.7', title: "将军与武士", sub: "封建日本，以及它与欧洲的比较",
    body: `
      <p class="lede">宫廷在享受诗歌的时候，乡间的贵族建立了私人军队。${M.JAPAN.kamakura} 年，经过一场内战，<b>源赖朝</b>在镰仓建立了军事政府。${M.JAPAN.shogun} 年，天皇封他为<b>将军</b>，即最高统帅。天皇仍然在位，但在之后近七个世纪的大部分时间里，是将军在统治。</p>
      <p>日本的武士叫<b>武士</b>（samurai）。他们侍奉一位领主，并遵守后来称为<b>武士道</b>的准则，意思是“武士之道”：忠于领主、勇敢，荣誉重于生命。${M.JAPAN.mongols[0]} 年和 ${M.JAPAN.mongols[1]} 年，武士和大风暴击退了蒙古的入侵。</p>
      <table class="data">
        <tr><th>欧洲</th><th>日本</th></tr>
        ${M.RANKS.map(R => `<tr><td>${R.eu}</td><td>${R.jp}</td></tr>`).join('')}
      </table>
      <p>两种制度都是以土地换取忠诚和服务，也都有遵守荣誉准则的武士阶层。但日本天皇即使没有权力，仍被视为神圣，而且日本的佛教和神道没有像教皇那样的唯一领袖。</p>`,
    cam: { target: [ST.feudal - 1.4, 2.2, 0], az: 0, el: 12, dist: 30 }, lit: 'knights', look: { plague: 0, jp: 1 }, scene: 'feudal',
    fig: "封建日本",
  },
];

export const PLATES = {
  euland: { text: "欧洲，从爱尔兰到俄罗斯平原。", facts: () => [] },
  empire: { text: "查理曼帝国，从首都亚琛向外扩展。", facts: s => { const e = M.empEvent(s.c); return [['year', `${Math.round(M.empYear(s.c))} CE`], ['latest', e ? e[1] : "查理曼之前的法兰克人"]]; } },
  verdun: { text: "《凡尔登条约》把帝国分给了查理曼的三个孙子。", facts: () => M.VERDUN.map(([n, who]) => [n, who]) },
  plague: { text: "黑死病依次到达各地。日期仅为示意。", facts: s => [['year', `${Math.floor(M.plagueYear(s.c))}`], ['deaths', "大约三分之一到一半的欧洲人"]] },
  magna: { text: "英格兰，约翰王在兰尼米德接受了《大宪章》。", facts: () => [['sealed', `${M.MAGNA}`]] },
  king: { text: "最上层：欧洲是国王；在日本，天皇在位而将军统治。", facts: () => [["欧洲", M.RANKS[0].euWhat], ['Japan', M.RANKS[0].jpWhat]] },
  lords: { text: "欧洲的领主，日本的大名：大土地所有者。", facts: () => [["欧洲", M.RANKS[1].euWhat], ['Japan', M.RANKS[1].jpWhat]] },
  knights: { text: "欧洲的骑士，日本的武士：宣誓效忠领主的武士。", facts: () => [["欧洲", M.RANKS[2].euWhat], ['Japan', M.RANKS[2].jpWhat]] },
  peasants: { text: "大多数人：耕种土地的农民。", facts: () => [["欧洲", M.RANKS[3].euWhat], ['Japan', M.RANKS[3].jpWhat]] },
  fiefs: { text: "封地：领主授予封臣的土地。", facts: s => [['now', M.feudStep(s.c)]] },
  service: { text: "封臣要回报的：忠诚、士兵、劳役和粮食。", facts: s => [['now', M.feudStep(s.c)]] },
  crops: { text: "三块田：秋季作物、春季作物和休耕，每年轮换。", facts: s => [0, 1, 2].map(f => [`field ${f + 1}`, M.FIELDS[M.fieldRole(f, M.manorYear(s.c))]]) },
  lordhouse: { text: "庄园主宅，领主的家。", facts: () => [] },
  village: { text: "农奴的小屋。", facts: () => [] },
  church: { text: "教区教堂，每个家庭都要向它缴纳什一税。", facts: () => [['tithe', `收成的十分之一（${pct(M.TITHE)}）`]] },
  mill: { text: "领主的磨坊。农奴要付给他谷物，才能磨自己的谷物。", facts: () => [] },
  serfs: { text: "农奴：被束缚在庄园里，既耕领主的田，也耕自己的田。", facts: () => [] },
  cruland: { text: "欧洲和西南亚，从法国到圣地。", facts: () => [] },
  crusade: { text: "第一次十字军东征的路线。", facts: s => [['year', `${Math.floor(M.crusYear(s.c))}`]] },
  states: { text: "地中海东岸沿海的十字军国家。", facts: () => [["攻占耶路撒冷", `${M.CRUSADE.jerusalem}`], ["被萨拉丁夺回", `${M.CRUSADE.saladin}`]] },
  byzantium: { text: "拜占庭帝国，即东罗马帝国，以君士坦丁堡为首都。", facts: () => [] },
  crucities: { text: "十字军路线上的地点。", facts: () => [] },
  jpland: { text: "日本、朝鲜半岛和中国的边缘。", facts: () => [] },
  japan: { text: "日本：四个主要岛屿和数千个小岛。", facts: () => [['mountains', `约占国土的 ${pct(M.JAPAN.mountains)}`]] },
  korea: { text: "朝鲜半岛，连接中国和日本的桥梁。", facts: () => [] },
  buddhism: { text: "佛教从朝鲜半岛的百济国传入。", facts: () => [['arrived', 'mid-500s']] },
  capitals: { text: "日本的都城：奈良，然后是平安京（京都），再是将军的镰仓。", facts: s => { const e = M.jpEvent(s.c); return [['year', `${Math.round(M.jpYear(s.c))} CE`], ['latest', e ? e[1] : '']]; } },
};
