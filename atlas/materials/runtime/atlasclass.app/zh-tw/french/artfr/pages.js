// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Hugo's poem, quoted verbatim (source in model.js), all set inside lang="fr" so translation leaves it
// alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "聽") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (stanzas, who) => `<blockquote lang="fr">${stanzas.map(s => s.join('<br>')).join('<br><br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed(), R = M.SURVEY.rows;

export const PAGES = [
  {
    kicker: "第 3 章", title: "藝術與創意", sub: "一個社群創造什麼，又說出什麼",
    body: `
      <p class="lede">第 3 單元探討藝術如何塑造日常生活、如何反映並挑戰一種文化的觀點、社群如何看重它，以及它如何記錄歷史。</p>
      <p>圖中在法語世界各地標出五個藝術與節慶的地點：</p>
      <ul>${M.SITES.map(s => `<li>${fr(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>本單元的主題範疇有建築、藝術遺產、美與美學、時尚與設計、文學，以及視覺與表演藝術。其中兩個核心問題，以課程與考試說明（CED）的法語寫出：${fr("Comment l’art et la créativité peuvent-ils influencer la vie quotidienne ?")} 與 ${fr("Comment l’art peut-il à la fois défier et refléter les perspectives culturelles ?")}</p>
      <p>這個單元有雙重重要性。它的閱讀技巧（資料、趨勢、文本如何建構）貫穿整個選擇題部分。而且課程專題也在這裡建立：研究、大綱，以及考試當天要做的專題簡報。</p>`,
    cam: { target: [ST.map + 1.4, 0, -3.4], az: 0, el: 64, dist: 72 }, lit: 'louvre', look: {}, scene: 'map',
    fig: "五個藝術與節慶的地點",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "作為產品的一件樂器", sub: "科拉琴、說唱詩人，以及它們為什麼重要",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has.</p>
      <p>The figure builds one example from West Africa, where French is an official or working language in Mali, Senegal and Guinea:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${fr(p.fr)}): ${p.eg}.</li>`).join('')}</ul>
      <p>The kora is the ${M.KORA.strings}-string harp-lute of the Mande peoples. It is played by the ${fr('griots')} (in Mande, <i>jeli</i>), families of musicians and storytellers who have kept histories, such as the epic of Sundiata, and each family’s lineage in song and speech for centuries.</p>
      <p>This is the move the presentation rubric rewards. ‘The kora is made from a calabash’ describes a product. ‘A griot sings a family’s lineage at a baptism or a wedding’ adds a practice. ‘The griot is called on because, in this culture, memory is kept in the spoken word, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("Au Mali et au Sénégal, le griot chante l’histoire des familles en jouant de la kora.", "聽聽看：一個關於科拉琴的句子")}`,
    cam: { target: [ST.ppp, 1.4, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "站在一個觀點上的樂器",
  },
  {
    kicker: '3.2 · data points', title: "讀懂資料", sub: "一張圖表，以及談論它的報導",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="fr">${M.SURVEY.title}</th><th>%</th></tr>${R.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas; voices from Montréal, in Québec French):</p>
      ${say(M.REPORT, "聽這則報導", 'report', M.REPORT_LANG)}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${fr("Quel pourcentage de jeunes va au théâtre ?")} (${R[4][1]}%).</li>
        <li><b>A value in words</b>: the report turns ${R[0][1]}% into ${fr("plus de sept jeunes sur dix")}. Expect the exam to paraphrase numbers this way: ${fr("la moitié")} (half), ${fr("un quart")}, ${fr("deux sur trois")}.</li>
        <li><b>What the numbers don’t say</b>: the chart puts museums (red) at ${R[M.CHART_KEY][1]}%; only the voice adds that many young people discovered them with school.</li>
      </ul>
      <p>Listen for the regional voice: the young Montrealer says ${fr('pis')}, everyday Québec speech for ${fr('puis')} (and, then). Respondents could choose more than one outing, so the bars add to more than 100%.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "報導談到的那根長條",
  },
  {
    kicker: '3.3 · patterns and trends', title: "模式與趨勢", sub: "什麼在變，何時轉折",
    body: `
      <p class="lede">趨勢是許多資料點合起來所呈現的方向。趨勢題會問朝哪個方向、何時轉折，以及變動多少。</p>
      <p>圖中顯示一座城市美術館六年的參觀人數，單位為千人（假設資料）：</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>把它當作一個有轉折的故事來讀。參觀人數從 ${T.v[0]} 千人降到 ${T.years[lo]} 年的 ${T.v[lo]} 千人（紅色），之後逐年上升，在 ${T.years[up]} 年超過 ${T.years[0]} 年的水準。</p>
      <p>值得成套學起來的法語趨勢用語：</p>
      <ul>
        <li>${fr("augmenter, croître, progresser")}（上升）；${fr("diminuer, baisser, chuter")}（下降）；${fr("rester stable")}（持平）。</li>
        <li>${fr("atteindre un sommet / son niveau le plus bas")}（達到高峰／觸底）；${fr('dépasser')}（超越）；${fr("se redresser, reprendre")}（回升）。</li>
        <li>${fr("le double, la moitié, un tiers")}；${fr("une hausse de 20 %")}、${fr("une baisse de 20 %")}；${fr("sept sur dix")}。</li>
      </ul>
      <p>一個典型的選項：${fr("La fréquentation a repris et a dépassé son niveau d’avant.")} 在此為真。它的陷阱：${fr("a diminué de façon constante")}（只下降過一次）與 ${fr("est restée stable")}（從來沒有）。法語數字的小數點用逗號，千位用空格分隔：${fr('1 000')}、${fr('2,5 %')}。</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: "先下降，後回升",
  },
  {
    kicker: '3.4 · how an article is organized', title: "一篇文章如何建構", sub: "開場、背景、發展、聲音、結論",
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
    fig: "每個句子與它的作用",
  },
  {
    kicker: '3.5 · literary text', title: "一篇文學文本", sub: "雨果，以及一首詩的形狀",
    body: `
      <p class="lede">文學文本是一種閱讀題型：一首詩、一則故事、一幕場景。題目會問它的意義，以及它是如何建構的。</p>
      ${verse(M.POEM.stanzas, M.POEM.who)}
      ${say(M.POEM.stanzas.flat().map(l => ['A', l]), "聽這首詩", 'lecture')}
      <p>（「明天，天一亮，在原野泛白的時刻，我就要出發。你看，我知道你在等我……」）</p>
      <p>它的結構是一段<b>以未來式講述的旅程</b>，在圖中畫成三個步驟，每節一步：出發（${fr("je partirai, j’irai")}）、行走本身（${fr("je marcherai")}）、抵達。在長達 11 行的篇幅裡，讀者可以相信這是一個要去見某人的戀人。第 11 行出現轉折（紅色）：${fr("je mettrai sur ta tombe")}。那位正在等待的「你」已經死了。雨果把這首詩的日期寫為 1847 年 9 月 3 日，是他女兒莉奧波蒂娜（Léopoldine）逝世四週年的前夕。</p>
      <p>關於這樣一首詩的題目：</p>
      <ul>
        <li>${fr("Quel temps verbal domine le poème ?")} 簡單未來式（${fr("le futur simple")}）。</li>
        <li>${fr("Qu’apprend-on dans le dernier vers de la troisième strophe ?")} 那個人已經死了：詩的轉折。</li>
        <li>文學詞彙：${fr("le vers")}（行）、${fr("la strophe")}（節）、${fr("le ton")}、${fr("la répétition")}、${fr('l’anaphore')}（${fr("j’irai… j’irai")}）。</li>
      </ul>`,
    cam: { target: [ST.poem + 0.6, 3.4, 0], az: -6, el: 8, dist: 30 }, lit: 'walk', look: {}, scene: 'poem',
    fig: "三節詩，一段行走",
  },
  {
    kicker: '3.6 · promotional material', title: "一張海報", sub: "標題、細節，以及號召行動",
    body: `
      <p class="lede">宣傳資料的目的是讓你去做某件事。它的結構幾乎總是一樣：吸引目光的標題、提供資訊的細節、號召行動。</p>
      <p>一張為 Atlas 撰寫的海報（這個節慶是虛構的）：</p>
      ${passage(M.POSTER.lines)}
      <p>標題（藍色）點出活動；第 3 到 5 行是讀者需要的事實（何時、何地、多少錢、兒童有什麼）；第 ${M.POSTER.call + 1} 行（紅色）是號召行動：${fr(M.POSTER.lines[M.POSTER.call])} 請注意 ${fr('vous')}：法語廣告通常以 ${fr('vous')} 稱呼大眾，既禮貌又是複數，而西班牙語海報往往會說 ${fr('tú')}。</p>
      <p>以法語的方式讀時間與日期：${fr("14 h")} 是下午 2 點，日期在月份之前（${fr("le 1er juin")}，1 日用 ${fr('1er')}）。關於海報的題目會針對讀者對象（${fr("À qui s’adresse l’affiche ?")}）、目的、細節與推論來問：${fr("dans la limite des places disponibles")}（座位有限，額滿為止）暗示最好早點到。</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "海報要你做什麼",
  },
  {
    kicker: '3.7 · relative pronouns', title: "用 qui 與 que 連接想法", sub: "關係代名詞作為銜接",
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
    fig: "兩個句子合為一句",
  },
  {
    kicker: '3.8 · transitions', title: "轉折語（transitions）", sub: "告訴聽者你要往哪裡去的詞",
    body: `
      <p class="lede">轉折語就像路標：每一個都告訴聽者下一個想法與上一個想法有什麼關係。板上依作用分組，一次一列。</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="fr">${t.fr.join(', ')}</td></tr>`).join('')}</table>
      <p>兩點提醒：</p>
      <ul>
        <li>${fr("Bien que")}（儘管）要接虛擬式：${fr("Bien que ce soit cher, ça vaut la peine.")} ${fr("Même si")}（即使）要接直陳式：${fr("Même si c’est cher…")}</li>
        <li>${fr("Puisque")} 提出聽者已經接受的理由；${fr("parce que")} 提出新資訊；${fr("c’est pourquoi")} 與 ${fr('donc')} 提出結果。</li>
      </ul>
      <p>做簡報時，再加上能為一場演講搭建結構的轉折語：${fr("Tout d’abord…")}、${fr("Un autre facteur important est…")}、${fr('Enfin…')}、${fr("Pour conclure…")}。說出口時，它們的作用就像紙上的段落。</p>
      ${one("Tout d’abord, l’art raconte l’histoire de la communauté. De plus, il réunit plusieurs générations. Cependant, il doit aujourd’hui trouver de nouveaux publics.", "聽聽看：演講中的轉折語")}`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: "依作用分類的轉折語",
  },
  {
    kicker: '3.9 · comparisons', title: "做比較", sub: "plus、moins 與 aussi … que",
    body: `
      <p class="lede">比較是描述藝術的文法：這棟建築、那種風格、過去與現在。</p>
      <p>圖中，大教堂（藍色）的高度在博物館旁邊變化，紅線標出博物館的高度：</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="fr">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>用形容詞：${fr("plus / moins / aussi + 形容詞 + que")}。形容詞仍要配合性數：${fr("La tour est plus haute que le musée.")}</li>
        <li>用名詞：${fr("plus de / moins de / autant de + 名詞 + que")}（${fr("autant de tableaux que")}）；用動詞：${fr("plus que, moins que, autant que")}（${fr("Elle peint plus que moi.")}）。</li>
        <li>形容詞放在名詞之後時，最高級要重複冠詞：${fr("l’œuvre la plus célèbre du musée")}。注意其後接 ${fr('de')}（of／in），而不是 ${fr('dans')}。</li>
        <li>不規則形式：${M.IRREG.map(([a, b, c]) => `${fr(a)} → ${fr(b)}, ${fr(c)}`).join('; ')}。${fr("Meilleur")} 是形容詞（更好的電影），${fr('mieux')} 是副詞（她唱得更好）。</li>
      </ul>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "更高、一樣高、沒那麼高",
  },
  {
    kicker: '3.10 · register', title: "tu 或 vous", sub: "一位朋友，或一個評審團",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a jury.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="fr">${r.fr}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.fr, `聽聽看：${r.who}`)).join(' ')}
      <p>The pronouns, the verbs and the vocabulary move together: ${fr('ça')} becomes ${fr('cela')}, a question by intonation (${fr("Tu viens ?")}) becomes one by inversion (${fr("Viendrez-vous ?")}).</p>
      <ul>
        <li>${fr("Vous")} is both the polite singular and every plural: a group of friends is ${fr('vous')} too.</li>
        <li>Where the line falls varies across the francophone world: in Québec ${fr('tu')} reaches further (colleagues, often strangers of your age); in France, ${fr('vous')} stays longer with adults you don’t know.</li>
      </ul>
      <p>Your Project Presentation is a formal talk: open with ${fr("Bonjour à tous")} or ${fr("Aujourd’hui, je vais vous présenter…")}, not ${fr("Salut, les amis !")} Avoid fillers (${fr("genre, euh, tu vois")}); the delivery row lists them among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "差距就是語域",
  },
  {
    kicker: '3.11 · research strategies', title: "為專題做研究", sub: "從資料來源到各項因素",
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
    fig: "每個資料來源連到一項因素",
  },
  {
    kicker: '3.12 · the Project Presentation', title: "專題簡報", sub: `${M.PRES.prep} 分鐘準備，${M.PRES.talk} 分鐘發言`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="fr">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${fr("le patrimoine")}, ${fr("la tradition orale")}, ${fr("ça me donne la chair de poule")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Bonjour à tous. Aujourd’hui, je vais vous présenter comment l’art raconte l’histoire d’une communauté de Dakar. Je vais parler de trois facteurs : la parole des griots, les fresques et les festivals.", "聽聽看：一段開場")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "五個部分，依發言順序",
  },
  {
    kicker: '3.13 · rate and intonation', title: "速度與語調", sub: "一個陳述句如何變成疑問句",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points.</p>
      <p>In everyday French a yes/no question often has exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${fr(M.TONE.forms[0])} falls at the end; ${fr(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "聽聽看：疑問句" : "聽聽看：陳述句")).join(' ')}
      <ul>
        <li><b>Stress</b> falls on the last syllable of each group of words, not of each word: ${fr("un festival / de musique / en plein air")}. Words inside the group run level.</li>
        <li><b>Linking</b>: French joins words. ${fr("Enchaînement")} carries a pronounced final consonant onto the next vowel (${fr('une‿œuvre')}); ${fr('liaison')} sounds a normally silent one (${fr('les‿artistes')}, ${fr('vous‿allez')}). Never link over ${fr('et')}: ${fr("Paris et | Dakar")}.</li>
        <li>Questions with a question word (${fr("Où… ? Pourquoi… ?")}) usually fall, like statements.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 38 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "逐個音節看音高",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "大西洋兩岸的法語世界：法國、西非、海地與魁北克。", facts: () => [["已標出的地點", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.fr}）。`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one outing could be chosen, so the bars add to more than 100%.`, facts: () => R.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "博物館：報導特別點出的那一根長條，並以學校參訪來解釋。", facts: () => [[R[M.CHART_KEY][0], `${R[M.CHART_KEY][1]}%`]] },
  radio: { text: "音訊來源：一位記者與一位蒙特婁的年輕人，為 Atlas 撰寫，使用魁北克法語。", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "趨勢轉折的那一年：低點，之後每年都在上升。", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["再度高於 " + T.years[0], String(T.years[up])]] },
  article: { text: "一篇為 Atlas 撰寫的文章，逐句看：每個句子的作用。", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "Victor Hugo, « Demain, dès l’aube… »：三節詩、十二行，一段以未來式講述的行走。", facts: () => [['stanzas', `${M.POEM.stanzas.length}`], ['tense', "le futur simple"]] },
  walk: { text: "一節一節地看這段行走。第三節（紅色）使詩轉折：等待的人在墳墓裡。", facts: s => [["顯示的詩節", `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.stanzas.length}`]] },
  poster: { text: "一張為 Atlas 撰寫的海報：標題、細節、號召行動。", facts: () => [["號召行動", M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: "一個帶關係子句的句子：qui 取代了重複的主詞。", facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: "第二個句子。它的主詞與第一句重複，所以可以變成一個關係子句。", facts: () => [['', M.REL.b]] },
  transitions: { text: "依作用分組的轉折語。", facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.fr.join(', ')]]; } },
  towers: { text: "一座假設的博物館（左）與大教堂（右）。", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "博物館的高度，延伸過去：高於它，plus haut；等高，aussi haut que；低於它，moins haut。", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "語域即距離：對朋友用 tu，對評審團用 vous。", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.fr]]; } },
  sources: { text: `一個練習主題的研究：${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `分成五個部分的簡報：${M.PRES.talk} 分鐘，至少 ${M.PRES.factors} 項因素。`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "同樣的字詞，作為陳述句與疑問句：只有最後一個音節的音高不同。", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};
