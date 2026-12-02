// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. The Latin is ../texts.js (The Latin Library, Ovid, Metamorphoses 8); every English translation is
// written for Atlas, literal enough to check word by word, and says so. The project's facts and points are the CED's
// (Course Project, pp. 171-175; scoring guideline for FRQs 4 and 5; Exam Overview, p. 225), through model.js.
import * as M from './model.js';
import { ST, geoAt, ROW_Y } from './world.js';

const src = t => `<p style="font: 12px var(--mono); color: var(--muted)">${t}</p>`;
const AT = "Bản dịch viết cho Atlas.";
const poem = (a, b, en) => `<ol class="passage" start="${a}" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${M.OV(a, b).map(l => `<li>${l.text}</li>`).join('')}</ol>${en ? `<p style="font: italic 15px/1.45 var(--serif); color: var(--muted); margin: 4px 0 2px">${en}</p>` : ''}${src(`Ovid, <i>Metamorphoses</i> 8.${a}${b > a ? `–${b}` : ''} (The Latin Library). ${AT}`)}`;
const la = t => `<span class="la"><i>${t}</i></span>`;
const scanned = k => { const r = M.SCAN[k]; return `<p style="font: 15px/1.6 var(--mono); color: var(--strong)">${r.feet.map(f => f.map(i => r.syl[i].t).join('·')).join(' | ')}<br>${r.feet.map(f => f.map((i, j) => (f.length === 3 && j > 0) ? '˘' : '¯').join(' ')).join(' | ')}</p>`; };
const P = M.PROJECT;

