// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the ad, the column, the scripts) is written for Atlas,
// set inside lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves it
// alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's wording
// (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage } from '../hant.js';
import { listen } from '/ja/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "聞く") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const T = t => `<span lang="zh-Hant">${t}</span>`;
const H = t => `<span lang="zh-Hans">${t}</span>`;   // simplified alone, where the page sets the traditional beside it itself

export const PAGES = [
  {
    kicker: "第2章", title: "言語と文化", sub: "1つの言語、2つの字体、そしてことばの中にある文化",
    body: `
      <p class="lede">Unit 2 asks how a language and the culture that speaks it shape each other, and how both change.</p>
      <p>The CED’s essential questions:</p>
      <ul>${M.ESSENTIAL.map(([z, en]) => `<li>${zh(z)} ${en}</li>`).join('')}</ul>
      <p>The figure starts with the most visible change of all. Mainland China simplified hundreds of characters in the 1950s and 1960s, and Malaysia’s Chinese schools and Singapore (too small for this map’s tiles) write the simplified forms (red): ${H('汉字')}. Taiwan and Hong Kong (blue), and Macau, kept the traditional ones: ${T('漢字')}. It is one language either way, read aloud the same: hànzì, Chinese characters.</p>
      <p>The unit’s reading and listening practice four task types: Audio Report, Conversation, Article and Promotional Material, with two learning objectives, the <b>audience</b> a text is for and its <b>point of view, tone or attitude</b>. Its writing builds toward the Email Response and the Story Narration: register, idioms, organization and the written conventions of Chinese, its characters and punctuation.</p>
      <p>Characters come first, because they are the convention every written answer is read in.</p>`,
    cam: { target: [ST.map, 0, 0], az: 0, el: 64, dist: 72 }, lit: 'p0', look: {}, scene: 'map',
    fig: "それぞれの字体が書かれる場所",
  },
  {
    kicker: '2.1 · how characters are built', title: "2つの意味が3つ目を作る", sub: "会意文字",
    body: `
      <p class="lede">Use standard conventions of written language. In Chinese the first convention is the character itself, and characters are built from parts.</p>
      <p>A few characters put two meanings side by side to make a third. In the figure, two part tiles (red) slide together and the whole character (blue) rises:</p>
      <table class="data">${M.IDEO.map(c => row(zh(c.parts.join(' + ')), c.glosses.join(' + '), `= ${zh(c.ch)}`, pinyin(c.py), c.en)).join('')}</table>
      <p>A woman with a child is good; the sun and the moon together are bright; a person leaning on a tree is resting. These are the explanations the characters have been taught with for centuries, and they make good memory hooks, though they are not how most characters work (the next page).</p>
      <p>Parts change shape to fit: 人 (person) becomes ${zh('亻')} on the left of a character, 水 (water) becomes ${zh('氵')}, 心 (heart) becomes ${zh('忄')}. Knowing these left-hand forms lets you see the parts in a character you have never met.</p>`,
    cam: { target: [ST.build, 0.6, 0.6], az: 0, el: 48, dist: 18 }, lit: 'whole', look: {}, scene: 'build',
    fig: "2つの部品、1つの漢字",
  },
  {
    kicker: '2.2 · meaning and sound', title: "意味の部分と音の部分", sub: "形声文字",
    body: `
      <p class="lede">ほとんどの漢字（一般的な推定で80%以上）は、意味を示す部分である部首と、音を示す部分を組み合わせています。</p>
      <ul>${M.PHONO.map(c => `<li>${zh(c.ch)} ${pinyin(c.py)} (${c.en}) = ${H(c.rad)} (${c.radEn}) + ${H(c.snd)} (${pinyin(c.sndPy)}).</li>`).join('')}</ul>
      <p>${zh('妈')}では、音の部分は今もほとんど同じ音です（mǎ、mā）。${zh('河')}では変わってしまいました（kě、hé）。この手がかりは古く、その後の何世紀かで音が変わったのです。</p>
      <p>図は、音の部分${zh('青')} ${pinyin(M.QING.py)}（青）を共有する4つの漢字を並べ、部首（赤）を順に光らせます。</p>
      <table class="data">${M.QING.rows.map(r => row(`${H(r.rad)} + ${H('青')}`, r.radEn, `= ${zh(r.ch)}`, pinyin(r.py), r.en)).join('')}</table>
      <p>4つとも声調は違っても qing と読み、部首が分野を教えてくれます。澄んだは水、晴れは太陽、招くは言葉、気持ちは心です。辞書は部首順に並んでいます（1716年の康熙字典は${M.COMMON.radicals}の部首を使いました）。1988年の常用字の表は、常用字${M.COMMON.common.toLocaleString('en-US')}字と次常用字${M.COMMON.less.toLocaleString('en-US')}字を挙げています。</p>
      <p>試験では入力するので、漢字は書かずに選びますが、選ぶ一覧の中で${zh('请')}と${zh('情')}を見分けるのは、部品です。</p>
    `,
    cam: { target: [ST.sound + 0.6, 0.6, 0], az: 0, el: 56, dist: 34 }, lit: 'q2', look: {}, scene: 'sound',
    fig: "1つの音の部分、4つの部首",
  },
  {
    kicker: '2.3 · simplified and traditional', title: "簡体字と繁体字", sub: "部品を1つ変えれば、それを含む漢字すべてが変わる",
    body: `
      <p class="lede">簡略化は、漢字を1つずつ描き直したわけではありません。多くは部品を簡略化し、その部品を含むすべての漢字がそれに伴って変わりました。</p>
      <p>図では、繁体字の部品（青）が、それが変わった簡体字の形（赤）の隣に並びます。</p>
      <table class="data">${M.SIMP.map(r => row(`${T(r.trad)} → ${H(r.simp)}`, r.en, r.eg.map(e => `${T(e[0])} → ${H(e[1])} ${pinyin(e[2])}, ${e[3]}`).join('<br>'))).join('')}</table>
      <p>だから、${T('言')} → ${H('讠')}を知れば、${T('說話')}を${H('说话')}、${T('請')}を${H('请')}と読めます。よく使われる多くの漢字は、まったく変わりませんでした。${zh('人')}、${zh('大')}、${zh('中')}、${zh('好')}、${zh('家')}。</p>
      <p>試験が求めること：</p>
      <ul>
        <li>読解も音声も、すべての原稿は両方の字体で示されます。習った方を読みましょう。</li>
        <li>どちらで書いてもよいですが、1つに統一しましょう。${H('说')}と${T('話')}が混ざった答えは、書き言葉の決まりの管理が雑だと読まれます。</li>
        <li>この本では、どの本文でも、繁体字の形を開いて比べられます。</li>
      </ul>
    `,
    cam: { target: [ST.simp + 1.4, 0.6, 0], az: 0, el: 56, dist: 28 }, lit: 's0', look: {}, scene: 'simp',
    fig: "部品の、前と後",
  },
  {
    kicker: '2.4 · intended audience', title: "だれに向けたものか", sub: "宣伝資料と、その読み手",
    body: `
      <p class="lede">Determine the intended audience. Promotional Material (an ad, a flyer, a web page that invites or sells) usually says who it wants, if you read the small lines.</p>
      <p>This ad was written for Atlas (the camp is hypothetical):</p>
      ${passage(M.AD.lines)}
      <p>The audience lines are lit red: line 2, ${zh('你是在海外长大的华裔青少年吗？')} (Are you a teenager of Chinese descent who grew up abroad?), and line 4: students aged ${M.AD.ages[0]} to ${M.AD.ages[1]} who speak a little Chinese. ${zh('寻根', 'xun2gen1')}, ‘seeking roots’, in the title says the same thing in two characters.</p>
      <p>Audience questions on the exam read like this: ‘For whom is the advertisement intended?’ The wrong choices are people the ad mentions without addressing (the parents whose hometown it is) or people near the audience (any student of Chinese; adult travellers). Read the details as a reader would act on them: ${M.AD.fee.toLocaleString('en-US')} yuan, airfare not included, sign up by May 1.</p>
      <p>A cultural reference to explain, as the CED asks: ${zh('粽子', 'zong4zi5')} are sticky-rice parcels wrapped in leaves, made for the Dragon Boat Festival, ${zh('端午节')}. ${zh('欲报从速')} is a set phrase of ads: if you want to sign up, hurry.</p>`,
    cam: { target: [ST.read - 5, 2.6, 0], az: -6, el: 8, dist: 20 }, lit: 'ad', look: {}, scene: 'read',
    fig: "読み手を示す行",
  },
  {
    kicker: '2.5 · point of view and tone', title: "筆者は何を考えているか", sub: "記事：1つの見方を述べ、もう1つで答える",
    body: `
      <p class="lede">Determine the point of view, perspective, tone or attitude. Opinion pieces often state someone else’s view first, then turn.</p>
      <p>This column was written for Atlas:</p>
      ${passage(M.COLUMN.lines, M.COLUMN.title)}
      <p>Sentence ${M.COLUMN.other[0] + 1} (blue) is the parents’ worry: that online language makes children’s essays careless. Sentence ${M.COLUMN.own[0] + 1}, ${zh('我却不这么看')} (but I don’t see it that way), is the turn, and everything after it (red) is the writer’s own view: language is alive, and online words can make Chinese livelier, as long as students know which words suit which occasion.</p>
      <p>Words that signal the turn: ${zh('却', 'que4')}, ${zh('但是', 'dan4shi4')}, ${zh('不过', 'bu2guo4')}, ${zh('其实', 'qi2shi2')} (actually). Words that set the tone: ${zh('担心')} (worried), ${zh('支持')} (support), ${zh('反对')} (oppose), ${zh('怀疑')} (doubtful), ${zh('乐观')} (optimistic).</p>
      <p>On the exam the question is in English (‘What is the writer’s attitude toward online language?’) and the choices are words like supportive, critical, worried, indifferent. The key is the writer’s view, not a view the writer reports.</p>`,
    cam: { target: [ST.read + 5, 2.6, 0], az: 6, el: 8, dist: 20 }, lit: 'column', look: {}, scene: 'read',
    fig: "転換と、その後の見方",
  },
  {
    kicker: '2.6 · conversation', title: "会話", sub: "態度を聞き取る：対聯と逆さまの福",
    body: `
      <p class="lede">会話は聞き取りの出題形式です。2人が話し、設問は、何についてか、それぞれが何を言っているか、どう感じているかを問います。</p>
      <p>春節の1週間前の2人の生徒の会話を聞きましょう（Atlas用に書き下ろし）：</p>
      ${say(M.TALK, "会話を聞く")}
      <p>図は、2人が何について話しているかを示します。${zh('春联', 'chun1lian2')}は対聯で、赤い紙に書いた、吉祥の願いを込めた対になる2行を、戸口の両側に貼り、上には横批${zh('横批', 'heng2pi1')}を掲げます。さらに「福」の一字${zh('福', 'fu2')}（幸運）を逆さまに貼ります。女の子が説明する語呂合わせで、${zh('倒', 'dao4')}（逆さま）は${zh('到', 'dao4')}（到着する）と同じ響きなので、「福が逆さま」は「幸運が到着した」と同じように聞こえます。</p>
      <p>態度は小さなことばに表れます。マークは自分の書道について謙遜し（${zh('写得不好看')}）、ほっとして意気込み（${zh('太好了！')}）、知ってうれしく思っています（${zh('原来是这样！')}：なるほど、そういうことか！）。CEDの会話についての助言：聞く前に各設問が何を問うかを知っておくと、細部が通り過ぎるときに捉えられます。</p>
    `,
    cam: { target: [ST.door, 3.2, 0], az: -10, el: 10, dist: 22 }, lit: 'fu', look: {}, scene: 'door',
    fig: "対聯と、ひっくり返った福",
  },
  {
    kicker: '2.7 · audio report', title: "音声レポート", sub: "ピンイン入力と、書き方を忘れること",
    body: `
      <p class="lede">Audio Report is the other listening task type of this unit: a news-style report, often with a voice or two besides the reporter.</p>
      <p>Listen (written for Atlas; the survey is hypothetical):</p>
      ${say(M.REPORT, "レポートを聞く", 'report')}
      <p>The figure shows how most people now write Chinese: they type the pinyin (blue), without tones, and pick the character from a list of everything with that sound. Typing ${M.INPUT.py} offers ${M.INPUT.cands.map(c => zh(c)).join(' ')}; to write ${zh(M.INPUT.word)} you pick ${zh(M.INPUT.cands[M.INPUT.want])} (red).</p>
      <p>The report’s topic is a side effect: ${zh('提笔忘字', "ti2 bi3 wang4 zi4")}, picking up a pen and forgetting a character. The question ‘What does 提笔忘字 most likely mean?’ is answered from the report’s own explanation (working out words from context), which follows it at once: ${zh('拿起笔来，却想不起一个常用字怎么写')}.</p>
      <p>Points of view: the student admits it happens to him; the teacher is not too worried (${zh('不必太担心')}). For the exam, the same skill: you type your Story Narration and Email Response this way, so read the candidate list with care, and reread for the right character with the right sound.</p>`,
    cam: { target: [ST.input, 0.6, 0], az: 0, el: 50, dist: 18 }, lit: 'cands', look: {}, scene: 'input',
    fig: "qing と入力し、请を選ぶ",
  },
  {
    kicker: '2.8 · register', title: "あなたとあなた", sub: "你、您、そして人を呼ぶ肩書き",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. Chinese marks respect in the pronoun and, even more, in how you name someone.</p>
      <p>The figure sets a distance for each person you speak to: close for an equal, wide (red) for someone older or in authority:</p>
      <table class="data">${M.REG.map(r => row(r.to, zh(r.zh), r.formal ? "您：敬意をこめて" : "你：ふつう")).join('')}</table>
      <ul>
        <li>${zh('您', 'nin2')} is the respectful you: for teachers, a friend’s parents, older people, customers. ${zh('你', 'ni3')} is for friends, classmates and anyone younger.</li>
        <li>Address people by title, not by given name. A teacher is surname + ${zh('老师')}; a man you don’t know well, surname + ${zh('先生')}.</li>
        <li>Children call their parents’ friends ${zh('叔叔')} and ${zh('阿姨')}, as if family (Chapter 1).</li>
      </ul>
      <table class="data">${M.TITLES.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <p>On the Email Response, the writer sets the register: a reply to a principal takes ${zh('您')} and a formal closing; a reply to a friend takes ${zh('你')}. The rubric’s language-control row checks that you keep it the whole way through. ${one('王老师，您好！谢谢您的帮助。', "聞く：先生に")}</p>`,
    cam: { target: [ST.register, 1.6, 0], az: 0, el: 20, dist: 22 }, lit: 'register', look: {}, scene: 'register',
    fig: "呼びかけの中の距離",
  },
  {
    kicker: '2.9 · idioms', title: "四字熟語", sub: "成语：4字に込めた物語",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Chinese has thousands of ${zh('成语', 'cheng2yu3')}, set phrases, mostly of four characters, many from classical stories.</p>
      <p>The figure glosses each character in turn (red), then gives the meaning of the whole (blue). The whole is rarely the sum:</p>
      <table class="data">${M.IDIOMS.map(i => row(zh(i.zh), pinyin(i.py), i.gl.join(' · '), i.en)).join('')}</table>
      <ul>${M.IDIOMS.filter(i => i.src).map(i => `<li>${zh(i.zh)}：『${i.src}』より。</li>`).join('')}</ul>
      <p>The rubrics for the Story Narration and the Email Response list ‘culturally relevant expressions’ under language control: one well-placed idiom shows range. Use one you are sure of, in the right place: ${zh('我们去中国的时候要入乡随俗。')} (When we go to China we should follow local customs.) ${zh('骑自行车上学，又能锻炼身体，又能保护环境，真是一举两得。')} (Cycling to school is exercise and good for the environment: two gains in one.)</p>`,
    cam: { target: [ST.idiom, 0.4, 0.8], az: 0, el: 48, dist: 20 }, lit: 'idiom', look: {}, scene: 'idiom',
    fig: "1字ずつ、そして全体",
  },
  {
    kicker: '2.10 · punctuation', title: "中国語の句読点", sub: "全角の記号と、英語にない2つ",
    body: `
      <p class="lede">Punctuation counts among the written conventions. Chinese marks each take a full character’s space, and two have no English equal.</p>
      <p>${zh(M.PUNCT.tokens.join(''))} I like <i>Journey to the West</i>, <i>Dream of the Red Chamber</i> and <i>Water Margin</i> best. The figure raises its marks (red) one kind at a time:</p>
      <table class="data">${M.LIST.map(([m, z, en]) => row(zh(m), zh(z), en)).join('')}</table>
      <ul>
        <li>The <b>enumeration comma</b> ${zh('、')} separates items in a list; the ordinary comma ${zh('，')} separates clauses.</li>
        <li><b>Title marks</b> ${zh('《》')} go round the name of a book, film, song or newspaper, where English uses italics.</li>
        <li>The full stop is a small circle, ${zh('。')}, not a dot.</li>
      </ul>
      <p>When you type, the Chinese input method gives you these marks; switching to English mid-sentence gives you a narrow comma and a dot. Graders read a response with no punctuation, or with English marks throughout, as weaker control of written conventions.</p>`,
    cam: { target: [ST.punct, 0.4, 0.8], az: 0, el: 48, dist: 46 }, lit: 'punct', look: {}, scene: 'punct',
    fig: "記号を、種類ごとに1つずつ",
  },
  {
    kicker: '2.11 · the email', title: "メールの各部分", sub: "呼びかけ、書き出し、本文、結び、署名",
    body: `
      <p class="lede">The Email Response asks you to reply to an email from a friend or a member of the community. The parts of a Chinese email are fixed, and the rubric’s organization row looks for them: a top score includes ‘a greeting and closing’.</p>
      <p>The figure deals them out in order (red is the part being set):</p>
      <table class="data">${M.EMAIL.map(e => row(e.part, zh(e.zh), e.en)).join('')}</table>
      <p>Two registers, the same frame:</p>
      <ul>
        <li>To a teacher: ${zh('王老师：')} / ${zh('您好！')} … ${zh('此致')} on one line, ${zh('敬礼')} on the next, then ${zh("学生 马克")}. 此致敬礼 is the formal ‘respectfully yours’.</li>
        <li>To a friend: ${zh('小美：')} / ${zh('你好！')} … ${zh('祝好！')} or ${zh('祝你快乐！')}, then your name.</li>
      </ul>
      <p>Organization inside the body counts too: open by responding to the email (${zh('谢谢你的邮件')}, ${zh('收到你的邮件很高兴')}), answer each question in its own paragraph, and link them (${zh('另外')}, besides; ${zh('首先')}, first). Chapter 4 practises the whole task.</p>`,
    cam: { target: [ST.email, 0.6, 0], az: -10, el: 56, dist: 24 }, lit: 'email', look: {}, scene: 'email',
    fig: "メールを部分ごとに",
  },
  {
    kicker: "試験 · 書く部分", title: "2つの書く課題", sub: "ストーリー・ナレーションとメール返信、30分",
    body: `
      <p class="lede">自由記述のパートBは、入力する2つの課題に${M.WRITING.minutes}分で、それぞれ試験の${M.WRITING.story.weight}%、${M.WRITING.story.points}点満点で採点されます。</p>
      <table class="data"><tr><th>課題</th><th>やること</th><th>採点基準の項目</th></tr>
        ${row("物語の描写", "4枚の絵が示す物語を、その順に、授業の課題として語る", M.WRITING.story.rows.map(([n, p]) => `${n} ${p}`).join(' · '))}
        ${row("メールの返信", "メールに返事を書き、2つの依頼の両方に答える", M.WRITING.email.rows.map(([n, p]) => `${n} ${p}`).join(' · '))}</table>
      <p>この単元の技能が各項目に加えるもの：</p>
      <ul>
        <li><b>言語管理</b>（3点）：幅広い語彙と構文、「文化的にふさわしい表現」（慣用句、決まり文句）、正しい漢字、中国語の句読点、そしてメールでは書き手にふさわしい文体。</li>
        <li><b>構成</b>（2点）：物語の始まり・中・終わりが、つなぎことば（${zh('先')}、${zh('然后')}、${zh('后来')}、${zh('最后')}）で結ばれていること。メールの呼びかけと結び、そして順に並んだ答え。</li>
        <li><b>展開</b>（3点）：すべての絵を、細部や会話とともに使うこと。2つの依頼の両方に、細部や例を添えて答えること。</li>
      </ul>
      <p>時間はほぼ半分ずつに分け、入力一覧から選んだ誤った漢字がないか、2分を残して読み直しましょう。</p>
    `,
    cam: { target: [ST.write, 0.6, 0.4], az: -8, el: 46, dist: 34 }, lit: 'reply', look: {}, scene: 'write',
    fig: "4枚の絵と1通のメール",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "東アジアと東南アジア。同じ言語が、中国本土、シンガポール、マレーシアでは簡体字で、台湾、香港、マカオでは繁体字で書かれます。", facts: () => [['simplified', "中国本土、シンガポール、マレーシア"], ['traditional', "台湾、香港、マカオ"]] },
  ...Object.fromEntries(M.SCRIPTS.map((p, i) => [`p${i}`, { text: `${p.name}（${p.zh}）は${p.script}の漢字で書きます。`, facts: () => [['characters', p.script === 'simplified' ? '汉字' : '漢字']] }])),
  parts: { text: "2つの部品：それぞれが漢字、またはその一形で、独自の意味を持つ。", facts: s => { const c = M.IDEO[M.turn(s, 'build', M.IDEO.length).k]; return [[c.parts.join(' + '), c.glosses.join(' + ')]]; } },
  whole: { text: "2つの意味が合わさってできる漢字。", facts: s => { const c = M.IDEO[M.turn(s, 'build', M.IDEO.length).k]; return [[c.ch, `${pinyin(c.py)}: ${c.en}`]]; } },
  ...Object.fromEntries(M.QING.rows.map((r, i) => [`q${i}`, { text: `${r.ch}＝${r.rad}（${r.radEn}）＋青：部首が分野を、青が音を表す。`, facts: () => [['reading', pinyin(r.py)], ['meaning', r.en]] }])),
  ...Object.fromEntries(M.SIMP.map((r, i) => [`s${i}`, { text: `部品${r.trad}（${r.en}）は${r.simp}に簡略化され、それを含むすべての漢字も変わった。`, facts: () => r.eg.map(e => [`${e[0]} → ${e[1]}`, e[3]]) }])),
  ad: { text: "Atlas用に書き下ろした広告：宣伝資料。読み手は2行目と4行目に書かれている。", facts: () => [['ages', `${M.AD.ages[0]}–${M.AD.ages[1]}`], ['fee', `${M.AD.fee.toLocaleString('en-US')} yuan`]] },
  column: { text: "Atlas用に書き下ろしたオピニオンコラム：まず別の見方（青）、そして転換と筆者自身の見方（赤）。", facts: () => [["転換点", M.COLUMN.lines[M.COLUMN.own[0]]]] },
  door: { text: "春節の戸口。", facts: () => [["会話の中の行", `${M.TALK.length}`]] },
  couplets: { text: "春節の対聯（春联）：赤い紙に書いた、願いを込めた対になる2行を戸口の両側に貼り、上に横批（横批）を掲げる。", facts: () => [['pieces', '3']] },
  fu: { text: "福（幸運）を逆さまに貼る：倒（逆さま）と到（到着する）はどちらも dào なので、福倒了は福到了と同じ響き。", facts: s => [['now', M.doorU(M.U(s, 'door')).fu > 0.5 ? "上下が逆" : 'upright']] },
  typed: { text: "声調なしで入力したピンイン：入力方式は、その音を持つすべての漢字を示す。", facts: () => [['typed', M.INPUT.py]] },
  cands: { text: "qing の候補。書き手は意味で選ぶ。", facts: () => [['wanted', `${M.INPUT.cands[M.INPUT.want]} in ${M.INPUT.word}`]] },
  register: { text: "距離としての文体：你なら近く、您なら遠く。", facts: s => { const r = M.REG[M.turn(s, 'register', M.REG.length).k]; return [['to', r.to], ['greeting', r.zh]]; } },
  idiom: { text: "四字熟語を、1字ずつ解説する。全体の意味は、部分の和にはほとんどならない。", facts: s => { const i = M.IDIOMS[M.turn(s, 'idiom', M.IDIOMS.length).k]; return [[i.zh, i.en]]; } },
  punct: { text: "全角の記号をつけた1つの文。", facts: s => { const m = M.PUNCT.marks[M.PUNCT.order[M.turn(s, 'punct', M.PUNCT.order.length).k]]; return [[m[0], m[2]]]; } },
  email: { text: "中国語のメールの各部分を、順に。", facts: s => { const g = M.emailU(M.U(s, 'email')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['part', k < 0 ? "まだなし" : `${M.EMAIL[k].part}: ${M.EMAIL[k].zh}`]]; } },
  story: { text: "ストーリー・ナレーション：4枚の絵を、その順に1つの物語として語る。", facts: () => [['points', `${M.WRITING.story.points}`], ['weight', `${M.WRITING.story.weight}%`]] },
  reply: { text: "メール返信：書き手にふさわしい文体で、2つの依頼の両方に答える返事。", facts: () => [['points', `${M.WRITING.email.points}`], ['weight', `${M.WRITING.email.weight}%`]] },
};
