// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => Math.round(x).toLocaleString('en-US');
const pct = x => `${Math.round(x * 100)}%`;
const GJ = x => Math.round(M.GJ(x));
const P = M.PERCAP, D = M.DAM, B = M.BULB, H = M.HEAT;
const mixRow = M.MIX.map(m => `<tr><td>${m.name}</td><td>${m.ej}</td><td>${F(100 * m.ej / M.MIX_TOTAL)}%</td></tr>`).join('');
const resTable = ['oil', 'gas', 'coal'].map(f => `<tr><td>${f === 'gas' ? "天然氣" : f}</td>${M.RESERVES[f].slice(0, 3).map(([n, s]) => `<td>${n} ${F(s)}%</td>`).join('')}</tr>`).join('');
const rankRows = M.RANKS.slice(1).map(r => `<tr><td>${r.name}</td><td>${r.c ? `${r.c[0]}–${r.c[1]}%` : "比煤低"}</td><td>${r.note}</td></tr>`).join('');
const incKwh = M.kwhYear(B.inc), ledKwh = M.kwhYear(B.led);

export const PAGES = [
  {
    kicker: "第 6 章", title: "能源資源與消耗", sub: "我們的能源從何而來,代價又是什麼",
    body: `
      <p class="lede">人類做的幾乎每件事都靠能源運轉:家裡的暖氣、車輛的燃料,以及照明和機器用的電力。本單元要問的是這些能源從哪裡來,以及使用它們對環境造成什麼影響。</p>
      <p>圖中的柱子是 2023 年的世界一次能源,${M.MIX_TOTAL} EJ,按比例繪製。石油、煤和天然氣這些深色方塊,供應了其中約 ${pct(M.FOSSIL_SHARE)}。長條顯示了能源分配有多不平均:一個美國人使用的能源約是一個印度人的 ${Math.round(P[0].y1 / P[3].y1)} 倍。</p>
      <p>本章從不可再生資源與可再生資源的差別,以及世界如何使用它們開始。接著依序探討每一種能源:化石燃料及其開採與燃燒方式、核分裂、生質能、太陽能、水力發電、地熱、氫燃料電池與風力,每一種都有各自的取捨。最後以最便宜的能源作結:不用掉的能源。</p>`,
    cam: { target: [ST.use - 0.3, 0.2, 0], az: 0, el: 4, dist: 40 }, lit: 'mix', look: {}, scene: 'use',
    fig: "世界的能源",
  },
  {
    kicker: '6.1', title: "可再生資源與不可再生資源", sub: "固定的存量,或持續補充的流量",
    body: `
      <p class="lede">能源資源如果數量固定,且在人類的時間尺度上無法補充,就是<b>不可再生</b>的。如果自然過程以接近我們使用的速率補充它,就是<b>可再生</b>的。</p>
      <p><b>不可再生。</b>煤、石油和天然氣由埋藏了數百萬年的生物形成;鈾則是在地球形成之前於恆星中產生的。一旦燃燒或分裂,它們所含的能量就消失了,轉變成熱與廢物。圖中,煤層的 ${M.STOCK.blocks} 個煤塊,在一次循環中被開採了 ${M.STOCK.mined} 個:煤層只會縮小。</p>
      <p><b>可再生。</b>有些可再生資源是<b>不可耗竭的</b>:陽光、風、流動的水、潮汐與地球內部的熱,無論我們是否使用,它們都在那裡。其他則是<b>可耗竭的</b>:木材和其他生質會再生,但前提是我們採收的速度不超過它們再生的速度。圖中的林地一次失去一棵樹,並在下一棵被砍伐前長回來,所以保持穩定。若砍伐得比再生更快,它就會像煤一樣耗盡。</p>
      <table class="data">
        <tr><th>類型</th><th>例子</th><th>限制因素</th></tr>
        <tr><td>不可再生</td><td>煤、石油、天然氣、鈾</td><td>地下的固定存量</td></tr>
        <tr><td>可再生,可耗竭</td><td>木材、用於乙醇的作物、其他生質</td><td>再生的速率</td></tr>
        <tr><td>可再生,不可耗竭</td><td>太陽能、風力、水力發電、潮汐能、地熱</td><td>在何處、何時可取得</td></tr>
      </table>
      <p>核能被視為不可再生,因為它的鈾燃料是從固定的供應量中開採出來的。</p>`,
    cam: { target: [ST.stock, 0.4, 0], az: 10, el: 12, dist: 42 }, lit: 'mined', look: {}, scene: 'stock',
    fig: "存量與流量",
  },
  {
    kicker: '6.2', title: "全球能源消耗", sub: "誰用了多少,用的是什麼",
    body: `
      <p class="lede">能源的使用並不平均分配。已開發國家的人民人均使用的能源是開發中國家人民的許多倍,而世界上大部分的能源仍然來自化石燃料。</p>
      <table class="data">
        <tr><th>人均一次能源</th><th>${M.YEARS[0]}</th><th>${M.YEARS[1]}</th></tr>
        ${P.map(p => `<tr><td>${p.name}</td><td>${GJ(p.y0)} GJ</td><td>${GJ(p.y1)} GJ</td></tr>`).join('')}
      </table>
      <p>(Our World in Data,取自 Energy Institute Statistical Review。)在 ${M.YEARS[1]}年,一個美國人使用的能源約是一個印度人的 ${Math.round(P[0].y1 / P[3].y1)} 倍。隨著經濟轉向服務業並變得更有效率,美國與德國的人均使用量下降了。在中國,它上升了約 ${F(P[2].y1 / P[2].y0, 1)} 倍,幾乎達到德國的水準。</p>
      <p><b>發展提高需求。</b>開發中國家工業化時,會興建工廠、電網和道路,並購買汽車與家電,它們的能源使用(主要是化石燃料)隨之攀升。隨著世界工業化,總需求上升:2023 年全球一次能源達到創紀錄的 ${M.MIX_TOTAL} EJ(艾焦耳,10<sup>18</sup> J),平均每人約 ${M.WORLD_GJ} GJ。</p>
      <table class="data">
        <tr><th>世界,2023 年</th><th>EJ</th><th>占比</th></tr>${mixRow}
      </table>
      <p>石油、煤和天然氣合計供應了約 ${pct(M.FOSSIL_SHARE)}(Energy Institute,2024)。</p>
      <p><b>人們的選擇。</b>一個國家使用哪些能源以及如何使用,取決於<b>可得性</b>(中國與印度的煤、挪威與巴西的水力發電)、<b>價格</b>,以及<b>政府管制</b>:補貼、稅收、效率標準與污染限制。</p>`,
    cam: { target: [ST.use - 0.3, 0.2, 0], az: 0, el: 4, dist: 40 }, lit: 'developing', look: {}, scene: 'use',
    fig: "人均能源使用量",
  },
  {
    kicker: '6.3', title: "燃料的類型與用途", sub: "木材、泥炭、煤、石油與天然氣",
    body: `
      <p class="lede">燃料儲存化學能,燃燒時以熱的形式釋放。人們使用哪種燃料,取決於能取得什麼、價格多少,以及要用來做什麼。</p>
      <p><b>木材</b>以薪柴或<b>木炭</b>(在少量空氣下加熱木材,所以剩下的大部分是碳)的形式燃燒。它在開發中國家被廣泛使用,因為容易取得,常常只要去撿就是免費的。</p>
      <p><b>泥炭</b>是來自浸水沼澤的部分分解的植物遺體,那裡氧氣太少,使植物遺體無法完全腐爛。乾燥後可以燃燒。</p>
      <p><b>煤。</b>泥炭被更多沉積物埋得更深,受到擠壓與加熱。水和其他化合物被驅出,碳被濃縮:先是褐煤,然後是次煙煤與煙煤,最後是無煙煤。熱、壓力與埋藏深度決定了煤的種類。等級越高的煤含碳越多,每公斤釋放的熱量也越多。</p>
      <table class="data">
        <tr><th>階段</th><th>含碳量(EIA)</th><th></th></tr>${rankRows}
      </table>
      <p><b>天然氣</b>主要是甲烷(CH<sub>4</sub>)。它是燃燒最乾淨的化石燃料:每單位能量釋放的 CO<sub>2</sub> 比煤或石油少,而且幾乎不含硫或微粒。</p>
      <p><b>原油</b>被精煉成特定用途的燃料:車輛用的汽油與柴油、航空燃油、燃料油與瀝青。它也可以從<b>焦油砂</b>中取得,這是黏土、砂、水與<b>瀝青</b>(一種重質、像焦油的油)的混合物,如加拿大亞伯達省;開採它需要大量能量與水,並且會剝除土地。</p>
      <p><b>熱電聯產</b>用一種燃料同時製造電力與有用的熱:發電廠的廢熱用來為附近的建築或工廠供暖,而不是被丟棄。</p>`,
    cam: { target: [ST.coal + 0.2, 0.4, 0], az: -6, el: 8, dist: 36 }, lit: 'burial', look: {}, scene: 'coal',
    fig: "植物遺體變成煤",
  },
  {
    kicker: '6.4', title: "天然能源資源的分布", sub: "石油、天然氣與煤為什麼在它們所在的地方",
    body: `
      <p class="lede">煤、原油、天然氣與金屬礦石並不是平均分布在地球上。它們在哪裡出現,取決於每個地區的<b>地質歷史</b>。</p>
      <p><b>石油與天然氣</b>由埋在海底泥中的浮游生物形成。經過數百萬年,深處的熱把這種<b>源岩</b>中的有機物「煮」成石油與天然氣。它們比水輕,會向上<b>移棲</b>穿過多孔的岩石,直到有東西擋住它們。圖中,石油(紅色)從頁岩升起,進入多孔的砂岩,並沿著褶皺向上到達頂部,被不透水的<b>蓋層岩</b>擋在那裡:這就是<b>圈閉</b>。天然氣聚集在最上面,其次是石油,再下面是水。</p>
      <p>所以,只有四個條件湊在一起的地方才有石油:富含生命的古海、深到足以將其煮熟的埋藏、容納它的多孔岩石,以及上方的封蓋。煤則需要被深埋的古代沼澤。礦石則形成於岩漿或循環熱水使金屬濃集的地方。</p>
      <table class="data">
        <tr><th>探明蘊藏量,2020 年底</th><th colspan="3">占世界比例最大者</th></tr>${resTable}
      </table>
      <p>(BP Statistical Review of World Energy,2021。)光是中東就擁有世界探明石油的 ${F(M.MIDEAST_OIL)}%。分布不均影響貿易與政治:沒有蘊藏量的國家必須進口,價格也隨出口國發生的事件而波動。</p>`,
    cam: { target: [ST.trap + 1.6, -0.8, 0], az: 10, el: 8, dist: 40 }, lit: 'migrate', look: {}, scene: 'trap',
    fig: "石油與天然氣圈閉",
  },
  {
    kicker: '6.5', title: "化石燃料", sub: "開採、燃燒與發電",
    body: `
      <p class="lede">燃燒化石燃料是與氧氣的化學反應,會釋放能量並產生二氧化碳與水。以甲烷為例:</p>
      <div class="eq">${tex(String.raw`\mathrm{CH_4 + 2\,O_2 \rightarrow CO_2 + 2\,H_2O}`)}</div>
      <p>每莫耳甲烷燃燒釋放 ${M.CH4_KJ} kJ。</p>
      <p><b>由熱產生電。</b>在發電廠中,燃料在鍋爐下燃燒。熱使水變成高壓蒸汽,蒸汽推動<b>渦輪機</b>旋轉,渦輪機再帶動<b>發電機</b>發電。然後蒸汽在冷凝器中冷卻回水,再次被泵送循環。燃料的大部分能量以廢熱的形式離開:熱耗率為每 kWh ${k(M.HEAT_RATE)} Btu 的電廠,把其中的 ${k(M.BTU_KWH)} ÷ ${k(M.HEAT_RATE)} = ${pct(M.PLANT_EFF)} 轉換為電。</p>
      <p><b>開採。</b>煤是從地下礦坑或以露天開採挖出的,露天開採會剝除煤層上方的土地。石油和天然氣則從井中抽取。</p>
      <p><b>水力壓裂(fracking)</b>能從頁岩中釋放天然氣和石油,頁岩的孔隙太細小,天然氣無法流動。先向下鑽一口井,再沿著頁岩橫向鑽進。約 ${M.FLUID.water}% 的水、${M.FLUID.sand}% 的砂與 ${M.FLUID.chem}% 的化學品組成的流體(美國能源部),在高壓下被泵入以壓裂岩石;砂支撐著裂縫使其保持張開,天然氣便沿井向上流出。一口井使用水量的中位數約為 ${F(M.FLUID.gallons / 1e6)} 百萬加侖(EPA,2016)。</p>
      <p><b>其風險。</b>水力壓裂可能造成<b>地下水污染</b>:有缺陷的井套管或地表洩漏,會讓甲烷、壓裂液或含鹽且帶金屬的廢水進入含水層。它也會從井、設備和儲存在地面的回流水中向空氣釋放<b>揮發性有機化合物</b>(VOC),加重煙霧。它的廢水被注入地下深處,也曾引發小型地震。</p>`,
    cam: { target: [ST.frack - 0.6, 0.6, 0], az: 10, el: 8, dist: 40 }, lit: 'risks', look: {}, scene: 'frack',
    fig: "水力壓裂與發電廠",
  },
  {
    kicker: '6.6', title: "核能", sub: "核分裂、放射性與半衰期",
    body: `
      <p class="lede">核能電廠利用<b>核分裂</b>(鈾-235 原子分裂)產生的熱來製造蒸汽。</p>
      <p>燃料是堆疊在<b>燃料棒</b>中的氧化鈾燃料丸。當一顆中子撞擊 U-235 原子核時,原子核分裂成兩個較小的原子核(分裂碎片),以熱的形式釋放約 ${M.FISSION.mev} MeV 的能量,並放出兩三個可以使更多原子核分裂的中子:這就是<b>連鎖反應</b>。<b>控制棒</b>吸收中子;放下它們會使反應減慢。水把熱帶走以產生蒸汽,蒸汽像化石燃料電廠一樣推動渦輪機和發電機。</p>
      <p><b>放射性。</b>不穩定(放射性)的原子核藉由放出輻射而失去能量。分裂碎片具有強烈的放射性,而 U-235 本身衰變緩慢(半衰期 ${k(M.HALF.u235 / 1e6)} 百萬年),所以用過的燃料在數千年內仍然危險,必須儲存並隔離;目前還沒有任何國家有已啟用的永久處置場。</p>
      <p><b>半衰期</b>是放射性樣品有一半衰變所需的時間。經過 <i>n</i> 個半衰期後,剩下的比例是 (½)<sup><i>n</i></sup>。銫-137 是一種分裂產物,半衰期為 ${M.HALF.cs137} 年:</p>
      <div class="eq">${tex(String.raw`\frac{${F(3 * M.HALF.cs137, 2)}\ \text{yr}}{${M.HALF.cs137}\ \text{yr}} = 3 \text{ half-lives}`)}</div>
      <div class="eq">${tex(String.raw`\left(\tfrac12\right)^3 = \tfrac18 = ${F(100 * M.remaining(3 * M.HALF.cs137))}\%\ \text{left}`)}</div>
      <p><b>取捨。</b>核能是不可再生的(鈾是開採來的),但運轉時不排放空氣污染物或 CO<sub>2</sub>。它確實會造成<b>熱污染</b>(排回河川的暖水),並產生有害的固體廢物。2023 年,它供應了美國 ${M.US_ELEC.nuclear}% 的電力(EIA)。</p>
      <table class="data">
        <tr><th>事故</th><th>地點</th><th>年份</th></tr>
        ${M.ACCIDENTS.map(([n, w, y]) => `<tr><td>${n}</td><td>${w}</td><td>${y}</td></tr>`).join('')}
      </table>
      <p>在三哩島,一次部分爐心熔毀釋放了少量放射性氣體。在車諾比,一座反應爐爆炸並起火,使放射性落塵散布到歐洲;其周圍的一個區域至今仍被封閉。在福島,地震與海嘯使冷卻系統失效,三個爐心熔毀,放射性物質進入空氣與太平洋。</p>`,
    cam: { target: [ST.nuke - 0.4, 0, 0], az: 6, el: 8, dist: 40 }, lit: 'fission', look: {}, scene: 'nuke',
    fig: "反應爐與連鎖反應",
  },
  {
    kicker: '6.7', title: "來自生質的能源", sub: "木材、木炭、糞便與乙醇",
    body: `
      <p class="lede"><b>生質</b>是來自活著或最近還活著的生物的燃料:木材、木炭、作物殘餘、乾燥的糞便,以及用作物製成的液體燃料。</p>
      <p><b>燃燒生質</b>能以低成本提供熱,在許多開發中國家,它是烹飪和取暖的主要燃料。但它會釋放<b>二氧化碳、一氧化碳、氮氧化物、微粒與揮發性有機化合物</b>。在室內的明火上燃燒時,它是室內空氣污染的主要原因。砍樹當燃料的速度比樹木再生的速度快,就會造成<b>森林砍伐</b>。</p>
      <p><b>乙醇</b>是將玉米或甘蔗中的糖發酵,再蒸餾製成的。它可以取代汽油,或與汽油混合。乙醇中的碳是作物僅在幾個月前才從空氣中吸收的,所以燃燒它不會向大氣增加新的碳:圖中的碳(黑色)沿著一個封閉的循環,從空氣到玉米、到汽車,再回到空氣。</p>
      <p>問題出在<b>能源投資報酬比</b>。種植、施肥、收穫和蒸餾玉米需要化石能量(紅色),而這些能量確實會增加碳。一項研究發現,玉米乙醇每投入一單位用來製造它的化石能量,含有 ${M.EROI} 單位的能量(USDA,2002),淨增加僅有 ${Math.round(100 * (M.EROI - 1))}%。甘蔗製成的乙醇表現好得多,因為甘蔗含糖更豐富,而且它的殘渣可以供蒸餾廠作燃料。種植燃料作物也會從糧食作物那裡占用土地、水與肥料。</p>
      <div class="eq">${tex(String.raw`\text{net energy} = \text{energy out} - \text{energy in};\qquad \text{EROI} = \frac{\text{energy out}}{\text{energy in}}`)}</div>`,
    cam: { target: [ST.bio + 0.6, 1.4, 0], az: 4, el: 8, dist: 42 }, lit: 'fossil7', look: {}, scene: 'bio',
    fig: "玉米乙醇",
  },
  {
    kicker: '6.8', title: "太陽能", sub: "太陽光電、主動式與被動式太陽能",
    body: `
      <p class="lede">陽光可以直接轉變成電，或是以熱的形式被捕獲。</p>
      <p><b>太陽光電（PV）電池</b>直接把光轉變成電。一個電池是兩層摻有不同雜質的矽（n 型與 p 型）。光線照射時，會把兩層交界處的電子撞鬆，而交界處把它們往同一個方向推：繞過外部電路，通過它所供電的任何裝置，再流回來。一個好的模組可轉換約 ${pct(M.PV.eff)} 的光：在全日照下，每 m² ${k(M.PV.sun)} W，每平方公尺約可得到 ${Math.round(M.PV.eff * M.PV.sun)} W。PV 只有在太陽照耀時才能運作，所以它的輸出取決於緯度、季節、天氣和一天中的時間。</p>
      <p><b>主動式太陽能</b>系統使用泵和風扇等機械或電力設備來收集並輸送太陽的熱：例如加熱水的屋頂集熱器，或是以鏡子把陽光聚焦來產生蒸汽的<b>聚光型太陽能發電</b>電廠。</p>
      <p><b>被動式太陽能</b>設計不需要任何設備就能捕捉熱。圖中位於北緯 ${M.LAT}° 的住宅，有朝南的大窗戶、白天吸收熱量並在夜晚釋放的高密度地板（蓄熱體），以及一個遮陽板。冬至正午的太陽在地平線上 ${F(M.NOON.winter)}°，夏至則為 ${F(M.NOON.summer)}°（離天頂 ${M.LAT}° ∓ ${M.TILT}°）：</p>
      <div class="eq">${tex(String.raw`90^\circ - ${M.LAT}^\circ - ${M.TILT}^\circ = ${F(M.NOON.winter, 2)}^\circ \qquad 90^\circ - ${M.LAT}^\circ + ${M.TILT}^\circ = ${F(M.NOON.summer, 2)}^\circ`)}</div>
      <p>這個遮陽板會遮住高於 ${Math.round(M.SHADE_ELEV)}° 的任何陽光使其照不進窗戶：低角度的冬季陽光照得到地板；高角度的夏季陽光照不到。</p>
      <p><b>優缺點。</b>太陽能運作時不產生空氣污染或 CO<sub>2</sub>，環境衝擊小，但太陽能板要花錢，開採其金屬會有衝擊，而且大型太陽能發電場可能破壞沙漠生態系。</p>`,
    cam: { target: [ST.solar - 0.2, 1.2, 0], az: 8, el: 8, dist: 36 }, lit: 'sun8', look: {}, scene: 'solar',
    fig: "太陽能電池與被動式住宅",
  },
  {
    kicker: '6.9', title: "水力發電", sub: "水壩、川流式與潮汐",
    body: `
      <p class="lede">水力發電把流動的水的能量轉變成電：水推動渦輪機，渦輪機帶動發電機。</p>
      <p><b>水壩。</b>橫跨河流的水壩把水擋住形成水庫。水從水庫經由一條管道（<b>壓力鋼管</b>）落下，到達壩底的渦輪機：位能變成動能，再變成電。落下的高度稱為<b>水頭</b>。每立方公尺的水（${k(D.rho)} kg）落下 ${D.h} m 時會釋放出</p>
      <div class="eq">${tex(String.raw`mgh = ${k(D.rho)} \times ${D.g} \times ${D.h}`)}</div>
      <div class="eq">${tex(String.raw`= ${k(M.J_PER_M3)}\ \text{J} \approx ${F(M.J_PER_M3 / M.KWH_MJ / 1e6, 2)}\ \text{kWh}`)}</div>
      <p>圖中的模型水壩每秒讓 ${D.Q} m³ 的水通過效率為 ${pct(D.eff)} 的渦輪機：每秒 ${pct(D.eff)} × ${k(M.J_PER_M3)} J × ${D.Q} ≈ ${Math.round(M.DAM_MW)} MW。中國的三峽大壩是最大的，渦輪機容量為 ${k(M.THREE_GORGES_MW)} MW。</p>
      <p><b>川流式</b>電廠把渦輪機放在河流本身的水流中，幾乎不需要水庫，或完全不需要。<b>潮汐</b>發電則利用潮水進出海灣或河口的水流來推動渦輪機。</p>
      <p><b>優缺點。</b>水力發電廠運作時不產生空氣污染或廢棄物，而且可以調整流量來配合需求。但水壩的建造成本很高。水庫會淹沒土地、山谷與城鎮；棲地消失或改變；水壩阻擋鮭魚等洄游魚類；原本會滋養下游河流的沉積物則沉積在壩後。</p>`,
    cam: { target: [ST.hydro + 0.2, 0.2, 0], az: 24, el: 12, dist: 34 }, lit: 'penstock', look: {}, scene: 'hydro',
    fig: "水力發電水壩",
  },
  {
    kicker: '6.10', title: "地熱能", sub: "來自地球內部的熱",
    body: `
      <p class="lede">地球內部很熱，熱來自放射性元素的衰變，以及行星形成時留下的熱。地熱能就是利用這些熱。</p>
      <p><b>地熱發電廠</b>透過生產井抽取被熱岩加熱的水。到了地表，水閃化為蒸汽，推動渦輪機與發電機。冷卻後的水再透過注入井打回地下重新加熱，所以圖中的循環是封閉的。在熱岩位置較淺的地方，它的熱也可以直接為建築物供暖。</p>
      <p><b>適用之處。</b>熱岩靠近地表之處多在板塊邊界與熱點：冰島、紐西蘭、美國西部、肯亞、印尼。位於大西洋中洋脊上的冰島，約有 ${M.ICELAND.elec}% 的電力與約 ${M.ICELAND.heat}% 的家庭供暖來自地熱能（冰島國家能源局，2020 年）。</p>
      <p><b>優缺點。</b>只要水被重新注入，且岩石冷卻的速度沒有快過它重新受熱的速度，地熱能就是可再生的。地熱電廠排放的 CO<sub>2</sub> 比化石燃料電廠少得多，而且日夜運轉。但深層鑽井很昂貴，而且世界上大多數地方的熱埋得太深，無法以低成本取得。熱水可能釋放<b>硫化氫</b>（H<sub>2</sub>S），這是一種有毒氣體，聞起來像臭雞蛋。</p>`,
    cam: { target: [ST.geo, 0.4, 0], az: 10, el: 8, dist: 36 }, lit: 'geowells', look: {}, scene: 'geo',
    fig: "地熱發電廠",
  },
  {
    kicker: '6.11', title: "氫燃料電池", sub: "氫與氧變成水與電",
    body: `
      <p class="lede">燃料電池把氫與空氣中的氧結合成水，並以電的形式而不是火焰釋放能量。</p>
      <div class="eq">${tex(String.raw`\mathrm{2\,H_2 + O_2 \rightarrow 2\,H_2O}`)}</div>
      <p><b>運作方式。</b>在<b>陽極</b>，觸媒把每個 H<sub>2</sub> 分解成兩個質子（H<sup>+</sup>）和兩個電子。電極之間的<b>薄膜</b>只讓質子通過，所以電子必須繞過外部電路，通過馬達或燈泡：這就是電流。在<b>陰極</b>，電子、質子與氧結合成水。一個電池約產生 ${M.CELL.volts} V；把多個串聯成一疊，就能為汽車或建築物供電。</p>
      <p><b>優缺點。</b>唯一的排放物是水：使用地點不產生 CO<sub>2</sub> 或空氣污染物。但氫不是能源；它是能量的載體，而且製造它要花能量。美國約有 ${M.H2_FROM_GAS}% 的氫是用天然氣製造的，會釋放 CO<sub>2</sub>（美國能源部）。用風力或太陽能的電來電解水所製造的氫是乾淨的，但成本較高。燃料電池及其觸媒很昂貴，而且氫難以儲存和運送。</p>`,
    cam: { target: [ST.cell, 0.8, 0], az: 8, el: 8, dist: 26 }, lit: 'protons', look: {}, scene: 'cell',
    fig: "氫燃料電池",
  },
  {
    kicker: '6.12', title: "風能", sub: "移動的空氣推動渦輪機",
    body: `
      <p class="lede">風力發電機把移動空氣的動能轉變成電。風推動葉片；轉子帶動軸，通常經過變速箱，再由<b>機艙</b>內的發電機把機械能轉換為電能。</p>
      <p><b>功率曲線。</b>低於<b>切入</b>風速時（圖中模型 ${M.TURB.P} MW 渦輪機為 ${M.TURB.cutIn} m/s），渦輪機不發電。之後輸出急遽上升，因為風中的功率與風速的三次方成正比：風速加倍，功率就是 2<sup>3</sup> = 8 倍。在<b>額定</b>風速（${M.TURB.rated} m/s）時達到滿功率並維持在那裡。超過<b>切出</b>風速（${M.TURB.cutOut} m/s）後，為了自我保護而停機。</p>
      <p>渦輪機設置在風強而穩定的地方：開闊的平原、山脊和離岸。2023 年風能占美國電力的 ${M.US_WIND}%（EIA）。</p>
      <p><b>優缺點。</b>風能是可再生且乾淨的：不用燃料，運作時不產生空氣污染或 CO<sub>2</sub>，而且渦輪機下方的農地仍可耕作。但它具有間歇性，需要土地與輸電線路，鳥類和蝙蝠飛進旋轉的葉片時會被殺死。有些人反對噪音和景觀。</p>`,
    cam: { target: [ST.wind - 0.6, 0.4, 0], az: 16, el: 6, dist: 38 }, lit: 'rotor', look: {}, scene: 'wind',
    fig: "風力發電機與其功率曲線",
  },
  {
    kicker: '6.13', title: "節約能源", sub: "最便宜的能源是沒有用掉的能源",
    body: `
      <p class="lede">用較少的能源達到相同的結果，既省錢，也同時減少所有來源的污染。</p>
      <p><b>在家裡。</b>住宅經由牆壁、屋頂和窗戶散失熱量的速率，與室內外的溫差成正比。調低恆溫器，尤其是在夜間或外出時，會縮小這個溫差（圖中的紅色箭頭）。在模型住宅中，外面 ${H.out} °C 時，把恆溫器從 ${H.day} °C 調低到 ${H.night} °C，持續 ${H.hours} 小時，可以節省</p>
      <div class="eq">${tex(String.raw`\frac{${H.hours}\ \text{h} \times (${H.day} - ${H.night})\,{}^\circ\text{C}}{24\ \text{h} \times (${H.day} - ${H.out})\,{}^\circ\text{C}} \approx ${F(100 * M.SAVE_FRAC)}\%`)}</div>
      <p>的暖氣能源。</p>
      <p>其他做法：隔熱材料與氣密窗、減少熱水的使用、節能家電，以及節能造景（向陽面種遮蔭樹，迎風面設防風林）。</p>
      <p><b>照明。</b>白熾燈泡約把 ${pct(M.INC_HEAT)} 的能量變成熱。LED 用 ${B.led} W 而不是 ${B.inc} W 就能提供相同的光。每天使用 ${B.hours} 小時，一年下來：</p>
      <div class="eq">${tex(String.raw`${B.inc}\ \text{W} \times ${B.hours}\ \text{h} \times ${B.days} = ${k(B.inc * B.hours * B.days)}\ \text{Wh} = ${F(incKwh)}\ \text{kWh}`)}</div>
      <div class="eq">${tex(String.raw`${B.led}\ \text{W} \times ${B.hours}\ \text{h} \times ${B.days} = ${F(ledKwh)}\ \text{kWh}`)}</div>
      <p>以每 kWh $${F(B.price, 2)}（2023 年美國平均，EIA）計算，一顆燈泡一年是 $${F(incKwh * B.price, 2)} 對 $${F(ledKwh * B.price, 2)}。</p>
      <p><b>大規模的做法。</b>提高車輛的燃油經濟性；改用純電動車和油電混合車；擴充大眾運輸；並興建綠建築，具備良好的隔熱、被動式太陽能設計、高效率的暖氣與冷氣，以及綠屋頂。</p>`,
    cam: { target: [ST.save + 0.4, 0, 0], az: 10, el: 10, dist: 34 }, lit: 'heatloss', look: {}, scene: 'save',
    fig: "節省熱與光",
  },
];

