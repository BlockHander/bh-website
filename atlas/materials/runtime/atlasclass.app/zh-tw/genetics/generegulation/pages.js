// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every rule and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const yes = b => b ? '+' : '−';

export const PAGES = [
  {
    kicker: "第 5 章", title: "基因調控", sub: "開啟與關閉基因",
    body: `
      <p class="lede">你身體的每個細胞都有相同的基因。肝細胞和神經元不同,是因為它們使用的基因不同,而細菌能夠存活,靠的是需要時開啟基因、不需要時關閉基因。</p>
      <p>大多數調控作用在轉錄上:結合在基因附近的蛋白質,決定 RNA 聚合酶要不要在那裡開始。本章從最早釐清這件事的系統開始,也就是大腸桿菌(<i>E. coli</i>)的 <i>lac</i> 操縱組,接著談衰減作用、真核生物的增強子,以及細胞傳給後代的表觀遺傳標記。</p>`,
    cam: { target: [ST.lac - 0.6, 0.4, 0], az: -10, el: 8, dist: 26 }, lit: 'repressor', look: {}, scene: 'lac',
    fig: "乳糖操縱組",
  },
  {
    kicker: '5.1', title: "乳糖操縱組", sub: "由抑制蛋白進行負調控",
    body: `
      <p class="lede">大腸桿菌(<i>E. coli</i>)只有在有乳糖時,才製造利用乳糖的酶。法蘭索瓦·雅各與賈克·莫諾在 1961 年解釋了這是如何做到的。</p>
      <p>三個基因,<i>lacZ</i>(β-半乳糖苷酶,分解乳糖)、<i>lacY</i>(通透酶,把乳糖運進來)和 <i>lacA</i>(轉乙醯酶),並排在一起,從同一個啟動子一起被轉錄成一條 mRNA。像這樣受同一個控制的基因組成一個<b>操縱組</b>。</p>
      <p>在它們旁邊,<i>lacI</i> 持續製造<b>乳糖抑制蛋白</b>。抑制蛋白結合在<b>操作子</b>上,這是一段與啟動子重疊的序列,它會擋住 RNA 聚合酶。操縱組處於關閉狀態。</p>
      <p>乳糖進入細胞時,有一小部分被轉變成<b>異乳糖</b>,也就是<b>誘導物</b>。它與抑制蛋白結合,並改變其形狀,使它離開操作子。RNA 聚合酶便轉錄 <i>lacZYA</i>。乳糖用完後,抑制蛋白又重新結合。</p>
      <table class="data">
        <tr><th>基因或位點</th><th>它是什麼</th></tr>
        ${M.GENES.map(g => `<tr><td>${g.length > 1 ? `<i>${g}</i>` : g}</td><td>${M.PRODUCTS[g] ?? (g === 'P' ? 'promoter' : 'operator')}</td></tr>`).join('')}
      </table>
      <p>這是<b>負</b>調控:調節因子把轉錄關閉,而誘導物把調節因子關閉。實驗室中常使用 IPTG,它能誘導操縱組,又不會被分解。</p>`,
    cam: { target: [ST.lac - 0.6, 0.4, 0], az: 0, el: 3, dist: 25 }, lit: 'lactose', look: {}, scene: 'lac',
    fig: "乳糖把抑制蛋白拉開",
  },
  {
    kicker: '5.2', title: "突變株與部分二倍體", sub: "順式與反式",
    body: `
      <p class="lede">雅各與莫諾把 <i>lac</i> 區域的第二個複本放到 F′ 質體上,送入細胞,形成部分二倍體,並探究哪一個突變是顯性,藉此釐清各個部分的功能。</p>
      <p>像蛋白質這樣會擴散的產物,可以作用於任何一個複本:它以<b>反式</b>作用。DNA 上的位點只作用於同一分子上的基因:以<b>順式</b>作用。</p>
      <table class="data">
        <tr><th>基因型</th><th>β-gal,沒有誘導物</th><th>有誘導物</th></tr>
        ${M.MERO.map(g => { const k = M.parse(g); return `<tr><td>${M.pretty(g)}</td><td>${yes(M.betaGal(k, false))}</td><td>${yes(M.betaGal(k, true))}</td></tr>`; }).join('')}
      </table>
      <p><b><i>I</i><sup>−</sup></b> 不製造抑制蛋白,所以操縱組總是開啟,屬於<b>組成型</b>。另一個複本上有 <i>I</i><sup>+</sup> 時,它又變回可誘導:正常的抑制蛋白擴散過來。<i>I</i><sup>−</sup> 是隱性,<i>lacI</i> 以反式作用。</p>
      <p><b><i>O</i><sup>c</sup></b> 無法結合抑制蛋白,所以它自己的操縱組總是開啟。圖中,染色體上帶有 <i>O</i><sup>c</sup> 與一個損壞的 <i>Z</i>,F′ 上則是正常的操縱組:沒有誘導物時,完全不會製造 β-半乳糖苷酶。<i>O</i><sup>c</sup> 只解放它旁邊的基因。操作子以順式作用,DNA 上的位點必然如此。</p>
      <p><b><i>I</i><sup>s</sup></b> 製造的抑制蛋白無法結合誘導物,所以它永遠不會離開:即使有 <i>I</i><sup>+</sup> 存在,操縱組也永遠不會被誘導。一個以反式作用、為顯性、並使基因永久關閉的突變,正是抑制蛋白的標誌。</p>`,
    cam: { target: [ST.mero - 0.6, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'chromo', look: {}, scene: 'mero',
    fig: "Oᶜ 只作用於它自己的複本",
  },
  {
    kicker: '5.3', title: "分解代謝物抑制", sub: "由 CAP 進行正調控",
    body: `
      <p class="lede">同時有葡萄糖和乳糖時,大腸桿菌(<i>E. coli</i>)會先使用葡萄糖。<i>lac</i> 啟動子很弱,需要活化蛋白才能有效運作。</p>
      <p>這個活化蛋白是 <b>CAP</b>(分解代謝物活化蛋白,也稱 CRP)。只有在它與<b>環狀 AMP</b> 結合時,才會結合在 <i>lac</i> 啟動子上游的 DNA 上,並幫助 RNA 聚合酶結合。葡萄糖的運輸使 cAMP 保持在低濃度;葡萄糖用完時,cAMP 就會上升。</p>
      <table class="data">
        <tr><th>葡萄糖</th><th>乳糖</th><th>cAMP</th><th>lacZYA</th></tr>
        ${M.CONDS.map(c => `<tr><td>${yes(c.glucose)}</td><td>${yes(c.lactose)}</td><td>${c.cAMP}</td><td>${c.say}</td></tr>`).join('')}
      </table>
      <p>兩個開關,兩種訊號。抑制蛋白回答「有乳糖嗎?」,CAP 回答「有更好的東西嗎?」只有在有乳糖而沒有葡萄糖時,操縱組才完全開啟。這是<b>正</b>調控:調節因子在活化時,把轉錄開啟。</p>
      <p>在混合的養分上生長時,細胞會出現兩個生長階段,中間在切換時有一段停頓:這就是莫諾的<b>二階段生長</b>(1941 年),也是整個研究的起點所依據的觀察。</p>`,
    cam: { target: [ST.cap, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'capBars', look: {}, scene: 'cap',
    fig: "葡萄糖與乳糖並存",
  },
  {
    kicker: '5.4', title: "衰減作用", sub: "trp 操縱組讀取自己的前導序列",
    body: `
      <p class="lede"><i>trp</i> 操縱組製造合成色胺酸的酶,色胺酸充足時它應該關閉。抑制蛋白負責其中一部分:只有在抑制蛋白帶有色胺酸時,才會結合在操作子上。查爾斯·亞諾夫斯基發現了第二種透過轉譯運作的控制。</p>
      <p>在第一個基因 <i>trpE</i> 之前,mRNA 有一段 ${M.TRP.leader} 個核苷酸的<b>前導序列</b>,含有四個可以配對的區域:1 與 2、2 與 3,或 3 與 4。3:4 髮夾後面接著一串 U,是<b>終止子</b>。區域 1 編碼一條 ${M.TRP.peptide.length} 個胺基酸的前導肽,其中有連續兩個色胺酸,位於第 ${M.TRP_W.join(' and ')} 位。</p>
      <p>在細菌中,核糖體在前導序列還在合成時就開始轉譯,緊跟在聚合酶之後:</p>
      <table class="data">
        <tr><th>色胺酸</th><th>核糖體</th><th>髮夾</th><th>結果</th></tr>
        <tr><td>充足</td><td>讀過區域 1,蓋住區域 2</td><td>3:4</td><td>轉錄停止</td></tr>
        <tr><td>缺乏</td><td>在區域 1 的 Trp 密碼子處停住</td><td>2:3</td><td>沒有終止子:製造出 <i>trpEDCBA</i></td></tr>
      </table>
      <p>核糖體就是感測器:只有在帶有色胺酸的 tRNA<sup>Trp</sup> 缺乏時,它才會在 Trp 密碼子處等待。抑制與衰減作用合在一起,使操縱組的產量可以變動數百倍。衰減作用需要轉錄與轉譯偶聯,所以它是細菌特有的方法。</p>`,
    cam: { target: [ST.trp, 0.3, 0], az: 0, el: 3, dist: 23 }, lit: 'leader', look: {}, scene: 'trp',
    fig: "哪一個髮夾形成",
  },
  {
    kicker: '5.5', title: "真核生物的調控", sub: "增強子與組合",
    body: `
      <p class="lede">真核基因大多是關閉的,除非被活化,而且它們的開關可能離得很遠。</p>
      <p><b>增強子</b>是能結合活化蛋白並提高轉錄的 DNA 位點,可以在上游、下游或內含子之內,方向不拘,有時還離得非常遠:<i>Sonic hedgehog</i> 基因的肢體增強子,位於距離該基因約一百萬個鹼基對之處。中間的 DNA 環出,於是增強子上的活化蛋白就碰到啟動子處的<b>中介複合體</b>和 RNA 聚合酶 II。</p>
      <p>活化蛋白有 DNA 結合域和活化域,兩者可以在不同蛋白質之間交換,仍能運作。許多活化蛋白會招募使染色質打開的酶。抑制蛋白結合在<b>靜默子</b>上。<b>絕緣子</b>則使增強子不會作用到錯誤的基因。</p>
      <p>控制是<b>組合式</b>的:基因會在擁有幾個因子的正確組合的細胞中開啟,所以幾千種轉錄因子就能決定數百種細胞類型。</p>
      <p>轉錄之後,控制仍在繼續:哪些外顯子被剪接(4.3)、mRNA 能維持多久、是否被轉譯。小分子 RNA 負責其中的大部分工作。一種長約 22 個核苷酸的 <b>microRNA</b>,會引導一個蛋白質複合體(RISC)到與它部分互補的 mRNA 上,並抑制它們。安德魯·法爾與克雷格·梅洛於 1998 年證明,雙股 RNA 能使互補的基因沉默(RNA 干擾),而維克多·安布羅斯與蓋瑞·魯夫昆於 1993 年在線蟲中發現了第一個 microRNA,<i>lin-4</i>。</p>`,
    cam: { target: [ST.enh, 0.4, 0], az: 0, el: 3, dist: 26.5 }, lit: 'activator', look: {}, scene: 'enh',
    fig: "增強子彎折接近啟動子",
  },
  {
    kicker: '5.6', title: "表觀遺傳學", sub: "細胞傳給後代的標記",
    body: `
      <p class="lede">基因的某些狀態,開啟或關閉,在細胞分裂時會被複製,即使 DNA 序列沒有改變。這些可遺傳的標記屬於<b>表觀遺傳</b>。</p>
      <p><b>DNA 甲基化:</b>甲基接在 CG 對的胞嘧啶上,通常使基因靜默。複製之後,一種酶讀取舊股上的甲基,並讓新股也甲基化以與之吻合,所以這個模式能被遺傳。<b>組織蛋白標記:</b>乙醯化使染色質鬆開,並與基因活性相關;某些甲基化則使它緊縮。</p>
      <p><b>X 去活化。</b>雌性哺乳類有兩條 X 染色體,雄性有一條。1961 年,瑪麗·萊昂提出,在胚胎早期,每個細胞隨機關閉其中一條 X,而它所有的後代都保持同一條關閉。靜默的 X 凝縮成<b>巴爾氏小體</b>:有 <i>n</i> 條 X 染色體的細胞有 <i>n</i> − 1 個。一種長鏈非編碼 RNA,<i>Xist</i>,會覆蓋它所來自的那條 X 並使之靜默。</p>
      <p>圖中是一隻在 X 連鎖毛色基因上為異型合子的貓,<i>X</i><sup>O</sup>(橘色)和 <i>X</i><sup>o</sup>(黑色)。每一塊斑塊是一個胚胎細胞的選殖株;圖中毛色有 ${Math.round(M.ORANGE_SHARE * 100)}% 最後是橘色。(真正的三花貓還有另一個基因造成的白斑。)三花貓幾乎全是雌性;罕見的雄性是 XXY。</p>
      <p><b>基因體銘印:</b>少數基因只從一方親代的複本表現,這由卵或精子中的甲基化決定。在小鼠和人類中,<i>Igf2</i> 從父方的染色體表現,<i>H19</i> 則從母方的染色體表現。失去第 15 號染色體某個區域的父方複本,會造成小胖威利症候群;失去母方複本,則造成天使症候群。</p>`,
    cam: { target: [ST.xi, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'coat', look: {}, scene: 'xi',
    fig: "隨機 X 去活化",
  },
];

export const PLATES = {
  lacDNA: { text: "lac 區域:lacI 與它自己的啟動子,接著是操縱組的啟動子、操作子和三個基因。", facts: () => M.GENES.filter(g => M.PRODUCTS[g]).map(g => [g, M.PRODUCTS[g]]) },
  repressor: { text: "乳糖抑制蛋白,一種四聚體。在操作子上時,它阻擋轉錄;結合誘導物後,它就放開。", facts: s => [["位於操縱子上", M.lacState(s.c).off > 0.5 ? 'no' : 'yes']] },
  lactose: { text: "由乳糖產生的異乳糖,與抑制蛋白結合並改變其形狀。", facts: s => [['lactose', M.lacState(s.c).lactose > 0.5 ? 'present' : 'absent']] },
  rnapLac: { text: "RNA 聚合酶把 lacZ、lacY 和 lacA 轉錄成一條 mRNA。", facts: s => [['transcribing', M.lacState(s.c).tx ? 'yes' : 'no']] },
  chromo: { text: "染色體上的 lac 區域:I⁺ Oᶜ Z⁻。它的操作子無法結合抑制蛋白,所以它損壞的 lacZ 一直在被轉錄。", facts: () => [['genotype', "I⁺ Oᶜ Z⁻"], ['makes', "無活性的蛋白質,持續產生"]] },
  fprime: { text: "F′ 質體上的 lac 區域:正常,所以在加入誘導物之前都受到抑制。", facts: s => [['genotype', "I⁺ O⁺ Z⁺"], ['inducer', M.induced(s.c) ? 'present' : 'absent']] },
  meroRep: { text: "來自任一個 lacI 基因的抑制蛋白會在細胞中擴散,並能結合任何 O⁺,但不能結合 Oᶜ。", facts: () => [['acts', "反式"]] },
  enzyme: { text: "兩個 lacZ 基因的產物:Z⁻ 製造灰色的無活性蛋白質,Z⁺ 製造紅色的 β-半乳糖苷酶。", facts: s => [['β-galactosidase', M.betaGal(M.parse(M.FIG_MERO), M.induced(s.c)) ? 'made' : 'none']] },
  capBars: { text: "四種條件下 lacZYA 的轉錄:只有在有乳糖且沒有葡萄糖時才高。", facts: () => M.CONDS.map(c => [`葡萄糖 ${yes(c.glucose)},乳糖 ${yes(c.lactose)}`, c.say.split(':')[0]]) },
  signals: { text: "葡萄糖(白色)、乳糖(灰色),以及 CAP–cAMP(藍色),後者只有在葡萄糖耗盡時才結合在啟動子附近。", facts: () => [["有葡萄糖", "cAMP 低"], ["沒有葡萄糖", "cAMP 高"]] },
  leader: { text: "trp 前導序列:區域 1(墨色,含有兩個 Trp 密碼子)、2(藍色)、3(紅色)和 4(灰色)。3:4 是終止子;2:3 則使它無法形成。", facts: s => { const S = M.trpState(s.c); return [['tryptophan', S.mode === 'high' ? 'plenty' : 'scarce'], ['hairpin', S.h34 > 0.5 ? '3:4' : S.h23 > 0.5 ? '2:3' : 'forming']]; } },
  trpRibo: { text: "核糖體正緊跟在聚合酶後面轉譯前導肽。它停在哪裡,決定哪一個髮夾形成。", facts: () => [["前導肽", M.TRP.peptide], ["Trp 位於", M.TRP_W.join(', ')]] },
  trpPol: { text: "RNA 聚合酶正在合成前導序列。3:4 髮夾使它脫離。", facts: s => [['outcome', M.trpState(s.c).end]] },
  enhDNA: { text: "DNA,增強子在啟動子的遠上游。中間的 DNA 環出。", facts: () => [["增強子到啟動子", "可達約 10⁶ bp"]] },
  activator: { text: "增強子上的活化蛋白。透過環,它碰到中介複合體和聚合酶。", facts: s => [['bound', M.enhState(s.c).bind > 0.5 ? 'yes' : 'no']] },
  machinery: { text: "啟動子處的 RNA 聚合酶 II、一般轉錄因子和中介複合體。", facts: s => [['transcribing', M.enhState(s.c).tx ? 'yes' : 'no']] },
  coat: { text: "毛皮:細胞中有活性的 X 帶有橘色對偶基因的地方是橘色,帶有黑色對偶基因的地方是黑色。", facts: () => [['cells', `${M.PATCH.cells.length}`], ['orange', `${Math.round(M.ORANGE_SHARE * 100)}%`], ["始祖細胞", `${M.XI.founders}`]] },
  nucleus: { text: "毛皮的一個細胞核:一條 X 有活性,另一條凝縮成巴爾氏小體。", facts: () => [["巴爾氏小體,XX", `${M.BARR(2)}`], ['XXX', `${M.BARR(3)}`], ['XY', `${M.BARR(1)}`]] },
};
