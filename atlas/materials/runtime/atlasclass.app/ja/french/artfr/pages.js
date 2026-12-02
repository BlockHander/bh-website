// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Hugo's poem, quoted verbatim (source in model.js), all set inside lang="fr" so translation leaves it
// alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ja/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "聞く") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (stanzas, who) => `<blockquote lang="fr">${stanzas.map(s => s.join('<br>')).join('<br><br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed(), R = M.SURVEY.rows;

export const PAGES = [
  {
    kicker: "第3章", title: "芸術と創造性", sub: "共同体が何をつくり、何を語るか",
    body: `
      <p class="lede">第3単元は、芸術が日常生活をどう形づくるか、文化の視点をどう映し、問い直すか、共同体が芸術をどう評価するか、そして芸術が歴史をどう記録するかを問う。</p>
      <p>図は、フランス語圏の世界にまたがる、芸術と祭りの五つの場所を留める。</p>
      <ul>${M.SITES.map(s => `<li>${fr(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>この単元の文脈は、建築、芸術的遺産、美と美学、ファッションとデザイン、文学、視覚芸術と舞台芸術である。その本質的な問いのうち二つを、CEDのフランス語で示す。${fr("Comment l’art et la créativité peuvent-ils influencer la vie quotidienne ?")}と${fr("Comment l’art peut-il à la fois défier et refléter les perspectives culturelles ?")}</p>
      <p>この単元は二重に重要だ。その読解の技能（データ、傾向、文章の組み立て）は、選択問題の全体を貫く。そして、科目のプロジェクト、つまり調査、アウトライン、試験当日に行うプロジェクト発表がここで築かれる。</p>`,
    cam: { target: [ST.map + 1.4, 0, -3.4], az: 0, el: 64, dist: 72 }, lit: 'louvre', look: {}, scene: 'map',
    fig: "芸術と祭りの五つの場所",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "産物としての楽器", sub: "コラ、グリオ、そしてそれらがなぜ重要か",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has.</p>
      <p>The figure builds one example from West Africa, where French is an official or working language in Mali, Senegal and Guinea:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${fr(p.fr)}): ${p.eg}.</li>`).join('')}</ul>
      <p>The kora is the ${M.KORA.strings}-string harp-lute of the Mande peoples. It is played by the ${fr('griots')} (in Mande, <i>jeli</i>), families of musicians and storytellers who have kept histories, such as the epic of Sundiata, and each family’s lineage in song and speech for centuries.</p>
      <p>This is the move the presentation rubric rewards. ‘The kora is made from a calabash’ describes a product. ‘A griot sings a family’s lineage at a baptism or a wedding’ adds a practice. ‘The griot is called on because, in this culture, memory is kept in the spoken word, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("Au Mali et au Sénégal, le griot chante l’histoire des familles en jouant de la kora.", "聞いてみよう：コラについての一文")}`,
    cam: { target: [ST.ppp, 1.4, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "視点の上に立つ楽器",
  },
  {
    kicker: '3.2 · data points', title: "データを読む", sub: "図表と、それについて語る報告",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="fr">${M.SURVEY.title}</th><th>%</th></tr>${R.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas; voices from Montréal, in Québec French):</p>
      ${say(M.REPORT, "レポートを聞く", 'report', M.REPORT_LANG)}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${fr("Quel pourcentage de jeunes va au théâtre ?")} (${R[4][1]}%).</li>
        <li><b>A value in words</b>: the report turns ${R[0][1]}% into ${fr("plus de sept jeunes sur dix")}. Expect the exam to paraphrase numbers this way: ${fr("la moitié")} (half), ${fr("un quart")}, ${fr("deux sur trois")}.</li>
        <li><b>What the numbers don’t say</b>: the chart puts museums (red) at ${R[M.CHART_KEY][1]}%; only the voice adds that many young people discovered them with school.</li>
      </ul>
      <p>Listen for the regional voice: the young Montrealer says ${fr('pis')}, everyday Québec speech for ${fr('puis')} (and, then). Respondents could choose more than one outing, so the bars add to more than 100%.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "レポートが語る棒",
  },
  {
    kicker: '3.3 · patterns and trends', title: "パターンと傾向", sub: "何が変わり、いつ転じるか",
    body: `
      <p class="lede">傾向とは、多くのデータの点をあわせた方向である。傾向の問題は、どちらの向きか、いつ転じたか、どれだけ変わったかを問う。</p>
      <p>図は、ある市立美術館の来館者を六年間、千人単位で示す（仮定）。</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>転換のある物語として読もう。来館者は${T.v[0]}千人から${T.years[lo]}年に${T.v[lo]}千人に落ち込み（赤）、その後は毎年増え、${T.years[up]}年に${T.years[0]}年の水準を上回った。</p>
      <p>傾向を表すフランス語は、ひとまとまりで覚える価値がある。</p>
      <ul>
        <li>${fr("augmenter, croître, progresser")}（上がる）。${fr("diminuer, baisser, chuter")}（下がる）。${fr("rester stable")}（横ばいを保つ）。</li>
        <li>${fr("atteindre un sommet / son niveau le plus bas")}（頂点に達する／底を打つ）。${fr('dépasser')}（上回る）。${fr("se redresser, reprendre")}（回復する）。</li>
        <li>${fr("le double, la moitié, un tiers")}。${fr("une hausse de 20 %")}、${fr("une baisse de 20 %")}。${fr("sept sur dix")}。</li>
      </ul>
      <p>典型的な選択肢：${fr("La fréquentation a repris et a dépassé son niveau d’avant.")} ここでは正しい。そのわな：${fr("a diminué de façon constante")}（1度しか下がらなかった）と${fr("est restée stable")}（一度も下がらなかった）。フランス語の数では、小数点はコンマで、千の位は空白で区切る。${fr('1 000')}、${fr('2,5 %')}。</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: "落ち込み、そして回復",
  },
  {
    kicker: '3.4 · how an article is organized', title: "記事の組み立て", sub: "導入、背景、展開、声、結論",
    body: `
      <p class="lede">Identify organizing and rhetorical structures and strategies. Questions ask ${fr("Comment l’article est-il organisé ?")} or ${fr("Quel est le rôle de la troisième phrase ?")}</p>
      <p>An article written for Atlas (the street and Nadia are hypothetical; Brussels’ comic-strip murals are real):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="fr">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps back to Brussels, whose walls have carried murals of Belgian comic strips since the early 1990s. Its function is not to teach you about comics; it gives this mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${fr("d’abord… ensuite… enfin")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 30 }, lit: 'article', look: {}, scene: 'article',
    fig: "各文とその役割",
  },
  {
    kicker: '3.5 · literary text', title: "文学のテクスト", sub: "ユゴーと、詩の形",
    body: `
      <p class="lede">文学のテクストは、読解の課題の型で、詩、物語、場面である。問題は、それが何を意味し、どう組み立てられているかを問う。</p>
      ${verse(M.POEM.stanzas, M.POEM.who)}
      ${say(M.POEM.stanzas.flat().map(l => ['A', l]), "詩を聞く", 'lecture')}
      <p>（「明日、夜明けに、野が白む時刻に、私は旅立とう。ほら、あなたが私を待っていることを、私は知っている…」）</p>
      <p>構造は<b>未来形で語られる旅</b>で、図では連ごとに一つ、三つの段階として描かれる。旅立ち（${fr("je partirai, j’irai")}）、歩みそのもの（${fr("je marcherai")}）、到着である。11行のあいだ、読者はこれを、誰かに会いに行く恋人だと信じていられる。11行目がそれを転じさせる（赤）。${fr("je mettrai sur ta tombe")}。待っている「あなた」は、死んでいる。ユゴーはこの詩に、1847年9月3日の日付を記した。それは娘レオポルディーヌの死の4周年の前日だった。</p>
      <p>このような詩についての問題：</p>
      <ul>
        <li>${fr("Quel temps verbal domine le poème ?")} 単純未来（${fr("le futur simple")}）。</li>
        <li>${fr("Qu’apprend-on dans le dernier vers de la troisième strophe ?")} その人が死んでいること。詩の転換点。</li>
        <li>文学の語彙：${fr("le vers")}（行）、${fr("la strophe")}（連）、${fr("le ton")}、${fr("la répétition")}、${fr('l’anaphore')}（${fr("j’irai… j’irai")}）。</li>
      </ul>`,
    cam: { target: [ST.poem + 0.6, 3.4, 0], az: -6, el: 8, dist: 30 }, lit: 'walk', look: {}, scene: 'poem',
    fig: "三つの連、一つの歩み",
  },
  {
    kicker: '3.6 · promotional material', title: "ポスター", sub: "見出し、詳細、そして行動の呼びかけ",
    body: `
      <p class="lede">宣伝の資料は、人に何かをさせるためにつくられる。その構造はほぼいつも同じだ。目を引く見出し、知らせる詳細、行動の呼びかけである。</p>
      <p>Atlasのために書かれたポスター（祭りは仮定）：</p>
      ${passage(M.POSTER.lines)}
      <p>見出し（青）は催しの名を述べる。3行目から5行目は、読者に必要な事実（いつ、どこで、いくらか、子どもには何があるか）。${M.POSTER.call + 1}行目（赤）は行動の呼びかけである。${fr(M.POSTER.lines[M.POSTER.call])} ${fr('vous')}に注目しよう。フランス語の広告は、たいてい公衆を${fr('vous')}、つまり丁寧で複数の形で呼びかける。スペイン語のポスターなら${fr('tú')}とよく言うところだ。</p>
      <p>時刻と日付はフランス式に読む。${fr("14 h")}は午後2時で、日は月の前に来る（${fr("le 1er juin")}。1日は${fr('1er')}）。ポスターについての問題は、対象（${fr("À qui s’adresse l’affiche ?")}）、目的、詳細、推論について問う。${fr("dans la limite des places disponibles")}（席がある間は）は、早めに着くのが賢明だと示唆する。</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "ポスターがあなたにさせたいこと",
  },
  {
    kicker: '3.7 · relative pronouns', title: "quiとqueで考えをつなぐ", sub: "結束としての関係代名詞",
    body: `
      <p class="lede">Use cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${fr(M.REL.a)} ${fr(M.REL.b)} In the figure the repeated ${fr("le griot")} (red) gives way to ${fr('qui')} (red), and the second sentence becomes a clause (blue) inside the first:</p>
      <p>${fr(M.REL.joined.join(' '))}</p>
      <table class="data">${M.RELATIVES.map(([r, e, x]) => `<tr><td lang="fr">${r}</td><td>${e}</td><td lang="fr">${x}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Qui or que?</b> Not person versus thing, as in English: ${fr('qui')} is the subject of the verb that follows (${fr("l’artiste qui expose")}), ${fr('que')} its object (${fr("le tableau que nous avons vu")}). ${fr("Que")} becomes ${fr('qu’')} before a vowel; ${fr('qui')} never does.</li>
        <li>${fr("Dont")} replaces ${fr('de')} + a noun: ${fr("parler de ce peintre")} → ${fr("le peintre dont je t’ai parlé")}.</li>
        <li>With ${fr('que')} and a compound past, the past participle agrees with the noun before it: ${fr("les fresques que j’ai vues")}.</li>
      </ul>
      <p>The rubric’s organization row counts cohesive devices like these; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.4], az: 0, el: 46, dist: 50 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "二つの文が一つになる",
  },
  {
    kicker: '3.8 · transitions', title: "Transitions(つなぎ言葉)", sub: "聞き手に、どこへ向かうかを告げる言葉",
    body: `
      <p class="lede">接続の言葉は道しるべである。それぞれが、次の考えが前の考えとどう関わるかを聞き手に告げる。ボードは、それらを役割ごとに、一行ずつまとめる。</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="fr">${t.fr.join(', ')}</td></tr>`).join('')}</table>
      <p>二つの注意点：</p>
      <ul>
        <li>${fr("Bien que")}（～だけれども）は接続法をとる。${fr("Bien que ce soit cher, ça vaut la peine.")} ${fr("Même si")}（たとえ～でも）は直説法をとる。${fr("Même si c’est cher…")}</li>
        <li>${fr("Puisque")}は聞き手がすでに受け入れている理由を示し、${fr("parce que")}は新しい情報を示す。${fr("c’est pourquoi")}と${fr('donc')}は結果を示す。</li>
      </ul>
      <p>発表では、話を組み立てる接続の言葉を加えよう。${fr("Tout d’abord…")}、${fr("Un autre facteur important est…")}、${fr('Enfin…')}、${fr("Pour conclure…")}。声に出すと、紙の上の段落と同じ働きをする。</p>
      ${one("Tout d’abord, l’art raconte l’histoire de la communauté. De plus, il réunit plusieurs générations. Cependant, il doit aujourd’hui trouver de nouveaux publics.", "聞いてみよう：話のなかの接続の言葉")}`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: "接続の言葉、役割ごとに",
  },
  {
    kicker: '3.9 · comparisons', title: "比べる", sub: "plus、moins、aussi … que",
    body: `
      <p class="lede">比較は、芸術を述べる文法である。この建物とあの様式、そして昔と今。</p>
      <p>図では、大聖堂（青）が美術館の横で高さを変え、赤い線が美術館の高さを示す。</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="fr">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>形容詞の場合：${fr("plus / moins / aussi + 形容詞 + que")}。形容詞は今も一致する。${fr("La tour est plus haute que le musée.")}</li>
        <li>名詞の場合：${fr("plus de / moins de / autant de + 名詞 + que")}（${fr("autant de tableaux que")}）。動詞の場合：${fr("plus que, moins que, autant que")}（${fr("Elle peint plus que moi.")}）。</li>
        <li>形容詞が名詞のあとに来るとき、最上級は冠詞を繰り返す。${fr("l’œuvre la plus célèbre du musée")}。そのあとには${fr('de')}（～の中で）が来て、${fr('dans')}ではないことに注意。</li>
        <li>不規則な形：${M.IRREG.map(([a, b, c]) => `${fr(a)} → ${fr(b)}, ${fr(c)}`).join('; ')}。${fr("Meilleur")}は形容詞（よりよい映画）、${fr('mieux')}は副詞（彼女はより上手に歌う）。</li>
      </ul>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "より高い、同じ高さ、より低い",
  },
  {
    kicker: '3.10 · register', title: "tuかvousか", sub: "友人か、審査員か",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a jury.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="fr">${r.fr}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.fr, `聞いてみよう：${r.who}`)).join(' ')}
      <p>The pronouns, the verbs and the vocabulary move together: ${fr('ça')} becomes ${fr('cela')}, a question by intonation (${fr("Tu viens ?")}) becomes one by inversion (${fr("Viendrez-vous ?")}).</p>
      <ul>
        <li>${fr("Vous")} is both the polite singular and every plural: a group of friends is ${fr('vous')} too.</li>
        <li>Where the line falls varies across the francophone world: in Québec ${fr('tu')} reaches further (colleagues, often strangers of your age); in France, ${fr('vous')} stays longer with adults you don’t know.</li>
      </ul>
      <p>Your Project Presentation is a formal talk: open with ${fr("Bonjour à tous")} or ${fr("Aujourd’hui, je vais vous présenter…")}, not ${fr("Salut, les amis !")} Avoid fillers (${fr("genre, euh, tu vois")}); the delivery row lists them among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "隔たりが言葉づかいである",
  },
  {
    kicker: '3.11 · research strategies', title: "プロジェクトを調べる", sub: "資料から要因へ",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project prompt and a packet of 6–8 sources arrive in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic built on the unit’s essential question: ${fr(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="fr">${s}</td><td lang="fr">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘Africa’ or ‘the French-speaking world’, but Dakar, or Montréal’s Haitian community.</li>
        <li><b>Pick three factors</b> that answer the prompt, and look for one specific example of each.</li>
        <li><b>Use credible sources, and note them</b> (${fr("D’après un article de…")}): the CED warns against personal anecdotes and stereotypes in place of researched examples, and asks for cultural institutions, reputable news and authentic media from the community.</li>
        <li><b>For each example, ask why</b>: the perspective behind the product or practice.</li>
      </ul>
      <p>Your Personalized Project Reference, an outline you submit in AP Digital Portfolio by April 30, is what you may look at while you present.</p>`,
    cam: { target: [ST.research, 1.6, 0], az: 0, el: 22, dist: 42 }, lit: 'sources', look: {}, scene: 'research',
    fig: "要因に結びつけられた各資料",
  },
  {
    kicker: '3.12 · the Project Presentation', title: "プロジェクト・プレゼンテーション", sub: `準備に${M.PRES.prep}分、話すのに${M.PRES.talk}分`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="fr">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${fr("le patrimoine")}, ${fr("la tradition orale")}, ${fr("ça me donne la chair de poule")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Bonjour à tous. Aujourd’hui, je vais vous présenter comment l’art raconte l’histoire d’une communauté de Dakar. Je vais parler de trois facteurs : la parole des griots, les fresques et les festivals.", "聞いてみよう：始め方")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "話す順の五つの部分",
  },
  {
    kicker: '3.13 · rate and intonation', title: "ペースとイントネーション", sub: "平叙文はどうして疑問文になるか",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points.</p>
      <p>In everyday French a yes/no question often has exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${fr(M.TONE.forms[0])} falls at the end; ${fr(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "聞いてみよう：疑問文" : "聞いてみよう：平叙文")).join(' ')}
      <ul>
        <li><b>Stress</b> falls on the last syllable of each group of words, not of each word: ${fr("un festival / de musique / en plein air")}. Words inside the group run level.</li>
        <li><b>Linking</b>: French joins words. ${fr("Enchaînement")} carries a pronounced final consonant onto the next vowel (${fr('une‿œuvre')}); ${fr('liaison')} sounds a normally silent one (${fr('les‿artistes')}, ${fr('vous‿allez')}). Never link over ${fr('et')}: ${fr("Paris et | Dakar")}.</li>
        <li>Questions with a question word (${fr("Où… ? Pourquoi… ?")}) usually fall, like statements.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 38 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "音節ごとの音の高さ",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "大西洋の両側のフランス語圏：フランス、西アフリカ、ハイチ、ケベック。", facts: () => [["留められた場所", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.fr}）。`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one outing could be chosen, so the bars add to more than 100%.`, facts: () => R.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "美術館：報告が取り上げ、学校の訪問で説明する棒。", facts: () => [[R[M.CHART_KEY][0], `${R[M.CHART_KEY][1]}%`]] },
  radio: { text: "音声の資料：Atlasのために書かれた、記者と若いモントリオール人の、ケベックのフランス語。", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "傾向が途切れる年：最も低い点で、その後は毎年上がる。", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["再び上回る・基準 " + T.years[0], String(T.years[up])]] },
  article: { text: "Atlasのために書かれた記事を、一文ずつ。それぞれが何をしているか。", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "ヴィクトル・ユゴー「Demain, dès l’aube…」：三つの連、12行、未来形で語られる一つの歩み。", facts: () => [['stanzas', `${M.POEM.stanzas.length}`], ['tense', "le futur simple"]] },
  walk: { text: "歩みを、連ごとに。三つ目（赤）が詩を転じさせる。待っている人は墓の中にいる。", facts: s => [["示された連", `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.stanzas.length}`]] },
  poster: { text: "Atlasのために書かれたポスター：見出し、詳細、行動の呼びかけ。", facts: () => [["行動の呼びかけ", M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: "関係節をもつ一つの文：quiが、繰り返された主語に代わる。", facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: "二つ目の文。その主語は一つ目の文の主語を繰り返しているので、関係節にできる。", facts: () => [['', M.REL.b]] },
  transitions: { text: "役割ごとにまとめられた接続の言葉。", facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.fr.join(', ')]]; } },
  towers: { text: "仮定の美術館（左）と大聖堂（右）。", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "美術館の高さを横に移したもの：それより上はplus haut、同じならaussi haut que、下はmoins haut。", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "距離としての言葉づかい：友人にはtu、審査員にはvous。", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.fr]]; } },
  sources: { text: `練習用のテーマの調査：${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `五つの部分からなる発表：${M.PRES.talk}分、少なくとも${M.PRES.factors}つの要因。`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "平叙文と疑問文で同じ語：違うのは最後の音節の音の高さだけ。", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};
