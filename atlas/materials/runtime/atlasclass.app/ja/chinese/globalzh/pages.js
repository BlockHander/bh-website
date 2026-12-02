// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the article, the notice, the stories, the scripts) is
// written for Atlas, set inside lang="zh-Hans" (its traditional form, from ../hant.js, in lang="zh-Hant") so translation
// leaves it alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the
// CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/ja/js/speech.js';

const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "聞く") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const km = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "第6章", title: "グローバルな文脈", sub: "1つのコミュニティ、その川、そしてより広い世界",
    body: `
      <p class="lede">The last unit asks how the world reaches into Chinese-speaking communities, and what one person can do about it.</p>
      <p>Its essential questions, in the CED’s Chinese: ${zh('全球性现象怎样影响讲中文的社区？')} (How do global phenomena impact Chinese-speaking communities?) ${zh('在了解和回应全球性现象方面，个人有什么作用？')} (What role do individuals play in understanding and responding to them?) ${zh('复杂的问题怎样影响一个社会的文化？')} (How do complex issues affect a society’s culture?)</p>
      <p>The figure draws China’s two great rivers from source to sea. ${M.RIVERS.map(r => `${zh(r.zh, r.py)}、${r.en}は、約${km(r.km)} kmを流れる`).join('; ')}. The Yangtze is the longest river in China, and ${zh('长江')} means simply ‘the long river’; the Yellow River, second, is called ${zh('母亲河', "mu3qin1 he2")}, the mother river, because Chinese civilization grew up along it. Cities, farms, dams and floods along both are the stuff of this unit’s contexts: the natural world, history, policy and planning, transportation, global communication.</p>
      <p>The skills are all of them at once: every interpretive skill and, in writing, the <b>Story Narration</b>, taught in full here.</p>`,
    cam: { target: [ST.rivers + 1, 0, -5], az: 0, el: 64, dist: 56 }, lit: 'yellow', look: {}, scene: 'rivers',
    fig: "長江と黄河",
  },
  {
    kicker: '6.1 · audio and chart', title: "当時と今", sub: "2つの年の図表と、それについてのレポート",
    body: `
      <p class="lede">Identify data points, patterns and trends. A chart with two years asks you to read change, not just size.</p>
      <p>The chart (${M.POWER.place}):</p>
      <table class="data"><tr><th>${zh(M.POWER.title)}</th><th></th><th>${M.POWER.years[0]}</th><th>${M.POWER.years[1]}</th></tr>${M.POWER.rows.map(([z, en, a, b]) => row(zh(z), en, `${a}%`, `${b}%`)).join('')}</table>
      <p>The report (written for Atlas):</p>
      ${say(M.REPORT, "レポートを聞く", 'report')}
      <p>Match the words to the numbers. ${zh('三分之二以上')} (over two thirds) is coal’s ${M.POWER.rows[0][2]}% in ${M.POWER.years[0]}; ${zh('不到一半')} (under half) is its ${M.POWER.rows[0][3]}% now. ${zh('增加得最快')} (grew fastest) points to solar (red), ${M.POWER.rows[3][2]}% to ${M.POWER.rows[3][3]}%, and wind. Then the report adds what no chart can: a family’s lower bills, and an expert’s caution that sun and wind depend on the weather.</p>
      <p>Trend words: ${zh('增加', 'zeng1jia1')}, ${zh('减少', 'jian3shao3')}, ${zh('提高', 'ti2gao1')} (rise), ${zh('下降', 'xia4jiang4')} (fall), ${zh('翻了一番', "fan1 le5 yi4 fan1")} (doubled), ${zh('变化不大', "bian4hua4 bu2 da4")} (little change).</p>`,
    cam: { target: [ST.chart - 1.5, 2, 0], az: -10, el: 18, dist: 48 }, lit: 'chart', look: {}, scene: 'chart',
    fig: "2つの年を並べて",
  },
  {
    kicker: '6.2 · article', title: "よみがえった川", sub: "主旨と、それを支えるもの",
    body: `
      <p class="lede">Main idea and details, on an Article: what it is about, and the details that show it.</p>
      <p>Read this article, written for Atlas (the town and people are hypothetical):</p>
      ${passage(M.ARTICLE.lines, M.ARTICLE.title)}
      <p>Sentence 1 is the past: a black, smelly river with almost no fish. Sentence ${M.ARTICLE.main + 1}, lit red, is the point: ${zh(M.ARTICLE.lines[M.ARTICLE.main])} (After more than ten years of work, the water is clear and the river is the town’s most beautiful place again.) The details (blue) say how: the government closed three paper mills and built a sewage plant; residents formed a volunteer ‘river chief’ team (${zh('河长', 'he2zhang3')}); egrets came back.</p>
      <p>The last line is a quotation, and quotations at the end often restate the main idea in a person’s words: Grandpa Li swam here as a child, and now his grandson can too.</p>
      <p>Note ${zh('又……又……', "you4 … you4 …")} (both … and …): ${zh('又黑又臭')}, black and smelly; and ${zh('经过', 'jing1guo4')} (after, through) for a long process.</p>`,
    cam: { target: [ST.read, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'article', look: {}, scene: 'read',
    fig: "要点と、それがどう起こったか",
  },
  {
    kicker: '6.3 · conversation', title: "考えを変える", sub: "視点と、それがどう動くか",
    body: `
      <p class="lede">Determine point of view, perspective, tone or attitude. In a Conversation the attitudes can change before the end.</p>
      ${say(M.TALK, "会話を聞く")}
      <p>Two classmates (written for Atlas) discuss a plan to ban disposable cups and plastic bags in the cafeteria. In the figure each speaker’s position is a lever: back is against the ban, forward is for it; the speaker talking is red.</p>
      <ul>
        <li>A is for it from the start, with a number: ${zh('一天要用两千多个纸杯')} (over two thousand paper cups a day).</li>
        <li>B objects: ${zh('太麻烦了')} (too much trouble), then concedes, ${zh('这倒是', "zhe4 dao4 shi4")} (that’s true), and agrees with a condition: ${zh('如果食堂能卖便宜的杯子……我就同意')}.</li>
        <li>They end on a joint plan: a suggestion to the student council.</li>
      </ul>
      <p>So ‘How does B’s attitude change?’ has the answer ‘from reluctant to conditionally supportive’. Listen for the turning words: ${zh('这倒是')}, ${zh('可是')}, ${zh('不过')}, ${zh('那好吧')}.</p>`,
    cam: { target: [ST.talk, 1.2, 0], az: -10, el: 30, dist: 32 }, lit: 'stances', look: {}, scene: 'talk',
    fig: "2つの立場、そのうち1つが動く",
  },
  {
    kicker: '6.4 · synthesis', title: "2つの資料、1つの結論", sub: "両方から合わせて導かれること",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The hardest questions in a two-source set ask what both sources, together, support.</p>
      <p>Source 1, an article (written for Atlas):</p>
      ${passage(M.SYNTH.s1)}
      <p>Source 2, a chart (hypothetical): the share of commuters in one city who cycle to work.</p>
      <table class="data">${M.SYNTH.s2.map(([y, v]) => row(y, `${v}%`)).join('')}</table>
      <p>Neither source says the conclusion alone. The article gives the bike lanes and the health finding; the chart gives the trend. In the figure each feeds a rod (red) into the conclusion: ${zh(M.SYNTH.conclusion)} (${M.SYNTH.en}).</p>
      <p>A conclusion choice is wrong if it goes past the sources (‘cars will soon be banned’), reverses one (‘fewer people cycle’), or rests on one source when the question says both.</p>`,
    cam: { target: [ST.synth, 1, 0.4], az: 0, el: 44, dist: 36 }, lit: 'conclusion', look: {}, scene: 'synth',
    fig: "1つの結論に送り込む2つの資料",
  },
  {
    kicker: '6.5 · inference', title: "案内が言わないこと", sub: "文脈から暗示される意味",
    body: `
      <p class="lede">Infer implied meaning through context. Questions begin ‘What is most likely true…?’ or ‘What can be inferred…?’.</p>
      <p>A notice at a scenic area (written for Atlas):</p>
      ${passage(M.NOTICE.lines)}
      <p>It never says ‘you cannot come in’. But line ${M.NOTICE.implied + 1} (red) does the work: ${zh(M.NOTICE.lines[M.NOTICE.implied])} (today’s tickets are all booked), with the daily limit before it. So: ${M.NOTICE.said}. And ${zh('谢谢您的理解')} (thank you for your understanding) is how Chinese notices soften a refusal.</p>
      <p>An inference must follow from the text; it is not a guess about the world. ‘The area is closed tomorrow’ goes against line 4; ‘the area is too crowded to be enjoyable’ is an opinion the notice never gives.</p>`,
    cam: { target: [ST.infer, 2, 0], az: -6, el: 8, dist: 18 }, lit: 'notice', look: {}, scene: 'infer',
    fig: "答えを暗示する行",
  },
  {
    kicker: '6.6 · organizing structures', title: "問題、原因、解決", sub: "レポートはどう組み立てられるか",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. News reports about the natural world often follow one shape: a problem, its cause, a solution, a result.</p>
      ${say(M.BUILD.script, "レポートを聞く", 'report')}
      <p>The report (written for Atlas) is about spring dust storms in northern China and the tree-planting meant to stop them. The figure deals out its parts in order:</p>
      <ol>${M.BUILD.parts.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>Each part has its signal: a cause, ${zh('原因', 'yuan2yin1')} or ${zh('因为')}; a purpose, ${zh('为了解决这个问题', "wei4le5 jie3jue2 zhe4ge5 wen4ti2")} (to solve this problem); a result, ${zh('已经……了')}. A question ‘How is the report organized?’ is answered by naming the parts in order.</p>
      <p>The ‘Green Great Wall’ (${zh('绿色长城')}) is the popular name for the shelter-belt forests planted across northern China since the late 1970s.</p>`,
    cam: { target: [ST.build, 0.6, -0.4], az: -6, el: 50, dist: 22 }, lit: 'parts', look: {}, scene: 'build',
    fig: "レポートの4つの部分",
  },
  {
    kicker: '6.7 · connectors', title: "するとすぐ、さえ〜ば、〜のほか", sub: "さらに3つの接続詞",
    body: `
      <p class="lede">Use a variety of grammatical structures. These three join clauses in stories and arguments; the figure lights each connector red in its clause.</p>
      <table class="data">${M.PAIRS.map(g => row(zh(g.s.join(g.a === '除了' ? '' : '，')), pinyin(g.py), g.en)).join('')}</table>
      <ul>
        <li>${zh('一……就……')}: one thing follows at once on another. ${zh('他一回家就打开电脑。')} As soon as he gets home he turns on the computer.</li>
        <li>${zh('只要……就……')}: a condition that is enough. ${zh('只要每个人都做一点儿，环境就会变好。')} As long as everyone does a little, the environment will improve.</li>
        <li>${zh('除了……以外，还/也……')}: besides, adding more. ${zh('除了……以外，都……')}: except, leaving it out. ${zh('除了小王以外，我们都去了。')} Everyone went except Xiao Wang.</li>
      </ul>
      <p>In a Story Narration, ${zh('一……就……')} speeds up action: ${zh('他一看到小树，就跑了过去。')}</p>`,
    cam: { target: [ST.pairs, 0.6, 0.6], az: 0, el: 44, dist: 30 }, lit: 'pairs', look: {}, scene: 'pairs',
    fig: "2つの節をつなぐ",
  },
  {
    kicker: '6.8 · the bei passive', title: "それに何が起こったか", sub: "被：だれかやなにかがされたことを表す",
    body: `
      <p class="lede">中国語は、影響を受けるものを${zh('被', 'bei4')}で先頭に置きます。これは、物語の中でだれかに何が起こったかを、多くは望ましくないことを、述べる自然な方法です。</p>
      <p>図では、タイルは${zh('把')}の文（する側が先）から始まります。次に小さな木（赤）が先頭に移り、${zh('把')}が${zh('被')}になります。</p>
      <table class="data">${row(zh('大风把小树吹倒了。'), M.BEI.en[0])}${row(zh('小树被大风吹倒了。'), M.BEI.en[1])}</table>
      <ul>
        <li>型：もの＋${zh('被')}＋する側＋動詞＋結果（${zh('吹倒了')}、${zh('偷走了')}、${zh('打破了')}）。動詞が単独で来ることはまれです。</li>
        <li>する側は省けます：${zh('我的自行车被偷了。')} 自転車を盗まれた。</li>
        <li>${zh('被')}は、ふつう悪いことが起こったと伝えます。良い知らせには、中国語はふつう能動文を使います。</li>
      </ul>
      <p>${one('小树被大风吹倒了，小明把它绑好了。')} 小さな木は吹き倒され、シャオミンが結わえた：被はその木に起こったこと、把は彼がそれについてしたこと。</p>
    `,
    cam: { target: [ST.bei, 0.6, 0.6], az: 0, el: 44, dist: 30 }, lit: 'bei', look: {}, scene: 'bei',
    fig: "影響を受けるものが先頭に移る",
  },
  {
    kicker: '6.9 · organization', title: "物語を動かすことば", sub: "まず、それから、突然、最後に",
    body: `
      <p class="lede">Apply an appropriate organizational structure. A story needs a beginning, a middle and an end, and the scoring guidelines look for ‘clear stages of the story’.</p>
      <p>The figure places a story’s time words along its time line. The two in red turn the plot:</p>
      <table class="data">${M.SEQ.map(w => row(zh(w.zh), pinyin(w.py), w.en)).join('')}</table>
      <ul>
        <li>${zh('先……然后……')} order the steps of an action.</li>
        <li>${zh('突然', 'tu1ran2')} and ${zh('没想到', "mei2 xiang3dao4")} mark the turn, the moment something goes wrong or surprises; every story in four pictures has one.</li>
        <li>${zh('后来', 'hou4lai2')} jumps forward in time (afterwards, later on); ${zh('最后', 'zui4hou4')} brings the end.</li>
      </ul>
      <p>Add a time phrase to the opening and the reader is placed at once: ${zh('上个星期六下午', "shang4 ge5 xing1qi1liu4 xia4wu3")}, ${zh('有一天', "you3 yi4 tian1")}, ${zh('第二天一早', "di4 er4 tian1 yi4 zao3")} (early the next day).</p>`,
    cam: { target: [ST.seq, 1, 0.4], az: 0, el: 36, dist: 46 }, lit: 'timeline', look: {}, scene: 'seq',
    fig: "物語の時間の帯",
  },
  {
    kicker: "試験 · ストーリー・ナレーション", title: "ストーリー・ナレーション", sub: "4枚の絵、1つの物語",
    body: `
      <p class="lede">試験の問題3：「4枚の絵すべてを使って、絵の順に沿った完結した物語を語りなさい。」得点の7.5%で、メール返信と30分を分け合います。</p>
      <p>4枚の絵を、図の並べ方どおりに（ここでは言葉で説明）：</p>
      <ol>${M.STORY.pictures.map(p => `<li>${p}</li>`).join('')}</ol>
      <p>各絵は1つの段階です：${M.STORY.stages.map(([z, en]) => `${zh(z)} (${en})`).join(', ')}。満点の物語（Atlas用に書き下ろし）：</p>
      ${both(M.STORY.model)}
      <p>うまくいっている理由：すべての絵が、順に入っている。人物に名前をつけ、ことばを与えている（${zh('爷爷说……')}）。時を表すことばが物語を運ぶ（${zh('先')}、${zh('然后')}、${zh('没想到')}、${zh('突然')}、${zh('第二天一早')}、${zh('后来')}）。そして絵を超えて、その意味、つまり少年と木がいっしょに育つことにまで及んでいる。採点ガイドラインの最上位は、「絵がなくても明確に分かる」物語です。</p>
    `,
    cam: { target: [ST.story, 0.6, 0.4], az: 0, el: 50, dist: 70 }, lit: 'pic2', look: {}, scene: 'story',
    fig: "4枚の絵を、順に語る",
  },
  {
    kicker: "試験 · ストーリー・ナレーションの採点", title: "物語はどう採点されるか", sub: "3つの行に8点",
    body: `
      <p class="lede">ストーリー・ナレーションは、3つの行に${M.RUBRIC.reduce((a, r) => a + r[1], 0)}点の分析的な採点基準で採点されます（CEDの115–118ページ）。図は各行を1点ずつ組み立てます。</p>
      <table class="data"><tr><th>項目</th><th>点</th><th>最上位</th></tr>${M.RUBRIC.map(([r, n, t]) => row(r, n, t)).join('')}</table>
      <ul>
        <li><b>物語の展開</b>は、完結しているが細部や会話がない物語、または絵が1枚抜けている物語では2に、ナレーションのない「絵の描写だけ」では1に下がります。</li>
        <li><b>構成</b>は、「特定のことばに限らない」まとまりを作る語句を数えます。前を指す代名詞（${zh('它')}、${zh('他们')}）、接続詞、つなぎです。</li>
        <li><b>言語管理</b>は、理解を妨げる誤りだけを数えます。単純な文でも、すべて明確なら2点を得られます。</li>
      </ul>
      <p>よくある失点：物語を語らずに、各絵を順に描写する（${zh('第一张图里有……')}）。4枚目の絵を忘れる。終わりのない物語。計画では、まず終わりを書きましょう。</p>
    `,
    cam: { target: [ST.rubric, 0.8, 0.4], az: -8, el: 26, dist: 24 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "3つの行に8点",
  },
  {
    kicker: '6.12 · written conventions', title: "正しい漢字を入力する", sub: "1つのピンイン、いくつもの漢字",
    body: `
      <p class="lede">Use standard conventions of written language. On the exam you type: you enter pinyin and pick a character from a list, and the list offers several with the same sound.</p>
      <p>In the figure the pinyin (blue) brings up the candidates; the one the sentence needs rises red:</p>
      <table class="data">${M.TYPE.map(t => row(pinyin(t.py), t.cands.map(c => zh(c)).join(' '), zh(t.s.replace('___', t.cands[t.key])), t.why)).join('')}</table>
      <ul>
        <li>${zh('的')}, ${zh('得')}, ${zh('地')} are all ${pinyin('de5')}: ${zh('的')} before a noun (${zh('我的书')}), ${zh('得')} after a verb before how it was done (${zh('跑得快')}), ${zh('地')} before a verb (${zh('慢慢地走')}).</li>
        <li>Type whole words, not single syllables: ${pinyin('zai4jian4')} brings up ${zh('再见')} at once.</li>
        <li>Punctuate in Chinese: the full stop ${zh('。')}, the comma ${zh('，')}, the list comma ${zh('、')}, quotation marks ${zh('“ ”')}.</li>
      </ul>
      <p>A wrong character the reader can still follow costs little; several in a row ‘impede comprehensibility’, which the language-control row does count.</p>`,
    cam: { target: [ST.type, 0.8, 0.6], az: 0, el: 40, dist: 22 }, lit: 'type', look: {}, scene: 'type',
    fig: "文が必要とする漢字を選ぶ",
  },
  {
    kicker: "試験 · 試験全体", title: "試験全体", sub: "6つの部分、2つの部",
    body: `
      <p class="lede">約1時間50分で、2027年5月からBluebookでデジタル実施です。図は、各部分を配点の割合の棒として立てます。自由記述が青、多肢選択が赤です。</p>
      <table class="data"><tr><th>部分</th><th>部</th><th>割合</th></tr>${M.EXAM.map(e => row(e.q, e.sec, `${e.share}%`)).join('')}</table>
      <p>第II部の作戦を数字で：聞き取りは${M.MC.listening.n}問を${M.MC.listening.minutes}分なので、1問約1分。読解は${M.MC.reading.n}問を${M.MC.reading.minutes}で、1問1分少し。</p>
      <ul>
        <li>すべての資料の紹介を読む。だれが、どこで、どんな種類の文章かが書かれています。</li>
        <li>本文や音声の前に、5つの問いを読む。問いは英語で、何を探すべきかを教えてくれます。</li>
        <li>すべての問いに答える。誤答での減点はありません。</li>
        <li>資料は簡体字と繁体字の両方で示されます。知っているほうを読み、入力するときは1つの字体を保ちましょう。</li>
      </ul>
      <p>この本のすべては、CEDが最初のページで述べる1つの目標に向かっています。コミュニケーションすること、つまり「他の人を理解し、他の人に理解されること」です。</p>
    `,
    cam: { target: [ST.exam + 0.4, 2.2, 0], az: -8, el: 18, dist: 54 }, lit: 'exam', look: {}, scene: 'exam',
    fig: "試験の6つの部分",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "紙のレリーフで見る、中国とその近隣。", facts: () => M.RIVERS.map(r => [r.en, `約${km(r.km)}km`]) },
  ...Object.fromEntries(M.RIVERS.map(r => [r.key, { text: `${r.en}（${r.zh}）、${r.nick[0]}：${r.nick[1]}。${r.cities.map(c => c[1]).join(', ')}を通って描かれている。`, facts: () => [['length', `約${km(r.km)}km`]] }])),
  chart: { text: `${M.POWER.years.join(' and ')}のある都市の電力を電源別に（架空）：${M.POWER.years[0]}が青、${M.POWER.years[1]}が赤。`, facts: () => M.POWER.rows.map(([z, en, a, b]) => [en, `${a}% → ${b}%`]) },
  radio: { text: "音声資料：記者と住民。Atlas用に書き下ろし。", facts: () => [['lines', `${M.REPORT.length}`]] },
  article: { text: "Atlas用に書き下ろした記事。主旨は2文目で、細部は川がどのようにきれいにされたかを述べます。", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "主旨とその細部" : p.main > 0.5 && p.back < 0.5 ? "主旨" : "まだなし"]]; } },
  speakers: { text: "Atlas用に書き下ろした会話の中の2人のクラスメート。話している方が光ります。", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [[`line ${k + 1}`, M.TALK[k][1]]]; } },
  stances: { text: "禁止についての各話し手の立場：後ろは反対、前は賛成。", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [['A', M.STANCE[k][0] ? 'for' : 'against'], ['B', M.STANCE[k][1] ? 'for' : 'against']]; } },
  sources: { text: "Atlas用に書き下ろした2つの資料：記事と、自転車で通勤する人の割合の図表。", facts: () => M.SYNTH.s2.map(([y, v]) => [y, `${v}%`]) },
  conclusion: { text: "2つの資料を合わせて裏づけられる結論。", facts: () => [['conclusion', M.SYNTH.en]] },
  notice: { text: "Atlas用に書き下ろした案内。「本日は入場できません」とは決して言いませんが、3行目がそれを暗示しています。", facts: () => [['implied', M.NOTICE.said]] },
  parts: { text: "レポートの構成：問題、原因、解決、結果。", facts: () => M.BUILD.parts.map(([z, en]) => [z, en]) },
  pairs: { text: "接続詞でつながれた2つの節。", facts: s => { const g = M.PAIRS[M.pairsU(M.U(s, 'pairs')).k]; return [[`${g.a} … ${g.b}`, g.en]]; } },
  bei: { text: "被の受身：影響を受けるもの、被、する側、動詞とその結果。", facts: () => [['把', M.BEI.en[0]], ['被', M.BEI.en[1]]] },
  timeline: { text: "物語の時を表すことばを、物語が使う順に。", facts: () => M.SEQ.map(w => [w.zh, w.en]) },
  ...Object.fromEntries(M.STORY.pictures.map((p, i) => [`pic${i}`, { text: `絵${i + 1}：${p}`, facts: () => [['stage', `${M.STORY.stages[i][0]}: ${M.STORY.stages[i][1]}`]] }])),
  rubric: { text: "ストーリー・ナレーションの採点ガイドライン：3つの行に8点。", facts: () => M.RUBRIC.map(([r, n]) => [r, `${n} points`]) },
  type: { text: "中国語を入力する：ピンインが、同じ音の漢字をいくつも呼び出す。", facts: s => { const t = M.TYPE[M.typeU(M.U(s, 'type')).k]; return [[pinyin(t.py), t.cands.join(' ')], ['here', t.cands[t.key]]]; } },
  exam: { text: "AP中国語の試験を、得点の割合で。", facts: () => M.EXAM.map(e => [e.q, `${e.share}%`]) },
};
