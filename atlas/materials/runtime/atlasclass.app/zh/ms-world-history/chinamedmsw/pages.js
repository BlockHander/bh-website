// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k;
const D = Object.fromEntries(M.DYN.map(d => [d.key, d]));
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;
const L0 = { canal: 0, ts: 0 };

export const PAGES = [
  {
    kicker: "第 10 章", title: "中世纪的中国与蒙古人", sub: "从隋朝到明朝",
    body: `
      <p class="lede">公元 220 年汉朝灭亡后，中国分裂了350 多年。然后，在 ${M.REUNIFY}，它再度统一，此后近一千年的大部分时间里，它都是地球上最富庶、最富于发明创造的地方。</p>
      <p>这一章讲述那个时期的各个朝代：<b>隋</b>、<b>唐</b>、<b>宋</b>、蒙古人建立的<b>元</b>，以及<b>明</b>。图中显示了每个朝代统治的土地，从公元 ${D.sui.a} 年到公元 ${D.ming.b} 年，随着年代推移，依次是 ${red('red')}。</p>
      ${rows(['dynasty', 'ruled'], M.DYN.map(d => [d.name, `${d.a}–${d.b}`]))}`,
    cam: { target: camAt('map', 104, 34), az: 0, el: 62, dist: 72 }, lit: 'dyn', look: L0, scene: 'map',
    fig: "中世纪中国的各个朝代",
  },
  {
    kicker: '10.1', title: "中国再度统一", sub: "隋朝与大运河",
    body: `
      <p class="lede"><b>隋</b>朝只延续了不到 40 年（${D.sui.a}–${D.sui.b}），却把中国重新合在了一起。它的军队在 ${M.REUNIFY} 统一了南北。</p>
      <ul class="rules">
        <li>隋朝最伟大的工程是 ${blue("大运河")}。数以百万计的民夫挖出运河，把北方的黄河和南方的长江连了起来。它们在 ${M.CANAL.done} 前完工。</li>
        <li>富饶多雨的南方出产的稻米和其他粮食，现在可以用船向北运去，供养都城和军队。运河把中国的南北两半联结在一起。</li>
        <li>这些工程极其残酷，隋朝还在朝鲜打了代价高昂的战争。沉重的赋税和徭役引发了起义，王朝在 ${D.sui.b} 灭亡。</li>
      </ul>
      <p>后来的朝代修缮并延长了这条运河。它的一些河段今天仍在使用，是人类修建的最长的运河之一。</p>`,
    cam: { target: camAt('map', 114, 35), az: 0, el: 62, dist: 46 }, lit: 'canal', look: { ...L0, canal: 1 }, scene: 'canal',
    fig: "大运河",
  },
  {
    kicker: '10.2', title: "唐与宋", sub: "两个黄金时代",
    body: `
      <p class="lede">${blue("唐")}（${D.tang.a}–${D.tang.b}）建立了一个庞大的帝国，沿丝绸之路一直伸入中亚。它的都城长安可能有一百万人口，也许是当时世界上最大的城市。</p>
      <ul class="rules">
        <li><b>武则天</b>从 ${M.WU[0]} 到 ${M.WU[1]} 执政，是中国历史上唯一以自己的名义称帝的女性。</li>
        <li>从印度传来的<b>佛教</b>广泛传播。李白、杜甫等诗人写下的诗，人们至今还在背诵。</li>
      </ul>
      <p>唐朝灭亡后，中国再度分裂，直到 ${red("宋")}（${D.song.a}–${D.song.b}）。宋朝统治的土地较小，在 ${M.SONG_SOUTH} 又被入侵者夺走北方，把都城迁到南方的杭州。但它比此前任何国家都富裕。</p>
      <ul class="rules">
        <li>约 ${M.CHAMPA} 年，从占城（在越南）引进了成熟很快的稻种，使农民一年可以种两季。中国的人口增加到也许有 ${M.SONG_PEOPLE} 百万。</li>
        <li>贸易在拥挤的城市里兴旺起来，沿运河和海路展开，新的发明也不断传播。</li>
      </ul>`,
    cam: { target: camAt('map', 103, 33), az: 0, el: 62, dist: 66 }, lit: 'song', look: { ...L0, ts: 1 }, scene: 'ts',
    fig: "约 750 年的唐朝，约 1100 年的宋朝",
  },
  {
    kicker: '10.3', title: "科举与理学", sub: "由受过教育的人治理国家",
    body: `
      <p class="lede">为了管理庞大的帝国，中国的皇帝需要成千上万有才干的官员。他们用<b>科举考试</b>选拔其中许多人，这是考儒家经典的难度很高的笔试。</p>
      <ul class="rules">
        <li>科举始于隋朝，在唐朝发展，到宋朝成为进入政府的主要途径。它一直延续到 ${M.EXAM.end}。</li>
        <li>考试分三级，图中可以看到。每一级都只有一小部分考生通过。</li>
        <li>原则上，任何男子都能凭才能而不是出身出人头地。实际上，多年读书花费很大，所以大多数考中的人出自富裕家庭。女子不能参加科举。</li>
      </ul>
      <p>宋代的思想家把儒家学说和佛教、道教的思想融合在一起：这就是<b>理学</b>。它最伟大的老师<b>朱熹</b>（${M.EXAM.zhuxi[0]}–${M.EXAM.zhuxi[1]}）主张读书、自我修养，以及对家庭和君主尽责。从 ${M.EXAM.texts} 起，他的著作成为科举的官方考试教材。</p>`,
    cam: { target: [ST.exam, 1.2, 0], az: 0, el: 24, dist: 30 }, lit: 'passers', look: L0, scene: 'exam',
    fig: "三级考试",
  },
  {
    kicker: '10.4', title: "改变世界的发明", sub: "印刷术、指南针、火药和纸币",
    body: `
      <p class="lede">中世纪的中国给世界带来了一些最重要的发明，比欧洲早了好几个世纪。</p>
      <ul class="rules">
        <li><b>印刷术</b>：工匠把一整页字刻在一块木板上，刷上墨，再把纸压上去。现存最早注明年代的印刷书籍是一部佛经，叫《金刚经》，印于 ${M.DIAMOND}。${M.BISHENG} 年代，一位名叫毕昇的工匠用泥土制成了活字。</li>
        <li><b>指南针</b>是一根指向南北的磁化针，云遮住太阳和星星时，水手也能辨别方向。中国船只约在 ${M.COMPASS} 就已使用它。</li>
        <li><b>火药</b>大概是人们寻找药物时发现的。最早的文字配方记载于 ${M.POWDER}；不久就被用于烟花、火箭、炸弹和火炮。</li>
        <li><b>纸币</b>约从 ${M.MONEY} 起由政府印制，比成串沉重的铜钱轻便得多。</li>
      </ul>
      <p>这些发明中有许多后来沿着贸易路线传到欧洲，并帮助改变了欧洲。</p>`,
    cam: { target: [ST.inv - 0.3, 1.0, 0], az: 0, el: 26, dist: 37 }, lit: 'print', look: L0, scene: 'inv',
    fig: "四大发明",
  },
  {
    kicker: '10.5', title: "蒙古帝国", sub: "成吉思汗与忽必烈",
    body: `
      <p class="lede">在中国以北的草原上，生活着<b>蒙古人</b>，他们是游牧的牧民，也是出色的骑手。${M.MONGOL.genghis[0]}，一位名叫铁木真的首领统一了蒙古各部，并取得称号<b>成吉思汗</b>，意思是“世界的统治者”。</p>
      <ul class="rules">
        <li>他的骑射大军行动迅速、纪律严明，征服了中国北方、中亚和波斯，常常毁掉抵抗的城市。${M.MONGOL.genghis[1]} 他去世后，他的儿子和孙子们继续推进到俄罗斯，并在 ${M.MONGOL.baghdad} 攻占了巴格达。</li>
        <li>${red("蒙古帝国")}成为世界上前所未见的最大陆上帝国。蒙古人保障商路的安全，所以货物和思想可以在中国和欧洲之间流动。</li>
        <li>成吉思汗的孙子<b>忽必烈</b>在 ${M.MONGOL.yuan} 把自己的王朝定名为<b>元</b>，并在 ${M.MONGOL.songEnd} 完成了对宋朝的征服。外族第一次统治整个中国，新的都城是大都（今天的北京）。</li>
        <li>威尼斯人<b>马可·波罗</b>说他曾为忽必烈效力多年。他的书让欧洲人惊叹不已。</li>
      </ul>
      <p>元朝延续了不到一个世纪。起义军在 ${M.MONGOL.yuanEnd} 把蒙古人赶了出去。</p>`,
    cam: { target: camAt('mongol', 76, 40), az: 0, el: 62, dist: 84 }, lit: 'empire', look: L0, scene: 'mongol',
    fig: "蒙古帝国的扩张",
  },
  {
    kicker: '10.6', title: "明朝与郑和", sub: "伟大的航行，然后转向内部",
    body: `
      <p class="lede">赶走蒙古人的起义领袖建立了<b>明</b>朝（${D.ming.a}–${D.ming.b}）。明朝用石头和砖重建了长城，还建造了<b>紫禁城</b>，即皇帝在北京的宫殿（${M.ZHENG.city[0]}–${M.ZHENG.city[1]}）。</p>
      <ul class="rules">
        <li>从 ${M.ZHENG.from} 到 ${M.ZHENG.to}，海军统帅<b>郑和</b>率领 ${M.ZHENG.voyages} 次大规模的远航，横渡印度洋，到过东南亚、印度、阿拉伯和东非。</li>
        <li>他的第一支船队有 ${M.ZHENG.ships} 艘巨大的“宝船”，另有 ${M.ZHENG.small} 多艘较小的船，约 ${k(M.ZHENG.men)} 人。历史学家至今还在争论最大的船到底有多大，但它们比几十年后哥伦布的船大得多。</li>
        <li>船队载着丝绸和瓷器出海，回来时带着礼物、使者，甚至还有一头来自非洲的长颈鹿，用来显示明朝皇帝的威力。</li>
      </ul>
      <p>后来航行停止了。官员们说花费太大，帝国也需要保卫北方边境。明朝限制与外国人的贸易，转向内部，而这正是欧洲水手开始探索世界的时候。</p>`,
    cam: { target: camAt('sea', 78, 10), az: 0, el: 62, dist: 80 }, lit: 'voyage', look: L0, scene: 'sea',
    fig: "郑和下西洋",
  },
];

