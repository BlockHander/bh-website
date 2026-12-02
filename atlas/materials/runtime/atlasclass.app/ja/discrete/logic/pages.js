// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every truth value comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const TV = M.TV;
// a truth table on p and q, its columns [heading, f]
const truth = cols => tbl(cols.map(c => c[0]), M.ROWS2.map(([p, q]) => cols.map(([, f]) => TV(f(p, q)))));
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const R = M.RULES;

export const PAGES = [
  {
    kicker: "第1章", title: "論理", sub: "真か偽かである文と、その組み合わせ方",
    body: `
      <p class="lede">すべての証明、プログラムのすべての <code>if</code>、すべてのデータベースの問い合わせは、同じ小さな仕組みの上に成り立っています。真か偽のどちらかである文を、<i>かつ</i>、<i>または</i>、<i>でない</i>でつなぐ仕組みです。</p>
      <p>図では、<i>p</i> と <i>q</i> が2つの命題です。それぞれ真(T)か偽(F)なので、2 × 2 = ${M.ROWS2.length} 通りの場合があります。上のランプは <i>p</i> ∧ <i>q</i>(「<i>p</i> かつ <i>q</i>」)を表し、両方が真のときだけ点灯します。下のランプは <i>p</i> ∨ <i>q</i>(「<i>p</i> または <i>q</i>」)を表し、少なくとも一方が真のときに点灯します。</p>
      <p>これはコンピュータの回路が行っている計算と同じです。スイッチを2つ直列につなぐと<i>かつ</i>、並列につなぐと<i>または</i>のようにふるまいます。ジョージ・ブールは1854年にこれを代数として書き表し、クロード・シャノンは1937年の修士論文で、リレー回路がそれに従うことを示しました。</p>
      <p>この章では、離散数学の言葉を作ります。命題と論理結合子(1.1)、条件文(1.2)、同値な命題(1.3)、述語と量化子(1.4)、論証が妥当になる規則(1.5)です。第2章では、これらを使って証明を書きます。</p>`,
    cam: cam('open'), lit: 'lamps', look: {}, scene: 'open',
    fig: "ANDとOR",
  },
  {
    kicker: '1.1', title: "命題と論理結合子", sub: "否定、論理積、論理和、排他的論理和",
    body: `
      <p class="lede"><b>命題</b>とは、真か偽のどちらか一方であり、両方ではない平叙文のことです。</p>
      ${tbl(['sentence', "命題か?"], M.STATEMENTS)}
      <p><b>論理結合子</b>は、より単純な命題から複合命題を作ります。それぞれ<b>真理値表</b>で定義されます。真理値表は、真理値のすべての組み合わせに1行ずつ対応します。</p>
      <ul>
        <li><b>否定</b> ¬<i>p</i>(「<i>p</i> でない」): <i>p</i> が偽のときちょうど真になる。</li>
        <li><b>論理積</b> <i>p</i> ∧ <i>q</i>(「<i>p</i> かつ <i>q</i>」): 両方が真のときだけ真になる。</li>
        <li><b>論理和</b> <i>p</i> ∨ <i>q</i>(「<i>p</i> または <i>q</i>」): 少なくとも一方が真のとき真になる(<i>包含的な</i>「または」)。</li>
        <li><b>排他的論理和</b> <i>p</i> ⊕ <i>q</i>: ちょうど一方が真のとき真になる。</li>
      </ul>
      ${truth(M.COLS)}
      <p>日常の言葉では、「または」は排他的なことがよくあります(「スープかサラダ」)。数学やコード(<code>||</code>)では、特に断らない限り「または」は包含的です。</p>`,
    cam: cam('table'), lit: 'tableTable', look: {}, scene: 'table',
    fig: "真理値表を1行ずつ",
  },
  {
    kicker: '1.2', title: "条件文", sub: "p ならば q",
    body: `
      <p class="lede"><b>条件文</b> <i>p</i> → <i>q</i>(「<i>p</i> ならば <i>q</i>」)は約束のようなものです。<i>p</i> が真で <i>q</i> が偽のときだけ、その約束は破られます。</p>
      <p>「雨が降れば、地面はぬれている」を考えましょう。雨が降っているのに地面が乾いていれば、約束は破られています。雨が降っていなければ、約束は試されていないので、地面がどうであっても条件文は真と数えます。これを<b>空虚に真</b>といいます。<i>p</i> は<b>仮定</b>、<i>q</i> は<b>結論</b>です。</p>
      ${truth(M.COND)}
      <p>入れ替えと否定から、3つの関連する命題ができます。</p>
      <ul>
        <li><b>逆</b> <i>q</i> → <i>p</i>: 「地面がぬれていれば、雨が降った」。</li>
        <li><b>裏</b> ¬<i>p</i> → ¬<i>q</i>: 「雨が降らなければ、地面はぬれていない」。</li>
        <li><b>対偶</b> ¬<i>q</i> → ¬<i>p</i>: 「地面がぬれていなければ、雨は降らなかった」。</li>
      </ul>
      <p>表を見ると、対偶の列は条件文と同じなので、2つは常に一致します。逆は一致しません。スプリンクラーが地面をぬらすこともあるからです。(逆と裏は、互いに他の対偶なので、互いに一致します。)</p>
      <p><b>双条件文</b> <i>p</i> ↔ <i>q</i>(「<i>p</i> であることと <i>q</i> であることは同値」)は、(<i>p</i> → <i>q</i>) ∧ (<i>q</i> → <i>p</i>) であり、<i>p</i> と <i>q</i> の真理値が同じときちょうど真になります。</p>`,
    cam: cam('cond', { dy: -0.8 }), lit: 'condTable', look: {}, scene: 'cond',
    fig: "条件文と対偶",
  },
  {
    kicker: '1.3', title: "論理的同値", sub: "言葉は違っても、真理値表は同じ",
    body: `
      <p class="lede">2つの複合命題が、真理値表のどの行でも同じ真理値をもつとき、それらは<b>論理的に同値</b>であるといい、≡ で表します。</p>
      <p><b>ド・モルガンの法則</b>は、否定が<i>かつ</i>と<i>または</i>を通り抜けるときの様子を述べます。それぞれが入れ替わります。</p>
      ${truth(M.DEM)}
      <p>つまり ¬(<i>p</i> ∧ <i>q</i>) ≡ ¬<i>p</i> ∨ ¬<i>q</i>、¬(<i>p</i> ∨ <i>q</i>) ≡ ¬<i>p</i> ∧ ¬<i>q</i> です。「おなかがすいていて、かつ疲れている、ではない」は、「おなかがすいていない、または疲れていない」を意味します。コードでは、<code>!(a &amp;&amp; b)</code> は <code>!a || !b</code> です。</p>
      <p>どの行でも真である複合命題は<b>恒真式</b>(トートロジー)、どの行でも偽であるものは<b>矛盾</b>(恒偽式)、どちらでもないものは<b>偶然式</b>です。</p>
      ${tbl(['proposition', 'kind'], M.TAUT)}
      <p><i>n</i> 個の変数についての真理値表は 2<sup><i>n</i></sup> 行です。変数が1つ増えるごとに場合の数が2倍になるからです。</p>
      ${tbl(['variables', ...M.ROWCOUNT.map(r => r[0])], [['rows', ...M.ROWCOUNT.map(r => r[1])]])}
      <p>この倍々の増え方のために、真理値表はすぐに実用的でなくなります。そこで、同値を使って(代数が式を書き換えるのと同じように)命題を段階的に書き換えます。あと2つ挙げます。<b>分配法則</b> <i>p</i> ∧ (<i>q</i> ∨ <i>r</i>) ≡ (<i>p</i> ∧ <i>q</i>) ∨ (<i>p</i> ∧ <i>r</i>)、そして条件文を<i>または</i>で表す <i>p</i> → <i>q</i> ≡ ¬<i>p</i> ∨ <i>q</i> です。</p>`,
    cam: cam('equiv', { dy: -0.4 }), lit: 'equivTable', look: {}, scene: 'equiv',
    fig: "ド・モルガンの法則",
  },
  {
    kicker: '1.4', title: "述語と量化子", sub: "すべての、存在する",
    body: `
      <p class="lede">「<i>x</i> は素数である」は命題ではありません。真偽が <i>x</i> によって決まるからです。これは<b>述語</b> <i>Q</i>(<i>x</i>) で、<i>x</i> を<b>定義域</b>から選ぶと命題になります。</p>
      <p>量化子は、述語を定義域全体についての命題にします。</p>
      <ul>
        <li><b>全称量化子</b> ∀<i>x</i> <i>P</i>(<i>x</i>)(「すべての <i>x</i> について <i>P</i>(<i>x</i>)」): すべての要素が <i>P</i> を満たすとき真。</li>
        <li><b>存在量化子</b> ∃<i>x</i> <i>P</i>(<i>x</i>)(「<i>P</i>(<i>x</i>) を満たす <i>x</i> が存在する」): 少なくとも1つの要素が満たすとき真。</li>
      </ul>
      <p>図の定義域は {${M.DOMAIN.join(', ')}} です。すべての要素が <i>x</i>² ≥ <i>x</i> を満たすので、∀<i>x</i> <i>P</i>(<i>x</i>) は真です。定義域の素数は ${M.PRIMES_IN.join(', ')} なので、∃<i>x</i> <i>Q</i>(<i>x</i>) は真で、<b>例</b>(証拠)は ${M.witness(M.PREDS[1][1])} です。しかし ∀<i>x</i> <i>Q</i>(<i>x</i>) は偽です。${M.counter(M.PREDS[1][1])} は素数ではなく、これが<b>反例</b>です。</p>
      <p>反例が1つあれば、全称命題は否定されます。例が1つあれば、存在命題は証明されます。無限の定義域で全称命題を証明するには、例ではなく論証が必要です。それが第2章です。</p>
      <p><b>量化子の否定</b>は、量化子を入れ替えて否定を内側に入れます(量化子についてのド・モルガンの法則)。</p>
      ${tbl(['statement', "その否定"], [["∀<i>x</i> <i>P</i>(<i>x</i>)", "∃<i>x</i> ¬<i>P</i>(<i>x</i>)"], ["∃<i>x</i> <i>P</i>(<i>x</i>)", "∀<i>x</i> ¬<i>P</i>(<i>x</i>)"]])}
      <p>「すべての生徒が合格したわけではない」は、「合格しなかった生徒がいる」を意味します。量化子が2つあるときは<b>順序が大切</b>です。整数について、∀<i>x</i> ∃<i>y</i> (<i>y</i> &gt; <i>x</i>) は真です(どんな数にもそれより大きい数がある)が、∃<i>y</i> ∀<i>x</i> (<i>y</i> &gt; <i>x</i>) は偽です(すべての数より大きい数はない)。</p>`,
    cam: cam('quant'), lit: 'domain', look: {}, scene: 'quant',
    fig: "定義域で述語を調べる",
  },
  {
    kicker: '1.5', title: "推論規則", sub: "妥当な論証と、有名な誤謬",
    body: `
      <p class="lede"><b>論証</b>とは、前提のリストと結論のことです。すべての前提が真であるときに結論も必ず真になるとき、つまり、すべての前提が真で結論が偽になる行が真理値表にないとき、その論証は<b>妥当</b>であるといいます。</p>
      <p>妥当な型を<b>推論規則</b>といいます。図では、それぞれを真理値表で確かめます。</p>
      ${tbl(['rule', 'premises', 'conclusion', 'valid?'], R.map(r => [r[0], r[1].map(x => x.replace(/([pq])/g, '<i>$1</i>')).join(', '), r[2].replace(/([pq])/g, '<i>$1</i>'), M.valid(r) ? 'yes' : "<b>いいえ</b>"]))}
      <p><b>肯定式</b>(モドゥス・ポネンス): 「雨が降れば、地面はぬれる。雨が降っている。よって地面はぬれる。」<b>否定式</b>(モドゥス・トレンス): 「地面はぬれていない。よって雨は降らなかった。」<b>選言三段論法</b>: 「<i>p</i> または <i>q</i> であり、<i>p</i> でない。よって <i>q</i>。」条件文をつなぐ推論も妥当です(<b>仮言三段論法</b>)。<i>p</i> → <i>q</i> と <i>q</i> → <i>r</i> から <i>p</i> → <i>r</i> を結論します。真理値表の8行すべてで一致します。</p>
      <p><b>後件肯定</b>は典型的な誤謬です。「雨が降れば、地面はぬれる。地面はぬれている。よって雨が降った。」<i>p</i> = ${TV(M.breaker(R[3])[0])}、<i>q</i> = ${TV(M.breaker(R[3])[1])}(スプリンクラーで、雨なし)の行は、2つの前提を真にして結論を偽にします。その双子である<b>前件否定</b>(<i>p</i> → <i>q</i> と ¬<i>p</i> から ¬<i>q</i> を結論する)も、同じ行で成り立ちません。</p>
      <p>妥当性は内容ではなく形についてのものです。偽の前提をもつ妥当な論証は、偽の結論に至ることがあります。妥当で<i>しかも</i>前提がすべて真である論証を<b>健全</b>といいます。</p>`,
    cam: cam('infer'), lit: 'argument', look: {}, scene: 'infer',
    fig: "論証を確かめる",
  },
];

