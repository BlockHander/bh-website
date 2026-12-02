// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence, size and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n0 = x => x.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "第 8 章", title: "基因體與生物技術", sub: "讀取、複製與編輯 DNA",
    body: `
      <p class="lede">1970 年,沒有人能讀出一個基因。今天,人類的一個基因體大約一天就能定序,而且其中的單一個鹼基也可以被刻意改變。</p>
      <p>本章依工具出現的先後順序介紹:在選定的序列切開 DNA 的酶、複製它的 PCR、把它排序的凝膠、讀取它的定序、整個基因體,以及編輯它的 CRISPR。每一項都建立在前面章節的分子之上:鹼基配對、聚合酶,以及細菌對抗病毒的防禦機制。</p>`,
    cam: { target: [ST.cut, 0, 0], az: -10, el: 8, dist: 27 }, lit: 'ecoRI', look: {}, scene: 'cut',
    fig: "EcoRI 在 GAATTC 切割",
  },
  {
    kicker: '8.1', title: "限制酶與選殖", sub: "剪下與貼上 DNA",
    body: `
      <p class="lede">細菌以<b>限制酶</b>防禦病毒,限制酶會在短而特定的序列處切開 DNA。細菌把自己 DNA 上的這些位點甲基化,以保護自己。</p>
      <p>來自大腸桿菌(<i>E. coli</i>)的 EcoRI 在 ${M.ECORI.site} 處切割。這個位點是<b>回文序列</b>:由 5′→3′ 讀,兩條股的序列相同,所以這個酶(一個二聚體,每半邊負責一條股)在 G 與 A 之間切開兩條股。切口是錯開的,使每個末端留下一段單股的 5′ ${M.OVERHANG} 突出端。這些<b>黏性末端</b>能與任何其他 EcoRI 的末端配對,再由 DNA 連接酶封合。在隨機序列中,一個 6 鹼基的位點大約每 4<sup>6</sup> = ${n0(M.EXPECT_EVERY)} bp 出現一次;4 鹼基的位點則是每 256 bp 一次。</p>
      <p>這就是<b>重組 DNA</b> 的基礎(史丹利·科恩與赫伯特·博耶,1973 年)。用同一種酶切開一個基因和一個<b>質體</b>載體,混合並接合,再把質體送入細菌(<b>轉形</b>)。載體帶有複製起點、一個用來篩選吸收了它的細胞的抗生素抗性基因,以及一組切割位點。在許多載體中,這些位點位於 <i>lacZ</i>α 之內:帶有插入片段的質體不再製造 β-半乳糖苷酶,所以它的菌落在 X-gal 上保持白色,而沒有插入片段的菌落則變成藍色。</p>
      <p>真核生物的基因通常以 <b>cDNA</b> 形式選殖,也就是由逆轉錄酶從它的 mRNA 複製而來,所以沒有內含子,細菌也能表現它。在大腸桿菌(<i>E. coli</i>)中製造的人類胰島素於 1982 年獲准使用。</p>`,
    cam: { target: [ST.cut, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'rightEnd', look: {}, scene: 'cut',
    fig: "黏性末端",
  },
  {
    kicker: '8.2', title: "PCR", sub: "聚合酶連鎖反應",
    body: `
      <p class="lede">卡里·穆利斯於 1983 年發明了 PCR(1993 年諾貝爾獎)。它在一支試管中,把由兩段短引子選定的一段 DNA,一遍又一遍地複製。</p>
      <table class="data">
        <tr><th>步驟</th><th>約</th><th>發生什麼</th></tr>
        <tr><td>${M.PCR.steps[0][0]}</td><td>${M.PCR.steps[0][1]} °C</td><td>兩條股分開</td></tr>
        <tr><td>${M.PCR.steps[1][0]}</td><td>${M.PCR.steps[1][1]} °C</td><td>引子與目標兩端的每條股配對</td></tr>
        <tr><td>${M.PCR.steps[2][0]}</td><td>${M.PCR.steps[2][1]} °C</td><td>DNA 聚合酶延伸每個引子</td></tr>
      </table>
      <p>每個循環都使目標加倍:經過 n 個循環後有 2<sup>n</sup> 個複本,30 個循環能在一兩個小時內把一個分子變成 2<sup>30</sup> = ${n0(M.COPIES_30)} 個,約十億個。聚合酶必須能承受加熱,所以 PCR 使用來自嗜熱水生菌(<i>Thermus aquaticus</i>,一種生活在溫泉的細菌)的 <b>Taq 聚合酶</b>。(黏合溫度取決於引子。)</p>
      <p>PCR 用於診斷、鑑識(從一滴血跡複製 DNA)和選殖。<b>定量 PCR</b> 根據產物出現的循環數,測量樣本中原有多少目標;<b>RT-PCR</b> 先把 RNA 複製成 DNA,如同檢測 RNA 病毒的檢驗。</p>`,
    cam: { target: [ST.pcr, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'copies', look: {}, scene: 'pcr',
    fig: "每個循環加倍",
  },
  {
    kicker: '8.3', title: "凝膠電泳", sub: "依大小分離 DNA",
    body: `
      <p class="lede">DNA 沿著它的磷酸骨架帶負電,所以在電場中會朝正極移動。穿過瓊脂糖凝膠時,短的片段比長的片段穿得更快。</p>
      <p>片段移動的距離大致隨它長度的對數下降,所以在一個泳道中放入已知大小的<b>標準</b>,就能得到其餘片段的大小。條帶要用能結合 DNA、在紫外線或藍光下發光的染料才看得到。</p>
      <p>圖中,一段假設的 ${n0(M.INSERT.length)} bp 片段,在距離一端 ${M.INSERT.sites.map(n0).join(' and ')} bp 處有 EcoRI 位點。未切割時,它跑成一條帶;切割後跑成三條帶:${M.FRAGMENTS.join(', ')} bp,加起來等於 ${n0(M.INSERT.length)}。標出酶切位置的圖稱為<b>限制圖譜</b>。</p>
      <p><b>南方墨點法</b>(愛德溫·南方,1975 年)把凝膠上的 DNA 轉移到膜上,再用一個與目標序列配對的標記探針,從中找出一段序列;對 RNA 做同樣的事是北方墨點法,對蛋白質並使用抗體則是西方墨點法。<b>DNA 指紋</b>比較因人而異的重複序列的長度;如今鑑識實驗室用 PCR 擴增短串聯重複序列。</p>`,
    cam: { target: [ST.gel, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'gelDigest', look: {}, scene: 'gel',
    fig: "標準、一段片段、一次切割",
  },
  {
    kicker: '8.4', title: "DNA 定序", sub: "從桑格到人類基因體",
    body: `
      <p class="lede">弗雷德里克·桑格 1977 年的方法,製造出在每一個位置都停止的模板複本,再依長度排序。</p>
      <p>反應中有一個引子、DNA 聚合酶、四種正常的核苷酸,以及少量的各種<b>雙去氧核苷酸</b>(ddNTP)。ddNTP 缺少下一個核苷酸要接上去的 3′ OH,所以只要加入一個,鏈就終止了。每條鏈的末端是模板在該處所指定的那種鹼基的 ddNTP,只要鏈夠多,每一種長度都會被製造出來。</p>
      <p>每種 ddNTP 帶有自己的螢光染料。毛細管依長度由短到長排序這些鏈,偵測器讀取每一條的染料:依序排列的顏色,就是由 5′→3′ 的序列。圖中的鏈讀出 ${M.READ}。一次定序可讀約 700 到 1,000 個鹼基。</p>
      <p>人類基因體計畫使用桑格定序,並於 2003 年宣布完成,但仍有約 8% 缺漏;第一個沒有缺口的序列在 2022 年出現。<b>次世代</b>方法一次讀取數億個短片段,<b>長讀長</b>方法(單一分子,數萬個鹼基)則能跨越重複序列;重疊的讀取結果由電腦組裝。</p>`,
    cam: { target: [ST.sanger, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'fragments', look: {}, scene: 'sanger',
    fig: "每一種長度,依序排列",
  },
  {
    kicker: '8.5', title: "基因體", sub: "序列顯示了什麼",
    body: `
      <p class="lede">已定序的基因體大小差異很大，有些共生細菌不到 200,000 bp，有些植物卻超過 100 billion。大小幾乎無法反映複雜程度。</p>
      <table class="data">
        <tr><th>生物</th><th>基因體</th><th>蛋白質編碼基因</th></tr>
        ${M.GENOMES.map(g => `<tr><td>${g.name === 'E. coli' ? "<i>E. coli</i>" : g.name}</td><td>${M.sizeLabel(g.bp)}</td><td>約 ${n0(g.genes)}</td></tr>`).join('')}
      </table>
      <p>線蟲的基因數量與人類相近，芥菜的基因更多。基因體大小與複雜程度不成比例，稱為<b>C 值矛盾</b>（C-value paradox）：差異大多來自非編碼 DNA。人類基因體中只有約 ${Math.round(M.HUMAN.coding * 1000) / 10}% 編碼蛋白質，近一半來自<b>轉位子</b>（transposable elements）。其餘包括內含子、調控區、RNA 基因，以及位於著絲粒與端粒的重複序列。</p>
      <p>比較基因體可看出演化保留了哪些序列，也就是哪些序列重要。兩個人的基因體約每 ${n0(M.HUMAN.snpEvery)} 個鹼基就有 1 個差異，大多是<b>單核苷酸多態性</b>（SNP）。<b>全基因體關聯性研究</b>（genome-wide association study）檢測數十萬個 SNP，找出在具有某性狀或疾病的人身上較常見者；對於身高這類數量性狀，會找到數千個各自效應很小的 SNP（7.7）。<b>轉錄體學</b>與<b>蛋白質體學</b>則調查細胞中所有的 RNA 與蛋白質。</p>`,
    cam: { target: [ST.genome, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'geneCount', look: {}, scene: 'genome',
    fig: "大小與基因數",
  },
  {
    kicker: '8.6', title: "CRISPR 與基因體編輯", sub: "細菌的免疫系統，被重新利用",
    body: `
      <p class="lede">細菌把病毒 DNA 的片段儲存在基因體中的重複序列之間（CRISPR）。這些片段的 RNA 拷貝會引導核酸酶 Cas9，在病毒再次入侵時切開相符的病毒 DNA。</p>
      <p>2012 年，Jennifer Doudna 與 Emmanuelle Charpentier 證明 Cas9 只需一條<b>引導 RNA</b>（guide RNA）就能被設定去切割任何選定的 DNA（2020 年諾貝爾化學獎）。引導 RNA 的 ${M.CRISPR.guide} 個鹼基與標的配對；切割還需要一段 <b>PAM</b>（NGG），位於標的之後、引導 RNA 不配對的那條股上。Cas9 在 PAM 前 ${M.CRISPR.cutFromPam} bp 處切斷兩條股，產生平端。</p>
      <p>接著細胞會修復這個斷裂（6.4）。<b>非同源末端接合</b>（nonhomologous end joining）常會增加或失去幾個鹼基；在編碼序列中，這通常會使讀序框移位而使基因失去功能，如圖所示。若提供帶有所需改變的修復模板，<b>同源性導向修復</b>（homology-directed repair）便能把它複製進去。較新的變體不必切斷兩條股就能改變單一鹼基（鹼基編輯）。</p>
      <p>其用途從在研究用生物中剔除基因，到作物與醫學都有。2023 年首個獲准的 CRISPR 療法用來治療鐮形血球疾病（6.1），它並非修正突變，而是破壞造血幹細胞中 <i>BCL11A</i> 基因的增強子，使胎兒血紅素重新表現。編輯胚胎的改變會遺傳給後代，由此引發的倫理問題至今仍無定論。</p>`,
    cam: { target: [ST.crispr, 0, 0], az: 0, el: 3, dist: 28 }, lit: 'cas9', look: {}, scene: 'crispr',
    fig: "尋找、切割、修復",
  },
];

export const PLATES = {
  leftEnd: { text: "EcoRI 切割後的左側片段。它的下股比上股多延伸出去：形成單股突出端。", facts: () => [['site', M.ECORI.site], ['overhang', `5′ ${M.OVERHANG}`]] },
  rightEnd: { text: "右側片段。它的上股以突出端開頭，這個突出端可與任何其他 EcoRI 末端配對。", facts: () => [['overhang', `5′ ${M.OVERHANG}`], ["預期每隔", `${n0(M.EXPECT_EVERY)} bp`]] },
  ecoRI: { text: "EcoRI 是二聚體：它結合回文序列，並在 G 與 A 之間切斷每一條股。", facts: () => [['site', `${M.ECORI.site}，切割位置 G^AATTC`], ['palindrome', M.PALINDROME ? 'yes' : 'no']] },
  template: { text: "PCR 起始的分子（藍色）。它留在試管中，每個循環都被複製。", facts: () => [["30 個循環後的拷貝數", n0(M.COPIES_30)]] },
  copies: { text: "拷貝：每個都有一條較舊的股（墨色）和一條在後來循環中合成的股（紅色）。", facts: s => { const S = M.pcrState(s.c); return [['cycle', `${S.n}`], ['copies', `${M.copies(S.n)}`]]; } },
  gelLadder: { text: "一組已知大小的片段階梯，用來判讀其他片段。", facts: () => [["大小，bp", M.LADDER.join(', ')]] },
  gelUncut: { text: "未切割的片段：一條帶。", facts: () => [['size', `${n0(M.INSERT.length)} bp`]] },
  gelDigest: { text: "以 EcoRI 切割的片段：三條帶，最小的跑得最遠。", facts: () => [["片段，bp", M.FRAGMENTS.join(', ')], ['sum', n0(M.FRAGMENTS.reduce((a, b) => a + b, 0))]] },
  primer: { text: "每條鏈都從這個引子開始。", facts: () => [['chains', `${M.READ.length}`]] },
  fragments: { text: "各種長度的鏈，每條都終止於帶螢光標記的雙去氧鹼基。排序後，它們的最後一個鹼基就拼出序列。", facts: () => [['read', `5′-${M.READ}-3′`]] },
  genomeSize: { text: "基因體大小以對數尺度表示，每一條線是前一條的十倍。", facts: () => M.GENOMES.map(g => [g.name, M.sizeLabel(g.bp)]) },
  geneCount: { text: "蛋白質編碼基因的大約數量。大小與基因數並不一致。", facts: () => M.GENOMES.map(g => [g.name, `~${n0(g.genes)}`]) },
  target: { text: "要編輯的 DNA：與引導 RNA 相符的 20-bp 標的，接著是 PAM。", facts: () => [['target', M.TARGET], ['PAM', M.PAM]] },
  guide: { text: "引導 RNA 的 20 個鹼基，與標的股配對。", facts: () => [['length', `${M.CRISPR.guide} nt`]] },
  cas9: { text: "Cas9 抓著引導 RNA。它需要 PAM 才能結合，然後切斷兩條股。", facts: () => [['PAM', 'NGG'], ['cut', `PAM 前 ${M.CRISPR.cutFromPam} bp，平端`]] },
  indel: { text: "兩端接合時多加了一個鹼基對：在基因中就是框移。", facts: s => [['stage', M.CR_STAGES[M.crStage(s.c)][1]]] },
};
