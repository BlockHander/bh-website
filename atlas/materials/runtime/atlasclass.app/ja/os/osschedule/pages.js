// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js (simulate() computes every schedule).
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const f1 = x => (Math.round(x * 10) / 10).toString();
const jobs = js => tbl(['job', 'arrives', 'needs'], js.map(j => [j.name, `${j.arrive} ms`, `${j.len} ms`]));
const per = (js, r) => tbl(['job', "最初に動く時刻", 'finishes', 'response', 'turnaround'], js.map(j => [j.name, r.first[j.name], r.done[j.name], r.first[j.name] - j.arrive, r.done[j.name] - j.arrive]));
const pct = x => `${(x * 100).toFixed(1)}%`;

export const PAGES = [
  {
    kicker: "第3章", title: "CPUスケジューリング", sub: "次に走るのはどれか、その選択をどう評価するか",
    body: `
      <p class="lede">多くのプロセスが実行可能で、コアが1つ空いています。<b>スケジューラ</b>が、どれを動かすかを選びます。どんな選択も誰かを優遇するので、まず「良い」とは何かを決めましょう。</p>
      <p>到着し、待ち、実行され、終了するジョブ（プロセスの1回分の仕事）について、2つの指標があります。</p>
      <ul>
        <li><b>ターンアラウンド時間</b> = 終了した時刻 − 到着した時刻。バッチ処理に向く指標：結果が出るまでどれくらいか。</li>
        <li><b>応答時間</b> = 最初に動いた時刻 − 到着した時刻。対話的な処理に向く指標：何かが起こるまでどれくらいか。</li>
      </ul>
      <p>いちばん単純な方式、<b>先入れ先出し</b>（FIFO、先着順ともいいます）から始めます。図では、3つのジョブが時刻 0 に、A、B、C の順に到着します（時間は ms、仮の例）。</p>
      ${jobs(M.CONVOY)}
      ${per(M.CONVOY, M.FIFO)}
      <p>平均ターンアラウンド：(${M.CONVOY.map(j => M.FIFO.done[j.name]).join(' + ')}) ÷ 3 = ${f1(M.FIFO_T)} ms。B と C は、それぞれ ${M.CONVOY[1].len} ms だけ必要ですが、A の後ろで ${M.CONVOY[0].len} ms 待ちます。これが<b>コンボイ効果</b>です。短いジョブが長いジョブの後ろに詰まる様子は、1車線の道路でトラックの後ろに並ぶ車のようです。</p>`,
    cam: { target: [ST.metrics, 2.6, 0], az: -3, el: 8, dist: 44 }, lit: 'p_fifo0', look: {}, scene: 'sc_metrics',
    fig: "FIFO とコンボイ",
  },
  {
    kicker: "3.1 · SJF", title: "最短ジョブ優先", sub: "同じジョブ、より良い順序",
    body: `
      <p class="lede">スケジューラが、各ジョブに必要な時間を知っていれば、短いものから先に動かせます。</p>
      <p><b>最短ジョブ優先</b>（SJF）は、到着したジョブのうち、必要な時間が最も短いものを動かします。同じ3つのジョブでは、B、C、A の順に動かします。</p>
      ${per(M.CONVOY, M.SJF)}
      <p>平均ターンアラウンド：(${M.CONVOY.map(j => M.SJF.done[j.name]).join(' + ')}) ÷ 3 = ${f1(M.SJF_T)} ms で、FIFO の ${f1(M.FIFO_T)} ms より短くなります。A が終わる時刻はどちらでも同じで、B と C が A を待たなくなります。</p>
      <p>すべてのジョブが同時に到着するとき、SJF は考えられる最も低い平均ターンアラウンドを与えます。短いジョブを長いジョブの前に移すと、短いジョブの得は、長いジョブの損より必ず大きいからです。</p>
      <p>ただし2つの問題があります。実際のスケジューラは、ジョブがどれだけ動くかを知りません（過去から推測するしかありません）。そして、ジョブはすべて同時には到着しません。それを次のページで見ます。</p>`,
    cam: { target: [ST.sjf, 3.2, 0], az: -3, el: 8, dist: 46 }, lit: 'p_sjf1', look: {}, scene: 'sc_sjf',
    fig: "FIFO と SJF の比較",
  },
  {
    kicker: "3.2 · STCF", title: "プリエンプション", sub: "最短残り時間優先",
    body: `
      <p class="lede">今度は、A が 0 に到着し、B と C が、A が始まった直後の ${M.LATE[1].arrive} ms に到着します。</p>
      ${jobs(M.LATE)}
      <p>SJF は<b>プリエンプト</b>しません。A がいったん動き出したら最後まで動くので、B と C はやはり待たされます。</p>
      ${per(M.LATE, M.SJF_LATE)}
      <p>平均ターンアラウンドは ${f1(M.SJF_LATE_T)} ms で、コンボイが戻ってきました。</p>
      <p><b>最短残り時間優先</b>（STCF、shortest remaining time first ともいいます）は、ジョブが到着するたびに決め直します。${M.LATE[1].arrive} ms の時点で、A はまだ ${M.LATE[0].len - M.LATE[1].arrive} ms 必要で、B と C は ${M.LATE[1].len} です。そこで A を止め、B と C を動かしてから、A を終わらせます。</p>
      ${per(M.LATE, M.STCF)}
      <p>平均ターンアラウンドは ${f1(M.STCF_T)} ms です。プリエンプションは、1章のタイマ割り込みが可能にします。スケジューラは、ジョブの途中で CPU を取り戻せるのです。</p>`,
    cam: { target: [ST.stcf, 3.2, 0], az: -3, el: 8, dist: 46 }, lit: 'p_stcf', look: {}, scene: 'sc_stcf',
    fig: "SJF と STCF の比較",
  },
  {
    kicker: "3.3 · ラウンドロビン", title: "ラウンドロビン", sub: "応答時間と、その代償",
    body: `
      <p class="lede">STCF はターンアラウンドには優れていますが、応答には向きません。短いジョブの後ろに到着したジョブは、それらがすべて終わるまで待ちます。キーボードを前にしたとき、それは壊れているように感じます。</p>
      <p><b>ラウンドロビン</b>（RR）は、実行可能な各ジョブを1つの<b>タイムスライス</b>（クォンタムともいいます）だけ動かし、次のジョブへ移り、これを順に繰り返します。図では、${M.EQUAL[0].len} ms の同じジョブ3つが 0 に到着します。</p>
      ${tbl(['', "平均応答", "平均ターンアラウンド"], [['SJF', `${f1(M.SJF_EQ_R)} ms`, `${f1(M.SJF_EQ_T)} ms`], [`RR、${M.RR_Q} ms のスライス`, `${f1(M.RR_R)} ms`, `${f1(M.RR_T)} ms`]])}
      <p>ラウンドロビンは、どのジョブもほとんどすぐに始めます（応答 ${f1(M.RR_R)} ms、対する SJF は ${f1(M.SJF_EQ_R)}）。しかし CPU を均等に分け合うので、どのジョブも終わりの近くまで引き延ばされ、ターンアラウンドは悪くなります（${f1(M.RR_T)} ms、対する SJF は ${f1(M.SJF_EQ_T)}）。</p>
      <p>このトレードオフは一般的です。短い期間で公平な方式はターンアラウンドが悪く、ターンアラウンドが良い方式は不公平です。</p>
      <p>スライスの長さも重要です。スライスを短くすると応答はよくなりますが、コンテキストスイッチが増え、それぞれが純粋なオーバーヘッドです（2章）。実際のスライスは数ミリ秒から数十ミリ秒で、切り替えのコストが時間のごく一部になる長さです。</p>`,
    cam: { target: [ST.rr, 3.2, 0], az: -3, el: 8, dist: 46 }, lit: 'p_rr', look: {}, scene: 'sc_rr',
    fig: "SJF とラウンドロビンの比較",
  },
  {
    kicker: "3.4 · MLFQ", title: "過去から学ぶ", sub: "多段フィードバックキュー",
    body: `
      <p class="lede">スケジューラは、SJF のターンアラウンドとラウンドロビンの応答の両方を、何がどれだけ動くかを知らずに得たいのです。ジョブがどう振る舞うかを観察して、調整することができます。</p>
      <p><b>多段フィードバックキュー</b>（MLFQ）は、1962年に Corbató らが CTSS タイムシェアリングシステムのために最初に説明したもので、複数のキューを持ち、それぞれが1つの優先度のレベルです。規則は次のとおりです。</p>
      <ol>${M.RULES.map(r => `<li>${r}</li>`).join('')}</ol>
      <p>図（スライスは仮の例：最上位から順に ${M.LEVELS.map(l => l.q + ' ms').join(', ')}）では、CPU を多く使う長いジョブが、各レベルで割り当て時間をすべて使い、スライスがいちばん長い最下位まで沈みます。対話的なジョブは、少し動いてから入力を待つので、割り当て時間を使い切ることがなく、最上位に残ります。動ける状態になれば、すぐに動きます。</p>
      <p>規則 4 は、あるレベルで使った合計の時間を数え、ジョブが早めに CPU を手放したかどうかは見ません。そうしないと、スライスが終わる直前に譲ることで、プログラムがスケジューラを出し抜けてしまいます。規則 5 の<b>引き上げ</b>（ここでは ${M.BOOST} ms ごと）は、対話的なジョブが続くなかで長いジョブが<b>飢餓</b>状態になるのを防ぎ、振る舞いが変わったジョブが上に戻れるようにします。</p>
      <p>Windows と macOS は、この系統の優先度キューの設計でスケジューリングします。</p>`,
    cam: { target: [ST.mlfq, 2.4, 0], az: -6, el: 16, dist: 38 }, lit: 'p_longjob', look: {}, scene: 'sc_mlfq',
    fig: "多段フィードバックキュー",
  },
  {
    kicker: "3.5 · 公平な配分", title: "比例配分", sub: "くじと Linux の重み",
    body: `
      <p class="lede">別の目標です。速いターンアラウンドや応答ではなく、各ジョブに決まった CPU の<b>取り分</b>を与えることです。</p>
      <p><b>くじ引きスケジューリング</b>（Waldspurger と Weihl、1994年）は、各ジョブにくじを配ります。タイムスライスごとにスケジューラが無作為にくじを1枚引き、その持ち主が動きます。図では A が ${M.TICKETS.A} 枚、B が ${M.TICKETS.B} 枚を持つので、A はスライスの ${M.TICKETS.A} ÷ ${M.TOTAL} = ${M.TICKETS.A}% を得るはずです。</p>
      <p>図の ${M.DRAWS} 回の抽選では、A は ${M.winsA(M.DRAWS)} 回（${Math.round(M.winsA(M.DRAWS) / M.DRAWS * 100)}%）勝ち、ちょうど ${M.TICKETS.A}% にはなりません。ランダムさは、長い目で見たときにだけ公平です。それでも単純で、履歴を持つ必要がなく、新しいジョブにはくじを配るだけです。</p>
      <p>Linux はランダムさを取り除きます。ふつうのプロセス用のスケジューラ（2007年の Completely Fair Scheduler で、2023年の Linux 6.6 で EEVDF に置き換えられました）は、各プロセスが使った CPU 時間を<b>重み</b>で補正して追い、最も遅れているものを動かします。重みはプロセスの <b>nice</b> 値から決まり、−20（CPU を最も多く）から 19（最も少なく）までです。</p>
      ${tbl(['nice', '−10', '−5', '0', '1', '5', '10'], [['weight', ...['-10', '-5', 0, 1, 5, 10].map(k => M.WEIGHT[k].toLocaleString('en-US'))]])}
      <p>nice が1段階変わるごとに、重みは約 1.25 倍変わります。取り分は、プロセスの重みを合計で割ったものです。nice 0 と nice 5 の忙しい2つのプロセスは、コアの ${M.WEIGHT[0]} ÷ (${M.WEIGHT[0]} + ${M.WEIGHT[5]}) = ${pct(M.cpuShare(0, 5))} と ${pct(1 - M.cpuShare(0, 5))} を得ます。くじの 75 対 25 に近く、運に左右されません。</p>`,
    cam: { target: [ST.share + 0.4, 2.0, 0], az: -3, el: 10, dist: 46 }, lit: 'p_tickets', look: {}, scene: 'sc_share',
    fig: "くじ引き",
  },
];

