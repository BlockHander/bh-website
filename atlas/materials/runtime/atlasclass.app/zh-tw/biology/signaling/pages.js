// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => x.toLocaleString('en-US');
const G = M.GLU, P = M.PHASES, g1 = P[0], sp = P[1], g2 = P[2], mp = P[3];

export const PAGES = [
  {
    kicker: "第 4 章", title: "細胞通訊與細胞週期", sub: "訊號,以及訊號所引發的細胞分裂",
    body: `
      <p class="lede">細胞用分子彼此溝通。訊號抵達後,受體接住它,細胞內的一連串蛋白質再把訊號傳下去,直到有事情改變:基因被開啟、酵素開始作用、細胞進行分裂。</p>
      <p>在右邊,一個腎上腺素分子與肝細胞上的受體結合。細胞內每個蛋白質都會活化好幾個下一階段的蛋白質,所以表面的一個訊號,最後會變成數千個分解肝醣的活化酵素。</p>
      <p>本章會跟著這類訊號走:它們能傳多遠、受體如何把它們轉成反應、傳遞路徑壞掉時會發生什麼事,以及回饋如何讓身體維持穩定。接著談對生長與修復最重要的反應——細胞週期,以及控制它的訊號與檢查點。當這些控制失靈,結果就是癌症。</p>`,
    cam: { target: [ST.path - 0.6, 0.6, 0], az: 18, el: 12, dist: 38 }, lit: 'targets', look: {}, scene: 'path',
    fig: "一種訊號,多種反應",
  },
  {
    kicker: '4.1', title: "細胞通訊", sub: "透過接觸、局部作用與遠距作用",
    body: `
      <p class="lede">訊號是一個細胞釋出、另一個細胞偵測的分子(<b>配體</b>)。依訊號必須傳多遠,可分為三種。</p>
      <p><b>直接接觸。</b>動物細胞以<b>間隙連接</b>相連,植物細胞以<b>胞間連絲</b>相連,它們共用細胞質:離子和小分子可直接通過。細胞也能靠接觸傳遞訊號,即一個細胞表面的蛋白質與另一個細胞的受體結合。呈現抗原的免疫細胞就是這樣活化輔助型 T 細胞。</p>
      <p><b>局部訊號傳遞。</b>細胞分泌局部調節物,擴散到附近的細胞(旁分泌訊號)。生長因子以這種方式作用,胚胎中的形態發生素則告訴細胞自己所在的位置。在突觸,神經元把神經傳遞物質釋放過狹窄的間隙,作用於單一目標。細菌也會釋放訊號:當細胞數量夠多,訊號達到閾值,整個族群就會一起反應(<b>群體感應</b>)。</p>
      <p><b>長距離訊號傳遞。</b>內分泌細胞把<b>激素</b>釋放到血液中,由血液送到全身:胰島素、人類生長激素、甲狀腺素、睪固酮和雌激素。植物則透過維管束組織傳送激素,或像乙烯一樣經由空氣傳送。</p>
      <p>訊號會到達許多細胞,但只有具備對應<b>受體</b>的細胞才會反應。圖中,激素經過沒有受體的細胞,卻作用於有受體的那一個。</p>`,
    cam: { target: [ST.comm, -0.4, 0], az: 0, el: 5, dist: 46 }, lit: 'local', look: {}, scene: 'comm',
    fig: "三種距離",
  },
  {
    kicker: '4.2', title: "訊號轉導簡介", sub: "接收、轉導、反應",
    body: `
      <p class="lede">每條訊號傳遞路徑都有三個階段。<b>接收</b>:配體與受體結合。<b>傳導</b>:受體改變形狀,並把訊號經由一系列分子傳下去。<b>反應</b>:細胞做出某種動作。</p>
      <p>受體是一種蛋白質,它的結合位置與配體的形狀和電荷相契合,就像酵素的活性位置契合受質一樣。這就是為什麼訊號只作用於具有其受體的細胞,也是為什麼形狀相似的分子可以阻斷或模擬它。</p>
      <p>受體位於何處,取決於配體:</p>
      <table class="data">
        <tr><th>配體</th><th>例子</th><th>受體</th></tr>
        <tr><td>極性或大分子</td><td>腎上腺素、胰島素、大多數胜肽</td><td>位於質膜上,結合位置朝外</td></tr>
        <tr><td>小分子、非極性</td><td>類固醇激素(睪固酮、雌激素)、甲狀腺素</td><td>位於細胞質或細胞核中</td></tr>
      </table>
      <p>在左邊,水溶性配體無法穿過雙層膜;它與膜受體結合,受體的形狀改變後傳到細胞內的傳遞蛋白。在右邊,類固醇擴散穿過雙層膜,與細胞質中的受體結合,這一對分子再進入細胞核,成為開啟基因的<b>轉錄因子</b>。</p>
      <p>反應包括基因表現、酵素活性、細胞骨架的改變,以及細胞分裂和細胞死亡。許多路徑透過<b>蛋白質修飾</b>達成,最常見的是一個接一個蛋白質加上磷酸基。</p>`,
    cam: { target: [ST.recv, 0.5, 0], az: 12, el: 10, dist: 33 }, lit: 'receptor', look: {}, scene: 'recv',
    fig: "受體的兩種位置",
  },
  {
    kicker: '4.3', title: "訊號轉導路徑", sub: "第二傳訊者、激酶與放大作用",
    body: `
      <p class="lede">腎上腺素(adrenaline)告訴肝細胞釋出葡萄糖。它從不進入細胞;是一連串蛋白質把它的訊息帶進去。</p>
      <p>腎上腺素與<b>G 蛋白偶聯受體</b>(GPCR)結合,這種受體七次穿過細胞膜。受體改變形狀,活化<b>G 蛋白</b>,G 蛋白以 GTP 換下 GDP,並啟動<b>腺苷酸環化酶</b>。這個酵素把 ATP 變成環狀 AMP(<b>cAMP</b>),它是一種<b>第二傳訊者</b>:分子小、生成快,並在細胞質中擴散。(Ca<sup>2+</sup> 和 IP<sub>3</sub> 是其他路徑中的第二傳訊者。)</p>
      <p>cAMP 活化<b>蛋白激酶 A</b>。<b>激酶</b>把 ATP 的磷酸基轉移到另一個蛋白質上,改變它的形狀和活性。激酶使激酶磷酸化,這就是<b>磷酸化級聯</b>,直到最後一個激酶活化肝醣磷酸化酶,由它從肝醣上切下葡萄糖。<b>磷酸酶</b>會移除磷酸基,所以訊號停止時,路徑就關閉。</p>
      <p><b>放大作用。</b>每一步都會活化許多個下一階段的分子。各步驟的數值如下:</p>
      <table class="data">
        <tr><th>一個腎上腺素分子產生</th><th>分子數</th></tr>
        ${M.AMP_STEPS.map(([w, n]) => `<tr><td>${w}</td><td>${big(n)}</td></tr>`).join('')}
      </table>
      <p>各步的增益會相乘:${tex.inline(String.raw`${M.AMP.gPerR}\times${M.AMP.campPerAC}\times${M.AMP.pkaPerCamp}\times${M.AMP.phkPerPKA}\times${M.AMP.phPerPhk}\times${M.AMP.g1pPerPh} = ${M.AMP_TOTAL / 10 ** Math.floor(Math.log10(M.AMP_TOTAL))}\times10^{${Math.floor(Math.log10(M.AMP_TOTAL))}}`)}。多步驟的級聯也提供更多調節訊號的環節,並讓一個訊號分支到多種反應。</p>
      <p>其他受體的運作方式不同。<b>受體酪胺酸激酶</b>在配體結合時成對聚合並使自身磷酸化,同時啟動數條路徑。<b>配體閘控離子通道</b>則會打開,讓離子通過。</p>`,
    cam: { target: [ST.path - 0.6, 0.8, 0], az: -8, el: 6, dist: 36 }, lit: 'camp', look: {}, scene: 'path',
    fig: "腎上腺素級聯反應",
  },
  {
    kicker: '4.3', title: "訊號轉導路徑的改變", sub: "突變、藥物與毒素",
    body: `
      <p class="lede">反應的好壞取決於路徑中的每一個環節。無論是突變或化學物質,只要改變任一成分,反應就會跟著改變。</p>
      <p>在右邊,同一條路徑的三個複本接收相同的配體脈衝(灰色曲線):</p>
      <table class="data">
        <tr><th>路徑</th><th>改變了什麼</th><th>反應</th></tr>
        <tr><td>正常</td><td>沒有改變</td><td>配體結合時開啟,之後關閉</td></tr>
        <tr><td>受體被阻斷</td><td>拮抗劑佔據結合位置</td><td>無論配體多少都沒有反應</td></tr>
        <tr><td>傳遞蛋白持續活化</td><td>突變使傳遞蛋白保持活化</td><td>不論有沒有配體都一直開啟</td></tr>
      </table>
      <p><b>突變。</b>受體結合區域的改變可能使它無法與配體結合;其他部位的改變則可能讓它在完全沒有配體時也持續傳送訊號。無法再關閉的傳遞蛋白會不斷告訴細胞分裂;這類突變的 Ras 蛋白見於許多癌症。</p>
      <p><b>化學物質。</b><b>拮抗劑</b>與受體結合但不活化它:乙型阻斷劑佔據心臟上的腎上腺素受體而降低血壓,抗組織胺則阻斷組織胺受體。<b>促效劑</b>則模擬配體。霍亂毒素會改變腸道細胞中的 G 蛋白,使它一直保持活化;cAMP 維持在高濃度,細胞向外排出 Cl<sup>−</sup>,水也隨之流出,造成嚴重腹瀉。</p>
      <p>疾病也遵循同樣的邏輯:在第 2 型糖尿病中,目標細胞對胰島素反應微弱,所以訊號雖已送出,反應卻不足。</p>`,
    cam: { target: [ST.change, 0.6, 0], az: 0, el: 5, dist: 43 }, lit: 'stuck', look: {}, scene: 'change',
    fig: "一條路徑,三種影響方式",
  },
  {
    kicker: '4.4', title: "負回饋", sub: "變化會觸發自身的修正",
    body: `      <p class="lede">在<b>負回饋</b>中,反應會對抗引起它的變化,使系統回到<b>設定點</b>。身體就是靠它讓血糖、體溫和水分平衡幾乎維持不變:這就是<b>恆定性</b>。</p>
      <p>餐後,血糖上升。胰臟中的 β 細胞偵測到後釋放<b>胰島素</b>。胰島素向肝、肌肉和脂肪細胞發出訊號,使它們吸收葡萄糖,並使肝將葡萄糖儲存為肝醣,於是血糖回降。當血糖低於設定點時,α 細胞釋放<b>升糖素</b>,肝分解肝醣,血糖再度上升。</p>
      <table class="data">
        <tr><th>餐後分鐘數</th>${M.GLU_ROWS.map(r => `<td>${r[0]}</td>`).join('')}</tr>
        <tr><th>血糖 (mg/dL)</th>${M.GLU_ROWS.map(r => `<td>${r[1]}</td>`).join('')}</tr>
        <tr><th>胰島素 (µU/mL)</th>${M.GLU_ROWS.map(r => `<td>${r[2]}</td>`).join('')}</tr>
      </table>
      <p>血糖在餐後約 ${Math.round(M.GLU_PEAK_T)} 分鐘達到高峰,到 ${G.ts[4]} 分鐘時又接近 ${G.set} mg/dL。胰島素隨血糖上升,血糖回復後便下降:這種校正會自行關閉。</p>
      <p><b>當回饋迴路失靈。</b>在第 1 型糖尿病中,β 細胞遭到破壞,無法製造胰島素(灰色曲線):血糖一開始就高,而且持續偏高。在葛瑞夫茲氏病中,抗體像甲狀腺自身的調節激素一樣刺激甲狀腺;甲狀腺製造越來越多的激素,卻再也無法關閉對它的刺激。</p>`,
    cam: { target: [ST.neg + 0.4, 0, 0], az: 0, el: 3, dist: 33 }, lit: 'glucose', look: {}, scene: 'neg',
    fig: "餐後的血糖",
  },
  {
    kicker: '4.4', title: "正回饋", sub: "變化會促使自身進一步擴大",
    body: `      <p class="lede">在<b>正回饋</b>中,反應會放大引起它的變化,使系統離原來的狀態越來越遠。它用於必須迅速完成的事件,而且需要迴路之外的因素來終止它。</p>
      <p><b>分娩。</b>胎兒的頭部撐開子宮頸。神經向大腦傳遞訊號,腦下垂體後葉釋放<b>催產素</b>。催產素使子宮收縮得更強,使子宮頸被撐得更開,進而釋放更多催產素。圖中每次收縮是前一次的 ${M.POS.gain} 倍。胎兒娩出後,撐開的刺激消失,迴路隨之停止。</p>
      <p><b>哺乳。</b>嬰兒吸吮會引發使乳汁釋出的激素,於是吸吮得更多;斷奶則使其結束。<b>果實成熟。</b>成熟的果實會產生乙烯氣體,加速自身及鄰近果實的成熟。<b>血液凝固。</b>傷口處的血小板釋放化學物質,吸引更多血小板,直到傷口封住為止。</p>
      <table class="data">
        <tr><th></th><th>負回饋</th><th>正回饋</th></tr>
        <tr><td>反應</td><td>對抗變化</td><td>加強變化</td></tr>
        <tr><td>結果</td><td>在設定點附近保持穩定</td><td>快速且完成的變化</td></tr>
        <tr><td>例子</td><td>血糖、體溫</td><td>分娩、哺乳、果實成熟</td></tr>
      </table>`,
    cam: { target: [ST.pos + 2.0, 2.3, 0], az: 0, el: 3, dist: 37 }, lit: 'loop', look: {}, scene: 'pos',
    fig: "拉伸、催產素、收縮",
  },
  {
    kicker: '4.5', title: "細胞週期", sub: "間期,接著細胞分裂",
    body: `      <p class="lede"><b>細胞週期</b>是細胞從一次分裂到下一次分裂之間的生命歷程。其中大部分是<b>間期</b>,細胞在此時生長並複製 DNA;短暫的<b>分裂期(M 期)</b>則使細胞分裂。</p>
      <table class="data">
        <tr><th>時期</th><th>發生的事</th><th>小時</th></tr>
        ${P.map(p => `<tr><td>${p.name}</td><td>${p.what}</td><td>${p.h}</td></tr>`).join('')}
      </table>
      <p>對於培養中的人類細胞,整個週期約需 ${M.CYCLE_H} 小時,其中 ${g1.h + sp.h + g2.h} 為間期。圖上,每個細胞的 DNA 量在 S 期從 2C 倍增為 4C,在 G<sub>2</sub> 期和有絲分裂期間維持 4C,當一個細胞變成兩個時減半。</p>
      <p>S 期之後,人類細胞的 ${M.HUMAN.n2} 條染色體,每一條都是兩條相同的<b>姊妹染色分體</b>,在著絲點相連:${M.HUMAN.n2} 條染色體,${2 * M.HUMAN.n2} 條染色分體。有絲分裂使每對中的一條分給每個子細胞,所以兩者都得到 ${M.HUMAN.n2},並且在遺傳上與親代細胞相同。有絲分裂使身體生長、修復組織,也是許多生物行無性生殖的方式。</p>
      <p><b>G<sub>0</sub> 期。</b>特化的細胞常會離開細胞週期,不再分裂。大多數成熟的神經細胞和肌肉細胞停留在 G<sub>0</sub> 期;肝細胞在肝受傷時可以重新進入細胞週期。</p>
      <p><b>從快照推算時間。</b>在一個分裂中的細胞樣本裡,各時期細胞所占的比例,就是細胞週期花在該時期的比例。若 ${M.MI.cells} 個細胞中有 ${M.MI.inM} 個處於有絲分裂期,則 M 期長 ${M.MI.inM}/${M.MI.cells} × ${M.CYCLE_H} h = ${f(M.MI.inM / M.MI.cells * M.CYCLE_H)} h。</p>`,
    cam: { target: [ST.cycle, 0.8, 0], az: 0, el: 3, dist: 37 }, lit: 's', look: {}, scene: 'cycle',
    fig: "細胞週期與每個細胞的 DNA 量",
  },
  {
    kicker: '4.5', title: "有絲分裂", sub: "複製、排列、分離",
    body: `
      <p class="lede">有絲分裂讓每個子細胞各得到一份完整的基因體。它依序進行:在 S 期已<b>複製</b>的染色體先濃縮,在細胞中央<b>排列</b>,然後<b>分離</b>到兩端。</p>
      <p>右邊的細胞為 2<i>n</i> = ${M.MIT.n2}:有兩對同源染色體,紅色來自一方親代,藍色來自另一方。這是連續的過程;通常的名稱只是標示其各個階段。</p>
      <p><b>前期。</b>染色質濃縮成緊密的染色體,每條由兩條姊妹染色分體組成。核膜瓦解,兩個中心體彼此分開,在它們之間長出由微管組成的<b>紡錘體</b>。</p>
      <p><b>中期。</b>來自相對兩極的微管附著在每條染色體的著絲點上,各連接一條姊妹染色分體,染色體排列在<b>中期板</b>上。</p>
      <p><b>後期。</b>姊妹染色分體分離,被拉向相反的兩極。此時每條染色分體本身就是一條染色體:在這一刻,細胞含有 ${2 * M.MIT.n2}。</p>
      <p><b>末期與細胞質分裂。</b>每一組染色體周圍形成核膜,染色體鬆開。<b>細胞質分裂</b>把細胞質分開:動物細胞在分裂溝處向內縊縮成兩個;植物細胞則在中間形成細胞板。</p>
      <table class="data">
        <tr><th></th><th>染色體</th><th>染色分體(DNA 分子)</th></tr>
        <tr><td>G<sub>1</sub></td><td>${M.MIT.n2}</td><td>${M.MIT.n2}</td></tr>
        <tr><td>G<sub>2</sub> 到中期</td><td>${M.MIT.n2}</td><td>${2 * M.MIT.n2}</td></tr>
        <tr><td>後期</td><td>${2 * M.MIT.n2}</td><td>${2 * M.MIT.n2}</td></tr>
        <tr><td>每個子細胞</td><td>${M.MIT.n2}</td><td>${M.MIT.n2}</td></tr>
      </table>
      <p>AP 考試考的是這些事件的順序(複製、排列、分離)以及各自達成的作用,而不是各個時期的名稱。</p>`,
    cam: { target: [ST.mitosis, 0.4, 0], az: 0, el: 3, dist: 28 }, lit: 'chromosomes', look: {}, scene: 'mitosis',
    fig: "有絲分裂,2n = 4",
  },
  {
    kicker: '4.6', title: "細胞週期的調控", sub: "檢查點、細胞週期蛋白與 CDK",
    body: `      <p class="lede">細胞只在該分裂時才分裂。在<b>檢查點</b>,細胞週期會暫停,直到條件適當為止。</p>
      <table class="data">
        <tr><th>檢查點</th><th>檢查的問題</th></tr>
        ${M.CHECKS.map(k => `<tr><td>${k.name}</td><td>${k.asks}</td></tr>`).join('')}
      </table>
      <p>未通過 G<sub>1</sub> 檢查點的細胞不會進入 S 期;它可能進入 G<sub>0</sub> 期。未通過 M 檢查點的細胞會停在中期,因此不會遺失任何染色體。</p>
      <p><b>週期蛋白與 CDK。</b><b>週期蛋白依賴性激酶</b>(CDK)在整個細胞週期中都存在,但只有與<b>週期蛋白</b>結合時才有活性。週期蛋白在整個間期持續合成(紅色曲線),並在有絲分裂時被分解。當累積了足夠的週期蛋白後,週期蛋白–CDK 複合體會使一些蛋白質磷酸化,帶動細胞進入下一階段。觸發有絲分裂的複合體是 <b>MPF</b>(藍色)。當週期蛋白在後期被分解時,MPF 隨之關閉,細胞便能完成分裂。</p>
      <p>來自外部的訊號也在此處介入。<b>生長因子</b>,例如傷口處的血小板衍生生長因子,會與受體結合並啟動一條路徑,使週期蛋白量升高,推動細胞通過 G<sub>1</sub> 檢查點。</p>`,
    cam: { target: [ST.reg, 0.6, 0], az: 0, el: 3, dist: 37 }, lit: 'cyclin', look: {}, scene: 'reg',
    fig: "兩個週期中的細胞週期蛋白、CDK 與 MPF",
  },
  {
    kicker: '4.6', title: "癌症與細胞凋亡", sub: "當調控失靈時",
    body: `      <p class="lede">干擾細胞週期可能有兩種結果:一是細胞在不該分裂時分裂,二是細胞被促使死亡。</p>
      <p><b>癌症</b>是不受控制的細胞分裂,由調控細胞週期的基因發生突變所引起。培養皿中的正常細胞在彼此接觸時會停止分裂(<b>密度依賴性抑制</b>),並且只在附著於表面時才分裂(<b>貼附依賴性</b>)。癌細胞無視這兩項限制,堆疊成腫瘤。</p>
      <p>涉及兩類基因。<b>原致癌基因</b>編碼促進分裂的蛋白質,例如生長因子受體和傳遞蛋白;使其過度活躍的突變會形成<b>致癌基因</b>,就像一直被踩住的油門。<b>腫瘤抑制基因</b>則編碼煞車。其中最著名的 <b>p53</b> 會在 DNA 受損時使細胞週期停止,若損傷無法修復,便啟動細胞凋亡。癌症通常需要同一細胞株中發生數個這類突變。</p>
      <p><b>細胞凋亡</b>是程序性細胞死亡。細胞縮小,DNA 被切碎,並裂解成被膜包住的碎片,由其他細胞吞噬,不會使內容物溢入組織。它能清除受損的細胞,也能塑造身體:在人類胚胎中,它會移除指間的組織。</p>
      <p><b>倍增。</b>一個癌細胞培養物每 ${M.GROW.td} 小時倍增一次,起始為 ${big(M.GROW.n0)} 個細胞:</p>
      <table class="data">
        <tr><th>小時</th>${M.GROW.hours.map(h => `<td>${h}</td>`).join('')}</tr>
        <tr><th>細胞數</th>${M.GROW.hours.map(h => `<td>${big(M.cancerCount(h))}</td>`).join('')}</tr>
      </table>
      <p>${tex.inline(String.raw`N = N_0 \cdot 2^{t/T_d}`)}:經過 ${M.GROW.hours[4]} h,倍增 ${M.GROW.hours[4] / M.GROW.td} 次,細胞數為原來的 ${big(M.cancerCount(M.GROW.hours[4]) / M.GROW.n0)} 倍。</p>`,
    cam: { target: [ST.cancer, 0.4, 0], az: 16, el: 34, dist: 24 }, lit: 'clone', look: {}, scene: 'cancer',
    fig: "一個腫瘤,以及一個死亡的細胞",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const on = x => x > 0.5 ? 'on' : 'off';
export const PLATES = {
  contact: { text: "間隙連接是連接兩個動物細胞細胞質的蛋白質通道;胞間連絲在植物細胞之間具有相同的功能。離子和小分子可直接通過。", facts: () => [['distance', "相鄰的細胞"], ['example', "心肌細胞一起收縮"]] },
  touch: { text: "不經通道的接觸式傳訊:一個細胞表面的分子與另一個細胞的受體結合。抗原呈現細胞就是以這種方式活化輔助型 T 細胞。", facts: () => [['distance', "相互接觸的細胞"], ['example', "免疫細胞"]] },
  local: { text: "細胞分泌局部調節物質,擴散到附近帶有其受體的細胞。它很快就被吸收或分解,所以只在附近起作用。", facts: () => [['distance', 'micrometres'], ['examples', "生長因子、神經傳遞物質、形態發生素"]] },
  endocrine: { text: "內分泌細胞把激素釋放到血液中,由血液送往全身;只有帶有其受體的細胞才會回應。", facts: () => [['distance', "全身"], ['examples', "胰島素、生長激素、甲狀腺激素、睪固酮、雌激素"]] },
  membrane: { text: "磷脂雙層:極性頭部在外,非極性尾部在內。極性分子和大型訊號分子無法穿過,所以它們的受體位於膜上。", facts: () => [] },
  receptor: { text: "膜受體在細胞外結合配體並改變形狀。這個變化傳到細胞內,活化第一個傳遞蛋白。", facts: s => [["配體已結合", on(M.recvBound(M.local(s, M.RECV)))], ['relay', on(M.recvBound(M.local(s, M.RECV)))]] },
  ligand: { text: "訊號分子。它的形狀和電荷與受體的結合位置相契合,就像受質與酵素契合一樣。它可逆地結合,之後會離開。", facts: s => [['bound', on(M.recvBound(M.local(s, M.RECV)))]] },
  steroid: { text: "類固醇激素分子小且非極性,所以能擴散穿過雙層膜。睪固酮和雌激素就是這樣作用的。", facts: () => [['receptor', "細胞內"]] },
  intracellular: { text: "細胞內受體在細胞質或細胞核中與激素結合。兩者一起作為轉錄因子,開啟或關閉基因。", facts: () => [['response', "基因表現的改變"]] },
  dna: { text: "激素–受體複合體結合到基因附近的 DNA,增強其轉錄:產生更多 mRNA(紅色),再產生更多蛋白質。", facts: () => [] },
  pmem: { text: "肝細胞的細胞膜,受體、G 蛋白和腺苷酸環化酶位於膜中或膜的內側表面。", facts: () => [] },
  gpcr: { text: "G 蛋白偶聯受體:一個蛋白質七次穿過細胞膜。結合腎上腺素會改變其形狀,並活化細胞內的 G 蛋白。", facts: s => [["配體已結合", on(M.smooth(M.local(s, M.PATH), ...M.PATH.bind) * M.pathOn(M.local(s, M.PATH)))]] },
  epi: { text: "腎上腺素,第一信使。它是極性分子,留在細胞外,透過其受體作用。", facts: () => [["製造者:", "腎上腺"], ["對肝臟的作用", "釋放葡萄糖"]] },
  gprotein: { text: "G 蛋白:釋出 GDP 並結合 GTP 時被開啟,水解 GTP 時被關閉。它的 α 次單元沿著膜滑向腺苷酸環化酶。", facts: s => { const t = M.local(s, M.PATH); return [['state', M.smooth(t, ...M.PATH.gprot) * M.pathOn(t) > 0.5 ? "活化(GTP)" : "未活化(GDP)"]]; } },
  ac: { text: "腺苷酸環化酶,膜上的一種酵素。被 G 蛋白開啟後,它把 ATP 轉變成大量的 cAMP 分子。", facts: () => [['makes', "由 ATP 生成 cAMP"], [`每個酶產生的 cAMP(模型)`, `${M.AMP.campPerAC}`]] },
  camp: { text: "環腺苷酸,一種第二信使:分子小、生成快且數量多,能在細胞質中擴散並活化蛋白質激酶 A。訊號停止時,磷酸二酯酶會將它分解。", facts: s => [['level', `峰值的 ${Math.round(100 * M.campOn(M.local(s, M.PATH)))}%`]] },
  k1: { text: "蛋白質激酶 A,由 cAMP 使其釋出。激酶把磷酸基從 ATP 轉移到另一個蛋白質上,將它開啟。", facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 0) * 1)} / 1`]] },
  k2: { text: "下一層激酶,每一個都被上一層的激酶磷酸化(黑色小珠)。圖中每個激酶活化三個。", facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 1) * 3)} / 3`]] },
  k3: { text: "第三層:由頂端的一個激酶產生九個激酶。磷酸酶會移除磷酸基,所以訊號結束時,這個級聯反應會重設。", facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 2) * 9)} / 9`]] },
  targets: { text: "目標:肝糖磷酸化酶,它從肝糖上切下葡萄糖單位。表面上一個訊號,卻有許多酵素在作用:這就是訊號放大。", facts: s => [['active', `${Math.round(M.tierOn(M.local(s, M.PATH), 3) * 27)} / 27`], ["圖中的增益", '3 × 3 × 3 = 27']] },
  normal: { text: "運作中的路徑:傳遞只在配體結合時活躍,反應隨訊號上升或下降。", facts: s => [['ligand', on(M.ligandIn(M.local(s, M.CHANGE)))], ['relay', on(M.ligandIn(M.local(s, M.CHANGE)))]] },
  blocked: { text: "拮抗劑占據結合位置。配體無法結合,所以沒有反應,就像 β 阻斷劑占據腎上腺素的受體一樣。", facts: s => [['ligand', on(M.ligandIn(M.local(s, M.CHANGE)))], ['relay', 'off']] },
  stuck: { text: "突變的傳遞蛋白無法自行關閉。不論有無訊號,反應一直開啟。突變的 Ras 蛋白在許多癌症中就是這樣。", facts: s => [['ligand', on(M.ligandIn(M.local(s, M.CHANGE)))], ['relay', 'on']] },
  range: { text: `血糖的正常空腹範圍,約 ${G.lo}–${G.hi} mg/dL,設定點為 ${G.set} mg/dL。`, facts: () => [["設定值", `${G.set} mg/dL`]] },
  glucose: { text: "餐後血糖:隨著糖被吸收而上升,然後胰島素使它回到設定點。這是負回饋。", facts: s => { const t = M.gluT(s); return [['time', `${Math.round(t)} min`], ['glucose', `${Math.round(M.glucose(t))} mg/dL`]]; } },
  insulin: { text: "胰島素,來自胰臟的 β 細胞。它隨血糖上升而增加,並通知肝、肌肉和脂肪細胞吸收葡萄糖;血糖回復後它就下降。", facts: s => { const t = M.gluT(s); return [['time', `${Math.round(t)} min`], ['insulin', `${Math.round(M.insulin(t))} µU/mL`]]; } },
  diabetes: { text: "沒有胰島素(第 1 型糖尿病)時,沒有訊號通知細胞吸收葡萄糖:血糖一開始就偏高,餐後攀升,並持續偏高。", facts: s => { const t = M.gluT(s); return [['glucose', `${Math.round(M.diabetic(t))} mg/dL`]]; } },
  loop: { text: "正回饋迴路:每一步都更強烈地推動下一步,所以訊號每繞一圈就增強,直到分娩才打斷這個迴路。", facts: s => { const t = M.posT(s); return t < M.POS.n * M.POS.per ? [['contraction', `${M.pulseNo(t)} of ${M.POS.n}`], ['strength', `第一次的 ${f(M.POS.gain ** (M.pulseNo(t) - 1), 2)} 倍`]] : [['loop', "停止:分娩"]]; } },
  contractions: { text: `子宮收縮,圖中每次收縮的強度是前一次的 ${M.POS.gain} 倍。`, facts: s => [['now', `${f(M.contraction(M.posT(s)), 2)}`]] },
  oxytocin: { text: "催產素,在子宮頸被拉伸時由腦下垂體後葉釋出。它增強收縮,而收縮又使子宮頸被拉伸得更多。", facts: s => [['level', f(M.oxy(M.posT(s)), 2)]] },
  g1: { text: `G1 期:細胞生長、製造蛋白質和胞器,並執行其功能。此處約 ${g1.h} 小時。G1 期末的檢查點決定細胞是否分裂。`, facts: () => [['DNA', '2C']] },
  s: { text: `S 期:每條染色體都被複製,所以每個細胞的 DNA 量從 2C 加倍為 4C。此處約 ${sp.h} 小時。`, facts: s => { const h = M.cycleH(s); return [["目前的 DNA", `${f(M.dnaC(h), 2)}C`]]; } },
  g2: { text: `G2 期:繼續生長,並製造分裂所需的蛋白質。約 ${g2.h} 小時。DNA 維持 4C。`, facts: () => [['DNA', '4C']] },
  m: { text: `M 期:有絲分裂分裂細胞核,細胞質分裂則分開細胞質。約 ${mp.h} 小時,是最短的時期。`, facts: () => [['DNA', "4C,然後每個子細胞 2C"]] },
  g0: { text: "G0 期:位於細胞週期之外的不分裂狀態。大多數成熟的神經和肌肉細胞處於此期;有些細胞,如肝細胞,受到訊號時會回到 G1 期。", facts: () => [] },
  hand: { text: "一個細胞走完它的週期。", facts: s => { const h = M.cycleH(s); return [['hour', f(h % M.CYCLE_H)], ['phase', P[M.phaseAt(h)].plain]]; } },
  dnaC: { text: "每個細胞的 DNA 量:G1 期為 2C,隨 DNA 複製在 S 期上升,G2 期和有絲分裂時為 4C,每個子細胞為 2C。", facts: s => { const h = M.cycleH(s); return [['hour', f(h)], ['DNA', `${f(M.dnaC(h), 2)}C`]]; } },
  cellm: { text: "細胞膜。在動物細胞中,一圈肌動蛋白絲在分裂溝處把它向內縊縮,直到分成兩個細胞。", facts: s => [['cells', `${M.counts(M.mitT(s)).cells}`]] },
  chromosomes: { text: "兩對同源染色體:每位親代各提供一長一短的染色體(紅色、藍色)。在後期之前,每條染色體都由兩條姊妹染色分體組成。", facts: s => { const c = M.counts(M.mitT(s)); return [["細胞中的染色體", `${c.chromosomes}`], ['chromatids', `${c.chromatids}`]]; } },
  spindle: { text: "微管從兩個中心體長出。它們從兩側附著在每條染色體的著絲點上,使染色體排列整齊,然後縮短,把姊妹染色分體拉開。", facts: () => [] },
  envelope: { text: "有絲分裂開始時,核膜破裂成碎片,使紡錘體能接觸到染色體,結束時在每組染色體周圍重新形成。", facts: () => [] },
  plate: { text: "中期板:位於兩極中間的平面,染色體在此排列,每條姊妹染色分體各朝向一極。", facts: () => [] },
  cyclin: { text: "週期蛋白在整個間期穩定地合成,並在有絲分裂時被分解,所以它的濃度每個週期升降一次。", facts: s => { const h = M.regH(s); return [['hour', f(h % M.CYCLE_H)], ['cyclin', f(M.cyclin(h), 2)]]; } },
  cdk: { text: "週期蛋白依賴性激酶:它的濃度保持不變,但只有與週期蛋白結合時才有活性。", facts: () => [['level', `${M.REG.cdk} (constant)`]] },
  mpf: { text: "MPF,觸發有絲分裂的週期蛋白–CDK 複合體。只有在週期蛋白濃度高時才有活性;它使讓染色體濃縮並使核膜瓦解的蛋白質磷酸化。", facts: s => { const h = M.regH(s); return [['activity', f(M.mpf(h), 2)]]; } },
  checkpoints: { text: "檢查點位於 G1 期末、G2 期末和中期。只有每個檢查點都通過,週期才會繼續。", facts: () => M.CHECKS.map(k => [k.name.replace(/<\/?sub>/g, ''), k.asks]) },
  tissue: { text: "正常細胞形成單層,與鄰近細胞接觸時就停止分裂(密度依賴性抑制)。", facts: () => [] },
  clone: { text: "細胞週期調控發生突變的細胞會一再分裂,無視鄰近細胞,它的後代堆積成腫瘤。", facts: s => [["選殖群中的細胞", `${M.cloneSize(M.cloneT(s))}`]] },
  apoptosis: { text: "細胞凋亡:受損的細胞縮小並碎裂成有膜包覆的片段,由鄰近細胞吞噬。它的內容物不會外洩。", facts: () => [] },
};
