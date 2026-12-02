// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the article, the notice, the stories, the scripts) is
// written for Atlas, set inside lang="zh-Hans" (its traditional form, from ../hant.js, in lang="zh-Hant") so translation
// leaves it alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the
// CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/hi/js/speech.js';

const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "सुनें") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const km = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "अध्याय 6", title: "वैश्विक संदर्भ", sub: "एक समुदाय, उसकी नदियाँ, और व्यापक दुनिया",
    body: `
      <p class="lede">The last unit asks how the world reaches into Chinese-speaking communities, and what one person can do about it.</p>
      <p>Its essential questions, in the CED’s Chinese: ${zh('全球性现象怎样影响讲中文的社区？')} (How do global phenomena impact Chinese-speaking communities?) ${zh('在了解和回应全球性现象方面，个人有什么作用？')} (What role do individuals play in understanding and responding to them?) ${zh('复杂的问题怎样影响一个社会的文化？')} (How do complex issues affect a society’s culture?)</p>
      <p>The figure draws China’s two great rivers from source to sea. ${M.RIVERS.map(r => `${zh(r.zh, r.py)}, ${r.en}, लगभग ${km(r.km)} km बहती है`).join('; ')}. The Yangtze is the longest river in China, and ${zh('长江')} means simply ‘the long river’; the Yellow River, second, is called ${zh('母亲河', "mu3qin1 he2")}, the mother river, because Chinese civilization grew up along it. Cities, farms, dams and floods along both are the stuff of this unit’s contexts: the natural world, history, policy and planning, transportation, global communication.</p>
      <p>The skills are all of them at once: every interpretive skill and, in writing, the <b>Story Narration</b>, taught in full here.</p>`,
    cam: { target: [ST.rivers + 1, 0, -5], az: 0, el: 64, dist: 56 }, lit: 'yellow', look: {}, scene: 'rivers',
    fig: "Yangtze और Yellow River",
  },
  {
    kicker: '6.1 · audio and chart', title: "तब और अब", sub: "दो वर्षों का एक चार्ट, और उस पर एक रिपोर्ट",
    body: `
      <p class="lede">Identify data points, patterns and trends. A chart with two years asks you to read change, not just size.</p>
      <p>The chart (${M.POWER.place}):</p>
      <table class="data"><tr><th>${zh(M.POWER.title)}</th><th></th><th>${M.POWER.years[0]}</th><th>${M.POWER.years[1]}</th></tr>${M.POWER.rows.map(([z, en, a, b]) => row(zh(z), en, `${a}%`, `${b}%`)).join('')}</table>
      <p>The report (written for Atlas):</p>
      ${say(M.REPORT, "रिपोर्ट सुनिए", 'report')}
      <p>Match the words to the numbers. ${zh('三分之二以上')} (over two thirds) is coal’s ${M.POWER.rows[0][2]}% in ${M.POWER.years[0]}; ${zh('不到一半')} (under half) is its ${M.POWER.rows[0][3]}% now. ${zh('增加得最快')} (grew fastest) points to solar (red), ${M.POWER.rows[3][2]}% to ${M.POWER.rows[3][3]}%, and wind. Then the report adds what no chart can: a family’s lower bills, and an expert’s caution that sun and wind depend on the weather.</p>
      <p>Trend words: ${zh('增加', 'zeng1jia1')}, ${zh('减少', 'jian3shao3')}, ${zh('提高', 'ti2gao1')} (rise), ${zh('下降', 'xia4jiang4')} (fall), ${zh('翻了一番', "fan1 le5 yi4 fan1")} (doubled), ${zh('变化不大', "bian4hua4 bu2 da4")} (little change).</p>`,
    cam: { target: [ST.chart - 1.5, 2, 0], az: -10, el: 18, dist: 48 }, lit: 'chart', look: {}, scene: 'chart',
    fig: "दो वर्ष, साथ-साथ",
  },
  {
    kicker: '6.2 · article', title: "लौटाई गई एक नदी", sub: "मुख्य विचार और उसे क्या सहारा देता है",
    body: `
      <p class="lede">Main idea and details, on an Article: what it is about, and the details that show it.</p>
      <p>Read this article, written for Atlas (the town and people are hypothetical):</p>
      ${passage(M.ARTICLE.lines, M.ARTICLE.title)}
      <p>Sentence 1 is the past: a black, smelly river with almost no fish. Sentence ${M.ARTICLE.main + 1}, lit red, is the point: ${zh(M.ARTICLE.lines[M.ARTICLE.main])} (After more than ten years of work, the water is clear and the river is the town’s most beautiful place again.) The details (blue) say how: the government closed three paper mills and built a sewage plant; residents formed a volunteer ‘river chief’ team (${zh('河长', 'he2zhang3')}); egrets came back.</p>
      <p>The last line is a quotation, and quotations at the end often restate the main idea in a person’s words: Grandpa Li swam here as a child, and now his grandson can too.</p>
      <p>Note ${zh('又……又……', "you4 … you4 …")} (both … and …): ${zh('又黑又臭')}, black and smelly; and ${zh('经过', 'jing1guo4')} (after, through) for a long process.</p>`,
    cam: { target: [ST.read, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'article', look: {}, scene: 'read',
    fig: "मुख्य बात, और वह कैसे हुई",
  },
  {
    kicker: '6.3 · conversation', title: "मन बदलना", sub: "दृष्टिकोण, और वह कैसे बदलता है",
    body: `
      <p class="lede">Determine point of view, perspective, tone or attitude. In a Conversation the attitudes can change before the end.</p>
      ${say(M.TALK, "बातचीत सुनिए")}
      <p>Two classmates (written for Atlas) discuss a plan to ban disposable cups and plastic bags in the cafeteria. In the figure each speaker’s position is a lever: back is against the ban, forward is for it; the speaker talking is red.</p>
      <ul>
        <li>A is for it from the start, with a number: ${zh('一天要用两千多个纸杯')} (over two thousand paper cups a day).</li>
        <li>B objects: ${zh('太麻烦了')} (too much trouble), then concedes, ${zh('这倒是', "zhe4 dao4 shi4")} (that’s true), and agrees with a condition: ${zh('如果食堂能卖便宜的杯子……我就同意')}.</li>
        <li>They end on a joint plan: a suggestion to the student council.</li>
      </ul>
      <p>So ‘How does B’s attitude change?’ has the answer ‘from reluctant to conditionally supportive’. Listen for the turning words: ${zh('这倒是')}, ${zh('可是')}, ${zh('不过')}, ${zh('那好吧')}.</p>`,
    cam: { target: [ST.talk, 1.2, 0], az: -10, el: 30, dist: 32 }, lit: 'stances', look: {}, scene: 'talk',
    fig: "दो पक्ष, जिनमें से एक बदल रहा है",
  },
  {
    kicker: '6.4 · synthesis', title: "दो स्रोत, एक निष्कर्ष", sub: "दोनों को साथ लेने पर क्या निकलता है",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The hardest questions in a two-source set ask what both sources, together, support.</p>
      <p>Source 1, an article (written for Atlas):</p>
      ${passage(M.SYNTH.s1)}
      <p>Source 2, a chart (hypothetical): the share of commuters in one city who cycle to work.</p>
      <table class="data">${M.SYNTH.s2.map(([y, v]) => row(y, `${v}%`)).join('')}</table>
      <p>Neither source says the conclusion alone. The article gives the bike lanes and the health finding; the chart gives the trend. In the figure each feeds a rod (red) into the conclusion: ${zh(M.SYNTH.conclusion)} (${M.SYNTH.en}).</p>
      <p>A conclusion choice is wrong if it goes past the sources (‘cars will soon be banned’), reverses one (‘fewer people cycle’), or rests on one source when the question says both.</p>`,
    cam: { target: [ST.synth, 1, 0.4], az: 0, el: 44, dist: 36 }, lit: 'conclusion', look: {}, scene: 'synth',
    fig: "एक निष्कर्ष में जाते दो स्रोत",
  },
  {
    kicker: '6.5 · inference', title: "जो सूचना नहीं कहती", sub: "संदर्भ से निहित अर्थ",
    body: `
      <p class="lede">Infer implied meaning through context. Questions begin ‘What is most likely true…?’ or ‘What can be inferred…?’.</p>
      <p>A notice at a scenic area (written for Atlas):</p>
      ${passage(M.NOTICE.lines)}
      <p>It never says ‘you cannot come in’. But line ${M.NOTICE.implied + 1} (red) does the work: ${zh(M.NOTICE.lines[M.NOTICE.implied])} (today’s tickets are all booked), with the daily limit before it. So: ${M.NOTICE.said}. And ${zh('谢谢您的理解')} (thank you for your understanding) is how Chinese notices soften a refusal.</p>
      <p>An inference must follow from the text; it is not a guess about the world. ‘The area is closed tomorrow’ goes against line 4; ‘the area is too crowded to be enjoyable’ is an opinion the notice never gives.</p>`,
    cam: { target: [ST.infer, 2, 0], az: -6, el: 8, dist: 18 }, lit: 'notice', look: {}, scene: 'infer',
    fig: "वह पंक्ति जो उत्तर का संकेत देती है",
  },
  {
    kicker: '6.6 · organizing structures', title: "समस्या, कारण, समाधान", sub: "रिपोर्ट कैसे बनी है",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. News reports about the natural world often follow one shape: a problem, its cause, a solution, a result.</p>
      ${say(M.BUILD.script, "रिपोर्ट सुनिए", 'report')}
      <p>The report (written for Atlas) is about spring dust storms in northern China and the tree-planting meant to stop them. The figure deals out its parts in order:</p>
      <ol>${M.BUILD.parts.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>Each part has its signal: a cause, ${zh('原因', 'yuan2yin1')} or ${zh('因为')}; a purpose, ${zh('为了解决这个问题', "wei4le5 jie3jue2 zhe4ge5 wen4ti2")} (to solve this problem); a result, ${zh('已经……了')}. A question ‘How is the report organized?’ is answered by naming the parts in order.</p>
      <p>The ‘Green Great Wall’ (${zh('绿色长城')}) is the popular name for the shelter-belt forests planted across northern China since the late 1970s.</p>`,
    cam: { target: [ST.build, 0.6, -0.4], az: -6, el: 50, dist: 22 }, lit: 'parts', look: {}, scene: 'build',
    fig: "रिपोर्ट के चार भाग",
  },
  {
    kicker: '6.7 · connectors', title: "जैसे ही, जब तक, के अलावा", sub: "तीन और संयोजक",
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
    fig: "दो उपवाक्य, जुड़े हुए",
  },
  {
    kicker: '6.8 · the bei passive', title: "उसके साथ क्या हुआ", sub: "被, किसी के साथ या किसी चीज़ के साथ किए गए काम के लिए",
    body: `
      <p class="lede">चीनी प्रभावित चीज़ को ${zh('被', 'bei4')} के साथ पहले रखती है, और कहानी में किसी के साथ क्या हुआ, अक्सर कुछ अप्रिय, बताने का यही स्वाभाविक तरीका है।</p>
      <p>चित्र में पट्टियाँ एक ${zh('把')} वाक्य से शुरू होती हैं (पहले करने वाला); फिर छोटा पेड़ (लाल) आगे आ जाता है और ${zh('把')} ${zh('被')} बन जाता है:</p>
      <table class="data">${row(zh('大风把小树吹倒了。'), M.BEI.en[0])}${row(zh('小树被大风吹倒了。'), M.BEI.en[1])}</table>
      <ul>
        <li>पैटर्न: चीज़ + ${zh('被')} + करने वाला + क्रिया + जो परिणाम हुआ (${zh('吹倒了')}, ${zh('偷走了')}, ${zh('打破了')})। क्रिया शायद ही कभी अकेली आती है।</li>
        <li>करने वाले को छोड़ा जा सकता है: ${zh('我的自行车被偷了。')} मेरी साइकिल चोरी हो गई।</li>
        <li>${zh('被')} प्रायः किसी बुरी घटना की सूचना देता है; अच्छी खबर के लिए चीनी प्रायः कर्तृवाच्य वाक्य इस्तेमाल करती है।</li>
      </ul>
      <p>${one('小树被大风吹倒了，小明把它绑好了。')} छोटा पेड़ झुक गया था, और Xiaoming ने उसे बाँध दिया: उसके साथ जो हुआ उसके लिए 被, उसने उसके बारे में जो किया उसके लिए 把।</p>`,
    cam: { target: [ST.bei, 0.6, 0.6], az: 0, el: 44, dist: 30 }, lit: 'bei', look: {}, scene: 'bei',
    fig: "प्रभावित चीज़ पहले आती है",
  },
  {
    kicker: '6.9 · organization', title: "वे शब्द जो कहानी को आगे बढ़ाते हैं", sub: "पहले, फिर, अचानक, अंत में",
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
    fig: "कहानी की समय-रेखा",
  },
  {
    kicker: "परीक्षा · Story Narration", title: "Story Narration", sub: "चार चित्र, एक कहानी",
    body: `
      <p class="lede">परीक्षा का प्रश्न 3: ‘Use all four pictures to narrate a complete story that follows the order of the pictures.’ यह अंकों का 7.5% है और Email Response के साथ 30 मिनट साझा करता है।</p>
      <p>चार चित्र, जैसे चित्र उन्हें बिछाता है (यहाँ शब्दों में वर्णित):</p>
      <ol>${M.STORY.pictures.map(p => `<li>${p}</li>`).join('')}</ol>
      <p>हर चित्र एक चरण है: ${M.STORY.stages.map(([z, en]) => `${zh(z)} (${en})`).join(', ')}। पूरे अंकों वाली एक कहानी, Atlas के लिए लिखी गई:</p>
      ${both(M.STORY.model)}
      <p>यह क्यों काम करती है: हर चित्र उसमें है, क्रम से; वह लोगों के नाम बताती है और उन्हें शब्द देती है (${zh('爷爷说……')}); समय-शब्द उसे आगे ले जाते हैं (${zh('先')}, ${zh('然后')}, ${zh('没想到')}, ${zh('突然')}, ${zh('第二天一早')}, ${zh('后来')}); और वह चित्रों से आगे बढ़कर उनके अर्थ तक जाती है, एक लड़का और एक पेड़ साथ-साथ बड़े होते हुए। स्कोरिंग दिशानिर्देशों का सर्वोच्च स्तर: एक कहानी जो ‘चित्रों के बिना भी स्पष्ट होगी’।</p>`,
    cam: { target: [ST.story, 0.6, 0.4], az: 0, el: 50, dist: 70 }, lit: 'pic2', look: {}, scene: 'story',
    fig: "चार चित्र, क्रम से सुनाए गए",
  },
  {
    kicker: "परीक्षा · Story Narration का अंकन", title: "कहानी को कैसे आँका जाता है", sub: "तीन पंक्तियों में आठ अंक",
    body: `
      <p class="lede">Story Narration को एक विश्लेषणात्मक रूब्रिक पर आँका जाता है, तीन पंक्तियों में ${M.RUBRIC.reduce((a, r) => a + r[1], 0)} अंक (CED pp. 115–118)। चित्र हर पंक्ति को बिंदु-दर-बिंदु बनाता है।</p>
      <table class="data"><tr><th>पंक्ति</th><th>अंक</th><th>सर्वोच्च स्तर</th></tr>${M.RUBRIC.map(([r, n, t]) => row(r, n, t)).join('')}</table>
      <ul>
        <li><b>कथा-विकास</b> 2 पर गिर जाता है यदि कहानी पूरी है पर उसमें ब्योरे या संवाद नहीं हैं, या वह कोई चित्र छोड़ देती है; 1 पर, यदि वह कथन के बिना ‘केवल चित्रों का वर्णन’ है।</li>
        <li><b>संगठन</b> जुड़ाव के साधनों को गिनता है, ‘विशिष्ट शब्दों तक सीमित नहीं’: पीछे इंगित करने वाले सर्वनाम (${zh('它')}, ${zh('他们')}), संयोजक, संक्रमण।</li>
        <li><b>भाषा-नियंत्रण</b> त्रुटियों को केवल तब गिनता है जब वे समझ में बाधा डालती हैं; सरल वाक्यों वाली कहानी, जो सब स्पष्ट हों, 2 पा सकती है।</li>
      </ul>
      <p>आम नुकसान: कहानी सुनाने के बजाय हर चित्र का बारी-बारी से वर्णन करना (${zh('第一张图里有……')}); चौथा चित्र भूल जाना; बिना अंत की कहानी। अपनी योजना में अंत पहले लिखिए।</p>`,
    cam: { target: [ST.rubric, 0.8, 0.4], az: -8, el: 26, dist: 24 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "तीन पंक्तियों में आठ अंक",
  },
  {
    kicker: '6.12 · written conventions', title: "सही वर्ण टाइप करना", sub: "एक pinyin, कई वर्ण",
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
    fig: "वह वर्ण चुनिए जो वाक्य को चाहिए",
  },
  {
    kicker: "परीक्षा · पूरी परीक्षा", title: "पूरी परीक्षा", sub: "छह भाग, दो खंड",
    body: `
      <p class="lede">लगभग 1 घंटा 50 मिनट, मई 2027 से Bluebook में डिजिटल। चित्र हर भाग को उसके हिस्से की पट्टी के रूप में खड़ा करता है: मुक्त उत्तर नीले में, बहुविकल्पीय लाल में।</p>
      <table class="data"><tr><th>भाग</th><th>खंड</th><th>हिस्सा</th></tr>${M.EXAM.map(e => row(e.q, e.sec, `${e.share}%`)).join('')}</table>
      <p>Section II की रणनीति, संख्याओं में: श्रवण ${M.MC.listening.minutes} मिनट में ${M.MC.listening.n} प्रश्न है, यानी लगभग एक मिनट प्रति प्रश्न; पठन ${M.MC.reading.minutes} में ${M.MC.reading.n} है, एक मिनट से थोड़ा अधिक।</p>
      <ul>
        <li>हर स्रोत का परिचय पढ़िए; वह बताता है कि कौन, कहाँ और किस प्रकार का पाठ।</li>
        <li>अनुच्छेद या ऑडियो से पहले पाँचों प्रश्न पढ़िए; वे अंग्रेज़ी में हैं, और बताते हैं कि क्या खोजना है।</li>
        <li>हर प्रश्न का उत्तर दीजिए: गलत उत्तर पर कोई दंड नहीं है।</li>
        <li>स्रोत सरलीकृत और पारंपरिक दोनों वर्णों में आते हैं; वही पढ़िए जो आप जानते हैं, और टाइप करते समय एक ही लिपि रखिए।</li>
      </ul>
      <p>इस पुस्तक में सब कुछ उस एक लक्ष्य की ओर इशारा करता है जिसका नाम CED अपने पहले पन्नों में लेता है: संप्रेषण करना, ‘दूसरों को समझना और दूसरों द्वारा समझा जाना’।</p>`,
    cam: { target: [ST.exam + 0.4, 2.2, 0], az: -8, el: 18, dist: 54 }, lit: 'exam', look: {}, scene: 'exam',
    fig: "परीक्षा के छह भाग",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "चीन और उसके पड़ोसी, कागज़ की उभरी आकृति के रूप में।", facts: () => M.RIVERS.map(r => [r.en, `लगभग ${km(r.km)} किमी`]) },
  ...Object.fromEntries(M.RIVERS.map(r => [r.key, { text: `${r.en} (${r.zh}), ${r.nick[0]}: ${r.nick[1]}। ${r.cities.map(c => c[1]).join(', ')} से होकर खींची गई।`, facts: () => [['length', `लगभग ${km(r.km)} किमी`]] }])),
  chart: { text: `${M.POWER.years.join(' and ')} में एक शहर की बिजली स्रोत के अनुसार (काल्पनिक): ${M.POWER.years[0]} नीले में, ${M.POWER.years[1]} लाल में।`, facts: () => M.POWER.rows.map(([z, en, a, b]) => [en, `${a}% → ${b}%`]) },
  radio: { text: "ऑडियो स्रोत: एक रिपोर्टर और एक निवासी, Atlas के लिए लिखा गया।", facts: () => [['lines', `${M.REPORT.length}`]] },
  article: { text: "Atlas के लिए लिखा गया एक लेख। मुख्य विचार वाक्य 2 है; ब्योरे बताते हैं कि नदी कैसे साफ़ की गई।", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "मुख्य विचार और उसके ब्योरे" : p.main > 0.5 && p.back < 0.5 ? "मुख्य विचार" : "अभी कुछ नहीं"]]; } },
  speakers: { text: "Atlas के लिए लिखी एक बातचीत में दो सहपाठी। जो बोल रहा है वह रोशन है।", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [[`line ${k + 1}`, M.TALK[k][1]]]; } },
  stances: { text: "प्रतिबंध पर हर वक्ता का पक्ष: पीछे का अर्थ विरुद्ध, आगे का अर्थ पक्ष में।", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [['A', M.STANCE[k][0] ? 'for' : 'against'], ['B', M.STANCE[k][1] ? 'for' : 'against']]; } },
  sources: { text: "Atlas के लिए लिखे दो स्रोत: एक लेख और साइकिल चलाने वाले यात्रियों के हिस्से का एक चार्ट।", facts: () => M.SYNTH.s2.map(([y, v]) => [y, `${v}%`]) },
  conclusion: { text: "वह निष्कर्ष जिसका दोनों स्रोत मिलकर समर्थन करते हैं।", facts: () => [['conclusion', M.SYNTH.en]] },
  notice: { text: "Atlas के लिए लिखी एक सूचना। यह कभी “आज प्रवेश नहीं” नहीं कहती; पंक्ति 3 उसे निहित करती है।", facts: () => [['implied', M.NOTICE.said]] },
  parts: { text: "रिपोर्ट की संरचना: समस्या, कारण, समाधान, परिणाम।", facts: () => M.BUILD.parts.map(([z, en]) => [z, en]) },
  pairs: { text: "एक संयोजक से जुड़े दो उपवाक्य।", facts: s => { const g = M.PAIRS[M.pairsU(M.U(s, 'pairs')).k]; return [[`${g.a} … ${g.b}`, g.en]]; } },
  bei: { text: "被 कर्मवाच्य: प्रभावित चीज़, 被, करने वाला, क्रिया और उसका परिणाम।", facts: () => [['把', M.BEI.en[0]], ['被', M.BEI.en[1]]] },
  timeline: { text: "एक कहानी के समय-शब्द, उसी क्रम में जिसमें कहानी उनका उपयोग करती है।", facts: () => M.SEQ.map(w => [w.zh, w.en]) },
  ...Object.fromEntries(M.STORY.pictures.map((p, i) => [`pic${i}`, { text: `चित्र ${i + 1}: ${p}`, facts: () => [['stage', `${M.STORY.stages[i][0]}: ${M.STORY.stages[i][1]}`]] }])),
  rubric: { text: "Story Narration के स्कोरिंग दिशानिर्देश: तीन पंक्तियों में 8 अंक।", facts: () => M.RUBRIC.map(([r, n]) => [r, `${n} points`]) },
  type: { text: "चीनी टाइप करना: pinyin एक ही ध्वनि वाले कई वर्ण सामने लाता है।", facts: s => { const t = M.TYPE[M.typeU(M.U(s, 'type')).k]; return [[pinyin(t.py), t.cands.join(' ')], ['here', t.cands[t.key]]]; } },
  exam: { text: "AP Chinese परीक्षा, अंकों के हिस्से के अनुसार।", facts: () => M.EXAM.map(e => [e.q, `${e.share}%`]) },
};
