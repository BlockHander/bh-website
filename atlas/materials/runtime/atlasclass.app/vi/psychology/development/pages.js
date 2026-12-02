// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; curves marked schematic or illustrative are said to be so.
import * as M from './model.js';
import { ST } from './world.js';

const P = M.PIAGET, PN = M.PRENATAL, L = M.LANG, S = M.SCHED;
const ages = p => p.to ? `${p.from}–${p.to}` : `từ ${p.from} trở lên`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const walk = M.MOTOR.at(-1);

export const PAGES = [
  {
    kicker: "Chương 3", title: "Phát triển và học tập", sub: "con người thay đổi ra sao suốt đời, và trải nghiệm thay đổi hành vi thế nào",
    body: `
      <p class="lede">Trẻ sơ sinh chưa thể tự giữ đầu thẳng. Hai mươi năm sau, cũng con người ấy suy luận về các giả thuyết, đi làm và giữ gìn tình bạn. Chương này hỏi điều đó xảy ra như thế nào, và trải nghiệm định hình hành vi ở mọi lứa tuổi ra sao.</p>
      <p>Hình đặt ra câu hỏi cổ xưa nhất của ngành. Đứa trẻ phát triển như một con dốc dâng lên, mỗi ngày một chút (xanh dương), hay như một cầu thang, có những đoạn bằng phẳng và những bước nhảy đột ngột (đỏ)? Hãy xem cùng một đứa trẻ leo cả hai.</p>
      <p>Nửa đầu chương theo dõi <b>sự phát triển</b> suốt đời: các phương pháp nhà nghiên cứu dùng, sự lớn lên về thể chất từ lúc thụ thai đến tuổi già, giới, tư duy, ngôn ngữ và đời sống xã hội, cảm xúc. Nửa sau chuyển sang <b>học tập</b>: điều kiện hóa cổ điển, điều kiện hóa thao tác, và học bằng cách quan sát và bằng suy nghĩ.</p>
      <p>Đề thi AP dành cho đơn vị này 15–25% trọng số. Hãy chuẩn bị cho những tình huống bạn chưa gặp: gọi tên giai đoạn, kiểu gắn bó, kích thích có điều kiện hoặc lịch trình củng cố mà tình huống thể hiện, và nhận ra thiết kế nghiên cứu cùng điểm yếu của nó.</p>`,
    cam: { target: [ST.stairs - 0.2, 0.6, 0], az: -8, el: 8, dist: 32 }, lit: 'stages', look: {}, scene: 'stairs',
    fig: "Con dốc hay cầu thang?",
  },
  {
    kicker: '3.1', title: "Các chủ đề trong tâm lý học phát triển", sub: "bẩm sinh và nuôi dưỡng, liên tục và theo giai đoạn, ổn định và thay đổi",
    body: `
      <p class="lede"><b>Tâm lý học phát triển</b> nghiên cứu sự thay đổi về thể chất, nhận thức và xã hội suốt đời, từ lúc thụ thai đến khi chết. Ba cuộc tranh luận xuyên suốt ngành này.</p>
      <ul>
        <li><b>Bẩm sinh và nuôi dưỡng.</b> Gen (bẩm sinh) và trải nghiệm (nuôi dưỡng) đóng góp bao nhiêu? Câu trả lời hiện đại là chúng tương tác: gen đặt ra một phạm vi và trải nghiệm hoạt động trong phạm vi đó, và trải nghiệm thậm chí có thể thay đổi cách gen được biểu hiện (di truyền biểu sinh).</li>
        <li><b>Liên tục và theo giai đoạn (không liên tục).</b> Phát triển là một quá trình dần dần, liên tục (con dốc xanh dương), hay một chuỗi các giai đoạn riêng biệt, mỗi giai đoạn khác về chất so với giai đoạn trước (cầu thang đỏ)? Các nhà lý thuyết giai đoạn như Piaget và Erikson ủng hộ các bậc thang; những nhà nghiên cứu nhấn mạnh học tập và trải nghiệm thấy một lộ trình mượt mà hơn.</li>
        <li><b>Ổn định và thay đổi.</b> Các đặc điểm có duy trì từ thời sơ sinh đến tuổi già không, hay con người thay đổi? Khí chất cho thấy sự ổn định thực sự, còn phần lớn tính cách và phong cách xã hội thì thay đổi, nhất là ở tuổi vị thành niên và đầu tuổi trưởng thành.</li>
      </ul>
      <p>Trong hình, các bậc của cầu thang là bốn giai đoạn của Piaget ở những độ tuổi thường gặp: ${P.map(p => `${p.name.toLowerCase()} (${ages(p)})`).join(', ')}.</p>
      <p>Hầu hết các nhà nghiên cứu giữ lập trường dung hòa ở cả ba vấn đề: sự phát triển có những bước chuyển kiểu giai đoạn trên một nền liên tục, được tạo nên bởi cả bẩm sinh lẫn nuôi dưỡng, với cả phần ổn định lẫn phần thay đổi.</p>`,
    cam: { target: [ST.stairs - 0.2, 0.4, 0], az: 10, el: 6, dist: 31 }, lit: 'ramp', look: {}, scene: 'stairs',
    fig: "Liên tục và theo giai đoạn",
  },
  {
    kicker: '3.1', title: "Phương pháp: cắt ngang và nghiên cứu dọc", sub: "so sánh các độ tuổi tại một thời điểm, hoặc theo dõi một nhóm qua thời gian",
    body: `
      <p class="lede">Để tìm hiểu con người thay đổi theo tuổi như thế nào, nhà nghiên cứu có thể so sánh những người ở các độ tuổi khác nhau ngay lúc này, hoặc theo dõi chính những người đó khi họ già đi.</p>
      <ul>
        <li>Một <b>nghiên cứu cắt ngang</b> kiểm tra những người ở các độ tuổi khác nhau cùng một lúc (đỏ: các độ tuổi ${M.METH.ages.join(', ')}, tất cả trong năm ${M.METH.year}). Nó nhanh và rẻ. Nhưng mỗi nhóm tuổi cũng là một <b>thế hệ sinh cùng thời</b> khác nhau, lớn lên trong một thời đại khác với nền giáo dục, dinh dưỡng và công nghệ khác, nên khác biệt giữa các độ tuổi có thể là một <b>hiệu ứng thế hệ</b> chứ không phải hiệu ứng của lão hóa.</li>
        <li>Một <b>nghiên cứu dọc</b> theo dõi một nhóm qua thời gian, kiểm tra cùng những người đó hết lần này đến lần khác (xanh dương: một thế hệ, sinh năm ${M.METH.born}, kiểm tra vào các năm ${M.METH.tests.join(', ')}). Nó cho thấy sự thay đổi thực sự trong từng cá nhân. Nhưng nó mất nhiều năm, tốn kém, và người tham gia bỏ cuộc (<b>sự rút lui</b>); những người còn lại có thể khác với những người rời đi.</li>
      </ul>
      <p>Hai thiết kế có thể mâu thuẫn nhau. Các nghiên cứu cắt ngang về trí thông minh từng cho thấy sự suy giảm mạnh sau đầu tuổi trưởng thành; các nghiên cứu dọc về cùng những năng lực đó lại thấy sự suy giảm đến muộn hơn nhiều và nhỏ hơn, vì các nhóm lớn tuổi trong nghiên cứu cắt ngang ít được học hành hơn (trang 3.4).</p>
      <p>Cả hai thường là <b>nghiên cứu tương quan</b>: tuổi không thể được gán ngẫu nhiên, nên không thiết kế nào tự nó chứng minh được tuổi gây ra một thay đổi.</p>`,
    cam: { target: [ST.methods - 0.6, 0.4, 0], az: -5, el: 5, dist: 31 }, lit: 'cross', look: {}, scene: 'methods',
    fig: "Một năm, hay một thế hệ",
  },
  {
    kicker: '3.2', title: "Phát triển trước sinh và trẻ sơ sinh", sub: "chất gây quái thai và thời điểm; phản xạ; vách đá thị giác",
    body: `
      <p class="lede">Sự phát triển bắt đầu từ lúc thụ thai, khi tinh trùng thụ tinh với trứng. Hình minh họa chạy qua ${M.TERM} tuần cho đến lúc sinh (khoảng 40 tuần tính từ kỳ kinh cuối, theo cách bác sĩ tính). Những gì tác động đến đứa trẻ đang phát triển, và vào lúc nào, có thể định hình nó suốt đời.</p>
      <p><b>Chất gây quái thai</b> là những tác nhân, như rượu, nicotine, một số thuốc và ma túy, và một số virus, có thể đến với thai nhi qua <b>nhau thai</b> và gây hại. Bệnh của người mẹ, đột biến gen và hormone cũng có thể thay đổi tiến trình phát triển trước sinh.</p>
      <p>Mức độ tổn hại phụ thuộc vào liều lượng và <b>thời điểm</b>. Mỗi cơ quan có một giai đoạn tới hạn, là những tuần nó hình thành, và hầu hết các cơ quan chính hình thành trong khoảng tuần ${PN[1].from} đến tuần ${PN[1].to} sau thụ thai (màu đỏ): phơi nhiễm lúc đó dễ gây ra các dị tật cấu trúc lớn nhất. Phơi nhiễm muộn hơn chủ yếu ảnh hưởng đến sự tăng trưởng và chức năng, đặc biệt của não, vốn tiếp tục phát triển suốt thai kỳ và sau khi sinh. Uống nhiều rượu khi mang thai có thể gây <b>hội chứng rượu bào thai</b>: đầu nhỏ, nét mặt đặc trưng và các vấn đề lâu dài về trí tuệ và hành vi.</p>
      <p>Trẻ sơ sinh chào đời với các <b>phản xạ</b>, những đáp ứng tự động không học mà giúp chúng sống sót:</p>
      <ul>
        <li><b>phản xạ tìm vú</b>: chạm vào má, em bé quay về phía bị chạm và mở miệng;</li>
        <li><b>phản xạ mút</b>: bất cứ thứ gì đặt vào miệng đều được mút;</li>
        <li><b>phản xạ nắm</b>: các ngón tay khép lại quanh vật đặt vào lòng bàn tay;</li>
        <li><b>phản xạ Moro (giật mình)</b>: khi đột nhiên mất điểm tựa hoặc nghe tiếng động lớn, hai tay dang ra rồi thu vào.</li>
      </ul>
      <p>Trẻ sơ sinh cũng thích khuôn mặt, giọng nói và mùi của mẹ. Các nhà nghiên cứu tìm hiểu trẻ sơ sinh có thể tri giác những gì thông qua <b>sự quen dần</b> (habituation): em bé nhìn một kích thích lặp lại ngày càng ít, rồi nhìn lâu hơn vào một kích thích mà nó nhận ra là mới.</p>
      <p>Tri giác chiều sâu xuất hiện sớm. Trong thí nghiệm <b>vách đá thị giác</b> của Eleanor Gibson và Richard Walk (1960), một chiếc bàn mặt kính, một bên ngay dưới mặt kính có bề mặt hoa văn còn bên kia là khoảng rơi sâu, gần như tất cả trẻ biết bò (6 đến 14 tháng tuổi) đều không chịu bò sang ‘vách đá’, kể cả khi mẹ gọi. Thiết bị này cũng là một cách mới để kiểm tra những trẻ còn quá nhỏ chưa biết nói.</p>`,
    cam: { target: [ST.prenatal - 0.2, 0.6, 0], az: -6, el: 6, dist: 30 }, lit: 'periods', look: {}, scene: 'prenatal',
    fig: "Thời điểm quan trọng",
  },
  {
    kicker: '3.2', title: "Phát triển vận động và sự trưởng thành sinh học", sub: "cùng trình tự, thời điểm khác nhau; các giai đoạn nhạy cảm",
    body: `
      <p class="lede">Em bé ngồi trước khi đứng và đứng trước khi đi. Thứ tự này phần lớn do <b>sự trưởng thành</b> (maturation) quyết định, tức là các quá trình tăng trưởng sinh học diễn ra theo một lịch trình di truyền; trải nghiệm chủ yếu chỉ làm nó nhanh hay chậm hơn.</p>
      <p>Hình minh họa các khoảng thời gian của Tổ chức Y tế Thế giới cho sáu cột mốc ở trẻ khỏe mạnh đến từ sáu quốc gia (Brazil, Ghana, Ấn Độ, Na Uy, Oman và Hoa Kỳ). Mỗi thanh chạy từ bách phân vị thứ 1 đến thứ 99: chẳng hạn, tự đi được từ ${walk.from} đến ${walk.to} tháng.</p>
      ${tbl(['milestone', "khoảng thời gian (tháng)"], M.MOTOR.map(m => [m.name, `${m.from}–${m.to}`]))}
      <p>Có hai bài học. <b>Trình tự</b> gần như giống nhau ở mọi nơi, nhưng <b>thời điểm</b> khác nhau rất nhiều giữa các trẻ bình thường: một em bé đi lúc ${Math.ceil(walk.from)} tháng và một em bé đi lúc ${Math.floor(walk.to)} tháng đều là điển hình. Và các khoảng thời gian chồng lên nhau, nên trình tự là một xu hướng chứ không phải quy luật: có những trẻ chưa bao giờ bò bằng tay và đầu gối.</p>
      <p>Những kỹ năng phụ thuộc vào sự tăng trưởng của não không thể được thúc đẩy nhiều bằng luyện tập trước khi hệ thần kinh sẵn sàng. Não phát triển bằng cách hình thành các kết nối và <b>tỉa bớt</b> (pruning) những kết nối không được dùng.</p>
      <p><b>Giai đoạn tới hạn</b> (critical period) là khoảng thời gian đầu đời mà một số trải nghiệm phải xảy ra thì sự phát triển mới bình thường (thuật ngữ này được dùng chặt chẽ nhất cho động vật: trong <b>sự khắc ghi</b> (imprinting), một số loài chim mới nở, như ngỗng con, gắn bó với vật chuyển động đầu tiên chúng thấy, trang 3.6). <b>Giai đoạn nhạy cảm</b> (sensitive period) là khoảng thời gian sự phát triển đặc biệt nhạy với trải nghiệm, nhưng sau đó không bị đóng lại, như trong việc học ngôn ngữ (trang 3.5).</p>`,
    cam: { target: [ST.motor - 0.8, 0.4, 0], az: -4, el: 5, dist: 31 }, lit: 'passed', look: {}, scene: 'motor',
    fig: "Cùng thứ tự, khác thời điểm",
  },
  {
    kicker: '3.2', title: "Tuổi vị thành niên và tuổi trưởng thành", sub: "dậy thì, bộ não tuổi teen, và lão hóa",
    body: `
      <p class="lede"><b>Tuổi vị thành niên</b> kéo dài từ dậy thì đến khi tự lập. <b>Dậy thì</b> là giai đoạn trưởng thành về giới tính, do một đợt hormone dâng cao thúc đẩy.</p>
      <ul>
        <li>Dậy thì mang đến <b>đợt tăng trưởng vọt tuổi vị thành niên</b>, tăng nhanh chiều cao và cân nặng, bắt đầu sớm hơn khoảng hai năm ở con gái (khoảng 11 tuổi) so với con trai (khoảng 13 tuổi).</li>
        <li><b>Đặc điểm sinh dục nguyên phát</b> là các cơ quan sinh sản và cơ quan sinh dục ngoài, phát triển mạnh mẽ.</li>
        <li><b>Đặc điểm sinh dục thứ phát</b> là các đặc điểm không liên quan đến sinh sản: ngực nở và hông rộng ở con gái, râu và giọng trầm ở con trai, lông mu và lông nách ở cả hai.</li>
        <li>Các cột mốc là <b>lần có kinh đầu tiên</b> (menarche) và <b>lần xuất tinh đầu tiên</b> (spermarche). Dậy thì sớm hay muộn có thể quan trọng về mặt xã hội: lệch nhịp với bạn bè đồng trang lứa mang lại rủi ro cho cả hai giới.</li>
      </ul>
      <p>Não của thiếu niên phát triển không đồng đều. <b>Hệ viền</b> (limbic), điều khiển cảm xúc và phản ứng với phần thưởng, trưởng thành sớm trong tuổi vị thành niên. <b>Vỏ não trước trán</b>, đảm nhận phán đoán, lập kế hoạch và kiểm soát xung động, tiếp tục phát triển đến tuổi giữa 20 khi các kết nối của nó được tỉa bớt và bọc myelin. Hình (sơ đồ, không phải số đo thực) cho thấy khoảng cách giữa hai phần này, một lý do khiến thiếu niên liều lĩnh hơn, nhất là khi ở giữa bạn bè.</p>
      <p>Ở tuổi trưởng thành, năng lực thể chất đạt đỉnh vào giữa tuổi 20 rồi giảm dần chậm: sức mạnh cơ, thời gian phản ứng, độ nhạy của các giác quan (thị giác, thính giác, khứu giác) và lưu lượng tim. Khoảng tuổi 50, phụ nữ đến <b>mãn kinh</b>, là lúc hết kinh nguyệt; khả năng sinh sản của nam giới suy giảm dần dần hơn. Tập thể dục làm chậm phần lớn sự suy giảm và cũng hỗ trợ não bộ.</p>`,
    cam: { target: [ST.brain - 0.2, 0.4, 0], az: -5, el: 5, dist: 30 }, lit: 'pfc', look: {}, scene: 'brain',
    fig: "Chân ga có trước phanh",
  },
  {
    kicker: '3.3', title: "Giới và xu hướng tính dục", sub: "giới tính sinh học, giới, vai trò giới; nghiên cứu cho thấy gì về xu hướng tính dục",
    body: `
      <p class="lede">Các nhà tâm lý học phân biệt <b>giới tính sinh học</b>, những đặc điểm chịu ảnh hưởng sinh học để xác định một người là nam, nữ hay liên giới tính, với <b>giới</b>, những đặc điểm chịu ảnh hưởng xã hội mà qua đó con người định nghĩa nam và nữ.</p>
      <ul>
        <li><b>Vai trò giới</b> là những kỳ vọng của một nền văn hóa về cách nam và nữ nên hành xử. Chúng khác nhau giữa các nền văn hóa và thay đổi theo thời gian.</li>
        <li><b>Bản dạng giới</b> là cảm nhận của chính một người về việc mình là nam, nữ, không phải cả hai hoặc là sự kết hợp nào đó. Bản dạng giới của một người <b>chuyển giới</b> khác với giới tính được gán lúc sinh.</li>
        <li><b>Định hình theo giới</b> là tiếp thu một vai trò nam tính hoặc nữ tính truyền thống. <b>Lưỡng tính tâm lý</b> là thể hiện cả những đặc điểm nam tính lẫn nữ tính truyền thống.</li>
      </ul>
      <p>Hình cho thấy ba nguồn góp phần hình thành bản dạng giới. <b>Sinh học</b>: nhiễm sắc thể và hormone, trước khi sinh và lúc dậy thì. <b>Thuyết học tập xã hội</b>: trẻ bắt chước các hình mẫu và được thưởng hoặc bị phạt vì hành vi theo khuôn mẫu giới. <b>Thuyết lược đồ giới</b>: trẻ tự xây dựng các khái niệm (lược đồ) về việc con trai và con gái làm gì, rồi tổ chức nhận thức và hành vi của mình xoay quanh chúng.</p>
      <p><b>Xu hướng tính dục</b> là sự hấp dẫn tình dục bền vững đối với người cùng giới, khác giới hoặc cả hai. Nghiên cứu không tìm thấy bằng chứng cho thấy nó do cách nuôi dạy hay trải nghiệm thời thơ ấu gây ra, và nó không dễ thay đổi theo lựa chọn. Các nghiên cứu về sinh đôi cho thấy ảnh hưởng của di truyền (sinh đôi cùng trứng giống nhau hơn về xu hướng so với sinh đôi khác trứng, dù còn xa mới giống hệt), và sự khác biệt trong mức tiếp xúc hormone trước sinh có liên quan đến nó. Một phát hiện được lặp lại là <b>hiệu ứng thứ tự sinh của anh em trai</b>: đàn ông có nhiều anh trai hơn có xác suất đồng tính cao hơn đôi chút.</p>`,
    cam: { target: [ST.gender, 2.6, 0], az: -8, el: 16, dist: 38 }, lit: 'identity', look: {}, scene: 'gender',
    fig: "Ba nguồn của giới",
  },
  {
    kicker: '3.4', title: "Các giai đoạn phát triển nhận thức của Piaget", sub: "lược đồ, đồng hóa và điều tiết, bốn giai đoạn",
    body: `
      <p class="lede">Jean Piaget quan sát trẻ em trả lời sai các câu hỏi và nhận thấy rằng những trẻ cùng tuổi mắc cùng những lỗi. Ông kết luận rằng trẻ em không phải là người lớn thu nhỏ với ít kiến thức hơn: chúng suy nghĩ theo những cách khác nhau về chất.</p>
      <p>Trẻ xây dựng các <b>lược đồ</b> (schema), những khung tinh thần tổ chức trải nghiệm (một lược đồ cho ‘con chó’, cho ‘việc rót’). Trải nghiệm mới được xử lý theo hai cách:</p>
      <ul>
        <li><b>Đồng hóa</b> (assimilation): diễn giải điều mới theo một lược đồ sẵn có (một em bé gọi con bò là ‘cún’).</li>
        <li><b>Điều ứng</b> (accommodation): thay đổi lược đồ cho phù hợp với thông tin mới (biết rằng con vật bốn chân kêu ‘ò’ là một con khác).</li>
      </ul>
      ${tbl(['stage', "độ tuổi (năm)", 'hallmarks'], P.map(p => [p.name, ages(p), p.mark]))}
      <ul>
        <li><b>Cảm giác – vận động</b>: trẻ sơ sinh biết thế giới qua nhìn, chạm và ngậm. Đến khoảng 8 tháng, chúng phát triển <b>sự trường tồn của đối tượng</b>, nhận thức rằng mọi vật vẫn tồn tại khi khuất tầm nhìn: chúng tìm dưới tấm chăn (bước đầu tiên của hình). <b>Nỗi sợ người lạ</b> xuất hiện cùng khoảng thời gian đó.</li>
        <li><b>Tiền thao tác</b>: trẻ dùng từ ngữ và hình ảnh để biểu thị sự vật (<b>tư duy biểu tượng</b>, <b>trò chơi giả vờ</b>) nhưng chưa thể thực hiện các thao tác trí óc: chúng thiếu sự bảo toàn và tính thuận nghịch, <b>lấy mình làm trung tâm</b>, và có <b>thuyết vạn vật hữu linh</b> (animism), niềm tin rằng đồ vật còn sống và có cảm xúc (‘mặt trăng đang đi theo con’).</li>
        <li><b>Thao tác cụ thể</b>: trẻ suy luận logic về các sự việc cụ thể, hiểu <b>sự bảo toàn</b> và các phép biến đổi toán học đơn giản (nếu 8 + 4 = 12 thì 12 − 4 = 8).</li>
        <li><b>Thao tác hình thức</b>: thanh thiếu niên suy luận trừu tượng và giả thuyết: ‘nếu thế này thì sẽ thế kia’, kể cả về những tình huống chỉ tưởng tượng. Piaget cho rằng không phải ai cũng đạt đến giai đoạn này.</li>
      </ul>
      <p>Các nghiên cứu sau này phát hiện rằng trẻ đạt một số khả năng sớm hơn Piaget nghĩ, và sự phát triển liên tục hơn các giai đoạn của ông gợi ý. Trình tự của ông, và quan điểm của ông về đứa trẻ như một người chủ động xây dựng sự hiểu biết, vẫn đứng vững.</p>`,
    cam: { target: [ST.piaget, 2.6, 0], az: -10, el: 12, dist: 38 }, lit: 'climber', look: {}, scene: 'piaget',
    fig: "Bốn giai đoạn theo thứ tự",
  },
  {
    kicker: '3.4', title: "Bảo toàn và tự kỷ trung tâm", sub: "trí óc tiền thao tác, và thuyết tâm trí",
    body: `
      <p class="lede"><b>Bảo toàn</b> là nguyên lý rằng số lượng không đổi dù hình dạng thay đổi. Trẻ tiền thao tác chưa có nguyên lý này.</p>
      <p>Trong nhiệm vụ nổi tiếng nhất của Piaget (hình), một đứa trẻ đồng ý rằng hai cốc thấp, rộng đựng cùng lượng nước. Một cốc được rót sang một cốc cao, hẹp, nơi nước dâng cao gấp ${M.CONS_RATIO} lần. Khi được hỏi cốc nào nhiều hơn, trẻ tiền thao tác (khoảng 2–7 tuổi) chỉ vào cốc cao: trẻ tập trung vào một đặc điểm, chiều cao, và không thể đảo ngược việc rót trong đầu. Trẻ ở giai đoạn thao tác cụ thể nói rằng hai cốc bằng nhau: ‘bạn chỉ rót sang thôi mà.’ Điều này cũng đúng với số lượng (một hàng đồng xu được trải ra), khối lượng (một cục đất sét được lăn thành que) và chiều dài.</p>
      <p><b>Tự kỷ trung tâm</b>: trẻ tiền thao tác khó đặt mình vào góc nhìn của người khác. Trong nhiệm vụ ba ngọn núi của Piaget, trẻ được hỏi một con búp bê ở phía bên kia mô hình núi nhìn thấy gì thì mô tả góc nhìn của chính mình. Một đứa trẻ che mắt lại và nói ‘bạn không thấy mình đâu’ cũng tự kỷ trung tâm theo cách ấy.</p>
      <p><b>Thuyết tâm trí</b> là sự hiểu biết rằng người khác có suy nghĩ, niềm tin và cảm xúc riêng, có thể khác với của mình và khác với thực tế. Nó phát triển trong những năm mẫu giáo. Trong một <b>nhiệm vụ niềm tin sai</b>, trẻ thấy một món đồ chơi bị dời đi khi con rối không có mặt trong phòng. Khi được hỏi con rối sẽ tìm ở đâu, hầu hết trẻ 3 tuổi nói ‘ở chỗ món đồ chơi đang nằm bây giờ’; đến khoảng 4 hoặc 5 tuổi, hầu hết trẻ nói ‘ở chỗ con rối để lại’. Khó khăn về thuyết tâm trí là một đặc điểm liên quan đến rối loạn phổ tự kỷ.</p>`,
    cam: { target: [ST.conserve - 0.4, 2.6, 0], az: -6, el: 10, dist: 32 }, lit: 'water', look: {}, scene: 'conserve',
    fig: "Cùng lượng nước, cốc cao hơn",
  },
  {
    kicker: '3.4', title: "Vygotsky và đứa trẻ xã hội", sub: "vùng phát triển gần nhất và giàn giáo",
    body: `
      <p class="lede">Nếu Piaget thấy đứa trẻ tự khám phá thế giới, thì Lev Vygotsky nhấn mạnh rằng tư duy phát triển qua tương tác xã hội với cha mẹ, thầy cô và những bạn bè giỏi hơn, và qua ngôn ngữ.</p>
      <ul>
        <li><b>Vùng phát triển gần nhất</b> (ZPD) là khoảng cách giữa những gì đứa trẻ làm được một mình (xanh dương, trong hình) và những gì trẻ làm được khi có hướng dẫn (đỏ). Vượt ra ngoài là những gì vẫn nằm ngoài tầm với, kể cả khi có giúp đỡ.</li>
        <li><b>Giàn giáo</b> là sự hỗ trợ mà một người giỏi hơn đưa ra trong vùng đó: gợi ý, làm mẫu, chia nhỏ một nhiệm vụ thành các bước. Khi năng lực của trẻ lớn lên, sự hỗ trợ được rút bớt. Trong hình, phần trẻ làm được một mình mở rộng ra ngoài, và vùng này dịch chuyển theo.</li>
        <li>Ngôn ngữ là trung tâm: lúc đầu trẻ dùng từ để hướng dẫn người khác, rồi tự nói với mình để làm nhiệm vụ (lời nói riêng), và cuối cùng suy nghĩ bằng lời nói thầm.</li>
      </ul>
      <p>Áp dụng vào lớp học: hãy dạy vừa quá khả năng tự làm của học sinh một chút. Một nhiệm vụ học sinh đã làm được thì dạy được rất ít; một nhiệm vụ quá xa tầm với, kể cả khi có giúp đỡ, thì không dạy được gì.</p>
      <p>Quan điểm của Vygotsky là <b>văn hóa - xã hội</b>: điều trẻ học, và cách trẻ học, phụ thuộc vào các công cụ và thực hành của nền văn hóa của chúng.</p>`,
    cam: { target: [ST.zpd, 0.4, 0], az: -10, el: 38, dist: 30 }, lit: 'zone', look: {}, scene: 'zpd',
    fig: "Một mình, có giúp đỡ, chưa làm được",
  },
  {
    kicker: '3.4', title: "Tư duy ở tuổi trưởng thành", sub: "trí tuệ linh hoạt và trí tuệ kết tinh; trí nhớ; rối loạn thần kinh nhận thức",
    body: `
      <p class="lede">Sự thay đổi nhận thức không dừng lại ở tuổi vị thành niên, và cũng không chỉ là suy giảm.</p>
      <ul>
        <li><b>Trí thông minh linh hoạt</b> (fluid), khả năng suy luận nhanh và trừu tượng, nhất là với các vấn đề mới, giảm dần từ đầu tuổi trưởng thành, và nhanh hơn ở tuổi già (màu đỏ, sơ đồ).</li>
        <li><b>Trí thông minh tích lũy</b> (crystallized), kiến thức tích lũy và các kỹ năng ngôn ngữ như vốn từ vựng, giữ ổn định hoặc tăng lên đến tuổi trưởng thành muộn (màu xanh lam, sơ đồ).</li>
      </ul>
      <p>Thiết kế nghiên cứu rất quan trọng ở đây (trang 3.1). Các nghiên cứu cắt ngang so sánh người già và người trẻ từ các thế hệ khác nhau, và các thế hệ già hơn được học ít hơn; chúng đã phóng đại sự suy giảm. Các nghiên cứu theo chiều dọc, theo dõi cùng những người đó, thấy trí thông minh khá ổn định cho đến cuối đời. Chúng có thiên lệch riêng: những người còn lại để kiểm tra lại thường khỏe mạnh và sáng dạ hơn.</p>
      <p>Trí nhớ thay đổi có chọn lọc. Người lớn tuổi <b>nhớ lại</b> thông tin mới kém hơn người trẻ, nhất là tài liệu vô nghĩa, nhưng <b>nhận lại</b> vẫn tốt; trí nhớ triển vọng (nhớ để làm điều gì đó sau này) giữ tốt hơn khi có gợi ý. Người lớn tuổi cũng có xu hướng chú ý đến thông tin tích cực.</p>
      <p><b>Rối loạn thần kinh nhận thức</b> (trước đây là sa sút trí tuệ) không phải là sự lão hóa bình thường. <b>Bệnh Alzheimer</b>, nguyên nhân phổ biến nhất, phá hủy các nơron, kể cả những nơron tạo ra acetylcholine, và bào mòn trí nhớ, rồi đến suy luận, rồi đến khả năng tự chăm sóc bản thân. Vận động thể chất và hoạt động trí óc, xã hội gắn với sự lão hóa nhận thức tốt hơn.</p>`,
    cam: { target: [ST.fluid - 0.2, 0.4, 0], az: -5, el: 5, dist: 30 }, lit: 'fluidline', look: {}, scene: 'fluid',
    fig: "Linh hoạt giảm, kết tinh giữ vững",
  },
  {
    kicker: '3.5', title: "Giao tiếp và phát triển ngôn ngữ", sub: "các thành tố, các cột mốc, và cách trẻ tiếp thu ngôn ngữ",
    body: `
      <p class="lede">Ngôn ngữ có bốn lớp. <b>Âm vị</b> là đơn vị âm thanh phân biệt nhỏ nhất (các âm của <i>c</i>, <i>a</i> và <i>t</i> trong ‘cat’). <b>Hình vị</b> là đơn vị nhỏ nhất mang nghĩa: ‘cats’ có hai hình vị (cat và -s số nhiều). <b>Ngữ pháp</b> là hệ thống quy tắc dùng một ngôn ngữ: gồm <b>ngữ nghĩa</b> (rút ra nghĩa từ hình vị, từ và câu) và <b>cú pháp</b> (các quy tắc sắp xếp từ thành câu).</p>
      ${tbl(['stage', "độ tuổi điển hình", 'example'], L.map(l => [l.name, l.key === 'more' ? `sau khoảng ${l.at / 12 | 0} tuổi` : `khoảng ${l.at} tháng`, `‘${l.ex}’: ${l.text}`]))}
      <p>Từ khoảng 2 tháng, em bé <b>gù gù</b> (coo), tạo ra những âm giống nguyên âm như ‘u’ và ‘a’. Từ khoảng ${L[0].at} tháng, chúng <b>bập bẹ</b> các âm tiết với âm của nhiều ngôn ngữ; trong vài tháng, tiếng bập bẹ thu hẹp về các âm vị của ngôn ngữ chúng nghe. Từ ngữ xuất hiện từng từ một (thường là <b>câu một từ</b>: ‘Cún!’ nghĩa là ‘nhìn con chó kìa’), rồi theo cặp thành <b>lời nói kiểu điện tín</b>, rồi thành câu. Trước và song song với lời nói, em bé giao tiếp bằng cử chỉ, như chỉ tay. Ngữ pháp thời kỳ đầu cho thấy <b>sự khái quát hóa quá mức</b> (overgeneralization): đứa trẻ nói ‘I goed’ hay ‘two mouses’ đang áp dụng một quy tắc chứ không phải bắt chước.</p>
      <p>Làm sao trẻ học nhanh đến thế? <b>B. F. Skinner</b> cho rằng ngôn ngữ được học qua liên tưởng, bắt chước và củng cố. <b>Noam Chomsky</b> lập luận rằng trẻ sinh ra đã sẵn sàng cho ngôn ngữ, một <b>ngữ pháp phổ quát</b> (trước đây gọi là cơ chế tiếp thu ngôn ngữ): chúng tiếp nhận từ vựng và quy tắc riêng của bất cứ ngôn ngữ nào bao quanh mình. Sự khái quát hóa quá mức ủng hộ Chomsky: không người lớn nào làm mẫu ‘goed’.</p>
      <p>Thời điểm là quan trọng. Trẻ tiếp xúc với một ngôn ngữ sớm học nó tốt nhất; những trẻ bị tước đoạt ngôn ngữ từ sớm, hoặc học ngôn ngữ thứ hai muộn, hiếm khi thành thạo ngữ pháp như người bản ngữ. Đây là một <b>giai đoạn nhạy cảm</b> đối với ngôn ngữ.</p>`,
    cam: { target: [ST.language - 0.2, 0.8, 0], az: -5, el: 6, dist: 30 }, lit: 'words', look: {}, scene: 'language',
    fig: "Âm thanh, rồi từ",
  },
  {
    kicker: '3.6', title: "Hệ sinh thái của một tuổi thơ", sub: "các hệ thống của Bronfenbrenner; phong cách nuôi dạy con",
    body: `
      <p class="lede"><b>Thuyết hệ thống sinh thái</b> của Urie Bronfenbrenner đặt đứa trẻ đang phát triển ở trung tâm của các hệ thống lồng nhau, mỗi hệ ảnh hưởng đến những hệ nằm bên trong nó.</p>
      ${tbl(['system', "nó là gì"], M.ECO.map(e => [e.name, e.ex]).concat([["Hệ thời gian", "sự thay đổi theo thời gian: ở trong đứa trẻ (lão hóa) và xung quanh đứa trẻ (một cuộc ly hôn, một cuộc chiến, công nghệ mới)"]]))}
      <p>Trong hình, một phụ huynh mất việc. Nơi làm việc nằm trong hệ ngoại vi của đứa trẻ: trẻ không bao giờ đến đó. Nhưng sự mất mát lan vào trong, qua áp lực và thu nhập của gia đình, đến đứa trẻ.</p>
      <p>Gia đình là hệ vi mô gần nhất, và Diana Baumrind mô tả các <b>phong cách nuôi dạy con</b> theo mức độ đòi hỏi và mức độ đáp ứng của cha mẹ. Bà đặt tên cho ba phong cách; Eleanor Maccoby và John Martin sau đó bổ sung phong cách thứ tư:</p>
      ${tbl(['style', 'demands', 'responsiveness', "trong thực tế"], [["Độc đoán", 'high', 'low', "‘Vì mẹ nói vậy’: quy tắc, vâng lời, ít giải thích"], ["Có uy quyền", 'high', 'high', "quy tắc chắc chắn nhưng được giải thích; thảo luận cởi mở; khuyến khích sự độc lập"], ["Nuông chiều", 'low', 'high', "ít quy tắc hay đòi hỏi; ấm áp và chiều chuộng"], ["Bỏ bê (không quan tâm)", 'low', 'low', "thờ ơ, thiếu chú ý; ít ấm áp hay kiểm soát"]])}
      <p>Cách nuôi dạy có uy quyền gắn liền với lòng tự trọng, tính tự lực và năng lực xã hội cao nhất. Đây là những tương quan: khí chất của trẻ định hình cách nuôi dạy mà trẻ nhận được, và các yếu tố khác (văn hóa, thu nhập) ảnh hưởng đến cả hai.</p>`,
    cam: { target: [ST.eco, 0.8, 0.8], az: -12, el: 32, dist: 34 }, lit: 'event', look: {}, scene: 'eco',
    fig: "Hệ thống trong hệ thống",
  },
  {
    kicker: '3.6', title: "Gắn bó", sub: "khắc ghi, an ủi qua tiếp xúc, tình huống lạ, khí chất",
    body: `
      <p class="lede"><b>Sự gắn bó</b> là mối liên kết cảm xúc với một người khác, thể hiện ở trẻ nhỏ qua việc tìm sự gần gũi với người chăm sóc và đau khổ khi bị tách ra.</p>
      <ul>
        <li><b>Sự khắc ghi</b> (imprinting): Konrad Lorenz phát hiện rằng ngỗng con mới nở đi theo vật chuyển động đầu tiên chúng thấy, thường là mẹ, và vẫn gắn bó với nó. Khoảng thời gian này là một <b>giai đoạn tới hạn</b> ngay sau khi nở. Sự gắn bó ở người không vận hành như vậy, nhưng các mối quan hệ thuở đầu vẫn quan trọng.</li>
        <li><b>Sự thoải mái từ tiếp xúc</b>: Harry Harlow nuôi khỉ rhesus con với hai con mẹ nhân tạo, một con bằng dây thép cho sữa và một con bọc vải không cho sữa. Những con khỉ con dành phần lớn thời gian bám vào mẹ bằng vải, chỉ sang mẹ dây thép để bú, và chạy đến mẹ bằng vải khi sợ hãi (hình minh họa). Sự gắn bó dựa trên tiếp xúc cơ thể và sự thoải mái, không chỉ dựa trên dinh dưỡng.</li>
      </ul>
      <p><b>Tình huống lạ</b> (strange situation) của Mary Ainsworth quan sát một đứa trẻ chập chững khi người chăm sóc rời khỏi phòng rồi quay lại, với một người lạ có mặt.</p>
      ${tbl(['attachment', "khi có người chăm sóc", "khi người chăm sóc quay lại"], [["An toàn", "khám phá vui vẻ, dùng người chăm sóc làm bệ đỡ an toàn", "tìm sự tiếp xúc, được dỗ dành, quay lại chơi"], ['Insecure-avoidant', "khám phá mà ít quan tâm đến người chăm sóc", "phớt lờ hoặc tránh người chăm sóc"], ["Không an toàn - lo âu (hai chiều)", "bám chặt, ít khám phá", "tìm sự tiếp xúc nhưng lại chống lại nó, vẫn khó chịu"], ["Rối loạn tổ chức", "hành vi bối rối, mâu thuẫn", "đứng đờ ra hoặc lại gần rồi lùi ra"]])}
      <p>Sự chăm sóc nhạy cảm, đáp ứng tốt gắn với sự gắn bó an toàn, và điều này lại dự đoán các mối quan hệ sau này tốt hơn. Sự bỏ bê thuở nhỏ có thể làm rối loạn sự gắn bó, dù nhiều đứa trẻ hồi phục nhờ sự chăm sóc nhất quán.</p>
      <p>Vào khoảng thời gian sự trường tồn của đối tượng xuất hiện, trẻ sơ sinh biểu lộ <b>lo âu chia cách</b>: đau khổ hoặc sợ hãi tăng cao khi xa người chăm sóc hoặc ở với người lạ. Nó đạt đỉnh vào khoảng 13 tháng, rồi giảm.</p>
      <p><b>Trải nghiệm bất lợi thời thơ ấu</b> (ACE), như bị lạm dụng, bỏ bê, bạo lực trong gia đình, hoặc cha mẹ lạm dụng chất, mắc bệnh tâm thần hay phải ngồi tù, gắn với các mối quan hệ kém hơn và sức khỏe thể chất, tâm thần kém hơn suốt đời: càng nhiều ACE, rủi ro càng cao. Các nền văn hóa khác nhau về điều được coi là ACE và về cách ACE ảnh hưởng đến kết quả.</p>
      <p><b>Khí chất</b> (temperament), mức độ và cường độ phản ứng cảm xúc đặc trưng của một người, thể hiện từ lúc sinh và khá ổn định. Alexander Thomas và Stella Chess mô tả trẻ sơ sinh <b>dễ tính</b>, <b>khó tính</b> và <b>chậm thích nghi</b>. Khí chất khó tính có thể ảnh hưởng đến sự gắn bó vì làm việc chăm sóc khó hơn.</p>`,
    cam: { target: [ST.attach, 2.4, 0], az: -8, el: 10, dist: 32 }, lit: 'cloth', look: {}, scene: 'attach',
    fig: "Sự an ủi hơn sữa",
  },
  {
    kicker: '3.6', title: "Erikson, tuổi vị thành niên và đời sống trưởng thành", sub: "tám giai đoạn tâm lý xã hội; bản sắc; tuổi trưởng thành mới nổi",
    body: `
      <p class="lede">Erik Erikson đề xuất rằng mỗi giai đoạn của cuộc đời có nhiệm vụ tâm lý – xã hội riêng, một cuộc khủng hoảng cần giải quyết. Hình minh họa đưa một người đi qua cả tám giai đoạn.</p>
      ${tbl(['stage', 'age', "câu hỏi"], M.ERIKSON.map(e => [e.name, e.age, e.q]))}
      <p><b>Tuổi vị thành niên</b> là sự tìm kiếm <b>bản sắc</b>, ý thức về cái tôi. Thanh thiếu niên thử nhiều vai trò, và James Marcia mô tả bốn <b>trạng thái bản sắc</b> tùy theo việc thiếu niên đã khám phá các lựa chọn và đã cam kết hay chưa: <b>đạt được bản sắc</b> (đã khám phá, rồi cam kết), <b>bản sắc bị áp đặt</b> (cam kết mà không khám phá, thường theo giá trị của cha mẹ), <b>hoãn lại</b> (đang khám phá, chưa cam kết) và <b>bản sắc phân tán</b> (không khám phá cũng không cam kết). Bản sắc có nhiều phần, trong đó có bản sắc chủng tộc và dân tộc, giới, tôn giáo, nghề nghiệp và gia đình, và thanh thiếu niên cân nhắc <b>những cái tôi khả dĩ</b>, tức là con người họ có thể trở thành. Thanh thiếu niên cũng biểu lộ sự tự cho mình là trung tâm còn sót lại (David Elkind): <b>khán giả tưởng tượng</b>, cảm giác rằng mọi người đang nhìn mình, và <b>huyền thoại cá nhân</b>, niềm tin rằng mình độc nhất và những điều xấu chỉ xảy ra với người khác.</p>
      <p>Quan hệ bạn bè bắt đầu từ trò chơi. Trẻ chập chững thường tham gia <b>chơi song song</b>, chơi cạnh nhau với đồ chơi giống nhau mà không tương tác; trẻ mẫu giáo ngày càng chơi <b>trò chơi giả vờ</b> chung, cùng nhận vai (‘cậu làm bác sĩ nhé’).</p>
      <p>Quan hệ với cha mẹ thường xa cách và nhiều xung đột hơn ở tuổi vị thành niên trong khi <b>bạn bè đồng trang lứa</b> có ảnh hưởng lớn hơn, nhưng hầu hết thiếu niên vẫn chia sẻ các giá trị cốt lõi của cha mẹ và nói rằng mối quan hệ với cha mẹ là tích cực.</p>
      <p>Ở các nước giàu, những năm từ khoảng 18 đến giữa tuổi 20, khi nhiều người không còn là thanh thiếu niên nhưng chưa phải người lớn tự lập, được gọi là <b>tuổi trưởng thành mới nổi</b> (Jeffrey Arnett). Đời sống người lớn sau đó được đánh dấu bằng tình yêu và công việc (sự gần gũi, sự đóng góp cho thế hệ sau) và, với nhiều người, bởi <b>đồng hồ xã hội</b>: thời điểm mà một nền văn hóa ưa thích để rời nhà, kết hôn, có con và nghỉ hưu. Mức hài lòng với cuộc sống khá ổn định suốt tuổi trưởng thành; trái với định kiến, người lớn tuổi không báo cáo sức khỏe tinh thần – hạnh phúc kém hơn người trẻ.</p>`,
    cam: { target: [ST.erikson, 1.4, 0], az: -6, el: 14, dist: 36 }, lit: 'crisis', look: {}, scene: 'erikson',
    fig: "Mỗi lần một cuộc khủng hoảng",
  },
  {
    kicker: '3.7', title: "Điều kiện hóa cổ điển", sub: "Pavlov: NS, UCS, UCR, CS, CR",
    body: `
      <p class="lede"><b>Học tập</b> là một thay đổi tương đối bền vững trong hành vi do trải nghiệm. Dạng đơn giản nhất là <b>sự quen dần</b>, phản ứng giảm dần với một kích thích lặp lại. Tiếp theo là <b>học liên tưởng</b>: học rằng một số sự kiện xảy ra cùng nhau.</p>
      <p>Ivan Pavlov, khi nghiên cứu tiêu hóa, nhận thấy những con chó của ông bắt đầu tiết nước bọt trước khi thức ăn đến miệng: khi nhìn thấy thức ăn, cái đĩa, hoặc nghe tiếng bước chân của người phục vụ. Ông đo lường nó, từng lượt thử một, như trong hình:</p>
      <ul>
        <li><b>Trước khi điều kiện hóa.</b> Thức ăn là một <b>kích thích không điều kiện (UCS)</b>: nó gây tiết nước bọt, một <b>phản ứng không điều kiện (UCR)</b>, mà không cần học. Tiếng chuông là một <b>kích thích trung tính (NS)</b>: nó không gây tiết nước bọt.</li>
        <li><b>Trong khi điều kiện hóa.</b> Tiếng chuông được rung ngay trước khi cho ăn, lặp đi lặp lại.</li>
        <li><b>Sau khi điều kiện hóa.</b> Chỉ tiếng chuông cũng gây tiết nước bọt. Tiếng chuông bây giờ là một <b>kích thích có điều kiện (CS)</b>, và việc tiết nước bọt với nó là một <b>phản ứng có điều kiện (CR)</b>. Trong hình, CR yếu hơn UCR một chút, như thường lệ.</li>
      </ul>
      <p>Cùng một phản ứng (tiết nước bọt) là UCR với thức ăn và là CR với tiếng chuông. Hãy hỏi điều gì kích hoạt nó, và điều đó có phải học mới có không.</p>
      <p>Thời điểm rất quan trọng: điều kiện hóa hiệu quả nhất khi NS đến ngay trước UCS (khoảng nửa giây, trong nhiều thí nghiệm), để NS báo trước nó. Nếu được đưa ra sau UCS, NS hiếm khi được điều kiện hóa. Robert Rescorla chỉ ra rằng điều động vật học được chính là khả năng dự đoán này, một sự kỳ vọng: mặt nhận thức của điều kiện hóa.</p>`,
    cam: { target: [ST.pavlov - 0.4, 0.4, 0], az: -4, el: 5, dist: 29 }, lit: 'tone', look: {}, scene: 'pavlov',
    fig: "Tiếng chuông, thức ăn, tiết nước bọt",
  },
  {
    kicker: '3.7', title: "Thành lập, dập tắt và phục hồi", sub: "khái quát hóa, phân biệt, điều kiện hóa bậc cao",
    body: `
      <p class="lede">Hình (minh họa) theo dõi cường độ của phản ứng có điều kiện khi quy trình thay đổi.</p>
      <ul>
        <li><b>Thành lập</b>: giai đoạn đầu, khi NS được ghép với UCS và dần gợi ra CR. Phản ứng mạnh lên nhanh, rồi đi ngang.</li>
        <li><b>Dập tắt</b>: khi CS được đưa ra nhiều lần mà không có UCS, CR yếu đi và mờ dần.</li>
        <li><b>Phục hồi tự nhiên</b>: sau một lúc nghỉ, CR đã bị dập tắt xuất hiện trở lại, yếu hơn, khi CS được đưa ra lần nữa. Sự dập tắt đã ức chế phản ứng; nó không xóa bỏ điều đã học.</li>
        <li><b>Khái quát hóa</b>: các kích thích giống CS cũng gợi ra CR, yếu hơn khi càng ít giống: một con chó được điều kiện hóa với một tiếng chuông sẽ tiết nước bọt với các tiếng chuông gần đó.</li>
        <li><b>Phân biệt</b>: học cách phân biệt CS với các kích thích tương tự không báo hiệu UCS, để chỉ CS mới gợi ra CR.</li>
        <li><b>Điều kiện hóa bậc cao (bậc hai)</b>: một CS được dùng như thể nó là một UCS. Khi tiếng chuông đã báo trước thức ăn, một ánh đèn được ghép với tiếng chuông cũng dần gợi ra sự tiết nước bọt, mà chưa bao giờ được ghép với thức ăn. Phản ứng thường yếu hơn.</li>
      </ul>
      <p>Khái quát hóa và phân biệt đều mang tính thích nghi: khái quát từ một con rắn nguy hiểm sang những con khác, nhưng phân biệt một con chó thân thiện với một con chó đang gầm gừ.</p>`,
    cam: { target: [ST.acq - 0.2, 0.4, 0], az: -5, el: 5, dist: 30 }, lit: 'crline', look: {}, scene: 'acq',
    fig: "Học, mờ dần, quay lại",
  },
  {
    kicker: '3.7', title: "Điều kiện hóa trong đời sống con người", sub: "Little Albert, điều kiện hóa đối lập, ác cảm vị giác, tính sẵn sàng",
    body: `
      <p class="lede">John B. Watson, người sáng lập thuyết hành vi, cho rằng tâm lý học nên nghiên cứu hành vi quan sát được, và cảm xúc cũng được điều kiện hóa.</p>
      <p><b>Cậu bé Albert</b> (Watson và Rayner, 1920). Một đứa trẻ 11 tháng tuổi không sợ con chuột bạch. Mỗi lần em chạm vào nó, những người làm thí nghiệm lại dùng búa gõ vào một thanh thép phía sau đầu em; tiếng động lớn (UCS) khiến em khóc (UCR). Sau vài lần ghép đôi, chỉ riêng con chuột (CS) đã khiến em khóc (CR), và nỗi sợ <b>lan rộng</b> sang con thỏ, con chó và chiếc áo lông. Nghiên cứu này sẽ là phi đạo đức ngày nay: Albert chưa bao giờ được xóa điều kiện hóa.</p>
      <p><b>Điều kiện hóa đối lập</b> thay một CR không mong muốn bằng một CR mới không tương thích bằng cách ghép CS với một UCS mới. Mary Cover Jones (1924) giúp một cậu bé, Peter, hết sợ con thỏ bằng cách đưa con thỏ lại gần dần trong khi cậu ăn món mình thích. Các liệu pháp hành vi cho chứng ám sợ, như liệu pháp phơi nhiễm và giải mẫn cảm có hệ thống, dựa trên nó; <b>điều kiện hóa ghê tởm</b> thì đi theo chiều ngược lại, ghép một hành vi không mong muốn (uống rượu) với một trạng thái khó chịu (buồn nôn).</p>
      <p><b>Ác cảm với mùi vị</b>. John Garcia phát hiện rằng chuột bị làm cho ốm (bằng bức xạ hoặc thuốc) rất lâu sau khi nếm một hương vị sẽ tránh hương vị đó về sau, chỉ sau một lần ghép đôi (<b>học một lần</b>), và dù có độ trễ lẽ ra đã ngăn việc điều kiện hóa. Và Garcia và Koelling (1966) phát hiện sự ghép đôi này có chọn lọc: chuột dễ dàng liên kết mùi vị với bệnh, và ánh sáng và âm thanh với cú sốc điện, nhưng không liên kết mùi vị với cú sốc hay ánh sáng và âm thanh với bệnh.</p>
      <p>Đây là <b>sự sẵn sàng sinh học</b> (biological preparedness): mỗi loài có khuynh hướng học những liên kết đã giúp tổ tiên chúng sống sót. Con người cũng vậy, dễ mắc chứng sợ rắn, nhện và độ cao hơn nhiều so với sợ ô tô hay ổ cắm điện.</p>`,
    cam: { target: [ST.pavlov + 0.4, 0.6, 0], az: 12, el: 8, dist: 29 }, lit: 'drool', look: {}, scene: 'pavlov',
    fig: "Một kích thích báo trước",
  },
  {
    kicker: '3.8', title: "Điều kiện hóa thao tác", sub: "luật hiệu quả; củng cố và trừng phạt, dương và âm",
    body: `
      <p class="lede">Trong điều kiện hóa cổ điển, sinh vật học được các liên kết giữa những kích thích mà nó không kiểm soát. Trong <b>điều kiện hóa thao tác</b>, nó học liên kết hành vi của chính mình với hậu quả theo sau.</p>
      <p>Edward Thorndike cho những con mèo đói vào các hộp giải đố; chúng thoát ra nhanh dần sau mỗi lượt thử. <b>Luật hiệu quả</b> của ông: những hành vi theo sau bởi hậu quả thuận lợi trở nên dễ xảy ra hơn, và những hành vi theo sau bởi hậu quả bất lợi trở nên ít xảy ra hơn. B. F. Skinner phát triển tiếp với <b>buồng thao tác</b> (hộp Skinner), trong đó một con chuột nhấn cần hoặc một con bồ câu mổ vào phím để lấy thức ăn, và một thiết bị ghi đếm mọi phản ứng.</p>
      <p>Hai câu hỏi phân loại mọi hậu quả. Hành vi trở nên dễ xảy ra hơn (<b>củng cố</b>) hay ít xảy ra hơn (<b>trừng phạt</b>)? Một kích thích được thêm vào (<b>dương</b>) hay bị lấy đi (<b>âm</b>)?</p>
      ${tbl(['', "thêm một kích thích (dương)", "lấy một kích thích đi (âm)"], [["hành vi tăng", `<b>củng cố dương</b>: ${M.QUAD[0].ex}`, `<b>củng cố âm</b>: ${M.QUAD[1].ex}`], ["hành vi giảm", `<b>trừng phạt dương</b>: ${M.QUAD[2].ex}`, `<b>trừng phạt âm</b>: ${M.QUAD[3].ex}`]])}
      <p>Củng cố âm không phải là trừng phạt: nó <i>làm tăng</i> một hành vi bằng cách loại bỏ điều khó chịu (uống aspirin làm hết đau đầu, nên bạn lại uống aspirin).</p>
      <p>Trừng phạt có nhược điểm: hành vi thường chỉ bị ức chế khi người phạt có mặt, nó dạy sự sợ người phạt và sự phân biệt (nơi nào hành vi là an toàn), nó có thể làm gương cho sự gây hấn, và nó không dạy phải làm gì thay thế. Củng cố một hành vi tốt hơn thường hiệu quả hơn.</p>
      <p><b>Vật củng cố sơ cấp</b> thỏa mãn một nhu cầu sinh học (thức ăn, nước, hơi ấm). <b>Vật củng cố có điều kiện (thứ cấp)</b> có sức mạnh nhờ liên kết với vật củng cố sơ cấp (tiền, điểm số, lời khen; thẻ thưởng trong hệ thống thẻ thưởng).</p>`,
    cam: { target: [ST.quad - 0.4, 3.0, 0], az: -6, el: 12, dist: 44 }, lit: 'negR', look: {}, scene: 'quad',
    fig: "Thêm hoặc bớt; tăng hoặc giảm",
  },
  {
    kicker: '3.8', title: "Tạo hình hành vi và lịch trình củng cố", sub: "củng cố liên tục và từng phần; tỉ lệ và khoảng thời gian",
    body: `
      <p class="lede">Lúc đầu, phần lớn hành vi chưa xuất hiện để mà củng cố. <b>Tạo hình hành vi</b> (shaping) xây dựng nó bằng cách củng cố <b>các xấp xỉ liên tiếp</b>: đầu tiên là bất kỳ cái quay về phía thanh gạt, rồi một bước về phía nó, rồi một lần chạm, rồi chỉ khi ấn.</p>
      <p><b>Củng cố liên tục</b> (mọi đáp ứng đều được củng cố) tạo ra việc học nhanh nhất nhưng cũng tắt dần nhanh nhất khi sự củng cố dừng lại. <b>Củng cố từng phần (không liên tục)</b> tạo ra việc học chậm hơn nhưng khả năng chống tắt dần lớn hơn nhiều, gọi là <b>hiệu ứng củng cố từng phần</b>. Bốn lịch trình, thể hiện trong hình dưới dạng đường ghi tích lũy (minh họa: mỗi đáp ứng nâng đường lên, nên đường dốc hơn nghĩa là tốc độ nhanh hơn; các chấm là các lần củng cố):</p>
      ${tbl(['schedule', 'reinforces', 'pattern'], [["Tỉ lệ cố định (FR)", `sau một số phản ứng định sẵn (ở đây là cứ mỗi lần thứ ${S.FR.n})`, "tốc độ cao, ngừng ngắn sau mỗi vật củng cố; trả lương theo sản phẩm"], ["Tỉ lệ biến thiên (VR)", `sau một số phản ứng không đoán trước được (ở đây trung bình khoảng ${Math.round(M.VR_MEAN)})`, "tốc độ cao nhất, đều nhất; chống dập tắt tốt nhất; máy đánh bạc"], ["Khoảng thời gian cố định (FI)", `phản ứng đầu tiên sau một khoảng thời gian định sẵn (ở đây là ${S.FI.every} giây)`, "một ‘hình vỏ sò’: ít phản ứng lúc đầu, dồn dập gần thời hạn; kiểm tra lò nướng, học nhồi"], ["Khoảng thời gian biến thiên (VI)", "phản ứng đầu tiên sau một khoảng thời gian không đoán trước được", "tốc độ chậm, đều; kiểm tra tin nhắn hoặc email"]])}
      <p>Các lịch trình tỉ lệ cho tốc độ cao hơn các lịch trình khoảng, vì đáp ứng nhanh hơn thì được nhiều hơn. Các lịch trình biến thiên cho đáp ứng đều hơn các lịch trình cố định, vì lần củng cố tiếp theo có thể đến bất cứ lúc nào.</p>
      <p>Thuyết hành vi có những giới hạn. Keller và Marian Breland, khi huấn luyện động vật biểu diễn, thấy chúng trôi dần về bản năng: những con gấu mèo lẽ ra phải thả đồng xu vào hộp lại cứ chà xát chúng vào nhau như khi rửa thức ăn. <b>Sự trôi bản năng</b> này là phiên bản của sự sẵn sàng sinh học trong điều kiện hóa thao tác. Và một sự củng cố tình cờ đi sau một hành vi có thể tạo ra <b>hành vi mê tín</b>, như Skinner báo cáo ở bồ câu được cho ăn vào những lúc cố định bất kể chúng làm gì. Khi không thể kiểm soát chút nào các hậu quả khó chịu, sinh vật có thể học được <b>sự bất lực học được</b>: chúng thôi cố thoát ra, kể cả khi việc thoát ra đã trở nên khả thi (trang 3.9).</p>`,
    cam: { target: [ST.sched - 0.2, 0.4, 0], az: -5, el: 5, dist: 30 }, lit: 'VR', look: {}, scene: 'sched',
    fig: "Bốn lịch trình, bốn đồ thị",
  },
  {
    kicker: '3.9', title: "Học tập qua quan sát", sub: "búp bê Bobo của Bandura; làm mẫu; nơron gương",
    body: `
      <p class="lede"><b>Học tập qua quan sát</b> (học tập xã hội) là học bằng cách nhìn người khác, không cần củng cố trực tiếp. Albert Bandura đã cho thấy nó mạnh đến mức nào.</p>
      <p>Trong <b>thí nghiệm búp bê Bobo</b> (Bandura, Ross và Ross, 1961), trẻ mẫu giáo quan sát một người lớn làm mẫu trong phòng chơi. Với một số trẻ, người lớn tấn công một con búp bê Bobo bơm hơi, đánh nó bằng búa gỗ, đá nó và la hét; với số khác, người lớn chơi yên lặng; số khác không thấy người mẫu nào. Sau đó, khi bị làm cho hơi bực và bị để một mình với đồ chơi, trong đó có con búp bê, những trẻ đã thấy người mẫu hung hăng gây hấn nhiều hơn hẳn, thường bắt chước đúng từng hành động và lời nói của người mẫu. Hình cho thấy trình tự: nhìn, rồi làm.</p>
      <p>Bandura mô tả bốn quá trình, mỗi quá trình đều cần thiết cho sự bắt chước: ${M.BANDURA.map(b => `<b>${b.toLowerCase()}</b>`).join(', ')} (người học phải chú ý đến hành vi, nhớ nó, có khả năng thực hiện nó, và có lý do để làm).</p>
      <ul>
        <li><b>Làm mẫu</b> là quá trình quan sát và bắt chước một hành vi cụ thể. Những người mẫu giống mình, thành công hoặc được ngưỡng mộ được bắt chước nhiều nhất.</li>
        <li><b>Điều kiện hóa gián tiếp</b>: ta học từ hậu quả mà người khác nhận. Trong một nghiên cứu sau, những trẻ thấy người mẫu bị phạt bắt chước ít hơn, dù chúng vẫn có thể tái hiện các hành động khi được hứa thưởng: chúng đã học được tất cả từ đầu.</li>
        <li>Người mẫu có thể <b>vì xã hội</b> (giúp đỡ, hào phóng) hoặc <b>chống đối xã hội</b>. Con cái của những bậc cha mẹ nói ‘hãy làm như mẹ nói, đừng làm như mẹ làm’ thường làm như cha mẹ làm. Nghiên cứu liên hệ việc xem bạo lực trên truyền thông với hành vi hung hăng hơn, dù mức độ của hiệu ứng còn tranh luận.</li>
      </ul>
      <p>Một cơ sở <b>thần kinh</b> có thể có: các <b>nơron gương</b>, tìm thấy ở thùy trán của khỉ, phát xung cả khi con khỉ thực hiện một hành động và khi nó nhìn con khác thực hiện. Não người cho thấy hoạt động phản chiếu tương tự, dù nó giải thích được bao nhiêu về sự bắt chước và sự đồng cảm vẫn còn tranh luận.</p>`,
    cam: { target: [ST.bandura + 0.6, 2.2, 0], az: -6, el: 10, dist: 30 }, lit: 'hit', look: {}, scene: 'bandura',
    fig: "Nhìn, rồi làm",
  },
  {
    kicker: '3.9', title: "Các yếu tố nhận thức trong học tập", sub: "học tập tiềm ẩn, bản đồ nhận thức, nhận ra đột ngột, bất lực học được",
    body: `
      <p class="lede">Những người theo chủ nghĩa hành vi nghiêm ngặt cho rằng học tập là một thay đổi trong hành vi và không gì khác. Nhiều phát hiện cho thấy sinh vật cũng học những tri thức có thể không biểu hiện ngay trong hành vi.</p>
      <p><b>Học tập tiềm ẩn.</b> Edward Tolman và C. H. Honzik (1930) cho ba nhóm chuột chạy mê cung mỗi ngày: một nhóm tìm thấy thức ăn ở ô đích mỗi ngày, một nhóm không bao giờ thấy, và một nhóm chỉ thấy thức ăn từ ngày ${M.LAT.rewardDay}. Số lỗi của nhóm thứ ba giảm đột ngột khi thức ăn xuất hiện, ngay lập tức bằng hoặc tốt hơn những con chuột được thưởng từ đầu (hình; dạng kết quả của chúng, với các giá trị minh họa). Khi không có phần thưởng, chuột vẫn đang học mê cung, một <b>bản đồ nhận thức</b> (một biểu diễn trong đầu về cách bố trí), và chỉ thể hiện ra khi có lý do để làm vậy.</p>
      <p><b>Học bằng nhận ra đột ngột.</b> Wolfgang Köhler quan sát những con tinh tinh đối mặt với thức ăn ngoài tầm với. Sau khi thất bại, một con tinh tinh tên Sultan dừng lại, rồi đột nhiên nối hai cây gậy, hoặc xếp chồng các hộp, và với tới thức ăn: một sự nhận ra đột ngột lời giải, không phải thử và sai dần dần.</p>
      <p><b>Bất lực học được.</b> Martin Seligman và Steven Maier cho những con chó chịu những cú sốc mà chúng không thể thoát. Sau đó, khi được đặt ở nơi chúng có thể thoát bằng cách nhảy qua một rào chắn, những con chó nằm xuống và chịu các cú sốc. Chúng đã học được rằng không điều gì chúng làm có ý nghĩa. Con người chịu những sự kiện xấu lặp lại mà không kiểm soát được cũng có thể trở nên thụ động và tuyệt vọng, một mô hình giải thích trầm cảm. Điều đối lập là cảm giác kiểm soát: một <b>vị trí kiểm soát nội tại</b>, niềm tin rằng bạn tự kiểm soát số phận của mình.</p>
      <p>Bài học của nửa sau đơn vị này: điều sinh vật học được bao gồm cả kỳ vọng và tri thức, do sinh học, người khác và suy nghĩ định hình, không chỉ có kích thích và phản ứng.</p>`,
    cam: { target: [ST.latent - 0.2, 0.2, 0], az: -5, el: 5, dist: 30 }, lit: 'delayed', look: {}, scene: 'latent',
    fig: "Việc học đã chờ sẵn",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const age = s => M.stairAge(M.U(s, 'stairs'));
const stg = a => P[M.piagetAt(a)];
const wk = s => M.preWeek(M.U(s, 'prenatal'));
const mo = s => M.motorMonth(M.U(s, 'motor'));
const lang = s => M.langMonth(M.U(s, 'language'));
const trial = s => M.TRIALS[M.pavAt(s).k];
const sch = (k, s) => { const t = M.schedT(M.U(s, 'sched')), c = M.SCH[k]; return [["số phản ứng cho đến nay", `${Math.floor(c.y(t))}`], ["số vật củng cố cho đến nay", `${M.SCH_R[k].filter(x => x <= t).length}`]]; };
const day = s => M.latDay(M.U(s, 'latent'));
export const PLATES = {
  stages: { text: "Phát triển như một cầu thang: những đoạn bằng phẳng dài, rồi một bước nhảy sang một cách suy nghĩ mới, khác về chất. Ở đây là bốn giai đoạn của Piaget.", facts: s => [['age', `${Math.floor(age(s))}`], ['stage', stg(age(s)).name]] },
  ramp: { text: "Phát triển như một con dốc: thay đổi dần dần, tích lũy, cùng một loại quá trình ở mọi độ tuổi.", facts: () => [['view', 'continuity'], ["được nhấn mạnh bởi", "các nhà nghiên cứu về học tập và trải nghiệm"]] },
  child: { text: "Một đứa trẻ trên hai con đường. Cả hai đến cùng một nơi lúc 16 tuổi; chúng khác nhau ở cách đi đến đó.", facts: s => [['age', `${Math.floor(age(s))}`]] },
  cohorts: { text: "Mỗi đường xám là một thế hệ sinh cùng thời, già đi một tuổi mỗi năm. Những người sinh vào các năm khác nhau lớn lên trong những thời đại khác nhau.", facts: () => [['cohorts', M.METH.cohorts.join(', ')]] },
  cross: { text: "Một nghiên cứu cắt ngang: những người khác nhau ở các độ tuổi khác nhau, được kiểm tra một lần. Nhanh, nhưng tuổi bị lẫn với thế hệ.", facts: () => [["kiểm tra vào năm", `${M.METH.year}`], ['ages', M.METH.ages.join(', ')], ['weakness', "hiệu ứng thế hệ"]] },
  long: { text: "Một nghiên cứu dọc: cùng những người được kiểm tra hết lần này đến lần khác khi họ già đi. Cho thấy sự thay đổi thực sự, nhưng chậm, tốn kém, và người tham gia bỏ cuộc.", facts: () => [['born', `${M.METH.born}`], ['tested', M.METH.tests.join(', ')], ['weakness', "sự rút lui; thời gian và chi phí"]] },
  periods: { text: "Số tuần sau thụ thai. Màu đỏ: những tuần hầu hết các cơ quan chính hình thành, khi chất gây quái thai gây hại cấu trúc nhiều nhất.", facts: () => PN.map(p => [p.name, `tuần ${p.from}–${p.to}`]) },
  organism: { text: "Cơ thể đang phát triển, lớn lên từ một tế bào duy nhất.", facts: s => [['week', `${Math.floor(wk(s))}`], ['now', PN[M.preStage(wk(s))].name]] },
  teratogen: { text: "Chất gây quái thai đi qua nhau thai. Mức hại phụ thuộc vào liều lượng và thời điểm; khi các cơ quan đang hình thành, trong những tuần tô màu đỏ, nguy cơ dị tật cấu trúc là lớn nhất.", facts: () => [['examples', "rượu, nicotine, một số loại ma túy, một số loại virus"], ['alcohol', "hội chứng rượu ở thai nhi"]] },
  windows: { text: "Các khoảng thời gian đạt cột mốc của WHO: độ tuổi mà 1% và 99% trẻ khỏe mạnh đã đạt từng cột mốc.", facts: () => M.MOTOR.map(m => [m.name, `${m.from}–${m.to} tháng`]) },
  passed: { text: "Độ tuổi này, quét ngang qua các khoảng thời gian. Đỏ: phần của mỗi khoảng đã qua.", facts: s => [['age', `${mo(s).toFixed(1)} months`], ["số mốc đã đạt", `${M.MOTOR.filter(m => m.from <= mo(s)).length} of ${M.MOTOR.length}`]] },
  limbic: { text: "Hệ viền, gồm hạch hạnh nhân và các mạch thưởng: cảm xúc và độ nhạy với phần thưởng, gần mức người lớn từ đầu tuổi vị thành niên (sơ đồ).", facts: () => [['drives', "cảm xúc, tìm kiếm phần thưởng"]] },
  pfc: { text: "Vỏ não trước trán: phán đoán, lập kế hoạch và kiểm soát xung động, vẫn đang phát triển đến khoảng giữa 20 tuổi khi các kết nối được tỉa bớt và bọc myelin (sơ đồ).", facts: () => [['supplies', "phán đoán, kiểm soát xung động"], ['mature', 'mid-20s']] },
  gap: { text: "Khoảng cách giữa hai vùng: trong tuổi vị thành niên, chân ga cảm xúc phát triển trước phanh.", facts: () => [["biểu hiện thành", "liều lĩnh, nhất là khi ở cùng bạn bè"]] },
  identity: { text: "Bản dạng giới: cảm nhận của chính một người về giới, được hình thành từ sinh học, học tập xã hội và các lược đồ riêng của đứa trẻ.", facts: () => [["khác với", "giới tính sinh học (sinh học) và vai trò giới (văn hóa)"]] },
  bio: { text: "Sinh học: nhiễm sắc thể giới tính, hormone trước sinh định hình não và cơ thể đang phát triển, và hormone của tuổi dậy thì.", facts: () => [['includes', M.GENDER[0].text]] },
  social: { text: "Thuyết học tập xã hội: trẻ học về giới bằng cách quan sát và bắt chước các hình mẫu, và bằng cách được thưởng hoặc bị phạt vì hành vi theo khuôn mẫu giới.", facts: () => [['includes', M.GENDER[1].text]] },
  schema: { text: "Thuyết lược đồ giới: trẻ hình thành các khái niệm về cái gì là nam tính và nữ tính, rồi tổ chức suy nghĩ và hành vi của mình xoay quanh chúng.", facts: () => [['includes', M.GENDER[2].text]] },
  sensorimotor: { text: `Giai đoạn cảm giác - vận động, tuổi ${ages(P[0])}: biết thế giới qua giác quan và hành động. Món đồ chơi dưới tấm chăn vẫn còn ở đó: sự tồn tại của vật thể.`, facts: () => [['hallmark', P[0].mark]] },
  preop: { text: `Giai đoạn tiền thao tác, tuổi ${ages(P[1])}: một khối gỗ có thể là chiếc xe (tư duy biểu tượng, trò chơi đóng vai), nhưng chưa có thao tác logic nào.`, facts: () => [['hallmarks', P[1].mark]] },
  concrete: { text: `Giai đoạn thao tác cụ thể, tuổi ${ages(P[2])}: hai cốc, cùng lượng nước. Logic về những sự vật cụ thể, có thật.`, facts: () => [['hallmarks', P[2].mark]] },
  formal: { text: `Giai đoạn thao tác hình thức, từ khoảng ${P[3].from}: một giả thuyết phân nhánh thành các khả năng. Suy luận trừu tượng và giả định.`, facts: () => [['hallmark', P[3].mark]] },
  climber: { text: "Một đứa trẻ leo các giai đoạn. Piaget cho rằng mọi đứa trẻ đều đi qua chúng theo cùng một thứ tự; các độ tuổi chỉ là xấp xỉ.", facts: s => { const u = M.U(s, 'piaget'), k = Math.min(3, Math.floor(4 * M.smooth(0.04, 0.86, u))); return [['stage', P[k].name], ['ages', ages(P[k])]]; } },
  glasses: { text: "Hai cốc thấp, rộng và một cốc cao, hẹp.", facts: () => [["bán kính, rộng", `${M.CONS.rWide}`], ["bán kính, cao", `${M.CONS.rTall}`]] },
  water: { text: "Cùng một thể tích nước, được rót từ cốc rộng sang cốc hẹp: nước dâng cao hơn, nhưng không nhiều hơn.", facts: () => [["tỉ số chiều cao", `${M.CONS_RATIO} : 1`], ['volume', 'unchanged']] },
  level: { text: "Mực nước cao hơn: điều mà trẻ tiền thao tác tập trung vào khi phán đoán cốc nào nhiều hơn.", facts: () => [['judgment', "“cốc cao nhiều hơn”"]] },
  beyond: { text: "Điều đứa trẻ chưa làm được, kể cả khi có giúp đỡ.", facts: () => [['teaches', "chưa có gì"]] },
  zone: { text: "Vùng phát triển gần nhất: điều đứa trẻ làm được khi có hướng dẫn nhưng không làm được một mình. Nơi việc dạy có hiệu quả.", facts: s => [["kỹ năng đã lớn lên", `${Math.round(100 * M.zpdW(M.U(s, 'zpd')))}% mức tăng của vòng lặp`]] },
  scaffold: { text: "Giàn giáo: sự hỗ trợ tạm thời từ một người giỏi hơn, được rút dần khi đứa trẻ tự làm được nhiều hơn.", facts: () => [['examples', "gợi ý, làm mẫu, chia nhỏ một nhiệm vụ thành các bước"]] },
  alone: { text: "Điều đứa trẻ làm được một mình. Nó mở rộng ra ngoài khi các kỹ năng của vùng được học.", facts: () => [['theorist', "Lev Vygotsky"]] },
  fluidline: { text: "Trí tuệ linh hoạt: suy luận nhanh và trừu tượng về các vấn đề mới. Giảm dần từ đầu tuổi trưởng thành (sơ đồ).", facts: () => [['examples', "câu đố mới lạ, tốc độ xử lý"]] },
  crystline: { text: "Trí tuệ kết tinh: kiến thức tích lũy và kỹ năng ngôn ngữ. Giữ vững hoặc tăng đến cuối tuổi trưởng thành (sơ đồ).", facts: () => [['examples', "vốn từ vựng, kiến thức chung"]] },
  sounds: { text: "Bập bẹ: từ khoảng 6 tháng, những âm thanh tự phát; lúc đầu chưa gắn với ngôn ngữ của gia đình, rồi thu hẹp về các âm vị của ngôn ngữ đó.", facts: () => [['example', `‘${L[0].ex}’`]] },
  words: { text: "Từ: từng từ một, rồi các cặp kiểu điện tín, rồi câu, với ngữ pháp bị khái quát hóa quá mức trên đường đi.", facts: s => { const k = M.langAt(lang(s)); return [['age', `${Math.floor(lang(s))} months`], ['stage', k < 0 ? "trước khi bập bẹ" : L[k].name]]; } },
  micro: { text: "Hệ vi mô: những môi trường đứa trẻ trực tiếp ở trong.", facts: () => [['examples', M.ECO[0].ex]] },
  meso: { text: "Hệ trung gian: các mối liên kết giữa những hệ vi mô.", facts: () => [['examples', M.ECO[1].ex]] },
  exo: { text: "Hệ ngoại vi: những môi trường ảnh hưởng đến đứa trẻ mà đứa trẻ không ở trong đó.", facts: () => [['examples', M.ECO[2].ex]] },
  macro: { text: "Hệ vĩ mô: nền văn hóa chứa tất cả các hệ khác.", facts: () => [['examples', M.ECO[3].ex]] },
  links: { text: "Các mối liên kết giữa những môi trường của hệ vi mô: hệ trung gian.", facts: () => [['example', "một buổi họp phụ huynh với giáo viên"]] },
  ecochild: { text: "Đứa trẻ, ở trung tâm: chịu ảnh hưởng của mọi hệ thống, và ngược lại ảnh hưởng đến những hệ gần nhất.", facts: () => [['theorist', "Urie Bronfenbrenner"]] },
  event: { text: "Một phụ huynh mất việc. Nơi làm việc nằm trong hệ ngoại vi của đứa trẻ; ảnh hưởng đến đứa trẻ qua gia đình.", facts: () => [['from', 'exosystem'], ['through', "hệ vi mô: gia đình"]] },
  wire: { text: "Con mẹ dây thép của Harlow, với một bình sữa. Các khỉ con bú ở đây, rồi rời đi.", facts: () => [['gave', 'milk'], ['comfort', 'none']] },
  cloth: { text: "Con mẹ bằng vải của Harlow, mềm và ấm nhưng không có sữa. Các khỉ con bám vào nó, và chạy đến nó khi sợ hãi: sự an ủi qua tiếp xúc.", facts: () => [['gave', "an ủi qua tiếp xúc"], ['milk', 'none']] },
  infant: { text: "Một con khỉ rhesus con: ở bên con mẹ bằng vải trừ lúc bú.", facts: s => { const p = M.harlowU(M.U(s, 'attach')), t = p.go * (1 - p.back); return [['now', t > 0.5 ? "bú ở con mẹ dây thép" : p.fright > 0.3 ? "bám vào con mẹ bằng vải, sợ hãi" : "bên con mẹ bằng vải"]]; } },
  fright: { text: "Một món đồ chơi cơ khí đáng sợ. Sợ hãi, khỉ con chạy đến con mẹ bằng vải, và từ bệ đỡ an toàn đó sau này đi khám phá.", facts: () => [["chạy đến", "con mẹ bằng vải"]] },
  eight: { text: "Tám giai đoạn của Erikson, từ thời sơ sinh đến tuổi già.", facts: () => [['stages', `${M.ERIKSON.length}`]] },
  crisis: { text: "Giai đoạn mà người đó đang ở, cùng cuộc khủng hoảng tâm lý xã hội của nó.", facts: s => { const e = M.ERIKSON[M.eriksonAt(s).k]; return [['stage', e.name], ['age', e.age], ['question', e.q]]; } },
  walker: { text: "Một người đi qua suốt cuộc đời.", facts: s => [['stage', `${M.eriksonAt(s).k + 1} of ${M.ERIKSON.length}`]] },
  tone: { text: "Tiếng chuông: lúc đầu là kích thích trung tính; sau khi ghép với thức ăn, là kích thích có điều kiện.", facts: s => { const t = trial(s); return [["lượt thử này", t ? (t.tone ? (t.phase === 'before' ? 'NS' : t.phase === 'during' ? "NS, ghép với thức ăn" : 'CS') : "không có tiếng chuông") : '—']]; } },
  food: { text: "Thức ăn: một kích thích không điều kiện, gây tiết nước bọt mà không cần học.", facts: s => { const t = trial(s); return [["lượt thử này", t ? (t.food ? 'UCS' : "không có thức ăn") : '—']]; } },
  drool: { text: "Tiết nước bọt: là UCR khi theo sau thức ăn, là CR khi theo sau chỉ tiếng chuông.", facts: s => { const t = trial(s); return [["lượt thử này", t ? (t.drool === 0 ? 'none' : t.food ? 'UCR' : 'CR') : '—']]; } },
  crline: { text: "Cường độ của phản ứng có điều kiện (minh họa): tăng trong giai đoạn thành lập, giảm trong giai đoạn dập tắt, quay lại yếu hơn sau một lúc nghỉ.", facts: s => [['phase', M.acqPhase(M.acqT(M.U(s, 'acq')))]] },
  phases: { text: "Nơi quy trình thay đổi: việc ghép đôi dừng lại, rồi nghỉ, rồi CS được thử lại.", facts: () => [['acquisition', `các lượt thử 0–${M.ACQ.acq}`], ['extinction', `các lượt thử ${M.ACQ.acq}–${M.ACQ.ext}`], ['recovery', `từ lượt thử ${M.ACQ.rest}`]] },
  posR: { text: "Củng cố dương: thêm một kích thích mong muốn sau một hành vi, và hành vi trở nên dễ xảy ra hơn.", facts: () => [['example', M.QUAD[0].ex]] },
  negR: { text: "Củng cố âm: lấy đi một kích thích khó chịu sau một hành vi, và hành vi trở nên dễ xảy ra hơn. Không phải trừng phạt.", facts: () => [['example', M.QUAD[1].ex]] },
  posP: { text: "Trừng phạt dương: thêm một kích thích khó chịu sau một hành vi, và hành vi trở nên ít xảy ra hơn.", facts: () => [['example', M.QUAD[2].ex]] },
  negP: { text: "Trừng phạt âm: lấy đi một kích thích mong muốn sau một hành vi, và hành vi trở nên ít xảy ra hơn.", facts: () => [['example', M.QUAD[3].ex]] },
  FR: { text: `Tỉ lệ cố định: một vật củng cố sau mỗi phản ứng thứ ${S.FR.n}. Phản ứng nhanh, ngừng lại sau mỗi vật củng cố (minh họa).`, facts: s => sch('FR', s) },
  VR: { text: `Tỉ lệ biến thiên: một vật củng cố sau một số phản ứng không đoán trước được, ở đây trung bình khoảng ${Math.round(M.VR_MEAN)}. Tốc độ cao nhất, đều nhất (minh họa).`, facts: s => sch('VR', s) },
  FI: { text: `Khoảng thời gian cố định: phản ứng đầu tiên sau ${S.FI.every} giây được củng cố. Phản ứng chậm lại sau mỗi vật củng cố và nhanh lên gần lần tiếp theo: một hình vỏ sò (minh họa).`, facts: s => sch('FI', s) },
  VI: { text: "Khoảng thời gian biến thiên: phản ứng đầu tiên sau một khoảng thời gian không đoán trước được sẽ được củng cố. Chậm và đều (minh họa).", facts: s => sch('VI', s) },
  bobo: { text: "Búp bê Bobo: một chú hề bơm hơi, nặng ở đáy để bật dậy khi bị đánh.", facts: () => [['study', "Bandura, Ross và Ross, 1961"]] },
  model: { text: "Người lớn làm mẫu, hành xử hung hăng với con búp bê trong khi đứa trẻ nhìn.", facts: () => [["cũng được kiểm tra", "một người mẫu không hung hăng; không có người mẫu"]] },
  observer: { text: "Đứa trẻ: nhìn, ghi nhớ, và sau đó tái hiện các hành động của người mẫu.", facts: () => [['processes', M.BANDURA.join(', ').toLowerCase()]] },
  hit: { text: "Hành động hung hăng: được người lớn làm mẫu, rồi đứa trẻ bắt chước, thường từng đòn một.", facts: s => [['now', M.banU(M.U(s, 'bandura')).walk > 0.5 ? "đứa trẻ bắt chước" : "người mẫu hành động, đứa trẻ nhìn"]] },
  rewarded: { text: "Chuột có thức ăn ở ô đích mỗi ngày: số lỗi giảm đều (giá trị minh họa).", facts: s => [['day', `${Math.floor(day(s))}`], ['errors', M.latRewarded(day(s)).toFixed(1)]] },
  never: { text: "Chuột không bao giờ được thưởng: số lỗi chỉ giảm chút ít. Hành vi của chúng cho thấy ít việc học (giá trị minh họa).", facts: s => [['day', `${Math.floor(day(s))}`], ['errors', M.latNever(day(s)).toFixed(1)]] },
  delayed: { text: `Chuột được thưởng từ ngày ${M.LAT.rewardDay}: không hơn những con chuột không được thưởng cho đến lúc đó, và ngay lập tức giỏi bằng những con chuột được thưởng sau đó: học tập tiềm ẩn (giá trị minh họa).`, facts: s => [['day', `${Math.floor(day(s))}`], ['errors', M.latDelayed(day(s)).toFixed(1)]] },
  reward: { text: `Ngày ${M.LAT.rewardDay}: thức ăn được đặt vào ô đích cho nhóm thứ ba.`, facts: () => [['shows', "việc học đã có sẵn từ trước"]] },
};
