// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const k = M.k, yr = M.yr, span = M.span;
const D = Object.fromEntries(M.DYN.map(d => [d.key, d]));

export const PAGES = [
  {
    kicker: "第 6 章", title: "古代中国", sub: "从黄河到汉帝国",
    body: `
      <p class="lede">中华文明3,000 多年前在黄河流域兴起，延续至今，虽有变化，却从未中断。</p>
      <p>中国历史上的大部分时间由<b>王朝</b>统治，也就是权力由父母传给子女的家族。这一章讲述最早的四个王朝：商、周、秦和汉。在它们的统治下，中国有了文字、伟大的思想家、第一位皇帝，以及一个和罗马一样大的帝国。</p>
      <p>图中用<span style="color:var(--red)">红色</span>显示每个王朝拥有的土地，年代从约 ${yr(D.shang.a)} 推移到 ${yr(D.han.b)}。看周朝如何分裂成互相征战的诸侯国，又看秦朝和汉朝如何把它们合成一个帝国。</p>`,
    cam: { target: camAt(104, 33), az: 0, el: 62, dist: 72 }, lit: 'dyn', look: { silk: 0 }, scene: 'map',
    fig: "古代中国的各个王朝",
  },
  {
    kicker: '6.1', title: "土地", sub: "两条大河，以及山脉和沙漠构成的屏障",
    body: `
      <p class="lede">中国最早的文明在华北平原上，沿着长约 ${k(M.RIVERS.huang.km)} 千米的<b>黄河</b>发展起来。</p>
      <ul class="rules">
        <li>黄河携带着黄色的泥沙，叫<b>黄土</b>，是从沙漠吹来的。洪水把它铺开，使土壤肥沃，适合种小米和小麦。</li>
        <li>洪水也淹死了许多人，冲毁了村庄，所以黄河被称为“中国的忧患”。修堤坝和运河来控制它，需要很多人的劳动，由统治者组织。</li>
        <li>在南方，长约 ${k(M.RIVERS.yangtze.km)} 千米的<b>长江</b>是亚洲最长的河流，灌溉着稻田。</li>
      </ul>
      <p>喜马拉雅山、高高的青藏高原、塔克拉玛干沙漠和戈壁沙漠以及太平洋，把中国与其他早期文明隔开。由于与外界隔绝，中国人形成了自己的生活方式，把自己的国土看作<b>中国</b>，也就是世界的中心。</p>`,
    cam: { target: camAt(102, 33), az: 0, el: 62, dist: 72 }, lit: 'rivers', look: { silk: 0 }, scene: 'map',
    fig: "两条大河，被屏障环绕",
  },
  {
    kicker: '6.2', title: "商与周", sub: "甲骨文与天命",
    body: `
      <p class="lede"><b>商</b>朝大约从 ${span(D.shang.a, D.shang.b)} 起统治黄河流域。商王同时也是祭司。</p>
      <ul class="rules">
        <li>为了向祖先询问未来的事，商朝的祭司把问题刻在龟甲和牛的肩胛骨上，烧到裂开，再解读裂纹。这些<b>甲骨文</b>是已知最古老的汉字，其中许多字至今仍在使用。</li>
        <li>商朝的工匠为祭祀仪式铸造了精美的<b>青铜</b>器皿。</li>
      </ul>
      <p>大约在 ${yr(D.zhou.a)}，<b>周</b>推翻了商。为了解释为什么，他们宣称上天赋予好的统治者统治的权利，即<b>天命</b>，并从坏的统治者手中收回。洪水、饥荒和起义，都是失去天命的征兆。</p>
      <p>这个观念解释了图中的<b>王朝循环</b>，它在中国历史上不断重演。周朝统治的时间比其他任何王朝都长，一直到 ${yr(D.zhou.end)}，但在最后几个世纪里，诸侯们互相攻战，进入<b>战国</b>时期（${span(...M.WARRING)}）。</p>`,
    cam: { target: [ST.cycle, -0.3, 0], az: 0, el: 6, dist: 46 }, lit: 'now', look: { silk: 0 }, scene: 'cycle',
    fig: "王朝循环",
  },
  {
    kicker: '6.3', title: "孔子与其他思想家", sub: "如何恢复秩序",
    body: `
      <p class="lede">在动荡的周朝末年，思想家们思考如何恢复和平。其中最重要的是<b>孔子</b>（${span(...M.CONFUCIUS)}），他是一位老师，他的话后来被学生收集成《<i>论语</i>》。</p>
      <ul class="rules">
        <li><b>儒家</b>：每个人都在图中的五种关系中尽到自己的责任，社会就有秩序。处于上位的人应当仁慈，做好榜样；处于下位的人应当忠诚、尊敬。子女对父母要尽<b>孝</b>，也就是深深的尊敬和顺从。统治者应当以身作则来治理，而不是靠武力。</li>
        <li><b>道家</b>，据说出自老子，他可能只是个传说：生活简朴，顺应自然，顺应<b>道</b>，也就是“道路”。不要与无法改变的事情对抗。</li>
        <li><b>法家</b>：人是自私的，所以国家需要严格的法律、严厉的刑罚和强有力的君主。秦国就是这样统治的。</li>
      </ul>
      <p>儒家思想影响了中国的政府、家庭生活和学校达2,000 多年。</p>`,
    cam: { target: [ST.five, 0.6, 0], az: 0, el: 18, dist: 56 }, lit: 'upward', look: { silk: 0 }, scene: 'five',
    fig: "五种关系",
  },
  {
    kicker: '6.4', title: "第一位皇帝", sub: "秦统一中国",
    body: `
      <p class="lede">${yr(M.QIN.unify)}，秦国的君主消灭了最后几个对手，统一了中国。他取了一个新称号：<b>始皇帝</b>，意思是“第一位皇帝”。“中国”的英文名称 China 可能就来自“秦”。</p>
      <ul class="rules">
        <li>他按法家的思想统治：严格的法律、严厉的刑罚，还焚烧他不喜欢的书。</li>
        <li>他让整个帝国的一切都统一起来：统一的<b>文字</b>写法，统一的<b>钱币</b>（圆形，中间有方孔），以及统一的<b>度量衡</b>。</li>
        <li>大批民夫把原来的城墙连成一道长城，用来抵挡北方的游牧民族。今天的砖砌长城是很久以后才修的，但思路是一样的。</li>
        <li>在他的陵墓附近，有一支与真人一样大的泥塑士兵组成的军队随他陪葬，每个都有自己的面孔：据估计约有 ${k(M.QIN.army)} 个。农民在 ${M.QIN.found} 挖井时发现了它。</li>
      </ul>
      <p>许多人憎恨他的严酷统治。他在 ${yr(M.QIN.emperor[1])} 去世后不久就爆发了起义，秦朝在 ${yr(M.QIN.end)} 灭亡。</p>`,
    cam: { target: [ST.qin, 0, -0.5], az: 0, el: 40, dist: 44 }, lit: 'wall', look: { silk: 0 }, scene: 'qin',
    fig: "长城、兵马俑和钱币",
  },
  {
    kicker: '6.5', title: "汉朝与丝绸之路", sub: span(M.HAN.from, M.HAN.to),
    body: `
      <p class="lede"><b>汉</b>朝保持了秦朝统一的帝国，但统治更宽和，延续了四个多世纪。今天大多数中国人仍自称汉人。</p>
      <ul class="rules">
        <li>汉<b>武帝</b>（在位 ${span(...M.HAN.wudi)}）使儒家学说成为政府的指导思想，并在 ${yr(M.HAN.academy)} 设立太学来培养官员。选官越来越看重学问，考的是儒家的书，而不再那么看重出身。</li>
        <li>汉朝的发明有<b>纸</b>（官员蔡伦在 ${yr(M.HAN.paper)} 报告了造纸的方法）、独轮车，以及测量地震的地动仪。</li>
        <li>${yr(M.HAN.census)} 的一次人口统计记录了约 ${M.HAN.people} 百万人。</li>
      </ul>
      <p>从 ${yr(M.HAN.zhang)} 起，使者<b>张骞</b>前往中亚。他的报告开辟了后来称为<b>丝绸之路</b>的贸易路线。丝绸向西运去；马匹、玻璃、黄金和新的食物向东传来，后来佛教也沿着同样的道路传入。</p>`,
    cam: { target: camAt(92, 36), az: 0, el: 62, dist: 66 }, lit: 'silk', look: { silk: 1 }, scene: 'silk',
    fig: "汉朝与丝绸之路",
  },
];

