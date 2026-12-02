// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => Math.round(x).toLocaleString('en-US'), f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dx = 0) => ({ target: [X + dx, 0, 1.4], az: 0, el: 52, dist: 88 });
const nm = M.nm, C = M.COMP, val = M.val, at = M.at;
const dbl = c => M.RNI[c] > 0 ? `${Math.round(M.double70(M.RNI[c]))} years` : "不會加倍";
const D = Object.fromEntries(M.DENSITY.map(d => [d.key, d.v]));
const TOWN_OVER = M.TOWN.services.map(s => [s.name, M.overAt(s.cap)]);
const UAE = C['United Arab Emirates'];

export const PAGES = [
  {
    kicker: "第2章", title: "人口與遷移", sub: "人們住在哪裡、如何增長、為何遷移",
    body: `
      <p class="lede">${M.WORLD.year} 年,地球上約有 ${M.WORLD.pop} 十億人(聯合國)。他們的分布極不均勻:三分之一的人只住在兩個國家,印度和中國,而廣大的沙漠、冰原和森林幾乎沒有人煙。其中約 ${M.WORLD.migrants} 百萬人,也就是人類的 ${M.WORLD.migShare}%,住在出生國以外的國家(UN DESA,${M.WORLD.migYear})。</p>
      <p>這個單元提出三個問題。<b>人們住在哪裡,為什麼?</b>自然因素與人文因素解釋了這種分布,不同的密度指標則顯示不同的壓力。<b>人口如何變化?</b>出生、死亡和遷移改變人口的規模,也改變人口依年齡與性別的結構;人口轉型等模型描述長期的模式,而政府則試圖加以引導。<b>人們為什麼遷移,又帶來什麼影響?</b>推力與拉力因素、被迫與自願的遷移,以及遷移來回傳送的僑匯、勞力與想法。</p>
      <p>圖中是化為地形起伏的世界:每個國家的磚塊依其人口密度升起(用對數尺度),${blue('blue')};印度和中國是 ${red('red')}。移民沿著 ${red('red')} 色弧線從墨西哥步行前往美國,這是世界上最大的移民走廊:有將近 ${M.CORRIDOR.n} 百萬名出生於墨西哥的人住在美國(IOM)。</p>
      <table class="data">
        <tr><th>主題</th><th></th></tr>
        <tr><td>2.1</td><td>人口分布</td></tr>
        <tr><td>2.2</td><td>人口分布的後果</td></tr>
        <tr><td>2.3</td><td>人口組成</td></tr>
        <tr><td>2.4</td><td>人口動態</td></tr>
        <tr><td>2.5</td><td>人口轉型模型</td></tr>
        <tr><td>2.6</td><td>馬爾薩斯理論</td></tr>
        <tr><td>2.7</td><td>人口政策</td></tr>
        <tr><td>2.8</td><td>女性與人口變遷</td></tr>
        <tr><td>2.9</td><td>人口老化</td></tr>
        <tr><td>2.10</td><td>遷移的原因</td></tr>
        <tr><td>2.11</td><td>被迫遷移與自願遷移</td></tr>
        <tr><td>2.12</td><td>遷移的影響</td></tr>
      </table>
      <p>第 2 單元約占 AP 考試的 12–17%。</p>`,
    cam: { target: [ST.cover + 0.5, 0, 1.4], az: 0, el: 50, dist: 88 }, lit: 'giants', look: {}, scene: 'cover',
    fig: "以地形起伏呈現的世界人口",
  },
  {
    kicker: '2.1', title: "人口分布", sub: "人們住在哪裡,以及衡量擁擠程度的三種方法",
    body: `
      <p class="lede">人們聚集在土地、水和氣候足以養活他們的地方,以及歷史、工作機會和政府吸引他們前往的地方。同一個國家,看你衡量哪一種密度,可能顯得空曠,也可能顯得擁擠。</p>
      <p><b>自然因素。</b>氣候(太冷、太乾或太濕)、地形(高山、陡坡)和水,決定了幾千年來哪裡可以耕種。大多數人住在中緯度的低地肥沃平原和河谷,以及海岸附近:中國東部、恆河平原、爪哇、歐洲、尼羅河。沙漠、極地、高山和濃密的熱帶森林則人煙稀少。</p>
      <p><b>人文因素。</b>經濟(工作、港口、工業)、政治(首都、邊界、政府的移民安置)和歷史(古老的農業核心區、殖民時期的港口城市)等力量,使人口更加集中。如今世界上有一半以上的人住在城市。</p>
      <p><b>三種密度。</b><b>算術密度</b>是每單位土地總面積上的人數:孟加拉每平方公里有 ${n(M.DENS.Bangladesh)} 人,加拿大 ${n(M.DENS.Canada)} 人(${M.YEAR},聯合國)。它容易計算,但看不出人實際在哪裡。<b>生理密度</b>是每單位<i>可耕</i>地上的人數:數字高,表示能種植糧食的土地承受很大的壓力。<b>農業密度</b>是每單位可耕地上的<i>農民</i>人數:數字高通常表示農場小、機械少,因此顯示經濟較不發達;富國則是少數農民擁有大片土地。</p>
      <table class="data">
        <tr><th>埃及,${M.YEAR}</th><th>每平方公里</th><th>的</th></tr>
        ${M.DENSITY.map(d => `<tr><td>${d.name.toLowerCase()}</td><td>${n(d.v)}</td><td>${d.of}</td></tr>`).join('')}
      </table>
      <p>(聯合國世界人口展望 WPP;聯合國糧農組織 FAO;ILO。埃及的土地面積約 ${n(Math.round(M.EGYPT.land / 1000) * 1000)} 平方公里,其中 ${M.EGYPT.arable.toFixed(1)}% 為可耕地;約有 ${f1(M.EGYPT.farmers / 1e6)} 百萬人從事農業。)</p>
      <p>埃及的算術密度看起來不高。但它 ${f1(M.EGYPT.pop / 1e6)} 百萬人口幾乎都住在尼羅河谷與三角洲這條帶狀地區,依通常的估計約占 ${M.NILE_SHARE}%,所以它的生理密度是算術密度的 ${Math.round(D.phys / D.arith)} 倍。生理密度高的地方,國家可能進口糧食,或是在同一塊田地上更集約地耕作。</p>
      <p>圖中:埃及的磚塊,河谷與三角洲呈 ${red('red')},人們站在上面;三種密度以長條畫在同一個尺度上:算術密度(紙色)、農業密度(${blue('blue')})和生理密度(${red('red')})。</p>`,
    cam: { target: [ST.dist - 0.4, 1.4, 0.6], az: 0, el: 30, dist: 48 }, lit: 'phys', look: {}, scene: 'dist',
    fig: "埃及的三種密度",
  },
  {
    kicker: '2.2', title: "人口分布的後果", sub: "承載力與公共服務的壓力",
    body: `
      <p class="lede">人在哪裡、有多少人,影響著政治、經濟和社會生活。在特定的科技與財富水準下,一個地方能容納的人數有限,超過就會使土地、水和公共服務吃緊。</p>
      <p><b>承載力</b>是一個地區在不遭到破壞的情況下所能支持的人數。它不是固定的:灌溉、肥料、貿易和新的基礎建設會提高它,土壤侵蝕、乾旱和含水層下降則會降低它。當人口超過承載力,結果是相對於資源的<b>人口過剩</b>,而不只是人數很多:薩赫爾地區的牧民在每平方公里只有幾個人時就可能超過承載力,而荷蘭每平方公里有數百人卻沒有,因為它靠貿易取得所需。</p>
      <p><b>政治。</b>人口稠密的地區在依人口選出的立法機構中獲得更多席次;人口稀少的邊境地帶難以治理和防衛,有些國家會把人遷入這些地區(印尼的移民計畫把數百萬人從擁擠的爪哇遷到外島)。<b>經濟。</b>稠密的地方提供勞動力和市場;稀疏的地方則難以吸引投資。<b>社會。</b>拉哥斯和達卡等快速成長的城市,難以快到足以興建住宅、學校、診所、交通和供水,非正式聚落於是填補了這個缺口。在人口流失的地方則相反:孩子很少的日本村莊關閉學校,診所和商店也跟著關門。</p>
      <p>圖中是一座模型城市(假設),人口從 ${M.TOWN.p0} 千人開始,每年成長 ${100 * M.TOWN.r}%。它的各項服務都有固定的容量(${blue('blue')});需求逐一超過它們:</p>
      <table class="data">
        <tr><th>服務</th><th>可容納</th><th>多久後滿載</th></tr>
        ${M.TOWN.services.map((s, i) => `<tr><td>${s.name.toLowerCase()}</td><td>${s.cap} 千</td><td>${f1(TOWN_OVER[i][1])} 年</td></tr>`).join('')}
      </table>
      <p>以每年 ${100 * M.TOWN.r}% 的速度成長,城市大約 ${Math.round(M.double70(100 * M.TOWN.r))} 年就會翻倍,所以今天建好的服務,除非同步擴充,否則一個世代內就會滿載。每個量表中的 ${red('red')} 是容量無法滿足的需求:擁擠的教室、排隊候診、限水。</p>`,
    cam: { target: [ST.cap - 1.0, 2.0, 1.0], az: 0, el: 16, dist: 54 }, lit: 'townpop', look: {}, scene: 'cap',
    fig: "城市的成長超過它的公共服務",
  },
  {
    kicker: '2.3', title: "人口組成", sub: "人口金字塔、性別比與扶養比",
    body: `
      <p class="lede">人口金字塔呈現一個人口的年齡與性別結構:每五歲一組為一條橫條,男性在左,女性在右。它的形狀記錄了過去的出生、死亡和遷移,並預測未來。</p>
      <p><b>擴張型</b>金字塔底部寬,屬於出生率高、快速成長的人口:尼日有 ${Math.round(C.Niger.youngShare)}% 的人不到 15 歲。<b>靜止型</b>(或接近靜止型)金字塔各年齡組大致相等,一直到老年:美國。<b>縮減型</b>金字塔底部比中間窄,這是出生很少的人口的特徵,若沒有移民就會縮減:日本。</p>
      <p>世代群在金字塔上呈現為凸起。美國的<b>嬰兒潮</b>(1946–1964 年出生)是 ${M.YEAR} 年約 60–77 歲的那條寬帶,他們的子女則在 30 多歲形成第二個凸起。日本的兩個凸起,一是戰後自己的嬰兒潮(70 多歲),一是嬰兒潮世代的子女(約 50 歲)。戰爭、饑荒和政策會留下缺口。</p>
      <p><b>性別比</b>是每 100 名女性對應的男性人數。每出生 100 名女嬰約有 105 名男嬰,但女性壽命較長,所以較高齡的年齡組偏向女性(日本 85 歲以上有 ${n(M.PYR.Japan.female[17])} 千名女性,男性有 ${n(M.PYR.Japan.male[17])} 千名)。選擇性別的墮胎會扭曲出生時的性別比(中國、印度),男性勞動移民則扭曲目的地的性別比(見 2.12)。</p>
      <p><b>扶養比</b>是把通常太年輕或太年老而不能工作的人(0–14 歲和 65 歲以上),與工作年齡人口(15–64 歲)相比,每 100 人計算:(幼年 + 老年)÷ 工作年齡 × 100。</p>
      <table class="data">
        <tr><th>${M.YEAR}</th><th>15 歲以下</th><th>幼年扶養比</th><th>老年扶養比</th><th>總計</th><th>性別比</th></tr>
        ${M.PYRS.map(p => `<tr><td>${p.name}</td><td>${Math.round(C[p.c].youngShare)}%</td><td>${Math.round(C[p.c].ydr)}</td><td>${Math.round(C[p.c].odr)}</td><td>${Math.round(C[p.c].dr)}</td><td>${Math.round(C[p.c].sexRatio)}</td></tr>`).join('')}
      </table>
      <p>(UN WPP 2024。)尼日被扶養者幾乎都是兒童;日本的則大多是老人;兩者的扶養比都很高。年輕的人口具有<b>人口慣性</b>:即使生育率明天就降到替代水準,龐大的年輕世代群在步入生育年齡後,仍會使出生人數在數十年內維持高檔。</p>
      <p>圖中:各國的長條是占其自身人口的比例,${red('red')} 為 15 歲以下,${blue('blue')} 為 65 歲以上;游標一次爬升一個年齡組。</p>`,
    cam: { target: [ST.comp + 0.4, 2.3, 0], az: 0, el: 6, dist: 58 }, lit: 'niger', look: {}, scene: 'comp',
    fig: "三個人口金字塔",
  },
  {
    kicker: '2.4', title: "人口動態", sub: "出生率、死亡率、成長與倍增",
    body: `
      <p class="lede">人口因出生、死亡和遷移而改變。人口學家把每一項都量測為比率,使不同規模的國家可以相互比較。</p>
      <p><b>粗出生率</b>(CBR)是每年每 1,000 人的出生數;<b>粗死亡率</b>(CDR)是每年每 1,000 人的死亡數。兩者的差除以 10,就是<b>自然增加率</b>(RNI),以百分比表示:之所以叫自然,是因為不包括遷移。RNI = (CBR − CDR) ÷ 10。在固定的 RNI 下,人口約在 70 ÷ RNI 年後加倍(<b>70 法則</b>)。</p>
      <p><b>總生育率</b>(TFR)是以現行比率計算,一名女性一生平均生育的子女數;約 2.1 是很少孩子夭折時的<b>替代水準</b>。<b>嬰兒死亡率</b>(IMR)是每 1,000 名活產嬰兒中不滿一歲的嬰兒死亡數,是衡量醫療、營養和衛生的靈敏指標。年輕人口的低 CDR 可能掩蓋高嬰兒死亡率,而老年但健康的人口則可能有高 CDR(日本的就高於尼日)。</p>
      <table class="data">
        <tr><th>${M.YEAR}</th><th>CBR</th><th>CDR</th><th>RNI</th><th>加倍所需</th><th>TFR</th><th>IMR</th></tr>
        ${M.FEATURE.map(c => `<tr><td>${nm(c)}</td><td>${f1(M.CBR[c])}</td><td>${f1(M.CDR[c])}</td><td>${f2(M.RNI[c])}%</td><td>${dbl(c)}</td><td>${f2(M.TFR[c])}</td><td>${f1(M.IMR[c])}</td></tr>`).join('')}
        <tr><td>世界</td><td>${M.WORLD_RATES.cbr}</td><td>${M.WORLD_RATES.cdr}</td><td>${f2(M.rni(M.WORLD_RATES.cbr, M.WORLD_RATES.cdr))}%</td><td>${Math.round(M.double70(M.rni(M.WORLD_RATES.cbr, M.WORLD_RATES.cdr)))} 年</td><td>${M.WORLD_RATES.tfr}</td><td>${M.WORLD_RATES.imr}</td></tr>
      </table>
      <p>(UN WPP 2024;嬰兒死亡率來自聯合國兒童死亡率估計跨機構小組 UN IGME。RNI 由未經四捨五入的比率算出。)出生時的<b>預期壽命</b>,即新生兒以現行死亡率平均能活的年數,讓整體圖像更完整。</p>
      <p>地圖顯示了這個模式:自然增加在撒哈拉以南非洲以及南亞和西亞部分地區最高;歐洲大部分地區、日本、南韓以及現在的中國都出現<b>自然減少</b>,也就是死亡多於出生。有移民湧入的話,一個國家即使自然減少,人口仍可能成長;美國和加拿大的成長主要來自移民。</p>
      <p>圖中:${red('red')} 為自然增加,${blue('blue')} 為自然減少,每個國家的磚塊依其比率升起;五個國家依序升起。</p>`,
    cam: MAP(ST.dyn), lit: 'increase', look: {}, scene: 'dyn',
    fig: "各國的自然增加",
  },
  {
    kicker: '2.5', title: "人口轉型模型", sub: "先是死亡下降,接著出生跟著下降",
    body: `
      <p class="lede">人口轉型模型(DTM)描述一個國家的出生率和死亡率,以及隨之而來的成長,在工業化與都市化過程中如何變化。它是根據歐洲和北美的歷史畫出來的。</p>
      <table class="data">
        <tr><th>階段</th><th>出生率</th><th>死亡率</th><th>成長</th><th>原因</th></tr>
        <tr><td>1 · ${M.STAGES[0].name.toLowerCase()}</td><td>高</td><td>高,起伏不定</td><td>緩慢</td><td>饑荒、疾病;今天沒有任何國家處於此階段</td></tr>
        <tr><td>2 · ${M.STAGES[1].name.toLowerCase()}</td><td>高</td><td>快速下降</td><td>快速</td><td>糧食供應、潔淨飲水、衛生、疫苗</td></tr>
        <tr><td>3 · ${M.STAGES[2].name.toLowerCase()}</td><td>下降</td><td>低</td><td>減緩</td><td>城市、學校教育、女性就業、避孕;養孩子的花費超過孩子的收入</td></tr>
        <tr><td>4 · ${M.STAGES[3].name.toLowerCase()}</td><td>低</td><td>低</td><td>接近零</td><td>出於自願的小家庭</td></tr>
        <tr><td>5 · ${M.STAGES[4].name.toLowerCase()}</td><td>極低</td><td>上升</td><td>負成長</td><td>人口老化:死亡多於出生</td></tr>
      </table>
      <p>真實的國家,依其 ${M.YEAR} 比率:${M.DTM_REAL.map(q => `${nm(q.c)}(CBR ${f1(M.CBR[q.c])},CDR ${f1(M.CDR[q.c])})`).join('; ')}。尼日處於階段 2 後期或階段 3 初期,印度在階段 3,美國在階段 4,日本在階段 5。</p>
      <p><b>模型的限制。</b>它假設每個國家都會走歐洲的路,由工業化推動,但許多國家的死亡率是在短短幾十年內靠輸入的醫藥而不是經濟成長下降的,有些國家還停滯在階段 2 或 3。它忽略了遷移。政府政策可以加速它(中國),文化和宗教則可能減緩它。階段 5 是後來加上的,至今仍有爭論。它沒有預測終點,也沒有說明每個階段會持續多久。</p>
      <p><b>流行病學轉型</b>(阿卜杜勒·奧姆蘭 Abdel Omran,1971)是它的搭檔:死因隨階段而改變。階段 1,瘟疫與饑荒(黑死病);階段 2,傳染病大流行消退(潔淨飲水使霍亂減少);階段 3,退化性疾病與人為疾病(心臟病、癌症);階段 4,延後出現的退化性疾病(醫學把它們推遲到更高的年齡);以及可能存在的階段 5,傳染病與寄生蟲病再度出現(抗生素抗藥性、HIV/AIDS、COVID-19)。</p>
      <p>圖中是一個模型國家(假設的曲線):墨色是出生率,深色是死亡率,兩者之間的 ${red('red')} 是自然增加,${blue('blue')} 是人口,在階段 2 和 3 成長,階段 4 趨於平穩,階段 5 下降。四個真實國家站在各自的階段,出生率在死亡率之上。</p>`,
    cam: { target: [ST.dtm, -0.2, 0], az: 0, el: 4, dist: 44 }, lit: 'gap', look: {}, scene: 'dtm',
    fig: "人口轉型",
  },
  {
    kicker: '2.6', title: "馬爾薩斯理論", sub: "人口會超過糧食嗎?",
    body: `
      <p class="lede">${M.MALTHUS.essay} 年,英國經濟學家托馬斯·馬爾薩斯(Thomas Malthus)在《人口論》(<i>An Essay on the Principle of Population</i>)中主張,人口若不受抑制,會以幾何級數成長,糧食卻只以算術級數增加,所以人口總會逼近糧食供應的極限。</p>
      <p>人口可能每 ${M.MALTHUS.period} 年加倍:1、2、4、8、16。糧食最多每個時期增加同樣的量:1、2、3、4、5。經過 ${M.MALTHUS.n} 個時期後,${M.mPop(M.MALTHUS.n)} 倍的人口要分享 ${M.mFood(M.MALTHUS.n)} 倍的糧食。人口會被使死亡增加的<b>積極抑制</b>(饑荒、疾病、戰爭)或使出生減少的<b>預防抑制</b>(馬爾薩斯所說的「道德約束」:晚婚與節慾)壓下來。</p>
      <p><b>新馬爾薩斯主義者</b>在二十世紀重提這個論點,並加入資源耗竭與環境:保羅·艾利克(Paul Ehrlich)的《人口炸彈》(<i>The Population Bomb</i>,1968)預言 1970 年代會發生大規模饑荒,羅馬俱樂部的《成長的極限》(<i>The Limits to Growth</i>,1972)則模擬了因資源使用而崩潰的情景。</p>
      <p><b>批評。</b>丹麥經濟學家艾斯特·波塞魯普(Ester Boserup,1965)主張相反的看法:人口壓力迫使農民集約化,使用新工具、灌溉、一年多次收成,所以人口成長可以提高糧食產量。朱利安·賽門(Julian Simon)稱人類的創造力是「終極資源」。馬克思主義的批評者主張,飢餓是貧窮和分配不均造成的,而不是人數的問題。而且馬爾薩斯無法預見農業革命、貿易和避孕,它們打破了他的比例。</p>
      <table class="data">
        <tr><th>世界</th><th>${M.REAL.from}</th><th>${M.REAL.to}</th><th>指數(${M.REAL.from} = 100)</th></tr>
        <tr><td>人口(十億)</td><td>${f2(M.POP_W[0][1])}</td><td>${f2(val(M.POP_W, M.REAL.to))}</td><td>${Math.round(M.popIdx(M.REAL.to))}</td></tr>
        <tr><td>穀物產量(百萬公噸)</td><td>${n(M.CEREAL[0][1])}</td><td>${n(val(M.CEREAL, M.REAL.to))}</td><td>${Math.round(M.cerIdx(M.REAL.to))}</td></tr>
        <tr><td>人均穀物(公斤)</td><td>${Math.round(1000 * M.perHead(M.REAL.from))}</td><td>${Math.round(1000 * M.perHead(M.REAL.to))}</td><td>${Math.round(100 * M.perHead(M.REAL.to) / M.perHead(M.REAL.from))}</td></tr>
      </table>
      <p>(UN WPP;FAO。)1961 年以來,糧食成長快於人口,最大的功臣是綠色革命的種子、肥料和灌溉。飢餓仍然存在,但多半是貧窮、衝突和分配不良使糧食無法送到人們手中,這支持了批評者的看法。新馬爾薩斯主義者則回應,這些成果依賴化石燃料、下降的含水層和可能難以持久的土壤。</p>
      <p>圖中:左邊是馬爾薩斯的模型,${red('red')} 是人口,${blue('blue')} 是糧食,陰影間隙是他所說的抑制作用會消除的人口;右邊是實際發生的情況。</p>`,
    cam: { target: [ST.malthus - 0.3, 2.5, 0], az: 0, el: 6, dist: 54 }, lit: 'model', look: {}, scene: 'malthus',
    fig: "馬爾薩斯與實際發生的事",
  },
  {
    kicker: '2.7', title: "人口政策", sub: "政府試圖引導出生與入境",
    body: `
      <p class="lede">政府試圖改變公民生育的子女數,以及誰可以入境。結果往往比原先的計畫來得小、來得慢,或者不一樣。</p>
      <p><b>限制生育</b>政策試圖降低出生率:家庭計畫方案、提供避孕管道、教育宣導,極端時甚至採取強制。<b>鼓勵生育</b>政策則試圖提高出生率:每個孩子給予現金、有薪育嬰假、托育、減稅、住宅,有時還限制避孕和墮胎。<b>移民</b>政策決定誰可以入境和居留:依出身國設定的配額、依技能給分、家庭團聚、客座工人方案和難民安置。</p>
      <table class="data">
        <tr><th></th><th>年份</th><th>政策</th></tr>
        ${M.POLICIES.map(p => `<tr><td>${nm(p.c)}</td><td>${p.y}</td><td>${p.kind === 'anti' ? 'antinatalist' : p.kind === 'pro' ? 'pronatalist' : 'immigration'}: ${p.what}</td></tr>`).join('')}
      </table>
      <p><b>中國的獨生子女政策</b>(${M.CHINA.one}–2015)把大多數城市夫妻限制在一個孩子,以罰款、壓力以及強制墮胎和絕育來執行;農村家庭若第一胎是女孩,往往被允許生第二胎。但在此之前,中國的生育率在「晚、稀、少」運動下,已經從 1970 年的每位女性 ${f2(val(M.CHINA_TFR, 1970))} 名子女降到 1980 年的 ${f2(val(M.CHINA_TFR, 1980))} 名。其後果包括偏向男孩的性別比(來自選擇性別的墮胎)、快速老化的人口,以及「4-2-1」家庭(四位祖父母、兩位父母、一個孩子)。生育限制在 ${M.CHINA.two} 年放寬到兩個孩子,${M.CHINA.three} 年放寬到三個;生育率仍持續下降,${M.YEAR} 年降到 ${f2(val(M.CHINA_TFR, M.YEAR))}(UN WPP)。</p>
      <p><b>鼓勵生育政策</b>大多只讓生育率略微提高:南韓自 2006 年起大量投入,但它的 TFR 在 ${M.YEAR} 年只有 ${M.TFR['South Korea']},是世界最低。羅馬尼亞 1966 年的墮胎禁令使出生人數增加了一年,之後許多女性轉向非法墮胎,產婦死亡率上升。法國長期的家庭政策,被認為使它的生育率維持在歐洲最高之列。</p>
      <p>圖中:地圖上的圖釘在各自的年份升起,${red('red')} 為限制生育,${blue('blue')} 為鼓勵生育,深色為移民法;獨生子女政策期間中國升起;它後面是中國 1950–${M.YEAR} 年的總生育率。</p>`,
    cam: { target: [ST.policy, 1.4, -3.2], az: 0, el: 46, dist: 98 }, lit: 'chinatfr', look: {}, scene: 'policy',
    fig: "人口政策",
  },
  {
    kicker: '2.8', title: "女性與人口變遷", sub: "學校教育、工作與較小的家庭",
    body: `
      <p class="lede">隨著女性獲得教育、有薪工作和醫療照護,隨著她們的法律與社會地位提升,她們往往較晚結婚、生較少的孩子。女性角色的改變是生育率下降背後最強大的力量之一。</p>
      <p><b>教育。</b>繼續上學的女孩較晚結婚生子,更懂避孕和兒童健康,也能賺更多錢,這提高了離開工作的時間成本。<b>工作。</b>家庭以外的有薪工作給女性收入,也讓她們有理由延後並限制生育。<b>健康與避孕。</b>較低的嬰兒死亡率,表示父母只需生較少的孩子就能養大想要的孩子;取得家庭計畫服務讓女性能自己選擇。<b>權利。</b>有關結婚年齡、財產和繼承的法律,也會改變女性的選擇。</p>
      <p>在 ${M.SCATTER.length} 個國家中,25 歲以上女性受過的學校教育年數越多,女性生的孩子就越少:相關係數為 r = ${f2(M.CORR)}(UNDP;UN WPP,${M.YEAR})。</p>
      <table class="data">
        <tr><th></th><th>${M.PATHS.Bangladesh[0][0]}</th><th>${M.YEAR}</th></tr>
        ${Object.entries(M.PATHS).map(([c, P]) => `<tr><td>${c}:女性受教育年數</td><td>${P[0][1]}</td><td>${P[P.length - 1][1]}</td></tr><tr><td>${c}:每位女性的子女數</td><td>${P[0][2]}</td><td>${P[P.length - 1][2]}</td></tr>`).join('')}
      </table>
      <p><b>孟加拉</b>在 1990 年時仍以農村和貧窮為主,靠女孩的學校教育(包括中學女生的獎學金)、把避孕帶進村莊的社區衛生工作者,以及成衣業的女性工作,把生育率降了一半。<b>伊朗</b>推動女性教育和全國性家庭計畫方案,生育率下降的速度比幾乎任何國家都快。在印度,長期在女性識字率上遠遠領先全國其他地區的<b>喀拉拉邦</b>,比整個印度早了幾十年達到替代水準的生育率。</p>
      <p>相關不等於因果:較富裕、都市化程度較高的國家,學校教育較多,生育也較少,而較低的兒童死亡率對兩者都有幫助。但讓女性上學是少數幾項在各地都與較低生育率相連、又無須強制的政策之一。</p>
      <p>圖中:每個國家是一個深色圓點;${red('red')} 是孟加拉的路徑,${blue('blue')} 是伊朗的路徑,${M.WOMEN.from}–${M.YEAR} 年,往下往右移動。</p>`,
    cam: { target: [ST.women - 0.4, 0.1, 0], az: 0, el: 4, dist: 36 }, lit: 'bangladesh', look: {}, scene: 'women',
    fig: "女性的學校教育與生育率",
  },
  {
    kicker: '2.9', title: "人口老化", sub: "每位老年人對應的工作者越來越少",
    body: `
      <p class="lede">當出生率持續偏低、人們活得更久,人口就會老化:老年人的比例上升,工作者的比例下降。老化改變了國家的支出項目、誰來做事,以及如何支付年金。</p>
      <table class="data">
        <tr><th>65 歲以上</th><th>1950</th><th>${M.YEAR}</th></tr>
        ${M.AGING.map(c => `<tr><td>${nm(c)}</td><td>${f1(val(M.OLD[c], 1950))}%</td><td>${f1(val(M.OLD[c], M.YEAR))}%</td></tr>`).join('')}
      </table>
      <p>(UN WPP 2024。)在日本,1950 年每位 65 歲以上的人對應 ${f1(val(M.WORKERS.Japan, 1950))} 位 15–64 歲的人;${M.YEAR} 年則是 ${f1(val(M.WORKERS.Japan, M.YEAR))} 位。年輕而快速成長的奈及利亞幾乎沒有變化。</p>
      <p><b>後果。</b>上升的<b>老年扶養比</b>表示每位領年金者對應的納稅人減少,所以政府提高稅收或退休年齡,或削減福利。醫療和長期照護增加;學校關閉,勞動力短缺出現。年長的人口可能把票投給不同的優先事項。年輕人離開的農村老化得最快:日本有數百萬間空屋(<i>akiya</i>),一些義大利村莊則以象徵性的一歐元出售房屋來吸引居民。</p>
      <p><b>對策。</b>引進工作年齡的<b>移民</b>(加拿大和德國接納很多;日本慢慢開放外籍工人方案);<b>鼓勵生育</b>政策(2.7);讓老年人工作得更久;以及<b>自動化</b>,例如日本在工廠和長照中使用機器人。因為女性比男性長壽,最高齡層大多是女性,而照顧她們的責任也大多落在女性身上。</p>
      <p>圖中:65 歲以上的比例,${red('red')} 是日本,${blue('blue')} 是義大利,深色是美國,墨色是中國,淺色是奈及利亞;以及日本每 ${red('red')} 位老年人對應的工作年齡人口,逐年呈現。</p>`,
    cam: { target: [ST.aging - 1.4, 0.9, 0], az: 0, el: 8, dist: 54 }, lit: 'old0', look: {}, scene: 'aging',
    fig: "人口老化",
  },
  {
    kicker: '2.10', title: "遷移的原因", sub: "推力、拉力、距離,以及兩者之間的障礙",
    body: `
      <p class="lede">遷移是永久或長期搬到新的地方。人們遷移,是因為有些條件把他們從一個地方推出去,又把他們拉向另一個地方,並與兩地之間的障礙相權衡。</p>
      <p><b>推力與拉力因素</b>有經濟的(工作、工資、土地)、社會的(教育、家人、歧視)、政治的(戰爭、迫害、自由)、環境的(乾旱、洪水、氣候,或宜人的氣候)和文化的(宗教、語言)。同一個因素可以從一個地方推出去,又拉向另一個地方:低工資是推力,高工資是拉力。經濟因素驅動了大多數自願遷移。</p>
      <p><b>中間障礙</b>是出發地與目的地之間的阻礙:距離及其成本、山脈與海洋、邊界與移民法、語言。<b>中間機會</b>是在路上遇到的機會,例如在還沒到目的地的城市找到工作,使遷移就停在那裡(埃弗雷特·李 Everett Lee,1966;塞繆爾·斯托弗 Samuel Stouffer,1940)。<b>距離衰減</b>:地方越遠,到達的移民越少。</p>
      <p><b>拉文斯坦的遷移法則</b>(E. G. 拉文斯坦 Ravenstein,1885 和 1889),根據英國的人口普查資料,至今仍能描述大部分的遷移:</p>
      <table class="data">${M.RAVENSTEIN.map((r, i) => `<tr><td>${i + 1}</td><td>${r}</td></tr>`).join('')}</table>
      <p>(女性多在國內遷移、男性多移往國外,是拉文斯坦所處的英國;如今女性約占國際移民的一半。)</p>
      <p><b>澤林斯基的移動性轉型</b>(威爾伯·澤林斯基 Wilbur Zelinsky,1971)把遷移的類型與人口轉型的階段連結起來:</p>
      <table class="data">${M.ZELINSKY.map((z, i) => `<tr><td>階段 ${i + 1}</td><td>${z}</td></tr>`).join('')}</table>
      <p>圖中是一個模型地區(假設):${red('red')} 推力因素把 ${M.MOVERS.length} 移民從村莊推出;${blue('blue')} 拉力因素把他們拉向城市。${M.MOVE_COUNT[0]} 停在附近的市集城鎮,${M.MOVE_COUNT[1]} 停在區域城市(一個中間機會),只有 ${M.MOVE_COUNT[2]} 越過山脊(中間障礙)到達大城市:這就是距離衰減,也是逐步遷移。</p>`,
    cam: { target: [ST.causes, 0.4, 0.6], az: 0, el: 42, dist: 56 }, lit: 'migrants', look: {}, scene: 'causes',
    fig: "推力、拉力與兩者之間的山脊",
  },
  {
    kicker: '2.11', title: "被迫遷移與自願遷移", sub: "難民、境內流離失所者,以及各種自願的移動",
    body: `
      <p class="lede">當人們被暴力、迫害或災難逼得不得不搬時,遷移就是<b>被迫的</b>;當他們選擇搬遷,通常是為了經濟機會時,就是<b>自願的</b>。大多數實際的遷移介於兩者之間:在壓力下做出的選擇。</p>
      <p><b>被迫遷移。</b><b>難民</b>是因為對迫害、戰爭或暴力有充分理由的恐懼而越過國際邊界的人(1951 年《難民公約》)。<b>尋求庇護者</b>是已經申請這種保護、正在等待決定的人。<b>境內流離失所者</b>(IDP)是逃離了家園、但仍在本國境內的人,因此沒有國際法律地位。大西洋奴隸貿易把約 12.5 百萬名非洲人送到美洲,是歷史上最大規模的被迫遷移。到了 ${M.DISPLACED.year} 年,有超過 ${M.DISPLACED.total} 百萬人被迫流離失所(UNHCR)。</p>
      <table class="data">
        <tr><th>${M.DISPLACED.year} 年底</th><th>百萬人</th></tr>
        <tr><td>來自以下的難民</td><td>${M.REF_TOP.slice(0, 5).map(([c, v]) => `${nm(c)} ${v}`).join(' · ')}</td></tr>
        <tr><td>位於以下的難民</td><td>${M.HOST_TOP.slice(0, 5).map(([c, v]) => `${nm(c)} ${v}`).join(' · ')}</td></tr>
        <tr><td>位於以下的境內流離失所者</td><td>${M.IDP_TOP.slice(0, 5).map(([c, v]) => `${nm(c)} ${v}`).join(' · ')}</td></tr>
      </table>
      <p>(UNHCR。屬於 UNHCR 職權範圍的難民;在國外的委內瑞拉人大多另行計算,列為其他需要保護的人。)大多數難民留在<b>鄰近</b>的國家,而且往往是貧窮的國家:在伊朗和巴基斯坦的阿富汗人、在土耳其(Türkiye)的敘利亞人、在烏干達的南蘇丹人、在查德的蘇丹人。</p>
      <p><b>自願遷移</b>有許多形式。<b>國內</b>遷移留在一個國家之內,最主要的是<b>由農村到城市</b>的遷移(中國數億農村移民前往沿海城市)和區域之間的遷移(約六百萬名非裔美國人從農村南方遷往北部和西部城市的大遷徙,1910–1970)。<b>國際</b>遷移則跨越國界。<b>連鎖遷移</b>追隨先前遷出的親戚和鄰居。<b>逐步遷移</b>分階段進行,從村莊到城鎮再到城市。<b>客座工人</b>是受邀在特定期間內工作的人(美國與墨西哥的布拉塞羅計畫 Bracero Program,1942–1964;西德與土耳其的協議,1961)。<b>跨國移民</b>同時在兩個國家生活,匯錢並保持聯繫。<b>季節性遊牧</b>(transhumance)是牧民帶著牲畜在牧場之間隨季節移動。</p>
      <p>圖中:${red('red')} 是難民的來源國,${blue('blue')} 是收容他們的國家,各依其人數升起(人數至少 ${M.REF_MIN * 1000} 千的國家);其間畫出主要路線;深色柱子則代表境內流離失所者。</p>`,
    cam: MAP(ST.forced), lit: 'flows', look: {}, scene: 'forced',
    fig: "難民與流離失所者,2024 年",
  },
  {
    kicker: '2.12', title: "移民的影響", sub: "僑匯、人才外流與移工",
    body: `
      <p class="lede">遷移同時改變了人們離開的地方和前往的地方:它們的經濟、人口、政治和文化。</p>
      <p><b>僑匯</b>是移民寄回家鄉的錢。它們是流向開發中國家最大的資金流之一,超過外國援助,用來支付食物、學費、房子和小生意。有些國家嚴重依賴它們:</p>
      <table class="data">
        <tr><th>接受的僑匯,占 GDP 的 %,2024 年</th><th></th></tr>
        ${M.REMIT_TOP.slice(0, 6).map(([c, v]) => `<tr><td>${nm(c)}</td><td>${v}%</td></tr>`).join('')}
      </table>
      <p>(世界銀行。)塔吉克的移民大多在俄羅斯工作;尼泊爾的在波斯灣國家、馬來西亞和印度;中美洲人的在美國。以美元計,印度是接受僑匯最多的國家。</p>
      <p><b>人才外流</b>是受過教育、有技能的人,例如醫生、護理師和工程師,因移居國外而流失,這讓出資培養他們的國家蒙受損失。接收國則獲益(<b>人才獲得</b>),有些移民也會帶著技能和資本回國。</p>
      <p><b>對移工的依賴。</b>波斯灣國家靠外籍工人運轉:移民占卡達人口的 ${M.MIGSHARE.Qatar}%、占阿拉伯聯合大公國人口的 ${M.MIGSHARE['United Arab Emirates']}%(UN DESA,2024),大多是來自南亞、東南亞和非洲的男性,在<i>kafala</i>保證人制度下從事營造與服務工作,這個制度把工人與雇主綁在一起。阿聯每 100 名女性有 ${Math.round(UAE.sexRatio)} 名男性(UN WPP,${M.YEAR}):它的金字塔在 20–49 歲的部分向外鼓起,都是男性。富國的農務、照護工作和醫療照護也依賴移民。</p>
      <p><b>其他影響。</b>出發地可能流失年輕成年人,留下更多兒童、老人和女性;目的地則獲得工人和納稅人,而且往往人口更年輕。移民形成<b>族裔聚居區</b>和社區,改變飲食、語言、宗教和景觀,並雙向傳播想法。遷移也可能帶來緊張:<b>本土主義</b>和反移民政治、對某些工作和住房的競爭,以及有關邊界和公民身分的辯論。</p>
      <p>圖中:${red('red')} 每個國家依僑匯占其 GDP 的比例升起(比例在 ${M.REMIT_MIN}% 以上的國家),資金沿著五條走廊流回家鄉;${blue('blue')} 波斯灣國家依其移民占人口的比例升起;以及阿聯的金字塔,男性為 ${blue('blue')}。</p>`,
    cam: MAP(ST.effects), lit: 'remit', look: {}, scene: 'effects',
    fig: "僑匯與移工",
  },
];

