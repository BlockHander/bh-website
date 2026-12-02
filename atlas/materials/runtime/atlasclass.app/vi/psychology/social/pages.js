// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; made-up examples are labelled as such.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const pc1 = x => `${(100 * x).toFixed(1)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sg = x => `${x > 0 ? '+' : x < 0 ? '−' : ''}${Math.abs(x).toFixed(2)}`;
const A = M.ASCH, L = M.MIL, F = M.FC;
const fc = k => F.rows.find(r => r.key === k);

export const PAGES = [
  {
    kicker: "Chương 4", title: "Tâm lý học xã hội và nhân cách", sub: "hoàn cảnh, thái độ, nhân cách, động cơ và cảm xúc",
    body: `
      <p class="lede">Tâm lý học xã hội nghiên cứu cách chúng ta giải thích, phán đoán và ảnh hưởng lẫn nhau, và cách hoàn cảnh chúng ta đang ở định hình những gì chúng ta làm. Tâm lý học nhân cách đặt câu hỏi ngược lại: điều gì ở một người giữ nguyên từ tình huống này sang tình huống khác?</p>
      <p>Hình cho thấy cuộc va chạm nổi tiếng nhất giữa hai lĩnh vực này. Bảy người phán đoán xem đường nào trong ba đường khớp với đường thứ tư. Sáu người là diễn viên, được dặn đưa ra cùng một đáp án sai; người tham gia thật duy nhất trả lời thứ sáu. Khi ở một mình, con người gần như lần nào cũng trả lời đúng. Khi ở trong nhóm, khoảng một phần ba câu trả lời đi theo nhóm.</p>
      <p>Chương này bao gồm, theo thứ tự: cách chúng ta giải thích hành vi (quy kết) và nhận thức người khác; thái độ hình thành và thay đổi thế nào; sự tuân theo, sự phục tùng và hành vi trong nhóm; các thuyết nhân cách phân tâm học, nhân văn, nhận thức-xã hội và đặc điểm; động lực; và cảm xúc.</p>
      <p>Kỳ thi AP dành cho đơn vị này 15–25% trọng số. Hầu hết các câu hỏi mô tả một tình huống và hỏi nó thể hiện khái niệm nào, hoặc mô tả một nghiên cứu và hỏi về thiết kế và kết quả của nó.</p>`,
    cam: { target: [ST.asch - 0.4, 2.6, 0], az: -18, el: 12, dist: 51 }, lit: 'subject', look: {}, scene: 'asch',
    fig: "Một người chống lại cả nhóm",
  },
  {
    kicker: '4.1', title: "Quy kết: do con người hay do hoàn cảnh?", sub: "nguyên nhân thuộc về tính cách và nguyên nhân thuộc về hoàn cảnh, cùng các thiên kiến khi lựa chọn",
    body: `
      <p class="lede"><b>Thuyết quy kết</b> (Fritz Heider) mô tả cách ta giải thích hành vi: bằng con người, hoặc bằng hoàn cảnh.</p>
      <ul>
        <li>Quy kết <b>theo khuynh hướng</b> (bên trong) đặt nguyên nhân ở con người: đặc điểm, năng lực, nỗ lực, thái độ.</li>
        <li>Quy kết <b>theo hoàn cảnh</b> (bên ngoài) đặt nguyên nhân ở hoàn cảnh: vận may, người khác, nhiệm vụ, bối cảnh.</li>
      </ul>
      <p>Ta không cân nhắc hai bên một cách công bằng. Trong hình, cùng một cú vấp ngã được giải thích hai lần. Khi nhìn người khác, người quan sát đặt nặng vào phía con người của cán cân; khi giải thích cú vấp của chính mình, người hành động đặt nặng vào phía hoàn cảnh.</p>
      <ul>
        <li><b>Lỗi quy kết cơ bản</b>: khi giải thích hành vi của người khác, ta đánh giá quá cao yếu tố tính cách và đánh giá quá thấp hoàn cảnh. Trong một nghiên cứu kinh điển (Jones và Harris, 1967), người đọc cho rằng những người viết bài luận ủng hộ Castro thực sự ủng hộ Castro, ngay cả khi được cho biết họ bị giao sẵn lập trường đó.</li>
        <li><b>Thiên kiến người hành động–người quan sát</b>: ta giải thích hành động của mình bằng hoàn cảnh (vì ta nhìn thấy hoàn cảnh) và hành động của người khác bằng tính cách của họ (vì ta thấy họ, chứ không thấy hoàn cảnh của họ).</li>
        <li><b>Thiên kiến vị kỷ</b>: ta nhận công cho thành công (‘tôi học chăm’) và đổ lỗi thất bại cho hoàn cảnh (‘đề thi không công bằng’), và có xu hướng thấy mình hơn mức trung bình.</li>
      </ul>
      <p>Lỗi quy kết cơ bản thường mạnh hơn ở các nền văn hóa cá nhân chủ nghĩa, nơi đề cao cá nhân; người ở các nền văn hóa tập thể chủ nghĩa chú ý nhiều hơn đến hoàn cảnh và vai trò.</p>`,
    cam: { target: [ST.attrib, 2.8, 0], az: -8, el: 10, dist: 40 }, lit: 'person', look: {}, scene: 'attrib',
    fig: "Cân nhắc giữa con người và hoàn cảnh",
  },
  {
    kicker: '4.1', title: "Phong cách giải thích và điểm kiểm soát", sub: "cách mọi người quen giải thích những gì xảy ra với mình",
    body: `
      <p class="lede">Con người thể hiện một khuôn mẫu có thể dự đoán được khi giải thích các sự kiện tốt và xấu trong đời mình và đời người khác: đó là <b>phong cách quy kết</b> của họ, lạc quan hoặc bi quan. Sự khác biệt này dự đoán cách họ đối phó.</p>
      <p><b>Phong cách quy kết</b> (Martin Seligman) phân loại cách giải thích một sự kiện xấu theo ba chiều, như trong hình:</p>
      ${tbl(['dimension', 'pessimistic', 'optimistic'], M.STYLE.map(d => [d.key, d.bad, d.good]))}
      <p>Một học sinh trượt bài kiểm tra và nói ‘Mình ngốc, mình sẽ không bao giờ hiểu được, và mình học dở nói chung’ có <b>phong cách quy kết bi quan</b>: bên trong, ổn định, toàn diện. Một học sinh nói ‘Mình học chưa đủ cho bài kiểm tra này, ở phần này’ có phong cách <b>lạc quan</b>. Phong cách bi quan gắn với việc bỏ cuộc (bất lực học được) và với trầm cảm; phong cách lạc quan gắn với sự kiên trì và sức khỏe tốt hơn.</p>
      <p><b>Nguồn kiểm soát</b> (locus of control, Julian Rotter) là niềm tin về việc ai kiểm soát kết quả:</p>
      <ul>
        <li><b>nguồn kiểm soát bên trong</b>: kết quả phụ thuộc vào nỗ lực và lựa chọn của chính tôi;</li>
        <li><b>nguồn kiểm soát bên ngoài</b>: kết quả phụ thuộc vào may rủi, số phận hoặc những người có quyền lực.</li>
      </ul>
      <p>Người có nguồn kiểm soát bên trong thường đạt được nhiều hơn, đối phó với căng thẳng tốt hơn và chăm sóc sức khỏe tốt hơn. Lưu ý sự khác biệt: nguồn kiểm soát là niềm tin chung về sự kiểm soát; phong cách quy kết là cách một người giải thích những sự kiện cụ thể, nhất là sự kiện xấu.</p>`,
    cam: { target: [ST.locus + 0.6, 2.9, 0], az: 0, el: 6, dist: 43 }, lit: 'explain', look: {}, scene: 'locus',
    fig: "Ba cách giải thích một thất bại",
  },
  {
    kicker: '4.1', title: "Nhận thức về con người", sub: "tiếp xúc đơn thuần, lời tiên tri tự ứng nghiệm, so sánh xã hội",
    body: `
      <p class="lede">Cách ta nhận thức về con người, kể cả bản thân, phụ thuộc vào sự quen thuộc, vào kỳ vọng và vào việc ta so sánh với ai.</p>
      <ul>
        <li><b>Hiệu ứng tiếp xúc đơn thuần</b> (Robert Zajonc): tiếp xúc lặp lại với một kích thích làm tăng sự yêu thích đối với nó. Những khuôn mặt, từ ngữ và bài hát xa lạ được đánh giá dễ chịu hơn sau khi đã thấy hoặc nghe vài lần.</li>
        <li><b>Lời tiên tri tự ứng nghiệm</b>: một kỳ vọng dẫn đến hành vi khiến nó trở thành hiện thực. Rosenthal và Jacobson (1968) nói với giáo viên rằng một số học sinh, thực ra được chọn ngẫu nhiên, sắp có bước tiến vượt bậc về trí tuệ; những học sinh đó, nhất là ở các lớp đầu cấp, tăng điểm bài kiểm tra IQ nhiều hơn vào cuối năm. Kỳ vọng của giáo viên đã thay đổi cách họ đối xử với học sinh.</li>
        <li><b>So sánh xã hội</b> (Leon Festinger): ta đánh giá năng lực và quan điểm của mình bằng cách so với người khác. <b>So sánh xã hội đi lên</b> (với những người khá giả hơn) có thể tạo động lực hoặc gây nản lòng; <b>so sánh xã hội đi xuống</b> (với những người kém hơn) bảo vệ lòng tự trọng.</li>
        <li><b>Sự thiếu hụt tương đối</b>: cảm giác mình kém hơn những người ta so sánh, bất kể hoàn cảnh thực tế của ta ra sao.</li>
      </ul>
      <p>Trong hình (số liệu giả định), lương của bạn luôn giữ ở mức $${M.COMP.you}k một năm. So với nhóm có mức trung bình $${M.mean(M.COMP.down)}k, bạn thấy mình khá giả; so với nhóm có mức trung bình $${Math.round(M.mean(M.COMP.up))}k, cùng mức lương đó lại cảm thấy như một mất mát.</p>`,
    cam: { target: [ST.compare, 2.8, 0], az: -16, el: 14, dist: 43 }, lit: 'others', look: {}, scene: 'compare',
    fig: "Cùng một mức lương, hai cách so sánh",
  },
  {
    kicker: '4.2', title: "Định kiến khuôn mẫu, thành kiến và phân biệt đối xử", sub: "suy nghĩ, cảm nhận và hành động đối với các nhóm",
    body: `
      <p class="lede">Thái độ đối với các nhóm có ba phần: điều ta tin, điều ta cảm nhận và điều ta làm.</p>
      <ul>
        <li><b>Định kiến rập khuôn</b> (stereotype) là niềm tin khái quát về một nhóm người (nhận thức). Định kiến rập khuôn có thể giảm tải nhận thức khi đưa ra phán đoán; chúng có thể là nguyên nhân hoặc kết quả của những tri giác và trải nghiệm thiên lệch, và thường là nền tảng của thành kiến và phân biệt đối xử.</li>
        <li><b>Thành kiến</b> (prejudice) là thái độ không chính đáng, thường tiêu cực, đối với một nhóm và các thành viên của nó (cảm xúc).</li>
        <li><b>Phân biệt đối xử</b> là hành vi tiêu cực không chính đáng đối với một nhóm hoặc các thành viên của nó (hành vi).</li>
      </ul>
      <p>Thái độ có thể <b>tường minh</b> (có ý thức, có thể nói ra) hoặc <b>ngầm</b>: được giữ mà không nhận ra, hoặc không thừa nhận. Các thiên kiến dưới đây được nghiên cứu như những đánh giá tiêu cực ngầm về người khác. Thái độ ngầm được đo gián tiếp, chẳng hạn bằng tốc độ người ta ghép các nhóm với từ tốt hoặc xấu (Bài kiểm tra liên tưởng ngầm).</p>
      <p>Một số thiên kiến duy trì thành kiến:</p>
      <ul>
        <li><b>Thiên kiến nội nhóm</b>: ưu ái nhóm của mình (‘chúng ta’) hơn những nhóm khác (‘họ’), kể cả khi các nhóm được lập ra tùy ý.</li>
        <li><b>Thiên kiến đồng nhất ngoại nhóm</b>: thấy các thành viên nhóm khác giống nhau hơn các thành viên nhóm mình. Trong hình, ngoại nhóm đa dạng như nội nhóm, nhưng bị nhìn như giống hệt nhau.</li>
        <li><b>Chủ nghĩa vị chủng</b>: đánh giá các nền văn hóa khác theo chuẩn mực của văn hóa mình, và coi văn hóa mình là vượt trội.</li>
        <li><b>Hiện tượng thế giới công bằng</b>: niềm tin rằng thế giới là công bằng, nên con người nhận được những gì họ xứng đáng; nó dẫn đến việc đổ lỗi cho nạn nhân về bất hạnh của họ.</li>
      </ul>
      <p>Định kiến rập khuôn cũng tồn tại nhờ <b>thiên kiến xác nhận</b> (chỉ để ý điều phù hợp) và <b>sự dai dẳng của niềm tin</b> (giữ một niềm tin sau khi cơ sở của nó đã bị bác bỏ).</p>`,
    cam: { target: [ST.groups, 1.2, 0], az: -6, el: 28, dist: 40 }, lit: 'outgroup', look: {}, scene: 'groups',
    fig: "“Họ ai cũng giống nhau”",
  },
  {
    kicker: '4.2', title: "Bất hòa nhận thức", sub: "khi hành động và thái độ mâu thuẫn, thái độ thường thay đổi",
    body: `
      <p class="lede">Thái độ định hướng hành vi, nhưng hành vi cũng định hình thái độ. <b>Thuyết bất hòa nhận thức</b> (Leon Festinger) cho rằng ta cảm thấy căng thẳng khi hai suy nghĩ của ta, hoặc một suy nghĩ và một hành động, mâu thuẫn nhau, và ta hành động để giảm sự căng thẳng ấy, thường bằng cách thay đổi thái độ.</p>
      <p><b>Festinger và Carlsmith (1959).</b> Các nam sinh viên Stanford dành một giờ làm những việc nhàm chán: xếp ống chỉ lên khay, xoay các chốt từng phần tư vòng một. Sau đó, đa số được trả $1 hoặc $20 để nói với người tham gia kế tiếp (một người cộng tác) rằng những việc ấy rất thú vị. Một nhóm đối chứng làm các việc đó nhưng không nói gì với ai. Sau đó, mọi người đánh giá những việc ấy thú vị đến mức nào, từ −5 đến +5:</p>
      ${tbl(['condition', 'rating'], F.rows.map(r => [r.paid ? `được trả ${r.name} để nói dối` : "đối chứng (không nói dối)", sg(r.rating)]))}
      <p>Nhóm $20 có đủ <b>biện minh bên ngoài</b> cho lời nói dối: ‘tôi làm vì tiền’. Điểm của họ (${sg(fc('twenty').rating)}) vẫn gần điểm của nhóm đối chứng (${sg(fc('control').rating)}). Nhóm $1 có quá ít lý do: để lời nói và niềm tin của mình khớp nhau, họ dần tin rằng các việc ấy khá thú vị (${sg(fc('one').rating)}). <b>Phần thưởng nhỏ hơn lại tạo ra thay đổi thái độ lớn hơn.</b></p>
      <p>Bất hòa được giảm bằng cách thay đổi thái độ, thay đổi hành vi, hoặc thêm một lời biện minh (‘ai cũng làm vậy’). Điều này giải thích vì sao người ta quý trọng thứ mà mình phải chịu khổ mới có được, và vì sao sau một lựa chọn khó, họ đánh giá phương án đã chọn cao hơn.</p>`,
    cam: { target: [ST.dissonance, 3.9, 0], az: -8, el: 6, dist: 34 }, lit: 'one', look: {}, scene: 'dissonance',
    fig: "Phần thưởng nhỏ, thay đổi lớn",
  },
  {
    kicker: '4.3', title: "Thuyết phục", sub: "mô hình khả năng xử lý thông tin và cách để nhận được lời đồng ý",
    body: `
      <p class="lede"><b>Thuyết phục</b> là việc dùng các kỹ thuật để làm cho bản thân hoặc người khác tin vào những ý tưởng, hành động hay niềm tin nhất định. Nó phụ thuộc vào con đường mà thông điệp đi và cách thông điệp được trình bày.</p>
      <p><b>Mô hình khả năng xử lý chi tiết</b> (elaboration likelihood model, Richard Petty và John Cacioppo) cho rằng một thông điệp thuyết phục theo một trong hai con đường, tùy khán giả suy nghĩ về nó nhiều đến đâu.</p>
      <ul>
        <li><b>Con đường trung tâm</b>: khi người ta có động cơ và khả năng suy nghĩ về thông điệp, họ cân nhắc các lập luận của nó. Lập luận mạnh tạo ra sự thay đổi thái độ bền vững, chịu được phản biện và dự đoán hành vi.</li>
        <li><b>Con đường ngoại vi</b>: khi họ bị xao nhãng, không quan tâm hoặc không đủ khả năng, họ phản ứng với các tín hiệu: người nói hấp dẫn hoặc nổi tiếng, giọng điệu tự tin, số lượng lập luận nhiều. Sự thay đổi diễn ra nhanh hơn nhưng tạm thời hơn.</li>
      </ul>
      <p>Trong hình, thông điệp màu đỏ dừng lại ở từng cổng (khán giả có động cơ không? có khả năng không? các lập luận có mạnh không?) và tạo ra một sự thay đổi bền vững; thông điệp màu xanh lam chạy qua các tín hiệu và sự thay đổi của nó phai đi.</p>
      <p><b>Hiệu ứng hào quang</b> là một ví dụ của con đường ngoại vi: một đặc điểm tốt, như sức hấp dẫn, nhuốm màu phán đoán của ta về những đặc điểm khác của người đó, như sự trung thực hay năng lực.</p>
      <p>Hai kỹ thuật để có được sự tuân thủ:</p>
      <ul>
        <li><b>Đặt chân vào cửa</b> (foot-in-the-door): xin sự đồng ý với một yêu cầu nhỏ trước; sau đó một yêu cầu lớn hơn dễ được chấp nhận hơn.</li>
        <li><b>Đóng cửa vào mặt</b> (door-in-the-face): đưa ra một yêu cầu lớn chắc chắn bị từ chối, rồi đưa ra yêu cầu nhỏ hơn, giờ trông như một sự nhượng bộ cần được đáp lại.</li>
      </ul>`,
    cam: { target: [ST.elm, 1.0, 0], az: -10, el: 32, dist: 46 }, lit: 'arg', look: {}, scene: 'elm',
    fig: "Hai con đường thuyết phục",
  },
  {
    kicker: '4.3', title: "Sự tuân theo số đông", sub: "những đoạn thẳng của Asch và lý do người ta chạy theo đám đông",
    body: `
      <p class="lede"><b>Sự tuân theo số đông</b> (conformity) là điều chỉnh hành vi hoặc suy nghĩ của ta cho phù hợp với chuẩn mực của nhóm.</p>
      <p><b>Solomon Asch</b> (thập niên 1950) cho một người tham gia ngồi vào bàn cùng những người khác mà anh ta tưởng cũng là người tham gia; tất cả trừ anh ta đều là cộng sự của người làm thí nghiệm. Ở mỗi lượt, mọi người nói to đường nào trong ba đường khớp với một đường chuẩn. Trong ${A.critical} trên ${A.trials} lượt, các cộng sự đều đưa ra cùng một đáp án sai.</p>
      <ul>
        <li>Khi ở một mình, người ta mắc lỗi trong dưới ${pc(A.alone)} các phán đoán này.</li>
        <li>Khi ở trong nhóm, ${pc1(A.conform)} số câu trả lời ở các lượt then chốt theo đa số sai.</li>
        <li>Khoảng ${pc(A.once)} số người tham gia đã tuân theo ít nhất một lần; khoảng ${pc(A.never)} chưa bao giờ.</li>
      </ul>
      <p>Sự tuân theo tăng cùng quy mô của đa số nhất trí cho đến khoảng ba hoặc bốn người, rồi chững lại; chỉ cần một người khác đưa ra đáp án đúng cũng làm nó giảm mạnh. Nó cao hơn khi câu trả lời được nói to so với khi viết.</p>
      <p><b>Thuyết ảnh hưởng xã hội</b> cho rằng áp lực xã hội buộc ta hành xử hoặc suy nghĩ theo những cách nhất định có hai loại:</p>
      <ul>
        <li><b>Ảnh hưởng xã hội chuẩn mực</b>: làm theo để được yêu mến và chấp nhận, hoặc để tránh bị từ chối. Những người tham gia của Asch phần lớn biết đáp án đúng.</li>
        <li><b>Ảnh hưởng xã hội thông tin</b>: chấp nhận ý kiến của người khác như bằng chứng về thực tế. Nó mạnh nhất khi tình huống mơ hồ, như trong các nghiên cứu của Muzafer Sherif, nơi các nhóm thống nhất về một ước lượng chung xem một điểm sáng đứng yên trong phòng tối dường như di chuyển bao xa.</li>
      </ul>
      <p><b>Chuẩn mực xã hội</b>, những quy tắc chung về hành vi được mong đợi, định hướng cả hai. Sự tuân theo trong các nghiên cứu kiểu Asch có xu hướng cao hơn ở các nền văn hóa tập thể so với các nền văn hóa cá nhân.</p>`,
    cam: { target: [ST.asch, 2.8, 0], az: 10, el: 10, dist: 42 }, lit: 'group', look: {}, scene: 'asch',
    fig: "Đoạn thẳng nào khớp?",
  },
  {
    kicker: '4.3', title: "Sự phục tùng", sub: "máy phát sốc của Milgram",
    body: `
      <p class="lede"><b>Sự phục tùng</b> là làm theo mệnh lệnh của một người có thẩm quyền. Stanley Milgram đặt câu hỏi: người bình thường sẽ đi xa đến đâu?</p>
      <p><b>Milgram (1963).</b> ${L.n} người đàn ông tuổi từ 20 đến 50 ở vùng New Haven trả lời quảng cáo về một nghiên cứu trí nhớ tại Yale. Một lần bốc thăm được dàn xếp khiến ai cũng làm ‘giáo viên’; ‘người học’ là một người cộng tác bị trói vào ghế ở phòng bên cạnh. Với mỗi câu trả lời sai, giáo viên phải bấm một cú sốc mạnh hơn từ một máy phát có ${M.MIL_SW} công tắc, từ ${L.step} đến ${L.max} volt theo từng nấc ${L.step} volt, được ghi nhãn từ ‘${L.bands[0]}’ đến ‘${L.bands[L.bands.length - 2]}’ và ‘${L.bands[L.bands.length - 1]}’. Không có cú sốc thật nào được thực hiện. Khi giáo viên do dự, người làm thí nghiệm dùng một chuỗi lời thúc giục cố định để họ tiếp tục.</p>
      ${tbl(['volts', "dừng ở đây", "vẫn phục tùng"], L.stops.map(([v, k]) => [v, k, M.milLeft(v)]).concat([[`${L.max}`, '—', M.MIL_FULL]]))}
      <p>Cả ${L.n} người đều đi đến ít nhất ${L.stops[0][0]} volt, lúc người học đập vào tường. ${M.MIL_DEFY} người dừng lại trong khoảng từ ${L.stops[0][0]} đến ${L.stops[L.stops.length - 1][0]} volt; ${M.MIL_FULL} trong ${L.n} người (${pc(M.MIL_FULL / L.n)}) phục tùng đến công tắc cuối cùng, ${L.max} volt. Nhiều người toát mồ hôi, run rẩy và phản đối, nhưng vẫn tiếp tục.</p>
      <p>Trong các biến thể sau đó, sự phục tùng giảm khi người học ở cùng phòng, khi người làm thí nghiệm ra lệnh qua điện thoại, và khi các ‘giáo viên’ khác từ chối; nó vẫn cao khi người có thẩm quyền ở gần và có vẻ hợp pháp.</p>
      <p>Việc đánh lừa người tham gia và sự căng thẳng mà nghiên cứu gây ra đã góp phần định hình các quy tắc đạo đức ngày nay: đồng ý có hiểu biết, quyền rút lui, giải thích sau thí nghiệm và sự xem xét của hội đồng đạo đức nghiên cứu.</p>`,
    cam: { target: [ST.milgram, 2.6, 0], az: -6, el: 6, dist: 53 }, lit: 'obey', look: {}, scene: 'milgram',
    fig: "Họ đã đi xa đến đâu",
  },
  {
    kicker: '4.3', title: "Những người khác trong phòng", sub: "tạo thuận lợi xã hội, lười biếng xã hội, mất cá tính và hiệu ứng người ngoài cuộc",
    body: `
      <p class="lede">Chỉ riêng sự có mặt của người khác cũng thay đổi mức độ ta cố gắng, cách ta cư xử và việc ta có giúp đỡ hay không.</p>
      <ul>
        <li><b>Tạo thuận lợi xã hội</b>: sự có mặt của người khác làm tăng mức kích thích, giúp cải thiện thành tích ở các nhiệm vụ đơn giản hoặc đã thuộc, và làm giảm thành tích ở các nhiệm vụ khó hoặc mới (Robert Zajonc). Norman Triplett (1898) nhận thấy các tay đua xe đạp đi nhanh hơn khi có người khác so với khi đi một mình.</li>
        <li><b>Lười biếng xã hội</b>: khi làm việc nhóm vì một mục tiêu chung và đóng góp của riêng mình không thể nhận ra, người ta bỏ ít công sức hơn so với khi làm một mình.</li>
        <li><b>Mất cá tính</b>: sự mất đi ý thức về bản thân và sự tự kiềm chế trong những nhóm mang lại sự kích thích và tính ẩn danh, như trong đám đông và trên mạng.</li>
      </ul>
      <p><b>Hiệu ứng người ngoài cuộc</b>: một người ít có khả năng giúp đỡ trong tình huống khẩn cấp hơn khi có người khác hiện diện. Nguyên nhân là <b>sự phân tán trách nhiệm</b>: mỗi người cho rằng sẽ có người khác ra tay.</p>
      <p><b>Darley và Latané (1968)</b> cho các sinh viên trò chuyện qua hệ thống liên lạc nội bộ, mỗi người ở một phòng riêng. Một giọng nói, thực chất là bản ghi âm, bắt đầu lên cơn co giật. Người tham gia tin rằng nhóm thảo luận có hai người (người tham gia và nạn nhân), ba người hoặc sáu người:</p>
      ${tbl(["những người khác đang nghe", "đã giúp trước khi cơn co giật kết thúc"], M.BYS.map(b => [b.others ? `${b.others}` : 'none', pc(b.helped)]))}
      <p>Để giúp đỡ, người chứng kiến phải nhận thấy sự việc, hiểu đó là tình huống khẩn cấp, nhận trách nhiệm, rồi quyết định cách giúp và hành động. Sự bình thản của người khác có thể làm chững bước thứ hai, còn sự có mặt của họ làm chững bước thứ ba.</p>`,
    cam: { target: [ST.bystander, 1.7, 0], az: -8, el: 8, dist: 40 }, lit: 'help', look: {}, scene: 'bystander',
    fig: "Càng nhiều người nghe, càng ít người giúp",
  },
  {
    kicker: '4.3', title: "Quyết định của nhóm và văn hóa", sub: "phân cực nhóm, tư duy nhóm, đồng thuận sai lầm",
    body: `
      <p class="lede">Các nhóm không đơn giản lấy trung bình quan điểm của các thành viên.</p>
      <ul>
        <li><b>Phân cực nhóm</b>: thảo luận giữa những người cùng quan điểm làm mạnh thêm quan điểm mà nhóm vốn đã nghiêng về. Trong hình (các thái độ giả định trên thang −3 đến +3), một nhóm nghiêng về phía ủng hộ kết thúc ủng hộ nhiều hơn, và một nhóm nghiêng về phía phản đối kết thúc phản đối nhiều hơn, nên hai nhóm càng cách xa nhau.</li>
        <li><b>Tư duy nhóm</b> (groupthink, Irving Janis): mong muốn hòa thuận trong một nhóm ra quyết định lấn át việc xem xét thực tế các phương án. Dấu hiệu: ảo tưởng bất khả xâm phạm và nhất trí, tự kiểm duyệt, gây áp lực lên người bất đồng. Các ví dụ của Janis gồm cuộc xâm lược thất bại vịnh Con Heo (1961). Cách khắc phục: người lãnh đạo ban đầu không nêu ý kiến, một người phản biện, các chuyên gia bên ngoài.</li>
        <li><b>Hiệu ứng đồng thuận sai lầm</b>: đánh giá quá cao mức độ người khác chia sẻ ý kiến và hành vi của ta.</li>
      </ul>
      <p>Văn hóa đặt ra các chuẩn mực mà nhóm thực thi:</p>
      <ul>
        <li><b>Chủ nghĩa cá nhân</b> ưu tiên mục tiêu cá nhân và xác định bản sắc theo đặc điểm cá nhân.</li>
        <li><b>Chủ nghĩa tập thể</b> ưu tiên mục tiêu của nhóm (gia đình, cộng đồng, nơi làm việc) và xác định bản sắc theo sự thuộc về.</li>
        <li><b>Chủ nghĩa đa văn hóa</b> là coi trọng và duy trì nhiều bản sắc văn hóa trong một xã hội.</li>
      </ul>
      <p>Các nhóm ở nơi làm việc là đối tượng của <b>tâm lý học công nghiệp – tổ chức (I/O)</b>: cách mọi người làm việc tại nơi làm việc, các thực hành tốt nhất trong quản lý công việc, mối quan hệ giữa những người làm việc cùng nhau, và cảm nhận của họ về công việc, gồm cả <b>kiệt sức</b> (burnout).</p>`,
    cam: { target: [ST.polar, 1.5, 0], az: -4, el: 6, dist: 34 }, lit: 'pro', look: {}, scene: 'polar',
    fig: "Bàn luận rồi càng xa nhau",
  },
  {
    kicker: '4.3', title: "Xung đột và giúp đỡ", sub: "bẫy xã hội, mục tiêu chung cao hơn, lòng vị tha",
    body: `
      <p class="lede"><b>Bẫy xã hội</b> là tình huống trong đó mỗi bên, theo đuổi hợp lý lợi ích của mình, tạo ra một kết quả tệ hơn cho tất cả.</p>
      <p>Trong <b>thế tiến thoái lưỡng nan của người tù</b> (các bản án giả định trong hình: số năm của bạn, số năm của người kia), hai nghi phạm bị thẩm vấn riêng. Dù người kia làm gì, thú tội cũng cho bạn ít thời gian hơn: ${M.PD.dc[0]} thay vì ${M.PD.cc[0]} nếu họ im lặng, ${M.PD.dd[0]} thay vì ${M.PD.cd[0]} nếu họ thú tội. Vậy cả hai đều thú tội và mỗi người nhận ${M.PD.dd[0]} năm, dù nếu cả hai im lặng thì mỗi người chỉ nhận ${M.PD.cc[0]}. <b>Bi kịch của tài sản chung</b> là cái bẫy tương tự với một nguồn tài nguyên chung: mỗi ngư dân đánh thêm một mẻ lại làm cạn biển.</p>
      <p><b>Mục tiêu bao trùm</b> (superordinate goals) là những mục tiêu chung vượt lên trên khác biệt và cần sự hợp tác. Trong nghiên cứu <b>Robbers Cave</b> của Muzafer Sherif (1954), 22 cậu bé mười một tuổi ở một trại hè được chia thành hai nhóm, Đại bàng và Rắn chuông. Các cuộc thi đấu biến họ thành kẻ thù, và chỉ đơn giản cho họ ở cùng nhau không giúp được gì. Những vấn đề cần cả hai nhóm, như khôi phục nguồn nước của trại, đã làm giảm sự thù địch.</p>
      <p><b>Hành vi vì xã hội</b> (prosocial) là hành vi có lợi cho người khác:</p>
      <ul>
        <li><b>Lòng vị tha</b>: quan tâm không vụ lợi đến phúc lợi của người khác. Một số nhà nghiên cứu cho rằng người ta hành động vì xã hội vì mang một món nợ xã hội, như hai chuẩn mực dưới đây mô tả.</li>
        <li><b>Thuyết trao đổi xã hội</b>: ta giúp đỡ khi lợi ích cho ta lớn hơn chi phí.</li>
        <li><b>Chuẩn mực có đi có lại</b>: ta nên giúp những người đã giúp ta.</li>
        <li><b>Chuẩn mực trách nhiệm xã hội</b>: ta nên giúp những người phụ thuộc vào ta, dù họ có thể đền đáp hay không.</li>
      </ul>`,
    cam: { target: [ST.matrix, 1.0, 0.4], az: -20, el: 34, dist: 37 }, lit: 'pdnow', look: {}, scene: 'matrix',
    fig: "Cái bẫy của việc ai cũng lo cho mình",
  },
  {
    kicker: '4.4', title: "Các thuyết tâm động học", sub: "vô thức, id, bản ngã và siêu ngã, và các cơ chế phòng vệ",
    body: `
      <p class="lede">Quan điểm <b>phân tâm học (tâm động học)</b> của Sigmund Freud: nhân cách được hình thành bởi những động cơ và xung đột vô thức, nhiều thứ bắt nguồn từ thời thơ ấu. Tâm trí giống như một tảng băng, phần lớn nằm dưới bề mặt của ý thức.</p>
      <ul>
        <li><b>Cái nó</b> (id): các xung lực vô thức đòi thỏa mãn ngay lập tức (nguyên tắc khoái cảm).</li>
        <li><b>Cái tôi</b> (ego): bộ phận điều hành phần lớn có ý thức, đáp ứng đòi hỏi của cái nó theo những cách thực tế (nguyên tắc thực tại).</li>
        <li><b>Siêu ngã</b> (superego): những lý tưởng và chuẩn mực được nội tâm hóa, tức lương tâm.</li>
      </ul>
      <p>Khi các xung lực của cái nó xung đột với siêu ngã hoặc thực tại, lo âu xuất hiện. Cái tôi tự bảo vệ bằng các <b>cơ chế phòng vệ</b>, những sự bóp méo thực tại một cách vô thức:</p>
      <ul>
        <li><b>Đè nén</b>: đẩy những ý nghĩ đe dọa ra khỏi ý thức (nền tảng của các cơ chế còn lại).</li>
        <li><b>Phủ nhận</b>: từ chối chấp nhận một thực tại đau đớn.</li>
        <li><b>Chuyển dịch</b>: chuyển một xung lực sang mục tiêu an toàn hơn (giận sếp, quát con chó).</li>
        <li><b>Phóng chiếu</b>: thấy những xung lực không thể chấp nhận của mình ở người khác.</li>
        <li><b>Hợp lý hóa</b>: những lời bào chữa tự biện minh cho hành vi của mình.</li>
        <li><b>Phản ứng ngược</b> (reaction formation): biểu hiện điều ngược lại với một cảm xúc không thể chấp nhận.</li>
        <li><b>Thoái lui</b>: lùi về một giai đoạn sớm hơn, trẻ con hơn.</li>
        <li><b>Thăng hoa</b>: hướng một xung lực vào hoạt động được xã hội coi trọng.</li>
      </ul>
      <p><b>Trắc nghiệm phóng chiếu</b> cố thăm dò tâm trí tiền ý thức và vô thức qua các phản ứng với kích thích mơ hồ: các vết mực <b>Rorschach</b>, <b>Trắc nghiệm Thống giác Chủ đề</b> (kể chuyện về những bức tranh mơ hồ). Giới phê bình chỉ ra độ tin cậy và độ giá trị yếu của chúng, và việc rất khó kiểm tra lý thuyết của Freud. Các nghiên cứu sau này ủng hộ một số chủ đề của nó dưới dạng hiện đại: phần lớn đời sống tinh thần là vô thức, và con người quả thật bảo vệ lòng tự trọng của mình.</p>`,
    cam: { target: [ST.iceberg + 0.6, -1.4, 0], az: -10, el: 6, dist: 40 }, lit: 'impulse', look: {}, scene: 'iceberg',
    fig: "Dưới mặt nước",
  },
  {
    kicker: '4.4', title: "Các thuyết nhân văn", sub: "Maslow, Rogers và cái tôi",
    body: `
      <p class="lede">Các nhà tâm lý học nhân văn chuyển từ điều trục trặc sang cách người khỏe mạnh phát triển. Họ nhấn mạnh ý chí tự do, cái tôi và động lực hướng đến <b>tự thể hiện bản thân</b> (self-actualization): hiện thực hóa tiềm năng của mình.</p>
      <p><b>Abraham Maslow</b> (tháp nhu cầu của ông nằm ngoài phạm vi kỳ thi AP, nhưng nó đặt khung cho xu hướng tự thể hiện bản thân mà kỳ thi có đề cập) sắp xếp các nhu cầu thành một <b>thang bậc</b>: ${M.MASLOW.join(', ')}. Nhìn chung, các nhu cầu thấp phải được đáp ứng trước thì các nhu cầu cao hơn mới thúc đẩy ta; hình lấp đầy chúng từ dưới lên. Những người tự thể hiện bản thân, trong các nghiên cứu của ông, biết chấp nhận bản thân, tập trung vào vấn đề và cởi mở, với một vài mối quan hệ sâu sắc.</p>
      <p>Quan điểm lấy con người làm trung tâm của <b>Carl Rogers</b>: con người phát triển hướng tới tiềm năng của mình trong một bầu không khí của</p>
      <ul>
        <li><b>sự quan tâm tích cực vô điều kiện</b>: chấp nhận bất kể khuyết điểm của một người;</li>
        <li><b>sự chân thật</b>: cởi mở về cảm xúc của chính mình;</li>
        <li><b>sự đồng cảm</b>: hiểu và phản ánh cảm xúc của người khác.</li>
      </ul>
      <p>Trung tâm của nhân cách là <b>khái niệm về bản thân</b> (self-concept), câu trả lời của ta cho ‘tôi là ai?’. Khi sự chấp nhận chỉ đến kèm điều kiện về giá trị, khái niệm về bản thân và trải nghiệm thực tế tách rời nhau, và lo âu theo sau; khi khái niệm về bản thân khớp với trải nghiệm, người đó <b>nhất quán</b> (congruent).</p>
      <p>Việc đánh giá dùng bảng hỏi và phỏng vấn về bản thân, như so sánh cái tôi thực tế với cái tôi lý tưởng. Giới phê bình cho rằng các khái niệm mơ hồ và khó kiểm chứng, và quan điểm này quá lạc quan về bản chất con người.</p>`,
    cam: { target: [ST.pyramid + 1.2, 2.4, 0], az: -14, el: 14, dist: 34 }, lit: 'met', look: {}, scene: 'pyramid',
    fig: "Từ đáy lên",
  },
  {
    kicker: '4.5', title: "Các thuyết nhận thức xã hội", sub: "thuyết tương hỗ ba chiều và năng lực bản thân",
    body: `
      <p class="lede">Quan điểm <b>nhận thức – xã hội</b> (Albert Bandura) coi hành vi là được học qua điều kiện hóa và quan sát, và được định hình bởi cách ta nghĩ về hoàn cảnh của mình.</p>
      <p><b>Thuyết quyết định tương hỗ</b>: hành vi, các yếu tố cá nhân (suy nghĩ, niềm tin, cảm xúc, đặc điểm) và môi trường đều ảnh hưởng lẫn nhau. Trong hình, ảnh hưởng chạy theo cả hai chiều dọc mọi cạnh. Một học sinh tin mình giỏi toán (cá nhân) tham gia câu lạc bộ toán (hành vi), nơi cô gặp những người bạn thách thức mình (môi trường), điều đó củng cố niềm tin của cô.</p>
      <ul>
        <li><b>Hiệu quả bản thân</b> (self-efficacy): niềm tin vào khả năng thành công ở một nhiệm vụ cụ thể. Hiệu quả bản thân cao dẫn đến nhiều nỗ lực và kiên trì hơn; nó lớn lên nhờ thành công trong quá khứ, nhìn những người giống ta thành công, sự khích lệ và sự bình tĩnh.</li>
        <li><b>Khái niệm về bản thân</b>: cách ta nhìn mình, và nhìn mình trong mối quan hệ với người khác. Hiệu quả bản thân và <b>lòng tự trọng</b> (cảm giác về giá trị bản thân) đều góp phần tạo nên nó.</li>
        <li>Nguồn kiểm soát (trang 4.1) cũng là một ý tưởng nhận thức – xã hội.</li>
      </ul>
      <p>Các nhà nghiên cứu nhận thức – xã hội đánh giá con người trong những tình huống thực tế, theo nguyên tắc rằng dự báo tốt nhất về hành vi tương lai là hành vi trong quá khứ ở những tình huống tương tự. Giới phê bình nói lý thuyết này quan tâm quá ít đến cảm xúc và các ảnh hưởng sinh học lên nhân cách.</p>`,
    cam: { target: [ST.triad, 2.6, 0], az: -6, el: 8, dist: 34 }, lit: 'influence', look: {}, scene: 'triad',
    fig: "Mỗi yếu tố tác động lên các yếu tố còn lại",
  },
  {
    kicker: '4.5', title: "Các thuyết đặc điểm", sub: "Big Five và các bảng đo nhân cách",
    body: `
      <p class="lede">Các thuyết đặc điểm mô tả nhân cách như một tập hợp các nét bền vững, <b>đặc điểm</b> (traits), dẫn đến những phản ứng điển hình với kích thích.</p>
      <p><b>Phân tích nhân tố</b>, một phương pháp thống kê, tìm ra các cụm câu hỏi đi cùng nhau, rút hàng trăm từ chỉ đặc điểm xuống còn vài chiều cơ bản. Mô hình được ủng hộ tốt nhất là <b>Năm yếu tố lớn</b> (Big Five, mô hình năm nhân tố, Robert McCrae và Paul Costa):</p>
      <ul>
        <li><b>Cởi mở với trải nghiệm</b>: giàu trí tưởng tượng, tò mò, thích sự đa dạng;</li>
        <li><b>Tận tâm</b>: có tổ chức, cẩn thận, kỷ luật;</li>
        <li><b>Hướng ngoại</b>: hòa đồng, cởi mở, được tiếp thêm năng lượng từ người khác;</li>
        <li><b>Dễ chịu</b>: mềm lòng, tin người, hay giúp đỡ;</li>
        <li><b>Rối loạn cảm xúc (neuroticism)</b> (ổn định cảm xúc thấp): lo âu, bất an, hay tự thương hại.</li>
      </ul>
      <p>Mỗi yếu tố là một chiều, không phải một kiểu: ai cũng nằm ở đâu đó dọc theo cả năm chiều. Trong hình, hai hồ sơ giả định theo bách phân vị: ${M.PROF.map(p => `${p.name.toLowerCase()} cao ở ${M.BIG5.filter((_, i) => p.p[i] >= 70).map(n => n.toLowerCase()).join(' and ')}`).join('; ')}.</p>
      <p><b>Bảng kiểm kê nhân cách</b> là những bảng hỏi dài mà người ta báo cáo cảm xúc và hành vi điển hình của mình, được chấm điểm khách quan; Bảng kiểm kê nhân cách đa diện Minnesota (MMPI) là bảng được nghiên cứu rộng rãi nhất. Một bảng kiểm kê tốt phải <b>đáng tin cậy</b> (kết quả nhất quán) và <b>có giá trị</b> (đo đúng điều nó nói là đo).</p>
      <p>Các đặc điểm khá ổn định ở tuổi trưởng thành và chịu ảnh hưởng của gen cũng như môi trường. Chúng dự đoán hành vi trung bình qua nhiều tình huống tốt hơn bất kỳ hành động đơn lẻ nào, một điểm trong cuộc tranh luận lâu dài về con người và tình huống.</p>`,
    cam: { target: [ST.big5, 2.6, 0], az: -6, el: 6, dist: 34 }, lit: 'profile', look: {}, scene: 'big5',
    fig: "Năm chiều của một con người",
  },
  {
    kicker: '4.6', title: "Các thuyết về động cơ", sub: "xung lực, kích thích, vật kích thích và nhu cầu",
    body: `
      <p class="lede"><b>Động cơ</b> là nhu cầu hoặc mong muốn tiếp thêm năng lượng và định hướng hành vi. Mỗi lý thuyết giải thích một số động cơ tốt hơn những động cơ khác.</p>
      <ul>
        <li><b>Thuyết bản năng</b>: hành vi do <b>bản năng</b> thúc đẩy, những mẫu hành vi bẩm sinh, thường cố định, để đáp lại những kích thích nhất định. Nhiều loài động vật không phải người được thúc đẩy bởi bản năng; con người dường như không có hành vi bản năng.</li>
        <li><b>Thuyết giảm xung lực</b>: một nhu cầu sinh lý (thức ăn, nước) tạo ra trạng thái kích thích, một <b>xung lực</b> (drive), thúc ta giảm nó, giữ trạng thái bên trong ổn định, <b>cân bằng nội môi</b> (homeostasis).</li>
        <li><b>Thuyết mức độ kích thích</b>: ta tìm mức độ kích thích tối ưu, nên ta cũng hành động để tăng nó (tò mò, vui chơi) khi chán. <b>Thuyết tìm kiếm cảm giác</b> (Marvin Zuckerman): mức độ nhu cầu của một người về những trải nghiệm đa dạng, mới lạ là nền tảng của động cơ. Các kiểu của nó là tìm kiếm trải nghiệm, tìm kiếm cảm giác mạnh hay phiêu lưu, mất ức chế và dễ chán.</li>
        <li><b>Thuyết kích thích khuyến khích</b> (incentive theory): các kích thích tích cực hoặc tiêu cực trong môi trường kéo hành vi đi. <b>Động cơ bên ngoài</b> là làm điều gì vì phần thưởng bên ngoài hoặc để tránh bị phạt; <b>động cơ bên trong</b> là làm vì chính nó. Thưởng cho một hoạt động vốn đã thích có thể làm suy yếu động cơ bên trong (<b>hiệu ứng biện minh quá mức</b>).</li>
        <li><b>Thuyết tự quyết</b> (Edward Deci và Richard Ryan): con người được thúc đẩy bởi động cơ bên trong (nội tại) hoặc bên ngoài (ngoại tại), và có động lực tự thân nhất khi ba nhu cầu được đáp ứng: <b>tự chủ</b>, <b>năng lực</b> và <b>sự gắn kết</b>.</li>
      </ul>
      <p><b>Định luật Yerkes–Dodson</b>: thành tích tăng cùng mức kích thích đến một mức tối ưu, rồi giảm. Mức tốt nhất thấp hơn với nhiệm vụ khó và cao hơn với nhiệm vụ dễ hoặc đã luyện thuần thục. Hình vẽ định luật một cách sơ đồ: hai chữ U ngược, nhiệm vụ khó màu đỏ đạt đỉnh ở mức kích thích thấp hơn nhiệm vụ dễ màu xanh lam.</p>`,
    cam: { target: [ST.yd, 2.8, 0], az: -4, el: 6, dist: 43 }, lit: 'hard', look: {}, scene: 'yd',
    fig: "Kích thích và thành tích",
  },
  {
    kicker: '4.6', title: "Cơn đói và các xung đột động cơ", sub: "tín hiệu của cơ thể và những lựa chọn bị kéo về hai phía",
    body: `
      <p class="lede">Cơn đói cho thấy sinh học, tâm trí và văn hóa kết hợp trong một động cơ như thế nào.</p>
      <ul>
        <li><b>Ghrelin</b>, hormone do dạ dày rỗng tiết ra, báo cho não biết đang đói.</li>
        <li><b>Leptin</b>, do tế bào mỡ tiết ra, báo cho não giảm cảm giác thèm ăn và tăng chuyển hóa; nó phản ánh lượng mỡ dự trữ lâu dài hơn của cơ thể.</li>
        <li><b>Insulin</b>, từ tuyến tụy, kiểm soát lượng glucose trong máu.</li>
        <li><b>Vùng dưới đồi</b> tích hợp các tín hiệu này và điều hòa cơn đói và cân nặng cơ thể.</li>
      </ul>
      <p>Các yếu tố bên ngoài cũng quan trọng: sự hiện diện của thức ăn, thời gian trong ngày và các buổi tụ họp quanh bữa ăn đều ảnh hưởng đến việc ăn uống, và ta học sở thích khẩu vị từ nền văn hóa của mình.</p>
      <p><b>Nhu cầu thuộc về</b> (belongingness), nhu cầu hình thành và giữ gìn các mối quan hệ gần gũi với người khác, cũng thúc đẩy hành vi: con người tìm sự chấp nhận và đau khổ khi bị loại trừ.</p>
      <p>Kurt Lewin mô tả các <b>xung đột động cơ</b> khi lựa chọn:</p>
      <ul>
        <li><b>Hướng tới – hướng tới</b>: chọn giữa hai phương án hấp dẫn (hai trường đại học tốt). Thường được giải quyết khá dễ dàng.</li>
        <li><b>Tránh – tránh</b>: chọn giữa hai phương án không hấp dẫn (học cho một bài kiểm tra mà bạn ngại hoặc trượt nó). Con người dao động, mắc kẹt giữa hai phương án.</li>
        <li><b>Hướng tới – tránh</b>: một mục tiêu có cả đặc điểm hấp dẫn và không hấp dẫn (một công việc lương cao ở thành phố bạn không thích). Khi đến gần, các nhược điểm hiện lên lớn hơn, nên con người tiến lên rồi lùi lại.</li>
      </ul>
      <p>Hình lần lượt chạy ba kiểu: mũi tên đỏ kéo về các mục tiêu hấp dẫn, mũi tên xanh lam đẩy ra khỏi các mục tiêu không hấp dẫn.</p>`,
    cam: { target: [ST.lewin, 1.6, 0], az: -8, el: 14, dist: 34 }, lit: 'forces', look: {}, scene: 'lewin',
    fig: "Bị kéo và bị đẩy",
  },
  {
    kicker: '4.7', title: "Cảm xúc", sub: "các thuyết, sự biểu lộ và văn hóa",
    body: `
      <p class="lede"><b>Cảm xúc</b> (emotion), hay xúc cảm (affect), là một quá trình tâm lý phức tạp, khác với suy luận hay tri thức, phản ánh các yếu tố bên trong và bên ngoài. Nó kết hợp sự kích thích sinh lý, hành vi biểu lộ và trải nghiệm có ý thức. Các lý thuyết đầu thế kỷ 20 bất đồng về thứ tự của các phần sinh lý và nhận thức: nối tiếp nhau, cùng lúc, hoặc cần một nhãn nhận thức. Trong hình, lần lượt từng thuyết (kỳ thi hỏi về các ý tưởng, không hỏi tên các thuyết):</p>
      <ul>
        <li><b>Thuyết James–Lange</b>: ta cảm thấy cảm xúc vì ta nhận ra phản ứng của cơ thể. Kích thích gây ra sự kích thích sinh lý; nhận biết sự kích thích đó chính là cảm xúc (‘tôi run, nên tôi sợ’).</li>
        <li><b>Thuyết Cannon–Bard</b>: kích thích khởi phát sự kích thích sinh lý và cảm xúc được cảm nhận cùng lúc, độc lập với nhau.</li>
        <li><b>Thuyết hai nhân tố Schachter–Singer</b>: cảm xúc cần sự kích thích sinh lý cộng với một nhãn nhận thức cho nó. Trong nghiên cứu năm 1962 của họ, những người tham gia được tiêm epinephrine mà không được báo trước tác dụng có xu hướng nhiễm tâm trạng của một cộng sự hưng phấn hay tức giận.</li>
        <li><b>Thuyết đánh giá nhận thức của Lazarus</b>: trước hết ta đánh giá một sự kiện có ý nghĩa gì với ta; sự đánh giá tạo ra sự kích thích và cảm xúc. Những người khác (Robert Zajonc, Joseph LeDoux) cho thấy một số phản ứng cảm xúc đến trước mọi suy nghĩ có ý thức, qua một đường dẫn nhanh đến hạch hạnh nhân.</li>
      </ul>
      <p>Biểu lộ cảm xúc:</p>
      <ul>
        <li><b>Nét mặt</b> của một số cảm xúc cơ bản (vui, buồn, sợ, giận, ngạc nhiên, ghê tởm) được nhận ra ở mọi nền văn hóa (Paul Ekman), dù các nghiên cứu về mức độ phổ quát của cảm xúc cho kết quả trái chiều.</li>
        <li><b>Quy tắc biểu lộ</b> là các chuẩn mực về lúc nào và bao nhiêu thì nên thể hiện một cảm xúc. Chúng và các <b>tác nhân gợi</b> cảm xúc (điều khởi phát nó) khác nhau giữa các nền văn hóa, và trong một nền văn hóa có thể khác nhau theo giới tính, tuổi và tầng lớp kinh tế – xã hội.</li>
        <li><b>Giả thuyết phản hồi từ nét mặt</b>: làm một biểu cảm có thể tăng cường cảm xúc tương ứng, điều này ủng hộ các lý thuyết cho rằng trải nghiệm sinh lý đến trước trải nghiệm nhận thức; các nghiên cứu kiểm tra nó cho kết quả trái chiều.</li>
        <li><b>Thuyết mở rộng và xây dựng</b> (Barbara Fredrickson): cảm xúc tích cực mở rộng nhận thức và khuyến khích những ý nghĩ, hành động mới, và theo thời gian xây dựng các nguồn lực lâu dài như kỹ năng và các mối quan hệ; cảm xúc tiêu cực thu hẹp nhận thức, suy nghĩ và hành động.</li>
      </ul>`,
    cam: { target: [ST.emotion - 0.4, 2.4, 0], az: -6, el: 6, dist: 43 }, lit: 'path', look: {}, scene: 'emotion',
    fig: "Cái nào đến trước?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const asch = s => M.U(s, 'asch');
const milV = s => M.milV(M.U(s, 'milgram'));
export const PLATES = {
  table: { text: "Chiếc bàn: bảy người, sáu người trong đó là người cộng tác, lần lượt trả lời thành tiếng.", facts: () => [['seated', `${A.n}`], ["người tham gia thật", '1']] },
  standard: { text: "Đoạn thẳng chuẩn. Mỗi lượt hỏi đoạn thẳng so sánh nào khớp với nó.", facts: () => [['trials', `${A.trials}`], ["các lượt then chốt", `${A.critical}`]] },
  comparison: { text: "Các đoạn thẳng so sánh. Một đoạn rõ ràng khớp; các đoạn khác khác biệt rõ rệt. Độ dài ở đây chỉ là minh họa.", facts: () => [["đáp án đúng", A.right], ["đáp án của nhóm", A.wrong], ["sai khi ở một mình", `under ${pc(A.alone)}`]] },
  group: { text: "Những người cộng tác: diễn viên được dặn đưa ra cùng một đáp án sai ở các lượt then chốt.", facts: s => [["đã trả lời", `${Math.min([...Array(A.n).keys()].filter(i => i !== A.subject && M.aschSays(i, asch(s))).length, A.n - 1)} of ${A.n - 1}`]] },
  subject: { text: "Người tham gia thật duy nhất, trả lời thứ sáu. Anh ta sẽ tin vào mắt mình hay tin nhóm?", facts: () => [["đã tuân theo (các lượt then chốt)", pc1(A.conform)], ["ít nhất một lần", `about ${pc(A.once)}`], ['never', `about ${pc(A.never)}`]] },
  balance: { text: "Một lời giải thích cho hành vi, cân nhắc giữa con người và hoàn cảnh.", facts: s => [['now', M.U(s, 'attrib') < 0.5 ? `the ${M.ATTR[0].who}` : `the ${M.ATTR[1].who}`]] },
  person: { text: "Quy kết theo khuynh hướng (bên trong): nguyên nhân nằm ở con người. Người quan sát nghiêng về hướng này: lỗi quy kết cơ bản.", facts: () => [['examples', "đặc điểm, năng lực, nỗ lực"]] },
  situation: { text: "Quy kết theo hoàn cảnh (bên ngoài): nguyên nhân nằm ở hoàn cảnh. Người hành động giải thích về chính mình thường nghiêng về hướng này.", facts: () => [['examples', "vận may, nhiệm vụ, người khác"]] },
  tracks: { text: "Ba chiều của phong cách giải thích (Seligman).", facts: () => M.STYLE.map(d => [d.key, `${d.bad.split(':')[0]} or ${d.good.split(':')[0]}`]) },
  explain: { text: "Lời giải thích cho một biến cố xấu, di chuyển giữa phong cách bi quan và phong cách lạc quan.", facts: s => [['style', M.styleW(M.clk(s, 'locus')) < 0.5 ? 'pessimistic' : 'optimistic']] },
  you: { text: "Lương của bạn, không đổi suốt (một con số giả định).", facts: () => [['pay', `$${M.COMP.you}k một năm`]] },
  others: { text: "Nhóm so sánh. So với họ, cùng mức lương ấy cảm thấy tốt hơn hoặc tệ hơn.", facts: s => { const w = M.compW(M.clk(s, 'compare')); return [["mức trung bình của họ", `$${Math.round(M.mean(M.COMP.down.map((d, i) => d + (M.COMP.up[i] - d) * w)))}k`], ['comparison', w < 0.5 ? 'downward' : 'upward']]; } },
  ingroup: { text: "Nội nhóm, ‘chúng ta’: được nhìn như một tập hợp những cá nhân đa dạng.", facts: () => [['bias', "thiên kiến nội nhóm: ưu ái chúng ta"]] },
  outgroup: { text: "Ngoại nhóm, ‘họ’: đa dạng như nội nhóm, nhưng bị coi là giống hệt nhau.", facts: () => [['bias', "tính đồng nhất của ngoại nhóm"]] },
  control: { text: "Nhóm đối chứng làm những việc nhàm chán và không nói với ai rằng chúng thú vị.", facts: () => [['rating', sg(fc('control').rating)]] },
  one: { text: "Được trả $1 để nói rằng những việc nhàm chán là thú vị: quá ít để biện minh cho lời nói dối, nên họ thay đổi thái độ.", facts: () => [['rating', sg(fc('one').rating)], ['scale', "−5 đến +5"]] },
  twenty: { text: "Được trả $20 để nói rằng các việc ấy thú vị: tiền đủ biện minh cho lời nói dối, nên thái độ của họ không đổi.", facts: () => [['rating', sg(fc('twenty').rating)]] },
  message: { text: "Một thông điệp thuyết phục.", facts: () => [['model', "khả năng xử lý thông tin (Petty và Cacioppo)"]] },
  routes: { text: "Con đường trung tâm cần động cơ và khả năng suy nghĩ; con đường ngoại biên dựa vào các dấu hiệu bề ngoài.", facts: () => [['central', M.ELM.central.join('; ')], ["dấu hiệu ngoại biên", M.ELM.peripheral.join('; ')]] },
  attitude: { text: "Sự thay đổi thái độ kết quả: bền vững theo con đường trung tâm, ngắn ngủi theo con đường ngoại biên.", facts: () => [['central', "bền vững, dự đoán được hành vi"], ['peripheral', 'temporary']] },
  arg: { text: "Thông điệp đang đi theo con đường này hoặc con đường kia.", facts: s => [['now', M.U(s, 'elm') < 0.48 ? "con đường trung tâm" : "con đường ngoại biên"]] },
  obey: { text: `Những người tham gia vẫn phục tùng ở mỗi mức điện áp: tất cả ${L.n} người đến ${L.stops[0][0]} V, rồi ${M.MIL_DEFY} người từ chối, còn lại ${M.MIL_FULL}.`, facts: s => [['volts', `${Math.round(milV(s) / L.step) * L.step}`], ["vẫn phục tùng", `${M.milLeft(milV(s))} of ${L.n}`]] },
  generator: { text: `Máy phát sốc: ${M.MIL_SW} công tắc theo từng nấc ${L.step} volt. Người học là một người cộng tác và không nhận cú sốc nào.`, facts: s => { const k = Math.max(Math.floor(milV(s) / L.step) - 1, 0); return [['pressed', `${Math.floor(milV(s) / L.step)} of ${M.MIL_SW}`], ['label', L.bands[M.milBand(k)]]]; } },
  help: { text: "Tỷ lệ người đã đi gọi giúp đỡ trước khi cơn co giật kết thúc, theo số người khác mà họ tin là đang nghe.", facts: () => M.BYS.map(b => [b.others ? (b.others > 1 ? `${b.others} others` : `${b.others} other`) : 'alone', pc(b.helped)]) },
  crowd: { text: "Người tham gia (màu đỏ) và những người khác mà anh ta tin là đang nghe (màu xanh, thực ra là bản ghi âm).", facts: () => [['cause', "phân tán trách nhiệm"]] },
  pro: { text: "Một nhóm nghiêng về ủng hộ: sau khi thảo luận với nhau, càng ủng hộ mạnh hơn (thái độ giả định).", facts: s => [['average', `+${M.mean(M.POL.pro.map(x => M.polAt(x, M.polW(M.clk(s, 'polar'))))).toFixed(1)}`]] },
  con: { text: "Một nhóm nghiêng về phản đối: sau khi thảo luận, càng phản đối mạnh hơn (thái độ giả định).", facts: s => [['average', `−${Math.abs(M.mean(M.POL.con.map(x => M.polAt(x, M.polW(M.clk(s, 'polar')))))).toFixed(1)}`]] },
  payoffs: { text: "Ma trận kết quả: từng cặp lựa chọn, và số năm mỗi nghi phạm phải chịu (giả định).", facts: () => [["cả hai im lặng", `${M.PD.cc[0]} and ${M.PD.cc[1]}`], ["cả hai khai", `${M.PD.dd[0]} and ${M.PD.dd[1]}`]] },
  pdyou: { text: "Số năm tù của bạn ứng với mỗi kết quả.", facts: () => [["tốt nhất cho bạn", `${M.PD.dc[0]}: bạn khai, họ im lặng`]] },
  pdother: { text: "Số năm tù của nghi phạm kia ứng với mỗi kết quả.", facts: () => [["tốt nhất cho họ", `${M.PD.cd[1]}: họ khai, bạn im lặng`]] },
  pdnow: { text: "Các lựa chọn dẫn đến đâu, từng bước một: nước đi tốt nhất của mỗi nghi phạm đẩy cả hai vào kết quả tệ hơn.", facts: s => { const [k, t] = M.PD_PATH[M.pdAt(s).k]; return [['now', t], ['years', `${M.PD[k][0]} and ${M.PD[k][1]}`]]; } },
  water: { text: "Mặt nước của ý thức. Trong bức tranh của Freud, phần lớn tâm trí nằm dưới nó.", facts: () => [['above', 'conscious'], ['below', "tiền ý thức, vô thức"]] },
  mind: { text: "Các tầng của ý thức: ý thức, tiền ý thức (có thể gợi lại), vô thức.", facts: () => [['largest', "vô thức"]] },
  ego: { text: "Bản ngã, làm việc theo nguyên tắc thực tại, gạt các xung động sang một bên bằng các cơ chế phòng vệ.", facts: s => [["phòng vệ ngay bây giờ", M.DEF[M.defAt(s).k].name]] },
  outlet: { text: "Một lối thoát được xã hội chấp nhận, như nghệ thuật, thể thao hay công việc: nơi thăng hoa đưa xung động đến.", facts: () => [['defense', 'sublimation']] },
  impulse: { text: "Một xung động từ id, vận hành theo nguyên tắc khoái lạc và đòi được thỏa mãn ngay.", facts: s => [['meets', `${M.DEF[M.defAt(s).k].name}: ${M.DEF[M.defAt(s).k].text}`]] },
  needs: { text: "Tháp nhu cầu của Maslow, từ nhu cầu sinh lý ở đáy đến tự hiện thực hóa ở đỉnh.", facts: () => [['levels', `${M.MASLOW.length}`]] },
  met: { text: "Các nhu cầu đã được đáp ứng cho đến nay: một bậc chỉ thúc đẩy khi các bậc dưới nó đã được thỏa mãn.", facts: s => { const f = Math.floor(M.maslowFill(M.U(s, 'pyramid')) + 1e-9); return [['met', f ? M.MASLOW.slice(0, f).join(', ') : "chưa có"]]; } },
  rd0: { text: "Các yếu tố cá nhân: suy nghĩ, niềm tin, kỳ vọng, năng lực bản thân, đặc điểm.", facts: () => [["tác động lên", "hành vi và môi trường"]] },
  rd1: { text: "Hành vi: những gì người đó thực sự làm.", facts: () => [["tác động lên", "cá nhân và môi trường"]] },
  rd2: { text: "Môi trường: hoàn cảnh, những người khác, phần thưởng và hình phạt.", facts: () => [["tác động lên", "cá nhân và hành vi"]] },
  influence: { text: "Thuyết tương hỗ ba chiều (Bandura): mỗi yếu tố trong ba yếu tố tác động lên hai yếu tố còn lại, theo cả hai chiều.", facts: () => [['theory', 'social-cognitive']] },
  profile: { text: "Một hồ sơ Big Five, theo bách phân vị (những người giả định).", facts: s => { const w = M.big5W(M.clk(s, 'big5')); return M.BIG5.map((n, i) => [n, `${Math.round(M.PROF[0].p[i] + (M.PROF[1].p[i] - M.PROF[0].p[i]) * w)}`]); } },
  average: { text: "Bách phân vị thứ 50: một nửa số người có điểm thấp hơn mức này.", facts: () => [['percentile', '50']] },
  hard: { text: "Một nhiệm vụ khó: thành tích đạt đỉnh ở mức kích thích thấp hơn (sơ đồ).", facts: s => { const x = M.ydX(M.clk(s, 'yd')); return [['arousal', x.toFixed(1)], ['performance', `${pc(M.ydPerf(x, M.YD.hard))} so với mức tốt nhất`]]; } },
  easy: { text: "Một nhiệm vụ dễ hoặc đã luyện thành thạo: thành tích đạt đỉnh ở mức kích thích cao hơn (sơ đồ).", facts: s => { const x = M.ydX(M.clk(s, 'yd')); return [['arousal', x.toFixed(1)], ['performance', `${pc(M.ydPerf(x, M.YD.easy))} so với mức tốt nhất`]]; } },
  chooser: { text: "Một người đang đứng trước một lựa chọn.", facts: s => [['conflict', M.LEWIN[M.lewinAt(s).k].name]] },
  goals: { text: "Các phương án: màu đỏ cho điều thu hút, màu xanh cho điều đẩy lùi.", facts: s => [['now', M.LEWIN[M.lewinAt(s).k].text]] },
  forces: { text: "Hướng tới (đỏ) kéo về phía một mục tiêu; tránh (xanh) đẩy ra xa một mục tiêu.", facts: s => [['conflict', M.LEWIN[M.lewinAt(s).k].name]] },
  stim: { text: "Kích thích: một sự kiện, như một con chó đang gầm gừ.", facts: () => [['example', "một con chó đang gầm gừ"]] },
  arousal: { text: "Sự kích thích sinh lý: tim đập nhanh, thở gấp, đổ mồ hôi do hệ thần kinh giao cảm.", facts: () => [['system', "hệ thần kinh giao cảm"]] },
  cognition: { text: "Nhận thức: đánh giá sự kiện và gán nhãn cho sự kích thích.", facts: () => [["đi vào", "Schachter–Singer, Lazarus"]] },
  emotion: { text: "Cảm xúc, được cảm nhận một cách có ý thức.", facts: () => [['example', 'fear']] },
  path: { text: "Thứ tự các sự kiện, theo từng thuyết.", facts: s => { const t = M.EMO[M.emoAt(s).k]; return [['theory', t.name], ['', t.text]]; } },
};
