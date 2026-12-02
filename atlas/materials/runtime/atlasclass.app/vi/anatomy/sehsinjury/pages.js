// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const grade = s => M.GRADES[M.cycle(s, 'soft', 3).k];
const SESSION_TEXT = `buổi tập ${M.SESSION.min} phút được chấm ${M.SESSION.rpe} cho ${M.SESSION.rpe} × ${M.SESSION.min} = ${M.SESSION_AU} đơn vị tùy ý (AU)`;
const week = s => M.weekAt(M.U(s, 'acwr'));

export const PAGES = [
  {
    kicker: "Chương 12", title: "Chấn thương", sub: "các yếu tố nguy cơ nội tại và ngoại tại",
    body: `
      <p class="lede">Phần lớn chấn thương thể thao không phải do xui xẻo. Chúng xảy ra khi tải lên một mô vượt quá mức mô chịu được, và nhiều yếu tố, bên trong và xung quanh vận động viên, làm thay đổi cả hai vế của sự cân bằng đó.</p>
      <p>Các yếu tố nguy cơ <b>nội sinh</b> thuộc về bản thân vận động viên; các yếu tố <b>ngoại sinh</b> đến từ bên ngoài. Hình làm sáng lên lần lượt từng yếu tố:</p>
      ${tbl(['factor', 'type', "vì sao điều đó quan trọng"], M.RISKS.map(r => [r.name, r.kind, r.why]))}
      <p>Các yếu tố cộng hưởng với nhau. Một cầu thủ mệt (nội sinh) trên sân ướt (ngoại sinh) vào cuối một tuần thi đấu dày đặc (ngoại sinh) có nguy cơ cao hơn nhiều so với những gì từng yếu tố riêng lẻ gợi ra. Chấn thương trước đó là yếu tố dự báo đơn lẻ mạnh nhất, đó là lý do phục hồi chức năng đầy đủ quan trọng đến vậy.</p>
      <p>Một số yếu tố có thể thay đổi được (thể lực, kĩ thuật, tải, trang thiết bị, mặt sân) và một số thì không (tuổi, giới tính, chấn thương trước đó). Phòng ngừa tập trung vào nhóm thứ nhất, và sàng lọc nhóm thứ hai để những vận động viên có nguy cơ được chú ý thêm.</p>`,
    cam: { target: [ST.risk, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'previous', look: {}, scene: 'risk',
    fig: "Các yếu tố nguy cơ chấn thương",
  },
  {
    kicker: "B.3.1 · IB SEHS HL", title: "Chấn thương cấp tính và chấn thương do dùng quá mức", sub: "một tải trọng lớn, hoặc nhiều tải trọng nhỏ",
    body: `
      <p class="lede">Mỗi mô đều có một khả năng chịu tải: mức tải nó chịu được trước khi hỏng. Một chấn thương là cấp tính hay mãn tính tùy theo khả năng đó bị vượt qua theo cách nào.</p>
      <ul>
        <li>Chấn thương <b>cấp tính</b> xảy ra đột ngột, từ một sự kiện xác định được: một lần tải vượt xa khả năng chịu (một pha vào bóng, một cú ngã, một lần tiếp đất sai nhịp). Đau và sưng xuất hiện ngay. Bong gân, căng cơ, gãy xương, trật khớp và chấn động não thường là cấp tính.</li>
        <li>Chấn thương <b>mãn tính (do quá tải)</b> tích lũy dần, từ các lần tải lặp lại mà mỗi lần đều nằm trong khả năng chịu. Nếu mô không được sửa chữa đầy đủ giữa các buổi tập, khả năng chịu của nó giảm dần cho đến khi một mức tải bình thường cũng là quá sức. Không có một thời điểm bị thương duy nhất; cơn đau bắt đầu nhẹ, trong hoặc sau khi tập, rồi nặng dần.</li>
      </ul>
      <p>Trong khung bên phải (minh họa), mỗi buổi tập hằng ngày tải lên mô ở mức ${M.REP.load} khả năng chịu ban đầu. Mỗi buổi làm mất ${M.REP.damage} khả năng chịu nhưng một ngày hồi phục chỉ khôi phục ${M.REP.repair}, tức mất ròng ${f(M.REP.damage - M.REP.repair, 3)} mỗi ngày. Khả năng chịu giảm từ ${M.CAP0} xuống ${M.REP.load} sau (${M.CAP0} − ${M.REP.load}) ÷ ${f(M.REP.damage - M.REP.repair, 3)} = ${M.N_FAIL} buổi: vào ngày ${M.N_FAIL}, buổi tập quen thuộc gây ra chấn thương.</p>
      ${tbl(["chấn thương do dùng quá mức", "trường hợp điển hình"], M.OVERUSE.map(o => [o.name, o.ex]))}
      <p>Chấn thương do quá tải chủ yếu đến từ sai lầm trong tập luyện: quá nhiều, quá sớm, quá thường xuyên, nghỉ quá ít. Chúng thường gặp trong các môn sức bền và môn lặp đi lặp lại động tác, và ở vận động viên trẻ, những người có xương và chỗ bám gân đang phát triển rất dễ tổn thương.</p>`,
    cam: { target: [ST.overuse - 0.4, 3.0, 0], az: -6, el: 8, dist: 60 }, lit: 'overuse', look: {}, scene: 'overuse',
    fig: "Cấp tính so với dùng quá mức",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "Chấn thương mô mềm", sub: "bong gân, căng cơ và dập cơ",
    body: `
      <p class="lede">Các mô mềm (dây chằng, cơ, gân) là những mô bị thương thường xuyên nhất. Chúng được gọi tên theo mô bị hỏng.</p>
      ${tbl(['injury', 'tissue', 'example'], M.SOFT.map(x => [x.name, x.tissue, x.ex]))}
      <p>Bong gân và căng cơ được <b>phân độ</b> theo mức mô bị rách. Trong hình, các sợi collagen của một dây chằng và một đơn vị cơ–gân bị rách dần khi độ tăng lên:</p>
      ${tbl(['grade', 'damage'], M.GRADES.map(g => [g.g, g.is]))}
      <p><b>Dập mô</b> (contusion) là vết bầm: một cú va trực tiếp ép cơ vào xương và máu chảy (tụ máu) lan trong mô. Một vết dập sâu ở đùi nếu bị xoa bóp hoặc chườm nóng quá sớm có thể dẫn đến xương hình thành trong cơ (cốt hóa cơ), đó là một lý do cần xử trí nhẹ nhàng ở giai đoạn đầu.</p>
      <p>Căng cơ thường gặp nhất ở các cơ hai khớp làm việc ly tâm với tốc độ cao: cơ gân kheo khi chạy nước rút, cơ bắp chân (cơ sinh đôi) khi bật đẩy. Bong gân dây chằng thường gặp nhất ở cổ chân, nơi bàn chân lật vào trong (xoay trong).</p>`,
    cam: { target: [ST.soft - 1, 2.0, 0], az: -6, el: 10, dist: 56 }, lit: 'sprain', look: {}, scene: 'soft',
    fig: "Bong gân, căng cơ và dập cơ",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "Chấn thương xương: gãy xương", sub: "xương gãy như thế nào, và vì sao kiểu gãy cho biết lực tác dụng",
    body: `
      <p class="lede">Gãy xương là xương bị đứt. Hướng và loại lực để lại dấu ấn trong kiểu gãy.</p>
      ${tbl(['fracture', "trông như thế nào và nguyên nhân"], M.FRACTURES.map(x => [x.name, x.is]))}
      <p>Gãy xương còn có thể là gãy <b>kín</b> (đơn giản), khi ${M.OPEN_CLOSED.closed}, hoặc gãy <b>hở</b> (phức tạp), khi ${M.OPEN_CLOSED.open}.</p>
      <p>Dấu hiệu: đau tại một điểm trên xương, sưng, biến dạng, mất chức năng, đôi khi có cảm giác lạo xạo (tiếng lạo xạo xương). Chụp X-quang xác nhận; gãy xương do stress có thể không hiện trong hai hoặc ba tuần, và chụp MRI hoặc xạ hình xương phát hiện sớm hơn.</p>
      <p><b>Gãy xương do stress</b> là chấn thương do quá tải: tải lặp lại gây vi tổn thương nhanh hơn tốc độ xương tái tạo. Chúng thường gặp ở người chạy (xương chày, xương bàn chân) sau khi quãng đường chạy tăng đột ngột, và dễ xảy ra hơn khi thiếu hụt năng lượng khả dụng và, ở vận động viên nữ, khi rối loạn kinh nguyệt (mật độ xương thấp).</p>`,
    cam: { target: [ST.bone, 3.6, 0], az: -6, el: 8, dist: 64 }, lit: 'transverse', look: {}, scene: 'bone',
    fig: "Các loại gãy xương",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "Chấn thương khớp", sub: "dây chằng chéo trước, sụn chêm và trật khớp",
    body: `
      <p class="lede">Một khớp được giữ lại bằng dây chằng, sụn và các cơ xung quanh. Chấn thương khớp có thể chấm dứt cả một mùa giải vì các mô liên quan lành chậm hoặc không lành.</p>
      <p><b>Dây chằng chéo trước (ACL).</b> Bên trong đầu gối, ACL đi từ mặt sau xương đùi đến mặt trước xương chày và ngăn xương chày trượt ra trước dưới xương đùi (dây chằng chéo sau ngăn nó trượt ra sau). Trong hình, xương chày được kéo ra trước, như trong nghiệm pháp lâm sàng (Lachman): khi ACL còn nguyên vẹn nó di chuyển khoảng ${M.KNEE.normal} mm; khi đã đứt, xa hơn nhiều (số liệu minh họa). Chênh lệch hai bên từ ${M.SIDE_DIFF} mm trở lên trên máy đo độ lỏng khớp gợi ý đứt dây chằng.</p>
      <p>Phần lớn các trường hợp đứt ACL là <b>không do va chạm</b>, xảy ra khi:</p>
      <ul>${M.ACL_RISK.map(r => `<li>${r}</li>`).join('')}</ul>
      <p>ACL đứt không tự lành; vận động viên muốn trở lại các môn đổi hướng thường được tái tạo dây chằng bằng mảnh ghép gân, rồi phục hồi chức năng từ 9 tháng trở lên. <b>Sụn chêm</b>, các đệm sụn trải đều tải lên đầu gối, thường bị rách cùng lúc do động tác xoắn.</p>
      <p><b>Trật khớp</b>: các xương của một khớp bị đẩy hoàn toàn ra khỏi tiếp xúc (ra một phần: bán trật). Khớp vai là nơi hay gặp nhất, chỏm xương cánh tay bị đẩy ra trước khỏi ổ nông của nó do ngã chống tay duỗi và xoay ra ngoài. Dây chằng và bao khớp bị căng hoặc rách, nên có thể tái phát.</p>`,
    cam: { target: [ST.knee + 0.4, 4.2, 0], az: -10, el: 8, dist: 40 }, lit: 'acl', look: {}, scene: 'knee',
    fig: "Dây chằng chéo trước ở đầu gối",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "Chấn động não", sub: "một chấn thương não do va đập; quay lại thi đấu theo từng bước",
    body: `
      <p class="lede">Chấn động não là một chấn thương não do cú va vào đầu, hoặc vào cơ thể làm đầu bị giật mạnh. Phần lớn không kèm mất ý thức, đó là lý do nhiều ca bị bỏ sót.</p>
      <p>Não nổi trong dịch não tủy bên trong hộp sọ. Khi đầu bị va hoặc dừng đột ngột, hộp sọ đổi tốc độ trước; não bị trễ lại, đập vào hộp sọ ở phía bị va (<b>tổn thương cùng bên</b>), rồi bật ngược vào phía đối diện (<b>tổn thương đối bên</b>). Sự xoay của đầu cũng làm các sợi thần kinh bị cắt trượt. Tổn thương nằm ở cách các tế bào não hoạt động, thường không phải thứ mà một lần chụp thông thường nhìn thấy được.</p>
      <p>Dấu hiệu và triệu chứng có thể xuất hiện ngay hoặc sau nhiều giờ:</p>
      <ul>${M.SIGNS.map(x => `<li>${x}</li>`).join('')}</ul>
      <p>Quy tắc là <b>"nếu còn nghi ngờ, hãy cho nghỉ"</b>: vận động viên bị nghi chấn động não phải rời sân và không quay lại trong ngày hôm đó. Một cú va thứ hai trước khi hồi phục có thể nghiêm trọng hơn nhiều. Việc quay lại thực hiện theo một chiến lược từng bước, mỗi bước kéo dài ít nhất ${M.STEP_H} giờ, lùi lại một bước nếu triệu chứng tái phát:</p>
      ${tbl(['step', 'stage', 'activity'], M.RTS.map(r => [r.step, r.name, r.is]))}
      <p>Vì vậy, ngay cả khi mọi bước đều đạt ngay lần đầu, việc quay lại thi đấu cũng sớm nhất là ${M.MIN_DAYS} ngày sau khi bắt đầu bước 1; trẻ em và thanh thiếu niên thường được xử trí thận trọng hơn.</p>`,
    cam: { target: [ST.concussion + 1.2, 5.6, 0], az: -6, el: 8, dist: 36 }, lit: 'brain', look: {}, scene: 'concussion',
    fig: "Tổn thương tại chỗ và tổn thương đối bên",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "Phòng ngừa chấn thương: khởi động và hơn thế nữa", sub: "vì sao một cơ đã ấm khó bị rách hơn",
    body: `
      <p class="lede">Phòng ngừa nhắm vào các yếu tố nguy cơ có thể thay đổi được. Khởi động là biện pháp quen thuộc nhất, và nó phát huy tác dụng một phần nhờ làm thay đổi chính các mô.</p>
      ${tbl(["phần khởi động", "tác dụng"], M.WARMUP.map(w => [w.name, w.is]))}
      <p>Một đơn vị cơ–gân đã ấm thì dễ giãn hơn: nó kéo dài hơn và hấp thụ nhiều năng lượng hơn trước khi đứt. Hình cho thấy quy luật tìm được trong các thí nghiệm ở phòng thí nghiệm với những đường cong minh họa: diện tích dưới mỗi đường cong ứng suất–biến dạng là năng lượng hấp thụ trước khi đứt, ở đây nhiều hơn ${f(100 * M.E_GAIN)}% đối với cơ đã ấm. Khởi động cũng làm dẫn truyền thần kinh và thời gian phản ứng nhanh hơn.</p>
      <p>Các chiến lược phòng ngừa khác:</p>
      <ul>
        <li><b>Chương trình có cấu trúc</b> như FIFA 11+ (các bài chạy, sức mạnh, plyometric và thăng bằng) làm giảm chấn thương trong các môn đồng đội khi tập đều đặn.</li>
        <li><b>Tập sức mạnh và tập thần kinh–cơ</b>: bài tập ly tâm cho cơ gân kheo (Nordic curl) để phòng căng cơ; kĩ thuật tiếp đất và đổi hướng để phòng chấn thương ACL.</li>
        <li><b>Trang bị bảo hộ</b>: mũ bảo hiểm, bộ bảo vệ răng, miếng đệm ống chân, nẹp và băng dán, vừa vặn đúng cách.</li>
        <li><b>Luật chơi và điều hành trận đấu</b>: cấm các pha vào bóng nguy hiểm, cho phép thay người khi chấn động não.</li>
        <li><b>Quản lí tải</b>, ở trang tiếp theo.</li>
      </ul>`,
    cam: { target: [ST.warm - 0.5, 4.0, 0], az: -6, el: 8, dist: 52 }, lit: 'warm', look: {}, scene: 'warm',
    fig: "Cơ lạnh và cơ ấm bị kéo giãn đến khi đứt",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "Quản lí tải: tỉ số tải cấp tính:mãn tính", sub: "tải luyện tập tăng đột ngột làm tăng nguy cơ chấn thương như thế nào",
    body: `
      <p class="lede">Những vận động viên tập nặng và đều đặn ít bị thương hơn chứ không phải nhiều hơn. Rắc rối đến từ tải luyện tập tăng nhanh hơn mức cơ thể đã thích nghi.</p>
      <p>Huấn luyện viên định lượng tải bên trong bằng <b>session RPE</b>: điểm tự đánh giá mức gắng sức cảm nhận được (0–10) của vận động viên nhân với số phút của buổi tập. Một buổi ${SESSION_TEXT}.</p>
      <p><b>Tỉ số tải cấp tính:mãn tính (ACWR)</b> so sánh tải của tuần này (cấp tính) với tải trung bình mỗi tuần trong bốn tuần gần nhất (mãn tính, mức vận động viên đã được chuẩn bị):</p>
      <div class="eq">${tex(String.raw`\text{ACWR} = \frac{\text{acute load (this week)}}{\text{chronic load (4-week average)}}`)}</div>
      <p>Tỉ số khoảng ${M.ZONE.lo}–${M.ZONE.hi} được liên hệ với nguy cơ thấp nhất ("vùng tối ưu"); trên khoảng ${M.ZONE.danger} nguy cơ tăng mạnh. Trong nhật kí giả định ở hình, tuần ${M.SPIKE_WEEK + 1} nhảy vọt lên ${f(M.WEEKS[M.SPIKE_WEEK])} AU:</p>
      <div class="eq">${tex(String.raw`\text{chronic} = \frac{${M.WEEKS.slice(M.SPIKE_WEEK - 3, M.SPIKE_WEEK + 1).join(' + ')}}{4} = ${f(M.SPIKE_CHRONIC)} \qquad \text{ACWR} = \frac{${M.WEEKS[M.SPIKE_WEEK]}}{${f(M.SPIKE_CHRONIC)}} = ${f(M.SPIKE_ACWR, 2)}`)}</div>
      ${tbl(['week', ...M.WEEKS.map((_, i) => i + 1)], [["tải (AU)", ...M.WEEKS], ['ACWR', ...M.WEEKS.map((_, i) => f(M.acwrAt(i), 2))]])}
      <p>Tỉ số ${f(M.SPIKE_ACWR, 2)} đưa vận động viên vào vùng nguy hiểm. Cách khắc phục là tăng tải từ từ (một quy tắc kinh nghiệm thường dùng là không quá khoảng 10% mỗi tuần) và giữ tải mãn tính ở mức cao, điều này có tác dụng bảo vệ. ACWR là công cụ theo dõi, không phải công cụ dự báo chính xác: các nhà nghiên cứu vẫn còn tranh luận cách tính tốt nhất.</p>`,
    cam: { target: [ST.acwr, 5.0, 0], az: -6, el: 8, dist: 50 }, lit: 'ratio', look: {}, scene: 'acwr',
    fig: "Tỉ số khối lượng tập luyện cấp tính so với mạn tính",
  },
  {
    kicker: "B.3.2 · IB SEHS", title: "Sơ cứu: từ PRICE đến POLICE", sub: "những ngày đầu, và các giai đoạn lành thương",
    body: `
      <p class="lede">Những việc làm trong vài phút và vài ngày đầu sau một chấn thương mô mềm sẽ hạn chế tổn thương và chuẩn bị cho việc sửa chữa.</p>
      <p>Quy trình truyền thống là <b>PRICE</b>: ${M.PRICE.map(([k, n]) => `<b>${k}</b>${n.slice(1)}`).join(', ')}. Nó phần lớn đã được thay bằng <b>POLICE</b>: ${M.POLICE.map(([k, n]) => `<b>${k}</b> ${n.toLowerCase()}`).join(', ')}.</p>
      <ul>
        <li><b>Protection</b> (bảo vệ): ngừng chơi, bảo vệ vùng bị thương (nạng, nẹp) trong khoảng ngày đầu.</li>
        <li><b>Optimal loading</b> (tải tối ưu) thay cho nghỉ ngơi: vận động và chịu tải sớm, nhẹ nhàng, không đau định hướng collagen mới và tránh cứng khớp, mất cơ. Nghỉ hoàn toàn làm chậm lành thương.</li>
        <li><b>Ice</b> (chườm đá): ${M.ICE.min[0]}–${M.ICE.min[1]} phút khoảng mỗi ${M.ICE.every} giờ, qua một lớp vải, làm giảm đau.</li>
        <li><b>Compression</b> (băng ép) và <b>elevation</b> (kê cao) hạn chế sưng.</li>
      </ul>
      <p>Mô mềm lành qua ba giai đoạn chồng lên nhau, hiện trên thang thời gian logarit trong hình:</p>
      ${tbl(['phase', 'roughly', "điều gì xảy ra"], M.PHASES.map(p => [p.name, `ngày ${p.from || '0'} đến ${p.to >= 365 ? "một năm hoặc hơn" : `day ${p.to}`}`, p.is]))}
      <p>Điều trị đi theo các giai đoạn: bảo vệ trong viêm, tăng tải dần trong sửa chữa, và thêm sức mạnh, tốc độ và lực đặc thù môn thể thao trong tái cấu trúc, để mô sẹo xếp dọc theo các đường chịu lực.</p>`,
    cam: { target: [ST.healing - 1, 4.2, 0], az: -6, el: 8, dist: 56 }, lit: 'inflam', look: {}, scene: 'healing',
    fig: "Các giai đoạn lành thương",
  },
  {
    kicker: "B.3.2 · IB SEHS", title: "Phục hồi chức năng và trở lại thi đấu", sub: "các giai đoạn được vượt qua theo tiêu chí, không theo lịch",
    body: `
      <p class="lede">Phục hồi chức năng đưa vận động viên bị thương trở lại đầy đủ chức năng và giảm khả năng chấn thương tái phát. Đó là một chuỗi các giai đoạn, mỗi giai đoạn chỉ bắt đầu khi giai đoạn trước đã hoàn thành.</p>
      ${tbl(['stage', 'aim'], M.STAGES.map((s, i) => [`${i + 1}. ${s.name}`, s.is]))}
      <p>Phục hồi chức năng hiện đại <b>dựa trên tiêu chí</b>: vận động viên chuyển sang giai đoạn sau khi đạt các mục tiêu (biên độ vận động đầy đủ, không sưng, sức mạnh trong khoảng 10% so với bên kia, hoàn thành các bài tập đặc thù môn thể thao), chứ không phải khi đã qua một số tuần. Sự sẵn sàng về tâm lí cũng quan trọng: nỗi sợ tái chấn thương làm giảm thành tích và tăng nguy cơ.</p>
      <p>Một bài kiểm tra thường dùng để quay lại thi đấu sau chấn thương đầu gối là <b>chỉ số đối xứng chi</b> trong các bài nhảy một chân. Một vận động viên giả định nhảy ${M.HOP.injured} m bằng chân bị thương và ${M.HOP.healthy} m bằng chân lành:</p>
      <div class="eq">${tex(String.raw`\text{LSI} = \frac{\text{injured}}{\text{healthy}} \times 100 = \frac{${M.HOP.injured}}{${M.HOP.healthy}} \times 100 = ${f(M.LSI, 1)}\%`)}</div>
      <p>Ít nhất ${M.LSI_MIN}% là ngưỡng thường dùng, nên vận động viên này đạt tiêu chí đó. Quyết định cuối cùng về việc quay lại thi đấu được chia sẻ giữa đội ngũ y tế, huấn luyện viên và vận động viên, cân nhắc nguy cơ của môn thể thao và thời điểm trong mùa giải.</p>`,
    cam: { target: [ST.rehab, 4.6, 0], az: -10, el: 10, dist: 48 }, lit: 'stage0', look: {}, scene: 'rehab',
    fig: "Các giai đoạn phục hồi chức năng",
  },
];

const risk = r => ({ text: `${r.name} (${r.kind}): ${r.why}.`, facts: () => [['type', r.kind], ["có thể thay đổi được", ['previous', 'age'].includes(r.key) ? 'no' : "có, ít nhất một phần"]] });
const frac = x => ({ text: `Gãy xương ${x.name}: ${x.is}.`, facts: () => [['type', x.name.toLowerCase()]] });
const phase = p => ({ text: `${p.name}: ${p.is}.`, facts: s => { const d = M.dayAt(M.U(s, 'healing')); return [['roughly', `ngày ${p.from} đến ${p.to}`], ["hoạt động hiện tại", `${Math.round(100 * M.activity(p, d))}%`]]; } });
const stage = (st, i) => ({ text: `Giai đoạn ${i + 1}, ${st.name.toLowerCase()}: ${st.is}.`, facts: () => [["đã vượt qua", i === M.STAGES.length - 1 ? `LSI bài nhảy ≥ ${M.LSI_MIN}%` : "đáp ứng các tiêu chí của nó"]] });
export const PLATES = {
  athlete: { text: "Vận động viên: các yếu tố nội sinh là một phần của họ.", facts: () => [['intrinsic', `${M.RISKS.filter(r => r.kind === 'intrinsic').length} shown`], ['extrinsic', `${M.RISKS.filter(r => r.kind === 'extrinsic').length} shown`]] },
  ...Object.fromEntries(M.RISKS.map(r => [r.key, risk(r)])),
  acute: { text: "Chấn thương cấp tính: một tải trọng vượt quá khả năng chịu đựng.", facts: () => [['load', `${M.SPIKE} × khả năng chịu`]] },
  overuse: { text: "Quá tải: mỗi lần tải đều thấp hơn khả năng chịu, nhưng khả năng chịu mòn dần nếu không đủ hồi phục.", facts: () => [["tải hằng ngày", `${M.REP.load} × khả năng chịu ban đầu`], ["mất thuần mỗi ngày", f(M.REP.damage - M.REP.repair, 3)], ["bị chấn thương vào ngày", M.N_FAIL]] },
  sprain: { text: "Bong gân: các sợi dây chằng bị kéo căng hoặc rách.", facts: s => [["mức độ hiện tại", grade(s).g], ['means', grade(s).is]] },
  strain: { text: "Căng cơ: các sợi cơ hoặc gân bị kéo căng hoặc rách.", facts: s => [["mức độ hiện tại", grade(s).g]] },
  contusion: { text: "Dập mô: một cú va đập ép cơ; máu chảy lan ra.", facts: () => [["còn gọi là", "một vết bầm; một \"cú đầu gối vào đùi\" gây tê liệt chân"]] },
  ...Object.fromEntries(M.FRACTURES.map(x => [x.key, frac(x)])),
  femur: { text: "Xương đùi và các lồi cầu của nó; xương bánh chè ở phía trước.", facts: () => [['joint', "đầu gối, một khớp bản lề biến đổi"]] },
  tibia: { text: "Xương chày, bị kéo ra trước như trong nghiệm pháp Lachman.", facts: s => [['forward', `${f(M.transAt(M.U(s, 'knee')).mm, 1)} mm (minh họa)`]] },
  acl: { text: "ACL: từ mặt sau xương đùi đến mặt trước xương chày. Nó ngăn xương chày trượt ra trước.", facts: s => [['now', M.transAt(M.U(s, 'knee')).torn ? 'torn' : 'intact'], ["rách được gợi ý bởi", `≥ ${M.SIDE_DIFF} mm giữa hai bên`]] },
  pcl: { text: "Dây chằng chéo sau (PCL): ngăn xương chày trượt ra sau.", facts: () => [['crosses', "dây chằng chéo trước, tạo thành hình chữ X"]] },
  pull: { text: "Lực kéo xương chày về phía trước.", facts: () => [['test', "Lachman"]] },
  body: { text: "Cổ và vai: một cú va vào cơ thể cũng có thể làm đầu bị giật.", facts: () => [['rule', "nếu còn nghi ngờ, hãy cho họ nghỉ"]] },
  skull: { text: "Hộp sọ thay đổi tốc độ trước.", facts: () => [['inside', "dịch não tủy"]] },
  brain: { text: "Não bị trễ lại, rồi đập vào hộp sọ: tổn thương cùng bên, rồi đối bên.", facts: () => [['return', `${M.RTS.length} bước tăng dần, mỗi bước ≥ ${M.STEP_H} giờ`]] },
  ball: { text: "Cú va chạm.", facts: () => [["có thể là", "một quả bóng, một cái khuỷu tay, mặt đất"]] },
  cold: { text: "Đơn vị cơ–gân lạnh: cứng hơn, đứt ở độ giãn ngắn hơn.", facts: () => [["hỏng tại", `giãn ${f(100 * M.CURVES.cold.fail)}%`], ["năng lượng hấp thụ", `${f(M.E_COLD, 2)} (illustrative)`]] },
  warm: { text: "Đơn vị cơ–gân ấm: giãn dài hơn và hấp thụ nhiều năng lượng hơn trước khi đứt.", facts: () => [["hỏng tại", `giãn ${f(100 * M.CURVES.warm.fail)}%`], ["năng lượng hấp thụ", `${f(M.E_WARM, 2)} (illustrative)`]] },
  weekly: { text: "Tải hằng tuần: tổng của session RPE × số phút (nhật kí giả định).", facts: s => [['week', week(s) + 1], ['load', `${M.WEEKS[week(s)]} AU`]] },
  chronic: { text: "Tải mãn tính: trung bình trượt bốn tuần.", facts: s => [['now', `${f(M.chronicAt(week(s)))} AU`]] },
  zone: { text: "Mức lí tưởng và ngưỡng nguy hiểm.", facts: () => [["mức lí tưởng", `${M.ZONE.lo}–${M.ZONE.hi}`], ["nguy hiểm khi trên", M.ZONE.danger]] },
  ratio: { text: "Tỉ số khối lượng tập luyện cấp tính so với mạn tính.", facts: s => [['week', week(s) + 1], ['ACWR', f(M.acwrAt(week(s)), 2)], ['zone', M.zoneOf(M.acwrAt(week(s)))]] },
  ...Object.fromEntries(M.PHASES.map(p => [p.key, phase(p)])),
  today: { text: "Thời gian kể từ khi bị thương, trên thang logarit.", facts: s => [['day', f(M.dayAt(M.U(s, 'healing')), 1)]] },
  police: { text: "POLICE: bảo vệ, tải tối ưu, chườm đá, băng ép, kê cao.", facts: () => [['replaced', "PRICE (Nghỉ ngơi được thay bằng Tải tối ưu)"]] },
  ...Object.fromEntries(M.STAGES.map((st, i) => [`stage${i}`, stage(st, i)])),
  criteria: { text: "Tiêu chí: vận động viên chuyển tiếp khi làm được những gì giai đoạn sau đòi hỏi.", facts: () => [['example', `LSI bài nhảy ≥ ${M.LSI_MIN}%`]] },
  rehabber: { text: "Vận động viên, đang leo qua các giai đoạn.", facts: s => [['stage', `${M.stageAt(M.U(s, 'rehab')) + 1} of ${M.STAGES.length}`]] },
};
