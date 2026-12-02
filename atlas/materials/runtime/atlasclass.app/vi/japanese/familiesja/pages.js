// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the email, the announcement, the audio scripts) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana (<ruby>) on harder kanji, and
// voiced through listen() (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026)
// is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/vi/js/speech.js';

const ja = t => `<span lang="ja">${t}</span>`;
const rb = (w, r) => `<ruby>${w}<rt>${r}</rt></ruby>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "Nghe") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="ja">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "Chương 1", title: "Gia đình và cộng đồng", sub: "Nhật Bản, tiếng Nhật, và khóa học vận hành thế nào",
    body: `
      <p class="lede">AP Japanese là một khóa học về giao tiếp: hiểu tiếng Nhật bạn đọc và nghe, và làm cho người khác hiểu mình, về những cuộc sống có thật ở những nơi có thật.</p>
      <p>Khoảng ${M.PEOPLE} triệu người ở Nhật Bản nói tiếng Nhật, cùng các cộng đồng gốc Nhật từ Hawai‘i đến São Paulo. Hình làm sáng các vùng chính của Nhật Bản lần lượt: ${M.REGIONS.map(r => `${ja(rb(r.ja, r.read))} (${r.name})`).join(', ')}.</p>
      <p>College Board xây dựng khóa học trên ba <b>phương thức giao tiếp</b>:</p>
      <ul>${M.MODES.map(m => `<li><b>${m.name}</b>: ${m.does}.</li>`).join('')}</ul>
      <p>Sáu bài là các chủ đề, không phải các chương ngữ pháp: ${M.UNITS.join(', ')}. Ngữ pháp xuất hiện khi một nhiệm vụ cần đến. Mỗi chương ở đây lấy một chủ đề, các mục tiêu học tập của nó, các bài đọc và âm thanh của các dạng bài, cùng ngữ pháp và từ vựng mà các bài đó cần.</p>
      <p>Bài 1 hỏi: ${ja('日本語を話す社会で、「家族」はどのように出来ていますか。')} (Điều gì làm nên một gia đình trong các xã hội nói tiếng Nhật?) và các gia đình và cộng đồng trải nghiệm thế giới ngày nay ra sao.</p>
      <p>Một lưu ý về trang: tiếng Nhật ở đây giữ trong các chữ kanji của danh sách khóa AP, với cách đọc bằng kana nhỏ (furigana) phía trên những chữ khó hơn, như sách giáo khoa Nhật in.</p>`,
    cam: { target: [ST.map, 0, -1], az: 0, el: 66, dist: 92 }, lit: 'r1', look: {}, scene: 'map',
    fig: "Nơi tiếng Nhật được nói",
  },
  {
    kicker: '1.1 · cultural products, practices, perspectives', title: "Sản phẩm, thực hành, quan điểm", sub: "con người làm ra gì, làm gì, và vì sao",
    body: `
      <p class="lede">Mọi điểm văn hóa mà bài thi chấm đều quy về ba từ mà CED dùng chính xác.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.def}.</li>`).join('')}</ul>
      <p>Hình dựng một ví dụ, Tết (${ja(rb('お正月', 'おしょうがつ'))}). <b>Sản phẩm</b> là ${ja('おせち料理')}, các món ăn xếp trong những hộp chồng lên nhau (xanh lam), mỗi món gắn một lời chúc:</p>
      <table class="data">${M.OSECHI.map(([w, r, en, wish]) => row([ja(rb(w, r)), en, wish])).join('')}</table>
      <p><b>Thực hành</b>: gia đình quây quần vào ngày đầu năm, cùng ăn osechi và đi lễ đền đầu tiên trong năm, ${ja(rb('初詣', 'はつもうで'))}. Bên dưới cả hai là <b>quan điểm</b> (đỏ): ${M.PPP[2].eg}.</p>
      <p>Quan điểm được vẽ như nền mà những thứ khác đứng lên, vì đó là cách các hướng dẫn chấm điểm dùng nó: hàng hiểu biết văn hóa của bài thuyết trình yêu cầu các ví dụ cho thấy ‘mối quan hệ giữa các quan điểm văn hóa và các sản phẩm/thực hành văn hóa’. Gọi tên các món ăn là mô tả; nói vì sao mỗi món được ăn là giải thích.</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Một thực hành đứng trên một quan điểm",
  },
  {
    kicker: '1.2 · reading kana and kanji', title: "Ba hệ chữ trong một câu", sub: "kanji cho nghĩa, hiragana cho ngữ pháp, katakana cho từ vay mượn",
    body: `
      <p class="lede">Mọi câu hỏi chi tiết đều bắt đầu bằng việc đọc câu, và một câu tiếng Nhật trộn ba hệ chữ.</p>
      <p>${ja(`${rb('私', 'わたし')}はアメリカの${rb('高校生', 'こうこうせい')}です。`)} (Tôi là học sinh trung học người Mỹ.) Hình làm sáng từng hệ chữ lần lượt:</p>
      <table class="data"><tr><th>hệ chữ</th><th>làm gì</th><th>bao nhiêu</th></tr>${M.SCRIPTS.map(s => row([`${ja(s.ja)} ${s.name}`, s.does, s.n])).join('')}</table>
      <p>Khuôn mẫu này là một công cụ đọc. Một dãy kanji thường là nội dung (một danh từ, thân động từ); hiragana theo sau là ngữ pháp (một tiểu từ, một đuôi): ${ja('食べます')} là chữ kanji 食 ‘ăn’ + ${ja('べます')}. Katakana đánh dấu một từ vay mượn: ${ja('アメリカ')} (nước Mỹ), ${ja('ホームステイ')} (homestay), ${ja('パーティー')} (bữa tiệc). Hãy đọc to lên và thường nó hóa ra là tiếng Anh.</p>
      <p>Không có khoảng trắng giữa các từ, nên chỗ chuyển từ kanji sang hiragana là nơi mắt bạn tìm thấy ranh giới giữa các từ. Khi một chữ kanji là mới, ngữ cảnh và hiragana xung quanh vẫn cho bạn biết nó là loại từ nào.</p>`,
    cam: { target: [ST.scripts, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'scripts', look: {}, scene: 'scripts',
    fig: "Kanji, hiragana, katakana",
  },
  {
    kicker: '1.3 · correspondence', title: "Một lá thư: mục đích và chi tiết", sub: "vì sao nó được viết, và nó cho bạn biết gì",
    body: `
      <p class="lede">Correspondence is one of the reading task types: a letter or an email, and questions on why it was written and what it says.</p>
      <p>An email from a host mother, written for Atlas (the family is hypothetical). ${ja(`${rb('件名', 'けんめい')}：${M.LETTER.subject}`)}</p>
      ${passage(M.LETTER.lines)}
      <p>The <b>purpose</b> (red) is sentence ${M.LETTER.main + 1}: the family is looking forward to Kate’s homestay next month. Sentence 1 is only a greeting (${ja('はじめまして')}: nice to meet you, for a first contact). Everything after sentence 2 is <b>detail</b> (blue) that a question can ask about:</p>
      <ul>
        <li>How many people are in the family? ${ja('五人家族')}: ${M.LETTER.people}, counting the writer.</li>
        <li>Who grows vegetables? ${ja('夫の母')}, her husband’s mother.</li>
        <li>What does she invite Kate to? A festival at the neighborhood shrine (${ja('神社のお祭り')}).</li>
        <li>What does she ask Kate to tell her? Anything she can’t eat (${ja('食べられない物')}).</li>
      </ul>
      <p>Expect paraphrase: a choice will say ‘grandmother’ where the letter says ${ja('夫の母')}, or ‘food allergies or dislikes’ for ${ja('食べられない物')}. And notice how she names her family: ${ja('夫')}, ${ja('娘')}, ${ja('息子')}, the plain words for one’s own people. Page 9 explains why.</p>`,
    cam: { target: [ST.read, 2.8, 0], az: -6, el: 8, dist: 22 }, lit: 'letter', look: {}, scene: 'read',
    fig: "Câu mà lá thư được viết ra vì nó",
  },
  {
    kicker: '1.4 · instructional guidance', title: "Hướng dẫn", sub: "một khu phố giải thích cách đổ rác",
    body: `
      <p class="lede">Hướng dẫn thực hiện là một dạng bài nghe: chỉ dẫn, quy tắc hoặc lịch trình được đọc thành lời. Câu hỏi muốn các chi tiết chính xác.</p>
      <p>Một hội cư dân khu phố chào đón cư dân mới (viết cho Atlas; thị trấn là giả định):</p>
      ${say(M.NOTICE, "Nghe thông báo", 'announcement')}
      <p>Phân loại rác sinh hoạt theo loại, mỗi loại một ngày riêng, là một thực hành có thật ở khắp Nhật Bản; mỗi thành phố tự đặt ngày và quy định của mình. Trong hình, tuần chạy từ thứ Hai đến Chủ nhật (${ja(M.DAYS.join('・'))}), rác cháy được màu đỏ và đồ tái chế màu xanh lam:</p>
      <table class="data">${M.GOMI.map(g => row([ja(M.DAYS[g.day] + '曜日'), g.read ? ja(rb(g.ja, g.read)) : ja(g.ja), g.en])).join('')}</table>
      <p>Các câu hỏi về một nguồn như thế này hỏi cái gì, khi nào và ở đâu: đưa ra trước ${M.BY} giờ sáng (${ja('朝八時までに')}), ở chỗ đã thỏa thuận trước hội trường cộng đồng (${ja('公民館の前')}), không bao giờ đưa ra từ tối hôm trước. Hãy nghe cả lý do: ${ja('カラスがごみを散らかしてしまいますから')}, quạ làm rác văng tung tóe. Một lý do được nêu bằng ${ja('から')} là mục tiêu ưa thích của các câu hỏi ‘vì sao’.</p>
      <p>Các ngày trong tuần: ${ja('月・火・水・木・金・土・日')} (trăng, lửa, nước, cây, kim loại, đất, mặt trời), mỗi từ + ${ja('曜日')}.</p>`,
    cam: { target: [ST.gomi, 1.2, 0], az: 0, el: 30, dist: 26 }, lit: 'week', look: {}, scene: 'gomi',
    fig: "Các ngày đổ rác của một tuần",
  },
  {
    kicker: '1.5 · audio and chart', title: "Âm thanh và biểu đồ", sub: "một bản tin radio với một cuộc khảo sát bên cạnh",
    body: `
      <p class="lede">Âm thanh và Biểu đồ là một dạng bài nghe: bạn đọc một biểu đồ, rồi nghe âm thanh về cùng chủ đề, và các câu hỏi hỏi về từng thứ và về cả hai.</p>
      <p>Biểu đồ (một cuộc khảo sát giả định với ${M.SURVEY.n.toLocaleString('en-US')} học sinh trung học):</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      <p>Giờ đến bản tin, với một phát thanh viên và một học sinh (viết cho Atlas):</p>
      ${say(M.REPORT, "Nghe bản tin", 'report')}
      <p>Âm thanh biến các con số của biểu đồ thành lời. ${M.SURVEY.rows[0][2]}% trở thành ${ja(rb('約四割', 'やくよんわり'))}, khoảng bốn trên mười (${ja('割')} là một phần mười); ${M.SURVEY.rows[M.CHART_KEY][2]}% trở thành ${ja('十人に一人ぐらい')}, khoảng một trên mười (đỏ trong hình). Rồi học sinh nêu những lý do mà biểu đồ không thể: cha mẹ làm việc muộn, và nồi lẩu cả nhà vào tối Chủ nhật.</p>
      <p>Từ về biểu đồ cần biết: ${ja('約')} (khoảng), ${ja('割')} (một phần mười), ${ja('半分')} (một nửa), ${ja('増える')} (tăng), ${ja('減る')} (giảm), ${ja('一方')} (mặt khác).</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 30 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Cột mà bản tin nói đến",
  },
  {
    kicker: '1.6 · particles and word order', title: "Tiểu từ mang các vai trò", sub: "động từ đứng cuối; phần còn lại có thể dời chỗ",
    body: `
      <p class="lede">Tiếng Anh cho thấy ai làm gì bằng trật tự từ. Tiếng Nhật cho thấy bằng tiểu từ, những từ hiragana nhỏ đứng sau mỗi danh từ, và đặt động từ ở cuối.</p>
      <p>${ja(`${rb('母', 'はは')}は${rb('毎朝', 'まいあさ')}${rb('台所', 'だいどころ')}でお${rb('弁当', 'べんとう')}を${rb('作', 'つく')}ります。`)} Mẹ tôi làm cơm hộp trong bếp mỗi sáng.</p>
      <p>Trong hình, mỗi danh từ đi cùng tiểu từ của nó (đỏ), và các cụm đổi chỗ cho nhau; động từ (xanh lam) không bao giờ rời khỏi cuối câu. Cả ba trật tự có cùng nghĩa, vì tiểu từ, không phải vị trí, cho biết ai làm gì:</p>
      <table class="data">${M.PARTICLES.map(p => row([ja(p.p), p.does, ja(p.eg), p.en])).join('')}</table>
      <p>Trật tự mặc định là chủ đề, thời gian, nơi chốn, tân ngữ, động từ, và đó là trật tự an toàn nhất để viết. Nhưng khi nghe, đừng chờ trật tự từ cho bạn biết các vai trò: hãy nghe ${ja('は')}, ${ja('を')}, ${ja('に')}, ${ja('で')}. Và một câu chưa kết thúc cho đến động từ: ${ja('作ります')} và ${ja('作りません')} (không làm) chỉ khác nhau ở các âm tiết cuối.</p>
      <p>Chú ý cách viết: tiểu từ chủ đề được viết là ${ja('は')} nhưng đọc là <i>wa</i>; tiểu từ tân ngữ được viết là ${ja('を')} và đọc là <i>o</i>.</p>`,
    cam: { target: [ST.order, 0.6, 0.4], az: 0, el: 42, dist: 44 }, lit: 'order', look: {}, scene: 'order',
    fig: "Các cụm di chuyển; động từ vẫn đứng cuối",
  },
  {
    kicker: '1.7 · wa and ga', title: "は và が", sub: "chủ đề, và thông tin mới",
    body: `
      <p class="lede">Cả hai đều có thể đứng sau chủ ngữ, và sự khác biệt là điều người nghe đã biết.</p>
      <table class="data"><tr><th>câu hỏi</th><th>câu trả lời</th><th></th></tr>${M.WAGA.map(w => row([ja(w.q) + `<br>${w.qen}`, ja(w.a.join('')), w.en])).join('')}</table>
      <ul>
        <li><b>${ja('が')}</b> đánh dấu chủ ngữ là tin mới: câu trả lời cho <i>ai?</i> hoặc <i>cái gì?</i> Từ để hỏi nhận ${ja('が')} (${ja('だれが')}, ${ja('何が')}), và câu trả lời của chúng cũng vậy.</li>
        <li><b>${ja('は')}</b> đánh dấu chủ đề, điều đã có sẵn trên bàn: ‘còn về bà tôi thì …’. Nó cũng tạo ra sự đối lập: ${ja('祖母は来ませんでした')} gợi ý rằng một người khác đã đến.</li>
        <li>Sau các từ chỉ sở thích, mong muốn và khả năng, tân ngữ nhận ${ja('が')}: ${ja('すしが好きです')}, ${ja('日本語が分かります')}. Trang 10 dùng điều này.</li>
      </ul>
      <p>Một quy tắc ngón tay cái khi viết: giới thiệu điều mới bằng ${ja('が')}, rồi tiếp tục nói về nó bằng ${ja('は')}. ${ja('昔、ある村におじいさんがいました。おじいさんは、毎日山へ行きました。')} (Ngày xưa ở một ngôi làng có một ông lão. Ông lão ngày nào cũng lên núi.) Truyện Nhật bắt đầu như vậy, và bài Kể lại câu chuyện thưởng điều đó.</p>`,
    cam: { target: [ST.waga - 1.2, 0.6, 0], az: 0, el: 46, dist: 34 }, lit: 'wg0', look: {}, scene: 'waga',
    fig: "Ai đã đến, và còn bà thì sao",
  },
  {
    kicker: '1.8 · family vocabulary', title: "Gia đình tôi và gia đình bạn", sub: "uchi và soto: một gia đình, hai bộ từ",
    body: `
      <p class="lede">Tiếng Nhật có hai từ cho hầu hết người thân: một từ thường cho gia đình mình khi nói với người ngoài, và một từ lịch sự cho gia đình người khác.</p>
      <p>Hình gọi tên một gia đình theo cả hai cách: trước hết là của người nói (trong đường xanh lam: ${ja(rb('内', 'うち'))}, <i>uchi</i>), rồi là của người khác (đỏ: ${ja(rb('外', 'そと'))}, <i>soto</i>).</p>
      <table class="data"><tr><th></th><th>… của tôi</th><th>… của bạn</th></tr>${M.TREE.filter(t => t.key !== 'me').map(t => row([t.en, ja(rb(t.mine, t.mr)), ja(t.yours)])).join('')}${M.MORE.map(([w, r, y, en]) => row([en, ja(rb(w, r)), ja(y)])).join('')}</table>
      <ul>
        <li>${ja('私の母は先生です。')} Mẹ tôi là giáo viên. ${ja('田中さんのお母さんは先生ですか。')} Mẹ của Tanaka là giáo viên phải không?</li>
        <li>Trong gia đình, người ta dùng bộ từ lịch sự để gọi nhau: một đứa trẻ gọi ${ja('お母さん！')}, không bao giờ là ${ja('はは')}.</li>
      </ul>
      <p>Đây là một thực hành cho thấy một quan điểm: người nói hạ nhóm của mình và nâng nhóm của người nghe. Ranh giới trong và ngoài đó chạy xuyên qua các công ty và trường học, và là gốc của các cấp độ lịch sự ở Chương 2. Trong bài Trả lời email, dùng ${ja('母')} cho mẹ mình và ${ja('お母さん')} cho mẹ bạn mình là một phần của cấp độ ngôn ngữ mà thang điểm chấm.</p>`,
    cam: { target: [ST.family, 1, 0.4], az: 0, el: 42, dist: 30 }, lit: 'family', look: {}, scene: 'family',
    fig: "Một gia đình, hai cách gọi",
  },
  {
    kicker: '1.9 · opinions and preferences', title: "Nói điều bạn thích và nghĩ", sub: "〜が好きです và 〜と思います",
    body: `
      <p class="lede">Express ideas, preferences, and opinions. The first pattern for it puts ${ja('が')} where English puts the object.</p>
      <p>${ja(`${rb('好', 'す')}き`)} is an adjective (‘liked’), not a verb, so the thing liked is marked with ${ja('が')}, not ${ja('を')}. In the figure the thing liked (blue) changes and the particle (red) stays: ${M.SUKI.map(s => `${ja(s.words.join(''))} (${s.en})`).join('; ')}.</p>
      <table class="data">${M.OPINION.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <ul>
        <li>An opinion is ${ja('〜と思います')} after the plain form: ${ja('家族と食べるのは大切だと思います。')} I think eating with your family is important.</li>
        <li>A reason follows with ${ja('から')} or ${ja('ので')}: ${ja('にぎやかだから、夏祭りが好きです。')}</li>
      </ul>
      <p>On the speaking tasks an opinion with a reason and an example is worth far more than the opinion alone.</p>
      ${one('私は夏祭りが大好きです。友だちと浴衣を着て、花火を見るのが楽しいからです。', "Nghe: một ý kiến có lý do")}`,
    cam: { target: [ST.suki, 0.6, 0.4], az: 0, el: 42, dist: 34 }, lit: 'suki', look: {}, scene: 'suki',
    fig: "が đánh dấu điều được thích",
  },
  {
    kicker: '1.10 · circumlocution', title: "Khi bạn không có từ", sub: "miêu tả nó bằng một mệnh đề đứng trước danh từ",
    body: `
      <p class="lede">Use communication strategies such as circumlocution and paraphrasing. On a recorded task there is no dictionary; this is how you keep talking.</p>
      <p>In the figure a speaker doesn’t know the Japanese for <i>${M.GAP.missing}</i>; a gap opens (red), and a description fills it (blue): ${ja(`${M.GAP.before}${M.GAP.fill.join('')}${M.GAP.after}`)} (On Saturday we’re having a party where everyone brings food.)</p>
      <p>The tool is the Japanese relative clause: the whole description goes <b>before</b> the noun, with the verb in the plain form, and no word for <i>that</i> or <i>where</i>. ${ja('みんなが料理を持ってくる')} + ${ja('パーティー')} = a party everyone brings food to.</p>
      <table class="data">${M.FRAMES.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>The rubric rewards this. A Japanese description, even a long one, keeps you in the language; an English word drops you out of it. Paraphrase is the same move for whole sentences: if a structure goes wrong, restart a simpler one with ${ja('つまり')} (in other words).</p>`,
    cam: { target: [ST.gap, 0.6, 0.4], az: 0, el: 42, dist: 44 }, lit: 'circ', look: {}, scene: 'gap',
    fig: "Một lời mô tả ở chỗ của từ",
  },
  {
    kicker: '1.11 · pronunciation', title: "Nhịp: mora", sub: "nguyên âm dài và っ nhỏ mỗi cái chiếm một nhịp",
    body: `
      <p class="lede">Use pronunciation that is comprehensible to a variety of speakers. In Japanese that starts with timing.</p>
      <p>Japanese is counted in <b>morae</b>, beats of about equal length: each kana is one beat, and so is ${ja('ん')}, the second half of a long vowel, and the small ${ja('っ')} (a held stop). The figure lays words out as beat tiles of one width. In each pair the longer word has one beat more (red), and that beat changes the meaning:</p>
      <table class="data">${M.MORA.map(m => row([ja(m.a.join('')), m.en[0], ja(m.b.join('')), m.en[1], m.why, one(m.b.join(''), "Nghe")])).join('')}</table>
      <p>English speakers tend to shorten long vowels and skip ${ja('っ')}, which is how ${ja('おばあさん')} (grandmother) comes out as ${ja('おばさん')} (aunt). Clap the beats while you practice: ${ja('と・う・きょ・う')} is four.</p>
      <p>Japanese also has pitch: ${ja('はし')} can be <i>chopsticks</i> or <i>bridge</i> by which beat is high. Context nearly always settles it, so beats come first.</p>`,
    cam: { target: [ST.mora - 1.5, 0.5, 0], az: 0, el: 52, dist: 36 }, lit: 'm01', look: {}, scene: 'mora',
    fig: "Thêm một nhịp, khác một từ",
  },
  {
    kicker: '1.12 · the Project Q&A', title: "Hỏi đáp về dự án", sub: "bốn câu hỏi, mỗi câu nghe hai lần, mỗi câu 40 giây",
    body: `
      <p class="lede">The exam’s spoken interpersonal task: after your Project Presentation, a recorded interlocutor asks four questions you have not seen. You hear each twice, then answer for ${M.QA.seconds} seconds. It is worth ${M.QA.weight}% of the exam (${M.QA.points} points).</p>
      <p>A practice set, on a presentation about New Year customs:</p>
      ${say(M.QA.intro, "Nghe: phần giới thiệu", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Câu hỏi ${i + 1}`, kind: 'prompt', plays: M.QA.plays })} <i>${M.QA.en[i]}</i></li>`).join('')}</ol>
      <p>The rubric scores four things: task execution (answer each question fully), cultural understanding (a comparison, or a reflection linking perspectives to products or practices, in at least one answer), language control, and fluency. So:</p>
      <ul>
        <li>Answer in your first sentence, then support it: a reason (${ja('〜からです')}) and an example (${ja('たとえば')}).</li>
        <li>Question 3 asks for the comparison outright: ${ja('私のコミュニティーでは、〜。でも、日本では〜。')}</li>
        <li>Stay polite: the interlocutor uses ${ja('です・ます')}, and so should you.</li>
        <li>Correct yourself out loud when you hear a slip (${ja('あ、すみません、〜です')}). Monitoring and correcting yourself counts in your favor.</li>
      </ul>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Các câu hỏi vượt qua khoảng cách",
  },
  {
    kicker: "Bài thi · trắc nghiệm", title: "Phần trắc nghiệm vận hành thế nào", sub: "mười một bộ năm câu, hỏi bằng tiếng Anh",
    body: `
      <p class="lede">Section II is ${M.EXAM.sets * M.EXAM.per} questions in ${M.EXAM.sets} sets of ${M.EXAM.per}: each set is one or two Japanese sources and five questions about them. The questions and choices are in English; the sources are in Japanese.</p>
      <table class="data">
        <tr><th>part</th><th>sets</th><th>questions</th><th>minutes</th><th>task types</th></tr>
        <tr><td>A: listening</td><td>${M.EXAM.listening.sets}</td><td>${M.EXAM.listening.n}</td><td>${M.EXAM.listening.minutes}</td><td>${M.EXAM.listenTypes.join(', ')}</td></tr>
        <tr><td>B: reading</td><td>${M.EXAM.reading.sets}</td><td>${M.EXAM.reading.n}</td><td>${M.EXAM.reading.minutes}</td><td>${M.EXAM.readTypes.join(', ')}</td></tr>
      </table>
      <p>The five questions of a set climb a ladder: details, the main idea or purpose, who it is for, the writer’s feelings, a word or a kanji in context (the course description’s own sample asks what ${ja('寮')} means in a letter), and what you can infer.</p>
      <p>Habits that pay:</p>
      <ul>
        <li>Read the questions before the audio plays, so you listen for something.</li>
        <li>An unknown kanji: use the kana around it and the context, as the questions expect.</li>
        <li>Answers follow the order of the source; the last question is often about the whole.</li>
      </ul>`,
    cam: { target: [ST.sets, 1.6, 0.6], az: -10, el: 24, dist: 26 }, lit: 'five', look: {}, scene: 'sets',
    fig: "Một nguồn, năm câu hỏi",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Nhật Bản và các nước láng giềng: một quần đảo gồm bốn đảo chính và nhiều đảo nhỏ, từ Hokkaido ở phía bắc đến Okinawa ở phía nam.", facts: () => [['people', `khoảng ${M.PEOPLE} triệu`]] },
  ...Object.fromEntries(M.REGIONS.map((r, i) => [`r${i}`, { text: `${r.name} (${r.ja}, ${r.read}).`, facts: () => [['region', `${i + 1} of ${M.REGIONS.length}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.ja}): ${p.def}.`, facts: () => [['here', p.eg]] }])),
  scripts: { text: "Một câu, ba hệ chữ: kanji cho nghĩa, hiragana cho ngữ pháp, katakana cho từ vay mượn.", facts: s => { const k = M.turn(s, 'scripts', M.SCRIPTS.length).k; return [['lit', `${M.SCRIPTS[k].name} (${M.SCRIPTS[k].ja})`]]; } },
  letter: { text: "Một email viết cho Atlas: thư từ. Mục đích của nó là câu 2; phần còn lại là chi tiết.", facts: s => { const p = M.readU(M.U(s, 'read')); return [['lit', p.det > 0.5 && p.back < 0.5 ? "mục đích và các chi tiết của nó" : p.main > 0.5 && p.back < 0.5 ? "mục đích" : "chưa có gì"]]; } },
  week: { text: "Một tuần đổ rác ở một thị trấn giả định. Rác cháy được màu đỏ, đồ tái chế màu xanh lam.", facts: () => [["đưa ra trước", `${M.BY}:00 sáng`]] },
  ...Object.fromEntries(M.GOMI.map((g, i) => [`g${i}`, { text: `${M.DAYS_EN[g.day]}: ${g.en} (${g.ja}).`, facts: () => [['day', `${M.DAYS[g.day]}曜日`]] }])),
  chart: { text: `Một cuộc khảo sát ${M.SURVEY.n.toLocaleString('en-US')} học sinh (giả định): họ ăn tối cùng gia đình thường xuyên đến mức nào.`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: "Hàng mà bản tin chỉ ra: khoảng một học sinh trong mười người gần như không bao giờ ăn tối cùng gia đình.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "Nguồn âm thanh: một phát thanh viên và một học sinh, viết cho Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  order: { text: "Một câu chia thành các cụm: mỗi danh từ cùng tiểu từ của nó (đỏ), động từ (xanh lam) ở cuối. Các cụm có thể đổi thứ tự; nghĩa giữ nguyên.", facts: s => { const k = M.turn(s, 'order', M.ORDERS.length).k; return [['now', M.ORDERS[k].map(c => M.SENT[c].w + (M.SENT[c].p || '')).join('')]]; } },
  ...Object.fromEntries(M.WAGA.map((w, i) => [`wg${i}`, { text: `${w.q} (${w.qen}) → ${w.a.join('')}`, facts: () => [['means', w.en]] }])),
  family: { text: "Một gia đình ba thế hệ: ông bà ở phía sau, cha mẹ, rồi các con.", facts: s => [["được gọi là", M.familyU(M.U(s, 'family')).soto > 0.5 ? "của người khác (soto)" : "của chính mình (uchi)"]] },
  uchi: { text: "Uchi, nhóm bên trong: khi nói với người ngoài về gia đình mình, bạn dùng những từ thường (母, 父), không dùng những từ lịch sự.", facts: () => [["mẹ tôi", "母 (はは)"], ["mẹ của bạn", 'お母さん']] },
  suki: { text: "Một ý kiến với 好き. 好き là tính từ, nên điều được thích nhận が, không phải を.", facts: s => { const p = M.sukiU(M.U(s, 'suki')); return [['now', M.SUKI[p.swap > 0.5 && p.back < 0.5 ? 1 : 0].words.join('')]]; } },
  circ: { text: "Nói vòng: câu vẫn tiếp tục, với một lời miêu tả (một mệnh đề trước danh từ) ở chỗ từ lẽ ra đứng.", facts: () => [['description', M.GAP.fill.join('')]] },
  missing: { text: `Từ mà người nói không có (“${M.GAP.missing}”). Chuyển sang tiếng Anh thì mất ý; mô tả nó thì giữ được ý.`, facts: () => [['frames', M.FRAMES.slice(0, 3).map(f => f[0]).join(' · ')]] },
  ...Object.fromEntries(M.MORA.flatMap((m, i) => [0, 1].map(j => [`m${i}${j}`, { text: `${(j ? m.b : m.a).join('')}: ${m.en[j]}.`, facts: () => [['beats', `${(j ? m.b : m.a).length}`], ["sự khác biệt", m.why]] }]))),
  people: { text: "Người đối thoại (ghi âm) và bạn. Mỗi câu hỏi được nghe hai lần; bạn trả lời trong 40 giây.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "Bốn câu hỏi, không bao giờ được thấy trước. Ít nhất một câu mời một sự so sánh văn hóa.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  passage: { text: "Nguồn của một bộ: ở phần đọc là một văn bản (một lá thư, một bài báo, một biểu đồ, một tờ rơi, một văn bản văn học), ở phần nghe là một bản ghi âm.", facts: () => [["bộ trong bài thi", `${M.EXAM.sets}`]] },
  five: { text: "Năm câu hỏi mỗi bộ, bằng tiếng Anh, theo thứ tự của nguồn.", facts: () => [['questions', `${M.EXAM.sets * M.EXAM.per}`]] },
};
