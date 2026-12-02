// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every set, map and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const set = xs => `{${xs.join(', ')}}`;
const yes = b => (b ? 'yes' : 'no');

export const PAGES = [
  {
    kicker: "第3章", title: "集合・関数・関係", sub: "数学の名詞",
    body: `
      <p class="lede"><b>集合</b>とは、互いに異なるものの集まりで、そのものを<b>要素</b>といいます。数の体系からグラフ、データベースの表まで、数学のほとんどすべての対象は集合から作られています。</p>
      <p>図では<b>全体集合</b>が <i>U</i> = ${set([1, 2, '…', 12])} です。集合 <i>A</i> は2の倍数、集合 <i>B</i> は3の倍数からなります。</p>
      <div class="eq">${tex(`A = \\{${M.A.join(', ')}\\}, \\quad B = \\{${M.B.join(', ')}\\}`)}</div>
      <p>各数は、それぞれの領域に入ります。${M.INTER.join(' and ')} は6の倍数なので両方に入ります。四つの数 ${set(M.members(M.OPS[3][2]))} は、どちらにも入りません。このような図を<b>ベン図</b>といいます。</p>
      <p>記法です。${t("x \\in A")} は <i>x</i> が <i>A</i> の要素であること、${t("A \\subseteq B")} は <i>A</i> のすべての要素が <i>B</i> に入ること、${t('|A|')} は要素の個数(ここでは ${t(`|A| = ${M.A.length}`)})、∅ は<b>空集合</b>を表します。順序や重複は関係しません。{1, 2} = {2, 1, 1} です。</p>
      <p>この章では、集合の演算(3.1)、関数(3.2)、無限集合の大きさ(3.3)、関係(同値関係(3.4)と半順序(3.5))を扱います。</p>`,
    cam: cam('open'), lit: 'elements', look: {}, scene: 'open',
    fig: "2の倍数と3の倍数",
  },
  {
    kicker: '3.1', title: "集合の演算", sub: "和集合、共通部分、差集合、補集合",
    body: `
      <p class="lede">集合は、命題(第1章)とよく似た形で組み合わせられ、<i>または</i>、<i>かつ</i>、<i>でない</i>が、それぞれ和集合、共通部分、補集合になります。</p>
      ${tbl(['operation', 'members', 'here'], [
        ["和集合 <i>A</i> ∪ <i>B</i>", "<i>A</i> または <i>B</i>(または両方)に属する", set(M.UNION)],
        ["共通部分 <i>A</i> ∩ <i>B</i>", "両方に含まれる", set(M.INTER)],
        ["差集合 <i>A</i> − <i>B</i>", "<i>A</i> に属し <i>B</i> に属さない", set(M.members(M.OPS[2][2]))],
        ["補集合 <i>A</i>ᶜ", "<i>U</i> に属し <i>A</i> に属さない", set(M.U.filter(x => !M.inA(x)))],
      ])}
      <p><b>和集合の要素数。</b> |<i>A</i>| と |<i>B</i>| を足すと共通部分を2回数えるので、1回分を引きます。</p>
      <div class="eq">${tex("|A \\cup B| = |A| + |B| - |A \\cap B|")}</div>
      <p>ここでは ${M.A.length} + ${M.B.length} − ${M.INTER.length} = ${M.UNION.length} です。これは<b>包除原理</b>(第4章)の最も単純な場合です。</p>
      <p>ド・モルガンの法則は集合でも成り立ちます。${t("(A \\cup B)^c = A^c \\cap B^c")}。図では、和集合の補集合は ${set(M.members(M.OPS[3][2]))} で、偶数でも3の倍数でもない数です。</p>
      <p>さらに二つの構成があります。<b>べき集合</b> 𝒫(<i>S</i>) は <i>S</i> のすべての部分集合の集合です。<i>n</i> 個の要素をもつ集合には ${t('2^n')} 個の部分集合があります。各要素が入るか入らないかだからです({<i>a</i>, <i>b</i>, <i>c</i>} では ${M.POW})。<b>直積</b> ${t("A \\times B")} は順序対 (<i>a</i>, <i>b</i>) の集合で、${t("|A \\times B| = |A| \\cdot |B|")} です。ここでは ${M.A.length} · ${M.B.length} = ${M.A.length * M.B.length} 個の組です。</p>`,
    cam: cam('ops'), lit: 'result', look: {}, scene: 'ops',
    fig: "四つの演算",
  },
  {
    kicker: '3.2', title: "関数", sub: "単射、全射、そして全単射",
    body: `
      <p class="lede"><b>関数</b> ${t("f: X \\to Y")} は、<b>定義域</b> <i>X</i> の各要素に、<b>終域</b> <i>Y</i> の要素をちょうど1つずつ対応させます。<i>X</i> のどの要素からも矢印が1本出ます。<i>Y</i> の要素には、何本の矢印が入ってもかまいません。</p>
      <ul>
        <li><b>単射</b>(1対1): <i>X</i> のどの2つの要素も同じ行き先にならない。${t("f(a) = f(b) \\Rightarrow a = b")}。</li>
        <li><b>全射</b>(上への写像): <i>Y</i> のどの要素にも矢印が届く。届いた値の集合を<b>値域</b>という。</li>
        <li><b>全単射</b>は、その両方で、完全な対応になる。全単射だけが、矢印を逆向きにした<b>逆関数</b> ${t('f^{-1}')} をもつ。</li>
      </ul>
      ${tbl(['function', 'one-to-one', 'onto'], M.FUNCS.map(f => [f[0], yes(M.injective(f)), yes(M.surjective(f))]))}
      <p>図は四つの関数を順に見せます。赤は、2回届く(単射でない)か、まったく届かない(全射でない)終域の要素を示します。</p>
      <p>有限集合では、個数を数えると多くのことがわかります。単射には ${t("|X| \\le |Y|")}、全射には ${t("|X| \\ge |Y|")}、全単射には ${t("|X| = |Y|")} が必要です。最初の事実を裏返したものが、鳩の巣原理(第4章)です。</p>
      <p><b>合成関数</b> ${t("g \\circ f")} は、まず <i>f</i> を、次に <i>g</i> を適用します。${t("(g \\circ f)(x) = g(f(x))")}。</p>`,
    cam: cam('funcs'), lit: 'arrows', look: {}, scene: 'funcs',
    fig: "四つの関数",
  },
  {
    kicker: '3.3', title: "濃度と無限", sub: "ほかより大きい無限集合がある",
    body: `
      <p class="lede">2つの集合のあいだに全単射があるとき、それらは同じ<b>濃度</b>をもつといいます。有限集合では、要素の個数が同じということにすぎません。無限集合では、意外な結論に導かれます。</p>
      <p>集合が<b>可算</b>であるとは、有限であるか、自然数全体 ℕ = {0, 1, 2, …} と同じ濃度をもつことです。その要素を、1番目、2番目、3番目、…と並べられるということです。</p>
      <p>整数全体 ℤ は、自然数の2倍あるように見えますが、可算です。${[0, 1, 2, 3, 4, 5, 6].map(M.toZ).map(x => (x < 0 ? `−${-x}` : x)).join(', ')}, … と並べます。どの整数もちょうど1回現れるので、これは全単射 ℕ → ℤ です。正の有理数も可算です(分数を、分子と分母の和の順に並べます)。</p>
      <p><b>カントールの対角線論法</b>(1891年)は、無限の2進数列が可算で<b>ない</b>ことを示します。すべての数列がリストに入っていると仮定します。対角線を反転させて新しい数列を作ります。その <i>i</i> 桁目は、<i>i</i> 番目の数列の <i>i</i> 桁目の反対にします。図では、対角線は ${M.DIAG.join('')}… と読めるので、新しい数列は ${M.FLIP}… で始まります。</p>
      <p>新しい数列は、1番目の数列と1桁目で、2番目の数列と2桁目で、と違っていて、リストのどの行にもありません。したがって、すべてを含むリストは存在しません。</p>
      <p>2進数列は0と1のあいだの実数(の2進展開)と同じようにふるまうので、<b>実数は非可算</b>です。ℕ より真に大きい無限です。</p>`,
    cam: cam('diag'), lit: 'flipped', look: {}, scene: 'diag',
    fig: "反転させた対角線",
  },
  {
    kicker: '3.4', title: "関係と同値", sub: "反射律、対称律、推移律",
    body: `
      <p class="lede">集合 <i>A</i> 上の<b>関係</b> <i>R</i> は、${t("A \\times A")} の順序対の集合です。(<i>a</i>, <i>b</i>) がそれに含まれるとき ${t("a \\mathrel{R} b")} と書きます。「より小さい」「割り切る」「誕生日が同じ」は関係です。</p>
      ${tbl(['property', 'meaning'], [
        ['reflexive', "すべての <i>a</i> について <i>a R a</i>"],
        ['symmetric', "<i>a R b</i> ならば <i>b R a</i>"],
        ['antisymmetric', "<i>a R b</i> かつ <i>b R a</i> ならば <i>a</i> = <i>b</i>"],
        ['transitive', "<i>a R b</i> かつ <i>b R c</i> ならば <i>a R c</i>"],
      ])}
      <p><b>同値関係</b>は、反射律、対称律、推移律を満たす関係で、「ある点で同じ」のようにふるまいます。その<b>同値類</b>は、集合を重ならない部分に分けます。これが<b>分割</b>です。</p>
      <p>図では、<i>a</i> − <i>b</i> が ${M.MOD} の倍数のとき(その数を ${M.MOD} で割った余りが同じとき)、<i>a</i> ~ <i>b</i> とします。{0, …, 11} で確かめると、反射律は${yes(M.REFLEXIVE)}、対称律は${yes(M.SYMMETRIC)}、推移律は${yes(M.TRANSITIVE)}です。${M.MOD}個の類は次のとおりです。</p>
      ${tbl(['class', 'members'], M.CLASSES.map((c, r) => [`[${r}]`, `${set(c)}, …`]))}
      <p>どの数も、ちょうど1つの類に入ります。この関係、つまり mod <i>n</i> の合同は、第5章の土台です。</p>`,
    cam: cam('equiv'), lit: 'classes', look: {}, scene: 'equiv',
    fig: "mod 3 の類",
  },
  {
    kicker: '3.5', title: "半順序", sub: "約数関係と、ハッセ図",
    body: `
      <p class="lede"><b>半順序</b>は、反射律、<b>反対称律</b>、推移律を満たす関係です。ものに順序をつけますが、すべてのものに順序がつくとは限りません。</p>
      <p>正の整数の「割り切る」は半順序です。<i>a</i> | <i>a</i> が成り立ち、<i>a</i> | <i>b</i> かつ <i>b</i> | <i>a</i> ならば <i>a</i> = <i>b</i>、<i>a</i> | <i>b</i> かつ <i>b</i> | <i>c</i> ならば <i>a</i> | <i>c</i> です。</p>
      <p><b>ハッセ図</b>は、半順序をコンパクトに描きます。各要素は点で、<i>a</i> が <i>b</i> より下にあり、その間に何もないとき、<i>a</i> から <i>b</i> へ上向きの辺を引きます。ループ(反射律)と近道(推移律)は読み取れるので描きません。図は ${M.TOP} の約数 ${set(M.DIVS)} を、${M.COVERS.length}本の辺で示します。${M.COVERS.map(([a, b]) => `${a}–${b}`).join(', ')}。</p>
      <p>2つの要素の一方が他方より下にあるとき、それらは<b>比較可能</b>であるといいます。ここでは ${M.INCOMPARABLE.map(([a, b]) => `${a} and ${b}`).join(', ')} は比較できません。どちらも他方を割り切らないからです。これが、この順序を<i>半</i>順序にしています。<b>鎖</b>は、どの2つも比較可能な要素の集合で、図でのぼる ${M.CHAINS[0].join(' | ')} や ${M.CHAINS[1].join(' | ')} がその例です。</p>
      <p><b>全順序</b>は、どの2つも比較可能にするもので、整数の ≤ がそうです。半順序は前提条件を表します。その下にあるすべてが終わったら作業を始められ、<b>トポロジカルソート</b>は、そのすべてを守る順序に要素を並べます。</p>`,
    cam: cam('poset'), lit: 'chain', look: {}, scene: 'poset',
    fig: "12の約数",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  openA: { text: `集合 A: U の中の2の倍数。`, facts: () => [['A', set(M.A)], ['|A|', M.A.length]] },
  openB: { text: `集合 B: U の中の3の倍数。`, facts: () => [['B', set(M.B)], ['|B|', M.B.length]] },
  elements: { text: "U の12個の要素を、それぞれの領域に置いた図。A だけ、両方、B だけ、どちらでもない。", facts: () => [["両方に含まれる", set(M.INTER)], ["どちらにも入らない", set(M.members(M.OPS[3][2]))]] },
  opsA: { text: "集合 A: 2の倍数。", facts: () => [['|A|', M.A.length]] },
  opsB: { text: "集合 B: 3の倍数。", facts: () => [['|B|', M.B.length]] },
  result: { text: "示された演算の結果の要素が、浮き上がって点灯している。", facts: s => { const o = M.OPS[M.opsAt(at(s, 'ops')).k]; return [[o[1], `${o[0]} = ${set(M.members(o[2]))}`], ['size', M.members(o[2]).length]]; } },
  domain: { text: "定義域。どの要素からも矢印がちょうど1本出る。", facts: s => [['size', M.FUNCS[M.funcsAt(at(s, 'funcs')).k][1].length]] },
  codomain: { text: "終域。赤は、2回以上届くか、まったく届かない要素。", facts: s => [['size', M.FUNCS[M.funcsAt(at(s, 'funcs')).k][2].length]] },
  arrows: { text: "関数の矢印。", facts: s => { const f = M.FUNCS[M.funcsAt(at(s, 'funcs')).k]; return [['kind', f[0]], ['one-to-one', yes(M.injective(f))], ['onto', yes(M.surjective(f))]]; } },
  list: { text: "すべての無限2進数列を並べたと仮定したリスト(最初の六つの数列の、最初の六桁を表示)。対角線が赤く点灯している。", facts: () => [['diagonal', M.DIAG.join('') + '…']] },
  flipped: { text: "対角線のすべての桁を反転したもの。数列 i と i 桁目で異なるので、リストにない。", facts: () => [["新しい数列", M.FLIP + '…']] },
  classes: { text: `mod ${M.MOD} の合同による同値類。余りが 0, 1, 2 の数。`, facts: () => M.CLASSES.map((c, r) => [`[${r}]`, `${set(c)}, …`]) },
  numbers: { text: "0から11の数を、それぞれのただ1つの類に入れる図。", facts: s => { const k = Math.min(M.equivAt(at(s, 'equiv')).k, M.EQ_SET.length - 1); return [['now', `${k} → [${k % M.MOD}]`]]; } },
  hasse: { text: `約数関係による${M.TOP}の約数のハッセ図。辺を上へたどることは「割り切る」を意味する。`, facts: () => [['elements', M.DIVS.length], ['edges', M.COVERS.length]] },
  chain: { text: "鎖: どの2つも比較可能な要素の集合。", facts: s => [['chain', M.CHAINS[M.posetAt(at(s, 'poset')).c].join(' | ')]] },
};