export const PLATES = {
  land: { text: "东亚：中国位于北面的草原、西面的山脉和东面的大海之间。", facts: () => [] },
  dyn: { text: "当时在位的朝代所拥有的土地。轮廓经过简化。", facts: s => { const y = M.yearOf(s.c); return [['year', `${Math.round(y)} CE`], ['ruling', M.dynName(y)]]; } },
  tang: { text: "鼎盛时期的唐朝，约 750 年，势力伸入中亚。", facts: () => [['ruled', `${D.tang.a}–${D.tang.b}`], ['capital', 'Chang’an']] },
  song: { text: "约 1100 年的宋朝：帝国较小，但富庶、拥挤，富于发明创造。", facts: () => [['ruled', `${D.song.a}–${D.song.b}`], ['capital', `开封；从 ${M.SONG_SOUTH} 起为杭州`]] },
  rivers: { text: "黄河和长江。", facts: () => [] },
  canal: { text: "大运河，连接黄河和长江，使南方的粮食能运到北方。", facts: () => [['finished', `by ${M.CANAL.done}`], ["修建者：", "隋朝，靠徭役"]] },
  cities: { text: "各朝代的都城，以及运河沿线的城市。", facts: () => Object.values(M.CITY).map(([n]) => [n, '']) },
  levels: { text: "考试分三级，一级比一级难。", facts: () => M.LEVELS },
  candidates: { text: "考生要学习多年的儒家经典。图中的数字只是模型，不是真实的人数。", facts: () => [["见图中", `${M.TAKERS.join(' → ')}`]] },
  passers: { text: "通过的少数人获得政府职位，也为家族带来极大荣誉。", facts: s => [['now', M.onLevel(2, s.c) > 0.5 ? "在殿试" : M.onLevel(1, s.c) > 0.5 ? "在京城考试" : "在地方考试"]] },
  cells: { text: "在考场里，考生一连几天坐在一排排小小的隔间中写文章。", facts: () => [] },
  print: { text: "木版印刷：把一整页字刻在一块木板上，刷墨后压到纸上。", facts: () => [["《金刚经》", `${M.DIAMOND}`], ["活字", `${M.BISHENG} 年代，毕昇`]] },
  compass: { text: "磁化的针转动后指向南北。", facts: () => [["用于海上", `约在 ${M.COMPASS}`]] },
  powder: { text: "火药：硝石、硫磺和木炭的混合物，燃烧得很快。", facts: () => [["最早的配方被记载下来", `${M.POWDER}`]] },
  money: { text: "纸币：政府承诺兑现的印制票据，代替沉重的成串铜钱。", facts: s => [["政府票据", `约始于${M.MONEY}年`], ['shown', M.notes(s.c) > 0.5 ? "一张纸币" : "一串铜钱"]] },
  steppe: { text: "草原：绵延横贯亚洲的草地，是游牧的蒙古人的家园。", facts: () => [] },
  empire: { text: "蒙古帝国。扩张过程经过简化：实际上它是在许多次战役中不断扩大的。", facts: s => { const y = M.mYear(s.c), e = M.mEvent(y); return [['year', `${Math.round(y)}`], ...(e ? [[`${e[0]}`, e[1]]] : [])]; } },
  mplaces: { text: "蒙古的都城哈拉和林，以及蒙古人攻占的城市。", facts: () => M.M_EVENTS.map(([y, t]) => [`${y}`, t]) },
  ocean: { text: "印度洋，早在郑和之前就有许多商路穿过。", facts: () => [] },
  voyage: { text: "正在进行的航行。", facts: s => { const i = M.voyI(s.c); return [['voyage', `${i + 1} of ${M.ZHENG.voyages}`], ["出发", `${M.VOY[i][0]}`], ['farthest', M.REACH[M.VOY[i][1]]]]; } },
  reached: { text: "前几次航行到达的航线。", facts: () => [] },
  fleet: { text: "宝船船队。", facts: () => [["宝船（第一次航行）", `${M.ZHENG.ships}`], ['men', `about ${k(M.ZHENG.men)}`]] },
  ports: { text: "船队到访过的部分港口。", facts: () => [] },
};
