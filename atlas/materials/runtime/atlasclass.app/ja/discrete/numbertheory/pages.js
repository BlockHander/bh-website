// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const R = M.RSA;
const neg = x => (x < 0 ? `(−${-x})` : String(x));

export const PAGES = [
  {
    kicker: "第5章", title: "整数論", sub: "整数を割る",
    body: `
      <p class="lede">いま${M.START}時です。${M.ADD}時間後は、${M.START + M.ADD}時ではなく${M.END}時です。時計は<b>12を法として</b>数えます。12で割った余りだけを残すのです。</p>
      <div class="eq">${tex(`${M.START} + ${M.ADD} = ${M.START + M.ADD} \\equiv ${M.END} \\pmod{12}`)}</div>
      <p>同じ計算で、月曜日の${M.DAYS_AHEAD}日後が${M.DAY_AFTER}になることもわかります。${M.DAYS_AHEAD} = 7 · ${Math.floor(M.DAYS_AHEAD / 7)} + ${M.mod(M.DAYS_AHEAD, 7)} だからです。ちょうどの週数では何も変わらず、余りの${M.mod(M.DAYS_AHEAD, 7)}日だけ曜日が進みます。</p>
      <p>整数論は、約数と余りを通して整数を研究します。かつては最も純粋な数学と呼ばれましたが、いまではインターネット上のほぼすべての通信を守っています。この章の最後にあるRSA暗号は、これらの考え方だけでできています。</p>
      <p>この章では、約数と素数(5.1)、最大公約数とユークリッドの互除法(5.2)、合同式による計算(5.3)、逆元とフェルマーの小定理(5.4)、RSA暗号(5.5)を扱います。</p>`,
    cam: cam('open'), lit: 'hand', look: {}, scene: 'open',
    fig: "mod 12 の計算",
  },
  {
    kicker: '5.1', title: "約数と素数", sub: "エラトステネスのふるい",
    body: `
      <p class="lede">整数 <i>a</i> ≠ 0 と <i>b</i> について、ある整数 <i>k</i> があって ${t("b = ak")} となるとき、<i>a</i> は <i>b</i> を<b>割り切る</b>といい、${t("a \\mid b")} と書きます。このとき <i>a</i> は <i>b</i> の<b>約数</b>(因数)、<i>b</i> は <i>a</i> の<b>倍数</b>です。</p>
      <p><b>除法の原理。</b> 任意の整数 <i>a</i> と正の整数 <i>d</i> に対して、${t("a = dq + r")} かつ ${t("0 \\le r < d")} を満たす <i>q</i> と <i>r</i> がただ1組あります。余り <i>r</i> は ${t("a \\bmod d")} です。</p>
      <p>整数 <i>p</i> &gt; 1 は、正の約数が1と <i>p</i> だけのとき<b>素数</b>であり、そうでないときは<b>合成数</b>です。1は、そのどちらでもありません。</p>
      <p><b>算術の基本定理:</b> 1より大きいすべての整数は、順序を除いて、ただ1通りに素数の積で表されます。${[360, 1001, 2026].map(n => `${n} = ${M.factor(n).join(' · ')}`).join('; ')}。</p>
      <p><b>エラトステネスのふるい</b>は、<i>n</i> までの素数を見つけます。2の倍数(2は除く)を消し、残った次の数3の倍数を消し、次に5の倍数を消し、と続けます。最後まで残ったものが素数です。ふるいに使うのは ${t('\\sqrt{n}')} までの素数で十分です。合成数は、その平方根以下の因数をもつからです。<i>n</i> = ${M.SIEVE_N} なら ${M.SIEVERS.join(', ')} で、${M.PRIMES.length}個の素数が残ります。</p>
      <p>${M.PRIMES.join(', ')}。</p>
      <p>素数は無限にあります(ユークリッド、第2章)が、だんだんまばらになります。<b>素数定理</b>は、<i>x</i> の近くでは約${t("\\ln x")}個に1個の数が素数であることを述べます。</p>`,
    cam: cam('sieve'), lit: 'sieve', look: {}, scene: 'sieve',
    fig: "エラトステネスのふるい",
  },
  {
    kicker: '5.2', title: "最大公約数", sub: "ユークリッドの互除法",
    body: `
      <p class="lede"><b>最大公約数</b> ${t("\\gcd(a, b)")} は、<i>a</i> と <i>b</i> の両方を割り切る最大の整数です。最大公約数が1である2つの数は<b>互いに素</b>です。</p>
      <p>大きい数では、約数を並べるのは遅い方法です。<b>ユークリッドの互除法</b>(『原論』第VII巻、紀元前 c. 300 年)は速く、1つの事実に基づいています。${t("\\gcd(a, b) = \\gcd(b, a \\bmod b)")} です。<i>a</i> と <i>b</i> を割り切るものは ${t("a - qb")} も割り切るからです。割って、余りを残し、余りが0になるまで繰り返します。</p>
      ${tbl(['step', 'division', 'remainder'], M.STEPS.map(([a, b, q, r], i) => [i + 1, `${a} = ${q} · ${b} + ${r}`, r]))}
      <p>最後の0でない余りが最大公約数です。${t(`\\gcd(${M.GA}, ${M.GB}) = ${M.GCD}`)}。</p>
      <p>図は、これを幾何として描きます。${M.GA} × ${M.GB} の長方形から、入る最大の正方形を切り取り(一辺${M.GB}の正方形が二つ)、残ったもの(${M.STEPS[0][3]} × ${M.GB})からまた入る最大の正方形を切り取り、と続けます。最後にちょうど入る正方形の一辺は${M.GCD}で、${M.GCD}個の正方形が長方形全体を敷き詰めます。</p>
      <p><b>ベズーの等式:</b> 最大公約数は、つねに2つの数の一次結合で表せます。手順を逆にたどると、${M.GCD} = ${neg(M.BEZ[0])} · ${M.GA} + ${neg(M.BEZ[1])} · ${M.GB} です。5.4 では、これで逆元を求めます。</p>
      <p><b>最小公倍数</b>はそこから求まります。${t("\\operatorname{lcm}(a, b) = ab / \\gcd(a, b)")}。ここでは ${M.GA} · ${M.GB} / ${M.GCD} = ${M.LCM} です。</p>`,
    cam: cam('gcd'), lit: 'squares', look: {}, scene: 'gcd',
    fig: "長方形から切り出す正方形",
  },
  {
    kicker: '5.3', title: "合同式", sub: "n を法とする合同",
    body: `
      <p class="lede">整数 <i>a</i> と <i>b</i> が<b>n を法として合同</b>であるとは、<i>n</i> が ${t("a - b")} を割り切ることで、${t("a \\equiv b \\pmod n")} と書きます。<i>n</i> で割った余りが等しいということです。これは3.4の同値関係で、同値類は <i>n</i> 個です。</p>
      <p>合同式は加法と乗法を保ちます。${t("a \\equiv b")} かつ ${t("c \\equiv d \\pmod n")} ならば、</p>
      <div class="eq">${tex("a + c \\equiv b + d \\quad\\text{and}\\quad ac \\equiv bd \\pmod n.")}</div>
      <p>です。したがって、各段階で剰余をとって数を小さく保てます。${t('7^{100}')} の一の位を考えましょう。7の累乗の一の位は 7, 9, 3, 1, 7, … と4個ごとに繰り返し、100は4の倍数なので、${t('7^{100}')} の一の位は ${M.powmod(7, 100, 10)} です。</p>
      <p>図は <b>mod 7 の掛け算表</b>です。各行には、0でない剰余がちょうど1回ずつ並ぶので、どの行にも1があります。つまり、0でないどの数にも、掛けて1になる相手がいます。これは7が素数だから成り立ちます。</p>
      <p>mod 6 では成り立ちません。2の行は ${M.ROW2_MOD6.join(', ')} で、1に届きません。${t("\\gcd(2, 6) = 2")} だからです。</p>
      <p>日常での使い道は、チェックディジット(ISBN-13は、各桁の重み付きの和が mod 10 で ≡ 0 のとき正しい)、ハッシュテーブル(キーを位置 ${t("k \\bmod m")} に格納する)、カレンダーなどです。</p>`,
    cam: cam('table'), lit: 'modTable', look: {}, scene: 'table',
    fig: "mod 7 の掛け算",
  },
  {
    kicker: '5.4', title: "逆元とフェルマーの小定理", sub: "n を法とする割り算",
    body: `
      <p class="lede"><i>n</i> を法とする <i>a</i> の<b>逆元</b>は、${t("a \\bar a \\equiv 1 \\pmod n")} となる数 ${t("\\bar a")} です。これで割り算ができます。${t("ax \\equiv b")} を ${t("x \\equiv \\bar a b")} として解きます。</p>
      <p>逆元が存在するための必要十分条件は ${t("\\gcd(a, n) = 1")} で、ベズー(5.2)の等式で逆元が求まります。${t("sa + tn = 1")} ならば ${t("sa \\equiv 1")} です。mod 7 では、3の逆元は ${M.inverse(3, 7)} です。3 · ${M.inverse(3, 7)} = ${3 * M.inverse(3, 7)} = 2 · 7 + 1 だからです。</p>
      <p><b>フェルマーの小定理</b>(1640年): <i>p</i> が素数で <i>p</i> が <i>a</i> を割り切らないならば、</p>
      <div class="eq">${tex("a^{p-1} \\equiv 1 \\pmod p.")}</div>
      <p>図は、mod ${M.P7} で${M.BASE}を何度も掛けていきます。${M.POWERS.join(', ')}。${M.P7 - 1}回で1に戻るので、${t(`${M.BASE}^{${M.P7 - 1}} \\equiv 1 \\pmod{${M.P7}}`)} です。ここでは、累乗が0でないすべての剰余を通るので、3は mod 7 の<b>原始根</b>です。</p>
      <p>成り立つ理由は次のとおりです。剰余 1, …, <i>p</i> − 1 に <i>a</i> を掛けると、並べ替わるだけです(5.3の表の各行は並べ替えです)。そのため、積が一致して ${t("a^{p-1}(p-1)! \\equiv (p-1)!")} となり、${t('(p-1)!')} を約分すると ${t("a^{p-1} \\equiv 1")} が残ります。</p>
      <p>その結果、${t('a^{p-2}')} は mod <i>p</i> での <i>a</i> の逆元です。また、巨大な累乗も小さくできます。${t("3^{100} \\bmod 7")}: 100 = 6 · 16 + 4 なので、${t("3^4 \\bmod 7")} = ${M.powmod(3, 100, 7)} です。</p>`,
    cam: cam('powers'), lit: 'powers', look: {}, scene: 'powers',
    fig: "3の累乗、mod 7",
  },
  {
    kicker: '5.5', title: "RSA", sub: "公開された錠を、たった1つの鍵だけが開ける",
    body: `
      <p class="lede">1977年、リベスト、シャミア、エーデルマンは、会ったことのない相手にだれでも秘密を送る方法を発表しました。その安全性は、1つの非対称性に基づいています。2つの大きな素数を掛けるのは簡単ですが、その積を素数に分解し直すのは非常に難しいと考えられているのです。</p>
      <p><b>鍵を作る</b>(計算を確かめられるように、小さい素数を使います)。</p>
      <ol>
        <li>素数 <i>p</i> = ${R.p}、<i>q</i> = ${R.q} を選びます。すると <i>n</i> = <i>pq</i> = ${R.n} です。</li>
        <li>${t("\\varphi = (p-1)(q-1)")} = ${R.p - 1} · ${R.q - 1} = ${R.phi} を計算します。</li>
        <li>${t("\\gcd(e, \\varphi) = 1")} となる <i>e</i> を選びます。<i>e</i> = ${R.e}。</li>
        <li>mod φ での <i>e</i> の逆元 <i>d</i> を求めます(5.4)。<i>d</i> = ${R.d}。${R.e} · ${R.d} = ${R.e * R.d} = ${(R.e * R.d - 1) / R.phi} · ${R.phi} + 1 だからです。</li>
      </ol>
      <p><b>公開鍵</b> (<i>n</i>, <i>e</i>) = (${R.n}, ${R.e}) を公開します。<b>秘密鍵</b> <i>d</i> = ${R.d} は秘密にします。</p>
      <p>メッセージ <i>m</i> &lt; <i>n</i> を<b>暗号化</b>します。${t("c = m^e \\bmod n")}。<i>m</i> = ${R.m} なら ${t(`${R.m}^{${R.e}} \\bmod ${R.n} = ${R.c}`)} です。</p>
      <p><b>復号</b>します。${t("m = c^d \\bmod n")}: ${t(`${R.c}^{${R.d}} \\bmod ${R.n} = ${R.back}`)}、つまりもとのメッセージに戻ります。</p>
      <p>これがうまくいくのは ${t("ed \\equiv 1 \\pmod{\\varphi}")} だからで、フェルマーの定理(オイラーの形)から ${t("m^{ed} \\equiv m \\pmod n")} になります。<i>d</i> を求めるには、攻撃者は φ を知る必要があり、そのためには <i>p</i> と <i>q</i> が必要です。ここでは、だれでも ${R.n} を因数分解できます。実際の鍵は数百桁の素数を使い、普通のコンピュータでは、既知のどの方法でも実用的な時間では終わりません。</p>`,
    cam: cam('rsa'), lit: 'keys', look: {}, scene: 'rsa',
    fig: "RSAを通るメッセージ",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  clock: { text: "mod 12 の整数。円に並んだ12個の剰余で、12を過ぎて数えると一周して戻る。", facts: () => [['residues', 12]] },
  hand: { text: `針は${M.START}時から${M.ADD}時間進む。`, facts: () => [[`${M.START} + ${M.ADD}`, `${M.START + M.ADD} ≡ ${M.END}`]] },
  sieve: { text: `1から${M.SIEVE_N}までの数。${M.SIEVERS.join(', ')}の倍数を順に消し、残ったもの(青)が素数。`, facts: () => [['primes', M.PRIMES.length], ["ふるいに使う素数", M.SIEVERS.join(', ')]] },
  rect: { text: `${M.GA} × ${M.GB} の長方形。辺の長さが2つの数。`, facts: () => [['gcd', M.GCD], ['lcm', M.LCM]] },
  squares: { text: "入る最大の正方形を何度も切り取る。最後の正方形の大きさは、それ以前のすべてを割り切る。", facts: s => [["切り取った正方形", M.gcdAt(at(s, 'gcd')).k], ["最後の辺", M.GCD]] },
  modTable: { text: "a, b = 1 から 6 についての積 a · b mod 7。どの行にも1から6が1回ずつ並ぶので、どの数にも逆元がある。", facts: s => { const r = M.tableAt(at(s, 'table')).r + 1; return [['row', r], ['inverse', M.inverse(r, M.P7)]]; } },
  residues: { text: "mod 7 の剰余 0 から 6。", facts: () => [['modulus', M.P7]] },
  powers: { text: `${M.BASE}の累乗 mod ${M.P7}。1段ごとに${M.BASE}を掛ける。${M.P7 - 1}回で累乗は1になる。フェルマーの定理のとおり。`, facts: s => { const k = Math.max(1, M.powersAt(at(s, 'powers')).k); return [['power', `3^${k} ≡ ${M.POWERS[k - 1]}`]]; } },
  message: { text: "n より小さい数に符号化したメッセージ。", facts: () => [['m', R.m]] },
  keys: { text: "公開鍵 (n, e) で暗号化し、秘密鍵 d で復号する。d は mod (p − 1)(q − 1) での e の逆元。", facts: () => [['n', `${R.p} × ${R.q} = ${R.n}`], ['e', R.e], ['d', R.d]] },
  cipher: { text: "暗号文。盗聴者に見えるもの。", facts: () => [['c', R.c]] },
};
