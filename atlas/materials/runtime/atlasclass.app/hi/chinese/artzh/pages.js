// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the article, the poem, the scripts) is set inside
// lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves it alone, and
// voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; sources are in model.js's
// header. The CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage } from '../hant.js';
import { listen } from '/hi/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "सुनें") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const R = M.VISITS.rows;

export const PAGES = [
  {
    kicker: "अध्याय 3", title: "कला और रचनात्मकता", sub: "एक समुदाय क्या बनाता है, सँजोता है और दिखाता है",
    body: `
      <p class="lede">Unit 3 asks how art shapes daily life, and what a community’s art says about what it values.</p>
      <p>The CED frames the unit with four questions:</p>
      <ul>${M.QUESTIONS.map(([z, en]) => `<li>${zh(z)} ${en}</li>`).join('')}</ul>
      <p>The figure pins four places on UNESCO’s World Heritage List for their art and architecture:</p>
      <table class="data">${M.SITES.map(s => row(zh(s.zh), pinyin(s.py), `${s.en}, ${s.where}: ${s.what}`, `${s.year}`)).join('')}</table>
      <p>Living arts are on UNESCO’s list of intangible heritage too: ${M.ICH.map(([z, en, y]) => `${zh(z)} (${en}, ${y})`).join(', ')}. The unit’s contexts run from these to fashion and design, literature, and the performing arts.</p>
      <p>The skills it practises: reading data and trends, seeing how a text or talk is built, and, for the Project Presentation, organizing a talk with cohesive devices, using culturally relevant expressions, and researching real examples.</p>`,
    cam: { target: [ST.map + 2, 0, 2], az: 0, el: 64, dist: 92 }, lit: 's0', look: {}, scene: 'map',
    fig: "कलात्मक विरासत के चार स्थान",
  },
  {
    kicker: '3.1 · products, practices, perspectives', title: "उलटा 福", sub: "नए साल का एक दरवाज़ा, तीन तरह से पढ़ा गया",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art in daily life is full of them.</p>
      <p>Before the Spring Festival, families decorate their doors and windows. The <b>products</b> (blue) are the decorations: a red paper diamond with ${zh('福', 'fu2')} (good fortune) brushed on it, and paper-cuts for the windows, ${zh('窗花', 'chuang1hua1')}. Chinese paper-cut was inscribed on UNESCO’s intangible heritage list in ${M.ICH[0][2]}.</p>
      <p>The <b>practice</b>: many families paste the ${zh('福')} <i>upside down</i>, as the figure turns it. Why? The <b>perspective</b> (red) is in a pun. Upside down is ${zh('倒', 'dao4')}; arrived is ${zh('到', 'dao4')}: the same sound. ${zh('福倒了', "fu2 dao4 le5")} (fortune is upside down) sounds like ${zh('福到了', "fu2 dao4 le5")} (fortune has arrived). The door is a wish that the new year brings good fortune to the household.</p>
      <p>On the Project Presentation this is the move that earns cultural understanding: not ‘they put 福 on the door’ (a description), but why it is upside down, and what that says the family hopes for.</p>`,
    cam: { target: [ST.ppp - 0.8, 2.4, 0], az: -14, el: 16, dist: 32 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "सौभाग्य उलटा आता है",
  },
  {
    kicker: '3.2 · data points', title: "चार्ट पढ़ना", sub: "लेख और चार्ट: प्रश्न जो संख्या माँगता है",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Article and Chart is a reading task type: a text and a chart on one topic.</p>
      <p>The chart (a city museum, hypothetical): ${zh(M.VISITS.title)}. ${zh('万', 'wan4')} is ten thousand, and ${zh('人次', 'ren2ci4')} counts visits, not people (one person visiting twice is two).</p>
      <table class="data"><tr>${R.map(([y]) => `<th>${y}</th>`).join('')}</tr><tr>${R.map(([, v]) => `<td>${v}</td>`).join('')}</tr></table>
      <p>The article beside it (written for Atlas):</p>
      ${passage(M.ARTICLE, '博物馆的新观众')}
      <p>The figure lights the two bars the article compares. ${R[M.LOW][0]} is the lowest, ${R[M.LOW][1]}; ${R[M.HIGH][0]} the highest, ${R[M.HIGH][1]}: ${zh('四倍', "si4 bei4")}, ${M.TIMES} times as many. Careful with ${zh('倍')}: ${zh('是……的四倍')} means four times as many; ${zh('增加了三倍')} usually means it grew by three times, to four times as many.</p>
      <p>Questions mix the sources: the chart gives the number, the article gives the reason (${zh('夜游博物馆')}: the museum opened in the evenings). And ${zh('一下子', 'yi2xia4zi5')}, all at once, is the article’s word for the jump in ${R[4][0]}.</p>`,
    cam: { target: [ST.bars, 2.6, 0], az: -10, el: 16, dist: 44 }, lit: 'low', look: {}, scene: 'bars',
    fig: "सबसे कम दर्शक, और चार गुना",
  },
  {
    kicker: '3.3 · trends', title: "किसी प्रवृत्ति का वर्णन", sub: "संख्याओं वाली एक ऑडियो रिपोर्ट",
    body: `
      <p class="lede">ऑडियो रिपोर्टों में अक्सर संख्याएँ होती हैं, और प्रश्न पूछते हैं कि क्या बदला और कितना। चित्र उस प्रवृत्ति (लाल) को दिखाता है जिसका रिपोर्ट वर्णन करती है।</p>
      <p>रिपोर्ट सुनिए (Atlas के लिए लिखी गई; संख्याएँ काल्पनिक हैं):</p>
      ${say(M.REPORT, "रिपोर्ट सुनिए", 'report')}
      <table class="data"><tr>${M.TREND.rows.map(([y]) => `<th>${y}</th>`).join('')}</tr><tr>${M.TREND.rows.map(([, v]) => `<td>${v}%</td>`).join('')}</tr></table>
      <p>${M.TREND.rows[0][1]}% से ${M.TREND.rows.at(-1)[1]}% तक: ${zh('翻了一番', "fan1 le5 yi4 fan1")}, यह दोगुना हो गया। एकमात्र गिरावट (${zh('下降', 'xia4jiang4')}) ${M.TREND.rows[2][0]} है, और रिपोर्ट उसका कारण देती है: कक्षाएँ स्थगित थीं (${zh('停课', 'ting2ke4')})।</p>
      <p>बदलाव के शब्द:</p>
      <table class="data">${M.WORDS.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <p>प्रतिशत ‘सौ हिस्सों में से’ कहे जाते हैं: ${zh('百分之三十')} यानी 30%। CED कहता है कि पाठ्यक्रम की शुरुआत में चार्ट कठिन होते हैं ‘क्योंकि उन्हें शब्दावली नहीं आती’: संख्याओं से पहले ये शब्द सीख लीजिए।</p>`,
    cam: { target: [ST.trend, 2.8, 0], az: 0, el: 6, dist: 28 }, lit: 'traced', look: {}, scene: 'trend',
    fig: "दोगुना, बीच में एक गिरावट के साथ",
  },
  {
    kicker: '3.4 · organizing structures', title: "वार्ता कैसे बनी है", sub: "एक प्रस्तुति: पहले, फिर, अंत में, कुल मिलाकर",
    body: `
      <p class="lede">Identify organizing and/or rhetorical structures. Presentation is a listening task type: a talk, often by a student, and questions on how it is organized.</p>
      <p>Listen to a student’s talk on Peking opera masks, ${zh('京剧脸谱', "Jing1ju4 lian3pu3")} (written for Atlas):</p>
      ${say(M.TALK, "प्रस्तुति सुनिए", 'lecture')}
      <p>The figure deals out its five parts as the talk reaches each one:</p>
      <table class="data">${M.PARTS.map(([z, en]) => row(zh(z), en)).join('')}</table>
      <p>The middle point is the masks themselves. The colours tell the audience who a character is:</p>
      <table class="data">${M.MASKS.map(([z, en, means, who]) => row(zh(z), en, means, zh(who))).join('')}</table>
      <p>Structure questions ask what the speaker does first, how the points are ordered, or what an example is for (${zh('比如', 'bi3ru2')}: for example, introduces evidence). The words that open each part are the map: listen for them, and use them yourself.</p>`,
    cam: { target: [ST.talk, 1, 0], az: -8, el: 46, dist: 30 }, lit: 'parts', look: {}, scene: 'talk',
    fig: "पाँच भाग, क्रम से",
  },
  {
    kicker: '3.5 · cohesive devices', title: "विचारों को जोड़ना", sub: "जोड़ी में आने वाले संयोजक",
    body: `
      <p class="lede">Use a variety of cohesive devices. The CED warns that students lean on ‘and, but, and because’; Chinese connectors often come in pairs, one in each clause, and using them well is what the organization rows reward.</p>
      <p>The figure lifts the pair (red) around its two clauses:</p>
      <table class="data">${M.LINKS.map(l => row(zh(`${l.a}……${l.b}`), pinyin(l.py), l.en, zh(l.s))).join('')}</table>
      <ul>
        <li>The second word cannot be dropped as English drops it: ${zh('虽然……但是')} keeps both, where English says only although.</li>
        <li>With one subject, the first connector follows it: ${zh('她不但会画画……')}. With two subjects, it goes first: ${zh('不但她会画画，而且她的哥哥也会。')}</li>
        <li>For a sequence of points: ${zh('首先', 'shou3xian1')}, ${zh('其次', 'qi2ci4')}, ${zh('另外', 'ling4wai4')} (in addition), ${zh('最后', 'zui4hou4')}, ${zh('总之', 'zong3zhi1')}.</li>
      </ul>
      ${one('虽然京剧很难懂，但是我很喜欢看。', "सुनिए: 虽然……但是")}`,
    cam: { target: [ST.link, 0.6, 0.6], az: 0, el: 42, dist: 46 }, lit: 'link', look: {}, scene: 'link',
    fig: "संयोजकों की एक जोड़ी",
  },
  {
    kicker: '3.6 · measure words for art', title: "एक चित्र, एक कविता, एक पैगोडा", sub: "कला को जो मापक शब्द चाहिए",
    body: `
      <p class="lede">Chapter 1 में लोगों, किताबों और पशुओं के मापक शब्द आए थे। कला का वर्णन करने के लिए अपने मापक शब्द चाहिए: संख्या, मापक शब्द (लाल), संज्ञा (नीली)।</p>
      <table class="data">${M.MEASURE.map(m => row(zh(m.n + m.m + m.noun), pinyin(m.py), m.en, m.why)).join('')}</table>
      <p>${zh('这幅画')} (यह चित्र), ${zh('那首诗')} (वह कविता): मापक शब्द ${zh('这')} और ${zh('那')} के बाद भी आता है। सामान्य ${zh('个')} समझ लिया जाएगा, पर सही विशिष्ट शब्द उस शब्दावली और संरचनाओं की विविधता का हिस्सा है जिसका वर्णन प्रस्तुति की language-control पंक्ति करती है।</p>
      <p>pinyin में ${zh('一')} के स्वर पर ध्यान दीजिए: ${pinyin('yi4')} से पहले ${zh('幅')} और ${zh('首')}, ${pinyin('yi2')} से पहले ${zh('座')}, ${zh('件')} और ${zh('部')} के चौथे स्वरों से पहले (Chapter 1 के स्वर-परिवर्तन)।</p>`,
    cam: { target: [ST.measure, 0.6, 0.6], az: 0, el: 42, dist: 26 }, lit: 'measure', look: {}, scene: 'measure',
    fig: "कला के मापक शब्द",
  },
  {
    kicker: '3.7 · 是……的', title: "कब, कहाँ, कैसे बना", sub: "अतीत के किसी ब्योरे के लिए 是……的",
    body: `
      <p class="lede">किसी कलाकृति के बारे में बात करने का अर्थ अक्सर यह बताना होता है कि वह कब, कहाँ या कैसे बनी। जब घटना ज्ञात हो और ब्योरा ही मुख्य बात हो, तो चीनी भाषा ब्योरे को ${zh('是……的', "shi4 … de5")} से घेरती है।</p>
      <p>चित्र में ${zh('是')} और ${zh('的')} (नीले) ब्योरे (लाल) को अपनी जगह थामे रखते हैं:</p>
      <table class="data">${M.SHIDE.map(e => row(zh(e.w.join('')), e.focus, e.en)).join('')}</table>
      <p>पैगोडा असली है: Shanxi के Yingxian की लकड़ी की पैगोडा ${M.PAGODA} में बनी थी, और चीन में खड़ी सबसे पुरानी पूरी तरह लकड़ी की पैगोडा है।</p>
      <ul>
        <li>ब्योरा ${zh('是')} और क्रिया के बीच आता है: ${zh('你是什么时候来的？')} तुम कब आए?</li>
        <li>बोलचाल में ${zh('是')} छोड़ा जा सकता है; ${zh('的')} नहीं: ${zh('我昨天来的。')}</li>
        <li>किसी नई घटना के लिए इसके बजाय ${zh('了')} का उपयोग करें: ${zh('我昨天买了一幅画。')} मैंने कल एक चित्र खरीदा। बाद की घटना के बारे में पूछने पर यह ${zh('这幅画是在哪儿买的？')} बन जाता है</li>
      </ul>`,
    cam: { target: [ST.shide, 0.6, 0.8], az: 0, el: 44, dist: 44 }, lit: 'shide', look: {}, scene: 'shide',
    fig: "是 और 的 के बीच का ब्योरा",
  },
  {
    kicker: '3.8 · literary text', title: "एक कविता की संरचना", sub: "Li Bai, Quiet Night Thoughts",
    body: `
      <p class="lede">Literary Text एक पठन-कार्य है। यह भाषा की सबसे प्रसिद्ध कविताओं में से एक है, ${zh('李白', "Li3 Bai2")} (701–762) की, जैसी संकलन ${zh('唐诗三百首')} में छपी है:</p>
      ${passage(M.POEM.lines.map((l, i) => `${l}${i % 2 ? '。' : '，'}`), `${M.POEM.title} · ${M.POEM.author}`)}
      <table class="data">${M.POEM.lines.map((l, i) => row(pinyin(M.POEM.py[i]), M.POEM.en[i])).join('')}</table>
      ${one(M.POEM.lines.map((l, i) => `${l}${i % 2 ? '。' : '，'}`).join(''), "कविता सुनिए")}
      <p>इसकी संरचना चित्र में दिखती है, पाँच-पाँच वर्णों की चार पंक्तियाँ:</p>
      <ul>
        <li><b>तुक</b> (लाल): पंक्तियाँ 1, 2 और 4 एक ही अंतिम ध्वनि पर समाप्त होती हैं, ${pinyin('guang1')}, ${pinyin('shuang1')}, ${pinyin('xiang1')}।</li>
        <li><b>समानांतरता</b> (नीली): पंक्तियाँ 3 और 4 एक ही रूप से शुरू होती हैं, ${zh('举头')} (सिर उठाना) और ${zh('低头')} (सिर झुकाना), और ऊपर का चाँद दूर के घर में बदल जाता है।</li>
        <li><b>मोड़</b>: चाँदनी का पाले जैसा लगना (पंक्तियाँ 1–2) घर की याद बन जाता है (3–4)।</li>
      </ul>
      <p>पुराने संस्करणों में ${zh('看月光')} और ${zh('望山月')} पढ़ा जाता है; ऊपर का पाठ वही है जो स्कूली बच्चे सीखते हैं। परीक्षा में साहित्यिक पाठ के प्रश्न तथ्यों के साथ मनोदशा और रुख़ के बारे में भी पूछते हैं: यहाँ, एक यात्री की घर के लिए तड़प (${zh('思故乡')})।</p>`,
    cam: { target: [ST.poem, 0.4, 0.2], az: 0, el: 60, dist: 30 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "तुक और समानांतर पंक्तियाँ",
  },
  {
    kicker: '3.9 · rate and intonation', title: "ज़ोर से पढ़ना", sub: "स्वर और पंक्ति में ठहराव",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation patterns. The presentation’s delivery row asks for pacing and intonation the audience can follow.</p>
      <p>The graph paper plots the first line of the poem as it is read: each syllable’s tone (Chapter 1’s pitch scale), traced in red, and a pause (blue) after the second syllable.</p>
      <p>${zh(M.LINE.zh.join(''))}: ${pinyin(M.POEM.py[0])}, tones ${M.LINE.tones.join(' ')}. Five-character lines are read in two beats, two syllables and then three: ${zh('床前')} / ${zh('明月光')}.</p>
      <ul>
        <li>Keep each tone whole even when you speed up; it is the tones that let a listener follow a fast speaker.</li>
        <li>Pause at the joints of meaning, not mid-phrase: after ${zh('首先')}, after a topic, before ${zh('但是')}.</li>
        <li>A steady rate beats a fast one: the delivery row asks that the audience can follow you without effort.</li>
      </ul>
      ${one('床前明月光', "सुनिए: पंक्ति 1")}`,
    cam: { target: [ST.voice, 2.7, 0], az: 0, el: 6, dist: 30 }, lit: 'reading', look: {}, scene: 'voice',
    fig: "दो खंड, फिर तीन",
  },
  {
    kicker: '3.10 · idiomatic expressions', title: "अजगर की आँखें बनाना", sub: "कला के बारे में चार-वर्णों के मुहावरे",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Chinese has thousands of four-character idioms, ${zh('成语', 'cheng2yu3')}, many with a story behind them.</p>
      <p>${zh('画龙点睛', "hua4 long2 dian3 jing1")}: paint a dragon, dot its eyes. A ninth-century history of painting tells of the painter ${zh('张僧繇', "Zhang1 Seng1yao2")}, who painted dragons on a temple wall without eyes, saying that if he dotted them they would fly away. People thought it nonsense and insisted; he dotted two, and those two flew off in thunder, while the eyeless ones stayed on the wall. The idiom now means ${M.IDIOM.means}.</p>
      <p>The figure lights the four characters in turn; the last, the eye ${zh('睛')}, is the point.</p>
      <table class="data">${M.MORE.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <p>Used well, one idiom lifts a presentation: ${zh('这幅画的颜色很简单，可是那一点红色真是画龙点睛。')} (The painting’s colours are simple, but that one touch of red really brings it to life.) Used wrongly, it stands out; choose one or two you are sure of.</p>`,
    cam: { target: [ST.idiom, 0.8, 0.6], az: 0, el: 40, dist: 28 }, lit: 'eye', look: {}, scene: 'idiom',
    fig: "आँख अजगर में जान डालती है",
  },
  {
    kicker: '3.11 · research', title: "किसी विषय पर शोध", sub: "हर दावा एक स्रोत से जुड़ा",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The Project Presentation rewards what you found, not what you assumed.</p>
      <p>The CED names the habit to avoid: students ‘often use generalizations, personal anecdotes, and even stereotypes rather than researched examples’, and it suggests credible sources: reputable news outlets, cultural institutions, government, and authentic media from the target culture.</p>
      <p>The figure ties each claim about the qipao (${zh('旗袍', 'qi2pao2')}) to its source (notes written for Atlas):</p>
      <table class="data">${M.RESEARCH.claims.map(([z, en], i) => row(zh(z), en, `${zh(M.RESEARCH.sources[i][0])} · ${M.RESEARCH.sources[i][1]}`)).join('')}</table>
      <p>A claim with no tie, like ${zh(M.RESEARCH.weak)} (${M.RESEARCH.weakEn}), is a generalization, and a wrong one: it costs the cultural-understanding row.</p>
      <p>Cite as you speak: ${zh('根据……', 'gen1ju4')} (according to), ${zh('……的文章说', "de5 wen2zhang1 shuo1")} (…’s article says), ${zh('我在……上看到', "wo3 zai4 … shang4 kan4dao4")} (I saw on…).</p>`,
    cam: { target: [ST.research, 1.6, 0], az: 0, el: 20, dist: 38 }, lit: 'sources', look: {}, scene: 'research',
    fig: "स्रोतों से जुड़े दावे",
  },
  {
    kicker: '3.12 · the Project Presentation', title: "Project Presentation", sub: `तैयारी के ${M.PREP} मिनट, बोलने के ${M.SPEAK}, ${M.POINTS} बिंदु`,
    body: `
      <p class="lede">परीक्षा का पहला प्रश्न, अंकों का 20%। आप जनवरी में Course Project Packet में जारी विषय पर शोध करते हैं, एक रूपरेखा (आपका Personalized Project Reference) जमा करते हैं, और परीक्षा के दिन उसे सामने रखकर तैयारी के लिए ${M.PREP} मिनट और प्रस्तुति के लिए ${M.SPEAK} मिनट पाते हैं।</p>
      <p>${M.POINTS} बिंदु, पंक्ति दर पंक्ति (चित्र हर एक को रोशन करता है):</p>
      <table class="data">${M.ROWS.map(([n, p, w]) => row(n, `${p}`, w)).join('')}</table>
      <p>Suzhou कढ़ाई पर एक आदर्श वार्ता की शुरुआत सुनिए, ${zh('苏绣', 'Su1xiu4')} (Atlas के लिए लिखी गई):</p>
      ${say(M.MODEL, "आदर्श वार्ता सुनिए", 'lecture')}
      <p>यह क्या करती है: यह विषय का नाम बताती है, तीन कारक क्रम से देती है (${zh('首先')}, ${zh('其次')}, ${zh('另外')}), उदाहरणों से उनका समर्थन करती है (एक कृति को सिलने में महीने लगते हैं; अब इसके लिए स्कूल हैं), और इस परंपरा को एक दृष्टिकोण से जोड़ती है (${zh('慢慢做、做到最好的精神')}: किसी काम को धीरे-धीरे और जितना अच्छा हो सके उतना अच्छा करने का मूल्य)। फिर वह ${zh('总之')} पर समाप्त होती है।</p>
      <p>तीन मिनट कम हैं। तीन कारकों की योजना बनाइए, हर एक के लिए एक उदाहरण, हर एक के लिए दृष्टिकोण पर एक वाक्य, और शुरुआत और अंत की एक-एक पंक्ति जो आपको कंठस्थ हो।</p>`,
    cam: { target: [ST.rubric, 0.6, 0.6], az: 0, el: 40, dist: 44 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "पाँच पंक्तियों में ग्यारह बिंदु",
  },
  {
    kicker: "परीक्षा · मुक्त उत्तर", title: "मुक्त उत्तर", sub: "चार कार्य, आधे अंक",
    body: `
      <p class="lede">Section I में चार कार्य हैं, परीक्षा का 50%: दो बोले जाने वाले, दो लिखे जाने वाले।</p>
      <table class="data"><tr><th>कार्य</th><th></th><th>भार</th><th>समय</th></tr>${M.FRQ.map(f => row(f.name, zh(f.zh), `${f.weight}%`, f.time)).join('')}</table>
      <ul>
        <li><b>Project Presentation</b> और <b>Q&amp;A</b> (चित्र में लाल) आपके पाठ्यक्रम-प्रोजेक्ट पर आधारित हैं; ये बोले और रिकॉर्ड किए जाते हैं।</li>
        <li><b>Story Narration</b> (चार चित्रों से एक कहानी) और <b>Email Response</b> (किसी मित्र या समुदाय के सदस्य को उत्तर) किसी भी लिपि में टाइप किए जाते हैं, और उनका प्रोजेक्ट से कोई संबंध नहीं है। दोनों के लिए आपके पास 30 मिनट हैं।</li>
      </ul>
      <p>चारों में जो समान है, CED के शब्दों में हर कार्य के लिए: ‘प्रवाह बढ़ाने वाले शब्दों और वाक्यांशों’ के साथ तर्कसंगत संगठन, और ‘शब्दावली और व्याकरणिक संरचनाओं की विविधता’। इस अध्याय के संयोजक और संरचनाएँ चारों के काम आती हैं।</p>`,
    cam: { target: [ST.frq, 1.8, 0.6], az: -8, el: 20, dist: 40 }, lit: 'section', look: {}, scene: 'frq',
    fig: "भार के अनुसार Section I",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "चीन और उसके पड़ोसी। पिन UNESCO की विश्व धरोहर सूची के चार स्थानों को उनकी कला और वास्तुकला के लिए चिह्नित करते हैं।", facts: () => [['places', `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map((s, i) => [`s${i}`, { text: `${s.zh}, ${s.en} (${s.where}): ${s.what}.`, facts: () => [["विश्व धरोहर सूची", `${s.year}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.zh})।`, facts: () => [['here', p.eg]] }])),
  chart: { text: `एक शहर के संग्रहालय में साल भर के दर्शन, ${M.VISITS.unit} में (दसियों हज़ार; काल्पनिक)।`, facts: () => R.map(([y, v]) => [`${y}`, `${v}`]) },
  low: { text: "चार्ट में सबसे कम दर्शन।", facts: () => [[`${R[M.LOW][0]}`, `${R[M.LOW][1]} ${M.VISITS.unit}`]] },
  high: { text: `सबसे अधिक दर्शन: सबसे कम का ${M.TIMES} गुना, 四倍।`, facts: () => [[`${R[M.HIGH][0]}`, `${R[M.HIGH][1]} ${M.VISITS.unit}`]] },
  trend: { text: "किसी शहर के प्राथमिक विद्यार्थियों का पारंपरिक-कला कक्षा (सुलेख, चित्रकला, लोक संगीत) में हिस्सा, साल दर साल (काल्पनिक)।", facts: () => M.TREND.rows.map(([y, v]) => [`${y}`, `${v}%`]) },
  traced: { text: "पहले साल से खींची गई प्रवृत्ति: एक गिरावट, फिर दोगुने तक वृद्धि।", facts: () => [['from', `${M.TREND.rows[0][1]}%`], ['to', `${M.TREND.rows.at(-1)[1]}% (×${M.DOUBLE})`]] },
  parts: { text: "एक वार्ता के पाँच भाग, जैसे-जैसे वे आते हैं: एक परिचय, तीन बिंदु, एक निष्कर्ष।", facts: s => { const g = M.talkU(M.U(s, 'talk')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['now', k < 0 ? "अभी कोई नहीं" : `${M.PARTS[k][0]} · ${M.PARTS[k][1]}`]]; } },
  link: { text: "एक जोड़ीदार संयोजक: हर उपवाक्य से पहले एक शब्द, दोनों ज़रूरी।", facts: s => { const l = M.LINKS[M.turn(s, 'link', M.LINKS.length).k]; return [['now', l.s], ['means', l.en]]; } },
  measure: { text: "संख्या, मापक शब्द, संज्ञा। मापक शब्द (लाल) संज्ञा (नीली) को प्रकार के अनुसार छाँटता है।", facts: s => { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return [['now', `${m.n}${m.m}${m.noun}: ${m.en}`], ['why', m.why]]; } },
  shide: { text: "是……的 पहले हो चुकी किसी बात का ब्योरा (कब, कहाँ, कैसे) बाँधता है।", facts: s => { const e = M.SHIDE[M.turn(s, 'shide', M.SHIDE.length).k]; return [['now', e.w.join('')], ['detail', e.focus]]; } },
  poem: { text: `${M.POEM.title}, ${M.POEM.author} (Tang) द्वारा: पाँच-पाँच वर्णों की चार पंक्तियाँ। पंक्तियाँ 1, 2 और 4 में तुक है; पंक्तियाँ 3 और 4 समानांतर हैं।`, facts: () => [['rhymes', "光 霜 乡"], ['parallel', "举头 · 低头"]] },
  voice: { text: "कविता की पहली पंक्ति समय के साथ सुर के रूप में: स्वर 2 2 2 4 1, दूसरे अक्षर के बाद एक ठहराव के साथ।", facts: () => [['beats', '2 + 3']] },
  reading: { text: "पढ़ा जा रहा अक्षर, उसका सुर खींचा हुआ।", facts: s => { const u = M.voiceU(M.U(s, 'voice')), k = Math.min(Math.floor(u * 5), 4); return [['now', `${M.LINE.zh[k]}: स्वर ${M.LINE.tones[k]}`]]; } },
  idiom: { text: `画龙点睛: ${M.IDIOM.means}.`, facts: () => M.IDIOM.zh.map((c, i) => [c, `${pinyin(M.IDIOM.py[i])}: ${M.IDIOM.en[i]}`]) },
  eye: { text: "आँख: कहानी में वह बिंदु जिसने चित्रित अजगर को उड़ा दिया।", facts: () => [['story', "历代名画记, 9th century"]] },
  sources: { text: "qipao पर शोध-नोट्स (Atlas के लिए लिखे गए): बाईं ओर स्रोत, दाईं ओर दावे, हर एक जुड़ा हुआ।", facts: () => M.RESEARCH.sources.map(([z, en]) => [z, en]) },
  rubric: { text: `Project Presentation के ${M.POINTS} बिंदु पाँच पंक्तियों में।`, facts: s => { const r = M.ROWS[M.rubricU(M.U(s, 'rubric')).k]; return [[r[0], `${r[1]} points`], ["माँगता है", r[2]]]; } },
  section: { text: "Section I: चार मुक्त-उत्तर कार्य, अंकों का 50%।", facts: () => M.FRQ.map(f => [f.name, `${f.weight}%`]) },
};
