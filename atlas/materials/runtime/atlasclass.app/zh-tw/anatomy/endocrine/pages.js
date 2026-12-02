// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const gl = k => M.GLANDS.find(q => q.key === k);
const zn = k => M.ZONES.find(z => z.key === k);
const glandNow = s => M.GLANDS[M.cycle(s, 'glands', M.GLANDS.length).k];
const zoneNow = s => M.ZONES[M.cycle(s, 'adrenal', M.ZONES.length).k];

export const PAGES = [
  {
    kicker: "第 5 章", title: "激素與生殖", sub: "內分泌腺、激素如何作用與受到控制,以及生殖週期",
    body: `
      <p class="lede">內分泌系統是身體緩慢而持久的控制系統。它的腺體把<b>激素</b>釋放到血液中,由血液送到各處;只有帶有相應<b>受體</b>的細胞才會反應。</p>
      <p>與神經系統相比,它的作用較慢(幾秒到幾天,而不是毫秒),但效果持續得更久:生長、代謝、水分與鹽類平衡、壓力反應與生殖。這兩個系統一起運作,<b>下視丘</b>就是它們的交會處。</p>
      ${tbl(['gland', "主要激素", 'does'], M.GLANDS.map(q => [q.name, q.makes, q.does]))}
      <p>圖中依序點亮每個腺體。有些通常不被稱為腺體的器官也會製造激素:包括心臟、腎臟、胃與脂肪組織。</p>`,
    cam: { target: [ST.glands, 6.2, 0], az: -12, el: 6, dist: 30 }, lit: 'thyroidE', look: {}, scene: 'glands',
    fig: "內分泌腺",
  },
  {
    kicker: '5.1', title: "激素如何作用", sub: "受體、第二傳訊者與類固醇",
    body: `
      <p class="lede">激素要先與受體結合,才會發揮作用。受體在哪裡,取決於這個激素是溶於水還是溶於脂肪。</p>
      <ul>
        <li><b>水溶性激素</b>(胰島素等胜肽與蛋白質,以及腎上腺素等胺類激素)無法穿過細胞膜。它們與<b>細胞表面的受體</b>結合,在細胞內引發<b>第二傳訊者</b>,最常見的是<b>環腺苷單磷酸(cAMP)</b>。第二傳訊者活化酶,訊號因此被放大:一個激素分子可以改變成千上萬個反應。</li>
        <li><b>脂溶性激素</b>(由膽固醇製成的類固醇,例如皮質醇、雌激素與睪固酮,以及甲狀腺素)直接穿過細胞膜,與<b>細胞內的受體</b>結合。激素與受體形成的組合作用在 DNA 上,改變哪些基因被讀取,所以這些效果開始得較慢,但持續得較久。</li>
      </ul>
      <p>圖中顯示了兩者:一個胜肽與表面受體結合,cAMP 在細胞內擴散(左);一個類固醇進入細胞,與細胞核附近的受體結合(右)。</p>
      <p>細胞的反應也取決於它有多少受體:當激素濃度持續偏高時,細胞可以製造較少的受體(<b>下調</b>);濃度偏低時,則製造較多(<b>上調</b>)。</p>`,
    cam: { target: [ST.receptors, 5.4, 0], az: -8, el: 6, dist: 40 }, lit: 'surfaceR', look: {}, scene: 'receptors',
    fig: "兩種進入方式",
  },
  {
    kicker: '5.2', title: "下視丘與腦下垂體", sub: "連結腦與腺體的總樞紐",
    body: `
      <p class="lede">腦下垂體只有豌豆大,由一條柄懸掛在下視丘下方。它有兩個部分,作用方式完全不同。</p>
      <p><b>腦下垂體前葉</b>是腺體組織。下視丘經由一小段血管,稱為<b>門脈系統</b>,把<b>釋放激素</b>與<b>抑制激素</b>送給它,它再據此製造並釋放自己的激素:</p>
      ${tbl(['hormone', 'target', 'effect'], M.ANTERIOR)}
      <p><b>腦下垂體後葉</b>是神經組織,不製造激素。下視丘的神經元製造兩種激素,沿著軸突往下送,由腦下垂體後葉儲存並釋放:</p>
      ${tbl(['hormone', 'target', 'effect'], M.POSTERIOR)}
      <p>圖中交替顯示這兩條路徑:血液(紅色)通往前葉,軸突(藍色)通往後葉。</p>`,
    cam: { target: [ST.pituitary, 5.0, 0], az: -10, el: 6, dist: 34 }, lit: 'anterior', look: {}, scene: 'pituitary',
    fig: "兩個葉,兩條路徑",
  },
  {
    kicker: '5.3', title: "負回饋:甲狀腺", sub: "激素濃度如何維持在正常範圍",
    body: `
      <p class="lede">大多數激素由<b>負回饋</b>控制:激素自己的作用,會關閉它的釋放。甲狀腺是標準的例子。</p>
      <ol>
        <li>下視丘釋放 <b>TRH</b>(甲狀腺釋放激素)。</li>
        <li>TRH 使腦下垂體前葉釋放 <b>TSH</b>(促甲狀腺激素)。</li>
        <li>TSH 使甲狀腺釋放 <b>T₄ 與 T₃</b>,它們由胺基酸酪胺酸與碘合成。製造的 T₄ 多得多,但 T₃ 的效力較強;細胞會把 T₄ 轉換成 T₃。</li>
        <li>T₃ 與 T₄ 提高幾乎每個細胞的代謝率,也會回饋給下視丘與腦下垂體,使 <b>TRH 與 TSH 的釋放減慢</b>。</li>
      </ol>
      <p>濃度低時,回饋較弱,所以有更多 TRH 與 TSH 流出,濃度便上升;濃度高時,回饋較強,釋放就減少。圖中演示了這個迴路。</p>
      <p>飲食中碘太少,就表示甲狀腺素太少,於是回饋很弱,TSH 持續偏高,驅使腺體變大:這就是<b>甲狀腺腫</b>。這也是食鹽要加碘的原因。</p>`,
    cam: { target: [ST.thyroid, 5.2, 0], az: -8, el: 6, dist: 38 }, lit: 'feedbackT', look: {}, scene: 'thyroid',
    fig: "使它保持穩定的迴路",
  },
  {
    kicker: '5.4', title: "血糖:胰島素與升糖素", sub: "胰臟分泌的兩種激素,作用方向相反",
    body: `
      <p class="lede">胰臟既是消化腺,也是內分泌腺。它的<b>胰島</b>使空腹血糖維持在很窄的範圍內,約 ${M.GLU.normal[0]}–${M.GLU.normal[1]} mg/dL。</p>
      <ul>
        <li>餐後血糖上升;<b>β 細胞</b>釋放<b>胰島素</b>。胰島素讓肌肉與脂肪細胞吸收葡萄糖,肝臟則把葡萄糖儲存成<b>肝醣</b>。血糖下降。</li>
        <li>兩餐之間血糖下降;<b>α 細胞</b>釋放<b>升糖素</b>。肝臟分解肝醣,並製造新的葡萄糖,釋放到血液中。血糖上升。</li>
      </ul>
      <p>圖中畫出一天當中的一段(示意):半小時處吃了一餐,血糖上升,胰島素做出反應,幾小時後血糖下降,由升糖素處理。</p>
      <p>在<b>糖尿病</b>中,這個機制失靈:<b>第 1 型</b>是免疫系統破壞 β 細胞,所以完全沒有胰島素;較常見的<b>第 2 型</b>,則是細胞對胰島素的反應不佳。血糖持續偏高(高血糖);兩次檢驗的空腹血糖都在 ${M.GLU.diabetes} mg/dL 以上,是常用的診斷切點(美國糖尿病學會)。</p>`,
    cam: { target: [ST.glucose, 4.4, 0], az: -6, el: 4, dist: 46 }, lit: 'glucoseG', look: {}, scene: 'glucose',
    fig: "餐後",
  },
  {
    kicker: '5.5', title: "腎上腺與壓力", sub: "皮質與髓質",
    body: `
      <p class="lede">每個腎上腺位於一個腎臟的上方,其實是兩個腺體合而為一:外層的<b>皮質</b>製造類固醇激素,內層的<b>髓質</b>則像是交感神經系統的一部分。</p>
      ${tbl(['layer', 'makes', 'effect'], M.ZONES.map(z => [z.name, z.makes, z.does]))}
      <p>壓力反應有兩種速度:</p>
      <ul>
        <li><b>快速:</b>交感神經刺激髓質,在幾秒內釋放<b>腎上腺素</b>與<b>正腎上腺素</b>(約 4 比 1):心跳速率、血壓與血糖上升。</li>
        <li><b>緩慢:</b>下視丘釋放 CRH,腦下垂體釋放 ACTH,皮質則釋放<b>皮質醇</b>,在數小時內提高血糖(來自蛋白質與脂肪),並抑制發炎與免疫系統。長期的高皮質醇是有代價的:肌肉萎縮、傷口癒合不良、更容易感染。</li>
      </ul>
      <p>圖中把腺體切開,從外到內依序點亮每一層。</p>`,
    cam: { target: [ST.adrenal + 1, 4.6, 0], az: -6, el: 8, dist: 34 }, lit: 'fasc', look: {}, scene: 'adrenal',
    fig: "腎上腺,由外到內",
  },
  {
    kicker: '5.6', title: "卵巢週期與子宮週期", sub: "約 28 天內的 FSH、LH、雌激素與黃體素",
    body: `
      <p class="lede">生殖系統透過減數分裂製造<b>配子</b>,也就是卵子與精子,每個都有 ${M.CHROMO.gamete} 條染色體。男性的睪丸從青春期開始,在 FSH 與睪固酮(因應 LH 而釋放)的作用下,持續製造精子。女性的卵子則在每月的週期中成熟,圖中畫出典型的 ${M.DAYS} 天週期(形狀為示意)。</p>
      <ul>
        <li><b>第 1–${M.MENSES} 天,月經:</b>子宮內膜剝落。</li>
        <li><b>濾泡期:</b>FSH 使卵巢中的一個濾泡長大;濾泡製造<b>雌激素</b>,使子宮內膜重建。</li>
        <li><b>排卵,約在第 ${M.OVULATE} 天:</b>高濃度的雌激素使腦下垂體從負回饋切換為正回饋,<b>LH 高峰</b>使濾泡釋放卵子。</li>
        <li><b>黃體期:</b>排空的濾泡變成<b>黃體</b>,製造<b>黃體素</b>(與雌激素),使子宮內膜保持就緒。若沒有懷孕,黃體約兩週後退化;黃體素下降,月經又開始。</li>
      </ul>
      <p>週期的長度因人而異;黃體期是比較固定的部分,所以排卵大約在下次月經<i>前</i> 14 天。</p>`,
    cam: { target: [ST.cycle, 5.0, 0], az: -6, el: 4, dist: 38 }, lit: 'lhC', look: {}, scene: 'cycle',
    fig: "一個循環",
  },
  {
    kicker: '5.7', title: "受精與懷孕", sub: "受精卵、卵裂、著床與 hCG",
    body: `
      <p class="lede">受精通常發生在輸卵管。許多精子到達卵子,只有一個與它融合,之後卵子的外層就會擋住其餘的精子。</p>
      <p>融合後的細胞,即<b>受精卵</b>,有 ${M.CHROMO.gamete} + ${M.CHROMO.gamete} = ${M.CHROMO.zygote} 條染色體。它以有絲分裂進行分裂,但不長大(<b>卵裂</b>):2 個細胞、4 個、8 個,然後變成一個實心的球,即<b>桑椹胚</b>,接著變成中空的<b>囊胚</b>,在受精後約一週著床於子宮內膜。圖中演示最初的幾個步驟。</p>
      <p>著床的囊胚,外層會釋放<b>人類絨毛膜促性腺激素(hCG)</b>,使黃體保持存活並持續製造黃體素,所以子宮內膜不會剝落。驗孕就是檢測 hCG。之後由胎盤接手製造黃體素與雌激素。</p>
      <p>足月的懷孕從受精起算約持續 ${M.WEEKS} 週(從最後一次月經起算約 40 週)。分娩是正回饋的例子:子宮頸被拉扯,釋放<b>催產素</b>,使宮縮增強,宮縮增強又更用力地拉扯子宮頸。</p>`,
    cam: { target: [ST.fert, 5.0, 0], az: -8, el: 6, dist: 32 }, lit: 'zygoteF', look: {}, scene: 'fert',
    fig: "最初的幾次分裂",
  },
];

