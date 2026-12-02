// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every fact and date comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WORK;
const wave = { text: "波：版画の構図を単純にした紙の模型。", facts: () => [['color', "プルシアンブルー"], ['shape', "うねる波がしらと、つめのような泡"]] };
const boats = { text: `${M.BOATS} そうの細長い舟が、波の中をけんめいにこがれている。`, facts: () => [['boats', `${M.BOATS}`]] };
const fuji = { text: "富士山：シリーズ全体の主題であり、絵の中でいちばん小さなもの。", facts: () => [["絵の中での大きさ", 'small'], ['place', "中央、うねりの下"]] };

export const PAGES = [
  {
    kicker: "第4章", title: "文化と時代をこえた美術", sub: "どんな美術作品でも、見て、語って、評価する方法",
    body: `
      <p class="lede">どの文化、どの時代の人びとも、美術をつくってきました。作品をよく見て、見たことを言葉にすることは、学んで身につけられるスキルです。</p>
      <p>美術批評家は、よく4つの段階で進めます。順番はいつも同じです。</p>
      ${tbl(['step', "問い", "やること"], M.STEPS.map(([k, q, d], i) => [`${i + 1}. ${k}`, q, d]))}
      <p>順番が大事です。先に判断して（「好きじゃない」）しまうと、見るのをやめてしまいます。先に描写と分析をすれば、証拠が手に入るので、判断は気持ちだけのものではなくなります。</p>
      <p>この章では、日本の有名な版画1点で4つの段階をすべてたどり、そのあと、ほかの場所や時代の美術とならべて見ます。</p>
    `,
    cam: cam('steps', 46, { dy: 4, el: 8 }), lit: 'step_describe', look: {}, scene: 'steps',
    fig: "4つの段階",
  },
  {
    kicker: '4.1', title: "記述する", sub: "そこにあるもの、それだけ",
    body: `
      <p class="lede">作品：<b>${W.title}</b>、よく<b>${W.nick}</b>とよばれる、${W.artist}、${W.date}。</p>
      <p><b>描写</b>するには、だれにでも見えるものだけを書き出します。まだ意見は入れません。</p>
      ${tbl(["見えるもの", 'details'], M.SEE)}
      <p>大きさに注目しましょう。約 ${W.cm[0]} × ${W.cm[1]} cm で、ノートの紙1枚より大きいです。美術館にひとつだけかざるためではなく、何度も刷って安く売るためにつくられました。</p>
      <p>この図は、版画そのものではなく、その構図を単純にした紙の模型です。</p>
    `,
    cam: cam('wave', 40, { dy: 3, el: 6 }), lit: 'wave1', look: {}, scene: 'wave',
    fig: "紙の模型としての大波",
  },
  {
    kicker: '4.2', title: "分析する", sub: "要素と原則がどう使われているか",
    body: `
      <p class="lede"><b>分析</b>するには、第1章の言葉を使って、作品がどう組み立てられているかを説明します。</p>
      <ul class="rules"><li><b>動き：</b>目は波をのぼり、つめのようなうねりをめぐって、富士へ落ちる。</li><li><b>スケールとコントラスト：</b>巨大な波と、小さな舟と小さな山との対比。</li><li><b>強調：</b>富士は小さいが、うねりの下のくぼみにかこまれて、中央近くにある。</li><li><b>くり返し：</b>手前の小さな波の頂点は富士の形をしていて、その反復が2つをむすびつける。</li><li><b>色：</b>青を中心にした限られた配色が、絵をまとめている。</li></ul>
      <p>どの点も、要素か原則の名前をあげ、それがどこにあるかを言っています。だから、ただ好きか嫌いかではなく、分析になるのです。</p>
    `,
    cam: cam('path', 40, { dy: 3, el: 6 }), lit: 'eyepath', look: {}, scene: 'path',
    fig: "目がたどる道すじ",
  },
  {
    kicker: '4.3', title: "解釈する", sub: "意味と、それを説明する背景",
    body: `
      <p class="lede">作品を<b>解釈</b>するには、その作品が何を意味するか、どんな感じがするかを言い、最初の2つの段階で見つけた証拠でそれを支えます。</p>
      <p>1つの解釈：海は巨大で危険、舟の中の人びとは小さく必死で、そのすべての向こうに富士が静かに動かずにある。自然の力と、続いていくもの。</p>
      <p><b>背景</b>、つまりいつ、どこで、なぜつくられたかという事実は、解釈を強めてくれます。ただし<b>関係がある</b>のは、一部の事実だけです。</p>
      ${tbl(['fact', "説明に役立つか。"], M.CONTEXT.map(([t, r]) => [t, r ? 'yes' : 'no']))}
      <p>北斎は、これをつくったとき約 ${M.AGE[0]} 歳で、${W.place}に住んでいました。</p>
    `,
    cam: cam('context', 48, { dy: 3, el: 10 }), lit: 'cards', look: {}, scene: 'context',
    fig: "関係のある背景を分ける",
  },
  {
    kicker: '4.4', title: "判断する", sub: "基準に支えられた判断",
    body: `
      <p class="lede">作品を<b>判断</b>するには、その作品が成功しているかどうかを決め、理由を言います。よい判断は<b>基準</b>、つまり照らし合わせるものさしを使います。</p>
      ${tbl(['criterion', "問い"], [['composition', "各部分はいっしょにはたらいて、目をみちびいているか。"], ['craftsmanship', "技術と注意をはらってつくられているか。"], ['expression', "何かを感じさせたり、考えさせたりするか。"], ['originality', "新しい考えか、新しい見せ方か。"]])}
      <p>棒は、例として、ある鑑賞者の ${M.MAXR} 点満点の評価を示しています。ほかの鑑賞者なら、ちがう重みをつけるかもしれません。判断を強くするのは点数ではなく、どの評価も証拠にもどって示せることです。</p>
      <p>自分の作品も同じように判断できます。芸術家は、そうして作品を直していきます。</p>
    `,
    cam: cam('judge', 36, { dy: 2.6 }), lit: 'ratings', look: {}, scene: 'judge',
    fig: "4つの基準と評価",
  },
  {
    kicker: '4.5', title: "文化と時代をこえて", sub: "美術がつくった人びとについて教えてくれること",
    body: `
      <p class="lede">美術は、人びとがどう暮らし、何を大切にしたかを見せてくれます。同じ4つの段階は、どの場所、どの時代の美術にも使えます。</p>
      ${tbl(['work', 'where', 'when'], M.TIMELINE.map(([, n, p, d]) => [n, p, d]))}
      <p>年表は、古いものから順にならべています。縮尺はそろえていません。ラスコーからピラミッドまでだけでも、12,000年以上のへだたりがあります。</p>
      <p>それぞれの作品は、ちがう必要にこたえています。支配者の墓、女神の神殿、だれでも買える版画。「だれが、だれのためにつくったのか」と問うことも、解釈の一部です。美術は旅もします。${W.nick}のような日本の版画は、1800年代後半にヨーロッパの画家たちに集められ、フィンセント・ファン・ゴッホはそのいくつかを模写しました。</p>
    `,
    cam: cam('time', 70, { dy: 2.6, el: 8 }), lit: 'works', look: {}, scene: 'time',
    fig: "作品の年表",
  },
];

