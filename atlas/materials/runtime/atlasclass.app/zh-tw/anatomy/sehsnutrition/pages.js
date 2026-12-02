// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const mac = k => M.MACROS.find(m => m.key === k);
const share = k => Math.round(100 * M.mealKcal(k) / M.MEAL_KCAL);
const sys = k => M.SYSTEMS.find(x => x.key === k);
const range = a => `${a[0]}–${a[1]}`;

export const PAGES = [
  {
    kicker: "第 5 章", title: "營養與能量系統", sub: "水、燃料，以及肌肉如何製造 ATP",
    body: `
      <p class="lede">運動員靠水與食物運轉。水負責運輸、降溫與緩衝；食物提供燃料，由三個能量系統轉化為 ATP，這是肌肉唯一能利用的能量。</p>
      <p>水約佔成年人體重的 ${100 * M.TBW_FRAC}%：${M.BM} kg 的成年人體內有 ${f(M.TBW)} L。體脂（脂肪組織）較多的人，這個比例較低，因為脂肪組織含水很少；嬰兒則較高。水分布在兩個主要隔室，由細胞膜隔開：</p>
      ${tbl(['compartment', 'volume', 'where'], M.COMPART.slice(0, 3).map(c => [c.name, `${f(c.L, 1)} L`, c.is]))}
      <p><b>細胞內液</b>富含鉀；<b>細胞外液</b>（組織液與血漿）富含鈉與氯。水通過滲透在兩者之間自由移動，流向溶解的粒子較多的一側，所以身體通過控制<b>電解質</b>來控制水的去向。</p>
      <p>體內的水是<b>運輸介質</b>（血漿運輸葡萄糖、氧氣、激素與熱量）、<b>冷卻劑</b>（汗液從皮膚蒸發帶走熱量）、<b>潤滑劑</b>（關節中的滑液）、<b>反應物</b>（水解反應）與<b>緩衝墊</b>（圍繞在大腦與脊髓周圍）。</p>
      <p>本章先講水（平衡、出汗、脫水），再講食物（總量營養素、微量營養素、補給），然後講把燃料轉化為 ATP 的能量系統。</p>`,
    cam: { target: [ST.body, 4.6, 0], az: -8, el: 10, dist: 50 }, lit: 'icf', look: {}, scene: 'body',
    fig: "身體裡的水在哪裡",
  },
  {
    kicker: "A.2.1 · IB SEHS", title: "水平衡", sub: "攝入的水等於排出的水，靠口渴與腎臟來維持",
    body: `
      <p class="lede">一天之內，身體攝入的水與流失的水大致相當。靜息時，對一般成年人來說，雙方都約為 ${M.IN_TOT} mL。</p>
      ${tbl(["水的攝入", 'mL', '%', "水的排出", 'mL', '%'], M.OUT.map((o, i) => { const x = M.IN[i]; return [x ? x.name : '', x ? x.mL : '', x ? M.pct(x.mL, M.IN_TOT) : '', o.name, o.mL, M.pct(o.mL, M.OUT_TOT)]; }))}
      <p><b>代謝水</b>由有氧呼吸產生，即氧在電子傳遞鏈的末端接受氫。<b>不顯性失水</b>是我們沒有察覺的、從皮膚蒸發與隨呼吸排出的水分。</p>
      <p><b>腎臟</b>是主要的調節者。血漿變濃時（出汗之後，或沒有喝水），<b>下視丘</b>中的滲透壓感受器會察覺。它們觸發<b>口渴</b>，垂體後葉釋放<b>抗利尿激素（ADH）</b>，使腎的集合管重吸收更多的水：尿量減少，濃度升高。血容量下降時，腎上腺皮質分泌的<b>醛固酮</b>使腎臟留住更多的鈉，水也隨之留下。</p>
      <p><b>電解質</b>（鈉、鉀、氯、鈣、鎂）是溶解在體液中的離子。它們攜帶著神經衝動與肌肉收縮所需的電荷，並決定水的去向。汗液會帶走鈉與氯，所以大量出汗時，丟失的不僅是水，還有電解質。</p>
      <p>運動時，變化最大的是排出一側：汗液靜息時每天只有幾百 mL，可以達到每小時超過一升。</p>`,
    cam: { target: [ST.balance, 6.2, 0], az: -6, el: 8, dist: 52 }, lit: 'output', look: {}, scene: 'balance',
    fig: "水的攝入與排出",
  },
  {
    kicker: "A.2.1 · IB SEHS", title: "測量汗液流失", sub: "用浴室體重計得出出汗率",
    body: `
      <p class="lede">測量出汗量最簡單的辦法，是在運動前後給運動員稱體重。短時間內體重的變化幾乎都是水，而 1 kg 水就是 1 L。</p>
      <p>一位假設的跑步者，擦乾身體，穿著同樣輕便的衣服稱重，跑了 ${M.RUNW.hours} h：</p>
      ${tbl(['', ''], [["之前的體重", `${f(M.RUNW.pre, 1)} kg`], ["之後的體重", `${f(M.RUNW.post, 1)} kg`], ["跑步期間喝的水", `${M.RUNW.drink} L`], ["排出的尿液", `${M.RUNW.urine} L`]])}
      <div class="eq">${tex(String.raw`\text{sweat loss} = \Delta\text{mass} + \text{fluid drunk} - \text{urine} = ${f(M.MASS_LOSS, 1)} + ${M.RUNW.drink} - ${M.RUNW.urine} = ${f(M.SWEAT_L, 2)}\ \text{L}`)}</div>
      <div class="eq">${tex(String.raw`\text{sweat rate} = \frac{${f(M.SWEAT_L, 2)}\ \text{L}}{${M.RUNW.hours}\ \text{h}} = ${f(M.SWEAT_RATE, 1)}\ \text{L/h} \qquad \text{mass lost} = \frac{${f(M.MASS_LOSS, 1)}}{${f(M.RUNW.pre, 1)}} = ${f(M.LOSS_PCT, 1)}\%`)}</div>
      <p>飲水量與尿量都必須計算在內：跑步者出的汗比單看體重計顯示的更多。體重損失 ${f(M.LOSS_PCT, 1)}%，略低於耐力表現通常開始下降的 ${M.DEHYD_PCT}%。</p>
      <p>汗液還會帶走鈉。依常見的 ${M.RUNW.naSweat} mmol/L（不同人之間可相差好幾倍）計算，${f(M.SWEAT_L, 2)} L 汗液含 ${f(M.NA_MMOL)} mmol，約合 ${f(M.NA_MG / 1000, 1)} g 鈉。</p>
      <p>運動後補水，建議運動員每丟失 1 kg 就喝約 ${M.REPLACE[0]}–${M.REPLACE[1]} L，要比丟失的多，因為喝水時尿液還在不斷排出：這裡是 ${f(M.REPLACE[0] * M.MASS_LOSS, 1)}–${f(M.REPLACE[1] * M.MASS_LOSS, 1)} L，並配合一些鈉，幫助身體留住水分。</p>
      <p>出汗率從不到 0.5 L/h 到超過 2 L/h 不等，隨炎熱、濕度、強度、體型與熱適應程度而升高，所以個人的實測比一般的規則更可靠。</p>`,
    cam: { target: [ST.sweat, 5.0, 0], az: -10, el: 10, dist: 42 }, lit: 'sweatdrops', look: {}, scene: 'sweat',
    fig: "運動前後稱重",
  },
  {
    kicker: "A.2.1 · IB SEHS", title: "脫水與低鈉血症", sub: "水太少，也可能水太多",
    body: `
      <p class="lede">血漿鈉通常在 ${M.NA.lo} 到 ${M.NA.hi} mmol/L 之間。水分丟失得比鈉快，血漿就會濃縮；喝的水遠多於丟失的水，血漿就會被稀釋。無論哪種情況，水都會穿過細胞膜，細胞的大小也隨之改變。</p>
      <p><b>脫水</b>是體內水分的不足。體重損失超過約 ${M.DEHYD_PCT}%，就會損害耐力表現與注意力。它的影響：</p>
      <ul>
        <li>血漿量下降，所以<b>每搏輸出量下降</b>，心率上升以維持心輸出量（<b>心血管漂移</b>）；</li>
        <li>皮膚血流量與出汗減少，所以<b>核心體溫上升</b>得更快，中暑的風險增大；</li>
        <li>運動感覺更費力（主觀用力程度評分更高）；尿液顏色深而量少；隨之出現口渴、頭痛與頭暈。</li>
      </ul>
      <p>濃縮的血漿把水從細胞<i>裡</i>吸出來：圖中，在 ${M.NA.dehyd} mmol/L 時，細胞皺縮到原來體積的 ${Math.round(100 * M.cellVol(M.NA.dehyd))}%。</p>
      <p><b>低鈉血症</b>是血漿鈉低於 ${M.NA.lo} mmol/L。在運動中，它多半來自長時間比賽中<b>喝得比出汗多</b>，常見於每個補給站都喝水、到終點時比出發時更重的較慢跑者；汗液中丟失的鈉也是原因之一。被稀釋的血漿使水進入細胞<i>裡</i>：在 ${M.NA.severe} mmol/L 時，細胞膨脹到 ${Math.round(100 * M.cellVol(M.NA.severe))}%。顱骨內沒有膨脹的空間，所以症狀是頭痛、惡心、意識模糊，嚴重時出現驚厥、昏迷甚至死亡。</p>
      <p>防範這兩種情況的方法是一樣的：了解自己的出汗率，飲水以補充丟失為限，不要超過（比賽中體重增加是一個警告訊號），並在長時間比賽中補充鈉。</p>`,
    cam: { target: [ST.cell, 4.6, 0], az: -6, el: 8, dist: 48 }, lit: 'cell', look: {}, scene: 'cell',
    fig: "血漿濃縮與稀釋時的細胞",
  },
  {
    kicker: "A.2.2 · IB SEHS", title: "總量營養素", sub: "碳水化合物、脂肪與蛋白質，以及各自含有的能量",
    body: `
      <p class="lede">總量營養素以克為單位攝入，它們提供了身體的全部能量。</p>
      ${tbl(['macronutrient', "每克的能量", "儲存形式", "主要用途"], M.MACROS.map(m => [m.name, `${m.kcal} kcal（${m.kJ} kJ）`, m.store, m.use]))}
      <ul>
        <li><b>碳水化合物</b>由糖構成（C、H 與 O）：單糖（葡萄糖、果糖、半乳糖）、雙糖（蔗糖、乳糖、麥芽糖）與多糖（植物中的澱粉、動物中的肝醣，以及我們無法消化的膳食纖維）。</li>
        <li><b>脂肪</b>主要是三酸甘油酯：甘油連著三個脂肪酸。飽和脂肪酸沒有 C=C 雙鍵；不飽和脂肪酸有一個或多個。</li>
        <li><b>蛋白質</b>是胺基酸鏈；在 20 種胺基酸中，有 9 種是必需的，也就是說必須從食物中獲得。</li>
      </ul>
      <p>一餐的能量就是每種營養素的克數乘以每克的能量。一份假設的義大利面餐，含 ${M.MEAL.carb} g 碳水化合物、${M.MEAL.fat} g 脂肪與 ${M.MEAL.protein} g 蛋白質：</p>
      <div class="eq">${tex(String.raw`E = ${M.MEAL.carb}\times ${mac('carb').kcal} + ${M.MEAL.fat}\times ${mac('fat').kcal} + ${M.MEAL.protein}\times ${mac('protein').kcal} = ${M.mealKcal('carb')} + ${M.mealKcal('fat')} + ${M.mealKcal('protein')} = ${M.MEAL_KCAL}\ \text{kcal}`)}</div>
      <p>這就是 ${M.MEAL_KCAL} × ${M.KJ_PER_KCAL} ≈ ${f(M.MEAL_KJ)} kJ。碳水化合物提供 ${share('carb')}% 的能量，脂肪 ${share('fat')}%，蛋白質 ${share('protein')}%，盡管依質量算，碳水化合物是脂肪的四倍：每克脂肪含有的能量是它的兩倍多。</p>
      <p>水、膳食纖維、維生素與礦物質不提供能量。酒精每克約提供 7 kcal，但沒有營養素。</p>`,
    cam: { target: [ST.macros, 3.4, 0], az: -8, el: 12, dist: 46 }, lit: 'fat', look: {}, scene: 'macros',
    fig: "一頓餐中的能量",
  },
  {
    kicker: "A.2.2 · IB SEHS HL", title: "微量營養素與腸道微生物組", sub: "雖少但重要的物質，以及以膳食纖維為食的微生物",
    body: `
      <p class="lede">微量營養素的需要量以毫克或微克計，不提供能量，但沒有它們，能量就無法釋放。</p>
      <p><b>維生素</b>是有機物。脂溶性維生素（A、D、E、K）儲存在肝臟與脂肪中；水溶性維生素（B 族與 C）儲存得不多，所以需要經常補充。<b>礦物質</b>是無機元素：有鈣、鈉、鉀、鎂等常量元素，以及鐵、鋅、碘等微量元素。</p>
      ${tbl(['micronutrient', 'role', "如果缺乏"], M.MICRO.map(m => [m.name, m.role, m.low]))}
      <p>運動員最常缺乏的是鐵（尤其是女性耐力運動員）、維生素 D（室內訓練、冬季）與鈣（能量攝入太低時）。首先要靠多樣化的飲食；確診缺乏後，補充劑才有意義。</p>
      <p><b>腸道微生物組</b>是生活在大腸裡的數萬億微生物組成的群落，大多數是細菌。它們<b>發酵膳食纖維</b>，即我們自己的酵素無法消化的纖維，生成<b>短鏈脂肪酸</b>（乙酸、丙酸與丁酸）。丁酸是結腸內壁細胞的主要燃料；短鏈脂肪酸有助於使腸壁保持嚴密的屏障，並影響免疫與炎症。</p>
      <p>富含多種膳食纖維的飲食支持更多樣化的微生物組，而規律運動與更高的多樣性相關。時間很長或很熱的運動會把血液從腸道調走，可能使腸黏膜更容易滲漏，並在耐力項目中引起胃部不適。益生菌補充劑對運動員的效果，證據仍然不一致。</p>`,
    cam: { target: [ST.gut, 4.0, 0], az: -10, el: 14, dist: 46 }, lit: 'microbes', look: {}, scene: 'gut',
    fig: "以纖維為食的微生物",
  },
  {
    kicker: "A.2.2 · IB SEHS", title: "為健康與運動表現提供燃料", sub: "肝醣負荷、時機與蛋白質",
    body: `
      <p class="lede">就健康而言，均衡的飲食從碳水化合物獲得大部分能量（主要是全穀物、水果與蔬菜），限制飽和脂肪、添加糖與鹽，並包含大量膳食纖維。運動員需要同樣的食物，只是分量要與訓練相匹配。</p>
      ${tbl(["訓練負荷", "每天的碳水化合物"], M.CARB_DAY.map(c => [c.load, `${range(c.g)} g/kg`]))}
      <p>肝醣儲備很少：肌肉中幾百克，肝臟中約 100 g，大約夠 90 分鐘的高強度耐力運動。<b>肝醣負荷</b>是在超過 ${M.LOADING.event} 分鐘的比賽之前提高肝醣儲備：減輕訓練量，並在 ${range(M.LOADING.hours)} 小時內每天每 kg 體重攝入 ${range(M.LOADING.g)} g 碳水化合物。圖中顯示的是示意的結果，肌肝醣上升到正常水平的約 ${M.PEAK_X} 倍。</p>
      <p>對於一位 ${M.ATH} kg 的跑步者，${M.LOADING.g[0]} g/kg 就是 ${M.ATH} × ${M.LOADING.g[0]} = ${M.LOAD_G} g 每天，僅碳水化合物就提供 ${M.LOAD_G} × 4 = ${M.LOAD_KCAL} kcal。每克肝醣要與約 3 g 水一起儲存，所以做了肝醣負荷的運動員體重會略有增加。</p>
      <ul>
        <li><b>賽前：</b>比賽前 ${range(M.PRE.h)} h 吃一頓 ${range(M.PRE.g)} g/kg 的碳水化合物餐，低脂肪、低纖維，使它能很快從胃裡排空。</li>
        <li><b>賽中：</b>在 1 到 ${M.DURING.longH} h 的比賽中，每小時攝入 ${range(M.DURING.g)} g 碳水化合物；超過這個時間，可達每小時 ${M.DURING.long} g，來自混合的糖（葡萄糖與果糖通過腸道中不同的轉運蛋白）。</li>
        <li><b>賽後：</b>如果很快還有下一次訓練，最初 ${M.RECOVER.h} h 內每小時攝入 ${M.RECOVER.g[0]}–${M.RECOVER.g[1]} g/kg 碳水化合物，因為肝醣在運動剛結束時重建得最快。</li>
        <li><b>蛋白質：</b>每天 ${M.PROTEIN.day[0]}–${M.PROTEIN.day[1]} g/kg，分次攝入，訓練後不久以及之後每隔幾小時攝入約 ${M.PROTEIN.dose} g/kg（這位跑步者為 ${f(M.PROT_DOSE)} g），以修復與增長肌肉。</li>
      </ul>`,
    cam: { target: [ST.glycogen, 4.2, 0], az: -6, el: 6, dist: 46 }, lit: 'loaded', look: {}, scene: 'glycogen',
    fig: "碳水化合物負荷",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "ATP 與 ATP–CP 系統", sub: "能量貨幣，以及最快的重建方式",
    body: `
      <p class="lede">每一次肌肉收縮都靠 ATP 來支付。脫去它末端的磷酸基團所釋放的能量，被肌球蛋白頭部用於動力衝程。</p>
      <div class="eq">${tex(String.raw`\text{ATP} + \text{H}_2\text{O} \xrightarrow{\text{ATPase}} \text{ADP} + \text{P}_i + \text{energy}`)}</div>
      <p><b>ATP</b>（三磷酸腺苷）是腺嘌呤與核糖連著一條由三個磷酸基團組成的鏈。肌肉中儲存的 ATP，只夠全力運動約 ${M.ATP_STORE_S} 秒，所以 ATP 必須以與消耗一樣快的速度由 ADP 重建。三個能量系統承擔這項工作；它們的速度不同，持續時間也不同。</p>
      <p>最快的是 <b>ATP–CP 系統</b>（磷酸肌酸系統）。儲存在肌漿中的<b>磷酸肌酸（PCr）</b>在肌酸激酶的催化下，把磷酸基團直接交給 ADP：</p>
      <div class="eq">${tex(String.raw`\text{PCr} + \text{ADP} \xrightarrow{\text{creatine kinase}} \text{ATP} + \text{Cr}`)}</div>
      <ul>
        <li>它是<b>無氧</b>的，只需一步，所以供應 ATP 的速率最高。</li>
        <li>PCr 的儲備很少：只夠維持約 ${M.PCR_S[0]}–${M.PCR_S[1]} s 的最大努力（100 m 衝刺、一次跳躍、一次投擲）。</li>
        <li>它不留下導致疲勞的副產物。PCr 在恢復期通過有氧過程重建：約 ${M.PCR_HALF} s 重建一半，約 ${M.PCR_FULL} 分鐘內幾乎全部重建。</li>
      </ul>
      <p>這個恢復時間說明了為什麼間歇很短的反覆衝刺會越來越慢，也說明了為什麼提高肌肉 PCr 儲備的肌酸補充劑，對反覆的短時高強度運動幫助最大。</p>`,
    cam: { target: [ST.atp + 1, 5.0, 0], az: -6, el: 8, dist: 44 }, lit: 'pcr', look: {}, scene: 'atp',
    fig: "ATP 被分解又被重建",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "無氧糖解", sub: "葡萄糖變成乳酸，速度快但持續短",
    body: `
      <p class="lede">第二個系統不需要氧氣就能分解葡萄糖。它速度快，但每個葡萄糖產生的 ATP 很少，而且副產物會積累。</p>
      <p><b>糖酵解</b>是在肌漿中由酵素控制的十個步驟組成的鏈。它的燃料是血液中的葡萄糖或儲存在肌肉中的肝醣，關鍵的調節酶是磷酸果糖激酶（PFK）。</p>
      <ol>${M.GLY_STEPS.map(x => `<li>${x.say}.</li>`).join('')}</ol>
      <p>淨產量是<b>每個葡萄糖 ${M.GLY.net} 個 ATP</b>（從肝醣取出的每個葡萄糖單位為 ${M.GLY.fromGlycogen} 個，因為跳過了第一個消耗 ATP 的步驟）。</p>
      <p>當氧氣的輸送與粒線體跟不上糖酵解的速率時，丙酮酸會轉化為<b>乳酸</b>。這樣就釋放出 NAD⁺，糖酵解得以繼續進行。在大約 10 秒到大約 2 分鐘的高強度運動（400 m 跑、100 m 游泳）中，這個系統佔主導。</p>
      <p>它的限制是酸度。氫離子隨乳酸一起積累，使肌肉中的 pH 降低，這會抑制 PFK 等酵素，並干擾收縮：這是高強度運動中疲勞的一個原因。乳酸本身並不是廢物：它被運到肝臟重新合成葡萄糖，或被心臟與慢肌纖維用作燃料。</p>`,
    cam: { target: [ST.glyco + 1.5, 4.6, 0], az: -6, el: 8, dist: 48 }, lit: 'lactate', look: {}, scene: 'glyco',
    fig: "葡萄糖變成乳酸",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "有氧系統", sub: "在粒線體中徹底分解",
    body: `
      <p class="lede">有氧氣時，燃料被一直分解到二氧化碳與水，釋放出多得多的 ATP，但速度較慢。</p>
      ${tbl(['stage', 'where', "發生了什麼"], M.AERO_STAGES.map(x => [x.name, x.where, x.does]))}
      <ul>
        <li><b>碳水化合物：</b>糖酵解產生的丙酮酸進入粒線體。一個葡萄糖總共產生約 ${M.AERO.glucose} 個 ATP。</li>
        <li><b>脂肪：</b>三酸甘油酯產生的脂肪酸經 β 氧化被切成乙醯輔酶 A。一個棕櫚酸（16 個碳）產生約 ${M.AERO.palmitate} 個 ATP，但每個 ATP 需要的氧氣比葡萄糖更多。所以脂肪是靜息時與輕鬆運動中的主要燃料，隨著強度上升，碳水化合物接替它。</li>
        <li><b>蛋白質：</b>通常只佔百分之幾的能量，在肝醣不足的超長時間運動後期會多一些。</li>
      </ul>
      <p>氧是電子傳遞鏈末端的最終電子受體，生成水。沒有它，傳遞鏈就會停止，克雷布斯循環也會停止。</p>
      <p>有氧系統要很慢才能達到最大速率，因為氧氣的輸送必須先增加，而且它供應 ATP 的速度趕不上無氧系統。但它的容量幾乎沒有限制（有燃料就能持續），它的副產物二氧化碳與水也很容易排出。持續幾分鐘以上的運動以及恢復所需的能量，幾乎全部由它提供。</p>`,
    cam: { target: [ST.aerobic, 4.8, 0], az: -8, el: 12, dist: 50 }, lit: 'atpout', look: {}, scene: 'aerobic',
    fig: "一個正在工作的粒線體",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "能量系統協同工作", sub: "哪個系統佔主導，取決於強度與持續時間",
    body: `
      <p class="lede">三個系統始終都在運行。隨著努力的強度與時間長度而變化的，是各自提供的份額。</p>
      ${tbl(['system', 'fuel', "ATP 速率", "持續時間（全力）", 'by-products', 'example'], M.SYSTEMS.map(x => [x.name, x.fuel, x.rate, x.lasts, x.by, x.ex]))}
      <p>圖中顯示的是不同時長的全力運動中的近似份額，資料來自 Gastin（2001）綜述的研究。即使是 ${M.GASTIN[0][0]} s 的衝刺，也有約 ${M.GASTIN[0][1]}% 的能量來自有氧代謝。兩者在約 ${Math.round(M.CROSS)} s 時相等，到 ${M.GASTIN[M.GASTIN.length - 1][0]} s 時約有 ${M.GASTIN[M.GASTIN.length - 1][1]}% 是有氧的。</p>
      <p>要讀出兩個測量點之間的值，需要內插。對於 ${M.WORKED_T} s 的全力運動，介於 ${M.GASTIN[4][0]} s（${M.GASTIN[4][1]}%）與 ${M.GASTIN[5][0]} s（${M.GASTIN[5][1]}%）之間：</p>
      <div class="eq">${tex(String.raw`${M.GASTIN[4][1]} + (${M.GASTIN[5][1]} - ${M.GASTIN[4][1]}) \times \frac{${M.WORKED_T} - ${M.GASTIN[4][0]}}{${M.GASTIN[5][0]} - ${M.GASTIN[4][0]}} \approx ${Math.round(M.aerobicPct(M.WORKED_T))}\%\ \text{aerobic}`)}</div>
      <p>所以約有 ${100 - Math.round(M.aerobicPct(M.WORKED_T))}% 來自 ATP–CP 系統與無氧糖酵解之和。</p>
      <p>間歇性運動項目在幾秒鐘內就把它們混合起來。在足球或籃球中，每次衝刺都靠 ATP–CP 系統與糖酵解，而有氧系統在較輕鬆的間隙中重建 PCr 並清除乳酸，這就是為什麼高有氧體能有助於球員重複衝刺。</p>`,
    cam: { target: [ST.share, 4.4, 0], az: -6, el: 6, dist: 46 }, lit: 'anaer', look: {}, scene: 'share',
    fig: "有氧與無氧的比例",
  },
  {
    kicker: "A.2.3 · IB SEHS HL", title: "乳酸拐點", sub: "血乳酸開始上升的地方",
    body: `
      <p class="lede">乳酸一直在生成，也一直在被清除。強度較低時，清除能跟上，血乳酸保持在接近靜息的水平；超過某個強度，生成超過清除，乳酸就陡然上升。</p>
      <p>這個強度就是<b>乳酸拐點（LIP）</b>，也叫乳酸閾。它通過遞增負荷測試找到：每一級速度提高，並在每一級結束時取一滴血測量。一位假設的跑步者：</p>
      ${tbl(["速度(km/h)", ...M.STAGES], [["乳酸(mmol/L)", ...M.LAC.map(l => f(l, 1))]])}
      <p>一條常用的規則把 LIP 定在乳酸比基線高 ${M.LIP_RISE} mmol/L 或更多的第一級：這裡基線是 ${f(M.LAC[0], 1)} mmol/L，達到或超過 ${f(M.LAC[0] + M.LIP_RISE, 1)} 的第一級是 <b>${M.LIP_V} km/h</b>（${f(M.LAC[M.LIP_I], 1)} mmol/L）。第二個標誌是<b>血乳酸開始積累點（OBLA）</b>，即乳酸達到固定的 ${M.OBLA} mmol/L 時的強度：這位跑步者約為 ${f(M.OBLA_V, 1)} km/h。</p>
      <p>它上升的原因：強度較高時，更多的快速糖酵解型肌纖維被募集，腎上腺素加快糖酵解，乳酸生成的速度超過肝臟、心臟與慢肌纖維攝取它的速度。</p>
      <p>未經訓練的人，LIP 往往在 VO₂max 的約 50–60% 處；受過訓練的耐力運動員可達 70–80% 或更高。耐力訓練使曲線向右移動（粒線體與毛細血管增多，乳酸清除更好），所以運動員能在乳酸與 H⁺ 積累之前保持更快的配速。教練用 LIP 來確定比賽配速與訓練區間。</p>`,
    cam: { target: [ST.lactate, 4.2, 0], az: -6, el: 6, dist: 46 }, lit: 'lip', look: {}, scene: 'lactate',
    fig: "一次乳酸分級測試",
  },
  {
    kicker: "A.2.3 · IB SEHS HL", title: "氧虧與 EPOC", sub: "氧債以及它如何償還",
    body: `
      <p class="lede">運動開始時，工作立刻需要更多的 ATP，但攝氧量要花一兩分鐘才能升高到滿足需求。運動停止後，攝氧量還要在靜息水平之上維持一段時間。兩處差距都能在攝氧量的曲線圖上看到。</p>
      <p>一位假設的跑步者靜息時為 ${M.OX.rest} L/min，然後從第 ${M.OX.t0} 分鐘到第 ${M.OX.t1} 分鐘以需要 ${M.OX.steady} L/min 的配速穩定地跑。</p>
      <ul>
        <li><b>氧虧</b>（藍色）是所需氧量與開始時實際攝取的氧量之差，這裡約為 ${f(M.DEFICIT, 1)} L。它由無氧系統（儲存的 ATP、PCr 與糖酵解）以及肌紅蛋白儲存的氧來彌補。</li>
        <li><b>運動後過量氧耗（EPOC）</b>（紅色）是恢復期中高於靜息水平攝取的氧，在圖中所示的 ${M.OX.end - M.OX.t1} 分鐘裡約為 ${f(M.EPOC, 1)} L。EPOC 大於氧虧，因為恢復本身還有額外的消耗。</li>
      </ul>
      ${tbl(['component', "這裡的氧氣", "它償還什麼"], [["快速（非乳酸）", `${f(M.EPOC_FAST, 1)} L，在最初的 2 到 3 分鐘內`, "ATP 與 PCr 的再合成；肌紅蛋白重新結合氧"], ["慢速（乳酸）", `${f(M.EPOC_SLOW, 1)} L，持續幾分鐘到幾小時`, "轉化並清除乳酸；體溫、心率與呼吸升高；腎上腺素等激素；肝醣再合成"]])}
      <p>運動越劇烈、越長，EPOC 就越大、越長。受過訓練的運動員更早達到穩態，因為他們的氧氣輸送上升得更快，所以積累的氧虧更小；他們的恢復也更快。</p>`,
    cam: { target: [ST.epoc, 4.2, 0], az: -6, el: 6, dist: 46 }, lit: 'epoc', look: {}, scene: 'epoc',
    fig: "氧虧與 EPOC",
  },
];

