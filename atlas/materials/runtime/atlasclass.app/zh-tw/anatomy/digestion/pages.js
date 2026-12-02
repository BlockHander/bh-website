// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const org = k => M.ORGANS.find(o => o.key === k);
const orgNow = s => M.ORGANS[M.cycle(s, 'tract', M.ORGANS.length).k];
const sp = k => M.SPLIT.find(p => p.key === k);
const dc = k => M.DUCTS.find(d => d.key === k);
const at = k => M.ATP.find(a => a.key === k);
const mk = M.MEAL, kc = M.KCAL;

export const PAGES = [
  {
    kicker: "第 8 章", title: "消化與代謝", sub: "消化道、化學性消化、吸收,以及細胞如何從食物中獲得能量",
    body: `
      <p class="lede">食物由大分子組成,無法穿過細胞膜。消化把它們分解成可以被吸收進血液的小分子;代謝再把這些小分子轉變成能量與建構材料。</p>
      <p><b>消化道</b>是一條從口到肛門的長管;<b>附屬器官</b>(牙齒、舌頭、唾液腺、肝臟、膽囊、胰臟)雖有幫助,但食物不會經過它們。圖中依序點亮每一個:</p>
      ${tbl(['organ', 'does'], M.ORGANS.map(o => [o.name, o.does]))}
      <p>一路上,消化系統進行六個過程:<b>攝食</b>、<b>推進</b>(吞嚥、蠕動)、<b>機械性消化</b>(咀嚼、攪動)、<b>化學性消化</b>(酶)、<b>吸收</b>,以及<b>排便</b>。在大腸中,水分被吸收,數兆個細菌發酵剩下的纖維,並製造一些維生素(維生素 K 與一些 B 群維生素)。</p>`,
    cam: { target: [ST.tract, 6.2, 0], az: -10, el: 6, dist: 22 }, lit: 'stomach', look: {}, scene: 'tract',
    fig: "消化系統",
  },
  {
    kicker: '8.1', title: "口腔、食道與胃", sub: "咀嚼、吞嚥、蠕動、胃酸",
    body: `
      <p class="lede">在口腔中,咀嚼把食物撕碎,唾液把它潤濕並開始消化澱粉,形成柔軟的一團,稱為<b>食團</b>。</p>
      <p>吞嚥把食團推進咽;會厭折下來蓋住喉,所以食物會進入<b>食道</b>,而不是呼吸道。接著由<b>蠕動</b>接手:食團後方的一圈肌肉收縮,前方的肌肉放鬆,這個波動就往下傳。因為這是擠壓,而不是掉下去,所以你躺著吞嚥,甚至倒立吞嚥也可以。圖中演示了一次波動。</p>
      <p><b>胃</b>儲存食物,並用胃液攪動它:</p>
      <ul>
        <li><b>鹽酸</b>使胃內容物呈強酸性,pH ${M.PH[0]}–${M.PH[1]}:它殺死大部分微生物,並使蛋白質變性展開。</li>
        <li><b>胃蛋白酶</b>以無活性的胃蛋白酶原形式製造,由酸活化,開始消化蛋白質。</li>
        <li>一層厚厚的<b>黏液</b>保護胃壁不被自己的酸侵蝕;黏液失效時,就會形成潰瘍(常與<i>幽門螺旋桿菌</i>有關)。</li>
      </ul>
      <p>結果是濃湯般的<b>食糜</b>,經由幽門括約肌,一次一點地放進小腸。</p>`,
    cam: { target: [ST.esoph, 5.0, 0], az: -10, el: 6, dist: 32 }, lit: 'squeeze', look: {}, scene: 'esoph',
    fig: "蠕動",
  },
  {
    kicker: '8.2', title: "化學性消化", sub: "酶把聚合物分解成單體",
    body: `
      <p class="lede">每一種養分都是聚合物,也就是由較小單位連成的鏈。消化酶切斷單位之間的鍵,每次加上一個水分子:這就是<b>水解</b>。</p>
      ${tbl(['nutrient', "被分解成", 'enzymes', 'where'], M.SPLIT.map(p => [p.name, p.into, p.enzyme, p.where]))}
      <p>每種酶只適合一種鍵,就像一把鑰匙只適合一個鎖,所以消化一餐需要好幾種酶,在好幾個地方作用。圖中依序切開每一種聚合物。</p>
      <p>脂肪很特別:它不與水混合,所以會結成一團。肝臟分泌的<b>膽汁</b>把它打散成微小的油滴(<b>乳化作用</b>),讓脂肪酶有更大的表面可以作用。膽汁裡沒有酶;它的作用就像洗碗精。</p>
      <p>醣類與蛋白質消化的最後步驟,就發生在小腸的表面,由小腸細胞上的<b>刷狀緣酵素</b>完成。有乳糖不耐症的人,製造的其中一種酶,也就是乳糖酶,太少。</p>`,
    cam: { target: [ST.enzymes, 5.4, 0], az: -6, el: 6, dist: 30 }, lit: 'carb', look: {}, scene: 'enzymes',
    fig: "切斷長鏈",
  },
  {
    kicker: '8.3', title: "小腸的吸收", sub: "皺襞、絨毛與微絨毛",
    body: `
      <p class="lede">幾乎所有的吸收都發生在小腸,活人的小腸長約 ${M.SI.m} m(${M.SI.ft} 英尺)。最重要的是它的表面積。</p>
      <p>三層折疊使表面積倍增:</p>
      <ul>
        <li>腸壁本身的<b>環狀皺襞</b>。</li>
        <li><b>絨毛</b>,指狀的突起,約一毫米高,覆蓋在皺襞上。</li>
        <li><b>微絨毛</b>,也就是「刷狀緣」,長在每個吸收細胞上。</li>
      </ul>
      <p>合起來,它們使吸收面積增加超過 ${M.SI.fold} 倍,達到約 ${M.SI.area} m²。</p>
      <p>每根絨毛內有一個微血管網,以及位於中央的一條淋巴微管,稱為<b>乳糜管</b>。糖、胺基酸、水與礦物質進入微血管,經<b>肝門靜脈</b>先送到肝臟,由肝臟加工與儲存。脂肪被包裝成<b>乳糜微粒</b>,進入乳糜管,之後經由淋巴系統到達血液。圖中顯示了這兩條路徑。</p>
      <p>在<b>乳糜瀉</b>中,對麩質的免疫反應使絨毛變平,吸收能力大幅下降。</p>`,
    cam: { target: [ST.villi, 4.6, 0], az: -8, el: 10, dist: 38 }, lit: 'villus', look: {}, scene: 'villi',
    fig: "絨毛森林",
  },
  {
    kicker: '8.4', title: "肝臟、膽囊與胰臟", sub: "流入十二指腸的東西",
    body: `
      <p class="lede">小腸的第一段,<b>十二指腸</b>,同時接收三樣東西:來自胃的酸性食糜、膽汁與胰液。</p>
      ${tbl(['', 'from', 'does'], M.DUCTS.map(d => [d.name, d.from, d.does]))}
      <p>胰臟分泌的碳酸氫根,和它的酶一樣重要:腸道的酶在接近中性的 pH 下作用最好,而十二指腸的內襯沒有胃那種抵抗酸的保護。</p>
      <p><b>肝臟</b>做的事遠不止製造膽汁。它是身體的化學工廠:儲存肝醣、維生素與鐵;製造白蛋白與纖維蛋白原等血漿蛋白;把蛋白質分解產生的氨轉變成<b>尿素</b>;並解毒藥物與酒精。來自腸道、富含養分的血液,先經由肝門靜脈到達肝臟。</p>
      <p>當膽汁(藍色)、胰液(紅色)與食糜(深色)流入十二指腸時,圖中會依序點亮每個來源。</p>`,
    cam: { target: [ST.ducts - 0.4, 5.2, 0], az: -8, el: 6, dist: 42 }, lit: 'bile', look: {}, scene: 'ducts',
    fig: "進入十二指腸",
  },
  {
    kicker: '8.5', title: "細胞呼吸", sub: "把葡萄糖變成 ATP",
    body: `
      <p class="lede">吸收進來的葡萄糖是細胞的主要燃料。細胞呼吸一步一步釋放它的能量,並儲存在<b>ATP</b>中,也就是細胞的能量貨幣。</p>
      <p class="eq">葡萄糖 + 6 O₂ → 6 CO₂ + 6 H₂O + ATP(與熱量)</p>
      ${tbl(['stage', 'where', "每個葡萄糖的 ATP", "需要 O₂"], M.ATP.map(a => [a.name, a.where, a.n, a.o2]))}
      <p>整體來說,有氧呼吸每個葡萄糖淨得約 ${at('glyc').n} + ${at('krebs').n} + ${at('etc').n} = ${M.ATP_TOTAL} 個 ATP,幾乎全部來自需要 O₂ 的電子傳遞鏈。沒有 O₂ 時,細胞只能退回只靠糖解作用,每個葡萄糖只得 ${at('glyc').n} 個 ATP,並把丙酮酸變成乳酸;肌肉在短跑衝刺時,就是這樣快速製造一陣 ATP。</p>
      <p>脂肪與蛋白質也餵給同一條途徑:脂肪酸被切成兩個碳的片段,進入克氏循環;胺基酸在移除氮(並轉變成尿素)之後,從好幾個點進入。圖中一個階段一個階段地填上 ATP。</p>`,
    cam: { target: [ST.atp - 1, 3.6, 0], az: -6, el: 6, dist: 36 }, lit: 'etc', look: {}, scene: 'atp',
    fig: "一個葡萄糖產生的 ATP",
  },
  {
    kicker: '8.6', title: "能量與營養", sub: "熱量、代謝率與平衡",
    body: `
      <p class="lede">食物的能量以千卡(kcal)計算,也就是食品標示上的「大卡」。醣類與蛋白質每公克約提供 ${kc.carb} kcal;脂肪每公克約提供 ${kc.fat},是它們的兩倍多。</p>
      <p>以一餐為例,有 ${mk.carb} g 醣類、${mk.prot} g 蛋白質與 ${mk.fat} g 脂肪(假設的):</p>
      <p class="eq">${mk.carb} × ${kc.carb} + ${mk.prot} × ${kc.prot} + ${mk.fat} × ${kc.fat} = ${mk.carb * kc.carb} + ${mk.prot * kc.prot} + ${mk.fat * kc.fat} = ${M.mealKcal(mk)} kcal</p>
      <p>圖中把這個總和堆起來。身體以三種方式消耗能量:<b>基礎代謝率</b>(讓細胞在休息時維持存活:對大多數人是最大的一份)、身體活動,以及消化食物。當攝取量與消耗量相等時,體重保持穩定;多出來的會被儲存,大部分變成脂肪,因為脂肪每公克能儲存最多能量。</p>
      <p>除了能量,食物還提供身體自己無法製造的東西:必需胺基酸與必需脂肪酸、<b>維生素</b>(脂溶性的 A、D、E、K,儲存在體內;水溶性的 B 與 C,不儲存),以及鈣、鐵與碘等<b>礦物質</b>。</p>`,
    cam: { target: [ST.kcal, 3.6, 0], az: -6, el: 6, dist: 38 }, lit: 'meal', look: {}, scene: 'kcal',
    fig: "計算能量",
  },
];

