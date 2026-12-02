// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Every innovation, place, data set and person is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const n0 = v => v.toLocaleString('en-US');
const pc = v => `${Math.round(v * 100)}%`;
const S = M.SHARE, C = M.CROWD;
const [V0, V1, V2] = M.PLACES;
const bySeen = M.EFFECTS.filter(e => e.ring === 2);

export const PAGES = [
  {
    kicker: "Chương 5", title: "Tác động của tin học", sub: "tác động, khả năng tiếp cận, thiên kiến, pháp luật và an toàn",
    body: `
      <p class="lede">Các đổi mới sáng tạo trong tính toán được tạo ra vì một mục đích. Chúng được dùng cho người khác, bởi những người mà người tạo ra chưa từng gặp, với những tác động không ai lên kế hoạch.</p>
      <p>Hình cho thấy một biện pháp bảo vệ khiến Internet đủ an toàn để dùng cho ngân hàng và y tế: <b>mã hoá khoá công khai</b>. Người nhận phát ra một ổ khoá đang mở (màu xanh), <b>khoá công khai</b> của mình. Ai cũng có thể bấm nó đóng lại trên một tin nhắn, nhưng chỉ <b>khoá riêng</b> (màu đỏ) của người nhận mới mở được. Kẻ nghe lén trên mạng thấy chiếc hộp đi qua và chỉ đọc được văn bản bị xáo trộn: <code>${M.MSG.cipher}</code>.</p>
      <p>Chương này là Ý tưởng lớn ${M.EXAM.big} của AP Computer Science Principles, <b>Tác động của tính toán</b>: ${M.EXAM.weight} trong số ${M.EXAM.mcq} câu hỏi trắc nghiệm của bài thi. Nó bao gồm việc một đổi mới có thể giúp ích và gây hại ra sao (5.1), ai được tiếp cận tính toán (5.2), thiên kiến (5.3), giải quyết vấn đề ở quy mô lớn với nhiều người (5.4), pháp luật và đạo đức của tư liệu số (5.5), và giữ an toàn cho dữ liệu và thiết bị (5.6).</p>
      <p>Năm câu hỏi của bài thi đi thành một bộ về một đoạn văn mô tả một đổi mới sáng tạo trong tính toán: nó làm gì, dùng dữ liệu nào và có những tác động gì. Mọi đổi mới trong chương này đều là giả định, được dựng lên để cho thấy một ý tưởng.</p>`,
    cam: { target: [ST.pk, 0.5, 0], az: -8, el: 8, dist: 42 }, lit: 'pubkey', look: {}, scene: 'pk',
    fig: "Một chiếc hộp có khoá, một khoá công khai và một khoá riêng",
  },
  {
    kicker: '5.1', title: "Tác động có lợi và có hại", sub: "một tác động, hai cách nhìn",
    body: `
      <p class="lede"><b>Con người tạo ra các đổi mới sáng tạo trong tính toán</b>, và cách con người hoàn thành công việc thay đổi để tận dụng chúng.</p>
      <p>Hình theo dõi một ứng dụng dẫn đường giả định. Mục đích của nó, vòng trong cùng, là ${M.EFFECTS[0].text}. Ở vòng kế tiếp, cách con người làm việc thay đổi: các hãng giao hàng lập tuyến đường bằng nó, và các tài xế thôi không học thuộc đường.</p>
      <p>Vòng ngoài cùng chứa những tác động không ai lên kế hoạch. <b>Không phải mọi tác động của một đổi mới sáng tạo trong tính toán đều được lường trước.</b> Ứng dụng gửi ${bySeen[0].text.replace('traffic routed', 'traffic')}; nó ghi lại nơi các điện thoại đi qua; dữ liệu giao thông của nó hoá ra lại giúp ích cho các nhà quy hoạch đô thị.</p>
      <p><b>Một tác động đơn lẻ có thể được xem là vừa có lợi vừa có hại</b>, bởi những người khác nhau hoặc thậm chí bởi cùng một người. Xe cộ bị dẫn qua một con phố vắng là chuyến đi ngắn hơn cho tài xế và là tiếng ồn cho những người sống ở đó (các ô nửa đỏ nửa xanh). Một tài xế thôi không học thuộc đường đỡ tốn công, và bị lạc khi điện thoại hết pin.</p>
      <p>Những tiến bộ trong tính toán cũng đã tạo ra và làm tăng <b>sự sáng tạo trong các lĩnh vực khác</b>, như y học, kỹ thuật, truyền thông và nghệ thuật: các dụng cụ mới, các loại hình ảnh mới, các cách mới để mô hình hoá một thiết kế trước khi nó được xây dựng.</p>`,
    cam: { target: [ST.fx, 0, 0.6], az: -6, el: 28, dist: 48 }, lit: 'effects', look: {}, scene: 'fx',
    fig: "Các tác động lan ra từ một ứng dụng",
  },
  {
    kicker: '5.1', title: "Vượt ra ngoài mục đích dự định", sub: "những cách dùng không ai lên kế hoạch",
    body: `
      <p class="lede">Các đổi mới sáng tạo trong tính toán có thể được dùng theo những cách mà người tạo ra chúng ban đầu không định.</p>
      <p>CED đưa ra ba ví dụ. <b>World Wide Web</b> ban đầu chỉ nhằm trao đổi thông tin nhanh chóng và dễ dàng trong cộng đồng khoa học. <b>Quảng cáo nhắm mục tiêu</b> giúp ích cho doanh nghiệp, nhưng có thể bị lạm dụng ở cả cấp độ cá nhân lẫn tổng hợp. <b>Học máy và khai phá dữ liệu</b> đã tạo điều kiện cho đổi mới trong y học, kinh doanh và khoa học, nhưng thông tin khám phá theo cách này cũng đã bị dùng để phân biệt đối xử với các nhóm người.</p>
      <p><b>Chia sẻ nhanh</b> một chương trình, hoặc chạy nó với số lượng người dùng lớn, có thể gây tác động đáng kể vượt ngoài mục đích hoặc sự kiểm soát dự định của lập trình viên. Trong hình, mỗi người dùng chuyển chương trình cho ${S.fan} người nữa. Sau ${S.gens} vòng, ${M.USERS} người có nó; lập trình viên đã xét ${S.foreseen + 1} vòng đầu, và ${M.UNINTENDED} người dùng (màu đỏ) đang dùng nó vào những việc không ai định.</p>
      <p>Một số cách dùng đó có thể gây hại cho xã hội, kinh tế hay văn hoá. <b>Lập trình viên có trách nhiệm</b> cố gắng xét đến những cách không định trước mà đổi mới của họ có thể được dùng, cùng các tác động có lợi và có hại của những cách dùng đó. Nhưng <b>lập trình viên không thể xét hết mọi cách</b> mà một đổi mới có thể được dùng.</p>
      <p>Không phải tác động ngoài dự định nào cũng có hại. Các đổi mới sáng tạo trong tính toán thường có <b>tác động có lợi ngoài dự định</b> khi dẫn tới tiến bộ trong các lĩnh vực khác.</p>`,
    cam: { target: [ST.spread, -0.1, 0], az: -4, el: 4, dist: 44 }, lit: 'users', look: {}, scene: 'spread',
    fig: "Một chương trình được chia sẻ, vòng này sang vòng khác",
  },
  {
    kicker: '5.2', title: "Khoảng cách số", sub: "ai đang trực tuyến, và ai không",
    body: `
      <p class="lede"><b>Khoảng cách số</b> chỉ sự khác biệt trong khả năng tiếp cận các thiết bị tính toán và Internet, dựa trên đặc điểm kinh tế xã hội, địa lý hoặc nhân khẩu học.</p>
      <p>Khả năng truy cập Internet thay đổi theo thu nhập và của cải, theo nơi người ta sống, theo những đặc điểm như tuổi tác, và giữa các quốc gia. Hình cho thấy ba nơi giả định, mỗi nơi ${V0.homes} ngôi nhà: ${V0.on} có mạng ở ${V0.name}, ${V1.on} ở ${V1.name}, ${V2.on} ở ${V2.name}, nơi mạng chỉ chạm tới rìa.</p>
      <p>Khoảng cách này có thể ảnh hưởng đến <b>cả nhóm lẫn cá nhân</b>: cả một thung lũng không có đường truyền, hoặc một học sinh trong một thành phố có kết nối mà gia đình không có máy tính ở nhà.</p>
      <p>Nó đặt ra các vấn đề về <b>công bằng, khả năng tiếp cận và ảnh hưởng</b>, cả trên toàn cầu lẫn tại địa phương. Người không có mạng có thể bỏ lỡ việc làm, bài vở, chăm sóc sức khoẻ và dịch vụ công đang chuyển lên mạng, và nhu cầu cùng quan điểm của họ có thể ít được coi trọng ở những nơi quyết định được đưa ra trực tuyến.</p>
      <p>Khoảng cách số <b>chịu ảnh hưởng từ hành động của cá nhân, tổ chức và chính phủ</b>. Trong hình, một chính phủ hoặc một tổ chức dựng một đường truyền ra thung lũng (màu đỏ), và ${V2.after} trong số ${V2.homes} ngôi nhà ở đó có mạng. Một thư viện cho mượn máy tính xách tay, một công ty định giá dịch vụ, một gia đình chọn gói cước: mỗi việc làm dịch chuyển khoảng cách này.</p>`,
    cam: { target: [ST.divide, -1.2, 0.6], az: -4, el: 36, dist: 44 }, lit: 'newline', look: {}, scene: 'divide',
    fig: "Số nhà có mạng, và một đường truyền mới",
  },
  {
    kicker: '5.3', title: "Thiên kiến trong tính toán", sub: "mô hình học những gì nó được cho xem",
    body: `
      <p class="lede">Các đổi mới sáng tạo trong tính toán có thể phản ánh những thiên kiến sẵn có của con người, do <b>thiên kiến được viết vào thuật toán</b> hoặc <b>thiên kiến trong dữ liệu</b> mà đổi mới đó dùng.</p>
      <p>Trong hình (giả định), một dân số có ${M.POP.a} người ở nhóm A và ${M.POP.b} người ở nhóm B. Dữ liệu huấn luyện cho một mô hình, chẳng hạn một trợ lý giọng nói, được thu thập không đều: ${M.TRAIN.a} từ A và chỉ ${M.TRAIN.b} từ B. Nhóm B chiếm ${pc(M.POP_B)} dân số và ${pc(M.TRAIN_B)} những gì mô hình học được.</p>
      <p>Thử trên ${M.TEST.n} người mới từ mỗi nhóm, mô hình đúng với ${M.TEST.a} ở nhóm A và chỉ ${M.TEST.b} ở nhóm B. Không ai viết “đối xử với nhóm B tệ hơn” vào mã. Thiên kiến đến cùng với dữ liệu.</p>
      <p><b>Thiên kiến có thể bị nhúng vào ở mọi cấp độ phát triển phần mềm</b>: trong việc chọn bài toán nào, thu thập dữ liệu nào, gán nhãn ra sao, thuật toán thưởng cho điều gì, và kiểm thử kết quả như thế nào.</p>
      <p><b>Lập trình viên nên hành động để giảm thiên kiến</b> trong các thuật toán dùng cho đổi mới sáng tạo trong tính toán, như một cách chống lại những thiên kiến sẵn có của con người: thu thập dữ liệu đại diện cho mọi người mà đổi mới đó sẽ phục vụ, và kiểm thử kết quả cho từng nhóm, không chỉ tính trung bình.</p>`,
    cam: { target: [ST.bias - 0.4, -0.6, 0], az: -4, el: 30, dist: 44 }, lit: 'training', look: {}, scene: 'bias',
    fig: "Một mẫu lệch, đầu ra lệch",
  },
  {
    kicker: '5.4', title: "Huy động cộng đồng", sub: "giải quyết vấn đề ở quy mô lớn",
    body: `
      <p class="lede"><b>Huy động cộng đồng (crowdsourcing)</b> là việc thu nhận ý kiến hoặc thông tin từ một số lượng lớn người qua Internet.</p>
      <p>Trong hình, một đợt đếm chim giả định: ${C.devices} tình nguyện viên, mỗi người gửi ${C.each} lần quan sát từ điện thoại của mình, ${C.devices} × ${C.each} = ${M.CROWD_TOTAL} báo cáo, nhiều hơn mức vài nhà nghiên cứu có thể tự thu thập. Mỗi báo cáo đều nhỏ; gộp lại chúng phủ cả một vùng.</p>
      <p>Đó là <b>khoa học công dân</b>: nghiên cứu khoa học do các cá nhân phân tán thực hiện toàn bộ hoặc một phần, nhiều người trong số họ có thể không phải nhà khoa học, đóng góp dữ liệu liên quan cho nghiên cứu bằng chính thiết bị tính toán của họ. Khoa học đã chịu ảnh hưởng của việc dùng khoa học phân tán và khoa học công dân để giải quyết các vấn đề khoa học.</p>
      <p>Khả năng tiếp cận rộng rãi thông tin và dữ liệu công khai giúp dễ dàng hơn việc <b>nhận ra vấn đề, phát triển giải pháp và phổ biến kết quả</b>. Năng lực của con người có thể được nâng cao nhờ <b>cộng tác qua tính toán</b>.</p>
      <p>Huy động cộng đồng cũng đem lại những mô hình cộng tác mới, như <b>kết nối doanh nghiệp hoặc các mục tiêu xã hội với nguồn vốn</b>: nhiều người mỗi người góp một ít, qua mạng, cho một dự án mà họ muốn thấy ra đời.</p>`,
    cam: { target: [ST.crowd, 0, 0], az: -4, el: 30, dist: 40 }, lit: 'project', look: {}, scene: 'crowd',
    fig: "Nhiều báo cáo cộng dồn",
  },
  {
    kicker: '5.5', title: "Quyền sở hữu trí tuệ", sub: "sao chép thì dễ; quyền sở hữu vẫn còn",
    body: `
      <p class="lede">Tư liệu tạo ra trên máy tính là <b>quyền sở hữu trí tuệ</b> của người tạo ra nó hoặc của một tổ chức.</p>
      <p>Một tác phẩm số có thể được sao chép hoàn hảo, gần như không tốn kém, và gửi đi bất cứ đâu trong vài giây. Trong hình, ${M.COPIES} bản sao giống hệt rời khỏi bản gốc. <b>Sự dễ dàng tiếp cận và phân phối</b> đó làm nảy sinh các mối lo về quyền sở hữu trí tuệ liên quan đến quyền sở hữu, giá trị và cách dùng: ai sở hữu một bản sao, tác phẩm đáng giá bao nhiêu khi bản sao miễn phí, và ai được dùng nó, dùng như thế nào.</p>
      <p>Cần có những biện pháp để <b>bảo vệ quyền sở hữu trí tuệ</b>: giấy phép nêu rõ người khác được làm gì, và sự cẩn trọng về nơi một tác phẩm được chia sẻ.</p>
      <p>Việc dùng tư liệu do người khác tạo ra <b>mà không có phép và trình bày như của mình là đạo văn</b>, và có thể có hậu quả pháp lý. Trong hình, bản sao ${M.PLAGIARIZED + 1} bị gỡ tên người tạo ra và gắn tên khác vào (màu đỏ).</p>
      <p>Việc dùng tư liệu do người khác tạo ra <b>luôn phải được trích dẫn</b>, ngay cả khi việc dùng đó được cho phép.</p>`,
    cam: { target: [ST.ip - 0.6, -0.2, 0], az: -6, el: 6, dist: 40 }, lit: 'copies', look: {}, scene: 'ip',
    fig: "Các bản sao, có và không trích dẫn",
  },
  {
    kicker: '5.5', title: "Dùng tác phẩm của người khác một cách hợp pháp", sub: "Creative Commons, mã nguồn mở, truy cập mở",
    body: `
      <p class="lede">Một số cách hợp pháp để dùng tư liệu do người khác tạo ra, theo CED:</p>
      <p><b>Creative Commons</b>: một giấy phép bản quyền công khai cho phép phân phối tự do một tác phẩm vốn có bản quyền. Nó được dùng khi người tạo nội dung muốn trao cho người khác quyền chia sẻ, sử dụng và phát triển tiếp trên tác phẩm mình đã tạo ra. Trong hình, các tác phẩm mới (màu đỏ) được xây dựng trên một tác phẩm có giấy phép.</p>
      <p><b>Mã nguồn mở</b>: các chương trình được cung cấp miễn phí và có thể được phân phối lại và sửa đổi. Trong hình, một bản sao của chương trình được tạo ra và một dòng của nó bị thay đổi.</p>
      <p><b>Truy cập mở</b>: kết quả nghiên cứu trực tuyến không bị bất kỳ hạn chế nào về truy cập, và không bị nhiều hạn chế về sử dụng, như hạn chế về bản quyền hay giấy phép. Người đọc đến được bài báo mà không có gì cản trở.</p>
      <p>Creative Commons, mã nguồn mở và truy cập mở đã <b>tạo điều kiện tiếp cận rộng rãi thông tin số</b>. Chúng không chấm dứt nghĩa vụ trích dẫn: tư liệu do người khác làm ra vẫn phải ghi nguồn.</p>`,
    cam: { target: [ST.lic, 0, 0], az: -4, el: 12, dist: 42 }, lit: 'cc', look: {}, scene: 'lic',
    fig: "Ba cách chia sẻ",
  },
  {
    kicker: '5.5', title: "Các vấn đề pháp lý và đạo đức", sub: "khi tính toán bị dùng để gây hại",
    body: `
      <p class="lede">Như với mọi công nghệ hay phương tiện, <b>việc dùng tính toán để gây hại cho cá nhân hoặc nhóm người</b> làm nảy sinh các vấn đề pháp lý và đạo đức.</p>
      <p>Các ví dụ của CED về những đổi mới gây ra các vấn đề như vậy: việc phát triển phần mềm cho phép <b>truy cập tải xuống và phát trực tuyến phương tiện số</b> (nó có thể chia sẻ tác phẩm mà chủ sở hữu không đồng ý chia sẻ); việc phát triển <b>các thuật toán có thiên kiến</b> (5.3); và sự tồn tại của <b>các thiết bị tính toán thu thập và phân tích dữ liệu bằng cách liên tục theo dõi hoạt động</b>.</p>
      <p>Hình là ví dụ cuối cùng: một cảm biến giả định trong nhà đo một lần mỗi ${M.MON.every} giây. Đó là ${n0(M.PER_HOUR)} số đo mỗi giờ và ${n0(M.PER_DAY)} mỗi ngày, về những người trong nhà, gửi tới máy chủ của một công ty mà họ có thể không bao giờ thấy.</p>
      <p>Tính toán có thể đóng vai trò trong các <b>vấn đề xã hội và chính trị</b>, điều này lại thường làm nảy sinh các vấn đề pháp lý và đạo đức: ai được xem dữ liệu, ai quyết định điều gì được hiển thị, ai được lắng nghe.</p>
      <p>Và <b>khoảng cách số</b> (5.2) đặt ra các vấn đề đạo đức quanh tính toán: ai được hưởng lợi, và ai bị bỏ lại.</p>`,
    cam: { target: [ST.mon, 0.4, 0], az: -8, el: 14, dist: 40 }, lit: 'log', look: {}, scene: 'mon',
    fig: "Một thiết bị không bao giờ ngừng ghi",
  },
  {
    kicker: '5.6', title: "Thông tin nhận dạng cá nhân", sub: "điều gì được thu thập, và vì sao",
    body: `
      <p class="lede"><b>Thông tin nhận dạng cá nhân</b> (PII) là thông tin về một cá nhân xác định, liên kết, liên quan hoặc mô tả người đó.</p>
      <p>Ví dụ về PII: số an sinh xã hội, tuổi, chủng tộc, số điện thoại, thông tin y tế, thông tin tài chính và dữ liệu sinh trắc học (dấu vân tay, khuôn mặt).</p>
      <p>Phần lớn được thu thập khi người ta dùng tính toán. <b>Công cụ tìm kiếm</b> có thể ghi lại và lưu lịch sử tìm kiếm, rồi dùng nó để gợi ý trang web hoặc cho tiếp thị nhắm mục tiêu. <b>Các trang web</b> có thể ghi lại ai đã xem các trang của họ. <b>Thiết bị, trang web và mạng</b> có thể thu thập vị trí của người dùng; chương trình có thể ghi lại bạn đã đến đâu, đến bằng cách nào và ở lại bao lâu.</p>
      <p>Một phần trong số này giúp ích cho người dùng. PII và các thông tin khác đưa lên mạng có thể được dùng để <b>nâng cao trải nghiệm trực tuyến của người dùng</b>, và PII lưu trực tuyến có thể <b>đơn giản hoá việc mua sắm trực tuyến</b>: địa chỉ và thẻ đã được điền sẵn.</p>
      <p>Công nghệ cho phép việc thu thập, sử dụng và khai thác thông tin về, bởi và cho các cá nhân, nhóm và tổ chức. Hình là một thị trấn giả định với ${M.TOWN} người: trang sau cho thấy cần rất ít để chọn ra một người trong số họ.</p>`,
    cam: { target: [ST.pii + 1.8, -0.6, 0], az: -4, el: 40, dist: 44 }, lit: 'town', look: {}, scene: 'pii',
    fig: "Một thị trấn đầy người",
  },
  {
    kicker: '5.6', title: "Dữ liệu cộng dồn", sub: "tổng hợp, và những gì không thể xoá",
    body: `
      <p class="lede">Dữ liệu cá nhân rời rạc, như <b>vị trí địa lý, cookie và lịch sử duyệt web</b>, có thể được tổng hợp để tạo ra tri thức về một cá nhân.</p>
      <p>Trong hình, mỗi mẩu dữ liệu riêng lẻ khớp với nhiều người. ${M.CLUES[0].what[0].toUpperCase() + M.CLUES[0].what.slice(1)} (${M.CLUES[0].says}) còn lại ${M.LEFT[1]} trong số ${M.TOWN}; một ${M.CLUES[1].what} (${M.CLUES[1].says}) còn lại ${M.LEFT[2]}; ${M.CLUES[2].what} (${M.CLUES[2].says}) còn lại ${M.LEFT[3]}: ${M.TOWN} ÷ ${M.CLUES.map(c => c.keep).join(' ÷ ')} = ${M.LEFT[3]}. <b>Kết hợp</b> thông tin đăng trên mạng xã hội với các nguồn khác có thể được dùng để <b>suy ra thông tin riêng tư</b> về bạn.</p>
      <p>Thông tin đưa lên mạng có thể bị dùng theo những cách không định trước và có thể gây hại: một email có thể bị chuyển tiếp, một bài đăng bị chia sẻ lại, mạng xã hội bị các nhà tuyển dụng tiềm năng xem. <b>Một khi thông tin đã được đưa lên mạng, rất khó xoá nó.</b></p>
      <p>PII có thể được dùng để <b>theo dõi quấy rối</b> hoặc <b>đánh cắp danh tính</b> của một người, hoặc để hỗ trợ lên kế hoạch cho các tội phạm khác. Việc <b>chọn lọc thông tin</b> của doanh nghiệp và chính phủ có thể bị khai thác nếu quyền riêng tư và các biện pháp bảo vệ khác bị bỏ qua.</p>`,
    cam: { target: [ST.pii + 2.4, -0.2, 0], az: -6, el: 34, dist: 46 }, lit: 'identified', look: {}, scene: 'pii',
    fig: "Ba mẩu dữ liệu, một con người",
  },
  {
    kicker: '5.6', title: "Xác thực", sub: "mật khẩu mạnh và đa yếu tố",
    body: `
      <p class="lede"><b>Các biện pháp xác thực</b> bảo vệ thiết bị và thông tin khỏi truy cập trái phép. Ví dụ: mật khẩu mạnh và xác thực đa yếu tố.</p>
      <p>Một <b>mật khẩu mạnh</b> dễ nhớ với người dùng nhưng khó để người khác đoán ra dựa trên hiểu biết về người dùng đó: không phải tên thú cưng hay ngày sinh. Độ dài cũng giúp ích: một ${M.PW[0].what} có ${M.PW[0].sym}<sup>${M.PW[0].len}</sup> = ${n0(M.combos(M.PW[0]))} khả năng; một mật khẩu gồm ${M.PW[1].what} có ${M.PW[1].sym}<sup>${M.PW[1].len}</sup>, hơn ${n0(Math.floor(M.combos(M.PW[1]) / 1e12))} nghìn tỉ.</p>
      <p><b>Xác thực đa yếu tố</b> là phương pháp kiểm soát truy cập máy tính trong đó người dùng chỉ được cấp quyền truy cập sau khi xuất trình thành công nhiều bằng chứng riêng biệt, thường thuộc ít nhất hai loại: <b>kiến thức</b> (thứ họ biết), <b>sở hữu</b> (thứ họ có) và <b>đặc điểm vốn có</b> (thứ họ là).</p>
      <p>Nó đòi hỏi ít nhất hai bước để mở khoá thông tin được bảo vệ, và <b>mỗi bước thêm một lớp bảo mật mới</b> phải bị phá thì mới truy cập trái phép được. Trong hình, chủ sở hữu (màu xanh) qua được cả ${M.LAYERS.length} lớp. Một kẻ tấn công (màu đỏ) đã đánh cắp mật khẩu vượt qua lớp đầu và bị chặn ở lớp thứ hai: hắn không có điện thoại.</p>`,
    cam: { target: [ST.auth + 0.3, 0.6, 0], az: -12, el: 14, dist: 50 }, lit: 'layers', look: {}, scene: 'auth',
    fig: "Ba lớp, một mật khẩu bị đánh cắp",
  },
  {
    kicker: '5.6', title: "Mã hoá", sub: "đối xứng và khoá công khai",
    body: `
      <p class="lede"><b>Mã hoá</b> là quá trình biến đổi dữ liệu để ngăn truy cập trái phép. <b>Giải mã</b> là quá trình biến đổi ngược dữ liệu đó.</p>
      <p><b>Mã hoá khoá đối xứng</b> dùng một khoá cho cả mã hoá lẫn giải mã (làn phía dưới: một bản sao của cùng một khoá xám ở mỗi đầu). Cách này dùng được, nhưng hai bên trước hết phải chia sẻ khoá, mà không để ai khác có bản sao.</p>
      <p><b>Mã hoá khoá công khai</b> ghép một <b>khoá công khai</b> để mã hoá với một <b>khoá riêng</b> để giải mã (làn phía trên). Người gửi không cần khoá riêng của người nhận để mã hoá một tin nhắn, nhưng khoá riêng của người nhận là cần thiết để giải mã nó. Khoá công khai có thể trao cho bất kỳ ai, vì nó chỉ khoá được.</p>
      <p>Trên mạng, cả hai hộp trông giống nhau: <code>${M.MSG.cipher}</code>, không phải <code>${M.MSG.plain}</code>. Phần toán học thực hiện việc xáo trộn nằm ngoài phạm vi khoá học và bài thi; điều quan trọng là khoá nào làm việc gì.</p>`,
    cam: { target: [ST.pk, -1.0, 0], az: -6, el: 6, dist: 50 }, lit: 'symmetric', look: { sym: 1 }, scene: 'pk',
    fig: "Mã hoá khoá đối xứng và khoá công khai",
  },
  {
    kicker: '5.6', title: "Tổ chức cấp chứng chỉ", sub: "khoá này của ai?",
    body: `
      <p class="lede"><b>Tổ chức cấp chứng chỉ</b> cấp các <b>chứng chỉ số</b> xác nhận quyền sở hữu các khoá mã hoá dùng trong liên lạc an toàn.</p>
      <p>Mã hoá khoá công khai có một điểm yếu: người gửi phải chắc chắn rằng ổ khoá đang mở thực sự đến từ người nhận. Kẻ tấn công có thể phát ra một ổ khoá của riêng mình, đọc những gì được khoá bằng nó, rồi chuyển tiếp tin nhắn đi.</p>
      <p>Một tổ chức cấp chứng chỉ kiểm tra ai sở hữu một khoá công khai và cấp một chứng chỉ xác nhận điều đó. Trong hình, con dấu của tổ chức đi cùng khoá công khai; người gửi kiểm tra con dấu trước khi dùng ổ khoá.</p>
      <p>Hệ thống này <b>dựa trên một mô hình tin cậy</b>: người gửi tin chứng chỉ vì tin tổ chức đã cấp nó.</p>`,
    cam: { target: [ST.pk, 1.4, 0], az: -8, el: 8, dist: 46 }, lit: 'ca', look: { ca: 1 }, scene: 'pk',
    fig: "Một chứng chỉ trên khoá công khai",
  },
  {
    kicker: '5.6', title: "Phần mềm độc hại và bản cập nhật", sub: "vi-rút, trình quét, bản vá, quyền",
    body: `
      <p class="lede"><b>Phần mềm độc hại</b> là phần mềm nhằm làm hỏng một hệ thống tính toán hoặc chiếm một phần quyền kiểm soát hoạt động của nó.</p>
      <p>Một <b>vi-rút máy tính</b> là một chương trình độc hại có thể tự sao chép và xâm nhập một máy tính trái phép. Vi-rút thường <b>gắn mình vào các chương trình hợp pháp</b> và bắt đầu chạy độc lập. Trong hình, một con đến cùng một bản tải xuống miễn phí không đáng tin, gắn vào ${M.PROGS[1]}, và tự sao chép sang ${M.PROGS.slice(2).join(', ').replace(/, (?=[^,]*$)/, ' and ')}.</p>
      <p><b>Phần mềm quét vi-rút và phần mềm độc hại</b> có thể giúp bảo vệ hệ thống tính toán khỏi bị nhiễm: lượt quét màu xanh tìm và xoá các bản sao.</p>
      <p><b>Mọi hệ thống thực tế đều có lỗi hoặc sai sót thiết kế</b> có thể bị khai thác để xâm phạm chúng (các khe tối màu). <b>Cập nhật phần mềm thường xuyên</b> giúp sửa những lỗi có thể làm hệ thống bị xâm phạm.</p>
      <p>Người dùng có thể kiểm soát <b>quyền</b> mà chương trình có để thu thập thông tin người dùng, và nên xem lại các thiết lập đó để bảo vệ quyền riêng tư: một ứng dụng đèn pin có cần danh bạ của bạn không?</p>`,
    cam: { target: [ST.mal - 1, 0.6, 0], az: -6, el: 14, dist: 48 }, lit: 'virus', look: {}, scene: 'mal',
    fig: "Một vi-rút, một lượt quét và một bản cập nhật",
  },
  {
    kicker: '5.6', title: "Truy cập trái phép đạt được như thế nào", sub: "lừa đảo trực tuyến, ghi lại thao tác bàn phím, điểm truy cập giả mạo",
    body: `
      <p class="lede"><b>Lừa đảo trực tuyến (phishing)</b> là kỹ thuật cố đánh lừa người dùng cung cấp thông tin cá nhân, sau đó có thể được dùng để truy cập các tài nguyên trực tuyến nhạy cảm như tài khoản ngân hàng và email.</p>
      <p><b>Ghi lại thao tác bàn phím (keylogging)</b> là việc dùng một chương trình để ghi lại mọi lần gõ phím của người dùng máy tính nhằm lấy được mật khẩu và thông tin bí mật khác một cách gian lận.</p>
      <p><b>Dữ liệu gửi qua mạng công cộng có thể bị chặn, phân tích và sửa đổi.</b> Một cách là dùng <b>điểm truy cập giả mạo</b>: một điểm truy cập không dây cho phép truy cập trái phép vào các mạng an toàn. Trong hình, nó lấy tên của quán cà phê, “${M.NET.name}”; máy tính xách tay kết nối vào nó, và mọi gói tin đều đi qua nó, bị đọc và bị sửa trước khi đi tiếp.</p>
      <p>Một <b>liên kết độc hại</b> có thể được ngụy trang trên một trang web hoặc trong một email. <b>Email, tệp đính kèm, liên kết và biểu mẫu không được yêu cầu</b> có thể bị dùng để xâm phạm một hệ thống; chúng có thể đến từ người gửi lạ, hoặc từ người gửi quen mà an ninh của họ đã bị xâm phạm. <b>Các bản tải xuống không đáng tin (thường là miễn phí)</b> từ các trang freeware hoặc shareware có thể chứa phần mềm độc hại.</p>`,
    cam: { target: [ST.net - 0.5, 0.2, 0], az: -6, el: 10, dist: 46 }, lit: 'rogue', look: {}, scene: 'net',
    fig: "Một điểm truy cập giả mạo",
  },
];

