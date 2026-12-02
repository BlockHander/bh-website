// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const num = x => +x.toFixed(4);
const pct = x => `${Math.round(x * 100)}%`;
const { R, TK } = M;

export const PAGES = [
  {
    kicker: "第2章", title: "細胞結構與功能", sub: "區室與膜",
    body: `
      <p class="lede">所有生物都由細胞構成,而每個細胞都是一個裝著水和化學物質的袋子,由細胞膜與外界隔開。</p>
      <p>圖中是一個剖開的動物細胞。<b>細胞膜</b>內是<b>細胞質</b>,而在像這樣的真核細胞中,還有<b>胞器</b>:各自有膜包圍的區室,每個都有自己的工作。</p>
      <p>藍色的囊泡把新合成的蛋白質從內質網運到高基氏體,再運到細胞膜,蛋白質在那裡離開細胞。</p>
      <p>本章會說明各種胞器及其功能,解釋為什麼細胞都很小,接著探討細胞膜:它由什麼組成、什麼東西以什麼方式穿過它、水如何移動,以及胞器本身從何而來。</p>`,
    cam: { target: [ST.cell + 0.2, 0, 0], az: 20, el: 14, dist: 36 }, lit: 'vesicles', look: {}, scene: 'cell',
    fig: "動物細胞剖面圖",
  },
  {
    kicker: '2.1', title: "細胞的各個部分", sub: "核糖體與內膜系統",
    body: `
      <p class="lede">胞器分擔真核細胞的工作。原核生物(細菌與古菌)沒有細胞核,也沒有膜包被的胞器,但每個細胞都有細胞膜、細胞質、DNA 和核糖體。</p>
      <p><b>核糖體</b>負責合成蛋白質。每個核糖體由 rRNA 和蛋白質組成,沒有膜。所有生命形式都有核糖體,這是共同祖先的徵象。<b>游離核糖體</b>合成供細胞質基質使用的蛋白質;附著在內質網上的核糖體,則合成供膜、胞器和輸出用的蛋白質。</p>
      <p><b>內膜系統</b>是一組由囊泡連結的膜:核膜、內質網、高基氏體、溶酶體、液泡和細胞膜。</p>
      <table class="data">
        <tr><th>胞器</th><th>功能</th></tr>
        <tr><td>細胞核</td><td>容納 DNA;具雙層膜,即核膜</td></tr>
        <tr><td>粗糙內質網</td><td>附有核糖體的膜:蛋白質合成、摺疊、運輸</td></tr>
        <tr><td>平滑內質網</td><td>沒有核糖體:脂質合成、解毒</td></tr>
        <tr><td>高基氏體</td><td>對蛋白質進行化學修飾(例如加上醣類),並加以分類與包裝</td></tr>
      </table>
      <p>因此,要輸出的蛋白質會依序經過 ${M.ROUTE.join(' → ')},並以囊泡在各者之間運送。</p>
      <table class="data">
        <tr><th></th><th>典型大小</th><th></th></tr>
        ${M.SIZES.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.cell + 0.5, 0.2, 0], az: 24, el: 12, dist: 27 }, lit: 'golgi', look: {}, scene: 'cell',
    fig: "內膜系統的運輸路徑",
  },
  {
    kicker: '2.1', title: "粒線體、葉綠體、溶酶體與液泡", sub: "能量、儲存與回收",
    body: `
      <p class="lede">植物細胞具有動物細胞的所有胞器(溶酶體大多除外),另外還有葉綠體、大型中央液泡和細胞壁。</p>
      <p><b>粒線體</b>有雙層膜:平滑的外膜和摺疊的內膜,內膜的摺疊稱為<b>嵴</b>。它們透過細胞呼吸製造細胞所需的大部分 ATP(第 3 章)。</p>
      <p><b>葉綠體</b>存在於植物和藻類中,同樣有雙層膜。內部有成疊的膜囊,即<b>類囊體</b>,浸在稱為<b>基質</b>的液體中。它們在光合作用中捕捉光能。</p>
      <p><b>溶酶體</b>是充滿水解酶的膜囊。它們消化細胞攝入的物質、回收損壞的部分,並參與<b>細胞凋亡</b>,也就是程序性細胞死亡。</p>
      <p><b>液泡</b>儲存並釋放水、離子、大分子和廢物。</p>
      <table class="data">
        <tr><th></th><th>植物細胞</th><th>動物細胞</th></tr>
        <tr><td>數量</td><td>通常一個,位於中央</td><td>數個,較小</td></tr>
        <tr><td>大小</td><td>大:常佔細胞的大部分</td><td>小</td></tr>
        <tr><td>主要功能</td><td>儲水:水壓使細胞保持挺立(膨壓)</td><td>儲存、運輸、消化</td></tr>
      </table>
      <p>圖中液泡佔細胞的 ${pct(M.VAC_SHARE)},葉綠體和粒線體則隨著流動的細胞質繞著它轉動:這就是<b>細胞質流動</b>。</p>`,
    cam: { target: [ST.plant, 0, 0], az: 14, el: 12, dist: 31 }, lit: 'vacuole', look: {}, scene: 'plant',
    fig: "植物細胞",
  },
  {
    kicker: '2.2', title: "為什麼細胞很小", sub: "表面積與體積比",
    body: `
      <p class="lede">細胞透過表面交換食物、氧、廢物和熱,但它對這些的需求隨體積增加。細胞變大時,體積增加得比表面積快。</p>
      <p>對邊長為 <i>s</i> 的立方體:</p>
      <div class="eq">${tex(String.raw`\frac{SA}{V} = \frac{6s^2}{s^3} = \frac{6}{s}`)}</div>
      <table class="data">
        <tr><th>邊長 (µm)</th>${M.SIZE.sides.map(s => `<td>${s}</td>`).join('')}</tr>
        <tr><th>表面積 (µm²)</th>${M.SIZE.sides.map(s => `<td>${M.sa(s)}</td>`).join('')}</tr>
        <tr><th>體積 (µm³)</th>${M.SIZE.sides.map(s => `<td>${M.vol(s)}</td>`).join('')}</tr>
        <tr><th>表面積與體積比 (µm⁻¹)</th>${M.SIZE.sides.map(s => `<td>${num(M.ratio(s))}</td>`).join('')}</tr>
      </table>
      <p>邊長加倍,表面積變為 4 倍,體積卻變為 8 倍,所以比值減半。</p>
      <p><b>球體。</b>${tex.inline(String.raw`SA/V = 4\pi r^2 / \tfrac43\pi r^3 = 3/r`)}。半徑為 ${M.SPH.r1} µm 的細胞,其表面積與體積比為 ${num(M.sphRatio(M.SPH.r1))} µm⁻¹;半徑為 ${M.SPH.r2} µm 時為 ${num(M.sphRatio(M.SPH.r2))} µm⁻¹,每單位體積的表面積只剩一半。</p>
      <p>把邊長為 ${M.SPLIT.big} 的立方體切成 ${M.SPLIT_N} 個邊長為 ${M.SPLIT.small} 的立方體:體積不變,表面積卻變為 ${M.SPLIT_GAIN} 倍。細胞會藉由分裂、變扁或摺疊細胞膜(微絨毛、根毛)來維持高比值;大型生物則發展出肺泡和絨毛等交換表面。</p>
      <p>這個比值也決定散熱。小型動物每克的表面積較大,散熱較快,因此每克的代謝率比大型動物高。</p>`,
    cam: { target: [ST.size - 0.8, 0.4, 0], az: -6, el: 8, dist: 31 }, lit: 'ratio', look: {}, scene: 'size',
    fig: "表面積與體積的比較",
  },
  {
    kicker: '2.3', title: "流動鑲嵌模型", sub: "脂質薄層中漂浮著蛋白質",
    body: `      <p class="lede">質膜是含有鑲嵌蛋白質的<b>磷脂雙層</b>,外側表面連有醣類。</p>
      <p>磷脂質具有<b>雙親性</b>:一個親水性的磷酸頭部,和兩條疏水性的脂肪酸尾部。在水中,它們形成兩層,頭部朝外面向兩側的水,尾部藏在中間。</p>
      <p>膜蛋白也遵循同樣的規則。<b>嵌入蛋白</b>貫穿雙層:它們的非極性(疏水性)胺基酸朝向脂質尾部,極性與帶電(親水性)的胺基酸則朝向水。<b>周邊蛋白</b>則鬆散地附著在膜的表面。</p>
      <p>膜具有<b>流動性</b>:脂質和大多數蛋白質會在膜面上側向漂移,如圖所示。脂質從一層翻轉到另一層則很少見。散布在脂質中的蛋白質構成了<b>鑲嵌</b>。</p>
      <p><b>膽固醇</b>存在於脊椎動物細胞的脂質之中,可調節流動性:溫度高時使膜穩定,溫度低時避免膜緊密堆疊而變得僵硬。</p>
      <p><b>醣蛋白</b>與<b>醣脂</b>在外側表面帶有短的醣鏈,用於細胞辨識。</p>`,
    cam: { target: [ST.fluid, 0, 0], az: 18, el: 30, dist: 30 }, lit: 'proteins', look: {}, scene: 'fluid',
    fig: "流動鑲嵌模型",
  },
  {
    kicker: '2.4', title: "選擇透過性", sub: "由疏水性核心決定",
    body: `      <p class="lede">膜讓某些物質通過,而不讓其他物質通過。這道屏障就是雙層中間的疏水區。</p>
      <table class="data">
        <tr><th>分子</th><th>種類</th><th>能否穿過雙層</th></tr>
        ${M.PERM.map(p => `<tr><td>${p.name}</td><td>${p.kind}</td><td>${p.crosses}</td></tr>`).join('')}
      </table>
      <p>小型非極性分子(O<sub>2</sub>、CO<sub>2</sub>、N<sub>2</sub>)會溶入尾部,直接穿過。水分子夠小,可以少量滲過,但大部分是經由蛋白質通道通過。大型極性分子和離子被水層包圍,無法進入非極性的核心:它們需要<b>運輸蛋白</b>。</p>
      <p>因此,細胞藉由嵌入膜中的蛋白質種類來控制什麼能通過,並使內部與外部保持不同。</p>
      <p><b>細胞壁。</b>植物、真菌和大多數原核生物在質膜外有一層壁:植物是纖維素,真菌是幾丁質,細菌是肽聚糖。它提供形狀與支持,對某些物質構成另一道屏障,並抵抗水分進入產生的壓力,使細胞不會脹破(滲透溶解)。</p>`,
    cam: { target: [ST.perm, 0.3, 0], az: 0, el: 6, dist: 31 }, lit: 'nonpolar', look: {}, scene: 'perm',
    fig: "什麼能穿過純脂雙層",
  },
  {
    kicker: '2.5', title: "物質穿越細胞膜", sub: "被動運輸、主動運輸與大量運輸",
    body: `      <p class="lede">物質穿過膜,要麼順著濃度梯度,不需代價;要麼逆著濃度梯度,需要付出代價。</p>
      <p><b>被動運輸</b>是分子從高濃度淨移動到低濃度,不需要輸入代謝能量。分子兩個方向都會穿過(紅色,左),但從較擁擠的一側穿過的較多,所以淨流動順著梯度,直到濃度相等。經由雙層的擴散,以及經由蛋白質的促進擴散(2.6),都是被動運輸。</p>
      <p><b>主動運輸</b>把分子從低濃度移到高濃度。它需要直接輸入能量,通常來自 ATP,還需要一種運輸蛋白:幫浦(藍色,中央)。鈉鉀幫浦(2.8)是必須掌握的例子。</p>
      <p>選擇性通透加上主動運輸,細胞才能在膜兩側建立並維持<b>濃度梯度</b>。</p>
      <p>大分子和顆粒以囊泡成批運送,同樣需要能量。<b>胞吐作用</b>中,囊泡與質膜融合,將內容物釋放到細胞外:細胞就是這樣分泌激素等蛋白質。<b>胞吞作用</b>中,膜向內摺入包住物質,再以囊泡形式縊斷:有<b>吞噬作用</b>(顆粒、整個細胞)、<b>胞飲作用</b>(液體)、<b>受體媒介胞吞作用</b>(與受體結合的特定分子)。</p>`,
    cam: { target: [ST.trans + 0.3, 0, 0], az: 0, el: 6, dist: 41 }, lit: 'diffuse', look: {}, scene: 'trans',
    fig: "順濃度梯度、逆濃度梯度與大量運輸",
  },
  {
    kicker: '2.6', title: "協助擴散", sub: "順梯度,經由蛋白質",
    body: `      <p class="lede">離子和大型極性分子需要膜蛋白才能穿過。當它們順著梯度經由膜蛋白移動時,稱為<b>促進擴散</b>:屬於被動運輸,不消耗 ATP。</p>
      <p><b>通道蛋白</b>形成孔道。帶電離子,包括 Na<sup>+</sup> 和 K<sup>+</sup>,需要通道才能穿過。許多通道只讓一種離子通過:圖中的 K<sup>+</sup> 通道讓 K<sup>+</sup>(藍色)順著梯度流出,但不讓 Na<sup>+</sup>(紅色)通過。許多通道具有<b>閘門</b>,只在收到訊號時才開啟。</p>
      <p><b>水通道蛋白</b>是供水通過的通道。大量的水以滲透作用,排成單列穿過它們進出膜。</p>
      <p><b>載體蛋白</b>在一側與葡萄糖等分子結合,改變形狀,再在另一側釋放。以這種方式順著梯度移動仍屬於被動運輸。</p>
      <p>由於離子帶有電荷,它們經由通道的移動可能使膜的一側比另一側更帶正電:膜因而<b>極化</b>。</p>`,
    cam: { target: [ST.facil, 0.1, 0], az: 0, el: 7, dist: 30 }, lit: 'channel', look: {}, scene: 'facil',
    fig: "K⁺ 通道與水通道蛋白",
  },
  {
    kicker: '2.7', title: "張力與水勢", sub: "水往哪個方向移動",
    body: `      <p class="lede"><b>滲透</b>是水穿過選擇性通透膜的擴散。水會移向溶質較多的一側。</p>
      <p>與細胞相比,溶液可以是<b>低張</b>(溶質較少:水移入)、<b>等張</b>(相等:無淨移動)或<b>高張</b>(溶質較多:水移出)。圖中,外液的濃度在 ${M.TON.lo} M 到 ${M.TON.hi} M 之間變化,而細胞的濃度為 ${M.TON.C0} M。</p>
      <p><b>水勢</b> Ψ 將這件事化為數值。水從較高的 Ψ 移向較低的 Ψ。</p>
      <div class="eq">${tex(String.raw`\Psi = \Psi_s + \Psi_p, \qquad \Psi_s = -iCRT`)}</div>
      <p><i>i</i> 是離子化常數(蔗糖為 1,NaCl 為 2),<i>C</i> 是莫耳濃度,<i>R</i> = ${R} L·bar/(mol·K),<i>T</i> 以克耳文為單位。開放燒杯中的純水 Ψ = 0;溶質使 Ψ<sub>s</sub> 變為負值;壓力 Ψ<sub>p</sub> 使 Ψ 升高。</p>
      <p><b>例題。</b>一個 ${M.BATH.C} M 的蔗糖溶液,暴露於空氣中,溫度為 ${TK - 273} °C:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\Psi_s &= -(${M.BATH.i})(${M.BATH.C})(${R})(${TK}) \\ &= ${t(M.BATH_PSI)}\ \text{bar} = \Psi\end{aligned}`)}</div>
      <p>一個植物細胞的 Ψ<sub>s</sub> = ${f(M.PCELL.psiS, 1)} bar,Ψ<sub>p</sub> = +${f(M.PCELL.psiP, 1)} bar,則 Ψ = ${f(M.PCELL_PSI, 1)} bar。把它放入這個溶液中,它會失去水:${f(M.PCELL_PSI, 1)} 高於 ${f(M.BATH_PSI)}。</p>
      <p>動物細胞沒有細胞壁:在低張溶液中會膨脹,甚至脹破;在高張溶液中會萎縮。植物細胞在低張溶液中,會使細胞膜壓向細胞壁而變得<b>膨脹</b>(脹大飽滿),這是它健康的狀態;在高張溶液中,細胞質會脫離細胞壁:稱為<b>質壁分離</b>。</p>
      <p><b>滲透調節</b>使水與溶質保持平衡:淡水原生生物以伸縮泡把水排出;動物則調節血液中的溶質。</p>`,
    cam: { target: [ST.tonic, 0.2, 0], az: 8, el: 12, dist: 33 }, lit: 'acell', look: {}, scene: 'tonic',
    fig: "細胞處於變化的溶液中",
  },
  {
    kicker: '2.8', title: "鈉鉀幫浦", sub: "主動運輸,每次消耗一個 ATP",
    body: `      <p class="lede">Na<sup>+</sup>/K<sup>+</sup> ATP 酶每使用一個 ATP,就把 ${M.PUMP.na} 個 Na<sup>+</sup> 移出細胞,並把 ${M.PUMP.k} 個 K<sup>+</sup> 移入細胞,兩者都是逆著梯度。</p>
      <table class="data">
        <tr><th>步驟</th><th></th></tr>
        ${M.PUMP_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>能量儲存在幫浦的形狀中:ATP 把最後一個磷酸基轉移給幫浦,使幫浦改變形狀並向外開口;磷酸基離開後,它再變回原來的形狀。</p>
      <table class="data">
        <tr><th>典型值</th><th>細胞外</th><th>細胞內</th></tr>
        <tr><td>Na<sup>+</sup> (mM)</td><td>${M.PUMP.naOut}</td><td>${M.PUMP.naIn}</td></tr>
        <tr><td>K<sup>+</sup> (mM)</td><td>${M.PUMP.kOut}</td><td>${M.PUMP.kIn}</td></tr>
      </table>
      <p>每個循環使移出的正電荷比移入的多 ${M.NET_CHARGE}。加上 K<sup>+</sup> 經由通道漏出,細胞內部因而保持負電:這就是<b>膜電位</b>,在靜止的神經元中約為 ${M.PUMP.rest} mV。</p>
      <p>沒有 ATP,幫浦就會停止,梯度會因擴散而逐漸消失。</p>`,
    cam: { target: [ST.pump, 0, 0], az: 0, el: 6, dist: 26 }, lit: 'pump', look: {}, scene: 'pump',
    fig: "Na⁺/K⁺ 幫浦",
  },
  {
    kicker: '2.9', title: "區室", sub: "膜使反應彼此分隔",
    body: `      <p class="lede">內膜把真核細胞分隔成許多區室,每個區室都有自己的條件和酵素。</p>
      <p><b>減少相互競爭的反應。</b>溶體把會消化整個細胞的水解酶隔在膜內,其 pH 為 ${M.LYSO.pH},而細胞質液為 ${M.LYSO.cyto}。這相當於 H<sup>+</sup> 濃度的 ${tex.inline(String.raw`10^{${M.LYSO.cyto} - ${M.LYSO.pH}} \approx ${Math.round(M.H_RATIO)}`)} 倍。這些酵素在酸性 pH 下作用最佳,所以即使有些漏到細胞質液中,也不會造成太大傷害。</p>
      <p><b>更多表面積。</b>許多反應在膜上進行,所以膜的面積會限制反應。粒線體的內膜摺疊成嵴;圖中這些摺疊使它的面積是光滑外膜的 ${f(M.FOLD_GAIN, 1)} 倍。葉綠體也以同樣的方式堆疊類囊體。</p>
      <p>兩層膜也形成兩個空間:粒線體有<b>膜間腔</b>和內部的<b>基質</b>,第 3 章會用到它們之間的差異。</p>`,
    cam: { target: [ST.comp, 0.1, 0], az: 10, el: 10, dist: 26 }, lit: 'cristae', look: {}, scene: 'comp',
    fig: "皺褶與區室",
  },
  {
    kicker: '2.10', title: "胞器的由來", sub: "內共生",
    body: `      <p class="lede">粒線體與葉綠體原本是自由生活的原核生物,被祖先宿主細胞吞入並保留下來:這就是<b>內共生</b>。</p>
      <p>圖中,宿主細胞吞入一個需氧細菌。它沒有被消化,而是在宿主提供的膜內繼續生存並分裂。它的後代就是粒線體。後來,在通往植物與藻類的演化支系中,一個已經有粒線體的細胞又吞入一個行光合作用的細菌(藍綠菌):那就是葉綠體的祖先。</p>
      <table class="data">
        <tr><th>證據</th><th>粒線體與葉綠體</th></tr>
        <tr><td>膜</td><td>兩層:內膜來自細菌,外膜來自宿主</td></tr>
        <tr><td>DNA</td><td>自己的,環狀,像細菌的一樣</td></tr>
        <tr><td>核糖體</td><td>自己的,與細菌的核糖體相似</td></tr>
        <tr><td>繁殖</td><td>像細菌一樣以分裂方式增殖,與細胞本身的分裂無關</td></tr>
        <tr><td>大小</td><td>與細菌差不多</td></tr>
      </table>
      <p>原核生物沒有內部具膜的胞器,但內部有些區域具有特殊的結構與功能,例如存放 DNA 的類核。真核細胞則把 DNA 放在細胞核中,把各種反應放在具膜的胞器內進行。</p>`,
    cam: { target: [ST.endo + 0.6, 0.1, 0], az: 30, el: 16, dist: 30 }, lit: 'bact', look: {}, scene: 'endo',
    fig: "內共生學說",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const stageName = u => M.ROUTE[M.vesStage(u)];
export const PLATES = {
  membrane: { text: "細胞膜:含有蛋白質的磷脂雙層,包圍著細胞質。它決定什麼可以進出細胞。", facts: () => [["組成", "磷脂質、蛋白質、膽固醇、醣類"], ['in', "每個細胞"]] },
  nucleus: { text: "細胞核裝有細胞的 DNA。核膜是有孔的雙層膜;深色的核仁是組裝核糖體的地方。", facts: () => [['membranes', '2'], ["原核生物中", "無:DNA 位於類核區"]] },
  rer: { text: "粗糙內質網:與核膜相連的膜片,表面佈滿核糖體。在這裡製造的蛋白質進入內質網,經摺疊後由囊泡送出。", facts: () => [['ribosomes', 'bound'], ['makes', "分泌蛋白與膜蛋白"]] },
  ser: { text: "平滑內質網:沒有核糖體的管狀結構。它合成脂質,並分解藥物與毒物。", facts: () => [['ribosomes', 'none']] },
  golgi: { text: "高基氏體:一疊扁平的囊。來自內質網的囊泡抵達順面;蛋白質在通過時被修飾,再從反面以新的囊泡離開。", facts: s => [["囊泡 1", stageName(M.vesU(s.c, 0))], ["囊泡 2", stageName(M.vesU(s.c, 1))], ["囊泡 3", stageName(M.vesU(s.c, 2))]] },
  vesicles: { text: "運輸囊泡從一層膜出芽,再與下一層膜融合,沿著內膜系統運送蛋白質。在細胞膜處,它們把內容物排到細胞外:胞吐作用。", facts: s => [0, 1, 2].map(k => [`vesicle ${k + 1}`, stageName(M.vesU(s.c, k))]) },
  mito: { text: "粒線體:外膜平滑,內膜摺疊。它們製造細胞所需的大部分 ATP。", facts: () => [['membranes', '2'], ["自有 DNA", "有,環狀"]] },
  lyso: { text: "溶體:含水解酵素的膜囊,能消化食物、回收老舊胞器,並參與細胞凋亡。", facts: () => [['inside', `pH ${M.LYSO.pH}`]] },
  ribo: { text: "游離核糖體,位於細胞質液中:由 rRNA 與蛋白質組成,沒有膜。它們製造留在細胞質液中的蛋白質。", facts: () => [['size', "25 nm"], ['in', "所有細胞"]] },
  wall: { text: "細胞壁,位於細胞膜之外:在植物中由纖維素構成。它賦予細胞形狀,並抵抗內部水分的壓力。", facts: () => [['plants', 'cellulose'], ['fungi', 'chitin'], ['bacteria', 'peptidoglycan']] },
  vacuole: { text: "中央液泡,外有稱為液泡膜的膜包圍。它儲存水、離子與廢物;向外推擠的水使細胞具有膨壓。", facts: () => [["佔細胞的比例(圖)", pct(M.VAC_SHARE)], ["動物細胞中", "小,數個"]] },
  pnucleus: { text: "植物細胞的細胞核,被液泡推向邊緣。", facts: () => [] },
  chloro: { text: "葉綠體:雙層膜,內有堆疊的類囊體。光合作用在此進行。它們隨著流動的細胞質繞著液泡移動。", facts: s => [["一圈", `${M.PLANT.stream} s`], ['membranes', "2(另有類囊體)"]] },
  pmito: { text: "植物細胞除了葉綠體,也有粒線體:它們同樣進行呼吸作用。", facts: () => [] },
  cube: { text: "邊長為 s 的立方體細胞。它的表面積隨 s² 增加,體積隨 s³ 增加。", facts: s => { const x = M.sizeS(s.c); return [['side', `${f(x)} µm`], ["表面積 6s²", `${f(M.sa(x), 1)} µm²`], ["體積 s³", `${f(M.vol(x), 1)} µm³`]]; } },
  ratio: { text: "立方體的 SA:V = 6/s:邊長每增加一倍,比值就減半。", facts: s => { const x = M.sizeS(s.c); return [['side', `${f(x)} µm`], ['SA:V', `${f(M.ratio(x))} µm⁻¹`]]; } },
  lipids: { text: "磷脂質:親水的頭部在兩側朝向水,疏水的尾部在中間相對。它們在自己所在的那一層中橫向漂移。", facts: () => [['heads', "親水性(磷酸)"], ['tails', "疏水性(脂肪酸)"]] },
  proteins: { text: "嵌入蛋白貫穿雙層:與尾部接觸處是疏水的胺基酸,與水接觸處是親水的胺基酸。它們在脂質中漂移。", facts: () => [['jobs', "運輸、受體、酵素、附著"]] },
  glyco: { text: "醣蛋白:帶有醣鏈的蛋白質,總是位於外側表面。細胞靠它們彼此辨識。", facts: () => [] },
  peripheral: { text: "周邊蛋白位於膜的表面,與脂質頭部或嵌入蛋白結合,不在疏水的核心中。", facts: () => [] },
  pbilayer: { text: "雙層的非極性核心就是屏障:它讓小的非極性分子通過,擋住離子與大的極性分子。", facts: () => M.PERM.map(p => [p.name.replace(/<[^>]+>/g, ''), p.crosses]) },
  nonpolar: { text: "O₂ 與 CO₂:小而非極性,能溶於脂質尾部,直接擴散通過。", facts: () => [['crosses', 'freely']] },
  water: { text: "水分子小但有極性。少量水自行穿過雙層(這裡三個中的一個);大部分則經由水通道蛋白通過。", facts: () => [['crosses', 'slowly']] },
  polar: { text: "葡萄糖大而有極性:疏水核心會將它擋回。它要藉由載體蛋白通過。", facts: () => [['crosses', "僅能藉由蛋白質"]] },
  ions: { text: "離子帶電,並被一層水殼包圍,無法進入非極性核心。它們經由通道與幫浦通過。", facts: () => [['crosses', "僅能藉由蛋白質"]] },
  diffuse: { text: "擴散:分子隨機移動,兩個方向都有穿越,但從擁擠的一側穿越的較多,因此淨移動是順著梯度。", facts: () => [["外側(如圖)", `${M.TRANS.top}`], ["內側(如圖)", `${M.TRANS.bottom}`], ['energy', 'none']] },
  active: { text: "幫浦把分子從低濃度送往高濃度,逆著梯度。它需要 ATP。", facts: () => [['outside', `${M.TRANS.pumpedTop}`], ['inside', `${M.TRANS.pumpedBottom}`], ['energy', 'ATP']] },
  exocyt: { text: "胞吐作用:囊泡與細胞膜融合,把內容物釋放到細胞外。細胞以這種方式分泌蛋白質。", facts: () => [["需要能量", 'yes']] },
  endocyt: { text: "胞吞作用:膜包住物質後凹陷,縮斷成囊泡。吞噬作用、胞飲作用與受體媒介的胞吞作用都屬於此類。", facts: () => [["需要能量", 'yes']] },
  channel: { text: "K⁺ 通道:由蛋白質構成孔道。細胞內濃度高的 K⁺ 排成單行從中流出。它具有選擇性:Na⁺ 不能通過。", facts: s => [["通過的 K⁺(自開始起)", `${M.kThrough(s.c)}`], ['energy', "無:被動"]] },
  aqua: { text: "水通道蛋白:水的通道。這裡細胞處於低張溶液中,所以水進入細胞。", facts: () => [["每一循環(如圖)", `${M.FACIL.wPer} H₂O`]] },
  kions: { text: "K⁺ 離子:內多外少。通過開啟的通道時,它們順著梯度向外移動。", facts: () => [] },
  naions: { text: "Na⁺ 離子:外多內少。這個通道不讓它們通過。", facts: () => [] },
  wfile: { text: "水分子排成單行通過水通道蛋白,從較高的水勢(外側)移向較低的水勢(內側)。", facts: () => [] },
  bath: { text: "浴液:其溶質濃度在細胞本身濃度的上下擺盪。", facts: s => { const C = M.cOut(s.c); return [['concentration', `${f(C)} M`], ["Ψ = −CRT", `${f(M.psiOut(s.c))} bar`], ["改看動物細胞", M.tonicity(C, M.cIn(s.c))]]; } },
  acell: { text: "動物細胞沒有細胞壁。浴液為低張時水進入(細胞膨脹),高張時水離開(細胞皺縮)。它的溶質量不變,所以濃度隨體積而變。", facts: s => [["細胞濃度", `${f(M.cIn(s.c))} M`], ["細胞的 Ψ", `${f(M.psiCell(s.c))} bar`], ["外液的 Ψ", `${f(M.psiOut(s.c))} bar`], ['volume', `${f(M.volFactor(s.c))} × 正常`]] },
  pcell: { text: "植物細胞。在低張浴液中,它充滿細胞壁並產生壓力(膨脹);在高張浴液中,原生質體會從細胞壁上縮回(質壁分離)。", facts: s => [["Ψp(壓力)", `${f(M.plantPsiP(s.c))} bar`], ["原生質體體積", `${f(M.plantVol(s.c))} × 飽滿`]] },
  pump: { text: "Na⁺/K⁺ 幫浦:一種蛋白質,交替朝向細胞質與細胞外開口,由來自 ATP 的磷酸化提供能量。", facts: s => [['now', M.pumpStep(s.c)], ['cycles', `${M.pumpCycles(s.c)}`]] },
  na: { text: "Na⁺:每個循環向外送出 3 個,逆著梯度(外側較多)。", facts: s => [["泵出", `${M.PUMP.na * M.pumpCycles(s.c)}`], ["外/內", `${M.PUMP.naOut} / ${M.PUMP.naIn} mM`]] },
  k: { text: "K⁺:每個循環向內送入 2 個,逆著梯度(內側較多)。", facts: s => [["泵入", `${M.PUMP.k * M.pumpCycles(s.c)}`], ["內/外", `${M.PUMP.kIn} / ${M.PUMP.kOut} mM`]] },
  atp: { text: "ATP 把最後一個磷酸交給幫浦;ADP 離開。每個循環消耗一個 ATP。", facts: s => [["消耗的 ATP", `${M.pumpCycles(s.c)}`]] },
  mitoc: { text: "剖開的粒線體:外膜、摺疊的內膜,以及基質中自己的環狀 DNA。", facts: () => [["外側面積(圖)", `${f(M.OUTER_AREA, 1)}`], ["內側面積(圖)", `${f(M.INNER_AREA, 1)}`]] },
  cristae: { text: "嵴:內膜的摺疊。製造 ATP 的酵素位於其上,所以摺疊越多,酵素就越多。", facts: () => [["皺褶(圖)", `${M.MITO.n}`], ["內側面積 ÷ 外側面積", `${f(M.FOLD_GAIN, 2)}`]] },
  lysoc: { text: "溶體:水解酵素(紅色)位於酸性的區室中,與細胞其他部分隔開。", facts: () => [["內部 pH", `${M.LYSO.pH}`], ["細胞質基質的 pH", `${M.LYSO.cyto}`], ["H⁺ 比值", `≈ ${Math.round(M.H_RATIO)}×`]] },
  cargo: { text: "食物泡與溶體融合;其中的聚合物被水解成細胞可利用的單體。", facts: () => [] },
  host: { text: "宿主:一個比細菌大的祖先細胞,以吞入的方式把細菌納入體內。", facts: () => [] },
  bact: { text: "需氧細菌:被保留,沒有被消化。它最後位於兩層膜之內,一層是自己的,一層來自宿主,並保有自己的 DNA 與分裂方式。", facts: s => [['now', M.endoStep(s.c)]] },
  mitos: { text: "粒線體:被吞入細菌的後代。有兩層膜、自己的環狀 DNA 與核糖體;以分裂方式增殖。", facts: () => [] },
};