const organ = k => ({ text: `${org(k).name}: ${org(k).does}.`, facts: s => [["屬於", org(k).tract ? "消化道" : "附屬器官"], ["目前亮起", orgNow(s).name]] });
const split = k => ({ text: `${sp(k).name} → ${sp(k).into}.`, facts: () => [['enzymes', sp(k).enzyme], ['where', sp(k).where]] });
const duct = k => ({ text: `${dc(k).name},來自${dc(k).from}。`, facts: () => [['does', dc(k).does]] });
const stage = k => ({ text: `${at(k).name},位於${at(k).where}。`, facts: () => [['ATP', `每個葡萄糖 ${at(k).n}`], ['O₂', at(k).o2]] });
export const PLATES = {
  bodyD: { text: "身體,透視圖。", facts: () => [["小腸", `長約 ${M.SI.m} m`]] },
  mouth: organ('mouth'), esophagus: organ('esophagus'), stomach: organ('stomach'), liver: organ('liver'), pancreas: organ('pancreas'), small: organ('small'), large: organ('large'), rectum: organ('rectum'),
  esoTube: { text: "食道,有一圈圈的環肌。", facts: () => [["移動食物的方式", 'peristalsis']] },
  stomachE: { text: "胃。", facts: () => [["內容物的 pH", `${M.PH[0]}–${M.PH[1]}`], ['enzyme', 'pepsin']] },
  squeeze: { text: "食團後方收縮的一圈肌肉。", facts: () => [['wave', 'peristalsis']] },
  bolus: { text: "食團:與唾液混合的咀嚼過的食物。", facts: s => [['position', `已往下走了 ${Math.round(100 * M.U(s, 'esoph'))}%`]] },
  carb: split('carb'), prot: split('prot'), fat: split('fat'),
  enzymeD: { text: "一個消化酶,以水解方式切斷鍵。", facts: () => [['adds', "每個鍵用一個水分子"]] },
  wall: { text: "小腸壁。", facts: () => [["吸收面積", `約 ${M.SI.area} m²`]] },
  villus: { text: "絨毛,每根都有一個微血管網與一條乳糜管。", facts: () => [["使面積增加", `有皺襞與微絨毛,增加超過 ${M.SI.fold} 倍`]] },
  capV: { text: "絨毛中的微血管。", facts: () => [["吸收", "糖、胺基酸、水、礦物質"], ["首先送到", "肝臟"]] },
  lacteal: { text: "乳糜管:淋巴微管。", facts: () => [["吸收", "脂肪,以乳糜微粒形式"]] },
  nutrients: { text: "被吸收的養分。", facts: () => [['dark', "進入血液"], ['blue', "進入淋巴"]] },
  bile: duct('bile'), juice: duct('juice'), cck: duct('cck'),
  flowsD: { text: "膽汁、胰液與食糜在十二指腸會合。", facts: () => [['bicarbonate', "中和酸"]] },
  glucoseA: { text: "葡萄糖,分裂成兩個丙酮酸。", facts: () => [['glycolysis', `${at('glyc').n} 個 ATP,不需要 O₂`]] },
  mito: { text: "一個粒線體。", facts: () => [['makes', `${M.ATP_TOTAL} 個 ATP 中的約 ${at('krebs').n + at('etc').n} 個`]] },
  glyc: stage('glyc'), krebs: stage('krebs'), etc: stage('etc'),
  perGram: { text: "每公克各種養分的能量。", facts: () => [['carbohydrate', `${kc.carb} kcal`], ['protein', `${kc.prot} kcal`], ['fat', `${kc.fat} kcal`]] },
  meal: { text: "一餐的能量,一種養分一種養分地計算(假設的)。", facts: () => [['total', `${M.mealKcal(mk)} kcal`]] },
};
