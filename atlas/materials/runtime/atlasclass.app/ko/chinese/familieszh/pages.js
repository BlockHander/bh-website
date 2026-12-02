// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the email, the scripts) is written for Atlas, set inside
// lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves it alone, and
// voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's wording (effective
// Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/ko/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "듣기") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const pct = M.SURVEY.rows.map(([z, en, v]) => row(zh(z), en, `${v}%`)).join('');
const letter = [`发件人：${M.LETTER.from}`, `收件人：${M.LETTER.to}`, `邮件主题：${M.LETTER.subject}`];

export const PAGES = [
  {
    kicker: "1장", title: "가족과 공동체", sub: "중국어가 쓰이는 곳, 그리고 이 과정의 작동 방식",
    body: `
      <p class="lede">AP 중국어는 표준 중국어 과정이다. 실제 장소의 실제 삶에 대해 읽고 들을 때 이해하고, 자신의 뜻을 전달하는 것이다.</p>
      <p>표준 중국어에는 이름이 셋 있으며, 그림은 각각이 쓰이는 곳을 밝힌다. 중국 본토에서는 ${zh('普通话', 'Pu3tong1hua4')}, 곧 "공통어"이고, 타이완에서는 ${zh('国语', 'Guo2yu3')}, 곧 "국어"이며, 공용어가 넷인 싱가포르에서는 ${zh('华语', 'Hua2yu3')}이다. 말레이시아(파랑)에서는 큰 화교 공동체와 그 학교의 언어이지만 공용어는 아니다.</p>
      <p><b>두 가지 문자.</b> 중국 본토는 ${M.SCRIPTS.simplified}부터 많은 글자를 간화했고, 싱가포르와 말레이시아는 간체를 쓰며, 타이완, 홍콩, 마카오는 번체를 쓴다. 시험은 모든 글을 두 형태로 주고, 어느 쪽으로 써도 된다. 이 책에서는 모든 중국어 글이 간체자로 쓰여 있고 번체 형태는 그 옆에 있으며(읽기 아래에서 열 수 있다), 필요한 곳에는 ${M.SCRIPTS.pinyin}에 채택된 로마자 표기인 병음이 함께 있다. ${zh('汉字', 'han4zi4')}(글자).</p>
      <p>칼리지 보드는 이 과정을 세 가지 <b>의사소통 방식</b>으로 짠다.</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>여섯 단원은 문법 장이 아니라 주제다. ${M.UNITS.join(', ')}. CED는 이 과정이 "의사소통을 희생하면서까지 문법적 정확성을 지나치게 강조하지 않으려 한다"고 하므로, 문법은 과제가 필요로 하는 곳에서 나온다.</p>
      <p>1단원은 묻는다. ${zh('在讲中文的社会里，家庭是由什么构成的？')}(중국어권 사회에서 가족은 무엇으로 이루어지는가?) 그리고 가족과 공동체는 오늘날의 세계를 어떻게 겪는가.</p>`,
    cam: { target: [ST.map + 2, 0, 2], az: 0, el: 64, dist: 92 }, lit: 'p0', look: {}, scene: 'map',
    fig: "표준 중국어가 쓰이는 곳",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "산물, 관행, 관점", sub: "사람들이 만드는 것, 하는 일, 그리고 그 까닭",
    body: `
      <p class="lede">시험의 모든 문화 문제는 CED가 정확히 정의한 세 낱말로 귀결된다.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>(${zh(p.zh)}): ${p.def}.</li>`).join('')}</ul>
      <p>그림은 춘절 전날 저녁 식사 ${zh('年夜饭', 'nian2ye4fan4')}라는 하나의 예를 만든다. <b>산물</b>은 요리(파랑)다. 만두, ${zh('饺子', 'jiao3zi5')}, 그리고 통생선 ${zh('鱼', 'yu2')}이며, ${zh('鱼', 'yu2')}가 ${zh('余', 'yu2')}(남음)과 소리가 같고, 새해 소원이 ${zh('年年有余', "nian2nian2 you3 yu2")}, 곧 해마다 무언가 남기를 바라는 것이기 때문이다. <b>관행</b>은 그것을 위해 집으로 가는 일이다. 사람들은 둥근 식탁 하나에 둘러앉으려고 온 나라를 가로지르고, 명절 앞의 몇 주 동안의 이동에는 이름이 따로 있다. ${zh('春运', 'chun1yun4')}. 둘의 밑바닥에는 <b>관점</b>(빨강)이 있다. ${zh('团圆', 'tuan2yuan2')}, 곧 한 해가 바뀔 때 가족은 온전히 함께 있어야 한다는 믿음이다. 둥근 식탁조차 그렇게 말한다. ${zh('圆', 'yuan2')}는 둥글고 온전하다는 뜻이다.</p>
      <p>관점은 다른 둘이 서 있는 바닥으로 그려진다. 채점 지침이 그렇게 쓰기 때문이다. 프로젝트 발표에서 문화적 이해 항목의 최고 점수에는 "문화적 관점과 문화적 산물/관행 사이의 관계"를 보여 주는 예가 필요하다. 만두의 이름만 대서는 얻는 것이 적고, 가족이 ${zh('团圆')}가 중요해서 며칠씩 이동한다고 설명해야 점수를 받는다.</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 34, dist: 36 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "관점 위에 선 관행",
  },
  {
    kicker: '1.2 · the main idea', title: "중심 생각을 찾아 읽기", sub: "이메일: 무엇을 위한 글인가?",
    body: `
      <p class="lede">Determine the main idea, theme, or purpose. Correspondence (emails, letters, notes) is one of the reading task types, and Unit 1 practices it.</p>
      <p>Read this email, written for Atlas (the people are hypothetical):</p>
      ${both(letter)}
      ${passage([`${M.LETTER.to}：`, '你好！', ...M.LETTER.lines, M.LETTER.from])}
      <p>The main idea is not the first sentence. Sentence 1 sets the scene (Grandma’s eightieth birthday); sentence ${M.LETTER.main + 1}, lit red in the figure, says what the email is for: ${zh(M.LETTER.lines[M.LETTER.main])} (I’d like to invite you to come too, because Grandma has long wanted to meet my American friend.) The rest is what David needs to accept.</p>
      <p>Habits for main-idea and purpose questions (on the exam they are in English: ‘Why did Xiaoyu send the email?’):</p>
      <ul>
        <li>Read the subject line (${zh('邮件主题')}) and the first and last lines first. The last line here (${zh('请在星期四以前告诉我')}: please tell me before Thursday) confirms it is an invitation.</li>
        <li>A choice that is true of one sentence is a detail, not the purpose.</li>
        <li>Know the purpose words: ${zh('邀请', 'yao1qing3')} (invite), ${zh('通知', 'tong1zhi1')} (notify), ${zh('感谢', 'gan3xie4')} (thank), ${zh('道歉', 'dao4qian4')} (apologize), ${zh('建议', 'jian4yi4')} (suggest).</li>
      </ul>`,
    cam: { target: [ST.read, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'letter', look: {}, scene: 'read',
    fig: "이메일이 목적하는 문장",
  },
  {
    kicker: '1.3 · supporting details', title: "뒷받침하는 세부 사항", sub: "문제가 묻는 사실 찾기",
    body: `
      <p class="lede">Identify supporting or relevant details. Detail questions are the most common on the exam.</p>
      <p>In the figure the details light blue: everything David needs. The questions are in English, so the work is finding the Chinese that answers them:</p>
      <ul>
        <li>Who is making the dumplings? ${zh('我妈妈和婶婶')}: her mother and her aunt (${zh('婶婶', 'shen3shen5')}, the wife of her father’s younger brother).</li>
        <li>What will Xiaoyu bring? ${zh('我负责去买蛋糕')}: she is in charge of buying the cake.</li>
        <li>Why noodles? ${zh('长寿面', 'chang2shou4mian4')}, ‘long-life noodles’, are eaten on birthdays, and the wish goes with them: ${zh('祝奶奶健康长寿')}, may Grandma have health and a long life.</li>
        <li>How does he get there? Line 2 of the subway, to People’s Park station: ${zh('坐二号线到人民公园站')}.</li>
      </ul>
      <p>Expect the paraphrase: a choice that says ‘her relatives will cook’ matches ${zh('妈妈和婶婶……包饺子')} without one shared word. And watch numbers: ${zh('十几个人')} is ‘a dozen or more’, not ten.</p>
      <p>Words worth knowing from this email: ${zh('过生日', "guo4 sheng1ri5")} (celebrate a birthday), ${zh('一共', 'yi2gong4')} (in all), ${zh('负责', 'fu4ze2')} (be in charge of), ${zh('离……不远', "li2 … bu4 yuan3")} (not far from).</p>`,
    cam: { target: [ST.read, 2.4, 0], az: 12, el: 12, dist: 22 }, lit: 'letter', look: {}, scene: 'read',
    fig: "질문에 답이 되는 세부 사항",
  },
  {
    kicker: '1.4 · instructional guidance', title: "지시 안내", sub: "녹음된 안내문: 무엇을, 어떤 순서로 하는가",
    body: `
      <p class="lede">지시 안내는 듣기 과제 유형이다. CED 예시의 도서관 환영 안내(운영 시간, 카드를 받는 곳, 층마다 있는 것)처럼 녹음된 공지나 지시다.</p>
      <p>주민 공동체 센터의 이 안내를 들어 보자(Atlas를 위해 쓴 글).</p>
      ${say(M.GUIDE.script, "안내 듣기", 'announcement')}
      <p>목적이 먼저 나온다. 공동체의 모든 가족을 위한 중추절 저녁이다(${zh('中秋晚会')}). 그다음 순서대로 단계가 나오며, 그림이 한 번에 하나씩 펼친다(빨강이 지금 말하는 단계).</p>
      <ol>${M.GUIDE.steps.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>지시에 대한 문제는 목적, 독자(${zh('各位居民')}: 모든 주민), 단계(언제, 얼마를 낼지: 한 가족에 ${M.GUIDE.fee}위안), 제공되는 것(${zh('月饼和水果由社区准备')}: 센터가 월병과 과일을 낸다)을 묻는다. 순서를 나타내는 말이 구조를 이끈다. ${zh('先', 'xian1')}(먼저), ${zh('然后', 'ran2hou4')}(그다음), ${zh('以前', 'yi3qian2')}(~ 전에), ${zh('以后', 'yi3hou4')}(~ 후에).</p>
      <p>이 과제 유형에 대한 CED의 조언: 나올 만한 어휘를 미리 훑어 두자. 행사 안내라면 시간, 장소, 비용, 가져올 것이 나올 것이다.</p>`,
    cam: { target: [ST.guide - 1.6, 1, 0.4], az: -8, el: 40, dist: 24 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "단계, 차례대로",
  },
  {
    kicker: '1.5 · audio and chart', title: "음성과 도표", sub: "조사가 곁들여진 라디오 보도",
    body: `
      <p class="lede">음성과 도표는 듣기 과제 유형이다. 도표를 읽고, 같은 주제의 음성 자료를 들은 뒤, 문제는 각각과 둘을 함께 놓고 묻는다.</p>
      <p>도표(${M.SURVEY.place}):</p>
      <table class="data"><tr><th>${zh(M.SURVEY.title)}</th><th></th><th>%</th></tr>${pct}</table>
      <p>이제 기자와 아버지가 나오는 보도다(Atlas를 위해 쓴 글).</p>
      ${say(M.REPORT, "보도 듣기", 'report')}
      <p>음성이 도표를 어떻게 다루는지 보자. ${M.SURVEY.rows[0][2]}%를 말로 바꾸어 ${zh('三分之二以上', "san1 fen1 zhi1 er4 yi3shang4")}(3분의 2 넘게)라고 하고, 낮은 막대(그림의 빨강)인 공동체 활동 ${zh('不到五分之一')}(5분의 1 아래: ${M.SURVEY.rows[M.CHART_KEY][2]}%)를 짚는다. 그다음 아버지가 도표가 줄 수 없는 이유를 말한다. ${zh('平时上班太忙了')}.</p>
      <p>분수는 분모부터 말한다. ${zh('三分之二')}은 "3부분 중 2"다. CED가 어렵다고 짚은 도표 낱말을 익히자. ${zh('百分之', "bai3 fen1 zhi1")}(퍼센트), ${zh('增加', 'zeng1jia1')}(증가), ${zh('减少', 'jian3shao3')}(감소), ${zh('将近', 'jiang1jin4')}(거의), ${zh('以上', 'yi3shang4')}(넘게).</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "보도가 말하는 막대",
  },
  {
    kicker: '1.6 · tones', title: "네 가지 성조", sub: "음높이는 모든 낱말의 일부다",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. In Mandarin that starts with tone: the same syllable with a different pitch is a different word.</p>
      <p>The graph paper plots pitch (1 low, 5 high, the scale linguists use) against time, one syllable to a column. The figure traces each in red as it is said:</p>
      <table class="data">${M.MA.map(m => row(zh(m.zh), pinyin(m.py), m.en, m.tone ? `${m.tone}성: ${m.chao}` : "경성: 짧고 가볍게", one(m.zh))).join('')}</table>
      <ul>
        <li><b>Tone 1</b> stays high and level, as if holding a note.</li>
        <li><b>Tone 2</b> rises, like a surprised ‘what?’.</li>
        <li><b>Tone 3</b> dips low and comes back up when said alone; inside a phrase it usually stays low.</li>
        <li><b>Tone 4</b> falls sharply from the top, like a firm ‘no!’.</li>
        <li>The <b>neutral tone</b> is short and unstressed, as in ${zh('吗')} and the second syllable of ${zh('妈妈', 'ma1ma5')}.</li>
      </ul>
      <p>Pinyin marks the tone over the vowel: ${pinyin("ma1 ma2 ma3 ma4 ma5")}. So ${zh('妈妈骂马吗？', "Ma1ma5 ma4 ma3 ma5")} is a whole question in one syllable: Is Mom scolding the horse? ${one('妈妈骂马吗？', "듣기")}</p>
      <p>On the speaking tasks, a wrong tone rarely stops a listener who has context, but many in a row do. The rubric’s delivery and fluency rows ask that you be understood without effort.</p>`,
    cam: { target: [ST.tones, 2.6, 0], az: 0, el: 6, dist: 30 }, lit: 'said', look: {}, scene: 'tones',
    fig: "시간에 따른 음높이, 한 음절씩",
  },
  {
    kicker: '1.7 · tone changes', title: "성조가 바뀔 때", sub: "연달아 오는 3성, 不와 一",
    body: `
      <p class="lede">Some syllables change tone because of the one after them. Dictionaries write the tone a syllable has alone; speakers say the changed one.</p>
      <p>In the figure the written tone of the first syllable is blue, and it bends into the tone that is said (red):</p>
      <table class="data">${M.SANDHI.map(e => row(zh(e.zh.join('')), `written ${pinyin(e.py.join(' '))}`, `said ${pinyin(e.said)}`, e.rule, one(e.zh.join('')))).join('')}</table>
      <ul>
        <li><b>Third tone + third tone</b>: the first becomes a second tone. ${zh('你好', "ni2 hao3")}, ${zh('很好', "hen2 hao3")}, ${zh('可以', 'ke2yi3')}.</li>
        <li><b>不</b> is ${pinyin('bu4')}, but before a fourth tone ${pinyin('bu2')}: ${zh('不对', "bu2 dui4")}, ${zh('不客气', "bu2 ke4qi5")}.</li>
        <li><b>一</b> is ${pinyin('yi1')} alone and in counting; before a fourth tone it is ${pinyin('yi2')} (${zh('一个', "yi2 ge4")}), before the others ${pinyin('yi4')} (${zh('一起', 'yi4qi3')}, ${zh('一天', "yi4 tian1")}).</li>
      </ul>
      <p>The changes are automatic for fluent speakers, so they are part of sounding natural (rate and intonation build on it). Practise them in the phrases you say most: ${zh('你好')}, ${zh('不是')}, ${zh('一起')}, ${zh('不客气')}.</p>`,
    cam: { target: [ST.sandhi, 2.7, 0], az: 0, el: 6, dist: 21 }, lit: 'spoken', look: {}, scene: 'sandhi',
    fig: "한 가지로 쓰고, 다른 가지로 말한다",
  },
  {
    kicker: '1.8 · family vocabulary', title: "가족 이름 붙이기", sub: "어느 쪽인지, 누가 더 나이가 많은지",
    body: `
      <p class="lede">Use a variety of vocabulary. English has one word for grandmother, uncle or cousin; Chinese says which side of the family and, often, who is older.</p>
      <p>The figure walks a red line from ${zh('我')} (blue) to each relative in turn. Father’s side on the left, mother’s on the right:</p>
      <table class="data">${M.KIN.filter(t => t.key !== 'wo').map(t => row(zh(t.zh), pinyin(t.py), t.en)).join('')}${M.MORE.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <ul>
        <li>The mother’s side often carries ${zh('外', 'wai4')}, ‘outside’: ${zh('外公')}, ${zh('外婆')} (in the north also ${zh('姥爷')}, ${zh('姥姥')}). It is a trace of the old custom that a married woman joined her husband’s family.</li>
        <li>Cousins split the same way: ${zh('堂', 'tang2')} for a father’s brother’s children (who share the family name), ${zh('表', 'biao3')} for all other cousins.</li>
        <li>Order of birth is in the word: ${zh('哥哥')}, ${zh('弟弟')}, ${zh('姐姐')}, ${zh('妹妹')}.</li>
      </ul>
      <p>The precision is a perspective, not just vocabulary: who you are to someone (older, younger, which side) shapes how you address them. Children call adult friends of the family ${zh('叔叔')} and ${zh('阿姨')}, as if they were relatives.</p>`,
    cam: { target: [ST.kin, 1, 0.4], az: 0, el: 42, dist: 38 }, lit: 'walk', look: {}, scene: 'kin',
    fig: "我에서 각 친척까지",
  },
  {
    kicker: '1.9 · measure words', title: "양사", sub: "수는 명사 바로 앞에 서지 않는다",
    body: `
      <p class="lede">Use a variety of grammatical structures. In Chinese a number needs a measure word between it and the noun: number (plain), measure word (red), noun (blue).</p>
      <table class="data">${M.MEASURE.map(m => row(zh(m.n + m.m + m.noun), pinyin(m.py), m.en, m.why)).join('')}</table>
      <p>The measure word sorts the noun by kind. ${zh('个')} is the general one, and safe when you are unsure, but the right specific one shows control (the rubric’s language-control rows read it that way):</p>
      <ul>
        <li>${zh('口')} counts the members of a household: ${zh('我家有五口人', "Wo3 jia1 you3 wu3 kou3 ren2")}. Counting people anywhere else takes ${zh('个')} or the polite ${zh('位')}.</li>
        <li>${zh('两', 'liang3')}, not ${zh('二')}, comes before a measure word: ${zh('两个人')}, never ${zh('二个人')}.</li>
        <li>The measure word also follows ${zh('这')}, ${zh('那')} and ${zh('几')}: ${zh('这本书')} (this book), ${zh('几口人？')} (how many people?).</li>
      </ul>
      <p>The same words turn up on the reading part in things to count: ${zh('一张票', "yi4 zhang1 piao4")} (a ticket), ${zh('一件衣服', "yi2 jian4 yi1fu5")} (a piece of clothing), ${zh('一辆车', "yi2 liang4 che1")} (a car), ${zh('一杯茶', "yi4 bei1 cha2")} (a cup of tea).</p>`,
    cam: { target: [ST.measure, 0.6, 0.4], az: 0, el: 42, dist: 22 }, lit: 'measure', look: {}, scene: 'measure',
    fig: "수, 양사, 명사",
  },
  {
    kicker: '1.10 · word order', title: "시간과 장소가 먼저", sub: "모든 것이 동사 앞에, 화제는 그 모두 앞에",
    body: `
      <p class="lede">English puts when and where after the verb; Chinese puts them before it. In the figure the tiles start in English order, then the time (red), place and company move in front of the verb (blue).</p>
      <p>${zh('我每天晚上在家跟奶奶吃饭。')} I eat dinner with Grandma at home every evening.</p>
      <p>The order is: subject, time, place, with whom (or how), verb, object. Two rules carry most sentences:</p>
      <ul>
        <li><b>Time before place</b>, both before the verb: ${zh('我们星期六在奶奶家过生日。')} We are celebrating at Grandma’s on Saturday.</li>
        <li><b>The topic first</b>: Chinese often names what it is talking about, then comments on it. ${zh(M.ORDER.topic.join('，') + '。')} Dumplings: I love eating them most. ${zh('这本书我看过。')} This book, I have read.</li>
      </ul>
      <p>Opinions follow the same pattern (expressing preferences and opinions): ${zh('我觉得', "wo3 jue2de5")} (I feel), ${zh('我认为', "wo3 ren4wei2")} (I think, more formal), ${zh('对我来说', "dui4 wo3 lai2shuo1")} (for me), ${zh('我最喜欢', "wo3 zui4 xi3huan5")} (I like … most). ${one('对我来说，过年最重要的是跟家人在一起。', "듣기: 의견")}</p>`,
    cam: { target: [ST.order, 0.6, 0.6], az: 0, el: 46, dist: 38 }, lit: 'sentence', look: {}, scene: 'order',
    fig: "동사는 맨 끝에",
  },
  {
    kicker: '1.11 · circumlocution', title: "낱말이 없을 때", sub: "중국어로 설명하라",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so describing is how you keep talking.</p>
      <p>In the figure a speaker telling a New Year story doesn’t know the word ${zh(M.GAP.missing, 'hong2bao1')}. A gap opens (red), and a description fills it (blue): ${zh(`${M.GAP.before.join('，')}${M.GAP.fill.join('')}。`)} (At New Year, Grandma gave me ${M.GAP.en}.)</p>
      <p>The pattern that works for almost anything is a description before ${zh('的')}, then a general noun:</p>
      <table class="data">${M.FRAMES.map(([z, en]) => row(zh(z), en)).join('')}</table>
      <p>${zh('一种用来包饺子的薄皮', "yi4 zhong3 yong4lai2 bao1 jiao3zi5 de5 bao2 pi2")}: a kind of thin wrapper used for wrapping dumplings. ${zh('跟蛋糕差不多，可是是中秋节吃的')}: about the same as a cake, but eaten at Mid-Autumn (a mooncake).</p>
      <p>The rubric rewards this: the strongest responses keep going in Chinese when they hit a gap, and the weakest switch to English. A clumsy Chinese description keeps you in the language; an English word drops you out of it.</p>`,
    cam: { target: [ST.circ, 0.6, 0.4], az: 0, el: 42, dist: 30 }, lit: 'circ', look: {}, scene: 'circ',
    fig: "낱말이 있던 자리의 설명",
  },
  {
    kicker: '1.12 · the Project Q&A', title: "프로젝트 질의응답", sub: "질문 넷, 각각 두 번 듣고, 각각 40초",
    body: `
      <p class="lede">The exam’s spoken interpersonal task: after your Project Presentation, a recorded interlocutor asks four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>A practice set, after a presentation on New Year reunions:</p>
      ${say(M.QA.intro, "듣기: 도입", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `질문 ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer in your first sentence, reusing the question’s words: ${zh('我选择这个话题，是因为……')} (I chose this topic because…).</li>
        <li>Plan the comparison. Question 3 asks for one: ${zh('在我们社区……，可是在中国……')} (In our community…, but in China…).</li>
        <li>Fill the 40 seconds: four or five sentences, with a reason and an example.</li>
        <li>Correct yourself out loud when you hear a slip: ${zh('不对，我是说……', "bu2 dui4, wo3 shi4 shuo1")} (no, I mean…). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "간격을 가로지르는 질문",
  },
  {
    kicker: "시험 · 객관식", title: "객관식은 어떻게 짜였나", sub: "다섯 문제씩 열한 묶음, 영어로 출제",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two Chinese sources and five questions about them. The questions and answer choices are in English; the sources come in both simplified and traditional characters.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb the same ladder the units do: a detail, the main idea or purpose, the audience, the speaker’s attitude, a word in context, and often an inference: ‘What is most likely true about…?’.</p>
      <p>Listening gets only a minute a question, so:</p>
      <ul>
        <li>Read the line that introduces each source: who is talking, where, and why.</li>
        <li>Preview the questions before the audio plays, so you listen for something.</li>
        <li>Answers follow the order of the source; the last question is usually about the whole, or how someone feels at the end.</li>
      </ul>`,
    cam: { target: [ST.sets, 1.6, 0.6], az: -10, el: 24, dist: 26 }, lit: 'five', look: {}, scene: 'sets',
    fig: "자료 하나, 문제 다섯",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "동아시아와 동남아시아. 표준 중국어는 중국, 타이완, 싱가포르에서 공용어이고, 동남아시아와 그 너머의 큰 화교 공동체의 언어다.", facts: () => [["공용어인 곳", M.PLACES.filter(p => p.official).map(p => p.name).join(', ')]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.name}(${p.zh}). 이곳에서 표준 중국어는 ${p.says}, ${p.en}${p.official ? '' : "; 이곳에서는 공용어가 아니다"}라고 불린다.`, facts: () => [['characters', p.script], ['status', p.official ? 'official' : "공동체 언어"]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}(${p.zh}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  letter: { text: "Atlas를 위해 쓴 이메일: 초대. 목적은 1문장이 아니라 2문장이며, 나머지는 데이비드에게 필요한 세부 사항이다.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "목적과 그 세부 사항" : p.main > 0.5 && p.back < 0.5 ? "목적" : "아직 없음"]]; } },
  notice: { text: "공동체 센터의 녹음된 안내(Atlas를 위해 쓴 글): 지시 안내. 목적을 밝힌 뒤 단계를 차례로 말한다.", facts: () => [['fee', `한 가족에 ${M.GUIDE.fee}위안`]] },
  steps: { text: "안내가 말하는 대로 펼쳐지는 안내의 단계.", facts: s => { const g = M.guideU(M.U(s, 'guide')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['step', k < 0 ? "아직 없음" : `${k + 1}: ${M.GUIDE.steps[k][1]}`]]; } },
  chart: { text: `가족 ${M.SURVEY.n}곳의 조사(가상): 주말에 가족과 하는 일. 복수 응답이 허용되어 막대의 합이 100%를 넘는다.`, facts: () => M.SURVEY.rows.map(([z, en, v]) => [en, `${v}%`]) },
  key: { text: "보도가 짚는 항목: 다섯 가족 중 한 가족도 안 되게 참여하는 공동체 활동.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "음성 자료: 기자와 아버지, Atlas를 위해 쓴 글, 표준 중국어 음성.", facts: () => [['lines', `${M.REPORT.length}`]] },
  tones: { text: "음절 ma의 네 성조와 경성, 시간에 대한 음높이(1은 낮음, 5는 높음)로.", facts: () => M.MA.map(m => [`${m.zh} ${pinyin(m.py)}`, m.tone ? `${m.tone}성 · ${m.chao}` : 'neutral']) },
  said: { text: "발음되는 음절, 목소리가 움직이는 대로 따라간 음높이.", facts: s => { const m = M.MA[M.turn(s, 'tones', M.MA.length).k]; return [['now', `${m.zh} ${pinyin(m.py)}: ${m.en}`]]; } },
  sandhi: { text: "두 음절. 첫 음절의 표기 성조(파랑)는 발음되는 성조가 아니다.", facts: s => { const e = M.SANDHI[M.sandhiU(M.U(s, 'sandhi')).k]; return [['written', pinyin(e.py.join(' '))], ['said', pinyin(e.said)]]; } },
  spoken: { text: "실제로 발음되는 성조.", facts: s => { const e = M.SANDHI[M.sandhiU(M.U(s, 'sandhi')).k]; return [['rule', e.rule]]; } },
  family: { text: "3대 가족: 뒤에 조부모, 그다음 양쪽에 삼촌이 있는 부모, 그다음 자녀. 왼쪽이 아버지 쪽이다.", facts: () => [['people', `${M.KIN.length}`]] },
  walk: { text: "我에서 한 친척까지의 관계, 화자가 부르는 이름으로.", facts: s => { const t = M.KIN.find(x => x.key === M.WALK[M.turn(s, 'kin', M.WALK.length).k]); return [[t.zh, `${pinyin(t.py)}: ${t.en}`]]; } },
  measure: { text: "수, 양사, 명사. 양사(빨강)가 명사(파랑)를 종류별로 가른다.", facts: s => { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return [['now', `${m.n}${m.m}${m.noun}: ${m.en}`], ['why', m.why]]; } },
  sentence: { text: "중국어 순서의 문장: 주어, 시간, 장소, 누구와, 그다음 동사.", facts: () => [["English", "나는 매일 저녁 집에서 할머니와 저녁을 먹는다."], ["한족", M.ORDER.chinese.map(i => M.ORDER.words[i][0]).join('')]] },
  circ: { text: "돌려 말하기: 낱말이 있을 자리에 설명을 둔 채 문장이 이어진다.", facts: () => [['description', M.GAP.fill.join('')]] },
  missing: { text: `화자에게 없는 낱말: ${M.GAP.missing}, ${M.GAP.en}. 영어로 바꾸면 요점을 잃고, 설명하면 요점을 지킨다.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  people: { text: "대화 상대(녹음)와 나. 각 질문은 두 번 들리고, 40초 동안 답한다.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "미리 본 적 없는 네 질문. 적어도 하나는 문화 비교를 요구한다.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "한 묶음의 자료: 읽기 영역에서는 글(기사, 이메일, 광고, 이야기, 도표), 듣기 영역에서는 녹음.", facts: () => [["시험의 묶음", `${M.EXAM.sets}`]] },
  five: { text: "묶음마다 영어로 된 다섯 문제, 자료의 순서대로.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
