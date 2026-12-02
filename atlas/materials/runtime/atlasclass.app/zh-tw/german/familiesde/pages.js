// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/zh-tw/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "聽") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="de">${k}</td><td>${v}%</td></tr>`).join('');
const V2 = o => o.map(i => M.V2.words[i]).join(' ');

export const PAGES = [
  {
    kicker: "第 1 章", title: "家庭與社區", sub: "德語世界，以及這門課如何進行",
    body: `
      <p class="lede">AP 德語是一門溝通課：理解你讀到和聽到的德語，並讓別人理解你，談的是真實地方裡的真實生活。</p>
      <p>德語是 ${M.COUNTRIES} 個國家的官方語言：${M.REGIONS.map(r => de(r.de)).join(', ')}，以及 ${M.PINS.slice(0, 3).map(p => de(p.de)).join(', ')}（比利時說德語的東部），還有義大利的一個省 ${de("Südtirol")}。圖中會一次點亮一個地方；最小的以圖釘標示。這門課要你把這些地方當作社群來認識，而不是一張清單：人們製作什麼、做什麼，以及為什麼。</p>
      <p>College Board 以三種<b>溝通模式</b>建構這門課：</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>六個單元是主題，不是文法章節：${M.UNITS.join(', ')}。文法只在任務需要時才教。這裡的每一章各取一個主題，包含其學習目標、各任務類型的閱讀與音訊，以及這些任務所需的文法。</p>
      <p>第 1 單元問：${de("Wie erleben Familien und Gemeinschaften die heutige Welt?")}（家庭與社群如何體驗當今世界？）</p>
`,
    cam: { target: [ST.map - 7, 0, -2.4], az: 0, el: 62, dist: 54 }, lit: 'r0', look: {}, scene: 'map',
    fig: "說德語的地方",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "產品、習俗、觀念", sub: "人們製造什麼、做什麼，以及為什麼",
    body: `
      <p class="lede">考試中的每個文化問題，都歸結為 CED 精確定義的三個詞。</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}s</b> (${de(p.de)}): ${p.def}.</li>`).join('')}</ul>
      <p>圖中建構了一個例子。<b>產品</b>是星期日的蛋糕（藍色），通常是在家烤的。<b>習俗</b>是 ${de("Kaffee und Kuchen")}：星期日下午三點左右，一家人，常常還有祖父母，圍坐在桌邊喝咖啡、吃蛋糕。在兩者底下的是<b>觀點</b>（紅色）：${M.PPP[2].eg}。</p>
      <p>這個觀點甚至寫進了法律。在德國，《基本法》第 140 條沿用《威瑪憲法》的規定，保護星期日為休息日，大多數商店都會關門；奧地利的商店星期日也休息。這個詞是 ${de("die Sonntagsruhe")}，意思是星期日的寧靜。</p>
      <p>觀點被畫成另外兩者所站的地面，因為評分指引正是這樣使用它：文化理解要拿高分，需要能說明產品或習俗如何與觀點相關的例子。光描述蛋糕得分很少；解釋下午為何這麼長，因為星期日屬於家人，才能得分。</p>
