// Maps and the five themes, page by page: text on the left; for the figure on the right the camera, the one lit thing
// and which scene's readout shows. Every number and place comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第1章", title: "地图与五大主题", sub: "怎样读地图，以及看一个地方的 5 种方式",
    body: `
      <p class="lede"><b>地图</b>是从上往下看一个地方时画出的图。</p>
      <p>这幅地图画的是美国。上方是北。<b>指南针玫瑰图</b>标出 4 个<b>基本方向</b>：北、东、南、西。</p>
      <p>它们之间是<b>中间方向</b>：东北、东南、西南、西北。看红色指针依次说出每一个方向。</p>`,
    cam: { target: at('cover', -95, 36.5), az: 0, el: 58, dist: 84 }, lit: 'rose', look: { grid: 0 }, scene: 'cover',
    fig: "美国和指南针玫瑰图",
  },
  {
    kicker: "1.1 · 3年级", title: "地图的组成部分", sub: "标题、指南针玫瑰图、图例和比例尺",
    body: `
      <p class="lede">大多数地图都有相同的几个部分。每个部分都帮你读懂地图。</p>
      <ul class="rules">
        <li><b>标题</b>：说明这幅地图画的是什么。</li>
        <li><b>指南针玫瑰图</b>：标出方向。</li>
        <li><b>图例</b>，又叫<b>图注</b>：说明每个符号是什么意思。</li>
        <li><b>比例尺</b>：说明实际上相隔多远。</li>
      </ul>
      <p>在这幅小镇地图上，图例说明屋顶颜色深的建筑是学校。走路的人从家出发，向东走 ${M.EAST1} 个街区，再向北走 ${M.NORTH1} 个街区，就到了学校。</p>`,
    cam: { target: [ST.town + 2.2, 0, 0.6], az: 0, el: 50, dist: 50 }, lit: 'walk', look: { grid: 0 }, scene: 'town',
    fig: "一幅小镇地图：去学校的路",
  },
  {
    kicker: "1.2 · 3年级", title: "比例尺和距离", sub: "实际上有多远？",
    body: `
      <p class="lede">地图比它画的地方小得多。<b>比例尺</b>告诉你缩小了多少。</p>
      <p>在这幅地图上，比例尺的一段长度代表 ${M.SCALE.miles} 英里。把比例尺从米尔布鲁克摆到派恩希尔，正好摆 ${M.SCALE.lengths} 次。</p>
      <div class="eq">${M.SCALE.lengths} × ${M.SCALE.miles} 英里 = ${M.MILES2} 英里</div>
      <p>所以这两个小镇大约相距 ${M.MILES2} 英里。弯弯曲曲的公路，比两地之间的直线更长。</p>`,
    cam: { target: [ST.scale, 0, 0.4], az: 0, el: 46, dist: 42 }, lit: 'ruler', look: { grid: 0 }, scene: 'scale',
    fig: "用比例尺来测量",
  },
  {
    kicker: '1.3 · Grade 3', title: "大洲和大洋", sub: "最大的陆地和水域",
    body: `
      <p class="lede">地球有 7 个<b>大洲</b>和 5 个<b>大洋</b>。</p>
      <p>7 个大洲从大到小依次是${M.CONTINENTS.slice(0, -1).join(', ')}和${M.CONTINENTS.at(-1)}。南极洲在南极周围，在这幅地图的下方之外。</p>
      <p>5 个大洋从大到小依次是${M.OCEANS.slice(0, -1).join(', ')}和${M.OCEANS.at(-1)}。地球表面大约 71% 是水。</p>
      <p>美国在北美洲。这张图一次点亮一个大洲。</p>`,
    cam: { target: at('world', 10, 12), az: 0, el: 62, dist: 150 }, lit: 'cont', look: { grid: 0 }, scene: 'world',
    fig: "大洲和大洋",
  },
  {
    kicker: "1.4 · 4年级", title: "纬度和经度", sub: "一张网格，给每个地方一个“地址”",
    body: `
      <p class="lede"><b>纬线</b>和<b>经线</b>在地球上织成一张网格。每个地方都在网格上有一个位置。</p>
      <ul class="rules">
        <li><b>纬度</b>线呈东西走向。它们说明一个地方在<b>赤道</b>以北或以南多远。赤道是 0°。</li>
        <li><b>经度</b>线呈南北走向。它们说明一个地方在<b>本初子午线</b>以东或以西多远。本初子午线是 0°，经过伦敦。</li>
      </ul>
      <p>赤道把地球分成北<b>半球</b>和南半球。本初子午线帮助把地球分成西半球和东半球。</p>
      ${rows(['city', 'latitude', 'longitude'], M.CITIES.map(c => [c.name, M.fmtLat(c.lat), M.fmtLon(c.lon)]))}`,
    cam: { target: at('world', 10, 12), az: 0, el: 62, dist: 150 }, lit: 'city', look: { grid: 1 }, scene: 'world',
    fig: "赤道、本初子午线和 4 座城市",
  },
  {
    kicker: "1.5 · 3年级", title: "地理五大主题", sub: "看一个地方的 5 种方式",
    body: `
      <p class="lede">地理学家对一个地方会提出 5 类问题。这就是<b>地理五大主题</b>。</p>
      <ul class="rules">
        <li><b>位置</b>：它在哪里？准确位置像一个地址。相对位置要作比较：小镇在河的东边。</li>
        <li><b>地方</b>：它是什么样的？山丘和河流是自然特征。房屋和道路是人文特征。</li>
        <li><b>人与环境的相互作用</b>：人和土地怎样互相改变？农民耕地。人们造桥过河。</li>
        <li><b>移动</b>：人、货物和思想怎样流动？坐卡车，坐船，用手机。</li>
        <li><b>区域</b>：哪一片地方有共同点？河东边的农场组成一个农业区。</li>
      </ul>`,
    cam: { target: [ST.themes, 0.4, 0.2], az: 0, el: 36, dist: 50 }, lit: 'themes', look: { grid: 0 }, scene: 'themes',
    fig: "一片河谷，一次看一个主题",
  },
];

