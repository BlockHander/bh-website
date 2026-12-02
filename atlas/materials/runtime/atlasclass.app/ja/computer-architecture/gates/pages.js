// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and truth table comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const b8 = x => x.toString(2).padStart(M.AW, '0').replace(/(\d{4})(\d{4})/, '$1 $2');
const sup = n => String(n).split('').map(d => '⁰¹²³⁴⁵⁶⁷⁸⁹'[d] ?? d).join('');
const ov = s => `<span style="text-decoration: overline">${s}</span>`;

export const PAGES = [
  {
    kicker: "第2章", title: "組合せ論理回路", sub: "出力が、いまの入力だけで決まる回路",
    body: `
      <p class="lede">第1章では、数を紙の上で足しました。プロセッサは、論理ゲートと呼ばれるいくつかの単純な部品で作った回路を使って足します。</p>
      <p>図は<b>全加算器</b>です。3つのビット、つまり1つの桁の2ビットと下の桁からの桁上げを足し、和のビットとキャリーアウトを出す、5つのゲートでできています。入力の8通りの組み合わせすべてを順にたどります。赤い配線は1を運び、灰色の配線は0を運びます。</p>
      ${tbl(['A', 'B', "Cin", "Cout", 'S'], M.FA_ROWS.map(r => [r.a, r.b, r.c, r.cout, r.s]))}
      <p>出力は、この瞬間の入力だけで決まります。記憶がないのです。このような回路を<b>組合せ回路</b>といいます。この章では、トランジスタから順に組み立てていきます。ゲート、ブール代数、マルチプレクサ、加算器、そして最後にプロセッサの計算の中心である<b>ALU</b>です。第3章では記憶を加えます。</p>`,
    cam: { target: [ST.fa0 - 0.4, 0.8, 0], az: 0, el: 6, dist: 46 }, lit: 'fa', look: {}, scene: 'fa0',
    fig: "全加算器、すべての行",
  },
  {
    kicker: '2.1', title: "スイッチとしてのトランジスタ", sub: "CMOS：上に1つ、下に1つのスイッチ",
    body: `
      <p class="lede">デジタルチップの中のトランジスタは、1本の配線でオンとオフを切り替えるスイッチとして使われます。現代のプロセッサには、それが数十億個あります。</p>
      <p>チップは2種類のトランジスタを使い、あわせて<b>CMOS</b>（相補型金属酸化膜半導体）といいます。</p>
      <ul><li><b>nMOS</b>トランジスタは、ゲートが1のときに電流を通します。</li><li><b>pMOS</b>トランジスタは、ゲートが0のときに電流を通します（記号についている丸印がその印です）。</li></ul>
      <p>いちばん単純なゲートであるインバータ（NOT）は、この2つを1つずつ使います。pMOSは出力を電源につなぎ、nMOSはグラウンドにつなぎ、入力が両方を動かします。Aが0のときは、pMOSがオンになって、Yを1に引き上げます。Aが1のときは、nMOSがオンになって、Yを0に引き下げます。同時にオンになるのは、いつもどちらか一方だけです。そのため出力はいつも駆動されていて、電源とグラウンドのあいだにはほとんど電流が流れません。CMOSが待機中にほとんど電力を使わないのは、このためです。</p>
      <p>どのゲートも、同じ考え方で作れます。NANDは、出力の上に2つのpMOSを並列に、下に2つのnMOSを直列に置いたもので、トランジスタは${M.NAND_T}個です。ANDはNANDにインバータをつないだもので、トランジスタは${M.AND_T}個です。設計者がNANDやNORで考えるのは、そのためです。</p>`,
    cam: { target: [ST.cmos, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'fets', look: {}, scene: 'cmos',
    fig: "CMOSインバータ",
  },
  {
    kicker: '2.2', title: "論理ゲート", sub: "6つの関数と、その真理値表",
    body: `
      <p class="lede">ゲートは、ビットを入力として受け取り、1ビットを出力します。<b>真理値表</b>は、入力のすべての組み合わせに対する出力を並べたものです。入力が<i>n</i>個なら、2${sup('n')}行になります。</p>
      ${tbl(['A', 'B', 'AND', 'OR', 'XOR', 'NAND', 'NOR'], M.rows(2).map(([a, b]) => [a, b, ...M.GATES.slice(0, 5).map(g => g[1](a, b))]))}
      <ul>${M.GATES.map(([n, , d]) => `<li><b>${n}</b>：${d}のとき1。</li>`).join('')}</ul>
      <p>ブール代数の書き方では、ANDは積（<i>AB</i>）、ORは和（<i>A</i> + <i>B</i>）、XORは<i>A</i> ⊕ <i>B</i>、NOTは上線（${ov("<i>A</i>")}）またはプライムで書きます。</p>
      <p>NANDだけで、ほかのすべてのゲートを作れます。NOT Aは、A NAND Aです。ANDは、NANDのあとにNOTをつないだもの。ORは、入力を反転したもののNANDです（次のページ）。NORでも同じことができます。この性質を持つゲートを<b>万能</b>ゲートといいます。</p>`,
    cam: { target: [ST.gates, 1.4, 0], az: 0, el: 6, dist: 48 }, lit: 'six', look: {}, scene: 'gates',
    fig: "6つのゲート、4つの行",
  },
  {
    kicker: '2.3', title: "ブール代数", sub: "回路を書き換える規則",
    body: `
      <p class="lede">ブール代数を使うと、回路を、同じ関数を計算するもっと小さい、またはもっと速い回路に書き換えられます。</p>
      <p>規則の多くは、ふつうの代数に似ています。<i>A</i>·1 = <i>A</i>、<i>A</i> + 0 = <i>A</i>、<i>A</i>(<i>B</i> + <i>C</i>) = <i>AB</i> + <i>AC</i>です。そうでないものもあります。<i>A</i> + <i>A</i> = <i>A</i>、<i>A</i> + 1 = 1、<i>A</i> + ${ov("<i>A</i>")} = 1、<i>A</i>${ov("<i>A</i>")} = 0、<i>A</i> + <i>AB</i> = <i>A</i>です。</p>
      <p>いちばん役に立つ組は、<b>ド・モルガンの法則</b>です。</p>
      <p>${ov("<i>AB</i>")} = ${ov("<i>A</i>")} + ${ov("<i>B</i>")} &nbsp;&nbsp;および&nbsp;&nbsp; ${ov("<i>A</i> + <i>B</i>")} = ${ov("<i>A</i>")}·${ov("<i>B</i>")}</p>
      <p>言葉で言うと、NANDは入力を反転したORで、NORは入力を反転したANDです。図は、真理値表でできるただ1つの方法、つまり1行ずつ調べることで、最初の法則を確かめます。</p>
      ${tbl(['A', 'B', 'NAND', "NOT A または NOT B"], M.DM_ROWS.map(r => [r.a, r.b, r.nand, r.orInv]))}
      <p>「丸印を動かす」というのは、設計者の使い方です。ゲートがANDからOR（またはその逆）に変わり、そこを通るほかのすべての配線が反転されるなら、インバータはゲートを通り抜けて動かせます。</p>`,
    cam: { target: [ST.demorgan + 0.4, 0.6, 0], az: 0, el: 6, dist: 44 }, lit: 'orinv', look: {}, scene: 'demorgan',
    fig: "2つの回路、1つの関数",
  },
  {
    kicker: '2.4', title: "真理値表から回路へ", sub: "積和形",
    body: `
      <p class="lede">どの真理値表も、機械的に回路にできます。出力が1の行ごとにANDを1つ、それらをまとめるORを1つ使います。</p>
      <p>図の関数は<b>多数決</b>です。A、B、Cのうち2つ以上が1のとき、Yは1になります。Yが1になる行は${M.MINTERMS.length}つあります。</p>
      ${tbl(['A', 'B', 'C', 'Y'], M.MAJ_ROWS.map(r => [r.a, r.b, r.c, r.y]))}
      <p>それらの行はどれも積（<b>最小項</b>）です。${ov("<i>A</i>")}<i>BC</i>、<i>A</i>${ov("<i>B</i>")}<i>C</i>、<i>AB</i>${ov("<i>C</i>")}、<i>ABC</i>。これらのORが<b>積和形</b>で、正しいのですが大きくなります。3入力のANDが4つと、ORが1つです。</p>
      <p>簡単にします。<i>ABC</i>は、ほかのどれとも組み合わせられます。${ov("<i>A</i>")}<i>BC</i> + <i>ABC</i> = <i>BC</i>(${ov("<i>A</i>")} + <i>A</i>) = <i>BC</i>で、<i>AC</i>と<i>AB</i>も同じです（規則<i>X</i> + <i>X</i> = <i>X</i>のおかげで、<i>ABC</i>を3回使えます）。結果が、図の回路です。</p>
      <p><b>Y = <i>AB</i> + <i>AC</i> + <i>BC</i></b></p>
      <p><b>カルノー図</b>は、入力が4つほどまでなら、同じまとめ方を目で見て行います。設計ツールは、数千個の入力でも、アルゴリズムで同じことをします。全加算器のキャリーアウトは、この多数決関数そのものです。</p>`,
    cam: { target: [ST.sop - 0.4, 0.6, 0], az: 0, el: 6, dist: 57 }, lit: 'sopc', look: {}, scene: 'sop',
    fig: "3つの多数決",
  },
  {
    kicker: '2.5', title: "マルチプレクサとデコーダ", sub: "選ぶこと、指定すること",
    body: `
      <p class="lede">プロセッサは選択だらけです。どのレジスタを読むか、どの値を書き戻すか、次はどのアドレスか。選択をする部品が<b>マルチプレクサ</b>です。</p>
      <p>2-to-1マルチプレクサ（<b>mux</b>）には、データ入力のD0とD1と、選択入力のSがあります。Sが0のとき出力はD0で、Sが1のときはD1です。</p>
      <p>Y = ${ov("<i>S</i>")}·D0 + <i>S</i>·D1</p>
      <p>各ANDは、選択が許したときだけデータ入力を通し、ORは、通ったほうを取ります。2${sup('k')}個の入力を持つmuxには、<i>k</i>ビットの選択が必要です。データの幅が広いときは、回路を繰り返すだけです。32ビットの2-to-1 muxは、1つのSを共有する32個のmuxです。</p>
      <p><b>デコーダ</b>はその逆の仕事をします。<i>n</i>ビットの入力が、2${sup('n')}個の出力のうちちょうど1つをオンにします。2-to-4デコーダに${c('10')}を与えると、出力${M.DEC(1, 0).indexOf(1)}が立ちます。デコーダは、レジスタファイルのレジスタや、メモリの行を選ぶのに使われます。</p>
      ${tbl(['A1', 'A0', 'Y0', 'Y1', 'Y2', 'Y3'], M.rows(2).map(([a1, a0]) => [a1, a0, ...M.DEC(a1, a0)]))}`,
    cam: { target: [ST.mux + 1.6, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'muxg', look: {}, scene: 'mux',
    fig: "2-to-1マルチプレクサ",
  },
  {
    kicker: '2.6', title: "加算器", sub: "半加算器と全加算器",
    body: `
      <p class="lede">2つのビットを足すと、答えは2ビットになります。1 + 1 = ${c('10')}です。下位ビットはA XOR B、上位ビットはA AND Bです。</p>
      ${tbl(['A', 'B', "C（桁上げ）", "S（和）"], M.HA_ROWS.map(r => [r.a, r.b, r.c, r.s]))}
      <p>これが<b>半加算器</b>で、XORが1つとANDが1つです。「半分」というのは、桁上げの入力がないからで、いちばん右の桁しか足せません。</p>
      <p>ほかの桁には、足すビットが3つあります。この章の最初のページにあった<b>全加算器</b>は、半加算器2つとORが1つでできています。</p>
      <p>S = <i>A</i> ⊕ <i>B</i> ⊕ C<sub>in</sub> &nbsp;&nbsp; C<sub>out</sub> = <i>AB</i> + C<sub>in</sub>(<i>A</i> ⊕ <i>B</i>)</p>
      <p>桁上げを言葉で読んでみましょう。ある桁がキャリーアウトを出すのは、その桁だけで桁上げを<b>生成する</b>とき（<i>AB</i>：両方のビットが1）か、入ってきた桁上げを<b>伝える</b>とき（ちょうど一方のビットが1で、C<sub>in</sub>が1）です。この2つの考え方、生成と伝播が、もっと速い加算器の土台です。</p>`,
    cam: { target: [ST.half - 0.4, 0.6, 0], az: 0, el: 6, dist: 34 }, lit: 'ha', look: {}, scene: 'half',
    fig: "半加算器",
  },
  {
    kicker: '2.7', title: "リプルキャリー加算器", sub: "ビットごとに全加算器が1つ、そして待ち時間",
    body: `
      <p class="lede"><i>n</i>ビットの数を足すには、<i>n</i>個の全加算器を並べ、各キャリーアウトを次のキャリーインにつなぎます。</p>
      <p>図は、${M.RW}個の全加算器で${M.RA} + ${M.RB}（${c(M.RA.toString(2).padStart(4, '0'))} + ${c(M.RB.toString(2).padStart(4, '0'))}）を足します。ビット0は右にあり、キャリーインは0です。答えの${M.RSUM}には5ビット目が必要で、それは最後の段のキャリーアウトです。</p>
      <p>問題は時間です。ビット3は、キャリーインが確定するまで自分の和が分かりません。そのキャリーインはビット2を待ち、ビット2はビット1を待ちます。桁上げは、すべての段を<b>さざ波のように</b>伝わります。1段がキャリーインからキャリーアウトまで${M.T_FA} psかかる（仮の値）とすると、${M.W32}ビットのリプル加算器は${M.W32} × ${M.T_FA} = ${M.T32} ps、つまり${M.T32 / 1000} nsかかることがあります。1クロックサイクルに1回の加算なら、これだけでクロックは約${(1000 / M.T32).toFixed(2)} GHzに制限されます。</p>
      <p>もっと速い加算器は、桁上げを並列に計算します。<b>キャリールックアヘッド</b>加算器は、ビットの1つの群全体の生成信号と伝播信号から、桁上げがその群から出ていくかどうかを、一度に求めます。プレフィックス加算器はこれをさらに進め、遅延が<i>n</i>ではなくlog₂ <i>n</i>で増えるようにしますが、そのぶんゲートが増えます。減算には新しい加算器は要りません。A − B = A + ${ov('B')} + 1、つまり、反転したBにキャリーインを1にして足します（第1章の2の補数）。</p>`,
    cam: { target: [ST.ripple, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'carrychain', look: {}, scene: 'ripple',
    fig: "4ビットのリプルキャリー加算器",
  },
  {
    kicker: '2.8', title: "ALU", sub: "1つのブロックで、いくつもの演算",
    body: `
      <p class="lede"><b>算術論理演算装置</b>は、命令が求めることを何でも計算します。加算、減算、AND、OR、比較です。加算器といくつかのゲートでできていて、結果はマルチプレクサが選びます。</p>
      <p>いくつかの制御ビットが、演算を選びます。RISC-Vのよくある教科書の設計（HarrisとHarris）では、3ビットで選びます。</p>
      ${tbl(["ALU制御", 'operation', `A = ${M.AA}, B = ${M.AB}`], M.OPS.map(([n, f, code]) => [c(code), n, `${b8(f(M.AA, M.AB))} = ${f(M.AA, M.AB)}`]))}
      <p>減算は加算器を再利用します。Bを反転し、キャリーインを1にすると、${M.AA} + ${b8((~M.AB) & 255)} + 1 = ${M.SUBX}（8ビット）になります。<b>セット・レス・ザン</b>（slt）は、A &lt; Bなら1、そうでなければ0を出力します。A − Bの符号から求めます（オーバーフローの補正つき）。</p>
      <p>ALUは<b>ゼロフラグ</b>も出力します。結果のすべてのビットが0のとき1になります。「AがBに等しければ」のような分岐は、引き算をしてゼロかどうかを調べます。第5章で、これをプログラムカウンタにつなぎます。</p>`,
    cam: { target: [ST.alu, 0.6, 0], az: 0, el: 6, dist: 44 }, lit: 'alu', look: {}, scene: 'alu',
    fig: "ALU、5つの演算",
  },
  {
    kicker: '2.9', title: "伝播遅延", sub: "クリティカルパスが速さを決める",
    body: `
      <p class="lede">ゲートは、すぐには答えません。<b>伝播遅延</b>は、入力が変わってから出力が落ち着くまでの時間で、現代のチップでは数十ピコ秒です。</p>
      <p>回路の遅延は、どの入力からどの出力までの経路のうち、いちばん遅いものの遅延です。これを<b>クリティカルパス</b>といいます。ゲートの遅延を、次のように仮定します。</p>
      ${tbl(['gate', 'delay'], [['XOR', `${M.D.xor} ps`], ['AND', `${M.D.and} ps`], ['OR', `${M.D.or} ps`]])}
      <p>全加算器を通る経路は次のとおりです。</p>
      ${tbl(['path', 'delay'], M.PATHS.map(p => [p[0], `${M.pathDelay(p)} ps`]))}
      <p>クリティカルパスは<b>${M.CRIT[0]}</b>で、${M.pathDelay(M.CRIT)} psです。和はもっと早くできますが、入力が変わってから${M.pathDelay(M.CRIT)} psたつまでは、どの出力も信用できません。</p>
      <p>ここから、クロックの速さが決まります。第3章では、論理ブロックの前後にレジスタを置きます。クロックは、そのあいだのいちばん遅い経路が落ち着く時間より速くは刻めません。設計者は、クリティカルパスを短くするために、もっと速い構造（ルックアヘッド加算器）を使ったり、直列につながるゲートを減らしたり、作業を段に分けたりします。段に分けるのがパイプライン処理（第6章）です。</p>`,
    cam: { target: [ST.delay - 0.4, 0.6, 0], az: 0, el: 6, dist: 46 }, lit: 'fadelay', look: {}, scene: 'delay',
    fig: "クリティカルパス",
  },
];

const at = (s, k) => M.T(s, k);
const faRow = s => M.FA_ROWS[M.rowAt(at(s, 'fa0'), M.RUN.fa0, 3)];
export const PLATES = {
  fa: { text: "全加算器：S = A ⊕ B ⊕ Cin、Cout = AB + Cin(A ⊕ B)。", facts: s => { const r = faRow(s); return [['inputs', `${r.a} ${r.b} ${r.c}`], ["Cout S", `${r.cout} ${r.s}`]]; } },
  rails: { text: "電源電圧が論理1、グラウンドが論理0。", facts: () => [['1', 'VDD'], ['0', 'ground']] },
  fets: { text: "pMOSはゲートが0のときに電流を通し、nMOSは1のときに通す。オンになるのは、どちらか一方だけ。", facts: s => { const a = M.cmosAt(at(s, 'cmos')).a; return [['pMOS', a ? 'off' : 'on'], ['nMOS', a ? 'on' : 'off']]; } },
  outnode: { text: "出力は、電源かグラウンドのどちらかにつながり、両方につながることはない。", facts: s => [['Y', 1 - M.cmosAt(at(s, 'cmos')).a]] },
  input: { text: "入力は、2つのゲートを同時に動かす。", facts: s => [['A', M.cmosAt(at(s, 'cmos')).a]] },
  six: { text: "6つの基本ゲートに、同じ入力を与える。", facts: s => { const [a, b] = M.rows(2)[M.rowAt(at(s, 'gates'), M.RUN.gates, 2)]; return M.GATES.map(([n, f]) => [n, n === 'NOT' ? f(a) : f(a, b)]); } },
  nand1: { text: "NAND：両方の入力が1のときだけ0。", facts: () => M.DM_ROWS.map(r => [`${r.a} ${r.b}`, r.nand]) },
  orinv: { text: "各入力を反転してからOR：NANDと同じ表になる（ド・モルガン）。", facts: () => M.DM_ROWS.map(r => [`${r.a} ${r.b}`, r.orInv]) },
  ttable: { text: "多数決：2つ以上の入力が1のとき1。", facts: () => [["Y = 1になる行", M.MINTERMS.length], ['of', 8]] },
  sopc: { text: "Y = AB + AC + BC：ANDが3つ、そしてOR。", facts: s => { const r = M.MAJ_ROWS[M.rowAt(at(s, 'sop'), M.RUN.sop, 3)]; return [["A B C", `${r.a} ${r.b} ${r.c}`], ['Y', r.y]]; } },
  muxg: { text: "Y = S̄·D0 + S·D1。", facts: s => { const r = M.MUX_ROWS[M.rowAt(at(s, 'mux'), M.RUN.mux, 3)]; return [['S', r.s], ["D0、D1", `${r.d0}, ${r.d1}`], ['Y', r.y]]; } },
  muxsym: { text: "マルチプレクサの記号：入力は広い側、選択は斜めの辺。", facts: () => [['inputs', "2ᵏ個のデータ、k個の選択"]] },
  ha: { text: "半加算器：S = A ⊕ B、C = AB。", facts: s => { const r = M.HA_ROWS[M.rowAt(at(s, 'half'), M.RUN.half, 2)]; return [["A + B", `${r.a} + ${r.b}`], ["C S", `${r.c} ${r.s}`]]; } },
  chain: { text: `${M.RW}個の全加算器。ビット0は右。`, facts: () => [['A', M.RA.toString(2).padStart(4, '0')], ['B', M.RB.toString(2).padStart(4, '0')]] },
  carrychain: { text: `桁上げはすべての段を通る：1段ごとに${M.T_FA} ps（仮の値）。`, facts: s => [["落ち着いた段", Math.min(M.rippleAt(at(s, 'ripple')).k, M.RW)], ["32ビットの最悪の場合", `${M.T32} ps`]] },
  sums: { text: "各和のビットは、キャリーインが届いてはじめて確定する。", facts: () => [['sum', `${M.RIP.c[M.RW]}${[...M.RIP.s].reverse().join('')} = ${M.RSUM}`]] },
  alu: { text: "ALU：加算器、論理ゲート、結果を選ぶマルチプレクサ。", facts: s => { const o = M.OPS[M.aluAt(at(s, 'alu')).k]; return [['operation', o[0]], ['result', o[1](M.AA, M.AB)]]; } },
  operands: { text: "8ビットのオペランドが2つ。", facts: () => [['A', b8(M.AA)], ['B', b8(M.AB)]] },
  aluout: { text: "結果と、ゼロフラグ（結果が0のとき1）。", facts: s => { const r = M.OPS[M.aluAt(at(s, 'alu')).k][1](M.AA, M.AB); return [['result', r], ['zero', +(r === 0)]]; } },
  aluctl: { text: "命令からの制御ビットが、演算を選ぶ。", facts: () => M.OPS.map(([n, , code]) => [code, n]) },
  fadelay: { text: "入力から出力までのすべての経路。いちばん遅いものがクリティカルパス。", facts: s => { const p = M.PATHS[M.delayAt(at(s, 'delay')).k]; return [['path', p[0]], ['delay', `${M.pathDelay(p)} ps`], ['critical', `${M.pathDelay(M.CRIT)} ps`]]; } },
};