`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "站在觀念之上的習俗",
  },
  {
    kicker: '1.2 · the main idea', title: "讀出主旨", sub: "一篇文章：它在談什麼，為什麼寫它？",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas. Multigenerational houses (${de("Mehrgenerationenhäuser")}) are real, backed by a federal program since 2006; this one and its people are hypothetical.</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene; sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${de(M.ARTICLE.lines[M.ARTICLE.main])} (The house is neither a care home nor a nursery school but a meeting place where young and old help each other.) Everything after it shows that help in action.</p>
      <p>Three habits for main-idea questions (${de("Was ist die Hauptidee des Artikels?")}, ${de("Was ist der Zweck des Artikels?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the quotation at the end restates the idea in a speaker’s words.</li>
        <li>Watch for ${de("nicht … sondern")} (not … but): German often puts its point after ${de('sondern')}.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${de('informieren')}, ${de('überzeugen')} (persuade), ${de('kritisieren')}, ${de("werben für")} (promote), ${de('vergleichen')}, ${de('beschreiben')}.</li>
      </ul>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "這篇文章所談的那一句",
  },
  {
    kicker: '1.3 · supporting details', title: "支持的細節", sub: "找出題目問的那個事實",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${de("Laut dem Artikel …")} or ${de("Dem Artikel nach …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${de("Wer hilft den älteren Menschen mit dem Handy?")} The article says ${de("智慧型手機")} and ${de("Senioren")}; the question says ${de("Handy")} and ${de("älteren Menschen")}. The answer is the teenagers (${de("Jugendliche")}).</li>
        <li>${de("Wie viel kostet das Mittagessen?")} ${de("Vier Euro")}, and volunteers cook it.</li>
        <li>${de("Woher kommt das Geld für das Haus?")} From the city and from donations (${de("Spenden")}).</li>
      </ul>
      <p>Expect the paraphrase. The exam rewards recognizing the same fact in different words, so a choice that repeats the article’s exact words is often a trap aimed at a different detail.</p>
      <p>Words worth knowing from this article: ${de("der Stadtteil")} (district), ${de("die Kita")} (daycare, short for ${de("Kindertagesstätte")}), ${de("der Rentner, die Rentnerin")} (retiree), ${de('ehrenamtlich')} or ${de('freiwillig')} (volunteer), ${de("die Spende")} (donation).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "展現它的細節",
  },
  {
    kicker: '1.4 · promotional material', title: "宣傳材料", sub: "一張傳單：它寫給誰，想要什麼",
    body: `
      <p class="lede">宣傳資料是四種閱讀任務類型之一：廣告、傳單、小冊子、一個推銷或邀請人的網頁。</p>
      <p>這張傳單是為 Atlas 寫的；位於奧地利格拉茨 Lend 區的維修咖啡館是虛構的（維修咖啡館本身在德語國家很常見）：</p>
      ${passage(M.FLYER.lines)}
      <p>它的目的（紅色）在第 ${M.FLYER.purpose + 1} 行：${de(M.FLYER.lines[M.FLYER.purpose])} 它邀請大家帶來壞掉的東西，一起修理。命令形 ${de("帶……來")} 以 ${de('du')} 稱呼讀者，現在大多數面向一般大眾的廣告都是這樣。</p>
      <p>宣傳文字把細節塞進簡短的行裡，而題目就針對這些細節：何時（${de("jeden ersten Samstag im Monat")}）、多少錢（${de("Eintritt frei")}）、誰來幫忙（${de('ehrenamtliche')} 電工、裁縫和木工），以及限制（每人 ${M.FLYER.items} 件）。標題 ${de("Wegwerfen? Nicht mit uns!")}（丟掉？我們這裡不丟！）點出了習俗背後的觀點：東西值得留著。</p>
`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "傳單想要什麼",
  },
  {
    kicker: '1.5 · audio and chart', title: "音訊與圖表", sub: "一則廣播報導，旁邊附一份調查",
    body: `
      <p class="lede">音訊與圖表是一種聽力任務類型：你先讀一張圖表，再聽一段同主題的音訊，題目會分別問兩者，也問兩者合起來的內容。</p>
      <p>圖表（一份針對維也納 ${M.SURVEY.n} 個家庭的虛構調查）：</p>
      <table class="data"><tr><th lang="de">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>接著是報導，有一位記者和一位居民（為 Atlas 而寫；奧地利口音）：</p>
      ${say(M.REPORT, "聽這則報導", 'report', M.REPORT_LANG)}
      <p>注意音訊如何處理圖表。它把 ${M.SURVEY.rows[0][1]}% 化成了話語（${de("fast zwei von drei")}，差不多三分之二），並特別挑出最低的長條（紅色）：${de("weniger als jede fünfte")} 個家庭有參加社團（${M.SURVEY.rows[M.CHART_KEY][1]}%）。然後居民給出了圖表給不了的原因：${de("Unter der Woche sind wir alle so eingespannt")}（平日我們都很忙）。</p>
      <p>聽聽聲音裡的奧地利：問候語 ${de("Grüß Gott")}，以及奧地利用法中「穩定、確定」意思的 ${de('fix')}。結合多個資料來源的題目（${de("Laut der Tabelle und dem Bericht …")}）正是考這個：數字來自圖表，解釋來自聲音。</p>
