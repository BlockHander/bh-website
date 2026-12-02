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
import { listen } from '/vi/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Nghe") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const pct = M.SURVEY.rows.map(([z, en, v]) => row(zh(z), en, `${v}%`)).join('');
const A = Object.fromEntries(M.ASPECT.map(a => [a.key, a]));
const aspectRows = a => `<table class="data">${a.eg.map((e, i) => row(zh(e), a.en[i], one(e))).join('')}</table>`;
const strip = z => ({ target: [ST.aspect, 0.6, z], az: 0, el: 48, dist: 22 });

export const PAGES = [
  {
    kicker: "Chương 5", title: "Cuộc sống đương đại", sub: "đời sống hằng ngày đã thay đổi thế nào, và điều gì vẫn còn",
    body: `
      <p class="lede">Unit 5 is about life now: school and work, food and health, sport, media, travel. Its interpretive skills are the hardest on the exam: drawing conclusions and inferring what a source only implies.</p>
      <p>The CED asks three questions of the unit:</p>
      <ul>${M.EQ.map(q => `<li>${zh(q)}</li>`).join('')}</ul>
      <p>(How has contemporary life changed in the last twenty years? What impact do cultural values and traditions have on it? What influences how people see what matters?)</p>
      <p>The figure lays the last twenty years on a strip and raises a few markers from them: ${M.EVENTS.map(e => `${zh(e.zh)}, ${e.en}`).join('; ')}. Each one changed daily life: how people pay, talk, travel and watch.</p>
      <p>This is also the unit where the Project Presentation and the Project Q&A come together, and where the grammar of telling what happened (了, 过, 着) and of comparing (比) does most of its work.</p>`,
    cam: { target: [ST.years, 1.6, 0.5], az: -6, el: 26, dist: 58 }, lit: 'e0', look: {}, scene: 'years',
    fig: "Hai mươi năm trên một dải",
  },
  {
    kicker: '5.1 · cultural products, practices, perspectives', title: "Cao khảo", sub: "một kỳ thi mà cả một đất nước chuẩn bị",
    body: `
      <p class="lede">${zh('高考', 'gao1kao3')}, kỳ thi tuyển sinh đại học quốc gia, bắt đầu vào ngày ${M.GAOKAO.day} mỗi năm, và những năm gần đây có hơn mười triệu thí sinh.</p>
      <p>Hình vẽ dựng nó theo cách của CED:</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b>: ${zh(p.zh, p.py)}, ${p.eg}.</li>`).join('')}</ul>
      <p>Kỳ thi (xanh lam) là sản phẩm. Thực hành là những gì mọc lên xung quanh nó: năm cuối của thí sinh (${zh('高三')}) dành cho ôn tập, các thành phố làm đường phố gần điểm thi yên tĩnh, tài xế cho đi nhờ xe. Bên dưới (đỏ) là quan điểm giải thích cả hai: ${zh('重视教育')}, giáo dục như con đường dẫn đến cuộc sống tốt đẹp hơn, cho gia đình cũng nhiều như cho học sinh.</p>
      <p>Một bài thuyết trình hay câu trả lời Hỏi đáp tốt nêu rõ mối liên hệ đó. “Học sinh học chăm chỉ” là mô tả; “học sinh dành cả một năm cho nó vì một gia đình xem giáo dục là tương lai của con cái” là giải thích, và đó là điều các hàng tiêu chí hiểu biết văn hóa thưởng điểm.</p>
      <p>Các từ cho bối cảnh này: ${zh('考试', 'kao3shi4')} (kỳ thi), ${zh('成绩', 'cheng2ji4')} (kết quả), ${zh('压力', 'ya1li4')} (áp lực), ${zh('复习', 'fu4xi2')} (ôn tập), ${zh('考上大学', "kao3shang4 da4xue2")} (vào đại học).</p>`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 34, dist: 36 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Một kỳ thi đứng trên một quan điểm",
  },
  {
    kicker: '5.2 · literary text', title: "Đọc điều không được nói ra", sub: "một câu chuyện không bao giờ nói vì sao",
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
    fig: "Các manh mối, và điều chúng ngụ ý",
  },
  {
    kicker: '5.3 · correspondence', title: "Một lời từ chối lịch sự", sub: "điều một email có nghĩa nhưng không nói ra",
    body: `
      <p class="lede">Thư từ thường nói “không” một cách nhẹ nhàng. CED lưu ý học sinh thấy thư từ khó theo dõi; đọc theo từng đoạn giúp ích, và biết bước chuyển nằm ở đâu cũng vậy.</p>
      <p>Một email viết cho Atlas, từ một quản lý công ty gửi một học sinh đã nộp đơn xin thực tập hè:</p>
      ${both([`发件人：${M.MAIL.from}`, `收件人：${M.MAIL.to}`, `邮件主题：${M.MAIL.subject}`])}
      ${passage([`${M.MAIL.to}同学：`, ...M.MAIL.lines, M.MAIL.from])}
      <p>Đáp án nằm ở câu ${M.MAIL.turn + 1} (đỏ): ${zh(M.MAIL.lines[M.MAIL.turn])} Chỗ của năm nay đã đầy. Mọi thứ xung quanh nó (xanh lam) làm nó dịu đi: khen trước, hứa sau.</p>
      <ul>
        <li>${zh('不过', 'bu2guo4')}, ${zh('可是', 'ke3shi4')}, ${zh('但是', 'dan4shi4')}: bước chuyển thường theo sau một trong những từ này.</li>
        <li>${zh('有机会的话', "you3 ji1hui4 de5hua4")} (nếu có cơ hội) là lịch sự, không phải lời hứa: suy luận là Li Ming không nên mong có chỗ năm nay.</li>
        <li>Một câu hỏi như “What is most likely true about Li Ming’s application?” muốn biết ý nghĩa, không phải phép lịch sự.</li>
      </ul>`,
    cam: { target: [ST.mail, 2.2, 0], az: 8, el: 8, dist: 20 }, lit: 'mail', look: {}, scene: 'mail',
    fig: "Bước ngoặt và sự mềm mỏng quanh nó",
  },
  {
    kicker: '5.4 · audio and chart', title: "Rút ra kết luận", sub: "một khảo sát và một bản tin, đọc cùng nhau",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set the last questions want something neither source says alone.</p>
      <p>The chart (${M.SURVEY.place}):</p>
      <table class="data"><tr><th>${zh(M.SURVEY.title)}</th><th></th><th>%</th></tr>${pct}</table>
      <p>The report (written for Atlas):</p>
      ${say(M.REPORT, "Nghe bản tin", 'report')}
      <p>The chart gives the numbers: tutoring ${M.SURVEY.rows[0][2]}%, sports ${M.SURVEY.rows[M.CHART_KEY][2]}% (red). The report gives the reason (${zh('妈妈说高考最重要')}) and the expert’s advice (${zh('每天应该至少运动一个小时')}). Together they support a conclusion: exam pressure leaves students little time for exercise, though exercise could help their studies too.</p>
      <p>A conclusion is right when both sources back it and it claims no more than they do. ‘Students in Hangzhou do not like sports’ goes too far: the student wants to play basketball.</p>`,
    cam: { target: [ST.chart - 1.4, 2, 0], az: -12, el: 18, dist: 34 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Cột mà cả hai nguồn cùng xoay quanh",
  },
  {
    kicker: '5.5 · instructional guidance', title: "Làm theo chỉ dẫn", sub: "một bài học nấu ăn được ghi âm",
    body: `
      <p class="lede">Phần Hướng dẫn yêu cầu bạn làm theo các bước mà bạn chỉ nghe một hai lần. Hãy lắng nghe các từ chỉ thứ tự.</p>
      <p>Bài học được ghi âm của một giáo viên nấu ăn (viết riêng cho Atlas), về một món mà gần như gia đình nào cũng làm, ${zh('西红柿炒鸡蛋', "xi1hong2shi4 chao3 ji1dan4")} (cà chua xào trứng):</p>
      ${say(M.GUIDE.script, "Nghe bài học", 'announcement')}
      <ol>${M.GUIDE.steps.map(([z, en]) => `<li>${zh(z)}: ${en}</li>`).join('')}</ol>
      <p>Cấu trúc nằm ở những từ đánh dấu từng bước: ${zh('第一步', "di4yi1 bu4")}, ${zh('第二步', "di4er4 bu4")}, ${zh('先', 'xian1')}, ${zh('再', 'zai4')}, ${zh('最后', 'zui4hou4')}, và ở ${zh('以后', 'yi3hou4')} (sau khi) và ${zh('就', 'jiu4')} (rồi, ngay sau đó): ${zh('鸡蛋熟了就盛出来')}, lấy trứng ra ngay khi chín.</p>
      <p>Câu hỏi sẽ hỏi bước nào đến trước, cho thêm gì (muối vào trứng, đường ở cuối), bao nhiêu (${M.GUIDE.eggs} quả trứng) và vì sao làm một bước (trứng được cho lại vào cuối để giữ độ mềm).</p>`,
    cam: { target: [ST.guide - 1.6, 1, 0.4], az: -8, el: 40, dist: 24 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "Các bước, theo thứ tự",
  },
  {
    kicker: '5.6 · presentation', title: "Một bài thuyết trình", sub: "nhảy quảng trường, và hai mặt của nó",
    body: `
      <p class="lede">Bài nghe Thuyết trình là một bài nói ngắn có cấu trúc: một chủ đề, các ý chính, thường có hai phía, và quan điểm riêng của người nói ở cuối.</p>
      <p>Bài thuyết trình của một học sinh, viết riêng cho Atlas, về ${zh('广场舞', 'guang3chang3wu3')}, hình thức nhóm người nhảy theo nhạc ở quảng trường và công viên, cảnh quen thuộc vào buổi tối ở các thành phố Trung Quốc:</p>
      ${say(M.DANCE.script, "Nghe bài thuyết trình", 'lecture')}
      <p>Hãy nghe cấu trúc: nó là gì; vì sao mọi người làm vậy (${zh('不但能锻炼身体，而且能交朋友')}); vấn đề (tiếng nhạc, màu đỏ trong hình, và hàng xóm, màu xanh); các cách giải quyết (quy định giờ và âm lượng, nhảy bằng tai nghe); quan điểm của người nói (${zh('我觉得')}…).</p>
      <p>Kết luận nối một thực hành với một góc nhìn: người lớn tuổi coi trọng sức khỏe và đời sống cộng đồng. Câu hỏi thi về bài thuyết trình yêu cầu tìm ý chính, một chi tiết, quan điểm đối lập và kết luận của người nói.</p>`,
    cam: { target: [ST.dance + 1.5, 1.2, -0.5], az: -12, el: 34, dist: 40 }, lit: 'music', look: {}, scene: 'dance',
    fig: "Người nhảy, tiếng nhạc và hàng xóm",
  },
  {
    kicker: '5.7 · aspect 了', title: "了: đã xong, hoặc đã đổi", sub: "điều đã xảy ra, và điều mới",
    body: `
      <p class="lede">Động từ tiếng Trung không đổi theo thì. Các tiểu từ cho biết hành động nằm ở đâu trong thời gian, và 了 là tiểu từ đầu tiên: hành động đã hoàn tất (điểm đỏ), và kết quả của nó vẫn còn (màu xanh).</p>
      ${aspectRows(A.le)}
      <ul>
        <li>Đặt sau động từ, 了 đánh dấu hành động đã hoàn thành: ${zh('我吃了饺子')}. Đó không phải ‘thì quá khứ’: ${zh('明天我下了课就去')} (ngày mai, tan học rồi tôi sẽ đi) là tương lai.</li>
        <li>Đặt cuối câu, 了 đánh dấu một sự thay đổi, một tình huống mới: ${zh('下雨了')} (trời bắt đầu mưa rồi), ${zh('我十七岁了')} (tôi mười bảy tuổi rồi).</li>
        <li>Phủ định bỏ 了 và dùng 没: ${zh('我没吃饺子')}.</li>
      </ul>
      <p>Trong Kể chuyện, 了 đẩy các sự kiện đi tiếp: ${zh('他跑了过去，拿起了手机')}. Nhưng không phải động từ quá khứ nào cũng dùng nó: thói quen và trạng thái thì không (${zh('小时候我常常去奶奶家')}).</p>`,
    cam: strip(-6), lit: 'le', look: {}, scene: 'aspect',
    fig: "Đã xong, và bây giờ vẫn đúng",
  },
  {
    kicker: '5.8 · aspect 过', title: "过: một lần, trước đây", sub: "một trải nghiệm ở đâu đó trong quá khứ",
    body: `
      <p class="lede">过 nói rằng việc đó đã xảy ra ít nhất một lần, vào lúc nào đó trước bây giờ. Khi nào không quan trọng; điều quan trọng là nó đã xảy ra. Hình đặt điểm (đỏ) ở bất kỳ chỗ nào trên một đoạn quá khứ (xanh).</p>
      ${aspectRows(A.guo)}
      <ul>
        <li>${zh('我去过北京')}: Tôi đã từng đến Bắc Kinh (tôi biết nơi đó). ${zh('我去了北京')}: Tôi đã đến Bắc Kinh (trong một chuyến đi mà bạn đang kể).</li>
        <li>Phủ định là ${zh('没（有）……过')}: ${zh('我没吃过臭豆腐', "wo3 mei2 chi1guo5 chou4dou4fu5")}, tôi chưa từng ăn đậu phụ thối.</li>
        <li>Câu hỏi: ${zh('你去过中国吗？')} hoặc ${zh('你去过中国没有？')}</li>
      </ul>
      <p>过 là tiểu từ của các câu hỏi so sánh và trải nghiệm trong phần Hỏi đáp về dự án: ${zh('你吃过……吗？')} (Bạn đã từng ăn… chưa?) cần câu trả lời có 过: ${zh('我吃过一次，可是……')}</p>`,
    cam: strip(0), lit: 'guo', look: {}, scene: 'aspect',
    fig: "Một lần, vào lúc nào đó trước bây giờ",
  },
  {
    kicker: '5.9 · aspect 着', title: "着: đang diễn ra", sub: "một trạng thái kéo dài, quanh lúc này",
    body: `
      <p class="lede">着 nói rằng một trạng thái đang diễn ra: cửa đang mở, cô ấy đang mặc sườn xám. Hình vẽ nó như một khoảng (đỏ) trùm lên hiện tại. Đài Loan viết nó là ${zh('著')}, vì thế chữ phồn thể trong sách này viết ${zh('着')} là 著.</p>
      ${aspectRows(A.zhe)}
      <ul>
        <li>着 mô tả sự vật đang ở trạng thái nào, thường trong một khung cảnh: ${zh('墙上挂着一幅画')} (một bức tranh treo trên tường).</li>
        <li>Nó cũng chỉ cách thức của một hành động thứ hai: ${zh('他笑着说')} (anh ấy vừa cười vừa nói), ${zh('走着去')} (đi bộ).</li>
        <li>着 là một trạng thái; 在 là một hành động đang tiến hành. ${zh('她在穿衣服')}: cô ấy đang mặc quần áo vào. ${zh('她穿着旗袍')}: cô ấy đang mặc sườn xám.</li>
      </ul>
      <p>Trong một câu chuyện, 着 vẽ nên bối cảnh còn 了 đẩy các sự kiện đi: ${zh('外面下着雨，他打开了门。')} Bên ngoài trời đang mưa; anh ấy mở cửa.</p>`,
    cam: strip(6), lit: 'zhe', look: {}, scene: 'aspect',
    fig: "Một trạng thái, đang diễn ra quanh lúc này",
  },
  {
    kicker: '5.10 · comparing', title: "Đưa ra các so sánh", sub: "比, 没有……那么, 跟……一样",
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
    fig: "Cái này so với cái kia",
  },
  {
    kicker: '5.11 · the complement of degree', title: "Giỏi thế nào, nhanh thế nào", sub: "động từ + 得 + một lời mô tả",
    body: `
      <p class="lede">Để nói ai đó làm việc gì giỏi hay nhanh thế nào, tiếng Trung đặt lời mô tả sau động từ, nối bằng ${zh('得', 'de5')} (đỏ); lời mô tả (xanh) là bổ ngữ của nó.</p>
      <table class="data">${M.DE.map(d => row(zh(d.w.join('')), pinyin(d.py), d.en)).join('')}</table>
      <ul>
        <li>Khi có tân ngữ, lặp lại động từ hai lần hoặc đưa tân ngữ lên đầu: ${zh('他说中文说得很流利')}, hoặc ${zh('他中文说得很流利')}.</li>
        <li>Phủ định đặt sau 得: ${zh('我跑得不快')}, không phải ${zh('我不跑得快')}.</li>
        <li>Đó là cách khen, và cách mô tả một màn trình diễn: ${zh('她唱得非常好')}; ${zh('你中文说得真好！')}</li>
      </ul>
      <p>Ba tiểu từ nghe giống nhau nhưng viết khác nhau: ${zh('的')} trước danh từ (${zh('我的书')}), ${zh('地')} trước động từ (${zh('慢慢地走')}), ${zh('得')} sau động từ (${zh('走得慢')}). Các hàng kiểm soát ngôn ngữ trong bài viết tính cả sự khác biệt khi viết (chính tả).</p>`,
    cam: { target: [ST.de, 0.6, 0.4], az: 0, el: 42, dist: 26 }, lit: 'de', look: {}, scene: 'de',
    fig: "Động từ, 得, và thế nào",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "Trả lời tốt phần Hỏi đáp về dự án", sub: "chín điểm, bốn câu trả lời, mỗi câu bốn mươi giây",
    body: `
      <p class="lede">Phần Hỏi đáp được chấm theo bốn hàng tiêu chí: ${M.QA.rows.map(([r, p]) => `${r.toLowerCase()} (${p})`).join(', ')}, tổng cộng ${M.QA.points} điểm.</p>
      <p>Một bộ luyện tập, sau bài thuyết trình về thực phẩm và sức khỏe ở một thành phố Trung Quốc:</p>
      ${say(M.QA.intro, "Nghe: phần giới thiệu", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Câu hỏi ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>Một câu trả lời đạt điểm tối đa cho câu hỏi 3, câu so sánh:</p>
      ${say(M.QA.model, "Nghe: một câu trả lời mẫu", 'prompt')}
      ${both([M.QA.model[0][1]])}
      <p>Nó trả lời ngay từ những từ đầu (${zh('跟我们社区比')}), nêu một ví dụ từ nghiên cứu (${zh('夏天喝绿豆汤')}), so sánh bằng ${zh('更')} và ${zh('很少')}, và kết thúc bằng một góc nhìn (${zh('把健康看成是日常生活的一部分')}).</p>
      <p>Những lời cảnh báo của CED cho phần này: trả lời đầy đủ mỗi câu hỏi; đừng dựa vào các câu sáo rỗng (‘Câu hỏi hay quá’, ‘Để tôi suy nghĩ một phút’) ở mọi lượt; giữ nguyên văn phong bạn bắt đầu; và tự sửa khi lỡ nói sai, vì học sinh ‘không bị trừ điểm khi làm vậy trong kỳ thi.’ Hãy dùng đủ 40 giây.</p>`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Các câu hỏi vượt qua khoảng cách",
  },
  {
    kicker: "Bài thi · nói", title: "Phần thi nói", sub: "chuẩn bị, trình bày, trả lời",
    body: `
      <p class="lede">Phần A của Phần I được nói và ghi âm, tổng cộng khoảng mười lăm phút. Hình chạy đồng hồ của nó: ${M.SPEAK.prep} phút để chuẩn bị (xanh), ${M.SPEAK.talk} để trình bày, rồi bốn câu trả lời, mỗi câu ${M.SPEAK.answer * 60} giây (đỏ).</p>
      <table class="data">
        <tr><th>câu hỏi</th><th>tỷ lệ</th><th>điểm</th><th>thời gian</th></tr>
        <tr><td>Câu 1 Trình bày dự án</td><td>${M.SPEAK.share[0]}%</td><td>${M.SPEAK.points[0]}</td><td>${M.SPEAK.prep} phút để chuẩn bị, ${M.SPEAK.talk} để trình bày, cùng với Tài liệu tham khảo dự án cá nhân của bạn</td></tr>
        <tr><td>Câu 2 Hỏi đáp về dự án</td><td>${M.SPEAK.share[1]}%</td><td>${M.SPEAK.points[1]}</td><td>4 câu hỏi, mỗi câu nghe hai lần, ${M.SPEAK.answer * 60} giây cho mỗi câu trả lời</td></tr>
      </table>
      <p>Hai phần cộng lại chiếm hơn một phần ba bài thi. Cách dùng thời gian hiệu quả:</p>
      <ul>
        <li>Trong 3 phút chuẩn bị, đánh số ba yếu tố của bạn trên tài liệu tham khảo và chọn một ví dụ về góc nhìn cho mỗi yếu tố.</li>
        <li>Trong phần trình bày, nói to cấu trúc: ${zh('首先……其次……最后……总的来说……')}</li>
        <li>Trong phần Hỏi đáp, câu đầu tiên trả lời; các câu sau đưa lý do và ví dụ. Im lặng tốn điểm hơn một lỗi nhỏ.</li>
      </ul>`,
    cam: { target: [ST.speak, 0.6, 0], az: 0, el: 40, dist: 36 }, lit: 'clock', look: {}, scene: 'speak',
    fig: "Chuẩn bị, trình bày, trả lời",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  years: { text: "Hai mươi năm cuộc sống thường ngày trên một dải, vài cột mốc nhô lên khỏi nó.", facts: () => [['from', `${M.YEARS.from}`], ['to', `${M.YEARS.to}`]] },
  ...Object.fromEntries(M.EVENTS.map((e, i) => [`e${i}`, { text: `${e.zh}: ${e.en}.`, facts: () => [['year', `${Math.floor(e.y)}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()}: ${p.zh} (${pinyin(p.py)}).`, facts: () => [['here', p.eg]] }])),
  story: { text: "Một truyện ngắn viết riêng cho Atlas. Các manh mối màu xanh; câu cuối, màu đỏ, trả lời chúng mà không nói vì sao.", facts: () => [['clues', `sentences ${M.STORY.clue.map(i => i + 1).join(', ')}`], ['implied', M.STORY.meaning]] },
  mail: { text: "Một email viết riêng cho Atlas: một lời từ chối lịch sự. Bước ngoặt màu đỏ; sự mềm mỏng quanh nó màu xanh.", facts: () => [["đáp án", `sentence ${M.MAIL.turn + 1}`]] },
  chart: { text: `Một khảo sát ${M.SURVEY.n} học sinh (giả định): các em thường làm gì nhất sau giờ học.`, facts: () => M.SURVEY.rows.map(([z, en, v]) => [en, `${v}%`]) },
  key: { text: "Hàng mà bản tin và chuyên gia cùng xoay quanh: thể thao.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "Nguồn âm thanh: một phóng viên và một học sinh, viết riêng cho Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  cook: { text: "Một bài học nấu ăn được ghi âm (viết riêng cho Atlas): hướng dẫn.", facts: () => [['eggs', `${M.GUIDE.eggs}`]] },
  steps: { text: "Các bước giáo viên đưa ra, xếp theo thứ tự.", facts: s => { const g = M.guideU(M.U(s, 'guide')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['step', k < 0 ? "chưa có" : `${k + 1}: ${M.GUIDE.steps[k][1]}`]]; } },
  square: { text: "Nhảy quảng trường: các nhóm nhảy theo nhạc ở quảng trường công cộng vào buổi tối.", facts: () => [['dancers', `${M.DANCE.rows * M.DANCE.cols}`]] },
  music: { text: "Chiếc loa: tiếng nhạc là vấn đề mà bài thuyết trình xoay quanh.", facts: () => [['response', "quy định giờ và âm lượng; nhảy bằng tai nghe"]] },
  neighbors: { text: "Những người hàng xóm muốn yên tĩnh vào buổi tối: phía bên kia của bài thuyết trình.", facts: () => [['complaint', "tiếng nhạc quá to"]] },
  ...Object.fromEntries(M.ASPECT.map(a => [a.key, { text: `${a.p} (${pinyin(a.py)}): ${a.name}.`, facts: () => a.eg.map((e, i) => [e, a.en[i]]) }])),
  compare: { text: "Hai cột được so sánh. Các dạng: 比 cho hơn, 没有……那么 cho kém, 跟……一样 cho bằng.", facts: s => { const c = M.COMPARE[M.turn(s, 'compare', M.COMPARE.length).k]; return [['now', c.zh], ['form', c.form]]; } },
  de: { text: "Động từ + 得 + một lời mô tả: giỏi thế nào, nhanh thế nào, nhiều thế nào.", facts: s => { const d = M.DE[M.turn(s, 'de', M.DE.length).k]; return [['now', d.w.join('')], ['meaning', d.en]]; } },
  people: { text: "Người đối thoại (ghi âm) và bạn. Mỗi câu hỏi được nghe hai lần; bạn trả lời trong 40 giây.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "Bốn câu hỏi, không bao giờ biết trước. Một câu yêu cầu so sánh.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k][0][1]]]; } },
  clock: { text: "Phần thi nói trên đồng hồ tính bằng phút.", facts: () => [['prepare', `${M.SPEAK.prep} min`], ['present', `${M.SPEAK.talk} min`], ['answers', `4 × ${M.SPEAK.answer * 60} s`]] },
};