const at = (s, k) => M.T(s, k);
const rowTxt = (s, k) => { const [p, q] = M.ROWS2[M.rowAt(at(s, k), k)]; return `p ${TV(p)}, q ${TV(q)}`; };
export const PLATES = {
  inputs: { text: "2つの命題 p と q。それぞれ真か偽なので、合わせて4通りの場合がある。", facts: s => [['now', rowTxt(s, 'open')]] },
  gates: { text: "AND (∧) は両方の入力が真のときだけ真。OR (∨) は少なくとも一方が真のとき真。回路では、スイッチの直列と並列にあたる。", facts: () => [["∧ が真になるのは", "4行中1行"], ["∨ が真になるのは", "4行中3行"]] },
  lamps: { text: "複合命題 p ∧ q と p ∨ q。真のとき赤く点灯する。", facts: s => { const [p, q] = M.ROWS2[M.rowAt(at(s, 'open'), 'open')]; return [["p ∧ q", TV(M.AND(p, q))], ["p ∨ q", TV(M.OR(p, q))]]; } },
  tableTable: { text: "真理値表。p と q の真理値の組み合わせごとに1行、複合命題ごとに1列。", facts: () => [['rows', M.ROWS2.length], ["⊕ が真になるのは", "ちょうど一方が真のとき"]] },
  tableRow: { text: "読んでいる行。p と q への真理値の割り当て1通り。", facts: s => [['row', rowTxt(s, 'table')]] },
  condTable: { text: "条件文 p → q が偽になるのは、p が真で q が偽のときだけ。対偶 ¬q → ¬p は同じ列になるが、逆は違う。", facts: () => [["偽の行", `p ${TV(M.ROWS2[M.FALSE_ROW][0])}, q ${TV(M.ROWS2[M.FALSE_ROW][1])}`], ["≡ 対偶", M.same(M.COND[2][1], M.COND[5][1]) ? 'yes' : 'no'], ["≡ 逆", M.same(M.COND[2][1], M.COND[3][1]) ? 'yes' : 'no']] },
  condRow: { text: "読んでいる行。", facts: s => [['row', rowTxt(s, 'cond')]] },
  equivTable: { text: "ド・モルガンの法則。否定は「かつ」を「または」に、「または」を「かつ」に変える。列が一致すれば同値な命題。", facts: () => [["¬(p ∧ q)", "≡ ¬p ∨ ¬q"], ["¬(p ∨ q)", "≡ ¬p ∧ ¬q"]] },
  equivRow: { text: "読んでいる行。", facts: s => { const [p, q] = M.ROWS2[M.equivAt(at(s, 'equiv')).row]; return [['row', `p ${TV(p)}, q ${TV(q)}`]]; } },
  domain: { text: `定義域 {${M.DOMAIN.join(', ')}} を2つの述語で調べる。青は述語を満たし、赤は最初の反例。`, facts: () => [["∀x P(x)", TV(M.forall(M.PREDS[0][1]))], ["∃x Q(x)", TV(M.exists(M.PREDS[1][1]))], ["∀x Q(x)", TV(M.forall(M.PREDS[1][1]))]] },
  quantPtr: { text: "各要素を順に調べる。全称命題はすべてが必要で、1つでも失敗すれば否定される。", facts: s => { const q = M.quantAt(at(s, 'quant')); return [['testing', q.at >= 0 ? String(M.DOMAIN[q.at]) : '—']]; } },
  argument: { text: "前提を線の上に、結論を下に。青は妥当な規則、赤は誤謬。", facts: s => { const r = M.RULES[M.inferAt(at(s, 'infer')).k]; return [['rule', r[0]], ['valid', M.valid(r) ? 'yes' : 'no']]; } },
  ruleTable: { text: "妥当性の確認。前提がすべて真の行を調べる。そのどれでも結論が真なら、その論証は妥当。", facts: () => [["確認した規則", M.RULES.length]] },
};