`,
    cam: { target: [ST.chart - 1.6, 2, 0], az: -10, el: 18, dist: 42 }, lit: 'key', look: {}, scene: 'chart',
    fig: "報導談到的那根長條",
  },
  {
    kicker: '1.6 · gender', title: "Der, die, das", sub: "三種詞性、一種複數，以及跟在名詞後面的詞",
    body: `
      <p class="lede">Every German noun has a gender: masculine (${de('der')}), feminine (${de('die')}) or neuter (${de('das')}). The noun decides, and the article, the adjective and the verb follow it.</p>
      <p>Use a variety of grammatical structures. In the figure the noun (blue) changes first, then the words around it, their endings in red. The first stud on each tile shows gender (red feminine, blue neuter), the second number (red plural):</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="de">${f.words.join(' ')}</td><td>${M.GENDER[f.g]}</td><td>${f.en}</td></tr>`).join('')}</table>
      <ul>
        <li>Learn every noun with its article: ${de("der Tisch, die Lampe, das Fenster")}. The gender is grammatical, not natural: ${de("das Mädchen")} (the girl) is neuter, because every noun in ${de('-chen')} is.</li>
        <li>Some endings help: ${de("-ung, -heit, -keit, -schaft")} are feminine (${de("die Gemeinschaft")}); ${de("-chen, -lein")} neuter.</li>
        <li>The plural article is ${de('die')} for all three genders; the plural ending varies (${de("Nachbarn, Kinder, Feste")}).</li>
        <li>Many nouns for people add ${de('-in')} for a woman: ${de("der Nachbar, die Nachbarin")}.</li>
      </ul>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "名詞改變；它的詞跟著改變",
  },
  {
    kicker: '1.7 · the four cases', title: "四個格", sub: "冠詞告訴你誰對誰做了什麼",
    body: `
      <p class="lede">德語在冠詞上標示每個名詞片語在句中的作用。這樣的格有四個。</p>
      <p>圖中的句子包含了全部四個格：${de(M.SENTENCE.words.join(' ') + '.')}（${M.SENTENCE.en}）每個名詞都是陽性，但冠詞會隨它的作用而變，後面的板子會點亮它所取的形式：</p>
      <table class="data"><tr><th>格</th><th>疑問詞</th><th>此處</th><th>作用</th></tr>${M.ROLES.map(r => `<tr><td>${M.CASE_EN[r.c]}</td><td lang="de">${r.q}</td><td lang="de">${M.SENTENCE.words[r.art]} ${M.SENTENCE.words[r.noun]}</td><td>${r.role}</td></tr>`).join('')}</table>
      <table class="data"><tr><th></th>${M.GENDERS.map(g => `<th lang="de">${g}</th>`).join('')}</tr>${M.ART.map((row, r) => `<tr><td lang="de">${M.CASES[r]}</td>${row.map(a => `<td lang="de">${a}</td>`).join('')}</tr>`).join('')}</table>
      <ul>
        <li>受格只有陽性會變：${de("der → den")}。${de("Die")} 和 ${de('das')} 保持不變。</li>
        <li>介系詞要求固定的格：${de("mit, bei, nach, von, zu, aus, seit")} 接與格（${de("mit dem Opa")}）；${de("für, ohne, gegen, durch, um")} 接受格（${de("für den Opa")}）。</li>
        <li>屬格大多用在書面語；口語中常用 ${de('von')} + 與格取代它（${de("der Ball von dem Nachbarn")}、${de("vom Nachbarn")}）。</li>
      </ul>
