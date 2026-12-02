// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US'), f1 = x => x.toFixed(1), f3 = M.f3, pct = x => `${f1(x)}%`;
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = X => ({ target: [X, 0, 0.6], az: 0, el: 62, dist: 96 });
const EASEL = X => ({ target: [X, 0.6, -2.4], az: 0, el: 54, dist: 104 });
const by = (rows, k) => Object.fromEntries(rows.map(r => [r[k], r])), H = by(M.HDI8, 'name'), Wn = by(M.WOMEN, 'name'), S = by(M.SECTORS, 'name');
const T = { ...by(M.TAKEOFF, 'name'), ...by(M.TAKEOFF, 'country') };
const cu = M.INDUSTRY.copper, dr = M.INDUSTRY.drinks;
const cuP = M.weberPoint(cu.wA, cu.wB, cu.wC), drP = M.weberPoint(dr.wA, dr.wB, dr.wC);
const cuCost = M.weberCost(cuP, cu.wA, cu.wB, cu.wC), drCost = M.weberCost(drP, dr.wA, dr.wB, dr.wC);
const R = M.RICARDO, opp = M.opp;
const blocList = b => b.members.length;
const tierN = k => M.tierCount(M.COVER.to, k), tierN0 = k => M.tierCount(M.COVER.from, k);

