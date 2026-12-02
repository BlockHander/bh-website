// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "第 3 章", title: "蛋白質分選", sub: "訊號序列、核孔與內質網",
    body: `
      <p class="lede">人類細胞約製造一萬種蛋白質，幾乎都是在細胞質基質中的核糖體上合成。每一種蛋白質都必須到達正確的區室，而且各自帶著自己的地址。</p>
      <p>這個地址就是<b>訊號序列</b>：一小段能被受體辨識的胺基酸。京特·布洛貝爾（Günter Blobel）闡明了進入內質網的蛋白質是如何被導引的，並因此獲得 1999 年諾貝爾獎。</p>
      <p>本章會描繪各個區室、解讀這些訊號，並追蹤三種進入方式：通過核孔、在蛋白質合成的同時進入內質網，以及在合成之後進入粒線體。</p>`,
    cam: { target: [ST.comp, 0, 0], az: -10, el: 8, dist: 29 }, lit: 'cellComp', look: {}, scene: 'comp',
    fig: "細胞的區室",
  },
  {
    kicker: '3.1', title: "區室", sub: "一個由許多房間組成的細胞",
    body: `
      <p class="lede">真核細胞被膜分隔成多個區室，每個區室都有自己的一組蛋白質和自己的化學環境：溶酶體呈酸性，內質網呈氧化性，細胞質基質呈還原性。</p>
      <p>在一個體積約 ${big(M.CELL_VOL)} µm³ 的肝細胞（hepatocyte）中：</p>
      <table class="data">
        <tr><th>區室</th><th>占體積的 %</th></tr>
        ${M.VOLUME.map(([n, p]) => `<tr><td>${n}</td><td>${p}</td></tr>`).join('')}
      </table>
      <p>它含有約 ${M.COUNTS.map(([n, k]) => `${big(k)} ${n}`).join(', ')}。${M.VOLUME[1][1]}% 的體積由 ${big(M.COUNTS[0][1])} 個粒線體分享，每個約 ${f(M.MITO_VOL, 2)} µm³。</p>
      <p>蛋白質在區室之間移動有三種方式：</p>
      <table class="data">
        <tr><th>方式</th><th>區室之間</th><th>如何進行</th></tr>
        ${M.ROUTES.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>內質網、高基氏體、內體和溶酶體組成一個由囊泡連接的<b>內膜系統</b>（第 4 章）。粒線體、質體和過氧化體則自成一格：它們的蛋白質直接來自細胞質基質。</p>`,
    cam: { target: [ST.comp, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'volumes', look: {}, scene: 'comp',
    fig: "各區室的體積",
  },
  {
    kicker: '3.2', title: "訊號序列", sub: "以胺基酸寫成的地址",
    body: `
      <p class="lede">訊號是靠其特性來辨識的，而不是靠確切的字母：只要有一段疏水性殘基，許多不同的內質網訊號都能發揮作用。把一個訊號移到另一種蛋白質上，那個蛋白質就會去訊號所指示的地方。</p>
      <table class="data">
        <tr><th>目的地</th><th>在多肽鏈的位置</th><th>例子</th><th>它是什麼</th></tr>
        ${M.SIGNALS.map(s => `<tr><td>${s.to}</td><td>${s.where}</td><td><code>${s.seq}</code></td><td>${s.what}</td></tr>`).join('')}
      </table>
      <p>這些例子以單字母代碼表示：內質網訊號序列；KDEL（Lys-Asp-Glu-Leu）；酵母菌細胞色素 <i>c</i> 氧化酶次單元 IV 的前導序列，含有 ${M.POS(M.SIGNALS[2].seq)} 個帶正電的殘基和 ${M.NEG(M.SIGNALS[2].seq)} 個帶負電的殘基；SV40 病毒大 T 抗原的核定位訊號（NLS）；以及過氧化體的 SKL。</p>
      <p>有些訊號用過之後就被切除（內質網訊號、粒線體前導序列）；有些則留下來，因為它們必須持續發揮作用（NLS：每次有絲分裂之後都會重新形成細胞核，核內的蛋白質必須再次輸入）。沒有訊號的蛋白質則留在細胞質基質中。</p>
      <p>出錯是有後果的。在第 1 型原發性高草酸尿症中，突變使肝臟酵素 AGT 在原有的過氧化體訊號之外又多了一個粒線體訊號；它因此跑到粒線體，在那裡無法運作。</p>`,
    cam: { target: [ST.signals, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'chains', look: {}, scene: 'signals',
    fig: "五種訊號，五個目的地",
  },
  {
    kicker: '3.3', title: "核孔", sub: "門控運輸與 Ran 循環",
    body: `
      <p class="lede">核膜由兩層膜組成，在典型的哺乳動物細胞中被 ${M.NPC.pores} 個<b>核孔複合體</b>穿透。每個核孔（脊椎動物中為 ${M.NPC.mass}）由約 ${M.NPC.nups} 種核孔蛋白組成 ${M.NPC.fold} 重對稱的環。</p>
      <p>小分子可以自由擴散通過。超過約 ${M.NPC.free} kDa 時，通過由無序的 FG 重複核孔蛋白構成的網狀孔道，擴散就變得非常緩慢，蛋白質需要護送者：<b>核輸入受體</b>（輸入蛋白），它與貨物的 NLS 結合，並擠過這張網。</p>
      <p>使輸入成為單向的是一種小型 GTP 酶，<b>Ran</b>。它的交換因子位在染色質上，所以細胞核中的 Ran 大多是 Ran-GTP；它的 GTP 酶活化蛋白位在細胞質基質中，所以那裡的 Ran 是 Ran-GDP。在圖中：</p>
      <table class="data">
        <tr><th>步驟</th><th></th></tr>
        <tr><td>1</td><td>輸入蛋白在細胞質基質中與貨物結合</td></tr>
        <tr><td>2</td><td>這一對通過核孔</td></tr>
        <tr><td>3</td><td>Ran-GTP 在細胞核中與輸入蛋白結合，貨物被釋放</td></tr>
        <tr><td>4</td><td>輸入蛋白–Ran-GTP 返回細胞質基質</td></tr>
        <tr><td>5</td><td>GTP 被水解；Ran-GDP 放開輸入蛋白，準備迎接下一個貨物</td></tr>
      </table>
      <p>輸出以相反方向進行同樣的循環：輸出蛋白只有在細胞核中與 Ran-GTP 一起時才會結合貨物，並在細胞質基質中 GTP 被水解時放下貨物。不論哪個方向，能量都來自 GTP，而方向取決於 Ran-GTP 所在的位置。</p>
      <p>這裡的往來十分繁忙。人類細胞複製其 ${f(M.HIST.genome / 1e9)} × 10<sup>9</sup> 個鹼基對，需要約 ${f(M.HISTONES / 1e8)} × 10<sup>8</sup> 個新的組織蛋白（每 ${M.HIST.bp} bp 有 ${M.HIST.perNuc} 個），全部要在 ${M.HIST.sHours} 小時的 S 期內輸入：以 3,500 個核孔計算，每個核孔每分鐘約輸入 ${big(M.histPerPoreMin(3500))} 個組織蛋白。</p>`,
    cam: { target: [ST.pore, 0, 0], az: -14, el: 10, dist: 26 }, lit: 'importin', look: {}, scene: 'pore',
    fig: "通過核孔的輸入",
  },
  {
    kicker: '3.4', title: "進入內質網", sub: "共轉譯輸入",
    body: `
      <p class="lede">要送往內質網、高基氏體、溶酶體、細胞膜或細胞外的蛋白質，起點都一樣：它們在還在合成的時候，就被穿進內質網。</p>
      <p>當 N 端的訊號序列離開核糖體時，<b>訊號辨識粒子</b>（SRP）與它結合並使轉譯暫停。SRP 把核糖體帶到內質網膜上的 <b>SRP 受體</b>，受體再把它交給 <b>Sec61 轉位子</b>，這是由 ${M.SEC61.helices} 個螺旋組成的孔道。SRP 離開，轉譯繼續，多肽鏈一邊延長，一邊直接穿過孔道進入內質網內腔。<b>訊號肽酶</b>切下訊號。</p>
      <p>正是這些進行此工作的核糖體，使內質網呈「粗糙」狀。核糖體並非事先就被指定：同一個核糖體既製造細胞質基質蛋白，也製造內質網蛋白，取決於它正在合成的蛋白質有沒有訊號。</p>
      <p>膜蛋白也在同一套機器中製造。第二段疏水序列，即<b>停止轉移</b>序列，會讓穿入停止；轉位子從側面打開，讓那一段進入脂雙層，在那裡留下成為跨膜螺旋。內部的<b>訊號錨</b>序列可以朝任一方向開始穿入。交替出現的起始與停止訊號使多次跨膜蛋白來回穿梭，所以它的拓撲結構就寫在它的序列裡。</p>
      <p>在內腔中，新的蛋白質由伴護蛋白（BiP）幫助摺疊，由蛋白質雙硫鍵異構酶形成雙硫鍵，而且大多數會在序列 Asn-X-Ser/Thr 的天門冬醯胺上接上一個由 14 個糖組成的 N-連接寡糖。摺疊錯誤的蛋白質會被送回細胞質基質，在蛋白酶體中被破壞；如果它們堆積起來，<b>未摺疊蛋白質反應</b>會減慢轉譯並製造更多伴護蛋白。</p>`,
    cam: { target: [ST.srp, 0, 0], az: -10, el: 8, dist: 26 }, lit: 'chainER', look: {}, scene: 'srp',
    fig: "蛋白質穿入內質網",
  },
  {
    kicker: '3.5', title: "粒線體與過氧化體", sub: "轉譯後輸入",
    body: `
      <p class="lede">粒線體保有自己的小型基因組，人類的為 ${big(M.MITO.mtDNA)} 個鹼基對、${M.MITO.genes} 個基因，但只編碼 ${M.MITO.mtProteins} 種蛋白質。另外約 ${big(M.MITO.proteome)} 種是在細胞質基質中製造後再輸入的：占粒線體蛋白質體的 ${f(M.IMPORTED * 100, 0)}%。</p>
      <p>它們在轉譯後以未摺疊的狀態輸入。細胞質基質中的伴護蛋白使前驅物不會摺疊起來；它 N 端的<b>前導序列</b>是一段一面帶正電荷的兩親性螺旋，會被外膜上的 <b>TOM</b> 複合體辨識。多肽鏈先穿過 TOM，再穿過內膜上的 <b>TIM23</b>，在這裡有兩種能量來源把它拉進去：</p>
      <table class="data">
        <tr><th>來源</th><th>作用</th></tr>
        <tr><td>膜電位（≈ ${M.DPSI} mV，基質為負）</td><td>把帶正電的前導序列拉過內膜</td></tr>
        <tr><td>ATP，由基質中的 Hsp70 使用</td><td>像棘輪一樣把多肽鏈的其餘部分拉進去</td></tr>
      </table>
      <p>在基質中，加工肽酶切除前導序列，蛋白質隨即摺疊。經由同一個 TOM 複合體的其他途徑，則把蛋白質送入外膜（β 桶插入機器）、膜間隙或內膜。</p>
      <p><b>過氧化體</b>輸入的蛋白質是已經摺疊好的，甚至是寡聚體，通過由它們的受體 PEX5 本身形成的孔道。它們的訊號是 C 端的 SKL（PTS1）或 N 端的 PTS2。在澤爾韋格症候群中，缺少一種過氧化體生成蛋白，過氧化體成了空殼，極長鏈脂肪酸因而堆積。</p>`,
    cam: { target: [ST.mito, 0, 0], az: -12, el: 8, dist: 26 }, lit: 'precursor', look: {}, scene: 'mito',
    fig: "穿過兩層膜進入基質",
  },
];

export const PLATES = {
  cellComp: { text: "剖開的細胞：細胞核、環繞它的粗糙內質網、高基氏體堆疊、粒線體，以及小的過氧化體、溶酶體和內體。", facts: () => M.COUNTS.map(([n, k]) => [n, big(k)]) },
  volumes: { text: "肝細胞體積在各區室中所占的比例，隨圖的進行逐一計入。", facts: () => M.VOLUME.slice(0, 5).map(([n, p]) => [n, `${p}%`]) },
  destinations: { text: "每條多肽鏈要去的地方：內質網、回到內質網、粒線體、細胞核、過氧化體。", facts: () => M.SIGNALS.map(s => [s.to, s.where]) },
  chains: { text: "五種蛋白質，訊號以紅色標示：位在 N 端、C 端，或在多肽鏈內部。", facts: s => { const g = M.SIGNALS[M.sigAt(s.c)]; return [['signal', g.seq], ['to', g.to], ['what', g.what]]; } },
  envelope: { text: "兩層膜，外膜與內質網相連，並在每個核孔周圍相接。", facts: () => [["每個細胞核的核孔數", M.NPC.pores]] },
  npc: { text: "核孔蛋白的環與輻條圍繞著中央通道，通道內襯著無序的 FG 重複序列。", facts: () => [['mass', M.NPC.mass], ["核孔蛋白的種類", `≈ ${M.NPC.nups}`], ['symmetry', `${M.NPC.fold}-fold`]] },
  importin: { text: "輸入蛋白（藍色）帶著有 NLS（紅色）的貨物通過核孔，並在細胞核中釋放它。", facts: s => [['step', M.poreStep(s.c)]] },
  ran: { text: "細胞核中的 Ran-GTP 把輸入蛋白從貨物上拉開；細胞質基質中的 GTP 水解使輸入蛋白再次獲得自由。", facts: () => [["GEF（製造 Ran-GTP）", "在染色質上，位於細胞核中"], ["GAP（製造 Ran-GDP）", "在細胞質基質中"]] },
  erMembrane: { text: "內質網膜，與外層核膜相連。", facts: () => [['lumen', "氧化性，富含伴護蛋白"]] },
  translocon: { text: "Sec61：穿過膜的通道，閒置時被堵住，有一個側向的閘門可讓螺旋進入脂雙層。", facts: () => [['helices', `${M.SEC61.helices}`]] },
  ribosome: { text: "一個 80S 核糖體正在轉譯 mRNA；它停靠在轉位子上，使多肽鏈直接從孔道穿出。", facts: () => [['subunits', "60S + 40S"]] },
  srp: { text: "SRP 在訊號一露出就與它結合，使轉譯暫停，並把核糖體帶到它的受體處。", facts: s => [['step', M.erStep(s.c)]] },
  chainER: { text: "延長中的多肽鏈穿過轉位子；訊號肽酶在內腔中移除訊號（紅色）。", facts: s => [['step', M.erStep(s.c)]] },
  mitoMembranes: { text: "外膜、膜間隙和內膜，外側為正，基質側為負。", facts: () => [['voltage', `≈ ${M.DPSI} mV`]] },
  tomtim: { text: "TOM（外膜）與 TIM23（內膜），在接觸位點排成一線。", facts: () => [['TOM', "外膜轉位酶"], ['TIM', "內膜轉位酶"]] },
  precursor: { text: "未摺疊的前驅物由其前導序列（紅色）引導；在基質中前導序列被切除，蛋白質摺疊。", facts: s => [['step', M.mitoStep(s.c)]] },
};
