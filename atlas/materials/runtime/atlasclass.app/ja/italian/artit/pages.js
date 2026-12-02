// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Collodi's opening of Pinocchio, quoted verbatim (source in model.js), all set inside lang="it" so
// translation leaves it alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "聞く") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (lines, who) => `<blockquote lang="it">${lines.join('<br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed();

export const PAGES = [
  {
    kicker: "第3章", title: "芸術と創造性", sub: "共同体が何をつくり、何を語るか",
    body: `
      <p class="lede">単元3は、芸術が日常生活をどう形づくるか、文化の視点をどう映し、どう問い直すか、共同体が芸術をどう評価するか、そして芸術が歴史をどう記録するかを問います。</p>
      <p>この図には、イタリアとイタリア語圏スイスの芸術遺産の6か所が示されています。</p>
      <ul>${M.SITES.map(s => `<li>${it(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>この単元の文脈は、建築、芸術遺産、美と美学、ファッションとデザイン、文学、視覚芸術と舞台芸術です。本質的な問いは、CED のイタリア語で次のとおりです。${it("In che modo l’arte e la creatività influiscono sulla vita quotidiana?")} と ${it("In che modo l’arte sfida e rispecchia le prospettive di una cultura?")}</p>
      <p>この単元は二つの意味で重要です。読解のスキル（データ、傾向、文章の組み立て）は選択問題のセクション全体に通じています。そして話すスキル（言葉づかい、調査、話す速さ）は、プロジェクト発表の採点対象です。この章は発表を組み立てて終わります。</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 64, dist: 62 }, lit: 'colosseo', look: {}, scene: 'map',
    fig: "芸術遺産の6か所",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "産物としての楽器", sub: "バイオリン、工房、そしてそれが大切な理由",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has; a musical instrument is art you can hold.</p>
      <p>The figure builds one example from Cremona, in Lombardy:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${it(p.it)}): ${p.eg}.</li>`).join('')}</ul>
      <p>Cremona’s workshops gave the world the violins of the Amati family and of Antonio Stradivari, and the city still has dozens of makers (${it('liutai')}) working by hand. In ${M.VIOLIN.year} UNESCO added ${it("il saper fare liutario di Cremona")}, the traditional violin craftsmanship of Cremona, to its list of the intangible cultural heritage of humanity. That listing is evidence of a perspective: the knowledge in the makers’ hands is treated as something to protect, not only the instruments they make.</p>
      <p>This is the move the presentation rubric rewards. ‘The violin is made of wood’ describes a product. ‘Makers train apprentices in the workshop for years’ adds a practice. ‘The craft was listed as heritage, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("A Cremona i liutai costruiscono ancora i violini a mano, come nelle botteghe di Stradivari.", "聞いてみよう：クレモナについての一文")}`,
    cam: { target: [ST.ppp, 1.4, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "視点の上に立つ楽器",
  },
  {
    kicker: '3.2 · data points', title: "データを読む", sub: "図表と、それについて語る報告",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="it">${M.SURVEY.title}</th><th>%</th></tr>${M.SURVEY.rows.map(([k, v]) => `<tr><td lang="it">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas):</p>
      ${say(M.REPORT, "レポートを聞く", 'report')}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${it("Quale percentuale di giovani ascolta il rock?")} (${M.SURVEY.rows[2][1]}%).</li>
        <li><b>A comparison</b>: the report says pop and rap are ${it("quasi alla pari")}, and the chart shows why: ${M.SURVEY.rows[0][1]}% against ${M.SURVEY.rows[1][1]}%, a gap of ${M.SURVEY.rows[0][1] - M.SURVEY.rows[1][1]} points.</li>
        <li><b>What the numbers don’t say</b>: the chart puts opera (red) at ${M.SURVEY.rows[M.CHART_KEY][1]}%; only the voice tells you young people know it through their families. A question that asks about both sources wants both halves.</li>
      </ul>
      <p>Respondents could choose more than one genre, so the bars add to more than 100%: read each as a share of all those asked. (Opera is no small thing in Italy: in 2023 UNESCO listed the practice of opera singing in Italy as intangible heritage.)</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "レポートが語る棒",
  },
  {
    kicker: '3.3 · patterns and trends', title: "パターンと傾向", sub: "何が変わり、いつ転じるか",
    body: `
      <p class="lede">傾向とは、多くのデータ点がまとまって向かう方向です。傾向の問題は、どちらの向きか、いつ転じたか、どれだけ変わったかを問います。</p>
      <p>この図は、ある市立美術館の6年間の来館者数を千人単位で示しています（仮想のデータ）。</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>転換点のある物語として読みましょう。来館者は ${T.v[0]} 千人から ${T.v[lo]} 千人へと ${T.years[lo]}（赤）に減り、その後は毎年増えて、${T.years[up]}に ${T.years[0]} の水準を超えました。</p>
      <p>傾向を表すイタリア語は、まとめて覚える価値があります。</p>
      <ul>
        <li>${it("aumentare, salire, crescere")}（増える）、${it("diminuire, scendere, calare")}（減る）、${it("rimanere stabile")}（横ばいを保つ）。</li>
        <li>${it("raggiungere il punto più alto / più basso")}（ピークに達する／底を打つ）、${it('superare')}（上回る）、${it('riprendersi')}（持ち直す）。</li>
        <li>${it("il doppio, la metà, un terzo")}、${it("del 20%")}（20%だけ）、${it("sette su dieci")}（10人中7人）。</li>
      </ul>
      <p>よくある選択肢：${it("Il numero dei visitatori si è ripreso e ha superato il livello precedente.")} ここでは正しいです。ひっかけは ${it("è diminuito costantemente")}（減ったのは1回だけ）と ${it("è rimasto stabile")}（一度もなかった）です。</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: "落ち込み、そして回復",
  },
  {
    kicker: '3.4 · how an article is organized', title: "記事の組み立て", sub: "導入、背景、展開、声、結論",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Questions ask ${it("Come è organizzato l’articolo?")} or ${it("Qual è la funzione della terza frase?")}</p>
      <p>An article written for Atlas (the mural and Marta are hypothetical; Orgosolo is real):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="it">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps sideways to Orgosolo, a town in the mountains of Sardinia whose house walls have carried murals since the late 1960s, telling the town’s history and its struggles. Its function is not to teach you about Sardinia; it gives the new mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${it("prima… poi… infine")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 32 }, lit: 'article', look: {}, scene: 'article',
    fig: "各文とその役割",
  },
  {
    kicker: '3.5 · literary text', title: "文学のテクスト", sub: "コッローディと、書き出しの形",
    body: `
      <p class="lede">文学テクストは読解の課題の一種で、詩、物語、場面が出ます。設問は、それが何を意味し、どう組み立てられているかを問います。</p>
      ${verse(M.POEM.lines, M.POEM.who)}
      <p>（「むかしむかし、あるところに…」「王さまだ！」と、小さな読者のみなさんはすぐに言うでしょう。いいえ、子どもたち、まちがいです。むかしむかし、あるところに一本の木ぎれがありました。上等の木ではなく、冬にストーブや暖炉に入れて火をおこし、部屋を暖めるのに使う、ただの薪の一本でした。）</p>
      ${say(M.POEM.lines.slice(0, 3).map(l => ['A', l.replace(/^— /, '')]), "書き出しを聞いてみよう", 'lecture')}
      <p>カルロ・コッローディ（フィレンツェ出身のカルロ・ロレンツィーニのペンネーム）は、1883年に<i>『ピノッキオ』</i>を本として出版しました。冒頭の数行は<b>逆転</b>として組み立てられていて、図では階段として描かれています。おとぎ話の決まり文句 ${it("C’era una volta")} が期待をつくり（青）、想像上の読者が王さまと続きを言い、語り手がそれをひっくり返します（赤）。王さまではなく木ぎれ、それもごく普通の木ぎれだったのです。</p>
      <p>このような文章についての設問は次のようなものです。</p>
      <ul>
        <li>${it("Che cosa si aspettano i lettori all’inizio?")} 王さまが出てくる、おとぎ話の書き出し。</li>
        <li>${it("Qual è l’effetto della frase «No, ragazzi, avete sbagliato»?")} 読者を驚かせ、語り手を子どもたちに直接話しかける遊び心のある声にしている。</li>
        <li>文学の語彙：${it("il narratore")}、${it("il racconto")}、${it("il tono")}、${it("la metafora")}、${it("il verso")}（詩の1行）、${it("la strofa")}（連）。</li>
      </ul>`,
    cam: { target: [ST.poem + 1, 2.3, 0], az: -6, el: 8, dist: 30 }, lit: 'climb', look: {}, scene: 'poem',
    fig: "期待、そして逆転",
  },
  {
    kicker: '3.6 · promotional material', title: "ポスター", sub: "見出し、詳細、そして行動の呼びかけ",
    body: `
      <p class="lede">宣伝物は、人に何かをさせるためにつくられています。その構造はほぼいつも同じです。目を引く見出し、知らせる詳細、行動の呼びかけです。</p>
      <p>Atlas のために書いたポスターです（この音楽祭は架空です）。</p>
      ${passage(M.POSTER.lines)}
      <p>見出し（青）は催しの名前を告げます。3行目から5行目は読み手が必要とする情報（いつ、どこで、いくらか、子ども向けに何があるか）です。${M.POSTER.call + 1} 行目（赤）は行動の呼びかけで、${it(M.POSTER.lines[M.POSTER.call])} です。くだけた ${it('tu')}（${it("Suoni…? Iscriviti!")}）に注目しましょう。ポスターは近所の人たちに友だちとして話しかけています。</p>
      <p>ポスターについての設問は、対象となる読み手（${it("A chi si rivolge?")}：地域の音楽家と家族）、目的、詳細、推論を問います。${it("fino a esaurimento posti")}（席が埋まるまで）は、早く着くのが賢明だと示唆しています。</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "ポスターがあなたにさせたいこと",
  },
  {
    kicker: '3.7 · relative pronouns', title: "che でアイデアをつなぐ", sub: "結束としての関係代名詞",
    body: `
      <p class="lede">Use cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${it(M.REL.a)} ${it(M.REL.b)} In the figure the repeated ${it("アルテミジア・ジェンティレスキ")} (red) gives way to ${it('che')} (red), and the second sentence becomes a clause (blue) inside the first:</p>
      <p>${it(M.REL.joined.join(' '))}</p>
      <p>(The verbs are in the ${it("passato remoto")}, the tense of history and biography: ${it('nacque')}, was born; ${it('dipinse')}, painted.)</p>
      <table class="data">${M.RELATIVES.map(([r, e, x]) => `<tr><td lang="it">${r}</td><td>${e}</td><td lang="it">${x}</td></tr>`).join('')}</table>
      <ul>
        <li>${it("Che")} covers most cases, people and things alike, but never after a preposition: there Italian uses ${it('cui')} (${it("la città in cui vivo")}, ${it("l’amico a cui scrivo")}).</li>
        <li>${it("Quello che")} or ${it("ciò che")} refers to an idea, not a noun: ${it("Quello che mi ha sorpreso è il colore.")}</li>
        <li>In ${it("il cui")} the article agrees with what is owned, not with the owner: ${it("un artista le cui opere")}.</li>
      </ul>
      <p>The rubric’s organization row names relative pronouns among the cohesive devices that make a response easy to follow; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.4], az: 0, el: 46, dist: 66 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "二つの文が一つになる",
  },
  {
    kicker: '3.8 · transitions', title: "Transitions(つなぎ言葉)", sub: "聞き手に、どこへ向かうかを告げる言葉",
    body: `
      <p class="lede">つなぎの言葉は道しるべです。それぞれが、次の考えが前の考えとどう関わるかを聞き手に伝えます。この表は、役割ごとに1行ずつまとめています。</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="it">${t.it.join(', ')}</td></tr>`).join('')}</table>
      <p>二つの注意点があります。</p>
      <ul>
        <li>${it("Anche se")} は文の中で節をつなぎます（${it("Anche se è caro, ne vale la pena.")}）。${it('tuttavia')} は、ふつうピリオドやセミコロンの後で新しい文を始めます。</li>
        <li>${it("Poiché")} は理由を述べます。${it('perciò')} と ${it('quindi')} は、その後に結果を述べます。</li>
      </ul>
      <p>発表では、話の骨組みをつくるつなぎの言葉を加えましょう。${it("Prima di tutto…")}、${it("Un altro fattore importante è…")}、${it('Infine…')}、${it("Per concludere…")}。声に出して話すと、紙の上の段落と同じ働きをします。</p>
      ${one("Prima di tutto, la musica riflette la storia della comunità. Inoltre, unisce diverse generazioni. Tuttavia, oggi deve competere con altri generi.", "聞いてみよう：話のなかの接続の言葉")}`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: "接続の言葉、役割ごとに",
  },
  {
    kicker: '3.9 · comparisons', title: "比べる", sub: "più、meno、come",
    body: `
      <p class="lede">比較は、芸術を語る文法です。この建物、あの様式、そして昔と今。</p>
      <p>図では、大聖堂（青）が美術館の隣で高さを変え、赤い線が美術館の高さを示します。</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="it">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>不等：名詞や代名詞の前では ${it("più / meno ＋ 形容詞 ＋ di")}、これには冠詞がつきます（${it("del duomo, della chiesa")}）。二つの形容詞、動詞、句を比べるときは ${it('che')}（${it("più bello che utile")}、${it("più a Roma che a Milano")}）。</li>
        <li>同等：${it('come')} または ${it("tanto … quanto")}：${it("alto come il duomo")}、${it("tanto alto quanto il duomo")}。</li>
        <li>最上級：${it("il / la / i / le ＋ più ＋ 形容詞 ＋ di")}：${it("l’opera più famosa del museo")}。</li>
        <li>規則形のほかに、不規則形が四つあります。${M.IRREG.map(([a, b, c]) => `${it(a)} → ${it(b)}, ${it(c)}`).join('; ')}。副詞では ${it("bene → meglio")}、${it("male → peggio")}。</li>
      </ul>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "より高い、同じ高さ、より低い",
  },
  {
    kicker: '3.10 · register', title: "レジスタ", sub: "友達か、審査員のパネルか",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a panel.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="it">${r.it}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.it, `聞いてみよう：${r.who}`)).join(' ')}
      <p>The verbs, the pronouns and the vocabulary all move together. To one listener you would choose between ${it('tu')} and ${it("Lei")}; to a group, ${it('voi')} serves friends and a formal audience alike, and the formality is carried by the greeting and the words around it.</p>
      <p>Your Project Presentation is a formal talk to an audience: open with ${it("Buongiorno")} or ${it("Oggi vi presento…")}, not ${it("Ciao ragazzi!")} Avoid slang and fillers (${it("tipo, cioè, boh")}); the delivery row of the rubric lists filler words among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "隔たりが言葉づかいである",
  },
  {
    kicker: '3.11 · research strategies', title: "プロジェクトを調べる", sub: "資料から要因へ",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project gives you a packet of 6–8 source materials in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic: ${it(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="it">${s}</td><td lang="it">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘Italy’, but Naples and its song, Sardinia and its choirs, or Ticino, or Italian Americans in one city.</li>
        <li><b>Pick three factors</b> the prompt can be explained by, and look for one specific example of each.</li>
        <li><b>Keep sources in Italian and note them</b> (${it("Secondo un articolo di…")}): you are asked to reference sources appropriately, and the presentation rubric wants examples drawn from research, not from general knowledge.</li>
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
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="it">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${it("il patrimonio")}, ${it("la tradizione orale")}, ${it("mi viene la pelle d’oca")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Buongiorno. Oggi vi presento come la canzone napoletana esprime l’identità di una comunità. Parlerò di tre fattori: gli strumenti, i testi delle canzoni e le feste.", "聞いてみよう：始め方")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "話す順の五つの部分",
  },
  {
    kicker: '3.13 · rate and intonation', title: "ペースとイントネーション", sub: "平叙文はどうして疑問文になるか",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points, and fluency 2 of the Q&amp;A’s.</p>
      <p>In Italian a yes/no question has exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${it(M.TONE.forms[0])} falls at the end; ${it(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "聞いてみよう：疑問文" : "聞いてみよう：平叙文")).join(' ')}
      <ul>
        <li>Questions with a question word (${it("Dove…? Perché…?")}) usually fall, like statements.</li>
        <li>The tune is regional. In much of the South, in Naples or Bari, a yes/no question often climbs to a peak and then falls at the end: listen to the whole contour, not only the last syllable.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
        <li><b>Double consonants</b> are held a little longer (${it('anno')}, not ${it('ano')}); in a calm pace you have time to say them.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 38 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "音節ごとの音の高さ",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "紙の浮き彫りで表したイタリアとイタリア語圏スイス。", facts: () => [["印をつけた場所", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.it}）。`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one genre could be chosen, so the bars add to more than 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "オペラ：下から2番目に低い棒で、報告は家族の記憶でそれを説明している。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "音声資料：記者と若い聞き手。Atlas のために書いたもの。", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "傾向が途切れる年：最も低い点で、その後は毎年上がる。", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["再び上回る・基準 " + T.years[0], String(T.years[up])]] },
  article: { text: "Atlasのために書かれた記事を、一文ずつ。それぞれが何をしているか。", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "コッローディ『ピノッキオ』の書き出し：おとぎ話の決まり文句、予想、そして逆転。", facts: () => [['lines', `${M.POEM.lines.length}`], ['device', "期待と逆転"]] },
  climb: { text: "逆転：2行が王さまへの期待をつくり（青）、次の2行が木ぎれを差し出す（赤）。", facts: s => [["表示した行", `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.lines.length}`]] },
  poster: { text: "Atlasのために書かれたポスター：見出し、詳細、行動の呼びかけ。", facts: () => [["行動の呼びかけ", M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: "関係節をもつ一文：che が、くり返された主語に置き換わる。", facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: "二つ目の文。その主語は一つ目の文の主語を繰り返しているので、関係節にできる。", facts: () => [['', M.REL.b]] },
  transitions: { text: "役割ごとにまとめられた接続の言葉。", facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.it.join(', ')]]; } },
  towers: { text: "仮定の美術館（左）と大聖堂（右）。", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "美術館の高さを横に運ぶ。上なら più alto、同じなら alto come、下なら meno alto。", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "距離としての言葉づかい：友人には tu、審査員団には改まった voi。", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.it]]; } },
  sources: { text: `練習用のテーマの調査：${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `五つの部分からなる発表：${M.PRES.talk}分、少なくとも${M.PRES.factors}つの要因。`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "平叙文と疑問文で同じ語：違うのは最後の音節の音の高さだけ。", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};
