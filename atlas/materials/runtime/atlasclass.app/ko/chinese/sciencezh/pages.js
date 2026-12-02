// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the article, the ad, the emails, the scripts) is written
// for Atlas, set inside lang="zh-Hans" (its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves
// it alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's
// wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/ko/js/speech.js';

const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "듣기") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "4장", title: "과학과 기술", sub: "발명이 말, 습관, 삶을 바꾸는 방식",
    body: `
      <p class="lede">Unit 4 asks what drives discovery, how technology connects people, and what it does to a society: ${zh('科学或科技的进步对社会有什么影响？')} (What is the societal impact of scientific or technological advancements?)</p>
      <p>Chinese schoolbooks open the subject with ${zh('四大发明', "si4 da4 fa1ming2")}, the four great inventions, lit one at a time in the figure: ${M.FOUR.map(f => `${zh(f.zh, f.py)} (${f.en})`).join(', ')}. They are taught as a source of pride and as a lesson in how ideas travel: each spread from China to the rest of the world.</p>
      <p>The unit’s skills are about the words technology brings and the sources that report on it:</p>
      <ul>
        <li>Determine the meaning of words and phrases using textual cues. New technology makes new words, and Chinese builds them from parts you already know.</li>
        <li>Connect information within or across sources: an article and its chart, a report and its interview.</li>
        <li>In writing, register, examples and advice, and cohesive devices, all of which the <b>Email Response</b> scores.</li>
      </ul>
      <p>The task types: Audio Report, Conversation, Article, Article and Chart, and Promotional Material.</p>`,
    cam: { target: [ST.four, 1, 0], az: 0, el: 36, dist: 40 }, lit: 'f0', look: {}, scene: 'four',
    fig: "4대 발명",
  },
  {
    kicker: '4.1 · cultural products, practices, perspectives', title: "스캔으로 결제하기", sub: "산물 하나, 관행 하나, 그 밑에 깔린 가치",
    body: `
      <p class="lede">Describe cultural products, practices and perspectives. Technology is culture too: what people adopt, and how fast, says what they value.</p>
      <p>In Chinese cities a market stall, a taxi or a noodle shop shows a printed card with a ${zh(M.PPP[0].zh, M.PPP[0].py)}, a QR code: the <b>product</b> (blue). The <b>practice</b> is ${zh(M.PPP[1].zh, M.PPP[1].py)}: the customer scans it with a phone and pays, for almost anything, often without carrying cash at all. Under both is a <b>perspective</b> (red): ${M.PPP[2].eg}.</p>
      <p>Be careful how you state a perspective. ‘Chinese people love technology’ is a generalization the rubric does not reward; ‘paying by phone spread quickly because it was faster and easier than cash, so people now expect convenience’ links the practice to a value with a reason.</p>
      <p>Useful words: ${zh('付钱', "fu4 qian2")} (pay), ${zh('现金', 'xian4jin1')} (cash), ${zh('方便', 'fang1bian4')} (convenient), ${zh('普遍', 'pu3bian4')} (widespread), ${zh('习惯', 'xi2guan4')} (habit; be used to).</p>`,
    cam: { target: [ST.qr, 1.4, 0], az: -20, el: 38, dist: 36 }, lit: 'perspective', look: {}, scene: 'qr',
    fig: "관점 위에 선 관행",
  },
  {
    kicker: '4.2 · words from their parts', title: "부분으로 만든 단어", sub: "전기 두뇌, 손 기계",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. In Chinese the first cue is inside the word: most words are two characters, and each character keeps a meaning.</p>
      <p>In the figure two parts (blue) slide together into a word (red):</p>
      <table class="data">${M.WORDS.map(w => row(zh(w.word), pinyin(w.py), w.parts.map(([z, en]) => `${zh(z)} ${en}`).join(' + '), w.en)).join('')}</table>
      <p>So an unknown word on the exam is rarely unknown all the way through. ${zh('网')} (net) appears in ${zh('网站', 'wang3zhan4')} (website), ${zh('网友', 'wang3you3')} (online friend), ${zh('上网', "shang4 wang3")} (go online); ${zh('机')} (machine) in ${zh('飞机', 'fei1ji1')} (airplane, ‘flying machine’), ${zh('机器人', 'ji1qi4ren2')} (robot, ‘machine person’).</p>
      <p>Long names shrink to two characters, as ${zh('高速铁路')} becomes ${zh('高铁')}: ${zh('北京大学')} is ${zh('北大')}. When you meet a two-character word you don’t know, ask what each part means, then check the guess against the sentence around it.</p>`,
    cam: { target: [ST.words, 0.8, 0.6], az: 0, el: 40, dist: 26 }, lit: 'word', look: {}, scene: 'words',
    fig: "두 부분이 모여 한 단어가 된다",
  },
  {
    kicker: '4.3 · words in context', title: "문맥 속의 단어", sub: "주변 문장이 그 뜻을 설명해 줍니다",
    body: `
      <p class="lede">두 번째 단서는 단어 바깥에 있습니다. ‘网购达人은 무슨 뜻일 가능성이 가장 높은가?’ 같은 질문은 그 앞 문장들이 답을 알려 줍니다.</p>
      <p>Atlas를 위해 쓴 이 기사를 읽어 보세요(등장인물은 가상입니다):</p>
      ${passage(M.ARTICLE.lines, M.ARTICLE.title)}
      <p>그림은 마지막 문장의 새 단어(빨강)를 밝힙니다. ${zh(M.ARTICLE.target)}. 그 앞의 줄(파랑)이 단서입니다. 류 할머니는 온라인으로 장 보는 법을 배웠고, 지금은 이웃들에게 가르쳐 줍니다. 단어의 부분들도 들어맞습니다. ${zh('网购')}(온라인 쇼핑) + ${zh('达人')}(전문가, 달인). 그래서 뜻은 ${M.ARTICLE.guess}입니다.</p>
      <p>찾아야 할 단서는 세 가지입니다:</p>
      <ul>
        <li><b>설명</b>: 다음 문장이 그 뜻을 말해 줍니다(${zh('就是')}, ${zh('也就是说')}: 곧).</li>
        <li><b>대조</b>: ${zh('以前……现在……')} 또는 ${zh('可是')}는 그 단어가 아는 어떤 것의 반대임을 알려 줍니다.</li>
        <li><b>예시</b>: ${zh('比如')}(예를 들어)가 그 사례들을 나열합니다.</li>
      </ul>
      <p>${zh('“网购达人”')} 주변의 따옴표도 하나의 단서입니다. 중국어 글쓴이는 새롭거나 장난스러운 표현을 따옴표 안에 넣습니다.</p>`,
    cam: { target: [ST.context, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'article', look: {}, scene: 'context',
    fig: "새 단어와 그것을 설명하는 문장들",
  },
  {
    kicker: '4.4 · connecting sources', title: "기사와 도표", sub: "어느 행이 어느 주장을 뒷받침하는가",
    body: `
      <p class="lede">Connect information within or across sources. In an Article and Chart set, at least one question asks which statement the chart supports, or what one source adds to the other.</p>
      <p>The chart (a hypothetical survey of ${M.LINK.n} adults in one city):</p>
      <table class="data">${M.LINK.rows.map(([z, en, v]) => row(zh(z), en, `${v}%`)).join('')}</table>
      <p>The article makes three claims. In the figure each claim (right) is tied in red to the row that supports it (left):</p>
      <ul>${M.LINK.claims.map(([z, en, r]) => `<li>${zh(z)}: ${en}. ${zh(M.LINK.rows[r][0])}, ${M.LINK.rows[r][2]}%가 뒷받침합니다.</li>`).join('')}</ul>
      <p>Two traps. A claim can be true and still have no row behind it (the article’s reasons, quotations and predictions are not in a chart). And watch the size words: ${zh('大部分', 'da4bu4fen5')} (most) needs more than half; ${zh('还不太普遍')} (not yet common) fits ${M.LINK.rows[2][2]}%, not ${M.LINK.rows[1][2]}%. Learn the comparisons the article uses: ${zh('A比B多得多')} (A is far more than B).</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 22, dist: 36 }, lit: 'link', look: {}, scene: 'link',
    fig: "각 주장과 그것을 뒷받침하는 행",
  },
  {
    kicker: '4.5 · audio report', title: "음성 보도", sub: "새 열차, 그리고 변화의 두 측면",
    body: `
      <p class="lede">Audio Report is a listening task type: a news-style report, often with a voice from someone it affects. Connecting what the reporter says with what the speaker adds is connecting sources again.</p>
      ${say(M.REPORT, "보도 듣기", 'report')}
      <p>The report (written for Atlas) is about a small city and the high-speed train, ${zh('高铁')}. The figure lays out the trip on a time strip: ${M.TRIP.before} hours by bus before (blue), ${M.TRIP.after} hour by train now (red).</p>
      <ul>
        <li>The reporter gives the facts: ${zh(`以前要坐${['零', '一', '两', '三', '四', '五'][M.TRIP.before]}个小时的汽车`)}, now ${zh('只要一个小时')}.</li>
        <li>The commuter gives the effect on one life: ${zh('现在每个周五晚上坐高铁回家')}.</li>
        <li>The last line turns: ${zh('不过')} (however) introduces a downside, a shopkeeper whose business is worse. The word ${zh('反而', "fan3'er2")} (on the contrary) signals the unexpected result.</li>
      </ul>
      <p>Questions on reports like this ask for the main idea, a detail, the speaker’s attitude, and what the last part adds. Listen for the turn words: ${zh('不过')}, ${zh('但是')}, ${zh('反而')}, ${zh('另外')}.</p>`,
    cam: { target: [ST.report - 2, 0.8, 0.4], az: 0, el: 40, dist: 34 }, lit: 'train', look: {}, scene: 'report',
    fig: "다섯 시간에서 한 시간으로",
  },
  {
    kicker: '4.6 · conversation', title: "대화", sub: "두 목소리, 그리고 둘이 동의하는 것",
    body: `
      <p class="lede">대화는 다섯 가지 듣기 과제 유형 중 하나로, 흔히 학생인 두 사람이 이야기합니다. 누가 무슨 말을 하는지 따라가야 합니다.</p>
      ${say(M.TALK, "대화 듣기")}
      <p>두 반 친구(Atlas를 위해 작성)가 숙제를 대신 써 주는 AI 앱에 대해 이야기합니다. 그림은 말하는 사람을 차례로 켜고, 지금 하는 말(빨강)도 보여 줍니다.</p>
      <ul>
        <li>샤오메이의 경험: ${zh('它写得很快，可是有好几个地方是错的')}: 빠르지만 여러 군데가 틀렸다.</li>
        <li>그 대신 그녀가 하는 일: ${zh('我只是用它帮我检查语法，作文还是自己写的')}: 문법만 확인하고, 에세이는 직접 쓴다.</li>
        <li>다른 학생의 평가: ${zh('既能学习，又不会被老师批评')}: 배울 수 있고 비난받지도 않을 것이다. ${zh('既……又……')}(~하기도 하고 ~하기도 하다)는 두 가지 장점을 이어 줍니다.</li>
      </ul>
      <p>대화 문제는 흔히 누군가의 기분이나 다음에 할 일로 끝납니다. 여기서 태도는 찬성이며, ${zh('这个办法不错')}(이 방법이 좋다)이 그것을 보여 줍니다.</p>`,
    cam: { target: [ST.talk, 1.2, 1.2], az: -10, el: 30, dist: 22 }, lit: 'turns', look: {}, scene: 'talk',
    fig: "차례대로 오가는 말",
  },
  {
    kicker: '4.7 · promotional material', title: "광고는 누구를 위한 것일까?", sub: "읽는 사람이 늘 사용자인 것은 아니다",
    body: `
      <p class="lede">Promotional Material asks for the audience and the purpose. In this ad, written for Atlas, the person who reads it and the person who uses the product are not the same.</p>
      ${passage(M.AD.lines)}
      <p>Line ${M.AD.audience + 1} (red) speaks to ${zh('您')}: ${zh(M.AD.lines[M.AD.audience])} (Your parents are getting older and you are not with them: can you be at ease?). The reader is the <b>buyer</b>, ${M.AD.buyer}; the watch is for the <b>user</b> (blue), ${M.AD.user}. The details prove it: ${zh('字大、声音大，老人一学就会')} (big characters, loud sound, older people learn it at once).</p>
      <p>Then the offer: a Spring Festival price of ${M.AD.price} yuan and ${zh('送给父母最好的礼物')}, the best gift for your parents. The ad sells on a perspective: grown children should look after their parents, even from far away.</p>
      <p>Note ${zh('一……就……')}: as soon as … (then) …: ${zh('一学就会')}, learn it and you can do it.</p>`,
    cam: { target: [ST.ad + 1.4, 1.8, 0.4], az: -8, el: 14, dist: 32 }, lit: 'people', look: {}, scene: 'ad',
    fig: "구매자와 사용자",
  },
  {
    kicker: '4.8 · cohesive devices', title: "짝으로 오는 접속어", sub: "각 절에 하나씩",
    body: `
      <p class="lede">Use a variety of cohesive devices. Both writing rubrics give a point for ‘a variety of cohesive devices’, and Chinese connectors often come in pairs, one in each clause.</p>
      <p>In the figure the two connectors (red) drop into place around the clauses (blue):</p>
      <table class="data">${M.GLUE.map(g => row(zh(g.s.join('，')), pinyin(g.py), g.en)).join('')}</table>
      <ul>
        <li>${zh('虽然')} needs its ${zh('但是')} (or ${zh('可是')}); English drops the ‘but’, Chinese keeps it.</li>
        <li>${zh('如果')} pairs with ${zh('就')}, which goes after the subject of the second clause: ${zh('如果明天下雨，我们就不去了')}.</li>
        <li>For the order of an email or a story: ${zh('首先', 'shou3xian1')} (first), ${zh('另外', 'ling4wai4')} (besides), ${zh('然后', 'ran2hou4')} (then), ${zh('总之', 'zong3zhi1')} (in short).</li>
      </ul>
      <p>The rubric counts variety. An email that joins every sentence with ${zh('然后')} has a cohesive device; one that uses ${zh('虽然……但是')}, ${zh('不但……而且')} and ${zh('另外')} has a variety.</p>`,
    cam: { target: [ST.glue, 0.8, 0.6], az: 0, el: 42, dist: 36 }, lit: 'glue', look: {}, scene: 'glue',
    fig: "접속어 둘, 절 둘",
  },
  {
    kicker: '4.9 · advice and idioms', title: "조언, 그리고 몇 가지 관용구", sub: "이메일이 요구하는 것을 자연스럽게 말하기",
    body: `
      <p class="lede">Use examples to provide advice or information and to explain opinions. Many Email Response prompts ask for advice; the rubric rewards idiomatic and culturally relevant expressions.</p>
      <p>Ways to give advice, from friendly to careful:</p>
      <table class="data">${M.ADVICE.map(([z, en]) => row(zh(z), en)).join('')}</table>
      <p>Advice earns its point with an example or a reason: ${zh('我建议你先试用一个星期，因为很多应用第一个星期是免费的。')} (I suggest you try it for a week first, because many apps are free the first week.)</p>
      <p>A few set phrases, shown character by character in the figure:</p>
      <table class="data">${M.IDIOMS.map(i => row(zh(i.zh), pinyin(i.py), i.lit, i.en)).join('')}</table>
      <p>Use them where they fit, not to decorate: ${zh('骑自行车上学，又能锻炼身体，又能保护环境，真是一举两得。')} (Cycling to school is exercise and protects the environment: two gains from one action.) ${one('骑自行车上学，又能锻炼身体，又能保护环境，真是一举两得。')}</p>`,
    cam: { target: [ST.advice, 0.8, 0.6], az: 0, el: 40, dist: 26 }, lit: 'idiom', look: {}, scene: 'advice',
    fig: "성어를 한 글자씩",
  },
  {
    kicker: '4.10 · register', title: "친구에게 쓰기, 교장 선생님께 쓰기", sub: "같은 부탁, 두 가지 거리",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. The Email Response is written to ‘a friend or member of the community’, and the rubric’s language-control row checks that the register fits.</p>
      <p>In the figure the distance is the register: close for a friend, far (red) for a principal.</p>
      <table class="data"><tr><th></th><th>to a friend</th><th>to a principal</th></tr>
        ${row('greeting', zh(M.REG.friend.to + M.REG.friend.hi), zh(M.REG.formal.to + M.REG.formal.hi))}
        ${row('asking', zh(M.REG.friend.ask), zh(M.REG.formal.ask))}
        ${row('closing', zh(M.REG.friend.bye), zh(M.REG.formal.bye))}</table>
      <ul>
        <li>${zh('您')} for the principal, ${zh('你')} for the friend, and keep it: switching between them in one email is a register slip.</li>
        <li>A title, not a name: ${zh('王校长')}, ${zh('李老师')}, ${zh('张阿姨')}. ${zh('尊敬的')} (respected) begins a formal letter.</li>
        <li>${zh('请问')} (may I ask) and ${zh('能否')} (whether it is possible) are the formal ways to ask; ${zh('能不能')} is the everyday one.</li>
        <li>${zh("此致　敬礼")} closes a formal letter (此致 on one line, 敬礼 on the next); ${zh('祝好')} or ${zh('祝你学习进步')} closes a friendly one.</li>
      </ul>`,
    cam: { target: [ST.reg, 1.4, 0.6], az: 0, el: 28, dist: 26 }, lit: 'register', look: {}, scene: 'reg',
    fig: "친구에게는 가깝게, 교장 선생님께는 멀게",
  },
  {
    kicker: "시험 · 이메일 답장", title: "이메일 답장", sub: "두 가지 요청, 두 가지 답, 8점",
    body: `
      <p class="lede">시험 4번 문항: 친구나 지역 사회 구성원이 보낸 이메일을 읽고, 두 요청에 <b>모두</b> 답하는 답장을 입력합니다. 점수의 7.5%, ${M.EMAIL.points}점이며, 이야기 서술과 30분을 함께 씁니다.</p>
      <p>연습용 이메일(Atlas를 위해 작성):</p>
      ${both([`发件人：${M.EMAIL.from}`, `邮件主题：${M.EMAIL.subject}`])}
      ${passage(M.EMAIL.lines)}
      <p>먼저 두 가지 요청을 찾으세요. ${zh('应该有哪些活动？')}(어떤 활동이 있어야 할까요?)과 ${zh('你愿意帮什么忙？')}(어떻게 도와주실 수 있나요?). 그림은 답장의 네 부분을 차례로 펼쳐 보여 주며, 두 답은 빨강입니다.</p>
      <ol>${M.EMAIL.parts.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>채점 항목: ${M.EMAIL.rows.map(([r, n]) => `${r.toLowerCase()} ${n}`).join(', ')}. 메시지 전개는 두 요청에 모두 관련 있는 세부 내용으로 답해야만 3점이고, 한 요청만 잘 답하면 2점입니다. 구성에는 인사와 맺음말이 필요합니다. 언어 통제에는 어투가 포함됩니다. 이 사람은 선생님이니 ${zh('赵老师，您好！')}를 씁니다.</p>
      <p>2분 동안 계획하고, 약 20분 동안 쓰고, 남은 시간에는 병음 목록에서 잘못 고른 글자가 없는지 확인하세요(${zh('在')}가 아니라 ${zh('再')}, ${zh('的')}가 아니라 ${zh('得')}).</p>`,
    cam: { target: [ST.email, 0.6, -0.4], az: -6, el: 50, dist: 24 }, lit: 'email', look: {}, scene: 'email',
    fig: "인사, 두 가지 답, 맺음말",
  },
  {
    kicker: "시험 · 서술형", title: "자유 응답 영역", sub: "네 과제, 점수의 절반",
    body: `
      <p class="lede">1영역은 네 문항으로, 점수의 50%이며 40분에서 45분입니다. 그림은 각 문항을 비중에 따른 막대로 세워 보여 줍니다. 여기서 가장 정밀하게 연습할 수 있는 것은 쓰기 과제 두 개입니다.</p>
      <table class="data"><tr><th>문항</th><th>부분</th><th>비중</th><th>시간</th></tr>${M.FRQ.map(f => row(f.q, f.part, `${f.share}%`, f.time)).join('')}</table>
      <ul>
        <li><b>프로젝트 발표</b>와 <b>프로젝트 질의응답</b>은 수업 프로젝트에서 나옵니다. 1월에 공개되는 주제를 조사하고, 시험 당일 지참하는 개인 프로젝트 참고 자료에 개요를 적어 둡니다.</li>
        <li><b>이야기 서술</b>은 네 장의 그림으로 이야기를 만드는 과제(지난 장에서 다룸)이고, <b>이메일 답장</b>은 두 가지 요청에 답하는 과제(바로 앞 페이지)입니다.</li>
        <li>쓰기 과제는 간체자나 번체자로 입력합니다. 병음을 입력하고 알맞은 글자를 고르는 연습을 하세요. CED는 학생들에게 ‘원하는 글자를 입력하고 찾아내는 연습을 계속하라’고 일깨웁니다.</li>
      </ul>`,
    cam: { target: [ST.exam, 2, 0], az: -8, el: 18, dist: 30 }, lit: 'frq', look: {}, scene: 'exam',
    fig: "네 가지 자유 응답 과제",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  ...Object.fromEntries(M.FOUR.map((f, i) => [`f${i}`, { text: `${f.en}: ${f.zh}, 중국 학교에서 가르치는 4대 발명(四大发明) 중 하나.`, facts: () => [['pinyin', pinyin(f.py)]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}: ${p.zh}(${pinyin(p.py)}).`, facts: () => [['here', p.eg]] }])),
  word: { text: "각각 뜻을 지닌 두 글자가 모여 한 단어가 됩니다.", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.word, `${pinyin(w.py)}: ${w.en}`], ['parts', w.parts.map(p => `${p[0]} ${p[1]}`).join(' + ')]]; } },
  article: { text: "Atlas를 위해 쓴 기사. 새 단어는 마지막 문장에 있고, 그 앞 문장들이 그것을 설명합니다.", facts: () => [[M.ARTICLE.target, M.ARTICLE.guess]] },
  link: { text: `도표(성인 ${M.LINK.n}명을 대상으로 한 가상 설문 조사)와 기사의 주장들, 각각 그것을 뒷받침하는 행과 연결되어 있습니다.`, facts: () => M.LINK.rows.map(([z, en, v]) => [en, `${v}%`]) },
  trip: { text: "고속 열차가 생기기 전과 후, 작은 도시에서 성 소재지까지의 여행(Atlas를 위해 작성).", facts: () => [["버스로", `${M.TRIP.before} h`], ["열차로", `${M.TRIP.after} h`]] },
  train: { text: "같은 여행을 고속 열차로.", facts: () => [['saved', `${M.TRIP.before - M.TRIP.after} h`]] },
  radio: { text: "음성 자료: 기자와 통근자, Atlas를 위해 작성.", facts: () => [['lines', `${M.REPORT.length}`]] },
  speakers: { text: "Atlas를 위해 쓴 대화 속의 두 반 친구. 말하는 쪽이 밝혀진다.", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [['speaking', M.TALK[k][0] === 'A' ? "반 친구" : "Xiaomei"]]; } },
  turns: { text: "대화의 말들을 순서대로. 지금 하는 말은 빨강입니다.", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [[`line ${k + 1}`, M.TALK[k][1]]]; } },
  ad: { text: "Atlas를 위해 쓴 광고: 연로한 부모님을 위한 스마트 워치, 다 큰 자녀에게 말을 거는 광고.", facts: () => [['price', `${M.AD.price} yuan`]] },
  people: { text: "구매자는 광고를 읽고, 사용자는 시계를 찹니다.", facts: () => [['buyer', M.AD.buyer], ['user', M.AD.user]] },
  glue: { text: "짝으로 오는 접속어: 각 절에 하나씩.", facts: s => { const g = M.GLUE[M.glueU(M.U(s, 'glue')).k]; return [[`${g.a} … ${g.b}`, g.en]]; } },
  idiom: { text: "통째로 익히는 관용구.", facts: s => { const i = M.IDIOMS[M.adviceU(M.U(s, 'advice')).k]; return [[i.zh, `${pinyin(i.py)}: ${i.en}`]]; } },
  register: { text: "거리로서의 어투: 친구에게는 가깝고, 교장 선생님께는 멀다.", facts: () => [['friend', `${M.REG.friend.hi} … ${M.REG.friend.bye}`], ['principal', `${M.REG.formal.hi} … ${M.REG.formal.bye}`]] },
  email: { text: "이메일 답장의 네 부분: 인사, 두 가지 답, 맺음말.", facts: () => M.EMAIL.rows.map(([r, n]) => [r, `${n} points`]) },
  frq: { text: "1영역 자유 응답: 수업 프로젝트에서 나온 말하기 과제 둘과 쓰기 과제 둘.", facts: () => M.FRQ.map(f => [f.q, `${f.share}%`]) },
};
