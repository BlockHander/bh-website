// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the article, the notice, the stories, the scripts) is
// written for Atlas, set inside lang="zh-Hans" (its traditional form, from ../hant.js, in lang="zh-Hant") so translation
// leaves it alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the
// CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/ko/js/speech.js';

const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "듣기") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const km = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "6단원", title: "글로벌 맥락", sub: "공동체, 그 강들, 그리고 더 넓은 세계",
    body: `
      <p class="lede">The last unit asks how the world reaches into Chinese-speaking communities, and what one person can do about it.</p>
      <p>Its essential questions, in the CED’s Chinese: ${zh('全球性现象怎样影响讲中文的社区？')} (How do global phenomena impact Chinese-speaking communities?) ${zh('在了解和回应全球性现象方面，个人有什么作用？')} (What role do individuals play in understanding and responding to them?) ${zh('复杂的问题怎样影响一个社会的文化？')} (How do complex issues affect a society’s culture?)</p>
      <p>The figure draws China’s two great rivers from source to sea. ${M.RIVERS.map(r => `${zh(r.zh, r.py)}, ${r.en}: 약 ${km(r.km)}km를 흐른다`).join('; ')}. The Yangtze is the longest river in China, and ${zh('长江')} means simply ‘the long river’; the Yellow River, second, is called ${zh('母亲河', "mu3qin1 he2")}, the mother river, because Chinese civilization grew up along it. Cities, farms, dams and floods along both are the stuff of this unit’s contexts: the natural world, history, policy and planning, transportation, global communication.</p>
      <p>The skills are all of them at once: every interpretive skill and, in writing, the <b>Story Narration</b>, taught in full here.</p>`,
    cam: { target: [ST.rivers + 1, 0, -5], az: 0, el: 64, dist: 56 }, lit: 'yellow', look: {}, scene: 'rivers',
    fig: "창장과 황허",
  },
  {
    kicker: '6.1 · audio and chart', title: "그때와 지금", sub: "두 해를 나타낸 도표와 그에 대한 보도",
    body: `
      <p class="lede">Identify data points, patterns and trends. A chart with two years asks you to read change, not just size.</p>
      <p>The chart (${M.POWER.place}):</p>
      <table class="data"><tr><th>${zh(M.POWER.title)}</th><th></th><th>${M.POWER.years[0]}</th><th>${M.POWER.years[1]}</th></tr>${M.POWER.rows.map(([z, en, a, b]) => row(zh(z), en, `${a}%`, `${b}%`)).join('')}</table>
      <p>The report (written for Atlas):</p>
      ${say(M.REPORT, "보도 듣기", 'report')}
      <p>Match the words to the numbers. ${zh('三分之二以上')} (over two thirds) is coal’s ${M.POWER.rows[0][2]}% in ${M.POWER.years[0]}; ${zh('不到一半')} (under half) is its ${M.POWER.rows[0][3]}% now. ${zh('增加得最快')} (grew fastest) points to solar (red), ${M.POWER.rows[3][2]}% to ${M.POWER.rows[3][3]}%, and wind. Then the report adds what no chart can: a family’s lower bills, and an expert’s caution that sun and wind depend on the weather.</p>
      <p>Trend words: ${zh('增加', 'zeng1jia1')}, ${zh('减少', 'jian3shao3')}, ${zh('提高', 'ti2gao1')} (rise), ${zh('下降', 'xia4jiang4')} (fall), ${zh('翻了一番', "fan1 le5 yi4 fan1")} (doubled), ${zh('变化不大', "bian4hua4 bu2 da4")} (little change).</p>`,
    cam: { target: [ST.chart - 1.5, 2, 0], az: -10, el: 18, dist: 48 }, lit: 'chart', look: {}, scene: 'chart',
    fig: "두 해를 나란히",
  },
  {
    kicker: '6.2 · article', title: "되살아난 강", sub: "중심 생각과 그것을 뒷받침하는 것",
    body: `
      <p class="lede">Main idea and details, on an Article: what it is about, and the details that show it.</p>
      <p>Read this article, written for Atlas (the town and people are hypothetical):</p>
      ${passage(M.ARTICLE.lines, M.ARTICLE.title)}
      <p>Sentence 1 is the past: a black, smelly river with almost no fish. Sentence ${M.ARTICLE.main + 1}, lit red, is the point: ${zh(M.ARTICLE.lines[M.ARTICLE.main])} (After more than ten years of work, the water is clear and the river is the town’s most beautiful place again.) The details (blue) say how: the government closed three paper mills and built a sewage plant; residents formed a volunteer ‘river chief’ team (${zh('河长', 'he2zhang3')}); egrets came back.</p>
      <p>The last line is a quotation, and quotations at the end often restate the main idea in a person’s words: Grandpa Li swam here as a child, and now his grandson can too.</p>
      <p>Note ${zh('又……又……', "you4 … you4 …")} (both … and …): ${zh('又黑又臭')}, black and smelly; and ${zh('经过', 'jing1guo4')} (after, through) for a long process.</p>`,
    cam: { target: [ST.read, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'article', look: {}, scene: 'read',
    fig: "요점, 그리고 그것이 어떻게 이루어졌나",
  },
  {
    kicker: '6.3 · conversation', title: "마음을 바꾸다", sub: "관점, 그리고 그것이 어떻게 움직이는가",
    body: `
      <p class="lede">Determine point of view, perspective, tone or attitude. In a Conversation the attitudes can change before the end.</p>
      ${say(M.TALK, "대화 듣기")}
      <p>Two classmates (written for Atlas) discuss a plan to ban disposable cups and plastic bags in the cafeteria. In the figure each speaker’s position is a lever: back is against the ban, forward is for it; the speaker talking is red.</p>
      <ul>
        <li>A is for it from the start, with a number: ${zh('一天要用两千多个纸杯')} (over two thousand paper cups a day).</li>
        <li>B objects: ${zh('太麻烦了')} (too much trouble), then concedes, ${zh('这倒是', "zhe4 dao4 shi4")} (that’s true), and agrees with a condition: ${zh('如果食堂能卖便宜的杯子……我就同意')}.</li>
        <li>They end on a joint plan: a suggestion to the student council.</li>
      </ul>
      <p>So ‘How does B’s attitude change?’ has the answer ‘from reluctant to conditionally supportive’. Listen for the turning words: ${zh('这倒是')}, ${zh('可是')}, ${zh('不过')}, ${zh('那好吧')}.</p>`,
    cam: { target: [ST.talk, 1.2, 0], az: -10, el: 30, dist: 32 }, lit: 'stances', look: {}, scene: 'talk',
    fig: "입장 둘, 그중 하나가 움직인다",
  },
  {
    kicker: '6.4 · synthesis', title: "자료 둘, 결론 하나", sub: "둘을 함께 놓았을 때 따라오는 것",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The hardest questions in a two-source set ask what both sources, together, support.</p>
      <p>Source 1, an article (written for Atlas):</p>
      ${passage(M.SYNTH.s1)}
      <p>Source 2, a chart (hypothetical): the share of commuters in one city who cycle to work.</p>
      <table class="data">${M.SYNTH.s2.map(([y, v]) => row(y, `${v}%`)).join('')}</table>
      <p>Neither source says the conclusion alone. The article gives the bike lanes and the health finding; the chart gives the trend. In the figure each feeds a rod (red) into the conclusion: ${zh(M.SYNTH.conclusion)} (${M.SYNTH.en}).</p>
      <p>A conclusion choice is wrong if it goes past the sources (‘cars will soon be banned’), reverses one (‘fewer people cycle’), or rests on one source when the question says both.</p>`,
    cam: { target: [ST.synth, 1, 0.4], az: 0, el: 44, dist: 36 }, lit: 'conclusion', look: {}, scene: 'synth',
    fig: "하나의 결론에 보내는 두 자료",
  },
  {
    kicker: '6.5 · inference', title: "안내문이 말하지 않는 것", sub: "문맥으로 알 수 있는 암시된 의미",
    body: `
      <p class="lede">Infer implied meaning through context. Questions begin ‘What is most likely true…?’ or ‘What can be inferred…?’.</p>
      <p>A notice at a scenic area (written for Atlas):</p>
      ${passage(M.NOTICE.lines)}
      <p>It never says ‘you cannot come in’. But line ${M.NOTICE.implied + 1} (red) does the work: ${zh(M.NOTICE.lines[M.NOTICE.implied])} (today’s tickets are all booked), with the daily limit before it. So: ${M.NOTICE.said}. And ${zh('谢谢您的理解')} (thank you for your understanding) is how Chinese notices soften a refusal.</p>
      <p>An inference must follow from the text; it is not a guess about the world. ‘The area is closed tomorrow’ goes against line 4; ‘the area is too crowded to be enjoyable’ is an opinion the notice never gives.</p>`,
    cam: { target: [ST.infer, 2, 0], az: -6, el: 8, dist: 18 }, lit: 'notice', look: {}, scene: 'infer',
    fig: "답을 암시하는 줄",
  },
  {
    kicker: '6.6 · organizing structures', title: "문제, 원인, 해결", sub: "보도는 어떻게 짜이는가",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. News reports about the natural world often follow one shape: a problem, its cause, a solution, a result.</p>
      ${say(M.BUILD.script, "보도 듣기", 'report')}
      <p>The report (written for Atlas) is about spring dust storms in northern China and the tree-planting meant to stop them. The figure deals out its parts in order:</p>
      <ol>${M.BUILD.parts.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>Each part has its signal: a cause, ${zh('原因', 'yuan2yin1')} or ${zh('因为')}; a purpose, ${zh('为了解决这个问题', "wei4le5 jie3jue2 zhe4ge5 wen4ti2")} (to solve this problem); a result, ${zh('已经……了')}. A question ‘How is the report organized?’ is answered by naming the parts in order.</p>
      <p>The ‘Green Great Wall’ (${zh('绿色长城')}) is the popular name for the shelter-belt forests planted across northern China since the late 1970s.</p>`,
    cam: { target: [ST.build, 0.6, -0.4], az: -6, el: 50, dist: 22 }, lit: 'parts', look: {}, scene: 'build',
    fig: "보도의 네 부분",
  },
  {
    kicker: '6.7 · connectors', title: "~하자마자, ~하기만 하면, ~ 외에", sub: "접속사 셋 더",
    body: `
      <p class="lede">Use a variety of grammatical structures. These three join clauses in stories and arguments; the figure lights each connector red in its clause.</p>
      <table class="data">${M.PAIRS.map(g => row(zh(g.s.join(g.a === '除了' ? '' : '，')), pinyin(g.py), g.en)).join('')}</table>
      <ul>
        <li>${zh('一……就……')}: one thing follows at once on another. ${zh('他一回家就打开电脑。')} As soon as he gets home he turns on the computer.</li>
        <li>${zh('只要……就……')}: a condition that is enough. ${zh('只要每个人都做一点儿，环境就会变好。')} As long as everyone does a little, the environment will improve.</li>
        <li>${zh('除了……以外，还/也……')}: besides, adding more. ${zh('除了……以外，都……')}: except, leaving it out. ${zh('除了小王以外，我们都去了。')} Everyone went except Xiao Wang.</li>
      </ul>
      <p>In a Story Narration, ${zh('一……就……')} speeds up action: ${zh('他一看到小树，就跑了过去。')}</p>`,
    cam: { target: [ST.pairs, 0.6, 0.6], az: 0, el: 44, dist: 30 }, lit: 'pairs', look: {}, scene: 'pairs',
    fig: "이어진 두 절",
  },
  {
    kicker: '6.8 · the bei passive', title: "그것에 일어난 일", sub: "被, 누군가 또는 무언가가 당한 일에 쓴다",
    body: `
      <p class="lede">중국어는 영향을 받은 것을 ${zh('被', 'bei4')}과 함께 앞에 둔다. 이야기에서 누군가에게 일어난 일, 흔히 달갑지 않은 일을 말하는 자연스러운 방법이다.</p>
      <p>그림에서 타일은 ${zh('把')} 문장(행위자가 먼저)으로 시작한다. 그다음 작은 나무(빨강)가 앞으로 옮겨 가고 ${zh('把')}이 ${zh('被')}으로 바뀐다.</p>
      <table class="data">${row(zh('大风把小树吹倒了。'), M.BEI.en[0])}${row(zh('小树被大风吹倒了。'), M.BEI.en[1])}</table>
      <ul>
        <li>패턴: 대상 + ${zh('被')} + 행위자 + 동사 + 그 결과(${zh('吹倒了')}, ${zh('偷走了')}, ${zh('打破了')}). 동사는 거의 혼자 서지 않는다.</li>
        <li>행위자는 생략할 수 있다. ${zh('我的自行车被偷了。')} 내 자전거를 도둑맞았다.</li>
        <li>${zh('被')}은 대개 나쁜 일이 일어났다고 전한다. 좋은 소식에는 중국어가 보통 능동문을 쓴다.</li>
      </ul>
      <p>${one('小树被大风吹倒了，小明把它绑好了。')} 작은 나무가 바람에 쓰러졌고 샤오밍이 그것을 묶어 세웠다. 나무에 일어난 일에는 被, 그가 그에 대해 한 일에는 把.</p>`,
    cam: { target: [ST.bei, 0.6, 0.6], az: 0, el: 44, dist: 30 }, lit: 'bei', look: {}, scene: 'bei',
    fig: "영향받은 것이 먼저 나온다",
  },
  {
    kicker: '6.9 · organization', title: "이야기를 움직이는 낱말", sub: "먼저, 그다음, 갑자기, 마침내",
    body: `
      <p class="lede">Apply an appropriate organizational structure. A story needs a beginning, a middle and an end, and the scoring guidelines look for ‘clear stages of the story’.</p>
      <p>The figure places a story’s time words along its time line. The two in red turn the plot:</p>
      <table class="data">${M.SEQ.map(w => row(zh(w.zh), pinyin(w.py), w.en)).join('')}</table>
      <ul>
        <li>${zh('先……然后……')} order the steps of an action.</li>
        <li>${zh('突然', 'tu1ran2')} and ${zh('没想到', "mei2 xiang3dao4")} mark the turn, the moment something goes wrong or surprises; every story in four pictures has one.</li>
        <li>${zh('后来', 'hou4lai2')} jumps forward in time (afterwards, later on); ${zh('最后', 'zui4hou4')} brings the end.</li>
      </ul>
      <p>Add a time phrase to the opening and the reader is placed at once: ${zh('上个星期六下午', "shang4 ge5 xing1qi1liu4 xia4wu3")}, ${zh('有一天', "you3 yi4 tian1")}, ${zh('第二天一早', "di4 er4 tian1 yi4 zao3")} (early the next day).</p>`,
    cam: { target: [ST.seq, 1, 0.4], az: 0, el: 36, dist: 46 }, lit: 'timeline', look: {}, scene: 'seq',
    fig: "이야기의 시간선",
  },
  {
    kicker: "시험 · 이야기 서술", title: "이야기 서술", sub: "그림 네 장, 이야기 하나",
    body: `
      <p class="lede">시험의 3번 문제: "그림 네 장을 모두 써서 그림의 순서를 따르는 완전한 이야기를 서술하시오." 점수의 7.5%이며 이메일 답장과 함께 30분을 나눠 쓴다.</p>
      <p>그림 네 장, 그림이 보이는 그대로(여기서는 글로 설명한다):</p>
      <ol>${M.STORY.pictures.map(p => `<li>${p}</li>`).join('')}</ol>
      <p>각 그림은 한 단계다. ${M.STORY.stages.map(([z, en]) => `${zh(z)} (${en})`).join(', ')}. 만점 이야기, Atlas를 위해 쓴 글:</p>
      ${both(M.STORY.model)}
      <p>효과가 있는 까닭: 모든 그림이 순서대로 들어 있다. 인물의 이름을 대고 말을 하게 한다(${zh('爷爷说……')}). 시간 낱말이 이야기를 이끈다(${zh('先')}, ${zh('然后')}, ${zh('没想到')}, ${zh('突然')}, ${zh('第二天一早')}, ${zh('后来')}). 그리고 그림을 넘어 그것이 뜻하는 것, 곧 함께 자라는 소년과 나무로 나아간다. 채점 지침의 최고 수준은 "그림이 없어도 분명한" 이야기다.</p>`,
    cam: { target: [ST.story, 0.6, 0.4], az: 0, el: 50, dist: 70 }, lit: 'pic2', look: {}, scene: 'story',
    fig: "순서대로 말하는 그림 네 장",
  },
  {
    kicker: "시험 · 이야기 서술 채점", title: "이야기는 어떻게 채점되는가", sub: "세 줄로 나뉜 여덟 점",
    body: `
      <p class="lede">이야기 서술은 분석적 평가 기준으로 채점하며, 세 항목에 ${M.RUBRIC.reduce((a, r) => a + r[1], 0)}점이다(CED 115~118쪽). 그림은 각 항목을 점수 하나씩 쌓아 올린다.</p>
      <table class="data"><tr><th>항목</th><th>점</th><th>최고 수준</th></tr>${M.RUBRIC.map(([r, n, t]) => row(r, n, t)).join('')}</table>
      <ul>
        <li><b>서사 전개</b>는 완전하지만 세부 사항이나 대화가 없거나 그림 하나를 빠뜨린 이야기는 2로, 서술 없이 "그림의 묘사만" 있으면 1로 내려간다.</li>
        <li><b>조직</b>은 "특정 낱말에 한정되지 않는" 연결 장치를 센다. 앞을 가리키는 대명사(${zh('它')}, ${zh('他们')}), 접속사, 전환어이다.</li>
        <li><b>언어 통제</b>는 이해를 방해하는 오류만 센다. 문장이 단순해도 모두 분명하면 2를 받을 수 있다.</li>
      </ul>
      <p>흔한 감점: 이야기를 하지 않고 그림을 하나씩 묘사하는 것(${zh('第一张图里有……')}), 네 번째 그림을 잊는 것, 결말이 없는 이야기. 계획할 때 결말을 먼저 쓰자.</p>`,
    cam: { target: [ST.rubric, 0.8, 0.4], az: -8, el: 26, dist: 24 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "세 줄로 나뉜 여덟 점",
  },
  {
    kicker: '6.12 · written conventions', title: "알맞은 글자 입력하기", sub: "하나의 병음, 여러 글자",
    body: `
      <p class="lede">Use standard conventions of written language. On the exam you type: you enter pinyin and pick a character from a list, and the list offers several with the same sound.</p>
      <p>In the figure the pinyin (blue) brings up the candidates; the one the sentence needs rises red:</p>
      <table class="data">${M.TYPE.map(t => row(pinyin(t.py), t.cands.map(c => zh(c)).join(' '), zh(t.s.replace('___', t.cands[t.key])), t.why)).join('')}</table>
      <ul>
        <li>${zh('的')}, ${zh('得')}, ${zh('地')} are all ${pinyin('de5')}: ${zh('的')} before a noun (${zh('我的书')}), ${zh('得')} after a verb before how it was done (${zh('跑得快')}), ${zh('地')} before a verb (${zh('慢慢地走')}).</li>
        <li>Type whole words, not single syllables: ${pinyin('zai4jian4')} brings up ${zh('再见')} at once.</li>
        <li>Punctuate in Chinese: the full stop ${zh('。')}, the comma ${zh('，')}, the list comma ${zh('、')}, quotation marks ${zh('“ ”')}.</li>
      </ul>
      <p>A wrong character the reader can still follow costs little; several in a row ‘impede comprehensibility’, which the language-control row does count.</p>`,
    cam: { target: [ST.type, 0.8, 0.6], az: 0, el: 40, dist: 22 }, lit: 'type', look: {}, scene: 'type',
    fig: "문장이 필요로 하는 글자를 고르자",
  },
  {
    kicker: "시험 · 시험 전체", title: "시험 전체", sub: "여섯 부분, 두 영역",
    body: `
      <p class="lede">약 1시간 50분이며, 2027년 5월부터 Bluebook으로 디지털 시행한다. 그림은 각 부분을 비중의 막대로 세우며, 서술형은 파랑, 객관식은 빨강이다.</p>
      <table class="data"><tr><th>부분</th><th>영역</th><th>비중</th></tr>${M.EXAM.map(e => row(e.q, e.sec, `${e.share}%`)).join('')}</table>
      <p>2부 전략을 숫자로: 듣기는 ${M.MC.listening.minutes}분에 ${M.MC.listening.n}문제로 한 문제에 약 1분이고, 읽기는 ${M.MC.reading.minutes}분에 ${M.MC.reading.n}문제로 한 문제에 1분 조금 넘는다.</p>
      <ul>
        <li>모든 자료의 소개를 읽자. 누가, 어디서, 어떤 종류의 글인지 알려 준다.</li>
        <li>지문이나 음성 전에 다섯 문제를 읽자. 영어로 되어 있고, 무엇을 찾아야 하는지 알려 준다.</li>
        <li>모든 문제에 답하자. 틀린 답에 감점은 없다.</li>
        <li>자료는 간체와 번체 두 가지로 나온다. 아는 쪽을 읽고, 입력할 때는 한 문자로 통일하자.</li>
      </ul>
      <p>이 책의 모든 것은 CED가 첫 쪽에서 밝히는 하나의 목표를 향한다. 의사소통하는 것, 곧 "남을 이해하고 남에게 이해되는 것"이다.</p>`,
    cam: { target: [ST.exam + 0.4, 2.2, 0], az: -8, el: 18, dist: 54 }, lit: 'exam', look: {}, scene: 'exam',
    fig: "시험의 여섯 부분",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "종이 부조로 만든 중국과 이웃 나라들.", facts: () => M.RIVERS.map(r => [r.en, `약 ${km(r.km)} km`]) },
  ...Object.fromEntries(M.RIVERS.map(r => [r.key, { text: `${r.en}(${r.zh}), ${r.nick[0]}: ${r.nick[1]}. ${r.cities.map(c => c[1]).join(', ')}을 지나 그려졌다.`, facts: () => [['length', `약 ${km(r.km)} km`]] }])),
  chart: { text: `${M.POWER.years.join(' and ')}년 한 도시의 에너지원별 전력(가상): ${M.POWER.years[0]}은 파랑, ${M.POWER.years[1]}는 빨강.`, facts: () => M.POWER.rows.map(([z, en, a, b]) => [en, `${a}% → ${b}%`]) },
  radio: { text: "음성 자료: 기자와 주민, Atlas를 위해 쓴 글.", facts: () => [['lines', `${M.REPORT.length}`]] },
  article: { text: "Atlas를 위해 쓴 기사. 중심 생각은 2문장이고, 세부 사항은 강이 어떻게 정화되었는지를 말한다.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "중심 생각과 그 세부 사항" : p.main > 0.5 && p.back < 0.5 ? "중심 생각" : "아직 없음"]]; } },
  speakers: { text: "Atlas를 위해 쓴 대화 속의 두 반 친구. 말하는 쪽이 밝혀진다.", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [[`line ${k + 1}`, M.TALK[k][1]]]; } },
  stances: { text: "금지에 대한 각 화자의 입장: 뒤는 반대, 앞은 찬성.", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [['A', M.STANCE[k][0] ? 'for' : 'against'], ['B', M.STANCE[k][1] ? 'for' : 'against']]; } },
  sources: { text: "Atlas를 위해 쓴 두 자료: 기사와 자전거로 출근하는 통근자 비율의 도표.", facts: () => M.SYNTH.s2.map(([y, v]) => [y, `${v}%`]) },
  conclusion: { text: "두 자료가 함께 뒷받침하는 결론.", facts: () => [['conclusion', M.SYNTH.en]] },
  notice: { text: "Atlas를 위해 쓴 안내문. \"오늘은 출입 불가\"라고는 한 번도 말하지 않으며, 3행이 이를 암시한다.", facts: () => [['implied', M.NOTICE.said]] },
  parts: { text: "보도의 구조: 문제, 원인, 해결, 결과.", facts: () => M.BUILD.parts.map(([z, en]) => [z, en]) },
  pairs: { text: "접속사로 이어진 두 절.", facts: s => { const g = M.PAIRS[M.pairsU(M.U(s, 'pairs')).k]; return [[`${g.a} … ${g.b}`, g.en]]; } },
  bei: { text: "被 피동문: 영향받은 것, 被, 행위자, 동사와 그 결과.", facts: () => [['把', M.BEI.en[0]], ['被', M.BEI.en[1]]] },
  timeline: { text: "이야기가 쓰는 순서대로 놓은 이야기의 시간 낱말.", facts: () => M.SEQ.map(w => [w.zh, w.en]) },
  ...Object.fromEntries(M.STORY.pictures.map((p, i) => [`pic${i}`, { text: `그림 ${i + 1}: ${p}`, facts: () => [['stage', `${M.STORY.stages[i][0]}: ${M.STORY.stages[i][1]}`]] }])),
  rubric: { text: "이야기 서술의 채점 지침: 세 항목에 8점.", facts: () => M.RUBRIC.map(([r, n]) => [r, `${n} points`]) },
  type: { text: "중국어 입력: 병음이 같은 소리의 글자 여럿을 불러낸다.", facts: s => { const t = M.TYPE[M.typeU(M.U(s, 'type')).k]; return [[pinyin(t.py), t.cands.join(' ')], ['here', t.cands[t.key]]]; } },
  exam: { text: "AP 중국어 시험, 점수의 비중별.", facts: () => M.EXAM.map(e => [e.q, `${e.share}%`]) },
};
