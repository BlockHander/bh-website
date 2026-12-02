// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the flyer, the audio scripts) is written for
// Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "듣기") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const pct = M.SURVEY.rows.map(([k, v]) => `<tr><td lang="it">${k}</td><td>${v}%</td></tr>`).join('');

export const PAGES = [
  {
    kicker: "1장", title: "가족과 공동체", sub: "이탈리아어권, 그리고 이 과정이 작동하는 방식",
    body: `
      <p class="lede">AP 이탈리아어는 소통을 위한 과정입니다. 읽고 듣는 이탈리아어를 이해하고, 실제 장소의 실제 삶에 대해 내 뜻을 전하는 것입니다.</p>
      <p>이탈리아어는 ${M.OFFICIAL.length}개 국가(예: ${M.OFFICIAL.join(', ')})의 공용어입니다. 스위스에서는 4개 국어 가운데 하나로, 티치노와 그라우뷘덴의 이탈리아어 계곡들에서 쓰입니다. 이탈리아계 공동체가 오래전부터 살아온 슬로베니아와 크로아티아의 이스트리아에서는 공동 공용어이기도 합니다. 그리고 이탈리아어는 널리 퍼졌습니다. 1870년대부터 1970년대 사이에 이탈리아를 떠난 가족들이 이를 아르헨티나, 브라질, 미국, 캐나다, 호주로 가져갔습니다.</p>
      <p>그림은 이탈리아어권을 한 곳씩 밝힙니다. ${M.AREAS.map(a => it(a.it)).join(', ')}이며, ${M.MICRO.map(p => it(p.it)).join(' and ')}에는 파란 핀이 꽂혀 있습니다. 이탈리아 자체에는 ${M.REGIONS_IT}개의 주가 있으며, ${it("il Nord")}와 ${it("il Sud")}의 차이(음식, 억양, 일, 하루의 리듬까지)는 읽기 자료에 거듭 나오는 주제입니다.</p>
      <p>College Board는 이 과정을 3가지 <b>소통 방식</b>에 따라 구성합니다.</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>6개 단원은 문법 장이 아니라 주제입니다. ${M.UNITS.join(', ')}. 문법은 과제에 쓸모가 있는 곳에서 가르칩니다. 여기의 각 장은 주제 하나, 그 학습 목표, 과제 유형별 읽기와 오디오, 그리고 그 과제에 필요한 문법을 다룹니다.</p>
      <p>1단원이 묻는 것: ${it("Che cosa costituisce una famiglia nelle società di lingua italiana?")}(이탈리아어권 사회에서 무엇이 가족을 이룹니까?)와 ${it("Come vivono il mondo di oggi le famiglie e le comunità?")}(가족과 공동체는 오늘날의 세계를 어떻게 겪습니까?)</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 64, dist: 50 }, lit: 'r0', look: {}, scene: 'map',
    fig: "이탈리아어가 쓰이는 곳",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "산물, 관행, 관점", sub: "사람들이 만드는 것, 하는 일, 그리고 그 까닭",
    body: `
      <p class="lede">시험의 모든 문화 문항은 CED가 정확히 정의하는 세 단어로 귀결됩니다.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>(${it(p.it)}): ${p.def}.</li>`).join('')}</ul>
      <p>그림은 예 하나, ${it("il pranzo della domenica")}를 쌓아 올립니다. <b>산물</b>은 식사와 그 코스(파랑)로, 이탈리아식 식사가 지키는 순서대로입니다.</p>
      <table class="data">${M.COURSES.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p><b>관행</b>은 모임입니다. 조부모의 식탁에 아이들, 손주들, 흔히 이모와 고모, 사촌들까지 모여 커피가 끝난 뒤에도 오래 머무릅니다. 둘 아래에는 <b>관점</b>(빨강)이 있습니다. ${M.PPP[2].eg}.</p>
      <p>관점은 다른 둘이 서 있는 땅으로 그려집니다. 채점 지침이 그렇게 쓰기 때문입니다. 프로젝트 발표에서 문화 이해의 최고 점수는 산물이나 관행이 관점과 어떻게 이어지는지 설명하는 예가 필요합니다. 라자냐의 이름을 대는 것은 얻는 것이 적습니다. 일요일은 가족의 것이기에 점심이 오후 내내 이어진다고 설명해야 점수를 얻습니다.</p>
      <p>어떤 예든 스스로 시험해 보세요. 그것(산물), 습관(관행), 그리고 이 둘을 설명하는 믿음(관점)을 말해 보세요.</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "관점 위에 선 관행",
  },
  {
    kicker: '1.2 · the main idea', title: "중심 생각을 찾아 읽기", sub: "기사: 무엇에 관한 글이며, 왜 쓰였을까?",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose.</p>
      <p>Read this article, written for Atlas (the family is hypothetical):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (who lives where); sentence ${M.ARTICLE.main + 1}, lit red in the figure, says what the article is about: ${it(M.ARTICLE.lines[M.ARTICLE.main])} (Her parents stayed in Naples, but distance has not changed their bond: the family has simply found new ways to be together.) The sentences after it show those ways.</p>
      <p>Three habits for main-idea questions (${it("Qual è l’idea principale dell’articolo?")}, ${it("Qual è lo scopo dell’articolo?")}):</p>
      <ul>
        <li>Read the title and the first and last lines first. Here the title (${it("Lontani ma vicini")}, far yet close) and Giulia’s last words restate the main idea.</li>
        <li>A choice that is true of one sentence is a detail, not the main idea.</li>
        <li>Purpose verbs in the choices are a vocabulary of their own: ${it('informare')} (inform), ${it('convincere')} (persuade), ${it('criticare')}, ${it('promuovere')} (promote), ${it('confrontare')} (compare), ${it('descrivere')}.</li>
      </ul>
      <p>A regional note: ${it("tornare giù")} (to go back down) is how Italians who moved north speak of going home to the South, and ${it('salire')} (to go up) of the trip north.</p>`,
    cam: { target: [ST.read - 4.6, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "기사가 말하려는 문장",
  },
  {
    kicker: '1.3 · supporting details', title: "뒷받침하는 세부 사항", sub: "문제가 묻는 사실 찾기",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: each sentence that shows the main idea in practice. Detail questions usually begin ${it("Secondo l’articolo, …")} (According to the article) and hide the answer in different words:</p>
      <ul>
        <li>${it("Come resta in contatto Giulia con sua madre?")} The article says ${it("in videochiamata")}, every evening after dinner.</li>
        <li>${it("Che cosa riceve Giulia ogni mese?")} A parcel (${it("un pacco")}) from her father with pasta from Gragnano, coffee and, in December, homemade ${it('struffoli')}, the honeyed Neapolitan Christmas sweets.</li>
        <li>${it("Dove passa l’estate la famiglia?")} Three weeks at the aunt’s seaside house in Sorrento.</li>
      </ul>
      <p>Expect the paraphrase. A choice that repeats the article’s exact words is often a trap aimed at a different detail: ${it("tre settimane")} appears in the article, but about the summer, not about how often Giulia calls.</p>
      <p>Words worth knowing from this article: ${it("il legame")} (bond), ${it('trasferirsi')} (to move, to relocate), ${it('spedire')} (to send by post), ${it("fatto in casa")} (homemade), ${it("il napoletano")} (Neapolitan, the language of Naples and Campania, which the grandchildren pick up from their grandparents).</p>`,
    cam: { target: [ST.read - 4.6, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'article', look: {}, scene: 'read',
    fig: "그것을 보여 주는 세부 내용",
  },
  {
    kicker: '1.4 · promotional material', title: "홍보 자료", sub: "전단: 누구를 위한 것이며 무엇을 원하는가",
    body: `
      <p class="lede">홍보 자료는 4가지 읽기 문항 유형 가운데 하나로, 광고, 전단, 안내 책자, 무언가를 팔거나 초대하는 웹 페이지입니다.</p>
      <p>이 전단은 Atlas를 위해 쓴 것입니다(행사는 가상이고, 산 살바리오는 토리노에 실제로 있는 동네입니다).</p>
      ${passage(M.FLYER.lines)}
      <p>목적(빨강으로 밝혀짐)은 ${M.FLYER.purpose + 1}번째 줄에 있습니다. ${it(M.FLYER.lines[M.FLYER.purpose])} 이웃들을 초대해 가족 요리 한 가지를 가져와 길 한가운데 놓인 긴 식탁에서 함께 먹자는 것입니다. 명령형 ${it('porta')}와 ${it('siediti')}는 이탈리아 광고가 흔히 그러듯 독자에게 ${it('tu')}로 말을 겁니다.</p>
      <p>홍보 글은 짧은 줄에 세부 사항을 담고, 문항은 그것을 겨냥합니다. 언제(${it("domenica, dalle 12:30 alle 17:00")}), 얼마(${it('gratuita')}, 무료), 참가 방법(${it("prenotazione obbligatoria")}, 예약 필수, 9월 10일까지), 자리 수(${M.FLYER.seats}), 비가 오면 어떻게 하는지(${it("in caso di pioggia")}: 학교 체육관). 문항이 추론을 요구할 수도 있습니다. 예약 마감과 정해진 좌석 수는 둘 다 '일찍 예약하라'는 뜻입니다.</p>`,
    cam: { target: [ST.read + 4.6, 2.6, 0], az: 8, el: 8, dist: 20 }, lit: 'flyer', look: {}, scene: 'read',
    fig: "전단이 원하는 것",
  },
  {
    kicker: '1.5 · audio and chart', title: "음성과 도표", sub: "조사가 곁들여진 라디오 보도",
    body: `
      <p class="lede">오디오와 도표는 듣기 문항 유형으로, 도표를 읽은 다음 같은 주제의 오디오 자료를 듣고, 문항은 각각과 둘을 합친 것에 대해 묻습니다.</p>
      <p>도표(바리에 사는 3세 미만 자녀를 둔 ${M.SURVEY.n}가구에 대한 가상의 설문, 복수 응답 가능):</p>
      <table class="data"><tr><th lang="it">${M.SURVEY.title}</th><th>%</th></tr>${pct}</table>
      <p>이제 기자와 어머니가 나오는 보도입니다(Atlas를 위해 쓴 글).</p>
      ${say(M.REPORT, "보도 듣기", 'report')}
      <p>오디오가 도표로 무엇을 하는지 보세요. ${M.SURVEY.rows[0][1]}%를 말로 바꾸고(${it("sei famiglie su dieci")}, 10가구 중 6가구) 낮은 막대(그림의 빨강)를 짚습니다. ${it("meno di una famiglia su tre")}가 어린이집을 이용합니다(${M.SURVEY.rows[M.CHART_KEY][1]}%). 그러고 나서 어머니는 도표가 말하지 못하는 이유를 댑니다. ${it("pochi posti e costa troppo")}, 그리고 ${it("la nonna")}에 대한 신뢰입니다.</p>
      <p>완벽히 알아 둘 도표 어휘: ${it("la percentuale")}, ${it("la maggioranza")}, ${it("la metà")}(절반), ${it("un terzo")}, ${it('aumentare')}, ${it('diminuire')}(오르다, 내리다). 자료를 결합하는 문항(${it("Secondo il grafico e l’audio, …")})은 도표에서 숫자를, 목소리에서 설명을 원합니다.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 32 }, lit: 'key', look: {}, scene: 'chart',
    fig: "보도가 말하는 막대",
  },
  {
    kicker: '1.6 · agreement and articles', title: "일치", sub: "명사에서 바깥으로 퍼지는 성과 수",
    body: `
      <p class="lede">In Italian the noun decides, and the words around it agree. Use a variety of grammatical structures, and agreement is the one every sentence needs.</p>
      <p>The figure’s tiles each carry two studs, one for <b>gender</b> and one for <b>number</b>; a red stud is feminine or plural. Watch the noun (blue) change first, then the article, the adjective and the verb follow it, their endings in red:</p>
      <table class="data">${M.FORMS.map(f => `<tr><td lang="it">${f.words.join(' ')}</td><td>${f.g === 'f' ? 'feminine' : 'masculine'}, ${f.n === 'p' ? 'plural' : 'singular'}</td></tr>`).join('')}</table>
      <p>The definite article also depends on the sound that follows it:</p>
      <table class="data"><tr><th>singular</th><th>plural</th><th>before</th><th>example</th></tr>${M.ARTICLES.map(a => `<tr><td lang="it">${a.s}</td><td lang="it">${a.p}</td><td>${a.before} (${a.g === 'f' ? 'feminine' : 'masculine'})</td><td lang="it">${a.eg.join(' → ')}</td></tr>`).join('')}</table>
      <ul>
        <li>Most nouns and adjectives end in ${it("-o / -i")} (masculine) or ${it("-a / -e")} (feminine); those in ${it('-e')} have one plural, ${it('-i')}, for both: ${it("il padre, i padri; la madre, le madri")}.</li>
        <li>A <i>c</i> or <i>g</i> keeps its hard sound before ${it('-he')} in the feminine plural: ${it("simpatiche, amiche")}; the masculine often softens: ${it("simpatici, amici")}.</li>
        <li>A mixed group takes the masculine plural: ${it("i nonni")} can mean grandfather and grandmother.</li>
      </ul>`,
    cam: { target: [ST.agree, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'agree',
    fig: "명사가 바뀌면 그 주변 단어가 따라 바뀜",
  },
  {
    kicker: '1.7 · essere and avere', title: "Essere와 avere", sub: "이다와 가지다, 그리고 둘이 자리를 바꾸는 곳",
    body: `
      <p class="lede">${it("Essere")}(이다)와 ${it('avere')}(가지다)는 이탈리아어에서 가장 많이 쓰이는 두 동사이며, 둘 다 과거 시제를 만듭니다. 표는 현재 시제로 인칭별로 활용합니다.</p>
      <table class="data"><tr><th></th><th lang="it">essere</th><th lang="it">avere</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="it">${p}</td><td lang="it">${M.ESSERE[i]}</td><td lang="it">${M.AVERE[i]}</td></tr>`).join('')}</table>
      <p>영어가 'to be'라고 하는 곳에서 이탈리아어는 흔히 'to have'라고 합니다.</p>
      <table class="data">${M.USES.map(u => `<tr><td>${u.verb}: ${u.use}</td><td lang="it">${u.it}</td><td>${u.en}</td></tr>`).join('')}</table>
      <ul>
        <li>나이, 배고픔, 목마름, 추위, 더위, 두려움, 옳음: ${it("avere … anni, fame, sete, freddo, caldo, paura, ragione")}.</li>
        <li>${it('È')}(이다)에는 강세 표시가 붙고, ${it('e')}(그리고)에는 붙지 않습니다. ${it("Ho, hai, ha, hanno")}는 ${it('o')}(또는), ${it('ai')}(~에), ${it('a')}(~에게), ${it('anno')}(해)와 혼동되지 않도록 묵음 <i>h</i>를 유지합니다.</li>
        <li>대문자 L로 쓴 ${it("Lei")}는 격식 있는 '당신'이며, ${it('lui')}와 ${it('lei')}와 같은 동사를 취합니다: ${it("Lei è di Roma?")}(로마 출신이십니까?, 모르는 어른에게 하는 말).</li>
      </ul>`,
    cam: { target: [ST.board, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'conj', look: {}, scene: 'board',
    fig: "Essere와 avere, 인칭별로",
  },
  {
    kicker: '1.8 · family vocabulary', title: "가족 이름 붙이기", sub: "친척, 그리고 소유 형용사가 관사를 버리는 때",
    body: `
      <p class="lede">Use a variety of vocabulary. Family words are the first a unit on families needs, and Italian attaches a rule to them.</p>
      <p>The figure walks a red line from ${it('io')} (blue) to each relative in turn, naming each as the speaker would: ${M.WALK.map(k => it(M.TREE.find(t => t.key === k).mine)).join(', ')}.</p>
      <p>Italian possessives normally take the article (${it("la mia casa")}, my house), but with a <b>singular, unmodified</b> family noun the article drops: ${it("mia madre, mio padre, mia sorella")}. It comes back in these cases:</p>
      <table class="data">${M.ARTICLE_BACK.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>More family words, with two traps:</p>
      <table class="data">${M.MORE.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>${it("I parenti")} are all your relatives, a classic false friend. And ${it("il nipote")} covers both grandson and nephew: context tells which.</p>`,
    cam: { target: [ST.tree, 1, 0.4], az: 0, el: 40, dist: 32 }, lit: 'walk', look: {}, scene: 'tree',
    fig: "“io”에서 각 친척에게",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "좋아하는 것과 생각 말하기", sub: "piacere, 그리고 이와 같은 동사들",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first verb for it works backward from English.</p>
      <p>${it("Mi piace la festa")} means <i>I like the party</i>, but word for word it says <i>the party is pleasing to me</i>. The party is the subject, so the verb agrees with it, not with you. In the figure the thing liked (blue) becomes plural, and the verb (red) follows: ${M.PIACERE.map(g => `${it(g.words.join(' '))} (${g.en})`).join('; ')}.</p>
      <ul>
        <li>Who likes it goes in the pronoun: ${M.PRONOUNS.map(([a, b]) => `${it(a)} (${b})`).join(', ')}. With a name, use ${it('a')}: ${it("A mia nonna piace ballare")}.</li>
        <li>An infinitive counts as singular: ${it("Ci piace cucinare insieme")}.</li>
        <li>In the past ${it('piacere')} takes ${it('essere')} and agrees: ${it("Mi è piaciuta la festa; mi sono piaciuti i dolci")}.</li>
      </ul>
      <p>Openers for an opinion, from tastes to positions: ${M.OPINION.map(it).join(', ')}. On the speaking tasks, an opinion with a reason (${it('perché…')}) and an example is worth far more than the opinion alone.</p>
      ${one("Ai miei nonni piacciono le feste grandi, ma a me piacciono di più le cene tranquille.", "듣기: 대조가 있는 의견")}`,
    cam: { target: [ST.piacere, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'psentence', look: {}, scene: 'piacere',
    fig: "동사는 좋아하는 대상을 따릅니다",
  },
  {
    kicker: '1.10 · circumlocution', title: "낱말이 없을 때", sub: "우회 표현과 바꿔 말하기",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so this skill is how you keep talking.</p>
      <p>Circumlocution is saying what a thing is when you don’t know its name. In the figure, a speaker doesn’t know the Italian for <i>${M.GAP.missing}</i> (${it("il passeggino")}); a gap opens (red), and a description fills it (blue): ${it(`${M.GAP.before[0]} ${M.GAP.fill.join(' ')} ${M.GAP.before[1]}`)}</p>
      <p>Frames that work for almost anything:</p>
      <table class="data">${M.FRAMES.map(([a, b]) => `<tr><td lang="it">${a}</td><td>${b}</td></tr>`).join('')}</table>
      <p>The rubric rewards this. The presentation’s language-control row describes the strongest responses as ones that keep the meaning clear when they hit a gap, and the weakest as ones that fall back on English. An Italian description, even a clumsy one, keeps you in the language; an English word drops you out of it.</p>
      <p>Paraphrase is the same move for sentences: if you start a structure you can’t finish, restart with a simpler one (${it("Cioè, …")} or ${it("Volevo dire …")}).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 46 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "낱말이 있던 자리의 설명",
  },
  {
    kicker: '1.11 · pronunciation', title: "강세와 겹자음", sub: "목소리가 어디에 떨어지는지, 그리고 얼마나 오래 머무는지",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. Two habits do most of the work in Italian: the right stressed syllable and the double consonants.</p>
      <p>Italian has five written vowels, ${M.VOWELS.map(it).join(', ')}, each clear and steady, never gliding as English vowels do. Most words are stressed on the next-to-last syllable, and the spelling only marks stress when it falls on the <b>final</b> vowel (${it("città, perché, papà, caffè")}). The figure raises the stressed syllable of each word in turn:</p>
      <table class="data">${M.STRESS.map(w => `<tr><td lang="it">${w.syl.join('-')}</td><td>${w.why}</td><td>${one(w.word, "듣기")}</td></tr>`).join('')}</table>
      <p>A double consonant is held longer, and it changes the word:</p>
      <table class="data">${M.DOUBLES.map(([a, b, x, y]) => `<tr><td lang="it">${a}</td><td>${x}</td><td lang="it">${b}</td><td>${y}</td><td>${one(`${a}, ${b}`, "듣기")}</td></tr>`).join('')}</table>
      <p>A regional note: accents vary across Italy and Ticino (a northern <i>s</i> between vowels is voiced, a Tuscan <i>c</i> between vowels may soften to an <i>h</i>), and the exam’s voices come from many places. Comprehensible, not “perfect”, is the standard. On the essay, a missing accent on ${it('è')} or ${it('perché')} is a spelling error.</p>`,
    cam: { target: [ST.stress, 0.5, 0], az: 0, el: 52, dist: 32 }, lit: 'w3', look: {}, scene: 'stress',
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
        <li>Plan for the comparison. Question 3 asks for one outright: ${it("Nella mia comunità, invece, …")} (In my community, on the other hand).</li>
        <li>Fill the 40 seconds. A strong answer is four or five sentences.</li>
        <li>Correct yourself out loud when you hear a slip (${it("… scusa, volevo dire …")}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "간격을 가로지르는 질문",
  },
  {
    kicker: "시험 · 객관식", title: "객관식은 어떻게 짜였나", sub: "다섯 문제씩 11개 세트",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two sources and five questions about them, all in Italian.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, a word in context, the speaker’s attitude, and often one that asks you to go beyond the source: ${it("Quale domanda sarebbe appropriato fare a…?")} (what would be a good question to ask the speaker) or which title would suit a report on the same topic.</p>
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
  land: { text: "종이 부조로 만든 이탈리아와 이웃 나라들. 이탈리아어는 이탈리아, 산마리노, 바티칸 시국, 스위스에서 공용어이고, 이스트리아에서는 공동 공용어입니다.", facts: () => [["공용어인 곳", M.OFFICIAL.join(', ')], ["이탈리아의 주", `${M.REGIONS_IT}(${M.SPECIAL}는 특별 자치)`]] },
  ...Object.fromEntries(M.AREAS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.it}): ${r.note}.`, facts: () => [['lit', r.it]] }])),
  micro: { text: "산마리노와 바티칸 시국: 이탈리아어를 쓰는 두 나라로, 각각 이탈리아에 완전히 둘러싸여 있고 타일로 보여 주기에는 너무 작습니다.", facts: () => M.MICRO.map(p => [p.name, p.note]) },
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}(${p.it}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  article: { text: "Atlas를 위해 쓴 기사. 중심 생각은 1번째 문장이 아니라 2번째 문장이며, 그다음 문장들은 그것을 보여 주는 세부 사항입니다.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "중심 생각과 그 세부 사항" : p.main > 0.5 && p.back < 0.5 ? "중심 생각" : "아직 없음"]]; } },
  flyer: { text: "Atlas를 위해 쓴 전단: 홍보 자료. 목적을 밝힌 줄은 초대하고, 작은 줄들은 문제가 묻는 세부 내용을 담고 있습니다.", facts: () => [['places', `${M.FLYER.seats}`], ['cost', "gratuita(무료)"]] },
  chart: { text: `${M.SURVEY.n}가구에 대한 설문(가상): 부모가 일하는 동안 누가 어린아이들을 돌보는가. 복수 응답이 허용되어 막대의 합이 100%를 넘습니다.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "보도가 짚는 줄: 3가구 중 1가구 미만이 이용하는 어린이집(asilo nido).", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "오디오 자료: 기자와 어머니, Atlas를 위해 쓴 글.", facts: () => [['lines', `${M.REPORT.length}`]] },
  sentence: { text: "타일로 된 문장. 명사(파란색)가 성과 수를 정하고, 관사와 형용사는 둘 다, 동사는 수가 일치합니다. 돌기: 성, 그다음 수. 빨간색은 여성이거나 복수.", facts: s => { const t = M.turn(s, 'agree', M.FORMS.length); return [['now', M.FORMS[t.k].words.join(' ')]]; } },
  conj: { text: "현재 시제의 essere와 avere. avere는 영어가 'to be'라고 하는 나이, 배고픔, 목마름, 추위, 더위, 옳음도 나타냅니다.", facts: s => { const k = M.turn(s, 'board', 6).k; return [[M.PERSONS[k], `${M.ESSERE[k]} · ${M.AVERE[k]}`]]; } },
  family: { text: "3대 가족: 뒤쪽에 조부모, 그다음 그 자녀, 그다음 손주.", facts: () => [['people', `${M.TREE.length}`]] },
  walk: { text: "“io”에서 한 친척으로 가는 관계: 소유 형용사와 함께, 관사 없이, 단수 가족 명사.", facts: s => { const t = M.TREE.find(x => x.key === M.WALK[M.turn(s, 'tree', M.WALK.length).k]); return [[t.mine, t.en]]; } },
  psentence: { text: "piacere로 말하는 의견. 좋아하는 대상이 주어이며, 동사는 좋아하는 사람이 아니라 그것과 일치합니다(piace, piacciono).", facts: s => { const p = M.piacereU(M.U(s, 'piacere')); return [['now', M.PIACERE[p.follow > 0.5 && p.back < 0.5 ? 1 : 0].words.join(' ')]]; } },
  circ: { text: "돌려 말하기: 낱말이 있을 자리에 설명을 둔 채 문장이 이어진다.", facts: () => [['description', M.GAP.fill.join(' ')]] },
  missing: { text: `화자에게 없는 단어(“${M.GAP.missing}”). 영어로 바꾸면 점수를 잃고, 설명하면 점수를 지킵니다.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.STRESS.map((w, i) => [`w${i}`, { text: `${w.word}: ${w.syl.join('-')}.`, facts: () => [['stressed', w.syl[w.at]], ['rule', w.why]] }])),
  people: { text: "대화 상대(녹음)와 나. 각 질문은 두 번 들리고, 40초 동안 답한다.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "미리 본 적 없는 네 질문. 적어도 하나는 문화 비교를 요구한다.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "한 세트의 자료: 읽기 파트에서는 텍스트(기사, 차트, 문학 텍스트, 광고), 듣기 파트에서는 녹음.", facts: () => [["시험의 묶음", `${M.EXAM.sets}`]] },
  five: { text: "세트마다 5문항, 모두 이탈리아어이고 자료의 순서를 따릅니다.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
