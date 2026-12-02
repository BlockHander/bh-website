// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Bécquer's poems, quoted verbatim (source in model.js), all set inside lang="es" so translation
// leaves it alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "聞く") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (lines, who) => `<blockquote lang="es">${lines.join('<br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed();

export const PAGES = [
  {
    kicker: "第3章", title: "芸術と創造性", sub: "共同体が何をつくり、何を語るか",
    body: `
      <p class="lede">第3単元は、芸術が日常生活をどう形づくり、文化の視点をどう映し、問い直し、歴史をどう記録するかを問う。</p>
      <p>図は、スペイン語圏にまたがる芸術遺産の五つの場所に印をつける:</p>
      <ul>${M.SITES.map(s => `<li>${es(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>この単元の文脈は、建築、芸術遺産、美と美学、ファッションとデザイン、文学、視覚芸術と舞台芸術である。CEDのスペイン語による本質的な問いは:${es("¿Qué impacto tienen el arte y la creatividad en la vida diaria?")} と ${es("¿De qué manera el arte desafía y refleja las perspectivas culturales?")}</p>
      <p>この単元は二重の意味で重要である。読解の技能(データ、傾向、文章の組み立て方)は、選択問題のセクション全体に通じている。そして2026–27年のCollege Boardのコースプロジェクトはこの単元にもとづき、音楽をレンズにしている:試験当日に行うプレゼンテーションは、この章で組み立てる。</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'alhambra', look: {}, scene: 'map',
    fig: "芸術的遺産の五つの場所",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "産物としての楽器", sub: "カホン、ペーニャ、そしてそれらが重要な理由",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has, and music the one this year’s project asks about.</p>
      <p>The figure builds one example from Peru:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${es(p.es)}): ${p.eg}.</li>`).join('')}</ul>
      <p>The cajón was developed by Afro-Peruvian musicians on Peru’s coast. In ${M.CAJON.year} Peru’s Instituto Nacional de Cultura declared it ${es("Patrimonio Cultural de la Nación")}. That declaration is evidence of a perspective: a state saying that this music, long associated with one community, belongs to the whole country’s heritage.</p>
      <p>This is the move the presentation rubric rewards. ‘The cajón is a wooden box’ describes a product. ‘Peruvians play it at a peña, where music, food and dance are shared’ adds a practice. ‘It was declared national heritage, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("El cajón nació en la costa del Perú, y hoy se toca en peñas de todo el país.", "聴いてみよう:カホンについての一文")}`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "視点の上に立つ楽器",
  },
  {
    kicker: '3.2 · data points', title: "データを読む", sub: "図表と、それについて語る報告",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="es">${M.SURVEY.title}</th><th>%</th></tr>${M.SURVEY.rows.map(([k, v]) => `<tr><td lang="es">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas; voices from Spain):</p>
      ${say(M.REPORT, "レポートを聞く", 'report')}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${es("¿Qué porcentaje de jóvenes escucha rock?")} (${M.SURVEY.rows[2][1]}%).</li>
        <li><b>A comparison</b>: the report says pop and reggaeton are ${es("casi empatados")}, and the chart shows why: ${M.SURVEY.rows[0][1]}% against ${M.SURVEY.rows[1][1]}%, a gap of ${M.SURVEY.rows[0][1] - M.SURVEY.rows[1][1]} points.</li>
        <li><b>What the numbers don’t say</b>: the chart puts flamenco (red) at ${M.SURVEY.rows[M.CHART_KEY][1]}%; only the voice tells you young people know it through their families. A question that asks about both sources wants both halves.</li>
      </ul>
      <p>Respondents could choose more than one genre, so the bars add to more than 100%: read each as a share of all those asked.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "レポートが語る棒",
  },
  {
    kicker: '3.3 · patterns and trends', title: "パターンと傾向", sub: "何が変わり、いつ転じるか",
    body: `
      <p class="lede">傾向とは、多くのデータ点が合わさって示す方向である。傾向の問いは、どちらへ向かうか、いつ転じたか、どれだけかを尋ねる。</p>
      <p>図は、ある市立美術館の来館者の六年間を、千人単位で示す(仮のデータ):</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>転換のある物語として読もう。来館者は ${T.years[lo]} に ${T.v[0]} 千人から ${T.v[lo]} 千人に落ち込み(赤)、その後は毎年増え、${T.years[up]} に ${T.years[0]} の水準を超えた。</p>
      <p>傾向を表すスペイン語は、ひとまとまりで学ぶ価値がある:</p>
      <ul>
        <li>${es("aumentar, subir, crecer")}(増える);${es("disminuir, bajar, caer")}(減る);${es("mantenerse estable")}(横ばいを保つ)。</li>
        <li>${es("alcanzar su punto más alto / más bajo")}(ピークに達する/底を打つ);${es('superar')}(上回る);${es('recuperarse')}(回復する)。</li>
        <li>${es("el doble, la mitad, un tercio")};${es("en un 20 %")}(20%);${es("de cada diez, siete")}。</li>
      </ul>
      <p>典型的な選択肢:${es("El número de visitantes se recuperó y superó el nivel anterior.")} ここでは正しい。その落とし穴:${es("disminuyó de forma constante")}(落ち込んだのは一度だけ)と ${es("se mantuvo estable")}(そうはならなかった)。</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: "落ち込み、そして回復",
  },
  {
    kicker: '3.4 · how an article is organized', title: "記事の組み立て", sub: "導入、背景、展開、声、結論",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Questions ask ${es("¿Cómo está organizado el artículo?")} or ${es("¿Qué función tiene el tercer párrafo?")}</p>
      <p>An article written for Atlas (the neighborhood and Marta are hypothetical; the muralists are real):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="es">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps back in time to Mexican muralism of the 1920s, when Rivera, Orozco and Siqueiros painted public walls so that ‘todo el pueblo pudiera ver su propia historia’. Its function is not to tell you about Rivera; it gives the San Juan mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${es("primero… después… finalmente")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 30 }, lit: 'article', look: {}, scene: 'article',
    fig: "各文とその役割",
  },
  {
    kicker: '3.5 · literary text', title: "文学のテクスト", sub: "ベッケルと詩の形",
    body: `
      <p class="lede">文学テキストは読解の課題タイプの一つ:詩、物語、場面。問いは、それが何を意味し、どう組み立てられているかを尋ねる。</p>
      ${verse(M.POEM.lines, M.POEM.who)}
      <p>(「まなざし一つに、世界を。ほほえみ一つに、天国を。口づけ一つに … 口づけ一つに何を差し出すか、私にはわからない!」)</p>
      ${say(M.POEM.lines.map(l => ['A', l]), "詩を聞く", 'lecture')}
      <p>構造は<b>漸層法</b>で、図では階段として描かれる:各行は、より大きな贈り物にそれ以上のものを差し出す(まなざしには世界、ほほえみには天国)。最初の二行は完全に並行している(青)。三行目は同じように始まり、そして崩れる(赤):口づけにふさわしい大きな代価はなく、詩は自らの型を捨てることでそれを語る。</p>
      <p>このような詩についての問い:</p>
      <ul>
        <li>${es("¿Qué recurso usa el poeta en los dos primeros versos?")} 並列法(${es('paralelismo')})。</li>
        <li>${es("¿Qué efecto tiene la ruptura del tercer verso?")} 型に収まりきらないほど大きな感情を示している。</li>
        <li>文学の語彙:${es("el verso")}(行)、${es("la estrofa")}(連)、${es("el tono")}、${es("la metáfora")}、${es("la exclamación")}。</li>
      </ul>`,
    cam: { target: [ST.poem + 1, 2.3, 0], az: -6, el: 8, dist: 30 }, lit: 'climb', look: {}, scene: 'poem',
    fig: "前より大きくなる贈り物",
  },
  {
    kicker: '3.6 · promotional material', title: "ポスター", sub: "見出し、詳細、そして行動の呼びかけ",
    body: `
      <p class="lede">宣伝物は、あなたに何かをさせるために作られる。その構造はほとんどいつも同じ:目を引く見出し、知らせる詳細、行動の呼びかけ。</p>
      <p>Atlas のために書かれたポスター(祭りは仮のもの):</p>
      ${passage(M.POSTER.lines)}
      <p>見出し(青)は催しの名を示す。3行目から5行目は読者が必要とする事実(いつ、どこで、いくらか、子どもには何があるか)。${M.POSTER.call + 1} 行目(赤)が行動の呼びかけである:${es(M.POSTER.lines[M.POSTER.call])} くだけた ${es('tú')}(${es("¿Tocas…? ¡Inscríbete!")})に注目しよう:ポスターは近所の人々に友人として語りかけている。</p>
      <p>ポスターについての問いは、対象(${es("¿A quién se dirige?")}:地区の音楽家と家族)、目的、細部、推論に向かう:${es("hasta completar el aforo")}(いっぱいになるまで)は、早く着くのが賢明だと示している。</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "ポスターがあなたにさせたいこと",
  },
  {
    kicker: '3.7 · relative pronouns', title: "que で考えをつなぐ", sub: "結束としての関係代名詞",
    body: `
      <p class="lede">Use cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${es(M.REL.a)} ${es(M.REL.b)} In the figure the repeated ${es("フリーダ・カーロ")} (red) gives way to ${es('que')} (red), and the second sentence becomes a clause (blue) inside the first:</p>
      <p>${es(M.REL.joined.join(' '))}</p>
      <table class="data">${M.RELATIVES.map(([r, e, x]) => `<tr><td lang="es">${r}</td><td>${e}</td><td lang="es">${x}</td></tr>`).join('')}</table>
      <ul>
        <li>${es("Que")} covers most cases, people and things alike. After a preposition, people take ${es('quien')}: ${es("la artista de quien te hablé")}.</li>
        <li>${es("Lo que")} refers to an idea, not a noun: ${es("Lo que me sorprendió fue el color.")}</li>
        <li>${es("Cuyo")} agrees with what is owned, not with the owner: ${es("un pintor cuyas obras")}.</li>
      </ul>
      <p>The rubric’s organization row names relative pronouns among the cohesive devices that make a response easy to follow; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.4], az: 0, el: 46, dist: 50 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "二つの文が一つになる",
  },
  {
    kicker: '3.8 · transitions', title: "Transitions(つなぎ言葉)", sub: "聞き手に、どこへ向かうかを告げる言葉",
    body: `
      <p class="lede">つなぎの言葉は道しるべである:それぞれが、次の考えが前の考えとどう関係するかを聞き手に伝える。板は、それらを働きごとに、一行ずつまとめる。</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="es">${t.es.join(', ')}</td></tr>`).join('')}</table>
      <p>二つの注意:</p>
      <ul>
        <li>${es("Aunque")} は文の内側で節をつなぐ(${es("Aunque es caro, vale la pena.")});${es("sin embargo")} は、ピリオドやセミコロンのあとで新しい文を始める。</li>
        <li>${es("Ya que")} は理由を、前か後に示す;${es("por eso")} は結果を、後に示す。</li>
      </ul>
      <p>プレゼンテーションでは、話を構成するつなぎの言葉を加えよう:${es("En primer lugar…")}、${es("Otro factor importante es…")}、${es("Por último…")}、${es("Para concluir…")}。話すとき、それらは紙の上の段落と同じ働きをする。</p>
      ${one("En primer lugar, la música refleja la historia de la comunidad. Además, une a varias generaciones. Sin embargo, hoy compite con otros géneros.", "聞いてみよう：話のなかの接続の言葉")}`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: "接続の言葉、役割ごとに",
  },
  {
    kicker: '3.9 · comparisons', title: "比べる", sub: "más、menos と tan … como",
    body: `
      <p class="lede">比較は、芸術を描写する文法である:この建物、あの様式、そして昔と今。</p>
      <p>図では、大聖堂(青)が美術館の隣で高さを変え、赤い線が美術館の高さを示す:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="es">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>不等:${es("más / menos + 形容詞 + que")}。同等:${es("tan + 形容詞 + como")};名詞では ${es("tanto, tanta, tantos, tantas + 名詞 + como")}(${es("tantos cuadros como")})。</li>
        <li>最上級:${es("el / la / los / las + más + 形容詞 + de")}:${es("la obra más famosa del museo")}。</li>
        <li>四つの不規則形:${M.IRREG.map(([a, b, c]) => `${es(a)} → ${es(b)}, ${es(c)}`).join('; ')}。(${es("Mayor")} と ${es('menor')} は年齢について;大きさには ${es("más grande")}。)</li>
        <li>数字とともに、${es("más de")}:${es("más de cien cuadros")}。</li>
      </ul>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "より高い、同じ高さ、より低い",
  },
  {
    kicker: '3.10 · register', title: "レジスタ", sub: "友達か、審査員のパネルか",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a panel.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="es">${r.es}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.es, `聞いてみよう：${r.who}`)).join(' ')}
      <p>The verbs, the pronouns and the vocabulary all move together. To a group in Latin America, ${es('ustedes')} serves for friends and strangers alike; in Spain, friends are ${es('vosotros')} (${es("¿Venís a mi presentación?")}).</p>
      <p>Your Project Presentation is a formal talk to an audience: open with ${es("Buenos días")} or ${es("Hoy les voy a presentar…")}, not ${es("¡Hola, chicos!")}. Avoid slang and fillers (${es("o sea, tipo, ¿sabes?")}); the delivery row of the rubric lists filler words among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "隔たりが言葉づかいである",
  },
  {
    kicker: '3.11 · research strategies', title: "プロジェクトを調べる", sub: "資料から要因へ",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project gives you a packet of 6–8 sources in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic: ${es(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="es">${s}</td><td lang="es">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘Latin America’, but the Afro-Peruvian coast, or Andalusian flamenco.</li>
        <li><b>Pick three factors</b> the prompt can be explained by, and look for one specific example of each.</li>
        <li><b>Keep sources in Spanish and note them</b> (${es("Según un artículo de…")}): you are asked to reference sources appropriately, and the presentation rubric wants examples drawn from research, not from general knowledge.</li>
        <li><b>For each example, ask why</b>: the perspective behind the product or practice.</li>
      </ul>
      <p>Your Personalized Project Reference, an outline you submit by April 30, is the only thing you may look at while you present.</p>`,
    cam: { target: [ST.research, 1.6, 0], az: 0, el: 22, dist: 42 }, lit: 'sources', look: {}, scene: 'research',
    fig: "要因に結びつけられた各資料",
  },
  {
    kicker: '3.12 · the Project Presentation', title: "プロジェクト・プレゼンテーション", sub: `準備に${M.PRES.prep}分、話すのに${M.PRES.talk}分`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="es">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${es("el patrimonio")}, ${es("la tradición oral")}, ${es("se me pone la piel de gallina")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Buenos días. Hoy les voy a presentar cómo la música afroperuana expresa la identidad de una comunidad de la costa del Perú. Voy a hablar de tres factores: los instrumentos, las letras y las fiestas.", "聞いてみよう：始め方")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "話す順の五つの部分",
  },
  {
    kicker: '3.13 · rate and intonation', title: "ペースとイントネーション", sub: "平叙文はどうして疑問文になるか",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points, and fluency 2 of the Q&amp;A’s.</p>
      <p>In Spanish a yes/no question can have exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${es(M.TONE.forms[0])} falls at the end; ${es(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "聞いてみよう：疑問文" : "聞いてみよう：平叙文")).join(' ')}
      <ul>
        <li>Questions with a question word (${es("¿Dónde…? ¿Por qué…?")}) usually fall, like statements.</li>
        <li>In a list, the voice rises on each item and falls on the last: ${es("los instrumentos, las letras y las fiestas")}.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
        <li><b>Linking</b>: Spanish runs words together (${es('vienes‿al‿concierto')}). Practice your opening and transitions aloud until they flow.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 38 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "音節ごとの音の高さ",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "大西洋の両側のスペイン語圏。", facts: () => [["印をつけた場所", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.es}）。`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one genre could be chosen, so the bars add to more than 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "フラメンコ:下から二番目に低い棒。報告はそれを家族の記憶で説明する。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "音声資料：記者と若い聞き手。Atlas のために書いたもの。", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "傾向が途切れる年：最も低い点で、その後は毎年上がる。", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["再び上回る・基準 " + T.years[0], String(T.years[up])]] },
  article: { text: "Atlasのために書かれた記事を、一文ずつ。それぞれが何をしているか。", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "ベッケル、Rima XXIII:四行、漸層と断絶。", facts: () => [['lines', `${M.POEM.lines.length}`], ['device', "paralelismo, gradación"]] },
  climb: { text: "漸層:各行がより多くを差し出す。三行目と四行目(赤)は型を崩す:どんな代価でも足りない。", facts: s => [["表示した行", `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.lines.length}`]] },
  poster: { text: "Atlasのために書かれたポスター：見出し、詳細、行動の呼びかけ。", facts: () => [["行動の呼びかけ", M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: "関係節のある一つの文:que が繰り返された主語に取って代わる。", facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: "二つ目の文。その主語は一つ目の文の主語を繰り返しているので、関係節にできる。", facts: () => [['', M.REL.b]] },
  transitions: { text: "役割ごとにまとめられた接続の言葉。", facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.es.join(', ')]]; } },
  towers: { text: "仮定の美術館（左）と大聖堂（右）。", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "美術館の高さを横へ移す:それより上は más alto;同じなら tan alto como;下は menos alto。", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "距離としての言葉づかい:友人には tú、審査員団には ustedes(または usted)。", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.es]]; } },
  sources: { text: `練習用のテーマの調査：${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `五つの部分からなる発表：${M.PRES.talk}分、少なくとも${M.PRES.factors}つの要因。`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "平叙文と疑問文で同じ語：違うのは最後の音節の音の高さだけ。", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};
