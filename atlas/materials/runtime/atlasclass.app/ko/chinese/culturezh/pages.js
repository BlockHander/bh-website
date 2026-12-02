// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the ad, the column, the scripts) is written for Atlas,
// set inside lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves it
// alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's wording
// (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage } from '../hant.js';
import { listen } from '/ko/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "듣기") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const T = t => `<span lang="zh-Hant">${t}</span>`;
const H = t => `<span lang="zh-Hans">${t}</span>`;   // simplified alone, where the page sets the traditional beside it itself

export const PAGES = [
  {
    kicker: "2장", title: "언어와 문화", sub: "하나의 언어, 두 가지 문자, 그리고 낱말 속의 문화",
    body: `
      <p class="lede">Unit 2 asks how a language and the culture that speaks it shape each other, and how both change.</p>
      <p>The CED’s essential questions:</p>
      <ul>${M.ESSENTIAL.map(([z, en]) => `<li>${zh(z)} ${en}</li>`).join('')}</ul>
      <p>The figure starts with the most visible change of all. Mainland China simplified hundreds of characters in the 1950s and 1960s, and Malaysia’s Chinese schools and Singapore (too small for this map’s tiles) write the simplified forms (red): ${H('汉字')}. Taiwan and Hong Kong (blue), and Macau, kept the traditional ones: ${T('漢字')}. It is one language either way, read aloud the same: hànzì, Chinese characters.</p>
      <p>The unit’s reading and listening practice four task types: Audio Report, Conversation, Article and Promotional Material, with two learning objectives, the <b>audience</b> a text is for and its <b>point of view, tone or attitude</b>. Its writing builds toward the Email Response and the Story Narration: register, idioms, organization and the written conventions of Chinese, its characters and punctuation.</p>
      <p>Characters come first, because they are the convention every written answer is read in.</p>`,
    cam: { target: [ST.map, 0, 0], az: 0, el: 64, dist: 72 }, lit: 'p0', look: {}, scene: 'map',
    fig: "각 문자가 쓰이는 곳",
  },
  {
    kicker: '2.1 · how characters are built', title: "두 뜻이 모여 세 번째 뜻을 이룬다", sub: "회의자(會意字)",
    body: `
      <p class="lede">Use standard conventions of written language. In Chinese the first convention is the character itself, and characters are built from parts.</p>
      <p>A few characters put two meanings side by side to make a third. In the figure, two part tiles (red) slide together and the whole character (blue) rises:</p>
      <table class="data">${M.IDEO.map(c => row(zh(c.parts.join(' + ')), c.glosses.join(' + '), `= ${zh(c.ch)}`, pinyin(c.py), c.en)).join('')}</table>
      <p>A woman with a child is good; the sun and the moon together are bright; a person leaning on a tree is resting. These are the explanations the characters have been taught with for centuries, and they make good memory hooks, though they are not how most characters work (the next page).</p>
      <p>Parts change shape to fit: 人 (person) becomes ${zh('亻')} on the left of a character, 水 (water) becomes ${zh('氵')}, 心 (heart) becomes ${zh('忄')}. Knowing these left-hand forms lets you see the parts in a character you have never met.</p>`,
    cam: { target: [ST.build, 0.6, 0.6], az: 0, el: 48, dist: 18 }, lit: 'whole', look: {}, scene: 'build',
    fig: "두 부분, 한 글자",
  },
  {
    kicker: '2.2 · meaning and sound', title: "뜻 부분과 소리 부분", sub: "형성자(形聲字)",
    body: `
      <p class="lede">대부분의 글자(통상 추정으로 80% 이상)는 뜻을 암시하는 부분인 부수와 소리를 암시하는 부분이 합쳐진 것이다.</p>
      <ul>${M.PHONO.map(c => `<li>${zh(c.ch)} ${pinyin(c.py)} (${c.en}) = ${H(c.rad)} (${c.radEn}) + ${H(c.snd)} (${pinyin(c.sndPy)}).</li>`).join('')}</ul>
      <p>${zh('妈')}에서 소리 부분은 지금도 거의 같게 소리 난다(mǎ, mā). ${zh('河')}에서는 달라졌다(kě, hé). 암시가 오래되었고, 그 뒤 수백 년 동안 소리가 변했기 때문이다.</p>
      <p>그림은 소리 부분 ${zh('青')} ${pinyin(M.QING.py)}(파랑)을 공유하는 글자 넷을 늘어놓고 부수(빨강)를 차례로 밝힌다.</p>
      <table class="data">${M.QING.rows.map(r => row(`${H(r.rad)} + ${H('青')}`, r.radEn, `= ${zh(r.ch)}`, pinyin(r.py), r.en)).join('')}</table>
      <p>넷 모두 성조만 다를 뿐 qing으로 읽히고, 부수가 분야를 알려 준다. 맑다는 물, 맑은 날씨는 해, 청하다는 말, 감정은 마음이다. 사전은 부수 순서로 배열된다(1716년의 강희자전은 ${M.COMMON.radicals}개를 썼다). 1988년의 상용자 목록은 흔히 쓰는 글자 ${M.COMMON.common.toLocaleString('en-US')}개와 덜 쓰는 글자 ${M.COMMON.less.toLocaleString('en-US')}개를 든다.</p>
      <p>시험에서는 입력하므로 글자를 그리지 않고 고르게 되지만, 고르는 목록에서 ${zh('请')}와 ${zh('情')}를 구별하는 방법이 바로 이 부분들이다.</p>`,
    cam: { target: [ST.sound + 0.6, 0.6, 0], az: 0, el: 56, dist: 34 }, lit: 'q2', look: {}, scene: 'sound',
    fig: "소리 부분 하나, 부수 넷",
  },
  {
    kicker: '2.3 · simplified and traditional', title: "간체와 번체", sub: "부분 하나를 바꾸면, 그것이 든 모든 글자가 바뀐다",
    body: `
      <p class="lede">간화는 글자를 하나하나 다시 그린 것이 아니다. 대부분은 구성 요소 하나를 간단히 했고, 그 요소로 만든 모든 글자가 함께 바뀌었다.</p>
      <p>그림에서 각 번체 구성 요소(파랑)는 그것이 변한 간체 형태(빨강) 옆에 놓인다.</p>
      <table class="data">${M.SIMP.map(r => row(`${T(r.trad)} → ${H(r.simp)}`, r.en, r.eg.map(e => `${T(e[0])} → ${H(e[1])} ${pinyin(e[2])}, ${e[3]}`).join('<br>'))).join('')}</table>
      <p>그러니 ${T('言')} → ${H('讠')}을 알면 ${T('說話')}를 ${H('说话')}로, ${T('請')}를 ${H('请')}로 읽을 수 있다. 흔한 글자 가운데 많은 수는 전혀 바뀌지 않았다. ${zh('人')}, ${zh('大')}, ${zh('中')}, ${zh('好')}, ${zh('家')}.</p>
      <p>시험이 묻는 것:</p>
      <ul>
        <li>모든 읽기와 듣기 대본은 두 형태로 주어진다. 배운 쪽을 읽자.</li>
        <li>어느 쪽으로 써도 좋지만 한쪽으로 통일하자. ${H('说')}와 ${T('話')}를 섞은 답은 문어 규범을 소홀히 다룬 것으로 읽힌다.</li>
        <li>이 책에서는 어떤 읽기 아래에서든 번체 형태를 열어 비교해 보자.</li>
      </ul>`,
    cam: { target: [ST.simp + 1.4, 0.6, 0], az: 0, el: 56, dist: 28 }, lit: 's0', look: {}, scene: 'simp',
    fig: "구성 요소의 전과 후",
  },
  {
    kicker: '2.4 · intended audience', title: "누구를 위한 글인가?", sub: "홍보물과 그 독자",
    body: `
      <p class="lede">Determine the intended audience. Promotional Material (an ad, a flyer, a web page that invites or sells) usually says who it wants, if you read the small lines.</p>
      <p>This ad was written for Atlas (the camp is hypothetical):</p>
      ${passage(M.AD.lines)}
      <p>The audience lines are lit red: line 2, ${zh('你是在海外长大的华裔青少年吗？')} (Are you a teenager of Chinese descent who grew up abroad?), and line 4: students aged ${M.AD.ages[0]} to ${M.AD.ages[1]} who speak a little Chinese. ${zh('寻根', 'xun2gen1')}, ‘seeking roots’, in the title says the same thing in two characters.</p>
      <p>Audience questions on the exam read like this: ‘For whom is the advertisement intended?’ The wrong choices are people the ad mentions without addressing (the parents whose hometown it is) or people near the audience (any student of Chinese; adult travellers). Read the details as a reader would act on them: ${M.AD.fee.toLocaleString('en-US')} yuan, airfare not included, sign up by May 1.</p>
      <p>A cultural reference to explain, as the CED asks: ${zh('粽子', 'zong4zi5')} are sticky-rice parcels wrapped in leaves, made for the Dragon Boat Festival, ${zh('端午节')}. ${zh('欲报从速')} is a set phrase of ads: if you want to sign up, hurry.</p>`,
    cam: { target: [ST.read - 5, 2.6, 0], az: -6, el: 8, dist: 20 }, lit: 'ad', look: {}, scene: 'read',
    fig: "독자를 가리키는 줄",
  },
  {
    kicker: '2.5 · point of view and tone', title: "글쓴이는 어떻게 생각하는가?", sub: "기사: 한 견해를 말하고 다른 견해로 답한다",
    body: `
      <p class="lede">Determine the point of view, perspective, tone or attitude. Opinion pieces often state someone else’s view first, then turn.</p>
      <p>This column was written for Atlas:</p>
      ${passage(M.COLUMN.lines, M.COLUMN.title)}
      <p>Sentence ${M.COLUMN.other[0] + 1} (blue) is the parents’ worry: that online language makes children’s essays careless. Sentence ${M.COLUMN.own[0] + 1}, ${zh('我却不这么看')} (but I don’t see it that way), is the turn, and everything after it (red) is the writer’s own view: language is alive, and online words can make Chinese livelier, as long as students know which words suit which occasion.</p>
      <p>Words that signal the turn: ${zh('却', 'que4')}, ${zh('但是', 'dan4shi4')}, ${zh('不过', 'bu2guo4')}, ${zh('其实', 'qi2shi2')} (actually). Words that set the tone: ${zh('担心')} (worried), ${zh('支持')} (support), ${zh('反对')} (oppose), ${zh('怀疑')} (doubtful), ${zh('乐观')} (optimistic).</p>
      <p>On the exam the question is in English (‘What is the writer’s attitude toward online language?’) and the choices are words like supportive, critical, worried, indifferent. The key is the writer’s view, not a view the writer reports.</p>`,
    cam: { target: [ST.read + 5, 2.6, 0], az: 6, el: 8, dist: 20 }, lit: 'column', look: {}, scene: 'read',
    fig: "전환, 그리고 그 뒤의 견해",
  },
  {
    kicker: '2.6 · conversation', title: "대화", sub: "태도를 들으며: 대련과 거꾸로 붙인 福",
    body: `
      <p class="lede">대화는 듣기 과제 유형이다. 두 사람이 이야기하고, 문제는 무엇에 관한 이야기인지, 각자 무엇을 말하는지, 어떤 기분인지를 묻는다.</p>
      <p>춘절 일주일 전의 두 학생의 대화를 들어 보자(Atlas를 위해 쓴 글).</p>
      ${say(M.TALK, "대화 듣기")}
      <p>그림은 이들이 이야기하는 것을 보여 준다. ${zh('春联', 'chun1lian2')}은 대련으로, 붉은 종이에 쓴 좋은 바람이 담긴 짝 맞는 두 줄을 문 양쪽에 붙이며, 그 위에는 가로 족자 ${zh('横批', 'heng2pi1')}를 붙인다. 그다음 거꾸로 붙인 한 글자 ${zh('福', 'fu2')}(복)은 여학생이 설명하는 말장난이다. ${zh('倒', 'dao4')}(거꾸로)는 ${zh('到', 'dao4')}(도착하다)와 소리가 같아서 "福이 거꾸로 되었다"가 "복이 도착했다"처럼 들린다.</p>
      <p>태도는 작은 낱말에 있다. 마크는 자기 서예에 겸손하고(${zh('写得不好看')}), 안도하며 열의가 있고(${zh('太好了！')}), 배우게 되어 기뻐한다(${zh('原来是这样！')}: 아, 그래서구나!). 대화에 대한 CED의 조언: 듣기 전에 각 문제가 무엇을 묻는지 알아 두면 세부 사항이 지나갈 때 잡을 수 있다.</p>`,
    cam: { target: [ST.door, 3.2, 0], az: -10, el: 10, dist: 22 }, lit: 'fu', look: {}, scene: 'door',
    fig: "대련, 그리고 뒤집힌 福",
  },
  {
    kicker: '2.7 · audio report', title: "음성 보도", sub: "병음 입력과 쓰는 법을 잊는 일",
    body: `
      <p class="lede">Audio Report is the other listening task type of this unit: a news-style report, often with a voice or two besides the reporter.</p>
      <p>Listen (written for Atlas; the survey is hypothetical):</p>
      ${say(M.REPORT, "보도 듣기", 'report')}
      <p>The figure shows how most people now write Chinese: they type the pinyin (blue), without tones, and pick the character from a list of everything with that sound. Typing ${M.INPUT.py} offers ${M.INPUT.cands.map(c => zh(c)).join(' ')}; to write ${zh(M.INPUT.word)} you pick ${zh(M.INPUT.cands[M.INPUT.want])} (red).</p>
      <p>The report’s topic is a side effect: ${zh('提笔忘字', "ti2 bi3 wang4 zi4")}, picking up a pen and forgetting a character. The question ‘What does 提笔忘字 most likely mean?’ is answered from the report’s own explanation (working out words from context), which follows it at once: ${zh('拿起笔来，却想不起一个常用字怎么写')}.</p>
      <p>Points of view: the student admits it happens to him; the teacher is not too worried (${zh('不必太担心')}). For the exam, the same skill: you type your Story Narration and Email Response this way, so read the candidate list with care, and reread for the right character with the right sound.</p>`,
    cam: { target: [ST.input, 0.6, 0], az: 0, el: 50, dist: 18 }, lit: 'cands', look: {}, scene: 'input',
    fig: "qing 입력, 请 선택",
  },
  {
    kicker: '2.8 · register', title: "你와 您", sub: "你, 您, 그리고 사람들이 불리는 호칭",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. Chinese marks respect in the pronoun and, even more, in how you name someone.</p>
      <p>The figure sets a distance for each person you speak to: close for an equal, wide (red) for someone older or in authority:</p>
      <table class="data">${M.REG.map(r => row(r.to, zh(r.zh), r.formal ? "您: 공손한 말" : "你: 평범한 말")).join('')}</table>
      <ul>
        <li>${zh('您', 'nin2')} is the respectful you: for teachers, a friend’s parents, older people, customers. ${zh('你', 'ni3')} is for friends, classmates and anyone younger.</li>
        <li>Address people by title, not by given name. A teacher is surname + ${zh('老师')}; a man you don’t know well, surname + ${zh('先生')}.</li>
        <li>Children call their parents’ friends ${zh('叔叔')} and ${zh('阿姨')}, as if family (Chapter 1).</li>
      </ul>
      <table class="data">${M.TITLES.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <p>On the Email Response, the writer sets the register: a reply to a principal takes ${zh('您')} and a formal closing; a reply to a friend takes ${zh('你')}. The rubric’s language-control row checks that you keep it the whole way through. ${one('王老师，您好！谢谢您的帮助。', "듣기: 선생님께")}</p>`,
    cam: { target: [ST.register, 1.6, 0], az: 0, el: 20, dist: 22 }, lit: 'register', look: {}, scene: 'register',
    fig: "인사말 속의 거리",
  },
  {
    kicker: '2.9 · idioms', title: "사자성어", sub: "成语: 네 글자에 담긴 이야기",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Chinese has thousands of ${zh('成语', 'cheng2yu3')}, set phrases, mostly of four characters, many from classical stories.</p>
      <p>The figure glosses each character in turn (red), then gives the meaning of the whole (blue). The whole is rarely the sum:</p>
      <table class="data">${M.IDIOMS.map(i => row(zh(i.zh), pinyin(i.py), i.gl.join(' · '), i.en)).join('')}</table>
      <ul>${M.IDIOMS.filter(i => i.src).map(i => `<li>${zh(i.zh)}: ${i.src}에서.</li>`).join('')}</ul>
      <p>The rubrics for the Story Narration and the Email Response list ‘culturally relevant expressions’ under language control: one well-placed idiom shows range. Use one you are sure of, in the right place: ${zh('我们去中国的时候要入乡随俗。')} (When we go to China we should follow local customs.) ${zh('骑自行车上学，又能锻炼身体，又能保护环境，真是一举两得。')} (Cycling to school is exercise and good for the environment: two gains in one.)</p>`,
    cam: { target: [ST.idiom, 0.4, 0.8], az: 0, el: 48, dist: 20 }, lit: 'idiom', look: {}, scene: 'idiom',
    fig: "글자 하나씩, 그다음 전체",
  },
  {
    kicker: '2.10 · punctuation', title: "중국어 문장 부호", sub: "전각 부호, 그리고 영어 쪽에는 없는 둘",
    body: `
      <p class="lede">Punctuation counts among the written conventions. Chinese marks each take a full character’s space, and two have no English equal.</p>
      <p>${zh(M.PUNCT.tokens.join(''))} I like <i>Journey to the West</i>, <i>Dream of the Red Chamber</i> and <i>Water Margin</i> best. The figure raises its marks (red) one kind at a time:</p>
      <table class="data">${M.LIST.map(([m, z, en]) => row(zh(m), zh(z), en)).join('')}</table>
      <ul>
        <li>The <b>enumeration comma</b> ${zh('、')} separates items in a list; the ordinary comma ${zh('，')} separates clauses.</li>
        <li><b>Title marks</b> ${zh('《》')} go round the name of a book, film, song or newspaper, where English uses italics.</li>
        <li>The full stop is a small circle, ${zh('。')}, not a dot.</li>
      </ul>
      <p>When you type, the Chinese input method gives you these marks; switching to English mid-sentence gives you a narrow comma and a dot. Graders read a response with no punctuation, or with English marks throughout, as weaker control of written conventions.</p>`,
    cam: { target: [ST.punct, 0.4, 0.8], az: 0, el: 48, dist: 46 }, lit: 'punct', look: {}, scene: 'punct',
    fig: "부호를 한 종류씩",
  },
  {
    kicker: '2.11 · the email', title: "이메일의 구성", sub: "인사말, 시작, 본문, 맺음말, 서명",
    body: `
      <p class="lede">The Email Response asks you to reply to an email from a friend or a member of the community. The parts of a Chinese email are fixed, and the rubric’s organization row looks for them: a top score includes ‘a greeting and closing’.</p>
      <p>The figure deals them out in order (red is the part being set):</p>
      <table class="data">${M.EMAIL.map(e => row(e.part, zh(e.zh), e.en)).join('')}</table>
      <p>Two registers, the same frame:</p>
      <ul>
        <li>To a teacher: ${zh('王老师：')} / ${zh('您好！')} … ${zh('此致')} on one line, ${zh('敬礼')} on the next, then ${zh("学生 马克")}. 此致敬礼 is the formal ‘respectfully yours’.</li>
        <li>To a friend: ${zh('小美：')} / ${zh('你好！')} … ${zh('祝好！')} or ${zh('祝你快乐！')}, then your name.</li>
      </ul>
      <p>Organization inside the body counts too: open by responding to the email (${zh('谢谢你的邮件')}, ${zh('收到你的邮件很高兴')}), answer each question in its own paragraph, and link them (${zh('另外')}, besides; ${zh('首先')}, first). Chapter 4 practises the whole task.</p>`,
    cam: { target: [ST.email, 0.6, 0], az: -10, el: 56, dist: 24 }, lit: 'email', look: {}, scene: 'email',
    fig: "부분별로 본 이메일",
  },
  {
    kicker: "시험 · 쓰기 영역", title: "쓰기 과제 둘", sub: "이야기 서술과 이메일 답장, 30분",
    body: `
      <p class="lede">서술형의 B부는 입력하는 과제 둘에 ${M.WRITING.minutes}분을 주며, 각각 시험의 ${M.WRITING.story.weight}%이고 ${M.WRITING.story.points}점 만점으로 채점한다.</p>
      <table class="data"><tr><th>과제</th><th>하는 일</th><th>평가 항목</th></tr>
        ${row("이야기 서술", "그림 네 장이 보여 주는 이야기를 순서대로, 수업 과제처럼 말한다", M.WRITING.story.rows.map(([n, p]) => `${n} ${p}`).join(' · '))}
        ${row("이메일 답장", "이메일에 답하며 두 가지 요청에 모두 응한다", M.WRITING.email.rows.map(([n, p]) => `${n} ${p}`).join(' · '))}</table>
      <p>이 단원의 기술이 각 항목에 더하는 것:</p>
      <ul>
        <li><b>언어 통제</b>(3점): 폭넓은 어휘와 구조, "문화적으로 적절한 표현"(관용구, 정형 표현), 올바른 글자, 중국어 문장 부호, 그리고 이메일에서는 쓰는 사람에게 맞는 격식.</li>
        <li><b>조직</b>(2점): 이야기의 처음, 중간, 끝이 이어진다(${zh('先')}, ${zh('然后')}, ${zh('后来')}, ${zh('最后')}). 이메일의 인사말과 맺음말, 그리고 순서대로 하는 답.</li>
        <li><b>전개</b>(3점): 모든 그림을 쓰고 세부 사항이나 대화를 넣는다. 두 요청 모두에 세부 사항이나 예를 들어 답한다.</li>
      </ul>
      <p>시간을 거의 같게 나누고, 입력 목록에서 잘못 고른 글자를 찾느라 다시 읽을 시간 2분을 남기자.</p>`,
    cam: { target: [ST.write, 0.6, 0.4], az: -8, el: 46, dist: 34 }, lit: 'reply', look: {}, scene: 'write',
    fig: "그림 네 장과 이메일 하나",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "동아시아와 동남아시아. 같은 언어를 중국 본토, 싱가포르, 말레이시아에서는 간체자로, 타이완, 홍콩, 마카오에서는 번체자로 쓴다.", facts: () => [['simplified', "중국 본토, 싱가포르, 말레이시아"], ['traditional', "타이완, 홍콩, 마카오"]] },
  ...Object.fromEntries(M.SCRIPTS.map((p, i) => [`p${i}`, { text: `${p.name}(${p.zh})는 ${p.script} 글자를 쓴다.`, facts: () => [['characters', p.script === 'simplified' ? '汉字' : '漢字']] }])),
  parts: { text: "두 부분: 각각 자기만의 뜻을 가진 글자이거나 그 한 형태.", facts: s => { const c = M.IDEO[M.turn(s, 'build', M.IDEO.length).k]; return [[c.parts.join(' + '), c.glosses.join(' + ')]]; } },
  whole: { text: "두 뜻이 함께 만드는 글자.", facts: s => { const c = M.IDEO[M.turn(s, 'build', M.IDEO.length).k]; return [[c.ch, `${pinyin(c.py)}: ${c.en}`]]; } },
  ...Object.fromEntries(M.QING.rows.map((r, i) => [`q${i}`, { text: `${r.ch} = ${r.rad}(${r.radEn}) + 青: 부수는 분야를, 青은 소리를 준다.`, facts: () => [['reading', pinyin(r.py)], ['meaning', r.en]] }])),
  ...Object.fromEntries(M.SIMP.map((r, i) => [`s${i}`, { text: `구성 요소 ${r.trad}(${r.en})는 ${r.simp}로 간화되었고, 그것으로 만든 모든 글자도 함께 바뀌었다.`, facts: () => r.eg.map(e => [`${e[0]} → ${e[1]}`, e[3]]) }])),
  ad: { text: "Atlas를 위해 쓴 광고: 홍보물. 독자는 2행과 4행에 밝혀져 있다.", facts: () => [['ages', `${M.AD.ages[0]}–${M.AD.ages[1]}`], ['fee', `${M.AD.fee.toLocaleString('en-US')} yuan`]] },
  column: { text: "Atlas를 위해 쓴 의견 칼럼: 먼저 다른 견해(파랑), 그다음 전환과 글쓴이 자신의 견해(빨강).", facts: () => [["전환", M.COLUMN.lines[M.COLUMN.own[0]]]] },
  door: { text: "춘절의 대문.", facts: () => [["대화 속의 줄", `${M.TALK.length}`]] },
  couplets: { text: "춘절 대련(春联): 문 양쪽에 붉은 종이에 쓴 짝 맞는 소원 두 줄, 그리고 위의 가로 족자(横批).", facts: () => [['pieces', '3']] },
  fu: { text: "거꾸로 붙인 福(복): 倒(거꾸로)와 到(도착하다)는 둘 다 dào여서 福倒了는 福到了처럼 들린다.", facts: s => [['now', M.doorU(M.U(s, 'door')).fu > 0.5 ? "거꾸로" : 'upright']] },
  typed: { text: "성조 없이 입력한 병음: 입력기는 그 소리를 가진 모든 글자를 보여 준다.", facts: () => [['typed', M.INPUT.py]] },
  cands: { text: "qing의 후보들. 쓰는 사람이 뜻으로 고른다.", facts: () => [['wanted', `${M.INPUT.cands[M.INPUT.want]} in ${M.INPUT.word}`]] },
  register: { text: "거리로 나타낸 격식: 你는 가깝게, 您은 멀리.", facts: s => { const r = M.REG[M.turn(s, 'register', M.REG.length).k]; return [['to', r.to], ['greeting', r.zh]]; } },
  idiom: { text: "글자 하나하나 풀이한 사자성어. 전체의 뜻은 부분의 합과 다른 경우가 많다.", facts: s => { const i = M.IDIOMS[M.turn(s, 'idiom', M.IDIOMS.length).k]; return [[i.zh, i.en]]; } },
  punct: { text: "전각 부호가 있는 문장.", facts: s => { const m = M.PUNCT.marks[M.PUNCT.order[M.turn(s, 'punct', M.PUNCT.order.length).k]]; return [[m[0], m[2]]]; } },
  email: { text: "중국어 이메일의 구성, 차례대로.", facts: s => { const g = M.emailU(M.U(s, 'email')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['part', k < 0 ? "아직 없음" : `${M.EMAIL[k].part}: ${M.EMAIL[k].zh}`]]; } },
  story: { text: "이야기 서술: 그림 네 장을 순서대로 하나의 이야기로 말한다.", facts: () => [['points', `${M.WRITING.story.points}`], ['weight', `${M.WRITING.story.weight}%`]] },
  reply: { text: "이메일 답장: 두 요청에 모두 답하고, 쓰는 사람에게 맞는 격식을 갖춘 답.", facts: () => [['points', `${M.WRITING.email.points}`], ['weight', `${M.WRITING.email.weight}%`]] },
};
