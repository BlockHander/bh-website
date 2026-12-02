// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the article, the ad, the emails, the audio scripts) is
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

export const PAGES = [
  {
    kicker: "5장", title: "현대 생활", sub: "학교, 일, 음식, 여가, 여행",
    body: `
      <p class="lede">Unit 5 asks how traditions shape contemporary life, and what shapes a person’s choices: school, work, food, health, media, sports, travel.</p>
      <p>The figure runs one weekday of a Japanese high-school student (a hypothetical but common pattern): ${M.BLOCKS.map(b => `${ja(rb(b.ja, b.read))} (${b.en}) ${M.hm(b.t0)}–${M.hm(b.t1)}`).join(', ')}. Club activities (${ja('部活')}, red) are where many students spend their afternoons, often six days a week.</p>
      <p>Unit 5’s interpretive objectives are the hardest in the course: synthesize meaning to draw logical conclusions, and infer implied meaning through context. Its task types: Audio Report, Conversation, Article, Article and Chart, Promotional Material. Its written tasks are the two on the exam’s writing part: the <b>Story Narration</b> and the <b>Email Response</b>. And it asks for all three cultural objectives, describing, comparing and reflecting.</p>`,
    cam: { target: [ST.day + 1, 0.6, 0], az: -48, el: 28, dist: 30 }, lit: 'b1', look: {}, scene: 'day',
    fig: "평일 하루",
  },
  {
    kicker: '5.1 · cultural products, practices, perspectives', title: "학교 급식", sub: "학생들이 배식하고, 그다음엔 청소한다",
    body: `
      <p class="lede">At most Japanese elementary and junior-high schools, lunch is part of the school day, and students run it.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.eg}.</li>`).join('')}</ul>
      <p>The <b>product</b> (blue) is the tray: ${ja(rb('給食', 'きゅうしょく'))}, one menu for everyone, eaten in the classroom with the teacher. The <b>practice</b>: students on ${ja(rb('給食当番', 'きゅうしょくとうばん'))}, in white coats and caps, serve their classmates; everyone says ${ja('いただきます')} together; afterwards the class cleans its own room (${ja(rb('掃除', 'そうじ'))}).</p>
      <p>The <b>perspective</b> (red): school teaches how to live in a group, taking turns and taking responsibility, as well as subjects. Reflect on the significance of a practice like this: not just that students clean, but what a school that has them clean believes.</p>`,
    cam: { target: [ST.ppp, 1, -0.6], az: -20, el: 32, dist: 32 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "관점 위에 놓인 급식",
  },
  {
    kicker: '5.2 · inferring implied meaning', title: "화자는 얼마나 확신할까?", sub: "かもしれない, そうだ, でしょう, はずだ",
    body: `
      <p class="lede">Infer implied meaning through context. Japanese speakers rarely state things flatly; the sentence ending tells you how sure they are.</p>
      <table class="data">${M.SURE.map(w => row([ja(w.ja), w.en, ja(w.eg)])).join('')}</table>
      <p>The figure orders them from less sure to more sure (the heights show the order, not a measure). Now a conversation between two club members (written for Atlas):</p>
      ${say(M.CONVO, "대화 듣기")}
      <p>What can you infer? Yuto has had a cough since yesterday (${ja('ずっとせきが出ていて')}), so he missed practice. His friend thinks he <i>might</i> miss tomorrow’s game (${ja('無理かもしれない')}). He will play anyway, and his reason, ${ja('キャプテンだし、みんなに迷惑をかけたくないから')}, says what he values: not letting the team down. A question asking “What does Yuto’s answer suggest about him?” wants that inference, which no single line states.</p>
      <p>Also listen for the trailing ${ja('…')}: a sentence left unfinished (${ja('熱はないんだけど')}, I don’t have a fever, but…) asks the listener to fill in the rest.</p>`,
    cam: { target: [ST.sure, 1.2, 0], az: 0, el: 22, dist: 24 }, lit: 'sure', look: {}, scene: 'sure',
    fig: "'아마'에서 '틀림없이'까지",
  },
  {
    kicker: '5.3 · drawing conclusions', title: "기사와 도표", sub: "학교 동아리, 숫자와 글로",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. An Article and Chart set asks what follows from the two together.</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      ${passage(M.ARTICLE)}
      <p>The article puts the chart into words: ${ja('約八割')} (about eight in ten) is the two club rows together, ${M.IN}%; ${ja('半分を超えた')} is sports clubs at ${M.SURVEY.rows[0][2]}%; ${ja('五人に一人ほど')} is the red bar, ${M.SURVEY.rows[M.CHART_KEY][2]}%. Then it adds what the chart can’t: why some students have no club (part-time jobs, cram school) and that more clubs now rest two days a week.</p>
      <p>A conclusion question might ask which statement both sources support (most students belong to a club) or what the article suggests about club life (it is changing to allow more rest). A choice that is true of the chart but contradicted by the article, or the other way round, is the usual trap.</p>`,
    cam: { target: [ST.chart - 3, 1.6, 0], az: -10, el: 18, dist: 30 }, lit: 'key', look: {}, scene: 'chart',
    fig: "동아리가 없는 학생들",
  },
  {
    kicker: '5.4 · giving and receiving', title: "줬다, 나에게 줬다, 받았다", sub: "あげる, くれる, もらう",
    body: `
      <p class="lede">일본어에는 한 번의 주고받음에 쓰는 동사가 세 개 있으며, 어느 것을 쓸지는 나를 기준으로 한 방향에 달려 있습니다.</p>
      <table class="data">${M.GIVE.map(g => row([ja(g.v), ja(g.s), g.en, g.rule])).join('')}</table>
      <p>그림에서 책이 나(파랑)와 친구 사이를 오가고, 화살표(빨강)가 방향을 보여 줍니다. ${ja('あげる')}은(는) 나에게서 멀어지는 방향이고, ${ja('くれる')}은(는) 나를 향하는 방향입니다. ${ja('もらう')}은(는) 받는 사람을 주어로 하여 같은 안쪽 방향의 선물을 나타내며, 주는 사람은 ${ja('に')} 또는 ${ja('から')}(으)로 표시합니다.</p>
      <ul>
        <li>'우리 쪽'은 나로 칩니다. ${ja('友だちが妹にケーキをくれました')} (내 친구가 내 여동생에게 케이크를 주었다).</li>
        <li>て형과 함께 쓰면 호의를 나타냅니다. ${ja('母が駅まで送ってくれました')}, 어머니가 친절하게 나를 역까지 차로 데려다 주셨다. 일본어는 고맙다는 말을 하지 않고도 이렇게 감사를 표하며, 이야기 서술에서는 이런 표현에 점수를 줍니다.</li>
      </ul>
    `,
    cam: { target: [ST.give, 1.4, 0.4], az: 0, el: 26, dist: 22 }, lit: 'dir', look: {}, scene: 'give',
    fig: "선물이 가는 방향",
  },
  {
    kicker: '5.5 · the te-iru form', title: "진행 중, 또는 여전히 사실", sub: "〜ている의 두 가지 의미",
    body: `
      <p class="lede">て형 + ${ja('いる')}에는 두 가지 의미가 있고, 어느 쪽인지는 동사가 정합니다.</p>
      <table class="data">${M.TEIRU.map(t => row([ja(t.s), t.en, t.kind])).join('')}</table>
      <p>시간선에서 빨간 구간이 ${ja('〜ている')}이(가) 나타내는 부분입니다. 동작 동사(${ja('見る')}, ${ja('食べる')}, ${ja('勉強する')})와 쓰면 지금을 가로질러 계속되는 동작이고, 변화 동사(${ja('結婚する')}, ${ja('住む')}, ${ja('知る')}, ${ja('来る')})와 쓰면 그 변화가 남긴 상태입니다. 파란 말뚝은 변화가 일어난 순간이고, 빨간 구간은 거기서 지금까지 이어집니다.</p>
      <ul>
        <li>${ja('東京に住んでいます')}: 나는 도쿄에 산다(이사 와서 지금도 산다).</li>
        <li>${ja('田中さんを知っていますか')}: 다나카를 아세요? (${ja('知りますか')}이(가) 아닙니다.)</li>
        <li>습관도 마찬가지입니다. ${ja('毎朝ジョギングをしています')}, 나는 매일 아침 조깅을 한다.</li>
      </ul>
    `,
    cam: { target: [ST.teiru, 0.8, 0.4], az: 0, el: 30, dist: 24 }, lit: 'span', look: {}, scene: 'teiru',
    fig: "동작과 상태",
  },
  {
    kicker: '5.6 · culturally relevant expressions', title: "하루 동안의 표현", sub: "정해진 표현과 그 대답",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Some phrases go with fixed moments of the day, and a student who uses them sounds like someone who has lived there.</p>
      <table class="data"><tr><th>phrase</th><th>when</th><th>the reply</th></tr>${M.PHRASES.map(p => row([ja(p.ja), p.en, p.reply ? ja(p.reply) : '—'])).join('')}</table>
      <p>The figure lights them along a day. None translates well: ${ja('いただきます')} is literally “I humbly receive,” a thanks to everyone (and everything) that made the meal. ${ja('おつかれさまでした')} acknowledges shared effort, said to teammates after practice or colleagues after work.</p>
      <p>In a Story Narration they are the culturally relevant expressions the language-control row looks for: ${ja('「いってきます！」と言って、家を出ました。')}</p>
      ${one('ただいま。今日は部活で疲れたけど、楽しかったよ。', "들어 보기: 집에 돌아와서")}`,
    cam: { target: [ST.phrases, 0.8, 0.4], az: 0, el: 32, dist: 26 }, lit: 'phrases', look: {}, scene: 'phrases',
    fig: "하루에 걸친 정형 표현",
  },
  {
    kicker: '5.7 · cultural comparison', title: "학교생활 비교", sub: "항목별로, 그 아래에 관점을 붙여서",
    body: `
      <p class="lede">Compare cultural products, practices, and perspectives among distinct communities. The Project Q&A asks for a comparison in at least one answer.</p>
      <table class="data"><tr><th>Japan</th><th></th><th>many US schools</th></tr>${M.COMPARE.map(c => row([ja(c.a), c.ae, c.b])).join('')}</table>
      <p>The figure ties each row across (red to blue). A comparison earns the point when it goes past the list to a reason: ${ja('日本では生徒が掃除をしますが、アメリカでは清掃員がします。日本の学校は、自分たちの場所を自分たちで大切にすることを教えているのだと思います。')}</p>
      <p>Useful frames: ${ja('〜では…が、〜では…')} (in A …, but in B …), ${ja('〜と同じように')} (just as), ${ja('〜と違って')} (unlike), ${ja('一方')} (on the other hand). Avoid judging one side better; the rubric asks for understanding, not a verdict.</p>`,
    cam: { target: [ST.compare, 2.6, 0], az: 0, el: 16, dist: 34 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "일본과 미국의 많은 학교, 항목별로",
  },
  {
    kicker: '5.8 · aizuchi', title: "소리 내어 듣기", sub: "대화를 이어 가는 짧은 맞장구",
    body: `
      <p class="lede">일본어에서는 듣는 사람도 말을 합니다. ${ja(rb('相づち', 'あいづち'))}(이)라고 하는 짧은 대답이 듣고 있음을 보여 줍니다.</p>
      <table class="data">${M.AIZUCHI.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>그림은 이 표현들을 듣는 사람에서 말하는 사람에게로 하나씩 보냅니다. 전화에서 침묵은 연결이 끊긴 것처럼 들릴 수 있습니다. 알맞은 때의 ${ja('なるほど')}나 ${ja('そうですね')}은(는) 말을 끊는 것이 아니라 좋은 예절의 일부입니다.</p>
      <p>시험에서 ${ja('そうですね')}은(는) 생각하는 동안 답을 시작하는 자연스러운 방법이기도 하며, 프로젝트 Q&A 답변의 첫 1초를 침묵이나 “음”보다 훨씬 낫게 채워 줍니다. ${ja('そうですね…。私がこのテーマを選んだのは、…')}</p>
    `,
    cam: { target: [ST.aizuchi, 1.6, 0], az: -6, el: 20, dist: 22 }, lit: 'aizuchi', look: {}, scene: 'aizuchi',
    fig: "듣는 사람의 맞장구",
  },
  {
    kicker: '5.9 · promotional material', title: "광고", sub: "여행: 무엇을 제공하고, 어떤 조건인가",
    body: `
      <p class="lede">Promotional Material on the reading part is an ad, a brochure or a web page; the questions ask what it offers, to whom, and under what conditions.</p>
      <p>An ad for an inn in the mountains (written for Atlas; hypothetical):</p>
      ${passage(M.AD)}
      <p>The price line (red): ${ja('平日のご宿泊は、一泊二食付きで一万二千円')}, weekdays ${M.AD_PRICE.toLocaleString('en-US')} yen a night with two meals. The condition (blue): the free shuttle needs a reservation, ${ja('要予約')}. And the last line rules out pets in the inn’s politest way, ${ja('ご遠慮ください')} (literally “please refrain”).</p>
      <p>Drawing conclusions: the price is for weekdays, so a question about a Saturday stay can’t be answered from the ad; someone with a dog should look elsewhere. Ads reward reading every condition.</p>
      <p>Note the honorific language of service: ${ja('ご覧いただけます')}, ${ja('お客様')}, ${ja('ご宿泊')}. Chapter 6 takes it apart.</p>`,
    cam: { target: [ST.promo, 2.4, 0], az: -6, el: 8, dist: 20 }, lit: 'ad', look: {}, scene: 'promo',
    fig: "가격과 조건",
  },
  {
    kicker: '5.10 · the Story Narration', title: "이야기 서술", sub: "그림 4장, 완결된 이야기 하나",
    body: `
      <p class="lede">첫 번째 쓰기 과제: 그림 4장과 그 그림을 따라가는 완결된 이야기입니다. 시험의 ${M.WRITE.weight}%(${M.STORY.points}점)입니다.</p>
      <p>CED의 지시문: ‘Use all four pictures to narrate a complete story that follows the order of the pictures.’ 그림마다 한 문장씩, 각각 연결어로 시작하는 모범 답안(그림의 빨강):</p>
      <table class="data">${M.STORY.panels.map((p, i) => row([`${i + 1}`, p.en, ja(p.ja)])).join('')}</table>
      <p>채점 기준의 항목: ${M.STORY.rows.map(([r, n]) => `${r} (${n})`).join(', ')}. 각 항목에서 최고점을 받으려면:</p>
      <ul>
        <li><b>서사:</b> 그림 4장을 모두 쓰고, 그림에 나오지 않는 세부 내용과 대화를 더하기: ${ja('「あっ、遅刻だ！」')}.</li>
        <li><b>구성:</b> 처음, 중간, 끝이 있고 다양한 장치로 이어져 있기: ${ja('ある朝、それから、すると、ところが、最後に')}.</li>
        <li><b>언어 통제:</b> 처음부터 끝까지 과거 시제, て형, ${ja('〜ながら')}, ${ja('〜てしまう')}(후회), ${ja('〜てくれる')}(호의) 사용.</li>
      </ul>
    `,
    cam: { target: [ST.story, 0.6, 0.4], az: 0, el: 50, dist: 38 }, lit: 'connectors', look: {}, scene: 'story',
    fig: "그림 4장, 연결어 4개",
  },
  {
    kicker: '5.11 · the Email Response', title: "이메일 답장", sub: "질문 두 개, 답 두 개, 알맞은 말투로",
    body: `
      <p class="lede">The second writing task: an email from a friend or someone in the community that asks for two things; you reply to both. It is ${M.WRITE.weight}% of the exam (${M.WRITE.points} points).</p>
      <p>An email written for Atlas. ${ja(`差出人：${M.MAIL.from}　件名：${M.MAIL.subject}`)}</p>
      ${passage(M.MAIL.lines)}
      <p>The two requests are sentences ${M.MAIL.asks.map(i => i + 1).join(' and ')}: what high-school students in your country do on weekends, and which you prefer, weekends or weekdays, and why. The reply in four parts, slid out in the figure:</p>
      <table class="data">${M.REPLY.map(r => row([ja(r.ja), r.en, ja(r.eg)])).join('')}</table>
      <p>Register is scored in the language-control row: the writer uses ${ja('です・ます')}, so you do too, all the way through. Answering only one question caps message development at 2 of 3.</p>`,
    cam: { target: [ST.email, 1, 0], az: -10, el: 40, dist: 24 }, lit: 'reply', look: {}, scene: 'email',
    fig: "인사, 두 가지 답, 맺음말",
  },
  {
    kicker: "시험 · 쓰기 영역", title: "둘을 합쳐 삼십 분", sub: "이야기와 이메일의 시간 배분",
    body: `
      <p class="lede">The two writing tasks share one block of ${M.WRITE.minutes} minutes, and you type both in Japanese.</p>
      <p>The figure splits it evenly, about ${M.WRITE.story} minutes for the story (blue) and ${M.WRITE.email} for the email (red); both are worth ${M.WRITE.points} points. In each:</p>
      <ul>
        <li>Two minutes planning: for the story, a connector and a detail per picture; for the email, which sentences ask the two questions.</li>
        <li>Ten minutes writing; three minutes rereading for particles, verb endings, and the kanji-kana conversion your keyboard chose (${ja('はし')}: ${ja('橋')} or ${ja('箸')}?).</li>
      </ul>
      <p>Typing Japanese means typing the reading in roman letters and converting: <i>kyou</i> → ${ja('今日')}. If a conversion goes wrong, kana is always acceptable; a wrong kanji is a spelling error.</p>`,
    cam: { target: [ST.write, 0.6, 0.4], az: 0, el: 34, dist: 24 }, lit: 'em', look: {}, scene: 'write',
    fig: "이야기, 그다음 이메일",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  day: { text: "고등학생 한 명의 평일 하루(가상): 학교, 동아리, 학원.", facts: s => [['now', M.hm(M.dayU(M.U(s, 'day')))]] },
  ...Object.fromEntries(M.BLOCKS.map((b, i) => [`b${i}`, { text: `${b.ja} (${b.read}): ${b.en}.`, facts: () => [['from', M.hm(b.t0)], ['to', M.hm(b.t1)]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}(${p.ja}).`, facts: () => [['here', p.eg]] }])),
  sure: { text: "화자가 얼마나 확신하는지 알려 주는 문장 끝 표현, 덜 확신하는 쪽에서 더 확신하는 쪽으로.", facts: s => { const w = M.SURE[M.turn(s, 'sure', M.SURE.length).k]; return [[w.ja, w.en]]; } },
  chart: { text: `학생 ${M.SURVEY.n.toLocaleString('en-US')}명 대상 조사(가상): 학교 동아리 가입 현황.`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: "기사의 세 번째 문장이 다루는 항목: 학생 5명 중 약 1명은 어느 동아리에도 속하지 않습니다.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`], ["동아리에 속해 있음", `${M.IN}%`]] },
  article: { text: "Atlas를 위해 쓴 기사: 같은 조사에 대한 5개의 문장.", facts: () => [['sentences', `${M.ARTICLE.length}`]] },
  pair: { text: "나(파랑)와 친구.", facts: s => { const g = M.GIVE[M.turn(s, 'give', M.GIVE.length).k]; return [[g.v, g.en]]; } },
  book: { text: "주고받는 물건.", facts: () => [['verbs', "あげる · くれる · もらう"]] },
  dir: { text: "선물의 방향: 나에게서 멀어지면 あげる, 나를 향하면 くれる(또는 내가 주어일 때 もらう).", facts: s => [['rule', M.GIVE[M.turn(s, 'give', M.GIVE.length).k].rule]] },
  teiru: { text: "과거에서 미래로 이어지는 시간선, 가운데가 지금.", facts: s => [['now', M.TEIRU[M.teiruU(M.U(s, 'teiru')).k].s]] },
  span: { text: "〜ている가 나타내는 것: 지금 진행 중인 동작, 또는 지금까지 이어지는 상태.", facts: s => [['kind', M.TEIRU[M.teiruU(M.U(s, 'teiru')).k].kind]] },
  event: { text: "상태를 시작시킨 변화: 그는 결혼했고, 지금도 결혼한 상태이다.", facts: () => [['verb', '結婚する']] },
  phrases: { text: "하루 중 정해진 순간의 정형 표현.", facts: s => { const p = M.PHRASES[M.turn(s, 'phrases', M.PHRASES.length).k]; return [[p.ja, p.en]]; } },
  compare: { text: "학교생활 비교: 왼쪽은 일본, 오른쪽은 미국의 많은 학교.", facts: () => M.COMPARE.map(c => [c.ae, c.b]) },
  talk: { text: "말하는 사람과 듣는 사람.", facts: () => [['aizuchi', `흔한 표현 ${M.AIZUCHI.length}개`]] },
  aizuchi: { text: "맞장구(Aizuchi): 듣는 사람의 짧은 대답.", facts: s => { const a = M.AIZUCHI[M.turn(s, 'aizuchi', M.AIZUCHI.length).k]; return [[a[0], a[1]]]; } },
  ad: { text: "Atlas를 위해 쓴 료칸 광고: 홍보물.", facts: () => [["평일 요금", `${M.AD_PRICE.toLocaleString('en-US')}엔, 식사 2끼`], ['shuttle', "무료, 예약제"]] },
  panels: { text: "그림 4장: 지각, 달리기, 떠나는 열차, 아버지가 태워 주는 차.", facts: () => M.STORY.panels.map((p, i) => [`${i + 1}`, p.en]) },
  connectors: { text: "이야기의 각 부분을 여는 연결어.", facts: () => M.STORY.panels.map((p, i) => [`picture ${i + 1}`, p.c]) },
  reply: { text: "4부분 답장: 인사, 질문별 답, 맺음말.", facts: s => { const k = M.emailU(M.U(s, 'email')).findIndex(v => v > 0.5); return [['part', k < 0 ? '—' : M.REPLY[k].en]]; } },
  clock: { text: "쓰기 영역: 두 과제를 합쳐 삼십 분.", facts: s => [['minute', M.writeU(M.U(s, 'write')).toFixed(1)]] },
  st: { text: "이야기 서술: 약 15분.", facts: () => [['points', `${M.STORY.points}`]] },
  em: { text: "이메일 답장: 약 15분.", facts: () => [['points', `${M.WRITE.points}`]] },
};
