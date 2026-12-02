// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "듣기") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="de">${k}</td><td>${v}%</td></tr>`).join('');
const V2 = o => o.map(i => M.V2.words[i]).join(' ');

export const PAGES = [
  {
    kicker: "1장", title: "가족과 공동체", sub: "독일어권 세계와 이 과목의 구성",
    body: `
      <p class="lede">AP 독일어는 의사소통을 배우는 과목입니다. 읽고 들은 독일어를 이해하고, 실제 장소에서 살아가는 실제 사람들의 삶에 대해 자신의 뜻을 전하는 것이 목표입니다.</p>
      <p>독일어는 ${M.COUNTRIES}개 나라에서 공용어입니다. ${M.REGIONS.map(r => de(r.de)).join(', ')}, ${M.PINS.slice(0, 3).map(p => de(p.de)).join(', ')}(벨기에 동부의 독일어권 지역)가 그렇고, 이탈리아의 한 주인 ${de("Südtirol")}에서도 쓰입니다. 그림은 이 지역들을 하나씩 밝혀 줍니다. 가장 작은 곳은 핀으로 표시됩니다. 이 과목은 이곳들을 목록이 아니라 공동체로 알기를 요구합니다. 사람들이 무엇을 만들고, 무엇을 하며, 왜 그렇게 하는지를 알아야 합니다.</p>
      <p>College Board는 이 과목을 세 가지 <b>의사소통 방식</b>으로 구성합니다.</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>여섯 개 단원은 문법 장이 아니라 주제입니다. ${M.UNITS.join(', ')}. 문법은 과제에 필요한 곳에서 가르칩니다. 이 책의 각 장은 주제 하나, 그 학습 목표, 과제 유형별 읽기 자료와 오디오, 그리고 그 과제에 필요한 문법을 다룹니다.</p>
      <p>1단원의 질문은 다음과 같습니다. ${de("Wie erleben Familien und Gemeinschaften die heutige Welt?")}(가족과 공동체는 오늘날의 세계를 어떻게 경험하는가?)</p>
    `,
    cam: { target: [ST.map - 7, 0, -2.4], az: 0, el: 62, dist: 54 }, lit: 'r0', look: {}, scene: 'map',
    fig: "독일어가 쓰이는 곳",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "산물, 관행, 관점", sub: "사람들이 만드는 것, 하는 일, 그리고 그 까닭",
    body: `
      <p class="lede">시험의 문화 관련 문제는 모두 CED가 정확히 정의한 세 단어로 귀결됩니다.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>(${de(p.de)}): ${p.def}.</li>`).join('')}</ul>
      <p>그림은 예시 하나를 만들어 갑니다. <b>산물</b>은 일요일 케이크(파랑)로, 아주 흔히 집에서 굽습니다. <b>관행</b>은 ${de("Kaffee und Kuchen")}입니다. 일요일 오후 세 시쯤이면 가족, 그리고 흔히 조부모까지 식탁에 모여 커피와 케이크를 즐깁니다. 이 둘의 밑바탕에는 <b>관점</b>(빨강)이 있습니다. ${M.PPP[2].eg}.</p>
      <p>이 관점은 법에도 새겨져 있습니다. 독일 기본법 제140조는 일요일을 휴식일로 보호하는 바이마르 헌법의 규정을 이어받고 있어, 대부분의 상점이 문을 닫습니다. 오스트리아도 일요일에는 상점이 문을 닫습니다. 이를 가리키는 말이 ${de("die Sonntagsruhe")}, 즉 일요일의 고요함입니다.</p>
      <p>관점은 나머지 둘이 딛고 서는 바닥으로 그려져 있습니다. 채점 기준에서 관점이 그런 역할을 하기 때문입니다. 문화 이해에서 최고 점수를 받으려면 산물이나 관행이 관점과 어떻게 연결되는지 설명하는 예가 필요합니다. 케이크를 묘사하기만 하면 얻는 점수가 적고, 일요일이 가족의 것이기 때문에 오후가 길다고 설명해야 점수를 받습니다.</p>
    `,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "관점 위에 선 관행",
  },
  {
    kicker: '1.2 · the main idea', title: "중심 생각을 찾아 읽기", sub: "기사: 무엇에 관한 글이며, 왜 쓰였을까?",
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
    fig: "기사가 말하려는 문장",
  },
  {
    kicker: '1.3 · supporting details', title: "뒷받침하는 세부 사항", sub: "문제가 묻는 사실 찾기",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${de("Laut dem Artikel …")} or ${de("Dem Artikel nach …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${de("Wer hilft den älteren Menschen mit dem Handy?")} The article says ${de("스마트폰")} and ${de("Senioren")}; the question says ${de("Handy")} and ${de("älteren Menschen")}. The answer is the teenagers (${de("Jugendliche")}).</li>
        <li>${de("Wie viel kostet das Mittagessen?")} ${de("Vier Euro")}, and volunteers cook it.</li>
        <li>${de("Woher kommt das Geld für das Haus?")} From the city and from donations (${de("Spenden")}).</li>
      </ul>
      <p>Expect the paraphrase. The exam rewards recognizing the same fact in different words, so a choice that repeats the article’s exact words is often a trap aimed at a different detail.</p>
      <p>Words worth knowing from this article: ${de("der Stadtteil")} (district), ${de("die Kita")} (daycare, short for ${de("Kindertagesstätte")}), ${de("der Rentner, die Rentnerin")} (retiree), ${de('ehrenamtlich')} or ${de('freiwillig')} (volunteer), ${de("die Spende")} (donation).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "그것을 보여 주는 세부 내용",
  },
  {
    kicker: '1.4 · promotional material', title: "홍보 자료", sub: "전단: 누구를 위한 것이며 무엇을 원하는가",
    body: `
      <p class="lede">홍보물은 읽기 과제 네 유형 중 하나로, 무언가를 팔거나 초대하는 광고, 전단, 안내 책자, 웹 페이지를 말합니다.</p>
      <p>이 전단은 Atlas를 위해 쓴 것입니다. 오스트리아 그라츠의 렌트 구역에 있는 수리 카페는 가상입니다(수리 카페 자체는 독일어권 나라 곳곳에 흔합니다).</p>
      ${passage(M.FLYER.lines)}
      <p>글의 목적(빨강)은 ${M.FLYER.purpose + 1}번째 줄에 있습니다. ${de(M.FLYER.lines[M.FLYER.purpose])} 고장 난 물건을 가져와 함께 고치자고 초대하는 글입니다. 명령형 ${de("가져오세요 … 함께")}은 독자에게 ${de('du')}로 말을 거는데, 일반 대중을 겨냥한 요즘 광고 대부분이 그렇게 합니다.</p>
      <p>홍보 글은 짧은 줄마다 세부 정보를 빽빽하게 담고, 문제는 그것을 노립니다. 언제(${de("jeden ersten Samstag im Monat")}), 얼마(${de("Eintritt frei")}), 누가 도와주는지(${de('ehrenamtliche')} 전기 기술자, 재봉사, 목수), 그리고 제한(${M.FLYER.items} 1인당 물품 수)입니다. 표제 ${de("Wegwerfen? Nicht mit uns!")}(버린다고요? 우리 가게에선 안 됩니다!)는 이 관행의 바탕에 있는 관점, 곧 물건은 간직할 가치가 있다는 생각을 드러냅니다.</p>
    `,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "전단이 원하는 것",
  },
  {
    kicker: '1.5 · audio and chart', title: "음성과 도표", sub: "조사가 곁들여진 라디오 보도",
    body: `
      <p class="lede">오디오와 도표는 듣기 과제 유형으로, 도표를 읽은 다음 같은 주제의 오디오 자료를 듣고, 각각에 대한 문제와 둘을 함께 묻는 문제에 답합니다.</p>
      <p>도표입니다(빈의 ${M.SURVEY.n}가구를 대상으로 한 가상의 설문 조사).</p>
      <table class="data"><tr><th lang="de">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>이제 기자와 주민이 나누는 보도입니다(Atlas를 위해 쓴 글이며, 오스트리아 사람들의 목소리입니다).</p>
      ${say(M.REPORT, "보도 듣기", 'report', M.REPORT_LANG)}
      <p>오디오가 도표를 어떻게 다루는지 살펴보세요. ${M.SURVEY.rows[0][1]}%를 말로 바꾸고(${de("fast zwei von drei")}, 거의 세 집 중 두 집), 가장 낮은 막대(빨강)를 짚어 냅니다. ${de("weniger als jede fünfte")} 가구가 동호회에서 활동합니다(${M.SURVEY.rows[M.CHART_KEY][1]}%). 그런 다음 주민이 도표로는 알 수 없는 이유를 말합니다. ${de("Unter der Woche sind wir alle so eingespannt")}(주중에는 우리 모두 너무 바빠요).</p>
      <p>목소리에서 오스트리아를 들어 보세요. 인사말 ${de("Grüß Gott")}와, “자리 잡은, 확실한”이라는 오스트리아식 뜻으로 쓰인 ${de('fix')}이 있습니다. 자료를 함께 묻는 문제(${de("Laut der Tabelle und dem Bericht …")})는 바로 이것을 평가합니다. 숫자는 도표에서, 설명은 목소리에서 찾는 것입니다.</p>
    `,
    cam: { target: [ST.chart - 1.6, 2, 0], az: -10, el: 18, dist: 42 }, lit: 'key', look: {}, scene: 'chart',
    fig: "보도가 말하는 막대",
  },
  {
    kicker: '1.6 · gender', title: "Der, die, das", sub: "세 가지 성, 하나의 복수형, 그리고 명사 뒤에 따라오는 말",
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
    fig: "명사가 바뀌면 그 주변 단어가 따라 바뀜",
  },
  {
    kicker: '1.7 · the four cases', title: "네 가지 격", sub: "관사가 누가 누구에게 무엇을 하는지 알려 줍니다",
    body: `
      <p class="lede">독일어는 문장 안에서 각 명사구가 맡은 역할을 관사에 표시합니다. 이런 격이 네 가지 있습니다.</p>
      <p>그림의 문장에는 네 가지 격이 모두 들어 있습니다. ${de(M.SENTENCE.words.join(' ') + '.')}(${M.SENTENCE.en}) 명사는 모두 남성인데도 역할에 따라 관사가 바뀌고, 뒤의 판은 그 형태를 밝혀 줍니다.</p>
      <table class="data"><tr><th>격</th><th>질문</th><th>여기서</th><th>역할</th></tr>${M.ROLES.map(r => `<tr><td>${M.CASE_EN[r.c]}</td><td lang="de">${r.q}</td><td lang="de">${M.SENTENCE.words[r.art]} ${M.SENTENCE.words[r.noun]}</td><td>${r.role}</td></tr>`).join('')}</table>
      <table class="data"><tr><th></th>${M.GENDERS.map(g => `<th lang="de">${g}</th>`).join('')}</tr>${M.ART.map((row, r) => `<tr><td lang="de">${M.CASES[r]}</td>${row.map(a => `<td lang="de">${a}</td>`).join('')}</tr>`).join('')}</table>
      <ul>
        <li>4격(목적격)에서는 남성만 바뀝니다. ${de("der → den")}. ${de("Die")}와 ${de('das')}는 그대로입니다.</li>
        <li>전치사마다 정해진 격을 취합니다. ${de("mit, bei, nach, von, zu, aus, seit")}는 3격(여격)을 취하고(${de("mit dem Opa")}), ${de("für, ohne, gegen, durch, um")}는 4격을 취합니다(${de("für den Opa")}).</li>
        <li>2격(소유격)은 주로 글에서 쓰이고, 말에서는 ${de('von')} + 3격이 흔히 대신합니다(${de("der Ball von dem Nachbarn")}, ${de("vom Nachbarn")}).</li>
      </ul>
    `,
    cam: { target: [ST.cases, 0.4, 0.8], az: 0, el: 50, dist: 44 }, lit: 'artboard', look: {}, scene: 'cases',
    fig: "관사마다 그 격이 밝혀집니다",
  },
  {
    kicker: '1.8 · word order', title: "동사는 두 번째에 옵니다", sub: "무엇이든 맨 앞에 올 수 있지만, 동사는 움직이지 않습니다",
    body: `
      <p class="lede">독일어 평서문에서는 정동사가 두 번째 요소입니다. 무엇을 맨 앞에 둘지는 자유이고, 동사는 제자리에 있으며, 다른 요소가 앞자리를 차지하면 주어가 동사 뒤로 옮겨 갑니다.</p>
      <p>그림은 한 문장의 구들을 2번 자리에 있는 동사(빨강) 둘레로 밀어 옮겨 보여 줍니다.</p>
      <table class="data">${M.V2.orders.map((o, i) => `<tr><td lang="de">${V2(o)}.</td><td>맨 앞: ${M.V2.first[i]}</td></tr>`).join('')}</table>
      <p>세 문장은 모두 ${M.V2.en}라는 뜻입니다. 세 번째 문장이 가능한 것은 격이 역할을 표시해 주기 때문입니다. ${de("den Enkel")}는 4격이므로 어디에 있든 방문받는 쪽입니다. 이것을 맨 앞에 두면 무게가 실립니다(그가 방문하는 사람은 다른 누구도 아닌 손자입니다).</p>
      <ul>
        <li>첫 자리에 오는 요소는 길어도 됩니다. ${de("Jeden Sonntag nach dem Mittagessen besucht …")}. 그래도 하나로 셉니다.</li>
        <li>${de("Und, aber, oder, denn, sondern")}는 셈에 들어가지 않습니다. ${de("…, aber am Sonntag besucht der Opa …")}.</li>
        <li>예/아니요 질문은 동사를 맨 앞에 둡니다. ${de("Besucht der Opa den Enkel?")} 의문사는 1번 자리를 차지합니다. ${de("Wann besucht der Opa den Enkel?")}</li>
      </ul>
      <p>시간 표현으로 시작하고 도치하는 것은 말하기 과제에서 다양한 구조를 보여 주는 빠른 방법입니다.</p>
      ${one("Am Sonntag besucht der Opa den Enkel.", "듣기: 시간 표현이 맨 앞에")}
    `,
    cam: { target: [ST.v2, 0.6, 0.6], az: 0, el: 40, dist: 38 }, lit: 'v2', look: {}, scene: 'v2',
    fig: "동사는 두 번째 자리를 지킵니다",
  },
  {
    kicker: '1.9 · family vocabulary', title: "가족 이름 붙이기", sub: "친척, 그리고 사람들이 이루는 가족",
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
    fig: "“ich”에서 각 친척에게로",
  },
  {
    kicker: '1.10 · opinions and preferences', title: "좋아하는 것과 생각 말하기", sub: "gefallen, mögen, 그리고 이유를 덧붙인 의견",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. One of the commonest verbs for it works backward from English.</p>
      <p>${de("Mir gefällt das Fest")} means <i>I like the festival</i>, but word for word it says <i>the festival pleases me</i>. The festival is the subject, so the verb agrees with it; the person who likes it is in the dative (${de("mir, dir, ihm, ihr, uns, euch, ihnen, Ihnen")}). In the figure the thing liked (blue) becomes plural and the verb (red) follows: ${M.GEFALLEN.map(g => `${de(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>${de("Mögen")} works like English: ${de("Ich mag Feste")}. ${de("Gern")} with a verb says you like doing it: ${de("Ich tanze gern")}; ${de("am liebsten")} is best of all.</li>
        <li>${de("Ich finde, dass …")} and ${de("Ich glaube, dass …")} send the verb to the end: ${de("Ich finde, dass Familienfeste wichtig sind.")}</li>
        <li>${de("Meiner Meinung nach")} fills the first slot, so the verb comes next: ${de("Meiner Meinung nach sind Familienfeste wichtig.")}</li>
      </ul>
      <p>Openers, from tastes to positions: ${M.OPINION.map(de).join(', ')}. On the speaking tasks, an opinion with a reason (${de("weil …")}) and an example is worth far more than the opinion alone.</p>
      ${one("Meinen Großeltern gefallen die alten Dorffeste, aber mir gefallen die Stadtfeste besser.", "듣기: 대조가 있는 의견")}`,
    cam: { target: [ST.gefallen, 0.6, 0.4], az: 0, el: 42, dist: 30 }, lit: 'gsentence', look: {}, scene: 'gefallen',
    fig: "동사는 좋아하는 대상을 따릅니다",
  },
  {
    kicker: '1.11 · circumlocution', title: "낱말이 없을 때", sub: "우회 표현과 바꿔 말하기",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure a speaker doesn’t know a German word for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${de(`${M.GAP.before} ${M.GAP.fill.join(' ')}`)} (On Saturday we are having a party where everyone brings something.)</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="de">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>German gives you a second tool: build the word. Compounds are made of parts you know, so ${de("das Familienfest")} (family party) or ${de("das Nachbarschaftsfest")} (neighborhood party) is often understood even if no dictionary lists it.</p>
      <p>The rubric rewards this. Its language-control rows credit responses that keep communication going when they hit a gap; switching to an English word drops you out of the language.</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 60 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "낱말이 있던 자리의 설명",
  },
  {
    kicker: '1.12 · pronunciation', title: "발음과 강세", sub: "움라우트, ch, 그리고 강세 음절",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. A few sounds and one stress rule do most of the work.</p>
      <ul>
        <li><b>Umlauts</b> change meaning, often singular to plural: ${M.UMLAUT.map(([a, b]) => `${de(a)} / ${de(b)}`).join(', ')}. For ${de('ü')}, say “ee” with rounded lips; for ${de('ö')}, “eh” with rounded lips.</li>
        <li><b>ch</b> is soft after ${de("e, i, ä, ö, ü")} and consonants (${de("ich, Milch")}) and throaty after ${de("a, o, u")} (${de("ach, Buch")}).</li>
        <li><b>ei</b> sounds like English “eye” and <b>ie</b> like “ee”: ${de("Wein")}, ${de("Wien")}. <b>w</b> is English v; <b>v</b> is usually f (${de("der Vater")}); <b>z</b> is ts.</li>
      </ul>
      <p>Stress: native German words stress their first syllable, unless it is an unstressed prefix (${de("be-, ge-, er-, ver-, zer-, ent-, emp-")}). Words from Latin and French often stress late. The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="de">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "듣기")}</td></tr>`).join('')}</table>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 32 }, lit: 'w3', look: {}, scene: 'stress',
    fig: "단어마다 강세 음절",
  },
  {
    kicker: '1.13 · the Project Q&A', title: "프로젝트 질의응답", sub: "질문 넷, 각각 두 번 듣고, 각각 40초",
    body: `
      <p class="lede">The exam’s interpersonal task: after your Project Presentation, a recorded interlocutor asks you four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>Here is a practice set, on a presentation about family celebrations:</p>
      ${say(M.QA.intro, "듣기: 도입", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `질문 ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer the question asked in your first sentence, then support it: a reason (${de("weil …")}) and an example from your research.</li>
        <li>Plan for the comparison. Question 3 asks for one outright: ${de("In meiner Gemeinde dagegen …")} (In my community, on the other hand).</li>
        <li>The interlocutor says ${de('du')}; answer in kind. Fill the 40 seconds: a strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${de("… Entschuldigung, ich meine …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "간격을 가로지르는 질문",
  },
  {
    kicker: "시험 · 객관식", title: "객관식은 어떻게 짜였나", sub: "다섯 문제씩 11개 세트",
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
    fig: "자료 하나, 문제 다섯",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "종이 부조로 만든 중부 유럽. 독일어는 북해와 발트해에서 알프스까지, 대륙의 한가운데에서 쓰입니다.", facts: () => [["공용어인 곳", `${M.COUNTRIES}개 나라와 남티롤(이탈리아)`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.de}).`, facts: () => [["독일령", r.note]] }])),
  ...Object.fromEntries(M.PINS.map((p, i) => [`p${i}`, { text: `${p.name} (${p.de}).`, facts: () => [["독일령", p.note]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}(${p.de}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  article: { text: "Atlas를 위해 쓴 기사. 중심 생각은 1번 문장이 아니라 2번 문장이며, 나머지는 그것을 보여 주는 세부 내용입니다.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "중심 생각과 그 세부 사항" : p.main > 0.5 && p.back < 0.5 ? "중심 생각" : "아직 없음"]]; } },
  flyer: { text: "Atlas를 위해 쓴 전단: 홍보 자료. 목적을 밝힌 줄은 초대하고, 작은 줄들은 문제가 묻는 세부 내용을 담고 있습니다.", facts: () => [['limit', `1인당 ${M.FLYER.items}개`], ['entry', "Eintritt frei (무료)"]] },
  chart: { text: `${M.SURVEY.n}가구를 대상으로 한 설문 조사(가상): 주말에 무엇을 하는가. 복수 응답이 허용되어 막대의 합이 100%를 넘습니다.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "보도가 짚어 내는 항목: 동호회에서 활동하는 가구는 다섯 집 중 한 집이 채 안 됩니다.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "오디오 자료: Atlas를 위해 쓴 기자와 주민의 대화로, 오스트리아 독일어로 읽습니다.", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "타일로 만든 문장. 명사(파랑)가 성과 수를 정하고, 관사와 형용사가 그에 따르며, 동사는 수에 따릅니다. 돌기는 성(빨강은 여성, 파랑은 중성), 그다음 수(빨강은 복수)를 나타냅니다.", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')], ['gender', M.GENDER[M.FORMS[t.k].g]]]; } },
  casesent: { text: "네 가지 격이 모두 들어 있는 한 문장. 여기 명사는 모두 남성이므로 관사만이 각 명사의 역할을 보여 줍니다.", facts: s => { const r = M.ROLES[M.turn(s, 'cases', M.ROLES.length).k]; return [[M.CASE_EN[r.c], `${M.SENTENCE.words[r.art]} ${M.SENTENCE.words[r.noun]}`], ['job', r.role]]; } },
  artboard: { text: "모든 격과 성의 정관사. 표로 익히세요. 남성 열이 가장 많이 바뀝니다.", facts: s => { const r = M.ROLES[M.turn(s, 'cases', M.ROLES.length).k]; return [['lit', `${M.CASES[r.c]}, ${M.GENDERS[r.g]}: ${M.ART[r.c][r.g]}`]]; } },
  v2: { text: "동사 두 번째: 한 요소가 앞에 오고, 그다음 정동사, 그다음 나머지입니다. 다른 요소가 먼저 오면 주어가 동사 뒤로 갑니다.", facts: s => { const k = M.turn(s, 'v2', M.V2.orders.length).k; return [['now', V2(M.V2.orders[k])], ['first', M.V2.first[k]]]; } },
  family: { text: "3대 가족: 뒤쪽에 조부모, 그다음 그 자녀, 그다음 손주.", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "“ich”에서 한 친척까지의 관계를 말하는 사람이 부르는 대로 나타냈습니다.", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.de, t.en]]; } },
  gsentence: { text: "gefallen을 쓴 의견. 좋아하는 대상이 주어이므로 동사가 그에 일치하고(gefällt, gefallen), 좋아하는 사람은 3격입니다(mir).", facts: s => { const p = M.gefallenU(M.U(s, 'gefallen')); return [['now', M.GEFALLEN[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "돌려 말하기: 낱말이 있을 자리에 설명을 둔 채 문장이 이어진다.", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `화자에게 없는 단어(“${M.GAP.missing}”). 영어로 바꾸면 점수를 잃고, 설명하면 점수를 지킵니다.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: "대화 상대(녹음)와 나. 각 질문은 두 번 들리고, 40초 동안 답한다.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "미리 본 적 없는 네 질문. 적어도 하나는 문화 비교를 요구한다.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "한 세트의 자료: 읽기 파트에서는 텍스트(기사, 차트, 문학 텍스트, 광고), 듣기 파트에서는 녹음.", facts: () => [["시험의 묶음", `${M.EXAM.sets}`]] },
  five: { text: "세트마다 문제 다섯 개, 모두 독일어이며 자료의 순서를 따릅니다.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