export const PAGES = [
  {
    kicker: "Chương 6", title: "Thơ tiếng Latin và dự án của khóa học", sub: "thơ đọc ngay khi gặp, Daedalus của Ovid và các bài luận dự án",
    body: `
      <p class="lede">Đơn vị cuối có hai phần: thêm thơ Latin, do giáo viên của bạn chọn và đọc ngay khi gặp, và dự án của khóa học, bốn đoạn văn mới bạn nghiên cứu kỹ và viết về chúng trong kỳ thi.</p>
      <p>Một nửa phần trắc nghiệm là <b>đọc ngay khi gặp</b>: 26 trong 52 câu hỏi về những đoạn bạn chưa từng thấy, của Pliny, Vergil và các tác giả khác, một số được viết riêng cho kỳ thi. Thơ trong số đó thường là hexameter dactylic nhất. Vì vậy chương này đọc thơ theo cách kỳ thi yêu cầu: từng dòng, không có chú giải, bắt đầu từ các đuôi từ và vần luật.</p>
      <p>Bài thơ của nó là một trong những bài đọc Teacher’s Choice mà CED gợi ý: câu chuyện của Ovid về <b>Daedalus và Icarus</b> (<i>Metamorphoses</i> 8.183–235). Ovid (43 BCE–17 CE) trẻ hơn Vergil một thế hệ; <i>Metamorphoses</i> của ông, hoàn thành khoảng năm 8 CE, là một thiên sử thi về những cuộc biến hình với cùng vần luật như <i>Aeneid</i>, nhưng nhanh hơn, dí dỏm hơn và quan tâm đến cảm xúc hơn là đế quốc. Hình theo dõi chuyến bay: về phía bắc từ Crete, với Delos và Paros phía sau, Samos bên trái, Lebinthos và Calymne bên phải, cho đến khi Icarus bay quá cao và rơi xuống vùng biển mang tên mình.</p>
      <p>Rồi đến <b>dự án của khóa học</b> (Đơn vị 6 của CED): ${P.passages} đoạn văn ngoài đề cương, ${P.prose} văn xuôi và ${P.poetry} thơ, được công bố mỗi mùa hè; hai điểm kiểm tra trên lớp; và Câu hỏi tự luận 4 và 5 trong kỳ thi. Cùng nhau chúng là ${M.PROJECT_PTS} điểm và ${M.PROJECT_WEIGHT}% điểm AP của bạn.</p>`,
    cam: { target: geoAt(25.8, 37.0, 0), az: 0, el: 62, dist: 44 }, lit: 'flight', look: {}, scene: 'map',
    fig: "Chuyến bay từ Crete",
  },
  {
    kicker: '6.1', title: "Đọc thơ ngay khi gặp", sub: "động từ trước, rồi đuôi từ, rồi vần luật",
    body: `
      <p class="lede">Khi đọc ngay, hãy đọc một dòng thơ theo từng lượt: tìm các động từ, rồi ghép mọi đuôi từ, rồi để vần luật quyết định những gì đuôi từ để ngỏ.</p>
      ${poem(188, 189, "Ông nói, và gửi tâm trí mình vào những nghệ thuật chưa ai biết, và làm mới thiên nhiên. Vì ông xếp các chiếc lông theo thứ tự …")}
      <ol>
        <li><b>Động từ</b> (đỏ): ${la('dixit')}, ${la('dimittit')}. Đuôi của chúng cho biết chủ ngữ: ông, Daedalus.</li>
        <li><b>Đuôi từ</b>: ${la('animum')} là đối cách, tân ngữ của ${la('dimittit')}; ${la('ignotas')} và ${la('artes')} (xanh) đều là đối cách số nhiều giống cái, nên chúng đi cùng nhau, “những nghệ thuật chưa ai biết”, và ${la('in')} với đối cách nghĩa là “vào”. Cặp này bao quanh nửa sau của dòng, một mẫu ưa thích của cả Ovid lẫn Vergil.</li>
        <li><b>Vần luật</b>: khi một đuôi có thể là hai thứ, hãy scan. Một -a cuối là ngắn ở chủ cách và dài ở ablative số ít; vần luật cho bạn biết cái nào.</li>
      </ol>
      <p>Những thói quen khác có ích: một <b>phân từ</b> thuộc về một danh từ và thường giấu cả một mệnh đề (${la("motaque pependit in aura")}, “ông treo trong không khí mà ông đã làm chuyển động”); <b>-que</b> nối từ nó đứng cùng với điều đi trước; một <b>ablative</b> không có giới từ thường là phương tiện, cách thức hoặc một ablative tuyệt đối; thơ bỏ ${la('esse')} và dùng các dạng ngắn (${la('maduere')} = ${la('maduerunt')}).</p>
      <p><i>Trong kỳ thi:</i> các câu hỏi đọc ngay hỏi nghĩa của một từ trong ngữ cảnh, cách và cách dùng của một danh từ, một đại từ chỉ cái gì, và bản dịch tốt nhất của một cụm. Hãy đọc cả đoạn một lần trước khi trả lời bất kỳ câu nào.</p>`,
    cam: { target: [ST.sight, 1.6, 0], az: 0, el: 34, dist: 26 }, lit: 'pair188', look: {}, scene: 'sight',
    fig: "Một dòng thơ Ovid, đọc ngay khi gặp",
  },
  {
    kicker: '6.1', title: "Daedalus chế tạo đôi cánh", sub: "Metamorphoses 8.183–195",
    body: `
      <p class="lede">Bị vua Minos nhốt ở Crete, nhà phát minh Daedalus quyết định rằng nếu đất liền và biển bị đóng, thì bầu trời vẫn mở.</p>
      ${poem(183, 187, "Trong lúc đó Daedalus, ghét Crete và cuộc lưu đày dài, và xúc động vì tình yêu quê hương, bị biển nhốt lại. “Dù ông ta chặn các vùng đất và các lằn sóng,” ông nói, “bầu trời ít nhất vẫn mở; ta sẽ đi lối ấy: Minos có thể chiếm hữu mọi thứ, ông ta không chiếm hữu không khí.”")}
      <p>Hãy để ý sự lặp lại có biến tấu: ${la("possideat … non possidet")}, “hãy để ông ta chiếm hữu … ông ta không chiếm hữu”, và từ ${la('aera')}, không khí, để dành đến cuối. Rồi đến công việc:</p>
      ${poem(189, 195, "… Vì ông xếp các chiếc lông theo thứ tự, bắt đầu từ chiếc nhỏ nhất, chiếc dài theo sau chiếc ngắn hơn, đến nỗi bạn sẽ nghĩ chúng mọc trên một sườn dốc: như ống sáo của người chăn cừu từng nhô lên từng chút từ những cây sậy có độ dài không đều; rồi ông buộc phần giữa bằng chỉ và phần đáy bằng sáp, và, xếp như vậy, uốn chúng thành một đường cong nhỏ, để bắt chước những con chim thật. Cậu bé Icarus đứng bên cạnh ông …")}
      <p>Hình dựng đôi cánh như Ovid làm: những chiếc lông (đỏ) xếp từ nhỏ nhất lên, chiếc sau dài hơn chiếc trước (${la("longam breviore sequenti")}, một ablative tuyệt đối: “một chiếc dài, một chiếc ngắn hơn theo sau”), chỉ ở phần giữa và sáp ở gốc (xanh), rồi đường cong nhẹ. <b>Simile (phép so sánh)</b> về ống sáo của người chăn cừu (${la('fistula')}) cho ta hình dạng: những cây sậy dài dần.</p>
      <p><b>Trật tự từ</b> của Ovid đáng được chú ý: ${la("lino medias et ceris alligat imas")} đặt hai cặp song song (chỉ–phần giữa, sáp–phần đáy), với động từ ở giữa. Và hãy để ý danh hiệu bài thơ trao cho Daedalus: ông làm mới thiên nhiên (${la("naturamque novat")}). Câu hỏi của câu chuyện là liệu ông có nên làm vậy.</p>`,
    cam: { target: [ST.wings + 1, 2, 0], az: 0, el: 12, dist: 22 }, lit: 'feathers', look: {}, scene: 'wings',
    fig: "Những chiếc lông xếp từ nhỏ nhất trước",
  },
  {
    kicker: '6.1', title: "Scan thơ Ovid", sub: "cùng một hexameter, nhẹ tay hơn",
    body: `
      <p class="lede">Ovid writes the same dactylic hexameter as Vergil, with the same rules. His lines tend to be quicker: more dactyls, fewer elisions.</p>
      <p>The three rows of the figure are lines 187–189:</p>
      ${poem(187, 187, "Minos có thể chiếm hữu mọi thứ, ông ta không chiếm hữu không khí.")}
      ${scanned('8.187')}
      <p>Two things to note. First, ${la('aera')} here is the Greek accusative of ${la('aer')}, “air,” and it has three syllables, ${la('ā-ĕ-ră')}: the a and e are not a diphthong. (The same letters in ${la('aera')} from ${la('aes')}, “bronzes,” as in <i>Aeneid</i> 6.847, make two: ${la('ae-ra')}.) The meter decides: only three syllables fit. Second, the line has ${M.nDactyls('8.187')} dactyls in its first five feet, so it has ${12 + M.nDactyls('8.187')} syllables.</p>
      ${scanned('8.188')}
      ${scanned('8.189')}
      <p>Line 189 opens with a spondee, ${la('nātū-')}, both vowels long by nature (from ${la('nātūra')}), then ${la("-ramque no-")}: the ${la('-ram')} is long because m and q follow. When you scan, mark these first: diphthongs, vowels before two consonants, and any vowel you know is long (endings like the ablative ${la('-ā')}, ${la('-ō')}, or ${la('-īs')}). Then fill the feet from both ends: the line always ends ¯ ˘ ˘ | ¯ ×.</p>
      <p><i>On the exam:</i> a sight poetry set may include a scansion question: “Which is the correct scansion of the first four feet of line 3?” Count syllables after elision first: 12 plus the number of dactyls.</p>`,
    cam: { target: [ST.meter - 0.4, 2.4, 0], az: 0, el: 8, dist: 42 }, lit: 'ovidMeter', look: {}, scene: 'meter',
    fig: "Các dòng 8.187–189 được scan",
  },
  {
    kicker: '6.2', title: "Con đường ở giữa", sub: "Metamorphoses 8.200–216",
    body: `
      <p class="lede">Đôi cánh đã xong. Daedalus thử chúng, rồi đưa cho con trai lời cảnh báo mà cả câu chuyện xoay quanh.</p>
      ${poem(203, 208, "Ông cũng dặn con trai: “Icarus,” ông nói, “cha dặn con hãy chạy trên lối ở giữa, để nếu con bay quá thấp thì nước không đè nặng lông của con, hoặc nếu quá cao thì lửa không thiêu chúng: hãy bay giữa hai bên. Và cha không bảo con nhìn Bootes hay Helice hay thanh kiếm rút của Orion: hãy đi con đường có cha dẫn!”")}
      <p>Ngữ pháp của một lời cảnh báo: ${la("moneo, ne … unda gravet … ignis adurat")}, một mệnh đề <b>mục đích phủ định</b> (hoặc sợ hãi) với subjunctive; hai điều kiện, ${la("si demissior ibis … si celsior")}, với các so sánh hơn (“quá thấp”, “quá cao”). Các mệnh lệnh đến cuối cùng và ngắn: ${la("inter utrumque vola")}; ${la("me duce carpe viam")}, với một ablative tuyệt đối, ${la("me duce")}, “có ta làm người dẫn”.</p>
      <p>Trong hình, Daedalus (xanh) giữ trong dải nhạt ở giữa; Icarus (đỏ) đi theo, bay lên về phía mặt trời, và rơi xuống. Ovid chuẩn bị cho cú rơi bằng cảm xúc: khi lắp đôi cánh, má người già ướt và tay run (${la("genae maduere seniles, et patriae tremuere manus")}), và ông hôn con trai ${la("non iterum repetenda")}, “những nụ hôn không thể lặp lại”. Rồi một <b>simile</b>: ông bay trước như một con chim đã dẫn đàn con từ tổ cao ra không trung.</p>
      <p>Một ngư dân, một người chăn cừu và một nông dân ngước nhìn và tưởng họ là các thần (8.217–220): Ovid cho thấy sự kinh ngạc từ mặt đất trước khi thảm họa xảy đến.</p>`,
    cam: { target: [ST.middle, 4.4, 0], az: 0, el: 6, dist: 30 }, lit: 'middle', look: {}, scene: 'middle',
    fig: "Giữa biển và mặt trời",
  },
  {
    kicker: '6.2', title: "Sự rơi của Icarus", sub: "Metamorphoses 8.220–235",
    body: `
      <p class="lede">Qua khỏi các hòn đảo, cậu bé bắt đầu thích thú chuyến bay táo bạo, rời người dẫn đường và bay lên cao. Mặt trời làm mềm sáp.</p>
      ${poem(223, 230, "khi cậu bé bắt đầu thích thú chuyến bay táo bạo và bỏ người dẫn đường của mình và, bị khát vọng bầu trời lôi cuốn, đẩy hướng bay lên cao hơn. Sự gần kề của mặt trời thiêu đốt làm mềm lớp sáp thơm, những dây buộc của các chiếc lông; sáp đã tan: cậu vẫy đôi tay trần, và, thiếu mái chèo, cậu không nắm được không khí, và miệng cậu, đang gọi tên cha, bị làn nước xanh thẫm nuốt lấy, làn nước lấy tên từ cậu.")}
      ${poem(231, 235, "Nhưng người cha bất hạnh, không còn là cha nữa, nói “Icarus,” ông nói, “Icarus, con ở đâu? Ta phải tìm con ở vùng nào?” “Icarus” ông cứ gọi mãi: ông thấy những chiếc lông trên sóng và nguyền rủa chính nghệ thuật của mình, và đặt thi thể vào một ngôi mộ, và vùng đất được đặt tên theo người chôn ở đó.")}
      <p>Hãy tìm điều làm đoạn kết cảm động: <b>sự lặp lại</b> ${la("Icare")} ba lần, mỗi lần với một động từ khác (${la("dixit, dixit, dicebat")}); nghịch lý ${la("pater infelix, nec iam pater")}, “một người cha không còn là cha”; <b>ẩn dụ</b> ${la("remigio … carens")}, “thiếu mái chèo”, đôi tay giờ là mái chèo không có bản; và <b>aetiology (lý giải nguồn gốc)</b>, giải thích một cái tên, ở cả hai đoạn kết: biển Icarian (${la("quae nomen traxit ab illo")}) và vùng đất, Icaria, được đặt theo tên cậu bé được chôn ở đó.</p>
      <p>Và sự mỉa mai: nhà phát minh đã “làm mới thiên nhiên” nguyền rủa chính nghệ thuật của mình (${la("devovitque suas artes")}). Với một bài luận, đây là một luận điểm mạnh: Ovid trình bày phát minh của con người vừa kỳ diệu vừa nguy hiểm.</p>`,
    cam: { target: geoAt(26.1, 37.4, 0), az: 0, el: 58, dist: 22 }, lit: 'isles', look: {}, scene: 'map',
    fig: "Vào biển Icarian",
  },
  {
    kicker: "Dự án", title: "Dự án của khóa học", sub: "bốn đoạn văn, hai điểm kiểm tra",
    body: `
      <p class="lede">Dự án của khóa học là mới từ CED năm 2025. Mỗi mùa hè chương trình AP Latin công bố ${P.passages} đoạn văn Latin nguyên bản mà học sinh nghiên cứu trong năm.</p>
      <ul>
        <li><b>Các đoạn văn:</b> ${P.prose} văn xuôi và ${P.poetry} thơ, mỗi đoạn ${P.words[0]}–${P.words[1]} từ, của nhiều tác giả, chủ đề và thời kỳ khác nhau. Mỗi đoạn có tiêu đề, nguồn gốc, một phần giới thiệu ngắn, văn bản Latin, bảng chú giải các từ không có trong danh sách từ vựng bắt buộc, và một chú giải ngắn. Chúng được phát cho giáo viên qua AP Digital Portfolio.</li>
        <li><b>Điểm kiểm tra 1</b> (${P.cp1} điểm): một bản tóm tắt nháp bằng văn bản về một đoạn.</li>
        <li><b>Điểm kiểm tra 2</b> (${P.cp2} điểm): một sản phẩm hoặc bài trình bày diễn giải một đoạn, được chứng minh bằng bằng chứng từ văn bản.</li>
        <li>Giáo viên của bạn chấm cả hai điểm kiểm tra theo thang chấm của CED; cùng nhau chúng chiếm ${M.WEIGHT.checkpoints}% điểm AP của bạn.</li>
      </ul>
      <p>Trong kỳ thi, Câu hỏi tự luận 4 và 5 mỗi câu in một đoạn, một văn xuôi và một thơ, đúng như đã cho trên lớp nhưng không có tiêu đề, nguồn gốc, phần giới thiệu, bảng chú giải hay chú giải. Bạn sẽ không biết trước hai đoạn nào, nên hãy chuẩn bị cả bốn.</p>
      <p>Cách chuẩn bị một đoạn: dịch sát nghĩa và kiểm tra mọi dạng từ; viết một bản tóm tắt 4–5 câu bao quát phần đầu, giữa và cuối; liệt kê các ý chính, các quan điểm, và các thủ pháp phong cách của nó cùng tiếng Latin cho mỗi thứ; và học bối cảnh mà phần giới thiệu cho. Bạn có thể đọc tác phẩm lớn hơn mà nó thuộc về, bằng tiếng Latin hoặc tiếng Anh, nhưng không bắt buộc, và kỳ thi không thưởng cho điều đó.</p>
      <p>Atlas không thể in các đoạn văn của năm đó (chúng được phát cho các lớp học), nên các FRQ luyện tập của nó dùng những đoạn thuộc phạm vi công cộng có cùng độ dài và loại.</p>`,
    cam: { target: [ST.project, 2, 0], az: 0, el: 14, dist: 30 }, lit: 'passages', look: {}, scene: 'project',
    fig: "Hai văn xuôi, hai thơ",
  },
  {
    kicker: "Dự án", title: "Viết FRQ 4 và 5", sub: "bản tóm tắt và bài luận ngắn",
    body: `
      <p class="lede">Each project FRQ is worth ${M.FRQ_PTS} points, ${M.WEIGHT.frq4}% of the score, with about 30 minutes to write: Part A, a summary, ${P.partA} points; Part B, a short essay, ${P.partB} points.</p>
      <p><b>Part A</b> (blue): “In your own words, summarize the passage in 4 to 5 complete sentences.” The four points are the CED’s rows:</p>
      <ul>${M.PART_A.map(([t, n]) => `<li>${t}: ${n} điểm</li>`).join('')}</ul>
      <p>Start with one sentence that says what the whole passage is about; then cover the beginning, the middle and the end. A summary that skips the last third loses a point however good the rest is.</p>
      <p><b>Part B</b> (red): a short essay that makes a specific interpretation and supports it with Latin. The prompt is unique to the passage but always draws on one of three kinds of interpretation: a main idea or meaning; an intended effect or purpose; or the points of view in the text. The seven points:</p>
      <ul>${M.PART_B.map(([t, n]) => (n > 1 ? `<li>${t}: ${n} điểm</li>` : `<li>${t}: ${n} điểm</li>`)).join('')}</ul>
      <p>Each example needs both a Latin citation (quoted from the passage) and an explanation of how it supports your interpretation: a quotation with no explanation, or an explanation with no Latin, does not earn the full two points. The last two points ask for something about the text’s <b>context</b> (its author, period, genre) or its <b>style</b> (a device, word order, meter), explained in relation to your claim.</p>
      <p>A model of the shape, on Ovid: “Ovid presents Daedalus’s invention as both a triumph and a curse. ${la("naturamque novat")} (189) … ${la("devovitque suas artes")} (234) … The repetition of ${la("Icare")} (231–233) …” Claim, Latin, why it matters; then do it again.</p>`,
    cam: { target: [ST.essay - 1, 1.6, 0], az: 0, el: 22, dist: 30 }, lit: 'partB', look: {}, scene: 'essay',
    fig: "Mười một điểm",
  },
];

