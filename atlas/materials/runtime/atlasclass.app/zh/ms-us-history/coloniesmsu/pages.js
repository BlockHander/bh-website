// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Kickers name the C3 Framework indicator each page teaches; every number comes from model.js.
import * as M from './model.js';
import { ST, EP, AP } from './world.js';

const k = n => n.toLocaleString('en-US');
const list = r => M.inRegion(r).map(c => `${c[0]} (${c[2]})`).join(', ');
const ALL = { ne: 1, mid: 1, ches: 1, south: 1 };

export const PAGES = [
  {
    kicker: "第1章", title: "十三个殖民地", sub: `${M.COLONIES[0][2]}–${M.COLONIES[12][2]}`,
    body: `
      <p class="lede">从 ${M.COLONIES[0][2]} 年到 ${M.COLONIES[12][2]} 年,英国在北美洲的大西洋沿岸建立了十三块殖民地。</p>
      <p>图中的年份从 ${M.FOUND.y0} 年走到 ${M.FOUND.y1} 年。每块殖民地在建立时升起,第一个城镇上有一个图钉。殖民地按今天的州界来画,所以缅因属于马萨诸塞,西弗吉尼亚属于弗吉尼亚,和当时一样。</p>
      <p>这片土地并不是空的。北美洲住着数百万美洲印第安人,分成数百个民族,殖民地是在他们的家园上发展起来的,靠的是贸易、条约和战争。</p>
      <p>历史学家把殖民地分成几个地区。每个地区的土地、气候、居民和谋生方式都不一样:</p>
      <ul class="rules">
        <li><b>新英格兰:</b>${list('ne')}。</li>
        <li><b>中部殖民地:</b>${list('mid')}。</li>
        <li><b>南部殖民地:</b>切萨皮克地区,${list('ches')};再往南,${list('south')}。</li>
      </ul>`,
    cam: { target: EP(-77.5, 38.5), az: 0, el: 60, dist: 70 }, lit: 'ches', look: ALL, scene: 'map',
    fig: "十三块殖民地的建立",
  },
  {
    kicker: '1.1', title: "詹姆斯敦和切萨皮克地区", sub: "烟草、第一个议会和奴隶制",
    body: `
      <p class="lede">第一个长久存在的英国殖民地是弗吉尼亚的詹姆斯敦,建于 ${M.JAMES.year} 年 5 月。</p>
      <p>${M.JAMES.settlers} 名男子和男孩登陆。他们是来找黄金、发大财的,不是来种地的。许多人死于疾病和饥饿,殖民地头几年能活下来,靠的是从波瓦坦人那里换来或夺来的粮食。</p>
      <p><b>烟草</b>救了这块殖民地。约翰·罗尔夫在 ${M.JAMES.tobacco} 年运出了第一批烟草,烟草在英国卖得很好。种植园主想要更多的土地和更多的劳动力。起初大多数劳工是<b>契约仆人</b>,他们要干好几年的活来抵付船费。</p>
      <p>${M.JAMES.burgesses} 年在两方面成了转折点:</p>
      <ul class="rules">
        <li><b>弗吉尼亚议会(House of Burgesses)</b>开会了,这是英国殖民地里第一个选举产生的议会。自治从这里开始。</li>
        <li>有记录的第一批非洲人来到了英属弗吉尼亚。在之后的几十年里,奴隶制成为法律,被奴役的非洲人取代契约仆人,成了切萨皮克地区种植园的主要劳动力。</li>
      </ul>
      <p>马里兰建于 ${M.COLONIES[3][2]} 年,是英国天主教徒的避难所。1649 年的《宗教宽容法》保护所有基督徒的礼拜。</p>`,
    cam: { target: EP(-77.5, 38), az: 0, el: 58, dist: 44 }, lit: 'ches', look: { ches: 1 }, scene: 'map',
    fig: "切萨皮克地区:弗吉尼亚和马里兰",
  },
  {
    kicker: '1.2', title: "新英格兰", sub: "朝圣者、清教徒和镇民大会",
    body: `
      <p class="lede">新英格兰是由出于宗教原因而来的家庭开发的。</p>
      <p><b>朝圣者</b>想脱离英国国教会。${M.NE.compact} 年,${M.NE.passengers} 名乘客乘<i>五月花号</i>出海。在普利茅斯登陆之前,${M.NE.signers} 名男子签署了<b>《五月花号公约》</b>,约定制定公平的法律并遵守它们。这是人们约定自己管理自己的早期例子。</p>
      <p><b>清教徒</b>想从内部净化教会。从 ${M.NE.bay} 年起,数千人在马萨诸塞湾殖民地定居。每个城镇通过<b>镇民大会</b>自己处理事务,城镇还办学校,让孩子们能读《圣经》。哈佛学院在 ${M.NE.harvard} 年开办。</p>
      <p>并不是每个人都同意清教徒领袖的做法。<b>罗杰·威廉斯</b>被驱逐出去,${M.COLONIES[5][2]} 年在罗得岛建立了普罗维登斯,那里的教会和政府是分开的。安妮·哈钦森也被驱逐了。</p>
      <p>土地多石,冬天漫长,所以新英格兰人靠小农场、捕鱼、木材、造船和贸易为生。</p>`,
    cam: { target: EP(-71.5, 43), az: 0, el: 58, dist: 40 }, lit: 'ne', look: { ne: 1 }, scene: 'map',
    fig: "新英格兰",
  },
  {
    kicker: '1.3', title: "中部殖民地", sub: "民族多,信仰多,小麦多",
    body: `
      <p class="lede">中部殖民地是三个地区里最多元的。</p>
      <p>荷兰人在哈德逊河边建立了新尼德兰。${M.MID.taken} 年英国人夺取它后,它成了纽约和新泽西。瑞典人在特拉华定居。德意志人、苏格兰-爱尔兰人、荷兰人、英国人和非洲人,有自由人也有奴隶,住在一起。</p>
      <p>贵格会教徒<b>威廉·佩恩</b>在 ${M.MID.penn} 年获得了宾夕法尼亚。他称它为“神圣的实验”:任何信仰的移民都受欢迎,佩恩还通过条约从莱纳佩人那里买下土地。费城成了殖民地里最大的城市。</p>
      <p>肥沃的土壤和较温和的气候,使这个地区成了殖民地的<b>粮仓</b>。农民种小麦和玉米,面粉从纽约和费城运出去。</p>
      <table class="data">
        <tr><th>地区</th><th>土地和气候</th><th>人们怎样谋生</th></tr>
        <tr><td>新英格兰</td><td>土壤多石,冬天寒冷</td><td>小农场、捕鱼、造船、贸易</td></tr>
        <tr><td>中部</td><td>土壤肥沃,气候较温和</td><td>小麦和其他谷物、贸易</td></tr>
        <tr><td>南部</td><td>土壤肥沃,夏天漫长而温暖</td><td>种植烟草、稻米和靛蓝的种植园</td></tr>
      </table>`,
    cam: { target: EP(-75.5, 41), az: 0, el: 58, dist: 40 }, lit: 'mid', look: { mid: 1 }, scene: 'map',
    fig: "中部殖民地",
  },
  {
    kicker: '1.4', title: "南部殖民地", sub: "种植园和奴隶劳动",
    body: `
      <p class="lede">在南部,温暖的气候和漫长的生长季节,使<b>种植园</b>有利可图。</p>
      <p>卡罗来纳在 ${M.COLONIES[7][2]} 年获得特许状。在南卡罗来纳,种植园主靠被奴役的非洲人的劳动种植<b>稻米</b>和<b>靛蓝</b>(一种蓝色染料),其中许多人在西非时就已经会种稻。到 1700 年代初,那里的奴隶人数超过了自由殖民者。1739 年的斯托诺叛乱中,奴隶们起来反抗,向南朝着西班牙属佛罗里达的自由进发,结果被拦住了。</p>
      <p><b>佐治亚</b>是最后一块殖民地,在 ${M.COLONIES[12][2]} 年获得特许状。詹姆斯·奥格尔索普把它设计成贫穷的英国人重新开始的地方,也是南卡罗来纳和西班牙属佛罗里达之间的缓冲地带。它起初禁止奴隶制,1751 年又允许了。</p>
      <p>十三块殖民地都允许奴隶制。但奴隶制是南部经济的基础,这个地区最富有的人,就是拥有许多奴隶的种植园主。</p>`,
    cam: { target: EP(-80.5, 34), az: 0, el: 58, dist: 46 }, lit: 'south', look: { south: 1 }, scene: 'map',
    fig: "卡罗来纳和佐治亚",
  },
  {
    kicker: '1.5', title: "中间航程", sub: "大西洋奴隶贸易",
    body: `
      <p class="lede">被奴役的非洲人被运过大西洋,走的就是<b>中间航程</b>,这是三角贸易中间的一段。</p>
      <p>从 ${M.SLAVE.from} 年到 ${M.SLAVE.to} 年,约有 ${M.SLAVE.embarked} 百万非洲人被迫登上奴隶船。约 ${M.SLAVE.landed} 百万人活着完成了航行;约 ${M.pctLost()}% 死在海上,死于拥挤船舱里的疾病、饥饿和虐待。</p>
      <p>大多数人被运到加勒比海地区和巴西。约 ${k(M.SLAVE.mainland)} 被直接运到北美大陆。在那里,奴隶人口主要靠出生增长,奴隶身份由父母传给孩子。</p>
      <p>被奴役的非洲人保存了他们文化的一部分:音乐、食物、故事和信仰。他们通过消极怠工、逃跑,有时还通过起义来反抗。</p>
      <p>红色的路线是中间航程,从西非到西印度群岛。</p>`,
    cam: { target: AP(-38, 26), az: 0, el: 58, dist: 82 }, lit: 'passage', look: {}, scene: 'trade',
    fig: "中间航程",
  },
  {
    kicker: '1.6', title: "贸易和自治", sub: "重商主义,以及殖民地管理自己的事务",
    body: `
      <p class="lede">英国认为,殖民地的作用就是让母国变富。</p>
      <p>这种想法叫<b>重商主义</b>。殖民地把原料(烟草、稻米、毛皮、木材)送到英国,再买英国的工业品(布、工具)。从 1651 年起,<b>《航海法》</b>规定,殖民地的许多货物只能运往英国,而且要用英国或殖民地的船运。</p>
      <p>新英格兰的商人还走一条<b>三角贸易</b>航线:朗姆酒运往西非,被奴役的非洲人运往西印度群岛,糖和糖蜜再运回新英格兰,用来酿更多的朗姆酒。</p>
      <p>英国离得很远,常常不严格执行它的贸易法律。历史学家把这叫做<b>有益的忽视</b>。与此同时,每块殖民地都选出一个<b>议会</b>,通过法律、表决税收,就像弗吉尼亚议会和新英格兰的镇民大会那样。只有一部分殖民者有投票权,通常是拥有财产的白人男子。尽管如此,殖民者已经习惯了自己管理自己,当英国想要收紧控制时,这种习惯就变得很重要。</p>`,
    cam: { target: AP(-40, 32), az: 0, el: 58, dist: 86 }, lit: 'england', look: {}, scene: 'trade',
    fig: "殖民地的贸易路线",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const reg = r => ({ text: `${M.REGIONS[r][0].toUpperCase()}${M.REGIONS[r].slice(1)}: ${M.inRegion(r).map(c => c[0]).join(', ')}.`, facts: s => M.inRegion(r).map(c => [c[0], M.foundYear(s.c) >= c[2] ? `founded ${c[2]}` : `还没有(${c[2]})`]) });
export const PLATES = {
  land: { text: "北美洲的大西洋沿岸,做成纸质浮雕。殖民地按今天的州界来画。", facts: s => [['year', `${Math.floor(M.foundYear(s.c))}`], ["已建立的殖民地", `13 个中的 ${M.foundedBy(M.foundYear(s.c))} 个`]] },
  ne: reg('ne'), mid: reg('mid'), ches: reg('ches'), south: reg('south'),
  atlantic: { text: "大西洋世界:殖民地和英国、西印度群岛、西非做贸易。", facts: () => [] },
  passage: { text: "中间航程:被奴役的非洲人从西非被运到美洲。", facts: () => [["被迫登船,1501–1866 年", `约 ${M.SLAVE.embarked} 百万`], ["活着完成航行", `约 ${M.SLAVE.landed} 百万`], ["运往北美大陆", `about ${k(M.SLAVE.mainland)}`]] },
  triangle: { text: "三角贸易:朗姆酒运往非洲,奴隶运往西印度群岛,糖蜜运往新英格兰。", facts: s => [["正在航行的一段", `${M.legOn(s.c)} / 3`]] },
  england: { text: "重商主义:原料运往英国,工业品运回殖民地。", facts: () => [["运往英国", "烟草、稻米、毛皮、木材"], ["运往殖民地", "布、工具和其他商品"]] },
};
