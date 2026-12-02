// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German is set inside lang="de" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Goethe's (public domain; source in model.js); every other German
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const one = (t, label = "聞く", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="de">${lines.join('<br>')}<cite>${M.POEM.who}、${M.POEM.title}（${M.POEM.written}に書かれた）</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "第2章", title: "言語と文化", sub: "言語は、それを話す人々をどう運ぶか",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${de("Wie beeinflussen sich Sprache und Kultur gegenseitig?")}</p>
      <p>Start with one word: <i>hello</i>. German says it differently in each region, and the greeting tells you where you are. The figure lights them in turn:</p>
      <ul>${[...M.REGIONS, ...M.PINS].map(r => `<li><b>${r.name}</b> (${de(r.de)}): ${de(r.hi)}</li>`).join('')}</ul>
      <p>German is an official language in Germany, Austria, Switzerland (one of its four national languages, with French, Italian and Romansh), Liechtenstein (its only one) and Luxembourg (beside French and Luxembourgish). It is also one of Belgium’s three official languages, spoken in the east around Eupen, and is co-official in South Tyrol, in Italy. ${de("Moien")} is Luxembourgish, the everyday language there; German is a language of school, the press and the law.</p>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic expressions, write German’s conventions correctly, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map, 0, 2], az: 0, el: 64, dist: 92 }, lit: 'r3', look: {}, scene: 'map',
    fig: "ドイツ語での「こんにちは」",
  },
  {
    kicker: '2.1 · du ihr and Sie', title: "距離としての言葉づかい", sub: "同じ質問を、4人の聞き手に",
    body: `
      <p class="lede">レジスターとは、相手にどれくらいあらたまるかということで、ドイツ語はそれを代名詞と動詞に組み込んでいます。図は、それを距離として描きます。</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="de">${x.form}</td><td lang="de">${x.de}</td></tr>`).join('')}</table>
      <table class="data"><tr><th></th><th>使う相手</th><th lang="de">sein</th><th lang="de">haben</th><th lang="de">kommen</th></tr>${M.YOU.map(y => `<tr><td lang="de">${y.form}</td><td>${y.use}</td><td lang="de">${y.sein}</td><td lang="de">${y.haben}</td><td lang="de">${y.kommen}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Sie")}は${de('sie')}（彼ら）と同じ動詞をとり、つねに大文字で書きます：${de("Kommen Sie?")} 1人にも大勢にも使います。</li>
        <li>${de('du')}を使うことは${de('duzen')}、${de("Sie")}を使うことは${de('siezen')}。切り替えは、提案されるもので、自分からはしません。年上か、立場が上の人が言います：${de("Wollen wir uns duzen?")}</li>
        <li>学生は先生に${de("Sie")}を使い、${de("Herr")}や${de("Frau")}と姓をつけます：${de("Frau Becker, haben Sie kurz Zeit?")}</li>
      </ul>
      <p>レジスターは、読むときの証拠にもなります。読み手に${de('du')}と呼びかける文章は、若者や同年代に向けたもの。${de("Sie")}（${de("Sehr geehrte Kundin, sehr geehrter Kunde, wir informieren Sie…")}）を使う文章はあらたまっていて、たいていは会社や組織のものです。想定される読み手（${de("An wen richtet sich der Text?")}）についての設問は、<i>あなた</i>の形で答えが決まることがよくあります。</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "隔たりが言葉づかいである",
  },
  {
    kicker: '2.2 · regional vocabulary', title: "1つのものに、3つの言葉", sub: "ドイツ、オーストリア、スイスのドイツ語",
    body: `
      <p class="lede">ドイツ語には、標準が1つではありません。オーストリア・ドイツ語とスイス標準ドイツ語は、それぞれ固有の語をもつ、正しい書き言葉のドイツ語で、試験の資料は3つの国すべてから出ます。</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th lang="de">${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="de">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>図では、ドイツの語（青）とちがう語が赤く光ります。ウィーンでは、トマトはよく${de("der Paradeiser")}と言い、スイスでは、やわらかい白い丸パンは${de("das Weggli")}です。ドイツ語圏スイスでは、日常ではスイス・ドイツ語の方言（${de("Schweizerdeutsch")}）を話し、書くときは標準ドイツ語を使い、スイスのニュースで聞くのも標準ドイツ語です。</p>
      <p>同じ注文を、ウィーンとチューリッヒで（Atlas のために書き下ろし）：</p>
      ${M.VOICES.map(v => one(v.de, `Listen: ${v.where}`, v.lang)).join(' ')}
      <p>地域の語は、間違いではありません。CEDは「目標言語のさまざまな話し手」を理解することを求めています。自分で書くときは、1つの変種を選び、その中にとどまりましょう。</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "1行ずつ",
  },
  {
    kicker: '2.3 · the intended audience', title: "だれに向けたものか", sub: "記事と図表",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="de">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="de">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): someone starting an apprenticeship (${de("die Lehre")}; an apprentice is ${de("ein Azubi")}, short for ${de("Auszubildende")}), addressed as ${de('du')}, and given advice (${de("Unser Tipp…")}). Clues to an audience: the form of address, what the text assumes you know, and what it asks you to do.</p>
      <p>The chart puts numbers on the article’s rule. Almost all (${M.CHART.rows[0][1]}%) say ${de('du')} to colleagues their own age, but only ${M.CHART.rows[2][1]}% to the boss: the ${de("Du")} has to be offered.</p>`,
    cam: { target: [ST.article + 4.9, 2.2, 0], az: -6, el: 12, dist: 84 }, lit: 'article', look: {}, scene: 'article',
    fig: "読み手の名を挙げる行",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "二つの視点", sub: "音声の報告",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: "レポートを聞く", kind: 'report' })}
      <p>A radio report written for Atlas: English words in German, ${de("Meeting")} or ${de("Besprechung")}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${de(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${de("Ich sehe das ganz gelassen")} and ${de("Das Deutsche lebt")}; the journalist says ${de("Ich sehe das kritischer")} and ${de("Oft ist das einfach Bequemlichkeit")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${de("Hauptsache, alle verstehen einander")}).</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${de("optimistisch, besorgt, kritisch, begeistert, gleichgültig, nostalgisch, ironisch, sachlich, gelassen")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: "二つの見方、一つの結び目",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "詩の口調", sub: "Goethe, Ein gleiches",
    body: `
      <p class="lede">「文学作品」は読解の課題の一種です。詩、物語、場面が出ます。トーンの設問は、語り手が何を感じているかを問い、その証拠は、言葉と同じくらい形にもあります。</p>
      ${verse(M.POEM.lines)}
      ${one(M.POEM.lines.join(' '), "詩を聞く")}
      <p>ゲーテ（1749–1832）は${M.POEM.written}に、テューリンゲンのイルメナウ近くの丘キッケルハーンの木の小屋の壁に、この8行を書きました。全集には、最初の${de("Wandrers Nachtlied")}のあとに、${de("Ein gleiches")}（<i>同じ作者のもう1つ</i>）という題で収められ、この名前でも知られています。すべての頂に安らぎがあり、梢にはほとんど息吹も感じられず、小鳥たちは森で黙っています（図では青）。そして詩は読み手に向きを変えます：${de("Warte nur, balde / Ruhest du auch")}、待ちなさい、まもなくあなたも休むのです（赤）。</p>
      <p>トーンは穏やかで静かですが、その下にはもっと何かがあります。来る安らぎは、眠りかもしれず、死かもしれません。世界が静まるにつれて行は短くなり、最後の語${de('auch')}は、読み手をその静けさの中に包みこみます。古い綴りは、この詩そのものの綴りです：${de("Ueber")}は${de("Über")}、${de('spürest')}と${de('ruhest')}は${de('spürst')}と${de('ruhst')}、${de('balde')}は${de('bald')}。</p>`,
    cam: { target: [ST.poem, 3, 0], az: -6, el: 8, dist: 28 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "世界が静まり、そして転換",
  },
  {
    kicker: '2.6 · the Perfekt', title: "過去について話す", sub: "文の枠",
    body: `
      <p class="lede">話し言葉のドイツ語の日常の過去形は${de("Perfekt")}です。助動詞${de('haben')}または${de('sein')}と、過去分詞でできています。大事なのは、それらが置かれる位置です。</p>
      <table class="data">${M.KLAMMER.map(k => `<tr><td lang="de">${k.now.map(i => k.words[i]).join(' ')}.</td><td lang="de">${k.perf.map(i => k.words[i]).join(' ')}.</td><td>${k.en}</td></tr>`).join('')}</table>
      <p>図では、現在形の動詞がたたまれ、助動詞がその場所、文の2番目に入り、過去分詞が最後に行きます（どちらも赤）。両者はほかのすべてを囲むかっこのように閉じます。ドイツ語の文法では、これを${de("Satzklammer")}、文の枠と呼びます。付け加えるもの（いつ、どこで、誰と）は、その内側に入ります：${de("Wir sind am Sonntag mit den Großeltern nach Wien gefahren.")}</p>
      <ul>
        <li>規則動詞：${de('ge-')}＋語幹＋${de('-t')}：${de("kaufen → gekauft, machen → gemacht")}。</li>
        <li>不規則動詞は${de('-en')}で終わり、しばしば母音が変わります：${de("fahren → gefahren, gehen → gegangen, trinken → getrunken")}。</li>
        <li>${de('-ieren')}で終わる動詞や、アクセントのない接頭辞をもつ動詞には、${de('ge-')}がつきません：${de("telefoniert, besucht, verstanden")}。分離接頭辞は、その前に置かれます：${de("aufmachen → aufgemacht")}。</li>
      </ul>
      <p>英語は動詞をひとまとめにします（<i>we have bought</i>）が、ドイツ語は、最後の語まで文を開けたままにします。聞くときは、過去分詞を待ちましょう。何が起きたかを教えてくれます。</p>`,
    cam: { target: [ST.klammer, 0.6, 0.4], az: 0, el: 46, dist: 44 }, lit: 'k0', look: {}, scene: 'klammer',
    fig: "枠が閉じる",
  },
  {
    kicker: '2.7 · haben or sein', title: "haben か sein か", sub: "どちらの助動詞か",
    body: `
      <p class="lede">ほとんどの動詞は、${de("Perfekt")}を${de('haben')}で作ります。少数のグループ、つまり場所から場所へ動く動詞と、状態が変わる動詞は、${de('sein')}をとります。</p>
      <table class="data"><tr><th></th><th lang="de">haben</th><th lang="de">sein</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="de">${p}</td><td lang="de">${M.HABEN[i]}</td><td lang="de">${M.SEIN[i]}</td></tr>`).join('')}</table>
      <table class="data"><tr><td lang="de">haben</td><td lang="de">${M.PARTS.haben.join(', ')}</td></tr><tr><td lang="de">sein</td><td lang="de">${M.PARTS.sein.join(', ')}</td></tr></table>
      <ul>
        <li><b>${de('sein')}</b>：場所の変化（${de("Ich bin nach Graz gefahren")}）や状態の変化（${de("Er ist eingeschlafen")}、${de("Das Kind ist gewachsen")}）、そして${de('sein')}と${de('bleiben')}そのもの：${de("Wir sind zu Hause geblieben")}。</li>
        <li><b>${de('haben')}</b>：それ以外のすべて、直接目的語をとる動詞も含みます：${de("Ich habe das Auto gefahren")}（私は車を運転した）は、車が目的語なので${de('haben')}をとります。</li>
      </ul>
      <p>南ドイツ、オーストリア、スイスでは、位置を表す少数の動詞が${de('sein')}をとります：${de("Ich bin gesessen")}。北では${de("Ich habe gesessen")}と言います。どちらも、その地域では標準です。</p>`,
    cam: { target: [ST.aux, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'auxboard', look: {}, scene: 'aux',
    fig: "haben と sein を、人称ごとに",
  },
  {
    kicker: '2.8 · narrating the past', title: "書き言葉と話し言葉の過去", sub: "紙の上では Präteritum、話し言葉では Perfekt",
    body: `
      <p class="lede">ドイツ語には、もう1つの過去形、${de("Präteritum")}（${de("kaufte, fuhr, kam")}）があります。スペイン語の2つの過去とはちがって、意味は変わらず、変わるのはレジスターです。</p>
      <p>図は、1つの夜を2回語ります（Atlas のために書き下ろし）。まず書かれた物語として、${de("Präteritum")}（青）で：</p>
      ${passage(M.STORY.map(x => x.prat))}
      <p>次に、友達に話すように、${de("Perfekt")}（赤）で：</p>
      ${passage(M.STORY.map(x => x.perf))}
      ${one(M.STORY.map(x => x.perf).join(' '), "聞いてみよう：話し言葉の版", 'de-AT')}
      <ul>
        <li><b>書き言葉の語り</b>（小説、ニュース報道、試験の文学作品）：ほとんど${de("Präteritum")}。</li>
        <li><b>話し言葉</b>：ほとんど${de("Perfekt")}、とくに南部、オーストリア、スイスで。上の話し言葉の版は、オーストリアの声で読まれます。</li>
        <li>少数の動詞は、話し言葉でも${de("Präteritum")}のままです：${de("war, hatte")}と話法の助動詞（${de("konnte, musste, wollte")}）。だから、話し言葉の物語でも${de('stand')}と言います。</li>
      </ul>
      <p>試験では、読むときは${de("Präteritum")}を見分け、話すときは${de("Perfekt")}を使いましょう。小論文では、どちらも正しいですが、1つにそろえます。</p>`,
    cam: { target: [ST.line, 1.2, 0.4], az: -6, el: 14, dist: 30 }, lit: 'events', look: {}, scene: 'line',
    fig: "1つの夜を、2回語る",
  },
  {
    kicker: '2.9 · idiomatic expressions', title: "イディオム", sub: "言葉以上の意味を持つ表現",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="de">${d.de.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${de("Ich verstehe nur Bahnhof")}: I understand only train station?), look for the figurative one.</p>
      <p>Use idioms you are sure of, in the register they belong to. ${de("Schwein haben")} is fine in a conversation and out of place in an argumentative essay, where ${de("ohne Zweifel")} or ${de("es ist hervorzuheben, dass")} fit better.</p>
      ${one("Morgen habe ich meine Prüfung. Drück mir die Daumen!", "聞いてみよう：使われている慣用句")}`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "イディオムを1つずつ",
  },
  {
    kicker: '2.10 · written conventions', title: "正しく書く", sub: "大文字の名詞、ß、そして dass の前のコンマ",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${de(M.MARKS.wrong.join(' '))} → ${de(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${de(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>Every noun takes a capital</b>, and so does anything used as a noun: ${de("das Lesen, etwas Neues")}. Adjectives of nationality don’t: ${de("die deutsche Sprache")}.</li>
        <li><b>ß or ss</b>: since the 1996 reform, ß after a long vowel or a diphthong (${de("die Straße, groß, weiß")}), ss after a short vowel (${de("dass, der Fluss, ich muss")}). Switzerland and Liechtenstein write ss everywhere: ${de("die Strasse")}.</li>
        <li><b>A comma before every subordinate clause</b>: ${de("Ich glaube, dass…; Ich bleibe zu Hause, weil…")}.</li>
        <li><b>Quotation marks</b> open low and close high: ${de('„Hallo“')}. Swiss texts use ${de('«Hallo»')}.</li>
        <li><b>Umlauts</b> change the word: ${de('schon')} (already) and ${de('schön')} (beautiful), ${de('zahlen')} (to pay) and ${de('zählen')} (to count).</li>
      </ul>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 52 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "1つの記号ずつ",
  },
  {
    kicker: '2.11 · integrating sources', title: "資料を織り込む", sub: "それぞれの資料を主張に結びつける",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay requires all three of its sources for full marks in source use.</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td lang="de">${x.name} (${x.kind})</td><td lang="de">${x.claim}</td><td lang="de">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: by number, title or speaker (${de("laut Quelle 1, wie die Grafik zeigt")}).</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${de("Das zeigt, dass…")}, ${de('Deshalb…')}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${de("Zwar behauptet Quelle 2, dass…, aber…")}).</li>
      </ul>
      <p>Mind the word order after ${de('dass')}: the verb goes last (${de("Aus der Grafik geht hervor, dass junge Leute mehr Anglizismen benutzen")}). The source-use row (2 points) needs all three sources used with ‘minor or no misinterpretation’; two sources earn 1.</p>`,
    cam: { target: [ST.sources + 3.6, 1.6, 0], az: -4, el: 14, dist: 84 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "主張に結びついた資料",
  },
  {
    kicker: '2.12 · comparing celebrations', title: "文化の比較", sub: "習慣と祝祭",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&amp;A asks for a comparison in at least one answer.</p>
      <p>The figure ties two Christmases together row by row:</p>
      <table class="data"><tr><th></th><th lang="de">${M.COMPARE.left}</th><th lang="de">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="de">${r.l}</td><td lang="de">${r.r}</td></tr>`).join('')}</table>
      <p>Who brings the presents depends on the region: ${de("das Christkind")} in the south and west of Germany, in Austria and in much of Switzerland, ${de("der Weihnachtsmann")} in the north and east. On the evening of 5 December children put a boot outside the door, and by morning ${de("der Nikolaus")} has filled it.</p>
      <p>A comparison earns credit when it goes past the list to a perspective. A comparison sentence: ${de("In Deutschland packt man die Geschenke schon am Heiligabend aus, während Kinder in den USA bis zum Morgen des 25. Dezember warten; in beiden Ländern ist der Abend davor aber der spannendste.")}</p>
      <p>Useful structures: ${de("während, im Gegensatz zu, genauso wie, anders als, sowohl … als auch, mehr … als")}.</p>`,
    cam: { target: [ST.compare - 1, 2, 0], az: -4, el: 14, dist: 96 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "2つのクリスマスを、1行ずつ結ぶ",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "中央ヨーロッパ。ドイツ語は、ドイツ、オーストリア、スイス、リヒテンシュタイン、ルクセンブルク、そしてベルギーと南チロルで公用語です。", facts: () => [["光った地域", `${M.REGIONS.length}、そして${M.PINS.length}のピン`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.de}).`, facts: () => [['hello', r.hi]] }])),
  ...Object.fromEntries(M.PINS.map((r, i) => [`p${i}`, { text: `${r.name}（${r.de}）：この地図のタイルには小さすぎるので、首都にピンで留めています。`, facts: () => [['hello', r.hi]] }])),
  pair: { text: "話し手と聞き手。2人の距離が文体で、聞き手が誰かで決まります。", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  wordboard: { text: "1つのものを、3つの国の語で：ドイツ、オーストリア、スイス。赤：ドイツの語とちがう語。", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  article: { text: "Atlas のために書かれた、見習いを始める若者向けの記事：1行目が、読み手を示しています。", facts: () => [['audience', "新しい見習い、du で呼びかけられる"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Atlas のために書いた音声レポートの2つの見方と、それらが共有する1つの点(赤い結び目)。", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["2人は一致している", M.AGREE]] },
  poem: { text: `${M.POEM.who}、${M.POEM.title}。青：静まった世界、赤：読み手への転換。`, facts: () => [['tone', "穏やかで静か、死をほのめかす"], ['written', `${M.POEM.written}`]] },
  ...Object.fromEntries(M.KLAMMER.map((k, i) => [`k${i}`, { text: `${k.words[k.aux] === 'haben' ? 'haben' : 'sein'}を使う Perfekt：助動詞は2番目、過去分詞は最後、残りは枠の内側。`, facts: () => [['present', `${k.now.map(j => k.words[j]).join(' ')}.`], ["Perfekt", `${k.perf.map(j => k.words[j]).join(' ')}.`]] }])),
  auxboard: { text: "現在形の haben と sein：Perfekt の2つの助動詞。", facts: s => { const k = M.turn(s, 'aux', 6).k; return [[M.PERSONS[k], `${M.HABEN[k]} · ${M.SEIN[k]}`]]; } },
  timeline: { text: "年表上の1つの夜、到着からドアのノックまで。", facts: () => [['events', `${M.STORY.length}`]] },
  events: { text: "出来事を、書き言葉の Präteritum（青）、そして話し言葉の Perfekt（赤）で示す。", facts: () => M.STORY.map(x => [x.v[0], x.v[1]]) },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.de.join(' ')}: 直訳すると、「${d.lit}」。`, facts: () => [['means', d.means]] }])),
  sentence: { text: "急いで打たれた文を、1つの決まりずつ直す。", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  srcs: { text: "3つの資料。それぞれが、支える主張に結びつき、出典が示されています。", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `文化の比較: ${M.COMPARE.left}と${M.COMPARE.right}。`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
