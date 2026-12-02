// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 1,000
const frac = M.frac;
const pct = x => `${Math.round(x * 100)}%`;
const H = M.HERD, FT = M.FOOT, FI = M.FISH, Y = M.YLD, I = M.IPM, R = M.RESIST, G = M.GH;
const NEED = 1000;   // m³ of water a field's roots must get, for the irrigation example
const y0 = M.YIELD[0], yN = M.YIELD[M.YIELD.length - 1];
const [beef, , poultry, tofu] = M.PROTEIN;   // by position: the food names are translated
const wellTable = h => M.table(G.well, h);

export const PAGES = [
  {
    kicker: "第 5 章", title: "土地与水的利用", sub: "农业、渔业、采矿、城市与可持续性",
    body: `
      <p class="lede">人类把土地和水变成粮食、木材、金属和居住的地方。本单元要问:每一种利用要付出什么代价,以及如何在取用所需的同时不把它们耗尽。</p>
      <p>这幅图一次性衡量总的消耗。人类的<b>生态足迹</b>约为人均 ${FT.per} 全球公顷的生产性土地和水域,而地球每年更新约 ${FT.bio}:我们用掉了相当于 ${F(M.EARTHS, 1)} 个地球所能更新的量。最大的一块,约 ${pct(FT.carbon)},是吸收我们排放的二氧化碳所需的森林(红色)。</p>
      <p>各页按用途逐一展开:无规则共享的资源(5.1)、被砍伐的森林(5.2)、农业(5.3 至 5.7:绿色革命、耕作与施肥、灌溉、病虫害防治、肉类)、渔业(5.8)、采矿(5.9)和城市(5.10)。</p>
      <p>然后是衡量方法,即足迹和可持续产量(5.11、5.12),以及补救措施:减少城市径流、病虫害综合防治、可持续农业、水产养殖和可持续林业(5.13 至 5.17)。</p>`,
    cam: { target: [ST.foot + 1.4, -0.2, 0], az: 18, el: 12, dist: 38 }, lit: 'carbon', look: {}, scene: 'foot',
    fig: "生态足迹",
  },
  {
    kicker: '5.1', title: "公地悲剧", sub: "一种共享资源,每个人为私利而使用",
    body: `
      <p class="lede"><b>公地悲剧</b>认为,个人会为了自身利益而不是共同利益去使用共享资源,从而把它耗尽。</p>
      <p><b>公地</b>是无人拥有、人人可用的资源:公共牧场、公海的鱼、许多农场下方的地下水、空气。每个使用者独享多取一份的全部好处,却只承担损害的一部分,其余由所有人分担。</p>
      <p><b>这幅图</b>(一个假设的牧场)。${H.herders} 位牧民共用它。有 <i>n</i> 头牛放牧时,由于共享牧草,每头牛每天产 ${H.v0}(1 − <i>n</i>/${H.max}) 升牛奶。整个牧场在有 ${M.BEST} 头牛时产奶最多,每天 ${k(M.total(M.BEST))} L:这就是曲线的顶点。</p>
      <p><b>为什么会超过 ${M.BEST}。</b>有 ${M.EX_N} 头牛时,每位牧民拥有 ${M.EX_N / H.herders} 头。如果其中一人多加一头牛,他得到这头牛的全部牛奶,但他原有的 ${M.EX_N / H.herders} 头牛每头现在少产 ${F(M.perCow(M.EX_N) - M.perCow(M.EX_N + 1), 1)} L:</p>
      <div class="eq">${tex(String.raw`\text{gain} = ${F(M.perCow(M.EX_N + 1), 1)} - ${M.EX_N / H.herders}(${F(M.perCow(M.EX_N) - M.perCow(M.EX_N + 1), 1)}) = ${F(M.gainToHerder(M.EX_N), 1)}\ \text{L}`)}</div>
      <p>其他 ${M.EX_N - M.EX_N / H.herders} 头牛合计少产 ${F((M.EX_N - M.EX_N / H.herders) * (M.perCow(M.EX_N) - M.perCow(M.EX_N + 1)), 0)} L,所以整个牧场每天少产 ${F(-M.changeToAll(M.EX_N), 1)} L。每位牧民都这样推理,多加一头牛一直有利可图,直到有 ${M.STOP} 头,远超 ${M.BEST},牧草被啃得精光(红色的牛是超过最佳数量的那些)。</p>
      <p><b>现实中的公地。</b>公共土地的过度放牧、过度捕捞,以及空气和水的污染:污染者保住了节省下来的钱,而伤害由所有人分担。补救办法包括管制(配额、许可)、私有或社区所有制,以及使用者商定规则并相互监督,正如埃莉诺·奥斯特罗姆发现许多社区所做的那样。</p>`,
    cam: { target: [ST.commons + 0.8, -0.4, 0], az: 8, el: 18, dist: 38 }, lit: 'extra', look: {}, scene: 'commons',
    fig: "共有牧场",
  },
  {
    kicker: '5.2', title: "皆伐", sub: "一个地块上的每棵树一次砍光",
    body: `
      <p class="lede"><b>皆伐</b>是一次移除一片区域内的所有树木。它是收获木材最便宜、最快的方式,因此在经济上可能有利,但会损害周围的土地和水。</p>
      <p><b>土壤侵蚀。</b>根系不再固着土壤,也没有树冠或落叶层来缓冲雨水。土壤被冲入溪流,泥沙使水变浑浊,并使鱼卵窒息。</p>
      <p><b>更暖的土壤和溪流。</b>没有遮阴,阳光直接照到地面和水面。更暖的水所含的溶解氧更少。</p>
      <p><b>洪水。</b>树木吸收水分并将其蒸腾出去,森林土壤会把水吸收进去。没有它们,更多雨水更快地流走,所以暴雨后溪流涨得更高。养分也会被淋失:1960 年代,新罕布什尔州的哈伯德布鲁克实验清除了一个小流域的树木,其溪流携带的水和硝酸盐比旁边未砍伐的流域多得多。</p>
      <p><b>碳与清洁空气。</b>森林吸收污染物并储存碳。砍伐和焚烧树木会把其中的碳以 CO<sub>2</sub> 的形式释放出来,加剧气候变化。</p>
      <p><b>这幅图。</b>一面有 ${M.N_TREES} 棵树的山坡;其中一个有 ${M.N_CUT} 棵树的地块被砍倒。下雨时,裸露地块的土壤(红色)被冲入溪流,而旁边的森林固住了土壤。然后这个地块重新生长,在真实的森林中这需要数十年。</p>`,
    cam: { target: [ST.clear, 0, 0.6], az: 4, el: 30, dist: 31 }, lit: 'erosion', look: {}, scene: 'clear',
    fig: "雨中被皆伐的山坡",
  },
  {
    kicker: '5.3', title: "绿色革命", sub: "每公顷产出更多粮食",
    body: `
      <p class="lede"><b>绿色革命</b>是从 20 世纪中叶开始转向新的耕作方法以提高粮食产量。它起了作用,但结果有好有坏。</p>
      <p><b>方法。</b>高产品种,如诺曼·博洛格的矮秆小麦,先在墨西哥种植,后来在印度和巴基斯坦种植,使每株植物把更多的物质用于结籽;后来又有转基因(GMO)作物。用合成肥料、灌溉和农药来给它们施肥、浇水和保护。还有<b>机械化</b>:用拖拉机和联合收割机代替人和牲畜。</p>
      <table class="data">
        <tr><th>年份</th>${M.YIELD.map(([yr]) => `<td>${yr}</td>`).join('')}</tr>
        <tr><th>世界谷物产量 (t/ha)</th>${M.YIELD.map(([, v]) => `<td>${F(v, 2)}</td>`).join('')}</tr>
      </table>
      <p>世界谷物产量从 ${y0[0]} 年的约 ${F(y0[1], 2)} 吨/公顷上升到 ${yN[0]} 年的约 ${F(yN[1], 2)} 吨/公顷,是原来的 ${F(M.YIELD_X, 0)} 倍,而种植面积的增加则小得多(数字为近似值,来自 FAO)。</p>
      <p><b>积极方面。</b>同样的土地产出更多粮食,因此需要开垦的森林和草地减少,机械化也提高了农场的利润和效率。</p>
      <p><b>消极方面。</b>机械靠化石燃料运转,合成氮肥是用天然气制造的,所以农业变得依赖它们。肥料径流造成富营养化;灌溉使含水层水位下降,还可能使土壤盐渍化;害虫对杀虫剂进化出抗性。种植单一高产品种的田地(<b>单一栽培</b>)丧失遗传多样性,因此一种病害就可能席卷整片田地。</p>`,
    cam: { target: [ST.green - 0.3, 0.2, 0], az: -4, el: 8, dist: 34 }, lit: 'cereal', look: {}, scene: 'green',
    fig: "世界谷物单产",
  },
  {
    kicker: '5.4', title: "农业做法的影响", sub: "耕作、刀耕火种与施肥",
    body: `
      <p class="lede">一些常见的农业做法会损害它们所依赖的土地:耕作、刀耕火种,以及过量施肥。</p>
      <p><b>耕作</b>是翻动和搅拌土壤,以埋掉杂草并准备苗床。它使土壤松散而裸露,因此加剧表土的侵蚀和有机质的流失,并给空气增加粉尘(颗粒物)。在图中,同样的雨水从耕作过的田地带走的土壤(红色)要比从免耕田地带走的多得多,免耕田地的地面覆盖着去年的作物残茬。</p>
      <p><b>刀耕火种</b>是砍伐并焚烧森林来开垦土地种植作物。草木灰能给土壤施肥,但只有几年;然后农民就搬走,再开垦更多的土地。焚烧会释放 CO<sub>2</sub> 和其他温室气体,并破坏栖息地。</p>
      <p><b>肥料。</b><b>合成</b>肥料提供植物可以立即吸收的氮、磷和钾,但不含有机质。粪肥和堆肥等<b>有机</b>肥料增加有机质,并缓慢释放养分。作物没有吸收的部分都可能离开田地。</p>
      <p><b>这幅图。</b>每公顷施撒 ${M.FERT.applied} kg 氮(一块假设的田地);作物吸收约一半,即 ${M.N_UPTAKE} kg(黑色)。硝酸盐极易溶解,又不被土壤颗粒吸附,所以另外 ${M.N_LOST} kg 中的大部分会向下淋失到地下水中或随径流流走(红色),可能污染饮用水并造成富营养化。磷酸盐附着在土壤颗粒上,所以随被侵蚀的土壤一起流失。</p>`,
    cam: { target: [ST.till, -0.6, 0], az: 8, el: 24, dist: 29 }, lit: 'soilloss', look: {}, scene: 'till',
    fig: "耕作与未耕作的田地",
  },
  {
    kicker: '5.5', title: "灌溉方式", sub: "人类使用的淡水中约 70% 用于农业",
    body: `
      <p class="lede">在全球范围内,人类淡水消耗量的约 ${pct(M.AG_SHARE)} 用于农业,主要是灌溉作物。水以什么方式到达田地,决定了有多少水被浪费。</p>
      <table class="data">
        <tr><th>方式</th><th>做法</th><th>蒸发和径流损失</th></tr>
        ${M.IRRIG.map(m => `<tr><td>${m.name}</td><td>${m.how}</td><td>约 ${pct(m.lost)}</td></tr>`).join('')}
      </table>
      <p><b>沟灌</b>便宜,但约损失三分之一的水。<b>漫灌</b>可能使土壤渍涝。<b>喷灌</b>系统损失较少,但成本更高,而且需要能源来抽水。<b>滴灌</b>效率最高,但由于成本较高,使用得不太广泛。</p>
      <p><b>例子。</b>一块田地的根系需要 ${k(NEED)} m³ 的水。农民必须施用 ${k(NEED)}/(1 − 损失比例):${M.IRRIG.map(m => `${m.name.toLowerCase()} ${k(Math.round(NEED / (1 - m.lost)))} m³`).join(', ')}。</p>
      <p><b>渍涝</b>:过多的水浸透田地,地下水位上升,缺氧的根无法吸水。<b>盐渍化</b>:灌溉水带有溶解的盐,水蒸发后盐留了下来;经过数年,土壤会对植物有毒。滴灌以及用淡水冲洗土壤可以防止盐渍化。</p>
      <p>如果为灌溉而抽取含水层的速度快于其补给速度,<b>含水层</b>可能被严重耗竭,美国大平原下方的奥加拉拉含水层就是如此。</p>`,
    cam: { target: [ST.irrig, 0.1, 0], az: 0, el: 24, dist: 35 }, lit: 'drip', look: {}, scene: 'irrig',
    fig: "四种灌溉方式",
  },
  {
    kicker: '5.6', title: "害虫防治方法", sub: "农药、抗药性与转基因作物",
    body: `
      <p class="lede">害虫防治可以减少害虫对作物的危害,提高作物产量。常用的工具是化学药剂:除草剂、杀菌剂、杀鼠剂和杀虫剂,统称为农药。</p>
      <p><b>抗药性。</b>农药是一种强大的选择因素。害虫种群中有少数个体带有可遗传的性状,使它们能够在农药下存活。它们活下来、繁殖,并把这种性状传下去,因此几代之后,农药几乎不起作用了。(由于选择是人为施加的,所以这是一种人工选择。)于是农民就喷更多的药,或者换一种新的化学药剂。</p>
      <p><b>图中的情形</b>(假设)。一开始有 ${pct(R.p0)} 的昆虫具有抗药性。每次喷药杀死 ${pct(1 - R.sS)} 的敏感昆虫,但只杀死 ${pct(1 - R.sR)} 的抗药昆虫,幸存者又繁殖回到相同的数量。喷药一次之后抗药个体所占的比例是</p>
      <div class="eq">${tex(String.raw`p' = \frac{${R.sR}\,p}{${R.sR}\,p + ${R.sS}(1-p)}`)}</div>
      <div class="eq">${tex(String.raw`p' = \frac{${R.sR}(${R.p0})}{${R.sR}(${R.p0}) + ${R.sS}(${1 - R.p0})} = ${F(M.pGen(1), 3)}`)}</div>
      <p>所以它在三代中从 ${pct(R.p0)} 上升到 ${F(100 * M.pGen(1), 0)}%、${F(100 * M.pGen(2), 0)}% 和 ${F(100 * M.pGen(3), 0)}%。</p>
      <p><b>对害虫之外的危害。</b>农药可能杀死非目标物种,例如传粉者和捕食这种害虫的天敌,还可能随径流流入水体。</p>
      <p><b>转基因作物</b>可以被改造得对害虫和病害更具抗性:Bt 玉米和棉花会产生一种对某些昆虫有毒的蛋白质,耐除草剂作物则能在杀死杂草的喷药中存活。但到处种植同一个转基因品种,会降低作物的遗传多样性,而大量使用同一种除草剂已经选择出了抗药的杂草。</p>`,
    cam: { target: [ST.pests + 1, -0.4, 0], az: 4, el: 16, dist: 34 }, lit: 'resistant', look: {}, scene: 'pests',
    fig: "对抗药性的选择",
  },
  {
    kicker: '5.7', title: "肉类生产方式", sub: "饲养场与集中式动物饲养场、轮牧与放养",
    body: `
      <p class="lede">肉类产自饲养场和<b>集中式动物饲养场 (CAFO)</b>,以及<b>轮牧</b>和<b>放养</b>等以牧场为基础的系统。</p>
      <p><b>CAFO</b> 把动物关在受限的空间里,用以谷物和大豆为主的饲料喂养。它们在经济上可以更有效率,从而降低消费者的成本。但它们使粪便集中:如果管理不当,CAFO 的粪便可能污染附近的水道。而且在 CAFO 中例行使用抗生素,可能加剧全球的抗生素耐药性风险。</p>
      <p><b>放养或以牧场为基础</b>的系统让动物在一生的大部分时间里以草或饲草为食。它们的粪便把养分送入牧场土壤,但如果动物的密度过高,径流和侵蚀的风险依然存在。轮牧可以使这些系统更可持续。它们需要更多的土地,这会提高消费者的成本,而且并非所有放养系统都不使用抗生素。</p>
      <p><b>肉类与资源。</b>每克蛋白质所需的土地、水和能源,肉类生产都比植物性食物多,而且它还增加养分污染和甲烷等温室气体(来自反刍动物的消化和粪便)。其影响因牲畜种类和所用的做法而异:</p>
      <table class="data">
        <tr><th>每 100 g 蛋白质</th><th>土地 (m²)</th><th>温室气体 (kg CO<sub>2</sub> 当量)</th></tr>
        ${M.PROTEIN.map(p => `<tr><td>${p.food}</td><td>${p.land}</td><td>${p.ghg}</td></tr>`).join('')}
      </table>
      <p>(全球中位数,Poore 和 Nemecek,2018 年。)对于同样多的蛋白质,肉牛群所产的牛肉所需土地约为家禽的 ${Math.round(beef.land / poultry.land)} 倍、豆腐的 ${Math.round(beef.land / tofu.land)} 倍。</p>`,
    cam: { target: [ST.cafo, -0.2, 0.6], az: 6, el: 32, dist: 34 }, lit: 'manure', look: {}, scene: 'cafo',
    fig: "一个 CAFO 和一片牧场",
  },
  {
    kicker: '5.7', title: "过度放牧与荒漠化", sub: "动物多于草所能再生供养的数量",
    body: `
      <p class="lede"><b>过度放牧</b>发生在牲畜数量超过土地再生植被的能力时。</p>
      <p>它减少植被覆盖,裸露的地面被侵蚀并被踩踏成板结的土壤;这三者都会降低土壤肥力。过度放牧还会降低生物多样性,并减少植物和土壤中储存的碳。</p>
      <p><b>荒漠化。</b>在干旱和半干旱地区,过度放牧可导致<b>荒漠化</b>:有生产力的土地退化成荒漠般的土地,再也无法养育多少植物。恢复工作、水土保持和更好的放牧方式可以减缓或逆转这一过程。</p>
      <p><b>图中的情形。</b>在左侧,${M.GRAZE.n} 头动物不间断地在同一片牧场放牧。草被吃掉的速度快于它的再生速度,土壤被暴露出来,被风吹走、被水冲走(红色);只有把畜群赶走,草才会长回来。在右侧,同样的 ${M.GRAZE.n} 头动物依次被赶过 ${M.GRAZE.paddocks} 个围场,在每个围场停留四分之一的时间:每个围场被啃食到一半,然后休整三倍的时间让草再生。这就是<b>轮牧</b>,它可以防止或最大限度地减轻损害。</p>
      <p><b>少吃肉</b>,尤其是牛和羊等反刍动物的肉,可以减少 CO<sub>2</sub> 和 N<sub>2</sub>O 的排放,节约淡水,并减少对抗生素和生长激素的依赖。更好的饲料和精准农业也可以减小这些影响。这些好处有多大,取决于生产方式,以及不再用于养殖牲畜的土地后来如何管理。</p>`,
    cam: { target: [ST.graze, -1, 0.2], az: 0, el: 40, dist: 30 }, lit: 'dust', look: {}, scene: 'graze',
    fig: "连续放牧与轮牧",
  },
  {
    kicker: '5.8', title: "过度捕捞的影响", sub: "捕鱼速度快于鱼的繁殖速度",
    body: `
      <p class="lede">过度捕捞使一些鱼类变得极其稀少。这降低了水生系统的生物多样性,也伤害了依靠捕鱼获取食物和收入的人。</p>
      <p><b>能捕多少?</b>鱼类种群在大约达到环境容纳量一半时再生最快。年复一年能够持续捕获的最大渔获量就是它的<b>最大可持续产量</b> (MSY)。对于增长率为 <i>r</i>、环境容纳量为 <i>K</i> 的逻辑斯谛增长:</p>
      <div class="eq">${tex(String.raw`\text{MSY} = \frac{rK}{4} = \frac{${FI.r} \times ${k(FI.K)}}{4} = ${M.MSY}\ \text{thousand t per year}`)}</div>
      <p><b>图中的情形</b>(一个假设的渔场)。船队每年捕捞 ${FI.H} 千吨,多于种群能补充的 ${M.MSY}。种群缩小,进一步减慢了它的再生,最后崩溃:到第 ${Math.round(M.BAN)} 年,它降到 ${FI.low} 千吨,只有容纳量的十分之一,于是禁止捕鱼。在禁渔期间,这个种群大约需要 ${Math.round(FI.years - M.BAN)} 年恢复。</p>
      <p>真实的崩溃往往更难恢复。加拿大在 1992 年关闭了纽芬兰近海的北方鳕鱼渔业,使数万人失业;几十年后,鳕鱼的数量仍远低于从前。</p>
      <p><b>更多的破坏。</b><b>误捕</b>,即渔网中捕到的不需要的鱼、海龟、海豚和海鸟,它们被杀死后又被扔回海里。底拖网刮走海底的栖息地。随着大型掠食性鱼类被捕尽,船队转而捕捞食物网中较低层的小型物种。</p>
      <p><b>补救措施</b>包括把渔获限额设定在 MSY 以下、设立禁止捕鱼的海洋保护区,以及使用能让误捕物逃脱的渔具。</p>`,
    cam: { target: [ST.fish - 0.8, -0.3, 0], az: -6, el: 8, dist: 35 }, lit: 'catch', look: {}, scene: 'fish',
    fig: "正在崩溃的渔场",
  },
  {
    kicker: '5.9', title: "采矿的影响", sub: "剥离物、低品位矿石与酸性排水",
    body: `
      <p class="lede">随着最容易开采的矿石被采完,采矿转向低品位的矿石。开采它们需要更多的能源、水和挖掘,所以会产生更多的废物和污染。</p>
      <p><b>矿石品位。</b>金属品位为 ${pct(M.ORE.gradeOld)} 时,${M.rockPer(M.ORE.gradeOld)} 吨矿石可得一吨金属;品位为 ${F(100 * M.ORE.grade, 1)}% 时,则需要 ${M.rockPer(M.ORE.grade)} 吨,即要挖掘、破碎和处置四倍的岩石,这还没有算上其上方的剥离物。</p>
      <p><b>露天开采</b>要移除大量土壤和岩石,即<b>剥离物</b>,才能到达下方的矿石。在<b>条带开采</b>(图中的方法)中,每次挖一条长长的条带,其剥离物被倒入前一条带留下的坑中。它剥去了植被,所以土地容易受到侵蚀。<b>移山式开采</b>炸掉山顶以到达煤层,并把岩石倾倒到下方的山谷中。<b>露天矿坑</b>开采则挖出一个不断扩大的坑。</p>
      <p><b>地下开采</b>通过竖井和巷道到达深层矿石。它扰动的土地较少,但成本更高,对矿工也更危险:塌方、甲烷爆炸以及粉尘引起的肺病。</p>
      <p><b>废物。</b><b>尾矿</b>是提取矿石后剩下的破碎岩石;<b>炉渣</b>是冶炼后留下的东西。雨水流过含硫化物矿物的裸露岩石和废石,形成硫酸,溶解金属:这就是<b>酸性矿山排水</b>(红色),它能使溪流酸性过强、毒性过大而无法维持生命。</p>
      <p><b>复垦</b>恢复被开采的土地:回填矿坑、重新平整土地、归还表土并重新植树种草。</p>`,
    cam: { target: [ST.mine - 1.4, -0.4, 0], az: 18, el: 22, dist: 31 }, lit: 'ore', look: {}, scene: 'mine',
    fig: "一座条带矿",
  },
  {
    kicker: '5.10', title: "城市化的影响", sub: "水、碳与城市蔓延",
    body: `
      <p class="lede">城市化改变土地以及流经土地的各种循环:它可能耗竭资源,扰乱水循环,并向大气中增加碳。</p>
      <p><b>海水入侵。</b>在海岸附近,淡水地下水漂浮在密度更大的海水之上。由于海水为 ${G.rhoS} g/cm³,淡水为 ${G.rhoF},淡水在海平面以下达到的深度是地下水位高出海平面高度的 ${Math.round(M.GH_RATIO)} 倍(<i>h</i> 为地下水位的高度,<i>d</i> 为咸水的深度):</p>
      <div class="eq">${tex(String.raw`d = \frac{${G.rhoF}}{${G.rhoS} - ${G.rhoF}}\,h = ${Math.round(M.GH_RATIO)}h`)}</div>
      <p><b>图中的情形。</b>一座城市的水井从海平面以下 ${G.wellDepth} m 处抽水。当井处的地下水位高出海平面 ${F(wellTable(G.hHi), 1)} m 时,淡水向下达到 ${Math.round(M.iface(G.well, G.hHi))} m。随着抽水把它降到 ${F(wellTable(G.hLo), 1)} m,咸水上升到 ${Math.round(M.iface(G.well, G.hLo))} m,井就把咸水抽进来(红色)。地下水位每下降一米,咸水就上升 ${Math.round(M.GH_RATIO)} m。</p>
      <p><b>不透水地表</b>,即道路、建筑、人行道和停车场等人造地表,不让水到达土壤。补给地下水的雨水更少,而更多的雨水更快地形成径流,所以洪水涨得更高 (5.13)。</p>
      <p><b>碳。</b>通过燃烧化石燃料以及会释放甲烷的垃圾填埋场,城市化增加了大气中的 CO<sub>2</sub> 和其他温室气体。</p>
      <p><b>城市蔓延</b>是人口从密集的城市向蔓延到乡村土地的低密度郊区转移。它取代了农田和栖息地,而且长途开车通勤会消耗更多燃料。</p>`,
    cam: { target: [ST.urban + 0.6, 0.6, 0], az: -2, el: 4, dist: 31 }, lit: 'salt', look: {}, scene: 'urban',
    fig: "城市下方的海水入侵",
  },
  {
    kicker: '5.11', title: "生态足迹", sub: "维持一种生活方式所需的土地和水",
    body: `
      <p class="lede"><b>生态足迹</b>把个人或社会所需的资源和产生的废物,与环境所能提供的相比较。</p>
      <p>它用所需的具有生物生产力的土地和水域面积来衡量,单位是<b>全球公顷</b>(具有世界平均生产力的公顷):用于粮食和纤维的耕地、牧场、用于木材的森林、渔场、建筑和道路下的土地,以及吸收燃烧化石燃料所产生的 CO<sub>2</sub> 所需的森林。<b>生物承载力</b>是实际可用的面积。</p>
      <p><b>图中的情形。</b>世界的平均足迹约为每人 ${FT.per} 全球公顷;生物承载力约为 ${FT.bio}。所以人类使用的是</p>
      <div class="eq">${tex(String.raw`\frac{${FT.per}}{${FT.bio}} = ${F(M.EARTHS, 2)}\ \text{Earths}`)}</div>
      <p>差额靠消耗存量来弥补:过度捕捞、砍伐森林的速度快于其再生速度,以及让 CO<sub>2</sub> 在空气中不断积累。在环上,这一年的可再生资源在第 ${tex(String.raw`365 \times \frac{${FT.bio}}{${FT.per}} \approx ${M.OVERSHOOT_DAY}`)} 天用完,即 7 月下旬(地球超载日;全球足迹网络把 2024 年的超载日定在 8 月 1 日)。</p>
      <p>最大的部分,约 ${pct(FT.carbon)},是碳。<b>碳足迹</b>只计算温室气体排放量,以吨 CO<sub>2</sub> 当量计。足迹差别很大:高收入国家一个人的足迹通常是低收入国家一个人的几倍。</p>`,
    cam: { target: [ST.foot + 1.4, -0.2, 0], az: -4, el: 8, dist: 35 }, lit: 'year', look: {}, scene: 'foot',
    fig: "足迹与生物承载力",
  },
  {
    kicker: '5.12', title: "可持续性导论", sub: "利用资源而不耗竭它们",
    body: `
      <p class="lede"><b>可持续性</b>意味着人们生活在地球上并利用它的资源,而不为后代耗竭这些资源。</p>
      <p><b>可持续产量</b>是可再生资源在不减少可用供给的前提下能取用的量:不超过其再生的量。湖中的鱼、森林中的木材、含水层中的水,各自都是一个存量,由再生或补给来补充,并因我们的取用而减少。</p>
      <p><b>图中的情形</b>(假设)。存量每年再生 ${Y.R} 个单位(蓝色)。收获量(红色)每年在 ${Y.R * (1 - Y.swing)} 和 ${Y.R * (1 + Y.swing)} 之间波动。当收获量高于 ${Y.R} 时,存量下降,从 ${Y.L0} 降到 ${Math.round(M.stock(Y.run / 2))};当它低于该值时,存量回升。在整个周期内平均而言,收获量等于再生量,所以存量得以持续。如果每年取用超过 ${Y.R},它就会不断下降。</p>
      <p>(对于生物存量,再生本身取决于存量的大小:5.8 中的最大可持续产量,就是鱼类种群所能补充的最大收获量。)</p>
      <p><b>环境指标</b>显示我们是否走在可持续的道路上:</p>
      <table class="data">
        <tr><th>指标</th><th>它显示什么</th></tr>
        <tr><td>生物多样性</td><td>遗传多样性、物种多样性和生态系统多样性,以及灭绝速率</td></tr>
        <tr><td>粮食生产</td><td>土地、水和土壤是否能继续养活不断增长的人口</td></tr>
        <tr><td>温度与 CO<sub>2</sub></td><td>全球平均地表温度和大气 CO<sub>2</sub> 浓度</td></tr>
        <tr><td>人口</td><td>资源必须养活多少人</td></tr>
        <tr><td>资源枯竭</td><td>化石燃料、矿产、森林和含水层等存量被用完的速度</td></tr>
      </table>`,
    cam: { target: [ST.yield + 0.3, -0.6, 0], az: -4, el: 10, dist: 29 }, lit: 'harvest', look: {}, scene: 'yield',
    fig: "存量及其流量",
  },
  {
    kicker: '5.13', title: "减少城市径流的方法", sub: "让雨水落在哪里就渗在哪里",
    body: `
      <p class="lede">铺砌地面会把本来会渗入地下的雨水变成径流。更多的水更快地到达溪流,携带着油、金属、肥料和垃圾,而补给地下水的则更少。</p>
      <table class="data">
        <tr><th>地面</th><th>蒸&shy;散</th><th>径流</th><th>浅层入渗</th><th>深层入渗</th></tr>
        ${M.COVER.map(c => `<tr><td>${c.name}</td><td>${c.et}%</td><td>${c.run}%</td><td>${c.shallow}%</td><td>${c.deep}%</td></tr>`).join('')}
      </table>
      <p>(降雨的典型分配比例,来自美国联邦机构间河流修复工作组,1998 年。)从天然地被到大部分被铺砌的城市,径流从 ${M.COVER[0].run}% 上升到 ${M.COVER[3].run}%,为原来的 ${F(M.COVER[3].run / M.COVER[0].run, 1)} 倍,而入渗从 ${M.COVER[0].shallow + M.COVER[0].deep}% 降到 ${M.COVER[3].shallow + M.COVER[3].deep}%。图中每一滴代表 5% 的雨水。</p>
      <p><b>增加入渗。</b></p>
      <ul>
        <li><b>透水铺装</b>,即多孔沥青、混凝土或铺路块,让水渗入下方的土壤。</li>
        <li><b>植树</b>和种植其他植被,其根系使土壤疏松,其叶片截留雨水并通过蒸腾散发;雨水花园和绿色屋顶在小范围内起同样的作用。</li>
        <li><b>更多的公共交通</b>,这样需要的道路和停车场就更少。</li>
        <li><b>向上建,而不是向外建</b>:更高的建筑能在更少的铺砌土地上容纳更多的人。</li>
      </ul>`,
    cam: { target: [ST.runoff, -0.8, 0], az: 14, el: 16, dist: 35 }, lit: 'runoff', look: {}, scene: 'runoff',
    fig: "雨水去了哪里",
  },
  {
    kicker: '5.14', title: "病虫害综合治理", sub: "多种方法,化学药剂放在最后",
    body: `
      <p class="lede"><b>病虫害综合治理 (IPM)</b> 结合多种方法,有效控制害虫物种,同时把对环境的干扰降到最低。</p>
      <p><b>方法。</b><b>生物防治</b>,即释放害虫的天敌、寄生物或病原体。<b>间作</b>,即把两种或更多的作物种在一起,使害虫找到的寄主更少,并且额外的作物能庇护天敌。<b>轮作</b>,即每季更换作物,使依赖某一种作物的害虫消亡。还有监测:农民巡查田地,只在害虫达到<b>行动阈值</b>(即造成的损害将超过防治成本的水平)时才采取行动。农药是最后的手段,只少量、有针对性地使用。</p>
      <p><b>图中的情形</b>(假设)。蚜虫在作物上繁殖。如果不管它们,每株会达到 ${I.K} 只(灰色曲线)。巡查在第 ${Math.round(M.T_THR)} 天发现它们达到 ${I.thr} 的阈值;于是释放瓢虫(蓝色),到第 ${I.days} 天蚜虫降到每株 ${Math.round(M.aphids(I.days))} 只,没有喷洒任何杀虫剂。</p>
      <p><b>好处。</b>IPM 降低农药对野生动物、供水和人体健康的风险,并减缓抗药性的演化 (5.6),因为接触任何一种化学药剂的害虫更少。</p>
      <p><b>缺点。</b>它可能复杂而昂贵:需要了解每种害虫,需要花时间巡查,还需要在天敌发挥作用时耐心等待。</p>`,
    cam: { target: [ST.ipm, -0.4, 0], az: -4, el: 6, dist: 32 }, lit: 'ladybugs', look: {}, scene: 'ipm',
    fig: "蚜虫及其天敌",
  },
  {
    kicker: '5.15', title: "可持续农业", sub: "保住土壤及其肥力",
    body: `
      <p class="lede">可持续农业生产粮食,而不破坏未来收成所依赖的土壤、水和生物多样性。它的首要任务是<b>水土保持</b>:表土要经过几个世纪才能形成,却可能在几场暴雨中流失。</p>
      <table class="data">
        <tr><th>方法</th><th>它如何保住土壤</th></tr>
        <tr><td>等高耕作</td><td>沿坡面横向、顺着等高线犁出垄行,使每条犁沟拦住水,而不是把水引向坡下</td></tr>
        <tr><td>梯田</td><td>在陡坡上开凿平坦的台阶:水在每级台阶上停住并渗入</td></tr>
        <tr><td>防风林</td><td>成行的树木减缓穿过农田的风,使被吹走的土壤更少</td></tr>
        <tr><td>多年生作物</td><td>能存活多年的植物,它们的根系固住土壤,而且不必每季翻耕</td></tr>
        <tr><td>免耕农业</td><td>种子穿过去年的残茬播下,残茬覆盖并保护地面</td></tr>
        <tr><td>带状种植</td><td>中耕作物与密集生长的覆盖作物交替种植,覆盖作物截住从裸露条带上冲刷下来的东西</td></tr>
      </table>
      <p><b>图中的情形。</b>同一场暴雨落在两个坡面上。顺坡而下的垄行使每条犁沟变成水道,土壤(红色)被冲到坡底;梯田则把水留在每级台阶上。</p>
      <p><b>土壤肥力。</b><b>轮作</b>交替种植不同作物,使任何一种养分都不会年复一年地被耗尽;轮作中的豆科植物通过根瘤细菌增加氮。<b>绿肥</b>是翻耕入土的覆盖作物,增加有机质和养分。<b>石灰石</b>(碳酸钙)中和酸性土壤,使作物可以吸收养分。</p>
      <p><b>轮牧</b>定期在牧场之间转移牲畜,使任何一个地方都不会被过度放牧 (5.7)。</p>`,
    cam: { target: [ST.terrace, -0.8, 0], az: 30, el: 22, dist: 26 }, lit: 'washoff', look: {}, scene: 'terrace',
    fig: "梯田与顺坡垄行",
  },
  {
    kicker: '5.16', title: "水产养殖", sub: "在围栏中养殖鱼类和贝类",
    body: `
      <p class="lede"><b>水产养殖</b>是在池塘、水槽或网箱中养殖鱼类、贝类和水生植物。${M.AQUA.year} 年,它生产了全世界水生动物的 ${pct(M.AQUA.share)},首次超过野生捕捞 (FAO,2024)。</p>
      <p><b>它为什么扩大了。</b>它生产食物的效率很高,只需要小面积的水域,与捕鱼船队相比耗油很少。它还可以减轻过度捕捞的野生种群所承受的压力。</p>
      <p><b>它的问题。</b></p>
      <ul>
        <li><b>废物。</b>没吃完的饲料、粪便和药物从开放的网箱中流出(红色),增加养分,可能引起富营养化;水产养殖的废水会污染周围的水。</li>
        <li><b>逃逸。</b>逃走的养殖鱼可能与野生鱼竞争或交配,削弱野生种群的适应性。</li>
        <li><b>疾病。</b>高密度饲养的鱼更容易感染疾病和寄生虫,这些还可能传给从旁游过的野生鱼(蓝色)。</li>
      </ul>
      <p>鲑鱼等肉食性物种还要投喂用野生捕捞的鱼制成的鱼粉。处理并循环利用水的封闭水槽可以避免其中大多数问题,但成本更高。</p>`,
    cam: { target: [ST.aqua, -0.9, 0], az: 6, el: 22, dist: 29 }, lit: 'escapee', look: {}, scene: 'aqua',
    fig: "海湾中的一个网箱",
  },
  {
    kicker: '5.17', title: "可持续林业", sub: "采伐森林而不失去它",
    body: `
      <p class="lede">森林可以被可持续地采伐:取用的木材不超过再生的量,并保护依赖森林的土壤、水和野生动物。</p>
      <p><b>生态上可持续的林业</b>使森林保持立着。在<b>选择性采伐</b>中,只砍伐一部分树木,通常是成熟的树,每次砍几棵,使林冠、根系和栖息地得以保留。沿溪流留下未砍伐树木的缓冲带。</p>
      <p><b>图中的情形</b>(假设)。一片有 ${M.STAND.n} 棵树龄不一的树的林分。每棵树成熟时被砍伐(红色),并在原处种一棵树苗;由于树龄均匀分布,每次只砍几棵树,森林也就不会消失。</p>
      <p><b>重新造林</b>在森林被砍伐或烧毁的地方重新种树。使用和购买<b>再生木制品</b>可减少对新木材的需求。</p>
      <p><b>病原体和昆虫</b>通过病虫害综合治理 (5.14) 来控制,并在疫情蔓延之前清除受害的树木。</p>
      <p><b>计划烧除</b>在受控条件下点燃小火,清除林地地面上积累的枯叶、枝条和灌木丛。可燃物减少后,自然火灾就不那么频繁、不那么严重;许多森林和一些物种依靠火来更新。</p>`,
    cam: { target: [ST.forest, -0.4, 0], az: 10, el: 22, dist: 26 }, lit: 'select', look: {}, scene: 'forest',
    fig: "选择性采伐",
  },
];

const n = s => M.cows(s.c);
const fishYr = s => Math.max(M.fishT(s.c), 0.05);
const ipmDay = s => Math.max(M.ipmT(s.c), 0.2);
const gh = s => M.ghHead(s.c);
const strip = s => M.stripAt(s.c);
export const PLATES = {
  // 5.1
  pasture: { text: `一片公共牧场:没有人拥有它,${H.herders} 个牧民中的任何人都可以在上面放牧。`, facts: s => [["现有奶牛", `${n(s)}`]] },
  grass: { text: "草。奶牛越多,分到的草越少,每头产的奶就越少;图中随着牛群增大,草被画得越来越短。", facts: s => [["每头奶牛的产奶量", `${F(M.perCow(n(s)), 1)} L/day`]] },
  herd: { text: `最多到 ${M.BEST} 头奶牛,再增加一头仍会提高牧场的总产奶量。`, facts: s => [['cows', `${Math.min(n(s), M.BEST)}`]] },
  extra: { text: `超过 ${M.BEST} 头奶牛后:每增加一头,对增加它的牧民都有利,但让其他牧民损失的奶比它产的奶还多。直到 ${M.STOP} 头时,增加才不再有利可图。`, facts: s => [["增加的奶牛", `${Math.max(0, n(s) - M.BEST)}`], ["对增加一头的牧民而言", `${F(M.gainToHerder(n(s)), 1)} L/day`], ["对整个牧场而言", `${F(M.changeToAll(n(s)), 1)} L/day`]] },
  herders: { text: "五个牧民,各自独立做决定。没有人能阻止别人再增加一头奶牛。", facts: () => [['herders', `${H.herders}`]] },
  milk: { text: `总产奶量随奶牛数量的变化:n × ${H.v0}(1 − n/${H.max})。在 ${M.BEST} 头奶牛时达到峰值。`, facts: s => [['cows', `${n(s)}`], ["总产奶量", `${k(Math.round(M.total(n(s))))} L/day`]] },
  // 5.2
  hill: { text: "一座向下通向溪流的森林山坡。", facts: () => [] },
  stream: { text: "下方的溪流。皆伐地的泥沙使它变浑,没有了树荫,水温也升高。", facts: () => [] },
  forest: { text: "未砍伐的森林。根系固住土壤,树叶和凋落物减缓雨水,林冠为地面遮阴。", facts: () => [['trees', `${M.N_TREES - M.N_CUT}`]] },
  cut: { text: "皆伐地块:所有树木一次性被砍倒。只剩下树桩在新树长成之前固住土壤。", facts: s => [["立着的树木", `${M.cutSize(M.clearAt(s.c)) > 0.5 ? M.N_CUT : 0} of ${M.N_CUT}`]] },
  rain: { text: "雨。落在森林上时被截留并渗入土中;落在裸露地面上则形成径流。", facts: () => [] },
  erosion: { text: "从被清理的地块冲入溪流的土壤。", facts: () => [] },
  // 5.3
  cereal: { text: "世界谷物单产,每公顷的谷物吨数(近似值,FAO)。", facts: s => { const yr = M.grYear(s.c); return [['year', `${Math.round(yr)}`], ['yield', `${F(M.yieldAt(yr), 2)} t/ha`]]; } },
  field: { text: "一片麦田:茎秆保持不变,麦穗按单产的比例绘制。", facts: () => [] },
  heads: { text: "谷粒。在有水和肥料的条件下,高产品种把每株植物更多的部分用于结粒。", facts: s => [['yield', `${F(M.yieldAt(M.grYear(s.c)), 2)} t/ha`]] },
  inputs: { text: "高产所需要的东西:灌溉、合成肥料、农药,以及靠化石燃料运行的机械。", facts: () => [] },
  // 5.4
  groundwater: { text: "农田下方的地下水。淋溶的硝酸盐污染它,而水井抽取它用于饮用。", facts: () => [] },
  ditch: { text: "一条排水沟:径流把土壤和养分从农田带到溪流。", facts: () => [] },
  tilled: { text: "一块翻耕过的田:已犁过、松散,作物之间是裸露的,所以雨水使土壤脱离并将其带走。", facts: () => [] },
  notill: { text: "一块免耕田:种子穿过去年的残茬播下,残茬保护土壤免受雨水冲击并保持水分。", facts: () => [] },
  rain2: { text: "同样的雨落在两块田上。", facts: () => [] },
  soilloss: { text: "被冲走的表土:翻耕田最多,有覆盖的田很少。", facts: () => [] },
  nitrate: { text: "肥料中的氮。作物吸收约一半;硝酸盐可溶且不被土壤固持,向地下水淋溶。", facts: () => [['applied', `${M.FERT.applied} kg/ha`], ["被吸收", `${M.N_UPTAKE} kg/ha`], ["淋溶或被冲走", `${M.N_LOST} kg/ha`]] },
  // 5.5
  ...Object.fromEntries(M.IRRIG.map(m => [m.key, { text: `${m.name} 灌溉:${m.how}。每一滴水要么到达根部(蓝色),要么因蒸发和径流而损失(红色);后面的条形显示各自的占比。`, facts: () => [['lost', `about ${pct(m.lost)}`], [`为使 ${k(NEED)} m³ 到达根部`, `${k(Math.round(NEED / (1 - m.lost)))} m³`]] }])),
  // 5.6
  crop: { text: "每一代都喷洒同一种杀虫剂的农田。", facts: s => [['generation', `${M.resAt(s.c).g}`]] },
  susceptible: { text: "没有抗药性状的昆虫。喷药几乎杀死所有这些昆虫。", facts: () => [["在喷药中存活", pct(R.sS)]] },
  resistant: { text: "具有可遗传抗药性状的昆虫。大多数在喷药中存活、繁殖,并把这一性状传下去。", facts: s => { const g = M.resAt(s.c).g; return [['generation', `${g}`], ["抗药个体所占比例", `${F(100 * M.pGen(g), 1)}%`], ["在喷药中存活", pct(R.sR)]]; } },
  boom: { text: "喷药臂每一代经过一次。", facts: () => [] },
  share: { text: "种群中抗药个体所占的比例,一代一代地变化。", facts: s => { const g = M.resAt(s.c).g; return [['now', `${F(100 * M.pGen(g), 1)}%`], ['next', `${F(100 * M.pGen(g + 1), 1)}%`]]; } },
  // 5.7
  shed: { text: "集中式动物饲养场:动物被高密度圈养,用谷物和大豆喂养。", facts: () => [['animals', `${M.CAFO.n}`]] },
  feed: { text: "谷物和大豆饲料,在别处的耕地上种植后运来。", facts: () => [] },
  cafoherd: { text: "被圈养的畜群。每头动物的饲养成本低,但它们的粪便堆积在一处,而且常常例行使用抗生素。", facts: () => [['animals', `${M.CAFO.n}`]] },
  lagoon: { text: "粪池。如果它渗漏或溢出,氮、磷和细菌就会进入水体。", facts: () => [] },
  stream2: { text: "两个系统下坡处的一条溪流。", facts: () => [] },
  manure: { text: "来自 CAFO 的粪便径流:引起富营养化的养分,以及细菌。", facts: () => [] },
  pasture2: { text: "一片牧场:同样数量的动物需要多得多的土地。它们的粪便随排随撒,滋养土壤。", facts: () => [] },
  freerange: { text: "同一个畜群在牧场上饲养,一生的大部分时间吃草或饲草。", facts: () => [['animals', `${M.CAFO.n}`]] },
  overgrazed: { text: "一片不间断放牧的牧场,动物数量多于草所能再生供养的数量。", facts: s => [["剩下的草", pct(M.overGrass(frac(s.c / M.GRAZE.run)))]] },
  overherd: { text: "畜群一直待在这一片牧场上,然后被赶走,让牧场得以恢复。", facts: () => [['animals', `${M.GRAZE.n}`]] },
  dust: { text: "裸露、被踩踏的土壤被风吹走、被水冲走。在干旱地区,过度放牧就是这样导致荒漠化的。", facts: () => [] },
  paddocks: { text: "四个围场轮流放牧:每个围场放牧四分之一的周期,休整四分之三。", facts: s => { const u = frac(s.c / M.GRAZE.run); return [["围场中的畜群", `${M.padHerd(u) + 1}`], ["草,最低的围场", pct(Math.min(...[0, 1, 2, 3].map(j => M.padGrass(j, u))))]]; } },
  rotherd: { text: "同样数量的动物,在把任何一个围场啃光之前就被转移走。", facts: () => [['animals', `${M.GRAZE.n}`]] },
  // 5.8
  stock: { text: `鱼类存量,单位千吨。它的再生量为 ${FI.r}N(1 − N/${k(FI.K)}):在环境容纳量的一半时最快。`, facts: s => { const t = fishYr(s); return [['year', F(t, 1)], ['stock', `${Math.round(M.fishN(t))} 千吨`], ['regrowth', `${Math.round(M.regrow(M.fishN(t)))} 千 t/yr`]]; } },
  catch: { text: `渔获量:每年 ${FI.H} 千吨,高于最大可持续产量,直到存量崩溃、停止捕鱼。`, facts: s => [['catch', `${M.fishCatch(fishYr(s))} 千 t/yr`]] },
  msy: { text: "最大可持续产量:存量每年都能补充的最大渔获量。", facts: () => [['MSY', `${M.MSY} 千 t/yr`], ["存量为", `${FI.K / 2} 千吨`]] },
  sea: { text: "渔场。每条画出的鱼代表 25 千吨的存量。", facts: s => [['stock', `${Math.round(M.fishN(fishYr(s)))} 千吨`]] },
  fleet: { text: "船队。它的拖网也捕获不需要的物种(误捕),并在海底拖行。", facts: s => [['fishing', fishYr(s) < M.BAN ? 'yes' : "否:禁渔期"]] },
  // 5.9
  bedrock: { text: "煤层下方的岩石,原地不动。", facts: () => [] },
  overburden: { text: "剥离物:煤层上方的土壤和岩石。每一条带的剥离物都被倒入前一条带的坑中,待土地复垦时再全部回填。", facts: s => [['strip', `${Math.min(strip(s).k + 1, M.STRIP.n)} of ${M.STRIP.n}`]] },
  ore: { text: `矿脉:含金属 ${F(100 * M.ORE.grade, 1)}%,所以每得到一吨金属,必须开采 ${M.rockPer(M.ORE.grade)} 吨矿石。`, facts: () => [['grade', `${F(100 * M.ORE.grade, 1)}%`], ["每吨金属所需矿石", `${M.rockPer(M.ORE.grade)} t`]] },
  acid: { text: "酸性矿山排水:雨水流过含硫化物的破碎岩石和废石,形成硫酸,把金属带入溪流。", facts: () => [] },
  // 5.10
  sea2: { text: "海洋:咸水,比淡水密度大。", facts: () => [['density', `${G.rhoS} g/cm³`]] },
  salt: { text: `含水层中位于淡水下方的咸水。它的顶部在海平面以下的深度,是地下水位高出海平面的 ${Math.round(M.GH_RATIO)} 倍。`, facts: s => [["井处的深度", `${Math.round(M.iface(G.well, gh(s)))} m`]] },
  fresh: { text: "淡地下水,浮在咸水上的一个透镜体,由渗入地下的雨水补给。", facts: s => [["井处的地下水位", `海平面以上 ${F(wellTable(gh(s)), 2)} m`]] },
  city: { text: "城市:屋顶和路面使雨水作为径流流向大海,而不是渗入含水层。", facts: () => [] },
  well: { text: `一口城市水井,过滤管位于海平面以下 ${G.wellDepth} m。抽水使地下水位下降,咸水向它上升。`, facts: s => [["抽取的水", M.wellSalty(gh(s)) ? 'salty' : 'fresh'], ["地下水位降到以下时变咸", `${F(wellTable(M.H_SALT), 2)} m`]] },
  // 5.11
  footprint: { text: "世界人均生态足迹:为供养一个人并吸收其废物所需的生产性土地和水域。", facts: () => [['footprint', `人均 ${FT.per} 全球公顷`]] },
  carbon: { text: "足迹中的碳部分:吸收化石燃料产生的 CO₂ 所需的森林。", facts: () => [['share', pct(FT.carbon)], ['area', `人均 ${F(FT.per * FT.carbon, 1)} 全球公顷`]] },
  biocap: { text: "生物承载力:人均实际可用的生产性土地和水域。", facts: () => [['biocapacity', `人均 ${FT.bio} 全球公顷`]] },
  earths: { text: "足迹 ÷ 生物承载力:要几个地球才能再生人们所消耗的资源。", facts: () => [["个地球", F(M.EARTHS, 2)]] },
  year: { text: "一年。地球大约到第 211 天就能再生一年所需的资源;一年中剩下的时间都在消耗存量。", facts: s => [['day', `${Math.floor(M.footDay(s.c)) + 1}`], ["超载始于第", `${M.OVERSHOOT_DAY}`]] },
  // 5.12
  stock2: { text: "可再生存量:湖中的鱼、森林中的木材、含水层中的水。", facts: s => [['stock', `${Math.round(M.stock(s.c))}`]] },
  regrowth: { text: "每年再生或补给的量:可持续产量。", facts: () => [['regrowth', `每年 ${Y.R}`]] },
  harvest: { text: "收获量。高于再生量时,存量下降;低于再生量时,存量回升。", facts: s => [['harvest', `每年 ${Math.round(M.harvest(s.c))}`], ['regrowth', `每年 ${Y.R}`]] },
  // 5.13
  ...Object.fromEntries(M.COVER.flatMap((c, i) => {
    const plate = (key, nm, v, text) => [key, { text, facts: () => [[nm, `${v}%`]] }];
    return [
      [`cover${i}`, { text: `地面为 ${c.name}。落在其上的雨水中,有 ${c.run}% 变成径流。`, facts: () => [['evapotranspiration', `${c.et}%`], ['runoff', `${c.run}%`], ['infiltration', `${c.shallow + c.deep}%`]] }],
      plate(`et${i}`, 'evapotranspiration', c.et, "通过蒸发和植物蒸腾返回空气的水。"),
      plate(i === 3 ? 'runoff' : `run${i}`, 'runoff', c.run, "径流:沿地表流向排水沟和溪流的水,同时带走污染物。"),
      plate(`shallow${i}`, "浅层入渗", c.shallow, "渗入上层土壤的水,被根系吸收,或缓慢渗向溪流。"),
      plate(`deep${i}`, "深层入渗", c.deep, "向下渗透、补给地下水的水。"),
    ];
  })),
  // 5.14
  nocontrol: { text: `完全不加控制的蚜虫:它们一直增长到植物无法再支撑为止,每株 ${I.K} 只。`, facts: () => [["环境容纳量", `每株 ${I.K} 只`]] },
  threshold: { text: "行动阈值:损害造成的损失超过防治成本时的数量。低于该阈值,病虫害综合治理(IPM)不去理会害虫。", facts: () => [['threshold', `每株 ${I.thr} 只`]] },
  ipmcurve: { text: "IPM 下的蚜虫:监测到它们达到阈值,再由天敌控制。", facts: s => { const d = ipmDay(s); return [['day', `${Math.round(d)}`], ['aphids', `每株 ${Math.round(M.aphids(d))} 只`]]; } },
  plant: { text: "一株作物,正在检查害虫。每个红点代表 10 只蚜虫。", facts: s => [['aphids', `每株 ${Math.round(M.aphids(ipmDay(s)))} 只`]] },
  aphids: { text: "蚜虫吸食植物的汁液并传播植物病毒。", facts: s => [["每株", `${Math.round(M.aphids(ipmDay(s)))}`]] },
  ladybugs: { text: "瓢虫,蚜虫的天敌,在达到阈值后作为生物防治释放。", facts: s => [['released', ipmDay(s) >= M.T_THR ? `day ${Math.round(M.T_THR)}` : "尚未"]] },
  // 5.15
  terraces: { text: "梯田:横跨坡面的平整台阶。雨水在每一级上停住并渗入土中。", facts: () => [['steps', `${M.TERR.steps}`]] },
  downhill: { text: "沿坡面直下耕出的垄。每条垄沟成为水道,其中的水加速并带走土壤。", facts: () => [] },
  washoff: { text: "被冲下垄沟的土壤,堆积在坡脚并进入溪流。", facts: () => [] },
  rain3: { text: "两个坡面上下的是同一场暴雨。", facts: () => [] },
  // 5.16
  bay: { text: "一个沿海海湾:水可以自由进出围栏。", facts: () => [] },
  pen: { text: "一个开放式网箱。水、废物和疾病都能穿过网。", facts: () => [] },
  farmed: { text: "高密度养殖的鱼:投喂效率高,但疾病和寄生虫在它们之间很容易传播。", facts: () => [['drawn', `${M.AQUA.n}`]] },
  waste: { text: "来自网箱的废物:未被吃掉的饲料、粪便和药物,随水流漂散。", facts: () => [] },
  escapee: { text: "一条逃脱的养殖鱼。它可能争夺食物和产卵场所,与野生鱼杂交,并把疾病传给它们。", facts: () => [] },
  wild: { text: "海湾中的野生鱼,在网箱之外。", facts: () => [] },
  // 5.17
  floor: { text: "林地地面。大多数树木仍然矗立,土壤保持被覆盖和固定。", facts: () => [] },
  stand2: { text: "一片不同年龄的混交林。每棵树成熟时被砍伐,并由一棵幼苗取代。", facts: () => [['trees', `${M.STAND.n}`]] },
  select: { text: "选定要砍伐的树:只有成熟的树,每次只砍几棵,这样森林永远不会被皆伐。", facts: s => [["现已标记", `${Array.from({ length: M.STAND.n }, (_, i) => M.treeAge(i, s.c)).filter(a => a >= M.STAND.cutAt).length}`]] },
  fuel: { text: "地面上的枯叶、树枝和灌木丛:火灾的燃料。", facts: s => [['fuel', pct(M.fuel(s.c))]] },
  burn: { text: "计划烧除:在受控条件下点燃的小火,在野火找上门之前清除燃料。", facts: () => [] },
};
