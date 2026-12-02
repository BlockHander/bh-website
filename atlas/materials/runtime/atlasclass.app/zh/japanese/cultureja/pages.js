// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the flyer, the conversation, the email, the story) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced
// through listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where
// it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh/js/speech.js';

const ja = t => `<span lang="ja">${t}</span>`;
const rb = (w, r) => `<ruby>${w}<rt>${r}</rt></ruby>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "听") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="ja">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "第 2 章", title: "语言与文化", sub: "一门语言如何承载说这门语言的人",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: who you are talking to changes the words you choose, and the words a language borrows tell its history.</p>
      <p>Japanese travelled with the people who left Japan. The figure lights Japan (red), then two of the places where organized emigration began (blue): ${M.ABROAD.map(a => `${a.name} (${ja(a.ja)}), ${a.year}`).join('; ')}. The first, in ${M.HAWAII.year}, went to ${M.HAWAII.name} (${ja(M.HAWAII.ja)}), off this map in the mid-Pacific. Brazil now has the largest community of Japanese descent outside Japan, and in São Paulo and Honolulu Japanese is still a heritage language passed between generations.</p>
      <p>The unit’s learning objectives are about reading people as well as words: who a text is for and what its speaker thinks and feels. Its grammar is the grammar of relationships and of storytelling: the levels of politeness, and the te-form that strings actions into a story. Its free-response tasks are the two writing questions, the <b>Story Narration</b> and the <b>Email Response</b>.</p>
      <p>The essential question: ${ja('言語と文化はどのように影響し合っていますか。')} (How do language and culture influence each other?)</p>`,
    cam: { target: [ST.map + 5.1, 0, 0.7], az: 0, el: 70, dist: 136 }, lit: 'japan', look: {}, scene: 'map',
    fig: "世界中的日语",
  },
  {
    kicker: '2.1 · register', title: "作为距离的礼貌", sub: "简体、です・ます体和敬语",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. In Japanese the register is in the verb itself.</p>
      <p>The figure stands the same question at three distances, one lit at a time:</p>
      <table class="data"><tr><th>level</th><th>to</th><th>says</th></tr>${M.LEVELS.map(l => row([`${ja(rb(l.ja, l.read))} ${l.name}`, l.to, `${ja(l.say)}<br>${l.en}`])).join('')}</table>
      <p>Keigo works two ways: <b>honorific</b> verbs raise the other person (their actions), <b>humble</b> verbs lower you (your actions toward them). A few common verbs have their own words:</p>
      <table class="data"><tr><th></th><th>polite</th><th>honorific (them)</th><th>humble (me)</th></tr>${M.KEIGO.map(k => row([k.en, ja(k.polite), ja(k.hon), ja(k.hum)])).join('')}</table>
      <p>For the exam, です・ます is the safe default: the Email Response to a teacher or community member and every spoken task. Mixing levels (${ja('行く')} in one sentence, ${ja('行きます')} in the next) is the register slip the rubric’s language-control row names: ‘shifts between registers.’</p>
      ${one('先生も、明日の発表会にいらっしゃいますか。', "听:对老师说的敬语")}`,
    cam: { target: [ST.reg, 1, 0], az: 0, el: 40, dist: 40 }, lit: 'lv1', look: {}, scene: 'reg',
    fig: "3 种距离上的同一个问题",
  },
  {
    kicker: '2.2 · the intended audience', title: "写给谁看？", sub: "宣传材料及其读者",
    body: `
      <p class="lede">Determine the intended audience. A text names its readers, or shows them in its words.</p>
      <p>A flyer, written for Atlas (the library is hypothetical):</p>
      ${passage(M.FLYER.lines)}
      <p>The audience is in line ${M.FLYER.audience + 1} (red): ${ja('小学生のみなさん')}, elementary-school children. The clues pile up: the easy invitation ${ja('〜してみませんか')} (why not try …?), the reassurance that beginners are welcome, and the kana-heavy spelling. Line ${M.FLYER.also + 1} (blue) adds a second group: ${ja(`${rb('保護者', 'ほごしゃ')}の方`)}, parents or guardians, addressed more formally with ${ja('ご参加いただけます')}.</p>
      <p>Audience questions ask ‘For whom is this flyer intended?’ The wrong choices are usually people the text mentions but does not address: here, the teacher (${ja('先生')}) or the library staff.</p>
      <p>Words to know: ${ja('書道')} (calligraphy), ${ja('筆')} (brush), ${ja('持ち物')} (what to bring), ${ja('もうしこみ')} (sign-up).</p>`,
    cam: { target: [ST.promo, 2.6, 0], az: -6, el: 8, dist: 22 }, lit: 'flyer', look: {}, scene: 'promo',
    fig: "点明读者的那一行",
  },
  {
    kicker: '2.3 · point of view', title: "两种观点", sub: "一场关于职场敬语的对话",
    body: `
      <p class="lede">Determine the points of view, perspectives, tone, or attitude. Conversation is a listening task type: two speakers, and questions on what each one thinks.</p>
      <p>Two students talk about a part-time job (written for Atlas):</p>
      ${say(M.CONVO, "听对话")}
      <p>The figure sorts their points into two columns. Aya (A) worries that bad keigo is rude to customers and thinks working will teach it. Ken (B) thinks memorizing the manual is enough and that daily practice is a burden. One tie (red) joins them: both say keigo is hard (${ja('難しい')}).</p>
      <p>How speakers signal a view:</p>
      <ul>
        <li>${ja('〜と思う')} (I think …), ${ja('〜んじゃない？')} (isn’t it …?: a soft suggestion), ${ja('そうかなあ')} (I wonder: polite doubt).</li>
        <li>${ja('でも')} (but) turns from agreement to disagreement: listen for what comes after it.</li>
        <li>Casual speech between friends drops です・ます: ${ja('始めるんだ')}, ${ja('大変だよ')}. That too tells you who they are to each other.</li>
      </ul>`,
    cam: { target: [ST.views, 1.6, 0], az: 0, el: 22, dist: 34 }, lit: 'views', look: {}, scene: 'views',
    fig: "2 位说话人一致的地方",
  },
  {
    kicker: '2.4 · loanwords', title: "来自国外的词", sub: "片假名词语及其历史",
    body: `
      <p class="lede">一种语言的借词是它与外界接触的记录。日语用片假名书写它们。</p>
      <table class="data"><tr><th></th><th>意思</th><th>来自</th></tr>${M.LOANS.map(l => row([ja(l.w), l.en, `${l.from}: <i>${l.src}</i>`])).join('')}</table>
      <ul>
        <li>最早的来自 16 世纪的葡萄牙商人和传教士(${ja('パン')}),以及荷兰人,他们是江户时代唯一获准在长崎贸易的欧洲国家(${ja('コーヒー')})。</li>
        <li>许多英语单词被缩短:${ja('テレビ')}、${ja('スマホ')}(智能手机)、${ja('コンビニ')}(便利店)。</li>
        <li>有些是在日本用英语部件造出的,意思与英语不同:${ja('サラリーマン')}(领薪水的上班族)。</li>
      </ul>
      <p>遇到不认识的片假名时,大声读出来:读音常常能通向英语。但要结合语境确认意思:${ja('アルバイト')} 是兼职,而不是泛指的工作。</p>
`,
    cam: { target: [ST.loan, 0.6, 0.6], az: 0, el: 42, dist: 38 }, lit: 'loans', look: {}, scene: 'loan',
    fig: "5 个词是从哪里来的",
  },
  {
    kicker: '2.5 · the te-form', title: "て形", sub: "每种词尾一条规则",
    body: `
      <p class="lede">て形用来连接动词、提出请求(${ja('〜てください')}),并构成 ${ja('〜ている')}。它是讲故事最需要的动词形式。</p>
      <p>对于る动词,去掉 ${ja('る')} 再加 ${ja('て')}。其他动词(う动词)的规则取决于最后一个假名。图板每次点亮一行:</p>
      <table class="data"><tr><th>词尾</th><th>辞书形</th><th>て形</th><th></th></tr>${M.TE.map(t => row([ja(t.rule), ja(t.dict), ja(t.te), t.en])).join('')}</table>
      <p>2 个陷阱:${ja('行く')} 以 ${ja('く')} 结尾,却接 ${ja('行って')},而不是 ${ja('行いて')};还有一些以 ${ja('る')} 结尾的动词是う动词:${ja("帰る → 帰って")}、${ja("入る → 入って")}、${ja("走る → 走って")}。</p>
      <p>过去式(${ja('た')})的规则与此完全相同:${ja("買って / 買った")}、${ja("読んで / 読んだ")}。学会一个,就两个都会了。</p>
`,
    cam: { target: [ST.te, 0, 0.4], az: 0, el: 60, dist: 30 }, lit: 'teboard', look: {}, scene: 'te',
    fig: "从辞书形到て形",
  },
  {
    kicker: '2.6 · verb chains', title: "连接动作", sub: "て,て,て,时态在最后",
    body: `
      <p class="lede">一个日语句子可以带出一整串动作:除最后一个以外,每个动词都用て形,只有最后一个动词独自承担时态和礼貌程度。</p>
      <p>${ja(`${rb('朝', 'あさ')}${rb('起', 'お')}きて、${rb('顔', 'かお')}を${rb('洗', 'あら')}って、ご${rb('飯', 'はん')}を${rb('食', 'た')}べて、${rb('学校', 'がっこう')}に${rb('行', 'い')}きました。`)}</p>
      <p>图中各て形(红色)依次出现,最后一个动词(蓝色)结束这串动作:${M.CHAIN.map(c => c.en).join(' ')} 因为 ${ja('行きました')} 是过去式又是礼貌体,所以整串动作都是过去式又是礼貌体。</p>
      <ul>
        <li>て形的意思是“然后”:动作按这个顺序发生。</li>
        <li>对于没有特定先后顺序的 2 个动作,用 ${ja('〜たり〜たりします')}:${ja('週末は本を読んだり、映画を見たりします')}。</li>
        <li>不要无休止地连下去:每个句子 3 或 4 个动作读起来不错;10 个就像一份清单了。</li>
      </ul>
      <p>故事叙述奖励的正是这一点:动作按顺序、连在一起,并且每个句子的时态都在句末用对。</p>
`,
    cam: { target: [ST.chain, 0.6, 0.6], az: 0, el: 40, dist: 40 }, lit: 'chain', look: {}, scene: 'chain',
    fig: "4 个动作,1 个时态",
  },
  {
    kicker: '2.7 · culturally relevant expressions', title: "一天中的用语", sub: "固定表达及其回应",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Japanese daily life runs on set phrases, each with its moment and often its fixed reply.</p>
      <table class="data"><tr><th>when</th><th>you say</th><th>the reply</th></tr>${M.DAY.map(d => row([d.en, ja(d.say), d.reply ? ja(d.reply) : '—'])).join('')}</table>
      <p>The figure runs one day from ${6}:00 to ${22}:00; each phrase rises at its hour (red), its reply beside it (blue).</p>
      <p>These are practices that carry perspectives. ${ja('いただきます')} uses the humble verb for <i>receive</i>: thanks to everyone (and everything) that made the meal. ${ja('いってきます')} means ‘I’ll go and come back’: leaving is spoken as a promise to return. ${ja('お疲れさまでした')} acknowledges shared effort.</p>
      <p>Using one where it fits (${ja('よろしくお願いします')} to end a self-introduction, ${ja('お返事を楽しみにしています')} to close an email) is what the rubrics mean by ‘culturally relevant expressions.’</p>`,
    cam: { target: [ST.day, 1.6, 0.4], az: 0, el: 28, dist: 44 }, lit: 'day', look: {}, scene: 'day',
    fig: "一天的固定用语",
  },
  {
    kicker: '2.8 · written conventions', title: "把它写对", sub: "假名、汉字,以及原稿用纸的方格",
    body: `
      <p class="lede">Use standard conventions of written language. On a typed exam the conventions are punctuation, the right kana, and the right kanji.</p>
      <p>Japanese students learn them on <b>genkō yōshi</b>, squared paper with one character per square. The figure writes a short diary entry, written for Atlas, and lights each rule’s square in turn:</p>
      <ol>${M.RULES.map(r => `<li>${r.rule}</li>`).join('')}</ol>
      <p>Typed on the exam, the same habits show up as:</p>
      <ul>
        <li>${ja('、')} and ${ja('。')}, never a comma or a full stop; ${ja('「」')} for quotations, never “ ”.</li>
        <li>Small kana where they belong: ${ja('きって')} (stamp), not ${ja('きつて')}; ${ja('きょう')} (today), not ${ja('きよう')}.</li>
        <li>Long vowels spelled out: ${ja('おとうさん')}, ${ja('せんせい')}; ${ja('ー')} only in katakana: ${ja('コーヒー')}.</li>
        <li>The right kanji from the IME’s choices: ${ja('会う')} (meet) and ${ja('合う')} (fit) are both <i>au</i>.</li>
      </ul>`,
    cam: { target: [ST.genko, 0, 0.6], az: 0, el: 62, dist: 25 }, lit: 'genko', look: {}, scene: 'genko',
    fig: "每格一个字",
  },
  {
    kicker: '2.9 · tone and attitude', title: "ね 和 よ", sub: "最后一个音节决定语气",
    body: `
      <p class="lede">A Japanese sentence often ends with a small particle that tells you how the speaker stands toward the listener. Tone questions live there.</p>
      <table class="data">${M.NE.map(n => row([ja(n.words.join('')), n.does, n.en])).join('')}</table>
      <p>The figure turns the last tile from ${ja('ね')} to ${ja('よ')}; nothing else changes, and the sentence goes from shared to informative.</p>
      <ul>
        <li>${ja('ね')}: agreement and warmth. ${ja('いい天気ですね')} is small talk; it expects ${ja('そうですね')}.</li>
        <li>${ja('よ')}: news or emphasis. Pushed hard, it can sound insistent.</li>
        <li>${ja('か')}: a question. ${ja('かなあ')}: wondering aloud, often a polite doubt.</li>
      </ul>
      ${say([['A', 'この絵、きれいですね。'], ['B', 'そうですね。あ、この画家、来月も展示会をしますよ。']], "听:ね,然后 よ")}`,
    cam: { target: [ST.ne, 0.6, 0.6], az: 0, el: 42, dist: 26 }, lit: 'ne', look: {}, scene: 'ne',
    fig: "最后一块方块翻转",
  },
  {
    kicker: '2.10 · the Email Response', title: "电子邮件回复", sub: "按顺序、用对语体,回答两个问题",
    body: `
      <p class="lede">考试第 4 题:阅读一位朋友或社区成员的电子邮件,并打字写一封回复,回答其中的两个请求。它占考试的 ${M.WRITING.weight}%(${M.EMAIL.points} 分);你有 ${M.WRITING.minutes} 分钟来完成它和故事叙述。</p>
      <p>CED 的示例邮件来自 ${ja(M.EMAIL.from)}(主题 ${ja(M.EMAIL.subject)}),问你的国家有哪些季节性的活动,你最喜欢哪一个,为什么。一封为 Atlas 撰写的回复,分为 5 个部分(图中依次滑出每一部分):</p>
      <table class="data">${M.EMAIL.parts.map(p => row([p.name, ja(p.ja)])).join('')}</table>
      <p>评分标准的 3 行,以及每一行拿到最高分的要求:</p>
      <ul>${M.EMAIL.rows.map(([n, p]) => `<li><b>${n}</b>(${p} 分)${n === 'Message development' ? ":两个请求都回答了,并有细节和例子" : n === 'Organization' ? ":有问候和结尾,并用衔接手段连接各个想法" : ":词汇和结构多样,错误很少,全文语体一致"}。</li>`).join('')}</ul>
      <p>一个丢分的范例:只回答第一个问题,或者两个都只用一行回答,既没有理由也没有例子。先回答请求 1,再回答请求 2,每个都配上 ${ja('たとえば')} 或 ${ja('〜からです')}。</p>
`,
    cam: { target: [ST.email + 0.6, 1, 0], az: -10, el: 32, dist: 26 }, lit: 'email', look: {}, scene: 'email',
    fig: "一封回复的 5 个部分",
  },
  {
    kicker: '2.11 · the Story Narration', title: "故事叙述", sub: "4 幅图,1 个故事,连成一体",
    body: `
      <p class="lede">考试第 3 题:4 幅图,以及你写的一个“按图画顺序展开”的故事。${M.POINTS[0]} 分,占考试的 ${M.WRITING.weight}%。</p>
      <p>图中摆出 4 幅图,并用推动故事发展的词(红色)按顺序把它们连起来。为它们写的一个故事,为 Atlas 撰写:</p>
      ${passage(M.STORY.map(s => s.ja))}
      <table class="data">${M.STORY.map((s, i) => row([`${i + 1}`, ja(rb(s.join, s.read)), s.en, s.pic])).join('')}</table>
      <p>评分标准给叙事展开(4 幅图都写到、故事完整、有细节和对话)、组织结构(有开头、中间和结尾,并用衔接手段连接)以及语言控制打分。所以:</p>
      <ul>
        <li>每幅图写 1 到 2 个句子,用过去式,です・ます体或简体都行,但不能两者混用。</li>
        <li>一个没有任何图画显示的细节(他为什么忘了带伞)以及 ${ja('「」')} 中的一句对话,会让故事超越单纯的描述。</li>
        <li>用 ${ja('が')} 引入一个人物,然后用 ${ja('は')} 继续(第 1 章)。</li>
      </ul>
`,
    cam: { target: [ST.story, 0.8, 0.6], az: 0, el: 40, dist: 50 }, lit: 'joins', look: {}, scene: 'story',
    fig: "4 幅图,按顺序连起来",
  },
  {
    kicker: "考试 · 写作任务", title: "写作如何评分", sub: "2 项任务,每项 3 行",
    body: `
      <p class="lede">第一部分 B 节:${M.WRITING.minutes} 分钟内完成 2 项写作任务,每项 ${M.POINTS[0]} 分,各占考试的 ${M.WRITING.weight}%。</p>
      <table class="data"><tr><th>行</th>${M.WRITING.tasks.map(t => `<th>${t.name}</th>`).join('')}</tr>${[0, 1, 2].map(i => row([M.WRITING.tasks[0].rows[i][0].replace('Narrative', 'Narrative / message'), ...M.WRITING.tasks.map(t => `${t.rows[i][1]} points`)])).join('')}</table>
      <p>图中把每项任务的各行画成分数柱。两份评分标准的形状相同:内容 3 分、组织结构 2 分、语言 3 分。这意味着简短而保险的答案得不了高分:内容和组织结构合起来占 8 分中的 5 分,而这两项都要求你写得足够多,才能展开并连接。</p>
      <ul>
        <li>每项大约用 1 分钟来规划:每幅图里发生了什么;你要对每个请求说什么。</li>
        <li>一气呵成地写完,然后用最后几分钟检查助词、动词词尾和语体。</li>
        <li>打字:输入法把假名变成汉字。假名永远不会错;汉字可能会错。拿不准时,就留成假名。</li>
      </ul>
`,
    cam: { target: [ST.rubric, 1.4, 0.6], az: 0, el: 24, dist: 30 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "内容、组织结构、语言",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "纸浮雕的世界地图,裁剪为太平洋和美洲地区。", facts: () => [['lit', "日本和 3 个日裔社群"]] },
  japan: { text: "日本,日语是它的国语。", facts: () => [['language', '日本語']] },
  ...Object.fromEntries(M.ABROAD.map((a, i) => [`a${i}`, { text: `${a.name}(${a.ja}):日本的有组织移民始于 ${a.year} 年。`, facts: () => [['began', `${a.year}`]] }])),
  ...Object.fromEntries(M.LEVELS.map((l, i) => [`lv${i}`, { text: `${l.name}(${l.ja}),${l.to} 年。`, facts: () => [['says', l.say], ['means', l.en]] }])),
  flyer: { text: "一张为 Atlas 撰写的宣传单页:宣传材料。读者对象一行为红色;邀请第二类人的那一行为蓝色。", facts: () => [['audience', '小学生'], ['also', '保護者']] },
  views: { text: "2 位说话人的观点分为两栏。连线连接两人都提到的那一点。", facts: () => [["他们意见一致", M.VIEWS[0].points[M.AGREE]]] },
  loans: { text: "片假名外来语,每个都来自不同的接触。", facts: s => { const l = M.LOANS[M.turn(s, 'loan', M.LOANS.length).k]; return [[l.w, `${l.en}，自${l.from}起`]]; } },
  teboard: { text: "て形:辞书形的词尾决定规则。", facts: s => { const t = M.TE[M.turn(s, 'te', M.TE.length).k]; return [[t.dict, t.te], ['rule', t.rule]]; } },
  chain: { text: "一串て形;只有最后一个动词承担时态。", facts: () => [["时态来自", M.CHAIN.at(-1).w]] },
  day: { text: "一天的固定用语,从 6:00 到 22:00。", facts: s => { const d = M.dayU(M.U(s, 'day')); return [['hour', `${Math.floor(d.now)}:00`]]; } },
  ...Object.fromEntries(M.DAY.map((d, i) => [`d${i}`, { text: `${d.say}: ${d.en}.`, facts: () => [['at', `${d.h}:00`], ['reply', d.reply || 'none']] }])),
  genko: { text: "原稿用纸:每格一个字,标点和小假名也包括在内。", facts: s => { const k = M.turn(s, 'genko', M.RULES.length).k; return [[`rule ${k + 1}`, M.RULES[k].rule]]; } },
  ne: { text: "一个句子,它的最后一个助词决定了它的语气。", facts: s => { const n = M.NE[M.neU(M.U(s, 'ne')).k]; return [[n.end, n.does]]; } },
  email: { text: "一封分为 5 个部分的电子邮件回复:问候、两个回答、反过来提一个问题、结尾。", facts: s => { const k = M.emailU(M.U(s, 'email')).k; return [['part', M.EMAIL.parts[k].name]]; } },
  ...Object.fromEntries(M.STORY.map((st, i) => [`f${i}`, { text: `图 ${i + 1}:${st.pic}。`, facts: () => [["连接词", `${st.join} (${st.en})`]] }])),
  joins: { text: "把故事从一幅图带到下一幅图的连接词。", facts: () => M.STORY.map(s => [s.join, s.en]) },
  ...Object.fromEntries(M.WRITING.tasks.map((t, i) => [`t${i}`, { text: `${t.name}:${M.POINTS[i]} 分。`, facts: () => t.rows.map(([n, p]) => [n, `${p}`]) }])),
  rubric: { text: `2 项写作任务共用 ${M.WRITING.minutes} 分钟。`, facts: () => [['each', `占考试的 ${M.WRITING.weight}%`]] },
};
