// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Rilke's poem, quoted verbatim (source in model.js), all set inside lang="de" so translation leaves it
// alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "聞く") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (stanzas, who) => `<blockquote lang="de">${stanzas.map(s => s.join('<br>')).join('<br><br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed(), S = M.SURVEY.rows;

export const PAGES = [
  {
    kicker: "第3章", title: "芸術と創造性", sub: "共同体が何をつくり、何を語るか",
    body: `
      <p class="lede">第3単元では、芸術が日常の暮らしをどう形づくるか、文化の見方をどう映し、どう問い直すか、そして歴史をどう記録するかを考えます。</p>
      <p>図はドイツ、オーストリア、スイスを光らせ、そこに5つの芸術の場所を留めます。</p>
      <ul>${M.SITES.map(s => `<li>${de(s.name)} (${de(s.where)}): ${s.what}.</li>`).join('')}</ul>
      <p>ウィーン分離派会館の入口の上には、そのモットーがあります：${de(M.MOTTO)}（時代にはその芸術を。芸術にはその自由を。）これは8語の見方（perspective）です。芸術は自分の時代に属するべきで、何であるべきかを誰も決めてはならない、という考えです。</p>
      <p>この単元の文脈は、建築、芸術遺産、美と美学、ファッションとデザイン、文学、そして視覚芸術と舞台芸術です。本質的な問いの1つは、CEDのドイツ語では次のとおりです：${de("Welchen Einfluss haben Kunst und Kreativität auf das tägliche Leben?")}</p>
      <p>この単元は二重に重要です。読解のスキル（データ、傾向、文章の組み立て方）は選択問題の全体を貫き、課題プロジェクトもここを土台にします。試験当日に行うプロジェクト発表は、この章で作ります。</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 64, dist: 66 }, lit: 'bauhaus', look: {}, scene: 'map',
    fig: "芸術の5つの場所",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "産物としての椅子", sub: "バウハウスとその工房、そしてそれが大切な理由",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Design is art you can sit on, and the Bauhaus is its most famous German school.</p>
      <p>The figure builds one example:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${de(p.de)}): ${p.eg}.</li>`).join('')}</ul>
      <p>Walter Gropius founded the Bauhaus in Weimar in ${M.BAUHAUS.founded}; it moved to Dessau in ${M.BAUHAUS.dessau} and was closed in Berlin in ${M.BAUHAUS.closed}, under pressure from the Nazis. In ${M.BAUHAUS.unesco} its buildings in Weimar and Dessau became UNESCO World Heritage. Its students learned in workshops, at first each led by an artist (${de("der Formmeister")}) and a craftsman (${de("der Werkmeister")}).</p>
      <p>This is the move the presentation rubric rewards. ‘The chair is made of steel tubes’ describes a product. ‘Students made it in a workshop, taught by an artist and a craftsman together’ adds a practice. ‘Because the Bauhaus believed art and industry belong together, it designed things a factory could make for everyone’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("Am Bauhaus lernten Künstler und Handwerker zusammen, und ihre Möbel sollten für alle bezahlbar sein.", "聞いてみよう：バウハウスについての1文")}`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "見方（perspective）の上に立つ椅子",
  },
  {
    kicker: '3.2 · data points', title: "データを読む", sub: "図表と、それについて語る報告",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${de(M.SURVEY.place)}:</p>
      <table class="data"><tr><th lang="de">${M.SURVEY.title}</th><th>%</th></tr>${S.map(([k, v]) => `<tr><td lang="de">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas; Austrian voices from Vienna):</p>
      ${say(M.REPORT, "レポートを聞く", 'report', M.REPORT_LANG)}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${de("Wie viel Prozent der Jugendlichen waren im Theater?")} (${S[3][1]}%).</li>
        <li><b>A number in words</b>: the report says ${de("fast vier von fünf")} (almost four in five) for the cinema’s ${S[0][1]}%, and ${de("mehr als jeder dritte")} (more than one in three) for the museum’s ${S[2][1]}%. Expect the audio to round and the choices to paraphrase.</li>
        <li><b>What the numbers don’t say</b>: the chart puts the opera (red) at ${S[M.CHART_KEY][1]}%, and the reporter adds ${de("ausgerechnet in Wien")} (of all places, in Vienna). Only the voice tells you why one listener went: with her grandmother, on a cheap standing ticket (${de("der Stehplatz")}).</li>
      </ul>
      <p>Respondents could name more than one activity, so the bars add to more than 100%: read each as a share of everyone asked. Austrian German is worth hearing early: ${de("Jänner")} for January, ${de('heuer')} for this year, ${de("Servus")} for hello and goodbye.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "レポートが語る棒",
  },
  {
    kicker: '3.3 · patterns and trends', title: "パターンと傾向", sub: "何が変わり、いつ転じるか",
    body: `
      <p class="lede">傾向とは、たくさんのデータの点が合わさって示す方向です。傾向の問題は、どちらへ向かうか、いつ変わったか、どれだけ変わったかを問います。</p>
      <p>図は、ある市立美術館の6年間の来館者数を、千人単位で示します（架空）。</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>転機のある物語として読みます。来館者は${T.years[lo]}年に${T.v[0]}千人から${T.v[lo]}千人に落ち込み（赤）、その後は毎年増え、${T.years[up]}年に${T.years[0]}年の水準を超えました。</p>
      <p>傾向を表すドイツ語は、ひとまとめで覚える価値があります。</p>
      <ul>
        <li>${de("steigen, zunehmen, wachsen")}（増える）、${de("sinken, abnehmen, zurückgehen")}（減る）、${de("gleich bleiben")}（横ばいを保つ）。</li>
        <li>${de("den Höchststand / Tiefststand erreichen")}（ピークになる／底を打つ）、${de('übertreffen')}（上回る）、${de("sich erholen")}（持ち直す）。</li>
        <li>${de("doppelt so viele, die Hälfte, ein Drittel")}、${de("um 20 Prozent")}（20パーセント）、${de("sieben von zehn")}。</li>
        <li>ドイツ語では、小数にコンマを、千の位にピリオドを書きます：${de("1.200 Jugendliche")}、${de("41,5 Prozent")}。</li>
      </ul>
      <p>よくある選択肢：${de("Die Besucherzahlen haben sich erholt und das frühere Niveau übertroffen.")} ここでは正しいです。その落とし穴は、${de("sind ständig gesunken")}（落ち込んだのは1回だけ）と${de("sind gleich geblieben")}（一度もなかった）です。</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 40 }, lit: 'low', look: {}, scene: 'trend',
    fig: "落ち込み、そして回復",
  },
  {
    kicker: '3.4 · how an article is organized', title: "記事の組み立て", sub: "導入、背景、展開、声、結論",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Questions ask ${de("Wie ist der Artikel aufgebaut?")} or ${de("Welche Funktion hat der dritte Satz?")}</p>
      <p>An article written for Atlas (the street and the baker are hypothetical; the East Side Gallery is real):</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="de">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps back to 1990, when artists from all over the world painted a stretch of the Berlin Wall, now the East Side Gallery. Its function is not to teach you about Berlin; it gives the new mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${de("zuerst … dann … schließlich")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 30 }, lit: 'article', look: {}, scene: 'article',
    fig: "各文とその役割",
  },
  {
    kicker: '3.5 · literary text', title: "文学のテクスト", sub: "リルケと、詩のかたち",
    body: `
      <p class="lede">「文学作品」は読解の課題の一種です。詩、物語、場面が出ます。設問は、それが何を意味するか、どう組み立てられているかを問います。</p>
      <p>ライナー・マリア・リルケは1875年にプラハで生まれ、パリの植物園（ジャルダン・デ・プラント）の動物園でヒョウを見たあと、1902年ごろにこれを書きました：</p>
      ${verse(M.POEM.stanzas, M.POEM.who)}
      ${say(M.POEM.stanzas.flat().map(l => ['A', l]), "詩を聞く", 'lecture')}
      <p>構造は、1連ずつ内側へ向かいます（図では赤）。</p>
      <table class="data">${M.POEM.roles.map(([d, e], i) => `<tr><td>${i + 1}</td><td lang="de">${d}</td><td>${e}</td></tr>`).join('')}</table>
      <p>第1連は檻を裏返します。格子がヒョウを通り過ぎていくように見え、${de("tausend Stäbe")}があり、その後ろに${de("keine Welt")}があるように見えます。第2連は、その歩みを、偉大な意志が麻痺して立つ${de("Mitte")}をめぐる踊りにします。第3連は1つのイメージを入れますが、それは心の中で消えます。最後の行は、ほかの行より1歩分短く、イメージと同じように、詩は途中で止まります。</p>
      <p>このような詩についての設問：</p>
      <ul>
        <li>${de("Welches Stilmittel wird in Vers 3 und 4 verwendet?")} 繰り返し（${de("die Wiederholung")}：${de("tausend Stäbe … tausend Stäben")}）。</li>
        <li>${de("Was zeigt der Vergleich „wie ein Tanz von Kraft“?")} 行き場のない力。</li>
        <li>文学の語彙：${de("der Vers")}（行）、${de("die Strophe")}（連）、${de("der Reim")}、${de("die Stimmung")}（雰囲気）、${de("der Vergleich")}（直喩）。</li>
        <li>古い文章では、古い綴りがふつうです：${de('daß')}は、いまの${de('dass')}です。</li>
      </ul>`,
    cam: { target: [ST.poem - 1, 2.6, 0], az: -10, el: 16, dist: 42 }, lit: 'panther', look: {}, scene: 'poem',
    fig: "格子、円、イメージ",
  },
  {
    kicker: '3.6 · promotional material', title: "ポスター", sub: "見出し、詳細、そして行動の呼びかけ",
    body: `
      <p class="lede">宣伝物は、人に何かをさせるために作られます。構造はほぼいつも同じです。目を引く見出し、知らせる詳細、行動の呼びかけ。</p>
      <p>Atlas のために書かれたポスター（市場は架空）：</p>
      ${passage(M.POSTER.lines)}
      <p>見出し（青）が催しの名を告げ、2〜5行目が読み手に必要な事実（何を、いつ、いくら、子ども向けは何か）、${M.POSTER.call + 1}行目（赤）が行動の呼びかけです：${de(M.POSTER.lines[M.POSTER.call])} 丁寧な${de("Sie")}に注目しましょう。知らない大人に向けたドイツ語のポスターは、親しみやすくても、たいていこの距離を保ちます。</p>
      <p>ポスターについての設問は、対象となる読み手（${de("An wen richtet sich das Plakat?")}：地域の職人と家族）、目的、細部、推論を問います。${de("Anmeldung nötig")}（申し込みが必要）は、子ども向けの工房の定員が限られていることを示します。覚えておきたい略語が2つ：${de("e. V.")}（${de("eingetragener Verein")}、登記された社団）、そして24時間表記の${de("Uhr")}。</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "ポスターがあなたにさせたいこと",
  },
  {
    kicker: '3.7 · relative clauses', title: "der、die、das でアイデアをつなぐ", sub: "関係代名詞と、文末の動詞",
    body: `
      <p class="lede">Use a variety of cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${de(M.REL.a)} ${de(M.REL.b)} In the figure the repeated ${de("der Maler")} gives way to the relative pronoun ${de('der')} (red), and the verb ${de('hat')} (red) slides to the end of its clause:</p>
      <p>${de(M.REL.joined)} (The painting is Albrecht Dürer’s self-portrait of 1500, now in the Alte Pinakothek in Munich.)</p>
      <p>Two rules make German relative clauses:</p>
      <ul>
        <li><b>The verb goes to the end.</b> A relative clause is a subordinate clause, so its conjugated verb stands last, after any participle or infinitive: ${de("…, der das Bild gemalt hat")}. A comma always opens it, and closes it if the sentence goes on.</li>
        <li><b>Gender and number from the noun; case from the clause.</b> The pronoun agrees with the noun it refers to (${de("der Maler")}: masculine singular) but takes the case of its job inside its own clause.</li>
      </ul>
      <table class="data"><tr><th></th><th>masc.</th><th>fem.</th><th>neut.</th><th>plural</th></tr>${M.RELATIVES.map(r => `<tr>${r.map((c, i) => i ? `<td lang="de">${c}</td>` : `<td>${c}</td>`).join('')}</tr>`).join('')}</table>
      <table class="data">${M.REL_EG.map(([a, b]) => `<tr><td lang="de">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric’s organization row counts relative pronouns among the cohesive devices that make a response easy to follow; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.6], az: 0, el: 46, dist: 48 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "動詞が文末へすべる",
  },
  {
    kicker: '3.8 · comparisons', title: "比べる", sub: "höher als, so hoch wie, am höchsten",
    body: `
      <p class="lede">比較は、芸術を描写する文法です。この建物、あの様式、昔と今。</p>
      <p>図では、大聖堂（青）が美術館の隣で高さを変え、赤い線が美術館の高さを示します。</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="de">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>比較級は${de('-er')}をつけ、${de('als')}をとります：${de("schöner als")}、${de("moderner als")}。短い形容詞の多くは、ウムラウトもつきます：${de("alt, älter")}、${de("groß, größer")}。</li>
        <li>同等：${de("so … wie")}。${de("nicht so … wie")}は、「より少ない」を丁寧に言う方法です。</li>
        <li>最上級：動詞のあとでは${de("am … -sten")}（${de("Dieses Bild gefällt mir am besten")}）、名詞の前では${de("der, die, das … -ste")}（${de("das höchste Gebäude")}）。</li>
        <li>不規則な形：${M.IRREG.map(([a, b, c]) => `${de(a)} → ${de(b)}, ${de(c)}`).join('; ')}。</li>
      </ul>
      <p>覚えておきたい実例：${de("Das Ulmer Münster ist höher als der Kölner Dom.")} ウルムの塔は${M.TOWERS.ulm} mで、1890年から、2025年にバルセロナのサグラダ・ファミリアに抜かれるまで、世界一高い教会の塔でした。ケルンの尖塔は${M.TOWERS.koeln} mです。</p>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "より低い、同じ高さ、より高い",
  },
  {
    kicker: '3.9 · register', title: "レジスタ", sub: "友達か、審査員のパネルか",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a panel.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${de(r.form)})</td><td lang="de">${r.de}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.de, `聞いてみよう：${r.who}`)).join(' ')}
      <p>The verbs, the pronouns and the possessives all move together: ${de("du kommst, dir, dein")} against ${de("Sie kommen, Ihnen, Ihr")}. Formal ${de("Sie")} and its forms are always capitalized, which is how you tell it from ${de('sie')} (she, they) in writing. To a group of friends, it is ${de('ihr')}: ${de("Kommt ihr zu meiner Präsentation?")}</p>
      <p>Your Project Presentation is a formal talk: open with ${de("Guten Tag")} or ${de("Heute möchte ich Ihnen … vorstellen")}, not ${de("Hallo Leute!")}. Avoid fillers (${de("ähm, halt, sozusagen")}); the delivery row of the rubric lists filler words among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "隔たりが言葉づかいである",
  },
  {
    kicker: '3.10 · research strategies', title: "プロジェクトを調べる", sub: "資料から要因へ",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project topic is published in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic: ${de(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="de">${s}</td><td lang="de">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘the German-speaking world’, but brass bands in an Upper Austrian village, or Carnival (${de("die Fasnacht")}) in Basel.</li>
        <li><b>Pick three factors</b> the prompt can be explained by, and look for one specific example of each.</li>
        <li><b>Keep sources in German and note them</b> (${de("Laut einem Artikel aus …")}, ${de("In einem Interview erklärt …")}): you are asked to reference sources appropriately, and the presentation rubric wants examples drawn from research, not general knowledge.</li>
        <li><b>For each example, ask why</b>: the perspective behind the product or practice.</li>
      </ul>
      <p>Your Personalized Project Reference, an outline you submit through the AP Digital Portfolio by April 30, is the only thing you may look at while you present.</p>`,
    cam: { target: [ST.research + 1, 1.6, 0], az: 0, el: 22, dist: 54 }, lit: 'sources', look: {}, scene: 'research',
    fig: "要因に結びつけられた各資料",
  },
  {
    kicker: '3.11 · the Project Presentation', title: "プロジェクト・プレゼンテーション", sub: `準備に${M.PRES.prep}分、話すのに${M.PRES.talk}分`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="de">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions (${de("Erstens … Außerdem … Zum Schluss …")}); <b>language control</b>, varied structures (relative clauses, comparisons, the verb in the right place) and culturally relevant expressions (${de("das Kulturerbe")}, ${de("die Tradition pflegen")}, ${de("Gänsehaut bekommen")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Guten Tag. Heute möchte ich Ihnen vorstellen, wie die Volksmusik die Identität einer Gemeinschaft in den Schweizer Alpen ausdrückt. Ich spreche über drei Faktoren: die Instrumente, die Lieder und die Feste.", "聞いてみよう：始め方")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "話す順の五つの部分",
  },
  {
    kicker: '3.12 · rate and intonation', title: "ペースとイントネーション", sub: "平叙文はどうして疑問文になるか",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points, and fluency 2 of the Q&amp;A’s.</p>
      <p>A German yes/no question usually puts the verb first (${de("Kommst du zum Konzert?")}) and rises at the end. In speech the same rise can turn a statement into a question with no change of word order. In the figure the syllables rise and fall with the voice: ${de(M.TONE.forms[0])} falls at the end; ${de(M.TONE.forms[1])} rises on the last syllable (red), checking or surprised.</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "聞いてみよう：疑問文" : "聞いてみよう：平叙文")).join(' ')}
      <ul>
        <li>Questions with a question word (${de("Wo …? Warum …?")}) usually fall, like statements.</li>
        <li>In a list, the voice rises on each item and falls on the last: ${de("die Instrumente, die Lieder und die Feste")}.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
        <li><b>Long words</b>: German compounds (${de("Kunsthandwerkermarkt")}) are said as one word with one main stress, on the first part. Practice your opening and transitions aloud until they flow.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 34 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "音節ごとの音の高さ",
  },
  {
    kicker: '3.13 · word stress', title: "語のアクセント", sub: "語幹、外来語、接頭辞",
    body: `
      <p class="lede">Clear pronunciation (the delivery row) depends on putting the stress where a German ear expects it. German writes no accent marks, so the rules have to be learned.</p>
      <p>The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="de">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "聞く")}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Native words</b> stress the stem, usually the first syllable: ${de("Bilder, malen, Maler, Farbe")}.</li>
        <li><b>Unstressed prefixes</b> never take the stress: ${de("be-, ge-, er-, ver-, zer-, ent-, emp-")}: ${de("beschreiben, gemalt, verstehen")}.</li>
        <li><b>Separable prefixes</b> always do: ${de("ausstellen, anfangen, vorstellen")}. So ${de("die Ausstellung")} (exhibition) is stressed on ${de('Aus-')}.</li>
        <li><b>Loanwords</b> often keep their stress late: ${de("Museum, Theater, Konzert, Musik, Skulptur")}; and endings like ${de("-ei, -ie, -tion, -ur")} are stressed: ${de("Malerei, Galerie, Tradition, Kultur")}.</li>
      </ul>
      <p>Two sounds that change meaning: the umlauts (${de('schon')} already, ${de('schön')} beautiful) and the length of a vowel (${de("Stadt")} city, short; ${de("Staat")} state, long).</p>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 32 }, lit: 'w1', look: {}, scene: 'stress',
    fig: "アクセントのある音節を、語ごとに",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "紙の立体地図で表した中央ヨーロッパ。ドイツ語が公用語でもあるリヒテンシュタインとルクセンブルクは、この地図のタイルには小さすぎます。", facts: () => [["留められた場所", `${M.SITES.length}`]] },
  dach: { text: "ドイツ、オーストリア、スイス：3か国すべてでドイツ語は公用語です（スイスではフランス語、イタリア語、ロマンシュ語と並んで）。", facts: () => [['countries', "Deutschland, Österreich, die Schweiz"]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.de}）。`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one activity could be named, so the bars add to more than 100%.`, facts: () => S.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "オペラ：最も低い棒で、レポートは、よりによってウィーンでこれは意外だと述べています。", facts: () => [[S[M.CHART_KEY][0], `${S[M.CHART_KEY][1]}%`]] },
  radio: { text: "音声の資料：記者と若い聴き手の対話で、Atlas のために書かれ、オーストリアのドイツ語で読まれています。", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "傾向が途切れる年：最も低い点で、その後は毎年上がる。", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["再び上回る・基準 " + T.years[0], String(T.years[up])]] },
  article: { text: "Atlasのために書かれた記事を、一文ずつ。それぞれが何をしているか。", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "リルケ、Der Panther：4行からなる3つの連、韻は abab で、まなざしから歩み、そして心へと進みます。", facts: s => { const k = M.turn(s, 'poem', 3).k; return [[`stanza ${k + 1}`, M.POEM.roles[k][0]]]; } },
  cage: { text: "格子は、ヒョウを通り過ぎていくように見えます：“als ob es tausend Stäbe gäbe”。", facts: () => [['poem', "Neue Gedichte, 1907"]] },
  panther: { text: "麻痺した偉大な意志が立つ中心をめぐるヒョウ。ときおりイメージが入りこみ、心の中で消える。", facts: s => [['now', M.POEM.roles[M.turn(s, 'poem', 3).k][1]]] },
  poster: { text: "Atlasのために書かれたポスター：見出し、詳細、行動の呼びかけ。", facts: () => [["行動の呼びかけ", M.POSTER.lines[M.POSTER.call]]] },
  first: { text: "最初の文：画家の名前を挙げます。関係代名詞が、あとでこの名詞を指し返します。", facts: () => [['', M.REL.a]] },
  joined: { text: "関係文のある1つの文：der は der Maler を指し返し、定動詞は文末へ行きます。", facts: s => [['now', M.relU(M.U(s, 'rel')).go > 0.5 ? M.REL.joined : M.REL.b]] },
  towers: { text: "仮定の美術館（左）と大聖堂（右）。", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "美術館の高さを横に移す：大聖堂の先端より下は niedriger als、同じ高さは so hoch wie、上は höher als。", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "距離としてのレジスター：友達には du、パネルには Sie。", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.de]]; } },
  sources: { text: `練習用のテーマの調査：${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `五つの部分からなる発表：${M.PRES.talk}分、少なくとも${M.PRES.factors}つの要因。`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "平叙文と疑問文で同じ語：違うのは最後の音節の音の高さだけ。", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
};
