// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const f1 = v => v.toFixed(1), f2 = v => v.toFixed(2), f3 = v => v.toFixed(3), pc = v => `${Math.round(v * 100)}%`, n0 = v => Math.round(v).toLocaleString('en-US');
const K = M.KNN, R = M.REG, F = M.FIT, C = M.CLU, RL = M.RL, H = M.HW, Bi = M.BIAS, Co = M.COST;
const pt = p => `(${f1(p[0])}, ${f1(p[1])})`;

export const PAGES = [
  {
    kicker: "第 11 章 · IB Computer Science", title: "機器學習", sub: "從例子中學習的程式",
    body: `
      <p class="lede">機器學習模型並沒有被告知規則。它看到的是一些例子，然後找到一條足夠貼合這些例子的規則，用來處理它從沒見過的例子。</p>
      <p>圖中量了 ${M.ALL.length} 個假想水果：寬度與高度以公米為單位，蘋果為紅色，梨為藍色。一條線起初只是猜測，然後不斷轉動，直到把兩類分開。這條線就是模型；新水果落在哪一側，就被分到哪一類。</p>
      <p>本章對應 IB 資訊科學 A4.1，機器學習基礎（學習的種類、模型如何訓練與測試，以及它需要的硬體），與 A4.4，機器學習的倫理。接下來的 HL 章節會把這些演算法拆開來講。</p>`,
    cam: { target: [ST.title, 0.2, 0], az: -8, el: 6, dist: 28 }, lit: 'tbound', look: {}, scene: 'title',
    fig: "從例子中學到的邊界",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "規則，還是例子？", sub: "什麼是機器學習",
    body: `
      <p class="lede"><b>機器學習</b>（ML）是人工智慧的一個分支，程式透過經驗在某項任務上不斷進步：它從資料中建立<b>模型</b>，而不是遵循程式設計師寫好的規則。</p>
      <p>圖中最上面一列是傳統程式。人寫下規則，比如“高度 &gt; ${M.RULE.h} cm → 梨”，程式把它應用到資料上得出答案。最下面一列把流向反過來：資料<i>以及</i>它對應的答案一起送入學習演算法，出來的就是規則，也就是模型。</p>
      <p>當規則太複雜或變化太快、無法手工寫出時，機器學習就很合適：識別人臉或語音、過濾垃圾郵件、推薦影片、發現詐騙、翻譯文字。當規則已知且必須精確（計算稅款）、資料稀少，或者每個決定都必須完全說清緣由時，它就不合適。</p>
      <p>模型學到的是<b>模式</b>，而不是理解。它的好壞取決於它學習時用的資料，遇到與例子不同的情況時，它可能信心十足地出錯。</p>`,
    cam: { target: [ST.rules, 0.0, 0], az: -8, el: 6, dist: 33 }, lit: 'learning', look: {}, scene: 'rules',
    fig: "獲得規則的兩種方式",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "特徵與標籤", sub: "把事物變成數字",
    body: `
      <p class="lede">每個樣本由<b>特徵</b>（也叫屬性或輸入）來描述：即模型可以使用的可測量性質。這裡有兩個，寬度與高度，所以每個水果都是二維<b>特徵空間</b>中的一個點。</p>
      <p><b>標籤</b>（目標、輸出）是要學會的答案：蘋果或梨。樣本利有標籤的資料集叫作<b>有標籤</b>資料。</p>
      <p>圖中取表格的 ${M.SHOW.length} 列，把每一列畫成一個點，依標籤著色。規律已經顯現：蘋果更寬更矮，梨更窄更高。</p>
      <p>選擇特徵與選擇演算法一樣重要。顏色有助於區分蘋果與梨；水果被摘下的那一天則沒有幫助。真實的系統有多得多的特徵：一張 100 × 100 像素的彩色圖像有 100 × 100 × 3 = ${n0(100 * 100 * 3)} 個特徵，每個顏色值一個。</p>`,
    cam: { target: [ST.features - 0.7, 0.3, 0], az: -8, el: 6, dist: 34 }, lit: 'fpoints', look: {}, scene: 'features',
    fig: "列變成點",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "訓練與測試", sub: "絕不要讓模型批改自己的作業",
    body: `
      <p class="lede">資料要被拆分。<b>訓練集</b>用來建立模型；<b>測試集</b>先留著，只在最後用一次，用來衡量模型在從未見過的資料上表現如何。</p>
      <p>圖中留 ${M.SPLIT.train} 個水果用於訓練，把 ${M.SPLIT.test}（${pc(M.SPLIT.share)}）放到一邊用於測試；訓練集佔 70–80% 的拆分很常見。模型，即平均蘋果與平均梨正中間的那條線，只由訓練集建立。</p>
      <p>在訓練集上，它 ${M.TRAIN.length} 次裡對了 ${M.TRAIN_OK} 次。在測試集上，${M.TEST.length} 個裡對了 ${M.TEST_OK} 個，即 ${pc(M.TEST_OK / M.TEST.length)}：${pt(M.TEST[M.TEST_WRONG[0]])} ${M.LABEL[M.TEST[M.TEST_WRONG[0]][2]]} 落在了錯誤的一側。測試得分才是誠實的，是對它實際使用時表現的估計。</p>
      <p>用訓練資料去測試會高估模型：它可能只是記住了那些樣本。許多項目還會另留第三份<b>驗證集</b>，用來調整設定（比如下一頁的 <i>k</i>），而不動用測試集。</p>`,
    cam: { target: [ST.split + 0.8, 0.3, 0], az: -8, el: 6, dist: 30 }, lit: 'stest', look: {}, scene: 'split',
    fig: "留出的測試集",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "監督學習：分類", sub: "k 近鄰",
    body: `
      <p class="lede">在<b>監督學習</b>中，模型從帶標籤的例子中學習。當標籤是類別（蘋果或梨，是不是垃圾郵件）時，這類任務叫<b>分類</b>。</p>
      <p>一種簡單的分類器是 <b>k 近鄰</b>（k-NN）。要給一個新樣本分類，就在特徵空間中找出離它最近的 <i>k</i> 個訓練樣本，然後投票。圖中的新水果是 ${K.q[0]} × ${K.q[1]} cm。用畢股定理（√（Δ寬度² + Δ高度²））算出它到最近鄰居的距離：</p>
      <table class="data"><tr><th>鄰居</th><th>大小</th><th>標籤</th><th>距離</th></tr>${K.d.slice(0, 5).map((n, j) => `<tr><td>${j + 1}</td><td>${pt(M.TRAIN[n.i])}</td><td>${M.LABEL[n.c]}</td><td>${f2(n.d)}</td></tr>`).join('')}</table>
      <p>當 <i>k</i> = ${K.k} 時，投票結果是 ${K.vote.v[0]} 個蘋果對 ${K.vote.v[1]} 個梨：<b>${M.LABEL[K.vote.win]}</b>。答案取決於 <i>k</i>:<i>k</i> = 1 時是 ${M.LABEL[K.v1.win]}，<i>k</i> = 5 時是 ${M.LABEL[K.v5.win]}（${K.v5.v[0]} 比 ${K.v5.v[1]}）。<i>k</i> 取奇數可以避免兩類得票相同；選好它是建立模型的一部分。</p>
      <p>k-NN 在訓練時什麼都不做，只是把資料存起來，所有的工作都在被詢問時才做：每次預測都要計算到每個訓練樣本的距離。</p>`,
    cam: { target: [ST.knn, 0.3, 0], az: -8, el: 6, dist: 28 }, lit: 'kneigh', look: {}, scene: 'knn',
    fig: "三個鄰居投票",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "監督學習：預測一個數", sub: "線性迴歸",
    body: `
      <p class="lede">當標籤是一個數（價格、溫度、分數）時，這類任務叫<b>迴歸</b>。最簡單的模型是一條直線，<i>ŷ</i> = <i>a</i> + <i>bx</i>。</p>
      <p>圖中有 ${R.x.length} 個假想的學生：學習時數與測試分數。直線一開始是平的，然後轉到某個斜率，使總平方誤差，即每個點與直線之間垂直距離（殘差）的平方和，儘可能小。這就是<b>最小二乘法</b>：</p>
      <p><i>b</i> = Σ(<i>x</i> − <i>x̄</i>)(<i>y</i> − <i>ȳ</i>) ÷ Σ(<i>x</i> − <i>x̄</i>)² = ${f3(R.b)},<i>a</i> = <i>ȳ</i> − <i>b</i><i>x̄</i> = ${f2(R.my)} − ${f3(R.b)} × ${f3(R.mx)} = ${f2(R.a)}。</p>
      <p>所以分數 ≈ ${f1(R.a)} + ${f2(R.b)} × 時數：每多學一小時，分數大約多 ${f1(R.b)} 分。平方誤差從平直線的 ${f1(M.sseOf(0))} 降到 ${f1(R.sse)}。對於學習 ${R.at} 小時的學生，模型預測 ${f1(R.pred)}。</p>
      <p>相關係數是 <i>r</i> = ${f3(R.r)}，所以 <i>r</i>² = ${f3(R.r2)}：分數變化中有 ${pc(R.r2)} 與學習時數有關。在資料範圍之外很遠的地方做預測（20 小時得出 ${f1(R.f(20))}，超過 100）是<b>外推</b>，不可輕信。</p>`,
    cam: { target: [ST.regress, 0.0, 0], az: -8, el: 6, dist: 29 }, lit: 'rline', look: {}, scene: 'regress',
    fig: "一條最佳擬合線",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "欠擬合與過擬合", sub: "太簡單、太靈活、剛剛好",
    body: `
      <p class="lede">模型應當抓住資料中的規律，而不是其中的噪聲。圖中用三種靈活程度的曲線擬合同樣的 ${F.train.length} 個訓練點（藍色），然後在它從沒見過的 ${F.test.length} 個測試點（圓圈）上檢驗每一條。</p>
      <table class="data"><tr><th>模型</th><th>訓練誤差</th><th>測試誤差</th><th></th></tr>${F.models.map((m, k) => `<tr><td>${m.d} 次</td><td>${f3(m.train)}</td><td>${f3(m.test)}</td><td>${F.names[k]}</td></tr>`).join('')}</table>
      <p>（誤差指均方誤差。）直線是<b>欠擬合</b>：對這條曲線來說太簡單，所以在兩個集合上都很差。${F.degs[2]} 次多項式穿過每一個訓練點，訓練誤差為 ${f3(F.models[2].train)}，但在點與點之間劇烈擺動：它把噪聲記下來了，它的測試誤差是 3 次曲線的 ${f1(F.models[2].test / F.models[1].test)} 倍。這就是<b>過擬合</b>。</p>
      <p>過擬合的特徵是訓練誤差遠低於測試誤差。補救辦法：更多的訓練資料、更簡單的模型或更少的特徵、提前停止訓練，或者正則化（對複雜度加以懲罰）。欠擬合則反過來解決：更多的特徵，或更靈活的模型。</p>`,
    cam: { target: [ST.fit, 0.1, 0], az: -8, el: 6, dist: 30 }, lit: 'fcurve', look: {}, scene: 'fit',
    fig: "對同一批點的三種擬合",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "無監督學習", sub: "沒有答案也能發現結構",
    body: `
      <p class="lede">在<b>無監督學習</b>中，資料沒有標籤。模型自己去尋找結構：相似樣本的分組（<b>聚類</b>）、一起出現的項目（<b>關聯</b>，如“買了這個的顧客也買那個”），或者不尋常的樣本（<b>異常檢測</b>）。</p>
      <p>圖中取 ${M.TRAIN.length} 個訓練水果，把標籤藏起來，執行 <i>k</i> = 2 的 <b>k 均值聚類</b>。它找到兩個簇，分別有 ${C.size[0]} 個與 ${C.size[1]} 個，中心在 ${pt(C.c[0])} 與 ${pt(C.c[1])}。它們與隱藏的標籤在 ${M.TRAIN.length} 個水果中有 ${C.agree} 個一致：演算法在沒被告知蘋果與梨存在的情況下，重新發現了它們。</p>
      <p>不過它不能給它們命名。“簇 1”只是一個分組；由人來判斷它代表“蘋果”。而且在真實資料中，分組很少這麼乾淨：顧客、文件或基因可能形成沒人預料到的簇，而這正是意義所在。</p>
      <p>無標籤資料便宜又充足；打標籤既慢又貴。許多系統兩者兼用：<b>半監督</b>學習用少量有標籤的樣本與大量無標籤的樣本來訓練。</p>`,
    cam: { target: [ST.cluster, 0.3, 0], az: -8, el: 6, dist: 28 }, lit: 'cpoints', look: {}, scene: 'cluster',
    fig: "沒有標籤也能找出的分組",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "強化學習、深度學習與遷移學習", sub: "邊做邊學，分層而學，重複利用",
    body: `
      <p class="lede">在<b>強化學習</b>（RL）中，<b>智慧體</b>在<b>環境</b>中行動。每次行動後，它得到新的<b>狀態</b>與<b>獎勵</b>，並學習一個<b>策略</b>，即在每個狀態下採取什麼行動，使它長期的總獎勵最大。</p>
      <p>圖中的智慧體走過一條有 ${RL.cells} 個狀態的走廊；只有終點有獎勵，為 +${RL.reward}。每走一步，它就更新對剛離開的那個狀態的價值估計：<i>V</i> ← 獎勵 + ${RL.gamma} × <i>V</i>（下一個狀態），其中 ${RL.gamma} 是<b>折扣因子</b>（晚一步得到的獎勵只值原來的 ${pc(RL.gamma)}）。每個回合，價值向後多擴散一個狀態：經過 ${RL.episodes} 個回合後，價值為 ${RL.final.slice(0, -1).map(f2).join(', ')}。順著上升的價值走，就是策略。</p>
      <p>強化學習用來訓練下棋打游戲的程式、機器人與推薦系統。它的核心矛盾是<b>探索與利用</b>：是嘗試新行動以多學一點，還是用已經管用的辦法。</p>
      <p><b>深度學習</b>使用有很多層的神經網路，它們從原始資料（像素、聲音取樣）中自己學出特徵，而不是由人手工挑選；它需要大資料集與大量計算。<b>遷移學習</b>從一個已經在大型通用任務上訓練好的模型出發，在一個小的專門任務上微調它，例如把用數百萬張照片訓練的網路，用幾千張照片調整後去識別皮膚病。</p>`,
    cam: { target: [ST.rl, 0.8, 0], az: -8, el: 8, dist: 26 }, lit: 'rlvalues', look: {}, scene: 'rl',
    fig: "價值從獎勵向回傳播",
  },
  {
    kicker: "A4.1 · IB Computer Science", title: "機器學習的硬體", sub: "同時進行許多小型計算",
    body: `
      <p class="lede">訓練模型主要是對大陣列的數做算術：把矩陣相乘，要做幾百萬甚至幾十億次。這項工作可以拆成許多相互獨立的部分，所以適合一次做很多件事的硬體。</p>
      <p>圖中算出一個 ${H.n} × ${H.n} 的輸出，共 ${H.cells} 個值，每個值要做 ${H.n} 次乘加（總共 ${H.ops} 次）。一個有 ${H.cpu} 個核心的 CPU 每步算 ${H.cpu} 個值，需要 ${H.cpuSteps} 步；一個有 ${H.gpu} 個小核心的 GPU 把 ${H.cells} 個值在 ${H.gpuSteps} 內全部算完。（一個 CPU 核心在分支判斷與處理各種不同任務上，比一個 GPU 核心強得多，但機器學習很少需要這些。）</p>
      <table class="data"><tr><th>硬體</th><th>特點</th><th>典型用途</th></tr>
        <tr><td>CPU</td><td>靈活，少數幾個強大的核心</td><td>資料準備、小模型、執行系統的其餘部分</td></tr>
        <tr><td>GPU</td><td>成千上萬個簡單核心並行工作</td><td>訓練與執行神經網路</td></tr>
        <tr><td>TPU 及其他 AI 加速器</td><td>為矩陣運算打造的晶片</td><td>資料中心裡的大規模訓練</td></tr>
        <tr><td>FPGA</td><td>電路可以重新配置的晶片</td><td>針對某一模型調優的快速、低功耗推理</td></tr>
        <tr><td>ASIC</td><td>為單一任務客製的晶片</td><td>手機與裝置中效率最高的推理</td></tr></table>
      <p>在哪裡執行也很重要。筆記型電腦適合學習與小項目；<b>雲</b>計算出租 GPU 與 TPU 叢集，用於大型訓練任務；<b>邊緣</b>裝置（手機、攝像頭、汽車）在本地執行訓練好的模型，速度快、可離線工作、資料留在裝置上，但限制了模型的規模與用電量。</p>`,
    cam: { target: [ST.hw - 0.3, 0.1, 0], az: -8, el: 6, dist: 29 }, lit: 'hwgpu', look: {}, scene: 'hw',
    fig: "四個核心對六十四個核心",
  },
  {
    kicker: "A4.4 · IB Computer Science", title: "偏差與公平", sub: "模型學到的，就是資料教給它的",
    body: `
      <p class="lede">主要用某一個群體的資料訓練的模型，可能在另一個群體上表現很差，而沒有人是故意的。這就是<b>演算法偏見</b>，它通常來自資料。</p>
      <p>圖中是假想的。模型對一個分數設定一個閾值，選擇的標準是讓它在訓練資料上儘可能多地判對。在 ${Bi.train.length} 個訓練樣本中，只有 ${Bi.B.length} 個（${pc(Bi.share)}）來自群體 B，對於相同的結果，B 的分數大約低 ${Bi.shift}。對整個資料來說，最佳閾值是 ${f2(Bi.t)}。</p>
      <p>總體準確率看起來不錯，為 ${pc(Bi.accAll)}。但群體 A 是 ${pc(Bi.accA)}，群體 B 是 ${pc(Bi.accB)}：群體 B 的 ${Bi.posB} 個正例中有 ${Bi.missB} 個落在閾值以下。單一的總體得分把差距掩蓋了，所以公平的評估要分別報告每個群體的準確率。</p>
      <p>偏見有這些來源：不具代表性的樣本、記錄了過去歧視的歷史資料（招僱、貸款、治安）、反映某人判斷的標籤，以及替代受保護特徵的特徵（用郵政編碼代指族裔）。補救辦法包括更有代表性的資料、依群體測試，以及對影響人們生活的決定進行人工複核。</p>`,
    cam: { target: [ST.bias + 0.2, 0.4, 0], az: -8, el: 6, dist: 31 }, lit: 'bgroupb', look: {}, scene: 'bias',
    fig: "一個閾值，兩個群體",
  },
  {
    kicker: "A4.4 · IB Computer Science", title: "隱私、問責與成本", sub: "對任何機器學習系統都應提出的問題",
    body: `
      <p class="lede">除了偏見，圍繞機器學習系統的倫理問題，從它的資料一直跟到它的決定。</p>
      <ul><li><b>隱私與同意。</b>訓練資料常常來自從未同意這種用途的人。模型可能洩露它訓練時用過的個人資料，還能從已給出的資訊推斷出從未給出的資訊（健康、位置、信仰）。</li>
        <li><b>安全。</b>模型可能被刻意改動的輸入詐騙，資料與模型本身也可能被竊取或被投毒。</li>
        <li><b>透明度。</b>深度網路的理由很難檢查。受決定影響的人（貸款被拒、假釋被否）可能有權要求解釋。</li>
        <li><b>問責。</b>模型出錯時，誰來負責：開發者、部署它的公司，還是使用者？責任不能推給軟體。</li>
        <li><b>網路交流。</b>生成式模型能大規模地製造令人信服的假文字、假圖像與假聲音，從而傳播虛假資訊；推薦系統可能放大極端內容，讓人們看到的東西越來越窄。</li>
        <li><b>社會與環境。</b>自動化改變著工作。訓練與執行大型模型要耗費大量的電與水。</li></ul>
      <p>圖中為最後一點給出了數字，全部是假想的。訓練：${Co.gpus} 個 GPU × ${Co.kw} kW × ${Co.hours} h = ${n0(Co.train)} kWh，依每 kWh ${Co.co2} kg 計，約 ${n0(Co.trainCO2)} kg CO₂。每天回答 ${n0(Co.perDay)} 次查詢，每次 ${Co.perQuery} kWh，一天用掉 ${n0(Co.day)} kWh，所以到第 ${f1(Co.cross)} 天，推理用掉的電就與整個訓練過程一樣多，而且它永遠不會停。</p>`,
    cam: { target: [ST.cost + 0.2, 0.1, 0], az: -8, el: 6, dist: 27 }, lit: 'cinfer', look: {}, scene: 'cost',
    fig: "訓練一次，每天回答",
  },
];