const at = (s, k) => M.T(s, k);
const now = (s, k, end) => M.sweep(at(s, k), M.RUN[k], end).now.toFixed(0);
export const PLATES = {
  p_fifo0: { text: "FIFO は、到着順にジョブを動かす。長いジョブが先だと、短いジョブが待たされる。", facts: s => [['time', `${now(s, 'k_metrics', 120)} ms`], ["平均ターンアラウンド", `${f1(M.FIFO_T)} ms`]] },
  p_metric0: { text: "ターンアラウンド：終了 − 到着。応答：最初に動いた時刻 − 到着。", facts: () => M.CONVOY.map(j => [j.name, `${M.FIFO.done[j.name] - j.arrive} ms`]) },
  p_fifo1: { text: "コンボイでの FIFO：B と C が A の後ろで待つ。", facts: () => [["平均ターンアラウンド", `${f1(M.FIFO_T)} ms`]] },
  p_sjf1: { text: "SJF は、到着済みの最も短いジョブから動かす：B、C、そして A。", facts: () => [["平均ターンアラウンド", `${f1(M.SJF_T)} ms`]] },
  p_sjf2: { text: "SJF はプリエンプトしない：すでに動いている A が、B と C のほうが短いのに先に終わる。", facts: () => [["平均ターンアラウンド", `${f1(M.SJF_LATE_T)} ms`]] },
  p_stcf: { text: "STCF は到着のたびに決め直し、より短いジョブのために A をプリエンプトする。", facts: () => [["平均ターンアラウンド", `${f1(M.STCF_T)} ms`], ["A がプリエンプトされる時刻", `${M.LATE[1].arrive} ms`]] },
  p_arrive: { text: "A が動いている間に B と C が到着する。", facts: () => [['arrival', `${M.LATE[1].arrive} ms`]] },
  p_sjf3: { text: "同じ長さのジョブでの SJF：それぞれが順に最後まで動く。", facts: () => [["平均応答", `${f1(M.SJF_EQ_R)} ms`], ["平均ターンアラウンド", `${f1(M.SJF_EQ_T)} ms`]] },
  p_rr: { text: `${M.RR_Q} ms のスライスのラウンドロビン：どのジョブもすぐに始まり、どのジョブも終わりが遅い。`, facts: () => [["平均応答", `${f1(M.RR_R)} ms`], ["平均ターンアラウンド", `${f1(M.RR_T)} ms`]] },
  p_queues: { text: "優先度のレベル：上位が先に動き、下位ほどスライスが長い。", facts: () => M.LEVELS.map((l, i) => [`Q${M.LEVELS.length - 1 - i}`, `${l.q} ms`]) },
  p_longjob: { text: "CPU を多く使うジョブは、各レベルで割り当て時間をすべて使い、下へ移る。", facts: s => [['level', `Q${M.LEVELS.length - 1 - M.mlfqAt(at(s, 'k_mlfq')).long}`]] },
  p_interactive: { text: "対話的なジョブは、割り当て時間を使い切る前に、入力を待つために CPU を手放すので、最上位に残る。", facts: () => [['level', `Q${M.LEVELS.length - 1}`]] },
  p_boost: { text: "優先度の引き上げ：すべてのジョブが最上位に戻るので、飢餓状態になるものはない。", facts: () => [['period', `${M.BOOST} ms`]] },
  p_tickets: { text: "くじ：各スライスは、無作為に引かれたくじの持ち主に渡る。", facts: () => [['A', M.TICKETS.A], ['B', M.TICKETS.B]] },
  p_tally: { text: "ここまでの抽選。取り分が 75% に近づくのは、長い目で見たときだけ。", facts: s => { const p = M.shareAt(at(s, 'k_share')); return [['draws', p.n], ["A の勝ち数", p.a]]; } },
};
