// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the report, the article, the worked essay and its
// sources) is written for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const commute = `<table class="data"><tr><th lang="fr">quartier</th><th lang="fr">avant (min)</th><th lang="fr">après (min)</th><th lang="fr">station</th></tr>${M.COMMUTE.map(r => `<tr><td lang="fr">${r.q}</td><td>${r.before}</td><td>${r.after}</td><td lang="fr">${r.tram ? 'oui' : 'non'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="fr">Valmont</th><th lang="fr">avant la fermeture</th><th lang="fr">deux ans après</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="fr">${k}</td><td>${a.toLocaleString('fr-FR')}</td><td>${b.toLocaleString('fr-FR')}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第6章", title: "グローバルな文脈", sub: "自然界、変化、そして論述エッセイ",
    body: `
      <p class="lede">最後の単元は、世界の大きな問い(気候、エネルギー、交通、災害、政策)が、フランス語圏の共同体にどう届き、人々がそれにどう向き合うかを問います。</p>
      <p>本質的な問い: ${fr("Comment les phénomènes mondiaux influencent-ils les communautés francophones ?")}と${fr("Quel rôle les individus jouent-ils dans la compréhension et la réponse aux phénomènes mondiaux ?")}(世界的な現象はフランス語圏の共同体にどう影響し、それを理解して対応するうえで、個人はどんな役割を果たすか?)</p>
      <p>図は6つの場所に印をつけ、それぞれを周囲の土地とともに光らせます:</p>
      <ul>${M.PLACES.map(p => `<li>${fr(p.fr)} (${p.where}): ${p.what}.</li>`).join('')}</ul>
      <p>この単元で推奨される文脈は、グローバルなコミュニケーション、自然界、歴史、政策と計画、交通です。ここはコースの総仕上げでもあります。解釈に関するすべての学習目標と、<b>論述エッセイ</b>が採点するすべての技能を練習します。この章の後半では、資料から最終稿まで、1つのエッセイを組み立てます。</p>`,
    cam: { target: [ST.map + 3, 0, 0], az: 0, el: 64, dist: 80 }, lit: 'p0', look: {}, scene: 'map',
    fig: "6つの場所、1つの世界",
  },
  {
    kicker: '6.1 · audio report', title: "2度聞く音声レポート", sub: "まず大意、次に細部と態度",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas, in Senegalese voices (the village is hypothetical; the Great Green Wall is real):</p>
      ${say(M.REPORT, "レポートを聞く", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map((p, i) => `<li><b>${p.name}</b>(図では${i ? 'red' : 'blue'}): ${p.listen}。${p.notes.map(fr).join(', ')}のようなメモ。</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${fr(M.REPORT.at(-1)[1])} The tone is not despair but resolve: the drought accepted, staying and planting chosen.</p>
      <p>Note-taking that works in French: abbreviate as French students do (${fr('bcp')} for ${fr('beaucoup')}, ${fr('pcq')} for ${fr("parce que")}, ${fr('qqch')} for ${fr("quelque chose")}), write numbers as digits, and mark each speaker’s attitude with one word.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "2回の聞き取り、2種類のメモ",
  },
  {
    kicker: '6.2 · article and chart', title: "記事とグラフ", sub: "路面電車の路線を、言葉と数字で",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Trams came back to French-speaking cities as mass transit: Nantes reopened a line in 1985, and Casablanca’s tram opened in 2012. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives minutes from four quartiers to the center:</p>
      ${commute}
      <p>The figure draws each quartier’s time before (paper) and after (blue), and the tram running its line behind. One bar barely moves: ${fr(M.COMMUTE.find(r => !r.tram).q)} (red), the quartier without a station. The chart shows a gap the article only reports as a complaint in its last line.</p>`,
    cam: { target: [ST.tram, 1.6, -3], az: -10, el: 38, dist: 54 }, lit: 'left', look: {}, scene: 'tram',
    fig: "路面電車が通らなかった地区",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "2つの資料を結びつける", sub: "記事の主張と、グラフの数字",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${fr("D’après l’article et le tableau, …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="fr">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone. ${fr("Les quartiers desservis mettent environ deux fois moins de temps, mais les Hauts-de-Brune n’ont presque rien gagné : c’est pourquoi leurs habitants se plaignent.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${fr("le tramway a réduit la pollution")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 44 }, lit: 'ties', look: {}, scene: 'link',
    fig: "それぞれの主張を、その数字に結びつける",
  },
  {
    kicker: '6.4 · words in context', title: "知らない言葉", sub: "文に定義させる",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${fr(M.CONTEXT.words.join(' ').replace(' ,', ','))} The figure lights the clues (blue) around the unknown word (red): ${fr("des mois de")} says it lasts a long time, and ${fr("rationner l’eau")} says what it causes. A long period that forces water rationing: <b>${M.CONTEXT.en}</b>.</p>
      <p>Clues to look for:</p>
      <ul>
        <li><b>Cause and effect</b>: ${fr("donc, c’est pourquoi, par conséquent")} link the word to what it does.</li>
        <li><b>Contrast</b>: ${fr("mais, pourtant, en revanche")} tell you it means the opposite of something you know.</li>
        <li><b>Word parts</b>: ${fr('dé-')} (undo: ${fr('défaire')}), ${fr('re-/ré-')} (again: ${fr('reboiser')}, to replant a forest), ${fr('-eur/-euse')} (a person: ${fr('vendeur')}), ${fr('-té')} (an abstract noun: ${fr('pauvreté')}), ${fr('-ment')} on an adjective (an adverb: ${fr('rapidement')}), ${fr('en-/em-')} + adjective or noun (to make or become: ${fr('enrichir')}, ${fr('embellir')}).</li>
        <li><b>Cognates, with care</b>: ${fr("la pollution")} is pollution, but ${fr('actuellement')} means currently, ${fr('éventuellement')} possibly, ${fr("une librairie")} a bookshop, and ${fr('sensible')} sensitive.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 66 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "語のまわりの手がかり",
  },
  {
    kicker: '6.5 · real conditions', title: "起こるなら: si + présent", sub: "実現しうる条件",
    body: `
      <p class="lede">議論は条件の上に成り立ちます。これをすれば、あれが起こる。フランス語は、条件がどれだけ実現しそうかを、${fr('si')}のあとの時制で示します。</p>
      <p><b>現実の</b>条件、つまり起こりうるものは、${fr('si')}のあとに現在形を取り、結果の部分には未来形(または命令、または現在形)を取ります: ${fr(M.REAL.words.join(' '))}(${M.REAL.en})図では、条件(青)が上がり、結果(赤)がそれに続きます。</p>
      <ul>
        <li>${fr("Si le gouvernement investit dans les trains, les émissions baisseront.")}(futur)</li>
        <li>${fr(M.SI[0].fr)}(impératif)</li>
        <li>${fr("Si on chauffe la glace, elle fond.")}(présent: いつも起こること)</li>
      </ul>
      <p>英語話者がいちばん破る規則: <b>${fr('si')}のすぐあとに未来形や条件法を置いてはいけません</b>。${fr("Si il pleuvra")}と${fr("si il pleuvrait")}は、どちらも誤りです(${fr("si il")}は${fr('s’il')}とエリジオンしますが、${fr("si elle")}はしません)。フランス語には、スペイン語と違って、${fr('si')}のあとの接続法もありません。エッセイでは、現実の条件は、擁護できる予測を作ります: ${fr("Si les villes ferment le centre, l’air s’améliorera.")}</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'realsi', look: {}, scene: 'real',
    fig: "条件、そしてその結果",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "もしそうだったら: si + imparfait", sub: "想像し、提案する",
    body: `
      <p class="lede"><b>仮定の</b>条件、つまり今は事実でない、またはありそうにないものは、${fr('si')}のあとに<b>imparfait</b>を取り、結果の部分に<b>conditionnel présent</b>を取ります。${fr('si')}そのもののあとに条件法は決して置きません。</p>
      <p>図のレバーは、1つの文を現実から仮定へ切り替えます。先に条件が変わり、そのあとに結果が変わります:</p>
      <table class="data">${M.HYPO.map(h => `<tr><td lang="fr">${h.words.join(' ')}</td><td>${h.mood}</td><td>${h.en}</td></tr>`).join('')}</table>
      <p>事実は変わっていません。変わったのは、話し手のそれの見方です。最初の文は、バスを増やすことを現実の可能性として扱い、2つ目の文は、市にはないものとして扱っています。</p>
      <ul>
        <li><b>imparfait</b>: 現在形の${fr('nous')}の形から${fr('-ons')}を除き、${fr("-ais, -ais, -ait, -ions, -iez, -aient")}をつけます(${fr("nous avons → j’avais")}、${fr("nous finissons → je finissais")})。不規則なのは${fr('être')}だけです: ${fr('j’étais')}。</li>
        <li><b>conditionnel</b>: 未来形の語幹に、同じ語尾をつけます(${fr("laisser → je laisserais")}、${fr("avoir → j’aurais")}、${fr("être → je serais")}、${fr("faire → je ferais")}、${fr("pouvoir → je pourrais")})。</li>
      </ul>
      <p>エッセイでは、仮定は提案するときの自然な形です: ${fr("Si les villes développaient les transports en commun, personne n’aurait besoin de sa voiture.")} これは、言語コントロールの項目が注目する構文でもあります。</p>`,
    cam: { target: [ST.hypo - 1, 0.6, 0.4], az: 0, el: 40, dist: 66 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "1つのレバー: 現実か仮定か",
  },
  {
    kicker: '6.7 · unreal past conditions', title: "もしそうだったなら: si + plus-que-parfait", sub: "conditionnel passé: 後悔と後知恵のために",
    body: `
      <p class="lede">起こらなかった過去についての条件は、${fr('si')}のあとに<b>plus-que-parfait</b>を取り、結果の部分に<b>conditionnel passé</b>を取ります: ${fr(M.PAST.fr)}(${M.PAST.en})</p>
      <p>3つのパターンを並べて:</p>
      <table class="data"><tr><th>条件</th><th>si のあと</th><th>結果の部分</th><th></th></tr>${M.SI.map(r => `<tr><td>${r.kind}</td><td lang="fr">${r.si}</td><td lang="fr">${r.res}</td><td lang="fr">${r.fr}</td></tr>`).join('')}</table>
      <p>conditionnel passé は、条件法の${fr('avoir')}または${fr('être')}に、過去分詞が続きます。複合過去で${fr('être')}を取る動詞は、ここでも取り、その過去分詞は主語に一致します。ボードは人称ごとに光ります:</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="fr">${v.inf}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="fr">${p}</td>${M.VERBS.map(v => `<td lang="fr">${M.condPast(v, r)}</td>`).join('')}</tr>`).join('')}</table>
      <p>plus-que-parfait は、助動詞の imparfait を使って同じように作ります: ${fr("si nous avions su")}、${fr("si elle était partie")}。過去の原因が現在の結果を持つときは、混ぜてもかまいません: ${fr("Si on avait planté ces arbres il y a vingt ans, il ferait moins chaud aujourd’hui.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'past',
    fig: "2つの動詞を、人称ごとに",
  },
  {
    kicker: '6.8 · cohesive devices', title: "接続詞", sub: "2つの考えのあいだの語",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. The essay’s organization row scores them directly.</p>
      <p>In the figure two clauses stay put and the connector between them (red) changes, and with it the relation:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="fr">${c.a} <b>${c.c}</b>${c.c.endsWith('’') ? '' : ' '}${c.b}</td><td>${c.rel}</td></tr>`).join('')}</table>
      <ul>
        <li>${fr("Cependant")}, ${fr('pourtant')} and ${fr('toutefois')} turn against what came before; ${fr("en revanche")} (in speech also ${fr("par contre")}) sets two things side by side.</li>
        <li>${fr("Bien que")} and ${fr('quoique')} always take the subjunctive, fact or not: ${fr("bien qu’il soit plus cher")} (although it is more expensive). ${fr("Même si")} takes the indicative: ${fr("même s’il est plus cher")}.</li>
        <li>For consequence: ${fr('donc')} inside the sentence, ${fr("par conséquent")} or ${fr("c’est pourquoi")} to open one. For sequence: ${fr("d’abord, ensuite, enfin")}; to conclude: ${fr("en conclusion, en somme")}; to give an example: ${fr("par exemple, autrement dit")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${fr("de plus")} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.4], az: 0, el: 42, dist: 54 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "同じ節、違う関係",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "課題文と3つの資料", sub: "音声、記事、グラフ",
    body: `
      <p class="lede">論述エッセイ(試験の15%、10点、55分)は、1つの問いと、異なる見方をする3つの資料(1つは2回聞く音声)を出します。立場を取り、3つすべてを使って擁護します。</p>
      <p>指示は毎年同じ文で始まります: ${fr(M.INSTR)} Atlas のために書かれた、完全な練習課題です(この都市とその数字は架空です):</p>
      <p lang="fr"><b>${M.PROMPT}</b></p>
      <p><b>資料1</b>、${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, "資料1を聞く", 'report', M.LANG, 2)}
      <p><b>資料2</b>、${M.SOURCES[1].name}:</p>
      <blockquote lang="fr">${M.ESSAY_ARTICLE}</blockquote>
      <p><b>資料3</b>、${M.SOURCES[2].name}:</p>
      ${chart}
      <p>立場を選ぶ前に、3つすべてを読み、それぞれが何のためにあるのかを書き留めましょう。音声は声(パン屋、医者、年配の住民)を与え、記事は反論を、グラフは両方を試す数字を与えます。</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "3つの資料を配る",
  },
  {
    kicker: '6.10 · claims and evidence', title: "主張を資料に結びつける", sub: "すべての資料を使い、すべての主張を裏づける",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="fr">${c.fr}</td><td>${c.srcs.map(x => `Source ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in French: ${fr("selon la Source 3, …")}; ${fr("comme l’affirme l’auteur de l’article, …")}; ${fr("le reportage (Source 1) montre que…")}; a short quotation in ${fr('« … »')} or a paraphrase. The CED allows citing by title, author or source number.</p>
      <p>Then turn the claims into a position: ${fr(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "各主張を、その根拠に結びつける",
  },
  {
    kicker: '6.11 · organizing the essay', title: "段落ごとのエッセイ", sub: "完成した最終稿の例",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="fr">${p.fr}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${fr("à condition de…")}), which the scoring notes allow; every body paragraph opens with its claim and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${fr("certes… cependant…")}); the conclusion ends on a hypothetical (${fr("Si les villes développaient…, personne ne devrait…")}).</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "5つの段落を並べる",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "エッセイの採点のされ方", sub: `${M.TOTAL}点を5つの行で`,
    body: `
      <p class="lede">The Argumentative Essay is scored on five rows. The board raises each row to its points:</p>
      <table class="data">${M.RUBRIC.map(r => `<tr><td>${r.row}</td><td>${r.name}</td><td>${r.pts}</td><td>${r.need}</td></tr>`).join('')}</table>
      <p>Scoring notes from the CED that change how you write:</p>
      <ul>
        <li>A qualified or conditional position (‘it depends…’) can earn the position point, as long as it directly responds to the prompt.</li>
        <li>A response in English earns no position point, and one mostly in English earns no language-control points.</li>
        <li>Language copied straight from the sources, without paraphrase or summary, earns no language-control points: quote briefly, then say it in your own words.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written French, counts: accents (${fr("à, où, déjà, très, forêt")}), the space before ${fr(': ; ? !')} and inside ${fr('« »')}, and lower case for days, months, languages and adjectives of nationality (${fr("le lundi, en mai, le français, une ville française")}), but a capital for the people (${fr("les Français, les Québécois")}). Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "5つの行、10点",
  },
  {
    kicker: "試験 · 論述エッセイ", title: "55分", sub: "カウントダウン、2回の聞き取り、計画、執筆、見直し",
    body: `
      <p class="lede">試験では、エッセイに${M.MINUTES}分あります。音声が流れる前に、${M.COUNTDOWN}分のカウントダウンが表示されます。待つあいだに、課題文と2つの文章資料を読みます(${fr("Lisez les instructions, le sujet de l’essai et les sources écrites en attendant le début de l’audio.")})。</p>
      <p>図は、おすすめの計画に沿って時計を進めます(この配分は Atlas のもの。カウントダウンだけがCollege Boardのものです):</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} min</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>カウントダウンのあいだに、各文章資料の中で、使えそうな事実を1つと、答えなければならない事実を1つ、線を引いておきましょう。</li>
        <li>2回の聞き取りは、レポートのページと同じように使います。まず大意、次に細部と話し手の態度です。</li>
        <li>書く前に紙で計画しましょう。立場は1文で、3つの主張、それぞれの資料、譲歩を1つ。</li>
        <li>最初からフランス語で書きましょう。英語から訳すと時間がかかり、言語コントロールの項目に表れます。</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "計画に沿って進む時計",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "紙のレリーフで見る大西洋世界: ヨーロッパ、アフリカ、南北アメリカ。", facts: () => [["留められた場所", `${M.PLACES.length}`]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.fr} (${p.en}): ${p.what}.`, facts: () => [['where', p.where]] }])),
  plays: { text: "時間軸に沿った録音。2回再生されます: 1回目(青)は大意、2回目(赤)は細部と態度のため。", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "2回目" : "1回目"]]; } },
  radio: { text: "音声レポート: サヘルの村とその菜園(Atlas のために書かれたもの。セネガルの声)。", facts: () => [['lines', `${M.REPORT.length}`]] },
  times: { text: "各地区から中心部までの所要時間(分)。路面電車の前(紙)と後(青)(仮想)。", facts: () => M.COMMUTE.map(r => [r.q, `${r.before} → ${r.after}`]) },
  left: { text: "Les Hauts-de-Brune: 駅がないので、ほとんど変化なし。記事の苦情を、1つの数字で。", facts: () => { const r = M.COMMUTE.find(x => !x.tram); return [[r.q, `${r.before} → ${r.after} min`]]; } },
  tram: { text: "北の地区と鉄道駅を結ぶ路面電車の路線。", facts: () => [['stations', `${M.STATIONS}`]] },
  ties: { text: "記事の各主張を、それを裏づけるグラフの行に結びつける。", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "知らない語(赤)とその手がかり(青): どれだけ続くか、何を引き起こすか。", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? M.CONTEXT.en : '…']]; } },
  realsi: { text: "現実の条件: si + présent、そして futur。起こるかもしれない。", facts: () => [['', M.REAL.en]] },
  hyposi: { text: "同じ文を、現実か仮定かで: si + imparfait、そして conditionnel。", facts: s => { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return [['now', h.words.join(' ')], ['', h.mood]]; } },
  lever: { text: "話し手の選択: 条件を、ありうるものとして扱うか、そうではないものとして扱うか。", facts: () => [['real', "si + présent"], ['hypothetical', "si + imparfait"]] },
  conj: { text: "conditionnel passé: 条件法の avoir または être に、過去分詞が続く(être のときは一致する)。", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], M.VERBS.map(v => M.condPast(v, k)).join(' · ')]]; } },
  connector: { text: "2つの節のあいだの接続表現: 変えれば、関係が変わる。", facts: s => { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return [[c.c, c.rel]]; } },
  prompt: { text: "エッセイの問い: それについて立場を取る。", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "3つの資料: 音声レポート(2回聞く)、意見記事、グラフ。", facts: () => M.SOURCES.map(s => [s.fr, s.name]) },
  claimties: { text: "3つの主張。それぞれが、それを支える資料に結びつく。どの資料も少なくとも1回は使われている。", facts: () => M.CLAIMS.map(c => [c.fr, c.srcs.join(' + ')]) },
  paras: { text: "エッセイの5つの段落を、順に。", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `採点ガイドラインの5つの行、合計${M.TOTAL}点。`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `${M.MINUTES}分: ${M.COUNTDOWN}分のカウントダウン、そして、おすすめの計画。`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "時計の位置。", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