export const PLATES = {
  land: { text: "东亚。中国的腹地位于两条大河之间，被山脉、沙漠和大海隔开。", facts: () => M.BARRIERS.map(([n]) => [n, 'barrier']) },
  dyn: { text: "当时在位的朝代所拥有的土地。轮廓经过简化。", facts: s => { const y = M.yearOf(s.c); return [['year', yr(y)], ['ruling', M.dynName(y)]]; } },
  rivers: { text: "黄河和长江。", facts: () => Object.values(M.RIVERS).map(r => [r.name, `约${k(r.km)}公里`]) },
  cities: { text: "早期各朝代的都城，以及丝绸之路上的各站。", facts: () => M.CITIES.map(([n]) => [n, '']) },
  silk: { text: "丝绸之路：从汉朝都城向西穿过中亚的一张贸易路线网。", facts: () => [["向西", M.SILK.west.join(', ')], ["向东", M.SILK.east.join(', ')]] },
  ring: { text: "王朝循环：王朝兴起，治理良好，衰落灭亡，然后新的王朝获得天命。", facts: () => M.CYCLE.map((t, i) => [`${i + 1}`, t]) },
  now: { text: "现在显示的循环阶段。", facts: s => [['stage', M.CYCLE[M.cycStep(s.c)]]] },
  mandate: { text: "天命：认为上天让好的统治者统治，并从坏的统治者手中收回这一权利的信念。", facts: () => [["最早使用者：", "周朝，用来解释推翻商朝"]] },
  above: { text: "在每一种关系中，处于上位的人应当仁慈，做好榜样。", facts: () => M.FIVE.slice(0, 4).map(([a, b]) => [a, `高于 ${b}`]) },
  below: { text: "处于下位的人应当忠诚、尊敬。朋友之间要互相信任，地位平等。", facts: () => [] },
  upward: { text: "下位者对上位者应尽的责任。", facts: () => M.FIVE.map(([a, b, , u]) => [`${b} to ${a}`, u]) },
  downward: { text: "上位者对下位者应尽的责任。", facts: () => M.FIVE.map(([a, b, d]) => [`${a} to ${b}`, d]) },
  hills: { text: "北部边境，农田与游牧民族的草原在这里相接。", facts: () => [] },
  wall: { text: "秦朝把原来的城墙连成一道长城，大部分是夯土筑成，用来抵挡北方的游牧民族。", facts: s => [["已修建的城墙段数", `${M.WALL_N} 中的 ${M.secsUp(s.c)}（图中）`]] },
  army: { text: "兵马俑：守卫第一位皇帝陵墓的、与真人一样大的泥塑士兵。", facts: () => [["士兵（估计数）", `about ${k(M.QIN.army)}`], ['found', `${M.QIN.found}`]] },
  oldcoins: { text: "秦朝以前，每个国家都有自己的钱币，形状像铲子、刀、贝壳或环。", facts: () => [["所示的种类", M.COINS.join(', ')]] },
  coin: { text: "秦朝的钱币：一种带方孔的圆形青铜钱，通行全国。", facts: () => [['from', yr(M.QIN.unify)]] },
};
