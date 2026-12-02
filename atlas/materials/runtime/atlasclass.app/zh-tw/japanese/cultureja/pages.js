// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the flyer, the conversation, the email, the story) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced
// through listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where
// it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

const ja = t => `<span lang="ja">${t}</span>`;
const rb = (w, r) => `<ruby>${w}<rt>${r}</rt></ruby>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "聽") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="ja">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "第2章", title: "語言與文化", sub: "一種語言如何承載說它的人",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: who you are talking to changes the words you choose, and the words a language borrows tell its history.</p>
      <p>Japanese travelled with the people who left Japan. The figure lights Japan (red), then two of the places where organized emigration began (blue): ${M.ABROAD.map(a => `${a.name} (${ja(a.ja)}), ${a.year}`).join('; ')}. The first, in ${M.HAWAII.year}, went to ${M.HAWAII.name} (${ja(M.HAWAII.ja)}), off this map in the mid-Pacific. Brazil now has the largest community of Japanese descent outside Japan, and in São Paulo and Honolulu Japanese is still a heritage language passed between generations.</p>
      <p>The unit’s learning objectives are about reading people as well as words: who a text is for and what its speaker thinks and feels. Its grammar is the grammar of relationships and of storytelling: the levels of politeness, and the te-form that strings actions into a story. Its free-response tasks are the two writing questions, the <b>Story Narration</b> and the <b>Email Response</b>.</p>
      <p>The essential question: ${ja('言語と文化はどのように影響し合っていますか。')} (How do language and culture influence each other?)</p>`,
    cam: { target: [ST.map + 5.1, 0, 0.7], az: 0, el: 70, dist: 136 }, lit: 'japan', look: {}, scene: 'map',
    fig: "世界中的日語",
  },
  {
    kicker: '2.1 · register', title: "把禮貌當作距離", sub: "普通體、です・ます與敬語",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. In Japanese the register is in the verb itself.</p>
      <p>The figure stands the same question at three distances, one lit at a time:</p>
      <table class="data"><tr><th>level</th><th>to</th><th>says</th></tr>${M.LEVELS.map(l => row([`${ja(rb(l.ja, l.read))} ${l.name}`, l.to, `${ja(l.say)}<br>${l.en}`])).join('')}</table>
      <p>Keigo works two ways: <b>honorific</b> verbs raise the other person (their actions), <b>humble</b> verbs lower you (your actions toward them). A few common verbs have their own words:</p>
      <table class="data"><tr><th></th><th>polite</th><th>honorific (them)</th><th>humble (me)</th></tr>${M.KEIGO.map(k => row([k.en, ja(k.polite), ja(k.hon), ja(k.hum)])).join('')}</table>
      <p>For the exam, です・ます is the safe default: the Email Response to a teacher or community member and every spoken task. Mixing levels (${ja('行く')} in one sentence, ${ja('行きます')} in the next) is the register slip the rubric’s language-control row names: ‘shifts between registers.’</p>
      ${one('先生も、明日の発表会にいらっしゃいますか。', "聽：對老師說的敬語")}`,
    cam: { target: [ST.reg, 1, 0], az: 0, el: 40, dist: 40 }, lit: 'lv1', look: {}, scene: 'reg',
    fig: "同一個問題，三種距離",
  },
  {
    kicker: '2.2 · the intended audience', title: "這是寫給誰的？", sub: "宣傳資料與它的讀者",
    body: `
      <p class="lede">Determine the intended audience. A text names its readers, or shows them in its words.</p>
      <p>A flyer, written for Atlas (the library is hypothetical):</p>
      ${passage(M.FLYER.lines)}
      <p>The audience is in line ${M.FLYER.audience + 1} (red): ${ja('小学生のみなさん')}, elementary-school children. The clues pile up: the easy invitation ${ja('〜してみませんか')} (why not try …?), the reassurance that beginners are welcome, and the kana-heavy spelling. Line ${M.FLYER.also + 1} (blue) adds a second group: ${ja(`${rb('保護者', 'ほごしゃ')}の方`)}, parents or guardians, addressed more formally with ${ja('ご参加いただけます')}.</p>
      <p>Audience questions ask ‘For whom is this flyer intended?’ The wrong choices are usually people the text mentions but does not address: here, the teacher (${ja('先生')}) or the library staff.</p>
      <p>Words to know: ${ja('書道')} (calligraphy), ${ja('筆')} (brush), ${ja('持ち物')} (what to bring), ${ja('もうしこみ')} (sign-up).</p>`,
    cam: { target: [ST.promo, 2.6, 0], az: -6, el: 8, dist: 22 }, lit: 'flyer', look: {}, scene: 'promo',
    fig: "點出讀者的那一行",
  },
  {
    kicker: '2.3 · point of view', title: "兩種觀點", sub: "一段關於職場敬語的對話",
    body: `
      <p class="lede">Determine the points of view, perspectives, tone, or attitude. Conversation is a listening task type: two speakers, and questions on what each one thinks.</p>
      <p>Two students talk about a part-time job (written for Atlas):</p>
      ${say(M.CONVO, "聽這段對話")}
      <p>The figure sorts their points into two columns. Aya (A) worries that bad keigo is rude to customers and thinks working will teach it. Ken (B) thinks memorizing the manual is enough and that daily practice is a burden. One tie (red) joins them: both say keigo is hard (${ja('難しい')}).</p>
      <p>How speakers signal a view:</p>
      <ul>
        <li>${ja('〜と思う')} (I think …), ${ja('〜んじゃない？')} (isn’t it …?: a soft suggestion), ${ja('そうかなあ')} (I wonder: polite doubt).</li>
        <li>${ja('でも')} (but) turns from agreement to disagreement: listen for what comes after it.</li>
        <li>Casual speech between friends drops です・ます: ${ja('始めるんだ')}, ${ja('大変だよ')}. That too tells you who they are to each other.</li>
      </ul>`,
    cam: { target: [ST.views, 1.6, 0], az: 0, el: 22, dist: 34 }, lit: 'views', look: {}, scene: 'views',
    fig: "兩位說話者意見一致之處",
  },
  {
    kicker: '2.4 · loanwords', title: "來自國外的詞", sub: "片假名詞語與它們的歷史",
    body: `
      <p class="lede">一種語言借來的詞，記錄著它的接觸史。日語用片假名書寫它們。</p>
      <table class="data"><tr><th></th><th>意思</th><th>來源</th></tr>${M.LOANS.map(l => row([ja(l.w), l.en, `${l.from}: <i>${l.src}</i>`])).join('')}</table>
      <ul>
        <li>最古老的來自 16 世紀的葡萄牙商人與傳教士（${ja('パン')}），以及荷蘭人，也就是江戶時代唯一獲准在長崎貿易的歐洲國家（${ja('コーヒー')}）。</li>
        <li>許多英語單字被縮短：${ja('テレビ')}、${ja('スマホ')}（智慧型手機）、${ja('コンビニ')}（便利商店）。</li>
        <li>有些是在日本用英語部件造出來的，意思和英語不同：${ja('サラリーマン')}（領薪水的上班族）。</li>
      </ul>
      <p>遇到不認識的片假名時，把它念出聲：讀音常常能帶你找到英語。但要在語境中確認意思：${ja('アルバイト')} 是兼職工作，不是一般的工作。</p>
`,
    cam: { target: [ST.loan, 0.6, 0.6], az: 0, el: 42, dist: 38 }, lit: 'loans', look: {}, scene: 'loan',
    fig: "五個詞的來源",
  },
  {
    kicker: '2.5 · the te-form', title: "て形", sub: "每種詞尾一條規則",
    body: `
      <p class="lede">て形可以連接動詞、提出請求（${ja('〜てください')}），並構成 ${ja('〜ている')}。它是敘事最常需要的動詞形式。</p>
      <p>る 動詞要去掉 ${ja('る')}，再加上 ${ja('て')}。其他動詞（う 動詞）的規則則取決於最後的假名。表格一次亮起一列：</p>
      <table class="data"><tr><th>詞尾</th><th>辭書形</th><th>て形</th><th></th></tr>${M.TE.map(t => row([ja(t.rule), ja(t.dict), ja(t.te), t.en])).join('')}</table>
      <p>兩個陷阱：${ja('行く')} 以 ${ja('く')} 結尾，卻是接 ${ja('行って')}，不是 ${ja('行いて')}；還有一些以 ${ja('る')} 結尾的動詞是 う 動詞：${ja("帰る → 帰って")}、${ja("入る → 入って")}、${ja("走る → 走って")}。</p>
      <p>過去式（${ja('た')}）形式遵循完全相同的規則：${ja("買って / 買った")}、${ja("読んで / 読んだ")}。學會其中一個，兩個就都會了。</p>
`,
    cam: { target: [ST.te, 0, 0.4], az: 0, el: 60, dist: 30 }, lit: 'teboard', look: {}, scene: 'te',
    fig: "從辭書形到て形",
  },
  {
    kicker: '2.6 · verb chains', title: "把動作串起來", sub: "て、て、て，時態在最後",
    body: `
      <p class="lede">一個日語句子可以承載一整串動作：除了最後一個以外，每個動詞都用て形，只有最後一個承載時態與禮貌程度。</p>
      <p>${ja(`${rb('朝', 'あさ')}${rb('起', 'お')}きて、${rb('顔', 'かお')}を${rb('洗', 'あら')}って、ご${rb('飯', 'はん')}を${rb('食', 'た')}べて、${rb('学校', 'がっこう')}に${rb('行', 'い')}きました。`)}</p>
      <p>圖中て形（紅色）依序出現，最後一個動詞（藍色）收尾：${M.CHAIN.map(c => c.en).join(' ')} 因為 ${ja('行きました')} 是過去式又是禮貌體，所以整串都是過去式、禮貌體。</p>
      <ul>
        <li>て形的意思是「然後」：這些動作依該順序發生。</li>
        <li>如果兩個動作沒有特定順序，就用 ${ja('〜たり〜たりします')}：${ja('週末は本を読んだり、映画を見たりします')}。</li>
        <li>不要無限地串下去：一句三、四個動作讀起來剛好；十個就像一張清單。</li>
      </ul>
      <p>故事敘述正是獎勵這一點：動作依序排列、連接起來，每個句子的結尾時態正確。</p>
`,
    cam: { target: [ST.chain, 0.6, 0.6], az: 0, el: 40, dist: 40 }, lit: 'chain', look: {}, scene: 'chain',
    fig: "四個動作，一個時態",
  },
  {
    kicker: '2.7 · culturally relevant expressions', title: "一天中的用語", sub: "固定表達與它們的回應",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Japanese daily life runs on set phrases, each with its moment and often its fixed reply.</p>
      <table class="data"><tr><th>when</th><th>you say</th><th>the reply</th></tr>${M.DAY.map(d => row([d.en, ja(d.say), d.reply ? ja(d.reply) : '—'])).join('')}</table>
      <p>The figure runs one day from ${6}:00 to ${22}:00; each phrase rises at its hour (red), its reply beside it (blue).</p>
      <p>These are practices that carry perspectives. ${ja('いただきます')} uses the humble verb for <i>receive</i>: thanks to everyone (and everything) that made the meal. ${ja('いってきます')} means ‘I’ll go and come back’: leaving is spoken as a promise to return. ${ja('お疲れさまでした')} acknowledges shared effort.</p>
      <p>Using one where it fits (${ja('よろしくお願いします')} to end a self-introduction, ${ja('お返事を楽しみにしています')} to close an email) is what the rubrics mean by ‘culturally relevant expressions.’</p>`,
    cam: { target: [ST.day, 1.6, 0.4], az: 0, el: 28, dist: 44 }, lit: 'day', look: {}, scene: 'day',
    fig: "一天的固定用語",
  },
  {
    kicker: '2.8 · written conventions', title: "把它寫對", sub: "假名、漢字與原稿用紙的格子",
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
    fig: "每格一個字",
  },
  {
    kicker: '2.9 · tone and attitude', title: "ね 與 よ", sub: "最後一個音節決定語氣",
    body: `
      <p class="lede">A Japanese sentence often ends with a small particle that tells you how the speaker stands toward the listener. Tone questions live there.</p>
      <table class="data">${M.NE.map(n => row([ja(n.words.join('')), n.does, n.en])).join('')}</table>
      <p>The figure turns the last tile from ${ja('ね')} to ${ja('よ')}; nothing else changes, and the sentence goes from shared to informative.</p>
      <ul>
        <li>${ja('ね')}: agreement and warmth. ${ja('いい天気ですね')} is small talk; it expects ${ja('そうですね')}.</li>
        <li>${ja('よ')}: news or emphasis. Pushed hard, it can sound insistent.</li>
        <li>${ja('か')}: a question. ${ja('かなあ')}: wondering aloud, often a polite doubt.</li>
      </ul>
      ${say([['A', 'この絵、きれいですね。'], ['B', 'そうですね。あ、この画家、来月も展示会をしますよ。']], "聽：ね，然後 よ")}`,
    cam: { target: [ST.ne, 0.6, 0.6], az: 0, el: 42, dist: 26 }, lit: 'ne', look: {}, scene: 'ne',
    fig: "最後一個方塊轉變",
  },
  {
    kicker: '2.10 · the Email Response', title: "電子郵件回覆", sub: "依序回答兩個問題，用對語體",
    body: `
      <p class="lede">考試第 4 題：讀一封朋友或社區成員寄來的電子郵件，打字寫一封回信，回應信中的兩項請求。占考試的 ${M.WRITING.weight}%（${M.EMAIL.points} 分）；它與故事敘述合計有 ${M.WRITING.minutes} 分鐘。</p>
      <p>CED 的範例電子郵件來自 ${ja(M.EMAIL.from)}（主旨 ${ja(M.EMAIL.subject)}），問你的國家有哪些季節性活動、你最喜歡哪一個，以及為什麼。一封為 Atlas 撰寫的回信，分成五個部分（圖中依序滑出每一部分）：</p>
      <table class="data">${M.EMAIL.parts.map(p => row([p.name, ja(p.ja)])).join('')}</table>
      <p>評分標準的三列，以及各列拿到最高分的條件：</p>
      <ul>${M.EMAIL.rows.map(([n, p]) => `<li><b>${n}</b>（${p} 分）${n === 'Message development' ? "：兩項請求都回答了，並有細節與例子" : n === 'Organization' ? "：有問候與結尾，並用連貫手法連接想法" : "：詞彙與句型多樣，錯誤少，全程用同一種語體"}。</li>`).join('')}</ul>
      <p>會失分的範例：只回答第一個問題，或兩個都回答但各只有一行，沒有理由或例子。先回答請求 1，再回答請求 2，各配上 ${ja('たとえば')} 或 ${ja('〜からです')}。</p>
`,
    cam: { target: [ST.email + 0.6, 1, 0], az: -10, el: 32, dist: 26 }, lit: 'email', look: {}, scene: 'email',
    fig: "一封回信的五個部分",
  },
  {
    kicker: '2.11 · the Story Narration', title: "故事敘述", sub: "四幅圖、一個故事，連在一起",
    body: `
      <p class="lede">考試第 3 題：四幅圖，以及你寫的一個故事，要「依照圖片的順序」。${M.POINTS[0]} 分，占考試的 ${M.WRITING.weight}%。</p>
      <p>圖中擺出四幅圖，並依序用推動故事的詞（紅色）把它們連起來。為它們寫的一個故事，為 Atlas 撰寫：</p>
      ${passage(M.STORY.map(s => s.ja))}
      <table class="data">${M.STORY.map((s, i) => row([`${i + 1}`, ja(rb(s.join, s.read)), s.en, s.pic])).join('')}</table>
      <p>評分標準會評敘事發展（四幅圖都有、故事完整、有細節和對話）、組織（有開頭、中間和結尾，並用連貫手法連接），以及語言掌控。所以：</p>
      <ul>
        <li>每幅圖寫一兩個句子，用過去式，です・ます或普通體擇一，絕不混用。</li>
        <li>加入圖片沒有顯示的細節（他為什麼忘了帶傘），並在 ${ja('「」')} 中加一句對話，就能讓故事超越單純的描述。</li>
        <li>用 ${ja('が')} 介紹一個角色，然後用 ${ja('は')} 繼續（第 1 章）。</li>
      </ul>
`,
    cam: { target: [ST.story, 0.8, 0.6], az: 0, el: 40, dist: 50 }, lit: 'joins', look: {}, scene: 'story',
    fig: "四幅圖，依序連接",
  },
  {
    kicker: "考試 · 寫作題型", title: "寫作如何評分", sub: "兩個題型，各三列",
    body: `
      <p class="lede">第一部分 B：${M.WRITING.minutes} 分鐘內完成兩個寫作題，每題 ${M.POINTS[0]} 分，各占考試的 ${M.WRITING.weight}%。</p>
      <table class="data"><tr><th>評分列</th>${M.WRITING.tasks.map(t => `<th>${t.name}</th>`).join('')}</tr>${[0, 1, 2].map(i => row([M.WRITING.tasks[0].rows[i][0].replace('Narrative', 'Narrative / message'), ...M.WRITING.tasks.map(t => `${t.rows[i][1]} points`)])).join('')}</table>
      <p>圖中把每個題型的各列畫成分數長條。兩份評分標準的形狀相同：內容 3、組織 2、語言 3。這表示簡短又保守的答案拿不到高分：內容與組織加起來占 8 分中的 5 分，而兩者都需要你寫得夠多，才能展開並連接。</p>
      <ul>
        <li>每題花約一分鐘規劃：每幅圖發生什麼事；你要怎麼回應每項請求。</li>
        <li>一氣呵成地寫完，再用最後幾分鐘檢查助詞、動詞詞尾和語體。</li>
        <li>打字：輸入法會把假名換成漢字。假名永遠不會錯；漢字可能會錯。拿不準時就留成假名。</li>
      </ul>
`,
    cam: { target: [ST.rubric, 1.4, 0.6], az: 0, el: 24, dist: 30 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "內容、組織、語言",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "紙浮雕的世界地圖，裁切成太平洋與美洲。", facts: () => [['lit', "日本與三個日裔社群"]] },
  japan: { text: "日本，日語是這裡的國語。", facts: () => [['language', '日本語']] },
  ...Object.fromEntries(M.ABROAD.map((a, i) => [`a${i}`, { text: `${a.name}（${a.ja}）：日本有組織的移民始於 ${a.year} 年。`, facts: () => [['began', `${a.year}`]] }])),
  ...Object.fromEntries(M.LEVELS.map((l, i) => [`lv${i}`, { text: `${l.name}（${l.ja}），為 ${l.to}。`, facts: () => [['says', l.say], ['means', l.en]] }])),
  flyer: { text: "一張為 Atlas 撰寫的傳單：宣傳資料。對象那一行為紅色；邀請第二群人的那一行為藍色。", facts: () => [['audience', '小学生'], ['also', '保護者']] },
  views: { text: "兩位說話者的論點分成兩欄。連線連起兩人共同的那個論點。", facts: () => [["他們意見一致", M.VIEWS[0].points[M.AGREE]]] },
  loans: { text: "片假名外來語，每個都來自不同的接觸。", facts: s => { const l = M.LOANS[M.turn(s, 'loan', M.LOANS.length).k]; return [[l.w, `${l.en}，自${l.from}起`]]; } },
  teboard: { text: "て形：辭書形的詞尾決定規則。", facts: s => { const t = M.TE[M.turn(s, 'te', M.TE.length).k]; return [[t.dict, t.te], ['rule', t.rule]]; } },
  chain: { text: "一串て形；只有最後一個動詞承載時態。", facts: () => [["時態來自", M.CHAIN.at(-1).w]] },
  day: { text: "一天的固定用語，6:00 到 22:00。", facts: s => { const d = M.dayU(M.U(s, 'day')); return [['hour', `${Math.floor(d.now)}:00`]]; } },
  ...Object.fromEntries(M.DAY.map((d, i) => [`d${i}`, { text: `${d.say}: ${d.en}.`, facts: () => [['at', `${d.h}:00`], ['reply', d.reply || 'none']] }])),
  genko: { text: "原稿用紙：每格一個字，標點與小假名也包括在內。", facts: s => { const k = M.turn(s, 'genko', M.RULES.length).k; return [[`rule ${k + 1}`, M.RULES[k].rule]]; } },
  ne: { text: "一個由最後一個助詞決定語氣的句子。", facts: s => { const n = M.NE[M.neU(M.U(s, 'ne')).k]; return [[n.end, n.does]]; } },
  email: { text: "一封分成五個部分的電子郵件回信：問候、兩個回答、反問一個問題、結尾。", facts: s => { const k = M.emailU(M.U(s, 'email')).k; return [['part', M.EMAIL.parts[k].name]]; } },
  ...Object.fromEntries(M.STORY.map((st, i) => [`f${i}`, { text: `第 ${i + 1} 幅圖：${st.pic}。`, facts: () => [["連接詞：", `${st.join} (${st.en})`]] }])),
  joins: { text: "把故事從一幅圖帶到下一幅圖的連接詞。", facts: () => M.STORY.map(s => [s.join, s.en]) },
  ...Object.fromEntries(M.WRITING.tasks.map((t, i) => [`t${i}`, { text: `${t.name}：${M.POINTS[i]} 分。`, facts: () => t.rows.map(([n, p]) => [n, `${p}`]) }])),
  rubric: { text: `兩個寫作題共用 ${M.WRITING.minutes} 分鐘。`, facts: () => [['each', `占考試的 ${M.WRITING.weight}%`]] },
};
