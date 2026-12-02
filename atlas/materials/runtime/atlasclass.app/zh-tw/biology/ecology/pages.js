// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 20,000
const pct = x => `${Math.round(x * 100)}%`;
const E = M.levelEnergy, L = M.LOGI, X = M.EXPO, B = M.BOTTLE, Q = M.QUADS;
// the sum of squared shares, grouped: 4(5/20)^2, (17/20)^2 + 3(1/20)^2
const share = ns => { const N = ns.reduce((a, b) => a + b, 0), c = new Map(); ns.forEach(n => c.set(n, (c.get(n) || 0) + 1)); const t = [...c].map(([n, m]) => `${m > 1 ? m : ''}(${n}/${N})^2`); return t.length > 1 ? `\\left[${t.join(' + ')}\\right]` : t[0]; };

export const PAGES = [
  {
    kicker: "第 8 章", title: "生態學", sub: "群落中的能量與族群",
    body: `
      <p class="lede">生態學研究生物如何彼此互動、如何與環境互動,以及能量與物質如何在其間流動。</p>
      <p>圖中的金字塔是一個模型生態系。生產者每年每平方公尺捕獲 ${k(E(0))} kcal 的能量。其中只有約十分之一傳到吃它們的草食動物,草食動物的十分之一再傳到肉食動物,依此類推。其餘的能量以熱的形式離開各個層級(紅色)。</p>
      <p>本章依組織層級逐步往上。<b>個體</b>會對環境做出反應,並平衡自己的能量收支。<b>族群</b>是同一區域內同一物種的所有個體,會成長到資源不足為止。<b>群落</b>是同一區域內所有的族群,由物種之間如何捕食、競爭與互助所塑造。<b>生態系</b>再加上非生物的部分:水、土壤、空氣、光。</p>
      <p>最後幾頁要問:什麼讓生態系保持穩定?一旦受到擾動,又會發生什麼事?</p>`,
    cam: { target: [ST.pyr + 1.6, 0.2, 0], az: 26, el: 16, dist: 36 }, lit: 'heat', look: {}, scene: 'pyr',
    fig: "能量在生態系中的流動",
  },
  {
    kicker: '8.1', title: "對環境的反應", sub: "回應訊號的行為與生理反應",
    body: `
      <p class="lede">生物會偵測環境的變化,並以行為或生理方式做出反應,這些反應通常有助於它們存活與繁殖。</p>
      <p>植物也會做出反應。在<b>向光性</b>中,莖會朝向光生長;在<b>光週期現象</b>中,植物會在夜晚長度達到某個值時開花。在動物中,<b>趨性</b>(taxis)是朝向或遠離刺激的定向移動,例如飛蛾飛向燈光。<b>動性</b>(kinesis)只改變無方向性移動的速度或轉向頻率。夜間活動(<b>夜行性</b>)或日間活動(<b>日行性</b>),以及戰或逃反應,也都是反應。</p>
      <p><b>圖示。</b>在選擇箱中,鼠婦在乾燥的紙上走得快,而且路線相當筆直;在潮濕的紙上則走得慢,而且常常轉向。牠們沒有一隻是朝著濕氣前進。每一隻只是在那裡停留較久,在這個模型中約佔其時間的 ${pct(M.MOIST_FRACTION)},所以潮濕的一半就會聚集較多鼠婦。這就是動性。</p>
      <p><b>檢驗結果。</b>10 分鐘後,全班計數潮濕一側有 ${M.COUNT.moist} 隻,總共 ${M.COUNT.moist + M.COUNT.dry} 隻。虛無假設(沒有偏好)預測的數量是 ${M.EXPECTED} 和 ${M.EXPECTED}:</p>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(o-e)^2}{e} = \frac{(${M.COUNT.moist}-${M.EXPECTED})^2}{${M.EXPECTED}} + \frac{(${M.COUNT.dry}-${M.EXPECTED})^2}{${M.EXPECTED}} = ${F(M.CHI2, 1)}`)}</div>
      <p>有兩個類別時,自由度為 1,在 <i>p</i> = 0.05 時的臨界值為 ${M.CRIT.df1}。因為 ${F(M.CHI2, 1)} > ${M.CRIT.df1},所以拒絕虛無假設:鼠婦並不是隨機分布。</p>
      <p><b>溝通。</b>動物以視覺、聽覺、觸覺、電訊號和化學訊號交換資訊(<b>費洛蒙</b>就是一種化學訊號)。蜜蜂的搖擺舞告訴同伴食物在哪裡;警報叫聲則警告有捕食者。訊號會改變接收者的行為。</p>
      <p><b>行為與適應度。</b>天擇會偏好那些能提高存活與繁殖成功率的先天行為和學習行為。合作行為,例如狐獴輪流擔任哨兵,有助於族群存活。</p>`,
    cam: { target: [ST.bugs, 0, 0.2], az: 8, el: 46, dist: 17 }, lit: 'bugs', look: {}, scene: 'bugs',
    fig: "選擇箱中的等足類",
  },
  {
    kicker: '8.2', title: "能量收支", sub: "內溫動物、外溫動物與體型",
    body: `
      <p class="lede">每種生物都需要能量來維持細胞的有序、生長與生殖。長期來看,它攝取的能量必須足以支付消耗的能量。</p>
      <p><b>恆溫動物</b>(鳥類與哺乳類)以自身代謝產生的熱維持穩定的體溫。<b>變溫動物</b>(大多數魚類、兩生類、爬蟲類與無脊椎動物)缺乏有效的體內加熱方式,要從環境中取得熱,就像蜥蜴在岩石上曬太陽一樣。在相同體重下,變溫動物需要的食物少得多,但天氣冷時行動遲緩。</p>
      <p><b>體型大小。</b>每單位體重的代謝率會隨體重增加而下降:小型動物每一克身體有較大的表面積,散熱較快,必須更快地燃燒燃料來補充。這條曲線是針對哺乳類的經驗擬合,全身為 ${M.KLEIBER.a}<i>M</i><sup>${M.KLEIBER.b}</sup> 瓦,因此每公斤為 ${M.KLEIBER.a}<i>M</i><sup>−0.25</sup> 瓦:</p>
      <table class="data">
        <tr><th>動物</th><th>體重</th><th>全身</th><th>每公斤</th></tr>
        ${M.ANIMALS.map(([n, m]) => `<tr><td>${n}</td><td>${k(m)} kg</td><td>${+M.bmr(m).toPrecision(2)} W</td><td>${F(M.perKg(m), 2)} W/kg</td></tr>`).join('')}
      </table>
      <p>大象總共使用的能量比老鼠多得多,但每公斤老鼠使用的能量是每公斤大象的 ${Math.round(M.perKg(0.02) / M.perKg(4000))} 倍。圖中的紅色箭頭表示每公斤體重所散出的熱。</p>
      <p><b>淨得或淨失。</b>攝取的能量多於消耗的生物,會把多餘的能量以脂肪或澱粉儲存起來,並且成長。攝取較少的生物則會燃燒儲存的能量,體重下降;若持續下去就會死亡。生殖的代價很高,所以許多生物只在能量充足的特定季節繁殖。</p>
    `,
    cam: { target: [ST.meta + 0.2, 0, 0], az: -10, el: 6, dist: 36 }, lit: 'mheat', look: {}, scene: 'meta',
    fig: "每公斤的代謝率",
  },
  {
    kicker: '8.2', title: "能量流經各營養階層", sub: "約十分之一傳下去,其餘以熱的形式散失",
    body: `
      <p class="lede">能量在大多數生態系中以陽光的形式進入,以食物的形式在生物之間傳遞,最後以熱的形式離開。它只朝一個方向流動,不會循環。</p>
      <p><b>自營生物</b>(生產者)從物理環境中捕獲能量:行光合作用的生物從光,<b>化學合成</b>的細菌與古菌(例如深海熱泉口的那些)則從無機化學物質。<b>異營生物</b>(消費者)靠吃其他生物取得能量。<b>分解者</b>,如真菌與細菌,分解死亡的物質與廢物。</p>
      <p>每一個攝食步驟就是一個<b>營養階層</b>。<b>食物鏈</b>追蹤一條攝食路徑;<b>食物網</b>則呈現所有路徑。</p>
      <table class="data">
        <tr><th>階層</th><th>儲存的能量(kcal/m²/yr)</th></tr>
        ${M.LEVELS.map((v, i) => `<tr><td>${v.name}</td><td>${k(E(i))}</td></tr>`).join('')}
      </table>
      <p>一個階層的能量中,只有約 ${pct(M.EFF)} 會成為下一階層的生物量。其餘的在細胞呼吸中被使用並以熱散失,或是沒有被吃掉,或是沒有被消化而傳給分解者。圖中方塊的體積依比例繪製:每一個都是下面那個的十分之一。最高階層只得到生產者所儲存能量的 ${E(3) / E(0) * 100}%,這就是食物鏈很少超過四或五個階層的原因。</p>
      <p><b>初級生產力</b>是生產者儲存能量的速率。<b>總</b>初級生產力是光合作用捕獲的全部能量;<b>淨</b>初級生產力是扣除生產者自身呼吸後剩下的部分,NPP = GPP − R,也是消費者能吃到的部分。</p>
      <p><b>範例。</b>兩瓶池水一開始的溶氧 O<sub>2</sub> 都是 ${F(B.initial, 1)} mg/L。一天後,放在光下的那瓶讀數為 ${F(B.light, 1)} mg/L,放在暗處的那瓶讀數為 ${F(B.dark, 1)} mg/L。在暗處只有呼吸作用:R = ${F(B.initial, 1)} − ${F(B.dark, 1)} = ${F(M.RESP, 1)}。在光下,淨生產力為 ${F(B.light, 1)} − ${F(B.initial, 1)} = ${F(M.NET_P, 1)}。所以 GPP = ${F(M.NET_P, 1)} + ${F(M.RESP, 1)} = ${F(M.GROSS_P, 1)} mg O<sub>2</sub>/L 每天。</p>
    `,
    cam: { target: [ST.pyr + 1.4, 0.0, 0], az: 16, el: 12, dist: 33 }, lit: 'passed', look: {}, scene: 'pyr',
    fig: "能量金字塔",
  },
  {
    kicker: '8.2', title: "物質循環", sub: "碳、氮、磷與水",
    body: `
      <p class="lede">能量流過生態系並且散失,但原子會留下來。碳、氮、磷與水在生物與非生物的儲存庫之間一再移動:這就是<b>生物地球化學循環</b>。</p>
      <p><b>碳</b>存在於每一種醣類、脂質、蛋白質與核酸中。光合作用把空氣中的 CO<sub>2</sub> 轉成糖(圖中的黑色);消費者則靠進食取得。生產者、消費者與分解者的細胞呼吸再把它以 CO<sub>2</sub> 還給空氣。海洋會溶解 CO<sub>2</sub> 也會釋出它(藍色)。燃燒化石燃料,在幾十年內就把埋藏了數百萬年的碳還給大氣(紅色),所以大氣中的 CO<sub>2</sub> 上升。</p>
      <p><b>氮</b>存在於蛋白質與核酸中。空氣中有 78% 是 N<sub>2</sub>,大多數生物無法利用。細菌的<b>固氮作用</b>(有些細菌住在豆科植物的根瘤中)把 N<sub>2</sub> 轉成氨(NH<sub>3</sub>,在土壤中為 NH<sub>4</sub><sup>+</sup>)。其他細菌的<b>硝化作用</b>把銨轉成硝酸鹽(NO<sub>3</sub><sup>−</sup>)。植物吸收銨與硝酸鹽;分解者從死亡的物質中放出銨(<b>氨化作用</b>);細菌的<b>脫硝作用</b>則把 N<sub>2</sub> 還給空氣。</p>
      <p><b>磷</b>存在於核酸、ATP 與磷脂質中。它沒有重要的氣相:它以岩石風化出的磷酸鹽進入生態系,經過食物網,再沉降成沉積物,最後又變回岩石。這個過程很慢,所以磷常常限制生長。</p>
      <p><b>水</b>從海洋與湖泊蒸發,也從葉片蒸散,凝結後以降水落下,再以逕流與地下水返回。</p>
      <table class="data">
        <tr><th>循環</th><th>主要儲存庫</th><th>進入生物的方式</th></tr>
        <tr><td>碳</td><td>大氣 CO<sub>2</sub>、海洋、岩石</td><td>光合作用</td></tr>
        <tr><td>氮</td><td>大氣 N<sub>2</sub></td><td>固氮,然後吸收</td></tr>
        <tr><td>磷</td><td>岩石與沉積物</td><td>吸收磷酸鹽</td></tr>
        <tr><td>水</td><td>海洋</td><td>根部吸收</td></tr>
      </table>
    `,
    cam: { target: [ST.carbon + 0.3, -0.5, 0], az: 6, el: 14, dist: 32 }, lit: 'burn', look: {}, scene: 'carbon',
    fig: "碳循環",
  },
  {
    kicker: '8.3', title: "族群成長", sub: "資源不受限時的指數成長",
    body: `
      <p class="lede">族群是生活在同一地區的同一物種個體。它因出生而增加,因死亡而減少(也會因遷移而改變,這裡暫不考慮)。</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = B - D`)}</div>
      <p>其中 <i>N</i> 是族群大小,<i>B</i> 和 <i>D</i> 是單位時間內的出生數與死亡數。在食物與空間不受限制、也沒有疾病的情況下,每個個體都以該物種的最高速率繁殖,這個速率稱為<b>最大每capita成長率</b> <i>r</i><sub>max</sub>:</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = r_{\max} N`)}</div>
      <p>成長速率與族群大小成正比,所以個體越多,增加得越快:這就是<b>指數成長</b>,曲線呈 J 形。圖中的紅線是曲線的斜率 <i>dN</i>/<i>dt</i>。它會隨著 <i>N</i> 增加而變陡。</p>
      <p><b>圖示。</b>起始有 ${X.N0} 個個體,<i>r</i><sub>max</sub> = 每年 ${X.r}。經過 ${X.tMax} 年後,共有 ${k(Math.round(M.expN(X.tMax)))}。右側每個點代表十個個體。</p>
      <p><b>範例。</b>當這個族群達到 ${M.EXPO_EX.N} 時:</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = ${M.EXPO_EX.r} \times ${M.EXPO_EX.N} = ${M.EXPO_EX.r * M.EXPO_EX.N}\ \text{individuals per year}`)}</div>
      <p>資源充足時就會出現指數成長:例如新鮮培養液中的細菌、剛抵達空棲地的物種,或是族群銳減後的恢復。這種成長不會持續下去。</p>`,
    cam: { target: [ST.expo + 0.3, -0.2, 0], az: -6, el: 4, dist: 37 }, lit: 'etan', look: {}, scene: 'expo',
    fig: "指數成長",
  },
  {
    kicker: '8.4', title: "密度限制成長", sub: "邏輯斯諦模型與環境容納量",
    body: `
      <p class="lede">族群成長時,每個個體能得到的食物、空間與棲所都會減少。成長會變慢,並在<b>環境容納量</b> <i>K</i> 停止,也就是棲地所能維持的最大族群。</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = r_{\max} N \, \frac{K - N}{K}`)}</div>
      <p>因子 (<i>K</i> − <i>N</i>)/<i>K</i> 是尚未用掉的容納量比例。當 <i>N</i> 接近 0 時,它接近 1,成長近似指數成長;當 <i>N</i> = <i>K</i> 時,它為 0;超過 <i>K</i> 時,它為負值,族群縮小。曲線呈 S 形:<b>邏輯斯諦成長</b>。</p>
      <p><b>圖示。</b>起點與 8.3 相同,有 ${L.N0} 個個體,<i>r</i><sub>max</sub> = ${L.r},但現在加上 <i>K</i> = ${L.K}。灰色曲線是相同 <i>r</i><sub>max</sub> 的指數成長。</p>
      <table class="data">
        <tr><th><i>N</i></th>${M.LOGI_EX.map(([N]) => `<td>${N}</td>`).join('')}</tr>
        <tr><th>每年 <i>dN</i>/<i>dt</i></th>${M.LOGI_EX.map(([, r]) => `<td>${+r.toFixed(1)}</td>`).join('')}</tr>
      </table>
      <p>成長在 <i>N</i> = <i>K</i>/2 = ${L.K / 2} 時最快:${L.r} × ${L.K / 2} × ½ = 每年 ${M.MAX_RATE}。</p>
      <p><b>密度依存因子</b>會隨族群變密而增強:對食物與築巢地點的競爭、捕食、在宿主間傳播的疾病與寄生蟲,以及廢物的累積。正是這些因子讓族群維持在 <i>K</i> 附近。<b>密度獨立因子</b>則不論密度高低都會發生:寒害、乾旱、火災、洪水。</p>`,
    cam: { target: [ST.logi + 0.6, -0.2, 0], az: -6, el: 4, dist: 37 }, lit: 'lcurve', look: {}, scene: 'logi',
    fig: "邏輯斯成長",
  },
  {
    kicker: '8.5', title: "群落生態學", sub: "物種如何相互影響",
    body: `
      <p class="lede">群落是生活在同一地區的所有族群。它的結構包括所含的物種、各物種的數量,以及彼此如何交互作用。</p>
      <table class="data">
        <tr><th>交互作用</th><th>物種 1</th><th>物種 2</th><th>例子</th></tr>
        ${M.INTERACTIONS.map(([n, a, b, e]) => `<tr><td>${n}</td><td>${a}</td><td>${b}</td><td>${e}</td></tr>`).join('')}
      </table>
      <p>(+ 受益,− 受害,0 不受影響。)<b>互利共生</b>中雙方都得利;<b>片利共生</b>中一方得利,另一方不受影響。捕食、植食與寄生,都是一方以另一方為代價取得養分。</p>
      <p><b>競爭。</b>兩個需要完全相同的有限資源的物種,無法長期共存:其中一個會排除另一個(<b>競爭排斥</b>)。生態需求重疊的物種常會瓜分資源,例如在不同高度或不同時間覓食,因而得以共存(<b>資源分配</b>)。</p>
      <p><b>捕食者與獵物。</b>獵物充足時,捕食者吃得好,數量增加。更多的捕食者吃掉更多獵物,獵物便減少。食物變少後,捕食者減少,獵物又恢復。圖中獵物(黑色)在第 ${M.PP.period / 4} 年達到高峰;捕食者(紅色)晚 ${M.PP.period / 4} 年達到高峰,落後 ${M.PP.period} 年週期的四分之一。</p>
      <p>交互作用對群落的塑造,比任何單一物種更大:捕食者可以壓制較強的競爭者,讓更多物種得以留存。</p>`,
    cam: { target: [ST.pp + 0.2, -0.2, 0], az: -6, el: 4, dist: 30 }, lit: 'pred', look: {}, scene: 'pp',
    fig: "捕食者與獵物的週期",
  },
  {
    kicker: '8.6', title: "生物多樣性", sub: "為什麼物種越多,生態系越穩固",
    body: `
      <p class="lede">生物多樣性較高的生態系通常更有恢復力:相較於簡單的生態系,它們更能抵抗並從疾病、乾旱或其他變化中恢復。</p>
      <p><b>測量多樣性。</b>多樣性取決於物種有多少,以及個體在各物種間分布得多均勻。<b>辛普森多樣性指數</b>同時考慮這兩者:</p>
      <div class="eq">${tex(String.raw`\text{SDI} = 1 - \sum \left(\frac{n}{N}\right)^2`)}</div>
      <p>其中 <i>n</i> 是某一物種的個體數,<i>N</i> 是所有物種的總個體數。它的範圍從 0(只有一個物種)趨近 1(許多物種且數量均勻)。</p>
      <p><b>圖示。</b>兩個樣區,各有 20 株植物,都屬於相同的 4 個物種。</p>
      <div class="eq">${tex(String.raw`\text{A: } 1 - ${share(Q.even)} = ${F(M.SDI_EVEN)}`)}</div>
      <div class="eq">${tex(String.raw`\text{B: } 1 - ${share(Q.uneven)} = ${F(M.SDI_UNEVEN)}`)}</div>
      <p>一場枯萎病殺死了紅色物種。樣區 A 留下 ${pct(M.standing(Q.even, 1))} 的植株;樣區 B 以那一個物種為主,只留下 ${pct(M.standing(Q.uneven, 1))}。同一族群內的遺傳多樣性也是同樣的道理:一片基因完全相同的作物,可能被一種疾病全數毀掉。</p>
      <p><b>關鍵物種。</b>有些物種的影響遠大於其數量。海獺吃海膽,海膽啃食海帶;海獺被獵殺殆盡的地方,海膽大量繁殖,把海帶森林啃光,依賴海帶生活的許多物種也隨之消失。移除<b>關鍵物種</b>時,生態系往往會崩潰。</p>
      <p>位於每個食物網底部的生產者,以及水、養分和溫度等非生物因子,也決定了生態系能容納多少多樣性。</p>`,
    cam: { target: [ST.div, 0.1, 0], az: 0, el: 34, dist: 26 }, lit: 'blight', look: {}, scene: 'div',
    fig: "多樣性與枯萎病",
  },
  {
    kicker: '8.7', title: "生態系的干擾", sub: "入侵種、人類活動造成的改變與自然事件",
    body: `
      <p class="lede">長期形成的生態系,在新物種到來或環境改變時,可能迅速改變。</p>
      <p><b>入侵種。</b>被帶到新地方的物種,可能找到資源,卻沒有在原產地能制衡它的捕食者、寄生物或競爭者。它以指數方式成長,並佔據一個生態棲位。斑馬貽貝原產於黑海與裏海一帶,1980 年代隨船舶壓艙水抵達五大湖。它們從水中濾食浮游植物,留給浮游動物和原生貽貝的就變少了,還附著在原生貽貝的殼上,使其窒息。</p>
      <p><b>圖中</b>是一個模型湖泊食物網:隨著紅色入侵種增加,浮游植物減少,原生貽貝幾乎消失,損失也沿著食物網向上傳到魚類。</p>
      <p><b>人類活動</b>改變環境的速度,快過許多族群能適應的速度:棲地遭破壞或被切割成碎片、過度捕撈、污染與氣候變遷。</p>
      <p><b>優養化。</b>肥料和污水把氮和磷帶入湖泊與海岸。藻類大量繁殖,然後死亡;分解者分解它們時用掉溶氧;魚和其他動物因而窒息。結果形成缺氧的「死亡區」。</p>
      <p><b>生物放大作用。</b>DDT 或甲基汞等持久性毒物會儲存在脂肪中,而不會被排出。每個消費者吃下許多獵物,也留下牠們的毒物,所以濃度在每個營養階層都升高,在頂級捕食者身上最高。DDT 使老鷹和鵜鶘的蛋殼變薄。</p>
      <p><b>自然事件</b>同樣會造成擾動:火山爆發、聖嬰現象、洪水與火災,以及在地質時間尺度上,大陸漂移和造成大滅絕的小行星撞擊。每次事件之後,存活的譜系會分化,進入空出來的生態棲位。</p>`,
    cam: { target: [ST.web + 0.5, -0.6, 0], az: -8, el: 6, dist: 27 }, lit: 'zebra', look: {}, scene: 'web',
    fig: "食物網中的入侵者",
  },
];

const n0 = s => M.invasion(s.c);
const node = key => M.NODES.find(n => n.key === key);
const rel = (key, s) => pct(M.size(node(key), n0(s)));
export const PLATES = {
  chamber: { text: "選擇箱:托盤的一側鋪濕濾紙,另一側鋪乾濾紙。鼠婦可以自由來回移動。", facts: () => [['bugs', `${M.CHAMBER.n}`]] },
  moist: { text: "潮濕的一半。鼠婦(等足類)用鰓呼吸,鰓必須保持濕潤,所以潮濕的地方有助於牠們存活。", facts: s => [["bugs here now", `${M.onMoist(s.c)}`]] },
  bugs: { text: "每隻鼠婦隨機行走。在濕紙上,牠會變慢、轉彎更多;在乾紙上,牠會加快。牠在潮濕處逗留,大部分時間都待在那裡:這是動性,而不是趨性。", facts: s => [["潮濕側", `${M.onMoist(s.c)}`], ["乾燥側", `${M.CHAMBER.n - M.onMoist(s.c)}`], ["每隻蟲在潮濕側停留的時間", pct(M.MOIST_FRACTION)]] },
  mcurve: { text: "哺乳動物每公斤的基礎代謝率,對體重(對數尺度)作圖。小型哺乳動物每公斤燃燒燃料的速度快得多。", facts: s => { const m = 10 ** M.metaLog(s.c); return [['mass', `${+m.toPrecision(2)} kg`], ["每公斤", `${F(M.perKg(m))} W/kg`]]; } },
  body: { text: "身體隨質量增長,總產熱也隨之增加,但增加得比質量慢。", facts: s => { const m = 10 ** M.metaLog(s.c); return [['mass', `${+m.toPrecision(2)} kg`], ["整個身體", `${+M.bmr(m).toPrecision(2)} W`]]; } },
  mheat: { text: "每公斤身體散失的熱。小型身體每公斤的表面積較大,所以散熱較快,也必須更快地產熱。", facts: s => [["每公斤", `${F(M.perKg(10 ** M.metaLog(s.c)))} W/kg`]] },
  ...Object.fromEntries(M.LEVELS.map((v, i) => [v.key, { text: `${v.name} (${v.eg}). ${i ? `它們得到下一個較低層級所儲存能量的約 ${pct(M.EFF)}。` : "它們捕捉光能,並把能量儲存在有機分子中。"}`, facts: () => [["儲存的能量", `${k(E(i))} kcal/m²/yr`], ["占生產者的比例", `${+(E(i) / E(0) * 100).toPrecision(2)}%`]] }])),
  sun: { text: "陽光。生產者只捕捉到達它們的光的一小部分;被捕捉的那一部分是金字塔的底層。", facts: () => [] },
  heat: { text: "每個層級約 90% 的能量不會傳到下一層:它們用於呼吸並以熱散失,或是留在未被吃掉或未被消化的物質中,供分解者利用。", facts: () => [["每一階損失", pct(1 - M.EFF)]] },
  passed: { text: "每個層級約 10% 的能量會轉變成上一層的生物量。", facts: () => [["每一階傳遞", pct(M.EFF)]] },
  atm: { text: "空氣中的二氧化碳。光合作用移除它;呼吸作用與燃燒把它歸還。", facts: () => [] },
  soil: { text: "枯葉、木材、屍體與廢物。分解者經由呼吸作用,把其中的碳以 CO₂ 的形式送回空氣。", facts: () => [] },
  ocean: { text: "海洋從空氣中溶解 CO₂,也會釋放它;海洋所含的碳遠多於大氣。", facts: () => [] },
  fossil: { text: "煤、石油和天然氣:是埋藏數百萬年的生物遺體。燃燒它們使 CO₂ 進入空氣的速度,比循環移除的速度更快。", facts: () => [] },
  plants: { text: "生產者透過光合作用將 CO₂ 固定為糖,並透過自身的細胞呼吸再釋放一部分。", facts: () => [] },
  animals: { text: "消費者從食物中攝取碳,經呼吸以 CO₂ 的形式釋出一部分,其餘留在排泄物中,最後留在自己的遺體裡。", facts: () => [] },
  photo: { text: "碳進入生物體:由空氣經光合作用而來,並沿著由生產者到消費者的捕食進入。", facts: () => [] },
  resp: { text: "生產者、消費者與分解者的細胞呼吸,使碳以 CO₂ 的形式回到空氣中。死亡的有機物則把碳帶入土壤。", facts: () => [] },
  exchange: { text: "空氣中 CO₂ 較多時,CO₂ 溶入海水;水中 CO₂ 較多時,CO₂ 則逸出。", facts: () => [] },
  burn: { text: "化石燃料的燃燒:儲存了數百萬年的碳,在數十年內回到空氣中。", facts: () => [] },
  ecurve: { text: `從 ${X.N0} 個個體開始,在 r_max = ${X.r} 每年下的指數成長:N = ${X.N0}e^(${X.r}t)。`, facts: s => { const t = M.expT(s.c); return [['t', `${F(t, 1)} yr`], ['N', `${Math.round(M.expN(t))}`]]; } },
  etan: { text: "曲線的斜率,dN/dt = r_max N。成長量與 N 成正比。", facts: s => { const N = M.expN(M.expT(s.c)); return [['N', `${Math.round(N)}`], ['dN/dt', `每年 ${Math.round(X.r * N)}`]]; } },
  epop: { text: "族群本身。每個點代表十個個體。", facts: s => [['N', `${Math.round(M.expN(M.expT(s.c)))}`]] },
  lexp: { text: "以相同 r_max 進行的指數成長,供比較。只有在 N 遠小於 K 時,兩者才相符。", facts: () => [] },
  lK: { text: `環境容納量 K = ${L.K}:棲地所能維持的最大族群。`, facts: () => [['K', `${L.K}`], ['K/2', `${L.K / 2}`]] },
  lcurve: { text: "羅吉斯成長:起初近似指數成長,在 K/2 時最快,到 K 時趨於平穩。", facts: s => { const t = M.logT(s.c); return [['t', `${F(t, 1)} yr`], ['N', `${Math.round(M.logN(t))}`]]; } },
  ltan: { text: "成長率 dN/dt = r_max N (K − N)/K:起初很小,在 K/2 時最大,在 K 時為零。", facts: s => { const N = M.logN(M.logT(s.c)); return [['N', `${Math.round(N)}`], ["(K − N)/K", F((L.K - N) / L.K)], ['dN/dt', `每年 ${F(M.logRate(N), 1)}`]]; } },
  lpop: { text: "族群。每個點代表十個個體。", facts: s => [['N', `${Math.round(M.logN(M.logT(s.c)))}`]] },
  prey: { text: "獵物。捕食者稀少時牠們增加,捕食者眾多時則驟減。", facts: s => { const t = M.ppT(s.c); return [['year', F(t, 1)], ['prey', `${Math.round(M.prey(t))}`]]; } },
  pred: { text: "捕食者。牠們的數量跟隨獵物變化,晚四分之一個週期。", facts: s => { const t = M.ppT(s.c); return [['year', F(t, 1)], ['predators', `${Math.round(M.pred(t))}`]]; } },
  quadA: { text: `樣區 A:四種植物共 ${Q.even.join(', ')} 株。數量平均時,辛普森指數高。`, facts: s => [["辛普森指數", F(M.SDI_EVEN)], ["現存植物", pct(M.standing(Q.even, M.blight(s.c)))]] },
  quadB: { text: `樣區 B:${Q.uneven.join(', ')}。同樣是四種物種,但其中一種占優勢,所以指數低。`, facts: s => [["辛普森指數", F(M.SDI_UNEVEN)], ["現存植物", pct(M.standing(Q.uneven, M.blight(s.c)))]] },
  blight: { text: `紅色物種遭遇只殺死牠的疾病。若牠是四種均勻物種之一,損失不大;若牠占優勢,樣區大部分都會受損。`, facts: s => [['wilted', pct(M.blight(s.c))]] },
  ...Object.fromEntries(M.NODES.map(n => [n.key, { text: {
    phyto: "浮游植物:湖泊的生產者。斑馬貽貝會把牠們從水中濾除。",
    zoo: "浮游動物以浮游植物為食;食物變少,牠們的數量也減少。",
    native: "原生貽貝也濾食浮游植物。牠們的食物被入侵種搶走,斑馬貽貝附著在殼上時還會使牠們窒息。",
    zebra: "斑馬貽貝:被引入後,沒有捕食者、寄生蟲或競爭者制約,因此呈指數成長。",
    smallfish: "小魚吃浮游動物,所以損失往上一個營養階層傳到牠們身上。",
    bigfish: "黃金眼鱸是頂級捕食者,吃小魚:損失最後才傳到牠們,影響也最小。",
  }[n.key], facts: s => n.key === 'zebra' ? [["豐度(佔其峰值的比例)", pct(n0(s))]] : [["與入侵前相比的大小", rel(n.key, s)]] }])),
  links: { text: "每條連線都由被吃者指向吃者,與能量流動的方向相同。", facts: () => [] },
};
