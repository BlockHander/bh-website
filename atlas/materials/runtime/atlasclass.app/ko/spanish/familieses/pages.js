// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "듣기") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="es">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "1장", title: "가족과 공동체", sub: "스페인어권 세계와 이 과목의 진행 방식",
    body: `
      <p class="lede">AP 스페인어는 소통을 위한 과목입니다. 읽고 들은 스페인어를 이해하고, 실제 장소의 실제 삶에 대해 자신의 뜻을 전달합니다.</p>
      <p>스페인어는 ${M.COUNTRIES}개국과 푸에르토리코의 공용어입니다. 그림은 지역을 하나씩 밝힙니다: ${M.REGIONS.map(r => es(r.es)).join(', ')}. 이 과목은 이곳들을 목록이 아니라 공동체로 알기를 요구합니다: 사람들이 무엇을 만들고, 무엇을 하며, 왜 그러는지.</p>
      <p>College Board는 이 과목을 세 가지 <b>의사소통 방식</b>(modes of communication) 위에 세웁니다:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>여섯 단원은 문법 장이 아니라 주제입니다: ${M.UNITS.join(', ')}. 문법은 과제에 필요한 곳에서 가르치며, CED는 이 과목이 ‘의사소통을 희생하면서까지 문법적 정확성을 지나치게 강조하지 않으려 한다’고 분명히 말합니다. 이곳의 각 장은 주제 하나, 그 학습 목표, 과제 유형의 읽기와 오디오, 그리고 그 과제에 필요한 문법을 다룹니다.</p>
      <p>1단원은 묻습니다: ${es("¿Qué constituye una familia en las sociedades hispanohablantes?")} (스페인어권 사회에서 무엇이 가족을 이루는가?) 그리고 가족과 공동체가 오늘날의 세계를 어떻게 겪는가.</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'r0', look: {}, scene: 'map',
    fig: "스페인어를 쓰는 곳",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "산물, 관행, 관점", sub: "사람들이 만드는 것, 하는 일, 그리고 그 까닭",
    body: `
      <p class="lede">시험의 모든 문화 문제는 CED가 정확히 정의한 세 단어로 귀결됩니다.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>(${es(p.es + 's')}): ${p.def}.</li>`).join('')}</ul>
      <p>그림은 예 하나를 쌓아 올립니다. <b>산물</b>은 긴 일요일 식사와 그 요리(파랑)입니다. <b>실천</b>은 ${es("la sobremesa")}입니다: 접시가 빈 뒤에도 가족은 한참 식탁에 앉아 이야기합니다. 둘 아래에는 <b>관점</b>(빨강)이 있습니다: ${M.PPP[2].eg}.</p>
      <p>관점은 다른 둘이 딛고 서는 바닥으로 그려져 있는데, 채점 지침이 그렇게 쓰기 때문입니다. 프로젝트 발표에서 문화 이해의 최고 점수는 ‘특정한 문화적 산물이나 실천’이 관점과 어떻게 관련되는지 ‘설명하는’ 예를 요구합니다. 파에야를 묘사하는 것으로는 점수가 거의 없고, 함께하는 시간을 소중히 여기기 때문에 식사가 네 시간 동안 이어진다고 설명해야 점수를 얻습니다.</p>
      <p>어떤 예로든 스스로 점검해 보세요: 사물(산물), 습관(실천), 그리고 둘을 설명하는 믿음(관점)을 말해 보세요. 앞의 둘만 말할 수 있다면 설명한 것이 아니라 묘사한 것입니다.</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "관점 위에 선 관행",
  },
  {
    kicker: '1.2 · the main idea', title: "중심 생각을 찾아 읽기", sub: "기사: 무엇에 관한 글이며, 왜 쓰였을까?",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas (the family is hypothetical):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (who lives where); sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${es(M.ARTICLE.lines[M.ARTICLE.main])} (For them, living together is not a sacrifice but a way of looking after one another.) Everything after it shows that care in action.</p>
      <p>Three habits for main-idea questions (${es("¿Cuál es la idea principal del artículo?")}, ${es("¿Cuál es el propósito del artículo?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the quotation at the end (${es("«Aquí nadie está solo»")}) restates the main idea in a speaker’s words.</li>
        <li>A choice that is true of one sentence is a detail, not the main idea.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${es('informar')} (inform), ${es('persuadir')}, ${es('criticar')}, ${es('promover')} (promote), ${es('comparar')}, ${es('describir')}.</li>
      </ul>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "기사가 말하려는 문장",
  },
  {
    kicker: '1.3 · supporting details', title: "뒷받침하는 세부 사항", sub: "문제가 묻는 사실 찾기",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${es("Según el artículo, …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${es("¿Quién ayuda a los niños con la tarea?")} The article says ${es("los deberes")}; the question says ${es("la tarea")}. Both mean homework (the first is usual in Spain, the second across Latin America). The answer is the grandmother.</li>
        <li>${es("¿Cómo pagan los gastos de la casa?")} ${es("Se dividen entre las dos parejas")}: the two couples share them.</li>
        <li>${es("¿Cuánto dura a veces la comida del domingo?")} It starts at two and the ${es('sobremesa')} can run until six: up to four hours.</li>
      </ul>
      <p>Expect the paraphrase. The exam rewards recognizing the same fact in different words, so a choice that repeats the article’s exact words is often a trap aimed at a different detail.</p>
      <p>Words worth knowing from this article: ${es("el piso")} (apartment, Spain), ${es("el barrio")} (neighborhood), ${es("encargarse de")} (to be in charge of), ${es("la compra")} (the grocery shopping), ${es("los gastos")} (expenses).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "그것을 보여 주는 세부 내용",
  },
  {
    kicker: '1.4 · promotional material', title: "홍보 자료", sub: "전단: 누구를 위한 것이며 무엇을 원하는가",
    body: `
      <p class="lede">홍보 자료는 네 가지 읽기 과제 유형 중 하나입니다: 광고, 전단, 안내 책자, 무언가를 팔거나 초대하는 웹 페이지.</p>
      <p>이 전단은 Atlas를 위해 쓴 것입니다(주민센터는 가상입니다):</p>
      ${passage(M.FLYER.lines)}
      <p>목적(빨강으로 밝힘)은 ${M.FLYER.purpose + 1}번 줄에 있습니다: ${es(M.FLYER.lines[M.FLYER.purpose])} 조부모와 손주를 초대해 가족 요리법을 함께 요리하게 합니다. 명령문 ${es("¡Que te enseñe la receta!")} (그녀에게 요리법을 가르쳐 달라고 하렴!)은 손주에게 곧바로 말을 겁니다.</p>
      <p>홍보 글은 세부 정보를 짧은 줄에 담고, 문제는 그 뒤에 나옵니다: 언제(${es("los sábados de 10:00 a 12:00")}), 얼마(${es('gratis')}), 신청 방법(${es("en la recepción o por teléfono")}), 자리가 몇 개인지(${M.FLYER.pairs}쌍). 작은 글씨를 읽으세요: ${es("plazas limitadas")} (자리 한정)는 문제가 (일찍 신청하라고) 추론하게 하는 종류의 줄입니다.</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "전단이 원하는 것",
  },
  {
    kicker: '1.5 · audio and chart', title: "음성과 도표", sub: "조사가 곁들여진 라디오 보도",
    body: `
      <p class="lede">오디오와 도표는 듣기 과제 유형입니다: 도표를 읽은 뒤 같은 주제의 오디오 자료를 듣고, 문제는 각각과 둘 모두에 대해 묻습니다.</p>
      <p>도표(멕시코 푸에블라의 ${M.SURVEY.n}가구를 대상으로 한 가상의 설문):</p>
      <table class="data"><tr><th lang="es">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>이제 보도입니다. 기자와 주민이 나옵니다(Atlas를 위해 씀, 멕시코 사람들의 목소리):</p>
      ${say(M.REPORT, "보도 듣기", 'report', M.REPORT_LANG)}
      <p>오디오가 도표를 어떻게 다루는지 보세요. ${M.SURVEY.rows[0][1]}%를 말로 바꾸고(${es("casi dos de cada tres")}, 거의 셋 중 둘), 낮은 막대(그림에서 빨강)를 따로 짚습니다: ${es("menos de una familia de cada cuatro")}는 동네 활동에 참여합니다(${M.SURVEY.rows[M.CHART_KEY][1]}%). 그런 다음 주민이 도표가 줄 수 없는 이유를 말합니다: ${es("entre semana trabajamos mucho")}.</p>
      <p>자료를 결합하는 문제(${es("Según la tabla y el audio, …")})는 바로 이것을 보상합니다: 도표의 수치, 목소리의 설명.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "보도가 말하는 막대",
  },
  {
    kicker: '1.6 · agreement', title: "일치", sub: "명사에서 바깥으로 퍼지는 성과 수",
    body: `
      <p class="lede">In Spanish the noun decides, and the words around it agree. Use a variety of grammatical structures, and agreement is the one every sentence needs.</p>
      <p>The figure’s tiles each carry two studs, one for <b>gender</b> and one for <b>number</b>; a red stud is feminine or plural. Watch the noun (blue) change first, then the article, the adjective and the verb follow it, their endings in red:</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="es">${f.words.join(' ')}</td><td>${f.g === 'f' ? 'feminine' : 'masculine'}, ${f.n === 'p' ? 'plural' : 'singular'}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Articles</b>: ${es("el, la, los, las")}; ${es("un, una, unos, unas")}.</li>
        <li><b>Adjectives</b> in ${es('-o')} have four forms; adjectives in ${es('-e')} or a consonant have two (${es("el tío amable, la tía amable; los tíos amables")}).</li>
        <li><b>Verbs</b> agree in number (and person) with the subject, not in gender: ${es('cocina')}, ${es('cocinan')}.</li>
        <li>A mixed group takes the masculine plural: ${es("los abuelos")} can mean grandfather and grandmother.</li>
      </ul>
      <p>Agreement errors rarely stop a reader understanding you, but the rubric’s language-control row reads them as a sign of control or its absence. Check every noun phrase once before you finish writing.</p>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "명사가 바뀌면 그 주변 단어가 따라 바뀜",
  },
  {
    kicker: '1.7 · ser and estar', title: "Ser와 estar", sub: "to be를 뜻하는 두 동사",
    body: `
      <p class="lede">스페인어는 영어의 <i>to be</i>를 둘로 나눕니다. ${es("Ser")}는 무엇인지를 말하고, ${es('estar')}는 어디에 있는지 또는 지금 어떤지를 말합니다.</p>
      <p>칠판은 둘을 현재형으로 인칭별로 활용합니다:</p>
      <table class="data"><tr><th></th><th lang="es">ser</th><th lang="es">estar</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="es">${p}</td><td lang="es">${M.SER[i]}</td><td lang="es">${M.ESTAR[i]}</td></tr>`).join('')}</table>
      <p>아래의 짝은 동사 하나만 다르고, 그에 따라 뜻이 바뀝니다:</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="es">${u.es}</td><td>${u.en}</td></tr>`).join('')}</table>
      <p>함정은 행사입니다. 위치에는 ${es('estar')} (${es("Mi abuela está en Oaxaca")})를 쓰지만, 행사가 일어나는 장소에는 ${es('ser')}를 씁니다: ${es("La fiesta es en casa de mis tíos")}. 그리고 어떤 형용사는 뜻이 바뀝니다: ${es("es aburrido")} (그는 지루한 사람이다), ${es("está aburrido")} (그는 지루해하고 있다); ${es("es listo")} (영리한), ${es("está listo")} (준비된).</p>
      <p>${es("Vosotros")} (${es("sois, estáis")})는 스페인에서 쓰는 비격식 복수이고, 라틴아메리카는 모든 무리에 ${es('ustedes')}를 씁니다. 시험에서 둘 다 듣게 됩니다.</p>`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: "인칭별로 보는 ser와 estar",
  },
  {
    kicker: '1.8 · family vocabulary', title: "가족 이름 붙이기", sub: "친척, 그리고 혈연을 넘어선 유대",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs.</p>
      <p>The figure walks a red line from ${es('yo')} (blue) to each relative in turn: ${M.WALK.map(k => es(M.TREE.find(t => t.key === k).es)).join(', ')}.</p>
      <table class="data">${M.TREE.filter(t => t.key !== 'yo').map(t => `<tr><td lang="es">${t.es}</td><td>${t.en}</td></tr>`).join('')}${M.MORE.map(([a, b]) => `<tr><td lang="es">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>Two notes for using them:</p>
      <ul>
        <li>The masculine plural names the mixed group: ${es("mis padres")} (my parents), ${es("mis tíos")} (my aunts and uncles), ${es("mis hermanos")} (my brothers and sisters).</li>
        <li>${es("El padrino")} and ${es("la madrina")} are chosen at a baptism or another milestone, and in many communities the bond is lifelong: the parents and godparents call each other ${es('compadres')}. It is a practice that shows a perspective: family is made by commitment as well as by birth.</li>
      </ul>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 34 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "“yo”에서 각 친척까지",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "좋아하는 것과 생각 말하기", sub: "gustar, 그리고 그와 비슷한 동사들",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first verb for it works backward from English.</p>
      <p>${es("Me gusta la fiesta")} means <i>I like the party</i>, but word for word it says <i>the party pleases me</i>. The party is the subject, so the verb agrees with it, not with you. In the figure the thing liked (blue) becomes plural, and the verb (red) follows: ${M.GUSTAR.map(g => `${es(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>Who likes it goes in the pronoun: ${es("me, te, le, nos, os, les")}. ${es("A mis abuelos les encanta bailar")}: my grandparents love to dance.</li>
        <li>An infinitive counts as singular: ${es("Nos gusta cocinar y comer juntos")}.</li>
        <li>${es("Encantar")} (to love a thing), ${es('interesar')}, ${es('importar')}, ${es('molestar')} (to bother) and ${es('preocupar')} work the same way.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(es).join(', ')}. On the speaking tasks, an opinion with a reason (${es('porque…')}) and an example is worth far more than the opinion alone.</p>
      ${one("A mis abuelos les encanta bailar, pero a mí me gustan más las fiestas tranquilas.", "듣기: 대조가 있는 의견")}`,
    cam: { target: [ST.gustar, 0.6, 0.4], az: 0, el: 42, dist: 32 }, lit: 'gsentence', look: {}, scene: 'gustar',
    fig: "동사는 좋아하는 대상을 따릅니다",
  },
  {
    kicker: '1.10 · circumlocution', title: "낱말이 없을 때", sub: "우회 표현과 바꿔 말하기",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the Spanish for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${es(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="es">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. The presentation’s language-control row describes the strongest responses as ones that improve comprehensibility when they hit a gap, and the weakest as ones that rely on English. A Spanish description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${es("O sea, …")}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "낱말이 있던 자리의 설명",
  },
  {
    kicker: '1.11 · pronunciation', title: "발음과 강세", sub: "다섯 모음과 악센트 규칙",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. Two habits do most of the work: pure vowels and the right stressed syllable.</p>
      <p>Spanish has five vowel sounds, ${M.VOWELS.map(es).join(', ')}, each short and steady, never gliding as English vowels do. And it writes its stress rules into its spelling:</p>
      <ul>
        <li>A word ending in a vowel, <i>n</i> or <i>s</i> is stressed on the next-to-last syllable.</li>
        <li>A word ending in any other consonant is stressed on the last syllable.</li>
        <li>Any word that breaks these rules carries a written accent on the stressed vowel.</li>
      </ul>
      <p>The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="es">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "듣기")}</td></tr>`).join('')}</table>
      <p>Accents also tell words apart: ${es('papa')} (potato) and ${es('papá')} (dad), ${es('el')} (the) and ${es('él')} (he), ${es('si')} (if) and ${es('sí')} (yes). On the essay, missing accents are spelling errors; in speech, the wrong stress can make a word hard to recognize.</p>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 34 }, lit: 'w2', look: {}, scene: 'stress',
    fig: "단어마다 강세 음절",
  },
  {
    kicker: '1.12 · the Project Q&A', title: "프로젝트 질의응답", sub: "질문 넷, 각각 두 번 듣고, 각각 40초",
    body: `
      <p class="lede">The exam’s interpersonal task: after your Project Presentation, a recorded interlocutor asks you four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>Here is a practice set, on a presentation about family celebrations:</p>
      ${say(M.QA.intro, "듣기: 도입", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `질문 ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer the question asked in your first sentence, then support it: a reason and an example from your research.</li>
        <li>Plan for the comparison. Question 3 asks for one outright: ${es("En mi comunidad, en cambio, …")} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${es("… perdón, quise decir …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "간격을 가로지르는 질문",
  },
  {
    kicker: "시험 · 객관식", title: "객관식은 어떻게 짜였나", sub: "다섯 문제씩 11개 세트",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in Spanish.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that asks you to go beyond the source: ${es("¿Qué pregunta sería apropiada para…?")} (what would be a good question to ask the author) or which book or title would suit a report on the same topic.</p>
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
  land: { text: "대서양 세계: 유럽, 아프리카, 아메리카. 스페인어는 1492년부터 스페인과 함께 아메리카에 들어왔고, 지금은 리오그란데에서 티에라 델 푸에고까지 쓰입니다.", facts: () => [["공용어인 곳", `${M.COUNTRIES}개국과 푸에르토리코`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.es}).`, facts: () => [['places', r.has.join(', ').replace('Dominican Rep.', 'Dominican Republic').replace('Eq. Guinea', 'Equatorial Guinea')]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}(${p.es}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  article: { text: "Atlas를 위해 쓴 기사. 중심 생각은 1번 문장이 아니라 2번 문장이며, 나머지는 그것을 보여 주는 세부 내용입니다.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "중심 생각과 그 세부 사항" : p.main > 0.5 && p.back < 0.5 ? "중심 생각" : "아직 없음"]]; } },
  flyer: { text: "Atlas를 위해 쓴 전단: 홍보 자료. 목적을 밝힌 줄은 초대하고, 작은 줄들은 문제가 묻는 세부 내용을 담고 있습니다.", facts: () => [['places', `${M.FLYER.pairs} pairs`], ['cost', "gratis (무료)"]] },
  chart: { text: `${M.SURVEY.n}가족을 대상으로 한 설문(가상): 일요일에 하는 일. 복수 응답이 가능해서 막대의 합이 100%를 넘습니다.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "보도가 짚어 낸 행: 동네 활동. 네 집 중 한 집도 안 되는 가족이 참여합니다.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "오디오 자료: 기자와 주민, Atlas를 위해 쓰고 멕시코 스페인어로 낭독.", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "타일로 된 문장. 명사(파란색)가 성과 수를 정하고, 관사와 형용사는 둘 다, 동사는 수가 일치합니다. 돌기: 성, 그다음 수. 빨간색은 여성이거나 복수.", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: "현재형의 Ser와 estar. Ser: 정체, 출신, 특성, 시간, 행사가 열리는 곳. Estar: 위치, 상태, 결과.", facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.SER[k]} · ${M.ESTAR[k]}`]]; } },
  family: { text: "3대 가족: 뒤쪽에 조부모, 그다음 그 자녀, 그다음 손주.", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "“yo”에서 한 친척까지의 관계를, 화자가 부르는 대로.", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.es, t.en]]; } },
  gsentence: { text: "gustar로 말하는 의견. 좋아하는 대상이 주어이며, 동사는 좋아하는 사람이 아니라 그것에 일치합니다(gusta, gustan).", facts: s => { const p = M.gustarU(M.U(s, 'gustar')); return [['now', M.GUSTAR[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "돌려 말하기: 낱말이 있을 자리에 설명을 둔 채 문장이 이어진다.", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `화자에게 없는 단어(“${M.GAP.missing}”). 영어로 바꾸면 점수를 잃고, 설명하면 점수를 지킵니다.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: "대화 상대(녹음)와 나. 각 질문은 두 번 들리고, 40초 동안 답한다.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "미리 본 적 없는 네 질문. 적어도 하나는 문화 비교를 요구한다.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "한 세트의 자료: 읽기 파트에서는 텍스트(기사, 차트, 문학 텍스트, 광고), 듣기 파트에서는 녹음.", facts: () => [["시험의 묶음", `${M.EXAM.sets}`]] },
  five: { text: "한 세트에 다섯 문제, 모두 스페인어로, 자료의 순서대로.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
