// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the story, the race guide, the audio scripts) is written
// for Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "聞く") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;

export const PAGES = [
  {
    kicker: "第5章", title: "現代の生活", sub: "日常生活と、共同体どうしの比較",
    body: `
      <p class="lede">Unit 5 is about how people live now: school and work, food and health, sports, media, travel. It is also where the course asks you to compare.</p>
      <p>The CED’s essential questions for the unit:</p>
      <ul>${M.ESSENTIAL.map(([a, b]) => `<li>${fr(a)} (${b})</li>`).join('')}</ul>
      <p>The figure runs one day on two strips: ${fr(M.MEALS.fr.fr)} (red) and ${fr(M.MEALS.us.fr)} (blue). In France lunch, ${fr("le déjeuner")}, is usually around ${M.clock(M.MEALS.fr.meals[1][1])} and is often a sit-down meal; children have ${fr("le goûter")}, an afternoon snack, around ${M.clock(M.MEALS.fr.meals[2][1])} after school; and ${fr("le dîner")} comes late by US standards, around ${M.clock(M.MEALS.fr.meals[3][1])}. In many US towns dinner is over by ${M.clock(M.MEALS.us.meals[2][1] + 1)}. These are typical times, not rules; they vary by family, region and country (in Quebec and in Belgium, ${fr("le dîner")} is the midday meal and ${fr("le souper")} the evening one).</p>
      <p>A schedule is a <b>practice</b>. The interesting question is the <b>perspective</b> under it, and that is what the unit’s comparison tasks ask for: not “they eat later”, but what a protected lunch hour says about how a community values time, work and company.</p>
      <p>The unit’s recommended contexts: ${M.CONTEXTS.join(', ')}. Its interpretive skills are the hardest two in the course, drawing conclusions and inferring what is implied; its speaking skills prepare the Project Q&A.</p>`,
    cam: { target: [ST.day - 0.6, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'paris', look: {}, scene: 'day',
    fig: "1日、2つの共同体",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "行間を読む", sub: "文学作品: 示しているが、言ってはいないこと",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely say how anyone feels; they show it.</p>
      <p>Read this short story, written for Atlas and set in Dakar, Senegal:</p>
      ${passage(M.STORY.lines)}
      ${say(M.STORY.lines.map(l => ['A', l]), "物語を聞く", 'lecture')}
      <p>The story never says that Awa is leaving for good, or that her family is sad. The figure lights the line that implies the first (red) and the clues that support the second (blue):</p>
      ${rows(M.STORY.infer, r => `<tr><td>${r.line + 1}文目: ${r.says}</td><td>${r.means}</td></tr>`)}
      <p>The verbs ${fr("posa, parla, serra")} are the <b>passé simple</b>, the literary past tense. You will not need to produce it, but literary texts on the exam use it, so recognize it as an ordinary past: ${fr("il parla")} means ${fr("il a parlé")}.</p>
      <p>Inference questions look like ${fr("Que peut-on déduire de… ?")}, ${fr("Que suggère la phrase… ?")} or ${fr("Pourquoi personne ne parle-t-il dans la voiture ?")} The right answer is never stated, but every part of it is supported by something that is. Two tests for each choice:</p>
      <ul>
        <li>Can you point to the words that support it? A choice that is plausible but rests on nothing in the text is a trap.</li>
        <li>Is it the smallest step from the text? ${fr("Un aller simple")} supports “she is leaving for a long time”, not “she is angry with her parents”.</li>
      </ul>`,
    cam: { target: [ST.infer, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'story', look: {}, scene: 'infer',
    fig: "物語が示していること",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "2つの資料から結論を導く", sub: "グラフ、レポート、そして両方から導かれること",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the last questions usually need both sources.</p>
      <p>The chart (${fr(M.SPORT.place)}):</p>
      ${rows([['', '%'], ...M.SPORT.rows], ([a, b]) => `<tr><td lang="fr">${a || M.SPORT.title}</td><td>${b}${b === '%' ? '' : ' %'}</td></tr>`)}
      <p>The report, with a reporter and a student (written for Atlas; Quebec voices):</p>
      ${say(M.REPORT, "レポートを聞く", 'report', M.REPORT_LANG)}
      <p>Each source alone gives a fact. The chart shows a trend (drawn red through the bars): the share falls with every age group, from ${M.SPORT.rows[0][1]} % to ${M.SPORT.rows.at(-1)[1]} %. The report gives a cause: college and a weekend job (${fr("je n’avais plus le temps")}). Together they support a conclusion neither states: young people drop sport because adult schedules leave no room for it, which is why coaches propose evening leagues.</p>
      <p>Listen for Quebec words: ${fr("le cégep")} is the college most Quebec students attend after secondary school, ${fr("une job")} is a job (feminine in Quebec, ${fr("un job")} in France), ${fr("la fin de semaine")} is the weekend (${fr("le week-end")} in France), and ${fr("le soccer")} is football. Note also that French writes a space before %.</p>
      <p>A logical conclusion stays inside the evidence. ${fr("Les jeunes Québécois détestent le sport")} goes far beyond it; ${fr("les horaires d’études et de travail expliquent en partie l’abandon du sport")} is supported by both sources.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 44 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "棒を貫く傾向",
  },
  {
    kicker: '5.3 · instructional guidance', title: "指示の案内", sub: "聞いた手順の一式: 何をするか、そしてなぜか",
    body: `
      <p class="lede">手順の案内は、リスニングの課題タイプです。何かのやり方を伝える録音です。問題は、何をするか、どんな順番か、そして手順の背後にある理由を問います。</p>
      <p>ダカールで開かれるファンランの主催者のメッセージ(Atlas のために書かれたもの。セネガルの声):</p>
      ${say(M.STEPS.map(st => ['A', st.fr]), "案内を聞く", 'announcement', M.GUIDE_LANG)}
      ${rows(M.STEPS, st => `<tr><td lang="fr">${st.fr}</td><td>${st.en}</td></tr>`)}
      <p>手順は、${fr('vous')}の形の<b>命令</b>です。これは、主語を除いた現在形にすぎません: ${fr("vous buvez → buvez")}、${fr("vous récupérez → récupérez")}。代名動詞は、動詞のあとに代名詞を残し、ハイフンでつなぎます(${fr("inscrivez-vous, arrêtez-vous")})。否定文では、代名詞が前に戻ります(${fr("ne vous arrêtez pas")})。手順の順序を示す言葉に耳をすませましょう: ${fr("d’abord, avant de, ensuite, enfin, si…")}。</p>
      <p>赤い手順には推測が必要です。${fr(M.STEPS[M.STEP_INFER].fr)}は理由を述べていません。それを補うのはあなたです。新しい靴は靴ずれの原因になるので、履き慣らした靴で走る、ということです。${fr("Pourquoi conseille-t-on de ne pas courir avec des chaussures neuves ?")}のような問題は、まさにこの、指示からその目的へ進む一歩を期待しています。</p>`,
    cam: { target: [ST.guide, 0.6, 0], az: -6, el: 50, dist: 42 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "5つの手順。1つは行間を読む",
  },
  {
    kicker: '5.4 · the subjunctive after doubt', title: "疑いと確信", sub: "前に来る語が法を決める",
    body: `
      <p class="lede">同じ節でも、前に来る動詞によって法が変わります。確信は直説法のまま、疑いと否定は接続法を取ります。</p>
      <p>図のレバーはそれぞれ引き金です。それを倒すと、節の動詞が切り替わります:</p>
      ${rows(M.DOUBT, d => `<tr><td lang="fr">${d.t} ${M.CLAUSE.subj} <b>${d.mood === 'subj' ? M.CLAUSE.sub : M.CLAUSE.ind}</b> ${M.CLAUSE.rest}.</td><td>${d.en} この時間割は妥当だ</td><td>${d.mood === 'subj' ? 'subjunctive' : 'indicative'}</td></tr>`)}
      <ul>
        <li><b>接続法</b>: ${M.MORE_DOUBT.subj.map(fr).join(', ')}。</li>
        <li><b>直説法</b>: ${M.MORE_DOUBT.ind.map(fr).join(', ')}。</li>
      </ul>
      <p>罠は否定です: ${fr("je crois qu’il est")}、しかし${fr("je ne crois pas qu’il soit")}。話し手がその節を真実として示しているかを考えましょう。そうなら直説法、疑っている、否定している、あるいはありうるだけなら、接続法です。</p>
      <p>力のある生徒でも引っかかる2組があります: ${fr("il est possible que")}は接続法を取りますが、${fr("il est probable que")}は直説法を取ります。そして${fr("espérer que")}は、願いのように聞こえますが、直説法を取ります(${fr("j’espère qu’il viendra")})。</p>
      <p>意見を述べる課題では、これがいつも必要です: ${fr("Je ne pense pas que le portable soit le problème ; je pense que le problème, c’est…")}</p>`,
    cam: { target: [ST.doubt, 0.8, 0.6], az: 0, el: 40, dist: 44 }, lit: 'levers', look: {}, scene: 'doubt',
    fig: "レバーが節を切り替える",
  },
  {
    kicker: '5.5 · the subjunctive after emotion', title: "他の人についての気持ち", sub: "que + 接続法、または de + 不定詞",
    body: `
      <p class="lede">ほかの人がすることに反応するときは、節が接続法を取ります。自分自身がすることに反応するときは、${fr('de')} + 不定詞を使います。</p>
      <ul>
        <li>${fr(M.EMOTION.two.words.join(' ') + '.')}(${M.EMOTION.two.en})主語が2つ。${fr('je')}が感じ、${fr('tu')}が来る: ${fr('que')} + 接続法(赤)。</li>
        <li>${fr(M.EMOTION.one.words.join(' ') + '.')}(${M.EMOTION.one.en})主語は1つ: ${fr('de')} + 不定詞(青)。</li>
      </ul>
      <p>感情と判断の引き金:</p>
      ${rows(M.EMOTION.triggers, ([a, b]) => `<tr><td lang="fr">${a}…</td><td>${b}…</td></tr>`)}
      <p>接続法現在は、現在形の${fr('ils')}の形をもとにつくります。${fr('-ent')}を除き、${M.SUBJ_END.map(fr).join(', ')}をつけます。${fr("Ils finissent → que je finisse")}、${fr("ils viennent → que tu viennes")}(${fr("que nous venions")}は、${fr('nous')}の形から)。いくつかの動詞は不規則です: ${M.SUBJ_IRR.map(([a, b]) => `${fr(a)} → ${fr(b)}`).join(', ')}。</p>
      <p>${fr("avoir peur que")}のあと、丁寧なフランス語では、否定しない${fr('ne')}、つまり<i>ne explétif</i>(虚辞の ne)が加わることがよくあります: ${fr("J’ai peur qu’il ne pleuve")}は「雨が降るのではないかと心配だ」という意味です。読むときには出てきます。自分で使う必要はありません。</p>
      <p>プロジェクトのQ&Aでは、${fr("J’ai été surpris que…")}や${fr("C’est dommage que…")}で反応すると、言語コントロールの項目が評価する構文の多様さを示せます。</p>`,
    cam: { target: [ST.emotion, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'two', look: {}, scene: 'emotion',
    fig: "主語が2つか、1つか",
  },
  {
    kicker: '5.6 · future and conditional', title: "計画と仮説", sub: "起こること、そして起こりうること",
    body: `
      <p class="lede">未来形は、計画を時間軸の上に置き、条件法は、可能性をその上に浮かべます。</p>
      <p>図では、2つの計画が帯(青)の上に着地し、仮説(赤)がその上に浮かびます:</p>
      ${rows(M.PLANS, q => `<tr><td lang="fr">${q.fr}</td><td>${q.en}</td><td>${q.kind}</td></tr>`)}
      <p>どちらも不定詞をもとにつくります(<i>-re</i> の動詞は <i>e</i> を落とします: ${fr("prendre → je prendrai")})。未来形は${fr('avoir')}の語尾を取り、条件法は半過去の語尾を取ります:</p>
      ${rows([['', 'future', 'conditional'], ...M.PERSONS.map((p, i) => [p, M.FUT[i], M.COND[i]])], r => `<tr>${r.map(c => `<td lang="fr">${c}</td>`).join('')}</tr>`)}
      <p>不規則な語幹は、両方に共通です: ${M.STEMS.map(([a, b]) => fr(`${a} → ${b}`)).join(', ')}(${fr("j’aurai, j’aurais")})。</p>
      <p>英語にはない2つの規則。${fr('si')}のあとには、未来形も条件法も決して置きません: ${fr(M.PLANS[2].fr)}(${fr('si')} + 半過去、そして条件法)。未来を表す${fr('quand')}のあとでは、英語が現在形を使うところで、フランス語は未来形を使います: ${fr("Quand j’arriverai, je t’appellerai")}(着いたら、電話します)。</p>`,
    cam: { target: [ST.future + 1, 1.8, 0], az: -6, el: 24, dist: 40 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "時間軸の上の計画、その上の願い",
  },
  {
    kicker: '5.7 · depuis, pendant, il y a', title: "どれだけの間、どれだけ前", sub: "時間を測る3つの方法",
    body: `
      <p class="lede">英語は2つの異なる場面で<i>for</i>と言います。フランス語はそれらを分け、<i>ago</i>にはさらに3つ目の語を使います。</p>
      <p>図は、1つの人生を年の帯に並べます。今は右端です:</p>
      ${rows(M.TIMES, t => `<tr><td lang="fr">${t.fr}</td><td>${t.en}</td><td>${t.tense}</td></tr>`)}
      <ul>
        <li>${fr("Pendant")}(青)は、終わった期間を測ります。複合過去を使います。ダカールの年月は終わっています。</li>
        <li>${fr("Il y a")}(青い杭)は、過去の1つの時点を示します: <i>ago</i>。</li>
        <li>${fr("Depuis")}(赤)は、まだ続いている期間を測るので、<b>現在形</b>を取ります: ${fr("J’habite à Lyon depuis trois ans")}、英語では「I have lived」と言うところです。${fr("j’ai habité… depuis")}と言うのは、定番の誤りです。</li>
      </ul>
      <p>同じ考えには、耳にするほかの2つの形があります: ${fr("Ça fait trois ans que j’habite à Lyon")}と${fr("Il y a trois ans que j’habite à Lyon")}(どちらも現在形)。${fr("Depuis")}は、起点を示して${fr("depuis quand ?")}にも答えます: ${fr("depuis 2023, depuis septembre")}。</p>
      ${one(M.TIMES.map(t => t.fr).join(' '), "聞いてみよう: 時間を測る3つの方法")}`,
    cam: { target: [ST.depuis - 1, 1.2, 0.4], az: -6, el: 30, dist: 40 }, lit: 'depuis', look: {}, scene: 'depuis',
    fig: "終わった、〜前、まだ続いている",
  },
  {
    kicker: '5.8 · register', title: "レジスタ", sub: "話しかける相手との距離の近さ",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The figure draws register as distance.</p>
      ${rows(M.SITUATIONS, s => `<tr><td>${s.who}</td><td lang="fr">${s.fr}</td><td>${s.form}</td></tr>`)}
      <p>Register is more than ${fr('tu')} or ${fr('vous')}. It is also how much of the sentence you keep. Casual speech drops and shortens; careful speech keeps every word:</p>
      ${rows([['casual', 'careful'], ...M.CASUAL], ([a, b]) => `<tr><td lang="fr">${a}</td><td lang="fr">${b}</td></tr>`)}
      <p>Where ${fr('tu')} begins depends on the community. In Quebec, ${fr("le tutoiement")} is common well beyond family and friends, including in many workplaces; in France, students say ${fr('vous')} to their teachers, and adults meeting at work start with ${fr('vous')} until one of them suggests ${fr("on se tutoie ?")}; in much of West Africa, ${fr('vous')} with an older person is a mark of respect. When you are unsure, ${fr('vous')} is the safe choice with an adult you don’t know.</p>
      <p>On the exam, the Q&A’s interlocutor sets the register in the question. Answer in the form you are addressed in, and stay consistent: switching between ${fr('tu')} and ${fr('vous')} in one answer reads as a lack of control.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "友人には近く、面接官には遠く",
  },
  {
    kicker: '5.9 · self-correction and fluency', title: "言い間違いを声に出して直す", sub: "自己点検、言い直し、自然なつなぎの言葉",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction in spoken exchanges. In speech you cannot erase, so you repair.</p>
      <p>In the figure, a speaker says ${fr("j’ai allé")} (red), hears the wrong auxiliary, says ${fr('pardon')} and repairs it (blue):</p>
      <p>${fr(M.FIX.words.join(' '))}</p>
      ${one(M.FIX.words.join(' '), "聞いてみよう: 言い間違いとその言い直し")}
      <p>Repair what a listener will notice: the wrong auxiliary (${fr('aller')} takes ${fr('être')}), a wrong tense, a word that changes the meaning. A tiny slip that is barely heard, let go: stopping to fix every ending costs fluency, which has its own row.</p>
      <p>The exam asks for an appropriate rate of speech and effective intonation. When you need a second to think, a French connector buys it naturally:</p>
      <p>${M.FILLERS.map(fr).join(' · ')}</p>
      <p>${fr("Euh")} is the French <i>umm</i>; the fluency row’s lowest level names “frequent repetition, filler words (e.g., umm, uh)”. One ${fr('bon…')} before a thought is not that; a ${fr('euh')} in every sentence is.</p>`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "気づいて直された言い間違い",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "話すときに出典を示す", sub: "それぞれの考えの出どころを言う",
    body: `
      <p class="lede">Reference and cite sources appropriately. In a presentation or a Q&A answer, you cite by naming the source as you use it.</p>
      <p>The figure lifts one source at a time and threads it to the speaker (red). Phrases for it:</p>
      ${rows(M.CITES, ([a, b]) => `<tr><td lang="fr">${a}</td><td>${b}</td></tr>`)}
      <p>(In Quebec an interview is ${fr("une entrevue")}; in France ${fr("une interview")} or ${fr("un entretien")}.)</p>
      <p>Citing does three jobs at once on the Project Q&A:</p>
      <ul>
        <li>It answers questions like ${fr("Comment avez-vous trouvé les informations ?")} or ${fr("Quelle source vous a le plus aidé ?")} directly.</li>
        <li>It shows research, which the presentation’s task-completion row asks for (details “drawn from” your research).</li>
        <li>It keeps the speech organized: each source a step in the answer.</li>
      </ul>
      <p>Say what kind of source it is and why it is trustworthy when it matters: ${fr("une interview avec un musicien de la communauté, donc un témoignage de première main")}.</p>`,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "それぞれの資料を話し手に結びつける",
  },
  {
    kicker: '5.11 · cultural comparison', title: "文化の比較をする", sub: "2つの共同体を、行ごとに",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The figure ties two columns together a row at a time.</p>
      <p>An example: ${M.COMPARE.left} (blue) against ${M.COMPARE.right}.</p>
      ${rows([['', "フランス", 'US'], ...M.COMPARE.rows.map(r => [r.kind, r.a, r.b])], r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`)}
      <p>French school canteens follow national nutrition rules (an order of 30 September 2011 sets the four or five courses and how often each kind of dish may be served), which is itself a product that shows the perspective.</p>
      <p>A strong comparison has three moves, and the figure’s ties are the second one:</p>
      <ul>
        <li><b>Name the same thing in both</b>: compare like with like (two school lunches, not a lunch and a holiday).</li>
        <li><b>Say how they are alike or different</b>: ${fr("alors que, tandis que, par contre, contrairement à, comme, de même que")}.</li>
        <li><b>Explain why</b>: reach the perspective (reflect on its significance). ${fr("En France, le déjeuner à la cantine fait partie de l’éducation, alors que dans mon lycée, c’est une pause rapide entre deux cours ; cela montre que…")}</li>
      </ul>
      <p>Compare, don’t rank. ${fr("Leur coutume est meilleure")} is an opinion; ${fr("leur coutume reflète une autre façon de valoriser le temps")} is understanding.</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "2つの列を、行ごとに結ぶ",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "プロジェクトのQ&Aを詳しく", sub: "4つの質問、各40秒、9点",
    body: `
      <p class="lede">発表のあと、録音された対話相手が、見たことのない質問を${M.QA.qs.length}つします。各質問は${M.QA.plays}回聞けて、そのあと${M.QA.seconds}秒で答えます。試験の15%、${M.QA.points}点を占めます。</p>
      ${say(M.QA.intro, "聞く：自己紹介", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `問い${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>採点ガイドラインの4つの行:</p>
      ${rows(M.QA.rubric, ([a, n, b]) => `<tr><td>${a}</td><td>${n}</td><td>${b}</td></tr>`)}
      <p>どの答えにも型があります。${M.QA.seconds}秒で4文ほど: ${M.QA.shape.join(' → ')}。最初の文で質問に答え、理由を1つ挙げ、調べたことからの例を1つ挙げ(出典を示す)、そして、できれば視点や自分の共同体につなげます。</p>
      <p>上の質問3は、はっきりと比較を求めています。採点基準は、少なくとも1つの答えにそれを求めるので、どの質問も求めないなら、自分から持ち込みましょう。質問4(${fr("sera-t-elle toujours… ?")})は未来を誘います。「もしも」の問いは、${fr('si')} + 半過去と条件法を誘います。</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "1つの質問、そして40秒",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  paris: { text: "パリの典型的な1日: 朝食、12時半ごろの昼食、子どもの午後のおやつ、8時ごろの夕食。時刻は家族によって違います。", facts: () => M.MEALS.fr.meals.map(([n, h]) => [n, M.clock(h)]) },
  ustown: { text: "比較のための、アメリカの町の典型的な1日。", facts: () => M.MEALS.us.meals.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "Atlas のために書かれた、ダカールを舞台にした物語。アワが戻らない覚悟で旅立つとも、誰かが悲しんでいるとも、言っていません。どちらも示しています。", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "推測と、その手がかり" : p.clue > 0.5 && p.back < 0.5 ? "それを示唆する行" : "まだなし"]]; } },
  chart: { text: `${M.SPORT.title}: ${M.SPORT.place}.`, facts: () => M.SPORT.rows.map(([a, b]) => [a, `${b} %`]) },
  trend: { text: "グラフが支える結論: 割合は年齢とともに下がる。レポートが原因を与える。", facts: () => [['from', `${M.SPORT.rows[0][1]} %`], ['to', `${M.SPORT.rows.at(-1)[1]} %`]] },
  radio: { text: "音声レポート: ケベック・シティのレポーターと学生(Atlas のために書かれたもの)。", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "5つの手順としてのレース案内。それぞれが命令です。赤い手順は、理由を推測に任せています。", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["出る手順", `${n} of ${M.STEPS.length}`], ['inferred', "新しい靴は、先に履き慣らす"]]; } },
  levers: { text: "引き金。確信を示すものを倒すと、節は直説法のまま。疑いや否定を示すものでは、接続法を取ります。", facts: s => { const d = M.DOUBT[M.doubtU(M.U(s, 'doubt')).k]; return [[d.t, d.mood === 'subj' ? 'subjunctive' : 'indicative']]; } },
  clause: { text: "節: 毎回同じ言葉で、変わるのは動詞の法だけ。", facts: () => [['indicative', M.CLAUSE.ind], ['subjunctive', M.CLAUSE.sub]] },
  two: { text: "主語が2つ: 1人が感じ、別の人が行う。Que + 接続法。", facts: () => [['', M.EMOTION.two.words.join(' ')]] },
  one: { text: "主語が1つ: 同じ人が感じ、行う。De + 不定詞。", facts: () => [['', M.EMOTION.one.words.join(' ')]] },
  strip: { text: "時間。今より少し前から、あとまで。", facts: () => [['future', "計画: will"], ['conditional', "仮説: would"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: `${q.kind === 'future' ? "計画は、未来形で" : "仮説は条件法で、起こらないかもしれないので、線の上に"}.`, facts: () => [[q.fr, q.en]] }])),
  life: { text: "年の帯の上の1つの人生。今は右端。", facts: () => [['from', `${-M.SPAN.from} 年前`], ['to', 'now']] },
  pendant: { text: "Pendant: 終わった期間。複合過去を使う。", facts: () => [[M.TIMES[0].fr, M.TIMES[0].en]] },
  ilya: { text: "Il y a: 過去の1つの時点、「〜前」。", facts: () => [[M.TIMES[1].fr, M.TIMES[1].en]] },
  depuis: { text: "Depuis: 今まで続いている期間。だから動詞は現在形。", facts: () => [[M.TIMES[2].fr, M.TIMES[2].en]] },
  pair: { text: "あなたと、話しかける相手。その隔たりが文体: tu なら近く、vous なら遠い。", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, t.form]]; } },
  utterance: { text: "話された文: 言い間違いは残り(言ってしまったので)、言い直しがそれに続く。", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "あなたの資料: 記事、インタビュー、グラフ。", facts: () => [['sources', '3']] },
  speaker: { text: "あなたが発表する: それぞれの考えが、出典の名前とともに届く。", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "声に出して言う出典。", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `文化の比較: ${M.COMPARE.left}と${M.COMPARE.right}を、行ごとに結ぶ。`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "対話相手(録音)と、あなた。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "4つの質問。それぞれ2回聞けて、事前には見られない。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "各答えに四十秒: 4文ほど。", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
