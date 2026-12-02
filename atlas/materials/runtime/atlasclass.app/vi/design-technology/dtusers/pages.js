// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, S = M.STAT, P = M.POP, R = M.RAMP, B = M.BODYMM;
const th = p => `${p}<sup>th</sup>`;

export const PAGES = [
  {
    kicker: "Chương 1", title: "Thiết kế cho con người", sub: "công thái học, nghiên cứu và thiết kế bao trùm",
    body: `
      <p class="lede">Mỗi sản phẩm được dùng bởi một cơ thể và một trí óc. Thiết kế một khung cửa, một cái ghế hay một cái ấm đun nước cho người “trung bình” thì hầu như không ai vừa tốt: con người có nhiều kích cỡ, sức mạnh, khả năng và sở thích khác nhau.</p>
      <p>Hình xếp thành hàng bảy người đàn ông từ một quần thể giả định, từ bách phân vị ${th(1)} đến bách phân vị ${th(99)} về chiều cao: ${r0(M.pct(1, S))} mm đến ${r0(M.pct(99, S))} mm. Các đường đỏ đánh dấu các bách phân vị ${th(5)} và ${th(95)}, dải mà hầu hết các thiết kế được làm để vừa.</p>
      <p><b>Công thái học</b> (ergonomics, hay yếu tố con người) là môn nghiên cứu cách con người tương tác với sản phẩm, hệ thống và môi trường, và việc thiết kế chúng cho phù hợp với con người. Nó dựa vào ba loại dữ liệu: <b>nhân trắc học</b> (kích thước cơ thể), <b>sinh lí học</b> (cơ thể hoạt động thế nào: sức mạnh, mệt mỏi, sự thoải mái) và <b>tâm lí học</b> (con người cảm nhận, suy nghĩ và cảm xúc ra sao).</p>
      <p>Chương này bao gồm công thái học, rồi cách các nhà thiết kế tìm hiểu người dùng cần gì (phỏng vấn, quan sát, khảo sát, nhân vật mẫu và bản đồ đồng cảm), quy trình thiết kế lấy người dùng làm trung tâm, thiết kế bao trùm, và, với HL, điều làm một sản phẩm trở thành một niềm vui thay vì chỉ dùng được.</p>
    `,
    cam: { target: [ST.crowd, 3.3, 0], az: 0, el: 6, dist: 44 }, lit: 'range', look: {}, scene: 'crowd',
    fig: "Con người có nhiều kích cỡ khác nhau",
  },
  {
    kicker: "A1.1 · IB Công nghệ thiết kế", title: "Nhân trắc học", sub: "dữ liệu tĩnh và động",
    body: `
      <p class="lede"><b>Nhân trắc học</b> là việc đo kích thước và tỉ lệ của cơ thể người, để sản phẩm có thể được định cỡ cho vừa với những người sẽ dùng chúng.</p>
      <p><b>Dữ liệu tĩnh (cấu trúc)</b> được đo trên một cơ thể đứng yên ở tư thế chuẩn: chiều cao, chiều cao mắt, chiều cao vai, chiều cao khuỷu tay, chiều cao ngồi, chiều cao khuỷu chân sau gối (từ sàn đến mặt dưới đùi phía sau đầu gối), chiều dài bàn tay, chu vi đầu. <b>Dữ liệu động (chức năng)</b> được đo khi cơ thể di chuyển hoặc làm việc: tầm với, lực nắm, biên độ vận động của một khớp, không gian cần để quỳ hoặc xoay người.</p>
      ${tbl(['dimension', 'kind', "nam giới ở phân vị 50 (mm)"], [['stature', 'static', r0(B.stature)], ["độ cao mắt", 'static', r0(B.eye)], ["chiều cao vai", 'static', r0(B.shoulder)], ["chiều cao khuỷu tay", 'static', r0(B.elbow)], ["tầm với nắm theo chiều dọc", 'dynamic', r0(B.reachUp)]])}
      <p>Các giá trị được tính từ tỉ lệ điển hình của cơ thể (chiều cao mắt khoảng 0.936 chiều cao, vai 0.818), nên chúng là các ước lượng: các khảo sát thật đo trực tiếp từng kích thước. Cung màu đỏ trong hình là một <b>vùng với tới</b>: nơi bàn tay có thể ở khi duỗi thẳng tay. Ở phía trên đầu, tay nắm với tới chiều cao vai cộng chiều dài cánh tay, ${r0(B.shoulder)} + ${r0(B.arm)} = ${r0(B.reachUp)} mm.</p>
      <p><b>Dữ liệu sơ cấp</b> do nhà thiết kế đo trên người dùng thật; <b>dữ liệu thứ cấp</b> đến từ các bảng đã công bố. Dù theo cách nào, dữ liệu cũng phải khớp với <b>quần thể người dùng</b>: tuổi, giới, quốc tịch và thậm chí cả thập niên đều quan trọng (con người đã cao hơn trong thế kỉ vừa qua), và quần áo, giày dép và tư thế đều cần thêm dung sai.</p>
    `,
    cam: { target: [ST.measure + 0.6, 3.6, 0], az: 0, el: 6, dist: 38 }, lit: 'reach', look: {}, scene: 'measure',
    fig: "Dữ liệu tĩnh và động",
  },
  {
    kicker: "A1.1 · IB Công nghệ thiết kế", title: "Phân vị", sub: "một giá trị nằm ở đâu trong quần thể của nó",
    body: `
      <p class="lede">Hầu hết các kích thước cơ thể xấp xỉ <b>phân phối chuẩn</b>: nhiều người gần giá trị trung bình, càng ít dần về phía hai cực, trong một đường cong hình chuông đối xứng.</p>
      <p><b>Bách phân vị thứ <i>p</i></b> là giá trị mà <i>p</i>% quần thể nằm dưới nó. Bách phân vị ${th(50)} là trung vị, với phân phối chuẩn thì bằng trung bình. Mọi bách phân vị đều suy ra từ trung bình μ và độ lệch chuẩn σ:</p>
      <div class="eq">${tex(String.raw`x_p = \mu + z\,\sigma`)}</div>
      <p>trong đó <i>z</i> được đọc từ bảng chuẩn: <i>z</i> = −${f(M.Z95, 3)} cho bách phân vị ${th(5)} và +${f(M.Z95, 3)} cho bách phân vị ${th(95)}, nên khoảng từ ${th(5)} đến ${th(95)} bao phủ 90% người ở giữa.</p>
      <p><b>Ví dụ.</b> Chiều cao của một quần thể giả định gồm đàn ông trưởng thành: μ = ${S.mu} mm, σ = ${S.sd} mm.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x_{5} &= ${S.mu} - ${f(M.Z95, 3)}\times${S.sd} = ${f(M.P5, 0)}\ \text{mm}\\ x_{95} &= ${S.mu} + ${f(M.Z95, 3)}\times${S.sd} = ${f(M.P95, 0)}\ \text{mm}\end{aligned}`)}</div>
      <p>Ngược lại: một khung cửa cao ${M.DOOR} mm cho phép những người đàn ông đến <i>z</i> = (${M.DOOR} − ${S.mu})/${S.sd} = ${f(M.DOOR_Z, 2)}, bách phân vị thứ ${f(M.DOOR_RANK, 1)}, chưa kể dung sai cho giày, mũ hay độ nảy của bước đi.</p>
      <p>Các bách phân vị không cộng lại được: một người đàn ông ở bách phân vị ${th(95)} về chiều cao không ở bách phân vị ${th(95)} về mọi kích thước, nên một thiết kế được kiểm tra từng kích thước một, không bao giờ được xây từ một “người ở bách phân vị ${th(95)}” duy nhất.</p>
    `,
    cam: { target: [ST.curve - 1.6, 1, 0], az: 0, el: 4, dist: 50 }, lit: 'band', look: {}, scene: 'curve',
    fig: "Một đường cong chuẩn của chiều cao",
  },
  {
    kicker: "A1.1 · IB Công nghệ thiết kế", title: "Thiết kế cho một khoảng", sub: "khoảng hở, tầm với và khả năng điều chỉnh",
    body: `
      <p class="lede">Nhà thiết kế chọn bách phân vị nào tùy vào điều gì sai ở hai cực.</p>
      ${tbl(["thiết kế phải…", "thiết kế cho", 'examples'], [["tạo <b>khoảng hở</b>", `người lớn: ${th(95)} (hoặc ${th(99)} khi an toàn quan trọng)`, "khung cửa, chiều dài giường, cửa thoát hiểm, các khoảng bò chui"], ["nằm trong <b>tầm với</b>", `người nhỏ: ${th(5)} (hoặc ${th(1)})`, "chiều cao kệ, bộ điều khiển, nút dừng khẩn cấp"], ["<b>vừa với mọi người</b>", `điều chỉnh từ ${th(5)} đến ${th(95)}`, "ghế văn phòng, ghế ô tô, yên xe đạp, bàn làm việc"]])}
      <p>Một sản phẩm phải vừa với một quần thể hỗn hợp nam và nữ lấy bách phân vị ${th(5)} từ nhóm nhỏ hơn và ${th(95)} từ nhóm lớn hơn, nên khoảng rộng hơn so với riêng mỗi nhóm.</p>
      <p><b>Ví dụ.</b> Một chiếc ghế văn phòng cho người lớn có chiều cao khuỷu chân sau gối (giả định) với μ = ${P.mu} mm, σ = ${P.sd} mm. Mặt ghế không nên cao hơn chiều cao khuỷu chân sau gối, cộng thêm ${M.SHOE} mm dung sai cho giày:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{lowest} &= ${P.mu} - ${f(M.Z95, 3)}\times${P.sd} + ${M.SHOE} = ${f(M.SEAT_LO, 0)}\ \text{mm}\\ \text{highest} &= ${P.mu} + ${f(M.Z95, 3)}\times${P.sd} + ${M.SHOE} = ${f(M.SEAT_HI, 0)}\ \text{mm}\end{aligned}`)}</div>
      <p>Cột khí cần hành trình khoảng ${f(M.SEAT_RANGE, 0)} mm. Một mặt ghế cố định cao ${M.FIXED} mm sẽ để ${f(M.FIXED_SHORT, 0)}% người dùng có chiều cao khuỷu chân sau gối dưới ${M.FIXED - M.SHOE} mm bị hở chân khỏi sàn và mép trước của ghế ép vào đùi.</p>
    `,
    cam: { target: [ST.seat - 0.4, 3.3, 0], az: 12, el: 8, dist: 36 }, lit: 'seatpan', look: {}, scene: 'seat',
    fig: "Một chỗ ngồi vừa với bách phân vị từ 5 đến 95",
  },
  {
    kicker: "A1.1 · IB Công nghệ thiết kế", title: "Yếu tố sinh lí", sub: "sự thoải mái, mệt mỏi và tư thế",
    body: `
      <p class="lede"><b>Các yếu tố sinh lí</b> nói về cách cơ thể hoạt động: sức mạnh, sức bền, tư thế, nhiệt độ, các giác quan và cách nó mệt. Các thiết kế bỏ qua chúng gây khó chịu, mệt mỏi và, qua nhiều tháng, chấn thương.</p>
      <p>Cơ giữ một tư thế đứng yên (công việc <b>tĩnh</b>) mệt nhanh hơn cơ đang chuyển động (công việc <b>động</b>), vì một cơ co đều đặn ép chính nguồn máu của nó. Vì vậy một thiết kế tốt tránh các tải tĩnh kéo dài, các góc khớp khó chịu và các chuyển động lặp lại, và giữ các lực trong mức mà những người dùng yếu hơn có thể tạo ra.</p>
      <p><b>Ví dụ.</b> Mắt của một người dùng đang ngồi cao ${r0(M.DESK.eye)} mm so với sàn. Nhìn vào màn hình laptop có tâm cao ${M.SCREENS[0].c} mm và cách ${M.SCREENS[0].d} mm, đường ngắm hạ xuống</p>
      <div class="eq">${tex(String.raw`\theta = \tan^{-1}\frac{${r0(M.DESK.eye)} - ${M.SCREENS[0].c}}{${M.SCREENS[0].d}} = ${f(M.GAZE.laptop, 1)}^\circ`)}</div>
      <p>Mắt nhìn xuống thoải mái khoảng ${M.EYE_ROLL}°; cổ cúi thêm ${f(M.bow(M.GAZE.laptop), 1)}° còn lại. Mô hình hóa cái đầu ${M.HEAD.m} kg như đang nghiêng quanh một trục với khối tâm của nó cao ${M.HEAD.d} m so với trục, các cơ cổ phải giữ một mômen <i>mgd</i> sin θ = ${M.HEAD.m} × ${M.HEAD.g} × ${M.HEAD.d} × sin ${f(M.bow(M.GAZE.laptop), 1)}° = ${f(M.neckMoment(M.bow(M.GAZE.laptop)), 2)} N m, suốt cả ngày. Một màn hình trên một cánh tay đỡ, có tâm cao ${M.SCREENS[1].c} mm và cách ${M.SCREENS[1].d} mm, đưa ánh nhìn về ${f(M.GAZE.monitor, 1)}°: không phải cúi cổ chút nào.</p>
      <p>Môi trường cũng quan trọng: thính giác bị tổn hại do tiếp xúc lâu với tiếng ồn trên khoảng ${M.NOISE.limit} dB(A) trong một ngày ${M.NOISE.hours} giờ, và sự thoải mái phụ thuộc vào nhiệt độ, độ ẩm và ánh sáng.</p>
    `,
    cam: { target: [ST.posture + 1.6, 3.8, 0], az: 0, el: 6, dist: 38 }, lit: 'sight', look: {}, scene: 'posture',
    fig: "Nâng màn hình lên",
  },
  {
    kicker: "A1.1 · IB Công nghệ thiết kế", title: "Yếu tố tâm lí và con người", sub: "nhận thức, ánh xạ và sai sót",
    body: `
      <p class="lede"><b>Các yếu tố tâm lí</b> nói về cách con người cảm nhận và phản ứng: với ánh sáng, âm thanh, mùi, vị, kết cấu bề mặt, nhiệt độ và màu sắc, và với căng thẳng, sự tỉnh táo và kì vọng.</p>
      <p>Cảm nhận khác nhau giữa người với người và giữa các tình huống, nên dữ liệu tâm lí thường mang tính <b>định tính</b> hoặc được thu thập trên các thang đo: thang <b>định danh</b> (các loại: đỏ, xanh lục), thang <b>thứ bậc</b> (được xếp hạng: nóng hơn, mát hơn), thang <b>khoảng</b> (các bước bằng nhau, không có điểm không thật: °C) và thang <b>tỉ lệ</b> (có điểm không thật: khối lượng, độ rọi tính bằng lux). Một tiếng báo động phải nghe được trên nền tiếng ồn; một màu ấm được đọc là “nóng”; một màn hình lộn xộn làm chậm một người dùng đang căng thẳng.</p>
      <p><b>Yếu tố con người</b> nói về toàn bộ sự tương tác. Con người mắc <b>lỡ tay</b> (ý định đúng, hành động sai) và <b>nhầm lẫn</b> (ý định sai), và một thiết kế tốt làm cả hai ít xảy ra hơn: <b>phản hồi</b> rõ ràng (tiếng “tách”, một ánh đèn), <b>gợi ý sử dụng</b> (một tay cầm nói “kéo”), <b>ràng buộc</b> (một phích cắm chỉ vừa theo một cách) và <b>ánh xạ</b> tự nhiên.</p>
      <p>Hình cho thấy ánh xạ. Với bốn núm xếp thành hàng, hai núm bên trái điều khiển các bếp bên trái, nhưng núm nào là sau và núm nào là trước? Người dùng phải đọc một nhãn hoặc đoán, và một lần đoán lúc căng thẳng sẽ làm bật nhầm bếp. Khi được bố trí giống chính các bếp, các núm không cần nhãn nào cả.</p>
    `,
    cam: { target: [ST.mapping, 0, 0.7], az: 0, el: 50, dist: 26 }, lit: 'knobs', look: {}, scene: 'mapping',
    fig: "Ánh xạ tự nhiên trên một bếp nấu",
  },
  {
    kicker: "A2.1 · IB Công nghệ thiết kế", title: "Các phương pháp nghiên cứu người dùng", sub: "phỏng vấn, quan sát và khảo sát",
    body: `
      <p class="lede">Nghiên cứu lấy người dùng làm trung tâm tìm hiểu người dùng là ai, họ cần gì và điều gì đang trục trặc với họ hiện nay, trước khi bất cứ thứ gì được thiết kế.</p>
      ${tbl(['method', 'data', 'strengths', 'limitations'], [["<b>phỏng vấn</b>: một người dùng, câu hỏi mở hoặc định sẵn", "chủ yếu là định tính", "có chiều sâu; có thể hỏi tiếp một câu trả lời", "ít người dùng; tốn thời gian; người phỏng vấn có thể dẫn dắt"], ["<b>quan sát</b>: theo dõi người dùng trong bối cảnh thực", "định tính, có một số số liệu đếm", "cho thấy người ta làm gì, chứ không phải nói gì", "bị theo dõi làm thay đổi hành vi; không cho biết lí do"], ["<b>khảo sát</b>: một bảng câu hỏi cho nhiều người", "chủ yếu là định lượng", "nhiều người dùng, rẻ, dễ phân tích", "câu hỏi đóng bỏ sót điều bất ngờ; tỉ lệ phản hồi thấp"], ["<b>nhóm thảo luận</b>: một cuộc thảo luận có hướng dẫn", 'qualitative', "các ý tưởng bồi đắp lẫn nhau", "những giọng nói lớn lấn át"]])}
      <p>Các phương pháp thường được kết hợp: quan sát và phỏng vấn vài người dùng để tìm ra các vấn đề, rồi khảo sát nhiều người để xem mỗi vấn đề phổ biến đến đâu. <b>Đạo đức</b> áp dụng cho tất cả: sự đồng ý có hiểu biết, ẩn danh, quyền được rút lui.</p>
      <p><b>Ví dụ.</b> ${M.N} người dùng chấm “Ấm đun nước dễ rót” từ 1 (hoàn toàn không đồng ý) đến 5 (hoàn toàn đồng ý), một <b>thang Likert</b>: ${M.COUNTS.map((c, i) => `${c} chose ${i + 1}`).join(', ')}. Giá trị trung bình là (${M.COUNTS.map((c, i) => `${c}×${i + 1}`).join(' + ')})/${M.N} = ${f(M.MEAN, 3)}; trung vị và yếu vị đều là ${M.MEDIAN}; ${r0(M.AGREE)}% đồng ý. Các câu trả lời Likert là thứ bậc, nên trung vị là cách tóm tắt an toàn hơn: khoảng cách từ 1 đến 2 không nhất thiết bằng khoảng cách từ 4 đến 5.</p>
    `,
    cam: { target: [ST.survey - 0.6, 0.7, 0], az: 0, el: 4, dist: 38 }, lit: 'answers', look: {}, scene: 'survey',
    fig: "Một khảo sát Likert",
  },
  {
    kicker: "A2.1 · IB Công nghệ thiết kế", title: "Chân dung người dùng và bản đồ đồng cảm", sub: "biến kết quả nghiên cứu thành một con người",
    body: `
      <p class="lede">Nghiên cứu tạo ra hàng đống trích dẫn, số liệu và ghi chú. Một <b>persona</b> và một <b>bản đồ đồng cảm</b> biến chúng thành thứ mà một nhóm có thể thiết kế cho.</p>
      <p>Một <b>persona</b> là một người dùng hư cấu nhưng dựa trên nghiên cứu, đại diện cho một nhóm: có tên, tuổi, ảnh, bối cảnh, mục tiêu và nỗi bực bội. Ở đây: ${M.PERSONA.name}, ${M.PERSONA.age}, một ${M.PERSONA.about}, mục tiêu của bà là ${M.PERSONA.goal}. Một nhóm hỏi “${M.PERSONA.name} có xoay xở được cái này không?” thay vì thiết kế cho chính mình. Một persona không dựa trên dữ liệu chỉ là một khuôn mẫu định kiến.</p>
      <p>Một <b>bản đồ đồng cảm</b> sắp xếp những gì đã tìm hiểu về một người dùng (hoặc persona) vào bốn góc phần tư:</p>
      ${tbl(['quadrant', "nội dung gồm những gì", "từ nghiên cứu về ấm đun nước"], M.QUADS.map(q => [q, { says: "những câu trích từ các cuộc phỏng vấn", thinks: "niềm tin và nỗi lo, thường không nói ra", does: "những hành động quan sát được", feels: 'emotions' }[q], M.NOTES.filter(n => n[0] === q).map(n => n[1]).join('; ')]))}
      <p>Giá trị nằm ở khoảng cách giữa các góc phần tư: ${M.PERSONA.name} nói bà xoay xở được, nhưng bà trượt ấm đi thay vì nhấc lên và sợ bị bỏng. Khoảng cách đó là một cơ hội thiết kế.</p>
    `,
    cam: { target: [ST.empathy, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'persona', look: {}, scene: 'empathy',
    fig: "Một bản đồ đồng cảm",
  },
  {
    kicker: "B1.1 · IB Công nghệ thiết kế", title: "Thiết kế lấy người dùng làm trung tâm", sub: "người dùng tham gia ở mọi bước",
    body: `
      <p class="lede"><b>Thiết kế lấy người dùng làm trung tâm</b> (UCD) là một cách tiếp cận trong đó nhu cầu, khả năng và bối cảnh của người dùng chi phối mọi quyết định, và người dùng tham gia suốt quá trình, không chỉ ở cuối.</p>
      <p>Tiêu chuẩn quốc tế cho nó (ISO 9241-210) nêu tên bốn hoạt động, lặp lại như một vòng:</p>
      ${tbl(['activity', "điều gì xảy ra"], M.UCD.map(([a, b]) => [a, b]))}
      <p>Các nguyên tắc của nó: thiết kế dựa trên một sự hiểu biết rõ ràng về người dùng, nhiệm vụ và môi trường; người dùng tham gia suốt quá trình; thiết kế được thúc đẩy và tinh chỉnh bằng đánh giá với người dùng; quá trình mang tính <b>lặp</b>; nó giải quyết toàn bộ trải nghiệm người dùng; và nhóm có nhiều chuyên ngành.</p>
      <p>Mục tiêu là <b>tính khả dụng</b> (usability): mức độ mà người dùng được chỉ định có thể dùng một sản phẩm để đạt các mục tiêu được chỉ định với <b>tính hiệu quả</b> (họ có làm được không?), <b>tính năng suất</b> (tốn bao nhiêu công sức và thời gian?) và <b>sự hài lòng</b> (họ cảm thấy thế nào về nó?).</p>
      <p>Trong hình, mỗi vòng đánh giá lại thấy rằng những người dùng có lực nắm yếu vẫn gặp khó, và tay cầm của ấm dày thêm. Vòng lặp dừng khi các yêu cầu được đáp ứng, không phải khi các nhà thiết kế thích kết quả.</p>
    `,
    cam: { target: [ST.ucd, 0, 0], az: 0, el: 4, dist: 54 }, lit: 'token', look: {}, scene: 'ucd',
    fig: "Chu trình thiết kế lấy người dùng làm trung tâm",
  },
  {
    kicker: "C1.2 · IB Công nghệ thiết kế", title: "Thiết kế bao trùm", sub: "nhiều người nhất có thể sử dụng được",
    body: `
      <p class="lede"><b>Thiết kế bao trùm</b> (inclusive design) làm cho các sản phẩm và môi trường phổ thông dùng được bởi càng nhiều người càng hợp lí, bất kể tuổi, khả năng hay hoàn cảnh, mà không cần điều chỉnh đặc biệt.</p>
      <p>Nó khác với thiết kế <i>cho</i> người khuyết tật (một sản phẩm chuyên biệt cho một nhóm, thường trông như đồ y tế) và với việc thêm <b>công nghệ hỗ trợ</b> sau đó. Khuyết tật có thể vĩnh viễn (một cánh tay), tạm thời (một cánh tay bị gãy) hoặc theo hoàn cảnh (một người cha mẹ đang bế em bé), nên thiết kế cho các trường hợp cực đoan giúp ích cho mọi người. <b>Bảy nguyên tắc của thiết kế phổ quát</b> (Mace và các đồng nghiệp, 1997):</p>
      ${tbl(['principle', 'meaning'], M.UD.map(([a, b]) => [a, b]))}
      <p><b>Khả năng tiếp cận</b> là phần đo được: liệu một người có một khiếm khuyết nào đó có thể dùng sản phẩm hay không, thường do luật pháp và tiêu chuẩn đặt ra.</p>
      <p><b>Ví dụ.</b> Một đoạn dốc ở độ dốc tối đa thông thường 1 : ${R.slope} lên một chiếu nghỉ cao ${R.rise} mm cần chiều dài ${R.rise} × ${R.slope} = ${R.run} mm, độ dốc tan<sup>−1</sup>(1/${R.slope}) = ${f(R.angle, 2)}°, và một bề mặt dài ${r0(R.length)} mm. ${R.steps} bậc thang bên cạnh ngắn hơn nhưng loại trừ người dùng xe lăn, còn đoạn dốc phục vụ cả xe đẩy em bé, xe đẩy hàng và đôi chân mỏi.</p>
    `,
    cam: { target: [ST.ramp, 1.2, 0], az: 22, el: 20, dist: 56 }, lit: 'ramp', look: {}, scene: 'ramp',
    fig: "Một đường dốc và các bậc thang",
  },
  {
    kicker: "C1.3 · IB Công nghệ thiết kế HL", title: "Vượt ra ngoài tính dễ sử dụng", sub: "sự thích thú và cảm xúc",
    body: `
      <p class="lede">Một sản phẩm có thể hoạt động và dễ dùng mà vẫn không được yêu thích. <b>Tháp nhu cầu của người dùng</b> của Patrick Jordan (2000) đặt <b>chức năng</b> ở đáy, <b>tính khả dụng</b> ở trên nó và <b>niềm vui</b> ở đỉnh: khi một sản phẩm đã hoạt động và dùng được, mọi người muốn nó là một niềm vui.</p>
      <p>Jordan mô tả <b>bốn niềm vui</b> mà một sản phẩm có thể mang lại, ở đây cho một cái ấm đun nước:</p>
      ${tbl(['pleasure', 'from', "một chiếc ấm đun mang lại điều đó"], M.PLEASURES.map(([a, b, c]) => [`<b>niềm vui ${a}</b>`, b, c]))}
      <p><b>Thiết kế cảm xúc</b> của Donald Norman (2004) mô tả ba mức mà con người phản ứng: <b>bản năng</b> (phản ứng tức thì với vẻ ngoài, cảm giác và âm thanh), <b>hành vi</b> (trải nghiệm sử dụng) và <b>suy ngẫm</b> (ý nghĩa, hình ảnh bản thân, kỉ niệm). Cùng một sản phẩm có thể làm vui ở một mức và gây phiền ở mức khác.</p>
      <p>Niềm vui mang tính chủ quan và phụ thuộc vào văn hóa, tuổi tác và tính cách, nên nó được nghiên cứu cùng người dùng: các thang điểm về phản ứng cảm xúc, phỏng vấn về sự gắn bó, và quan sát những gì mọi người giữ lại, sửa chữa và khoe. Các sản phẩm mà mọi người gắn bó được giữ lâu hơn, điều này gắn niềm vui với tính bền vững.</p>
    `,
    cam: { target: [ST.pleasure, 3.0, 0], az: 0, el: 20, dist: 38 }, lit: 'pleasure', look: {}, scene: 'pleasure',
    fig: "Hệ thống phân cấp của Jordan và bốn loại thích thú",
  },
];

const pf = s => M.pct(M.seatP(M.U(s, 'seat')), P);
export const PLATES = {
  row: { text: "Bảy người đàn ông của một quần thể giả định, ở các bách phân vị 1, 5, 25, 50, 75, 95 và 99 về chiều cao. Hai người mờ nhạt nằm ngoài khoảng 5–95.", facts: () => M.ROW.map(p => [`${p}th`, `${r0(M.pct(p, S))} mm`]) },
  range: { text: "Bách phân vị 5 đến 95: 90% ở giữa của quần thể, dải mà hầu hết các sản phẩm được thiết kế để vừa.", facts: () => [['5th', `${r0(M.P5)} mm`], ['95th', `${r0(M.P95)} mm`]] },
  stature: { text: "Chiều cao: khoảng cách thẳng đứng từ sàn đến đỉnh đầu, khi đứng thẳng, chân trần.", facts: s => { const p = M.ROW[M.cycle(s, 'crowd', M.ROW.length).k]; return [['percentile', `${p}th`], ['stature', `${r0(M.pct(p, S))} mm`]]; } },
  body: { text: "Một người đàn ông ở bách phân vị 50 của cùng quần thể, với tỉ lệ cơ thể theo các sách nhân trắc học.", facts: () => [['stature', `${r0(B.stature)} mm`]] },
  static: { text: "Dữ liệu tĩnh: được đo trên một cơ thể đứng yên ở tư thế chuẩn.", facts: () => [["độ cao mắt", `${r0(B.eye)} mm`], ["chiều cao vai", `${r0(B.shoulder)} mm`], ["chiều cao khuỷu tay", `${r0(B.elbow)} mm`]] },
  reach: { text: "Dữ liệu động: vùng với tới của một cánh tay duỗi thẳng vung ra phía trước và lên từ vai.", facts: s => [["chiều cao tay nắm hiện tại", `${r0(M.gripAt(M.armAngle(M.U(s, 'measure'))))} mm`], ["tầm với nắm theo chiều dọc", `${r0(B.reachUp)} mm`]] },
  normal: { text: "Chiều cao của quần thể dưới dạng một đường cong chuẩn: độ cao của đường cong là tỉ lệ đàn ông trong mỗi dải 10 mm.", facts: () => [['mean', `${S.mu} mm`], ["độ lệch chuẩn", `${S.sd} mm`]] },
  band: { text: "Bách phân vị 5 đến 95, được tô bóng: 90% diện tích dưới đường cong.", facts: () => [['5th', `${r0(M.P5)} mm`], ['95th', `${r0(M.P95)} mm`], ['z', `±${f(M.Z95, 3)}`]] },
  marker: { text: "Một bách phân vị quét qua quần thể: chiều cao mà p% đàn ông thấp hơn nó.", facts: s => { const p = M.sweep(M.U(s, 'curve'), 1.5, 98.5), x = M.pct(p, S); return [['percentile', `${f(p, 0)}th`], ['stature', `${r0(x)} mm`], ['z', f((x - S.mu) / S.sd, 2)]]; } },
  man: { text: "Một người đàn ông cao bằng vạch đánh dấu, phần lớn thời gian nằm giữa các đường bách phân vị 5 và 95.", facts: s => [['stature', `${r0(M.pct(M.sweep(M.U(s, 'curve'), 1.5, 98.5), S))} mm`]] },
  chair: { text: "Đế và cột khí bên ngoài, cố định.", facts: () => [] },
  seatpan: { text: "Mặt ngồi và tựa lưng, được nâng lên và hạ xuống trên cột khí để vừa với người dùng.", facts: s => [["chiều cao ghế ngồi", `${r0(pf(s) + M.SHOE)} mm (kể cả giày)`], ['range', `${r0(M.SEAT_LO)}–${r0(M.SEAT_HI)} mm`]] },
  user: { text: "Những người dùng từ bách phân vị 5 đến 95 về chiều cao khuỷu chân sau gối lần lượt ngồi xuống.", facts: s => [['percentile', `${f(M.seatP(M.U(s, 'seat')), 0)}th`], ["chiều cao khoeo chân", `${r0(pf(s))} mm`]] },
  limits: { text: "Các chiều cao khuỷu chân sau gối ở bách phân vị 5 và 95: hai đầu của phạm vi điều chỉnh, trước khi cộng dung sai giày.", facts: () => [['5th', `${r0(M.POP5)} mm`], ['95th', `${r0(M.POP95)} mm`], ['travel', `${r0(M.SEAT_RANGE)} mm`]] },
  workstation: { text: "Một chiếc bàn và ghế ở các chiều cao thông dụng.", facts: () => [['seat', `${M.DESK.seat} mm`], ['desk', `${M.DESK.desk} mm`]] },
  sitter: { text: "Một người đàn ông ở bách phân vị 50, đang ngồi. Đầu ông cúi xuống khi màn hình quá thấp so với riêng đôi mắt.", facts: () => [["chiều cao mắt, khi ngồi", `${r0(M.DESK.eye)} mm`]] },
  screen: { text: "Màn hình: một chiếc laptop trên bàn, rồi một màn hình được nâng lên trên một cánh tay đỡ.", facts: () => M.SCREENS.map(s => [s.name, `cao ${s.c} mm, cách ${s.d} mm`]) },
  sight: { text: "Đường ngắm, và phương ngang để đo từ đó.", facts: () => [['laptop', `dưới ${f(M.GAZE.laptop, 1)}°`], ['monitor', `dưới ${f(M.GAZE.monitor, 1)}°`], ["mô-men ở cổ, khi dùng máy tính xách tay", `${f(M.neckMoment(M.bow(M.GAZE.laptop)), 2)} N m`]] },
  hob: { text: "Một bếp nấu có bốn họng đặt thành hình vuông.", facts: () => [] },
  knobs: { text: "Bốn núm: trước tiên xếp thành hàng, rồi bố trí thành hình vuông khớp với các bếp (ánh xạ tự nhiên).", facts: s => [['layout', M.U(s, 'mapping') < 0.46 || M.U(s, 'mapping') > 0.96 ? "hàng: cần có nhãn" : "được ánh xạ: hiển nhiên"]] },
  link: { text: "Núm xoay điều khiển họng nào.", facts: () => [] },
  answers: { text: `Các câu trả lời cho một mục Likert, đến từng cái một (khảo sát giả định với ${M.N} người dùng).`, facts: s => { const c = M.countsAt(M.arrived(M.U(s, 'survey'))); return c.map((n, i) => [`${i + 1}: ${M.LIKERT[i]}`, `${n}`]); } },
  mean: { text: "Giá trị trung bình của các câu trả lời cho đến giờ. Với dữ liệu thứ bậc, trung vị an toàn hơn.", facts: () => [['mean', f(M.MEAN, 3)], ['median', `${M.MEDIAN}`], ['mode', `${M.MODE}`]] },
  map: { text: "Một bản đồ đồng cảm: nói, nghĩ, làm và cảm nhận, xung quanh người dùng.", facts: () => [] },
  persona: { text: `${M.PERSONA.name}, persona: hư cấu, nhưng được xây dựng từ nghiên cứu.`, facts: () => [['age', `${M.PERSONA.age}`], ['about', M.PERSONA.about], ['goal', M.PERSONA.goal]] },
  notes: { text: "Các ghi chú từ phỏng vấn và quan sát, mỗi ghi chú được xếp vào một góc phần tư.", facts: () => M.QUADS.map(q => [q, `${M.NOTES.filter(n => n[0] === q).length} notes`]) },
  loop: { text: "Bốn hoạt động của thiết kế lấy người dùng làm trung tâm (ISO 9241-210), dưới dạng một vòng lặp.", facts: () => M.UCD.map(([a], i) => [`${i + 1}`, a]) },
  token: { text: "Nhóm thiết kế đang ở đâu trong vòng lặp.", facts: s => { const { k, u } = M.cycle(s, 'ucd', M.LAPS); return [['iteration', `${k + 1} of ${M.LAPS}`], ['activity', M.UCD[Math.min(3, Math.floor(u * 4))][0]]]; } },
  product: { text: "Cái ấm đang được thiết kế. Tay cầm của nó dày thêm sau mỗi lần đánh giá (vẽ phóng đại).", facts: () => [] },
  ground: { text: "Mặt đất và một chiếu nghỉ phía trên nó.", facts: () => [['rise', `${R.rise} mm`]] },
  ramp: { text: `Một đoạn dốc 1 : ${R.slope}, độ dốc tối đa thông thường cho người dùng xe lăn.`, facts: () => [['run', `${R.run} mm`], ['angle', `${f(R.angle, 2)}°`], ['length', `${r0(R.length)} mm`]] },
  steps: { text: "Các bậc thang dẫn đến cùng chiếu nghỉ: ngắn hơn, nhưng loại trừ người dùng xe lăn.", facts: () => [['risers', `${R.steps} × ${R.step} mm`]] },
  wheelchair: { text: "Một người dùng xe lăn, đi lên đoạn dốc rồi quay lại.", facts: () => [] },
  need0: { text: "Chức năng: sản phẩm làm đúng việc nó dành cho.", facts: () => [] },
  need1: { text: "Tính khả dụng: dùng hiệu quả, năng suất và dễ chịu.", facts: () => [] },
  pleasure: { text: "Niềm vui: đỉnh của tháp Jordan, chỉ đạt được khi hai tầng dưới đã được đáp ứng.", facts: () => [] },
  four: { text: "Bốn loại thích thú của Jordan, lần lượt.", facts: s => { const p = M.PLEASURES[M.cycle(s, 'pleasure', 4).k]; return [[`${p[0]}-pleasure`, p[1]], ['example', p[2]]]; } },
};
