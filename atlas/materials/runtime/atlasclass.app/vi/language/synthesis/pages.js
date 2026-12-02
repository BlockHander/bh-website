// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Exam facts are the CED's (Fall 2024) and the Question 1 rubric's (Fall 2019). The sample prompt, its
// six sources, every sample thesis, paragraph and the sample essay are written for Atlas and hypothetical; every number
// comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const E = M.EXAM, C = M.CHART, S = k => M.SOURCES.find(s => s.key === k);
// a quotation from the CED or the rubric, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
// an Atlas-written passage (a source, a sample paragraph), set off and labelled
const BQ = 'style="margin: 10px 0; border-left: 1px solid var(--mid); padding-left: 14px; font: 16px/1.45 var(--serif); color: var(--strong)"';
const ex = (t, label) => `<blockquote ${BQ}>${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${label}</span></blockquote>`;
const intro = s => `<i>Source ${s.key} (${s.short}). ${s.who[0].toUpperCase() + s.who.slice(1)}; ${s.where}.</i>`;
const chartTable = `<table class="data"><tr><th>lượng khách trung bình mỗi ngày</th>${C.cats.map(c => `<th>${c}</th>`).join('')}</tr><tr><td>trước khi đóng đường</td>${C.before.map(v => `<td>${M.n0(v)}</td>`).join('')}</tr><tr><td>trong thời gian đóng đường</td>${C.during.map(v => `<td>${M.n0(v)}</td>`).join('')}</tr><tr><td>chênh lệch</td>${M.CH_DIFF.map((d, i) => `<td>+${M.n0(d)} (${M.pct(M.CH_PCT[i])})</td>`).join('')}</tr></table>`;
const rowB = `<table class="data"><tr><th>điểm</th><th>dẫn chứng</th><th>bình luận</th></tr>${M.ROWB.map(b => `<tr><td>${b.pts}</td><td>${b.evid}</td><td>${b.comm}</td></tr>`).join('')}</table>`;
const timeTable = `<table class="data"><tr><th>khi nào</th><th>việc gì</th><th>phút</th></tr>${M.PLAN.map(p => `<tr><td>${p.when}</td><td>${p.name}</td><td>${p.min}</td></tr>`).join('')}</table>`;

// the six sources of Atlas's sample prompt (all hypothetical: invented people, a made-up town, invented numbers)
const TEXT = {
  A: "I have sold hardware on Main Street for twenty-two years. My customers do not carry forty-pound bags of mulch three blocks to a parking garage. During the pilot closure, my sales fell by a fifth. The people strolling past with ice cream are pleasant to see, but they are not buying lumber. If the town makes the closure permanent, my customers will drive to the store by the highway, and they will not come back.",
  C: "When a street closes to cars, restaurants and cafés gained the most in nearly every town I studied: their customers linger. Stores that sell bulky goods are another matter. Their customers need to load a car at the door, and in several towns those stores lost sales in the first year. The towns that kept them added short-term loading spaces on side streets and a carry-to-your-car service. A car-free street is not one decision but many.",
  D: "Our drivers can serve a car-free Main Street. What we cannot do is carry a refrigerator two blocks from a legal space. If the town allows deliveries on Main Street before 10 a.m. and keeps loading zones on the side streets, our members will adjust their routes. Without those two things, deliveries will be slower and more expensive, and the shops will pay for it.",
  E: "A photograph taken on a Saturday in July during the pilot: café tables in the roadway, people walking in the middle of the street, a bike rack, and a loading-zone sign at the corner of Elm Street.",
  F: "I use a wheelchair, and for thirty years I have parked in front of the pharmacy on Main Street. During the pilot, the nearest accessible space was three blocks away, up the Elm Street hill. I am glad the street was lively. I could not get to it. If the town closes Main Street for good, it must keep accessible drop-off at each end and run a shuttle on market days. Otherwise a street “for people” will be a street for some people.",
};
const PROMPT = `${M.TOPICS[2].intro.replace(' …', '')}, turning them into space for people on foot and on bicycles. Supporters point to busier, safer streets; critics worry about shops, deliveries and residents who depend on cars.`;

