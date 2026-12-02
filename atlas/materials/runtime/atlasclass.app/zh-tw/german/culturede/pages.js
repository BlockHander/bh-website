// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German is set inside lang="de" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Goethe's (public domain; source in model.js); every other German
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const one = (t, label = "聽", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="de">${lines.join('<br>')}<cite>${M.POEM.who}，${M.POEM.title}（寫於 ${M.POEM.written}）</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "第2章", title: "語言與文化", sub: "一種語言如何承載說它的人",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${de("Wie beeinflussen sich Sprache und Kultur gegenseitig?")}</p>
      <p>Start with one word: <i>hello</i>. German says it differently in each region, and the greeting tells you where you are. The figure lights them in turn:</p>
      <ul>${[...M.REGIONS, ...M.PINS].map(r => `<li><b>${r.name}</b> (${de(r.de)}): ${de(r.hi)}</li>`).join('')}</ul>
      <p>German is an official language in Germany, Austria, Switzerland (one of its four national languages, with French, Italian and Romansh), Liechtenstein (its only one) and Luxembourg (beside French and Luxembourgish). It is also one of Belgium’s three official languages, spoken in the east around Eupen, and is co-official in South Tyrol, in Italy. ${de("Moien")} is Luxembourgish, the everyday language there; German is a language of school, the press and the law.</p>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic expressions, write German’s conventions correctly, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map, 0, 2], az: 0, el: 64, dist: 92 }, lit: 'r3', look: {}, scene: 'map',
    fig: "德語怎麼說你好",
  },
  {
    kicker: '2.1 · du ihr and Sie', title: "語域即距離", sub: "對四位聽者問同一個問題",
    body: `
      <p class="lede">語域是你對某人有多正式，而德語把它建在代名詞和動詞裡。圖把它畫成距離。</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="de">${x.form}</td><td lang="de">${x.de}</td></tr>`).join('')}</table>
      <table class="data"><tr><th></th><th>用於</th><th lang="de">sein</th><th lang="de">haben</th><th lang="de">kommen</th></tr>${M.YOU.map(y => `<tr><td lang="de">${y.form}</td><td>${y.use}</td><td lang="de">${y.sein}</td><td lang="de">${y.haben}</td><td lang="de">${y.kommen}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Sie")} 與 ${de('sie')}（他們）用同樣的動詞，而且永遠大寫：${de("Kommen Sie?")} 它可以用於一個人或許多人。</li>
        <li>用 ${de('du')} 是 ${de('duzen')}；用 ${de("Sie")} 是 ${de('siezen')}。這個轉換是被提議的，而不是自己決定的：年紀較大或職位較高的人會說 ${de("Wollen wir uns duzen?")}</li>
        <li>學生對老師說 ${de("Sie")}，加上 ${de("Herr")} 或 ${de("Frau")} 和姓氏：${de("Frau Becker, haben Sie kurz Zeit?")}</li>
      </ul>
      <p>讀文章時，語域也是證據。對讀者說 ${de('du')} 的文本，是針對年輕人或同儕；說 ${de("Sie")}（${de("Sehr geehrte Kundin, sehr geehrter Kunde, wir informieren Sie…")}）的文本則是正式的，通常來自企業或機構。關於預期讀者的題目（${de("An wen richtet sich der Text?")}）常常可以從<i>你</i>的形式找到答案。</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "差距就是語域",
  },
  {
    kicker: '2.2 · regional vocabulary', title: "一樣東西，三個說法", sub: "德國、奧地利和瑞士的德語",
    body: `
      <p class="lede">德語不只一種標準。奧地利德語和瑞士標準德語都是正確的書面德語，有自己的字，而考試的資料來源來自這三個國家。</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th lang="de">${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="de">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>圖中，一個字和德國的用法（藍色）不同時，就亮起紅色。在維也納，番茄常說 ${de("der Paradeiser")}；在瑞士，一個柔軟的白色小麵包叫 ${de("das Weggli")}。在說德語的瑞士，人們日常生活說瑞士德語方言（${de("Schweizerdeutsch")}），書寫則用標準德語，你在瑞士新聞中聽到的也是標準德語。</p>
      <p>同一份點餐，在維也納和蘇黎世（為 Atlas 撰寫）：</p>
      ${M.VOICES.map(v => one(v.de, `Listen: ${v.where}`, v.lang)).join(' ')}
      <p>地區用語不是錯誤：CED 要你理解「各式各樣的目標語使用者」。在你自己的寫作中，選一種變體並維持一致。</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "一列一列來",
  },
  {
    kicker: '2.3 · the intended audience', title: "這是寫給誰的？", sub: "一篇文章與一張圖表",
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
    fig: "點出讀者的那一行",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "兩種觀點", sub: "一則音訊報導",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: "聽這則報導", kind: 'report' })}
      <p>A radio report written for Atlas: English words in German, ${de("Meeting")} or ${de("Besprechung")}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${de(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${de("Ich sehe das ganz gelassen")} and ${de("Das Deutsche lebt")}; the journalist says ${de("Ich sehe das kritischer")} and ${de("Oft ist das einfach Bequemlichkeit")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${de("Hauptsache, alle verstehen einander")}).</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${de("optimistisch, besorgt, kritisch, begeistert, gleichgültig, nostalgisch, ironisch, sachlich, gelassen")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: "兩種看法，一條連線",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "一首詩中的語氣", sub: "Goethe, Ein gleiches",
    body: `
      <p class="lede">文學文本是一種閱讀題型：一首詩、一個故事、一個場景。語氣題會問聲音的感受，而證據在形式裡，也在字詞裡。</p>
      ${verse(M.POEM.lines)}
      ${one(M.POEM.lines.join(' '), "聽這首詩")}
      <p>歌德（1749–1832）${M.POEM.written} 年把這八行寫在圖林根伊爾梅瑙附近基克爾哈恩山上一間木屋的牆上；它們以 ${de("Ein gleiches")}（<i>又一首同樣的</i>）為題，出現在他的全集中，排在他第一首 ${de("Wandrers Nachtlied")} 之後，也以這個名字為人所知。所有山巔上是寧靜；樹梢間幾乎感覺不到一絲氣息；小鳥在林中沉默（圖中為藍色）。然後詩轉向讀者：${de("Warte nur, balde / Ruhest du auch")}，等著吧，很快你也將安息（紅色）。</p>
      <p>語氣平靜安詳，底下還藏著別的：即將到來的安息，可能是睡眠，也可能是死亡。隨著世界歸於寂靜，詩行變短，而最後一個字 ${de('auch')} 把讀者收進那片寂靜。古老的拼法是這首詩自己的：${de("Ueber")} 代替 ${de("Über")}，${de('spürest')} 和 ${de('ruhest')} 代替 ${de('spürst')} 和 ${de('ruhst')}，${de('balde')} 代替 ${de('bald')}。</p>`,
    cam: { target: [ST.poem, 3, 0], az: -6, el: 8, dist: 28 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "世界歸於寂靜，然後轉向",
  },
  {
    kicker: '2.6 · the Perfekt', title: "談論過去", sub: "句框",
    body: `
      <p class="lede">德語口語的日常過去式是 ${de("Perfekt")}：一個助動詞，${de('haben')} 或 ${de('sein')}，加上一個過去分詞。它們放在哪裡才是重點。</p>
      <table class="data">${M.KLAMMER.map(k => `<tr><td lang="de">${k.now.map(i => k.words[i]).join(' ')}.</td><td lang="de">${k.perf.map(i => k.words[i]).join(' ')}.</td><td>${k.en}</td></tr>`).join('')}</table>
      <p>圖中，現在式動詞摺疊起來；助動詞取代它的位置，在句子的第二位，而過去分詞則到了最末尾（都是紅色）。它們像括號一樣把其他一切包起來：德語文法稱它為 ${de("Satzklammer")}，也就是句框。你加入的任何內容（何時、何地、和誰）都放在句框裡面：${de("Wir sind am Sonntag mit den Großeltern nach Wien gefahren.")}</p>
      <ul>
        <li>規則動詞：${de('ge-')} + 詞幹 + ${de('-t')}：${de("kaufen → gekauft, machen → gemacht")}。</li>
        <li>不規則動詞以 ${de('-en')} 結尾，常有母音變化：${de("fahren → gefahren, gehen → gegangen, trinken → getrunken")}。</li>
        <li>以 ${de('-ieren')} 結尾或帶不重讀字首的動詞沒有 ${de('ge-')}：${de("telefoniert, besucht, verstanden")}。可分離字首放在它前面：${de("aufmachen → aufgemacht")}。</li>
      </ul>
      <p>英語把整個動詞放在一起（<i>we have bought</i>）；德語則讓句子一直開著，直到最後一個字。聽的時候，等著過去分詞：它告訴你發生了什麼事。</p>`,
    cam: { target: [ST.klammer, 0.6, 0.4], az: 0, el: 46, dist: 44 }, lit: 'k0', look: {}, scene: 'klammer',
    fig: "句框闔上",
  },
  {
    kicker: '2.7 · haben or sein', title: "Haben 或 sein", sub: "用哪個助動詞",
    body: `
      <p class="lede">多數動詞用 ${de('haben')} 構成 ${de("Perfekt")}。一小群動詞，也就是從一個地方移到另一個地方和改變狀態的動詞，用 ${de('sein')}。</p>
      <table class="data"><tr><th></th><th lang="de">haben</th><th lang="de">sein</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="de">${p}</td><td lang="de">${M.HABEN[i]}</td><td lang="de">${M.SEIN[i]}</td></tr>`).join('')}</table>
      <table class="data"><tr><td lang="de">haben</td><td lang="de">${M.PARTS.haben.join(', ')}</td></tr><tr><td lang="de">sein</td><td lang="de">${M.PARTS.sein.join(', ')}</td></tr></table>
      <ul>
        <li><b>${de('sein')}</b>：位置的改變（${de("Ich bin nach Graz gefahren")}）或狀態的改變（${de("Er ist eingeschlafen")}、${de("Das Kind ist gewachsen")}），以及 ${de('sein')} 和 ${de('bleiben')} 本身：${de("Wir sind zu Hause geblieben")}。</li>
        <li><b>${de('haben')}</b>：其他所有動詞，包括任何帶直接受詞的動詞：${de("Ich habe das Auto gefahren")}（我開了車）用 ${de('haben')}，因為車是受詞。</li>
      </ul>
      <p>在德國南部、奧地利和瑞士，一些表示位置的動詞用 ${de('sein')}：${de("Ich bin gesessen")}，而北部說 ${de("Ich habe gesessen")}。兩者在各自的地區都是標準用法。</p>`,
    cam: { target: [ST.aux, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'auxboard', look: {}, scene: 'aux',
    fig: "haben 和 sein，一個人稱一個人稱來看",
  },
  {
    kicker: '2.8 · narrating the past', title: "書面與口語的過去式", sub: "書面用 Präteritum，口語用 Perfekt",
    body: `
      <p class="lede">德語還有第二種過去式，也就是 ${de("Präteritum")}（${de("kaufte, fuhr, kam")}）。兩者的意思沒有差別，不像西班牙語的兩種過去式；它們的差別在語域。</p>
      <p>圖把一個夜晚講了兩次（為 Atlas 撰寫）。第一次是書面故事，用 ${de("Präteritum")}（藍色）：</p>
      ${passage(M.STORY.map(x => x.prat))}
      <p>然後是你對朋友講的方式，用 ${de("Perfekt")}（紅色）：</p>
      ${passage(M.STORY.map(x => x.perf))}
      ${one(M.STORY.map(x => x.perf).join(' '), "聆聽：口語版本", 'de-AT')}
      <ul>
        <li><b>書面敘述</b>（小說、新聞報導、考試中的文學文本）：多半用 ${de("Präteritum")}。</li>
        <li><b>口語</b>：多半用 ${de("Perfekt")}，尤其在南部、奧地利和瑞士；上面的口語版本是以奧地利的聲音錄製的。</li>
        <li>有幾個動詞即使在口語中也留在 ${de("Präteritum")}：${de("war, hatte")} 和情態動詞（${de("konnte, musste, wollte")}）。這就是為什麼口語故事裡仍然說 ${de('stand')}。</li>
      </ul>
      <p>考試時：讀的時候要認得 ${de("Präteritum")}，說的時候要用 ${de("Perfekt")}。寫文章時兩者都正確；擇一並維持一致。</p>`,
    cam: { target: [ST.line, 1.2, 0.4], az: -6, el: 14, dist: 30 }, lit: 'events', look: {}, scene: 'line',
    fig: "一個夜晚，講兩次",
  },
  {
    kicker: '2.9 · idiomatic expressions', title: "慣用語", sub: "意思比字面更多的表達",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="de">${d.de.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${de("Ich verstehe nur Bahnhof")}: I understand only train station?), look for the figurative one.</p>
      <p>Use idioms you are sure of, in the register they belong to. ${de("Schwein haben")} is fine in a conversation and out of place in an argumentative essay, where ${de("ohne Zweifel")} or ${de("es ist hervorzuheben, dass")} fit better.</p>
      ${one("Morgen habe ich meine Prüfung. Drück mir die Daumen!", "聆聽：慣用語的實際用法")}`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "五個慣用語，逐一看",
  },
  {
    kicker: '2.10 · written conventions', title: "把它寫對", sub: "名詞大寫、ß，以及 dass 前面的逗號",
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
    fig: "一個符號一個符號來",
  },
  {
    kicker: '2.11 · integrating sources', title: "把資料來源織進去", sub: "每個來源都連到一個主張",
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
    fig: "連到主張的來源",
  },
  {
    kicker: '2.12 · comparing celebrations', title: "一次文化比較", sub: "習俗與節慶",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&amp;A asks for a comparison in at least one answer.</p>
      <p>The figure ties two Christmases together row by row:</p>
      <table class="data"><tr><th></th><th lang="de">${M.COMPARE.left}</th><th lang="de">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="de">${r.l}</td><td lang="de">${r.r}</td></tr>`).join('')}</table>
      <p>Who brings the presents depends on the region: ${de("das Christkind")} in the south and west of Germany, in Austria and in much of Switzerland, ${de("der Weihnachtsmann")} in the north and east. On the evening of 5 December children put a boot outside the door, and by morning ${de("der Nikolaus")} has filled it.</p>
      <p>A comparison earns credit when it goes past the list to a perspective. A comparison sentence: ${de("In Deutschland packt man die Geschenke schon am Heiligabend aus, während Kinder in den USA bis zum Morgen des 25. Dezember warten; in beiden Ländern ist der Abend davor aber der spannendste.")}</p>
      <p>Useful structures: ${de("während, im Gegensatz zu, genauso wie, anders als, sowohl … als auch, mehr … als")}.</p>`,
    cam: { target: [ST.compare - 1, 2, 0], az: -4, el: 14, dist: 96 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "兩種聖誕節，逐列相連",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "中歐。德語是德國、奧地利、瑞士、列支敦斯登和盧森堡的官方語言，在比利時和南蒂羅爾也是。", facts: () => [["亮起的地區", `${M.REGIONS.length}，以及 ${M.PINS.length} 個標記`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.de}).`, facts: () => [['hello', r.hi]] }])),
  ...Object.fromEntries(M.PINS.map((r, i) => [`p${i}`, { text: `${r.name}（${r.de}）：對地圖的方塊來說太小，所以標在它的首都。`, facts: () => [['hello', r.hi]] }])),
  pair: { text: "說話者與聆聽者：兩者之間的距離就是語體，由聆聽者是誰決定。", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  wordboard: { text: "一樣東西，三個國家的用字：德國、奧地利和瑞士。紅色：與德國用法不同的字。", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  article: { text: "一篇為 Atlas 撰寫的文章，給要開始學徒訓練的年輕人：它的第一行就點出讀者。", facts: () => [['audience', "新學徒，用 du 稱呼"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "一段為 Atlas 寫的音訊報導中的兩個觀點，以及它們共有的一點（紅色連線）。", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["他們意見一致", M.AGREE]] },
  poem: { text: `${M.POEM.who}，${M.POEM.title}。藍色：歸於寂靜的世界；紅色：轉向讀者。`, facts: () => [['tone', "平靜、安詳，帶著一絲死亡的意味"], ['written', `${M.POEM.written}`]] },
  ...Object.fromEntries(M.KLAMMER.map((k, i) => [`k${i}`, { text: `用 ${k.words[k.aux] === 'haben' ? 'haben' : 'sein'} 的完成式：助動詞在第二位，過去分詞在最後，其餘在句框裡面。`, facts: () => [['present', `${k.now.map(j => k.words[j]).join(' ')}.`], ["Perfekt", `${k.perf.map(j => k.words[j]).join(' ')}.`]] }])),
  auxboard: { text: "haben 和 sein 的現在式：完成式的兩個助動詞。", facts: s => { const k = M.turn(s, 'aux', 6).k; return [[M.PERSONS[k], `${M.HABEN[k]} · ${M.SEIN[k]}`]]; } },
  timeline: { text: "一個夜晚在時間線上，從抵達到敲門。", facts: () => [['events', `${M.STORY.length}`]] },
  events: { text: "事件先以書面的 Präteritum 命名（藍色），再以口語的 Perfekt 命名（紅色）。", facts: () => M.STORY.map(x => [x.v[0], x.v[1]]) },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.de.join(' ')}：逐字翻譯為「${d.lit}」。`, facts: () => [['means', d.means]] }])),
  sentence: { text: "一個匆忙打出來的句子，一次改正一項慣例。", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  srcs: { text: "三個來源，各自連到它所支持的主張，並加以引用。", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `一次文化比較：${M.COMPARE.left}與${M.COMPARE.right}。`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