export const PAGES = [
  {
    kicker: "第 7 章", title: "工業與經濟發展", sub: "產業部門、發展指標與世界經濟",
    body: `
      <p class="lede">兩個半世紀以前,地球上幾乎每個人都務農,最富有的國家也許只比最貧窮的國家富有幾倍。工業從英國開始,改變了這一切:它使某些地方遠比其他地方富有,然後在最近五十年,把工廠、辦公室和客服中心散布到世界各地。</p>
      <p>本單元探討地理學家如何衡量這種不均衡、為什麼會有這種不均衡,以及各地如何試圖改變自己在世界經濟中的位置。它從工業革命及其擴散開始;說明經濟的各個部門以及工廠的區位;陳述發展的衡量指標,包括女性在其中地位的指標;比較試圖解釋發展的各種理論;並追蹤貿易、世界經濟的機構,以及工業從舊核心轉移到亞洲與拉丁美洲,最後以永續發展作結。</p>
      <p>這張圖是每個國家的<b>人類發展指數</b>(聯合國開發計畫署對健康、教育與收入的衡量),從 ${M.COVER.from} 年到 ${M.COVER.to} 年的變化:每個國家依其數值隆起,極高者(0.800 以上)為${red('red')},高者為紙色,中者為灰色,低者(低於 0.550)為${blue('blue')}。在 ${M.COVER.from} 年,地圖上有 ${tierN0('vhigh')} 個國家極高、${tierN0('low')} 個低;到了 ${M.COVER.to} 年,分別是 ${tierN('vhigh')} 與 ${tierN('low')}。世界的 HDI 從 ${f3(M.val(M.WORLD_HDI, 1990))} 升到 ${f3(M.val(M.WORLD_HDI, 2023))}。</p>
      <table class="data">
        <tr><th>主題</th><th></th></tr>
        <tr><td>7.1</td><td>工業革命</td></tr>
        <tr><td>7.2</td><td>經濟部門與模式</td></tr>
        <tr><td>7.3</td><td>發展的衡量指標</td></tr>
        <tr><td>7.4</td><td>女性與經濟發展</td></tr>
        <tr><td>7.5</td><td>發展理論</td></tr>
        <tr><td>7.6</td><td>貿易與世界經濟</td></tr>
        <tr><td>7.7</td><td>世界經濟帶來的變化</td></tr>
        <tr><td>7.8</td><td>永續發展</td></tr>
      </table>
      <p>第 7 單元約佔 AP 人文地理考試的 12–17%。</p>`,
    cam: { target: [ST.cover, 0, -2.4], az: 0, el: 60, dist: 88 }, lit: 'vhigh', look: {}, scene: 'cover',
    fig: "人類發展,1990–2023 年",
  },
  {
    kicker: '7.1', title: "工業革命", sub: "從英國的工廠到全世界",
    body: `
      <p class="lede">工業革命,即從手工工具轉向由水力、煤與蒸汽驅動的機器,於十八世紀晚期始於英國,並向外擴散,先到歐洲與北美,再到世界其他地方,造成了工業社會與非工業社會之間的差距,而本單元其餘部分談的就是這個差距。</p>
      <p><b>為什麼英國最先。</b>英國的<b>煤與鐵礦</b>彼此靠近,有來自海外貿易的<b>資本</b>以及可供放貸的銀行體系,有<b>農業革命</b>與圈地運動讓農業勞動力得以前往城鎮,有河流與運河提供廉價運輸,有保護財產與專利的穩定政府,以及供應原料並購買成品的<b>殖民地</b>。棉紡業領先:詹姆斯·哈格里夫斯的珍妮紡紗機(約 ${M.INVENT.jenny} 年)、理查·阿克萊特的水力紡紗機(${M.INVENT.frame} 年)與詹姆斯·瓦特改良的蒸汽機(${M.INVENT.watt} 年取得專利),把紡紗搬進了<b>工廠</b>,起初設在湍急的河邊,後來有了蒸汽,就設到煤田上。曼徹斯特成為第一個工業城市。鐵路接著出現:利物浦–曼徹斯特鐵路於 ${M.INVENT.rail} 年通車。</p>
      <p><b>擴散。</b>工業以<b>遷移</b>(英國工程師與機器移往國外,往往違反旨在把它們留在國內的法律)以及<b>擴張</b>(傳到有煤、資本與市場的地方)兩種方式擴散。羅斯托(W. W. Rostow)標出了各國經濟「起飛」的年代:</p>
      <table class="data">
        <tr><th>國家</th><th>起飛(羅斯托)</th></tr>
        ${M.TAKEOFF.map(t => `<tr><td>${t.name}</td><td>${t.a}${t.b ? `–${t.b}` : ' on'}</td></tr>`).join('')}
      </table>
      <p>(羅斯托,<i>《經濟成長的階段》</i>,1960 年;他所給的年代是大約的,且有爭議。)日本在 ${M.INVENT.meiji} 年明治維新之後工業化,是第一個這麼做的非西方國家,方法是刻意仿效西方技術。</p>
      <p><b>原料與殖民主義。</b>工廠所需的棉花、橡膠、黃麻、棕櫚油和金屬,遠超過歐洲所能種植或開採的,工業國家便利用其帝國取得:由美國南方被奴役者種植的棉花(在伊萊·惠特尼 ${M.INVENT.gin} 年發明軋棉機之後蓬勃發展)、來自印度的棉花與黃麻、在強迫勞動下來自剛果的橡膠。殖民地也是<b>市場</b>:廉價的英國布料擊垮了印度的手工織工。保羅·拜羅克(Paul Bairoch)的估計顯示了結果:</p>
      <table class="data">
        <tr><th>佔世界製造業的比例</th>${M.MFG.uk.map(([y]) => `<th>${y}</th>`).join('')}</tr>
        <tr><td>英國</td>${M.MFG.uk.map(([, v]) => `<td>${v}%</td>`).join('')}</tr>
        <tr><td>印度</td>${M.MFG.india.map(([, v]) => `<td>${v}%</td>`).join('')}</tr>
        <tr><td>中國</td>${M.MFG.china.map(([, v]) => `<td>${v}%</td>`).join('')}</tr>
        <tr><td>美國</td>${M.MFG.us.map(([, v]) => `<td>${v}%</td>`).join('')}</tr>
      </table>
      <p>(拜羅克,1982 年,引自甘迺迪,<i>《霸權興衰史》</i>,1987 年。是估計值,不是測量值。)</p>
      <p><b>後果。</b>工業把人們吸引到城市(都市化),推動各國經歷人口轉型的第 2 階段,造就了工人階級,並在反應之下催生了工會與新的政治思想;它污染了空氣與水;並使工業國家到 1914 年已能征服大部分非洲和亞洲的許多地區。它所描繪的工業地圖(英國、西北歐、美國東北部、日本),至今仍是舊<b>核心</b>的地圖。</p>
      <p>圖:從 ${M.IR.from} 年到 ${M.IR.to} 年的地圖。每個國家從其起飛年代起${red('red')}隆起;${blue('blue')}航線把原料運到歐洲的港口。在坐標紙上,英國佔世界製造業的比例(${red('red')})攀升,而印度的(${blue('blue')})崩跌。</p>`,
    cam: EASEL(ST.ir), lit: 'takeoff', look: {}, scene: 'ir',
    fig: "工業從英國擴散",
  },
  {
    kicker: '7.2', title: "經濟部門與模式", sub: "人們做什麼,以及工業在哪裡設廠",
    body: `
      <p class="lede">一個經濟體的工作可分為若干部門,隨著國家發展,勞動者會從第一個部門移向後面的部門。工廠設在哪裡,取決於運送其所用原料與所產產品的成本、勞力的成本,以及靠近其他企業的成本。</p>
      <p><b>各部門。</b><b>初級</b>部門從地球取得資源:農業、漁業、林業、採礦。<b>次級</b>部門加工這些資源:製造業、營建業、公用事業。<b>第三級</b>部門提供<b>服務</b>:零售、運輸、醫療、旅遊。有些地理學家另外劃出<b>第四級</b>部門(資訊與知識:研究、金融、軟體、顧問)以及<b>第五級</b>部門(最高層級的決策:高階主管、政府高層官員、大學與研究實驗室的首長)。</p>
      <table class="data">
        <tr><th>就業比例,${M.SECTOR_YEAR} 年</th><th>初級</th><th>次級</th><th>第三級</th></tr>
        ${M.SECTORS.map(r => `<tr><td>${r.name}</td><td>${pct(r.p)}</td><td>${pct(r.s)}</td><td>${pct(r.t)}</td></tr>`).join('')}
      </table>
      <p>(國際勞工組織模型估計,經由世界銀行取得。農業代表初級部門,工業代表次級部門,服務業代表其餘。)模式是:在最低度開發的國家,大多數人務農;像中國這樣正在工業化的國家,次級部門比例最大;在最已開發的國家,約四分之三以上的人從事服務業,務農的不到五十分之一。即使是工業強國德國,也只有 ${pct(S['Germany'].s)} 的工作屬於工業。</p>
      <p><b>轉運點。</b><b>轉運點</b>(break-of-bulk point)是貨物從一種運輸方式換到另一種的地方:在港口從船換到火車或卡車,在鐵路調車場從火車換到卡車。由於貨物反正要在那裡處理,工業往往設在這些地方:煉油廠、鋼鐵廠和組裝廠擠在鹿特丹、新加坡和上海這類港口。貨櫃化使轉運便宜許多。</p>
      <p><b>韋伯的最小成本理論。</b>阿爾弗雷德·韋伯(Alfred Weber,1909 年)主張,企業會設在總成本最低之處,考慮三個因素:</p>
      <p>1. <b>運輸</b>,最重要:依重量與距離計算,把原料運到工廠、把產品運到市場的成本。在<b>減重型</b>產業中,原料比產品重,所以工廠設在靠近原料之處:銅冶煉(礦石大多是廢石)、鋸木廠、造紙廠、選礦。在<b>增重型</b>產業中,產品比較重(通常是因為加入了水這類到處都有的原料),所以工廠設在靠近市場之處:軟性飲料與啤酒裝瓶、水泥攪拌。易腐壞的貨品(麵包、報紙)也設在市場附近。</p>
      <p>2. <b>勞力</b>:勞力便宜或有技術的地點,若節省的成本大於多出的運費,可以把工廠從運輸成本最低點拉走。這就是為什麼成衣這類勞力密集產業遷往低工資國家。</p>
      <p>3. <b>集聚</b>:聚集在一起的企業共享供應商、技術工人與基礎建設,從而降低成本(從前是底特律的汽車製造商,現在是矽谷)。過度聚集會帶來<b>去集聚</b>:擁擠、高租金與高工資把企業擠出去。</p>
      <p>在圖中的假想區域裡,各原料相距 ${M.WEBER.B[0]} 公里,市場距離每一處 ${Math.round(M.dKm(M.WEBER.A, M.WEBER.C))} 公里。銅冶煉每公噸銅使用 ${cu.wA} 公噸礦石與 ${cu.wB} 公噸煤:礦石的拉力大於另外兩者之和,所以成本最低的地點是礦場,每公噸 $${cuCost.toFixed(0)}(每公噸公里 $${M.WEBER.RATE})。裝瓶每公噸飲料使用 ${dr.wA} 公噸糖漿與 ${dr.wB} 公噸罐子:成本最低的地點是市場,為 $${drCost.toFixed(0)}。</p>
      <p><b>限制。</b>韋伯假設了平坦均一的平原、單一市場,以及隨距離均勻上升的運輸成本。今天,相對於其他成本,運輸很便宜,政府提供減稅與補貼,許多企業是<b>自由選址型</b>(footloose,高科技與服務企業,其原料與產品很輕),而全球供應鏈把一項產品分散到許多地點。</p>
      <p>圖:左側是各部門的就業比例,${M.SECTOR_YEAR} 年,逐部門堆疊起來(灰色是初級、${blue('blue')}是次級、${red('red')}是第三級)。右側是韋伯的三角形:每根桿子以其公噸數拉扯,隨著產業從減重型變為增重型,${red('red')}工廠從礦場滑向市場。</p>`,
    cam: { target: [ST.sectors - 3.0, 3.0, 0], az: 0, el: 16, dist: 72 }, lit: 'factory', look: {}, scene: 'sectors',
    fig: "各部門與韋伯的三角形",
  },
  {
    kicker: '7.3', title: "發展的衡量指標", sub: "收入、結構、不平等與 HDI",
    body: `
      <p class="lede">發展是改善人們物質條件的過程,沒有單一數字能涵蓋它。地理學家結合經濟指標(產出與收入)、社會指標(健康與教育)以及不平等指標,各有其限制。</p>
      <p><b>經濟指標。</b><b>國內生產毛額(GDP)</b>是一國在一年內生產的所有最終商品與服務的價值。<b>國民生產毛額(GNP)</b>,現在通常稱為<b>國民所得毛額(GNI)</b>,計算一國居民與企業在國內外賺取的收入。除以人口並按<b>購買力平價(PPP)</b>(生活成本)調整後,人均 GNI 可用來比較平均收入。一個經濟體的<b>部門結構</b>(7.2)是另一項指標:一般而言,務農的人越多,該國越不發達。然而官方數字漏掉了<b>非正式經濟</b>,即未課稅、未登記的工作,如街頭小販、打零工與家庭計件工作,國際勞工組織估計它僱用了全世界約 58% 的勞動者,且大多在低收入國家。</p>
      <p><b>所得分配。</b>平均數掩蓋了收入如何分配。<b>吉尼係數</b>從 0(每個人收入相同)到 1(一個人擁有全部):</p>
      <table class="data">
        <tr><th>國家</th>${M.GINI.map(([c]) => `<th>${c}</th>`).join('')}</tr>
        <tr><td>吉尼係數(調查年份)</td>${M.GINI.map(([, y, g]) => `<td>${g.toFixed(2)} (${y})</td>`).join('')}</tr>
      </table>
      <p>(世界銀行貧窮與不平等平台。)</p>
      <p><b>社會指標。</b>隨著國家發展,<b>總生育率</b>與<b>嬰兒死亡率</b>下降,<b>識字率</b>、入學率與預期壽命上升。這些指標與發展密切相關,因為它們同時反映醫療、教育、女性地位與收入。</p>
      <p><b>人類發展指數。</b>聯合國開發計畫署的 HDI(自 1990 年起)結合三個面向,每個都在固定的上下限之間換算成 0 到 1 的指數:長壽而健康的生活(出生時預期壽命,${M.GOAL.le[0]} 至 ${M.GOAL.le[1]} 歲)、知識(兒童預期受教育年數,最高 ${M.GOAL.eys} 年,以及成人平均受教育年數,最高 ${M.GOAL.mys} 年),以及體面的生活水準(每人 GNI,PPP,以對數尺度從 $${n(M.GOAL.gni[0])} 到 $${n(M.GOAL.gni[1])})。HDI 是這三者的<b>幾何平均數</b>:一個國家無法以高收入彌補健康的不足。</p>
      <table class="data">
        <tr><th>2023 年</th><th>預期壽命</th><th>預期/平均受教育年數</th><th>每人 GNI(PPP 美元)</th><th>HDI</th><th>排名</th></tr>
        ${M.HDI8.map(r => `<tr><td>${r.name}</td><td>${f1(r.le)}</td><td>${f1(r.eys)} / ${f1(r.mys)}</td><td>${n(r.gni)}</td><td>${f3(r.hdi)}</td><td>${r.rank}</td></tr>`).join('')}
      </table>
      <p>(聯合國開發計畫署,<i>《2025 年人類發展報告》</i>,2023 年資料,共 193 個國家。)分組:極高,0.800 以上;高,0.700–0.799;中,0.550–0.699;低,低於 0.550。</p>
      <p><b>限制。</b>HDI 是全國平均數:它掩蓋了地區之間、城鄉之間以及貧富之間的差距。<b>不平等調整後 HDI</b> 針對每個面向分配的不平等程度打折:美國的 ${f3(H['United States'].hdi)} 降為 ${f3(H['United States'].ihdi)},巴西的 ${f3(H['Brazil'].hdi)} 降為 ${f3(H['Brazil'].ihdi)}。它也遺漏了政治自由、環境和無酬工作。<b>性別不平等指數</b>(7.4)衡量女性與男性之間的差距。</p>
      <p>圖:每個國家的三項指數(灰色:健康、教育、收入),接著是${red('red')} HDI,即它們的幾何平均數,然後是${blue('blue')}不平等調整後 HDI,總是較低。</p>`,
    cam: { target: [ST.measures, 3.0, 0], az: 0, el: 8, dist: 64 }, lit: 'hdibar', look: {}, scene: 'measures',
    fig: "HDI 及其組成部分",
  },
  {
    kicker: '7.4', title: "女性與經濟發展", sub: "工作、薪資、健康與權力上的差距",
    body: `
      <p class="lede">隨著國家發展,女性的角色會改變,但並不平均:女性承擔全世界大部分的無酬工作,幾乎各地賺得都比男性少,且在許多國家被排除在有酬工作、學校或政治之外。縮小這些差距本身就是發展。</p>
      <p><b>衡量差距。</b>聯合國開發計畫署的<b>性別不平等指數(GII)</b>從 0(女性與男性狀況相同)到 1(盡可能不平等),涵蓋三個面向:<b>生殖健康</b>(每 100,000 例活產的孕產婦死亡數,以及 15–19 歲女性每 1,000 人的生育數)、<b>賦權</b>(女性在議會中的席次比例,以及受過一些中等教育的女性與男性比例)與<b>勞動市場</b>(女性與男性的勞動力參與率)。丹麥的 ${f3(M.GII_BEST.gii)} 是最低的。</p>
      <table class="data">
        <tr><th>2023 年</th><th>勞動力,女性 / 男性</th><th>孕產婦死亡</th><th>議會,女性</th><th>GII(排名)</th></tr>
        ${M.WOMEN.map(r => `<tr><td>${r.name}</td><td>${f1(r.f)}% / ${f1(r.m)}%</td><td>${n(r.mmr)}</td><td>${f1(r.seats)}%</td><td>${f3(r.gii)} (${r.rank})</td></tr>`).join('')}
      </table>
      <p>(聯合國開發計畫署,<i>《2025 年人類發展報告》</i>;每 100,000 例活產的孕產婦死亡數;葉門在 GII 所排名的 ${Wn['Yemen'].rank} 個國家中排名最後。)光看參與率會產生誤導:在奈及利亞,${pct(Wn['Nigeria'].f)} 的女性工作,大多從事自給農業和非正式貿易,但它的孕產婦死亡率以及議會中女性比例極低,使它的 GII 是最差的之一。在埃及和葉門,很少有女性從事有酬工作。</p>
      <p><b>改變中的角色。</b>隨著國家工業化與都市化,更多女性上學、晚婚、少生孩子並從事有酬工作。出口工廠(7.7)常常主要僱用年輕女性:孟加拉的成衣工人、墨西哥加工出口廠(maquiladora)的組裝線。這些工作帶來收入與獨立,但也有低薪、長工時和不安全的建築。各地仍存在障礙:<b>薪資差距</b>、無酬照護工作、限制女性可擁有或可從事事物的法律,以及第五級職位上的「玻璃天花板」。</p>
      <p><b>小額信貸。</b><b>小額貸款</b>是小額的貸款,往往不到幾百美元,借給窮到無法使用一般銀行的人,供創業或擴大小生意。穆罕默德·尤努斯(Muhammad Yunus)於 ${M.GRAMEEN.project} 年開始在孟加拉放款;<b>鄉村銀行</b>(Grameen Bank)於 ${M.GRAMEEN.bank} 年成為銀行,幾乎只貸款給女性,並依靠借款人群組互相擔保而非抵押品。尤努斯和該銀行於 ${M.GRAMEEN.nobel} 年共同獲得諾貝爾和平獎。批評者指出高利率、借款人借新債還舊債,以及審慎的研究發現對貧窮的影響比預期小;支持者則指出女性對家庭資金有更大的掌控。</p>
      <p>圖:女性的勞動力參與率(${red('red')})與男性的(${blue('blue')})並列,每個國家的 GII 在上方;右側,一家小額信貸機構(${blue('blue')})借錢給六位女性,每筆貸款都已還清。</p>`,
    cam: { target: [ST.women - 1.4, 2.6, 0.2], az: 0, el: 18, dist: 62 }, lit: 'women', look: {}, scene: 'women',
    fig: "工作中的女性",
  },
  {
    kicker: '7.5', title: "發展理論", sub: "階段、體系與依賴",
    body: `
      <p class="lede">為什麼有些國家富裕、有些國家貧窮?貧窮國家追得上嗎?羅斯托認為每個國家都爬上同一道階梯;華勒斯坦和依賴理論學者則認為,是世界經濟本身把一些國家留在了底層。</p>
      <p><b>羅斯托的經濟成長階段論</b>(1960)。美國經濟學家 W. W. 羅斯托(Rostow)在冷戰時期提出五個階段:</p>
      <table class="data">
        <tr><th>階段</th><th></th></tr>
        ${M.STAGES.map((s, k) => `<tr><td>${k + 1}. ${s.name}</td><td>${s.what}</td></tr>`).join('')}
      </table>
      <p>英國在 ${T['Great Britain'].a}–${T['Great Britain'].b} 起飛,美國在 ${T['United States'].a}–${T['United States'].b},日本在 ${T['Japan'].a}–${T['Japan'].b}(7.1)。這個模型是一種<b>現代化</b>理論:貧窮國家應該儲蓄、投資、貿易,並仿效富國走過的路。<b>批評:</b>它以美國和西歐的經驗為基礎;它假設每個國家的起點相同,忽略了殖民主義——富國的起飛有一部分是建立在窮國的資源之上;它把大眾消費當成目標,忽略了環境的限制;而且對於為什麼有些國家始終無法起飛,幾乎沒有說明。</p>
      <p><b>華勒斯坦的世界體系理論</b>(${M.WALLERSTEIN})。伊曼努爾·華勒斯坦(Immanuel Wallerstein)主張,自 1500 年代以來,世界上只有一個資本主義世界經濟,它不是被分成處於不同階段的獨立國家,而是分成彼此相連的層級:</p>
      <p>• <b>核心</b>:高工資、高科技、資本密集的生產,並掌控金融與貿易;<br>• <b>邊陲</b>:低工資、勞力密集的工作,出口原料和簡單產品,多半是前殖民地;<br>• <b>半邊陲</b>:工業化中的國家,受到核心剝削,同時又剝削邊陲,例如中國、印度、巴西和墨西哥。</p>
      <p>財富從邊陲流向核心,因為核心賣出高價值的商品,買進低價值的商品。國家的位置可以改變:南韓在一代人的時間內從邊陲升到核心。批評者認為這個模型太偏重經濟,低估了文化與政治的作用,而且各層級很難劃分。</p>
      <p><b>依賴理論。</b>勞爾·普雷維什(Raúl Prebisch)、安德烈·岡德·弗蘭克(Andre Gunder Frank)等人主張,殖民主義使窮國變得<b>依賴</b>:它們的經濟是為了向殖民者出口原料而建立的,獨立之後這一點並沒有改變。由於原料能換到的製成品會隨時間越來越少(貿易條件惡化),邊陲始終貧窮;要發展就必須打破這種依賴,例如採取進口替代(自己生產原本進口的東西),拉丁美洲各國政府在 1950 年代到 1980 年代就曾這樣嘗試。</p>
      <p><b>商品依賴。</b>當原物料商品占出口的大部分時(聯合國貿易暨發展會議 UNCTAD 的標準是占商品出口 60% 以上),這個國家就是商品依賴型:尚比亞的銅、奈及利亞的石油、象牙海岸的可可。這類經濟隨世界價格起伏,出口收入往往只落入少數人手中。<b>資源詛咒</b>指的是一個矛盾現象:豐富的礦藏常常帶來較慢的成長、貪腐與衝突。</p>
      <p>圖中:世界體系的一種常見分類(${red('red')} 為核心,紙色為半邊陲,${blue('blue')} 為邊陲;這個理論並沒有官方名單),原料流向核心(${blue('blue')}),製成品流回(${red('red')});前方是羅斯托的五級階梯,有一個國家(${red('red')})正在往上爬。</p>`,
    cam: { target: [ST.theory, 0, 5.2], az: 0, el: 52, dist: 118 }, lit: 'core', look: {}, scene: 'theory',
    fig: "核心、邊陲與羅斯托的階梯",
  },
  {
    kicker: '7.6', title: "貿易與世界經濟", sub: "比較利益、國際機構與區域集團",
    body: `
      <p class="lede">各國進行貿易,是因為各地不同,貿易讓每個國家都能專業分工。1945 年以後,尤其是 1980 年代以來,國際機構與協定降低了貿易和資本的障礙,把各國經濟綁在一起,所以如今一國發生危機,會蔓延到所有國家。</p>
      <p><b>互補性</b>(愛德華·厄爾曼 Edward Ullman):當一個地方有剩餘、另一個地方缺乏時,貿易就會發生:用石油換小麥,用咖啡換機械。<b>比較利益</b>(大衛·李嘉圖 David Ricardo,1817):即使另一個國家生產什麼都更有效率,一個國家專門生產自己放棄得最少的產品,仍然會獲益。李嘉圖自己的例子,以勞動年數計:</p>
      <table class="data">
        <tr><th></th><th>布</th><th>酒</th></tr>
        <tr><td>英國</td><td>${R.england.cloth}</td><td>${R.england.wine}</td></tr>
        <tr><td>葡萄牙</td><td>${R.portugal.cloth}</td><td>${R.portugal.wine}</td></tr>
      </table>
      <p>葡萄牙兩種都生產得更便宜(兩者都有<b>絕對利益</b>)。但是葡萄牙生產一單位的酒,要放棄 ${opp('portugal', 'wine').toFixed(2)} 單位的布,英國則是 ${opp('england', 'wine').toFixed(2)},所以葡萄牙應該生產酒;英國生產布要放棄 ${opp('england', 'cloth').toFixed(2)} 單位的酒,葡萄牙是 ${opp('portugal', 'cloth').toFixed(2)},所以英國應該生產布。雙方互相交換,結果兩國兩種東西都得到更多。</p>
      <p><b>新自由主義政策。</b>從 1980 年代起,許多政府轉向<b>新自由主義</b>:自由貿易、國營企業民營化、解除管制和降低政府支出。在 1980 年代債務危機中的窮國,往往必須接受這些政策,成為貸款條件,稱為<b>結構調整方案</b>。支持者把成長和較便宜的商品歸功於這些政策;批評者則認為它們造成衛生與教育經費被刪減、工作流失和不平等加深。</p>
      <p><b>國際機構。</b><b>國際貨幣基金</b>(IMF)貸款給陷入金融危機的國家,<b>世界銀行</b>則貸款給發展計畫;兩者都是 ${M.INSTITUTIONS[0].y} 年在布雷頓森林(Bretton Woods)規畫的。<b>世界貿易組織</b>(WTO)在 ${M.INSTITUTIONS[1].y} 年取代了關稅暨貿易總協定;它協商降低關稅,並裁決貿易爭端。</p>
      <p><b>區域集團。</b>鄰近的國家也會彼此降低障礙:</p>
      <table class="data">
        <tr><th>集團</th><th>始於</th><th></th></tr>
        ${M.BLOCS.map(b => `<tr><td>${b.name}</td><td>${b.y}</td><td>${b.note}</td></tr>`).join('')}
      </table>
      <p><b>歐洲聯盟</b>走得最遠:商品、服務、資金和人員的單一市場,而且大多數成員共用歐元。<b>OPEC</b> 於 ${M.BLOCS.find(b => b.key === 'opec').y} 年成立於巴格達,性質不同:它是石油出口國組成的<b>卡特爾</b>,協調產量以影響世界價格,1973 年的禁運就是一例。<b>微型貸款</b>(7.4)是繞過大型機構的另一條路:直接貸款給最貧窮的借款人。</p>
      <p><b>相互依賴。</b>世界經濟如今是單一系統:2008 年的金融危機始於美國的房貸,幾個月內就變成全球衰退;COVID-19 疫情期間,供應鏈在全世界斷裂。</p>
      <p>圖中:各個集團依序升起 ${red('red')}(其餘為灰色);${blue('blue')} 圖釘標出華盛頓的 IMF 與世界銀行,以及日內瓦的 WTO。</p>`,
    cam: MAP(ST.trade), lit: 'eu', look: {}, scene: 'trade',
    fig: "貿易集團",
  },
  {
    kicker: '7.7', title: "世界經濟帶來的變化", sub: "外包、去工業化與新興工業區",
    body: `
      <p class="lede">便宜的航運、貨櫃和通訊,讓企業能把生產分散到世界各地。工廠工作從舊核心移往亞洲和拉丁美洲工資較低的國家,核心轉向服務業和高科技,各國政府則競相吸引投資。</p>
      <p><b>外包與去工業化。</b><b>外包</b>是把工作交給另一家公司,<b>離岸外包</b>則是把工作移到國外。隨著製造業外移,舊工業區出現<b>去工業化</b>:美國的鐵鏽地帶(底特律、匹茲堡、克里夫蘭)、英格蘭北部、魯爾區。英國工業占就業的比例從 1991 年的 ${pct(M.INDS['United Kingdom'][0])} 降到 2023 年的 ${pct(M.INDS['United Kingdom'][3])},美國從 ${pct(M.INDS['USA'][0])} 降到 ${pct(M.INDS['USA'][3])},同時中國從 ${pct(M.INDS['China'][0])} 升到 ${pct(M.INDS['China'][3])},越南從 ${pct(M.INDS['Vietnam'][0])} 升到 ${pct(M.INDS['Vietnam'][3])}(國際勞工組織 ILO,經世界銀行)。這種轉向服務業的<b>經濟重組</b>,讓許多城鎮留下空蕩的工廠、流失的工作和減少的人口。</p>
      <p><b>新的國際分工。</b>在舊的分工中,核心生產製成品,邊陲提供原料。在新的分工中,核心保留研究、設計、金融和管理(第四級與第五級產業的工作),而組裝以及越來越多的例行性服務(客服中心、資料輸入、軟體)則移往勞力更便宜的地方。一支智慧型手機可能在加州設計,晶片在臺灣和南韓製造,再於中國或印度組裝。</p>
      <p><b>高科技成長。</b>知識產業聚集在大學、創投資金和技術工人所在之處:矽谷、波士頓地區、班加羅爾、深圳。<b>成長極</b>(法蘭索瓦·佩魯 François Perroux)就是這樣一個聚集區,它吸引相關企業進駐,並把成長擴散到整個區域。</p>
      <p><b>出口加工區。</b>政府以低稅率、低關稅和寬鬆管制的園區來吸引外國工廠:</p>
      <table class="data">
        <tr><th>地點</th><th>類型</th><th>始於</th><th></th></tr>
        ${M.ZONES.map(z => `<tr><td>${z.name}</td><td>${z.kind}</td><td>${z.y}</td><td>${z.what}</td></tr>`).join('')}
      </table>
      <p><b>馬基拉多拉(maquiladora)</b>是墨西哥的工廠(多數靠近美國邊界),進口零件免關稅組裝後再出口;北美自由貿易協定 NAFTA(1994)使它們大量增加。中國的<b>經濟特區</b>從 1980 年起向外國投資開放。<b>自由貿易區</b>讓貨物進入、加工、離開都不必課關稅。這些工作是真實的,代價也是真實的:低工資、薄弱的工會和不安全的工作環境,例如 ${M.RANA.y} 年達卡附近的拉納廣場(Rana Plaza)成衣大樓倒塌,造成 ${n(M.RANA.dead)} 人死亡。</p>
      <p><b>福特主義與後福特主義。</b><b>福特主義</b>得名自亨利·福特 1913 年的移動式生產線,指的是由非技術工人在巨大工廠中大量生產標準化商品。<b>後福特主義</b>的生產則很有彈性:較小的批量、技術團隊、外包,以及(源自豐田的)<b>即時生產</b>,零件在需要時才送到,而不是囤積起來。即時生產降低成本,並把供應商拉近組裝廠,但只要一個環節斷掉(火災、罷工、疫情),整條供應鏈就可能停擺。</p>
      <p><b>乘數效應。</b>新的基礎就業(把商品或服務輸出到區域以外的工作)會創造更多工作:一座汽車廠帶來零件供應商,工人的消費則支撐商店和服務業。關閉一座工廠,則使乘數效應反向運作。</p>
      <p>圖中:隨著年份從 ${M.CHANGE.from} 走到 ${M.CHANGE.to},各國升起到其工業占就業的比例,${red('red')} 表示該比例下降,${blue('blue')} 表示上升;${blue('blue')} 圖釘標出出口加工區與外包據點。在方格紙上是英國(${red('red')})與中國(${blue('blue')})。</p>`,
    cam: EASEL(ST.change), lit: 'deind', look: {}, scene: 'change',
    fig: "工業移動",
  },
  {
    kicker: '7.8', title: "永續發展", sub: "滿足今日的需求,而不耗盡明日的資源",
    body: `
      <p class="lede">發展讓數十億人脫離貧窮,卻也耗盡了資源、改變了氣候。永續發展就是想做到前者,而不造成後者。</p>
      <p><b>概念。</b>聯合國的布倫特蘭報告(Brundtland Report,1987)將<b>永續發展</b>定義為「既滿足當代的需求,又不損害後代滿足其自身需求的能力」的發展。它結合三個目標:經濟成長、社會公平和環境保護。</p>
      <p><b>永續發展目標。</b>聯合國的千禧年發展目標(${M.SDG.mdg}–${M.SDG.adopted})之後,是<b>永續發展目標</b>(Sustainable Development Goals),由所有聯合國會員國在 ${M.SDG.adopted} 年通過,期限到 ${M.SDG.target} 年:共 ${M.SDGS.length} 個目標和 169 項具體目標,從消除貧窮與飢餓到氣候行動與水下生命:</p>
      <table class="data">
        ${[0, 1, 2, 3, 4, 5].map(r => `<tr>${[0, 1, 2].map(c => { const i = c * 6 + r; return i < M.SDGS.length ? `<td>${i + 1}. ${M.SDGS[i]}</td>` : '<td></td>'; }).join('')}</tr>`).join('')}
      </table>
      <p>進展並不平均。生活在極端貧窮(每天不到 $3)的世界人口比例,從 1990 年的 ${pct(M.val(M.POVERTY, 1990))} 降到 2019 年的 ${pct(M.val(M.POVERTY, 2019))},在疫情期間回升,2024 年為 ${pct(M.val(M.POVERTY, 2024))}(世界銀行);照這個速度,世界銀行在 ${M.SDG.target} 年前降到 ${M.POV_GOAL}% 以下的目標將無法達成,而且現在大部分極端貧窮人口住在撒哈拉以南非洲。</p>
      <p><b>資源耗竭。</b>成長會用掉不可再生資源(石油、天然氣、煤、金屬),也可能讓可再生資源被耗用的速度超過其恢復的速度:像大平原底下的奧加拉拉(Ogallala)含水層、像大淺灘(Grand Banks)鱈魚這樣在 1990 年代初崩潰的漁場,還有熱帶森林。燃燒化石燃料造成<b>氣候變遷</b>,而受害最重的是排放最少的貧窮國家。</p>
      <p><b>因應之道。</b>再生能源(太陽能、風能、水力)、回收與<b>循環經濟</b>、永續農漁業與漁獲配額,以及像巴黎協定(2015)這樣的國際協議。<b>生態旅遊</b>是前往自然地區旅行,並以此資助保護工作和當地收入,是一種發展策略:哥斯大黎加以國家公園和雨林建立起觀光經濟,盧安達則靠山地大猩猩。做得不好時,它會帶來擁擠的人潮、汙染,以及流出該國的利潤。</p>
      <p>圖中:${M.SDGS.length} 個目標,依序亮起 ${red('red')};在方格紙上,是 1990 年以來生活在極端貧窮中的世界人口比例(${red('red')}),目標通過的那一年(${blue('blue')}),以及 ${M.SDG.target} 年的目標。</p>`,
    cam: { target: [ST.sdg - 1.0, 3.0, 0.4], az: 0, el: 12, dist: 62 }, lit: 'goals', look: {}, scene: 'sdg',
    fig: "2030 年的目標",
  },
];

