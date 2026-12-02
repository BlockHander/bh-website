// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const mv = v => `${v < 0 ? '−' : '+'}${Math.abs(v)} mV`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const K = k => M.KIN.find(x => x.key === k);
const SEL_LAST = M.SEL.gens - 1;
const remMin = M.REM_MIN;
const tone = f => pc(M.placeOf(f));

export const PAGES = [
  {
    kicker: "Chương 1", title: "Cơ sở sinh học của hành vi", sub: "gene, nơ-ron, não bộ, giấc ngủ và các giác quan",
    body: `
      <p class="lede">Mọi suy nghĩ, cảm xúc và hành động đều là điều một cơ thể làm: các tế bào truyền tín hiệu cho tế bào, các chất hóa học được máu mang đi, một bộ não được xây từ những bộ phận do tiến hóa định hình.</p>
      <p>Hình cho thấy sự kiện cơ bản. Một nơ-ron nhận thông điệp ở các sợi nhánh (xanh lam). Khi đủ nhiều thông điệp đến, nó phát xung: một <b>điện thế hoạt động</b> (đỏ) lao xuống sợi trục đến các đầu tận, nơi nó chuyển thông điệp đi tiếp. Một điện cực trên sợi trục ghi lại xung: điện áp nhảy từ ${mv(M.AP.rest)} lên khoảng ${mv(M.AP.peak)} rồi trở lại trong vài mili giây.</p>
      <p>Chương này lần lượt bàn về: di truyền và môi trường cùng định hình hành vi như thế nào; hệ thần kinh được tổ chức ra sao; các nơ-ron phát xung và nói chuyện với nhau thế nào, và hormone cùng thuốc thay đổi cuộc trò chuyện ấy ra sao; các phần của não làm gì và ta biết điều đó bằng cách nào; giấc ngủ và nhịp sinh học hằng ngày; và cảm giác, bước đầu tiên từ thế giới vào tâm trí.</p>
      <p>Kỳ thi AP dành cho đơn vị này 15–25% phần trắc nghiệm. Các câu hỏi mô tả một người, một bệnh nhân hoặc một nghiên cứu và yêu cầu bạn gọi tên cấu trúc, quá trình hoặc chất hóa học liên quan, giải thích một kết quả, hoặc đọc một đồ thị hay bảng.</p>`,
    cam: { target: [ST.neuron - 0.8, 2.2, 0], az: -8, el: 10, dist: 62 }, lit: 'spike', look: {}, scene: 'neuron',
    fig: "Một nơ-ron phát xung",
  },
  {
    kicker: '1.1', title: "Bẩm sinh và nuôi dưỡng", sub: "nghiên cứu gia đình, song sinh và con nuôi; hệ số di truyền",
    body: `
      <p class="lede">Một đặc điểm nằm ở gene hay ở cách nuôi dạy? Hầu như luôn là cả hai, cùng tác động: gene đặt ra một khoảng, còn môi trường quyết định một người rơi vào chỗ nào trong khoảng đó.</p>
      <p><b>Di truyền học hành vi</b> tách hai yếu tố này bằng những người chia sẻ với nhau lượng mỗi yếu tố khác nhau:</p>
      <ul>
        <li><b>Nghiên cứu gia đình</b>: một đặc điểm có xuất hiện theo dòng họ không? Có thể có, qua gene hoặc qua một mái nhà chung, nên chỉ riêng gia đình thì không thể phân biệt hai điều đó.</li>
        <li><b>Nghiên cứu song sinh</b>: cặp song sinh <b>cùng trứng (đơn hợp tử)</b> xuất phát từ một trứng được thụ tinh và có chung toàn bộ gene; cặp song sinh <b>khác trứng (lưỡng hợp tử)</b> xuất phát từ hai trứng và có chung khoảng một nửa, như anh chị em thông thường. Nếu cặp song sinh cùng trứng giống nhau hơn cặp song sinh khác trứng được nuôi trong cùng một nhà, thì gene có vai trò. Cặp song sinh cùng trứng <b>nuôi riêng</b> có chung gene nhưng không chung một mái nhà.</li>
        <li><b>Nghiên cứu con nuôi</b>: trẻ được nhận nuôi sống chung nhà với gia đình nuôi và chung gene với gia đình ruột thịt. Giống cha mẹ ruột cho thấy vai trò của gene; giống gia đình nuôi cho thấy vai trò của môi trường.</li>
      </ul>
      <p>Hình cho các hệ số tương quan giả định theo mô hình mà những nghiên cứu này tìm thấy: cặp song sinh cùng trứng nuôi chung ${K('mzT').r.toFixed(2)}, nuôi riêng ${K('mzA').r.toFixed(2)}, cặp song sinh khác trứng ${K('dzT').r.toFixed(2)}, anh chị em nuôi ${K('adopt').r.toFixed(2)}. Gene thể hiện ở mức giảm từ cùng trứng sang khác trứng; mái nhà thể hiện ở chỗ anh chị em nuôi vẫn giống nhau chút ít.</p>
      <p><b>Hệ số di truyền</b> là phần <i>biến thiên</i> của một đặc điểm <i>trong một nhóm</i> do gene gây ra. Nó không nói gì về một cá nhân, và không nói gì về sự khác biệt <i>giữa</i> các nhóm. Nó cũng phụ thuộc vào môi trường: môi trường sống của mọi người càng giống nhau thì phần khác biệt còn lại càng thuộc về gene. <b>Di truyền biểu sinh</b> nghiên cứu cách trải nghiệm bật và tắt gene mà không làm thay đổi chúng.</p>`,
    cam: { target: [ST.twins - 0.4, 1.0, 0], az: -6, el: 10, dist: 44 }, lit: 'kin', look: {}, scene: 'twins',
    fig: "Gene chung, mái nhà chung",
  },
  {
    kicker: '1.1', title: "Tiến hóa và sự lạm dụng nó", sub: "chọn lọc tự nhiên, tâm lý học tiến hóa, thuyết ưu sinh",
    body: `
      <p class="lede">Vì sao con người có chung nhiều khuynh hướng đến vậy: thích đồ ngọt và béo, e dè rắn và độ cao, gắn bó mạnh với con cái? Tâm lý học tiến hóa trả lời bằng chọn lọc tự nhiên.</p>
      <p><b>Chọn lọc tự nhiên</b> (Charles Darwin, <i>Nguồn gốc các loài</i>, 1859): các cá thể khác nhau; một số biến dị được di truyền; những biến dị giúp sinh vật sống sót và sinh sản trong môi trường của nó được truyền lại thường xuyên hơn, và lan ra qua các thế hệ.</p>
      <p>Hình chạy một trường hợp giả định. Một đặc điểm (màu đỏ) khiến những cá thể mang nó có khả năng để lại con cháu gấp đôi. Ban đầu nó có ở ${pc(M.SELP[0])} quần thể, tức ${M.SELN[0]} trên mỗi ${M.SEL.row}; sau ${SEL_LAST} thế hệ nó có ở ${pc(M.SELP[SEL_LAST])}, tức ${M.SELN[SEL_LAST]} trên ${M.SEL.row}. Không ai chọn nó: những cá thể mang nó chỉ đơn giản là để lại nhiều con hơn.</p>
      <p><b>Tâm lý học tiến hóa</b> hỏi những hành vi và quá trình tâm lý nào đã được chọn lọc vì chúng giúp tổ tiên chúng ta. Cách giải thích của nó đúng nhất với những đặc điểm mà gần như ai cũng có, và phải được kiểm chứng chứ không chỉ kể thành câu chuyện sau khi sự việc đã xảy ra.</p>
      <p><b>Thuyết ưu sinh</b> là ví dụ về việc lạm dụng di truyền. Francis Galton đặt ra từ này năm 1883 để chỉ việc cải thiện một quần thể bằng cách kiểm soát ai được sinh sản. Đầu những năm 1900, nhiều bang của Mỹ thông qua luật triệt sản cưỡng bức, được Tòa án Tối cao xác nhận trong vụ <i>Buck v. Bell</i> (1927), và Đức Quốc xã dùng thuyết ưu sinh để biện minh cho việc triệt sản và giết người. Nó dựa trên khoa học sai: bỏ qua môi trường, coi các đặc điểm là cố định, và nhầm lẫn sự khác biệt trong một nhóm với sự khác biệt giữa các nhóm.</p>`,
    cam: { target: [ST.select, 2.4, 0], az: -4, el: 22, dist: 54 }, lit: 'trait', look: {}, scene: 'select',
    fig: "Một đặc điểm lan rộng nhờ chọn lọc",
  },
  {
    kicker: '1.2', title: "Hệ thần kinh", sub: "trung ương và ngoại biên; thân thể và tự chủ",
    body: `
      <p class="lede">Hệ thần kinh là mạng truyền thông nhanh của cơ thể, và nó chia thành các phần theo vị trí và theo thứ chúng điều khiển.</p>
      <ul>
        <li><b>Hệ thần kinh trung ương (CNS)</b>: não và tủy sống. Tủy sống truyền thông điệp giữa cơ thể và não, và tự điều khiển các phản xạ đơn giản.</li>
        <li><b>Hệ thần kinh ngoại biên (PNS)</b>: mọi dây thần kinh nằm ngoài não và tủy sống, nối chúng với phần còn lại của cơ thể. Một dây thần kinh là một bó các sợi trục.</li>
      </ul>
      <p>Hệ ngoại biên có hai phần:</p>
      <ul>
        <li><b>Hệ thần kinh thân thể</b>: điều khiển có ý thức các cơ vân, và đầu vào cảm giác từ da, cơ và các giác quan. Giơ tay phát biểu là hoạt động thân thể.</li>
        <li><b>Hệ thần kinh tự chủ</b>: điều khiển tự động các tuyến và cơ quan nội tạng (nhịp tim, tiêu hóa, nhịp thở). Nó có hai bộ phận, <b>giao cảm</b> và <b>đối giao cảm</b>, ở trang sau.</li>
      </ul>
      <p>Hình lần theo từng đường một, từ toàn bộ hệ thống xuống một bộ phận. Trong kỳ thi, hãy phân loại ví dụ: phản xạ ở đầu gối (tủy sống, CNS); gõ một tin nhắn (thân thể); tim đập nhanh trước buổi thuyết trình (tự chủ, giao cảm).</p>`,
    cam: { target: [ST.tree, 4.4, 0], az: -4, el: 8, dist: 74 }, lit: 'path', look: {}, scene: 'tree',
    fig: "Các bộ phận của hệ thần kinh",
  },
  {
    kicker: '1.2', title: "Chiến hay chạy, nghỉ ngơi và tiêu hóa", sub: "các bộ phận giao cảm và đối giao cảm",
    body: `
      <p class="lede">Hệ thần kinh tự chủ có hai bộ phận kéo về hai hướng ngược nhau, giữ cho trạng thái bên trong cơ thể cân bằng (cân bằng nội môi).</p>
      ${tbl(['', "giao cảm: kích thích", "đối giao cảm: làm dịu"], [["nhịp tim", 'faster', 'slower'], ['breathing', 'faster', 'slower'], ['pupils', 'dilate', 'contract'], ['digestion', 'slows', 'resumes'], ["tuyến thượng thận", "tiết adrenaline", '—']])}
      <p>Bộ phận <b>giao cảm</b> chuẩn bị cơ thể hành động khi khẩn cấp: chiến hay chạy. Bộ phận <b>đối giao cảm</b> làm cơ thể dịu lại sau đó và tiết kiệm năng lượng: nghỉ ngơi và tiêu hóa.</p>
      <p>Hình theo dõi một nhịp tim giả định trong ${M.HR.min} phút. Khi nghỉ nó là ${M.HR.rest} nhịp mỗi phút; một báo động đột ngột (suýt gặp tai nạn giao thông) và bộ phận giao cảm đưa nó lên ${M.HR.alarm} trong chốc lát; rồi bộ phận đối giao cảm đưa nó xuống lại ${M.HR.rest} chậm hơn.</p>
      <p>Cả hai bộ phận hoạt động suốt, trong thế cân bằng. Căng thẳng khiến bộ phận giao cảm hoạt động liên tục nhiều tuần sẽ bào mòn cơ thể; phần về căng thẳng sẽ quay lại điều này.</p>`,
    cam: { target: [ST.heart - 0.4, 2.2, 0], az: -6, el: 8, dist: 56 }, lit: 'sympH', look: {}, scene: 'heart',
    fig: "Nhịp tim qua một báo động",
  },
  {
    kicker: '1.3', title: "Nơ-ron", sub: "các bộ phận, tế bào thần kinh đệm và cung phản xạ",
    body: `
      <p class="lede">Nơron là loại tế bào chuyên truyền thông điệp. Mỗi bộ phận của nó đảm nhiệm một việc, và thông điệp luôn đi theo một chiều: sợi nhánh, thân tế bào, sợi trục, các đầu tận cùng.</p>
      <ul>
        <li><b>Sợi nhánh</b> nhận thông điệp từ các nơron khác.</li>
        <li><b>Thân tế bào (soma)</b> chứa nhân, giữ cho tế bào sống và tổng hợp các thông điệp đến.</li>
        <li><b>Sợi trục</b> dẫn điện thế hoạt động ra xa thân tế bào, đôi khi dài hơn một mét.</li>
        <li><b>Bao myelin</b> là lớp cách điện béo bao quanh nhiều sợi trục. Giữa các đoạn của nó có những khoảng hở (eo Ranvier), và tín hiệu nhảy từ eo này sang eo khác, nên các sợi trục có myelin dẫn truyền nhanh hơn nhiều. Trong bệnh <b>xơ cứng rải rác</b>, hệ miễn dịch phá hủy myelin, làm chậm các thông điệp tới cơ: yếu cơ, tê bì và mất khả năng kiểm soát.</li>
        <li><b>Các đầu tận cùng của sợi trục</b> (nút tận cùng) giải phóng thông điệp sang tế bào kế tiếp qua <b>khe synapse</b>.</li>
      </ul>
      <p><b>Tế bào thần kinh đệm</b> (glia) là các tế bào hỗ trợ của hệ thần kinh: chúng tạo cấu trúc, cách điện (chúng tạo ra myelin), giao tiếp và vận chuyển chất thải.</p>
      <p>Nơron có ba loại theo chức năng. <b>Nơron cảm giác</b> (hướng tâm) mang thông tin từ cơ thể về hệ thần kinh trung ương (CNS); <b>nơron vận động</b> (ly tâm) mang mệnh lệnh từ CNS đến cơ và tuyến; <b>nơron trung gian</b>, nằm trong não và tủy sống, nối hai loại kia. Chạm tay vào bếp nóng, một <b>cung phản xạ</b> hoạt động: nơron cảm giác → nơron trung gian trong tủy sống → nơron vận động. Tay bạn rụt lại trước khi thông điệp đau tới não.</p>`,
    cam: { target: [ST.neuron - 1.2, 4.8, 0], az: -10, el: 14, dist: 52 }, lit: 'myelin', look: {}, scene: 'neuron',
    fig: "Các bộ phận của nơ-ron",
  },
  {
    kicker: '1.3', title: "Điện thế hoạt động", sub: "điện thế nghỉ, ngưỡng, tất cả hoặc không có gì, thời kỳ trơ",
    body: `
      <p class="lede">Một nơ-ron phát xung bằng cách cho các nguyên tử mang điện (ion) chảy qua màng của nó. Điện thế hoạt động là một sự đảo cực điện ngắn ngủi truyền suốt chiều dài sợi trục.</p>
      <ul>
        <li><b>Điện thế nghỉ</b>: khi nghỉ, bên trong sợi trục mang điện âm, khoảng ${mv(M.AP.rest)}, vì màng giữ các ion natri dương (Na⁺) phần lớn ở bên ngoài. Nó đang phân cực, sẵn sàng phát xung.</li>
        <li><b>Ngưỡng</b>: các thông điệp đến đẩy điện thế lên hoặc xuống. Nếu các thông điệp kích thích lấn át các thông điệp ức chế đủ để đạt khoảng ${mv(M.AP.thresh)} (màu xanh), nơ-ron phát xung.</li>
        <li><b>Khử cực</b>: các kênh natri mở, Na⁺ ùa vào, và bên trong đổi cực lên khoảng ${mv(M.AP.peak)}. Ngay bên cạnh, điều tương tự xảy ra, rồi chỗ kế tiếp nữa: xung di chuyển xuống sợi trục.</li>
        <li><b>Tái phân cực</b>: các ion kali (K⁺) chảy ra và điện thế rơi trở lại, thoáng xuống dưới mức nghỉ. Trong <b>thời kỳ trơ</b>, nơ-ron không thể phát xung lần nữa; nó phải đặt lại.</li>
      </ul>
      <p>Trong hình, xung đi qua điện cực lúc ${M.T.peak} ms, tăng trong ${M.T.peak - M.T.cross} ms và giảm trong ${M.T.low - M.T.peak}; đến ${M.T.rest} ms màng đã trở lại trạng thái nghỉ.</p>
      <p>Sự phát xung theo quy luật <b>tất cả hoặc không có gì</b>: một nơ-ron phát xung hoàn toàn hoặc không phát gì cả, và mọi điện thế hoạt động đều có cùng kích thước. Một kích thích mạnh hơn không làm xung lớn hơn. Nó làm nơ-ron phát xung thường xuyên hơn, và làm nhiều nơ-ron hơn phát xung.</p>`,
    cam: { target: [ST.neuron, 0.8, 0], az: -4, el: 6, dist: 46 }, lit: 'trace', look: {}, scene: 'neuron',
    fig: "Điện thế tại điện cực",
  },
  {
    kicker: '1.3', title: "Synapse và chất dẫn truyền thần kinh", sub: "giải phóng, gắn kết, tái hấp thu; kích thích và ức chế",
    body: `
      <p class="lede">Các nơ-ron không chạm vào nhau. Điện thế hoạt động dừng lại ở đầu tận cùng, và một chất hóa học mang thông điệp qua khe.</p>
      <p>Hình chạy theo thứ tự. Điện thế hoạt động đến đầu tận cùng sợi trục; các túi gọi là <b>túi synapse</b> giải phóng các phân tử <b>chất dẫn truyền thần kinh</b> (màu đỏ) vào <b>khe synapse</b>; chúng gắn vào các <b>vị trí thụ thể</b> (màu xanh) trên nơ-ron nhận, mỗi vị trí có hình dạng dành cho một chất dẫn truyền, như ổ khóa dành cho chìa. Sự gắn kết có tính <b>kích thích</b> (làm nơ-ron kế tiếp dễ phát xung hơn) hoặc <b>ức chế</b> (khó hơn). Sau đó nơ-ron gửi thu hồi phần còn lại: <b>tái hấp thu</b>.</p>
      ${tbl(['neurotransmitter', 'does', "khi có trục trặc"], M.NT.map(n => [n.name, n.does, n.note]))}
      <p>Trong bệnh <b>nhược cơ</b>, hệ miễn dịch tấn công các thụ thể acetylcholine ở chỗ dây thần kinh gặp cơ, nên cơ yếu đi. Các câu hỏi thi mô tả triệu chứng rồi hỏi chất dẫn truyền thần kinh nào liên quan: run và khó bắt đầu vận động, dopamine; “cảm giác sảng khoái của người chạy bộ” giảm đau, endorphin.</p>`,
    cam: { target: [ST.synapse - 0.3, 4.6, 0], az: -6, el: 8, dist: 44 }, lit: 'nt', look: {}, scene: 'synapse',
    fig: "Qua khe synapse",
  },
  {
    kicker: '1.3', title: "Chất tác động tâm thần", sub: "chất chủ vận, chất đối kháng, chất ức chế tái hấp thu; sự dung nạp và hội chứng cai",
    body: `
      <p class="lede">Các chất tác động tâm thần làm thay đổi tri giác, tâm trạng hay hành vi bằng cách thay đổi những gì xảy ra ở synapse.</p>
      <ul>
        <li>Một <b>chất chủ vận</b> bắt chước một chất dẫn truyền thần kinh: nó gắn vào và thụ thể phát tín hiệu (hoặc nó làm tăng sự giải phóng chất dẫn truyền). Morphine và các opioid khác là chất chủ vận tại các thụ thể của endorphin.</li>
        <li>Một <b>chất đối kháng</b> gắn vào mà không làm thụ thể phát tín hiệu và chặn thụ thể. Curare, một chất độc, chặn các thụ thể acetylcholine và gây liệt; naloxone chặn các thụ thể opioid và đảo ngược tình trạng quá liều.</li>
        <li>Một <b>chất ức chế tái hấp thu</b> chặn sự tái hấp thu, nên chất dẫn truyền ở lại trong khe và tiếp tục tác động. Các thuốc chống trầm cảm SSRI như fluoxetine (Prozac) chặn sự tái hấp thu serotonin; cocaine chặn sự tái hấp thu dopamine.</li>
      </ul>
      ${tbl(['class', 'examples', 'effect'], M.CLASSES.map(c => [c.name, c.ex, c.does]))}
      <p>Khi dùng lặp lại, não thích nghi. <b>Sự dung nạp</b>: cùng một liều có tác dụng yếu hơn, nên người dùng cần nhiều hơn. <b>Hội chứng cai</b>: khó chịu và đau khổ khi ngừng dùng. <b>Nghiện</b> (rối loạn sử dụng chất): thèm muốn và sử dụng cưỡng bức bất chấp tác hại. Rượu, một chất ức chế thần kinh, làm giảm sự kiềm chế và làm chậm phản ứng cũng như phán đoán.</p>`,
    cam: { target: [ST.drugs, 2.8, 0], az: -4, el: 10, dist: 72 }, lit: 'danta', look: {}, scene: 'drugs',
    fig: "Bắt chước, chặn, giữ lại",
  },
  {
    kicker: '1.3', title: "Hệ nội tiết", sub: "tuyến và hormone",
    body: `
      <p class="lede">Một hệ truyền thông thứ hai, chậm hơn: các tuyến giải phóng <b>hormone</b>, những chất truyền tin hóa học đi theo dòng máu đến mọi phần của cơ thể.</p>
      <p>Hình so sánh hai hệ. Một tín hiệu thần kinh (màu xanh) băng qua trong vài mili giây đến một đích; một hormone (màu đỏ) len lỏi theo máu trong vài giây đến vài phút và đến được mọi nơi, nhưng tác dụng của nó kéo dài hơn. Một số chất hóa học là cả hai: norepinephrine là chất dẫn truyền thần kinh và, từ tuyến thượng thận, là một hormone.</p>
      ${tbl(['gland', 'hormone', 'effect'], M.GLANDS.map(g => [g.name, g.hormone, g.does]))}
      <p><b>Vùng dưới đồi</b>, trong não, điều khiển <b>tuyến yên</b>, và tuyến yên lại chỉ đạo các tuyến khác: mối liên kết giữa não và hệ nội tiết. Khi khẩn cấp, hệ thần kinh giao cảm ra lệnh cho tuyến thượng thận tiết adrenaline, giữ cho cơ thể hưng phấn sau khi nguy hiểm đã qua.</p>
      <p>Cơn đói là sự cân bằng của hai hormone: <b>ghrelin</b>, từ dạ dày trống, báo hãy ăn; <b>leptin</b>, từ tế bào mỡ, báo cơ thể đã đủ. Melatonin và nhịp sinh học hằng ngày sẽ trở lại ở mục 1.5.</p>`,
    cam: { target: [ST.hormones, 3.8, 0], az: -4, el: 8, dist: 54 }, lit: 'hormone', look: {}, scene: 'hormones',
    fig: "Máu thì chậm; dây thần kinh thì nhanh",
  },
  {
    kicker: '1.4', title: "Bên trong não", sub: "thân não, tiểu não và hệ viền",
    body: `
      <p class="lede">Não được xây theo từng lớp. Những phần cổ xưa nhất, nằm sâu bên trong, giữ cho bạn sống; phần mới nhất, vỏ não, bao quanh chúng. Hình nhấc vỏ não ra.</p>
      <ul>
        <li><b>Thân não</b>, nơi tủy sống đi vào hộp sọ. <b>Hành não</b> của nó điều khiển nhịp tim và hô hấp; <b>cầu não</b> giúp phối hợp vận động và giấc ngủ. <b>Hệ lưới hoạt hóa</b>, một mạng lưới chạy qua nó, điều khiển sự hưng phấn: tổn thương nó có thể gây hôn mê.</li>
        <li><b>Tiểu não</b> (“bộ não nhỏ”) ở phía sau: thăng bằng, phối hợp và canh thời gian, cùng ký ức về các kỹ năng. Rượu làm suy giảm nó, vì thế bài kiểm tra nồng độ cồn yêu cầu đi thẳng một đường.</li>
        <li><b>Đồi thị</b>, tổng đài giác quan: nó chuyển tiếp mọi giác quan trừ khứu giác lên vỏ não.</li>
        <li><b>Hệ viền</b>: <b>vùng dưới đồi</b> (cơn đói, cơn khát, thân nhiệt, hành vi tình dục; nó điều khiển tuyến yên); <b>hạch hạnh nhân</b> (cảm xúc, đặc biệt là sợ hãi và hung hăng); <b>hồi hải mã</b> (tạo các ký ức tường minh mới: sau ca phẫu thuật năm 1953 cắt bỏ phần lớn cả hai hồi hải mã, bệnh nhân H.M. không còn tạo được chúng nữa).</li>
        <li><b>Trung tâm thưởng</b>: các đường dẫn dopamine, gồm cả nhân accumbens, khiến việc ăn uống, tình dục và phần thưởng xã hội trở nên dễ chịu. Các chất gây nghiện chiếm lấy chúng.</li>
      </ul>`,
    cam: { target: [ST.brain + 0.3, 2.4, 0], az: -6, el: 6, dist: 46 }, lit: 'limbic', look: { cut: 1 }, scene: 'brain',
    fig: "Dưới vỏ não",
  },
  {
    kicker: '1.4', title: "Vỏ não", sub: "bốn thùy, và cách chúng ta nghiên cứu não",
    body: `
      <p class="lede">Vỏ não là lớp ngoài mỏng, nhiều nếp nhăn của hai bán cầu: nơi diễn ra tư duy, lập kế hoạch, ngôn ngữ và tri giác. Mỗi bán cầu có bốn thùy.</p>
      <ul>
        <li><b>Thùy trán</b>, ngay sau trán: tư duy bậc cao và <b>chức năng điều hành</b>, đặc biệt ở <b>vỏ não trước trán</b>, nơi lập kế hoạch, phán đoán, kiềm chế xung động và giữ nét tính cách. Ở phần sau của thùy trán, <b>vỏ não vận động</b> điều khiển các cử động có chủ ý.</li>
        <li><b>Thùy đỉnh</b>: ở phần trước, <b>vỏ não cảm giác thân thể</b> ghi nhận xúc giác và vị trí cơ thể; phía sau nó là không gian và con số.</li>
        <li><b>Thùy chẩm</b>, ở phía sau: thị giác.</li>
        <li><b>Thùy thái dương</b>, phía trên tai: thính giác và hiểu ngôn ngữ.</li>
      </ul>
      <p>Trên các dải vận động và cảm giác thân thể, những bộ phận nhạy cảm nhất hoặc được điều khiển chính xác nhất (môi, lưỡi, ngón tay) chiếm nhiều vỏ não nhất. Phần lớn vỏ não là <b>vùng liên hợp</b>, nối các giác quan, trí nhớ và kế hoạch. Ở đa số người, hai vùng ngôn ngữ nằm ở bán cầu trái: <b>vùng Broca</b> (thùy trán) tạo ra lời nói, và tổn thương ở đây khiến lời nói ngắt quãng, nặng nhọc; <b>vùng Wernicke</b> (thùy thái dương) hiểu lời nói, và tổn thương ở đây khiến lời nói trôi chảy nhưng ít ý nghĩa. Rối loạn ngôn ngữ do tổn thương não như vậy gọi là <b>chứng mất ngôn ngữ</b> (aphasia).</p>
      <p><b>Ta biết bằng cách nào.</b> <b>Nghiên cứu trường hợp</b>: Phineas Gage sống sót sau khi một thanh sắt xuyên qua thùy trán vào năm ${M.CASES.gage}, và bạn bè nói tính cách của ông đã thay đổi; Paul Broca (${M.CASES.broca}) và Carl Wernicke (${M.CASES.wernicke}) nghiên cứu những bệnh nhân mất khả năng nói. <b>Phá hủy có chủ đích</b> (lesioning): loại bỏ hoặc hủy một vùng mô, thực hiện trên động vật. <b>EEG</b> ghi hoạt động điện từ da đầu: thời gian rất chính xác, vị trí kém. <b>fMRI</b> theo dõi lưu lượng máu tới các vùng đang hoạt động: vị trí tốt, nhưng chậm hơn. PET và chụp MRI hoặc CT thông thường bổ sung thông tin về chức năng và cấu trúc.</p>`,
    cam: { target: [ST.brain, 3, 0], az: -8, el: 8, dist: 46 }, lit: 'cortex', look: { cut: 0 }, scene: 'brain',
    fig: "Các thùy của vỏ não",
  },
  {
    kicker: '1.4', title: "Hai bán cầu, một bộ não", sub: "nghiên cứu não bị tách đôi, sự chuyên hóa bán cầu và tính dẻo",
    body: `
      <p class="lede">Hai bán cầu trông giống nhau, và mỗi bán cầu điều khiển và cảm nhận bên đối diện của cơ thể: bán cầu phải làm tay trái cử động. Chúng chia sẻ công việc qua <b>thể chai</b>, một dải sợi trục dày giữa hai bán cầu.</p>
      <p>Để ngăn chứng động kinh nặng lan rộng, các bác sĩ phẫu thuật đã cắt thể chai. Roger Sperry và Michael Gazzaniga kiểm tra những bệnh nhân <b>não bị tách đôi</b> này (Sperry cùng nhận giải Nobel năm ${M.CASES.sperry}). Mẹo nằm ở cách đi dây của mắt: bất cứ thứ gì ở <b>thị trường bên trái</b> đều đến <b>bán cầu phải</b>, từ cả hai mắt.</p>
      <p>Hình chiếu thoáng một ${M.WORD} ở bên trái chỗ người đó đang nhìn. Khi thể chai còn nguyên, hình ảnh đi sang bán cầu trái, nơi ngôn ngữ thường nằm, và người đó nói ‘${M.WORD}’. Khi nó bị cắt, bán cầu phải có hình ảnh nhưng không nói được: người đó nói rằng mình không thấy gì, nhưng bàn tay trái, do bán cầu phải điều khiển, chọn đúng ${M.WORD} ra khỏi một đống đồ vật.</p>
      <p>Đây là <b>sự chuyên hóa bán cầu</b> (bán cầu hóa): ở đa số người, bán cầu trái giữ vai trò chính về ngôn ngữ và bán cầu phải về các nhiệm vụ không gian và nhận diện khuôn mặt. Tuy vậy, trong một bộ não nguyên vẹn, cả hai cùng làm việc trên hầu như mọi thứ; người “não trái” và người “não phải” là một lầm tưởng.</p>
      <p><b>Tính dẻo thần kinh</b>: não thay đổi theo trải nghiệm và sau chấn thương. Trẻ em mất cả một bán cầu vì phẫu thuật có thể hồi phục phần lớn những gì nó làm; học tập củng cố các kết nối được sử dụng; ở người mù bẩm sinh, vỏ thị giác được dùng cho xúc giác và thính giác.</p>`,
    cam: { target: [ST.split - 1.4, 0.8, -2.4], az: 0, el: 58, dist: 46 }, lit: 'callosumS', look: {}, scene: 'split',
    fig: "Bộ não bị tách đôi",
  },
  {
    kicker: '1.5', title: "Ý thức và nhịp sinh học hằng ngày", sub: "nhịp sinh học, nhân trên chéo thị giác, melatonin",
    body: `
      <p class="lede"><b>Ý thức</b> là nhận thức của chúng ta về bản thân và xung quanh. Nó thay đổi trong suốt ngày, và giấc ngủ là thay đổi lớn nhất của nó.</p>
      <p>Cơ thể vận hành theo một <b>nhịp sinh học</b>, đồng hồ sinh học khoảng 24 giờ điều hòa chu kỳ tỉnh táo, thân nhiệt và hormone. Đồng hồ chủ của nó là <b>nhân trên chéo thị giác (SCN)</b>, nằm trong vùng dưới đồi. SCN đọc ánh sáng qua mắt; trong bóng tối, nó ra tín hiệu cho <b>tuyến tùng</b> tiết <b>melatonin</b>, chất khiến chúng ta buồn ngủ, còn ánh sáng buổi sáng tắt nó đi.</p>
      <p>Hình vẽ mô hình này (các đường cong minh họa): melatonin (màu xanh) tăng vào buổi tối và đạt đỉnh lúc rạng sáng; độ tỉnh táo (màu đỏ) thấp nhất trước bình minh, giảm sau bữa trưa, và đạt đỉnh vào cuối buổi chiều và buổi tối.</p>
      <p>Khi đồng hồ sinh học và ngày không khớp nhau, chúng ta khổ sở. <b>Lệch múi giờ</b> và <b>làm việc theo ca</b> đặt giấc ngủ vào sai điểm của nhịp; màn hình sáng vào đêm khuya làm trễ melatonin và đẩy giấc ngủ muộn hơn. Nhịp sinh học của thanh thiếu niên lệch muộn hơn người lớn, đó là lý do giờ vào học sớm gây khó khăn cho các em.</p>`,
    cam: { target: [ST.circadian, 2.2, 0], az: -4, el: 6, dist: 46 }, lit: 'alert', look: {}, scene: 'circadian',
    fig: "Nhịp của một ngày",
  },
  {
    kicker: '1.5', title: "Các giai đoạn của giấc ngủ", sub: "NREM 1, 2 và 3, và REM",
    body: `
      <p class="lede">EEG cho thấy giấc ngủ không phải một trạng thái mà là một chu kỳ các giai đoạn, lặp lại khoảng mỗi 90 phút suốt đêm.</p>
      ${tbl(['stage', 'EEG', "điều gì xảy ra"], [["tỉnh táo, thư giãn", "sóng alpha", "bình tĩnh, nhắm mắt"], ["NREM 1", "sóng theta", "ngủ nông; cảm giác nửa tỉnh nửa ngủ như cảm giác rơi"], ["NREM 2", "thoi ngủ, phức hợp K", "ngủ rõ rệt; chiếm nhiều thời gian nhất trong các giai đoạn"], ["NREM 3", "sóng delta", "ngủ sâu: khó đánh thức; hormone tăng trưởng được tiết ra"], ['REM', "sóng nhanh, giống khi thức", "chuyển động mắt nhanh; mơ sống động; cơ bị liệt"]])}
      <p>REM được gọi là <b>giấc ngủ nghịch lý</b>: não hoạt động mạnh như khi thức và nhịp tim, nhịp thở tăng nhanh, nhưng cơ bắp của cơ thể thả lỏng đến mức liệt, nên giấc mơ không được diễn ra thành hành động.</p>
      <p>Đêm lý tưởng hóa trong hình cho thấy mô hình này. Giấc ngủ sâu NREM 3 đến trong các chu kỳ đầu rồi mờ dần; các giai đoạn REM (màu đỏ) dài ra về phía sáng, từ ${remMin[0]} phút trong chu kỳ đầu lên ${remMin[remMin.length - 1]} trong chu kỳ cuối. Trong ${M.SLEEP_H.toFixed(2).replace(/0$/, '')} giờ ngủ, REM chiếm ${pc(M.SHARE.REM)}, NREM 2 chiếm ${pc(M.SHARE.N2)} và NREM 3 chiếm ${pc(M.SHARE.N3)}.</p>`,
    cam: { target: [ST.hypno - 0.6, 2.2, 0], az: -4, el: 6, dist: 54 }, lit: 'eeg', look: {}, scene: 'hypno',
    fig: "Giấc ngủ một đêm",
  },
  {
    kicker: '1.5', title: "Vì sao chúng ta ngủ, vì sao chúng ta mơ", sub: "các lý thuyết về giấc ngủ và giấc mơ; rối loạn giấc ngủ",
    body: `
      <p class="lede">Chúng ta ngủ khoảng một phần ba cuộc đời. Các lý thuyết giải thích giấc ngủ để làm gì và điều gì có thể trục trặc.</p>
      <p><b>Vì sao phải ngủ.</b> <b>Phục hồi</b>: giấc ngủ giúp cơ thể và não sửa chữa và hồi phục. <b>Củng cố trí nhớ</b>: giấc ngủ, nhất là ngủ sâu và ngủ REM, làm vững chắc những gì đã học trong ngày. Ngủ sâu còn tiết hormone tăng trưởng. Nếu thiếu ngủ, sự chú ý, tâm trạng, trí nhớ và khả năng miễn dịch đều suy giảm; nếu bị tước giấc ngủ REM, người ta sẽ có <b>hiện tượng REM bù</b>, tức là ngủ REM nhiều hơn bình thường trong những đêm sau.</p>
      <p><b>Vì sao nằm mơ.</b> <b>Thuyết kích hoạt – tổng hợp</b> (Hobson và McCarley): trong giấc ngủ REM, thân não gửi hoạt động thần kinh ngẫu nhiên lên trên và vỏ não dệt chúng thành một câu chuyện. <b>Thuyết củng cố</b>: giấc mơ là một phần của quá trình não sắp xếp và lưu trữ ký ức trong ngày.</p>
      ${tbl(['disorder', "điều gì xảy ra"], [["Mất ngủ", "khó đi vào giấc ngủ hoặc khó duy trì giấc ngủ kéo dài"], ["Chứng ngủ rũ", "những cơn ngủ đột ngột, thường rơi thẳng vào REM"], ["Ngưng thở khi ngủ", "ngừng thở lặp đi lặp lại; người ngủ tỉnh dậy thoáng chốc mà không biết"], ["Rối loạn hành vi giấc ngủ REM", "sự liệt trong REM không xảy ra, và người ngủ diễn lại giấc mơ"], ["Mộng du", "đi lại trong giấc ngủ sâu NREM 3; phổ biến nhất ở trẻ em"]])}
      <p>Rối loạn giấc ngủ làm giảm hiệu suất thể chất và nhận thức vào ngày hôm sau; điều trị các rối loạn giấc ngủ và giữ lịch ngủ đều đặn giúp cải thiện hiệu suất lúc tỉnh táo và sức khỏe tổng thể. Trong kỳ thi, giai đoạn ngủ cho bạn biết đó là rối loạn nào: diễn lại giấc mơ bằng hành động chỉ đến giấc ngủ REM; đi trong lúc ngủ và hoảng sợ về đêm chỉ đến giấc ngủ sâu NREM 3.</p>`,
    cam: { target: [ST.hypno - 3.2, 2.0, 0], az: -4, el: 6, dist: 44 }, lit: 'rem', look: {}, scene: 'hypno',
    fig: "REM dài ra về phía sáng",
  },
  {
    kicker: '1.6', title: "Cảm giác và các ngưỡng", sub: "ngưỡng tuyệt đối, phát hiện tín hiệu, định luật Weber, sự thích nghi",
    body: `
      <p class="lede"><b>Cảm giác</b> là cách các cơ quan cảm giác phát hiện năng lượng từ thế giới và biến nó thành tín hiệu thần kinh: <b>chuyển đổi tín hiệu</b>. <b>Tri giác</b>, ở chương sau, là cách não tổ chức và diễn giải chúng.</p>
      <p><b>Ngưỡng tuyệt đối</b> là kích thích yếu nhất mà một người phát hiện được 50% số lần. Trong hình (số liệu giả định), khả năng phát hiện tăng theo cường độ, và ngưỡng là chỗ đường cong cắt mức một nửa. Một kích thích dưới ngưỡng gọi là <b>dưới ngưỡng ý thức</b>.</p>
      <p><b>Lý thuyết phát hiện tín hiệu</b>: việc chúng ta có nhận ra một kích thích yếu hay không phụ thuộc vào cường độ của nó và vào chính chúng ta: kỳ vọng, động cơ, sự mệt mỏi. Một bác sĩ chẩn đoán hình ảnh được dặn hãy tìm khối u sẽ báo cáo nhiều hơn, cả đúng lẫn sai.</p>
      ${tbl(['', "nói có", "nói không"], M.SDT)}
      <p><b>Ngưỡng sai biệt</b> (độ chênh lệch vừa đủ nhận thấy, JND) là thay đổi nhỏ nhất được phát hiện một nửa số lần. <b>Định luật Weber</b>: nó là một tỉ lệ không đổi của kích thích ban đầu, không phải một lượng không đổi. Với một phân số Weber giả định là ${100 * M.WEBER.k}% đối với trọng lượng, người đang cầm 100 g nhận ra thay đổi ${M.jnd(100)} g; đang cầm 400 g thì cần ${M.jnd(400)} g.</p>
      <p><b>Sự thích nghi giác quan</b>: độ nhạy giảm đối với một kích thích không đổi (bạn thôi ngửi thấy mùi nhà mình). <b>Tương tác giác quan</b>: một giác quan ảnh hưởng đến giác quan khác (khứu giác định hình vị giác). Trong <b>cộng cảm</b>, một giác quan kích hoạt giác quan khác: nghe một nốt nhạc và thấy một màu.</p>`,
    cam: { target: [ST.thresh - 0.4, 2.2, 0], az: -4, el: 6, dist: 56 }, lit: 'absolute', look: {}, scene: 'thresh',
    fig: "Các ngưỡng",
  },
  {
    kicker: '1.6', title: "Thị giác", sub: "mắt, tế bào que và tế bào nón, và hai lý thuyết về màu sắc",
    body: `
      <p class="lede">Ánh sáng đi vào qua <b>giác mạc</b>, đi qua <b>đồng tử</b> (kích thước do <b>mống mắt</b> điều chỉnh), và được <b>thủy tinh thể</b> hội tụ lên <b>võng mạc</b> ở phía sau. Thủy tinh thể đổi hình dạng để nhìn gần và nhìn xa (điều tiết). Ảnh trên võng mạc bị lộn ngược; não sẽ chỉnh lại cho đúng. Nếu mắt hội tụ ảnh ở phía trước võng mạc thì vật ở xa bị mờ (<b>cận thị</b>); nếu hội tụ ở phía sau thì vật ở gần bị mờ (<b>viễn thị</b>).</p>
      <p>Trong võng mạc, hai loại thụ thể thực hiện việc chuyển đổi tín hiệu. <b>Tế bào que</b> nhìn được trong ánh sáng yếu và chỉ thấy đen trắng, phát hiện hình dạng và chuyển động nhưng không phân biệt màu, và nằm ở vùng ngoại vi; chúng đảm nhận phần lớn công việc khi mắt thích nghi với bóng tối (<b>thích nghi tối</b>). <b>Tế bào nón</b> thấy màu và chi tiết nhỏ trong ánh sáng mạnh, và tập trung dày đặc ở <b>hố trung tâm</b> (fovea), tâm của vùng nhìn rõ. Cứ khoảng ${M.RODS_PER_CONE} tế bào que thì có một tế bào nón. Tín hiệu của chúng đi qua tế bào lưỡng cực và tế bào hạch đến <b>dây thần kinh thị giác</b>, dây này rời mắt ở <b>điểm mù</b>, nơi không có thụ thể (não lấp đầy chỗ trống đó nên ta hiếm khi nhận ra), rồi chạy qua đồi thị đến vỏ não thị giác ở thùy chẩm.</p>
      <p>Hai lý thuyết về màu sắc đều đúng, ở các giai đoạn khác nhau:</p>
      <ul>
        <li><b>Thuyết ba màu</b> (Young và Helmholtz): có ba loại tế bào nón, nhạy nhất với bước sóng ngắn, trung bình và dài (các đỉnh gần ${M.CONES.map(c => c.peak).join(', ')} nm trong hình). Mỗi màu là tỉ lệ giữa ba đáp ứng của chúng.</li>
        <li><b>Thuyết quá trình đối kháng</b> (Hering): ở chặng sau của đường dẫn truyền, các tế bào hạch trong võng mạc hoạt động theo các cặp đối lập: đỏ–lục, lam–vàng, đen–trắng. Nhìn chăm chú vào màu đỏ, phía đó mỏi đi, và bức tường trắng hiện ra một <b>ảnh lưu</b> màu lục.</li>
      </ul>
      <p><b>Khiếm khuyết thị giác màu</b> do tổn thương hoặc bất thường ở một hay nhiều loại tế bào nón hoặc tế bào hạch, thường gặp nhất là đỏ–lục, và phổ biến hơn ở nam giới. Hầu hết người mắc nhìn bằng hai loại tế bào nón (<b>nhìn hai màu</b>, dichromatism); rất hiếm khi chỉ có một loại hoặc không có loại nào (<b>nhìn một màu</b>, monochromatism), khi đó thế giới hiện ra bằng các sắc xám. Tổn thương ngoài mắt có những tác động kỳ lạ: trong <b>chứng mù mặt</b> (prosopagnosia), người bệnh không nhận ra khuôn mặt; trong <b>thị giác mù</b> (blindsight), người bệnh phản ứng với những vật trong vùng mù mà họ nói rằng mình không nhìn thấy.</p>`,
    cam: { target: [ST.eye - 1.0, 2.4, 0], az: -4, el: 6, dist: 58 }, lit: 'retina', look: {}, scene: 'eye',
    fig: "Mắt, và ba loại tế bào nón",
  },
  {
    kicker: '1.6', title: "Thính giác", sub: "tai, thuyết vị trí và thuyết tần số, mất thính lực",
    body: `
      <p class="lede">Âm thanh là các sóng áp suất. <b>Biên độ</b> của chúng được nghe thành độ to (đo bằng decibel) và <b>tần số</b> của chúng thành cao độ (đo bằng hertz); con người nghe từ khoảng ${M.HEAR[0]} đến ${M.HEAR[1].toLocaleString('en-US')} Hz.</p>
      <p>Tai ngoài dẫn âm thanh đến <b>màng nhĩ</b>, làm nó rung; ba xương nhỏ ở tai giữa (xương búa, xương đe và xương bàn đạp) truyền rung động đến cửa sổ bầu dục của <b>ốc tai</b>, một ống hình vỏ ốc chứa đầy chất lỏng. Sóng trong chất lỏng làm gợn <b>màng đáy</b>, uốn cong các <b>tế bào lông</b> trên nó, chúng chuyển đổi chuyển động thành tín hiệu trong dây thần kinh thính giác, được đồi thị chuyển tiếp đến vỏ thính giác ở thùy thái dương.</p>
      <p>Chúng ta nghe cao độ bằng cách nào?</p>
      <ul>
        <li><b>Thuyết vị trí</b>: mỗi tần số làm màng rung mạnh nhất tại vị trí riêng của nó. Hình trải ốc tai ra: ${M.TONES[0].toLocaleString('en-US')} Hz đạt đỉnh tại ${tone(M.TONES[0])} quãng đường từ đỉnh, ${M.TONES[2]} Hz chỉ ở ${tone(M.TONES[2])}. Nó giải thích tốt nhất các cao độ cao.</li>
        <li><b>Thuyết tần số</b>: dây thần kinh thính giác phát xung với cùng tốc độ với sóng âm. Nó giải thích các cao độ thấp; một nơ-ron đơn lẻ không thể phát xung quá khoảng 1,000 lần mỗi giây.</li>
        <li><b>Nguyên lý loạt xung</b>: các nhóm nơ-ron luân phiên nhau, nên cùng nhau chúng phát xung nhanh hơn bất kỳ nơ-ron nào riêng lẻ.</li>
      </ul>
      <p><b>Mất thính lực dẫn truyền</b>: tổn thương đường cơ học, màng nhĩ hoặc các xương tai giữa; máy trợ thính khuếch đại âm thanh có ích. <b>Mất thính lực thần kinh giác quan</b>: tổn thương các tế bào lông hoặc dây thần kinh thính giác, do tiếng ồn lớn hoặc tuổi tác; ốc tai điện tử có thể vượt qua các tế bào lông. Chúng ta xác định vị trí âm thanh vì một tai nghe thấy chúng sớm hơn và to hơn một chút so với tai kia.</p>`,
    cam: { target: [ST.cochlea - 1.4, 2.2, 0], az: -4, el: 12, dist: 60 }, lit: 'basilar', look: {}, scene: 'cochlea',
    fig: "Mỗi cao độ có vị trí của nó",
  },
  {
    kicker: '1.6', title: "Các giác quan hóa học và giác quan cơ thể", sub: "khứu giác, vị giác, xúc giác và đau; thăng bằng và vị trí cơ thể",
    body: `
      <p class="lede">Các giác quan còn lại phát hiện hóa chất, áp lực và vị trí của chính cơ thể, và giống như thị giác và thính giác, mỗi giác quan biến kích thích của mình thành tín hiệu thần kinh.</p>
      <ul>
        <li><b>Khứu giác</b>: các phân tử trong không khí gắn vào thụ thể ở mũi, rồi báo cho hành khứu. Khứu giác là giác quan duy nhất không đi qua đồi thị trước, và nó liên hệ chặt chẽ với cảm xúc và trí nhớ. <b>Pheromone</b> là các thông điệp hóa học từ những cá thể cùng loài, được hệ khứu giác thu nhận.</li>
        <li><b>Vị giác</b>: các chồi vị giác phát hiện vị ngọt, chua, mặn, đắng, umami (vị ngọt thịt) và <b>oleogustus</b> (vị béo). Những người có nhiều thụ thể vị giác trên lưỡi cảm nhận vị mạnh hơn: đó là <b>người nếm siêu hạng</b> (supertaster), rồi đến người nếm trung bình và người nếm kém. Cái ta gọi là hương vị là vị giác và khứu giác kết hợp, một sự tương tác giác quan: bịt mũi lại thì quả táo và củ hành có vị giống nhau.</li>
        <li><b>Xúc giác</b>: các thụ thể trên da cảm nhận áp lực, nóng, lạnh và đau. Cảm giác ‘bỏng’ xuất hiện khi thụ thể nóng và thụ thể lạnh được kích hoạt cùng lúc.</li>
        <li><b>Giác quan tiền đình</b>: thăng bằng, nhờ các ống bán khuyên và các túi tiền đình ở tai trong. <b>Cảm giác vận động</b> (kinesthesis): vị trí và chuyển động của các bộ phận cơ thể, nhờ các thụ thể ở cơ, gân và khớp; nhờ nó bạn vận động phối hợp mà không cần nhìn tay chân.</li>
      </ul>
      <p><b>Đau</b> cảnh báo tổn thương, nhưng mức độ đau phụ thuộc vào nhiều yếu tố hơn chính vết thương. Theo <b>thuyết cổng kiểm soát</b> (Melzack và Wall, 1965): một ‘cổng’ trong tủy sống cho tín hiệu đau từ các sợi nhỏ đi lên não, còn hoạt động của các sợi lớn, chẳng hạn xoa chỗ đau, sẽ đóng cổng lại. Não cũng có thể đóng cổng, nhờ sự phân tâm và endorphin. Hình minh họa mở cổng, rồi xoa lên da và đóng cổng.</p>
      <p>Đau thậm chí có thể đến từ một chi đã mất: cảm giác <b>chi ma</b> xuất hiện vì não vẫn còn bản đồ của chi đó và hiểu sai hoạt động trong bản đồ ấy.</p>`,
    cam: { target: [ST.gate - 4, 3.6, 0], az: -4, el: 8, dist: 44 }, lit: 'gate', look: {}, scene: 'gate',
    fig: "Cổng đau",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const tms = s => Math.min(Math.max(M.tmsAt(M.U(s, 'neuron')), 0), M.T.span);
const kin = k => [["gene chung", pc(K(k).genes)], ['home', K(k).home ? 'shared' : 'separate'], ['r', K(k).r.toFixed(2)]];
const leafOf = s => M.LEAVES[M.cycle(s, 'tree', M.LEAVES.length).k];
const hrU = s => M.U(s, 'heart');
const gland = s => M.GLANDS[M.cycle(s, 'hormones', M.GLANDS.length).k];
const inner = s => M.INNER[M.cycle(s, 'brainIn', M.INNER.length).k];
const lobe = s => M.CORTEX[M.cycle(s, 'brainCx', M.CORTEX.length).k];
const night = s => M.nightH(M.U(s, 'hypno'));
const hour = s => M.hourAt(M.U(s, 'circadian'));
const node = k => ({ text: `${M.NS[k].name}${M.NS[k].text ? `: ${M.NS[k].text}.` : ": não, tủy sống và mọi dây thần kinh."}`, facts: s => [["đang lần theo", M.pathTo(leafOf(s)).map(n => M.NS[n].name).join(' → ')]] });
export const PLATES = {
  dendrites: { text: "Sợi nhánh: những sợi phân nhánh nhận thông điệp từ các nơ-ron khác và mang chúng về phía thân tế bào.", facts: () => [['direction', "về phía thân tế bào"]] },
  soma: { text: "Thân tế bào (soma): nhân và bộ máy của tế bào. Các thông điệp kích thích và ức chế được cộng gộp ở đây; nếu chúng đạt ngưỡng, sợi trục phát xung.", facts: s => [['membrane', `${Math.round(M.vAt(tms(s)))} mV`.replace('-', '−')]] },
  axon: { text: "Sợi trục: một sợi dài mang điện thế hoạt động ra xa thân tế bào đến các đầu tận cùng.", facts: () => [['direction', "ra xa thân tế bào"]] },
  myelin: { text: "Bao myelin: các đoạn cách điện béo do tế bào thần kinh đệm tạo ra. Tín hiệu nhảy qua các khoảng hở giữa chúng (eo Ranvier), nên truyền nhanh hơn nhiều. Bệnh đa xơ cứng phá hủy nó.", facts: () => [["được tạo ra bởi", "tế bào thần kinh đệm"], ["mất đi trong", "đa xơ cứng"]] },
  terminals: { text: "Các đầu tận cùng sợi trục (cúc tận cùng): chúng chứa các túi chất dẫn truyền thần kinh và giải phóng chúng vào synapse.", facts: () => [["truyền thông điệp", "bằng hóa chất, qua synapse"]] },
  spike: { text: "Điện thế hoạt động: một sự đảo điện tích ngắn ngủi, theo quy luật tất cả hoặc không có gì, truyền dọc sợi trục mà không suy yếu.", facts: s => { const f = M.spikeAt(M.tmsAt(M.U(s, 'neuron'))); return [['position', f > 0 && f < 1 ? `${pc(f)} quãng đường xuống sợi trục` : "hiện không ở trên sợi trục"], ['peak', mv(M.AP.peak)]]; } },
  inputs: { text: "Các thông điệp từ nơ-ron khác đến ở các sợi nhánh; cùng nhau chúng đẩy tế bào về phía ngưỡng.", facts: () => [['kinds', "kích thích và ức chế"]] },
  electrode: { text: "Một điện cực ghi trên sợi trục: nó đo điện thế qua màng tại một điểm, được đường ghi bên dưới vẽ lại.", facts: s => [['now', `${Math.round(M.vAt(tms(s)))} mV`.replace('-', '−')]] },
  trace: { text: "Điện thế tại điện cực trong tám mili giây: nghỉ, leo lên ngưỡng, xung, rơi xuống dưới mức nghỉ, trở lại.", facts: s => [['time', `${tms(s).toFixed(1)} ms`], ['voltage', `${Math.round(M.vAt(tms(s)))} mV`.replace('-', '−')], ['phase', M.phaseAt(tms(s))]] },
  threshold: { text: "Ngưỡng: điện thế mà tại đó các kênh natri mở và nơ-ron phát xung.", facts: () => [['threshold', mv(M.AP.thresh)], ['rest', mv(M.AP.rest)]] },
  kin: { text: "Các cặp giống nhau đến mức nào về một đặc điểm (tương quan giả định): chia sẻ càng nhiều gene thì càng giống nhau; một mái nhà chung bổ sung thêm chút ít.", facts: () => M.KIN.map(k => [k.name, k.r.toFixed(2)]) },
  homes: { text: "Màu xanh: mái nhà. Một tấm thảm là một môi trường chung; hai tấm là hai môi trường riêng (cặp song sinh được nhận nuôi vào các gia đình khác nhau).", facts: () => [["nuôi riêng", "chỉ cặp song sinh cùng trứng"]] },
  pairs: { text: "Các cặp được so sánh. Cặp song sinh cùng trứng (màu đỏ) có chung toàn bộ gene; cặp song sinh khác trứng và anh chị em ruột khoảng một nửa; anh chị em nuôi không có gene nào chung.", facts: () => [['identical', "100% gene"], ["khác trứng, anh chị em ruột", "khoảng 50%"], ['adoptive', '0%']] },
  generations: { text: "Sáu thế hệ của một quần thể, thế hệ già nhất ở phía trước (minh họa giả định).", facts: () => M.SELP.map((p, g) => [`generation ${g}`, `${M.SELN[g]} trên ${M.SEL.row} (${pc(p)})`]) },
  trait: { text: "Những cá thể mang một đặc điểm di truyền làm tăng gấp đôi khả năng để lại con cháu. Chọn lọc, chứ không phải ý định, làm nó lan rộng.", facts: s => { const k = Math.max(M.selShown(M.U(s, 'select')), 1); return [['generation', `${k - 1}`], ['carriers', `${M.SELN[k - 1]} of ${M.SEL.row}`]]; } },
  others: { text: "Những cá thể không có đặc điểm: tỉ lệ của họ giảm khi các cá thể mang đặc điểm sinh sản nhiều hơn họ.", facts: () => [["thế hệ 0", `${M.SEL.row - M.SELN[0]} of ${M.SEL.row}`], [`generation ${SEL_LAST}`, `${M.SEL.row - M.SELN[SEL_LAST]} of ${M.SEL.row}`]] },
  ns: node('ns'), cns: node('cns'), pns: node('pns'), brain: node('brain'), cord: node('cord'), somatic: node('somatic'), auto: node('auto'), symp: node('symp'), para: node('para'),
  path: { text: "Một đường đi từ toàn bộ hệ thần kinh xuống một bộ phận.", facts: s => [['to', M.NS[leafOf(s)].name], ['does', M.NS[leafOf(s)].text]] },
  hrtrace: { text: "Nhịp tim trong mười phút (giả định): nghỉ, một báo động, và sự bình tĩnh sau đó.", facts: s => [['now', `${Math.round(M.hrAt(hrU(s)))} nhịp mỗi phút`], ['phase', M.hrPhase(hrU(s))]] },
  sympH: { text: "Bộ phận giao cảm: làm tim và nhịp thở nhanh hơn, giãn đồng tử, làm chậm tiêu hóa, tiết adrenaline.", facts: () => [['rate', `${M.HR.rest} → ${M.HR.alarm} nhịp mỗi phút`]] },
  paraH: { text: "Bộ phận đối giao cảm: làm tim chậm lại, khởi động lại tiêu hóa, tiết kiệm năng lượng.", facts: () => [['rate', `${M.HR.alarm} → ${M.HR.rest} nhịp mỗi phút`]] },
  heart: { text: "Trái tim, đập với nhịp trên đồ thị. Cả hai bộ phận đều tác động đến nó; bộ phận nào chiếm ưu thế sẽ đặt nhịp độ.", facts: s => [['rate', `${Math.round(M.hrAt(hrU(s)))} nhịp mỗi phút`]] },
  pre: { text: "Đầu tận cùng sợi trục của nơ-ron gửi, với các túi chất dẫn truyền thần kinh và một chất vận chuyển tái hấp thu.", facts: () => [['releases', "chất dẫn truyền thần kinh, từ các túi"]] },
  spikeS: { text: "Điện thế hoạt động đến nơi: nó kích hoạt các túi giải phóng chất chứa bên trong.", facts: () => [['triggers', 'release']] },
  post: { text: "Nơ-ron nhận: sợi nhánh của nó mang các vị trí thụ thể.", facts: () => [['response', "bị kích thích hoặc bị ức chế"]] },
  receptors: { text: "Các vị trí thụ thể: mỗi vị trí vừa với một chất dẫn truyền thần kinh, như ổ khóa và chìa. Sự gắn kết mở các kênh trong tế bào nhận.", facts: s => [['now', M.synStep(M.U(s, 'synapse'))]] },
  nt: { text: "Các phân tử chất dẫn truyền thần kinh: được giải phóng, gắn vào, rồi được thu hồi bằng tái hấp thu.", facts: s => [['now', M.synStep(M.U(s, 'synapse'))]] },
  dnt: { text: "Chất dẫn truyền thần kinh của chính não gắn vào và thụ thể phát tín hiệu; rồi nó rời khỏi thụ thể.", facts: () => [['result', "một tín hiệu bình thường"]] },
  dago: { text: "Chất chủ vận: một loại thuốc có hình dạng đủ giống chất dẫn truyền thần kinh để gắn vào và làm thụ thể phát tín hiệu.", facts: () => [['example', "morphine tại các thụ thể endorphin"], ['result', "có tín hiệu, mà không cần chất dẫn truyền"]] },
  danta: { text: "Chất đối kháng: một loại thuốc lấp đầy thụ thể mà không làm nó phát tín hiệu, nên chất dẫn truyền thần kinh không thể gắn vào.", facts: () => [['examples', "curare (acetylcholine); naloxone (opioid)"], ['result', "không có tín hiệu"]] },
  drui: { text: "Chất ức chế tái hấp thu: nó bịt chất vận chuyển, nên chất dẫn truyền thần kinh ở lại trong khe và tiếp tục gắn vào.", facts: () => [['examples', "SSRI (serotonin); cocaine (dopamine)"], ['result', "một tín hiệu dài hơn, mạnh hơn"]] },
  blood: { text: "Dòng máu: hormone đến mọi mô qua nó, một cách chậm rãi.", facts: () => [['speed', "vài giây đến vài phút"], ['reach', "toàn cơ thể"]] },
  glands: { text: "Các tuyến nội tiết giải phóng hormone vào máu. Tuyến đang sáng là tuyến đang giải phóng.", facts: s => [['now', `${gland(s).name}: ${gland(s).hormone}`], ['effect', gland(s).does]] },
  hormone: { text: "Một hormone trên đường đi vòng quanh cơ thể.", facts: s => [['hormone', gland(s).hormone], ['from', gland(s).name]] },
  nerve: { text: "Một dây thần kinh, để so sánh: tín hiệu của nó nhanh và đến một đích.", facts: () => [['speed', 'milliseconds'], ['reach', "một đích"]] },
  cortex: { text: "Vỏ não: bốn thùy của một bán cầu, nhìn từ bên trái, phía trước ở bên trái.", facts: s => [['lit', lobe(s).name], ['does', lobe(s).does]] },
  strips: { text: "Vỏ vận động (phía sau thùy trán) và vỏ cảm giác thân thể (phía trước thùy đỉnh), hai bên rãnh trung tâm. Mỗi vùng phục vụ bên đối diện của cơ thể.", facts: () => [["vỏ vận động", "vận động có ý thức"], ["vỏ cảm giác thân thể", "xúc giác và vị trí cơ thể"]] },
  language: { text: "Vùng Broca (nói) và vùng Wernicke (hiểu), ở bán cầu trái đối với đa số người.", facts: () => [["Mất ngôn ngữ Broca", "lời nói ngắt quãng, hiểu vẫn nguyên vẹn"], ["Mất ngôn ngữ Wernicke", "lời nói trôi chảy, ít ý nghĩa"]] },
  brainstem: { text: "Thân não: não giữa, cầu não và hành não, với hệ lưới hoạt hóa chạy qua chúng.", facts: () => [['medulla', "nhịp tim, hô hấp"], ["hệ lưới hoạt hóa", 'arousal']] },
  cerebellum: { text: "Tiểu não: thăng bằng, phối hợp và canh thời gian, cùng ký ức về cách làm mọi việc.", facts: () => [["bị suy giảm bởi", 'alcohol']] },
  limbic: { text: "Dưới vỏ não: đồi thị, vùng dưới đồi và tuyến yên, hạch hạnh nhân, hồi hải mã và trung tâm thưởng.", facts: s => [['lit', inner(s).name], ['does', inner(s).does]] },
  callosum: { text: "Thể chai: hàng triệu sợi trục nối hai bán cầu.", facts: () => [["bị cắt trong", "phẫu thuật tách đôi não"]] },
  hemis: { text: "Bán cầu trái và phải, nhìn từ trên xuống. Mỗi bán cầu cảm nhận và làm cử động bên đối diện của cơ thể.", facts: () => [['language', "thường là bên trái"], ["thị trường bên trái", "đi đến bán cầu phải"]] },
  callosumS: { text: "Thể chai: màu xanh. Khi bị cắt, hai bán cầu không thể chia sẻ những gì mỗi bên biết nữa.", facts: s => [['now', M.splitU(M.U(s, 'split')).cut ? 'cut' : 'intact']] },
  eyes: { text: "Cả hai mắt gửi thị trường bên trái đến bán cầu phải, qua giao thoa thị giác.", facts: () => [['crossing', "tại giao thoa thị giác"]] },
  object: { text: `Một ${M.WORD}, được chiếu thoáng ở thị trường bên trái.`, facts: () => [["được nhìn thấy bởi", "bán cầu phải"]] },
  hand: { text: "Bàn tay trái, do bán cầu phải điều khiển: nó có thể chọn ra thứ mà bán cầu phải đã thấy.", facts: () => [["được điều khiển bởi", "bán cầu phải"]] },
  info: { text: "Hình ảnh trên đường đi qua não.", facts: s => { const p = M.splitU(M.U(s, 'split')); return [["thể chai", p.cut ? 'cut' : 'intact'], ['result', p.cut ? "không gọi được tên; tay trái chọn được nó" : "gọi được tên"]]; } },
  night: { text: "Đêm: những giờ tối, khi SCN ra tín hiệu cho tuyến tùng tiết melatonin.", facts: () => [['dark', `${M.clockStr(M.NIGHT[0])} to ${M.clockStr(M.NIGHT[1])}`]] },
  alert: { text: "Độ tỉnh táo trong một ngày (đường cong minh họa): thấp nhất trước bình minh, giảm sau bữa trưa, đạt đỉnh vào buổi tối.", facts: s => [['time', M.clockStr(hour(s))], ['alertness', pc(M.alertAt(hour(s)))]] },
  melatonin: { text: "Melatonin, từ tuyến tùng: nó tăng trong bóng tối và bị ánh sáng buổi sáng tắt đi (đường cong minh họa).", facts: s => [['time', M.clockStr(hour(s))], ['melatonin', pc(M.melAt(hour(s)))]] },
  hypnogram: { text: "Biểu đồ giấc ngủ: giai đoạn ngủ trong một đêm lý tưởng hóa, theo các chu kỳ khoảng 90 phút.", facts: s => [["giờ ngủ", night(s).toFixed(1)], ['stage', M.EEG[M.stageAt(night(s))].name]] },
  rem: { text: "Các giai đoạn REM: mỗi giai đoạn dài hơn giai đoạn trước.", facts: () => remMin.map((m, i) => [`REM ${i + 1}`, `${m} min`]) },
  eeg: { text: "Một giây EEG ở giai đoạn mà đêm đang ở.", facts: s => { const k = M.stageAt(night(s)); return [['stage', M.EEG[k].name], ['waves', M.EEG[k].wave]]; } },
  absolute: { text: "Khả năng phát hiện theo cường độ (giả định): ngưỡng tuyệt đối là chỗ một nửa số lần thử được phát hiện.", facts: s => { const x = M.threshX(M.U(s, 'thresh')); return [['intensity', x.toFixed(1)], ['detected', `${Math.round(M.detect(x))}%`]]; } },
  weber: { text: `Định luật Weber: độ chênh lệch vừa đủ nhận thấy tăng tỉ lệ với kích thích (ở đây giả định là ${100 * M.WEBER.k}%).`, facts: s => { const w = M.weberW(M.U(s, 'thresh')); return [['holding', `${Math.round(w)} g`], ['notices', `${M.jnd(w).toFixed(1)} g`]]; } },
  eyeball: { text: "Mắt cắt ngang: giác mạc và mống mắt ở phía trước, củng mạc trắng bao quanh.", facts: () => [["ánh sáng đi vào", "giác mạc → đồng tử → thể thủy tinh → võng mạc"]] },
  lens: { text: "Thể thủy tinh: nó bẻ cong ánh sáng để hội tụ lên võng mạc, dày lên khi nhìn vật gần (điều tiết).", facts: () => [['image', "ngược và đảo"]] },
  retina: { text: "Võng mạc: tế bào que và tế bào nón chuyển đổi ánh sáng thành tín hiệu thần kinh.", facts: () => [['rods', "ánh sáng yếu, vùng ngoại vi, không màu"], ['cones', "màu sắc và chi tiết, dày đặc ở hố trung tâm"], ['ratio', `khoảng ${M.RODS_PER_CONE} tế bào que cho mỗi tế bào nón`]] },
  opticnerve: { text: "Dây thần kinh thị giác mang tín hiệu đến não. Nơi nó rời đi không có thụ thể: điểm mù.", facts: () => [['route', "đồi thị → thùy chẩm"]] },
  objectE: { text: "Một vật ở phía trước mắt.", facts: () => [["trên võng mạc", "ngược"]] },
  image: { text: "Các tia sáng qua thể thủy tinh cắt nhau, và ảnh rơi ngược lên võng mạc.", facts: () => [["được chỉnh lại bởi", "não"]] },
  cones: { text: "Độ nhạy của ba loại tế bào nón (đường cong đơn giản hóa). Một bước sóng được mã hóa bằng tỉ lệ các phản ứng của chúng: thuyết ba màu.", facts: s => { const nm = M.nmAt(M.U(s, 'eye')); return [['wavelength', `${Math.round(nm)} nm`], ...M.CONES.map(c => [`${c.key} cones`, pc(M.coneAt(c, nm))])]; } },
  middle: { text: "Màng nhĩ và ba xương tai giữa (xương búa, xương đe, xương bàn đạp), mang rung động đến cửa sổ bầu dục.", facts: () => [["tổn thương ở đây", "mất thính lực dẫn truyền"]] },
  sound: { text: "Một sóng âm đến nơi: tần số cho cao độ, biên độ cho độ to.", facts: () => [["dải của con người", `${M.HEAR[0]}–${M.HEAR[1].toLocaleString('en-US')} Hz`]] },
  cochlea: { text: "Ốc tai, được duỗi thẳng: một ống chứa đầy chất lỏng từ cửa sổ bầu dục (đáy) đến đầu mút (đỉnh).", facts: () => [["tổn thương ở đây", "mất thính lực thần kinh giác quan"]] },
  basilar: { text: "Màng đáy, mang các tế bào lông. Mỗi tần số làm nó rung mạnh nhất tại một vị trí: thuyết vị trí.", facts: s => { const f = M.TONES[M.cycle(s, 'cochlea', M.TONES.length).k]; return [['tone', `${f.toLocaleString('en-US')} Hz`], ['peaks', `${tone(f)} quãng đường từ đỉnh đến đáy`]]; } },
  spinal: { text: "Tủy sống và não. Cơn đau được cảm nhận khi tín hiệu đi qua đến não.", facts: () => [['gate', "trong tủy sống"]] },
  skin: { text: "Da, nơi có vết thương.", facts: () => [['receptors', "áp lực, hơi ấm, lạnh, đau"]] },
  painfiber: { text: "Các sợi thần kinh nhỏ mang tín hiệu đau.", facts: s => [['gate', M.gateU(M.U(s, 'gate')) < 0.5 ? "mở: đi qua được" : "đóng: bị giữ lại"]] },
  touchfiber: { text: "Các sợi thần kinh lớn mang xúc giác và áp lực. Xoa chỗ đau kích hoạt chúng, và chúng đóng cổng.", facts: s => [['active', M.gateU(M.U(s, 'gate')) > 0.5 ? 'yes' : 'no']] },
  gate: { text: "Cổng trong tủy sống (Melzack và Wall, 1965): được mở bởi hoạt động của các sợi nhỏ, được đóng bởi hoạt động của các sợi lớn và bởi não.", facts: s => [['now', M.gateU(M.U(s, 'gate')) < 0.5 ? 'open' : 'closed']] },
};
