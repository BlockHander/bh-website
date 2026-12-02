// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "聞く") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="es">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "第1章", title: "家族と地域社会", sub: "スペイン語圏と、この科目の進め方",
    body: `
      <p class="lede">AP スペイン語は、意思を伝え合うための科目です。読んだり聞いたりしたスペイン語を理解し、現実の場所で暮らす現実の人々について、自分の言いたいことを伝えます。</p>
      <p>スペイン語は ${M.COUNTRIES} か国とプエルトリコで公用語です。図は地域を一つずつ光らせます：${M.REGIONS.map(r => es(r.es)).join(', ')}。この科目では、これらの場所を一覧としてではなく共同体として知ることが求められます。人々が何を作り、何をし、それはなぜなのかを。</p>
      <p>College Board はこの科目を、3つの<b>コミュニケーションの様式</b>の上に組み立てています：</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>6つの単元は、文法の章ではなくテーマです：${M.UNITS.join(', ')}。文法は課題の役に立つところで教えます。CED ははっきりと、この科目は「意思疎通を犠牲にして文法の正確さを強調しすぎないよう努める」と述べています。ここでは各章が一つのテーマと、その学習目標、課題の種類ごとの読み物と音声、そしてその課題に必要な文法を扱います。</p>
      <p>第1単元の問い：${es("¿Qué constituye una familia en las sociedades hispanohablantes?")}（スペイン語圏の社会では、何が家族をつくるのか？）、そして家族や共同体は今日の世界をどう経験しているか。</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'r0', look: {}, scene: 'map',
    fig: "スペイン語が話されている場所",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "産物、実践、視点", sub: "人が作るもの、すること、そしてその理由",
    body: `
      <p class="lede">試験の文化に関する問いは、すべて CED が正確に定義した3つの語に行き着きます。</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>（${es(p.es + 's')}）：${p.def}。</li>`).join('')}</ul>
      <p>図は一つの例を組み立てています。<b>産物</b>は、長い日曜の食事とその料理（青）です。<b>実践</b>は ${es("la sobremesa")} です。皿が空になったあとも、家族は食卓に残って長く話します。この2つの下には<b>視点</b>（赤）があります：${M.PPP[2].eg}。</p>
      <p>視点は、他の2つが立つ地面として描かれています。採点基準がそう扱っているからです。プロジェクト発表では、文化理解の最高点には、特定の文化的産物や慣習が視点とどう関係するかを「説明する」例が必要です。パエリアを描写するだけではほとんど点になりません。一緒に過ごす時間が大切にされているから食事が4時間続く、と説明すれば得点になります。</p>
      <p>どの例でも自分を試してみましょう。もの（産物）、習慣（実践）、そしてそれらを説明する信念（視点）を挙げます。最初の2つしか挙げられないなら、説明ではなく描写をしたことになります。</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "視点の上に立つ実践",
  },
  {
    kicker: '1.2 · the main idea', title: "主旨をつかむ読み方", sub: "記事: 何についてで、なぜ書かれたのか",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas (the family is hypothetical):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (who lives where); sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${es(M.ARTICLE.lines[M.ARTICLE.main])} (For them, living together is not a sacrifice but a way of looking after one another.) Everything after it shows that care in action.</p>
      <p>Three habits for main-idea questions (${es("¿Cuál es la idea principal del artículo?")}, ${es("¿Cuál es el propósito del artículo?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the quotation at the end (${es("«Aquí nadie está solo»")}) restates the main idea in a speaker’s words.</li>
        <li>A choice that is true of one sentence is a detail, not the main idea.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${es('informar')} (inform), ${es('persuadir')}, ${es('criticar')}, ${es('promover')} (promote), ${es('comparar')}, ${es('describir')}.</li>
      </ul>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "記事が述べている文",
  },
  {
    kicker: '1.3 · supporting details', title: "裏づけとなる細部", sub: "設問が求める事実を探す",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${es("Según el artículo, …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${es("¿Quién ayuda a los niños con la tarea?")} The article says ${es("los deberes")}; the question says ${es("la tarea")}. Both mean homework (the first is usual in Spain, the second across Latin America). The answer is the grandmother.</li>
        <li>${es("¿Cómo pagan los gastos de la casa?")} ${es("Se dividen entre las dos parejas")}: the two couples share them.</li>
        <li>${es("¿Cuánto dura a veces la comida del domingo?")} It starts at two and the ${es('sobremesa')} can run until six: up to four hours.</li>
      </ul>
      <p>Expect the paraphrase. The exam rewards recognizing the same fact in different words, so a choice that repeats the article’s exact words is often a trap aimed at a different detail.</p>
      <p>Words worth knowing from this article: ${es("el piso")} (apartment, Spain), ${es("el barrio")} (neighborhood), ${es("encargarse de")} (to be in charge of), ${es("la compra")} (the grocery shopping), ${es("los gastos")} (expenses).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "それを示す細部",
  },
  {
    kicker: '1.4 · promotional material', title: "宣伝資料", sub: "チラシ: 誰に向けて、何を求めているか",
    body: `
      <p class="lede">宣伝資料は、4つある読解の課題の一つです。商品を売ったり人を誘ったりする広告、チラシ、パンフレット、ウェブページです。</p>
      <p>このチラシは Atlas のために書かれたものです（コミュニティセンターは架空です）：</p>
      ${passage(M.FLYER.lines)}
      <p>目的（赤で光る部分）は ${M.FLYER.purpose + 1} 行目にあります：${es(M.FLYER.lines[M.FLYER.purpose])} 祖父母と孫が一緒に家庭の味を作ろうと誘っています。命令形の ${es("¡Que te enseñe la receta!")}（おばあちゃんにレシピを教えてもらいなさい！）は、孫に直接語りかけています。</p>
      <p>宣伝文は、短い行に詳細を詰め込み、問題はそのあとに来ます：いつ（${es("los sábados de 10:00 a 12:00")}）、いくら（${es('gratis')}）、申し込み方法（${es("en la recepción o por teléfono")}）、何人分の席か（${M.FLYER.pairs} 組）。小さな字まで読みましょう。${es("plazas limitadas")}（席に限りがあります）は、問題が推論させる種類の一行です（早く申し込もう）。</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "チラシが求めていること",
  },
  {
    kicker: '1.5 · audio and chart', title: "音声と図表", sub: "調査が隣にあるラジオのレポート",
    body: `
      <p class="lede">音声とグラフは聞く課題の一つです。まずグラフを読み、次に同じ話題の音声資料を聞き、問題はそれぞれと、両方を合わせたものについて問います。</p>
      <p>グラフ（メキシコ、プエブラの ${M.SURVEY.n} 家族を対象とした架空の調査）：</p>
      <table class="data"><tr><th lang="es">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>次は報道です。記者と住民が話します（Atlas のために書かれたもの。メキシコの声）：</p>
      ${say(M.REPORT, "レポートを聞く", 'report', M.REPORT_LANG)}
      <p>音声がグラフをどう扱っているかに注目しましょう。${M.SURVEY.rows[0][1]}% を言葉にし（${es("casi dos de cada tres")}、3人に2人近く）、低い棒（図では赤）を取り上げます：${es("menos de una familia de cada cuatro")} が地域の活動に参加しています（${M.SURVEY.rows[M.CHART_KEY][1]}%）。そして住民が、グラフには出せない理由を語ります：${es("entre semana trabajamos mucho")}。</p>
      <p>複数の資料を組み合わせる問題（${es("Según la tabla y el audio, …")}）は、まさにこれを評価します。グラフからは数字を、声からは説明を取ります。</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "レポートが語る棒",
  },
  {
    kicker: '1.6 · agreement', title: "格・数・性の一致", sub: "名詞から外へ広がる、性と数",
    body: `
      <p class="lede">In Spanish the noun decides, and the words around it agree. Use a variety of grammatical structures, and agreement is the one every sentence needs.</p>
      <p>The figure’s tiles each carry two studs, one for <b>gender</b> and one for <b>number</b>; a red stud is feminine or plural. Watch the noun (blue) change first, then the article, the adjective and the verb follow it, their endings in red:</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="es">${f.words.join(' ')}</td><td>${f.g === 'f' ? 'feminine' : 'masculine'}, ${f.n === 'p' ? 'plural' : 'singular'}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Articles</b>: ${es("el, la, los, las")}; ${es("un, una, unos, unas")}.</li>
        <li><b>Adjectives</b> in ${es('-o')} have four forms; adjectives in ${es('-e')} or a consonant have two (${es("el tío amable, la tía amable; los tíos amables")}).</li>
        <li><b>Verbs</b> agree in number (and person) with the subject, not in gender: ${es('cocina')}, ${es('cocinan')}.</li>
        <li>A mixed group takes the masculine plural: ${es("los abuelos")} can mean grandfather and grandmother.</li>
      </ul>
      <p>Agreement errors rarely stop a reader understanding you, but the rubric’s language-control row reads them as a sign of control or its absence. Check every noun phrase once before you finish writing.</p>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "名詞が変わり、まわりの語がそれに続く",
  },
  {
    kicker: '1.7 · ser and estar', title: "ser と estar", sub: "「である」を表す2つの動詞",
    body: `
      <p class="lede">スペイン語は、英語の <i>to be</i> を2つに分けます。${es("Ser")} はそれが何であるかを言い、${es('estar')} はそれがどこにあるか、今どんな状態かを言います。</p>
      <p>ボードでは、現在形で両方を人称ごとに活用させます：</p>
      <table class="data"><tr><th></th><th lang="es">ser</th><th lang="es">estar</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="es">${p}</td><td lang="es">${M.SER[i]}</td><td lang="es">${M.ESTAR[i]}</td></tr>`).join('')}</table>
      <p>下の組は動詞が一つ違うだけで、それに伴って意味が変わります：</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="es">${u.es}</td><td>${u.en}</td></tr>`).join('')}</table>
      <p>落とし穴は行事です。場所には ${es('estar')}（${es("Mi abuela está en Oaxaca")}）を使いますが、行事が行われる場所には ${es('ser')} を使います：${es("La fiesta es en casa de mis tíos")}。さらに、意味が変わる形容詞もあります：${es("es aburrido")}（彼は退屈な人だ）、${es("está aburrido")}（彼は退屈している）；${es("es listo")}（賢い）、${es("está listo")}（準備ができている）。</p>
      <p>${es("Vosotros")}（${es("sois, estáis")}）はスペインで使われるくだけた複数形で、中南米ではどんな集団にも ${es('ustedes')} を使います。試験ではどちらも耳にします。</p>`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: "ser と estar、人称ごとに",
  },
  {
    kicker: '1.8 · family vocabulary', title: "家族を呼ぶ", sub: "親族と、血縁を超えたつながり",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs.</p>
      <p>The figure walks a red line from ${es('yo')} (blue) to each relative in turn: ${M.WALK.map(k => es(M.TREE.find(t => t.key === k).es)).join(', ')}.</p>
      <table class="data">${M.TREE.filter(t => t.key !== 'yo').map(t => `<tr><td lang="es">${t.es}</td><td>${t.en}</td></tr>`).join('')}${M.MORE.map(([a, b]) => `<tr><td lang="es">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>Two notes for using them:</p>
      <ul>
        <li>The masculine plural names the mixed group: ${es("mis padres")} (my parents), ${es("mis tíos")} (my aunts and uncles), ${es("mis hermanos")} (my brothers and sisters).</li>
        <li>${es("El padrino")} and ${es("la madrina")} are chosen at a baptism or another milestone, and in many communities the bond is lifelong: the parents and godparents call each other ${es('compadres')}. It is a practice that shows a perspective: family is made by commitment as well as by birth.</li>
      </ul>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 34 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "「yo」から各親戚へ",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "好きなことと考えを言う", sub: "gustar と、それに似た動詞",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first verb for it works backward from English.</p>
      <p>${es("Me gusta la fiesta")} means <i>I like the party</i>, but word for word it says <i>the party pleases me</i>. The party is the subject, so the verb agrees with it, not with you. In the figure the thing liked (blue) becomes plural, and the verb (red) follows: ${M.GUSTAR.map(g => `${es(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>Who likes it goes in the pronoun: ${es("me, te, le, nos, os, les")}. ${es("A mis abuelos les encanta bailar")}: my grandparents love to dance.</li>
        <li>An infinitive counts as singular: ${es("Nos gusta cocinar y comer juntos")}.</li>
        <li>${es("Encantar")} (to love a thing), ${es('interesar')}, ${es('importar')}, ${es('molestar')} (to bother) and ${es('preocupar')} work the same way.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(es).join(', ')}. On the speaking tasks, an opinion with a reason (${es('porque…')}) and an example is worth far more than the opinion alone.</p>
      ${one("A mis abuelos les encanta bailar, pero a mí me gustan más las fiestas tranquilas.", "聞いてみよう: 対比のある意見")}`,
    cam: { target: [ST.gustar, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'gsentence', look: {}, scene: 'gustar',
    fig: "動詞は好きなものに続く",
  },
  {
    kicker: '1.10 · circumlocution', title: "ことばが出てこないとき", sub: "迂言法と言い換え",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the Spanish for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${es(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="es">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. The presentation’s language-control row describes the strongest responses as ones that improve comprehensibility when they hit a gap, and the weakest as ones that rely on English. A Spanish description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${es("O sea, …")}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "ことばがあるはずの場所に説明",
  },
  {
    kicker: '1.11 · pronunciation', title: "発音とアクセント", sub: "5つの母音とアクセントの規則",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. Two habits do most of the work: pure vowels and the right stressed syllable.</p>
      <p>Spanish has five vowel sounds, ${M.VOWELS.map(es).join(', ')}, each short and steady, never gliding as English vowels do. And it writes its stress rules into its spelling:</p>
      <ul>
        <li>A word ending in a vowel, <i>n</i> or <i>s</i> is stressed on the next-to-last syllable.</li>
        <li>A word ending in any other consonant is stressed on the last syllable.</li>
        <li>Any word that breaks these rules carries a written accent on the stressed vowel.</li>
      </ul>
      <p>The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="es">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "聞く")}</td></tr>`).join('')}</table>
      <p>Accents also tell words apart: ${es('papa')} (potato) and ${es('papá')} (dad), ${es('el')} (the) and ${es('él')} (he), ${es('si')} (if) and ${es('sí')} (yes). On the essay, missing accents are spelling errors; in speech, the wrong stress can make a word hard to recognize.</p>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 34 }, lit: 'w2', look: {}, scene: 'stress',
    fig: "アクセントのある音節を、語ごとに",
  },
  {
    kicker: '1.12 · the Project Q&A', title: "プロジェクトQ&amp;A", sub: "4つの質問、それぞれ2回聞き、各40秒",
    body: `
      <p class="lede">The exam’s interpersonal task: after your Project Presentation, a recorded interlocutor asks you four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>Here is a practice set, on a presentation about family celebrations:</p>
      ${say(M.QA.intro, "聞く：自己紹介", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `問い${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer the question asked in your first sentence, then support it: a reason and an example from your research.</li>
        <li>Plan for the comparison. Question 3 asks for one outright: ${es("En mi comunidad, en cambio, …")} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${es("… perdón, quise decir …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "溝をまたぐ質問",
  },
  {
    kicker: "試験 · 多肢選択", title: "多肢選択のしくみ", sub: "十一組、各5問",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in Spanish.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that asks you to go beyond the source: ${es("¿Qué pregunta sería apropiada para…?")} (what would be a good question to ask the author) or which book or title would suit a report on the same topic.</p>
      <p>Habits that pay:</p>
      <ul>
        <li>Read the introduction line of each source: it names the topic, the kind of source and where it is from.</li>
        <li>Preview the questions before the audio plays, so you listen for something.</li>
        <li>Answers follow the order of the source; the last question is usually about the whole.</li>
      </ul>`,
    cam: { target: [ST.sets, 1.6, 0.6], az: -10, el: 24, dist: 26 }, lit: 'five', look: {}, scene: 'sets',
    fig: "1つの資料、5つの問い",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "大西洋の世界：ヨーロッパ、アフリカ、南北アメリカ。スペイン語は1492年からスペインとともに南北アメリカに来て、今ではリオ・グランデからフエゴ島まで話されています。", facts: () => [["公用語である国・地域", `${M.COUNTRIES} か国とプエルトリコ`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.es}).`, facts: () => [['places', r.has.join(', ').replace('Dominican Rep.', 'Dominican Republic').replace('Eq. Guinea', 'Equatorial Guinea')]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.es}）：${p.def}。`, facts: () => [['here', p.eg]] }])),
  article: { text: "Atlas のために書かれた記事。主旨は1文目ではなく2文目で、残りはそれを示す細部です。", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "主旨とその細部" : p.main > 0.5 && p.back < 0.5 ? "主旨" : "まだなし"]]; } },
  flyer: { text: "Atlas のために書かれたチラシ: 宣伝資料。目的の行が誘い、小さな行が、問題が問う細部を担っています。", facts: () => [['places', `${M.FLYER.pairs} pairs`], ['cost', "gratis（無料）"]] },
  chart: { text: `${M.SURVEY.n}家族への調査(仮想): 日曜日に何をするか。複数回答ができたため、棒の合計は100%を超えます。`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "報告が取り上げる行: 近所の活動。参加するのは、4家族に1家族に満たない。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "音声資料：記者と住民。Atlas のために書かれ、メキシコのスペイン語で読まれています。", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "タイルになった文。名詞(青)が性と数を決め、冠詞と形容詞は両方に一致し、動詞は数に一致します。留め具: 性、そして数。赤は女性または複数です。", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: "現在形の ser と estar。ser：身元、出身、特徴、時刻、行事が行われる場所。estar：場所、状態、結果。", facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.SER[k]} · ${M.ESTAR[k]}`]]; } },
  family: { text: "三世代の家族: うしろに祖父母、次にその子どもたち、次に孫たち。", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "「yo」から一人の親戚への関係を、話し手が呼ぶとおりに示したもの。", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.es, t.en]]; } },
  gsentence: { text: "gustar を使った意見。好きなものが主語で、動詞は好きな人ではなくそれに一致します（gusta、gustan）。", facts: s => { const p = M.gustarU(M.U(s, 'gustar')); return [['now', M.GUSTAR[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "言い換え：ことばがあるはずの場所に説明を置いて、文が続く。", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `話し手が知らない言葉(「${M.GAP.missing}」)。英語に切り替えると要点を失い、説明すれば保てます。`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: "対話の相手（録音）とあなた。各質問は2回聞き、40秒で答える。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "事前には見られない4つの質問。少なくとも1つは文化の比較を促す。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "1組の資料: 読解の部では文章(記事、グラフ、文学作品、広告)、リスニングの部では録音です。", facts: () => [["試験の組", `${M.EXAM.sets}`]] },
  five: { text: "1組につき5つの問い。すべてスペイン語で、資料の順番どおりです。", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
