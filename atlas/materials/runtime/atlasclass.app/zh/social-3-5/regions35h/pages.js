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
    kicker: "第 2 章", title: "美国的各个地区", sub: "土地、水、资源和各个州",
    body: `
      <p class="lede">美国有 ${M.STATES} 个州。地理学家把它们分成不同的<b>地区</b>：那里的各处有某些共同点。</p>
      <p>一种常见的分法有 ${M.REGIONS.length} 个地区：${M.REGIONS.slice(0, -1).map(r => r.name).join(', ')}和${M.REGIONS.at(-1).name}。同一个地区里的州彼此靠近，往往有相似的地形、气候和谋生方式。</p>
      ${rows(['region', 'states'], M.REGIONS.map(r => [r.name, String(r.states.length)]))}
      <p>不是每本书都用同样的方式划分。有的书把特拉华州、马里兰州或西弗吉尼亚州放进别的地区。阿拉斯加州和夏威夷州不在这幅地图上，它们属于西部。</p>`,
    cam: MAPCAM('regions'), lit: 'region', look: {}, scene: 'regions',
    fig: "5 个地区",
  },
  {
    kicker: '2.1 · Grade 4', title: "山脉和平原", sub: "土地的形状",
    body: `
      <p class="lede"><b>地形</b>是土地的自然形状，比如山、山谷或平原。</p>
      <ul class="rules">
        <li><b>落基山脉</b>穿过西部。它们高大而崎岖。</li>
        <li><b>阿巴拉契亚山脉</b>穿过东部。它们古老得多，被磨得更低、更圆。</li>
        <li><b>大平原</b>在两者之间：宽阔平坦的土地，适合种庄稼和放牧。</li>
        <li>一条低而平的<b>海岸平原</b>沿着大西洋和墨西哥湾延伸。</li>
      </ul>
      <p>在这张图里，地势越高，立得越高。</p>`,
    cam: MAPCAM('land'), lit: 'mountains', look: {}, scene: 'land',
    fig: "山脉和平原",
  },
  {
    kicker: "2.2 · 4年级", title: "河流、湖泊和海岸", sub: "水在哪里",
    body: `
      <p class="lede"><b>密西西比河</b>发源于明尼苏达州的伊塔斯卡湖，向南流入墨西哥湾。</p>
      <p>许多较小的河流汇入它。船和驳船沿着它运送庄稼和货物。</p>
      <p>5 个<b>五大湖</b>位于美国和加拿大之间：苏必利尔湖、密歇根湖、休伦湖、伊利湖和安大略湖。密歇根湖是其中唯一完全在美国境内的湖。</p>
      <p>这个国家有太平洋、大西洋和墨西哥湾的海岸。许多大城市都建在海岸、湖边和河边，因为船可以开到那里。</p>`,
    cam: MAPCAM('land'), lit: 'river', look: {}, scene: 'land',
    fig: "密西西比河向南流",
  },
  {
    kicker: "2.3 · 4年级", title: "自然资源", sub: "土地和水给我们什么",
    body: `
      <p class="lede"><b>自然资源</b>是人们使用的来自大自然的东西，比如水、土壤、树木或石油。</p>
      <ul class="rules">
        <li><b>可再生</b>资源会重新长出来或得到补充：森林、庄稼、鱼、风和阳光。</li>
        <li><b>不可再生</b>资源要几百万年才能形成。用掉就没有了：石油、煤和天然气。</li>
      </ul>
      <p>每个地区都使用自己拥有的资源。${R('southwest').name}的得克萨斯州，开采的石油比任何别的州都多。${R('west').name}的怀俄明州，挖出的煤最多。${M.NAMES[res('Corn')[5]]}在${R('midwest').name}的肥沃土壤上种玉米。华盛顿州出产的苹果最多。缅因州以龙虾闻名。</p>`,
    cam: MAPCAM('res'), lit: 'nonrenew', look: {}, scene: 'res',
    fig: "资源和它们的出产地",
  },
  {
    kicker: "2.4 · 4年级", title: "州和首府", sub: "每个州是怎样组织起来的",
    body: `
      <p class="lede">每个州都有一个<b>首府</b>：州政府开会的城市。</p>
      <p>每个州的运作方式大致相同。它有自己的宪法，有领导全州的<b>州长</b>，有制定本州法律的<b>立法机关</b>，还有自己的法院。</p>
      <p>首府不一定是最大的城市：</p>
      ${rows(['state', 'capital', "最大城市"], M.CAPITALS.map(r => [M.NAMES[r[0]], r[1], r[4]]))}
      <p>在俄亥俄州，首府和最大城市是同一座：哥伦布。</p>`,
    cam: MAPCAM('caps'), lit: 'state', look: {}, scene: 'caps',
    fig: "一个州、它的首府和它的最大城市",
  },
];

const c = s => s.c;
export const PLATES = {
  regmap: { text: `美国：${M.STATES} 个州。`, facts: () => [['states', String(M.STATES)], ['regions', String(M.REGIONS.length)]] },
  region: { text: "图中点名的地区，用红色点亮。", facts: s => { const r = M.REGIONS[M.regionAt(c(s))]; return [['region', r.name], ['states', String(r.states.length)]]; } },
  landmap: { text: "美国的土地，地势越高，立得越高。", facts: () => [['ranges', M.RANGES.length + ' shown']] },
  mountains: { text: "西部的落基山脉和东部的阿巴拉契亚山脉，中间是大平原。", facts: () => M.RANGES.map(r => ['range', r.name]) },
  river: { text: "密西西比河：从明尼苏达州的伊塔斯卡湖，向南流到墨西哥湾。", facts: () => [['starts', "明尼苏达州伊塔斯卡湖"], ['ends', "墨西哥湾"]] },
  resmap: { text: "一些自然资源出产在哪里。", facts: () => [['shown', String(M.RESOURCES.length)]] },
  nonrenew: { text: "不可再生：石油和煤花了几百万年才形成。", facts: () => M.RESOURCES.filter(r => r[1] === 'nonrenewable').map(r => [r[0], M.NAMES[r[5]]]) },
  renew: { text: "可再生：如果小心使用，庄稼、树木和鱼会重新长出来。", facts: () => M.RESOURCES.filter(r => r[1] === 'renewable').map(r => [r[0], M.NAMES[r[5]]]) },
  capmap: { text: "五十个州，每个州都有一个首府。", facts: () => [['states', String(M.STATES)]] },
  state: { text: "一个州，在它的首府处插着一枚图钉。", facts: s => { const r = M.CAPITALS[M.capAt(c(s))]; return [['state', M.NAMES[r[0]]], ['capital', r[1]]]; } },
  city: { text: "这个州的最大城市，按人口多少来比。", facts: s => { const r = M.CAPITALS[M.capAt(c(s))]; return [["最大城市", r[4]]]; } },
};
