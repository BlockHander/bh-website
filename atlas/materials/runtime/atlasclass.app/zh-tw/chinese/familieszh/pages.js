// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the email, the scripts) is written for Atlas, set inside
// lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves it alone, and
// voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's wording (effective
// Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/zh-tw/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "聽") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const pct = M.SURVEY.rows.map(([z, en, v]) => row(zh(z), en, `${v}%`)).join('');
const letter = [`发件人：${M.LETTER.from}`, `收件人：${M.LETTER.to}`, `邮件主题：${M.LETTER.subject}`];

export const PAGES = [
  {
    kicker: "第 1 章", title: "家庭與社區", sub: "華語在哪裡使用，以及這門課如何進行",
    body: `
      <p class="lede">AP 中文是一門華語課：能讀懂、聽懂，也能讓人聽懂你，談的是真實地方的真實生活。</p>
      <p>華語有三個名稱，圖會亮起各自使用的地方。在中國大陸叫做 ${zh('普通话', 'Pu3tong1hua4')}，「共同的話」；在臺灣叫做 ${zh('国语', 'Guo2yu3')}，「國家的語言」；在新加坡，它是四種官方語言之一，叫做 ${zh('华语', 'Hua2yu3')}。在馬來西亞（藍色），它是一個龐大華人社群及其學校所使用的語言，但不是官方語言。</p>
      <p><b>兩種字體。</b>中國大陸從 ${M.SCRIPTS.simplified} 年起簡化了許多字，新加坡與馬來西亞使用簡體字形；臺灣、香港與澳門書寫繁體字。考試每篇文本都兩種字體並列，你可以用任何一種書寫。本書中每個中文文本都以簡體字書寫，旁邊附繁體字形（在閱讀文本下打開），並在有幫助的地方附上拼音，這是 ${M.SCRIPTS.pinyin} 年採用的羅馬拼音系統：${zh('汉字', 'han4zi4')}（字）。</p>
      <p>大學理事會（College Board）把這門課建立在三種<b>溝通模式</b>上：</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>六個單元是主題，不是語法章節：${M.UNITS.join(', ')}。CED 說這門課「努力不為了語法的正確性而過度犧牲溝通」，所以語法只在任務需要它的地方才出現。</p>
      <p>第 1 單元問：${zh('在讲中文的社会里，家庭是由什么构成的？')}（在說華語的社會中，家庭是由什麼構成的？），以及家庭與社群如何經歷當今的世界。</p>`,
    cam: { target: [ST.map + 2, 0, 2], az: 0, el: 64, dist: 92 }, lit: 'p0', look: {}, scene: 'map',
    fig: "華語使用的地方",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "產品、習俗、觀念", sub: "人們製造什麼、做什麼，以及為什麼",
    body: `
      <p class="lede">考試中每個文化問題，都歸結為 CED 精確定義的三個詞。</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}s</b> (${zh(p.zh)}): ${p.def}.</li>`).join('')}</ul>
      <p>圖建構了一個例子，春節前夕的年夜飯，${zh('年夜饭', 'nian2ye4fan4')}。<b>產品</b>是它的菜餚（藍色）：餃子，${zh('饺子', 'jiao3zi5')}，還有一整條魚，${zh('鱼', 'yu2')}，因為 ${zh('鱼', 'yu2')} 聽起來像 ${zh('余', 'yu2')}（盈餘），新年的心願是 ${zh('年年有余', "nian2nian2 you3 yu2")}：願年年都有剩餘。<b>習俗</b>是為此回家：人們跨越整個國家，只為了圍坐在一張圓桌旁，節前好幾週的旅程還有專屬名稱，${zh('春运', 'chun1yun4')}。兩者之下是<b>觀念</b>（紅色）：${zh('团圆', 'tuan2yuan2')}，相信一家人在年關交替之時，應該團聚、完整。連圓桌都在說這件事：${zh('圆', 'yuan2')} 的意思是圓，也是完整。</p>
      <p>觀念被畫成另外兩者所站立的地面，因為評分指引就是這樣使用它的。在專題簡報中，文化理解要拿高分，需要的例子要能顯示「文化觀念與文化產品／習俗之間的關係」。只說出餃子的名字得分不多；說明家人為何要走上好幾天的路，是因為 ${zh('团圆')} 很重要，才能得到這一分。</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 34, dist: 36 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "站在觀念之上的習俗",
  },
  {
    kicker: '1.2 · the main idea', title: "讀出主旨", sub: "一封電子郵件：它是為了什麼？",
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
    fig: "這封電子郵件所要表達的那一句",
  },
  {
    kicker: '1.3 · supporting details', title: "支持的細節", sub: "找出題目問的那個事實",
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
    fig: "回答問題的細節",
  },
  {
    kicker: '1.4 · instructional guidance', title: "指示說明", sub: "一則錄音通知：要做什麼，依什麼順序",
    body: `
      <p class="lede">指示說明是一種聽力題型：一則錄音的公告或一組指示，像 CED 範例中的圖書館歡迎詞（開放時間、在哪裡辦證、每一層有什麼）。</p>
      <p>聽這則住戶社區中心的通知（為 Atlas 撰寫）：</p>
      ${say(M.GUIDE.script, "聽這則通知", 'announcement')}
      <p>目的最先出現：為社區每個家庭舉辦的中秋夜晚（${zh('中秋晚会')}）。然後是步驟，依順序，圖一次排出一個（紅色是正在說明的步驟）：</p>
      <ol>${M.GUIDE.steps.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>指示說明的題目會問目的、對象（${zh('各位居民')}：所有住戶）、一個步驟（何時付款、多少錢：每家 ${M.GUIDE.fee} 元）以及提供什麼（${zh('月饼和水果由社区准备')}：中心提供月餅和水果）。順序詞帶出結構：${zh('先', 'xian1')}（首先）、${zh('然后', 'ran2hou4')}（然後）、${zh('以前', 'yi3qian2')}（之前）、${zh('以后', 'yi3hou4')}（之後）。</p>
      <p>CED 對這種題型的建議：預先想好你預期會聽到的詞彙。一則關於活動的通知，會給出時間、地點、費用，以及要帶的東西。</p>`,
    cam: { target: [ST.guide - 1.6, 1, 0.4], az: -8, el: 40, dist: 24 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "依序的步驟",
  },
  {
    kicker: '1.5 · audio and chart', title: "音訊與圖表", sub: "一則廣播報導，旁邊附一份調查",
    body: `
      <p class="lede">音訊與圖表是一種聽力題型：你先讀一張圖表，再聽一則同主題的音訊，題目會分別問兩者，也問兩者合起來。</p>
      <p>圖表（${M.SURVEY.place}）：</p>
      <table class="data"><tr><th>${zh(M.SURVEY.title)}</th><th></th><th>%</th></tr>${pct}</table>
      <p>現在是報導，有一位記者和一位父親（為 Atlas 撰寫）：</p>
      ${say(M.REPORT, "聽這則報導", 'report')}
      <p>注意音訊如何處理圖表。它把 ${M.SURVEY.rows[0][2]}% 變成文字，${zh('三分之二以上', "san1 fen1 zhi1 er4 yi3shang4")}（超過三分之二），並挑出最低的長條（圖中紅色）：社區活動，${zh('不到五分之一')}（不到五分之一：${M.SURVEY.rows[M.CHART_KEY][2]}%）。然後父親給出圖表給不出的原因：${zh('平时上班太忙了')}。</p>
      <p>分數是先說分母：${zh('三分之二')} 是「三份中的兩份」。學會 CED 特別指出的難詞圖表詞彙：${zh('百分之', "bai3 fen1 zhi1")}（百分比）、${zh('增加', 'zeng1jia1')}（增加）、${zh('减少', 'jian3shao3')}（減少）、${zh('将近', 'jiang1jin4')}（將近）、${zh('以上', 'yi3shang4')}（超過）。</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "報導談到的那根長條",
  },
  {
    kicker: '1.6 · tones', title: "四個聲調", sub: "音高是每個字的一部分",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. In Mandarin that starts with tone: the same syllable with a different pitch is a different word.</p>
      <p>The graph paper plots pitch (1 low, 5 high, the scale linguists use) against time, one syllable to a column. The figure traces each in red as it is said:</p>
      <table class="data">${M.MA.map(m => row(zh(m.zh), pinyin(m.py), m.en, m.tone ? `聲調 ${m.tone}：${m.chao}` : "輕聲：短而輕", one(m.zh))).join('')}</table>
      <ul>
        <li><b>Tone 1</b> stays high and level, as if holding a note.</li>
        <li><b>Tone 2</b> rises, like a surprised ‘what?’.</li>
        <li><b>Tone 3</b> dips low and comes back up when said alone; inside a phrase it usually stays low.</li>
        <li><b>Tone 4</b> falls sharply from the top, like a firm ‘no!’.</li>
        <li>The <b>neutral tone</b> is short and unstressed, as in ${zh('吗')} and the second syllable of ${zh('妈妈', 'ma1ma5')}.</li>
      </ul>
      <p>Pinyin marks the tone over the vowel: ${pinyin("ma1 ma2 ma3 ma4 ma5")}. So ${zh('妈妈骂马吗？', "Ma1ma5 ma4 ma3 ma5")} is a whole question in one syllable: Is Mom scolding the horse? ${one('妈妈骂马吗？', "聽")}</p>
      <p>On the speaking tasks, a wrong tone rarely stops a listener who has context, but many in a row do. The rubric’s delivery and fluency rows ask that you be understood without effort.</p>`,
    cam: { target: [ST.tones, 2.6, 0], az: 0, el: 6, dist: 30 }, lit: 'said', look: {}, scene: 'tones',
    fig: "音高隨時間變化，一次一個音節",
  },
  {
    kicker: '1.7 · tone changes', title: "聲調何時改變", sub: "連續的第三聲、不與一",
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
    fig: "這樣寫，那樣說",
  },
  {
    kicker: '1.8 · family vocabulary', title: "稱呼一個家庭", sub: "哪一邊，以及誰比較年長",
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
    fig: "從我到每位親人",
  },
  {
    kicker: '1.9 · measure words', title: "量詞", sub: "數字從不直接放在名詞前面",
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
    fig: "數字、量詞、名詞",
  },
  {
    kicker: '1.10 · word order', title: "時間與地點在前", sub: "一切在動詞之前，主題在所有之前",
    body: `
      <p class="lede">English puts when and where after the verb; Chinese puts them before it. In the figure the tiles start in English order, then the time (red), place and company move in front of the verb (blue).</p>
      <p>${zh('我每天晚上在家跟奶奶吃饭。')} I eat dinner with Grandma at home every evening.</p>
      <p>The order is: subject, time, place, with whom (or how), verb, object. Two rules carry most sentences:</p>
      <ul>
        <li><b>Time before place</b>, both before the verb: ${zh('我们星期六在奶奶家过生日。')} We are celebrating at Grandma’s on Saturday.</li>
        <li><b>The topic first</b>: Chinese often names what it is talking about, then comments on it. ${zh(M.ORDER.topic.join('，') + '。')} Dumplings: I love eating them most. ${zh('这本书我看过。')} This book, I have read.</li>
      </ul>
      <p>Opinions follow the same pattern (expressing preferences and opinions): ${zh('我觉得', "wo3 jue2de5")} (I feel), ${zh('我认为', "wo3 ren4wei2")} (I think, more formal), ${zh('对我来说', "dui4 wo3 lai2shuo1")} (for me), ${zh('我最喜欢', "wo3 zui4 xi3huan5")} (I like … most). ${one('对我来说，过年最重要的是跟家人在一起。', "聽：一個意見")}</p>`,
    cam: { target: [ST.order, 0.6, 0.6], az: 0, el: 46, dist: 38 }, lit: 'sentence', look: {}, scene: 'order',
    fig: "動詞放在最後",
  },
  {
    kicker: '1.11 · circumlocution', title: "當你想不到那個詞", sub: "用中文描述它",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so describing is how you keep talking.</p>
      <p>In the figure a speaker telling a New Year story doesn’t know the word ${zh(M.GAP.missing, 'hong2bao1')}. A gap opens (red), and a description fills it (blue): ${zh(`${M.GAP.before.join('，')}${M.GAP.fill.join('')}。`)} (At New Year, Grandma gave me ${M.GAP.en}.)</p>
      <p>The pattern that works for almost anything is a description before ${zh('的')}, then a general noun:</p>
      <table class="data">${M.FRAMES.map(([z, en]) => row(zh(z), en)).join('')}</table>
      <p>${zh('一种用来包饺子的薄皮', "yi4 zhong3 yong4lai2 bao1 jiao3zi5 de5 bao2 pi2")}: a kind of thin wrapper used for wrapping dumplings. ${zh('跟蛋糕差不多，可是是中秋节吃的')}: about the same as a cake, but eaten at Mid-Autumn (a mooncake).</p>
      <p>The rubric rewards this: the strongest responses keep going in Chinese when they hit a gap, and the weakest switch to English. A clumsy Chinese description keeps you in the language; an English word drops you out of it.</p>`,
    cam: { target: [ST.circ, 0.6, 0.4], az: 0, el: 42, dist: 30 }, lit: 'circ', look: {}, scene: 'circ',
    fig: "原本是那個詞的地方，換成一段描述",
  },
  {
    kicker: '1.12 · the Project Q&A', title: "專題問答", sub: "四個問題，每個聽兩次，各 40 秒",
    body: `
      <p class="lede">The exam’s spoken interpersonal task: after your Project Presentation, a recorded interlocutor asks four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>A practice set, after a presentation on New Year reunions:</p>
      ${say(M.QA.intro, "聽：簡介", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `問題 ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer in your first sentence, reusing the question’s words: ${zh('我选择这个话题，是因为……')} (I chose this topic because…).</li>
        <li>Plan the comparison. Question 3 asks for one: ${zh('在我们社区……，可是在中国……')} (In our community…, but in China…).</li>
        <li>Fill the 40 seconds: four or five sentences, with a reason and an example.</li>
        <li>Correct yourself out loud when you hear a slip: ${zh('不对，我是说……', "bu2 dui4, wo3 shi4 shuo1")} (no, I mean…). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "跨越差距的問題",
  },
  {
    kicker: "考試 · 選擇題", title: "選擇題如何進行", sub: "十一組，每組五題，用英文提問",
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
    fig: "一份資料，五個問題",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "東亞與東南亞。華語在中國、臺灣與新加坡是官方語言，也是整個東南亞及其他地方龐大華人社群的語言。", facts: () => [["官方語言於", M.PLACES.filter(p => p.official).map(p => p.name).join(', ')]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.name}（${p.zh}）。華語在這裡稱為 ${p.says}，${p.en}${p.official ? '' : "；它在這裡不是官方語言"}。`, facts: () => [['characters', p.script], ['status', p.official ? 'official' : "社群語言"]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}（${p.zh}）：${p.def}。`, facts: () => [['here', p.eg]] }])),
  letter: { text: "一封為 Atlas 撰寫的電子郵件：一份邀請。目的是第 2 句，不是第 1 句；其餘是大衛需要的細節。", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "目的與它的細節" : p.main > 0.5 && p.back < 0.5 ? "目的" : "目前還沒有"]]; } },
  notice: { text: "一則社區中心的錄音通知（為 Atlas 撰寫）：指示說明。它先給出目的，再依序給出步驟。", facts: () => [['fee', `每家 ${M.GUIDE.fee} 元`]] },
  steps: { text: "通知給出的步驟，依它說的方式排開。", facts: s => { const g = M.guideU(M.U(s, 'guide')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['step', k < 0 ? "尚無" : `${k + 1}: ${M.GUIDE.steps[k][1]}`]]; } },
  chart: { text: `一份 ${M.SURVEY.n} 個家庭的調查（假設的）：他們週末與家人做什麼。可以多選，所以長條加起來超過 100%。`, facts: () => M.SURVEY.rows.map(([z, en, v]) => [en, `${v}%`]) },
  key: { text: "報導特別挑出的那一列：社區活動，不到五分之一的家庭參加。", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "音訊來源：一位記者和一位父親，為 Atlas 撰寫，用華語配音。", facts: () => [['lines', `${M.REPORT.length}`]] },
  tones: { text: "音節 ma 的四個聲調與輕聲，以音高（1 低、5 高）隨時間變化表示。", facts: () => M.MA.map(m => [`${m.zh} ${pinyin(m.py)}`, m.tone ? `聲調 ${m.tone} · ${m.chao}` : 'neutral']) },
  said: { text: "正在說的音節，隨聲音移動而描出它的音高。", facts: s => { const m = M.MA[M.turn(s, 'tones', M.MA.length).k]; return [['now', `${m.zh} ${pinyin(m.py)}: ${m.en}`]]; } },
  sandhi: { text: "兩個音節。第一個音節的書寫聲調（藍色）不是實際說出的聲調。", facts: s => { const e = M.SANDHI[M.sandhiU(M.U(s, 'sandhi')).k]; return [['written', pinyin(e.py.join(' '))], ['said', pinyin(e.said)]]; } },
  spoken: { text: "實際說出的聲調。", facts: s => { const e = M.SANDHI[M.sandhiU(M.U(s, 'sandhi')).k]; return [['rule', e.rule]]; } },
  family: { text: "三代同堂的一家人：祖父母在後面，然後是父母，兩邊各有一位叔叔或舅舅，再來是孩子們。父親這邊在左。", facts: () => [['people', `${M.KIN.length}`]] },
  walk: { text: "從 我 到一位親人的關係，用說話者會用的稱呼來命名。", facts: s => { const t = M.KIN.find(x => x.key === M.WALK[M.turn(s, 'kin', M.WALK.length).k]); return [[t.zh, `${pinyin(t.py)}: ${t.en}`]]; } },
  measure: { text: "數字、量詞、名詞。量詞（紅色）依種類把名詞（藍色）分類。", facts: s => { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return [['now', `${m.n}${m.m}${m.noun}: ${m.en}`], ['why', m.why]]; } },
  sentence: { text: "一個中文語序的句子：主語、時間、地點、和誰，然後是動詞。", facts: () => [["English", "我每天晚上在家和奶奶一起吃晚飯。"], ["漢人", M.ORDER.chinese.map(i => M.ORDER.words[i][0]).join('')]] },
  circ: { text: "迂迴表達：句子繼續說下去，在該有那個詞的地方用一段描述。", facts: () => [['description', M.GAP.fill.join('')]] },
  missing: { text: `說話者想不到的詞：${M.GAP.missing}，${M.GAP.en}。轉成英文就失去重點；描述它才能保住重點。`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  people: { text: "對話者（錄音）與你。每個問題聽兩次；你用 40 秒回答。", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "四個事先沒見過的問題。至少有一個邀請你做文化比較。", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "一組的資料來源：閱讀部分是一篇文本（文章、電子郵件、廣告、故事、圖表），聽力部分是一段錄音。", facts: () => [["考試中的組數", `${M.EXAM.sets}`]] },
  five: { text: "每組五個問題，用英文，依資料的順序。", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
