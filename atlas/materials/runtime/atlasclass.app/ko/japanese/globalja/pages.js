// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the article, the conversation, the audio scripts) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced
// through listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ko/js/speech.js';

const ja = t => `<span lang="ja">${t}</span>`;
const rb = (w, r) => `<ruby>${w}<rt>${r}</rt></ruby>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "듣기") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="ja">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const kr = w => M.READ[w] ? rb(w, M.READ[w]) : w;

export const PAGES = [
  {
    kicker: "6단원", title: "글로벌 맥락", sub: "자연 세계, 역사, 그리고 공동체가 만나는 방식",
    body: `
      <p class="lede">Unit 6 asks how global phenomena reach families and communities, what individuals can do about them, and how complex issues can be addressed.</p>
      <p>The figure pins Japan’s natural World Heritage sites in the order UNESCO inscribed them, from the far north to the subtropical south:</p>
      <table class="data">${M.SITES.map(s => row([`${s.year}`, ja(rb(s.ja, s.read)), s.name, s.what])).join('')}</table>
      <p>Unit 6 is the course’s last unit and draws on every interpretive objective, from details to inference; for speaking and writing it adds citing sources and the three cultural objectives: describing, comparing and reflecting on significance. Its contexts: global communication, the natural world, history, policy and planning, and transportation.</p>
      <p>Its free-response tasks are the Project Presentation and the Project Q&A, where a cultural comparison is part of the score.</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 66, dist: 90 }, lit: 's2', look: {}, scene: 'map',
    fig: "일본의 자연 세계유산",
  },
  {
    kicker: '6.1 · cultural products, practices, perspectives', title: "もったいない", sub: "낭비에 대한 아쉬움, 그리고 그것이 사람들에게 시키는 일",
    body: `
      <p class="lede">세계적 문제는 한 공동체 고유의 가치를 거쳐 닿습니다. 낭비에 관한 일본의 이야기는 한 단어에 달려 있습니다.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.eg}.</li>`).join('')}</ul>
      <p><b>산물</b>(파랑)은 ${ja(rb('風呂敷', 'ふろしき'))}입니다. 정사각형 천 한 장이 선물, 도시락, 병 두 개를 싸고 접어 두었다가 다시 씁니다. <b>실천</b>은 천으로 싸고 나르는 것과 그 현대의 후예, 곧 자기 가방 가져가기와 물병 들고 다니기입니다. 둘 아래(빨강)에는 ${ja('もったいない')}라는 말이 이름 붙인 <b>관점</b>이 있습니다. 아직 쓸모가 있는 것을 버리는 것은 부끄러운 일이라는 것입니다.</p>
      <p>발표에서는 이 말을 이름만 대는 것보다 설명하는 편이 가치가 있습니다. ${ja('「もったいない」という言葉には、物を大切にする気持ちが表れています。')}(이 말은 물건을 소중히 대하는 마음을 보여 줍니다.) 이 문장은 실천을 관점에 이어 주며, 문화 이해 행이 채점하는 것이 바로 이것입니다.</p>
