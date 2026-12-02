// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const bce = M.bce;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;

export const PAGES = [
  {
    kicker: "第 2 章", title: "美索不达米亚", sub: "两河之间的土地",
    body: `
      <p class="lede">世界上最早的城市出现在美索不达米亚，这个名字在希腊语中的意思是“两河之间的土地”。这两条河是${blue("底格里斯河和幼发拉底河")}，位于今天的伊拉克。</p>
      <p>美索不达米亚位于${red("新月沃地")}的东端，这是一条弯曲的肥沃农田地带，从波斯湾一直弧形延伸到地中海沿岸。农业从这里开始，到约 ${bce(-3500)} 时，南部的农耕村庄（一个叫<b>苏美尔</b>的地方）已经发展成了城市。</p>
      <p>本章内容：人们如何在干旱的土地上耕种，苏美尔城市里的生活是什么样的，文字的发明，以及随后出现的帝国和法律。</p>`,
    cam: { target: camAt(42, 32), az: 0, el: 62, dist: 54 }, lit: 'crescent', look: { emp: 0 }, scene: 'map',
    fig: "肥沃新月地带",
  },
  {
    kicker: '2.1', title: "两河之间的土地", sub: "洪水、淤泥和灌溉",
    body: `
      <p class="lede">美索不达米亚南部雨水很少，夏天炎热干燥。然而，因为有这两条河，那里的土壤能长出大丰收。</p>
      <ul class="rules">
        <li>每年春天，北边山上的积雪融化，河水<b>泛滥</b>。洪水退去后留下一层肥沃的泥，叫<b>淤泥</b>，使土壤变得肥沃。</li>
        <li>但洪水很难预测。有些年份水太小；有些年份又冲走了田地和村庄。</li>
        <li>所以农民修筑<b>堤坝</b>（沿河的土墙）来挡住洪水，又挖<b>灌溉渠</b>，在需要时把水引到田里。</li>
      </ul>
      <p>挖运河需要很多人一起干活，还需要有人来规划工作、调解用水的争端，并清除运河里的淤泥。这种需要促成了领袖和政府的出现。</p>
      <p>图中，河水泛滥并留下淤泥；然后闸门打开，运河把${red('water')}送到田里。</p>`,
    cam: { target: [ST.canal, 0, 0.8], az: -12, el: 36, dist: 38 }, lit: 'canals', look: { emp: 0 }, scene: 'canal',
    fig: "河上的一年",
  },
  {
    kicker: '2.2', title: "苏美尔的城邦", sub: "城墙、神庙和社会阶层",
    body: `
      <p class="lede">苏美尔从来不是一个国家。它是一群<b>城邦</b>：每个城邦是一座城市和周围的农田，有自己的统治者、自己的军队和自己的神。乌鲁克、乌尔和其他城邦常常为土地和水而争战。</p>
      <ul class="rules">
        <li>每座城市都有一道厚厚的泥砖城墙保护。乌鲁克的城墙长约 ${M.URUK_WALL} 千米。</li>
        <li>城中心矗立着<b>塔庙</b>，一种巨大的阶梯形神庙。苏美尔人相信许多神掌管自然，每座城市都在塔顶的神殿里供奉自己的神。乌尔的塔庙底部约 ${M.ZIG.base[0]} 米乘 ${M.ZIG.base[1]} 米。</li>
        <li>历史学家认为，起初许多城市由祭司领导。后来，战争领袖成了国王，并声称是神选中了他们。</li>
      </ul>
      <table class="data">
        <tr><th>社会阶层</th><th>他们做什么</th></tr>
        ${M.CLASSES.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.city + 1.5, 0.6, 0], az: -10, el: 34, dist: 30 }, lit: 'ziggurat', look: { emp: 0 }, scene: 'city',
    fig: "一座苏美尔城邦",
  },
  {
    kicker: '2.3', title: "文字与发明", sub: "楔形文字、轮子等",
    body: `
      <p class="lede">苏美尔人发明了世界上最早的文字系统之一，大约在 ${bce(M.WRITING)}。它最初是用来记录的：有多少谷物、多少只羊，谁欠谁什么。</p>
      <p>称为<b>书吏</b>的书写者把削好的芦苇笔（尖笔）压进湿泥里，再让泥板晒干变硬。每个符号都由楔形笔画组成，所以这种文字叫<b>楔形文字</b>（cuneiform），来自拉丁语中“楔子”的意思。书吏要在学校里学习好几年。后来，楔形文字记录了法律、书信、祷文和故事，例如关于乌鲁克一位国王的<i>《吉尔伽美什史诗》</i>。</p>
      <table class="data">
        <tr><th>发明</th><th>它的作用</th></tr>
        ${M.INVENTIONS.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.tablet - 1.4, 0.4, 1.2], az: 0, el: 40, dist: 20 }, lit: 'newwedge', look: { emp: 0 }, scene: 'tablet',
    fig: "压在泥板上的楔形",
  },
  {
    kicker: '2.4', title: "最早的帝国", sub: "阿卡德的萨尔贡和巴比伦的汉谟拉比",
    body: `
      <p class="lede"><b>帝国</b>是把许多民族和地方置于一位统治者之下的国家。美索不达米亚的第一个帝国是靠武力建立的。</p>
      <ul class="rules">
        <li>阿卡德国王<b>萨尔贡</b>征服了苏美尔的城邦和北方的土地。他大约从 ${bce(M.SARGON.from)} 统治到 ${bce(M.SARGON.to)}（这些年代是传统说法，并不确定）。他的阿卡德帝国是世界上最早的帝国之一。</li>
        <li>后来，<b>巴比伦</b>城崛起。它的国王<b>汉谟拉比</b>（约 ${bce(M.HAMMURABI.from)}–${bce(M.HAMMURABI.to)} 在位）征服了美索不达米亚的大部分地区，使巴比伦成为贸易的大城市。</li>
      </ul>
      <p>在这片开阔平坦、几乎没有天然屏障阻挡军队的土地上，帝国一次又一次兴起和灭亡。图中依次展示了它们，在 ${red('red')}：先是苏美尔的城邦，然后是各个帝国最强盛的时候（轮廓经过简化）。</p>`,
    cam: { target: camAt(41, 32), az: 0, el: 62, dist: 54 }, lit: 'empires', look: { emp: 1 }, scene: 'map',
    fig: "美索不达米亚的帝国",
  },
  {
    kicker: '2.5', title: "汉谟拉比法典", sub: "成文法",
    body: `
      <p class="lede">汉谟拉比把大约 ${M.HAMMURABI.laws} 条法律刻在一根石柱，即<b>石碑</b>上，立起来让人们观看。它在 ${M.HAMMURABI.found} 年被发现，现藏于巴黎的卢浮宫。</p>
      <p>这些法律涉及贸易、农业、家庭生活、伤害和犯罪。下面是旧译本中的两条：</p>
      <blockquote>第 ${M.LAWS[0].n} 条：“${M.LAWS[0].text}”<br>第 ${M.LAWS[2].n} 条：“${M.LAWS[2].text}”</blockquote>
      <ul class="rules">
        <li>惩罚往往很严厉，而且与罪行相当：“以眼还眼”。</li>
        <li>但它们并不平等。伤害贵族要付出的代价，比伤害平民或奴隶更高。</li>
        <li>因为法律是写下来并公开的，所以人人都能知道规则，法官也应当遵守。这种成文法治的思想，今天仍然重要。</li>
      </ul>`,
    cam: { target: [ST.tablet + 4.6, 2.2, 0], az: -8, el: 14, dist: 14 }, lit: 'law', look: { emp: 0 }, scene: 'tablet',
    fig: "刻在石头上的法律",
  },
  {
    kicker: '2.6', title: "后来的帝国与腓尼基人", sub: "亚述、再起的巴比伦和字母",
    body: `
      <p class="lede">在接下来的一千年里，新的帝国相继占领了美索不达米亚。</p>
      <ul class="rules">
        <li>来自北方的<b>亚述人</b>建立了一支令人闻风丧胆的军队，有铁制武器、战车和攻城器械。他们从首都尼尼微出发，统治着从美索不达米亚到埃及的土地，直到敌人在 ${bce(M.NINEVEH)} 年摧毁了尼尼微。</li>
        <li>巴比伦再度崛起。它的国王<b>尼布甲尼撒二世</b>（${bce(M.NEBU.from)}–${bce(M.NEBU.to)} 在位）用蓝色琉璃砖的伊什塔尔门重建了这座城市。${bce(M.CYRUS)} 年，居鲁士大帝率领的波斯人攻占了巴比伦。</li>
      </ul>
      <p>在地中海沿岸生活着<b>腓尼基人</b>，他们是来自推罗和西顿等城市的海上商人。${blue("他们的船")}把货物和思想运过大海。到约 ${bce(M.ALPHABET.y)} 时，他们使用一种有 ${M.ALPHABET.letters} 个字母的<b>字母表</b>，每个字母代表一个音。这比有数百个符号的楔形文字容易学得多。希腊人借用了它并加上了元音，你正在读的字母表就是从他们的字母表发展而来的。</p>`,
    cam: { target: camAt(40, 31.5), az: 0, el: 62, dist: 54 }, lit: 'phoenicians', look: { emp: 1 }, scene: 'map',
    fig: "亚述、巴比伦和海上商人",
  },
];

