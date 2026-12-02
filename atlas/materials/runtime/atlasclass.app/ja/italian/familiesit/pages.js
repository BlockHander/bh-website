// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "聞く") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="it">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "第1章", title: "家族と地域社会", sub: "イタリア語圏と、この科目の進め方",
    body: `
      <p class="lede">AP イタリア語は、意思を伝え合うための科目です。読んだり聞いたりするイタリア語を理解し、現実の土地での現実の暮らしについて、自分の考えを伝わるように話します。</p>
      <p>イタリア語は ${M.OFFICIAL.length} つの国の公用語です：${M.OFFICIAL.join(', ')}。スイスでは4つの国語の一つで、ティチーノ州とグラウビュンデン州のイタリア語の谷で話されています。歴史的なイタリア人共同体が暮らす、スロベニアとクロアチアのイストリアでも共同公用語です。そしてイタリア語は海を渡りました。1870年代から1970年代にかけてイタリアを離れた家族が、アルゼンチン、ブラジル、アメリカ、カナダ、オーストラリアへ持っていったのです。</p>
      <p>この図は、イタリア語圏を一つの地域ずつ光らせます：${M.AREAS.map(a => it(a.it)).join(', ')} で、${M.MICRO.map(p => it(p.it)).join(' and ')} には青い印がついています。イタリア自体には ${M.REGIONS_IT} の州があり、${it("il Nord")} と ${it("il Sud")} の違い（食べ物、アクセント、仕事、1日のリズムさえも）は、読解の題材が何度も戻ってくるテーマです。</p>
      <p>カレッジボードは、この科目を3つの<b>コミュニケーションの型</b>の上に組み立てています。</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>6つの単元は文法の章ではなくテーマです：${M.UNITS.join(', ')}。文法は、課題の役に立つところで教えます。ここでは各章が、一つのテーマ、その学習目標、課題の種類ごとの読解と音声、そしてそれらの課題に必要な文法を扱います。</p>
      <p>単元1の問い：${it("Che cosa costituisce una famiglia nelle società di lingua italiana?")}（イタリア語圏の社会では、何が家族をつくるのか。）と ${it("Come vivono il mondo di oggi le famiglie e le comunità?")}（家族と共同体は、今日の世界をどう経験しているか。）</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 64, dist: 50 }, lit: 'r0', look: {}, scene: 'map',
    fig: "イタリア語が話されている場所",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "産物、実践、視点", sub: "人が作るもの、すること、そしてその理由",
    body: `
      <p class="lede">試験の文化についての設問は、すべて、CED が正確に定義している3つの語に行きつきます。</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>（${it(p.it)}）：${p.def}。</li>`).join('')}</ul>
      <p>この図は、一つの例、${it("il pranzo della domenica")} を組み立てます。<b>産物</b>は食事とそのコース（青）で、イタリアの食事が守る順に並びます。</p>
      <table class="data">${M.COURSES.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p><b>慣習</b>は、集まりです。祖父母の食卓に、子ども、孫、そしてよくおばやいとこが集い、コーヒーのあともずっと座っています。この両方の下にあるのが<b>視点</b>（赤）です。${M.PPP[2].eg}。</p>
      <p>視点は、ほかの2つが立つ地面として描かれています。採点の指針がそう使っているからです。プロジェクト発表では、文化理解で最高点をとるには、産物や慣習が視点とどう関わるかを説明する例が必要です。ラザニアの名を挙げても得点はほとんどありません。日曜日は家族のものだから昼食が午後いっぱい続くのだと説明すれば、点がもらえます。</p>
      <p>どんな例でも、自分を試してみましょう。もの（産物）、習慣（慣習）、そしてそれらを説明する信念（視点）を挙げます。</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "視点の上に立つ実践",
  },
  {
    kicker: '1.2 · the main idea', title: "主旨をつかむ読み方", sub: "記事: 何についてで、なぜ書かれたのか",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas (the family is hypothetical):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (who lives where); sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${it(M.ARTICLE.lines[M.ARTICLE.main])} (Her parents stayed in Naples, but distance has not changed their bond: the family has simply found new ways to be together.) The sentences after it show those ways.</p>
      <p>Three habits for main-idea questions (${it("Qual è l’idea principale dell’articolo?")}, ${it("Qual è lo scopo dell’articolo?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the title (${it("Lontani ma vicini")}, far yet close) and Giulia’s last words restate the main idea.</li>
        <li>A choice that is true of one sentence is a detail, not the main idea.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${it('informare')} (inform), ${it('convincere')} (persuade), ${it('criticare')}, ${it('promuovere')} (promote), ${it('confrontare')} (compare), ${it('descrivere')}.</li>
      </ul>
      <p>A regional note: ${it("tornare giù")} (to go back down) is how Italians who moved north speak of going home to the South, and ${it('salire')} (to go up) of the trip north.</p>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "記事が述べている文",
  },
  {
    kicker: '1.3 · supporting details', title: "裏づけとなる細部", sub: "設問が求める事実を探す",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${it("Secondo l’articolo, …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${it("Come resta in contatto Giulia con sua madre?")} The article says ${it("in videochiamata")}, every evening after dinner.</li>
        <li>${it("Che cosa riceve Giulia ogni mese?")} A parcel (${it("un pacco")}) from her father with pasta from Gragnano, coffee and, in December, homemade ${it('struffoli')}, the honeyed Neapolitan Christmas sweets.</li>
        <li>${it("Dove passa l’estate la famiglia?")} Three weeks at the aunt’s seaside house in Sorrento.</li>
      </ul>
      <p>Expect the paraphrase. A choice that repeats the article’s exact words is often a trap aimed at a different detail: ${it("tre settimane")} appears in the article, but about the summer, not about how often Giulia calls.</p>
      <p>Words worth knowing from this article: ${it("il legame")} (bond), ${it('trasferirsi')} (to move, to relocate), ${it('spedire')} (to send by post), ${it("fatto in casa")} (homemade), ${it("il napoletano")} (Neapolitan, the language of Naples and Campania, which the grandchildren pick up from their grandparents).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "それを示す細部",
  },
  {
    kicker: '1.4 · promotional material', title: "宣伝資料", sub: "チラシ: 誰に向けて、何を求めているか",
    body: `
      <p class="lede">宣伝物は、読解の4種類の課題の一つで、広告、チラシ、パンフレット、売り込んだり誘ったりするウェブページです。</p>
      <p>このチラシは Atlas のために書かれたものです（催しは架空で、サン・サルヴァリオはトリノに実在する地区です）。</p>
      ${passage(M.FLYER.lines)}
      <p>目的（赤で光る）は ${M.FLYER.purpose + 1} 行目にあります。${it(M.FLYER.lines[M.FLYER.purpose])} 近所の人たちを、家庭料理を1皿持ち寄って、通りに置いた1本の長いテーブルでいっしょに食べようと誘っています。命令形の ${it('porta')} と ${it('siediti')} は、イタリアの広告によくあるように、読み手に ${it('tu')} で語りかけています。</p>
      <p>宣伝文は短い行に詳細を詰め込んでいて、設問はそこをねらいます。いつ（${it("domenica, dalle 12:30 alle 17:00")}）、いくら（${it('gratuita')}、無料）、どう参加するか（${it("prenotazione obbligatoria")}、予約が必要、9月10日まで）、何人分か（${M.FLYER.seats}）、雨ならどうするか（${it("in caso di pioggia")}：学校の体育館）。推論を求める設問もあります。予約の締め切りと定員は、どちらも「早めに予約を」と言っています。</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "チラシが求めていること",
  },
  {
    kicker: '1.5 · audio and chart', title: "音声と図表", sub: "調査が隣にあるラジオのレポート",
    body: `
      <p class="lede">音声とグラフは聞き取りの課題の一種で、グラフを読み、次に同じ話題の音声資料を聞き、設問はそれぞれと、その両方を合わせたものについて尋ねます。</p>
      <p>グラフ（バーリの3歳未満の子どもがいる ${M.SURVEY.n} 世帯への仮想の調査。複数回答可）：</p>
      <table class="data"><tr><th lang="it">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>次は、記者と母親が出てくる報告です（Atlas のために書いたもの）。</p>
      ${say(M.REPORT, "レポートを聞く", 'report')}
      <p>音声がグラフをどう扱っているかに注目しましょう。${M.SURVEY.rows[0][1]}%を言葉にし（${it("sei famiglie su dieci")}、10世帯のうち6世帯）、低い棒（図では赤）を取り上げます。${it("meno di una famiglia su tre")} は保育所を使う（${M.SURVEY.rows[M.CHART_KEY][1]}%）。そのうえで母親が、グラフには示せない理由を述べます。${it("pochi posti e costa troppo")}、そして ${it("la nonna")} への信頼です。</p>
      <p>暗記しておきたいグラフの語彙：${it("la percentuale")}、${it("la maggioranza")}、${it("la metà")}（半分）、${it("un terzo")}、${it('aumentare')} と ${it('diminuire')}（増える、減る）。複数の資料を組み合わせる設問（${it("Secondo il grafico e l’audio, …")}）は、数字をグラフから、説明を声から求めています。</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 32 }, lit: 'key', look: {}, scene: 'chart',
    fig: "レポートが語る棒",
  },
  {
    kicker: '1.6 · agreement and articles', title: "格・数・性の一致", sub: "名詞から外へ広がる、性と数",
    body: `
      <p class="lede">In Italian the noun decides, and the words around it agree. Use a variety of grammatical structures, and agreement is the one every sentence needs.</p>
      <p>The figure’s tiles each carry two studs, one for <b>gender</b> and one for <b>number</b>; a red stud is feminine or plural. Watch the noun (blue) change first, then the article, the adjective and the verb follow it, their endings in red:</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="it">${f.words.join(' ')}</td><td>${f.g === 'f' ? 'feminine' : 'masculine'}, ${f.n === 'p' ? 'plural' : 'singular'}</td></tr>`).join('')}</table>
      <p>The definite article also depends on the sound that follows it:</p>
      <table class="data"><tr><th>singular</th><th>plural</th><th>before</th><th>example</th></tr>${M.ARTICLES.map(a => `<tr><td lang="it">${a.s}</td><td lang="it">${a.p}</td><td>${a.before} (${a.g === 'f' ? 'feminine' : 'masculine'})</td><td lang="it">${a.eg.join(' → ')}</td></tr>`).join('')}</table>
      <ul>
        <li>Most nouns and adjectives end in ${it("-o / -i")} (masculine) or ${it("-a / -e")} (feminine); those in ${it('-e')} have one plural, ${it('-i')}, for both: ${it("il padre, i padri; la madre, le madri")}.</li>
        <li>A <i>c</i> or <i>g</i> keeps its hard sound before ${it('-he')} in the feminine plural: ${it("simpatiche, amiche")}; the masculine often softens: ${it("simpatici, amici")}.</li>
        <li>A mixed group takes the masculine plural: ${it("i nonni")} can mean grandfather and grandmother.</li>
      </ul>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "名詞が変わり、まわりの語がそれに続く",
  },
  {
    kicker: '1.7 · essere and avere', title: "Essere と avere", sub: "「である」と「もつ」、そしてそれらが入れ替わるところ",
    body: `
      <p class="lede">${it("Essere")}（である）と ${it('avere')}（もつ）は、イタリア語でもっともよく使われる2つの動詞で、どちらも過去時制をつくります。この表は、現在形で人称ごとに活用させます。</p>
      <table class="data"><tr><th></th><th lang="it">essere</th><th lang="it">avere</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="it">${p}</td><td lang="it">${M.ESSERE[i]}</td><td lang="it">${M.AVERE[i]}</td></tr>`).join('')}</table>
      <p>英語が「である」と言うところで、イタリア語はよく「もつ」と言います。</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="it">${u.it}</td><td>${u.en}</td></tr>`).join('')}</table>
      <ul>
        <li>年齢、空腹、のどの渇き、寒さ、暑さ、恐れ、正しいこと：${it("avere … anni, fame, sete, freddo, caldo, paura, ragione")}。</li>
        <li>${it('È')}（である）にはアクセントがつき、${it('e')}（と）にはつきません。${it("Ho, hai, ha, hanno")} は、${it('o')}（または）、${it('ai')}（〜に、冠詞つき）、${it('a')}（〜に）、${it('anno')}（年）と混同しないよう、発音しない <i>h</i> を残します。</li>
        <li>大文字の L で始まる ${it("Lei")} は改まった「あなた」で、${it('lui')} や ${it('lei')} と同じ動詞をとります：${it("Lei è di Roma?")}（ローマのご出身ですか。知らない大人に向けて）。</li>
      </ul>`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: "Essere と avere、人称ごとに",
  },
  {
    kicker: '1.8 · family vocabulary', title: "家族を呼ぶ", sub: "親族と、所有形容詞が冠詞を落とすとき",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs, and Italian attaches a rule to them.</p>
      <p>The figure walks a red line from ${it('io')} (blue) to each relative in turn, naming each as the speaker would: ${M.WALK.map(k => it(M.TREE.find(t => t.key === k).mine)).join(', ')}.</p>
      <p>Italian possessives normally take the article (${it("la mia casa")}, my house), but with a <b>singular, unmodified</b> family noun the article drops: ${it("mia madre, mio padre, mia sorella")}. It comes back in these cases:</p>
      <table class="data">${M.ARTICLE_BACK.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>More family words, with two traps:</p>
      <table class="data">${M.MORE.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>${it("I parenti")} are all your relatives, a classic false friend. And ${it("il nipote")} covers both grandson and nephew: context tells which.</p>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 32 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "「io」からそれぞれの親族へ",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "好きなことと考えを言う", sub: "piacere と、それに似た動詞",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first verb for it works backward from English.</p>
      <p>${it("Mi piace la festa")} means <i>I like the party</i>, but word for word it says <i>the party is pleasing to me</i>. The party is the subject, so the verb agrees with it, not with you. In the figure the thing liked (blue) becomes plural, and the verb (red) follows: ${M.PIACERE.map(g => `${it(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>Who likes it goes in the pronoun: ${M.PRONOUNS.map(([a, b]) => `${it(a)} (${b})`).join(', ')}. With a name, use ${it('a')}: ${it("A mia nonna piace ballare")}.</li>
        <li>An infinitive counts as singular: ${it("Ci piace cucinare insieme")}.</li>
        <li>In the past ${it('piacere')} takes ${it('essere')} and agrees: ${it("Mi è piaciuta la festa; mi sono piaciuti i dolci")}.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(it).join(', ')}. On the speaking tasks, an opinion with a reason (${it('perché…')}) and an example is worth far more than the opinion alone.</p>
      ${one("Ai miei nonni piacciono le feste grandi, ma a me piacciono di più le cene tranquille.", "聞いてみよう: 対比のある意見")}`,
    cam: { target: [ST.piacere, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'psentence', look: {}, scene: 'piacere',
    fig: "動詞は好きなものに続く",
  },
  {
    kicker: '1.10 · circumlocution', title: "ことばが出てこないとき", sub: "迂言法と言い換え",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the Italian for <i>${M.GAP.missing}</i> (${it("il passeggino")}); a gap opens (red), and a description fills it (blue): ${it(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. The presentation’s language-control row describes the strongest responses as ones that keep the meaning clear when they hit a gap, and the weakest as ones that fall back on English. An Italian description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${it("Cioè, …")} or ${it("Volevo dire …")}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "ことばがあるはずの場所に説明",
  },
  {
    kicker: '1.11 · pronunciation', title: "強勢と二重子音", sub: "声がどこで下がり、どれだけ保たれるか",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. Two habits do most of the work in Italian: the right stressed syllable and the double consonants.</p>
      <p>Italian has five written vowels, ${M.VOWELS.map(it).join(', ')}, each clear and steady, never gliding as English vowels do. Most words are stressed on the next-to-last syllable, and the spelling only marks stress when it falls on the <b>final</b> vowel (${it("città, perché, papà, caffè")}). The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="it">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "聞く")}</td></tr>`).join('')}</table>
      <p>A double consonant is held longer, and it changes the word:</p>
      <table class="data">${M.DOUBLES.map(([a, b, x, y]) => `<tr><td lang="it">${a}</td><td>${x}</td><td lang="it">${b}</td><td>${y}</td><td>${one(`${a}, ${b}`, "聞く")}</td></tr>`).join('')}</table>
      <p>A regional note: accents vary across Italy and Ticino (a northern <i>s</i> between vowels is voiced, a Tuscan <i>c</i> between vowels may soften to an <i>h</i>), and the exam’s voices come from many places. Comprehensible, not “perfect”, is the standard. On the essay, a missing accent on ${it('è')} or ${it('perché')} is a spelling error.</p>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 32 }, lit: 'w3', look: {}, scene: 'stress',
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
        <li>Plan for the comparison. Question 3 asks for one outright: ${it("Nella mia comunità, invece, …")} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${it("… scusa, volevo dire …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "溝をまたぐ質問",
  },
  {
    kicker: "試験 · 多肢選択", title: "多肢選択のしくみ", sub: "十一組、各5問",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in Italian.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that asks you to go beyond the source: ${it("Quale domanda sarebbe appropriato fare a…?")} (what would be a good question to ask the speaker) or which title would suit a report on the same topic.</p>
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
  land: { text: "紙の浮き彫りで表したイタリアとその近隣。イタリア語はイタリア、サンマリノ、バチカン市国、スイスの公用語で、イストリアでは共同公用語。", facts: () => [["公用語である国・地域", M.OFFICIAL.join(', ')], ["イタリアの州", `${M.REGIONS_IT}（うち ${M.SPECIAL} は特別自治州）`]] },
  ...Object.fromEntries(M.AREAS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.it}): ${r.note}.`, facts: () => [['lit', r.it]] }])),
  micro: { text: "サンマリノとバチカン市国：イタリア語を話す2つの国で、どちらもイタリアに完全に囲まれ、タイルで示すには小さすぎる。", facts: () => M.MICRO.map(p => [p.name, p.note]) },
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.it}）：${p.def}。`, facts: () => [['here', p.eg]] }])),
  article: { text: "Atlas のために書いた記事。要点は1文目ではなく2文目で、その後の文はそれを示す詳細。", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "主旨とその細部" : p.main > 0.5 && p.back < 0.5 ? "主旨" : "まだなし"]]; } },
  flyer: { text: "Atlas のために書かれたチラシ: 宣伝資料。目的の行が誘い、小さな行が、問題が問う細部を担っています。", facts: () => [['places', `${M.FLYER.seats}`], ['cost', "gratuita（無料）"]] },
  chart: { text: `${M.SURVEY.n} 世帯への調査（仮想）：親が働いている間、誰が小さな子どもの世話をするか。複数回答可なので、棒の合計は100%を超える。`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "報告が取り上げる行：保育所（asilo nido）。使う家族は3世帯に1世帯に満たない。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "音声資料：記者と母親。Atlas のために書いたもの。", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "タイルになった文。名詞(青)が性と数を決め、冠詞と形容詞は両方に一致し、動詞は数に一致します。留め具: 性、そして数。赤は女性または複数です。", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: "現在形の essere と avere。英語が「である」と言うところで、avere は年齢、空腹、のどの渇き、寒さ、暑さ、正しいことも表す。", facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.ESSERE[k]} · ${M.AVERE[k]}`]]; } },
  family: { text: "三世代の家族: うしろに祖父母、次にその子どもたち、次に孫たち。", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "「io」から1人の親族への関係。所有形容詞があって冠詞はない：単数の家族の名詞。", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.mine, t.en]]; } },
  psentence: { text: "piacere を使った意見。好まれるものが主語で、動詞は好む人ではなく、それに一致する（piace、piacciono）。", facts: s => { const p = M.piacereU(M.U(s, 'piacere')); return [['now', M.PIACERE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "言い換え：ことばがあるはずの場所に説明を置いて、文が続く。", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `話し手が知らない言葉(「${M.GAP.missing}」)。英語に切り替えると要点を失い、説明すれば保てます。`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: "対話の相手（録音）とあなた。各質問は2回聞き、40秒で答える。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "事前には見られない4つの質問。少なくとも1つは文化の比較を促す。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "1組の資料: 読解の部では文章(記事、グラフ、文学作品、広告)、リスニングの部では録音です。", facts: () => [["試験の組", `${M.EXAM.sets}`]] },
  five: { text: "各セットに5つの設問、すべてイタリア語で、資料の順に並ぶ。", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
