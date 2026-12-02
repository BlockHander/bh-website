// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the email, the announcement, the audio scripts) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana (<ruby>) on harder kanji, and
// voiced through listen() (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026)
// is quoted where it is quoted.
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
    kicker: "第 1 章", title: "家庭與社區", sub: "日本、日語，以及這門課如何進行",
    body: `
      <p class="lede">AP 日語是一門溝通的課程：理解你讀到和聽到的日語，並讓別人理解你，談的是真實地方的真實生活。</p>
      <p>日本有約 ${M.PEOPLE} 百萬人說日語，從夏威夷到聖保羅，也有日裔社群說日語。圖中依序亮起日本的主要地區：${M.REGIONS.map(r => `${ja(rb(r.ja, r.read))} (${r.name})`).join(', ')}。</p>
      <p>College Board 以三種<b>溝通模式</b>建構這門課：</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>這六個單元是主題，不是文法章節：${M.UNITS.join(', ')}。文法會在任務需要時出現。這裡的每一章各取一個主題、它的學習目標、各題型的閱讀與音訊，以及這些任務所需的文法與詞彙。</p>
      <p>第 1 單元問：${ja('日本語を話す社会で、「家族」はどのように出来ていますか。')}（在說日語的社會中，什麼構成一個家庭？），以及家庭與社群如何經歷當今的世界。</p>
      <p>頁面說明：這裡的日語只用 AP 課程列表中的漢字，較難的字上方用小假名（振假名）標讀音，就像日本教科書的印法。</p>
`,
    cam: { target: [ST.map, 0, -1], az: 0, el: 66, dist: 92 }, lit: 'r1', look: {}, scene: 'map',
    fig: "說日語的地方",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "產品、習俗、觀念", sub: "人們製造什麼、做什麼，以及為什麼",
    body: `
      <p class="lede">考試評分的每一個文化重點，都歸結為 CED 精確使用的三個詞。</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}s</b> (${ja(p.ja)}): ${p.def}.</li>`).join('')}</ul>
      <p>圖中建立了一個例子，新年（${ja(rb('お正月', 'おしょうがつ'))}）。<b>產物</b>是 ${ja('おせち料理')}，裝在堆疊盒子裡的菜餚（藍色），每一道都帶著一個願望：</p>
      <table class="data">${M.OSECHI.map(([w, r, en, wish]) => row([ja(rb(w, r)), en, wish])).join('')}</table>
      <p><b>實踐</b>：一家人在元旦聚在一起，一同吃御節料理，並進行這一年的第一次參拜神社，${ja(rb('初詣', 'はつもうで'))}。在兩者底下是<b>觀點</b>（紅色）：${M.PPP[2].eg}。</p>
      <p>觀點被畫成其他東西所站的地面，因為評分指引就是這樣使用它：簡報中文化理解那一列要求的例子，要顯示「文化觀點與文化產物／實踐之間的關係」。說出菜名是描述；說出為什麼吃每一道才是解釋。</p>
`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "站在觀念之上的習俗",
  },
  {
    kicker: '1.2 · reading kana and kanji', title: "一個句子裡的三種文字", sub: "漢字表意，平假名表文法，片假名表外來語",
    body: `
      <p class="lede">每一道細節題都從讀懂句子開始，而一個日語句子混用三種文字。</p>
      <p>${ja(`${rb('私', 'わたし')}はアメリカの${rb('高校生', 'こうこうせい')}です。`)}（我是美國的高中生。）圖中依序亮起每一種文字：</p>
      <table class="data"><tr><th>文字</th><th>作用</th><th>數量</th></tr>${M.SCRIPTS.map(s => row([`${ja(s.ja)} ${s.name}`, s.does, s.n])).join('')}</table>
      <p>這個模式是閱讀的工具。一串漢字通常是內容（名詞、動詞詞幹）；後面的平假名則是文法（助詞、詞尾）：${ja('食べます')} 是漢字 食「吃」+ ${ja('べます')}。片假名標示借來的詞：${ja('アメリカ')}（美國）、${ja('ホームステイ')}（寄宿家庭）、${ja('パーティー')}（派對）。把它念出來，常會發現它其實是英語。</p>
      <p>詞與詞之間沒有空格，所以從漢字轉到平假名的地方，就是你的眼睛找到詞的分界之處。遇到新的漢字時，周圍的語境與平假名仍然能告訴你它是哪一類詞。</p>
