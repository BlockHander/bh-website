// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const f2 = x => x.toFixed(2);
const chains = M.CH_TABLE.map((c, b) => c.length ? `${b}: ${c.join(' → ')}` : '').filter(Boolean).join('; ');
const costTable = `<table class="data"><tr><th>α</th>${M.COST.map(c => `<th>${c.name}</th>`).join('')}</tr>${M.COST_A.map(a => `<tr><td>${a}</td>${M.COST.map(c => `<td>${f2(c.f(a))}</td>`).join('')}</tr>`).join('')}</table>`;
const sumMod = M.ANAGRAMS[0].sum % M.STR_M;

export const PAGES = [
  {
    kicker: "第3章", title: "ハッシュ表", sub: "探し回らずにキーを見つける",
    body: `
      <p class="lede"><b>ハッシュ表</b>は、キー（マップでは、それぞれに値も）を、<b>m 個のバケット</b>の配列に格納します。<b>ハッシュ関数</b> h はキーをバケットの添字に変えるので、キーを見つけるには h(key) を計算して1か所を見るだけです。挿入、探索、削除は、期待時間 <b>O(1)</b> です。</p>
      <p>図は、h(k) = k mod ${M.CH_M} で ${list(M.CH_KEYS)} を ${M.CH_M} 個のバケットに挿入します。異なるキーが同じバケットに入ることがあり、これを<b>衝突</b>といいます。${M.CH_KEYS[0]}、${M.CH_TABLE[1][1]}、${M.CH_TABLE[1][2]} は、どれも余りが 1 です。ここでは各バケットが<b>鎖</b>、つまりそのキーの連結リストを持ちます。${chains}。</p>
      <p>Python の dict と set、Java の HashMap と HashSet は、ハッシュ表です。この章では、ハッシュ関数（3.1）、衝突を扱う2つの方法であるチェイン法（3.2）と開番地法（3.3〜3.4）、リサイズ（3.5）、負荷が決めるもの（3.6）、そして衝突が思ったより早く起こる理由（3.7）を扱います。</p>`,
    cam: cam([ST.cover + 0.2, 0.2, 0], 24), lit: 'hvTable', look: { p: 0 }, scene: 'cover',
    fig: "チェインのバケットにハッシュされるキー",
  },
  {
    kicker: '3.1', title: "ハッシュ関数", sub: "どんなキーもバケットの添字へ",
    body: `
      <p class="lede"><b>ハッシュ関数</b>は、すべてのキーを 0 … m − 1 の添字に対応づけます。<b>決定的</b>（同じキーは常に同じ添字になる）でなければならず、速くて、キーをバケットに<b>まんべんなく散らす</b>ものがよいです。</p>
      <p>整数では、<b>除算法</b> h(k) = k mod m は、m が 2 のべきに近くない素数のときによくはたらきます。m が 2 のべきだと、k mod m は k の下位ビットだけを残すので、上位ビットだけが違うキーはすべて衝突します。</p>
      <p>文字列は、まず数に変えます。<b>多項式ハッシュ</b>は、文字を底 31 の桁とみなし、ホーナー法で計算します。</p>
      ${pre(M.HASH)}
      <p>${C(`"${M.STR}"`)} では h = ${M.SH.steps.map(s => s.h).join(', then ')} で、${M.SH.h} mod ${M.STR_M} = ${M.SH.bucket} です。Java の String.hashCode も同じ底 31 を使います（32ビットの演算で、あふれると回り込みます）。</p>
      <p>代わりにコードを足し合わせるなら、すべてのアナグラムが同じハッシュになります。${M.ANAGRAMS.map(a => C(`"${a.s}"`)).join(', ')} はどれも合計が ${M.ANAGRAMS[0].sum} で、バケット ${sumMod} です。多項式は、位置ごとに違う重みを付けます。${C('"cab"')} はバケット ${M.ANAGRAMS[0].bucket} に、${C('"abc"')} と ${C('"bca"')} は ${M.ANAGRAMS[1].bucket} に行きます。この2つはまだ衝突します。バケットよりキーの種類のほうが多いなら、衝突は避けられません。</p>
      <p><b>暗号学的</b>ハッシュ関数（SHA-256）には、さらに、衝突を故意に見つけることが現実的に不可能であるという要求があります。ハッシュ表にはそれは要らず、もっと速い関数を使います。</p>`,
    cam: cam([ST.string + 0.4, -1.4, 0], 31), lit: 'shH', look: { p: 1 }, scene: 'string',
    fig: "文字列を、1文字ずつハッシュする",
  },
  {
    kicker: '3.2', title: "チェイン法", sub: "各バケットがリスト",
    body: `
      <p class="lede"><b>チェイン法</b>では、バケット i は、h(key) = i であるすべてのキーのリストを持ちます。挿入はそのリストに追加し、探索と削除はそれをたどります。</p>
      ${pre(M.SEARCH)}
      <p>${M.CH_PROBES[0].k} を探すと、バケット ${M.CH_PROBES[0].bucket} にハッシュされ、キーを ${M.CH_PROBES[0].probes} 個比べます。存在しない ${M.CH_PROBES[1].k} を探しても、バケット ${M.CH_PROBES[1].bucket} に行き、確かめるには鎖全体、つまり ${M.CH_PROBES[1].probes} 個のキーをたどらなければなりません。</p>
      <p><b>負荷率</b>は <b>α = n/m</b>、つまりバケットあたりのキーの数です。ここでは ${M.CH_KEYS.length}/${M.CH_M} = ${f2(M.CH_KEYS.length / M.CH_M)} です。ハッシュ関数がキーを一様かつ独立に散らすなら、鎖の長さの平均は α なので、失敗する探索のコストは Θ(1 + α)、成功する探索の比較はおよそ 1 + α/2 回です。α を定数で抑えておけば、すべての操作が期待 <b>O(1)</b> です。</p>
      <p>最悪の場合はやはり Θ(n) です。すべてのキーが1つのバケットにハッシュされるなら、表は連結リストになります。チェイン法は α が 1 を超えても耐えられ、ただ比例して遅くなるだけです。</p>`,
    cam: cam([ST.chain - 0.2, -0.8, 0], 31), lit: 'chTable', look: { p: 2 }, scene: 'chain',
    fig: "鎖を探索する：命中、そして空振り",
  },
  {
    kicker: '3.3', title: "開番地法", sub: "線形探査とクラスタリング",
    body: `
      <p class="lede"><b>開番地法</b>では、すべてのキーが配列そのものの中に、スロット1つにつき1つ入ります。衝突したら、キーは決まった順序で別のスロットを<b>探査</b>し、空いたスロットを見つけます。探索も同じ順序をたどり、キーのところか、空のスロットで止まります。</p>
      ${pre(M.PROBE)}
      <p><b>線形探査</b>は h(k)、h(k) + 1、h(k) + 2、… (mod m) を試します。h(k) = k mod ${M.LP_M} で ${list(M.LP_KEYS)} を挿入します。${M.LP.probes.map(p => `${p.k} → スロット ${p.at}${p.probes > 1 ? ` （探査 ${p.probes} 回）` : ''}`).join(', ')}。</p>
      <p>キーは切れ目のない1つの連なりになりました。42、12、32 はどれもスロット 2 にハッシュされて 3 と 4 に広がり、次に 15 と 25 が 5 にハッシュされて、連なりはスロット ${M.LP_CLUSTER[1]} まで伸びました。${M.LP_CLUSTER[0]} から ${M.LP_CLUSTER[1]} までのどこかにハッシュされる新しいキーは、今ではスロット ${M.LP_CLUSTER[1] + 1} まで探査します。探査は最大 ${M.LP_CLUSTER[1] - M.LP_CLUSTER[0] + 2} 回です。このような使用中の連なりを<b>一次クラスタ</b>といい、長くなるほど当たりやすくなるので、成長して合体し、長い連なりは長い探査の列を意味します。</p>
      <p><b>二次探査</b>（h + 1²、h + 2²、…）と<b>二重ハッシュ</b>（h₁(k) + i·h₂(k)）は、代わりに跳ぶので、クラスタが崩れます。それでも線形探査は人気があります。連続したスロットはキャッシュに優しく、α を低く保てばとても速いからです。開番地法には α &lt; 1 が必要です。表は、スロットの数より多くのキーを持てません。</p>`,
    cam: cam([ST.probe, -0.6, 0], 27), lit: 'lpTable', look: { p: 3 }, scene: 'probe',
    fig: "線形探査がクラスタをつくる",
  },
  {
    kicker: '3.4', title: "墓標による削除", sub: "空のスロットは探索を終わらせる",
    body: `
      <p class="lede">開番地法の表からの削除は、単にスロットを空にするわけにはいきません。空のスロットは、探索に止まることを告げるものだからです。</p>
      <p>3.3 の表では、${M.DEL_FIND} は ${M.WITH_TOMB.seen.slice(0, -1).join(' and ')} を探査したあと、スロット ${M.WITH_TOMB.at} に置かれました。${M.DEL_KEY}（スロット ${M.LP.T.indexOf(M.DEL_KEY)}）をそのスロットを空にして削除すると、${M.DEL_FIND} の探索はスロット ${M.WITHOUT.seen[0]} を調べ、スロット ${M.LP.T.indexOf(M.DEL_KEY)} が空なので、${M.DEL_FIND} は存在しないと誤って報告します。</p>
      <p>代わりに、スロットに<b>墓標</b>、つまり「削除済み」を意味する印を付けます。探索はそれを使用中として扱って探査を続け（${M.DEL_FIND} は ${M.WITH_TOMB.probes} 回の探査で見つかります）、挿入はそれを再利用してかまいません。</p>
      <p>墓標はたまっていくと探索を長くするので、表は墓標を負荷に数え、再構築のとき（3.5）にすべて消します。線形探査では、クラスタの後ろのキーを隙間に詰め戻すことで、墓標なしに削除することもできます。チェイン法はこの問題を避けられ、鎖からの削除は、ふつうのリストの削除だからです。</p>`,
    cam: cam([ST.tomb - 0.3, -0.2, 0], 31), lit: 'tbTable', look: { p: 4 }, scene: 'tomb',
    fig: "墓標が探査の経路をつなぎ止める",
  },
  {
    kicker: '3.5', title: "リサイズ", sub: "m を増やして α を抑える",
    body: `
      <p class="lede">期待 O(1) のコストが成り立つのは、α が定数を下回るあいだだけです。キーが追加されると、表は<b>リサイズ</b>します。バケットを約2倍確保し、すべてのキーを<b>再ハッシュ</b>します。h(k) は m に依存するからです。</p>
      <p>図は、α が ${M.RS_MAX} を超える前にリサイズしながら、${list(M.RS_KEYS)} を ${M.RS_M} 個のバケットに挿入します。4番目のキーで α = 4/${M.RS_M} = 1 になるので、表はまず ${M.RS.m} に倍になり、古いキーが動きます。${M.RS_KEYS.slice(0, 3).map(k => `${k}：バケット ${k % M.RS_M} から ${k % M.RS.m} へ`).join(', ')}。</p>
      <p>リサイズのコストは Θ(n) ですが、倍にするのでまれにしか起こらず、動的配列（1.7）と同じ議論で、挿入1回あたり<b>償却 O(1)</b> になります。Java の HashMap は α = 0.75 を超えると倍になり、CPython の dict は3分の2が埋まるとリサイズします。多くのキーが削除されると、表が縮むこともあります。</p>
      <p>キーが動くので、ハッシュ表に意味のある順序はありません。走査すると、バケットがたまたま並んだ順にキーを訪れます。（Python の dict は、別の配列で挿入順を保ちます。）</p>`,
    cam: cam([ST.resize - 0.1, 0, 0], 28), lit: 'rsNew', look: { p: 5 }, scene: 'resize',
    fig: "倍にして再ハッシュ",
  },
  {
    kicker: '3.6', title: "どこから満杯すぎるのか", sub: "α に対する期待探査回数",
    body: `
      <p class="lede">操作の期待コストは、n ではなく負荷率 α に依存します。ハッシュ関数が一様だと仮定すると、期待探査回数は次のとおりです。</p>
      <table class="data"><tr><th></th><th>成功する探索</th><th>失敗する探索、挿入</th></tr>
        <tr><td>チェイン法</td><td>1 + α/2</td><td>1 + α</td></tr>
        <tr><td>線形探査</td><td>½(1 + 1/(1 − α))</td><td>½(1 + 1/(1 − α)²)</td></tr></table>
      <p>（線形探査の式は、1963年のクヌースによるものです。）いくつかの負荷では次のとおりです。</p>
      ${costTable}
      <p>チェイン法は、ゆるやかに、線形に悪くなります。線形探査は低い負荷ではすぐれていますが、α が 1 に近づくと崩れます。α = ${M.COST_A[2]} では、空振りの探査は平均 ${f2(M.COST[2].f(M.COST_A[2]))} 回です。開番地法の表が、チェイン法の表より低い α でリサイズするのは、このためです。</p>`,
    cam: cam([ST.cost + 0.4, 0.2, 0], 27), lit: 'cbBoard', look: { p: 6 }, scene: 'cost',
    fig: "負荷率に対する探査回数",
  },
  {
    kicker: '3.7', title: "衝突は早くやってくる", sub: "誕生日問題",
    body: `
      <p class="lede">いくつのキーで、2つが衝突するでしょう。n 個のキーを m 個のバケットに一様にハッシュしたとき、すべてが異なるバケットに入る確率は次のとおりです。</p>
      <p class="eq">P(no collision) = (m/m) · ((m − 1)/m) · … · ((m − n + 1)/m)</p>
      <p>m = ${M.BDAY_M}（1年の誕生日）では、n = ${M.BDAY_HALF} で衝突のほうが起こりやすくなります。${(100 * (1 - M.pNoCollision(M.BDAY_HALF))).toFixed(1)}% です。n = 50 では ${(100 * (1 - M.pNoCollision(50))).toFixed(1)}% です。最初の衝突は、平均しておよそ √(πm/2) 個のキーのあとに来ます。m = ${M.BDAY_M} では ${M.meanFirst(M.BDAY_M).toFixed(1)} です。</p>
      <p>つまり、衝突は悪いハッシュ関数のしるしではありません。√m 個のキーなら、衝突は予想されることです。表は、最初から、チェイン法か探査で衝突を扱わなければなりません。</p>
      <p>ハッシュ表は、<b>集合</b>（x はあるか）と<b>マップ</b>（キー x の下に保存された値）の標準です。単語の頻度を数える、結果をキャッシュする、重複を取り除く、ID でレコードを引く、などに使います。安く行えないのは、<b>順序</b>に関することすべてです。最小のキー、x の次のキー、ある範囲のすべてのキーなどで、それは第4章の探索木の仕事です。</p>`,
    cam: cam([ST.bday + 0.4, 0.2, 0], 22), lit: 'bdBoard', look: { p: 7 }, scene: 'bday',
    fig: "誕生日問題",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  hvTable: { text: `${M.CH_M} 個のバケット。キーはバケット k mod ${M.CH_M} に入り、衝突するキーはそのバケットの鎖を共有します。`, facts: nowFacts('cover') },
  shChars: { text: "文字列の文字。それぞれがそのコードに置き換えられています。", facts: nowFacts('string') },
  shH: { text: "途中のハッシュ：31 を掛けて、次のコードを足す。最後に mod m がバケットを選びます。", facts: () => [['h', M.SH.h], ['bucket', M.SH.bucket]] },
  shTable: { text: `${M.STR_M} 個のバケット。素数の個数です。`, facts: () => [['m', M.STR_M]] },
  chTable: { text: "チェインのバケット。探索はバケットを計算し、その鎖だけをたどります。", facts: nowFacts('chain') },
  chQ: { text: "探しているキー。", facts: () => M.CH_PROBES.map(q => [`${q.k}`, q.found ? `探査 ${q.probes} 回で発見` : `探査 ${q.probes} 回で、ないとわかる`]) },
  lpTable: { text: `${M.LP_M} 個のスロットでの線形探査：スロットが使用中だったキーは、次のスロットを試します。`, facts: nowFacts('probe') },
  tbTable: { text: "削除されたキーのスロットには墓標があるので、経路がそこを通る探索は先へ進みます。", facts: nowFacts('tomb') },
  tbQ: { text: `${M.DEL_FIND}：本来のスロット ${M.DEL_FIND % M.LP_M}、実際の格納先 ${M.WITH_TOMB.at}。`, facts: () => [["墓標あり", `見つかった、探査 ${M.WITH_TOMB.probes} 回`], ["スロットを空にした場合", `探査 ${M.WITHOUT.seen.length} 回のあと、誤って存在しないとされる`]] },
  rsOld: { text: `m = ${M.RS_M} の表。キーをもう1つ入れると、α が ${M.RS_MAX} を超えます。`, facts: () => [['m', M.RS_M], ["α の上限", M.RS_MAX]] },
  rsNew: { text: `m = ${M.RS.m} の表：各キーが新しい m で再ハッシュされています。`, facts: nowFacts('resize') },
  cbBoard: { text: "探索1回あたりの期待探査回数を α の関数として表したもの。青：チェイン法。赤：線形探査。太線：失敗する探索、細線：成功する探索。", facts: s => { const a = M.costAlpha(s); return [['α', f2(a)], ...M.COST.map(C => [C.name, f2(C.f(a))])]; } },
  cbA: { text: "負荷率：スロットあたりのキーの数。", facts: s => [['α', f2(M.costAlpha(s))]] },
  bdBoard: { text: `${M.BDAY_M} 個のバケットに n 個のキーを入れたとき、少なくとも1つ衝突する確率。n = ${M.BDAY_HALF} で2分の1を超えます。`, facts: () => [[`n = ${M.BDAY_HALF}`, (1 - M.pNoCollision(M.BDAY_HALF)).toFixed(3)], ["n = 50", (1 - M.pNoCollision(50)).toFixed(3)]] },
  bdN: { text: "これまでにハッシュしたキーの数。", facts: s => { const n = Math.round(M.bdayN(s)); return [['n', n], ['P(collision)', (1 - M.pNoCollision(n)).toFixed(3)]]; } },
};
