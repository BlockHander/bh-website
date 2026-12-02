// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the article, the poem, the scripts) is set inside
// lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves it alone, and
// voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; sources are in model.js's
// header. The CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage } from '../hant.js';
import { listen } from '/vi/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Nghe") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const R = M.VISITS.rows;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Nghệ thuật và sáng tạo", sub: "những gì một cộng đồng làm ra, giữ gìn và trình bày",
    body: `
      <p class="lede">Unit 3 asks how art shapes daily life, and what a community’s art says about what it values.</p>
      <p>The CED frames the unit with four questions:</p>
      <ul>${M.QUESTIONS.map(([z, en]) => `<li>${zh(z)} ${en}</li>`).join('')}</ul>
      <p>The figure pins four places on UNESCO’s World Heritage List for their art and architecture:</p>
      <table class="data">${M.SITES.map(s => row(zh(s.zh), pinyin(s.py), `${s.en}, ${s.where}: ${s.what}`, `${s.year}`)).join('')}</table>
      <p>Living arts are on UNESCO’s list of intangible heritage too: ${M.ICH.map(([z, en, y]) => `${zh(z)} (${en}, ${y})`).join(', ')}. The unit’s contexts run from these to fashion and design, literature, and the performing arts.</p>
      <p>The skills it practises: reading data and trends, seeing how a text or talk is built, and, for the Project Presentation, organizing a talk with cohesive devices, using culturally relevant expressions, and researching real examples.</p>`,
    cam: { target: [ST.map + 2, 0, 2], az: 0, el: 64, dist: 92 }, lit: 's0', look: {}, scene: 'map',
    fig: "Bốn nơi của di sản nghệ thuật",
  },
  {
    kicker: '3.1 · products, practices, perspectives', title: "Chữ 福 treo ngược", sub: "một cánh cửa ngày Tết, đọc theo ba cách",
    body: `
      <p class="lede">Describe cultural products, practices, and perspectives. Art in daily life is full of them.</p>
      <p>Before the Spring Festival, families decorate their doors and windows. The <b>products</b> (blue) are the decorations: a red paper diamond with ${zh('福', 'fu2')} (good fortune) brushed on it, and paper-cuts for the windows, ${zh('窗花', 'chuang1hua1')}. Chinese paper-cut was inscribed on UNESCO’s intangible heritage list in ${M.ICH[0][2]}.</p>
      <p>The <b>practice</b>: many families paste the ${zh('福')} <i>upside down</i>, as the figure turns it. Why? The <b>perspective</b> (red) is in a pun. Upside down is ${zh('倒', 'dao4')}; arrived is ${zh('到', 'dao4')}: the same sound. ${zh('福倒了', "fu2 dao4 le5")} (fortune is upside down) sounds like ${zh('福到了', "fu2 dao4 le5")} (fortune has arrived). The door is a wish that the new year brings good fortune to the household.</p>
      <p>On the Project Presentation this is the move that earns cultural understanding: not ‘they put 福 on the door’ (a description), but why it is upside down, and what that says the family hopes for.</p>`,
    cam: { target: [ST.ppp - 0.8, 2.4, 0], az: -14, el: 16, dist: 32 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Phúc đến theo kiểu ngược",
  },
  {
    kicker: '3.2 · data points', title: "Đọc một biểu đồ", sub: "bài báo và biểu đồ: con số mà câu hỏi cần",
    body: `
      <p class="lede">Identify data points, patterns, and trends. Article and Chart is a reading task type: a text and a chart on one topic.</p>
      <p>The chart (a city museum, hypothetical): ${zh(M.VISITS.title)}. ${zh('万', 'wan4')} is ten thousand, and ${zh('人次', 'ren2ci4')} counts visits, not people (one person visiting twice is two).</p>
      <table class="data"><tr>${R.map(([y]) => `<th>${y}</th>`).join('')}</tr><tr>${R.map(([, v]) => `<td>${v}</td>`).join('')}</tr></table>
      <p>The article beside it (written for Atlas):</p>
      ${passage(M.ARTICLE, '博物馆的新观众')}
      <p>The figure lights the two bars the article compares. ${R[M.LOW][0]} is the lowest, ${R[M.LOW][1]}; ${R[M.HIGH][0]} the highest, ${R[M.HIGH][1]}: ${zh('四倍', "si4 bei4")}, ${M.TIMES} times as many. Careful with ${zh('倍')}: ${zh('是……的四倍')} means four times as many; ${zh('增加了三倍')} usually means it grew by three times, to four times as many.</p>
      <p>Questions mix the sources: the chart gives the number, the article gives the reason (${zh('夜游博物馆')}: the museum opened in the evenings). And ${zh('一下子', 'yi2xia4zi5')}, all at once, is the article’s word for the jump in ${R[4][0]}.</p>`,
    cam: { target: [ST.bars, 2.6, 0], az: -10, el: 16, dist: 44 }, lit: 'low', look: {}, scene: 'bars',
    fig: "Ít khách nhất, và gấp bốn lần",
  },
  {
    kicker: '3.3 · trends', title: "Mô tả một xu hướng", sub: "một bản tin âm thanh có các con số",
    body: `
      <p class="lede">Các bản tin âm thanh thường có số liệu, và các câu hỏi hỏi điều gì đã thay đổi và thay đổi bao nhiêu. Hình vẽ vẽ lại xu hướng (đỏ) mà bản tin mô tả.</p>
      <p>Hãy nghe bản tin (viết cho Atlas; các con số là giả định):</p>
      ${say(M.REPORT, "Nghe bản tin", 'report')}
      <table class="data"><tr>${M.TREND.rows.map(([y]) => `<th>${y}</th>`).join('')}</tr><tr>${M.TREND.rows.map(([, v]) => `<td>${v}%</td>`).join('')}</tr></table>
      <p>Từ ${M.TREND.rows[0][1]}% lên ${M.TREND.rows.at(-1)[1]}%: ${zh('翻了一番', "fan1 le5 yi4 fan1")}, tức là gấp đôi. Lần giảm duy nhất (${zh('下降', 'xia4jiang4')}) là ${M.TREND.rows[2][0]}, và bản tin nêu nguyên nhân: các lớp học bị tạm dừng (${zh('停课', 'ting2ke4')}).</p>
      <p>Các từ chỉ sự thay đổi:</p>
      <table class="data">${M.WORDS.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <p>Phần trăm được nói là “trên một trăm phần”: ${zh('百分之三十')} là 30%. CED lưu ý rằng biểu đồ khó ở đầu khóa học “vì học sinh chưa biết từ vựng”: hãy học những từ này trước các con số.</p>
`,
    cam: { target: [ST.trend, 2.8, 0], az: 0, el: 6, dist: 28 }, lit: 'traced', look: {}, scene: 'trend',
    fig: "Gấp đôi, với một lần sụt giảm",
  },
  {
    kicker: '3.4 · organizing structures', title: "Một bài nói được xây dựng thế nào", sub: "một bài thuyết trình: thứ nhất, thứ hai, cuối cùng, tóm lại",
    body: `
      <p class="lede">Identify organizing and/or rhetorical structures. Presentation is a listening task type: a talk, often by a student, and questions on how it is organized.</p>
      <p>Listen to a student’s talk on Peking opera masks, ${zh('京剧脸谱', "Jing1ju4 lian3pu3")} (written for Atlas):</p>
      ${say(M.TALK, "Nghe bài thuyết trình", 'lecture')}
      <p>The figure deals out its five parts as the talk reaches each one:</p>
      <table class="data">${M.PARTS.map(([z, en]) => row(zh(z), en)).join('')}</table>
      <p>The middle point is the masks themselves. The colours tell the audience who a character is:</p>
      <table class="data">${M.MASKS.map(([z, en, means, who]) => row(zh(z), en, means, zh(who))).join('')}</table>
      <p>Structure questions ask what the speaker does first, how the points are ordered, or what an example is for (${zh('比如', 'bi3ru2')}: for example, introduces evidence). The words that open each part are the map: listen for them, and use them yourself.</p>`,
    cam: { target: [ST.talk, 1, 0], az: -8, el: 46, dist: 30 }, lit: 'parts', look: {}, scene: 'talk',
    fig: "Năm phần, theo thứ tự",
  },
  {
    kicker: '3.5 · cohesive devices', title: "Nối các ý với nhau", sub: "các từ nối đi theo cặp",
    body: `
      <p class="lede">Use a variety of cohesive devices. The CED warns that students lean on ‘and, but, and because’; Chinese connectors often come in pairs, one in each clause, and using them well is what the organization rows reward.</p>
      <p>The figure lifts the pair (red) around its two clauses:</p>
      <table class="data">${M.LINKS.map(l => row(zh(`${l.a}……${l.b}`), pinyin(l.py), l.en, zh(l.s))).join('')}</table>
      <ul>
        <li>The second word cannot be dropped as English drops it: ${zh('虽然……但是')} keeps both, where English says only although.</li>
        <li>With one subject, the first connector follows it: ${zh('她不但会画画……')}. With two subjects, it goes first: ${zh('不但她会画画，而且她的哥哥也会。')}</li>
        <li>For a sequence of points: ${zh('首先', 'shou3xian1')}, ${zh('其次', 'qi2ci4')}, ${zh('另外', 'ling4wai4')} (in addition), ${zh('最后', 'zui4hou4')}, ${zh('总之', 'zong3zhi1')}.</li>
      </ul>
      ${one('虽然京剧很难懂，但是我很喜欢看。', "Nghe: 虽然……但是")}`,
    cam: { target: [ST.link, 0.6, 0.6], az: 0, el: 42, dist: 46 }, lit: 'link', look: {}, scene: 'link',
    fig: "Một cặp từ nối",
  },
  {
    kicker: '3.6 · measure words for art', title: "Một bức tranh, một bài thơ, một ngôi chùa tháp", sub: "các lượng từ mà nghệ thuật cần",
    body: `
      <p class="lede">Chương 1 đã giới thiệu lượng từ cho người, sách và động vật. Mô tả nghệ thuật cần những lượng từ riêng: số từ, lượng từ (đỏ), danh từ (xanh lam).</p>
      <table class="data">${M.MEASURE.map(m => row(zh(m.n + m.m + m.noun), pinyin(m.py), m.en, m.why)).join('')}</table>
      <p>${zh('这幅画')} (bức tranh này), ${zh('那首诗')} (bài thơ kia): lượng từ cũng đứng sau ${zh('这')} và ${zh('那')}. Lượng từ chung ${zh('个')} vẫn được hiểu, nhưng dùng đúng từ riêng là một phần của sự đa dạng về từ vựng và cấu trúc mà hàng tiêu chí kiểm soát ngôn ngữ của bài thuyết trình mô tả.</p>
      <p>Hãy chú ý thanh điệu của ${zh('一')} trong pinyin: ${pinyin('yi4')} trước ${zh('幅')} và ${zh('首')}, ${pinyin('yi2')} trước các thanh bốn của ${zh('座')}, ${zh('件')} và ${zh('部')} (các biến điệu ở Chương 1).</p>
`,
    cam: { target: [ST.measure, 0.6, 0.6], az: 0, el: 42, dist: 26 }, lit: 'measure', look: {}, scene: 'measure',
    fig: "Lượng từ cho nghệ thuật",
  },
  {
    kicker: '3.7 · 是……的', title: "Khi nào, ở đâu, làm ra bằng cách nào", sub: "是……的 cho một chi tiết của quá khứ",
    body: `
      <p class="lede">Nói về một tác phẩm nghệ thuật thường là nói nó được làm ra khi nào, ở đâu hoặc bằng cách nào. Khi sự việc đã biết và chi tiết là điều trọng tâm, tiếng Trung đặt chi tiết vào khung ${zh('是……的', "shi4 … de5")}.</p>
      <p>Trong hình vẽ, ${zh('是')} và ${zh('的')} (xanh lam) giữ chi tiết (đỏ) tại chỗ:</p>
      <table class="data">${M.SHIDE.map(e => row(zh(e.w.join('')), e.focus, e.en)).join('')}</table>
      <p>Ngôi chùa tháp là có thật: tháp gỗ ở Ứng Huyện, Sơn Tây, được xây năm ${M.PAGODA}, và là ngôi tháp toàn gỗ lâu đời nhất còn đứng ở Trung Quốc.</p>
      <ul>
        <li>Chi tiết nằm giữa ${zh('是')} và động từ: ${zh('你是什么时候来的？')} Bạn đến khi nào?</li>
        <li>${zh('是')} có thể bỏ khi nói; ${zh('的')} thì không: ${zh('我昨天来的。')}</li>
        <li>Với một sự việc mới, hãy dùng ${zh('了')} thay vào: ${zh('我昨天买了一幅画。')} Hôm qua tôi mua một bức tranh. Khi được hỏi về sau, nó trở thành ${zh('这幅画是在哪儿买的？')}</li>
      </ul>
`,
    cam: { target: [ST.shide, 0.6, 0.8], az: 0, el: 44, dist: 44 }, lit: 'shide', look: {}, scene: 'shide',
    fig: "Chi tiết nằm giữa 是 và 的",
  },
  {
    kicker: '3.8 · literary text', title: "Cấu trúc của một bài thơ", sub: "Lý Bạch, Tĩnh dạ tư",
    body: `
      <p class="lede">Văn bản Văn học là một dạng bài đọc. Đây là một trong những bài thơ nổi tiếng nhất của ngôn ngữ này, của ${zh('李白', "Li3 Bai2")} (701–762), như tuyển tập ${zh('唐诗三百首')} in:</p>
      ${passage(M.POEM.lines.map((l, i) => `${l}${i % 2 ? '。' : '，'}`), `${M.POEM.title} · ${M.POEM.author}`)}
      <table class="data">${M.POEM.lines.map((l, i) => row(pinyin(M.POEM.py[i]), M.POEM.en[i])).join('')}</table>
      ${one(M.POEM.lines.map((l, i) => `${l}${i % 2 ? '。' : '，'}`).join(''), "Nghe bài thơ")}
      <p>Cấu trúc của nó hiện rõ trong hình vẽ, bốn dòng, mỗi dòng năm chữ:</p>
      <ul>
        <li><b>Vần</b> (đỏ): các dòng 1, 2 và 4 kết thúc bằng cùng một vần, ${pinyin('guang1')}, ${pinyin('shuang1')}, ${pinyin('xiang1')}.</li>
        <li><b>Đối</b> (xanh lam): các dòng 3 và 4 mở đầu bằng cùng một hình thức, ${zh('举头')} (ngẩng đầu) và ${zh('低头')} (cúi đầu), và vầng trăng trên cao chuyển thành quê nhà xa xôi.</li>
        <li><b>Bước ngoặt</b>: ánh trăng bị nhầm là sương (các dòng 1–2) trở thành nỗi nhớ nhà (3–4).</li>
      </ul>
      <p>Các bản cũ đọc là ${zh('看月光')} và ${zh('望山月')}; bản ở trên là bản học sinh được học. Trong bài thi, các câu hỏi về văn bản văn học hỏi cả về tâm trạng và thái độ lẫn sự kiện: ở đây, nỗi nhớ nhà của một người lữ hành (${zh('思故乡')}).</p>
`,
    cam: { target: [ST.poem, 0.4, 0.2], az: 0, el: 60, dist: 30 }, lit: 'poem', look: {}, scene: 'poem',
    fig: "Vần và các dòng đối nhau",
  },
  {
    kicker: '3.9 · rate and intonation', title: "Đọc to", sub: "thanh điệu và quãng nghỉ trong một dòng",
    body: `
      <p class="lede">Use an appropriate rate of speech and effective intonation patterns. The presentation’s delivery row asks for pacing and intonation the audience can follow.</p>
      <p>The graph paper plots the first line of the poem as it is read: each syllable’s tone (Chapter 1’s pitch scale), traced in red, and a pause (blue) after the second syllable.</p>
      <p>${zh(M.LINE.zh.join(''))}: ${pinyin(M.POEM.py[0])}, tones ${M.LINE.tones.join(' ')}. Five-character lines are read in two beats, two syllables and then three: ${zh('床前')} / ${zh('明月光')}.</p>
      <ul>
        <li>Keep each tone whole even when you speed up; it is the tones that let a listener follow a fast speaker.</li>
        <li>Pause at the joints of meaning, not mid-phrase: after ${zh('首先')}, after a topic, before ${zh('但是')}.</li>
        <li>A steady rate beats a fast one: the delivery row asks that the audience can follow you without effort.</li>
      </ul>
      ${one('床前明月光', "Nghe: dòng 1")}`,
    cam: { target: [ST.voice, 2.7, 0], az: 0, el: 6, dist: 30 }, lit: 'reading', look: {}, scene: 'voice',
    fig: "Hai nhịp, rồi ba",
  },
  {
    kicker: '3.10 · idiomatic expressions', title: "Vẽ mắt rồng", sub: "các thành ngữ bốn chữ về nghệ thuật",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Chinese has thousands of four-character idioms, ${zh('成语', 'cheng2yu3')}, many with a story behind them.</p>
      <p>${zh('画龙点睛', "hua4 long2 dian3 jing1")}: paint a dragon, dot its eyes. A ninth-century history of painting tells of the painter ${zh('张僧繇', "Zhang1 Seng1yao2")}, who painted dragons on a temple wall without eyes, saying that if he dotted them they would fly away. People thought it nonsense and insisted; he dotted two, and those two flew off in thunder, while the eyeless ones stayed on the wall. The idiom now means ${M.IDIOM.means}.</p>
      <p>The figure lights the four characters in turn; the last, the eye ${zh('睛')}, is the point.</p>
      <table class="data">${M.MORE.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <p>Used well, one idiom lifts a presentation: ${zh('这幅画的颜色很简单，可是那一点红色真是画龙点睛。')} (The painting’s colours are simple, but that one touch of red really brings it to life.) Used wrongly, it stands out; choose one or two you are sure of.</p>`,
    cam: { target: [ST.idiom, 0.8, 0.6], az: 0, el: 40, dist: 28 }, lit: 'eye', look: {}, scene: 'idiom',
    fig: "Con mắt làm rồng sống dậy",
  },
  {
    kicker: '3.11 · research', title: "Tìm hiểu một chủ đề", sub: "mỗi nhận định gắn với một nguồn",
    body: `
      <p class="lede">Use research strategies to gather information and evidence. The Project Presentation rewards what you found, not what you assumed.</p>
      <p>The CED names the habit to avoid: students ‘often use generalizations, personal anecdotes, and even stereotypes rather than researched examples’, and it suggests credible sources: reputable news outlets, cultural institutions, government, and authentic media from the target culture.</p>
      <p>The figure ties each claim about the qipao (${zh('旗袍', 'qi2pao2')}) to its source (notes written for Atlas):</p>
      <table class="data">${M.RESEARCH.claims.map(([z, en], i) => row(zh(z), en, `${zh(M.RESEARCH.sources[i][0])} · ${M.RESEARCH.sources[i][1]}`)).join('')}</table>
      <p>A claim with no tie, like ${zh(M.RESEARCH.weak)} (${M.RESEARCH.weakEn}), is a generalization, and a wrong one: it costs the cultural-understanding row.</p>
      <p>Cite as you speak: ${zh('根据……', 'gen1ju4')} (according to), ${zh('……的文章说', "de5 wen2zhang1 shuo1")} (…’s article says), ${zh('我在……上看到', "wo3 zai4 … shang4 kan4dao4")} (I saw on…).</p>`,
    cam: { target: [ST.research, 1.6, 0], az: 0, el: 20, dist: 38 }, lit: 'sources', look: {}, scene: 'research',
    fig: "Các nhận định gắn với nguồn",
  },
  {
    kicker: '3.12 · the Project Presentation', title: "Bài thuyết trình dự án", sub: `${M.PREP} phút chuẩn bị, ${M.SPEAK} để nói, ${M.POINTS} ý`,
    body: `      <p class="lede">Câu hỏi đầu tiên của bài thi, chiếm 20% điểm. Bạn tìm hiểu chủ đề được công bố trong Gói dự án khóa học vào tháng Giêng, nộp một dàn ý (Tài liệu tham khảo dự án cá nhân của bạn), và vào ngày thi có ${M.PREP} phút để chuẩn bị và ${M.SPEAK} để trình bày, với dàn ý trước mặt.</p>
      <p>${M.POINTS} ý, từng hàng một (hình vẽ thắp sáng từng hàng):</p>
      <table class="data">${M.ROWS.map(([n, p, w]) => row(n, `${p}`, w)).join('')}</table>
      <p>Hãy nghe phần mở đầu của một bài nói mẫu về nghề thêu Tô Châu, ${zh('苏绣', 'Su1xiu4')} (viết cho Atlas):</p>
      ${say(M.MODEL, "Nghe bài mẫu", 'lecture')}
      <p>Nó làm gì: nêu chủ đề, đưa ra ba yếu tố theo thứ tự (${zh('首先')}, ${zh('其次')}, ${zh('另外')}), hỗ trợ chúng bằng các ví dụ (một tác phẩm mất nhiều tháng để thêu; ngày nay có các trường dạy nghề này), và nối thực hành với một quan điểm (${zh('慢慢做、做到最好的精神')}: giá trị của việc làm một điều chậm rãi và tốt hết mức có thể). Rồi nó kết thúc bằng ${zh('总之')}.</p>
      <p>Ba phút là ngắn. Hãy chuẩn bị ba yếu tố, mỗi yếu tố một ví dụ, một câu về quan điểm cho mỗi yếu tố, và một câu mở đầu và một câu kết mà bạn thuộc lòng.</p>`,
    cam: { target: [ST.rubric, 0.6, 0.6], az: 0, el: 40, dist: 44 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "Mười một ý trong năm hàng",
  },
  {
    kicker: "Bài thi · tự luận", title: "Phần tự luận", sub: "bốn nhiệm vụ, một nửa số điểm",
    body: `
      <p class="lede">Phần I gồm bốn nhiệm vụ, chiếm 50% bài thi: hai nhiệm vụ nói, hai nhiệm vụ viết.</p>
      <table class="data"><tr><th>nhiệm vụ</th><th></th><th>trọng số</th><th>thời gian</th></tr>${M.FRQ.map(f => row(f.name, zh(f.zh), `${f.weight}%`, f.time)).join('')}</table>
      <ul>
        <li><b>Bài thuyết trình dự án</b> và <b>Hỏi đáp</b> (màu đỏ trong hình vẽ) dựa trên dự án khóa học của bạn; chúng được nói và ghi âm.</li>
        <li><b>Kể lại câu chuyện</b> (một câu chuyện từ bốn bức tranh) và <b>Trả lời email</b> (thư trả lời một người bạn hoặc một thành viên của cộng đồng) được gõ, bằng một trong hai hệ chữ, và không liên quan gì đến dự án. Bạn có 30 phút cho cả hai.</li>
      </ul>
      <p>Điều cả bốn có chung, theo lời CED cho mọi nhiệm vụ: một tổ chức logic với “các từ và cụm từ làm tăng sự mạch lạc”, và “sự đa dạng về từ vựng và cấu trúc ngữ pháp”. Các từ nối và cấu trúc của chương này phục vụ cả bốn.</p>
`,
    cam: { target: [ST.frq, 1.8, 0.6], az: -8, el: 20, dist: 40 }, lit: 'section', look: {}, scene: 'frq',
    fig: "Phần I theo trọng số",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Trung Quốc và các nước láng giềng. Các ghim đánh dấu bốn địa điểm trong Danh sách Di sản Thế giới của UNESCO vì nghệ thuật và kiến trúc của chúng.", facts: () => [['places', `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map((s, i) => [`s${i}`, { text: `${s.zh}, ${s.en} (${s.where}): ${s.what}.`, facts: () => [["Danh sách Di sản Thế giới", `${s.year}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.zh}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `Số lượt tham quan mỗi năm của một bảo tàng thành phố, tính bằng ${M.VISITS.unit} (chục nghìn; giả định).`, facts: () => R.map(([y, v]) => [`${y}`, `${v}`]) },
  low: { text: "Số lượt tham quan ít nhất trong biểu đồ.", facts: () => [[`${R[M.LOW][0]}`, `${R[M.LOW][1]} ${M.VISITS.unit}`]] },
  high: { text: `Số lượt tham quan nhiều nhất: gấp ${M.TIMES} lần mức ít nhất, 四倍.`, facts: () => [[`${R[M.HIGH][0]}`, `${R[M.HIGH][1]} ${M.VISITS.unit}`]] },
  trend: { text: "Tỉ lệ học sinh tiểu học của một thành phố học một lớp nghệ thuật truyền thống (thư pháp, hội họa, nhạc dân gian), theo từng năm (giả định).", facts: () => M.TREND.rows.map(([y, v]) => [`${y}`, `${v}%`]) },
  traced: { text: "Xu hướng vẽ từ năm đầu tiên: một lần sụt giảm, rồi tăng lên gấp đôi.", facts: () => [['from', `${M.TREND.rows[0][1]}%`], ['to', `${M.TREND.rows.at(-1)[1]}% (×${M.DOUBLE})`]] },
  parts: { text: "Năm phần của một bài nói, chia ra khi đi đến từng phần: phần mở đầu, ba ý, phần kết.", facts: s => { const g = M.talkU(M.U(s, 'talk')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['now', k < 0 ? "chưa có" : `${M.PARTS[k][0]} · ${M.PARTS[k][1]}`]]; } },
  link: { text: "Một cặp từ nối: một từ trước mỗi mệnh đề, cần cả hai.", facts: s => { const l = M.LINKS[M.turn(s, 'link', M.LINKS.length).k]; return [['now', l.s], ['means', l.en]]; } },
  measure: { text: "Số từ, lượng từ, danh từ. Lượng từ (đỏ) phân loại danh từ (xanh lam) theo kiểu loại.", facts: s => { const m = M.MEASURE[M.turn(s, 'measure', M.MEASURE.length).k]; return [['now', `${m.n}${m.m}${m.noun}: ${m.en}`], ['why', m.why]]; } },
  shide: { text: "是……的 đóng khung chi tiết (khi nào, ở đâu, bằng cách nào) của điều đã xảy ra.", facts: s => { const e = M.SHIDE[M.turn(s, 'shide', M.SHIDE.length).k]; return [['now', e.w.join('')], ['detail', e.focus]]; } },
  poem: { text: `${M.POEM.title}, của ${M.POEM.author} (đời Đường): bốn dòng, mỗi dòng năm chữ. Các dòng 1, 2 và 4 hiệp vần; các dòng 3 và 4 đối nhau.`, facts: () => [['rhymes', "光 霜 乡"], ['parallel', "举头 · 低头"]] },
  voice: { text: "Dòng đầu của bài thơ như cao độ theo thời gian: thanh điệu 2 2 2 4 1, với một quãng nghỉ sau âm tiết thứ hai.", facts: () => [['beats', '2 + 3']] },
  reading: { text: "Âm tiết đang được đọc, cao độ của nó được vẽ lại.", facts: s => { const u = M.voiceU(M.U(s, 'voice')), k = Math.min(Math.floor(u * 5), 4); return [['now', `${M.LINE.zh[k]}: thanh ${M.LINE.tones[k]}`]]; } },
  idiom: { text: `画龙点睛: ${M.IDIOM.means}.`, facts: () => M.IDIOM.zh.map((c, i) => [c, `${pinyin(M.IDIOM.py[i])}: ${M.IDIOM.en[i]}`]) },
  eye: { text: "Con mắt: trong câu chuyện, chấm điểm làm con rồng được vẽ bay đi.", facts: () => [['story', "历代名画记, thế kỷ 9"]] },
  sources: { text: "Ghi chú nghiên cứu về sườn xám (viết cho Atlas): các nguồn ở bên trái, các nhận định ở bên phải, mỗi cái đều có liên kết.", facts: () => M.RESEARCH.sources.map(([z, en]) => [z, en]) },
  rubric: { text: `${M.POINTS} ý của Bài thuyết trình dự án trong năm hàng.`, facts: s => { const r = M.ROWS[M.rubricU(M.U(s, 'rubric')).k]; return [[r[0], `${r[1]} points`], ["hỏi về", r[2]]]; } },
  section: { text: "Phần I: bốn nhiệm vụ tự luận, 50% số điểm.", facts: () => M.FRQ.map(f => [f.name, `${f.weight}%`]) },
};
