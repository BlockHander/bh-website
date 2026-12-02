// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the article, the ad, the emails, the scripts) is written
// for Atlas, set inside lang="zh-Hans" (its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves
// it alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's
// wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/hi/js/speech.js';

const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "सुनें") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "अध्याय 4", title: "विज्ञान और प्रौद्योगिकी", sub: "आविष्कार शब्दों, आदतों और जीवन को कैसे बदलते हैं",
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
    fig: "चार महान आविष्कार",
  },
  {
    kicker: '4.1 · cultural products, practices, perspectives', title: "स्कैन करके भुगतान", sub: "एक उत्पाद, एक प्रथा, और उनके नीचे का मूल्य",
    body: `
      <p class="lede">Describe cultural products, practices and perspectives. Technology is culture too: what people adopt, and how fast, says what they value.</p>
      <p>In Chinese cities a market stall, a taxi or a noodle shop shows a printed card with a ${zh(M.PPP[0].zh, M.PPP[0].py)}, a QR code: the <b>product</b> (blue). The <b>practice</b> is ${zh(M.PPP[1].zh, M.PPP[1].py)}: the customer scans it with a phone and pays, for almost anything, often without carrying cash at all. Under both is a <b>perspective</b> (red): ${M.PPP[2].eg}.</p>
      <p>Be careful how you state a perspective. ‘Chinese people love technology’ is a generalization the rubric does not reward; ‘paying by phone spread quickly because it was faster and easier than cash, so people now expect convenience’ links the practice to a value with a reason.</p>
      <p>Useful words: ${zh('付钱', "fu4 qian2")} (pay), ${zh('现金', 'xian4jin1')} (cash), ${zh('方便', 'fang1bian4')} (convenient), ${zh('普遍', 'pu3bian4')} (widespread), ${zh('习惯', 'xi2guan4')} (habit; be used to).</p>`,
    cam: { target: [ST.qr, 1.4, 0], az: -20, el: 38, dist: 36 }, lit: 'perspective', look: {}, scene: 'qr',
    fig: "दृष्टिकोण पर खड़ा एक व्यवहार",
  },
  {
    kicker: '4.2 · words from their parts', title: "अंशों से बने शब्द", sub: "बिजली का दिमाग, हाथ की मशीन",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. In Chinese the first cue is inside the word: most words are two characters, and each character keeps a meaning.</p>
      <p>In the figure two parts (blue) slide together into a word (red):</p>
      <table class="data">${M.WORDS.map(w => row(zh(w.word), pinyin(w.py), w.parts.map(([z, en]) => `${zh(z)} ${en}`).join(' + '), w.en)).join('')}</table>
      <p>So an unknown word on the exam is rarely unknown all the way through. ${zh('网')} (net) appears in ${zh('网站', 'wang3zhan4')} (website), ${zh('网友', 'wang3you3')} (online friend), ${zh('上网', "shang4 wang3")} (go online); ${zh('机')} (machine) in ${zh('飞机', 'fei1ji1')} (airplane, ‘flying machine’), ${zh('机器人', 'ji1qi4ren2')} (robot, ‘machine person’).</p>
      <p>Long names shrink to two characters, as ${zh('高速铁路')} becomes ${zh('高铁')}: ${zh('北京大学')} is ${zh('北大')}. When you meet a two-character word you don’t know, ask what each part means, then check the guess against the sentence around it.</p>`,
    cam: { target: [ST.words, 0.8, 0.6], az: 0, el: 40, dist: 26 }, lit: 'word', look: {}, scene: 'words',
    fig: "दो अंश मिलकर एक शब्द बनाते हैं",
  },
  {
    kicker: '4.3 · words in context', title: "संदर्भ में एक शब्द", sub: "आसपास के वाक्य उसे समझाते हैं",
    body: `
      <p class="lede">दूसरा संकेत शब्द के बाहर है। ‘网购达人 का सबसे संभावित अर्थ क्या है?’ जैसे प्रश्न का उत्तर उससे पहले के वाक्य देते हैं।</p>
      <p>यह लेख पढ़िए, जो Atlas के लिए लिखा गया है (इसके लोग काल्पनिक हैं):</p>
      ${passage(M.ARTICLE.lines, M.ARTICLE.title)}
      <p>आकृति अंतिम वाक्य में नए शब्द (लाल) को प्रकाशित करती है: ${zh(M.ARTICLE.target)}। उससे पहले की पंक्तियाँ (नीली) सुराग हैं: दादी लियू ने ऑनलाइन किराना खरीदना सीखा, और अब अपने पड़ोसियों को सिखाती हैं। इसके अंश भी यही कहते हैं: ${zh('网购')} (ऑनलाइन खरीदारी) + ${zh('达人')} (विशेषज्ञ, उस्ताद)। तो: ${M.ARTICLE.guess}।</p>
      <p>तीन तरह के सुराग देखिए:</p>
      <ul>
        <li><b>व्याख्या</b>: अगला वाक्य बताता है कि उसका क्या अर्थ है (${zh('就是')}, ${zh('也就是说')}: यानी)।</li>
        <li><b>विरोध</b>: ${zh('以前……现在……')} या ${zh('可是')} बताता है कि शब्द किसी जानी हुई चीज़ का उलटा है।</li>
        <li><b>उदाहरण</b>: ${zh('比如')} (उदाहरण के लिए) उसके मामले गिनाता है।</li>
      </ul>
      <p>${zh('“网购达人”')} के चारों ओर के उद्धरण चिह्न भी एक संकेत हैं: चीनी लेखक नए या मज़ाकिया शब्द को उद्धरण चिह्नों में रखते हैं।</p>`,
    cam: { target: [ST.context, 2.4, 0], az: -6, el: 8, dist: 24 }, lit: 'article', look: {}, scene: 'context',
    fig: "शब्द, और उसे समझाने वाली पंक्तियाँ",
  },
  {
    kicker: '4.4 · connecting sources', title: "लेख और चार्ट", sub: "कौन-सी पंक्ति किस दावे का समर्थन करती है",
    body: `
      <p class="lede">Connect information within or across sources. In an Article and Chart set, at least one question asks which statement the chart supports, or what one source adds to the other.</p>
      <p>The chart (a hypothetical survey of ${M.LINK.n} adults in one city):</p>
      <table class="data">${M.LINK.rows.map(([z, en, v]) => row(zh(z), en, `${v}%`)).join('')}</table>
      <p>The article makes three claims. In the figure each claim (right) is tied in red to the row that supports it (left):</p>
      <ul>${M.LINK.claims.map(([z, en, r]) => `<li>${zh(z)}: ${en}। ${zh(M.LINK.rows[r][0])} से समर्थित, ${M.LINK.rows[r][2]}%।</li>`).join('')}</ul>
      <p>Two traps. A claim can be true and still have no row behind it (the article’s reasons, quotations and predictions are not in a chart). And watch the size words: ${zh('大部分', 'da4bu4fen5')} (most) needs more than half; ${zh('还不太普遍')} (not yet common) fits ${M.LINK.rows[2][2]}%, not ${M.LINK.rows[1][2]}%. Learn the comparisons the article uses: ${zh('A比B多得多')} (A is far more than B).</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 22, dist: 36 }, lit: 'link', look: {}, scene: 'link',
    fig: "हर दावा अपनी पंक्ति से बँधा",
  },
  {
    kicker: '4.5 · audio report', title: "एक ऑडियो रिपोर्ट", sub: "एक नई रेल, और बदलाव के दो पक्ष",
    body: `
      <p class="lede">Audio Report is a listening task type: a news-style report, often with a voice from someone it affects. Connecting what the reporter says with what the speaker adds is connecting sources again.</p>
      ${say(M.REPORT, "रिपोर्ट सुनिए", 'report')}
      <p>The report (written for Atlas) is about a small city and the high-speed train, ${zh('高铁')}. The figure lays out the trip on a time strip: ${M.TRIP.before} hours by bus before (blue), ${M.TRIP.after} hour by train now (red).</p>
      <ul>
        <li>The reporter gives the facts: ${zh(`以前要坐${['零', '一', '两', '三', '四', '五'][M.TRIP.before]}个小时的汽车`)}, now ${zh('只要一个小时')}.</li>
        <li>The commuter gives the effect on one life: ${zh('现在每个周五晚上坐高铁回家')}.</li>
        <li>The last line turns: ${zh('不过')} (however) introduces a downside, a shopkeeper whose business is worse. The word ${zh('反而', "fan3'er2")} (on the contrary) signals the unexpected result.</li>
      </ul>
      <p>Questions on reports like this ask for the main idea, a detail, the speaker’s attitude, and what the last part adds. Listen for the turn words: ${zh('不过')}, ${zh('但是')}, ${zh('反而')}, ${zh('另外')}.</p>`,
    cam: { target: [ST.report - 2, 0.8, 0.4], az: 0, el: 40, dist: 34 }, lit: 'train', look: {}, scene: 'report',
    fig: "पाँच घंटे, फिर एक",
  },
  {
    kicker: '4.6 · conversation', title: "एक बातचीत", sub: "दो आवाज़ें, और वे किस पर सहमत हैं",
    body: `
      <p class="lede">Conversation पाँच सुनने के कार्य-प्रकारों में से एक है: दो लोग बात कर रहे हैं, अक्सर विद्यार्थी। आपको यह अनुसरण करना है कि कौन क्या कहता है।</p>
      ${say(M.TALK, "बातचीत सुनिए")}
      <p>दो सहपाठी (Atlas के लिए लिखे गए) एक AI ऐप के बारे में बात करते हैं जो होमवर्क लिखता है। आकृति हर वक्ता को बारी-बारी से प्रकाशित करती है, और जो पंक्ति बोली जा रही है (लाल)।</p>
      <ul>
        <li>श्याओमेई का अनुभव: ${zh('它写得很快，可是有好几个地方是错的')}: तेज़, पर कई जगह गलत।</li>
        <li>वह इसकी जगह क्या करती है: ${zh('我只是用它帮我检查语法，作文还是自己写的')}: केवल व्याकरण जाँचने के लिए; निबंध वह अपने खुद लिखती है।</li>
        <li>दूसरी विद्यार्थी का निर्णय: ${zh('既能学习，又不会被老师批评')}: वह सीख सकती है और उसे डाँट नहीं पड़ेगी। ${zh('既……又……')} (दोनों … और …) दो फ़ायदों को जोड़ता है।</li>
      </ul>
      <p>Conversation के प्रश्न अक्सर इस पर खत्म होते हैं कि कोई कैसा महसूस करता है या आगे क्या करेगा। यहाँ रवैया स्वीकृति का है, जो ${zh('这个办法不错')} (यह तरीका अच्छा है) से दिखता है।</p>`,
    cam: { target: [ST.talk, 1.2, 1.2], az: -10, el: 30, dist: 22 }, lit: 'turns', look: {}, scene: 'talk',
    fig: "बारी-बारी से",
  },
  {
    kicker: '4.7 · promotional material', title: "विज्ञापन किसके लिए है?", sub: "पाठक हमेशा उपयोगकर्ता नहीं होता",
    body: `
      <p class="lede">Promotional Material asks for the audience and the purpose. In this ad, written for Atlas, the person who reads it and the person who uses the product are not the same.</p>
      ${passage(M.AD.lines)}
      <p>Line ${M.AD.audience + 1} (red) speaks to ${zh('您')}: ${zh(M.AD.lines[M.AD.audience])} (Your parents are getting older and you are not with them: can you be at ease?). The reader is the <b>buyer</b>, ${M.AD.buyer}; the watch is for the <b>user</b> (blue), ${M.AD.user}. The details prove it: ${zh('字大、声音大，老人一学就会')} (big characters, loud sound, older people learn it at once).</p>
      <p>Then the offer: a Spring Festival price of ${M.AD.price} yuan and ${zh('送给父母最好的礼物')}, the best gift for your parents. The ad sells on a perspective: grown children should look after their parents, even from far away.</p>
      <p>Note ${zh('一……就……')}: as soon as … (then) …: ${zh('一学就会')}, learn it and you can do it.</p>`,
    cam: { target: [ST.ad + 1.4, 1.8, 0.4], az: -8, el: 14, dist: 32 }, lit: 'people', look: {}, scene: 'ad',
    fig: "खरीदार और उपयोगकर्ता",
  },
  {
    kicker: '4.8 · cohesive devices', title: "जोड़ी में आने वाले संयोजक", sub: "हर उपवाक्य में एक",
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
    fig: "दो संयोजक, दो उपवाक्य",
  },
  {
    kicker: '4.9 · advice and idioms', title: "सलाह, और कुछ बँधे हुए वाक्यांश", sub: "ईमेल जो माँगता है, स्वाभाविक ढंग से कहा हुआ",
    body: `
      <p class="lede">Use examples to provide advice or information and to explain opinions. Many Email Response prompts ask for advice; the rubric rewards idiomatic and culturally relevant expressions.</p>
      <p>Ways to give advice, from friendly to careful:</p>
      <table class="data">${M.ADVICE.map(([z, en]) => row(zh(z), en)).join('')}</table>
      <p>Advice earns its point with an example or a reason: ${zh('我建议你先试用一个星期，因为很多应用第一个星期是免费的。')} (I suggest you try it for a week first, because many apps are free the first week.)</p>
      <p>A few set phrases, shown character by character in the figure:</p>
      <table class="data">${M.IDIOMS.map(i => row(zh(i.zh), pinyin(i.py), i.lit, i.en)).join('')}</table>
      <p>Use them where they fit, not to decorate: ${zh('骑自行车上学，又能锻炼身体，又能保护环境，真是一举两得。')} (Cycling to school is exercise and protects the environment: two gains from one action.) ${one('骑自行车上学，又能锻炼身体，又能保护环境，真是一举两得。')}</p>`,
    cam: { target: [ST.advice, 0.8, 0.6], az: 0, el: 40, dist: 26 }, lit: 'idiom', look: {}, scene: 'advice',
    fig: "एक मुहावरा, अक्षर-अक्षर करके",
  },
  {
    kicker: '4.10 · register', title: "मित्र को लिखना, प्रधानाचार्य को लिखना", sub: "वही अनुरोध दो दूरियों पर",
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
    fig: "मित्र के लिए पास, प्रधानाचार्य के लिए दूर",
  },
  {
    kicker: "परीक्षा · Email Response", title: "Email Response", sub: "दो अनुरोध, दो उत्तर, 8 अंक",
    body: `
      <p class="lede">परीक्षा का प्रश्न 4: किसी मित्र या समुदाय के सदस्य का ईमेल पढ़िए और ऐसा उत्तर टाइप कीजिए जो उसके <b>दोनों</b> अनुरोधों का जवाब दे। यह कुल अंकों का 7.5%, यानी ${M.EMAIL.points} अंक का है, और Story Narration के साथ 30 मिनट साझा करता है।</p>
      <p>एक अभ्यास ईमेल (Atlas के लिए लिखा गया):</p>
      ${both([`发件人：${M.EMAIL.from}`, `邮件主题：${M.EMAIL.subject}`])}
      ${passage(M.EMAIL.lines)}
      <p>पहले दोनों अनुरोध ढूँढिए: ${zh('应该有哪些活动？')} (कौन-सी गतिविधियाँ होनी चाहिए?) और ${zh('你愿意帮什么忙？')} (आप मदद करने के लिए कैसे तैयार हैं?)। आकृति उत्तर के चारों भाग बाँटती है; दोनों उत्तर लाल हैं:</p>
      <ol>${M.EMAIL.parts.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>अंकन पंक्तियाँ: ${M.EMAIL.rows.map(([r, n]) => `${r.toLowerCase()} ${n}`).join(', ')}। संदेश विकास 3 तभी देता है जब दोनों अनुरोधों का उत्तर प्रासंगिक ब्योरों के साथ दिया जाए; एक अनुरोध का अच्छा उत्तर 2 है। संगठन को अभिवादन और समापन चाहिए। भाषा नियंत्रण में रजिस्टर शामिल है: यह एक शिक्षक है, इसलिए ${zh('赵老师，您好！')}।</p>
      <p>दो मिनट योजना बनाइए, लगभग बीस मिनट लिखिए, और बाकी समय में पिनयिन सूची से गलत चुने गए अक्षरों को जाँचिए (${zh('再')} की जगह ${zh('在')}, ${zh('得')} की जगह ${zh('的')})।</p>`,
    cam: { target: [ST.email, 0.6, -0.4], az: -6, el: 50, dist: 24 }, lit: 'email', look: {}, scene: 'email',
    fig: "अभिवादन, दो उत्तर, समापन",
  },
  {
    kicker: "परीक्षा · मुक्त उत्तर", title: "मुक्त-उत्तर खंड", sub: "चार कार्य, आधे अंक",
    body: `
      <p class="lede">Section I में चार प्रश्न हैं, कुल अंकों का 50%, 40 से 45 मिनट। आकृति हर एक को उसके हिस्से की पट्टी के रूप में खड़ा करती है; जिन दो का आप यहाँ सबसे सटीक अभ्यास कर सकते हैं वे लेखन कार्य हैं।</p>
      <table class="data"><tr><th>प्रश्न</th><th>भाग</th><th>हिस्सा</th><th>समय</th></tr>${M.FRQ.map(f => row(f.q, f.part, `${f.share}%`, f.time)).join('')}</table>
      <ul>
        <li><b>Project Presentation</b> और <b>Project Q&A</b> आपके पाठ्यक्रम प्रोजेक्ट से आते हैं: जनवरी में जारी किया गया एक विषय, जिस पर शोध किया गया और जिसकी रूपरेखा आपके Personalized Project Reference में बनी, जो परीक्षा के दिन आपके पास होता है।</li>
        <li><b>Story Narration</b> चार चित्रों की कहानी सुनाता है (पिछले अध्याय में पढ़ाया गया); <b>Email Response</b> दो अनुरोधों का उत्तर देता है (इससे पहले का पृष्ठ)।</li>
        <li>आप लेखन कार्य टाइप करते हैं, सरलीकृत या पारंपरिक अक्षरों में। पिनयिन टाइप करने और सही अक्षर चुनने का अभ्यास कीजिए: CED विद्यार्थियों को ‘वांछित अक्षरों को टाइप करने और पहचानने का अभ्यास करते रहने’ की याद दिलाता है।</li>
      </ul>`,
    cam: { target: [ST.exam, 2, 0], az: -8, el: 18, dist: 30 }, lit: 'frq', look: {}, scene: 'exam',
    fig: "चार मुक्त-उत्तर कार्य",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  ...Object.fromEntries(M.FOUR.map((f, i) => [`f${i}`, { text: `${f.en}: ${f.zh}, चीनी स्कूलों में पढ़ाए जाने वाले चार महान आविष्कारों (四大发明) में से एक।`, facts: () => [['pinyin', pinyin(f.py)]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}: ${p.zh} (${pinyin(p.py)})।`, facts: () => [['here', p.eg]] }])),
  word: { text: "दो अक्षर, हर एक अपने अर्थ के साथ, मिलकर एक शब्द बनाते हैं।", facts: s => { const w = M.WORDS[M.turn(s, 'words', M.WORDS.length).k]; return [[w.word, `${pinyin(w.py)}: ${w.en}`], ['parts', w.parts.map(p => `${p[0]} ${p[1]}`).join(' + ')]]; } },
  article: { text: "Atlas के लिए लिखा गया एक लेख। नया शब्द अंतिम वाक्य में है; उससे पहले के वाक्य उसे समझाते हैं।", facts: () => [[M.ARTICLE.target, M.ARTICLE.guess]] },
  link: { text: `एक चार्ट (${M.LINK.n} वयस्कों का काल्पनिक सर्वेक्षण) और एक लेख के दावे, हर एक उस पंक्ति से बँधा जो उसका समर्थन करती है।`, facts: () => M.LINK.rows.map(([z, en, v]) => [en, `${v}%`]) },
  trip: { text: "हाई-स्पीड ट्रेन से पहले और बाद में, एक छोटे शहर से प्रांतीय राजधानी तक की यात्रा (Atlas के लिए लिखी गई)।", facts: () => [["बस से", `${M.TRIP.before} h`], ["ट्रेन से", `${M.TRIP.after} h`]] },
  train: { text: "वही यात्रा हाई-स्पीड ट्रेन से।", facts: () => [['saved', `${M.TRIP.before - M.TRIP.after} h`]] },
  radio: { text: "ऑडियो स्रोत: एक संवाददाता और एक यात्री, Atlas के लिए लिखा गया।", facts: () => [['lines', `${M.REPORT.length}`]] },
  speakers: { text: "Atlas के लिए लिखी एक बातचीत में दो सहपाठी। जो बोल रहा है वह रोशन है।", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [['speaking', M.TALK[k][0] === 'A' ? "सहपाठी" : "श्याओमेई"]]; } },
  turns: { text: "बातचीत की पंक्तियाँ, क्रम से; जो बोली जा रही है वह लाल है।", facts: s => { const k = M.talkU(M.U(s, 'talk')).k; return [[`line ${k + 1}`, M.TALK[k][1]]]; } },
  ad: { text: "Atlas के लिए लिखा गया एक विज्ञापन: बुज़ुर्ग माता-पिता के लिए एक स्मार्ट घड़ी, जो उनके वयस्क बच्चों को संबोधित है।", facts: () => [['price', `${M.AD.price} yuan`]] },
  people: { text: "खरीदार विज्ञापन पढ़ता है; उपयोगकर्ता घड़ी पहनता है।", facts: () => [['buyer', M.AD.buyer], ['user', M.AD.user]] },
  glue: { text: "जोड़ी वाले संयोजक: हर उपवाक्य में एक।", facts: s => { const g = M.GLUE[M.glueU(M.U(s, 'glue')).k]; return [[`${g.a} … ${g.b}`, g.en]]; } },
  idiom: { text: "एक बँधा हुआ वाक्यांश, पूरा का पूरा सीखा गया।", facts: s => { const i = M.IDIOMS[M.adviceU(M.U(s, 'advice')).k]; return [[i.zh, `${pinyin(i.py)}: ${i.en}`]]; } },
  register: { text: "रजिस्टर दूरी के रूप में: मित्र के पास, प्रधानाचार्य से दूर।", facts: () => [['friend', `${M.REG.friend.hi} … ${M.REG.friend.bye}`], ['principal', `${M.REG.formal.hi} … ${M.REG.formal.bye}`]] },
  email: { text: "Email Response के चार भाग: अभिवादन, दोनों उत्तर, समापन।", facts: () => M.EMAIL.rows.map(([r, n]) => [r, `${n} points`]) },
  frq: { text: "Section I, मुक्त उत्तर: कोर्स प्रोजेक्ट से दो बोलने के कार्य और दो लेखन कार्य।", facts: () => M.FRQ.map(f => [f.q, `${f.share}%`]) },
};
