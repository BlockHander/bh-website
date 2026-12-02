// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the French is set inside lang="fr" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Verlaine's (public domain; source in model.js); every other French
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

const fr = t => `<i lang="fr">${t}</i>`;
const one = (t, label = "듣기", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="fr">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="fr">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.book} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "2장", title: "언어와 문화", sub: "언어가 그것을 쓰는 사람들을 어떻게 품는가",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${fr(M.nb("Comment la langue et la culture s’influencent-elles mutuellement ?"))}</p>
      <p>Start with a number: seventy. In France it is ${fr('soixante-dix')}, sixty-ten, and ninety is ${fr('quatre-vingt-dix')}, four-twenties-ten. In Belgium and French-speaking Switzerland (red in the figure) it is ${fr('septante')} and ${fr('nonante')}. France (blue) keeps the old counting in twenties, and Québec and most of francophone Africa count as France does.</p>
      <p>A number is a small thing, but it is the kind of difference the course is about. French is spoken on five continents, and the exam’s sources come from all of them: a radio report from Montréal, an article from Dakar, a poem from Paris. Which word a speaker uses, and which <i>you</i>, tells you where they are from and how they see the person they are talking to.</p>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic, culturally relevant expressions, write French’s conventions correctly, organize, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map - 8.4, 0, 3.1], az: 0, el: 64, dist: 46 }, lit: 'septante', look: {}, scene: 'map',
    fig: "일흔을 septante라고 하는 곳",
  },
  {
    kicker: '2.1 · tu and vous', title: "거리로서의 어투", sub: "세 듣는 사람에게 같은 질문",
    body: `
      <p class="lede">어투는 누군가에게 얼마나 격식을 차리는가이며, 프랑스어에서는 대명사와 동사에 들어 있습니다. 그림은 이를 거리로 그립니다.</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="fr">${x.form}</td><td lang="fr">${x.fr}</td></tr>`).join('')}</table>
      <p>같은 질문, 세 가지 거리. 친구에게는 간격이 작습니다. ${fr('tu')}, ${fr("tu viens")}. 나이 많은 이웃에게는 넓어집니다. ${fr('vous')}, ${fr("vous venez")}. 교장 선생님에게는 ${fr('vous')} 위에 호칭(${fr("Madame")})이 붙어 다시 넓어집니다. ${fr('vous')}에서 ${fr('tu')}로 바꾸는 것은 관계의 한 단계이고, 프랑스어에는 그것을 위한 동사가 있습니다. ${fr('tutoyer')}와 ${fr('vouvoyer')}. ${fr(M.nb("On se tutoie ?"))}는 그렇게 해도 되는지 허락을 구합니다.</p>
      <p>어투는 읽을 때도 증거입니다. 독자를 ${fr('tu')}(${fr(M.nb("Tu arrives à Montréal… ?"))})라고 부르는 글은 청소년이나 또래를 겨냥하고, ${fr('vous')}(${fr(M.nb("Madame, Monsieur, nous vous informons que…"))})를 쓰는 글은 격식 있으며 흔히 사업이나 기관의 글입니다. 의도된 독자(${fr(M.nb("À qui ce texte s’adresse-t-il ?"))})에 대한 문제는 흔히 <i>you</i>의 형태로 답이 나옵니다.</p>
      <p>그리고 어투는 장소에 따라 다릅니다. 퀘벡에서는 종업원이나 선생님에게도 ${fr('tu')}가 프랑스보다 훨씬 일찍 나옵니다. 많은 서아프리카 가정에서 아이들은 존경의 표시로 나이 많은 친척에게 ${fr('vous')}라고 말합니다. 규칙은 “vous는 차갑다”가 아니라 “먼저 듣고, 맞추라”입니다.</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "간격이 어투입니다",
  },
  {
    kicker: '2.2 · regional variety', title: "육십 넘어 세기", sub: "프랑스, 벨기에, 스위스",
    body: `
      <p class="lede">시험에서는 여러 나라의 프랑스어를 듣게 됩니다. 숫자는 차이를 가장 쉽게 볼 수 있는 곳이며, 듣기 문제가 숫자 하나에 달려 있을 수도 있습니다.</p>
      <table class="data"><tr><th></th>${M.PLACES_N.map(p => `<th>${p}</th>`).join('')}</tr>${M.NUMS.map(n => `<tr><td>${n.v}</td>${n.w.map(w => `<td lang="fr">${w}</td>`).join('')}</tr>`).join('')}</table>
      <ul>
        <li>프랑스는 70에서 99를 스물을 단위로 쌓습니다. ${fr('soixante-dix')}는 60 + 10이고, ${fr('quatre-vingts')}는 4 × 20이며, ${fr('quatre-vingt-dix-neuf')}는 4 × 20 + 10 + 9입니다.</li>
        <li>벨기에와 스위스는 ${fr('septante')}와 ${fr('nonante')}라고 말합니다. 80을 뜻하는 ${fr("Huitante")}는 스위스식이며 보, 발레, 프리부르 주에서만 쓰고, 제네바는 ${fr('quatre-vingts')}라고 합니다(판에서 빨강은 프랑스와 다른 단어를 나타냅니다).</li>
        <li>${fr('Quatre-vingts')}는 뒤에 아무것도 오지 않을 때만 <i>s</i>를 취합니다. ${fr("quatre-vingts ans")}, 그러나 ${fr("quatre-vingt-deux ans")}.</li>
      </ul>
      <p>어떤 체계든 자신의 프랑스어에서는 맞습니다. 모두 알아볼 수 있기만 하면 됩니다. 벨기에의 가격 ${fr("nonante euros")}는 파리의 ${fr("quatre-vingt-dix euros")}와 같은 90유로입니다.</p>
      ${one("Ça fait nonante-cinq euros, s’il vous plaît.", "들어 보기: 브뤼셀의 가격", 'fr-BE')}`,
    cam: { target: [ST.nums, 0, 0.4], az: 0, el: 56, dist: 44 }, lit: 'numboard', look: {}, scene: 'nums',
    fig: "일흔에서 아흔아홉까지, 세 가지 방식",
  },
  {
    kicker: '2.3 · the intended audience', title: "누구를 위한 글인가?", sub: "기사와 차트",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="fr">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="fr">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="fr">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): ${fr(M.ARTICLE.lines[0].split(' Attends')[0])} It speaks to a student arriving from elsewhere, as ${fr('tu')}, and gives advice (${fr("Notre conseil…")}). Clues to an audience: the form of address, what the text assumes you already know, and what it asks you to do.</p>
      <p>The chart adds what the article only says in words. Most young people still say ${fr('vous')} to an older stranger (${M.CHART.rows[0][1]}%) or an employer (${M.CHART.rows[1][1]}%), fewer than half to a teacher (${M.CHART.rows[2][1]}%), and almost none to their parents (${M.CHART.rows[4][1]}%): the article’s quick ${fr('tu')}, measured.</p>`,
    cam: { target: [ST.article + 3.6, 2.2, 0], az: -6, el: 12, dist: 74 }, lit: 'article', look: {}, scene: 'article',
    fig: "독자를 밝히는 줄",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "두 가지 관점", sub: "오디오 보고서",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.REPORT_LANG, label: "보도 듣기", kind: 'report' })}
      <p>A radio report written for Atlas, voiced from Québec: should French say ${fr('courriel')} or ${fr('e-mail')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${fr(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${fr("Ça ne m’inquiète pas du tout")} and ${fr("jamais été aussi vivant")}; the writer says ${fr("Moi, ça m’inquiète")} and ${fr("C’est de la paresse")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${fr("l’important, c’est que tout le monde se comprenne")}).</p>
      <p>The debate is real. ${fr("Courriel")} was coined in Québec, where the Office québécois de la langue française recommends French words for new things, and France’s official terminology commission adopted it in 2003; in everyday speech in France ${fr('mail')} is still common.</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${fr("optimiste, inquiet, critique, enthousiaste, indifférent, nostalgique, ironique, objectif")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 60 }, lit: 'views', look: {}, scene: 'report',
    fig: "두 관점, 하나의 끈",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "시의 어조", sub: "베를렌, Il pleure dans mon cœur",
    body: `
      <p class="lede">문학 텍스트는 읽기 과제 유형으로, 시, 이야기, 장면이 나옵니다. 어조 문제는 목소리가 무엇을 느끼는지를 묻고, 그 증거는 단어만큼이나 소리와 형식에 있습니다.</p>
      <p>시의 제사: ${fr(M.nb(M.POEM.epigraph))}</p>
      ${verse(M.POEM.lines)}
      <p>폴 베를렌(1844–1896)은 이 시를 ${M.POEM.year}년에 ${fr(M.POEM.book)}에 발표했습니다. 첫 줄은 메아리 위에 지어졌습니다. ${fr("il pleure")}(운다)는 ${fr("il pleut")}(비가 온다)와 거의 같은 소리가 납니다. 그림은 그 메아리의 양쪽을 밝힙니다. 바깥의 비(파랑)와 안쪽의 마음(빨강).</p>
      <p>어조는 우울함, 이유 없는 지침입니다. 화자는 이유를 찾지만 찾지 못합니다. ${fr(M.nb("Quoi ! nulle trahison ?"))}(뭐라고! 배신이 없다고?), ${fr("Ce deuil est sans raison")}. 마지막 연은 그 가장 나쁜 점을 말합니다. ${fr("la pire peine / De ne savoir pourquoi")}, 가장 나쁜 고통은 이유를 모르는 것입니다. 짧은 줄과 되풀이되는 ${fr('cœur')}와 ${fr('pluie')}는 시가 묘사하는 꾸준한 비처럼 들리게 합니다.</p>
      <p>시험을 위한 어조 단어: ${fr("mélancolique, nostalgique, résigné, angoissé, serein, joyeux, ironique")}.</p>`,
    cam: { target: [ST.poem, 5.4, 0], az: -6, el: 8, dist: 36 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "밖에는 비, 안에는 마음",
  },
  {
    kicker: '2.6 · passé composé and imparfait', title: "이야기하기", sub: "장면은 반과거로, 사건은 복합과거로",
    body: `
      <p class="lede">프랑스어로 이야기를 하면 과거 시제 두 개를 동시에 씁니다. 반과거는 장면을 그리고, 복합과거는 줄거리를 앞으로 움직입니다.</p>
      ${passage(M.STORY.map(x => x.fr))}
      ${one(M.STORY.map(x => x.fr).join(' '), "이야기 듣기", 'fr-CA')}
      <p>퀘벡시티의 크리스마스 이브를 Atlas를 위해 쓴 글입니다(${fr('tourtière')}는 퀘벡의 ${fr('réveillon')}에 올리는 고기 파이입니다). 그림의 시간선에서 반과거는 구간(파란색)입니다. ${M.STORY.filter(x => x.span).map(x => fr(x.verb)).join(', ')}은(는) 시작도 끝도 보이지 않은 채 진행 중이었습니다. 복합과거는 말뚝(빨간색)입니다. ${M.STORY.filter(x => x.at !== undefined).map(x => fr(x.verb)).join(', ')}은(는) 장면 안에서 차례로 일어났습니다.</p>
      <ul>
        <li><b>반과거</b>: 배경, 묘사, 시간과 날씨(${fr("c’était, il faisait froid")}), 진행 중이던 일(${fr('préparait')}), 예전에 되풀이되던 일.</li>
        <li><b>복합과거</b>: 순서대로 일어난 완결된 사건, 특히 ${fr("tout à coup")} 뒤에서.</li>
      </ul>
      <p>마지막 줄에는 둘이 함께 나옵니다. ${fr(M.nb("ma cousine est entrée : elle arrivait de Paris"))}. 그녀가 들어왔습니다(사건). 그녀는 파리에서 오는 길이었습니다(그 사건의 배경). 읽을 때는 이 전환이 행동이 시작되는 때를 알려 주고, 쓸 때는 이를 바르게 쓰면 언어 사용 항목이 높이 평가하는 다양한 구조를 보여 줍니다.</p>`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: "구간과 말뚝",
  },
  {
    kicker: '2.7 · the passé composé', title: "복합과거 만들기", sub: "avoir 또는 être, 그리고 과거분사",
    body: `
      <p class="lede">복합과거는 두 단어로 이루어집니다. 현재형 조동사 하나와 과거분사입니다. 대부분의 동사는 ${fr('avoir')}를 쓰고, 짧은 목록의 동사는 ${fr('être')}를 씁니다. 판에서 각각 하나씩 인칭별로 활용합니다.</p>
      <table class="data"><tr><th></th><th lang="fr">fêter (avoir)</th><th lang="fr">arriver (être)</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="fr">${p}</td><td lang="fr">${M.PC_AVOIR[i]}</td><td lang="fr">${M.PC_ETRE[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>${fr('être')}와(과) 쓸 때 과거분사는 형용사처럼 주어와 일치합니다. ${fr("elle est arrivée")}, ${fr("ils sont arrivés")}, ${fr("elles sont arrivées")}.</li>
        <li>${fr('être')} 동사는 오고 가는 동사와 상태 변화의 동사입니다. ${M.WITH_ETRE.map(fr).join(', ')}. 그리고 모든 재귀동사(${fr("je me suis levée")})도 포함됩니다.</li>
        <li>${fr('avoir')}와(과) 쓸 때 과거분사는 주어와 일치하지 않습니다(${fr("elles ont fêté")}). 앞에 놓인 직접 목적어와만 일치합니다(${fr("la fête qu’elles ont organisée")}).</li>
      </ul>
      <p>반과거는 한 단계면 됩니다. 현재형의 ${fr('nous')} 형태를 잡고, ${fr('-ons')}을(를) 떼고, ${fr("-ais, -ais, -ait, -ions, -iez, -aient")}을(를) 붙입니다. ${M.IMPF.map(fr).join(', ')}. 불규칙은 ${fr('être')}뿐입니다(${fr('j’étais')}).</p>
      <table class="data"><tr><td>복합과거</td><td lang="fr">${M.CUES.pc.join(', ')}</td></tr><tr><td>반과거</td><td lang="fr">${M.CUES.impf.join(', ')}</td></tr></table>
      <p>신호어가 도움이 되지만 결정하는 것은 의미입니다. ${fr("Chaque année, nous fêtions Noël chez mes grands-parents, mais cette année-là, nous l’avons fêté à Paris.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'pcboard', look: {}, scene: 'past',
    fig: "J’ai fêté, je suis arrivé",
  },
  {
    kicker: '2.8 · idiomatic expressions', title: "관용 표현", sub: "말 그대로보다 더 많은 뜻을 가진 표현",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="fr">${d.fr.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${fr("Il m’a posé un lapin")}: he put down a rabbit for me?), look for the figurative one.</p>
      <p>Some expressions belong to a place. One exclamation, <i>how great!</i>, four ways:</p>
      <table class="data">${M.COOL.map(([e, w]) => `<tr><td lang="fr">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${fr(M.COOL[1][0])} is fine in a conversation and out of place in an argumentative essay, where ${fr("il faut souligner que")} or ${fr("sans aucun doute")} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "관용 표현 다섯 개를 하나씩",
  },
  {
    kicker: '2.9 · regional vocabulary', title: "하나의 사물, 세 가지 단어", sub: "세계 속의 프랑스어",
    body: `
      <p class="lede">프랑스어는 하나의 언어이지만 지역마다 어휘가 다릅니다. 시험 자료는 여러 곳에서 오기 때문에, 한 세트의 두 자료에서 같은 것을 다른 이름으로 부를 수 있습니다.</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="fr">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>함정은 식사입니다. 퀘벡, 벨기에, 스위스에서는 ${fr("le déjeuner")}이(가) 아침, ${fr("le dîner")}이(가) 점심이지만, 프랑스에서는 각각 점심과 저녁입니다. ${fr("à dîner")}라는 초대는 브뤼셀에서는 정오를, 파리에서는 저녁을 뜻합니다.</p>
      <p>프랑스어권 곳곳의 단어를 더 봅니다.</p>
      <table class="data">${M.MORE.map(([a, b, c]) => `<tr><td lang="fr">${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>지역 어휘는 실수가 아닙니다. CED는 하나의 표준이 아니라 ‘목표 언어를 쓰는 다양한 화자’를 이해하라고 요구합니다. 직접 쓸 때는 한 가지 변종을 골라 끝까지 지키고, 단어를 모를 때는 풀어서 설명하세요(우회 표현, 1장).</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "한 줄씩",
  },
  {
    kicker: '2.10 · written conventions', title: "바르게 쓰기", sub: "악센트, 소문자, 띄어쓰기",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${fr(M.MARKS.wrong.join(' '))} → ${fr(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${fr(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>Accents that tell words apart</b>: ${fr('où/ou')} (where, or), ${fr('à/a')} (to, has), ${fr('là/la')} (there, the), ${fr('dû/du')}.</li>
        <li><b>Small letters</b> for days, months and languages: ${fr("le lundi, en mai, le français")}. A nationality is capitalized as a noun and not as an adjective: ${fr("les Français")}, but ${fr("la cuisine française")}.</li>
        <li><b>Spaces before</b> ${fr('? ! : ;')} and inside ${fr("« guillemets »")}, the French quotation marks: ${fr(M.nb("Il a dit : « Tu viens ? »"))}</li>
        <li><b>Accents on capitals</b> are standard in careful writing: ${fr("À bientôt, État")}.</li>
      </ul>
      <p>The essay rubric’s language row counts errors in ‘written language conventions’ against you when they get in the way; a final read for accents takes a minute. The College Board also accepts the 1990 spelling reform (${fr("la nouvelle orthographe")}): ${fr('paraitre')} without its circumflex is not penalized.</p>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "표시 하나씩",
  },
  {
    kicker: '2.11 · organization', title: "짜임새 있는 에세이", sub: "문단과 그것을 잇는 말",
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="fr">${e.fr}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="fr">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${fr("de plus")} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: "5개 문단을 나눠 보기",
  },
  {
    kicker: '2.12 · integrating sources', title: "자료 엮어 넣기", sub: "각 자료를 주장에 연결하기",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay requires all three of its sources for full marks in source use.</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td>${x.name} (${x.kind})</td><td lang="fr">${x.claim}</td><td lang="fr">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: by number, title or author, as the prompt allows.</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${fr("Cela montre que…")}, ${fr("Par conséquent,…")}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${fr("Bien que la source 2 affirme que…, …")}; ${fr("bien que")} takes the subjunctive).</li>
      </ul>
      <p>The source-use row (2 points) needs all three sources used with ‘minor or no misinterpretation’; two sources earn 1.</p>`,
    cam: { target: [ST.sources + 2, 1.6, 0], az: -4, el: 14, dist: 50 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "주장에 연결된 자료",
  },
  {
    kicker: '2.13 · comparing celebrations', title: "문화 비교", sub: "관습과 기념일",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&amp;A asks for a comparison in at least one answer.</p>
      <p>The figure ties two celebrations together row by row: the Tabaski, as Senegal and much of West Africa call Eid al-Adha, and Thanksgiving.</p>
      <table class="data"><tr><th></th><th lang="fr">${M.COMPARE.left}</th><th lang="fr">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="fr">${r.l}</td><td lang="fr">${r.r}</td></tr>`).join('')}</table>
      <p>A comparison earns credit when it goes past the list to a perspective. Both are family feasts built around one dish. At the Tabaski the sheep is sacrificed in memory of Abraham, and part of the meat is given to neighbors and to those who have less: the feast is a duty of sharing. Thanksgiving centers on gratitude within the family. The Tabaski follows the Islamic lunar calendar, so it comes about eleven days earlier each year; Thanksgiving is fixed to a weekday.</p>
      <p>A comparison sentence: ${fr("Au Sénégal, les familles partagent la viande du mouton avec leurs voisins, alors qu’aux États-Unis, le repas de Thanksgiving reste surtout familial ; dans les deux cas, cependant, la fête réunit toute la famille autour d’un plat.")}</p>
      <p>Useful structures: ${fr("alors que, tandis que, en revanche, comme, à la différence de, aussi … que, plus … que")}.</p>`,
    cam: { target: [ST.compare, 2, 0], az: -4, el: 14, dist: 62 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "행마다 연결한 두 기념일",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "서유럽과 마그레브. 프랑스어는 여기서 일흔과 아흔을 두 가지 방식으로 셉니다.", facts: () => [["숫자 비교", `${M.NUMS.length}`]] },
  septante: { text: "Septante(70)와 nonante(90): 벨기에와 프랑스어권 스위스. Huitante(80)는 보, 발레, 프리부르에서 씁니다.", facts: () => [['70', 'septante'], ['90', 'nonante']] },
  soixante: { text: "Soixante-dix와 quatre-vingt-dix: 프랑스, 20 단위로 세는 방식. 퀘벡과 프랑스어권 아프리카 대부분도 같은 방식으로 셉니다.", facts: () => [['70', 'soixante-dix'], ['90', 'quatre-vingt-dix']] },
  pair: { text: "화자와 청자: 둘 사이의 거리가 어투이며, 청자가 누구인지에 따라 정해집니다.", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  numboard: { text: "프랑스, 벨기에, 프랑스어권 스위스의 일흔에서 아흔아홉. 빨간색: 프랑스와 다른 단어.", facts: s => { const n = M.NUMS[M.turn(s, 'nums', M.NUMS.length).k]; return [[`${n.v}`, n.w.join(' · ')]]; } },
  article: { text: "Atlas를 위해 쓴, 몬트리올에 도착하는 학생들을 위한 글: 첫 줄이 독자를 밝힙니다.", facts: () => [['audience', "공부하러 오는 학생들, tu로 부름"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Atlas를 위해 쓴 음성 보도의 두 관점과 둘이 공유하는 한 가지 점(빨간 연결선).", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["그들은 동의합니다", M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}: 시 전체. 파란색: 비, 빨간색: 마음.`, facts: () => [['tone', 'melancholy'], ['published', `${M.POEM.year}`]] },
  timeline: { text: "크리스마스 이브의 첫 순간부터 마지막 순간까지, 시간선 위의 하루 저녁.", facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: "반과거로 쓴 장면: 시작도 끝도 보이지 않은 채 진행 중이던 일.", facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.fr]) },
  events: { text: "복합과거로 쓴 사건: 완결되어 차례대로 일어난 일.", facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.fr]) },
  pcboard: { text: "복합과거: fêter는 avoir와, arriver는 être와 씁니다(과거분사가 주어와 일치).", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PC_AVOIR[k]} · ${M.PC_ETRE[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.fr.join(' ')}: 단어 그대로 “${d.lit}”.`, facts: () => [['means', d.means]] }])),
  wordboard: { text: "하나의 사물, 세 곳의 단어: 프랑스, 퀘벡, 벨기에.", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: "서둘러 입력한 문장을 규칙 하나씩 고친 모습.", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: "각 문단이 연결어로 시작하는 에세이.", facts: () => M.ESSAY.map(e => [e.part, e.fr]) },
  srcs: { text: "세 자료가 각각 뒷받침하는 주장에 연결되고 인용됩니다.", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `문화 비교: ${M.COMPARE.left}와(과) ${M.COMPARE.right}.`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
