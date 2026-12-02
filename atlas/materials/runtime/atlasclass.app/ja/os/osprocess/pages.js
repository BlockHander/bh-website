// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const s0 = M.spaceAt(0);

export const PAGES = [
  {
    kicker: "第2章", title: "プロセス", sub: "実行中のプログラム",
    body: `
      <p class="lede">プログラムは、ディスクにある命令のファイルです。<b>プロセス</b>は、そのプログラムが実行されている状態です。メモリに読み込まれ、CPU 1つ分の状態を持ち、カーネルがその様子を管理しています。</p>
      <p>同じプログラムを2回実行すると、1つのプログラムから2つのプロセスができます。それぞれが自分のメモリを持ち、コードの中の自分の位置を持ちます。</p>
      <p>プロセスは次のものでできています。</p>
      <ul>
        <li>その<b>アドレス空間</b>。プロセスから見えるメモリです。図（${M.SPACE_KB} KB の簡単な空間）では、いちばん下に<b>コード</b>があり、その上に<b>データ</b>（グローバル変数）、そして<b>ヒープ</b>があります。ヒープは、プログラムが <code>malloc</code> を呼ぶと上に伸びます。<b>スタック</b>は上から始まり、関数呼び出し1回ごとに1フレームずつ下に伸びます。その間の空間は空いています。</li>
        <li>その<b>レジスタ</b>。とくに<b>プログラムカウンタ</b>（PC：次の命令）と<b>スタックポインタ</b>（SP：スタックの先頭）。</li>
        <li>その<b>開いているファイル</b>。小さな整数で番号がつきます。どのプロセスも、0（標準入力）、1（標準出力）、2（標準エラー出力）から始まります。</li>
      </ul>
      <p>ヒープとスタックは、互いに向かって伸びます。図では、それぞれが ${M.HEAP_GROW} KB 伸びて元に戻ります。静止時に空いている隙間は ${M.FREE_KB(s0).toFixed(0)} KB です。実際の 64 ビットのアドレス空間はとても大きいので、両者がぶつかることはほとんどありません。先に物理メモリが足りなくなります。</p>`,
    cam: { target: [ST.space + 0.6, 2.6, 0], az: -14, el: 12, dist: 34 }, lit: 'p_heap', look: {}, scene: 'sc_space',
    fig: "アドレス空間",
  },
  {
    kicker: "2.1 · 状態", title: "実行中、実行可能、待ち", sub: "プロセスがとりうる状態",
    body: `
      <p class="lede">1つの CPU コアでは、一度に動くプロセスは1つだけです。ほかのプロセスは待っていて、何を待っているかが重要です。</p>
      <ul>
        <li><b>実行中（Running）：</b>CPU 上で命令を実行している。</li>
        <li><b>実行可能（Ready）：</b>今すぐ動けるが、別のプロセスが CPU を使っている。</li>
        <li><b>待ち（Blocked）：</b>何かが起こるまで動けない。たいていは I/O 要求の完了を待っている。</li>
      </ul>
      <p>図は、1つのプロセスの状態の動きを追います。</p>
      ${tbl(['from', 'to', 'because'], M.TOUR.filter(([a, b]) => a !== b))}
      <p>プロセスを実行可能から実行中に移せるのは、スケジューラだけです。待ち状態は、マシンにとって無駄な時間ではありません。このプロセスが数ミリ秒かかるディスクを待っている間、スケジューラは代わりに実行可能なプロセスを動かします。プロセスが待ちから直接実行中になることはありません。I/O が完了すると、プロセスは実行可能なプロセスの列に加わり、順番を待ちます。</p>
      <p>ほかに、プロセスの一生を挟む2つの状態があります。作られている途中の状態と、終了したがまだ後始末されていない状態（<b>ゾンビ</b>、2.4 のページ）です。</p>`,
    cam: { target: [ST.states, 0.8, 0], az: -4, el: 42, dist: 34 }, lit: 'p_proc', look: {}, scene: 'sc_states',
    fig: "1つのプロセスの状態",
  },
  {
    kicker: "2.2 · コンテキストスイッチ", title: "PCB とコンテキストスイッチ", sub: "プロセスを一時停止して再開する仕組み",
    body: `
      <p class="lede">プロセスがどこで止まっても、あとで何事もなかったように続きを実行できるようにするには、カーネルが止まった位置を正確に保存しなければなりません。</p>
      <p>カーネルは、プロセスごとに<b>プロセス制御ブロック</b>（PCB）を持っています。Linux では <code>task_struct</code> と呼ばれます。PCB には次のものが入っています。</p>
      <ul>${M.PCB_FIELDS.map(f => `<li>${f};</li>`).join('')}</ul>
      <p>プロセス A からプロセス B への<b>コンテキストスイッチ</b>は、タイマ割り込みか、待ちになるシステムコールのあとで、カーネルの内部で行われます。</p>
      <ol>
        <li>A のレジスタ（PC と SP を含む）を A の PCB に保存する。</li>
        <li>A を実行可能（または待ち）にする。</li>
        <li>B の保存済みレジスタを B の PCB から CPU に読み込み、B のページテーブルに切り替える。</li>
        <li>カーネルから戻る：CPU は B の保存済みの PC から続ける。</li>
      </ol>
      <p>図（レジスタの値は仮の例）では、A の ${M.REGS.join(', ')} が PCB に入り、B のものがそれぞれの PCB から出てきます。B は <code>pc = ${M.PCB_B.regs[0]}</code>、つまり止められた命令から続けます。</p>
      <p>切り替えにはマイクロ秒しかかかりませんが、純粋なオーバーヘッドです。その間はどのプログラムも進まず、そのあとの B は、CPU のキャッシュが A のデータでいっぱいになっているのを見ることになります。これが、タイムスライスがマイクロ秒ではなくミリ秒の長さである理由の1つです。</p>`,
    cam: { target: [ST.ctx, 2.6, 0], az: -4, el: 12, dist: 40 }, lit: 'p_cpuregs', look: {}, scene: 'sc_ctx',
    fig: "コンテキストスイッチ",
  },
  {
    kicker: "2.3 · fork()", title: "プロセスを作る", sub: "fork() は1回呼ばれ、2回返る",
    body: `
      <p class="lede">Unix 系のシステム（Linux、macOS）では、新しいプロセスはすべて、既存のプロセスをコピーして作られます。</p>
      ${code(M.FORK_CODE)}
      <p><code>fork()</code> は、<b>親</b>のコピーである<b>子</b>を作ります。コードも、メモリ（変数、ヒープ、スタック）のコピーも、開いているファイルも、プログラム内の位置も同じです。そのあと、両方が <code>fork()</code> の戻りから続けて実行します。違いは、戻り値だけです。</p>
      <ul>
        <li>親では、子のプロセス ID（ここでは ${M.CHILD}）</li>
        <li>子では 0</li>
        <li>子を作れなかった場合、親では −1</li>
      </ul>
      <p>そこで <code>if</code> が、各プロセスを別々の道へ送ります。子は<b>自分のコピー</b>の <code>x</code> に 1 を足して ${M.X0 + 1} を表示し、親の <code>x</code> は ${M.X0} のままです。fork のあとは、メモリを共有しません。</p>
      <p>どちらの行が先に表示されるかはスケジューラ次第で、どちらの順序でも正しい出力です。</p>
      <p>fork のたびに、その後のコードを実行するプロセスは2倍になります。<code>fork()</code> を3回続けて呼ぶと（そのとき存在するすべてのプロセスがそれぞれ呼ぶので）、${M.forks(3)} 個のプロセスになります。（コピーは聞こえるほど高くありません。カーネルはメモリを共有し、どちらかが書き込んだときだけページをコピーします。これを<b>コピーオンライト</b>といいます。）</p>`,
    cam: { target: [ST.fork - 1.4, 2.4, 0], az: -4, el: 12, dist: 46 }, lit: 'p_child', look: {}, scene: 'sc_fork',
    fig: 'fork()',
  },
  {
    kicker: "2.4 · exec() と wait()", title: "新しいプログラムを実行する", sub: "シェルがコマンドを実行する仕組み",
    body: `
      <p class="lede"><code>fork()</code> は、同じプログラムのコピーを作ります。<b>別の</b>プログラムを実行するには、そのコピーが自分自身を置き換えます。</p>
      <p><code>exec()</code>（Linux ではシステムコール <code>execve</code> で、<code>execvp</code> などのライブラリ関数の裏にあります）は、呼び出したプロセスに新しいプログラムを読み込みます。新しいコード、新しいデータ、新しいヒープとスタックになります。プロセス ID は同じままで、開いているファイルも開いたままです。成功すると<b>決して戻りません</b>。呼び出したコードがなくなっているからです。</p>
      <p><code>wait()</code>（または <code>waitpid</code>）は、子が終わるまで親を待たせ、子の<b>終了ステータス</b>を受け取ります。シェルは、すべてのコマンドをこのやり方で実行します。</p>
      ${code(M.SHELL)}
      <ol>${M.EXEC_STEPS.map(s => `<li>${s[0].toUpperCase() + s.slice(1)}.</li>`).join('')}</ol>
      <p>終了したが、まだ wait されていない子は<b>ゾンビ</b>です。メモリは解放されていますが、親が終了ステータスを読めるように、PCB は残っています。親が先に終了した場合、孤児になった子は（init、つまり PID 1、または指定された「サブリーパー」に）引き取られ、その引き取り手が wait します。</p>
      <p>fork と exec が分かれているおかげで、シェルは両者の間に子の準備ができます。たとえば、標準出力をファイル（<code>ls &gt; out.txt</code>）やパイプにつなぐことができます。</p>`,
    cam: { target: [ST.exec - 1.4, 2.2, 0], az: -4, el: 12, dist: 46 }, lit: 'p_lschild', look: {}, scene: 'sc_exec',
    fig: "fork、exec、wait",
  },
  {
    kicker: "2.5 · パイプ", title: "プロセス同士の通信", sub: "ls | wc -l",
    body: `
      <p class="lede">プロセスはメモリを共有しないので、協力するには、カーネルにデータを運んでもらいます。いちばん単純な方法が<b>パイプ</b>です。</p>
      <p>パイプは、カーネルの中にあるバッファで、書き込み側と読み出し側があります。シェルは <code>ls | wc -l</code> を、パイプを作り、2回 fork し、<code>ls</code> の標準出力を書き込み側に、<code>wc</code> の標準入力を読み出し側につなぎ、それぞれのプログラムを exec して実行します。どちらのプログラムも、そのことを知りません。それぞれ、いつもどおり書くか読むだけです。</p>
      <ul>
        <li>パイプが<b>満杯</b>なら、読み手が取り出すまで書き手は待たされます。</li>
        <li>パイプが<b>空</b>なら、書き手が入れるまで読み手は待たされます。</li>
        <li>書き込み側がすべて閉じられると、空のパイプからの読み出しは 0 を返します。これがファイルの終わりです。<code>wc</code> は、これで件数を表示するときだと分かります。</li>
      </ul>
      <p>Linux のパイプは、初期設定で ${M.PIPE_BYTES.toLocaleString('en-US')} バイト（${M.PAGE.toLocaleString('en-US')} バイトのページ ${M.PIPE_PAGES} 枚）を保持します。図（${M.SLOTS} スロット）では、<code>ls</code> が <code>wc</code> の読み出しより速く書くので、パイプが満杯になって <code>ls</code> が待たされます。そのあとパイプが空になり、<code>wc</code> が空のパイプで待ちます。</p>
      <p>待たせることで、調整が無料でできます。速いほうのプロセスは、空回りするのではなく止められ、スケジューラは別のものを動かします。5章では、ロックと条件変数を使って、同じ種類の有限バッファを作ります。</p>`,
    cam: { target: [ST.pipe, 1.2, 0], az: -4, el: 22, dist: 44 }, lit: 'p_pipebuf', look: {}, scene: 'sc_pipe',
    fig: "パイプ",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_space: { text: "プロセスのアドレス空間：使えるすべてのアドレス。コードとデータのサイズは固定で、ヒープとスタックは変化する。", facts: s => { const p = M.spaceAt(at(s, 'k_space')); return [['size', `${M.SPACE_KB} KB（簡単な例）`], ["空いた隙間", `${(p.stack - p.heap).toFixed(1)} KB`]]; } },
  p_heap: { text: "ヒープ：プログラムが実行時に要求するメモリ（malloc、new）。大きいアドレスのほうへ伸びる。", facts: s => [["ヒープの先頭", `${M.spaceAt(at(s, 'k_space')).heap.toFixed(1)} KB`]] },
  p_stack: { text: "スタック：関数呼び出し1回ごとに1フレーム（ローカル変数、戻りアドレス）。小さいアドレスのほうへ伸びる。", facts: s => [["スタックの先頭", `${M.spaceAt(at(s, 'k_space')).stack.toFixed(1)} KB`]] },
  p_regs: { text: "CPU のレジスタは、動いているプロセスのもの。PC は次の命令を、SP はスタックの先頭を指す。", facts: () => [['PC', "コード内へ"], ['SP', "スタック内へ"]] },
  p_files: { text: "開いているファイル。0 から番号がつく。どのプロセスも、標準入力、標準出力、標準エラー出力から始まる。", facts: () => [['0', 'stdin'], ['1', 'stdout'], ['2', 'stderr']] },
  p_nodes: { text: "3つの状態。コアごとに1つのプロセスが実行中で、実行可能なプロセスは CPU を待ち、待ち状態のプロセスは出来事を待つ。", facts: s => [['now', M.statesAt(at(s, 'k_states')).at]] },
  p_edges: { text: "「スケジュールされる」と「プリエンプトされる」はスケジューラの操作。「待ちになる」と「I/O 完了」は、プログラムの要求とデバイスの割り込みによる。", facts: () => [["待ち → 実行中", "直接はない"]] },
  p_proc: { text: "1つのプロセスが状態を巡る様子。", facts: s => { const p = M.statesAt(at(s, 'k_states')); return [["状態", p.at], ['why', M.TOUR[p.k][2]]]; } },
  p_cpuregs: { text: "CPU のレジスタ：切り替えの間に、一方の PCB に保存され、もう一方の PCB から読み込まれる。", facts: s => { const c = M.ctxAt(at(s, 'k_ctx')); return [['phase', c.load > 0.5 ? 'loaded' : c.save > 0.5 ? "保存、読み込み" : 'saving']]; } },
  p_pcbA: { text: "プロセス制御ブロック：このプロセスを一時停止し、あとで再開するためにカーネルが必要とするすべて。", facts: () => M.PCB_FIELDS.slice(0, 4).map((f, i) => [i + 1, f]) },
  p_pcbB: { text: "プロセス B の PCB には、B が最後に止められたときに保存されたレジスタが入っている。", facts: () => [['pid', M.PCB_B.pid], ["保存された pc", M.PCB_B.regs[0]]] },
  p_forkcode: { text: "fork() の1回の呼び出しが2回返る：if が親と子を別々の道へ送る。", facts: () => [["親では", `fork() = ${M.CHILD}`], ["子では", "fork() = 0"]] },
  p_parent: { text: "親は、子の PID を受け取って fork() のあとから続ける。", facts: () => [['PID', M.PARENT], ['x', M.X0]] },
  p_child: { text: "子：親のメモリ、ファイル、位置のコピーで、自分の PID を持つ。子の変更は親に届かない。", facts: s => [['PID', M.CHILD], ['x', M.forkAt(at(s, 'k_fork')).child > 0.5 ? M.X0 + 1 : M.X0]] },
  p_shell: { text: "シェル：コマンドを読み、fork し、子で exec し、待ち、繰り返す。", facts: s => [['step', M.EXEC_STEPS[M.execAt(at(s, 'k_exec')).k]]] },
  p_lschild: { text: "子：exec の前後で PID は同じだが、プログラムは別のもの。", facts: s => [['program', M.execAt(at(s, 'k_exec')).k >= 1 ? 'ls' : "シェル（コピー）"]] },
  p_zombie: { text: "ゾンビは、親が wait するまで終了ステータスだけを保つ。", facts: () => [["回収するもの", "wait / waitpid"], ["孤児を引き取るもの", "init（PID 1）またはサブリーパー"]] },
  p_writer: { text: "ls はファイルの一覧を標準出力に書き、シェルがそれをパイプにつなぐ。", facts: s => [["状態", M.pipeAt(at(s, 'k_pipe')).full ? "待ち：パイプが満杯" : 'writing']] },
  p_reader: { text: "wc -l は、パイプにつながった標準入力を読み、ファイルの終わりまで行数を数える。", facts: s => [["状態", M.pipeAt(at(s, 'k_pipe')).empty ? "待ち：パイプが空" : 'reading']] },
  p_pipebuf: { text: "パイプ：カーネル内の有限バッファ。満杯なら書き手が、空なら読み手が待たされる。", facts: s => [["Linux の初期設定", `${M.PIPE_BYTES.toLocaleString('en-US')} bytes`], ['figure', `スロット ${M.SLOTS} 個中 ${Math.round(M.pipeAt(at(s, 'k_pipe')).fill)} 個`]] },
};
