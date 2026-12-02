// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the article, the poem, the scripts) is set inside
// lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves it alone, and
// voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; sources are in model.js's
// header. The CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage } from '../hant.js';
import { listen } from '/ja/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "聞く") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const R = M.VISITS.rows;

export const PAGES = [
  {
    kicker: "第3章", title: "芸術と創造性", sub: "コミュニティが生み出し、守り、見せるもの",
    body: `
      <p class="lede">Unit 3 asks how art shapes daily life, and what a community’s art says about what it values.</p>
      <p>The CED frames the unit with four questions:</p>
      <ul>${M.QUESTIONS.map(([z, en]) => `<li>${zh(z)} ${en}</li>`).join('')}</ul>
      <p>The figure pins four places on UNESCO’s World Heritage List for their art and architecture:</p>
      <table class="data">${M.SITES.map(s => row(zh(s.zh), pinyin(s.py), `${s.en}, ${s.where}: ${s.what}`, `${s.year}`)).join('')}</table>
      <p>Living arts are on UNESCO’s list of intangible heritage too: ${M.ICH.map(([z, en, y]) => `${zh(z)} (${en}, ${y})`).join(', ')}. The unit’s contexts run from these to fashion and design, literature, and the performing arts.</p>
      <p>The skills it practises: reading data and trends, seeing how a text or talk is built, and, for the Project Presentation, organizing a talk with cohesive devices, using culturally relevant expressions, and researching real examples.</p>`,
    cam: { target: [ST.map + 2, 0, 2], az: 0, el: 64, dist: 92 }, lit: 's0', look: {}, scene: 'map',
    fig: "芸術遺産のある4つの場所",
  },
  {
    kicker: '3.1 · products, practices, perspectives', title: "逆さまの福", sub: "新年の門飾りを3通りに読む",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art in daily life is full of them.</p>
      <p>Before the Spring Festival, families decorate their doors and windows. The <b>products</b> (blue) are the decorations: a red paper diamond with ${zh('福', 'fu2')} (good fortune) brushed on it, and paper-cuts for the windows, ${zh('窗花', 'chuang1hua1')}. Chinese paper-cut was inscribed on UNESCO’s intangible heritage list in ${M.ICH[0][2]}.</p>
      <p>The <b>practice</b>: many families paste the ${zh('福')} <i>upside down</i>, as the figure turns it. Why? The <b>perspective</b> (red) is in a pun. Upside down is ${zh('倒', 'dao4')}; arrived is ${zh('到', 'dao4')}: the same sound. ${zh('福倒了', "fu2 dao4 le5")} (fortune is upside down) sounds like ${zh('福到了', "fu2 dao4 le5")} (fortune has arrived). The door is a wish that the new year brings good fortune to the household.</p>
      <p>On the Project Presentation this is the move that earns cultural understanding: not ‘they put 福 on the door’ (a description), but why it is upside down, and what that says the family hopes for.</p>`,
    cam: { target: [ST.ppp - 0.8, 2.4, 0], az: -14, el: 16, dist: 32 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "福は逆さまにやって来る",
  },
  {
    kicker: '3.2 · data points', title: "グラフを読む", sub: "記事とグラフ：問われている数値",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Article and Chart is a reading task type: a text and a chart on one topic.</p>
      <p>The chart (a city museum, hypothetical): ${zh(M.VISITS.title)}. ${zh('万', 'wan4')} is ten thousand, and ${zh('人次', 'ren2ci4')} counts visits, not people (one person visiting twice is two).</p>
      <table class="data"><tr>${R.map(([y]) => `<th>${y}</th>`).join('')}</tr><tr>${R.map(([, v]) => `<td>${v}</td>`).join('')}</tr></table>
      <p>The article beside it (written for Atlas):</p>
      ${passage(M.ARTICLE, '博物馆的新观众')}
      <p>The figure lights the two bars the article compares. ${R[M.LOW][0]} is the lowest, ${R[M.LOW][1]}; ${R[M.HIGH][0]} the highest, ${R[M.HIGH][1]}: ${zh('四倍', "si4 bei4")}, ${M.TIMES} times as many. Careful with ${zh('倍')}: ${zh('是……的四倍')} means four times as many; ${zh('增加了三倍')} usually means it grew by three times, to four times as many.</p>
      <p>Questions mix the sources: the chart gives the number, the article gives the reason (${zh('夜游博物馆')}: the museum opened in the evenings). And ${zh('一下子', 'yi2xia4zi5')}, all at once, is the article’s word for the jump in ${R[4][0]}.</p>`,
    cam: { target: [ST.bars, 2.6, 0], az: -10, el: 16, dist: 44 }, lit: 'low', look: {}, scene: 'bars',
    fig: "最も少ない来館者と、4倍",
  },
  {
    kicker: '3.3 · trends', title: "傾向を述べる", sub: "数字の入った音声レポート",
    body: `
      <p class="lede">音声レポートにはよく数字が出てきて、設問では何がどれだけ変わったかが問われます。図は、レポートが述べる傾向（赤）をたどります。</p>
      <p>レポートを聞きましょう（Atlas用に書き下ろし。数字は仮のものです）：</p>
      ${say(M.REPORT, "レポートを聞く", 'report')}
      <table class="data"><tr>${M.TREND.rows.map(([y]) => `<th>${y}</th>`).join('')}</tr><tr>${M.TREND.rows.map(([, v]) => `<td>${v}%</td>`).join('')}</tr></table>
      <p>${M.TREND.rows[0][1]}%から${M.TREND.rows.at(-1)[1]}%へ：${zh('翻了一番', "fan1 le5 yi4 fan1")}、倍増しました。唯一の減少（${zh('下降', 'xia4jiang4')}）は${M.TREND.rows[2][0]}で、レポートはその原因も述べています。授業が休止されたのです（${zh('停课', 'ting2ke4')}）。</p>
      <p>変化を表すことば：</p>
      <table class="data">${M.WORDS.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <p>パーセントは「百のうちの何部分」と言います。${zh('百分之三十')}は30%です。CEDは、グラフは「語彙を知らないので」コースの初めは難しいと述べています。数字の前に、これらのことばを覚えましょう。</p>
    `,
    cam: { target: [ST.trend, 2.8, 0], az: 0, el: 6, dist: 28 }, lit: 'traced', look: {}, scene: 'trend',
    fig: "2倍に、途中で1回下がる",
  },
  {
    kicker: '3.4 · organizing structures', title: "話はどう組み立てられるか", sub: "プレゼンテーション：はじめに、次に、最後に、まとめると",
    body: `
      <p class="lede">Identify organizing and/or rhetorical structures. Presentation is a listening task type: a talk, often by a student, and questions on how it is organized.</p>
      <p>Listen to a student’s talk on Peking opera masks, ${zh('京剧脸谱', "Jing1ju4 lian3pu3")} (written for Atlas):</p>
      ${say(M.TALK, "プレゼンテーションを聞く", 'lecture')}
      <p>The figure deals out its five parts as the talk reaches each one:</p>
      <table class="data">${M.PARTS.map(([z, en]) => row(zh(z), en)).join('')}</table>
      <p>The middle point is the masks themselves. The colours tell the audience who a character is:</p>
      <table class="data">${M.MASKS.map(([z, en, means, who]) => row(zh(z), en, means, zh(who))).join('')}</table>
      <p>Structure questions ask what the speaker does first, how the points are ordered, or what an example is for (${zh('比如', 'bi3ru2')}: for example, introduces evidence). The words that open each part are the map: listen for them, and use them yourself.</p>`,
    cam: { target: [ST.talk, 1, 0], az: -8, el: 46, dist: 30 }, lit: 'parts', look: {}, scene: 'talk',
    fig: "5つの部分を順に",
  },
  {
    kicker: '3.5 · cohesive devices', title: "考えをつなぐ", sub: "対になる接続詞",
    body: `
      <p class="lede">Use a variety of cohesive devices. The CED warns that students lean on ‘and, but, and because’; Chinese connectors often come in pairs, one in each clause, and using them well is what the organization rows reward.</p>
      <p>The figure lifts the pair (red) around its two clauses:</p>
      <table class="data">${M.LINKS.map(l => row(zh(`${l.a}……${l.b}`), pinyin(l.py), l.en, zh(l.s))).join('')}</table>
      <ul>
        <li>The second word cannot be dropped as English drops it: ${zh('虽然……但是')} keeps both, where English says only although.</li>
        <li>With one subject, the first connector follows it: ${zh('她不但会画画……')}. With two subjects, it goes first: ${zh('不但她会画画，而且她的哥哥也会。')}</li>
        <li>For a sequence of points: ${zh('首先', 'shou3xian1')}, ${zh('其次', 'qi2ci4')}, ${zh('另外', 'ling4wai4')} (in addition), ${zh('最后', 'zui4hou4')}, ${zh('总之', 'zong3zhi1')}.</li>
      </ul>
      ${one('虽然京剧很难懂，但是我很喜欢看。', "聞く：虽然……但是")}`,
    cam: { target: [ST.link, 0.6, 0.6], az: 0, el: 42, dist: 46 }, lit: 'link', look: {}, scene: 'link',
    fig: "対になる接続詞",
  },
  {
    kicker: '3.6 · measure words for art', title: "1枚の絵、1首の詩、1基の塔", sub: "芸術に必要な量詞",
    body: `
      <p class="lede">第1章では、人・本・動物の量詞を学びました。芸術を語るには、それ専用の量詞が必要です。数詞、量詞（赤）、名詞（青）の順です。</p>
      <table class="data">${M.MEASURE.map(m => row(zh(m.n + m.m + m.noun), pinyin(m.py), m.en, m.why)).join('')}</table>
      <p>${zh('这幅画')}（この絵）、${zh('那首诗')}（あの詩）：${zh('这')}や${zh('那')}の後にも量詞が付きます。一般的な${zh('个')}でも通じますが、ふさわしい専用の量詞を使うことは、プレゼンテーションの言語運用の項目が述べる、語彙と構文の多様さの一部です。</p>
      <p>ピンインでは${zh('一')}の声調に注意しましょう。${pinyin('yi4')}は${zh('幅')}と${zh('首')}の前、${pinyin('yi2')}は${zh('座')}、${zh('件')}、${zh('部')}の4声の前です（第1章の声調変化）。</p>
    `,
    cam: { target: [ST.measure, 0.6, 0.6], az: 0, el: 42, dist: 26 }, lit: 'measure', look: {}, scene: 'measure',
    fig: "芸術の量詞",
  },
  {
    kicker: '3.7 · 是……的', title: "いつ、どこで、どう作られたか", sub: "過去の細部を言う是……的",
    body: `
      <p class="lede">芸術作品について話すとき、いつ、どこで、どのように作られたかを言うことがよくあります。出来事はすでに分かっていて、細部が要点のとき、中国語はその細部を${zh('是……的', "shi4 … de5")}で枠づけます。</p>
      <p>図では、${zh('是')}と${zh('的')}（青）が細部（赤）をはさんで支えています。</p>
      <table class="data">${M.SHIDE.map(e => row(zh(e.w.join('')), e.focus, e.en)).join('')}</table>
      <p>この塔は実在します。山西省応県の木塔は${M.PAGODA}年に建てられ、中国に現存する最古の全木造の塔です。</p>
      <ul>
        <li>細部は${zh('是')}と動詞の間に置きます：${zh('你是什么时候来的？')}（いつ来たの？）</li>
        <li>会話では${zh('是')}は省けますが、${zh('的')}は省けません：${zh('我昨天来的。')}</li>
        <li>新しい出来事には、代わりに${zh('了')}を使います：${zh('我昨天买了一幅画。')}（昨日、絵を買いました。）後のことを尋ねる形にすると、${zh('这幅画是在哪儿买的？')}になります。</li>
      </ul>
    `,
    cam: { target: [ST.shide, 0.6, 0.8], az: 0, el: 44, dist: 44 }, lit: 'shide', look: {}, scene: 'shide',
    fig: "是と的の間の細部",
  },
  {
    kicker: '3.8 · literary text', title: "詩の構造", sub: "李白「静夜思」",
    body: `
      <p class="lede">「文学テキスト」は読解の出題形式です。ここに、この言語で最もよく知られた詩の1つがあります。作者は${zh('李白', "Li3 Bai2")}（701–762）、詞華集${zh('唐诗三百首')}に収められた形です。</p>
      ${passage(M.POEM.lines.map((l, i) => `${l}${i % 2 ? '。' : '，'}`), `${M.POEM.title} · ${M.POEM.author}`)}
      <table class="data">${M.POEM.lines.map((l, i) => row(pinyin(M.POEM.py[i]), M.POEM.en[i])).join('')}</table>
      ${one(M.POEM.lines.map((l, i) => `${l}${i % 2 ? '。' : '，'}`).join(''), "詩を聞く")}
      <p>その構造は、5字の4行として図に見えています。</p>
      <ul>
        <li><b>押韻</b>（赤）：1、2、4行目が同じ韻母で終わります。${pinyin('guang1')}、${pinyin('shuang1')}、${pinyin('xiang1')}。</li>
        <li><b>対句</b>（青）：3行目と4行目は同じ形で始まります。${zh('举头')}（頭を上げる）と${zh('低头')}（頭を垂れる）で、上の月が遠い故郷に変わります。</li>
        <li><b>転換</b>：霜と見まちがえた月の光（1–2行目）が、望郷の思い（3–4行目）になります。</li>
      </ul>
      <p>古い版では${zh('看月光')}と${zh('望山月')}と読みますが、上の本文は学校で子どもたちが習う形です。試験では、文学テキストの設問は事実だけでなく、雰囲気や態度も問います。ここでは、旅人の故郷への思い（${zh('思故乡')}）です。</p>
    `,
    cam: { target: [ST.poem, 0.4, 0.2], az: 0, el: 60, dist: 30 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "押韻と対になる行",
  },
  {
    kicker: '3.9 · rate and intonation', title: "音読する", sub: "声調と行の中の間",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation patterns. The presentation’s delivery row asks for pacing and intonation the audience can follow.</p>
      <p>The graph paper plots the first line of the poem as it is read: each syllable’s tone (Chapter 1’s pitch scale), traced in red, and a pause (blue) after the second syllable.</p>
      <p>${zh(M.LINE.zh.join(''))}: ${pinyin(M.POEM.py[0])}, tones ${M.LINE.tones.join(' ')}. Five-character lines are read in two beats, two syllables and then three: ${zh('床前')} / ${zh('明月光')}.</p>
      <ul>
        <li>Keep each tone whole even when you speed up; it is the tones that let a listener follow a fast speaker.</li>
        <li>Pause at the joints of meaning, not mid-phrase: after ${zh('首先')}, after a topic, before ${zh('但是')}.</li>
        <li>A steady rate beats a fast one: the delivery row asks that the audience can follow you without effort.</li>
      </ul>
      ${one('床前明月光', "聞く：第1行")}`,
    cam: { target: [ST.voice, 2.7, 0], az: 0, el: 6, dist: 30 }, lit: 'reading', look: {}, scene: 'voice',
    fig: "2拍、次に3拍",
  },
  {
    kicker: '3.10 · idiomatic expressions', title: "竜に目を入れる", sub: "芸術に関する四字熟語",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Chinese has thousands of four-character idioms, ${zh('成语', 'cheng2yu3')}, many with a story behind them.</p>
      <p>${zh('画龙点睛', "hua4 long2 dian3 jing1")}: paint a dragon, dot its eyes. A ninth-century history of painting tells of the painter ${zh('张僧繇', "Zhang1 Seng1yao2")}, who painted dragons on a temple wall without eyes, saying that if he dotted them they would fly away. People thought it nonsense and insisted; he dotted two, and those two flew off in thunder, while the eyeless ones stayed on the wall. The idiom now means ${M.IDIOM.means}.</p>
      <p>The figure lights the four characters in turn; the last, the eye ${zh('睛')}, is the point.</p>
      <table class="data">${M.MORE.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <p>Used well, one idiom lifts a presentation: ${zh('这幅画的颜色很简单，可是那一点红色真是画龙点睛。')} (The painting’s colours are simple, but that one touch of red really brings it to life.) Used wrongly, it stands out; choose one or two you are sure of.</p>`,
    cam: { target: [ST.idiom, 0.8, 0.6], az: 0, el: 40, dist: 28 }, lit: 'eye', look: {}, scene: 'idiom',
    fig: "目が竜に命を吹き込む",
  },
  {
    kicker: '3.11 · research', title: "話題を調べる", sub: "すべての主張を出典に結びつける",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The Project Presentation rewards what you found, not what you assumed.</p>
      <p>The CED names the habit to avoid: students ‘often use generalizations, personal anecdotes, and even stereotypes rather than researched examples’, and it suggests credible sources: reputable news outlets, cultural institutions, government, and authentic media from the target culture.</p>
      <p>The figure ties each claim about the qipao (${zh('旗袍', 'qi2pao2')}) to its source (notes written for Atlas):</p>
      <table class="data">${M.RESEARCH.claims.map(([z, en], i) => row(zh(z), en, `${zh(M.RESEARCH.sources[i][0])} · ${M.RESEARCH.sources[i][1]}`)).join('')}</table>
      <p>A claim with no tie, like ${zh(M.RESEARCH.weak)} (${M.RESEARCH.weakEn}), is a generalization, and a wrong one: it costs the cultural-understanding row.</p>
      <p>Cite as you speak: ${zh('根据……', 'gen1ju4')} (according to), ${zh('……的文章说', "de5 wen2zhang1 shuo1")} (…’s article says), ${zh('我在……上看到', "wo3 zai4 … shang4 kan4dao4")} (I saw on…).</p>`,
    cam: { target: [ST.research, 1.6, 0], az: 0, el: 20, dist: 38 }, lit: 'sources', look: {}, scene: 'research',
    fig: "出典に結びついた主張",
  },
  {
    kicker: '3.12 · the Project Presentation', title: "プロジェクト・プレゼンテーション", sub: `準備${M.PREP}分、話す時間${M.SPEAK}分、${M.POINTS}点`,
    body: `
      <p class="lede">試験の最初の問題で、得点の20%です。1月にコース・プロジェクト・パケットで公表される話題を調べ、アウトライン（個人用プロジェクト参考資料）を提出し、試験当日は準備に${M.PREP}分、発表に${M.SPEAK}分で、手元にそれを置いて話します。</p>
      <p>${M.POINTS}点を行ごとに見ます（図が1行ずつ光らせます）：</p>
      <table class="data">${M.ROWS.map(([n, p, w]) => row(n, `${p}`, w)).join('')}</table>
      <p>蘇州刺繍についての模範発表の冒頭を聞きましょう。${zh('苏绣', 'Su1xiu4')}（Atlas用に書き下ろし）：</p>
      ${say(M.MODEL, "模範発表を聞く", 'lecture')}
      <p>やっていること：話題を示し、3つの要因を順に挙げ（${zh('首先')}、${zh('其次')}、${zh('另外')}）、例で裏づけ（1つの作品に数か月かかる。今では専門の学校もある）、その営みを視点に結びつけます（${zh('慢慢做、做到最好的精神')}：物事をゆっくり、できる限り丁寧に行う価値）。そして${zh('总之')}で結びます。</p>
      <p>3分は短い時間です。要因を3つ、それぞれに例を1つ、視点を述べる文を1つずつ、そして暗記した冒頭と結びの1文を用意しましょう。</p>
    `,
    cam: { target: [ST.rubric, 0.6, 0.6], az: 0, el: 40, dist: 44 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "5つの行に11点",
  },
  {
    kicker: "試験 · 自由記述", title: "自由記述", sub: "4つの課題で得点の半分",
    body: `
      <p class="lede">第I部は4つの課題で試験の50%を占め、話す課題が2つ、書く課題が2つです。</p>
      <table class="data"><tr><th>課題</th><th></th><th>配点</th><th>時間</th></tr>${M.FRQ.map(f => row(f.name, zh(f.zh), `${f.weight}%`, f.time)).join('')}</table>
      <ul>
        <li><b>プロジェクト・プレゼンテーション</b>と<b>Q&amp;A</b>（図の赤）はコース・プロジェクトに基づき、話して録音します。</li>
        <li><b>ストーリー・ナレーション</b>（4枚の絵から物語を作る）と<b>メール返信</b>（友人や地域の人への返事）は、どちらの字体でもよいので入力して書き、プロジェクトとは関係ありません。2つ合わせて30分です。</li>
      </ul>
      <p>4つの課題に共通することを、CEDはすべての課題についてこう述べています。「流れをよくする語句」を使った論理的な構成と、「多様な語彙と文法構造」です。この章の接続詞と構文は、4つすべてに役立ちます。</p>
    `,
    cam: { target: [ST.frq, 1.8, 0.6], az: -8, el: 20, dist: 40 }, lit: 'section', look: {}, scene: 'frq',
    fig: "第I部の配点",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "中国とその近隣。ピンは、芸術と建築の面でユネスコの世界遺産リストに載る4つの場所を示します。", facts: () => [['places', `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map((s, i) => [`s${i}`, { text: `${s.zh}, ${s.en} (${s.where}): ${s.what}.`, facts: () => [["世界遺産リスト", `${s.year}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.zh}）。`, facts: () => [['here', p.eg]] }])),
  chart: { text: `ある市立美術館の年間来館回数、単位は${M.VISITS.unit}（数万単位。仮のデータ）。`, facts: () => R.map(([y, v]) => [`${y}`, `${v}`]) },
  low: { text: "グラフで最も少ない来館回数。", facts: () => [[`${R[M.LOW][0]}`, `${R[M.LOW][1]} ${M.VISITS.unit}`]] },
  high: { text: `最も多い来館回数：最少の${M.TIMES}倍、四倍。`, facts: () => [[`${R[M.HIGH][0]}`, `${R[M.HIGH][1]} ${M.VISITS.unit}`]] },
  trend: { text: "ある市の小学生のうち伝統芸術の教室（書道、絵画、民俗音楽）に通う割合を、年ごとに示したもの（仮のデータ）。", facts: () => M.TREND.rows.map(([y, v]) => [`${y}`, `${v}%`]) },
  traced: { text: "最初の年からたどった傾向：1回の下降の後、2倍まで上昇。", facts: () => [['from', `${M.TREND.rows[0][1]}%`], ['to', `${M.TREND.rows.at(-1)[1]}% (×${M.DOUBLE})`]] },
  parts: { text: "話の5つの部分を、到達するたびに並べる：導入、3つの論点、結論。", facts: s => { const g = M.talkU(M.U(s, 'talk')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['now', k < 0 ? "まだなし" : `${M.PARTS[k][0]} · ${M.PARTS[k][1]}`]]; } },
  link: { text: "対になる接続詞：各節の前に1語ずつ、両方が必要。", facts: s => { const l = M.LINKS[M.turn(s, 'link', M.LINKS.length).k]; return [['now', l.s], ['means', l.en]]; } },
  measure: { text: "数詞、量詞、名詞。量詞（赤）は名詞（青）を種類で分けます。", facts: s => { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return [['now', `${m.n}${m.m}${m.noun}: ${m.en}`], ['why', m.why]]; } },
  shide: { text: "是……的は、すでに終わったことの細部（いつ、どこで、どう）を枠づけます。", facts: s => { const e = M.SHIDE[M.turn(s, 'shide', M.SHIDE.length).k]; return [['now', e.w.join('')], ['detail', e.focus]]; } },
  poem: { text: `${M.POEM.title}、${M.POEM.author}（唐）作：5字の4行。1、2、4行目が韻を踏み、3行目と4行目は対句。`, facts: () => [['rhymes', "光 霜 乡"], ['parallel', "举头 · 低头"]] },
  voice: { text: "詩の第1行を、時間に沿った音の高さで示したもの：声調は2 2 2 4 1で、2音節目の後に間。", facts: () => [['beats', '2 + 3']] },
  reading: { text: "読まれている音節と、たどられた音の高さ。", facts: s => { const u = M.voiceU(M.U(s, 'voice')), k = Math.min(Math.floor(u * 5), 4); return [['now', `${M.LINE.zh[k]}：第${M.LINE.tones[k]}声`]]; } },
  idiom: { text: `画龙点睛: ${M.IDIOM.means}.`, facts: () => M.IDIOM.zh.map((c, i) => [c, `${pinyin(M.IDIOM.py[i])}: ${M.IDIOM.en[i]}`]) },
  eye: { text: "目：物語で、描かれた竜を飛び立たせた点。", facts: () => [['story', "歴代名画記、9世紀"]] },
  sources: { text: "チャイナドレスについての調査ノート（Atlas用に書き下ろし）：左が出典、右が主張で、それぞれ結びつけてある。", facts: () => M.RESEARCH.sources.map(([z, en]) => [z, en]) },
  rubric: { text: `プロジェクト・プレゼンテーションの${M.POINTS}点を5つの行で。`, facts: s => { const r = M.ROWS[M.rubricU(M.U(s, 'rubric')).k]; return [[r[0], `${r[1]} points`], ["尋ねる", r[2]]]; } },
  section: { text: "第I部：4つの自由記述課題、得点の50%。", facts: () => M.FRQ.map(f => [f.name, `${f.weight}%`]) },
};
