// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French is set inside lang="fr" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Verlaine's (public domain; source in model.js); every other French
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const one = (t, label = "聞く", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="fr">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.book} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "第2章", title: "言語と文化", sub: "言語は、それを話す人々をどう運ぶか",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${fr(M.nb("Comment la langue et la culture s’influencent-elles mutuellement ?"))}</p>
      <p>Start with a number: seventy. In France it is ${fr('soixante-dix')}, sixty-ten, and ninety is ${fr('quatre-vingt-dix')}, four-twenties-ten. In Belgium and French-speaking Switzerland (red in the figure) it is ${fr('septante')} and ${fr('nonante')}. France (blue) keeps the old counting in twenties, and Québec and most of francophone Africa count as France does.</p>
      <p>A number is a small thing, but it is the kind of difference the course is about. French is spoken on five continents, and the exam’s sources come from all of them: a radio report from Montréal, an article from Dakar, a poem from Paris. Which word a speaker uses, and which <i>you</i>, tells you where they are from and how they see the person they are talking to.</p>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic, culturally relevant expressions, write French’s conventions correctly, organize, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map - 8.4, 0, 3.1], az: 0, el: 64, dist: 46 }, lit: 'septante', look: {}, scene: 'map',
    fig: "七十がseptanteになる所",
  },
  {
    kicker: '2.1 · tu and vous', title: "距離としての言葉づかい", sub: "三人の聞き手への同じ問い",
    body: `
      <p class="lede">言葉づかいとは、相手とどれだけ改まるかのことで、フランス語では代名詞と動詞のなかに組み込まれている。図は、それを距離として描く。</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="fr">${x.form}</td><td lang="fr">${x.fr}</td></tr>`).join('')}</table>
      <p>同じ問いでも、距離は三つ。友人には、隔たりは小さい。${fr('tu')}、${fr("tu viens")}。年上の隣人には、広がる。${fr('vous')}、${fr("vous venez")}。校長には、${fr('vous')}の上に肩書き（${fr("Madame")}）がつき、さらに広がる。${fr('vous')}から${fr('tu')}への切り替えは、関係の一歩であり、フランス語にはそのための動詞がある。${fr('tutoyer')}と${fr('vouvoyer')}。${fr(M.nb("On se tutoie ?"))}は、それを使う許可を求める。</p>
      <p>言葉づかいは、読むときにも証拠になる。読み手を${fr('tu')}（${fr(M.nb("Tu arrives à Montréal… ?"))}）と呼ぶテクストは、若者や同じ立場の人に向けたもの。${fr('vous')}（${fr(M.nb("Madame, Monsieur, nous vous informons que…"))}）を使うものは改まっており、しばしば企業や機関のものだ。想定される読み手（${fr(M.nb("À qui ce texte s’adresse-t-il ?"))}）についての問題は、<i>あなた</i>の形で答えが出ることが多い。</p>
      <p>そして、場所によっても違う。ケベックでは${fr('tu')}が、ウェイターや先生とでも、フランスよりずっと早く来る。西アフリカの多くの家庭では、子どもは敬意の印として、年上の親族に${fr('vous')}と言う。規則は「vousは冷たい」ではなく、「まず聞いて、それに合わせる」である。</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "隔たりが言葉づかいである",
  },
  {
    kicker: '2.2 · regional variety', title: "六十を超えて数える", sub: "フランス、ベルギー、スイス",
    body: `
      <p class="lede">試験では、多くの国のフランス語を耳にする。違いが最も見えやすいのは数で、聞き取りの問題が、その一つにかかっていることもある。</p>
      <table class="data"><tr><th></th>${M.PLACES_N.map(p => `<th>${p}</th>`).join('')}</tr>${M.NUMS.map(n => `<tr><td>${n.v}</td>${n.w.map(w => `<td lang="fr">${w}</td>`).join('')}</tr>`).join('')}</table>
      <ul>
        <li>フランスは70から99を二十を土台に組み立てる。${fr('soixante-dix')}は60 + 10、${fr('quatre-vingts')}は4 × 20、${fr('quatre-vingt-dix-neuf')}は4 × 20 + 10 + 9である。</li>
        <li>ベルギーとスイスは${fr('septante')}と${fr('nonante')}と言う。80の${fr("Huitante")}はスイスのもので、ヴォー、ヴァレー、フリブールの各州でのみ使う。ジュネーヴは${fr('quatre-vingts')}と言う（ボードの赤は、フランスと異なる語を示す）。</li>
        <li>${fr('Quatre-vingts')}は、あとに何も続かないときだけ<i>s</i>がつく。${fr("quatre-vingts ans")}だが、${fr("quatre-vingt-deux ans")}。</li>
      </ul>
      <p>どの体系も、自分のフランス語では正しい。ただ、すべてを聞き分けられるようにしておこう。ベルギーの${fr("nonante euros")}という値段は、パリの${fr("quatre-vingt-dix euros")}と同じ90ユーロである。</p>
      ${one("Ça fait nonante-cinq euros, s’il vous plaît.", "聞いてみよう：ブリュッセルでの値段", 'fr-BE')}`,
    cam: { target: [ST.nums, 0, 0.4], az: 0, el: 56, dist: 44 }, lit: 'numboard', look: {}, scene: 'nums',
    fig: "七十から九十九、三通り",
  },
  {
    kicker: '2.3 · the intended audience', title: "だれに向けたものか", sub: "記事と図表",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="fr">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): ${fr(M.ARTICLE.lines[0].split(' Attends')[0])} It speaks to a student arriving from elsewhere, as ${fr('tu')}, and gives advice (${fr("Notre conseil…")}). Clues to an audience: the form of address, what the text assumes you already know, and what it asks you to do.</p>
      <p>The chart adds what the article only says in words. Most young people still say ${fr('vous')} to an older stranger (${M.CHART.rows[0][1]}%) or an employer (${M.CHART.rows[1][1]}%), fewer than half to a teacher (${M.CHART.rows[2][1]}%), and almost none to their parents (${M.CHART.rows[4][1]}%): the article’s quick ${fr('tu')}, measured.</p>`,
    cam: { target: [ST.article + 3.6, 2.2, 0], az: -6, el: 12, dist: 74 }, lit: 'article', look: {}, scene: 'article',
    fig: "読み手の名を挙げる行",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "二つの視点", sub: "音声の報告",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.REPORT_LANG, label: "レポートを聞く", kind: 'report' })}
      <p>A radio report written for Atlas, voiced from Québec: should French say ${fr('courriel')} or ${fr('e-mail')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${fr(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${fr("Ça ne m’inquiète pas du tout")} and ${fr("jamais été aussi vivant")}; the writer says ${fr("Moi, ça m’inquiète")} and ${fr("C’est de la paresse")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${fr("l’important, c’est que tout le monde se comprenne")}).</p>
      <p>The debate is real. ${fr("Courriel")} was coined in Québec, where the Office québécois de la langue française recommends French words for new things, and France’s official terminology commission adopted it in 2003; in everyday speech in France ${fr('mail')} is still common.</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${fr("optimiste, inquiet, critique, enthousiaste, indifférent, nostalgique, ironique, objectif")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 60 }, lit: 'views', look: {}, scene: 'report',
    fig: "二つの見方、一つの結び目",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "詩の口調", sub: "Verlaine, Il pleure dans mon cœur",
    body: `
      <p class="lede">文学のテクストは、読解の課題の型で、詩、物語、場面である。口調の問題は、声が何を感じているかを問い、その証拠は、言葉と同じくらい、音と形のなかにある。</p>
      <p>詩のエピグラフ：${fr(M.nb(M.POEM.epigraph))}</p>
      ${verse(M.POEM.lines)}
      <p>ポール・ヴェルレーヌ（1844–1896）は、これを${M.POEM.year}年に${fr(M.POEM.book)}に発表した。最初の行はこだまの上に築かれている。${fr("il pleure")}（泣く）は、${fr("il pleut")}（雨が降る）とほとんど同じに聞こえる。図は、そのこだまの二つの側面を光らせる。外の雨（青）と、内側の心（赤）である。</p>
      <p>口調は憂鬱で、理由のない倦怠である。語り手はその理由を探すが、見つからない。${fr(M.nb("Quoi ! nulle trahison ?"))}（なんだって。裏切りはないのか）、${fr("Ce deuil est sans raison")}。最後の連は、その最悪の部分に名をつける。${fr("la pire peine / De ne savoir pourquoi")}。最もつらい痛みは、理由がわからないことだ。短い行と、繰り返される${fr('cœur')}と${fr('pluie')}は、詩を、それが描く絶え間ない雨のように聞こえさせる。</p>
      <p>試験のための口調の語：${fr("mélancolique, nostalgique, résigné, angoissé, serein, joyeux, ironique")}。</p>`,
    cam: { target: [ST.poem, 5.4, 0], az: -6, el: 8, dist: 36 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "外の雨、胸の中の心",
  },
  {
    kicker: '2.6 · passé composé and imparfait', title: "物語を語る", sub: "場面は半過去、出来事は複合過去",
    body: `
      <p class="lede">フランス語の物語は、2つの過去時制を同時に使います。半過去が場面を描き、複合過去が筋を進めます。</p>
      ${passage(M.STORY.map(x => x.fr))}
      ${one(M.STORY.map(x => x.fr).join(' '), "物語を聞く", 'fr-CA')}
      <p>Atlas のために書いた、ケベック・シティのクリスマス・イブの話です(${fr('tourtière')}はケベックの${fr('réveillon')}に出る肉パイのことです)。図の時間軸では、半過去は区間(青)です。${M.STORY.filter(x => x.span).map(x => fr(x.verb)).join(', ')}は、始まりも終わりも見えないまま続いていました。複合過去は杭(赤)です。${M.STORY.filter(x => x.at !== undefined).map(x => fr(x.verb)).join(', ')}は、場面の中で次々に起こりました。</p>
      <ul>
        <li><b>半過去</b>: 背景、描写、時刻や天気(${fr("c’était, il faisait froid")})、進行中のこと(${fr('préparait')})、かつての習慣。</li>
        <li><b>複合過去</b>: 順に起こった完了した出来事。特に${fr("tout à coup")}のあと。</li>
      </ul>
      <p>最後の一文には両方があります: ${fr(M.nb("ma cousine est entrée : elle arrivait de Paris"))}。彼女は入ってきた(出来事)。彼女はパリから来る途中だった(その背景)。読むときは、この切り替わりで動作がいつ始まるかがわかります。書くときは、正しく使い分けることが、言語コントロールの項目で評価される構文の多様さを示します。</p>`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: "区間と杭",
  },
  {
    kicker: '2.7 · the passé composé', title: "複合過去をつくる", sub: "avoir か être と、過去分詞",
    body: `
      <p class="lede">複合過去は2語でできています。現在形の助動詞と、そのあとの過去分詞です。ほとんどの動詞は${fr('avoir')}を取り、短いリストの動詞が${fr('être')}を取ります。ボードでは、それぞれ1つの動詞を人称ごとに活用させます。</p>
      <table class="data"><tr><th></th><th lang="fr">fêter (avoir)</th><th lang="fr">arriver (être)</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="fr">${p}</td><td lang="fr">${M.PC_AVOIR[i]}</td><td lang="fr">${M.PC_ETRE[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>${fr('être')}のとき、過去分詞は形容詞のように主語に一致します: ${fr("elle est arrivée")}、${fr("ils sont arrivés")}、${fr("elles sont arrivées")}。</li>
        <li>${fr('être')}の動詞は、往来や状態の変化を表す動詞です: ${M.WITH_ETRE.map(fr).join(', ')}。そして、すべての代名動詞です(${fr("je me suis levée")})。</li>
        <li>${fr('avoir')}のとき、過去分詞は主語に一致しません(${fr("elles ont fêté")})。前に置かれた直接目的語にだけ一致します(${fr("la fête qu’elles ont organisée")})。</li>
      </ul>
      <p>半過去は1ステップです。現在形の${fr('nous')}の形をとり、${fr('-ons')}を取り除き、${fr("-ais, -ais, -ait, -ions, -iez, -aient")}をつけます: ${M.IMPF.map(fr).join(', ')}。不規則なのは${fr('être')}だけです(${fr('j’étais')})。</p>
      <table class="data"><tr><td>複合過去</td><td lang="fr">${M.CUES.pc.join(', ')}</td></tr><tr><td>半過去</td><td lang="fr">${M.CUES.impf.join(', ')}</td></tr></table>
      <p>目印は助けになりますが、決め手は意味です: ${fr("Chaque année, nous fêtions Noël chez mes grands-parents, mais cette année-là, nous l’avons fêté à Paris.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'pcboard', look: {}, scene: 'past',
    fig: "J’ai fêté, je suis arrivé",
  },
  {
    kicker: '2.8 · idiomatic expressions', title: "イディオム", sub: "言葉以上の意味を持つ表現",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="fr">${d.fr.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${fr("Il m’a posé un lapin")}: he put down a rabbit for me?), look for the figurative one.</p>
      <p>Some expressions belong to a place. One exclamation, <i>how great!</i>, four ways:</p>
      <table class="data">${M.COOL.map(([e, w]) => `<tr><td lang="fr">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${fr(M.COOL[1][0])} is fine in a conversation and out of place in an argumentative essay, where ${fr("il faut souligner que")} or ${fr("sans aucun doute")} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "イディオムを1つずつ",
  },
  {
    kicker: '2.9 · regional vocabulary', title: "1つのものに、3つの言葉", sub: "世界のフランス語",
    body: `
      <p class="lede">フランス語は1つの言語ですが、地域ごとに語彙があります。試験の資料はさまざまな地域のものなので、同じ組の2つの資料で、同じ物が違う名前で呼ばれることがあります。</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="fr">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>落とし穴は食事です。ケベック、ベルギー、スイスでは、${fr("le déjeuner")}が朝食、${fr("le dîner")}が昼食です。フランスではそれぞれ昼食と夕食です。${fr("à dîner")}という招待は、ブリュッセルでは正午、パリでは夜を指します。</p>
      <p>フランス語圏のあちこちの言葉をもう少し:</p>
      <table class="data">${M.MORE.map(([a, b, c]) => `<tr><td lang="fr">${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>地域の言葉は間違いではありません。CEDが求めるのは、1つの標準ではなく「目標言語の多様な話者」を理解することです。自分で書くときは、1つの変種を選んでそれで通しましょう。言葉がわからないときは、言い換えて説明します(迂言法、第1章)。</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "1行ずつ",
  },
  {
    kicker: '2.10 · written conventions', title: "正しく書く", sub: "アクセント、小文字、スペース",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${fr(M.MARKS.wrong.join(' '))} → ${fr(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${fr(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>Accents that tell words apart</b>: ${fr('où/ou')} (where, or), ${fr('à/a')} (to, has), ${fr('là/la')} (there, the), ${fr('dû/du')}.</li>
        <li><b>Small letters</b> for days, months and languages: ${fr("le lundi, en mai, le français")}. A nationality is capitalized as a noun and not as an adjective: ${fr("les Français")}, but ${fr("la cuisine française")}.</li>
        <li><b>Spaces before</b> ${fr('? ! : ;')} and inside ${fr("« guillemets »")}, the French quotation marks: ${fr(M.nb("Il a dit : « Tu viens ? »"))}</li>
        <li><b>Accents on capitals</b> are standard in careful writing: ${fr("À bientôt, État")}.</li>
      </ul>
      <p>The essay rubric’s language row counts errors in ‘written language conventions’ against you when they get in the way; a final read for accents takes a minute. The College Board also accepts the 1990 spelling reform (${fr("la nouvelle orthographe")}): ${fr('paraitre')} without its circumflex is not penalized.</p>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "1つの記号ずつ",
  },
  {
    kicker: '2.11 · organization', title: "構成されたエッセイ", sub: "段落と、それをつなぐ言葉",
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="fr">${e.fr}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="fr">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${fr("de plus")} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: "5つの段落を配る",
  },
  {
    kicker: '2.12 · integrating sources', title: "資料を織り込む", sub: "それぞれの資料を主張に結びつける",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay requires all three of its sources for full marks in source use.</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td>${x.name} (${x.kind})</td><td lang="fr">${x.claim}</td><td lang="fr">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: by number, title or author, as the prompt allows.</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${fr("Cela montre que…")}, ${fr("Par conséquent,…")}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${fr("Bien que la source 2 affirme que…, …")}; ${fr("bien que")} takes the subjunctive).</li>
      </ul>
      <p>The source-use row (2 points) needs all three sources used with ‘minor or no misinterpretation’; two sources earn 1.</p>`,
    cam: { target: [ST.sources + 2, 1.6, 0], az: -4, el: 14, dist: 50 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "主張に結びついた資料",
  },
  {
    kicker: '2.13 · comparing celebrations', title: "文化の比較", sub: "習慣と祝祭",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&amp;A asks for a comparison in at least one answer.</p>
      <p>The figure ties two celebrations together row by row: the Tabaski, as Senegal and much of West Africa call Eid al-Adha, and Thanksgiving.</p>
      <table class="data"><tr><th></th><th lang="fr">${M.COMPARE.left}</th><th lang="fr">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="fr">${r.l}</td><td lang="fr">${r.r}</td></tr>`).join('')}</table>
      <p>A comparison earns credit when it goes past the list to a perspective. Both are family feasts built around one dish. At the Tabaski the sheep is sacrificed in memory of Abraham, and part of the meat is given to neighbors and to those who have less: the feast is a duty of sharing. Thanksgiving centers on gratitude within the family. The Tabaski follows the Islamic lunar calendar, so it comes about eleven days earlier each year; Thanksgiving is fixed to a weekday.</p>
      <p>A comparison sentence: ${fr("Au Sénégal, les familles partagent la viande du mouton avec leurs voisins, alors qu’aux États-Unis, le repas de Thanksgiving reste surtout familial ; dans les deux cas, cependant, la fête réunit toute la famille autour d’un plat.")}</p>
      <p>Useful structures: ${fr("alors que, tandis que, en revanche, comme, à la différence de, aussi … que, plus … que")}.</p>`,
    cam: { target: [ST.compare, 2, 0], az: -4, el: 14, dist: 62 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "2つの祝祭を、行ごとに結ぶ",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "西ヨーロッパとマグレブ。フランス語の七十と九十の数え方が、ここで2通りに分かれます。", facts: () => [["数の比較", `${M.NUMS.length}`]] },
  septante: { text: "Septante (70) と nonante (90): ベルギーとスイスのフランス語圏。Huitante (80) は、ヴォー、ヴァレー、フリブールで使われます。", facts: () => [['70', 'septante'], ['90', 'nonante']] },
  soixante: { text: "Soixante-dix と quatre-vingt-dix: フランス。20ずつで数えます。ケベックとフランス語圏アフリカの大部分も同じ数え方です。", facts: () => [['70', 'soixante-dix'], ['90', 'quatre-vingt-dix']] },
  pair: { text: "話し手と聞き手。2人の距離が文体で、聞き手が誰かで決まります。", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  numboard: { text: "フランス、ベルギー、スイスのフランス語圏での七十から九十九。赤: フランスと違う語。", facts: s => { const n = M.NUMS[M.turn(s, 'nums', M.NUMS.length).k]; return [[`${n.v}`, n.w.join(' · ')]]; } },
  article: { text: "Atlas のために書いた記事で、モントリオールに来る学生向けです。最初の一文が読み手を示しています。", facts: () => [['audience', "留学に来る学生、tu で呼びかけられている"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Atlas のために書いた音声レポートの2つの見方と、それらが共有する1つの点(赤い結び目)。", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["2人は一致している", M.AGREE]] },
  poem: { text: `${M.POEM.who}、${M.POEM.title}: 詩の全体。青: 雨。赤: 心。`, facts: () => [['tone', 'melancholy'], ['published', `${M.POEM.year}`]] },
  timeline: { text: "時間軸の上の1つの夜。クリスマス・イブの最初の瞬間から最後まで。", facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: "場面は半過去で。進行していたこと、始まりも終わりも見えないまま。", facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.fr]) },
  events: { text: "出来事は複合過去で。完了して、順番に起こったこと。", facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.fr]) },
  pcboard: { text: "複合過去: fêter は avoir で、arriver は être で(être の過去分詞は主語に一致します)。", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PC_AVOIR[k]} · ${M.PC_ETRE[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.fr.join(' ')}: 直訳すると、「${d.lit}」。`, facts: () => [['means', d.means]] }])),
  wordboard: { text: "1つのものに、3つの地域の言葉: フランス、ケベック、ベルギー。", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: "急いで打った疑問文を、規則を1つずつ直していく。", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: "エッセイの段落。それぞれが接続表現で始まります。", facts: () => M.ESSAY.map(e => [e.part, e.fr]) },
  srcs: { text: "3つの資料。それぞれが、支える主張に結びつき、出典が示されています。", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `文化の比較: ${M.COMPARE.left}と${M.COMPARE.right}。`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
