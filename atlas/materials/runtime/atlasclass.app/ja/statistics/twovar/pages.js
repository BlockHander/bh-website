// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const F = M.FEMUR, L = M.LS, C = M.CAT;
const A1 = L.a.toFixed(1), B2 = L.b.toFixed(2), R2 = L.r.toFixed(2), R3 = L.r.toFixed(3);
// the femur data, in two rows of seven pairs
const half = F.n / 2;
const femurTable = [0, half].map(o => `<table class="data"><tr><th>大腿骨 (cm)</th>${F.x.slice(o, o + half).map(v => `<td>${v.toFixed(1)}</td>`).join('')}</tr><tr><th>身長 (cm)</th>${F.y.slice(o, o + half).map(v => `<td>${v.toFixed(1)}</td>`).join('')}</tr></table>`).join('');
// the two-way table, with its totals
const twoWay = `<table class="data"><tr><th></th>${C.cols.map(c => `<th>${c}</th>`).join('')}<th>合計</th></tr>
  ${C.rows.map((r, i) => `<tr><th>${r}</th>${C.n[i].map(v => `<td>${v}</td>`).join('')}<td>${M.ROWT[i]}</td></tr>`).join('')}
  <tr><th>合計</th>${M.COLT.map(v => `<td>${v}</td>`).join('')}<td>${M.TOT}</td></tr></table>`;
const condTable = `<table class="data"><tr><th></th>${C.cols.map(c => `<th>${c}</th>`).join('')}</tr>
  ${C.rows.map((r, i) => `<tr><th>${r}</th>${M.COND[i].map(v => `<td>${pc(v)}</td>`).join('')}</tr>`).join('')}
  <tr><th>全体</th>${M.MARG.map(v => `<td>${pc(v)}</td>`).join('')}</tr></table>`;
const K = M.KINDS, XF = M.XFITS, XK = M.XP.keys;
const PRED = M.yhat(M.PRED.x), FAR = M.yhat(M.PRED.far);
const RX = F.x[M.RMAX], RY = F.y[M.RMAX], RYH = M.yhat(RX);
const LG = M.FIT_LOG, LA = LG.a.toFixed(3), LB = LG.b.toFixed(4);

