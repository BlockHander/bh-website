// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the report, the article, the worked essay and its
// sources) is written for Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const commute = `<table class="data"><tr><th lang="es">barrio</th><th lang="es">antes (min)</th><th lang="es">después (min)</th><th lang="es">estación</th></tr>${M.COMMUTE.map(r => `<tr><td lang="es">${r.barrio}</td><td>${r.before}</td><td>${r.after}</td><td lang="es">${r.cable ? 'sí' : 'no'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="es">Almedina</th><th lang="es">antes del cierre</th><th lang="es">dos años después</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="es">${k}</td><td>${a.toLocaleString('es-ES')}</td><td>${b.toLocaleString('es-ES')}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第6章", title: "グローバルな文脈", sub: "自然界、変化、そして論述エッセイ",
    body: `
      <p class="lede">最後の単元は、世界の大きな問い（気候、交通、歴史、政策）がスペイン語圏の共同体にどう届くのか、そして人々がそれにどう取り組むのかを問います。</p>
      <p>本質的な問い：${es("¿Cómo afectan los fenómenos globales a las comunidades hispanohablantes?")} と ${es("¿Qué papel desempeñan los individuos en la comprensión y respuesta a los fenómenos globales?")}（地球規模の現象はスペイン語圏の共同体にどう影響し、それを理解して対応するうえで、個人はどんな役割を果たすのか？）</p>
      <p>図は自然界の6つの場所にピンを立て、それぞれをその場所がある国とともに光らせます：</p>
      <ul>${M.PLACES.map(p => `<li>${es(p.es)}: ${p.what}.</li>`).join('')}</ul>
      <p>この単元で推奨される文脈は、グローバルなコミュニケーション、自然界、歴史、政策と計画、交通です。ここはこの科目の総仕上げでもあり、解釈に関するすべての学習目標と、<b>論証エッセイ</b>が採点するすべての技能を練習します。この章の後半では、一つのエッセイを、資料から最終稿までかけて組み立てます。</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'p0', look: {}, scene: 'map',
    fig: "6つの場所、6つの国",
  },
  {
    kicker: '6.1 · audio report', title: "2度聞く音声レポート", sub: "まず大意、次に細部と態度",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas, in Bolivian voices (the village is hypothetical):</p>
      ${say(M.REPORT, "レポートを聞く", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map(p => `<li><b>${p.name}</b>(図では${p.name === 'first play' ? 'blue' : 'red'}): ${p.listen}。${p.notes.map(es).join(', ')}のようなメモ。</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${es("No podemos devolver el hielo a la montaña. Pero sí podemos decidir cómo vivir sin él.")} The tone is not despair but resolve: loss accepted, action chosen.</p>
      <p>Note-taking that works in Spanish: abbreviate (${es('q')} for ${es('que')}, ${es('x')} for ${es('por')}), write numbers as digits, and mark each speaker’s attitude with one word.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "2回の聞き取り、2種類のメモ",
  },
  {
    kicker: '6.2 · article and chart', title: "記事とグラフ", sub: "ロープウェイを、言葉と数字で",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Cable cars as mass transit are real in Spanish-speaking cities: Medellín’s Metrocable has carried commuters since 2004 and La Paz’s Mi Teleférico since 2014. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives minutes from four barrios to the center:</p>
      ${commute}
      <p>The figure draws each barrio’s time before (paper) and after (blue), and the cabin climbing behind. One bar barely moves: La Quebrada (red), the barrio without a station. The chart shows a gap the article only reports as a complaint in its last line.</p>`,
    cam: { target: [ST.cable, 2.8, -1], az: -10, el: 18, dist: 56 }, lit: 'left', look: {}, scene: 'cable',
    fig: "ロープウェーが届かなかった地区",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "2つの資料を結びつける", sub: "記事の主張と、グラフの数字",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${es("Según el artículo y el gráfico, …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="es">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone. ${es("Los barrios con estación tardan aproximadamente la mitad, pero La Quebrada casi no mejoró: por eso sus vecinos se quejan.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${es("el teleférico redujo la contaminación")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 40 }, lit: 'ties', look: {}, scene: 'link',
    fig: "それぞれの主張を、その数字に結びつける",
  },
  {
    kicker: '6.4 · words in context', title: "知らない言葉", sub: "文に定義させる",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${es(M.CONTEXT.words.join(' ').replace(' ,', ','))} The figure lights the clues (blue) around the unknown word (red): ${es("meses de")} says it lasts a long time, and ${es("racionar el agua")} says what it causes. A long period that forces water rationing: <b>${M.CONTEXT.en}</b>.</p>
      <p>Clues to look for:</p>
      <ul>
        <li><b>Cause and effect</b>: ${es("por eso, por lo tanto, así que")} link the word to what it does.</li>
        <li><b>Contrast</b>: ${es("pero, sino, en cambio")} tell you it means the opposite of something you know.</li>
        <li><b>Word parts</b>: ${es('des-')} (undo: ${es('deshacer')}), ${es('-ero/-era')} (a person or container: ${es('panadero')}), ${es('-dad')} (an abstract noun: ${es("ciudad, libertad")}), ${es('em-/en-')} + adjective (to become: ${es('empeorar')}, to get worse).</li>
        <li><b>Cognates, with care</b>: ${es('contaminación')} is pollution, but ${es('éxito')} is success, ${es('embarazada')} is pregnant, and ${es('actual')} means current.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 66 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "語のまわりの手がかり",
  },
  {
    kicker: '6.5 · real conditions', title: "起こりうる場合：si + 現在形", sub: "実現しうる条件",
    body: `
      <p class="lede">議論は条件で進みます。これをすれば、あれが起こる。スペイン語は、${es('si')} のあとの時制で、条件がどれだけ起こりやすいかを示します。</p>
      <p><b>現実の</b>条件、つまり起こりうる条件は、${es('si')} のあとに現在形を取り、結果は未来形（または命令、現在形）になります：${es(M.REAL.words.join(' '))}（${M.REAL.en}）図では、条件（青）が立ち上がり、結果（赤）がそれに続きます。</p>
      <ul>
        <li>${es("Si el gobierno invierte en trenes, bajarán las emisiones.")}（未来）</li>
        <li>${es("Si ves basura en la playa, recógela.")}（命令）</li>
        <li>${es("Si llueve, el río crece.")}（現在：いつも起こること）</li>
      </ul>
      <p>${es('si')} のすぐあとに、未来形や接続法現在を置いてはいけません：${es("si lloverá")} と ${es("si llueva")} はどちらも誤りです。エッセイでは、現実の条件が、擁護できる予測を作ります：${es("Si las ciudades cierran el centro, el aire mejorará.")}</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'realsi', look: {}, scene: 'real',
    fig: "条件、そしてその結果",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "そうだったなら：si + 接続法過去", sub: "想像する、提案する、悔やむ",
    body: `
      <p class="lede"><b>仮定の</b>条件、つまり今は真でない、またはありそうにない条件は、${es('si')} のあとに接続法過去を取り、結果は条件法になります。</p>
      <p>図のレバーは、一つの文を現実から仮定へ切り替えます。まず条件が変わり、次に結果が変わります：</p>
      <table class="data">${M.HYPO.map(h => `<tr><td lang="es">${h.words.join(' ')}</td><td>${h.mood}</td><td>${h.en}</td></tr>`).join('')}</table>
      <p>事実は変わっていません。変わったのは、それに対する話し手の見方です。1つ目の文はバスを増やすことを現実の可能性として扱い、2つ目はそれを、その都市にはないものとして扱っています。</p>
      <p>起こらなかった過去についての条件は、接続法過去完了を取り、たいていは条件法完了になります：${es(M.PAST.es)}（${M.PAST.en}）</p>
      <p>エッセイでは、仮定は提案をするときの自然な形です：${es("Si las ciudades ampliaran el transporte público, nadie necesitaría el coche.")} これは、言語運用の項目が注目する構造でもあります。</p>`,
    cam: { target: [ST.hypo - 1, 0.6, 0.4], az: 0, el: 40, dist: 66 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "1つのレバー: 現実か仮定か",
  },
  {
    kicker: '6.7 · the imperfect subjunctive', title: "接続法半過去", sub: "すべての動詞に共通する一つの規則",
    body: `
      <p class="lede">接続法過去には、それ自体の不規則動詞はありません。点過去の不規則性を借りています。</p>
      <p>点過去の ${es('ellos')} の形を取り、${es('-ron')} を取り除いて、${es("-ra, -ras, -ra, -ramos, -rais, -ran")} を加えます。${es('nosotros')} の形にはアクセント記号が付きます。ボードは人称を一つずつ光らせます：</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="es">${v.inf} (${v.pret})</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="es">${p}</td>${M.VERBS.map(v => `<td lang="es">${M.imperf(v, r)}</td>`).join('')}</tr>`).join('')}</table>
      <p>もう一組の語尾（${es("-se, -ses, -se, -semos, -seis, -sen")}：${es("hablase, tuviese")}）も同じ意味で、スペインや書き言葉でよく使われます。</p>
      <p>${es('si')} 以外に現れる場所：</p>
      <ul>${M.TRIGGERS.map(([w, e]) => `<li>${w}: ${es(e)}</li>`).join('')}</ul>`,
    cam: { target: [ST.imperf, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'conj', look: {}, scene: 'imperf',
    fig: "3つの動詞を、人称ごとに",
  },
  {
    kicker: '6.8 · cohesive devices', title: "接続詞", sub: "2つの考えのあいだの語",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. The essay’s organization row scores them directly.</p>
      <p>In the figure two clauses stay put and the connector between them (red) changes, and with it the relation:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="es">${c.a} <b>${c.c}</b> ${c.b}</td><td>${c.rel}</td></tr>`).join('')}</table>
      <ul>
        <li>${es("Sin embargo")} and ${es("no obstante")} turn against what came before; ${es("en cambio")} sets two things side by side.</li>
        <li>${es("Aunque")} takes the indicative for a fact (${es("aunque cuesta más")}: it does cost more) and the subjunctive for a possibility or a point conceded without accepting it (${es("aunque cueste más")}: even if it costs more).</li>
        <li>For sequence: ${es("en primer lugar, en segundo lugar, por último")}; to conclude: ${es("en conclusión, en resumen")}; to give an example: ${es("por ejemplo, es decir")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${es('además')} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.4], az: 0, el: 42, dist: 54 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "同じ節、違う関係",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "課題文と3つの資料", sub: "音声、記事、グラフ",
    body: `
      <p class="lede">論証エッセイ（試験の15%、10点、55分）は、一つの問いと、異なる見方をとる3つの資料（うち1つは2回聞く音声）を与えます。立場を決め、3つすべてを使って擁護します。</p>
      <p>Atlas のために書かれた、本番形式の練習課題です（都市とその数字は架空です）：</p>
      <p lang="es"><b>${M.PROMPT}</b></p>
      <p><b>Fuente 1</b>、${M.SOURCES[0].name}：</p>
      ${say(M.ESSAY_AUDIO, "Fuente 1 を聞く", 'report', M.LANG, 2)}
      <p><b>Fuente 2</b>、${M.SOURCES[1].name}：</p>
      <blockquote lang="es">${M.ESSAY_ARTICLE}</blockquote>
      <p><b>Fuente 3</b>、${M.SOURCES[2].name}：</p>
      ${chart}
      <p>立場を選ぶ前に3つすべてを読み、それぞれが何のためにあるのかを押さえましょう。音声は声（店主、医師、年配の住民）を、記事は反論を、グラフは両方を試す数字を与えます。</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "3つの資料を配る",
  },
  {
    kicker: '6.10 · claims and evidence', title: "主張を資料に結びつける", sub: "すべての資料を使い、すべての主張を裏づける",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="es">${c.es}</td><td>${c.srcs.map(x => `Fuente ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in Spanish: ${es("según la Fuente 3, …")}; ${es("como afirma el autor del artículo, …")}; ${es("el reportaje (Fuente 1) muestra que…")}; a short quotation in ${es('« »')} or a paraphrase. The CED allows citing by number, title or author.</p>
      <p>Then turn the claims into a position: ${es(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "各主張を、その根拠に結びつける",
  },
  {
    kicker: '6.11 · organizing the essay', title: "段落ごとのエッセイ", sub: "完成した最終稿の例",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="es">${p.es}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${es("siempre que…")}), which the scoring notes allow; every body paragraph opens with its claim and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${es("es cierto… no obstante…")}); the conclusion ends on a hypothetical (${es("Si las ciudades ampliaran…, nadie tendría…")}).</p>`,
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
        <li>A qualified or conditional position (‘it depends…’) can earn the position point, as long as it responds directly to the prompt.</li>
        <li>Responses mostly in English earn no points in language control, and a response in English earns no position point.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written Spanish, counts: accents (${es("está, más, también")}), opening marks (${es('¿…? ¡…!')}), lower case for days, months, languages and nationalities (${es("el lunes, en mayo, el español, los mexicanos")}). Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "5つの行、10点",
  },
  {
    kicker: "試験 · 論述エッセイ", title: "55分", sub: "カウントダウン、2回の聞き取り、計画、執筆、見直し",
    body: `
      <p class="lede">試験では、エッセイの時間は ${M.MINUTES} 分です。音声が流れる前に ${M.COUNTDOWN} 分のカウントダウンが表示されます。待つあいだに、課題と2つの文章資料を読みましょう。</p>
      <p>図では、時計が提案する進め方に沿って進みます（分け方は Atlas のもので、カウントダウンだけが College Board のものです）：</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} min</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>カウントダウン中に、各文章資料で、使えそうな事実を一つと、答えなければならない点を一つ、線で示します。</li>
        <li>2回の再生は、報道のページと同じように使います。まず概要、次に詳細と話し手の態度です。</li>
        <li>書く前に紙で計画します：立場を一文で、3つの主張、それぞれの資料、一つの譲歩。</li>
        <li>最初からスペイン語で書きましょう。英語から訳すと時間がかかり、言語運用の項目に表れます。</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "計画に沿って進む時計",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "紙のレリーフで見る大西洋世界: ヨーロッパ、アフリカ、南北アメリカ。", facts: () => [["留められた場所", `${M.PLACES.length}`]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.es} (${p.en}): ${p.what}.`, facts: () => [['country', p.has.join(' and ')]] }])),
  plays: { text: "時間軸に沿った録音。2回再生されます: 1回目(青)は大意、2回目(赤)は細部と態度のため。", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "2回目" : 'first play']]; } },
  radio: { text: "音声報道：水を氷河に頼っていた村（Atlas のために書かれたもの。ボリビアの声）。", facts: () => [['lines', `${M.REPORT.length}`]] },
  times: { text: "ロープウェーの導入前（紙）と導入後（青）の、各地区から中心部までの所要時間（分）（架空）。", facts: () => M.COMMUTE.map(r => [r.barrio, `${r.before} → ${r.after}`]) },
  left: { text: "ラ・ケブラダ：駅がないので、ほとんど変化なし。記事の苦情を、数字にしたもの。", facts: () => { const r = M.COMMUTE.find(x => !x.cable); return [[r.barrio, `${r.before} → ${r.after} min`]]; } },
  cable: { text: "ロープウェー：山腹の地区と地下鉄を結ぶ4つの駅。", facts: () => [['stations', '4']] },
  ties: { text: "記事の各主張を、それを裏づけるグラフの行に結びつける。", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "知らない語(赤)とその手がかり(青): どれだけ続くか、何を引き起こすか。", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? M.CONTEXT.en : '…']]; } },
  realsi: { text: "現実の条件：si + 現在形、続いて未来形。起こりうる。", facts: () => [['', M.REAL.en]] },
  hyposi: { text: "同じ文を、現実か仮定かで：si + 接続法過去、続いて条件法。", facts: s => { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return [['now', h.words.join(' ')], ['', h.mood]]; } },
  lever: { text: "話し手の選択: 条件を、ありうるものとして扱うか、そうではないものとして扱うか。", facts: () => [['real', "si + 現在形"], ['hypothetical', "si + 接続法過去"]] },
  conj: { text: "接続法過去：点過去の ellos の形から -ron を取り、-ra を付ける。", facts: s => { const k = M.turn(s, 'imperf', 6).k; return [[M.PERSONS[k], M.VERBS.map(v => M.imperf(v, k)).join(' · ')]]; } },
  connector: { text: "2つの節のあいだの接続表現: 変えれば、関係が変わる。", facts: s => { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return [[c.c, c.rel]]; } },
  prompt: { text: "エッセイの問い: それについて立場を取る。", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "3つの資料: 音声レポート(2回聞く)、意見記事、グラフ。", facts: () => M.SOURCES.map(s => [s.es, s.name]) },
  claimties: { text: "3つの主張。それぞれが、それを支える資料に結びつく。どの資料も少なくとも1回は使われている。", facts: () => M.CLAIMS.map(c => [c.es, c.srcs.join(' + ')]) },
  paras: { text: "エッセイの5つの段落を、順に。", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `採点ガイドラインの5つの行、合計${M.TOTAL}点。`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `${M.MINUTES}分: ${M.COUNTDOWN}分のカウントダウン、そして、おすすめの計画。`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "時計の位置。", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
