// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "聞く") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第5章", title: "現代の生活", sub: "日常生活と、共同体どうしの比較",
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${es(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${M.MEALS.es.es} (red) and ${M.MEALS.us.es} (blue). The meals land at different hours. In Spain the main meal, ${es("la comida")}, comes at about ${M.clock(M.MEALS.es.meals[1][1])} and dinner around ${M.clock(M.MEALS.es.meals[3][1])}, with a ${es('merienda')} (an afternoon snack) between; in many US towns lunch is at noon and dinner by ${M.clock(M.MEALS.us.meals[2][1])}. These are typical times, not rules, and they vary by family and region.</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a long midday meal says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'madrid', look: {}, scene: 'day',
    fig: "1日、2つの共同体",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "行間を読む", sub: "文学作品: 示しているが、言ってはいないこと",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), "物語を聞く", 'lecture')}
      <p>The story never says that Lucía is emigrating, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>${r.line + 1}文目: ${r.says}</td><td>${r.means}</td></tr>`)}
      <p>Inference questions look like ${es("¿Qué se puede inferir de…?")}, ${es("¿Qué sugiere la frase…?")} or ${es("¿Por qué nadie habló en el coche?")} The right answer is never stated in the text, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${es("Solo ida")} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: "物語が示していること",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "2つの資料から結論を導く", sub: "グラフ、レポート、そして両方から導かれること",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${M.SPORT.place}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="es">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : '%'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas; Argentine voices):</p>
      ${say(M.REPORT, "レポートを聞く", 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]}% to ${M.SPORT.rows.at(-1)[1]}%. The report gives a cause: university and weekend jobs (${es("ya no me daban los tiempos")}, I didn’t have the time any more). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose evening clubs.</p>
      <p>A logical conclusion stays inside the evidence. ${es("Los jóvenes argentinos odian el deporte")} goes far beyond it; ${es("los horarios de estudio y trabajo influyen en el abandono del deporte")} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "棒を貫く傾向",
  },
  {
    kicker: '5.3 · instructional guidance', title: "指示の案内", sub: "聞いた手順の一式: 何をするか、そしてなぜか",
    body: `
      <p class="lede">手順の案内は聞く課題の一つで、何かのやり方を伝える録音です。問いは、何をするか、どの順番か、ある手順の理由は何かを尋ねます。</p>
      <p>レースの主催者からのメッセージ（Atlas のために書かれたもの。スペインの声）：</p>
      ${say(M.STEPS.map(st => ['A', st.es]), "案内を聞く", 'announcement')}
      ${rows(M.STEPS, st => `<tr><td lang="es">${st.es}</td><td>${st.en}</td></tr>`)}
      <p>手順は<b>命令形</b>（${es("inscríbete, recoge, bebe, para, avisa")}）です。否定の命令は接続法の形を使います（${es("no estrenes")}）。順序を示す語を聞き取りましょう：${es("primero, antes de, después, por último, si…")}。</p>
      <p>赤い手順は推論が必要です。${es(M.STEPS[M.STEP_INFER].es)} は理由を述べていません。それを補うのはあなたです。新しい靴は靴ずれの原因になるので、すでに履き慣らした靴を履く、ということです。${es("¿Por qué se recomienda no estrenar zapatillas?")} のような問いは、まさにその手順から目的への一歩を期待しています。</p>`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "5つの手順。1つは行間を読む",
  },
  {
    kicker: '5.4 · the subjunctive after doubt', title: "疑いと確信", sub: "前に来る語が法を決める",
    body: `
      <p class="lede">同じ節でも、前にある動詞によって法が変わります。確信には直説法が残り、疑いと否定には接続法を取ります。</p>
      <p>図の各レバーが引き金です。倒すと、節の動詞が切り替わります：</p>
      ${rows(M.DOUBT, d => `<tr><td lang="es">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en} スケジュールは健康的だ</td><td>${d.mood === 'subj' ? 'subjunctive' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>接続法</b>：${M.MORE_DOUBT.subj.map(es).join(', ')}。</li>
        <li><b>直説法</b>：${M.MORE_DOUBT.ind.map(es).join(', ')}。</li>
      </ul>
      <p>落とし穴は否定です：${es("creo que es")} ですが ${es("no creo que sea")}；${es("dudo que sea")} ですが ${es("no dudo que es")}。話し手がその節を真実として示しているかを考えましょう。そうなら直説法、疑われたり、否定されたり、可能性にすぎなければ接続法です。</p>
      <p>意見を述べる課題では、これが絶えず必要になります：${es("No creo que el móvil sea el problema; creo que el problema es…")}</p>`,
    cam: { target: [ST.doubt, 0.8, 0], az: 0, el: 40, dist: 34 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: "レバーが節を切り替える",
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: "他の人についての気持ち", sub: "que + 接続法、または不定詞",
    body: `
      <p class="lede">ほかの人がすることに反応するときは、節が接続法を取ります。自分自身がすることに反応するときは、不定詞を使います。</p>
      <ul>
        <li>${es(M.EMOTION.two.words.join(' ') + '.')}（${M.EMOTION.two.en}）主語が2つ、${es('yo')} が感じ、${es('tú')} が来ます：${es('que')} + 接続法（赤）。</li>
        <li>${es(M.EMOTION.one.words.join(' ') + '.')}（${M.EMOTION.one.en}）主語は一つ：不定詞（青）。</li>
      </ul>
      <p>感情と判断の引き金：</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="es">${a}…</td><td>${b}…</td></tr>`)}
      <p>接続法現在の形は、母音を入れ替えます。<i>-ar</i> 動詞は <i>e</i> を取り（${es("hablar → hable, hables")}）、<i>-er/-ir</i> 動詞は <i>a</i> を取り（${es("comer → coma; vivir → viva")}）、yo の形（${es("tener → tengo → tenga; venir → vengo → venga")}）を土台にします。</p>
      <p>プロジェクトの質疑応答では、${es("Me sorprendió que…")} や ${es("Es una pena que…")} で反応することが、言語運用の項目が評価する構造の多様さを示します。</p>`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: "主語が2つか、1つか",
  },
  {
    kicker: '5.6 · future and conditional', title: "計画と仮説", sub: "起こること、そして起こりうること",
    body: `
      <p class="lede">未来形は、計画を時間軸の上に置き、条件法は、その上に可能性を浮かべます。</p>
      <p>図では、2つの計画が帯の上に着地し（青）、一つの仮定がその上に浮かんでいます（赤）：</p>
      ${rows(M.PLANS, q => `<tr><td lang="es">${q.es}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>どちらも不定詞全体を土台にし、それぞれ一組の語尾を取ります：</p>
      ${rows([['', 'future', 'conditional'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="es">${c}</td>`).join('')}</tr>`)}
      <p>どちらでも語幹が短くなる動詞が少しあります：${M.STEMS.map(([a, b]) => es(`${a} → ${b}`)).join(', ')}（${es("tendré, tendría")}）。</p>
      <p>現在や未来についての仮定の型は、${es('si')} + 接続法過去、続いて条件法です：${es(M.PLANS[2].es)} 確かなことには未来形（${es("En veinte años, la música seguirá…")}）、想像することには条件法を使います。そうすれば、質疑応答の「もし〜だったら」という問いに、正しい法で答えられます。</p>`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "時間軸の上の計画、その上の願い",
  },
  {
    kicker: '5.7 · por and para', title: "por と para", sub: "通り抜ける道と、目標",
    body: `
      <p class="lede">どちらも <i>for</i> と訳せますが、向いている方向が違います。${es('para')} は先にある目標を指し、${es('por')} は経路、原因、交換を見ます。</p>
      <p>図では、旅人が ${es("por el centro")}（青、通った経路）を歩いて、${es("para Lima")}（赤、目的地）へ向かいます：</p>
      ${rows(M.PORPARA, ([w, use, a, b]) => `<tr><td lang="es">${w}</td><td>${use}</td><td lang="es">${a}</td><td>${b}</td></tr>`)}
      <p>簡単な判定法：<i>in order to</i>（〜するために）、<i>toward</i>（〜へ向かって）、<i>by (a deadline)</i>（〜までに）と言い換えられるなら ${es('para')}、<i>through</i>（〜を通って）、<i>because of</i>（〜のために）、<i>in exchange for</i>（〜と引き換えに）、<i>by means of</i>（〜によって）と言い換えられるなら ${es('por')} です。</p>
      <p>${es('por')} を使う決まり文句は、丸ごと覚える価値があります：${es("por eso")}（だから）、${es("por ejemplo")}、${es("por fin")}、${es("por lo tanto")}（したがって）、${es("por un lado… por otro…")}。最後の3つは、採点基準が探す結束の手段です。</p>`,
    cam: { target: [ST.porpara, 1, 0.6], az: -8, el: 30, dist: 54 }, lit: 'goal', look: {}, scene: 'porpara',
    fig: "町を通り抜けて、目標へ",
  },
  {
    kicker: '5.8 · register', title: "レジスタ", sub: "話しかける相手との距離の近さ",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="es">${s.es}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${es('tú')} or ${es('usted')}. It is also vocabulary (${es("¿Me podría decir…?")} against ${es("¿Me dices…?")}), greetings (${es("Buenos días")} against ${es("¿Qué tal?")}), and how much slang you use.</p>
      <p>Which form to use depends on the place and the relationship: in Spain many students say ${es('tú')} to their teachers; in much of Latin America ${es('usted')} is usual with teachers and older people, and some families use it with grandparents. When you are unsure, ${es('usted')} is the safe choice with an adult you don’t know.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${es('tú')} and ${es('usted')} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "友人には近く、面接官には遠く",
  },
  {
    kicker: '5.9 · self-correction and fluency', title: "言い間違いを声に出して直す", sub: "自己点検、言い直し、自然なつなぎの言葉",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${es('fue')} (red) where ${es('fui')} was needed, hears it, says ${es('perdón')} and repairs it (blue):</p>
      <p>${es(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), "聞いてみよう: 言い間違いとその言い直し")}
      <p>The repair is worth making when it changes meaning (${es('fue')} means <i>he or she went</i>; ${es('fui')} means <i>I went</i>). A tiny slip that doesn’t, let it go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, a Spanish filler sounds natural where <i>umm</i> does not:</p>
      <p>${M.FILLERS.map(es).join(' · ')}</p>
      <p>The rubric’s lowest fluency level names “frequent repetition, filler words (e.g., umm, uh)”; one ${es('pues')} before a thought is not that.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "気づいて直された言い間違い",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "話すときに出典を示す", sub: "それぞれの考えの出どころを言う",
    body: `
      <p class="lede">Reference and cite sources appropriately. In a presentation or a Q&A answer, you cite by naming the source as you use it.</p>
      <p>The figure lifts one source at a time and threads it to the speaker (red). Phrases for it:</p>
      ${rows(M.CITES, ([a, b]) => `<tr><td lang="es">${a}</td><td>${b}</td></tr>`)}
      <p>Citing does three jobs at once on the Project Q&A:</p>
      <ul>
        <li>It answers questions like ${es("¿Cómo encontraste la información?")} or ${es("¿Qué fuente te ayudó más?")} directly.</li>
        <li>It shows research, which the presentation’s task-completion row asks for (“relevant details that are drawn from” research).</li>
        <li>It keeps the speech organized: each source a step in the answer.</li>
      </ul>
      <p>Say what kind of source it is and why it is trustworthy when it matters: ${es("una entrevista con un músico de la comunidad, así que es una opinión de primera mano")}.</p>`,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "それぞれの資料を話し手に結びつける",
  },
  {
    kicker: '5.11 · cultural comparison', title: "文化の比較をする", sub: "2つの共同体を、行ごとに",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The figure ties two columns together a row at a time.</p>
      <p>An example: ${M.COMPARE.left} (blue) against ${M.COMPARE.right}.</p>
      ${rows([['', "スペイン", 'US'], ...M.COMPARE.rows.map(r => [r.kind, r.a, r.b])], r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)}
      <p>A strong comparison has three moves, and the figure’s ties are the second one:</p>
      <ul>
        <li><b>Name the same thing in both</b>: compare like with like (two midday meals, not a meal and a holiday).</li>
        <li><b>Say how they are alike or different</b>: ${es("mientras que, en cambio, a diferencia de, al igual que, tanto… como…")}.</li>
        <li><b>Explain why</b>: reach the perspective (reflect on its significance). ${es("En España la comida es una pausa compartida, mientras que en mi instituto el almuerzo es un descanso rápido entre clases; esto muestra que…")}</li>
      </ul>
      <p>Compare, don’t rank. ${es("Su costumbre es mejor")} is an opinion; ${es("su costumbre refleja otra forma de valorar el tiempo")} is understanding.</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "2つの列を、行ごとに結ぶ",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "プロジェクトのQ&Aを詳しく", sub: "4つの質問、各40秒、9点",
    body: `
      <p class="lede">発表のあと、録音された対話の相手が、見たことのない問いを ${M.QA.qs.length} 問します。各問いを ${M.QA.plays} 回聞き、${M.QA.seconds} 秒で答えます。試験の15%で、${M.QA.points} 点です。</p>
      ${say(M.QA.intro, "聞く：自己紹介", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `問い${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>採点基準の4つの項目：</p>
      ${rows(M.QA.rubric, ([a, n, b]) => `<tr><td>${a}</td><td>${n}</td><td>${b}</td></tr>`)}
      <p>どの答えにも使える型で、${M.QA.seconds} 秒でおよそ4文：${M.QA.shape.join(' → ')}。最初の文で問いに答え、理由を一つ、調査からの例を一つ（出典を示して）挙げ、最後に、できれば視点や自分の共同体に結びつけます。</p>
      <p>上の問い3は、比較をはっきりと求めています。採点基準は、少なくとも一つの答えでそれを求めているので、どの問いも求めていなければ、自分で入れましょう。問い4（${es('¿seguirá…?')}）は未来形を促し、「もし〜だったら」は条件法を促します。</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "1つの質問、そして40秒",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  madrid: { text: "マドリードのふつうの一日：朝食、午後の中ごろの主な食事、午後の軽食、遅い夕食。時刻は家庭によって違います。", facts: () => M.MEALS.es.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: "比較のための、アメリカの町の典型的な1日。", facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "Atlas のために書かれた物語。ルシアが移住するとも、誰かが悲しんでいるとも書いていません。どちらも示しているのです。", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "推測と、その手がかり" : p.clue > 0.5 && p.back < 0.5 ? "それを示唆する行" : "まだなし"]]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: "グラフが支える結論: 割合は年齢とともに下がる。レポートが原因を与える。", facts: () => [['from', `${M.SPORT.rows[0][1]}%`], ['to', `${M.SPORT.rows.at(-1)[1]}%`]] },
  radio: { text: "音声報道：アルゼンチン、コルドバの記者と学生（Atlas のために書かれたもの）。", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "5つの手順としてのレース案内。それぞれが命令です。赤い手順は、理由を推測に任せています。", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["出る手順", `${n} of ${M.STEPS.length}`], ['inferred', "新しい靴は、先に履き慣らす"]]; } },
  levers: { text: "引き金。確信を示すものを倒すと、節は直説法のまま。疑いや否定を示すものでは、接続法を取ります。", facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "節: 毎回同じ言葉で、変わるのは動詞の法だけ。", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.sub]] },
  two: { text: "主語が2つ: 1人が感じ、別の人が行う。Que + 接続法。", facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: "主語は一つ：同じ人が感じ、行動する。不定詞。", facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: "時間。今より少し前から、あとまで。", facts: () => [['future', "計画: will"], ['conditional', "仮説: would"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? "計画は、未来形で" : "仮説は条件法で、起こらないかもしれないので、線の上に"}.`, facts: () => [[q.es, q.en]] }])),
  road: { text: "Por：通り抜ける道、原因、交換、手段。", facts: () => M.PORPARA.filter(r => r[0] === 'por').map(r => [r[1], r[2]]) },
  goal: { text: "Para：目的地、目的、期限、受取人。", facts: () => M.PORPARA.filter(r => r[0] === 'para').map(r => [r[1], r[2]]) },
  pair: { text: "あなたと、呼びかける相手。その隔たりがレジスターです。tú では近く、usted では遠くなります。", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: "話された文: 言い間違いは残り(言ってしまったので)、言い直しがそれに続く。", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "あなたの資料: 記事、インタビュー、グラフ。", facts: () => [['sources', '3']] },
  speaker: { text: "あなたが発表する: それぞれの考えが、出典の名前とともに届く。", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "声に出して言う出典。", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `文化の比較: ${M.COMPARE.left}と${M.COMPARE.right}を、行ごとに結ぶ。`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "対話相手(録音)と、あなた。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "4つの質問。それぞれ2回聞けて、事前には見られない。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "各答えに四十秒: 4文ほど。", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
