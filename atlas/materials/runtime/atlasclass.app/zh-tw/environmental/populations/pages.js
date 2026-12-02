// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 1,000
const pct = x => `${Math.round(x * 100)}%`;
const G = M.GROW, O = M.OVER, N = M.NIGER;
const R = c => M.rni(c.cbr, c.cdr);
const country = name => M.COUNTRIES.find(c => c.name === name);
const US = country("美國"), JP = country("日本");
const GROW_N = M.GROW_EX.N;

export const PAGES = [
  {
    kicker: "第 3 章", title: "族群", sub: "族群如何成長、趨平、崩潰與改變",
    body: `
      <p class="lede">族群是生活在同一區域的同一物種的所有個體。它的大小因出生、死亡與遷入遷出而改變，而環境決定它能成長到多大。</p>
      <p>本章從策略談起：棲位狹窄或寬廣的物種、產生許多後代或少數後代的物種，以及由此而來的存活曲線。然後談到限制：環境容納量、超越與驟減，以及資源充足或稀少時的 J 形與 S 形成長曲線。</p>
      <p>後半部把同樣的概念應用到人類身上。圖中顯示三個模型年齡結構圖，每個年齡組一次上升一格：底部寬表示族群成長，底部窄表示族群縮減。最後幾頁測量生育力、出生率與死亡率、自然增加率與倍增時間，並追蹤一個國家走過人口轉型。</p>`,
    cam: { target: [ST.ages, -0.2, 0], az: 8, el: 10, dist: 44 }, lit: 'rapid', look: {}, scene: 'ages',
    fig: "三個族群，三種未來",
  },
  {
    kicker: '3.1', title: "廣適種與特化種", sub: "寬廣的棲位、狹窄的棲位，以及不斷變化的世界",
    body: `
      <p class="lede">物種的<b>棲位</b>是它的角色以及它所需要的條件：吃什麼、住在哪裡、能耐受的溫度。有些棲位寬廣，有些狹窄。</p>
      <p><b>特化種</b>的棲位狹窄。它們需要特定的食物或棲地，並且利用得很好。大貓熊幾乎只吃竹子；無尾熊吃尤加利葉。在穩定的環境中，特化種表現良好，因為在它最擅長的事上很少有競爭者。</p>
      <p><b>廣適種</b>的棲位寬廣。浣熊、老鼠、郊狼和蟑螂吃許多種食物，住在許多種棲地，包括城市。任何單一的損失都不會使它們挨餓。</p>
      <p><b>圖中內容。</b>兩個模型物種共用十種食物。特化種（紅色）的食物有 ${pct(Math.max(...M.DIET.spec))} 來自一種食物；廣適種的食物分散在全部十種上。然後一場大量死亡消滅了特化種所依賴的大部分食物（藍色方塊下降）。最糟時，特化種只能找到平常食物的 ${pct(M.FOOD_LOW.spec)}，牠的數量也隨之下降；廣適種仍然找得到 ${pct(M.FOOD_LOW.gen)}。</p>
      <p><b>誰比較好？</b>條件不變時對特化種有利；環境改變時，不論是乾旱、新疾病或人類砍伐森林，都對廣適種有利。這就是為什麼特化種更可能成為瀕危物種，而廣適種更可能成為成功的入侵種。</p>`,
    cam: { target: [ST.niche - 0.2, -0.6, 0], az: -6, el: 8, dist: 42 }, lit: 'spec', look: {}, scene: 'niche',
    fig: "一個特化種與一個廣適種",
  },
  {
    kicker: '3.2', title: "K 型選擇與 r 型選擇的物種", sub: "許多後代任其自生自滅，或少數後代悉心養育",
    body: `
      <p class="lede">物種的繁殖策略是一種取捨：用於繁殖的能量可以產生許多小後代，或少數大後代。</p>
      <p><b>r 型選擇物種</b>（r 代表成長率）產生許多小後代，早熟，很少或完全不提供親代照顧，所以大多數後代很小就死亡。許多只繁殖一次。它們的族群在受到干擾後成長很快，常常超越並崩潰。昆蟲、老鼠、雜草、牡蠣和許多魚類都是 r 型選擇。</p>
      <p><b>K 型選擇物種</b>（K 代表環境容納量）產生少數大後代，晚熟，一生中繁殖數次，並對親代照顧投入很多。它們的族群維持在環境容納量附近，當資源有限時是強勁的競爭者。大象、鯨、類人猿和人類都是 K 型選擇。</p>
      <p><b>圖中內容。</b>在一個模型季節中，r 型選擇的親代釋放 ${M.RK.r.young} 個後代並離開；大多數被吃掉或餓死，有 ${M.RK.r.live} 個存活。K 型選擇的親代把 ${M.RK.K.young} 個後代養在身邊，兩個都存活。</p>
      <p><b>干擾。</b>K 型選擇物種的族群從損失中恢復得很慢，所以 K 型選擇物種更容易受到棲地變化、過度狩獵與入侵種的威脅。r 型選擇物種很快反彈，許多入侵種是 r 型選擇。大多數物種介於這兩個極端之間。</p>
      <table class="data">
        <tr><th></th><th>r 型選擇</th><th>K 型選擇</th></tr>
        <tr><td>後代</td><td>多而小</td><td>少而大</td></tr>
        <tr><td>親代照顧</td><td>很少或沒有</td><td>很多</td></tr>
        <tr><td>成熟</td><td>早</td><td>晚</td></tr>
        <tr><td>族群</td><td>暴增與崩潰</td><td>維持在 K 附近</td></tr>
      </table>`,
    cam: { target: [ST.rk, 0.2, 0], az: 0, el: 34, dist: 40 }, lit: 'ryoung', look: {}, scene: 'rk',
    fig: "一個繁殖季，兩種策略",
  },
  {
    kicker: '3.3', title: "存活曲線", sub: "同生群中有多少個體在每個年齡仍然存活",
    body: `
      <p class="lede"><b>存活曲線</b>追蹤一個同生群（同時出生的一群個體），並畫出在每個年齡還有多少存活。存活數以對數標度畫出，所以相等的下降步長代表損失的比例相等。</p>
      <p>每條模型曲線從出生 ${k(M.SURV.born)} 開始，到最大壽命時剩下 1。</p>
      <p><b>第 I 型</b>（藍色）：大多數存活到老年，然後在短時間內死亡。死亡來得晚，如人類和大象，這些物種的後代少而親代照顧多。</p>
      <p><b>第 II 型</b>（黑色）：在每個年齡死亡的比例固定，所以在對數標度上是一條直線。許多鳴禽和一些蜥蜴接近這種類型。</p>
      <p><b>第 III 型</b>（紅色）：大多數在很小時就死亡，而少數能活到成年的則活得很久。牡蠣、海龜和大多數魚類釋放大量的卵或幼體而不加照顧。</p>
      <p>在壽命的 10% 時，第 I 型同生群有 ${M.HALF[0]} 還活著，第 II 型有 ${M.HALF[1]}，第 III 型只有 ${M.HALF[2]}。</p>
      <p><b>連結這些概念。</b>K 型選擇物種傾向有第 I 型曲線，r 型選擇物種傾向有第 III 型曲線。實際的曲線隨條件改變：隨著醫療、衛生與營養改善，人類的存活曲線朝第 I 型移動。</p>`,
    cam: { target: [ST.surv + 0.2, -0.4, 0], az: -4, el: 6, dist: 34 }, lit: 'three', look: {}, scene: 'surv',
    fig: "存活曲線",
  },
  {
    kicker: '3.4', title: "環境容納量", sub: "超越、資源耗竭與驟減",
    body: `
      <p class="lede">環境的<b>環境容納量</b>（<i>K</i>）是它所能維持的某物種最大族群，由食物、水、空間和其他資源決定。</p>
      <p>當族群成長超過 <i>K</i> 時，就處於<b>超越</b>狀態。它使用資源的速度快於資源更新的速度，使環境退化：食物被過度啃食、水被汙染、土壤被侵蝕。</p>
      <p>超越的一個主要結果是<b>驟減</b>：族群急劇而往往嚴重地下降，因為資源缺乏而帶來饑荒、疾病或衝突。</p>
      <p><b>圖中內容。</b>一個模型族群從 ${O.N0} 開始，<i>K</i> = ${k(O.K)}。它的出生對擁擠的反應晚了幾年，所以它繼續成長超過 <i>K</i>，在第 ${Math.round(M.PEAK.t)} 年達到約 ${k(Math.round(M.PEAK.N / 10) * 10)}。它的食物存量（藍色）被啃食到未受干擾時的 ${pct(M.FOOD_MIN)}。接著它驟減到第 ${Math.round(M.TROUGH.t)} 年約 ${Math.round(M.TROUGH.N / 10) * 10}，並圍繞 <i>K</i> 以越來越小的週期擺動，同時食物長回來。</p>
      <p><b>真實案例。</b>${M.MATTHEW[0][0]} 年，${M.MATTHEW[0][1]} 隻馴鹿被放到沒有狼的阿拉斯加聖馬太島上。${M.MATTHEW[1][0]} 年牠們約有 ${k(M.MATTHEW[1][1])} 隻，${M.MATTHEW[2][0]} 年約有 ${k(M.MATTHEW[2][1])} 隻，那時牠們已把牠們冬季賴以為生的地衣過度啃食。1963–64 年的嚴冬之後，${M.MATTHEW[3][0]} 年只剩 ${M.MATTHEW[3][1]} 隻。地衣消失後，這座島所能支持的馴鹿比以前少得多。</p>`,
    cam: { target: [ST.over + 0.2, -0.3, 0], az: -4, el: 6, dist: 34 }, lit: 'overN', look: {}, scene: 'over',
    fig: "超越與驟減",
  },
  {
    kicker: '3.5', title: "族群成長與資源可得性", sub: "J 形曲線、S 形曲線與密度制約",
    body: `
      <p class="lede">族群成長受環境因素限制，尤其是可用的資源與空間。在每一種尺度上，資源都是有限的。</p>
      <p><b>指數成長。</b>資源充足時，每個個體以相同的速率增加後代，所以數量越多，族群成長越快。對時間作圖，族群形成<b>J 形曲線</b>。沒有任何真實的族群能長期維持這種成長。</p>
      <p><b>邏輯斯諦成長。</b>隨著族群成長，每個個體分到的食物、水和空間越來越少。出生減少、死亡增加，成長減緩，直到族群在環境容納量趨於平穩。對時間作圖，形成<b>S 形曲線</b>：</p>
      <div class="eq">${tex(String.raw`\frac{\Delta N}{\Delta t} = rN\left(1 - \frac{N}{K}\right)`)}</div>
      <p>其中 <i>r</i> 是沒有擁擠時的每個體成長率。圖中 <i>r</i> = 每年 ${G.r}，<i>K</i> = ${G.K}。在 <i>N</i> = ${GROW_N} 時，族群每年增加 ${G.r} × ${GROW_N} × (1 − ${GROW_N}/${G.K}) = ${M.GROW_EX.rate.toFixed(0)} 個個體。右邊的圖顯示每個個體的成長從 ${G.r} 呈直線下降，到 <i>K</i> 時為零。</p>
      <p><b>密度相依因子</b>在族群變擁擠時作用更強：對食物、水和領域的競爭、疾病擴散、捕食者。<b>密度非相依因子</b>不論密度都會打擊族群：風暴、火災、熱浪、乾旱、洪水。</p>
      <p><b>縮減的資源基礎。</b>當資源縮減時，它們往往被分配得更不平均，結果是死亡增加、出生減少，或兩者皆有。</p>`,
    cam: { target: [ST.grow - 0.4, -0.4, 0], az: -4, el: 6, dist: 44 }, lit: 'scurve', look: {}, scene: 'grow',
    fig: "J 形曲線與 S 形曲線",
  },
  {
    kicker: '3.6', title: "年齡結構圖", sub: "族群過去的出生，與它的未來",
    body: `
      <p class="lede"><b>年齡結構圖</b>（人口金字塔）顯示每個年齡組有多少人，男性在左，女性在右。它的形狀告訴你族群是在成長、穩定還是縮減。</p>
      <p><b>快速成長</b>（底部寬的金字塔）：每一組新的兒童都比上一組大。撒哈拉以南非洲和南亞的許多國家有這種形狀。</p>
      <p><b>緩慢成長或穩定</b>（兩側筆直）：每一組兒童與上一組大致一樣大；兩側只在老年時才變窄。</p>
      <p><b>衰減</b>（底部比中間窄）：出生的兒童比過去少。日本和義大利有這種形狀。</p>
      <p><b>圖中內容。</b>三個存活率相同但出生數不同的模型族群。長條每循環一次上升一個 5 歲的年齡帶：紅色帶是最新的兒童，藍色帶是 15–44 歲，也就是將生下下一代的人。在快速成長的模型中，${pct(M.YOUNG[0])} 的人在 15 歲以下，${pct(M.OLD[0])} 在 65 歲或以上；在衰減的模型中，分別是 ${pct(M.YOUNG[2])} 和 ${pct(M.OLD[2])}。</p>
      <p><b>動能。</b>寬的底部意味著有一大群人即將到達生育年齡，所以即使每位女性生的孩子變少，快速成長的族群仍會繼續成長數十年。窄的底部意味著勞動力縮減，卻要扶養越來越多的老年人。</p>`,
    cam: { target: [ST.ages, -0.2, 0], az: 0, el: 6, dist: 44 }, lit: 'rapid', look: {}, scene: 'ages',
    fig: "三個年齡結構圖",
  },
  {
    kicker: '3.7', title: "總生育率", sub: "每位女性的平均子女數",
    body: `
      <p class="lede"><b>總生育率</b>（TFR）是在目前的出生率下，一個族群中的女性一生平均會生的子女數。</p>
      <p><b>替換水準生育率</b>是每一代恰好取代自己的 TFR。在兒童死亡率低的地方約為 ${M.REPLACE}：兩個孩子取代父母，再加上一點，因為有些孩子在有自己的孩子之前就死去，而且男嬰出生數略多於女嬰。在兒童死亡率高的地方則更高。</p>
      <p><b>圖中內容。</b>每個點是一位女性，每一列是一個世代，從 ${M.TFR.start} 位女性開始。在 TFR ${M.REPLACE} 時，每一代的大小相同。在 TFR ${M.TFR.cases[0].tfr} 時，兩代內縮小到 ${Math.round(M.women(M.TFR.cases[0].tfr, 2))}；在 TFR ${M.TFR.cases[2].tfr} 時，增加到 ${Math.round(M.women(M.TFR.cases[2].tfr, 2))}。</p>
      <table class="data">
        <tr><th>國家</th><th>TFR</th><th>來源</th></tr>
        ${M.TFR_REAL.map(([c, t, s]) => `<tr><td>${c}</td><td>${t}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p><b>降低 TFR 的因素：</b>女性接受教育的機會、家庭計畫與避孕、初次懷孕年齡較晚、女性在家庭以外工作，以及政府政策（中國的獨生子女政策，1980–2015）。<b>提高它的因素：</b>兒童在農場工作或在父母年老時照顧他們、文化或宗教規範，以及高嬰兒死亡率。</p>
      <p><b>嬰兒死亡率</b>是每 1,000 名活產嬰兒中，在一歲生日前死亡的嬰兒數。死亡率高的地方，家庭傾向於生更多孩子；隨著它下降，TFR 通常也跟著下降。</p>`,
    cam: { target: [ST.tfr - 0.9, -0.8, 0], az: 0, el: 8, dist: 42 }, lit: 'tfr_high', look: {}, scene: 'tfr',
    fig: "三種生育率下的世代",
  },
  {
    kicker: '3.8', title: "人類族群動態", sub: "出生率與死亡率、自然增加率與倍增時間",
    body: `
      <p class="lede">人類族群的成長與衰減由四個比率決定：出生、死亡、移入與移出。出生率與死亡率取決於教育、家庭計畫、醫療和營養的取得。</p>
      <p><b>粗出生率</b>（CBR）和<b>粗死亡率</b>（CDR）是每年每 1,000 人中的出生數與死亡數。<b>自然增加率</b>（RNI）用其中一個減去另一個，以百分比表示：</p>
      <div class="eq">${tex(String.raw`\text{RNI}\ (\%) = \frac{\text{CBR} - \text{CDR}}{10}`)}</div>
      <p>整體成長率還要計入遷移：（出生 + 移入者）− （死亡 + 移出者），再除以人口。</p>
      <p><b>倍增時間。</b>以穩定百分比成長的族群，大約在 70 除以該百分比的時間內倍增，這就是 <b>70 法則</b>：</p>
      <div class="eq">${tex(String.raw`t_{\text{double}} \approx \frac{70}{\text{annual growth rate (\%)}}`)}</div>
      <table class="data">
        <tr><th>2023</th><th>CBR</th><th>CDR</th><th>RNI</th><th>倍增時間</th></tr>
        ${M.COUNTRIES.map(c => `<tr><td>${c.name}</td><td>${c.cbr.toFixed(1)}</td><td>${c.cdr.toFixed(1)}</td><td>${F(R(c), 2)}%</td><td>${R(c) > 0 ? `${k(Math.round(M.double70(R(c))))} yr` : 'shrinking'}</td></tr>`).join('')}
      </table>
      <p><b>範例。</b>尼日：(${N.cbr} − ${N.cdr}) / 10 = ${M.NIGER_RNI}%，70 / ${M.NIGER_RNI} ≈ ${Math.round(M.NIGER_DBL)} 年。圖以這個速率填滿一個族群：出生（紅色）遠多於死亡，並在 ${Math.round(3 * M.NIGER_DBL)} 年內倍增三次。美國的 RNI 只有 ${F(R(US), 2)}%；它的人口成長得比這更快，是因為移民。日本的是 ${F(R(JP), 2)}%：死亡多於出生，所以在沒有遷移的情況下會縮減。</p>
      <p><b>限制。</b>人類族群成長受<b>密度非相依因子</b>（大型風暴、火災、熱浪、乾旱）與<b>密度相依因子</b>（取得乾淨的水和空氣、食物、疾病傳播、領域）影響。馬爾薩斯在 1798 年主張，人口將增長得超過其糧食供應。世界人口在 2022 年超過 8 十億，而地球能支持多少人，取決於每個人用掉多少。</p>`,
    cam: { target: [ST.rni - 0.2, -0.2, 0], az: 4, el: 8, dist: 40 }, lit: 'dcurve', look: {}, scene: 'rni',
    fig: "出生、死亡與倍增時間",
  },
  {
    kicker: '3.9', title: "人口轉型", sub: "死亡率先下降，出生率隨後",
    body: `
      <p class="lede"><b>人口轉型模型</b>描述國家在經濟發展過程中，出生率與死亡率如何改變，共分四個階段。</p>
      <p><b>第 1 階段，前工業期。</b>出生率與死亡率都很高（模型中分別約為每 1,000 人 ${Math.round(M.cbr(0))} 和 ${Math.round(M.cdr(0))}）。疾病、饑荒和衛生不良使死亡居高不下；人口成長緩慢。</p>
      <p><b>第 2 階段，過渡期。</b>更好的糧食供應、乾淨的水、衛生設施與醫藥使死亡率下降，但出生率仍維持高檔。兩者之間的差距（紅色）在此最大，約為每 1,000 人 ${Math.round(M.GAP_MAX.gap)}，即每年 ${F(M.GAP_MAX.gap / 10, 1)}% 的成長率，人口成長最快。</p>
      <p><b>第 3 階段，工業期。</b>出生率下降：人們遷入城市，孩子上學而不是工作，女性獲得教育和工作，避孕普及。成長減緩。</p>
      <p><b>第 4 階段，後工業期。</b>出生率與死亡率都低（分別約為每 1,000 人 ${Math.round(M.cbr(4))} 和 ${Math.round(M.cdr(4))}）。人口穩定或緩慢下降，許多人年老。有些國家，如日本，出生率低於死亡率。</p>
      <p>人口（藍色）在第 2、3 階段陡然上升；模型國家最終比開始時大約 ${Math.round(M.dtmPop(4))} 倍。開發中國家大多處於第 2、3 階段，往往比處於第 4 階段的已開發國家成長更快。</p>`,
    cam: { target: [ST.dtm + 0.2, -0.1, 0], az: -4, el: 6, dist: 34 }, lit: 'gap', look: {}, scene: 'dtm',
    fig: "人口轉型",
  },
];

const tfrCase = key => M.TFR.cases.find(c => c.key === key);
const gens = tfr => Array.from({ length: M.TFR.gens }, (_, n) => Math.round(M.women(tfr, n))).join(' → ');
const pyr = key => M.AGES.pops.findIndex(p => p.key === key);
export const PLATES = {
  spec: { text: "特化種的食物：大部分來自一種食物類型。它善於利用這種食物，沒有它就束手無策。", facts: s => [["最主要食物的佔比", pct(Math.max(...M.DIET.spec))], ["目前能找到的平常食物", pct(M.food('spec', M.dieOff(s.c)))]] },
  gen: { text: "廣適種的食物：分散在許多食物上，所以失去一種損失不大。", facts: s => [["最主要食物的佔比", pct(Math.max(...M.DIET.gen))], ["目前能找到的平常食物", pct(M.food('gen', M.dieOff(s.c)))]] },
  food: { text: "十種食物。一場大量死亡打擊特化種所依賴的食物，然後它們又長回來。", facts: s => [['die-off', pct(M.dieOff(s.c))]] },
  specpop: { text: "特化種，數量為其食物所能支持的最大值。", facts: s => [['animals', `${Math.round(M.NICHE.full * M.food('spec', M.dieOff(s.c)))}`]] },
  genpop: { text: "廣適種，數量為其食物所能支持的最大值。", facts: s => [['animals', `${Math.round(M.NICHE.full * M.food('gen', M.dieOff(s.c)))}`]] },
  rpar: { text: "r 型選擇的親代：早熟，產生許多小後代並離開。", facts: () => [["每季的後代數", `${M.RK.r.young}`]] },
  kpar: { text: "K 型選擇的親代：晚熟，產生少數大後代並養育牠們。", facts: () => [["每季的後代數", `${M.RK.K.young}`]] },
  ryoung: { text: "許多小後代而沒有照顧：大多數被吃掉或餓死。", facts: s => [["目前存活", `${M.rAlive(s.c)} of ${M.RK.r.young}`], ["熬過這一季", `${M.RK.r.live}`]] },
  kyoung: { text: "少數大後代，被餵養並被守護：大多數存活。", facts: () => [["熬過這一季", `${M.RK.K.live} of ${M.RK.K.young}`]] },
  ...Object.fromEntries(M.SURV.types.map((T, i) => [T.key, { text: `${T.name}：${["大多數活到老年，晚年才死亡", "在每個年齡死亡的比例固定", "大多數在年幼時死亡；少數倖存者活得很久"][i]}。例如：${T.eg}。`, facts: s => { const a = M.survAge(s.c); return [['age', `壽命的 ${Math.round(a)}%`], ['alive', `${k(Math.round(M.survivors(T.k, a)))} of ${k(M.SURV.born)}`]]; } }])),
  overK: { text: "環境容納量：棲地所能維持的最大族群。", facts: () => [['K', k(O.K)]] },
  overN: { text: "族群超越 K，因為它的出生對擁擠的反應較晚，接著隨著食物耗盡而驟減。", facts: s => { const t = M.overT(s.c); return [['year', F(t, 1)], ['N', k(Math.round(M.overN(t)))], ['peak', `第 ${F(M.PEAK.t, 1)} 年 ${k(Math.round(M.PEAK.N))}`]]; } },
  overF: { text: "食物存量，以未受干擾時的比例表示。高於 K 的族群吃掉食物的速度快於它再生的速度：環境退化。", facts: s => [["食物存量", pct(M.overF(M.overT(s.c)))], ['lowest', pct(M.FOOD_MIN)]] },
  jcurve: { text: `從 ${G.N0} 開始、r = 每年 ${G.r} 的指數成長：資源無限的族群的 J 形曲線。`, facts: () => [] },
  growK: { text: `環境容納量，K = ${G.K}。`, facts: () => [['K', `${G.K}`]] },
  scurve: { text: "邏輯斯諦成長：資源充足時近乎指數成長，資源短缺時減緩，在 K 趨於平穩。", facts: s => { const t = M.growT(s.c); return [['year', F(t, 1)], ['N', `${Math.round(M.sN(t))}`]]; } },
  srate: { text: "隨著族群變擁擠，每個個體的成長下降：密度制約。", facts: s => { const n = M.sN(M.growT(s.c)); return [['N', `${Math.round(n)}`], ["每個體成長率", `每年 ${F(M.perCap(n), 3)}`]]; } },
  ...Object.fromEntries(M.AGES.pops.map((p, i) => [p.key, { text: `${p.name}:${["每一批新生兒童都比上一批多", "每一批新生兒童的人數都差不多", "每一批新生兒童都比上一批少"][i]}。紅色:最新的孩子;藍色:15–44 歲。`, facts: () => [["15 歲以下", pct(M.YOUNG[pyr(p.key)])], ["65 歲以上", pct(M.OLD[pyr(p.key)])]] }])),
  ...Object.fromEntries(['low', 'rep', 'high'].map(key => [`tfr_${key}`, { text: `總生育率 ${tfrCase(key).tfr}。每個點代表一位女性;每一列代表一個世代。`, facts: () => [["每個世代的女性", gens(tfrCase(key).tfr)]] }])),
  tank: { text: "把人口看作存量:出生流入,死亡流出。水位以自然增加率上升。", facts: s => [['population', `${F(M.dblN(M.dblT(s.c)), 2)} × 起始值`]] },
  births: { text: `按尼日 2023 年的粗出生率計算的出生數,每年每 1,000 人 ${N.cbr}。`, facts: () => [['CBR', `每 1,000 人 ${N.cbr}`]] },
  deaths: { text: `按尼日 2023 年的粗死亡率計算的死亡數,每年每 1,000 人 ${N.cdr}。`, facts: () => [['CDR', `每 1,000 人 ${N.cdr}`]] },
  dcurve: { text: `每年 ${M.NIGER_RNI}% 的成長,使人口大約每 ${Math.round(M.NIGER_DBL)} 年加倍:×2、×4、×8。`, facts: s => { const t = M.dblT(s.c); return [['year', F(t, 1)], ['population', `${F(M.dblN(t), 2)} × 起始值`]]; } },
  cbr: { text: "粗出生率:居高不下,直到人們遷入城市、讓孩子接受教育並使用家庭計畫。", facts: s => [['now', `每 1,000 人 ${F(M.cbr(M.dtmX(s.c)), 1)}`]] },
  cdr: { text: "粗死亡率:最先下降,因為有了更好的食物、乾淨的水、衛生設施與醫藥。", facts: s => [['now', `每 1,000 人 ${F(M.cdr(M.dtmX(s.c)), 1)}`]] },
  gap: { text: "出生率減死亡率:自然增加率。在第 2 階段最大。", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1}`], ['RNI', `${F(M.rni(M.cbr(x), M.cdr(x)), 2)}%`]]; } },
  dpop: { text: "人口,以其自身的尺度表示:差距大時成長最快。", facts: s => [['population', `${F(M.dtmPop(M.dtmX(s.c)), 1)} × 起始值`]] },
};