const D21 = d => () => [["每平方公里", n(d.v)], ['measures', d.def]];
const pyrFacts = r => () => [["15 歲以下", `${Math.round(r.youngShare)}%`], ["65 歲以上", `${Math.round(r.oldShare)}%`], ["扶養比", `${Math.round(r.dr)}`], ["性別比", `每 100 名女性有 ${Math.round(r.sexRatio)} 名男性`]];
const feat = s => M.FEATURE[M.featureAt(s.c)];
const svc = sv => s => { const t = M.townT(s.c), p = M.townPop(t); return [['year', f1(t)], ['demand', `${n(p)} thousand`], ['capacity', `${sv.cap} thousand`], ['use', `${Math.round(100 * p / sv.cap)}%`]]; };
const old = (c, i) => s => { const y = M.ageYear(s.c); return [['year', `${Math.floor(y)}`], ["65 歲以上", `${f1(M.oldAt(c, y))}%`], ["1950 年", `${f1(val(M.OLD[c], 1950))}%`]]; };

export const PLATES = {
  density: { text: "各國的磚塊依人口密度升起,單位為每平方公里土地的人數(UN WPP 2024,2023 年),採對數尺度:密度高出十倍的磚塊只會高一階,而不是高十倍。", facts: () => [['Bangladesh', `每平方公里 ${n(M.DENS.Bangladesh)}`], ['India', `每平方公里 ${n(M.DENS.India)}`], ['United States', `每平方公里 ${n(M.DENS.USA)}`], ['Canada', `每平方公里 ${n(M.DENS.Canada)}`]] },
  giants: { text: "印度和中國,人口最多的兩個國家。依聯合國的估計,印度在 2023 年超越了中國。", facts: () => [['India', `${n(M.GIANTS.India)} million`], ['China', `${n(M.GIANTS.China)} million`], ["占世界的比例", `${Math.round(100 * M.giantShare)}%`]] },
  corridor: { text: "墨西哥到美國,是世界上最大的國與國之間的移民走廊(IOM,《2024 年世界移民報告》)。", facts: () => [["出生於墨西哥、住在美國的人", `將近 ${M.CORRIDOR.n} 百萬`], ["全球移民", `${M.WORLD.migrants} million（${M.WORLD.migYear}）`]] },
  egypt: { text: "埃及:約一百萬平方公里的土地,幾乎全是沙漠;只有尼羅河的水才讓農耕成為可能。", facts: () => [['land', `${n(M.EGYPT.land)} km²`], ['arable', `${M.EGYPT.arable.toFixed(1)}%(${n(M.EGYPT.arableKm)} 平方公里)`], ['people', `${f1(M.EGYPT.pop / 1e6)} million`]] },
  nile: { text: `尼羅河谷與三角洲,以手工畫在地圖的磚塊上:約有 ${M.NILE_SHARE}% 的埃及人住在這裡。站在上面的人只是這個比例的示意,不是實際人數。`, facts: () => [["開羅", "在三角洲的頂端"], ["亞斯文", "亞斯文高壩,1970 年"]] },
  arith: { text: "算術密度:所有的人除以所有的土地。它掩蓋了埃及大部分地區是空的。", facts: D21(M.DENSITY[0]) },
  agri: { text: "農業密度:農民除以可耕地。許多農民擠在很少的土地上,表示農場小、勞力密集。", facts: D21(M.DENSITY[1]) },
  phys: { text: "生理密度:所有的人除以能種植糧食的土地。埃及的生理密度是世界最高之一。", facts: () => [...D21(M.DENSITY[2])(), ["倍的算術密度", `${Math.round(D.phys / D.arith)}`]] },
  townpop: { text: `一座模型城市(假設),每年成長 ${100 * M.TOWN.r}%:大約 ${Math.round(M.double70(100 * M.TOWN.r))} 年後人口加倍。`, facts: s => { const t = M.townT(s.c); return [['year', f1(t)], ['people', `${n(M.townPop(t))} thousand`]]; } },
  capacity: { text: "各項服務的容量:在過度擁擠之前能服務多少人,也就是這座城市的承載力。", facts: () => TOWN_OVER.map(([nmx, y], i) => [nmx, `${M.TOWN.services[i].cap} 千,${f1(y)} 年後滿載`]) },
  ...Object.fromEntries(M.TOWN.services.map(sv => [sv.key, { text: `${sv.name}(模型):藍色是它能滿足的需求,紅色是超出容量的需求。`, facts: svc(sv) }])),
  niger: { text: "尼日,2023 年:擴張型金字塔。每一組都比上面一組寬:出生率高,年輕的人口有很大的慣性。", facts: pyrFacts(C['Niger']) },
  usa: { text: "美國,2023 年:接近靜止型的金字塔,嬰兒潮世代在 60 多歲和 70 多歲,他們的子女在 30 多歲。", facts: pyrFacts(C['United States']) },
  japan: { text: "日本,2023 年:縮減型金字塔,底部窄,戰後嬰兒潮世代在 70 多歲,年老女性遠多於年老男性。", facts: pyrFacts(C['Japan']) },
  cursor: { text: "貫穿三個金字塔的一個五歲年齡組:它占各個人口的比例。", facts: s => { const k = Math.max(M.pyrLit(s.c), 0); return [['ages', M.BANDS[k]], ...M.PYRS.map(p => [p.name, `${f1(100 * (M.PYR[p.c].male[k] + M.PYR[p.c].female[k]) / C[p.c].tot)}%`])]; } },
  increase: { text: "自然增加,2023 年:粗出生率減粗死亡率,再除以 10,以百分比表示(UN WPP)。不計入遷移。", facts: s => { const c = feat(s); return [['country', nm(c)], ['RNI', `${f2(M.RNI[c])}%`], ["倍增時間", dbl(c)]]; } },
  decrease: { text: "自然減少:死亡多於出生。歐洲大部分地區、日本、南韓,以及 2022 年以來的中國。", facts: () => ['Japan', 'Italy', 'China', 'South Korea'].map(c => [nm(c), `${f2(M.RNI[c])}%`]) },
  featured: { text: "依序呈現五個國家,從成長最快的到正在縮減的一個。", facts: s => { const c = feat(s); return [['country', nm(c)], ['CBR', f1(M.CBR[c])], ['CDR', f1(M.CDR[c])], ['TFR', f2(M.TFR[c])], ['IMR', f1(M.IMR[c])]]; } },
  cbr: { text: "一個模型國家的粗出生率(假設的曲線):到階段 3 之前都很高,之後下降。", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1}`], ["每 1,000 人的出生數", f1(M.dtmCbr(x))]]; } },
  cdr: { text: "粗死亡率(假設的曲線):它最先在階段 2 下降,到階段 5 隨著人口老化再度上升。", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1}`], ["每 1,000 人的死亡數", f1(M.dtmCdr(x))]]; } },
  gap: { text: "自然增加:兩個比率之間的差距。在階段 2 後期最寬,此時死亡率已經下降,出生率還沒有。", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1} · ${M.STAGES[M.stageOf(x)].name.toLowerCase()}`], ['RNI', `${f2(M.rni(M.dtmCbr(x), M.dtmCdr(x)))}%`]]; } },
  dpop: { text: "人口,以它自己的尺度表示:階段 2 成長最快,階段 4 趨於平穩,階段 5 縮減。", facts: s => { const x = M.dtmX(s.c); return [['population', `${f1(M.dtmPop(x))} × 階段 1`], ["死因", M.STAGES[M.stageOf(x)].et]]; } },
  real: { text: "四個真實國家,2023 年,各以出生率(墨色)在死亡率(深色)之上表示,放在與其比率相符的階段(UN WPP)。", facts: () => M.DTM_REAL.map(q => [nm(q.c), `CBR ${f1(M.CBR[q.c])} · CDR ${f1(M.CDR[q.c])}`]) },
  model: { text: `馬爾薩斯的模型(${M.MALTHUS.essay}):人口每 ${M.MALTHUS.period} 年加倍,糧食只增加固定的量。陰影間隙是他所說的抑制作用會消除的人口。`, facts: s => { const k = Math.floor(M.malN(s.c) + 1e-9); return [['period', `${k}(${k * M.MALTHUS.period} 年)`], ['people', `${M.mPop(k)}×`], ['food', `${M.mFood(k)}×`]]; } },
  realpop: { text: "世界人口,以指數表示,1961 年 = 100(UN WPP)。", facts: s => { const y = M.malYear(s.c); return [['year', `${Math.floor(y)}`], ['index', `${Math.round(M.popIdx(y))}`]]; } },
  realfood: { text: "世界穀物產量,以指數表示,1961 年 = 100(FAO):成長得比人口快。", facts: s => { const y = M.malYear(s.c); return [['year', `${Math.floor(y)}`], ['index', `${Math.round(M.cerIdx(y))}`], ["每人", `${Math.round(1000 * M.perHead(y))} kg`]]; } },
  anti: { text: "限制生育政策:目的是降低出生率。", facts: () => M.POLICIES.filter(p => p.kind === 'anti').map(p => [`${nm(p.c)} ${p.y}`, p.what]) },
  pro: { text: "鼓勵生育政策:目的是提高出生率。", facts: () => M.POLICIES.filter(p => p.kind === 'pro').map(p => [`${nm(p.c)} ${p.y}`, p.what]) },
  imm: { text: "改變了誰能入境的移民法。", facts: () => M.POLICIES.filter(p => p.kind === 'imm').map(p => [`${nm(p.c)} ${p.y}`, p.what]) },
  onechild: { text: `獨生子女政策期間的中國,${M.CHINA.one}–2015 年。`, facts: () => [["1980 年 TFR", f2(val(M.CHINA_TFR, 1980))], ["2015 年 TFR", f2(val(M.CHINA_TFR, 2015))], [`TFR ${M.YEAR}`, f2(val(M.CHINA_TFR, M.YEAR))]] },
  chinatfr: { text: "中國的總生育率,1950–2023 年(UN WPP),在其政策之下:大部分的下降發生在獨生子女政策之前。1960 年前後的低谷是大躍進的饑荒。", facts: s => { const y = M.polYear(s.c); return [['year', `${Math.floor(y)}`], ["每位女性的子女數", y >= 1950 ? f2(M.at(M.CHINA_TFR, y)) : '—']]; } },
  countries: { text: `${M.SCATTER.length} 個國家:25 歲以上女性的平均受教育年數(UNDP)對總生育率(UN WPP),${M.YEAR}。`, facts: () => [['correlation', `r = ${f2(M.CORR)}`], ['Niger', `${M.SCHOOL.Niger} 年 · ${f2(M.TFR.Niger)} 名子女`], ['South Korea', `${M.SCHOOL['South Korea']} 年 · ${f2(M.TFR['South Korea'])} 名子女`]] },
  bangladesh: { text: "孟加拉:隨著女性受教育年數上升,生育率減半。", facts: s => { const y = M.womYear(s.c), [a, b] = M.pathAt(M.PATHS['Bangladesh'], y); return [['year', `${Math.floor(y)}`], ['schooling', `${f1(a)} years`], ['TFR', f2(b)]]; } },
  iran: { text: "伊朗:女性受教育年數增加為兩倍多,到 2000 年生育率降到替代水準以下。", facts: s => { const y = M.womYear(s.c), [a, b] = M.pathAt(M.PATHS['Iran'], y); return [['year', `${Math.floor(y)}`], ['schooling', `${f1(a)} years`], ['TFR', f2(b)]]; } },
  ...Object.fromEntries(M.AGING.map((c, i) => [`old${i}`, { text: `${nm(c)}:65 歲以上人口的比例(UN WPP)。`, facts: old(c, i) }])),
  workers: { text: "日本每位 65 歲以上者所對應的工作年齡(15–64 歲)人口(UN WPP):老年扶養比整個顛倒過來。", facts: s => { const y = M.ageYear(s.c); return [['year', `${Math.floor(y)}`], ["每位老年人", f1(M.at(M.WORKERS['Japan'], y))]]; } },
  origin: { text: "村莊(模型):推力因素把人推出去。", facts: () => [['push', "工作少、乾旱、土地少、衝突"]] },
  neartown: { text: "附近的市集城鎮:大多數移民只移動短距離(拉文斯坦)。", facts: () => [['arrive', `${M.MOVE_COUNT[0]} of ${M.MOVERS.length}`]] },
  midcity: { text: "區域城市:一個中間機會,移民在抵達遠方的城市之前就找到了工作。", facts: () => [['arrive', `${M.MOVE_COUNT[1]} of ${M.MOVERS.length}`]] },
  ridge: { text: "山脊:一個中間障礙。在現實世界中,它是距離與成本、山脈與海洋、邊界、法律與語言。", facts: () => [] },
  city: { text: "大城市:拉力因素把移民吸引過來,但只有少數人走到這麼遠。", facts: () => [['arrive', `${M.MOVE_COUNT[2]} of ${M.MOVERS.length}`], ['pull', "工作、工資、學校、醫院"]] },
  push: { text: "推力因素:把人們推出去的經濟、社會、政治、環境與文化條件。", facts: () => [] },
  pull: { text: "拉力因素:把人們吸引到一個地方的條件。", facts: () => [] },
  migrants: { text: "移民(模型):距離衰減與逐步遷移。", facts: () => ['near', 'between', 'far'].map((t, d) => [t, `${M.MOVE_COUNT[d]}`]) },
  origins: { text: "難民的來源國,依人數升起(UNHCR,2024 年底)。", facts: () => M.REF_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v} million`]) },
  hosts: { text: "庇護國,依所收容的難民數升起(UNHCR,2024 年底)。大多是難民所逃離國家的鄰國。", facts: () => M.HOST_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v} million`]) },
  flows: { text: "主要的難民路線,從來源地到庇護國。", facts: () => M.FLOWS.map(f => [nm(f.from), nm(f.to)]) },
  idps: { text: "境內流離失所者:逃離了家園,但仍在本國境內(UNHCR,衝突,2024 年底)。", facts: () => M.IDP_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v} million`]) },
  remit: { text: "個人僑匯收入,占 GDP 的 %,2024 年(世界銀行),各國依其比例升起。", facts: () => M.REMIT_TOP.slice(0, 6).map(([c, v]) => [nm(c), `${v}%`]) },
  gulf: { text: "波斯灣國家,依其移民占人口的比例升起(UN DESA,2024 年)。", facts: () => M.GULF.map(c => [c, `${M.MIGSHARE[c]}%`]) },
  sends: { text: "沿五條走廊匯回家鄉的錢:美國到墨西哥和宏都拉斯,俄羅斯到塔吉克,波斯灣到尼泊爾和印度。", facts: () => M.SENDS.map(f => [nm(f.from), nm(f.to)]) },
  uae: { text: "阿拉伯聯合大公國,2023 年(UN WPP):男性為藍色。20–49 歲男性的凸起就是移工。", facts: () => [["性別比", `每 100 名女性有 ${Math.round(UAE.sexRatio)} 名男性`], ['immigrants', `占人口的 ${M.MIGSHARE['United Arab Emirates']}%`]] },
};
