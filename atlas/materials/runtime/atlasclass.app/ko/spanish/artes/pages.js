// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the article, the poster, the audio scripts) is written
// for Atlas, except Bécquer's poems, quoted verbatim (source in model.js), all set inside lang="es" so translation
// leaves it alone, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "듣기") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = (lines, who) => `<blockquote lang="es">${lines.join('<br>')}<cite>${who}</cite></blockquote>`;
const T = M.TREND, lo = M.lowest(), up = M.passed();

export const PAGES = [
  {
    kicker: "3장", title: "예술과 창의성", sub: "공동체가 만드는 것과 그것이 말하는 것",
    body: `
      <p class="lede">3단원은 예술이 일상을 어떻게 빚는지, 한 문화의 관점을 어떻게 반영하고 도전하는지, 역사를 어떻게 기록하는지 묻는다.</p>
      <p>그림은 스페인어권 세계 곳곳의 예술 유산 다섯 곳을 표시한다:</p>
      <ul>${M.SITES.map(s => `<li>${es(s.name)} (${s.where}): ${s.what}.</li>`).join('')}</ul>
      <p>이 단원의 맥락은 건축, 예술 유산, 아름다움과 미학, 패션과 디자인, 문학, 시각·공연 예술이다. CED의 스페인어로 된 핵심 질문은 ${es("¿Qué impacto tienen el arte y la creatividad en la vida diaria?")}와 ${es("¿De qué manera el arte desafía y refleja las perspectivas culturales?")}이다.</p>
      <p>이 단원은 두 번 중요하다. 읽기 기술(자료, 추세, 글의 구성)은 객관식 전체에 걸쳐 쓰인다. 그리고 2026–27학년도 College Board의 과정 프로젝트가 음악을 렌즈로 이 단원을 활용한다: 시험 날 하는 프로젝트 발표는 이 장에서 준비한다.</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'alhambra', look: {}, scene: 'map',
    fig: "예술 유산이 있는 다섯 곳",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "문화 산물로서의 악기", sub: "카혼, 페냐, 그리고 그것이 중요한 이유",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art is the clearest product a culture has, and music the one this year’s project asks about.</p>
      <p>The figure builds one example from Peru:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${es(p.es)}): ${p.eg}.</li>`).join('')}</ul>
      <p>The cajón was developed by Afro-Peruvian musicians on Peru’s coast. In ${M.CAJON.year} Peru’s Instituto Nacional de Cultura declared it ${es("Patrimonio Cultural de la Nación")}. That declaration is evidence of a perspective: a state saying that this music, long associated with one community, belongs to the whole country’s heritage.</p>
      <p>This is the move the presentation rubric rewards. ‘The cajón is a wooden box’ describes a product. ‘Peruvians play it at a peña, where music, food and dance are shared’ adds a practice. ‘It was declared national heritage, which shows that…’ explains a perspective, and only that earns the top of the cultural-understanding row.</p>
      ${one("El cajón nació en la costa del Perú, y hoy se toca en peñas de todo el país.", "듣기: 카혼에 관한 한 문장")}`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "관점 위에 서 있는 악기",
  },
  {
    kicker: '3.2 · data points', title: "자료 읽기", sub: "차트와 그것을 이야기하는 보고서",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Charts appear in two exam task types: Audio and Chart (listening) and Article and Chart (reading).</p>
      <p>The chart, from ${M.SURVEY.place}:</p>
      <table class="data"><tr><th lang="es">${M.SURVEY.title}</th><th>%</th></tr>${M.SURVEY.rows.map(([k, v]) => `<tr><td lang="es">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>And the report (written for Atlas; voices from Spain):</p>
      ${say(M.REPORT, "보도 듣기", 'report')}
      <p>Data questions test three things:</p>
      <ul>
        <li><b>A single value</b>: ${es("¿Qué porcentaje de jóvenes escucha rock?")} (${M.SURVEY.rows[2][1]}%).</li>
        <li><b>A comparison</b>: the report says pop and reggaeton are ${es("casi empatados")}, and the chart shows why: ${M.SURVEY.rows[0][1]}% against ${M.SURVEY.rows[1][1]}%, a gap of ${M.SURVEY.rows[0][1] - M.SURVEY.rows[1][1]} points.</li>
        <li><b>What the numbers don’t say</b>: the chart puts flamenco (red) at ${M.SURVEY.rows[M.CHART_KEY][1]}%; only the voice tells you young people know it through their families. A question that asks about both sources wants both halves.</li>
      </ul>
      <p>Respondents could choose more than one genre, so the bars add to more than 100%: read each as a share of all those asked.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "보도가 말하는 막대",
  },
  {
    kicker: '3.3 · patterns and trends', title: "패턴과 추세", sub: "무엇이 바뀌는지, 그리고 언제 방향이 바뀌는지",
    body: `
      <p class="lede">추세는 많은 데이터 포인트가 함께 가리키는 방향이다. 추세 문제는 어느 쪽인지, 언제 바뀌었는지, 얼마나 바뀌었는지를 묻는다.</p>
      <p>그림은 한 도시 박물관의 6년치 방문객을 천 명 단위로 보여 준다(가상):</p>
      <table class="data"><tr>${T.years.map(y => `<th>${y}</th>`).join('')}</tr><tr>${T.v.map(v => `<td>${v}</td>`).join('')}</tr></table>
      <p>반전이 있는 이야기로 읽는다. 방문객은 ${T.years[lo]}에 ${T.v[0]}천 명에서 ${T.v[lo]}천 명으로 줄었고(빨강), 그 뒤로 해마다 늘어 ${T.years[up]}에 ${T.years[0]} 수준을 넘어섰다.</p>
      <p>추세를 나타내는 스페인어는 한 묶음으로 익혀 둘 만하다:</p>
      <ul>
        <li>${es("aumentar, subir, crecer")} (오르다); ${es("disminuir, bajar, caer")} (내리다); ${es("mantenerse estable")} (유지되다).</li>
        <li>${es("alcanzar su punto más alto / más bajo")} (정점을 찍다 / 바닥을 치다); ${es('superar')} (넘어서다); ${es('recuperarse')} (회복하다).</li>
        <li>${es("el doble, la mitad, un tercio")}; ${es("en un 20 %")} (20%); ${es("de cada diez, siete")}.</li>
      </ul>
      <p>전형적인 선택지: ${es("El número de visitantes se recuperó y superó el nivel anterior.")} 여기서는 참이다. 함정은 이렇다: ${es("disminuyó de forma constante")} (한 번만 줄었다)와 ${es("se mantuvo estable")} (그런 적이 없다).</p>`,
    cam: { target: [ST.trend, 2.4, 0], az: -10, el: 16, dist: 42 }, lit: 'low', look: {}, scene: 'trend',
    fig: "하락, 그리고 회복",
  },
  {
    kicker: '3.4 · how an article is organized', title: "기사가 짜이는 방식", sub: "도입, 배경, 전개, 목소리, 결론",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Questions ask ${es("¿Cómo está organizado el artículo?")} or ${es("¿Qué función tiene el tercer párrafo?")}</p>
      <p>An article written for Atlas (the neighborhood and Marta are hypothetical; the muralists are real):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The figure lights each sentence with its job:</p>
      <table class="data">${M.ARTICLE.roles.map(([r, e], i) => `<tr><td>${i + 1}</td><td lang="es">${r}</td><td>${e}</td></tr>`).join('')}</table>
      <p>Sentence 3 is the one questions like to ask about. It steps back in time to Mexican muralism of the 1920s, when Rivera, Orozco and Siqueiros painted public walls so that ‘todo el pueblo pudiera ver su propia historia’. Its function is not to tell you about Rivera; it gives the San Juan mural a tradition to belong to.</p>
      <p>Common structures to recognize: chronological (${es("primero… después… finalmente")}), problem and solution, comparison, cause and effect, and the one here, a before-and-after framed by background and a voice.</p>`,
    cam: { target: [ST.article - 0.5, 2.8, 0], az: -6, el: 8, dist: 30 }, lit: 'article', look: {}, scene: 'article',
    fig: "각 문장과 그 역할",
  },
  {
    kicker: '3.5 · literary text', title: "문학 텍스트", sub: "베케르, 그리고 시의 짜임",
    body: `
      <p class="lede">문학 텍스트는 읽기 문제 유형이다: 시, 이야기, 장면. 문제는 그것이 무슨 뜻인지, 어떻게 짜여 있는지를 묻는다.</p>
      ${verse(M.POEM.lines, M.POEM.who)}
      <p>(“눈길 하나에 세계를, 미소 하나에 천국을, 입맞춤 하나에는 … 입맞춤 하나에 무엇을 드려야 할지 모르겠어요!”)</p>
      ${say(M.POEM.lines.map(l => ['A', l]), "시 듣기", 'lecture')}
      <p>구조는 <b>점층법</b>이며, 그림에서는 계단으로 그려진다: 각 행은 더 큰 선물에 더 많은 것을 내놓는다(눈길 하나에 세계, 미소 하나에 천국). 처음 두 행은 완벽하게 평행하다(파랑). 세 번째 행은 같게 시작했다가 끊어진다(빨강): 입맞춤에 걸맞을 만큼 큰 값은 없으며, 시는 스스로 자기 틀을 버림으로써 그렇게 말한다.</p>
      <p>이런 시에 관한 문제:</p>
      <ul>
        <li>${es("¿Qué recurso usa el poeta en los dos primeros versos?")} 병렬(${es('paralelismo')}).</li>
        <li>${es("¿Qué efecto tiene la ruptura del tercer verso?")} 틀에 담기에 너무 큰 감정을 보여 준다.</li>
        <li>문학 어휘: ${es("el verso")}(행), ${es("la estrofa")}(연), ${es("el tono")}, ${es("la metáfora")}, ${es("la exclamación")}.</li>
      </ul>`,
    cam: { target: [ST.poem + 1, 2.3, 0], az: -6, el: 8, dist: 30 }, lit: 'climb', look: {}, scene: 'poem',
    fig: "앞의 것보다 큰 선물",
  },
  {
    kicker: '3.6 · promotional material', title: "포스터", sub: "표제, 세부 사항, 행동 촉구",
    body: `
      <p class="lede">홍보물은 읽는 사람이 무언가 하게 만들려고 짠다. 구조는 거의 언제나 같다: 눈길을 끄는 제목, 알려 주는 세부 사항, 행동을 촉구하는 문구.</p>
      <p>Atlas를 위해 쓴 포스터(축제는 가상이다):</p>
      ${passage(M.POSTER.lines)}
      <p>제목(파랑)은 행사를 알리고, 3행에서 5행까지는 독자에게 필요한 정보(언제, 어디서, 얼마, 어린이는 무엇)이며, ${M.POSTER.call + 1}행(빨강)은 행동을 촉구하는 문구다: ${es(M.POSTER.lines[M.POSTER.call])} 편한 ${es('tú')}(${es("¿Tocas…? ¡Inscríbete!")})에 주목하자: 포스터는 이웃에게 친구처럼 말한다.</p>
      <p>포스터에 관한 문제는 청중(${es("¿A quién se dirige?")}: 동네의 음악가와 가족), 목적, 세부 사항, 추론을 묻는다: ${es("hasta completar el aforo")}(가득 찰 때까지)는 일찍 도착하는 것이 현명함을 시사한다.</p>`,
    cam: { target: [ST.poster, 2.8, 0], az: 6, el: 8, dist: 26 }, lit: 'poster', look: {}, scene: 'poster',
    fig: "포스터가 하라고 하는 것",
  },
  {
    kicker: '3.7 · relative pronouns', title: "que로 생각 잇기", sub: "응집 수단으로서의 관계대명사",
    body: `
      <p class="lede">Use cohesive devices, and the CED names relative pronouns first. They let one sentence carry two ideas.</p>
      <p>Two short sentences repeat their subject: ${es(M.REL.a)} ${es(M.REL.b)} In the figure the repeated ${es("프리다 칼로")} (red) gives way to ${es('que')} (red), and the second sentence becomes a clause (blue) inside the first:</p>
      <p>${es(M.REL.joined.join(' '))}</p>
      <table class="data">${M.RELATIVES.map(([r, e, x]) => `<tr><td lang="es">${r}</td><td>${e}</td><td lang="es">${x}</td></tr>`).join('')}</table>
      <ul>
        <li>${es("Que")} covers most cases, people and things alike. After a preposition, people take ${es('quien')}: ${es("la artista de quien te hablé")}.</li>
        <li>${es("Lo que")} refers to an idea, not a noun: ${es("Lo que me sorprendió fue el color.")}</li>
        <li>${es("Cuyo")} agrees with what is owned, not with the owner: ${es("un pintor cuyas obras")}.</li>
      </ul>
      <p>The rubric’s organization row names relative pronouns among the cohesive devices that make a response easy to follow; a presentation of short, unjoined sentences sounds like a list.</p>`,
    cam: { target: [ST.rel, 0.6, -0.4], az: 0, el: 46, dist: 50 }, lit: 'joined', look: {}, scene: 'rel',
    fig: "두 문장이 하나가 되다",
  },
  {
    kicker: '3.8 · transitions', title: "연결 표현", sub: "듣는 사람에게 어디로 가는지 알려 주는 말",
    body: `
      <p class="lede">연결 표현은 이정표다: 각각 다음 생각이 앞선 생각과 어떻게 이어지는지 듣는 사람에게 알려 준다. 판은 이를 역할별로, 한 줄에 한 역할씩 묶는다.</p>
      <table class="data">${M.TRANS.map(t => `<tr><td>${t.job}</td><td lang="es">${t.es.join(', ')}</td></tr>`).join('')}</table>
      <p>주의할 점 둘:</p>
      <ul>
        <li>${es("Aunque")}는 문장 안에서 절을 잇고(${es("Aunque es caro, vale la pena.")}), ${es("sin embargo")}는 마침표나 세미콜론 뒤에서 새 문장을 시작한다.</li>
        <li>${es("Ya que")}는 앞이나 뒤에서 이유를 말하고, ${es("por eso")}는 뒤에서 결과를 말한다.</li>
      </ul>
      <p>발표에서는 말의 구조를 잡는 연결 표현을 더한다: ${es("En primer lugar…")}, ${es("Otro factor importante es…")}, ${es("Por último…")}, ${es("Para concluir…")}. 말로 하면 이것들은 종이 위의 문단이 하는 일을 한다.</p>
      ${one("En primer lugar, la música refleja la historia de la comunidad. Además, une a varias generaciones. Sin embargo, hoy compite con otros géneros.", "들어 보기: 말하기 속의 연결어")}`,
    cam: { target: [ST.trans, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'transitions', look: {}, scene: 'trans',
    fig: "역할별 연결어",
  },
  {
    kicker: '3.9 · comparisons', title: "비교하기", sub: "más, menos와 tan … como",
    body: `
      <p class="lede">비교는 예술을 묘사하는 문법이다: 이 건물, 저 양식, 그때와 지금.</p>
      <p>그림에서 대성당(파랑)은 박물관 옆에서 높이가 바뀌고, 빨간 선은 박물관의 높이를 나타낸다:</p>
      <table class="data">${M.COMP.sentences.map((s, i) => `<tr><td lang="es">${s}</td><td>${M.COMP.en[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>열등: ${es("más / menos + 형용사 + que")}. 동등: ${es("tan + 형용사 + como")}; 명사와는 ${es("tanto, tanta, tantos, tantas + 명사 + como")} (${es("tantos cuadros como")}).</li>
        <li>최상급: ${es("el / la / los / las + más + 형용사 + de")}: ${es("la obra más famosa del museo")}.</li>
        <li>불규칙형 넷: ${M.IRREG.map(([a, b, c]) => `${es(a)} → ${es(b)}, ${es(c)}`).join('; ')}. (${es("Mayor")}와 ${es('menor')}은 나이에 쓰고, 크기에는 ${es("más grande")}를 쓴다.)</li>
        <li>숫자와 함께는 ${es("más de")}: ${es("más de cien cuadros")}.</li>
      </ul>`,
    cam: { target: [ST.comp, 2.6, 0], az: -14, el: 16, dist: 36 }, lit: 'compare', look: {}, scene: 'comp',
    fig: "더 큰, 같은 크기의, 덜 큰",
  },
  {
    kicker: '3.10 · register', title: "레지스터", sub: "친구에게, 또는 심사위원단에게",
    body: `
      <p class="lede">Adopt an appropriate register for the audience and situation. The figure draws register as distance: close for a friend, far for a panel.</p>
      <table class="data">${M.REG.map(r => `<tr><td>${r.who} (${r.form})</td><td lang="es">${r.es}</td></tr>`).join('')}</table>
      ${M.REG.map(r => one(r.es, `들어 보기: ${r.who}`)).join(' ')}
      <p>The verbs, the pronouns and the vocabulary all move together. To a group in Latin America, ${es('ustedes')} serves for friends and strangers alike; in Spain, friends are ${es('vosotros')} (${es("¿Venís a mi presentación?")}).</p>
      <p>Your Project Presentation is a formal talk to an audience: open with ${es("Buenos días")} or ${es("Hoy les voy a presentar…")}, not ${es("¡Hola, chicos!")}. Avoid slang and fillers (${es("o sea, tipo, ¿sabes?")}); the delivery row of the rubric lists filler words among the habits of the weakest responses.</p>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: -6, el: 20, dist: 30 }, lit: 'register', look: {}, scene: 'reg',
    fig: "간격이 어투입니다",
  },
  {
    kicker: '3.11 · research strategies', title: "프로젝트 조사하기", sub: "출처에서 요인으로",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The project gives you a packet of 6–8 sources in January; you choose a region or community and research it.</p>
      <p>The figure ties each source (blue) to the factor it supports, for a practice topic: ${es(M.RESEARCH.topic)}</p>
      <table class="data">${M.RESEARCH.sources.map((s, i) => `<tr><td lang="es">${s}</td><td lang="es">→ ${M.RESEARCH.factors[i]}</td></tr>`).join('')}</table>
      <p>A research plan that works:</p>
      <ul>
        <li><b>Choose a specific community</b>: not ‘Latin America’, but the Afro-Peruvian coast, or Andalusian flamenco.</li>
        <li><b>Pick three factors</b> the prompt can be explained by, and look for one specific example of each.</li>
        <li><b>Keep sources in Spanish and note them</b> (${es("Según un artículo de…")}): you are asked to reference sources appropriately, and the presentation rubric wants examples drawn from research, not from general knowledge.</li>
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
      <table class="data">${M.PRES.parts.map(([p, d]) => `<tr><td lang="es">${p}</td><td>${d}</td></tr>`).join('')}</table>
      <p>It is scored on ${M.PRES.points} points, in five rows:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => `<tr><td>${r}</td><td>0–${n}</td></tr>`).join('')}</table>
      <p>What moves each row up: <b>task completion</b>, three factors explained with details, not listed; <b>cultural understanding</b>, specific examples that link perspectives to products or practices; <b>organization</b>, an introduction, a conclusion and transitions; <b>language control</b>, varied structures (relative clauses, comparisons, the subjunctive) and culturally relevant expressions (${es("el patrimonio")}, ${es("la tradición oral")}, ${es("se me pone la piel de gallina")}); <b>delivery</b>, an even pace, clear pronunciation, few fillers.</p>
      ${one("Buenos días. Hoy les voy a presentar cómo la música afroperuana expresa la identidad de una comunidad de la costa del Perú. Voy a hablar de tres factores: los instrumentos, las letras y las fiestas.", "들어 보기: 도입부")}`,
    cam: { target: [ST.pres, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'outline', look: {}, scene: 'pres',
    fig: "말하는 순서대로 다섯 부분",
  },
  {
    kicker: '3.13 · rate and intonation', title: "속도와 억양", sub: "평서문이 의문문이 되는 방식",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. The delivery row is worth 2 of the presentation’s points, and fluency 2 of the Q&amp;A’s.</p>
      <p>In Spanish a yes/no question can have exactly the words of a statement; only the pitch changes. In the figure the syllables rise and fall with the voice: ${es(M.TONE.forms[0])} falls at the end; ${es(M.TONE.forms[1])} rises on the last syllable (red).</p>
      ${M.TONE.forms.map((f, i) => one(f, i ? "들어 보기: 의문문" : "들어 보기: 평서문")).join(' ')}
      <ul>
        <li>Questions with a question word (${es("¿Dónde…? ¿Por qué…?")}) usually fall, like statements.</li>
        <li>In a list, the voice rises on each item and falls on the last: ${es("los instrumentos, las letras y las fiestas")}.</li>
        <li><b>Pace</b>: about the speed of a calm conversation. Rushing to fit everything in costs more than leaving a detail out; a short pause between factors sounds deliberate.</li>
        <li><b>Linking</b>: Spanish runs words together (${es('vienes‿al‿concierto')}). Practice your opening and transitions aloud until they flow.</li>
      </ul>`,
    cam: { target: [ST.inton, 1.4, 0], az: 0, el: 22, dist: 38 }, lit: 'pitch', look: {}, scene: 'inton',
    fig: "음절마다의 음높이",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "대서양 양쪽의 스페인어권 세계.", facts: () => [["표시된 장소", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map(s => [s.key, { text: `${s.name} (${s.where}): ${s.what}.`, facts: () => [['where', s.where]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}(${p.es}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `${M.SURVEY.place}. More than one genre could be chosen, so the bars add to more than 100%.`, facts: () => M.SURVEY.rows.map(([k, v]) => [k, `${v}%`]) },
  key: { text: "플라멩코: 두 번째로 낮은 막대, 보고서는 이를 가족의 기억으로 설명한다.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][0], `${M.SURVEY.rows[M.CHART_KEY][1]}%`]] },
  radio: { text: "오디오 자료: 기자와 젊은 청취자, Atlas를 위해 쓴 글.", facts: () => [['lines', `${M.REPORT.length}`]] },
  trend: { text: `${T.title}.`, facts: () => T.years.map((y, i) => [String(y), `${T.v[i]} thousand`]) },
  low: { text: "추세가 꺾이는 해: 가장 낮은 지점, 그 뒤로는 해마다 오릅니다.", facts: () => [[String(T.years[lo]), `${T.v[lo]} thousand`], ["다시 위로 " + T.years[0], String(T.years[up])]] },
  article: { text: "Atlas를 위해 쓴 기사를 문장별로: 각 문장이 하는 일.", facts: s => { const k = M.turn(s, 'article', M.ARTICLE.lines.length).k; return [[`sentence ${k + 1}`, M.ARTICLE.roles[k][0]], ['', M.ARTICLE.roles[k][1]]]; } },
  poem: { text: "베케르, Rima XXIII: 네 행, 점층법 하나와 끊김 하나.", facts: () => [['lines', `${M.POEM.lines.length}`], ['device', "paralelismo, gradación"]] },
  climb: { text: "점층: 각 행이 더 많은 것을 내놓는다. 세 번째와 네 번째(빨강)는 틀을 깬다: 어떤 값도 충분하지 않다.", facts: s => [["보이는 줄", `${M.poemU(M.U(s, 'poem')).filter(v => v > 0.5).length} of ${M.POEM.lines.length}`]] },
  poster: { text: "Atlas를 위해 쓴 포스터: 표제, 세부 사항, 행동 촉구.", facts: () => [["행동 촉구", M.POSTER.lines[M.POSTER.call]]] },
  joined: { text: "관계절이 있는 한 문장: que가 되풀이된 주어를 대신한다.", facts: () => [['', M.REL.joined.join(' ')]] },
  second: { text: "두 번째 문장. 그 주어가 첫 번째 문장의 주어와 같으므로 관계절이 될 수 있습니다.", facts: () => [['', M.REL.b]] },
  transitions: { text: "역할별로 묶은 연결어.", facts: s => { const t = M.TRANS[M.turn(s, 'trans', M.TRANS.length).k]; return [[t.job, t.es.join(', ')]]; } },
  towers: { text: "가상의 박물관(왼쪽)과 대성당(오른쪽).", facts: s => [['now', M.COMP.sentences[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  compare: { text: "박물관의 높이를 가로질러 이은 선: 그 위는 más alto, 같으면 tan alto como, 아래는 menos alto.", facts: s => [['', M.COMP.en[M.turn(s, 'comp', M.COMP.rights.length).k]]] },
  register: { text: "거리로 본 격식: 친구에게는 tú, 심사위원단에게는 ustedes(또는 usted).", facts: s => { const r = M.REG[M.regU(M.U(s, 'reg')).far > 0.5 ? 1 : 0]; return [[r.who, r.es]]; } },
  sources: { text: `연습 주제를 위한 조사: ${M.RESEARCH.topic}`, facts: () => M.RESEARCH.sources.map((s, i) => [s, M.RESEARCH.factors[i]]) },
  outline: { text: `다섯 부분으로 된 발표: ${M.PRES.talk}분, 적어도 ${M.PRES.factors}개의 요인.`, facts: () => M.PRES.rows.map(([r, n]) => [r, `0–${n}`]) },
  pitch: { text: "같은 단어로 이루어진 평서문과 의문문: 마지막 음절의 음높이만 다릅니다.", facts: s => [['now', M.TONE.forms[M.tonU(M.U(s, 'inton')) > 0.5 ? 1 : 0]]] },
};
