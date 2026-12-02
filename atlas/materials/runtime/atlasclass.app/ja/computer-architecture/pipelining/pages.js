// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const big = n => n.toLocaleString('en-US');
// a diagram scene: its grid spans x0 .. x0 + cols × CW, with the instruction names to its left
const DCAM = (x, y = 0.6, dist = 52) => ({ target: [x - 2.2, y, 0], az: 0, el: 4, dist });

export const PAGES = [
  {
    kicker: "第6章", title: "パイプライン処理", sub: "命令を重ね合わせる",
    body: `
      <p class="lede">コインランドリーに、洗濯機、乾燥機、たたみ台が1つずつあるとします。1回分ずつ最初から最後まで終えると、乾かしたりたたんだりしている間、洗濯機は遊んでしまいます。最初の1回分が乾燥機に移ったらすぐ次の洗濯を始めれば、どの機械もずっと働き続けます。</p>
      <p>第5章のシングルサイクルプロセッサは、一度に1つの命令しか処理しません。データメモリがロードを処理している間、命令メモリ、レジスタファイル、ALU は遊んでいます。</p>
      <p><b>パイプライン</b>プロセッサは、データパスを5つの段に切り分け、段と段の間にレジスタを置いて、毎サイクル新しい命令を始めます。各命令はやはりすべての段を通りますが、5つの命令が同時に進み、段ごとに1つずつ入っています。洗濯物の山と同じです。</p>
      <p>1つの命令にかかる時間は以前と同じです（実際は少し長くなります）。よくなるのは<b>スループット</b>、つまり1秒間に終わる命令の数です。</p>`,
    cam: { target: [ST.pipe0, -0.6, 0], az: 0, el: 6, dist: 56 }, lit: 'line', look: {}, scene: 'pipe0',
    fig: "命令の組み立てライン",
  },
  {
    kicker: '6.1', title: "5つの段", sub: "それが可能にするクロック",
    body: `
      <p class="lede">古典的な RISC のパイプラインは、1つの命令を5つの手順に分けます。それぞれが第5章のデータパスの一部分にあたります。</p>
      ${tbl(['stage', "働き", 'delay'], M.STAGES.map(s => [s, M.SNAME[s], `${M.SD[s]} ps`]))}
      <p>遅延は、第5章と同じ仮の素子の時間を使っています。段と段の間のパイプラインレジスタは、各命令の値を次の段のために保持します。それぞれ clock-to-Q とセットアップの時間がかかり、${M.DL.pcq} + ${M.DL.setup} = ${M.REG} ps です。</p>
      <p>クロックは<b>いちばん遅い段</b>に合わせなければなりません。T<sub>c</sub> = ${Math.max(...M.STAGES.map(s => M.SD[s]))} + ${M.REG} = <b>${M.TC_P} ps</b> で、シングルサイクル設計の ${M.TC_SC} ps と比べます。つまりパイプラインの命令の終わる速さは ${M.SPEED_IDEAL} 倍で、5倍にはなりません。段の長さがそろっていない（速い段は待つ）うえに、レジスタの分のオーバーヘッドが加わるからです。</p>
      <p>1つの命令は、フェッチから書き戻しまで 5 × ${M.TC_P} = ${M.LAT_P} ps かかり、${M.TC_SC} ps より長くなります。パイプライン化は、レイテンシをスループットと引き換えにします。</p>`,
    cam: { target: [ST.stages - 2.0, 1.0, 0], az: 0, el: 4, dist: 52 }, lit: 'stagebars', look: {}, scene: 'stages',
    fig: "5つの短いサイクル",
  },
  {
    kicker: '6.2', title: "パイプライン図", sub: "k + n − 1 cycles",
    body: `
      <p class="lede"><b>パイプライン図</b>は、命令ごとに1行、クロックサイクルごとに1列を描きます。各命令は1つ前の命令より1サイクル遅れて入るので、その行は1列ずつ右にずれます。</p>
      <p>1つの列を読むと、そのサイクルでプロセッサが何をしているかわかります。サイクル5では、1番目の命令が書き戻しをしていて、5番目の命令がフェッチされています。1番目の命令はサイクル5で終わり、その後は毎サイクル1つずつ終わります。</p>
      <p>段が <i>k</i> 個のとき、<i>n</i> 個の命令には <b><i>k</i> + <i>n</i> − 1</b> サイクルかかります。パイプラインを満たすのに <i>k</i>、残りの命令ごとに1サイクルです。ここでは ${M.STAGES.length} + ${M.DIAG.length} − 1 = ${M.DIAG_CYCLES} です。</p>
      <p>${big(M.N_BIG)} 命令なら、${big(M.CYC_BIG)} サイクル × ${M.TC_P} ps = ${M.NS_P} ns で、シングルサイクルの ${big(M.N_BIG)} × ${M.TC_SC} ps = ${M.NS_SC} ns と比べて、速度向上は ${M.SPEED_BIG} です。長いプログラムでは、満たす時間は問題にならなくなり、CPI は1に近づきます。</p>`,
    cam: DCAM(ST.diagram + 2.5, 0.0, 56), lit: 'd_diagram', look: {}, scene: 'diagram',
    fig: "命令ごとに1行",
  },
  {
    kicker: '6.3', title: "データハザード", sub: "書き込まれる前に必要になる値",
    body: `
      <p class="lede">この図は、どの命令も独立だと仮定していました。実際のコードはそうではありません。</p>
      <p>${c(M.HAZ[0].asm)}<br>${c(M.HAZ[1].asm)}</p>
      <p>${c('sub')} は、${c('add')} が計算する ${c('x5')} を必要とします。しかし ${c('add')} が ${c('x5')} をレジスタファイルに書くのは WB のサイクル5で、${c('sub')} はそれをサイクル3の ID で読んでしまいます。それでは古い値を読んでしまいます。これが<b>read-after-write（RAW）ハザード</b>、つまり書き込み後の読み出しのハザードです。</p>
      <p>いちばん簡単な対処は<b>ストール</b>で、値が書き込まれるまで ${c('sub')} を ID で待たせます。レジスタファイルはサイクルの前半に書き込み、後半に読み出すので、${c('sub')} は ${c('add')} が書き込むのと同じサイクル5で読めます。それでも ${M.HAZ_STALLS} サイクルが無駄になり、依存する命令はいたるところにあります。</p>`,
    cam: DCAM(ST.hazard + 0.5, 0.6, 50), lit: 'd_hazard', look: {}, scene: 'hazard',
    fig: "sub は add を待つ",
  },
  {
    kicker: '6.4', title: "フォワーディング", sub: "書き戻される前に結果を使う",
    body: `
      <p class="lede">${c('sub')} が必要とする値は、WB よりずっと前にあります。ALU がサイクル3の終わりに計算し、EX のあとのパイプラインレジスタに入っています。</p>
      <p><b>フォワーディング</b>（バイパスともいいます）は、EX のあとと MEM のあとのパイプラインレジスタから ALU の入力へ戻る配線を加え、マルチプレクサで選びます。<b>ハザード検出ユニット</b>はレジスタ番号を比べます。EX にある命令が、1つまたは2つ先の命令がこれから書き込むレジスタを読むなら、レジスタファイルの古い値の代わりに、フォワードされた値を選びます。</p>
      <p>図では、${c('sub')} は ${c('x5')} を ${c('add')} の EX 段から直接受け取り（赤）、2つ後ろの ${c('or')} は MEM 段から受け取ります（青）。ストールはなく、この3つは今も毎サイクル1つずつ終わります。</p>`,
    cam: DCAM(ST.forward + 0.5, 0.8, 50), lit: 'd_forward', look: {}, scene: 'forward',
    fig: "先へ送られる値",
  },
  {
    kicker: '6.5', title: "ロード使用ハザード", sub: "フォワーディングでは取り除けない唯一のストール",
    body: `
      <p class="lede">ロードは別です。その値は EX ではなく、MEM の終わりにデータメモリから出てきます。</p>
      <p>${c(M.LU[0].asm)}<br>${c(M.LU[1].asm)}</p>
      <p>${c('add')} は EX の始まり、サイクル4で ${c('x5')} を必要としますが、ロードがそれを持つのはサイクル4の終わりです。値を時間に間に合うように戻せる配線はありません。ハザード検出ユニットは ${c('add')} を<b>1サイクル</b>ストールさせなければなりません（代わりに<b>バブル</b>がパイプラインを流れます）。そのあとで MEM 段からフォワードします。</p>
      <p>コンパイラは<b>スケジューリング</b>で助けます。ロードとその使用の間に独立した命令を動かすので、そのスロットはストールせず、役に立つ仕事をします。</p>`,
    cam: DCAM(ST.loaduse + 0.0, 0.6, 50), lit: 'd_loaduse', look: {}, scene: 'loaduse',
    fig: "バブル1つ",
  },
  {
    kicker: '6.6', title: "制御ハザード", sub: "次はどの命令か",
    body: `
      <p class="lede">パイプラインは毎サイクル新しい命令をフェッチしますが、分岐のあとはどの命令かわかりません。分岐が決まるのは EX だからです。</p>
      <p>いちばん簡単な方針は<b>分岐しないと予測する</b>ことで、次の命令を順にフェッチし続けます。分岐しなければ、何も失いません。分岐した場合は、後ろにフェッチした2つの命令は間違いです。これらは何かを書き込む前にバブルに変えて<b>フラッシュ</b>（破棄）し、分岐先からフェッチをやり直します。</p>
      <p>したがって、分岐が成立すると、ここでは ${M.BR_PENALTY} サイクルかかります。分岐の判断を早く（ID で）行えば1サイクルに減りますが、ID に余分なハードウェアが必要です。深いパイプラインは判断が遅いので、失うサイクルも多くなります。Intel の Pentium 4 は20段のパイプラインで、のちに31段になりました。</p>
      <p>分岐は命令の6〜7個に1つくらいなので、失ったサイクルは積み重なります。そこでプロセッサは、「分岐しない」よりよい予測をしようとします。</p>`,
    cam: DCAM(ST.branch + 1.4, 1.2, 52), lit: 'd_branch', look: {}, scene: 'branch',
    fig: "フラッシュされた2つの命令",
  },
  {
    kicker: '6.7', title: "分岐予測", sub: "履歴から推測する",
    body: `
      <p class="lede"><b>動的分岐予測器</b>は、各分岐が前にどうしたかを覚えています。分岐のアドレスで引く小さな表を使います。</p>
      <p><b>1ビット</b>予測器は、前回その分岐がどうしたかをそのまま予測します。${M.LOOP_N} 回まわるループを考えます。その分岐は ${M.LOOP_N - 1} 回成立し、最後の1回は成立せずに抜けます。1ビット予測器は抜けるときに外し、さらに次にループが始まるときも外します。前回は「成立しない」だったからです。${M.LOOP_N} 回のうち ${M.MISS1} 回外れ、正解率は ${M.ACC1 * 100}% です。</p>
      <p><b>2ビット</b>予測器は、4つの状態をもつ飽和カウンタです。分岐が成立すると状態が上がり、成立しないと下がります。上の2つの状態では「成立する」と予測します。予測を変えるには続けて2回外れる必要があるので、1回抜けても弱まるだけです。${M.LOOP_N} 回のうち ${M.MISS2} 回外れ、正解率は ${M.ACC2 * 100}% です。</p>
      <p>現代の予測器は多くの分岐の履歴を組み合わせ、ふつうのコードでは95%をはるかに超える割合で当たります。</p>`,
    cam: { target: [ST.predict - 0.6, 0.2, 0], az: 0, el: 4, dist: 46 }, lit: 'counter', look: {}, scene: 'predict',
    fig: "ミス：1ビットと2ビットの比較",
  },
  {
    kicker: '6.8', title: "ストールがあるときの CPI", sub: "本当の速度向上",
    body: `
      <p class="lede">ストールやフラッシュのたびにサイクルが増えるので、実際のパイプラインの CPI は1より少し大きくなります。仮のプログラムで考えます。</p>
      ${tbl(['', 'share', 'cost'], [["ロードの直後にその値を使う命令", `${M.MIX.loads * 100}% × ${M.MIX.loadUse * 100}%`, "1サイクル"], ["予測を外した分岐", `${M.MIX.branches * 100}% × ${M.MIX.mispredict * 100}%`, `${M.BR_PENALTY} cycles`]])}
      <p>CPI = 1 + ${M.MIX.loads} × ${M.MIX.loadUse} × 1 + ${M.MIX.branches} × ${M.MIX.mispredict} × ${M.BR_PENALTY} = 1 + ${M.CPI_LU} + ${M.CPI_BR} = <b>${M.CPI_P}</b>。</p>
      <p>アイアンローにより、1命令あたりの時間 = CPI × T<sub>c</sub> = ${M.CPI_P} × ${M.TC_P} = ${M.PS_P} ps で、シングルサイクルの ${M.TC_SC} ps に比べて <b>${M.SPEED_REAL}倍</b>速くなります。ハザードのせいで理想の ${M.SPEED_IDEAL} 倍からは少し減りますが、それでもパイプライン化は大差で勝ちます。現代のプロセッサがすべてパイプライン化されているのは、このためです。</p>`,
    cam: { target: [ST.cpi - 1.0, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'cpibar', look: {}, scene: 'cpi',
    fig: "サイクルの行き先",
  },
  {
    kicker: '6.9', title: "単純なパイプラインの先へ", sub: "スーパースカラとアウトオブオーダ",
    body: `
      <p class="lede">パイプラインが1サイクルに終わらせられる命令は、多くても1つです。もっと速くするために、プロセッサは複数の命令を同時に始めます。</p>
      <p><b>スーパースカラ</b>プロセッサは、データパスを複数そなえています。図の2幅のものは、1サイクルに2つの命令をフェッチ、デコード、実行します。独立した ${M.WIDE_N} 命令を ${M.WIDE_CYCLES} サイクルで処理し、定常状態では1サイクルあたり ${M.WIDE_IPC} 命令（IPC）、つまり CPI は 1/${M.WIDE_IPC} です。今日の高性能コアは、4幅から8幅、あるいはそれ以上です。</p>
      <p>幅が役に立つのは、独立した命令があるときだけです。<b>アウトオブオーダ</b>（順不同実行）プロセッサは、これから来る命令の窓を先読みし、入力がそろった命令をプログラムの順番を待たずに始めます。<b>レジスタリネーミング</b>は、同じレジスタ名の再利用で生じる見かけの依存を取り除きます。リオーダバッファは結果をプログラムの順に確定するので、プログラムからは違いがわかりません。</p>
      <p>分岐予測と合わせて、1つのコアが何百もの命令を同時に処理中にしておけます。</p>`,
    cam: DCAM(ST.wide + 1.5, 0.2, 56), lit: 'd_wide', look: {}, scene: 'wide',
    fig: "1サイクルに2命令",
  },
];

const at = (s, k) => M.T(s, k);
const cyc = (s, key, n) => M.cycleAt(at(s, key), key, n);
export const PLATES = {
  line: { text: "5段のパイプライン：毎サイクル1つの命令が入ります。", facts: () => M.STAGES.map(s => [s, M.SNAME[s]]) },
  single: { text: "シングルサイクル：どの命令も、いちばん遅い命令の分を払います。", facts: () => [['cycle', `${M.TC_SC} ps`], ['CPI', 1]] },
  stagebars: { text: "各段にクロック1周期が与えられ、速い段は待ちます。", facts: () => [...M.STAGES.map(s => [s, `${M.SD[s]} ps`]), ['register', `${M.REG} ps`], ["Tc", `${M.TC_P} ps`]] },
  d_diagram: { text: "5段のパイプラインにある5つの命令。", facts: s => [['cycle', cyc(s, 'diagram', M.DIAG_CYCLES)], ['total', `${M.DIAG_CYCLES} cycles`]] },
  d_hazard: { text: "フォワーディングがないと、sub は add が x5 を書くまで ID で待ちます。", facts: () => [['stalls', M.HAZ_STALLS], ["x5 に書き込み", "サイクル 5"]] },
  d_forward: { text: "フォワーディング：結果はパイプラインレジスタから ALU へ直接送られます。", facts: () => [['stalls', 0], ["sub へ", "EX から"], ["or へ", "MEM から"]] },
  d_loaduse: { text: "ロードの値は MEM のあとでやっと用意できます：バブル1つ。", facts: () => [['stalls', 1]] },
  d_branch: { text: "分岐が成立すると、後ろにフェッチされた命令がフラッシュされます。", facts: () => [["決定する段", 'EX'], ['penalty', `${M.BR_PENALTY} cycles`]] },
  trace: { text: "ループの分岐の結果と、各予測器のミス（赤）。", facts: () => [['1-bit', `正解率 ${M.ACC1 * 100}%`], ['2-bit', `正解率 ${M.ACC2 * 100}%`]] },
  counter: { text: "2ビット飽和カウンタ。", facts: s => { const k = M.predictAt(at(s, 'predict')).k, x = M.P2[k]; return [['branch', k + 1], ['state', M.STATE2[x.st]], ['predicts', x.p ? 'taken' : "分岐しない"], ['actual', x.y ? 'taken' : "分岐しない"]]; } },
  cpibar: { text: "CPI：各命令に1サイクルと、ストールとフラッシュの分。", facts: () => [['load-use', M.CPI_LU], ['branches', M.CPI_BR], ['CPI', M.CPI_P]] },
  timebar: { text: "アイアンローによる、1命令あたりの時間。", facts: () => [['single-cycle', `${M.TC_SC} ps`], ['pipelined', `${M.PS_P} ps`], ['speedup', `${M.SPEED_REAL}×`]] },
  d_wide: { text: "2幅のスーパースカラ：各段に2つの命令。", facts: s => [['cycle', cyc(s, 'wide', M.WIDE_CYCLES)], ['IPC', M.WIDE_IPC]] },
};
