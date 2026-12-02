// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German is set inside lang="de" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Goethe's (public domain; source in model.js); every other German
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const one = (t, label = "듣기", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="de">${lines.join('<br>')}<cite>${M.POEM.who}, ${M.POEM.title}(쓴 해 ${M.POEM.written})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "2장", title: "언어와 문화", sub: "언어가 그것을 쓰는 사람들을 어떻게 품는가",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${de("Wie beeinflussen sich Sprache und Kultur gegenseitig?")}</p>
      <p>Start with one word: <i>hello</i>. German says it differently in each region, and the greeting tells you where you are. The figure lights them in turn:</p>
      <ul>${[...M.REGIONS, ...M.PINS].map(r => `<li><b>${r.name}</b> (${de(r.de)}): ${de(r.hi)}</li>`).join('')}</ul>
      <p>German is an official language in Germany, Austria, Switzerland (one of its four national languages, with French, Italian and Romansh), Liechtenstein (its only one) and Luxembourg (beside French and Luxembourgish). It is also one of Belgium’s three official languages, spoken in the east around Eupen, and is co-official in South Tyrol, in Italy. ${de("Moien")} is Luxembourgish, the everyday language there; German is a language of school, the press and the law.</p>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic expressions, write German’s conventions correctly, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map, 0, 2], az: 0, el: 64, dist: 92 }, lit: 'r3', look: {}, scene: 'map',
    fig: "독일어로 하는 인사",
  },
  {
    kicker: '2.1 · du ihr and Sie', title: "거리로서의 어투", sub: "네 명의 청취자에게 하는 같은 질문",
    body: `
      <p class="lede">어투는 상대에게 얼마나 격식을 차리는가이며, 독일어는 이를 대명사와 동사에 새겨 넣습니다. 그림은 이를 거리로 그립니다.</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="de">${x.form}</td><td lang="de">${x.de}</td></tr>`).join('')}</table>
      <table class="data"><tr><th></th><th>쓰임</th><th lang="de">sein</th><th lang="de">haben</th><th lang="de">kommen</th></tr>${M.YOU.map(y => `<tr><td lang="de">${y.form}</td><td>${y.use}</td><td lang="de">${y.sein}</td><td lang="de">${y.haben}</td><td lang="de">${y.kommen}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Sie")}는 ${de('sie')}(그들)와 같은 동사를 취하며 항상 대문자로 씁니다. ${de("Kommen Sie?")} 한 사람에게도 여러 사람에게도 쓰입니다.</li>
        <li>${de('du')}를 쓰는 것은 ${de('duzen')}, ${de("Sie")}를 쓰는 것은 ${de('siezen')}입니다. 전환은 제안되는 것이지 강요되지 않습니다. 나이가 많거나 지위가 높은 쪽이 말합니다. ${de("Wollen wir uns duzen?")}</li>
        <li>학생은 선생님께 ${de("Sie")}라고 말하며, ${de("Herr")} 또는 ${de("Frau")}와 성을 붙입니다. ${de("Frau Becker, haben Sie kurz Zeit?")}</li>
      </ul>
      <p>어투는 읽을 때도 단서입니다. 독자에게 ${de('du')}라고 말하는 글은 젊은 사람이나 또래를 겨냥하고, ${de("Sie")}(${de("Sehr geehrte Kundin, sehr geehrter Kunde, wir informieren Sie…")})라고 말하는 글은 격식 있는 것으로 대개 기업이나 기관입니다. 의도한 독자(${de("An wen richtet sich der Text?")})에 대한 문제는 흔히 <i>you</i>의 형태로 답이 나옵니다.</p>
    `,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "간격이 어투입니다",
  },
  {
    kicker: '2.2 · regional vocabulary', title: "하나의 사물, 세 가지 단어", sub: "독일, 오스트리아, 스위스의 독일어",
    body: `
      <p class="lede">독일어에는 표준이 하나만 있는 것이 아닙니다. 오스트리아 독일어와 스위스 표준 독일어는 고유한 단어를 가진 올바른 문어 독일어이며, 시험 자료는 세 나라 모두에서 나옵니다.</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th lang="de">${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="de">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>그림에서 단어는 독일(파랑)과 다를 때 빨갛게 켜집니다. 빈에서는 토마토를 흔히 ${de("der Paradeiser")}라 하고, 스위스에서는 부드러운 흰 롤빵을 ${de("das Weggli")}라 합니다. 독일어권 스위스에서는 일상에서 스위스 독일어 방언(${de("Schweizerdeutsch")})을 말하고 글은 표준 독일어로 쓰며, 스위스 뉴스에서 들리는 것도 표준 독일어입니다.</p>
      <p>빈과 취리히에서의 같은 주문(Atlas가 직접 씀):</p>
      ${M.VOICES.map(v => one(v.de, `Listen: ${v.where}`, v.lang)).join(' ')}
      <p>지역 단어는 실수가 아닙니다. CED는 ‘목표 언어를 쓰는 다양한 화자’를 이해하라고 요구합니다. 자신이 쓸 때는 한 가지 변종을 골라 그 안에 머무세요.</p>
    `,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "한 줄씩",
  },
  {
    kicker: '2.3 · the intended audience', title: "누구를 위한 글인가?", sub: "기사와 차트",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="de">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="de">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): someone starting an apprenticeship (${de("die Lehre")}; an apprentice is ${de("ein Azubi")}, short for ${de("Auszubildende")}), addressed as ${de('du')}, and given advice (${de("Unser Tipp…")}). Clues to an audience: the form of address, what the text assumes you know, and what it asks you to do.</p>
      <p>The chart puts numbers on the article’s rule. Almost all (${M.CHART.rows[0][1]}%) say ${de('du')} to colleagues their own age, but only ${M.CHART.rows[2][1]}% to the boss: the ${de("Du")} has to be offered.</p>`,
    cam: { target: [ST.article + 4.9, 2.2, 0], az: -6, el: 12, dist: 84 }, lit: 'article', look: {}, scene: 'article',
    fig: "독자를 밝히는 줄",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "두 가지 관점", sub: "오디오 보고서",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: "보도 듣기", kind: 'report' })}
      <p>A radio report written for Atlas: English words in German, ${de("Meeting")} or ${de("Besprechung")}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${de(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${de("Ich sehe das ganz gelassen")} and ${de("Das Deutsche lebt")}; the journalist says ${de("Ich sehe das kritischer")} and ${de("Oft ist das einfach Bequemlichkeit")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${de("Hauptsache, alle verstehen einander")}).</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${de("optimistisch, besorgt, kritisch, begeistert, gleichgültig, nostalgisch, ironisch, sachlich, gelassen")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: "두 관점, 하나의 끈",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "시의 어조", sub: "Goethe, Ein gleiches",
    body: `
      <p class="lede">Literary Text는 읽기 과제 유형으로, 시, 이야기, 장면입니다. 어조 문제는 목소리가 무엇을 느끼는지 묻고, 근거는 말만큼이나 형식에 있습니다.</p>
      ${verse(M.POEM.lines)}
      ${one(M.POEM.lines.join(' '), "시 듣기")}
      <p>괴테(1749–1832)는 ${M.POEM.written}년 튀링겐 일메나우 근처의 키켈한 언덕에 있는 나무 오두막 벽에 이 여덟 행을 썼습니다. 전집에는 ${de("Ein gleiches")}(<i>같은 것의 또 하나</i>)라는 제목으로 실렸고, 그의 첫 번째 ${de("Wandrers Nachtlied")} 뒤에 놓여 그 이름으로도 알려져 있습니다. 모든 봉우리 위에 고요가 있고, 나무 꼭대기에서는 숨결이 거의 느껴지지 않으며, 작은 새들은 숲속에서 침묵합니다(그림에서는 파랑). 그러고 나서 시는 독자를 향합니다. ${de("Warte nur, balde / Ruhest du auch")}, 조금만 기다리세요, 곧 당신도 쉬게 될 것입니다(빨강).</p>
      <p>어조는 차분하고 고요하며, 그 밑에 무언가가 더 있습니다. 다가오는 휴식은 잠일 수도, 죽음일 수도 있습니다. 세상이 잠잠해질수록 행이 짧아지고, 마지막 단어 ${de('auch')}가 독자를 그 고요 속으로 감쌉니다. 옛 철자는 시 자체의 것입니다. ${de("Ueber")}은 ${de("Über")}, ${de('spürest')}와 ${de('ruhest')}은 ${de('spürst')}와 ${de('ruhst')}, ${de('balde')}은 ${de('bald')}입니다.</p>
    `,
    cam: { target: [ST.poem, 3, 0], az: -6, el: 8, dist: 28 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "세상이 잠잠해지고, 그다음 전환",
  },
  {
    kicker: '2.6 · the Perfekt', title: "과거 이야기하기", sub: "문장의 괄호",
    body: `
      <p class="lede">말하는 독일어의 일상적인 과거 시제는 ${de("Perfekt")}입니다. 조동사 ${de('haben')} 또는 ${de('sein')}와 과거분사로 이루어지며, 그것들이 어디에 오는지가 핵심입니다.</p>
      <table class="data">${M.KLAMMER.map(k => `<tr><td lang="de">${k.now.map(i => k.words[i]).join(' ')}.</td><td lang="de">${k.perf.map(i => k.words[i]).join(' ')}.</td><td>${k.en}</td></tr>`).join('')}</table>
      <p>그림에서 현재 동사가 접히고, 조동사가 그 자리, 곧 문장의 둘째 자리를 차지하며, 과거분사는 맨 끝으로 갑니다(둘 다 빨강). 둘이 함께 나머지 모든 것을 괄호처럼 감쌉니다. 독일어 문법은 이를 ${de("Satzklammer")}, 곧 문장의 괄호라고 부릅니다. 덧붙이는 모든 것(언제, 어디서, 누구와)은 그 안에 들어갑니다. ${de("Wir sind am Sonntag mit den Großeltern nach Wien gefahren.")}</p>
      <ul>
        <li>규칙 동사: ${de('ge-')} + 어간 + ${de('-t')}: ${de("kaufen → gekauft, machen → gemacht")}.</li>
        <li>불규칙 동사는 ${de('-en')}로 끝나며 흔히 모음이 바뀝니다. ${de("fahren → gefahren, gehen → gegangen, trinken → getrunken")}.</li>
        <li>${de('-ieren')}로 끝나는 동사나 강세 없는 접두사가 있는 동사에는 ${de('ge-')}가 없습니다. ${de("telefoniert, besucht, verstanden")}. 분리 접두사는 그 앞에 옵니다. ${de("aufmachen → aufgemacht")}.</li>
      </ul>
      <p>영어는 동사 전체를 한데 모읍니다(<i>we have bought</i>). 독일어는 마지막 단어까지 문장을 열어 둡니다. 들을 때는 분사를 기다리세요. 무슨 일이 일어났는지 알려 줍니다.</p>
    `,
    cam: { target: [ST.klammer, 0.6, 0.4], az: 0, el: 46, dist: 44 }, lit: 'k0', look: {}, scene: 'klammer',
    fig: "괄호가 닫힌다",
  },
  {
    kicker: '2.7 · haben or sein', title: "Haben 또는 sein", sub: "어느 조동사인가",
    body: `
      <p class="lede">대부분의 동사는 ${de("Perfekt")}를 ${de('haben')}로 만듭니다. 장소에서 장소로 움직이는 동사와 상태가 변하는 동사로 이루어진 더 작은 무리는 ${de('sein')}를 취합니다.</p>
      <table class="data"><tr><th></th><th lang="de">haben</th><th lang="de">sein</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="de">${p}</td><td lang="de">${M.HABEN[i]}</td><td lang="de">${M.SEIN[i]}</td></tr>`).join('')}</table>
      <table class="data"><tr><td lang="de">haben</td><td lang="de">${M.PARTS.haben.join(', ')}</td></tr><tr><td lang="de">sein</td><td lang="de">${M.PARTS.sein.join(', ')}</td></tr></table>
      <ul>
        <li><b>${de('sein')}</b>: 장소의 변화(${de("Ich bin nach Graz gefahren")}) 또는 상태의 변화(${de("Er ist eingeschlafen")}, ${de("Das Kind ist gewachsen")}), 그리고 ${de('sein')}와 ${de('bleiben')} 자체: ${de("Wir sind zu Hause geblieben")}.</li>
        <li><b>${de('haben')}</b>: 그 밖의 모든 것, 직접 목적어가 있는 모든 동사 포함. ${de("Ich habe das Auto gefahren")}(나는 차를 몰았다)는 ${de('haben')}를 취하는데, 차가 목적어이기 때문입니다.</li>
      </ul>
      <p>독일 남부, 오스트리아, 스위스에서는 위치를 나타내는 몇몇 동사가 ${de('sein')}를 취합니다. ${de("Ich bin gesessen")}인데, 북쪽에서는 ${de("Ich habe gesessen")}라고 합니다. 둘 다 각자의 지역에서 표준입니다.</p>
    `,
    cam: { target: [ST.aux, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'auxboard', look: {}, scene: 'aux',
    fig: "사람마다 haben과 sein",
  },
  {
    kicker: '2.8 · narrating the past', title: "글의 과거와 말의 과거", sub: "글에서는 Präteritum, 말에서는 Perfekt",
    body: `
      <p class="lede">독일어에는 두 번째 과거 시제 ${de("Präteritum")}(${de("kaufte, fuhr, kam")})가 있습니다. 스페인어의 두 과거와 달리 이 둘은 의미가 다르지 않고, 어투가 다릅니다.</p>
      <p>그림은 어느 저녁을 두 번 이야기합니다(Atlas가 직접 씀). 먼저 글로 쓴 이야기로, ${de("Präteritum")}(파랑)로:</p>
      ${passage(M.STORY.map(x => x.prat))}
      <p>그다음은 친구에게 말하듯 ${de("Perfekt")}(빨강)로:</p>
      ${passage(M.STORY.map(x => x.perf))}
      ${one(M.STORY.map(x => x.perf).join(' '), "듣기: 말로 한 버전", 'de-AT')}
      <ul>
        <li><b>글로 쓴 서술</b>(소설, 뉴스 보도, 시험의 문학 글): 대개 ${de("Präteritum")}.</li>
        <li><b>말</b>: 대개 ${de("Perfekt")}, 특히 남부, 오스트리아, 스위스에서. 위의 말 버전은 오스트리아 억양으로 녹음했습니다.</li>
        <li>몇몇 동사는 말에서도 ${de("Präteritum")}로 남습니다. ${de("war, hatte")}와 조동사(${de("konnte, musste, wollte")}). 그래서 말로 한 이야기에서도 여전히 ${de('stand')}라고 합니다.</li>
      </ul>
      <p>시험에서는 읽을 때 ${de("Präteritum")}를 알아보고, 말할 때 ${de("Perfekt")}를 쓰세요. 에세이에서는 어느 쪽이든 맞으니 하나로 통일하세요.</p>
    `,
    cam: { target: [ST.line, 1.2, 0.4], az: -6, el: 14, dist: 30 }, lit: 'events', look: {}, scene: 'line',
    fig: "한 번 저녁, 두 번 이야기",
  },
  {
    kicker: '2.9 · idiomatic expressions', title: "관용 표현", sub: "말 그대로보다 더 많은 뜻을 가진 표현",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="de">${d.de.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${de("Ich verstehe nur Bahnhof")}: I understand only train station?), look for the figurative one.</p>
      <p>Use idioms you are sure of, in the register they belong to. ${de("Schwein haben")} is fine in a conversation and out of place in an argumentative essay, where ${de("ohne Zweifel")} or ${de("es ist hervorzuheben, dass")} fit better.</p>
      ${one("Morgen habe ich meine Prüfung. Drück mir die Daumen!", "듣기: 쓰이고 있는 관용구")}`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "관용 표현 다섯 개를 하나씩",
  },
  {
    kicker: '2.10 · written conventions', title: "바르게 쓰기", sub: "대문자 명사, ß, 그리고 dass 앞의 쉼표",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${de(M.MARKS.wrong.join(' '))} → ${de(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${de(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>Every noun takes a capital</b>, and so does anything used as a noun: ${de("das Lesen, etwas Neues")}. Adjectives of nationality don’t: ${de("die deutsche Sprache")}.</li>
        <li><b>ß or ss</b>: since the 1996 reform, ß after a long vowel or a diphthong (${de("die Straße, groß, weiß")}), ss after a short vowel (${de("dass, der Fluss, ich muss")}). Switzerland and Liechtenstein write ss everywhere: ${de("die Strasse")}.</li>
        <li><b>A comma before every subordinate clause</b>: ${de("Ich glaube, dass…; Ich bleibe zu Hause, weil…")}.</li>
        <li><b>Quotation marks</b> open low and close high: ${de('„Hallo“')}. Swiss texts use ${de('«Hallo»')}.</li>
        <li><b>Umlauts</b> change the word: ${de('schon')} (already) and ${de('schön')} (beautiful), ${de('zahlen')} (to pay) and ${de('zählen')} (to count).</li>
      </ul>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 52 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "표시 하나씩",
  },
  {
    kicker: '2.11 · integrating sources', title: "자료 엮어 넣기", sub: "각 자료를 주장에 연결하기",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay requires all three of its sources for full marks in source use.</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td lang="de">${x.name} (${x.kind})</td><td lang="de">${x.claim}</td><td lang="de">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: by number, title or speaker (${de("laut Quelle 1, wie die Grafik zeigt")}).</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${de("Das zeigt, dass…")}, ${de('Deshalb…')}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${de("Zwar behauptet Quelle 2, dass…, aber…")}).</li>
      </ul>
      <p>Mind the word order after ${de('dass')}: the verb goes last (${de("Aus der Grafik geht hervor, dass junge Leute mehr Anglizismen benutzen")}). The source-use row (2 points) needs all three sources used with ‘minor or no misinterpretation’; two sources earn 1.</p>`,
    cam: { target: [ST.sources + 3.6, 1.6, 0], az: -4, el: 14, dist: 84 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "주장에 연결된 자료",
  },
  {
    kicker: '2.12 · comparing celebrations', title: "문화 비교", sub: "관습과 기념일",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&amp;A asks for a comparison in at least one answer.</p>
      <p>The figure ties two Christmases together row by row:</p>
      <table class="data"><tr><th></th><th lang="de">${M.COMPARE.left}</th><th lang="de">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="de">${r.l}</td><td lang="de">${r.r}</td></tr>`).join('')}</table>
      <p>Who brings the presents depends on the region: ${de("das Christkind")} in the south and west of Germany, in Austria and in much of Switzerland, ${de("der Weihnachtsmann")} in the north and east. On the evening of 5 December children put a boot outside the door, and by morning ${de("der Nikolaus")} has filled it.</p>
      <p>A comparison earns credit when it goes past the list to a perspective. A comparison sentence: ${de("In Deutschland packt man die Geschenke schon am Heiligabend aus, während Kinder in den USA bis zum Morgen des 25. Dezember warten; in beiden Ländern ist der Abend davor aber der spannendste.")}</p>
      <p>Useful structures: ${de("während, im Gegensatz zu, genauso wie, anders als, sowohl … als auch, mehr … als")}.</p>`,
    cam: { target: [ST.compare - 1, 2, 0], az: -4, el: 14, dist: 96 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "행별로 묶인 두 가지 크리스마스",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "중부 유럽. 독일어는 독일, 오스트리아, 스위스, 리히텐슈타인, 룩셈부르크, 그리고 벨기에와 남티롤에서 공용어입니다.", facts: () => [["켜진 지역", `${M.REGIONS.length}, 그리고 ${M.PINS.length}개의 핀`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.de}).`, facts: () => [['hello', r.hi]] }])),
  ...Object.fromEntries(M.PINS.map((r, i) => [`p${i}`, { text: `${r.name}(${r.de}): 지도의 타일로 나타내기에는 너무 작아 수도에 핀을 꽂았습니다.`, facts: () => [['hello', r.hi]] }])),
  pair: { text: "화자와 청자: 둘 사이의 거리가 어투이며, 청자가 누구인지에 따라 정해집니다.", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  wordboard: { text: "하나의 대상, 세 나라의 단어: 독일, 오스트리아, 스위스. 빨강: 독일과 다른 단어.", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  article: { text: "Atlas가 견습을 시작하는 젊은이를 위해 쓴 기사: 첫 줄이 독자를 밝힙니다.", facts: () => [['audience', "새 견습생, du로 호칭"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Atlas를 위해 쓴 음성 보도의 두 관점과 둘이 공유하는 한 가지 점(빨간 연결선).", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["그들은 동의합니다", M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}. 파랑: 잠잠해진 세상, 빨강: 독자를 향한 전환.`, facts: () => [['tone', "차분하고 고요하며, 죽음의 기미가 있다"], ['written', `${M.POEM.written}`]] },
  ...Object.fromEntries(M.KLAMMER.map((k, i) => [`k${i}`, { text: `${k.words[k.aux] === 'haben' ? 'haben' : 'sein'}를 쓰는 Perfekt: 조동사는 둘째 자리, 분사는 끝, 나머지는 괄호 안.`, facts: () => [['present', `${k.now.map(j => k.words[j]).join(' ')}.`], ["Perfekt", `${k.perf.map(j => k.words[j]).join(' ')}.`]] }])),
  auxboard: { text: "현재의 haben과 sein: Perfekt의 두 조동사.", facts: s => { const k = M.turn(s, 'aux', 6).k; return [[M.PERSONS[k], `${M.HABEN[k]} · ${M.SEIN[k]}`]]; } },
  timeline: { text: "시간선 위의 어느 저녁, 도착에서 문 두드리는 소리까지.", facts: () => [['events', `${M.STORY.length}`]] },
  events: { text: "사건들을 글의 Präteritum(파랑)으로, 그다음 말의 Perfekt(빨강)로 이름 붙였습니다.", facts: () => M.STORY.map(x => [x.v[0], x.v[1]]) },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.de.join(' ')}: 단어 그대로 “${d.lit}”.`, facts: () => [['means', d.means]] }])),
  sentence: { text: "서둘러 친 문장을 한 번에 하나씩 규칙에 맞게 고칩니다.", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  srcs: { text: "세 자료가 각각 뒷받침하는 주장에 연결되고 인용됩니다.", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `문화 비교: ${M.COMPARE.left}와(과) ${M.COMPARE.right}.`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
