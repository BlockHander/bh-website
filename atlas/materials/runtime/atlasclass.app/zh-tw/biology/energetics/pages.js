// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);       // the same, for inside tex
const P = M.PROFILE, G = M.RESP.glycolysis, K = M.RESP.krebs, Cv = M.CALVIN, Q = M.Q10EX;
const sci = x => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(1)} × 10<sup>${e}</sup>`; };

export const PAGES = [
  {
    kicker: "第 3 章", title: "細胞能量學", sub: "酵素、光與呼吸作用",
    body: `
      <p class="lede">細胞是高度有序的系統,而秩序需要耗費能量。每個生物都需要穩定的能量供應,並透過酵素催化的反應取得。</p>
      <p>左邊,<b>葉綠體</b>捕捉光能並儲存在葡萄糖中,同時釋出 O<sub>2</sub>。右邊,<b>粒線體</b>用這些 O<sub>2</sub> 把葡萄糖分解回 CO<sub>2</sub> 與 H<sub>2</sub>O,並把釋出的能量儲存在 <b>ATP</b> 中,也就是細胞用來支付的分子。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\mathrm{C_6H_{12}O_6} + 6\,\mathrm{O_2} \\ &\rightarrow 6\,\mathrm{CO_2} + 6\,\mathrm{H_2O}\end{aligned}`)}</div>
      <p>光合作用以光為動力,把這個方程式倒過來進行。物質在迴圈中循環,能量卻不會:它以光進入,以熱離開。</p>
      <p>本章會拆解讓每個步驟加快的酵素、讓 ATP 能為作功付費的耦合,以及兩條途徑:光合作用與細胞呼吸。</p>`,
    cam: { target: [ST.open - 0.4, 0.4, 0], az: 0, el: 10, dist: 41 }, lit: 'fuel', look: {}, scene: 'open',
    fig: "物質循環,能量流動",
  },
  {
    kicker: '3.1', title: "酵素", sub: "為單一受質而生的口袋",
    body: `
      <p class="lede">「<b>酶</b>」是一種催化劑,幾乎都是蛋白質,能加快某一個反應,自己卻不會被消耗。</p>
      <p>酶作用的分子稱為<b>受質</b>。受質結合在<b>活性位</b>,那是摺疊後的蛋白質上由胺基酸側鏈圍成的一個口袋。要讓反應發生,受質的<b>形狀與電荷</b>必須與活性位相容:帶正電的側鏈會吸引受質帶負電的部位,非極性的區域則會抓住非極性的部位。</p>
      <p>這就是酶具有<b>專一性</b>的原因。圖中藍色的分子形狀不對,從旁飄過,什麼也沒有發生。</p>
      <p>受質結合時,酶會稍微改變形狀並包住受質:這稱為<b>誘導契合</b>。酶與受質的複合物會使待斷裂的鍵受到拉扯,產物被釋出,酶則毫無改變,可以再接受另一個受質。</p>
      <p>活性位的形狀來自蛋白質的 3-D 摺疊,所以任何改變摺疊的因素,都會改變酶的功能 (3.2)。</p>`,
    cam: { target: [ST.enzyme, 0.2, 0], az: 14, el: 10, dist: 25 }, lit: 'site', look: {}, scene: 'enzyme',
    fig: "結合、契合、反應、釋出",
  },
  {
    kicker: '3.1', title: "降低能量障壁", sub: "活化能",
    body: `
      <p class="lede">即使是釋放能量的反應,也得先被推過一座山丘。這座山丘的高度就是<b>活化能</b> <i>E</i><sub>a</sub>。</p>
      <p>圖中畫出沿著反應進行的自由能 <i>G</i>。沒有酵素時(墨色),<i>E</i><sub>a</sub> = ${P.Ea} kJ/mol;只有少數分子的能量足以越過,所以反應很慢。酵素(紅色)提供一條 <i>E</i><sub>a</sub> = ${P.EaCat} kJ/mol 的路徑,能越過的分子多得多。</p>
      <table class="data">
        <tr><th></th><th>無酵素</th><th>有酵素</th></tr>
        <tr><td>活化能 (kJ/mol)</td><td>${P.Ea}</td><td>${P.EaCat}</td></tr>
        <tr><td>反應的 Δ<i>G</i> (kJ/mol)</td><td>${f(P.dG, 0)}</td><td>${f(P.dG, 0)}</td></tr>
      </table>
      <p>在這些能障下,於體溫時,催化後的反應約快 ${sci(M.SPEEDUP)} 倍。</p>
      <p>酵素<b>不會</b>改變的是:反應物與產物的能量,所以 Δ<i>G</i> 相同,反應進行的方向也相同。酵素加快的是本來就會發生的反應;它不能讓需要輸入能量的反應自行進行。</p>`,
    cam: { target: [ST.profile, 0.6, 0], az: 0, el: 3, dist: 31 }, lit: 'cat', look: {}, scene: 'profile',
    fig: "同一個反應,較低的山丘",
  },
  {
    kicker: '3.2', title: "溫度與 pH", sub: "每種酵素都有最適條件",
    body: `
      <p class="lede">酵素在<b>最適</b>溫度與 pH 下作用最快。偏離最適條件,速率就會下降。</p>
      <p><b>溫度。</b>升溫使分子運動加快,碰撞更頻繁、能量更大:低於最適溫度時,速率上升,通常每升高 10 °C 約為 ${M.TEMP.q10} 倍。高於最適溫度時,熱會破壞維持蛋白質形狀的氫鍵和其他弱作用力,活性位失去形狀,速率急遽下降。這就是<b>變性</b>。圖中的最適溫度約為 ${Math.round(M.T_OPT)} °C,是人體酵素的典型值。</p>
      <p><b>Q<sub>10</sub>。</b>速率在 10 °C 間隔內改變的倍數。若某反應在 ${Q.T1} °C 時速率為 ${Q.r1} μmol/min,在 ${Q.T2} °C 時為 ${Q.r2} μmol/min:</p>
      <div class="eq">${tex(String.raw`Q_{10} = \left(\frac{R_2}{R_1}\right)^{10/(T_2 - T_1)} = \left(\frac{${Q.r2}}{${Q.r1}}\right)^{10/${Q.T2 - Q.T1}} = ${M.Q10_EX.toFixed(1)}`)}</div>
      <p><b>pH。</b>H<sup>+</sup> 濃度會改變側鏈上的電荷,進而改變蛋白質的摺疊與活性位中的電荷。胃蛋白酶在胃中作用(最適 pH ${M.PH.pepsin});胰蛋白酶在小腸中作用(最適 pH ${M.PH.trypsin})。</p>
      <p>變性有時是可逆的:條件恢復後,若形狀也恢復,活性也隨之恢復。</p>`,
    cam: { target: [ST.temp + 0.9, 0.2, 0], az: 0, el: 3, dist: 37 }, lit: 'tempCurve', look: {}, scene: 'temp',
    fig: "反應速率與溫度、pH 的關係",
  },
  {
    kicker: '3.2', title: "濃度與抑制劑", sub: "佔據活性位的是什麼",
    body: `
      <p class="lede">受質越多,任一時刻被佔據的活性位置就越多,所以速率上升,直到幾乎每個位置都被佔滿,速率便趨於平緩,達到 <b>V<sub>max</sub></b>(此處為 ${M.MM.Vmax} μmol/min)。</p>
      <p>此時只有增加<b>酵素</b>才能加快反應:受質過量時,速率與酵素濃度成正比。產物堆積也會使淨反應變慢。</p>
      <p><b>抑制劑</b>會降低速率。</p>
      <table class="data">
        <tr><th></th><th>結合位置</th><th>增加受質</th></tr>
        <tr><td>競爭性</td><td>活性位置</td><td>能勝過抑制劑:V<sub>max</sub> 不變</td></tr>
        <tr><td>非競爭性</td><td>另一個位置(別位)</td><td>沒有幫助:V<sub>max</sub> 降低</td></tr>
      </table>
      <p><b>競爭性抑制劑</b>與受質相似,會佔據活性位置;[S] 很高時,受質能搶到大部分位置,所以藍色曲線仍會向 ${M.MM.Vmax} 爬升。<b>非競爭性抑制劑</b>結合在<b>別位</b>,改變酵素的形狀,使活性位置不再能作用;紅色曲線無論加入多少受質,最高只到 ${M.MM.VmaxNon}。</p>
      <p>細胞會利用這一點:代謝路徑的最終產物常以別位作用抑制該路徑的第一個酵素(<b>回饋抑制</b>)。許多酵素還需要<b>輔因子</b>(金屬離子,如 Mg<sup>2+</sup>)或<b>輔酶</b>(有機分子,常來自維生素)才能形成有功能的形狀。</p>`,
    cam: { target: [ST.inhib - 1.7, -1.4, 0], az: 0, el: 3, dist: 39 }, lit: 'compEnz', look: {}, scene: 'inhib',
    fig: "反應速率與 [S] 的關係,以及兩種抑制劑",
  },
  {
    kicker: '3.3', title: "細胞能量", sub: "ATP 支付無法自行進行的反應",
    body: `
      <p class="lede">生命是有序的,而秩序不會自行維持。生物系統需要<b>持續輸入能量</b>;能量沿著一連串的途徑傳遞,每一步都有一部分以熱的形式散失。</p>
      <p>這並不違反熱力學第二定律:細胞變得更有序,而周圍環境變得更無序,因為釋出了熱和較簡單的分子(CO<sub>2</sub>、H<sub>2</sub>O)。能量輸入停止時,秩序就會消失,生物也隨之死亡。</p>
      <p>Δ<i>G</i> &lt; 0 的反應會釋出能量(<b>放能</b>),可以自發進行。Δ<i>G</i> &gt; 0 的反應需要能量(<b>吸能</b>)。細胞藉由把吸能反應與放能反應<b>偶聯</b>來進行吸能反應,通常是與 <b>ATP</b> 的水解偶聯。</p>
      <p><b>範例。</b>由麩胺酸與氨合成麩醯胺酸:</p>
      <table class="data">
        <tr><th>反應</th><th>Δ<i>G</i>(kJ/mol)</th></tr>
        <tr><td>麩胺酸 + NH<sub>3</sub> → 麩醯胺酸</td><td>+${M.COUPLE.glu}</td></tr>
        <tr><td>ATP + H<sub>2</sub>O → ADP + P<sub>i</sub></td><td>${f(M.COUPLE.atp)}</td></tr>
        <tr><td>偶聯後</td><td>${M.COUPLE.glu} + (${f(M.COUPLE.atp)}) = ${f(M.COUPLE_NET)}</td></tr>
      </table>
      <p>這種偶聯是化學性的:ATP 把最後一個磷酸基交給麩胺酸,磷酸化的麩胺酸較不穩定,會與 NH<sub>3</sub> 反應,然後磷酸基離開。這一組反應的 Δ<i>G</i> &lt; 0,所以能夠進行。</p>`,
    cam: { target: [ST.couple, 0.0, 0], az: 0, el: 3, dist: 42 }, lit: 'barNet', look: {}, scene: 'couple',
    fig: "偶聯:ATP 驅動麩醯胺酸的合成",
  },
  {
    kicker: '3.4', title: "光反應", sub: "光、電子傳遞鏈與質子梯度",
    body: `
      <p class="lede">在葉綠體的類囊體膜上,光能被轉變成 ATP 與 NADPH 的化學能。</p>
      <p><b>捕捉光。</b><b>光系統 II</b> 與<b>光系統 I</b> 中的葉綠素吸收光,使電子激發到較高的能階。其他色素(葉綠素 <i>b</i>、類胡蘿蔔素)吸收其他波長並把能量傳下去;這些分子的多樣性拓寬了植物能利用的光的範圍。</p>
      <p><b>電子傳遞鏈。</b>被激發的電子離開 PS II,沿著載體傳到 PS I,由 PS I 再次激發,接著傳給 NADP<sup>+</sup>,生成 <b>NADPH</b>。PS II 藉由分解水來補充電子:2 H<sub>2</sub>O → 4 H<sup>+</sup> + 4 e<sup>−</sup> + O<sub>2</sub>。O<sub>2</sub> 就是從這裡來的。</p>
      <p><b>化學滲透。</b>電子的能量把 H<sup>+</sup> 泵入類囊體腔,水的分解也在那裡增加更多。內腔約為 pH ${M.PH_THY.lumen},基質約為 pH ${M.PH_THY.stroma}:內側的 H<sup>+</sup> 多了 ${M.PH_FOLD.toLocaleString('en')} 倍。H<sup>+</sup> 只能經由 <b>ATP 合成酶</b>流回外面;這股流動轉動它的轉子,而轉動使基質一側的 ADP 與 P<sub>i</sub> 生成 ATP。</p>
      <p>光合作用最早在原核生物(藍綠菌)中演化出來,它們釋出的 O<sub>2</sub> 改變了地球的大氣;葉綠體就是這類細胞的後代。</p>`,
    cam: { target: [ST.light, -0.4, 0], az: -12, el: 8, dist: 44 }, lit: 'eT', look: {}, scene: 'light',
    fig: "類囊體膜",
  },
  {
    kicker: '3.4', title: "卡爾文循環", sub: "固定成糖的碳",
    body: `
      <p class="lede">在基質中,來自光反應的 ATP 與 NADPH 驅動<b>卡爾文循環</b>,以 CO<sub>2</sub> 合成糖。</p>
      <p><b>固定。</b>rubisco 酵素把每個 CO<sub>2</sub> 接到一個 5 碳的受體(RuBP)上;產物分裂成兩個 3 碳分子。</p>
      <p><b>還原。</b>ATP 與 NADPH 的電子把這些分子轉變成 3 碳糖 <b>G3P</b>。</p>
      <p><b>再生。</b>大部分的 G3P 再加上更多 ATP,重新排列回受體,讓循環得以持續。其餘的則離開循環,用來合成葡萄糖與其他分子。</p>
      <p><b>計算。</b>碳是守恆的,所以要輸出一個 3 碳的 G3P,循環必須固定 ${Cv.co2} 個 CO<sub>2</sub>:</p>
      <table class="data">
        <tr><th></th><th>CO<sub>2</sub></th><th>ATP</th><th>NADPH</th></tr>
        <tr><td>每個 G3P</td><td>${Cv.co2}</td><td>${Cv.atpReduce} + ${Cv.atpRegen} = ${M.CALVIN_ATP}</td><td>${Cv.nadph}</td></tr>
        <tr><td>每個葡萄糖(2 個 G3P)</td><td>${M.PER_GLUCOSE.co2}</td><td>${M.PER_GLUCOSE.atp}</td><td>${M.PER_GLUCOSE.nadph}</td></tr>
      </table>
      <p>光反應與卡爾文循環互相依賴:循環送回 ADP 與 NADP<sup>+</sup>,供膜上重新充能。在黑暗中,ATP 與 NADPH 用完,循環就會停止。這裡列出中間產物的名稱只是為了追蹤碳的去向;考試不會考。</p>`,
    cam: { target: [ST.calvin + 0.6, -0.2, 0], az: 0, el: 3, dist: 38 }, lit: 'rubisco', look: {}, scene: 'calvin',
    fig: "碳在卡爾文循環中的流向",
  },
  {
    kicker: '3.5', title: "糖解作用與克氏循環", sub: "把葡萄糖拆開來",
    body: `
      <p class="lede">細胞呼吸逐步釋放葡萄糖中的能量。最初的幾個階段把葡萄糖的碳以 CO<sub>2</sub> 的形式剝離,並把電子裝載到載體上。</p>
      <p><b>糖解作用</b>在細胞質基質中進行,把葡萄糖分解成兩個 3 碳的<b>丙酮酸</b>。它先投入 ${G.atpIn} 個 ATP,再生成 ${G.atpOut} 個,淨得 ${G.atpOut - G.atpIn} 個 ATP,並把 ${G.nadh} 個 NAD<sup>+</sup> 還原成 NADH。這個過程不需要 O<sub>2</sub>。</p>
      <p><b>丙酮酸氧化。</b>丙酮酸被運入粒線體基質,轉變成<b>乙醯輔酶 A</b>,釋出一個 CO<sub>2</sub>,並生成一個 NADH。</p>
      <p><b>克氏循環</b>在基質中進行,把乙醯基氧化成 2 個 CO<sub>2</sub>,生成 ATP、NADH 與 FADH<sub>2</sub>。每個葡萄糖會使它轉兩圈。</p>
      <table class="data">
        <tr><th>每個葡萄糖</th><th>ATP</th><th>NADH</th><th>FADH<sub>2</sub></th><th>CO<sub>2</sub></th></tr>
        <tr><td>糖解作用</td><td>${G.atpOut - G.atpIn}</td><td>${G.nadh}</td><td>0</td><td>0</td></tr>
        <tr><td>丙酮酸氧化</td><td>0</td><td>${M.RESP.oxidation.nadh}</td><td>0</td><td>${M.RESP.oxidation.co2}</td></tr>
        <tr><td>克氏循環</td><td>${K.atp}</td><td>${K.nadh}</td><td>${K.fadh2}</td><td>${K.co2}</td></tr>
        <tr><td>總計</td><td>${M.SUBSTRATE_ATP}</td><td>${M.NADH_TOTAL}</td><td>${M.FADH2_TOTAL}</td><td>${M.CO2_TOTAL}</td></tr>
      </table>
      <p>葡萄糖的六個碳全都以總反應式中的 6 個 CO<sub>2</sub> 離開。到目前為止只生成了 ${M.SUBSTRATE_ATP} 個 ATP;大部分的能量都在 ${M.NADH_TOTAL + M.FADH2_TOTAL} 個已裝載的載體中。</p>`,
    cam: { target: [ST.krebs - 0.6, 0.4, 0], az: 0, el: 3, dist: 42 }, lit: 'krebs', look: {}, scene: 'krebs',
    fig: "葡萄糖轉變為 CO₂(每個葡萄糖)",
  },
  {
    kicker: '3.5', title: "氧化磷酸化", sub: "傳遞鏈、梯度與 ATP 合成酶",
    body: `
      <p class="lede">NADH 與 FADH<sub>2</sub> 把電子交給粒線體內膜上的<b>電子傳遞鏈</b>。在原核生物中,傳遞鏈位於質膜上。</p>
      <p>電子從一個載體傳到下一個載體,每個載體對電子的束縛都更緊,電子釋出的能量把 H<sup>+</sup> 從基質泵入膜間腔。在最後,<b>O<sub>2</sub> 是最終電子受體</b>:它接收電子與 H<sup>+</sup>,變成水。有些原核生物使用其他的最終受體,例如硫酸鹽或硝酸鹽。</p>
      <p>梯度驅動 H<sup>+</sup> 經由 ATP 合成酶流回,使其轉動並合成 ATP:這就是<b>化學滲透</b>,與葉綠體中相同。內膜摺疊成<b>嵴</b>,提供空間容納許多傳遞鏈。</p>
      <p><b>產量。</b>每個 NADH 約產生 ${M.RESP.perNADH} 個 ATP,每個 FADH<sub>2</sub> 約產生 ${M.RESP.perFADH2} 個:</p>
      <div class="eq">${tex(String.raw`${M.NADH_TOTAL}(${M.RESP.perNADH}) + ${M.FADH2_TOTAL}(${M.RESP.perFADH2}) + ${M.SUBSTRATE_ATP} = ${M.ATP_TOTAL}\ \text{ATP}`)}</div>
      <p>也就是葡萄糖的 ${M.GLUCOSE_KJ} kJ/mol 中約有 ${Math.round(M.EFFICIENCY * 100)}% 以 ATP 的形式保留下來(${M.ATP_TOTAL} × ${M.ATP_KJ} kJ/mol);其餘變成熱。沒有 O<sub>2</sub>,傳遞鏈就會堵塞而停止。</p>
      <p><b>解偶聯。</b>如果 H<sup>+</sup> 不經過 ATP 合成酶就漏回膜的另一側,電子傳遞仍會繼續,但梯度的能量會以熱的形式釋出。褐色脂肪就是刻意這樣做,讓恆溫動物保持體溫。</p>`,
    cam: { target: [ST.etc, 0.6, 0], az: -12, el: 8, dist: 44 }, lit: 'synthM', look: {}, scene: 'etc',
    fig: "粒線體內膜",
  },
  {
    kicker: '3.5', title: "發酵", sub: "不需氧氣的 ATP",
    body: `      <p class="lede">沒有 O<sub>2</sub> 時,只要有 NAD<sup>+</sup>,糖解作用仍能每個葡萄糖產生 ${M.FERM.atp} 個 ATP。</p>
      <p>糖解作用會把 NAD<sup>+</sup> 變成 NADH。沒有 O<sub>2</sub> 來清空電子傳遞鏈,NADH 就無法在那裡卸下電子,細胞很快就會用完 NAD<sup>+</sup>。<b>發酵</b>能使它再生:丙酮酸(或它的產物)接收 NADH 的電子。</p>
      <table class="data">
        <tr><th></th><th>丙酮酸變成</th><th>發生處</th></tr>
        <tr><td>乳酸發酵</td><td>乳酸</td><td>肌肉細胞、某些細菌</td></tr>
        <tr><td>酒精發酵</td><td>乙醇 + CO<sub>2</sub></td><td>酵母菌、某些細菌</td></tr>
      </table>
      <p>發酵本身不產生 ATP,它只是讓糖解作用持續進行。有 O<sub>2</sub> 時,同樣的葡萄糖約可產生 ${M.ATP_TOTAL} 個 ATP,是前者的 ${M.AEROBIC_FOLD} 倍。發酵的細胞必須消耗快得多的葡萄糖,才能得到相同的 ATP。</p>
      <p>幾乎所有生物都有糖解作用,而且它不需要 O<sub>2</sub> 或膜狀胞器,這證明它很早就演化出來,早於大氣中出現 O<sub>2</sub> 的時候。</p>`,
    cam: { target: [ST.ferment - 0.4, 0.2, 0], az: 0, el: 3, dist: 43 }, lit: 'nadLoop', look: {}, scene: 'ferment',
    fig: "再生 NAD⁺",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const syn = s => [["轉子轉動圈數", (s.c / M.SYN.turn).toFixed(1)], ["產生的 ATP", `${M.atpMade(s.c)}`], ["每轉一圈的 ATP", `${M.SYN.atpPerTurn}`]];
export const PLATES = {
  chloroplast: { text: "植物與藻類進行光合作用的胞器。在雙層膜的外被內,堆疊的類囊體進行光反應;周圍的液體稱為基質,進行卡爾文循環。", facts: () => [['makes', "葡萄糖、O₂"], ['uses', "光、CO₂、H₂O"]] },
  mitochondrion: { text: "進行有氧呼吸的胞器。克氏循環在基質中進行;電子傳遞鏈與 ATP 合成酶位於摺疊的內膜上。", facts: () => [['makes', "ATP、CO₂、H₂O"], ['uses', "葡萄糖、O₂"], ["每個葡萄糖的 ATP", `about ${M.ATP_TOTAL}`]] },
  sun: { text: "光是能量的輸入。它不會被回收:能量最後變成熱,所以這個循環需要持續有光。", facts: () => [] },
  fuel: { text: "光合作用的產物是呼吸作用的反應物。", facts: () => [['equation', "C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O"]] },
  exhaust: { text: "呼吸作用的產物是光合作用的反應物。碳原子在循環中不斷轉移。", facts: () => [] },
  atpOpen: { text: "呼吸作用把葡萄糖的一部分能量保留為 ATP,細胞再用它來做功:合成分子、運送離子、運動。", facts: () => [["以 ATP 形式保留", `約 ${Math.round(M.EFFICIENCY * 100)}%`]] },
  enzyme: { text: "摺疊成帶有口袋形狀的蛋白質。它不會被消耗:每次反應後,它會再接上另一個受質。", facts: s => [['now', M.enzStage(M.enzU(s.c))], ["被催化的反應數", `${M.turnovers(s.c)}`]] },
  site: { text: "活性位置:一個口袋,其形狀與側鏈電荷和受質相符。結合時它會稍微閉合包住受質(誘導契合)。", facts: s => [['now', M.enzStage(M.enzU(s.c))]] },
  substrate: { text: "受質結合後受到張力,斷裂成兩個產物,離開活性位置。", facts: s => [['now', M.enzStage(M.enzU(s.c))]] },
  wrong: { text: "形狀與電荷不符的分子無法結合,所以酵素對它不起作用。這就是專一性。", facts: () => [] },
  uncat: { text: "沒有酵素時,分子必須爬過很高的能障;同一時間只有少數分子有足夠的能量,所以反應很慢。", facts: () => [['Eₐ', `${P.Ea} kJ/mol`]] },
  cat: { text: "有酵素時能障較低,所以每秒有多得多的分子越過。起點和終點不變。", facts: () => [['Eₐ', `${P.EaCat} kJ/mol`], ["加快倍數", sci(M.SPEEDUP).replace(/<\/?sup>/g, '')]] },
  dG: { text: "從反應物到產物的自由能變化。為負值:反應釋出能量。酵素不會改變它。", facts: () => [['ΔG', `${f(P.dG, 0)} kJ/mol`]] },
  tempCurve: { text: "低於最適溫度時,溫度越高,碰撞越快;高於最適溫度,酵素會變性,速率驟降。", facts: s => { const T = M.tempT(s.c); return [['T', `${T.toFixed(1)} °C`], ['rate', `最大值的 ${M.rateT(T).toFixed(2)}`], ['optimum', `${Math.round(M.T_OPT)} °C`]]; } },
  denature: { text: "熱會破壞維持蛋白質摺疊的弱鍵。活性位置失去形狀,就無法再結合受質。", facts: s => { const T = M.tempT(s.c); return [['T', `${T.toFixed(1)} °C`], ['state', T > M.TEMP.Tm ? 'denaturing' : 'folded']]; } },
  pepsin: { text: "胃中分解蛋白質的酵素,胃中的 pH 約為 2。", facts: s => { const p = M.phX(s.c); return [['pH', p.toFixed(1)], ['rate', M.ratePH(p, M.PH.pepsin).toFixed(2)]]; } },
  trypsin: { text: "小腸中分解蛋白質的酵素,小腸中的 pH 約為 8。", facts: s => { const p = M.phX(s.c); return [['pH', p.toFixed(1)], ['rate', M.ratePH(p, M.PH.trypsin).toFixed(2)]]; } },
  mmNone: { text: "沒有抑制劑時,速率隨 [S] 上升,並在活性位置被填滿時趨於平緩。", facts: s => { const S = M.inhS(s.c); return [['[S]', `${S.toFixed(1)} mM`], ['rate', `${M.vNone(S).toFixed(2)} μmol/min`]]; } },
  mmComp: { text: "競爭性抑制劑:[S] 低時較慢,但 [S] 高時受質搶得活性位置,速率趨近相同的 Vmax。", facts: s => { const S = M.inhS(s.c); return [['[S]', `${S.toFixed(1)} mM`], ['rate', `${M.vComp(S).toFixed(2)} μmol/min`]]; } },
  mmNon: { text: "非競爭性抑制劑:不論 [S] 多少,都有一部分酵素失去作用,所以最高值較低。", facts: s => { const S = M.inhS(s.c); return [['[S]', `${S.toFixed(1)} mM`], ['rate', `${M.vNon(S).toFixed(2)} μmol/min`], ["Vmax", `${M.MM.VmaxNon} μmol/min`]]; } },
  compEnz: { text: "抑制劑與受質相似,佔據活性位置。當它離開時,受質才有機會進入:兩者互相競爭。", facts: () => [] },
  nonEnz: { text: "抑制劑結合在遠離活性位置的別構位置,使酵素改變形狀。受質就不再吻合。", facts: () => [] },
  atp: { text: "三磷酸腺苷。它的三個磷酸基互相排斥;把最後一個轉移給另一個分子時會釋出能量。", facts: s => [['now', M.coupleStage(M.coupleU(s.c))], ["ATP → ADP + Pᵢ", `${f(M.COUPLE.atp)} kJ/mol`]] },
  glu: { text: "麩胺酸接受 ATP 的磷酸基;氨再取代它,生成麩醯胺酸。", facts: s => [['now', M.coupleStage(M.coupleU(s.c))]] },
  barGlu: { text: "這個反應單獨進行時需要能量(ΔG > 0),無法自發進行。", facts: () => [['ΔG', `+${M.COUPLE.glu} kJ/mol`]] },
  barAtp: { text: "ATP 水解會釋出能量(ΔG < 0)。", facts: () => [['ΔG', `${f(M.COUPLE.atp)} kJ/mol`]] },
  barNet: { text: "偶聯後,ΔG 相加。總和為負,所以偶聯反應可以進行。", facts: () => [['ΔG', `${M.COUPLE.glu} + (${f(M.COUPLE.atp)}) = ${f(M.COUPLE_NET)} kJ/mol`]] },
  membT: { text: "類囊體膜:一層 H⁺ 無法穿過的磷脂雙層,只能經由 ATP 合成酶通過。這使得梯度得以建立。", facts: () => [["類囊體腔 pH", `≈ ${M.PH_THY.lumen}`], ["基質 pH", `≈ ${M.PH_THY.stroma}`]] },
  psii: { text: "光系統 II:色素吸收光並激發電子,電子離開進入傳遞鏈。它從水奪回電子,並把 O₂ 和 H⁺ 釋放到內腔中。", facts: () => [['gives', "受激發的電子、O₂、H⁺"]] },
  cyt: { text: "細胞色素複合體把電子從 PS II 傳向 PS I,並利用電子的能量把 H⁺ 泵入內腔。", facts: () => [] },
  psi: { text: "光系統 I 再次吸收光並重新激發電子,能量足以還原 NADP⁺。", facts: () => [] },
  ndpr: { text: "NADP⁺ 還原酶把兩個電子和一個 H⁺ 加到 NADP⁺ 上,在基質側生成 NADPH。", facts: () => [] },
  synthT: { text: "ATP 合成酶:H⁺ 順著梯度從內腔流向基質,使轉子轉動;轉動的柄在頭部製造 ATP。", facts: syn },
  eT: { text: "來自水的電子:在 PS II 被光激發,沿傳遞鏈前進,在 PS I 再次被激發,最後到達 NADP⁺。", facts: () => [['from', 'H₂O'], ['to', "NADP⁺ → NADPH"]] },
  hT: { text: "H⁺ 在內腔中累積,來源是細胞色素泵和水的分解。它們只能經由 ATP 合成酶回流。", facts: () => [["類囊體腔內的 H⁺ 更多", `${M.PH_FOLD.toLocaleString('en')}×`]] },
  photons: { text: "葉綠素和輔助色素吸收光。", facts: () => [] },
  waterT: { text: "PS II 分解水來補充失去的電子。光合作用釋出的 O₂ 來自水,而不是 CO₂。", facts: () => [["2 H₂O →", "4 H⁺ + 4 e⁻ + O₂"]] },
  nadphT: { text: "NADPH 是還原態的電子載體,與 ATP 一起進入卡爾文循環。", facts: () => [] },
  cycle: { text: "基質中的卡爾文循環。碳骨架在其中循環:5 碳的接受者接上 CO₂,變成 3 碳糖,再重新合成。", facts: () => [["每個 G3P", `${Cv.co2} CO₂、${M.CALVIN_ATP} ATP、${Cv.nadph} NADPH`]] },
  rubisco: { text: "Rubisco 固定 CO₂:把它接到 5 碳接受者上。它可能是地球上含量最多的蛋白質。", facts: () => [] },
  co2in: { text: "空氣中的 CO₂ 經由氣孔進入基質。", facts: () => [["每個葡萄糖", `${M.PER_GLUCOSE.co2}`]] },
  energyIn: { text: "光反應產生的 ATP 和 NADPH 供給還原與再生所需的能量。", facts: () => [["每個葡萄糖的 ATP", `${M.PER_GLUCOSE.atp}`], ["每個葡萄糖的 NADPH", `${M.PER_GLUCOSE.nadph}`]] },
  g3p: { text: "G3P:循環輸出的三碳糖。兩個 G3P 可合成一個葡萄糖;它也可用來合成蔗糖、澱粉、胺基酸和脂質。", facts: () => [] },
  membK: { text: "粒線體的外膜與內膜。丙酮酸會穿過兩層膜被運入基質。", facts: () => [] },
  glycolysis: { text: "糖解作用在細胞質基質中把葡萄糖(6 C)分解成兩個丙酮酸(各 3 C):投入 2 ATP,產出 4 ATP,以及 2 NADH。", facts: s => { const v = M.respTally(M.respU(s.c)); return [["目前淨 ATP", `${v.atp}`], ["目前 NADH", `${v.nadh}`]]; } },
  oxid: { text: "每個丙酮酸以 CO₂ 形式失去一個碳,剩下的 2 碳乙醯基以乙醯輔酶 A 的形式進入克氏循環。", facts: () => [["每個葡萄糖", "2 CO₂、2 NADH"]] },
  krebs: { text: "乙醯基與 4 碳接受者結合;循環一圈,兩個碳以 CO₂ 離開,接受者重新生成。每個乙醯輔酶 A 進行一次,每個葡萄糖進行兩次。", facts: s => { const v = M.respTally(M.respU(s.c)); return [["目前 ATP", `${v.atp}`], ["目前 NADH", `${v.nadh}`], ["目前 FADH₂", `${v.fadh2}`], ["目前 CO₂", `${v.co2}`]]; } },
  membM: { text: "粒線體內膜,除了經由 ATP 合成酶之外,H⁺ 無法通透。", facts: () => [] },
  cI: { text: "複合體 I 從 NADH 取得兩個電子,並把 H⁺ 泵出基質。", facts: () => [] },
  cII: { text: "複合體 II 從 FADH₂ 取得電子,但不泵送 H⁺,所以 FADH₂ 產生的 ATP 比 NADH 少。", facts: () => [["每個 FADH₂ 的 ATP", `≈ ${M.RESP.perFADH2}`], ["每個 NADH 的 ATP", `≈ ${M.RESP.perNADH}`]] },
  cIII: { text: "複合體 III 傳遞電子並泵送 H⁺。", facts: () => [] },
  cIV: { text: "複合體 IV 把電子交給 O₂,O₂ 與 H⁺ 結合變成水,並泵送 H⁺。氰化物會阻斷它,整條傳遞鏈就會停止。", facts: () => [] },
  synthM: { text: "ATP 合成酶:H⁺ 流回基質使轉子轉動,頭部以 ADP 和 Pᵢ 合成 ATP。", facts: syn },
  eM: { text: "電子來自 NADH(在複合體 I)和 FADH₂(在複合體 II),沿傳遞鏈傳到 O₂。", facts: () => [] },
  hM: { text: "H⁺ 被泵入膜間腔。它們經由 ATP 合成酶回流,製造出細胞大部分的 ATP。", facts: () => [] },
  oxygen: { text: "O₂ 是最終的電子接受者。沒有它,電子無處可去,傳遞鏈堵塞,泵送也就停止。", facts: () => [] },
  nadhM: { text: "來自糖解作用、丙酮酸氧化和克氏循環的已裝載載體。", facts: () => [["每個葡萄糖的 NADH", `${M.NADH_TOTAL}`], ["每個葡萄糖的 FADH₂", `${M.FADH2_TOTAL}`]] },
  mitoM: { text: "上方的膜是一個嵴的一小塊區域。", facts: () => [] },
  fermGly: { text: "沒有 O₂ 時,只要有 NAD⁺,糖解作用仍能進行,每個葡萄糖產生 2 ATP。", facts: () => [["每個葡萄糖的 ATP", `${M.FERM.atp}`]] },
  fermStation: { text: "發酵:丙酮酸接收 NADH 的電子,變成乳酸(酵母菌則變成乙醇和 CO₂)。", facts: () => [["此處產生的 ATP", '0']] },
  nadLoop: { text: "同樣的 NAD⁺ 分子不斷循環:在糖解作用中被裝載,在發酵中被清空。沒有這個循環,糖解作用就會停止。", facts: () => [] },
  yieldBars: { text: "每個葡萄糖產生的 ATP:發酵與有氧呼吸的比較。", facts: () => [['fermentation', `${M.FERM.atp}`], ['aerobic', `≈ ${M.ATP_TOTAL}`], ['ratio', `${M.AEROBIC_FOLD}×`]] },
};
