// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the article, the ad, the emails, the scripts) is written
// for Atlas, set inside lang="zh-Hans" (its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves
// it alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's
// wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/ja/js/speech.js';

const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "聞く") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "第4章", title: "科学と技術", sub: "発明は言葉、習慣、暮らしをどう変えるか",
    body: `
      <p class="lede">Unit 4 asks what drives discovery, how technology connects people, and what it does to a society: ${zh('科学或科技的进步对社会有什么影响？')} (What is the societal impact of scientific or technological advancements?)</p>
      <p>Chinese schoolbooks open the subject with ${zh('四大发明', "si4 da4 fa1ming2")}, the four great inventions, lit one at a time in the figure: ${M.FOUR.map(f => `${zh(f.zh, f.py)} (${f.en})`).join(', ')}. They are taught as a source of pride and as a lesson in how ideas travel: each spread from China to the rest of the world.</p>
      <p>The unit’s skills are about the words technology brings and the sources that report on it:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues. New technology makes new words, and Chinese builds them from parts you already know.</li>
        <li>Connect information within or across sources: an article and its chart, a report and its interview.</li>
        <li>In writing, register, examples and advice, and cohesive devices, all of which the <b>Email Response</b> scores.</li>
      </ul>
      <p>The task types: Audio Report, Conversation, Article, Article and Chart, and Promotional Material.</p>`,
    cam: { target: [ST.four, 1, 0], az: 0, el: 36, dist: 40 }, lit: 'f0', look: {}, scene: 'four',
    fig: "四大発明",
  },
  {
    kicker: '4.1 · cultural products, practices, perspectives', title: "スキャンして支払う", sub: "産物、慣習、そしてその下にある価値",
    body: `
      <p class="lede">Describe cultural products, practices and perspectives. Technology is culture too: what people adopt, and how fast, says what they value.</p>
      <p>In Chinese cities a market stall, a taxi or a noodle shop shows a printed card with a ${zh(M.PPP[0].zh, M.PPP[0].py)}, a QR code: the <b>product</b> (blue). The <b>practice</b> is ${zh(M.PPP[1].zh, M.PPP[1].py)}: the customer scans it with a phone and pays, for almost anything, often without carrying cash at all. Under both is a <b>perspective</b> (red): ${M.PPP[2].eg}.</p>
      <p>Be careful how you state a perspective. ‘Chinese people love technology’ is a generalization the rubric does not reward; ‘paying by phone spread quickly because it was faster and easier than cash, so people now expect convenience’ links the practice to a value with a reason.</p>
      <p>Useful words: ${zh('付钱', "fu4 qian2")} (pay), ${zh('现金', 'xian4jin1')} (cash), ${zh('方便', 'fang1bian4')} (convenient), ${zh('普遍', 'pu3bian4')} (widespread), ${zh('习惯', 'xi2guan4')} (habit; be used to).</p>`,
    cam: { target: [ST.qr, 1.4, 0], az: -20, el: 38, dist: 36 }, lit: 'perspective', look: {}, scene: 'qr',
    fig: "視点の上に立つ実践",
  },
  {
    kicker: '4.2 · words from their parts', title: "部品から作られる語", sub: "電脳、手の機械",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. In Chinese the first cue is inside the word: most words are two characters, and each character keeps a meaning.</p>
      <p>In the figure two parts (blue) slide together into a word (red):</p>
      <table class="data">${M.WORDS.map(w => row(zh(w.word), pinyin(w.py), w.parts.map(([z, en]) => `${zh(z)} ${en}`).join(' + '), w.en)).join('')}</table>
      <p>So an unknown word on the exam is rarely unknown all the way through. ${zh('网')} (net) appears in ${zh('网站', 'wang3zhan4')} (website), ${zh('网友', 'wang3you3')} (online friend), ${zh('上网', "shang4 wang3")} (go online); ${zh('机')} (machine) in ${zh('飞机', 'fei1ji1')} (airplane, ‘flying machine’), ${zh('机器人', 'ji1qi4ren2')} (robot, ‘machine person’).</p>
      <p>Long names shrink to two characters, as ${zh('高速铁路')} becomes ${zh('高铁')}: ${zh('北京大学')} is ${zh('北大')}. When you meet a two-character word you don’t know, ask what each part means, then check the guess against the sentence around it.</p>`,
    cam: { target: [ST.words, 0.8, 0.6], az: 0, el: 40, dist: 26 }, lit: 'word', look: {}, scene: 'words',
    fig: "二つの部品で一つの語",
  },
  {
    kicker: '4.3 · words in context', title: "文脈の中の語", sub: "前後の文がその語を説明する",
    body: `
      <p class="lede">二つ目の手がかりは語の外側にあります。「网购达人 はどんな意味だと考えられるか」のような問いの答えは、その前の文にあります。</p>
      <p>Atlas 用に書かれた次の記事を読みましょう（人物は架空です）：</p>
      ${passage(M.ARTICLE.lines, M.ARTICLE.title)}
      <p>図は、最後の文の新しい語（赤）を光らせます：${zh(M.ARTICLE.target)}。その前の文（青）が手がかりです。劉おばあさんはネットで食料品を買うことを覚え、今では近所の人たちに教えています。語の部品も一致します：${zh('网购')}（ネットショッピング）+ ${zh('达人')}（達人、名人）。つまり、${M.ARTICLE.guess}です。</p>
      <p>探すべき手がかりは三種類あります：</p>
      <ul>
        <li><b>説明</b>：次の文が意味を述べる（${zh('就是')}、${zh('也就是说')}：つまり）。</li>
        <li><b>対比</b>：${zh('以前……现在……')} や ${zh('可是')} が、その語が知っている何かの反対であることを示す。</li>
        <li><b>例</b>：${zh('比如')}（たとえば）がその事例を並べる。</li>
      </ul>
      <p>${zh('“网购达人”')} を囲む引用符も手がかりです。中国語の書き手は、新しい語や遊び心のある語を引用符に入れます。</p>`,
    cam: { target: [ST.context, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'article', look: {}, scene: 'context',
    fig: "その語と、それを説明する文",
  },
  {
    kicker: '4.4 · connecting sources', title: "記事とグラフ", sub: "どの行がどの主張を裏づけるか",
    body: `
      <p class="lede">Connect information within or across sources. In an Article and Chart set, at least one question asks which statement the chart supports, or what one source adds to the other.</p>
      <p>The chart (a hypothetical survey of ${M.LINK.n} adults in one city):</p>
      <table class="data">${M.LINK.rows.map(([z, en, v]) => row(zh(z), en, `${v}%`)).join('')}</table>
      <p>The article makes three claims. In the figure each claim (right) is tied in red to the row that supports it (left):</p>
      <ul>${M.LINK.claims.map(([z, en, r]) => `<li>${zh(z)}：${en}。${zh(M.LINK.rows[r][0])}、${M.LINK.rows[r][2]}%が裏づける。</li>`).join('')}</ul>
      <p>Two traps. A claim can be true and still have no row behind it (the article’s reasons, quotations and predictions are not in a chart). And watch the size words: ${zh('大部分', 'da4bu4fen5')} (most) needs more than half; ${zh('还不太普遍')} (not yet common) fits ${M.LINK.rows[2][2]}%, not ${M.LINK.rows[1][2]}%. Learn the comparisons the article uses: ${zh('A比B多得多')} (A is far more than B).</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 22, dist: 36 }, lit: 'link', look: {}, scene: 'link',
    fig: "各主張とその行を結ぶ",
  },
  {
    kicker: '4.5 · audio report', title: "音声レポート", sub: "新しい電車と、変化の二つの面",
    body: `
      <p class="lede">Audio Report is a listening task type: a news-style report, often with a voice from someone it affects. Connecting what the reporter says with what the speaker adds is connecting sources again.</p>
      ${say(M.REPORT, "レポートを聞く", 'report')}
      <p>The report (written for Atlas) is about a small city and the high-speed train, ${zh('高铁')}. The figure lays out the trip on a time strip: ${M.TRIP.before} hours by bus before (blue), ${M.TRIP.after} hour by train now (red).</p>
      <ul>
        <li>The reporter gives the facts: ${zh(`以前要坐${['零', '一', '两', '三', '四', '五'][M.TRIP.before]}个小时的汽车`)}, now ${zh('只要一个小时')}.</li>
        <li>The commuter gives the effect on one life: ${zh('现在每个周五晚上坐高铁回家')}.</li>
        <li>The last line turns: ${zh('不过')} (however) introduces a downside, a shopkeeper whose business is worse. The word ${zh('反而', "fan3'er2")} (on the contrary) signals the unexpected result.</li>
      </ul>
      <p>Questions on reports like this ask for the main idea, a detail, the speaker’s attitude, and what the last part adds. Listen for the turn words: ${zh('不过')}, ${zh('但是')}, ${zh('反而')}, ${zh('另外')}.</p>`,
    cam: { target: [ST.report - 2, 0.8, 0.4], az: 0, el: 40, dist: 34 }, lit: 'train', look: {}, scene: 'report',
    fig: "5時間、そして1時間",
  },
  {
    kicker: '4.6 · conversation', title: "会話", sub: "二つの声と、二人の一致点",
    body: `
      <p class="lede">会話は5種類ある聞き取り課題の一つで、二人が話します。たいていは生徒どうしです。誰が何を言うかを追わなければなりません。</p>
      ${say(M.TALK, "会話を聞く")}
      <p>二人のクラスメート（Atlas 用に作成）が、宿題を書いてくれる AI アプリについて話します。図は話し手を順に光らせ、いま話されている言葉（赤）を示します。</p>
      <ul>
        <li>小梅の経験：${zh('它写得很快，可是有好几个地方是错的')}：速いが、いくつも間違いがある。</li>
        <li>彼女の代わりのやり方：${zh('我只是用它帮我检查语法，作文还是自己写的')}：文法の確認にだけ使い、作文は自分で書く。</li>
        <li>もう一人の生徒の判断：${zh('既能学习，又不会被老师批评')}：学べるし、叱られることもない。${zh('既……又……')}（〜も〜も）が二つの利点をつなぎます。</li>
      </ul>
      <p>会話の問題はしばしば、誰かがどう感じているか、次に何をするかで終わります。ここでの態度は賛成で、${zh('这个办法不错')}（この方法はいい）で示されます。</p>`,
    cam: { target: [ST.talk, 1.2, 1.2], az: -10, el: 30, dist: 22 }, lit: 'turns', look: {}, scene: 'talk',
    fig: "順番に",
  },
  {
    kicker: '4.7 · promotional material', title: "広告は誰に向けたものか", sub: "読む人が、使う人とは限らない",
    body: `
      <p class="lede">Promotional Material asks for the audience and the purpose. In this ad, written for Atlas, the person who reads it and the person who uses the product are not the same.</p>
      ${passage(M.AD.lines)}
      <p>Line ${M.AD.audience + 1} (red) speaks to ${zh('您')}: ${zh(M.AD.lines[M.AD.audience])} (Your parents are getting older and you are not with them: can you be at ease?). The reader is the <b>buyer</b>, ${M.AD.buyer}; the watch is for the <b>user</b> (blue), ${M.AD.user}. The details prove it: ${zh('字大、声音大，老人一学就会')} (big characters, loud sound, older people learn it at once).</p>
      <p>Then the offer: a Spring Festival price of ${M.AD.price} yuan and ${zh('送给父母最好的礼物')}, the best gift for your parents. The ad sells on a perspective: grown children should look after their parents, even from far away.</p>
      <p>Note ${zh('一……就……')}: as soon as … (then) …: ${zh('一学就会')}, learn it and you can do it.</p>`,
    cam: { target: [ST.ad + 1.4, 1.8, 0.4], az: -8, el: 14, dist: 32 }, lit: 'people', look: {}, scene: 'ad',
    fig: "買い手と使い手",
  },
  {
    kicker: '4.8 · cohesive devices', title: "対で現れる接続詞", sub: "それぞれの節に一つずつ",
    body: `
      <p class="lede">Use a variety of cohesive devices. Both writing rubrics give a point for ‘a variety of cohesive devices’, and Chinese connectors often come in pairs, one in each clause.</p>
      <p>In the figure the two connectors (red) drop into place around the clauses (blue):</p>
      <table class="data">${M.GLUE.map(g => row(zh(g.s.join('，')), pinyin(g.py), g.en)).join('')}</table>
      <ul>
        <li>${zh('虽然')} needs its ${zh('但是')} (or ${zh('可是')}); English drops the ‘but’, Chinese keeps it.</li>
        <li>${zh('如果')} pairs with ${zh('就')}, which goes after the subject of the second clause: ${zh('如果明天下雨，我们就不去了')}.</li>
        <li>For the order of an email or a story: ${zh('首先', 'shou3xian1')} (first), ${zh('另外', 'ling4wai4')} (besides), ${zh('然后', 'ran2hou4')} (then), ${zh('总之', 'zong3zhi1')} (in short).</li>
      </ul>
      <p>The rubric counts variety. An email that joins every sentence with ${zh('然后')} has a cohesive device; one that uses ${zh('虽然……但是')}, ${zh('不但……而且')} and ${zh('另外')} has a variety.</p>`,
    cam: { target: [ST.glue, 0.8, 0.6], az: 0, el: 42, dist: 36 }, lit: 'glue', look: {}, scene: 'glue',
    fig: "二つの接続詞、二つの節",
  },
  {
    kicker: '4.9 · advice and idioms', title: "助言と、いくつかの決まり文句", sub: "メールが求めることを、自然に言う",
    body: `
      <p class="lede">Use examples to provide advice or information and to explain opinions. Many Email Response prompts ask for advice; the rubric rewards idiomatic and culturally relevant expressions.</p>
      <p>Ways to give advice, from friendly to careful:</p>
      <table class="data">${M.ADVICE.map(([z, en]) => row(zh(z), en)).join('')}</table>
      <p>Advice earns its point with an example or a reason: ${zh('我建议你先试用一个星期，因为很多应用第一个星期是免费的。')} (I suggest you try it for a week first, because many apps are free the first week.)</p>
      <p>A few set phrases, shown character by character in the figure:</p>
      <table class="data">${M.IDIOMS.map(i => row(zh(i.zh), pinyin(i.py), i.lit, i.en)).join('')}</table>
      <p>Use them where they fit, not to decorate: ${zh('骑自行车上学，又能锻炼身体，又能保护环境，真是一举两得。')} (Cycling to school is exercise and protects the environment: two gains from one action.) ${one('骑自行车上学，又能锻炼身体，又能保护环境，真是一举两得。')}</p>`,
    cam: { target: [ST.advice, 0.8, 0.6], az: 0, el: 40, dist: 26 }, lit: 'idiom', look: {}, scene: 'advice',
    fig: "成句を一文字ずつ",
  },
  {
    kicker: '4.10 · register', title: "友達に書く、校長先生に書く", sub: "同じお願いを、二つの距離で",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The Email Response is written to ‘a friend or member of the community’, and the rubric’s language-control row checks that the register fits.</p>
      <p>In the figure the distance is the register: close for a friend, far (red) for a principal.</p>
      <table class="data"><tr><th></th><th>to a friend</th><th>to a principal</th></tr>
        ${row('greeting', zh(M.REG.friend.to + M.REG.friend.hi), zh(M.REG.formal.to + M.REG.formal.hi))}
        ${row('asking', zh(M.REG.friend.ask), zh(M.REG.formal.ask))}
        ${row('closing', zh(M.REG.friend.bye), zh(M.REG.formal.bye))}</table>
      <ul>
        <li>${zh('您')} for the principal, ${zh('你')} for the friend, and keep it: switching between them in one email is a register slip.</li>
        <li>A title, not a name: ${zh('王校长')}, ${zh('李老师')}, ${zh('张阿姨')}. ${zh('尊敬的')} (respected) begins a formal letter.</li>
        <li>${zh('请问')} (may I ask) and ${zh('能否')} (whether it is possible) are the formal ways to ask; ${zh('能不能')} is the everyday one.</li>
        <li>${zh("此致　敬礼")} closes a formal letter (此致 on one line, 敬礼 on the next); ${zh('祝好')} or ${zh('祝你学习进步')} closes a friendly one.</li>
      </ul>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: 0, el: 28, dist: 26 }, lit: 'register', look: {}, scene: 'reg',
    fig: "友達には近く、校長先生には遠く",
  },
  {
    kicker: "試験 · メール返信", title: "メール返信", sub: "二つの依頼、二つの答え、8点",
    body: `
      <p class="lede">試験の問題4：友達または地域の人からのメールを読み、その<b>二つの</b>依頼の両方に答える返信を入力します。配点は全体の7.5%、${M.EMAIL.points} 点で、ストーリーの語りと合わせて30分です。</p>
      <p>練習用のメール（Atlas 用に作成）：</p>
      ${both([`发件人：${M.EMAIL.from}`, `邮件主题：${M.EMAIL.subject}`])}
      ${passage(M.EMAIL.lines)}
      <p>まず二つの依頼を見つけます：${zh('应该有哪些活动？')}（どんな活動をするか）と ${zh('你愿意帮什么忙？')}（どのように協力してくれるか）。図は答えの四つの部分を配り、二つの答えが赤です：</p>
      <ol>${M.EMAIL.parts.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>採点の項目：${M.EMAIL.rows.map(([r, n]) => `${r.toLowerCase()} ${n}`).join(', ')}。内容の展開は、二つの依頼の両方に関連する詳細で答えたときだけ3点です。一つだけうまく答えれば2点です。構成にはあいさつと結びが必要です。言語コントロールにはレジスターも含まれます。これは先生宛てなので、${zh('赵老师，您好！')}。</p>
      <p>2分で計画し、約20分で書き、残りの時間で、ピンインの候補から間違って選んだ文字（${zh('在')} を ${zh('再')} に、${zh('的')} を ${zh('得')} に）がないかを確認します。</p>`,
    cam: { target: [ST.email, 0.6, -0.4], az: -6, el: 50, dist: 24 }, lit: 'email', look: {}, scene: 'email',
    fig: "あいさつ、二つの答え、結び",
  },
  {
    kicker: "試験 · 自由記述", title: "自由記述セクション", sub: "4つの課題で得点の半分",
    body: `
      <p class="lede">セクション I は4つの問題で、配点は全体の50%、40分から45分です。図は各問題を配点の割合の棒で立てます。ここでいちばん正確に練習できるのは、二つの書く課題です。</p>
      <table class="data"><tr><th>問題</th><th>パート</th><th>配点の割合</th><th>時間</th></tr>${M.FRQ.map(f => row(f.q, f.part, `${f.share}%`, f.time)).join('')}</table>
      <ul>
        <li><b>プロジェクトの発表</b>と<b>プロジェクトの質疑応答</b>は、授業のプロジェクトから出されます。1月に発表されたテーマを調べ、個人用プロジェクト参考メモ（試験当日に手元にあります）にまとめます。</li>
        <li><b>ストーリーの語り</b>は4枚の絵の物語を語るもの（前の章で扱いました）、<b>メール返信</b>は二つの依頼に答えるものです（前のページ）。</li>
        <li>書く課題は、簡体字か繁体字で入力します。ピンインを打って正しい文字を選ぶ練習をしましょう。CED は、生徒が「入力と、目的の文字の見分けを練習し続ける」ことを勧めています。</li>
      </ul>`,
    cam: { target: [ST.exam, 2, 0], az: -8, el: 18, dist: 30 }, lit: 'frq', look: {}, scene: 'exam',
    fig: "四つの自由記述課題",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  ...Object.fromEntries(M.FOUR.map((f, i) => [`f${i}`, { text: `${f.en}：${f.zh}、中国の学校で教える四大発明（四大发明）の一つ。`, facts: () => [['pinyin', pinyin(f.py)]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}：${p.zh}（${pinyin(p.py)}）。`, facts: () => [['here', p.eg]] }])),
  word: { text: "二つの文字がそれぞれの意味を持ち、一つの語になる。", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.word, `${pinyin(w.py)}: ${w.en}`], ['parts', w.parts.map(p => `${p[0]} ${p[1]}`).join(' + ')]]; } },
  article: { text: "Atlas 用に書いた記事。新しい語は最後の文にあり、その前の文がそれを説明する。", facts: () => [[M.ARTICLE.target, M.ARTICLE.guess]] },
  link: { text: `グラフ（成人 ${M.LINK.n} 人への架空のアンケート）と記事の主張。それぞれ、裏づける行に結ばれている。`, facts: () => M.LINK.rows.map(([z, en, v]) => [en, `${v}%`]) },
  trip: { text: "小さな都市から省都への旅。高速列車の前と後（Atlas 用に作成）。", facts: () => [["バスで", `${M.TRIP.before} h`], ["電車で", `${M.TRIP.after} h`]] },
  train: { text: "同じ旅を高速列車で。", facts: () => [['saved', `${M.TRIP.before - M.TRIP.after} h`]] },
  radio: { text: "音声資料：記者と通勤者、Atlas 用に作成。", facts: () => [['lines', `${M.REPORT.length}`]] },
  speakers: { text: "Atlas用に書き下ろした会話の中の2人のクラスメート。話している方が光ります。", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [['speaking', M.TALK[k][0] === 'A' ? "クラスメート" : "Xiaomei"]]; } },
  turns: { text: "会話の言葉を順に。いま話されているものは赤。", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [[`line ${k + 1}`, M.TALK[k][1]]]; } },
  ad: { text: "Atlas 用に書いた広告：年配の親のためのスマートウォッチ。成人した子どもに呼びかける。", facts: () => [['price', `${M.AD.price} yuan`]] },
  people: { text: "広告を読むのは買い手、時計を着けるのは使い手。", facts: () => [['buyer', M.AD.buyer], ['user', M.AD.user]] },
  glue: { text: "対になる接続詞：それぞれの節に一つずつ。", facts: s => { const g = M.GLUE[M.glueU(M.U(s, 'glue')).k]; return [[`${g.a} … ${g.b}`, g.en]]; } },
  idiom: { text: "成句は、丸ごと覚える。", facts: s => { const i = M.IDIOMS[M.adviceU(M.U(s, 'advice')).k]; return [[i.zh, `${pinyin(i.py)}: ${i.en}`]]; } },
  register: { text: "距離としてのレジスター：友達には近く、校長先生には遠く。", facts: () => [['friend', `${M.REG.friend.hi} … ${M.REG.friend.bye}`], ['principal', `${M.REG.formal.hi} … ${M.REG.formal.bye}`]] },
  email: { text: "メール返信の四つの部分：あいさつ、二つの答え、結び。", facts: () => M.EMAIL.rows.map(([r, n]) => [r, `${n} points`]) },
  frq: { text: "セクション I、自由記述：プロジェクトに基づく話す課題が二つと、書く課題が二つ。", facts: () => M.FRQ.map(f => [f.q, `${f.share}%`]) },
};
