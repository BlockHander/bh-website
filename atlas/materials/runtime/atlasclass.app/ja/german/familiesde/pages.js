// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "聞く") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="de">${k}</td><td>${v}%</td></tr>`).join('');
const V2 = o => o.map(i => M.V2.words[i]).join(' ');

export const PAGES = [
  {
    kicker: "第1章", title: "家族と地域社会", sub: "ドイツ語圏の世界と、このコースの進め方",
    body: `
      <p class="lede">AP ドイツ語は、コミュニケーションのコースです。読んだり聞いたりしたドイツ語を理解し、現実の場所での現実の暮らしについて、自分の言いたいことを伝えます。</p>
      <p>ドイツ語は${M.COUNTRIES}か国で公用語です。${M.REGIONS.map(r => de(r.de)).join(', ')}、${M.PINS.slice(0, 3).map(p => de(p.de)).join(', ')}(ベルギー東部のドイツ語圏)、そしてイタリアの州である${de("Südtirol")}です。図では1つずつ光ります。小さなところはピンで示します。このコースでは、これらの場所を一覧としてではなく、人びとの暮らす共同体として知ることが求められます。人びとが何をつくり、何をし、それはなぜか、ということです。</p>
      <p>College Board は、このコースを3つの<b>コミュニケーションのモード</b>で組み立てています。</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>6つの単元は文法の章ではなくテーマです。${M.UNITS.join(', ')}。文法は、課題に役立つところで教えます。ここでは各章が、1つのテーマ、その学習目標、課題の型ごとの読み物と音声、そしてその課題に必要な文法を扱います。</p>
      <p>単元1の問いは、${de("Wie erleben Familien und Gemeinschaften die heutige Welt?")}(家族や地域社会は、今日の世界をどのように経験しているか。)です。</p>`,
    cam: { target: [ST.map - 7, 0, -2.4], az: 0, el: 62, dist: 54 }, lit: 'r0', look: {}, scene: 'map',
    fig: "ドイツ語が話される場所",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "産物、実践、視点", sub: "人が作るもの、すること、そしてその理由",
    body: `
      <p class="lede">試験の文化に関する問いはすべて、CED が正確に定義している3つの語に行き着きます。</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>（${de(p.de)}）：${p.def}。</li>`).join('')}</ul>
      <p>図は1つの例を組み立てます。<b>産物</b>は日曜日のケーキ(青)で、多くは家で焼かれます。<b>慣習</b>は${de("Kaffee und Kuchen")}です。日曜日の午後3時ごろ、家族が、しばしば祖父母も一緒に、コーヒーとケーキのために食卓に集まります。その両方の底にあるのが<b>視点</b>(赤)で、${M.PPP[2].eg}です。</p>
      <p>その視点は法律にも書かれています。ドイツでは、基本法第140条がワイマール憲法の規定を引き継ぎ、日曜日を休息日として保護しており、ほとんどの店は閉まります。オーストリアも日曜日は店を閉めます。それを表す語が${de("die Sonntagsruhe")}、日曜日の静けさです。</p>
      <p>視点は、ほかの2つが立つ地面として描かれています。採点基準がそのように使っているからです。文化理解で高得点を取るには、産物や慣習が視点とどう結びつくかを説明する例が必要です。ケーキを説明するだけではほとんど点になりません。日曜日は家族のものだから午後が長いのだ、と説明すれば点になります。</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "視点の上に立つ実践",
  },
  {
    kicker: '1.2 · the main idea', title: "主旨をつかむ読み方", sub: "記事: 何についてで、なぜ書かれたのか",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas. Multigenerational houses (${de("Mehrgenerationenhäuser")}) are real, backed by a federal program since 2006; this one and its people are hypothetical.</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene; sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${de(M.ARTICLE.lines[M.ARTICLE.main])} (The house is neither a care home nor a nursery school but a meeting place where young and old help each other.) Everything after it shows that help in action.</p>
      <p>Three habits for main-idea questions (${de("Was ist die Hauptidee des Artikels?")}, ${de("Was ist der Zweck des Artikels?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the quotation at the end restates the idea in a speaker’s words.</li>
        <li>Watch for ${de("nicht … sondern")} (not … but): German often puts its point after ${de('sondern')}.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${de('informieren')}, ${de('überzeugen')} (persuade), ${de('kritisieren')}, ${de("werben für")} (promote), ${de('vergleichen')}, ${de('beschreiben')}.</li>
      </ul>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "記事が述べている文",
  },
  {
    kicker: '1.3 · supporting details', title: "裏づけとなる細部", sub: "設問が求める事実を探す",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${de("Laut dem Artikel …")} or ${de("Dem Artikel nach …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${de("Wer hilft den älteren Menschen mit dem Handy?")} The article says ${de("スマートフォン")} and ${de("Senioren")}; the question says ${de("Handy")} and ${de("älteren Menschen")}. The answer is the teenagers (${de("Jugendliche")}).</li>
        <li>${de("Wie viel kostet das Mittagessen?")} ${de("Vier Euro")}, and volunteers cook it.</li>
        <li>${de("Woher kommt das Geld für das Haus?")} From the city and from donations (${de("Spenden")}).</li>
      </ul>
      <p>Expect the paraphrase. The exam rewards recognizing the same fact in different words, so a choice that repeats the article’s exact words is often a trap aimed at a different detail.</p>
      <p>Words worth knowing from this article: ${de("der Stadtteil")} (district), ${de("die Kita")} (daycare, short for ${de("Kindertagesstätte")}), ${de("der Rentner, die Rentnerin")} (retiree), ${de('ehrenamtlich')} or ${de('freiwillig')} (volunteer), ${de("die Spende")} (donation).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "それを示す細部",
  },
  {
    kicker: '1.4 · promotional material', title: "宣伝資料", sub: "チラシ: 誰に向けて、何を求めているか",
    body: `
      <p class="lede">宣伝資料は、4つの読解課題の型の1つです。広告、チラシ、パンフレット、人を誘うウェブページなどです。</p>
      <p>このチラシは Atlas のために書かれたものです。オーストリアのグラーツのレント地区にある修理カフェは仮のものです(修理カフェそのものは、ドイツ語圏の国々でよく見られます)。</p>
      ${passage(M.FLYER.lines)}
      <p>目的(赤く光る部分)は${M.FLYER.purpose + 1}行目にあります。${de(M.FLYER.lines[M.FLYER.purpose])} 壊れたものを持ち寄って、いっしょに直そうと呼びかけています。命令形の${de("持ってきてください … mit")}は、読者に${de('du')}として語りかけています。不特定多数に向けた最近の広告の多くがそうです。</p>
      <p>宣伝の文章は短い行に詳細を詰め込み、問題はそこをねらいます。いつか(${de("jeden ersten Samstag im Monat")})、いくらか(${de("Eintritt frei")})、だれが手伝うか(${de('ehrenamtliche')}電気技師、仕立て屋、大工)、そして上限(${M.FLYER.items}、1人あたりの品数)です。見出しの${de("Wegwerfen? Nicht mit uns!")}(捨てる? うちでは捨てません!)は、慣習の背後にある視点、つまりものには残す価値がある、ということを表しています。</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "チラシが求めていること",
  },
  {
    kicker: '1.5 · audio and chart', title: "音声と図表", sub: "調査が隣にあるラジオのレポート",
    body: `
      <p class="lede">音声とグラフは、聞き取りの課題の型の1つです。グラフを読み、同じテーマの音声を聞いて、それぞれについて、さらに両方を合わせた問いに答えます。</p>
      <p>グラフ(ウィーンの${M.SURVEY.n}家族を対象にした仮の調査)です。</p>
      <table class="data"><tr><th lang="de">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>次は、レポーターと住民によるリポートです(Atlas のために書かれたもので、オーストリアの声です)。</p>
      ${say(M.REPORT, "レポートを聞く", 'report', M.REPORT_LANG)}
      <p>音声がグラフをどう扱っているかに注目しましょう。${M.SURVEY.rows[0][1]}%を、ことばにしています(${de("fast zwei von drei")}、3分の2近く)。そして低い棒(赤)を取り上げます。${de("weniger als jede fünfte")}の家族がクラブで活動している(${M.SURVEY.rows[M.CHART_KEY][1]}%)。そのうえで住民が、グラフには示せない理由を述べます。${de("Unter der Woche sind wir alle so eingespannt")}(平日は、私たちはみんなとても忙しい)。</p>
      <p>声の中のオーストリアに耳をすませましょう。あいさつの${de("Grüß Gott")}と、オーストリアでの意味(「落ち着いた、確かな」)での${de('fix')}です。複数の資料を組み合わせた問題(${de("Laut der Tabelle und dem Bericht …")})は、まさにこれを問います。数字はグラフから、説明は声から得るのです。</p>`,
    cam: { target: [ST.chart - 1.6, 2, 0], az: -10, el: 18, dist: 42 }, lit: 'key', look: {}, scene: 'chart',
    fig: "レポートが語る棒",
  },
  {
    kicker: '1.6 · gender', title: "Der, die, das", sub: "3つの性、1つの複数形、そして名詞のあとに続く語",
    body: `
      <p class="lede">Every German noun has a gender: masculine (${de('der')}), feminine (${de('die')}) or neuter (${de('das')}). The noun decides, and the article, the adjective and the verb follow it.</p>
      <p>Use a variety of grammatical structures. In the figure the noun (blue) changes first, then the words around it, their endings in red. The first stud on each tile shows gender (red feminine, blue neuter), the second number (red plural):</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="de">${f.words.join(' ')}</td><td>${M.GENDER[f.g]}</td><td>${f.en}</td></tr>`).join('')}</table>
      <ul>
        <li>Learn every noun with its article: ${de("der Tisch, die Lampe, das Fenster")}. The gender is grammatical, not natural: ${de("das Mädchen")} (the girl) is neuter, because every noun in ${de('-chen')} is.</li>
        <li>Some endings help: ${de("-ung, -heit, -keit, -schaft")} are feminine (${de("die Gemeinschaft")}); ${de("-chen, -lein")} neuter.</li>
        <li>The plural article is ${de('die')} for all three genders; the plural ending varies (${de("Nachbarn, Kinder, Feste")}).</li>
        <li>Many nouns for people add ${de('-in')} for a woman: ${de("der Nachbar, die Nachbarin")}.</li>
      </ul>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "名詞が変わり、まわりの語がそれに続く",
  },
  {
    kicker: '1.7 · the four cases', title: "4つの格", sub: "冠詞が、だれがだれに何をするかを教えてくれる",
    body: `
      <p class="lede">ドイツ語は、文の中での名詞句の役割を、冠詞で示します。これを格といい、4つあります。</p>
      <p>図の文には4つすべてが入っています。${de(M.SENTENCE.words.join(' ') + '.')}(${M.SENTENCE.en})どの名詞も男性ですが、役割によって冠詞が変わります。後ろの板は、その形を光らせます。</p>
      <table class="data"><tr><th>格</th><th>問い</th><th>ここでは</th><th>役割</th></tr>${M.ROLES.map(r => `<tr><td>${M.CASE_EN[r.c]}</td><td lang="de">${r.q}</td><td lang="de">${M.SENTENCE.words[r.art]} ${M.SENTENCE.words[r.noun]}</td><td>${r.role}</td></tr>`).join('')}</table>
      <table class="data"><tr><th></th>${M.GENDERS.map(g => `<th lang="de">${g}</th>`).join('')}</tr>${M.ART.map((row, r) => `<tr><td lang="de">${M.CASES[r]}</td>${row.map(a => `<td lang="de">${a}</td>`).join('')}</tr>`).join('')}</table>
      <ul>
        <li>4格(対格)で変わるのは男性だけです。${de("der → den")}。${de("Die")}と${de('das')}は同じままです。</li>
        <li>前置詞は決まった格を取ります。${de("mit, bei, nach, von, zu, aus, seit")}は3格(与格)を取り(${de("mit dem Opa")})、${de("für, ohne, gegen, durch, um")}は4格(対格)を取ります(${de("für den Opa")})。</li>
        <li>2格(属格)は主に書きことばです。話しことばでは、${de('von')}+3格で置き換えることがよくあります(${de("der Ball von dem Nachbarn")}、${de("vom Nachbarn")})。</li>
      </ul>`,
    cam: { target: [ST.cases, 0.4, 0.8], az: 0, el: 50, dist: 44 }, lit: 'artboard', look: {}, scene: 'cases',
    fig: "冠詞がそれぞれの格を光らせる",
  },
  {
    kicker: '1.8 · word order', title: "動詞は2番目", sub: "何が先頭に来てもよいが、動詞は動かない",
    body: `
      <p class="lede">ドイツ語の平叙文では、活用した動詞は2番目の要素です。最初に何を置くかは自由で、動詞はそのまま動かず、ほかのものが先頭に来たときは主語がその後ろに移ります。</p>
      <p>図は、1つの文の句を、2番目の位置にある動詞(赤)のまわりでスライドさせます。</p>
      <table class="data">${M.V2.orders.map((o, i) => `<tr><td lang="de">${V2(o)}.</td><td>先頭:${M.V2.first[i]}</td></tr>`).join('')}</table>
      <p>3つとも、意味は${M.V2.en}です。3つ目が成り立つのは、格が役割を示しているからです。${de("den Enkel")}は4格(対格)なので、どこにあっても訪ねられる側です。先頭に置くと重みが出ます(ほかのだれでもなく、孫を訪ねる、ということです)。</p>
      <ul>
        <li>先頭に置く要素は長くてもかまいません。${de("Jeden Sonntag nach dem Mittagessen besucht …")}。それでも1つと数えます。</li>
        <li>${de("Und, aber, oder, denn, sondern")}は数に入りません。${de("…, aber am Sonntag besucht der Opa …")}。</li>
        <li>はい・いいえで答える疑問文は、動詞が先頭に来ます。${de("Besucht der Opa den Enkel?")} 疑問詞は1番目の位置に来ます。${de("Wann besucht der Opa den Enkel?")}</li>
      </ul>
      <p>時を表す句から始めて倒置するのは、話す課題で構造の多様さを示す手軽な方法です。</p>
      ${one("Am Sonntag besucht der Opa den Enkel.", "聞こう:時を表す句が先頭")}`,
    cam: { target: [ST.v2, 0.6, 0.6], az: 0, el: 40, dist: 38 }, lit: 'v2', look: {}, scene: 'v2',
    fig: "動詞は2番目を守る",
  },
  {
    kicker: '1.9 · family vocabulary', title: "家族を呼ぶ", sub: "親族と、人がつくる家族",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs.</p>
      <p>The figure walks a red line from ${de('ich')} (blue) to each relative in turn: ${M.WALK.map(k => de(M.TREE.find(t => t.key === k).de)).join(', ')}.</p>
      <table class="data">${M.TREE.filter(t => t.key !== 'ich').map(t => `<tr><td lang="de">${t.de}</td><td>${t.en}</td></tr>`).join('')}${M.MORE.map(([a, b]) => `<tr><td lang="de">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Die Eltern")} (parents) and ${de("die Geschwister")} (siblings) are plural-only words for the group; ${de("die Großeltern")} the grandparents.</li>
        <li>Possessives take the noun’s gender and case: ${de("mein Vater, meine Mutter, mein Kind")}; ${de("Ich besuche meinen Vater")} (accusative).</li>
        <li>${de("Die Patchworkfamilie")}, a family with children from earlier relationships, is everyday German, and a good example of a perspective: family is the people who live it, not only the people born into it.</li>
      </ul>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 34 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "「ich」から、それぞれの親族へ",
  },
  {
    kicker: '1.10 · opinions and preferences', title: "好きなことと考えを言う", sub: "gefallen、mögen、そして理由を添えた意見",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. One of the commonest verbs for it works backward from English.</p>
      <p>${de("Mir gefällt das Fest")} means <i>I like the festival</i>, but word for word it says <i>the festival pleases me</i>. The festival is the subject, so the verb agrees with it; the person who likes it is in the dative (${de("mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen")}). In the figure the thing liked (blue) becomes plural and the verb (red) follows: ${M.GEFALLEN.map(g => `${de(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>${de("Mögen")} works like English: ${de("Ich mag Feste")}. ${de("Gern")} with a verb says you like doing it: ${de("Ich tanze gern")}; ${de("am liebsten")} is best of all.</li>
        <li>${de("Ich finde, dass …")} and ${de("Ich glaube, dass …")} send the verb to the end: ${de("Ich finde, dass Familienfeste wichtig sind.")}</li>
        <li>${de("Meiner Meinung nach")} fills the first slot, so the verb comes next: ${de("Meiner Meinung nach sind Familienfeste wichtig.")}</li>
      </ul>
      <p>Openers, from tastes to positions: ${M.OPINION.map(de).join(', ')}. On the speaking tasks, an opinion with a reason (${de("weil …")}) and an example is worth far more than the opinion alone.</p>
      ${one("Meinen Großeltern gefallen die alten Dorffeste, aber mir gefallen die Stadtfeste besser.", "聞いてみよう: 対比のある意見")}`,
    cam: { target: [ST.gefallen, 0.6, 0.4], az: 0, el: 42, dist: 30 }, lit: 'gsentence', look: {}, scene: 'gefallen',
    fig: "動詞は好きなものに続く",
  },
  {
    kicker: '1.11 · circumlocution', title: "ことばが出てこないとき", sub: "迂言法と言い換え",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure a speaker doesn’t know a German word for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${de(`${M.GAP.before} ${M.GAP.fill.join(' ')}`)} (On Saturday we are having a party where everyone brings something.)</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="de">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>German gives you a second tool: build the word. Compounds are made of parts you know, so ${de("das Familienfest")} (family party) or ${de("das Nachbarschaftsfest")} (neighborhood party) is often understood even if no dictionary lists it.</p>
      <p>The rubric rewards this. Its language-control rows credit responses that keep communication going when they hit a gap; switching to an English word drops you out of the language.</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 60 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "ことばがあるはずの場所に説明",
  },
  {
    kicker: '1.12 · pronunciation', title: "発音とアクセント", sub: "ウムラウト、ch、アクセントのある音節",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. A few sounds and one stress rule do most of the work.</p>
      <ul>
        <li><b>Umlauts</b> change meaning, often singular to plural: ${M.UMLAUT.map(([a, b]) => `${de(a)} / ${de(b)}`).join(', ')}. For ${de('ü')}, say “ee” with rounded lips; for ${de('ö')}, “eh” with rounded lips.</li>
        <li><b>ch</b> is soft after ${de("e, i, ä, ö, ü")} and consonants (${de("ich, Milch")}) and throaty after ${de("a, o, u")} (${de("ach, Buch")}).</li>
        <li><b>ei</b> sounds like English “eye” and <b>ie</b> like “ee”: ${de("Wein")}, ${de("Wien")}. <b>w</b> is English v; <b>v</b> is usually f (${de("der Vater")}); <b>z</b> is ts.</li>
      </ul>
      <p>Stress: native German words stress their first syllable, unless it is an unstressed prefix (${de("be-, ge-, er-, ver-, zer-, ent-, emp-")}). Words from Latin and French often stress late. The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="de">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "聞く")}</td></tr>`).join('')}</table>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 32 }, lit: 'w3', look: {}, scene: 'stress',
    fig: "アクセントのある音節を、語ごとに",
  },
  {
    kicker: '1.13 · the Project Q&A', title: "プロジェクトQ&amp;A", sub: "4つの質問、それぞれ2回聞き、各40秒",
    body: `
      <p class="lede">The exam’s interpersonal task: after your Project Presentation, a recorded interlocutor asks you four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>Here is a practice set, on a presentation about family celebrations:</p>
      ${say(M.QA.intro, "聞く：自己紹介", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `問い${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer the question asked in your first sentence, then support it: a reason (${de("weil …")}) and an example from your research.</li>
        <li>Plan for the comparison. Question 3 asks for one outright: ${de("In meiner Gemeinde dagegen …")} (In my community, on the other hand).</li>
        <li>The interlocutor says ${de('du')}; answer in kind. Fill the 40 seconds: a strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${de("… Entschuldigung, ich meine …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "溝をまたぐ質問",
  },
  {
    kicker: "試験 · 多肢選択", title: "多肢選択のしくみ", sub: "十一組、各5問",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in German.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that goes beyond the source: ${de("Welche Frage wäre passend für …?")} (which question would suit the author) or which title would suit a report on the same topic.</p>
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
  land: { text: "紙の立体地図で見る中央ヨーロッパ。ドイツ語は、北海とバルト海からアルプスまで、大陸の中央部一帯で話されています。", facts: () => [["公用語である国・地域", `${M.COUNTRIES}か国と、南チロル(イタリア)`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.de}).`, facts: () => [["ドイツ領", r.note]] }])),
  ...Object.fromEntries(M.PINS.map((p, i) => [`p${i}`, { text: `${p.name} (${p.de}).`, facts: () => [["ドイツ領", p.note]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.de}）：${p.def}。`, facts: () => [['here', p.eg]] }])),
  article: { text: "Atlas のために書かれた記事。主旨は1文目ではなく2文目で、残りはそれを示す細部です。", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "主旨とその細部" : p.main > 0.5 && p.back < 0.5 ? "主旨" : "まだなし"]]; } },
  flyer: { text: "Atlas のために書かれたチラシ: 宣伝資料。目的の行が誘い、小さな行が、問題が問う細部を担っています。", facts: () => [['limit', `1人あたり${M.FLYER.items}点`], ['entry', "Eintritt frei(無料)"]] },
  chart: { text: `${M.SURVEY.n}家族への調査(仮のもの):週末に何をするか。複数回答可のため、棒の合計は100%を超えます。`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "報告が取り上げる行:クラブ。活動している家族は5家族に1家族未満です。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "音声資料:レポーターと住民の会話。Atlas のために書かれ、オーストリアのドイツ語で読まれています。", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "タイルで表した1つの文。名詞(青)が性と数を決め、冠詞と形容詞がそれに従い、動詞は数に従います。突起は、性(赤が女性、青が中性)、次に数(赤が複数)を示します。", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')], ['gender', M.GENDER[M.FORMS[t.k].g]]]; } },
  casesent: { text: "4つの格がすべて入った1つの文。ここの名詞はすべて男性なので、どれがどの役割かは冠詞だけが示します。", facts: s => { const r = M.ROLES[M.turn(s, 'cases', M.ROLES.length).k]; return [[M.CASE_EN[r.c], `${M.SENTENCE.words[r.art]} ${M.SENTENCE.words[r.noun]}`], ['job', r.role]]; } },
  artboard: { text: "すべての格と性の定冠詞。表として覚えましょう。変化がもっとも大きいのは男性の列です。", facts: s => { const r = M.ROLES[M.turn(s, 'cases', M.ROLES.length).k]; return [['lit', `${M.CASES[r.c]}, ${M.GENDERS[r.g]}: ${M.ART[r.c][r.g]}`]]; } },
  v2: { text: "動詞第2位:先頭に1つの要素、次に活用した動詞、そして残り。ほかのものが先頭に来ると、主語は動詞の後ろに移ります。", facts: s => { const k = M.turn(s, 'v2', M.V2.orders.length).k; return [['now', V2(M.V2.orders[k])], ['first', M.V2.first[k]]]; } },
  family: { text: "三世代の家族: うしろに祖父母、次にその子どもたち、次に孫たち。", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "「ich」から1人の親族への関係を、話し手が呼ぶとおりの名前で示します。", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.de, t.en]]; } },
  gsentence: { text: "gefallen を使った意見。好きなものが主語で、動詞はそれに一致し(gefällt、gefallen)、好きな人は3格(mir)になります。", facts: s => { const p = M.gefallenU(M.U(s, 'gefallen')); return [['now', M.GEFALLEN[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "言い換え：ことばがあるはずの場所に説明を置いて、文が続く。", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `話し手が知らない言葉(「${M.GAP.missing}」)。英語に切り替えると要点を失い、説明すれば保てます。`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: "対話の相手（録音）とあなた。各質問は2回聞き、40秒で答える。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "事前には見られない4つの質問。少なくとも1つは文化の比較を促す。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "1組の資料: 読解の部では文章(記事、グラフ、文学作品、広告)、リスニングの部では録音です。", facts: () => [["試験の組", `${M.EXAM.sets}`]] },
  five: { text: "1セット5問、すべてドイツ語で、資料の順に並びます。", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
