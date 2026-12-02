// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "第 6 章", title: "細胞週期、細胞死亡與癌症", sub: "細胞週期蛋白、檢查點、有絲分裂與細胞凋亡",
    body: `
      <p class="lede">成人每秒鐘會製造數百萬個新細胞，同時也失去同樣多的細胞。這兩件事都受到嚴密的控制，而癌症就是製造細胞的控制機制出了問題所造成的。</p>
      <p>本章追蹤一次細胞分裂的循環：它的各個時期、驅動它的細胞週期蛋白–Cdk 引擎、能讓它停下來的檢查點，以及有絲分裂本身。接著談細胞如何有目的地自我了結，以及解除細胞週期控制的突變如何累積成癌症。</p>`,
    cam: { target: [ST.clock, 0, 0], az: -8, el: 6, dist: 30 }, lit: 'cycle', look: {}, scene: 'clock',
    fig: "細胞週期就像一座時鐘",
  },
  {
    kicker: '6.1', title: "細胞週期的各個時期", sub: "G1、S、G2、M",
    body: `
      <p class="lede">分裂中的細胞有兩項工作：把 DNA 剛好複製一次，然後把複製品平均分配出去。這兩件事在不同的時期進行，中間還有間隔期。</p>
      <table class="data">
        <tr><th>時期</th><th>時數（培養的人類細胞的典型值）</th><th>發生的事</th></tr>
        <tr><td>G1</td><td>${M.PHASES[0][1]}</td><td>生長；決定是否分裂</td></tr>
        <tr><td>S</td><td>${M.PHASES[1][1]}</td><td>DNA 複製</td></tr>
        <tr><td>G2</td><td>${M.PHASES[2][1]}</td><td>生長；檢查複製的結果</td></tr>
        <tr><td>M</td><td>${M.PHASES[3][1]}</td><td>有絲分裂與細胞質分裂</td></tr>
      </table>
      <p>G1、S 與 G2 合稱<b>間期</b>：${M.HOURS} 小時中占 ${M.HOURS - M.PHASES[3][1]} 小時。圖中畫的是每個細胞的 DNA 量，以單套的量 C 為單位：G1 為 2C，經過 S 期上升，G2 和 M 期為 4C，到每個子細胞又回到 2C。流式細胞儀用能與 DNA 結合的染劑，逐一細胞量測的正是這個量。</p>
      <p>在持續增殖的細胞群體中，處於某一時期的細胞比例，大致就是該時期占整個週期的比例。<b>有絲分裂指數</b>，也就是處於 M 期的細胞比例，約為</p>
      <div class="eq">${tex(String.raw`\frac{${M.PHASES[3][1]}\ \text{h}}{${M.HOURS}\ \text{h}} \approx ${f(M.MITOTIC_INDEX * 100)}\%`)}</div>
      <p>停止分裂的細胞會離開 G1，進入休止狀態 <b>G0</b>：神經元和心肌細胞永遠停留在此，肝細胞則在肝臟受損之前都停留在此。早期胚胎會略過間隔期，一個週期不到一小時。</p>`,
    cam: { target: [ST.clock, 0, 0], az: 0, el: 3, dist: 30 }, lit: 'dna', look: {}, scene: 'clock',
    fig: "各個時期與每個細胞的 DNA 量",
  },
  {
    kicker: '6.2', title: "細胞週期蛋白與 Cdk", sub: "細胞週期的引擎",
    body: `
      <p class="lede">細胞週期由<b>細胞週期蛋白依賴型激酶</b>（Cdk）驅動，這類酵素會使目標蛋白質磷酸化。Cdk 始終存在，但單獨時沒有活性；它必須與<b>細胞週期蛋白</b>結合才能作用，而細胞週期蛋白的濃度會升高又降低。</p>
      <table class="data">
        <tr><th>細胞週期蛋白</th><th>搭檔</th><th>觸發</th></tr>
        <tr><td>G1/S 細胞週期蛋白（細胞週期蛋白 E）</td><td>Cdk2</td><td>決定分裂；S 期開始</td></tr>
        <tr><td>S 細胞週期蛋白（細胞週期蛋白 A）</td><td>Cdk2、Cdk1</td><td>DNA 複製，且只進行一次</td></tr>
        <tr><td>M 細胞週期蛋白（細胞週期蛋白 B）</td><td>Cdk1</td><td>有絲分裂：濃縮、核膜崩解、紡錘體</td></tr>
      </table>
      <p>每種細胞週期蛋白被合成、累積，然後經由泛素化和蛋白酶體被急速破壞。M 細胞週期蛋白的破壞最為劇烈：<b>後期促進複合體</b>（APC/C）在中期結束時為它加上標記，Cdk1 的活性隨即崩落，細胞離開有絲分裂。由於細胞週期蛋白已不存在，這個過程無法倒轉。</p>
      <p>Cdk 的活性也由磷酸基調節。活化激酶（CAK）加上一個磷酸基；Wee1 加上一個抑制性的磷酸基，而 Cdc25 會把它移除。因為活化的 Cdk1 會活化 Cdc25 並抑制 Wee1，所以 M-Cdk 會像開關一樣一次全部啟動。p21 和 p27 等抑制蛋白會結合並阻斷細胞週期蛋白–Cdk。</p>
      <p>Leland Hartwell（酵母菌的 <i>cdc</i> 基因）、Paul Nurse（Cdk1，即裂殖酵母菌的 cdc2）和 Tim Hunt（細胞週期蛋白，在海膽卵中觀察到它們升高又消失）共同獲得 2001 年諾貝爾生理學或醫學獎。</p>`,
    cam: { target: [ST.cyclin, 0, 0], az: 0, el: 3, dist: 30 }, lit: 'cycB', look: {}, scene: 'cyclin',
    fig: "一個週期中的細胞週期蛋白濃度",
  },
  {
    kicker: '6.3', title: "有絲分裂與檢查點", sub: "精確地分裂",
    body: `
      <p class="lede">有絲分裂把每條染色體的兩份複製品分開。細胞在每個不可逆的步驟之前都會檢查，若有問題就等待。</p>
      <table class="data">
        <tr><th>階段</th><th>發生的事</th></tr>
        <tr><td>前期</td><td>染色體濃縮；兩個中心體分開並長出紡錘體</td></tr>
        <tr><td>前中期</td><td>核膜崩解；微管捕獲動粒</td></tr>
        <tr><td>中期</td><td>每一對姊妹染色分體都被兩極拉住，並排列在中間</td></tr>
        <tr><td>後期</td><td>黏連蛋白被切斷；姊妹染色分體移向相反的兩極</td></tr>
        <tr><td>末期、細胞質分裂</td><td>細胞核重新形成；肌動蛋白–肌凝蛋白環將細胞縊縮成兩個</td></tr>
      </table>
      <p>三個<b>檢查點</b>最為重要：</p>
      <table class="data">
        <tr><th>檢查點</th><th>檢查的問題</th><th>如何讓細胞週期停下</th></tr>
        <tr><td>G1（起始點、限制點）</td><td>有生長訊號嗎？DNA 完整嗎？</td><td>Rb 壓制 E2F，使 S 期基因無法表現，直到 G1-Cdk 使 Rb 磷酸化</td></tr>
        <tr><td>G2/M 以及 G1</td><td>DNA 受損了嗎？</td><td>p53 趨於穩定並製造 p21，後者會阻斷細胞週期蛋白–Cdk</td></tr>
        <tr><td>紡錘體組裝</td><td>每個動粒都附著了嗎？</td><td>任何未附著的動粒上的 Mad2 會抑制 APC/C</td></tr>
      </table>
      <p>圖中有一對染色體較晚被捕獲。在它的第二個動粒附著之前，紡錘體檢查點會讓 APC/C 保持關閉，所以黏連蛋白維持完整，沒有任何姊妹染色分體分開。只要有一個動粒未附著就足以讓檢查點啟動。一旦全部附著，APC/C 就會破壞分離酶抑制蛋白，釋放出<b>分離酶</b>去切斷黏連蛋白，後期便在所有染色體對上同時開始。</p>
      <p>檢查點失效時，子細胞會得到錯誤數目的染色體（非整倍體），這在癌細胞中很常見。</p>`,
    cam: { target: [ST.spindle, 0, 0], az: -8, el: 6, dist: 30 }, lit: 'chromosomes', look: {}, scene: 'spindle',
    fig: "有絲分裂會等待最後一條染色體",
  },
  {
    kicker: '6.4', title: "細胞凋亡", sub: "計畫性細胞死亡",
    body: `
      <p class="lede">細胞也會有目的、乾淨俐落地死亡。在<b>細胞凋亡</b>中，細胞縮小，染色質濃縮，DNA 被切成片段，細胞裂解成有膜包裹的碎片，這些碎片在任何內容物外漏之前就被吞噬。不會引起發炎，這與<b>壞死</b>不同：受傷的細胞在壞死時會腫脹並破裂。</p>
      <p>成人每天以這種方式失去約 ${M.APO.perDay} 個細胞。在發育過程中，細胞凋亡把槳狀的手雕塑成手指，並移除一開始製造出來的大部分神經元。在線蟲<i>秀麗隱桿線蟲</i>中，雌雄同體個體所產生的 ${big(M.APO.worm.made)} 個體細胞中，剛好有 ${M.APO.worm.die} 個會死亡，留下 ${M.WORM_LEFT} 個；Sydney Brenner、Robert Horvitz 和 John Sulston 因追蹤這些細胞並找出相關基因，共同獲得 2002 年諾貝爾獎。</p>
      <p>執行者是<b>凋亡蛋白酶</b>（caspase），這是一類蛋白酶，起初以無活性的前驅凋亡蛋白酶形式合成。起始型凋亡蛋白酶會活化執行型凋亡蛋白酶（凋亡蛋白酶-3、-7），後者會切斷數百種蛋白質：核纖層蛋白，使細胞核解體；以及一種抑制蛋白，使 DNA 水解酶得以釋放。每個活化的凋亡蛋白酶都會活化更多的凋亡蛋白酶，所以決定一旦做出，就迅速而徹底。</p>
      <table class="data">
        <tr><th>途徑</th><th>觸發</th><th>起始者</th></tr>
        <tr><td>內在途徑</td><td>DNA 受損、壓力：Bax 和 Bak 打開粒線體外膜；細胞色素 c 與 Apaf1 組成凋亡體</td><td>凋亡蛋白酶-9</td></tr>
        <tr><td>外在途徑</td><td>死亡訊號（例如 Fas 配體）結合在表面的死亡受體上</td><td>凋亡蛋白酶-8</td></tr>
      </table>
      <p>Bcl-2 是在淋巴瘤中發現的第一個這類基因，它會阻斷 Bax 和 Bak，使受損的細胞得以存活。垂死的細胞會把<b>磷脂絲胺酸</b>翻到外層，這是給巨噬細胞的「吃掉我」訊號。</p>`,
    cam: { target: [ST.apop, 0, 0], az: -8, el: 6, dist: 30 }, lit: 'dyingCell', look: {}, scene: 'apop',
    fig: "一個乾淨死去的細胞",
  },
  {
    kicker: '6.5', title: "癌症", sub: "同一細胞株受到多次打擊",
    body: `
      <p class="lede">癌症是一群逃脫了分裂與死亡控制的細胞所形成的細胞株。沒有任何單一突變能造成癌症：需要好幾個突變，一個接一個累積在同一個細胞株中。</p>
      <p>發生突變的基因分成兩類。<b>原致癌基因</b>推動細胞週期前進（Ras、Myc、細胞週期蛋白 D、生長因子受體）；使其過度活躍的突變稱為<b>致癌基因</b>，屬於顯性的功能獲得。<b>腫瘤抑制基因</b>則煞住細胞週期或修復損傷（Rb、p53、BRCA1）；兩個拷貝都必須失去。</p>
      <p>需要的步驟數可以從統計數字看出來。如果需要 <i>k</i> 次獨立的打擊，每次都以小而穩定的速率發生，那麼細胞在年齡 <i>t</i> 之前已經受到全部 <i>k</i> 次打擊的機率會以 <i>t</i><sup><i>k</i></sup> 的方式增長，因此新病例的發生率以 <i>t</i><sup><i>k</i>−1</sup> 的方式增長（Armitage 與 Doll，1954）。在雙對數座標上，這會是一條斜率為 <i>k</i> − 1 的直線。許多常見的癌症隨年齡上升，約與年齡的五次方或六次方成正比，彷彿需要五到七次打擊。取 <i>k</i> = ${M.HITS.k}，從 30 歲到 60 歲：</p>
      <div class="eq">${tex(String.raw`\left(\frac{60}{30}\right)^{${M.HITS.k} - 1} = 2^{${M.HITS.k - 1}} = ${M.RISE_30_60}\ \text{times the rate}`)}</div>
      <p>Alfred Knudson 在 1971 年對<b>視網膜母細胞瘤</b>運用了同樣的推理。遺傳到一個壞的 <i>RB</i> 基因拷貝的孩子（約占病例的 ${f(M.RB.heritable * 100, 0)}%）只需要在視網膜細胞中再受到一次打擊，所以很早就長出腫瘤，通常兩眼都有；在其他病例中，兩次打擊必須發生在同一個細胞中，因此腫瘤是單一的，而且發生得較晚。這就是<b>二次打擊假說</b>，也說明了為什麼腫瘤抑制基因在細胞中以隱性方式作用，卻會以顯性風險的方式在家族中遺傳。</p>
      <p>每個驅動突變都讓它的細胞長得比鄰近細胞更快，所以腫瘤在體內經由天擇演化：這就是癌症隨時間變得更多樣、對治療更具抗藥性的原因。</p>`,
    cam: { target: [ST.hits, 0, 0], az: 0, el: 3, dist: 30 }, lit: 'sixHits', look: {}, scene: 'hits',
    fig: "發生率與年齡的關係",
  },
];

