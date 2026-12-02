// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const G = M.GENE, cod = s => M.codons(s).join(' ');
const sp = s => s.match(/.{1,3}/g).join(' ');
const mutRow = m => {
  const wc = M.codons(M.MUT.wt), mc = M.codons(m.seq), j = Math.floor(m.at / 3);
  return `<tr><td>${m.name}</td><td>${wc[j]} → ${mc[j]}</td><td>${m.protein.join('-')}${m.protein.length < M.WT_PROTEIN.length ? ' (stop)' : ''}</td></tr>`;
};
const gelRows = M.LADDER.map(bp => `<td>${M.migrate(bp).toFixed(1)}</td>`).join('');

export const PAGES = [
  {
    kicker: "第 6 章", title: "基因表現與調控", sub: "從 DNA 到蛋白質",
    body: `
      <p class="lede">基因是一段 DNA,其鹼基序列可決定一條 RNA,通常也決定一種蛋白質。表現基因需要兩個步驟:<b>轉錄</b>,由 DNA 到 RNA;以及<b>轉譯</b>,由 RNA 到蛋白質。</p>
      <p>圖中是一段轉動的雙螺旋。它的兩條股鏈靠中間的鹼基對結合在一起,而這些鹼基的排列順序就是資訊。</p>
      <p>本章依循這份資訊來探討:DNA 如何構成(6.1)與複製(6.2)、基因如何被讀成 RNA(6.3)與蛋白質(6.4)、細胞如何決定要讀哪些基因(6.5、6.6)、序列改變時會發生什麼事(6.7),以及實驗室如何切割、複製與分離 DNA(6.8)。</p>`,
    cam: { target: [ST.dna, 0.2, 0], az: 14, el: 10, dist: 32 }, lit: 'pairs', look: {}, scene: 'dna',
    fig: "雙螺旋",
  },
  {
    kicker: '6.1', title: "DNA 與 RNA", sub: "DNA 與 RNA 的結構",
    body: `
      <p class="lede">DNA(某些病毒則是 RNA)是細胞的遺傳資訊。兩者都是由<b>核苷酸</b>組成的長鏈:一個糖、一個磷酸基和一個含氮鹼基。</p>
      <p>糖與磷酸交替排列,形成<b>骨架</b>。每條股鏈都有方向:<b>5′</b> 端有游離的磷酸基,<b>3′</b> 端的糖上有游離的 –OH。DNA 的兩條股鏈方向相反,稱為<b>反向平行</b>,並扭成雙螺旋。</p>
      <p>鹼基在中間以氫鍵配對:<b>A 與 T</b>(兩個氫鍵)和 <b>G 與 C</b>(三個氫鍵)。A 和 G 是<b>嘌呤</b>,有兩個環;C、T 和 U 是<b>嘧啶</b>,有一個環。每一對都是一個嘌呤配一個嘧啶,所以螺旋的寬度保持不變(約 2 nm),每 ${M.HELIX.turn} 個鹼基對轉一圈。</p>
      <p><b>查加夫法則。</b>由於這種配對,雙股 DNA 中 A = T、G = C。如果樣本中 A 占 ${M.CHARGAFF.A}%,則 T 占 ${M.CHARGAFF.T}%,其餘的 ${100 - 2 * M.CHARGAFF.A}% 平均分給 G 和 C:G 占 ${M.CHARGAFF.G}%,C 占 ${M.CHARGAFF.C}%。</p>
      <table class="data">
        <tr><th></th><th>DNA</th><th>RNA</th></tr>
        <tr><td>糖</td><td>去氧核糖</td><td>核糖</td></tr>
        <tr><td>鹼基</td><td>A、T、G、C</td><td>A、U、G、C</td></tr>
        <tr><td>股鏈</td><td>兩條,雙螺旋</td><td>通常一條</td></tr>
      </table>
      <p>原核生物的 DNA 位於一條<b>環狀</b>染色體;真核生物的 DNA 位於數條<b>線狀</b>染色體,纏繞在細胞核內的組織蛋白上。兩者都可能帶有<b>質體</b>:位於染色體之外的小型環狀雙股 DNA。</p>`,
    cam: { target: [ST.dna, -0.4, 0], az: -8, el: 6, dist: 30 }, lit: 'backbone', look: {}, scene: 'dna',
    fig: "DNA 與一條 RNA 股",
  },
  {
    kicker: '6.2', title: "複製 DNA", sub: "複製",
    body: `
      <p class="lede">複製是<b>半保留式</b>的:每個新的雙螺旋保留一條舊股鏈,並獲得一條新股鏈,新股鏈以舊股鏈為模板,藉由鹼基配對合成。</p>
      <p>在<b>複製叉</b>處,<b>解旋酶</b>將親代螺旋解開,打斷鹼基之間的氫鍵。位於複製叉前方的<b>拓樸異構酶</b>則消除解旋所造成的扭轉。</p>
      <p><b>DNA 聚合酶</b>只能將核苷酸加在股鏈的 3′ 端,所以新股鏈只能朝 5′→3′ 方向延長。而且它不能從零開始合成股鏈:需要一小段 <b>RNA 引子</b>(藍色)作為起點。</p>
      <p>兩條模板的方向相反,所以兩條新股鏈(紅色)的合成方式不同:</p>
      <table class="data">
        <tr><th></th><th>前導股</th><th>落後股</th></tr>
        <tr><td>方向</td><td>朝向複製叉</td><td>遠離複製叉</td></tr>
        <tr><td>合成方式</td><td>連續合成,一個引子</td><td>分段合成,每段一個引子</td></tr>
      </table>
      <p>落後股的片段稱為<b>岡崎片段</b>。它們的 RNA 引子會被換成 DNA,再由 <b>DNA 連接酶</b>封合片段之間的缺口,連成一條連續的股鏈。</p>
      <p>DNA 聚合酶還會校對,所以複製錯誤很少見,但不會是零:留下來的錯誤就是突變(6.7)。</p>`,
    cam: { target: [ST.fork, 0, 0], az: -4, el: 8, dist: 42 }, lit: 'lagging', look: {}, scene: 'fork',
    fig: "複製叉",
  },
  {
    kicker: '6.3', title: "從 DNA 到 RNA", sub: "轉錄與 RNA 加工",
    body: `
      <p class="lede">在<b>轉錄</b>中,RNA 聚合酶在基因處打開 DNA,並以其中一條股鏈為模板合成 RNA 複本。</p>
      <p>它結合在<b>啟動子</b>上,以 3′→5′ 方向讀取<b>模板股</b>,並以 5′→3′ 方向合成 RNA,配對方式為 A 配 U、T 配 A、G 配 C、C 配 G。遇到終止子便停止。RNA 的序列與另一條<b>編碼股</b>相同,只是以 U 取代 T。</p>
      <table class="data">
        <tr><th>編碼股 5′→3′</th><td>${sp(G.coding)}</td></tr>
        <tr><th>模板股 3′→5′</th><td>${sp(G.template)}</td></tr>
        <tr><th>mRNA 5′→3′</th><td>${cod(G.mrna)}</td></tr>
      </table>
      <p>製造蛋白質需要三種 RNA:<b>mRNA</b> 攜帶基因的訊息;<b>tRNA</b> 帶來胺基酸;<b>rRNA</b> 構成核糖體的核心。</p>
      <p><b>加工。</b>在真核生物中,最初的轉錄產物,即前驅 mRNA,在離開細胞核之前會被修飾:加上 <b>5′ 帽</b>(一個修飾過的鳥嘌呤核苷酸)和 <b>poly-A 尾</b>,以保護它並幫助轉譯;<b>內含子</b>被剪除,<b>外顯子</b>則被接合。下方的前驅 mRNA 有 ${M.PRE_NT} 個核苷酸,外顯子共有 ${M.EXON_NT} 個。</p>
      <p>藉由<b>選擇性剪接</b>,一個基因可以產生不同的 mRNA,進而產生不同的蛋白質,取決於保留哪些外顯子。</p>`,
    cam: { target: [ST.tx, -0.2, 0], az: -4, el: 6, dist: 38 }, lit: 'transcript', look: {}, scene: 'tx',
    fig: "先轉錄,再剪接",
  },
  {
    kicker: '6.4', title: "從 RNA 到蛋白質", sub: "轉譯",
    body: `      <p class="lede">在<b>轉譯</b>過程中,核糖體每次讀取 mRNA 上的三個鹼基,每個<b>密碼子</b>對應一個胺基酸。</p>
      <p><b>起始。</b>小次單元結合 mRNA,找到<b>起始密碼子</b> AUG;攜帶甲硫胺酸的第一個 tRNA 與它配對;大次單元隨後結合。</p>
      <p><b>延長。</b>每個 tRNA 都有一個與某個密碼子配對的<b>反密碼子</b>,並攜帶該密碼子對應的胺基酸。新的 tRNA 進入 A 位;核糖體以<b>肽鍵</b>把增長中的鏈接到它的胺基酸上;核糖體向 3′ 端移動一個密碼子,空的 tRNA 從 E 位離開。</p>
      <p><b>終止。</b>遇到<b>終止密碼子</b>(UAA、UAG、UGA)時,沒有 tRNA 與之配對;釋放因子使多肽鏈脫離。</p>
      <table class="data">
        <tr><th>mRNA</th>${M.codons(G.mrna).map(c => `<td>${c}</td>`).join('')}</tr>
        <tr><th>胺基酸</th>${M.codons(G.mrna).map(c => `<td>${M.CODE[c]}</td>`).join('')}</tr>
      </table>
      <p>密碼可由遺傳密碼表讀出,而且幾乎是<b>通用的</b>:細菌和人類中,相同的密碼子代表相同的胺基酸,所以人類基因能在細菌中表現。密碼也具有簡併性:61 個密碼子對應 20 種胺基酸。</p>
      <p>在原核生物中,核糖體在 mRNA 還在轉錄時就開始轉譯。<b>反轉錄病毒</b>(例如 HIV)則先讓資訊流向倒轉:它們的反轉錄酶把病毒 RNA 複製成 DNA,再嵌入宿主的基因組。</p>`,
    cam: { target: [ST.tl, 0.9, 0], az: -6, el: 8, dist: 34 }, lit: 'trna', look: {}, scene: 'tl',
    fig: "核糖體沿著 mRNA 移動",
  },
  {
    kicker: '6.5', title: "開啟與關閉基因", sub: "基因表現的調控",
    body: `      <p class="lede">細胞不會隨時表現它所有的基因。DNA 上的<b>調控序列</b>會結合<b>調控蛋白</b>,使轉錄增強或減弱。</p>
      <p>大腸桿菌(<i>E. coli</i>)的 <b><i>lac</i> 操縱組</b>是一個<b>操縱組</b>:負責同一件事(利用乳糖)的基因,共用一個啟動子和一個<b>操縱子</b>,並轉錄成同一條 mRNA。它是<b>可誘導的</b>,通常關閉:</p>
      <table class="data">
        <tr><th>條件</th><th>抑制蛋白</th><th><i>lacZYA</i></th></tr>
        ${M.LAC_CASES.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p><b>抑制蛋白</b>由另一個基因 <i>lacI</i> 製造,附著在操縱子上,阻擋 RNA 聚合酶。當乳糖存在時,由它產生的異乳糖會結合抑制蛋白並改變其形狀;抑制蛋白脫落,基因便被轉錄。(當葡萄糖也缺乏時,轉錄最強。)</p>
      <p><b><i>trp</i> 操縱組</b>是<b>可抑制的</b>,通常開啟。它的抑制蛋白原本是無活性的;當色胺酸充足時,色胺酸與它結合,抑制蛋白便結合操縱子,製造色胺酸的基因因而關閉。</p>
      <p><b>表觀遺傳變化</b>不改變序列就能調控基因。組織蛋白的<b>乙醯化</b>會使其上的 DNA 鬆開,允許轉錄;DNA 的<b>甲基化</b>通常使其靜默。這些標記是可逆的,且能在細胞分裂時傳下去。</p>`,
    cam: { target: [ST.lac, 0.8, 0], az: -4, el: 7, dist: 38 }, lit: 'repressor', look: {}, scene: 'lac',
    fig: "乳糖操縱組",
  },
  {
    kicker: '6.6', title: "同一個基因組,多種細胞類型", sub: "基因表現與細胞特化",
    body: `      <p class="lede">你身體裡幾乎每個細胞都有相同的基因。細胞之所以不同,是因為表現的基因不同。</p>
      <p>真核生物的基因由<b>轉錄因子</b>啟動。一般因子協助 RNA 聚合酶結合<b>啟動子</b>。特定的<b>活化因子</b>結合<b>增強子</b>,增強子可能相距數千個鹼基;DNA 彎曲,使活化因子接觸到啟動子處的轉錄機構,轉錄便增強。抑制因子則結合並加以阻擋。</p>
      <p>圖中:染色質緊縮而靜默;乙醯基(紅色)使組織蛋白鬆開;活化因子(藍色)結合增強子,DNA 形成環,mRNA 隨之製造出來。</p>
      <table class="data">
        <tr><th>細胞</th>${M.TISSUES.genes.map(g => `<th>${g}</th>`).join('')}</tr>
        ${Object.entries(M.TISSUES.cells).map(([c, on]) => `<tr><td>${c}</td>${on.map(x => `<td>${x ? 'on' : '—'}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>每種細胞類型都有自己的一組轉錄因子,因此有自己的一組活躍基因和蛋白質。共用同一調控序列的基因會對同一個因子起反應,所以一個訊號就能同時開啟一整套程式。</p>
      <p>表現在轉錄之後也會被調節:<b>小 RNA</b>(例如 microRNA)與特定的 mRNA 配對,阻止其轉譯或使其被分解。</p>`,
    cam: { target: [ST.spec, 0.8, 0], az: -4, el: 7, dist: 38 }, lit: 'enhancer', look: {}, scene: 'spec',
    fig: "增強子彎折接近啟動子",
  },
  {
    kicker: '6.7', title: "當序列改變時", sub: "突變",
    body: `      <p class="lede"><b>突變</b>是 DNA 序列的改變。它可能改變基因所製造的蛋白質,進而改變表現型。</p>
      <p>圖中使 mRNA ${cod(M.MUT.wt)} 發生突變,它編碼的是 ${M.WT_PROTEIN.join('-')}:</p>
      <table class="data">
        <tr><th>突變</th><th>密碼子</th><th>蛋白質</th></tr>
        ${M.MUTANTS.map(mutRow).join('')}
      </table>
      <p><b>靜默</b>取代是把密碼子改成另一個對應相同胺基酸的密碼子。<b>錯義</b>取代會改變一個胺基酸:GAG → GUG,即麩胺酸變成纈胺酸,就是血紅素中造成鐮狀細胞的突變。<b>無義</b>取代會產生終止密碼子,使蛋白質被截短。插入或刪除一個鹼基稱為<b>讀序移位</b>:其後的每個密碼子都以錯誤的讀框被讀取。</p>
      <p>突變來自複製或修復的錯誤,也來自輻射和化學物質。突變相對於生物的需求是隨機的;其影響可能有害、中性或有益,視環境而定。突變是遺傳變異最初的來源。</p>
      <p>整條染色體也會改變:減數分裂時的<b>不分離</b>會使配子多一條或少一條染色體,如 21 三體症(唐氏症)。細菌也能橫向獲得基因:<b>轉形</b>(吸收 DNA)、<b>轉導</b>(由病毒攜帶)、<b>接合</b>(細胞之間)和<b>轉位</b>(基因在基因組內移動)。</p>`,
    cam: { target: [ST.mut - 0.5, 0.3, 0], az: -4, el: 6, dist: 34 }, lit: 'mutant', look: {}, scene: 'mut',
    fig: "同一基因的四種突變",
  },
  {
    kicker: '6.8', title: "讀取與複製 DNA", sub: "生物科技",
    body: `      <p class="lede">從 DNA 的本質,衍生出四種實驗方法。</p>
      <p><b>凝膠電泳</b>依大小分離 DNA。DNA 帶負電(來自磷酸基),所以在電場中會向 + 極移動;凝膠對長片段的阻滯比短片段大,所以最短的走得最遠。已知大小的<b>標記梯</b>會與樣品並排跑。距離隨大小的對數穩定下降:</p>
      <table class="data">
        <tr><th>大小(bp)</th>${M.LADDER.map(b => `<td>${b}</td>`).join('')}</tr>
        <tr><th>距離(mm)</th>${gelRows}</tr>
      </table>
      <p>距離加樣孔 ${M.UNKNOWN.d} mm 的條帶,位於 500 bp 與 300 bp 條帶之間;在直線上讀取,約為 ${Math.round(M.sizeAt(M.UNKNOWN.d) / 10) * 10} bp。圖中,犯罪現場樣品的條帶與嫌疑人 2 的相符。</p>
      <p><b>PCR</b>(聚合酶連鎖反應)可複製選定的一段 DNA:加熱到 ${M.PCR.steps[0][1]} °C 使股鏈分開,冷卻到約 ${M.PCR.steps[1][1]} °C 讓引子結合在目標兩側,再升到 ${M.PCR.steps[2][1]} °C,讓耐熱的 DNA 聚合酶延長它們。每個循環使目標加倍:${M.PCR.cycles} 個循環可把一個拷貝變成 ${M.copies(M.PCR.cycles)} 個,30 個循環則約為 ${(M.copies(30) / 1e9).toFixed(2)} 十億個。</p>
      <p><b>細菌轉形</b>是用質體把基因送入細菌,常帶有抗生素抗性基因,這樣只有轉形成功的細胞能在含抗生素的培養皿上生長。</p>
      <p><b>DNA 定序</b>讀取鹼基的排列順序。</p>`,
    cam: { target: [ST.bio + 0.6, 0, 0], az: -4, el: 6, dist: 36 }, lit: 'bands', look: {}, scene: 'bio',
    fig: "電泳膠與 PCR 倍增",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const deg = c => `${Math.round(M.mod(M.helixTurn(c) * 180 / Math.PI, 360))}°`;
const tlNow = s => { const S = M.tlState(s.c), c = M.codons(G.mrna); return { S, A: S.stage === 'init' ? '—' : c[S.p + 1], chain: G.protein.slice(0, S.chain).join('-') }; };
const lacNow = s => M.lacState(s.c);
const specNow = s => M.specState(s.c);
export const PLATES = {
  backbone: { text: "每條骨架都是糖、磷酸、糖、磷酸交替。磷酸基帶負電。一條股鏈由左到右為 5′→3′,另一條則由右到左。", facts: s => [['strands', "2,反向平行"], ['turned', deg(s.c)]] },
  pairs: { text: "A 與 T 以兩個氫鍵配對,G 與 C 以三個氫鍵配對。每一對都由一個嘌呤(A、G:兩個環)和一個嘧啶(T、C:一個環)組成。", facts: () => [["顯示的鹼基對", M.HELIX.seq.length], ["每一圈", M.HELIX.turn], ["每個鹼基對的上升距離", `${M.HELIX.rise} nm`]] },
  rna: { text: "RNA 通常是單股:以核糖取代去氧核糖,以尿嘧啶(U)取代胸腺嘧啶。它會自身摺疊,而不是與另一條股鏈配對。", facts: () => [['sequence', M.GENE.mrna.slice(0, 14)], ['strands', 1]] },
  parent: { text: "兩條舊股鏈已解開。每一條都是模板:它的鹼基決定了在其對面加入哪些核苷酸。", facts: () => [["顯示的模板鹼基", 'grey'], ["保留在每個新雙螺旋中", "1 條舊股"]] },
  leading: { text: "朝向複製叉連續合成的股鏈,只需一個引子。它的模板朝複製叉方向為 3′→5′。", facts: () => [['grows', "5′→3′,朝向複製叉"], ['primers', '1']] },
  lagging: { text: "遠離複製叉合成的股鏈,由短的岡崎片段組成,每段各有自己的引子,之後由連接酶接合。", facts: s => { const k = Math.floor(s.c / M.FORK.T), o = M.okazaki(k, s.c); return [['grows', "5′→3′,遠離複製叉"], ["最新的片段", `已完成 ${Math.round(100 * (o.right - o.left) / M.FORK.frag)}%`]]; } },
  primer: { text: "DNA 聚合酶無法從頭開始一條新股鏈,只能延長現有的股鏈。短的 RNA 引子提供一個可供延長的 3′ 端。引子之後會被 DNA 取代。", facts: () => [["組成", 'RNA'], ["在延遲股上", "每個片段一個"]] },
  pol: { text: "DNA 聚合酶把核苷酸加到新股鏈的 3′ 端,並與模板逐一配對,同時邊做邊校對。", facts: () => [['direction', "新股 5′→3′"], ['needs', "一條模板與一個引子"]] },
  helicase: { text: "解旋酶在複製叉處解開雙螺旋,打斷鹼基對之間的氫鍵,使兩股鏈分開。", facts: () => [['breaks', "鹼基之間的氫鍵"]] },
  topo: { text: "解旋會使複製叉前方的 DNA 過度扭轉。拓撲異構酶將其切開、解開扭轉並重新接合,以消除張力。", facts: () => [['acts', "在複製叉前方"]] },
  ligase: { text: "引子被取代之後,兩個片段之間的骨架上仍留有缺口。DNA 連接酶以共價鍵將它封合。", facts: () => [['joins', "岡崎片段"]] },
  template: { text: "基因只有一條股鏈會被讀取:模板股,方向為 3′→5′。另一條是編碼股,序列與 RNA 相同,只是以 T 代替 U。", facts: () => [["編碼股 5′→3′", sp(G.coding)], ["模板股 3′→5′", sp(G.template)]] },
  rnap: { text: "RNA 聚合酶結合啟動子,打開一個 DNA 泡,並以 5′→3′ 方向加入 RNA 核苷酸。與 DNA 聚合酶不同,它不需要引子。", facts: s => { const t = M.txState(s.c); return [["已合成的 RNA", `${Math.round(t.u * G.mrna.length)} / ${G.mrna.length} nt`]]; } },
  transcript: { text: "RNA 從它的 5′ 端開始延長;每個新核苷酸在加入時與模板配對,之後 RNA 便從模板上剝離。", facts: s => { const t = M.txState(s.c), k = Math.round(t.u * G.mrna.length); return [["至目前為止", G.mrna.slice(0, k) || '—']]; } },
  splice: { text: "真核生物的前驅 mRNA 在細胞核中加工:加上 5′ 帽和 poly-A 尾,並切除內含子、接合外顯子。", facts: s => [['pre-mRNA', `${M.PRE_NT} nt`], ["保留的外顯子", `${M.EXON_NT} nt`], ["移除的內含子", `${M.PRE_NT - M.EXON_NT} nt`], ['spliced', `${Math.round(100 * M.spliceU(s.c))}%`]] },
  mrna: { text: "這段訊息從起始密碼子 AUG 開始以 5′→3′ 方向讀取,以每三個鹼基為一組、互不重疊的密碼子讀出。", facts: () => [['codons', cod(G.mrna)], ['protein', G.protein.join('-')]] },
  ribosome: { text: "由 rRNA 和蛋白質組成的兩個次單元。A 位接收進入的 tRNA,P 位容納帶著多肽鏈的 tRNA,E 位是出口。", facts: s => { const n = tlNow(s); return [['stage', { init: 'initiation', elong: 'elongation', term: 'termination' }[n.S.stage]], ["A 位的密碼子", n.A]]; } },
  trna: { text: "每個 tRNA 攜帶一個胺基酸,並有一個與該胺基酸的密碼子互補的反密碼子。", facts: s => { const n = tlNow(s); return [["A 位的密碼子", n.A], ['brings', n.A === '—' ? '—' : M.CODE[n.A] === 'Stop' ? "無:由終止因子辨識" : M.CODE[n.A]]]; } },
  chain: { text: "多肽鏈從其胺基(N)端開始延長;每個胺基酸都藉由在核糖體中形成的肽鍵接到鏈上。", facts: s => [["至目前為止", tlNow(s).chain]] },
  lacdna: { text: "乳糖操縱組:一個啟動子和一個操縱子,接著是 lacZ、lacY 和 lacA,三者一起被轉錄成同一條 mRNA。lacI 有自己的啟動子,負責製造抑制蛋白。", facts: s => [['transcription', lacNow(s).txOn ? 'on' : 'off']] },
  operator: { text: "位於啟動子與基因之間的一段短 DNA 序列。抑制蛋白結合在上面時,RNA 聚合酶無法通過。", facts: s => [['repressor', lacNow(s).off > 0.5 ? 'off' : 'bound']] },
  lacgenes: { text: "lacZ 編碼 β-半乳糖苷酶(把乳糖分解成葡萄糖和半乳糖),lacY 編碼通透酶(讓乳糖進入細胞),lacA 編碼乙醯轉移酶。", facts: s => [["正在轉錄", lacNow(s).txOn ? 'yes' : 'no']] },
  repressor: { text: "由 lacI 持續製造。單獨存在時,它會結合操縱子。與異乳糖結合後,它的形狀改變,並從操縱子上脫離。", facts: s => { const L = lacNow(s); return [["已結合異乳糖", L.bound ? 'yes' : 'no'], ["位於操縱子上", L.off > 0.5 ? 'no' : 'yes']]; } },
  lactose: { text: "乳糖進入細胞後,有一小部分會轉變成異乳糖,也就是誘導物:開啟操縱組的訊號。", facts: s => [['lactose', lacNow(s).lact > 0.5 ? 'present' : 'absent']] },
  lacpol: { text: "RNA 聚合酶結合在啟動子上;只有在操縱子沒有被阻擋時,它才能進入基因區域。", facts: s => [['transcribing', lacNow(s).txOn ? 'yes' : 'no']] },
  lacmrna: { text: "一條 mRNA 帶有全部三個基因(多順反子),所以它們的蛋白質會一起製造。", facts: () => [["其上的基因", "lacZ、lacY、lacA"]] },
  chromatin: { text: "真核生物的 DNA 纏繞在組織蛋白上,形成核小體。緊密包裝的染色質讓 RNA 聚合酶難以接近。", facts: s => [['state', specNow(s).open > 0.5 ? 'loosened' : 'condensed']] },
  acetyl: { text: "加到組織蛋白上的乙醯基會減弱組織蛋白對 DNA 的束縛;染色質變鬆,基因就能被轉錄。這是一種表觀遺傳變化:可逆,且序列不變。", facts: s => [['acetylated', specNow(s).open > 0.5 ? 'yes' : 'no']] },
  enhancer: { text: "特定的轉錄因子,也就是活化子,結合在遠離基因的增強子上。DNA 彎成環,使它能接觸啟動子上的聚合酶複合體。", facts: s => [["已結合活化因子", specNow(s).loop > 0.5 ? 'yes' : 'no'], ["DNA 已彎折成環", `${Math.round(100 * specNow(s).loop)}%`]] },
  specpol: { text: "RNA 聚合酶和一般轉錄因子聚集在啟動子上。沒有活化子時,它們轉錄得很慢,甚至完全不轉錄。", facts: s => [['transcribing', specNow(s).tx && specNow(s).loop > 0.9 ? 'yes' : 'no']] },
  specmrna: { text: "這個基因的 mRNA 只在有活化子的細胞中製造,而且只在染色質開放時才會製造。", facts: s => [["目前合成的", specNow(s).tx && specNow(s).loop > 0.9 ? 'yes' : 'no']] },
  codons: { text: "正常的 mRNA,從 AUG 開始分成一個個密碼子。", facts: () => [['codons', cod(M.MUT.wt)], ['protein', M.WT_PROTEIN.join('-')]] },
  mutant: { text: "同一條 mRNA,但有一個鹼基被改變,或多了一個鹼基。紅色的鹼基就是突變處。", facts: s => { const m = M.mutState(s.c).m; return [['mutation', m.name], ['sequence', cod(m.seq)]]; } },
  protein: { text: "每顆珠子代表一個胺基酸;紅色珠子表示與正常蛋白質不同之處。", facts: s => { const m = M.mutState(s.c).m; return [['normal', M.WT_PROTEIN.join('-')], ['mutant', m.protein.join('-')]]; } },
  gel: { text: "樣品被加進位於 − 端的孔洞中。通電後,帶負電的 DNA 會穿過膠體的網狀結構,向 + 端移動。", facts: s => [['run', `${Math.round(100 * M.gelU(s.c))}%`]] },
  bands: { text: "每一條帶都是許多長度相同的 DNA 片段。較短的片段移動得較遠。", facts: () => M.LANES.slice(1).map(L => [L.name, L.bands.join(', ') + ' bp']) },
  ladder: { text: "長度已知的片段,在同一片膠體中電泳,用來讀出其他片段的大小。", facts: () => M.LADDER.map(b => [`${b} bp`, `${M.migrate(b).toFixed(1)} mm`]) },
  pcr: { text: "加熱使股鏈分開,降溫讓引子結合,再升溫讓聚合酶延長:每一個循環都使目標序列加倍。", facts: s => { const n = Math.min(Math.floor(M.pcrCycle(s.c)), M.PCR.cycles); return [['cycles', n], ['copies', M.copies(n)]]; } },
};
export const PRACTICE = {};   // the paid questions are in problems/genes.mjs
