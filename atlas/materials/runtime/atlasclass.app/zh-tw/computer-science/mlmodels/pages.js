// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const f1 = v => v.toFixed(1), f2 = v => v.toFixed(2), f3 = v => v.toFixed(3), pc = v => `${Math.round(v * 100)}%`, mn = v => String(v).replace('-', '−');
const tbl = (cols, rows) => `<table class="data"><tr>${cols.map(c => `<th>${c}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;
const C = M.CLEAN, S = M.SCL, P = M.PCA, R = M.REG, K = M.KN, T = M.TREE, Km = M.KM, Cm = M.CM, Pe = M.PER, N = M.NET, G = M.GD, Cn = M.CNN, Q = M.QL, Ga = M.GA;
const money = v => `$${v.toLocaleString('en-US')}`, bits = b => b.join('');
const sp = T.splits;

export const PAGES = [
  {
    kicker: "第 13 章 · IB Computer Science HL", title: "機器學習模型", sub: "準備資料、選擇模型、評判模型",
    body: `
      <p class="lede">模型的好壞，取決於它學習所用的資料與擬合它的方法。本章把兩者都拆開來看：原始資料如何清洗與縮放，以及幾大類模型到底是怎麼算出答案的。</p>
      <p>圖中是一個小小的神經網路：兩個輸入、兩個隱藏神經元與一個輸出。訊號沿著加權重的連接向前傳遞；一個隱藏神經元被活化，另一個保持沉默。學完本章，你就能親手算出這一次傳遞。</p>
      <p>本章對應 IB 資訊科學 A4.2 與 A4.3（HL）：資料預處理，以及從迴歸到遺傳演算法的機器學習方法。每個資料集都是假想的，小到可以用計算器核對；程式碼用 Python,Java 的不同之處會另加說明。</p>`,
    cam: { target: [ST.title, -0.2, 0], az: -8, el: 6, dist: 31 }, lit: 'tlinks', look: {}, scene: 'title',
    fig: "訊號向前傳遞",
  },
  {
    kicker: "A4.2 · IB Computer Science HL", title: "清理資料", sub: "垃圾進，垃圾出",
    body: `
      <p class="lede">真實的資料總是帶著錯誤。<b>資料清洗</b>在訓練之前找出並修正這些錯誤，因為模型會學到資料裡的一切，包括錯誤。</p>
      <p>圖中的 ${M.RAW.length} 列調查資料有四種常見問題，依順序用四條規則修正：</p>
      <ol><li><b>重複</b>：第 4 列與第 1 列完全相同，會把 Ana 算兩次。已刪除。</li>
        <li><b>單位不一致</b>：Ben 的身高是 1.72，單位是米；其他所有身高的單位都是公米。已換算為 ${C.rows[1].h}。</li>
        <li><b>不可能的值（離群值）</b>：Dee 的年齡 160 是輸入錯誤。這一列被移出等待核查；猜一個真實年齡等於編造資料。</li>
        <li><b>缺失值</b>：Cai 的年齡是空白。用有效年齡的平均數填補，（${C.out.filter((r, i) => r.name !== 'Cai').map(r => r.age).join(' + ')}） ÷ 3 = ${C.fill}。這叫<b>插補</b>；另一種辦法是刪掉這一列。</li></ol>
      <p>結果：${C.out.length} 列，刪除 ${C.dropped} 列，修正 ${C.fixed} 處。其他清洗步驟：修正不一致的文字（“NY”、“New York”）、刪除無關的欄位，以及檢查標籤是否正確。</p>`,
    cam: { target: [ST.clean + 0.6, 0.0, 0], az: -8, el: 6, dist: 27 }, lit: 'craw', look: {}, scene: 'clean',
    fig: "四條規則，六列資料",
  },
  {
    kicker: "A4.2 · IB Computer Science HL", title: "歸一化與標準化", sub: "把特徵放到同一尺度",
    body: `
      <p class="lede">用不同單位測量的特徵，取值範圍差別很大。許多演算法（k-NN、k 均值、神經網路、梯度下降）會把大數當成大影響，所以要先對特徵重新縮放。</p>
      <p><b>最小-最大歸一化</b>把最小值映射到 0，最大值映射到 1:x′ = (x − min) ÷ （max − min）。清洗後的身高 ${S.h.join(', ')} cm 最小值為 ${S.min}，最大值為 ${S.max}，所以 Ana 的 165 變成 (165 − ${S.min}) ÷ ${S.max - S.min} = ${f3(S.mm[0])}。</p>
      <p><b>標準化</b>使每個特徵的均值為 0、標準差為 1:z = （x − 均值） ÷ σ。這裡均值是 ${f2(S.mean)}，σ = ${f3(S.sd)}（總體標準差），所以 Ana 的 z 分數是 (165 − ${f2(S.mean)}) ÷ ${f3(S.sd)} = ${mn(f2(S.z[0]))}。</p>
      ${tbl(['', 'height', 'min–max', 'z'], C.out.map((r, i) => [r.name, S.h[i], f3(S.mm[i]), mn(f2(S.z[i]))]))}
      <p>最小-最大歸一化的範圍固定，但一個離群值就會把其餘的值都擠在一起；標準化對離群值的應對更好。min、max、均值與 σ 只在<i>訓練</i>資料上計算，然後把同樣的數用到測試資料上。</p>
      ${code(["def min_max(xs):", "    lo, hi = min(xs), max(xs)", "    return [(x - lo) / (hi - lo) for x in xs]"])}`,
    cam: { target: [ST.scale, 0.0, 0], az: -8, el: 6, dist: 27 }, lit: 'sz', look: {}, scene: 'scale',
    fig: "同一組身高，三種尺度",
  },
  {
    kicker: "A4.2 · IB Computer Science HL", title: "特徵選擇與降維", sub: "更少、更好的輸入",
    body: `
      <p class="lede">特徵並不是越多越好。無關的特徵會增加噪聲，而且每多一個維度，就需要更多的資料來填充：這就是<b>維數災難</b>。</p>
      <p><b>特徵選擇</b>保留原始特徵中的一個子集：與標籤相關的那些，或者刪掉後對準確率損害最小的那些。保留下來的特徵仍有原來的意義，所以模型依然可以解釋。</p>
      <p><b>降維</b>用舊特徵構造新特徵。<b>主成分分析</b>（PCA）找出資料變化最大的方向。圖中的 ${P.pts.length} 個點高度相關；第一主成分指向 ${f1(P.deg)}°，承載了總變異數 ${f3(P.l1 + P.l2)} 中的 ${f3(P.l1)}：<b>${pc(P.kept)}</b>。把每個點換成它沿該軸的位置（從 ${mn(f2(P.score[0]))} 到 ${f2(P.score[P.score.length - 1])}），就把兩個特徵變成一個，只損失了用墨線畫出的那些短距離。</p>
      <p>代價是：主成分是特徵的混合，比“學習時數”更難解釋。</p>`,
    cam: { target: [ST.pca, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'paxis', look: {}, scene: 'pca',
    fig: "把兩個特徵放到同一條軸上",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "線性迴歸", sub: "一條直線，以及它解釋了多少",
    body: `
      <p class="lede"><b>線性迴歸</b>用一條直線 y = a + b·x 預測一個數，這條直線要使<b>殘差</b>（實際值 − 預測值）的平方和儘可能小：最小二乘法。</p>
      ${tbl(['hours', ...R.x], [['score', ...R.y]])}
      <p>對這組資料，b = Σ(x − x̄)(y − ȳ) ÷ Σ(x − x̄)² = ${f3(R.b)},a = ȳ − b·x̄ = ${f2(R.my)} − ${f3(R.b)} × ${R.mx} = ${f2(R.a)}。每多一小時，大約多 ${f1(R.b)} 分。</p>
      <p>這條直線有多好？把它的平方誤差與每次都只預測平均值的平方誤差比較。<b>r²</b> = 1 − SS<sub>res</sub> ÷ SS<sub>tot</sub> = 1 − ${f2(R.ssr)} ÷ ${f2(R.sst)} = <b>${f3(R.r2)}</b>：這條直線解釋了分數變化的 ${pc(R.r2)}。<b>均方誤差</b>是 ${f2(R.ssr)} ÷ ${R.x.length} = ${f3(R.mse)}。</p>
      <p>訓練資料上 r² 接近 1 還不夠：要檢查測試集上的誤差，還要記住，無論資料有多少，直線也擬合不了彎曲的關係。</p>`,
    cam: { target: [ST.reg, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'rres', look: {}, scene: 'reg',
    fig: "相對於均值的殘差",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "k 近鄰", sub: "以及為什麼縮放會改變答案",
    body: `
      <p class="lede"><b>k-NN</b> 依離新樣本最近的 k 個訓練樣本中佔多數的標籤，給新樣本分類。它沒有訓練階段（它是<b>惰性學習器</b>）；所有的工作都在度量距離上，所以每個特徵的尺度很重要。</p>
      ${tbl(['', 'age', 'income', 'bought?'], K.train.map((t, i) => [K.names[i], t[0], money(t[1]), K.lab[t[2]]]))}
      <p>一位新顧客 ${K.q[0]} 歲，收入為 ${money(K.q[1])}。取 k = 1 並使用原始特徵時，收入起主導作用：最近的是 ${K.names[K.nRaw]}，相差約 ${money(Math.round(K.raw[K.nRaw]))}，儘管 ${K.names[K.nRaw]} 是 ${K.train[K.nRaw][0]} 歲。預測：${K.lab[K.train[K.nRaw][2]]}。</p>
      <p>對訓練資料中的每個特徵做最小-最大縮放之後，新顧客位於 （${f3(K.qs[0])}, ${f3(K.qs[1])}），距離是 ${K.scd.map((d, i) => `${K.names[i]} ${f3(d)}`).join(', ')}。現在最近的是 ${K.names[K.nSc]}：預測為 <b>${K.lab[K.train[K.nSc][2]]}</b>。</p>
      <p>透過測試來選 k:k = 1 會跟著噪聲走；k 很大會模糊真實的邊界。k 取奇數可以避免兩類得票相同。</p>`,
    cam: { target: [ST.knn, 0.2, 0], az: -8, el: 6, dist: 25 }, lit: 'knear', look: {}, scene: 'knn',
    fig: "未縮放，然後縮放",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "決策樹", sub: "依不純度選擇的問題",
    body: `
      <p class="lede"><b>決策樹</b>透過對特徵提出是/否問題來分類，每個節點一個問題，直到到達給出答案的葉節點。它容易閱讀，也容易解釋。</p>
      <p>為了選擇問題，演算法要度量每個分組有多混雜。<b>基尼不純度</b> = 1 − Σ p²，其中 p 是每個類別所佔的比例：純淨的組為 0，兩個類別各佔 50/50 時為 0.5。</p>
      <p>這 ${T.rows.length} 個學生中：${T.pass} 人通過，${T.rows.length - T.pass} 人未通過。根節點的基尼 = 1 − 0.6² − 0.4² = ${f2(T.root)}。</p>
      <ul><li><b>${T.feats[0]}?</b>是：${sp[0].y.length} 個學生，基尼 ${f3(sp[0].gy)}；否：${sp[0].n.length} 個，基尼 ${f3(sp[0].gn)}。加權：${sp[0].y.length / 10} × ${f3(sp[0].gy)} + ${sp[0].n.length / 10} × ${f3(sp[0].gn)} = <b>${f3(sp[0].w)}</b>。</li>
        <li><b>${T.feats[1]}?</b>是：${sp[1].y.length} 個，基尼 ${f3(sp[1].gy)}；否：${sp[1].n.length} 個，基尼 ${f3(sp[1].gn)}。加權：<b>${f3(sp[1].w)}</b>。</li></ul>
      <p>加權不純度更低的勝出：根節點問“${T.feats[T.best]}?”。每個葉節點預測它裡面佔多數的類別，這樣 ${T.rows.length} 個訓練學生中有 ${T.right} 個被判對。把樹一直長到每個葉節點都純淨，會擬合噪聲（過擬合），所以要限制樹的深度或進行剪枝。</p>`,
    cam: { target: [ST.tree, 0.4, 0], az: -8, el: 6, dist: 29 }, lit: 'troot', look: {}, scene: 'tree',
    fig: "十名學生，一個問題",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "k 均值聚類", sub: "分配、移動、重複",
    body: `
      <p class="lede"><b>k 均值</b>是無監督的：給定無標籤的點與一個數 k，它找出 k 個分組。</p>
      <ol><li>放置 k 個質心（這裡故意放得很差：在 (${Km.c0[0].join(', ')}) 與 （${Km.c0[1].join(', ')}））。</li>
        <li><b>分配</b>：把每個點分給離它最近的質心。</li>
        <li><b>更新</b>：把每個質心移到它所含各點的平均位置。</li>
        <li>重複，直到沒有任何分配再發生變化。</li></ol>
      ${tbl(['iteration', "質心 1", "質心 2", "距離平方和"], Km.it.map((t, i) => [i + 1, `(${t.c[0].map(v => +v.toFixed(2)).join(', ')})`, `(${t.c[1].map(v => +v.toFixed(2)).join(', ')})`, f2(t.sse)]))}
      <p>第一次更新後，質心 2 位於兩組之間；再來一輪就把它們分開了，第三次分配沒有任何變化，於是停止。每一輪，總的距離平方和都在減小。</p>
      <p>k 均值需要事先給定 k（多試幾個，在誤差曲線上找“曲點”），依賴於起始質心，並且需要對特徵做縮放。</p>`,
    cam: { target: [ST.kmeans, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'kmcent', look: {}, scene: 'kmeans',
    fig: "質心找出各個簇",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "評估分類器", sub: "只有準確率是不夠的",
    body: `
      <p class="lede">對 ${Cm.n} 個人做一次篩查檢測，其中 ${Cm.pos} 人患有該病症。<b>混淆矩陣</b>統計實際類別與預測類別的每一種組合：</p>
      ${tbl(['', "預測為 +", "預測為 −"], [["實際為 +", `TP ${Cm.tp}`, `FN ${Cm.fn}`], ["實際為 −", `FP ${Cm.fp}`, `TN ${Cm.tn}`]])}
      <ul><li><b>準確率</b> = (TP + TN) ÷ 總數 = ${Cm.tp + Cm.tn} ÷ ${Cm.n} = ${pc(Cm.acc)}。</li>
        <li><b>精確率</b> = TP ÷ (TP + FP) = ${Cm.tp} ÷ ${Cm.tp + Cm.fp} = ${pc(Cm.prec)}：在被標記出來的人裡，有多少真的患病。</li>
        <li><b>召回率</b> = TP ÷ (TP + FN) = ${Cm.tp} ÷ ${Cm.pos} = ${pc(Cm.rec)}：在患病的人裡，有多少被找了出來。</li>
        <li><b>F1</b> = 2PR ÷ (P + R) = ${f3(Cm.f1)}，一個兼顧兩者的數。</li></ul>
      <p>陷阱在於：一個對每個人都說<i>否</i>的“模型”，準確率是 ${pc(Cm.lazy)}，比這個檢測還高，卻一個人也沒找出來。類別不平衡時，要看精確率與召回率。哪一個更重要，取決於每種錯誤的代價：漏診（FN）還是誤報（FP）。</p>`,
    cam: { target: [ST.conf, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'cmcells', look: {}, scene: 'conf',
    fig: "一百個人被分類",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "感知機", sub: "一個從錯誤中學習的神經元",
    body: `
      <p class="lede"><b>感知機</b>計算輸入的加權和再加偏置，如果和為正就輸出 1，否則輸出 0（階躍<b>活化</b>）。它的決策邊界 w₁x₁ + w₂x₂ + b = 0 是一條直線。</p>
      <p>它通過糾正錯誤來學習：對每個樣本，如果輸出 y 是錯的，每個權重就改變 學習率 × （目標 − y） × 輸入：</p>
      ${code(["w = [0.0, 0.0]; b = 0.0; lr = 0.1", "for x, t in data:", "    y = 1 if w[0]*x[0] + w[1]*x[1] + b > 0 else 0", "    w[0] += lr * (t - y) * x[0]", "    w[1] += lr * (t - y) * x[1]", "    b    += lr * (t - y)"])}
      <p>從零權重開始學習 AND，第一個錯誤是 （1, 1），它輸出 0：每個權重都增加 0.1。經過 ${Pe.epochs} 輪共 ${Pe.updates} 次更新後，w = (${Pe.w.join(', ')}),b = ${mn(Pe.b)}，四個輸入全部分對：只有 (1, 1) 的和為正，為 ${f1(Pe.w[0] + Pe.w[1] + Pe.b)}。</p>
      <p>單個感知機只能用一條直線分開類別。XOR（恰好有一個輸入為 1 時取 1）不能這樣分開；它需要一個隱藏層。</p>`,
    cam: { target: [ST.perc, 0.3, 0], az: -8, el: 6, dist: 24 }, lit: 'pline', look: {}, scene: 'perc',
    fig: "被錯誤推動的邊界",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "神經網路", sub: "層、權重與活化",
    body: `
      <p class="lede"><b>神經網路</b>把神經元分層疊起來：一個<b>輸入層</b>、一個或多個<b>隱藏層</b>與一個<b>輸出層</b>。每個神經元計算 z = Σ wᵢxᵢ + b，再把它交給<b>啟動函數</b>。</p>
      <p>啟動函數帶來了彎折，使網路能夠擬合曲線：隱藏層中用 <b>ReLU</b>(z) = max(0, z);<b>sigmoid</b> σ(z) = 1 ÷ (1 + e<sup>−z</sup>) 把輸出壓到 0–1 之間，可當作機率來讀。沒有它們，無論多少層都會塌縮成一條直線。</p>
      <p>輸入為 (${N.x.join(', ')}) 時的前向傳播：</p>
      <ul><li>隱藏 1:${N.W1[0][0]} × ${N.x[0]} + ${N.W1[0][1]} × ${N.x[1]} + ${N.b1[0]} = ${N.z1[0]};ReLU 得 ${N.h[0]}。</li>
        <li>隱藏 2:${mn(N.W1[1][0])} × ${N.x[0]} + ${N.W1[1][1]} × ${N.x[1]} + ${N.b1[1]} = ${mn(N.z1[1])};ReLU 得 ${N.h[1]}：它保持沉默。</li>
        <li>輸出：${N.W2[0]} × ${N.h[0]} + (${mn(N.W2[1])}) × ${N.h[1]} + (${mn(N.b2)}) = ${N.z2};σ(${N.z2}) = <b>${f3(N.y)}</b>。</li></ul>
      <p>這個網路有 ${2 * 2 + 2 + 2 + 1} 個參數（6 個權重，3 個偏置）。大型網路有幾十億個；“深度”學習指的是有很多隱藏層。</p>`,
    cam: { target: [ST.net, -0.2, 0], az: -8, el: 6, dist: 30 }, lit: 'nlinks', look: {}, scene: 'net',
    fig: "手算前向傳播",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "梯度下降與反向傳播", sub: "網路如何學習",
    body: `
      <p class="lede">訓練就是選擇權重，使<b>損失</b>（訓練資料上的誤差）變小。<b>梯度下降</b>一步一步地做到這一點：算出損失對每個權重的斜率，把權重朝下坡方向移動一點。</p>
      <p>一個權重，損失 L(w) = (w − 3)² + 1，斜率 2（w − 3），學習率 ${G.lr}，從 w = ${mn(G.w0)} 出發：</p>
      ${tbl(['step', ...G.ws.map((_, i) => i)], [['w', ...G.ws.map(mn)], ['loss', ...G.Ls]])}
      <p>第一步：斜率 2(−1 − 3) = −8，所以 w = −1 − ${G.lr} × (−8) = ${G.ws[1]}。靠近最小值時斜率變平，步子也越來越小。學習率太大就會衝過頭：取 1.1 時，w 變成 ${G.big.map(mn).join(' → ')}，發散了。</p>
      <p><b>反向傳播</b>一次就求出網路中每個權重的斜率。前向傳播之後，輸出誤差逐層向後傳遞；鏈式法則把它變成每個權重應分擔的責任，然後每個權重走一步梯度下降。在訓練資料上重複許多個<b>輪次</b>（epoch），損失就會降低。</p>`,
    cam: { target: [ST.gd, 0.2, 0], az: -8, el: 6, dist: 25 }, lit: 'gball', look: {}, scene: 'gd',
    fig: "沿損失曲線一步步下降",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "卷積神經網路", sub: "在圖像中找出特徵的濾波器",
    body: `
      <p class="lede">一張照片有幾百萬個像素；把每個像素都連到每個神經元，需要幾十億個權重。<b>卷積神經網路</b>（CNN）則讓小的濾波器（<b>卷積核</b>）在圖像上滑動，到處重複使用同樣的少數幾個權重。</p>
      <p>圖中的 3 × 3 卷積核左欄是 −1，右欄是 +1：圖像從左到右變亮的地方它就有響應，也就是垂直的邊緣。在第一個窗口上，和是 ${Cn.fm[0][0]}（它唯一不為零的像素是 1，落在一個 +1 的下面）；向右移一欄，它跨在邊緣上，得到 ${Cn.fm[0][1]}。</p>
      <ul><li><b>卷積</b>：16 個窗口位置得到一張 4 × 4 的<b>特徵圖</b>，然後做 ReLU。</li>
        <li><b>池化</b>：2 × 2 最大池化保留每個塊中的最大值（${Cn.pool.flat().join(', ')}），把圖縮小，並能容忍小的位移。</li>
        <li>最後的<b>全連接層</b>把最終的特徵圖變成各類別的得分。</li></ul>
      <p>卷積核不是手工設計的：它們是權重，由反向傳播學出來。前面的層學到邊緣，後面的層把邊緣組合成形狀與物體。CNN 是圖像識別、醫學掃描與自動駕駛感知的基礎。</p>`,
    cam: { target: [ST.cnn - 0.8, 0.0, 0], az: -8, el: 6, dist: 29 }, lit: 'cker', look: {}, scene: 'cnn',
    fig: "被卷積核找到的一條邊緣",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "強化學習", sub: "智慧體、獎勵、策略",
    body: `
      <p class="lede">在<b>強化學習</b>中，<b>智慧體</b>在<b>環境</b>中行動，在各個<b>狀態</b>之間移動並獲得<b>獎勵</b>。沒有人給出正確答案；智慧體學習一個<b>策略</b>（在每個狀態下採取哪個行動），使它長期獲得的獎勵最多。</p>
      <p><b>Q 學習</b>維護一張表 Q（s, a）：在狀態 s 下採取行動 a 的預期未來獎勵。每走一步，它就把這個表項朝著“獎勵加上下一狀態折扣後的最佳值”微調：</p>
      ${code(["Q[s][a] += alpha * (r + gamma * max(Q[s2]) - Q[s][a])"])}
      <p>這裡 α = ${Q.a},γ = ${Q.g}，到達格子 ${Q.goal} 得到 ${Q.r}。第 1 回合：Q(2, right) = 0 + ${Q.a} × (${Q.r} − 0) = ${f2(Q.hist[0].Q[2][1])}。第 2 回合：Q(1, right) = ${Q.a} × (0 + ${Q.g} × ${f2(Q.hist[0].Q[2][1])}) = ${f2(Q.hist[1].Q[1][1])}。價值每個回合向後擴散一格；經過 ${Q.episodes} 個回合，Q(·, right) = ${Q.hist[Q.episodes - 1].Q.slice(0, Q.goal).map(q => f2(q[1])).join(', ')}。</p>
      <p>貪心策略在每個狀態選較大的 Q：處處向右。真實的智慧體要在<b>探索</b>（嘗試行動）與<b>利用</b>（使用已知的辦法）之間取得平衡，例如有 ε 的時間隨機行動。</p>`,
    cam: { target: [ST.rl, 0.4, 0], az: -8, el: 6, dist: 31 }, lit: 'rlq', look: {}, scene: 'rl',
    fig: "價值從獎勵向回傳播",
  },
  {
    kicker: "A4.3 · IB Computer Science HL", title: "遺傳演算法", sub: "透過選擇、交叉與變異來搜尋",
    body: `
      <p class="lede"><b>遺傳演算法</b>透過模仿進化來搜尋好的解。候選解被編碼（這裡是 ${Ga.bits} 位的位元串），並用<b>適應度函數</b>打分（這裡就是 1 的個數，最佳為 ${Ga.bits}）。</p>
      <ol><li><b>選擇</b>：適應度更高的個體更有可能成為親本（這裡是隨機挑兩個，取適應度高的那個）。</li>
        <li><b>交叉</b>：子代取一個親本的開頭與另一個親本的結尾。${bits(Ga.ex.p1)} 與 ${bits(Ga.ex.p2)} 在第 ${Ga.ex.cut} 位之後切開，得到 ${bits(Ga.ex.child)}。</li>
        <li><b>變異</b>：每一位以很小的機率（1/${Ga.bits}）翻轉，增加多樣性。這裡第 ${Ga.ex.flips.map(i => i + 1).join(' and ')} 位翻轉：${bits(Ga.ex.mut)}，適應度 ${Ga.fit(Ga.ex.mut)}。</li>
        <li>用新的<b>一代</b>重複；最佳個體被保留（精英策略）。</li></ol>
      ${tbl(['generation', ...Ga.best.map((_, i) => i + 1)], [['best', ...Ga.best], ['mean', ...Ga.mean.map(f2)]])}
      <p>遺傳演算法適合搜尋空間巨大、又沒有斜率可循的問題（課表、路線、設計）。它們給出好的答案，但不保證是最佳的，而且依賴於選得好的適應度函數。</p>`,
    cam: { target: [ST.ga - 0.4, 0.2, 0], az: -8, el: 6, dist: 25 }, lit: 'gpop', look: {}, scene: 'ga',
    fig: "一個正在進化的族群",
  },
];

const n = (s, k) => M.U(s, k);
export const PLATES = {
  tnodes: { text: "神經元：每個把加權輸入求和，再應用啟動函數。", facts: () => [['layers', '2 – 2 – 1']] },
  tlinks: { text: "連接：每條把它傳遞的值乘以它的權重。", facts: () => [['weights', 6], ['biases', 3]] },
  craw: { text: "錄入時的調查資料列，清洗前後對比。", facts: () => [['raw', M.RAW.length], ['kept', C.out.length], ['corrected', C.fixed]] },
  crules: { text: "清洗規則，依順序應用。", facts: () => [['duplicates', 1], ['units', 1], ['impossible', 1], ['missing', 1]] },
  sraw: { text: "以公米為單位的身高。", facts: () => [['min', S.min], ['max', S.max], ['mean', f2(S.mean)]] },
  smm: { text: "最小–最大：（x − min） ÷ （max − min）。", facts: () => C.out.map((r, i) => [r.name, f3(S.mm[i])]) },
  sz: { text: "z 分數：（x − mean） ÷ σ。", facts: () => C.out.map((r, i) => [r.name, mn(f2(S.z[i]))]) },
  ppts: { text: "八個點，有兩個相關的特徵。", facts: () => [['mean', `(${f2(P.mx)}, ${f2(P.my)})`]] },
  paxis: { text: "第一主成分：變異數最大的方向。", facts: () => [['angle', `${f1(P.deg)}°`], ["保留的變異數", pc(P.kept)]] },
  pproj: { text: "每個點被換成一個數：它沿該軸的位置。", facts: () => P.score.slice(0, 4).map((v, i) => [`point ${i + 1}`, mn(f2(v))]) },
  rpts: { text: "練習小時數與測試分數。", facts: () => [['students', R.x.length], ["平均分", f2(R.my)]] },
  rline: { text: "最小二乘直線。", facts: () => [['intercept', f2(R.a)], ['slope', f3(R.b)]] },
  rres: { text: "殘差（紅色）與相對於平均值的偏差（藍色）。", facts: () => [["SS res", f2(R.ssr)], ["SS tot", f2(R.sst)], ['r²', f3(R.r2)]] },
  kpts: { text: "訓練顧客，每個特徵都縮放到 0–1。", facts: () => K.train.map((t, i) => [K.names[i], `${t[0]}, ${money(t[1])}`]) },
  kq: { text: "要分類的顧客。", facts: () => [['age', K.q[0]], ['income', money(K.q[1])]] },
  knear: { text: "最近鄰決定類別（k = 1）。", facts: s => { const m = M.knnAt(n(s, 'knn')); return [['features', m.s > 0.5 ? 'scaled' : 'raw'], ['nearest', K.names[m.near]]]; } },
  troot: { text: "加權基尼不純度最低的那個問題。", facts: () => [["根節點 Gini", f2(T.root)], ["劃分後", f3(sp[T.best].w)]] },
  tleaves: { text: "葉節點：每個預測它裡面佔多數的類別。", facts: () => [['yes', T.leafY ? 'pass' : 'fail'], ['no', T.leafN ? 'pass' : 'fail'], ['right', `${T.right}/${T.rows.length}`]] },
  trows: { text: "被沿著樹分流的訓練學生。", facts: () => [['passed', T.pass], ['failed', T.rows.length - T.pass]] },
  kmpts: { text: "無標籤的點，依最近的質心著色。", facts: () => [['points', Km.pts.length]] },
  kmcent: { text: "質心：每個移到它所含各點的平均位置。", facts: s => { const t = Km.it[Math.min(Km.n - 1, M.kmAt(n(s, 'kmeans')).k + 1)]; return t.c.map((c, k) => [`centroid ${k + 1}`, `(${c.map(f2).join(', ')})`]); } },
  cmcells: { text: "依預測類別劃分的實際類別。", facts: () => [['accuracy', pc(Cm.acc)], ['precision', pc(Cm.prec)], ['recall', pc(Cm.rec)]] },
  cmpeople: { text: "接受檢測的人：紅色的患有該病症。", facts: () => [['tested', Cm.n], ['positive', Cm.pos]] },
  ppoints: { text: "四個 AND 例子。", facts: () => Pe.data.map(d => [`(${d[0]}, ${d[1]})`, d[2]]) },
  pline: { text: "w1·x1 + w2·x2 + b = 0 所在之處。", facts: s => { const h = Pe.hist[M.percAt(n(s, 'perc')).k]; return [['w1', f1(h.w[0])], ['w2', f1(h.w[1])], ['b', mn(f1(h.b))]]; } },
  nnodes: { text: "輸入為 (1, 2) 時的神經元及其數值。", facts: () => [['hidden', N.h.join(', ')], ['output', f3(N.y)]] },
  nlinks: { text: "每個連接的權重。", facts: () => [["輸入 → 隱藏層", N.W1.flat().map(mn).join(', ')], ["隱藏層 → 輸出", N.W2.map(mn).join(', ')]] },
  gcurve: { text: "權重每個取值對應的損失。", facts: () => [['minimum', "w = 3, L = 1"]] },
  gball: { text: "當前的權重，正在下坡。", facts: s => { const k = M.gdAt(n(s, 'gd')).k; return [['w', mn(G.ws[k])], ['loss', G.Ls[k]]]; } },
  cimg: { text: "一張 6 × 6 的灰度圖像：低值暗，高值亮。", facts: () => [['pixels', 36]] },
  cker: { text: "卷積核：把它下面的 9 個像素乘以它的權重再相加。", facts: () => [['weights', "每列 −1 0 +1"]] },
  cfm: { text: "特徵圖：邊緣所在之處數值大。", facts: () => [['size', '4 × 4'], ['largest', Math.max(...Cn.fm.flat())]] },
  cpool: { text: "2 × 2 最大池化。", facts: () => [['values', Cn.pool.flat().join(', ')]] },
  rlcells: { text: "走廊：狀態 0 到 3。", facts: () => [["目標處的獎勵", Q.r]] },
  rlagent: { text: "智慧體，透過向右移動來探索。", facts: s => [['episode', M.rlAt(n(s, 'rl')).e + 1]] },
  rlq: { text: "目前學到的 Q（s, right）。", facts: s => M.qAfter(M.rlAt(n(s, 'rl')).k).slice(0, Q.goal).map((v, i) => [`Q(${i}, right)`, f2(v)]) },
  gpop: { text: "族群：每一列是一個候選位元串。", facts: s => { const g = M.gaAt(n(s, 'ga')).g; return [['generation', g + 1], ['best', Ga.best[g]]]; } },
  gfit: { text: "適應度：值為 1 的位的個數。", facts: s => { const g = M.gaAt(n(s, 'ga')).g; return [['mean', f2(Ga.mean[g])]]; } },
};
