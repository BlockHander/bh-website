// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="fr" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "듣기") => say([['A', M.nb(t)]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "1장", title: "가족과 공동체", sub: "프랑스어권 세계와 이 과목의 구성",
    body: `
      <p class="lede">AP 프랑스어는 소통을 위한 과목입니다. 읽고 들은 프랑스어를 이해하고, 실제 장소에서 살아가는 실제 삶에 대해 내 뜻을 전달합니다.</p>
      <p>프랑스어는 5개 대륙 ${M.COUNTRIES}개국의 공용어입니다. 그림은 지역별로 하나씩 켭니다. ${M.REGIONS.map(r => fr(r.fr)).join(', ')}. ${M.OFF_MAP.join(', ')}은(는) 너무 작아서 그리지 못했습니다. 이어서 파란색으로, 공용어는 아니지만 프랑스어가 일상의 일부인 곳이 나옵니다. 마그레브(모로코, 알제리, 튀니지), 말리, 부르키나파소, 니제르(2023년에서 2025년 사이에 자국어를 공용어로 삼고 프랑스어는 업무 언어로 유지), 그리고 루이지애나입니다. 국제프랑코포니기구는 2022년에 프랑스어 사용자를 ${M.SPEAKERS}백만 명으로 집계했습니다.</p>
      <p>College Board는 이 과목을 세 가지 <b>소통 방식</b> 위에 세웁니다.</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>6개 단원은 문법 단원이 아니라 주제입니다. ${M.UNITS.join(', ')}. 문법은 과제에 필요한 자리에서 가르칩니다. 이곳의 각 단원은 주제 하나, 그 학습 목표, 과제 유형의 읽기와 음성 자료, 그 과제에 필요한 문법을 다룹니다.</p>
      <p>1단원은 묻습니다. ${fr("Quels sont quelques aspects importants des valeurs familiales et de la vie de famille dans les sociétés francophones ?")}(프랑스어권 사회에서 가족의 가치와 가족 생활의 중요한 측면은 무엇인가?) 그리고 ${fr("Comment les familles et les communautés vivent-elles le monde d’aujourd’hui ?")}</p>`,
    cam: { target: [ST.map + 2.8, 0, -1], az: 0, el: 64, dist: 90 }, lit: 'r0', look: {}, scene: 'map',
    fig: "프랑스어가 쓰이는 곳",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "산물, 관행, 관점", sub: "사람들이 만드는 것, 하는 일, 그리고 그 까닭",
    body: `
      <p class="lede">시험의 모든 문화 관련 문제는 CED가 정확히 정의한 세 단어로 귀결됩니다.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>(${fr(p.fr + 's')}): ${p.def}.</li>`).join('')}</ul>
      <p>그림은 세네갈의 예 하나를 쌓아 올립니다. 신생아의 작명식 ${fr("le baptême")}, 월로프어로 ${fr('ngénte')}라고 부르는 행사입니다. <b>산물</b>(파란색)은 ${M.PPP[0].eg}입니다. <b>실천</b>: ${M.PPP[1].eg}. 이름이 같은 아이는 그 사람의 ${fr('homonyme')}입니다. 둘 밑에 <b>관점</b>(빨간색)이 있습니다. ${M.PPP[2].eg}.</p>
      <p>관점은 다른 둘이 서 있는 바닥으로 그려져 있는데, 채점 지침이 그렇게 쓰기 때문입니다. 프로젝트 발표에서 문화 이해로 최고점을 받으려면 문화적 관점과 산물 또는 실천의 관계를 보여 주는 예가 필요합니다. 죽을 묘사하는 것으로는 얻는 점수가 적습니다. 아이가 공동체에 속하기 때문에 아기의 이름을 이웃 앞에서 짓는다고 설명해야 점수를 얻습니다.</p>
      <p>어떤 예든 스스로 시험해 보세요. 그 대상(산물), 그 습관(실천), 그것을 설명하는 믿음(관점)을 말해 보세요. 앞의 둘만 말할 수 있다면, 설명이 아니라 묘사를 한 것입니다.</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "관점 위에 선 관행",
  },
  {
    kicker: '1.2 · the main idea', title: "중심 생각을 찾아 읽기", sub: "기사: 무엇에 관한 글이며, 왜 쓰였을까?",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas (the family is hypothetical):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (who lives where); sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${fr(M.ARTICLE.lines[M.ARTICLE.main])} (For them, living together is not a burden but a way of looking after one another.) Everything after it shows that care in action.</p>
      <p>Three habits for main-idea questions (${fr("Quelle est l’idée principale de l’article ?")}, ${fr("Quel est le but de l’article ?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the quotation at the end (${fr("« Ici, personne n’est seul »")}) restates the main idea in a speaker’s words.</li>
        <li>A choice that is true of one sentence is a detail, not the main idea.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${fr('informer')}, ${fr('persuader')}, ${fr('critiquer')}, ${fr('promouvoir')} (promote), ${fr('comparer')}, ${fr('décrire')}.</li>
      </ul>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "기사가 말하려는 문장",
  },
  {
    kicker: '1.3 · supporting details', title: "뒷받침하는 세부 사항", sub: "문제가 묻는 사실 찾기",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${fr("Selon l’article, …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${fr("Qui aide les enfants à faire leurs devoirs ?")} The article says ${fr("va chercher les enfants à l’école et les aide")}; a choice might say ${fr("s’occupe des enfants après l’école")}. Both point to the grandmother.</li>
        <li>${fr("Comment paient-ils les dépenses de la maison ?")} ${fr("Elles sont partagées entre les deux couples")}: the two couples split them.</li>
        <li>${fr("Quand commence le déjeuner du dimanche ?")} ${fr("À quatorze heures")}: at 2 p.m. French schedules use the 24-hour clock, so ${fr("dix-neuf heures")} is 7 p.m.</li>
      </ul>
      <p>Expect the paraphrase. The exam rewards recognizing the same fact in different words, so a choice that repeats the article’s exact words is often a trap aimed at a different detail.</p>
      <p>Words worth knowing from this article: ${fr("le quartier")} (neighborhood), ${fr("prendre soin de")} (to take care of), ${fr("faire les courses")} (to do the grocery shopping), ${fr("les commerçants")} (shopkeepers), ${fr("les dépenses")} (expenses).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "그것을 보여 주는 세부 내용",
  },
  {
    kicker: '1.4 · promotional material', title: "홍보 자료", sub: "전단: 누구를 위한 것이며 무엇을 원하는가",
    body: `
      <p class="lede">홍보 자료는 네 가지 읽기 과제 유형 중 하나입니다. 무언가를 팔거나 초대하는 광고, 전단, 안내 책자, 웹페이지입니다.</p>
      <p>브뤼셀의 이 전단은 Atlas를 위해 쓴 것입니다(공동체 회관은 가상입니다).</p>
      ${passage(M.FLYER.lines)}
      <p>목적(빨간색)은 ${M.FLYER.purpose + 1}번째 줄에 있습니다. 조부모와 손주를 초대해 집안의 요리법으로 함께 요리하자는 것입니다. 손주에게 ${fr('tu')}(${fr("Ta grand-mère")}, ${fr("Viens")})로 직접 말을 건네고, 든 예는 벨기에식입니다. ${fr("la carbonnade")}, 맥주에 푹 끓인 쇠고기입니다.</p>
      <p>홍보 글은 세부 내용을 짧은 줄에 꾹꾹 담고, 문제는 그것을 묻습니다. 언제(${fr("le samedi de 10 h à 12 h")}. 프랑스어는 시각을 ${fr("10 h")}로 씁니다), 얼마(${fr('gratuit')}), 신청 방법(${fr("à l’accueil ou par téléphone")}), 자리가 몇 개인지(${M.FLYER.pairs}쌍). 작은 글씨를 읽으세요. ${fr("places limitées")}(한정된 자리)는 추론하게 하는 문제(일찍 신청하라)가 나오는 줄입니다.</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "전단이 원하는 것",
  },
  {
    kicker: '1.5 · audio and chart', title: "음성과 도표", sub: "조사가 곁들여진 라디오 보도",
    body: `
      <p class="lede">음성과 차트는 듣기 과제 유형입니다. 차트를 읽은 뒤 같은 주제의 음성 자료를 들으며, 문제는 각각과 둘을 함께 묻습니다.</p>
      <p>차트(퀘벡시티 가족 ${M.SURVEY.n}곳을 대상으로 한 가상의 설문):</p>
      <table class="data"><tr><th lang="fr">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>이제 기자와 주민이 나오는 보도입니다(Atlas를 위해 쓴 글, 퀘벡 사람들의 목소리):</p>
      ${say(M.REPORT, "보도 듣기", 'report', M.REPORT_LANG)}
      <p>음성이 차트를 어떻게 다루는지 보세요. ${M.SURVEY.rows[0][1]}%를 말로 바꾸고(${fr("près de deux familles sur trois")}, 거의 3분의 2), 낮은 막대(그림에서 빨간색)를 짚어 냅니다. ${fr("moins d’une famille sur quatre")}이(가) 동네 활동에 참여합니다(${M.SURVEY.rows[M.CHART_KEY][1]}%). 이어서 주민이 차트가 말해 주지 못하는 이유를 댑니다. ${fr("la semaine, on travaille fort")}.</p>
      <p>퀘벡 프랑스어는 단어에서 드러납니다. ${fr("le souper")}은(는) 저녁 식사입니다(퀘벡에서는 벨기에, 스위스와 마찬가지로 ${fr("déjeuner, dîner, souper")}이(가) 아침, 점심, 저녁). ${fr("travailler fort")}은(는) 열심히 일하다, ${fr('pis')}은(는) ${fr('puis')}(그러면)의 구어 형태입니다. 여러 자료를 결합하는 문제(${fr("Selon le tableau et l’audio, …")})는 바로 이것을 평가합니다. 차트에서 얻는 숫자, 목소리에서 얻는 설명입니다.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "보도가 말하는 막대",
  },
  {
    kicker: '1.6 · agreement', title: "일치", sub: "명사에서 바깥으로 퍼지는 성과 수",
    body: `
      <p class="lede">In French the noun decides, and the words around it agree. Use a variety of grammatical structures, and agreement is the one every sentence needs.</p>
      <p>The figure’s tiles each carry two studs, one for <b>gender</b> and one for <b>number</b>; a red stud is feminine or plural. Watch the noun (blue) change first, then the article, the adjective and the verb follow it, their endings in red:</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="fr">${f.words.join(' ')}</td><td>${f.g === 'f' ? 'feminine' : 'masculine'}, ${f.n === 'p' ? 'plural' : 'singular'}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Articles</b>: ${fr("le, la, l’, les")}; ${fr("un, une, des")}. ${fr("Le")} and ${fr('la')} become ${fr('l’')} before a vowel: ${fr("l’oncle, l’amie")}.</li>
        <li><b>Adjectives</b> add ${fr('-e')} for the feminine and ${fr('-s')} for the plural, with patterns: ${fr("-eux → -euse")} (${fr("généreux, généreuse")}), ${fr("-if → -ive")} (${fr("sportif, sportive")}). An adjective already in ${fr('-x')} or ${fr('-s')} keeps its form in the masculine plural.</li>
        <li>A few adjectives have a third form before a vowel sound: ${M.BEAU.map(([a, b]) => `${fr(a)} (${b})`).join(', ')}. ${fr("Nouveau")} (${fr('nouvel')}) and ${fr('vieux')} (${fr('vieil')}) work the same way.</li>
        <li><b>Verbs</b> agree in number and person with the subject: ${fr('cuisine')}, ${fr('cuisinent')}. Listen to them, though: the two sound the same. Much French agreement is written, not heard, so check it on the essay even when your ear does not catch it.</li>
        <li>A mixed group takes the masculine plural: ${fr("les grands-parents")}, ${fr("mes cousins")} for cousins of both sexes.</li>
      </ul>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "명사가 바뀌면 그 주변 단어가 따라 바뀜",
  },
  {
    kicker: '1.7 · être and avoir', title: "Être와 avoir", sub: "~이다와 ~를 가지다, 그리고 프랑스어가 다른 쪽을 쓰는 자리",
    body: `
      <p class="lede">프랑스어에서 가장 많이 쓰는 두 동사는 둘 다 불규칙이며, 영어라면 쓰지 않을 자리에서도 쓰입니다.</p>
      <p>판은 둘을 현재형으로 인칭별로 활용합니다.</p>
      <table class="data"><tr><th></th><th lang="fr">être</th><th lang="fr">avoir</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="fr">${p}</td><td lang="fr">${M.ETRE[i]}</td><td lang="fr">${M.AVOIR[i]}</td></tr>`).join('')}</table>
      <p>영어로 <i>be</i>라고 하는 곳에서 프랑스어는 흔히 <i>have</i>라고 말합니다.</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="fr">${u.fr}</td><td>${u.en}</td></tr>`).join('')}</table>
      <p>대표적인 실수는 나이입니다. ${fr("J’ai seize ans")}이며, ${fr("je suis seize")}은(는) 절대 아닙니다. 하나로 외워야 하는 다른 표현: ${fr("avoir chaud, avoir soif, avoir peur, avoir raison, avoir tort, avoir envie de")}. ${fr('être')} 뒤에 직업이나 국적이 오면 프랑스어는 관사를 생략하지만(${fr("Elle est avocate")}), ${fr('c’est')} 뒤에서는 관사를 둡니다(${fr("C’est une avocate")}).</p>
      <p>${fr("On")}(일반적인 사람들, 또는 대화에서는 우리)은(는) 3인칭 단수를 씁니다. ${fr("on est")}, ${fr("on a")}. 말할 때는 ${fr('nous')}보다 ${fr('on')}을(를) 훨씬 자주 듣게 됩니다.</p>`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: "인칭별 être와 avoir",
  },
  {
    kicker: '1.8 · family vocabulary', title: "가족 이름 붙이기", sub: "친척, 그리고 혈연을 넘어선 유대",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs.</p>
      <p>The figure walks a red line from ${fr('moi')} (blue) to each relative in turn: ${M.WALK.map(k => fr(M.TREE.find(t => t.key === k).fr)).join(', ')}.</p>
      <table class="data">${M.TREE.filter(t => t.key !== 'moi').map(t => `<tr><td lang="fr">${t.fr}</td><td>${t.en}</td></tr>`).join('')}${M.MORE.map(([a, b]) => `<tr><td lang="fr">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>Three notes for using them:</p>
      <ul>
        <li>${fr('Beau-')} and ${fr('belle-')} name both the in-law and the step-relative: ${fr("mon beau-père")} is my husband’s or wife’s father, or my mother’s husband. Context decides; ${fr("la famille recomposée")} is a blended family.</li>
        <li>Possessives agree with the thing owned, not the owner: ${fr("sa mère")} is his mother or her mother. Before a vowel ${fr('ma')} becomes ${fr('mon')}: ${fr("mon amie, mon arrière-grand-mère")}.</li>
        <li>${fr("Le parrain")} and ${fr("la marraine")} are chosen at a baptism or another milestone, and in many families the bond lasts a lifetime. It is a practice that shows a perspective: family is made by commitment as well as by birth.</li>
      </ul>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 34 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "“moi”에서 각 친척까지",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "좋아하는 것과 생각 말하기", sub: "aimer, adorer, détester, 그리고 그것들이 취하는 관사",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first rule is about the article.</p>
      <p>To say what you eat, French uses the partitive (${fr("des, du, de la")}); to say what you like, it uses the definite article (${fr("le, la, les")}), because a taste is about the thing in general. In the figure the verb (blue) becomes one of liking, and the article (red) follows it: ${M.LIKE.map(g => `${fr(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>${fr("Aimer, adorer, détester, préférer")} all take ${fr("le, la, les")}: ${fr("Ma sœur déteste le poisson")}.</li>
        <li>In the negative, the definite article stays (${fr("Je n’aime pas le café")}) but ${fr("des, du, de la")} become ${fr('de')} (${fr("Je ne bois pas de café")}).</li>
        <li>An infinitive follows directly: ${fr("Mes grands-parents adorent danser")}.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(fr).join(', ')}. ${fr("Je pense que")} and ${fr("je trouve que")} take the indicative; on the speaking tasks, an opinion with a reason (${fr("parce que…")}) and an example is worth far more than the opinion alone.</p>
      ${one("Mes grands-parents adorent danser, mais moi, je préfère les fêtes tranquilles.", "듣기: 대조가 있는 의견")}`,
    cam: { target: [ST.opinion, 0.6, 0.4], az: 0, el: 42, dist: 28 }, lit: 'osentence', look: {}, scene: 'opinion',
    fig: "관사는 좋아함을 나타내는 동사를 따라감",
  },
  {
    kicker: '1.10 · circumlocution', title: "낱말이 없을 때", sub: "우회 표현과 바꿔 말하기",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the French for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${fr(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>(There are names for it, and they differ by place: ${fr("une auberge espagnole")} in France, ${fr("un repas-partage")} in Québec. The description works everywhere.)</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="fr">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. A French description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${fr("Enfin, je veux dire…")}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "낱말이 있던 자리의 설명",
  },
  {
    kicker: '1.11 · pronunciation', title: "발음", sub: "묵음 글자, 연음, 비모음",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. In French the hard part is what you leave out.</p>
      <p>The figure raises, a word at a time, the piece each rule is about:</p>
      <table class="data">${M.SOUNDS.map(w => `<tr><td lang="fr">${w.parts.join('·')}</td><td>${w.rule}: ${w.why.replace(/^[^:]+: /, '')}</td><td>${one(w.word, "듣기")}</td></tr>`).join('')}</table>
      <ul>
        <li><b>Silent finals.</b> Most final consonants are not said (${fr("petit, grand, les")}), but c, r, f, l usually are (${fr("avec, bonjour, neuf, avril")}). A final ${fr('-e')} without an accent is silent too, and it is what makes the consonant before it heard: ${fr('petit')} (pe-ti) but ${fr('petite')} (pe-tit).</li>
        <li><b>Liaison</b> links a silent final consonant to a following vowel inside a group: ${fr("les enfants")} (lé-zan-fan), ${fr("nous avons")}, ${fr("un ami")}. Never across ${fr('et')}: ${fr("mon frère et / elle")}.</li>
        <li><b>Nasal vowels</b>: ${M.NASALS.map(([a, b]) => `${fr(a)}은(는) ${fr(b)}에서처럼`).join('; ')}. The n or m only marks the vowel; say it and you sound English.</li>
        <li><b>Stress</b> falls on the last syllable of each group of words, not on each word: ${fr("ma famille | habite à Dakar")}.</li>
      </ul>`,
    cam: { target: [ST.sound - 0.6, 0.5, 0.4], az: 0, el: 52, dist: 38 }, lit: 'w1', look: {}, scene: 'sound',
    fig: "각 규칙이 다루는 조각",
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
        <li>Plan for the comparison. Question 3 asks for one outright: ${fr("Dans ma communauté, par contre, …")} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Answer in the register you are asked in: the interlocutor says ${fr('vous')}, so keep your answer polite too.</li>
        <li>Correct yourself out loud when you hear a slip (${fr("… pardon, je voulais dire …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "간격을 가로지르는 질문",
  },
  {
    kicker: "시험 · 객관식", title: "객관식은 어떻게 짜였나", sub: "다섯 문제씩 11개 세트",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in French.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that asks you to go beyond the source: ${fr("Quelle question serait appropriée pour…?")} (what would be a good question to ask the author) or which title would suit a report on the same topic.</p>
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
  land: { text: "대서양 세계: 유럽, 아프리카, 아메리카. 프랑스어는 프랑스와 벨기에에서 북아메리카, 카리브해, 아프리카, 인도양의 식민 제국을 통해 퍼졌습니다.", facts: () => [["공용어인 곳", `${M.COUNTRIES} countries`], ["사용자(OIF, 2022)", `${M.SPEAKERS} million`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.fr}).`, facts: () => [['countries', r.has.join(', ').replace('Central African Rep.', 'Central African Republic').replace('Dem. Rep. Congo', 'Democratic Republic of the Congo').replace('Eq. Guinea', 'Equatorial Guinea').replace('Congo,', 'Republic of the Congo,')]] }])),
  wide: { text: "공식 지위 없이 일상에서 쓰이는 프랑스어: 마그레브에서는 학교, 사업, 언론의 언어이고, 말리, 부르키나파소, 니제르에서는 업무 언어로 유지되며, 루이지애나에서는 프랑스어 몰입 학교에서 가르치는 계승어입니다.", facts: () => [['places', "모로코, 알제리, 튀니지, 말리, 부르키나파소, 니제르, 루이지애나"]] },
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}(${p.fr}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  article: { text: "Atlas를 위해 쓴 기사. 중심 생각은 1번 문장이 아니라 2번 문장이며, 나머지는 그것을 보여 주는 세부 내용입니다.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "중심 생각과 그 세부 사항" : p.main > 0.5 && p.back < 0.5 ? "중심 생각" : "아직 없음"]]; } },
  flyer: { text: "Atlas를 위해 쓴 전단: 홍보 자료. 목적을 밝힌 줄은 초대하고, 작은 줄들은 문제가 묻는 세부 내용을 담고 있습니다.", facts: () => [['places', `${M.FLYER.pairs} pairs`], ['cost', "gratuit(무료)"]] },
  chart: { text: `${M.SURVEY.n}가족을 대상으로 한 설문(가상): 일요일에 하는 일. 복수 응답이 가능해서 막대의 합이 100%를 넘습니다.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "보도가 짚어 낸 행: 동네 활동. 네 집 중 한 집도 안 되는 가족이 참여합니다.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "음성 자료: 기자와 주민, Atlas를 위해 쓴 글, 퀘벡 프랑스어로 낭독.", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "타일로 된 문장. 명사(파란색)가 성과 수를 정하고, 관사와 형용사는 둘 다, 동사는 수가 일치합니다. 돌기: 성, 그다음 수. 빨간색은 여성이거나 복수.", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: "현재 시제의 être와 avoir. avoir는 나이, 배고픔, 목마름, 추위, 필요, 두려움도 나타냅니다. j’ai seize ans, j’ai faim.", facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.ETRE[k]} · ${M.AVOIR[k]}`]]; } },
  family: { text: "3대 가족: 뒤쪽에 조부모, 그다음 그 자녀, 그다음 손주.", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "“moi”에서 한 친척까지의 관계를 화자가 부르는 대로 나타냄.", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.fr, t.en]]; } },
  osentence: { text: "adorer를 쓴 의견. 좋아함을 나타내는 동사는 사물 전체에 대해 말하므로 관사는 des가 아니라 le, la, les입니다.", facts: s => { const p = M.likeU(M.U(s, 'opinion')); return [['now', M.LIKE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "돌려 말하기: 낱말이 있을 자리에 설명을 둔 채 문장이 이어진다.", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `화자에게 없는 단어(“${M.GAP.missing}”). 영어로 바꾸면 점수를 잃고, 설명하면 점수를 지킵니다.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.SOUNDS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.rule}.`, facts: () => [["그 조각", w.parts[w.at]], ['rule', w.why]] }])),
  people: { text: "대화 상대(녹음)와 나. 각 질문은 두 번 들리고, 40초 동안 답한다.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "미리 본 적 없는 네 질문. 적어도 하나는 문화 비교를 요구한다.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "한 세트의 자료: 읽기 파트에서는 텍스트(기사, 차트, 문학 텍스트, 광고), 듣기 파트에서는 녹음.", facts: () => [["시험의 묶음", `${M.EXAM.sets}`]] },
  five: { text: "세트당 다섯 문제. 모두 프랑스어이며 자료의 순서를 따릅니다.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
