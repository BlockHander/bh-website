// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const list = a => a.length > 1 ? `${a.slice(0, -1).join(', ')} and ${a.at(-1)}` : a[0];

export const PAGES = [
  {
    kicker: "第 12 章", title: "文艺复兴、宗教改革与探险", sub: "约 1350–1650 年",
    body: `
      <p class="lede">黑死病之后，欧洲变化很快。在意大利富裕的城市里，艺术家和学者回头从古希腊和古罗马寻找新思想。这场学问和艺术的复兴叫<b>文艺复兴</b>（Renaissance），在法语中是“重生”的意思。</p>
      <p>一位德国金匠学会印刷书籍后，新思想传播得很快。印刷的《圣经》和小册子帮助一位名叫马丁·路德的修士在<b>宗教改革</b>中使西欧的教会分裂。而欧洲水手为了寻找通往亚洲香料的海路，横渡大洋，永远地把世界的两半连在了一起。</p>
      <p>图中展示了文艺复兴开始的地方：${red("意大利城邦")}。</p>`,
    cam: { target: camAt('eu', 10, 47), az: 0, el: 62, dist: 48 }, lit: 'italy', look: { reform: 0, ex: 0 }, scene: 'eu',
    fig: "意大利，文艺复兴开始的地方",
  },
  {
    kicker: '12.1', title: "意大利城邦", sub: "贸易、银行和赞助人",
    body: `
      <p class="lede">意大利不是一个国家，而是许多独立的<b>城邦</b>。它们与地中海东部的贸易（在十字军东征的推动下）使它们成为欧洲最富有的地方之一。</p>
      <table class="data">
        ${M.CITIES.map(c => `<tr><td>${c.name}</td><td>${c.what}</td></tr>`).join('')}
      </table>
      <p>在佛罗伦萨，<b>美第奇</b>家族靠银行业致富。从 ${M.MEDICI.cosimo} 年起，科西莫·德·美第奇掌控了这座城市的政府，他的孙子洛伦佐在 ${M.MEDICI.lorenzoDied} 年去世，以<b>赞助人</b>闻名：赞助人就是出钱请艺术家和学者工作的人。富有的家族、商人和教皇争相用漂亮的建筑和艺术品装点自己的城市。</p>`,
    cam: { target: camAt('eu', 11, 44), az: 0, el: 62, dist: 32 }, lit: 'cities', look: { reform: 0, ex: 0 }, scene: 'eu',
    fig: "意大利的城邦",
  },
  {
    kicker: '12.2', title: "人文主义与文艺复兴艺术", sub: "回望希腊和罗马",
    body: `
      <p class="lede">文艺复兴时期的学者研究古希腊和古罗马的著作。这场<b>人文主义</b>运动重视人的能力、历史、诗歌和哲学的研究，也重视今生今世，而不只是来世。</p>
      <ul class="rules">
        <li>艺术家运用<b>透视法</b>，把远处的东西画得更小，使平面的画看起来有深度，并研究人体，把人画得真实。</li>
        <li><b>列奥纳多·达·芬奇</b>（${M.ART.leonardo[0]}–${M.ART.leonardo[1]}）画了<i>《蒙娜丽莎》</i>和<i>《最后的晚餐》</i>，并在笔记本里写满了解剖学研究和机械设计。</li>
        <li><b>米开朗基罗</b>雕刻了<i>《大卫》</i>像（${M.ART.david[0]}–${M.ART.david[1]}），并在罗马的西斯廷礼拜堂绘制了天顶画（${M.ART.sistine[0]}–${M.ART.sistine[1]}）。</li>
      </ul>
      <p>建筑师<b>菲利波·布鲁内莱斯基</b>解决了一个别人都解决不了的难题：如何给佛罗伦萨大教堂巨大的开阔十字交叉处加上屋顶。从 ${M.DOME.from} 年到 ${M.DOME.to} 年，他的工人一圈一圈地砌起了一座穹顶，没有用木架支撑，如图所示。它至今仍是世界上最大的砖砌穹顶。</p>`,
    cam: { target: [ST.dome - 1.2, 2.4, 0], az: -18, el: 18, dist: 34 }, lit: 'newring', look: { reform: 0, ex: 0 }, scene: 'dome',
    fig: "布鲁内莱斯基的穹顶，1420–1436",
  },
  {
    kicker: '12.3', title: "印刷机", sub: "书给许多人",
    body: `
      <p class="lede">在印刷术出现之前，欧洲的每一本书都是手抄的，所以书很少，也很贵。</p>
      <p>约 ${M.PRESS.year} 年，在德国的美因茨，<b>约翰内斯·古腾堡</b>造出一台用<b>活字</b>印刷的印刷机：活字是一个个小金属块，每个字母一块，可以排成行、上墨、印刷，然后重复使用。像图中这样的印刷机，一天可以印出数百张纸。</p>
      <p>古腾堡《圣经》约在 ${M.PRESS.bible} 年完成，印了大约 ${M.PRESS.copies} 部。到 1500 年，欧洲各地有超过 ${M.PRESS.towns} 个城镇都有印刷工在工作。</p>
      <ul class="rules">
        <li>书变得更便宜，学会读书的人更多了。</li>
        <li>新思想、地图和发现传播得比以往任何时候都快，学者们也可以互相核对对方的工作。</li>
        <li>用日常语言印的书更多了，而不再只有拉丁语。</li>
      </ul>
      <p>（用雕刻的木板印刷，甚至用活字印刷，在中国和朝鲜半岛早就发明了。）</p>`,
    cam: { target: [ST.press + 0.4, 2.0, 0], az: 18, el: 16, dist: 21 }, lit: 'type', look: { reform: 0, ex: 0 }, scene: 'press',
    fig: "上墨、压印、揭印",
  },
  {
    kicker: '12.4', title: "宗教改革", sub: "路德、加尔文和天主教的回应",
    body: `
      <p class="lede">许多基督徒对教会领袖的财富不满，也对出售<b>赎罪券</b>不满：教会说，付钱买赎罪券可以缩短人死后为罪付出的惩罚。</p>
      <p>${M.THESES} 年，德国修士<b>马丁·路德</b>在维滕贝格写下反对这些做法的<b>《九十五条论纲》</b>。印刷的副本在几周内传遍德国。路德教导说，人是因对上帝的信仰而得救，而不是靠善行或付钱，并且《圣经》而不是教皇才是最终的权威。他在 ${M.WORMS} 年拒绝收回自己的话，并把《圣经》译成了德语。</p>
      <ul class="rules">
        <li>路德和其他脱离教会的人的追随者被称为<b>新教徒</b>。${red("路德宗")}教会传遍德国北部和斯堪的纳维亚。</li>
        <li>在日内瓦，<b>约翰·加尔文</b>领导了一个严格的${blue("改革宗")}教会，它传到了瑞士、荷兰和苏格兰。</li>
        <li>在英格兰，亨利八世与教皇决裂，并在 ${M.SUPREMACY} 年让自己成为英国国教会的首脑（灰色）。</li>
      </ul>
      <p>天主教会以自己的改革作出回应，即<b>天主教改革</b>。新成立的耶稣会（${M.JESUITS}）开办学校，并向世界各地派出传教士，<b>特伦托公会议</b>（${M.TRENT[0]}–${M.TRENT[1]}）纠正了弊端，同时保留了天主教的教义。南欧仍是天主教地区，随后爆发了持续一个世纪的宗教战争。</p>`,
    cam: { target: camAt('eu', 10, 52), az: 0, el: 62, dist: 54 }, lit: 'lutheran', look: { reform: 1, ex: 0 }, scene: 'reform',
    fig: "约 1600 年的欧洲各教会",
  },
  {
    kicker: '12.5', title: "探险航行", sub: "环绕世界的海上航线",
    body: `
      <p class="lede">来自亚洲的香料、丝绸和其他货物要经过许多中间商才到达欧洲，每一个中间商都会抬高价格。葡萄牙和西班牙想直接航行到亚洲。</p>
      <p>新工具使远航成为可能：<b>卡拉维尔帆船</b>，一种小而快、能逆风航行的船；磁<b>罗盘</b>；以及<b>星盘</b>，用来根据太阳和星星测定纬度。探险家出海是为了黄金、荣耀，以及传播基督教。</p>
      <table class="data">
        <tr><th>谁</th><th>何时</th><th>为谁效力</th><th>做了什么</th></tr>
        ${M.VOY.map(v => `<tr><td>${v.who}</td><td>${v.years}</td><td>${v.flag}</td><td>${v.what}</td></tr>`).join('')}
      </table>
      <p>随麦哲伦出发的大约 ${M.MAGELLAN.crew[0]} 人中，只有 ${M.MAGELLAN.crew[1]} 人乘最后一艘船回到家；麦哲伦本人在 ${M.MAGELLAN.killed} 年死于菲律宾。早在那之前，从 ${M.ZHENG[0]} 年到 ${M.ZHENG[1]} 年，中国的航海家<b>郑和</b>曾率领庞大的船队远航到东非，但后来中国停止了这些航行。</p>`,
    cam: { target: camAt('world', 10, 5), az: 0, el: 62, dist: 66 }, lit: 'voyages', look: { reform: 0, ex: 0 }, scene: 'world',
    fig: "四次航行，1487–1522",
  },
  {
    kicker: '12.6', title: "哥伦布大交换", sub: "两个世界连在一起",
    body: `
      <p class="lede">1492 年之后，植物、动物、人和疾病在大西洋两岸来回传播。历史学家把这称为<b>哥伦布大交换</b>。</p>
      <table class="data">
        <tr><th>${red("到美洲")}</th><td>${list(M.TO_AMERICAS)}</td></tr>
        <tr><th>${blue("运往欧洲、非洲和亚洲")}</th><td>${list(M.TO_EUROPE)}</td></tr>
      </table>
      <ul class="rules">
        <li>土豆和玉米养活了欧洲、非洲和亚洲不断增长的人口。</li>
        <li>马和牛改变了美洲平原上的生活。</li>
        <li>天花等疾病使美洲原住民毫无免疫力，夺去了美洲很大一部分人口的生命，许多地方死去的人占大多数。</li>
        <li>欧洲人建立了甘蔗种植园，并强迫被奴役的非洲人在那里劳动，大规模的大西洋奴隶贸易就此开始。</li>
      </ul>`,
    cam: { target: camAt('world', -40, 25), az: 0, el: 62, dist: 40 }, lit: 'exchange', look: { reform: 0, ex: 1 }, scene: 'exchange',
    fig: "横跨大西洋，双向往来",
  },
  {
    kicker: '12.7', title: "对宇宙的新看法", sub: "科学革命开始",
    body: `
      <p class="lede">几个世纪以来，大多数欧洲人接受古老的看法：地球静止不动地处于宇宙中心，太阳和行星绕着它转。</p>
      <p>${M.COPERNICUS} 年，波兰天文学家<b>尼古拉·哥白尼</b>出版了一本书，主张${red("太阳")}在中心，${blue('Earth')}是绕它转动的行星之一。</p>
      <p>${M.GALILEO.telescope} 年，意大利科学家<b>伽利略·伽利莱</b>制造了一架望远镜，并把它对准天空。${M.GALILEO.moons} 年，他看到有四颗卫星绕着木星转动：这证明并非所有天体都绕着地球转。因为他为哥白尼的观点辩护，教会在 ${M.GALILEO.trial} 年审判了他，并逼他收回主张。</p>
      <p>像哥白尼和伽利略这样的科学家相信观察和实验，而不相信旧的权威。这种方法，即<b>科学方法</b>，开启了科学革命；它与文艺复兴、宗教改革和大航海一起，标志着现代世界的开端。</p>`,
    cam: { target: [ST.sky, 0, 0], az: 0, el: 48, dist: 38 }, lit: 'sun', look: { reform: 0, ex: 0 }, scene: 'sky',
    fig: "太阳在中心",
  },
];