const gland = k => ({ text: `${gl(k).name}: ${gl(k).makes}; ${gl(k).does}.`, facts: s => [["目前亮起", glandNow(s).name]] });
const zone = k => ({ text: `${zn(k).name}: ${zn(k).makes}. ${zn(k).does}.`, facts: s => [["目前亮起", zoneNow(s).name]] });
export const PLATES = {
  bodyE: { text: "透視的身體,顯示內分泌腺。", facts: () => [["顯示的腺體", `${M.GLANDS.length}`]] },
  hypothalamusE: gland('hypothalamusE'), pituitaryE: gland('pituitaryE'), pineal: gland('pineal'), thyroidE: gland('thyroidE'), parathyroid: gland('parathyroid'),
  thymus: gland('thymus'), adrenalE: gland('adrenalE'), pancreasE: gland('pancreasE'), gonads: gland('gonads'),
  cellsR: { text: "兩個目標細胞。激素只影響帶有它的受體的細胞。", facts: () => [['receptor', "只對一種激素有專一性"]] },
  surfaceR: { text: "細胞膜上的受體,給無法穿過細胞膜的激素。", facts: () => [['hormones', "胜肽、蛋白質、腎上腺素"]] },
  innerR: { text: "細胞內的受體,給能擴散穿過細胞膜的激素。", facts: () => [['hormones', "類固醇、甲狀腺素"], ["作用於", "基因表現"]] },
  hormoneR: { text: "胜肽激素(左)與類固醇激素(右)。", facts: s => [['now', M.recStep(M.U(s, 'receptors'))]] },
  cAMP: { text: "環腺苷單磷酸(cAMP),最常見的第二傳訊者:它在細胞內傳遞並放大訊號。", facts: () => [["由什麼做成", 'ATP']] },
  hypo: { text: "下視丘,以及懸住腦下垂體的柄(漏斗柄)。", facts: () => [['makes', "釋放激素;ADH 與催產素"]] },
  anterior: { text: "腦下垂體前葉:腺體組織,受到門脈血液帶來的激素控制。", facts: () => M.ANTERIOR.map(a => [a[0], a[1]]) },
  posterior: { text: "腦下垂體後葉:神經組織,儲存並釋放兩種下視丘激素。", facts: () => M.POSTERIOR.map(a => [a[0], a[1]]) },
  pitH: { text: "移動中的激素:釋放激素送往前葉,ADH 與催產素沿軸突送往後葉。", facts: s => [["目前路線", M.cycle(s, 'pituitary', 2).k ? "軸突(後葉)" : "門脈血液(前葉)"]] },
  axisT: { text: "甲狀腺軸,由上到下。", facts: () => M.AXIS.slice(0, 3).map((a, i) => [a, `releases ${M.AXIS_H[i]}`]) },
  thyroidT: { text: "甲狀腺:兩個葉由峽部相連,位於氣管前方。", facts: () => [['needs', 'iodine'], ["效力較強", 'T₃']] },
  downT: { text: "每個激素觸發下一個腺體。", facts: s => [["目前釋放", M.driveAt(M.U(s, 'thyroid')) > 0.5 ? 'high' : 'low']] },
  feedbackT: { text: "負回饋:甲狀腺素減慢 TRH 與 TSH 的釋放。", facts: s => [["目前的能階", M.levelAt(M.U(s, 'thyroid')) > 0.5 ? "高:強回饋" : "低:弱回饋"]] },
  levelT: { text: "血液中甲狀腺素的濃度(相對值)。", facts: s => [['now', `刻度的 ${Math.round(100 * M.levelAt(M.U(s, 'thyroid')))}%`]] },
  glucoseG: { text: "五小時內的血糖,中間有一餐(示意)。", facts: s => { const t = M.tGlu(M.U(s, 'glucose')); return [['now', `${Math.round(M.gluAt(t))} mg/dL`], ['hour', t.toFixed(1)]]; } },
  normalG: { text: "正常的空腹範圍。", facts: () => [['range', `${M.GLU.normal[0]}–${M.GLU.normal[1]} mg/dL`], ["糖尿病(空腹)", `${M.GLU.diabetes} mg/dL 或以上`]] },
  islets: { text: "一個胰島,它釋放的兩種激素以長條表示。", facts: () => [["β 細胞", 'insulin'], ["α 細胞", 'glucagon']] },
  insulin: { text: "胰島素:血糖高時釋放;使血糖下降。", facts: () => [['from', "β 細胞"], ['liver', "儲存肝醣"]] },
  glucagon: { text: "升糖素:血糖低時釋放;使血糖上升。", facts: () => [['from', "α 細胞"], ['liver', "分解肝醣"]] },
  kidneyA: { text: "腎臟,上方有腎上腺。", facts: () => [["腎上腺又稱為", "腎上腺(suprarenal gland)"]] },
  glom: zone('glom'), fasc: zone('fasc'), retic: zone('retic'), medulla: zone('medulla'),
  hormonesC: { text: "28 天週期內的激素濃度(示意的形狀):FSH、雌激素、今天的標記。", facts: s => [['day', `${Math.min(Math.floor(M.dayAt(M.U(s, 'cycle'))) + 1, M.DAYS)}`]] },
  lhC: { text: "LH:它的高峰由高濃度的雌激素引發,觸發排卵。", facts: () => [['ovulation', `約第 ${M.OVULATE} 天`]] },
  progC: { text: "黃體素,排卵後由黃體分泌。", facts: () => [['keeps', "使子宮內膜準備好著床"]] },
  ovaryC: { text: "卵巢:一個濾泡長大、排卵,並變成黃體。", facts: s => [['now', M.phase(M.dayAt(M.U(s, 'cycle')))]] },
  liningC: { text: "子宮內膜:剝落、重建、維持。", facts: s => [['now', M.phase(M.dayAt(M.U(s, 'cycle')))]] },
  eggF: { text: "卵子(次級卵母細胞),在它的外層裡面。", facts: () => [['chromosomes', `${M.CHROMO.gamete}`]] },
  spermF: { text: "精子到達卵子。", facts: () => [["條染色體(各自)", `${M.CHROMO.gamete}`]] },
  zygoteF: { text: "受精卵與它最初的分裂(卵裂)。", facts: s => [['now', M.FERT[M.fertAt(M.U(s, 'fert'))]], ['chromosomes', `${M.CHROMO.zygote}`]] },
};
