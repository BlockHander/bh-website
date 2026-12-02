// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const sci = x => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return `${m.toFixed(1)} × 10<sup>${e}</sup>`; };
const codons = s => s.match(/.{1,3}/g).join(' ');

export const PAGES = [
  {
    kicker: "第 6 章", title: "突變與修復", sub: "DNA 如何改變，細胞如何修復",
    body: `
      <p class="lede">DNA 複製時錯誤極少，但並非沒有，而且它每天都會受到化學物質、輻射與自身不穩定性的損傷。序列上被傳遞下去的改變稱為<b>突變</b>（mutation）。</p>
      <p>突變是演化的原料，也是遺傳疾病與癌症的成因。本章依大小為突變分類，從一個鹼基到整組染色體；說明遺傳學家如何證明突變是隨機發生的，以及如何檢驗化學物質是否會引起突變；並探討把錯誤率維持在約十億分之一的修復系統。</p>`,
    cam: { target: [ST.subst, 0.2, 0], az: -10, el: 8, dist: 27 }, lit: 'mrnaMut', look: {}, scene: 'subst',
    fig: "一個密碼子，四種突變",
  },
  {
    kicker: '6.1', title: "點突變", sub: "一個鹼基被改變、增加或缺失",
    body: `
      <p class="lede">圖中顯示人類 β-血球蛋白 mRNA 的起始段 ${codons(M.HBB)}，以及它所編碼的蛋白質。第一個甲硫胺酸會被移除，所以第六個胺基酸是由 GAG 編碼的麩胺酸。</p>
      <table class="data">
        <tr><th>突變</th><th>密碼子 6</th><th>由此處起的蛋白質</th></tr>
        ${M.MUTS.map(m => `<tr><td>${m.name}</td><td>${m.seq.slice(M.AT6, M.AT6 + 3)}</td><td>${m.protein.slice(6).join('-')}</td></tr>`).join('')}
      </table>
      <p><b>靜默</b>（同義）突變把一個密碼子改成另一個編碼相同胺基酸的密碼子，最常發生在第三個鹼基。<b>錯義</b>突變會改變胺基酸。GAG → GUG，麩胺酸變成纈胺酸，就是鐮形血球突變：纈胺酸使去氧的血紅素黏在一起形成長纖維，把紅血球撐彎成鐮刀形。<b>無義</b>突變產生終止密碼子，使蛋白質提早截斷。插入或缺失的鹼基數不是三的倍數時，稱為<b>框移</b>：其後的每個密碼子都以錯誤的讀序框被讀取，通常直到出現終止密碼子為止。</p>
      <p>鹼基取代有兩種。<b>轉換</b>（transition）是嘌呤換成嘌呤（A ↔ G），或嘧啶換成嘧啶（C ↔ T）。<b>顛換</b>（transversion）是嘌呤換成嘧啶，或反過來。在 ${M.SUBS.length} 種可能的改變中，${M.N_TRANSITIONS} 種是轉換，${M.N_TRANSVERSIONS} 種是顛換，然而在真實的基因體中轉換比較常見：造成轉換的錯配較能契合螺旋。</p>
      <p><b>正向</b>突變改變野生型；<b>回復</b>突變（reversion）則使它恢復。其他位置的<b>抑制</b>突變會掩蓋第一個突變的效應，但並未將它還原。</p>`,
    cam: { target: [ST.subst, 0.2, 0], az: 0, el: 3, dist: 26 }, lit: 'protein', look: {}, scene: 'subst',
    fig: "靜默、錯義、無義、框移",
  },
  {
    kicker: '6.2', title: "突變是隨機的", sub: "波動試驗",
    body: `
      <p class="lede">暴露在病毒下的細菌，很快就會出現具抗性的細胞。是病毒造成了抗性，還是抗性突變株原本就存在？1943 年，Salvador Luria 與 Max Delbrück 以一項變異數的檢驗回答了這個問題。</p>
      <p>如果病毒誘導出抗性，每個相同大小的培養液應產生大約相同數目的抗性菌落，只因機率而有差異，所以變異數會接近平均數。如果突變在生長期間隨機發生，那麼突變較早出現的培養液就會充滿抗性的後代（<b>大獎</b>，jackpot），而多數培養液沒有抗性菌：變異數遠高於平均數。</p>
      <p>圖中使用的是依他們所發現的模式假設的計數。二十個獨立的培養液，各自塗在含噬菌體的培養基上：平均數 ${M.mean(M.CULTURES)}，變異數 ${Math.round(M.variance(M.CULTURES))}。取自同一大培養液的二十個樣本：平均數 ${M.mean(M.SAMPLES)}，變異數 ${M.variance(M.SAMPLES).toFixed(1)}，正如僅由取樣所預期。突變在病毒出現之前就已存在。Joshua 與 Esther Lederberg 在 1952 年以影印平板法顯示了同樣的結果：抗性菌落出現在從未接觸過篩選條件的平板複本上的相同位置。</p>
      <p>這些培養液還能得出<b>突變率</b>。突變隨機發生，所以每個培養液中的突變數服從卜瓦松分布，沒有突變的培養液所占比例為 P₀ = e<sup>−m</sup>。此處 P₀ = ${M.CULTURES.filter(x => x === 0).length}/${M.CULTURES.length}，所以 m = −ln ${M.P0} = 每個培養液 ${M.M_MUT.toFixed(2)} 次突變。除以每個培養液長到的 ${sci(M.FLUCT.cells)} 個細胞，突變率約為每次細胞分裂 ${sci(M.MU)}。</p>`,
    cam: { target: [ST.fluct - 0.4, -0.6, 0], az: 0, el: 3, dist: 27 }, lit: 'cultures', look: {}, scene: 'fluct',
    fig: "大獎與取樣雜訊的對照",
  },
  {
    kicker: '6.3', title: "誘變劑", sub: "與 Ames 試驗",
    body: `
      <p class="lede">沒有外在原因而產生的突變稱為<b>自發突變</b>：複製時的錯誤、鹼基的罕見形式，以及鹼基缺失或 C 去胺變成 U 之類的損傷。<b>誘變劑</b>（mutagen）會提高突變率。</p>
      <table class="data">
        <tr><th>種類</th><th>例子</th><th>作用</th></tr>
        ${M.MUTAGENS.map(([k, e, w]) => `<tr><td>${k}</td><td>${e}</td><td>${w}</td></tr>`).join('')}
      </table>
      <p>大多數致癌物也是誘變劑，所以 Bruce Ames 據此設計了一種快速的試驗。<i>Salmonella</i> 菌株的 <i>his</i> 基因帶有突變，無法合成組胺酸，沒有組胺酸就不能生長。把它們塗在只含微量組胺酸的培養基上，只有細胞回復突變成 <i>his</i><sup>+</sup> 時才會形成菌落。有些菌株以鹼基取代回復，有些以框移回復，所以這個試驗能顯示化學物質造成的是哪一種。</p>
      <p>許多化學物質要經肝臟酵素處理後才成為誘變劑，所以要加入大鼠肝臟萃取物（S9）。在圖中假設的培養皿上，對照組有 ${M.AMES.control} 個回復突變菌落，試驗用的化學物質有 ${M.AMES.test} 個，是對照組的 ${M.FOLD.toFixed(2)} 倍。常見的規則是，當結果達對照組的 ${M.AMES.rule} 倍或更多，且隨劑量上升時，判定為陽性。</p>`,
    cam: { target: [ST.ames, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'testPlate', look: {}, scene: 'ames',
    fig: "回復突變株：對照組與試驗組",
  },
  {
    kicker: '6.4', title: "DNA 修復", sub: "校對、錯配修復、切除",
    body: `
      <p class="lede">聚合酶大多數時候都能選對鹼基；後面的幾套系統會抓出它遺漏的大部分錯誤。</p>
      <table class="data">
        <tr><th>步驟</th><th>每個鹼基的錯誤率</th></tr>
        ${M.FIDELITY.map(([s, r]) => `<tr><td>${s}</td><td>約 10<sup>${Math.log10(r)}</sup></td></tr>`).join('')}
      </table>
      <p><b>校對：</b>聚合酶的 3′→5′ 外切核酸酶會移除剛加入的錯誤鹼基。<b>錯配修復</b>修正複製後留下的錯配。在 <i>E. coli</i> 中，MutS 找出錯配，而新股因為在 GATC 位置尚未甲基化而被辨認出來，所以保留舊股的鹼基。</p>
      <p><b>直接逆轉</b>就地消除損傷：光解酶利用光把胸腺嘧啶二聚體切開，甲基轉移酶則把 O⁶-甲基鳥嘌呤上的烷基移除。<b>鹼基切除修復</b>從糖苷酶開始，它移除單一受損鹼基，例如尿嘧啶。圖中的<b>核苷酸切除修復</b>處理使螺旋扭曲的大型損傷，像紫外線造成的<b>胸腺嘧啶二聚體</b>。在 <i>E. coli</i> 中，UvrABC 蛋白在受損股的兩側各切一刀，相隔 ${M.NER.cut[1] - M.NER.cut[0]} 個核苷酸；解旋酶移除這一段，DNA 聚合酶 I 以另一股為模板填補缺口，連接酶再將它封合。人類切除 24 到 32 個核苷酸，使用的是其他蛋白質；缺少其中一種的人患有<b>著色性乾皮症</b>（xeroderma pigmentosum），對陽光極度敏感並會罹患皮膚癌。</p>
      <p>兩條股都斷裂時，可由<b>非同源末端接合</b>修復，這可能損失幾個鹼基；或由<b>同源重組</b>修復，它以姊妹染色分體為模板複製。錯配修復的遺傳缺陷會導致林奇症候群；重組（BRCA1、BRCA2）的缺陷則導致乳癌與卵巢癌。</p>`,
    cam: { target: [ST.repair, 0.6, 0], az: 0, el: 3, dist: 26 }, lit: 'patch', look: {}, scene: 'repair',
    fig: "核苷酸切除修復",
  },
  {
    kicker: '6.5', title: "染色體重排", sub: "缺失、重複、倒位、易位",
    body: `
      <p class="lede">較大的突變會改變染色體的結構。圖中把染色體的片段標為 A 到 G，著絲粒位於 D 與 E 之間。</p>
      <table class="data">
        <tr><th>重排類型</th><th>新的順序</th></tr>
        ${M.MODES.map(m => `<tr><td>${m.name}</td><td>${m.order.replace('|', '•').replace(/[a-z]/g, c => `<b>${c.toUpperCase()}</b>`)}</td></tr>`).join('')}
      </table>
      <p><b>缺失</b>會失去一個片段；大的缺失在異型合子中通常也有害，因為對某些基因來說，只有一份拷貝的劑量是不夠的。貓叫症候群是 5 號染色體短臂的缺失。<b>重複</b>會讓一個片段重複出現。重複的基因可以自由改變，血球蛋白之類的基因家族就是這樣產生的。</p>
      <p><b>倒位</b>把一個片段轉向（表中以粗體標示）。<b>臂內</b>倒位位於同一條臂內；<b>臂間</b>倒位包含著絲粒，可能改變兩臂的長度。倒位沒有損失任何東西，但在異型合子中，倒位環內發生的交換會產生缺少或多出片段的配子，因此重組型的後代會流失，倒位內的基因會一起遺傳。</p>
      <p><b>易位</b>是把一個片段移到另一條染色體。在相互易位中，兩條染色體交換末端。費城染色體是 9 號與 22 號之間的交換，使 <i>BCR</i> 與 <i>ABL</i> 融合，造成慢性骨髓性白血病。羅伯森易位是兩條近端著絲粒染色體在著絲粒處融合；它是少數百分比唐氏症的成因。</p>`,
    cam: { target: [ST.rearr, 0.3, 0], az: 0, el: 3, dist: 26 }, lit: 'moved', look: {}, scene: 'rearr',
    fig: "一條染色體的五種排列",
  },
  {
    kicker: '6.6', title: "非整倍體與多倍體", sub: "染色體數目的改變",
    body: `
      <p class="lede">圖中的生物有 ${M.PLOIDY.n} 種染色體。正常的二倍體每種各有兩條，2<i>n</i> = ${M.count(0)}。</p>
      <table class="data">
        <tr><th>核型</th><th>染色體</th><th>數目</th></tr>
        ${M.KARYO.map((k, i) => `<tr><td>${k.name}</td><td>${k.label}</td><td>${M.count(i)}</td></tr>`).join('')}
      </table>
      <p><b>非整倍體</b>（aneuploidy）是單一染色體的增加或減少，通常來自<b>不分離</b>（nondisjunction），也就是同源染色體或姊妹染色分體在減數分裂中沒有分開。在人類，大多數在出生前就致死。唐氏症是 21 三體性（${M.HUMAN.trisomy21} 條染色體），風險隨母親年齡急劇上升。透納氏症是 45,X（${M.HUMAN.turner}），是人類唯一可存活的單體性。克林菲特氏症是 47,XXY（${M.HUMAN.klinefelter}）。多出或缺少的 X 染色體比體染色體更能被耐受，因為除了一條以外的 X 都會被去活化。</p>
      <p><b>多倍體</b>（polyploidy）是增加整組染色體。在動物中罕見，在植物中卻很常見：<b>同源多倍體</b>是自身的染色體組加倍；<b>異源多倍體</b>則結合了兩個物種的染色體組。麵包小麥是三個祖先物種的異源六倍體，2<i>n</i> = ${M.WHEAT.ploidy}<i>x</i> = ${M.WHEAT.ploidy * M.WHEAT.x}。三倍體通常不孕，因為三組染色體在減數分裂中無法平均分配：這就是常見的香蕉（3<i>x</i> = ${M.BANANA.ploidy * M.BANANA.x}）與無籽西瓜沒有種子的原因。</p>`,
    cam: { target: [ST.ploidy, 0.3, 0], az: 0, el: 3, dist: 25 }, lit: 'karyotype', look: {}, scene: 'ploidy',
    fig: "整倍體、非整倍體、多倍體",
  },
];

export const PLATES = {
  mrnaMut: { text: "β-血球蛋白 mRNA 的前九個密碼子。改變的鹼基以較粗的線畫出。", facts: s => { const m = M.MUTS[M.mutAt(s.c)]; return [['mutation', m.name], ["密碼子 6", m.seq.slice(M.AT6, M.AT6 + 3)]]; } },
  protein: { text: "mRNA 所編碼的胺基酸，每個以一顆珠子表示；突變改變了胺基酸的地方為紅色。", facts: s => { const m = M.MUTS[M.mutAt(s.c)]; return [['protein', m.protein.join('-')]]; } },
  cultures: { text: "20 個獨立培養液的抗性菌落（假設）：多數沒有，少數是大獎。", facts: () => [['mean', `${M.mean(M.CULTURES)}`], ['variance', `${Math.round(M.variance(M.CULTURES))}`], ["沒有抗性菌的培養液", `${M.CULTURES.filter(x => x === 0).length} of ${M.CULTURES.length}`]] },
  samples: { text: "同一培養液的 20 個樣本的抗性菌落（假設）：只有取樣雜訊。", facts: () => [['mean', `${M.mean(M.SAMPLES)}`], ['variance', M.variance(M.SAMPLES).toFixed(1)]] },
  control: { text: "對照培養皿：沒有添加化學物質的 his⁻ Salmonella。每個菌落都是自發的回復突變株。", facts: () => [['colonies', `${M.AMES.control}`]] },
  testPlate: { text: "加入試驗化學物質與肝臟萃取物的培養皿。", facts: () => [['colonies', `${M.AMES.test}`], ["是對照組的幾倍", M.FOLD.toFixed(2)]] },
  dnaRepair: { text: "正在修復的 DNA：受損的股在上，完整的模板在下。", facts: s => [['stage', M.NER_STAGES[M.nerStage(s.c)][1]]] },
  dimer: { text: "兩個相鄰的胸腺嘧啶被紫外線連成環丁烷二聚體。它使螺旋彎曲並阻擋複製。", facts: () => [["製造者:", "紫外線"]] },
  excised: { text: "二聚體周圍被切出並由解旋酶移走的片段。", facts: () => [['length', `${M.NER.cut[1] - M.NER.cut[0]} 個核苷酸（E. coli）`]] },
  patch: { text: "DNA 聚合酶 I 以完整的股為模板合成的新 DNA（紅色），再由連接酶封合。", facts: s => [['stage', M.NER_STAGES[M.nerStage(s.c)][1]]] },
  segments: { text: "染色體的片段 A 到 G，著絲粒（墨色）位於 D 與 E 之間。", facts: s => [['arrangement', M.MODES[M.rearrAt(s.c)].name]] },
  moved: { text: "重排所改變的片段：加倍、轉向，或緊鄰缺口。", facts: s => { const m = M.MODES[M.rearrAt(s.c)]; return [['order', m.order.replace('|', '•')], ["包含著絲粒", M.pericentric(m.order) ? 'yes' : 'no']]; } },
  karyotype: { text: "細胞的染色體依種類排列：三種，以及每種的拷貝數。", facts: s => { const k = M.karyoAt(s.c); return [['karyotype', `${M.KARYO[k].name}, ${M.KARYO[k].label}`], ['chromosomes', `${M.count(k)}`]]; } },
  extra: { text: "三體性多出的染色體：2 號染色體有三份拷貝，來自不分離。", facts: () => [["人類的例子", `21 三體性，${M.HUMAN.trisomy21} 條染色體`]] },
};
