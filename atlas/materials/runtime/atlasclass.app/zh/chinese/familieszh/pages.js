// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the email, the scripts) is written for Atlas, set inside
// lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves it alone, and
// voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's wording (effective
// Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/zh/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "听") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const pct = M.SURVEY.rows.map(([z, en, v]) => row(zh(z), en, `${v}%`)).join('');
const letter = [`发件人：${M.LETTER.from}`, `收件人：${M.LETTER.to}`, `邮件主题：${M.LETTER.subject}`];

export const PAGES = [
  {
    kicker: "第1章", title: "家庭与社区", sub: "汉语在哪里说，以及这门课怎样运作",
    body: `
      <p class="lede">AP汉语是一门普通话课程：理解你读到和听到的普通话，并让别人理解你，谈论真实地方的真实生活。</p>
      <p>普通话有三个名称，图中点亮了每个名称使用的地方。在中国大陆叫${zh('普通话', 'Pu3tong1hua4')}，“共同的话”；在台湾叫${zh('国语', 'Guo2yu3')}，“国家的语言”；在新加坡，它是四种官方语言之一，叫${zh('华语', 'Hua2yu3')}。在马来西亚（蓝色），它是庞大华人社区及其学校使用的语言，但不是官方语言。</p>
      <p><b>两套文字。</b>中国大陆从${M.SCRIPTS.simplified}年起简化了许多汉字，新加坡和马来西亚使用简体字；台湾、香港和澳门书写繁体字。考试把每篇材料都用两种字形给出，你可以用任何一种来写。本书里每篇汉语文本都用简体字书写，旁边附有繁体字形式（在阅读材料下方打开），并在有帮助的地方标注拼音，即${M.SCRIPTS.pinyin}年采用的罗马字母拼写：${zh('汉字', 'han4zi4')}（汉字）。</p>
      <p>美国大学理事会（College Board）把这门课建立在三种<b>交际模式</b>上：</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>六个单元是主题，而不是语法章节：${M.UNITS.join(', ')}。CED说这门课“力求不为了语法的准确而牺牲交流”，所以语法只在任务需要的地方出现。</p>
      <p>第1单元问：${zh('在讲中文的社会里，家庭是由什么构成的？')}（在讲汉语的社会里，什么构成一个家庭？），以及家庭和社区怎样经历当今的世界。</p>`,
    cam: { target: [ST.map + 2, 0, 2], az: 0, el: 64, dist: 92 }, lit: 'p0', look: {}, scene: 'map',
    fig: "普通话在哪里使用",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "产品、习俗、观念", sub: "人们做出什么，做什么，以及为什么",
    body: `
      <p class="lede">考试里的每个文化问题，都归结为CED给出确切定义的三个词。</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>（${zh(p.zh)}）：${p.def}。</li>`).join('')}</ul>
      <p>图中构建了一个例子，除夕的晚饭，${zh('年夜饭', 'nian2ye4fan4')}。<b>产品</b>是桌上的菜肴（蓝色）：饺子、${zh('饺子', 'jiao3zi5')}，以及一整条鱼${zh('鱼', 'yu2')}，因为${zh('鱼', 'yu2')}听起来像${zh('余', 'yu2')}（有余），新年的祝愿是${zh('年年有余', "nian2nian2 you3 yu2")}：愿年年有剩余。<b>习俗</b>是为此回家：人们跨越整个国家，只为围坐在同一张圆桌旁，而春节前那几周的出行有自己的名称，${zh('春运', 'chun1yun4')}。这两者的底下是<b>观念</b>（红色）：${zh('团圆', 'tuan2yuan2')}，相信一家人在年关时应该团聚、完整。连圆桌也在说这个意思：${zh('圆', 'yuan2')}的意思是圆，也是圆满。</p>
      <p>观念被画成另外两者所立足的地面，因为评分指南就是这样用它的。在项目陈述中，文化理解要拿高分，需要的例子要展示“文化观念与文化产品/习俗之间的关系”。只说出饺子的名字得不了多少分；解释家人为什么要奔波好几天，因为${zh('团圆')}很重要，才能拿到这一分。</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 34, dist: 36 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "立足于一种观念的习俗",
  },
  {
    kicker: '1.2 · the main idea', title: "读出主旨", sub: "一封电子邮件：它是为了什么？",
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
    fig: "这封邮件所为的那一句",
  },
  {
    kicker: '1.3 · supporting details', title: "支撑细节", sub: "找到题目要的那个事实",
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
    fig: "回答问题的细节",
  },
  {
    kicker: '1.4 · instructional guidance', title: "指示说明", sub: "一则录音通知：做什么，按什么顺序",
    body: `
      <p class="lede">指示说明是一种听力题型：一段录音的公告或一组指示，就像CED样题里的图书馆欢迎词（开放时间、在哪里办卡、每层楼有什么）。</p>
      <p>听这则来自居民社区中心的通知（为 Atlas 而写）：</p>
      ${say(M.GUIDE.script, "听通知", 'announcement')}
      <p>目的放在最前面：为社区里的每个家庭准备的中秋之夜（${zh('中秋晚会')}）。然后是按顺序的步骤，图中每次摆出一个（红色是正在给出的步骤）：</p>
      <ol>${M.GUIDE.steps.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>关于指示的题目会问目的、受众（${zh('各位居民')}：所有居民）、某个步骤（什么时候付款、付多少：每家${M.GUIDE.fee}元）以及提供什么（${zh('月饼和水果由社区准备')}：中心提供月饼和水果）。表示顺序的词承载着结构：${zh('先', 'xian1')}（首先）、${zh('然后', 'ran2hou4')}（然后）、${zh('以前', 'yi3qian2')}（之前）、${zh('以后', 'yi3hou4')}（之后）。</p>
      <p>CED对这种题型的建议：预先想好你预期会出现的词汇。一则关于活动的通知会给出时间、地点、费用和要带的东西。</p>`,
    cam: { target: [ST.guide - 1.6, 1, 0.4], az: -8, el: 40, dist: 24 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "步骤，按顺序",
  },
  {
    kicker: '1.5 · audio and chart', title: "音频与图表", sub: "一则广播报道，旁边有一项调查",
    body: `
      <p class="lede">音频与图表是一种听力题型：你先读一幅图表，再听一段同一话题的音频，题目会分别问两者，也会问两者合起来的内容。</p>
      <p>图表（${M.SURVEY.place}）：</p>
      <table class="data"><tr><th>${zh(M.SURVEY.title)}</th><th></th><th>%</th></tr>${pct}</table>
      <p>现在听报道，有一位记者和一位父亲（为 Atlas 而写）：</p>
      ${say(M.REPORT, "听报道", 'report')}
      <p>注意音频是怎样处理图表的。它把${M.SURVEY.rows[0][2]}%变成了文字，${zh('三分之二以上', "san1 fen1 zhi1 er4 yi3shang4")}（超过三分之二），并挑出了最低的那根柱子（图中红色）：社区活动，${zh('不到五分之一')}（不到五分之一：${M.SURVEY.rows[M.CHART_KEY][2]}%）。然后父亲给出了图表给不出的原因：${zh('平时上班太忙了')}。</p>
      <p>分数是先说分母的：${zh('三分之二')}是“三份中的两份”。学一学CED特别指出很难的图表词：${zh('百分之', "bai3 fen1 zhi1")}（百分之）、${zh('增加', 'zeng1jia1')}（增加）、${zh('减少', 'jian3shao3')}（减少）、${zh('将近', 'jiang1jin4')}（将近）、${zh('以上', 'yi3shang4')}（超过）。</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "报道谈到的那根柱子",
  },
  {
    kicker: '1.6 · tones', title: "四个声调", sub: "音高是每个词的一部分",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. In Mandarin that starts with tone: the same syllable with a different pitch is a different word.</p>
      <p>The graph paper plots pitch (1 low, 5 high, the scale linguists use) against time, one syllable to a column. The figure traces each in red as it is said:</p>
      <table class="data">${M.MA.map(m => row(zh(m.zh), pinyin(m.py), m.en, m.tone ? `声调${m.tone}：${m.chao}` : "轻声：又短又轻", one(m.zh))).join('')}</table>
      <ul>
        <li><b>Tone 1</b> stays high and level, as if holding a note.</li>
        <li><b>Tone 2</b> rises, like a surprised ‘what?’.</li>
        <li><b>Tone 3</b> dips low and comes back up when said alone; inside a phrase it usually stays low.</li>
        <li><b>Tone 4</b> falls sharply from the top, like a firm ‘no!’.</li>
        <li>The <b>neutral tone</b> is short and unstressed, as in ${zh('吗')} and the second syllable of ${zh('妈妈', 'ma1ma5')}.</li>
      </ul>
      <p>Pinyin marks the tone over the vowel: ${pinyin("ma1 ma2 ma3 ma4 ma5")}. So ${zh('妈妈骂马吗？', "Ma1ma5 ma4 ma3 ma5")} is a whole question in one syllable: Is Mom scolding the horse? ${one('妈妈骂马吗？', "听")}</p>
      <p>On the speaking tasks, a wrong tone rarely stops a listener who has context, but many in a row do. The rubric’s delivery and fluency rows ask that you be understood without effort.</p>`,
    cam: { target: [ST.tones, 2.6, 0], az: 0, el: 6, dist: 30 }, lit: 'said', look: {}, scene: 'tones',
    fig: "音高随时间变化，一个音节一个音节地看",
  },
  {
    kicker: '1.7 · tone changes', title: "声调什么时候会变", sub: "连续的第三声，以及“不”和“一”",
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
    fig: "这样写，那样念",
  },
  {
    kicker: '1.8 · family vocabulary', title: "家人怎么称呼", sub: "哪一边，谁年长",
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
    fig: "从“我”到每位亲戚",
  },
  {
    kicker: '1.9 · measure words', title: "量词", sub: "数词后面从不直接跟名词",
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
    fig: "数词、量词、名词",
  },
  {
    kicker: '1.10 · word order', title: "时间和地点放在前面", sub: "一切都在动词之前，话题在最前面",
    body: `
      <p class="lede">English puts when and where after the verb; Chinese puts them before it. In the figure the tiles start in English order, then the time (red), place and company move in front of the verb (blue).</p>
      <p>${zh('我每天晚上在家跟奶奶吃饭。')} I eat dinner with Grandma at home every evening.</p>
      <p>The order is: subject, time, place, with whom (or how), verb, object. Two rules carry most sentences:</p>
      <ul>
        <li><b>Time before place</b>, both before the verb: ${zh('我们星期六在奶奶家过生日。')} We are celebrating at Grandma’s on Saturday.</li>
        <li><b>The topic first</b>: Chinese often names what it is talking about, then comments on it. ${zh(M.ORDER.topic.join('，') + '。')} Dumplings: I love eating them most. ${zh('这本书我看过。')} This book, I have read.</li>
      </ul>
      <p>Opinions follow the same pattern (expressing preferences and opinions): ${zh('我觉得', "wo3 jue2de5")} (I feel), ${zh('我认为', "wo3 ren4wei2")} (I think, more formal), ${zh('对我来说', "dui4 wo3 lai2shuo1")} (for me), ${zh('我最喜欢', "wo3 zui4 xi3huan5")} (I like … most). ${one('对我来说，过年最重要的是跟家人在一起。', "听：一个看法")}</p>`,
    cam: { target: [ST.order, 0.6, 0.6], az: 0, el: 46, dist: 38 }, lit: 'sentence', look: {}, scene: 'order',
    fig: "动词放在最后",
  },
  {
    kicker: '1.11 · circumlocution', title: "想不起那个词的时候", sub: "用汉语把它描述出来",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so describing is how you keep talking.</p>
      <p>In the figure a speaker telling a New Year story doesn’t know the word ${zh(M.GAP.missing, 'hong2bao1')}. A gap opens (red), and a description fills it (blue): ${zh(`${M.GAP.before.join('，')}${M.GAP.fill.join('')}。`)} (At New Year, Grandma gave me ${M.GAP.en}.)</p>
      <p>The pattern that works for almost anything is a description before ${zh('的')}, then a general noun:</p>
      <table class="data">${M.FRAMES.map(([z, en]) => row(zh(z), en)).join('')}</table>
      <p>${zh('一种用来包饺子的薄皮', "yi4 zhong3 yong4lai2 bao1 jiao3zi5 de5 bao2 pi2")}: a kind of thin wrapper used for wrapping dumplings. ${zh('跟蛋糕差不多，可是是中秋节吃的')}: about the same as a cake, but eaten at Mid-Autumn (a mooncake).</p>
      <p>The rubric rewards this: the strongest responses keep going in Chinese when they hit a gap, and the weakest switch to English. A clumsy Chinese description keeps you in the language; an English word drops you out of it.</p>`,
    cam: { target: [ST.circ, 0.6, 0.4], az: 0, el: 42, dist: 30 }, lit: 'circ', look: {}, scene: 'circ',
    fig: "在那个词的位置上放一段描述",
  },
  {
    kicker: '1.12 · the Project Q&A', title: "项目问答", sub: "四个问题，每个听两遍，每题40秒",
    body: `
      <p class="lede">The exam’s spoken interpersonal task: after your Project Presentation, a recorded interlocutor asks four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>A practice set, after a presentation on New Year reunions:</p>
      ${say(M.QA.intro, "听：开场介绍", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `问题 ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer in your first sentence, reusing the question’s words: ${zh('我选择这个话题，是因为……')} (I chose this topic because…).</li>
        <li>Plan the comparison. Question 3 asks for one: ${zh('在我们社区……，可是在中国……')} (In our community…, but in China…).</li>
        <li>Fill the 40 seconds: four or five sentences, with a reason and an example.</li>
        <li>Correct yourself out loud when you hear a slip: ${zh('不对，我是说……', "bu2 dui4, wo3 shi4 shuo1")} (no, I mean…). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "问题越过空缺",
  },
  {
    kicker: "考试 · 选择题", title: "选择题怎么考", sub: "十一组，每组五题，用英语提问",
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
    fig: "一段材料，五个问题",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "东亚和东南亚。普通话是中国、台湾和新加坡的官方语言，也是东南亚及更远地方庞大华人社区的语言。", facts: () => [["官方语言的地方：", M.PLACES.filter(p => p.official).map(p => p.name).join(', ')]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.name}（${p.zh}）。普通话在这里叫${p.says}，${p.en}${p.official ? '' : "；它在这里不是官方语言"}。`, facts: () => [['characters', p.script], ['status', p.official ? 'official' : "社区语言"]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.zh}）：${p.def}。`, facts: () => [['here', p.eg]] }])),
  letter: { text: "为 Atlas 而写的一封电子邮件：一份邀请。目的在第2句，不在第1句；其余是大卫需要知道的细节。", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "目的及其细节" : p.main > 0.5 && p.back < 0.5 ? "目的" : "还没有"]]; } },
  notice: { text: "社区中心的一则录音通知（为 Atlas 而写）：指示说明。它先给出目的，再按顺序给出步骤。", facts: () => [['fee', `每家${M.GUIDE.fee}元`]] },
  steps: { text: "通知给出的步骤，随着它说到而逐一摆出。", facts: s => { const g = M.guideU(M.U(s, 'guide')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['step', k < 0 ? "暂无" : `${k + 1}: ${M.GUIDE.steps[k][1]}`]]; } },
  chart: { text: `对${M.SURVEY.n}个家庭的一项调查（假设数据）：周末他们和家人一起做什么。可以多选，所以各柱加起来超过100%。`, facts: () => M.SURVEY.rows.map(([z, en, v]) => [en, `${v}%`]) },
  key: { text: "报道特别挑出的一行：社区活动，参加的家庭不到五分之一。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "音频材料：一位记者和一位父亲，为 Atlas 而写，用普通话朗读。", facts: () => [['lines', `${M.REPORT.length}`]] },
  tones: { text: "音节ma的四个声调和轻声，以音高（1为低，5为高）随时间变化表示。", facts: () => M.MA.map(m => [`${m.zh} ${pinyin(m.py)}`, m.tone ? `声调${m.tone} · ${m.chao}` : 'neutral']) },
  said: { text: "正在念的音节，它的音高随着声音的移动被描出来。", facts: s => { const m = M.MA[M.turn(s, 'tones', M.MA.length).k]; return [['now', `${m.zh} ${pinyin(m.py)}: ${m.en}`]]; } },
  sandhi: { text: "两个音节。第一个音节标出的声调（蓝色）不是实际念出的声调。", facts: s => { const e = M.SANDHI[M.sandhiU(M.U(s, 'sandhi')).k]; return [['written', pinyin(e.py.join(' '))], ['said', pinyin(e.said)]]; } },
  spoken: { text: "实际念出的声调。", facts: s => { const e = M.SANDHI[M.sandhiU(M.U(s, 'sandhi')).k]; return [['rule', e.rule]]; } },
  family: { text: "三代同堂的一家人：祖父母在后排，然后是父母，两边各有一位叔伯，然后是孩子们。左边是父亲这一边。", facts: () => [['people', `${M.KIN.length}`]] },
  walk: { text: "从“我”到某位亲戚的关系，按说话人的叫法称呼。", facts: s => { const t = M.KIN.find(x => x.key === M.WALK[M.turn(s, 'kin', M.WALK.length).k]); return [[t.zh, `${pinyin(t.py)}: ${t.en}`]]; } },
  measure: { text: "数词、量词、名词。量词（红色）按种类给名词（蓝色）分类。", facts: s => { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return [['now', `${m.n}${m.m}${m.noun}: ${m.en}`], ['why', m.why]]; } },
  sentence: { text: "按汉语语序排列的句子：主语、时间、地点、和谁，然后是动词。", facts: () => [["English", "我每天晚上在家和奶奶一起吃晚饭。"], ["汉人", M.ORDER.chinese.map(i => M.ORDER.words[i][0]).join('')]] },
  circ: { text: "迂回表达：句子继续说下去，在那个词的位置上放一段描述。", facts: () => [['description', M.GAP.fill.join('')]] },
  missing: { text: `说话人想不起来的词：${M.GAP.missing}，${M.GAP.en}。换成英语就丢了要点；描述它就保住了要点。`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  people: { text: "对话者（录音）和你。每个问题听两遍；你有40秒回答。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "这四个问题，事先从没见过。至少有一个会请你做文化比较。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "一组的材料：在阅读部分是一篇文本（文章、电子邮件、广告、故事、图表），在听力部分是一段录音。", facts: () => [["考试中的组数", `${M.EXAM.sets}`]] },
  five: { text: "每组五个问题，用英语，按材料的顺序。", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