`,
    cam: { target: [ST.cases, 0.4, 0.8], az: 0, el: 50, dist: 44 }, lit: 'artboard', look: {}, scene: 'cases',
    fig: "每個冠詞點亮它的格",
  },
  {
    kicker: '1.8 · word order', title: "動詞排第二", sub: "任何成分都可以放第一位；動詞絕不移動",
    body: `
      <p class="lede">在德語的陳述句中，變位動詞是第二個成分。放在第一位的是什麼由你決定；動詞留在原位，如果別的成分佔了句首，主詞就移到動詞後面。</p>
      <p>圖中讓同一個句子的各個片語繞著第 2 位上的動詞（紅色）滑動：</p>
      <table class="data">${M.V2.orders.map((o, i) => `<tr><td lang="de">${V2(o)}.</td><td>第一位：${M.V2.first[i]}</td></tr>`).join('')}</table>
      <p>這三句都表示 ${M.V2.en} 第三句之所以可行，是因為格標示了各自的角色：${de("den Enkel")} 是受格，所以無論它站在哪裡，它都是被拜訪的人。把它放在句首會加重它的分量（他拜訪的是孫子，而不是別人）。</p>
      <ul>
        <li>第一位的成分可以很長：${de("Jeden Sonntag nach dem Mittagessen besucht …")}；它仍然算作一個。</li>
        <li>${de("Und, aber, oder, denn, sondern")} 不計入位置：${de("…, aber am Sonntag besucht der Opa …")}。</li>
        <li>是非問句把動詞放第一位：${de("Besucht der Opa den Enkel?")} 疑問詞佔第 1 位：${de("Wann besucht der Opa den Enkel?")}</li>
      </ul>
      <p>以時間片語開頭並倒裝，是在口說任務中展現句型多樣性的快速方法。</p>
      ${one("Am Sonntag besucht der Opa den Enkel.", "聽：時間片語放第一位")}
