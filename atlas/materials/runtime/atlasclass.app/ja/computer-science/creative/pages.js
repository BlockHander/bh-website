// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program, value and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const num = v => v === null || v === undefined ? '' : (v < 0 ? '−' : '') + Math.abs(v);
// a listing on the page: the reference sheet's pseudocode, with chosen lines in red or blue
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const list = xs => xs.length < 3 ? xs.join(' and ') : `${xs.slice(0, -1).join(', ')} and ${xs.at(-1)}`;
const T = M.TICKET;
const avgTable = `<table class="data"><tr><th>入力</th><th>ループ後の total</th><th>表示</th></tr>${M.AVG_SETS.map((s, j) => `<tr><td>${s.map(num).join(', ')}</td><td>${num(M.avgTrace(s).at(-1).total)}</td><td>${num(M.AVG_OUT[j])}</td></tr>`).join('')}</table>`;
const testTable = `<table class="data"><tr><th>age（入力）</th><th>期待される値</th><th>実際の値</th><th></th></tr>${M.TEST_ROWS.map(r => `<tr><td>${r.age}</td><td>$${r.want}</td><td>$${r.got}</td><td>${r.ok ? 'pass' : "<b>失敗</b>"}</td></tr>`).join('')}</table>`;
// the hand trace of findMax as written: one row per element
const maxRows = M.MAX_TR[0].filter(s => s.line === M.MAX_DEBUG);
const traceTable = `<table class="data"><tr><th>num</th><th>num &gt; max?</th><th>その後の max</th><th>DISPLAY の表示</th></tr>${maxRows.map((s, j) => `<tr><td>${num(s.num)}</td><td>${M.MAX_IN[j] > (j ? maxRows[j - 1].max : 0) ? 'true' : 'false'}</td><td>${num(s.max)}</td><td>${num(s.out.at(-1))}</td></tr>`).join('')}</table>`;
const [L0, L1, L2] = M.LANE_TR;

