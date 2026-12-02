// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const mv = v => `${v < 0 ? '−' : '+'}${Math.abs(v)} mV`;
const pt = k => M.PARTS.find(p => p.key === k);
const rg = k => M.REGIONS.find(r => r.key === k);
const region = s => M.REGIONS[M.cycle(s, 'brain', M.REGIONS.length).k];

export const PAGES = [
  {
    kicker: "第 4 章", title: "神經系統與感覺", sub: "神經元、訊號、腦與脊髓、反射、自律神經系統與眼睛",
    body: `
      <p class="lede">神經系統是身體的快速控制系統。它感知變化,判斷其意義,並下達反應的命令,往往只要不到一秒。</p>
<p>它分成兩個部分,圖中以顏色區分:</p>
<ul>
<li><b>中樞神經系統(CNS)</b>(紅色):腦與脊髓。它負責整合:接收資訊,與已知的資訊比較,再決定該怎麼做。</li>
<li><b>周圍神經系統(PNS)</b>(藍色):CNS 以外的所有神經,包括從腦發出的 ${M.NERVES.cranial} 對腦神經,和從脊髓發出的 ${M.NERVES.spinal} 對脊神經。</li>
</ul>
<p>PNS 中的訊號有兩個方向。<b>傳入</b>(感覺)訊號從受器<i>向內</i>傳到 CNS;<b>傳出</b>(運動)訊號從 CNS <i>向外</i>傳到效應器,也就是肌肉和腺體。傳出的部分又再分:<b>體神經系統</b>控制骨骼肌(隨意),<b>自律神經系統</b>控制心肌、平滑肌和腺體(不隨意)。</p>
<p>腦約有 ${M.NEURONS} 十億個神經元。這一章會跟著一個訊號,從其中一個神經元走到整個系統:神經元如何放電與溝通、腦與脊髓如何組織、反射如何運作、自律神經系統,以及以眼睛為例的特殊感覺。</p>`,
    cam: { target: [ST.divisions, 4.6, 0], az: -14, el: 8, dist: 30 }, lit: 'cns', look: {}, scene: 'divisions',
    fig: "中樞與周圍",
  },
  {
    kicker: '4.1', title: "神經元與膠細胞", sub: "神經元的各部分;支持細胞",
    body: `
      <p class="lede">神經組織有兩種細胞:<b>神經元</b>負責傳遞訊號,<b>神經膠細胞</b>則負責支持、保護與絕緣。</p>
${tbl(['part', 'does'], M.PARTS.map(p => [p.name, p.does]))}
<p>訊號永遠朝同一個方向走:進入樹突和細胞本體,再沿著軸突往外傳到終末。軸突被髓鞘包住的地方,訊號會從髓鞘的一個缺口(<b>蘭氏結</b>)跳到下一個。這種<b>跳躍式傳導</b>(圖中有顯示)比沿著裸露軸突的傳導快得多。</p>
${tbl(["神經膠細胞", 'where', 'does'], M.GLIA)}
<p>神經元依功能分類:<b>感覺神經元</b>把訊號從受器傳入,<b>運動神經元</b>把訊號傳出到效應器,而完全位於 CNS 內的<b>聯絡神經元</b>則連接兩者。成熟的神經元壽命很長,卻很少分裂,所以腦和脊髓的損傷很難痊癒;在<b>多發性硬化症</b>中,免疫系統會破壞 CNS 的髓鞘,使訊號變慢或被阻斷。</p>`,
    cam: { target: [ST.neuron - 0.6, 3.4, 0], az: -8, el: 10, dist: 50 }, lit: 'myelin', look: {}, scene: 'neuron',
    fig: "神經元的各個部分",
  },
  {
    kicker: '4.2', title: "動作電位", sub: "靜止電位、閾值、去極化與再極化",
    body: `
      <p class="lede">神經元的訊號是電性的:膜兩側的電壓短暫反轉,由離子流過通道所帶動。</p>
<ul>
<li><b>靜止膜電位</b>:靜止時,膜內相對於膜外約為 ${mv(M.AP.rest)}。<b>鈉鉀幫浦</b>讓它維持在這個值,它用 ATP 每把 ${M.PUMP.na} 個 Na⁺ 送出細胞,就把 ${M.PUMP.k} 個 K⁺ 送進來,所以鈉集中在膜外、鉀集中在膜內,而鉀會經由開著的通道漏出去。</li>
<li><b>閾值</b>:刺激使膜去極化。如果達到約 ${mv(M.AP.thresh)}(藍色),電位門控鈉通道就會打開。</li>
<li><b>去極化</b>:Na⁺ 湧入(紅色),膜內電位升到約 ${mv(M.AP.peak)}。</li>
<li><b>再極化</b>:鈉通道關閉,電位門控鉀通道打開;K⁺ 流出(藍色),電壓下降,並且衝過頭,短暫進入<b>過極化</b>,然後膜才回到靜止。</li>
</ul>
<p>動作電位是<b>全有全無</b>的:低於閾值就什麼也不會發生;高於閾值,尖峰的大小永遠相同。刺激愈強,尖峰愈頻繁,而不是愈大。在<b>不反應期</b>,膜無法立刻再次放電,這使訊號沿著軸突只往前進。圖中的時間軸是示意的;真正的一個尖峰只要幾毫秒。</p>`,
    cam: { target: [ST.ap, 4.6, 0], az: -6, el: 6, dist: 40 }, lit: 'trace', look: {}, scene: 'ap',
    fig: "動作電位",
  },
  {
    kicker: '4.2', title: "突觸", sub: "鈣、神經傳遞物質的釋放、受體",
    body: `
      <p class="lede">在大多數突觸,電訊號無法跳過細胞之間的間隙。它會被轉成化學訊號,再轉回來。</p>
<ol>
<li>動作電位到達<b>軸突終末</b>。</li>
<li>電位門控<b>鈣通道</b>打開,Ca²⁺ 流入。</li>
<li>鈣使<b>突觸囊泡</b>與膜融合,把<b>神經傳遞物質</b>釋放到<b>突觸間隙</b>中。</li>
<li>神經傳遞物質擴散過去,與突觸後細胞上的<b>受體</b>結合,使離子通道打開。依離子種類不同,下一個細胞會被興奮(趨向閾值)或被抑制(遠離閾值)。</li>
<li>當神經傳遞物質被酶分解(乙醯膽鹼酯酶分解乙醯膽鹼),或被回收到終末內(再回收),訊號就結束了。</li>
</ol>
<p>一個神經元可能接收數千個突觸。它會不會放電,取決於抵達軸丘的所有興奮性與抑制性輸入的總和。</p>
<p>常見的神經傳遞物質:<b>乙醯膽鹼</b>(在骨骼肌,以及整個副交感系統)、<b>正腎上腺素</b>(大多數交感神經的目標)、<b>麩胺酸</b>(腦中主要的興奮性物質)、<b>GABA</b>(主要的抑制性物質)、<b>多巴胺</b>和<b>血清素</b>。許多藥物就作用在這裡,模擬、阻斷或延長神經傳遞物質的作用。</p>`,
    cam: { target: [ST.synapse - 2, 3.8, 0], az: -10, el: 8, dist: 40 }, lit: 'nt', look: {}, scene: 'synapse',
    fig: "跨越突觸",
  },
  {
    kicker: '4.3', title: "腦與脊髓", sub: "大腦、間腦、腦幹、小腦;脊髓",
    body: `
      <p class="lede">腦分成幾個區域,各自主導某些工作,不過幾乎每件事都會同時用到好幾個區域。圖中一次點亮一個區域,腦的前方朝向左邊。</p>
${tbl(['region', 'leads'], M.REGIONS.map(r => [r.name, r.does]))}
<ul>
<li><b>大腦</b>是最大的部分,由胼胝體連接的兩個半球組成。它的表面是<b>大腦皮質</b>,為灰質(細胞本體),摺成隆起(腦回)和凹溝(腦溝);皮質下面是白質(有髓鞘的軸突)。每個半球大多感知並控制身體的另一側。</li>
<li><b>間腦</b>位在中間,包括視丘和下視丘。</li>
<li><b>腦幹</b>(中腦、橋腦、延腦)掌管維持生命的功能;這裡受損往往致命。</li>
<li><b>小腦</b>把想要做的動作和實際做出的動作比較,並加以修正。</li>
</ul>
<p>腦與脊髓受到骨骼、3 層膜(<b>腦脊髓膜</b>:硬膜、蛛網膜、軟膜)、有緩衝作用的<b>腦脊髓液</b>,以及<b>血腦障壁</b>的保護。<b>脊髓</b>把感覺訊號向上傳、運動訊號向下傳,也能獨立執行反射。在脊髓中,灰質在內側,呈蝴蝶形,外圍則是白質。</p>`,
    cam: { target: [ST.brain + 0.8, 4.6, 0], az: -8, el: 6, dist: 44 }, lit: 'frontal', look: {}, scene: 'brain',
    fig: "腦的各個區域",
  },
  {
    kicker: '4.4', title: "反射弧", sub: "受器、感覺神經元、整合中樞、運動神經元、效應器",
    body: `
      <p class="lede"><b>反射</b>是對刺激做出的快速、自動、非學習而來的反應。許多反射只由脊髓處理,腦還來不及知道就已完成。</p>
<p>每個反射都沿著相同的 5 個部分組成的路徑進行,稱為<b>反射弧</b>,圖中演示的是膝跳反射(髕腱反射):</p>
${tbl(['', 'part', "在膝跳反射中"], M.ARC.map((a, i) => [`${i + 1}`, a, M.ARC_SAY[i]]))}
<p>膝跳反射是<b>單突觸</b>反射:感覺神經元直接在脊髓中與運動神經元形成突觸,所以它是身體最快的反應之一。大多數反射是<b>多突觸</b>的,中間隔著聯絡神經元:手從熱爐子上縮回來時,就是靠聯絡神經元讓屈肌收縮,同時讓相對的伸肌放鬆。</p>
<p>醫生檢查反射,是因為每個反射都能檢查一整條迴路:受器、神經、脊髓的某個特定節段,以及肌肉。反射消失或過強,有助於找出受損的位置。</p>`,
    cam: { target: [ST.reflex - 1, 5.6, 0], az: -6, el: 6, dist: 42 }, lit: 'sensory', look: {}, scene: 'reflex',
    fig: "膝跳反射",
  },
  {
    kicker: '4.5', title: "自律神經系統", sub: "交感與副交感",
    body: `
      <p class="lede">自律神經系統在不受意識控制的情況下調節器官。它的兩個部分大多支配相同的器官,卻把它們推向相反的方向。</p>
${tbl(M.ANS[0], M.ANS.slice(1))}
<p><b>交感</b>神經(紅色)讓身體準備行動,也就是「戰或逃」:心跳加快、收縮更有力,呼吸道變寬,血液轉向骨骼肌,消化變慢,腎上腺髓質釋放腎上腺素。<b>副交感</b>神經(藍色)則負責恢復與節省能量,也就是「休息與消化」:它經由<b>迷走神經</b>使心跳變慢,並加速消化。</p>
<p>體神經系統只用一個神經元就連到骨骼肌,自律神經的路徑則用<b>2</b> 個:一個節前神經元從 CNS 連到神經節,一個節後神經元從神經節連到器官。圖中讓兩個部分輪流作用在心臟上,心率為示意數值。</p>`,
    cam: { target: [ST.ans, 5.0, 0], az: -6, el: 6, dist: 34 }, lit: 'symp', look: {}, scene: 'ans',
    fig: "兩個部分,一顆心臟",
  },
  {
    kicker: '4.6', title: "特殊感覺:眼", sub: "對焦、視網膜,以及其他特殊感覺",
    body: `
      <p class="lede">特殊感覺的受器集中在頭部的特殊器官中。眼睛是感覺器官如何把能量轉成神經訊號的最佳例子。</p>
${tbl(['part', 'does'], M.EYE_PARTS)}
<p>光先被角膜、再被水晶體折射,聚焦在視網膜上。影像是上下顛倒、左右相反的;由腦來理解它。要看<b>近</b>物時,睫狀肌收縮,水晶體變圓,使光彎曲得更多:這就是<b>調節作用</b>。看<b>遠</b>物時,水晶體變扁。圖中讓一個物體移近又移遠。</p>
<p>常見的對焦問題:<b>近視</b>是眼球太長,遠處的物體聚焦在視網膜前面;<b>遠視</b>是眼球太短;隨著年齡增長,水晶體變硬,看近處就失靈了(<b>老花眼</b>)。</p>
${tbl(['sense', 'receptor', 'stimulus'], M.SENSES)}`,
    cam: { target: [ST.eye - 2, 3.4, 0], az: -10, el: 18, dist: 34 }, lit: 'lens', look: {}, scene: 'eye',
    fig: "眼睛對焦",
  },
];