const c = (s, key) => M.clk(s, key);
const rk = M.RANKS;
export const PLATES = {
  ground1: { text: "煤層上方的岩石，由礦坑豎井通往下方。", facts: () => [] },
  seam: { text: "煤：數量固定的存量，需要數百萬年才能形成。每開採一塊，剩下的就少一塊。", facts: s => [["剩餘的煤塊", `${M.blocksLeft(c(s, 'stock'))} of ${M.STOCK.blocks}`]] },
  mined: { text: "煤沿著豎井向上運送，將在數十年內被燃燒。以人類的時間尺度來看，它不會被補充：不可再生。", facts: s => [["本輪已開採", `${M.STOCK.blocks - M.blocksLeft(c(s, 'stock'))}`]] },
  forest: { text: "林地是可再生但可耗竭的：只有砍伐速度不快於樹木再生的速度，才能持續下去。這裡每有另一棵長回來，就砍倒一棵。", facts: s => [["完全長成的樹", `${M.treesStanding(c(s, 'stock'))} of ${M.STOCK.trees}`]] },
  sun1: { text: "陽光是不可耗竭的：利用陽光的太陽能板不會讓其他人或明天少掉任何陽光。", facts: () => [] },
  developed: { text: "美國和德國的人均能源用量遠高於開發中國家，不過自 2000 年以來已經下降。", facts: s => { const w = M.yearW(c(s, 'use')); return P.filter(p => p.dev).map(p => [p.name, `${GJ(M.perCap(p, w))} GJ`]); } },
  developing: { text: "中國和印度：隨著工業化，人均能源用量上升，主要來自煤。", facts: s => { const w = M.yearW(c(s, 'use')); return P.filter(p => !p.dev).map(p => [p.name, `${GJ(M.perCap(p, w))} GJ`]); } },
  worldavg: { text: "2023 年的世界平均：一次能源總量除以全球所有活著的人。", facts: () => [["每人", `${M.WORLD_GJ} GJ`]] },
  mix: { text: "2023 年全世界各來源的一次能源，按比例繪製。石油、煤和天然氣（深色方塊）占主導。", facts: () => [['total', `${M.MIX_TOTAL} EJ`], ["化石燃料", pct(M.FOSSIL_SHARE)]] },
  ...Object.fromEntries(rk.map(r => [r.key, { text: { plant: "死去的植物堆積在沼澤中，那裡積水的泥漿使氧氣無法進入。", peat: "泥炭：部分分解的植物物質。可以切下、曬乾後燃燒。", lignite: "褐煤：柔軟的棕色煤，仍含水；煤階最低，每公斤的熱量最少。", sub: "次煙煤：比褐煤含碳更多、含水更少。", bit: "煙煤：埋得更深、溫度更高；世界上大部分電力來自它。", anth: "無煙煤：最硬的煤，含碳最多、每公斤熱量最高，也最稀少。" }[r.key], facts: () => r.c ? [['carbon', `${r.c[0]}–${r.c[1]}%`]] : [['carbon', "還不是煤"]] }])),
  burial: { text: "埋得越深，熱量越多（紅色），上方岩石的重量也越大（灰色）。兩者共同排出水分並使碳濃縮。", facts: s => [["這一層", rk[Math.min(Math.floor(M.U(c(s, 'coal'), 'coal') * rk.length), rk.length - 1)].name]] },
  carbon: { text: "每種煤開採時的含碳量，以質量百分比表示（EIA）。範圍重疊很少：煤階與含碳量一致。", facts: () => rk.filter(r => r.c).map(r => [r.name, `${r.c[0]}–${r.c[1]}%`]) },
  basement: { text: "沉積物下方古老的結晶岩：其中不會形成石油。", facts: () => [] },
  source: { text: "富含被掩埋浮游生物的頁岩。在深處經過數百萬年的加熱，其有機物變成石油和天然氣。", facts: () => [] },
  reservoir: { text: "孔隙相連的砂岩，像海綿一樣：石油和天然氣可以穿過它，並聚集在其中。", facts: () => [] },
  cap: { text: "封住儲集層的不透水層（頁岩或鹽層）。沒有它，石油就會上升到地表而流失。", facts: () => [] },
  over: { text: "上方後來沉積的較年輕岩層，與下方各層一起被褶皺成拱形：背斜。", facts: () => [] },
  pool: { text: "圈閉：石油和天然氣被封蓋岩層攔住，停留在褶皺頂部，漂浮在水上，氣在油之上。", facts: () => [['oil', `全世界最大的已探明蘊藏量：${M.RESERVES.oil[0][0]} ${F(M.RESERVES.oil[0][1])}%`]] },
  well1: { text: "鑽入圈閉頂部的油井會到達天然氣和石油。", facts: () => [] },
  migrate: { text: "石油和天然氣比岩石孔隙中的水輕，所以向上升，穿過砂岩，沿著褶皺到達最高點。", facts: () => [] },
  soil5: { text: "地表的土壤和鬆散岩石。", facts: () => [] },
  aquifer: { text: "含水層：含有地下水的岩石，常是城鎮的飲用水。井套管從中穿過。", facts: () => [] },
  rock5: { text: "在真實的天然氣田中，頁岩位於數千公尺深處，遠在含水層之下。", facts: () => [] },
  shale: { text: "頁岩把氣體留在互不相通的細小孔隙中，所以氣體無法流向一般的油井。", facts: () => [] },
  frackwell: { text: "井從垂直轉為水平，沿著薄薄的頁岩層延伸數公里。流體在高壓下被泵入井中。", facts: s => [['pumping', pct(M.frackPhase(c(s, 'frack')).pump)]] },
  fractures: { text: "壓力使頁岩破裂；流體中的砂把裂縫撐開，讓氣體得以流出。", facts: () => [['fluid', `${M.FLUID.water}% 水、${M.FLUID.sand}% 砂、${M.FLUID.chem}% 化學物質`]] },
  gasflow: { text: "天然氣（甲烷）沿著井向上，再沿管線輸送，被燃燒。", facts: s => [['flowing', pct(M.frackPhase(c(s, 'frack')).gas)]] },
  risks: { text: "套管滲漏到含水層造成的地下水污染；揮發性有機化合物從油井以及儲存在地表的回流水中逸出。", facts: () => [] },
  plant5: { text: "氣體在鍋爐下燃燒；蒸汽推動渦輪機與發電機；蒸汽被冷凝後再泵回。燃料約三分之二的能量以廢熱形式散失。", facts: () => [['efficiency', pct(M.PLANT_EFF)]] },
  vessel: { text: "鋼製的反應爐壓力槽。流過爐心的水把熱帶出來製造蒸汽，並使中子減速，讓它們更容易分裂 U-235。", facts: () => [] },
  fuel: { text: "燃料棒：一疊疊氧化鈾燃料丸，U-235 濃縮到百分之幾。", facts: () => [["U-235 的半衰期", `${k(M.HALF.u235 / 1e6)} 百萬年`]] },
  control: { text: "控制棒吸收中子。插入爐心時，它們使連鎖反應減慢；拉起時，則讓反應加快。", facts: () => [] },
  fission: { text: "一個中子撞擊 U-235；原子核分裂成兩個碎片，並釋放能量和中子。", facts: () => [["每次核分裂的能量", `約 ${M.FISSION.mev} MeV`], ["釋放的中子", "2 或 3 個"]] },
  neutrons: { text: "每次核分裂釋放兩三個中子。其中一個繼續分裂另一個原子核；其他的被吸收（這裡是被控制棒吸收），或逸出。", facts: () => [] },
  decay: { text: `用過燃料中的銫-137：每 ${M.HALF.cs137} 年有一半衰變。`, facts: s => { const t = M.decayT(c(s, 'nuke')); return [['years', F(t, 0)], ['left', `${F(100 * M.remaining(t))}%`]]; } },
  farm: { text: "玉米在生長時透過光合作用吸收 CO₂。", facts: () => [] },
  ethanol: { text: "酵母把玉米的糖發酵成乙醇；蒸餾需要大量的熱，把乙醇與水分離。", facts: () => [] },
  car: { text: "燃燒乙醇的引擎把 CO₂ 還給空氣，這些碳與玉米吸收的是同一批碳。", facts: () => [] },
  air7: { text: "大氣：碳從這裡離開進入玉米，又從汽車回來。", facts: () => [] },
  cloop: { text: "乙醇中的碳走過一個封閉的循環，所以燃燒它不會向空氣增加新的碳。", facts: () => [] },
  fossil7: { text: "耕種與蒸餾所用的化石能源：柴油、由天然氣製成的肥料、蒸餾器的熱。這些碳是空氣中新增的。", facts: () => [["每單位投入的產出能量", `${M.EROI}`]] },
  eroi: { text: "玉米乙醇的能源投資報酬率（USDA，2002 年）：很低，所以淨收益很小。", facts: () => [['in', '1.00'], ['out', `${M.EROI}`]] },
  pvcell: { text: "兩層矽，n 型疊在 p 型上。光在兩者交界處釋出電子，交界處把它們推入電路。", facts: () => [['efficiency', pct(M.PV.eff)], ["全日照", `${k(M.PV.sun)} W/m²`]] },
  photons: { text: "以光子形式抵達的陽光。每個被吸收的光子都可以釋出一個電子。", facts: () => [] },
  current: { text: "電子被驅動繞過電路，通過燈泡，再回到電池中：直流電。", facts: () => [] },
  house8: { text: "被動式太陽能住宅：朝南的玻璃、儲存熱量的高密度地板，沒有泵或風扇。", facts: s => [["照在地板上的陽光", M.sunElev(c(s, 'solar')) > M.SHADE_ELEV ? "沒有，被遮住" : 'yes']] },
  overhang: { text: "尺寸設計成讓高角度的夏季陽光照不進窗戶，而低角度的冬季陽光能從下方照進來。", facts: () => [["遮住高於此角度的陽光", `${Math.round(M.SHADE_ELEV)}°`]] },
  sun8: { text: `北緯 ${M.LAT}° 的正午太陽，在冬至時位於地平線上 ${F(M.NOON.winter)}°，夏至時為 ${F(M.NOON.summer)}°，在這兩者之間移動。`, facts: s => [["正午高度角", `${F(M.sunElev(c(s, 'solar')))}°`]] },
  dam: { text: "混凝土水壩攔住河水並抬高水位，使水有更大的落差。", facts: () => [['head', `${D.h} m`]] },
  lake9: { text: "水庫淹沒壩後的山谷：棲地消失、魚類洄游受阻、沉積物被攔住。", facts: () => [] },
  hturb: { text: "落下的水推動渦輪機；它的軸帶動上方的發電機。", facts: () => [['flow', `${D.Q} m³/s`], ['power', `${Math.round(M.DAM_MW)} MW`]] },
  penstock: { text: "壓力鋼管把水從水庫向下輸送穿過水壩。它的位能轉變成動能。", facts: () => [["每 m³ 的能量", `${k(M.J_PER_M3)} J`]] },
  crust10: { text: "熱區上方的地殼。", facts: () => [] },
  hot: { text: "由岩漿從下方加熱的熱岩，靠近板塊邊界或熱點。", facts: () => [] },
  geowells: { text: "冷水（藍色）沿注入井下降，在熱岩中被加熱，再以蒸汽和熱水（紅色）的形式從生產井上來。", facts: () => [] },
  geoplant: { text: "蒸汽推動渦輪機與發電機；然後被冷卻並泵回地下。", facts: () => [["冰島的地熱發電占比", `約 ${M.ICELAND.elec}%`]] },
  h2s: { text: "來自深層水的硫化氫：有毒，聞起來像臭雞蛋。", facts: () => [] },
  anode: { text: "在陽極，觸媒把 H₂ 分解成質子和電子。", facts: () => [] },
  cathode: { text: "在陰極，氧、質子和電子結合成水。", facts: () => [] },
  membrane: { text: "質子交換膜讓質子通過但不讓電子通過，迫使電子繞過外部電路。", facts: () => [] },
  circuit: { text: "外部電路：電子從陽極經過負載流向陰極，這就是電。", facts: () => [["每個電池", `約 ${M.CELL.volts} V`]] },
  h2: { text: "氫氣，燃料。目前大部分是用天然氣製造的。", facts: () => [["由天然氣製造的美國氫氣", `約 ${M.H2_FROM_GAS}%`]] },
  o2: { text: "來自空氣的氧。", facts: () => [] },
  protons: { text: "質子（H⁺）從陽極穿過薄膜到陰極。", facts: () => [['product', "只有水"]] },
  tower: { text: "高塔把轉子抬到更快、更穩定的風中。", facts: () => [] },
  nacelle: { text: "機艙內有增速齒輪箱(把緩慢的轉子轉速加快)和發電機(把旋轉轉換為電)。", facts: () => [] },
  rotor: { text: "葉片捕捉風的動能,帶動轉子轉動。", facts: s => { const v = M.windV(c(s, 'wind')); return [['wind', `${F(v)} m/s`], ['power', `${F(M.power(v), 2)} MW`]]; } },
  wind12: { text: "流動的空氣。它所攜帶的功率與風速的三次方成正比。", facts: s => [['wind', `${F(M.windV(c(s, 'wind')))} m/s`]] },
  pcurve: { text: "一座 3 MW 模型風力發電機的輸出與風速的關係:低於切入風速時為零,接著陡峭地以三次方上升,在額定功率時持平,高於切出風速時關閉。", facts: () => [['cut-in', `${M.TURB.cutIn} m/s`], ['rated', `${M.TURB.rated} m/s`], ['cut-out', `${M.TURB.cutOut} m/s`]] },
  house13: { text: "冬天的一間房子。每散失一瓦的熱,都必須由暖氣補上。", facts: () => [['outside', `${H.out} °C`]] },
  furnace: { text: "暖爐燃燒燃料(或熱泵使用電力)來補充散失的熱。", facts: () => [] },
  thermostat: { text: `白天設定為 ${H.day} °C,夜間 ${H.hours} 小時設定為 ${H.night} °C。`, facts: s => [["設定為", `${F(M.thermo(c(s, 'save')))} °C`]] },
  heatloss: { text: "熱量透過牆壁、屋頂和窗戶流出,與室內外溫差成正比。設定越低,箭頭越短。", facts: s => [["與白天相比的損失", pct((M.thermo(c(s, 'save')) - H.out) / (H.day - H.out))]] },
  bulbs: { text: "兩顆發出相同光線的燈泡。LED 只用一小部分的功率。", facts: () => [["白熾燈泡,一年", `${F(incKwh)} kWh`], ["LED,一年", `${F(ledKwh)} kWh`]] },
  bulbheat: { text: "白熾燈泡的大部分能量以熱而不是光的形式散失。", facts: () => [["以熱的形式", `about ${pct(M.INC_HEAT)}`]] },
};