export const PLATES = {
  flight: { text: "Chuyến bay từ Crete, về phía bắc giữa các hòn đảo; Icarus rơi gần hòn đảo sau này được gọi là Icaria (8.220-235).", facts: () => [['from', "Crete"], ['falls', "biển Icarian"]] },
  isles: { text: "Các hòn đảo Ovid nêu tên: Delos và Paros bỏ lại phía sau, Samos bên trái, Lebinthos và Calymne bên phải.", facts: () => M.ISLES.filter(p => p.side).map(p => [p.name, p.side]) },
  line188: { text: "Metamorphoses 8.188 dưới dạng các thẻ từ: động từ màu đỏ, cặp hòa hợp màu xanh.", facts: () => [['translation', M.SIGHT_EN]] },
  pair188: { text: "ignotas … artes: đối cách số nhiều giống cái, tân ngữ của in.", facts: () => [] },
  feathers: { text: "Những chiếc lông, xếp theo thứ tự từ nhỏ nhất, chiếc sau dài hơn chiếc trước (8.189-190).", facts: () => [['shown', String(M.FEATHERS)]] },
  thread: { text: "Chỉ buộc các chiếc lông ở phần giữa (8.193).", facts: () => [] },
  wax: { text: "Sáp buộc chúng ở gốc (8.193); mặt trời sẽ làm nó tan (8.226-227).", facts: () => [] },
  panpipe: { text: "Phép so sánh: một ống sáo của người chăn cừu làm từ những cây sậy dài không đều (8.191-192).", facts: () => [] },
  ovidMeter: { text: "Các dòng 8.187-189 được scan: mỗi khối là một âm tiết, âm dài rộng gấp đôi âm ngắn.", facts: () => M.ROWS.map(k => [k, M.PATTERN[k] + ' + ¯ ×']) },
  beatOvid: { text: "Nhịp của người đọc, từng âm tiết một.", facts: () => [] },
  sea: { text: "Quá thấp, và bụi nước sẽ làm lông nặng xuống (8.205).", facts: () => [] },
  sun: { text: "Quá cao, và mặt trời sẽ thiêu chúng (8.205).", facts: () => [] },
  middle: { text: "Con đường ở giữa: “medio … limite curras … inter utrumque vola” (8.203-206).", facts: () => [] },
  daedalus: { text: "Daedalus bay trước, như một con chim dẫn đàn con ra khỏi tổ (8.213-215).", facts: () => [] },
  icarus: { text: "Icarus rời người dẫn đường, bay lên, và rơi khi sáp tan (8.223-230).", facts: () => [] },
  passages: { text: "Bốn đoạn văn của dự án: hai văn xuôi và hai thơ, mỗi đoạn 100-150 từ, công bố mỗi mùa hè.", facts: () => [['prose', String(P.prose)], ['poetry', String(P.poetry)]] },
  checkpoints: { text: "Hai điểm kiểm tra trên lớp, do giáo viên chấm.", facts: () => [["Điểm kiểm tra 1", `${P.cp1} points`], ["Điểm kiểm tra 2", `${P.cp2} points`], ['weight', `${M.WEIGHT.checkpoints}%`]] },
  partA: { text: "Phần A: bản tóm tắt, 4 điểm (các hàng của CED).", facts: () => M.PART_A.map(([t, n]) => [t, String(n)]) },
  partB: { text: "Phần B: bài luận ngắn, 7 điểm (các hàng của CED).", facts: () => M.PART_B.map(([t, n]) => [t, String(n)]) },
};
