// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the flyer, the conversation, the email, the story) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced
// through listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where
// it is quoted.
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
    kicker: "2장", title: "언어와 문화", sub: "언어가 그것을 쓰는 사람들을 어떻게 품는가",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: who you are talking to changes the words you choose, and the words a language borrows tell its history.</p>
      <p>Japanese travelled with the people who left Japan. The figure lights Japan (red), then two of the places where organized emigration began (blue): ${M.ABROAD.map(a => `${a.name} (${ja(a.ja)}), ${a.year}`).join('; ')}. The first, in ${M.HAWAII.year}, went to ${M.HAWAII.name} (${ja(M.HAWAII.ja)}), off this map in the mid-Pacific. Brazil now has the largest community of Japanese descent outside Japan, and in São Paulo and Honolulu Japanese is still a heritage language passed between generations.</p>
      <p>The unit’s learning objectives are about reading people as well as words: who a text is for and what its speaker thinks and feels. Its grammar is the grammar of relationships and of storytelling: the levels of politeness, and the te-form that strings actions into a story. Its free-response tasks are the two writing questions, the <b>Story Narration</b> and the <b>Email Response</b>.</p>
      <p>The essential question: ${ja('言語と文化はどのように影響し合っていますか。')} (How do language and culture influence each other?)</p>`,
    cam: { target: [ST.map + 5.1, 0, 0.7], az: 0, el: 70, dist: 136 }, lit: 'japan', look: {}, scene: 'map',
    fig: "세계 속의 일본어",
  },
  {
    kicker: '2.1 · register', title: "거리로서의 공손함", sub: "보통체, です・ます, 경어",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. In Japanese the register is in the verb itself.</p>
      <p>The figure stands the same question at three distances, one lit at a time:</p>
      <table class="data"><tr><th>level</th><th>to</th><th>says</th></tr>${M.LEVELS.map(l => row([`${ja(rb(l.ja, l.read))} ${l.name}`, l.to, `${ja(l.say)}<br>${l.en}`])).join('')}</table>
      <p>Keigo works two ways: <b>honorific</b> verbs raise the other person (their actions), <b>humble</b> verbs lower you (your actions toward them). A few common verbs have their own words:</p>
      <table class="data"><tr><th></th><th>polite</th><th>honorific (them)</th><th>humble (me)</th></tr>${M.KEIGO.map(k => row([k.en, ja(k.polite), ja(k.hon), ja(k.hum)])).join('')}</table>
      <p>For the exam, です・ます is the safe default: the Email Response to a teacher or community member and every spoken task. Mixing levels (${ja('行く')} in one sentence, ${ja('行きます')} in the next) is the register slip the rubric’s language-control row names: ‘shifts between registers.’</p>
      ${one('先生も、明日の発表会にいらっしゃいますか。', "들어 보기: 선생님께 쓰는 경어")}`,
    cam: { target: [ST.reg, 1, 0], az: 0, el: 40, dist: 40 }, lit: 'lv1', look: {}, scene: 'reg',
    fig: "세 가지 거리에서 같은 질문",
  },
  {
    kicker: '2.2 · the intended audience', title: "누구를 위한 글인가?", sub: "홍보물과 그 독자",
    body: `
      <p class="lede">Determine the intended audience. A text names its readers, or shows them in its words.</p>
      <p>A flyer, written for Atlas (the library is hypothetical):</p>
      ${passage(M.FLYER.lines)}
      <p>The audience is in line ${M.FLYER.audience + 1} (red): ${ja('小学生のみなさん')}, elementary-school children. The clues pile up: the easy invitation ${ja('〜してみませんか')} (why not try …?), the reassurance that beginners are welcome, and the kana-heavy spelling. Line ${M.FLYER.also + 1} (blue) adds a second group: ${ja(`${rb('保護者', 'ほごしゃ')}の方`)}, parents or guardians, addressed more formally with ${ja('ご参加いただけます')}.</p>
      <p>Audience questions ask ‘For whom is this flyer intended?’ The wrong choices are usually people the text mentions but does not address: here, the teacher (${ja('先生')}) or the library staff.</p>
      <p>Words to know: ${ja('書道')} (calligraphy), ${ja('筆')} (brush), ${ja('持ち物')} (what to bring), ${ja('もうしこみ')} (sign-up).</p>`,
    cam: { target: [ST.promo, 2.6, 0], az: -6, el: 8, dist: 22 }, lit: 'flyer', look: {}, scene: 'promo',
    fig: "독자를 밝히는 줄",
  },
  {
    kicker: '2.3 · point of view', title: "두 가지 관점", sub: "직장에서의 경어에 관한 대화",
    body: `
      <p class="lede">Determine the points of view, perspectives, tone, or attitude. Conversation is a listening task type: two speakers, and questions on what each one thinks.</p>
      <p>Two students talk about a part-time job (written for Atlas):</p>
      ${say(M.CONVO, "대화 듣기")}
      <p>The figure sorts their points into two columns. Aya (A) worries that bad keigo is rude to customers and thinks working will teach it. Ken (B) thinks memorizing the manual is enough and that daily practice is a burden. One tie (red) joins them: both say keigo is hard (${ja('難しい')}).</p>
      <p>How speakers signal a view:</p>
      <ul>
        <li>${ja('〜と思う')} (I think …), ${ja('〜んじゃない？')} (isn’t it …?: a soft suggestion), ${ja('そうかなあ')} (I wonder: polite doubt).</li>
        <li>${ja('でも')} (but) turns from agreement to disagreement: listen for what comes after it.</li>
        <li>Casual speech between friends drops です・ます: ${ja('始めるんだ')}, ${ja('大変だよ')}. That too tells you who they are to each other.</li>
      </ul>`,
    cam: { target: [ST.views, 1.6, 0], az: 0, el: 22, dist: 34 }, lit: 'views', look: {}, scene: 'views',
    fig: "두 화자가 일치하는 곳",
  },
  {
    kicker: '2.4 · loanwords', title: "바다 건너온 말", sub: "가타카나 단어와 그 역사",
    body: `
      <p class="lede">언어가 빌려 온 말은 그 언어의 접촉 기록입니다. 일본어는 이를 가타카나로 씁니다.</p>
      <table class="data"><tr><th></th><th>뜻</th><th>유래</th></tr>${M.LOANS.map(l => row([ja(l.w), l.en, `${l.from}: <i>${l.src}</i>`])).join('')}</table>
      <ul>
        <li>가장 오래된 말은 16세기 포르투갈 상인과 선교사(${ja('パン')}), 그리고 에도 시대에 나가사키에서 교역이 허용된 유일한 유럽 나라인 네덜란드(${ja('コーヒー')})에게서 왔습니다.</li>
        <li>많은 영어 단어가 줄어듭니다: ${ja('テレビ')}, ${ja('スマホ')}(스마트폰), ${ja('コンビニ')}(편의점).</li>
        <li>일부는 영어 부품으로 일본에서 만들어졌고 영어와 다른 뜻을 가집니다: ${ja('サラリーマン')}(월급을 받는 회사원).</li>
      </ul>
      <p>모르는 가타카나를 만나면 소리 내어 읽어 보세요. 소리가 영어로 이어 주는 경우가 많습니다. 하지만 문맥에서 뜻을 확인하세요. ${ja('アルバイト')}는 일반적인 일이 아니라 아르바이트입니다.</p>
`,
    cam: { target: [ST.loan, 0.6, 0.6], az: 0, el: 42, dist: 38 }, lit: 'loans', look: {}, scene: 'loan',
    fig: "다섯 단어의 유래",
  },
  {
    kicker: '2.5 · the te-form', title: "て형", sub: "어미마다 하나의 규칙",
    body: `
      <p class="lede">て형은 동사를 잇고, 부탁(${ja('〜てください')})을 하고, ${ja('〜ている')}를 만듭니다. 이야기에 가장 필요한 동사 형태입니다.</p>
      <p>る동사는 ${ja('る')}를 떼고 ${ja('て')}를 붙입니다. 나머지 동사(う동사)는 규칙이 마지막 가나에 달려 있습니다. 판이 한 줄씩 켜집니다.</p>
      <table class="data"><tr><th>어미</th><th>사전형</th><th>て형</th><th></th></tr>${M.TE.map(t => row([ja(t.rule), ja(t.dict), ja(t.te), t.en])).join('')}</table>
      <p>함정 둘. ${ja('行く')}는 ${ja('く')}로 끝나지만 ${ja('行いて')}가 아니라 ${ja('行って')}를 취합니다. 그리고 ${ja('る')}로 끝나는 일부 동사는 う동사입니다: ${ja("帰る → 帰って")}, ${ja("入る → 入って")}, ${ja("走る → 走って")}.</p>
      <p>과거(${ja('た')})형도 똑같은 규칙을 따릅니다: ${ja("買って / 買った")}, ${ja("読んで / 読んだ")}. 하나를 익히면 둘 다 아는 셈입니다.</p>
`,
    cam: { target: [ST.te, 0, 0.4], az: 0, el: 60, dist: 30 }, lit: 'teboard', look: {}, scene: 'te',
    fig: "사전형에서 て형으로",
  },
  {
    kicker: '2.6 · verb chains', title: "행동 잇기", sub: "て, て, て, 그리고 끝에서 정해지는 시제",
    body: `
      <p class="lede">일본어 문장은 일련의 행동을 통째로 담을 수 있습니다. 마지막을 뺀 모든 동사는 て형으로, 마지막 동사만 시제와 공손함을 담습니다.</p>
      <p>${ja(`${rb('朝', 'あさ')}${rb('起', 'お')}きて、${rb('顔', 'かお')}を${rb('洗', 'あら')}って、ご${rb('飯', 'はん')}を${rb('食', 'た')}べて、${rb('学校', 'がっこう')}に${rb('行', 'い')}きました。`)}</p>
      <p>그림에서 て형(빨강)이 순서대로 도착하고 마지막 동사(파랑)가 사슬을 닫습니다. ${M.CHAIN.map(c => c.en).join(' ')} ${ja('行きました')}가 과거이고 정중체이므로 사슬 전체가 과거이고 정중체입니다.</p>
      <ul>
        <li>て형은 ‘그리고 나서’를 뜻합니다. 행동은 그 순서대로 일어납니다.</li>
        <li>순서가 상관없는 두 행동에는 ${ja('〜たり〜たりします')}를 쓰세요: ${ja('週末は本を読んだり、映画を見たりします')}.</li>
        <li>끝없이 잇지는 마세요. 한 문장에 서너 개의 행동이 읽기 좋고, 열 개면 목록처럼 읽힙니다.</li>
      </ul>
      <p>이야기 서술은 바로 이것을 보상합니다. 행동을 순서대로 잇고, 각 문장 끝에서 시제를 맞추는 것입니다.</p>
`,
    cam: { target: [ST.chain, 0.6, 0.6], az: 0, el: 40, dist: 40 }, lit: 'chain', look: {}, scene: 'chain',
    fig: "행동 넷, 시제 하나",
  },
  {
    kicker: '2.7 · culturally relevant expressions', title: "하루의 말", sub: "정해진 표현과 그 대답",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Japanese daily life runs on set phrases, each with its moment and often its fixed reply.</p>
      <table class="data"><tr><th>when</th><th>you say</th><th>the reply</th></tr>${M.DAY.map(d => row([d.en, ja(d.say), d.reply ? ja(d.reply) : '—'])).join('')}</table>
      <p>The figure runs one day from ${6}:00 to ${22}:00; each phrase rises at its hour (red), its reply beside it (blue).</p>
      <p>These are practices that carry perspectives. ${ja('いただきます')} uses the humble verb for <i>receive</i>: thanks to everyone (and everything) that made the meal. ${ja('いってきます')} means ‘I’ll go and come back’: leaving is spoken as a promise to return. ${ja('お疲れさまでした')} acknowledges shared effort.</p>
      <p>Using one where it fits (${ja('よろしくお願いします')} to end a self-introduction, ${ja('お返事を楽しみにしています')} to close an email) is what the rubrics mean by ‘culturally relevant expressions.’</p>`,
    cam: { target: [ST.day, 1.6, 0.4], az: 0, el: 28, dist: 44 }, lit: 'day', look: {}, scene: 'day',
    fig: "정해진 표현으로 보내는 하루",
  },
  {
    kicker: '2.8 · written conventions', title: "바르게 쓰기", sub: "가나, 한자, 그리고 원고지의 칸",
    body: `
      <p class="lede">Use standard conventions of written language. On a typed exam the conventions are punctuation, the right kana, and the right kanji.</p>
      <p>Japanese students learn them on <b>genkō yōshi</b>, squared paper with one character per square. The figure writes a short diary entry, written for Atlas, and lights each rule’s square in turn:</p>
      <ol>${M.RULES.map(r => `<li>${r.rule}</li>`).join('')}</ol>
      <p>Typed on the exam, the same habits show up as:</p>
      <ul>
        <li>${ja('、')} and ${ja('。')}, never a comma or a full stop; ${ja('「」')} for quotations, never “ ”.</li>
        <li>Small kana where they belong: ${ja('きって')} (stamp), not ${ja('きつて')}; ${ja('きょう')} (today), not ${ja('きよう')}.</li>
        <li>Long vowels spelled out: ${ja('おとうさん')}, ${ja('せんせい')}; ${ja('ー')} only in katakana: ${ja('コーヒー')}.</li>
        <li>The right kanji from the IME’s choices: ${ja('会う')} (meet) and ${ja('合う')} (fit) are both <i>au</i>.</li>
      </ul>`,
    cam: { target: [ST.genko, 0, 0.6], az: 0, el: 62, dist: 25 }, lit: 'genko', look: {}, scene: 'genko',
    fig: "칸마다 한 글자",
  },
  {
    kicker: '2.9 · tone and attitude', title: "ね와 よ", sub: "마지막 음절이 어조를 정한다",
    body: `
      <p class="lede">A Japanese sentence often ends with a small particle that tells you how the speaker stands toward the listener. Tone questions live there.</p>
      <table class="data">${M.NE.map(n => row([ja(n.words.join('')), n.does, n.en])).join('')}</table>
      <p>The figure turns the last tile from ${ja('ね')} to ${ja('よ')}; nothing else changes, and the sentence goes from shared to informative.</p>
      <ul>
        <li>${ja('ね')}: agreement and warmth. ${ja('いい天気ですね')} is small talk; it expects ${ja('そうですね')}.</li>
        <li>${ja('よ')}: news or emphasis. Pushed hard, it can sound insistent.</li>
        <li>${ja('か')}: a question. ${ja('かなあ')}: wondering aloud, often a polite doubt.</li>
      </ul>
      ${say([['A', 'この絵、きれいですね。'], ['B', 'そうですね。あ、この画家、来月も展示会をしますよ。']], "들어 보기: ね, 그다음 よ")}`,
    cam: { target: [ST.ne, 0.6, 0.6], az: 0, el: 42, dist: 26 }, lit: 'ne', look: {}, scene: 'ne',
    fig: "마지막 타일이 바뀐다",
  },
  {
    kicker: '2.10 · the Email Response', title: "이메일 답장", sub: "두 질문에 순서대로, 말씨에 맞게 답하기",
    body: `
      <p class="lede">시험 4번 문항: 친구나 공동체 구성원이 보낸 이메일을 읽고 두 요청에 모두 답하는 답장을 타자로 칩니다. 시험의 ${M.WRITING.weight}%(${M.EMAIL.points}점)이며, 이야기 서술과 합쳐 ${M.WRITING.minutes}분이 주어집니다.</p>
      <p>CED의 예시 이메일은 ${ja(M.EMAIL.from)}(제목 ${ja(M.EMAIL.subject)})가 보낸 것으로, 여러분의 나라에는 어떤 계절 행사가 있는지, 어느 것을 가장 좋아하는지, 그리고 이유를 묻습니다. Atlas를 위해 쓴 답장은 다섯 부분입니다(그림이 하나씩 차례로 밀어냅니다):</p>
      <table class="data">${M.EMAIL.parts.map(p => row([p.name, ja(p.ja)])).join('')}</table>
      <p>채점 기준의 세 행, 그리고 각 행의 최고점을 받는 조건:</p>
      <ul>${M.EMAIL.rows.map(([n, p]) => `<li><b>${n}</b>(${p}점)${n === 'Message development' ? ": 두 요청에 모두 답하고, 세부 내용과 예를 든다" : n === 'Organization' ? ": 인사와 맺음말이 있고, 생각을 잇는 연결 표현이 있다" : ": 어휘와 구조가 다양하고, 오류가 적고, 말씨가 일관된다"}.</li>`).join('')}</ul>
      <p>점수를 잃는 답: 첫 번째 질문에만 답하거나, 두 질문에 이유나 예 없이 각각 한 줄로 답하는 것입니다. 요청 1에 답하고 요청 2에 답하되, 각각 ${ja('たとえば')}나 ${ja('〜からです')}를 곁들이세요.</p>
`,
    cam: { target: [ST.email + 0.6, 1, 0], az: -10, el: 32, dist: 26 }, lit: 'email', look: {}, scene: 'email',
    fig: "답장의 다섯 부분",
  },
  {
    kicker: '2.11 · the Story Narration', title: "이야기 서술", sub: "그림 넷, 이야기 하나, 이어서",
    body: `
      <p class="lede">시험 3번 문항: 그림 네 장과, ‘그림의 순서를 따르는’ 이야기를 씁니다. ${M.POINTS[0]}점, 시험의 ${M.WRITING.weight}%.</p>
      <p>그림은 네 장의 그림을 펼치고 이야기를 이끌어 가는 말(빨강)로 순서대로 잇습니다. Atlas를 위해 쓴 이야기:</p>
      ${passage(M.STORY.map(s => s.ja))}
      <table class="data">${M.STORY.map((s, i) => row([`${i + 1}`, ja(rb(s.join, s.read)), s.en, s.pic])).join('')}</table>
      <p>채점 기준은 서사 전개(그림 네 장 모두, 완결된 이야기, 세부 내용과 대화), 구성(연결 표현으로 이어진 시작, 중간, 끝), 언어 통제를 채점합니다. 그러므로:</p>
      <ul>
        <li>그림마다 한두 문장, 과거형으로, です・ます체 또는 보통체로 쓰되 둘을 섞지 마세요.</li>
        <li>어떤 그림에도 나오지 않는 세부 내용(그가 우산을 잊은 이유)과 ${ja('「」')}로 쓴 대사 한 줄이 이야기를 설명 이상으로 끌어올립니다.</li>
        <li>등장인물은 ${ja('が')}로 소개하고, 이어서 ${ja('は')}로 계속합니다(1장).</li>
      </ul>
`,
    cam: { target: [ST.story, 0.8, 0.6], az: 0, el: 40, dist: 50 }, lit: 'joins', look: {}, scene: 'story',
    fig: "순서대로 이어진 네 장의 그림",
  },
  {
    kicker: "시험 · 쓰기 과제", title: "쓰기는 어떻게 채점되는가", sub: "과제 둘, 각각 세 개의 행",
    body: `
      <p class="lede">1부 B: ${M.WRITING.minutes}분 안에 쓰기 과제 둘, 각각 ${M.POINTS[0]}점, 각각 시험의 ${M.WRITING.weight}%.</p>
      <table class="data"><tr><th>행</th>${M.WRITING.tasks.map(t => `<th>${t.name}</th>`).join('')}</tr>${[0, 1, 2].map(i => row([M.WRITING.tasks[0].rows[i][0].replace('Narrative', 'Narrative / message'), ...M.WRITING.tasks.map(t => `${t.rows[i][1]} points`)])).join('')}</table>
      <p>그림은 각 과제의 행을 점수 막대로 그립니다. 두 채점 기준은 같은 모양입니다. 내용 3, 구성 2, 언어 3입니다. 짧고 안전한 답으로는 높은 점수를 받을 수 없다는 뜻입니다. 내용과 구성을 합치면 8점 중 5점이고, 둘 다 전개하고 연결할 만큼 충분히 쓰라고 요구합니다.</p>
      <ul>
        <li>각각 1분쯤 계획에 쓰세요. 각 그림에서 무슨 일이 일어나는지, 각 요청에 무엇을 말할지입니다.</li>
        <li>곧바로 써 내려간 다음, 마지막 몇 분은 조사, 동사 어미, 말씨를 확인하는 데 쓰세요.</li>
        <li>타자: IME는 가나를 한자로 바꿉니다. 가나는 틀리는 법이 없지만 잘못된 한자는 틀릴 수 있습니다. 확신이 없으면 가나로 두세요.</li>
      </ul>
`,
    cam: { target: [ST.rubric, 1.4, 0.6], az: 0, el: 24, dist: 30 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "내용, 구성, 언어",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "태평양과 아메리카로 잘라 낸 종이 부조 세계 지도.", facts: () => [['lit', "일본과 일본계 공동체 셋"]] },
  japan: { text: "일본어가 국어인 일본.", facts: () => [['language', '日本語']] },
  ...Object.fromEntries(M.ABROAD.map((a, i) => [`a${i}`, { text: `${a.name}(${a.ja}): 일본의 조직적 이민은 ${a.year}에 시작되었다.`, facts: () => [['began', `${a.year}`]] }])),
  ...Object.fromEntries(M.LEVELS.map((l, i) => [`lv${i}`, { text: `${l.to}을(를) 위한 ${l.name}(${l.ja}).`, facts: () => [['says', l.say], ['means', l.en]] }])),
  flyer: { text: "Atlas를 위해 쓴 전단지: 홍보물. 청중을 밝히는 줄은 빨강, 두 번째 집단을 초대하는 줄은 파랑이다.", facts: () => [['audience', '小学生'], ['also', '保護者']] },
  views: { text: "두 화자의 주장을 두 열로 놓았다. 연결선은 둘 다 말한 하나의 주장을 잇는다.", facts: () => [["그들은 동의합니다", M.VIEWS[0].points[M.AGREE]]] },
  loans: { text: "가타카나로 쓴 외래어, 각각 다른 접촉에서 왔다.", facts: s => { const l = M.LOANS[M.turn(s, 'loan', M.LOANS.length).k]; return [[l.w, `${l.en}, ${l.from}년부터`]]; } },
  teboard: { text: "て형: 사전형의 어미가 규칙을 정한다.", facts: s => { const t = M.TE[M.turn(s, 'te', M.TE.length).k]; return [[t.dict, t.te], ['rule', t.rule]]; } },
  chain: { text: "て형의 사슬. 마지막 동사만 시제를 나른다.", facts: () => [["시제 출처", M.CHAIN.at(-1).w]] },
  day: { text: "정해진 표현으로 보내는 하루, 6:00부터 22:00까지.", facts: s => { const d = M.dayU(M.U(s, 'day')); return [['hour', `${Math.floor(d.now)}:00`]]; } },
  ...Object.fromEntries(M.DAY.map((d, i) => [`d${i}`, { text: `${d.say}: ${d.en}.`, facts: () => [['at', `${d.h}:00`], ['reply', d.reply || 'none']] }])),
  genko: { text: "원고지: 칸마다 한 글자, 문장부호와 작은 가나도 포함.", facts: s => { const k = M.turn(s, 'genko', M.RULES.length).k; return [[`rule ${k + 1}`, M.RULES[k].rule]]; } },
  ne: { text: "마지막 조사가 어조를 정하는 문장.", facts: s => { const n = M.NE[M.neU(M.U(s, 'ne')).k]; return [[n.end, n.does]]; } },
  email: { text: "다섯 부분으로 된 이메일 답장: 인사, 두 답, 되묻는 질문, 맺음말.", facts: s => { const k = M.emailU(M.U(s, 'email')).k; return [['part', M.EMAIL.parts[k].name]]; } },
  ...Object.fromEntries(M.STORY.map((st, i) => [`f${i}`, { text: `그림 ${i + 1}: ${st.pic}.`, facts: () => [["연결하는 말", `${st.join} (${st.en})`]] }])),
  joins: { text: "이야기를 한 그림에서 다음 그림으로 이끄는 연결어.", facts: () => M.STORY.map(s => [s.join, s.en]) },
  ...Object.fromEntries(M.WRITING.tasks.map((t, i) => [`t${i}`, { text: `${t.name}: ${M.POINTS[i]}점.`, facts: () => t.rows.map(([n, p]) => [n, `${p}`]) }])),
  rubric: { text: `두 쓰기 과제가 ${M.WRITING.minutes}분을 함께 쓴다.`, facts: () => [['each', `시험의 ${M.WRITING.weight}%`]] },
};
