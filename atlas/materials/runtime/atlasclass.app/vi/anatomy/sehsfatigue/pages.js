// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const plan = k => M.RS_PLANS.find(p => p.key === k);
const trace = (s, key, a, b) => a + (b - a) * 0.999 * M.smooth(0.03, 0.86, M.U(s, key));

export const PAGES = [
  {
    kicker: "Chương 7 · IB SEHS HL", title: "Mệt mỏi và hồi phục", sub: "vì sao cơ mệt, và chúng hồi phục thế nào",
    body: `
      <p class="lede"><b>Mệt mỏi</b> là sự giảm khả năng sinh lực hoặc công suất, do tập luyện gây ra và được đảo ngược nhờ nghỉ ngơi. Nguyên nhân phụ thuộc vào loại bài tập: chạy nước rút làm cơ mệt theo cách khác với chạy marathon.</p>
      <p>Một bài kiểm tra chạy nước rút lặp lại cho thấy điều đó. Một cầu thủ giả định chạy ${M.SPR.n} lần nước rút, mỗi lần ${M.SPR.work} s, nghỉ ${M.SPR.rest} s giữa các lần, và công suất đỉnh được đo ở mỗi lần:</p>
      ${tbl(['sprint', ...M.POWER.map((_, i) => i + 1)], [["công suất đỉnh (W)", ...M.POWER]])}
      <p>Một <b>chỉ số mệt mỏi</b> tóm tắt công suất đã giảm bao nhiêu:</p>
      <div class="eq">${tex(String.raw`\text{fatigue index} = \frac{\text{highest} - \text{lowest}}{\text{highest}} \times 100 = \frac{${M.P_PEAK} - ${M.P_LOW}}{${M.P_PEAK}} \times 100 = ${f(M.FI, 1)}\%`)}</div>
      <p>Công suất giảm nhanh nhất trong những lần nước rút đầu, vì kho phosphocreatine cạn nhanh hơn mức ${M.SPR.rest} s nghỉ có thể tái tạo, rồi chững lại khi hệ hiếu khí cung cấp nhiều năng lượng hơn. Một cầu thủ khỏe hơn, với PCr hồi phục nhanh hơn, có chỉ số mệt mỏi thấp hơn.</p>
      <p>Chương này tách riêng <b>nơi</b> mệt mỏi xuất hiện (trung ương hay ngoại biên), rồi <b>cái gì</b> gây ra nó (cạn PCr và glycogen, H⁺, mất nước và nhiệt), sau đó là cách cơ thể <b>hồi phục</b>, và điều xảy ra khi hồi phục không đủ: tập luyện quá sức.</p>
    `,
    cam: { target: [ST.sprints, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'power', look: {}, scene: 'sprints',
    fig: "Các lần chạy nước rút lặp lại",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Mệt mỏi trung ương và ngoại biên", sub: "trong hệ thần kinh, hoặc ngay trong cơ",
    body: `
      <p class="lede">Lực cần một chuỗi liên tục từ não đến các cầu nối ngang. Mệt mỏi có thể xuất hiện ở bất kỳ chỗ nào dọc theo chuỗi đó.</p>
      ${tbl(['link', 'type', 'role'], M.CHAIN.map(c => [c.name, c.side, c.is]))}
      <p><b>Mệt mỏi trung ương</b> là sự giảm xung điều khiển mà hệ thần kinh gửi đến cơ: ít đơn vị vận động được huy động hơn, phát xung thưa hơn. Cơ vẫn có thể co mạnh hơn nếu được kích thích trực tiếp. Các nguyên nhân gồm:</p>
      <ul>${M.CENTRAL.map(x => `<li>${x}</li>`).join('')}</ul>
      <p>Nó mang tính bảo vệ: não giảm xung điều khiển trước khi cơ hoặc nhiệt độ cơ thể đạt đến trạng thái nguy hiểm, đó là lý do cảm giác mệt đến trước khi kiệt sức thật sự, và vì sao động lực, âm nhạc hay đám đông có thể làm thay đổi thành tích.</p>
      <p><b>Mệt mỏi ngoại biên</b> xuất hiện tại hoặc sau khớp thần kinh – cơ, ngay trong sợi cơ. Các nguyên nhân gồm:</p>
      <ul>${M.PERIPHERAL.map(x => `<li>${x}</li>`).join('')}</ul>
      <p>Trong hình, các điện thế hoạt động (màu xanh) mang xung điều khiển xuống theo chuỗi; các mắt xích sáng chuyển qua lại giữa vị trí trung ương và ngoại biên. Trong hầu hết các hoạt động thực tế, cả hai cùng góp phần.</p>
    `,
    cam: { target: [ST.chain, 4.6, 0], az: -8, el: 8, dist: 56 }, lit: 'fiber', look: {}, scene: 'chain',
    fig: "Từ não đến cơ",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Cạn kiệt phosphocreatine", sub: "sự mệt mỏi của những nỗ lực ngắn, tối đa",
    body: `
      <p class="lede">Trong các nỗ lực tối đa kéo dài vài giây, ATP được tái tạo chủ yếu từ phosphocreatine (PCr). Kho dự trữ này nhỏ, và khi nó cạn dần, công suất giảm.</p>
      <p>Trong hình minh họa, một lần nước rút ${M.PCR.sprint} s để lại khoảng ${f(M.pcrEnd)}% lượng PCr lúc nghỉ. Sự hồi phục là hiếu khí: ty thể tái tạo PCr bằng ATP từ phosphoryl hóa oxy hóa, nên cần oxy và thời gian. Với chu kỳ bán hồi phục khoảng ${M.PCR.half} s, tỉ lệ PCr đã dùng được khôi phục là</p>
      <div class="eq">${tex(String.raw`\text{restored} = 100\% \times \left(1 - 0.5^{\,t/${M.PCR.half}\,\text{s}}\right)`)}</div>
      ${tbl(['rest', ...M.REST_TIMES.map(r => `${r} s`)], [["% được phục hồi", ...M.REST_TIMES.map(r => f(M.restored(r), 1))]])}
      <p>Vì thế các quãng nghỉ trong tập nước rút dài (2–3 phút hoặc hơn) khi mục tiêu là chất lượng, và ngắn khi mục tiêu là rèn khả năng chịu mệt. Phosphate vô cơ (Pi), được giải phóng khi PCr bị dùng, cũng tích tụ và trực tiếp làm giảm lực của cầu nối ngang, nên nó góp thêm vào sự mệt mỏi.</p>
      <p>Luyện hệ hiếu khí làm PCr hồi phục nhanh hơn, giúp cầu thủ lặp lại các lần nước rút. Thực phẩm bổ sung creatine làm tăng kho PCr và hỗ trợ các nỗ lực cường độ cao lặp lại.</p>
    `,
    cam: { target: [ST.pcr, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'pcrline', look: {}, scene: 'pcr',
    fig: "PCr được dùng và được tái tạo",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Cạn kiệt glycogen", sub: "sự mệt mỏi của các cuộc thi sức bền dài",
    body: `
      <p class="lede">Trong bài tập kéo dài hơn khoảng 90 phút ở nhịp độ khá, giới hạn thường là nhiên liệu: glycogen ở cơ và gan cạn dần.</p>
      <ul>
        <li>Khi <b>glycogen cơ</b> giảm, các sợi cơ không còn chạy đường phân đủ nhanh, và quá trình oxy hóa chất béo không thể cung cấp ATP nhanh bằng. Nhịp độ buộc phải giảm: trong chạy marathon, đó là “đụng tường”.</li>
        <li>Khi <b>glycogen gan</b> giảm, đường huyết tụt xuống (hạ đường huyết). Não phụ thuộc vào glucose, nên điều này gây ra mệt mỏi <b>trung ương</b>: chóng mặt, khó tập trung và mất động lực.</li>
      </ul>
      <p>Trong hình minh họa, một vận động viên đạp xe chỉ uống nước làm glycogen cơ cạn đến mức “tường” sau khoảng ${Math.round(M.wallAt(M.GLY.without))} phút. Nạp ${M.CARB_H} g carbohydrate mỗi giờ giữ đường huyết ổn định và tiết kiệm một phần glycogen cơ, trì hoãn mốc đó đến khoảng ${Math.round(M.wallAt(M.GLY.with))} phút.</p>
      <p>Cạn glycogen cũng đặc thù theo loại sợi: các sợi co chậm cạn trước ở nhịp độ vừa phải; một pha bứt tốc ở cuối huy động các sợi co nhanh còn glycogen, cho đến khi chúng cũng cạn.</p>
      <p>Phòng ngừa theo các chiến lược dinh dưỡng: luyện hệ hiếu khí (dùng nhiều chất béo hơn ở một nhịp độ nhất định), nạp carbohydrate trước các cuộc thi dài, ăn carbohydrate trước và trong khi tập, và giữ nhịp độ đều.</p>
    `,
    cam: { target: [ST.glycogen, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'without', look: {}, scene: 'glycogen',
    fig: "Glycogen trong một chặng đạp xe dài",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "H⁺ và nhiễm toan", sub: "sự mệt mỏi của các nỗ lực nặng kéo dài khoảng một phút",
    body: `
      <p class="lede">Khi đường phân kỵ khí diễn ra nhanh, các ion hydro tích tụ trong cơ nhanh hơn mức chúng có thể được đệm hoặc loại bỏ, và pH giảm.</p>
      <p>pH là thang logarit: [H⁺] = 10<sup>−pH</sup> mol/L. Trong hình giả định, pH cơ giảm từ ${f(M.PH.rest, 1)} xuống ${f(M.PH.end, 1)}:</p>
      <div class="eq">${tex(String.raw`\frac{[\text{H}^+]_{${f(M.PH.end, 1)}}}{[\text{H}^+]_{${f(M.PH.rest, 1)}}} = 10^{\,${f(M.PH.rest, 1)} - ${f(M.PH.end, 1)}} = 10^{${f(M.PH.rest - M.PH.end, 1)}} \approx ${f(M.H_RATIO, 1)}`)}</div>
      <p>mức giảm “chỉ” ${f(M.PH.rest - M.PH.end, 1)} đơn vị là số ion hydro gấp ${f(M.H_RATIO, 1)} lần (${Math.round(M.hplus(M.PH.rest))} lên ${Math.round(M.hplus(M.PH.end))} nmol/L).</p>
      <p>Nhiễm toan được cho là góp phần gây mệt mỏi như sau:</p>
      <ul>
        <li>nó ức chế <b>phosphofructokinase (PFK)</b>, làm chậm đường phân;</li>
        <li>nó cản trở sự giải phóng <b>canxi</b> và sự gắn canxi vào troponin, làm giảm sự hình thành cầu nối ngang;</li>
        <li>nó kích thích các thụ thể đau, làm tăng cảm giác gắng sức (một tác động trung ương).</li>
      </ul>
      <p>Bản thân lactate không còn được xem là nguyên nhân: nó là một nhiên liệu, và sự mệt mỏi của các nỗ lực như vậy đến từ H⁺ cùng với phosphate vô cơ. Bicarbonate trong máu đệm H⁺ (và thực phẩm bổ sung natri bicarbonate có thể giúp ích trong các nội dung thi 1–7 phút); luyện tập làm tăng khả năng đệm của cơ và khả năng loại bỏ H⁺ và lactate.</p>
    `,
    cam: { target: [ST.acid, 4.0, 0], az: -10, el: 10, dist: 48 }, lit: 'hions', look: {}, scene: 'acid',
    fig: "Một sợi cơ trở nên có tính acid",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Mất nước và tăng thân nhiệt", sub: "sự mệt mỏi khi tập luyện trong nóng",
    body: `
      <p class="lede">Cơ đang hoạt động giải phóng phần lớn năng lượng dưới dạng nhiệt. Trong điều kiện nóng ẩm, việc thải nhiệt đó trở thành giới hạn, và mất nước làm nó tệ hơn.</p>
      <ul>
        <li><b>Tranh giành máu:</b> máu cần cho cả cơ lẫn da để thải nhiệt. Khi thể tích huyết tương giảm vì ra mồ hôi, thể tích tâm thu giảm và nhịp tim tăng (trôi tim mạch); có ít máu hơn để chia cho cả hai.</li>
        <li><b>Làm mát kém hơn:</b> một vận động viên mất nước ra ít mồ hôi hơn và đưa ít máu đến da hơn, nên nhiệt độ lõi tăng nhanh hơn.</li>
        <li><b>Một cái phanh bảo vệ:</b> khi nhiệt độ lõi và nhiệt độ não tiến gần khoảng ${M.HEAT.critical} °C, não giảm xung điều khiển đến cơ: mệt mỏi <b>trung ương</b> giúp phòng say nắng.</li>
      </ul>
      <p>Trong hình minh họa, một người chạy bộ uống nước bù mồ hôi chững lại gần ${f(M.HEAT.fluids, 1)} °C sau một giờ, trong khi cũng người đó không uống nước thì vượt quá ${M.HEAT.critical} °C sau khoảng ${Math.round(M.critAt)} phút.</p>
      <p>Glycogen cũng bị dùng nhanh hơn trong nóng. Phòng ngừa: thích nghi nhiệt (10–14 ngày tập trong nóng làm tăng thể tích huyết tương và tốc độ ra mồ hôi, đồng thời hạ nhiệt độ lõi ở một nhịp độ nhất định), uống nước trước và trong khi tập, làm mát trước (đá xay, áo làm mát), và điều chỉnh nhịp độ và thời điểm.</p>
    `,
    cam: { target: [ST.heat, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'dry', look: {}, scene: 'heat',
    fig: "Nhiệt độ lõi khi trời nóng",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Hồi phục: EPOC", sub: "lượng oxy thêm sau tập dùng để làm gì",
    body: `
      <p class="lede">Sau khi tập, mức hấp thụ oxy vẫn cao hơn lúc nghỉ trong vài phút đến vài giờ. Lượng oxy tiêu thụ vượt mức sau tập (EPOC) này dùng để khôi phục cơ thể.</p>
      ${tbl(['component', 'when', "nó phục hồi những gì"], M.EPOC_PHASES.map(p => [p.name, p.when, p.does]))}
      <p>Trong hình giả định, mức hấp thụ giảm từ ${f(M.vo2At(0), 1)} L/min về gần ${M.EP.rest} L/min. Trong ${M.EP.span} phút được hiển thị, thành phần nhanh dùng khoảng ${f(M.EP_FAST, 1)} L oxy và thành phần chậm khoảng ${f(M.EP_SLOW, 1)} L: thành phần chậm nhỏ hơn trên mỗi phút nhưng kéo dài lâu hơn nhiều.</p>
      <ul>
        <li><b>Thành phần nhanh</b> phần lớn kết thúc trong 2–3 phút. Nó là lý do PCr được khôi phục gần hết chỉ sau vài phút nghỉ.</li>
        <li><b>Thành phần chậm</b> bao gồm việc loại bỏ lactate (phần lớn bị oxy hóa làm nhiên liệu; một phần được tái tạo thành glucose ở gan), công thêm của tim và các cơ hô hấp vẫn đang làm việc nặng, nhiệt độ cơ thể tăng, và tác động của các hormone như adrenaline. Sau bài tập dài hoặc rất cường độ cao, nó có thể kéo dài hàng giờ.</li>
      </ul>
      <p>Mọi thứ giúp cơ thể trở về trạng thái nghỉ nhanh hơn, từ khởi động hạ nhiệt chủ động đến làm mát khi ở trong nóng, đều rút ngắn thành phần chậm.</p>
    `,
    cam: { target: [ST.epoc, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'fast', look: {}, scene: 'epoc',
    fig: "EPOC nhanh và chậm",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Tái tổng hợp glycogen", sub: "nạp lại nhiên liệu mất một ngày, và thời điểm rất quan trọng",
    body: `
      <p class="lede">Sau bài tập sức bền kiệt sức, glycogen cần lâu hơn nhiều so với PCr để được tái tạo: khoảng một ngày nếu đủ carbohydrate, và lâu hơn nếu thiếu.</p>
      ${tbl(["sau khi tập luyện", "tốc độ (minh họa)", "trở lại đầy đủ"], M.RS_PLANS.map(p => [p.name, `${p.rate} mmol/kg/h${p.delay ? `, sau ${p.delay} h ở tốc độ thấp hơn` : ''}`, M.rsHours(p) > M.RS.span ? `hơn ${M.RS.span} h` : `khoảng ${Math.round(M.rsHours(p))} h`]))}
      <p>Với tốc độ minh họa ${plan('early').rate} mmol/kg mỗi giờ, để đi từ ${M.RS.from} đến ${M.RS.full} mmol/kg cần</p>
      <div class="eq">${tex(String.raw`\frac{${M.RS.full} - ${M.RS.from}\ \text{mmol/kg}}{${plan('early').rate}\ \text{mmol/kg/h}} = ${f((M.RS.full - M.RS.from) / plan('early').rate)}\ \text{h}`)}</div>
      <ul>
        <li><b>Thời điểm:</b> những giờ đầu sau khi tập là nhanh nhất, vì cơ nhạy với insulin hơn và glycogen synthase hoạt động mạnh nhất. Ăn carbohydrate (${f(M.RECOVER.g[0], 1)}–${f(M.RECOVER.g[1], 1)} g/kg mỗi giờ trong ${M.RECOVER.h} h đầu) ngay lập tức quan trọng nhất khi buổi tập tiếp theo diễn ra trong vòng một ngày.</li>
        <li><b>Lượng:</b> chế độ ăn ít carbohydrate khiến kho dự trữ vẫn thiếu ngay cả sau 2 ngày.</li>
        <li>Thêm protein vào bữa ăn nhẹ phục hồi giúp sửa chữa cơ và có thể giúp tổng hợp glycogen khi lượng carbohydrate nạp vào thấp.</li>
      </ul>
      <p>Vì vậy các vận động viên tập hai lần một ngày, hoặc thi đấu theo giải, nạp lại nhiên liệu ngay; khi có vài ngày giữa các sự kiện, tổng lượng carbohydrate mỗi ngày quan trọng hơn thời điểm.</p>
    `,
    cam: { target: [ST.resynth, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'early', look: {}, scene: 'resynth',
    fig: "Nạp đầy lại glycogen",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Hồi phục chủ động và thụ động; giấc ngủ", sub: "tiếp tục vận động nhẹ nhàng, rồi ngủ đủ",
    body: `
      <p class="lede">Cách một vận động viên trải qua những giờ sau bài tập nặng quyết định họ hồi phục nhanh đến đâu.</p>
      <p><b>Hồi phục chủ động</b> (chạy bộ nhẹ, bơi hoặc đạp xe ở cường độ thấp) giữ cho máu tiếp tục chảy qua các cơ. Các sợi cơ đang làm việc, tim và gan hấp thu lactate và sử dụng nó, nên lactate máu giảm nhanh hơn so với khi nằm nghỉ yên (<b>hồi phục thụ động</b>). Trong hình minh họa, bắt đầu từ ${M.LR.start} mmol/L:</p>
      ${tbl(['', `sau ${M.LR.at} phút`], [["hồi phục chủ động", `${f(M.lacAt(M.LR.at, M.LR.tauActive), 1)} mmol/L`], ["hồi phục thụ động", `${f(M.lacAt(M.LR.at, M.LR.tauPassive), 1)} mmol/L`]])}
      <p>Hồi phục chủ động hữu ích nhất giữa các vòng loại, các hiệp hoặc các trận đấu trong cùng một ngày. Nghỉ thụ động vẫn cần để tái tạo PCr giữa các lần nước rút, vì bất kỳ công thêm nào cũng làm chậm quá trình này.</p>
      <p><b>Giấc ngủ</b> là công cụ hồi phục quan trọng nhất. Hormone tăng trưởng được tiết chủ yếu trong giấc ngủ sâu, hỗ trợ sửa chữa mô; giấc ngủ khôi phục hệ thần kinh và chức năng miễn dịch. Người lớn cần khoảng ${M.SLEEP.adult[0]}–${M.SLEEP.adult[1]} giờ mỗi đêm và thanh thiếu niên ${M.SLEEP.teen[0]}–${M.SLEEP.teen[1]}. Ngủ quá ít làm xấu đi thời gian phản ứng, sức bền, tâm trạng và khả năng ra quyết định, và liên quan đến nhiều chấn thương và bệnh tật hơn. Ngủ trưa ngắn, giờ đi ngủ đều đặn, và hạn chế màn hình và caffeine vào cuối ngày sẽ giúp ích.</p>
      <p>Dinh dưỡng và bù nước (các trang trước) hoàn thiện bức tranh hồi phục.</p>
    `,
    cam: { target: [ST.lactate, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'active', look: {}, scene: 'lactate',
    fig: "Hồi phục chủ động so với thụ động",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Ngâm nước lạnh và các chiến lược khác", sub: "bằng chứng cho thấy và không cho thấy điều gì",
    body: `
      <p class="lede">Tắm nước đá rất phổ biến sau các trận đấu. Bằng chứng ủng hộ nó có thật nhưng hạn chế, và phụ thuộc vào mục tiêu.</p>
      <p>Một phác đồ thường dùng là ngâm đến thắt lưng hoặc ngực trong nước ở ${M.CWI.range[0]}–${M.CWI.range[1]} °C trong ${M.CWI.dur[0]}–${M.CWI.dur[1]} phút (hình: ${M.CWI.temp} °C trong ${M.CWI.min} phút). Các cơ chế được đề xuất: lạnh làm giảm nhiệt độ mô và làm chậm dẫn truyền thần kinh (ít đau hơn); mạch máu ở chân co lại, có thể hạn chế sưng; và áp lực nước đẩy dịch từ chân trở về tim.</p>
      <ul>
        <li><b>Các nghiên cứu thường cho thấy:</b> ngâm nước lạnh có thể giảm đau cơ và cảm giác mệt trong một hai ngày sau đó, và có thể giúp thành tích khi các trận đấu diễn ra sát nhau.</li>
        <li><b>Các nghiên cứu không cho thấy rõ:</b> tác động lớn hoặc nhất quán lên tốc độ hồi phục thực sự của chức năng cơ; nhiều nghiên cứu có quy mô nhỏ, và vận động viên biết mình có được ngâm hay không, nên khó loại trừ hiệu ứng giả dược.</li>
        <li><b>Một cái giá có thể có:</b> ngâm nước lạnh thường xuyên ngay sau tập tạ được phát hiện làm giảm mức tăng lâu dài về kích thước và sức mạnh cơ, có lẽ do làm dịu phản ứng viêm và tín hiệu thúc đẩy sự thích nghi.</li>
      </ul>
      <p>Vì vậy nó phù hợp với các giải đấu và lịch thi đấu dày đặc hơn là các giai đoạn tập mà mục tiêu là thích nghi. <b>Quần áo nén</b> và <b>xoa bóp</b> cho thấy tác động nhỏ lên cơn đau và cảm giác hồi phục. Không cái nào thay thế được giấc ngủ, ăn uống và nghỉ ngơi có kế hoạch.</p>
    `,
    cam: { target: [ST.cold, 4.4, 0], az: -14, el: 14, dist: 40 }, lit: 'water', look: {}, scene: 'cold',
    fig: "Một bồn tắm đá",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Tập luyện quá sức", sub: "khi sự hồi phục không theo kịp",
    body: `
      <p class="lede">Tập nặng nhằm gây ra mệt mỏi ngắn hạn. Rắc rối bắt đầu khi tải tập liên tục vượt quá khả năng hồi phục.</p>
      ${tbl(['state', "hiệu suất hồi phục trong"], M.OVER.map(o => [o.name, o.back]))}
      <ul>
        <li><b>Quá tải có chức năng</b> là một giai đoạn quá tải ngắn có kế hoạch: thành tích tụt xuống, rồi siêu bù trừ sau vài ngày tập nhẹ hơn. Nó là một phần của chu kỳ hóa tập luyện tốt.</li>
        <li><b>Quá tải không có chức năng</b> kéo dài hơn: cần vài tuần đến vài tháng để hồi phục, và không có lợi ích gì ở cuối.</li>
        <li><b>Hội chứng tập luyện quá sức</b> là sự suy giảm thành tích lâu dài dù đã nghỉ, kéo dài vài tháng hoặc hơn.</li>
      </ul>
      <p>Các dấu hiệu gồm thành tích giảm dù vẫn tập, mệt mỏi dai dẳng và chân nặng, rối loạn tâm trạng (cáu gắt, thiếu động lực, trầm cảm), ngủ kém, hay bị nhiễm trùng, chán ăn và sụt cân, và thay đổi nhịp tim lúc nghỉ hoặc biến thiên nhịp tim. Không có xét nghiệm đơn lẻ nào xác nhận nó; phải loại trừ các nguyên nhân khác (bệnh, thiếu năng lượng khả dụng, thiếu máu).</p>
      <p>Phòng ngừa: chu kỳ hóa tập luyện với các tuần hồi phục, tăng tải dần dần, ăn đủ, ngủ đủ, và <b>theo dõi</b>: tải tập và RPE, bảng câu hỏi tâm trạng, giấc ngủ và nhịp tim lúc nghỉ. Điều trị là nghỉ ngơi, đôi khi hàng tháng, vì thế việc phòng ngừa rất quan trọng.</p>
    `,
    cam: { target: [ST.over, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'ots', look: {}, scene: 'over',
    fig: "Ba kết quả của một đợt tập nặng",
  },
];

const link = k => { const c = M.CHAIN.find(x => x.key === k); return { text: `${c.name} (${c.side}): ${c.is}.`, facts: () => [["sự mệt mỏi ở đây là", c.side]] }; };
const rs = k => { const p = plan(k); return { text: `${p.name} (minh họa).`, facts: s => { const t = trace(s, 'resynth', 0, M.RS.span); return [['hours', f(t, 1)], ['glycogen', `${Math.round(M.rsAt(p, t))} mmol/kg`]]; } }; };
const ov = k => { const o = M.OVER.find(x => x.key === k); return { text: `${o.name}: thành tích trở lại sau ${o.back} (minh họa).`, facts: () => [['lowest', `${f(Math.min(...Array.from({ length: 121 }, (_, i) => o.f(i / 10))), 2)} × ban đầu`]] }; };
export const PLATES = {
  power: { text: "Công suất đỉnh ở mỗi lần nước rút (giả định).", facts: () => [['highest', `${M.P_PEAK} W`], ['lowest', `${M.P_LOW} W`]] },
  index: { text: "Chỉ số mệt mỏi: công suất giảm bao nhiêu, tính theo % của giá trị cao nhất.", facts: () => [["chỉ số mệt mỏi", `${f(M.FI, 1)}%`]] },
  brain: link('brain'), cord: link('cord'), neuron: link('neuron'), nmj: link('nmj'), fiber: link('fiber'),
  signals: { text: "Các điện thế hoạt động mang xung điều khiển. Khi mệt mỏi trung ương, chúng đến thưa hơn.", facts: () => [["nguyên nhân trung ương", M.CENTRAL.length], ["nguyên nhân ngoại biên", M.PERIPHERAL.length]] },
  sprint: { text: `Một lần nước rút tối đa ${M.PCR.sprint} s.`, facts: () => [["PCr còn lại", `${f(M.pcrEnd)}%`]] },
  pcrline: { text: "Phosphocreatine trong cơ: bị dùng khi nước rút, được tái tạo hiếu khí khi hồi phục (minh họa).", facts: s => { const t = trace(s, 'pcr', 0, M.PCR.span); return [['time', `${Math.round(t)} s`], ['PCr', `${f(M.pcrAt(t))}%`]]; } },
  resttimes: { text: "Lượng PCr đã dùng được khôi phục sau mỗi quãng nghỉ.", facts: () => M.REST_TIMES.map(r => [`${r} s`, `${f(M.restored(r), 1)}%`]) },
  without: { text: "Glycogen cơ trong một chuyến đạp xe chỉ uống nước (minh họa).", facts: () => [["chạm ngưỡng kiệt sức sau", `khoảng ${Math.round(M.wallAt(M.GLY.without))} phút`]] },
  with: { text: `Glycogen cơ khi nạp ${M.CARB_H} g carbohydrate mỗi giờ (minh họa).`, facts: () => [["chạm ngưỡng kiệt sức sau", `khoảng ${Math.round(M.wallAt(M.GLY.with))} phút`]] },
  wall: { text: "Mức mà tại đó nhịp độ buộc phải giảm.", facts: () => [['level', `${M.GLY.wall} mmol/kg`]] },
  cell: { text: "Tế bào chất của một sợi cơ, nơi đường phân diễn ra.", facts: () => [['buffers', "protein, phosphate, bicarbonate (trong máu)"]] },
  hions: { text: "Các ion hydro: vẽ theo tỉ lệ với nồng độ của chúng.", facts: s => { const ph = M.phAt(M.U(s, 'acid')); return [['pH', f(ph, 2)], ['[H⁺]', `${Math.round(M.hplus(ph))} nmol/L`]]; } },
  gauge: { text: "pH cơ: thang logarit, nên giảm nhỏ là tăng lớn của H⁺.", facts: () => [['rest', f(M.PH.rest, 1)], ["cuối một phút gắng sức", f(M.PH.end, 1)], ["tỉ lệ H⁺", `${f(M.H_RATIO, 1)}×`]] },
  dry: { text: "Nhiệt độ lõi khi không uống nước (minh họa).", facts: () => [["sau 60 phút", `${f(M.coreAt(60, M.HEAT.dry), 1)} °C`], [`vượt ${M.HEAT.critical} °C lúc`, `khoảng ${Math.round(M.critAt)} phút`]] },
  fluids: { text: "Nhiệt độ lõi khi uống nước bù mồ hôi (minh họa).", facts: () => [["sau 60 phút", `${f(M.coreAt(60, M.HEAT.fluids), 1)} °C`]] },
  critical: { text: "Gần nhiệt độ lõi này, não giảm xung điều khiển đến cơ.", facts: () => [['about', `${M.HEAT.critical} °C`]] },
  fast: { text: `${M.EPOC_PHASES[0].name}: ${M.EPOC_PHASES[0].does}.`, facts: () => [["oxygen (hình)", `${f(M.EP_FAST, 2)} L`], ['lasts', M.EPOC_PHASES[0].when]] },
  slow: { text: `${M.EPOC_PHASES[1].name}: ${M.EPOC_PHASES[1].does}.`, facts: () => [["oxygen (hình)", `${f(M.EP_SLOW, 2)} L`], ['lasts', M.EPOC_PHASES[1].when]] },
  recvo2: { text: "Mức hấp thụ oxy khi hồi phục (giả định).", facts: () => [["khi kết thúc tập luyện", `${f(M.vo2At(0), 1)} L/min`], ['resting', `${M.EP.rest} L/min`]] },
  early: rs('early'), late: rs('late'), low: rs('low'),
  full: { text: "Kho glycogen cơ đầy (minh họa).", facts: () => [['level', `${M.RS.full} mmol/kg`]] },
  active: { text: "Hồi phục chủ động: lactate máu giảm nhanh hơn (minh họa).", facts: () => [[`sau ${M.LR.at} phút`, `${f(M.lacAt(M.LR.at, M.LR.tauActive), 1)} mmol/L`]] },
  passive: { text: "Hồi phục thụ động: nằm nghỉ yên (minh họa).", facts: () => [[`sau ${M.LR.at} phút`, `${f(M.lacAt(M.LR.at, M.LR.tauPassive), 1)} mmol/L`]] },
  mark20: { text: `${M.LR.at} phút sau khi bắt đầu hồi phục.`, facts: () => [['difference', `${f(M.lacAt(M.LR.at, M.LR.tauPassive) - M.lacAt(M.LR.at, M.LR.tauActive), 1)} mmol/L`]] },
  tub: { text: "Một bồn tắm đá.", facts: () => [['water', `${M.CWI.range[0]}–${M.CWI.range[1]} °C`], ['time', `${M.CWI.dur[0]}–${M.CWI.dur[1]} phút`]] },
  water: { text: "Nước lạnh: có thể giảm đau cơ trong một hai ngày; dùng thường xuyên sau tập sức mạnh có thể làm giảm mức tăng.", facts: () => [['here', `${M.CWI.temp} °C`]] },
  athlete: { text: "Ngâm đến ngang hông.", facts: () => [['time', `${M.CWI.min} min`]] },
  ripples: { text: "Gợn sóng trên mặt nước.", facts: () => [['moves', "khi vận động viên ổn định chỗ ngồi"]] },
  thermo: { text: "Nhiệt độ nước.", facts: () => [['reading', `${M.CWI.temp} °C`]] },
  for: ov('for'), nfor: ov('nfor'), ots: ov('ots'),
};
