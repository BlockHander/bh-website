// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the email, the scripts) is written for Atlas, set inside
// lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves it alone, and
// voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's wording (effective
// Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/hi/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "सुनें") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const pct = M.SURVEY.rows.map(([z, en, v]) => row(zh(z), en, `${v}%`)).join('');
const letter = [`发件人：${M.LETTER.from}`, `收件人：${M.LETTER.to}`, `邮件主题：${M.LETTER.subject}`];

export const PAGES = [
  {
    kicker: "अध्याय 1", title: "परिवार और समुदाय", sub: "चीनी कहाँ बोली जाती है, और पाठ्यक्रम कैसे काम करता है",
    body: `
      <p class="lede">AP Chinese मंदारिन का एक पाठ्यक्रम है: उसे पढ़ते और सुनते समय समझना, और असली जगहों के असली जीवन के बारे में अपनी बात समझा पाना।</p>
      <p>मंदारिन के तीन नाम हैं, और चित्र रोशन करता है कि हर एक कहाँ इस्तेमाल होता है। मुख्य भूमि चीन में यह ${zh('普通话', 'Pu3tong1hua4')} है, ‘आम बोली’; ताइवान में, ${zh('国语', 'Guo2yu3')}, ‘राष्ट्रभाषा’; Singapore में, जहाँ यह चार आधिकारिक भाषाओं में से एक है, ${zh('华语', 'Hua2yu3')}। मलेशिया (नीला) में यह एक बड़े चीनी समुदाय और उसके स्कूलों की भाषा है, हालाँकि आधिकारिक भाषा नहीं।</p>
      <p><b>दो लिपियाँ।</b> मुख्य भूमि चीन ने ${M.SCRIPTS.simplified} से कई वर्णों को सरल बनाया, और Singapore तथा मलेशिया सरलीकृत रूप इस्तेमाल करते हैं; ताइवान, हाँगकाँग और Macau पारंपरिक रूप लिखते हैं। परीक्षा हर पाठ दोनों में देती है, और आप किसी में भी लिख सकते हैं। इस पुस्तक में हर चीनी पाठ सरलीकृत वर्णों में लिखा है और उसके बगल में पारंपरिक रूप है (उसे किसी पठन के नीचे खोलिए), और जहाँ उपयोगी हो वहाँ pinyin, जो ${M.SCRIPTS.pinyin} में अपनाया गया रोमनीकरण है: ${zh('汉字', 'han4zi4')} (वर्ण)।</p>
      <p>College Board पाठ्यक्रम को तीन <b>संप्रेषण-विधाओं</b> पर बनाता है:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>छह यूनिट विषय हैं, व्याकरण के अध्याय नहीं: ${M.UNITS.join(', ')}। CED कहता है कि पाठ्यक्रम ‘संप्रेषण की कीमत पर व्याकरणिक शुद्धता पर अधिक ज़ोर न देने का प्रयास करता है’, इसलिए व्याकरण यहाँ तभी आता है जहाँ किसी कार्य को उसकी ज़रूरत हो।</p>
      <p>Unit 1 पूछता है: ${zh('在讲中文的社会里，家庭是由什么构成的？')} (चीनी-भाषी समाजों में परिवार किससे बनता है?) और परिवार तथा समुदाय आज की दुनिया को कैसे अनुभव करते हैं।</p>`,
    cam: { target: [ST.map + 2, 0, 2], az: 0, el: 64, dist: 92 }, lit: 'p0', look: {}, scene: 'map',
    fig: "मंदारिन कहाँ बोली जाती है",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "उत्पाद, व्यवहार, दृष्टिकोण", sub: "लोग क्या बनाते हैं, क्या करते हैं, और क्यों",
    body: `
      <p class="lede">परीक्षा का हर सांस्कृतिक प्रश्न तीन शब्दों पर आ टिकता है जिन्हें CED ठीक-ठीक परिभाषित करता है।</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${zh(p.zh)}): ${p.def}।</li>`).join('')}</ul>
      <p>चित्र एक उदाहरण बनाता है, Spring Festival की पूर्व-संध्या का रात्रिभोज, ${zh('年夜饭', 'nian2ye4fan4')}। <b>उत्पाद</b> उसके पकवान हैं (नीले): dumplings, ${zh('饺子', 'jiao3zi5')}, और एक पूरी मछली, ${zh('鱼', 'yu2')}, क्योंकि ${zh('鱼', 'yu2')} की ध्वनि ${zh('余', 'yu2')} (बचत) जैसी है, और नए साल की कामना है ${zh('年年有余', "nian2nian2 you3 yu2")}: हर साल कुछ बचा रहे। <b>व्यवहार</b> उसके लिए घर जाना है: लोग एक गोल मेज़ पर बैठने के लिए पूरा देश पार करते हैं, और त्योहार से पहले की यात्रा के सप्ताहों का अपना एक नाम है, ${zh('春运', 'chun1yun4')}। दोनों के नीचे <b>दृष्टिकोण</b> (लाल) है: ${zh('团圆', 'tuan2yuan2')}, यह विश्वास कि साल के मोड़ पर परिवार को साथ, पूरा होना चाहिए। गोल मेज़ भी यही कहती है: ${zh('圆', 'yuan2')} का अर्थ है गोल, और पूर्ण।</p>
      <p>दृष्टिकोण को उस ज़मीन के रूप में खींचा गया है जिस पर बाकी दोनों खड़े हैं, क्योंकि स्कोरिंग दिशानिर्देश उसे इसी तरह इस्तेमाल करते हैं। Project Presentation में सांस्कृतिक समझ में सर्वोच्च अंक के लिए ऐसे उदाहरण चाहिए जो ‘सांस्कृतिक दृष्टिकोणों और सांस्कृतिक उत्पादों/व्यवहारों के बीच संबंध’ दिखाएँ। dumplings का नाम लेने से कम अंक मिलते हैं; यह समझाने से अंक मिलता है कि परिवार कई दिन यात्रा इसलिए करते हैं क्योंकि ${zh('团圆')} होना मायने रखता है।</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 34, dist: 36 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "दृष्टिकोण पर खड़ा एक व्यवहार",
  },
  {
    kicker: '1.2 · the main idea', title: "मुख्य विचार के लिए पढ़ना", sub: "एक ईमेल: यह किसलिए है?",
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
    fig: "वह वाक्य जिसके लिए ईमेल है",
  },
  {
    kicker: '1.3 · supporting details', title: "सहायक ब्योरे", sub: "वह तथ्य खोजना जो प्रश्न माँगता है",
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
    fig: "वे ब्योरे जो प्रश्नों का उत्तर देते हैं",
  },
  {
    kicker: '1.4 · instructional guidance', title: "निर्देश-मार्गदर्शन", sub: "एक रिकॉर्ड की गई सूचना: क्या करना है, किस क्रम में",
    body: `
      <p class="lede">Instructional Guidance एक श्रवण-कार्य है: एक रिकॉर्ड की गई घोषणा या निर्देशों का सेट, जैसे CED के नमूने में पुस्तकालय का स्वागत (खुलने का समय, कार्ड कहाँ मिलेगा, हर मंज़िल पर क्या है)।</p>
      <p>एक निवासी समुदाय केंद्र की यह सूचना सुनिए (Atlas के लिए लिखी गई):</p>
      ${say(M.GUIDE.script, "सूचना सुनिए", 'announcement')}
      <p>इसका उद्देश्य पहले आता है: समुदाय के हर परिवार के लिए Mid-Autumn की एक शाम (${zh('中秋晚会')})। फिर चरण, क्रम से, जिन्हें चित्र एक-एक करके बाँटता है (लाल वह चरण है जो बताया जा रहा है):</p>
      <ol>${M.GUIDE.steps.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>निर्देशों पर प्रश्न उद्देश्य पूछते हैं, पाठक-वर्ग (${zh('各位居民')}: सभी निवासी), एक चरण (कब भुगतान करना है, कितना: एक परिवार के ${M.GUIDE.fee} yuan) और क्या प्रदान किया जाता है (${zh('月饼和水果由社区准备')}: केंद्र mooncakes और फल देता है)। क्रम के शब्द संरचना ढोते हैं: ${zh('先', 'xian1')} (पहले), ${zh('然后', 'ran2hou4')} (फिर), ${zh('以前', 'yi3qian2')} (पहले-से), ${zh('以后', 'yi3hou4')} (बाद में)।</p>
      <p>इस कार्य-प्रकार के लिए CED की सलाह: जिस शब्दावली की आप अपेक्षा करते हैं उसका पूर्वावलोकन कर लीजिए। किसी आयोजन की सूचना में समय, स्थान, लागत और लाने की चीज़ होगी।</p>`,
    cam: { target: [ST.guide - 1.6, 1, 0.4], az: -8, el: 40, dist: 24 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "चरण, क्रम से",
  },
  {
    kicker: '1.5 · audio and chart', title: "ऑडियो और चार्ट", sub: "एक रेडियो रिपोर्ट और उसके बगल में एक सर्वेक्षण",
    body: `
      <p class="lede">Audio and Chart एक श्रवण-कार्य है: आप एक चार्ट पढ़ते हैं, फिर उसी विषय का एक ऑडियो स्रोत सुनते हैं, और प्रश्न दोनों के बारे में अलग-अलग और साथ में पूछते हैं।</p>
      <p>चार्ट (${M.SURVEY.place}):</p>
      <table class="data"><tr><th>${zh(M.SURVEY.title)}</th><th></th><th>%</th></tr>${pct}</table>
      <p>अब रिपोर्ट, एक रिपोर्टर और एक पिता के साथ (Atlas के लिए लिखी गई):</p>
      ${say(M.REPORT, "रिपोर्ट सुनिए", 'report')}
      <p>ध्यान दीजिए कि ऑडियो चार्ट के साथ क्या करता है। वह ${M.SURVEY.rows[0][2]}% को शब्दों में बदल देता है, ${zh('三分之二以上', "san1 fen1 zhi1 er4 yi3shang4")} (दो तिहाई से अधिक), और नीची पट्टी (चित्र में लाल) को अलग करता है: सामुदायिक गतिविधियाँ, ${zh('不到五分之一')} (पाँचवें हिस्से से कम: ${M.SURVEY.rows[M.CHART_KEY][2]}%)। फिर पिता वह कारण देता है जो चार्ट नहीं दे सकता: ${zh('平时上班太忙了')}।</p>
      <p>भिन्न नीचे से पहले कहे जाते हैं: ${zh('三分之二')} यानी ‘तीन हिस्सों में से, दो’। वे चार्ट-शब्द सीखिए जिन्हें CED कठिन बताता है: ${zh('百分之', "bai3 fen1 zhi1")} (प्रतिशत), ${zh('增加', 'zeng1jia1')} (वृद्धि), ${zh('减少', 'jian3shao3')} (कमी), ${zh('将近', 'jiang1jin4')} (लगभग), ${zh('以上', 'yi3shang4')} (से अधिक)।</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "वह पट्टी जिसके बारे में रिपोर्ट बात करती है",
  },
  {
    kicker: '1.6 · tones', title: "चार स्वर", sub: "सुर हर शब्द का हिस्सा है",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. In Mandarin that starts with tone: the same syllable with a different pitch is a different word.</p>
      <p>The graph paper plots pitch (1 low, 5 high, the scale linguists use) against time, one syllable to a column. The figure traces each in red as it is said:</p>
      <table class="data">${M.MA.map(m => row(zh(m.zh), pinyin(m.py), m.en, m.tone ? `स्वर ${m.tone}: ${m.chao}` : "तटस्थ: छोटा और हल्का", one(m.zh))).join('')}</table>
      <ul>
        <li><b>Tone 1</b> stays high and level, as if holding a note.</li>
        <li><b>Tone 2</b> rises, like a surprised ‘what?’.</li>
        <li><b>Tone 3</b> dips low and comes back up when said alone; inside a phrase it usually stays low.</li>
        <li><b>Tone 4</b> falls sharply from the top, like a firm ‘no!’.</li>
        <li>The <b>neutral tone</b> is short and unstressed, as in ${zh('吗')} and the second syllable of ${zh('妈妈', 'ma1ma5')}.</li>
      </ul>
      <p>Pinyin marks the tone over the vowel: ${pinyin("ma1 ma2 ma3 ma4 ma5")}. So ${zh('妈妈骂马吗？', "Ma1ma5 ma4 ma3 ma5")} is a whole question in one syllable: Is Mom scolding the horse? ${one('妈妈骂马吗？', "सुनें")}</p>
      <p>On the speaking tasks, a wrong tone rarely stops a listener who has context, but many in a row do. The rubric’s delivery and fluency rows ask that you be understood without effort.</p>`,
    cam: { target: [ST.tones, 2.6, 0], az: 0, el: 6, dist: 30 }, lit: 'said', look: {}, scene: 'tones',
    fig: "समय के साथ सुर, एक-एक अक्षर करके",
  },
  {
    kicker: '1.7 · tone changes', title: "जब स्वर बदलते हैं", sub: "लगातार तीसरे स्वर, 不 और 一",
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
    fig: "लिखा एक तरह, बोला दूसरी तरह",
  },
  {
    kicker: '1.8 · family vocabulary', title: "एक परिवार को नाम देना", sub: "कौन-सा पक्ष, और कौन बड़ा है",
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
    fig: "我 से हर रिश्तेदार तक",
  },
  {
    kicker: '1.9 · measure words', title: "मापक शब्द", sub: "संख्या कभी संज्ञा के ठीक पहले नहीं आती",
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
    fig: "संख्या, मापक शब्द, संज्ञा",
  },
  {
    kicker: '1.10 · word order', title: "समय और स्थान पहले आते हैं", sub: "सब कुछ क्रिया से पहले, और विषय सबसे पहले",
    body: `
      <p class="lede">English puts when and where after the verb; Chinese puts them before it. In the figure the tiles start in English order, then the time (red), place and company move in front of the verb (blue).</p>
      <p>${zh('我每天晚上在家跟奶奶吃饭。')} I eat dinner with Grandma at home every evening.</p>
      <p>The order is: subject, time, place, with whom (or how), verb, object. Two rules carry most sentences:</p>
      <ul>
        <li><b>Time before place</b>, both before the verb: ${zh('我们星期六在奶奶家过生日。')} We are celebrating at Grandma’s on Saturday.</li>
        <li><b>The topic first</b>: Chinese often names what it is talking about, then comments on it. ${zh(M.ORDER.topic.join('，') + '。')} Dumplings: I love eating them most. ${zh('这本书我看过。')} This book, I have read.</li>
      </ul>
      <p>Opinions follow the same pattern (expressing preferences and opinions): ${zh('我觉得', "wo3 jue2de5")} (I feel), ${zh('我认为', "wo3 ren4wei2")} (I think, more formal), ${zh('对我来说', "dui4 wo3 lai2shuo1")} (for me), ${zh('我最喜欢', "wo3 zui4 xi3huan5")} (I like … most). ${one('对我来说，过年最重要的是跟家人在一起。', "सुनिए: एक राय")}</p>`,
    cam: { target: [ST.order, 0.6, 0.6], az: 0, el: 46, dist: 38 }, lit: 'sentence', look: {}, scene: 'order',
    fig: "क्रिया अंत में आती है",
  },
  {
    kicker: '1.11 · circumlocution', title: "जब आपके पास शब्द न हो", sub: "उसे चीनी में वर्णित कीजिए",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so describing is how you keep talking.</p>
      <p>In the figure a speaker telling a New Year story doesn’t know the word ${zh(M.GAP.missing, 'hong2bao1')}. A gap opens (red), and a description fills it (blue): ${zh(`${M.GAP.before.join('，')}${M.GAP.fill.join('')}。`)} (At New Year, Grandma gave me ${M.GAP.en}.)</p>
      <p>The pattern that works for almost anything is a description before ${zh('的')}, then a general noun:</p>
      <table class="data">${M.FRAMES.map(([z, en]) => row(zh(z), en)).join('')}</table>
      <p>${zh('一种用来包饺子的薄皮', "yi4 zhong3 yong4lai2 bao1 jiao3zi5 de5 bao2 pi2")}: a kind of thin wrapper used for wrapping dumplings. ${zh('跟蛋糕差不多，可是是中秋节吃的')}: about the same as a cake, but eaten at Mid-Autumn (a mooncake).</p>
      <p>The rubric rewards this: the strongest responses keep going in Chinese when they hit a gap, and the weakest switch to English. A clumsy Chinese description keeps you in the language; an English word drops you out of it.</p>`,
    cam: { target: [ST.circ, 0.6, 0.4], az: 0, el: 42, dist: 30 }, lit: 'circ', look: {}, scene: 'circ',
    fig: "शब्द की जगह एक वर्णन",
  },
  {
    kicker: '1.12 · the Project Q&A', title: "Project Q&A", sub: "चार प्रश्न, हर एक दो बार सुना जाता है, हर एक के लिए 40 सेकंड",
    body: `
      <p class="lede">The exam’s spoken interpersonal task: after your Project Presentation, a recorded interlocutor asks four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>A practice set, after a presentation on New Year reunions:</p>
      ${say(M.QA.intro, "सुनिए: परिचय", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `प्रश्न ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer in your first sentence, reusing the question’s words: ${zh('我选择这个话题，是因为……')} (I chose this topic because…).</li>
        <li>Plan the comparison. Question 3 asks for one: ${zh('在我们社区……，可是在中国……')} (In our community…, but in China…).</li>
        <li>Fill the 40 seconds: four or five sentences, with a reason and an example.</li>
        <li>Correct yourself out loud when you hear a slip: ${zh('不对，我是说……', "bu2 dui4, wo3 shi4 shuo1")} (no, I mean…). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "अंतर को पार करते प्रश्न",
  },
  {
    kicker: "परीक्षा · बहुविकल्पीय", title: "बहुविकल्पीय कैसे काम करता है", sub: "पाँच-पाँच के ग्यारह सेट, अंग्रेज़ी में पूछे गए",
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
    fig: "एक स्रोत, पाँच प्रश्न",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "पूर्वी और दक्षिण-पूर्वी एशिया। मंदारिन चीन, ताइवान और Singapore में एक आधिकारिक भाषा है, और दक्षिण-पूर्व एशिया तथा उससे आगे के बड़े चीनी समुदायों की भाषा है।", facts: () => [["में आधिकारिक", M.PLACES.filter(p => p.official).map(p => p.name).join(', ')]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.name} (${p.zh})। यहाँ मंदारिन को ${p.says}, ${p.en}${p.official ? '' : "; यहाँ यह आधिकारिक भाषा नहीं है"} कहा जाता है।`, facts: () => [['characters', p.script], ['status', p.official ? 'official' : "समुदाय की भाषा"]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.zh}): ${p.def}।`, facts: () => [['here', p.eg]] }])),
  letter: { text: "Atlas के लिए लिखा गया एक ईमेल: एक निमंत्रण। उद्देश्य वाक्य 2 है, वाक्य 1 नहीं; बाकी वे ब्योरे हैं जो David को चाहिए।", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "उद्देश्य और उसके ब्योरे" : p.main > 0.5 && p.back < 0.5 ? "उद्देश्य" : "अभी कुछ नहीं"]]; } },
  notice: { text: "एक समुदाय केंद्र की रिकॉर्ड की गई सूचना (Atlas के लिए लिखी गई): निर्देश-मार्गदर्शन। यह पहले अपना उद्देश्य बताती है, फिर चरण क्रम से।", facts: () => [['fee', `एक परिवार के ${M.GUIDE.fee} yuan`]] },
  steps: { text: "सूचना जो चरण देती है, वैसे ही बाँटे गए जैसे वह उन्हें देती है।", facts: s => { const g = M.guideU(M.U(s, 'guide')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['step', k < 0 ? "अभी कोई नहीं" : `${k + 1}: ${M.GUIDE.steps[k][1]}`]]; } },
  chart: { text: `${M.SURVEY.n} परिवारों का एक सर्वेक्षण (काल्पनिक): वे सप्ताहांत में परिवार के साथ क्या करते हैं। एक से अधिक उत्तर की अनुमति थी, इसलिए पट्टियों का जोड़ 100% से अधिक है।`, facts: () => M.SURVEY.rows.map(([z, en, v]) => [en, `${v}%`]) },
  key: { text: "वह पंक्ति जिसे रिपोर्ट अलग करती है: सामुदायिक गतिविधियाँ, जिनमें पाँच में से एक परिवार से भी कम भाग लेते हैं।", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "ऑडियो स्रोत: एक रिपोर्टर और एक पिता, Atlas के लिए लिखा गया, मंदारिन में बोला गया।", facts: () => [['lines', `${M.REPORT.length}`]] },
  tones: { text: "अक्षर ma के चार स्वर और तटस्थ स्वर, समय के साथ सुर (1 नीचा, 5 ऊँचा) के रूप में।", facts: () => M.MA.map(m => [`${m.zh} ${pinyin(m.py)}`, m.tone ? `स्वर ${m.tone} · ${m.chao}` : 'neutral']) },
  said: { text: "बोला जा रहा अक्षर, आवाज़ के चलने के साथ उसका सुर खींचा हुआ।", facts: s => { const m = M.MA[M.turn(s, 'tones', M.MA.length).k]; return [['now', `${m.zh} ${pinyin(m.py)}: ${m.en}`]]; } },
  sandhi: { text: "दो अक्षर। पहले का लिखित स्वर (नीला) वह स्वर नहीं है जो बोला जाता है।", facts: s => { const e = M.SANDHI[M.sandhiU(M.U(s, 'sandhi')).k]; return [['written', pinyin(e.py.join(' '))], ['said', pinyin(e.said)]]; } },
  spoken: { text: "स्वर जैसा वह वास्तव में बोला जाता है।", facts: s => { const e = M.SANDHI[M.sandhiU(M.U(s, 'sandhi')).k]; return [['rule', e.rule]]; } },
  family: { text: "तीन पीढ़ियों का एक परिवार: पीछे दादा-दादी, फिर माता-पिता और दोनों ओर एक चाचा/मामा, फिर बच्चे। पिता का पक्ष बाईं ओर।", facts: () => [['people', `${M.KIN.length}`]] },
  walk: { text: "我 से एक रिश्तेदार तक का संबंध, जैसे वक्ता उसे नाम देता है।", facts: s => { const t = M.KIN.find(x => x.key === M.WALK[M.turn(s, 'kin', M.WALK.length).k]); return [[t.zh, `${pinyin(t.py)}: ${t.en}`]]; } },
  measure: { text: "संख्या, मापक शब्द, संज्ञा। मापक शब्द (लाल) संज्ञा (नीली) को प्रकार के अनुसार छाँटता है।", facts: s => { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return [['now', `${m.n}${m.m}${m.noun}: ${m.en}`], ['why', m.why]]; } },
  sentence: { text: "चीनी क्रम में एक वाक्य: कर्ता, समय, स्थान, किसके साथ, फिर क्रिया।", facts: () => [["English", "मैं हर शाम घर पर दादी के साथ रात का खाना खाता हूँ।"], ["चीनी", M.ORDER.chinese.map(i => M.ORDER.words[i][0]).join('')]] },
  circ: { text: "घुमा-फिराकर कहना: वाक्य आगे चलता है, जहाँ शब्द होना था वहाँ एक वर्णन के साथ।", facts: () => [['description', M.GAP.fill.join('')]] },
  missing: { text: `वह शब्द जो वक्ता के पास नहीं है: ${M.GAP.missing}, ${M.GAP.en}। अंग्रेज़ी पर जाने से बात खो जाती है; वर्णन करने से बनी रहती है।`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  people: { text: "वार्ताकार (रिकॉर्ड किया हुआ) और आप। हर प्रश्न दो बार सुना जाता है; आप 40 सेकंड में उत्तर देते हैं।", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "चार प्रश्न, जो पहले से कभी देखे नहीं गए। कम से कम एक सांस्कृतिक तुलना का न्योता देता है।", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "एक सेट का स्रोत: पठन-खंड में एक पाठ (लेख, ईमेल, विज्ञापन, कहानी, चार्ट), श्रवण-खंड में एक रिकॉर्डिंग।", facts: () => [["परीक्षा में सेट", `${M.EXAM.sets}`]] },
  five: { text: "हर सेट में पाँच प्रश्न, अंग्रेज़ी में, स्रोत के क्रम में।", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