const comp = k => { const c = M.COMPART.find(x => x.key === k); return { text: `${c.name}: ${c.is}.`, facts: () => [['amount', `${f(c.L, 1)} ${k === 'solids' ? 'kg' : 'L'}`], ["佔體重的份額", `${Math.round(100 * c.L / M.BM)}%`]] }; };
const macro = k => { const m = mac(k); return { text: `${m.name}：${m.use}。儲存為 ${m.store}。`, facts: () => [['energy', `${m.kcal} kcal/g（${m.kJ} kJ/g）`], ["在這一餐中", `${M.MEAL[k]} g → ${M.mealKcal(k)} kcal`]] }; };
export const PLATES = {
  person: { text: `一個 ${M.BM} kg 的成年人：約 ${100 * M.TBW_FRAC}% 的體重是水，通過飲水與進食攝入，並通過尿液、汗液與呼吸流失。`, facts: () => [["體內水分", `${f(M.TBW)} L`]] },
  icf: comp('icf'), isf: comp('isf'), plasma: comp('plasma'), solids: comp('solids'),
  beam: { text: "靜息時一天之內，攝入的水與排出的水保持平衡；腎臟調節尿液來維持這個平衡。", facts: () => [["每一邊", `${M.IN_TOT} mL`]] },
  intake: { text: "攝入的水：飲料、食物中的水，以及有氧呼吸產生的代謝水。", facts: () => M.IN.map(x => [x.name, `${x.mL} mL`]) },
  output: { text: "排出的水：尿液、皮膚與肺的不顯性失水、汗液與糞便。運動時，汗液增加最多。", facts: () => M.OUT.map(x => [x.name, `${x.mL} mL`]) },
  scale: { text: "運動前後稱體重：變化幾乎全是水，每升對應 1 kg。", facts: () => [['before', `${f(M.RUNW.pre, 1)} kg`], ['after', `${f(M.RUNW.post, 1)} kg`]] },
  athlete: { text: `一位假設的跑步者，跑了 ${M.RUNW.hours} h。`, facts: () => [["損失的質量", `${f(M.MASS_LOSS, 1)} kg（${f(M.LOSS_PCT, 1)}%）`], ['urine', `${M.RUNW.urine} L`]] },
  sweatdrops: { text: "汗液：損失的體重，加上飲用的液體，減去尿液。", facts: () => [["汗液流失", `${f(M.SWEAT_L, 2)} L`], ["出汗率", `${f(M.SWEAT_RATE, 1)} L/h`], ["流失的鈉", `${f(M.NA_MMOL)} mmol`]] },
  bottle: { text: "跑步期間喝下的水必須加回去：它替代了一部分汗液。", facts: () => [['drunk', `${M.RUNW.drink} L`]] },
  bath: { text: "細胞外液。它的鈉濃度決定水穿過細胞膜的方向。", facts: s => [["當前血漿 Na⁺", `${Math.round(M.naAt(M.U(s, 'cell')))} mmol/L`], ['normal', `${M.NA.lo}–${M.NA.hi} mmol/L`]] },
  cell: { text: "細胞的行為像一個滲透壓計：它的體積與外部濃度成反比變化。圖中依實際變化的四倍繪製。", facts: s => [["目前體積", `${Math.round(100 * M.cellVol(M.naAt(M.U(s, 'cell'))))}%`]] },
  sodium: { text: "鈉是細胞外的主要離子，所以它決定了水所跟隨的濃度。", facts: () => [["脫水（圖中）", `${M.NA.dehyd} mmol/L`], ["低於此為低鈉血症", `${M.NA.lo} mmol/L`]] },
  waterflow: { text: "水通過滲透流向濃度較高的一側：脫水時流出細胞，低鈉血症時流入細胞。", facts: s => { const n = M.naAt(M.U(s, 'cell')); return [['now', n > M.NA.normal + 0.5 ? "流出細胞" : n < M.NA.normal - 0.5 ? "進入細胞" : 'balanced']]; } },
  carb: macro('carb'), fat: macro('fat'), protein: macro('protein'),
  wall: { text: "大腸內壁。短鏈脂肪酸為它的細胞提供燃料，並使它保持嚴密的屏障。", facts: () => [["結腸細胞的主要燃料", 'butyrate']] },
  microbes: { text: "腸道微生物組：數萬億微生物，大多是細菌，大多在結腸裡。多樣化、富含膳食纖維的飲食支持其多樣性。", facts: () => [["它們產生", "短鏈脂肪酸，一些維生素（K、部分 B 族）"]] },
  fiber: { text: "膳食纖維：未經消化就到達結腸的植物碳水化合物，微生物在那裡發酵它。", facts: () => [["用於", "全穀物、豆類、水果、蔬菜"]] },
  scfa: { text: "短鏈脂肪酸：乙酸、丙酸與丁酸，由發酵膳食纖維產生。", facts: () => [['effects', "為結腸細胞供能；腸道屏障；免疫"]] },
  window: { text: `肝醣負荷：在超過 ${M.LOADING.event} min 的比賽之前，減輕訓練，每天 ${range(M.LOADING.g)} g/kg，持續 ${range(M.LOADING.hours)} h。`, facts: () => [[`${M.ATH} kg 的運動員`, `每天 ${M.LOAD_G} g 或更多`]] },
  normal: { text: "正常訓練飲食下的肌肝醣，每個訓練日略有下降（示意）。", facts: () => [['level', "1 × 正常值"]] },
  loaded: { text: "肝醣負荷時的肌肝醣（示意）。", facts: s => { const d = M.DAYS * smooth01(M.U(s, 'glycogen')); return [['day', f(d, 1)], ['diet', M.carbAt(d)], ['glycogen', `${f(M.glyAt(d), 2)} × 正常`]]; } },
  atp: { text: "ATP：腺嘌呤、核糖與三個磷酸基團。與末端磷酸基團相連的鍵斷開，釋放出能量。", facts: () => [["儲存的 ATP 能維持", `全力運動約 ${M.ATP_STORE_S} s`]] },
  pcr: { text: "磷酸肌酸一步就把磷酸基團交給 ADP：重建 ATP 最快的方式。", facts: () => [['lasts', `全力運動約 ${M.PCR_S[0]}–${M.PCR_S[1]} s`], ['restored', `${M.PCR_HALF} s 重建一半；${M.PCR_FULL} min 內幾乎全部重建`]] },
  energy: { text: "ATP 分解釋放的能量驅動肌球蛋白的動力衝程、鈣泵與鈉鉀泵。", facts: s => [['now', M.ATP_STEPS[M.atpStep(M.U(s, 'atp'))].say]] },
  glucose: { text: "糖酵解：一個含 6 個碳的葡萄糖分裂成兩個含 3 個碳的丙酮酸，氧氣不足時再變成兩個乳酸。", facts: s => [['now', M.GLY_STEPS[M.glyStep(M.U(s, 'glyco'))].say]] },
  gatp: { text: `糖酵解消耗 ${M.GLY.used} 個 ATP，生成 ${M.GLY.made} 個。`, facts: () => [["每個葡萄糖的淨產量", `${M.GLY.net} ATP`], ["每個肝醣單位的淨產量", `${M.GLY.fromGlycogen} ATP`]] },
  lactate: { text: "乳酸的形成使 NAD⁺ 再生，糖酵解得以繼續。積累的 H⁺ 使肌肉 pH 降低。", facts: () => [['dominant', "約 10 s 到 2 min 的高強度運動"]] },
  mito: { text: "粒線體：連接反應、克雷布斯循環與 β 氧化在基質中進行；電子傳遞鏈在嵴上。", facts: () => [['needs', 'oxygen']] },
  fuel: { text: "有氧系統的燃料：糖酵解產生的丙酮酸與三酸甘油酯產生的脂肪酸。", facts: () => [["每個葡萄糖的 ATP", M.AERO.glucose], ["每個棕櫚酸的 ATP", `about ${M.AERO.palmitate}`]] },
  oxygen: { text: "氧在鏈的末端接受電子，生成水；二氧化碳來自連接反應與克雷布斯循環。", facts: () => [['by-products', "CO₂ 與水"]] },
  atpout: { text: "有氧系統每個葡萄糖產生的 ATP 比單獨的糖酵解多得多，但速率較低。", facts: () => [["每個葡萄糖", `${M.AERO.glucose} 對 ${M.GLY.net} 個 ATP`]] },
  aerob: { text: "全力運動中有氧供能所佔的份額，依時長排列（近似值，Gastin 2001）。", facts: s => { const t = shareT(s); return [['effort', `${Math.round(t)} s`], ['aerobic', `${Math.round(M.aerobicPct(t))}%`]]; } },
  anaer: { text: "無氧所佔的份額：ATP–CP 系統與無氧糖酵解之和。", facts: s => { const t = shareT(s); return [['effort', `${Math.round(t)} s`], ['anaerobic', `${100 - Math.round(M.aerobicPct(t))}%`]]; } },
  cursor: { text: "拖動，瀏覽從衝刺到四分鐘的各種運動。", facts: () => [["各佔一半於", `約 ${Math.round(M.CROSS)} 秒`]] },
  stages: { text: "遞增負荷測試每一級結束時的血乳酸（假設的跑步者）。", facts: () => M.STAGES.map((v, i) => [`${v} km/h`, `${f(M.LAC[i], 1)} mmol/L`]).slice(0, 9) },
  lip: { text: "乳酸拐點：血乳酸開始急劇上升時的強度。", facts: () => [['here', `${M.LIP_V} km/h`], ["所用規則", `比基線高 ${M.LIP_RISE} mmol/L`]] },
  obla: { text: `血乳酸開始積累點：乳酸達到 ${M.OBLA} mmol/L 時的強度。`, facts: () => [['here', `約 ${f(M.OBLA_V, 1)} km/h`]] },
  need: { text: "工作所需的氧：開始跑步時階梯式升高，停止時又降回去。", facts: () => [['running', `${M.OX.steady} L/min`], ['rest', `${M.OX.rest} L/min`]] },
  vo2: { text: "攝氧量：開始時滯後，之後逐漸回落。", facts: s => { const t = epocT(s); return [['time', `${f(t, 1)} min`], ['uptake', `${f(M.vo2At(t), 2)} L/min`]]; } },
  deficit: { text: "氧虧：由 ATP–CP、糖酵解與肌紅蛋白中的氧來彌補。", facts: () => [['size', `${f(M.DEFICIT, 2)} L`]] },
  epoc: { text: "EPOC：恢復期中高於靜息水平的氧。先是快速成分，之後是慢速成分。", facts: () => [["所示總數", `${f(M.EPOC, 2)} L`], ['fast', `${f(M.EPOC_FAST, 2)} L`], ['slow', `${f(M.EPOC_SLOW, 2)} L`]] },
};
function smooth01(u) { return 0.999 * M.smooth(0.03, 0.85, u); }
function shareT(s) { return 10 + (M.SPAN - 10) * Math.sin(Math.PI * M.U(s, 'share')) ** 2; }
function epocT(s) { return M.OX.end * 0.999 * M.smooth(0.02, 0.86, M.U(s, 'epoc')); }
