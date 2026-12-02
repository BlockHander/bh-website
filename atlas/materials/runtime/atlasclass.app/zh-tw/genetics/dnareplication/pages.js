// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(n - 1)} × 10<sup>${e}</sup>`; };
const pct = x => `${Math.round(x * 100)}%`;
const CG = M.chargaff(30);

export const PAGES = [
  {
    kicker: "第 3 章", title: "DNA 與其複製", sub: "複製雙股螺旋",
    body: `
      <p class="lede">基因是一段 DNA,而 DNA 以四種鹼基的排列順序攜帶資訊。它的結構一眼就能說明這些資訊如何被複製。</p>
      <p>本章先從證明基因由 DNA 構成的實驗開始,接著是雙股螺旋、證明它如何被複製的實驗、複製叉上的分子機器、這項工作的規模,以及染色體末端的特殊問題。</p>`,
    cam: { target: [ST.helix, 0, 0], az: -14, el: 10, dist: 22 }, lit: 'pairs', look: {}, scene: 'helix',
    fig: "雙螺旋",
  },
  {
    kicker: '3.1', title: "遺傳物質", sub: "蛋白質還是 DNA?",
    body: `
      <p class="lede">染色體由 DNA 和蛋白質組成。到了 1940 年代,多數生物學家押寶在蛋白質上:二十種胺基酸似乎比四種鹼基更豐富。</p>
      <table class="data">
        <tr><th>年份</th><th>人物</th><th>發現</th></tr>
        ${M.HISTORY.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}
      </table>
      <p><b>格里菲斯</b>把肺炎雙球菌注射到小鼠體內。活的光滑型(S)細菌會殺死小鼠;活的粗糙型(R)細菌或加熱殺死的 S 菌不會;但加熱殺死的 S 菌與活的 R 菌混合就會,而且死鼠體內又出現了活的 S 菌。死細胞中的某種東西使 R 菌株發生了可遺傳的<b>轉型</b>。</p>
      <p><b>艾弗里、麥克勞德與麥卡蒂</b>純化了轉型因子,並一次破壞一類分子。破壞蛋白質或 RNA 的酶不影響它的活性;DNase 則使它失去活性。</p>
      <p><b>赫爾希與蔡斯</b>(見圖)以兩種方式標記 T2 噬菌體。用 <sup>35</sup>S 培養的噬菌體,其蛋白質被標記(DNA 不含硫);用 <sup>32</sup>P 培養的噬菌體,其 DNA 被標記(多數蛋白質不含磷)。噬菌體感染細菌後,用廚房用的攪拌機把外殼剪下來。<sup>35</sup>S 大多留在液體中,與空的外殼在一起;<sup>32</sup>P 則進入細胞,隨後出現新的噬菌體。進入細胞並指揮新噬菌體產生的,是 DNA。</p>`,
    cam: { target: [ST.phage, -0.2, 0], az: 0, el: 3, dist: 22 }, lit: 'phageDNA', look: {}, scene: 'phage',
    fig: "DNA 進去,外殼留在外面",
  },
  {
    kicker: '3.2', title: "雙螺旋", sub: "華生、克里克、富蘭克林與威爾金斯",
    body: `
      <p class="lede">1953 年,詹姆斯·華生與法蘭西斯·克里克提出了這個結構,依據的是羅莎琳·富蘭克林與莫里斯·威爾金斯的 X 光照片,以及歐文·查加夫的鹼基計數。</p>
      <p>每一條股都是一條核苷酸鏈:一個去氧核糖、一個磷酸,以及四種鹼基之一,即嘌呤類的腺嘌呤(A)和鳥糞嘌呤(G),與嘧啶類的胸腺嘧啶(T)和胞嘧啶(C)。磷酸二酯鍵把一個糖的 3′ 碳連到下一個糖的 5′ 碳,所以一條股有方向,從 5′ 到 3′。</p>
      <p>兩條股彼此纏繞,方向<b>反向平行</b>,鹼基在內側。A 與 T 以兩個氫鍵配對,G 與 C 以三個氫鍵配對:嘌呤永遠對著嘧啶,所以螺旋的寬度固定為 ${M.HELIX.diameter} nm。B-DNA 每一圈約有 ${M.HELIX.turn} 個鹼基對,相距 ${M.HELIX.rise} nm,每圈 ${f(M.PITCH)} nm。</p>
      <p>配對說明了<b>查加夫法則</b>:在雙股 DNA 中,A = T,G = C。如果一個基因體有 ${CG.A}% 是 A,那麼 T 是 ${CG.T}%,G 是 ${CG.G}%,C 是 ${CG.C}%。(單股的病毒不必遵守。)</p>
      <p>圖中的這條股 5′-${M.HELIX.seq}-3′,G + C 占 ${pct(M.gc(M.HELIX.seq))},與配對股之間以 ${M.hbonds(M.HELIX.seq)} 個氫鍵相連。G + C 越多,氫鍵越多,分開兩股所需的溫度也越高。</p>
      <p>人類細胞每一套基因體有 ${sci(M.HUMAN_BP)} 個鹼基對,每個 ${M.HELIX.rise} nm,拉直約 ${f(M.HUMAN_M, 1)} m。細胞有兩套,約 2 m,被塞進只有幾微米寬的細胞核裡。</p>
      <p>華生與克里克以一句著名的輕描淡寫作結:這種配對「立刻使人聯想到遺傳物質可能的複製機制」。</p>`,
    cam: { target: [ST.helix, 0, 0], az: 0, el: 4, dist: 20 }, lit: 'backbone', look: {}, scene: 'helix',
    fig: "反向平行的股,配對的鹼基",
  },
  {
    kicker: '3.3', title: "半保留複製", sub: "梅塞爾森與史塔爾,1958 年",
    body: `
      <p class="lede">如果每一條股都是模板,那麼每個新的雙股螺旋應該保留一條舊股,並得到一條新股。馬修·梅塞爾森與富蘭克林·史塔爾用氮的同位素檢驗了這一點。</p>
      <p>他們讓大腸桿菌(<i>E. coli</i>)在 <sup>15</sup>N 中培養許多世代,使它所有的 DNA 都變重,然後轉移到 <sup>14</sup>N 中,每個世代取樣一次。在氯化銫密度梯度中離心後,DNA 會停在與它密度相符的位置:重的在 ${M.MS.rho.heavy} g/cm³,輕的在 ${M.MS.rho.light}。</p>
      <table class="data">
        <tr><th>世代</th><th>重</th><th>雜合</th><th>輕</th></tr>
        ${[0, 1, 2, 3, 4].map(n => { const s = M.semi(n); return `<tr><td>${n}</td><td>${pct(s.heavy)}</td><td>${pct(s.hybrid)}</td><td>${pct(s.light)}</td></tr>`; }).join('')}
      </table>
      <p>一個世代後,只有一條帶落在中間,位於 ${M.MS.rho.hybrid}:每個分子都是一半舊、一半新。兩個世代後,一半是雜合,一半是輕。經過 <i>n</i> ≥ 1 個世代後,雜合的比例是 2/2<sup><i>n</i></sup>,因為最初的兩條股從不會消失,也不會再彼此配對。</p>
      <p>其他的假說都不成立。<b>保留式</b>複製(舊的螺旋完整保留)在一個世代後會出現重帶與輕帶,沒有雜合帶。<b>分散式</b>複製(舊與新沿著每一條股混在一起)在每個世代都只有一條帶,每次都變輕一些,永遠不會分成兩條。第二個世代排除了它。</p>`,
    cam: { target: [ST.ms, 0, 0], az: 0, el: 3, dist: 21 }, lit: 'bands', look: {}, scene: 'ms',
    fig: "重、雜合、輕",
  },
  {
    kicker: '3.4', title: "複製叉", sub: "前導股與延遲股",
    body: `
      <p class="lede">DNA 聚合酶只能把核苷酸加到 3′ 端,所以新股是 5′ → 3′ 方向生長,而且它們無法從無到有開始一條股。複製叉的兩條股,就因為這兩條規則,以兩種不同的方式合成。</p>
      <p><b>解旋酶</b>把親代螺旋解開;單股結合蛋白讓兩條股保持分開;複製叉前方的<b>拓樸異構酶</b>切斷再接合 DNA,以釋放扭轉的張力。</p>
      <p><b>引子酶</b>合成一小段 RNA <b>引子</b>,給聚合酶一個 3′ 端。接著<b>前導股</b>在單一個引子上,朝著複製叉連續生長。</p>
      <p>另一條模板的方向相反。它的新股稱為<b>延遲股</b>,是分段合成的,每一段都在複製叉附近的新引子上開始,並朝遠離複製叉的方向延伸:這就是<b>岡崎片段</b>,在細菌中長 ${M.OKAZAKI.bacteria[0]}–${big(M.OKAZAKI.bacteria[1])} 個核苷酸,在真核生物中長 ${M.OKAZAKI.eukaryotes[0]}–${M.OKAZAKI.eukaryotes[1]} 個。</p>
      <p>在大腸桿菌(<i>E. coli</i>)中,DNA 聚合酶 III 合成兩條股,DNA 聚合酶 I 把每一段 RNA 引子換成 DNA,<b>DNA 連接酶</b>則封住片段之間的缺口。</p>
      <table class="data">
        <tr><th>酶</th><th>工作</th></tr>
        <tr><td>解旋酶</td><td>把兩條股分開</td></tr>
        <tr><td>拓樸異構酶</td><td>解除複製叉前方的過度纏繞</td></tr>
        <tr><td>引子酶</td><td>合成 RNA 引子</td></tr>
        <tr><td>DNA 聚合酶 III</td><td>以 5′ → 3′ 方向延伸引子,並進行校對</td></tr>
        <tr><td>DNA 聚合酶 I</td><td>移除引子,並以 DNA 填補空缺</td></tr>
        <tr><td>DNA 連接酶</td><td>連接岡崎片段</td></tr>
      </table>`,
    cam: { target: [ST.fork, -1.4, 0], az: 0, el: 3, dist: 29 }, lit: 'lagging', look: {}, scene: 'fork',
    fig: "連續合成與分段合成",
  },
  {
    kicker: '3.5', title: "起點與速度", sub: "一個起點,或數萬個起點",
    body: `
      <p class="lede">複製從<b>起點</b>開始,並從每個起點向兩個方向進行,所以每個起點會形成兩個複製叉。</p>
      <p>大腸桿菌(<i>E. coli</i>)的染色體是一個有 ${big(M.ECOLI.bp)} 個鹼基對的環,只有一個起點 <i>oriC</i>。兩個複製叉各以每秒約 ${big(M.ECOLI.fork)} 個核苷酸的速度,在它的對側相遇:</p>
      <div class="eq">${tex(String.raw`t = \frac{${(M.ECOLI.bp / 1e6).toFixed(2)} \times 10^{6}}{2 \times ${M.ECOLI.fork}\ \text{s}^{-1}} \approx ${Math.round(M.ECOLI_S / 60)}\ \text{min}`)}</div>
      <p>然而在營養豐富的培養基中,大腸桿菌(<i>E. coli</i>)大約每 20 分鐘分裂一次。它的辦法是在上一輪還沒結束之前,就在 <i>oriC</i> 開始新的一輪。</p>
      <p>人類二倍體細胞約有 ${sci(M.HUMAN.bp)} 個鹼基對,它的複製叉比較慢,最快約每秒 ${M.HUMAN.fork} 個核苷酸。如果只從單一個起點開始,複製需要</p>
      <div class="eq">${tex(String.raw`\frac{${(M.HUMAN.bp / 1e9).toFixed(1)} \times 10^{9}}{2 \times ${M.HUMAN.fork}\ \text{s}^{-1}} = ${(M.HUMAN_ONE / 1e7).toFixed(1)} \times 10^{7}\ \text{s}`)}</div>
      <p>也就是約 ${f(M.HUMAN_ONE / 3.156e7, 1)} 年。</p>
      <p>S 期約 8 小時。即使每個起點同時啟動,也需要超過 ${big(Math.ceil(M.HUMAN_MIN_ORIGINS / 50) * 50)} 個起點;人類細胞有數萬個。它們的複製泡逐漸長大並合併,如圖所示。</p>`,
    cam: { target: [ST.ori, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'linear', look: {}, scene: 'ori',
    fig: "一個起點的環,與許多起點的線",
  },
  {
    kicker: '3.6', title: "端粒", sub: "末端複製問題",
    body: `
      <p class="lede">在線狀染色體的最末端,延遲股的最後一個引子後面沒有 DNA,無從被取代。每一輪複製,新股都會比模板短一點點。</p>
      <p>染色體的末端有<b>端粒</b>保護:由短重複序列的數千個複本組成,人類是 5′-${M.TELO.repeat}-3′,長約 ${M.TELO.kb[0]}–${M.TELO.kb[1]} kb,末端有 3′ 突出端。端粒是緩衝區:縮短的是它們而不是基因,與它們結合的蛋白質也避免末端被誤認為斷裂的染色體。</p>
      <p><b>端粒酶</b>由伊莉莎白·布萊克本與卡蘿·葛瑞德於 1984 年發現,能恢復端粒的長度。它是一種逆轉錄酶,自帶 RNA 模板,人類是 3′-${M.TELO.template}-5′。它讓模板與突出端配對,在 3′ 端加上一個重複序列,然後向前滑動並重複。接著引子酶和聚合酶就能填補另一條股。</p>
      <p>生殖細胞和幹細胞的端粒酶保持活性;多數體細胞則沒有,它們的端粒隨著每次分裂而縮短。培養中的人類細胞在大約 ${M.TELO.hayflick[0]}–${M.TELO.hayflick[1]} 次分裂後就停止分裂(海佛烈克極限)。約 85–90% 的癌症會重新開啟端粒酶,這是腫瘤逃脫該極限的方法之一。</p>`,
    cam: { target: [ST.telo, 0.3, 0], az: 0, el: 3, dist: 22 }, lit: 'telomerase', look: {}, scene: 'telo',
    fig: "端粒酶加上 TTAGGG",
  },
];

export const PLATES = {
  backbone: { text: "兩條糖–磷酸骨架方向相反:一條由左至右為 5′→3′,另一條為 3′→5′。", facts: () => [["鹼基對 / 每圈", `${M.HELIX.turn}`], ['rise', `每個鹼基對 ${M.HELIX.rise} nm`], ['diameter', `${M.HELIX.diameter} nm`]] },
  pairs: { text: "鹼基對:A(紅)配 T(藍),G(墨色)配 C(灰)。嘌呤永遠對著嘧啶。", facts: () => [["G + C", pct(M.gc(M.HELIX.seq))], ["氫鍵", `${M.hbonds(M.HELIX.seq)}`], ["A–T、G–C", "2 個與 3 個氫鍵"]] },
  bacterium: { text: "一個大腸桿菌細胞正遭到 T2 噬菌體攻擊。", facts: () => [["感染後在細胞內", '³²P'], ["攪拌後在細胞外", "大部分 ³⁵S"]] },
  coat: { text: "噬菌體的蛋白質外殼,在其中一個實驗中以 ³⁵S 標記。它們注入 DNA 後留在外面;攪拌機把它們打下來。", facts: () => [["標記物:", "³⁵S(存在於甲硫胺酸、半胱胺酸的硫)"]] },
  phageDNA: { text: "噬菌體 DNA,在另一個實驗中以 ³²P 標記。它進入細胞,指揮新噬菌體的合成。", facts: () => [["標記物:", "³²P(磷酸骨架)"]] },
  tube: { text: "一支裝有氯化銫的離心管。高速離心後形成密度梯度,DNA 停在與其密度相符的位置。", facts: () => Object.entries(M.MS.rho).map(([k, v]) => [k, `${v} g/cm³`]) },
  bands: { text: "DNA 條帶,以及每一條帶所含的雙股:¹⁵N 的股為藍色,¹⁴N 的股為紅色。條帶的粗細代表 DNA 所占的比例。", facts: s => { const n = M.genAt(s.c), r = M.semi(n); return [['generation', `${n}`], ['heavy', pct(r.heavy)], ['hybrid', pct(r.hybrid)], ['light', pct(r.light)]]; } },
  templates: { text: "兩條親代股,在複製叉處被解開。每一條都會被複製;它們的 3′ 端和 5′ 端指向相反的方向。", facts: () => [["新股生長", "僅限 5′ → 3′"]] },
  leading: { text: "前導股,從單一個引子開始,朝著複製叉連續合成。", facts: s => [['made', `${Math.round(100 * (M.leadTip(M.phase(s.c, M.FORK.run)) - M.FORK.left) / (M.FORK.knee - 0.2 - M.FORK.left))}%`]] },
  lagging: { text: "延遲股,朝遠離複製叉的方向以岡崎片段合成,每一段各有自己的引子,之後由連接酶接合。", facts: () => [['bacteria', `${M.OKAZAKI.bacteria.join('–')} nt`], ['eukaryotes', `${M.OKAZAKI.eukaryotes.join('–')} nt`]] },
  primers: { text: "RNA 引子(藍色),由引子酶合成的幾個 RNA 核苷酸。DNA 聚合酶 I 之後會把它們換成 DNA。", facts: () => [["製造者:", 'primase'], ["移除者:", "DNA 聚合酶 I"]] },
  enzymes: { text: "解旋酶(複製叉上的環)、拓樸異構酶(在它前方),以及連接酶(封住片段的深色點)。", facts: () => [['helicase', 'unwinds'], ['topoisomerase', "解除扭轉"], ['ligase', "封住缺口"]] },
  circle: { text: "細菌的染色體:一個環,一個起點。兩個複製叉繞著環前進,在終止區相遇。", facts: () => [["大腸桿菌", `${big(M.ECOLI.bp)} bp`], ['time', `≈ ${Math.round(M.ECOLI_S / 60)} 分鐘`]] },
  linear: { text: "一段真核生物的染色體,有四個起點在不同時間啟動。它們的複製泡逐漸長大並合併。", facts: () => [["一個起點,人類", `≈ ${f(M.HUMAN_ONE / 3.156e7, 1)} 年`], ["所需起點數", `> ${big(Math.ceil(M.HUMAN_MIN_ORIGINS / 50) * 50)}`]] },
  chromEnd: { text: "染色體末端:3′ 端的那條股向外突出,而另一條股在最後一個引子被移除後,就無法完成。", facts: () => [["人類重複序列", `5′-${M.TELO.repeat}-3′`], ['length', `${M.TELO.kb.join('–')} kb`]] },
  telomerase: { text: "端粒酶:一個蛋白質(逆轉錄酶)加上一段 RNA。RNA 與突出端配對,並作為新重複序列的模板。", facts: () => [["RNA 模板", `3′-${M.TELO.template}-5′`]] },
  newRepeats: { text: "端粒酶已加上的重複序列,一次一個核苷酸,TTAGGG 一遍又一遍。", facts: s => [["已加上的重複序列", `${Math.floor(M.teloAdded(M.phase(s.c, M.TELO.run)))}`]] },
};
