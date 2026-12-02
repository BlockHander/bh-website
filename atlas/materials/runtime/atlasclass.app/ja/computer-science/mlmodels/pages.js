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
    kicker: "第13章 · IB コンピュータサイエンス HL", title: "機械学習のモデル", sub: "データを準備し、モデルを選び、評価する",
    body: `
      <p class="lede">モデルの出来は、学習に使うデータと、それに当てはめる方法しだいです。この章では両方を分解して調べます。生のデータをどう整えて再スケールするか、そして主なモデルの種類が実際にどう答えを計算するかです。</p>
      <p>図は小さなニューラルネットワークで、入力が 2 つ、隠れ層のニューロンが 2 つ、出力が 1 つあります。信号は重みつきの結合を通って前へ進みます。隠れ層のニューロンの 1 つは発火し、もう 1 つは黙ったままです。章の終わりには、この計算を手で行えるようになります。</p>
      <p>この章は IB Computer Science の A4.2 と A4.3（HL）に対応します。データの前処理と、回帰から遺伝的アルゴリズムまでの機械学習の手法です。データセットはすべて仮想で、電卓で確かめられるほど小さいです。コードは Python で書き、Java で違う点は注記します。</p>`,
    cam: { target: [ST.title, -0.2, 0], az: -8, el: 6, dist: 31 }, lit: 'tlinks', look: {}, scene: 'title',
    fig: "前方へ伝わる信号",
  },
  {
    kicker: "A4.2 · IB コンピュータサイエンス HL", title: "データのクレンジング", sub: "ゴミを入れればゴミが出る",
    body: `
      <p class="lede">実際のデータには誤りが混ざっています。<b>データクリーニング</b>は、訓練の前にそれを見つけて直します。モデルは、間違いも含めて、データにあるものをそのまま学ぶからです。</p>
      <p>図の調査の ${M.RAW.length} 行には、よくある 4 つの問題があり、4 つの規則で順に直します。</p>
      <ol><li><b>重複</b>: 4 行目は 1 行目とまったく同じなので、Ana を 2 回数えてしまいます。取り除きます。</li>
        <li><b>単位の不一致</b>: Ben の身長 1.72 はメートルで、ほかの身長はすべてセンチメートルです。${C.rows[1].h} に直します。</li>
        <li><b>ありえない値（外れ値）</b>: Dee の年齢 160 は入力ミスです。その行は確認のために取り除きます。本当の年齢を推測すると、データをつくってしまうことになります。</li>
        <li><b>欠損値</b>: Cai の年齢は空欄です。有効な年齢の平均（${C.out.filter((r, i) => r.name !== 'Cai').map(r => r.age).join(' + ')}） ÷ 3 = ${C.fill} で埋めます。これが<b>補完</b>です。ほかの方法は、その行を捨てることです。</li></ol>
      <p>結果：${C.out.length} 行、${C.dropped} 行を削除、${C.fixed} 行を修正。そのほかのクリーニングには、不統一な文字列（「NY」と「New York」）の修正、無関係なフィールドの削除、ラベルが正しいかの確認があります。</p>`,
    cam: { target: [ST.clean + 0.6, 0.0, 0], az: -8, el: 6, dist: 27 }, lit: 'craw', look: {}, scene: 'clean',
    fig: "4つのルール、6行",
  },
  {
    kicker: "A4.2 · IB コンピュータサイエンス HL", title: "正規化と標準化", sub: "特徴量を同じ尺度にそろえる",
    body: `
      <p class="lede">単位の違う特徴量は、範囲が大きく異なります。多くのアルゴリズム（k-NN、k 平均法、ニューラルネットワーク、勾配降下法）は、大きな数を大きな影響として扱うので、先に特徴量を再スケールします。</p>
      <p><b>最小最大正規化</b>は、最小値を 0 に、最大値を 1 に写します。x′ = （x − 最小） ÷ （最大 − 最小）。整えた身長 ${S.h.join(', ')} cm では、最小が ${S.min}、最大が ${S.max} なので、Ana の 165 は（165 − ${S.min}） ÷ ${S.max - S.min} = ${f3(S.mm[0])} になります。</p>
      <p><b>標準化</b>は、各特徴量の平均を 0、標準偏差を 1 にします。z = （x − 平均） ÷ σ。ここでは平均が ${f2(S.mean)}、σ = ${f3(S.sd)}（母集団）なので、Ana の z スコアは（165 − ${f2(S.mean)}） ÷ ${f3(S.sd)} = ${mn(f2(S.z[0]))} です。</p>
      ${tbl(['', 'height', 'min–max', 'z'], C.out.map((r, i) => [r.name, S.h[i], f3(S.mm[i]), mn(f2(S.z[i]))]))}
      <p>最小最大正規化は範囲が決まるが、外れ値が 1 つあると、ほかのすべてが押しつぶされます。標準化は外れ値にうまく対処できます。最小、最大、平均、σ は<i>訓練</i>データだけで計算し、同じ数をテストデータにも当てはめます。</p>
      ${code(["def min_max(xs):", "    lo, hi = min(xs), max(xs)", "    return [(x - lo) / (hi - lo) for x in xs]"])}`,
    cam: { target: [ST.scale, 0.0, 0], az: -8, el: 6, dist: 27 }, lit: 'sz', look: {}, scene: 'scale',
    fig: "1組の身長データ、3つの尺度",
  },
  {
    kicker: "A4.2 · IB コンピュータサイエンス HL", title: "特徴選択と次元削減", sub: "より少なく、より良い入力",
    body: `
      <p class="lede">特徴量は多ければよいとは限りません。無関係な特徴量はノイズを増やし、次元が 1 つ増えるごとに、それを埋めるデータがもっと必要になります。これが<b>次元の呪い</b>です。</p>
      <p><b>特徴選択</b>は、もとの特徴量の一部を残します。ラベルと相関のあるもの、除いても精度があまり下がらないものです。残した特徴量は意味を保つので、モデルは説明可能なままです。</p>
      <p><b>次元削減</b>は、古い特徴量から新しい特徴量をつくります。<b>主成分分析</b>（PCA）は、データが最も大きくばらつく方向を見つけます。図の ${P.pts.length} 個の点は強く相関していて、第 1 主成分は ${f1(P.deg)}° の向きを指し、全分散 ${f3(P.l1 + P.l2)} のうち ${f3(P.l1)} をもちます。つまり <b>${pc(P.kept)}</b> です。各点をその軸上の位置（${mn(f2(P.score[0]))} から ${f2(P.score[P.score.length - 1])}）で置き換えると、2 つの特徴量が 1 つになり、失われるのはインクで描いた短い距離だけです。</p>
      <p>代償もあります。主成分は特徴量の混ざったもので、「勉強時間」のようには説明しにくいです。</p>`,
    cam: { target: [ST.pca, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'paxis', look: {}, scene: 'pca',
    fig: "2つの特徴量を1本の軸へ",
  },
  {
    kicker: "A4.3 · IB コンピュータサイエンス HL", title: "線形回帰", sub: "直線と、それが説明する割合",
    body: `
      <p class="lede"><b>線形回帰</b>は、直線 y = a + b·x で数を予測します。直線は、<b>残差</b>（実際の値 − 予測値）の二乗和ができるだけ小さくなるように選びます。これが最小二乗法です。</p>
      ${tbl(['hours', ...R.x], [['score', ...R.y]])}
      <p>このデータでは、b = Σ(x − x̄)(y − ȳ) ÷ Σ(x − x̄)² = ${f3(R.b)}、a = ȳ − b·x̄ = ${f2(R.my)} − ${f3(R.b)} × ${R.mx} = ${f2(R.a)} です。1 時間増えるごとに、得点がおよそ ${f1(R.b)} 点増えます。</p>
      <p>この直線はどれくらいよいのか。その二乗誤差を、毎回ただ平均を予測した場合の二乗誤差と比べます。<b>r²</b> = 1 − SS<sub>res</sub> ÷ SS<sub>tot</sub> = 1 − ${f2(R.ssr)} ÷ ${f2(R.sst)} = <b>${f3(R.r2)}</b> で、直線は得点のばらつきの ${pc(R.r2)} を説明します。<b>平均二乗誤差</b>は ${f2(R.ssr)} ÷ ${R.x.length} = ${f3(R.mse)} です。</p>
      <p>訓練データで r² が 1 に近いだけでは足りません。テストセットで誤差を確かめましょう。また、直線は、データがいくらあっても、曲がった関係には当てはまりません。</p>`,
    cam: { target: [ST.reg, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'rres', look: {}, scene: 'reg',
    fig: "平均に対する残差",
  },
  {
    kicker: "A4.3 · IB コンピュータサイエンス HL", title: "k近傍法", sub: "そして、スケーリングで答えが変わる理由",
    body: `
      <p class="lede"><b>k-NN</b> は、新しい例に最も近い k 個の訓練例のうち、多数を占めるラベルで分類します。訓練の段階がなく（<b>怠惰な学習器</b>である）、仕事はすべて距離を測ることなので、各特徴量のスケールが重要になります。</p>
      ${tbl(['', 'age', 'income', 'bought?'], K.train.map((t, i) => [K.names[i], t[0], money(t[1]), K.lab[t[2]]]))}
      <p>新しい顧客は ${K.q[0]} 歳で、収入は ${money(K.q[1])} です。k = 1 で生の特徴量を使うと、収入が支配します。最も近いのは ${K.names[K.nRaw]} で、距離はおよそ ${money(Math.round(K.raw[K.nRaw]))} だが、${K.names[K.nRaw]} は ${K.train[K.nRaw][0]} 歳です。予測は ${K.lab[K.train[K.nRaw][2]]} になります。</p>
      <p>訓練データで各特徴量を最小最大法でスケーリングすると、新しい顧客は（${f3(K.qs[0])}, ${f3(K.qs[1])}） にあり、距離は ${K.scd.map((d, i) => `${K.names[i]} ${f3(d)}`).join(', ')} になります。最も近いのは ${K.names[K.nSc]} に変わり、予測は <b>${K.lab[K.train[K.nSc][2]]}</b> になります。</p>
      <p>k はテストで選びます。k = 1 だとノイズに従い、k が大きいと本当の境界がぼやけます。k を奇数にすると、2 つのクラスの同点を避けられます。</p>`,
    cam: { target: [ST.knn, 0.2, 0], az: -8, el: 6, dist: 25 }, lit: 'knear', look: {}, scene: 'knn',
    fig: "スケーリング前と後",
  },
  {
    kicker: "A4.3 · IB コンピュータサイエンス HL", title: "決定木", sub: "不純度で選ばれる質問",
    body: `
      <p class="lede"><b>決定木</b>は、特徴量についてのはい・いいえの質問を、ノードごとに 1 つずつ重ねて分類し、答えを与える葉に着きます。読みやすく、説明しやすいです。</p>
      <p>質問を選ぶために、アルゴリズムは、各グループがどれだけ混ざっているかを測ります。<b>ジニ不純度</b> = 1 − Σ p²（p は各クラスの割合）で、純粋なグループなら 0、二つのクラスが 50/50 に分かれるなら 0.5 になります。</p>
      <p>生徒 ${T.rows.length} 人のうち、合格が ${T.pass} 人、不合格が ${T.rows.length - T.pass} 人です。根のジニ = 1 − 0.6² − 0.4² = ${f2(T.root)}。</p>
      <ul><li><b>${T.feats[0]}か？</b> はい：生徒 ${sp[0].y.length} 人、ジニ ${f3(sp[0].gy)}。いいえ：${sp[0].n.length} 人、ジニ ${f3(sp[0].gn)}。重みつき：${sp[0].y.length / 10} × ${f3(sp[0].gy)} + ${sp[0].n.length / 10} × ${f3(sp[0].gn)} = <b>${f3(sp[0].w)}</b>。</li>
        <li><b>${T.feats[1]}か？</b> はい：${sp[1].y.length} 人、ジニ ${f3(sp[1].gy)}。いいえ：${sp[1].n.length} 人、ジニ ${f3(sp[1].gn)}。重みつき：<b>${f3(sp[1].w)}</b>。</li></ul>
      <p>重みつきの不純度が低いほうが選ばれ、根は「${T.feats[T.best]}か？」と尋ねます。各葉は多数派を予測し、訓練に使った生徒 ${T.rows.length} 人のうち ${T.right} 人を正しく当てます。すべての葉が純粋になるまで木を育てると、ノイズに合わせてしまう（過学習）ので、木は深さを制限するか、枝刈りをします。</p>`,
    cam: { target: [ST.tree, 0.4, 0], az: -8, el: 6, dist: 29 }, lit: 'troot', look: {}, scene: 'tree',
    fig: "10人の生徒、1つの質問",
  },
  {
    kicker: "A4.3 · IB コンピュータサイエンス HL", title: "k-means クラスタリング", sub: "割り当て、移動、くり返し",
    body: `
      <p class="lede"><b>k 平均法</b>は教師なしです。ラベルのない点と数 k が与えられると、k 個のグループを見つけます。</p>
      <ol><li>k 個の重心を置きます（ここでは、わざと悪い位置、(${Km.c0[0].join(', ')}) と（${Km.c0[1].join(', ')}） に置く）。</li>
        <li>各点を、最も近い重心に<b>割り当てる</b>。</li>
        <li><b>更新</b>: 各重心を、その点の平均へ動かします。</li>
        <li>割り当てが変わらなくなるまで繰り返します。</li></ol>
      ${tbl(['iteration', "重心 1", "重心 2", "距離の二乗和"], Km.it.map((t, i) => [i + 1, `(${t.c[0].map(v => +v.toFixed(2)).join(', ')})`, `(${t.c[1].map(v => +v.toFixed(2)).join(', ')})`, f2(t.sse)]))}
      <p>最初の更新のあと、重心 2 はグループの間にきます。もう 1 回繰り返すと分かれ、3 回目の割り当てでは何も変わらないので止まります。距離の二乗の合計は、毎回下がります。</p>
      <p>k 平均法は、k を前もって決める必要があり（いくつか試して、誤差の「肘」を探す）、初めの重心に左右され、特徴量のスケーリングが必要です。</p>`,
    cam: { target: [ST.kmeans, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'kmcent', look: {}, scene: 'kmeans',
    fig: "クラスタを見つける重心",
  },
  {
    kicker: "A4.3 · IB コンピュータサイエンス HL", title: "分類器の評価", sub: "精度だけでは足りない",
    body: `
      <p class="lede">${Cm.n} 人に検査が行われ、そのうち ${Cm.pos} 人がその症状をもちます。<b>混同行列</b>は、実際のクラスと予測したクラスの組み合わせごとに数えます。</p>
      ${tbl(['', "予測 +", "予測 −"], [["実際 +", `TP ${Cm.tp}`, `FN ${Cm.fn}`], ["実際 −", `FP ${Cm.fp}`, `TN ${Cm.tn}`]])}
      <ul><li><b>正解率</b> = (TP + TN) ÷ 全体 = ${Cm.tp + Cm.tn} ÷ ${Cm.n} = ${pc(Cm.acc)}。</li>
        <li><b>適合率</b> = TP ÷ (TP + FP) = ${Cm.tp} ÷ ${Cm.tp + Cm.fp} = ${pc(Cm.prec)}。陽性とされた人のうち、本当にその症状をもつ人の割合。</li>
        <li><b>再現率</b> = TP ÷ (TP + FN) = ${Cm.tp} ÷ ${Cm.pos} = ${pc(Cm.rec)}。その症状をもつ人のうち、見つけられた人の割合。</li>
        <li><b>F1</b> = 2PR ÷ (P + R) = ${f3(Cm.f1)}。両方のバランスをとった 1 つの数です。</li></ul>
      <p>落とし穴があります。全員に<i>いいえ</i>と答える「モデル」の正解率は ${pc(Cm.lazy)} で、この検査より高いのに、だれも見つけていません。クラスに偏りがあるときは、適合率と再現率を見ます。どちらが大切かは、それぞれの誤りの代償によります。病気の見逃し（FN）か、誤報（FP）かです。</p>`,
    cam: { target: [ST.conf, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'cmcells', look: {}, scene: 'conf',
    fig: "百人の分類",
  },
  {
    kicker: "A4.3 · IB コンピュータサイエンス HL", title: "パーセプトロン", sub: "誤りから学習するニューロン",
    body: `
      <p class="lede"><b>パーセプトロン</b>は、入力の重みつき和にバイアスを足し、和が正なら 1、そうでなければ 0 を出力します（階段関数の<b>活性化</b>）。その決定境界 w₁x₁ + w₂x₂ + b = 0 は直線です。</p>
      <p>誤りを正すことで学びます。各例で、出力 y が間違っていれば、すべての重みが、学習率 × (目標 − y) × 入力 だけ動きます。</p>
      ${code(["w = [0.0, 0.0]; b = 0.0; lr = 0.1", "for x, t in data:", "    y = 1 if w[0]*x[0] + w[1]*x[1] + b > 0 else 0", "    w[0] += lr * (t - y) * x[0]", "    w[1] += lr * (t - y) * x[1]", "    b    += lr * (t - y)"])}
      <p>重みが 0 の状態から AND を学ぶと、最初の誤りは（1, 1） で、出力は 0 になります。すべての重みが 0.1 ずつ上がります。${Pe.epochs} 回のパスで ${Pe.updates} 回更新すると、w = (${Pe.w.join(', ')})、b = ${mn(Pe.b)} で、四つすべてを分類できます。和が正になるのは（1, 1） だけで、${f1(Pe.w[0] + Pe.w[1] + Pe.b)} になります。</p>
      <p>1 つのパーセプトロンは、直線でしかクラスを分けられません。XOR（入力のちょうど 1 つが 1 のとき 1）は、そのやり方では分けられません。隠れ層が必要です。</p>`,
    cam: { target: [ST.perc, 0.3, 0], az: -8, el: 6, dist: 24 }, lit: 'pline', look: {}, scene: 'perc',
    fig: "誤りによって動く境界",
  },
  {
    kicker: "A4.3 · IB コンピュータサイエンス HL", title: "ニューラルネットワーク", sub: "層、重み、活性化",
    body: `
      <p class="lede"><b>ニューラルネットワーク</b>は、ニューロンを層に積み重ねたもので、<b>入力層</b>、1 つ以上の<b>隠れ層</b>、<b>出力層</b>からなります。各ニューロンは z = Σ wᵢxᵢ + b を計算し、それを<b>活性化関数</b>に通します。</p>
      <p>活性化関数は、ネットワークが曲線に合わせられるようにする曲がりを加えます。隠れ層では <b>ReLU</b>(z) = max(0, z)、<b>シグモイド</b> σ(z) = 1 ÷ (1 + e<sup>−z</sup>) は出力を 0～1 に押しこめ、確率として読みます。これがないと、何層重ねても 1 本の直線になってしまいます。</p>
      <p>入力（${N.x.join(', ')}） の順伝播：</p>
      <ul><li>隠れ層 1: ${N.W1[0][0]} × ${N.x[0]} + ${N.W1[0][1]} × ${N.x[1]} + ${N.b1[0]} = ${N.z1[0]}。ReLU を通すと ${N.h[0]}。</li>
        <li>隠れ層 2: ${mn(N.W1[1][0])} × ${N.x[0]} + ${N.W1[1][1]} × ${N.x[1]} + ${N.b1[1]} = ${mn(N.z1[1])}。ReLU を通すと ${N.h[1]} で、黙ったままです。</li>
        <li>出力：${N.W2[0]} × ${N.h[0]} + (${mn(N.W2[1])}) × ${N.h[1]} + (${mn(N.b2)}) = ${N.z2}。σ(${N.z2}) = <b>${f3(N.y)}</b>。</li></ul>
      <p>このネットワークのパラメータは ${2 * 2 + 2 + 2 + 1} 個（重み 6 個、バイアス 3 個）です。大きなものには何十億個もあります。「深層」学習は、隠れ層が多いことを意味します。</p>`,
    cam: { target: [ST.net, -0.2, 0], az: -8, el: 6, dist: 30 }, lit: 'nlinks', look: {}, scene: 'net',
    fig: "順伝播を手で計算する",
  },
  {
    kicker: "A4.3 · IB コンピュータサイエンス HL", title: "勾配降下法と誤差逆伝播法", sub: "ネットワークが学習する仕組み",
    body: `
      <p class="lede">訓練とは、<b>損失</b>（訓練データでの誤差）が小さくなる重みを選ぶことです。<b>勾配降下法</b>は、それを一歩ずつ行います。各重みについて損失の傾きを求め、重みを下り坂のほうへ少し動かします。</p>
      <p>重み 1 つ、損失 L(w) = (w − 3)² + 1、傾き 2(w − 3)、学習率 ${G.lr}、w = ${mn(G.w0)} から出発します。</p>
      ${tbl(['step', ...G.ws.map((_, i) => i)], [['w', ...G.ws.map(mn)], ['loss', ...G.Ls]])}
      <p>最初のステップ：傾き 2(−1 − 3) = −8 なので、w = −1 − ${G.lr} × (−8) = ${G.ws[1]}。最小値の近くでは傾きがなだらかになり、ステップは小さくなります。学習率が大きすぎると行き過ぎます。1.1 では、w は ${G.big.map(mn).join(' → ')} となり、発散します。</p>
      <p><b>誤差逆伝播法</b>は、ネットワークのすべての重みの傾きを一度に求めます。順伝播のあと、出力の誤差を層ごとに後ろへ伝え、連鎖律によって、各重みが誤差にどれだけ関わっているかに変えます。そして、すべての重みが勾配降下法の 1 ステップを進みます。訓練データの<b>エポック</b>を何度も繰り返すと、損失が下がります。</p>`,
    cam: { target: [ST.gd, 0.2, 0], az: -8, el: 6, dist: 25 }, lit: 'gball', look: {}, scene: 'gd',
    fig: "損失曲線を下る歩み",
  },
  {
    kicker: "A4.3 · IB コンピュータサイエンス HL", title: "畳み込みニューラルネットワーク", sub: "画像から特徴を見つけるフィルタ",
    body: `
      <p class="lede">1 枚の写真には何百万もの画素があります。それぞれをすべてのニューロンにつなぐと、何十億もの重みが必要になります。<b>畳み込みニューラルネットワーク</b>（CNN）は、そのかわりに小さなフィルタ（<b>カーネル</b>）を画像の上で滑らせ、同じ少数の重みをどこでも使い回します。</p>
      <p>図の 3 × 3 のカーネルは、左の列に −1、右の列に +1 をもちます。画像が左から右へ明るくなるところ、つまり縦のエッジで反応します。最初のウィンドウでは和が ${Cn.fm[0][0]} です（0 でない画素は、+1 の下にある 1 だけ）。1 列右へ進むと、エッジをまたいで ${Cn.fm[0][1]} になります。</p>
      <ul><li><b>畳み込み</b>: 16 か所のウィンドウ位置から 4 × 4 の<b>特徴マップ</b>ができ、次に ReLU を通します。</li>
        <li><b>プーリング</b>: 2 × 2 の最大プーリングは、各ブロックの最大値（${Cn.pool.flat().join(', ')}）を残し、マップを小さくして、小さなずれを許します。</li>
        <li>最後の<b>全結合層</b>は、最終的な特徴マップをクラスのスコアに変えます。</li></ul>
      <p>カーネルは人が設計するのではなく、重みであり、誤差逆伝播法で学習されます。初めの層はエッジを学び、あとの層はそれを組み合わせて形や物体にします。CNN は、画像認識、医療画像、自動運転の認識を支えています。</p>`,
    cam: { target: [ST.cnn - 0.8, 0.0, 0], az: -8, el: 6, dist: 29 }, lit: 'cker', look: {}, scene: 'cnn',
    fig: "カーネルが見つけたエッジ",
  },
  {
    kicker: "A4.3 · IB コンピュータサイエンス HL", title: "強化学習", sub: "エージェント、報酬、方策",
    body: `
      <p class="lede"><b>強化学習</b>では、<b>エージェント</b>が<b>環境</b>の中で行動し、<b>状態</b>の間を移って<b>報酬</b>を受け取ります。だれも正解を与えません。エージェントは、時間をかけて最も多くの報酬を得る<b>方策</b>（各状態でどの行動をとるか）を学びます。</p>
      <p><b>Q 学習</b>は、表 Q(s, a) をもちます。状態 s での行動 a の、将来の報酬の期待値です。各ステップのあと、その項目を、報酬に、次の状態の最良の価値を割り引いたものを足した値へ、少し近づけます。</p>
      ${code(["Q[s][a] += alpha * (r + gamma * max(Q[s2]) - Q[s][a])"])}
      <p>ここでは α = ${Q.a}、γ = ${Q.g} で、セル ${Q.goal} に着くと ${Q.r} をもらいます。エピソード 1: Q(2, right) = 0 + ${Q.a} × (${Q.r} − 0) = ${f2(Q.hist[0].Q[2][1])}。エピソード 2: Q(1, right) = ${Q.a} × (0 + ${Q.g} × ${f2(Q.hist[0].Q[2][1])}) = ${f2(Q.hist[1].Q[1][1])}。価値は、1 エピソードにつき 1 セルずつ後ろへ広がります。${Q.episodes} エピソード後には、Q(·, right) = ${Q.hist[Q.episodes - 1].Q.slice(0, Q.goal).map(q => f2(q[1])).join(', ')} になります。</p>
      <p>貪欲方策は、各状態でより大きな Q を選びます。どこでも right です。実際のエージェントは、<b>探索</b>（行動を試す）と<b>活用</b>（知っていることを使う）の釣り合いをとります。たとえば、割合 ε の確率でランダムに行動します。</p>`,
    cam: { target: [ST.rl, 0.4, 0], az: -8, el: 6, dist: 31 }, lit: 'rlq', look: {}, scene: 'rl',
    fig: "報酬から逆向きに広がる価値",
  },
  {
    kicker: "A4.3 · IB コンピュータサイエンス HL", title: "遺伝的アルゴリズム", sub: "選択、交叉、突然変異による探索",
    body: `
      <p class="lede"><b>遺伝的アルゴリズム</b>は、進化をまねて、よい解を探します。解の候補は符号化され（ここでは ${Ga.bits} ビットの文字列）、<b>適応度関数</b>（ここでは単に 1 の個数で、最良は ${Ga.bits}）で採点されます。</p>
      <ol><li><b>選択</b>: 適応度の高い個体ほど親になりやすいです（ここでは、ランダムに選んだ 2 つのうち、より適応度の高いほう）。</li>
        <li><b>交叉</b>: 子は、一方の親の前半と、他方の親の後半をもらいます。${bits(Ga.ex.p1)} と ${bits(Ga.ex.p2)} を ${Ga.ex.cut} ビット目のあとで切ると、${bits(Ga.ex.child)} になります。</li>
        <li><b>突然変異</b>: 各ビットが小さな確率（${Ga.bits} 分の 1）で反転し、多様性を加えます。ここでは ${Ga.ex.flips.map(i => i + 1).join(' and ')} ビット目が反転して ${bits(Ga.ex.mut)} になり、適応度は ${Ga.fit(Ga.ex.mut)} です。</li>
        <li>新しい<b>世代</b>で繰り返します。最良の個体は残されます（エリート保存）。</li></ol>
      ${tbl(['generation', ...Ga.best.map((_, i) => i + 1)], [['best', ...Ga.best], ['mean', ...Ga.mean.map(f2)]])}
      <p>遺伝的アルゴリズムは、探索空間がきわめて大きく、たどれる傾きがない問題（時間割、経路、設計）に向きます。よい答えは出るが、最良とは限らず、うまく選んだ適応度関数に左右されます。</p>`,
    cam: { target: [ST.ga - 0.4, 0.2, 0], az: -8, el: 6, dist: 25 }, lit: 'gpop', look: {}, scene: 'ga',
    fig: "進化する個体群",
  },
];

const n = (s, k) => M.U(s, k);
export const PLATES = {
  tnodes: { text: "ニューロン。それぞれが重みつきの入力を足し、活性化を適用します。", facts: () => [['layers', '2 – 2 – 1']] },
  tlinks: { text: "結合。それぞれが、運ぶ値に重みをかけます。", facts: () => [['weights', 6], ['biases', 3]] },
  craw: { text: "入力されたままの調査の行。クリーニングの前と後。", facts: () => [['raw', M.RAW.length], ['kept', C.out.length], ['corrected', C.fixed]] },
  crules: { text: "クリーニングのルールを順に適用。", facts: () => [['duplicates', 1], ['units', 1], ['impossible', 1], ['missing', 1]] },
  sraw: { text: "身長（センチメートル）。", facts: () => [['min', S.min], ['max', S.max], ['mean', f2(S.mean)]] },
  smm: { text: "最小–最大：(x − min) ÷ (max − min)。", facts: () => C.out.map((r, i) => [r.name, f3(S.mm[i])]) },
  sz: { text: "z スコア：(x − mean) ÷ σ。", facts: () => C.out.map((r, i) => [r.name, mn(f2(S.z[i]))]) },
  ppts: { text: "2 つの相関した特徴量をもつ 8 個の点。", facts: () => [['mean', `(${f2(P.mx)}, ${f2(P.my)})`]] },
  paxis: { text: "第 1 主成分。分散が最も大きい方向。", facts: () => [['angle', `${f1(P.deg)}°`], ["保たれる分散", pc(P.kept)]] },
  pproj: { text: "各点が 1 つの数に置き換わります。軸に沿った位置です。", facts: () => P.score.slice(0, 4).map((v, i) => [`point ${i + 1}`, mn(f2(v))]) },
  rpts: { text: "練習時間とテストの点数。", facts: () => [['students', R.x.length], ["平均点", f2(R.my)]] },
  rline: { text: "最小二乗直線。", facts: () => [['intercept', f2(R.a)], ['slope', f3(R.b)]] },
  rres: { text: "残差（赤）と、平均からの偏差（青）。", facts: () => [["SS res", f2(R.ssr)], ["SS tot", f2(R.sst)], ['r²', f3(R.r2)]] },
  kpts: { text: "訓練用の顧客。各特徴量を 0～1 にスケーリングしてあります。", facts: () => K.train.map((t, i) => [K.names[i], `${t[0]}, ${money(t[1])}`]) },
  kq: { text: "分類する顧客。", facts: () => [['age', K.q[0]], ['income', money(K.q[1])]] },
  knear: { text: "最近傍が決める（k = 1）。", facts: s => { const m = M.knnAt(n(s, 'knn')); return [['features', m.s > 0.5 ? 'scaled' : 'raw'], ['nearest', K.names[m.near]]]; } },
  troot: { text: "重みつきジニ不純度が最も低い質問。", facts: () => [["根のジニ不純度", f2(T.root)], ["分割後", f3(sp[T.best].w)]] },
  tleaves: { text: "葉。それぞれが多数派のクラスを予測します。", facts: () => [['yes', T.leafY ? 'pass' : 'fail'], ['no', T.leafN ? 'pass' : 'fail'], ['right', `${T.right}/${T.rows.length}`]] },
  trows: { text: "木をたどって振り分けられる訓練用の生徒。", facts: () => [['passed', T.pass], ['failed', T.rows.length - T.pass]] },
  kmpts: { text: "ラベルのない点。最も近い重心の色がつきます。", facts: () => [['points', Km.pts.length]] },
  kmcent: { text: "重心。それぞれが、その点の平均へ動きます。", facts: s => { const t = Km.it[Math.min(Km.n - 1, M.kmAt(n(s, 'kmeans')).k + 1)]; return t.c.map((c, k) => [`centroid ${k + 1}`, `(${c.map(f2).join(', ')})`]); } },
  cmcells: { text: "予測クラス別の実際のクラス。", facts: () => [['accuracy', pc(Cm.acc)], ['precision', pc(Cm.prec)], ['recall', pc(Cm.rec)]] },
  cmpeople: { text: "検査を受けた人。赤はその症状をもちます。", facts: () => [['tested', Cm.n], ['positive', Cm.pos]] },
  ppoints: { text: "4つの AND の例。", facts: () => Pe.data.map(d => [`(${d[0]}, ${d[1]})`, d[2]]) },
  pline: { text: "w1·x1 + w2·x2 + b = 0 となる場所。", facts: s => { const h = Pe.hist[M.percAt(n(s, 'perc')).k]; return [['w1', f1(h.w[0])], ['w2', f1(h.w[1])], ['b', mn(f1(h.b))]]; } },
  nnodes: { text: "入力（1, 2） に対するニューロンとその値。", facts: () => [['hidden', N.h.join(', ')], ['output', f3(N.y)]] },
  nlinks: { text: "各結合の重み。", facts: () => [["入力 → 隠れ層", N.W1.flat().map(mn).join(', ')], ["隠れ層 → 出力", N.W2.map(mn).join(', ')]] },
  gcurve: { text: "重みの各値に対する損失。", facts: () => [['minimum', "w = 3, L = 1"]] },
  gball: { text: "現在の重み、坂を下っていく。", facts: s => { const k = M.gdAt(n(s, 'gd')).k; return [['w', mn(G.ws[k])], ['loss', G.Ls[k]]]; } },
  cimg: { text: "6 × 6 のグレースケール画像。値が低いと暗く、高いと明るいです。", facts: () => [['pixels', 36]] },
  cker: { text: "カーネル。下にある 9 個の画素に重みをかけ、足し合わせます。", facts: () => [['weights', "各行で −1 0 +1"]] },
  cfm: { text: "特徴マップ。エッジのあるところで大きいです。", facts: () => [['size', '4 × 4'], ['largest', Math.max(...Cn.fm.flat())]] },
  cpool: { text: "2 × 2 の最大プーリング。", facts: () => [['values', Cn.pool.flat().join(', ')]] },
  rlcells: { text: "通路：状態 0 から 3。", facts: () => [["ゴールでの報酬", Q.r]] },
  rlagent: { text: "右に動いて探索するエージェント。", facts: s => [['episode', M.rlAt(n(s, 'rl')).e + 1]] },
  rlq: { text: "ここまでに学習した Q(s, right)。", facts: s => M.qAfter(M.rlAt(n(s, 'rl')).k).slice(0, Q.goal).map((v, i) => [`Q(${i}, right)`, f2(v)]) },
  gpop: { text: "集団。各行が、ビット列の候補です。", facts: s => { const g = M.gaAt(n(s, 'ga')).g; return [['generation', g + 1], ['best', Ga.best[g]]]; } },
  gfit: { text: "適応度：1のビットの数。", facts: s => { const g = M.gaAt(n(s, 'ga')).g; return [['mean', f2(Ga.mean[g])]]; } },
};
