// The chapter, page by page (engineering thermodynamics, chapter 5: the second law): text on the left, and for the
// figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const C = M.CAR, K0 = M.K0;

export const PAGES = [
  {
    kicker: "第5章", title: "運動の第2法則", sub: "熱機関、冷蔵庫、そしてカルノー",
    body: `
      <p class="lede">第一法則は、エネルギーが保存されると言うだけで、過程がどちらの向きに進むかは言いません。熱いコーヒーのカップは部屋の中で冷めますが、ひとりでに温まり直すことはありません。エネルギーの保存だけを見れば、それでも矛盾はないのに、です。<b>熱力学第二法則</b>は、その向きと、どんな過程からも取り出せる有用な仕事の大きさを決めます。</p>
      <p>いちばん鋭い帰結は、熱機関についてです。発電所の炉は ${M.ENG.QH} MW の熱を供給します。${M.ENG.W} MW が仕事として出て、残りの ${M.ENG_QL} MW は川や大気に捨てなければなりません。どんなに巧みな設計でも、捨てるのを避けられません。第二法則は、低温の熱源を、高温の熱源と同じくらい必要なものにしているのです。</p>
      <p>この章では、熱機関と冷蔵庫について第二法則を述べ、可逆過程と現実の過程を区別し、性能の絶対的な限界を求めます。それが、二つの温度だけで決まるカルノー効率です。</p>`,
    cam: { target: [ST.engine - 1.6, 0, 0], az: 0, el: 4, dist: 25 }, lit: 'flows', look: {}, scene: 'engine',
    fig: "熱機関",
  },
  {
    kicker: '5.1', title: "熱機関とケルビン–プランクの表現", sub: "熱をすべて仕事に変えるサイクルはない",
    body: `
      <p class="lede"><b>熱源（熱エネルギー溜め）</b>とは、熱を取り出したり加えたりしても温度が変わらないほど大きな物体のことです。大気、湖、一定の温度に保たれた炉などがあります。<b>熱機関</b>は、その二つの間でサイクルを回す装置です。</p>
      <ol><li>温度 <i>T</i><sub>H</sub> の高温の熱源から熱 <i>Q</i><sub>H</sub> を受け取り、</li><li>その一部を仕事 <i>W</i><sub>net,out</sub> に変え、</li><li>残りの <i>Q</i><sub>L</sub> を、温度 <i>T</i><sub>L</sub> の低温の熱源に捨て、</li><li>それを繰り返します。</li></ol>
      <p>サイクル一周では Δ<i>U</i> = 0 なので、<i>W</i><sub>net,out</sub> = <i>Q</i><sub>H</sub> − <i>Q</i><sub>L</sub> です。<b>熱効率</b>は、熱のうち仕事になる割合です。</p>
      <div class="eq">${tex(String.raw`\eta_\text{th} = \frac{W_\text{net,out}}{Q_H} = 1 - \frac{Q_L}{Q_H}`)}</div>
      <p><b>例。</b>発電所：η = ${M.ENG.W}/${M.ENG.QH} = ${f(100 * M.ENG_ETA, 0)}% で、捨てる熱は <i>Q</i><sub>L</sub> = ${M.ENG.QH} − ${M.ENG.W} = ${M.ENG_QL} MW です。</p>
      <p>何も捨てない熱機関はありうるでしょうか。第二法則の<b>ケルビン–プランクの表現</b>は、ありえないと言います。<i>サイクルで動くどんな装置も、単一の熱源から熱を受け取って正味の仕事を生み出すことはできない。</i>どの熱機関も、より低温の熱源に熱を捨てなければならないので、η = 100% の熱機関はありません。</p>
      <p>これは実験的な事実です。これを破る装置を作った人はこれまでおらず、あらゆる試み、つまり<b>第二種永久機関</b>は、隠れた低温熱源や隠れた誤りがあることが分かってきました。</p>`,
    cam: { target: [ST.engine + 0.8, 0, 0], az: 0, el: 4, dist: 31 }, lit: 'kp', look: {}, scene: 'engine',
    fig: "可能な熱機関と不可能な熱機関",
  },
  {
    kicker: '5.2', title: "冷蔵庫、ヒートポンプ、そしてクラウジウスの表現", sub: "熱を高温側へ運ぶには仕事がいる",
    body: `
      <p class="lede">熱は、ひとりでに高温から低温へ流れます。逆向きに運ぶには、装置と仕事が必要です。<b>冷蔵庫</b>は、仕事 <i>W</i><sub>net,in</sub> を使って冷たい空間から熱 <i>Q</i><sub>L</sub> を取り除き、より温かい周囲へ <i>Q</i><sub>H</sub> = <i>Q</i><sub>L</sub> + <i>W</i><sub>net,in</sub> を捨てます。<b>ヒートポンプ</b>は同じ機械で、目的が逆です。家を暖めるために <i>Q</i><sub>H</sub> を届けます。</p>
      <p>その性能は<b>成績係数</b>で表します。ほしいものを、払うもので割ったものです。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{COP}_R &= \frac{Q_L}{W_\text{net,in}} \\ \text{COP}_{HP} &= \frac{Q_H}{W_\text{net,in}} = \text{COP}_R + 1\end{aligned}`)}</div>
      <p>効率とは違って、COP は 1 より大きくなりえますし、たいていは大きくなります。</p>
      <p><b>例。</b>冷蔵庫が、${M.FR.W} W の電力を使いながら、食品室から ${M.FR.QL} W の熱を取り除きます。COP<sub>R</sub> = ${M.FR.QL}/${M.FR.W} = ${f(M.COP_R, 1)} で、台所へ ${M.FR.QL} + ${M.FR.W} = ${M.FR_QH} W を捨てます。同じ機械をヒートポンプとして使うと、COP<sub>HP</sub> = ${M.FR_QH}/${M.FR.W} = ${f(M.COP_HP, 1)} になります。</p>
      <p>第二法則の<b>クラウジウスの表現</b>：<i>サイクルで動き、低温の物体から高温の物体へ熱を移す以外に何の効果も生まない装置を作ることはできない。</i>冷蔵庫には圧縮機が必要です。この二つの表現は同値です。一方を破る装置があれば、ふつうの熱機関や冷蔵庫と組み合わせて、もう一方も破れるからです。</p>`,
    cam: { target: [ST.fridge - 1.6, 0, 0], az: 0, el: 4, dist: 29 }, lit: 'rflows', look: {}, scene: 'fridge',
    fig: "冷蔵庫",
  },
  {
    kicker: '5.3', title: "可逆過程と不可逆過程", sub: "どんな現実の過程も届かない理想",
    body: `
      <p class="lede"><b>可逆過程</b>とは、逆向きに進めると、系も周囲も、どこにも跡を残さず、ちょうど始めの状態に戻る過程です。現実の過程はすべて<b>不可逆</b>です。</p>
      <p>不可逆性の原因、つまり<b>不可逆性</b>は、いたるところにあります。</p>
      <ul><li>仕事を内部エネルギーに変える<b>摩擦</b></li><li><b>有限の温度差を越える熱移動</b></li><li>気体が真空や低い圧力へ向かう<b>自由膨張</b></li><li>異なる物質の<b>混合</b></li><li>電気抵抗、非弾性変形、化学反応</li></ul>
      <p>図のブロックは、質量 ${M.SLIDE.m} kg、速さ ${M.SLIDE.V} m/s ですべり、短い距離で止まります。その ${f(M.SLIDE_KE, 0)} J の運動エネルギーは、ブロックと床の内部エネルギーになり、わずかに温まります。エネルギーは保存されています。しかし、その逆、つまり床が冷えて、そのエネルギーがブロックをもとの速さに押し戻すことは、決して起こりません。ブロックをもとに戻すには、外から ${f(M.SLIDE_KE, 0)} J の仕事を加えなければならず、床は温かいままです。周囲が変わったまま残るのです。</p>
      <p>可逆過程は理想化されたもので、非常にゆっくりで、摩擦がなく、限りなく小さい差で進む過程に近づけられます。これが重要なのは、それが最良の場合だからです。可逆な熱機関は最も多くの仕事を出し、可逆な圧縮機は最も少ない仕事で済みます。<b>内部可逆</b>な過程は、系の内部に不可逆性がなく、<b>完全可逆</b>な過程は、周囲にもありません。</p>`,
    cam: { target: [ST.irrev - 1.2, 0, 0], az: 6, el: 12, dist: 31 }, lit: 'never', look: {}, scene: 'irrev',
    fig: "一方向にしか進まない過程",
  },
  {
    kicker: '5.4', title: "カルノーサイクル", sub: "完全に可逆な熱機関",
    body: `
      <p class="lede">最良の熱機関は、1824 年にサディ・カルノーが提案した、四つの可逆過程からなるサイクルを回します。ピストンとシリンダーで動かしてみましょう。</p>
      <ol><li><b>1→2、<i>T</i><sub>H</sub> での可逆等温膨張。</b>シリンダーを高温熱源の上に置き、気体はゆっくり膨張して <i>T</i><sub>H</sub> のまま、<i>Q</i><sub>H</sub> を取り込みます。</li>
      <li><b>2→3、可逆断熱膨張。</b>断熱材の上で、気体は膨張を続け、<i>T</i><sub>H</sub> から <i>T</i><sub>L</sub> まで冷えます。</li>
      <li><b>3→4、<i>T</i><sub>L</sub> での可逆等温圧縮。</b>低温熱源の上で、気体は圧縮され、<i>Q</i><sub>L</sub> を捨てます。</li>
      <li><b>4→1、可逆断熱圧縮。</b>再び断熱材の上で、圧縮によって <i>T</i><sub>H</sub> まで温まります。</li></ol>
      <p><b>例。</b>1 kg の空気が、<i>T</i><sub>H</sub> = ${C.TH} K と <i>T</i><sub>L</sub> = ${C.TL} K の間で、${f(C.v1, 2)} から ${f(C.v2, 2)} m³/kg まで等温膨張します。<i>T</i> 一定の理想気体では <i>q</i> = <i>RT</i> ln(<i>v</i><sub>2</sub>/<i>v</i><sub>1</sub>) で、断熱変化では <i>Tv</i><sup><i>k</i>−1</sup> が一定なので、<i>v</i><sub>3</sub>/<i>v</i><sub>4</sub> = <i>v</i><sub>2</sub>/<i>v</i><sub>1</sub> = 2 となります。</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q_H &= (${M.AIR.R})(${C.TH})\ln 2 \\ &= ${f(M.QH_C, 2)}\ \text{kJ/kg} \\ q_L &= (${M.AIR.R})(${C.TL})\ln 2 \\ &= ${f(M.QL_C, 2)}\ \text{kJ/kg} \\ w &= q_H - q_L = ${f(M.W_C, 2)}\ \text{kJ/kg} \\ \eta &= ${f(M.W_C, 2)}/${f(M.QH_C, 2)} = ${f(100 * M.ETA_C, 1)}\%\end{aligned}`)}</div>
      <p>これはちょうど 1 − <i>T</i><sub>L</sub>/<i>T</i><sub>H</sub> = 1 − ${C.TL}/${C.TH} です。逆向きに回すと、すべての矢印が反転し、<b>カルノー冷凍機</b>になります。</p>`,
    cam: { target: [ST.carnot - 1.0, -0.2, 0], az: 0, el: 6, dist: 31 }, lit: 'cnow', look: {}, scene: 'carnot',
    fig: "カルノーサイクル",
  },
  {
    kicker: '5.5', title: "カルノーの原理", sub: "二つの温度で決まる限界",
    body: `
      <p class="lede">第二法則から、二つの<b>カルノーの原理</b>が導かれます。</p>
      <ol><li>不可逆な熱機関の効率は、同じ二つの熱源の間で動く可逆な熱機関の効率より、必ず低い。</li><li>同じ二つの熱源の間で動くすべての可逆な熱機関は、同じ効率をもつ。</li></ol>
      <p>したがって、可逆な熱機関の効率は熱源の温度だけで決まります。これが<b>熱力学温度（ケルビン）目盛り</b>を定めます：<i>Q</i><sub>H</sub>/<i>Q</i><sub>L</sub> = <i>T</i><sub>H</sub>/<i>T</i><sub>L</sub>。これを使うと、可能な最良の性能は</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\eta_\text{th,rev} &= 1 - \frac{T_L}{T_H} \\ \text{COP}_\text{R,rev} &= \frac{1}{T_H/T_L - 1} \\ \text{COP}_\text{HP,rev} &= \frac{1}{1 - T_L/T_H}\end{aligned}`)}</div>
      <p>となります。温度は必ずケルビンです。<i>T</i><sub>H</sub> を上げるか <i>T</i><sub>L</sub> を下げると限界が上がります。発電所がより高い蒸気温度を追い求めるのは、このためです。</p>
      <p><b>例。</b></p>
      <ul><li>${M.EX_ENG.TH} K と ${M.EX_ENG.TL} K の間で動く熱機関：効率は最大でも 1 − ${M.EX_ENG.TL}/${M.EX_ENG.TH} = ${f(100 * M.etaMax(M.EX_ENG.TH, M.EX_ENG.TL), 1)}%。</li>
      <li>${M.EX_FR.TH} °C の台所で ${M.EX_FR.TL} °C に保つ冷蔵庫：COP<sub>R</sub> ≤ 1/(${f(M.EX_FR.TH + K0, 2)}/${f(M.EX_FR.TL + K0, 2)} − 1) = ${f(M.COPR_MAX, 1)}。</li>
      <li>外が ${M.EX_HP.TL} °C のとき家を ${M.EX_HP.TH} °C に保つヒートポンプ：COP<sub>HP</sub> ≤ ${f(M.COPHP_MAX, 1)}。</li>
      <li>発明者が、${M.CLAIM.TH} K の熱源から ${M.CLAIM.QH} kJ を取り、${M.CLAIM.TL} K に捨てて ${M.CLAIM.W} kJ を出す熱機関を主張した場合：η = ${f(100 * M.CLAIM_ETA, 0)}% で、限界の ${f(100 * M.CLAIM_MAX, 0)}% を超えています。不可能です。</li></ul>
      <p>実際の機械は、これらの限界にはるかに及びませんが、限界は、どれだけ余地が残っているかを技術者に教えてくれます。</p>`,
    cam: { target: [ST.limits - 0.4, -0.3, 0], az: 0, el: 4, dist: 24 }, lit: 'limNow', look: {}, scene: 'limits',
    fig: "カルノー効率",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  hot: { text: "高温の熱源：炉や原子炉。温度を変えずに熱を供給します。", facts: () => [['Q_H', `${M.ENG.QH} MW`]] },
  cold: { text: "低温の熱源：川、湖、大気。捨てられた熱を吸収します。", facts: () => [['Q_L', `${M.ENG_QL} MW`]] },
  engine: { text: "熱機関はサイクルを回すので、エネルギーを蓄えません。サイクルごとに、入る熱 = 出る仕事 + 捨てる熱です。", facts: () => [['η', `${f(100 * M.ENG_ETA, 0)}%`]] },
  flows: { text: "エネルギーの流れ：入る熱 100 のうち、38 が仕事として出て、62 が捨てられます。", facts: () => [['Q_H', `${M.ENG.QH} MW`], ['W', `${M.ENG.W} MW`], ['Q_L', `${M.ENG_QL} MW`]] },
  kp: { text: "一つの熱源から得た熱をすべて仕事に変え、何も捨てない熱機関。ケルビン–プランクの表現は、これが存在できないと述べています。", facts: () => [["主張された η", '100%'], ['status', "第二法則に反する"]] },
  kitchen: { text: "温かい周囲。冷蔵庫の背面のコイルが、そこへ熱を捨てます。", facts: () => [['Q_H', `${M.FR_QH} W`]] },
  inside: { text: "熱が取り除かれる、冷たい食品室。", facts: () => [['Q_L', `${M.FR.QL} W`]] },
  fridge: { text: "冷蔵庫：圧縮機の仕事で駆動されるサイクルで、熱を低温から高温へ運びます。", facts: () => [['COP_R', f(M.COP_R, 1)], ["ヒートポンプとしての COP", f(M.COP_HP, 1)]] },
  rflows: { text: "取り除いた熱＋入る仕事＝捨てた熱：Q_H = Q_L + W。", facts: () => [['Q_L', `${M.FR.QL} W`], ['W', `${M.FR.W} W`], ['Q_H', `${M.FR_QH} W`]] },
  clausius: { text: "仕事を入れずに、熱を低温から高温へ運ぶ装置。クラウジウスの表現は、これが存在できないと述べています。", facts: () => [["入る W", '0'], ['status', "第二法則に反する"]] },
  floor: { text: "ブロックと床の間の摩擦が、ブロックの運動エネルギーを内部エネルギーに変え、両方をわずかに温めます。", facts: s => [["ここまでに散逸したエネルギー", `${f(M.SLIDE_KE * (1 - (1 - Math.min(M.slideU(s.c) / 0.6, 1)) ** 2), 1)} J`]] },
  block: { text: `${M.SLIDE.V} m/s で打ち出された ${M.SLIDE.m} kg のブロック。`, facts: () => [["始めの KE", `${f(M.SLIDE_KE, 0)} J`]] },
  never: { text: "逆の過程：温かい床が冷えて、ブロックを押し戻す。エネルギーは保存されますが、決して起こりません。摩擦は不可逆性だからです。", facts: () => [['observed', 'never']] },
  kebars: { text: "運動エネルギーはゼロまで減り、内部エネルギーは同じ量だけ増えます。", facts: () => [['total', `${f(M.SLIDE_KE, 0)} J、保存される`]] },
  gas: { text: "作動流体の一キログラムの空気。温度は等温変化では一定で、断熱変化では変わります。", facts: s => { const st = M.carAt(M.legOf(s.c), M.legU(s.c)); return [['T', `${st.T.toFixed(0)} K`], ['v', `${f(st.v, 3)} m³/kg`], ['P', `${f(st.P, 0)} kPa`]]; } },
  cpiston: { text: "摩擦のないピストンを、気体が平衡状態を通っていくほどゆっくり動かします。", facts: s => [['process', M.LEGS[M.legOf(s.c)].name]] },
  contact: { text: "シリンダーは、等温膨張では高温熱源の上に、断熱変化では断熱材の上に、等温圧縮では低温熱源の上に置かれます。", facts: s => [['now', ["高温熱源", 'insulation', "低温熱源", 'insulation'][M.legOf(s.c)]]] },
  cycle: { text: "二つの等温線（T_H は赤、T_L は青）と二つの断熱線。熱は等温線の上でだけ、それぞれただ一つの温度で出入りします。これが可逆であるための条件です。", facts: () => [['q_H', `${f(M.QH_C, 2)} kJ/kg`], ['q_L', `${f(M.QL_C, 2)} kJ/kg`], ['η', `${f(100 * M.ETA_C, 1)}%`]] },
  cnow: { text: "いまの状態。ループが囲む面積が、サイクルごとの正味の仕事です。", facts: s => { const st = M.carAt(M.legOf(s.c), M.legU(s.c)); return [['leg', M.LEGS[M.legOf(s.c)].name], ['T', `${st.T.toFixed(0)} K`], ['w_net', `${f(M.W_C, 2)} kJ/kg`]]; } },
  etaCurve: { text: "300 K の低温側に対するカルノー効率。最初は急に上がり、その後はしだいにゆるやかに、1 へ向かいます。", facts: () => [["600 K のとき", '50%'], ["1500 K のとき", `${f(100 * M.etaMax(1500), 0)}%`]] },
  example: { text: "800 K と 300 K の間で動く熱機関：どれほど完全な熱機関でも、熱のこの割合より多くを仕事にはできません。", facts: () => [['η_max', `${f(100 * M.etaMax(M.EX_ENG.TH, M.EX_ENG.TL), 1)}%`]] },
  claim: { text: "曲線の上にある主張された熱機関：同じ温度の間で動く可逆熱機関より効率が高いので、存在できません。", facts: () => [['claimed', `${f(100 * M.CLAIM_ETA, 0)}%`], ['limit', `${f(100 * M.CLAIM_MAX, 0)}%`]] },
  limNow: { text: "高温側の温度と、300 K で熱を捨てる場合にどんな熱機関でも達成できる最良の効率。", facts: s => [['T_H', `${M.limT(s.c).toFixed(0)} K`], ['η_max', `${f(100 * M.etaMax(M.limT(s.c)), 1)}%`]] },
};
