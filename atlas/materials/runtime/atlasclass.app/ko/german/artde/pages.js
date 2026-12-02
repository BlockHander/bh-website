// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Rilke's poem, quoted verbatim (source in model.js), all set inside lang="de" so translation leaves it
// alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "듣기") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (stanzas, who) => `<blockquote lang="de">${stanzas.map(s => s.join('<br>')).join('<br><br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed(), S = M.SURVEY.rows;

export const PAGES = [
  {
    kicker: "3장", title: "예술과 창의성", sub: "공동체가 만드는 것과 그것이 말하는 것",
    body: `
      <p class="lede">3단원은 예술이 일상을 어떻게 빚는지, 한 문화의 관점을 어떻게 반영하고 문제 삼는지, 역사를 어떻게 기록하는지 묻습니다.</p>
      <p>그림은 독일, 오스트리아, 스위스를 밝히고 그 위에 예술의 장소 다섯 곳을 꽂습니다.</p>
      <ul>${M.SITES.map(s => `<li>${de(s.name)} (${de(s.where)}): ${s.what}.</li>`).join('')}</ul>
      <p>빈 분리파 건물의 문 위에는 표어가 서 있습니다. ${de(M.MOTTO)}(각 시대에는 그 시대의 예술을. 예술에는 자유를.) 여덟 단어로 된 하나의 관점입니다. 예술은 자기 시대에 속해야 하고, 아무도 예술에게 무엇이 되라고 말해서는 안 된다는 것입니다.</p>
      <p>이 단원의 맥락은 건축, 예술 유산, 미와 미학, 패션과 디자인, 문학, 시각 예술과 공연 예술입니다. 핵심 질문 중 하나를 CED의 독일어로 옮기면 다음과 같습니다. ${de("Welchen Einfluss haben Kunst und Kreativität auf das tägliche Leben?")}</p>
      <p>이 단원은 두 번 중요합니다. 읽기 기능(자료, 추세, 글이 짜인 방식)은 객관식 파트 전체에 쓰이고, 과정 프로젝트도 여기에 기댑니다. 시험 날 하는 Project Presentation이 이 장에서 만들어집니다.</p>
    `,
    cam: { target: [ST.map, 0, 1], az: 0, el: 64, dist: 66 }, lit: 'bauhaus', look: {}, scene: 'map',
    fig: "예술의 장소 다섯 곳",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "산물로서의 의자", sub: "바우하우스, 그 공방, 그리고 그것이 중요한 이유",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Design is art you can sit on, and the Bauhaus is its most famous German school.</p>
      <p>The figure builds one example:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${de(p.de)}): ${p.eg}.</li>`).join('')}</ul>
      <p>Walter Gropius founded the Bauhaus in Weimar in ${M.BAUHAUS.founded}; it moved to Dessau in ${M.BAUHAUS.dessau} and was closed in Berlin in ${M.BAUHAUS.closed}, under pressure from the Nazis. In ${M.BAUHAUS.unesco} its buildings in Weimar and Dessau became UNESCO World Heritage. Its students learned in workshops, at first each led by an artist (${de("der Formmeister")}) and a craftsman (${de("der Werkmeister")}).</p>
      <p>This is the move the presentation rubric rewards. ‘The chair is made of steel tubes’ describes a product. ‘Students made it in a workshop, taught by an artist and a craftsman together’ adds a practice. ‘Because the Bauhaus believed art and industry belong together, it designed things a factory could make for everyone’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("Am Bauhaus lernten Künstler und Handwerker zusammen, und ihre Möbel sollten für alle bezahlbar sein.", "듣기: 바우하우스에 관한 한 문장")}`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "관점 위에 서 있는 의자",
  },
  {
    kicker: '3.2 · data points', title: "자료 읽기", sub: "차트와 그것을 이야기하는 보고서",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${de(M.SURVEY.place)}:</p>
      <table class="data"><tr><th lang="de">${M.SURVEY.title}</th><th>%</th></tr>${S.map(([k, v]) => `<tr><td lang="de">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas; Austrian voices from Vienna):</p>
      ${say(M.REPORT, "보도 듣기", 'report', M.REPORT_LANG)}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${de("Wie viel Prozent der Jugendlichen waren im Theater?")} (${S[3][1]}%).</li>
        <li><b>A number in words</b>: the report says ${de("fast vier von fünf")} (almost four in five) for the cinema’s ${S[0][1]}%, and ${de("mehr als jeder dritte")} (more than one in three) for the museum’s ${S[2][1]}%. Expect the audio to round and the choices to paraphrase.</li>
        <li><b>What the numbers don’t say</b>: the chart puts the opera (red) at ${S[M.CHART_KEY][1]}%, and the reporter adds ${de("ausgerechnet in Wien")} (of all places, in Vienna). Only the voice tells you why one listener went: with her grandmother, on a cheap standing ticket (${de("der Stehplatz")}).</li>
      </ul>
      <p>Respondents could name more than one activity, so the bars add to more than 100%: read each as a share of everyone asked. Austrian German is worth hearing early: ${de("Jänner")} for January, ${de('heuer')} for this year, ${de("Servus")} for hello and goodbye.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "보도가 말하는 막대",
  },
  {
    kicker: '3.3 · patterns and trends', title: "패턴과 추세", sub: "무엇이 바뀌는지, 그리고 언제 방향이 바뀌는지",
    body: `
      <p class="lede">추세는 여러 데이터 지점이 함께 가리키는 방향입니다. 추세 문제는 어느 쪽인지, 언제 꺾였는지, 얼마나 변했는지를 묻습니다.</p>
      <p>그림은 한 시립 박물관의 6년간 방문객 수를 천 명 단위로 보여 줍니다(가상).</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>전환점이 있는 이야기로 읽으세요. 방문객은 ${T.years[lo]}년에 ${T.v[0]}천 명에서 ${T.v[lo]}천 명으로 떨어졌고(빨강), 이후 해마다 늘어 ${T.years[up]}년에 ${T.years[0]}년 수준을 넘어섰습니다.</p>
      <p>추세를 말하는 독일어는 한 묶음으로 배워 둘 만합니다.</p>
      <ul>
        <li>${de("steigen, zunehmen, wachsen")}(오르다); ${de("sinken, abnehmen, zurückgehen")}(떨어지다); ${de("gleich bleiben")}(유지되다).</li>
        <li>${de("den Höchststand / Tiefststand erreichen")}(정점을 찍다 / 바닥을 치다); ${de('übertreffen')}(넘어서다); ${de("sich erholen")}(회복하다).</li>
        <li>${de("doppelt so viele, die Hälfte, ein Drittel")}; ${de("um 20 Prozent")}(20퍼센트); ${de("sieben von zehn")}.</li>
        <li>독일어는 소수점에 쉼표를, 천 단위에 마침표를 씁니다. ${de("1.200 Jugendliche")}, ${de("41,5 Prozent")}.</li>
      </ul>
      <p>전형적인 선택지: ${de("Die Besucherzahlen haben sich erholt und das frühere Niveau übertroffen.")} 여기서는 맞습니다. 함정은 ${de("sind ständig gesunken")}(한 번만 떨어졌다)와 ${de("sind gleich geblieben")}(결코 그렇지 않았다)입니다.</p>
    `,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 40 }, lit: 'low', look: {}, scene: 'trend',
    fig: "하락, 그리고 회복",
  },
  {
    kicker: '3.4 · how an article is organized', title: "기사가 짜이는 방식", sub: "도입, 배경, 전개, 목소리, 결론",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Questions ask ${de("Wie ist der Artikel aufgebaut?")} or ${de("Welche Funktion hat der dritte Satz?")}</p>
      <p>An article written for Atlas (the street and the baker are hypothetical; the East Side Gallery is real):</p>
      <p><b lang="de">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="de">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps back to 1990, when artists from all over the world painted a stretch of the Berlin Wall, now the East Side Gallery. Its function is not to teach you about Berlin; it gives the new mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${de("zuerst … dann … schließlich")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 30 }, lit: 'article', look: {}, scene: 'article',
    fig: "각 문장과 그 역할",
  },
  {
    kicker: '3.5 · literary text', title: "문학 텍스트", sub: "릴케, 그리고 시의 형태",
    body: `
      <p class="lede">Literary Text는 읽기 과제 유형으로, 시, 이야기, 장면입니다. 문제는 그것이 무슨 뜻이고 어떻게 짜였는지 묻습니다.</p>
      <p>라이너 마리아 릴케는 1875년 프라하에서 태어났고, 식물원(Jardin des Plantes) 동물원에서 표범을 본 뒤 1902년경 파리에서 이 시를 썼습니다.</p>
      ${verse(M.POEM.stanzas, M.POEM.who)}
      ${say(M.POEM.stanzas.flat().map(l => ['A', l]), "시 듣기", 'lecture')}
      <p>구조는 한 연씩 안쪽으로 움직입니다(그림에서는 빨강).</p>
      <table class="data">${M.POEM.roles.map(([d, e], i) => `<tr><td>${i + 1}</td><td lang="de">${d}</td><td>${e}</td></tr>`).join('')}</table>
      <p>첫 연은 우리를 뒤집습니다. 창살이 그를 지나가는 것처럼 보이고 그가 창살을 지나가는 것이 아니며, 마침내 ${de("tausend Stäbe")}이 있고 그 뒤에 ${de("keine Welt")}가 있게 됩니다. 둘째 연은 그의 걸음을 ${de("Mitte")} 둘레의 춤으로 만들고, 거기에 거대한 의지가 마비된 채 서 있습니다. 셋째 연은 이미지 하나를 들이고, 그것은 그의 심장에서 죽습니다. 마지막 행은 다른 행보다 한 박자 짧습니다. 이미지가 그렇듯 시도 갑자기 멈춥니다.</p>
      <p>이런 시에 대한 문제:</p>
      <ul>
        <li>${de("Welches Stilmittel wird in Vers 3 und 4 verwendet?")} 반복(${de("die Wiederholung")}: ${de("tausend Stäbe … tausend Stäben")}).</li>
        <li>${de("Was zeigt der Vergleich „wie ein Tanz von Kraft“?")} 갈 곳 없는 힘.</li>
        <li>문학 어휘: ${de("der Vers")}(행), ${de("die Strophe")}(연), ${de("der Reim")}, ${de("die Stimmung")}(분위기), ${de("der Vergleich")}(직유).</li>
        <li>오래된 글에서는 옛 철자가 흔합니다. ${de('daß')}는 오늘날의 ${de('dass')}입니다.</li>
      </ul>
    `,
    cam: { target: [ST.poem - 1, 2.6, 0], az: -10, el: 16, dist: 42 }, lit: 'panther', look: {}, scene: 'poem',
    fig: "창살, 원, 이미지",
  },
  {
    kicker: '3.6 · promotional material', title: "포스터", sub: "표제, 세부 사항, 행동 촉구",
    body: `
      <p class="lede">홍보 자료는 사람이 무언가를 하게 만들려고 짜입니다. 구조는 거의 항상 같습니다. 눈길을 끄는 표제, 알려 주는 세부 사항, 행동을 부르는 말.</p>
      <p>Atlas가 직접 쓴 포스터(시장은 가상):</p>
      ${passage(M.POSTER.lines)}
      <p>표제(파랑)는 행사를 말하고, 2~5번째 줄은 독자에게 필요한 사실(무엇을, 언제, 얼마, 아이들에게는 무엇)이며, ${M.POSTER.call + 1}번째 줄(빨강)은 행동을 부르는 말입니다. ${de(M.POSTER.lines[M.POSTER.call])} 격식 있는 ${de("Sie")}에 주목하세요. 모르는 성인에게 말을 거는 독일어 포스터는 친근할 때에도 대개 이 거리를 유지합니다.</p>
      <p>포스터에 대한 문제는 독자층(${de("An wen richtet sich das Plakat?")}: 지역의 공예가와 가족), 목적, 세부 사항, 추론을 묻습니다. ${de("Anmeldung nötig")}(등록 필요)는 어린이 공방의 자리가 한정되어 있음을 시사합니다. 알아 둘 약어 둘: ${de("e. V.")}(${de("eingetragener Verein")}, 등록 단체)와 24시간제 시각과 함께 쓰는 ${de("Uhr")}.</p>
    `,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "포스터가 하라고 하는 것",
  },
  {
    kicker: '3.7 · relative clauses', title: "der, die, das로 생각 잇기", sub: "관계대명사, 그리고 끝에 오는 동사",
    body: `
      <p class="lede">Use a variety of cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${de(M.REL.a)} ${de(M.REL.b)} In the figure the repeated ${de("der Maler")} gives way to the relative pronoun ${de('der')} (red), and the verb ${de('hat')} (red) slides to the end of its clause:</p>
      <p>${de(M.REL.joined)} (The painting is Albrecht Dürer’s self-portrait of 1500, now in the Alte Pinakothek in Munich.)</p>
      <p>Two rules make German relative clauses:</p>
      <ul>
        <li><b>The verb goes to the end.</b> A relative clause is a subordinate clause, so its conjugated verb stands last, after any participle or infinitive: ${de("…, der das Bild gemalt hat")}. A comma always opens it, and closes it if the sentence goes on.</li>
        <li><b>Gender and number from the noun; case from the clause.</b> The pronoun agrees with the noun it refers to (${de("der Maler")}: masculine singular) but takes the case of its job inside its own clause.</li>
      </ul>
      <table class="data"><tr><th></th><th>masc.</th><th>fem.</th><th>neut.</th><th>plural</th></tr>${M.RELATIVES.map(r => `<tr>${r.map((c, i) => i ? `<td lang="de">${c}</td>` : `<td>${c}</td>`).join('')}</tr>`).join('')}</table>
      <table class="data">${M.REL_EG.map(([a, b]) => `<tr><td lang="de">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric’s organization row counts relative pronouns among the cohesive devices that make a response easy to follow; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.6], az: 0, el: 46, dist: 48 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "동사가 끝으로 미끄러진다",
  },
  {
    kicker: '3.8 · comparisons', title: "비교하기", sub: "höher als, so hoch wie, am höchsten",
    body: `
      <p class="lede">비교는 예술을 묘사하는 문법입니다. 이 건물, 저 양식, 그때와 지금.</p>
      <p>그림에서 대성당(파랑)은 박물관 옆에서 높이가 바뀌고, 빨간 선은 박물관의 높이를 표시합니다.</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="de">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>비교급은 ${de('-er')}를 더하고 ${de('als')}를 취합니다. ${de("schöner als")}, ${de("moderner als")}. 많은 짧은 형용사는 움라우트도 더합니다. ${de("alt, älter")}; ${de("groß, größer")}.</li>
        <li>동등: ${de("so … wie")}; ${de("nicht so … wie")}는 덜하다고 말하는 공손한 방법입니다.</li>
        <li>최상급: 동사 뒤에서는 ${de("am … -sten")}(${de("Dieses Bild gefällt mir am besten")}), 명사 앞에서는 ${de("der, die, das … -ste")}(${de("das höchste Gebäude")}).</li>
        <li>불규칙 형태: ${M.IRREG.map(([a, b, c]) => `${de(a)} → ${de(b)}, ${de(c)}`).join('; ')}.</li>
      </ul>
      <p>기억해 둘 실제 사례: ${de("Das Ulmer Münster ist höher als der Kölner Dom.")} 울름의 탑은 ${M.TOWERS.ulm} m로 1890년부터 2025년에 바르셀로나의 사그라다 파밀리아에 추월당할 때까지 세계에서 가장 높은 교회 탑이었고, 쾰른의 첨탑은 ${M.TOWERS.koeln} m입니다.</p>
    `,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "더 낮다, 같은 높이다, 더 높다",
  },
  {
    kicker: '3.9 · register', title: "레지스터", sub: "친구에게, 또는 심사위원단에게",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a panel.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${de(r.form)})</td><td lang="de">${r.de}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.de, `들어 보기: ${r.who}`)).join(' ')}
      <p>The verbs, the pronouns and the possessives all move together: ${de("du kommst, dir, dein")} against ${de("Sie kommen, Ihnen, Ihr")}. Formal ${de("Sie")} and its forms are always capitalized, which is how you tell it from ${de('sie')} (she, they) in writing. To a group of friends, it is ${de('ihr')}: ${de("Kommt ihr zu meiner Präsentation?")}</p>
      <p>Your Project Presentation is a formal talk: open with ${de("Guten Tag")} or ${de("Heute möchte ich Ihnen … vorstellen")}, not ${de("Hallo Leute!")}. Avoid fillers (${de("ähm, halt, sozusagen")}); the delivery row of the rubric lists filler words among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "간격이 어투입니다",
  },
  {
    kicker: '3.10 · research strategies', title: "프로젝트 조사하기", sub: "출처에서 요인으로",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project topic is published in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic: ${de(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="de">${s}</td><td lang="de">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘the German-speaking world’, but brass bands in an Upper Austrian village, or Carnival (${de("die Fasnacht")}) in Basel.</li>
        <li><b>Pick three factors</b> the prompt can be explained by, and look for one specific example of each.</li>
        <li><b>Keep sources in German and note them</b> (${de("Laut einem Artikel aus …")}, ${de("In einem Interview erklärt …")}): you are asked to reference sources appropriately, and the presentation rubric wants examples drawn from research, not general knowledge.</li>
        <li><b>For each example, ask why</b>: the perspective behind the product or practice.</li>
      </ul>
      <p>Your Personalized Project Reference, an outline you submit through the AP Digital Portfolio by April 30, is the only thing you may look at while you present.</p>`,
    cam: { target: [ST.research + 1, 1.6, 0], az: 0, el: 22, dist: 54 }, lit: 'sources', look: {}, scene: 'research',
    fig: "요인에 묶인 각 출처",
  },
  {
    kicker: '3.11 · the Project Presentation', title: "프로젝트 발표", sub: `준비 ${M.PRES.prep}분, 말하기 ${M.PRES.talk}분`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="de">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions (${de("Erstens … Außerdem … Zum Schluss …")}); <b>language control</b>, varied structures (relative clauses, comparisons, the verb in the right place) and culturally relevant expressions (${de("das Kulturerbe")}, ${de("die Tradition pflegen")}, ${de("Gänsehaut bekommen")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Guten Tag. Heute möchte ich Ihnen vorstellen, wie die Volksmusik die Identität einer Gemeinschaft in den Schweizer Alpen ausdrückt. Ich spreche über drei Faktoren: die Instrumente, die Lieder und die Feste.", "들어 보기: 도입부")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "말하는 순서대로 다섯 부분",
  },
  {
    kicker: '3.12 · rate and intonation', title: "속도와 억양", sub: "평서문이 의문문이 되는 방식",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points, and fluency 2 of the Q&amp;A’s.</p>
      <p>A German yes/no question usually puts the verb first (${de("Kommst du zum Konzert?")}) and rises at the end. In speech the same rise can turn a statement into a question with no change of word order. In the figure the syllables rise and fall with the voice: ${de(M.TONE.forms[0])} falls at the end; ${de(M.TONE.forms[1])} rises on the last syllable (red), checking or surprised.</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "들어 보기: 의문문" : "들어 보기: 평서문")).join(' ')}
      <ul>
        <li>Questions with a question word (${de("Wo …? Warum …?")}) usually fall, like statements.</li>
        <li>In a list, the voice rises on each item and falls on the last: ${de("die Instrumente, die Lieder und die Feste")}.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
        <li><b>Long words</b>: German compounds (${de("Kunsthandwerkermarkt")}) are said as one word with one main stress, on the first part. Practice your opening and transitions aloud until they flow.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 34 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "음절마다의 음높이",
  },
  {
    kicker: '3.13 · word stress', title: "단어 강세", sub: "어간, 외래어, 접두사",
    body: `
      <p class="lede">Clear pronunciation (the delivery row) depends on putting the stress where a German ear expects it. German writes no accent marks, so the rules have to be learned.</p>
      <p>The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="de">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "듣기")}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Native words</b> stress the stem, usually the first syllable: ${de("Bilder, malen, Maler, Farbe")}.</li>
        <li><b>Unstressed prefixes</b> never take the stress: ${de("be-, ge-, er-, ver-, zer-, ent-, emp-")}: ${de("beschreiben, gemalt, verstehen")}.</li>
        <li><b>Separable prefixes</b> always do: ${de("ausstellen, anfangen, vorstellen")}. So ${de("die Ausstellung")} (exhibition) is stressed on ${de('Aus-')}.</li>
        <li><b>Loanwords</b> often keep their stress late: ${de("Museum, Theater, Konzert, Musik, Skulptur")}; and endings like ${de("-ei, -ie, -tion, -ur")} are stressed: ${de("Malerei, Galerie, Tradition, Kultur")}.</li>
      </ul>
      <p>Two sounds that change meaning: the umlauts (${de('schon')} already, ${de('schön')} beautiful) and the length of a vowel (${de("Stadt")} city, short; ${de("Staat")} state, long).</p>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 32 }, lit: 'w1', look: {}, scene: 'stress',
    fig: "단어마다 강세 음절",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "종이 부조로 된 중부 유럽. 독일어도 공용어인 리히텐슈타인과 룩셈부르크는 이 지도의 타일로 나타내기에는 너무 작습니다.", facts: () => [["표시한 장소", `${M.SITES.length}`]] },
  dach: { text: "독일, 오스트리아, 스위스: 독일어는 세 나라 모두에서 공용어입니다(스위스에서는 프랑스어, 이탈리아어, 로만슈어와 함께).", facts: () => [['countries', "Deutschland, Österreich, die Schweiz"]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}(${p.de}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one activity could be named, so the bars add to more than 100%.`, facts: () => S.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "오페라: 가장 낮은 막대로, 보도는 하필 빈에서 그렇다는 점을 눈에 띄게 봅니다.", facts: () => [[S[M.CHART_KEY][0], `${S[M.CHART_KEY][1]}%`]] },
  radio: { text: "음성 자료: 기자와 젊은 청취자, Atlas가 직접 씀, 오스트리아 독일어로 녹음.", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "추세가 꺾이는 해: 가장 낮은 지점, 그 뒤로는 해마다 오릅니다.", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["다시 위로 " + T.years[0], String(T.years[up])]] },
  article: { text: "Atlas를 위해 쓴 기사를 문장별로: 각 문장이 하는 일.", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "릴케, Der Panther: 4행 3연, abab 압운, 시선에서 걸음으로, 그리고 심장으로 움직입니다.", facts: s => { const k = M.turn(s, 'poem', 3).k; return [[`stanza ${k + 1}`, M.POEM.roles[k][0]]]; } },
  cage: { text: "그를 지나가는 것처럼 보이는 창살: “als ob es tausend Stäbe gäbe”.", facts: () => [['poem', "Neue Gedichte, 1907"]] },
  panther: { text: "거대한 의지가 마비된 채 서 있는 중심을 도는 표범. 이따금 이미지 하나가 들어오고, 그의 심장에서 죽습니다.", facts: s => [['now', M.POEM.roles[M.turn(s, 'poem', 3).k][1]]] },
  poster: { text: "Atlas를 위해 쓴 포스터: 표제, 세부 사항, 행동 촉구.", facts: () => [["행동 촉구", M.POSTER.lines[M.POSTER.call]]] },
  first: { text: "첫 문장: 화가를 말하며, 관계대명사가 되돌아 가리킬 명사입니다.", facts: () => [['', M.REL.a]] },
  joined: { text: "관계절이 있는 한 문장: der는 der Maler를 되돌아 가리키고, 활용된 동사는 끝으로 갑니다.", facts: s => [['now', M.relU(M.U(s, 'rel')).go > 0.5 ? M.REL.joined : M.REL.b]] },
  towers: { text: "가상의 박물관(왼쪽)과 대성당(오른쪽).", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "박물관의 높이를 옮겨 놓은 것: 대성당 꼭대기보다 아래면 niedriger als, 같으면 so hoch wie, 위면 höher als.", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "거리로서의 어투: 친구에게는 du, 심사위원단에게는 Sie.", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.de]]; } },
  sources: { text: `연습 주제를 위한 조사: ${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `다섯 부분으로 된 발표: ${M.PRES.talk}분, 적어도 ${M.PRES.factors}개의 요인.`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "같은 단어로 이루어진 평서문과 의문문: 마지막 음절의 음높이만 다릅니다.", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
};
