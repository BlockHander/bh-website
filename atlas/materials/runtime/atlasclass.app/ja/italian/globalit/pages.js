// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (the report, the article, the essay and its sources) is written for
// Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen() (site/js/speech.js). Every
// number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted. The figures for Italian
// emigration (about 14 million departures between 1876 and 1915, the peak years of the great emigration) are ISTAT's
// historical series as the Fondazione Migrantes summarises them.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const commute = `<table class="data"><tr><th lang="it">quartiere</th><th lang="it">prima (min)</th><th lang="it">dopo (min)</th><th lang="it">stazione</th></tr>${M.COMMUTE.map(r => `<tr><td lang="it">${r.quarter}</td><td>${r.before}</td><td>${r.after}</td><td lang="it">${r.cable ? 'sì' : 'no'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="it">Valdora</th><th lang="it">prima della chiusura</th><th lang="it">due anni dopo</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="it">${k}</td><td>${a.toLocaleString('it-IT')}</td><td>${b.toLocaleString('it-IT')}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第6章", title: "グローバルな文脈", sub: "自然界、変化、そして論述エッセイ",
    body: `
      <p class="lede">最後の単元は、世界の大きな問い（気候、交通、歴史、政策）がイタリア語圏の共同体にどう届くか、そして人々がそれにどう対処するかを問います。</p>
      <p>この単元の本質的な問い：${it("In che modo i fenomeni globali incidono sulle comunità italofone?")} と ${it("Qual è il ruolo degli individui nella comprensione e nella risposta ai fenomeni globali?")}（世界的な現象はイタリア語圏の共同体にどう影響し、それを理解し対応するうえで個人はどんな役割を果たすか。）</p>
      <p>この図は6つの場所に印をつけ、それぞれをそれを擁する国とともに光らせます。3つはイタリアの自然界、1つはスイスと共有するもの、2つは大洋の向こうにあります。イタリアの歴史は、旅立ちの歴史でもあるからです。1870年代から第一次世界大戦までの大移民で、約14百万人のイタリア人が国を離れ、その多くがアルゼンチン、ブラジル、アメリカへ向かいました。</p>
      <ul>${M.PLACES.map(p => `<li>${it(p.it)}: ${p.what}.</li>`).join('')}</ul>
      <p>この単元で薦められる文脈は、グローバルなコミュニケーション、自然界、歴史、政策と計画、交通です。ここはこの科目の総仕上げでもあり、解釈にかかわるすべての学習目標と、<b>論証的小論文</b>が採点するすべてのスキルを練習します。この章の後半は、資料から最終稿まで、1編の小論文を組み立てます。</p>`,
    cam: { target: [ST.map + 2.2, 0, 0.6], az: 0, el: 64, dist: 104 }, lit: 'p0', look: {}, scene: 'map',
    fig: "国内外の6つの場所",
  },
  {
    kicker: '6.1 · audio report', title: "2度聞く音声レポート", sub: "まず大意、次に細部と態度",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas on Venice and the ${it("acqua alta")}, the high tides that flood the city (the speaker is hypothetical; the MOSE flood barriers are real and were first raised in 2020):</p>
      ${say(M.REPORT, "レポートを聞く", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map(p => `<li><b>${p.name}</b>(図では${p.name === 'first play' ? 'blue' : 'red'}): ${p.listen}。${p.notes.map(it).join(', ')}のようなメモ。</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${it("Non possiamo fermare il mare. Possiamo però imparare a convivere con lui.")} The tone is neither alarm nor denial but calm realism.</p>
      <p>Note-taking that works in Italian: abbreviate (${it('cmq')} for ${it('comunque')}, ${it('x')} for ${it('per')}, ${it('xché')} for ${it('perché')}), write numbers as digits, and mark each speaker’s attitude with one word.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "2回の聞き取り、2種類のメモ",
  },
  {
    kicker: '6.2 · article and chart', title: "記事とグラフ", sub: "ロープウェイを、言葉と数字で",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Hillside cities climb by cable: Genoa’s funiculars and lifts are part of its public transport. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives minutes from four quarters to the centre:</p>
      ${commute}
      <p>The figure draws each quarter’s time before (paper) and after (blue), and the cabin climbing behind. One bar barely moves: ${M.COMMUTE.find(r => !r.cable).quarter} (red), the quarter without a station. The chart shows a gap the article only reports as a complaint in its last line.</p>`,
    cam: { target: [ST.cable, 2.8, -1], az: -10, el: 18, dist: 56 }, lit: 'left', look: {}, scene: 'cable',
    fig: "ロープウェイが通らなかった地区",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "2つの資料を結びつける", sub: "記事の主張と、グラフの数字",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${it("Secondo l’articolo e il grafico, …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="it">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone. ${it("I quartieri con la stazione ci mettono circa la metà del tempo, ma La Valletta è quasi rimasta com’era: per questo i suoi abitanti si lamentano.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${it("la funivia ha ridotto l’inquinamento")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 40 }, lit: 'ties', look: {}, scene: 'link',
    fig: "それぞれの主張を、その数字に結びつける",
  },
  {
    kicker: '6.4 · words in context', title: "知らない言葉", sub: "文に定義させる",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${it(M.CONTEXT.words.join(' ').replace(' ,', ','))} The figure lights the clues (blue) around the unknown word (red): ${it("mesi di")} says it lasts a long time, and ${it("razionare l’acqua")} says what it causes. A long period that forces water rationing: <b>${M.CONTEXT.en}</b>.</p>
      <p>Clues to look for:</p>
      <ul>
        <li><b>Cause and effect</b>: ${it("perciò, quindi, così")} link the word to what it does.</li>
        <li><b>Contrast</b>: ${it("ma, bensì, invece")} tell you it means the opposite of something you know.</li>
        <li><b>Word parts</b>: ${it('s-')} or ${it('dis-')} (undo: ${it("scaricare, disfare")}), ${it('-aio')} (a trade: ${it("il fornaio")}), ${it('-tà')} (an abstract noun: ${it("città, libertà")}), ${it("a-, in-")} + adjective + ${it('-ire')} (to become: ${it("peggiorare, invecchiare")}).</li>
        <li><b>Cognates, with care</b>: ${it('l’inquinamento')} is pollution, but ${it('attuale')} means current and ${it("la fabbrica")} is a factory.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 66 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "語のまわりの手がかり",
  },
  {
    kicker: '6.5 · real conditions', title: "そうなるなら：se ＋ 現在形", sub: "実現しうる条件",
    body: `
      <p class="lede">議論は条件の上に成り立ちます。これをすれば、それが続く。イタリア語は、${it('se')}（${it("il periodo ipotetico")}）の後の時制で、その条件がどれくらいありうるかを示します。</p>
      <p>起こりうる<b>現実的な</b>条件は、${it('se')} の後に現在形（または未来形）をとり、結果には未来形、命令、または現在形をとります：${it(M.REAL.words.join(' '))}（${M.REAL.en}）図では、条件（青）が立ち上がり、結果（赤）がそれに続きます。</p>
      <ul>
        <li>${it("Se il governo investe nei treni, le emissioni diminuiranno.")}（未来形）</li>
        <li>${it("Se vedi della plastica sulla spiaggia, raccoglila.")}（命令）</li>
        <li>${it("Se piove, il fiume cresce.")}（現在形：いつも起こること）</li>
      </ul>
      <p>イタリア語は、両側に未来形を置くこともあります：${it("Se pioverà, annulleremo la gita.")} けっしてしないのは、${it('se')} の後に条件法を置くことです：${it("se pioverebbe")} は典型的な誤りです。小論文では、現実的な条件が、あなたが擁護できる予測をつくります：${it("Se le città chiudono il centro, l’aria migliorerà.")}</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'realsi', look: {}, scene: 'real',
    fig: "条件、そしてその結果",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "もしそうだったら：se ＋ 接続法半過去", sub: "想像する、提案する、悔やむ",
    body: `
      <p class="lede">今は成り立たない、またはありそうもない<b>仮定の</b>条件は、${it('se')} の後に接続法半過去（${it("congiuntivo imperfetto")}）をとり、結果には条件法をとります。</p>
      <p>図のレバーは、1つの文を現実から仮定へと切り替えます。まず条件が変わり、次に結果が変わります。</p>
      <table class="data">${M.HYPO.map(h => `<tr><td lang="it">${h.words.join(' ')}</td><td>${h.mood}</td><td>${h.en}</td></tr>`).join('')}</table>
      <p>事実は変わっていません。変わったのは、話し手のそれに対する見方です。1つ目の文はバスが増えることを現実の可能性として扱い、2つ目はその都市にないものとして扱っています。</p>
      <p>起こらなかった過去についての条件は、接続法大過去をとり、結果には条件法（現在か過去）をとります：${it(M.PAST.it)}（${M.PAST.en}）</p>
      <p>小論文では、仮定は提案をするための自然な方法です：${it("Se le città potenziassero i mezzi pubblici, nessuno avrebbe bisogno dell’auto.")} 言語運用の行が目を留める構造でもあります。</p>`,
    cam: { target: [ST.hypo - 1, 0.6, 0.4], az: 0, el: 40, dist: 66 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "1つのレバー: 現実か仮定か",
  },
  {
    kicker: '6.7 · the imperfect subjunctive', title: "接続法半過去", sub: "ほとんどすべての動詞に使える一つの規則",
    body: `
      <p class="lede">接続法半過去は imperfetto をもとにつくるので、独自の不規則動詞はごくわずかです。</p>
      <p>${it('imperfetto')} の語幹（${it("parla-vo, ave-vo, dormi-vo")}）をとり、${it("-ssi, -ssi, -sse, -ssimo, -ste, -ssero")} を加えます。この表は、一人称ずつ光ります。</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="it">${v.inf}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="it">${p}</td>${M.VERBS.map(v => `<td lang="it">${M.imperf(v, r)}</td>`).join('')}</tr>`).join('')}</table>
      <p>長い imperfetto の語幹をもつ動詞は、それを保ちます：${it("fare → facevo → facessi")}、${it("dire → dicevo → dicessi")}、${it("bere → bevevo → bevessi")}。本当の不規則動詞は少数です：${it("essere → fossi")}、${it("dare → dessi")}、${it("stare → stessi")}。</p>
      <p>${it('se')} のほかに現れる場面：</p>
      <ul>${M.TRIGGERS.map(([w, e]) => `<li>${w}: ${it(e)}</li>`).join('')}</ul>`,
    cam: { target: [ST.imperf, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'conj', look: {}, scene: 'imperf',
    fig: "3つの動詞を、人称ごとに",
  },
  {
    kicker: '6.8 · cohesive devices', title: "接続詞", sub: "2つの考えのあいだの語",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. The essay’s organization row scores them directly.</p>
      <p>In the figure two clauses stay put and the connector between them (red) changes, and with it the relation:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="it">${c.a} <b>${c.c}</b> ${c.b}</td><td>${c.rel}</td></tr>`).join('')}</table>
      <ul>
        <li>${it("Tuttavia")} and ${it('però')} turn against what came before; ${it('invece')} sets two things side by side.</li>
        <li>${it("Sebbene")}, ${it('benché')} and ${it('nonostante')} take the subjunctive (${it("sebbene costi di più")}); ${it("anche se")} takes the indicative (${it("anche se costa di più")}).</li>
        <li>For sequence: ${it("in primo luogo, in secondo luogo, infine")}; to conclude: ${it("in conclusione, insomma")}; to give an example: ${it("per esempio, cioè")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${it('inoltre')} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.4], az: 0, el: 42, dist: 54 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "同じ節、違う関係",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "課題文と3つの資料", sub: "音声、記事、グラフ",
    body: `
      <p class="lede">論証的小論文（試験の15%、10点、55分）は、1つの問いと、異なる見方をとる3つの資料（そのうち1つは2回聞く音声）を与えます。立場を取り、3つすべてを使って擁護します。</p>
      <p>試験どおりの固定された文言（CED 100ページ）による完全な練習課題で、Atlas のために書かれています（都市とその数字は架空です）。歴史的な中心部を閉鎖することはイタリアらしい問題で、イタリアのほとんどの都市には ${it('ZTL')}、${it("zona a traffico limitato")} があり、そこでは私有車に許可が必要です。</p>
      <p lang="it">${M.STABLE} <b>${M.PROMPT}</b></p>
      <p><b>Fonte 1</b>、${M.SOURCES[0].name}：</p>
      ${say(M.ESSAY_AUDIO, "Fonte 1 を聞く", 'report', M.LANG, 2)}
      <p><b>Fonte 2</b>、${M.SOURCES[1].name}：</p>
      <blockquote lang="it">${M.ESSAY_ARTICLE}</blockquote>
      <p><b>Fonte 3</b>、${M.SOURCES[2].name}：</p>
      ${chart}
      <p>立場を選ぶ前に3つすべてを読み、それぞれが何のためにあるかを記しておきましょう。音声は声（店主、医師、年配の住民）を、記事は反対意見を、グラフは両方を試す数字を与えます。</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "3つの資料を配る",
  },
  {
    kicker: '6.10 · claims and evidence', title: "主張を資料に結びつける", sub: "すべての資料を使い、すべての主張を裏づける",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="it">${c.it}</td><td lang="it">${c.srcs.map(x => `Fonte ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in Italian: ${it("secondo la Fonte 3, …")}; ${it("come afferma l’autore dell’articolo, …")}; ${it("il servizio (Fonte 1) mostra che…")}; a short quotation in ${it('« »')} or a paraphrase. The prompt allows citing by number, title or author.</p>
      <p>Then turn the claims into a position: ${it(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "各主張を、その根拠に結びつける",
  },
  {
    kicker: '6.11 · organizing the essay', title: "段落ごとのエッセイ", sub: "完成した最終稿の例",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="it">${p.it}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${it("a patto che…")}, followed by the subjunctive), which the scoring allows; every body paragraph opens with its claim and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${it("è vero… tuttavia…")}); the conclusion ends on a hypothetical (${it("Se le città potenziassero…, nessuno dovrebbe…")}).</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "5つの段落を並べる",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "エッセイの採点のされ方", sub: `${M.TOTAL}点を5つの行で`,
    body: `
      <p class="lede">The Argumentative Essay is scored on five rows. The board raises each row to its points:</p>
      <table class="data">${M.RUBRIC.map(r => `<tr><td>${r.row}</td><td>${r.name}</td><td>${r.pts}</td><td>${r.need}</td></tr>`).join('')}</table>
      <p>Two scoring notes change how you write:</p>
      <ul>
        <li>A qualified or conditional position (‘it depends…’) can earn the position point, as long as it responds directly to the prompt.</li>
        <li>A response in English earns no position point and nothing for language.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written Italian, counts: final accents (${it("città, perché, più")}), ${it('è')} against ${it('e')}, apostrophes (${it("un’amica, po’, qual è")}), small letters for days, months, languages and nationalities (${it("il lunedì, a maggio, l’italiano, gli argentini")}). Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "5つの行、10点",
  },
  {
    kicker: "試験 · 論述エッセイ", title: "55分", sub: "カウントダウン、2回の聞き取り、計画、執筆、見直し",
    body: `
      <p class="lede">試験では、小論文に ${M.MINUTES} 分あります。音声が流れる前に ${M.COUNTDOWN} 分のカウントダウンが表示されるので、その間に課題文と2つの文章資料を読みます。</p>
      <p>この図は、提案する計画（Atlas の配分で、カウントダウンだけがカレッジボードのもの）に沿って時計を進めます。</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} min</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>カウントダウンの間に、それぞれの文章資料で、使えそうな事実を1つと、答えなければならない事実を1つ、線で引いておきます。</li>
        <li>2回の聞き取りは、報告のページと同じように使います。まず大意、次に詳細と話し手の態度です。</li>
        <li>書く前に、紙の上で計画します。1文の立場、3つの主張、それぞれの資料、1つの譲歩です。</li>
        <li>最初からイタリア語で書きましょう。英語から訳すと時間がかかり、言語運用の行にも表れます。</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "計画に沿って進む時計",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "紙の浮き彫りで表したヨーロッパとアメリカ大陸：イタリアと、イタリアからの移民が定住した国々。", facts: () => [["留められた場所", `${M.PLACES.length}`]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.it} (${p.en}): ${p.what}.`, facts: () => [['country', p.has.join(' and ')]] }])),
  plays: { text: "時間軸に沿った録音。2回再生されます: 1回目(青)は大意、2回目(赤)は細部と態度のため。", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "2回目" : 'first play']]; } },
  radio: { text: "音声報告：ヴェネツィア、高潮、そしてモーゼ可動堰（Atlas のために書いたもの）。", facts: () => [['lines', `${M.REPORT.length}`]] },
  times: { text: "各地区から中心までの所要時間（分）。ロープウェイの前（紙）と後（青）（仮想）。", facts: () => M.COMMUTE.map(r => [r.quarter, `${r.before} → ${r.after}`]) },
  left: { text: "駅のない地区：ほとんど変化なし。記事の不満を、数字で示したもの。", facts: () => { const r = M.COMMUTE.find(x => !x.cable); return [[r.quarter, `${r.before} → ${r.after} min`]]; } },
  cable: { text: "ロープウェイ：丘の上の地区と地下鉄を結ぶ4つの駅。", facts: () => [['stations', '4']] },
  ties: { text: "記事の各主張を、それを裏づけるグラフの行に結びつける。", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "知らない語(赤)とその手がかり(青): どれだけ続くか、何を引き起こすか。", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? M.CONTEXT.en : '…']]; } },
  realsi: { text: "現実的な条件：se ＋ 現在形、そして未来形。起こりうる。", facts: () => [['', M.REAL.en]] },
  hyposi: { text: "同じ文を、現実的にも仮定的にも：se ＋ 接続法半過去、そして条件法。", facts: s => { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return [['now', h.words.join(' ')], ['', h.mood]]; } },
  lever: { text: "話し手の選択: 条件を、ありうるものとして扱うか、そうではないものとして扱うか。", facts: () => [['real', "se ＋ 現在形"], ['hypothetical', "se + congiuntivo imperfetto"]] },
  conj: { text: "接続法半過去：imperfetto の語幹に -ssi、-ssi、-sse、-ssimo、-ste、-ssero をつける。", facts: s => { const k = M.turn(s, 'imperf', 6).k; return [[M.PERSONS[k], M.VERBS.map(v => M.imperf(v, k)).join(' · ')]]; } },
  connector: { text: "2つの節のあいだの接続表現: 変えれば、関係が変わる。", facts: s => { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return [[c.c, c.rel]]; } },
  prompt: { text: "エッセイの問い: それについて立場を取る。", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "3つの資料: 音声レポート(2回聞く)、意見記事、グラフ。", facts: () => M.SOURCES.map(s => [s.it, s.name]) },
  claimties: { text: "3つの主張。それぞれが、それを支える資料に結びつく。どの資料も少なくとも1回は使われている。", facts: () => M.CLAIMS.map(c => [c.it, c.srcs.join(' + ')]) },
  paras: { text: "エッセイの5つの段落を、順に。", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `採点ガイドラインの5つの行、合計${M.TOTAL}点。`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `${M.MINUTES}分: ${M.COUNTDOWN}分のカウントダウン、そして、おすすめの計画。`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "時計の位置。", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
