// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "聞く") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第5章", title: "現代の生活", sub: "日常生活と、共同体どうしの比較",
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${it(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${M.MEALS.it.it} (red) and ${it(M.MEALS.us.it)} (blue). The meals land at different hours. In Italy ${it("il pranzo")} comes at about ${M.clock(M.MEALS.it.meals[1][1])} and ${it("la cena")} around ${M.clock(M.MEALS.it.meals[3][1])}, with a ${it('merenda')} (an afternoon snack, a fixture of children’s days) between; in many US towns lunch is at noon and dinner by ${M.clock(M.MEALS.us.meals[2][1])}. These are typical times, not rules: dinner tends to be later in the South than in the North, and families differ.</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a meal shared at the table says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'italy', look: {}, scene: 'day',
    fig: "1日、2つの共同体",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "行間を読む", sub: "文学作品: 示しているが、言ってはいないこと",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), "物語を聞く", 'lecture')}
      <p>It is told in the ${it("passato remoto")} (${it("lasciò, guardò, parlò, disse")}), the usual tense of written stories; recognize it as a past event, as you would the passato prossimo.</p>
      <p>The story never says that Giulia is emigrating, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>${r.line + 1}文目: ${r.says}</td><td>${r.means}</td></tr>`)}
      <p>Inference questions look like ${it("Che cosa si può dedurre da…?")}, ${it("Che cosa suggerisce la frase…?")} or ${it("Perché nessuno parlò in macchina?")} The right answer is never stated in the text, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${it("Solo andata")} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: "物語が示していること",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "2つの資料から結論を導く", sub: "グラフ、レポート、そして両方から導かれること",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${M.SPORT.place}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="it">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : '%'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas):</p>
      ${say(M.REPORT, "レポートを聞く", 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]}% to ${M.SPORT.rows.at(-1)[1]}%. The report gives a cause: university and a weekend job (${it("non ce la facevo più con gli orari")}, I couldn’t manage the schedule any more). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose late-evening teams.</p>
      <p>A logical conclusion stays inside the evidence. ${it("I giovani bolognesi odiano lo sport")} goes far beyond it; ${it("gli orari di studio e di lavoro influiscono sull’abbandono dello sport")} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "棒を貫く傾向",
  },
  {
    kicker: '5.3 · instructional guidance', title: "指示の案内", sub: "聞いた手順の一式: 何をするか、そしてなぜか",
    body: `
      <p class="lede">指示の案内は聞き取りの課題の一種で、何かのやり方を伝える録音です。設問は、何をするか、どの順に、そして手順の背後にある理由を尋ねます。</p>
      <p>レースの主催者からのメッセージ（Atlas のために書いたもの）：</p>
      ${say(M.STEPS.map(st => ['A', st.it]), "案内を聞く", 'announcement')}
      ${rows(M.STEPS, st => `<tr><td lang="it">${st.it}</td><td>${st.en}</td></tr>`)}
      <p>この手順は<b>命令</b>です（${it("iscriviti, ritira, bevi, fermati, avvisa")}）。tu の否定命令は ${it('non')} ＋ 不定詞です（${it("non mettere")}）。それらを順に並べる語に耳を傾けましょう：${it("prima, entro, poi, infine, se…")}。</p>
      <p>赤い手順には推論が必要です。${it(M.STEPS[M.STEP_INFER].it)} は理由を述べていないので、あなたが補います。新しい靴は靴ずれの原因になるので、すでに履き慣らした靴をはく、ということです。${it("Perché si consiglia di non mettere scarpe nuove?")} のような設問は、まさにこの、指示からその目的への一歩を求めています。</p>`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "5つの手順。1つは行間を読む",
  },
  {
    kicker: '5.4 · the subjunctive after opinion and doubt', title: "意見、疑い、確信", sub: "前に来る語が法を決める",
    body: `
      <p class="lede">同じ節でも、その前の動詞によって法が変わります。イタリア語では、確信は直説法のままで、意見と疑いはどちらも接続法をとります（${it("il congiuntivo")}）。</p>
      <p>図のレバーはそれぞれ引き金です。倒すと、節の動詞が切り替わります。</p>
      ${rows(M.DOUBT, d => `<tr><td lang="it">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en} その食事法は健康的だ</td><td>${d.mood === 'subj' ? 'congiuntivo' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>接続法</b>：${M.MORE_DOUBT.subj.map(it).join(', ')}。</li>
        <li><b>直説法</b>：${M.MORE_DOUBT.ind.map(it).join(', ')}。</li>
      </ul>
      <p>英語やスペイン語の話者にとって意外なのは ${it("credo che")} と ${it("penso che")} です。意見は事実として示されないので、標準イタリア語ではそれを接続法に置きます：${it("Credo che sia vero")}。くだけた会話では直説法が聞かれますが、試験では接続法が運用力を示します。${it("Secondo me")} は問いそのものを避けます：${it("Secondo me la dieta è sana")}。</p>
      <p>意見を述べる課題では、これがしょっちゅう必要になります：${it("Non penso che il telefono sia il problema; credo che il problema sia…")}</p>`,
    cam: { target: [ST.doubt, 0.8, 0], az: 0, el: 40, dist: 34 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: "レバーが節を切り替える",
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: "他の人についての気持ち", sub: "che ＋ 接続法、または di ＋ 不定詞",
    body: `
      <p class="lede">ほかの人がしたことに反応するときは、節は接続法をとります。自分自身がしたことに反応するときは、${it('di')} ＋ 不定詞を使います。</p>
      <ul>
        <li>${it(M.EMOTION.two.words.join(' ') + '.')}（${M.EMOTION.two.en}）主語が2つで、${it('io')} が感じ、${it('tu')} が来ます：${it('che')} ＋ congiuntivo（赤）。</li>
        <li>${it(M.EMOTION.one.words.join(' ') + '.')}（${M.EMOTION.one.en}）主語が1つ：${it('di')} ＋ 不定詞（青）。</li>
      </ul>
      <p>感情と判断の引き金：</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="it">${a}…</td><td>${b}…</td></tr>`)}
      <p>接続法現在の形は、母音を入れ替えます。<i>-are</i> 動詞は <i>i</i> をとり（${it("parlare → parli")}）、<i>-ere/-ire</i> 動詞は <i>a</i> をとり（${it("prendere → prenda; dormire → dorma")}）、io の形（${it("venire → vengo → venga; fare → faccio → faccia")}）をもとにつくります。単数の3つの形は同じなので、${it("che tu venga")} は ${it('tu')} を保ちます。</p>
      <p>プロジェクトの質疑応答では、${it("Mi ha sorpreso che…")} や ${it("È un peccato che…")} で反応すると、言語運用の行が評価する、構文の多様さを示せます。</p>`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: "主語が2つか、1つか",
  },
  {
    kicker: '5.6 · future and conditional', title: "計画と仮説", sub: "起こること、そして起こりうること",
    body: `
      <p class="lede">未来形は、計画を時間軸の上に置きます。条件法は、可能性をその上に浮かべます。</p>
      <p>図では、2つの計画が帯の上に着地し（青）、1つの仮説がその上に浮かびます（赤）。</p>
      ${rows(M.PLANS, q => `<tr><td lang="it">${q.it}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>どちらも不定詞をもとにつくられ（-are 動詞は <i>a</i> を <i>e</i> に変えます：${it("parlare → parler-")}）、それぞれ1組の語尾をもちます。</p>
      ${rows([['', 'futuro', 'condizionale'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="it">${c}</td>`).join('')}</tr>`)}
      <p>いくつかの動詞は、両方で語幹が短くなります：${M.STEMS.map(([a, b]) => it(`${a} → ${b}`)).join(', ')}（${it("avrò, avrei")}）。綴りは音を保ちます：${it("cercare → cercherò")}、${it("mangiare → mangerò")}。</p>
      <p>イタリア語の2つの習慣：日常会話では、近い未来にしばしば現在形を使い（${it("Domani parto")}）、条件法は依頼をやわらげます（${it("Vorrei un caffè")}、${it("Potrebbe ripetere?")}）。仮説には、${it('se')} ＋ congiuntivo imperfetto、そして条件法：${it(M.PLANS[2].it)}</p>`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "時間軸の上の計画、その上の願い",
  },
  {
    kicker: '5.7 · prepositions', title: "場所の前置詞", sub: "a、in、da、per、そしてそれらと結びつく冠詞",
    body: `
      <p class="lede">イタリア語の場所を表す小さな語は、意味だけでなく、その後に続くものによって決まります：${it("a Roma")} だが ${it("in Italia")}。</p>
      <p>図では、旅人が ${it("da Milano")} を出発し、${it("per Firenze")}（青、道筋）を通り、${it("a Napoli")}（赤、目的地）に着きます。</p>
      ${rows(M.PREP, ([w, use, a, b]) => `<tr><td lang="it">${w}</td><td>${use}</td><td lang="it">${a}</td><td>${b}</td></tr>`)}
      <p>定冠詞の前では、5つの前置詞が冠詞と融合して1語になります（${it("le preposizioni articolate")}）：</p>
      ${rows([['', ...M.ART], ...M.ARTIC], r => `<tr>${r.map(c => `<td lang="it">${c}</td>`).join('')}</tr>`)}
      <p>つまり ${it("vado al cinema")}、${it("torno dall’ufficio")}、${it("il libro della professoressa")}、${it("nel 2027")}。形容詞や修飾語がつく地域や国も冠詞をとります：${it("in Italia")} だが ${it("nell’Italia del Sud")}。</p>
      <p>まるごと覚えたい決まった表現：${it("a casa")}、${it("in centro")}、${it("da solo")}、${it("per esempio")}、${it("di solito")}。</p>`,
    cam: { target: [ST.porpara, 1, 0.6], az: -8, el: 30, dist: 54 }, lit: 'goal', look: {}, scene: 'porpara',
    fig: "〜から、〜を通って、〜へ",
  },
  {
    kicker: '5.8 · register', title: "レジスタ", sub: "話しかける相手との距離の近さ",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="it">${s.it}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${it('tu')} or ${it("Lei")}. It is also vocabulary (${it("Mi potrebbe dire…?")} against ${it("Mi dici…?")}), greetings (${it("Buongiorno")} and ${it('ArrivederLa')} against ${it("Ciao")}), titles (${it("professore, dottoressa, avvocato")}) and how much slang you use.</p>
      <p>In Italian schools students use ${it("Lei")} with their teachers, and teachers usually use ${it('tu')} with students; at university both sides use ${it("Lei")}. When you are unsure with an adult you don’t know, ${it("Lei")} is the safe choice.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${it('tu')} and ${it("Lei")} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "友人には近く、面接官には遠く",
  },
  {
    kicker: '5.9 · self-correction and fluency', title: "言い間違いを声に出して直す", sub: "自己点検、言い直し、自然なつなぎの言葉",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${it("ho andato")} (red), hears it, says ${it('scusa')} and repairs it with the right helper (blue): ${it('andare')} is a verb of motion, so it takes ${it('essere')}.</p>
      <p>${it(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), "聞いてみよう: 言い間違いとその言い直し")}
      <p>The repair is worth making when it is an error a listener notices, like the wrong helper or a wrong person. A tiny slip that changes nothing, let it go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, an Italian filler sounds natural where <i>umm</i> does not:</p>
      <p>${M.FILLERS.map(it).join(' · ')}</p>
      <p>The rubric’s lowest fluency level names frequent repetition and filler words like <i>umm</i>; one ${it('allora')} before a thought is not that.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "気づいて直された言い間違い",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "話すときに出典を示す", sub: "それぞれの考えの出どころを言う",
    body: `
      <p class="lede">Reference and cite sources appropriately. In a presentation or a Q&A answer, you cite by naming the source as you use it.</p>
      <p>The figure lifts one source at a time and threads it to the speaker (red). Phrases for it:</p>
      ${rows(M.CITES, ([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`)}
      <p>Citing does three jobs at once on the Project Q&A:</p>
      <ul>
        <li>It answers questions like ${it("Come hai trovato le informazioni?")} or ${it("Quale fonte ti è stata più utile?")} directly.</li>
        <li>It shows research, which the presentation’s task-completion row asks for: details drawn from what you found.</li>
        <li>It keeps the speech organized: each source a step in the answer.</li>
      </ul>
      <p>Say what kind of source it is and why it is trustworthy when it matters: ${it("un’intervista a un musicista della comunità, quindi un’opinione di prima mano")}.</p>`,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "それぞれの資料を話し手に結びつける",
  },
  {
    kicker: '5.11 · cultural comparison', title: "文化の比較をする", sub: "2つの共同体を、行ごとに",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The figure ties two columns together a row at a time.</p>
      <p>An example: ${M.COMPARE.left} (blue) against ${M.COMPARE.right}.</p>
      ${rows([['', "イタリア", 'US'], ...M.COMPARE.rows.map(r => [r.kind, r.a, r.b])], r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)}
      <p>A strong comparison has three moves, and the figure’s ties are the second one:</p>
      <ul>
        <li><b>Name the same thing in both</b>: compare like with like (two lunches, not a lunch and a holiday).</li>
        <li><b>Say how they are alike or different</b>: ${it("mentre, invece, a differenza di, come, sia… sia…")}.</li>
        <li><b>Explain why</b>: reach the perspective (reflect on its significance). ${it("In Italia molti ragazzi pranzano a casa con la famiglia, mentre nella mia scuola il pranzo è una pausa veloce tra una lezione e l’altra; questo mostra che…")}</li>
      </ul>
      <p>School days differ across Italy too: some schools run full days with a ${it('mensa')} (a school canteen), especially in primary school. Compare, don’t rank: ${it("la loro abitudine è migliore")} is an opinion; ${it("la loro abitudine riflette un altro modo di dare valore al tempo")} is understanding.</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "2つの列を、行ごとに結ぶ",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "プロジェクトのQ&Aを詳しく", sub: "4つの質問、各40秒、9点",
    body: `
      <p class="lede">発表のあとに、録音された聞き手があなたの見ていない ${M.QA.qs.length} つの質問をします。各質問は ${M.QA.plays} 回ずつ聞こえ、そのあと ${M.QA.seconds} 秒で答えます。試験の15%で、${M.QA.points} 点です。</p>
      ${say(M.QA.intro, "聞く：自己紹介", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `問い${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>採点の指針の4つの行：</p>
      ${rows(M.QA.rubric, ([a, n, b]) => `<tr><td>${a}</td><td>${n}</td><td>${b}</td></tr>`)}
      <p>どの答えにも使える型で、${M.QA.seconds} 秒でおよそ4文：${M.QA.shape.join(' → ')}。最初の文で質問に答え、理由を1つ、調査から例を1つ（出典を示して）挙げ、最後に、できれば視点か自分の共同体に結びつけます。</p>
      <p>上の質問3は、はっきりと比較を求めています。ルーブリックは少なくとも1つの答えにそれを求めるので、どの質問も求めなければ、自分から持ち込みましょう。質問4（${it("sarà ancora…?")}）は未来形を誘い、「もし」は条件法を誘い、${it("Penso che…")} は接続法を誘います。</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "1つの質問、そして40秒",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  italy: { text: "イタリアの典型的な1日：朝食、1時ごろの昼食、午後のおやつ、8時半ごろの夕食。時刻は家庭や地域によって違う。", facts: () => M.MEALS.it.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: "比較のための、アメリカの町の典型的な1日。", facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "Atlas のために書いた物語。ジュリアが移住するとも、誰かが悲しんでいるとも述べず、どちらも示している。", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "推測と、その手がかり" : p.clue > 0.5 && p.back < 0.5 ? "それを示唆する行" : "まだなし"]]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: "グラフが支える結論: 割合は年齢とともに下がる。レポートが原因を与える。", facts: () => [['from', `${M.SPORT.rows[0][1]}%`], ['to', `${M.SPORT.rows.at(-1)[1]}%`]] },
  radio: { text: "音声報告：記者とボローニャの学生（Atlas のために書いたもの）。", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "5つの手順としてのレース案内。それぞれが命令です。赤い手順は、理由を推測に任せています。", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["出る手順", `${n} of ${M.STEPS.length}`], ['inferred', "新しい靴は、先に履き慣らす"]]; } },
  levers: { text: "引き金。確信のために倒すと、節は直説法のまま。意見や疑いのためには、congiuntivo をとる。", facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'congiuntivo' : 'indicative']]; } },
  clause: { text: "節: 毎回同じ言葉で、変わるのは動詞の法だけ。", facts: () => [['indicative', M.CLAUSE.ind], ['congiuntivo', M.CLAUSE.sub]] },
  two: { text: "主語が2つ：一人が感じ、別の人が行う。Che ＋ congiuntivo。", facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: "主語が1つ：同じ人が感じ、行う。Di ＋ 不定詞。", facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: "時間。今より少し前から、あとまで。", facts: () => [['futuro', "計画: will"], ['condizionale', "仮説: would"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? "計画は、未来形で" : "仮説は条件法で、起こらないかもしれないので、線の上に"}.`, facts: () => [[q.it, q.en]] }])),
  road: { text: "道筋：da（〜から）は旅の出発点、per（〜を通って）は通り過ぎる都市。", facts: () => M.PREP.filter(r => r[0] === 'da' || r[0] === 'per').map(r => [r[1], r[2]]) },
  goal: { text: "目的地：都市の前では a、国や地域の前では in。", facts: () => M.PREP.filter(r => r[0] === 'a' || r[0] === 'in').map(r => [r[1], r[2]]) },
  pair: { text: "あなたと、呼びかける相手。へだたりが言葉づかいで、tu なら近く、Lei なら遠い。", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: "話された文: 言い間違いは残り(言ってしまったので)、言い直しがそれに続く。", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "あなたの資料: 記事、インタビュー、グラフ。", facts: () => [['sources', '3']] },
  speaker: { text: "あなたが発表する: それぞれの考えが、出典の名前とともに届く。", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "声に出して言う出典。", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `文化の比較: ${M.COMPARE.left}と${M.COMPARE.right}を、行ごとに結ぶ。`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "対話相手(録音)と、あなた。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "4つの質問。それぞれ2回聞けて、事前には見られない。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "各答えに四十秒: 4文ほど。", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
