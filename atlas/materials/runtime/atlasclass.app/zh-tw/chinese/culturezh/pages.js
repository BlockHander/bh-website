// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the ad, the column, the scripts) is written for Atlas,
// set inside lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves it
// alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's wording
// (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage } from '../hant.js';
import { listen } from '/zh-tw/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "聽") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const T = t => `<span lang="zh-Hant">${t}</span>`;
const H = t => `<span lang="zh-Hans">${t}</span>`;   // simplified alone, where the page sets the traditional beside it itself

export const PAGES = [
  {
    kicker: "第2章", title: "語言與文化", sub: "一種語言，兩種字體，以及字詞裡的文化",
    body: `
      <p class="lede">Unit 2 asks how a language and the culture that speaks it shape each other, and how both change.</p>
      <p>The CED’s essential questions:</p>
      <ul>${M.ESSENTIAL.map(([z, en]) => `<li>${zh(z)} ${en}</li>`).join('')}</ul>
      <p>The figure starts with the most visible change of all. Mainland China simplified hundreds of characters in the 1950s and 1960s, and Malaysia’s Chinese schools and Singapore (too small for this map’s tiles) write the simplified forms (red): ${H('汉字')}. Taiwan and Hong Kong (blue), and Macau, kept the traditional ones: ${T('漢字')}. It is one language either way, read aloud the same: hànzì, Chinese characters.</p>
      <p>The unit’s reading and listening practice four task types: Audio Report, Conversation, Article and Promotional Material, with two learning objectives, the <b>audience</b> a text is for and its <b>point of view, tone or attitude</b>. Its writing builds toward the Email Response and the Story Narration: register, idioms, organization and the written conventions of Chinese, its characters and punctuation.</p>
      <p>Characters come first, because they are the convention every written answer is read in.</p>`,
    cam: { target: [ST.map, 0, 0], az: 0, el: 64, dist: 72 }, lit: 'p0', look: {}, scene: 'map',
    fig: "各種字體書寫的地方",
  },
  {
    kicker: '2.1 · how characters are built', title: "兩個意思合成第三個", sub: "會意字",
    body: `
      <p class="lede">Use standard conventions of written language. In Chinese the first convention is the character itself, and characters are built from parts.</p>
      <p>A few characters put two meanings side by side to make a third. In the figure, two part tiles (red) slide together and the whole character (blue) rises:</p>
      <table class="data">${M.IDEO.map(c => row(zh(c.parts.join(' + ')), c.glosses.join(' + '), `= ${zh(c.ch)}`, pinyin(c.py), c.en)).join('')}</table>
      <p>A woman with a child is good; the sun and the moon together are bright; a person leaning on a tree is resting. These are the explanations the characters have been taught with for centuries, and they make good memory hooks, though they are not how most characters work (the next page).</p>
      <p>Parts change shape to fit: 人 (person) becomes ${zh('亻')} on the left of a character, 水 (water) becomes ${zh('氵')}, 心 (heart) becomes ${zh('忄')}. Knowing these left-hand forms lets you see the parts in a character you have never met.</p>`,
    cam: { target: [ST.build, 0.6, 0.6], az: 0, el: 48, dist: 18 }, lit: 'whole', look: {}, scene: 'build',
    fig: "兩個部件，一個字",
  },
  {
    kicker: '2.2 · meaning and sound', title: "義旁與聲旁", sub: "形聲字",
    body: `
      <p class="lede">大多數字（依一般估計超過 80%）把暗示意義的部件，也就是部首，與暗示聲音的部件結合在一起。</p>
      <ul>${M.PHONO.map(c => `<li>${zh(c.ch)} ${pinyin(c.py)} (${c.en}) = ${H(c.rad)} (${c.radEn}) + ${H(c.snd)} (${pinyin(c.sndPy)}).</li>`).join('')}</ul>
      <p>在 ${zh('妈')} 中，聲旁的讀音仍幾乎相同（mǎ、mā）。在 ${zh('河')} 中，它已經漂移（kě、hé）：這個提示很古老，而此後幾個世紀中，讀音已經改變了。</p>
      <p>圖把共用同一個聲旁 ${zh('青')} ${pinyin(M.QING.py)}（藍）的四個字排成一列，並依序亮起每個部首（紅色）：</p>
      <table class="data">${M.QING.rows.map(r => row(`${H(r.rad)} + ${H('青')}`, r.radEn, `= ${zh(r.ch)}`, pinyin(r.py), r.en)).join('')}</table>
      <p>四個字都念 qing，只是聲調不同，部首告訴你它屬於哪個領域：清澈屬水，晴朗屬日，邀請屬言，感情屬心。字典依部首排序（1716 年的《康熙字典》用了 ${M.COMMON.radicals} 個）。1988 年一份常用字表列出 ${M.COMMON.common.toLocaleString('en-US')} 個常用字和 ${M.COMMON.less.toLocaleString('en-US')} 個次常用字。</p>
      <p>考試時你是打字，所以是從候選字中挑選字，而不是畫出字，但部件正是讓你在所選的清單中分辨 ${zh('请')} 與 ${zh('情')} 的方法。</p>`,
    cam: { target: [ST.sound + 0.6, 0.6, 0], az: 0, el: 56, dist: 34 }, lit: 'q2', look: {}, scene: 'sound',
    fig: "一個聲旁，四個部首",
  },
  {
    kicker: '2.3 · simplified and traditional', title: "簡體與繁體", sub: "改變一個部件，所有含有它的字都跟著改變",
    body: `
      <p class="lede">簡化並不是一個字一個字重畫。大部分是簡化一個部件，所有用這個部件構成的字就跟著改變。</p>
      <p>圖中，每個繁體部件（藍色）旁邊是它變成的簡體字形（紅色）：</p>
      <table class="data">${M.SIMP.map(r => row(`${T(r.trad)} → ${H(r.simp)}`, r.en, r.eg.map(e => `${T(e[0])} → ${H(e[1])} ${pinyin(e[2])}, ${e[3]}`).join('<br>'))).join('')}</table>
      <p>所以一旦知道 ${T('言')} → ${H('讠')}，你就能把 ${T('說話')} 讀成 ${H('说话')}，把 ${T('請')} 讀成 ${H('请')}。許多常用字完全沒有改變：${zh('人')}、${zh('大')}、${zh('中')}、${zh('好')}、${zh('家')}。</p>
      <p>考試會問什麼：</p>
      <ul>
        <li>每一篇閱讀與音訊文稿都兩種字體並列；讀你學過的那一種。</li>
        <li>用哪一種寫都可以，但要保持同一種：混用 ${H('说')} 和 ${T('話')} 的答案，讀起來像是對書寫慣例掌控草率。</li>
        <li>在本書中，打開任何閱讀文本下的繁體版本，就可以比較。</li>
      </ul>`,
    cam: { target: [ST.simp + 1.4, 0.6, 0], az: 0, el: 56, dist: 28 }, lit: 's0', look: {}, scene: 'simp',
    fig: "一個部件，改變前與改變後",
  },
  {
    kicker: '2.4 · intended audience', title: "這是寫給誰的？", sub: "宣傳資料與它的對象",
    body: `
      <p class="lede">Determine the intended audience. Promotional Material (an ad, a flyer, a web page that invites or sells) usually says who it wants, if you read the small lines.</p>
      <p>This ad was written for Atlas (the camp is hypothetical):</p>
      ${passage(M.AD.lines)}
      <p>The audience lines are lit red: line 2, ${zh('你是在海外长大的华裔青少年吗？')} (Are you a teenager of Chinese descent who grew up abroad?), and line 4: students aged ${M.AD.ages[0]} to ${M.AD.ages[1]} who speak a little Chinese. ${zh('寻根', 'xun2gen1')}, ‘seeking roots’, in the title says the same thing in two characters.</p>
      <p>Audience questions on the exam read like this: ‘For whom is the advertisement intended?’ The wrong choices are people the ad mentions without addressing (the parents whose hometown it is) or people near the audience (any student of Chinese; adult travellers). Read the details as a reader would act on them: ${M.AD.fee.toLocaleString('en-US')} yuan, airfare not included, sign up by May 1.</p>
      <p>A cultural reference to explain, as the CED asks: ${zh('粽子', 'zong4zi5')} are sticky-rice parcels wrapped in leaves, made for the Dragon Boat Festival, ${zh('端午节')}. ${zh('欲报从速')} is a set phrase of ads: if you want to sign up, hurry.</p>`,
    cam: { target: [ST.read - 5, 2.6, 0], az: -6, el: 8, dist: 20 }, lit: 'ad', look: {}, scene: 'read',
    fig: "點出讀者的句子",
  },
  {
    kicker: '2.5 · point of view and tone', title: "作者怎麼想？", sub: "一篇文章：陳述一種看法，再回應另一種",
    body: `
      <p class="lede">Determine the point of view, perspective, tone or attitude. Opinion pieces often state someone else’s view first, then turn.</p>
      <p>This column was written for Atlas:</p>
      ${passage(M.COLUMN.lines, M.COLUMN.title)}
      <p>Sentence ${M.COLUMN.other[0] + 1} (blue) is the parents’ worry: that online language makes children’s essays careless. Sentence ${M.COLUMN.own[0] + 1}, ${zh('我却不这么看')} (but I don’t see it that way), is the turn, and everything after it (red) is the writer’s own view: language is alive, and online words can make Chinese livelier, as long as students know which words suit which occasion.</p>
      <p>Words that signal the turn: ${zh('却', 'que4')}, ${zh('但是', 'dan4shi4')}, ${zh('不过', 'bu2guo4')}, ${zh('其实', 'qi2shi2')} (actually). Words that set the tone: ${zh('担心')} (worried), ${zh('支持')} (support), ${zh('反对')} (oppose), ${zh('怀疑')} (doubtful), ${zh('乐观')} (optimistic).</p>
      <p>On the exam the question is in English (‘What is the writer’s attitude toward online language?’) and the choices are words like supportive, critical, worried, indifferent. The key is the writer’s view, not a view the writer reports.</p>`,
    cam: { target: [ST.read + 5, 2.6, 0], az: 6, el: 8, dist: 20 }, lit: 'column', look: {}, scene: 'read',
    fig: "轉折，與其後的看法",
  },
  {
    kicker: '2.6 · conversation', title: "一段對話", sub: "聽出態度：對聯與倒貼的福",
    body: `
      <p class="lede">對話是一種聽力題型：兩個人交談，題目問談的是什麼、各人說了什麼，以及他們的感受。</p>
      <p>聽兩位學生在春節前一週的對話（為 Atlas 撰寫）：</p>
      ${say(M.TALK, "聽這段對話")}
      <p>圖顯示他們正在談論的東西。${zh('春联', 'chun1lian2')} 是對聯：兩句相對的吉祥話寫在紅紙上，貼在門的兩邊，上方有橫批 ${zh('横批', 'heng2pi1')}。然後是單獨的 ${zh('福', 'fu2')} 字（好運），倒著貼，這是女孩解釋的一個雙關語：${zh('倒', 'dao4')}（倒）聽起來像 ${zh('到', 'dao4')}（到），所以「福倒了」聽起來就像「福到了」。</p>
      <p>態度就在小詞裡：馬克對自己的書法很謙虛（${zh('写得不好看')}），如釋重負又熱切（${zh('太好了！')}），並樂於學習（${zh('原来是这样！')}：原來如此！）。CED 對對話題的建議：聽之前，先知道每個題目問什麼，這樣細節一閃而過時你就能抓住。</p>`,
    cam: { target: [ST.door, 3.2, 0], az: -10, el: 10, dist: 22 }, lit: 'fu', look: {}, scene: 'door',
    fig: "對聯，與翻過來的福",
  },
  {
    kicker: '2.7 · audio report', title: "一則音訊報導", sub: "打拼音，以及忘了怎麼寫",
    body: `
      <p class="lede">Audio Report is the other listening task type of this unit: a news-style report, often with a voice or two besides the reporter.</p>
      <p>Listen (written for Atlas; the survey is hypothetical):</p>
      ${say(M.REPORT, "聽這則報導", 'report')}
      <p>The figure shows how most people now write Chinese: they type the pinyin (blue), without tones, and pick the character from a list of everything with that sound. Typing ${M.INPUT.py} offers ${M.INPUT.cands.map(c => zh(c)).join(' ')}; to write ${zh(M.INPUT.word)} you pick ${zh(M.INPUT.cands[M.INPUT.want])} (red).</p>
      <p>The report’s topic is a side effect: ${zh('提笔忘字', "ti2 bi3 wang4 zi4")}, picking up a pen and forgetting a character. The question ‘What does 提笔忘字 most likely mean?’ is answered from the report’s own explanation (working out words from context), which follows it at once: ${zh('拿起笔来，却想不起一个常用字怎么写')}.</p>
      <p>Points of view: the student admits it happens to him; the teacher is not too worried (${zh('不必太担心')}). For the exam, the same skill: you type your Story Narration and Email Response this way, so read the candidate list with care, and reread for the right character with the right sound.</p>`,
    cam: { target: [ST.input, 0.6, 0], az: 0, el: 50, dist: 18 }, lit: 'cands', look: {}, scene: 'input',
    fig: "打了 qing，選了 请",
  },
  {
    kicker: '2.8 · register', title: "你與您", sub: "你、您，以及人們被稱呼的頭銜",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. Chinese marks respect in the pronoun and, even more, in how you name someone.</p>
      <p>The figure sets a distance for each person you speak to: close for an equal, wide (red) for someone older or in authority:</p>
      <table class="data">${M.REG.map(r => row(r.to, zh(r.zh), r.formal ? "您：尊敬" : "你：普通")).join('')}</table>
      <ul>
        <li>${zh('您', 'nin2')} is the respectful you: for teachers, a friend’s parents, older people, customers. ${zh('你', 'ni3')} is for friends, classmates and anyone younger.</li>
        <li>Address people by title, not by given name. A teacher is surname + ${zh('老师')}; a man you don’t know well, surname + ${zh('先生')}.</li>
        <li>Children call their parents’ friends ${zh('叔叔')} and ${zh('阿姨')}, as if family (Chapter 1).</li>
      </ul>
      <table class="data">${M.TITLES.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <p>On the Email Response, the writer sets the register: a reply to a principal takes ${zh('您')} and a formal closing; a reply to a friend takes ${zh('你')}. The rubric’s language-control row checks that you keep it the whole way through. ${one('王老师，您好！谢谢您的帮助。', "聽：對老師說")}</p>`,
    cam: { target: [ST.register, 1.6, 0], az: 0, el: 20, dist: 22 }, lit: 'register', look: {}, scene: 'register',
    fig: "稱呼中的距離",
  },
  {
    kicker: '2.9 · idioms', title: "四字成語", sub: "成语：四個字裡的一個故事",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Chinese has thousands of ${zh('成语', 'cheng2yu3')}, set phrases, mostly of four characters, many from classical stories.</p>
      <p>The figure glosses each character in turn (red), then gives the meaning of the whole (blue). The whole is rarely the sum:</p>
      <table class="data">${M.IDIOMS.map(i => row(zh(i.zh), pinyin(i.py), i.gl.join(' · '), i.en)).join('')}</table>
      <ul>${M.IDIOMS.filter(i => i.src).map(i => `<li>${zh(i.zh)}：出自《${i.src}》。</li>`).join('')}</ul>
      <p>The rubrics for the Story Narration and the Email Response list ‘culturally relevant expressions’ under language control: one well-placed idiom shows range. Use one you are sure of, in the right place: ${zh('我们去中国的时候要入乡随俗。')} (When we go to China we should follow local customs.) ${zh('骑自行车上学，又能锻炼身体，又能保护环境，真是一举两得。')} (Cycling to school is exercise and good for the environment: two gains in one.)</p>`,
    cam: { target: [ST.idiom, 0.4, 0.8], az: 0, el: 48, dist: 20 }, lit: 'idiom', look: {}, scene: 'idiom',
    fig: "逐字解釋，再解釋整體",
  },
  {
    kicker: '2.10 · punctuation', title: "中文標點", sub: "全形符號，以及英文頁面所沒有的兩個",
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
    fig: "標點，一次一種",
  },
  {
    kicker: '2.11 · the email', title: "電子郵件的組成部分", sub: "稱呼、開頭、正文、結尾、署名",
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
    fig: "一封電子郵件，逐部分來看",
  },
  {
    kicker: "考試 · 寫作部分", title: "兩個寫作任務", sub: "故事敘述與電子郵件回覆，30 分鐘",
    body: `
      <p class="lede">自由作答的 B 部分給你 ${M.WRITING.minutes} 分鐘完成兩個打字任務，每個占考試的 ${M.WRITING.story.weight}%，滿分 ${M.WRITING.story.points} 分。</p>
      <table class="data"><tr><th>任務</th><th>你要做什麼</th><th>評分項目</th></tr>
        ${row("故事敘述", "依順序說出四張圖片所表現的故事，當作一份課堂作業", M.WRITING.story.rows.map(([n, p]) => `${n} ${p}`).join(' · '))}
        ${row("電子郵件回覆", "回覆一封電子郵件，回答其中的兩項請求", M.WRITING.email.rows.map(([n, p]) => `${n} ${p}`).join(' · '))}</table>
      <p>這個單元的技能為每個項目增添了什麼：</p>
      <ul>
        <li><b>語言掌控</b>（3 分）：多樣的詞彙與結構、「符合文化脈絡的表達」（一個成語、一個固定詞組）、正確的字、中文標點，以及（電子郵件）符合寫信者身分的語體。</li>
        <li><b>組織</b>（2 分）：故事的開頭、中間與結尾，彼此銜接（${zh('先')}、${zh('然后')}、${zh('后来')}、${zh('最后')}）；電子郵件的稱呼與結尾，以及依序排列的回答。</li>
        <li><b>發展</b>（3 分）：用到每一張圖片，附上細節或對話；回答兩項請求，並附上細節或例子。</li>
      </ul>
      <p>時間大致平分，並留 2 分鐘重讀，檢查從輸入清單中選錯的字。</p>`,
    cam: { target: [ST.write, 0.6, 0.4], az: -8, el: 46, dist: 34 }, lit: 'reply', look: {}, scene: 'write',
    fig: "四張圖片與一封電子郵件",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "東亞與東南亞。中國大陸、新加坡與馬來西亞用簡體字書寫同一種語言，臺灣、香港與澳門則用繁體字。", facts: () => [['simplified', "中國大陸、新加坡、馬來西亞"], ['traditional', "臺灣、香港、澳門"]] },
  ...Object.fromEntries(M.SCRIPTS.map((p, i) => [`p${i}`, { text: `${p.name}（${p.zh}）書寫${p.script}字。`, facts: () => [['characters', p.script === 'simplified' ? '汉字' : '漢字']] }])),
  parts: { text: "兩個部分：各自是一個字，或一個字的某種形式，有自己的意思。", facts: s => { const c = M.IDEO[M.turn(s, 'build', M.IDEO.length).k]; return [[c.parts.join(' + '), c.glosses.join(' + ')]]; } },
  whole: { text: "兩個意思合在一起所構成的字。", facts: s => { const c = M.IDEO[M.turn(s, 'build', M.IDEO.length).k]; return [[c.ch, `${pinyin(c.py)}: ${c.en}`]]; } },
  ...Object.fromEntries(M.QING.rows.map((r, i) => [`q${i}`, { text: `${r.ch} = ${r.rad}（${r.radEn}）+ 青：部首給出領域，青 給出讀音。`, facts: () => [['reading', pinyin(r.py)], ['meaning', r.en]] }])),
  ...Object.fromEntries(M.SIMP.map((r, i) => [`s${i}`, { text: `部件 ${r.trad}（${r.en}）被簡化成 ${r.simp}，用它構成的每個字也都跟著改變。`, facts: () => r.eg.map(e => [`${e[0]} → ${e[1]}`, e[3]]) }])),
  ad: { text: "一則為 Atlas 撰寫的廣告：宣傳資料。它的對象在第 2 行與第 4 行點出。", facts: () => [['ages', `${M.AD.ages[0]}–${M.AD.ages[1]}`], ['fee', `${M.AD.fee.toLocaleString('en-US')} yuan`]] },
  column: { text: "一篇為 Atlas 撰寫的評論專欄：先是另一種看法（藍色），然後是轉折與作者自己的看法（紅色）。", facts: () => [["轉折", M.COLUMN.lines[M.COLUMN.own[0]]]] },
  door: { text: "春節時的一扇大門。", facts: () => [["對話中的句子", `${M.TALK.length}`]] },
  couplets: { text: "春節對聯（春联）：兩句相對的祝福寫在紅紙上，貼在門的兩邊，上方有橫批（横批）。", facts: () => [['pieces', '3']] },
  fu: { text: "福（好運），倒著貼：倒（upside down）和到（to arrive）都念 dào，所以 福倒了 聽起來就像 福到了。", facts: s => [['now', M.doorU(M.U(s, 'door')).fu > 0.5 ? "上下顛倒" : 'upright']] },
  typed: { text: "不加聲調打出的拼音：輸入法列出所有同音的字。", facts: () => [['typed', M.INPUT.py]] },
  cands: { text: "qing 的候選字。作者依意義挑選。", facts: () => [['wanted', `${M.INPUT.cands[M.INPUT.want]} in ${M.INPUT.word}`]] },
  register: { text: "語體就是距離：用你要靠近，用您要拉遠。", facts: s => { const r = M.REG[M.turn(s, 'register', M.REG.length).k]; return [['to', r.to], ['greeting', r.zh]]; } },
  idiom: { text: "一個四字成語，逐字註解；整體的意思很少是各字意思的總和。", facts: s => { const i = M.IDIOMS[M.turn(s, 'idiom', M.IDIOMS.length).k]; return [[i.zh, i.en]]; } },
  punct: { text: "一個帶有全形標點的句子。", facts: s => { const m = M.PUNCT.marks[M.PUNCT.order[M.turn(s, 'punct', M.PUNCT.order.length).k]]; return [[m[0], m[2]]]; } },
  email: { text: "中文電子郵件的組成部分，依序排列。", facts: s => { const g = M.emailU(M.U(s, 'email')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['part', k < 0 ? "尚無" : `${M.EMAIL[k].part}: ${M.EMAIL[k].zh}`]]; } },
  story: { text: "故事敘述：四張圖片，依順序說成一個故事。", facts: () => [['points', `${M.WRITING.story.points}`], ['weight', `${M.WRITING.story.weight}%`]] },
  reply: { text: "電子郵件回覆：一封回答兩項請求的回信，語體符合寫信者的身分。", facts: () => [['points', `${M.WRITING.email.points}`], ['weight', `${M.WRITING.email.weight}%`]] },
};
