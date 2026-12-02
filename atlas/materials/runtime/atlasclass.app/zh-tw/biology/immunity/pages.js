// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const pct = (x, n = 0) => `${(x * 100).toFixed(n)}%`;
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "第 11 章", title: "抵禦疾病", sub: "屏障、白血球與抗體",
    body: `
      <p class="lede">你被微生物包圍著，其中少數能夠以你為代價生活在你體內。身體把它們擋在外面，殺死那些進來的，並且記住它們。</p>
      <p>在圖中，<b>抗體</b>（藍色）透過細菌（紅色）表面的分子找到它們，與之結合並把它們黏在一起，這樣<b>吞噬細胞</b>就能把它們一並吞入。</p>
      <p>本章由外向內展開：<b>病原體</b>；皮膚與黏液構成的屏障；血液凝固；然後是免疫系統的兩層，<b>先天免疫</b>（快速，每次都一樣）與<b>適應性免疫</b>（特異，並有記憶）。接著是出了什麼問題以及我們怎麼辦：HIV、抗生素與抗藥性、疫苗與群體免疫，以及如何解讀一次疫情的資料。</p>`,
    cam: { target: [ST.open + 0.4, 0.3, 0], az: 10, el: 10, dist: 30 }, lit: 'antibodies', look: {}, scene: 'open',
    fig: "細菌上的抗體",
  },
  {
    kicker: "C3.2 · IB Biology", title: "病原體", sub: "是什麼引起傳染病",
    body: `
      <p class="lede"><b>傳染病</b>由<b>病原體</b>引起，病原體是入侵宿主並傷害它的生物或病毒，並且能從一個宿主傳給另一個宿主。</p>
      <table class="data">
        <tr><th>病原體</th><th>典型大小</th><th>例子</th></tr>
        ${M.PATHOGENS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <ul>${M.PATHOGENS.map(([, , , d], k) => `<li><b>${["病毒", "細菌", "真菌", "原生生物"][k]}</b>: ${d}.</li>`).join('')}</ul>
      <p>大多數細菌、真菌與原生生物根本不是病原體。病毒不是細胞，通常也不被算作生物；但它們仍然是許多疾病的病因。</p>
      <p><b>有多快?</b>在理想條件下，有些細菌每 ${M.FISSION.minutes} 分鐘二分裂一次。在 ${M.FISSION.hours} 小時內就是 ${M.FISSION_N} 次分裂：</p>
      <div class="eq">${tex(String.raw`2^{${M.FISSION_N}} = ${big(M.FISSION_CELLS).replace(/,/g, '{,}')}\ \text{cells from one}`)}</div>
      <p>這就是為什麼感染可以在適應性免疫系統來得及反應之前就站穩腳跟。</p>`,
    cam: { target: [ST.path, 0, 0], az: 0, el: 8, dist: 31 }, lit: 'bacterium', look: {}, scene: 'path',
    fig: "四類病原體",
  },
  {
    kicker: "C3.2 · IB Biology", title: "皮膚與黏膜", sub: "第一道防線：把它們擋在外面",
    body: `
      <p class="lede">第一道防禦是屏障：大多數病原體根本越不過皮膚與黏膜。</p>
      <p><b>皮膚。</b>它的外層有好幾個細胞厚，由充滿堅韌蛋白質<b>角蛋白</b>的死細胞構成。除非被割破，微生物無法穿過它，而最外層的細胞不斷脫落，把微生物一起帶走。皮脂腺分泌<b>皮脂</b>，使皮膚保持濕潤並略呈酸性，減緩細菌的生長。</p>
      <p><b>黏膜</b>襯在氣道、消化道以及泌尿與生殖道內：是更薄更軟、保持濕潤的表面。杯狀細胞分泌黏稠的<b>黏液</b>，困住微生物與灰塵。在氣道中，<b>纖毛</b>呈波浪狀擺動，把黏液向上掃到喉嚨，在那裡被咽下。黏液、眼淚與唾液含有<b>溶菌酶</b>，這種酵素能分解細菌的細胞壁。</p>
      <p>被咽下的病原體會遇到 pH 約為 ${M.STOMACH_PH} 的胃酸，它能殺死大多數病原體。</p>
      <p>這些防禦屬於先天免疫系統：對每一種病原體都一樣。</p>`,
    cam: { target: [ST.barrier, 0.9, 0], az: 6, el: 12, dist: 32 }, lit: 'cilia', look: {}, scene: 'barrier',
    fig: "皮膚與帶纖毛的氣道內膜",
  },
  {
    kicker: "C3.2 · IB Biology", title: "血液凝固", sub: "封住傷口",
    body: `
      <p class="lede">傷口破壞了屏障。凝血會迅速把它封住，阻止失血與病原體進入。</p>
      <table class="data">
        <tr><th>步驟</th><th></th></tr>
        ${M.CLOT_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p><b>血小板</b>是血液中的細胞碎片，每微升有 ${big(M.PLATELETS[0])}–${big(M.PLATELETS[1])} 個。在傷口處，它們黏附在暴露的膠原上並彼此黏在一起，塞住缺口，並釋放<b>凝血因子</b>。</p>
      <p>凝血因子引發一個<b>級聯</b>反應，每一步活化下一步，使一個小訊號得到放大。它的最後幾步是：無活性的蛋白質<b>凝血酶原</b>被轉化為酵素<b>凝血酶</b>，凝血酶再把可溶的血漿蛋白<b>纖維蛋白原</b>轉化為不溶的<b>纖維蛋白</b>。</p>
      <p>纖維蛋白在傷口上形成一張絲網（圖中為藍色），困住血小板與紅細胞：這就是血凝塊。暴露在空氣中，它會乾燥成痂。</p>
      <p>因為是級聯反應，凝血只發生在被觸發的地方。未破裂血管內的血凝塊（血栓形成）可以阻斷血流，例如發生在冠狀動脈中。</p>`,
    cam: { target: [ST.clot, 0.7, 0], az: 8, el: 10, dist: 32 }, lit: 'fibrin', look: {}, scene: 'clot',
    fig: "血小板與纖維蛋白塞住傷口",
  },
  {
    kicker: "C3.2 · IB Biology", title: "先天免疫與適應性免疫", sub: "每次都一樣，或是特異且有記憶",
    body: `
      <p class="lede">越過屏障的病原體會遇到白血球。兩個系統協同工作。</p>
      <table class="data">
        <tr><th></th><th>先天免疫</th><th>適應性免疫</th></tr>
        <tr><td>出現時間</td><td>出生即有，所有動物都有</td><td>接觸後發育；脊椎動物</td></tr>
        <tr><td>特異性</td><td>廣泛：識別病原體的一般特徵</td><td>只針對一種抗原</td></tr>
        <tr><td>速度</td><td>數小時之內</td><td>第一次需要數天</td></tr>
        <tr><td>記憶</td><td>沒有：每次反應都一樣</td><td>有：下次更快更強</td></tr>
        <tr><td>細胞</td><td>吞噬細胞（嗜中性球、巨噬細胞）</td><td>淋巴細胞（B 細胞與 T 細胞）</td></tr>
      </table>
      <table class="data">
        <tr><th>白血球</th><th>類型</th><th>系統</th><th></th></tr>
        ${M.WBC_TYPES.map(([a, b, c, d]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td><td>${d}</td></tr>`).join('')}
      </table>
      <p>兩個系統是相互聯繫的：吞入病原體的巨噬細胞展示它的抗原，從而啟動適應性免疫應答；適應性免疫應答產生的抗體則給病原體做上標記，供吞噬細胞識別。</p>`,
    cam: { target: [ST.wbc, 0.2, 0], az: 0, el: 8, dist: 30 }, lit: 'macro', look: {}, scene: 'wbc',
    fig: "吞噬細胞與淋巴細胞",
  },
  {
    kicker: "C3.2 · IB Biology", title: "吞噬細胞", sub: "吞入並消化",
    body: `
      <p class="lede"><b>吞噬細胞</b>是通過<b>吞噬作用</b>（一種胞吞作用）攝取病原體並將其消化的白血球。</p>
      <table class="data">
        <tr><th>步驟</th><th></th></tr>
        ${M.PHAGO_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>吞噬細胞通過病原體表面身體自身細胞所沒有的分子，把它們識別為<b>非己</b>。它們以變形蟲式運動移動，並能從毛細血管壁的細胞之間擠出去，受那裡釋放的化學物質吸引而到達感染部位。</p>
      <p>吞噬細胞向病原體周圍伸出<b>偽足</b>；膜融合後，病原體就在一個囊泡裡面了。<b>溶小體</b>與囊泡融合，它們的水解酶把病原體消化掉。</p>
      <p>吞噬作用是先天的、非特異的：一個吞噬細胞可以吞入許多種病原體。當抗體已經與病原體結合時，效率要高得多。</p>
      <p>許多死亡的吞噬細胞，連同死亡的組織與細菌，構成感染部位的<b>膿</b>。</p>`,
    cam: { target: [ST.phago + 0.6, 0, 0], az: 8, el: 10, dist: 30 }, lit: 'pseudo', look: {}, scene: 'phago',
    fig: "吞噬作用",
  },
  {
    kicker: "C3.2 · IB Biology", title: "抗原與抗體", sub: "靠形狀識別",
    body: `
      <p class="lede">適應性免疫系統通過病原體的<b>抗原</b>識別它們，並用<b>B 淋巴細胞</b>產生的<b>抗體</b>消滅它們。</p>
      <p><b>抗原</b>是觸發抗體產生的分子。抗原通常是病原體表面的蛋白質或糖蛋白（有時是多糖），或是它釋放的毒素。我們自己的細胞也帶有抗原，免疫系統通常把它們當作<b>自己</b>；紅細胞上的 A 與 B 抗原，就是輸血用的血液必須配型的原因。</p>
      <p><b>抗體</b>是一種由 ${M.AB.chains} 條多肽鏈（其中 ${M.AB.heavy} 條重鏈、${M.AB.light} 條輕鏈）構成的蛋白質，由二硫鍵連成 Y 形。兩臂的末端是<b>可變區</b>，每種抗體各不相同：每個可變區形成一個結合位點，其形狀與電荷與一種抗原吻合。桿部是<b>恆定區</b>，免疫系統的其他部分能識別它。</p>
      <p>有 ${M.AB.sites} 個結合位點，一個抗體可以把兩個病原體連起來。抗體的作用方式有：</p>
      <ul>
        <li><b>凝集</b>：把病原體黏在一起，使吞噬細胞一次吞入許多個；</li>
        <li><b>中與</b>：覆蓋病毒用來進入細胞的位點，或阻斷毒素；</li>
        <li><b>標記</b>：使病原體更容易被吞噬細胞識別；</li>
        <li><b>活化補體</b>：補體是能在細菌膜上打孔的蛋白質。</li>
      </ul>
      <p>每個 B 淋巴細胞只產生一種抗體，並把它作為受體帶在表面。身體有數百萬種不同的 B 細胞，所以幾乎總有一些能與任何抗原吻合。</p>`,
    cam: { target: [ST.ab - 0.4, 0, 0], az: 0, el: 6, dist: 29 }, lit: 'antibody', look: {}, scene: 'ab',
    fig: "一個抗體與它的抗原",
  },
  {
    kicker: "C3.2 · IB Biology", title: "殖株選擇", sub: "形狀吻合的那一個被擴增",
    body: `
      <p class="lede">在數百萬個 B 細胞中，只需要抗體與新抗原吻合的少數幾個。身體選出它們，並製造許多拷貝。</p>
      <ol>
        <li>一個巨噬細胞吞入病原體，並把它的抗原<b>呈遞</b>在自己的表面。</li>
        <li>一個受體與該抗原吻合的<b>輔助性 T 細胞</b>與它結合並被活化。</li>
        <li>抗體受體與該抗原吻合的 B 細胞與它結合。被活化的輔助性 T 細胞與這個 B 細胞結合並活化它，既透過直接接觸，也通過釋放訊號化學物質（細胞激素）。</li>
        <li>被活化的 B 細胞透過有絲分裂一次又一次地分裂：<b>殖株擴增</b>。殖株中的所有細胞產生同一種抗體。</li>
        <li>大多數變成<b>漿細胞</b>，含有大量粗糙內質網，在幾天或幾週內大量分泌抗體。有些變成長壽的<b>記憶細胞</b>。</li>
      </ol>
      <p>這就是<b>殖株選擇</b>：抗原選出殖株。活化既需要抗原，也需要輔助性 T 細胞，這可以防止對自身的攻擊。</p>
      <p><b>例子。</b>如果一個被活化的 B 細胞每 ${M.CLONE.hours} 小時分裂一次（假設的速率），持續 ${M.CLONE_DAYS} 天，那就是 ${M.CLONE_N} 次分裂：一個細胞變成 ${tex.inline(String.raw`2^{${M.CLONE_N}} = ${M.CLONE_CELLS}`)} 個。圖中顯示 ${M.CLONE.gens} 次分裂，${M.cellsAfter(M.CLONE.gens)} 個細胞。</p>
      <p>這需要幾天時間，所以對新病原體的第一次應答很慢。</p>`,
    cam: { target: [ST.clone - 0.4, 0.2, 0], az: 0, el: 6, dist: 34 }, lit: 'clone', look: {}, scene: 'clone',
    fig: "選擇與殖株擴增",
  },
  {
    kicker: "C3.2 · IB Biology", title: "免疫記憶", sub: "第二次更快、更強",
    body: `
      <p class="lede"><b>免疫</b>是對一種傳染病的抵抗力，來自擁有針對其病原體的抗體或記憶細胞。</p>
      <p>感染被清除後，漿細胞死去，抗體水平下降。<b>記憶細胞</b>仍然存在，可以持續數年或一生。</p>
      <p>當第二次接觸同一種抗原時，記憶細胞立即分裂成漿細胞。<b>二次應答</b>更快、大得多、持續更久，所以病原體通常在引起症狀之前就被消滅了。</p>
      <table class="data">
        <tr><th>圖中</th><th>初次</th><th>二次</th></tr>
        <tr><td>接觸</td><td>第 ${M.MEM.p1[0]} 天</td><td>第 ${M.MEM.p2[0]} 天</td></tr>
        <tr><td>到達峰值的天數</td><td>${M.LAG1}</td><td>${M.LAG2}</td></tr>
        <tr><td>抗體上升的峰值</td><td>1×</td><td>約 ${Math.round(M.PEAK_RATIO)}×</td></tr>
      </table>
      <p>（示意數值；注意座標是對數刻度。）這是獲得性的主動免疫。嬰兒通過胎盤傳來的抗體與母乳獲得被動免疫：它立即起作用，但不產生記憶細胞，所以會逐漸消退。</p>`,
    cam: { target: [ST.mem + 0.2, 0.3, 0], az: 0, el: 4, dist: 32 }, lit: 'response', look: {}, scene: 'mem',
    fig: "初次應答與二次應答",
  },
  {
    kicker: "C3.2 · IB Biology", title: "HIV 與艾滋病", sub: "一種攻擊免疫系統的病毒",
    body: `
      <p class="lede">HIV 感染並破壞的正是協調適應性免疫應答的細胞，即<b>輔助性 T 細胞</b>。</p>
      <p><b>傳播。</b>HIV 透過體液傳播：血液、精液、陰道分泌物與母乳。它通過無保護的性行為、吸毒者共用針頭、母親在分娩或哺乳期間傳給嬰兒，以及（曾經）透過未經篩查的血液輸血而傳播。</p>
      <p><b>感染。</b>HIV 與輔助性 T 細胞上的 <b>CD4</b> 受體結合並進入細胞。它是一種反轉錄病毒：它的反轉錄酶把它的 RNA 複製成 DNA，並整合進細胞自己的染色體。細胞製造新的病毒，病毒從中出芽（見圖），被感染的細胞最終被破壞。</p>
      <p>不經治療，輔助性 T 細胞計數在數年裡緩慢下降。健康的計數是每 mm<sup>3</sup> 血液 ${M.HIV.normal[0]}–${M.HIV.normal[1]} 個；低於 ${M.HIV.aids} 時，這個人就患有<b>艾滋病</b>（獲得性免疫缺陷綜合群）。在圖中的示意曲線裡，計數每年下降 ${M.CD4_RATE} 個/mm<sup>3</sup>，約 ${Math.round(M.AIDS_YEAR)} 年後越過 ${M.HIV.aids}。</p>
      <p>沒有輔助性 T 細胞，B 細胞得不到活化，抗體也就不能產生，於是健康的免疫系統本可控制的<b>機會性感染</b>，如肺炎、結核病與某些癌症，就會危及生命。</p>
      <p>抗反轉錄病毒藥物能抑制病毒，所以接受治療的 HIV 感染者可以長壽，並且不會傳染給他人。</p>`,
    cam: { target: [ST.hiv + 0.4, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'virions', look: {}, scene: 'hiv',
    fig: "HIV 出芽；T 細胞計數",
  },
  {
    kicker: "C3.2 · IB Biology", title: "抗生素與抗藥性", sub: "培養皿裡的自然選擇",
    body: `
      <p class="lede"><b>抗生素</b>是通過阻斷細菌需要而人體細胞沒有的過程，來殺死細菌或阻止其生長的化學物質。</p>
      <table class="data">
        <tr><th>抗生素阻斷</th><th>例子</th><th>為什麼我們的細胞不受傷害</th></tr>
        <tr><td>細胞壁的合成</td><td>青黴素</td><td>動物細胞沒有細胞壁</td></tr>
        <tr><td>70S 核糖體上的蛋白質合成</td><td>鏈黴素、四環素</td><td>我們的細胞質中是 80S 核糖體</td></tr>
      </table>
      <p>抗生素對<b>病毒</b>無效：病毒沒有自己的新陳代謝，它們利用宿主細胞的核糖體與酵素。病毒感染需要抗病毒藥物，或用疫苗來預防。</p>
      <p><b>抗藥性。</b>在大量細菌中，少數細菌可能通過突變，或通過從另一個細菌獲得一個基因（在質體上）而抵抗某種抗生素。使用抗生素時，敏感的細菌死去，有抗性的存活下來並繁殖：這就是<b>自然選擇</b>。圖中從 ${M.RES.n} 個細胞裡有 ${M.RES.resistant} 個有抗性的細胞開始。</p>
      <p><b>例子。</b>如果 ${M.SURV.start} 個有抗性的倖存者每 ${M.SURV.minutes} 分鐘分裂一次，那麼在 ${M.SURV.hours} 小時（${M.SURV_N} 次分裂）內就有 ${M.SURV.start} × 2<sup>${M.SURV_N}</sup> = ${big(M.SURV_CELLS)} 個。</p>
      <p>濫用會擴散抗藥性：給病毒感染使用抗生素、不吃完整個療程，以及在農場動物中常規使用。MRSA（耐甲氧西林金黃色葡萄球菌，<i>Staphylococcus aureus</i>）與耐多藥結核病對許多抗生素都有抗性。</p>`,
    cam: { target: [ST.resist, -0.4, 0], az: 0, el: 42, dist: 25 }, lit: 'resistantb', look: {}, scene: 'resist',
    fig: "抗藥性的選擇",
  },
  {
    kicker: "C3.2 · IB Biology", title: "疫苗與群體免疫", sub: "有記憶而不得病",
    body: `
      <p class="lede"><b>疫苗</b>讓免疫系統接觸病原體的抗原而不引起疾病，從而預先產生記憶細胞。</p>
      <p>疫苗可以含有減毒的或被殺死的病原體、滅活的毒素、純化的抗原蛋白，或讓身體自己的細胞在短時間內產生抗原的 mRNA 或 DNA。隨之發生初次應答，包括殖株選擇與記憶細胞；加強針則產生二次應答與更長久的保護。</p>
      <p><b>群體免疫。</b>當足夠多的人有免疫力時，感染者很少遇到易感者，傳播鏈就會斷開，連未接種疫苗的人（嬰兒、不能接種疫苗的人）也受到保護。</p>
      <p>如果在完全易感的人群中每個病例會感染 <i>R</i><sub>0</sub> 個其他人，那麼必須有免疫力的比例 <i>p</i> 為</p>
      <div class="eq">${tex(String.raw`p = 1 - \frac{1}{R_0}`)}</div>
      <table class="data">
        <tr><th>疾病</th><th><i>R</i><sub>0</sub>（大約）</th><th>群體免疫閾值</th></tr>
        ${M.R0S.map(([d, r]) => `<tr><td>${d}</td><td>${r}</td><td>${pct(M.herd(r))}</td></tr>`).join('')}
      </table>
      <p>在圖中，每個鎮都從一個病例開始。接種率為 ${pct(M.TOWNS[0].vaccinated / M.TOWNS[0].n)} 時，它擴散到 ${M.TOWNS[0].infected} 人；接種率為 ${pct(M.TOWNS[1].vaccinated / M.TOWNS[1].n)} 時，它不會再感染任何人。</p>`,
    cam: { target: [ST.herd, 0.1, 0], az: 0, el: 6, dist: 34 }, lit: 'vaccinated', look: {}, scene: 'herd',
    fig: "兩個鎮，各有一例病例",
  },
  {
    kicker: "C3.2 · IB Biology", title: "人畜共患病與流行病", sub: "解讀疫情資料",
    body: `
      <p class="lede"><b>人畜共患病</b>是由其他動物傳給人類的傳染病。大多數新出現的傳染病都是人畜共患病。</p>
      <table class="data">
        <tr><th>人畜共患病</th><th>來源</th></tr>
        ${M.ZOONOSES.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>
      <p>人與動物之間的密切接觸會增加風險：農業養殖、野生動物貿易，以及砍伐森林。</p>
      <p><b>一條流行曲線。</b>圖中是一個簡單的模型（假設的）：${big(M.SIR.N)} 人，${M.SIR.I0} 個首發病例，<i>R</i><sub>0</sub> = ${M.SIR.R0}，每個病例有傳染性的時間為 ${M.SIR.days} 天，沒有控制措施。病例起初呈指數增長，大約每 ${f(M.DOUBLING, 1)} 天翻一倍；曲線在第 ${M.PEAK_DAY} 天達到峰值，約每天 ${big(Math.round(M.PEAK_CASES / 100) * 100)} 個新病例，此時已有很多人具有免疫力，每個病例感染的其他人少於一個；到最後共有 ${pct(M.ATTACK)} 人被感染。封鎖、保持距離與疫苗會降低有效的 <i>R</i>，使曲線變平。</p>
      <p><b>評估資料</b>，來自像 COVID-19 這樣的真實疫情：</p>
      <ul>
        <li><b>病死率</b>是死亡人數 ÷ 確診病例數：${big(M.CFR.deaths)} ÷ ${big(M.CFR.cases)} = ${f(M.CFR_PCT, 1)}%（假設的數字）。如果許多輕症病例從未被檢測，它就會高估每次感染的風險。</li>
        <li>死亡比感染滯後數週，所以死亡人數上升可能出現在病例數下降之後。</li>
        <li>病例數取決於做了多少檢測；超額死亡率（超出該季節通常水平的死亡）可以避免這種偏差。</li>
        <li>依人均比較，並且在增長呈指數時用對數座標。</li>
      </ul>`,
    cam: { target: [ST.epi, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'epicurve', look: {}, scene: 'epi',
    fig: "流行曲線",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const town = k => s => { const T = M.TOWNS[k]; return [['vaccinated', `${T.vaccinated} of ${T.n}`], ["至今感染人數", `${M.infectedBy(T, M.townStep(s.c))}`]]; };
export const PLATES = {
  bacteria: { text: "細菌：一種病原體。紅色凸起是抗原，即它們表面上被免疫系統識別為非己的分子。", facts: () => [['size', "1–5 µm"]] },
  antibodies: { text: "抗體：由漿細胞產生的 Y 形蛋白質。每個只結合一種抗原；因為有兩個結合位點，它們能把病原體聚集在一起。", facts: () => [["結合位點", `${M.AB.sites}`]] },
  phagocyte: { text: "一個吞噬細胞：它吞入病原體，在抗體標記過它們時更容易。", facts: () => [] },
  virus: { text: "一種病毒：蛋白質外殼中的遺傳物質，表面蛋白起抗原的作用。它只能在宿主細胞內複製。", facts: () => [['size', M.PATHOGENS[0][1]], ['examples', "流感病毒、麻疹病毒、HIV"]] },
  bacterium: { text: "一個以二分裂方式分裂的細菌。致病的細菌會損害細胞或釋放毒素。", facts: () => [['size', M.PATHOGENS[1][1]], ["分裂最快", `大約每 ${M.FISSION.minutes} min`]] },
  fungus: { text: "一個酵母，即單細胞真菌，正在出芽；其他真菌以細絲（菌絲）的形式生長。念珠菌會引起鵝口病。", facts: () => [['walls', 'chitin']] },
  protist: { text: "紅細胞內的瘧原蟲，即引起瘧疾的原生生物。它由蚊子傳播。", facts: () => [["宿主細胞", "紅血球"]] },
  skin: { text: "皮膚的外層：充滿角蛋白的死細胞，一道堅韌、防水並不斷脫落的屏障。", facts: () => [['secretion', 'sebum']] },
  skinbact: { text: "細菌落在皮膚上，但無法穿過完整的皮膚；它們隨死細胞一起脫落。", facts: () => [] },
  mucosa: { text: "黏膜：一層活的上皮，靠杯狀細胞的黏液保持濕潤。", facts: () => [['lines', "氣道、消化道、泌尿道與生殖道"]] },
  cilia: { text: "上皮細胞上的纖毛協調地呈波浪狀擺動，把黏液向上帶出氣道。", facts: () => [["每個循環的次數（圖中）", `${M.BAR.beat}`]] },
  mucus: { text: "黏液：黏稠，能困住微生物與灰塵；它還含有溶菌酶，能攻擊細菌的細胞壁。", facts: () => [] },
  wall: { text: "一條被割破的血管壁。它下面暴露出來的膠原是血小板黏附的地方。", facts: () => [] },
  platelets: { text: "血小板：細胞的碎片。在傷口處，它們黏附、形成栓子並釋放凝血因子。", facts: s => [['now', M.clotStep(s.c)], ["在血液中", `每 µL ${big(M.PLATELETS[0])}–${big(M.PLATELETS[1])} 個`]] },
  fibrin: { text: "纖維蛋白：由凝血酶把可溶的纖維蛋白原變成的不溶蛋白質絲。它們構成血凝塊的網。", facts: s => [['now', M.clotStep(s.c)]] },
  rbcs: { text: "紅細胞從旁流過；有些被纖維蛋白網困住，成為血凝塊的一部分。", facts: () => [] },
  bleed: { text: "血液從傷口流出，直到血凝塊把它封住。", facts: () => [] },
  neut: { text: "嗜中性球：最常見的白血球，一種細胞核分成幾葉的吞噬細胞。屬於先天免疫系統。", facts: () => [["佔白血球的比例", "約 50–70%"]] },
  macro: { text: "巨噬細胞：一種體積大、壽命長的吞噬細胞。吞入病原體後，它把病原體的抗原呈遞給輔助性 T 細胞。", facts: () => [['system', "先天免疫（並啟動適應性免疫）"]] },
  bcell: { text: "B 淋巴細胞：它把自己那一種抗體的拷貝作為受體帶在表面。", facts: () => [['system', 'adaptive']] },
  tcell: { text: "輔助性 T 淋巴細胞：它的受體識別巨噬細胞呈遞的抗原；然後它活化與之匹配的 B 細胞。", facts: () => [['system', 'adaptive']] },
  phagocyte2: { text: "一個吞噬細胞：它透過胞吞作用吞入細菌並把它消化掉。", facts: s => [['now', M.phagoStep(s.c)]] },
  pbact: { text: "細菌：憑藉表面的分子被識別為非己。", facts: s => [['now', M.phagoStep(s.c)]] },
  phagosome: { text: "吞噬體：細菌最終所在的囊泡，由吞噬細胞自己的膜形成。", facts: () => [] },
  plyso: { text: "溶小體：它們與吞噬體融合，釋放出消化細菌的水解酶。", facts: () => [] },
  pseudo: { text: "偽足：吞噬細胞的延伸部分，把細菌包住。", facts: () => [] },
  antibody: { text: "一個抗體：2 條重鏈與 2 條輕鏈，由二硫鍵連接。末端的可變區形成結合位點。", facts: () => [['chains', `${M.AB.chains}`], ["結合位點", `${M.AB.sites}`]] },
  antigen: { text: "匹配的抗原：它的形狀與電荷與結合位點吻合，所以能結合。", facts: () => [] },
  wrong: { text: "另一種抗原：它與這個抗體的結合位點不吻合，所以不能結合。另一種抗體則可以。", facts: () => [] },
  bcells: { text: "B 細胞，每個有不同的抗體受體（由末端的形狀表示）。只有一個與抗原吻合。", facts: () => [] },
  cantigen: { text: "抗原只與吻合的受體結合。", facts: () => [] },
  helper: { text: "一個輔助性 T 細胞，已被巨噬細胞呈遞的抗原活化，現在活化被選中的 B 細胞。", facts: () => [] },
  clone: { text: "殖株擴增：被活化的 B 細胞透過有絲分裂一次又一次地分裂；它所有的後代產生同一種抗體。", facts: s => [["至今分裂次數", `${M.cloneGen(s.c)}`], ['cells', `${M.cellsAfter(M.cloneGen(s.c))}`]] },
  plasma: { text: "漿細胞：充滿粗糙內質網，大量分泌抗體，幾天或幾週後死亡。", facts: () => [] },
  memoryc: { text: "記憶細胞：壽命長；第二次接觸時立即分裂，產生快速而強烈的應答。", facts: () => [] },
  response: { text: "抗體水平隨時間的變化（對數刻度，示意）。二次應答更快，而且大得多。", facts: s => { const d = M.memDay(s.c); return [['day', f(d, 0)], ['antibody', f(M.level(d), 0)]]; } },
  exposures: { text: "對同一種抗原的兩次接觸：一次感染，或一劑疫苗加一針加強針。", facts: () => [['first', `day ${M.MEM.p1[0]}`], ['second', `day ${M.MEM.p2[0]}`]] },
  tcell2: { text: "一個被 HIV 感染的輔助性 T 細胞，病毒通過它的 CD4 受體進入。它的 DNA 現在帶有病毒的基因。", facts: () => [] },
  virions: { text: "新的 HIV 顆粒從被感染的細胞出芽，每個都裹著一塊它的膜。", facts: () => [] },
  cd4curve: { text: "未經治療的 HIV 感染中，每 mm³ 血液裡的輔助性 T 細胞數（示意）：先快速下降，部分恢復，然後緩慢下降。", facts: s => { const y = M.hivYear(s.c); return [['year', f(y, 1)], ['count', `${Math.round(M.cd4(y))} 個/mm³`]]; } },
  aidsline: { text: `輔助性 T 細胞低於 ${M.HIV.aids} 個/mm³ 時，這個人就患有艾滋病：機會性感染站穩腳跟。`, facts: () => [["經過多久達到（圖中）", `約 ${Math.round(M.AIDS_YEAR)} 年`]] },
  dish: { text: "一培養皿同一種細菌，大多數對抗生素敏感。", facts: s => [['now', M.resStep(s.c)]] },
  sensitive: { text: "敏感細菌：抗生素殺死它們。", facts: () => [["一開始", `${M.RES.n - M.RES.resistant}`]] },
  resistantb: { text: "抗藥細菌：它們存活下來，沒有競爭者，於是繁殖。下一代群體是抗藥的。", facts: () => [["一開始", `${M.RES.resistant}`]] },
  antibiotic: { text: "抗生素從紙片向外擴散到瓊脂中。", facts: () => [] },
  vaccinated: { text: "接種過疫苗的人：有免疫力，所以既不會得病，也不會傳染給別人。", facts: s => [["A 鎮", town(0)(s)[1][1] + ' infected'], ["B 鎮", town(1)(s)[1][1] + ' infected']] },
  susceptible: { text: "易感者：沒有免疫力。他們是否會被傳染，取決於他們和一個病例之間站著誰。", facts: () => [] },
  infected: { text: "感染者把疾病傳給易感的鄰居。", facts: town(0) },
  recovered: { text: "康復者：此後（在這個模型中）有免疫力。", facts: () => [] },
  epicurve: { text: "一個簡單流行模型（假設，無控制措施）中的每日新增病例。陰影部分是至今的病例數。", facts: s => { const d = M.epiDay(s.c); return [['day', f(d, 0)], ["新增病例", big(M.epiAt(d))]]; } },
  peak: { text: "峰值：從這裡開始，每個病例感染的其他人少於一個，因為已經有這麼多人有免疫力。", facts: () => [['day', `${M.PEAK_DAY}`], ["新增病例", big(M.PEAK_CASES)]] },
};