export const PLATES = {
  ...Object.fromEntries(M.STEPS.map(([k, q, d], i) => [`step_${k}`, { text: `ステップ ${i + 1}、${k}：${q}`, facts: () => [['you', d]] }])),
  wave1: wave, wave2: wave, boats1: boats, boats2: boats, fuji1: fuji, fuji2: fuji,
  eyepath: { text: "波の曲線が決める、目がたどる道すじ。", facts: () => [['from', "波の左のすそ"], ['to', "富士山"]] },
  frame: { text: "うねりの下のくぼみは、富士をかこむ額ぶちのようにはたらく。", facts: () => [['frames', "富士山"]] },
  trays: { text: "2つのトレイ：意味の説明に役立つ背景と、役立たない背景。", facts: () => [['relevant', `${M.CONTEXT.filter(x => x[1]).length}`], ["関係ない", `${M.CONTEXT.filter(x => !x[1]).length}`]] },
  cards: { text: "作品についての事実を、1つずつ分ける。", facts: s => { const [t, r] = M.CONTEXT[M.contextAt(s).k]; return [['fact', t], ['relevant', r ? 'yes' : 'no']]; } },
  criteria: { text: `4つの基準、それぞれ ${M.MAXR} 点満点のものさし。`, facts: () => M.CRITERIA.map(([n]) => [n, `${M.MAXR} 点満点`]) },
  ratings: { text: "ある鑑賞者の評価。基準をもった判断の例として。", facts: () => M.CRITERIA.map(([n, v]) => [n, `${v}`]) },
  timeline: { text: "約17,000年前から1889年までの年表。順番どおりだが縮尺はそろえていない。", facts: () => [['works', `${M.TIMELINE.length}`]] },
  works: { text: "6つの文化の6つの作品。", facts: s => { const [, n, p, d] = M.TIMELINE[M.timeAt(s).k]; return [['work', n], ['where', p], ['when', d]]; } },
};
