// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish is set inside lang="es" so translation leaves it alone, and voiced
// through listen() (site/js/speech.js). The poem is Bécquer's (public domain; source in model.js); every other Spanish
// text is written for Atlas. Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const one = (t, label = "듣기", lang = M.LANG) => listen([['A', t]], { lang, label, kind: 'prompt' });
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const verse = lines => `<blockquote lang="es">${lines.map(l => l || '&nbsp;').join('<br>')}<cite>${M.POEM.who}, ${M.POEM.title} (${M.POEM.year})</cite></blockquote>`;

export const PAGES = [
  {
    kicker: "2장", title: "언어와 문화", sub: "언어가 그것을 쓰는 사람들을 어떻게 품는가",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: ${es("¿Cómo se influyen la lengua y la cultura entre sí?")}</p>
      <p>Start with one word: <i>you</i>. Spanish has several, and which one a speaker uses says where they are from and how close they feel to you. The figure maps two of them:</p>
      <ul>
        <li><b>${es("Vos")}</b> (red) is the everyday informal <i>you</i> in Argentina, Uruguay, Paraguay and most of Central America, and is heard beside ${es('tú')} in parts of Colombia, Chile, Bolivia, Ecuador and Venezuela (the small red tiles: by region or by register, not everywhere), and in pockets elsewhere, such as Chiapas in Mexico.</li>
        <li><b>${es("Vosotros")}</b> (blue) is the informal plural <i>you</i> of Spain. In the Americas, ${es('ustedes')} serves for every group, friends or strangers.</li>
      </ul>
      <p>The unit’s skills follow from this. Reading and listening, you work out who a text is for and how its speaker feels, in three task types: Audio Report, Article and Chart, and Literary Text. Writing, you use idiomatic, culturally relevant expressions, write Spanish’s conventions correctly, organize, and weave sources into your own position: the Argumentative Essay’s skills.</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'general', look: {}, scene: 'map',
    fig: "vos와 vosotros를 쓰는 곳",
  },
  {
    kicker: '2.1 · tú and usted', title: "거리로서의 어투", sub: "세 듣는 사람에게 같은 질문",
    body: `
      <p class="lede">말투(register)는 상대에게 얼마나 격식을 차리는가이며, 스페인어에서는 동사에 들어 있습니다. 그림은 이를 거리로 그립니다.</p>
      <table class="data">${M.SITUATIONS.map(x => `<tr><td>${x.en}</td><td lang="es">${x.form}</td><td lang="es">${x.es}</td></tr>`).join('')}</table>
      <p>같은 질문, 세 가지 거리. 친구에게는 간격이 좁습니다: ${es('tú')}, ${es('vienes')}. 나이 든 이웃에게는 벌어집니다: ${es('usted')}, 3인칭 동사(${es('viene')})를 씁니다. 교장 선생님에게는 다시 벌어져, ${es('usted')} 위에 직함(${es("señora directora")})이 붙습니다.</p>
      <p>말투는 읽을 때도 증거가 됩니다. 독자를 ${es('tú')}(${es("¿Vienes a estudiar…?")})로 부르는 글은 청소년이나 또래를 겨냥한 것이고, ${es('usted')}(${es("Estimado cliente, le informamos…")})를 쓰는 글은 격식체로, 흔히 기업이나 기관의 글입니다. 의도된 독자(${es("¿A quién va dirigido el texto?")})를 묻는 문제는 흔히 <i>you</i>의 형태로 답이 나옵니다.</p>
      <p>또 지역에 따라 다릅니다. 콜롬비아와 코스타리카 일부에서는 많은 가족이 서로 ${es('usted')}를 쓰는데, 거리감이 아니라 애정의 표시입니다. 규칙은 “usted는 차갑다”가 아니라 “먼저 듣고, 그다음에 맞춘다”입니다.</p>`,
    cam: { target: [ST.reg, 1.6, 0.8], az: -8, el: 20, dist: 32 }, lit: 'pair', look: {}, scene: 'reg',
    fig: "간격이 어투입니다",
  },
  {
    kicker: '2.2 · vos and vosotros', title: "“you”를 말하는 다섯 가지 방법", sub: "tú, vos, usted, vosotros, ustedes",
    body: `
      <p class="lede">시험에서 다섯 가지를 모두 듣게 됩니다. 출처가 스페인어권 전역에서 오기 때문입니다. 모두 알아볼 수 있어야 하고, 직접 쓸 때는 한 가지 체계를 일관되게 써야 합니다.</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="es">${v}</th>`).join('')}<th>쓰는 곳</th></tr>${M.YOU.map((y, r) => `<tr><td lang="es">${y}</td>${M.FORMS[r].map(f => `<td lang="es">${f}</td>`).join('')}<td>${M.WHERE[r]}</td></tr>`).join('')}</table>
      <ul>
        <li>현재형의 ${es('vos')} 형태는 어미에 강세가 있습니다: ${es('hablás')}, ${es('comés')}, ${es('vivís')}; 그리고 <i>you are</i>는 ${es("vos sos")}.</li>
        <li>${es("Usted")}와 ${es('ustedes')}는 3인칭 형태를 씁니다. 역사적으로 호칭이었기 때문입니다: ${es("vuestra merced")}, <i>your grace</i>.</li>
        <li>${es('vosotros')} 행(그림에서 파랑)은 스페인에서만 씁니다: ${es("¿Vosotros sois de Madrid?")}</li>
      </ul>
      <p>직접 말하고 쓸 때는 어느 방언이든 맞지만, 한 문장에서 섞는 것은 틀립니다. 친구에게는 ${es('tú')}(또는 ${es('vos')}), 격식을 차릴 때는 ${es('usted')}를 고르고, 선택에 따르는 동사와 대명사를 계속 유지하세요(${es('te')}는 ${es('tú')}와, ${es('le/lo/la')}는 ${es('usted')}와).</p>
      ${one("¿Vos sos de Buenos Aires? ¡Qué bueno! ¿Y qué querés hacer este fin de semana?", "듣기: 아르헨티나의 vos", 'es-AR')}`,
    cam: { target: [ST.vos, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'you', look: {}, scene: 'vos',
    fig: "다섯 가지 형태, 한 행씩",
  },
  {
    kicker: '2.3 · the intended audience', title: "누구를 위한 글인가?", sub: "기사와 차트",
    body: `
      <p class="lede">Determine the intended audience. An Article and Chart set gives you a text and a graphic on one topic; the questions ask about each and about both.</p>
      <p>The article (written for Atlas):</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (${M.CHART.place}):</p>
      <table class="data"><tr><th lang="es">${M.CHART.title}</th><th>%</th></tr>${M.CHART.rows.map(([k, v]) => `<tr><td lang="es">${k}</td><td>${v}%</td></tr>`).join('')}</table>
      <p>Who is the article for? The first line answers it (red in the figure): ${es("¿Vienes a estudiar a Medellín?")} It speaks to a student arriving from elsewhere, as ${es('tú')}, and gives advice (${es("Nuestro consejo…")}). Clues to an audience: the form of address, what the text assumes you already know, and what it asks you to do.</p>
      <p>The chart adds what the article only says in words. Almost everyone (${M.CHART.rows[0][1]}%) uses ${es('usted')} with strangers, but ${M.CHART.rows[3][1]}% also use it with their parents: the article’s ${es('usted')} of affection, measured.</p>`,
    cam: { target: [ST.article + 3.5, 2.2, 0], az: -6, el: 12, dist: 60 }, lit: 'article', look: {}, scene: 'article',
    fig: "독자를 밝히는 줄",
  },
  {
    kicker: '2.4 · point of view and attitude', title: "두 가지 관점", sub: "오디오 보고서",
    body: `
      <p class="lede">Determine the point(s) of view, perspective(s), tone, or attitude. Audio reports often set two people against each other on purpose.</p>
      ${listen(M.REPORT, { lang: M.LANG, label: "보도 듣기", kind: 'report' })}
      <p>A radio report written for Atlas, voiced from Spain: should Spanish say ${es("correo electrónico")} or ${es('email')}? ${M.VIEWS.map(v => `<b>${v.en[0].toUpperCase() + v.en.slice(1)}</b> (${es(v.who)}): ${v.tone}`).join('; ')}.</p>
      <p>Words that reveal attitude carry the answer: the linguist says ${es("No me preocupa nada")} and ${es("más vivo que nunca")}; the writer says ${es("A mí sí me preocupa")} and ${es("Es pura pereza")}. Then both meet on one point, the tie in the figure: ${M.AGREE} (${es("lo importante es que todos nos entiendan")}).</p>
      <p>Attitude questions offer adjectives as choices. Learn the common ones: ${es("optimista, preocupado, crítico, entusiasta, indiferente, nostálgico, irónico, objetivo")}. A choice can describe the topic correctly and still miss the speaker’s attitude toward it.</p>`,
    cam: { target: [ST.report, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'views', look: {}, scene: 'report',
    fig: "두 관점, 하나의 끈",
  },
  {
    kicker: '2.5 · tone in a literary text', title: "시의 어조", sub: "Bécquer, Rima LIII",
    body: `
      <p class="lede">문학 텍스트는 읽기 과제 유형으로, 시, 이야기, 장면이 나옵니다. 어조 문제는 목소리가 무엇을 느끼는지 묻고, 근거는 단어만큼 형식에도 있습니다.</p>
      ${verse(M.POEM.lines)}
      <p>구스타보 아돌포 베케르(1836–1870)는 스페인어에서 가장 많이 인용되는 사랑 시를 썼고, 《Rimas》는 그가 죽은 이듬해에 나왔습니다. 한 줄씩 보면, 어두운 제비들은 다시 와서 당신의 발코니에 둥지를 달겠지만(그림에서 파랑), 멈춰 서서 당신의 아름다움과 나의 행복을 지켜보던 제비들, 우리의 이름을 배운 제비들은 ${es("ésas… ¡no volverán!")}(빨강).</p>
      <p>어조는 향수 어리고 체념한 것이며, 구조가 그것을 만듭니다. 각 연은 돌아옴을 약속하고(${es('volverán')}) 다음 연이 그것을 앗아 갑니다(${es("no volverán")}). 말줄임표(${es('Ésas…')})는 타격 전의 쉼입니다. 옛 철자에 주목하세요. 베케르의 판본은 전치사 ${es('a')}를 악센트를 붙여 ${es('á')}로 썼고, 오늘날에는 악센트가 없습니다.</p>`,
    cam: { target: [ST.poem, 3.2, 0], az: -6, el: 8, dist: 32 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "돌아오는 것과 돌아오지 않을 것",
  },
  {
    kicker: '2.6 · preterite and imperfect', title: "이야기하기", sub: "장면은 불완료과거로, 사건은 부정과거로",
    body: `
      <p class="lede">스페인어의 모든 이야기는 두 가지 과거 시제를 함께 씁니다. 불완료과거는 장면을 그리고, 부정과거는 줄거리를 움직입니다.</p>
      ${passage(M.STORY.map(x => x.es))}
      ${one(M.STORY.map(x => x.es).join(' '), "이야기 듣기")}
      <p>그림의 시간선에서 불완료과거는 구간(파랑)입니다: ${M.STORY.filter(x => x.span).map(x => es(x.verb)).join(', ')}가 진행 중이었고, 시작도 끝도 보이지 않습니다. 부정과거는 말뚝(빨강)입니다: ${M.STORY.filter(x => x.at !== undefined).map(x => es(x.verb)).join(', ')}가 장면 안에서 차례로 일어났습니다.</p>
      <ul>
        <li><b>불완료과거</b>: 배경, 묘사, 시간과 날씨(${es("era, hacía frío")}), 진행 중이던 일(${es('preparaba')}), 예전에 자주 일어나던 일.</li>
        <li><b>부정과거</b>: 차례로 이어지는 완료된 사건, 특히 ${es("de repente")} 뒤에서.</li>
      </ul>
      <p>마지막 줄에는 둘 다 있습니다: ${es("entró mi prima, que llegaba de Madrid")}. 그녀가 들어왔다(사건), 그녀는 마드리드에서 오는 길이었다(그것의 배경). 읽을 때는 이 전환이 행동이 언제 시작되는지 알려 주고, 쓸 때는 바르게 쓰는 것이 언어 통제 항목이 보상하는 다양한 구조를 보여 줍니다.</p>`,
    cam: { target: [ST.line - 1.5, 1.2, 0.4], az: -6, el: 12, dist: 42 }, lit: 'events', look: {}, scene: 'line',
    fig: "구간과 말뚝",
  },
  {
    kicker: '2.7 · the two past tenses', title: "과거 만들기", sub: "celebrar의 부정과거와 불완료과거",
    body: `
      <p class="lede">칠판에서 규칙동사 하나를 두 과거 시제로 인칭별로 활용합니다.</p>
      <table class="data"><tr><th></th><th lang="es">pretérito</th><th lang="es">imperfecto</th></tr>${M.PERSONS.map((p, i) => `<tr><td lang="es">${p}</td><td lang="es">${M.PRET[i]}</td><td lang="es">${M.IMPF[i]}</td></tr>`).join('')}</table>
      <ul>
        <li>부정과거는 ${es('yo')}와 ${es('él')}에서 악센트 부호를 씁니다: ${es("celebré, celebró")}. 악센트가 없으면 ${es('celebro')}는 현재형입니다.</li>
        <li>${es('nosotros')} 부정과거는 현재형과 같으므로(${es('celebramos')}) 문맥이 결정합니다.</li>
        <li>${es('-er')}와 ${es('-ir')} 동사의 불완료과거는 ${es('-ía')}로 끝납니다: ${es("comía, vivíamos")}. 불완료과거에서 불규칙인 동사는 셋뿐입니다: ${es("ser (era), ir (iba), ver (veía)")}.</li>
      </ul>
      <p>각 시제를 알려 주는 단어:</p>
      <table class="data"><tr><td>부정과거</td><td lang="es">${M.CUES.preterite.join(', ')}</td></tr><tr><td>불완료과거</td><td lang="es">${M.CUES.imperfect.join(', ')}</td></tr></table>
      <p>신호어가 도움이 되지만 의미가 결정합니다: ${es("Cada año celebrábamos la Nochebuena en casa de los abuelos, pero ese año la celebramos en Madrid.")}</p>`,
    cam: { target: [ST.past, 0, 0.4], az: 0, el: 56, dist: 30 }, lit: 'pastboard', look: {}, scene: 'past',
    fig: "Celebré, celebraba",
  },
  {
    kicker: '2.8 · idiomatic expressions', title: "관용 표현", sub: "말 그대로보다 더 많은 뜻을 가진 표현",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. The rubrics name them in their top band for language: a wide variety of vocabulary, ‘including words or culturally relevant expressions appropriate to the topic’.</p>
      <table class="data"><tr><th>idiom</th><th>word for word</th><th>means</th></tr>${M.IDIOMS.map(d => `<tr><td lang="es">${d.es.join(' ')}</td><td>${d.lit}</td><td>${d.means}</td></tr>`).join('')}</table>
      <p>Reading, an idiom is a word-in-context question waiting to happen: if the literal meaning makes no sense (${es("Me tomó el pelo")}: he took my hair?), look for the figurative one.</p>
      <p>Some expressions change with the country. One exclamation, <i>how cool!</i>, five ways:</p>
      <table class="data">${M.COOL.map(([e, w]) => `<tr><td lang="es">${e}</td><td>${w}</td></tr>`).join('')}</table>
      <p>Use idioms you are sure of, in the register they belong to. ${es("¡Qué guay!")} is fine in a conversation and out of place in an argumentative essay, where ${es("sin lugar a dudas")} or ${es("cabe destacar que")} fit better.</p>`,
    cam: { target: [ST.idioms + 1.5, 0.5, 0], az: 0, el: 52, dist: 42 }, lit: 'i0', look: {}, scene: 'idioms',
    fig: "관용 표현 다섯 개를 하나씩",
  },
  {
    kicker: '2.9 · regional vocabulary', title: "하나의 사물, 세 가지 단어", sub: "세계 속의 스페인어",
    body: `
      <p class="lede">스페인어는 지역별 어휘를 가진 하나의 언어입니다. 시험의 출처는 여러 나라에서 오므로, 한 세트의 두 출처에서 같은 것이 다른 이름으로 나올 수 있습니다.</p>
      <table class="data"><tr><th></th>${M.PLACES.map(p => `<th>${p}</th>`).join('')}</tr>${M.WORDS.map(w => `<tr><td>${w.en}</td>${w.w.map(x => `<td lang="es">${x}</td>`).join('')}</tr>`).join('')}</table>
      <p>두 가지 주의점. 한 단어가 곳에 따라 다른 뜻일 수 있습니다: ${es('camión')}는 어디서나 트럭이고, 멕시코에서는 시내버스도 됩니다. 그리고 지역 단어는 실수가 아닙니다: CED는 하나의 표준이 아니라 ‘목표 언어를 쓰는 다양한 화자’를 이해하라고 요구합니다.</p>
      <p>직접 쓸 때는 한 가지 방언을 골라 그 안에 머무르고, 지역 단어를 모르면 풀어서 설명하세요(우회 표현, 1장).</p>`,
    cam: { target: [ST.words, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'wordboard', look: {}, scene: 'words',
    fig: "한 줄씩",
  },
  {
    kicker: '2.10 · written conventions', title: "바르게 쓰기", sub: "물음표, 악센트, 소문자",
    body: `
      <p class="lede">Use standard conventions of written language (capitalization, orthography, accents, punctuation). In the figure, a hurried sentence is fixed a mark at a time.</p>
      <p>${es(M.MARKS.wrong.join(' '))} → ${es(M.MARKS.right.join(' '))}</p>
      <ul>${M.MARKS.fixes.map(([k, w]) => `<li>${es(M.MARKS.right[k])}: ${w}.</li>`).join('')}</ul>
      <p>The rules that cost students the most:</p>
      <ul>
        <li><b>¿ and ¡</b> open every question and exclamation, where it begins, even mid-sentence: ${es("Si llueve, ¿vamos al cine?")}</li>
        <li><b>Question words take an accent</b> when they ask, directly or indirectly: ${es('¿Qué?')}, ${es("No sé dónde está")}; not when they don’t: ${es("El libro que leí")}.</li>
        <li><b>Small letters</b> for days, months, languages and nationalities: ${es("el lunes, en mayo, el español, los mexicanos")}. Countries and cities stay capitalized: ${es("México")}.</li>
        <li><b>Accents that tell words apart</b>: ${es("tú/tu, él/el, sí/si, más/mas")}.</li>
      </ul>
      <p>The essay rubric’s language row counts errors in ‘written language conventions’ against you when they get in the way; a final read for ¿, ¡ and accents takes a minute.</p>`,
    cam: { target: [ST.marks, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'sentence', look: {}, scene: 'marks',
    fig: "표시 하나씩",
  },
  {
    kicker: '2.11 · organization', title: "짜임새 있는 에세이", sub: "문단과 그것을 잇는 말",
    body: `
      <p class="lede">Apply an appropriate organizational structure. The essay rubric gives organization its own row, 2 of 10 points: an introduction and a conclusion, paragraphs, and cohesive devices used ‘naturally’.</p>
      <p>The figure deals out a five-paragraph plan, each paragraph opened by a connector:</p>
      <table class="data">${M.ESSAY.map(e => `<tr><td>${e.part}</td><td lang="es">${e.es}</td></tr>`).join('')}</table>
      <p>Connectors by job:</p>
      <table class="data">${M.CONNECT.map(([a, b]) => `<tr><td>${a}</td><td lang="es">${b}</td></tr>`).join('')}</table>
      <p>Five paragraphs is a plan, not a rule. What the rubric rewards is that a reader always knows where they are: the position up front, one idea per paragraph, the other side answered, and an ending that returns to the position. Vary the connectors; ${es('además')} five times reads as a list.</p>`,
    cam: { target: [ST.essay - 1, 0.6, 0], az: -10, el: 40, dist: 42 }, lit: 'essay', look: {}, scene: 'essay',
    fig: "5개 문단을 나눠 보기",
  },
  {
    kicker: '2.12 · integrating sources', title: "자료 엮어 넣기", sub: "각 자료를 주장에 연결하기",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The Argumentative Essay requires all three of its sources for full marks in source use.</p>
      <p>In the figure each source (blue) ties into a claim of the essay. The source supports the claim; it doesn’t replace it:</p>
      <table class="data">${M.SOURCES.map(x => `<tr><td>${x.name} (${x.kind})</td><td lang="es">${x.claim}</td><td lang="es">${x.cite}</td></tr>`).join('')}</table>
      <ul>
        <li>Name the source each time: by number, title or author, as the prompt allows.</li>
        <li>Quote a few words, or paraphrase; then explain how it supports your claim (${es("Esto demuestra que…")}, ${es("Por lo tanto,…")}).</li>
        <li>A source that disagrees with you is still usable: present it, then answer it (${es("Aunque la Fuente 2 afirma que…, …")}).</li>
      </ul>
      <p>The source-use row (2 points) needs all three sources used with ‘minor or no misinterpretation’; two sources earn 1.</p>`,
    cam: { target: [ST.sources + 2, 1.6, 0], az: -4, el: 14, dist: 50 }, lit: 'srcs', look: {}, scene: 'sources',
    fig: "주장에 연결된 자료",
  },
  {
    kicker: '2.13 · comparing celebrations', title: "문화 비교", sub: "관습과 기념일",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&A asks for a comparison in at least one answer.</p>
      <p>The figure ties two celebrations together row by row:</p>
      <table class="data"><tr><th></th><th lang="es">${M.COMPARE.left}</th><th lang="es">${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.aspect}</td><td lang="es">${r.l}</td><td lang="es">${r.r}</td></tr>`).join('')}</table>
      <p>A comparison earns credit when it goes past the list to a perspective. Both traditions give children gifts from visitors who come in the night; in Spain the gifts arrive on Epiphany, so the season of celebration runs on to January 6. A comparison sentence: ${es("En España, los niños reciben los regalos el 6 de enero, mientras que en Estados Unidos los abren el 25 de diciembre; en los dos países, sin embargo, la noche anterior es la más esperada.")}</p>
      <p>Useful structures: ${es("mientras que, en cambio, al igual que, a diferencia de, tanto … como, más … que")}.</p>`,
    cam: { target: [ST.compare, 2, 0], az: -4, el: 14, dist: 54 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "행마다 연결한 두 기념일",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "대서양 세계. 스페인어는 그 양쪽에서, 그리고 각 나라 안에서도 “you”를 다르게 말합니다.", facts: () => [["“you”의 형태", `${M.YOU.length}`]] },
  general: { text: "Voseo는 전반적입니다. vos는 말에서, 그리고 흔히 글에서도 일상적인 비격식 “you”입니다.", facts: () => [['countries', M.VOSEO.general.join(', ')]] },
  partial: { text: "일부 지역이나 말투에서만 voseo를 쓰며 tú와 함께 쓰입니다(작은 타일로 그림: 나라 전체가 아님).", facts: () => [['countries', M.VOSEO.partial.join(', ')]] },
  spain: { text: "Vosotros: 스페인의 비격식 복수 “you”. 라틴아메리카는 모든 무리에 ustedes를 씁니다.", facts: () => [['example', "¿Vosotros sois de Madrid?"]] },
  pair: { text: "화자와 청자: 둘 사이의 거리가 어투이며, 청자가 누구인지에 따라 정해집니다.", facts: s => { const x = M.SITUATIONS[M.turn(s, 'reg', M.SITUATIONS.length).k]; return [['speaking', x.en], ['form', x.form]]; } },
  you: { text: "hablar, comer, ser의 현재형에서 “you”의 다섯 가지 형태.", facts: s => { const k = M.turn(s, 'vos', M.YOU.length).k; return [[M.YOU[k], M.FORMS[k].join(', ')], ['used', M.WHERE[k]]]; } },
  article: { text: "메데인에 오는 학생을 위해 Atlas에 쓴 기사: 첫 줄이 독자를 밝힙니다.", facts: () => [['audience', "공부하러 오는 학생, tú로 부름"]] },
  chart: { text: `${M.CHART.title} (${M.CHART.place}).`, facts: () => M.CHART.rows.map(([k, v]) => [k, `${v}%`]) },
  views: { text: "Atlas를 위해 쓴 음성 보도의 두 관점과 둘이 공유하는 한 가지 점(빨간 연결선).", facts: () => [...M.VIEWS.map(v => [v.en, v.tone]), ["그들은 동의합니다", M.AGREE]] },
  poem: { text: `${M.POEM.who}, ${M.POEM.title}: 처음 두 연. 파랑: 돌아올 것, 빨강: 돌아오지 않을 것.`, facts: () => [['tone', "향수 어린, 체념한"], ['published', `${M.POEM.year}`]] },
  timeline: { text: "Nochebuena의 첫 순간부터 마지막 순간까지, 시간선 위의 어느 저녁.", facts: () => [['sentences', `${M.STORY.length}`]] },
  scene: { text: "장면, 불완료과거로: 진행 중이던 일, 시작도 끝도 보이지 않음.", facts: () => M.STORY.filter(x => x.span).map(x => [x.verb, x.es]) },
  events: { text: "사건, 부정과거로: 완료되어 차례로 이어짐.", facts: () => M.STORY.filter(x => x.at !== undefined).map(x => [x.verb, x.es]) },
  pastboard: { text: "celebrar의 부정과거와 불완료과거.", facts: s => { const k = M.turn(s, 'past', 6).k; return [[M.PERSONS[k], `${M.PRET[k]} · ${M.IMPF[k]}`]]; } },
  ...Object.fromEntries(M.IDIOMS.map((d, i) => [`i${i}`, { text: `${d.es.join(' ')}: 단어 그대로 “${d.lit}”.`, facts: () => [['means', d.means]] }])),
  wordboard: { text: "하나의 사물, 세 나라의 단어: 스페인, 멕시코, 아르헨티나.", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.en, w.w.join(' · ')]]; } },
  sentence: { text: "서둘러 입력한 문장을 규칙 하나씩 고친 모습.", facts: () => [['before', M.MARKS.wrong.join(' ')], ['after', M.MARKS.right.join(' ')]] },
  essay: { text: "각 문단이 연결어로 시작하는 에세이.", facts: () => M.ESSAY.map(e => [e.part, e.es]) },
  srcs: { text: "세 자료가 각각 뒷받침하는 주장에 연결되고 인용됩니다.", facts: () => M.SOURCES.map(x => [x.name, x.cite]) },
  compare: { text: `문화 비교: ${M.COMPARE.left}와(과) ${M.COMPARE.right}.`, facts: () => M.COMPARE.rows.map(r => [r.aspect, `${r.l} · ${r.r}`]) },
};
