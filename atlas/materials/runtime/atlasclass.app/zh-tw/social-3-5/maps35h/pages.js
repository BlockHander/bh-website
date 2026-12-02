// Maps and the five themes, page by page: text on the left; for the figure on the right the camera, the one lit thing
// and which scene's readout shows. Every number and place comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第 1 章", title: "地圖與五大主題", sub: "看懂地圖，以及看一個地方的五種方式",
    body: `
      <p class="lede"><b>地圖</b>是從上方往下看一個地方所畫出來的圖。</p>
      <p>這張地圖畫的是美國。北方在上面。<b>指南針</b>顯示四個<b>基本方位</b>：北、東、南、西。</p>
      <p>它們之間是<b>中間方位</b>：東北、東南、西南和西北。看紅色的指針依序說出每一個方位。</p>`,
    cam: { target: at('cover', -95, 36.5), az: 0, el: 58, dist: 84 }, lit: 'rose', look: { grid: 0 }, scene: 'cover',
    fig: "美國和指南針",
  },
  {
    kicker: "1.1 · 3 年級", title: "地圖的組成部分", sub: "標題、指南針、圖例和比例尺",
    body: `
      <p class="lede">大部分地圖都有相同的部分。每個部分都幫助你讀懂地圖。</p>
      <ul class="rules">
        <li><b>標題</b>：說明這張地圖畫的是什麼。</li>
        <li><b>指南針</b>：顯示方位。</li>
        <li><b>圖例</b>，也叫<b>圖例說明</b>：說明每個符號代表什麼。</li>
        <li><b>比例尺</b>：說明東西實際上相距多遠。</li>
      </ul>
      <p>在這張小鎮地圖上，圖例說明深色屋頂的建築是學校。走路的人從家出發，向東走 ${M.EAST1} 個街區，再向北走 ${M.NORTH1} 個街區，就到學校了。</p>`,
    cam: { target: [ST.town + 2.2, 0, 0.6], az: 0, el: 50, dist: 50 }, lit: 'walk', look: { grid: 0 }, scene: 'town',
    fig: "小鎮地圖：走路上學",
  },
  {
    kicker: "1.2 · 3 年級", title: "比例尺與距離", sub: "實際上有多遠？",
    body: `
      <p class="lede">地圖比它所畫的地方小得多。<b>比例尺</b>告訴你縮小了多少。</p>
      <p>在這張地圖上，比例尺的一段長度代表 ${M.SCALE.miles} 英里。把比例尺從米爾布魯克放到派恩山，剛好放得下 ${M.SCALE.lengths} 次。</p>
      <div class="eq">${M.SCALE.lengths} × ${M.SCALE.miles} 英里 = ${M.MILES2} 英里</div>
      <p>所以這兩個城鎮大約相距 ${M.MILES2} 英里。彎曲的道路比兩地之間的直線還要長。</p>`,
    cam: { target: [ST.scale, 0, 0.4], az: 0, el: 46, dist: 42 }, lit: 'ruler', look: { grid: 0 }, scene: 'scale',
    fig: "用比例尺測量",
  },
  {
    kicker: '1.3 · Grade 3', title: "各大洲與各大洋", sub: "最大的陸地和海洋",
    body: `
      <p class="lede">地球有七個<b>洲</b>和五個<b>洋</b>。</p>
      <p>各大洲由大到小是${M.CONTINENTS.slice(0, -1).join(', ')}和${M.CONTINENTS.at(-1)}。南極洲在南極周圍，位在這張地圖的下方之外。</p>
      <p>各大洋由大到小是${M.OCEANS.slice(0, -1).join(', ')}和${M.OCEANS.at(-1)}。地球表面大約有 71% 是水。</p>
      <p>美國在北美洲。圖上一次點亮一個洲。</p>`,
    cam: { target: at('world', 10, 12), az: 0, el: 62, dist: 150 }, lit: 'cont', look: { grid: 0 }, scene: 'world',
    fig: "各大洲與各大洋",
  },
  {
    kicker: "1.4 · 4 年級", title: "緯度與經度", sub: "給每個地方一個地址的格線",
    body: `
      <p class="lede"><b>緯線</b>和<b>經線</b>在地球上形成格線。每個地方在上面都有一個位置。</p>
      <ul class="rules">
        <li><b>緯度</b>線朝東西方向延伸。它們說明一個地方在<b>赤道</b>以北或以南多遠。赤道是 0°。</li>
        <li><b>經度</b>線朝南北方向延伸。它們說明一個地方在<b>本初子午線</b>以東或以西多遠。本初子午線是 0°，穿過倫敦。</li>
      </ul>
      <p>赤道把地球分成北<b>半球</b>和南半球。本初子午線則幫助把地球分成西半球和東半球。</p>
      ${rows(['city', 'latitude', 'longitude'], M.CITIES.map(c => [c.name, M.fmtLat(c.lat), M.fmtLon(c.lon)]))}`,
    cam: { target: at('world', 10, 12), az: 0, el: 62, dist: 150 }, lit: 'city', look: { grid: 1 }, scene: 'world',
    fig: "赤道、本初子午線和四座城市",
  },
  {
    kicker: "1.5 · 3 年級", title: "地理五大主題", sub: "看一個地方的五種方式",
    body: `
      <p class="lede">地理學家對一個地方會問五類問題。這就是<b>地理五大主題</b>。</p>
      <ul class="rules">
        <li><b>位置</b>：它在哪裡？絕對位置像地址。相對位置則用比較的方式說：小鎮在河的東邊。</li>
        <li><b>地方</b>：它是什麼樣子？山丘和河流是自然特徵。房屋和道路是人文特徵。</li>
        <li><b>人與環境的互動</b>：人和土地如何互相改變？農夫犁田。人們建橋渡河。</li>
        <li><b>移動</b>：人、貨物和想法如何移動？坐卡車、坐船、用電話。</li>
        <li><b>區域</b>：哪個範圍有共同的特徵？河東邊的農場組成一個農業區。</li>
      </ul>`,
    cam: { target: [ST.themes, 0.4, 0.2], az: 0, el: 36, dist: 50 }, lit: 'themes', look: { grid: 0 }, scene: 'themes',
    fig: "一個河谷，一次看一個主題",
  },
];