export const PAGES = [
  {
    kicker: "第1章", title: "創造的な開発", sub: "協力、設計、デバッグ",
    body: `
      <p class="lede">プログラムは、1 回で書き上がるものではありません。調査し、設計し、大まかに作り、テストし、見直す。これを周を重ねて繰り返し、ユーザーが必要とすることを果たすまで続けます。</p>
      <p>図は、一般的な開発の過程の 1 つを実行します。<b>${list(M.PHASES)}</b>。赤いボールは手元の作業で、どの段階でも、チームを前の段階に戻すことがあります。周を重ねるごとに、プログラム（青）は完成に近づきます。${M.LAPS} 周の後はバージョン ${M.LAPS} です。</p>
      <p>過程は、計画に沿った段階を踏む秩序だった意図的なものにも、アイデアを試して、うまくいったものを残す探索的なものにもなり得ます。過程は数多くありますが、これらの 4 つの段階は、そのほとんどに共通しています。</p>
      <p>この章は AP Computer Science Principles のビッグアイデア 1、<b>創造的な開発</b>で、選択問題の試験の ${M.EXAM.weight} を占めます。扱う内容は、協力して取り組むこと（1.1）、プログラムが何をし、どんな入力と出力をもつか（1.2）、プログラムがどのように設計、作成、文書化されるか（1.3）、エラーがどのように見つかり、直されるか（1.4）です。章の最後のページにある、<b>Create パフォーマンスタスク</b>の作業でもあります。</p>`,
    cam: { target: [ST.loop - 2.2, 0.1, 0], az: -6, el: 6, dist: 33 }, lit: 'artifact', look: {}, scene: 'loop',
    fig: "開発の過程、周ごとに",
  },
  {
    kicker: '1.1', title: "コンピューティングによる革新", sub: "それを良くする視点",
    body: `
      <p class="lede"><b>コンピューティングによる革新</b>は、その機能に不可欠な部分としてプログラムを含みます。</p>
      <p>それは、自動運転車のような<b>物理的なもの</b>にも、画像編集ソフトウェアのような<b>非物理的なコンピューティングソフトウェア</b>にも、電子商取引のような<b>非物理的なコンピューティングの概念</b>にもなり得ます。</p>
      <p>革新は<b>協力</b>によって改良されます。効果的な協力は、それを設計した人々の才能と視点の多様さを反映した革新を生み、<b>多様な視点はバイアスを避ける助けになります</b>。メンバー全員が同じ経験を共有しているチームは、その経験に向けて作る傾向があります。</p>
      <p>図は、アプリが扱わなければならない場合を挙げる、仮定のチームです。${M.PEOPLE[0].name} 1 人では、${M.CASES} のうち ${M.ALONE} しか思いつきません。開発者 3 人が合わせると ${M.TEAM} を思いつきます。残りは<b>ユーザーに意見を聞く</b>ことで得られます。${M.CASES} のうち ${M.ALL} です。</p>
      <p>だから、ユーザーとの相談やコミュニケーションが重要です。見込みユーザーから集めた情報は、開発者がプログラムの目的をさまざまな視点から理解し、それらを十分に取り込んだプログラムを作る助けになります。</p>`,
    cam: { target: [ST.persp - 0.4, -0.3, 0], az: -8, el: 6, dist: 32 }, lit: 'cases', look: {}, scene: 'persp',
    fig: "視点を足し合わせる",
  },
  {
    kicker: '1.1', title: "協力して取り組む", sub: "ペアプログラミング、オンラインツール、対人スキル",
    body: `
      <p class="lede">グループは、協力の一般的なモデルを使って革新を開発します。その 1 つが<b>ペアプログラミング</b>です。</p>
      <p>2 人のプログラマが 1 台のコンピュータを共有します。<b>ドライバー</b>（赤）がコードを入力し、<b>ナビゲーター</b>（青）は書かれた各行を確認し、間違いに気づき、先のことを考えます。図の途中で 2 人は交代します。役割はキーボードについていき、人についていくのではありません。2 人が書いているプログラムは、次のページのものです。</p>
      <p><b>オンラインツール</b>は、同じ部屋にいるかどうかにかかわらず、プログラマがアイデアや文書を共有し、それらにフィードバックを与えられるようにして、協力を支えます。</p>
      <p>効果的なチームは、次のものを含む<b>対人スキル</b>を実践しています（これらに限りません）。</p>
      <ul><li><b>コミュニケーション</b>: 自分が何をしているか、なぜかをはっきり伝え、耳を傾けること。</li>
      <li><b>合意形成</b>: チーム全体が支持できる決定に至ること。</li>
      <li><b>対立の解消</b>: チームを損なわずに、作業をめぐる意見の相違を解決すること。</li>
      <li><b>交渉</b>: 合意に達するために、メンバーそれぞれの望みを調整すること。</li></ul>`,
    cam: { target: [ST.pair, 0.0, 0], az: -10, el: 8, dist: 30 }, lit: 'pair', look: {}, scene: 'pair',
    fig: "ドライバーとナビゲーター",
  },
  {
    kicker: '1.2', title: "プログラムとコードセグメント", sub: "プログラムは何をするか、どのようにするか",
    body: `
      <p class="lede"><b>プログラム</b>は、コンピュータが実行したときに特定の課題を行う、プログラム文の集まりです。プログラムは、しばしば<b>ソフトウェア</b>と呼ばれます。</p>
      ${pre(M.AVG)}
      <p><b>コードセグメント</b>は、プログラムの一部である、プログラム文の集まりです。ここでは、${M.AVG_SEG[0] + 1} 行目から ${M.AVG_SEG[1] + 1} 行目までのループです（図の青）。</p>
      <p>プログラムは、何をするかで<b>大まかに</b>説明できます。「ユーザーが入力した 3 つの数の平均を表示する」のように。あるいは、何をし、その文がどのようにそれを行うかで<b>詳しく</b>説明できます。「<code>total</code> を 0 にする。3 回、数を読み込んで <code>n</code> に入れ、<code>total</code> に加える。そのあと <code>total / 3</code> を表示する」のように。</p>
      <p>プログラムは、<b>さまざまな入力</b>や状況に対して動作する必要があります。図は、これを 2 回実行します。</p>
      ${avgTable}
      <p>その<b>振る舞い</b>は、実行中にどのように機能するかで、多くの場合、ユーザーがどう対話するかで説明されます。ユーザーが 3 つの数を入力すると、1 つの数が表示されます。</p>
      <p>どの革新にも<b>目的</b>があります。問題を解決すること、あるいは創造的な表現で関心を追求することです。目的を理解している開発者は、プログラムをより良く開発できます。</p>`,
    cam: { target: [ST.prog - 0.6, 0.1, 0], az: -6, el: 5, dist: 33 }, lit: 'segment', look: {}, scene: 'prog',
    fig: "プログラムを、2 組の入力で実行する",
  },
  {
    kicker: '1.2', title: "入力と出力", sub: "データが入り、データが出る、さまざまな形で",
    body: `
      <p class="lede"><b>プログラムの入力</b>は、プログラムが処理するためにコンピュータに送られるデータです。<b>プログラムの出力</b>は、プログラムからデバイスに送られるあらゆるデータです。</p>
      <p>どちらもさまざまな形をとります。<b>触覚</b>（タッチ、振動）、<b>音声</b>（話された言葉、音）、<b>視覚</b>（カメラの画像、画面）、<b>テキスト</b>です。図は、それぞれの形の入力を 1 つずつ順にプログラムに送り込み、それぞれの形の出力を 1 つずつ外に送り出します。</p>
      <p>入力は<b>ユーザー</b>や<b>他のプログラム</b>から来ます。右下のテキスト出力は別のプログラムに送られ、そのプログラムにとっては入力です。</p>
      <p>入力は、たいていプログラムの出力に影響します。そして出力は、たいていプログラムの入力<b>または以前の状態</b>、つまり保存された値にもとづきます。このプログラムは、受け取った入力の count（青）を保持しているので、画面への同じタッチでも、2 回目には異なる出力になり得ます。</p>
      <p>前のページの平均を求めるプログラムでは、<code>INPUT()</code> の 3 回の呼び出しが入力で、<code>DISPLAY</code> が出力を画面に送りました。</p>`,
    cam: { target: [ST.io, 0, 0], az: -6, el: 5, dist: 36 }, lit: 'data', look: {}, scene: 'io',
    fig: "入力が入り、出力が出る",
  },
  {
    kicker: '1.2', title: "出来事", sub: "起動されたときに実行される文",
    body: `
      <p class="lede"><b>イベント</b>は動作と結びつけられ、プログラムに入力データを与えます。</p>
      <p>イベントは、キーが押されたとき、マウスがクリックされたとき、プログラムが開始されたとき、あるいは実行の流れに影響するその他の定義された動作が起きたときに生成されます。</p>
      <p><b>イベント駆動プログラミング</b>では、プログラム文は、順次の制御の流れではなく、起動されたときに実行されます。上から 1 行ずつ実行されるものはありません。各イベントがそれを処理する手続きを実行し、プログラムは次のイベントを待ちます。</p>
      ${pre(M.EV_LINES)}
      <p>試験の参考資料にはイベントの構文がないので、ここでは各ハンドラーを手続きとし、仮定の環境が、そのイベントが起きたときにそれを呼び出すものとします。図では、プログラムが開始され、ボタンが 3 回クリックされ、キーが押され、ボタンがもう 1 回クリックされます。表示される値は ${M.EV_TRACE.at(-1).out.join(', ')} です。</p>
      <p><code>count</code> はプログラム全体に属するので、各クリックの出力は、それ以前のイベントに左右されます。</p>`,
    cam: { target: [ST.events - 0.2, 0.3, 0], az: -6, el: 5, dist: 34 }, lit: 'event', look: {}, scene: 'events',
    fig: "イベントとそのハンドラー",
  },
  {
    kicker: '1.3', title: "開発の過程", sub: "反復的と漸進的",
    body: `
      <p class="lede">開発の過程は、秩序だった意図的なものにも、探索的な性質のものにもなり得ます。過程は数多くあり、ほとんどが<b>調査と振り返り</b>、<b>設計</b>、<b>試作</b>、<b>テスト</b>の段階を使います。</p>
      <p><b>反復的な</b>過程は、過程全体を通して、フィードバック、テスト、振り返りにもとづく改良と修正を必要とします。そのために前の段階に戻ることがあります。下の行では、プログラム全体が最初の反復から、大まかな形で存在します。フィードバック（赤）が入るたびに戻され、どの部分も完成に近づいていきます。</p>
      <p><b>漸進的な</b>過程は、問題をより小さな部分に分け、各部分が動作することを確かめてから全体に加えます。上の行では、部分が 1 つずつ作られてテストされ、テストに通ったときにだけ全体に加わります。</p>
      <p>この 2 つは対立するものではありません。ほとんどのチームは両方を行います。部分ごとに作り、フィードバックが届くたびに、各部分と全体を見直します。</p>`,
    cam: { target: [ST.process - 0.2, 0, 0], az: -6, el: 5, dist: 34 }, lit: 'incremental', look: {}, scene: 'process',
    fig: "漸進的と反復的",
  },
  {
    kicker: '1.3', title: "調査と設計", sub: "要件、仕様、ストーリーボード、モジュール",
    body: `
      <p class="lede">プログラムの設計は、その<b>要件</b>を決めるための<b>調査</b>から始まります。</p>
      <p>調査では、プログラムの制約と、それを使う人々の関心や興味を明らかにします。それは ${list(M.INVESTIGATE.map(s => `<b>${s}</b>`))} によって行えます。</p>
      <p><b>プログラムの要件</b>は、プログラムがどう機能するかを説明するもので、提供しなければならないユーザーとの対話の説明を含むことがあります。プログラムの<b>仕様</b>は、その要件を定めます。図書館の自習室を予約する仮定のアプリの場合は、次のとおりです。${M.REQS.map((r, j) => `(${j + 1}) ${r.toLowerCase().replace(/\.$/, '')}`).join('; ')}。</p>
      <p><b>設計の段階</b>では、仕様をどう達成するかを概説します。次のものを含むことがあります。</p>
      <ul>${M.DESIGN.map(d => `<li>${d}</li>`).join('')}</ul>
      <p>図は、そのうちの 2 つを描きます。インターフェースの<b>ストーリーボード</b>は、手順ごとに画面が 1 つあり、ユーザーのタップで画面から画面へ進みます。そして要件ごとに 1 つの<b>モジュール</b>に整理されたプログラムです。</p>`,
    cam: { target: [ST.design - 1.1, 0.4, 0], az: -6, el: 5, dist: 36 }, lit: 'storyboard', look: {}, scene: 'design',
    fig: "調査から設計へ",
  },
  {
    kicker: '1.3', title: "ドキュメント", sub: "他の人のコードの出典を明記する",
    body: `
      <p class="lede"><b>プログラムのドキュメント</b>は、コードセグメント、イベント、手続き、プログラムの機能と、それがどう開発されたかについての書かれた説明です。</p>
      <p><b>コメント</b>は、人が読むためにプログラムに書き込まれるドキュメントの一種で、プログラムの動き方には影響しません。コメントに対応していないプログラミング環境もあり、試験の参考資料にもコメントはないので、図では、各手続きのドキュメントをそのそばに置いています。</p>
      ${pre(M.DOC_LINES, { b: [M.DOC_ACK[0], M.DOC_ACK[0] + 1, M.DOC_ACK[0] + 2, M.DOC_ACK[0] + 3] })}
      <p><code>average([${M.DOC_EX.join(', ')}])</code> は ${M.average(M.DOC_EX)} を返します。ドキュメントは<b>開発の全期間を通して</b>書かれます。<code>average</code> のカードは、そのコードとともに育ちます。ドキュメントは、1 人でもチームでも、正しいプログラムを開発し保守する助けになります。次の読み手（あとで見る書き手自身であることも多い）が、各部分が何のためかをわかるからです。</p>
      <p>共同で、あるいは別の出所から開発されたコードセグメントは、<b>出典を明記する</b>ことが重要です。出典の明記はプログラムのドキュメントの中に置いてよく、<b>出所または元の作者の名前</b>を含めるべきです。図では、<code>isEven</code>（青）は別の出所から来ており、そのカードがそれを示しています。</p>`,
    cam: { target: [ST.docs - 0.6, 0.6, 0], az: -6, el: 5, dist: 34 }, lit: 'docs', look: {}, scene: 'docs',
    fig: "ドキュメントと出典の明記",
  },
  {
    kicker: '1.4', title: "構文エラー、実行時エラー、論理エラー", sub: "それぞれがいつ現れるか",
    body: `
      <p class="lede">3 つのプログラムがあり、どれも <code>[${M.SCORES.join(', ')}]</code> のすべての得点を表示するはずですが、それぞれ誤りが 1 つあります。</p>
      <p><b>構文エラー</b>は、プログラミング言語の規則に従っていないプログラムの誤りです。1 つ目のプログラムでは、${M.LANES[0].bad + 1} 行目に閉じかっこがありません。プログラムはまったく実行されません。どの行も実行されず、何も表示されません。</p>
      <p><b>実行時エラー</b>は、プログラムの実行中に起こる誤りです。実行時エラーはプログラミング言語ごとに定義されます。2 つ目のプログラムは、表示する前に <code>i</code> に 1 を足すので ${L1.out.join(' and ')} を表示し、次に <code>scores[${M.SCORES.length + 1}]</code> を要求します。リファレンスシートでは、1 より小さい、またはリストの長さより大きいインデックスはエラーとなり、プログラムは終了します。</p>
      <p><b>論理エラー</b>は、アルゴリズムやプログラムが正しくない動作や予期しない動作をする原因となる誤りです。3 つ目のプログラムは、繰り返しが 1 回足りません。止めるものは何もなく、最後まで実行されますが、${M.SCORES.length} 個の得点のうち ${L2.out.length} 個しか表示されません。出力を期待される出力と比べて初めて、誤りに気づきます。</p>
      ${pre(M.LANES[2].lines, { r: [M.LANES[2].bad] })}
      <p>修正すると、3 行目は <code>REPEAT LENGTH(scores) TIMES</code> になります。</p>`,
    cam: { target: [ST.errors - 0.3, 0.2, 0], az: -4, el: 4, dist: 40 }, lit: 'runtime', look: {}, scene: 'errors',
    fig: "エラーの種類",
  },
  {
    kicker: '1.4', title: "オーバーフローエラー", sub: "範囲外の数",
    body: `
      <p class="lede"><b>オーバーフローエラー</b>は、コンピュータが、定義された値の範囲外の数を扱おうとしたときに起こります。</p>
      <p>多くのプログラミング言語は、整数を決まったビット数で保存するので、値の範囲が限られます。整数を ${M.BITS} ビットで保存する仮定の言語を考えます。保持できる最大の数は ${M.bits(M.BIG)} で、これは ${M.BIG} です。</p>
      <p>図は ${M.OV_FROM} から数え上げます。1 ステップごとに、変わるビットが反転します。${M.BIG} で 1 を加えるには 5 ビット目が必要になります（${M.BIG + 1} は ${(M.BIG + 1).toString(2)} です）が、記憶には ${M.BITS} ビットしかありません。これがオーバーフローです。次に何が起こるかは言語によります。エラーで止まるものもあれば、収まるビットだけを残して誤った値（ここでは 0）で続けるものもあります。</p>
      <p>実際の言語はもっと多くのビットを使うので、限界ははるかに大きくなりますが、それでも限界です。試験の参考資料の言語は違います。そこでは、整数の大きさはコンピュータのメモリだけで制限されます。</p>`,
    cam: { target: [ST.overflow - 1.0, 0.2, 0], az: -10, el: 8, dist: 24 }, lit: 'overflow', look: {}, scene: 'overflow',
    fig: "4 ビットの記憶があふれる",
  },
  {
    kicker: '1.4', title: "テスト", sub: "定義された入力、期待される出力",
    body: `
      <p class="lede"><b>テスト</b>では、あらかじめ決めた入力を使って、アルゴリズムやプログラムが期待どおりの結果を出すことを確かめます。プログラマはその結果をもとにプログラムを修正します。</p>
      <p>架空の映画館の<b>要件</b>：${T.child}歳未満、または${T.senior}歳以上のチケットは$${T.low}で、それ以外の人は$${T.full}です。どの入力を試し、それぞれ何を期待すればよいかは、この要件からわかります。</p>
      ${pre(M.PRICE_LINES, { r: [M.PRICE_BAD] })}
      <p>よいテスト入力は、<b>期待される結果の違い</b>を示し、入力データの<b>両端（最小値と最大値）かそのすぐ外側</b>にあります。間違いはそこに集まりやすいからです。ここでは、一方の境界の両側の${T.child - 1}と${T.child}、もう一方の境界の両側の${T.senior - 1}と${T.senior}、そして最小の年齢0です。</p>
      ${testTable}
      <p>${M.FAILS.join(', ')}でのテストは失敗します。コードは <code>age ≥ ${T.senior - 1}</code> となっていますが、要件が意味するのは <code>age ≥ ${T.senior}</code> で、論理エラーです。40のような典型的な年齢でテストしても、これは見つかりません。</p>`,
    cam: { target: [ST.testing - 0.6, 0.3, 0], az: -5, el: 5, dist: 34 }, lit: 'tests', look: {}, scene: 'testing',
    fig: "price(age) のテストケース",
  },
  {
    kicker: '1.4', title: "エラーを見つけて直す", sub: "トレース、可視化、デバッグ、表示",
    body: `
      <p class="lede">エラーを見つけて直す効果的な方法は、<b>テストケース</b>、<b>手作業のトレース</b>、<b>可視化</b>、<b>デバッガ</b>、<b>出力文の追加</b>です。</p>
      <p><code>findMax</code> はリストの最大の数を返すはずです。<code>[${M.MAX_IN.join(', ')}]</code> でテストすると、${num(M.MAX_WANT)}ではなく${num(M.MAX_RET[0])}を返します。理由を調べるため、プログラマはループの中に <code>DISPLAY(max)</code>（青）を追加します。これが出力文の追加です。</p>
      ${pre(M.MAX_LINES, { r: [M.MAX_BAD], b: [M.MAX_DEBUG] })}
      <p>要素ごとに1行ずつ、<b>手作業でトレース</b>します。</p>
      ${traceTable}
      <p><code>max</code> は変わりません。0より大きい要素がないからです。<b>デバッガ</b>は、プログラムを一時停止して変数を表示することで、同じことを示します（図のセルは、プログラムの状態の<b>可視化</b>です）。エラーは${M.MAX_BAD + 1}行目にあります。<code>max</code> は0から始まっていて、すべてが負の数のリストのどの要素よりも大きいのです。</p>
      <p>修正は <code>${esc(M.MAX_FIX.trim())}</code> です。リストの要素から始めます。もう一度実行すると、追加した出力は${M.MAX_TR[1].at(-1).out.map(num).join(', ')}を示し、${num(M.MAX_RET[1])}を返します。そのあと、追加した <code>DISPLAY</code> を取り除きます。</p>`,
    cam: { target: [ST.debug - 1.4, 0.4, 0], az: -5, el: 5, dist: 35 }, lit: 'maxout', look: {}, scene: 'debug',
    fig: "findMax のデバッグ",
  },
  {
    kicker: '1.1–1.4', title: "Create パフォーマンスタスク", sub: "自分のプログラムと、それに関する質問",
    body: `
      <p class="lede"><b>Create パフォーマンスタスク</b>は、この章で学んだことを実際に使う課題です。1.1〜1.4の開発プロセス、ドキュメント、テストを用いて、自分で選んだプログラムを作ります。</p>
      <p><b>AP Digital Portfolio</b> に3つのものを提出します。<b>プログラムのコード</b>、実行中の<b>動画</b>、そして<b>個人プロジェクト参考資料（PPR）</b>です。そのために、授業時間が少なくとも${M.EXAM.ptHours}時間与えられます。プログラムには、リストや手続きなど、決められた要素を入れなければなりません。</p>
      <p>試験当日には<b>記述式の解答</b>があります。${M.EXAM.wrMin}分間で、自分のPPRにあるコードについての${M.EXAM.wrQs}問に答えます。解答中、PPRを見ることができます。</p>
      <ul>${M.WR.map(w => `<li>${w.replace(/^(WR [^:]+):/, '<b>$1</b>:')}</li>`).join('')}</ul>
      <p>タスクと記述式の解答を合わせてAPスコアの${M.EXAM.ptShare}になります。選択問題の試験（${M.EXAM.mcqMin}分で${M.EXAM.mcq}問）が残りの${M.EXAM.mcqShare}です。</p>
      <p>そのため、この章の問いは、自分のプログラムについてのものとして再び出てきます。目的と機能は何か、入力と出力は何か、何をどの入力でテストしたか、どんなエラーを見つけて直したか、といった問いです。</p>`,
    cam: { target: [ST.create - 0.2, 0.2, 0], az: -6, el: 5, dist: 34 }, lit: 'written', look: {}, scene: 'create',
    fig: "提出して、答える",
  },
];

