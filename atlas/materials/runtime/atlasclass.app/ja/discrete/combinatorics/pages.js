// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const n0 = x => x.toLocaleString('en-US');
const O = M.OUTFIT.map(([, xs]) => xs.length);

export const PAGES = [
  {
    kicker: "第4章", title: "場合の数", sub: "すべて書き出さずに数える",
    body: `
      <p class="lede">4桁の錠には、${M.WHEELS}個のダイヤルそれぞれに${M.DIGITS}通りの選び方があります。暗証番号は全部で何通りでしょうか。10 + 10 + 10 + 10 ではありません。選ぶたびに可能性が掛け算されます。${M.DIGITS} × ${M.DIGITS} × ${M.DIGITS} × ${M.DIGITS} = ${n0(M.CODES)}。</p>
      <p>すべてを書き出さずに数えることを<b>組合せ論</b>といいます。パスワードの強さ、プログラムに必要なテストの数、ポーカーの役の確率、アルゴリズムにかかる時間(実行時間はしばしば手順の回数を数えたものです)は、これで決まります。</p>
      <p>この章では、和の法則と積の法則(4.1)、順列(4.2)、組合せ(4.3)、パスカルの三角形と二項定理(4.4)、鳩の巣原理(4.5)、包除原理(4.6)、漸化式(4.7)という道具をそろえます。</p>`,
    cam: cam('open'), lit: 'lock', look: {}, scene: 'open',
    fig: "1万通りの暗証番号",
  },
  {
    kicker: '4.1', title: "和の法則と積の法則", sub: "「または」は足し、「そして」は掛ける",
    body: `
      <p class="lede">すべての数え上げの土台には2つの法則があります。</p>
      <p><b>積の法則。</b> ある作業が順に行う複数の手順からなり、最初の手順の方法が <i>m</i> 通り、2番目の手順の方法が(最初がどれであっても)<i>n</i> 通りなら、両方を行う方法は ${t("m \\cdot n")} 通りです。</p>
      <p>図では、服装はシャツ(${O[0]}通り)、次にズボン(${O[1]}通り)、次に靴(${O[2]}通り)で決まります。<b>樹形図</b>は手順ごとに枝分かれし、根から葉までの経路1本が服装1通りに対応します。${O.join(' × ')} = ${M.OUTFITS}。</p>
      <p><b>和の法則。</b> ある作業が、重なりのない2つの<i>別々の</i>方法のどちらかで行えるとき、最初の方法が <i>m</i> 通り、2番目の方法が <i>n</i> 通りなら、全部で ${t("m + n")} 通りです。${M.SUMRULE[0]}種類のスープ<i>または</i>${M.SUMRULE[1]}種類のサラダから1品を選ぶ選び方は ${M.SUMRULE[0]} + ${M.SUMRULE[1]} = ${M.SUMRULE[0] + M.SUMRULE[1]} 通り、スープ<i>と</i>サラダを1品ずつ選ぶ選び方は ${M.SUMRULE[0]} × ${M.SUMRULE[1]} = ${M.SUMRULE[0] * M.SUMRULE[1]} 通りです。</p>
      <p>2つを組み合わせると、パスワードのようなものが数えられます。小文字26字と数字10字を使う6文字のパスワードは ${t('36^6')} = ${n0(36 ** 6)} 通りです。<i>数字を少なくとも1つ含む</i>ものは、全体から数字をまったく含まないものを引いた ${t('36^6 - 26^6')} = ${n0(36 ** 6 - 26 ** 6)} 通りです。余事象を数えるのが近道になることがよくあります。</p>`,
    cam: cam('tree'), lit: 'outfitTree', look: {}, scene: 'tree',
    fig: "服装の樹形図",
  },
  {
    kicker: '4.2', title: "順列", sub: "順序を区別する並べ方",
    body: `
      <p class="lede"><b>順列</b>とは、順序をつけた並べ方のことです。${M.RUNNERS}人の走者に金・銀・銅のメダルを渡す方法は何通りでしょうか。</p>
      <p>積の法則より、金は${M.RUNNERS}通り、銀は残りの${M.RUNNERS - 1}通り、銅は${M.RUNNERS - 2}通りなので、${M.RUNNERS} × ${M.RUNNERS - 1} × ${M.RUNNERS - 2} = ${M.PODIUMS} です。</p>
      <p><i>n</i> 個から <i>k</i> 個を選んで並べる順序つきの並べ方の数は</p>
      <div class="eq">${tex("P(n, k) = n(n-1)\\cdots(n-k+1) = \\frac{n!}{(n-k)!}")}</div>
      <p>です。ここで ${t("n! = n(n-1)\\cdots 2 \\cdot 1")}(「<i>n</i> の階乗」)、0! = 1 です。<i>n</i> 個すべてを並べると ${t('n!')} 通りで、${M.RUNNERS}人の走者のゴールの順序は ${n0(M.fact(M.RUNNERS))} 通りです。</p>
      <p>階乗は急速に大きくなります。52枚のトランプは ${t('52!')} ≈ ${(M.fact(52)).toExponential(1).replace('e+', ' × 10<sup>')}</sup> 通りに並べ替えられるので、よく切ったトランプは、これまでどのトランプも取ったことのない順序になっている可能性がほぼ確実です。</p>
      <p><b>重複を許す</b>場合は数え方が変わります。<i>n</i> 種類の記号から重複を許して長さ <i>k</i> の列を作ると ${t('n^k')} 通りです(錠の ${M.DIGITS}<sup>${M.WHEELS}</sup>)。</p>`,
    cam: cam('perm'), lit: 'podium', look: {}, scene: 'perm',
    fig: "金、銀、銅",
  },
  {
    kicker: '4.3', title: "組み合わせ", sub: "順序を区別しない選び方",
    body: `
      <p class="lede"><b>組合せ</b>とは、順序を考えない選び方のことです。${M.PEOPLE}人全員が握手をするとき、握手1回は<i>2人の組</i>で、{Ann, Ben} と {Ben, Ann} は同じです。</p>
      <p>まず順序つきの組を数えると ${M.PEOPLE} × ${M.PEOPLE - 1} = ${M.P(M.PEOPLE, 2)} です。どの握手も2つの順序で2回ずつ数えたので、握手は ${M.P(M.PEOPLE, 2)} / 2 = ${M.SHAKES} 回です。図では、${M.PEOPLE}個の点を結ぶ${M.SHAKES}本の辺にあたります。</p>
      <p>一般に、<i>k</i> 個の対象の集まりはどれも ${t('k!')} 通りの順序で現れるので、<i>n</i> 個の要素をもつ集合の <i>k</i> 個の要素からなる部分集合の数は</p>
      <div class="eq">${tex("\\binom{n}{k} = C(n, k) = \\frac{P(n,k)}{k!} = \\frac{n!}{k!\\,(n-k)!}")}</div>
      <p>です。「<i>n</i> コンビネーション <i>k</i>」と読みます。52枚のトランプから5枚の手札を選ぶ方法は ${t('\\binom{52}{5}')} = ${n0(M.C(52, 5))} 通りです。どの <i>k</i> 個を取るかを選ぶことは、どの ${t("n - k")} 個を残すかを選ぶことと同じなので、${t("\\binom{n}{k} = \\binom{n}{n-k}")} となります。</p>
      ${tbl(['', "順番を区別する", "順序を区別しない"], [["重複なし", `<i>P</i>(<i>n</i>, <i>k</i>) = <i>n</i>!/(<i>n</i> − <i>k</i>)!`, `<i>C</i>(<i>n</i>, <i>k</i>) = <i>n</i>!/(<i>k</i>!(<i>n</i> − <i>k</i>)!)`], ["重複あり", `<i>n</i><sup><i>k</i></sup>`, `<i>C</i>(<i>n</i> + <i>k</i> − 1, <i>k</i>)`]])}
      <p>最後の欄の「重複組合せ」は、重複を許す選び方を数えます。5種類のフレーバーから重複を許して3スクープ選ぶ方法は ${t('\\binom{7}{3}')} = ${M.C(7, 3)} 通りです。</p>`,
    cam: cam('comb'), lit: 'shakes', look: {}, scene: 'comb',
    fig: "15回の握手",
  },
  {
    kicker: '4.4', title: "パスカルの三角形と二項定理", sub: "各項は上の2つの和",
    body: `
      <p class="lede">数 ${t('\\binom{n}{k}')} を <i>n</i> = 0, 1, 2, … の各段に並べます。各項は上の2つの項の和になります。これが<b>パスカルの恒等式</b>です。</p>
      <div class="eq">${tex("\\binom{n}{k} = \\binom{n-1}{k-1} + \\binom{n-1}{k}.")}</div>
      <p>理由は次のとおりです。<i>n</i> 個のうち1つの要素に注目します。<i>k</i> 個の部分集合は、それを含む(残りの ${t("k - 1")} 個を ${t("n - 1")} 個から選ぶ)か、含まない(<i>k</i> 個すべてを ${t("n - 1")} 個から選ぶ)かのどちらかです。</p>
      <p>各段は、和の累乗の係数になっています。<b>二項定理</b>は次のとおりです。</p>
      <div class="eq">${tex("(x+y)^n = \\sum_{k=0}^{n} \\binom{n}{k} x^{n-k} y^{k}")}</div>
      <p>これは、<i>n</i> 個の因数のうち <i>k</i> 個から <i>y</i> を選んで項ができるからです。たとえば ${t('(x+y)^4')} = ${M.binom(4)} です。</p>
      <p><i>x</i> = <i>y</i> = 1 とおくと ${t("\\sum_k \\binom{n}{k} = 2^n")} が得られます。第6段の和は ${M.rowSum(6)} = 2<sup>6</sup> で、3.1 で見たように、6個の要素をもつ集合の部分集合の数に等しくなります。</p>
      <p>この三角形はブレーズ・パスカルの1654年の論文にちなんで名づけられましたが、それより何世紀も前に中国(楊輝、1261年)、ペルシャ、インドにも現れています。</p>`,
    cam: cam('pascal'), lit: 'triangle', look: {}, scene: 'pascal',
    fig: "パスカルの三角形",
  },
  {
    kicker: '4.5', title: "鳩の巣原理", sub: "鳩より巣が少ない",
    body: `
      <p class="lede"><i>k</i> 個の箱に <i>k</i> 個より多くの物を入れると、少なくとも1つの箱には2個以上入ります。当たり前に思えますが、驚くほど強力です。</p>
      <p>どんな${M.PIGEONS}人の中にも、誕生月が同じ2人がいます。${M.HOLES}か月が箱で、${M.PIGEONS} &gt; ${M.HOLES} だからです。図では人を順に入れていきます。${M.PIGEONS}番目の人には新しい行き先がありません。この原理は<i>どの</i>月かは教えてくれず、重なる月が必ずあることだけを教えてくれます。</p>
      <p><b>一般化:</b> <i>N</i> 個の物を <i>k</i> 個の箱に入れると、少なくとも1つの箱に ${t("\\lceil N/k \\rceil")} 個以上入ります。100人の中には、誕生月が同じ人が少なくとも ${t("\\lceil 100/12 \\rceil")} = ${M.ceilDiv(100, 12)} 人います。</p>
      <p>さらに3つの例です。</p>
      <ul>
        <li>1から10までの整数から6個を選ぶと、そのうち2つの和が11になります。(箱は5つの組 {1, 10}, {2, 9}, {3, 8}, {4, 7}, {5, 6} です。)</li>
        <li>どんな集団でも、集団内の友人の数が等しい2人がいます。(<i>n</i> 人なら友人の数は0から <i>n</i> − 1 までですが、0 と <i>n</i> − 1 は同時には起こりません。)</li>
        <li>大きい有限集合から小さい有限集合への関数は単射になれません(第3章)。</li>
      </ul>`,
    cam: cam('pigeon'), lit: 'people13', look: {}, scene: 'pigeon',
    fig: "13の誕生日、12か月",
  },
  {
    kicker: '4.6', title: "包除原理", sub: "足して、重なりを引いて、また足す",
    body: `
      <p class="lede">1から${M.N100}までの数のうち、2または3で割り切れるものはいくつあるでしょうか。</p>
      <p>2で割り切れるものは${M.BY2}個、3で割り切れるものは${M.BY3}個です。しかし ${M.BY2} + ${M.BY3} では6の倍数を2回数えています。6の倍数は${M.BY6}個(${t("\\lfloor 100/6 \\rfloor")})です。これを1回引きます。</p>
      <div class="eq">${tex(`|A \\cup B| = |A| + |B| - |A \\cap B| = ${M.BY2} + ${M.BY3} - ${M.BY6} = ${M.BY2OR3}.`)}</div>
      <p>図では、青いタイルが2の倍数、赤いタイルが3の倍数、濃いタイルが両方です。どちらでもない数は${M.N100 - M.BY2OR3}個です。</p>
      <p>集合が3つのときは、1つずつを足し、2つずつの共通部分を引き、3つの共通部分を足し戻します。3つの共通部分は3回足され3回引かれているからです。</p>
      <div class="eq">${tex("|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|")}</div>
      <p>2、3または5で割り切れる数は ${M.by(2)} + ${M.by(3)} + ${M.by(5)} − ${M.by(6)} − ${M.by(10)} − ${M.by(15)} + ${M.by(30)} = ${M.BY235} 個です。このパターンは、符号を交互にして、いくつの集合でも続きます。</p>`,
    cam: cam('incl', { dx: 1 }), lit: 'hundred', look: {}, scene: 'incl',
    fig: "2または3で割り切れる",
  },
  {
    kicker: '4.7', title: "漸化式", sub: "小さい場合から積み上げて数える",
    body: `
      <p class="lede"><i>n</i> のときの数が、<i>n</i> が小さいときの数を使うと最も簡単に表せることがあります。その表し方が<b>漸化式</b>です。</p>
      <p><b>ハノイの塔。</b> 円盤の山を杭Aから杭Cへ、1枚ずつ、大きい円盤を小さい円盤の上に置かないように動かします。<i>n</i> 枚を動かすには、上の ${t("n - 1")} 枚をBへ動かし、一番大きい円盤をCへ動かし、その上に ${t("n - 1")} 枚をのせます。したがって、手数は次の式を満たします。</p>
      <div class="eq">${tex("T(n) = 2\\,T(n-1) + 1, \\qquad T(1) = 1.")}</div>
      <p>これは 1, 3, 7, 15, … となり、帰納法(第2章)で ${t("T(n) = 2^n - 1")} が証明できます。図では ${M.DISCS} 枚を ${M.hanoiMoves(M.DISCS)} 手で解きます。伝説の ${M.LEGEND} 枚なら ${t('2^{64} - 1')} ≈ ${M.LEGEND_MOVES.toExponential(1).replace('e+', ' × 10<sup>')}</sup> 手で、1秒に1手として約 ${Math.round(M.LEGEND_YEARS / 1e9)} 十億年かかります。</p>
      <p><b>フィボナッチ数</b>は、${t("F_n = F_{n-1} + F_{n-2}")}(ただし ${t("F_1 = F_2 = 1")})で定義されます。${M.FIB.join(', ')}, … たとえば、1段または2段ずつ上がって <i>n</i> − 1 段の階段をのぼる方法の数がこれです。最後の一歩は1段か2段かで、数がより小さい2つの場合に分かれるからです。</p>
      <p>漸化式は再帰アルゴリズムの実行時間も表します。マージソートの ${t("T(n) = 2T(n/2) + n")} を解くと、おおよそ ${t("n \\log_2 n")} になります。</p>`,
    cam: cam('hanoi'), lit: 'discs', look: {}, scene: 'hanoi',
    fig: "ハノイの塔",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  lock: { text: `4つのダイヤルの錠。各ダイヤルは${M.DIGITS}通りで、それぞれ独立に選べる。`, facts: s => [['code', M.openAt(at(s, 'open')).code], ['codes', n0(M.CODES)]] },
  outfitTree: { text: "選択の樹形図。各段が1つの手順で、根から葉までの経路1本が服装1通りにあたる。", facts: () => [['outfits', `${O.join(' × ')} = ${M.OUTFITS}`]] },
  runners: { text: `${M.RUNNERS}人の走者。だれでも優勝できる。`, facts: () => [["すべてのゴールの順序", n0(M.fact(M.RUNNERS))]] },
  podium: { text: "金、銀、銅。順序が大切で、1人の走者が2つの順位をとることはない。", facts: () => [['ways', `${M.RUNNERS}·${M.RUNNERS - 1}·${M.RUNNERS - 2} = ${M.PODIUMS}`]] },
  shakes: { text: "2人の組ごとに握手が1回。組に順序はない。", facts: s => [['drawn', M.combAt(at(s, 'comb')).k], ['total', `C(${M.PEOPLE}, 2) = ${M.SHAKES}`]] },
  people: { text: `${M.PEOPLE}人が、それぞれ他の${M.PEOPLE - 1}人と握手する。`, facts: () => [["順序つきの組", M.P(M.PEOPLE, 2)], ['handshakes', M.SHAKES]] },
  triangle: { text: "パスカルの三角形。第 n 段には C(n, 0) … C(n, n) が並び、各項は上の2つの和。", facts: s => { const n = M.pascalAt(at(s, 'pascal')).n; return [['row', n], ['sum', `${M.rowSum(n)} = 2^${n}`]]; } },
  months: { text: "12か月が箱。", facts: () => [['boxes', M.HOLES]] },
  people13: { text: `${M.PIGEONS}人を誕生月に入れていく。${M.PIGEONS}番目の人は必ず同じ月になる。`, facts: s => [['placed', Math.min(M.pigeonAt(at(s, 'pigeon')).k, M.PIGEONS)]] },
  hundred: { text: "1から100までの数を10個ずつ並べた図。青は2で割り切れる数、赤は3で割り切れる数、濃い色は両方、つまり6で割り切れる数。", facts: () => [["2の倍数", M.BY2], ["3の倍数", M.BY3], ["6の倍数", M.BY6], ["2または3の倍数", M.BY2OR3]] },
  pegs: { text: "3本の杭。動かせるのは杭の一番上の円盤だけで、小さい円盤の上には置けない。", facts: () => [['pegs', 3]] },
  discs: { text: `${M.DISCS}枚の円盤を${M.hanoiMoves(M.DISCS)}手で移動: T(n) = 2T(n − 1) + 1 = 2ⁿ − 1。`, facts: s => [['move', `${M.hanoiAt(at(s, 'hanoi')).k} of ${M.MOVES.length}`]] },
};