export const PLATES = {
  land: { text: "西南亚，西边是地中海，东南是波斯湾。", facts: () => [] },
  crescent: { text: "肥沃新月地带：一弯由河流和雨水滋润的土地，农业从这里开始。", facts: () => [] },
  rivers: { text: "底格里斯河和幼发拉底河：都发源于今天土耳其的山区，流向波斯湾。", facts: () => [] },
  cities: { text: "美索不达米亚的一些大城市。", facts: () => M.CITIES.map(c => [c.name, c.what]) },
  empires: { text: "依次展示各个帝国最强盛的时候（轮廓经过简化）。", facts: s => { const e = M.EMPIRES[M.empIndex(s.c)]; return [['shown', e.name], ['dates', `约${bce(e.from)}—${bce(e.to)}`]]; } },
  phoenicians: { text: "腓尼基人的船在地中海上做生意，运送雪松木、紫色染布、玻璃和他们的字母。", facts: () => [['alphabet', `到约 ${bce(M.ALPHABET.y)} 时有 ${M.ALPHABET.letters} 个字母`]] },
  river: { text: "每年春天，河水随着北方山上融化的积雪上涨。", facts: s => [['now', M.yearStep(s.c)]] },
  canals: { text: "灌溉渠：闸门让河水流入主渠，较小的渠再把水送到每块田。", facts: s => [['now', M.yearStep(s.c)]] },
  fields: { text: "大麦和小麦田，由运河浇灌。", facts: () => [] },
  silt: { text: "淤泥：洪水留下的细腻肥沃的泥。它使美索不达米亚的土壤变得肥沃。", facts: () => [] },
  ziggurat: { text: "塔庙：城市中心的泥砖阶梯形神庙，顶上有城市之神的神殿。", facts: () => [["乌尔的塔庙，底部", `约 ${M.ZIG.base[0]} × ${M.ZIG.base[1]} m`]] },
  citywall: { text: "一道厚厚的泥砖城墙挡住了劫掠者和敌对的城邦。", facts: () => [["乌鲁克的城墙", `长约 ${M.URUK_WALL} 千米`]] },
  homes: { text: "泥砖砌成的房屋和作坊，沿着狭窄的街道密密排列。", facts: () => [] },
  worshippers: { text: "人们把祭品带到神庙，神庙也储存谷物并经营作坊。", facts: () => [] },
  classes: { text: "苏美尔的社会阶层，从顶层的少数人到耕种的大多数人。", facts: () => M.CLASSES.map(([a, b]) => [a, b]) },
  tablet: { text: "泥板：趁湿书写，然后在阳光下晒干或烧制，以便长久保存。", facts: s => [["压出的楔形", `${Math.max(0, M.pressed(s.c))} of ${M.WEDGES}`]] },
  newwedge: { text: "书吏把削好的芦苇笔的一端压进泥里：每压一下就成一个楔形。", facts: () => [["首次使用", `约 ${bce(M.WRITING)}，用来记录货物`]] },
  wheel: { text: `轮子：到约 ${bce(M.WHEEL)} 时已在美索不达米亚使用，用于制陶和造车。`, facts: () => [] },
  stele: { text: "汉谟拉比石碑：上方，国王站在正义之神沙玛什面前；法律刻在下方。", facts: () => [['laws', `about ${M.HAMMURABI.laws}`], ['found', `${M.HAMMURABI.found}，在伊朗的苏萨`]] },
  law: { text: "正在宣读的法律。", facts: s => { const L = M.lawNow(s.c); return [[`law ${L.n}`, L.text]]; } },
};