`,
    cam: { target: [ST.scripts, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'scripts', look: {}, scene: 'scripts',
    fig: "漢字、平假名、片假名",
  },
  {
    kicker: '1.3 · correspondence', title: "一封信：目的與細節", sub: "為什麼寫，以及它告訴你什麼",
    body: `
      <p class="lede">Correspondence is one of the reading task types: a letter or an email, and questions on why it was written and what it says.</p>
      <p>An email from a host mother, written for Atlas (the family is hypothetical). ${ja(`${rb('件名', 'けんめい')}：${M.LETTER.subject}`)}</p>
      ${passage(M.LETTER.lines)}
      <p>The <b>purpose</b> (red) is sentence ${M.LETTER.main + 1}: the family is looking forward to Kate’s homestay next month. Sentence 1 is only a greeting (${ja('はじめまして')}: nice to meet you, for a first contact). Everything after sentence 2 is <b>detail</b> (blue) that a question can ask about:</p>
      <ul>
        <li>How many people are in the family? ${ja('五人家族')}: ${M.LETTER.people}, counting the writer.</li>
        <li>Who grows vegetables? ${ja('夫の母')}, her husband’s mother.</li>
        <li>What does she invite Kate to? A festival at the neighborhood shrine (${ja('神社のお祭り')}).</li>
        <li>What does she ask Kate to tell her? Anything she can’t eat (${ja('食べられない物')}).</li>
      </ul>
      <p>Expect paraphrase: a choice will say ‘grandmother’ where the letter says ${ja('夫の母')}, or ‘food allergies or dislikes’ for ${ja('食べられない物')}. And notice how she names her family: ${ja('夫')}, ${ja('娘')}, ${ja('息子')}, the plain words for one’s own people. Page 9 explains why.</p>`,
    cam: { target: [ST.read, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'letter', look: {}, scene: 'read',
    fig: "這封信的重點句",
  },
  {
    kicker: '1.4 · instructional guidance', title: "指示說明", sub: "一個社區說明怎麼倒垃圾",
    body: `
      <p class="lede">指示說明是一種聽力題型：口頭說出的指示、規則或時間表。題目要求準確的細節。</p>
      <p>一個社區自治會歡迎新住戶（為 Atlas 撰寫；這個城鎮為假設）：</p>
      ${say(M.NOTICE, "聽這則公告", 'announcement')}
      <p>把家庭垃圾依種類分類，各在固定的一天丟，是日本各地真實的做法；每個城市自訂日期與規則。圖中一週從週一排到週日（${ja(M.DAYS.join('・'))}），可燃垃圾為紅色，可回收物為藍色：</p>
      <table class="data">${M.GOMI.map(g => row([ja(M.DAYS[g.day] + '曜日'), g.read ? ja(rb(g.ja, g.read)) : ja(g.ja), g.en])).join('')}</table>
      <p>這類資料來源的題目會問什麼、何時、何處：早上 ${M.BY} 前拿出去（${ja('朝八時までに')}），放在公民活動中心前說好的地點（${ja('公民館の前')}），絕不能前一晚就放。也要聽原因：${ja('カラスがごみを散らかしてしまいますから')}，烏鴉會把它弄散。用 ${ja('から')} 說出的原因，是「為什麼」題最喜歡出的目標。</p>
      <p>星期：${ja('月・火・水・木・金・土・日')}（月、火、水、木、金、土、日），每個再加上 ${ja('曜日')}。</p>