const prt = k => ({ text: `${pt(k).name}: ${pt(k).does}.`, facts: s => [["目前亮起", M.PARTS[M.cycle(s, 'neuron', M.PARTS.length).k].name]] });
const reg = k => ({ text: `${rg(k).name}: ${rg(k).does}.`, facts: s => [["目前亮起", region(s).name]] });
export const PLATES = {
  bodyN: { text: "透明的身體,用來顯示神經系統。", facts: () => [["腦神經", `${M.NERVES.cranial} pairs`], ["脊神經", `${M.NERVES.spinal} pairs`]] },
  cns: { text: "中樞神經系統:腦與脊髓。", facts: () => [["腦中的神經元", `約 ${M.NEURONS} 十億個`]] },
  pns: { text: "周圍神經系統:CNS 以外的神經與神經節。", facts: () => [['divisions', "體神經與自律神經"]] },
  signalsN: { text: "PNS 中的訊號:傳入的(藍色)從感覺器官進來,傳出的(紅色)往外到肌肉與腺體。", facts: () => [['afferent', 'sensory'], ['efferent', 'motor']] },
  dendrites: prt('dendrites'), soma: prt('soma'), hillock: prt('hillock'), axon: prt('axon'), myelin: prt('myelin'), terminals: prt('terminals'),
  impulse: { text: "動作電位沿著有髓鞘的軸突從結跳到結:跳躍式傳導。", facts: () => [["比以下更快", "沿著無髓鞘軸突的傳導"]] },
  trace: { text: "動作電位經過時,軸突上某一點的膜電位(示意時間)。", facts: s => { const t = M.tAt(M.U(s, 'ap')); return [['now', `${Math.round(M.vAt(Math.min(Math.max(t, 0), M.T.span)))} mV`], ['phase', M.phaseAt(t)]]; } },
  threshold: { text: "閾值:電位門控鈉通道打開、尖峰必然發生的電壓。", facts: () => [['about', mv(M.AP.thresh)]] },
  membrane: { text: "一小片膜,上面有一個電位門控 Na⁺ 通道和一個 K⁺ 通道。", facts: () => [['pump', `每個 ATP:${M.PUMP.na} 個 Na⁺ 出、${M.PUMP.k} 個 K⁺ 進`]] },
  ionsAP: { text: "去極化時 Na⁺ 流入;再極化時 K⁺ 流出。", facts: s => [['now', M.phaseAt(M.tAt(M.U(s, 'ap')))]] },
  pre: { text: "突觸前的軸突終末。", facts: s => [['now', M.synStep(M.U(s, 'synapse'))]] },
  post: { text: "突觸後細胞:另一個神經元、一條肌纖維或一個腺細胞。", facts: () => [['response', "被興奮或被抑制"]] },
  receptors: { text: "受體:配體門控離子通道,神經傳遞物質結合時就會打開。", facts: () => [['specific', "每一個只結合一種神經傳遞物質"]] },
  nt: { text: "神經傳遞物質分子越過間隙。", facts: s => [['now', M.synStep(M.U(s, 'synapse'))]] },
  caS: { text: "鈣離子進入終末:這是釋放的觸發信號。", facts: () => [['through', "電位門控 Ca²⁺ 通道"]] },
  frontal: reg('frontal'), parietal: reg('parietal'), temporal: reg('temporal'), occipital: reg('occipital'), cerebellum: reg('cerebellum'),
  thalamus: reg('thalamus'), hypothalamus: reg('hypothalamus'), midbrain: reg('midbrain'), pons: reg('pons'), medulla: reg('medulla'),
  cordB: { text: "脊髓從枕骨大孔離開顱骨。", facts: () => [["脊神經", `${M.NERVES.spinal} pairs`]] },
  legR: { text: "小腿,在膝蓋骨下方被敲擊。", facts: () => [['reflex', "髕腱(膝跳)"]] },
  quad: { text: "股四頭肌:被敲擊拉長後,會收縮作為反應。", facts: () => [['role', 'effector']] },
  cordR: { text: "脊髓的橫切面:灰質在內,白質在外。", facts: () => [["膝跳反射", "1 個突觸(單突觸)"]] },
  sensory: { text: "感覺神經元:它的細胞本體位在脊髓旁的背根神經節。", facts: () => [["進入脊髓", "經由背根"]] },
  motor: { text: "運動神經元:它的細胞本體在脊髓的灰質中。", facts: () => [["離開脊髓", "經由腹根"]] },
  tap: { text: "敲擊使髕腱和股四頭肌被拉長。", facts: () => [['stimulus', 'stretch']] },
  cnsA: { text: "自律神經路徑的起點:腦幹與薦段脊髓(副交感),胸段與腰段脊髓(交感)。", facts: () => [['parasympathetic', 'craniosacral'], ['sympathetic', 'thoracolumbar']] },
  heartA: { text: "心臟,受交感訊號推高、受副交感訊號壓低(示意心率)。", facts: s => [['now', M.cycle(s, 'ans', 2).k ? "副交感:較慢" : "交感:較快"]] },
  symp: { text: "交感路徑:短的節前纖維連到脊髓旁的神經節鏈,長的節後纖維連到心臟。", facts: () => [["節後纖維釋放", 'norepinephrine']] },
  para: { text: "副交感路徑:迷走神經中長的節前纖維連到心臟處的神經節,節後纖維很短。", facts: () => [["兩種纖維都釋放", 'acetylcholine']] },
  eyeball: { text: "眼的水平切面。", facts: () => M.EYE_PARTS.slice(0, 3) },
  retina: { text: "視網膜,與從它離開的視神經。", facts: () => [['rods', "暗光,無顏色"], ['cones', "顏色與細節"]] },
  lens: { text: "水晶體改變形狀來對焦:看近時較圓,看遠時較扁。", facts: s => [['now', M.focusAt(M.U(s, 'eye')) > 0.5 ? "近:變圓" : "遠:變扁"]] },
  objectE: { text: "一個物體移近又移遠。", facts: () => [["視網膜上的影像", "上下顛倒"]] },
  rays: { text: "來自物體頂端的光線,被水晶體折射,在中心下方的視網膜上相會。", facts: () => [['image', 'inverted']] },
};