export const PAGES = [
  {
    kicker: "Chương 5", title: "Bài luận tổng hợp", sub: "Câu 1: sáu nguồn tư liệu, quan điểm của bạn",
    body: `
      <p class="lede">Câu 1 đưa bạn sáu nguồn về một cuộc tranh luận và yêu cầu quan điểm của bạn về nó. Các nguồn là dẫn chứng của bạn; lập luận phải là của bạn.</p>
      <p>Hình là bài luận thu nhỏ. Sáu nguồn nằm trên bàn như những thẻ giấy: bốn văn bản, một biểu đồ và một bức ảnh. <b>Quan điểm</b> của bạn là chiếc ghim đỏ. Mỗi lần bạn dùng một nguồn để ủng hộ nó, một sợi chỉ chạy từ thẻ đó tới ghim. Thang chấm cần ít nhất ${E.minSources} sợi chỉ, và cần mỗi sợi được buộc bằng lời giải thích của chính bạn.</p>
      <p>Mô tả của chính kì thi: sáu nguồn, ${E.visual} trong đó là hình ảnh, ít nhất một nguồn mang tính định lượng (biểu đồ, đồ thị, bảng), các nguồn văn bản dài khoảng ${E.words} từ mỗi nguồn. Bạn phải tổng hợp tư liệu từ ít nhất ${E.minSources} nguồn và phát triển quan điểm của riêng mình. <b>Tổng hợp (synthesize)</b>, theo lời của CED, là “combine different perspectives from sources to form a support of a coherent position.”</p>
      <p>Câu này được ${E.points} điểm, chấm theo ba hàng: Hàng A, luận đề (0–1); Hàng B, dẫn chứng và bình luận (0–4); Hàng C, sophistication (0–1). Ba bài luận cùng chiếm ${Math.round(100 * E.weight)}% điểm thi.</p>
      <p>Chương này đi qua một đề do Atlas viết, từ lần đọc đầu đến một bài luận hoàn chỉnh, chấm theo từng hàng: đề bài, đồng hồ, đọc và phân loại các nguồn, một luận đề, dẫn chứng với bình luận, cách trích dẫn, một mạch lập luận, một biểu đồ, các nguồn bất đồng, và ba hàng của thang chấm.</p>`,
    cam: { target: [ST.table + 0.6, 0.8, 0], az: -6, el: 36, dist: 56 }, lit: 'pin', look: {}, scene: 'table',
    fig: "Sáu nguồn, một quan điểm",
  },
  {
    kicker: "Q1 · đề bài", title: "Đề bài và cách diễn đạt cố định của nó", sub: "hai ô thay đổi; mọi thứ khác năm nào cũng giống nhau",
    body: `
      <p class="lede">Mọi đề tổng hợp đều được dựng từ cùng một khung. Chỉ hai phần thay đổi: phần giới thiệu chủ đề, và chủ đề cụ thể mà bạn đưa ra quan điểm.</p>
      ${q(`[Subject introduction].<br>${M.STABLE[0]}<br>${M.STABLE[1]} [specific subject from the introduction].`, "CED, nội dung cố định của đề Câu 1")}
      <p>Các mẫu của chính CED điền vào các ô bằng quyền trưng dụng đất (“develops your position on ${M.TOPICS[0].subject}”) và thư viện công cộng (“${M.TOPICS[1].subject}”). Dưới khung này, đề liệt kê cùng bốn nhiệm vụ mỗi năm: một luận đề với quan điểm có thể bảo vệ; dẫn chứng từ ít nhất ba nguồn, được trích dẫn là Source A, Source B và tiếp theo, hoặc bằng phần mô tả trong ngoặc đơn; phần bình luận giải thích dẫn chứng ủng hộ mạch lập luận của bạn ra sao; và ngữ pháp, dấu câu phù hợp.</p>
      <p>Vì khung không bao giờ đổi, hãy đọc nó một lần bây giờ rồi dành thời gian cho các ô. Ô thứ hai là việc của bạn: điều gì theo sau “develops your position on” là điều luận đề của bạn phải trả lời. Đây là đề mẫu của Atlas, được dùng cho phần còn lại của chương (đề và sáu nguồn của nó là giả định):</p>
      ${ex(`${PROMPT}<br>${M.STABLE[0]} ${M.STABLE[1]} ${M.TOPICS[2].subject}.`, "Đề mẫu của Atlas")}
      <p>Hãy để ý “develops your position on whether towns should close their main streets to cars” hỏi gì: một có, một không, hoặc một có hay không có điều kiện, được lập luận. Nó không yêu cầu bạn giải thích cuộc tranh luận.</p>`,
    cam: { target: [ST.prompt + 0.8, 5.6, 0], az: -8, el: 6, dist: 46 }, lit: 'slots', look: {}, scene: 'prompt',
    fig: "Cùng một khung, các ô mới",
  },
  {
    kicker: "Q1 · đồng hồ", title: "Mười lăm phút để đọc, bốn mươi để viết", sub: "thời gian đọc, và kế hoạch cho bài luận",
    body: `
      <p class="lede">Phần II kéo dài ${E.sectionMin / 60 | 0} giờ ${E.sectionMin % 60} phút cho ba bài luận, và gồm cả <b>thời gian đọc (reading period)</b> ${E.readingMin} phút. CED khuyến nghị khoảng ${E.perEssay} phút cho mỗi bài luận.</p>
      <p>${E.readingMin} + ${E.essays} × ${E.perEssay} = ${E.readingMin + E.essays * E.perEssay} phút: phần thi vừa đúng gồm thời gian đọc và ba bài luận. Tổng hợp là bài đọc dài nhất trong đề thi (bốn văn bản khoảng ${E.words} từ, một biểu đồ và một hình ảnh), nên thời gian đọc là lúc tự nhiên để đọc các nguồn của nó. Hình chạy phần thi như một dải với một chiếc đồng hồ, và kế hoạch cho Câu 1 bên dưới:</p>
      ${timeTable}
      <p>Đây là kế hoạch gợi ý của Atlas, không phải quy tắc; bạn tự quản lí thời gian giữa ba bài luận. Điều nó bảo vệ:</p>
      <ul>
        <li><b>Đọc với cây bút chì.</b> Với mỗi nguồn, ghi luận điểm của nó trong vài từ, lập trường của nó về đề bài, và một dòng hoặc một con số bạn có thể dùng.</li>
        <li><b>Quyết định trước khi viết.</b> Năm phút để chọn một quan điểm và ba lí do giúp tiết kiệm hai mươi phút của một bài luận đổi ý giữa chừng.</li>
        <li><b>Đọc lại theo thang chấm.</b> Mỗi đoạn thân bài đã trích một nguồn và giải thích nó chưa? Có ít nhất ba nguồn được trích bằng chữ cái hoặc mô tả không?</li>
      </ul>
      <p>Nếu thiếu thời gian, một đoạn hoàn chỉnh có bình luận đáng giá hơn hai bản tóm tắt nữa.</p>`,
    cam: { target: [ST.timing, 1.2, 0.4], az: -4, el: 32, dist: 50 }, lit: 'plan', look: {}, scene: 'timing',
    fig: "Phần thi trên một chiếc đồng hồ",
  },
  {
    kicker: "Q1 · đọc các nguồn", title: "Sáu nguồn, đọc từ dòng đầu", sub: "dòng giới thiệu: ai, ở đâu, và vì sao",
    body: `
      <p class="lede">Đề bảo bạn đọc “the introductory information for each source.” Đó là thứ đầu tiên cần đọc ở mọi nguồn, và là thứ bị bỏ quên nhiều nhất.</p>
      <p>Mỗi nguồn mở đầu bằng một dòng cho bạn biết ai viết hoặc làm ra nó, nó xuất hiện ở đâu và khi nào. Dòng đó là dẫn chứng của bạn về chính dẫn chứng. Trong hình, mỗi thẻ lần lượt nhấc lên và dòng giới thiệu của nó được đọc trước. Sáu nguồn của Atlas (giả định):</p>
      <ul>${M.SOURCES.map(s => `<li>Source ${s.key} (${s.kind === 'text' ? 'text' : s.kind === 'chart' ? 'chart' : 'image'}): ${s.who}; ${s.where}.</li>`).join('')}</ul>
      <p>Hãy đọc từng nguồn theo kiểu tu từ: ai đang nói, nói với ai, và có lợi ích gì với kết quả? CED nói thẳng về điều này.</p>
      <ul>
        <li>Một số nguồn đáng tin cậy hơn các nguồn khác. Một nhà quy hoạch đã nghiên cứu nhiều thị trấn (Source C) biết nhiều hơn mùa kinh doanh của một chủ cửa hàng (Source A); một chủ cửa hàng biết cửa hàng của mình hơn bất kì ai.</li>
        <li>Những lập luận mạnh nhất nhận ra và thừa nhận <b>thiên kiến và hạn chế (biases and limitations)</b> của các nguồn và tính đến chúng. Văn phòng du lịch (Source E) muốn thị trấn trông đẹp, và đã chọn một ngày thứ Bảy mùa hè; Văn phòng Quy hoạch (Source B) đã chạy đợt thử nghiệm mà nó đang báo cáo.</li>
        <li>Mức độ một nguồn cân nhắc các quan điểm khác phản ánh <b>thiên kiến (bias)</b> của nó. Okafor (Source A) không bao giờ nhắc đến khoản khách tiêu dùng; Lin (Source C) cân nhắc người được và người mất.</li>
      </ul>
      <p>Thiên kiến không phải lí do để vứt một nguồn đi. Nó là lí do để nói nguồn đó có thể và không thể cho thấy điều gì, một loại bình luận mà thang chấm khen thưởng.</p>
      ${ex(TEXT.A, intro(S('A')))}
      ${ex(TEXT.C, intro(S('C')))}
      ${ex(TEXT.D, intro(S('D')))}
      ${ex(TEXT.E, intro(S('E')))}
      ${ex(TEXT.F, intro(S('F')))}
      <p>Source B là một biểu đồ; các con số của nó nằm ở trang về cách đọc một nguồn định lượng.</p>`,
    cam: { target: [ST.sources, 2.6, 0], az: -4, el: 8, dist: 60 }, lit: 'reading', look: {}, scene: 'sources',
    fig: "Đọc dòng trên cùng trước",
  },
  {
    kicker: "Q1 · phân loại các nguồn", title: "Ủng hộ, làm phức tạp, thách thức", sub: "mỗi nguồn đứng ở đâu, và từ đâu",
    body: `
      <p class="lede">Trước khi chọn quan điểm, hãy phân loại các nguồn theo một quan điểm dự kiến. Dẫn chứng và nguồn sẽ ủng hộ, bổ sung hoặc mâu thuẫn với một luận đề.</p>
      <p>Thử quan điểm “close Main Street.” Trong hình, sáu thẻ trượt vào ba chồng:</p>
      <table class="data"><tr><th>chồng</th><th>các nguồn</th></tr>${['for', 'complicates', 'against'].map(st => `<tr><td>${M.STANCE[st]}</td><td>${M.SOURCES.filter(s => s.stance === st).map(s => `${s.key} (${s.short})`).join(', ')}</td></tr>`).join('')}</table>
      <p>Chồng giữa là phong phú nhất. Lin (Source C) và Hale (Source D) không nói có hay không; họ nói <i>có, nếu</i>. Những điều kiện đó là nơi bài luận tìm được điều để nói ngoài “nó tốt” hay “nó xấu”.</p>
      <p><b>Quan điểm (position)</b> và <b>góc nhìn (perspective)</b> là khác nhau. Okafor (Source A) và Abernathy (Source F) đều thách thức việc đóng đường, nhưng từ những góc nhìn khác nhau: một chủ cửa hàng lo về doanh số, và một cư dân không thể đến được con đường. Các nguồn cùng quan điểm có thể cho bạn hai lí do khác nhau, và hai câu trả lời khác nhau.</p>
      <p>Việc phân loại cũng kiểm tra quan điểm dự kiến của bạn. Nếu chồng chống lại bạn nặng hơn bạn nghĩ, hãy đổi nó: CED lưu ý dẫn chứng mới có thể đòi hỏi sửa luận đề hoặc mạch lập luận. Một bài luận bước vào cuộc trò chuyện sẽ tiếp cận các quan điểm đã được lập luận, thay vì lờ đi chồng mà nó không đồng ý.</p>
      <p>Không có chồng đúng nào để lập luận từ đó. Một bài luận có thể bảo vệ có thể lập luận cho việc đóng đường, chống lại nó, hoặc cho việc đóng có điều kiện, miễn là các nguồn cho nó dẫn chứng.</p>`,
    cam: { target: [ST.sort, 0.4, 0.2], az: -4, el: 42, dist: 60 }, lit: 'sorted', look: {}, scene: 'sort',
    fig: "Ba chồng",
  },
  {
    kicker: "Q1 · hàng A của thang chấm", title: "Chọn một quan điểm", sub: "Hàng A, luận đề: một điểm",
    body: `
      <p class="lede">Hàng A cho một điểm với luận đề “responds to the prompt with a thesis that presents a defensible position.” Hầu hết điểm mất ở đây đều mất theo cùng ba cách.</p>
      <p>Hình thử ba luận đề dự kiến cho cùng một câu hỏi. Chỉ một luận đề làm chiếc ghim đứng vững.</p>
      <ul>${M.THESES.map(t => `<li><i>${t.name}</i> (${t.pts} ${t.pts === 1 ? 'point' : 'points'}): “${t.text}”</li>`).join('')}</ul>
      <p>Các quy tắc quyết định của thang chấm nói rằng bài làm không được điểm nếu nó:</p>
      <ul>
        <li>chỉ nhắc lại đề bài;</li>
        <li>không đưa ra quan điểm, hoặc quan điểm mơ hồ hay phải suy ra;</li>
        <li>nước đôi hoặc tóm tắt lập luận của người khác mà không phải của học sinh (“some people say it’s good, some people say it’s bad”);</li>
        <li>nêu một sự thật hiển nhiên thay vì đưa ra một luận điểm cần được bảo vệ (“Millbrook closed Main Street for one summer.”).</li>
      </ul>
      <p>Một luận đề <b>có thể bảo vệ (defensible)</b> là luận đề mà một người đọc hợp lí có thể không đồng ý, và là luận đề mà các nguồn cho ít nhất một chút dẫn chứng. Bạn không cần trích dẫn dẫn chứng đó ngay trong luận đề.</p>
      <p>Những lưu ý khác của thang chấm, đáng biết chính xác:</p>
      <ul>
        <li>Luận đề có thể dài hơn một câu, nếu các câu nằm gần nhau, và có thể ở bất kì đâu trong bài làm. Dù vậy, hãy đặt nó ở cuối đoạn đầu, nơi người đọc tìm.</li>
        <li>Nó có thể báo trước mạch lập luận, nhưng không bắt buộc; một luận đề không cần liệt kê các ý sắp tới.</li>
        <li>Điểm được trao cho luận đề, dù phần còn lại của bài luận có ủng hộ nó hay không.</li>
      </ul>
      <p>Một quan điểm đã được giới hạn (“close it, but only once …”) vẫn là một quan điểm, và thường mạnh hơn. Một quan điểm không đứng về phía nào thì không.</p>`,
    cam: { target: [ST.pin, 1.6, 0], az: -10, el: 24, dist: 30 }, lit: 'thesis', look: {}, scene: 'pin',
    fig: "Một chiếc ghim đứng vững",
  },
  {
    kicker: "Q1 · dẫn chứng và bình luận", title: "Dẫn chứng, không phải tóm tắt", sub: "một nguồn chỉ giữ được khi bạn buộc nó vào luận điểm của mình",
    body: `
      <p class="lede">Một nguồn không phải một lập luận. Nó trở thành dẫn chứng khi bạn giải thích nó cho thấy điều gì và vì sao điều đó ủng hộ luận điểm của bạn. Lời giải thích đó là <b>phần bình luận (commentary)</b>.</p>
      <p>Trong hình, sợi chỉ từ Source B treo lỏng dưới luận điểm đã đổ: đó là một bản tóm tắt. Rồi phần bình luận (nút thắt đỏ) buộc nó vào, và luận điểm đứng vững. CED: việc dùng dẫn chứng hiệu quả dùng bình luận để thiết lập mối quan hệ logic giữa dẫn chứng và luận điểm nó ủng hộ. Người viết giới thiệu tư liệu nguồn bằng cách dùng bình luận để đưa nó vào mạch lập luận của mình.</p>
      ${ex("Source B is a chart from the Planning Office. It shows visitors on Main Street before and during the closure. On weekends, there were more visitors during the closure.", "một bản nháp của học sinh, tóm tắt (Atlas viết)")}
      ${ex(`The closure brought people downtown even on ordinary days: average weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} (Source B), a ${M.pct(M.CH_PCT[0])} increase that festival weekends cannot explain. A street that draws more people on a Tuesday is a street more shops can live on.`, "cùng dẫn chứng, có bình luận (Atlas viết)")}
      <p>Phiên bản thứ hai làm ba điều mà phiên bản đầu không làm:</p>
      <ul>
        <li>Nó mở đầu bằng <b>luận điểm của chính nó</b>, không phải nguồn: người đọc biết vì sao con số có mặt ở đó.</li>
        <li>Nó chọn <b>chi tiết cụ thể</b> quan trọng (ngày thường, phần trăm), thay vì miêu tả biểu đồ.</li>
        <li>Nó kết thúc bằng việc nói <b>dẫn chứng có ý nghĩa gì</b> với lập luận.</li>
      </ul>
      <p>Một phép thử hữu ích: che câu về nguồn đi. Nếu phần còn lại không nói gì, đoạn văn chỉ toàn là tóm tắt. Tổng hợp, theo lời của CED, đòi hỏi sự cân nhắc, giải thích và đưa lập luận của người khác vào lập luận của chính mình.</p>`,
    cam: { target: [ST.threads, 2.4, 0], az: -6, el: 12, dist: 34 }, lit: 'commentary', look: {}, scene: 'threads',
    fig: "Bình luận buộc sợi chỉ lại",
  },
  {
    kicker: "Q1 · trích dẫn", title: "Trích dẫn các nguồn", sub: "Source C, hoặc phần mô tả trong ngoặc đơn",
    body: `
      <p class="lede">Mỗi lần dùng một nguồn đều cần một trích dẫn, dù bạn trích nguyên văn, diễn giải lại hay tóm tắt. Người viết phải ghi nhận lời lẽ, ý tưởng, hình ảnh và công trình khác của người khác.</p>
      <p>Đề cho phép hai dạng: “Sources may be cited as Source A, Source B, etc., or by using the description in parentheses.” Phần mô tả là nhãn trong ngoặc đơn trên danh sách nguồn, chẳng hạn (Lin article). Dạng nào cũng được; hãy chọn một và giữ nhất quán.</p>
      <p>Ba cách đưa một nguồn vào, mỗi cách vẫn được trích dẫn (hình lần lượt chạy qua chúng):</p>
      <ul>${M.CITE.map(c => `<li><b>${c.name[0].toUpperCase() + c.name.slice(1)}</b>: ${c.ex}</li>`).join('')}</ul>
      <ul>
        <li><b>Trích nguyên văn (quote)</b> khi chính lời lẽ quan trọng: một cụm từ nổi bật, hoặc một luận điểm bạn muốn cho thấy nguồn thực sự đã nêu. Giữ các trích dẫn ngắn và lồng chúng vào câu của chính bạn.</li>
        <li><b>Diễn giải lại (paraphrase)</b> khi ý quan trọng hơn câu chữ. Đó vẫn là ý của nguồn: hãy trích dẫn nó.</li>
        <li><b>Tóm tắt (summarize)</b> để giới thiệu một nguồn trong một mệnh đề, rồi dành câu của bạn cho ý nghĩa của nó.</li>
      </ul>
      <p>Hãy nêu tên người nói khi điều đó giúp lập luận: “Okafor, who has sold hardware on Main Street for twenty-two years, …” biến dòng giới thiệu thành dẫn chứng về độ tin cậy. Trích dẫn một bức ảnh cũng vậy: “the tourism office’s photograph (Source E) shows …”.</p>
      <p>Thang chấm đếm các nguồn cho Hàng B, nên hãy làm cho mọi nguồn bạn dùng đều hiện rõ. Một lời diễn giải không có trích dẫn là một nguồn mà người đọc không thể đếm.</p>`,
    cam: { target: [ST.cite + 0.6, 1.0, 0], az: -6, el: 22, dist: 38 }, lit: 'tag', look: {}, scene: 'cite',
    fig: "Trích nguyên văn, diễn giải, tóm tắt: hãy trích dẫn",
  },
  {
    kicker: "Q1 · mạch lập luận", title: "Ít nhất ba nguồn, một mạch lập luận", sub: "các luận điểm dẫn từng bước tới luận đề",
    body: `
      <p class="lede">Hàng B thưởng cho một <b>mạch lập luận (line of reasoning)</b>: một chuỗi các luận điểm, mỗi luận điểm được dẫn chứng ủng hộ, cùng dẫn tới luận đề. Ba nguồn là mức tối thiểu; mạch lập luận mới là mục tiêu.</p>
      <p>Trong hình, mỗi luận điểm là một phiến đá bước tới luận đề, và mỗi phiến được giữ bằng các sợi chỉ từ hai nguồn. Số nguồn đạt ${E.minSources} giữa chừng; mạch chưa xong cho đến khi mọi luận điểm đều được giữ. Kế hoạch của bài luận mẫu:</p>
      <ol>${M.CLAIMS.map(c => `<li>${c.name[0].toUpperCase() + c.name.slice(1)}: các nguồn ${c.src.join(' and ')}.</li>`).join('')}</ol>
      <p>Khi tổng hợp, người viết lấy lập luận từ nhiều nguồn, chọn có chiến lược thông tin liên quan nhất, và kết hợp tư liệu nguồn thích hợp, cụ thể như một phần của lập luận của chính mình. Điều đó nghĩa là:</p>
      <ul>
        <li><b>Tổ chức theo luận điểm, không theo nguồn.</b> Mỗi nguồn một đoạn (“Source A says … Source B says …”) chỉ là một chuyến tham quan các nguồn. Mỗi luận điểm một đoạn, với hai nguồn đối thoại, mới là tổng hợp.</li>
        <li><b>Dùng các nguồn cùng nhau.</b> Phiến đá thứ hai trong hình ghép một nguồn thách thức quan điểm (A) với một nguồn trả lời nó (C). Các nguồn đồng ý, bất đồng hay giới hạn lẫn nhau trong cùng một đoạn là cách tổng hợp rõ nhất.</li>
        <li><b>Sắp xếp các luận điểm.</b> Kế hoạch đi từ lí lẽ cho việc đóng đường, đến cái giá của nó, đến những điều kiện giải quyết cái giá. Mỗi luận điểm cần luận điểm trước nó.</li>
        <li><b>Dùng điều bạn cần.</b> Không cần dùng cả sáu nguồn. Ba nguồn dùng tốt hơn sáu nguồn chỉ được nhắc tới.</li>
      </ul>
      <p>Các từ nối mang mạch đi: “More visitors do not mean every shop gains.” “The same is true of access.” Mỗi câu cho biết luận điểm tiếp theo liên hệ với luận điểm trước ra sao.</p>`,
    cam: { target: [ST.line, 1.4, -0.8], az: -8, el: 32, dist: 60 }, lit: 'linereason', look: {}, scene: 'line',
    fig: "Mỗi phiến đá đều được giữ",
  },
  {
    kicker: "Q1 · một nguồn định lượng", title: "Đọc một biểu đồ", sub: "nó đo gì, nó cho thấy gì, và nó không cho thấy gì",
    body: `
      <p class="lede">Ít nhất một nguồn mang tính định lượng: một biểu đồ, một đồ thị hoặc một bảng. Hãy đọc nó như đọc một văn bản: ai làm ra nó, nó khẳng định gì, và các con số của nó có thể và không thể ủng hộ điều gì.</p>
      ${ex(chartTable, `<i>Source B (${S('B').short}). Adapted from a report by the Millbrook Office of Planning, which ran the summer pilot. Visitors were counted by sensors at both ends of Main Street.</i> (hypothetical)`)}
      <p>Đọc theo thứ tự:</p>
      <ul>
        <li><b>Tiêu đề và trục.</b> Nó đếm <i>visitors</i>, những người trên đường. Nó không đo doanh số, hay ai đang chi tiêu.</li>
        <li><b>Sự so sánh.</b> Trước và trong, cho ngày thường và cuối tuần riêng biệt.</li>
        <li><b>Hãy tính.</b> Ngày thường: ${M.n0(C.during[0])} − ${M.n0(C.before[0])} = ${M.n0(M.CH_DIFF[0])}, tức là ${M.n0(M.CH_DIFF[0])} ÷ ${M.n0(C.before[0])} = ${M.pct(M.CH_PCT[0])}. Cuối tuần: ${M.n0(C.during[1])} − ${M.n0(C.before[1])} = ${M.n0(M.CH_DIFF[1])}, hay ${M.pct(M.CH_PCT[1])}. Mức tăng cuối tuần lớn hơn cả về số người lẫn phần trăm, nhưng không phải là “double.”</li>
        <li><b>Các giới hạn.</b> Một mùa hè, từ văn phòng chạy đợt thử nghiệm. Mùa hè vốn có thể đông; biểu đồ không có con đường đối chứng.</li>
      </ul>
      <p>Rồi dùng nó làm dẫn chứng, với bình luận, và giữ luận điểm trong phạm vi nó cho thấy:</p>
      ${ex(`Weekday visitors rose ${M.pct(M.CH_PCT[0])} during the closure (Source B), so the street drew people on ordinary days, not just weekends; whether those people spent money in every shop is a question the chart cannot answer, and Okafor’s falling sales suggest they did not.`, 'Atlas-written')}
      <p>Khẳng định quá mức về một biểu đồ (“the closure doubled business”) là cách dùng sai phổ biến nhất. Một luận điểm nhỏ mà đúng là dẫn chứng tốt hơn một luận điểm lớn mà sai.</p>`,
    cam: { target: [ST.chart + 0.6, 3.4, 0], az: -4, el: 6, dist: 36 }, lit: 'diff', look: {}, scene: 'chart',
    fig: "Trước và trong",
  },
  {
    kicker: "Q1 · các nguồn bất đồng", title: "Nhượng bộ và bác lại", sub: "thừa nhận điều đúng, rồi trả lời phần còn lại bằng một nguồn",
    body: `
      <p class="lede">Các nguồn sẽ bất đồng, và những bài luận mạnh nhất tận dụng điều đó. Người viết nâng cao uy tín khi họ bác bỏ, bác lại hoặc nhượng bộ các lập luận đối lập và dẫn chứng mâu thuẫn.</p>
      <p>CED định nghĩa cả hai bước:</p>
      <ul>
        <li><b>Nhượng bộ (concede)</b> là chấp nhận toàn bộ hay một phần của một luận điểm cạnh tranh là đúng, đồng ý rằng nó đúng trong hoàn cảnh khác, hoặc thừa nhận giới hạn của lập luận của chính mình.</li>
        <li><b>Bác lại (rebut)</b> là đưa ra một góc nhìn tương phản về một lập luận và dẫn chứng của nó, hoặc đưa ra dẫn chứng thay thế cho thấy toàn bộ hay một phần của luận điểm cạnh tranh là không hợp lệ.</li>
      </ul>
      <p>Trong hình, Source A đẩy vào luận điểm của bạn và nó nghiêng. Bạn nhượng bộ một phần (cái nêm: <i>với phần lớn cửa hàng</i>), và Source C đẩy lại. Luận điểm đứng vững trở lại, hẹp hơn và vững hơn.</p>
      ${ex(`Okafor’s loss is real: her sales “fell by a fifth” during the pilot (Source A). But Lin found the same pattern elsewhere and the fix for it: towns that kept their bulky-goods stores “added short-term loading spaces on side streets” (Source C). The problem is not the closure but a closure without loading.`, "Atlas viết: nhượng bộ, rồi bác lại bằng một nguồn")}
      <p>Ba điều cần để ý:</p>
      <ul>
        <li>Sự nhượng bộ <b>cụ thể</b> và có trích dẫn, không phải một câu mơ hồ như “some may disagree.”</li>
        <li>Lời bác lại dùng <b>một nguồn khác</b>, nên hai nguồn đối thoại với nhau: đó là tổng hợp.</li>
        <li>Luận điểm đi ra <b>đã được giới hạn</b>. Lập luận là một phần của cuộc đối thoại đang diễn ra, nên những lập luận hiệu quả thường tránh từ tuyệt đối; các từ bổ nghĩa như <i>most</i>, <i>often</i>, <i>only if</i> giới hạn một luận điểm trong phạm vi dẫn chứng ủng hộ.</li>
      </ul>`,
    cam: { target: [ST.counter, 2.6, 0], az: -6, el: 10, dist: 40 }, lit: 'concede', look: {}, scene: 'counter',
    fig: "Nhượng bộ, rồi bác lại",
  },
  {
    kicker: "Q1 · hàng B của thang chấm", title: "Hàng B, từng bước", sub: "dẫn chứng và bình luận: 0 đến 4 điểm",
    body: `
      <p class="lede">Hàng B chiếm bốn trong sáu điểm. Mỗi bậc lên cần thêm nguồn và, trên hết, bình luận tốt hơn.</p>
      ${rowB}
      <p>Hàng B chấm toàn bộ bài luận; ở đây một đoạn do Atlas viết leo cầu thang để bạn thấy từng bậc. (Bài viết có lỗi cản trở việc truyền đạt không thể đạt điểm thứ tư.)</p>
      ${ex("Closing Main Street is a good idea because it makes the town better. A better town is good for everyone, so Millbrook should do it.", "0: nhắc lại luận đề; không có nguồn")}
      ${ex("Source B is a chart about how many people visited Main Street before and during the closure. Source E is a photograph of the street with people and tables. These sources are about the closure.", "1: hai nguồn, được tóm tắt")}
      ${ex("Source B shows that more people visited during the closure. Source C says restaurants did well. Source E shows people at tables. This proves that closing the street is good, because people like it.", "2: ba nguồn; lời giải thích đơn giản, không có mạch lập luận")}
      ${ex(`Closing Main Street brings people downtown. Weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} during the pilot (Source B), and the tourism photo shows tables and crowds in the roadway (Source E). Lin found that restaurants and cafés “gained the most” (Source C). More people on the street means more customers for the town’s businesses.`, "3: dẫn chứng cụ thể từ ba nguồn cho luận điểm; giải thích một phần")}
      ${ex(`Closing Main Street brings people downtown, and the kind of visit it brings matters. Weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} during the pilot (Source B), a ${M.pct(M.CH_PCT[0])} rise on ordinary days, not only on busy weekends. The tourism photo shows why: with the cars gone, the roadway becomes space to sit, and café tables fill it (Source E). That is where Lin found the gains, since restaurants and cafés “gained the most” (Source C) because their customers linger. The closure rewards the businesses people stay in, which is the case for closing the street, and also the first sign of who it may leave behind.`, "4: mọi dẫn chứng đều được giải thích, và đoạn văn dẫn tới luận điểm tiếp theo")}
      <p>Từ 3 lên 4, dẫn chứng gần như không đổi; bình luận thì có. Bậc 3 kết bằng một khái quát (“more customers for the town’s businesses”) mà chính Source C của nó mâu thuẫn. Bậc 4 giải thích từng chi tiết và xoay đoạn văn về phía luận điểm tiếp theo.</p>`,
    cam: { target: [ST.stair, 2.6, 0], az: -18, el: 14, dist: 36 }, lit: 'climber', look: {}, scene: 'stair',
    fig: "Hàng B, từ 0 đến 4",
  },
  {
    kicker: "Q1 · hàng C của thang chấm", title: "Sophistication", sub: "Hàng C: một điểm cho sự phức tạp là một phần của lập luận",
    body: `
      <p class="lede">Hàng C cho một điểm với “sophistication of thought and/or a complex understanding of the rhetorical situation.” Điểm này đạt được nhờ toàn bộ lập luận, không nhờ một cụm từ.</p>
      <p>Các quy tắc quyết định của thang chấm cho bài luận tổng hợp liệt kê bốn cách để đạt điểm này:</p>
      <ol>${M.ROWC.map(r => `<li>${r[0].toUpperCase() + r.slice(1)}.</li>`).join('')}</ol>
      <p>Hai cách đầu đáng tin cậy nhất trong một bài luận tổng hợp. Trong hình, quan điểm nằm giữa hai nguồn kéo ngược nhau (nhiều khách hơn, Source B; không có lối vào, Source F), và vòng của một bối cảnh rộng hơn mở rộng quanh chúng: câu hỏi con đường công cộng dành cho ai.</p>
      <p>Một bài làm <i>không</i> đạt điểm khi nó:</p>
      <ul>
        <li>cố đặt vào bối cảnh, nhưng chủ yếu bằng những khái quát rộng (“Throughout history, people have always loved walking”);</li>
        <li>chỉ gợi ý hay ám chỉ các lập luận khác;</li>
        <li>dùng câu hoặc từ vựng phức tạp mà không làm lập luận tốt hơn.</li>
      </ul>
      <p>Và lưu ý của thang chấm: điểm chỉ được trao khi sophistication là một phần của lập luận của học sinh, không chỉ là một cụm từ hay một lời nhắc. Một chữ “however” ở kết bài không phải một lập luận tinh tế; một quan điểm được xây từ sự căng thẳng đó, và được nó giới hạn ở mỗi đoạn, thì là.</p>
      <p>Thiếu hiểu biết về những phức tạp của một vấn đề dẫn đến đơn giản hóa quá mức. Sophistication là điều ngược lại: thấy rằng những người khách trong Source B và cư dân trong Source F đều có thật, và lập luận cho một con đường trả lời cả hai. Nó cũng là <b>sự giới hạn</b>: nói điều mà nguồn tốt nhất của bạn không thể chứng minh.</p>`,
    cam: { target: [ST.context, 1.4, 0.6], az: -6, el: 34, dist: 56 }, lit: 'tension', look: {}, scene: 'context',
    fig: "Sự căng thẳng, trong bối cảnh",
  },
  {
    kicker: "Q1 · một bài luận hoàn chỉnh", title: "Một bài luận mẫu, có chấm điểm", sub: "Đề của Atlas, một bài luận, từng hàng",
    body: `
      <p class="lede">Một bài luận do Atlas viết cho đề Main Street, khoảng 450 từ, độ dài mà một bài làm xuất sắc trong 40 phút có thể đạt. Sau đó là điểm số, từng hàng.</p>
      ${ex("Every town’s main street was built for a purpose, and for most of the last century that purpose was the car. Millbrook’s summer pilot suggests the street can serve more people with the cars gone. <u>The town should close Main Street to cars for good, but only if it builds in the access that deliveries and residents with disabilities need; without that, the closure trades one group of users for another.</u>", "đoạn 1")}
      ${ex(`The strongest case for closing the street is that people come. During the pilot, average weekday visitors rose from ${M.n0(C.before[0])} to ${M.n0(C.during[0])} and weekend visitors from ${M.n0(C.before[1])} to ${M.n0(C.during[1])} (Source B), an increase of more than a third on weekends. The tourism office’s photograph shows what those numbers looked like: café tables in the roadway and a crowd on foot (Source E). Both sources come from offices that want the pilot to look good, and the photo was taken on a summer Saturday, the busiest day there is. But a count is still a count, and a ${M.pct(M.CH_PCT[0])} rise on ordinary weekdays means the street drew people who were not there before. A main street that more people visit is doing its job better.`, "đoạn 2")}
      ${ex("More visitors do not mean every shop gains. Dana Okafor, who has sold hardware on Main Street for twenty-two years, writes that her sales “fell by a fifth” because her customers “do not carry forty-pound bags of mulch three blocks” (Source A). Her loss is real, and Priya Lin’s research confirms the pattern: restaurants and cafés “gained the most,” while stores selling bulky goods “lost sales in the first year” (Source C). Yet Lin also reports what fixed it: towns that kept such stores “added short-term loading spaces on side streets.” Okafor’s problem is not the closure itself but a closure without loading, and that is a problem the town can solve.", "đoạn 3")}
      ${ex("The same is true of access. The delivery drivers’ association says its members “can serve a car-free Main Street” if deliveries are allowed “before 10 a.m.” and side-street loading zones stay (Source D). Ruth Abernathy, who uses a wheelchair, found the nearest accessible space “three blocks away, up the Elm Street hill”; she was glad the street was lively but “could not get to it” (Source F). Her warning, that a street “for people” can become “a street for some people,” names the real risk. Drop-off points at each end and a market-day shuttle are small costs next to the business a busy street brings.", "đoạn 4")}
      ${ex("The question, then, is not whether cars or people own Main Street, but whether everyone can still reach it. Millbrook should close it, and should judge the closure by the people who could not come before: the shopper with a bag of mulch, the driver with a refrigerator, the woman in the wheelchair.", "đoạn 5")}
      <table class="data"><tr><th>hàng</th><th>điểm</th><th>vì sao</th></tr>
        <tr><td>A luận đề</td><td>1 trên 1</td><td>Câu được gạch chân đưa ra một quan điểm có thể bảo vệ và đã được giới hạn (đóng đường, chỉ khi có lối vào) mà các nguồn ủng hộ và một người đọc có thể phản đối. Nó không phải nhắc lại đề và không phải “some say.”</td></tr>
        <tr><td>B dẫn chứng và bình luận</td><td>4 trên 4</td><td>Cả sáu nguồn đều được trích dẫn; yêu cầu tối thiểu là ba. Mỗi đoạn thân bài nêu một luận điểm, đưa dẫn chứng cụ thể (con số, cụm từ được trích) và giải thích nó. Các luận điểm tạo thành một mạch: người ta đến; mức tăng không đều, nhưng sửa được; lối vào phải được xây sẵn.</td></tr>
        <tr><td>C sophistication</td><td>1 trên 1</td><td>Bài khám phá sự căng thẳng giữa các nguồn xuyên suốt (khách so với lối vào, Okafor so với Lin), nêu ra giới hạn của dẫn chứng tốt nhất của chính nó (ai làm ra Source B và E, và khi nào), và đặt cuộc tranh luận vào một câu hỏi rộng hơn: con đường công cộng dành cho ai.</td></tr></table>
      <p>${M.EXAM.points} trên ${M.EXAM.points}. Hãy để ý những gì bài không làm: nó không tóm tắt các nguồn theo thứ tự, không khẳng định nhiều hơn biểu đồ cho thấy, và không bao giờ để một trích dẫn mà thiếu một câu nói nó có nghĩa gì.</p>`,
    cam: { target: [ST.table + 2.4, 1.4, 0], az: -8, el: 32, dist: 62 }, lit: 'score', look: { score: 1 }, scene: 'table',
    fig: "Sáu trên sáu",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const srcFacts = s => [['who', s.who], ['where', s.where], ['kind', s.kind], ['stance', M.STANCE[s.stance]], ['says', s.gist]];
export const PLATES = {
  tablesrc: { text: "Sáu nguồn của đề mẫu Atlas, tất cả đều là giả định: bốn văn bản, một biểu đồ (Source B) và một bức ảnh (Source E).", facts: () => [['texts', "A, C, D, F"], ['visual', "B (định lượng), E"], ["trích dẫn ít nhất", `${E.minSources}`]] },
  pin: { text: "Quan điểm của bạn: luận điểm mà bài luận bảo vệ. Mọi dẫn chứng đều gắn với nó.", facts: () => [["Hàng A", "một quan điểm có thể bảo vệ, 1 điểm"]] },
  threads6: { text: "Một sợi chỉ cho mỗi nguồn dùng làm dẫn chứng. Các mức cao hơn của thang chấm cần dẫn chứng cụ thể từ ít nhất ba nguồn.", facts: s => [['threads', `${M.tableN(M.U(s, 'table'))} of ${M.SOURCES.length}`], ['needed', `${E.minSources}`]] },
  score: { text: "Điểm của bài luận mẫu, mỗi khối lập phương là một điểm.", facts: () => [["Hàng A", "1 trên 1"], ["Hàng B", "4 trên 4"], ["Hàng C", "1 trên 1"], ['total', `${E.points} of ${E.points}`]] },
  sheet: { text: "Phần chữ cố định: khung của mọi đề tổng hợp, năm nào cũng giống nhau.", facts: () => [['always', M.STABLE[0]], ['then', `${M.STABLE[1]} …`]] },
  slots: { text: "Hai ô thay đổi: phần giới thiệu chủ đề (xanh), và chủ đề cụ thể mà quan điểm của bạn phải trả lời (đỏ).", facts: s => { const t = M.TOPICS[M.promptAt(s).k]; return [['now', t.from], ["position on", t.subject]]; } },
  section: { text: `Phần II: ${E.sectionMin} phút cho ba bài luận, gồm thời gian đọc ${E.readingMin} phút.`, facts: () => [["mỗi bài luận", `khoảng ${E.perEssay} phút (CED)`], ['weight', `${Math.round(100 * E.weight)}% điểm thi`]] },
  plan: { text: "Kế hoạch gợi ý của Atlas cho Câu 1: đọc trong thời gian đọc, rồi một kế hoạch ngắn, thân bài, và đọc lại.", facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "Chiếc đồng hồ, quét qua phần thi.", facts: s => { const m = M.timeMin(M.U(s, 'timing')); return [['minute', `${Math.floor(m)} of ${E.sectionMin}`], ['doing', M.planAt(m)]]; } },
  ...Object.fromEntries(M.SOURCES.map(s => [`src${s.key}`, { text: `Source ${s.key}, đọc từ dòng giới thiệu của nó (giả định).`, facts: () => srcFacts(s) }])),
  reading: { text: "Dòng giới thiệu: ai làm ra nguồn, nó xuất hiện ở đâu, và vì thế nó có thể có lợi ích gì.", facts: s => { const t = M.SOURCES[M.srcAt(s).k]; return [['source', t.key], ['who', t.who], ['where', t.where]]; } },
  trays: { text: "Ba chồng so với một quan điểm dự kiến: ủng hộ, làm phức tạp, thách thức.", facts: () => ['for', 'complicates', 'against'].map(st => [M.STANCE[st], M.SOURCES.filter(s => s.stance === st).map(s => s.key).join(', ')]) },
  position2: { text: "Một quan điểm dự kiến để phân loại các nguồn. Nó có thể đổi sau khi đã phân loại.", facts: () => [['position', "đóng Main Street cho xe cộ"]] },
  sorted: { text: "Sáu nguồn, mỗi nguồn được đặt theo lập trường của nó. Source A và F có chung một quan điểm từ những góc nhìn khác nhau.", facts: () => M.SOURCES.map(s => [`Source ${s.key}`, M.STANCE[s.stance]]) },
  board: { text: "Câu hỏi mà đề bài đặt ra: các thị trấn có nên đóng đường chính của mình cho xe cộ hay không.", facts: () => [["trả lời nó", "có, không, hoặc có/không kèm điều kiện"]] },
  thesis: { text: "Luận đề dự kiến. Một lời nhắc lại nằm bẹp; “some say, others say” lắc lư giữa hai chỗ; một quan điểm có thể bảo vệ thì đứng vững.", facts: s => { const t = M.THESES[M.pinAt(s).k]; return [['now', t.name], ['thesis', t.text], ["Hàng A", `${t.pts}`]]; } },
  srcB2: { text: "Source B, biểu đồ của Văn phòng Quy hoạch, sắp được dùng làm dẫn chứng.", facts: () => srcFacts(S('B')) },
  claim: { text: "Luận điểm của bạn: một lí do cho quan điểm. Nó chỉ đứng được khi dẫn chứng gắn vào nó.", facts: () => [['claim', "the closure brings people downtown"]] },
  evthread: { text: "Dẫn chứng. Chỉ tóm tắt mà không bình luận thì nó treo lỏng: ở gần luận điểm nhưng không nâng nó lên.", facts: s => [['now', M.threadsU(M.U(s, 'threads')).tie < 0.5 ? 'summary' : "được buộc bằng bình luận"]] },
  commentary: { text: "Bình luận: lời giải thích của bạn về điều dẫn chứng cho thấy và vì sao nó ủng hộ luận điểm.", facts: () => [['CED', "thiết lập mối quan hệ logic giữa dẫn chứng và luận điểm"]] },
  sentence: { text: "Câu của bạn: lời của chính bạn mang lời của nguồn.", facts: () => [['rule', "mọi lần dùng một nguồn đều được trích dẫn"]] },
  borrowed: { text: "Phần lấy từ nguồn: một câu trích (nguyên văn), một lời diễn giải lại (ý của nó bằng lời của bạn), hoặc một bản tóm tắt (ý chính của nó, được nén lại).", facts: s => { const c = M.CITE[M.citeAt(s).k]; return [['now', c.name], ['example', c.ex]]; } },
  tag: { text: "Trích dẫn: Source C, hoặc phần mô tả trong ngoặc đơn, (Lin article).", facts: s => [['now', M.CITE[M.citeAt(s).k].tag]] },
  cards6: { text: "Sáu nguồn. Một mạch lập luận dùng những nguồn nó cần: ít nhất ba.", facts: s => [["đã trích dẫn cho đến nay", `${M.lineSources(M.U(s, 'line'))}`]] },
  linereason: { text: "Mạch lập luận: ba luận điểm, mỗi luận điểm dẫn tới luận điểm tiếp theo, mỗi luận điểm được hai nguồn giữ.", facts: () => M.CLAIMS.map((c, i) => [`claim ${i + 1}`, `${c.name} (${c.src.join(', ')})`]) },
  thesis2: { text: "Luận đề mà các luận điểm dẫn tới.", facts: () => [['thesis', M.THESES[2].text]] },
  lineev: { text: "Các sợi chỉ dẫn chứng, từng nguồn một.", facts: s => [['threads', `${M.lineShown(M.U(s, 'line'))} of ${M.LINE_N}`], ['sources', `${M.lineSources(M.U(s, 'line'))}`]] },
  chartbars: { text: `Source B (giả định): ${C.title.toLowerCase()}, trước (xanh) và trong (đỏ) thời gian đóng đường.`, facts: () => C.cats.map((c, i) => [c, `${M.n0(C.before[i])} → ${M.n0(C.during[i])}`]) },
  diff: { text: "Chênh lệch, trong trừ trước, và theo phần trăm của trước. Nó đo lượng khách, không đo doanh số.", facts: () => C.cats.map((c, i) => [c, `+${M.n0(M.CH_DIFF[i])} (${M.pct(M.CH_PCT[i])})`]) },
  claim2: { text: "Luận điểm của bạn, được kiểm tra bởi một nguồn bất đồng.", facts: s => [['now', M.counterStep(M.U(s, 'counter'))]] },
  opposing: { text: "Source A đẩy lại: một chủ cửa hàng đồ sắt có doanh số giảm trong đợt thử nghiệm.", facts: () => srcFacts(S('A')) },
  concede: { text: "Sự nhượng bộ: thừa nhận phần đúng. Luận điểm được thu hẹp thành phần lớn cửa hàng, không phải mọi cửa hàng.", facts: () => [['CED', "chấp nhận toàn bộ hay một phần của một luận điểm cạnh tranh"]] },
  rebut: { text: "Lời bác lại: một nguồn khác (Lin, Source C) trả lời phần còn lại của sự phản đối.", facts: () => [['CED', "dẫn chứng thay thế cho thấy một phần của luận điểm là không hợp lệ"]] },
  stair: { text: "Hàng B như một cầu thang: mỗi bậc là một mức của thang chấm.", facts: () => M.ROWB.map(b => [`${b.pts}`, b.comm]) },
  climber: { text: "Một bài làm, leo lên khi dẫn chứng và bình luận của nó tốt hơn.", facts: s => { const b = M.ROWB[M.stairAt(s).k]; return [['points', `${b.pts}`], ['evidence', b.evid], ['commentary', b.comm]]; } },
  tension: { text: "Một sự căng thẳng giữa các nguồn: nhiều khách hơn (Source B) so với những cư dân không thể đến được con đường (Source F).", facts: () => [["Lộ trình hàng C", M.ROWC[0]]] },
  pin3: { text: "Quan điểm của bạn, được giữ giữa hai nguồn và được cả hai giới hạn.", facts: () => [['position', "đóng đường, với lối vào được xây sẵn"]] },
  ctx: { text: "Bối cảnh rộng hơn: cuộc tranh luận như một phần của một câu hỏi lớn hơn.", facts: () => [["Lộ trình hàng C", M.ROWC[1]]] },
};
