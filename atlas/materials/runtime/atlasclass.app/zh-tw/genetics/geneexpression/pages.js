// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const G = M.GENE, big = x => x.toLocaleString('en-US');
const cod = s => s.match(/.{3}/g).join(' ');

export const PAGES = [
  {
    kicker: "第 4 章", title: "從基因到蛋白質", sub: "轉錄、加工、轉譯",
    body: `
      <p class="lede">基因的鹼基序列分兩步變成蛋白質的胺基酸序列:<b>轉錄</b>把 DNA 複製成 RNA,<b>轉譯</b>則一次讀取 RNA 的三個鹼基。</p>
      <p>克里克把這種資訊的流向,DNA → RNA → 蛋白質,稱為中心法則。(反轉錄病毒和端粒酶會把 RNA 複製回 DNA,但沒有任何細胞會把蛋白質轉回核酸。)</p>
      <p>本章從把基因與酶連結起來的實驗開始,接著依序跟隨一個基因,經過轉錄、RNA 加工、遺傳密碼和核糖體。</p>`,
    cam: { target: [ST.tl, 0.4, 0], az: -12, el: 8, dist: 23 }, lit: 'ribosome', look: {}, scene: 'tl',
    fig: "核糖體讀取密碼子",
  },
  {
    kicker: '4.1', title: "一個基因,一種酶", sub: "比德爾與塔特姆",
    body: `
      <p class="lede">1941 年,喬治·比德爾與愛德華·塔特姆以 X 光照射麵包黴菌 <i>Neurospora</i>,並收集了無法再在基本培養基上生長的突變株,不過只要給予某一種特定的養分,它們就能生長。</p>
      <p>他們的學生艾德里安·斯爾布與諾曼·霍羅維茨整理了需要精胺酸的 <i>Neurospora</i> 突變株(1944 年)。每一株都能在精胺酸上生長;有些也能在瓜胺酸上生長;有些能在瓜胺酸或鳥胺酸上生長。共三類,模式如下:</p>
      <table class="data">
        <tr><th>突變株</th>${M.PATH.media.map(m => `<th>${m}</th>`).join('')}</tr>
        ${M.MUTANTS.map((mu, m) => `<tr><td>${mu.name}</td>${M.PATH.media.map((_, k) => `<td>${M.grows(m, k) ? 'grows' : '–'}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>這個模式符合一條代謝途徑 ${M.PATH.steps.join(' → ')},每一類在不同的步驟被阻斷:突變株能在其阻斷步驟<i>之後</i>產生的任何物質上生長。第 III 類只能在精胺酸上生長,所以它在最後一步被阻斷;第 I 類能在鳥胺酸上生長,所以它的阻斷發生在鳥胺酸之前。</p>
      <p>每一個突變破壞一個基因,並使一種酶失去功能:這就是<b>一基因一酶</b>假說,後來修正為一基因一多肽,因為許多蛋白質由不同基因製造的數條多肽組成,而且有些基因製造的 RNA 從不被轉譯。</p>
      <p>他們的方法,也就是依據哪些中間產物能救回哪些突變株來排出一條途徑的順序,至今仍是遺傳學家剖析代謝途徑的方法。</p>`,
    cam: { target: [ST.path, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'plates', look: {}, scene: 'path',
    fig: "哪種突變株能在什麼上生長",
  },
  {
    kicker: '4.2', title: "轉錄", sub: "RNA 聚合酶複製其中一條股",
    body: `
      <p class="lede"><b>RNA 聚合酶</b>結合在<b>啟動子</b>上,打開雙股螺旋,並以其中一條股,也就是<b>模板股</b>為模板,把核苷酸加到 RNA 的 3′ 端,合成與它互補的 RNA。</p>
      <p>所以 RNA 的序列與另一條股,即<b>編碼股</b>(非模板股)相同,只是以 U 代替 T。以本章的基因為例:</p>
      <table class="data">
        <tr><td>編碼股</td><td>5′-${cod(G.coding)}-3′</td></tr>
        <tr><td>模板股</td><td>3′-${cod(G.template)}-5′</td></tr>
        <tr><td>mRNA</td><td>5′-${cod(G.mrna)}-3′</td></tr>
      </table>
      <p>與 DNA 聚合酶不同,RNA 聚合酶不需要引子。在大腸桿菌(<i>E. coli</i>)中,由 σ 因子引導的 RNA 聚合酶,靠起始點上游的兩段短序列找到啟動子:−35 框(共通序列 ${M.PROMOTER.m35})和 −10 框(${M.PROMOTER.m10}),兩者相距約 ${M.PROMOTER.spacer} bp。啟動子越接近共通序列,啟動的頻率越高。</p>
      <p>轉錄在<b>終止子</b>結束。在細菌中,常見的終止子是 RNA 中富含 GC 的髮夾結構,後面接著一串 U,使 RNA–DNA 雜合體鬆開,直到分離。</p>
      <p>真核生物的細胞核中有三種 RNA 聚合酶:I(大部分的 rRNA)、II(mRNA)和 III(tRNA、5S rRNA)。Pol II 無法單獨找到啟動子:一般轉錄因子必須先組裝,許多啟動子位於上游約 25–30 bp 的 TATA 框(共通序列 ${M.PROMOTER.tata})。</p>`,
    cam: { target: [ST.tx, 0.6, 0], az: 0, el: 3, dist: 25 }, lit: 'rnap', look: {}, scene: 'tx',
    fig: "RNA 聚合酶沿著基因移動",
  },
  {
    kicker: '4.3', title: "RNA 加工", sub: "帽子、尾巴與剪接",
    body: `
      <p class="lede">真核基因最初的轉錄產物,即前驅 mRNA,要在細胞核中加工,才會被輸出並轉譯。</p>
      <p><b>5′ 帽子:</b>一個 7-甲基鳥苷,以特殊的 5′–5′ 三磷酸橋連到第一個核苷酸上。它保護 5′ 端,並幫助核糖體找到 mRNA。</p>
      <p><b>3′ poly(A) 尾:</b>RNA 在 AAUAAA 訊號之後被切斷,並在沒有模板的情況下加上約 ${M.SPLICE.tail} 個 A。這條尾巴有助於輸出,並決定 mRNA 能維持多久。</p>
      <p><b>剪接:</b>基因被分成會保留的<b>外顯子</b>,與會被移除的<b>內含子</b>。剪接體由小分子 RNA 和蛋白質組成,它靠內含子 5′ 端的 GU、3′ 端的 AG,以及中間的分支點 A 辨認內含子,把它環成套索狀切出,並接合外顯子。</p>
      <p>圖中,一條 ${big(M.PRE_NT)} 個核苷酸的前驅 mRNA(外顯子 ${M.SPLICE.exons.join(', ')};內含子 ${M.SPLICE.introns.join(', ')})變成 ${M.EXON_NT} 的 mRNA,另加帽子和尾巴。在人類基因中,內含子通常遠多於外顯子。</p>
      <p><b>選擇性剪接</b>把同一個基因的不同外顯子接合起來,所以一個基因可以製造數種蛋白質。人類超過 90% 具多個外顯子的基因,有不只一種剪接方式。一個有 <i>k</i> 個可選外顯子(各自保留或去除)的基因,可能產生 2<sup><i>k</i></sup> 種 mRNA。紀錄保持者是果蠅的 <i>Dscam</i>,它有幾組各含 ${M.DSCAM_CLUSTERS.join(', ')} 個選擇性外顯子,每組挑選一個:${M.DSCAM_CLUSTERS.join(' × ')} = ${big(M.DSCAM)} 種可能的蛋白質。</p>
      <p>細菌的 mRNA 沒有帽子,內含子很少見,而且 RNA 還在合成時轉譯就可以開始(4.6)。</p>`,
    cam: { target: [ST.splice, 0.3, 0], az: 0, el: 3, dist: 22 }, lit: 'introns', look: {}, scene: 'splice',
    fig: "內含子移除,外顯子接合",
  },
  {
    kicker: '4.4', title: "遺傳密碼", sub: "每個胺基酸由三個鹼基決定",
    body: `
      <p class="lede">四種鹼基必須拼出二十種胺基酸。兩個一組只有 4<sup>2</sup> = 16 個字;三個一組有 4<sup>3</sup> = 64 個,足夠而且還有餘裕。</p>
      <p>1961 年,克里克、布倫納和同事證明,密碼是從固定的起點開始、以三個為一組讀取,而且中間沒有間隙。在噬菌體的一個基因中,增加或刪除一個鹼基(移碼)會破壞它,但在附近增加三個或刪除三個,常常能恢復功能。</p>
      <p>同一年,馬歇爾·尼倫伯格與海因里希·馬太把人工合成的 RNA,即 poly(U),放進無細胞的轉譯系統,得到聚苯丙胺酸:UUU 代表 Phe。到 1966 年,全部 64 個密碼子都已確定。</p>
      <table class="data">
        <tr><td>密碼子</td><td>64</td></tr>
        <tr><td>有義密碼子</td><td>${M.SENSE} 個,對應 20 種胺基酸</td></tr>
        <tr><td>終止密碼子</td><td>${M.STOPS.join(', ')}</td></tr>
        <tr><td>起始密碼子</td><td>AUG(Met)</td></tr>
      </table>
      <p>密碼具有<b>簡併性</b>(冗餘):大多數胺基酸有數個密碼子,Leu、Ser 和 Arg 各有六個,Met 和 Trp 只有一個。同義密碼子通常在第三個鹼基不同。密碼<b>幾乎是通用的</b>:粒線體和少數生物對一兩個密碼子的解讀不同。</p>
      <p>每一段 RNA 都可以用三種<b>讀碼框</b>讀取;由起始密碼子選定其中一種。圖中把同一段序列以三種方式讀取:</p>
      <table class="data">
        ${M.FRAMES.map((fr, k) => `<tr><td>讀碼框 ${k + 1}</td><td>${fr.join('-')}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.code, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'codons', look: {}, scene: 'code',
    fig: "一段序列,三種讀碼框",
  },
  {
    kicker: '4.5', title: "平移", sub: "核糖體與 tRNA",
    body: `
      <p class="lede"><b>核糖體</b>沿著 mRNA 以 5′ → 3′ 的方向,一次移動一個密碼子,並把<b>轉運 RNA</b> 帶來的胺基酸連接起來。</p>
      <p>每個 tRNA 都有一個<b>反密碼子</b>,即三個能與密碼子反向平行配對的鹼基,並在 3′ 端帶著對應的胺基酸。稱為胺醯 tRNA 合成酶的酶,每種胺基酸各有一種,把正確的胺基酸接到正確的 tRNA 上:真正負責解碼的是它們,而不是核糖體。</p>
      <p>細胞所需的 tRNA 種類少於 61 種,因為密碼子第三個鹼基的配對較鬆,這稱為<b>搖擺</b>。反密碼子第一個(5′)位置的 G 可與 C 或 U 配對;該位置的次黃嘌呤核苷(I)可與 U、C 或 A 配對。</p>
      <p>核糖體由 rRNA 和蛋白質組成的兩個次單元構成:細菌是 30S 和 50S(合起來 70S),真核生物是 40S 和 60S(80S)。兩者之間有三個 tRNA 位置:</p>
      <table class="data">
        <tr><td>A 位</td><td>進入的胺醯 tRNA</td></tr>
        <tr><td>P 位</td><td>握著延伸中的鏈的 tRNA</td></tr>
        <tr><td>E 位</td><td>空的 tRNA,正要離開</td></tr>
      </table>
      <p><b>起始:</b>小次單元、起始 tRNA(Met;細菌中是甲醯 Met)和起始密碼子組裝在一起,然後大次單元加入。<b>延長:</b>一個 tRNA 進入 A 位;大次單元的 rRNA,也就是核糖酶,把鏈移到它的胺基酸上;核糖體前進一個密碼子。<b>終止:</b>釋放因子讀取終止密碼子,鏈被釋放。</p>
      <p>圖中的 mRNA 5′-${cod(G.mrna)}-3′,產生 ${G.protein.join('-')}。每個胺基酸要花費 ${M.TL.bondsPerAA} 個高能鍵:2 個用來使它的 tRNA 帶上胺基酸,1 個 GTP 用來把它帶進來,1 個用來前進。細菌的核糖體每秒約加上 ${M.TL.rateBact.join('–')} 個胺基酸;真核生物的則只有幾個。</p>`,
    cam: { target: [ST.tl, 0.3, 0], az: 0, el: 3, dist: 21 }, lit: 'trnas', look: {}, scene: 'tl',
    fig: "延長,一個密碼子接一個",
  },
  {
    kicker: '4.6', title: "同時有許多複本", sub: "轉錄與轉譯偶聯",
    body: `
      <p class="lede">細菌沒有細胞核,所以 RNA 聚合酶還在合成 mRNA 時,核糖體就已經結合上去。</p>
      <p>1970 年,奧斯卡·米勒和同事把大腸桿菌(<i>E. coli</i>)的基因攤在電子顯微鏡的載網上,看到的正是圖中的樣子:一條 DNA 上有許多 RNA 聚合酶,每個都拖著一條 mRNA,聚合酶走得越遠,mRNA 越長,而且每條 mRNA 上都布滿核糖體。</p>
      <p>一條 mRNA 上的一串核糖體稱為<b>多核糖體</b>(polysome)。真核生物的 mRNA 在加工並輸出之後,也會在細胞質中帶有多核糖體。</p>
      <p>偶聯讓細菌可以在轉錄的同時,透過轉譯來調控基因,例如 <i>trp</i> 操縱組的衰減作用(第 5 章)。這也表示細菌的 mRNA 壽命很短,通常只有幾分鐘,所以細胞製造的蛋白質與轉錄的情形緊密相隨。</p>
      <table class="data">
        <tr><th></th><th>細菌</th><th>真核生物</th></tr>
        <tr><td>轉譯的地點</td><td>邊轉錄邊轉譯</td><td>輸出後在細胞質中</td></tr>
        <tr><td>帽子和尾巴</td><td>無</td><td>有</td></tr>
        <tr><td>內含子</td><td>少見</td><td>常見</td></tr>
        <tr><td>每條 mRNA 的基因數</td><td>常有數個(操縱組)</td><td>通常一個</td></tr>
      </table>`,
    cam: { target: [ST.poly, -0.2, 0], az: 0, el: 3, dist: 24 }, lit: 'polysomes', look: {}, scene: 'poly',
    fig: "聚合酶後面跟著核糖體",
  },
];

export const PLATES = {
  mrna: { text: "mRNA,以密碼子為單位,由 5′ → 3′ 讀取。", facts: () => [['mRNA', cod(G.mrna)], ['protein', G.protein.join('-')]] },
  ribosome: { text: "核糖體:小次單元在 mRNA 上,大次單元在上方,兩者之間有供 tRNA 使用的 A、P、E 位。", facts: s => [["位於 P 位的密碼子", `${M.tlStep(s.c) + 1} of ${M.TL.codons}`], ['bacteria', "30S + 50S = 70S"], ['eukaryotes', "40S + 60S = 80S"]] },
  trnas: { text: "tRNA(藍色)。正進入的那個與 A 位的密碼子相合;P 位的那個握著鏈;空的那個從 E 位離開。", facts: () => [["有義密碼子", `${M.SENSE}`], ['pairing', "反密碼子與密碼子反向平行配對"]] },
  chain: { text: "多肽,第一個胺基酸(Met)為深色,每個密碼子增加一個胺基酸。", facts: s => [["至目前為止", G.protein.slice(0, Math.min(M.tlStep(s.c) + 1, G.protein.length)).join('-')]] },
  pathway: { text: "精胺酸合成途徑:每個箭頭是一個由酶催化的反應,而這種酶是一個基因的產物。", facts: () => [['steps', M.PATH.steps.join(' → ')]] },
  plates: { text: "每一類突變株在各種培養基上的情形。突變株能在其被阻斷的步驟之後產生的任何中間產物上生長。", facts: () => M.MUTANTS.map((mu, m) => [mu.name, M.PATH.media.filter((_, k) => M.grows(m, k)).join(', ')]) },
  txDNA: { text: "基因:上方是編碼股,下方是模板股。只有模板股會被讀取。", facts: () => [["編碼股 5′→3′", G.coding], ["模板股 3′→5′", G.template]] },
  promoter: { text: "啟動子(藍色),聚合酶在此結合,DNA 也最先在此打開;以及終止子(灰色),聚合酶在此脫離。", facts: () => [["−35 框", M.PROMOTER.m35], ["−10 框", M.PROMOTER.m10], ["TATA 框", M.PROMOTER.tata]] },
  rnap: { text: "RNA 聚合酶撐開一個未配對的 DNA 泡,並把核糖核苷酸加到 RNA 的 3′ 端。", facts: s => [['transcribed', `${Math.round(100 * M.txU(s.c))}%`], ["需要引子", 'no']] },
  txRNA: { text: "轉錄產物,從它的 5′ 端由聚合酶中長出來。", facts: () => [['mRNA', G.mrna]] },
  exons: { text: "外顯子(紅色),被保留並首尾相接。", facts: () => [['exons', `${M.SPLICE.exons.join(' + ')} = ${M.EXON_NT} nt`]] },
  introns: { text: "內含子,被環出並由剪接體移除。每一個都以 GU 開頭、以 AG 結尾。", facts: () => [['introns', `${M.SPLICE.introns.join(' + ')} nt`], ['pre-mRNA', `${big(M.PRE_NT)} nt`]] },
  capTail: { text: "5′ 帽子(藍色球)和 poly(A) 尾(藍色股),在細胞核中加上。", facts: () => [['cap', "7-甲基鳥苷,5′–5′"], ['tail', `≈ ${M.SPLICE.tail} 個 A`]] },
  frameRNA: { text: "一條短的 mRNA。其中沒有任何東西標示一個密碼子在哪裡結束、下一個在哪裡開始。", facts: () => [['sequence', M.FRAME_SEQ]] },
  codons: { text: "正在讀取的讀碼框的密碼子,白色與藍色交替,下方是每個密碼子代表的胺基酸。", facts: s => { const k = M.frameAt(s.c); return [['frame', `${k + 1}`], ['reads', M.FRAMES[k].join('-')]]; } },
  polyDNA: { text: "一個細菌基因,啟動子在左側。", facts: () => [['nucleus', 'none']] },
  polymerases: { text: "RNA 聚合酶沿著基因一個接一個。走得越遠,身後的 mRNA 越長。", facts: () => [["看得見", `${M.POLY.rnas}`]] },
  polysomes: { text: "核糖體(藍色)結合在每一條正在延長的 mRNA 上:轉譯在轉錄完成前就已開始。", facts: () => [['seen', "米勒、哈姆卡洛與托馬斯,1970 年"]] },
};