`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "もったいない 위에 서 있는 다시 쓰기",
  },
  {
    kicker: '6.2 · audio and chart', title: "음성과 도표", sub: "사람들이 환경을 위해 하는 일",
    body: `
      <p class="lede">Identify data points, patterns and trends, and connect them with what the audio adds.</p>
      <p>The chart, a hypothetical survey of ${M.SURVEY.n.toLocaleString('en-US')} adults (more than one answer allowed, so the bars add to more than 100%):</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      ${say(M.REPORT, "보도 듣기", 'report')}
      <p>The report turns the bars into words: ${M.SURVEY.rows[0][2]}% is ${ja('八割を超えました')} (over eight in ten), ${M.SURVEY.rows[1][2]}% is ${ja('約八割')}, and ${M.SURVEY.rows[4][2]}% is ${ja('四人に一人ほど')} (about one in four). It also gives the cause the chart can’t: the bag row (red) grew after plastic shopping bags began to cost money in ${M.BAG}, a national policy since July 1 of that year.</p>
      <p>A trend question asks what changed and why: ${ja('〜てから、大きく増えました')} (has risen sharply since …).</p>`,
    cam: { target: [ST.chart - 1.6, 2, 0], az: -12, el: 18, dist: 32 }, lit: 'key', look: {}, scene: 'chart',
    fig: "보도가 설명하는 막대",
  },
  {
    kicker: '6.3 · point of view', title: "대화", sub: "두 친구, 두 가지 관점",
    body: `
      <p class="lede">Determine point of view, perspective, tone or attitude. A Conversation set asks what each speaker thinks and how they feel.</p>
      <p>Two high-school friends, written for Atlas. Ken’s lines are red in the figure, Mai’s blue:</p>
      ${say(M.TALK.map(t => [t.who ? 'B' : 'A', t.ja]), "대화 듣기")}
      ${passage(M.TALK.map(t => `${M.SPEAKERS[t.who].ja}：${t.ja}`))}
      <ul>${M.SPEAKERS.map(s => `<li><b>${s.en}</b>: ${s.view}.</li>`).join('')}</ul>
      <p>Attitude lives in small words: ${ja('えっ、本当？')} is surprise; ${ja('ちょっと心配だな')}, gentle worry (${ja('ちょっと')} softens it); ${ja('確かに')} (that’s true) concedes a point before ${ja('でも')} turns back to his own view. The plain forms and ${ja('〜んだ')}, ${ja('〜よ')}, ${ja('〜な')} tell you they are friends.</p>`,
    cam: { target: [ST.talk, 1, -1], az: 0, el: 52, dist: 24 }, lit: 'lines', look: {}, scene: 'talk',
    fig: "두 견해, 한 줄씩",
  },
  {
    kicker: '6.4 · organizing structures', title: "기사가 짜이는 방식", sub: "문제, 원인, 노력, 글쓴이의 견해",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Most articles on global issues follow one shape.</p>
      <p>An article written for Atlas. ${ja(M.ARTICLE.title)}</p>
      ${passage(M.ARTICLE.lines)}
      <table class="data">${M.ARTICLE.parts.map(p => row([p.name, (p.lines.length > 1 ? `sentences ${p.lines.map(l => l + 1).join(', ')}` : `sentence ${p.lines[0] + 1}`)])).join('')}</table>
      <p>The figure lights the parts in order. The signals are worth knowing: ${ja('〜と言われている')} (it is said that) reports a cause from others; ${ja('しかし')} turns from what has been done to what the writer thinks; ${ja('〜だろう')} (probably) marks the writer’s own judgment.</p>
      <p>The question that follows is often ‘How is the article organized?’ or ‘What is the purpose of the last sentence?’ Here: it presents a problem, explains its cause, describes efforts, then argues they are not enough without individual action.</p>`,
    cam: { target: [ST.article, 2.6, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'article',
    fig: "기사의 부분, 순서대로",
  },
  {
    kicker: '6.5 · citing sources', title: "~에 따르면", sub: "〜によると、〜そうです",
    body: `
      <p class="lede">Reference and cite sources appropriately. In Japanese one pattern does it, and it frames the whole sentence.</p>
      <p>Put the source first with ${ja('によると')} (according to) and end the claim with ${ja('そうです')} (I hear, it is reported), after the plain form. In the figure the source (blue) and the claim change; the frame (red) stays:</p>
      <table class="data">${M.CITE.map(c => row([ja(`${c.src}によると、${c.claim.join('')}そうです。`), `${c.en}에 따르면 ${c.cen}.`])).join('')}</table>
      <ul>
        <li>This ${ja('そうです')} (hearsay) follows the plain form: ${ja('降るそうです')}. Don’t confuse it with ${ja('降りそうです')} (it looks like rain), which follows the stem.</li>
        <li>For a source you are presenting from: ${ja('資料2によると')}, ${ja('この調査では')}, ${ja('〜の記事に書いてあったように')}.</li>
      </ul>
      <p>On the Project Presentation, citing your sources is part of task execution; the CED’s project asks you to draw on the source packet. One ${ja('によると')} per factor is a good habit.</p>`,
    cam: { target: [ST.cite, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'cite', look: {}, scene: 'cite',
    fig: "출처, 주장, 틀",
  },
  {
    kicker: '6.6 · register', title: "세 가지 거리", sub: "보통체, 정중체, 존경어",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. In Japanese the register is in the verb.</p>
      <p>The figure asks one question (“Are you going?”) at three distances; the gap between the two people (red) is the register:</p>
      <table class="data">${M.LEVELS.map(l => row([l.name, ja(l.ja), l.to])).join('')}</table>
      <p>${ja('です・ます')} is the safe default for the exam: the Project Presentation, the Project Q&A and a reply to a teacher or a stranger all take it. Plain forms are for friends and family (and for writing in an article’s neutral style). Keigo appears when you speak to or about someone you must show respect to: a host family’s guest, a customer, an interviewer.</p>
      <p>The rubric’s language-control row on the Email Response names register outright: a reply that shifts between plain and polite loses a point there.</p>`,
    cam: { target: [ST.reg, 1.4, 0], az: 0, el: 22, dist: 32 }, lit: 'register', look: {}, scene: 'reg',
    fig: "세 가지 거리에서 같은 질문",
  },
  {
    kicker: '6.7 · honorific and humble verbs', title: "Sonkeigo와 kenjōgo", sub: "상대를 위한 특별한 동사, 나를 위한 특별한 동사",
    body: `
      <p class="lede">경어는 두 부분으로 이루어집니다. ${ja(rb('尊敬語', 'そんけいご'))}(존경어)는 존경하는 사람의 행동에, ${ja(rb('謙譲語', 'けんじょうご'))}(겸양어)는 상대를 향한 나 자신의 행동에 씁니다.</p>
      <table class="data"><tr><th></th><th>보통체</th><th>존경어</th><th>겸양어</th></tr>${M.KEIGO.map(k => row([k.en, ja(k.v), ja(kr(k.son)), ja(kr(k.ken))])).join('')}</table>
      <p>판은 동사를 하나씩 밝히며, 존경어는 빨강, 겸양어는 파랑입니다. 특별한 형태가 없는 대부분의 동사는 두 가지 패턴을 따릅니다. 존경어 ${ja('お＋stem＋になる')}(${ja('お待ちになる')}, 기다리다), 겸양어 ${ja('お＋stem＋する')}(${ja('お持ちする')}, 제가 들어 드리겠습니다).</p>
      <ul>
        <li>${ja('先生は何を召し上がりますか。')} 선생님, 무엇을 드시겠습니까?(상대의 행동: 존경어)</li>
        <li>${ja('私はコーヒーをいただきます。')} 저는 커피를 마시겠습니다.(나의 행동: 겸양어)</li>
      </ul>
      <p>시험은 경어를 많이 만들어 내라고 하지는 않지만 읽기는 평가합니다. 안내 방송, 기관의 편지, 홍보 글이 이를 쓰고, ${ja('いらっしゃる')}나 ${ja('申す')}가 익숙한 동사를 가릴 수 있습니다.</p>
`,
    cam: { target: [ST.keigo, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'keigo', look: {}, scene: 'keigo',
    fig: "동사 여섯 개, 세 가지 방식",
  },
  {
    kicker: '6.8 · raising and lowering', title: "위와 아래", sub: "누구의 행동인가?",
    body: `
      <p class="lede">존경어와 겸양어의 선택은 한 가지 질문에 달려 있습니다. 누구의 행동인가?</p>
      <p>그림에서 존경어 문장에는 선생님의 단상이 올라가고, 겸양어 문장에는 내 단상이 가라앉습니다. 어느 쪽이든 둘 사이의 거리가 커지고, 그 거리가 곧 존경입니다.</p>
      <table class="data">${M.UPDOWN.map(u => row([ja(u.ja), u.en, u.form])).join('')}</table>
      <ul>
        <li>자기 자신에게는 존경어 동사를 절대 쓰지 마세요. ${ja('私がいらっしゃいます')}는 대표적인 오류입니다.</li>
        <li>바깥사람에게 말할 때는 자기 가족도 “나”에 속합니다(1장의 uchi/soto 구분). ${ja('父が申しておりました')}, 아버지가 그렇게 말씀하셨습니다.</li>
        <li>업무 이메일이나 매장 안내 방송에는 겸양 표현이 가득합니다. ${ja('お待ちしております')}(방문을 기다리겠습니다), ${ja('ご案内いたします')}(안내해 드리겠습니다).</li>
      </ul>
`,
    cam: { target: [ST.updown, 1.6, 0], az: 0, el: 16, dist: 18 }, lit: 'updown', look: {}, scene: 'updown',
    fig: "상대를 높이거나 나를 낮춘다",
  },
  {
    kicker: '6.9 · comparison', title: "비교하기", sub: "より, のほうが, 一番",
    body: `
      <p class="lede">문화와 세계에 관한 이야기의 대부분은 비교를 이용합니다. 어느 쪽이 더 크고, 더 오래되고, 더 낫고, 더 흔한가.</p>
      <p>그림은 일본에서 가장 높은 산 세 개를 축척으로 솟아오르게 합니다.</p>
      <table class="data">${M.PEAKS.map(p => row([ja(rb(p.ja, p.read)), p.en, `${p.m.toLocaleString('en-US')} m`])).join('')}</table>
      <ul>
        <li>둘: ${ja('富士山は北岳より高いです。')} 후지산은 기타다케보다 높습니다.(${ja('より')} = ~보다, 비교 대상 뒤에 옴.)</li>
        <li>묻기: ${ja('北岳と奥穂高岳と、どちらのほうが高いですか。')} — ${ja('北岳のほうが、少し高いです。')}(${M.PEAKS[1].m - M.PEAKS[2].m} m 차이로)</li>
        <li>셋 이상: ${ja('日本の山の中で、富士山が一番高いです。')} 일본의 산 가운데 후지산이 가장 높습니다(빨강).</li>
        <li>같음: ${ja('〜と同じぐらい')}(~만큼 …한). 같지 않음: ${ja('〜ほど…ない')}(${ja('奥穂高岳は富士山ほど高くない')}).</li>
      </ul>
      <p>이것들은 문화 비교(다음 쪽)와 질의응답의 비교 문제에 쓰는 도구입니다.</p>
`,
    cam: { target: [ST.compare, 2.8, 0], az: -8, el: 16, dist: 34 }, lit: 'peaks', look: {}, scene: 'compare',
    fig: "더 높은, 그리고 가장 높은",
  },
  {
    kicker: '6.10 · cultural comparison', title: "공동체 비교하기", sub: "일본과 미국의 학교",
    body: `
      <p class="lede">Compare cultural products, practices and perspectives among distinct communities. The figure ties four points of school life across two columns.</p>
      <table class="data"><tr><th></th><th>Japan</th><th>US</th></tr>${M.COMPARE.map(c => row([c.topic, ja(c.jp), c.us])).join('')}</table>
      <p>A good comparison does three things: names the point, says how it is similar or different, and explains why. ${ja('日本の学校では、生徒が自分で教室を掃除します。アメリカでは、たいてい学校の職員が掃除します。日本では、自分たちが使う場所は自分たちできれいにするという考え方があるからだと思います。')}</p>
      <p>The words that build it: ${ja('〜では')} (in …), ${ja('一方')} (on the other hand), ${ja('〜と違って')} (unlike …), ${ja('〜と同じように')} (like …), ${ja('どちらも')} (both). A similarity counts as much as a difference: ${ja('どちらの国でも、放課後の部活動が人気です')}.</p>`,
    cam: { target: [ST.columns, 2, 0], az: 0, el: 22, dist: 40 }, lit: 'compare', look: {}, scene: 'columns',
    fig: "항목별로 이어진 두 학교",
  },
  {
    kicker: '6.11 · organizing an opinion', title: "틀이 있는 의견", sub: "입장, 이유, 예, 결론",
    body: `
      <p class="lede">Apply an appropriate organizational structure. For an opinion, four parts in a fixed order do the job in speech and in writing.</p>
      <table class="data">${M.OPINION.map(o => row([ja(o.key), ja(o.ja), o.en])).join('')}</table>
      <p>The figure slides out each part in turn. ${ja('〜と思います')} states the position politely; ${ja('なぜなら〜からです')} gives the reason (or a simple ${ja('〜ので')}); ${ja('たとえば')} brings the example the rubrics ask for; ${ja('だから')} or ${ja('このように')} closes.</p>
      ${one(M.OPINION.map(o => o.ja).join(''), "들어 보기: 의견 전체")}
      <p>On the Project Q&A, 40 seconds holds exactly this: one sentence each, and you have answered fully.</p>`,
    cam: { target: [ST.opinion, 1, 0], az: -10, el: 40, dist: 22 }, lit: 'opinion', look: {}, scene: 'opinion',
    fig: "네 부분, 순서대로",
  },
  {
    kicker: '6.12 · reflecting on significance', title: "그것이 뜻한 것", sub: "일본과 세계의 네 순간",
    body: `
      <p class="lede">Reflect on the significance of cultural products, practices and perspectives. Not what happened, but what it meant to the people it happened to.</p>
      <table class="data">${M.EVENTS.map(e => row([`${e.year}`, ja(rb(e.ja, e.read)), e.en])).join('')}</table>
      <p>The figure raises the dates on a strip. A reflection takes one and says why it mattered: ${ja('一九六四年の東京オリンピックは、戦争の後の日本が世界に戻ったことを示す大会だったと言われています。新幹線もこの年に開業しました。')} (The 1964 Tokyo Olympics are said to have shown Japan’s return to the world after the war; the Shinkansen opened the same year.)</p>
      <p>Reflection language: ${ja('〜にとって大切な意味があった')} (had important meaning for …), ${ja('〜をきっかけに')} (with … as the turning point), ${ja('今でも〜')} (even now …). Hedge a judgment that isn’t yours: ${ja('〜と言われています')}.</p>`,
    cam: { target: [ST.history, 1.4, 0], az: 0, el: 28, dist: 40 }, lit: 'e2', look: {}, scene: 'history',
    fig: "네 개의 날짜와 그것이 뜻한 것",
  },
  {
    kicker: '6.13 · the Project Q&A', title: "비교 문제", sub: "질문 넷, 그중 하나는 비교",
    body: `
      <p class="lede">프로젝트 질의응답에서 문화 이해 행은 ‘적어도 한 답에서 문화 비교, 또는 문화적 관점과 문화적 산물/실천의 관계에 대한 성찰’을 요구합니다. 미리 계획하세요.</p>
      <p>환경에 관한 발표를 가정한 연습 세트로, 각 질문을 ${M.QA.plays}번 듣고 ${M.QA.seconds}초 동안 답합니다(시험의 ${M.QA.weight}%, ${M.QA.points}점):</p>
      ${say(M.QA.intro, "듣기: 도입", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `질문 ${i + 1}`, kind: 'prompt', plays: M.QA.plays })} <i>${M.QA.en[i]}</i></li>`).join('')}</ol>
      <p>3번 질문은 비교를 대놓고 요구하고, 4번 질문은 성찰을 청합니다. 40초짜리 비교: ${ja('私の町でもごみを分別しますが、日本ほど細かくありません。日本では「もったいない」という考え方があるので、リサイクルを大切にしていると思います。')}</p>
      <ul>
        <li>두 공동체를 모두 말하고, 비슷한 점이나 다른 점 하나를 들고, 관점으로 설명하세요.</li>
        <li>${ja('です・ます')}를 유지하세요. 대화 상대가 그것을 씁니다.</li>
        <li>흐름을 놓치면 틀로 다시 시작하세요: ${ja('私の意見は〜です。なぜなら〜')}.</li>
      </ul>
`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "간격을 가로지르는 질문",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "북쪽의 시레토코에서 남쪽의 이리오모테까지의 일본.", facts: () => [["자연 세계유산", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map((s, i) => [`s${i}`, { text: `${s.name} (${s.ja}): ${s.what}.`, facts: () => [['inscribed', `${s.year}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}(${p.ja}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `성인 ${M.SURVEY.n.toLocaleString('en-US')}명의 설문(가상): 환경을 위해 하는 일. 복수 응답이 가능했다.`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: `보도가 설명하는 행: 자기 가방, ${M.BAG}년에 쇼핑백이 유료가 된 뒤 늘었다.`, facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "음성 자료: 기자와 쇼핑객, Atlas를 위해 씀.", facts: () => [['lines', `${M.REPORT.length}`]] },
  pair: { text: "켄과 마이, 두 친구: 가까운 사이라서 보통체로 말한다.", facts: () => M.SPEAKERS.map(s => [s.en, s.view]) },
  lines: { text: "대화를 한 줄씩. 켄의 대사는 빨강, 마이의 대사는 파랑.", facts: s => { const k = M.turn(s, 'talk', M.TALK.length).k; return [[`line ${k + 1}`, M.TALK[k].ja]]; } },
  article: { text: "Atlas를 위해 쓴 기사: 문제, 원인, 지금까지의 노력, 글쓴이의 견해.", facts: s => { const u = M.articleU(M.U(s, 'article')); return [['lit', M.ARTICLE.parts.filter((_, i) => u[i] > 0.5).map(p => p.name).join(', ') || "아직 없음"]]; } },
  cite: { text: "인용: 출처는 によると로, 주장은 보통체로, 그다음 そうです.", facts: s => { const c = M.CITE[M.citeU(M.U(s, 'cite')).k]; return [['source', c.src], ['claim', c.claim.join('')]]; } },
  register: { text: "거리로서의 말씨: 멀수록 동사가 더 격식을 갖춘다.", facts: s => { const l = M.LEVELS[M.regU(M.U(s, 'reg')).k]; return [[l.name, l.ja], ['to', l.to]]; } },
  keigo: { text: "존경어 동사는 상대의 행동을 높이고, 겸양어 동사는 나의 행동을 낮춘다.", facts: s => { const k = M.KEIGO[M.turn(s, 'keigo', M.KEIGO.length).k]; return [[k.v, `${k.son} · ${k.ken}`]]; } },
  updown: { text: "누구의 행동인가? 상대의 행동: 존경어, 상대를 높인다. 나의 행동: 겸양어, 나를 낮춘다.", facts: s => { const d = M.UPDOWN[M.updownU(M.U(s, 'updown')).k]; return [['now', d.form]]; } },
  peaks: { text: "축척으로 그린 일본에서 가장 높은 산 세 개.", facts: () => M.PEAKS.map(p => [p.en, `${p.m.toLocaleString('en-US')} m`]) },
  compare: { text: "일본(왼쪽)과 미국(오른쪽)의 학교, 항목별로 이어짐.", facts: () => M.COMPARE.map(c => [c.topic, c.same ? 'similar' : 'different']) },
  opinion: { text: "네 부분으로 된 의견: 입장, 이유, 예, 결론.", facts: s => { const o = M.OPINION[M.opinionU(M.U(s, 'opinion')).k]; return [[o.key, o.en]]; } },
  years: { text: "일본과 세계, 1840년부터 2030년까지.", facts: () => M.EVENTS.map(e => [`${e.year}`, e.ja]) },
  ...Object.fromEntries(M.EVENTS.map((e, i) => [`e${i}`, { text: `${e.year}: ${e.en}.`, facts: () => [["일본어로", e.ja]] }])),
  people: { text: "대화 상대(녹음)와 나. 각 질문은 두 번 들리고, 40초 동안 답한다.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "미리 본 적 없는 네 개의 질문. 3번 질문은 비교를 요구한다.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.en[k]]]; } },
};
