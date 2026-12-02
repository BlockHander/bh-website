// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian is set inside lang="it" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Leopardi's (public domain; source in model.js); every other Italian
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const one = (t, label = "聞く", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="it">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.title} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "第2章", title: "言語と文化", sub: "言語は、それを話す人々をどう運ぶか",
    body: `
      <p class="lede">Unit 2 is about how language and culture shape each other. Italian is a good place to see it: a national language that is younger, as an everyday spoken language, than the country’s regional languages.</p>
      <p>The figure maps where Italian lives and what lives beside it:</p>
      <ul>
        <li><b>Italy</b> (red): Italian is the national language. Most Italians also know a regional language or dialect (${it('dialetto')}): Neapolitan, Sicilian, Venetian, Lombard and many more, which grew from Latin alongside Tuscan, the dialect that became standard Italian.</li>
        <li><b>Italian beyond Italy</b> (small red tiles): it is one of Switzerland’s national languages, the language of the canton of Ticino and of valleys of Graubünden, and it is co-official in the coastal towns of Slovene Istria and in Croatia’s Istria County. It is also an official language of San Marino and of Vatican City.</li>
        <li><b>Beside Italian</b> (blue): in South Tyrol (${it("Alto Adige")}) German is co-official, and in the Aosta Valley French. Italian law (Law 482 of 1999) protects twelve historical minority languages, from ${it('sarda')} and ${it('friulana')} to ${it('albanese')} and ${it('greca')}.</li>
      </ul>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic, culturally relevant expressions, write Italian’s conventions correctly, organize, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 64, dist: 120 }, lit: 'general', look: {}, scene: 'map',
    fig: "イタリア語が話されている場所",
  },
  {
    kicker: '2.1 · tu and Lei', title: "距離としての言葉づかい", sub: "三人の聞き手への同じ問い",
    body: `
      <p class="lede">言葉づかいとは、相手とどれくらい改まって話すかのことで、イタリア語では動詞に組み込まれています。図はそれを距離として描きます。</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="it">${x.form}</td><td lang="it">${x.it}</td></tr>`).join('')}</table>
      <p>同じ質問を、3つの距離で。友人にはへだたりが小さい：${it('tu')}、${it('vieni')}。年上の隣人には広がります。${it("Lei")} は三人称の動詞（${it('viene')}）をとり、<i>彼女</i>と同じ形です。校長先生には、${it("Lei")} の上に肩書き（${it('professoressa')}）がついて、さらに広がります。</p>
      <p>改まった相手に書くときは、${it("Lei")} とその代名詞（${it("La ringrazio")}、${it("Le scrivo")}）を大文字にします。紙の上で敬意を表します。</p>
      <p>言葉づかいは、読むときの手がかりでもあります。読み手に ${it('tu')}（${it("Sei appena arrivato…?")}）で語りかける文章は若者や同世代向けで、${it("Lei")}（${it("Gentile cliente, La informiamo che…")}）を使うものは改まっていて、会社や機関のものであることが多いです。想定される読み手（${it("A chi si rivolge il testo?")}）についての設問は、<i>あなた</i>の形で答えが出ることがよくあります。</p>
      <p>${it("Lei")} から ${it('tu')} への切り替えは、それ自体が小さな出来事です。${it("Diamoci del tu!")}（tu を使いましょう）と、たいていは年上か立場が上の人が申し出ます。</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "隔たりが言葉づかいである",
  },
  {
    kicker: '2.2 · tu Lei voi and Loro', title: "「あなた」の4つの言い方", sub: "一人でも大勢でも、親しくても改まっても",
    body: `
      <p class="lede">イタリア語には<i>あなた</i>の形が4つあり、そのすべてを見分けられる必要があります。そのうち2つが、ほとんどの働きをします。</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="it">${v}</th>`).join('')}<th>使う場面</th></tr>${M.YOU.map((y, r) => `<tr><td lang="it">${y}</td>${M.FORMS[r].map(f => `<td lang="it">${f}</td>`).join('')}<td>${M.WHERE[r]}</td></tr>`).join('')}</table>
      <ul>
        <li>${it("Lei")} と ${it("Loro")} は三人称の形をとります。もともと敬称（<i>閣下</i>）として始まったもので、文法上は女性形だからです。</li>
        <li>集団には、店や事務所でも今日は ${it('voi')} がふつうの形です。${it("Signori, cosa prendete?")} ${it("Loro")} は、とても改まった接客に残っています。${it("I signori desiderano?")}</li>
        <li>南部の一部では、年配の話し手が今も一人に敬意をもって呼びかけるのに ${it('voi')} を使います。標準イタリア語はこの形を ${it("Lei")} に置き換えました。ナポリを舞台にした映画で耳にするかもしれません。</li>
      </ul>
      <p>自分で話し、書くときは、場面に合わせて ${it('tu')} か ${it("Lei")} を選び、それに伴う動詞と代名詞をそろえます（${it('ti')} と ${it('tu')}、${it("La, Le")} と ${it("Lei")}）。答えの途中で切り替えるのは、ルーブリックが目を留める誤りです。</p>
      ${one("Scusi, signora, Lei sa dov’è la fermata dell’autobus? Grazie mille, è molto gentile.", "聞いてみよう：見知らぬ人への Lei")}`,
    cam: { target: [ST.vos, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'you', look: {}, scene: 'vos',
    fig: "4つの形を、1行ずつ",
  },
  {
    kicker: '2.3 · the intended audience', title: "だれに向けたものか", sub: "記事と図表",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="it">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="it">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): ${it("Sei appena arrivato a Napoli con l’Erasmus?")} It speaks to an exchange student, as ${it('tu')}, and gives practical advice. Clues to an audience: the form of address, what the text assumes you already know, and what it asks you to do.</p>
      <p>The chart adds what the article only says in words. Almost every student (${M.CHART.rows[0][1]}%) uses ${it("Lei")} with professors, and almost none (${M.CHART.rows[4][1]}%) with classmates, which is the article’s rule, measured. The middle rows are where the choice is a judgment.</p>`,
    cam: { target: [ST.article + 3.5, 2.2, 0], az: -6, el: 12, dist: 60 }, lit: 'article', look: {}, scene: 'article',
    fig: "読み手の名を挙げる行",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "二つの視点", sub: "音声の報告",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: "レポートを聞く", kind: 'report' })}
      <p>A radio report written for Atlas: should Italian say ${it('riunione')} or ${it('meeting')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${it(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${it("Non sono affatto preoccupata")} and ${it("più vivo che mai")}; the writer says ${it("Io invece sono preoccupato")} and ${it("È solo pigrizia")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${it("l’importante è farsi capire da tutti")}).</p>
      <p>The debate is real in Italy: English words fill offices and advertising, and the Accademia della Crusca, the Florentine academy founded in the sixteenth century to watch over the language, regularly proposes Italian alternatives.</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${it("ottimista, preoccupato, critico, entusiasta, indifferente, nostalgico, ironico, obiettivo")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: "二つの見方、一つの結び目",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "詩の口調", sub: "Leopardi, L’infinito",
    body: `
      <p class="lede">文学テクストは読解の課題の一種で、詩、物語、場面が出ます。口調についての設問は、声が何を感じているかを問い、その証拠は言葉と同じくらい形式にもあります。</p>
      ${verse(M.POEM.lines)}
      <p>ジャコモ・レオパルディ（1798–1837）は、1819年にマルケ州の故郷レカナーティで、この15行を書きました。イタリアの学校でもっともよく学ばれる詩行に数えられます。詩人は、地平線を隠す生け垣（図では青）の向こうの、寂しい丘（${it("ermo colle")}）に座っています。見えないから、想像します。果てしない空間、人間離れした静けさ、永遠を。思いはその広大さに沈み、${it("il naufragar m’è dolce in questo mare")}：この海で難破することは、彼にとって甘美です（赤）。</p>
      <p>調子は、穏やかな愛着（${it("Sempre caro mi fu")}）から、恐れの一瞬（${it("il cor non si spaura")}：心はほとんどおびえる）を経て、甘い身をゆだねへと移ります。形式も助けています。文が行末をまたいで続く（${it("interminati / Spazi")}）ので、読み手もあらゆる限界を越えて進み続けるのです。</p>
      <p>詩で出会う古い形：${it('cor')} は ${it('cuore')}、${it('pensier')} は ${it('pensiero')}、${it('vo')} は ${it('vado')}。見分けられればよく、自分で書く必要はありません。</p>`,
    cam: { target: [ST.poem, 3.8, 0], az: -6, el: 8, dist: 36 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "生け垣と、その向こうの海",
  },
  {
    kicker: '2.6 · passato prossimo and imperfetto', title: "物語を語る", sub: "場面は imperfetto で、出来事は passato prossimo で",
    body: `
      <p class="lede">イタリア語の物語は、2つの過去時制を同時に使います。${it('imperfetto')} は場面を描き、${it("passato prossimo")} は筋を進めます。</p>
      ${passage(M.STORY.map(x => x.it))}
      ${one(M.STORY.map(x => x.it).join(' '), "物語を聞く")}
      <p>図の時間軸では、imperfetto は幅（青）です。${M.STORY.filter(x => x.span).map(x => it(x.verb)).join(', ')} は続いていたことで、始まりも終わりも見えません。passato prossimo は杭（赤）です。${M.STORY.filter(x => x.at !== undefined).map(x => it(x.verb)).join(', ')} は、場面の中で次々に起こったことです。</p>
      <ul>
        <li><b>Imperfetto</b>：背景、描写、時間と天気（${it("era, faceva freddo")}）、進行中だったこと（${it('riempiva')}）、くり返し起こっていたこと。</li>
        <li><b>Passato prossimo</b>：順に起こった完了した出来事。特に ${it('all’improvviso')} の後。</li>
      </ul>
      <p>地域についての注記：書かれた物語や、南部の多く（シチリア、カラブリア）の日常の会話では、同じ出来事が ${it("passato remoto")} で語られます。${it("suonò il campanello, mio zio aprì la porta")}。文学のテクストで読むことになりますが、自分で話し書くときは、最近の出来事には passato prossimo がいつも正解です。</p>`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: "区間と杭",
  },
  {
    kicker: '2.7 · forming the past', title: "過去を作る", sub: "festeggiare と、avere か essere かの選択",
    body: `
      <p class="lede">この表は、規則動詞を1つ、2つの過去時制で、人称ごとに活用させます。</p>
      <table class="data"><tr><th></th><th lang="it">passato prossimo</th><th lang="it">imperfetto</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="it">${p}</td><td lang="it">${M.PERF[i]}</td><td lang="it">${M.IMPF[i]}</td></tr>`).join('')}</table>
      <p>passato prossimo は2語です。現在形の助動詞と、過去分詞（${it("-are → -ato, -ere → -uto, -ire → -ito")}）です。難しいのは助動詞のほうです。</p>
      <ul>
        <li>ほとんどの動詞は ${it('avere')} をとります：${it("ho festeggiato, abbiamo mangiato")}。</li>
        <li>移動や状態変化を表す動詞と、再帰動詞は ${it('essere')} をとり、その場合は過去分詞が形容詞のように主語に一致します：${M.ESSERE.slice(0, 3).map(it).join('; ')}… ${it("Mia cugina è arrivata; i nonni sono partiti.")}</li>
        <li>よくある不規則な過去分詞：${it("fatto, detto, preso, aperto, scritto, visto, venuto, stato")}。</li>
      </ul>
      <p>それぞれの時制を知らせる語：</p>
      <table class="data"><tr><td>passato prossimo</td><td lang="it">${M.CUES.perfect.join(', ')}</td></tr><tr><td>imperfetto</td><td lang="it">${M.CUES.imperfect.join(', ')}</td></tr></table>
      <p>合図は助けになりますが、決めるのは意味です：${it("Ogni anno festeggiavamo la Befana dai nonni, ma quell’anno l’abbiamo festeggiata a Milano.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'pastboard', look: {}, scene: 'past',
    fig: "Ho festeggiato, festeggiavo",
  },
  {
    kicker: '2.8 · idiomatic expressions', title: "イディオム", sub: "言葉以上の意味を持つ表現",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="it">${d.it.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>${it("In bocca al lupo")} comes with its own answer: you don’t say ${it('grazie')}, you say ${it('Crepi!')} (may the wolf die). Knowing the reply is the culturally relevant part.</p>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${it("Sono al verde")}: I am at the green?), look for the figurative one.</p>
      <p>Everyday words change with the region’s own language. One word, <i>boy</i>:</p>
      <table class="data">${M.BOY.map(([e, w]) => `<tr><td lang="it">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${it("Sono al verde")} is fine with friends and out of place in an argumentative essay, where ${it("senza dubbio")} or ${it("vale la pena sottolineare che")} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 44 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "イディオムを1つずつ",
  },
  {
    kicker: '2.9 · regional vocabulary', title: "1つのものに、3つの言葉", sub: "イタリアとスイスにわたるイタリア語",
    body: `
      <p class="lede">イタリア語は、地域ごとの語彙をもつ一つの言語です。試験の資料はイタリア語圏のあらゆるところから出るので、同じものが、一組の2つの資料で別の名前になっていることがあります。</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="it">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>境界線ははっきりしていません（ローマでは ${it('cocomero')}、ミラノでは ${it('anguria')} と言いますが、どちらもどこでも通じます）。それでも、話し手の使う語は、その人がどこで育ったかを教えてくれることがよくあります。</p>
      <p>ティチーノのスイス・イタリア語には、ドイツ語やフランス語の影響を受けた独自の日常語があります。</p>
      <table class="data"><tr><th>ティチーノ</th><th>イタリア</th><th></th></tr>${M.SWISS.map(([a, b, c]) => `<tr><td lang="it">${a}</td><td lang="it">${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>地域の語は誤りではありません。CED は「目標言語の多様な話し手」を理解することを求めています。自分で書くときは標準の語を使い、まったく知らない語があるときは言い換えて説明しましょう（遠回しの言い換え、第1章）。</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "1行ずつ",
  },
  {
    kicker: '2.10 · written conventions', title: "正しく書く", sub: "アクセント、アポストロフィ、小文字",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${it(M.MARKS.wrong.join(' '))} → ${it(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${it(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>Accents fall on the last syllable only</b>, and mostly grave: ${it("città, però, più, virtù")}. A few words ending in ${it('-ché')} take the acute: ${it("perché, poiché, benché")}; so do ${it('né')} and ${it('sé')}.</li>
        <li><b>Accents that tell words apart</b>: ${it('è/e')} (is/and), ${it('là/la')}, ${it('lì/li')}, ${it('sì/si')}, ${it('dà/da')}.</li>
        <li><b>Apostrophes</b>: ${it('un’amica')} but ${it("un amico")}; ${it('po’')} (a little) takes an apostrophe, not an accent; and ${it("qual è")} never has one.</li>
        <li><b>Small letters</b> for days, months, languages and nationalities: ${it("il lunedì, a giugno, l’italiano, gli svizzeri")}. Countries and cities stay capitalized.</li>
      </ul>
      <p>The essay rubric’s language row counts errors in ‘written language conventions’ against you when they get in the way; a final read for accents and apostrophes takes a minute.</p>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 38 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "1つの記号ずつ",
  },
  {
    kicker: '2.11 · organization', title: "構成されたエッセイ", sub: "段落と、それをつなぐ言葉",
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="it">${e.it}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="it">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${it('inoltre')} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: "5つの段落を配る",
  },
  {
    kicker: '2.12 · integrating sources', title: "資料を織り込む", sub: "それぞれの資料を主張に結びつける",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay asks you to use all three of its sources (${it("Fonte 1, 2, 3")}).</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td lang="it">${x.name} (${x.kind})</td><td lang="it">${x.claim}</td><td lang="it">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: the prompt itself says sources may be cited by title, author or number (${it("ad es. Fonte 1")}).</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${it("Questo dimostra che…")}, ${it('Quindi…')}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${it("Anche se la Fonte 2 afferma che…, …")}).</li>
      </ul>
      <p>The source-use row (2 points) needs all three sources used with ‘minor or no misinterpretation’; two sources earn 1.</p>`,
    cam: { target: [ST.sources + 2, 1.6, 0], az: -4, el: 14, dist: 50 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "主張に結びついた資料",
  },
  {
    kicker: '2.13 · comparing celebrations', title: "文化の比較", sub: "習慣と祝祭",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&A asks for a comparison in at least one answer.</p>
      <p>The figure ties two celebrations together row by row:</p>
      <table class="data"><tr><th></th><th lang="it">${M.COMPARE.left}</th><th lang="it">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="it">${r.l}</td><td lang="it">${r.r}</td></tr>`).join('')}</table>
      <p>The Befana comes on the night before Epiphany, January 6: an old woman on a broomstick who fills the stockings of good children with sweets and leaves the naughty ones a lump of coal, today usually made of sugar. A proverb says the day closes the holidays: ${it("L’Epifania tutte le feste porta via")}.</p>
      <p>A comparison earns credit when it goes past the list to a perspective. Both traditions bring children gifts from a visitor who comes in the night; in Italy the season of celebration runs on to January 6. A comparison sentence: ${it("In Italia i bambini aspettano la Befana il 6 gennaio, mentre negli Stati Uniti aprono i regali il 25 dicembre; in tutti e due i paesi, però, la notte prima è la più attesa.")}</p>
      <p>Useful structures: ${it("mentre, invece, come, a differenza di, sia … sia, più … di")}.</p>`,
    cam: { target: [ST.compare, 2, 0], az: -4, el: 14, dist: 54 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "2つの祝祭を、行ごとに結ぶ",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "紙の浮き彫りで表したイタリアとその近隣。イタリア語はイタリア全土とその国境の外で話され、ほかの言語がその隣に並びます。", facts: () => [["イタリアで保護されている少数言語", `${M.MINORITIES.length}`]] },
  general: { text: "イタリア：イタリア語は国語で、多くの地域の言語や方言と並んでいる。", facts: () => [["少数言語（1999年の法律482号）", M.MINORITIES.join(', ')]] },
  partial: { text: "イタリア国外のイタリア語：スイスの国語の一つ（ティチーノとグラウビュンデンの谷）、イストリア（スロベニアとクロアチア）では共同公用語。", facts: () => [['places', `${M.AREAS.ticino.name}; ${M.AREAS.istria.name}`]] },
  other: { text: "第二の公用語をもつイタリアの2つの州：南チロルのドイツ語、アオスタ渓谷のフランス語。", facts: () => [[M.AREAS.bolzano.it, M.AREAS.bolzano.other], [M.AREAS.aosta.it, M.AREAS.aosta.other]] },
  pair: { text: "話し手と聞き手。2人の距離が文体で、聞き手が誰かで決まります。", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  you: { text: "parlare、prendere、essere の現在形における「あなた」の形。", facts: s => { const k = M.turn(s, 'vos', M.YOU.length).k; return [[M.YOU[k], M.FORMS[k].join(', ')], ['used', M.WHERE[k]]]; } },
  article: { text: "Atlas のために書いた、ナポリに到着する交換留学生向けの記事。最初の行が読み手の名を挙げている。", facts: () => [['audience', "tu で呼びかけられるエラスムス留学生"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Atlas のために書いた音声レポートの2つの見方と、それらが共有する1つの点(赤い結び目)。", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["2人は一致している", M.AGREE]] },
  poem: { text: `${M.POEM.who}、${M.POEM.title}。青：地平線を隠す丘と生け垣。赤：無限の中に沈む思い。`, facts: () => [['tone', "穏やかに、やがて畏れ、そして甘くゆだねる"], ['written', `${M.POEM.year}`]] },
  timeline: { text: "時間軸の上の一夜、ベファーナの前夜。", facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: "場面を imperfetto で：続いていたこと。始まりも終わりも見えない。", facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.it]) },
  events: { text: "出来事を passato prossimo で：完了し、順に起こったこと。", facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.it]) },
  pastboard: { text: "passato prossimo と imperfetto の festeggiare。", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PERF[k]} · ${M.IMPF[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.it.join(' ')}: 直訳すると、「${d.lit}」。`, facts: () => [['means', d.means]] }])),
  wordboard: { text: "一つの物、3つの語：イタリアの北部、中部、南部。", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: "急いで打った疑問文を、規則を1つずつ直していく。", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: "エッセイの段落。それぞれが接続表現で始まります。", facts: () => M.ESSAY.map(e => [e.part, e.it]) },
  srcs: { text: "3つの資料。それぞれが、支える主張に結びつき、出典が示されています。", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `文化の比較: ${M.COMPARE.left}と${M.COMPARE.right}。`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
