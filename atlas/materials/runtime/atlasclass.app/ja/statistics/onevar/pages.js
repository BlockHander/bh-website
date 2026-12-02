// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const F = M.FIVE, H = M.HEIGHT, S1 = M.STUDENTS[M.ONE];
const nine = M.NINE, nineS = [...nine].sort((a, b) => a - b), nOut = M.NINE_OUT, top = nine[M.NINE_TOP];
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const busF = M.BUS5, carF = M.CAR5;
const below2 = M.MEAN - 2 * M.SD;
const within = k => M.TIMES.filter(v => Math.abs(v - M.MEAN) <= k * M.SD).length / M.N;
const PEAK = M.BINS.reduce((a, b) => b.n > a.n ? b : a);
const zEx = M.zOf(M.Z_EX.x), zB = M.zOf(M.CALC.below), zA = M.zOf(M.CALC.between[0]), zP = M.normInv(M.CALC.pct);

export const PAGES = [
  {
    kicker: "第1章", title: "1変数データの探索", sub: "形、中心、散らばり",
    body: `
      <p class="lede">統計学はデータから学ぶ科学であり、データはばらつく。</p>
      <p>あるクラスの ${M.N} 人の生徒が2つの質問に答えました。どうやって通学していますか、そして何分かかりますか。図では、ボール1個が生徒1人で、通学時間の位置で数直線上に落ちていきます。</p>
      <p>同じ朝は2つとありません。時間は ${F.min} 分から ${F.max} 分までに広がり、約4分の3が ${F.q3} 分以下です。どの値がどれだけ現れるかというこのパターンが、その変数の<b>分布</b>です。</p>
      <p>ドットの下では、<b>ヒストグラム</b>が同じ時間を ${M.BIN.w} 分ごとの階級で数え、その下の<b>累積グラフ</b>がそれらを足し上げます。</p>
      <p>この章では、変数の種類に名前をつけ、表やグラフに表し、分布を<b>形</b>、<b>中心</b>、<b>散らばり</b>で述べ、それぞれを数値で測り、最後にもっとも役に立つモデルである<b>正規分布</b>を学びます。</p>`,
    cam: { target: [ST.drop, 1.5, 0], az: 0, el: 4, dist: 37 }, lit: 'dots', look: {}, scene: 'drop',
    fig: "通勤時間の記録",
  },
  {
    kicker: '1.1', title: "統計学への導入", sub: "データから何がわかるか？",
    body: `
      <p class="lede">データとは<b>個体</b>についての情報であり、<b>変数</b>とは個体ごとに変わる特性のことです。</p>
      <p>ここでの個体は ${M.N} 人の生徒です。赤いボールは生徒 ${M.ONE + 1}：${S1.mode}で通学、${S1.time} 分。生徒1人がデータセットの1行で、各変数が1列です。</p>
      ${tbl(['student', 'mode', "時間（分）"], M.STUDENTS.slice(0, 5).map((s, i) => [i + 1, s.mode, s.time]))}
      <p><b>統計的な問い</b>は、答えにばらつきがあることを前提とします。「生徒 ${M.ONE + 1} は通学に何分かかるか」には答えが1つしかありません。「このクラスの生徒は通学に何分かかるか」には ${M.N}個の答えがあり、その分布を問うものです。</p>
      <p>ばらつきはどこにでもあるので、データのパターンは本物かもしれないし、偶然かもしれません。統計学はその2つを区別します。問いはいつも同じです：誰を測ったか、何を測ったか、どのように測ったか、そして誰について何が結論できるか。</p>
      <p>これら ${M.N} 個の答えはこのクラスを表しています。学校の全生徒についての結論には、その無作為標本が必要です（第3章）。</p>`,
    cam: { target: [ST.drop + 0.3, 1.8, 0], az: -4, el: 7, dist: 35 }, lit: 'student', look: {}, scene: 'drop',
    fig: "1人の生徒、1行",
  },
  {
    kicker: '1.2', title: "ばらつきのことば", sub: "質的変数と量的変数",
    body: `
      <p class="lede"><b>質的</b>変数は、各個体をグループに分けます。<b>量的</b>変数は、各個体に数えたり測ったりできる数を与えます。</p>
      <p>生徒の通学手段（徒歩、自転車、バス、車）は質的変数です。通学時間（分）は量的変数で、その計算に意味があり、値は数直線上に並びます。</p>
      <p>図では、同じ ${M.N} 個のボールが2つの表示の間を動きます。数直線上では各ボールが時間の位置にあり、手段で並べ替えると4つのグループに分かれます。個体は変わらず、見ている変数だけが変わります。</p>
      <p>量的変数は<b>離散</b>（きょうだいの数のように列挙できる個数）か、<b>連続</b>（時間や身長のように区間上の測定値）のどちらかです。</p>
      <p><b>注意。</b>数であっても量的とは限りません。郵便番号や背番号はグループを表すラベルで、その平均には意味がないので質的変数です。量的変数も、「20分より長いか、はいかいいえか」のようにグループ分けすれば質的変数になります。</p>`,
    cam: { target: [ST.cat - 4.6, 1.5, 0], az: 0, el: 5, dist: 52 }, lit: 'students', look: {}, scene: 'cat',
    fig: "1つのクラス、2つの変数",
  },
  {
    kicker: '1.3', title: "表でカテゴリカル変数を表す", sub: "度数と相対度数",
    body: `
      <p class="lede"><b>度数分布表</b>は、各カテゴリーとその個数を並べたものです。<b>相対度数分布表</b>は、各個数を全体に対する割合で示します。</p>
      <div class="eq">${tex(String.raw`\text{relative frequency} = \frac{\text{frequency}}{\text{total}}`)}</div>
      ${tbl(['mode', 'frequency', "相対度数", 'percent'], [...M.MODES.map(m => [m, M.COUNT[m], M.REL[m].toFixed(3), pc(M.REL[m], 1)]), ['total', M.N, '1.000', '100.0%']])}
      <p>相対度数は、丸めを除いて合計が 1（または 100%）になります。大きさの異なるグループも比べられます：25人のクラスでも2000人の学校でも、バス通学者が ${pc(M.REL.bus)} になりえます。</p>
      <p><b>文脈の中で。</b>${M.N} 人中 ${M.COUNT.bus} 人、割合にして ${M.COUNT.bus}/${M.N} = ${M.REL.bus.toFixed(3)} がバスで通学しており、このクラスでいちばん多い通学手段です。</p>
      <p>質的変数でもっとも多いカテゴリーが<b>最頻値</b>です。2つの質的変数を同時に表す表、つまり分割表は第2章で扱います。</p>`,
    cam: { target: [ST.cat + 5.4, 1.2, 0], az: 0, el: 4, dist: 34 }, lit: 'table', look: {}, scene: 'cat',
    fig: "カテゴリー別に数える",
  },
  {
    kicker: '1.4', title: "グラフでカテゴリカル変数を表す", sub: "棒グラフと円グラフ",
    body: `
      <p class="lede"><b>棒グラフ</b>は、各カテゴリーを、高さが度数または相対度数に等しい棒で表します。<b>円グラフ</b>は、各カテゴリーに割合に応じた円の扇形を割り当てます。</p>
      <p>棒グラフの棒は離れています。カテゴリーの間には目盛りがなく、並べる順序も選べるからです。高さの順に並べると、最大のものが見つけやすくなります。</p>
      <p>円グラフの扇形の角度は、相対度数 × 360° です。バスの扇形は ${M.REL.bus.toFixed(3)} × 360° = ${(M.REL.bus * 360).toFixed(0)}° になります。円グラフが使えるのは、カテゴリーが全体を構成し、どの個体もちょうど1つのカテゴリーに入るときだけです。</p>
      <p><b>質問的分布(カテゴリカルデータ)の記述。</b>最も多いカテゴリーと最も少ないカテゴリーを挙げ、割合を使って、文脈に沿って比べます。例：「生徒の ${pc(M.REL.bus)} がバスで通学していて、これはどの手段よりも多い。徒歩は ${pc(M.REL.walk, 1)} である。」</p>
      <p><b>誤解を招くグラフ。</b>縦軸が 0 から始まらない棒グラフは、差を大きく見せます。高さだけでなく面積や奥行きも変わる絵グラフや3D円グラフも同じです。形を見る前に目盛りを読みましょう。</p>
    `,
    cam: { target: [ST.cat + 18.6, 0.9, 0], az: 0, el: 4, dist: 37 }, lit: 'pie', look: {}, scene: 'cat',
    fig: "棒と扇形",
  },
  {
    kicker: '1.5', title: "グラフで量的変数を表す", sub: "ドットプロット、幹葉図、ヒストグラム、累積グラフ",
    body: `
      <p class="lede">量的変数のグラフは、データの分布を数直線上に示します。値がどこにあり、どのように集まり、広がっているかがわかります。</p>
      <p><b>ドットプロット</b>は、個体ごとに1つの点を、その値の上に置きます。<b>幹葉図</b>は、各値を幹（ここでは10の位）と葉（1の位）に分けます。</p>
      <table class="data">${M.STEMS.map(s => `<tr><th>${s.stem}</th><td style="text-align:left">${s.leaves.join(' ') || '&nbsp;'}</td></tr>`).join('')}</table>
      <p>見方：1 | 4 は 14 分を表します。どちらもすべての値が残ります。</p>
      <p><b>ヒストグラム</b>は、等しい幅の区間（階級）に入る値を数えます。ここでは幅は ${M.BIN.w} 分です。尺度が連続なので、棒は接しています。ちょうど 15 の時間は、15 以上 20 未満の階級に入ります。階級の幅を変えると見た目が変わることがあるので、詳細を隠さずに形がわかる幅を選びます。</p>
      <p><b>累積グラフ</b>は、各階級の右端に、それより小さい値の割合をプロットします。百分位数が読み取れます。クラスの ${pc(M.pctAt(M.PCT.t))} は ${M.PCT.t} 分未満で、グラフが 0.5 と交わるところが中央値で、約 ${M.OGIVE_MED} 分です。</p>
    `,
    cam: { target: [ST.drop, -3.4, 0], az: 0, el: 4, dist: 50 }, lit: 'hist', look: {}, scene: 'drop',
    fig: "4通りの描き方",
  },
  {
    kicker: '1.6', title: "量的変数の分布を記述する", sub: "形、中心、散らばり、特異な特徴",
    body: `
      <p class="lede">分布は、<b>形</b>、<b>中心</b>、<b>散らばり</b>、そして<b>特異な特徴</b>で記述します。いつもデータの文脈に沿って述べます。</p>
      <p><b>形。</b><b>対称</b>：両側がほぼ鏡像になっている。<b>右に歪んだ分布</b>：大きい値の側に長い裾がある。<b>左に歪んだ分布</b>：小さい値の側に長い裾がある。歪みは山ではなく裾で名づけます。山の数も数えます。<b>単峰</b>、<b>二峰</b>（2つのまとまり。2つのグループが混ざっていることが多い）、<b>一様</b>（はっきりした山がない）。</p>
      <p><b>特異な特徴。</b><b>ギャップ</b>（値がない区間）、<b>クラスター</b>、そして<b>外れ値</b>（ほかから大きく離れた値）。</p>
      <p><b>クラスの記述。</b>通学時間の分布は単峰で右に歪んでおり、${PEAK.a} 分から ${PEAK.b} 分にピークがあります。中央値は約 ${F.med} 分で、時間は ${F.min} 分から ${F.max} 分に分布します。${M.WHISK.hi} 分から ${F.max} 分にギャップがあり、${F.max} 分は外れ値の可能性があります。</p>
      <p>「約」や「ほぼ」という語はここで使ってよいものです。形は目で判断するからです。1.7 と 1.8 では、中心と散らばりを数値で表し、外れ値の基準を示します。</p>
    `,
    cam: { target: [ST.shapes - 0.2, -0.6, 0], az: 0, el: 4, dist: 44 }, lit: 'right', look: {}, scene: 'shapes',
    fig: "4つの形",
  },
  {
    kicker: '1.7', title: "要約統計量：中心", sub: "平均値、中央値、そして外れ値に強いのは？",
    body: `
      <p class="lede"><b>平均</b>は、値の合計を個数で割ったものです。<b>中央値</b>は、値を順に並べたときの真ん中の値です。</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{\sum x_i}{n}`)}</div>
      <p>クラスの9人を順に並べると：${nineS.join(', ')}。平均は ${nineS.reduce((a, b) => a + b)}/${nine.length} = ${M.NINE_MEAN.toFixed(1)} 分です。中央値は9個の値の5番目で、${M.NINE_MED} 分です。個数が偶数のときは、中央の2つの値の平均が中央値です。</p>
      <p><b>平均は釣り合いの点です。</b>値を棒の上に置くと、<i>x̄</i>（赤）で釣り合い、両側の距離が打ち消し合います。中央値（青）は個数だけを数えます。両側に値が半数ずつあります。</p>
      <p><b>頑健性。</b>図で、${top} 分の通学時間を ${top + M.SLIDE.by} まで動かします。平均はそれにつれて ${M.mean(nOut).toFixed(1)} 分になりますが、中央値は ${M.median(nOut)} のままです。中央値は極端な値に対して<b>頑健</b>ですが、平均はそうではありません。</p>
      <p>そのため、右に歪んだ分布では平均が裾の方に引かれ、中央値より大きくなります。クラス全体では <i>x̄</i> = ${M.MEAN.toFixed(1)}、中央値は ${F.med} です。左に歪んだ分布では、平均は中央値より小さくなります。歪んだ分布や外れ値のある分布では、中央値を報告します。</p>
    `,
    cam: { target: [ST.centre + 0.2, 0.6, 0], az: 0, el: 6, dist: 35 }, lit: 'fulcrum', look: {}, scene: 'centre',
    fig: "つり合いの点",
  },
  {
    kicker: '1.7', title: "要約統計量：散らばり", sub: "範囲、IQR、標準偏差",
    body: `
      <p class="lede"><b>標準偏差</b>は、値の平均からの典型的な距離を表します。</p>
      <div class="eq">${tex(String.raw`s = \sqrt{\frac{\sum (x_i - \bar{x})^2}{n - 1}}`)}</div>
      ${tbl(["<i>x</i>", "<i>x</i> − <i>x̄</i>", "(<i>x</i> − <i>x̄</i>)²"], nine.map((v, i) => [v, f(M.DEV[i], 2), (M.DEV[i] ** 2).toFixed(2)]))}
      <p>偏差（赤）の合計は 0 になり、その2乗の合計は ${M.SS.toFixed(2)} です。これを <i>n</i> − 1 = ${nine.length - 1} で割ると<b>分散</b> <i>s</i>² = ${(M.SS / (nine.length - 1)).toFixed(2)} が得られ、その平方根をとると <i>s</i> = ${M.NINE_SD.toFixed(2)} 分です。</p>
      <p><b>文脈の中で解釈しましょう。</b>この9人の通学時間は、平均 ${M.NINE_MEAN.toFixed(1)} 分から典型的に約 ${M.NINE_SD.toFixed(1)} 分ばらついています。<i>s</i> が 0 になるのはすべての値が同じときだけで、平均と同じく頑健ではありません。</p>
      <p><b>範囲</b>は最大値 − 最小値です。<b>四分位数</b> Q<sub>1</sub> と Q<sub>3</sub> は、下半分と上半分の中央値です（<i>n</i> が奇数のときは中央値そのものを除きます）。<b>四分位範囲</b> IQR = Q<sub>3</sub> − Q<sub>1</sub> は中央の半分のデータの散らばりで、頑健です。<i>p</i> 番目の<b>百分位数</b>は、データの <i>p</i>% がそれより小さい値です。</p>
      <p>クラス全体では、範囲は ${M.RANGE}、IQR は ${F.q3} − ${F.q1} = ${M.IQR}、<i>s</i> = ${M.SD.toFixed(1)} 分です。</p>
    `,
    cam: { target: [ST.spread + 0.6, 0.5, 0], az: 0, el: 4, dist: 39 }, lit: 'devs', look: {}, scene: 'spread',
    fig: "平均からの偏差",
  },
  {
    kicker: '1.7', title: "単位の変換", sub: "すべての値に足す、かける",
    body: `
      <p class="lede">すべての値に定数を足すと、中心は移動しますが、散らばりは変わりません。すべての値に定数をかけると、どちらも定数倍になります。</p>
      <p>10日間の最高気温（°C）を、<i>F</i> = 1.8<i>C</i> + 32 で °F に変換します。図では2段階で行います。まずすべての値を 1.8 倍し（点が広がります）、次に 32 を足します（全体がそろって動きます）。</p>
      ${tbl(['', 'mean', 'median', 'SD', 'IQR'], [['°C', M.C_MEAN.toFixed(1), M.median(M.CELS), M.C_SD.toFixed(2), M.C_IQR], ['°F', M.F_MEAN.toFixed(2), M.median(M.FAHR).toFixed(1), M.F_SD.toFixed(2), (1.8 * M.C_IQR).toFixed(1)]])}
      <div class="eq">${tex(String.raw`\begin{aligned}\bar{x}_F &= 1.8\,\bar{x}_C + 32 = 1.8(${M.C_MEAN.toFixed(1)}) + 32 = ${M.F_MEAN.toFixed(2)} \\ s_F &= 1.8\,s_C = 1.8(${M.C_SD.toFixed(3)}) = ${M.F_SD.toFixed(2)}\end{aligned}`)}</div>
      <p><i>y</i> = <i>a</i> + <i>bx</i>（<i>b</i> > 0）のとき、中心と位置の指標（平均、中央値、四分位数、百分位数）は、もとの値の <i>a</i> + <i>b</i> 倍になります。散らばりの指標（範囲、IQR、標準偏差）は <i>b</i> 倍になり、<i>a</i> の影響は受けません。分散は <i>b</i>² 倍になります。形は変わりません。</p>
      <p><b>よくある間違い：</b>標準偏差に 32 を足してしまうこと。すべての値をずらすと全体がそろって動くので、値どうしの距離や平均からの距離は変わりません。</p>
    `,
    cam: { target: [ST.units + 0.2, 0.9, 0], az: 0, el: 4, dist: 37 }, lit: 'convert', look: {}, scene: 'units',
    fig: "°C から °F へ",
  },
  {
    kicker: '1.8', title: "要約統計量のグラフ表示", sub: "箱ひげ図と 1.5 × IQR の規則",
    body: `
      <p class="lede"><b>箱ひげ図</b>は五数要約を描きます。Q<sub>1</sub> から Q<sub>3</sub> までの箱、中央値の線、そして外れ値でない最小値と最大値までのひげです。</p>
      ${tbl(['min', "Q<sub>1</sub>", 'median', "Q<sub>3</sub>", 'max'], [[F.min, F.q1, F.med, F.q3, F.max]])}
      <p><b>1.5 × IQR の規則。</b>Q<sub>1</sub> より 1.5 × IQR を超えて下、または Q<sub>3</sub> より上にある値は<b>外れ値</b>です：</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{IQR} &= ${F.q3} - ${F.q1} = ${M.IQR} \\ Q_1 - 1.5\,\text{IQR} &= ${F.q1} - ${1.5 * M.IQR} = ${f(M.FENCE.lo)} \\ Q_3 + 1.5\,\text{IQR} &= ${F.q3} + ${1.5 * M.IQR} = ${f(M.FENCE.hi)}\end{aligned}`)}</div>
      <p>${f(M.FENCE.lo)} より小さい時間はありません。${M.OUTLIERS.join(', ')} は ${f(M.FENCE.hi)} より大きいので外れ値で、単独で描かれます。右のひげは、外れ値でない最大の時間である ${M.WHISK.hi} で止まります。ほかの規則として、平均から標準偏差 2 個分より離れた値を外れ値とする方法もあり、ここでは ${(M.MEAN + 2 * M.SD).toFixed(1)} より上です。</p>
      <p>箱ひげ図は歪みを示します。ここでは右のひげが長く、中央値は Q<sub>1</sub> に近いので、時間は右に歪んでいます。一方、ほかのことは見えません。すなわち、空白、山の数、そして <i>n</i> です。長さの4分の1ごとではなく、データの4分の1ごとに、値のおよそ4分の1が含まれます。</p>`,
    cam: { target: [ST.box + 0.2, 0.1, 0], az: 0, el: 4, dist: 37 }, lit: 'boxplot', look: {}, scene: 'box',
    fig: "5つの数値とフェンス",
  },
  {
    kicker: '1.9', title: "量的変数の分布を比較する", sub: "形、中心、散らばり、外れ値を並べて比べる",
    body: `
      <p class="lede">分布を比較するには、同じ尺度で描き、形、中心、散らばり、特異な特徴を、文脈に沿って、比較の言葉で比べます。</p>
      ${tbl(['', "<i>n</i>", 'min', "Q<sub>1</sub>", 'median', "Q<sub>3</sub>", 'max', 'IQR'], [['bus', M.BUS.length, busF.min, busF.q1, busF.med, busF.q3, busF.max, busF.q3 - busF.q1], ['car', M.CAR.length, carF.min, carF.q1, carF.med, carF.q3, carF.max, carF.q3 - carF.q1]])}
      <p><b>形。</b>バス通学の分布はほぼ対称です。車通学の分布は右に歪んでおり、${M.CAR_OUT.join(', ')} 分に外れ値があります（Q<sub>3</sub> + 1.5 × IQR = ${M.CARF.hi} より大きい）。</p>
      <p><b>中心。</b>バス通学の中央値 ${busF.med} 分は、車通学の中央値 ${carF.med} 分より ${busF.med - carF.med} 分長いです。</p>
      <p><b>散らばり。</b>車通学のほうがばらつきが大きく、IQR は ${carF.q3 - carF.q1} 分で、バス通学の ${busF.q3 - busF.q1} 分より大きく、範囲は ${carF.max - carF.min} で、${busF.max - busF.min} より大きいです。</p>
      <p>分布が歪んでいたり外れ値があったりするときは、中央値と IQR を比べます。数値を並べるだけでは比較になりません。どちらが大きいかを述べましょう。比較に使うグラフは、並べたドットプロット、並行箱ひげ図、背中合わせの幹葉図、同じ尺度で積み重ねたヒストグラムです。</p>
    `,
    cam: { target: [ST.compare + 0.2, 0, 0], az: 0, el: 4, dist: 38 }, lit: 'medians', look: {}, scene: 'compare',
    fig: "バス対車",
  },
  {
    kicker: '1.10', title: "正規分布", sub: "経験則と z スコア",
    body: `
      <p class="lede"><b>正規分布</b>は、左右対称で山が1つの釣り鐘型の分布です。平均 μ と標準偏差 σ で決まり、N(μ, σ) と書きます。</p>
      <p>成人女性の身長(cm)は N(${H.mu}, ${H.sigma}) に近い分布です。ヒストグラムは ${H.n} 人分で、面積が 1 になるように描き、その上に正規曲線を重ねています。μ と σ はモデルや母集団を表し、<i>x̄</i> と <i>s</i> はデータを表します(ここでは ${M.H_MEAN.toFixed(1)} と ${M.H_SD.toFixed(1)} cm)。</p>
      <p><b>経験則。</b>どの正規分布でも、値のおよそ 68% は μ から 1σ 以内、95% は 2σ 以内、99.7% は 3σ 以内に入ります。</p>
      ${tbl(['within', "1 SD", "2 SD", "3 SD"], [["正規モデル", '68%', '95%', '99.7%'], [`${H.n} 人の身長`, ...M.WITHIN.map(w => pc(w, 1))]])}
      <p><b>z 得点。</b><b>標準化得点</b>は、ある値が平均から標準偏差いくつ分、どちら向きに離れているかを表します。</p>
      <div class="eq">${tex(String.raw`z = \frac{x - \mu}{\sigma} = \frac{${M.Z_EX.x} - ${H.mu}}{${H.sigma}} = ${zEx.toFixed(2)}`)}</div>
      <p>身長 ${M.Z_EX.x} cm の女性は、平均身長より標準偏差 ${zEx.toFixed(2)} 個分高いことになります。z 得点を使うと、尺度の異なる値を比べられます。標準化すると平均 0、SD 1 の分布になり、これを<b>標準正規分布</b>といいます。</p>`,
    cam: { target: [ST.normal, -0.1, 0], az: 0, el: 4, dist: 37 }, lit: 'band', look: {}, scene: 'normal',
    fig: '68, 95, 99.7',
  },
  {
    kicker: '1.10', title: "正規分布の計算", sub: "面積、パーセンタイル、パーセンタイルに対応する値",
    body: `
      <p class="lede">正規モデルでは、ある区間に入る値の割合は、その区間の上で曲線の下にできる面積です。</p>
      <p><b>ある値より下。</b>身長が ${M.CALC.below} cm より低い女性の割合はどれだけでしょうか。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}z &= \frac{${M.CALC.below} - ${H.mu}}{${H.sigma}} = ${zB.toFixed(2)} \\ P(X < ${M.CALC.below}) &= P(Z < ${zB.toFixed(2)}) \\ &= ${M.P_BELOW.toFixed(3)}\end{aligned}`)}</div>
      <p>女性のおよそ ${pc(M.P_BELOW, 1)} が ${M.CALC.below} cm より低く、${M.CALC.below} cm はおよそ第 ${Math.round(100 * M.P_BELOW)} パーセンタイルにあたります。それより上は 1 − ${M.P_BELOW.toFixed(3)} = ${(1 - M.P_BELOW).toFixed(3)} です。</p>
      <p><b>2つの値の間。</b>P(${M.CALC.between[0]} < X < ${M.CALC.between[1]}) = P(${zA.toFixed(2)} < Z < ${zB.toFixed(2)}) = ${M.P_BETWEEN.toFixed(3)}。</p>
      <p><b>パーセンタイルから値を求める。</b>第 ${Math.round(M.CALC.pct * 100)} パーセンタイルは左側の面積が ${M.CALC.pct.toFixed(2)} で、<i>z</i> = ${zP.toFixed(3)} の位置です。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x &= \mu + z\sigma \\ &= ${H.mu} + ${zP.toFixed(3)}(${H.sigma}) = ${M.X_PCT.toFixed(1)}\ \text{cm}\end{aligned}`)}</div>
      <p>試験で求められるとおりに解答を示しましょう。分布とそのパラメーターを明記し、境界と求める面積に印をつけ(スケッチ)、z 得点か、入力を明示した電卓のコマンド(normalcdf: lower ${M.CALC.between[0]}, upper ${M.CALC.between[1]}, μ = ${H.mu}, σ = ${H.sigma})を書き、文脈に沿って答えます。</p>`,
    cam: { target: [ST.ncalc, -0.1, 0], az: 0, el: 4, dist: 37 }, lit: 'area', look: {}, scene: 'ncalc',
    fig: "面積は割合",
  },
  {
    kicker: '1.10', title: "正規モデルは妥当か？", sub: "データの正規性を確かめる",
    body: `
      <p class="lede">データに正規モデルを使う前に、データが正規分布らしく見えるか確かめましょう。現実の分布の多くは正規分布ではありません。</p>
      <p><b>データをグラフにする。</b>正規モデルを使うには、ドットプロットかヒストグラムがほぼ左右対称で山が1つであり、外れ値がないことが必要です。</p>
      <p><b>経験則を確かめる。</b>平均から標準偏差 1個、2個、3個以内にある値を数えます。身長の結果は ${M.WITHIN.map(w => pc(w, 1)).join(', ')} で、68、95、99.7 に近い値です。</p>
      <p><b>正規確率プロットを見る。</b>各値を、データが完全な正規分布なら得られるはずの z 得点に対してプロットします。正規分布のデータはほぼ直線上に並び、身長がそうなっています。歪んだデータは曲がります。通勤時間は右側で上向きに曲がり、右に長い裾があります。</p>
      <p>経験則だけでは判断を誤ることがあります。通勤時間の ${pc(within(1), 1)} が平均から 1 SD 以内にあり、68% に近い値です。しかし <i>x̄</i> − 2<i>s</i> = ${M.MEAN.toFixed(1)} − 2(${M.SD.toFixed(1)}) = ${f(below2)} 分となり、あり得ない時間です。正規モデルでは、通勤のおよそ ${pc(M.normCdf(-2), 1)} がこれより短いことになります。平均が下限 0 から 2 SD 未満しか離れていないときは、右に歪んでいることを疑いましょう。</p>`,
    cam: { target: [ST.check, 0.3, 0], az: 0, el: 4, dist: 37 }, lit: 'npTimes', look: {}, scene: 'check',
    fig: "直線か、曲がっているか？",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const dropN = s => M.landed(M.dropT(M.clk(s, 'drop')));
const sh = k => M.SHAPES.find(x => x.key === k);
const shapeFacts = k => () => { const x = sh(k); return [['mean', x.mean.toFixed(1)], ['median', `${x.median}`], ['n', `${x.data.length}`]]; };
export const PLATES = {
  dots: { text: `ドットプロット:生徒1人につき点1つで、同じ値は積み重ねます。すべての値が残るので情報が失われず、小さいデータセットに向いています。`,
    facts: s => [['landed', `${dropN(s)} of ${M.N}`], ['mean', `${M.MEAN.toFixed(1)} min`], ['median', `${F.med} min`]] },
  student: { text: `個体:データセットの1行です。この生徒の回答は、各変数の値を1つずつ集めたものです。`, facts: () => [['student', `${M.ONE + 1}`], ['mode', S1.mode], ['time', `${S1.time} min`]] },
  hist: { text: `ヒストグラム:通勤時間を ${M.BIN.w} 分ごとの階級に分けて数えたものです。棒の高さが度数で、時間は連続量なので棒はくっついています。右に歪んでいて、途中に空白があり、1つだけ長い通勤があります。`,
    facts: () => M.BINS.filter(b => b.n).map(b => [`${b.a}–${b.b} 分`, `${b.n}`]) },
  ogive: { text: "累積相対度数:各階級の右端で、それより下にいる生徒の割合です。0.5 と交わるところが中央値で、どの高さもパーセンタイルを表します。",
    facts: () => [["中央値、0.5 で読む", `${M.OGIVE_MED} min`], [`${M.PCT.t} 分未満`, pc(M.pctAt(M.PCT.t))]] },
  students: { text: "同じ 40 人を、通学手段で色分けしました。数直線上では時間(量的変数)を表し、列に分けると手段(質的変数)を表します。",
    facts: () => M.MODES.map(m => [m, `${M.COUNT[m]}`]) },
  table: { text: "度数分布表:各カテゴリーの度数と、全 40 人に対するその割合です。", facts: () => M.MODES.map(m => [m, `${M.COUNT[m]} · ${M.REL[m].toFixed(3)}`]) },
  barchart: { text: "相対度数の棒グラフ:カテゴリーの間には目盛りがないので、棒は離して描きます。", facts: () => M.MODES.map(m => [m, M.REL[m].toFixed(3)]) },
  pie: { text: "円グラフ:各扇形の角度は、相対度数 × 360° です。1つの全体の部分を表す場合にだけ使います。", facts: () => M.MODES.map(m => [m, `${(M.REL[m] * 360).toFixed(0)}°`]) },
  sym: { text: "ほぼ左右対称:女性の身長。左右の半分がほぼ鏡像になるので、平均と中央値は近くなります。", facts: shapeFacts('sym') },
  right: { text: "右に歪んだ分布:クラスの通勤時間。ほとんどは短く、右に長い裾が延び、空白と外れ値があります。平均は裾のほうへ引っ張られます。", facts: shapeFacts('right') },
  left: { text: "左に歪んだ分布:易しい小テストの得点。ほとんどが高く、低い得点のほうへ裾が延び、平均は中央値より下にあります。", facts: shapeFacts('left') },
  bi: { text: "二峰性:間欠泉の噴出間隔。山が2つあり、2種類の個体(短い噴出と長い噴出)が混ざっていることを示すことがよくあります。", facts: shapeFacts('bi') },
  nine: { text: "はりの上に9人分の通勤時間を並べました。赤い1つが外へ滑って戻り、ほかは動きません。", facts: s => { const x = M.nineAt(M.clk(s, 'centre')); return [["動く値", `${Math.round(x[M.NINE_TOP])} min`], ['sum', `${x.reduce((a, b) => a + b).toFixed(0)}`]]; } },
  fulcrum: { text: "平均ははりがつり合う位置です。遠くの値が1つあるだけで大きく動きます。平均は頑健(resistant)ではありません。", facts: s => [['x̄', `${M.mean(M.nineAt(M.clk(s, 'centre'))).toFixed(2)} min`]] },
  median: { text: "中央値:順に並べた9個の真ん中の値です。最大値を動かしても変わらず、頑健です。", facts: () => [['median', `${M.NINE_MED} min`], ["下の値 / 上の値", '4 / 4']] },
  values: { text: "9個の値を1行に1つずつ並べ、その平均(黒い線)を示しました。", facts: () => [['x̄', `${M.NINE_MEAN.toFixed(2)} min`], ['n', `${nine.length}`]] },
  devs: { text: "各偏差 x − x̄。負と正はちょうど打ち消し合うので、偏差は2乗してから平均します(n − 1 で割ります)。",
    facts: () => [["偏差の和", '0'], ["平方和", M.SS.toFixed(2)], ['s', `${M.NINE_SD.toFixed(2)} min`]] },
  sdbar: { text: "平均の両側に標準偏差1つ分:値が平均から離れている典型的な距離です。", facts: () => [["x̄ − s", `${(M.NINE_MEAN - M.NINE_SD).toFixed(1)}`], ["x̄ + s", `${(M.NINE_MEAN + M.NINE_SD).toFixed(1)}`]] },
  celsius: { text: "記録された10日間の最高気温（°C）。", facts: () => [['mean', `${M.C_MEAN.toFixed(1)} °C`], ['SD', `${M.C_SD.toFixed(2)} °C`]] },
  convert: { text: "同じ10日間のデータを °F に変換していきます。まずすべての値を × 1.8 し、次に + 32 します。", facts: s => { const U = M.unitsAt(M.clk(s, 'units')); return [["現在の倍率", U.k.toFixed(2)], ["現在の加算", U.a.toFixed(1)]]; } },
  meanSd: { text: "平均(線)と、その両側 1 SD(帯)。かけ算は両方を伸ばし、足し算は平均を動かして SD は変えません。", facts: s => { const U = M.unitsAt(M.clk(s, 'units')); return [['mean', M.mean(U.vals).toFixed(2)], ['SD', M.sd(U.vals).toFixed(2)]]; } },
  dots5: { text: "クラスの通勤時間と、その箱ひげ図です。", facts: () => [['n', `${M.N}`]] },
  outlier: { text: `${M.OUTLIERS.join(', ')} 分:Q3 より 1.5 × IQR を超えて大きい値です。単独で描かれ、ひげはその手前で止まります。`, facts: () => [["上側フェンス", `${M.FENCE.hi}`], ['value', `${M.OUTLIERS.join(', ')}`]] },
  boxplot: { text: "五数要約の図:各区間にはおよそ 4 分の 1 の生徒が入ります。右のひげが長く、中央値が Q1 に近いので、右に歪んでいます。", facts: () => [['min', `${F.min}`], ['Q1', `${F.q1}`], ['median', `${F.med}`], ['Q3', `${F.q3}`], ['max', `${F.max}`]] },
  fences: { text: "フェンス:四分位数から 1.5 × IQR だけ外側の線です。目盛りの上にあるのは上側だけで、下側は 0 より下になります。", facts: () => [["下側フェンス", f(M.FENCE.lo)], ["上側フェンス", f(M.FENCE.hi)]] },
  bus: { text: "バス通学の生徒の通勤時間:ほぼ左右対称で、外れ値はありません。", facts: () => [['median', `${busF.med}`], ['IQR', `${busF.q3 - busF.q1}`], ['mean', M.mean(M.BUS).toFixed(1)]] },
  car: { text: "車通学の生徒の通勤時間:右に歪んでいて、外れ値が1つあります。", facts: () => [['median', `${carF.med}`], ['IQR', `${carF.q3 - carF.q1}`], ['mean', M.mean(M.CAR).toFixed(1)]] },
  medians: { text: "2つの中央値を同じ目盛りで示しました。中心の比較で、単位は分です。", facts: () => [['bus', `${busF.med}`], ['car', `${carF.med}`], ['difference', `${busF.med - carF.med}`]] },
  heights: { text: `${H.n} 人の女性の身長。棒の面積の合計が 1 になるようにそろえ、密度曲線の下に収まるようにしました。`, facts: () => [['x̄', `${M.H_MEAN.toFixed(1)} cm`], ['s', `${M.H_SD.toFixed(1)} cm`]] },
  curve: { text: `正規密度 N(${H.mu}, ${H.sigma}):μ について対称で、変曲点は μ ± σ にあり、全面積は 1 です。`, facts: () => [['μ', `${H.mu} cm`], ['σ', `${H.sigma} cm`]] },
  band: { text: "平均から標準偏差 k 個分以内の面積:どの正規分布でも同じです。", facts: s => { const k = M.bandK(M.clk(s, 'normal')); return [['k', `${k}`], ['area', M.RULE[k - 1].toFixed(4)], ["範囲内の身長", pc(M.WITHIN[k - 1], 1)]]; } },
  curve2: { text: `同じモデル N(${H.mu}, ${H.sigma}) です。`, facts: () => [['μ', `${H.mu}`], ['σ', `${H.sigma}`]] },
  area: { text: "x より左の面積:x より身長が低い女性の割合であり、x のパーセンタイルです。", facts: s => { const x = M.calcX(M.clk(s, 'ncalc')); return [['x', `${x.toFixed(1)} cm`], ['z', f(M.zOf(x), 2)], ['area', M.normCdf(x, H.mu, H.sigma).toFixed(3)]]; } },
  npHeights: { text: "身長と、期待される z 得点の関係:ほぼ直線なので、正規モデルは妥当です。", facts: () => [["1、2、3 SD 以内", M.WITHIN.map(w => pc(w, 1)).join(', ')]] },
  npTimes: { text: "通勤時間と、期待される z 得点の関係:点は右側で上向きに曲がります。右に歪んでいて、正規分布ではありません。", facts: () => [["x̄ − 2s", `${f(below2)} min`], ["最短時間", `${F.min} min`]] },
};