`,
    cam: { target: [ST.v2, 0.6, 0.6], az: 0, el: 40, dist: 38 }, lit: 'v2', look: {}, scene: 'v2',
    fig: "動詞守住第二位",
  },
  {
    kicker: '1.9 · family vocabulary', title: "稱呼一個家庭", sub: "親戚，以及人們組成的家庭",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs.</p>
      <p>The figure walks a red line from ${de('ich')} (blue) to each relative in turn: ${M.WALK.map(k => de(M.TREE.find(t => t.key === k).de)).join(', ')}.</p>
      <table class="data">${M.TREE.filter(t => t.key !== 'ich').map(t => `<tr><td lang="de">${t.de}</td><td>${t.en}</td></tr>`).join('')}${M.MORE.map(([a, b]) => `<tr><td lang="de">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Die Eltern")} (parents) and ${de("die Geschwister")} (siblings) are plural-only words for the group; ${de("die Großeltern")} the grandparents.</li>
        <li>Possessives take the noun’s gender and case: ${de("mein Vater, meine Mutter, mein Kind")}; ${de("Ich besuche meinen Vater")} (accusative).</li>
        <li>${de("Die Patchworkfamilie")}, a family with children from earlier relationships, is everyday German, and a good example of a perspective: family is the people who live it, not only the people born into it.</li>
      </ul>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 34 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "從「ich」到每位親戚",
  },
  {
    kicker: '1.10 · opinions and preferences', title: "說出你喜歡什麼、想什麼", sub: "gefallen、mögen，以及附帶理由的意見",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. One of the commonest verbs for it works backward from English.</p>
      <p>${de("Mir gefällt das Fest")} means <i>I like the festival</i>, but word for word it says <i>the festival pleases me</i>. The festival is the subject, so the verb agrees with it; the person who likes it is in the dative (${de("mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen")}). In the figure the thing liked (blue) becomes plural and the verb (red) follows: ${M.GEFALLEN.map(g => `${de(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>${de("Mögen")} works like English: ${de("Ich mag Feste")}. ${de("Gern")} with a verb says you like doing it: ${de("Ich tanze gern")}; ${de("am liebsten")} is best of all.</li>
        <li>${de("Ich finde, dass …")} and ${de("Ich glaube, dass …")} send the verb to the end: ${de("Ich finde, dass Familienfeste wichtig sind.")}</li>
        <li>${de("Meiner Meinung nach")} fills the first slot, so the verb comes next: ${de("Meiner Meinung nach sind Familienfeste wichtig.")}</li>
      </ul>
      <p>Openers, from tastes to positions: ${M.OPINION.map(de).join(', ')}. On the speaking tasks, an opinion with a reason (${de("weil …")}) and an example is worth far more than the opinion alone.</p>
      ${one("Meinen Großeltern gefallen die alten Dorffeste, aber mir gefallen die Stadtfeste besser.", "請聽：一個帶有對比的意見")}`,
    cam: { target: [ST.gefallen, 0.6, 0.4], az: 0, el: 42, dist: 30 }, lit: 'gsentence', look: {}, scene: 'gefallen',
    fig: "動詞跟著被喜歡的東西",
  },
  {
    kicker: '1.11 · circumlocution', title: "當你想不到那個詞", sub: "迂說法與改寫",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure a speaker doesn’t know a German word for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${de(`${M.GAP.before} ${M.GAP.fill.join(' ')}`)} (On Saturday we are having a party where everyone brings something.)</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="de">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>German gives you a second tool: build the word. Compounds are made of parts you know, so ${de("das Familienfest")} (family party) or ${de("das Nachbarschaftsfest")} (neighborhood party) is often understood even if no dictionary lists it.</p>
      <p>The rubric rewards this. Its language-control rows credit responses that keep communication going when they hit a gap; switching to an English word drops you out of the language.</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 60 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "原本是那個詞的地方，換成一段描述",
  },
  {
    kicker: '1.12 · pronunciation', title: "發音與重音", sub: "變音符號、ch，以及重讀音節",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. A few sounds and one stress rule do most of the work.</p>
      <ul>
        <li><b>Umlauts</b> change meaning, often singular to plural: ${M.UMLAUT.map(([a, b]) => `${de(a)} / ${de(b)}`).join(', ')}. For ${de('ü')}, say “ee” with rounded lips; for ${de('ö')}, “eh” with rounded lips.</li>
        <li><b>ch</b> is soft after ${de("e, i, ä, ö, ü")} and consonants (${de("ich, Milch")}) and throaty after ${de("a, o, u")} (${de("ach, Buch")}).</li>
        <li><b>ei</b> sounds like English “eye” and <b>ie</b> like “ee”: ${de("Wein")}, ${de("Wien")}. <b>w</b> is English v; <b>v</b> is usually f (${de("der Vater")}); <b>z</b> is ts.</li>
      </ul>
      <p>Stress: native German words stress their first syllable, unless it is an unstressed prefix (${de("be-, ge-, er-, ver-, zer-, ent-, emp-")}). Words from Latin and French often stress late. The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="de">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "聽")}</td></tr>`).join('')}</table>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 32 }, lit: 'w3', look: {}, scene: 'stress',
    fig: "重音音節，一個字一個字來",
  },
  {
    kicker: '1.13 · the Project Q&A', title: "專題問答", sub: "四個問題，每個聽兩次，各 40 秒",
    body: `
      <p class="lede">The exam’s interpersonal task: after your Project Presentation, a recorded interlocutor asks you four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>Here is a practice set, on a presentation about family celebrations:</p>
      ${say(M.QA.intro, "聽：簡介", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `問題 ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer the question asked in your first sentence, then support it: a reason (${de("weil …")}) and an example from your research.</li>
        <li>Plan for the comparison. Question 3 asks for one outright: ${de("In meiner Gemeinde dagegen …")} (In my community, on the other hand).</li>
        <li>The interlocutor says ${de('du')}; answer in kind. Fill the 40 seconds: a strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${de("… Entschuldigung, ich meine …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "跨越差距的問題",
  },
  {
    kicker: "考試 · 選擇題", title: "選擇題如何進行", sub: "十一組，每組五題",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in German.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that goes beyond the source: ${de("Welche Frage wäre passend für …?")} (which question would suit the author) or which title would suit a report on the same topic.</p>
      <p>Habits that pay:</p>
      <ul>
        <li>Read the introduction line of each source: it names the topic, the kind of source and where it is from.</li>
        <li>Preview the questions before the audio plays, so you listen for something.</li>
        <li>Answers follow the order of the source; the last question is usually about the whole.</li>
      </ul>`,
    cam: { target: [ST.sets, 1.6, 0.6], az: -10, el: 24, dist: 26 }, lit: 'five', look: {}, scene: 'sets',
    fig: "一份資料，五個問題",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "紙雕地形的中歐。德語通行於歐洲大陸的中部，從北海和波羅的海一直到阿爾卑斯山。", facts: () => [["官方語言於", `${M.COUNTRIES} 個國家，以及南蒂羅爾（義大利）`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.de}).`, facts: () => [["德國", r.note]] }])),
  ...Object.fromEntries(M.PINS.map((p, i) => [`p${i}`, { text: `${p.name} (${p.de}).`, facts: () => [["德國", p.note]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.de}）：${p.def}。`, facts: () => [['here', p.eg]] }])),
  article: { text: "一篇為 Atlas 寫的文章。主旨是第 2 句，不是第 1 句；其餘是展現它的細節。", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "主旨與它的細節" : p.main > 0.5 && p.back < 0.5 ? "主旨" : "目前還沒有"]]; } },
  flyer: { text: "一張為 Atlas 寫的傳單：宣傳材料。目的句發出邀請；小字帶有題目會問的細節。", facts: () => [['limit', `每人 ${M.FLYER.items} 件`], ['entry', "Eintritt frei（免費）"]] },
  chart: { text: `一份針對 ${M.SURVEY.n} 個家庭的調查（虛構）：他們週末做什麼。可以多選，所以長條加起來超過 100%。`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "報導特別挑出的那一列：社團，參加的家庭不到五分之一。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "音訊來源：一位記者和一位居民，為 Atlas 而寫，以奧地利德語錄音。", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "以方塊表示的一個句子。名詞（藍色）決定詞性和數；冠詞和形容詞跟著它變，動詞則跟著它的數。圓點：詞性（紅色為陰性，藍色為中性），然後是數（紅色為複數）。", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')], ['gender', M.GENDER[M.FORMS[t.k].g]]]; } },
  casesent: { text: "一個句子包含全部四個格。這裡每個名詞都是陽性，所以只有冠詞顯示各自的作用。", facts: s => { const r = M.ROLES[M.turn(s, 'cases', M.ROLES.length).k]; return [[M.CASE_EN[r.c], `${M.SENTENCE.words[r.art]} ${M.SENTENCE.words[r.noun]}`], ['job', r.role]]; } },
  artboard: { text: "各格各詞性的定冠詞。把它當成一張表來學：陽性那一欄變化最多。", facts: s => { const r = M.ROLES[M.turn(s, 'cases', M.ROLES.length).k]; return [['lit', `${M.CASES[r.c]}, ${M.GENDERS[r.g]}: ${M.ART[r.c][r.g]}`]]; } },
  v2: { text: "動詞第二位：一個成分在前，然後是變位動詞，再來是其餘部分。當別的成分排在第一位時，主詞要移到動詞後面。", facts: s => { const k = M.turn(s, 'v2', M.V2.orders.length).k; return [['now', V2(M.V2.orders[k])], ['first', M.V2.first[k]]]; } },
  family: { text: "一個三代同堂的家庭：祖父母在後排，然後是他們的子女，再來是孫子女。", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "從「ich」到一位親戚的關係，用說話者的口吻稱呼。", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.de, t.en]]; } },
  gsentence: { text: "用 gefallen 表達意見。被喜歡的東西是主詞：動詞與它一致（gefällt、gefallen），而喜歡它的人用與格（mir）。", facts: s => { const p = M.gefallenU(M.U(s, 'gefallen')); return [['now', M.GEFALLEN[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "迂迴表達：句子繼續說下去，在該有那個詞的地方用一段描述。", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `說話者缺少的那個詞（「${M.GAP.missing}」）。換成英語就失去了重點；描述它才能保住。`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: "對話者（錄音）與你。每個問題聽兩次；你用 40 秒回答。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "四個事先沒見過的問題。至少有一個邀請你做文化比較。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "一組題的來源：閱讀部分是文本（文章、圖表、文學作品、廣告），聽力部分是錄音。", facts: () => [["考試中的組數", `${M.EXAM.sets}`]] },
  five: { text: "每組五個問題，全部用德語，依資料來源的順序排列。", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
