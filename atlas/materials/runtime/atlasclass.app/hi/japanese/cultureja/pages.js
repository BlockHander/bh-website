// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the flyer, the conversation, the email, the story) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced
// through listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where
// it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/hi/js/speech.js';

const ja = t => `<span lang="ja">${t}</span>`;
const rb = (w, r) => `<ruby>${w}<rt>${r}</rt></ruby>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "सुनें") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="ja">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "अध्याय 2", title: "भाषा और संस्कृति", sub: "एक भाषा अपने बोलने वालों को कैसे ढोती है",
    body: `
      <p class="lede">Unit 2 asks how language and culture shape each other: who you are talking to changes the words you choose, and the words a language borrows tell its history.</p>
      <p>Japanese travelled with the people who left Japan. The figure lights Japan (red), then two of the places where organized emigration began (blue): ${M.ABROAD.map(a => `${a.name} (${ja(a.ja)}), ${a.year}`).join('; ')}. The first, in ${M.HAWAII.year}, went to ${M.HAWAII.name} (${ja(M.HAWAII.ja)}), off this map in the mid-Pacific. Brazil now has the largest community of Japanese descent outside Japan, and in São Paulo and Honolulu Japanese is still a heritage language passed between generations.</p>
      <p>The unit’s learning objectives are about reading people as well as words: who a text is for and what its speaker thinks and feels. Its grammar is the grammar of relationships and of storytelling: the levels of politeness, and the te-form that strings actions into a story. Its free-response tasks are the two writing questions, the <b>Story Narration</b> and the <b>Email Response</b>.</p>
      <p>The essential question: ${ja('言語と文化はどのように影響し合っていますか。')} (How do language and culture influence each other?)</p>`,
    cam: { target: [ST.map + 5.1, 0, 0.7], az: 0, el: 70, dist: 136 }, lit: 'japan', look: {}, scene: 'map',
    fig: "दुनिया में जापानी",
  },
  {
    kicker: '2.1 · register', title: "शिष्टाचार दूरी के रूप में", sub: "सादा, です・ます, और keigo",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. In Japanese the register is in the verb itself.</p>
      <p>The figure stands the same question at three distances, one lit at a time:</p>
      <table class="data"><tr><th>level</th><th>to</th><th>says</th></tr>${M.LEVELS.map(l => row([`${ja(rb(l.ja, l.read))} ${l.name}`, l.to, `${ja(l.say)}<br>${l.en}`])).join('')}</table>
      <p>Keigo works two ways: <b>honorific</b> verbs raise the other person (their actions), <b>humble</b> verbs lower you (your actions toward them). A few common verbs have their own words:</p>
      <table class="data"><tr><th></th><th>polite</th><th>honorific (them)</th><th>humble (me)</th></tr>${M.KEIGO.map(k => row([k.en, ja(k.polite), ja(k.hon), ja(k.hum)])).join('')}</table>
      <p>For the exam, です・ます is the safe default: the Email Response to a teacher or community member and every spoken task. Mixing levels (${ja('行く')} in one sentence, ${ja('行きます')} in the next) is the register slip the rubric’s language-control row names: ‘shifts between registers.’</p>
      ${one('先生も、明日の発表会にいらっしゃいますか。', "सुनें: शिक्षक से keigo में")}`,
    cam: { target: [ST.reg, 1, 0], az: 0, el: 40, dist: 40 }, lit: 'lv1', look: {}, scene: 'reg',
    fig: "एक ही प्रश्न तीन दूरियों पर",
  },
  {
    kicker: '2.2 · the intended audience', title: "यह किसके लिए है?", sub: "प्रचार सामग्री और उसके पाठक",
    body: `
      <p class="lede">Determine the intended audience. A text names its readers, or shows them in its words.</p>
      <p>A flyer, written for Atlas (the library is hypothetical):</p>
      ${passage(M.FLYER.lines)}
      <p>The audience is in line ${M.FLYER.audience + 1} (red): ${ja('小学生のみなさん')}, elementary-school children. The clues pile up: the easy invitation ${ja('〜してみませんか')} (why not try …?), the reassurance that beginners are welcome, and the kana-heavy spelling. Line ${M.FLYER.also + 1} (blue) adds a second group: ${ja(`${rb('保護者', 'ほごしゃ')}の方`)}, parents or guardians, addressed more formally with ${ja('ご参加いただけます')}.</p>
      <p>Audience questions ask ‘For whom is this flyer intended?’ The wrong choices are usually people the text mentions but does not address: here, the teacher (${ja('先生')}) or the library staff.</p>
      <p>Words to know: ${ja('書道')} (calligraphy), ${ja('筆')} (brush), ${ja('持ち物')} (what to bring), ${ja('もうしこみ')} (sign-up).</p>`,
    cam: { target: [ST.promo, 2.6, 0], az: -6, el: 8, dist: 22 }, lit: 'flyer', look: {}, scene: 'promo',
    fig: "वह पंक्ति जो अपने पाठकों का नाम लेती है",
  },
  {
    kicker: '2.3 · point of view', title: "दो दृष्टिकोण", sub: "कार्यस्थल पर keigo के बारे में एक बातचीत",
    body: `
      <p class="lede">Determine the points of view, perspectives, tone, or attitude. Conversation is a listening task type: two speakers, and questions on what each one thinks.</p>
      <p>Two students talk about a part-time job (written for Atlas):</p>
      ${say(M.CONVO, "बातचीत सुनिए")}
      <p>The figure sorts their points into two columns. Aya (A) worries that bad keigo is rude to customers and thinks working will teach it. Ken (B) thinks memorizing the manual is enough and that daily practice is a burden. One tie (red) joins them: both say keigo is hard (${ja('難しい')}).</p>
      <p>How speakers signal a view:</p>
      <ul>
        <li>${ja('〜と思う')} (I think …), ${ja('〜んじゃない？')} (isn’t it …?: a soft suggestion), ${ja('そうかなあ')} (I wonder: polite doubt).</li>
        <li>${ja('でも')} (but) turns from agreement to disagreement: listen for what comes after it.</li>
        <li>Casual speech between friends drops です・ます: ${ja('始めるんだ')}, ${ja('大変だよ')}. That too tells you who they are to each other.</li>
      </ul>`,
    cam: { target: [ST.views, 1.6, 0], az: 0, el: 22, dist: 34 }, lit: 'views', look: {}, scene: 'views',
    fig: "जहाँ दो वक्ता सहमत हैं",
  },
  {
    kicker: '2.4 · loanwords', title: "विदेश से आए शब्द", sub: "katakana शब्द और उनके इतिहास",
    body: `
      <p class="lede">किसी भाषा के उधार लिए शब्द उसके संपर्कों का रिकॉर्ड हैं। जापानी उन्हें katakana में लिखती है।</p>
      <table class="data"><tr><th></th><th>अर्थ</th><th>कहाँ से</th></tr>${M.LOANS.map(l => row([ja(l.w), l.en, `${l.from}: <i>${l.src}</i>`])).join('')}</table>
      <ul>
        <li>सबसे पुराने 16वीं सदी के पुर्तगाली व्यापारियों और मिशनरियों से आते हैं (${ja('パン')}) और डच लोगों से, जो Edo काल में Nagasaki में व्यापार की अनुमति पाने वाला एकमात्र यूरोपीय राष्ट्र था (${ja('コーヒー')})।</li>
        <li>कई अंग्रेज़ी शब्द छोटे कर दिए जाते हैं: ${ja('テレビ')}, ${ja('スマホ')} (स्मार्टफ़ोन), ${ja('コンビニ')} (सुविधा स्टोर)।</li>
        <li>कुछ अंग्रेज़ी हिस्सों से जापान में बनाए गए हैं और ऐसा कुछ मतलब रखते हैं जो अंग्रेज़ी में नहीं होता: ${ja('サラリーマン')} (वेतन पाने वाला दफ़्तर का कर्मचारी)।</li>
      </ul>
      <p>जब कोई अनजाना katakana मिले तो उसे ज़ोर से बोलें: ध्वनि अक्सर अंग्रेज़ी तक ले जाती है। पर संदर्भ में अर्थ जाँचें: ${ja('アルバイト')} पार्ट-टाइम नौकरी है, सामान्य रूप से काम नहीं।</p>`,
    cam: { target: [ST.loan, 0.6, 0.6], az: 0, el: 42, dist: 38 }, lit: 'loans', look: {}, scene: 'loan',
    fig: "पाँच शब्द कहाँ से आए",
  },
  {
    kicker: '2.5 · the te-form', title: "te-रूप", sub: "हर अंत के लिए एक नियम",
    body: `
      <p class="lede">te-रूप क्रियाओं को जोड़ता है, अनुरोध करता है (${ja('〜てください')}), और ${ja('〜ている')} बनाता है। कहानी को जिस क्रिया-रूप की सबसे ज़्यादा ज़रूरत होती है, वह यही है।</p>
      <p>る-क्रियाओं के लिए ${ja('る')} हटाएँ और ${ja('て')} जोड़ें। बाकी क्रियाओं (う-क्रियाओं) के लिए नियम आख़िरी kana पर निर्भर है। बोर्ड एक बार में एक पंक्ति जलाता है:</p>
      <table class="data"><tr><th>अंत</th><th>शब्दकोश रूप</th><th>te-रूप</th><th></th></tr>${M.TE.map(t => row([ja(t.rule), ja(t.dict), ja(t.te), t.en])).join('')}</table>
      <p>दो जाल: ${ja('行く')} का अंत ${ja('く')} पर होता है पर वह ${ja('行って')} लेता है, ${ja('行いて')} नहीं; और ${ja('る')} पर समाप्त होने वाली कुछ क्रियाएँ う-क्रियाएँ हैं: ${ja("帰る → 帰って")}, ${ja("入る → 入って")}, ${ja("走る → 走って")}।</p>
      <p>भूतकाल (${ja('た')}) रूप बिल्कुल इन्हीं नियमों का पालन करता है: ${ja("買って / 買った")}, ${ja("読んで / 読んだ")}। एक सीख लें तो दोनों आ जाते हैं।</p>`,
    cam: { target: [ST.te, 0, 0.4], az: 0, el: 60, dist: 30 }, lit: 'teboard', look: {}, scene: 'te',
    fig: "शब्दकोश रूप से te-रूप",
  },
  {
    kicker: '2.6 · verb chains', title: "क्रियाओं को जोड़ना", sub: "te, te, te, और अंत में काल",
    body: `
      <p class="lede">एक जापानी वाक्य कार्यों का पूरा क्रम ढो सकता है: आख़िरी को छोड़कर हर क्रिया te-रूप में, और केवल आख़िरी क्रिया काल और शिष्टता को ढोती है।</p>
      <p>${ja(`${rb('朝', 'あさ')}${rb('起', 'お')}きて、${rb('顔', 'かお')}を${rb('洗', 'あら')}って、ご${rb('飯', 'はん')}を${rb('食', 'た')}べて、${rb('学校', 'がっこう')}に${rb('行', 'い')}きました。`)}</p>
      <p>आकृति में te-रूप (लाल) क्रम से आते हैं और आख़िरी क्रिया (नीली) शृंखला को बंद करती है: ${M.CHAIN.map(c => c.en).join(' ')} क्योंकि ${ja('行きました')} भूतकाल और विनम्र है, पूरी शृंखला भूतकाल और विनम्र है।</p>
      <ul>
        <li>te-रूप का अर्थ है ‘और फिर’: कार्य उसी क्रम में होते हैं।</li>
        <li>बिना किसी विशेष क्रम के दो कार्यों के लिए ${ja('〜たり〜たりします')} का उपयोग करें: ${ja('週末は本を読んだり、映画を見たりします')}।</li>
        <li>अंतहीन शृंखला न बनाएँ: प्रति वाक्य तीन-चार कार्य अच्छे पढ़ते हैं; दस सूची जैसे लगते हैं।</li>
      </ul>
      <p>कहानी वर्णन ठीक इसी को पुरस्कृत करता है: कार्य क्रम से, जुड़े हुए, हर वाक्य के अंत में सही काल के साथ।</p>`,
    cam: { target: [ST.chain, 0.6, 0.6], az: 0, el: 40, dist: 40 }, lit: 'chain', look: {}, scene: 'chain',
    fig: "चार कार्य, एक काल",
  },
  {
    kicker: '2.7 · culturally relevant expressions', title: "एक दिन के वाक्यांश", sub: "तयशुदा अभिव्यक्तियाँ और उनके उत्तर",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Japanese daily life runs on set phrases, each with its moment and often its fixed reply.</p>
      <table class="data"><tr><th>when</th><th>you say</th><th>the reply</th></tr>${M.DAY.map(d => row([d.en, ja(d.say), d.reply ? ja(d.reply) : '—'])).join('')}</table>
      <p>The figure runs one day from ${6}:00 to ${22}:00; each phrase rises at its hour (red), its reply beside it (blue).</p>
      <p>These are practices that carry perspectives. ${ja('いただきます')} uses the humble verb for <i>receive</i>: thanks to everyone (and everything) that made the meal. ${ja('いってきます')} means ‘I’ll go and come back’: leaving is spoken as a promise to return. ${ja('お疲れさまでした')} acknowledges shared effort.</p>
      <p>Using one where it fits (${ja('よろしくお願いします')} to end a self-introduction, ${ja('お返事を楽しみにしています')} to close an email) is what the rubrics mean by ‘culturally relevant expressions.’</p>`,
    cam: { target: [ST.day, 1.6, 0.4], az: 0, el: 28, dist: 44 }, lit: 'day', look: {}, scene: 'day',
    fig: "तयशुदा वाक्यांशों वाला एक दिन",
  },
  {
    kicker: '2.8 · written conventions', title: "सही लिखना", sub: "kana, kanji, और genkō yōshi के चौकोर",
    body: `
      <p class="lede">Use standard conventions of written language. On a typed exam the conventions are punctuation, the right kana, and the right kanji.</p>
      <p>Japanese students learn them on <b>genkō yōshi</b>, squared paper with one character per square. The figure writes a short diary entry, written for Atlas, and lights each rule’s square in turn:</p>
      <ol>${M.RULES.map(r => `<li>${r.rule}</li>`).join('')}</ol>
      <p>Typed on the exam, the same habits show up as:</p>
      <ul>
        <li>${ja('、')} and ${ja('。')}, never a comma or a full stop; ${ja('「」')} for quotations, never “ ”.</li>
        <li>Small kana where they belong: ${ja('きって')} (stamp), not ${ja('きつて')}; ${ja('きょう')} (today), not ${ja('きよう')}.</li>
        <li>Long vowels spelled out: ${ja('おとうさん')}, ${ja('せんせい')}; ${ja('ー')} only in katakana: ${ja('コーヒー')}.</li>
        <li>The right kanji from the IME’s choices: ${ja('会う')} (meet) and ${ja('合う')} (fit) are both <i>au</i>.</li>
      </ul>`,
    cam: { target: [ST.genko, 0, 0.6], az: 0, el: 62, dist: 25 }, lit: 'genko', look: {}, scene: 'genko',
    fig: "हर चौकोर में एक अक्षर",
  },
  {
    kicker: '2.9 · tone and attitude', title: "ね और よ", sub: "आख़िरी अक्षर स्वर तय करता है",
    body: `
      <p class="lede">A Japanese sentence often ends with a small particle that tells you how the speaker stands toward the listener. Tone questions live there.</p>
      <table class="data">${M.NE.map(n => row([ja(n.words.join('')), n.does, n.en])).join('')}</table>
      <p>The figure turns the last tile from ${ja('ね')} to ${ja('よ')}; nothing else changes, and the sentence goes from shared to informative.</p>
      <ul>
        <li>${ja('ね')}: agreement and warmth. ${ja('いい天気ですね')} is small talk; it expects ${ja('そうですね')}.</li>
        <li>${ja('よ')}: news or emphasis. Pushed hard, it can sound insistent.</li>
        <li>${ja('か')}: a question. ${ja('かなあ')}: wondering aloud, often a polite doubt.</li>
      </ul>
      ${say([['A', 'この絵、きれいですね。'], ['B', 'そうですね。あ、この画家、来月も展示会をしますよ。']], "सुनें: ね, फिर よ")}`,
    cam: { target: [ST.ne, 0.6, 0.6], az: 0, el: 42, dist: 26 }, lit: 'ne', look: {}, scene: 'ne',
    fig: "आख़िरी टाइल बदलती है",
  },
  {
    kicker: '2.10 · the Email Response', title: "Email Response", sub: "दोनों प्रश्नों का उत्तर दें, क्रम से, सही रजिस्टर में",
    body: `
      <p class="lede">परीक्षा का प्रश्न 4: किसी मित्र या समुदाय के सदस्य का ईमेल पढ़ें और उसके दोनों अनुरोधों का उत्तर देने वाला जवाब टाइप करें। यह परीक्षा का ${M.WRITING.weight}% (${M.EMAIL.points} अंक) है; इसके और कहानी वर्णन के लिए मिलाकर आपके पास ${M.WRITING.minutes} मिनट हैं।</p>
      <p>CED का नमूना ईमेल, ${ja(M.EMAIL.from)} की ओर से (विषय ${ja(M.EMAIL.subject)}), पूछता है कि आपके देश में कौन-से मौसमी आयोजन होते हैं और आपको कौन-सा सबसे अच्छा लगता है, और क्यों। Atlas के लिए लिखा गया एक उत्तर, पाँच भागों में (आकृति हर भाग को बारी-बारी से बाहर फिसलाती है):</p>
      <table class="data">${M.EMAIL.parts.map(p => row([p.name, ja(p.ja)])).join('')}</table>
      <p>रूब्रिक की तीन पंक्तियाँ, और हर एक में सर्वोच्च अंक क्या दिलाता है:</p>
      <ul>${M.EMAIL.rows.map(([n, p]) => `<li><b>${n}</b> (${p} अंक)${n === 'Message development' ? ": दोनों अनुरोधों का उत्तर, विवरण और उदाहरणों के साथ" : n === 'Organization' ? ": अभिवादन और समापन, और विचारों को जोड़ने वाले साधन" : ": शब्दावली और संरचनाओं की विविधता, कम गलतियाँ, पूरे में एक रजिस्टर"}।</li>`).join('')}</ul>
      <p>अंक गँवाने वाला एक नमूना: केवल पहले प्रश्न का उत्तर देना, या दोनों का एक-एक पंक्ति में बिना कारण या उदाहरण के। अनुरोध 1 का उत्तर दें, फिर अनुरोध 2 का, हर एक में ${ja('たとえば')} या ${ja('〜からです')} के साथ।</p>`,
    cam: { target: [ST.email + 0.6, 1, 0], az: -10, el: 32, dist: 26 }, lit: 'email', look: {}, scene: 'email',
    fig: "उत्तर के पाँच भाग",
  },
  {
    kicker: '2.11 · the Story Narration', title: "Story Narration", sub: "चार चित्र, एक कहानी, जुड़ी हुई",
    body: `
      <p class="lede">परीक्षा का प्रश्न 3: चार चित्र, और आपकी लिखी एक कहानी जो ‘चित्रों के क्रम का पालन करती है’। ${M.POINTS[0]} अंक, परीक्षा का ${M.WRITING.weight}%।</p>
      <p>आकृति चार चित्र बिछाती है और उन्हें क्रम से कहानी को आगे बढ़ाने वाले शब्दों (लाल) से जोड़ती है। उनके लिए एक कहानी, Atlas के लिए लिखी गई:</p>
      ${passage(M.STORY.map(s => s.ja))}
      <table class="data">${M.STORY.map((s, i) => row([`${i + 1}`, ja(rb(s.join, s.read)), s.en, s.pic])).join('')}</table>
      <p>रूब्रिक कथा-विकास (चारों चित्र, एक पूरी कहानी, विवरण और संवाद), संगठन (आरंभ, मध्य और अंत, जोड़ने वाले साधनों से जुड़े), और भाषा-नियंत्रण को आँकता है। इसलिए:</p>
      <ul>
        <li>प्रति चित्र एक या दो वाक्य, भूतकाल में, です・ます या सादा, पर दोनों कभी नहीं।</li>
        <li>कोई ऐसा विवरण जो किसी चित्र में नहीं दिखता (वह छाता क्यों भूल गया) और ${ja('「」')} में संवाद की एक पंक्ति कहानी को वर्णन से ऊपर उठाती है।</li>
        <li>किसी पात्र का परिचय ${ja('が')} से दें, फिर ${ja('は')} से आगे बढ़ें (अध्याय 1)।</li>
      </ul>`,
    cam: { target: [ST.story, 0.8, 0.6], az: 0, el: 40, dist: 50 }, lit: 'joins', look: {}, scene: 'story',
    fig: "चार चित्र, क्रम से जुड़े",
  },
  {
    kicker: "परीक्षा · लेखन कार्य", title: "लेखन कैसे आँका जाता है", sub: "दो कार्य, हर एक की तीन पंक्तियाँ",
    body: `
      <p class="lede">खंड I, भाग B: ${M.WRITING.minutes} मिनट में दो लेखन कार्य, हर एक ${M.POINTS[0]} अंक, हर एक परीक्षा का ${M.WRITING.weight}%।</p>
      <table class="data"><tr><th>पंक्ति</th>${M.WRITING.tasks.map(t => `<th>${t.name}</th>`).join('')}</tr>${[0, 1, 2].map(i => row([M.WRITING.tasks[0].rows[i][0].replace('Narrative', 'Narrative / message'), ...M.WRITING.tasks.map(t => `${t.rows[i][1]} points`)])).join('')}</table>
      <p>आकृति हर कार्य की पंक्तियों को अंकों की पट्टियों के रूप में खींचती है। दोनों रूब्रिक की बनावट एक-सी है: विषयवस्तु 3, संगठन 2, भाषा 3। इसका अर्थ है कि छोटा, सुरक्षित उत्तर अच्छा अंक नहीं पा सकता: विषयवस्तु और संगठन मिलकर 8 में से 5 अंक हैं, और दोनों के लिए विकसित और जोड़ने लायक पर्याप्त लिखना ज़रूरी है।</p>
      <ul>
        <li>हर एक की योजना बनाने में लगभग एक मिनट लगाएँ: हर चित्र में क्या होता है; हर अनुरोध पर आप क्या कहेंगे।</li>
        <li>सीधे लिख डालें, फिर अंतिम मिनटों में कणों, क्रिया-अंतों और रजिस्टर की जाँच करें।</li>
        <li>टाइपिंग: IME kana को kanji में बदलता है। Kana कभी गलत नहीं होता; गलत kanji हो सकता है। संदेह हो तो उसे kana में ही छोड़ दें।</li>
      </ul>`,
    cam: { target: [ST.rubric, 1.4, 0.6], az: 0, el: 24, dist: 30 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "विषयवस्तु, संगठन, भाषा",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "कागज़ की राहत में दुनिया, प्रशांत और अमेरिका तक काटी गई।", facts: () => [['lit', "जापान और जापानी मूल के तीन समुदाय"]] },
  japan: { text: "जापान, जहाँ जापानी राष्ट्रभाषा है।", facts: () => [['language', '日本語']] },
  ...Object.fromEntries(M.ABROAD.map((a, i) => [`a${i}`, { text: `${a.name} (${a.ja}): जापान से संगठित प्रवास ${a.year} में शुरू हुआ।`, facts: () => [['began', `${a.year}`]] }])),
  ...Object.fromEntries(M.LEVELS.map((l, i) => [`lv${i}`, { text: `${l.name} (${l.ja}), ${l.to} के लिए।`, facts: () => [['says', l.say], ['means', l.en]] }])),
  flyer: { text: "Atlas के लिए लिखा गया एक पर्चा: प्रचार सामग्री। उसकी श्रोता-पंक्ति लाल है; दूसरे समूह को आमंत्रित करने वाली पंक्ति नीली।", facts: () => [['audience', '小学生'], ['also', '保護者']] },
  views: { text: "दो वक्ताओं के बिंदु दो स्तंभों में। डोरी उस एक बिंदु को जोड़ती है जो दोनों कहते हैं।", facts: () => [["वे सहमत हैं", M.VIEWS[0].points[M.AGREE]]] },
  loans: { text: "katakana में उधार-शब्द, हर एक अलग संपर्क से।", facts: s => { const l = M.LOANS[M.turn(s, 'loan', M.LOANS.length).k]; return [[l.w, `${l.en}, ${l.from} से `]]; } },
  teboard: { text: "te-रूप: शब्दकोश रूप का अंत नियम तय करता है।", facts: s => { const t = M.TE[M.turn(s, 'te', M.TE.length).k]; return [[t.dict, t.te], ['rule', t.rule]]; } },
  chain: { text: "te-रूपों की एक शृंखला; केवल आख़िरी क्रिया काल ढोती है।", facts: () => [["काल यहाँ से", M.CHAIN.at(-1).w]] },
  day: { text: "तयशुदा वाक्यांशों का एक दिन, 6:00 से 22:00।", facts: s => { const d = M.dayU(M.U(s, 'day')); return [['hour', `${Math.floor(d.now)}:00`]]; } },
  ...Object.fromEntries(M.DAY.map((d, i) => [`d${i}`, { text: `${d.say}: ${d.en}.`, facts: () => [['at', `${d.h}:00`], ['reply', d.reply || 'none']] }])),
  genko: { text: "Genkō yōshi: हर चौकोर में एक अक्षर, विराम-चिह्न और छोटे kana समेत।", facts: s => { const k = M.turn(s, 'genko', M.RULES.length).k; return [[`rule ${k + 1}`, M.RULES[k].rule]]; } },
  ne: { text: "एक वाक्य जिसका आख़िरी कण उसका स्वर तय करता है।", facts: s => { const n = M.NE[M.neU(M.U(s, 'ne')).k]; return [[n.end, n.does]]; } },
  email: { text: "पाँच भागों में एक ईमेल-उत्तर: अभिवादन, दोनों उत्तर, बदले में एक प्रश्न, समापन।", facts: s => { const k = M.emailU(M.U(s, 'email')).k; return [['part', M.EMAIL.parts[k].name]]; } },
  ...Object.fromEntries(M.STORY.map((st, i) => [`f${i}`, { text: `चित्र ${i + 1}: ${st.pic}।`, facts: () => [["जोड़ने वाला", `${st.join} (${st.en})`]] }])),
  joins: { text: "जोड़ने वाले शब्द जो कहानी को एक चित्र से अगले तक ले जाते हैं।", facts: () => M.STORY.map(s => [s.join, s.en]) },
  ...Object.fromEntries(M.WRITING.tasks.map((t, i) => [`t${i}`, { text: `${t.name}: ${M.POINTS[i]} अंक।`, facts: () => t.rows.map(([n, p]) => [n, `${p}`]) }])),
  rubric: { text: `दोनों लेखन कार्य ${M.WRITING.minutes} मिनट साझा करते हैं।`, facts: () => [['each', `परीक्षा का ${M.WRITING.weight}%`]] },
};
