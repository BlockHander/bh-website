// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const kv = p => Math.round(M.karvonen(p));
const zt = s => M.ZRUN * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'zones'));
const pw = s => M.WEEKS * 0.999 * M.U(s, 'period');
const comp = k => M.COMPONENTS.find(c => c.key === k);

export const PAGES = [
  {
    kicker: "Chương 6", title: "Rèn luyện", sub: "các thành phần của thể lực, và luyện tập cải thiện chúng như thế nào",
    body: `
      <p class="lede">Thể lực không phải một thứ duy nhất. Một người chạy marathon, một vận động viên thể dục dụng cụ và một thủ môn đều có thể lực tốt, theo những cách khác nhau. Luyện tập bắt đầu bằng việc gọi tên những thành phần nào quan trọng với môn thể thao và với người đó.</p>
      ${tbl(['component', "nó là gì", "một bài kiểm tra phổ biến"], M.COMPONENTS.map(c => [`${c.name}${c.kind === 'skill' ? ' (skill)' : ''}`, c.is, c.test]))}
      <p>Các thành phần <b>liên quan đến sức khỏe</b> (năm thành phần đầu, màu xanh trong hình) ảnh hưởng đến việc cơ thể hoạt động tốt thế nào và nguy cơ bệnh tật. Các thành phần <b>liên quan đến kĩ năng</b> (đánh dấu “skill”) ảnh hưởng đến việc một người thực hiện các động tác thể thao tốt thế nào; chúng phụ thuộc nhiều hơn vào hệ thần kinh và một phần do di truyền.</p>
      <p>Một <b>hồ sơ thể lực</b> chấm điểm một cầu thủ ở từng thành phần; so với các yêu cầu của môn thể thao cho thấy cần luyện gì. Hình cho một tiền vệ bóng đá giả định: sức bền tim mạch hô hấp cao (${comp('cardio').score}/10) để chạy 10 km hoặc hơn mỗi trận, và độ dẻo thấp hơn (${comp('flex').score}/10).</p>
      <p>Các trang tiếp theo nói về cách lập kế hoạch luyện tập: các <b>nguyên tắc</b> làm cho nó hiệu quả, các biến <b>FITT</b>, các <b>phương pháp</b>, và việc <b>chia chu kì</b> một mùa giải.</p>`,
    cam: { target: [ST.components, 4.2, 0], az: -8, el: 12, dist: 58 }, lit: 'cardio', look: {}, scene: 'components',
    fig: "Một hồ sơ thể lực",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "Các nguyên tắc tập luyện", sub: "quá tải, tăng tiến, đặc thù, hồi phục, đa dạng, đảo ngược",
    body: `
      <p class="lede">Cơ thể thích nghi với những yêu cầu đặt lên nó, nhưng chỉ với những yêu cầu đặt lên nó, và chỉ khi nó có thời gian hồi phục.</p>
      ${tbl(['principle', 'meaning'], M.PRINCIPLES.map(p => [p.name, p.is]))}
      <p>Hình cho thấy một đáp ứng minh họa. Mỗi buổi tập (màu xanh) gây <b>mệt mỏi</b> ngay lập tức, nên thành tích giảm xuống. Trong <b>hồi phục</b>, cơ thể sửa chữa và xây dựng vượt mức: thành tích bật lên cao hơn mức ban đầu (<b>siêu bù trừ</b>). Buổi tập tiếp theo, nặng hơn một chút (<b>quá tải tăng tiến</b>), rơi vào mức cao hơn đó, và thể lực leo lên theo từng buổi.</p>
      <ul>
        <li>Quá tải quá ít thì không có gì để thích nghi. Quá nhiều, hoặc hồi phục quá ít, thì mệt mỏi chồng chất: con đường dẫn đến tập luyện quá mức.</li>
        <li><b>Đặc thù</b>: các buổi tập của một vận động viên chạy nước rút rèn hệ ATP–CP và các sợi nhanh; của một người chạy đường dài rèn hệ hiếu khí. VO₂max của một vận động viên bơi cải thiện nhiều nhất khi được đo lúc bơi.</li>
        <li><b>Đảo ngược</b>: khi ngừng tập vào ngày ${M.STOP}, các thành quả mờ đi. Các thích nghi hiếu khí mất trong vài tuần; sức mạnh mất chậm hơn.</li>
        <li><b>Đa dạng</b> giữ cho luyện tập thú vị và phân tán áp lực lên các mô, giảm chấn thương do quá tải.</li>
      </ul>`,
    cam: { target: [ST.overload, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'perf', look: {}, scene: 'overload',
    fig: "Quá tải, hồi phục và tính thuận nghịch",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "FITT", sub: "tần suất, cường độ, thời gian và loại hình",
    body: `
      <p class="lede">Quá tải được áp dụng qua bốn biến, được nhớ là FITT.</p>
      <ul>
        <li><b>Frequency (tần suất)</b>: bao lâu một lần, tính bằng số buổi mỗi tuần.</li>
        <li><b>Intensity (cường độ)</b>: nặng đến mức nào, tính theo % nhịp tim tối đa hoặc dự trữ nhịp tim, % của 1RM, tốc độ, hoặc điểm gắng sức cảm nhận được.</li>
        <li><b>Time (thời gian)</b>: mỗi buổi kéo dài bao lâu (hoặc tổng khối lượng).</li>
        <li><b>Type (loại)</b>: loại hoạt động nào, chọn theo tính đặc thù.</li>
      </ul>
      <p>Hình cho thấy kế hoạch của một người mới bắt đầu giả định và kế hoạch của chính người đó tám tuần sau:</p>
      ${tbl(['', M.PLAN_A.name, M.PLAN_B.name], [['frequency', `${M.sessions(M.PLAN_A)} mỗi tuần`, `${M.sessions(M.PLAN_B)} mỗi tuần`], ['intensity', `${M.PLAN_A.hr[0]}–${M.PLAN_A.hr[1]}% HRmax`, `${M.PLAN_B.hr[0]}–${M.PLAN_B.hr[1]}% HRmax`], ['time', `${M.PLAN_A.min} min`, `${M.PLAN_B.min} min`], ['type', M.PLAN_A.type, M.PLAN_B.type], ["phút mỗi tuần", M.weekMin(M.PLAN_A), M.weekMin(M.PLAN_B)]])}
      <p>Cả bốn biến đều tăng, nhưng từ từ: khối lượng hằng tuần tăng từ ${M.weekMin(M.PLAN_A)} lên ${M.weekMin(M.PLAN_B)} phút trong tám tuần. Tăng một biến mỗi lần, và giữ mức tăng hằng tuần vừa phải, áp dụng quá tải mà vẫn để thời gian hồi phục.</p>
      <p>Các buổi tập cũng được rải trong tuần, để những ngày nặng được theo sau bởi những ngày nhẹ hơn.</p>`,
    cam: { target: [ST.fitt, 3.6, 0], az: -10, el: 14, dist: 52 }, lit: 'plan', look: {}, scene: 'fitt',
    fig: "Một kế hoạch hằng tuần, được tăng dần",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "Các vùng nhịp tim", sub: "đặt cường độ bằng phương pháp Karvonen",
    body: `
      <p class="lede">Nhịp tim tăng theo lượng oxygen tiêu thụ, nên đó là cách thuận tiện để đặt và theo dõi cường độ hiếu khí.</p>
      <p>Nhịp tim tối đa thường được ước tính là 220 − tuổi (mỗi cá nhân lệch khỏi giá trị này 10 bpm hoặc hơn). <b>Phương pháp Karvonen</b> còn dùng nhịp tim lúc nghỉ, và làm việc với <b>dự trữ nhịp tim</b> (HRR), khoảng giữa lúc nghỉ và tối đa:</p>
      <div class="eq">${tex(String.raw`\text{target HR} = \text{HR}_\text{rest} + p \times (\text{HR}_\text{max} - \text{HR}_\text{rest})`)}</div>
      <p>Với một người ${M.AGE} tuổi giả định có nhịp tim lúc nghỉ ${M.HR_REST} bpm, tập ở ${100 * M.TARGET[0]}–${100 * M.TARGET[1]}% HRR:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{HR}_\text{max} &= 220 - ${M.AGE} = ${M.HR_MAX}\ \text{bpm} \qquad \text{HRR} = ${M.HR_MAX} - ${M.HR_REST} = ${M.HRR}\ \text{bpm}\\ ${100 * M.TARGET[0]}\% &: ${M.HR_REST} + ${M.TARGET[0]} \times ${M.HRR} = ${f(M.karvonen(M.TARGET[0]), 1)} \approx ${kv(M.TARGET[0])}\ \text{bpm}\\ ${100 * M.TARGET[1]}\% &: ${M.HR_REST} + ${M.TARGET[1]} \times ${M.HRR} = ${f(M.karvonen(M.TARGET[1]), 1)} \approx ${kv(M.TARGET[1])}\ \text{bpm}\end{aligned}`)}</div>
      <p><b>Phương pháp %HRmax</b> đơn giản hơn sẽ cho ${Math.round(M.pctMax(M.TARGET[0]))}–${Math.round(M.pctMax(M.TARGET[1]))} bpm với cùng các tỉ lệ đó: thấp hơn, vì nó bỏ qua nhịp lúc nghỉ. Một người khỏe hơn có nhịp nghỉ thấp hơn sẽ có vùng khác theo Karvonen, đó là ưu điểm của nó.</p>
      ${tbl(["vùng (% HRR)", "bpm ở đây", "hiệu quả tập luyện"], M.ZONES.map(z => [`${100 * z.p[0]}–${100 * z.p[1]}%`, `${kv(z.p[0])}–${kv(z.p[1])}`, z.name]))}
      <p>Sơ đồ năm vùng đó là một quy ước thường dùng; huấn luyện viên gọi tên các vùng theo nhiều cách. Nhịp tim bị ảnh hưởng bởi nóng, mất nước, caffeine, stress và một số thuốc, nên thường được đối chiếu với điểm gắng sức cảm nhận được (RPE).</p>`,
    cam: { target: [ST.zones, 3.6, 0], az: -6, el: 6, dist: 50 }, lit: 'target', look: {}, scene: 'zones',
    fig: "Các vùng nhịp tim",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "Các phương pháp luyện tập: liên tục, ngắt quãng, fartlek", sub: "cường độ được sắp xếp thế nào trong một buổi tập",
    body: `
      <p class="lede">Cùng một tổng khối lượng công việc có thể được sắp xếp theo những cách rất khác nhau, và cách sắp xếp quyết định điều gì được cải thiện.</p>
      ${tbl(['method', "nó là gì"], M.METHODS.map(m => [m.name, m.is]))}
      <ul>
        <li>Luyện tập <b>liên tục</b> (chạy đều 30 phút, một chuyến đạp xe dài) chủ yếu phát triển hệ hiếu khí và sức bền cơ. Nó đơn giản và hợp với người mới, nhưng có thể đơn điệu và không đặc thù cho các môn chạy dừng–chạy.</li>
        <li>Luyện tập <b>ngắt quãng</b> xen kẽ làm việc và nghỉ có kế hoạch. Vì quãng nghỉ cho phép hồi phục, tổng thời gian ở cường độ cao nhiều hơn mức có thể duy trì liên tục. Tỉ lệ làm:nghỉ và độ dài mỗi đợt nhắm vào hệ năng lượng: các đợt ngắn, tối đa với quãng nghỉ dài (khoảng 1:5 hoặc hơn) cho hệ ATP–CP; các đợt 30 s đến 2 phút với quãng nghỉ khoảng 1:2 cho đường phân kị khí; các đợt dài hơn với quãng nghỉ ngắn (1:1 hoặc ít hơn) cho hệ hiếu khí.</li>
        <li><b>Fartlek</b> (tiếng Thụy Điển nghĩa là “chơi tốc độ”) trộn các nhịp độ một cách tự do, thường trên địa hình đa dạng. Nó rèn cả hệ hiếu khí và kị khí cùng lúc và hợp với người chơi các môn đồng đội, nhưng cường độ khó kiểm soát và ghi lại.</li>
      </ul>
      <p>Trong hình, chấm xanh chạy qua một buổi tập ${M.MRUN} phút cho mỗi phương pháp; phương pháp được làm sáng được mô tả phía trên nó.</p>`,
    cam: { target: [ST.methods, 4.2, 0], az: -6, el: 6, dist: 42 }, lit: 'interval', look: {}, scene: 'methods',
    fig: "Ba cách sắp xếp một buổi tập",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "Luyện tập vòng tròn, kháng lực và plyometric", sub: "các trạm, hiệp và lần lặp, và chu trình giãn–co",
    body: `
      <p class="lede">Một số phương pháp được xác định bằng cách tổ chức các bài tập chứ không phải bằng cường độ theo thời gian.</p>
      <p><b>Luyện tập vòng tròn</b> là một chuỗi các trạm, mỗi trạm là một bài tập khác nhau, làm lần lượt với ít nghỉ. Vòng tập giả định trong hình có ${M.STATIONS.length} trạm, ${M.WORK_S} s làm việc và ${M.REST_S} s để chuyển trạm, lặp lại ${M.LAPS} vòng: ${M.STATIONS.length} × ${M.LAPS} × (${M.WORK_S} + ${M.REST_S}) s = ${M.CIRCUIT_MIN} phút. Xen kẽ các bộ phận cơ thể cho phép một nhóm cơ hồi phục trong khi nhóm khác làm việc; nó phát triển sức bền cơ và thể lực hiếu khí và hợp với tập theo nhóm.</p>
      <p><b>Luyện tập kháng lực</b> dùng tạ, dây hoặc trọng lượng cơ thể. Mức tải được đặt theo phần trăm của <b>mức nâng tối đa một lần (1RM)</b>, và mục tiêu quyết định số lần lặp và thời gian nghỉ:</p>
      ${tbl(['goal', 'reps', 'load', 'sets', 'rest'], M.RESIST.map(r => [r.goal, r.reps, r.load, r.sets, r.rest]))}
      <p>Với 1RM squat giả định là ${M.ONE_RM} kg, bài sức mạnh ở ${M.LOAD_PCT}% dùng ${M.ONE_RM} × ${M.LOAD_PCT / 100} = ${M.LOAD_KG} kg.</p>
      <p><b>Luyện tập plyometric</b> (bật nhảy, nhảy lò cò, nhảy từ độ cao) dùng <b>chu trình giãn–co</b>: một cơ bị giãn nhanh dưới tải (pha ly tâm) rồi lập tức co ngắn (hướng tâm) co mạnh hơn, nhờ năng lượng đàn hồi dự trữ trong gân và phản xạ căng cơ. Giữ thời gian tiếp xúc mặt đất ngắn là mấu chốt. Nó phát triển sức mạnh tức thời cho nhảy và chạy nước rút, nhưng va đập lớn nên cần có nền tảng sức mạnh và tăng tiến cẩn thận.</p>`,
    cam: { target: [ST.circuit, 0.6, 0], az: -8, el: 34, dist: 38 }, lit: 'athlete', look: {}, scene: 'circuit',
    fig: "Một bài tập vòng tròn",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "Chu kì hóa", sub: "chu kì lớn, chu kì vừa và chu kì nhỏ",
    body: `
      <p class="lede">Một vận động viên không thể tập nặng quanh năm và đạt đỉnh ở mọi cuộc đua. <b>Chia chu kì</b> chia năm tập luyện thành các giai đoạn, mỗi giai đoạn có mục đích riêng, để thể lực đạt đỉnh vào lúc quan trọng.</p>
      <ul>
        <li><b>Đại chu kì</b> là toàn bộ kế hoạch, thường là một mùa giải hoặc một năm (bốn năm cho một chu kì Olympic).</li>
        <li><b>Trung chu kì</b> là một khối vài tuần với một trọng tâm, như nền tảng hiếu khí hay tốc độ.</li>
        <li><b>Tiểu chu kì</b> thường là các buổi tập trong một tuần.</li>
      </ul>
      ${tbl(['phase', "tuần (hình)", 'aim'], M.PHASES.map(p => [p.name, `${p.from}–${p.to}`, p.does]))}
      <p>Hình cho thấy mô hình minh họa kinh điển: <b>khối lượng</b> (xanh) cao lúc đầu rồi giảm; <b>cường độ</b> (đỏ) thấp lúc đầu rồi tăng. Trước cuộc thi chính (tuần ${M.PEAK_WEEK}) vận động viên <b>giảm tải</b>: khối lượng giảm mạnh trong một đến ba tuần trong khi giữ cường độ, để mệt mỏi tan đi và thành quả của luyện tập hiện ra.</p>
      <p>Các môn đồng đội có mùa giải dài không thể đạt đỉnh một lần; họ lập các chu kì ngắn hơn và tập duy trì trong giai đoạn thi đấu. Chia chu kì cũng đưa vào các tuần hồi phục, để phòng tập luyện quá mức.</p>`,
    cam: { target: [ST.period, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'intensity', look: {}, scene: 'period',
    fig: "Một mùa giải, được chu kì hóa",
  },
  {
    kicker: "A.3.1 · IB SEHS", title: "Khởi động và thả lỏng", sub: "chuẩn bị cho buổi tập và hồi phục sau đó",
    body: `
      <p class="lede">Một buổi tập bắt đầu bằng việc nâng cơ thể dần dần lên theo công việc sắp tới, và kết thúc bằng việc đưa nó từ từ trở xuống.</p>
      <p><b>Khởi động</b> thường đi từ một bài làm tăng nhịp tim (chạy bộ nhẹ), qua các bài vận động khớp và giãn cơ động, đến các bài đặc thù môn thể thao với cường độ tăng dần. Tác dụng của nó:</p>
      <ul>
        <li>nhiệt độ cơ tăng: enzyme hoạt động nhanh hơn và dẫn truyền thần kinh nhanh hơn, cơ và gân đàn hồi hơn, và hemoglobin nhả oxygen dễ hơn;</li>
        <li>nhịp tim và lưu lượng máu đến các cơ đang làm việc tăng, nên hệ hiếu khí đã chạy sẵn và nợ oxygen nhỏ hơn;</li>
        <li>diễn tập các kĩ năng và sự sẵn sàng về tâm lí (kích thích, tập trung).</li>
      </ul>
      <p>Khởi động cải thiện thành tích trong hầu hết các nghiên cứu; bằng chứng rằng nó phòng chấn thương ở mức vừa phải, mạnh nhất với các chương trình có cấu trúc (như khởi động thần kinh–cơ trong các môn đồng đội). Giãn cơ tĩnh kéo dài ngay trước các môn bùng nổ có thể làm giảm nhẹ sức mạnh tức thời, nên giãn cơ động thường được ưa chuộng hơn.</p>
      <p><b>Thả lỏng</b> (hoạt động nhẹ, rồi giãn cơ) làm nhịp tim giảm từ từ và giữ cho bơm cơ tiếp tục đưa máu về tim, ngăn máu đọng ở chân và chóng mặt. Hồi phục chủ động thải lactate máu nhanh hơn nghỉ ngơi. Chưa chứng minh được là nó phòng đau cơ khởi phát muộn.</p>`,
    cam: { target: [ST.warm, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'wu', look: {}, scene: 'warm',
    fig: "Một buổi tập, từ đầu đến cuối",
  },
  {
    kicker: "A.3.2 · IB SEHS", title: "Vận động thể chất: bao nhiêu là đủ", sub: "các hướng dẫn của WHO",
    body: `
      <p class="lede">Hoạt động thể chất là mọi chuyển động dùng năng lượng, từ đi bộ đến trường đến một trận đấu. Tổ chức Y tế Thế giới (2020) khuyến nghị, cho người lớn:</p>
      <ul>
        <li><b>${M.WHO.adults.moderate[0]}–${M.WHO.adults.moderate[1]} phút</b> hoạt động aerobic mức vừa mỗi tuần, hoặc <b>${M.WHO.adults.vigorous[0]}–${M.WHO.adults.vigorous[1]} phút</b> hoạt động mức mạnh, hoặc kết hợp;</li>
        <li>hoạt động tăng cường cơ bắp ít nhất <b>${M.WHO.adults.strength} ngày</b> mỗi tuần;</li>
        <li>giảm thời gian ngồi nhiều: có hoạt động nào cũng tốt hơn không, và nhiều hơn thì có thêm lợi ích.</li>
      </ul>
      <p>Với trẻ em và thanh thiếu niên (5–17 tuổi), đó là trung bình <b>${M.WHO.youth.daily} phút mỗi ngày</b> hoạt động mức vừa đến mạnh, với hoạt động mạnh và hoạt động tăng cường cơ và xương ít nhất ${M.WHO.youth.vigorousDays} ngày mỗi tuần.</p>
      <p>Hình cộng dồn một tuần giả định: ${M.ACTIVE.filter(m => m).length} ngày, mỗi ngày ${M.ACTIVE.find(m => m)} phút đi bộ nhanh hoặc đạp xe là ${M.ACTIVE_TOT} phút, ở đáy của khoảng dành cho người lớn. Một phút hoạt động mạnh được tính xấp xỉ bằng hai phút mức vừa, nên ${M.WHO.adults.vigorous[0]} phút hoạt động mạnh làm được việc tương đương.</p>
      <p>Hoạt động <b>mức vừa</b> làm nhịp thở và nhịp tim tăng rõ rệt (bạn nói được nhưng không hát được; tiêu hao năng lượng gấp khoảng 3 đến 6 lần khi nghỉ). Hoạt động <b>mức mạnh</b> làm khó nói thành câu (gấp khoảng 6 lần khi nghỉ trở lên).</p>
      <p>Phần lớn thanh thiếu niên và hơn một phần tư người lớn trên thế giới không đạt các khuyến nghị này, đó là lí do thiếu vận động thể chất được xem là một vấn đề sức khỏe cộng đồng lớn.</p>`,
    cam: { target: [ST.benefits, 3.6, 0], az: -6, el: 8, dist: 44 }, lit: 'total', look: {}, scene: 'benefits',
    fig: "Một tuần hướng tới mức khuyến nghị",
  },
  {
    kicker: "A.3.2 · IB SEHS", title: "Lợi ích của việc vận động thể chất", sub: "sức khỏe tim mạch, chuyển hóa và tâm thần",
    body: `
      <p class="lede">Hoạt động đều đặn thay đổi gần như mọi hệ trong cơ thể, và giảm nguy cơ các bệnh mãn tính chính.</p>
      <p><b>Tim mạch.</b> Luyện tập sức bền làm to tâm thất trái và tăng thể tích máu, nên mỗi nhát bóp tống ra nhiều máu hơn. Khi nghỉ, cơ thể cần cung lượng tim gần như cũ, nên tim đập ít hơn (<b>nhịp tim chậm khi nghỉ</b>). Với các giá trị giả định:</p>
      <div class="eq">${tex(String.raw`Q = \text{HR} \times \text{SV}: \quad ${M.HEARTS[0].hr} \times ${M.HEARTS[0].sv}\ \text{mL} = ${f(M.Q(M.HEARTS[0]), 2)}\ \text{L/min} \qquad ${M.HEARTS[1].hr} \times ${M.HEARTS[1].sv}\ \text{mL} = ${f(M.Q(M.HEARTS[1]), 2)}\ \text{L/min}`)}</div>
      <p>Hoạt động cũng làm hạ huyết áp lúc nghỉ, tăng cholesterol HDL và cải thiện chức năng thành mạch, giảm nguy cơ bệnh mạch vành và đột quỵ.</p>
      <p><b>Chuyển hóa.</b> Cơ đang làm việc hấp thu glucose, và luyện tập làm tăng độ nhạy insulin, giảm nguy cơ đái tháo đường típ 2. Hoạt động giúp kiểm soát mỡ cơ thể (cân bằng năng lượng) và làm xương chắc hơn, giảm nguy cơ loãng xương; nó còn làm giảm nguy cơ một số ung thư (đại tràng, vú).</p>
      <p><b>Tinh thần.</b> Hoạt động đều đặn giảm các triệu chứng trầm cảm và lo âu, cải thiện tâm trạng, giấc ngủ và lòng tự trọng, và hỗ trợ chức năng nhận thức, kể cả ở tuổi cao. Thể thao đồng đội thêm sự giao tiếp xã hội.</p>
      <p>Những lợi ích này theo quy luật liều–đáp ứng: mức tăng lớn nhất đến từ việc chuyển từ không hoạt động sang hoạt động một chút.</p>`,
    cam: { target: [ST.heart, 3.4, 0], az: -6, el: 8, dist: 48 }, lit: 'trained', look: {}, scene: 'heart',
    fig: "Ít nhịp hơn, mạnh hơn",
  },
  {
    kicker: "A.3.2 · IB SEHS HL", title: "Kê đơn tập luyện cho các nhóm đặc biệt", sub: "trẻ em, người cao tuổi và người có bệnh mãn tính",
    body: `
      <p class="lede">Một đơn tập luyện áp dụng FITT cho một người. Các nguyên tắc vẫn như cũ; điểm xuất phát, các nguy cơ và mục tiêu thì khác.</p>
      ${tbl(['group', 'emphasis'], M.GROUPS.map(g => [g.name, g.rx]))}
      <ul>
        <li><b>Sàng lọc</b> đi trước: một bảng câu hỏi như PAR-Q+ xác định những người cần tư vấn y tế trước khi bắt đầu.</li>
        <li><b>Trẻ em và thanh thiếu niên</b>: vui chơi và thể thao đa dạng; tập kháng lực an toàn khi được giám sát và có kĩ thuật tốt. Chúng điều hòa nhiệt kém hơn người lớn, nên cần nghỉ và uống nước khi trời nóng.</li>
        <li><b>Người cao tuổi</b>: bài tập sức mạnh và thăng bằng để làm chậm sự mất cơ (giảm cơ do tuổi) và mất xương, và để phòng ngã; hoạt động chịu trọng lượng; khởi động lâu hơn.</li>
        <li><b>Thai kì</b>: khuyến nghị ít nhất ${M.WHO.adults.moderate[0]} phút mỗi tuần hoạt động mức vừa cho phụ nữ không có biến chứng; tránh các môn đối kháng và nằm ngửa phẳng lâu ở giai đoạn cuối thai kì.</li>
        <li><b>Bệnh mãn tính</b> (đái tháo đường típ 2, tăng huyết áp, bệnh tim, béo phì): bắt đầu thấp và tăng chậm; với đái tháo đường, kiểm tra đường huyết quanh các buổi tập; tránh nín thở khi nâng tạ nếu bị tăng huyết áp.</li>
      </ul>
      <p>Khi nhịp tim không đáng tin (thuốc chẹn beta, thai kì, tuổi cao), cường độ được đặt theo <b>thang RPE Borg</b> (${M.BORG[0]}–${M.BORG[1]}) hoặc <b>bài kiểm tra nói chuyện</b>. Đơn tập luyện được xem xét lại và nâng dần khi người đó thích nghi.</p>`,
    cam: { target: [ST.groups, 4.4, 0], az: -8, el: 8, dist: 54 }, lit: 'older', look: {}, scene: 'groups',
    fig: "Ba bài tập kê toa",
  },
];

const cp = k => { const c = comp(k); return { text: `${c.name} (liên quan ${c.kind}): ${c.is}.`, facts: () => [['test', c.test], ["điểm hồ sơ", `${c.score}/10 (hypothetical)`]] }; };
const meth = k => { const m = M.METHODS.find(x => x.key === k); return { text: `Luyện tập ${m.name}: ${m.is}.`, facts: s => { const t = M.MRUN * M.frac(M.clk(s, 'methods') / M.RUN.methods); return [['minute', f(t, 1)], ['intensity', `${Math.round(m.f(t))}% mức tối đa`]]; } }; };
const phase = k => { const p = M.SESSION.find(x => x.key === k); return { text: `${p.name}: phút ${p.from}–${p.to} của buổi tập (minh họa).`, facts: () => [["nhịp tim lúc kết thúc", `${Math.round(M.sessHr(p.to - 0.01))} bpm`]] }; };
const heart = k => { const h = M.HEARTS.find(x => x.key === k); return { text: `Tim ${h.name} khi nghỉ (giá trị giả định).`, facts: () => [["nhịp tim", `${h.hr} bpm`], ["thể tích nhát bóp", `${h.sv} mL`], ["cung lượng tim", `${f(M.Q(h), 2)} L/min`]] }; };
const grp = k => { const g = M.GROUPS.find(x => x.key === k); return { text: `${g.name}: ${g.rx}.`, facts: () => [['first', "sàng lọc (PAR-Q+)"]] }; };
export const PLATES = {
  ...Object.fromEntries(M.COMPONENTS.map(c => [c.key, cp(c.key)])),
  sessions: { text: "Các buổi tập, mỗi buổi nặng hơn buổi trước một chút: quá tải tăng tiến.", facts: () => [['sessions', `${M.SESSIONS.length}, cách 2 ngày một lần`], ["tải cuối cùng", `${f(M.SESSIONS[M.SESSIONS.length - 1].w, 2)} × lần đầu`]] },
  baseline: { text: "Thành tích trước khi bắt đầu tập luyện.", facts: () => [['level', '1.00']] },
  perf: { text: "Thành tích: thể lực đạt được trừ mệt mỏi (mô hình minh họa). Nó giảm sau mỗi buổi tập rồi siêu bù trừ.", facts: s => { const t = M.DAYS * 0.999 * M.smooth(0.02, 0.88, M.U(s, 'overload')); return [['day', f(t, 1)], ['performance', f(M.perfAt(t), 2)]]; } },
  week: { text: "Một chu kì nhỏ: một tuần các buổi tập.", facts: () => [['days', '7']] },
  plan: { text: "Các buổi tập, chiều cao theo thời gian. Chúng chuyển đỏ khi cường độ tăng lên 70–80% HRmax.", facts: () => [['before', `${M.sessions(M.PLAN_A)} × ${M.PLAN_A.min} phút`], ['after', `${M.sessions(M.PLAN_B)} × ${M.PLAN_B.min} phút`]] },
  zonesband: { text: "Năm vùng, mỗi vùng rộng 10% dự trữ nhịp tim.", facts: () => [['HRmax', `${M.HR_MAX} bpm`], ['HRR', `${M.HRR} bpm`]] },
  target: { text: `Vùng mục tiêu, ${100 * M.TARGET[0]}–${100 * M.TARGET[1]}% dự trữ nhịp tim.`, facts: () => [['lower', `${kv(M.TARGET[0])} bpm`], ['upper', `${kv(M.TARGET[1])} bpm`]] },
  hr: { text: "Nhịp tim khi chạy đều (minh họa): nó tăng trong những phút đầu, rồi giữ trong vùng.", facts: s => [['minute', f(zt(s), 1)], ["nhịp tim", `${Math.round(M.hrAt(zt(s)))} bpm`]] },
  continuous: meth('continuous'), interval: meth('interval'), fartlek: meth('fartlek'),
  floor: { text: "Một vòng các trạm, mỗi trạm là một bài tập khác nhau, xen kẽ các bộ phận cơ thể.", facts: () => [["tổng thời gian", `${M.CIRCUIT_MIN} min`]] },
  ...Object.fromEntries(M.STATIONS.map((n, i) => [`st${i}`, { text: `Trạm ${i + 1}: ${n.toLowerCase()}.`, facts: () => [['work', `${M.WORK_S} s`], ['then', `${M.REST_S} s để chuyển trạm`]] }])),
  athlete: { text: "Vận động viên làm việc ở mỗi trạm, rồi chuyển thẳng sang trạm kế tiếp.", facts: s => [["trạm hiện tại", M.STATIONS[M.cycle(s, 'circuit', M.STATIONS.length).k]]] },
  phases: { text: "Các giai đoạn của một đại chu kì (mùa giải minh họa).", facts: s => [['week', `${Math.floor(pw(s)) + 1}`], ['phase', M.phaseAt(pw(s)).name]] },
  volume: { text: "Khối lượng: lượng luyện tập. Cao trong chuẩn bị, giảm trong giai đoạn giảm tải.", facts: s => [['now', f(M.volAt(pw(s)), 2)]] },
  intensity: { text: "Cường độ: nặng đến mức nào. Nó tăng dần về phía giai đoạn thi đấu.", facts: s => [['now', f(M.intAt(pw(s)), 2)]] },
  thisweek: { text: "Một tuần: một chu kì nhỏ.", facts: s => [['week', `${Math.floor(pw(s)) + 1}`], ['aim', M.phaseAt(pw(s)).does]] },
  wu: phase('wu'), main: phase('main'), cd: phase('cd'),
  sesshr: { text: "Nhịp tim trong buổi tập (minh họa).", facts: () => [['peak', `${Math.round(Math.max(...Array.from({ length: 600 }, (_, i) => M.sessHr(i / 10))))} bpm`]] },
  daily: { text: "Số phút hoạt động mức vừa mỗi ngày (giả định).", facts: () => M.WEEK.map((d, i) => [`day ${i + 1}`, `${M.ACTIVE[i]} min`]) },
  total: { text: "Tổng cộng dồn của tuần.", facts: () => [['week', `${M.ACTIVE_TOT} min`]] },
  guide: { text: `WHO (2020): ${M.WHO.adults.moderate[0]}–${M.WHO.adults.moderate[1]} phút hoạt động mức vừa, hoặc ${M.WHO.adults.vigorous[0]}–${M.WHO.adults.vigorous[1]} phút hoạt động mức mạnh, mỗi tuần cho người lớn.`, facts: () => [['plus', `tập sức mạnh ${M.WHO.adults.strength}+ ngày mỗi tuần`]] },
  untrained: heart('untrained'), trained: heart('trained'),
  youth: grp('youth'), older: grp('older'), chronic: grp('chronic'),
};
