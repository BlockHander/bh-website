// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Hugo's poem, quoted verbatim (source in model.js), all set inside lang="fr" so translation leaves it
// alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "듣기") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (stanzas, who) => `<blockquote lang="fr">${stanzas.map(s => s.join('<br>')).join('<br><br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed(), R = M.SURVEY.rows;

export const PAGES = [
  {
    kicker: "3장", title: "예술과 창의성", sub: "공동체가 만드는 것과 그것이 말하는 것",
    body: `
      <p class="lede">3단원은 예술이 일상생활을 어떻게 빚는지, 한 문화의 관점을 어떻게 반영하고 도전하는지, 공동체가 예술을 어떻게 평가하는지, 예술이 역사를 어떻게 기록하는지를 묻습니다.</p>
      <p>그림은 프랑스어권 세계의 예술과 축제 다섯 장소를 표시합니다.</p>
      <ul>${M.SITES.map(s => `<li>${fr(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>이 단원의 맥락은 건축, 예술 유산, 아름다움과 미학, 패션과 디자인, 문학, 시각 예술과 공연 예술입니다. 핵심 질문 두 가지를 교과 과정(CED)의 프랑스어로 보면 ${fr("Comment l’art et la créativité peuvent-ils influencer la vie quotidienne ?")}와 ${fr("Comment l’art peut-il à la fois défier et refléter les perspectives culturelles ?")}</p>
      <p>이 단원은 두 번 중요합니다. 읽기 기술(자료, 추세, 글이 짜인 방식)은 객관식 부분 전체에 걸쳐 쓰입니다. 그리고 이곳은 교과 과정의 프로젝트, 곧 조사, 개요, 시험 날 하는 프로젝트 발표를 만드는 곳입니다.</p>`,
    cam: { target: [ST.map + 1.4, 0, -3.4], az: 0, el: 64, dist: 72 }, lit: 'louvre', look: {}, scene: 'map',
    fig: "예술과 축제의 다섯 장소",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "문화 산물로서의 악기", sub: "코라, 그리오, 그리고 이들이 중요한 이유",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has.</p>
      <p>The figure builds one example from West Africa, where French is an official or working language in Mali, Senegal and Guinea:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${fr(p.fr)}): ${p.eg}.</li>`).join('')}</ul>
      <p>The kora is the ${M.KORA.strings}-string harp-lute of the Mande peoples. It is played by the ${fr('griots')} (in Mande, <i>jeli</i>), families of musicians and storytellers who have kept histories, such as the epic of Sundiata, and each family’s lineage in song and speech for centuries.</p>
      <p>This is the move the presentation rubric rewards. ‘The kora is made from a calabash’ describes a product. ‘A griot sings a family’s lineage at a baptism or a wedding’ adds a practice. ‘The griot is called on because, in this culture, memory is kept in the spoken word, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("Au Mali et au Sénégal, le griot chante l’histoire des familles en jouant de la kora.", "들어 보기: 코라에 관한 한 문장")}`,
    cam: { target: [ST.ppp, 1.4, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "관점 위에 서 있는 악기",
  },
  {
    kicker: '3.2 · data points', title: "자료 읽기", sub: "차트와 그것을 이야기하는 보고서",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="fr">${M.SURVEY.title}</th><th>%</th></tr>${R.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas; voices from Montréal, in Québec French):</p>
      ${say(M.REPORT, "보도 듣기", 'report', M.REPORT_LANG)}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${fr("Quel pourcentage de jeunes va au théâtre ?")} (${R[4][1]}%).</li>
        <li><b>A value in words</b>: the report turns ${R[0][1]}% into ${fr("plus de sept jeunes sur dix")}. Expect the exam to paraphrase numbers this way: ${fr("la moitié")} (half), ${fr("un quart")}, ${fr("deux sur trois")}.</li>
        <li><b>What the numbers don’t say</b>: the chart puts museums (red) at ${R[M.CHART_KEY][1]}%; only the voice adds that many young people discovered them with school.</li>
      </ul>
      <p>Listen for the regional voice: the young Montrealer says ${fr('pis')}, everyday Québec speech for ${fr('puis')} (and, then). Respondents could choose more than one outing, so the bars add to more than 100%.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "보도가 말하는 막대",
  },
  {
    kicker: '3.3 · patterns and trends', title: "패턴과 추세", sub: "무엇이 바뀌는지, 그리고 언제 방향이 바뀌는지",
    body: `
      <p class="lede">추세는 많은 데이터 포인트를 합쳐 본 방향입니다. 추세 문제는 어느 쪽으로, 언제 방향이 바뀌었는지, 얼마나 바뀌었는지를 묻습니다.</p>
      <p>그림은 한 도시 미술관의 6년간 방문객 수를 천 명 단위로 보여 줍니다(가상).</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>이를 반전이 있는 이야기로 읽으세요. 방문객은 ${T.v[0]}천 명에서 ${T.years[lo]}에 ${T.v[lo]}천 명으로 떨어지고(빨강), 그 뒤 해마다 늘어 ${T.years[up]}에 ${T.years[0]} 수준을 넘었습니다.</p>
      <p>추세의 프랑스어는 한 묶음으로 익힐 만합니다.</p>
      <ul>
        <li>${fr("augmenter, croître, progresser")}(오르다), ${fr("diminuer, baisser, chuter")}(내리다), ${fr("rester stable")}(유지되다).</li>
        <li>${fr("atteindre un sommet / son niveau le plus bas")}(정점을 찍다 / 바닥을 치다), ${fr('dépasser')}(넘어서다), ${fr("se redresser, reprendre")}(회복하다).</li>
        <li>${fr("le double, la moitié, un tiers")}, ${fr("une hausse de 20 %")}, ${fr("une baisse de 20 %")}, ${fr("sept sur dix")}.</li>
      </ul>
      <p>전형적인 선택지: ${fr("La fréquentation a repris et a dépassé son niveau d’avant.")} 여기서는 참입니다. 함정은 ${fr("a diminué de façon constante")}(한 번만 떨어졌습니다)와 ${fr("est restée stable")}(한 번도 그러지 않았습니다). 프랑스어 숫자에서 소수점은 쉼표이고 천 단위는 띄어 씁니다. ${fr('1 000')}, ${fr('2,5 %')}.</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: "하락, 그리고 회복",
  },
  {
    kicker: '3.4 · how an article is organized', title: "기사가 짜이는 방식", sub: "도입, 배경, 전개, 목소리, 결론",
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
    fig: "각 문장과 그 역할",
  },
  {
    kicker: '3.5 · literary text', title: "문학 텍스트", sub: "위고, 그리고 시의 형태",
    body: `
      <p class="lede">문학 텍스트는 읽기 과제 유형으로, 시, 이야기, 장면이 나옵니다. 문제는 그것이 무슨 뜻인지, 어떻게 짜였는지를 묻습니다.</p>
      ${verse(M.POEM.stanzas, M.POEM.who)}
      ${say(M.POEM.stanzas.flat().map(l => ['A', l]), "시 듣기", 'lecture')}
      <p>(“내일, 새벽에, 들판이 하얗게 밝아 오는 시각에, 나는 떠나리라. 보라, 나는 안다, 그대가 나를 기다리고 있음을…”)</p>
      <p>구조는 <b>미래 시제로 말하는 여행</b>이며, 그림에서는 한 연에 한 단계씩 세 단계, 곧 길을 나섬(${fr("je partirai, j’irai")}), 걸어감 자체(${fr("je marcherai")}), 도착으로 그려집니다. 열한 줄 동안 독자는 이것이 누군가를 만나러 가는 연인이라고 믿을 수 있습니다. 11행이 방향을 바꿉니다(빨강). ${fr("je mettrai sur ta tombe")}. 기다리고 있는 ‘그대’는 죽었습니다. 위고는 이 시에 1847년 9월 3일, 곧 딸 레오폴딘이 죽은 지 네 번째 기일 전날이라고 날짜를 적었습니다.</p>
      <p>이런 시에 대한 문제:</p>
      <ul>
        <li>${fr("Quel temps verbal domine le poème ?")} 단순미래(${fr("le futur simple")}).</li>
        <li>${fr("Qu’apprend-on dans le dernier vers de la troisième strophe ?")} 그 사람이 죽었다는 것: 시의 전환.</li>
        <li>문학의 어휘: ${fr("le vers")}(행), ${fr("la strophe")}(연), ${fr("le ton")}, ${fr("la répétition")}, ${fr('l’anaphore')}(${fr("j’irai… j’irai")}).</li>
      </ul>`,
    cam: { target: [ST.poem + 0.6, 3.4, 0], az: -6, el: 8, dist: 30 }, lit: 'walk', look: {}, scene: 'poem',
    fig: "세 연, 한 번의 걸음",
  },
  {
    kicker: '3.6 · promotional material', title: "포스터", sub: "표제, 세부 사항, 행동 촉구",
    body: `
      <p class="lede">홍보 자료는 당신이 무언가를 하게 만들려고 만들어집니다. 구조는 거의 언제나 같습니다. 눈길을 끄는 표제, 정보를 주는 세부 사항, 행동 촉구입니다.</p>
      <p>Atlas를 위해 쓴 포스터(축제는 가상):</p>
      ${passage(M.POSTER.lines)}
      <p>표제(파랑)는 행사를 알리고, 3행부터 5행까지는 독자에게 필요한 사실(언제, 어디서, 얼마, 어린이에게는 무엇)이며, ${M.POSTER.call + 1}행(빨강)은 행동 촉구입니다. ${fr(M.POSTER.lines[M.POSTER.call])} ${fr('vous')}에 주목하세요. 프랑스어 광고는 보통 대중을 ${fr('vous')}라고 부르는데, 공손하면서 동시에 복수이고, 스페인어 포스터라면 흔히 ${fr('tú')}라고 할 것입니다.</p>
      <p>시각과 날짜는 프랑스식으로 읽으세요. ${fr("14 h")}는 오후 2시이고, 날이 달보다 앞에 옵니다(${fr("le 1er juin")}, 1일은 ${fr('1er')}). 포스터에 대한 문제는 독자(${fr("À qui s’adresse l’affiche ?")}), 목적, 세부 사항, 추론을 따라갑니다. ${fr("dans la limite des places disponibles")}(자리가 있는 동안)는 일찍 도착하는 것이 좋음을 암시합니다.</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "포스터가 하라고 하는 것",
  },
  {
    kicker: '3.7 · relative pronouns', title: "qui와 que로 생각 잇기", sub: "응집 수단으로서의 관계대명사",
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
    fig: "두 문장이 하나가 되다",
  },
  {
    kicker: '3.8 · transitions', title: "연결 표현", sub: "듣는 사람에게 어디로 가는지 알려 주는 말",
    body: `
      <p class="lede">연결어는 이정표입니다. 각각 다음 생각이 앞의 생각과 어떻게 이어지는지를 듣는 사람에게 알려 줍니다. 판은 이를 역할별로, 한 줄씩 묶어 보여 줍니다.</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="fr">${t.fr.join(', ')}</td></tr>`).join('')}</table>
      <p>주의할 점 두 가지:</p>
      <ul>
        <li>${fr("Bien que")}(비록 …이지만)는 접속법을 취하고, ${fr("Bien que ce soit cher, ça vaut la peine.")} ${fr("Même si")}(설령 …이라도)는 직설법을 취합니다. ${fr("Même si c’est cher…")}</li>
        <li>${fr("Puisque")}는 듣는 사람이 이미 받아들인 이유를 주고, ${fr("parce que")}는 새로운 정보를 주며, ${fr("c’est pourquoi")}와 ${fr('donc')}는 결과를 줍니다.</li>
      </ul>
      <p>발표에서는 말하기를 구조화하는 연결어 ${fr("Tout d’abord…")}, ${fr("Un autre facteur important est…")}, ${fr('Enfin…')}, ${fr("Pour conclure…")}를 더하세요. 말로 할 때 이것들은 글에서 문단이 하는 일을 합니다.</p>
      ${one("Tout d’abord, l’art raconte l’histoire de la communauté. De plus, il réunit plusieurs générations. Cependant, il doit aujourd’hui trouver de nouveaux publics.", "들어 보기: 말하기 속의 연결어")}`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: "역할별 연결어",
  },
  {
    kicker: '3.9 · comparisons', title: "비교하기", sub: "plus, moins, aussi … que",
    body: `
      <p class="lede">비교는 예술을 묘사하는 문법입니다. 이 건물, 저 양식, 그때와 지금.</p>
      <p>그림에서 대성당(파랑)은 박물관 옆에서 높이가 바뀌고, 빨간 선은 박물관의 높이를 나타냅니다.</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="fr">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>형용사와 함께: ${fr("plus / moins / aussi + 형용사 + que")}. 형용사는 여전히 일치합니다. ${fr("La tour est plus haute que le musée.")}</li>
        <li>명사와 함께: ${fr("plus de / moins de / autant de + 명사 + que")}(${fr("autant de tableaux que")}), 동사와 함께는 ${fr("plus que, moins que, autant que")}(${fr("Elle peint plus que moi.")}).</li>
        <li>최상급은 형용사가 명사 뒤에 올 때 관사를 되풀이합니다. ${fr("l’œuvre la plus célèbre du musée")}. 그 뒤에는 ${fr('dans')}가 아니라 ${fr('de')}(…중에서 / …에서)가 온다는 점에 유의하세요.</li>
        <li>불규칙 형태: ${M.IRREG.map(([a, b, c]) => `${fr(a)} → ${fr(b)}, ${fr(c)}`).join('; ')}. ${fr("Meilleur")}는 형용사(더 나은 영화), ${fr('mieux')}는 부사(그녀는 더 잘 노래한다)입니다.</li>
      </ul>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "더 큰, 같은 크기의, 덜 큰",
  },
  {
    kicker: '3.10 · register', title: "tu 또는 vous", sub: "친구에게, 아니면 심사위원단에게",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a jury.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="fr">${r.fr}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.fr, `들어 보기: ${r.who}`)).join(' ')}
      <p>The pronouns, the verbs and the vocabulary move together: ${fr('ça')} becomes ${fr('cela')}, a question by intonation (${fr("Tu viens ?")}) becomes one by inversion (${fr("Viendrez-vous ?")}).</p>
      <ul>
        <li>${fr("Vous")} is both the polite singular and every plural: a group of friends is ${fr('vous')} too.</li>
        <li>Where the line falls varies across the francophone world: in Québec ${fr('tu')} reaches further (colleagues, often strangers of your age); in France, ${fr('vous')} stays longer with adults you don’t know.</li>
      </ul>
      <p>Your Project Presentation is a formal talk: open with ${fr("Bonjour à tous")} or ${fr("Aujourd’hui, je vais vous présenter…")}, not ${fr("Salut, les amis !")} Avoid fillers (${fr("genre, euh, tu vois")}); the delivery row lists them among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "간격이 어투입니다",
  },
  {
    kicker: '3.11 · research strategies', title: "프로젝트 조사하기", sub: "출처에서 요인으로",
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
    fig: "요인에 묶인 각 출처",
  },
  {
    kicker: '3.12 · the Project Presentation', title: "프로젝트 발표", sub: `준비 ${M.PRES.prep}분, 말하기 ${M.PRES.talk}분`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="fr">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${fr("le patrimoine")}, ${fr("la tradition orale")}, ${fr("ça me donne la chair de poule")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Bonjour à tous. Aujourd’hui, je vais vous présenter comment l’art raconte l’histoire d’une communauté de Dakar. Je vais parler de trois facteurs : la parole des griots, les fresques et les festivals.", "들어 보기: 도입부")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "말하는 순서대로 다섯 부분",
  },
  {
    kicker: '3.13 · rate and intonation', title: "속도와 억양", sub: "평서문이 의문문이 되는 방식",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points.</p>
      <p>In everyday French a yes/no question often has exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${fr(M.TONE.forms[0])} falls at the end; ${fr(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "들어 보기: 의문문" : "들어 보기: 평서문")).join(' ')}
      <ul>
        <li><b>Stress</b> falls on the last syllable of each group of words, not of each word: ${fr("un festival / de musique / en plein air")}. Words inside the group run level.</li>
        <li><b>Linking</b>: French joins words. ${fr("Enchaînement")} carries a pronounced final consonant onto the next vowel (${fr('une‿œuvre')}); ${fr('liaison')} sounds a normally silent one (${fr('les‿artistes')}, ${fr('vous‿allez')}). Never link over ${fr('et')}: ${fr("Paris et | Dakar")}.</li>
        <li>Questions with a question word (${fr("Où… ? Pourquoi… ?")}) usually fall, like statements.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 38 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "음절마다의 음높이",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "대서양 양편의 프랑스어권 세계: 프랑스, 서아프리카, 아이티, 퀘벡.", facts: () => [["표시한 장소", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}(${p.fr}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one outing could be chosen, so the bars add to more than 100%.`, facts: () => R.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "박물관: 보고서가 특별히 꼽고 학교 방문으로 설명하는 막대.", facts: () => [[R[M.CHART_KEY][0], `${R[M.CHART_KEY][1]}%`]] },
  radio: { text: "오디오 출처: 기자와 젊은 몬트리올 사람, Atlas를 위해 퀘벡 프랑스어로 쓴 것.", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "추세가 꺾이는 해: 가장 낮은 지점, 그 뒤로는 해마다 오릅니다.", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["다시 위로 " + T.years[0], String(T.years[up])]] },
  article: { text: "Atlas를 위해 쓴 기사를 문장별로: 각 문장이 하는 일.", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "빅토르 위고, « Demain, dès l’aube… »: 세 연, 열두 줄, 미래 시제로 말하는 하나의 걸음.", facts: () => [['stanzas', `${M.POEM.stanzas.length}`], ['tense', "le futur simple"]] },
  walk: { text: "한 연씩 걸어가기. 세 번째(빨강)가 시를 바꿉니다. 기다리는 이는 무덤 속에 있습니다.", facts: s => [["보여 준 연", `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.stanzas.length}`]] },
  poster: { text: "Atlas를 위해 쓴 포스터: 표제, 세부 사항, 행동 촉구.", facts: () => [["행동 촉구", M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: "관계절이 있는 한 문장: qui가 되풀이되는 주어를 대신합니다.", facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: "두 번째 문장. 그 주어가 첫 번째 문장의 주어와 같으므로 관계절이 될 수 있습니다.", facts: () => [['', M.REL.b]] },
  transitions: { text: "역할별로 묶은 연결어.", facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.fr.join(', ')]]; } },
  towers: { text: "가상의 박물관(왼쪽)과 대성당(오른쪽).", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "박물관의 높이를 가로질러 옮김: 그 위는 plus haut, 같은 높이는 aussi haut que, 아래는 moins haut.", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "거리로서의 어투: 친구에게는 tu, 심사위원단에게는 vous.", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.fr]]; } },
  sources: { text: `연습 주제를 위한 조사: ${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `다섯 부분으로 된 발표: ${M.PRES.talk}분, 적어도 ${M.PRES.factors}개의 요인.`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "같은 단어로 이루어진 평서문과 의문문: 마지막 음절의 음높이만 다릅니다.", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};
