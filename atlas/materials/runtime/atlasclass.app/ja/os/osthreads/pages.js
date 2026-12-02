// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const n = x => x.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "第5章", title: "並行性", sub: "スレッド：1つのプロセスの中の、複数の制御の流れ",
    body: `
      <p class="lede">ウェブサーバは何千もの要求を同時に処理し、ゲームは絵を描きながら物理をシミュレートします。複数のことを同時に行う方法の1つは、複数のプロセスを使うことです。多くの場合は、1つのプロセスの中に複数の<b>スレッド</b>を持たせるほうが適しています。</p>
      <p>スレッドは、制御の流れです。自分のプログラムカウンタ、レジスタ、スタックを持ちます。プロセスのスレッドは、それ以外のすべてを共有します。</p>
      ${tbl(["すべてのスレッドが共有するもの", "各スレッド自身のもの"], [[M.SHARED.join(', '), M.OWN.join(', ')]])}
      <p>この共有こそが目的です。スレッドは、同じ変数を読み書きするだけでデータをやりとりでき、間にカーネルは入りません。複数のコアを持つマシンでは、本当に同時に動きます（図では、コアごとに1つ）。</p>
      <p>同時に、それが危険でもあります。2つのスレッドが同じデータを同時に使うと、結果は命令がどう交互に実行されるかに左右される可能性があります。それはプログラマにもプログラムにも制御できません。スケジューラは、どの命令のあとでもスレッドを切り替えられるからです。</p>
      <p>Linux と macOS では、プログラムは POSIX スレッド（<code>pthread_create</code>）でスレッドを作ります。スレッドは終了すると、子プロセスが <code>wait</code> で回収されるのとほぼ同じように、<code>pthread_join</code> で回収されます。</p>`,
    cam: { target: [ST.threads + 0.8, 2.4, 0], az: -18, el: 14, dist: 32 }, lit: 'p_stacks', look: {}, scene: 'sc_threads',
    fig: "2つのスレッド、1つのアドレス空間",
  },
  {
    kicker: "5.1 · 競合", title: "競合状態", sub: "counter = counter + 1 は3つの命令",
    body: `
      <p class="lede">2つのスレッドが、それぞれ共有カウンタに 1 を足します。カウンタは ${M.START} から始まります。終わりは ${M.WANT} になるはずです。</p>
      <p>x86 では、コンパイラが <code>counter = counter + 1</code> を3つの命令にします。カウンタをレジスタに読み込み、1 を足し、書き戻します。</p>
      ${code(M.ASM)}
      <p>図では、ある1つの交互の実行を示します。スレッド 1 は、足し算のあと、書き戻しの前に切り替えられます（タイマ割り込み）。</p>
      ${tbl(['step', 'thread', 'instruction', "eax (1)", "eax (2)", 'counter'], M.STEPS.map((st, i) => [i + 1, st.th, `<code>${M.ASM[st.ins]}</code>`, st.eax1 ?? '—', st.eax2 ?? '—', st.mem]))}
      <p>どちらのスレッドも ${M.START} を読み、どちらも ${M.START + 1} を計算し、どちらも ${M.START + 1} を書き込みました。カウンタは ${M.FINAL} で終わります。1回の更新が失われました。</p>
      <p>これが<b>競合状態</b>です。結果がタイミングに左右されます。共有カウンタに触れるコードは<b>クリティカルセクション</b>であり、<b>相互排他</b>が必要です。同時に中にいるスレッドは、多くても1つです。</p>
      <p>2つのスレッドがそれぞれ 1 を何度も何度も足すと、合計はしばしば ${n(2 * M.LOOP)} をかなり下回り、実行のたびに違います。ときどきしか現れず、デバッガの下では消えるバグは、競合の特徴です。</p>`,
    cam: { target: [ST.race - 2.0, 2.2, 0], az: -4, el: 10, dist: 42 }, lit: 'p_counter', look: {}, scene: 'sc_race',
    fig: "失われた更新",
  },
  {
    kicker: "5.2 · ロック", title: "ロック", sub: "クリティカルセクションにいるのは1つのスレッド",
    body: `
      <p class="lede"><b>ロック</b>（ミューテックス）は、空きか保持中のどちらかである変数です。スレッドはクリティカルセクションの前に <code>lock()</code> を、あとに <code>unlock()</code> を呼びます。あるスレッドがロックを持っている間は、<code>lock()</code> を呼んだほかのスレッドは待ちます。</p>
      ${code(['pthread_mutex_lock(&m);', "counter = counter + 1;    // the critical section", 'pthread_mutex_unlock(&m);'])}
      <p>ロックは、ふつうのロードとストアだけでは作れません。「フラグを調べてから立てる」こと自体が競合だからです。2つのスレッドが、どちらもそれを空きと見る可能性があります。ハードウェアは、読み書きを分割できない1ステップで行う<b>アトミック</b>な命令を提供します。<b>test-and-set</b>（アトミックな交換で、x86 では <code>xchg</code>）は、新しい値を書き込み、古い値を返します。</p>
      ${code(M.TAS)}
      <p><code>TestAndSet</code> が 0 を返せば、ロックは空きで、このスレッドが持ったことになります。1 を返せば、ほかの誰かが持っているので、スレッドはもう一度試します。図では、スレッド A がロックを持ち、B が来て<b>スピン</b>し、A がアンロックすると、B の次の test-and-set が入れます。</p>
      <p>スピンロックは正しく動きますが、スピンしてタイムスライスを丸ごと無駄にすることがあります。とくに1コアでは、持っているスレッドが解放するために動くことすらできません。実際のミューテックスは、短くスピンしてから、ロックが空くまでスレッドを眠らせるようカーネルに頼みます（Linux では <code>futex</code> システムコール）。</p>
      <p>良いロックは、相互排他、<b>公平性</b>（待ち続けるスレッドがない）、そして低いオーバーヘッドを満たします。</p>`,
    cam: { target: [ST.lock - 1.8, 3.0, 0], az: -6, el: 8, dist: 42 }, lit: 'p_lockflag', look: {}, scene: 'sc_lock',
    fig: "スピンロック",
  },
  {
    kicker: "5.3 · 条件変数", title: "条件を待つ", sub: "有限バッファ",
    body: `
      <p class="lede">ロックは、スレッドが同時に動くのを防ぎます。しかしスレッドは、何かが真になるまで待つ必要もよくあります。バッファに空きができる、データが届く、などです。</p>
      <p>典型的な例が<b>有限バッファ</b>、つまり生産者・消費者問題です。1つのスレッドが固定サイズのバッファ（図では ${M.SLOTS} スロット）に項目を入れ、別のスレッドがそれを取り出します。パイプ（2章）もその1つです。</p>
      <p><b>条件変数</b>は、眠っているスレッドの待ち行列です。<code>wait(&amp;cv, &amp;m)</code> は、ロック <code>m</code> を解放して眠ることをアトミックに行い、戻る前にロックを取り直します。<code>signal(&amp;cv)</code> は、眠っているスレッドを1つ起こします。<code>notFull</code> と <code>notEmpty</code> の2つを使うと、次のようになります。</p>
      ${code(M.PC_CODE)}
      <p><code>get()</code> はその鏡像です。<code>count == 0</code> の間は <code>notEmpty</code> で待ち、項目を取り出し、<code>notFull</code> に signal します。</p>
      <p>正しい実装がすべて守る規則が2つあります。</p>
      <ul>
        <li><code>count</code> を調べて変更する間は、<b>ロックを持つ</b>。条件もまた共有データです。</li>
        <li><b>確認は <code>if</code> ではなく <code>while</code> で行う。</b>signal が伝えるのは、条件がある瞬間に真だったということだけです。起こされたスレッドがロックを取り直すころには、別のスレッドがそのスロットを取っているかもしれないので、もう一度確認しなければなりません。</li>
      </ul>
      <p>図では、生産者がバッファを満たして <code>notFull</code> で眠ります。消費者は、取り出しながら signal を送ってバッファを空にし、空になると <code>notEmpty</code> で眠ります。眠っているスレッドは、スピンしているスレッドと違って、CPU を使いません。</p>`,
    cam: { target: [ST.cv, 2.2, 0], az: -4, el: 12, dist: 36 }, lit: 'p_buffer', look: {}, scene: 'sc_cv',
    fig: "有限バッファ",
  },
  {
    kicker: "5.4 · セマフォ", title: "セマフォ", sub: "スレッドを待たせられるカウンタ",
    body: `
      <p class="lede">Dijkstra の<b>セマフォ</b>（1960年代）は、ロックと条件を、2つの操作を持つ1つの整数にまとめたものです。</p>
      <ul>
        <li><code>sem_wait(&amp;s)</code>（Dijkstra の P）：<code>s</code> を1減らす。それが負になったら眠る。</li>
        <li><code>sem_post(&amp;s)</code>（V）：<code>s</code> を1増やす。眠っているスレッドがあれば、1つ起こす。</li>
      </ul>
      <p>何のためのものかは、初期値で決まります。</p>
      ${tbl(["初期値", 'use', "意味"], [['1', "ロック", "一度に1つのスレッドだけが入る"], ['0', 'ordering', "別のスレッドが post するまで待つ：「A のあとに B」"], ['N', "N 個の資源", "同時に使えるスレッドは最大 N 個"]])}
      <p>図ではセマフォが ${M.SEM0} から始まり、${M.SEM0} 本のデータベース接続を表します。${M.WORKERS} 個のスレッドが1ステップに1つずつ到着し、それぞれが接続を ${M.HOLD} ステップのあいだ持ちます。最初の ${M.SEM0} 個はすぐに入れます。4番目と5番目は、<code>sem_post</code> が接続を空けるまで <code>sem_wait</code> で待たされます。</p>
      ${tbl(['thread', ...Array.from({ length: M.WORKERS }, (_, i) => i + 1)], [['arrives', ...M.SEMT.start.map((_, i) => i)], ["接続を得る", ...M.SEMT.start], ['waits', ...M.SEMT.start.map((b, i) => b - i)]])}
      <p>有限バッファは、3つのセマフォで書けます。<code>empty</code>（初期値 ${M.SLOTS}、空きスロット）、<code>full</code>（初期値 0、埋まったスロット）、そしてロック（初期値 1）です。</p>`,
    cam: { target: [ST.sem - 1.6, 2.8, 0], az: -3, el: 8, dist: 44 }, lit: 'p_semval', look: {}, scene: 'sc_sem',
    fig: "3つのセマフォ",
  },
  {
    kicker: "5.5 · デッドロック", title: "デッドロック", sub: "全員が全員を待っている",
    body: `
      <p class="lede">スレッド 1 はロック L1 を持ち、L2 を欲しがっています。スレッド 2 は L2 を持ち、L1 を欲しがっています。どちらも、永遠に動けません。</p>
      ${code(M.DEAD_CODE.flat())}
      <p>これは運の悪い交互の実行でしか起こりません。スレッド 2 が始まる前にスレッド 1 が両方のロックを取れば、問題ありません。だからデッドロックは、テストではまれで、本番では現実になります。</p>
      <p>Coffman、Elphick、Shoshani（1971年）は、デッドロックには次の4つがすべて同時に必要だと示しました。</p>
      ${tbl(['condition', 'meaning'], M.COFFMAN)}
      <p>したがって、どれか1つを取り除けば防げます。いちばん実用的な対象は4つ目です。ロックに<b>全順序</b>をつけ、すべてのスレッドにその順序で取らせます。図の後半では、両方のスレッドが先に L1 をロックします。スレッド 2 は単に L1 を待ち、スレッド 1 が両方を取って終わり、解放するので、循環はできません。（大きなプログラムは、たとえばメモリアドレスのように、規則でロックの順序を決めます。）</p>
      <p>ほかの対策もあります。もう1つのロックの下ですべてのロックを一度に取る（保持と待機を壊す）、または <code>trylock</code> を使い、次のロックが使用中なら持っているものを解放して引き下がる（横取り不可を壊すが、<b>ライブロック</b>、つまり足並みをそろえて引き下がり続けるスレッドの危険がある）。循環を検出して回復するシステムもあります。たとえばデータベースが、トランザクションを1つ中止します。</p>`,
    cam: { target: [ST.dead - 1.0, 1.6, 0], az: -4, el: 34, dist: 34 }, lit: 'p_cycle', look: {}, scene: 'sc_dead',
    fig: "デッドロックと、その対策",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_shared: { text: "コード、グローバル変数、ヒープ、開いているファイルは、プロセスのすべてのスレッドが共有する。", facts: () => M.SHARED.map((x, i) => [i + 1, x]) },
  p_stacks: { text: "各スレッドは、自分の呼び出しとローカル変数のための自分のスタックを持つ。", facts: () => [['threads', 2], ['stacks', 2]] },
  p_twopcs: { text: "2つのスレッド。ここでは2つのコアにあり、それぞれが自分のプログラムカウンタとレジスタを持つ。", facts: () => M.OWN.map((x, i) => [i + 1, x]) },
  p_t1: { text: "スレッド 1 のインクリメント：ロード、加算、ストア。", facts: s => { const k = M.raceAt(at(s, 'k_race')).k; const st = M.STEPS[k - 1]; return [['eax', st?.eax1 ?? '—']]; } },
  p_t2: { text: "スレッド 2 のインクリメント：同じ3つの命令。", facts: s => { const k = M.raceAt(at(s, 'k_race')).k; const st = M.STEPS[k - 1]; return [['eax', st?.eax2 ?? '—']]; } },
  p_counter: { text: "共有カウンタ。どちらのスレッドも、相手がストアする前にロードしたので、1回のインクリメントが失われる。", facts: s => { const k = M.raceAt(at(s, 'k_race')).k; return [['value', k ? M.STEPS[k - 1].mem : M.START], ["正しくは", M.WANT]]; } },
  p_csec: { text: "クリティカルセクション：ロックの保持者だけが中に入れる。", facts: s => [['inside', M.holder(M.lockAt(at(s, 'k_lock'))) ?? 'nobody']] },
  p_lockflag: { text: "ロックのフラグ。test-and-set は、それを読んで 1 にすることを、1回のアトミックなステップで行う。", facts: s => [['flag', M.holder(M.lockAt(at(s, 'k_lock'))) ? 1 : 0]] },
  p_tascode: { text: "スピンロック：test-and-set が 0 を返すまでループする。", facts: () => [["x86 の命令", 'xchg']] },
  p_buffer: { text: "有限バッファ：count が、埋まっているスロットの数を示す。", facts: s => [['count', Math.round(M.cvAt(at(s, 'k_cv')).n)], ['slots', M.SLOTS]] },
  p_producer: { text: "バッファが満杯のあいだ、生産者は notFull で眠る。", facts: s => [["状態", M.cvAt(at(s, 'k_cv')).full ? 'asleep' : 'producing']] },
  p_consumer: { text: "バッファが空のあいだ、消費者は notEmpty で眠る。", facts: s => [["状態", M.cvAt(at(s, 'k_cv')).empty ? 'asleep' : 'consuming']] },
  p_putcode: { text: "put()：待機は、ロックの下の while ループの中にある。", facts: () => [['wakes', 'notEmpty']] },
  p_semval: { text: "セマフォの値：空いている接続の数。sem_wait は1つ取るか、待たされる。sem_post は1つ返す。", facts: s => [['value', M.semValue(M.semAt(at(s, 'k_sem')).beat)]] },
  p_workers: { text: "5つのスレッドが3つの接続を共有する：2つは待たなければならない。", facts: () => M.SEMT.start.map((b, i) => [`thread ${i + 1}`, `waits ${b - i}`]) },
  p_locks: { text: "2つのロック。それぞれ、持てるのは多くても1つのスレッド。", facts: () => [['locks', 2]] },
  p_dthreads: { text: "2つのスレッド。それぞれが両方のロックを必要とする。", facts: s => [['order', M.deadAt(at(s, 'k_dead')).half ? "どちらも L1 が先" : 'opposite']] },
  p_cycle: { text: "持って、待つ。その間の循環がデッドロックである。", facts: s => [['cycle', M.deadAt(at(s, 'k_dead')).half ? 'none' : 'yes']] },
};
