// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the email, the scripts) is written for Atlas, set inside
// lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves it alone, and
// voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's wording (effective
// Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage, both } from '../hant.js';
import { listen } from '/vi/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Nghe") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const pct = M.SURVEY.rows.map(([z, en, v]) => row(zh(z), en, `${v}%`)).join('');
const letter = [`发件人：${M.LETTER.from}`, `收件人：${M.LETTER.to}`, `邮件主题：${M.LETTER.subject}`];

export const PAGES = [
  {
    kicker: "Chương 1", title: "Gia đình và cộng đồng", sub: "tiếng Trung được nói ở đâu, và khóa học vận hành thế nào",
    body: `
      <p class="lede">AP Chinese là một khóa học tiếng Quan Thoại: hiểu nó khi bạn đọc và nghe, và làm cho người khác hiểu mình, về những cuộc sống có thật ở những nơi có thật.</p>
      <p>Tiếng Quan Thoại có ba tên gọi, và hình vẽ thắp sáng nơi mỗi tên được dùng. Ở Trung Quốc đại lục nó là ${zh('普通话', 'Pu3tong1hua4')}, “tiếng nói chung”; ở Đài Loan, ${zh('国语', 'Guo2yu3')}, “quốc ngữ”; ở Singapore, nơi nó là một trong bốn ngôn ngữ chính thức, ${zh('华语', 'Hua2yu3')}. Ở Malaysia (xanh lam) nó là ngôn ngữ của một cộng đồng người Hoa lớn và các trường học của họ, dù không phải là ngôn ngữ chính thức.</p>
      <p><b>Hai hệ chữ.</b> Trung Quốc đại lục giản hóa nhiều chữ từ năm ${M.SCRIPTS.simplified}, và Singapore cùng Malaysia dùng các dạng giản thể; Đài Loan, Hồng Kông và Ma Cao viết các dạng phồn thể. Bài thi đưa mọi văn bản ở cả hai dạng, và bạn có thể viết theo dạng nào cũng được. Trong sách này mọi văn bản tiếng Trung đều được viết bằng chữ giản thể kèm dạng phồn thể bên cạnh (hãy mở nó dưới một bài đọc), và pinyin, hệ La-tinh hóa được thông qua năm ${M.SCRIPTS.pinyin}, ở những chỗ có ích: ${zh('汉字', 'han4zi4')} (chữ Hán).</p>
      <p>College Board xây dựng khóa học trên ba <b>phương thức giao tiếp</b>:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>Sáu đơn vị là các chủ đề, không phải các chương ngữ pháp: ${M.UNITS.join(', ')}. CED nói khóa học “cố gắng không nhấn mạnh quá mức độ chính xác ngữ pháp mà bỏ qua giao tiếp”, nên ngữ pháp đến ở đây khi một nhiệm vụ cần nó.</p>
      <p>Đơn vị 1 hỏi: ${zh('在讲中文的社会里，家庭是由什么构成的？')} (Điều gì tạo nên một gia đình trong các xã hội nói tiếng Trung?) và các gia đình và cộng đồng trải nghiệm thế giới ngày nay như thế nào.</p>`,
    cam: { target: [ST.map + 2, 0, 2], az: 0, el: 64, dist: 92 }, lit: 'p0', look: {}, scene: 'map',
    fig: "Nơi tiếng Quan Thoại được nói",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "Sản phẩm, thực hành, quan điểm", sub: "con người làm ra gì, làm gì, và vì sao",
    body: `
      <p class="lede">Mọi câu hỏi về văn hóa trong bài thi đều quy về ba từ mà CED định nghĩa chính xác.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${zh(p.zh)}): ${p.def}.</li>`).join('')}</ul>
      <p>Hình vẽ dựng lên một ví dụ, bữa tối đêm giao thừa Tết Nguyên đán, ${zh('年夜饭', 'nian2ye4fan4')}. Các <b>sản phẩm</b> là các món ăn (xanh lam): sủi cảo, ${zh('饺子', 'jiao3zi5')}, và một con cá nguyên con, ${zh('鱼', 'yu2')}, vì ${zh('鱼', 'yu2')} nghe giống ${zh('余', 'yu2')} (dư dả), và lời chúc năm mới là ${zh('年年有余', "nian2nian2 you3 yu2")}: mong năm nào cũng còn dư lại chút gì. <b>Thực hành</b> là về nhà cho bữa ăn ấy: người ta băng qua cả đất nước để ngồi quanh một chiếc bàn tròn, và những tuần đi lại trước lễ có tên riêng, ${zh('春运', 'chun1yun4')}. Bên dưới cả hai là <b>quan điểm</b> (đỏ): ${zh('团圆', 'tuan2yuan2')}, niềm tin rằng một gia đình nên được ở bên nhau, đầy đủ, vào thời khắc chuyển năm. Ngay cả chiếc bàn tròn cũng nói lên điều đó: ${zh('圆', 'yuan2')} nghĩa là tròn, và trọn vẹn.</p>
      <p>Quan điểm được vẽ như mặt nền mà hai thứ kia đứng trên, vì đó là cách các hướng dẫn chấm điểm dùng nó. Trong Bài thuyết trình dự án, điểm cao nhất về hiểu biết văn hóa cần các ví dụ cho thấy “mối quan hệ giữa các quan điểm văn hóa và các sản phẩm/thực hành văn hóa”. Kể tên món sủi cảo được ít điểm; giải thích rằng các gia đình đi nhiều ngày vì việc được ${zh('团圆')} quan trọng thì được điểm.</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 34, dist: 36 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Một thực hành đứng trên một quan điểm",
  },
  {
    kicker: '1.2 · the main idea', title: "Đọc để tìm ý chính", sub: "một email: nó nhằm mục đích gì?",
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
    fig: "Câu mà email nhằm tới",
  },
  {
    kicker: '1.3 · supporting details', title: "Chi tiết hỗ trợ", sub: "tìm sự kiện mà câu hỏi cần",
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
    fig: "Những chi tiết trả lời các câu hỏi",
  },
  {
    kicker: '1.4 · instructional guidance', title: "Hướng dẫn", sub: "một thông báo ghi âm: làm gì, theo thứ tự nào",
    body: `
      <p class="lede">Hướng dẫn là một dạng bài nghe: một thông báo hoặc một loạt chỉ dẫn được ghi âm, như lời chào mừng thư viện trong bài mẫu của CED (giờ mở cửa, nơi lấy thẻ, mỗi tầng có gì).</p>
      <p>Hãy nghe thông báo này từ một trung tâm cộng đồng của cư dân (viết cho Atlas):</p>
      ${say(M.GUIDE.script, "Nghe thông báo", 'announcement')}
      <p>Mục đích của nó đến trước: một buổi tối Trung thu cho mọi gia đình trong cộng đồng (${zh('中秋晚会')}). Rồi đến các bước, theo thứ tự, mà hình vẽ chia ra từng bước một (đỏ là bước đang được nêu):</p>
      <ol>${M.GUIDE.steps.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>Các câu hỏi về chỉ dẫn hỏi mục đích, đối tượng (${zh('各位居民')}: tất cả cư dân), một bước (khi nào thanh toán, bao nhiêu: ${M.GUIDE.fee} nhân dân tệ mỗi gia đình) và những gì được cung cấp (${zh('月饼和水果由社区准备')}: trung tâm cung cấp bánh trung thu và trái cây). Các từ chỉ thứ tự mang cấu trúc: ${zh('先', 'xian1')} (trước tiên), ${zh('然后', 'ran2hou4')} (sau đó), ${zh('以前', 'yi3qian2')} (trước khi), ${zh('以后', 'yi3hou4')} (sau khi).</p>
      <p>Lời khuyên của CED cho dạng bài này: hãy xem trước từ vựng bạn mong đợi. Một thông báo về một sự kiện sẽ cho thời gian, địa điểm, chi phí và thứ cần mang theo.</p>`,
    cam: { target: [ST.guide - 1.6, 1, 0.4], az: -8, el: 40, dist: 24 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "Các bước, theo thứ tự",
  },
  {
    kicker: '1.5 · audio and chart', title: "Âm thanh và biểu đồ", sub: "một bản tin radio với một cuộc khảo sát bên cạnh",
    body: `
      <p class="lede">Âm thanh và biểu đồ là một dạng bài nghe: bạn đọc một biểu đồ, rồi nghe một nguồn âm thanh về cùng chủ đề, và các câu hỏi hỏi về từng thứ và về cả hai cùng nhau.</p>
      <p>Biểu đồ (${M.SURVEY.place}):</p>
      <table class="data"><tr><th>${zh(M.SURVEY.title)}</th><th></th><th>%</th></tr>${pct}</table>
      <p>Giờ đến bản tin, với một phóng viên và một người cha (viết cho Atlas):</p>
      ${say(M.REPORT, "Nghe bản tin", 'report')}
      <p>Hãy chú ý phần âm thanh làm gì với biểu đồ. Nó biến ${M.SURVEY.rows[0][2]}% thành lời, ${zh('三分之二以上', "san1 fen1 zhi1 er4 yi3shang4")} (hơn hai phần ba), và chỉ ra cột thấp (đỏ trong hình vẽ): hoạt động cộng đồng, ${zh('不到五分之一')} (chưa đến một phần năm: ${M.SURVEY.rows[M.CHART_KEY][2]}%). Rồi người cha đưa ra lý do mà biểu đồ không thể: ${zh('平时上班太忙了')}.</p>
      <p>Phân số được đọc phần mẫu trước: ${zh('三分之二')} là “trong ba phần, hai phần”. Hãy học các từ về biểu đồ mà CED chỉ ra là khó: ${zh('百分之', "bai3 fen1 zhi1")} (phần trăm), ${zh('增加', 'zeng1jia1')} (tăng), ${zh('减少', 'jian3shao3')} (giảm), ${zh('将近', 'jiang1jin4')} (gần như), ${zh('以上', 'yi3shang4')} (hơn).</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Cột mà bản tin nói đến",
  },
  {
    kicker: '1.6 · tones', title: "Bốn thanh điệu", sub: "cao độ là một phần của mọi từ",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. In Mandarin that starts with tone: the same syllable with a different pitch is a different word.</p>
      <p>The graph paper plots pitch (1 low, 5 high, the scale linguists use) against time, one syllable to a column. The figure traces each in red as it is said:</p>
      <table class="data">${M.MA.map(m => row(zh(m.zh), pinyin(m.py), m.en, m.tone ? `thanh ${m.tone}: ${m.chao}` : "thanh nhẹ: ngắn và nhẹ", one(m.zh))).join('')}</table>
      <ul>
        <li><b>Tone 1</b> stays high and level, as if holding a note.</li>
        <li><b>Tone 2</b> rises, like a surprised ‘what?’.</li>
        <li><b>Tone 3</b> dips low and comes back up when said alone; inside a phrase it usually stays low.</li>
        <li><b>Tone 4</b> falls sharply from the top, like a firm ‘no!’.</li>
        <li>The <b>neutral tone</b> is short and unstressed, as in ${zh('吗')} and the second syllable of ${zh('妈妈', 'ma1ma5')}.</li>
      </ul>
      <p>Pinyin marks the tone over the vowel: ${pinyin("ma1 ma2 ma3 ma4 ma5")}. So ${zh('妈妈骂马吗？', "Ma1ma5 ma4 ma3 ma5")} is a whole question in one syllable: Is Mom scolding the horse? ${one('妈妈骂马吗？', "Nghe")}</p>
      <p>On the speaking tasks, a wrong tone rarely stops a listener who has context, but many in a row do. The rubric’s delivery and fluency rows ask that you be understood without effort.</p>`,
    cam: { target: [ST.tones, 2.6, 0], az: 0, el: 6, dist: 30 }, lit: 'said', look: {}, scene: 'tones',
    fig: "Cao độ theo thời gian, từng âm tiết một",
  },
  {
    kicker: '1.7 · tone changes', title: "Khi thanh điệu đổi", sub: "các thanh ba liên tiếp, 不 và 一",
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
    fig: "Viết một kiểu, nói một kiểu",
  },
  {
    kicker: '1.8 · family vocabulary', title: "Gọi tên một gia đình", sub: "bên nào, và ai lớn tuổi hơn",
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
    fig: "Từ 我 đến từng người thân",
  },
  {
    kicker: '1.9 · measure words', title: "Lượng từ", sub: "một số đếm không bao giờ đứng ngay trước danh từ",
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
    fig: "Số từ, lượng từ, danh từ",
  },
  {
    kicker: '1.10 · word order', title: "Thời gian và nơi chốn đến trước", sub: "mọi thứ đứng trước động từ, và chủ đề đứng trước tất cả",
    body: `
      <p class="lede">English puts when and where after the verb; Chinese puts them before it. In the figure the tiles start in English order, then the time (red), place and company move in front of the verb (blue).</p>
      <p>${zh('我每天晚上在家跟奶奶吃饭。')} I eat dinner with Grandma at home every evening.</p>
      <p>The order is: subject, time, place, with whom (or how), verb, object. Two rules carry most sentences:</p>
      <ul>
        <li><b>Time before place</b>, both before the verb: ${zh('我们星期六在奶奶家过生日。')} We are celebrating at Grandma’s on Saturday.</li>
        <li><b>The topic first</b>: Chinese often names what it is talking about, then comments on it. ${zh(M.ORDER.topic.join('，') + '。')} Dumplings: I love eating them most. ${zh('这本书我看过。')} This book, I have read.</li>
      </ul>
      <p>Opinions follow the same pattern (expressing preferences and opinions): ${zh('我觉得', "wo3 jue2de5")} (I feel), ${zh('我认为', "wo3 ren4wei2")} (I think, more formal), ${zh('对我来说', "dui4 wo3 lai2shuo1")} (for me), ${zh('我最喜欢', "wo3 zui4 xi3huan5")} (I like … most). ${one('对我来说，过年最重要的是跟家人在一起。', "Nghe: một ý kiến")}</p>`,
    cam: { target: [ST.order, 0.6, 0.6], az: 0, el: 46, dist: 38 }, lit: 'sentence', look: {}, scene: 'order',
    fig: "Động từ đứng cuối",
  },
  {
    kicker: '1.11 · circumlocution', title: "Khi bạn không có từ", sub: "mô tả nó, bằng tiếng Trung",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary, so describing is how you keep talking.</p>
      <p>In the figure a speaker telling a New Year story doesn’t know the word ${zh(M.GAP.missing, 'hong2bao1')}. A gap opens (red), and a description fills it (blue): ${zh(`${M.GAP.before.join('，')}${M.GAP.fill.join('')}。`)} (At New Year, Grandma gave me ${M.GAP.en}.)</p>
      <p>The pattern that works for almost anything is a description before ${zh('的')}, then a general noun:</p>
      <table class="data">${M.FRAMES.map(([z, en]) => row(zh(z), en)).join('')}</table>
      <p>${zh('一种用来包饺子的薄皮', "yi4 zhong3 yong4lai2 bao1 jiao3zi5 de5 bao2 pi2")}: a kind of thin wrapper used for wrapping dumplings. ${zh('跟蛋糕差不多，可是是中秋节吃的')}: about the same as a cake, but eaten at Mid-Autumn (a mooncake).</p>
      <p>The rubric rewards this: the strongest responses keep going in Chinese when they hit a gap, and the weakest switch to English. A clumsy Chinese description keeps you in the language; an English word drops you out of it.</p>`,
    cam: { target: [ST.circ, 0.6, 0.4], az: 0, el: 42, dist: 30 }, lit: 'circ', look: {}, scene: 'circ',
    fig: "Một lời mô tả ở chỗ của từ",
  },
  {
    kicker: '1.12 · the Project Q&A', title: "Hỏi đáp về dự án", sub: "bốn câu hỏi, mỗi câu nghe hai lần, mỗi câu 40 giây",
    body: `
      <p class="lede">The exam’s spoken interpersonal task: after your Project Presentation, a recorded interlocutor asks four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth 15% of the exam (${M.QA.points} points).</p>
      <p>A practice set, after a presentation on New Year reunions:</p>
      ${say(M.QA.intro, "Nghe: phần giới thiệu", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Câu hỏi ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a cultural comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer in your first sentence, reusing the question’s words: ${zh('我选择这个话题，是因为……')} (I chose this topic because…).</li>
        <li>Plan the comparison. Question 3 asks for one: ${zh('在我们社区……，可是在中国……')} (In our community…, but in China…).</li>
        <li>Fill the 40 seconds: four or five sentences, with a reason and an example.</li>
        <li>Correct yourself out loud when you hear a slip: ${zh('不对，我是说……', "bu2 dui4, wo3 shi4 shuo1")} (no, I mean…). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Các câu hỏi vượt qua khoảng cách",
  },
  {
    kicker: "Bài thi · trắc nghiệm", title: "Phần trắc nghiệm vận hành thế nào", sub: "mười một bộ năm câu, hỏi bằng tiếng Anh",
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
    fig: "Một nguồn, năm câu hỏi",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Đông Á và Đông Nam Á. Tiếng Quan Thoại là ngôn ngữ chính thức ở Trung Quốc, Đài Loan và Singapore, và là ngôn ngữ của các cộng đồng người Hoa lớn khắp Đông Nam Á và xa hơn nữa.", facts: () => [["chính thức ở", M.PLACES.filter(p => p.official).map(p => p.name).join(', ')]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.name} (${p.zh}). Tiếng Quan Thoại ở đây được gọi là ${p.says}, ${p.en}${p.official ? '' : "; nó không phải là ngôn ngữ chính thức ở đây"}.`, facts: () => [['characters', p.script], ['status', p.official ? 'official' : "ngôn ngữ cộng đồng"]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.zh}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  letter: { text: "Một email viết cho Atlas: một lời mời. Mục đích là câu 2, không phải câu 1; phần còn lại là các chi tiết David cần.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "mục đích và các chi tiết của nó" : p.main > 0.5 && p.back < 0.5 ? "mục đích" : "chưa có gì"]]; } },
  notice: { text: "Một thông báo ghi âm từ một trung tâm cộng đồng (viết cho Atlas): hướng dẫn. Nó nêu mục đích, rồi các bước theo thứ tự.", facts: () => [['fee', `${M.GUIDE.fee} nhân dân tệ mỗi gia đình`]] },
  steps: { text: "Các bước mà thông báo đưa ra, được chia ra khi nó nêu từng bước.", facts: s => { const g = M.guideU(M.U(s, 'guide')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['step', k < 0 ? "chưa có" : `${k + 1}: ${M.GUIDE.steps[k][1]}`]]; } },
  chart: { text: `Một cuộc khảo sát ${M.SURVEY.n} gia đình (giả định): họ làm gì cùng gia đình vào cuối tuần. Được chọn nhiều hơn một đáp án, nên các cột cộng lại hơn 100%.`, facts: () => M.SURVEY.rows.map(([z, en, v]) => [en, `${v}%`]) },
  key: { text: "Hàng mà bản tin chỉ ra: hoạt động cộng đồng, mà chưa đến một gia đình trong năm tham gia.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "Nguồn âm thanh: một phóng viên và một người cha, viết cho Atlas, đọc bằng tiếng Quan Thoại.", facts: () => [['lines', `${M.REPORT.length}`]] },
  tones: { text: "Bốn thanh điệu và thanh nhẹ của âm tiết ma, dưới dạng cao độ (1 thấp, 5 cao) theo thời gian.", facts: () => M.MA.map(m => [`${m.zh} ${pinyin(m.py)}`, m.tone ? `thanh ${m.tone} · ${m.chao}` : 'neutral']) },
  said: { text: "Âm tiết đang được nói, cao độ của nó được vẽ lại khi giọng chuyển động.", facts: s => { const m = M.MA[M.turn(s, 'tones', M.MA.length).k]; return [['now', `${m.zh} ${pinyin(m.py)}: ${m.en}`]]; } },
  sandhi: { text: "Hai âm tiết. Thanh viết của âm tiết đầu (xanh lam) không phải là thanh được nói.", facts: s => { const e = M.SANDHI[M.sandhiU(M.U(s, 'sandhi')).k]; return [['written', pinyin(e.py.join(' '))], ['said', pinyin(e.said)]]; } },
  spoken: { text: "Thanh điệu như nó thực sự được nói.", facts: s => { const e = M.SANDHI[M.sandhiU(M.U(s, 'sandhi')).k]; return [['rule', e.rule]]; } },
  family: { text: "Một gia đình ba thế hệ: ông bà ở phía sau, rồi cha mẹ với một người chú hai bên, rồi các con. Bên nội ở bên trái.", facts: () => [['people', `${M.KIN.length}`]] },
  walk: { text: "Mối quan hệ từ 我 đến một người thân, được gọi tên như người nói sẽ gọi.", facts: s => { const t = M.KIN.find(x => x.key === M.WALK[M.turn(s, 'kin', M.WALK.length).k]); return [[t.zh, `${pinyin(t.py)}: ${t.en}`]]; } },
  measure: { text: "Số từ, lượng từ, danh từ. Lượng từ (đỏ) phân loại danh từ (xanh lam) theo kiểu loại.", facts: s => { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return [['now', `${m.n}${m.m}${m.noun}: ${m.en}`], ['why', m.why]]; } },
  sentence: { text: "Một câu theo trật tự tiếng Trung: chủ ngữ, thời gian, nơi chốn, với ai, rồi động từ.", facts: () => [["English", "Mỗi tối tôi ăn cơm với bà ở nhà."], ["Người Hán", M.ORDER.chinese.map(i => M.ORDER.words[i][0]).join('')]] },
  circ: { text: "Diễn đạt vòng: câu tiếp tục, với một lời mô tả ở chỗ của từ cần dùng.", facts: () => [['description', M.GAP.fill.join('')]] },
  missing: { text: `Từ mà người nói không có: ${M.GAP.missing}, ${M.GAP.en}. Chuyển sang tiếng Anh thì mất ý; mô tả nó thì giữ được.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  people: { text: "Người đối thoại (ghi âm) và bạn. Mỗi câu hỏi được nghe hai lần; bạn trả lời trong 40 giây.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "Bốn câu hỏi, không bao giờ được thấy trước. Ít nhất một câu mời một sự so sánh văn hóa.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "Nguồn của một bộ: ở phần đọc là một văn bản (một bài báo, một email, một quảng cáo, một câu chuyện, một biểu đồ), ở phần nghe là một bản ghi âm.", facts: () => [["bộ trong bài thi", `${M.EXAM.sets}`]] },
  five: { text: "Năm câu hỏi mỗi bộ, bằng tiếng Anh, theo thứ tự của nguồn.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