const pkFacts = s => { const p = M.pkAt(M.U(s, 'pk')); return p.shut > 0.5 && p.reveal < 0.5 ? M.MSG.cipher : M.MSG.plain; };
export const PLATES = {
  wire: { text: "Mạng giữa người gửi và người nhận. Dữ liệu trên đó đi qua những máy mà cả hai đều không kiểm soát.", facts: s => [["đang trên đường truyền", pkFacts(s)]] },
  ends: { text: "Người gửi viết tin nhắn; người nhận là người duy nhất được đọc nó.", facts: () => [['message', M.MSG.plain]] },
  message: { text: "Tin nhắn: bản rõ trước khi bị khoá và sau khi được mở, bản mã ở giữa.", facts: s => [['now', pkFacts(s)]] },
  pubkey: { text: "Khoá công khai của người nhận: một ổ khoá đang mở mà họ đưa cho bất kỳ ai. Bấm nó đóng lại là mã hoá; không thể mở lại nếu không có khoá riêng.", facts: () => [["dùng cho", 'encryption'], ["chia sẻ với", 'anyone']] },
  prvkey: { text: "Khoá riêng của người nhận. Nó không bao giờ rời khỏi người nhận, và là khoá duy nhất giải mã được những gì khoá công khai đã khoá.", facts: () => [["dùng cho", 'decryption'], ["chia sẻ với", "không ai"]] },
  eve: { text: "Ai ở trên đường truyền cũng có thể sao chép những gì đi qua. Không có khoá riêng, họ chỉ có bản mã.", facts: () => [['sees', M.MSG.cipher]] },
  ca: { text: "Một tổ chức cấp chứng chỉ cấp một chứng chỉ số xác nhận rằng khoá công khai này thuộc về người nhận. Người gửi tin nó vì tin tổ chức đó.", facts: () => [['issues', "chứng chỉ số"], ["dựa trên", "một mô hình tin cậy"]] },
  symmetric: { text: "Mã hoá khoá đối xứng: một khoá vừa mã hoá vừa giải mã. Cả hai đầu cần một bản sao, được chia sẻ từ trước và giữ bí mật.", facts: () => [['keys', "một khoá, dùng chung"], ['problem', "phải chia sẻ nó an toàn trước đã"]] },
  fxfloor: { text: "Ba vòng tròn: mục đích mà ứng dụng được tạo ra, những thay đổi trong cách mọi người làm việc, và những tác động không ai lường trước.", facts: () => [["các tác động được hiển thị", `${M.EFFECTS.length}`]] },
  app: { text: "Một ứng dụng dẫn đường giả định. Người ta tạo ra nó cho một mục đích; tác động của nó lan đi xa hơn nhiều.", facts: () => [['purpose', M.EFFECTS[0].text]] },
  effects: { text: "Ô xanh là có lợi, ô đỏ là có hại. Ô nửa xanh nửa đỏ là một tác động được nhìn theo cả hai cách, bởi những người khác nhau hoặc bởi cùng một người.", facts: () => M.EFFECTS.map(e => [e.text, { good: 'beneficial', bad: 'harmful', both: 'both' }[e.kind]]) },
  foreseen: { text: "Các vòng chia sẻ mà lập trình viên đã tính đến. Mọi thứ bên phải nằm ngoài mục đích dự định và ngoài tầm kiểm soát của họ.", facts: () => [["số vòng đã lường trước", `${S.foreseen + 1}`], ["người dùng trong đó", `${M.usersThrough(S.foreseen)}`]] },
  users: { text: `Mỗi người dùng chuyển chương trình cho thêm ${S.fan} người: 1, 2, 4, 8 … Người dùng màu đỏ dùng nó vào những việc không ai dự định.`, facts: s => [["người dùng cho đến nay", `${M.sharedAt(M.U(s, 'spread'))} of ${M.USERS}`], ["cách dùng ngoài dự định", `${M.UNINTENDED}`]] },
  ground: { text: "Ba nơi giả định có cùng số hộ gia đình nhưng khả năng tiếp cận rất khác nhau.", facts: () => M.PLACES.map(p => [p.name, `${p.homes} homes`]) },
  backbone: { text: "Đường mạng. Các hộ ở gần có thể kết nối; các hộ mà nó không tới được thì không.", facts: () => [['reaches', `${V0.name}, ${V1.name}`]] },
  newline: { text: "Một đường mới, do chính phủ hoặc một tổ chức xây dựng: một hành động thu hẹp khoảng cách.", facts: s => { const d = M.divideAt(M.U(s, 'divide')); return [['built', pc(d.build)], [`${V2.name} online`, `${d.valleyOn} of ${V2.homes}`]]; } },
  homes: { text: "Các hộ màu xanh đã trực tuyến. Khoảng cách số là sự khác nhau về khả năng tiếp cận, theo thu nhập, nơi ở hoặc các đặc điểm khác.", facts: s => { const d = M.divideAt(M.U(s, 'divide')); return [[V0.name, `${V0.on} of ${V0.homes}`], [V1.name, `${V1.on} of ${V1.homes}`], [V2.name, `${d.valleyOn} of ${V2.homes}`]]; } },
  population: { text: "Những người mà mô hình sẽ phục vụ: số lượng bằng nhau của nhóm A (hình tròn) và nhóm B (hình vuông).", facts: () => [["nhóm A", `${M.POP.a}`], ["nhóm B", `${M.POP.b}`], ["tỉ lệ B", pc(M.POP_B)]] },
  training: { text: "Dữ liệu mà mô hình học từ đó: được thu thập không đều, nên nhóm B bị thiếu đại diện. Thiên kiến nằm trong dữ liệu.", facts: () => [["nhóm A", `${M.TRAIN.a}`], ["nhóm B", `${M.TRAIN.b}`], ["tỉ lệ B", pc(M.TRAIN_B)]] },
  model: { text: "Mô hình chỉ biết những gì dữ liệu huấn luyện cho nó thấy. Không có gì trong mã của nó nêu tên nhóm nào.", facts: () => [["được huấn luyện trên", `${M.TRAIN.a + M.TRAIN.b} examples`]] },
  outputs: { text: `Mô hình được kiểm tra trên ${M.TEST.n} người mới từ mỗi nhóm: xanh là đúng, đỏ là sai.`, facts: () => [["nhóm A đúng", `${M.TEST.a} of ${M.TEST.n}`], ["nhóm B đúng", `${M.TEST.b} of ${M.TEST.n}`]] },
  crowdfloor: { text: "Các tình nguyện viên với điện thoại của riêng họ: những nhà khoa học công dân, phần lớn không phải nhà khoa học.", facts: () => [['volunteers', `${C.devices}`], ["báo cáo mỗi người", `${C.each}`]] },
  project: { text: "Dự án thu thập mọi báo cáo qua Internet: huy động cộng đồng (crowdsourcing).", facts: s => [["báo cáo đã nhận", `${M.crowdCount(M.U(s, 'crowd'))} of ${M.CROWD_TOTAL}`]] },
  reports: { text: "Một báo cáo: một đóng góp nhỏ về dữ liệu, gửi từ thiết bị riêng của tình nguyện viên.", facts: () => [['total', `${C.devices} × ${C.each} = ${M.CROWD_TOTAL}`]] },
  original: { text: "Tác phẩm gốc, kèm tên người tạo ra nó: quyền sở hữu trí tuệ của người tạo ra.", facts: () => [['owner', "người tạo ra nó"]] },
  copies: { text: "Bản sao số hoàn hảo và gần như miễn phí. Bản sao giữ tên người tạo ra là có trích dẫn; bản sao được nhận là của người khác thì là đạo văn.", facts: s => [['copies', `${M.COPIES}`], ['plagiarized', M.stripAt(M.U(s, 'ip')) > 0.5 ? `copy ${M.PLAGIARIZED + 1}` : "chưa có"]] },
  pedestals: { text: "Ba cách hợp pháp để dùng tài liệu do người khác tạo ra. Mỗi cách vẫn cần có trích dẫn.", facts: () => [['ways', "Creative Commons, mã nguồn mở, truy cập mở"]] },
  cc: { text: "Giấy phép Creative Commons: một giấy phép bản quyền công khai cho phép người khác chia sẻ, sử dụng và phát triển tiếp từ tác phẩm.", facts: s => [["được phát triển tiếp", `${M.licAt(M.U(s, 'lic')).build} times`]] },
  opensource: { text: "Mã nguồn mở: một chương trình được cung cấp tự do, có thể được phân phối lại và chỉnh sửa.", facts: () => [['may', "dùng, chỉnh sửa, phân phối lại"]] },
  openaccess: { text: "Truy cập mở: nghiên cứu trực tuyến, không bị hạn chế truy cập và ít bị hạn chế sử dụng.", facts: () => [['readers', 'anyone']] },
  device: { text: "Một cảm biến gia đình giả định luôn bật: một thiết bị thu thập dữ liệu bằng cách theo dõi liên tục các hoạt động.", facts: () => [["một lần đọc mỗi", `${M.MON.every} s`]] },
  house: { text: "Ngôi nhà mà cảm biến theo dõi. Các số đọc được gửi ra khỏi đó.", facts: () => [["số đọc được gửi đi", "mỗi giây"]] },
  server: { text: "Nơi các số đọc được lưu giữ, bên ngoài ngôi nhà, bởi một công ty mà mọi người có thể không bao giờ làm việc trực tiếp.", facts: () => [['stores', "mỗi số đọc"]] },
  log: { text: "Mọi số đọc đều được lưu. Riêng lẻ thì nhỏ, nhưng gộp lại chúng mô tả những người trong nhà từng giờ một.", facts: () => [["một giờ", n0(M.PER_HOUR)], ["một ngày", n0(M.PER_DAY)]] },
  town: { text: `Một thị trấn giả định có ${M.TOWN} người. Màu xám: đã bị loại bởi dữ liệu cho đến nay.`, facts: s => [["vẫn khớp", `${M.LEFT[M.clueCount(M.U(s, 'pii'))]}`]] },
  identified: { text: "Một người duy nhất khớp với mọi mẩu dữ liệu. Không mẩu nào riêng lẻ nêu tên họ.", facts: () => [['from', `${M.TOWN} people`], ["mẩu dữ liệu", `${M.CLUES.length}`]] },
  clues: { text: "Các mẩu dữ liệu riêng biệt, mỗi mẩu từ một nguồn khác nhau, được tổng hợp lại.", facts: () => M.CLUES.map((c, j) => [c.what, `÷ ${c.keep} → ${M.LEFT[j + 1]}`]) },
  path: { text: "Con đường tới một tài khoản được bảo vệ, qua mọi lớp xác thực.", facts: () => [['layers', `${M.LAYERS.length}`]] },
  account: { text: "Tài khoản: chỉ mở ra sau khi có bằng chứng từ mọi lớp.", facts: s => [['owner', M.authAt(M.U(s, 'auth')).own > 3.9 ? 'in' : "trên đường đi"]] },
  layers: { text: "Xác thực đa yếu tố: điều bạn biết, điều bạn có, đặc điểm của chính bạn. Mỗi lớp phải bị phá riêng.", facts: () => M.LAYERS.map(l => [l.cat, `${l.what}: ${l.eg}`]) },
  owner: { text: "Chủ tài khoản có đủ mọi yếu tố: mật khẩu, điện thoại, vân tay.", facts: () => [['factors', `${M.LAYERS.length} of ${M.LAYERS.length}`]] },
  attacker: { text: "Kẻ tấn công có mật khẩu bị đánh cắp: qua được lớp thứ nhất, bị chặn ở lớp thứ hai.", facts: () => [['factors', `1 trong ${M.LAYERS.length}`]] },
  shelf: { text: "Năm chương trình hợp pháp trên một máy tính.", facts: s => [["đang bị nhiễm", `${M.infectedAt(M.U(s, 'mal')).filter(Boolean).length}`]] },
  flaws: { text: "Mọi hệ thống thực tế đều có lỗi hoặc sai sót thiết kế có thể bị khai thác. Các bản cập nhật sửa chúng.", facts: () => [["được sửa bởi", "các bản cập nhật phần mềm thường xuyên"]] },
  virus: { text: "Một vi-rút: tự sao chép, giành quyền truy cập trái phép, bám vào các chương trình hợp pháp và tự chạy.", facts: s => [["chương trình bị nhiễm", `${M.infectedAt(M.U(s, 'mal')).filter(Boolean).length} of ${M.PROGS.length}`]] },
  download: { text: "Một bản tải xuống miễn phí không đáng tin: cách phổ biến để phần mềm độc hại xâm nhập.", facts: () => [['brought', "một vi-rút"]] },
  scanner: { text: "Phần mềm quét vi-rút và phần mềm độc hại: tìm ra các ổ nhiễm và loại bỏ chúng.", facts: () => [["bảo vệ khỏi", 'infection']] },
  laptop: { text: "Một máy tính xách tay tham gia vào thứ trông như Wi-Fi của quán cà phê.", facts: () => [['joined', `“${M.NET.name}”`]] },
  rogue: { text: "Điểm truy cập giả mạo: một điểm truy cập không dây cho phép truy cập trái phép. Mọi thứ gửi qua nó đều có thể bị chặn, phân tích và sửa đổi.", facts: () => [["tên hiển thị", `“${M.NET.name}”`]] },
  realap: { text: "Điểm truy cập thật của quán cà phê, có cùng tên.", facts: () => [['name', `“${M.NET.name}”`]] },
  packets: { text: "Dữ liệu đang truyền qua mạng công cộng. Nếu không được mã hoá, nó có thể bị đọc và sửa đổi trên đường đi.", facts: () => [["gói tin mỗi vòng", `${M.NET.packets}`]] },
};