const yearIs = y => `${Math.floor(y)}`;
export const PLATES = {
  ...Object.fromEntries(M.TIERS.map(t => [t.key, { text: `${t.name}人類發展程度的國家(UNDP 人類發展報告 2025),隨著年份從 1990 走到 2023,各自升起到其 HDI。`, facts: s => { const y = M.coverYear(s.c); return [['year', yearIs(y)], ["地圖上的國家", `${M.tierCount(y, t.key)}`], ["世界 HDI", f3(M.at(M.WORLD_HDI, y))]]; } }])),
  takeoff: { text: "每個國家從羅斯托表中的起飛年份開始升起:先是英國,接著是比利時、法國、美國和德國,然後是瑞典、日本、俄羅斯和加拿大,到了近代則有阿根廷、土耳其、印度和中國。", facts: s => { const y = M.irYear(s.c), done = M.TAKEOFF.filter(t => t.a <= y); return [['year', yearIs(y)], ["已起飛", `${done.length} of ${M.TAKEOFF.length}`], ['latest', done.length ? `${done[done.length - 1].name}, ${done[done.length - 1].a}` : '—']]; } },
  raw: { text: "運往歐洲磨坊與工廠的原料:奴隸種植的美洲棉花、經由蘇伊士運河運來的印度棉花與黃麻,以及強迫勞動下的剛果橡膠。", facts: () => M.RAW.map(r => [`${r.name}, ${r.y}`, r.who]) },
  manchester: { text: "曼徹斯特,棉紡織廠最早用蒸汽運轉的地方:世界上第一個工業城市。", facts: () => [["水力紡紗機", `${M.INVENT.frame}`], ["通往利物浦的鐵路", `${M.INVENT.rail}`]] },
  mfguk: { text: "英國占世界製造業產出的比例(拜羅克 Bairoch 的估計),從 1750 年到 1880 年成長了十倍。", facts: s => { const y = M.irYear(s.c); return [['year', yearIs(Math.min(y, 1900))], ["英國", pct(M.at(M.MFG.uk, y))]]; } },
  mfgindia: { text: "印度占世界製造業產出的比例(拜羅克):它的手工紡織工和織布工被機器製造的英國布料打垮。", facts: s => { const y = M.irYear(s.c); return [['year', yearIs(Math.min(y, 1900))], ['India', pct(M.at(M.MFG.india, y))], ['China', pct(M.at(M.MFG.china, y))]]; } },
  sec_p: { text: "第一級產業:農業、漁業、林業和採礦業。在最低度開發國家占大部分工作。", facts: () => M.SECTORS.map(r => [r.name, pct(r.p)]) },
  sec_s: { text: "第二級產業:製造業、營造業和公用事業。在中國等工業化國家最大。", facts: () => M.SECTORS.map(r => [r.name, pct(r.s)]) },
  sec_t: { text: "第三級產業:服務業,包括第四級(知識)與第五級(最高決策)。在已開發國家占大部分工作。", facts: () => M.SECTORS.map(r => [r.name, pct(r.t)]) },
  weber: { text: "韋伯三角形(假設):兩種原料與一個市場。每根桿子的拉力取決於每公噸產品所運載的噸數;最低成本點讓各拉力達到平衡。", facts: s => { const w = M.weberAt(s.c); return [['industry', `${w.ind.name} (${w.ind.kind})`], ["每公噸產品所需的噸數", `投入 ${+w.wA.toFixed(2)} + ${+w.wB.toFixed(2)},產出 ${+w.wC.toFixed(2)}`]]; } },
  factory: { text: "位於最低成本點的工廠:當原料的拉力勝過其他拉力時,設在原料處(減重型);當產品的拉力勝過其他拉力時,設在市場處(增重型)。", facts: s => { const w = M.weberAt(s.c); return [["運輸成本", `每公噸 $${w.cost.toFixed(0)}`], ["到市場的距離", `${Math.round(M.dKm(w.p, M.WEBER.C))} km`]]; } },
  parts: { text: "HDI 的三個部分,各是介於聯合國開發計畫署(UNDP)所設上下限之間、從 0 到 1 的指數:健康(預期壽命)、教育(受教育年數)和所得(人均 GNI,以對數尺度表示)。", facts: () => M.HDI8.map(r => [r.name, M.parts(r).map(f3).join(' · ')]) },
  hdibar: { text: "人類發展指數:三個部分的幾何平均數(UNDP 人類發展報告 2025,2023 年資料)。", facts: () => M.HDI8.map(r => [`${r.name}(排名 ${r.rank})`, f3(r.hdi)]) },
  ihdi: { text: "不平等調整後的 HDI:每個部分都依其分配的不平等程度打折。與 HDI 之間的差距,就是不平等造成的損失。", facts: () => M.HDI8.map(r => [r.name, `${f3(r.ihdi)} (−${Math.round(100 * (1 - r.ihdi / r.hdi))}%)`]) },
  women: { text: "女性勞動力參與率:15 歲以上女性中正在工作或找工作的比例(UNDP 人類發展報告 2025,ILO 資料)。", facts: () => M.WOMEN.map(r => [r.name, `${f1(r.f)}% · GII ${f3(r.gii)}`]) },
  men: { text: "男性勞動力參與率,作為對照:在所列的每個國家都高於女性。", facts: () => M.WOMEN.map(r => [r.name, `${f1(r.m)}%`]) },
  grameen: { text: "採用格萊珉(Grameen)模式的微型貸款機構:不需擔保的小額貸款,按週分期償還。", facts: () => [["開始放款", `${M.GRAMEEN.project}`], ["一家銀行,始於", `${M.GRAMEEN.bank}`], ["諾貝爾和平獎", `${M.GRAMEEN.nobel}`]] },
  borrowers: { text: "借款人幾乎都是女性,她們組成小組,彼此為對方的貸款作保,而不提供擔保品。", facts: () => [["所示借款人", `${M.LOANS.n}`], ["每組貸款數", `${M.LOANS.rounds} each`]] },
  core: { text: "核心:控制金融與貿易的高工資、高科技、資本密集型經濟。此為示意性的分類。", facts: () => [["地圖上的國家", `${M.CORE.length}`], ["例如", "美國、德國、日本"]] },
  semi: { text: "半邊陲:工業化中的經濟體,受到核心剝削,同時又剝削邊陲。此為示意性的分類。", facts: () => [["地圖上的國家", `${M.SEMI.length}`], ["例如", "中國、印度、巴西、墨西哥"]] },
  periphery: { text: "邊陲:出口原料和簡單產品的低工資、勞力密集型經濟,其中大多是前殖民地。", facts: () => [["例如", "查德、海地、孟加拉、尚比亞"]] },
  flows: { text: "不平等交換:原料(藍色)流向核心,製成品與資本(紅色)流回。", facts: () => M.FLOWS.map(f => [f.name, `${f.from} to ${f.to}`]) },
  rostow: { text: "羅斯托的五個經濟成長階段(1960):據說每個國家都爬上同一道階梯,從傳統社會到高度大眾消費。", facts: s => { const k = Math.round(M.climbAt(s.c)); return [['stage', `${k + 1}. ${M.STAGES[k].name}`], ['', M.STAGES[k].what]]; } },
  ...Object.fromEntries(M.BLOCS.map(b => [b.key, { text: `${b.name}: ${b.note}.`, facts: () => [['since', `${b.y}`], ['members', `${blocList(b)}`]] }])),
  institutions: { text: "世界經濟的機構:華盛頓的 IMF 與世界銀行,日內瓦的 WTO。", facts: () => M.INSTITUTIONS.map(r => [`${r.name}, ${r.y}`, r.what]) },
  deind: { text: "1991 年到 2023 年間工業占就業比例下降的國家(ILO,經世界銀行),各自升起到所示年份的比例。", facts: s => { const y = M.changeYear(s.c); return [['year', yearIs(y)], ['United Kingdom', pct(M.indAt(M.INDS['United Kingdom'], y))], ['Germany', pct(M.indAt(M.INDS['Germany'], y))]]; } },
  newind: { text: "1991 年到 2023 年間工業占就業比例上升的國家,各自升起到所示年份的比例。", facts: s => { const y = M.changeYear(s.c); return [['year', yearIs(y)], ['China', pct(M.indAt(M.INDS['China'], y))], ['Vietnam', pct(M.indAt(M.INDS['Vietnam'], y))]]; } },
  zones: { text: "出口加工區與外包據點:馬基拉多拉、經濟特區、出口加工區(EPZ)和客服中心。", facts: () => M.ZONES.map(z => [`${z.name}, ${z.y}`, z.kind]) },
  ukind: { text: "1991–2023 年英國工業占就業的比例:去工業化。", facts: s => { const y = M.changeYear(s.c); return [['year', yearIs(y)], ['share', pct(M.at(M.UKIND, y))]]; } },
  cnind: { text: "1991–2023 年中國工業占就業的比例:世界工廠。", facts: s => { const y = M.changeYear(s.c); return [['year', yearIs(y)], ['share', pct(M.at(M.CNIND, y))]]; } },
  poverty: { text: "每天生活費不到 $3(2021 年價格;世界銀行 PIP)的世界人口比例。", facts: s => { const y = M.sdgYear(s.c); return [['year', yearIs(y)], ["處於極端貧窮", pct(M.at(M.POVERTY, y))], ["2030 年目標", `低於 ${M.POV_GOAL}%`]]; } },
  goals: { text: `${M.SDGS.length} 項永續發展目標,聯合國於 ${M.SDG.adopted} 年通過,期限到 ${M.SDG.target} 年。`, facts: s => { const k = M.sdgLit(s.c); return [['goal', `${k + 1}`], ['', M.SDGS[k]]]; } },
};