const lp = s => M.loopAt(M.U(s, 'loop'));
const pg = s => M.progAt(M.U(s, 'prog'));
const ev = s => M.eventsAt(M.U(s, 'events'));
const ov = s => M.overflowAt(M.U(s, 'overflow'));
const dbg = s => M.debugAt(M.U(s, 'debug'));
export const PLATES = {
  phases: { text: `よくある開発プロセスの一つ：${list(M.PHASES)}。どの段階からでも、前の段階に戻れます。`, facts: s => [["現在の段階", lp(s).fade > 0.5 ? '—' : M.PHASES[lp(s).phase]], ['lap', `${lp(s).lap + 1} of ${M.LAPS}`]] },
  work: { text: "作業中のものが、段階から段階へ進みます。テストと振り返りのフィードバックで、もう一周します。", facts: s => [['phase', M.PHASES[lp(s).phase]]] },
  artifact: { text: "プログラムは、周回ごとに完成に近づきます。まず大まかな試作品を作り、テストと振り返りでわかったことで改良します。", facts: s => [["作ったバージョン", `${Math.floor(lp(s).built + 0.001)} of ${M.LAPS}`]] },
  cases: { text: `架空のアプリが扱うべき${M.CASES}個のニーズと状況（誰かが思いつくと青になります）。`, facts: () => [["開発者1人", `${M.ALONE} of ${M.CASES}`], ["開発者3人", `${M.TEAM} of ${M.CASES}`], ["利用者の意見を聞く", `${M.ALL} of ${M.CASES}`]] },
  team: { text: "経験の異なる3人の開発者と、意見を聞いた利用者。それぞれが、ほかの人が見落としたケースを加えます。多様な視点は、バイアスを避けるのに役立ちます。", facts: () => M.PEOPLE.map(p => [p.name, `${p.sees.length} cases`]) },
  desk: { text: "コンピュータ1台、キーボード1つを、2人で共有します。", facts: s => [["書いた行数", `${M.pairAt(M.U(s, 'pair')).lines} of ${M.PAIR_LINES.length}`]] },
  pair: { text: "ペアプログラミング：ドライバが書き、ナビゲータが1行ずつ確認して先を考えます。2人は定期的に役割を交代します。", facts: s => [["今のドライバ", M.pairAt(M.U(s, 'pair')).swap < 0.5 ? 'A' : 'B']] },
  program: { text: "プログラム：実行すると特定の作業を行う文の集まり。このプログラムは、ユーザーが入力した3つの数の平均を表示します。", facts: () => [['statements', `${M.AVG.length} lines`]] },
  segment: { text: "コードセグメント：プログラムの一部である文の集まり。これは、3つの入力を読み取り、合計を保持していくループです。", facts: () => [['lines', `${M.AVG_SEG[0] + 1}–${M.AVG_SEG[1] + 1}`]] },
  vars: { text: "プログラムの実行中の変数。total は合計、n は読み取ったばかりの入力です。", facts: s => { const g = pg(s), t = g.k >= 0 ? g.tr[g.k] : null; return [['total', t ? num(t.total) : '—'], ['n', t && t.n !== null ? num(t.n) : '—']]; } },
  avgio: { text: "入力はユーザーが入力し、INPUT() が読み取ります。出力は画面に表示されます。", facts: s => { const g = pg(s); return [['inputs', M.AVG_SETS[g.run].map(num).join(', ')], ['output', num(M.AVG_OUT[g.run])]]; } },
  ioprog: { text: "入力を受け取り、出力を送るプログラム。受け取った入力の数を数えているので、出力は入力だけでなく、保存された状態にも左右されます。", facts: s => [['count', `${M.ioAt(M.U(s, 'io')).count}`]] },
  inputs: { text: "入力の形式：触覚、音声、視覚、テキスト。入力は、ユーザーからも、ほかのプログラムからも来ます。", facts: () => M.INS.map(([f, d]) => [f, d]) },
  outputs: { text: "出力：プログラムからデバイスへ送られるデータ。形式は入力と同じです。", facts: () => M.OUTS.map(([f, d]) => [f, d]) },
  data: { text: "データの流れ：入力は処理のためにプログラムへ、出力はプログラムからデバイスへ。", facts: s => { const k = M.ioAt(M.U(s, 'io')).k; return [['input', `${M.INS[k][0]}: ${M.INS[k][1]}`], ['output', `${M.OUTS[k][0]}: ${M.OUTS[k][1]}`]]; } },
  handlers: { text: "3つの手続き。それぞれ、上から順にではなく、そのイベントが起きたときに実行されます。これがイベント駆動プログラミングです。", facts: () => Object.entries(M.HANDLERS).map(([e, h]) => [M.EV_NAME[e], M.EV_LINES[h.at].replace('PROCEDURE ', '')]) },
  sources: { text: "イベントを生む動作：プログラムの開始、マウスのクリック、キーの押下。", facts: () => [["ループ内のイベント", `${M.EVENTS.length}`]] },
  event: { text: "イベント：動作に結びついていて、プログラムに入力を与え、ハンドラを起動します。", facts: s => { const e = ev(s); return [['event', e.k >= 0 ? `${e.k + 1}: ${M.EV_NAME[e.e]}` : '—']]; } },
  evstate: { text: "すべてのハンドラが共有する count と、ここまでに表示された値。", facts: s => { const e = ev(s), c = e.cnt >= 0 ? M.EV_TRACE[e.cnt] : null, t = e.set >= 0 ? M.EV_TRACE[e.set] : null; return [['count', c ? num(c.count) : '—'], ['displayed', t ? t.out.map(num).join(' ') : '—']]; } },
  incremental: { text: "漸進的：問題を小さな部分に分け、それぞれを動くようにしてテストしてから、全体に加えます。", facts: s => { const p = M.processAt(M.U(s, 'process')); return [['piece', p.k >= 0 ? M.MODULES[p.k] : '—']]; } },
  iterative: { text: "反復的：プログラム全体を、フィードバック、テスト、振り返りのたびに改良し、修正します。", facts: s => { const p = M.processAt(M.U(s, 'process')); return [['pass', p.k >= 0 ? `${p.k + 1} / 4` : '—']]; } },
  feedback: { text: "フィードバック：テスト、利用者、振り返りでわかったこと。作業を前の段階に戻します。", facts: () => [] },
  investigate: { text: "調査：要件、制約、そしてプログラムを使う人々の関心や懸念を見つけること。", facts: () => M.INVESTIGATE.map((m, j) => [`${j + 1}`, m]) },
  spec: { text: "仕様：要件を定めるもの。要件は、プログラムがどのように機能しなければならないか、どんなやり取りを提供しなければならないかを述べます。", facts: () => M.REQS.map((r, j) => [`R${j + 1}`, r]) },
  storyboard: { text: "ストーリーボード：ユーザーインターフェースを、ユーザーが出会う順に、画面ごとに描いたもの。", facts: () => M.SCREENS.map((n, j) => [`screen ${j + 1}`, n]) },
  modules: { text: "モジュールに分けたプログラム：要件ごとに1つずつある、機能の構成要素。", facts: () => M.MODS.map((n, j) => [`R${j + 1}`, n]) },
  doccode: { text: "2つの手続き。1つ目はチームが書いたもの、2つ目（青）はほかの出典から手を加えたものです。", facts: () => [['lines', `${M.DOC_LINES.length}`]] },
  docs: { text: "ドキュメント：各手続きが何をするか、どう作られたかを、コードを書きながら記したもの。", facts: () => M.DOCS.map((d, j) => [j ? 'isEven' : 'average', d.split(': ')[1]]) },
  source: { text: "ほかの出典のコード。使ってもかまいませんが、出典または原作者を明記することが必要です。", facts: () => [["明記する場所：", "ドキュメント"]] },
  syntax: { text: "構文エラー：言語の規則に違反しています（かっこが足りないなど）。プログラムはまったく実行されません。", facts: () => [['displays', 'nothing']] },
  runtime: { text: "実行時エラー：プログラムの実行中に起こります。ここでは、リストの末尾を越えるインデックスのせいでプログラムが止まります。", facts: () => [["止まるまでに表示されたもの", L1.out.join(' ')]] },
  expect: { text: "3つのプログラムすべてが表示するはずだったもの：すべての得点を順に。", facts: () => [['scores', M.SCORES.join(', ')]] },
  logic: { text: "論理エラー：プログラムは最後まで実行されますが、正しく動きません。期待される出力と比べて初めてわかります。", facts: () => [['displays', L2.out.join(' ')], ['expected', M.SCORES.join(' ')]] },
  register: { text: `${M.BITS}ビットの記憶領域は、0から${M.BIG}までの整数を保持できます。青いタイルは1です。`, facts: s => { const o = ov(s); return [['value', o.over ? `${M.BIG + 1}（収まらない）` : `${o.v}`], ['bits', o.over ? (M.BIG + 1).toString(2) : M.bits(o.v)]]; } },
  overflow: { text: `${M.BIG} + 1 = ${M.BIG + 1}。これには${M.BITS + 1}ビット必要で、記憶領域が保持できる範囲の外です。`, facts: () => [['largest', `${M.BIG} = ${M.bits(M.BIG)}`], ['next', `${M.BIG + 1} = ${(M.BIG + 1).toString(2)}`]] },
  pricecode: { text: "テスト対象の手続き。3行目に、高齢者の境界での論理エラーがあります。", facts: () => [['written', M.PRICE_LINES[M.PRICE_BAD].trim()], ["正しくは", M.PRICE_FIX.trim()]] },
  tests: { text: "テストケース：決めた入力と、要件が期待する出力。青は合格、赤は不合格です。", facts: () => [['tests', `${M.TESTS.length}`], ['failing', M.FAILS.join(', ')]] },
  maxcode: { text: "findMax に、max の変化を見るための DISPLAY（青）を追加したもの。2回目の実行では、3行目が修正されています。", facts: s => [["3行目", (dbg(s).run ? M.MAX_FIX : M.MAX_LINES[M.MAX_BAD]).trim()]] },
  numlist: { text: "テスト入力。注目している要素は赤です。", facts: () => [['numList', `[${M.MAX_IN.map(num).join(', ')}]`], ['largest', num(M.MAX_WANT)]] },
  maxvars: { text: "手続きの実行中の num と max。デバッガがプログラムを一時停止したときに表示するものです。", facts: s => { const d = dbg(s), t = d.k >= 0 ? d.tr[d.k] : null; return [['num', t && t.num !== null ? num(t.num) : '—'], ['max', t ? num(t.max) : '—']]; } },
  maxout: { text: "要素ごとに、追加した DISPLAY(max) が示すもの：エラーが見えるようになります。", facts: () => [["書かれたとおり", M.MAX_TR[0].at(-1).out.map(num).join(' ')], ['fixed', M.MAX_TR[1].at(-1).out.map(num).join(' ')]] },
  submit: { text: "Create パフォーマンスタスク：プログラムのコード、実行中の動画、そして個人プロジェクト参考資料。", facts: () => [["授業時間", `少なくとも${M.EXAM.ptHours}時間`]] },
  portfolio: { text: "AP Digital Portfolio。タスクはここに提出します。", facts: () => [["タスク + 記述式の解答", `スコアの${M.EXAM.ptShare}`]] },
  written: { text: "コース終了時の記述式の解答：自分のPPRにあるコードについての質問。解答中、PPRを見ることができます。", facts: () => [['time', `${M.EXAM.wrMin} minutes`], ['questions', `${M.EXAM.wrQs}`]] },
};