export const PLATES = {
  tfruit: { text: "帶標籤的樣本：每個水果都量了（寬度、高度）並命名。紅色是蘋果，藍色是梨。", facts: () => [['examples', M.ALL.length], ['features', 2]] },
  tbound: { text: "模型：位於平均蘋果與平均梨正中間的那條線，與連接它們的線段成直角。", facts: () => [["蘋果均值", pt(M.CENT[0])], ["梨均值", pt(M.CENT[1])], ["訓練準確率", `${M.TRAIN_OK}/${M.TRAIN.length}`]] },
  program: { text: "傳統程式：由人寫下規則；電腦應用規則。", facts: () => [['rule', `高度 > ${M.RULE.h} cm → 梨`], ["在訓練資料上正確", `${M.RULE.ok}/${M.TRAIN.length}`]] },
  learning: { text: "機器學習：樣本與它們的答案進去；模型，也就是規則，出來。", facts: () => [['input', "資料 + 標籤"], ['output', "一個模型"]] },
  ftable: { text: "資料集：特徵在欄中，每列一個樣本，標籤在最後。", facts: () => [["顯示的列", M.SHOW.length], ['features', "寬度、高度"], ['label', "蘋果還是梨"]] },
  fpoints: { text: "每個樣本是特徵空間中的一個點；它的標籤就是它的顏色。", facts: s => [['plotted', Math.min(M.SHOW.length, Math.floor(M.featAt(M.U(s, 'features')).k))]] },
  strain: { text: "訓練集：建立模型所用的唯一資料。", facts: () => [['examples', M.SPLIT.train], ['right', `${M.TRAIN_OK}/${M.TRAIN.length}`]] },
  stest: { text: "測試集：留出不用，只用一次，用來估計在新資料上的表現。", facts: () => [['examples', M.SPLIT.test], ['right', `${M.TEST_OK}/${M.TEST.length}`], ['accuracy', pc(M.TEST_OK / M.TEST.length)]] },
  ktrain: { text: "k-NN 保存每一個訓練樣本，並把每個新樣本與它們逐一比較。", facts: () => [['examples', M.TRAIN.length]] },
  kquery: { text: "模型沒見過的一個水果。它的標籤來自它的鄰居。", facts: () => [['size', `${K.q[0]} × ${K.q[1]} cm`], ["k = 1", M.LABEL[K.v1.win]], ["k = 3", M.LABEL[K.vote.win]], ["k = 5", M.LABEL[K.v5.win]]] },
  kneigh: { text: `離新水果最近的 ${K.k} 個訓練樣本。每個都為自己的標籤投票。`, facts: () => K.d.slice(0, K.k).map((n, j) => [`${j + 1}: ${M.LABEL[n.c]}`, `${f2(n.d)} cm`]) },
  rpoints: { text: "訓練資料：每個學生的學習時數與測試分數（假想）。", facts: () => [['students', R.x.length], ["平均小時數", f3(R.mx)], ["平均分", f2(R.my)]] },
  rline: { text: "最小二乘直線：殘差平方和最小的那一條直線。", facts: s => { const b = M.regAt(M.U(s, 'regress')).b; return [["目前的斜率", f3(b)], ["平方誤差", f1(M.sseOf(b))], ["最佳斜率", f3(R.b)], ['intercept', f2(R.a)]]; } },
  rpred: { text: "預測：在新輸入處讀取這條直線。", facts: () => [['hours', R.at], ["預測分數", f1(R.pred)]] },
  ftrain: { text: "訓練點：平滑的規律加上噪聲。", facts: () => [['points', F.train.length]] },
  ftest: { text: "來自同一規律的新點，從未用來訓練。它們會暴露過擬合。", facts: () => [['points', F.test.length]] },
  fcurve: { text: "擬合出的多項式。越靈活的曲線對訓練點擬合得越好，但對測試點不一定。", facts: s => { const m = F.models[M.fitAt(M.U(s, 'fit')).k]; return [['degree', m.d], ["訓練誤差", f3(m.train)], ["測試誤差", f3(m.test)]]; } },
  cpoints: { text: "同樣的水果，標籤被藏起來；k 均值只憑距離給它們分組。", facts: () => [["簇的大小", C.size.join(' and ')], ["與隱藏標籤一致", `${C.agree}/${M.TRAIN.length}`]] },
  ccent: { text: "每個中心是它所在簇的平均位置；每個點屬於離它最近的中心。", facts: () => C.c.map((c, k) => [`center ${k + 1}`, pt(c)]) },
  rlenv: { text: "環境：排成一列的狀態。只有到達終點才有獎勵。", facts: () => [['states', RL.cells], ["目標處的獎勵", `+${RL.reward}`], ['discount', RL.gamma]] },
  rlagent: { text: "智慧體行動，觀察下一個狀態與獎勵，並更新它所知道的。", facts: s => [['episode', M.rlAt(M.U(s, 'rl')).e + 1]] },
  rlvalues: { text: "每個狀態學到的價值：它通向的折扣後獎勵。策略沿著價值上升的方向走。", facts: s => M.rlAt(M.U(s, 'rl')).V.slice(0, -1).map((v, i) => [`state ${i + 1}`, f2(v)]) },
  hwcpu: { text: "CPU：少數幾個強大的通用核心，在這裡每個核心每步算完一個輸出值。", facts: s => [['cores', H.cpu], ['done', `${M.hwAt(M.U(s, 'hw')).cpu}/${H.cells}`], ["所需步數", H.cpuSteps]] },
  hwgpu: { text: "GPU：許多簡單的核心，同時對不同的資料做同一種運算。", facts: s => [['cores', H.gpu], ['done', `${M.hwAt(M.U(s, 'hw')).gpu}/${H.cells}`], ["所需步數", H.gpuSteps]] },
  bscale: { text: "一個特徵：一個分數。高於閾值，模型就判為正。", facts: () => [['threshold', f2(Bi.t)]] },
  bgroupa: { text: "大部分訓練資料。閾值對這個群體擬合得很好。", facts: () => [['examples', Bi.A.length], ['accuracy', pc(Bi.accA)]] },
  bgroupb: { text: "訓練樣本很少，分數偏低。閾值對這個群體誤判得多得多。", facts: () => [['examples', Bi.B.length], ['accuracy', pc(Bi.accB)], ["漏掉的正例", `${Bi.missB} of ${Bi.posB}`]] },
  bthresh: { text: "對整個訓練資料準確率最高的閾值。圓圈標出它誤判的樣本。", facts: () => [['threshold', f2(Bi.t)], ["總體準確率", pc(Bi.accAll)]] },
  ctrain: { text: "訓練一次所需的能量（假想數字）。", facts: () => [['energy', `${n0(Co.train)} kWh`], ['CO₂', `${n0(Co.trainCO2)} kg`]] },
  cinfer: { text: "回答查詢所需的能量，模型使用的每一天都累加起來。", facts: s => [["每日", `${n0(Co.day)} kWh`], ["至目前為止", `${n0(Co.day * M.costAt(M.U(s, 'cost')).d)} kWh`], ["在……之後透過訓練", `${f1(Co.cross)} days`]] },
};