const c = s => s.c;
export const PLATES = {
  usmap: { text: "從上方看到的美國。大部分地圖的上方是北方。", facts: () => [["地圖的上方", 'north']] },
  rose: { text: "指南針顯示方位。紅色的指針依序說出每一個方位。", facts: s => { const d = M.DIRS[M.dirAt(c(s)).k]; return [['pointing', `${d[0]} (${d[1]})`], ['cardinal', "北、東、南、西"], ['intermediate', "東北、東南、西南、西北"]]; } },
  town: { text: "一個虛構的小鎮。街（street）朝東西方向延伸，大道（avenue）朝南北方向延伸。", facts: () => [["個街區寬", String(M.TOWN.cols - 1)]] },
  river: { text: "大部分地圖用藍色畫水。", facts: () => [['symbol', "藍線"]] },
  school: { text: "學校：圖例顯示它的符號，是一棟深色屋頂的建築。", facts: () => [["從家出發", `向東 ${M.EAST1}，向北 ${M.NORTH1}`]] },
  key: { text: "圖例說明地圖上每個符號代表什麼。", facts: () => [['symbols', "房子、學校、公園、河流"]] },
  bar: { text: "比例尺：它上面的每一段長度代表一個街區。", facts: () => [["1 段長度", "1 個街區"]] },
  rose1: { text: "指南針。北在上，所以東在右邊。", facts: () => [['up', 'north'], ['right', 'east']] },
  walk: { text: `走路上學：向東 ${M.EAST1} 個街區，再向北 ${M.NORTH1} 個街區。`, facts: s => { const w = M.walker(c(s)); return [['east', `${Math.floor(w.x + 1e-6)} / ${M.EAST1} 個街區`], ['north', `${Math.floor(w.y + 1e-6)} / ${M.NORTH1} 個街區`]]; } },
  county: { text: "一張有兩個虛構城鎮的郡地圖。", facts: () => [['towns', "米爾布魯克、派恩山"]] },
  bar2: { text: `在這張地圖上，比例尺的一段長度代表 ${M.SCALE.miles} 英里。`, facts: () => [["1 段長度", `${M.SCALE.miles} miles`]] },
  ruler: { text: "把比例尺從一個城鎮頭尾相接地放到另一個城鎮。", facts: s => { const n = M.laid2(c(s)); return [["放了幾段", `${n} of ${M.SCALE.lengths}`], ['distance', `${n * M.SCALE.miles} miles`]]; } },
  world: { text: "整個世界被壓平在紙上。地球儀就不會把它拉長變形。", facts: () => [['continents', String(M.CONTINENTS.length)], ['oceans', String(M.OCEANS.length)]] },
  cont: { text: "洲是地球上七大陸地之一。", facts: s => [['lit', M.contAt(c(s))], ['largest', M.CONTINENTS[0]], ['smallest', M.CONTINENTS.at(-1)]] },
  equator: { text: "赤道：緯度 0°，在北極和南極正中間的線。", facts: () => [['latitude', '0°']] },
  meridian: { text: "本初子午線：經度 0°。它穿過倫敦的格林威治。", facts: () => [['longitude', '0°']] },
  city: { text: "一座城市的緯度和經度：它的兩條線交會的地方。", facts: s => { const cy = M.CITIES[M.cityAt(c(s)).k]; return [['city', cy.name], ['latitude', M.fmtLat(cy.lat)], ['longitude', M.fmtLon(cy.lon)]]; } },
  valley: { text: "一個虛構的河谷：山丘、河流、小鎮、道路和農場。", facts: () => [['themes', String(M.THEMES.length)]] },
  themes: { text: "地理五大主題。紅色的東西屬於正在看的那個主題。", facts: s => { const t = M.THEMES[M.themeAt(c(s))]; return [['theme', t[0]], ['asks', t[1]]]; } },
};
