// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the flyer, the conversation, the email, the story) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced
// through listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where
// it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

const ja = t => `<span lang="ja">${t}</span>`;
const rb = (w, r) => `<ruby>${w}<rt>${r}</rt></ruby>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "聞く") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="ja">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "第2章", title: "言語と文化", sub: "言語は、それを話す人々をどう運ぶか",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: who you are talking to changes the words you choose, and the words a language borrows tell its history.</p>
      <p>Japanese travelled with the people who left Japan. The figure lights Japan (red), then two of the places where organized emigration began (blue): ${M.ABROAD.map(a => `${a.name} (${ja(a.ja)}), ${a.year}`).join('; ')}. The first, in ${M.HAWAII.year}, went to ${M.HAWAII.name} (${ja(M.HAWAII.ja)}), off this map in the mid-Pacific. Brazil now has the largest community of Japanese descent outside Japan, and in São Paulo and Honolulu Japanese is still a heritage language passed between generations.</p>
      <p>The unit’s learning objectives are about reading people as well as words: who a text is for and what its speaker thinks and feels. Its grammar is the grammar of relationships and of storytelling: the levels of politeness, and the te-form that strings actions into a story. Its free-response tasks are the two writing questions, the <b>Story Narration</b> and the <b>Email Response</b>.</p>
      <p>The essential question: ${ja('言語と文化はどのように影響し合っていますか。')} (How do language and culture influence each other?)</p>`,
    cam: { target: [ST.map + 5.1, 0, 0.7], az: 0, el: 70, dist: 136 }, lit: 'japan', look: {}, scene: 'map',
    fig: "世界の中の日本語",
  },
  {
    kicker: '2.1 · register', title: "距離としての丁寧さ", sub: "普通体、です・ます、敬語",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. In Japanese the register is in the verb itself.</p>
      <p>The figure stands the same question at three distances, one lit at a time:</p>
      <table class="data"><tr><th>level</th><th>to</th><th>says</th></tr>${M.LEVELS.map(l => row([`${ja(rb(l.ja, l.read))} ${l.name}`, l.to, `${ja(l.say)}<br>${l.en}`])).join('')}</table>
      <p>Keigo works two ways: <b>honorific</b> verbs raise the other person (their actions), <b>humble</b> verbs lower you (your actions toward them). A few common verbs have their own words:</p>
      <table class="data"><tr><th></th><th>polite</th><th>honorific (them)</th><th>humble (me)</th></tr>${M.KEIGO.map(k => row([k.en, ja(k.polite), ja(k.hon), ja(k.hum)])).join('')}</table>
      <p>For the exam, です・ます is the safe default: the Email Response to a teacher or community member and every spoken task. Mixing levels (${ja('行く')} in one sentence, ${ja('行きます')} in the next) is the register slip the rubric’s language-control row names: ‘shifts between registers.’</p>
      ${one('先生も、明日の発表会にいらっしゃいますか。', "聞いてみよう：先生への敬語")}`,
    cam: { target: [ST.reg, 1, 0], az: 0, el: 40, dist: 40 }, lit: 'lv1', look: {}, scene: 'reg',
    fig: "同じ質問を三つの距離で",
  },
  {
    kicker: '2.2 · the intended audience', title: "だれに向けたものか", sub: "宣伝の資料とその読み手",
    body: `
      <p class="lede">Determine the intended audience. A text names its readers, or shows them in its words.</p>
      <p>A flyer, written for Atlas (the library is hypothetical):</p>
      ${passage(M.FLYER.lines)}
      <p>The audience is in line ${M.FLYER.audience + 1} (red): ${ja('小学生のみなさん')}, elementary-school children. The clues pile up: the easy invitation ${ja('〜してみませんか')} (why not try …?), the reassurance that beginners are welcome, and the kana-heavy spelling. Line ${M.FLYER.also + 1} (blue) adds a second group: ${ja(`${rb('保護者', 'ほごしゃ')}の方`)}, parents or guardians, addressed more formally with ${ja('ご参加いただけます')}.</p>
      <p>Audience questions ask ‘For whom is this flyer intended?’ The wrong choices are usually people the text mentions but does not address: here, the teacher (${ja('先生')}) or the library staff.</p>
      <p>Words to know: ${ja('書道')} (calligraphy), ${ja('筆')} (brush), ${ja('持ち物')} (what to bring), ${ja('もうしこみ')} (sign-up).</p>`,
    cam: { target: [ST.promo, 2.6, 0], az: -6, el: 8, dist: 22 }, lit: 'flyer', look: {}, scene: 'promo',
    fig: "読み手を名指す行",
  },
  {
    kicker: '2.3 · point of view', title: "二つの視点", sub: "職場での敬語についての会話",
    body: `
      <p class="lede">Determine the points of view, perspectives, tone, or attitude. Conversation is a listening task type: two speakers, and questions on what each one thinks.</p>
      <p>Two students talk about a part-time job (written for Atlas):</p>
      ${say(M.CONVO, "会話を聞く")}
      <p>The figure sorts their points into two columns. Aya (A) worries that bad keigo is rude to customers and thinks working will teach it. Ken (B) thinks memorizing the manual is enough and that daily practice is a burden. One tie (red) joins them: both say keigo is hard (${ja('難しい')}).</p>
      <p>How speakers signal a view:</p>
      <ul>
        <li>${ja('〜と思う')} (I think …), ${ja('〜んじゃない？')} (isn’t it …?: a soft suggestion), ${ja('そうかなあ')} (I wonder: polite doubt).</li>
        <li>${ja('でも')} (but) turns from agreement to disagreement: listen for what comes after it.</li>
        <li>Casual speech between friends drops です・ます: ${ja('始めるんだ')}, ${ja('大変だよ')}. That too tells you who they are to each other.</li>
      </ul>`,
    cam: { target: [ST.views, 1.6, 0], az: 0, el: 22, dist: 34 }, lit: 'views', look: {}, scene: 'views',
    fig: "二人の話し手が同意するところ",
  },
  {
    kicker: '2.4 · loanwords', title: "外から来た言葉", sub: "カタカナ語とその歴史",
    body: `
      <p class="lede">言語の借用語は、その接触の記録です。日本語はそれをカタカナで書きます。</p>
      <table class="data"><tr><th></th><th>意味</th><th>出どころ</th></tr>${M.LOANS.map(l => row([ja(l.w), l.en, `${l.from}: <i>${l.src}</i>`])).join('')}</table>
      <ul>
        <li>最も古いものは、16世紀のポルトガルの商人や宣教師（${ja('パン')}）と、江戸時代に長崎での貿易を許された唯一のヨーロッパの国、オランダ（${ja('コーヒー')}）から来ました。</li>
        <li>多くの英語は縮められます：${ja('テレビ')}、${ja('スマホ')}（スマートフォン）、${ja('コンビニ')}（コンビニエンスストア）。</li>
        <li>日本で英語の部品から作られ、英語にはない意味をもつものもあります：${ja('サラリーマン')}（給料をもらって働く会社員）。</li>
      </ul>
      <p>知らないカタカナに出会ったら、声に出してみましょう。音が英語に導いてくれることがよくあります。ただし、文脈で意味を確かめましょう。${ja('アルバイト')} は仕事一般ではなく、アルバイトです。</p>`,
    cam: { target: [ST.loan, 0.6, 0.6], az: 0, el: 42, dist: 38 }, lit: 'loans', look: {}, scene: 'loan',
    fig: "五つの語の出どころ",
  },
  {
    kicker: '2.5 · the te-form', title: "て形", sub: "語尾ごとに一つの規則",
    body: `
      <p class="lede">て形は動詞をつなぎ、依頼（${ja('〜てください')}）を作り、${ja('〜ている')}を組み立てます。物語に最も必要な動詞の形です。</p>
      <p>る動詞は ${ja('る')} を取って ${ja('て')} をつけます。ほかの動詞（う動詞）は、規則が最後のかなで決まります。ボードは一行ずつ光ります：</p>
      <table class="data"><tr><th>語尾</th><th>辞書形</th><th>て形</th><th></th></tr>${M.TE.map(t => row([ja(t.rule), ja(t.dict), ja(t.te), t.en])).join('')}</table>
      <p>二つの落とし穴：${ja('行く')} は ${ja('く')} で終わりますが、${ja('行いて')} ではなく ${ja('行って')} をとります。また、${ja('る')} で終わる動詞にも う動詞があります：${ja("帰る → 帰って")}、${ja("入る → 入って")}、${ja("走る → 走って")}。</p>
      <p>過去（${ja('た')}）の形もまったく同じ規則に従います：${ja("買って / 買った")}、${ja("読んで / 読んだ")}。一つ覚えれば両方わかります。</p>`,
    cam: { target: [ST.te, 0, 0.4], az: 0, el: 60, dist: 30 }, lit: 'teboard', look: {}, scene: 'te',
    fig: "辞書形からて形へ",
  },
  {
    kicker: '2.6 · verb chains', title: "動作をつなぐ", sub: "て、て、て、そして最後に時制",
    body: `
      <p class="lede">日本語の文は、動作の連続をまるごと運べます。最後を除くすべての動詞がて形になり、最後の一つだけが時制と丁寧さを担います。</p>
      <p>${ja(`${rb('朝', 'あさ')}${rb('起', 'お')}きて、${rb('顔', 'かお')}を${rb('洗', 'あら')}って、ご${rb('飯', 'はん')}を${rb('食', 'た')}べて、${rb('学校', 'がっこう')}に${rb('行', 'い')}きました。`)}</p>
      <p>図では、て形（赤）が順に現れ、最後の動詞（青）が連なりを閉じます：${M.CHAIN.map(c => c.en).join(' ')} ${ja('行きました')} が過去で丁寧なので、連なり全体が過去で丁寧になります。</p>
      <ul>
        <li>て形は「そして次に」を表し、動作はその順に起こります。</li>
        <li>順番に関係のない二つの動作には ${ja('〜たり〜たりします')} を使います：${ja('週末は本を読んだり、映画を見たりします')}。</li>
        <li>いつまでも連ねてはいけません。一文に三つか四つの動作なら読みやすく、十では一覧のようになります。</li>
      </ul>
      <p>物語の叙述は、まさにこれを評価します。動作を順に、つなげて、各文の終わりで時制を正しく。</p>`,
    cam: { target: [ST.chain, 0.6, 0.6], az: 0, el: 40, dist: 40 }, lit: 'chain', look: {}, scene: 'chain',
    fig: "四つの動作、一つの時制",
  },
  {
    kicker: '2.7 · culturally relevant expressions', title: "一日の言葉", sub: "決まった表現とその返事",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Japanese daily life runs on set phrases, each with its moment and often its fixed reply.</p>
      <table class="data"><tr><th>when</th><th>you say</th><th>the reply</th></tr>${M.DAY.map(d => row([d.en, ja(d.say), d.reply ? ja(d.reply) : '—'])).join('')}</table>
      <p>The figure runs one day from ${6}:00 to ${22}:00; each phrase rises at its hour (red), its reply beside it (blue).</p>
      <p>These are practices that carry perspectives. ${ja('いただきます')} uses the humble verb for <i>receive</i>: thanks to everyone (and everything) that made the meal. ${ja('いってきます')} means ‘I’ll go and come back’: leaving is spoken as a promise to return. ${ja('お疲れさまでした')} acknowledges shared effort.</p>
      <p>Using one where it fits (${ja('よろしくお願いします')} to end a self-introduction, ${ja('お返事を楽しみにしています')} to close an email) is what the rubrics mean by ‘culturally relevant expressions.’</p>`,
    cam: { target: [ST.day, 1.6, 0.4], az: 0, el: 28, dist: 44 }, lit: 'day', look: {}, scene: 'day',
    fig: "決まった言い回しの一日",
  },
  {
    kicker: '2.8 · written conventions', title: "正しく書く", sub: "かな、漢字、原稿用紙の升",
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
    fig: "一升に一字",
  },
  {
    kicker: '2.9 · tone and attitude', title: "ね と よ", sub: "最後の音節が調子を決める",
    body: `
      <p class="lede">A Japanese sentence often ends with a small particle that tells you how the speaker stands toward the listener. Tone questions live there.</p>
      <table class="data">${M.NE.map(n => row([ja(n.words.join('')), n.does, n.en])).join('')}</table>
      <p>The figure turns the last tile from ${ja('ね')} to ${ja('よ')}; nothing else changes, and the sentence goes from shared to informative.</p>
      <ul>
        <li>${ja('ね')}: agreement and warmth. ${ja('いい天気ですね')} is small talk; it expects ${ja('そうですね')}.</li>
        <li>${ja('よ')}: news or emphasis. Pushed hard, it can sound insistent.</li>
        <li>${ja('か')}: a question. ${ja('かなあ')}: wondering aloud, often a polite doubt.</li>
      </ul>
      ${say([['A', 'この絵、きれいですね。'], ['B', 'そうですね。あ、この画家、来月も展示会をしますよ。']], "聞いてみよう：ね、そして よ")}`,
    cam: { target: [ST.ne, 0.6, 0.6], az: 0, el: 42, dist: 26 }, lit: 'ne', look: {}, scene: 'ne',
    fig: "最後のタイルが変わる",
  },
  {
    kicker: '2.10 · the Email Response', title: "メール返信", sub: "二つの問いに、順に、言葉づかいを守って答える",
    body: `
      <p class="lede">試験の問題4：友人または地域の人からのメールを読み、二つの依頼の両方に答える返信を入力します。試験の${M.WRITING.weight}%（${M.EMAIL.points}点）で、物語の叙述とあわせて${M.WRITING.minutes}分です。</p>
      <p>CED の見本のメールは ${ja(M.EMAIL.from)}（件名 ${ja(M.EMAIL.subject)}）からで、あなたの国にはどんな季節の行事があるか、どれが一番好きか、そしてなぜかを尋ねます。Atlas のために書かれた返信を、五つの部分に分けます（図は一つずつ順に滑り出します）：</p>
      <table class="data">${M.EMAIL.parts.map(p => row([p.name, ja(p.ja)])).join('')}</table>
      <p>採点基準の三つの行と、それぞれで最高点を得るもの：</p>
      <ul>${M.EMAIL.rows.map(([n, p]) => `<li><b>${n}</b>（${p}点）${n === 'Message development' ? "：二つの依頼の両方に、詳細と例を添えて答える" : n === 'Organization' ? "：あいさつと結びがあり、考えをつなぐ手段がある" : "：語彙と構造が多様で、誤りが少なく、全体で言葉づかいが一つに保たれている"}。</li>`).join('')}</ul>
      <p>点を失う例：最初の質問にだけ答える、または、理由も例もなく、それぞれ一行で二つに答える。依頼1に答え、次に依頼2に答え、それぞれに ${ja('たとえば')} か ${ja('〜からです')} を添えましょう。</p>`,
    cam: { target: [ST.email + 0.6, 1, 0], az: -10, el: 32, dist: 26 }, lit: 'email', look: {}, scene: 'email',
    fig: "返信の五つの部分",
  },
  {
    kicker: '2.11 · the Story Narration', title: "ストーリー・ナレーション", sub: "四枚の絵、一つの物語、つなげて",
    body: `
      <p class="lede">試験の問題3：四枚の絵と、「絵の順に沿った」物語を書きます。${M.POINTS[0]}点、試験の${M.WRITING.weight}%です。</p>
      <p>図は四枚の絵を並べ、物語を進める言葉（赤）で順につなぎます。その見本の物語（Atlas のために書かれたもの）：</p>
      ${passage(M.STORY.map(s => s.ja))}
      <table class="data">${M.STORY.map((s, i) => row([`${i + 1}`, ja(rb(s.join, s.read)), s.en, s.pic])).join('')}</table>
      <p>採点基準は、物語の展開（四枚の絵すべて、完結した物語、詳細と会話）、構成（はじめ、なか、おわりが、つなぎの手段でつながっている）、言語の制御を採点します。そこで：</p>
      <ul>
        <li>一枚の絵につき一、二文、過去形で、です・ます か普通体のどちらかで、両方は使いません。</li>
        <li>どの絵にも描かれていない詳細（なぜ傘を忘れたか）と、${ja('「」')} での会話の一言が、物語を説明から引き上げます。</li>
        <li>登場人物は ${ja('が')} で紹介し、そのあとは ${ja('は')} で続けます（第1章）。</li>
      </ul>`,
    cam: { target: [ST.story, 0.8, 0.6], az: 0, el: 40, dist: 50 }, lit: 'joins', look: {}, scene: 'story',
    fig: "順につながれた四枚の絵",
  },
  {
    kicker: "試験 · 書く課題", title: "書く課題の採点のしくみ", sub: "二つの課題、それぞれ三つの行",
    body: `
      <p class="lede">第I部のパートB：${M.WRITING.minutes}分で二つの書く課題、それぞれ${M.POINTS[0]}点で、それぞれ試験の${M.WRITING.weight}%です。</p>
      <table class="data"><tr><th>行</th>${M.WRITING.tasks.map(t => `<th>${t.name}</th>`).join('')}</tr>${[0, 1, 2].map(i => row([M.WRITING.tasks[0].rows[i][0].replace('Narrative', 'Narrative / message'), ...M.WRITING.tasks.map(t => `${t.rows[i][1]} points`)])).join('')}</table>
      <p>図は各課題の行を点数の棒として描きます。二つの採点基準は同じ形です。内容3点、構成2点、言語3点。つまり、短くて無難な答えでは高い得点にならないということです。内容と構成の合計は8点中5点で、どちらも、展開してつなげるのに十分な量を書くことが必要です。</p>
      <ul>
        <li>それぞれに1分ほどかけて計画しましょう。各絵で何が起こるか、各依頼に何と答えるか。</li>
        <li>まず最後まで書き、最後の数分で助詞、動詞の語尾、言葉づかいを確認しましょう。</li>
        <li>入力：IME はかなを漢字に変えます。かなは間違いになりませんが、間違った漢字は間違いになりえます。迷ったらかなのままにしておきましょう。</li>
      </ul>`,
    cam: { target: [ST.rubric, 1.4, 0.6], az: 0, el: 24, dist: 30 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "内容、構成、言語",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "紙のレリーフの世界。太平洋とアメリカ大陸に切り取っている。", facts: () => [['lit', "日本と、日系人の三つの共同体"]] },
  japan: { text: "日本。日本語が国の言語である国。", facts: () => [['language', '日本語']] },
  ...Object.fromEntries(M.ABROAD.map((a, i) => [`a${i}`, { text: `${a.name}（${a.ja}）：日本からの組織的な移民は${a.year}年に始まった。`, facts: () => [['began', `${a.year}`]] }])),
  ...Object.fromEntries(M.LEVELS.map((l, i) => [`lv${i}`, { text: `${l.to}の${l.name}（${l.ja}）。`, facts: () => [['says', l.say], ['means', l.en]] }])),
  flyer: { text: "Atlas のために書かれたちらし：宣伝の資料。聞き手の行は赤で、二つ目の集団を誘う行は青。", facts: () => [['audience', '小学生'], ['also', '保護者']] },
  views: { text: "二人の話し手の要点を二つの列に。線は、二人が共通して述べている一点を結ぶ。", facts: () => [["2人は一致している", M.VIEWS[0].points[M.AGREE]]] },
  loans: { text: "カタカナの外来語。それぞれ別の接触から来ている。", facts: s => { const l = M.LOANS[M.turn(s, 'loan', M.LOANS.length).k]; return [[l.w, `${l.en}、${l.from}から`]]; } },
  teboard: { text: "て形：辞書形の語尾が規則を決める。", facts: s => { const t = M.TE[M.turn(s, 'te', M.TE.length).k]; return [[t.dict, t.te], ['rule', t.rule]]; } },
  chain: { text: "て形の連なり。時制を担うのは最後の動詞だけ。", facts: () => [["時制の出どころ", M.CHAIN.at(-1).w]] },
  day: { text: "決まった言い回しの一日、6:00から22:00まで。", facts: s => { const d = M.dayU(M.U(s, 'day')); return [['hour', `${Math.floor(d.now)}:00`]]; } },
  ...Object.fromEntries(M.DAY.map((d, i) => [`d${i}`, { text: `${d.say}: ${d.en}.`, facts: () => [['at', `${d.h}:00`], ['reply', d.reply || 'none']] }])),
  genko: { text: "原稿用紙：一升に一字。句読点と小さいかなも含む。", facts: s => { const k = M.turn(s, 'genko', M.RULES.length).k; return [[`rule ${k + 1}`, M.RULES[k].rule]]; } },
  ne: { text: "最後の助詞が調子を決める文。", facts: s => { const n = M.NE[M.neU(M.U(s, 'ne')).k]; return [[n.end, n.does]]; } },
  email: { text: "五つの部分からなるメールの返信：あいさつ、二つの答え、逆の質問、結び。", facts: s => { const k = M.emailU(M.U(s, 'email')).k; return [['part', M.EMAIL.parts[k].name]]; } },
  ...Object.fromEntries(M.STORY.map((st, i) => [`f${i}`, { text: `絵${i + 1}：${st.pic}。`, facts: () => [["つなぐ言葉", `${st.join} (${st.en})`]] }])),
  joins: { text: "物語を一枚の絵から次の絵へ運ぶ、つなぎの言葉。", facts: () => M.STORY.map(s => [s.join, s.en]) },
  ...Object.fromEntries(M.WRITING.tasks.map((t, i) => [`t${i}`, { text: `${t.name}：${M.POINTS[i]}点。`, facts: () => t.rows.map(([n, p]) => [n, `${p}`]) }])),
  rubric: { text: `二つの書く課題は${M.WRITING.minutes}分を共有する。`, facts: () => [['each', `試験の ${M.WRITING.weight}%`]] },
};
