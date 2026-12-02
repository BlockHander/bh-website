// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Collodi's opening of Pinocchio, quoted verbatim (source in model.js), all set inside lang="it" so
// translation leaves it alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "듣기") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (lines, who) => `<blockquote lang="it">${lines.join('<br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed();

export const PAGES = [
  {
    kicker: "3장", title: "예술과 창의성", sub: "공동체가 만드는 것과 그것이 말하는 것",
    body: `
      <p class="lede">3단원은 예술이 일상을 어떻게 빚는지, 한 문화의 관점을 어떻게 비추고 거기에 어떻게 도전하는지, 공동체가 예술을 어떻게 평가하는지, 예술이 역사를 어떻게 기록하는지를 묻습니다.</p>
      <p>그림은 이탈리아와 이탈리아계 스위스에 있는 예술 유산 여섯 곳을 표시합니다.</p>
      <ul>${M.SITES.map(s => `<li>${it(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>이 단원의 맥락은 건축, 예술 유산, 아름다움과 미학, 패션과 디자인, 문학, 시각 예술과 공연 예술입니다. CED의 이탈리아어로 쓰인 핵심 질문은 ${it("In che modo l’arte e la creatività influiscono sulla vita quotidiana?")}와 ${it("In che modo l’arte sfida e rispecchia le prospettive di una cultura?")}입니다.</p>
      <p>이 단원은 두 번 중요합니다. 읽기 기술(자료, 추세, 글의 짜임)은 객관식 전체에 걸쳐 쓰입니다. 말하기 기술(어체, 조사, 속도)은 프로젝트 발표의 채점 기준이 됩니다. 이 장은 발표 하나를 만들며 끝납니다.</p>`,
    cam: { target: [ST.map, 0, 0.6], az: 0, el: 64, dist: 62 }, lit: 'colosseo', look: {}, scene: 'map',
    fig: "예술 유산 여섯 곳",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "문화 산물로서의 악기", sub: "바이올린, 공방, 그리고 그것이 중요한 이유",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has; a musical instrument is art you can hold.</p>
      <p>The figure builds one example from Cremona, in Lombardy:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${it(p.it)}): ${p.eg}.</li>`).join('')}</ul>
      <p>Cremona’s workshops gave the world the violins of the Amati family and of Antonio Stradivari, and the city still has dozens of makers (${it('liutai')}) working by hand. In ${M.VIOLIN.year} UNESCO added ${it("il saper fare liutario di Cremona")}, the traditional violin craftsmanship of Cremona, to its list of the intangible cultural heritage of humanity. That listing is evidence of a perspective: the knowledge in the makers’ hands is treated as something to protect, not only the instruments they make.</p>
      <p>This is the move the presentation rubric rewards. ‘The violin is made of wood’ describes a product. ‘Makers train apprentices in the workshop for years’ adds a practice. ‘The craft was listed as heritage, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("A Cremona i liutai costruiscono ancora i violini a mano, come nelle botteghe di Stradivari.", "듣기: 크레모나에 관한 한 문장")}`,
    cam: { target: [ST.ppp, 1.4, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "관점 위에 서 있는 악기",
  },
  {
    kicker: '3.2 · data points', title: "자료 읽기", sub: "차트와 그것을 이야기하는 보고서",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="it">${M.SURVEY.title}</th><th>%</th></tr>${M.SURVEY.rows.map(([k, v]) => `<tr><td lang="it">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas):</p>
      ${say(M.REPORT, "보도 듣기", 'report')}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${it("Quale percentuale di giovani ascolta il rock?")} (${M.SURVEY.rows[2][1]}%).</li>
        <li><b>A comparison</b>: the report says pop and rap are ${it("quasi alla pari")}, and the chart shows why: ${M.SURVEY.rows[0][1]}% against ${M.SURVEY.rows[1][1]}%, a gap of ${M.SURVEY.rows[0][1] - M.SURVEY.rows[1][1]} points.</li>
        <li><b>What the numbers don’t say</b>: the chart puts opera (red) at ${M.SURVEY.rows[M.CHART_KEY][1]}%; only the voice tells you young people know it through their families. A question that asks about both sources wants both halves.</li>
      </ul>
      <p>Respondents could choose more than one genre, so the bars add to more than 100%: read each as a share of all those asked. (Opera is no small thing in Italy: in 2023 UNESCO listed the practice of opera singing in Italy as intangible heritage.)</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "보도가 말하는 막대",
  },
  {
    kicker: '3.3 · patterns and trends', title: "패턴과 추세", sub: "무엇이 바뀌는지, 그리고 언제 방향이 바뀌는지",
    body: `
      <p class="lede">추세는 많은 자료점이 함께 가리키는 방향입니다. 추세 문항은 어느 쪽으로, 언제 바뀌었는지, 얼마나 변했는지를 묻습니다.</p>
      <p>그림은 한 시립 박물관의 6년간 방문자 수를 천 명 단위로 보여 줍니다(가상의 자료).</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>전환점이 있는 이야기로 읽으세요. 방문자는 ${T.years[lo]}에 ${T.v[0]}천 명에서 ${T.v[lo]}천 명으로 줄었고(빨강), 그 뒤로 해마다 늘어 ${T.years[up]}에 ${T.years[0]}의 수준을 넘어섰습니다.</p>
      <p>추세를 나타내는 이탈리아어는 묶어서 익혀 둘 만합니다.</p>
      <ul>
        <li>${it("aumentare, salire, crescere")} (오르다), ${it("diminuire, scendere, calare")} (내리다), ${it("rimanere stabile")} (유지되다).</li>
        <li>${it("raggiungere il punto più alto / più basso")} (정점에 이르다 / 바닥을 치다), ${it('superare')} (넘어서다), ${it('riprendersi')} (회복하다).</li>
        <li>${it("il doppio, la metà, un terzo")}, ${it("del 20%")} (20% 만큼), ${it("sette su dieci")} (열 중 일곱).</li>
      </ul>
      <p>전형적인 선택지: ${it("Il numero dei visitatori si è ripreso e ha superato il livello precedente.")} 여기서는 참입니다. 함정은 ${it("è diminuito costantemente")} (한 번만 줄었습니다)와 ${it("è rimasto stabile")} (한 번도 그러지 않았습니다)입니다.</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: "하락, 그리고 회복",
  },
  {
    kicker: '3.4 · how an article is organized', title: "기사가 짜이는 방식", sub: "도입, 배경, 전개, 목소리, 결론",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Questions ask ${it("Come è organizzato l’articolo?")} or ${it("Qual è la funzione della terza frase?")}</p>
      <p>An article written for Atlas (the mural and Marta are hypothetical; Orgosolo is real):</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="it">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps sideways to Orgosolo, a town in the mountains of Sardinia whose house walls have carried murals since the late 1960s, telling the town’s history and its struggles. Its function is not to teach you about Sardinia; it gives the new mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${it("prima… poi… infine")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 32 }, lit: 'article', look: {}, scene: 'article',
    fig: "각 문장과 그 역할",
  },
  {
    kicker: '3.5 · literary text', title: "문학 텍스트", sub: "콜로디와 시작 부분의 짜임",
    body: `
      <p class="lede">문학 텍스트는 읽기 문항 유형의 하나로, 시, 이야기, 장면이 나옵니다. 문항은 그것이 무슨 뜻인지, 어떻게 짜였는지를 묻습니다.</p>
      ${verse(M.POEM.lines, M.POEM.who)}
      <p>(“옛날 옛적에… ‘왕이었어요!’ 어린 독자들은 곧바로 말하겠지요. 아니에요, 얘들아, 틀렸어요. 옛날 옛적에 나무토막이 하나 있었어요. 좋은 나무가 아니라, 겨울에 난로와 벽난로에 넣어 불을 붙이고 방을 따뜻하게 하는 장작더미의 평범한 통나무였어요.”)</p>
      ${say(M.POEM.lines.slice(0, 3).map(l => ['A', l.replace(/^— /, '')]), "시작 부분 듣기", 'lecture')}
      <p>카를로 콜로디(피렌체 출신 카를로 로렌치니의 필명)는 1883년에 <i>피노키오</i>를 책으로 펴냈습니다. 첫 줄은 그림에 단계로 그려진 <b>반전</b>으로 짜여 있습니다. 동화의 정형구 ${it("C’era una volta")}가 기대를 세우고(파랑), 상상 속 독자들이 그것을 왕으로 채우고, 화자가 그것을 뒤집습니다(빨강). 왕이 아니라 나무토막, 그것도 평범한 나무토막입니다.</p>
      <p>이런 글에 나오는 문항은 다음과 같습니다.</p>
      <ul>
        <li>${it("Che cosa si aspettano i lettori all’inizio?")} 왕이 나오는 동화의 시작입니다.</li>
        <li>${it("Qual è l’effetto della frase «No, ragazzi, avete sbagliato»?")} 독자를 놀라게 하고, 화자를 아이들에게 곧바로 말을 거는 장난기 있는 목소리로 만듭니다.</li>
        <li>문학 어휘: ${it("il narratore")}, ${it("il racconto")}, ${it("il tono")}, ${it("la metafora")}, ${it("il verso")} (시의 한 행), ${it("la strofa")} (연).</li>
      </ul>`,
    cam: { target: [ST.poem + 1, 2.3, 0], az: -6, el: 8, dist: 30 }, lit: 'climb', look: {}, scene: 'poem',
    fig: "기대, 그리고 반전",
  },
  {
    kicker: '3.6 · promotional material', title: "포스터", sub: "표제, 세부 사항, 행동 촉구",
    body: `
      <p class="lede">홍보물은 사람을 움직이게 하려고 만듭니다. 구조는 거의 언제나 같습니다. 눈길을 끄는 표제, 알려 주는 세부 사항, 행동을 부르는 문구입니다.</p>
      <p>Atlas를 위해 쓴 포스터입니다(축제는 가상입니다).</p>
      ${passage(M.POSTER.lines)}
      <p>표제(파랑)는 행사를 알리고, 3번째부터 5번째 줄은 독자에게 필요한 정보(언제, 어디서, 얼마, 어린이를 위한 것)이며, ${M.POSTER.call + 1}번째 줄(빨강)은 행동을 부르는 문구 ${it(M.POSTER.lines[M.POSTER.call])}입니다. 비격식 ${it('tu')} (${it("Suoni…? Iscriviti!")})에 주목하세요. 포스터는 이웃에게 친구처럼 말합니다.</p>
      <p>포스터에 관한 문항은 대상(${it("A chi si rivolge?")}: 동네의 음악가와 가족들), 목적, 세부 사항, 추론을 묻습니다. ${it("fino a esaurimento posti")} (자리가 다 찰 때까지)은 일찍 도착하는 것이 현명하다는 것을 암시합니다.</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "포스터가 하라고 하는 것",
  },
  {
    kicker: '3.7 · relative pronouns', title: "che로 생각 잇기", sub: "응집 수단으로서의 관계대명사",
    body: `
      <p class="lede">Use cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${it(M.REL.a)} ${it(M.REL.b)} In the figure the repeated ${it("아르테미시아 젠틸레스키")} (red) gives way to ${it('che')} (red), and the second sentence becomes a clause (blue) inside the first:</p>
      <p>${it(M.REL.joined.join(' '))}</p>
      <p>(The verbs are in the ${it("passato remoto")}, the tense of history and biography: ${it('nacque')}, was born; ${it('dipinse')}, painted.)</p>
      <table class="data">${M.RELATIVES.map(([r, e, x]) => `<tr><td lang="it">${r}</td><td>${e}</td><td lang="it">${x}</td></tr>`).join('')}</table>
      <ul>
        <li>${it("Che")} covers most cases, people and things alike, but never after a preposition: there Italian uses ${it('cui')} (${it("la città in cui vivo")}, ${it("l’amico a cui scrivo")}).</li>
        <li>${it("Quello che")} or ${it("ciò che")} refers to an idea, not a noun: ${it("Quello che mi ha sorpreso è il colore.")}</li>
        <li>In ${it("il cui")} the article agrees with what is owned, not with the owner: ${it("un artista le cui opere")}.</li>
      </ul>
      <p>The rubric’s organization row names relative pronouns among the cohesive devices that make a response easy to follow; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.4], az: 0, el: 46, dist: 66 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "두 문장이 하나가 되다",
  },
  {
    kicker: '3.8 · transitions', title: "연결 표현", sub: "듣는 사람에게 어디로 가는지 알려 주는 말",
    body: `
      <p class="lede">전환어는 이정표입니다. 하나하나가 다음 생각이 앞의 생각과 어떤 관계인지를 청중에게 알려 줍니다. 판은 이것들을 역할별로, 한 줄에 한 가지씩 묶어 둡니다.</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="it">${t.it.join(', ')}</td></tr>`).join('')}</table>
      <p>주의할 점이 둘 있습니다.</p>
      <ul>
        <li>${it("Anche se")}는 한 문장 안에서 절을 잇습니다(${it("Anche se è caro, ne vale la pena.")}). ${it('tuttavia')}는 보통 마침표나 세미콜론 뒤에서 새 문장을 시작합니다.</li>
        <li>${it("Poiché")}는 이유를 말하고, ${it('perciò')}와 ${it('quindi')}는 그 뒤에 오는 결과를 말합니다.</li>
      </ul>
      <p>발표에서는 말의 구조를 잡는 전환어를 더하세요. ${it("Prima di tutto…")}, ${it("Un altro fattore importante è…")}, ${it('Infine…')}, ${it("Per concludere…")}. 소리 내어 말할 때 이것들은 글에서 문단이 하는 일을 합니다.</p>
      ${one("Prima di tutto, la musica riflette la storia della comunità. Inoltre, unisce diverse generazioni. Tuttavia, oggi deve competere con altri generi.", "들어 보기: 말하기 속의 연결어")}`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: "역할별 연결어",
  },
  {
    kicker: '3.9 · comparisons', title: "비교하기", sub: "più, meno, come",
    body: `
      <p class="lede">비교는 예술을 설명하는 문법입니다. 이 건물과 저 양식, 그리고 그때와 지금입니다.</p>
      <p>그림에서 대성당(파랑)은 박물관 옆에서 높이가 바뀌고, 빨간 선은 박물관의 높이를 나타냅니다.</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="it">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>우등 비교: 명사나 대명사 앞의 ${it("più / meno + 형용사 + di")}는 관사와 합쳐지고(${it("del duomo, della chiesa")}), 형용사, 동사, 구 두 개를 비교할 때는 ${it('che')}를 씁니다(${it("più bello che utile")}, ${it("più a Roma che a Milano")}).</li>
        <li>동등 비교: ${it('come')} 또는 ${it("tanto … quanto")}: ${it("alto come il duomo")}, ${it("tanto alto quanto il duomo")}.</li>
        <li>최상급: ${it("il / la / i / le + più + 형용사 + di")}: ${it("l’opera più famosa del museo")}.</li>
        <li>규칙형 옆의 불규칙형 네 가지: ${M.IRREG.map(([a, b, c]) => `${it(a)} → ${it(b)}, ${it(c)}`).join('; ')}. 부사에는 ${it("bene → meglio")}, ${it("male → peggio")}.</li>
      </ul>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "더 큰, 같은 크기의, 덜 큰",
  },
  {
    kicker: '3.10 · register', title: "레지스터", sub: "친구에게, 또는 심사위원단에게",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a panel.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="it">${r.it}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.it, `들어 보기: ${r.who}`)).join(' ')}
      <p>The verbs, the pronouns and the vocabulary all move together. To one listener you would choose between ${it('tu')} and ${it("Lei")}; to a group, ${it('voi')} serves friends and a formal audience alike, and the formality is carried by the greeting and the words around it.</p>
      <p>Your Project Presentation is a formal talk to an audience: open with ${it("Buongiorno")} or ${it("Oggi vi presento…")}, not ${it("Ciao ragazzi!")} Avoid slang and fillers (${it("tipo, cioè, boh")}); the delivery row of the rubric lists filler words among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "간격이 어투입니다",
  },
  {
    kicker: '3.11 · research strategies', title: "프로젝트 조사하기", sub: "출처에서 요인으로",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project gives you a packet of 6–8 source materials in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic: ${it(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="it">${s}</td><td lang="it">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘Italy’, but Naples and its song, Sardinia and its choirs, or Ticino, or Italian Americans in one city.</li>
        <li><b>Pick three factors</b> the prompt can be explained by, and look for one specific example of each.</li>
        <li><b>Keep sources in Italian and note them</b> (${it("Secondo un articolo di…")}): you are asked to reference sources appropriately, and the presentation rubric wants examples drawn from research, not from general knowledge.</li>
        <li><b>For each example, ask why</b>: the perspective behind the product or practice.</li>
      </ul>
      <p>Your Personalized Project Reference, an outline you submit by April 30, is the only thing you may look at while you present.</p>`,
    cam: { target: [ST.research, 1.6, 0], az: 0, el: 22, dist: 42 }, lit: 'sources', look: {}, scene: 'research',
    fig: "요인에 묶인 각 출처",
  },
  {
    kicker: '3.12 · the Project Presentation', title: "프로젝트 발표", sub: `준비 ${M.PRES.prep}분, 말하기 ${M.PRES.talk}분`,
    body: `
      <p class="lede">Question 1 of the exam, ${M.PRES.weight} of your score: ${M.PRES.prep} minutes to prepare and ${M.PRES.talk} to present what you learned, explaining at least ${M.PRES.factors} factors, with your Personalized Project Reference in front of you.</p>
      <p>The figure deals the presentation out in the order you speak it:</p>
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="it">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${it("il patrimonio")}, ${it("la tradizione orale")}, ${it("mi viene la pelle d’oca")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Buongiorno. Oggi vi presento come la canzone napoletana esprime l’identità di una comunità. Parlerò di tre fattori: gli strumenti, i testi delle canzoni e le feste.", "들어 보기: 도입부")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "말하는 순서대로 다섯 부분",
  },
  {
    kicker: '3.13 · rate and intonation', title: "속도와 억양", sub: "평서문이 의문문이 되는 방식",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points, and fluency 2 of the Q&amp;A’s.</p>
      <p>In Italian a yes/no question has exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${it(M.TONE.forms[0])} falls at the end; ${it(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "들어 보기: 의문문" : "들어 보기: 평서문")).join(' ')}
      <ul>
        <li>Questions with a question word (${it("Dove…? Perché…?")}) usually fall, like statements.</li>
        <li>The tune is regional. In much of the South, in Naples or Bari, a yes/no question often climbs to a peak and then falls at the end: listen to the whole contour, not only the last syllable.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
        <li><b>Double consonants</b> are held a little longer (${it('anno')}, not ${it('ano')}); in a calm pace you have time to say them.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 38 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "음절마다의 음높이",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "종이 부조로 만든 이탈리아와 이탈리아계 스위스.", facts: () => [["표시된 장소", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}(${p.it}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one genre could be chosen, so the bars add to more than 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "오페라: 아래에서 두 번째로 낮은 막대로, 보도문은 이를 가족의 기억으로 설명합니다.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "오디오 자료: 기자와 젊은 청취자, Atlas를 위해 쓴 글.", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "추세가 꺾이는 해: 가장 낮은 지점, 그 뒤로는 해마다 오릅니다.", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["다시 위로 " + T.years[0], String(T.years[up])]] },
  article: { text: "Atlas를 위해 쓴 기사를 문장별로: 각 문장이 하는 일.", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "콜로디, 피노키오의 시작 부분: 동화의 정형구, 짐작, 그리고 반전.", facts: () => [['lines', `${M.POEM.lines.length}`], ['device', "기대와 반전"]] },
  climb: { text: "반전: 두 줄은 왕에 대한 기대를 쌓고(파랑), 다음 두 줄은 나무토막을 내놓습니다(빨강).", facts: s => [["보이는 줄", `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.lines.length}`]] },
  poster: { text: "Atlas를 위해 쓴 포스터: 표제, 세부 사항, 행동 촉구.", facts: () => [["행동 촉구", M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: "관계절이 있는 한 문장: che가 되풀이된 주어를 대신합니다.", facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: "두 번째 문장. 그 주어가 첫 번째 문장의 주어와 같으므로 관계절이 될 수 있습니다.", facts: () => [['', M.REL.b]] },
  transitions: { text: "역할별로 묶은 연결어.", facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.it.join(', ')]]; } },
  towers: { text: "가상의 박물관(왼쪽)과 대성당(오른쪽).", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "박물관의 높이를 옮겨 옴: 그보다 높으면 più alto, 같으면 alto come, 낮으면 meno alto.", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "거리로서의 어체: 친구에게는 tu, 심사단에게는 격식 있는 voi.", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.it]]; } },
  sources: { text: `연습 주제를 위한 조사: ${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `다섯 부분으로 된 발표: ${M.PRES.talk}분, 적어도 ${M.PRES.factors}개의 요인.`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "같은 단어로 이루어진 평서문과 의문문: 마지막 음절의 음높이만 다릅니다.", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};
