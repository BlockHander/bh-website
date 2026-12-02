// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the email, the announcement, the audio scripts) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana (<ruby>) on harder kanji, and
// voiced through listen() (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026)
// is quoted where it is quoted.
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
    kicker: "第1章", title: "家族と地域社会", sub: "日本、日本語、そしてこの科目の進め方",
    body: `
      <p class="lede">AP 日本語は、意思を伝え合うための科目です。読んだり聞いたりした日本語を理解し、現実の場所での現実の暮らしについて、自分の考えを伝わるように表します。</p>
      <p>日本語は、日本で約${M.PEOPLE}百万人に話されており、ハワイからサンパウロまで日系人の共同体にも話されています。図は日本の主な地方を順に光らせます：${M.REGIONS.map(r => `${ja(rb(r.ja, r.read))} (${r.name})`).join(', ')}。</p>
      <p>College Board は、この科目を三つの<b>コミュニケーションの様式</b>の上に組み立てています：</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>六つの単元は、文法の章ではなく、テーマです。${M.UNITS.join(', ')}。文法は、課題が必要とするところで出てきます。ここでの各章は一つのテーマを扱い、その学習目標、課題の種類ごとの読み物と音声、そしてその課題に必要な文法と語彙を取り上げます。</p>
      <p>第1単元はこう問います：${ja('日本語を話す社会で、「家族」はどのように出来ていますか。')}（日本語を話す社会で、何が家族をつくるか。）そして、家族と共同体が今日の世界をどう経験するか。</p>
      <p>ページについての注：ここでの日本語は、AP 科目の一覧にある漢字にとどめ、難しいものの上には、日本語の教科書が印刷するのと同じように、小さなかな（ふりがな）で読みを付けています。</p>`,
    cam: { target: [ST.map, 0, -1], az: 0, el: 66, dist: 92 }, lit: 'r1', look: {}, scene: 'map',
    fig: "日本語が話されている場所",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "産物、実践、視点", sub: "人が作るもの、すること、そしてその理由",
    body: `
      <p class="lede">試験が採点する文化の点は、すべて、CED が正確に使う三つの言葉に行き着きます。</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>（${ja(p.ja)}）：${p.def}。</li>`).join('')}</ul>
      <p>図は一つの例、お正月（${ja(rb('お正月', 'おしょうがつ'))}）を組み立てます。<b>産物</b>は ${ja('おせち料理')}、積み重ねた重箱（青）に詰められた料理で、それぞれに願いが込められています：</p>
      <table class="data">${M.OSECHI.map(([w, r, en, wish]) => row([ja(rb(w, r)), en, wish])).join('')}</table>
      <p><b>実践</b>：お正月に家族が集まり、いっしょにおせちを食べ、その年最初の神社参りをします。${ja(rb('初詣', 'はつもうで'))}。両方の下には<b>視点</b>（赤）があります。${M.PPP[2].eg}。</p>
      <p>視点は、ほかのものが立つ地面として描かれます。採点の指針がそれをそう使っているからです。発表の文化理解の行は、「文化的な視点と文化的な産物・実践との関係」を示す例を求めます。料理の名前を挙げるのは描写で、なぜそれぞれを食べるのかを言うのが説明です。</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "視点の上に立つ実践",
  },
  {
    kicker: '1.2 · reading kana and kanji', title: "一つの文に三つの文字", sub: "意味は漢字、文法はひらがな、外来語はカタカナ",
    body: `
      <p class="lede">細部を問う問題はどれも、文を読むことから始まり、日本語の文は三つの文字を混ぜて使います。</p>
      <p>${ja(`${rb('私', 'わたし')}はアメリカの${rb('高校生', 'こうこうせい')}です。`)}（私はアメリカの高校生です。）図は各文字を順に光らせます：</p>
      <table class="data"><tr><th>文字</th><th>働き</th><th>数</th></tr>${M.SCRIPTS.map(s => row([`${ja(s.ja)} ${s.name}`, s.does, s.n])).join('')}</table>
      <p>このパターンは読むための道具です。漢字の連なりはたいてい内容（名詞、動詞の語幹）で、その後のひらがなは文法（助詞、語尾）です。${ja('食べます')} は、漢字の 食（「食べる」）+ ${ja('べます')} です。カタカナは借りてきた語の目印です：${ja('アメリカ')}（アメリカ）、${ja('ホームステイ')}（ホームステイ）、${ja('パーティー')}（パーティー）。声に出すと、英語だったとわかることがよくあります。</p>
      <p>語と語の間にスペースはないので、漢字からひらがなに変わるところで、目が語の切れ目を見つけます。新しい漢字でも、周りの文脈とひらがなが、どんな種類の語かを教えてくれます。</p>`,
    cam: { target: [ST.scripts, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'scripts', look: {}, scene: 'scripts',
    fig: "漢字、ひらがな、カタカナ",
  },
  {
    kicker: '1.3 · correspondence', title: "手紙：目的と詳細", sub: "なぜ書かれたか、そして何を伝えているか",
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
    fig: "手紙の目的を述べる文",
  },
  {
    kicker: '1.4 · instructional guidance', title: "指示の案内", sub: "近所の人が、ごみの出し方を説明する",
    body: `
      <p class="lede">指示の説明は聞き取りの課題の一つで、指示、規則、予定が音声で読み上げられます。問題は詳細を正確に問います。</p>
      <p>自治会が新しい住民を迎えます（Atlas のために書かれたもの。町は架空です）：</p>
      ${say(M.NOTICE, "お知らせを聞こう", 'announcement')}
      <p>家庭ごみを種類ごとに分け、それぞれ決まった日に出すのは、日本各地で実際に行われている習慣で、日や規則は市ごとに決まっています。図では、一週間が月曜日から日曜日（${ja(M.DAYS.join('・'))}）まで進み、燃えるごみは赤、資源ごみは青で表されます：</p>
      <table class="data">${M.GOMI.map(g => row([ja(M.DAYS[g.day] + '曜日'), g.read ? ja(rb(g.ja, g.read)) : ja(g.ja), g.en])).join('')}</table>
      <p>このような資料についての問題は、何を、いつ、どこでを問います。朝${M.BY}時までに出す（${ja('朝八時までに')}）、集会所の前の決められた場所に（${ja('公民館の前')}）、前の晩には決して出さない。理由にも耳を澄ませましょう：${ja('カラスがごみを散らかしてしまいますから')}、カラスが散らかすからです。${ja('から')} で示された理由は、「なぜ」の問題がよく狙うところです。</p>
      <p>曜日：${ja('月・火・水・木・金・土・日')}（月、火、水、木、金、土、日）、それぞれに ${ja('曜日')} がつきます。</p>`,
    cam: { target: [ST.gomi, 1.2, 0], az: 0, el: 30, dist: 26 }, lit: 'week', look: {}, scene: 'gomi',
    fig: "ある一週間のごみの日",
  },
  {
    kicker: '1.5 · audio and chart', title: "音声と図表", sub: "調査が隣にあるラジオのレポート",
    body: `
      <p class="lede">音声とグラフは聞き取りの課題の一つです。グラフを読み、次に同じ話題の音声を聞き、問題はそれぞれと、その両方について問います。</p>
      <p>グラフ（高校生${M.SURVEY.n.toLocaleString('en-US')}人への架空の調査）：</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      <p>では、アナウンサーと生徒によるレポートです（Atlas のために書かれたもの）：</p>
      ${say(M.REPORT, "レポートを聞く", 'report')}
      <p>音声は、グラフの数字を言葉にします。${M.SURVEY.rows[0][2]}%は ${ja(rb('約四割', 'やくよんわり'))}、およそ10人に4人（${ja('割')} は1割）になり、${M.SURVEY.rows[M.CHART_KEY][2]}%は ${ja('十人に一人ぐらい')}、およそ10人に1人（図の赤）になります。そのあと生徒が、グラフには表せない理由を話します。両親の帰りが遅いことと、日曜の夜の家族の鍋です。</p>
      <p>知っておくグラフの言葉：${ja('約')}（約）、${ja('割')}（1割）、${ja('半分')}（半分）、${ja('増える')}（増える）、${ja('減る')}（減る）、${ja('一方')}（一方）。</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 30 }, lit: 'key', look: {}, scene: 'chart',
    fig: "レポートが語る棒",
  },
  {
    kicker: '1.6 · particles and word order', title: "助詞が役割を担う", sub: "動詞は最後に来て、ほかは動かせる",
    body: `
      <p class="lede">英語は、誰が何をしたかを語順で示します。日本語は、助詞、つまり各名詞の後ろに来る小さなひらがなの語で示し、動詞を最後に置きます。</p>
      <p>${ja(`${rb('母', 'はは')}は${rb('毎朝', 'まいあさ')}${rb('台所', 'だいどころ')}でお${rb('弁当', 'べんとう')}を${rb('作', 'つく')}ります。`)} 母は毎朝、台所でお弁当を作ります。</p>
      <p>図では、各名詞が助詞（赤）をつれて動き、文節が場所を入れ替えます。動詞（青）は終わりから動きません。三つの語順はどれも同じ意味です。誰が何をするかを言うのは位置ではなく助詞だからです：</p>
      <table class="data">${M.PARTICLES.map(p => row([ja(p.p), p.does, ja(p.eg), p.en])).join('')}</table>
      <p>基本の語順は、話題、時、場所、目的語、動詞で、書くときはこれが最も安全な順序です。ただし聞くときは、語順が役割を教えてくれるのを待たないでください。${ja('は')}、${ja('を')}、${ja('に')}、${ja('で')} に耳を澄ませましょう。そして、文は動詞まで終わりません。${ja('作ります')} と ${ja('作りません')}（作らない）は、最後の音節だけが違います。</p>
      <p>綴りに注意：話題の助詞は ${ja('は')} と書き、<i>wa</i> と読みます。目的語の助詞は ${ja('を')} と書き、<i>o</i> と読みます。</p>`,
    cam: { target: [ST.order, 0.6, 0.4], az: 0, el: 42, dist: 44 }, lit: 'order', look: {}, scene: 'order',
    fig: "文節は動き、動詞は最後のまま",
  },
  {
    kicker: '1.7 · wa and ga', title: "は と が", sub: "話題と、新しい情報",
    body: `
      <p class="lede">どちらも主語の後ろに置けますが、違いは、聞き手がすでに何を知っているかです。</p>
      <table class="data"><tr><th>質問</th><th>答え</th><th></th></tr>${M.WAGA.map(w => row([ja(w.q) + `<br>${w.qen}`, ja(w.a.join('')), w.en])).join('')}</table>
      <ul>
        <li><b>${ja('が')}</b> は主語を知らせとして示します。<i>誰が</i>や<i>何が</i>への答えです。疑問詞は ${ja('が')} をとり（${ja('だれが')}、${ja('何が')}）、その答えもそうです。</li>
        <li><b>${ja('は')}</b> は話題、すでに机の上にあるものを示します。「祖母については…」。対比も作ります。${ja('祖母は来ませんでした')} は、ほかの誰かは来たことをほのめかします。</li>
        <li>好み、願望、能力の後では、目的語が ${ja('が')} をとります：${ja('すしが好きです')}、${ja('日本語が分かります')}。10ページでこれを使います。</li>
      </ul>
      <p>書くときの目安：新しいものは ${ja('が')} で導入し、そのあとその話は ${ja('は')} で続けます。${ja('昔、ある村におじいさんがいました。おじいさんは、毎日山へ行きました。')}（昔々、ある村におじいさんがいました。おじいさんは毎日山へ行きました。）日本の物語はこうして始まり、物語の叙述はそれを評価します。</p>`,
    cam: { target: [ST.waga - 1.2, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'wg0', look: {}, scene: 'waga',
    fig: "誰が来たか、そしてその人は",
  },
  {
    kicker: '1.8 · family vocabulary', title: "私の家族とあなたの家族", sub: "うちとそと：一つの家族、二組の言葉",
    body: `
      <p class="lede">日本語には、たいていの親族に二つの言葉があります。外の人に話すときの自分の家族のための飾りのない言葉と、他人の家族のための丁寧な言葉です。</p>
      <p>図は一つの家族を両方の呼び方で名づけます。最初は話し手自身の家族として（青い線の内側：${ja(rb('内', 'うち'))}、<i>うち</i>）、次に他人の家族として（赤：${ja(rb('外', 'そと'))}、<i>そと</i>）。</p>
      <table class="data"><tr><th></th><th>私の…</th><th>あなたの…</th></tr>${M.TREE.filter(t => t.key !== 'me').map(t => row([t.en, ja(rb(t.mine, t.mr)), ja(t.yours)])).join('')}${M.MORE.map(([w, r, y, en]) => row([en, ja(rb(w, r)), ja(y)])).join('')}</table>
      <ul>
        <li>${ja('私の母は先生です。')} 母は先生です。${ja('田中さんのお母さんは先生ですか。')} 田中さんのお母さんは先生ですか。</li>
        <li>家族の中では、お互いを呼ぶのに丁寧な方の言葉を使います。子どもは ${ja('お母さん！')} と呼びかけ、${ja('はは')} とは決して言いません。</li>
      </ul>
      <p>これは視点を示す実践です。話し手は自分の側を低め、聞き手の側を高めます。内と外の同じ線は、会社や学校にも通っていて、第2章の丁寧さの段階のもとになっています。メールの返信では、自分の母には ${ja('母')}、友人の母には ${ja('お母さん')} を使うことが、採点基準が評価する言葉づかいの一部です。</p>`,
    cam: { target: [ST.family, 1, 0.4], az: 0, el: 42, dist: 30 }, lit: 'family', look: {}, scene: 'family',
    fig: "一つの家族を二通りに呼ぶ",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "好きなことと考えを言う", sub: "〜が好きです と 〜と思います",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first pattern for it puts ${ja('が')} where English puts the object.</p>
      <p>${ja(`${rb('好', 'す')}き`)} is an adjective (‘liked’), not a verb, so the thing liked is marked with ${ja('が')}, not ${ja('を')}. In the figure the thing liked (blue) changes and the particle (red) stays: ${M.SUKI.map(s => `${ja(s.words.join(''))} (${s.en})`).join('; ')}.</p>
      <table class="data">${M.OPINION.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <ul>
        <li>An opinion is ${ja('〜と思います')} after the plain form: ${ja('家族と食べるのは大切だと思います。')} I think eating with your family is important.</li>
        <li>A reason follows with ${ja('から')} or ${ja('ので')}: ${ja('にぎやかだから、夏祭りが好きです。')}</li>
      </ul>
      <p>On the speaking tasks an opinion with a reason and an example is worth far more than the opinion alone.</p>
      ${one('私は夏祭りが大好きです。友だちと浴衣を着て、花火を見るのが楽しいからです。', "聞いてみよう：理由のある意見")}`,
    cam: { target: [ST.suki, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'suki', look: {}, scene: 'suki',
    fig: "が は好きなものを示す",
  },
  {
    kicker: '1.10 · circumlocution', title: "ことばが出てこないとき", sub: "名詞の前の節で説明する",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary; this is how you keep talking.</p>
      <p>In the figure a speaker doesn’t know the Japanese for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${ja(`${M.GAP.before}${M.GAP.fill.join('')}${M.GAP.after}`)} (On Saturday we’re having a party where everyone brings food.)</p>
      <p>The tool is the Japanese relative clause: the whole description goes <b>before</b> the noun, with the verb in the plain form, and no word for <i>that</i> or <i>where</i>. ${ja('みんなが料理を持ってくる')} + ${ja('パーティー')} = a party everyone brings food to.</p>
      <table class="data">${M.FRAMES.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>The rubric rewards this. A Japanese description, even a long one, keeps you in the language; an English word drops you out of it. Paraphrase is the same move for whole sentences: if a structure goes wrong, restart a simpler one with ${ja('つまり')} (in other words).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 44 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "ことばがあるはずの場所に説明",
  },
  {
    kicker: '1.11 · pronunciation', title: "拍：モーラ", sub: "長音と小さい っ はそれぞれ一拍",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. In Japanese that starts with timing.</p>
      <p>Japanese is counted in <b>morae</b>, beats of about equal length: each kana is one beat, and so is ${ja('ん')}, the second half of a long vowel, and the small ${ja('っ')} (a held stop). The figure lays words out as beat tiles of one width. In each pair the longer word has one beat more (red), and that beat changes the meaning:</p>
      <table class="data">${M.MORA.map(m => row([ja(m.a.join('')), m.en[0], ja(m.b.join('')), m.en[1], m.why, one(m.b.join(''), "聞く")])).join('')}</table>
      <p>English speakers tend to shorten long vowels and skip ${ja('っ')}, which is how ${ja('おばあさん')} (grandmother) comes out as ${ja('おばさん')} (aunt). Clap the beats while you practice: ${ja('と・う・きょ・う')} is four.</p>
      <p>Japanese also has pitch: ${ja('はし')} can be <i>chopsticks</i> or <i>bridge</i> by which beat is high. Context nearly always settles it, so beats come first.</p>`,
    cam: { target: [ST.mora - 1.5, 0.5, 0], az: 0, el: 52, dist: 36 }, lit: 'm01', look: {}, scene: 'mora',
    fig: "拍が一つ多いと、別の語になる",
  },
  {
    kicker: '1.12 · the Project Q&A', title: "プロジェクトQ&amp;A", sub: "4つの質問、それぞれ2回聞き、各40秒",
    body: `
      <p class="lede">The exam’s spoken interpersonal task: after your Project Presentation, a recorded interlocutor asks four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth ${M.QA.weight}% of the exam (${M.QA.points} points).</p>
      <p>A practice set, on a presentation about New Year customs:</p>
      ${say(M.QA.intro, "聞く：自己紹介", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `問い${i + 1}`, kind: 'prompt', plays: M.QA.plays })} <i>${M.QA.en[i]}</i></li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer in your first sentence, then support it: a reason (${ja('〜からです')}) and an example (${ja('たとえば')}).</li>
        <li>Question 3 asks for the comparison outright: ${ja('私のコミュニティーでは、〜。でも、日本では〜。')}</li>
        <li>Stay polite: the interlocutor uses ${ja('です・ます')}, and so should you.</li>
        <li>Correct yourself out loud when you hear a slip (${ja('あ、すみません、〜です')}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "溝をまたぐ質問",
  },
  {
    kicker: "試験 · 多肢選択", title: "多肢選択のしくみ", sub: "5問ずつ11組、英語で出される",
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
    fig: "1つの資料、5つの問い",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "日本とその隣国：北の北海道から南の沖縄まで、四つの主な島と多くの小さな島からなる列島。", facts: () => [['people', `約 ${M.PEOPLE} million`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.ja}, ${r.read}).`, facts: () => [['region', `${i + 1} of ${M.REGIONS.length}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.ja}）：${p.def}。`, facts: () => [['here', p.eg]] }])),
  scripts: { text: "一つの文、三つの文字：意味は漢字、文法はひらがな、借りてきた語はカタカナ。", facts: s => { const k = M.turn(s, 'scripts', M.SCRIPTS.length).k; return [['lit', `${M.SCRIPTS[k].name} (${M.SCRIPTS[k].ja})`]]; } },
  letter: { text: "Atlas のために書かれたメール：通信文。目的は2番目の文で、残りは詳細。", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "目的と、その細部" : p.main > 0.5 && p.back < 0.5 ? "目的" : "まだなし"]]; } },
  week: { text: "架空の町の一週間のごみの日。燃えるごみは赤、資源ごみは青。", facts: () => [["までに出す", `朝${M.BY}:00`]] },
  ...Object.fromEntries(M.GOMI.map((g, i) => [`g${i}`, { text: `${M.DAYS_EN[g.day]}: ${g.en} (${g.ja}).`, facts: () => [['day', `${M.DAYS[g.day]}曜日`]] }])),
  chart: { text: `${M.SURVEY.n.toLocaleString('en-US')}人の生徒への調査（架空）：家族と夕食を食べる頻度。`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: "レポートが取り上げる行：夕食を家族とほとんど食べない生徒は、約10人に1人。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "音声の資料：アナウンサーと生徒。Atlas のために書かれたもの。", facts: () => [['lines', `${M.REPORT.length}`]] },
  order: { text: "文節に分けた文：各名詞が助詞（赤）をつれ、動詞（青）が最後。文節は順序を変えられるが、意味は変わらない。", facts: s => { const k = M.turn(s, 'order', M.ORDERS.length).k; return [['now', M.ORDERS[k].map(c => M.SENT[c].w + (M.SENT[c].p || '')).join('')]]; } },
  ...Object.fromEntries(M.WAGA.map((w, i) => [`wg${i}`, { text: `${w.q} (${w.qen}) → ${w.a.join('')}`, facts: () => [['means', w.en]] }])),
  family: { text: "三世代の家族：後ろに祖父母、次に両親、そして子どもたち。", facts: s => [["と呼ばれる", M.familyU(M.U(s, 'family')).soto > 0.5 ? "他人の家族（そと）" : "自分の家族（うち）"]] },
  uchi: { text: "うち、内側の集団：外の人に自分の家族について話すときは、丁寧な言葉ではなく、飾りのない言葉（母、父）を使います。", facts: () => [["私の母", "母 (はは)"], ["あなたのお母さん", 'お母さん']] },
  suki: { text: "好き を使った意見。好き は形容詞なので、好きなものには を ではなく が がつく。", facts: s => { const p = M.sukiU(M.U(s, 'suki')); return [['now', M.SUKI[p.swap > 0.5 && p.back < 0.5 ? 1 : 0].words.join('')]]; } },
  circ: { text: "言い換え：文は続き、その語があるべきところに説明（名詞の前の節）が入る。", facts: () => [['description', M.GAP.fill.join('')]] },
  missing: { text: `話し手が知らない言葉(「${M.GAP.missing}」)。英語に切り替えると要点を失い、説明すれば保てます。`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.MORA.flatMap((m, i) => [0, 1].map(j => [`m${i}${j}`, { text: `${(j ? m.b : m.a).join('')}: ${m.en[j]}.`, facts: () => [['beats', `${(j ? m.b : m.a).length}`], ["違い", m.why]] }]))),
  people: { text: "対話の相手（録音）とあなた。各質問は2回聞き、40秒で答える。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "事前には見られない4つの質問。少なくとも1つは文化の比較を促す。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "一セットの資料：読解のパートでは文章（手紙、記事、グラフ、ちらし、文学的な文章）、聞き取りのパートでは録音。", facts: () => [["試験の組", `${M.EXAM.sets}`]] },
  five: { text: "1組につき5問、英語で、資料の順に。", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