`,
    cam: { target: [ST.gomi, 1.2, 0], az: 0, el: 30, dist: 26 }, lit: 'week', look: {}, scene: 'gomi',
    fig: "一週的倒垃圾日",
  },
  {
    kicker: '1.5 · audio and chart', title: "音訊與圖表", sub: "一則廣播報導，旁邊附一份調查",
    body: `
      <p class="lede">「音訊與圖表」是一種聽力題型：你先讀一張圖表，再聽一段同一主題的音訊，題目會問各自的內容，也問兩者合起來的內容。</p>
      <p>這張圖表（針對 ${M.SURVEY.n.toLocaleString('en-US')} 名高中生的假設性調查）：</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      <p>現在是這則報導，由一位播報員和一位學生說明（為 Atlas 撰寫）：</p>
      ${say(M.REPORT, "聽這則報導", 'report')}
      <p>音訊把圖表的數字變成文字。${M.SURVEY.rows[0][2]}% 變成 ${ja(rb('約四割', 'やくよんわり'))}，約十分之四（${ja('割')} 是十分之一）；${M.SURVEY.rows[M.CHART_KEY][2]}% 變成 ${ja('十人に一人ぐらい')}，約十分之一（圖中為紅色）。然後學生說出圖表給不了的原因：父母工作到很晚，以及週日晚上全家一起吃火鍋。</p>
      <p>要認識的圖表用語：${ja('約')}（大約）、${ja('割')}（十分之一）、${ja('半分')}（一半）、${ja('増える')}（增加）、${ja('減る')}（減少）、${ja('一方')}（另一方面）。</p>
`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 30 }, lit: 'key', look: {}, scene: 'chart',
    fig: "報導談到的那根長條",
  },
  {
    kicker: '1.6 · particles and word order', title: "助詞承載角色", sub: "動詞放最後；其餘的可以移動",
    body: `
      <p class="lede">英語靠語序來表示誰做了什麼。日語則用助詞，也就是每個名詞後面的小平假名詞來表示，並把動詞放在句尾。</p>
      <p>${ja(`${rb('母', 'はは')}は${rb('毎朝', 'まいあさ')}${rb('台所', 'だいどころ')}でお${rb('弁当', 'べんとう')}を${rb('作', 'つく')}ります。`)} 我媽媽每天早上在廚房做便當。</p>
      <p>圖中每個名詞都帶著它的助詞（紅色）一起移動，詞組互換位置；動詞（藍色）始終不離句尾。三種語序意思相同，因為說明誰做什麼的是助詞，不是位置：</p>
      <table class="data">${M.PARTICLES.map(p => row([ja(p.p), p.does, ja(p.eg), p.en])).join('')}</table>
      <p>預設的順序是主題、時間、地點、受詞、動詞，這也是寫作時最安全的順序。但是聽的時候，不要等語序來告訴你角色：要聽 ${ja('は')}、${ja('を')}、${ja('に')}、${ja('で')}。而且一個句子要到動詞才算結束：${ja('作ります')} 與 ${ja('作りません')}（不做）只有最後的音節不同。</p>
      <p>注意拼寫：主題助詞寫成 ${ja('は')}，但念 <i>wa</i>；受詞助詞寫成 ${ja('を')}，念 <i>o</i>。</p>
`,
    cam: { target: [ST.order, 0.6, 0.4], az: 0, el: 42, dist: 44 }, lit: 'order', look: {}, scene: 'order',
    fig: "詞組會移動；動詞留在最後",
  },
  {
    kicker: '1.7 · wa and ga', title: "は 與 が", sub: "主題，與新資訊",
    body: `
      <p class="lede">兩者都可以放在主詞後面，差別在於聽者已經知道什麼。</p>
      <table class="data"><tr><th>問題</th><th>回答</th><th></th></tr>${M.WAGA.map(w => row([ja(w.q) + `<br>${w.qen}`, ja(w.a.join('')), w.en])).join('')}</table>
      <ul>
        <li><b>${ja('が')}</b> 把主詞標為新聞：回答<i>誰？</i>或<i>什麼？</i>疑問詞用 ${ja('が')}（${ja('だれが')}、${ja('何が')}），它們的答案也是。</li>
        <li><b>${ja('は')}</b> 標出主題，也就是已經擺在桌上的事物：「至於我奶奶……」。它也會形成對比：${ja('祖母は来ませんでした')} 暗示別人有來。</li>
        <li>在喜歡、想要與能力之後，受詞用 ${ja('が')}：${ja('すしが好きです')}、${ja('日本語が分かります')}。第 10 頁會用到這個。</li>
      </ul>
      <p>寫作的經驗法則：用 ${ja('が')} 引入新事物，再用 ${ja('は')} 繼續談它。${ja('昔、ある村におじいさんがいました。おじいさんは、毎日山へ行きました。')}（很久以前，村子裡有一位老爺爺。老爺爺每天都上山。）日本的故事就是這樣開頭的，而故事敘述正是獎勵這一點。</p>
