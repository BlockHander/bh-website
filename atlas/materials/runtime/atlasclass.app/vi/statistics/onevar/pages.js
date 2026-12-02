// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const F = M.FIVE, H = M.HEIGHT, S1 = M.STUDENTS[M.ONE];
const nine = M.NINE, nineS = [...nine].sort((a, b) => a - b), nOut = M.NINE_OUT, top = nine[M.NINE_TOP];
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const busF = M.BUS5, carF = M.CAR5;
const below2 = M.MEAN - 2 * M.SD;
const within = k => M.TIMES.filter(v => Math.abs(v - M.MEAN) <= k * M.SD).length / M.N;
const PEAK = M.BINS.reduce((a, b) => b.n > a.n ? b : a);
const zEx = M.zOf(M.Z_EX.x), zB = M.zOf(M.CALC.below), zA = M.zOf(M.CALC.between[0]), zP = M.normInv(M.CALC.pct);

export const PAGES = [
  {
    kicker: "Chương 1", title: "Khám phá dữ liệu một biến", sub: "hình dạng, tâm và độ phân tán",
    body: `
      <p class="lede">Thống kê là khoa học học hỏi từ dữ liệu, và dữ liệu thì luôn biến thiên.</p>
      <p>${M.N} học sinh trong một lớp trả lời hai câu hỏi: bạn đến trường bằng cách nào, và mất bao nhiêu phút? Trong hình, mỗi quả bóng là một học sinh, rơi xuống trục số tại thời gian đi học của em đó.</p>
      <p>Không có hai buổi sáng nào giống nhau. Thời gian dao động từ ${F.min} đến ${F.max} phút, khoảng ba phần tư trong số đó là ${F.q3} hoặc ít hơn. Quy luật ấy, tức là những giá trị nào xuất hiện và xuất hiện bao nhiêu lần, chính là <b>phân phối</b> của biến.</p>
      <p>Bên dưới các chấm, một <b>biểu đồ tần số</b> đếm cùng các thời gian đó theo các khoảng ${M.BIN.w} phút, và bên dưới nữa, một <b>đồ thị tần số tích lũy</b> cộng dồn chúng lại.</p>
      <p>Chương này gọi tên các loại biến, biểu diễn chúng bằng bảng và đồ thị, mô tả một phân phối qua <b>hình dạng</b>, <b>tâm</b> và <b>độ phân tán</b>, đo từng đặc trưng bằng một con số, và kết thúc với mô hình hữu ích nhất: <b>phân phối chuẩn</b>.</p>`,
    cam: { target: [ST.drop, 1.5, 0], az: 0, el: 4, dist: 37 }, lit: 'dots', look: {}, scene: 'drop',
    fig: "Bốn mươi lần đi học",
  },
  {
    kicker: '1.1', title: "Giới thiệu về thống kê", sub: "chúng ta có thể học được gì từ dữ liệu?",
    body: `
      <p class="lede">Dữ liệu là thông tin về các <b>cá thể</b>; một <b>biến</b> là một đặc điểm thay đổi từ cá thể này sang cá thể khác.</p>
      <p>Ở đây các cá thể là ${M.N} học sinh. Quả bóng đỏ là học sinh ${M.ONE + 1}: đi học bằng ${S1.mode}, mất ${S1.time} phút. Một học sinh là một hàng của bộ dữ liệu; mỗi biến là một cột.</p>
      ${tbl(['student', 'mode', "thời gian (phút)"], M.STUDENTS.slice(0, 5).map((s, i) => [i + 1, s.mode, s.time]))}
      <p>Một <b>câu hỏi thống kê</b> chờ đợi câu trả lời có sự biến thiên. “Học sinh ${M.ONE + 1} mất bao lâu để đến trường?” chỉ có một đáp án. “Học sinh trong lớp này mất bao lâu để đến trường?” có ${M.N}, và hỏi về phân phối của chúng.</p>
      <p>Sự biến thiên có ở mọi nơi, nên một quy luật trong dữ liệu có thể là thật hoặc chỉ do ngẫu nhiên. Thống kê giúp phân biệt hai trường hợp này. Các câu hỏi của nó luôn giống nhau: đo ai, đo cái gì, đo bằng cách nào, và có thể kết luận gì về ai.</p>
      <p>${M.N} câu trả lời này mô tả lớp học này. Muốn kết luận về tất cả học sinh của trường thì cần một mẫu ngẫu nhiên (Chương 3).</p>`,
    cam: { target: [ST.drop + 0.3, 1.8, 0], az: -4, el: 7, dist: 35 }, lit: 'student', look: {}, scene: 'drop',
    fig: "Một học sinh, một hàng",
  },
  {
    kicker: '1.2', title: "Ngôn ngữ của sự biến thiên", sub: "biến định tính và biến định lượng",
    body: `
      <p class="lede">Một biến <b>định tính</b> xếp mỗi cá thể vào một nhóm. Một biến <b>định lượng</b> gán cho mỗi cá thể một số có thể đếm hoặc đo được.</p>
      <p>Cách học sinh đi học (đi bộ, xe đạp, xe buýt, ô tô) là biến định tính. Thời gian đi học tính bằng phút là biến định lượng: thực hiện phép tính với nó có ý nghĩa, và các giá trị của nó nằm trên một thang số.</p>
      <p>Trong hình, cùng ${M.N} quả bóng di chuyển giữa hai cách xem. Trên trục số, mỗi quả nằm tại thời gian của nó; sắp theo phương tiện thì chúng rơi vào bốn nhóm. Các cá thể không đổi, chỉ có biến mà ta xem là thay đổi.</p>
      <p>Biến định lượng có thể là <b>rời rạc</b> (số đếm có thể liệt kê: số anh chị em) hoặc <b>liên tục</b> (số đo trên một khoảng: thời gian, chiều cao).</p>
      <p><b>Lưu ý.</b> Không phải số nào cũng là định lượng. Mã bưu chính hay số áo chỉ gắn nhãn cho một nhóm; trung bình của chúng vô nghĩa, nên đó là biến định tính. Một biến định lượng có thể chuyển thành định tính bằng cách chia nhóm: “hơn 20 phút, có hoặc không.”</p>`,
    cam: { target: [ST.cat - 4.6, 1.5, 0], az: 0, el: 5, dist: 52 }, lit: 'students', look: {}, scene: 'cat',
    fig: "Hai biến, một lớp",
  },
  {
    kicker: '1.3', title: "Biểu diễn biến định tính bằng bảng", sub: "tần số và tần số tương đối",
    body: `
      <p class="lede">Một <b>bảng tần số</b> liệt kê mỗi nhóm cùng số lần xuất hiện. Một <b>bảng tần số tương đối</b> cho mỗi số đếm dưới dạng tỉ lệ trên tổng.</p>
      <div class="eq">${tex(String.raw`\text{relative frequency} = \frac{\text{frequency}}{\text{total}}`)}</div>
      ${tbl(['mode', 'frequency', "tần số tương đối", 'percent'], [...M.MODES.map(m => [m, M.COUNT[m], M.REL[m].toFixed(3), pc(M.REL[m], 1)]), ['total', M.N, '1.000', '100.0%']])}
      <p>Các tần số tương đối cộng lại bằng 1 (hoặc 100%), trừ sai số làm tròn. Chúng cho phép so sánh các nhóm có kích thước khác nhau: một lớp 25 học sinh và một trường 2000 học sinh đều có thể có ${pc(M.REL.bus)} học sinh đi xe buýt.</p>
      <p><b>Trong ngữ cảnh.</b> ${M.COUNT.bus} trong ${M.N} học sinh, tức tỉ lệ ${M.COUNT.bus}/${M.N} = ${M.REL.bus.toFixed(3)}, đi xe buýt: đây là cách đến trường phổ biến nhất của lớp này.</p>
      <p>Nhóm phổ biến nhất là <b>mốt</b> của một biến định tính. Bảng của hai biến định tính cùng lúc, tức bảng hai chiều, sẽ có ở Chương 2.</p>`,
    cam: { target: [ST.cat + 5.4, 1.2, 0], az: 0, el: 4, dist: 34 }, lit: 'table', look: {}, scene: 'cat',
    fig: "Đếm theo nhóm",
  },
  {
    kicker: '1.4', title: "Biểu diễn biến định tính bằng đồ thị", sub: "biểu đồ cột và biểu đồ tròn",
    body: `
      <p class="lede">Một <b>biểu đồ cột</b> vẽ mỗi nhóm thành một cột có chiều cao bằng tần số hoặc tần số tương đối. Một <b>biểu đồ tròn</b> cho mỗi nhóm một hình quạt của hình tròn theo tỉ lệ.</p>
      <p>Các cột trong biểu đồ cột tách rời nhau, vì giữa các nhóm không có thang đo, và thứ tự của chúng là do ta chọn. Sắp theo chiều cao giúp dễ thấy nhóm lớn nhất.</p>
      <p>Góc của một hình quạt bằng tần số tương đối × 360°: hình quạt xe buýt là ${M.REL.bus.toFixed(3)} × 360° = ${(M.REL.bus * 360).toFixed(0)}°. Biểu đồ tròn chỉ phù hợp khi các nhóm tạo thành một tổng thể và mỗi cá thể thuộc đúng một nhóm.</p>
      <p><b>Mô tả phân phối định tính.</b> Nêu các nhóm có tần số cao nhất và thấp nhất, và so sánh bằng tỉ lệ, trong ngữ cảnh: “${pc(M.REL.bus)} học sinh đi xe buýt, nhiều hơn mọi phương tiện khác; ${pc(M.REL.walk, 1)} đi bộ.”</p>
      <p><b>Đồ thị gây hiểu lầm.</b> Biểu đồ cột có trục tung không bắt đầu từ 0 sẽ phóng đại sự khác biệt. Hình ảnh minh họa và biểu đồ tròn 3D làm thay đổi cả diện tích và độ sâu chứ không chỉ chiều cao cũng vậy. Hãy đọc thang đo trước khi nhìn hình dạng.</p>`,
    cam: { target: [ST.cat + 18.6, 0.9, 0], az: 0, el: 4, dist: 37 }, lit: 'pie', look: {}, scene: 'cat',
    fig: "Cột và hình quạt",
  },
  {
    kicker: '1.5', title: "Biểu diễn biến định lượng bằng đồ thị", sub: "biểu đồ chấm, biểu đồ thân lá, biểu đồ tần suất và đồ thị tích lũy",
    body: `
      <p class="lede">Đồ thị của một biến định lượng cho thấy phân phối của nó trên trục số: các giá trị nằm ở đâu, và chúng tụ lại hay trải ra thế nào.</p>
      <p>Một <b>biểu đồ chấm</b> đặt một chấm cho mỗi cá thể phía trên giá trị của nó. Một <b>biểu đồ thân lá</b> tách mỗi giá trị thành thân (ở đây là hàng chục) và lá (hàng đơn vị):</p>
      <table class="data">${M.STEMS.map(s => `<tr><th>${s.stem}</th><td style="text-align:left">${s.leaves.join(' ') || '&nbsp;'}</td></tr>`).join('')}</table>
      <p>Chú thích: 1 | 4 nghĩa là 14 phút. Cả hai đều giữ nguyên mọi giá trị.</p>
      <p>Một <b>biểu đồ tần suất (histogram)</b> đếm các giá trị trong những khoảng bằng nhau, hay lớp, ở đây rộng ${M.BIN.w} phút; các cột liền nhau vì thang đo liên tục. Thời gian đúng bằng 15 được xếp vào lớp từ 15 đến 20. Độ rộng lớp khác nhau có thể làm hình thay đổi, nên hãy chọn độ rộng cho thấy được hình dạng mà không che mất chi tiết.</p>
      <p>Một <b>đồ thị tích lũy</b> vẽ, tại cuối mỗi lớp, tỉ lệ các giá trị nhỏ hơn nó. Nó cho đọc được các phân vị: ${pc(M.pctAt(M.PCT.t))} của lớp mất ít hơn ${M.PCT.t} phút, và đồ thị cắt mức 0.5 tại trung vị, khoảng ${M.OGIVE_MED} phút.</p>`,
    cam: { target: [ST.drop, -3.4, 0], az: 0, el: 4, dist: 50 }, lit: 'hist', look: {}, scene: 'drop',
    fig: "Bốn cách vẽ",
  },
  {
    kicker: '1.6', title: "Mô tả phân phối của một biến định lượng", sub: "hình dạng, tâm, độ phân tán và các đặc điểm bất thường",
    body: `
      <p class="lede">Hãy mô tả một phân phối qua <b>hình dạng</b>, <b>tâm</b>, <b>độ phân tán</b> và các <b>đặc điểm bất thường</b>, luôn đặt trong ngữ cảnh của dữ liệu.</p>
      <p><b>Hình dạng.</b> <b>Đối xứng</b>: hai phía gần như phản chiếu nhau. <b>Lệch phải</b>: đuôi dài về phía giá trị lớn hơn. <b>Lệch trái</b>: đuôi dài về phía giá trị nhỏ hơn. Độ lệch được gọi theo đuôi, không phải theo đỉnh. Hãy đếm cả số đỉnh: <b>một đỉnh</b>, <b>hai đỉnh</b> (hai cụm, thường là hai nhóm trộn lẫn), hoặc <b>đều</b> (không có đỉnh rõ rệt).</p>
      <p><b>Đặc điểm bất thường.</b> <b>Khoảng trống</b> (đoạn không có giá trị), <b>cụm</b>, và <b>giá trị ngoại lai</b>: những giá trị nằm xa phần còn lại.</p>
      <p><b>Mô tả lớp học.</b> Phân phối thời gian đi học có một đỉnh và lệch phải, đạt đỉnh từ ${PEAK.a} đến ${PEAK.b} phút. Trung vị khoảng ${F.med} phút, và thời gian nằm trong khoảng từ ${F.min} đến ${F.max} phút. Có một khoảng trống từ ${M.WHISK.hi} đến ${F.max} phút, và ${F.max} phút có thể là giá trị ngoại lai.</p>
      <p>Các từ “khoảng” và “gần như” có chỗ ở đây: hình dạng được đánh giá bằng mắt. Mục 1.7 và 1.8 sẽ cho số liệu về tâm và độ phân tán, cùng một quy tắc xác định giá trị ngoại lai.</p>`,
    cam: { target: [ST.shapes - 0.2, -0.6, 0], az: 0, el: 4, dist: 44 }, lit: 'right', look: {}, scene: 'shapes',
    fig: "Bốn dạng phân phối",
  },
  {
    kicker: '1.7', title: "Thống kê tóm tắt: tâm", sub: "trung bình, trung vị và số nào ít bị ảnh hưởng",
    body: `
      <p class="lede"><b>Trung bình</b> là tổng các giá trị chia cho số giá trị. <b>Trung vị</b> là giá trị ở giữa khi đã sắp xếp theo thứ tự.</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{\sum x_i}{n}`)}</div>
      <p>Chín học sinh của lớp, theo thứ tự: ${nineS.join(', ')}. Trung bình là ${nineS.reduce((a, b) => a + b)}/${nine.length} = ${M.NINE_MEAN.toFixed(1)} phút. Trung vị là giá trị thứ 5 trong 9 giá trị, ${M.NINE_MED} phút. Với số giá trị chẵn, trung vị là trung bình của hai giá trị ở giữa.</p>
      <p><b>Trung bình là điểm cân bằng.</b> Đặt các giá trị lên một thanh: nó cân bằng tại <i>x̄</i> (màu đỏ), nơi các khoảng cách ở hai phía triệt tiêu nhau. Trung vị (màu xanh) chỉ đếm: một nửa số giá trị ở mỗi phía.</p>
      <p><b>Tính bền vững.</b> Trong hình, thời gian đi học ${top} phút trượt ra tới ${top + M.SLIDE.by}. Trung bình đi theo nó, đến ${M.mean(nOut).toFixed(1)} phút; trung vị vẫn ở ${M.median(nOut)}. Trung vị <b>bền vững</b> trước các giá trị cực đoan; trung bình thì không.</p>
      <p>Vì vậy, trong phân phối lệch phải, trung bình bị kéo về phía đuôi, lớn hơn trung vị: với cả lớp, <i>x̄</i> = ${M.MEAN.toFixed(1)} và trung vị là ${F.med}. Với phân phối lệch trái, trung bình nhỏ hơn trung vị. Với phân phối lệch hoặc có giá trị ngoại lai, hãy báo cáo trung vị.</p>`,
    cam: { target: [ST.centre + 0.2, 0.6, 0], az: 0, el: 6, dist: 35 }, lit: 'fulcrum', look: {}, scene: 'centre',
    fig: "Điểm cân bằng",
  },
  {
    kicker: '1.7', title: "Thống kê tóm tắt: độ phân tán", sub: "khoảng biến thiên, IQR và độ lệch chuẩn",
    body: `
      <p class="lede"><b>Độ lệch chuẩn</b> đo khoảng cách điển hình của các giá trị so với trung bình của chúng.</p>
      <div class="eq">${tex(String.raw`s = \sqrt{\frac{\sum (x_i - \bar{x})^2}{n - 1}}`)}</div>
      ${tbl(["<i>x</i>", "<i>x</i> − <i>x̄</i>", "(<i>x</i> − <i>x̄</i>)²"], nine.map((v, i) => [v, f(M.DEV[i], 2), (M.DEV[i] ** 2).toFixed(2)]))}
      <p>Các độ lệch (màu đỏ) có tổng bằng không; tổng bình phương của chúng là ${M.SS.toFixed(2)}. Chia cho <i>n</i> − 1 = ${nine.length - 1} để được <b>phương sai</b>, <i>s</i>² = ${(M.SS / (nine.length - 1)).toFixed(2)}, rồi lấy căn bậc hai: <i>s</i> = ${M.NINE_SD.toFixed(2)} phút.</p>
      <p><b>Diễn giải trong ngữ cảnh:</b> chín thời gian đi học này thường lệch khoảng ${M.NINE_SD.toFixed(1)} phút so với trung bình ${M.NINE_MEAN.toFixed(1)} phút. <i>s</i> bằng 0 chỉ khi mọi giá trị đều bằng nhau, và giống như trung bình, nó không bền vững.</p>
      <p><b>Khoảng biến thiên</b> là max − min. Các <b>tứ phân vị</b> Q<sub>1</sub> và Q<sub>3</sub> là trung vị của nửa dưới và nửa trên (bỏ chính trung vị khi <i>n</i> lẻ); <b>khoảng tứ phân vị</b>, IQR = Q<sub>3</sub> − Q<sub>1</sub>, là độ phân tán của nửa giữa, và bền vững. <b>Phân vị</b> thứ <i>p</i> là giá trị có <i>p</i>% dữ liệu nằm dưới nó.</p>
      <p>Với cả lớp: khoảng biến thiên ${M.RANGE}, IQR ${F.q3} − ${F.q1} = ${M.IQR}, <i>s</i> = ${M.SD.toFixed(1)} phút.</p>`,
    cam: { target: [ST.spread + 0.6, 0.5, 0], az: 0, el: 4, dist: 39 }, lit: 'devs', look: {}, scene: 'spread',
    fig: "Độ lệch so với trung bình",
  },
  {
    kicker: '1.7', title: "Đổi đơn vị", sub: "cộng và nhân mọi giá trị",
    body: `
      <p class="lede">Cộng một hằng số vào mọi giá trị làm dịch chuyển tâm và giữ nguyên độ phân tán. Nhân mọi giá trị với một hằng số thì nhân cả hai với hằng số đó.</p>
      <p>Mười nhiệt độ cao nhất mỗi ngày theo °C, đổi sang °F bằng <i>F</i> = 1.8<i>C</i> + 32. Hình thực hiện qua hai bước: nhân mọi giá trị với 1.8 (các chấm giãn ra), rồi + 32 (chúng cùng dịch chuyển).</p>
      ${tbl(['', 'mean', 'median', 'SD', 'IQR'], [['°C', M.C_MEAN.toFixed(1), M.median(M.CELS), M.C_SD.toFixed(2), M.C_IQR], ['°F', M.F_MEAN.toFixed(2), M.median(M.FAHR).toFixed(1), M.F_SD.toFixed(2), (1.8 * M.C_IQR).toFixed(1)]])}
      <div class="eq">${tex(String.raw`\begin{aligned}\bar{x}_F &= 1.8\,\bar{x}_C + 32 = 1.8(${M.C_MEAN.toFixed(1)}) + 32 = ${M.F_MEAN.toFixed(2)} \\ s_F &= 1.8\,s_C = 1.8(${M.C_SD.toFixed(3)}) = ${M.F_SD.toFixed(2)}\end{aligned}`)}</div>
      <p>Với <i>y</i> = <i>a</i> + <i>bx</i> (<i>b</i> > 0): các số đo vị trí trung tâm và vị trí (trung bình, trung vị, tứ phân vị, bách phân vị) trở thành <i>a</i> + <i>b</i> × giá trị cũ. Các số đo độ phân tán (khoảng biến thiên, IQR, độ lệch chuẩn) được nhân với <i>b</i> và không phụ thuộc <i>a</i>. Phương sai được nhân với <i>b</i>². Hình dạng không thay đổi.</p>
      <p><b>Lỗi thường gặp:</b> cộng 32 vào độ lệch chuẩn. Dịch chuyển mọi giá trị làm chúng cùng di chuyển; khoảng cách giữa chúng, và khoảng cách đến giá trị trung bình, vẫn giữ nguyên.</p>`,
    cam: { target: [ST.units + 0.2, 0.9, 0], az: 0, el: 4, dist: 37 }, lit: 'convert', look: {}, scene: 'units',
    fig: "°C sang °F",
  },
  {
    kicker: '1.8', title: "Biểu diễn đồ thị của các thống kê tóm tắt", sub: "biểu đồ hộp và quy tắc 1.5 × IQR",
    body: `
      <p class="lede"><b>Biểu đồ hộp</b> vẽ tóm tắt năm số: một hộp từ Q<sub>1</sub> đến Q<sub>3</sub>, một đoạn thẳng tại trung vị, và các râu kéo tới giá trị nhỏ nhất và lớn nhất không phải giá trị ngoại lai.</p>
      ${tbl(['min', "Q<sub>1</sub>", 'median', "Q<sub>3</sub>", 'max'], [[F.min, F.q1, F.med, F.q3, F.max]])}
      <p><b>Quy tắc 1.5 × IQR.</b> Một giá trị là <b>giá trị ngoại lai</b> nếu nó nằm cách Q<sub>1</sub> về phía dưới hoặc cách Q<sub>3</sub> về phía trên quá 1.5 × IQR:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{IQR} &= ${F.q3} - ${F.q1} = ${M.IQR} \\ Q_1 - 1.5\,\text{IQR} &= ${F.q1} - ${1.5 * M.IQR} = ${f(M.FENCE.lo)} \\ Q_3 + 1.5\,\text{IQR} &= ${F.q3} + ${1.5 * M.IQR} = ${f(M.FENCE.hi)}\end{aligned}`)}</div>
      <p>Không có thời gian nào nhỏ hơn ${f(M.FENCE.lo)}; ${M.OUTLIERS.join(', ')} lớn hơn ${f(M.FENCE.hi)}, nên nó là giá trị ngoại lai và được vẽ riêng. Râu phải dừng ở ${M.WHISK.hi}, thời gian lớn nhất không phải ngoại lai. Một quy tắc khác mà một số người dùng: cách giá trị trung bình quá 2 độ lệch chuẩn, ở đây là lớn hơn ${(M.MEAN + 2 * M.SD).toFixed(1)}.</p>
      <p>Biểu đồ hộp cho thấy độ lệch: ở đây râu phải dài hơn và trung vị nằm gần Q<sub>1</sub> hơn, nên các thời gian lệch phải. Nó che giấu phần còn lại: khoảng trống, số đỉnh và <i>n</i>. Mỗi phần tư của dữ liệu, chứ không phải mỗi phần tư chiều dài, chứa khoảng một phần tư số giá trị.</p>`,
    cam: { target: [ST.box + 0.2, 0.1, 0], az: 0, el: 4, dist: 37 }, lit: 'boxplot', look: {}, scene: 'box',
    fig: "Năm số và một hàng rào",
  },
  {
    kicker: '1.9', title: "So sánh phân phối của một biến định lượng", sub: "hình dạng, tâm, độ phân tán và giá trị ngoại lai, đặt cạnh nhau",
    body: `
      <p class="lede">Để so sánh các phân phối, hãy vẽ chúng trên cùng một thang và so sánh hình dạng, tâm, độ phân tán và các đặc điểm bất thường, trong ngữ cảnh và bằng các từ so sánh.</p>
      ${tbl(['', "<i>n</i>", 'min', "Q<sub>1</sub>", 'median', "Q<sub>3</sub>", 'max', 'IQR'], [['bus', M.BUS.length, busF.min, busF.q1, busF.med, busF.q3, busF.max, busF.q3 - busF.q1], ['car', M.CAR.length, carF.min, carF.q1, carF.med, carF.q3, carF.max, carF.q3 - carF.q1]])}
      <p><b>Hình dạng.</b> Thời gian đi học bằng xe buýt gần như đối xứng. Thời gian đi bằng ô tô lệch phải, với một giá trị ngoại lai tại ${M.CAR_OUT.join(', ')} phút (lớn hơn Q<sub>3</sub> + 1.5 × IQR = ${M.CARF.hi}).</p>
      <p><b>Tâm.</b> Trung vị thời gian đi bằng xe buýt, ${busF.med} phút, dài hơn trung vị thời gian đi bằng ô tô, ${carF.med} phút, là ${busF.med - carF.med} phút.</p>
      <p><b>Độ phân tán.</b> Thời gian đi bằng ô tô biến động nhiều hơn: IQR là ${carF.q3 - carF.q1} phút so với ${busF.q3 - busF.q1}, và khoảng biến thiên là ${carF.max - carF.min} so với ${busF.max - busF.min}.</p>
      <p>Hãy so sánh trung vị và IQR khi phân phối lệch hoặc có giá trị ngoại lai. Liệt kê các con số không phải là so sánh: hãy nói rõ cái nào lớn hơn. Các đồ thị để so sánh: biểu đồ chấm đặt cạnh nhau, biểu đồ hộp song song, biểu đồ thân lá đối lưng, và biểu đồ tần suất xếp chồng trên cùng một thang.</p>`,
    cam: { target: [ST.compare + 0.2, 0, 0], az: 0, el: 4, dist: 38 }, lit: 'medians', look: {}, scene: 'compare',
    fig: "Xe buýt và ô tô",
  },
  {
    kicker: '1.10', title: "Phân phối chuẩn", sub: "quy tắc thực nghiệm và điểm z",
    body: `
      <p class="lede"><b>Phân phối chuẩn</b> đối xứng, có một đỉnh và hình chuông. Nó được xác định bởi trung bình μ và độ lệch chuẩn σ, viết là N(μ, σ).</p>
      <p>Chiều cao của phụ nữ trưởng thành gần với N(${H.mu}, ${H.sigma}) tính bằng cm. Biểu đồ tần suất là ${H.n} của họ, được vẽ sao cho diện tích bằng 1, với đường cong chuẩn phủ lên trên. μ và σ mô tả một mô hình hoặc tổng thể; <i>x̄</i> và <i>s</i> mô tả dữ liệu (ở đây là ${M.H_MEAN.toFixed(1)} và ${M.H_SD.toFixed(1)} cm).</p>
      <p><b>Quy tắc thực nghiệm.</b> Trong mọi phân phối chuẩn, khoảng 68% giá trị nằm trong khoảng 1σ quanh μ, 95% trong 2σ và 99.7% trong 3σ.</p>
      ${tbl(['within', "1 SD", "2 SD", "3 SD"], [["mô hình chuẩn", '68%', '95%', '99.7%'], [`chiều cao của ${H.n} người`, ...M.WITHIN.map(w => pc(w, 1))]])}
      <p><b>Điểm z.</b> <b>Điểm chuẩn hóa</b> cho biết một giá trị cách giá trị trung bình bao nhiêu độ lệch chuẩn, và theo hướng nào:</p>
      <div class="eq">${tex(String.raw`z = \frac{x - \mu}{\sigma} = \frac{${M.Z_EX.x} - ${H.mu}}{${H.sigma}} = ${zEx.toFixed(2)}`)}</div>
      <p>Một phụ nữ cao ${M.Z_EX.x} cm cao hơn chiều cao trung bình ${zEx.toFixed(2)} độ lệch chuẩn. Điểm z giúp so sánh các giá trị trên những thang khác nhau; chuẩn hóa cho ra một phân phối có trung bình 0 và độ lệch chuẩn 1, gọi là <b>phân phối chuẩn tắc</b>.</p>`,
    cam: { target: [ST.normal, -0.1, 0], az: 0, el: 4, dist: 37 }, lit: 'band', look: {}, scene: 'normal',
    fig: '68, 95, 99.7',
  },
  {
    kicker: '1.10', title: "Tính toán với phân phối chuẩn", sub: "diện tích, bách phân vị và giá trị tại một bách phân vị",
    body: `
      <p class="lede">Trong mô hình chuẩn, tỉ lệ các giá trị trong một khoảng là diện tích dưới đường cong phía trên khoảng đó.</p>
      <p><b>Dưới một giá trị.</b> Tỉ lệ phụ nữ thấp hơn ${M.CALC.below} cm là bao nhiêu?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}z &= \frac{${M.CALC.below} - ${H.mu}}{${H.sigma}} = ${zB.toFixed(2)} \\ P(X < ${M.CALC.below}) &= P(Z < ${zB.toFixed(2)}) \\ &= ${M.P_BELOW.toFixed(3)}\end{aligned}`)}</div>
      <p>Khoảng ${pc(M.P_BELOW, 1)} phụ nữ thấp hơn ${M.CALC.below} cm: ${M.CALC.below} cm ở khoảng bách phân vị thứ ${Math.round(100 * M.P_BELOW)}. Phần phía trên là 1 − ${M.P_BELOW.toFixed(3)} = ${(1 - M.P_BELOW).toFixed(3)}.</p>
      <p><b>Giữa hai giá trị.</b> P(${M.CALC.between[0]} < X < ${M.CALC.between[1]}) = P(${zA.toFixed(2)} < Z < ${zB.toFixed(2)}) = ${M.P_BETWEEN.toFixed(3)}.</p>
      <p><b>Một giá trị từ bách phân vị.</b> Bách phân vị thứ ${Math.round(M.CALC.pct * 100)} có diện tích ${M.CALC.pct.toFixed(2)} phía bên trái, tại <i>z</i> = ${zP.toFixed(3)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x &= \mu + z\sigma \\ &= ${H.mu} + ${zP.toFixed(3)}(${H.sigma}) = ${M.X_PCT.toFixed(1)}\ \text{cm}\end{aligned}`)}</div>
      <p>Hãy trình bày bài làm theo yêu cầu của đề thi: nêu tên phân phối và các tham số của nó, đánh dấu biên và phần diện tích cần tìm (một hình phác), cho điểm z hoặc lệnh trên máy tính với các đầu vào được ghi nhãn (normalcdf: lower ${M.CALC.between[0]}, upper ${M.CALC.between[1]}, μ = ${H.mu}, σ = ${H.sigma}), và trả lời trong ngữ cảnh.</p>`,
    cam: { target: [ST.ncalc, -0.1, 0], az: 0, el: 4, dist: 37 }, lit: 'area', look: {}, scene: 'ncalc',
    fig: "Diện tích là tỉ lệ",
  },
  {
    kicker: '1.10', title: "Mô hình chuẩn có hợp lí không?", sub: "kiểm tra tính chuẩn của dữ liệu",
    body: `
      <p class="lede">Trước khi dùng mô hình chuẩn cho dữ liệu, hãy kiểm tra xem dữ liệu có trông giống phân phối chuẩn không. Nhiều phân phối thực tế không chuẩn.</p>
      <p><b>Vẽ đồ thị dữ liệu.</b> Mô hình chuẩn cần một biểu đồ chấm hoặc biểu đồ tần suất gần đối xứng, có một đỉnh và không có giá trị ngoại lai.</p>
      <p><b>Kiểm tra quy tắc thực nghiệm.</b> Đếm các giá trị nằm trong khoảng 1, 2 và 3 độ lệch chuẩn quanh giá trị trung bình. Chiều cao cho kết quả ${M.WITHIN.map(w => pc(w, 1)).join(', ')}, gần với 68, 95, 99.7.</p>
      <p><b>Xem biểu đồ xác suất chuẩn.</b> Mỗi giá trị được vẽ theo điểm z mà nó sẽ có nếu dữ liệu chuẩn hoàn toàn. Dữ liệu chuẩn nằm gần một đường thẳng, như chiều cao. Dữ liệu lệch thì cong: thời gian đi lại cong lên ở bên phải, do đuôi phải dài.</p>
      <p>Chỉ riêng quy tắc thực nghiệm có thể gây hiểu lầm. ${pc(within(1), 1)} thời gian đi lại nằm trong phạm vi một độ lệch chuẩn quanh giá trị trung bình, gần với 68%. Nhưng <i>x̄</i> − 2<i>s</i> = ${M.MEAN.toFixed(1)} − 2(${M.SD.toFixed(1)}) = ${f(below2)} phút, một thời gian không thể có: mô hình chuẩn sẽ cho khoảng ${pc(M.normCdf(-2), 1)} các chuyến đi nằm dưới giá trị đó. Khi giá trị trung bình cao hơn mốc 0 chưa tới hai độ lệch chuẩn, hãy nghi ngờ phân phối lệch phải.</p>`,
    cam: { target: [ST.check, 0.3, 0], az: 0, el: 4, dist: 37 }, lit: 'npTimes', look: {}, scene: 'check',
    fig: "Thẳng hay cong?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const dropN = s => M.landed(M.dropT(M.clk(s, 'drop')));
const sh = k => M.SHAPES.find(x => x.key === k);
const shapeFacts = k => () => { const x = sh(k); return [['mean', x.mean.toFixed(1)], ['median', `${x.median}`], ['n', `${x.data.length}`]]; };
export const PLATES = {
  dots: { text: `Biểu đồ chấm: mỗi học sinh một chấm, xếp chồng lên nhau khi giá trị lặp lại. Mọi giá trị đều được giữ lại nên không mất thông tin; biểu đồ này hiệu quả nhất với các tập dữ liệu nhỏ.`,
    facts: s => [['landed', `${dropN(s)} of ${M.N}`], ['mean', `${M.MEAN.toFixed(1)} min`], ['median', `${F.med} min`]] },
  student: { text: `Một cá thể: một hàng của tập dữ liệu. Các câu trả lời của học sinh này là một giá trị của mỗi biến.`, facts: () => [['student', `${M.ONE + 1}`], ['mode', S1.mode], ['time', `${S1.time} min`]] },
  hist: { text: `Biểu đồ tần suất: các thời gian được đếm theo các khoảng rộng ${M.BIN.w} phút. Chiều cao của cột là số đếm; các cột liền nhau vì thời gian là liên tục. Lệch phải, có một khoảng trống và một chuyến đi rất dài.`,
    facts: () => M.BINS.filter(b => b.n).map(b => [`${b.a}–${b.b} phút`, `${b.n}`]) },
  ogive: { text: "Tần suất tương đối tích lũy: tại đầu mút phải của mỗi khoảng, tỉ lệ học sinh nằm dưới nó. Chỗ cắt mức 0.5 là trung vị; mọi độ cao đều là một bách phân vị.",
    facts: () => [["trung vị, đọc tại 0.5", `${M.OGIVE_MED} min`], [`dưới ${M.PCT.t} phút`, pc(M.pctAt(M.PCT.t))]] },
  students: { text: "Cũng 40 học sinh đó, được tô màu theo cách đi lại. Trên trục số, chúng cho thấy thời gian (định lượng); khi xếp vào các cột, chúng cho thấy phương tiện (định tính).",
    facts: () => M.MODES.map(m => [m, `${M.COUNT[m]}`]) },
  table: { text: "Bảng tần số: số đếm trong mỗi nhóm, và số đếm đó dưới dạng tỉ lệ trên tổng 40.", facts: () => M.MODES.map(m => [m, `${M.COUNT[m]} · ${M.REL[m].toFixed(3)}`]) },
  barchart: { text: "Biểu đồ cột của các tần suất tương đối. Các cột tách rời nhau: giữa các nhóm không có thang đo.", facts: () => M.MODES.map(m => [m, M.REL[m].toFixed(3)]) },
  pie: { text: "Biểu đồ tròn: góc của mỗi hình quạt bằng tần suất tương đối × 360°. Chỉ dùng cho các phần của một tổng thể.", facts: () => M.MODES.map(m => [m, `${(M.REL[m] * 360).toFixed(0)}°`]) },
  sym: { text: "Gần đối xứng: chiều cao của phụ nữ. Nửa trái và nửa phải gần như phản chiếu nhau, nên giá trị trung bình và trung vị gần nhau.", facts: shapeFacts('sym') },
  right: { text: "Lệch phải: thời gian đi lại của lớp. Phần lớn ngắn; một đuôi dài kéo về bên phải, có một khoảng trống và một giá trị ngoại lai. Giá trị trung bình bị kéo về phía đuôi.", facts: shapeFacts('right') },
  left: { text: "Lệch trái: điểm của một bài kiểm tra dễ. Phần lớn cao; một đuôi kéo về phía điểm thấp, và giá trị trung bình nằm dưới trung vị.", facts: shapeFacts('left') },
  bi: { text: "Hai đỉnh: thời gian giữa các lần phun của một mạch nước phun. Có hai đỉnh, thường là dấu hiệu của hai loại cá thể bị trộn lẫn (lần phun ngắn và dài).", facts: shapeFacts('bi') },
  nine: { text: "Chín thời gian đi lại trên một thanh đòn. Giá trị màu đỏ trượt ra rồi trượt về; các giá trị còn lại đứng yên.", facts: s => { const x = M.nineAt(M.clk(s, 'centre')); return [["giá trị di chuyển", `${Math.round(x[M.NINE_TOP])} min`], ['sum', `${x.reduce((a, b) => a + b).toFixed(0)}`]]; } },
  fulcrum: { text: "Giá trị trung bình là điểm mà thanh đòn cân bằng. Một giá trị ở xa làm nó dịch chuyển rất nhiều: giá trị trung bình không bền vững.", facts: s => [['x̄', `${M.mean(M.nineAt(M.clk(s, 'centre'))).toFixed(2)} min`]] },
  median: { text: "Trung vị: giá trị ở giữa trong chín giá trị đã sắp xếp. Di chuyển giá trị lớn nhất không làm nó dịch chuyển: bền vững.", facts: () => [['median', `${M.NINE_MED} min`], ["số giá trị dưới / trên", '4 / 4']] },
  values: { text: "Chín giá trị, mỗi giá trị một hàng, và giá trị trung bình của chúng (đường màu đen).", facts: () => [['x̄', `${M.NINE_MEAN.toFixed(2)} min`], ['n', `${nine.length}`]] },
  devs: { text: "Mỗi độ lệch x − x̄. Các giá trị âm và dương triệt tiêu nhau hoàn toàn, nên các độ lệch được bình phương trước khi lấy trung bình (chia cho n − 1).",
    facts: () => [["tổng các độ lệch", '0'], ["tổng bình phương", M.SS.toFixed(2)], ['s', `${M.NINE_SD.toFixed(2)} min`]] },
  sdbar: { text: "Một độ lệch chuẩn về mỗi phía của giá trị trung bình: khoảng cách điển hình của một giá trị so với giá trị trung bình.", facts: () => [["x̄ − s", `${(M.NINE_MEAN - M.NINE_SD).toFixed(1)}`], ["x̄ + s", `${(M.NINE_MEAN + M.NINE_SD).toFixed(1)}`]] },
  celsius: { text: "Mười nhiệt độ cao nhất trong ngày như đã ghi, theo °C.", facts: () => [['mean', `${M.C_MEAN.toFixed(1)} °C`], ['SD', `${M.C_SD.toFixed(2)} °C`]] },
  convert: { text: "Cũng mười ngày đó trên đường đổi sang °F: trước hết mọi giá trị × 1.8, rồi + 32.", facts: s => { const U = M.unitsAt(M.clk(s, 'units')); return [["× hiện tại", U.k.toFixed(2)], ["+ hiện tại", U.a.toFixed(1)]]; } },
  meanSd: { text: "Giá trị trung bình (đường thẳng) và một độ lệch chuẩn về mỗi phía (thanh). Phép nhân làm giãn cả hai; phép cộng làm dịch chuyển giá trị trung bình và giữ nguyên độ lệch chuẩn.", facts: s => { const U = M.unitsAt(M.clk(s, 'units')); return [['mean', M.mean(U.vals).toFixed(2)], ['SD', M.sd(U.vals).toFixed(2)]]; } },
  dots5: { text: "Thời gian đi lại của lớp, bên dưới biểu đồ hộp của chúng.", facts: () => [['n', `${M.N}`]] },
  outlier: { text: `${M.OUTLIERS.join(', ')} phút: lớn hơn Q3 quá 1.5 × IQR. Nó được vẽ riêng, và râu dừng lại trước nó.`, facts: () => [["hàng rào trên", `${M.FENCE.hi}`], ['value', `${M.OUTLIERS.join(', ')}`]] },
  boxplot: { text: "Tóm tắt năm số được vẽ ra: mỗi phần chứa khoảng một phần tư số học sinh. Râu phải dài hơn và trung vị gần Q1: lệch phải.", facts: () => [['min', `${F.min}`], ['Q1', `${F.q1}`], ['median', `${F.med}`], ['Q3', `${F.q3}`], ['max', `${F.max}`]] },
  fences: { text: "Các hàng rào, cách các tứ phân vị 1.5 × IQR. Chỉ hàng rào trên nằm trong thang; hàng rào dưới nhỏ hơn không.", facts: () => [["hàng rào dưới", f(M.FENCE.lo)], ["hàng rào trên", f(M.FENCE.hi)]] },
  bus: { text: "Thời gian đi lại của học sinh đi xe buýt: gần đối xứng, không có giá trị ngoại lai.", facts: () => [['median', `${busF.med}`], ['IQR', `${busF.q3 - busF.q1}`], ['mean', M.mean(M.BUS).toFixed(1)]] },
  car: { text: "Thời gian đi lại của học sinh đi ô tô: lệch phải, có một giá trị ngoại lai.", facts: () => [['median', `${carF.med}`], ['IQR', `${carF.q3 - carF.q1}`], ['mean', M.mean(M.CAR).toFixed(1)]] },
  medians: { text: "Hai trung vị, trên cùng một thang: so sánh các tâm, tính bằng phút.", facts: () => [['bus', `${busF.med}`], ['car', `${carF.med}`], ['difference', `${busF.med - carF.med}`]] },
  heights: { text: `Chiều cao của ${H.n} phụ nữ, được chia thang sao cho tổng diện tích các cột bằng 1, để nằm dưới một đường cong mật độ.`, facts: () => [['x̄', `${M.H_MEAN.toFixed(1)} cm`], ['s', `${M.H_SD.toFixed(1)} cm`]] },
  curve: { text: `Hàm mật độ chuẩn N(${H.mu}, ${H.sigma}): đối xứng qua μ, có các điểm uốn tại μ ± σ, tổng diện tích bằng 1.`, facts: () => [['μ', `${H.mu} cm`], ['σ', `${H.sigma} cm`]] },
  band: { text: "Diện tích nằm trong khoảng k độ lệch chuẩn quanh giá trị trung bình: như nhau trong mọi phân phối chuẩn.", facts: s => { const k = M.bandK(M.clk(s, 'normal')); return [['k', `${k}`], ['area', M.RULE[k - 1].toFixed(4)], ["chiều cao trong khoảng", pc(M.WITHIN[k - 1], 1)]]; } },
  curve2: { text: `Cùng một mô hình, N(${H.mu}, ${H.sigma}).`, facts: () => [['μ', `${H.mu}`], ['σ', `${H.sigma}`]] },
  area: { text: "Diện tích bên trái x: tỉ lệ phụ nữ thấp hơn x, và bách phân vị của x.", facts: s => { const x = M.calcX(M.clk(s, 'ncalc')); return [['x', `${x.toFixed(1)} cm`], ['z', f(M.zOf(x), 2)], ['area', M.normCdf(x, H.mu, H.sigma).toFixed(3)]]; } },
  npHeights: { text: "Chiều cao so với điểm z kì vọng: gần như một đường thẳng, nên có thể dùng mô hình chuẩn.", facts: () => [["trong 1, 2, 3 SD", M.WITHIN.map(w => pc(w, 1)).join(', ')]] },
  npTimes: { text: "Thời gian đi lại so với điểm z kì vọng: các điểm cong lên ở bên phải. Lệch phải; không chuẩn.", facts: () => [["x̄ − 2s", `${f(below2)} min`], ["thời gian ngắn nhất", `${F.min} min`]] },
};
