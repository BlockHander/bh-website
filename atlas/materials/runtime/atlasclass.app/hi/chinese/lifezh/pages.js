// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the story, the email, the scripts) is written for
// Atlas, set inside lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves
// it alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's
// wording (effective Fall 2026) is quoted where it is quoted.
// Facts: the gaokao starts on June 7 each year and has had more than ten million registered candidates a year recently
// (13.42 million in 2024, Ministry of Education figures as reported by Xinhua); the opener's dates are public record.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/hi/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "सुनें") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const pct = M.SURVEY.rows.map(([z, en, v]) => row(zh(z), en, `${v}%`)).join('');
const A = Object.fromEntries(M.ASPECT.map(a => [a.key, a]));
const aspectRows = a => `<table class="data">${a.eg.map((e, i) => row(zh(e), a.en[i], one(e))).join('')}</table>`;
const strip = z => ({ target: [ST.aspect, 0.6, z], az: 0, el: 48, dist: 22 });

export const PAGES = [
  {
    kicker: "अध्याय 5", title: "समकालीन जीवन", sub: "रोज़मर्रा का जीवन कैसे बदला है, और क्या वैसा ही रहा",
    body: `
      <p class="lede">Unit 5 is about life now: school and work, food and health, sport, media, travel. Its interpretive skills are the hardest on the exam: drawing conclusions and inferring what a source only implies.</p>
      <p>The CED asks three questions of the unit:</p>
      <ul>${M.EQ.map(q => `<li>${zh(q)}</li>`).join('')}</ul>
      <p>(How has contemporary life changed in the last twenty years? What impact do cultural values and traditions have on it? What influences how people see what matters?)</p>
      <p>The figure lays the last twenty years on a strip and raises a few markers from them: ${M.EVENTS.map(e => `${zh(e.zh)}, ${e.en}`).join('; ')}. Each one changed daily life: how people pay, talk, travel and watch.</p>
      <p>This is also the unit where the Project Presentation and the Project Q&A come together, and where the grammar of telling what happened (了, 过, 着) and of comparing (比) does most of its work.</p>`,
    cam: { target: [ST.years, 1.6, 0.5], az: -6, el: 26, dist: 58 }, lit: 'e0', look: {}, scene: 'years',
    fig: "एक पट्टी पर बीस वर्ष",
  },
  {
    kicker: '5.1 · cultural products, practices, perspectives', title: "Gaokao", sub: "एक परीक्षा जिसके लिए पूरा देश तैयार होता है",
    body: `
      <p class="lede">${zh('高考', 'gao1kao3')}, राष्ट्रीय कॉलेज प्रवेश परीक्षा, हर साल ${M.GAOKAO.day} को शुरू होती है, और हाल के वर्षों में एक करोड़ से अधिक परीक्षार्थी रहे हैं।</p>
      <p>चित्र इसे CED के ढंग से बनाता है:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>: ${zh(p.zh, p.py)}, ${p.eg}.</li>`).join('')}</ul>
      <p>परीक्षा (नीली) उत्पाद है। व्यवहार वह है जो उसके चारों ओर उगता है: परीक्षार्थियों का अंतिम वर्ष (${zh('高三')}) दोहराई को समर्पित, शहर परीक्षा-स्थलों के पास सड़कों को शांत करते हुए, चालक सवारी देते हुए। नीचे (लाल) वह दृष्टिकोण है जो दोनों को समझाता है: ${zh('重视教育')}, शिक्षा बेहतर जीवन की राह के रूप में, परिवार के लिए उतनी ही जितनी विद्यार्थी के लिए।</p>
      <p>एक मज़बूत प्रस्तुति या Q&A उत्तर उस संबंध को स्पष्ट रूप से बनाता है। ‘विद्यार्थी कड़ी मेहनत करते हैं’ वर्णन करता है; ‘विद्यार्थी इसे पूरा एक वर्ष इसलिए देते हैं क्योंकि परिवार शिक्षा को अपने बच्चों का भविष्य मानता है’ समझाता है, और सांस्कृतिक-समझ की पंक्तियाँ इसी को पुरस्कृत करती हैं।</p>
      <p>इस संदर्भ के शब्द: ${zh('考试', 'kao3shi4')} (परीक्षा), ${zh('成绩', 'cheng2ji4')} (परिणाम), ${zh('压力', 'ya1li4')} (दबाव), ${zh('复习', 'fu4xi2')} (दोहराई), ${zh('考上大学', "kao3shang4 da4xue2")} (विश्वविद्यालय में प्रवेश पाना)।</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 34, dist: 36 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "एक दृष्टिकोण पर खड़ी एक परीक्षा",
  },
  {
    kicker: '5.2 · literary text', title: "जो कहा नहीं गया उसे पढ़ना", sub: "एक कहानी जो कभी नहीं बताती कि क्यों",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam leave the important thing unsaid, and a question asks for it anyway.</p>
      <p>Read this short story, written for Atlas:</p>
      ${passage(M.STORY.lines, M.STORY.title)}
      <p>The story never says why Grandma makes so many dumplings. The clues (blue in the figure) are in sentences ${M.STORY.clue.map(i => i + 1).join(' and ')}: she keeps watching the clock, as if waiting for someone, and when the doorbell rings she runs faster than anyone. The last sentence (red) is the answer, given as an action: she says nothing and goes back to make more dumplings. ${M.STORY.meaning}.</p>
      <p>How to answer ‘What can be inferred…?’:</p>
      <ul>
        <li>Find the details that do not explain themselves (why watch the clock?).</li>
        <li>Choose the answer that explains all of them, not one.</li>
        <li>Reject a choice that needs facts the text does not give: nothing says she is ill or that the uncle is unwelcome.</li>
      </ul>
      <p>Useful words: ${zh('好像', 'hao3xiang4')} (seem, as if), ${zh('一边……一边……', "yi4bian1 … yi4bian1")} (doing two things at once), ${zh('什么也没说', "shen2me5 ye3 mei2 shuo1")} (said nothing at all).</p>`,
    cam: { target: [ST.story, 2.4, 0], az: -6, el: 8, dist: 22 }, lit: 'story', look: {}, scene: 'story',
    fig: "सुराग, और वे क्या निहित करते हैं",
  },
  {
    kicker: '5.3 · correspondence', title: "एक विनम्र इनकार", sub: "एक ईमेल जो मतलब रखता है पर कहता नहीं",
    body: `
      <p class="lede">पत्राचार अक्सर इनकार को नरमी से कहता है। CED बताता है कि विद्यार्थियों को पत्राचार का अनुसरण करना कठिन लगता है; उसे खंडों में पढ़ने से मदद मिलती है, और यह जानने से भी कि मोड़ कहाँ आता है।</p>
      <p>Atlas के लिए लिखा एक ईमेल, एक कंपनी प्रबंधक की ओर से एक ऐसे विद्यार्थी को जिसने गर्मियों की इंटर्नशिप के लिए आवेदन किया:</p>
      ${both([`发件人：${M.MAIL.from}`, `收件人：${M.MAIL.to}`, `邮件主题：${M.MAIL.subject}`])}
      ${passage([`${M.MAIL.to}同学：`, ...M.MAIL.lines, M.MAIL.from])}
      <p>उत्तर वाक्य ${M.MAIL.turn + 1} (लाल) में है: ${zh(M.MAIL.lines[M.MAIL.turn])} इस साल की जगहें भर चुकी हैं। उसके आसपास सब कुछ (नीला) उसे नरम करता है: पहले प्रशंसा, बाद में एक वादा।</p>
      <ul>
        <li>${zh('不过', 'bu2guo4')}, ${zh('可是', 'ke3shi4')}, ${zh('但是', 'dan4shi4')}: मोड़ प्रायः इनमें से किसी के बाद आता है।</li>
        <li>${zh('有机会的话', "you3 ji1hui4 de5hua4")} (यदि अवसर हुआ) विनम्रता है, वादा नहीं: अनुमान यह है कि Li Ming को इस साल जगह की उम्मीद नहीं करनी चाहिए।</li>
        <li>‘What is most likely true about Li Ming’s application?’ जैसा प्रश्न अर्थ चाहता है, विनम्रता नहीं।</li>
      </ul>`,
    cam: { target: [ST.mail, 2.2, 0], az: 8, el: 8, dist: 20 }, lit: 'mail', look: {}, scene: 'mail',
    fig: "मोड़, और उसके आसपास की नरमी",
  },
  {
    kicker: '5.4 · audio and chart', title: "निष्कर्ष निकालना", sub: "एक सर्वेक्षण और एक रिपोर्ट, साथ-साथ पढ़े गए",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set the last questions want something neither source says alone.</p>
      <p>The chart (${M.SURVEY.place}):</p>
      <table class="data"><tr><th>${zh(M.SURVEY.title)}</th><th></th><th>%</th></tr>${pct}</table>
      <p>The report (written for Atlas):</p>
      ${say(M.REPORT, "रिपोर्ट सुनिए", 'report')}
      <p>The chart gives the numbers: tutoring ${M.SURVEY.rows[0][2]}%, sports ${M.SURVEY.rows[M.CHART_KEY][2]}% (red). The report gives the reason (${zh('妈妈说高考最重要')}) and the expert’s advice (${zh('每天应该至少运动一个小时')}). Together they support a conclusion: exam pressure leaves students little time for exercise, though exercise could help their studies too.</p>
      <p>A conclusion is right when both sources back it and it claims no more than they do. ‘Students in Hangzhou do not like sports’ goes too far: the student wants to play basketball.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "वह पट्टी जिस पर दोनों स्रोत टिके हैं",
  },
  {
    kicker: '5.5 · instructional guidance', title: "निर्देशों का पालन करना", sub: "एक रिकॉर्ड किया गया खाना बनाने का पाठ",
    body: `
      <p class="lede">Instructional Guidance में आपको ऐसे चरणों का पालन करना होता है जिन्हें आप केवल एक-दो बार सुनते हैं। क्रम बताने वाले शब्द ध्यान से सुनिए।</p>
      <p>एक रसोई-शिक्षक का रिकॉर्ड किया पाठ (Atlas के लिए लिखा गया), एक ऐसे व्यंजन के लिए जो लगभग हर परिवार बनाता है, ${zh('西红柿炒鸡蛋', "xi1hong2shi4 chao3 ji1dan4")} (टमाटर और अंडा):</p>
      ${say(M.GUIDE.script, "पाठ सुनिए", 'announcement')}
      <ol>${M.GUIDE.steps.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>ढाँचा हर चरण को चिह्नित करने वाले शब्दों में है: ${zh('第一步', "di4yi1 bu4")}, ${zh('第二步', "di4er4 bu4")}, ${zh('先', 'xian1')}, ${zh('再', 'zai4')}, ${zh('最后', 'zui4hou4')}, और ${zh('以后', 'yi3hou4')} (के बाद) तथा ${zh('就', 'jiu4')} (फिर, तुरंत) में: ${zh('鸡蛋熟了就盛出来')}, अंडे पकते ही उन्हें निकाल लीजिए।</p>
      <p>प्रश्न पूछते हैं कि पहले क्या आता है, क्या डालना है (अंडों में नमक, अंत में चीनी), कितने (${M.GUIDE.eggs} अंडे) और कोई चरण क्यों किया जाता है (अंडे अंत में वापस डाले जाते हैं ताकि वे नरम रहें)।</p>`,
    cam: { target: [ST.guide - 1.6, 1, 0.4], az: -8, el: 40, dist: 24 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "चरण, क्रम से",
  },
  {
    kicker: '5.6 · presentation', title: "एक प्रस्तुति", sub: "चौक पर नृत्य, और उसके दो पक्ष",
    body: `
      <p class="lede">Presentation सुनने का कार्य एक छोटा भाषण है जिसका एक ढाँचा होता है: एक विषय, कुछ बिंदु, अक्सर दो पक्ष, और अंत में वक्ता का अपना मत।</p>
      <p>${zh('广场舞', 'guang3chang3wu3')} पर एक विद्यार्थी की प्रस्तुति, जो Atlas के लिए लिखी गई है; यह चौकों और पार्कों में संगीत पर समूह में नाचना है, जो चीनी शहरों में शाम का जाना-पहचाना दृश्य है:</p>
      ${say(M.DANCE.script, "प्रस्तुति सुनिए", 'lecture')}
      <p>ढाँचा सुनिए: यह क्या है; लोग इसे क्यों करते हैं (${zh('不但能锻炼身体，而且能交朋友')}); समस्या (आकृति में लाल संगीत, और नीले पड़ोसी); प्रतिक्रियाएँ (समय और आवाज़ की सीमा तय करना, हेडफ़ोन लगाकर नाचना); वक्ता का मत (${zh('我觉得')}…)।</p>
      <p>निष्कर्ष एक प्रथा को एक दृष्टिकोण से जोड़ता है: बुज़ुर्ग स्वास्थ्य और सामुदायिक जीवन को महत्व देते हैं। प्रस्तुति पर परीक्षा के प्रश्न मुख्य विचार, एक ब्योरा, विरोधी मत और वक्ता का निष्कर्ष पूछते हैं।</p>`,
    cam: { target: [ST.dance + 1.5, 1.2, -0.5], az: -12, el: 34, dist: 40 }, lit: 'music', look: {}, scene: 'dance',
    fig: "नर्तक, संगीत और पड़ोसी",
  },
  {
    kicker: '5.7 · aspect 了', title: "了: पूरा हुआ, या बदल गया", sub: "क्या हुआ, और क्या नया है",
    body: `
      <p class="lede">चीनी क्रियाएँ काल के अनुसार नहीं बदलतीं। कण बताते हैं कि कोई क्रिया समय में कहाँ बैठती है, और 了 पहला है: क्रिया पूरी हो चुकी है (लाल बिंदु), और उसका परिणाम बना हुआ है (नीला)।</p>
      ${aspectRows(A.le)}
      <ul>
        <li>क्रिया के बाद 了 पूर्ण हुई क्रिया को चिह्नित करता है: ${zh('我吃了饺子')}। यह ‘भूतकाल’ नहीं है: ${zh('明天我下了课就去')} (कल, कक्षा खत्म होने पर, मैं जाऊँगा) भविष्य है।</li>
        <li>वाक्य के अंत में 了 बदलाव, यानी नई स्थिति को चिह्नित करता है: ${zh('下雨了')} (बारिश शुरू हो गई है), ${zh('我十七岁了')} (अब मैं सत्रह साल का हूँ)।</li>
        <li>निषेध में 了 हट जाता है और 没 आता है: ${zh('我没吃饺子')}।</li>
      </ul>
      <p>Story Narration में 了 घटनाओं को आगे बढ़ाता है: ${zh('他跑了过去，拿起了手机')}। पर हर भूतकालिक क्रिया में यह नहीं लगता: आदतों और अवस्थाओं में नहीं लगता (${zh('小时候我常常去奶奶家')})।</p>`,
    cam: strip(-6), lit: 'le', look: {}, scene: 'aspect',
    fig: "पूरा हुआ, और अब भी सच",
  },
  {
    kicker: '5.8 · aspect 过', title: "过: एक बार, पहले", sub: "अतीत में कहीं घटा एक अनुभव",
    body: `
      <p class="lede">过 कहता है कि वह बात अब से पहले कभी, कम से कम एक बार हुई है। कब हुई, यह मायने नहीं रखता; कि हुई, यह रखता है। आकृति बिंदु (लाल) को अतीत (नीले) की एक पट्टी पर कहीं भी रखती है।</p>
      ${aspectRows(A.guo)}
      <ul>
        <li>${zh('我去过北京')}: मैं बीजिंग जा चुका हूँ (मैं उसे जानता हूँ)। ${zh('我去了北京')}: मैं बीजिंग गया था (किसी यात्रा के बारे में, जो आप सुना रहे हैं)।</li>
        <li>निषेध है ${zh('没（有）……过')}: ${zh('我没吃过臭豆腐', "wo3 mei2 chi1guo5 chou4dou4fu5")}, मैंने कभी बदबूदार तोफू नहीं खाया।</li>
        <li>प्रश्न: ${zh('你去过中国吗？')} या ${zh('你去过中国没有？')}</li>
      </ul>
      <p>过 Project Q&A के तुलना और अनुभव वाले प्रश्नों का कण है: ${zh('你吃过……吗？')} (क्या आपने कभी… खाया है?) का उत्तर 过 के साथ चाहिए: ${zh('我吃过一次，可是……')}</p>`,
    cam: strip(0), lit: 'guo', look: {}, scene: 'aspect',
    fig: "एक बार, अब से कुछ समय पहले",
  },
  {
    kicker: '5.9 · aspect 着', title: "着: चल रहा है", sub: "एक अवस्था जो अभी के आसपास बनी हुई है",
    body: `
      <p class="lede">着 कहता है कि एक अवस्था चल रही है: दरवाज़ा खुला है, उसने चीपाओ पहना हुआ है। आकृति इसे अभी के ऊपर एक विस्तार (लाल) के रूप में खींचती है। ताइवान इसे ${zh('著')} लिखता है, इसीलिए इस पुस्तक के पारंपरिक पाठ में ${zh('着')} को 著 दिखाया गया है।</p>
      ${aspectRows(A.zhe)}
      <ul>
        <li>着 बताता है कि चीज़ें कैसी हैं, अक्सर किसी दृश्य में: ${zh('墙上挂着一幅画')} (दीवार पर एक चित्र टँगा है)।</li>
        <li>यह दूसरी क्रिया का ढंग भी तय करता है: ${zh('他笑着说')} (उसने मुस्कुराते हुए कहा), ${zh('走着去')} (पैदल जाओ)।</li>
        <li>着 एक अवस्था है; 在 चल रही क्रिया है। ${zh('她在穿衣服')}: वह कपड़े पहन रही है। ${zh('她穿着旗袍')}: उसने चीपाओ पहना हुआ है।</li>
      </ul>
      <p>कहानी में 着 पृष्ठभूमि रचता है जबकि 了 घटनाओं को आगे बढ़ाता है: ${zh('外面下着雨，他打开了门。')} बाहर बारिश हो रही थी; उसने दरवाज़ा खोला।</p>`,
    cam: strip(6), lit: 'zhe', look: {}, scene: 'aspect',
    fig: "एक अवस्था, जो अभी के आसपास चल रही है",
  },
  {
    kicker: '5.10 · comparing', title: "तुलना करना", sub: "比, 没有……那么, 跟……一样",
    body: `
      <p class="lede">Compare cultural products, practices and perspectives among distinct communities. The Q&A always invites a comparison, so the grammar for it has to be ready.</p>
      <p>The figure compares two students’ hours of sleep (hypothetical), the thing compared red, the other blue:</p>
      <table class="data">${M.COMPARE.map(c => row(zh(c.zh), c.en, c.form)).join('')}</table>
      <ul>
        <li>${zh('比')} takes the adjective bare, never with ${zh('很')}: ${zh('北京比上海冷')}, not ${zh('北京比上海很冷')}. To say how much, put it after: ${zh('冷得多')} (much colder), ${zh('冷一点儿')} (a little colder).</li>
        <li>The negative of 比 is usually ${zh('没有……（那么）')}: ${zh('我们社区没有那里那么热闹')}.</li>
        <li>Sameness: ${zh('跟……一样')}; difference: ${zh('跟……不一样')}, ${zh('跟……不同')}.</li>
      </ul>
      <p>A comparison earns the cultural-understanding point when it goes past the facts to why: ${zh('在我们社区，大家更重视……；在那里，人们更重视……')}</p>`,
    cam: { target: [ST.compare, 2, 0], az: 0, el: 18, dist: 22 }, lit: 'compare', look: {}, scene: 'compare',
    fig: "एक की दूसरे से तुलना",
  },
  {
    kicker: '5.11 · the complement of degree', title: "कितना अच्छा, कितना तेज़", sub: "क्रिया + 得 + एक वर्णन",
    body: `
      <p class="lede">यह कहने के लिए कि कोई कुछ कितना अच्छा या कितना तेज़ करता है, चीनी वर्णन को क्रिया के बाद रखती है, ${zh('得', 'de5')} (लाल) से जोड़कर; वर्णन (नीला) उसका पूरक है।</p>
      <table class="data">${M.DE.map(d => row(zh(d.w.join('')), pinyin(d.py), d.en)).join('')}</table>
      <ul>
        <li>कर्म हो तो क्रिया दो बार कहिए या कर्म को आगे ले आइए: ${zh('他说中文说得很流利')}, या ${zh('他中文说得很流利')}।</li>
        <li>निषेध 得 के बाद आता है: ${zh('我跑得不快')}, ${zh('我不跑得快')} नहीं।</li>
        <li>इसी से आप प्रशंसा करते हैं और किसी प्रदर्शन का वर्णन करते हैं: ${zh('她唱得非常好')}; ${zh('你中文说得真好！')}</li>
      </ul>
      <p>तीन कण सुनने में एक-से हैं और लिखने में अलग: संज्ञा से पहले ${zh('的')} (${zh('我的书')}), क्रिया से पहले ${zh('地')} (${zh('慢慢地走')}), क्रिया के बाद ${zh('得')} (${zh('走得慢')})। लेखन कार्यों की भाषा-नियंत्रण पंक्तियाँ लिखित अंतर (वर्तनी) को गिनती हैं।</p>`,
    cam: { target: [ST.de, 0.6, 0.4], az: 0, el: 42, dist: 26 }, lit: 'de', look: {}, scene: 'de',
    fig: "क्रिया, 得, और कैसे",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "Project Q&A, अच्छी तरह उत्तर दिया हुआ", sub: "नौ अंक, चार उत्तर, हर एक चालीस सेकंड का",
    body: `
      <p class="lede">Q&A चार पंक्तियों पर अंकित होता है: ${M.QA.rows.map(([r, p]) => `${r.toLowerCase()} (${p})`).join(', ')}, कुल ${M.QA.points} अंक।</p>
      <p>एक चीनी शहर में भोजन और स्वास्थ्य पर प्रस्तुति के बाद का एक अभ्यास सेट:</p>
      ${say(M.QA.intro, "सुनिए: परिचय", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `प्रश्न ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>प्रश्न 3, यानी तुलना, का पूर्ण-अंक उत्तर:</p>
      ${say(M.QA.model, "सुनिए: एक आदर्श उत्तर", 'prompt')}
      ${both([M.QA.model[0][1]])}
      <p>यह अपने पहले शब्दों (${zh('跟我们社区比')}) में उत्तर देता है, शोध से एक उदाहरण (${zh('夏天喝绿豆汤')}) देता है, ${zh('更')} और ${zh('很少')} से तुलना करता है, और एक दृष्टिकोण (${zh('把健康看成是日常生活的一部分')}) पर समाप्त होता है।</p>
      <p>इस कार्य के लिए CED की चेतावनियाँ: हर प्रश्न का पूरा उत्तर दीजिए; हर बारी में रटे-रटाए वाक्यांशों (‘कितना अच्छा सवाल है’, ‘मुझे एक मिनट सोचने दीजिए’) पर निर्भर मत रहिए; जिस रजिस्टर में शुरू किया उसी में बने रहिए; और चूक हो जाए तो खुद को सुधारिए, क्योंकि विद्यार्थियों को ऐसा करने पर ‘परीक्षा में दंडित नहीं किया जाता।’ पूरे 40 सेकंड का उपयोग कीजिए।</p>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "अंतर को पार करते प्रश्न",
  },
  {
    kicker: "परीक्षा · बोलना", title: "बोलने वाला खंड", sub: "तैयारी, प्रस्तुति, उत्तर",
    body: `
      <p class="lede">Section I का भाग A बोला और रिकॉर्ड किया जाता है, कुल लगभग पंद्रह मिनट। आकृति अपनी घड़ी चलाती है: तैयारी के लिए ${M.SPEAK.prep} मिनट (नीला), प्रस्तुति के लिए ${M.SPEAK.talk}, फिर ${M.SPEAK.answer * 60} सेकंड के चार उत्तर (लाल)।</p>
      <table class="data">
        <tr><th>प्रश्न</th><th>हिस्सा</th><th>अंक</th><th>समय</th></tr>
        <tr><td>Q1 Project Presentation</td><td>${M.SPEAK.share[0]}%</td><td>${M.SPEAK.points[0]}</td><td>तैयारी के लिए ${M.SPEAK.prep} मिनट, प्रस्तुति के लिए ${M.SPEAK.talk}, अपने Personalized Project Reference के साथ</td></tr>
        <tr><td>Q2 Project Q&A</td><td>${M.SPEAK.share[1]}%</td><td>${M.SPEAK.points[1]}</td><td>4 प्रश्न, हर एक दो बार सुनाया जाता है, हर उत्तर ${M.SPEAK.answer * 60} सेकंड</td></tr>
      </table>
      <p>दोनों मिलकर परीक्षा के एक-तिहाई से अधिक अंकों के हैं। समय का अच्छा उपयोग करने के तरीके:</p>
      <ul>
        <li>तैयारी के 3 मिनट में अपने रेफ़रेंस पर अपने तीन कारकों को क्रमांक दीजिए और हर एक के लिए दृष्टिकोण का एक उदाहरण चुन लीजिए।</li>
        <li>प्रस्तुति में ढाँचे को ज़ोर से बोलिए: ${zh('首先……其次……最后……总的来说……')}</li>
        <li>Q&A में पहला वाक्य उत्तर देता है; बाकी एक कारण और एक उदाहरण देते हैं। चुप्पी एक छोटी भूल से अधिक महँगी पड़ती है।</li>
      </ul>`,
    cam: { target: [ST.speak, 0.6, 0], az: 0, el: 40, dist: 36 }, lit: 'clock', look: {}, scene: 'speak',
    fig: "तैयारी, प्रस्तुति, उत्तर",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  years: { text: "एक पट्टी पर रोज़मर्रा के जीवन के बीस साल, उससे उठे हुए कुछ चिह्न।", facts: () => [['from', `${M.YEARS.from}`], ['to', `${M.YEARS.to}`]] },
  ...Object.fromEntries(M.EVENTS.map((e, i) => [`e${i}`, { text: `${e.zh}: ${e.en}.`, facts: () => [['year', `${Math.floor(e.y)}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}: ${p.zh} (${pinyin(p.py)})।`, facts: () => [['here', p.eg]] }])),
  story: { text: "Atlas के लिए लिखी गई एक छोटी कहानी। सुराग नीले हैं; अंतिम वाक्य, लाल, बिना कारण बताए उनका उत्तर देता है।", facts: () => [['clues', `sentences ${M.STORY.clue.map(i => i + 1).join(', ')}`], ['implied', M.STORY.meaning]] },
  mail: { text: "Atlas के लिए लिखा गया एक ईमेल: विनम्र इनकार। मोड़ लाल है; उसके आसपास की नरमी नीली।", facts: () => [["उत्तर", `sentence ${M.MAIL.turn + 1}`]] },
  chart: { text: `${M.SURVEY.n} विद्यार्थियों का एक सर्वेक्षण (काल्पनिक): स्कूल के बाद वे सबसे अधिक क्या करते हैं।`, facts: () => M.SURVEY.rows.map(([z, en, v]) => [en, `${v}%`]) },
  key: { text: "वह पंक्ति जिस पर रिपोर्ट और विशेषज्ञ दोनों टिके हैं: खेल।", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "ऑडियो स्रोत: एक संवाददाता और एक विद्यार्थी, Atlas के लिए लिखा गया।", facts: () => [['lines', `${M.REPORT.length}`]] },
  cook: { text: "एक रिकॉर्ड किया गया खाना बनाने का पाठ (Atlas के लिए लिखा गया): निर्देश-मार्गदर्शन।", facts: () => [['eggs', `${M.GUIDE.eggs}`]] },
  steps: { text: "शिक्षक द्वारा बताए गए चरण, क्रम से बाँटे गए।", facts: s => { const g = M.guideU(M.U(s, 'guide')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['step', k < 0 ? "अभी कोई नहीं" : `${k + 1}: ${M.GUIDE.steps[k][1]}`]]; } },
  square: { text: "चौक पर नृत्य: शाम को किसी सार्वजनिक चौक में संगीत पर नाचते समूह।", facts: () => [['dancers', `${M.DANCE.rows * M.DANCE.cols}`]] },
  music: { text: "लाउडस्पीकर: संगीत वह समस्या है जिस पर प्रस्तुति टिकी है।", facts: () => [['response', "समय और आवाज़ की सीमा तय करना; हेडफ़ोन लगाकर नाचना"]] },
  neighbors: { text: "वे पड़ोसी जो शाम को शांति चाहते हैं: प्रस्तुति का दूसरा पक्ष।", facts: () => [['complaint', "संगीत बहुत तेज़ है"]] },
  ...Object.fromEntries(M.ASPECT.map(a => [a.key, { text: `${a.p} (${pinyin(a.py)}): ${a.name}.`, facts: () => a.eg.map((e, i) => [e, a.en[i]]) }])),
  compare: { text: "दो पट्टियों की तुलना। रूप: अधिक के लिए 比, कम के लिए 没有……那么, समान के लिए 跟……一样。", facts: s => { const c = M.COMPARE[M.turn(s, 'compare', M.COMPARE.length).k]; return [['now', c.zh], ['form', c.form]]; } },
  de: { text: "क्रिया + 得 + एक वर्णन: कितना अच्छा, कितना तेज़, कितना।", facts: s => { const d = M.DE[M.turn(s, 'de', M.DE.length).k]; return [['now', d.w.join('')], ['meaning', d.en]]; } },
  people: { text: "वार्ताकार (रिकॉर्ड किया हुआ) और आप। हर प्रश्न दो बार सुना जाता है; आप 40 सेकंड में उत्तर देते हैं।", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "चार प्रश्न, जो पहले कभी नहीं देखे जाते। एक तुलना माँगता है।", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  clock: { text: "बोलने वाला खंड, मिनटों की एक घड़ी पर।", facts: () => [['prepare', `${M.SPEAK.prep} min`], ['present', `${M.SPEAK.talk} min`], ['answers', `4 × ${M.SPEAK.answer * 60} सेकंड`]] },
};