`,
    cam: { target: [ST.waga - 1.2, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'wg0', look: {}, scene: 'waga',
    fig: "誰來了，以及關於她的事",
  },
  {
    kicker: '1.8 · family vocabulary', title: "我的家人與你的家人", sub: "uchi 與 soto：一個家庭，兩套詞",
    body: `
      <p class="lede">日語對大多數親屬有兩個詞：對外人說自己的家人時用樸素的詞，說別人的家人時用禮貌的詞。</p>
      <p>圖中用兩種方式稱呼同一個家庭：先當作說話者自己的（藍線之內：${ja(rb('内', 'うち'))}，<i>uchi</i>），再當作別人的（紅色：${ja(rb('外', 'そと'))}，<i>soto</i>）。</p>
      <table class="data"><tr><th></th><th>我的……</th><th>你的……</th></tr>${M.TREE.filter(t => t.key !== 'me').map(t => row([t.en, ja(rb(t.mine, t.mr)), ja(t.yours)])).join('')}${M.MORE.map(([w, r, y, en]) => row([en, ja(rb(w, r)), ja(y)])).join('')}</table>
      <ul>
        <li>${ja('私の母は先生です。')} 我媽媽是老師。${ja('田中さんのお母さんは先生ですか。')} 田中先生的媽媽是老師嗎？</li>
        <li>在家裡，人們用禮貌的那一套稱呼彼此：孩子會喊 ${ja('お母さん！')}，絕不會喊 ${ja('はは')}。</li>
      </ul>
      <p>這是一種顯示觀點的實踐：說話者降低自己這一邊，抬高聽者那一邊。同樣的內外界線也貫穿公司與學校，它是第 2 章中禮貌層級的根源。在電子郵件回覆中，說你媽媽用 ${ja('母')}、說朋友的媽媽用 ${ja('お母さん')}，就是評分標準所評的語體的一部分。</p>
