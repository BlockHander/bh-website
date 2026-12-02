// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the article, the audio scripts, the sample
// presentation) is written for Atlas except Bashō's haiku (public domain), set inside lang="ja" so translation leaves it
// alone, with furigana on harder kanji, and voiced through listen() (site/js/speech.js). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

const ja = t => `<span lang="ja">${t}</span>`;
const rb = (w, r) => `<ruby>${w}<rt>${r}</rt></ruby>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "듣기") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="ja">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const MUSEUM_REPORT = [
  ['A', 'みどり市美術館の、春から夏にかけての来館者数です。'],
  ['A', '一番多かったのは八月で、二千六百人でした。夏休みに、子ども向けのワークショップを開いたからです。'],
  ['A', '五月も、ゴールデンウィークがあったので、二千人をこえました。'],
  ['A', '一方、六月は雨が多く、九百人しかいませんでした。'],
];

export const PAGES = [
  {
    kicker: "3장", title: "예술과 창의성", sub: "공동체가 만드는 것과 그것이 말하는 것",
    body: `
      <p class="lede">Unit 3 asks how art and creativity shape a community’s life and values, and how the arts carry a community’s history.</p>
      <p>The figure pins five places of artistic heritage, each a UNESCO World Heritage Site, in the order they were inscribed:</p>
      <table class="data">${M.SITES.map(s => row([ja(rb(s.ja, s.read)), s.name, `${s.year}`, s.what])).join('')}</table>
      <p>The unit’s learning objectives turn to how texts are built: reading data and trends, seeing how an article or a poem is organized. Its speaking skills are for presenting: cohesive devices, research, examples, pace and intonation. Its free-response tasks are the <b>Project Presentation</b> and the <b>Project Q&amp;A</b>.</p>
      <p>The essential question: ${ja('芸術と創造性は、地域社会の生活と価値観にどのような影響を与えますか。')} (How do art and creativity influence a community’s life and values?)</p>`,
    cam: { target: [ST.map - 1.6, 0, 2.2], az: 0, el: 62, dist: 46 }, lit: 's0', look: {}, scene: 'map',
    fig: "예술 유산이 있는 다섯 곳",
  },
  {
    kicker: '3.1 · art as a cultural product', title: "차 한 잔", sub: "산물, 실천, 관점으로서의 다도",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. The tea ceremony shows all three in one room.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>: ${ja(rb(p.ja, p.read))}, ${p.eg}.</li>`).join('')}</ul>
      <p>In the figure the bowl (blue) passes from host to guest over the tatami, and both stand on the perspective (red). The guest turns the bowl before drinking so as not to drink from its front, and admires it afterward: the practice treats a plain, hand-made object as worth attention.</p>
      <p>The perspective explains the rest. If this gathering will never come again, each movement is done with care and each guest is the most important one. That is the move the presentation rubric’s cultural-understanding row rewards: from what people do (the set movements) to why (${ja('一期一会')}).</p>
      ${one('お茶の時間は一度しかないので、心をこめておもてなしをします。', "들어 보기: 한 문장으로 말하는 관점")}`,
    cam: { target: [ST.tea, 1, 0], az: -20, el: 30, dist: 32 }, lit: 'perspective', look: {}, scene: 'tea',
    fig: "관점 위에 서 있는 사발",
  },
  {
    kicker: '3.2 · data points', title: "자료 읽기", sub: "기사와 그 차트",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Article and Chart is a reading task type: the questions ask about the chart, the article, and both.</p>
      <p>A hypothetical survey of ${M.SURVEY.n} high-school students:</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      <p>The article beside it might say: ${ja('茶道をやったことがある高校生は、五人に一人もいません。')} Under one in five has tried the tea ceremony: that is the red bar, ${M.SURVEY.rows[M.SURVEY_KEY][2]}%. Matching the article’s words to the chart’s numbers is the skill:</p>
      <ul>
        <li>${ja('五人に一人')} = 20%; ${ja('〜もいません')} = not even that many.</li>
        <li>${ja('半分以上')} (more than half): origami and calligraphy.</li>
        <li>${ja('最も多い')} / ${ja('一番多い')} (the most), ${ja('最も少ない')} (the fewest): origami, flower arranging.</li>
      </ul>
      <p>Read the chart’s title first: it says who was asked and what was counted. A choice that is true of the world but not shown in the chart is wrong.</p>`,
    cam: { target: [ST.survey, 3.2, 0], az: -10, el: 18, dist: 38 }, lit: 'key', look: {}, scene: 'survey',
    fig: "기사가 말하는 막대",
  },
  {
    kicker: '3.3 · patterns and trends', title: "패턴과 추세", sub: "언제 오르고, 언제 내리고, 왜 그런가",
    body: `
      <p class="lede">추세 문제는 시간에 따라 무엇이 변하는지 묻고, 이유는 대개 오디오나 기사가 알려 줍니다.</p>
      <p>가상의 박물관 방문객:</p>
      <table class="data"><tr>${M.MUSEUM.months.map(m => `<th>${ja(m)}</th>`).join('')}</tr><tr>${M.MUSEUM.n.map(v => `<td>${v.toLocaleString('en-US')}</td>`).join('')}</tr></table>
      ${say(MUSEUM_REPORT, "보도 듣기", 'report')}
      <p>정점(빨강)은 ${M.MUSEUM.en_m[M.PEAK]}의 ${M.MUSEUM.n[M.PEAK].toLocaleString('en-US')}으로 여름 워크숍으로 설명되고, 최저는 ${M.MUSEUM.en_m[M.LOW]}의 ${M.MUSEUM.n[M.LOW].toLocaleString('en-US')}으로 비로 설명됩니다. 패턴은 두 개의 정점이며, 각각 휴일에 있습니다.</p>
      <p>추세 표현: ${ja('増える')}(증가), ${ja('減る')}(감소), ${ja('〜をこえる')}(넘다), ${ja('〜しかない')}(~밖에, 더 이상 아닌), ${ja('〜にかけて')}(~부터 ~까지), ${ja('一方')}(반면에).</p>
`,
    cam: { target: [ST.museum, 3.2, 0], az: -10, el: 18, dist: 36 }, lit: 'peak', look: {}, scene: 'museum',
    fig: "휴일마다 하나씩, 두 개의 정점",
  },
  {
    kicker: '3.4 · how an article is organized', title: "기사가 짜이는 방식", sub: "도입, 배경, 문제, 대응, 목소리, 결론",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Most articles follow a shape, and knowing it tells you where to look.</p>
      <p>An article written for Atlas (the town and the artisan are hypothetical; the UNESCO listing is real): <b lang="ja">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <table class="data">${M.ARTICLE.parts.map(([n, ls]) => row([n, `sentence ${ls.map(i => i + 1).join(', ')}`])).join('')}</table>
      <p>The figure lights each part in turn. The turn comes at ${ja('しかし')} (however, sentence 4): before it, what washi is; after it, the problem and the answer. ${ja('そこで')} (so, in response) introduces the solution. A quotation in ${ja('「」')} gives a human voice, and the last line states the point.</p>
      <p>Questions on structure ask ‘What is the purpose of the quotation?’ or ‘How does the author develop the article?’ Name the part, not just its content.</p>`,
    cam: { target: [ST.article, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'article',
    fig: "기사의 부분, 차례로",
  },
  {
    kicker: '3.5 · literary text', title: "하이쿠", sub: "Bashō, 古池や",
    body: `
      <p class="lede">The Literary Text task type can be a story, an essay or a poem. Japanese poetry is built on counted beats (morae, Chapter 1).</p>
      <p>${M.HAIKU.poet}, ${M.HAIKU.year}:</p>
      <p lang="ja" style="font-size:20px">${rb('古池', 'ふるいけ')}や　${rb('蛙', 'かわず')}${rb('飛', 'と')}びこむ　${rb('水', 'みず')}の${rb('音', 'おと')}</p>
      <p>${M.HAIKU.en.join(' / ')}</p>
      <p>The figure sets it as three rows of beats: ${M.HAIKU.kana.map(r => r.length).join(', ')}. Two features every haiku question can ask about:</p>
      <ul>
        <li>The <b>season word</b> (${ja('季語')}, blue): ${ja(M.HAIKU.kigo)}, the frog, places the poem in ${M.HAIKU.season}.</li>
        <li>The <b>cutting word</b> (${ja('切れ字')}, red): ${ja(M.HAIKU.kireji)} after the pond. It pauses, like a dash, and sets the still pond against the sudden sound.</li>
      </ul>
      <p>Notice what the poem leaves out: no feeling is named. The tone (calm, then a single sound, then calm again) is in the arrangement, and that is what a tone question would ask you to infer.</p>
      ${one("ふるいけや　かわずとびこむ　みずのおと", "들어 보기: 하이쿠")}`,
    cam: { target: [ST.haiku + 1.5, 0.5, 0], az: 0, el: 50, dist: 30 }, lit: 'haiku', look: {}, scene: 'haiku',
    fig: "5, 7, 5",
  },
  {
    kicker: '3.6 · how a kanji is built', title: "부품으로 읽는 한자", sub: "두 부품, 한 글자",
    body: `
      <p class="lede">Most kanji are built from smaller parts, and the parts are clues to an unfamiliar character’s meaning or sound.</p>
      <p>In the figure two part tiles slide together and the character they make rises (red):</p>
      <table class="data">${M.KANJI.map(k => row([`${ja(k.parts.join(' + '))}`, `${k.pn.join(' + ')}`, ja(rb(k.k, k.read)), k.en])).join('')}</table>
      <ul>
        <li>The left-hand part often names the category: ${ja('亻')} people, ${ja('氵')} water (${ja("海, 泳")}), ${ja('言')} speech (${ja("話, 語")}), ${ja('木')} trees and wood (${ja("林, 机")}).</li>
        <li>The other part often hints at the sound: ${ja('青')} (sei) in ${ja('晴')} (sei, clear weather) and ${ja('静')} (sei, quiet).</li>
      </ul>
      <p>On the exam, a question may ask what a kanji means in context (the course description’s sample asks about ${ja('寮')}, dormitory). Parts plus the sentence around it usually narrow it to one choice.</p>`,
    cam: { target: [ST.kanji + 0.6, 0.4, 0], az: 0, el: 56, dist: 34 }, lit: 'k0', look: {}, scene: 'kanji',
    fig: "두 부분, 한 글자",
  },
  {
    kicker: '3.7 · describing a work', title: "묘사하는 말", sub: "い형용사와 な형용사",
    body: `
      <p class="lede">Describing a work of art needs adjectives, and Japanese has two kinds that change form differently.</p>
      <table class="data"><tr><th></th>${M.ADJ_COLS.map(c => `<th>${c}</th>`).join('')}</tr>${M.ADJ.map(a => row([`${ja(a.a)} (${a.kind}) ${a.en}`, ...a.forms.map(ja)])).join('')}</table>
      <ul>
        <li><b>い-adjectives</b> change their own ending: ${ja('〜くない')} (not), ${ja('〜かった')} (was). ${ja('いい')} borrows ${ja('よ')}: ${ja("よくない, よかった")}.</li>
        <li><b>な-adjectives</b> take ${ja('な')} before a noun and ${ja('じゃない')}, ${ja('だった')} after. ${ja('きれい')} and ${ja('きらい')} end in い but are な-adjectives.</li>
      </ul>
      <p>The exam asks for examples that explain an opinion, and adjectives carry them: ${ja('この絵は色が明るくて、とても楽しい感じがします。')} The te-form of an い-adjective (${ja('明るくて')}) joins two descriptions; for a な-adjective it is ${ja('で')}: ${ja('静かで、きれいな庭')}.</p>`,
    cam: { target: [ST.adj - 0.8, 0, 0.4], az: 0, el: 58, dist: 28 }, lit: 'adjboard', look: {}, scene: 'adj',
    fig: "형용사 다섯 개의 세 가지 형태",
  },
  {
    kicker: '3.8 · noun-modifying clauses', title: "절이 먼저 온다", sub: "문장 전체로 사물을 설명하기",
    body: `
      <p class="lede">English puts a describing clause after the noun (<i>the kimono that my grandmother made</i>). Japanese puts it before, with no word for <i>that</i>.</p>
      <table class="data">${M.CLAUSES.map(c => row([ja(c.clause.join('') + c.noun), c.en])).join('')}</table>
      <p>In the figure the clause (red) starts where English puts it, after the noun (blue), and moves in front of it. The verb at the end of the clause is in the plain form: ${ja('作った')}, never ${ja('作りました')}, even in a polite sentence. The clause’s subject takes ${ja('が')} (or ${ja('の')}): ${ja('祖母が作った着物')}.</p>
      <p>Clauses are cohesive devices: they fold two sentences into one. ${ja('祖母が着物を作りました。その着物は美しいです。')} becomes ${ja('祖母が作った着物は美しいです。')} The course description names relative clauses first among cohesive devices.</p>
      <p>When reading, a long clause can hide the noun: find the noun after the plain verb, then read back.</p>`,
    cam: { target: [ST.clause, 0.6, 0], az: 0, el: 46, dist: 30 }, lit: 'c0', look: {}, scene: 'clause',
    fig: "절이 명사 앞으로 옮겨 간다",
  },
  {
    kicker: '3.9 · cohesive devices', title: "생각 잇기", sub: "어디로 가는지 알려 주는 말",
    body: `
      <p class="lede">접속어는 다음 문장이 앞 문장과 어떤 관계인지 듣는 사람에게 알려 줍니다. 발표와 두 쓰기 과제 모두 그 사용을 채점합니다.</p>
      <p>그림은 짧은 설명을 문장 하나씩 쌓아 올리며, 각 문장은 접속어(빨강)로 이어집니다: ${ja(M.CONN.map(c => (c.c ? c.c + '、' : '') + c.s).join(''))}</p>
      <table class="data">${M.CONN.filter(c => c.c).map(c => row([ja(c.c), c.en])).join('')}${M.MORE_CONN.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>주의할 점 둘. ${ja('しかし')}와 ${ja('でも')}는 둘 다 <i>그러나</i>를 뜻하지만 ${ja('しかし')}는 글과 격식 있는 말에, ${ja('でも')}는 대화에 씁니다. 그리고 접속어는 논리에 맞아야 합니다. ${ja('だから')}는 이유 뒤에 쓰고 대조 뒤에는 절대 쓰지 않습니다.</p>
      <p>채점 기준의 구성 행은 ‘다양한 연결 표현’을 요구합니다. ${ja('そして')}를 다섯 번 쓰기보다 여러 가지를 쓰세요.</p>
`,
    cam: { target: [ST.conn, 0.6, 0], az: 0, el: 50, dist: 36 }, lit: 'conn', look: {}, scene: 'conn',
    fig: "차례로 이어지는 문장",
  },
  {
    kicker: '3.10 · research strategies', title: "프로젝트 조사하기", sub: "출처에서 요인으로",
    body: `
      <p class="lede">The Project Presentation asks you to explain at least three factors, each supported by your research. Use research strategies to gather information and evidence.</p>
      <p>The figure ties each source (blue) to the factor it supports (red when tied), for a project on washi:</p>
      <table class="data">${M.RESEARCH.map(r => row([`${r.src} (${ja(r.ja)})`, r.factor])).join('')}</table>
      <ul>
        <li>Start from the project packet’s sources, then find one or two of your own, ideally in Japanese.</li>
        <li>Note for each source one fact and one perspective: what it shows people value.</li>
        <li>Cite as you speak: ${ja('〜によると')} (according to …), ${ja('〜の記事では')} (in … article), ${ja('グラフを見ると')} (looking at the chart).</li>
      </ul>
      <p>A factor with no source behind it is an opinion; the rubric’s task-execution row wants ‘relevant details’ for each.</p>`,
    cam: { target: [ST.research, 1.4, 0], az: 0, el: 24, dist: 36 }, lit: 'research', look: {}, scene: 'research',
    fig: "요인마다 연결된 자료",
  },
  {
    kicker: '3.11 · the Project Presentation', title: "프로젝트 발표", sub: `준비 ${M.PRES.prep}분, 말하기 ${M.PRES.talk}분`,
    body: `
      <p class="lede">시험 1번 문항: ${M.PRES.prep}분 준비한 뒤 곁에 개인 프로젝트 참고 자료를 두고 프로젝트 주제로 하는 ${M.PRES.talk}분 구두 발표. 시험의 ${M.PRES.weight}%, ${M.PRES.points}점.</p>
      <p>다섯 부분의 틀(그림이 하나씩 차례로 밀어냅니다)과 각 부분의 예문, Atlas를 위해 쓴 글:</p>
      <table class="data">${M.PRES.parts.map(p => row([`${ja(p.ja)} ${p.name}`, ja(p.say)])).join('')}</table>
      <p>채점 기준의 행:</p>
      <table class="data">${M.PRES.rows.map(([n, p]) => row([n, `${p} points`])).join('')}</table>
      <p>가장 많은 점수를 잃는 곳은 문화 이해입니다. 위의 결론은 산물(와시)을 관점(${ja('物を大切にする')}, 물건을 소중히 여기고 정성껏 쓰는 것)에 잇습니다. 3분의 준비 시간에 그 문장을 미리 계획하세요.</p>
`,
    cam: { target: [ST.pres + 0.6, 1, 0], az: -10, el: 32, dist: 26 }, lit: 'pres', look: {}, scene: 'pres',
    fig: "발표의 다섯 부분",
  },
  {
    kicker: '3.12 · register in a presentation', title: "3분, 말씨에 맞게", sub: "발표를 열고 닫는 표현",
    body: `
      <p class="lede">Adopt an appropriate register for the audience. A presentation is formal: です・ます throughout, with keigo at the opening and closing.</p>
      <p>The figure runs the three minutes as a strip, filling section by section:</p>
      <table class="data">${M.CLOCK.map(c => row([`${c.from}–${c.to}초`, c.name, ja(c.say)])).join('')}</table>
      <ul>
        <li>${ja('〜と申します')}: humble ‘my name is’. ${ja('発表いたします')}: humble ‘I will present’.</li>
        <li>${ja('以上です')} (that is all) signals the end; ${ja('ご清聴ありがとうございました')} thanks the audience for listening.</li>
        <li>Spend most of the time on the factors: an opening and closing of about ${M.CLOCK[0].to} seconds each leaves over two minutes for content.</li>
      </ul>
      ${say([['A', M.CLOCK[0].say], ['A', M.CLOCK[3].say]], "들어 보기: 시작과 마무리", 'lecture')}`,
    cam: { target: [ST.clock, 1.2, 0.4], az: 0, el: 30, dist: 40 }, lit: 'clock', look: {}, scene: 'clock',
    fig: "3분, 구역별로",
  },
  {
    kicker: '3.13 · rate and intonation', title: "속도와 억양", sub: "そうですか가 두 가지를 뜻하는 이유",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation. Intonation can change what a sentence does.</p>
      <p>The figure raises the beats of ${ja('そうですか')} to its pitch: first falling, then rising on the last beat (red).</p>
      <ul>
        <li>Falling: ${M.TONE.fall}</li>
        <li>Rising: ${M.TONE.rise}</li>
      </ul>
      <p>A question ending in ${ja('か')} rises; in casual speech the rise alone makes the question (${ja('行く？')}). A statement falls at the end.</p>
      <p>Rate: the delivery row rewards speech that is ‘clear and confident, with appropriate pacing.’ Japanese gives every beat its time (Chapter 1), so rushing swallows long vowels and small ${ja('っ')}. Pause at ${ja('、')} and between sections; a steady pace with clear beats beats a fast one.</p>
      ${say([['A', 'そうですか。'], ['B', 'そうですか？']], "들어 보기: 내리다가 올라가다")}`,
    cam: { target: [ST.tone, 0.8, 0.4], az: 0, el: 30, dist: 24 }, lit: 'tone', look: {}, scene: 'tone',
    fig: "마지막 박자가 올라간다",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "종이 부조로 만든 일본 지도에 예술과 건축 분야의 세계유산 다섯 곳이 꽂혀 있다.", facts: () => [['sites', `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map((s, i) => [`s${i}`, { text: `${s.name} (${s.ja}): ${s.what}.`, facts: () => [['inscribed', `${s.year}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}: ${p.ja}(${p.read}).`, facts: () => [['here', p.eg]] }])),
  survey: { text: `학생 ${M.SURVEY.n}명의 설문(가상). 복수 응답이 가능해서 막대의 합이 100%를 넘는다.`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: "기사가 논하는 행: 다섯 명 중 한 명이 안 되는 학생만 다도를 해 봤다.", facts: () => [[M.SURVEY.rows[M.SURVEY_KEY][1], `${M.SURVEY.rows[M.SURVEY_KEY][2]}%`]] },
  museum: { text: "박물관의 월별 방문객(가상).", facts: () => M.MUSEUM.n.map((v, i) => [M.MUSEUM.en_m[i], v.toLocaleString('en-US')]) },
  peak: { text: "정점이 되는 달: 여름 방학과 어린이 워크숍.", facts: () => [[M.MUSEUM.en_m[M.PEAK], M.MUSEUM.n[M.PEAK].toLocaleString('en-US')]] },
  article: { text: "Atlas를 위해 쓴 와시 기사, 각 부분이 차례로 켜진다.", facts: s => { const k = M.articleU(M.U(s, 'article')).k; return [['part', M.ARTICLE.parts[k][0]], ['sentences', M.ARTICLE.parts[k][1].map(i => i + 1).join(', ')]]; } },
  haiku: { text: `${M.HAIKU.poet}, ${M.HAIKU.year}: ${M.HAIKU.text.join(' ')}.`, facts: () => [['beats', M.HAIKU.kana.map(r => r.length).join('-')], ["계절어", `${M.HAIKU.kigo} (${M.HAIKU.season})`], ["끊음 글자", M.HAIKU.kireji]] },
  ...Object.fromEntries(M.KANJI.map((k, i) => [`k${i}`, { text: `${k.parts.join(' + ')} = ${k.k}: ${k.en}.`, facts: () => [['reading', k.read]] }])),
  adjboard: { text: "형용사 다섯 개의 세 가지 형태. い형용사는 자기 어미를 바꾸고, な형용사는 な, じゃない, だった를 붙인다.", facts: s => { const a = M.ADJ[M.turn(s, 'adj', M.ADJ.length).k]; return [[a.a, a.forms.join(' · ')]]; } },
  ...Object.fromEntries(M.CLAUSES.map((c, i) => [`c${i}`, { text: `${c.clause.join('')}${c.noun}: ${c.en}.`, facts: () => [['clause', c.clause.join('')], ['noun', c.noun]] }])),
  conn: { text: "접속어로 이어진 네 문장.", facts: () => M.CONN.filter(c => c.c).map(c => [c.c, c.en]) },
  research: { text: "각 자료와 그것이 뒷받침하는 요인의 연결.", facts: () => M.RESEARCH.map(r => [r.src, r.factor]) },
  pres: { text: `다섯 부분으로 된 발표: ${M.PRES.talk}분, ${M.PRES.points}점.`, facts: s => { const k = M.presU(M.U(s, 'pres')).k; return [['section', M.PRES.parts[k].name], ['says', M.PRES.parts[k].say]]; } },
  clock: { text: "발표의 3분, 구역별로.", facts: s => { const t = M.clockU(M.U(s, 'clock')).t; return [['elapsed', `${Math.round(t)} s`]]; } },
  tone: { text: "そうですか: 내리면 소식을 받아들이고, 올리면 묻는다.", facts: s => [['now', M.toneU(M.U(s, 'tone')).k ? 'rising' : 'falling']] },
};
