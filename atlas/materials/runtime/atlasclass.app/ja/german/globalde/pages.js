// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the report, the article, the worked essay and its
// sources) is written for Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST, mapX, mapZ } from './world.js';
import { listen } from '/ja/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const shares = `<table class="data"><tr><th lang="de">Stadtteil</th><th lang="de">vorher</th><th lang="de">nachher</th><th lang="de">Radschnellweg</th></tr>${M.SHARE.map(r => `<tr><td lang="de">${r.area}</td><td>${r.before}%</td><td>${r.after}%</td><td lang="de">${r.route ? 'ja' : 'nein'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="de">Testabschnitt Wendburg</th><th lang="de">vor dem Tempolimit</th><th lang="de">zwei Jahre danach</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="de">${k}</td><td>${a}</td><td>${b}</td></tr>`).join('')}</table>`;
const R = M.REAL, H = M.HYPO;

export const PAGES = [
  {
    kicker: "第6章", title: "グローバルな文脈", sub: "1本の川、6つの国、そして論証型の小論文",
    body: `
      <p class="lede">最後の単元は、世界の大きな問い(気候、交通、歴史、政策)がドイツ語圏の地域社会にどう届くか、そして人びとがそれに対して何をするかを問います。</p>
      <p>この単元の本質的な問いは、CED では次のとおりです。${de("Wie wirken sich globale Phänomene auf deutschsprachige Regionen aus?")}と${de("Welche Rolle können individuelle Personen beim Verstehen von und im Umgang mit globalen Phänomenen spielen?")}(世界の現象はドイツ語圏の地域にどう影響するか、そして個人はそれを理解し、それに対応するうえでどんな役割を果たせるか。)</p>
      <p>図は、国境を越える1つのものをたどります。${de("der Rhein")}、つまりライン川が、${M.COUNTRIES}か国を通り過ぎます。</p>
      <ul>${M.STOPS.map(s => `<li>${de(s.de)}: ${s.what}.</li>`).join('')}</ul>
      <p>川は、それ自体が地球規模の文脈です。アルプスの氷河の水、スイスと海のあいだで品物を運ぶ船、川に沿って引かれた国境。この単元で勧められる文脈は、地球規模のコミュニケーション、自然界、歴史、政策と計画、そして交通です。</p>
      <p>これはまた、コースの総仕上げでもあります。解釈に関する学習目標のすべてと、<b>論証型の小論文</b>が採点するすべての技能を練習します。この章の後半では、資料から最終稿まで、1つの小論文を組み立てます。</p>`,
    cam: { target: [mapX(7), 0, mapZ(49.4)], az: 0, el: 62, dist: 100 }, lit: 'rhine', look: {}, scene: 'map',
    fig: "アルプスから海までのライン川",
  },
  {
    kicker: '6.1 · audio report', title: "2度聞く音声レポート", sub: "まず大意、次に細部と態度",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas, in Swiss voices (the village is hypothetical; the shrinking of Swiss glaciers is real and measured every year):</p>
      ${say(M.REPORT, "レポートを聞く", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map(p => `<li><b>${p.name}</b>(図では${p.name === 'first play' ? 'blue' : 'red'}): ${p.listen}。${p.notes.map(de).join(', ')}のようなメモ。</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${de("Das Eis können wir nicht auf den Berg zurückbringen. Aber wir können entscheiden, wie wir ohne es leben.")} The tone is not despair but resolve: the loss accepted, the response chosen.</p>
      <p>Two things to expect from Swiss speakers: the written standard has no ${de('ß')} (${de("Grossvater")}, not ${de("Großvater")}), and Swiss Standard German has its own words (${de("das Velo")} for the bicycle). The grandfather’s words come as reported speech, ${de("der Gletscher sei unser Wasserspeicher")}: the Konjunktiv I (${de('sei')}) marks what someone else said.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "2回の聞き取り、2種類のメモ",
  },
  {
    kicker: '6.2 · article and chart', title: "記事とグラフ", sub: "自転車専用高速道路を、ことばと数字で",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Cycle highways (${de("Radschnellwege")}) are a real policy in German cities: wide, nearly signal-free routes for commuters. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives the share of trips made by bike in four districts:</p>
      ${shares}
      <p>The figure draws each district’s share before (paper) and after (blue), and a commuter on the route behind. One bar barely moves: the Südstadt (red), the district the route does not reach. The chart shows a gap the article only reports as a complaint in its last line.</p>
      <p>Read the numbers in German: ${de("Prozent")}, ${de("der Anteil")} (the share), ${de("stieg von 9 auf 21 Prozent")} (rose from 9 to 21 percent), ${de("hat sich mehr als verdoppelt")} (more than doubled).</p>`,
    cam: { target: [ST.bike, 2.2, -1], az: -10, el: 22, dist: 50 }, lit: 'left', look: {}, scene: 'bike',
    fig: "道の通らなかった地区",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "2つの資料を結びつける", sub: "記事の主張と、グラフの数字",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${de("Laut dem Artikel und der Grafik …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="de">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone: ${de("In den Stadtteilen mit Radschnellweg fahren mehr als doppelt so viele Menschen Rad, aber in der Südstadt hat sich fast nichts verändert: Deshalb sind die Leute dort unzufrieden.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${de("Der Radschnellweg hat die Luft verbessert")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 40 }, lit: 'ties', look: {}, scene: 'link',
    fig: "それぞれの主張を、その数字に結びつける",
  },
  {
    kicker: '6.4 · words in context', title: "知らない言葉", sub: "文と、語の部分に意味を決めさせる",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${de(M.CONTEXT.words.join(' '))} The figure lights the clues (blue) around the unknown word (red): ${de("nach Wochen der")} says it lasts a long time, and ${de("das Wasser rationieren")} says what it causes. A long spell that forces water rationing: a <b>${M.CONTEXT.en}</b>.</p>
      <p>German gives you a second clue inside the word: ${de('trocken')} (dry) + ${de('-heit')} (a noun ending) is dryness. Long words are often compounds of short ones you know; read them from the end, because the last part names the thing (${de("die Wasserknappheit")}: water + scarcity, a scarcity of water).</p>
      <ul>
        <li><b>Noun endings</b>: ${de("-heit, -keit, -ung, -schaft")} make nouns (${de("die Sicherheit")}, safety; ${de("die Erwärmung")}, warming).</li>
        <li><b>Prefixes</b>: ${de('un-')} (not: ${de('unsicher')}), ${de('ver-')} often a change or a loss (${de('verschwinden')}, to disappear), ${de('-los')} without (${de('arbeitslos')}).</li>
        <li><b>Cause and contrast</b>: ${de("deshalb, darum")} link the word to its effect; ${de("aber, sondern, dagegen")} tell you it means the opposite of something you know.</li>
        <li><b>Cognates, with care</b>: ${de("das Klima")} is the climate, but ${de("das Gift")} is poison, ${de('aktuell')} means current, and ${de('eventuell')} means possibly.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 70 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "語のまわりの手がかり",
  },
  {
    kicker: '6.5 · real conditions', title: "起こるなら:wenn + 現在形", sub: "そして、動詞はどこへ行くか",
    body: `
      <p class="lede">論証は条件で動きます。これをすれば、あれが起こる。ドイツ語では、条件は動詞の位置も動かします。図は、その両方の動きを示します。</p>
      <p>2つの単純な文から始めます。${de(R.plainDe)} ${de('wenn')}でつなぐと:</p>
      <p>${de(R.de)}(${R.en})</p>
      <ul>
        <li><b>wenn の節では動詞が文末に行きます</b>(青):${de("wenn es morgen regnet")}。${de("Wenn")}は、${de("weil, dass, obwohl")}と同じ従属接続詞です。</li>
        <li><b>そして wenn の節全体が、文の最初の要素と数えられる</b>ので、主節は動詞(赤)で始まります。動詞は2番目の位置です。${de("…, sagen wir den Ausflug ab")}、決して${de("…, wir sagen den Ausflug ab")}ではありません。</li>
        <li>分離接頭辞は文末に残ります。${de('absagen')} → ${de("sagen … ab")}。</li>
      </ul>
      <p>現実の条件、つまり起こりうる条件では、両方の節で現在形を使います(または${de('werden')}を使った未来形、あるいは命令):${de("Wenn die Stadt mehr Radwege baut, fahren mehr Menschen Rad.")} ${de("Wenn du Müll im Wald siehst, nimm ihn mit.")} 小論文では、現実の条件によって、擁護できる予測を立てられます。</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 50 }, lit: 'wenn', look: {}, scene: 'real',
    fig: "2つの節が1つになる",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "そうだとしたら:接続法II", sub: "hätte、wäre、würde",
    body: `
      <p class="lede"><b>仮定</b>の条件、つまり今は事実でない、または起こりそうにない条件には、接続法IIを使います。${de('hätte')}、${de('wäre')}、または${de('würde')}+不定詞です。</p>
      <p>レバーが、1つの文を現実から仮定へ切り替えます。条件の動詞が変わり、結果の文では${de('würden')}が2番目の位置を取り、不定詞(赤)がいちばん最後に行きます。</p>
      <table class="data"><tr><td lang="de">${H.realDe}</td><td>${H.realEn}</td></tr><tr><td lang="de">${H.hypoDe}</td><td>${H.hypoEn}</td></tr></table>
      <p>事実は変わっていません。変わったのは、それに対する話し手の見方です。覚えておく形です。</p>
      <table class="data"><tr><th></th>${M.KII.map(v => `<th lang="de">${v.inf}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="de">${p}</td>${M.KII.map(v => `<td lang="de">${v.forms[r]}</td>`).join('')}</tr>`).join('')}</table>
      <p>${de('wäre')}と${de('hätte')}は、${de("würde sein")}や${de("würde haben")}の代わりに使います。ほかのほとんどの動詞では、${de('würde')}+不定詞です。話法の助動詞には、それぞれ独自の形があります。${M.MODALS.map(([a, b]) => `${de(a)} → ${de(b)}`).join(', ')}。</p>
      <p>起こらなかった過去についての条件は、${de('hätte')}または${de('wäre')}+過去分詞です。${de(M.PAST.de)}(${M.PAST.en})</p>
      <p>小論文では、接続法IIは、提案をするとき、しかもそれを丁寧に述べるときの自然な形です。${de("Es wäre sinnvoll, …")}、${de("Die Regierung sollte …")}、${de("Man könnte …")}。</p>`,
    cam: { target: [ST.hypo - 0.5, 0.6, 0.4], az: 0, el: 40, dist: 82 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "1つのレバー: 現実か仮定か",
  },
  {
    kicker: '6.7 · the genitive in formal writing', title: "2格", sub: "wegen des Regens, trotz der Kosten",
    body: `
      <p class="lede">ドイツ語には4つの格があり、2格は、耳にするよりも読む機会がずっと多いものです。格式ばった文章と小論文では、いくつかの前置詞のあとで使うことが求められます。</p>
      <p>日常の会話では、多くのドイツ人が${de("wegen dem Regen")}(3格)と言います。書くときは${de("wegen des Regens")}:2格です。図は、それぞれの句を話しことばから書きことばへ切り替え、格を担う冠詞のタイル(赤)が動きます。</p>
      <table class="data">${M.GEN.map(g => `<tr><td lang="de">${g.prep} ${g.dat.join(' ')}</td><td lang="de">${g.prep} ${g.gen.join(' ')}</td><td>${g.en}</td></tr>`).join('')}</table>
      <p>2格の冠詞:</p>
      <table class="data">${M.ARTICLES.map(([g, e, r]) => `<tr><td>${g}</td><td lang="de">${e}</td><td>${r}</td></tr>`).join('')}</table>
      <ul>
        <li>2格を取る前置詞:${de('wegen')}(…のために)、${de('trotz')}(…にもかかわらず)、${de('während')}(…のあいだ)、${de('statt')}(…の代わりに)、${de("innerhalb, außerhalb")}(…の内側に、外側に)、${de('aufgrund')}(…に基づいて)。</li>
        <li>2格は所有も表します。${de("die Ufer des Rheins")}(ライン川の岸)、${de("die Zukunft der Städte")}。</li>
        <li>男性名詞と中性名詞には、${de('-s')}を付けます(s、ß、zのあとは${de('-es')}:${de("des Flusses")})。</li>
      </ul>
      <p>小論文では、正しい2格を1つか2つ使う(${de("trotz der hohen Kosten")})と、言語運用の項目が求める多様な構造を示せます。</p>`,
    cam: { target: [ST.gen, 0.6, 0.4], az: 0, el: 42, dist: 30 }, lit: 'genitive', look: {}, scene: 'gen',
    fig: "話しことばの3格、書きことばの2格",
  },
  {
    kicker: '6.8 · cohesive devices', title: "接続詞と動詞", sub: "3種類、3つの語順",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. In German, choosing a connector also chooses where the verb goes.</p>
      <p>The figure changes one connector in each sentence, and the verb (red) moves:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="de">${c.aDe}</td><td lang="de">${c.bDe}</td><td>${c.rule}</td></tr>`).join('')}</table>
      <p>Every connector belongs to one of three kinds:</p>
      <table class="data">${M.KINDS.map(k => `<tr><td>${k.kind}</td><td lang="de">${k.words.join(', ')}</td><td lang="de">${k.eg}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Deshalb")} and ${de('trotzdem')} are adverbs: they take the first place themselves, so the verb follows at once.</li>
        <li>${de("Weil")} and ${de('obwohl')} open a subordinate clause: a comma before, the conjugated verb last.</li>
        <li>${de("Denn")} and ${de('weil')} both mean because, but only ${de('weil')} moves the verb.</li>
        <li>For sequence: ${de("erstens, zweitens, schließlich")}; to conclude: ${de("zusammenfassend, insgesamt")}; to give an example: ${de("zum Beispiel, das heißt")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${de('außerdem')} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.6], az: 0, el: 46, dist: 40 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "接続詞が動詞を動かす",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "課題文と3つの資料", sub: "音声資料、記事、インフォグラフィック",
    body: `
      <p class="lede">論証型の小論文(試験の15%、10点、55分)では、異なる見方をとる3つの資料(うち1つは2回聞く音声)と問いが与えられます。立場を決め、3つすべてを使ってそれを擁護します。</p>
      <p>CED の形式で Atlas のために書かれた、完全な練習課題です(試験区間とその数字は仮のものです。アウトバーンのその区間の大部分に一般的な速度制限がなく、推奨速度130 km/hだけがあることは事実です)。</p>
      <p lang="de">${M.INSTR} <b>${M.PROMPT}</b></p>
      <p><b lang="de">${M.SOURCES[0].de}</b>、${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, "Quellenmaterial 1 を聞く", 'report', M.LANG, 2)}
      <p><b lang="de">${M.SOURCES[1].de}</b>、${M.SOURCES[1].name}:</p>
      <blockquote lang="de">${M.ESSAY_ARTICLE}</blockquote>
      <p><b lang="de">${M.SOURCES[2].de}</b>、${M.SOURCES[2].name}:</p>
      ${chart}
      <p>立場を決める前に、3つすべてを読み、それぞれが何のためのものかをメモしましょう。音声は声(通勤者、警察、自動車クラブ)を、記事は反対意見を、グラフは両者を検証する数字を与えます。</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "3つの資料を配る",
  },
  {
    kicker: '6.10 · claims and evidence', title: "主張を資料に結びつける", sub: "すべての資料を使い、すべての主張を裏づける",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="de">${c.de}</td><td>${c.srcs.map(x => `Quelle ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in German: ${de("laut Quelle 3 …")} or ${de("laut der Infografik …")}; ${de("wie der Artikel (Quelle 2) betont, …")}; ${de("im Hörtext berichtet die Polizei, dass …")}; a short quotation in ${de('„…“')}, or a paraphrase. The CED allows citing by title, author or source number.</p>
      <p>Then turn the claims into a position: ${de(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "各主張を、その根拠に結びつける",
  },
  {
    kicker: '6.11 · organizing the essay', title: "段落ごとのエッセイ", sub: "完成した最終稿の例",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="de">${p.de}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${de("wenn der Staat gleichzeitig …")}), which the scoring notes allow; every body paragraph opens with its claim (${de("Erstens, Zweitens")}) and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${de("Es stimmt zwar, dass … Trotzdem …")}); the conclusion ends on a Konjunktiv II (${de("Wenn der Staat … investieren würde, müsste niemand …")}). It also reports speech in the Konjunktiv I (${de("er komme kaum später an")}), as German newspapers do.</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "5つの段落を並べる",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "エッセイの採点のされ方", sub: `${M.TOTAL}点を5つの行で`,
    body: `
      <p class="lede">The Argumentative Essay is scored on five rows. The board raises each row to its points:</p>
      <table class="data">${M.RUBRIC.map(r => `<tr><td>${r.row}</td><td>${r.name}</td><td>${r.pts}</td><td>${r.need}</td></tr>`).join('')}</table>
      <p>Two scoring notes from the CED change how you write:</p>
      <ul>
        <li>A qualified or conditional position (‘It depends…’) can still earn the position point, as long as it directly responds to the prompt.</li>
        <li>A response in English, or in any language other than German, earns no position point.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written German, counts:</p>
      <ul>
        <li>Every noun takes a capital: ${de("die Stadt, das Tempolimit, die Sicherheit")}; so does the formal ${de("Sie")}.</li>
        <li>Umlauts and ${de('ß')} (${de("größer, außerdem, Straße")}); if a keyboard lacks them, ${de("ae, oe, ue, ss")} are the accepted spellings.</li>
        <li>A comma before every subordinate clause: ${de("…, dass …")}, ${de("…, weil …")}, ${de("…, wenn …")}.</li>
        <li>Quotation marks ${de('„so“')}, and verbs in their places: second in a main clause, last in a subordinate one.</li>
      </ul>
      <p>Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "5つの行、10点",
  },
  {
    kicker: "試験 · 論述エッセイ", title: "55分", sub: "カウントダウン、2回の聞き取り、計画、執筆、見直し",
    body: `
      <p class="lede">試験では、小論文に${M.MINUTES}分あります。音声が流れる前に${M.COUNTDOWN}分間のカウントダウンが表示され、指示文はドイツ語で、待つあいだに指示、課題、書かれた資料を読むように言っています(${de("Lesen Sie die Anweisungen, das Aufsatzthema und die schriftlichen Quellenmaterialien, während Sie auf den Beginn des Hörtextes warten.")})。</p>
      <p>図は、時計を提案された計画に沿って進めます(区切り方は Atlas のもので、カウントダウンだけが College Board のものです)。</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} min</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>カウントダウンのあいだに、書かれた資料それぞれに、使えそうな事実を1つと、反論しなければならない事実を1つ、印をつけておきましょう。</li>
        <li>2回の聞き取りは、レポートのページと同じように使います。まず大意、次に詳細と話し手の態度です。</li>
        <li>書く前に紙で計画します。立場を1文で、3つの主張、それぞれの資料、1つの譲歩です。</li>
        <li>最初からドイツ語で書きましょう。英語から訳すと時間がかかり、英語の語順が残って、動詞が間違った位置に来てしまいます。</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "計画に沿って進む時計",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const NAME = { Switzerland: "スイス(die Schweiz)", Austria: "オーストリア(Österreich)", Germany: "ドイツ(Deutschland)", France: "フランス(Frankreich)", Netherlands: "オランダ(die Niederlande)" };
export const PLATES = {
  land: { text: "紙の立体地図で見る中央・西ヨーロッパ。", facts: () => [["ライン川が流れる国々", `${M.COUNTRIES}`]] },
  rhine: { text: "スイス・アルプスの水源からボーデン湖を通り、フランスとドイツの国境に沿い、ドイツとオランダを横切って北海へ注ぐライン川。", facts: s => [["現在地", M.STOPS[M.stopNow(M.U(s, 'map'))].de]] },
  ...Object.fromEntries(["スイス", "オーストリア", "ドイツ", "フランス", "オランダ"].map(c => [`c${c}`, { text: `${NAME[c]}:ライン川が流れる国。`, facts: () => [['stops', M.STOPS.filter(s => s.has.includes(c)).map(s => s.de).join(', ')]] }])),
  ...Object.fromEntries(M.STOPS.map((s, i) => [`s${i}`, { text: `${s.de} (${s.en}): ${s.what}.`, facts: () => [["光った国", s.has.length ? s.has.join(', ') : "リヒテンシュタインは、地図のタイルには小さすぎる"]] }])),
  plays: { text: "時間軸に沿った録音。2回再生されます: 1回目(青)は大意、2回目(赤)は細部と態度のため。", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "2回目" : 'first play']]; } },
  radio: { text: "音声レポート:夏の水を氷河に頼っていた山の村(Atlas のために書かれた、スイスの声)。", facts: () => [['lines', `${M.REPORT.length}`]] },
  shares: { text: "各地区で自転車による移動が占める割合を、自転車専用高速道路の前(紙色)と後(青)で比べたもの(仮のもの)。", facts: () => M.SHARE.map(r => [r.area, `${r.before}% → ${r.after}%`]) },
  left: { text: "ズュートシュタット:道が通らないので、ほとんど変化なし。記事の不満が、1つの数字になっています。", facts: () => { const r = M.SHARE.find(x => !x.route); return [[r.area, `${r.before}% → ${r.after}%`]]; } },
  route: { text: "自転車専用高速道路:幅が広く、信号がほとんどなく、北の地区から中央駅まで続く。", facts: () => [['length', "12 km"]] },
  ties: { text: "記事の各主張を、それを裏づけるグラフの行に結びつける。", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "知らない語(赤)とその手がかり(青): どれだけ続くか、何を引き起こすか。", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? `${M.CONTEXT.parts.join(' + ')}: ${M.CONTEXT.en}` : '…']]; } },
  wenn: { text: "現実の条件。wenn の節では動詞が文末に行きます。その節が最初の位置を占めるので、主節は動詞から始まります。", facts: () => [['', M.REAL.de], ['', M.REAL.en]] },
  hyposi: { text: "同じ文を、現実と仮定で。条件では hätten、結果では2番目の位置に würden、不定詞は最後。", facts: s => { const h = M.hypoU(M.U(s, 'hypo')).go > 0.5; return [['now', h ? M.HYPO.hypoDe : M.HYPO.realDe]]; } },
  lever: { text: "話し手の選択: 条件を、ありうるものとして扱うか、そうではないものとして扱うか。", facts: () => [['real', "wenn + 現在形"], ['hypothetical', "wenn + 接続法II"]] },
  genitive: { text: "書きことばで2格を取る前置詞。格は冠詞が担います。", facts: s => { const g = M.GEN[M.turn(s, 'gen', M.GEN.length).k]; return [['spoken', `${g.prep} ${g.dat.join(' ')}`], ['written', `${g.prep} ${g.gen.join(' ')}`]]; } },
  connector: { text: "2つの文で、それぞれ接続詞を1つ変えます。Deshalb は最初の位置を取るので、動詞がその後ろに来ます。weil は従属節を始めるので、動詞は最後に行きます。", facts: () => M.CONN.map(c => [`${c.from} → ${c.to}`, c.rule]) },
  prompt: { text: "エッセイの問い: それについて立場を取る。", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "3つの資料: 音声レポート(2回聞く)、意見記事、グラフ。", facts: () => M.SOURCES.map(s => [s.de, s.name]) },
  claimties: { text: "3つの主張。それぞれが、それを支える資料に結びつく。どの資料も少なくとも1回は使われている。", facts: () => M.CLAIMS.map(c => [c.de, c.srcs.join(' + ')]) },
  paras: { text: "エッセイの5つの段落を、順に。", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `採点ガイドラインの5つの行、合計${M.TOTAL}点。`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `${M.MINUTES}分: ${M.COUNTDOWN}分のカウントダウン、そして、おすすめの計画。`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "時計の位置。", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
