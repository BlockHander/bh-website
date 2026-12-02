// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the article, the poem, the scripts) is set inside
// lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves it alone, and
// voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; sources are in model.js's
// header. The CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage } from '../hant.js';
import { listen } from '/ko/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "듣기") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const R = M.VISITS.rows;

export const PAGES = [
  {
    kicker: "3장", title: "예술과 창의성", sub: "공동체가 만들고, 간직하고, 보여 주는 것",
    body: `
      <p class="lede">Unit 3 asks how art shapes daily life, and what a community’s art says about what it values.</p>
      <p>The CED frames the unit with four questions:</p>
      <ul>${M.QUESTIONS.map(([z, en]) => `<li>${zh(z)} ${en}</li>`).join('')}</ul>
      <p>The figure pins four places on UNESCO’s World Heritage List for their art and architecture:</p>
      <table class="data">${M.SITES.map(s => row(zh(s.zh), pinyin(s.py), `${s.en}, ${s.where}: ${s.what}`, `${s.year}`)).join('')}</table>
      <p>Living arts are on UNESCO’s list of intangible heritage too: ${M.ICH.map(([z, en, y]) => `${zh(z)} (${en}, ${y})`).join(', ')}. The unit’s contexts run from these to fashion and design, literature, and the performing arts.</p>
      <p>The skills it practises: reading data and trends, seeing how a text or talk is built, and, for the Project Presentation, organizing a talk with cohesive devices, using culturally relevant expressions, and researching real examples.</p>`,
    cam: { target: [ST.map + 2, 0, 2], az: 0, el: 64, dist: 92 }, lit: 's0', look: {}, scene: 'map',
    fig: "예술 유산이 있는 네 곳",
  },
  {
    kicker: '3.1 · products, practices, perspectives', title: "거꾸로 붙인 福", sub: "새해 대문, 세 가지로 읽기",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art in daily life is full of them.</p>
      <p>Before the Spring Festival, families decorate their doors and windows. The <b>products</b> (blue) are the decorations: a red paper diamond with ${zh('福', 'fu2')} (good fortune) brushed on it, and paper-cuts for the windows, ${zh('窗花', 'chuang1hua1')}. Chinese paper-cut was inscribed on UNESCO’s intangible heritage list in ${M.ICH[0][2]}.</p>
      <p>The <b>practice</b>: many families paste the ${zh('福')} <i>upside down</i>, as the figure turns it. Why? The <b>perspective</b> (red) is in a pun. Upside down is ${zh('倒', 'dao4')}; arrived is ${zh('到', 'dao4')}: the same sound. ${zh('福倒了', "fu2 dao4 le5")} (fortune is upside down) sounds like ${zh('福到了', "fu2 dao4 le5")} (fortune has arrived). The door is a wish that the new year brings good fortune to the household.</p>
      <p>On the Project Presentation this is the move that earns cultural understanding: not ‘they put 福 on the door’ (a description), but why it is upside down, and what that says the family hopes for.</p>`,
    cam: { target: [ST.ppp - 0.8, 2.4, 0], az: -14, el: 16, dist: 32 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "복이 거꾸로 도착한다",
  },
  {
    kicker: '3.2 · data points', title: "도표 읽기", sub: "기사와 도표: 문제가 묻는 수",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Article and Chart is a reading task type: a text and a chart on one topic.</p>
      <p>The chart (a city museum, hypothetical): ${zh(M.VISITS.title)}. ${zh('万', 'wan4')} is ten thousand, and ${zh('人次', 'ren2ci4')} counts visits, not people (one person visiting twice is two).</p>
      <table class="data"><tr>${R.map(([y]) => `<th>${y}</th>`).join('')}</tr><tr>${R.map(([, v]) => `<td>${v}</td>`).join('')}</tr></table>
      <p>The article beside it (written for Atlas):</p>
      ${passage(M.ARTICLE, '博物馆的新观众')}
      <p>The figure lights the two bars the article compares. ${R[M.LOW][0]} is the lowest, ${R[M.LOW][1]}; ${R[M.HIGH][0]} the highest, ${R[M.HIGH][1]}: ${zh('四倍', "si4 bei4")}, ${M.TIMES} times as many. Careful with ${zh('倍')}: ${zh('是……的四倍')} means four times as many; ${zh('增加了三倍')} usually means it grew by three times, to four times as many.</p>
      <p>Questions mix the sources: the chart gives the number, the article gives the reason (${zh('夜游博物馆')}: the museum opened in the evenings). And ${zh('一下子', 'yi2xia4zi5')}, all at once, is the article’s word for the jump in ${R[4][0]}.</p>`,
    cam: { target: [ST.bars, 2.6, 0], az: -10, el: 16, dist: 44 }, lit: 'low', look: {}, scene: 'bars',
    fig: "가장 적은 방문객, 그리고 네 배",
  },
  {
    kicker: '3.3 · trends', title: "추세 설명하기", sub: "숫자가 담긴 음성 보도",
    body: `
      <p class="lede">음성 보도에는 흔히 숫자가 나오고, 문제는 무엇이 얼마나 변했는지를 묻는다. 그림은 보도가 설명하는 추세를 빨간 선으로 따라간다.</p>
      <p>보도를 들어 보자(Atlas를 위해 쓴 글, 숫자는 가상).</p>
      ${say(M.REPORT, "보도 듣기", 'report')}
      <table class="data"><tr>${M.TREND.rows.map(([y]) => `<th>${y}</th>`).join('')}</tr><tr>${M.TREND.rows.map(([, v]) => `<td>${v}%</td>`).join('')}</tr></table>
      <p>${M.TREND.rows[0][1]}%에서 ${M.TREND.rows.at(-1)[1]}%로: ${zh('翻了一番', "fan1 le5 yi4 fan1")}, 두 배가 되었다. 유일한 하락(${zh('下降', 'xia4jiang4')})은 ${M.TREND.rows[2][0]}이고, 보도는 그 원인을 말한다. 수업이 중단되었다(${zh('停课', 'ting2ke4')}).</p>
      <p>변화를 나타내는 말:</p>
      <table class="data">${M.WORDS.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <p>백분율은 "백 개 가운데"라고 말한다. ${zh('百分之三十')}은 30%다. CED는 초반에 도표가 어려운 이유가 "어휘를 모르기 때문"이라고 지적한다. 숫자보다 먼저 이 낱말들을 익히자.</p>`,
    cam: { target: [ST.trend, 2.8, 0], az: 0, el: 6, dist: 28 }, lit: 'traced', look: {}, scene: 'trend',
    fig: "두 배, 한 번의 하락",
  },
  {
    kicker: '3.4 · organizing structures', title: "발표는 어떻게 짜이는가", sub: "발표: 첫째, 둘째, 마지막으로, 요컨대",
    body: `
      <p class="lede">Identify organizing and/or rhetorical structures. Presentation is a listening task type: a talk, often by a student, and questions on how it is organized.</p>
      <p>Listen to a student’s talk on Peking opera masks, ${zh('京剧脸谱', "Jing1ju4 lian3pu3")} (written for Atlas):</p>
      ${say(M.TALK, "발표 듣기", 'lecture')}
      <p>The figure deals out its five parts as the talk reaches each one:</p>
      <table class="data">${M.PARTS.map(([z, en]) => row(zh(z), en)).join('')}</table>
      <p>The middle point is the masks themselves. The colours tell the audience who a character is:</p>
      <table class="data">${M.MASKS.map(([z, en, means, who]) => row(zh(z), en, means, zh(who))).join('')}</table>
      <p>Structure questions ask what the speaker does first, how the points are ordered, or what an example is for (${zh('比如', 'bi3ru2')}: for example, introduces evidence). The words that open each part are the map: listen for them, and use them yourself.</p>`,
    cam: { target: [ST.talk, 1, 0], az: -8, el: 46, dist: 30 }, lit: 'parts', look: {}, scene: 'talk',
    fig: "다섯 부분, 차례대로",
  },
  {
    kicker: '3.5 · cohesive devices', title: "생각 잇기", sub: "짝으로 오는 접속사",
    body: `
      <p class="lede">Use a variety of cohesive devices. The CED warns that students lean on ‘and, but, and because’; Chinese connectors often come in pairs, one in each clause, and using them well is what the organization rows reward.</p>
      <p>The figure lifts the pair (red) around its two clauses:</p>
      <table class="data">${M.LINKS.map(l => row(zh(`${l.a}……${l.b}`), pinyin(l.py), l.en, zh(l.s))).join('')}</table>
      <ul>
        <li>The second word cannot be dropped as English drops it: ${zh('虽然……但是')} keeps both, where English says only although.</li>
        <li>With one subject, the first connector follows it: ${zh('她不但会画画……')}. With two subjects, it goes first: ${zh('不但她会画画，而且她的哥哥也会。')}</li>
        <li>For a sequence of points: ${zh('首先', 'shou3xian1')}, ${zh('其次', 'qi2ci4')}, ${zh('另外', 'ling4wai4')} (in addition), ${zh('最后', 'zui4hou4')}, ${zh('总之', 'zong3zhi1')}.</li>
      </ul>
      ${one('虽然京剧很难懂，但是我很喜欢看。', "듣기: 虽然……但是")}`,
    cam: { target: [ST.link, 0.6, 0.6], az: 0, el: 42, dist: 46 }, lit: 'link', look: {}, scene: 'link',
    fig: "한 쌍의 접속사",
  },
  {
    kicker: '3.6 · measure words for art', title: "그림 한 점, 시 한 수, 탑 한 기", sub: "예술에 필요한 양사",
    body: `
      <p class="lede">1장에서는 사람, 책, 동물의 양사를 만났다. 예술을 설명하려면 고유한 양사가 필요하다. 수, 양사(빨강), 명사(파랑) 순이다.</p>
      <table class="data">${M.MEASURE.map(m => row(zh(m.n + m.m + m.noun), pinyin(m.py), m.en, m.why)).join('')}</table>
      <p>${zh('这幅画')}(이 그림), ${zh('那首诗')}(저 시): 양사는 ${zh('这')}와 ${zh('那')} 뒤에도 온다. 범용 ${zh('个')}도 알아듣겠지만, 알맞은 구체적인 양사는 발표의 언어 통제 항목이 말하는 다양한 어휘와 구조의 일부다.</p>
      <p>병음에서 ${zh('一')}의 성조에 주목하자. ${pinyin('yi4')}은 ${zh('幅')}과 ${zh('首')} 앞에서, ${pinyin('yi2')}은 ${zh('座')}, ${zh('件')}, ${zh('部')}의 4성 앞에서 바뀐다(1장의 성조 변화).</p>`,
    cam: { target: [ST.measure, 0.6, 0.6], az: 0, el: 42, dist: 26 }, lit: 'measure', look: {}, scene: 'measure',
    fig: "예술을 위한 양사",
  },
  {
    kicker: '3.7 · 是……的', title: "언제, 어디서, 어떻게 만들어졌나", sub: "지난 일의 세부 사항을 말하는 是……的",
    body: `
      <p class="lede">예술 작품을 이야기할 때는 흔히 언제, 어디서, 어떻게 만들어졌는지 말하게 된다. 일이 이미 알려져 있고 세부 사항이 핵심일 때, 중국어는 세부 사항을 ${zh('是……的', "shi4 … de5")}로 감싼다.</p>
      <p>그림에서 ${zh('是')}과 ${zh('的')}(파랑)가 세부 사항(빨강)을 제자리에 붙든다.</p>
      <table class="data">${M.SHIDE.map(e => row(zh(e.w.join('')), e.focus, e.en)).join('')}</table>
      <p>이 탑은 실제로 존재한다. 산시성 잉셴의 목탑은 ${M.PAGODA}에 지어졌으며, 중국에 남아 있는 가장 오래된 순목조 탑이다.</p>
      <ul>
        <li>세부 사항은 ${zh('是')}와 동사 사이에 온다. ${zh('你是什么时候来的？')} 언제 왔어요?</li>
        <li>말할 때는 ${zh('是')}을 생략할 수 있지만, ${zh('的')}은 생략할 수 없다. ${zh('我昨天来的。')}</li>
        <li>새로운 일에는 대신 ${zh('了')}를 쓴다. ${zh('我昨天买了一幅画。')} 어제 그림을 한 점 샀어요. 나중 일을 물으면 ${zh('这幅画是在哪儿买的？')}가 된다.</li>
      </ul>`,
    cam: { target: [ST.shide, 0.6, 0.8], az: 0, el: 44, dist: 44 }, lit: 'shide', look: {}, scene: 'shide',
    fig: "是와 的 사이의 세부 사항",
  },
  {
    kicker: '3.8 · literary text', title: "시의 구조", sub: "이백, 고요한 밤의 생각",
    body: `
      <p class="lede">문학 텍스트는 읽기 과제 유형이다. 다음은 이 언어에서 가장 잘 알려진 시 가운데 하나로, ${zh('李白', "Li3 Bai2")}(701–762)의 작품이며 선집 ${zh('唐诗三百首')}에 실린 그대로다.</p>
      ${passage(M.POEM.lines.map((l, i) => `${l}${i % 2 ? '。' : '，'}`), `${M.POEM.title} · ${M.POEM.author}`)}
      <table class="data">${M.POEM.lines.map((l, i) => row(pinyin(M.POEM.py[i]), M.POEM.en[i])).join('')}</table>
      ${one(M.POEM.lines.map((l, i) => `${l}${i % 2 ? '。' : '，'}`).join(''), "시 듣기")}
      <p>그림에는 한 줄에 다섯 글자씩 네 줄인 이 시의 구조가 보인다.</p>
      <ul>
        <li><b>운</b>(빨강): 1, 2, 4행은 같은 운, ${pinyin('guang1')}, ${pinyin('shuang1')}, ${pinyin('xiang1')}로 끝난다.</li>
        <li><b>대구</b>(파랑): 3행과 4행은 같은 꼴, ${zh('举头')}(고개를 들어)과 ${zh('低头')}(고개를 숙여)로 시작하며, 위의 달이 먼 고향으로 바뀐다.</li>
        <li><b>전환</b>: 서리로 착각한 달빛(1–2행)이 향수(3–4행)로 바뀐다.</li>
      </ul>
      <p>옛 판본에는 ${zh('看月光')}과 ${zh('望山月')}로 되어 있지만, 위의 판본은 학생들이 배우는 것이다. 시험에서 문학 텍스트 문제는 사실뿐 아니라 분위기와 태도도 묻는다. 여기서는 나그네의 고향을 향한 그리움(${zh('思故乡')})이다.</p>`,
    cam: { target: [ST.poem, 0.4, 0.2], az: 0, el: 60, dist: 30 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "운과 대구",
  },
  {
    kicker: '3.9 · rate and intonation', title: "소리 내어 읽기", sub: "성조와 한 줄 안의 쉼",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation patterns. The presentation’s delivery row asks for pacing and intonation the audience can follow.</p>
      <p>The graph paper plots the first line of the poem as it is read: each syllable’s tone (Chapter 1’s pitch scale), traced in red, and a pause (blue) after the second syllable.</p>
      <p>${zh(M.LINE.zh.join(''))}: ${pinyin(M.POEM.py[0])}, tones ${M.LINE.tones.join(' ')}. Five-character lines are read in two beats, two syllables and then three: ${zh('床前')} / ${zh('明月光')}.</p>
      <ul>
        <li>Keep each tone whole even when you speed up; it is the tones that let a listener follow a fast speaker.</li>
        <li>Pause at the joints of meaning, not mid-phrase: after ${zh('首先')}, after a topic, before ${zh('但是')}.</li>
        <li>A steady rate beats a fast one: the delivery row asks that the audience can follow you without effort.</li>
      </ul>
      ${one('床前明月光', "듣기: 1행")}`,
    cam: { target: [ST.voice, 2.7, 0], az: 0, el: 6, dist: 30 }, lit: 'reading', look: {}, scene: 'voice',
    fig: "두 박자, 그다음 세 박자",
  },
  {
    kicker: '3.10 · idiomatic expressions', title: "용의 눈을 그리다", sub: "예술에 관한 사자성어",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Chinese has thousands of four-character idioms, ${zh('成语', 'cheng2yu3')}, many with a story behind them.</p>
      <p>${zh('画龙点睛', "hua4 long2 dian3 jing1")}: paint a dragon, dot its eyes. A ninth-century history of painting tells of the painter ${zh('张僧繇', "Zhang1 Seng1yao2")}, who painted dragons on a temple wall without eyes, saying that if he dotted them they would fly away. People thought it nonsense and insisted; he dotted two, and those two flew off in thunder, while the eyeless ones stayed on the wall. The idiom now means ${M.IDIOM.means}.</p>
      <p>The figure lights the four characters in turn; the last, the eye ${zh('睛')}, is the point.</p>
      <table class="data">${M.MORE.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <p>Used well, one idiom lifts a presentation: ${zh('这幅画的颜色很简单，可是那一点红色真是画龙点睛。')} (The painting’s colours are simple, but that one touch of red really brings it to life.) Used wrongly, it stands out; choose one or two you are sure of.</p>`,
    cam: { target: [ST.idiom, 0.8, 0.6], az: 0, el: 40, dist: 28 }, lit: 'eye', look: {}, scene: 'idiom',
    fig: "눈이 용에게 생명을 준다",
  },
  {
    kicker: '3.11 · research', title: "주제 조사하기", sub: "모든 주장은 출처와 이어진다",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The Project Presentation rewards what you found, not what you assumed.</p>
      <p>The CED names the habit to avoid: students ‘often use generalizations, personal anecdotes, and even stereotypes rather than researched examples’, and it suggests credible sources: reputable news outlets, cultural institutions, government, and authentic media from the target culture.</p>
      <p>The figure ties each claim about the qipao (${zh('旗袍', 'qi2pao2')}) to its source (notes written for Atlas):</p>
      <table class="data">${M.RESEARCH.claims.map(([z, en], i) => row(zh(z), en, `${zh(M.RESEARCH.sources[i][0])} · ${M.RESEARCH.sources[i][1]}`)).join('')}</table>
      <p>A claim with no tie, like ${zh(M.RESEARCH.weak)} (${M.RESEARCH.weakEn}), is a generalization, and a wrong one: it costs the cultural-understanding row.</p>
      <p>Cite as you speak: ${zh('根据……', 'gen1ju4')} (according to), ${zh('……的文章说', "de5 wen2zhang1 shuo1")} (…’s article says), ${zh('我在……上看到', "wo3 zai4 … shang4 kan4dao4")} (I saw on…).</p>`,
    cam: { target: [ST.research, 1.6, 0], az: 0, el: 20, dist: 38 }, lit: 'sources', look: {}, scene: 'research',
    fig: "출처와 이어진 주장",
  },
  {
    kicker: '3.12 · the Project Presentation', title: "프로젝트 발표", sub: `준비 ${M.PREP}분, 발표 ${M.SPEAK}분, ${M.POINTS}점`,
    body: `
      <p class="lede">시험의 첫 문제로 점수의 20%다. 1월에 공개되는 과정 프로젝트 자료집의 주제를 조사하고, 개요(개인 프로젝트 참고 자료)를 제출하며, 시험 당일에는 그것을 앞에 두고 준비 ${M.PREP}분, 발표 ${M.SPEAK}분을 갖는다.</p>
      <p>${M.POINTS}점을 항목별로 보면 다음과 같다(그림이 각 항목을 밝힌다).</p>
      <table class="data">${M.ROWS.map(([n, p, w]) => row(n, `${p}`, w)).join('')}</table>
      <p>쑤저우 자수에 대한 모범 발표의 도입부를 들어 보자. ${zh('苏绣', 'Su1xiu4')}(Atlas를 위해 쓴 글):</p>
      ${say(M.MODEL, "모범 발표 듣기", 'lecture')}
      <p>이 발표가 하는 일: 주제를 밝히고, 세 가지 요인(${zh('首先')}, ${zh('其次')}, ${zh('另外')})을 차례로 제시하고, 예(작품 하나에 몇 달이 걸리고, 지금은 이를 가르치는 학교가 있다)로 뒷받침하고, 이 관행을 관점(${zh('慢慢做、做到最好的精神')}: 일을 천천히, 할 수 있는 최선으로 하는 것의 가치)과 연결한다. 그런 다음 ${zh('总之')}으로 마무리한다.</p>
      <p>3분은 짧다. 요인 세 가지에 예 하나씩, 각각에 관점을 한 문장씩, 그리고 외워 둔 첫 줄과 마지막 줄을 준비하자.</p>`,
    cam: { target: [ST.rubric, 0.6, 0.6], az: 0, el: 40, dist: 44 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "다섯 항목, 열한 점",
  },
  {
    kicker: "시험 · 서술형", title: "서술형", sub: "네 과제, 점수의 절반",
    body: `
      <p class="lede">1부는 네 과제로 시험의 50%이며, 말하기 둘과 쓰기 둘이다.</p>
      <table class="data"><tr><th>과제</th><th></th><th>비중</th><th>시간</th></tr>${M.FRQ.map(f => row(f.name, zh(f.zh), `${f.weight}%`, f.time)).join('')}</table>
      <ul>
        <li><b>프로젝트 발표</b>와 <b>질의응답</b>(그림의 빨강)은 과정 프로젝트를 바탕으로 하며, 말로 하고 녹음된다.</li>
        <li><b>이야기 서술</b>(그림 네 장으로 이야기 쓰기)과 <b>이메일 답장</b>(친구나 지역사회 구성원에게 보내는 답장)은 간체나 번체 중 어느 쪽으로든 입력하며, 프로젝트와는 관계없다. 둘 합쳐 30분이 주어진다.</li>
      </ul>
      <p>네 과제의 공통점을 CED는 모든 과제에 대해 이렇게 말한다. "흐름을 살리는 낱말과 구절"이 있는 논리적 조직, 그리고 "다양한 어휘와 문법 구조"다. 이 장의 접속사와 구조는 네 과제 모두에 쓰인다.</p>`,
    cam: { target: [ST.frq, 1.8, 0.6], az: -8, el: 20, dist: 40 }, lit: 'section', look: {}, scene: 'frq',
    fig: "비중별 1부",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "중국과 이웃 나라들. 핀은 예술과 건축으로 유네스코 세계유산 목록에 오른 네 곳을 표시한다.", facts: () => [['places', `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map((s, i) => [`s${i}`, { text: `${s.zh}, ${s.en} (${s.where}): ${s.what}.`, facts: () => [["세계유산 목록", `${s.year}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}(${p.zh}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `어느 시립 박물관의 연간 방문 횟수, ${M.VISITS.unit} 단위(만 단위, 가상).`, facts: () => R.map(([y, v]) => [`${y}`, `${v}`]) },
  low: { text: "도표에서 가장 적은 방문 횟수.", facts: () => [[`${R[M.LOW][0]}`, `${R[M.LOW][1]} ${M.VISITS.unit}`]] },
  high: { text: `가장 많은 방문 횟수: 가장 적은 횟수의 ${M.TIMES}배, 四倍.`, facts: () => [[`${R[M.HIGH][0]}`, `${R[M.HIGH][1]} ${M.VISITS.unit}`]] },
  trend: { text: "전통 예술 수업(서예, 그림, 민속 음악)을 듣는 한 도시의 초등학생 비율, 한 해 단위(가상).", facts: () => M.TREND.rows.map(([y, v]) => [`${y}`, `${v}%`]) },
  traced: { text: "첫해부터 따라간 추세: 한 번 하락한 뒤 두 배까지 상승.", facts: () => [['from', `${M.TREND.rows[0][1]}%`], ['to', `${M.TREND.rows.at(-1)[1]}% (×${M.DOUBLE})`]] },
  parts: { text: "도달할 때마다 펼쳐지는 발표의 다섯 부분: 도입, 요점 셋, 결론.", facts: s => { const g = M.talkU(M.U(s, 'talk')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['now', k < 0 ? "아직 없음" : `${M.PARTS[k][0]} · ${M.PARTS[k][1]}`]]; } },
  link: { text: "짝 접속사: 각 절 앞에 낱말 하나씩, 둘 다 필요하다.", facts: s => { const l = M.LINKS[M.turn(s, 'link', M.LINKS.length).k]; return [['now', l.s], ['means', l.en]]; } },
  measure: { text: "수, 양사, 명사. 양사(빨강)가 명사(파랑)를 종류별로 가른다.", facts: s => { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return [['now', `${m.n}${m.m}${m.noun}: ${m.en}`], ['why', m.why]]; } },
  shide: { text: "是……的는 이미 끝난 일의 세부 사항(언제, 어디서, 어떻게)을 감싼다.", facts: s => { const e = M.SHIDE[M.turn(s, 'shide', M.SHIDE.length).k]; return [['now', e.w.join('')], ['detail', e.focus]]; } },
  poem: { text: `${M.POEM.title}, ${M.POEM.author}(당) 작: 다섯 글자씩 네 줄. 1, 2, 4행은 운이 맞고, 3행과 4행은 대구다.`, facts: () => [['rhymes', "光 霜 乡"], ['parallel', "举头 · 低头"]] },
  voice: { text: "시간에 따른 음높이로 나타낸 시의 첫 줄: 성조 2 2 2 4 1, 둘째 음절 뒤에 쉼.", facts: () => [['beats', '2 + 3']] },
  reading: { text: "읽고 있는 음절과 그 음높이의 궤적.", facts: s => { const u = M.voiceU(M.U(s, 'voice')), k = Math.min(Math.floor(u * 5), 4); return [['now', `${M.LINE.zh[k]}: ${M.LINE.tones[k]}성`]]; } },
  idiom: { text: `画龙点睛: ${M.IDIOM.means}.`, facts: () => M.IDIOM.zh.map((c, i) => [c, `${pinyin(M.IDIOM.py[i])}: ${M.IDIOM.en[i]}`]) },
  eye: { text: "눈: 이야기에서 그려진 용을 날게 한 점.", facts: () => [['story', "历代名画记, 9세기"]] },
  sources: { text: "치파오에 대한 조사 노트(Atlas를 위해 쓴 글): 왼쪽은 출처, 오른쪽은 주장이며 각각 이어져 있다.", facts: () => M.RESEARCH.sources.map(([z, en]) => [z, en]) },
  rubric: { text: `프로젝트 발표의 ${M.POINTS}점을 다섯 항목으로.`, facts: s => { const r = M.ROWS[M.rubricU(M.U(s, 'rubric')).k]; return [[r[0], `${r[1]} points`], ["요청 대상", r[2]]]; } },
  section: { text: "1부: 서술형 과제 넷, 점수의 50%.", facts: () => M.FRQ.map(f => [f.name, `${f.weight}%`]) },
};
