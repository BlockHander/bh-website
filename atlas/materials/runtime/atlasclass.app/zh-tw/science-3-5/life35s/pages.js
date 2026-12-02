// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const arrowList = l => l.join(' → ');

export const PAGES = [
  {
    kicker: "第2章", title: "生命週期與性狀", sub: "生物如何成長、遺傳與生存",
    body: `
      <p class="lede">每一種生物都會出生、成長、生下自己的後代,最後死亡。這個循環就是它的<b>生命週期</b>。</p>
      <p>生物還會從父母身上得到<b>特徵</b>,有些特徵能幫助它們在居住的地方生存。這一章先從蝴蝶的生命週期開始。</p>`,
    cam: { target: [ST.cycle, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'now1', look: {}, scene: 'cycle',
    fig: "蝴蝶的生命週期",
  },
  {
    kicker: "2.1 · 3 年級", title: "生命週期", sub: "出生、成長、繁殖、死亡",
    body: `
      <p class="lede">蝴蝶的一生有 ${M.BUTTERFLY.length} 個階段:${arrowList(M.BUTTERFLY)}。</p>
      <ul class="rules">
        <li><b>卵:</b>成蟲把卵產在葉子上。</li>
        <li><b>毛毛蟲</b>(幼蟲):它孵化出來,吃葉子,長得很快。</li>
        <li><b>蛹:</b>在蛹裡面,身體變成蝴蝶。</li>
        <li><b>成蟲:</b>蝴蝶會飛、交配、產卵。循環又重新開始。</li>
      </ul>
      <p>別的生物有不同的階段,但每一種生命週期都有出生、成長、繁殖和死亡。</p>
      ${rows(['frog', "菜豆植株"], M.FROG.map((f, i) => [f, M.BEAN[i]]))}`,
    cam: { target: [ST.cycle, 0, 0], az: 14, el: 10, dist: 36 }, lit: 'pupa1', look: {}, scene: 'cycle',
    fig: "四個階段,一圈又一圈",
  },
  {
    kicker: "2.2 · 3 年級", title: "來自父母的特徵", sub: "相像,但不完全一樣",
    body: `
      <p class="lede"><b>特徵</b>是生物身上的某個特點,像是毛色、眼睛的顏色,或葉子的形狀。</p>
      <p>許多特徵是<b>遺傳</b>來的:它們從父母傳給後代。圖中,灰色的貓媽媽和白色的貓爸爸生了 ${M.KITTENS} 隻小貓。有些小貓像媽媽是灰色,有些像爸爸是白色。</p>
      <p>後代和父母很像,但不會完全一樣。兄弟姊妹之間也有差別。這些差別叫做<b>變異</b>。</p>
      <p>有些事是學來的,不是遺傳的。貓會學到食物碗在哪裡;人會學騎腳踏車。</p>`,
    cam: { target: [ST.traits, 1.2, 0], az: -10, el: 16, dist: 26 }, lit: 'lines2', look: {}, scene: 'traits',
    fig: "一個貓家族",
  },
  {
    kicker: "2.3 · 3 年級", title: "特徵與環境", sub: "你住的地方也會改變你",
    body: `
      <p class="lede"><b>環境</b>可以改變生物的特徵。</p>
      <p>兩顆菜豆種子來自同一包。兩顆都放在同一個有陽光的窗邊,種在一樣的土裡。一顆每天澆水,另一顆幾乎不澆水。經過 ${M.WEEKS} 週後(虛構的結果):</p>
      ${rows(['plant', 'height'], [["每天澆水", `${M.WET_CM} cm`], ["幾乎不澆水", `${M.DRY_CM} cm`]])}
      <p>澆水的植物高了 ${M.GAP_CM} 公分。只有水不一樣,所以是水造成了差別。</p>
      <p>動物也會改變。一隻吃太多又不運動的狗會變胖。光線太少的植物會長得又細又蒼白。</p>`,
    cam: { target: [ST.plants, 3.6, 0], az: 8, el: 8, dist: 28 }, lit: 'wet3', look: {}, scene: 'plants',
    fig: "兩株菜豆,一株有澆水",
  },
  {
    kicker: "2.4 · 3 年級", title: "群居生活", sub: "在一起更安全、更強大",
    body: `
      <p class="lede">有些動物過著<b>群體</b>生活。待在群體裡能幫助它們生存。</p>
      <ul class="rules">
        <li><b>保持安全:</b>魚群一起游。獵食者很難從中挑出一條魚,而且有很多雙眼睛一起注意危險。</li>
        <li><b>找食物:</b>狼成群獵食,所以能抓到比單獨一隻狼更大的動物。</li>
        <li><b>分工合作:</b>在螞蟻的巢或蜂巢裡,每隻昆蟲都有自己的工作。</li>
        <li><b>保暖:</b>企鵝在寒冷的天氣裡會緊緊靠在一起。</li>
      </ul>`,
    cam: { target: [ST.school + 1.5, 0.6, 0], az: 0, el: 34, dist: 34 }, lit: 'school4', look: {}, scene: 'school',
    fig: "一群魚和一個獵食者",
  },
  {
    kicker: "2.5 · 3 年級", title: "有助於生存的差異", sub: "變異可以是一種優勢",
    body: `
      <p class="lede">同一種生物並不是個個都一樣。有時候,一點差異能幫助它生存。</p>
      <p>蛾停在深色樹皮的樹上。鳥會吃牠們看得見的蛾。夏天開始時,有 ${M.MOTHS.dark} 隻深色蛾和 ${M.MOTHS.light} 隻淺色蛾(虛構的數字)。到了夏天結束:</p>
      ${rows(['moths', 'start', 'end'], [['dark', M.MOTHS.dark, M.LEFT.dark], ['light', M.MOTHS.light, M.LEFT.light]])}
      <p>深色蛾和樹皮融為一體。這叫做<b>保護色</b>,所以牠們有更多存活下來並產卵。</p>
      <p>其他有幫助的差異:刺比較長的植物比較少被吃;跑得比較快的兔子比較常逃脫。</p>`,
    cam: { target: [ST.moths, 4.2, 0], az: 12, el: 8, dist: 38 }, lit: 'count5', look: {}, scene: 'moths',
    fig: "深色樹皮上的蛾",
  },
  {
    kicker: "2.6 · 3 年級", title: "化石與改變中的棲息地", sub: "過去的線索,以及一個地方改變時會發生什麼事",
    body: `
      <p class="lede"><b>化石</b>是很久以前的生物留下來的東西,保存在岩石裡。</p>
      <p>化石能告訴我們這些地方以前的樣子。乾燥山丘岩石裡的海貝殼,顯示這裡曾經被海洋覆蓋。在南極洲發現的樹木化石,顯示那裡曾經溫暖到足以長出森林。</p>
      <p>在任何棲息地,有些生物能很好地存活,有些不太容易,有些則完全無法存活。在炎熱乾燥的沙漠裡:</p>
      ${rows(["生物", "在沙漠裡"], M.DESERT.map(([a, b]) => [a, b]))}
      <p>當棲息地改變,例如池塘乾涸,有些生物會搬走,有些會死亡,也會有新的種類搬進來。</p>`,
    cam: { target: [ST.fossils, 2.4, 0], az: -14, el: 12, dist: 34 }, lit: 'shells6', look: {}, scene: 'fossils',
    fig: "乾燥山丘裡的海貝殼",
  },
];

export const PLATES = {
  ring1: { text: "生命週期:四個階段,然後重新開始。", facts: () => [['stages', String(M.BUTTERFLY.length)]] },
  egg1: { text: "一顆卵,產在小毛毛蟲可以吃的葉子上。", facts: () => [['stage', "1 / 4"]] },
  larva1: { text: "毛毛蟲,也就是幼蟲:它吃東西,不斷長大。", facts: () => [['stage', "2 / 4"]] },
  pupa1: { text: "蛹,也就是蛹期:在裡面,身體重新改造成蝴蝶。", facts: () => [['stage', "3 / 4"]] },
  adult1: { text: "成蟲蝴蝶:它交配並產卵。", facts: () => [['stage', "4 / 4"]] },
  now1: { text: "紅色標記沿著循環走,一次走一個階段。", facts: s => [["目前階段", M.BUTTERFLY[M.stageAt(s.c)]]] },
  floor2: { text: "貓家族坐著的地板。", facts: () => [] },
  parents2: { text: "爸媽:灰色的媽媽和白色的爸爸。", facts: () => [] },
  kittens2: { text: `${M.KITTENS} 隻小貓。每隻的毛色都像其中一位家長,而且大小各有一點不同。`, facts: s => [["目前的小貓數", String(M.kitShown(s.c))]] },
  lines2: { text: "紅線顯示每隻小貓的毛色來自哪一位家長。", facts: () => [["灰色小貓", String(M.KIT_FUR.filter(p => p === 'dark').length)], ["白色小貓", String(M.KIT_FUR.filter(p => p === 'paper').length)]] },
  table3: { text: "有陽光的窗台:兩株植物得到一樣的光線。", facts: () => [] },
  wet3: { text: "每天澆水的植物(虛構的結果)。", facts: s => [['week', String(M.weekAt(s.c))], ['height', `${Math.round(M.grow(s.c) * M.WET_CM)} cm`]] },
  dry3: { text: "幾乎不澆水的植物(虛構的結果)。", facts: s => [['week', String(M.weekAt(s.c))], ['height', `${Math.round(M.grow(s.c) * M.DRY_CM)} cm`]] },
  water3: { text: "水:唯一不一樣的地方。", facts: () => [] },
  sea4: { text: "開闊的水域,沒有地方可躲。", facts: () => [] },
  school4: { text: "一群魚像一個整體一起游。獵食者無法從中挑出單獨一條魚。", facts: () => [['fish', String(M.FISH)]] },
  hunter4: { text: "一條大魚在獵食。它靠近了,然後放棄。", facts: () => [] },
  tree5: { text: "一棵深色樹皮的樹,蛾就停在上面。", facts: () => [] },
  dark5: { text: "深色蛾:在深色樹皮上,鳥很難看見。", facts: s => [['left', `${M.alive('dark', s.c)} of ${M.MOTHS.dark}`]] },
  light5: { text: "淺色蛾:鳥很容易發現。", facts: s => [['left', `${M.alive('light', s.c)} of ${M.MOTHS.light}`]] },
  count5: { text: "隨著夏天過去,還剩下多少隻蛾(虛構的數字)。", facts: s => [['dark', String(M.alive('dark', s.c))], ['light', String(M.alive('light', s.c))]] },
  rock6: { text: "一層一層的岩石。最底下的層最古老。", facts: () => [] },
  shells6: { text: "海貝殼化石。它們顯示這個地方曾經在海底。", facts: () => [] },
  sea6: { text: "很久以前覆蓋這個地方的海洋。", facts: () => [] },
  land6: { text: "現在這裡是乾燥的陸地,上面長著草。", facts: () => [] },
};