`,
    cam: { target: [ST.family, 1, 0.4], az: 0, el: 42, dist: 30 }, lit: 'family', look: {}, scene: 'family',
    fig: "一個家庭，兩種稱呼",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "說出你喜歡什麼、想什麼", sub: "〜が好きです 與 〜と思います",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first pattern for it puts ${ja('が')} where English puts the object.</p>
      <p>${ja(`${rb('好', 'す')}き`)} is an adjective (‘liked’), not a verb, so the thing liked is marked with ${ja('が')}, not ${ja('を')}. In the figure the thing liked (blue) changes and the particle (red) stays: ${M.SUKI.map(s => `${ja(s.words.join(''))} (${s.en})`).join('; ')}.</p>
      <table class="data">${M.OPINION.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <ul>
        <li>An opinion is ${ja('〜と思います')} after the plain form: ${ja('家族と食べるのは大切だと思います。')} I think eating with your family is important.</li>
        <li>A reason follows with ${ja('から')} or ${ja('ので')}: ${ja('にぎやかだから、夏祭りが好きです。')}</li>
      </ul>
      <p>On the speaking tasks an opinion with a reason and an example is worth far more than the opinion alone.</p>
      ${one('私は夏祭りが大好きです。友だちと浴衣を着て、花火を見るのが楽しいからです。', "聽：附有理由的意見")}`,
    cam: { target: [ST.suki, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'suki', look: {}, scene: 'suki',
    fig: "が 標示被喜歡的東西",
  },
  {
    kicker: '1.10 · circumlocution', title: "當你想不到那個詞", sub: "用名詞前面的子句來描述",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary; this is how you keep talking.</p>
      <p>In the figure a speaker doesn’t know the Japanese for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${ja(`${M.GAP.before}${M.GAP.fill.join('')}${M.GAP.after}`)} (On Saturday we’re having a party where everyone brings food.)</p>
      <p>The tool is the Japanese relative clause: the whole description goes <b>before</b> the noun, with the verb in the plain form, and no word for <i>that</i> or <i>where</i>. ${ja('みんなが料理を持ってくる')} + ${ja('パーティー')} = a party everyone brings food to.</p>
      <table class="data">${M.FRAMES.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>The rubric rewards this. A Japanese description, even a long one, keeps you in the language; an English word drops you out of it. Paraphrase is the same move for whole sentences: if a structure goes wrong, restart a simpler one with ${ja('つまり')} (in other words).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 44 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "原本是那個詞的地方，換成一段描述",
  },
  {
    kicker: '1.11 · pronunciation', title: "拍子：音拍", sub: "長母音與小 っ 各占一拍",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. In Japanese that starts with timing.</p>
      <p>Japanese is counted in <b>morae</b>, beats of about equal length: each kana is one beat, and so is ${ja('ん')}, the second half of a long vowel, and the small ${ja('っ')} (a held stop). The figure lays words out as beat tiles of one width. In each pair the longer word has one beat more (red), and that beat changes the meaning:</p>
      <table class="data">${M.MORA.map(m => row([ja(m.a.join('')), m.en[0], ja(m.b.join('')), m.en[1], m.why, one(m.b.join(''), "聽")])).join('')}</table>
      <p>English speakers tend to shorten long vowels and skip ${ja('っ')}, which is how ${ja('おばあさん')} (grandmother) comes out as ${ja('おばさん')} (aunt). Clap the beats while you practice: ${ja('と・う・きょ・う')} is four.</p>
      <p>Japanese also has pitch: ${ja('はし')} can be <i>chopsticks</i> or <i>bridge</i> by which beat is high. Context nearly always settles it, so beats come first.</p>`,
    cam: { target: [ST.mora - 1.5, 0.5, 0], az: 0, el: 52, dist: 36 }, lit: 'm01', look: {}, scene: 'mora',
    fig: "多一拍，就是不同的詞",
  },
  {
    kicker: '1.12 · the Project Q&A', title: "專題問答", sub: "四個問題，每個聽兩次，各 40 秒",
    body: `
      <p class="lede">The exam’s spoken interpersonal task: after your Project Presentation, a recorded interlocutor asks four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth ${M.QA.weight}% of the exam (${M.QA.points} points).</p>
      <p>A practice set, on a presentation about New Year customs:</p>
      ${say(M.QA.intro, "聽：簡介", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `問題 ${i + 1}`, kind: 'prompt', plays: M.QA.plays })} <i>${M.QA.en[i]}</i></li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer in your first sentence, then support it: a reason (${ja('〜からです')}) and an example (${ja('たとえば')}).</li>
        <li>Question 3 asks for the comparison outright: ${ja('私のコミュニティーでは、〜。でも、日本では〜。')}</li>
        <li>Stay polite: the interlocutor uses ${ja('です・ます')}, and so should you.</li>
        <li>Correct yourself out loud when you hear a slip (${ja('あ、すみません、〜です')}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "跨越差距的問題",
  },
  {
    kicker: "考試 · 選擇題", title: "選擇題如何進行", sub: "十一組，每組五題，用英文提問",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two Japanese sources and five questions about them. The questions and choices are in English; the sources are in Japanese.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb a ladder: details, the main idea or purpose, who it is for, the writer’s feelings, a word or a kanji in context (the course description’s own sample asks what ${ja('寮')} means in a letter), and what you can infer.</p>
      <p>Habits that pay:</p>
      <ul>
        <li>Read the questions before the audio plays, so you listen for something.</li>
        <li>An unknown kanji: use the kana around it and the context, as the questions expect.</li>
        <li>Answers follow the order of the source; the last question is often about the whole.</li>
      </ul>`,
    cam: { target: [ST.sets, 1.6, 0.6], az: -10, el: 24, dist: 26 }, lit: 'five', look: {}, scene: 'sets',
    fig: "一份資料，五個問題",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "日本與它的鄰近地區：由四個主要島嶼和許多小島組成的群島，從北方的北海道到南方的沖繩。", facts: () => [['people', `約 ${M.PEOPLE} million`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.ja}, ${r.read}).`, facts: () => [['region', `${i + 1} of ${M.REGIONS.length}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.ja}）：${p.def}。`, facts: () => [['here', p.eg]] }])),
  scripts: { text: "一個句子，三種文字：漢字表意，平假名表文法，片假名表外來詞。", facts: s => { const k = M.turn(s, 'scripts', M.SCRIPTS.length).k; return [['lit', `${M.SCRIPTS[k].name} (${M.SCRIPTS[k].ja})`]]; } },
  letter: { text: "為 Atlas 撰寫的一封電子郵件：書信往來。它的目的是第 2 句；其餘都是細節。", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "目的與它的細節" : p.main > 0.5 && p.back < 0.5 ? "目的" : "目前還沒有"]]; } },
  week: { text: "一個假設城鎮一週的倒垃圾日。可燃垃圾為紅色，可回收物為藍色。", facts: () => [["拿出去的期限", `早上 ${M.BY}:00`]] },
  ...Object.fromEntries(M.GOMI.map((g, i) => [`g${i}`, { text: `${M.DAYS_EN[g.day]}: ${g.en} (${g.ja}).`, facts: () => [['day', `${M.DAYS[g.day]}曜日`]] }])),
  chart: { text: `一份針對 ${M.SURVEY.n.toLocaleString('en-US')} 名學生的調查（假設）：他們多常與家人一起吃晚餐。`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: "報導特別點出的那一列：約十分之一的學生幾乎從不與家人一起吃晚餐。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "音訊資料來源：一位播報員和一位學生，為 Atlas 撰寫。", facts: () => [['lines', `${M.REPORT.length}`]] },
  order: { text: "一個拆成詞組的句子：每個名詞帶著它的助詞（紅色），動詞（藍色）在最後。詞組可以換順序；意思不變。", facts: s => { const k = M.turn(s, 'order', M.ORDERS.length).k; return [['now', M.ORDERS[k].map(c => M.SENT[c].w + (M.SENT[c].p || '')).join('')]]; } },
  ...Object.fromEntries(M.WAGA.map((w, i) => [`wg${i}`, { text: `${w.q} (${w.qen}) → ${w.a.join('')}`, facts: () => [['means', w.en]] }])),
  family: { text: "一個三代同堂的家庭：祖父母在後排，然後是父母，再來是孩子。", facts: s => [["被稱為", M.familyU(M.U(s, 'family')).soto > 0.5 ? "別人的家人（soto）" : "我自己的（uchi）"]] },
  uchi: { text: "Uchi，內團體：對外人說自己的家人時，你用樸素的詞（母、父），而不是禮貌的詞。", facts: () => [["我的母親", "母 (はは)"], ["你的母親", 'お母さん']] },
  suki: { text: "用 好き 表達意見。好き 是形容詞，所以被喜歡的東西用 が，不是 を。", facts: s => { const p = M.sukiU(M.U(s, 'suki')); return [['now', M.SUKI[p.swap > 0.5 && p.back < 0.5 ? 1 : 0].words.join('')]]; } },
  circ: { text: "迂迴說法：句子繼續說下去，在該出現那個詞的地方放一段描述（名詞前面的子句）。", facts: () => [['description', M.GAP.fill.join('')]] },
  missing: { text: `說話者缺少的那個詞（「${M.GAP.missing}」）。換成英語就失去了重點；描述它才能保住。`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.MORA.flatMap((m, i) => [0, 1].map(j => [`m${i}${j}`, { text: `${(j ? m.b : m.a).join('')}: ${m.en[j]}.`, facts: () => [['beats', `${(j ? m.b : m.a).length}`], ["差別", m.why]] }]))),
  people: { text: "對話者（錄音）與你。每個問題聽兩次；你用 40 秒回答。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "四個事先沒見過的問題。至少有一個邀請你做文化比較。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "一組的資料來源：在閱讀部分是一篇文本（一封信、一篇文章、一張圖表、一張傳單、一篇文學文本），在聽力部分是一段錄音。", facts: () => [["考試中的組數", `${M.EXAM.sets}`]] },
  five: { text: "每組五個問題，用英文，依資料的順序。", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