const c = s => s.c;
export const PLATES = {
  usmap: { text: "从上往下看的美国。大多数地图上方是北。", facts: () => [["地图上方", 'north']] },
  rose: { text: "指南针玫瑰图标出各个方向。红色指针依次说出每一个。", facts: s => { const d = M.DIRS[M.dirAt(c(s)).k]; return [['pointing', `${d[0]} (${d[1]})`], ['cardinal', "北、东、南、西"], ['intermediate', "东北、东南、西南、西北"]]; } },
  town: { text: "一座虚构的小镇。街（street）呈东西走向，大道（avenue）呈南北走向。", facts: () => [["个街区宽", String(M.TOWN.cols - 1)]] },
  river: { text: "大多数地图上，水用蓝色画。", facts: () => [['symbol', "蓝线"]] },
  school: { text: "学校：图例里的符号是一座深色屋顶的建筑。", facts: () => [["从家出发", `向东 ${M.EAST1}，向北 ${M.NORTH1}`]] },
  key: { text: "图例说明地图上每个符号是什么意思。", facts: () => [['symbols', "房屋、学校、公园、河流"]] },
  bar: { text: "比例尺：它上面的每一段长度代表一个街区。", facts: () => [["1 段长度", "1 个街区"]] },
  rose1: { text: "指南针玫瑰图。上方是北，所以右边是东。", facts: () => [['up', 'north'], ['right', 'east']] },
  walk: { text: `去学校的路：向东 ${M.EAST1} 个街区，再向北 ${M.NORTH1} 个街区。`, facts: s => { const w = M.walker(c(s)); return [['east', `${M.EAST1} 个街区中的 ${Math.floor(w.x + 1e-6)} 个`], ['north', `${M.NORTH1} 个街区中的 ${Math.floor(w.y + 1e-6)} 个`]]; } },
  county: { text: "一幅有两个虚构小镇的县地图。", facts: () => [['towns', "米尔布鲁克，派恩希尔"]] },
  bar2: { text: `在这幅地图上，比例尺的一段长度代表 ${M.SCALE.miles} 英里。`, facts: () => [["1 段长度", `${M.SCALE.miles} miles`]] },
  ruler: { text: "把比例尺首尾相接，从一个小镇摆到另一个小镇。", facts: s => { const n = M.laid2(c(s)); return [["段已摆放", `${n} of ${M.SCALE.lengths}`], ['distance', `${n * M.SCALE.miles} miles`]]; } },
  world: { text: "整个世界，被压平画在纸上。地球仪展示世界时不会拉伸变形。", facts: () => [['continents', String(M.CONTINENTS.length)], ['oceans', String(M.OCEANS.length)]] },
  cont: { text: "大洲是地球上 7 块最大的陆地之一。", facts: s => [['lit', M.contAt(c(s))], ['largest', M.CONTINENTS[0]], ['smallest', M.CONTINENTS.at(-1)]] },
  equator: { text: "赤道：纬度 0°，在北极和南极正中间的那条线。", facts: () => [['latitude', '0°']] },
  meridian: { text: "本初子午线：经度 0°。它经过伦敦的格林尼治。", facts: () => [['longitude', '0°']] },
  city: { text: "一座城市的纬度和经度：它的两条线相交的地方。", facts: s => { const cy = M.CITIES[M.cityAt(c(s)).k]; return [['city', cy.name], ['latitude', M.fmtLat(cy.lat)], ['longitude', M.fmtLon(cy.lon)]]; } },
  valley: { text: "一片虚构的河谷：山丘、一条河、一座小镇、一条公路和农场。", facts: () => [['themes', String(M.THEMES.length)]] },
  themes: { text: "地理五大主题。红色的东西属于正在讲的那个主题。", facts: s => { const t = M.THEMES[M.themeAt(c(s))]; return [['theme', t[0]], ['asks', t[1]]]; } },
};