export const PAGES = [
  {
    kicker: "第2章", title: "2変数データの探索", sub: "散布図と最小二乗直線",
    body: `
      <p class="lede">個体ごとに2つのものを測定する：一方から他方について何がわかり、それはどのくらいか。</p>
      <p>法医学者は、1本の骨から人の身長を推定する。この図は、${F.n} 人の成人について大腿骨（太ももの骨）の長さを身長に対してプロットしたものだ。背の高い人ほど大腿骨が長く、点は直線の近くに並ぶ。</p>
      <p>どの直線がよいか。点の間に引いた試行の直線は、各点から<b>残差</b>（赤）だけ外れる。各残差を二乗して（赤い正方形）、その面積を合計する。試行の直線を回すと総面積は変わる。<b>最小二乗直線</b>とは、これを最小にする直線で、ここでは <i>ŷ</i> = ${A1} + ${B2}<i>x</i>、総面積は ${M.SSE.toFixed(0)} cm² である。</p>
      <p>この章はまずカテゴリカル変数（分割表、棒グラフ、条件付き百分率）から始め、次に散布図を説明し、<b>相関係数</b> <i>r</i> で直線的な関連の強さを測り、最小二乗直線を当てはめて確かめ、1つの異常な点や曲線がそれにどう影響するかを考える。</p>
    `,
    cam: { target: [ST.fit - 0.2, 0.3, 0], az: -4, el: 4, dist: 54 }, lit: 'squares', look: {}, scene: 'fit',
    fig: "最小二乗直線",
  },
  {
    kicker: '2.1', title: "変数は関連しているか？", sub: "パターンか、偶然か？",
    body: `
      <p class="lede">一方の変数の値がわかると、もう一方の値について何かがわかるとき、2つの変数は<b>関連</b>しているという。</p>
      <p>統計学は、ばらつきについての問いから始まる。大腿骨が長い成人は、背が高い傾向があるだろうか。生徒の通学手段は、住んでいる場所によって違うだろうか。どの問いも、同じ個体について測定した2つの変数を組にしている。</p>
      <p>データは必ずばらつくので、偶然だけでもパターンが現れることがある。この図はそれを確かめる。左は実際の組で、<i>r</i> = ${R2}。右は、同じ ${F.n} 人の身長を同じ ${F.n} 本の大腿骨の間で無作為に何度もシャッフルしたものだ。シャッフルすると本当の関連は壊れるので、残ったパターンは偶然によるものである。</p>
      <p>下には、${M.SHUF.k} 回のシャッフルそれぞれの相関を示す。0 のまわりに散らばり、最も遠いものは ${f(M.SHUF_R[M.SHUF_R.map(Math.abs).indexOf(M.SHUF_MAX)])} である。実際の ${R2} はそのすべてより外側にある。これほど強いパターンを、偶然だけで説明するのはもっともらしくない。</p>
      <p>これが、この科目全体の考え方を小さくしたものである。偶然だけなら何が起こるかを問い、データがそれに似ているかを見る。後の単元で、これを正確にする。</p>
    `,
    cam: { target: [ST.shuffle + 0.1, 0, 0], az: -3, el: 3, dist: 50 }, lit: 'shuffled', look: {}, scene: 'shuffle',
    fig: "実際の組と、シャッフルした組",
  },
  {
    kicker: '2.2', title: "2つのカテゴリカル変数", sub: "分割表と棒グラフ",
    body: `
      <p class="lede"><b>分割表</b>（2元表）は、2つのカテゴリカル変数の各組み合わせに入る個体を数える。</p>
      <p>${M.TOT} 人の生徒に、住んでいる場所と、ふだんの通学手段をたずねた：</p>
      ${twoWay}
      <p>端にある合計は<b>周辺</b>度数で、それぞれの変数だけを見たものだ。場所に関係なく、${M.TOT} 人のうち ${M.COLT[2]} 人が車で通学している。</p>
      <p><b>並べた棒グラフ</b>（左）は度数を描く。読み取りやすいが、グループの大きさが違うと比べにくい。郊外の生徒は ${M.ROWT[1]} 人いるが、農村の生徒は ${M.ROWT[2]} 人しかいないので、度数では誤解しやすい。</p>
      <p><b>帯グラフ</b>（右）はそれを解決する。各グループが高さ 100% の1本の棒になり、そのグループの生徒の割合に切り分けられる。農村の生徒が車で来る割合は ${pc(M.COND[2][2])}、都市の生徒は ${pc(M.COND[0][2])} である。<b>モザイク図</b>（2.3）では、各棒の幅もグループの大きさに合わせる。</p>
      <p>どちらの変数で棒を分けるかは、問いで決める。場所ごとの通学手段を比べたいなら、場所ごとに棒を作る。</p>
    `,
    cam: { target: [ST.table - 7.6, 1.8, 0], az: -8, el: 8, dist: 48 }, lit: 'sideby', look: {}, scene: 'table',
    fig: "度数と割合",
  },
  {
    kicker: '2.3', title: "同時・周辺・条件付き", sub: "3種類の相対度数",
    body: `
      <p class="lede">相対度数は、度数を合計で割ったものです。どの合計で割るかによって、意味が変わります。</p>
      <ul>
        <li><b>同時</b>：1つのセルを表全体の合計で割ったもの。${M.TOT}人の生徒のうち${C.n[2][2]}人が地方在住で車で来ます：${C.n[2][2]}/${M.TOT} = ${pc(M.JOINT[2][2], 1)}。</li>
        <li><b>周辺</b>：行または列の合計を表全体の合計で割ったもの。全生徒の ${M.COLT[2]}/${M.TOT} = ${pc(M.MARG[2])} が車で来ます。</li>
        <li><b>条件付き</b>：セルをその行または列の合計で割ったもの。地方の生徒のうち、${C.n[2][2]}/${M.ROWT[2]} = ${pc(M.COND[2][2])} が車で来ます。車で来る生徒のうち、${C.n[2][2]}/${M.COLT[2]} = ${pc(M.COLCOND[2][2], 1)} が地方在住です。</li>
      </ul>
      <p>最後の2つは異なります。「地方の生徒のうち車の割合」と「車の生徒のうち地方の割合」は、異なる合計で割ります。<i>のうち</i>や<i>とき</i>のあとに述べられた集団に注目しましょう。その合計が分母です。</p>
      <p><b>モザイク図</b>は3つすべてを一度に示します。各列の幅はその場所の周辺の割合、各ブロックの高さはその場所の中での条件付きの割合なので、各ブロックの面積は同時の割合になります。地方・車のブロックは、モザイク全体の ${pc(M.JOINT[2][2], 1)} です。</p>`,
    cam: { target: [ST.table + 2.6, 1.8, 0], az: 6, el: 8, dist: 46 }, lit: 'mosaic', look: {}, scene: 'table',
    fig: "面積は同時の割合",
  },
  {
    kicker: '2.3', title: "カテゴリカル変数どうしの関連", sub: "条件付き分布を比べる",
    body: `
      <p class="lede">一方の変数の条件付き分布が、もう一方の変数のカテゴリーごとに異なるとき、2つのカテゴリカル変数には関連があります。</p>
      <p>地域ごとの、また全生徒をまとめた場合の、通学手段の条件付き分布：</p>
      ${condTable}
      <p>通学手段が地域に依存しないなら、どの行も「全体」の行と一致し、積み上げ棒グラフは同じ高さで区切られるはずです。実際はそうではありません。車の割合は、都市部の ${pc(M.COND[0][2])} から郊外の ${pc(M.COND[1][2])}、田舎の ${pc(M.COND[2][2])} へと上がり、徒歩・自転車は ${pc(M.COND[0][0])} から ${pc(M.COND[2][0])} へと下がります。生徒の住んでいる場所と通学手段には関連があります。</p>
      <p>比べるのは度数ではなく<b>割合</b>です。郊外の車通学者 ${C.n[1][2]} 人は田舎の ${C.n[2][2]} 人より多いですが、車で通学する生徒の割合は郊外のほうが小さくなっています。</p>
      <p>データ上の関連は、因果関係の証明にはなりません。田舎に住んでいること自体が車通学の原因とは限りません。表にない変数である通学距離が、その大部分を説明しているかもしれません。第8章では、このような差が偶然で起こりうるかを検定します（χ² 検定）。</p>`,
    cam: { target: [ST.table - 3.1, 1.8, 0], az: -3, el: 6, dist: 34 }, lit: 'segmented', look: {}, scene: 'table',
    fig: "棒の分かれ方は同じか？",
  },
  {
    kicker: '2.4', title: "散布図", sub: "方向・形・強さ・特異な特徴",
    body: `
      <p class="lede"><b>散布図</b>は、同じ個体について測定した2つの量的変数を、1個体につき1点で表します。</p>
      <p><b>説明変数</b>は <i>x</i> 軸にとります。説明または予測するほうの変数です。<b>応答変数</b>は <i>y</i> 軸にとります。結果にあたる変数です。ここでは大腿骨の長さが身長を説明します。</p>
      ${femurTable}
      <p>散布図は、次の4つの特徴を、文脈に沿って述べます：</p>
      <ul>
        <li><b>方向</b>：正（<i>x</i> が大きいほど <i>y</i> も大きい）、負、またはどちらでもない。</li>
        <li><b>形</b>：直線的、曲線的、またはいくつかのかたまり。</li>
        <li><b>強さ</b>：点がその形にどれだけ近く従うか。強い、中程度、弱い。</li>
        <li><b>特異な特徴</b>：外れ値、空白部分、かたまり。</li>
      </ul>
      <p>ここでは、これらの成人について、大腿骨の長さと身長のあいだに強い正の直線的な関連があり、明らかな外れ値はありません。小さな図は、ほかのパターンを示しています。より弱い負の関連、強い曲線、そして関連なしです。</p>`,
    cam: { target: [ST.kinds - 3.5, 0.3, 0], az: -3, el: 3, dist: 62 }, lit: 'femur', look: {}, scene: 'kinds',
    fig: "述べるべき4つの特徴",
  },
  {
    kicker: '2.5', title: "相関", sub: "直線的な関連の強さを、数値で表す",
    body: `
      <p class="lede"><b>相関係数</b> <i>r</i> は、2つの量的変数のあいだの直線的な関連の方向と強さを表します。</p>
      <div class="eq">${tex(String.raw`r = \frac{1}{n-1}\sum \left(\frac{x_i-\bar x}{s_x}\right)\left(\frac{y_i-\bar y}{s_y}\right)`)}</div>
      <p>各変数を標準化します。<i>z<sub>x</sub></i> と <i>z<sub>y</sub></i> は、値が平均から標準偏差いくつ分離れているかを表します。平均での線が、グラフを4つの象限に分けます。右上（または左下）の点では積 <i>z<sub>x</sub>z<sub>y</sub></i> が正で、赤い長方形になります。左上または右下では負で、青になります。</p>
      <p>符号つきの面積を足し合わせ、<i>n</i> − 1 で割ります。大腿骨のデータでは、${F.n} 個の積の和は ${M.PROD_SUM.toFixed(3)} で、${M.PROD_SUM.toFixed(3)}/${F.n - 1} = ${R3} です。面積のほとんどが赤です。強い正の関連です。</p>
      <p><i>r</i> は −1 から 1 のあいだの値をとります。符号が方向、大きさが強さです。±1 に近いほど点は直線に近く並び、0 に近いと<i>直線的な</i>パターンはありません。文脈の中で解釈しましょう。<i>r</i> = ${R2} は、大腿骨の長さと身長のあいだに強い正の直線的な関連があることを示します。</p>
      <p>試験では、電卓で <i>r</i> を求めます。その意味を理解しておきましょう。</p>`,
    cam: { target: [ST.corr - 2.4, 0, 0], az: -3, el: 3, dist: 42 }, lit: 'products', look: {}, scene: 'corr',
    fig: "積の和をとる",
  },
  {
    kicker: '2.5', title: "r が示さないこと", sub: "直線的な関連のみ、外れ値に敏感、因果関係ではない",
    body: `
      <p class="lede"><i>r</i> は、直線的なパターンの要約です。まず必ず散布図を見ましょう。</p>
      <ul>
        <li><b>直線的な関連のみ。</b>赤い図は強い曲線的な関係をもちますが、<i>r</i> = ${f(K.curved.r)} です。<i>r</i> が 0 に近いことは、<i>直線的な</i>関連がないことを意味し、関連がないことではありません。また、<i>r</i> が大きくても、直線が適切な形だとは限りません。</li>
        <li><b>単位なし。</b>どちらかの変数の単位を変えても <i>r</i> は変わりません。大腿骨をインチで測っても、<i>r</i> は ${M.R_IN.toFixed(3)} のままです。<i>x</i> と <i>y</i> を入れ替えても変わりません。</li>
        <li><b>頑健ではない。</b>平均と同じように、<i>r</i> も1つの外れた点で大きく動くことがあります（2.9）。</li>
        <li><b>因果関係ではない。</b>強い相関があっても、<i>x</i> を変えると <i>y</i> が変わるとは限りません。<b>潜在変数</b>が両方を動かしているかもしれません（アイスクリームの売上と水難事故は、どちらも夏の暑さで増えます）。また、関係が逆向きの場合もあります。因果関係を示せるのは、うまく設計された実験だけです（第3章）。</li>
      </ul>
      <p>4つの小さな図：${K.pos.name}、<i>r</i> = ${f(K.pos.r)}；${K.neg.name}、<i>r</i> = ${f(K.neg.r)}；${K.curved.name}、<i>r</i> = ${f(K.curved.r)}；${K.none.name}、<i>r</i> = ${f(K.none.r)}。</p>`,
    cam: { target: [ST.kinds + 1.8, 0.1, 0], az: 0, el: 3, dist: 37 }, lit: 'curved', look: {}, scene: 'kinds',
    fig: "強い関係なのに r が0に近い",
  },
  {
    kicker: '2.6', title: "線形回帰モデル", sub: "x から y を予測する直線",
    body: `
      <p class="lede"><b>回帰直線</b>は、応答変数 <i>y</i> が説明変数 <i>x</i> に応じてどう変わるかをモデル化し、与えられた <i>x</i> に対する <i>y</i> を予測します。</p>
      <div class="eq">${tex(String.raw`\hat y = a + bx = ${A1} + ${B2}\,x`)}</div>
      <p><i>ŷ</i>（y ハット）は観測値ではなく<b>予測</b>値です。ハットを忘れずに書きましょう。<i>b</i> は傾き、<i>a</i> は <i>y</i> 切片です。モデルは文脈に沿って書きます。予測される身長 = ${A1} + ${B2}（大腿骨の長さ）。</p>
      <p><b>予測。</b>大腿骨が ${M.PRED.x.toFixed(1)} cm のとき、<i>ŷ</i> = ${A1} + ${B2}(${M.PRED.x.toFixed(1)}) = ${PRED.toFixed(1)} cm です。これは、その大腿骨の長さをもつ成人についてモデルが与える平均の身長です。個々の人は、これより高いことも低いこともあります。</p>
      <p><b>外挿</b>とは、データの <i>x</i> の範囲の外で予測することです。ここでは ${M.XR[0].toFixed(1)} から ${M.XR[1].toFixed(1)} cm が範囲です。その外では直線を裏づける根拠がなく、形が変わるかもしれません。子どもの大腿骨 ${M.PRED.far.toFixed(0)} cm からは <i>ŷ</i> = ${FAR.toFixed(1)} cm となりますが、これは成人だけで作ったモデルによるものです。図では、点がデータの範囲から外れると灰色になります。</p>`,
    cam: { target: [ST.line, 0.1, 0], az: -3, el: 3, dist: 40 }, lit: 'predict', look: {}, scene: 'line',
    fig: "直線まで上がり、ŷ まで横へ",
  },
  {
    kicker: '2.7', title: "残差", sub: "直線が捉えきれないものと、残差プロット",
    body: `
      <p class="lede"><b>残差</b>とは、観測値から予測値を引いたものです。点が直線よりどれだけ上または下にあるかを表します。</p>
      <div class="eq">${tex(String.raw`\text{residual} = y - \hat y`)}</div>
      <p>大腿骨が ${RX.toFixed(1)} cm の成人の身長は ${RY.toFixed(1)} cm です。直線による予測は ${RYH.toFixed(1)} cm なので、残差は ${RY.toFixed(1)} − ${RYH.toFixed(1)} = ${f(RY - RYH, 1)} cm で、予測より ${f(RY - RYH, 1)} cm 高いことになります。残差が負なら、直線が過大に見積もったということです。最小二乗直線では、残差の和は 0 になります。</p>
      <p><b>残差プロット</b>は、各残差を <i>x</i>（または <i>ŷ</i>）に対してグラフにしたものです。図では、各残差が散布図から下のプロットへと降りていきます。直線が 0 の位置に水平に置かれた形です。</p>
      <ul>
        <li><b>パターンなし</b>で、0 のまわりに均等に散らばる：線形モデルが適切です。大腿骨のデータはこの場合です。</li>
        <li>残差が<b>曲線</b>を描く：関係は線形ではなく、別の形のほうがよく合います（2.9）。</li>
        <li><b>扇形</b>で、<i>x</i> とともにばらつきが大きくなる：<i>x</i> が大きいほど予測の精度が下がります。</li>
      </ul>
      <p>残差プロットでは直線の傾向が取り除かれているため、散布図よりも、残ったパターンがはっきり見えます。</p>`,
    cam: { target: [ST.resid, 0.5, 0], az: -3, el: 3, dist: 44 }, lit: 'residplot', look: {}, scene: 'resid',
    fig: "水平に置いた直線",
  },
  {
    kicker: '2.8', title: "最小二乗回帰", sub: "残差の二乗和を最小にする直線",
    body: `
      <p class="lede"><b>最小二乗回帰直線</b>は、残差の二乗和をできるだけ小さくする直線です。</p>
      <p>右の図は、各傾き（平均点を通る各直線）に対する残差の二乗和です。放物線になり、<i>b</i> = ${B2} で最小になります。ほかの傾きでは、合計はそれより大きくなります。</p>
      <div class="eq">${tex(String.raw`b = r\,\frac{s_y}{s_x} = ${R3}\cdot\frac{${L.sy.toFixed(3)}}{${L.sx.toFixed(3)}} = ${L.b.toFixed(3)} \qquad a = \bar y - b\bar x = ${L.my.toFixed(2)} - ${L.b.toFixed(3)}(${L.mx.toFixed(2)}) = ${L.a.toFixed(1)}`)}</div>
      <p>したがって、直線は必ず (<i>x̄</i>, <i>ȳ</i>) = (${L.mx.toFixed(2)}, ${L.my.toFixed(2)}) を通り、傾きの符号は <i>r</i> の符号と同じです。<i>x</i> が標準偏差1つ分増えると、<i>y</i> は標準偏差 <i>r</i> 個分の増加と予測されます。これは1より小さく、「平均への回帰」です。</p>
      <p><b>解釈。</b>傾き：大腿骨の長さが 1 cm 長くなるごとに、予測される身長は約 ${B2} cm 高くなります。切片：大腿骨が 0 cm の成人の予測身長は ${A1} cm になりますが、これは外挿であり、ここでは意味をもちません。切片にはよくあることです。</p>
      <p><i>x</i> を <i>y</i> に回帰すると、別の直線になります。応答変数は説明変数から予測し、逆にはしません。</p>`,
    cam: { target: [ST.fit + 0.4, 0.2, 0], az: 4, el: 4, dist: 52 }, lit: 'sse', look: {}, scene: 'fit',
    fig: "最小二乗の傾きで最小になる",
  },
  {
    kicker: '2.8', title: "r² と s", sub: "直線のあてはまりの良さと、予測が通常どれくらいずれるか",
    body: `      <p class="lede">直線による予測がどれだけ良いかは、2つの数値で表せます。<b>決定係数</b> <i>r</i><sup>2</sup> と、<b>残差の標準偏差</b> <i>s</i> です。</p>
      <p>ソフトウェアは回帰直線を次のように出力します。</p>
      <table class="data"><tr><th>Predictor</th><th>Coef</th><th>SE Coef</th></tr><tr><td>Constant</td><td>${L.a.toFixed(3)}</td><td>${M.SE_A.toFixed(3)}</td></tr><tr><td>Femur</td><td>${L.b.toFixed(4)}</td><td>${L.seB.toFixed(4)}</td></tr></table>
      <p class="data">S = ${L.s.toFixed(4)} &ensp; R-sq = ${pc(L.r2, 1)}</p>
      <p><i>a</i> は Constant の行、<i>b</i> は説明変数の行から読みとります。<i>ŷ</i> = ${A1} + ${B2}<i>x</i>。(SE Coef は第9章で扱います。)</p>
      <p><b><i>r</i><sup>2</sup></b> = ${pc(L.r2, 1)}：直線を使わないとき、身長の <i>ȳ</i> からの偏差の2乗和は ${M.SST.toFixed(0)} cm² です。直線のまわりでは ${M.SSE.toFixed(0)} です。直線はそのうち 1 − ${M.SSE.toFixed(0)}/${M.SST.toFixed(0)} = ${pc(L.r2, 1)} を取り除きます。文脈で言うと、身長の変動のおよそ ${pc(L.r2, 1)} が、大腿骨の長さとの線形モデルで説明されます。</p>
      <p><b><i>s</i></b> = ${L.s.toFixed(2)} cm。残差から求めます(<i>n</i> − 2 で割ります)。</p>
      <div class="eq">${tex(String.raw`s = \sqrt{\frac{\sum (y_i - \hat y_i)^2}{n-2}} = \sqrt{\frac{${M.SSE.toFixed(1)}}{${F.n - 2}}} = ${L.s.toFixed(2)}\ \text{cm}`)}</div>
      <p>文脈で言うと、実際の身長は、直線の予測する身長から typically 約 ${L.s.toFixed(1)} cm ずれます。青い帯は <i>ŷ</i> ± <i>s</i> です。</p>`,
    cam: { target: [ST.line, 0.1, 0], az: 3, el: 3, dist: 40 }, lit: 'band', look: {}, scene: 'line',
    fig: "ふつう直線から s 以内",
  },
  {
    kicker: '2.9', title: "外れ値、てこ比、影響", sub: "1点が直線に与える影響",
    body: `      <p class="lede">1つの特異な点が、回帰を大きく変えることも、ほとんど変えないこともあります。どちらになるかは、その点の位置で決まります。</p>
      <ul>
        <li>回帰での<b>外れ値</b>とは、残差が大きい点、つまり直線から大きく上または下にある点です。</li>
        <li><b>てこ比の大きい点</b>とは、<i>x</i> の値が <i>x̄</i> から遠い点です。直線を傾ける力があります。</li>
        <li><b>影響力の大きい点</b>とは、取り除くと傾き、切片、相関が著しく変わる点です。てこ比の大きい点はそうなりやすいです。</li>
      </ul>
      <p>赤い点を ${F.n} 人の成人のデータに加えて動かします。灰色の直線は、その点がないときのものです。</p>
      <table class="data"><tr><th>15番目の点</th><th><i>b</i></th><th><i>a</i></th><th><i>r</i></th></tr>
        <tr><td>なし</td><td>${L.b.toFixed(2)}</td><td>${L.a.toFixed(1)}</td><td>${R3}</td></tr>
        ${XK.map((k, i) => `<tr><td>(${k.x}, ${k.y.toFixed(1)})</td><td>${XF[i].b.toFixed(2)}</td><td>${XF[i].a.toFixed(1)}</td><td>${XF[i].r.toFixed(3)}</td></tr>`).join('')}</table>
      <p>右端で直線上：てこ比は大きいものの傾きへの影響力はなく、<i>r</i> はむしろ上がります。右端で直線より下：傾きを ${L.b.toFixed(2)} から ${XF[1].b.toFixed(2)} に引きずり、影響力が大きいです。<i>x̄</i> の近くで上に大きく離れる：外れ値で、<i>r</i> を ${XF[2].r.toFixed(3)} に下げますが、傾きはほとんど動きません。</p>
      <p>特異な点を安易に削除してはいけません。まず誤りがないか確かめ、実際のデータなら、その点を含めた場合と除いた場合の両方の当てはめを報告します。</p>`,
    cam: { target: [ST.infl - 0.5, 0.2, 0], az: -3, el: 3, dist: 40 }, lit: 'mover', look: {}, scene: 'infl',
    fig: "1点を動かす",
  },
  {
    kicker: '2.9', title: "直線になるように変換する", sub: "対数をとると指数的な増加が直線になる",
    body: `      <p class="lede">散布図が曲がっているとき、変数を変換すると直線的になり、最小二乗直線でモデル化できます。</p>
      <p>細菌の培養を ${M.BACT.t.length - 1} 時間、1時間ごとに数えました。個数は上向きに曲がります。毎時間、個数は足されるのではなく、何倍かされます。<i>r</i> = ${M.FIT_RAW.r.toFixed(3)} でも直線の当てはまりは悪く、残差プロットは明らかな曲線になります。</p>
      <p>個数の対数をとります。指数的な増加は直線になります。図は両者の間を動きます。<i>t</i> に対して log<sub>10</sub>(個数) は直線で、<i>r</i> = ${LG.r.toFixed(3)}、残差にパターンはありません。</p>
      <div class="eq">${tex(String.raw`\widehat{\log_{10}(\text{count})} = ${LA} + ${LB}\,t`)}</div>
      <p><b>予測</b>するには、変換をもとに戻す必要があります。<i>t</i> = ${M.LOGT.at} 時間のとき：log<sub>10</sub>(個数) = ${LA} + ${LB}(${M.LOGT.at}) = ${(LG.a + LG.b * M.LOGT.at).toFixed(3)}、よって個数 ≈ 10<sup>${(LG.a + LG.b * M.LOGT.at).toFixed(3)}</sup> = ${M.LOG_PRED.toFixed(0)}。傾きは、予測される個数が毎時間 10<sup>${LG.b.toFixed(4)}</sup> = ${M.GROWTH.toFixed(3)} 倍になることを表します。</p>
      <p>ほかの曲線には、ほかの変換が必要です。log <i>y</i> を log <i>x</i> に対してとると<b>べき乗</b>モデル <i>y</i> = <i>ax<sup>b</sup></i> が直線になります。平方根や逆数で直線になる場合もあります。残差プロットにパターンが出ない変換を選びましょう。</p>`,
    cam: { target: [ST.logt, 0.6, 0], az: -3, el: 3, dist: 44 }, lit: 'bactres', look: {}, scene: 'logt',
    fig: "曲線から直線へ",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const slope = s => M.fitSlope(M.clk(s, 'fit'));
const lineFacts = () => [['ŷ', `${A1} + ${B2}x`], ['r', R3], ['r²', L.r2.toFixed(3)], ['s', `${L.s.toFixed(2)} cm`]];
const at = s => M.xpAt(M.clk(s, 'infl'));
export const PLATES = {
  points: { text: `${F.n} 人の成人：x は説明変数の大腿骨の長さ、y は応答変数の身長。強い正の直線的なパターン。`, facts: () => [['n', `${F.n}`], ['x̄', `${L.mx.toFixed(2)} cm`], ['ȳ', `${L.my.toFixed(2)} cm`], ['r', R3]] },
  trial: { text: "平均点 (x̄, ȳ) を通る試しの直線が回転します。この点を通る直線はどれも残差の和が 0 になります。最小二乗法は、その中から残差の2乗和で選びます。", facts: s => [["現在の傾き", f(slope(s), 3)], ["最小二乗の傾き", L.b.toFixed(3)]] },
  squares: { text: "赤い正方形の一辺は残差で、面積は残差の2乗です。最小二乗法は面積の合計を最小にします。2乗すると上の点も下の点も同じに扱われ、大きな外れが最も強く罰せられます。", facts: s => [["現在の総面積", `${M.sse(slope(s)).toFixed(1)} cm²`], ["最小値", `${M.SSE.toFixed(1)} cm²`]] },
  sse: { text: "(x̄, ȳ) を通る直線の各傾きに対する残差の2乗和。放物線になり、その最低点が最小二乗の傾き b = r·s_y/s_x です。", facts: s => [["現在の傾き", f(slope(s), 3)], ["現在の和", `${M.sse(slope(s)).toFixed(1)} cm²`], ['minimum', `b = ${L.b.toFixed(3)} のとき ${M.SSE.toFixed(1)} cm²`]] },
  real: { text: "実際の組：各成人の大腿骨とその人の身長。", facts: () => [['r', R3]] },
  shuffled: { text: "同じ身長を、ランダムな順序で大腿骨に割り当てたもの。本当の関係は壊れるので、残るパターンは偶然だけによります。", facts: s => { const a = M.shufAt(M.clk(s, 'shuffle')); return [['shuffle', `${a.k + 1} of ${M.SHUF.k}`], ["このシャッフルの r", f(M.SHUF_R[a.k])]]; } },
  rdots: { text: "各シャッフルの相関を1点ずつ示します。偶然だけなら 0 のまわりに散らばり、赤で示した実際の r はそのどれよりも外にあります。", facts: () => [['shuffles', `${M.SHUF.k}`], ["偶然による最大の |r|", M.SHUF_MAX.toFixed(2)], ["実際の r", R3]] },
  sideby: { text: "各地域の人数を、通学手段ごとに1本の棒で示します。グループの大きさが違うと、棒どうしは比べにくくなります。", facts: () => C.rows.map((r, i) => [r, C.n[i].join(' · ')]) },
  segmented: { text: "各地域を 100% として、徒歩・自転車(灰色)、バス(青)、車(赤)の生徒の割合に分けます。最後の棒は全生徒です。区切りの高さが違う：関連があります。", facts: () => [...C.rows.map((r, i) => [`${r}、車`, pc(M.COND[i][2])]), ["全体のうち車", pc(M.MARG[2])]] },
  mosaic: { text: "各列の幅は、その地域の全生徒に占める割合です。各ブロックの高さは、地域内の条件付き割合です。そのため各ブロックの面積は、全300人に対する同時割合になります。", facts: () => [["農村部（幅）", pc(M.ROWT[2] / M.TOT, 1)], ["農村部のうち車（高さ）", pc(M.COND[2][2], 1)], ["農村部かつ車（面積）", pc(M.JOINT[2][2], 1)]] },
  femur: { text: "大腿骨の長さ(説明変数)と身長(応答変数)：強い正の直線的な関連で、はっきりした外れ値はありません。", facts: () => [['n', `${F.n}`], ['r', R3]] },
  kpos: { text: "強い正の直線的関係：点は右上がりの直線の近くに並びます。", facts: () => [['r', f(K.pos.r, 3)]] },
  kneg: { text: "中程度の負の直線的関係：点は左から右へ下がり、ばらつきが大きいです。", facts: () => [['r', f(K.neg.r, 3)]] },
  curved: { text: "強い曲線的関係ですが r は 0 に近くなります。r が測るのは直線的な関連だけです。必ずプロットを見ましょう。", facts: () => [['r', f(K.curved.r, 3)]] },
  knone: { text: "関連なし：x がわかっても y についてはなにもわかりません。", facts: () => [['r', f(K.none.r, 3)]] },
  zpoints: { text: "各成人を z スコアで表します。横が (x − x̄)/s_x、縦が (y − ȳ)/s_y です。軸は平均になります。", facts: () => [['x̄', `${L.mx.toFixed(2)} cm`], ['s_x', `${L.sx.toFixed(3)} cm`], ['ȳ', `${L.my.toFixed(2)} cm`], ['s_y', `${L.sy.toFixed(3)} cm`]] },
  products: { text: "各点について、(0, 0) から (z_x, z_y) までの長方形。面積は積 z_x·z_y で、正なら赤(右上と左下)、負なら青です。", facts: s => { const n = Math.floor(M.corrN(M.clk(s, 'corr'))); return [["加えた積", `${n}`], ["その和", f(M.partSum(n), 3)], ["全14人", M.PROD_SUM.toFixed(3)]]; } },
  rbar: { text: "ここまでに加えた積を n − 1 で割った値。すべて加えると、棒は r の高さになります。", facts: s => { const n = Math.floor(M.corrN(M.clk(s, 'corr'))); return [["ここまで", f(M.partSum(n) / (F.n - 1), 3)], ['r', R3]]; } },
  lpoints: { text: "14人の成人を、より広い枠に表示します。データが終わる位置がわかります。", facts: () => [["大腿骨の範囲", `${M.XR[0].toFixed(1)} から ${M.XR[1].toFixed(1)} cm`]] },
  lsrl: { text: "最小二乗直線。データの x の範囲では実線、その外側は破線で、そこでの予測は外挿です。", facts: lineFacts },
  band: { text: "直線の上下に s、つまり残差の標準偏差を加えた線。典型的な予測は約 s だけ外れます。", facts: () => [['s', `${L.s.toFixed(2)} cm`], ['r²', pc(L.r2, 1)]] },
  predict: { text: "x から直線まで上がり、横へ進んで予測身長 ŷ を読みます。x がデータの範囲外のときは灰色で、予測は外挿です。", facts: s => { const x = M.predX(M.clk(s, 'line')); return [['x', `${x.toFixed(1)} cm`], ['ŷ', `${M.yhat(x).toFixed(1)} cm`], ['', M.inRange(x) ? "データの範囲内" : 'extrapolation']]; } },
  rpoints: { text: "データと最小二乗直線。各点の残差は、直線からの縦の距離 y − ŷ です。", facts: lineFacts },
  rods: { text: "各残差を、ŷ から y まで上下に伸びる赤い棒で示します。直線の上の棒と下の棒はつり合い、残差の和は 0 です。", facts: s => { const k = M.resAt(M.clk(s, 'resid')).k; return k < F.n ? [['x', `${F.x[k].toFixed(1)} cm`], ['y', `${F.y[k].toFixed(1)} cm`], ['ŷ', `${M.yhat(F.x[k]).toFixed(1)} cm`], ['residual', `${f(L.res[k], 1)} cm`]] : [["残差の和", f(Math.abs(L.res.reduce((a, b) => a + b, 0)) < 1e-9 ? 0 : L.res.reduce((a, b) => a + b, 0), 1)]]; } },
  residplot: { text: "x に対する各残差。0 のまわりに偏りなく散らばるパターンのないばらつき：このデータには線形モデルが合っています。", facts: () => [['largest', `${f(Math.max(...L.res), 1)} cm`], ['smallest', `${f(Math.min(...L.res), 1)} cm`], ['s', `${L.s.toFixed(2)} cm`]] },
  base: { text: "14人の成人、変更なし。", facts: () => [['b', L.b.toFixed(3)], ['r', R3]] },
  oldline: { text: "比較のための、14人の成人だけの最小二乗直線。", facts: () => [['ŷ', `${A1} + ${B2}x`], ['r', R3]] },
  newline: { text: "新しい点が動くたびに再計算した、15点すべての最小二乗直線。灰色の直線からどれだけ振れるかが、その点の影響力の大きさです。", facts: s => { const p = at(s), w = M.withPoint(p.x, p.y); return [['b', w.b.toFixed(3)], ['a', w.a.toFixed(1)], ['r', w.r.toFixed(3)]]; } },
  mover: { text: "追加の1点。右端ではてこ比が大きく、そこで直線より下なら影響力が大きいです。x̄ の近くで高い位置なら外れ値で、傾きへの影響は小さいです。", facts: s => { const p = at(s), w = M.withPoint(p.x, p.y); return [['point', `(${p.x.toFixed(1)}, ${p.y.toFixed(1)})`], ['now', XK[p.key].kind], ["それを含む b", w.b.toFixed(3)], ["それを除く b", L.b.toFixed(3)]]; } },
  bact: { text: "毎時間の個数：毎時間何倍かになるので、曲線は上に曲がります。その対数は直線上に並びます。", facts: () => [['hours', `0 から ${M.BACT.t.length - 1}`], ["最初の度数", `${M.BACT.y[0]}`], ["最後の度数", `${M.BACT.y.at(-1)}`]] },
  bactline: { text: "現在プロットされているものに当てはめた最小二乗直線。個数、その対数、または図が両者の間を動く間のブレンドです。", facts: s => { const w = M.bFit(M.logU(M.clk(s, 'logt'))); return [["現在の r", w.r.toFixed(3)], ["r（度数）", M.FIT_RAW.r.toFixed(3)], ["r（対数度数）", LG.r.toFixed(3)]]; } },
  bactres: { text: "その直線の残差。個数ではU字形の曲線になり、直線は適切な形ではありません。対数ではパターンがありません。", facts: s => [['showing', M.logU(M.clk(s, 'logt')) < 0.5 ? 'count' : 'log₁₀(count)']] },
};