export const PLATES = {
  cycle: { text: "一個培養的人類細胞的一次週期，畫成 24 小時的時鐘，指針每秒走一小時。", facts: s => { const h = M.hourAt(s.c); return [['hour', f(h)], ['phase', M.phaseAtHour(h)]]; } },
  dna: { text: "每個細胞的 DNA 量：G1 為 2C，經過 S 期加倍，到分裂之前為 4C。", facts: s => [["目前的 DNA", `${f(M.dnaAt(M.hourAt(s.c)), 2)} C`], ["有絲分裂指數", `${f(M.MITOTIC_INDEX * 100)}%`]] },
  cycE: { text: "G1/S 細胞週期蛋白在 G1 末期上升，使細胞決定分裂；它在 S 期早期就消失了。", facts: s => [["目前的能階", f(M.CYCLINS[0].at(M.hourAt(s.c)), 2)]] },
  cycA: { text: "S 細胞週期蛋白在 S 期開始時上升，並持續到 G2；它啟動複製，並防止複製重複發生。", facts: s => [["目前的能階", f(M.CYCLINS[1].at(M.hourAt(s.c)), 2)]] },
  cycB: { text: "M 細胞週期蛋白在 S 期和 G2 期逐漸累積，觸發有絲分裂，並在後期被 APC/C 破壞。", facts: s => [["目前的能階", f(M.CYCLINS[2].at(M.hourAt(s.c)), 2)]] },
  nowLine: { text: "週期中的小時數，不斷掃過。", facts: s => [['hour', f(M.hourAt(s.c))], ['phase', M.phaseAtHour(M.hourAt(s.c))]] },
  mcell: { text: "細胞在後期伸長，並被肌動蛋白與肌凝蛋白 II 組成的收縮環縊縮成兩個。", facts: s => [['stage', M.mitStep(s.c)]] },
  poles: { text: "兩個紡錘體極，各由一個中心體組織。", facts: () => [['centrosomes', "2 個，在 S 期複製"]] },
  chromosomes: { text: "成對的姊妹染色分體（紅色與藍色）由黏連蛋白固定，排列整齊，然後被拉開。", facts: s => [['stage', M.mitStep(s.c)], ["所示的染色體對數", `${M.MIT.pairs}`]] },
  fibers: { text: "來自相反兩極的微管附著在兩個姊妹染色分體的動粒上：張力表示附著是正確的。", facts: () => [["附著於", 'kinetochores']] },
  checkpoint: { text: "黑點標示未附著的動粒：它產生 Mad2 訊號，阻止 APC/C。", facts: s => [['anaphase', M.mitStage(s.c) >= 4 ? 'started' : 'held']] },
  dyingCell: { text: "細胞縮小、形成泡狀突起，並裂解成凋亡小體，過程中細胞膜始終保持完整。", facts: s => [['step', M.apoStep(s.c)]] },
  mitoApo: { text: "粒線體：在內在途徑中，Bax 和 Bak 在外膜上形成孔洞。", facts: () => [["被下列因子阻斷：", 'Bcl-2']] },
  cytc: { text: "細胞色素 c（藍色）平常在複合體 III 與 IV 之間傳遞電子；在細胞質基質中，它會觸發死亡。", facts: () => [['builds', "含 Apaf1 的凋亡體"], ['activates', 'caspase-9']] },
  macrophage: { text: "巨噬細胞辨認出碎片上的磷脂絲胺酸，並將它們吞噬。", facts: () => [['signal', "磷脂絲胺酸在外側"]] },
  sixHits: { text: "如果需要六次打擊，發生率就隨年齡的五次方上升：在雙對數座標上斜率為 5。", facts: s => { const a = M.ageAt(s.c); return [['age', `${Math.round(a)}`], ["發生率相對於 50 歲時", `${f(M.incidence(a), 2)} ×`]]; } },
  twoHits: { text: "如果只還差一次打擊（其中一次是遺傳來的），發生率上升得平緩許多：兩次打擊時斜率為 1。", facts: () => [['example', "遺傳性視網膜母細胞瘤"]] },
  hitCell: { text: "一個細胞株隨著歲月累積驅動突變。", facts: s => [["目前已有的打擊數", `${Math.min(M.HITS.k, Math.floor(M.HITS.k * M.phase(s.c, M.HITS.run) * 1.05))} of ${M.HITS.k}`]] },
};
