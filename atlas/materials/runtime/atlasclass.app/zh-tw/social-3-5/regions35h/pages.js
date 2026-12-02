// Regions of the United States, page by page: text on the left; for the figure the camera, the one lit thing and which
// scene's readout shows. Every number and place comes from model.js.
import * as M from './model.js';
import { mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const R = k => M.REGIONS.find(r => r.key === k);
const res = w => M.RESOURCES.find(r => r[0] === w);
const MAPCAM = which => ({ target: at(which, -96, 36.5), az: 0, el: 56, dist: 72 });

export const PAGES = [
  {
    kicker: "第2章", title: "美國的各個地區", sub: "土地、水、資源和各州",
    body: `
      <p class="lede">美國有 ${M.STATES} 個州。地理學家把它們分成幾個<b>地區</b>：地區是裡面各地有共同特徵的範圍。</p>
      <p>一種常見的分法分成 ${M.REGIONS.length} 個地區：${M.REGIONS.slice(0, -1).map(r => r.name).join(', ')}和${M.REGIONS.at(-1).name}。同一地區的州彼此相鄰，常常有相似的地形、氣候和謀生方式。</p>
      ${rows(['region', 'states'], M.REGIONS.map(r => [r.name, String(r.states.length)]))}
      <p>不是每一本書都用同樣的方式畫分界線。有些書把德拉瓦州、馬里蘭州或西維吉尼亞州放進別的地區。阿拉斯加和夏威夷不在這張地圖上，屬於西部。</p>`,
    cam: MAPCAM('regions'), lit: 'region', look: {}, scene: 'regions',
    fig: "五大地區",
  },
  {
    kicker: '2.1 · Grade 4', title: "山脈與平原", sub: "土地的形狀",
    body: `
      <p class="lede"><b>地形</b>是土地自然形成的形狀，像山、山谷或平原。</p>
      <ul class="rules">
        <li><b>洛磯山脈</b>穿過西部。它們又高又崎嶇。</li>
        <li><b>阿帕拉契山脈</b>穿過東部。它們老得多，被磨得比較低、比較圓。</li>
        <li><b>大平原</b>位在兩者之間：寬廣平坦的土地，適合種田和放牧。</li>
        <li>一片低而平的<b>海岸平原</b>沿著大西洋和墨西哥灣延伸。</li>
      </ul>
      <p>在圖上，越高的土地站得越高。</p>`,
    cam: MAPCAM('land'), lit: 'mountains', look: {}, scene: 'land',
    fig: "山脈與平原",
  },
  {
    kicker: "2.2 · 4 年級", title: "河流、湖泊與海岸", sub: "水在哪裡",
    body: `
      <p class="lede"><b>密西西比河</b>從明尼蘇達州的伊塔斯卡湖開始，向南流到墨西哥灣。</p>
      <p>許多較小的河流匯入它。船和駁船沿著它運送農作物和貨物。</p>
      <p>五個<b>五大湖</b>位在美國和加拿大之間：蘇必略湖、密西根湖、休倫湖、伊利湖和安大略湖。密西根湖是唯一完全在美國境內的一個。</p>
      <p>這個國家的海岸臨著太平洋、大西洋和墨西哥灣。許多大城市在海岸、湖邊和河邊發展起來，因為船可以開到那裡。</p>`,
    cam: MAPCAM('land'), lit: 'river', look: {}, scene: 'land',
    fig: "密西西比河向南流",
  },
  {
    kicker: "2.3 · 4 年級", title: "天然資源", sub: "土地和水給我們什麼",
    body: `
      <p class="lede"><b>天然資源</b>是人們使用的、來自大自然的東西，像水、土壤、樹木或石油。</p>
      <ul class="rules">
        <li><b>可再生</b>資源會重新長出來，或能被補充：森林、農作物、魚、風和陽光。</li>
        <li><b>不可再生</b>資源要花數百萬年才能形成。用掉就沒有了：石油、煤和天然氣。</li>
      </ul>
      <p>每個地區使用自己有的東西。位在${R('southwest').name}的德克薩斯州，開採的石油比其他任何州都多。位在${R('west').name}的懷俄明州，開採的煤最多。${M.NAMES[res('Corn')[5]]}在${R('midwest').name}肥沃的土壤上種玉米。華盛頓州的蘋果種得最多。緬因州以龍蝦聞名。</p>`,
    cam: MAPCAM('res'), lit: 'nonrenew', look: {}, scene: 'res',
    fig: "資源與它們的來源",
  },
  {
    kicker: "2.4 · 4 年級", title: "州與首府", sub: "每個州是怎麼組成的",
    body: `
      <p class="lede">每個州都有一個<b>首府</b>：州政府開會的城市。</p>
      <p>每個州的運作方式大致相同。它有自己的憲法，有領導它的<b>州長</b>，有制定法律的<b>州議會</b>，也有自己的法院。</p>
      <p>首府不一定是最大的城市：</p>
      ${rows(['state', 'capital', "最大城市"], M.CAPITALS.map(r => [M.NAMES[r[0]], r[1], r[4]]))}
      <p>在俄亥俄州，首府和最大城市是同一個：哥倫布。</p>`,
    cam: MAPCAM('caps'), lit: 'state', look: {}, scene: 'caps',
    fig: "一個州、它的首府和它的最大城市",
  },
];

const c = s => s.c;
export const PLATES = {
  regmap: { text: `美國：${M.STATES} 個州。`, facts: () => [['states', String(M.STATES)], ['regions', String(M.REGIONS.length)]] },
  region: { text: "圖中提到的地區，以紅色點亮。", facts: s => { const r = M.REGIONS[M.regionAt(c(s))]; return [['region', r.name], ['states', String(r.states.length)]]; } },
  landmap: { text: "美國的土地，越高的地方站得越高。", facts: () => [['ranges', M.RANGES.length + ' shown']] },
  mountains: { text: "西部的洛磯山脈和東部的阿帕拉契山脈，中間是大平原。", facts: () => M.RANGES.map(r => ['range', r.name]) },
  river: { text: "密西西比河：從明尼蘇達州的伊塔斯卡湖，向南流到墨西哥灣。", facts: () => [['starts', "伊塔斯卡湖，明尼蘇達州"], ['ends', "墨西哥灣"]] },
  resmap: { text: "一些天然資源產自哪裡。", facts: () => [['shown', String(M.RESOURCES.length)]] },
  nonrenew: { text: "不可再生：石油和煤花了數百萬年才形成。", facts: () => M.RESOURCES.filter(r => r[1] === 'nonrenewable').map(r => [r[0], M.NAMES[r[5]]]) },
  renew: { text: "可再生：農作物、樹木和魚，只要小心使用就會再長出來。", facts: () => M.RESOURCES.filter(r => r[1] === 'renewable').map(r => [r[0], M.NAMES[r[5]]]) },
  capmap: { text: "五十個州，每個都有首府。", facts: () => [['states', String(M.STATES)]] },
  state: { text: "一個州，首府的位置插著一根圖釘。", facts: s => { const r = M.CAPITALS[M.capAt(c(s))]; return [['state', M.NAMES[r[0]]], ['capital', r[1]]]; } },
  city: { text: "這個州的最大城市，以人口多少來算。", facts: s => { const r = M.CAPITALS[M.capAt(c(s))]; return [["最大城市", r[4]]]; } },
};
