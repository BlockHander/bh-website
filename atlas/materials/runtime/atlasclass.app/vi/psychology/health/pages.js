// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; diagnostic rules are DSM-5-TR's, in paraphrase.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const srrs = tbl(["biến cố cuộc sống", "đơn vị thay đổi cuộc sống"], M.SRRS.map(e => [e.ev, e.lcu]));
const via = tbl(['virtue', 'strengths'], M.VIRTUES.map(v => [v.name, v.strengths.join(', ')]));
const cats = tbl(["chương DSM-5-TR", 'examples'], M.CATS.map(c => [c.name, c.ex]));
const pds = tbl(['cluster', 'disorder', "đặc điểm cốt lõi"], M.CLUSTERS.flatMap(c => c.pds.map(([n, t], j) => [j ? '' : `${c.key}: ${c.kind}`, n, t])));
const crossAt = M.DIATH.map(d => Math.max(M.THRESH - d, 0));
const [rb, rc, rg] = M.TRAJ;

export const PAGES = [
  {
    kicker: "Chương 5", title: "Sức khỏe tâm thần và thể chất", sub: "căng thẳng, sức khỏe tinh thần, các rối loạn và cách điều trị",
    body: `
      <p class="lede">Tâm trí và cơ thể là một hệ thống. Điều ta nghĩ và cảm thay đổi cách cơ thể hoạt động, và trạng thái của cơ thể thay đổi cách ta nghĩ và cảm. Đơn vị này theo dõi mối liên hệ ấy từ căng thẳng thường ngày đến các rối loạn tâm lý nghiêm trọng và cách chúng được điều trị.</p>
      <p>Hình cho thấy bức tranh nổi tiếng nhất về nó: <b>hội chứng thích nghi chung</b> của Hans Selye. Một tác nhân gây căng thẳng bắt đầu và không dừng. Sức đề kháng của cơ thể trước hết giảm, rồi tăng lên trên mức bình thường và giữ vững, và cuối cùng, nếu tác nhân kéo dài đủ lâu, cạn xuống dưới mức ban đầu.</p>
      <p>Chương này lần lượt bàn về: <b>tâm lý học sức khỏe</b> và căng thẳng (5.1), <b>tâm lý học tích cực</b> (5.2), cách các nhà tâm lý học <b>giải thích và phân loại</b> các rối loạn (5.3), các <b>nhóm rối loạn</b> chính trong DSM-5-TR (5.4), và các <b>phương pháp điều trị</b>, tâm lý và y sinh (5.5).</p>
      <p>Kỳ thi AP dành cho đơn vị này 15–25% trọng số. Hãy chờ các tình huống: các triệu chứng của một người cần khớp với một rối loạn, một chiến lược đối phó cần gọi tên, một nghiên cứu về một phương pháp điều trị cần đánh giá, một giai đoạn của phản ứng căng thẳng cần nhận diện.</p>`,
    cam: { target: [ST.gas - 0.8, 3.2, 0], az: -6, el: 8, dist: 42 }, lit: 'gascurve', look: {}, scene: 'gas',
    fig: "Hội chứng thích nghi chung",
  },
  {
    kicker: '5.1', title: "Căng thẳng và tác nhân gây căng thẳng", sub: "tâm lý học sức khỏe, sự đánh giá, và ba loại tác nhân gây căng thẳng",
    body: `
      <p class="lede"><b>Tâm lý học sức khỏe</b> nghiên cứu cách các yếu tố tâm lý, hành vi và xã hội ảnh hưởng đến sức khỏe thể chất và bệnh tật. Chủ đề trung tâm của nó là <b>căng thẳng</b>: quá trình ta đánh giá và phản ứng với những sự kiện, gọi là <b>tác nhân gây căng thẳng</b>, mà ta thấy là đe dọa hoặc thử thách.</p>
      <p><b>Sự đánh giá</b> quan trọng không kém bản thân sự kiện (Richard Lazarus). Cùng một bài thi có thể là mối đe dọa với học sinh này và là thử thách với học sinh khác. Căng thẳng tạo động lực và được cảm nhận như một thử thách là <b>căng thẳng tích cực (eustress)</b> (thuật ngữ của Selye); căng thẳng gây hại là <b>căng thẳng tiêu cực (distress)</b>.</p>
      <p>Tác nhân gây căng thẳng có ba loại, như trong hình:</p>
      <ul>
        <li><b>Thảm họa</b>: những sự kiện quy mô lớn, không thể đoán trước và nhiều người cùng trải qua, như động đất, bão và chiến tranh.</li>
        <li><b>Biến cố lớn trong cuộc sống</b>: người thân qua đời, ly hôn, chuyển nhà, công việc mới. Ngay cả những thay đổi vui cũng đòi hỏi phải thích nghi. <b>Thang đánh giá tái thích nghi xã hội</b> của Holmes và Rahe (1967) gán cho mỗi sự kiện trong ${M.SRRS_N} sự kiện một số đơn vị thay đổi cuộc sống:</li>
      </ul>
      ${srrs}
      <ul>
        <li><b>Phiền toái hằng ngày</b>: kẹt xe, mất điện thoại, một cuộc cãi vã. Mỗi việc đều nhỏ, nhưng chúng cộng dồn và có thể hại sức khỏe không kém những sự kiện lớn hơn.</li>
      </ul>
      <p>Những lựa chọn cũng có thể là tác nhân gây căng thẳng: xung đột <b>hướng tới – hướng tới</b> (hai lựa chọn đều tốt), xung đột <b>tránh – tránh</b> (hai lựa chọn đều xấu), và xung đột <b>hướng tới – tránh</b> (một lựa chọn có cả mặt tốt lẫn mặt xấu).</p>
      <p><b>Trải nghiệm bất lợi thời thơ ấu (ACE)</b>, như bị lạm dụng, bị bỏ mặc, hoặc một thành viên trong gia đình mắc bệnh tâm thần, sử dụng chất gây nghiện hay bị giam giữ, là những tác nhân gây căng thẳng có ảnh hưởng lâu dài. Nghiên cứu ACE của CDC–Kaiser Permanente (Felitti và cộng sự, 1998) tìm thấy mô hình liều lượng – đáp ứng: người trưởng thành báo cáo càng nhiều loại bất lợi thời thơ ấu thì nguy cơ mắc bệnh thể chất và tâm thần về sau càng cao.</p>`,
    cam: { target: [ST.stressors, 3.6, 0], az: -10, el: 14, dist: 52 }, lit: 'lifechanges', look: {}, scene: 'stressors',
    fig: "Ba loại tác nhân gây căng thẳng",
  },
  {
    kicker: '5.1', title: "Cơ thể khi căng thẳng", sub: "đánh hay chạy, và hội chứng thích nghi chung",
    body: `
      <p class="lede">Phản ứng căng thẳng được tạo ra cho những tình huống khẩn cấp ngắn. Walter Cannon gọi nó là <b>chiến hay chạy</b>; ngày nay nó thường được gọi là <b>chiến, chạy hay đứng im</b>.</p>
      <p>Hai hệ thống đảm nhận nó. <b>Hệ thần kinh giao cảm</b> báo cho phần trong của tuyến thượng thận (tủy thượng thận) tiết epinephrine và norepinephrine: nhịp tim, nhịp thở và đường huyết tăng trong vài giây. Chậm hơn, <b>vùng dưới đồi</b> báo cho <b>tuyến yên</b>, tuyến này báo cho phần ngoài của tuyến thượng thận (vỏ thượng thận) tiết <b>cortisol</b>: đó là trục HPA.</p>
      <p>Hans Selye thấy cùng một khuôn mẫu phản ứng với nhiều tác nhân gây căng thẳng khác nhau và đặt tên là <b>hội chứng thích nghi chung</b> (GAS). Hình minh họa dạng của ba giai đoạn của nó:</p>
      <ul>${M.PHASES.map(p => `<li><b>${p.name}</b>: ${p.text}.</li>`).join('')}</ul>
      <p>Huy động cơ thể cho tình huống khẩn cấp là thích nghi; ở lại trong trạng thái huy động thì không. Căng thẳng kéo dài ức chế hệ miễn dịch, đó là lý do người bị căng thẳng hay bị cảm lạnh hơn và lành chậm hơn. Lĩnh vực nghiên cứu những mối liên hệ này giữa tâm trí, hệ thần kinh và hệ miễn dịch là <b>tâm thần kinh miễn dịch học</b>. Căng thẳng mạn tính cũng gắn với bệnh tim, huyết áp cao (tăng huyết áp) và đau đầu.</p>`,
    cam: { target: [ST.gas - 0.6, 3.0, 0], az: 6, el: 6, dist: 40 }, lit: 'phases', look: {}, scene: 'gas',
    fig: "Báo động, kháng cự, kiệt quệ",
  },
  {
    kicker: '5.1', title: "Đối phó với căng thẳng", sub: "tập trung vào vấn đề, tập trung vào cảm xúc, và chăm sóc – kết bạn",
    body: `
      <p class="lede"><b>Đối phó</b> (coping) là cách ta giảm căng thẳng bằng các phương pháp cảm xúc, nhận thức hoặc hành vi. Richard Lazarus và Susan Folkman (1984) chia nó thành hai loại.</p>
      <ul>
        <li><b>Đối phó tập trung vào vấn đề</b> tấn công thẳng vào tác nhân gây căng thẳng: lập kế hoạch học, nhờ giáo viên giúp, bỏ một công việc tệ. Nó hiệu quả nhất khi tình huống có thể thay đổi, và những người có cảm giác <b>kiểm soát</b> dùng nó nhiều hơn. Trong hình, chính tác nhân gây căng thẳng thu nhỏ lại.</li>
        <li><b>Đối phó tập trung vào cảm xúc</b> thay đổi phản ứng thay vì tác nhân: đánh giá lại tình huống, tập thể dục, thiền, nói chuyện với bạn, hoặc dùng thuốc nhằm giảm phản ứng cảm xúc căng thẳng. Nó phù hợp với những tác nhân không thể thay đổi, như một cái chết. Trong hình, tác nhân giữ nguyên kích cỡ, nhưng đồng hồ đo mức khổ sở hạ xuống. Một số hình thức không lành mạnh: chối bỏ, hoặc dùng rượu để trốn tránh.</li>
      </ul>
      <p><b>Chăm sóc và kết bạn</b> (tend and befriend, Shelley Taylor và các đồng nghiệp, 2000) là phản ứng căng thẳng thứ hai bên cạnh chiến hay chạy: bảo vệ con cái (chăm sóc) và tìm sự hỗ trợ xã hội (kết bạn), thấy rõ ở phụ nữ và gắn với hormone oxytocin. Hỗ trợ xã hội là một trong những tấm đệm mạnh nhất chống lại căng thẳng; người có các mối quan hệ gần gũi thường khỏe mạnh hơn.</p>
      <p>Các tấm đệm khác: tập thể dục nhịp điệu, thư giãn và thiền, ngủ đủ giấc, và cảm giác kiểm soát được các sự việc.</p>`,
    cam: { target: [ST.coping, 1.2, 0], az: -6, el: 16, dist: 60 }, lit: 'problem', look: {}, scene: 'coping',
    fig: "Ba cách đối phó",
  },
  {
    kicker: '5.2', title: "Tâm lý học tích cực", sub: "hạnh phúc, lòng biết ơn và điểm mạnh tính cách",
    body: `
      <p class="lede">Phần lớn lịch sử của mình, tâm lý học nghiên cứu điều trục trặc. <b>Tâm lý học tích cực</b>, do Martin Seligman và Mihaly Csikszentmihalyi khởi xướng (2000), nghiên cứu điều giúp con người và cộng đồng phát triển thịnh vượng.</p>
      <p>Nó có ba trụ cột: <b>trải nghiệm chủ quan tích cực</b> (hạnh phúc, mãn nguyện, hy vọng), <b>đặc điểm cá nhân tích cực</b> (các điểm mạnh tính cách và đức hạnh), và <b>thể chế tích cực</b> (gia đình, trường học và cộng đồng nuôi dưỡng chúng).</p>
      <p><b>Hạnh phúc chủ quan</b> là phán đoán của chính một người về hạnh phúc và sự hài lòng với cuộc sống của họ. Những thực hành đơn giản làm nó tăng lên: <b>lòng biết ơn</b> (ghi nhận điều mình biết ơn, viết thư cảm ơn), những hành động tử tế, và tận hưởng những khoảnh khắc đẹp.</p>
      <p>Christopher Peterson và Seligman (2004) phân loại ${M.N_STRENGTHS} <b>điểm mạnh tính cách</b> dưới ${M.VIRTUES.length} <b>đức hạnh</b> được coi trọng ở mọi nền văn hóa. Hình xếp chúng chồng lên nhau; lòng biết ơn là một trong những điểm mạnh của sự siêu việt. Những người phát huy <b>điểm mạnh đặc trưng</b> của mình, những điểm tiêu biểu nhất ở họ, báo cáo hạnh phúc và hạnh phúc chủ quan cao hơn.</p>
      ${via}
      <p>Tâm lý học tích cực không phủ nhận đau khổ; nó bổ sung việc nghiên cứu các điểm mạnh vào việc nghiên cứu các vấn đề.</p>`,
    cam: { target: [ST.strengths + 0.4, 2.4, 0], az: -8, el: 12, dist: 54 }, lit: 'strength', look: {}, scene: 'strengths',
    fig: "Sáu đức tính, hai mươi bốn điểm mạnh",
  },
  {
    kicker: '5.2', title: "Khả năng phục hồi tâm lý và phát triển sau sang chấn", sub: "điều xảy ra sau nghịch cảnh",
    body: `
      <p class="lede">Sau một mất mát hay một sang chấn, hầu hết mọi người không suy sụp. <b>Khả năng phục hồi tâm lý</b> là khả năng đối phó và hồi phục sau căng thẳng và nghịch cảnh.</p>
      <p>Hình cho thấy ba diễn tiến minh họa của hoạt động thường ngày sau một biến cố bất lợi:</p>
      <ul>
        <li><b>${rb.name}</b> (đỏ): giảm nhẹ trong thời gian ngắn, rồi hoạt động ổn định. Các nghiên cứu về mất người thân và sang chấn, đáng chú ý là của George Bonanno, cho thấy đây là kiểu phổ biến nhất.</li>
        <li><b>${rc.name}</b>: sụt giảm sâu, rồi từ từ trở lại mức ban đầu của người đó.</li>
        <li><b>${rg.name}</b> (xanh): sau cuộc vật lộn, hoạt động kết thúc ở mức cao hơn lúc bắt đầu. Richard Tedeschi và Lawrence Calhoun đặt tên cho nó: sự thay đổi tích cực đến từ việc vật lộn với một cuộc khủng hoảng cuộc sống đầy thử thách, như trân trọng cuộc sống sâu sắc hơn, các mối quan hệ gần gũi hơn, cảm giác về sức mạnh cá nhân, những khả năng mới, hoặc thay đổi về tinh thần.</li>
      </ul>
      <p>Khả năng phục hồi tâm lý là điều bình thường, không phải một món quà hiếm có. Nó được xây từ những điều các trang trước đã nêu: hỗ trợ xã hội, cảm giác kiểm soát, sự lạc quan, đối phó tập trung vào vấn đề khi có thể thay đổi, và các điểm mạnh tính cách như hy vọng và sự kiên trì.</p>`,
    cam: { target: [ST.bounce - 0.6, 3.0, 0], az: -6, el: 6, dist: 44 }, lit: 'resilience', look: {}, scene: 'bounce',
    fig: "Uốn cong chứ không gãy",
  },
  {
    kicker: '5.3', title: "Rối loạn tâm lý là gì?", sub: "lệch chuẩn, gây khổ tâm, rối loạn chức năng; DSM-5-TR",
    body: `
      <p class="lede"><b>Rối loạn tâm lý</b> là một hội chứng được đánh dấu bằng sự xáo trộn có ý nghĩa lâm sàng trong suy nghĩ, cảm xúc hoặc hành vi của một người.</p>
      <p>Ba câu hỏi giúp quyết định hành vi có bị rối loạn hay không:</p>
      <ul>
        <li><b>Lệch chuẩn</b>: nó có khác với chuẩn mực văn hóa của người đó không? Chuẩn mực khác nhau giữa các nền văn hóa và thay đổi theo thời gian, nên chỉ lệch chuẩn thôi là chưa đủ.</li>
        <li><b>Gây đau khổ</b>: nó có gây đau khổ đáng kể cho người đó (hoặc người khác) không?</li>
        <li><b>Rối loạn chức năng</b> (không thích nghi): nó có cản trở đời sống hằng ngày, như công việc, trường học hay các mối quan hệ không?</li>
      </ul>
      <p>Ở Hoa Kỳ, các nhà lâm sàng chẩn đoán bằng <b>${M.DSM.ed}</b> (<i>Cẩm nang Chẩn đoán và Thống kê các Rối loạn Tâm thần</i>, ấn bản thứ năm, bản sửa đổi văn bản), do ${M.DSM.by} xuất bản năm ${M.DSM.year}. Nó mô tả mỗi rối loạn theo các triệu chứng và thời gian kéo dài; với hầu hết các rối loạn nó không nêu nguyên nhân. Việc chẩn đoán đòi hỏi được đào tạo chuyên sâu và các công cụ chẩn đoán dựa trên bằng chứng, và cả hai bộ cẩm nang được cập nhật thường xuyên khi nghiên cứu và thực hành tiến bộ. Trên bình diện quốc tế, <b>${M.DSM.icd}</b> của ${M.DSM.icdBy} đóng vai trò tương tự. Một chẩn đoán chỉ hữu ích nếu nó <b>đáng tin cậy</b> (các nhà lâm sàng đồng ý với nhau) và <b>có giá trị</b> (nó dự đoán diễn tiến và phương pháp điều trị có hiệu quả).</p>
      <p>Hình xếp lên giá mười chương của cẩm nang mà đơn vị này đề cập:</p>
      ${cats}
      <p>Các nhãn giúp nhà lâm sàng trao đổi, lập kế hoạch điều trị và nghiên cứu. Chúng cũng có thể gây kỳ thị và định hình cách người khác nhìn một người; một chẩn đoán có ích hay có hại phụ thuộc vào rối loạn, con người, và các chuẩn mực văn hóa, sự kỳ thị, phân biệt chủng tộc, phân biệt giới tính, phân biệt tuổi tác và phân biệt đối xử. Hãy dùng ngôn ngữ đặt con người lên trước: một người <i>mắc</i> tâm thần phân liệt, chứ không phải ‘một kẻ tâm thần phân liệt’.</p>`,
    cam: { target: [ST.shelf, 2.4, 0], az: -10, el: 12, dist: 58 }, lit: 'volumes', look: {}, scene: 'shelf',
    fig: "Các nhóm chẩn đoán của cuốn sổ tay",
  },
  {
    kicker: '5.3', title: "Giải thích các rối loạn", sub: "các quan điểm, mô hình sinh – tâm lý – xã hội, tố bẩm – căng thẳng",
    body: `
      <p class="lede">Mỗi quan điểm của tâm lý học đưa ra cách giải thích riêng về rối loạn và điểm can thiệp riêng.</p>
      ${tbl(['perspective', "một rối loạn đến từ"], [
        ["Sinh học", "gen, cấu trúc não, chất dẫn truyền thần kinh, hormone"],
        ["Phân tâm học", "xung đột vô thức, thường từ thời thơ ấu"],
        ["Hành vi", "học tập: điều kiện hóa và củng cố"],
        ["Nhận thức", "suy nghĩ và niềm tin thích nghi kém"],
        ["Nhân văn", "sự phát triển bị chặn: thiếu hỗ trợ xã hội, không thể hiện thực hóa tiềm năng, sự không nhất quán giữa bản thân và trải nghiệm"],
        ["Tiến hóa", "những hành vi và quá trình tinh thần làm giảm cơ hội sống sót"],
        ["Xã hội – văn hóa", "văn hóa, nghèo đói, gia đình, phân biệt đối xử"],
      ])}
      <p>Quan điểm ngày nay kết hợp chúng. Hầu hết nhà tâm lý học theo cách tiếp cận <b>tích hợp</b> (eclectic), dùng nhiều hơn một quan điểm để chẩn đoán và điều trị. <b>Mô hình sinh học – tâm lý – xã hội</b> cho rằng các yếu tố sinh học, tâm lý và xã hội – văn hóa tương tác để tạo ra một rối loạn. <b>Mô hình tố bẩm – căng thẳng</b> mô tả cách thức: một <b>tố bẩm</b> (diathesis, khuynh hướng dễ mắc, như gen hay trải nghiệm thuở nhỏ) làm một người dễ tổn thương, và một rối loạn xuất hiện khi có đủ <b>căng thẳng</b> bổ sung.</p>
      <p>Trong hình (đơn vị giả định), bốn người mang các tố bẩm ${M.DIATH.join(', ')}, và cùng một mức căng thẳng tăng lên đến ${M.STRESS_MAX} với tất cả họ. Rối loạn xuất hiện ở ${M.THRESH}. Người dễ tổn thương nhất vượt ngưỡng ở mức căng thẳng ${crossAt[3]}, người kế tiếp ở ${crossAt[2]}, người kế tiếp ở ${crossAt[1]}; người ít dễ tổn thương nhất không bao giờ vượt, vì họ cần tới ${crossAt[0]}.</p>
      <p>Đây là lý do cặp sinh đôi cùng trứng có thể khác nhau: cùng gen, căng thẳng khác. Đó cũng là lý do cùng một căng thẳng tác động đến mọi người rất khác nhau.</p>`,
    cam: { target: [ST.ds, 2.4, 0], az: -10, el: 12, dist: 44 }, lit: 'diathesis', look: {}, scene: 'ds',
    fig: "Tính dễ tổn thương cộng với căng thẳng",
  },
  {
    kicker: '5.4', title: "Rối loạn phát triển thần kinh và phổ tâm thần phân liệt", sub: "ADHD, rối loạn phổ tự kỷ, tâm thần phân liệt",
    body: `
      <p class="lede"><b>Rối loạn phát triển thần kinh</b> bắt đầu từ thời thơ ấu, khi não đang phát triển.</p>
      <ul>
        <li><b>Rối loạn tăng động giảm chú ý (ADHD)</b>: một khuôn mẫu dai dẳng của việc thiếu chú ý và/hoặc tăng động – bốc đồng gây cản trở hoạt động, với nhiều triệu chứng xuất hiện trước 12 tuổi và ở nhiều hơn một môi trường (chẳng hạn ở nhà và ở trường).</li>
        <li><b>Rối loạn phổ tự kỷ (ASD)</b>: những khó khăn dai dẳng trong giao tiếp và tương tác xã hội, cùng với các khuôn mẫu hành vi, sở thích hoặc hoạt động bị hạn hẹp, lặp đi lặp lại. ‘Phổ’: mức độ nặng và sự hỗ trợ cần thiết rất khác nhau.</li>
      </ul>
      <p><b>Tâm thần phân liệt</b> là một rối loạn loạn thần: mất tiếp xúc với thực tại. DSM-5-TR đòi hỏi hai hoặc nhiều hơn trong năm triệu chứng trong một phần đáng kể của một tháng (ít nhất một trong ba triệu chứng đầu), với các dấu hiệu kéo dài ít nhất sáu tháng:</p>
      <ul>
        <li><b>Triệu chứng dương tính</b> (có thêm điều gì): <b>hoang tưởng</b> (niềm tin sai, như bị hại hay tự đại), <b>ảo giác</b> (tri giác sai, thường gặp nhất là nghe thấy giọng nói), và <b>lời nói vô tổ chức</b> (word salad).</li>
        <li>Hành vi vô tổ chức nghiêm trọng hoặc <b>căng trương lực</b>: căng trương lực có thể là sự kích động, cử động vô mục đích (triệu chứng dương tính), hoặc sự sững sờ, không có cử động (triệu chứng âm tính).</li>
        <li><b>Triệu chứng âm tính</b> (thiếu mất điều gì): <b>cảm xúc phẳng lặng</b>, giảm lời nói, mất động lực.</li>
      </ul>
      <p>Tâm thần phân liệt có thể cấp tính (đột ngột, thường sau căng thẳng) hoặc mạn tính (phát triển chậm và kéo dài). Nguyên nhân gồm cả sinh học và môi trường. Nguy cơ tăng theo mức độ họ hàng di truyền với người mắc tâm thần phân liệt, và theo việc phơi nhiễm virus trước sinh; ảnh chụp não của nhiều bệnh nhân cho thấy các não thất chứa dịch bị giãn to. <b>Giả thuyết dopamine</b> liên hệ triệu chứng dương tính với tín hiệu dopamine hoạt động quá mức: khe synapse trong hình, nơi dopamine (màu đỏ) đi sang các thụ thể và được thu hồi trở lại. Thuốc chẹn thụ thể dopamine làm giảm triệu chứng dương tính.</p>`,
    cam: { target: [ST.synapse - 0.6, 3.4, 0], az: -10, el: 8, dist: 34 }, lit: 'nt', look: { ssri: 0 }, scene: 'synapse',
    fig: "Một synapse dopamine",
  },
  {
    kicker: '5.4', title: "Rối loạn trầm cảm và rối loạn lưỡng cực", sub: "trầm cảm nặng, trầm cảm dai dẳng, lưỡng cực I và II",
    body: `
      <p class="lede">Rối loạn khí sắc là những rối loạn cảm xúc kéo dài. Hình cho thấy các diễn tiến minh họa trong hai năm so với khoảng bình thường điển hình (xanh).</p>
      <ul>
        <li><b>Rối loạn trầm cảm nặng</b>: năm hoặc nhiều hơn trong chín triệu chứng, kéo dài ít nhất hai tuần, hầu như mỗi ngày, trong đó có tâm trạng chán nản hoặc mất hứng thú hay niềm vui (mất khoái cảm). Các triệu chứng khác: thay đổi giấc ngủ, khẩu vị hoặc cân nặng; mệt mỏi; cảm giác vô giá trị hoặc tội lỗi; khó tập trung; ý nghĩ về cái chết hoặc tự sát.</li>
        <li><b>Rối loạn trầm cảm dai dẳng</b>: tâm trạng chán nản phần lớn trong ngày, nhiều ngày hơn là không, trong ít nhất hai năm (một năm ở trẻ em và thanh thiếu niên). Nhẹ hơn nhưng kéo dài hơn.</li>
        <li><b>Rối loạn lưỡng cực I</b>: ít nhất một <b>giai đoạn hưng cảm</b>, kéo dài một tuần hoặc hơn với tâm trạng và năng lượng tăng cao hoặc cáu kỉnh bất thường, kèm tự cao, ít cần ngủ, ý nghĩ dồn dập, nói nhanh và hành vi liều lĩnh. Hầu hết người mắc cũng có các giai đoạn trầm cảm.</li>
        <li><b>Rối loạn lưỡng cực II</b>: ít nhất một giai đoạn <b>hưng cảm nhẹ</b> (nhẹ hơn, ít nhất bốn ngày) và ít nhất một giai đoạn trầm cảm nặng, nhưng không bao giờ có giai đoạn hưng cảm hoàn toàn.</li>
      </ul>
      <p>Các cách giải thích: <b>sinh học</b> (nguy cơ di truyền, đặc biệt mạnh với rối loạn lưỡng cực; hoạt động thấp của serotonin và norepinephrine trong trầm cảm); <b>nhận thức</b> (<b>sự bất lực học được</b> của Seligman, một <b>phong cách giải thích bi quan</b> đổ lỗi cho những điều xấu là do nguyên nhân ổn định, toàn diện, bên trong, và <b>sự nghiền ngẫm</b>); <b>xã hội</b> (mất mát và căng thẳng, một tố bẩm gặp căng thẳng).</p>
      <p>Trầm cảm làm tăng nguy cơ tự sát. Tại Hoa Kỳ, bất kỳ ai cũng có thể gọi hoặc nhắn tin tới <b>988</b>, đường dây Suicide &amp; Crisis Lifeline.</p>`,
    cam: { target: [ST.mood + 0.4, 3.9, 0], az: -6, el: 6, dist: 44 }, lit: 'mdd', look: {}, scene: 'mood',
    fig: "Các giai đoạn so với khoảng bình thường",
  },
  {
    kicker: '5.4', title: "Rối loạn lo âu và rối loạn ám ảnh cưỡng chế", sub: "nỗi sợ kéo dài quá mức cần thiết, và vì sao sự trốn tránh duy trì nó",
    body: `
      <p class="lede">Lo âu hữu ích khi gặp nguy hiểm. Trong một rối loạn lo âu, nó quá mức, dai dẳng và không tương xứng với mối đe dọa thực tế.</p>
      <ul>
        <li><b>Ám sợ đặc hiệu</b>: nỗi sợ dữ dội, phi lý đối với một vật hoặc tình huống cụ thể (độ cao, nhện, bay), thường kéo dài sáu tháng trở lên.</li>
        <li><b>Rối loạn lo âu xã hội</b>: nỗi sợ dữ dội với các tình huống xã hội mà ở đó mình có thể bị quan sát và phán xét. Ở Nhật Bản, <b>taijin kyofusho</b> là một dạng gắn với văn hóa: nỗi sợ rằng người khác đánh giá cơ thể mình là không đáng mong muốn, gây khó chịu hay không dễ chịu.</li>
        <li><b>Rối loạn hoảng sợ</b>: các <b>cơn hoảng sợ</b> bất ngờ tái diễn (những đợt sợ hãi dữ dội đạt đỉnh trong vài phút: tim đập mạnh, khó thở, cảm giác đại họa), tiếp theo là một tháng hoặc hơn lo lắng về những cơn nữa. Hoảng sợ có thể có những dạng gắn với văn hóa, như <b>ataque de nervios</b>, chủ yếu gặp ở người gốc Caribe hoặc Iberia.</li>
        <li><b>Chứng sợ khoảng trống</b> (agoraphobia): sợ và tránh những tình huống khó thoát ra hoặc không có sự giúp đỡ, như nơi đông người hoặc phương tiện giao thông công cộng.</li>
        <li><b>Rối loạn lo âu lan tỏa (GAD)</b>: lo lắng quá mức, khó kiểm soát về nhiều thứ, nhiều ngày hơn là không, trong ít nhất sáu tháng.</li>
      </ul>
      <p><b>Rối loạn ám ảnh cưỡng chế (OCD)</b> nay có chương riêng: <b>ám ảnh</b> (những ý nghĩ không mong muốn, xâm nhập, như về sự nhiễm bẩn) và/hoặc <b>cưỡng chế</b> (hành vi hoặc hành động tinh thần lặp lại, như rửa tay hay kiểm tra, được làm để giảm lo âu), tốn nhiều thời gian hoặc gây đau khổ. Các rối loạn liên quan gồm <b>rối loạn tích trữ</b> và rối loạn dị dạng cơ thể (body dysmorphic disorder).</p>
      <p>Cách giải thích theo <b>học tập</b> phù hợp với hình (điểm đánh giá giả định). Nỗi sợ có thể được hình thành qua điều kiện hóa cổ điển; sự trốn tránh sau đó duy trì nó. Rời khỏi tình huống đáng sợ mang lại sự nhẹ nhõm nhanh (màu đỏ): <b>củng cố âm</b>, khiến lần sau càng dễ trốn tránh, nên người đó không bao giờ biết rằng nỗi sợ sẽ nguôi đi. Ở lại (màu xanh lam) cho thấy nó nguôi. Sinh học thêm một khuynh hướng: hạch hạnh nhân phản ứng quá mức và nguy cơ di truyền.</p>`,
    cam: { target: [ST.anxiety - 0.8, 3.2, 0], az: -6, el: 6, dist: 42 }, lit: 'escape', look: { expo: 0 }, scene: 'anxiety',
    fig: "Trốn tránh giữ nỗi sợ lại",
  },
  {
    kicker: '5.4', title: "Rối loạn sang chấn, phân ly và ăn uống", sub: "PTSD, rối loạn nhận dạng phân ly, chán ăn tâm thần và cuồng ăn tâm thần",
    body: `
      <p class="lede">Ba chương nữa của cẩm nang: các rối loạn xảy ra sau sang chấn, các rối loạn về trí nhớ và bản sắc, và các rối loạn ăn uống.</p>
      <p><b>Các rối loạn liên quan đến sang chấn và căng thẳng.</b> <b>Rối loạn căng thẳng sau sang chấn (PTSD)</b> xảy ra sau khi phơi nhiễm với cái chết thực sự hoặc bị đe dọa, thương tích nghiêm trọng hoặc bạo lực tình dục. Trong hơn một tháng: <b>xâm nhập</b> (hồi tưởng, ác mộng), <b>né tránh</b> những gì gợi nhớ, <b>thay đổi tiêu cực trong suy nghĩ và tâm trạng</b>, và <b>thay đổi trong sự kích thích và phản ứng</b> (cảnh giác quá mức, giật mình thái quá, mất ngủ, cáu kỉnh hoặc thù địch), thường kèm sự tách rời cảm xúc. Các triệu chứng kéo dài từ ba ngày đến một tháng là <b>rối loạn căng thẳng cấp tính</b>. DSM-5-TR đã thêm <b>rối loạn đau buồn kéo dài</b> vào chương này.</p>
      <p><b>Các rối loạn phân ly</b> làm gián đoạn các chức năng vốn được tích hợp của ý thức, trí nhớ và bản sắc.</p>
      <ul>
        <li><b>Mất trí nhớ phân ly</b>: không thể nhớ lại thông tin cá nhân quan trọng, thường về một sang chấn, vượt quá sự quên thông thường; đôi khi kèm <b>trạng thái bỏ đi phân ly</b> (dissociative fugue), đột ngột đi khỏi nhà và mất bản sắc.</li>
        <li><b>Rối loạn đa nhân cách (DID)</b>, trước đây gọi là rối loạn nhân cách đa trạng thái: hai hoặc nhiều trạng thái nhân cách riêng biệt, với những khoảng trống tái diễn trong trí nhớ. Nó hiếm, thường liên quan đến sang chấn nghiêm trọng thời thơ ấu, và việc chẩn đoán còn tranh cãi.</li>
      </ul>
      <p><b>Các rối loạn ăn uống.</b></p>
      <ul>
        <li><b>Chán ăn tâm thần</b>: hạn chế ăn đến mức cân nặng thấp đáng kể, với nỗi sợ tăng cân dữ dội và hình ảnh cơ thể méo mó. Nó có tỉ lệ tử vong cao nhất trong các rối loạn này.</li>
        <li><b>Ăn vô độ tâm thần</b> (bulimia nervosa): lặp lại <b>cơn ăn vô độ</b> theo sau là hành vi bù trừ (nôn, thuốc nhuận tràng, nhịn ăn, tập luyện quá mức), ít nhất một lần mỗi tuần trong ba tháng.</li>
        <li><b>Rối loạn ăn vô độ</b>: lặp lại các cơn ăn vô độ kèm đau khổ, ít nhất một lần mỗi tuần trong ba tháng, <i>không có</i> hành vi bù trừ thường xuyên.</li>
      </ul>`,
    cam: { target: [ST.shelf, 2.6, 0], az: 12, el: 10, dist: 58 }, lit: 'volumes', look: {}, scene: 'shelf',
    fig: "Sang chấn, phân ly, ăn uống",
  },
  {
    kicker: '5.4', title: "Rối loạn nhân cách", sub: "mười kiểu mẫu bền vững, chia thành ba nhóm",
    body: `
      <p class="lede"><b>Rối loạn nhân cách</b> là một kiểu mẫu bền vững, cứng nhắc trong suy nghĩ, cảm xúc và cách quan hệ với người khác, lệch khỏi kỳ vọng văn hóa, bắt đầu từ tuổi vị thành niên hoặc đầu tuổi trưởng thành, và gây khổ tâm hoặc suy giảm chức năng.</p>
      <p>DSM-5-TR chia ${M.PDS.length} rối loạn nhân cách thành ${M.CLUSTERS.length} nhóm. Hình làm sáng từng nhóm lần lượt:</p>
      ${pds}
      <p>Hai rối loạn được chú ý nhiều nhất. <b>Rối loạn nhân cách chống đối xã hội</b> chỉ được chẩn đoán từ 18 tuổi trở lên, với bằng chứng về rối loạn hạnh kiểm trước 15 tuổi: sự coi thường quyền của người khác kéo dài, lừa dối, bốc đồng, hung hăng và thiếu hối hận. Các nghiên cứu về những người có đặc điểm chống đối xã hội gắn họ với mức kích thích thấp (ít sợ hãi hơn trước các mối đe dọa) và hoạt động giảm ở thùy trán, vùng giúp kiểm soát xung động.</p>
      <p><b>Rối loạn nhân cách ranh giới</b>: các mối quan hệ, hình ảnh bản thân và cảm xúc không ổn định, nỗi sợ bị bỏ rơi dữ dội, bốc đồng, và thường tự làm đau bản thân. Liệu pháp hành vi biện chứng được phát triển để điều trị rối loạn này (trang 5.5).</p>`,
    cam: { target: [ST.clusters, 2.4, 0], az: -8, el: 12, dist: 52 }, lit: 'clusterB', look: {}, scene: 'clusters',
    fig: "Kỳ quặc, kịch tính, lo sợ",
  },
  {
    kicker: '5.5', title: "Liệu pháp thấu hiểu", sub: "liệu pháp phân tâm và liệu pháp nhân văn",
    body: `
      <p class="lede"><b>Tâm lý trị liệu</b> điều trị rối loạn bằng các kỹ thuật tâm lý: một nhà trị liệu được đào tạo và một thân chủ, trò chuyện với nhau. <b>Liệu pháp thấu hiểu</b> nhằm cải thiện hoạt động chức năng bằng cách tăng nhận thức của thân chủ về động cơ và cảm xúc tiềm ẩn.</p>
      <p><b>Liệu pháp phân tâm</b>, bắt nguồn từ <b>phân tâm học</b> của Sigmund Freud, tìm cách đưa các xung đột vô thức vào vùng nhận thức:</p>
      <ul>
        <li><b>Liên tưởng tự do</b>: thân chủ nói bất cứ điều gì nảy ra trong đầu, dù vụn vặt hay đáng xấu hổ.</li>
        <li><b>Kháng cự</b>: chặn những nội dung gây lo âu (đổi chủ đề, quên một cuộc hẹn), điều mà nhà trị liệu ghi nhận.</li>
        <li><b>Diễn giải</b>: nhà trị liệu gợi ý ý nghĩa của giấc mơ, sự kháng cự và các hành vi khác.</li>
        <li><b>Chuyển di</b>: thân chủ hướng cảm xúc từ các mối quan hệ khác, như với cha mẹ, sang nhà trị liệu.</li>
      </ul>
      <p>Liệu pháp phân tâm hiện đại ngắn hơn và trực tiếp đối mặt, tập trung vào các mối quan hệ hiện tại và những kiểu mẫu lặp lại.</p>
      <p><b>Liệu pháp nhân văn</b> hướng tới sự phát triển và chấp nhận bản thân. Liệu pháp <b>lấy thân chủ làm trung tâm</b> của Carl Rogers là <b>không chỉ dẫn</b>: thân chủ dẫn dắt, và nhà trị liệu cung cấp ba điều kiện:</p>
      <ul>
        <li><b>Chân thật</b>: cởi mở và trung thực, không nấp sau vẻ ngoài chuyên môn.</li>
        <li><b>Chấp nhận tích cực vô điều kiện</b>: chấp nhận thân chủ mà không phán xét.</li>
        <li><b>Đồng cảm</b>: hiểu cảm xúc của thân chủ từ bên trong.</li>
      </ul>
      <p>Phương pháp của nó là <b>lắng nghe chủ động</b>: lặp lại, diễn đạt lại và làm rõ những gì thân chủ nói, như trong hình, nơi lời của thân chủ (đỏ) quay lại thành sự phản chiếu của nhà trị liệu (xanh).</p>`,
    cam: { target: [ST.talk, 2.0, 0], az: -8, el: 10, dist: 30 }, lit: 'reflect', look: {}, scene: 'talk',
    fig: "Lắng nghe chủ động",
  },
  {
    kicker: '5.5', title: "Liệu pháp hành vi", sub: "tiếp xúc, điều kiện hóa ác cảm, nền kinh tế token",
    body: `
      <p class="lede">Liệu pháp hành vi điều trị chính hành vi, áp dụng các nguyên lý của việc học. Chúng không tìm nguyên nhân ẩn giấu.</p>
      <p><b>Các kỹ thuật điều kiện hóa cổ điển</b> thay một phản ứng không mong muốn bằng một phản ứng mới (<b>điều kiện hóa đối lập</b>). Mary Cover Jones (1924) làm dịu nỗi sợ thỏ của một cậu bé bằng cách đưa một con thỏ lại gần dần trong khi cậu ăn.</p>
      <ul>
        <li><b>Liệu pháp phơi nhiễm</b> cho người ta tiếp xúc, trong trí tưởng tượng, trong thực tế ảo hoặc trong đời thực (in vivo), với điều họ sợ và tránh. Trong hình (điểm đánh giá giả định), ở lại để lo âu tự đạt đỉnh rồi giảm (màu xanh lam): <b>sự quen dần</b>. Mỗi buổi bắt đầu thấp hơn (${M.SESSIONS.join(', then ')}); trốn thoát (màu đỏ) sẽ không dạy được gì.</li>
        <li><b>Giải mẫn cảm có hệ thống</b> (Joseph Wolpe): thân chủ học thư giãn sâu, lập một <b>thang bậc lo âu</b> từ tình huống ít sợ nhất đến sợ nhất, và leo lên từng bước trong khi thư giãn. Không thể vừa thư giãn vừa lo âu cùng lúc.</li>
        <li><b>Liệu pháp ngập lụt</b> (flooding): phơi nhiễm dữ dội với tình huống đáng sợ cùng một lúc, cho đến khi nỗi sợ lắng xuống.</li>
        <li><b>Điều kiện hóa ghê tởm</b> ghép một hành vi không mong muốn với một trạng thái khó chịu: một loại thuốc gây buồn nôn khi uống rượu, sơn móng tay đắng để chừa tật cắn móng.</li>
      </ul>
      <p><b>Các kỹ thuật điều kiện hóa thao tác</b> thay đổi hậu quả. Trong <b>hệ thống thẻ thưởng</b> (token economy), hành vi mong muốn nhận được thẻ có thể đổi lấy đặc quyền hoặc phần thưởng; nó được dùng ở bệnh viện, trường học và gia đình. <b>Phân tích hành vi ứng dụng</b> áp dụng các nguyên lý điều kiện hóa vào các rối loạn tâm thần và khuyết tật phát triển; liệu pháp phơi nhiễm, liệu pháp ghê tởm và hệ thống thẻ thưởng đều dùng nó, và nó được dùng để dạy kỹ năng, chẳng hạn cho trẻ mắc rối loạn phổ tự kỷ.</p>
      <p><b>Phản hồi sinh học</b> (biofeedback) cũng dùng điều kiện hóa: một máy theo dõi cho thân chủ thấy một tín hiệu cơ thể, như nhịp tim hay độ căng cơ, để họ học điều hòa hoạt động giao cảm và đối giao cảm nuôi dưỡng lo âu hoặc trầm cảm.</p>`,
    cam: { target: [ST.anxiety - 0.8, 3.2, 0], az: 6, el: 6, dist: 42 }, lit: 'exposure', look: { expo: 1 }, scene: 'anxiety',
    fig: "Tiếp xúc: ở lại cho đến khi nó giảm",
  },
  {
    kicker: '5.5', title: "Liệu pháp nhận thức", sub: "REBT, liệu pháp nhận thức, CBT và DBT",
    body: `
      <p class="lede">Liệu pháp nhận thức giả định rằng suy nghĩ định hình cảm xúc và hành vi, nên thay đổi cách nghĩ sẽ thay đổi cách ta cảm nhận và hành động.</p>
      <p><b>Liệu pháp hành vi cảm xúc hợp lý (REBT)</b>, của Albert Ellis, mang tính đối đầu. Mô hình <b>ABC</b> của nó: một <b>sự kiện kích hoạt</b> (A) không trực tiếp gây ra <b>hệ quả</b> cảm xúc (C); chính <b>niềm tin</b> (B) về nó mới gây ra. Nhà trị liệu mạnh mẽ <b>tranh luận</b> (D) với những niềm tin phi lý, thường là những ‘phải’ và ‘nên’. Hình đưa ra một ví dụ minh họa: sau ‘${M.ABC.A}’, niềm tin ‘${M.ABC.B0}’ dẫn đến ‘${M.ABC.C0}’; khi bị tranh luận và thay bằng ‘${M.ABC.B1}’, nó dẫn đến ‘${M.ABC.C1}’.</p>
      <p><b>Liệu pháp nhận thức</b>, của Aaron Beck, nhẹ nhàng hơn: nhà trị liệu và thân chủ kiểm tra các ý nghĩ tự động tiêu cực với bằng chứng, như các nhà khoa học, và thay chúng bằng những ý nghĩ chính xác hơn (<b>tái cấu trúc nhận thức</b>). Beck mô tả <b>bộ ba nhận thức</b> của trầm cảm (cái nhìn tiêu cực về bản thân, thế giới và tương lai) và các <b>méo mó nhận thức</b>: thảm họa hóa, khái quát hóa quá mức, tư duy được ăn cả ngã về không.</p>
      <p><b>Liệu pháp nhận thức – hành vi (CBT)</b> kết hợp cả hai cách tiếp cận: thay đổi cách nghĩ tự hủy hoại <i>và</i> luyện tập hành vi mới, với bài tập về nhà giữa các buổi. Nó nằm trong số các phương pháp điều trị được ủng hộ tốt nhất cho trầm cảm và các rối loạn lo âu.</p>
      <p><b>Liệu pháp hành vi biện chứng (DBT)</b>, do Marsha Linehan phát triển cho rối loạn nhân cách ranh giới và tự làm hại bản thân, cân bằng giữa chấp nhận và thay đổi. Nó dạy chánh niệm, chịu đựng đau khổ, điều hòa cảm xúc và kỹ năng giao tiếp giữa người với người, trong các buổi cá nhân và nhóm.</p>`,
    cam: { target: [ST.abc + 0.4, 2.0, 0], az: -6, el: 10, dist: 56 }, lit: 'abcB', look: {}, scene: 'abc',
    fig: "Tranh luận với niềm tin",
  },
  {
    kicker: '5.5', title: "Liệu pháp y sinh", sub: "thuốc, kích thích não và phẫu thuật tâm thần",
    body: `
      <p class="lede"><b>Liệu pháp y sinh</b> trực tiếp thay đổi hóa học hoặc chức năng của não. <b>Dược lý tâm thần</b>, ngành nghiên cứu tác dụng của thuốc lên tâm trí và hành vi, đã biến liệu pháp thuốc thành phương pháp điều trị y sinh được dùng rộng rãi nhất.</p>
      ${tbl(['class', "dùng cho", "cách hoạt động"], [
        ["Thuốc chống loạn thần", "tâm thần phân liệt, loạn thần", "chặn thụ thể dopamine"],
        ["Thuốc chống trầm cảm (SSRI)", "trầm cảm, lo âu, OCD", "chặn tái hấp thu serotonin"],
        ["Thuốc chống lo âu (benzodiazepine)", "lo âu, hoảng sợ", "tăng tác dụng của GABA"],
        ["Thuốc ổn định khí sắc (lithium)", "rối loạn lưỡng cực", "làm đều những dao động tâm trạng"],
        ["Chất kích thích", 'ADHD', "tăng hoạt động của dopamine và norepinephrine"],
      ])}
      <p>Trong hình, một <b>SSRI</b> (chất ức chế tái hấp thu có chọn lọc serotonin, như fluoxetine) chặn các chất vận chuyển (màu xanh lam), nên serotonin (màu đỏ) ở lại lâu hơn trong khe synapse. Thuốc chống trầm cảm mất vài tuần mới có hiệu quả đầy đủ.</p>
      <p>Mỗi nhóm thuốc đều có cái giá của nó. Thuốc chống loạn thần thế hệ thứ nhất (chlorpromazine, haloperidol) có thể gây <b>loạn vận động muộn</b>, những cử động không tự chủ của mặt và lưỡi; thế hệ thứ hai (không điển hình), như clozapine và risperidone, mang những rủi ro khác, như tăng cân. Thuốc benzodiazepine có thể gây phụ thuộc. Các nghiên cứu về thuốc dùng thiết kế <b>mù đôi</b>, <b>có đối chứng giả dược</b> vì chỉ riêng kỳ vọng cũng cải thiện triệu chứng.</p>
      <p><b>Kích thích não.</b> <b>Liệu pháp sốc điện (ECT)</b> cho một dòng điện ngắn đi qua não của bệnh nhân đã được gây mê, gây ra một cơn co giật có kiểm soát; nó có thể giúp trầm cảm nặng không đáp ứng với thuốc, đổi lại là mất một phần trí nhớ. <b>Kích thích từ xuyên sọ lặp lại (rTMS)</b> dùng các xung từ qua da đầu, không gây mê và không gây co giật.</p>
      <p><b>Phẫu thuật tâm thần</b> loại bỏ hoặc phá hủy mô não (lesioning). <b>Phẫu thuật cắt thùy não</b>, cắt các kết nối đến thùy trán, từng được dùng rộng rãi vào giữa những năm 1900 và nay đã bị bỏ; phẫu thuật là biện pháp cuối cùng hiếm khi dùng.</p>`,
    cam: { target: [ST.synapse, 3.4, 0], az: 8, el: 8, dist: 34 }, lit: 'ssri', look: { ssri: 1 }, scene: 'synapse',
    fig: "SSRI chặn sự tái hấp thu",
  },
  {
    kicker: '5.5', title: "Liệu pháp có hiệu quả không?", sub: "phân tích tổng hợp, thực hành dựa trên bằng chứng, và nó đến được với ai",
    body: `
      <p class="lede">Ấn tượng của thân chủ và nhà trị liệu có thể đánh lừa: người ta thường tìm đến trị liệu lúc tồi tệ nhất và dù sao cũng sẽ khá lên phần nào (<b>hồi quy về giá trị trung bình</b>), và kỳ vọng được giúp cũng giúp ích (<b>hiệu ứng giả dược</b>). Chỉ các nghiên cứu có đối chứng mới nói được.</p>
      <p>Mary Lee Smith và Gene Glass (${M.SG.year}) kết hợp ${M.SG.studies} nghiên cứu có đối chứng trong một <b>phân tích tổng hợp</b> (meta-analysis), một bản tóm tắt thống kê kết quả của nhiều nghiên cứu. <b>Cỡ hiệu ứng</b> trung bình của họ là ${M.SG.d}: kết quả trung bình của nhóm được điều trị tốt hơn nhóm không được điều trị ${M.SG.d} độ lệch chuẩn. Trong hình, phân phối của nhóm được điều trị (màu đỏ) dịch đi một đoạn như vậy, và thân chủ được điều trị trung bình khá hơn ${M.SG_PCT}% số thân chủ không được điều trị (màu xanh lam).</p>
      <p>Các nghiên cứu sau này đã tinh chỉnh điều đó:</p>
      <ul>
        <li><b>Thực hành dựa trên bằng chứng</b> kết hợp nghiên cứu tốt nhất, chuyên môn của nhà lâm sàng, và đặc điểm, văn hóa, sở thích của thân chủ.</li>
        <li>Một số liệu pháp phù hợp nhất với một số rối loạn: phơi nhiễm cho ám sợ và PTSD, CBT cho trầm cảm và lo âu, DBT cho rối loạn nhân cách ranh giới.</li>
        <li>Qua mọi cách tiếp cận, một <b>liên minh trị liệu</b> vững chắc (sự tin cậy và mục tiêu chung giữa thân chủ và nhà trị liệu) dự đoán kết quả tốt hơn.</li>
        <li>Nhiều nhà trị liệu theo hướng <b>tích hợp</b>, kết hợp các kỹ thuật từ nhiều cách tiếp cận.</li>
        <li><b>Trị liệu cá nhân</b> là một thân chủ với một nhà trị liệu: riêng tư và phù hợp với người đó. <b>Trị liệu nhóm</b> điều trị nhiều thân chủ cùng lúc: chi phí mỗi thân chủ thấp hơn, và các thành viên biết rằng người khác cũng có vấn đề giống mình, đồng thời hỗ trợ và phản hồi cho nhau. <b>Trị liệu gia đình</b> điều trị gia đình như một hệ thống.</li>
        <li><b>Sự khiêm tốn về văn hóa</b>: nhà trị liệu luôn ý thức về những giả định văn hóa của chính mình và tìm hiểu văn hóa của thân chủ, vì các giá trị, cách thể hiện đau khổ và kỳ vọng về trị liệu khác nhau.</li>
      </ul>
      <p><b>Đạo đức.</b> Các nhà tâm lý học điều trị thân chủ tuân theo các nguyên tắc đạo đức của APA, gồm không gây hại, trung thành, chính trực, và tôn trọng quyền và phẩm giá của con người.</p>
      <p><b>Nơi điều trị diễn ra.</b> Khi thuốc hướng thần được dùng rộng rãi và hiệu quả hơn, các bệnh viện và trại tâm thần đã <b>giải thể</b> (deinstitutionalize) một số lượng lớn người bệnh vào cuối thế kỷ 20. Điều trị nay chủ yếu phân tán, thường kết hợp thuốc và tâm lý trị liệu.</p>
      <p><b>Thôi miên</b> đã cho thấy hiệu quả trong điều trị đau và lo âu. Nghiên cứu không ủng hộ việc dùng nó để lấy lại ký ức chính xác hoặc đưa người ta trở về một độ tuổi sớm hơn.</p>`,
    cam: { target: [ST.outcome, 2.6, 0], az: -6, el: 6, dist: 38 }, lit: 'treated', look: {}, scene: 'outcome',
    fig: "Độ lớn hiệu ứng 0.68",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const gasT = s => M.gasT(M.U(s, 'gas'));
const phaseNow = s => { const p = M.phaseAt(gasT(s)); return p ? p.name : "trước khi có tác nhân gây căng thẳng"; };
const dsSt = s => M.stressAt(M.U(s, 'ds'));
const cat = s => M.CATS[M.catAt(s).k];
const pd = s => M.PDS[M.pdAt(s).k];
const cnt = s => Math.min(Math.floor(M.strengthCount(M.U(s, 'strengths'))), M.N_STRENGTHS);
export const PLATES = {
  gascurve: { text: "Sức đề kháng trước căng thẳng qua hội chứng thích nghi chung: dạng minh họa của ba giai đoạn của Selye.", facts: s => [['stage', phaseNow(s)], ['resistance', M.gasR(gasT(s)) > M.GAS.normal + 0.05 ? "trên mức bình thường" : M.gasR(gasT(s)) < M.GAS.normal - 0.05 ? "dưới mức bình thường" : 'normal']] },
  normal: { text: "Mức đề kháng trước khi tác nhân gây căng thẳng bắt đầu.", facts: () => [["ở trên nó", "giai đoạn kháng cự"], ["ở dưới nó", "sự tụt xuống lúc báo động và sự kiệt quệ"]] },
  stressor: { text: "Một tác nhân gây căng thẳng bắt đầu và tiếp tục: Selye cho động vật chịu lạnh, thương tích, độc tố và các tác nhân căng thẳng kéo dài khác.", facts: () => [['response', "cùng ba giai đoạn, dù tác nhân là gì"]] },
  phases: { text: "Ba giai đoạn của hội chứng thích nghi chung.", facts: () => M.PHASES.map(p => [p.name.toLowerCase(), p.text]) },
  stressfloor: { text: "Ba loại tác nhân gây căng thẳng, từ hiếm và chung đến nhỏ và hằng ngày.", facts: () => [['catastrophes', "thiên tai, chiến tranh"], ["biến cố cuộc sống", "người thân qua đời, ly hôn, chuyển nhà"], ["phiền toái hằng ngày", "những điều khó chịu thường ngày"]] },
  stressed: { text: "Một người chịu mỗi loại gánh nặng. Mức độ căng thẳng còn tùy vào sự đánh giá: đe dọa hay thử thách.", facts: () => [['appraisal', "Lazarus"]] },
  catastrophe: { text: "Một thảm họa: sự kiện quy mô lớn, không thể đoán trước và nhiều người cùng trải qua, như động đất hay chiến tranh.", facts: () => [['examples', "động đất, bão, chiến tranh"]] },
  lifechanges: { text: "Các biến cố lớn trong cuộc sống, xếp chồng theo đơn vị thay đổi cuộc sống từ Thang đánh giá tái thích nghi xã hội của Holmes và Rahe. Xanh: một thay đổi tích cực, vẫn là tác nhân gây căng thẳng.", facts: () => M.LIFE.map(i => [M.SRRS[i].ev.toLowerCase(), `${M.SRRS[i].lcu} units`]) },
  hassles: { text: "Phiền toái hằng ngày: mỗi việc đều nhỏ, nhưng chúng cộng dồn.", facts: () => [['examples', M.HASSLES.slice(0, 4).join(', ')]] },
  copestress: { text: "Cùng một tác nhân gây căng thẳng ở mọi làn: một bài thi tuần sau.", facts: s => [['now', M.copeU(M.U(s, 'coping')).act > 0.5 ? 'coping' : "căng thẳng tăng"]] },
  gauge: { text: "Khổ tâm: mỗi người phản ứng mạnh đến mức nào (minh họa). Mỗi cách đối phó đều làm nó hạ xuống.", facts: s => [['level', `${Math.round(100 * M.distress(M.U(s, 'coping')))}% so với đỉnh`]] },
  problem: { text: "Đối phó tập trung vào vấn đề thay đổi chính tác nhân gây căng thẳng; tốt nhất khi tình huống có thể kiểm soát được.", facts: () => [['example', M.COPE[0].ex]] },
  emotion: { text: "Đối phó tập trung vào cảm xúc thay đổi phản ứng; tốt nhất khi tác nhân không thể thay đổi.", facts: () => [['example', M.COPE[1].ex]] },
  tend: { text: "Chăm sóc và kết bạn: bảo vệ người khác và tìm kiếm sự hỗ trợ (Taylor và cộng sự, 2000), liên quan đến oxytocin.", facts: () => [['example', M.COPE[2].ex]] },
  virtues: { text: "Sáu đức tính được coi trọng ở mọi nền văn hóa, trong bảng phân loại VIA của Peterson và Seligman (2004).", facts: () => M.VIRTUES.map(v => [v.name.toLowerCase(), `${v.strengths.length} strengths`]) },
  strength: { text: "Các điểm mạnh tính cách, mỗi điểm được đặt dưới đức tính của nó. Lòng biết ơn (xanh) là một điểm mạnh của đức tính siêu việt.", facts: s => [['placed', `${cnt(s)} of ${M.N_STRENGTHS}`]] },
  adversity: { text: "Một biến cố bất lợi, và mức hoạt động thường ngày trước đó.", facts: () => [['examples', "một mất mát, một căn bệnh, một sang chấn"]] },
  resilience: { text: "Khả năng phục hồi tâm lý: giảm nhẹ trong thời gian ngắn, rồi hoạt động ổn định. Kiểu phổ biến nhất sau mất mát và sang chấn.", facts: () => [['shape', 'illustrative']] },
  recovery: { text: "Hồi phục: sụt giảm sâu, rồi từ từ trở lại mức ban đầu.", facts: () => [['shape', 'illustrative']] },
  growth: { text: "Phát triển sau sang chấn: thay đổi tích cực sau khi vật lộn với một cuộc khủng hoảng (Tedeschi và Calhoun).", facts: () => [['examples', "trân trọng cuộc sống, các mối quan hệ gần gũi hơn, sức mạnh cá nhân"]] },
  shelf: { text: `${M.DSM.ed}, do ${M.DSM.by} xuất bản năm ${M.DSM.year}: các rối loạn được mô tả theo triệu chứng và thời gian kéo dài.`, facts: () => [['international', `${M.DSM.icd} (${M.DSM.icdBy})`]] },
  volumes: { text: "Mười chương của cuốn sổ tay mà chương này đề cập, được rút ra từng chương một.", facts: s => [['chapter', cat(s).name], ['examples', cat(s).ex]] },
  dsfloor: { text: "Bốn người, cùng một căng thẳng, các mức dễ tổn thương khác nhau (đơn vị giả định).", facts: s => [['stress', dsSt(s).toFixed(1)], ["trên ngưỡng", `${M.crossed(dsSt(s))} of ${M.DIATH.length}`]] },
  diathesis: { text: "Tố bẩm: một khuynh hướng dễ mắc, như gen hoặc trải nghiệm thuở nhỏ, khiến rối loạn dễ xảy ra hơn khi căng thẳng.", facts: () => [['diatheses', M.DIATH.join(', ')]] },
  dsstress: { text: "Căng thẳng từ môi trường, như nhau với mọi người.", facts: s => [['stress', dsSt(s).toFixed(1)], ['maximum', `${M.STRESS_MAX}`]] },
  threshold: { text: "Ngưỡng: khi tố bẩm cộng căng thẳng đạt tới nó, rối loạn xuất hiện.", facts: () => [['threshold', `${M.THRESH}`]] },
  pre: { text: "Đầu tận cùng sợi trục của nơron gửi: các túi giải phóng chất dẫn truyền thần kinh; các chất vận chuyển hút nó trở lại (tái hấp thu).", facts: () => [['reuptake', "tái chế chất dẫn truyền thần kinh"]] },
  post: { text: "Nơron nhận: chất dẫn truyền thần kinh gắn vào các thụ thể của nó để truyền tín hiệu đi tiếp.", facts: () => [['antipsychotics', "chặn thụ thể dopamine ở đây"]] },
  nt: { text: "Các phân tử chất dẫn truyền thần kinh băng qua khe synapse.", facts: () => [["trang tâm thần phân liệt", 'dopamine'], ["trang liệu pháp y sinh", 'serotonin']] },
  ssri: { text: "Một thuốc ức chế tái hấp thu serotonin chọn lọc chặn các chất vận chuyển, nên serotonin ở lại synapse lâu hơn.", facts: () => [['example', 'fluoxetine'], ["dùng cho", "trầm cảm, lo âu, OCD"]] },
  mddband: { text: "Khoảng điển hình của tâm trạng thường ngày.", facts: () => [['shape', 'illustrative']] },
  mdd: { text: "Rối loạn trầm cảm nặng: các giai đoạn trầm cảm kéo dài hai tuần hoặc hơn.", facts: () => [['criteria', "năm hoặc nhiều hơn trong chín triệu chứng, ít nhất hai tuần"]] },
  bipband: { text: "Khoảng điển hình của tâm trạng thường ngày.", facts: () => [['shape', 'illustrative']] },
  bip: { text: "Rối loạn lưỡng cực I: ít nhất một giai đoạn hưng cảm, thường kèm cả các giai đoạn trầm cảm.", facts: () => [["giai đoạn hưng cảm", "ít nhất một tuần"], ["hưng cảm nhẹ (lưỡng cực II)", "ít nhất bốn ngày"]] },
  escape: { text: "Trốn khỏi tình huống đáng sợ: lo âu giảm ngay, và sự nhẹ nhõm củng cố âm tính cho sự trốn tránh.", facts: () => [['ratings', 'hypothetical']] },
  exposure: { text: "Tiếp xúc: ở lại cho đến khi lo âu tự giảm (quen dần).", facts: () => [["đỉnh buổi 1", `${M.SESSIONS[0]}`]] },
  sessions: { text: "Các buổi tiếp xúc sau bắt đầu thấp hơn và giảm nhanh hơn.", facts: () => [['peaks', M.SESSIONS.join(', ')]] },
  clusterA: { text: "Nhóm A: kỳ quặc hoặc lập dị.", facts: () => M.CLUSTERS[0].pds.map(([n, t]) => [n.toLowerCase(), t]) },
  clusterB: { text: "Nhóm B: kịch tính, cảm xúc hoặc thất thường.", facts: () => M.CLUSTERS[1].pds.map(([n, t]) => [n.toLowerCase(), t]) },
  clusterC: { text: "Nhóm C: lo âu hoặc sợ hãi.", facts: () => M.CLUSTERS[2].pds.map(([n, t]) => [n.toLowerCase(), t]) },
  room: { text: "Một buổi trị liệu: trong liệu pháp lấy thân chủ làm trung tâm, trực tiếp đối mặt và do thân chủ dẫn dắt.", facts: () => [['approach', 'nondirective']] },
  client: { text: "Thân chủ, người nói về bất cứ điều gì quan trọng với mình.", facts: () => [['leads', "buổi trị liệu"]] },
  therapist: { text: "Nhà trị liệu, người đem lại ba điều kiện của Rogers.", facts: () => [['conditions', "chân thật, chấp nhận tích cực vô điều kiện, đồng cảm"]] },
  words: { text: "Điều thân chủ nói.", facts: s => [['now', M.talkStep(M.U(s, 'talk'))]] },
  reflect: { text: "Lắng nghe chủ động: nhà trị liệu lặp lại, diễn đạt lại và làm rõ, để thân chủ nghe thấy cảm xúc của mình được chấp nhận.", facts: s => [['now', M.talkStep(M.U(s, 'talk'))]] },
  abcA: { text: "A, sự kiện kích hoạt (một ví dụ minh họa).", facts: () => [['event', M.ABC.A]] },
  abcB: { text: "B, niềm tin về sự kiện: trong REBT, nguyên nhân thực sự của hệ quả cảm xúc.", facts: s => [['now', M.abcU(M.U(s, 'abc')).d < 0.5 ? `irrational: ${M.ABC.B0}` : `rational: ${M.ABC.B1}`]] },
  abcC: { text: "C, hệ quả về cảm xúc và hành vi.", facts: s => [['now', M.abcU(M.U(s, 'abc')).e < 0.5 ? M.ABC.C0 : M.ABC.C1]] },
  abclinks: { text: "Trong mô hình của Ellis, A không trực tiếp gây ra C; nó tác động qua B.", facts: () => [['model', "A → B → C"]] },
  dispute: { text: "D, tranh luận: nhà trị liệu thách thức niềm tin phi lý cho đến khi thân chủ thay nó đi.", facts: () => [['therapy', "liệu pháp hành vi cảm xúc hợp lý (Ellis)"]] },
  untreated: { text: "Các thân chủ không được điều trị trong nhóm đối chứng: kết quả trải quanh giá trị trung bình của họ.", facts: () => [['mean', '0']] },
  treated: { text: `Các thân chủ được điều trị, dịch đi theo độ lớn hiệu ứng trung bình của Smith và Glass qua ${M.SG.studies} nghiên cứu.`, facts: s => [['shift', `${M.shiftAt(M.U(s, 'outcome')).toFixed(2)} SD`], ["khi dịch hết mức", `${M.SG.d} SD`]] },
  beaten: { text: "Những thân chủ không được điều trị mà thân chủ được điều trị trung bình vượt qua.", facts: s => [['share', `${Math.round(100 * M.cdf(M.shiftAt(M.U(s, 'outcome'))))}%`], ["khi dịch hết mức", `${M.SG_PCT}%`]] },
};