export const PLATES = {
  euland: { text: "文艺复兴和宗教改革时期的欧洲。", facts: () => [] },
  italy: { text: "靠贸易和银行业致富的意大利城邦。", facts: () => [] },
  cities: { text: "意大利文艺复兴的大城市。", facts: () => M.CITIES.map(c => [c.name, c.what]) },
  lutheran: { text: "路德宗教会，从维滕贝格向外传播。", facts: s => { const e = M.refEvent(s.c); return [['year', `${Math.round(M.refYear(s.c))}`], ['latest', e ? e[1] : "路德之前"]]; } },
  reformed: { text: "改革宗（加尔文宗）教会，从日内瓦向外传播。", facts: () => [["加尔文领导日内瓦", `${M.CALVIN}`]] },
  anglican: { text: "英国国教会，自亨利八世起脱离罗马。", facts: () => [["《至尊法案》", `${M.SUPREMACY}`]] },
  reformers: { text: "维滕贝格、日内瓦和特伦托。", facts: () => [["九十五条论纲", `${M.THESES}`], ["特伦托公会议", `${M.TRENT[0]}–${M.TRENT[1]}`]] },
  mainz: { text: "美因茨，古腾堡在这里印刷了他的《圣经》。", facts: () => [['press', `about ${M.PRESS.year}`]] },
  cathedral: { text: "佛罗伦萨大教堂，它巨大的十字交叉处敞开了几十年。", facts: () => [] },
  dome: { text: "布鲁内莱斯基的穹顶，一圈一圈砌成，下面没有木架。", facts: s => [['year', `${Math.floor(M.domeYear(s.c))}`], ["已砌的圈数（模型）", `${Math.floor(M.ringsUp(s.c) + 1e-6)} of ${M.DOME.rings}`]] },
  newring: { text: "正在砌的那一圈。一旦合拢，每一圈就能自己撑住。", facts: s => [['year', `${Math.floor(M.domeYear(s.c))}`]] },
  lantern: { text: "顶上的采光亭，在穹顶本身完工后才加上。", facts: () => [] },
  frame: { text: "木制螺旋压印机：转动横杆，压板就螺旋下压到纸上。", facts: () => [] },
  type: { text: "活字：金属字母排成行，上墨、印刷，然后重复使用。", facts: () => [] },
  sheets: { text: "印好的纸张，叠在一起等待折叠和装订。", facts: s => [["本次印刷", `${M.sheetsDone(s.c)} sheets`], ["古腾堡《圣经》", `about ${M.PRESS.copies}`]] },
  worldland: { text: "航行把世界连接起来的样子。", facts: () => [] },
  voyages: { text: "正在进行的航行。", facts: s => { const v = M.VOY[M.voyNow(s.c)]; return [['who', v.who], ['when', v.years], ['for', v.flag], ['what', v.what]]; } },
  oldroutes: { text: "已经完成的航行。", facts: () => [] },
  exchange: { text: "横跨大西洋的哥伦布大交换。", facts: () => [] },
  westward: { text: "运往美洲的东西。", facts: () => [['goods', M.TO_AMERICAS.join(', ')]] },
  eastward: { text: "从美洲运来的东西。", facts: () => [['goods', M.TO_EUROPE.join(', ')]] },
  sun: { text: "太阳在中心，就像哥白尼提出的那样。", facts: () => [["哥白尼的书", `${M.COPERNICUS}`]] },
  orbits: { text: "行星绕太阳的轨道（未按比例）。", facts: () => [] },
  planets: { text: "望远镜发明之前已知的行星。", facts: () => [['planets', M.PLANETS.map(p => p[0]).join(', ')]] },
  earth: { text: "地球：众多行星中的一颗。", facts: () => [] },
  jupiter: { text: "木星最大的四颗卫星，是伽利略看到的。", facts: () => [['seen', `${M.GALILEO.moons}`]] },
};
