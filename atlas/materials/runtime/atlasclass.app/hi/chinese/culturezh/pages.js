// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the ad, the column, the scripts) is written for Atlas,
// set inside lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves it
// alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's wording
// (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage } from '../hant.js';
import { listen } from '/hi/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "सुनें") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const T = t => `<span lang="zh-Hant">${t}</span>`;
const H = t => `<span lang="zh-Hans">${t}</span>`;   // simplified alone, where the page sets the traditional beside it itself

export const PAGES = [
  {
    kicker: "अध्याय 2", title: "भाषा और संस्कृति", sub: "एक भाषा, दो लिपियाँ, और शब्दों के भीतर की संस्कृति",
    body: `
      <p class="lede">Unit 2 asks how a language and the culture that speaks it shape each other, and how both change.</p>
      <p>The CED’s essential questions:</p>
      <ul>${M.ESSENTIAL.map(([z, en]) => `<li>${zh(z)} ${en}</li>`).join('')}</ul>
      <p>The figure starts with the most visible change of all. Mainland China simplified hundreds of characters in the 1950s and 1960s, and Malaysia’s Chinese schools and Singapore (too small for this map’s tiles) write the simplified forms (red): ${H('汉字')}. Taiwan and Hong Kong (blue), and Macau, kept the traditional ones: ${T('漢字')}. It is one language either way, read aloud the same: hànzì, Chinese characters.</p>
      <p>The unit’s reading and listening practice four task types: Audio Report, Conversation, Article and Promotional Material, with two learning objectives, the <b>audience</b> a text is for and its <b>point of view, tone or attitude</b>. Its writing builds toward the Email Response and the Story Narration: register, idioms, organization and the written conventions of Chinese, its characters and punctuation.</p>
      <p>Characters come first, because they are the convention every written answer is read in.</p>`,
    cam: { target: [ST.map, 0, 0], az: 0, el: 64, dist: 72 }, lit: 'p0', look: {}, scene: 'map',
    fig: "हर लिपि कहाँ लिखी जाती है",
  },
  {
    kicker: '2.1 · how characters are built', title: "दो अर्थ मिलकर तीसरा बनाते हैं", sub: "संयुक्त भावचित्र",
    body: `
      <p class="lede">Use standard conventions of written language. In Chinese the first convention is the character itself, and characters are built from parts.</p>
      <p>A few characters put two meanings side by side to make a third. In the figure, two part tiles (red) slide together and the whole character (blue) rises:</p>
      <table class="data">${M.IDEO.map(c => row(zh(c.parts.join(' + ')), c.glosses.join(' + '), `= ${zh(c.ch)}`, pinyin(c.py), c.en)).join('')}</table>
      <p>A woman with a child is good; the sun and the moon together are bright; a person leaning on a tree is resting. These are the explanations the characters have been taught with for centuries, and they make good memory hooks, though they are not how most characters work (the next page).</p>
      <p>Parts change shape to fit: 人 (person) becomes ${zh('亻')} on the left of a character, 水 (water) becomes ${zh('氵')}, 心 (heart) becomes ${zh('忄')}. Knowing these left-hand forms lets you see the parts in a character you have never met.</p>`,
    cam: { target: [ST.build, 0.6, 0.6], az: 0, el: 48, dist: 18 }, lit: 'whole', look: {}, scene: 'build',
    fig: "दो भाग, एक वर्ण",
  },
  {
    kicker: '2.2 · meaning and sound', title: "एक अर्थ-भाग और एक ध्वनि-भाग", sub: "अर्थ-ध्वनि संयुक्त वर्ण",
    body: `
      <p class="lede">अधिकतर वर्ण (सामान्य अनुमानों के अनुसार 80% से अधिक) अर्थ का संकेत देने वाले एक भाग, मूलांश, को ध्वनि का संकेत देने वाले एक भाग से जोड़ते हैं।</p>
      <ul>${M.PHONO.map(c => `<li>${zh(c.ch)} ${pinyin(c.py)} (${c.en}) = ${H(c.rad)} (${c.radEn}) + ${H(c.snd)} (${pinyin(c.sndPy)}).</li>`).join('')}</ul>
      <p>${zh('妈')} में ध्वनि-भाग की ध्वनि अब भी लगभग वही है (mǎ, mā)। ${zh('河')} में वह खिसक गई है (kě, hé): संकेत पुराना है, और तब से सदियों में ध्वनियाँ बदल गई हैं।</p>
      <p>चित्र चार वर्णों को एक पंक्ति में रखता है जो एक ही ध्वनि-भाग साझा करते हैं, ${zh('青')} ${pinyin(M.QING.py)} (नीला), और हर मूलांश (लाल) को बारी-बारी से रोशन करता है:</p>
      <table class="data">${M.QING.rows.map(r => row(`${H(r.rad)} + ${H('青')}`, r.radEn, `= ${zh(r.ch)}`, pinyin(r.py), r.en)).join('')}</table>
      <p>चारों का उच्चारण qing है, अलग-अलग स्वरों में, और मूलांश आपको क्षेत्र बताता है: स्वच्छ के लिए पानी, धूप वाले के लिए सूर्य, आमंत्रित करने के लिए वाणी, भावना के लिए हृदय। शब्दकोश मूलांशों के अनुसार क्रमबद्ध होते हैं (1716 के Kangxi Dictionary में ${M.COMMON.radicals} थे)। 1988 की प्रचलित वर्णों की सूची में ${M.COMMON.common.toLocaleString('en-US')} आम और ${M.COMMON.less.toLocaleString('en-US')} कम आम वर्ण दिए गए हैं।</p>
      <p>परीक्षा में आप टाइप करते हैं, इसलिए वर्ण बनाते नहीं, चुनते हैं, पर भाग ही वह तरीका हैं जिससे आप जिस सूची में से चुनते हैं उसमें ${zh('请')} को ${zh('情')} से अलग पहचानते हैं।</p>`,
    cam: { target: [ST.sound + 0.6, 0.6, 0], az: 0, el: 56, dist: 34 }, lit: 'q2', look: {}, scene: 'sound',
    fig: "एक ध्वनि-भाग, चार मूलांश",
  },
  {
    kicker: '2.3 · simplified and traditional', title: "सरलीकृत और पारंपरिक", sub: "एक भाग को एक बार बदलिए, और उससे बने हर वर्ण में बदलाव आ जाता है",
    body: `
      <p class="lede">सरलीकरण ने वर्णों को एक-एक करके दोबारा नहीं बनाया। अधिकांश में किसी घटक को सरल किया गया, और उस घटक से बना हर वर्ण उसके साथ बदल गया।</p>
      <p>चित्र में हर पारंपरिक घटक (नीला) अपने बने सरलीकृत रूप (लाल) के बगल में खड़ा है:</p>
      <table class="data">${M.SIMP.map(r => row(`${T(r.trad)} → ${H(r.simp)}`, r.en, r.eg.map(e => `${T(e[0])} → ${H(e[1])} ${pinyin(e[2])}, ${e[3]}`).join('<br>'))).join('')}</table>
      <p>तो जब आप ${T('言')} → ${H('讠')} जान लेते हैं, तो आप ${T('說話')} को ${H('说话')} और ${T('請')} को ${H('请')} पढ़ सकते हैं। कई आम वर्ण बिल्कुल नहीं बदले: ${zh('人')}, ${zh('大')}, ${zh('中')}, ${zh('好')}, ${zh('家')}।</p>
      <p>परीक्षा क्या पूछती है:</p>
      <ul>
        <li>हर पाठ और ऑडियो स्क्रिप्ट दोनों रूपों में दी जाती है; जो आपने सीखा है वही पढ़िए।</li>
        <li>किसी में भी लिखिए, पर एक में ही टिके रहिए: जिस उत्तर में ${H('说')} और ${T('話')} मिले हों, वह लिखित परिपाटियों पर लापरवाह नियंत्रण जैसा लगता है।</li>
        <li>इस पुस्तक में, तुलना के लिए किसी भी पठन के नीचे पारंपरिक रूप खोलिए।</li>
      </ul>`,
    cam: { target: [ST.simp + 1.4, 0.6, 0], az: 0, el: 56, dist: 28 }, lit: 's0', look: {}, scene: 'simp',
    fig: "एक घटक, पहले और बाद",
  },
  {
    kicker: '2.4 · intended audience', title: "यह किसके लिए है?", sub: "प्रचार-सामग्री और उसके पाठक",
    body: `
      <p class="lede">Determine the intended audience. Promotional Material (an ad, a flyer, a web page that invites or sells) usually says who it wants, if you read the small lines.</p>
      <p>This ad was written for Atlas (the camp is hypothetical):</p>
      ${passage(M.AD.lines)}
      <p>The audience lines are lit red: line 2, ${zh('你是在海外长大的华裔青少年吗？')} (Are you a teenager of Chinese descent who grew up abroad?), and line 4: students aged ${M.AD.ages[0]} to ${M.AD.ages[1]} who speak a little Chinese. ${zh('寻根', 'xun2gen1')}, ‘seeking roots’, in the title says the same thing in two characters.</p>
      <p>Audience questions on the exam read like this: ‘For whom is the advertisement intended?’ The wrong choices are people the ad mentions without addressing (the parents whose hometown it is) or people near the audience (any student of Chinese; adult travellers). Read the details as a reader would act on them: ${M.AD.fee.toLocaleString('en-US')} yuan, airfare not included, sign up by May 1.</p>
      <p>A cultural reference to explain, as the CED asks: ${zh('粽子', 'zong4zi5')} are sticky-rice parcels wrapped in leaves, made for the Dragon Boat Festival, ${zh('端午节')}. ${zh('欲报从速')} is a set phrase of ads: if you want to sign up, hurry.</p>`,
    cam: { target: [ST.read - 5, 2.6, 0], az: -6, el: 8, dist: 20 }, lit: 'ad', look: {}, scene: 'read',
    fig: "वे पंक्तियाँ जो पाठक का नाम लेती हैं",
  },
  {
    kicker: '2.5 · point of view and tone', title: "लेखक क्या सोचता है?", sub: "एक लेख: एक मत बताया गया, दूसरे का उत्तर दिया गया",
    body: `
      <p class="lede">Determine the point of view, perspective, tone or attitude. Opinion pieces often state someone else’s view first, then turn.</p>
      <p>This column was written for Atlas:</p>
      ${passage(M.COLUMN.lines, M.COLUMN.title)}
      <p>Sentence ${M.COLUMN.other[0] + 1} (blue) is the parents’ worry: that online language makes children’s essays careless. Sentence ${M.COLUMN.own[0] + 1}, ${zh('我却不这么看')} (but I don’t see it that way), is the turn, and everything after it (red) is the writer’s own view: language is alive, and online words can make Chinese livelier, as long as students know which words suit which occasion.</p>
      <p>Words that signal the turn: ${zh('却', 'que4')}, ${zh('但是', 'dan4shi4')}, ${zh('不过', 'bu2guo4')}, ${zh('其实', 'qi2shi2')} (actually). Words that set the tone: ${zh('担心')} (worried), ${zh('支持')} (support), ${zh('反对')} (oppose), ${zh('怀疑')} (doubtful), ${zh('乐观')} (optimistic).</p>
      <p>On the exam the question is in English (‘What is the writer’s attitude toward online language?’) and the choices are words like supportive, critical, worried, indifferent. The key is the writer’s view, not a view the writer reports.</p>`,
    cam: { target: [ST.read + 5, 2.6, 0], az: 6, el: 8, dist: 20 }, lit: 'column', look: {}, scene: 'read',
    fig: "मोड़, और उसके बाद का मत",
  },
  {
    kicker: '2.6 · conversation', title: "एक बातचीत", sub: "रुख़ के लिए सुनना: युग्म और उलटा 福",
    body: `
      <p class="lede">Conversation एक श्रवण-कार्य है: दो लोग बात करते हैं, और प्रश्न पूछते हैं कि किस बारे में, हर कोई क्या कहता है, और वे कैसा महसूस करते हैं।</p>
      <p>Spring Festival से एक सप्ताह पहले दो विद्यार्थियों की बातचीत सुनिए (Atlas के लिए लिखी गई):</p>
      ${say(M.TALK, "बातचीत सुनिए")}
      <p>चित्र दिखाता है कि वे किस बारे में बात कर रहे हैं। ${zh('春联', 'chun1lian2')} युग्म हैं: शुभकामनाओं की दो मेल खाती पंक्तियाँ जो लाल कागज़ पर लिखी जाती हैं और दरवाज़े के दोनों ओर चिपकाई जाती हैं, ऊपर एक पट्टी, ${zh('横批', 'heng2pi1')}, के साथ। फिर अकेला वर्ण ${zh('福', 'fu2')} (सौभाग्य), उलटा चिपकाया हुआ, एक श्लेष के लिए जिसे लड़की समझाती है: ${zh('倒', 'dao4')} (उलटा) की ध्वनि ${zh('到', 'dao4')} (पहुँचना) जैसी है, इसलिए ‘福 उलटा है’ सुनने में ‘सौभाग्य आ गया’ जैसा लगता है।</p>
      <p>रुख़ छोटे शब्दों में है: Mark अपनी सुलेख-कला के बारे में विनम्र है (${zh('写得不好看')}), राहत महसूस करता और उत्सुक है (${zh('太好了！')}), और सीखकर प्रसन्न है (${zh('原来是这样！')}: तो यह कारण था!)। बातचीत के लिए CED की सलाह: सुनने से पहले जान लीजिए कि हर प्रश्न क्या पूछता है, ताकि ब्योरा गुज़रते ही आप उसे पकड़ लें।</p>`,
    cam: { target: [ST.door, 3.2, 0], az: -10, el: 10, dist: 22 }, lit: 'fu', look: {}, scene: 'door',
    fig: "युग्म, और पलटा हुआ 福",
  },
  {
    kicker: '2.7 · audio report', title: "एक ऑडियो रिपोर्ट", sub: "pinyin टाइप करना, और लिखना भूल जाना",
    body: `
      <p class="lede">Audio Report is the other listening task type of this unit: a news-style report, often with a voice or two besides the reporter.</p>
      <p>Listen (written for Atlas; the survey is hypothetical):</p>
      ${say(M.REPORT, "रिपोर्ट सुनिए", 'report')}
      <p>The figure shows how most people now write Chinese: they type the pinyin (blue), without tones, and pick the character from a list of everything with that sound. Typing ${M.INPUT.py} offers ${M.INPUT.cands.map(c => zh(c)).join(' ')}; to write ${zh(M.INPUT.word)} you pick ${zh(M.INPUT.cands[M.INPUT.want])} (red).</p>
      <p>The report’s topic is a side effect: ${zh('提笔忘字', "ti2 bi3 wang4 zi4")}, picking up a pen and forgetting a character. The question ‘What does 提笔忘字 most likely mean?’ is answered from the report’s own explanation (working out words from context), which follows it at once: ${zh('拿起笔来，却想不起一个常用字怎么写')}.</p>
      <p>Points of view: the student admits it happens to him; the teacher is not too worried (${zh('不必太担心')}). For the exam, the same skill: you type your Story Narration and Email Response this way, so read the candidate list with care, and reread for the right character with the right sound.</p>`,
    cam: { target: [ST.input, 0.6, 0], az: 0, el: 50, dist: 18 }, lit: 'cands', look: {}, scene: 'input',
    fig: "qing टाइप किया, 请 चुना",
  },
  {
    kicker: '2.8 · register', title: "तुम और आप", sub: "你, 您, और लोगों को पुकारे जाने वाले संबोधन",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. Chinese marks respect in the pronoun and, even more, in how you name someone.</p>
      <p>The figure sets a distance for each person you speak to: close for an equal, wide (red) for someone older or in authority:</p>
      <table class="data">${M.REG.map(r => row(r.to, zh(r.zh), r.formal ? "您: आदरसूचक" : "你: सादा")).join('')}</table>
      <ul>
        <li>${zh('您', 'nin2')} is the respectful you: for teachers, a friend’s parents, older people, customers. ${zh('你', 'ni3')} is for friends, classmates and anyone younger.</li>
        <li>Address people by title, not by given name. A teacher is surname + ${zh('老师')}; a man you don’t know well, surname + ${zh('先生')}.</li>
        <li>Children call their parents’ friends ${zh('叔叔')} and ${zh('阿姨')}, as if family (Chapter 1).</li>
      </ul>
      <table class="data">${M.TITLES.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <p>On the Email Response, the writer sets the register: a reply to a principal takes ${zh('您')} and a formal closing; a reply to a friend takes ${zh('你')}. The rubric’s language-control row checks that you keep it the whole way through. ${one('王老师，您好！谢谢您的帮助。', "सुनिए: शिक्षक से")}</p>`,
    cam: { target: [ST.register, 1.6, 0], az: 0, el: 20, dist: 22 }, lit: 'register', look: {}, scene: 'register',
    fig: "संबोधन में दूरी",
  },
  {
    kicker: '2.9 · idioms', title: "चार वर्णों के मुहावरे", sub: "成语: चार वर्णों में एक कहानी",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Chinese has thousands of ${zh('成语', 'cheng2yu3')}, set phrases, mostly of four characters, many from classical stories.</p>
      <p>The figure glosses each character in turn (red), then gives the meaning of the whole (blue). The whole is rarely the sum:</p>
      <table class="data">${M.IDIOMS.map(i => row(zh(i.zh), pinyin(i.py), i.gl.join(' · '), i.en)).join('')}</table>
      <ul>${M.IDIOMS.filter(i => i.src).map(i => `<li>${zh(i.zh)}: ${i.src} से।</li>`).join('')}</ul>
      <p>The rubrics for the Story Narration and the Email Response list ‘culturally relevant expressions’ under language control: one well-placed idiom shows range. Use one you are sure of, in the right place: ${zh('我们去中国的时候要入乡随俗。')} (When we go to China we should follow local customs.) ${zh('骑自行车上学，又能锻炼身体，又能保护环境，真是一举两得。')} (Cycling to school is exercise and good for the environment: two gains in one.)</p>`,
    cam: { target: [ST.idiom, 0.4, 0.8], az: 0, el: 48, dist: 20 }, lit: 'idiom', look: {}, scene: 'idiom',
    fig: "वर्ण-दर-वर्ण, फिर पूरा",
  },
  {
    kicker: '2.10 · punctuation', title: "चीनी विराम-चिह्न", sub: "पूर्ण-चौड़ाई वाले चिह्न, और दो जो अंग्रेज़ी पृष्ठ में नहीं हैं",
    body: `
      <p class="lede">Punctuation counts among the written conventions. Chinese marks each take a full character’s space, and two have no English equal.</p>
      <p>${zh(M.PUNCT.tokens.join(''))} I like <i>Journey to the West</i>, <i>Dream of the Red Chamber</i> and <i>Water Margin</i> best. The figure raises its marks (red) one kind at a time:</p>
      <table class="data">${M.LIST.map(([m, z, en]) => row(zh(m), zh(z), en)).join('')}</table>
      <ul>
        <li>The <b>enumeration comma</b> ${zh('、')} separates items in a list; the ordinary comma ${zh('，')} separates clauses.</li>
        <li><b>Title marks</b> ${zh('《》')} go round the name of a book, film, song or newspaper, where English uses italics.</li>
        <li>The full stop is a small circle, ${zh('。')}, not a dot.</li>
      </ul>
      <p>When you type, the Chinese input method gives you these marks; switching to English mid-sentence gives you a narrow comma and a dot. Graders read a response with no punctuation, or with English marks throughout, as weaker control of written conventions.</p>`,
    cam: { target: [ST.punct, 0.4, 0.8], az: 0, el: 48, dist: 46 }, lit: 'punct', look: {}, scene: 'punct',
    fig: "चिह्न, एक-एक प्रकार करके",
  },
  {
    kicker: '2.11 · the email', title: "ईमेल के भाग", sub: "संबोधन, आरंभ, मुख्य भाग, समापन, हस्ताक्षर",
    body: `
      <p class="lede">The Email Response asks you to reply to an email from a friend or a member of the community. The parts of a Chinese email are fixed, and the rubric’s organization row looks for them: a top score includes ‘a greeting and closing’.</p>
      <p>The figure deals them out in order (red is the part being set):</p>
      <table class="data">${M.EMAIL.map(e => row(e.part, zh(e.zh), e.en)).join('')}</table>
      <p>Two registers, the same frame:</p>
      <ul>
        <li>To a teacher: ${zh('王老师：')} / ${zh('您好！')} … ${zh('此致')} on one line, ${zh('敬礼')} on the next, then ${zh("学生 马克")}. 此致敬礼 is the formal ‘respectfully yours’.</li>
        <li>To a friend: ${zh('小美：')} / ${zh('你好！')} … ${zh('祝好！')} or ${zh('祝你快乐！')}, then your name.</li>
      </ul>
      <p>Organization inside the body counts too: open by responding to the email (${zh('谢谢你的邮件')}, ${zh('收到你的邮件很高兴')}), answer each question in its own paragraph, and link them (${zh('另外')}, besides; ${zh('首先')}, first). Chapter 4 practises the whole task.</p>`,
    cam: { target: [ST.email, 0.6, 0], az: -10, el: 56, dist: 24 }, lit: 'email', look: {}, scene: 'email',
    fig: "एक ईमेल, भाग दर भाग",
  },
  {
    kicker: "परीक्षा · लेखन खंड", title: "दो लेखन-कार्य", sub: "Story Narration और Email Response, 30 मिनट",
    body: `
      <p class="lede">मुक्त उत्तर का Part B आपको टाइप किए जाने वाले दो कार्यों के लिए ${M.WRITING.minutes} मिनट देता है, हर एक परीक्षा का ${M.WRITING.story.weight}% और ${M.WRITING.story.points} अंकों में से आँका जाता है।</p>
      <table class="data"><tr><th>कार्य</th><th>आप क्या करते हैं</th><th>रूब्रिक पंक्तियाँ</th></tr>
      ${row("Story Narration", "चार चित्र जो कहानी दिखाते हैं उसे उनके क्रम में, कक्षा-असाइनमेंट के रूप में सुनाइए", M.WRITING.story.rows.map(([n, p]) => `${n} ${p}`).join(' · '))}
      ${row("Email Response", "एक ईमेल का उत्तर दीजिए, उसके दोनों अनुरोधों का जवाब देते हुए", M.WRITING.email.rows.map(([n, p]) => `${n} ${p}`).join(' · '))}</table>
      <p>इस यूनिट के कौशल हर पंक्ति में क्या जोड़ते हैं:</p>
      <ul>
        <li><b>भाषा-नियंत्रण</b> (3 अंक): शब्दावली और संरचनाओं की विविधता, ‘सांस्कृतिक रूप से उपयुक्त अभिव्यक्तियाँ’ (एक मुहावरा, एक बँधा वाक्यांश), सही वर्ण, चीनी विराम-चिह्न, और ईमेल के लिए ऐसा रजिस्टर जो लेखक के अनुरूप हो।</li>
        <li><b>संगठन</b> (2 अंक): कहानी की शुरुआत, मध्य और अंत, जुड़े हुए (${zh('先')}, ${zh('然后')}, ${zh('后来')}, ${zh('最后')}); ईमेल का संबोधन और समापन, उसके उत्तर क्रम में।</li>
        <li><b>विकास</b> (3 अंक): हर चित्र का उपयोग, ब्योरे या संवाद के साथ; दोनों अनुरोधों का उत्तर, ब्योरे या उदाहरणों के साथ।</li>
      </ul>
      <p>समय को लगभग बराबर बाँटिए, और इनपुट सूची से चुने गए गलत वर्णों के लिए दोबारा पढ़ने को दो मिनट छोड़िए।</p>`,
    cam: { target: [ST.write, 0.6, 0.4], az: -8, el: 46, dist: 34 }, lit: 'reply', look: {}, scene: 'write',
    fig: "चार चित्र और एक ईमेल",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "पूर्वी और दक्षिण-पूर्वी एशिया। यही भाषा मुख्य भूमि चीन, Singapore और मलेशिया में सरलीकृत वर्णों में, और ताइवान, हाँगकाँग और Macau में पारंपरिक वर्णों में लिखी जाती है।", facts: () => [['simplified', "मुख्य भूमि चीन, Singapore, मलेशिया"], ['traditional', "ताइवान, हाँगकाँग, Macau"]] },
  ...Object.fromEntries(M.SCRIPTS.map((p, i) => [`p${i}`, { text: `${p.name} (${p.zh}) ${p.script} वर्ण लिखता है।`, facts: () => [['characters', p.script === 'simplified' ? '汉字' : '漢字']] }])),
  parts: { text: "दो भाग: हर एक अपने आप में एक वर्ण, या उसका एक रूप, अपने अर्थ के साथ।", facts: s => { const c = M.IDEO[M.turn(s, 'build', M.IDEO.length).k]; return [[c.parts.join(' + '), c.glosses.join(' + ')]]; } },
  whole: { text: "वह वर्ण जो दोनों अर्थ मिलकर बनाते हैं।", facts: s => { const c = M.IDEO[M.turn(s, 'build', M.IDEO.length).k]; return [[c.ch, `${pinyin(c.py)}: ${c.en}`]]; } },
  ...Object.fromEntries(M.QING.rows.map((r, i) => [`q${i}`, { text: `${r.ch} = ${r.rad} (${r.radEn}) + 青: मूलांश क्षेत्र बताता है, 青 ध्वनि।`, facts: () => [['reading', pinyin(r.py)], ['meaning', r.en]] }])),
  ...Object.fromEntries(M.SIMP.map((r, i) => [`s${i}`, { text: `घटक ${r.trad} (${r.en}) को ${r.simp} में सरल किया गया, और उससे बना हर वर्ण भी बदल गया।`, facts: () => r.eg.map(e => [`${e[0]} → ${e[1]}`, e[3]]) }])),
  ad: { text: "Atlas के लिए लिखा विज्ञापन: प्रचार-सामग्री। इसके पाठक-वर्ग का नाम पंक्तियों 2 और 4 में है।", facts: () => [['ages', `${M.AD.ages[0]}–${M.AD.ages[1]}`], ['fee', `${M.AD.fee.toLocaleString('en-US')} yuan`]] },
  column: { text: "Atlas के लिए लिखा एक विचार-स्तंभ: पहले दूसरा मत (नीला), फिर मोड़ और लेखक का अपना (लाल)।", facts: () => [["मोड़", M.COLUMN.lines[M.COLUMN.own[0]]]] },
  door: { text: "Spring Festival पर एक सामने का दरवाज़ा।", facts: () => [["बातचीत में पंक्तियाँ", `${M.TALK.length}`]] },
  couplets: { text: "Spring Festival के युग्म (春联): दरवाज़े के दोनों ओर लाल कागज़ पर शुभकामनाओं की दो मेल खाती पंक्तियाँ, और ऊपर एक पट्टी (横批)।", facts: () => [['pieces', '3']] },
  fu: { text: "福 (सौभाग्य), उलटा चिपकाया हुआ: 倒 (उलटा) और 到 (पहुँचना) दोनों dào हैं, इसलिए 福倒了 सुनने में 福到了 जैसा लगता है।", facts: s => [['now', M.doorU(M.U(s, 'door')).fu > 0.5 ? "उलटा" : 'upright']] },
  typed: { text: "बिना स्वरों के टाइप किया गया pinyin: इनपुट विधि उस ध्वनि वाला हर वर्ण सुझाती है।", facts: () => [['typed', M.INPUT.py]] },
  cands: { text: "qing के उम्मीदवार। लेखक अर्थ के आधार पर चुनता है।", facts: () => [['wanted', `${M.INPUT.cands[M.INPUT.want]} in ${M.INPUT.word}`]] },
  register: { text: "रजिस्टर दूरी के रूप में: 你 के लिए पास, 您 के लिए चौड़ी।", facts: s => { const r = M.REG[M.turn(s, 'register', M.REG.length).k]; return [['to', r.to], ['greeting', r.zh]]; } },
  idiom: { text: "चार वर्णों का एक मुहावरा, वर्ण-दर-वर्ण समझाया हुआ; पूरे का अर्थ शायद ही कभी जोड़ होता है।", facts: s => { const i = M.IDIOMS[M.turn(s, 'idiom', M.IDIOMS.length).k]; return [[i.zh, i.en]]; } },
  punct: { text: "अपने पूर्ण-चौड़ाई वाले चिह्नों के साथ एक वाक्य।", facts: s => { const m = M.PUNCT.marks[M.PUNCT.order[M.turn(s, 'punct', M.PUNCT.order.length).k]]; return [[m[0], m[2]]]; } },
  email: { text: "चीनी ईमेल के भाग, क्रम से।", facts: s => { const g = M.emailU(M.U(s, 'email')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['part', k < 0 ? "अभी कोई नहीं" : `${M.EMAIL[k].part}: ${M.EMAIL[k].zh}`]]; } },
  story: { text: "Story Narration: चार चित्र, अपने क्रम में एक कहानी के रूप में सुनाए गए।", facts: () => [['points', `${M.WRITING.story.points}`], ['weight', `${M.WRITING.story.weight}%`]] },
  reply: { text: "Email Response: एक उत्तर जो दोनों अनुरोधों का जवाब देता है, लेखक के अनुरूप रजिस्टर में।", facts: () => [['points', `${M.WRITING.email.points}`], ['weight', `${M.WRITING.email.weight}%`]] },
};
