// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const F = M.FEMUR, L = M.LS, C = M.CAT;
const A1 = L.a.toFixed(1), B2 = L.b.toFixed(2), R2 = L.r.toFixed(2), R3 = L.r.toFixed(3);
// the femur data, in two rows of seven pairs
const half = F.n / 2;
const femurTable = [0, half].map(o => `<table class="data"><tr><th>xương đùi (cm)</th>${F.x.slice(o, o + half).map(v => `<td>${v.toFixed(1)}</td>`).join('')}</tr><tr><th>chiều cao (cm)</th>${F.y.slice(o, o + half).map(v => `<td>${v.toFixed(1)}</td>`).join('')}</tr></table>`).join('');
// the two-way table, with its totals
const twoWay = `<table class="data"><tr><th></th>${C.cols.map(c => `<th>${c}</th>`).join('')}<th>tổng</th></tr>
  ${C.rows.map((r, i) => `<tr><th>${r}</th>${C.n[i].map(v => `<td>${v}</td>`).join('')}<td>${M.ROWT[i]}</td></tr>`).join('')}
  <tr><th>tổng</th>${M.COLT.map(v => `<td>${v}</td>`).join('')}<td>${M.TOT}</td></tr></table>`;
const condTable = `<table class="data"><tr><th></th>${C.cols.map(c => `<th>${c}</th>`).join('')}</tr>
  ${C.rows.map((r, i) => `<tr><th>${r}</th>${M.COND[i].map(v => `<td>${pc(v)}</td>`).join('')}</tr>`).join('')}
  <tr><th>tất cả</th>${M.MARG.map(v => `<td>${pc(v)}</td>`).join('')}</tr></table>`;
const K = M.KINDS, XF = M.XFITS, XK = M.XP.keys;
const PRED = M.yhat(M.PRED.x), FAR = M.yhat(M.PRED.far);
const RX = F.x[M.RMAX], RY = F.y[M.RMAX], RYH = M.yhat(RX);
const LG = M.FIT_LOG, LA = LG.a.toFixed(3), LB = LG.b.toFixed(4);

export const PAGES = [
  {
    kicker: "Chương 2", title: "Khám phá dữ liệu hai biến", sub: "biểu đồ phân tán và đường hồi quy bình phương nhỏ nhất",
    body: `
      <p class="lede">Hai đại lượng được đo trên mỗi cá thể: đại lượng này có cho biết điều gì về đại lượng kia không, và cho biết nhiều đến mức nào?</p>
      <p>Các nhà pháp y ước lượng chiều cao của một người từ một chiếc xương. Hình vẽ chiều dài xương đùi (xương đùi ở chân) theo chiều cao của ${F.n} người trưởng thành. Người cao hơn có xương đùi dài hơn, và các điểm nằm gần một đường thẳng.</p>
      <p>Đường thẳng nào? Một đường thử kẻ qua các điểm sẽ lệch khỏi mỗi điểm một đoạn gọi là <b>phần dư</b>, màu đỏ. Bình phương mỗi phần dư (các hình vuông đỏ) rồi cộng diện tích lại. Khi đường thử xoay, tổng diện tích thay đổi; <b>đường bình phương tối thiểu</b> là đường làm cho tổng này nhỏ nhất: ở đây <i>ŷ</i> = ${A1} + ${B2}<i>x</i>, với tổng diện tích ${M.SSE.toFixed(0)} cm².</p>
      <p>Chương này bắt đầu với các biến định tính (bảng hai chiều, biểu đồ cột, phần trăm có điều kiện), sau đó mô tả biểu đồ phân tán, đo mức độ liên hệ tuyến tính bằng <b>hệ số tương quan</b> <i>r</i>, xác định và kiểm tra đường bình phương tối thiểu, rồi xét một điểm bất thường, hoặc một đường cong, ảnh hưởng thế nào đến đường đó.</p>
    `,
    cam: { target: [ST.fit - 0.2, 0.3, 0], az: -4, el: 4, dist: 54 }, lit: 'squares', look: {}, scene: 'fit',
    fig: "Đường bình phương nhỏ nhất",
  },
  {
    kicker: '2.1', title: "Các biến có liên quan không?", sub: "một quy luật hay do ngẫu nhiên?",
    body: `
      <p class="lede">Hai biến có <b>mối liên hệ</b> khi biết giá trị của biến này cho ta biết điều gì đó về giá trị của biến kia.</p>
      <p>Thống kê bắt đầu từ một câu hỏi về sự biến thiên. Người trưởng thành có xương đùi dài hơn có xu hướng cao hơn không? Cách học sinh đến trường có phụ thuộc vào nơi các em sống không? Mỗi câu hỏi ghép hai biến được đo trên cùng các cá thể.</p>
      <p>Dữ liệu luôn biến thiên, nên một số quy luật có thể xuất hiện chỉ do ngẫu nhiên. Hình này kiểm tra điều đó. Bên trái là các cặp số liệu thật, <i>r</i> = ${R2}. Bên phải, cùng ${F.n} chiều cao đó được xáo trộn ngẫu nhiên giữa cùng ${F.n} xương đùi, hết lần này đến lần khác. Việc xáo trộn phá vỡ mọi mối liên hệ thật, nên quy luật còn lại là do ngẫu nhiên.</p>
      <p>Bên dưới là hệ số tương quan của từng lần trong ${M.SHUF.k} lần xáo trộn. Chúng phân tán quanh 0, và giá trị xa nhất là ${f(M.SHUF_R[M.SHUF_R.map(Math.abs).indexOf(M.SHUF_MAX)])}. Giá trị thật ${R2} nằm ngoài tất cả: chỉ riêng ngẫu nhiên không phải là lời giải thích đáng tin cho một quy luật mạnh như vậy.</p>
      <p>Đó là cách lập luận của cả khóa học thu nhỏ lại: hỏi xem chỉ riêng ngẫu nhiên sẽ tạo ra điều gì, rồi xem dữ liệu có giống như vậy không. Các chương sau sẽ làm điều này chính xác hơn.</p>
    `,
    cam: { target: [ST.shuffle + 0.1, 0, 0], az: -3, el: 3, dist: 50 }, lit: 'shuffled', look: {}, scene: 'shuffle',
    fig: "Các cặp thật và các cặp bị xáo trộn",
  },
  {
    kicker: '2.2', title: "Hai biến định tính", sub: "bảng hai chiều và biểu đồ cột",
    body: `
      <p class="lede"><b>Bảng hai chiều</b> đếm số cá thể trong từng tổ hợp của hai biến định tính.</p>
      <p>${M.TOT} học sinh được hỏi các em sống ở đâu và thường đến trường bằng cách nào:</p>
      ${twoWay}
      <p>Các tổng ở rìa bảng là các số đếm <b>biên</b>: mỗi biến xét riêng. ${M.COLT[2]} trong ${M.TOT} học sinh đến trường bằng ô tô, bất kể nơi sống.</p>
      <p><b>Cột ghép cạnh nhau</b> (bên trái) vẽ các số đếm. Chúng dễ đọc nhưng khó so sánh khi các nhóm có kích thước khác nhau: có ${M.ROWT[1]} học sinh ngoại ô nhưng chỉ có ${M.ROWT[2]} học sinh nông thôn, nên số đếm gây hiểu lầm.</p>
      <p><b>Cột phân đoạn</b> (bên phải) khắc phục điều đó: mỗi nhóm là một cột cao 100%, chia theo tỉ lệ của chính học sinh trong nhóm. Học sinh nông thôn đến trường bằng ô tô ${pc(M.COND[2][2])} số lần, học sinh thành phố ${pc(M.COND[0][2])}. <b>Biểu đồ khảm</b> (2.3) còn làm cho bề rộng mỗi cột tương ứng với kích thước nhóm.</p>
      <p>Hãy chọn biến nào chia các cột tùy theo câu hỏi. Để so sánh cách đi lại giữa các nơi, hãy vẽ một cột cho mỗi nơi.</p>
    `,
    cam: { target: [ST.table - 7.6, 1.8, 0], az: -8, el: 8, dist: 48 }, lit: 'sideby', look: {}, scene: 'table',
    fig: "Tần số và tỉ lệ",
  },
  {
    kicker: '2.3', title: "Đồng thời, biên và có điều kiện", sub: "ba loại tần suất tương đối",
    body: `
      <p class="lede">Tần suất tương đối là một số đếm chia cho một tổng. Bạn chia cho tổng nào sẽ quyết định ý nghĩa của nó.</p>
      <ul>
        <li><b>Đồng thời</b>: một ô chia cho tổng cả bảng. ${C.n[2][2]} trong ${M.TOT} học sinh sống ở nông thôn và đến trường bằng ô tô: ${C.n[2][2]}/${M.TOT} = ${pc(M.JOINT[2][2], 1)}.</li>
        <li><b>Biên</b>: tổng của một hàng hoặc một cột chia cho tổng cả bảng. ${M.COLT[2]}/${M.TOT} = ${pc(M.MARG[2])} tổng số học sinh đến trường bằng ô tô.</li>
        <li><b>Có điều kiện</b>: một ô chia cho tổng hàng hoặc tổng cột của chính nó. Trong số học sinh nông thôn, ${C.n[2][2]}/${M.ROWT[2]} = ${pc(M.COND[2][2])} đi bằng ô tô. Trong số những người đi ô tô, ${C.n[2][2]}/${M.COLT[2]} = ${pc(M.COLCOND[2][2], 1)} là học sinh nông thôn.</li>
      </ul>
      <p>Hai loại cuối khác nhau: ‘trong số học sinh nông thôn, tỉ lệ đi ô tô’ và ‘trong số người đi ô tô, tỉ lệ học sinh nông thôn’ chia cho các tổng khác nhau. Hãy đọc kĩ nhóm được nêu sau từ <i>trong số</i> hoặc sau từ <i>biết rằng</i>: tổng đó là mẫu số.</p>
      <p><b>Biểu đồ khảm</b> cho thấy cả ba cùng lúc. Bề rộng mỗi cột là tỉ lệ biên của nơi đó; chiều cao mỗi khối là tỉ lệ có điều kiện trong nơi đó; nên diện tích mỗi khối là một tỉ lệ đồng thời. Khối ô tô nông thôn chiếm ${pc(M.JOINT[2][2], 1)} toàn bộ biểu đồ khảm.</p>
    `,
    cam: { target: [ST.table + 2.6, 1.8, 0], az: 6, el: 8, dist: 46 }, lit: 'mosaic', look: {}, scene: 'table',
    fig: "Diện tích là tỉ lệ đồng thời",
  },
  {
    kicker: '2.3', title: "Mối liên hệ giữa các biến định tính", sub: "so sánh các phân phối có điều kiện",
    body: `
      <p class="lede">Hai biến định tính có liên hệ với nhau khi phân phối có điều kiện của biến này khác nhau giữa các loại của biến kia.</p>
      <p>Các phân phối có điều kiện của cách đi lại, cho từng nơi sống và cho tất cả học sinh gộp lại:</p>
      ${condTable}
      <p>Nếu cách đi lại không phụ thuộc vào nơi sống, mọi hàng sẽ giống hàng ‘tất cả’, và các cột phân đoạn sẽ được chia ở cùng một độ cao. Thực tế không như vậy: tỉ lệ đi ô tô tăng từ ${pc(M.COND[0][2])} ở thành phố lên ${pc(M.COND[1][2])} ở ngoại ô và ${pc(M.COND[2][2])} ở nông thôn, trong khi tỉ lệ đi bộ hoặc đạp xe giảm từ ${pc(M.COND[0][0])} xuống ${pc(M.COND[2][0])}. Có một mối liên hệ giữa nơi học sinh sống và cách các em đến trường.</p>
      <p>Hãy so sánh <b>phần trăm</b>, không so sánh số đếm. ${C.n[1][2]} học sinh ngoại ô đi ô tô nhiều hơn ${C.n[2][2]} học sinh nông thôn, nhưng tỉ lệ học sinh ngoại ô đi ô tô lại nhỏ hơn.</p>
      <p>Mối liên hệ trong dữ liệu không phải là bằng chứng của quan hệ nhân quả. Sống ở nông thôn không nhất thiết tự nó gây ra việc đi ô tô: khoảng cách đến trường, một biến không có trong bảng, có thể giải thích phần lớn điều này. Chương 8 kiểm tra xem sự khác biệt như vậy có thể do ngẫu nhiên hay không (kiểm định χ²).</p>
    `,
    cam: { target: [ST.table - 3.1, 1.8, 0], az: -3, el: 6, dist: 34 }, lit: 'segmented', look: {}, scene: 'table',
    fig: "Các cột có được chia giống nhau không?",
  },
  {
    kicker: '2.4', title: "Biểu đồ phân tán", sub: "chiều, dạng, mức độ và các đặc điểm bất thường",
    body: `
      <p class="lede"><b>Biểu đồ phân tán</b> cho thấy hai biến định lượng được đo trên cùng các cá thể, mỗi cá thể một điểm.</p>
      <p>Biến <b>giải thích</b> được đặt trên trục <i>x</i>: biến có thể giải thích hoặc dự đoán. Biến <b>đáp ứng</b> được đặt trên trục <i>y</i>: kết quả. Ở đây chiều dài xương đùi giải thích chiều cao.</p>
      ${femurTable}
      <p>Hãy mô tả biểu đồ phân tán theo bốn đặc điểm, trong ngữ cảnh:</p>
      <ul>
        <li><b>Chiều</b>: dương (<i>x</i> lớn hơn đi với <i>y</i> lớn hơn), âm, hoặc không có.</li>
        <li><b>Dạng</b>: tuyến tính, cong, hoặc tạo thành cụm.</li>
        <li><b>Mức độ</b>: các điểm bám sát dạng đó đến đâu: mạnh, vừa hoặc yếu.</li>
        <li><b>Đặc điểm bất thường</b>: giá trị ngoại lai, khoảng trống, cụm.</li>
      </ul>
      <p>Ở đây: có một mối liên hệ tuyến tính dương, mạnh giữa chiều dài xương đùi và chiều cao của những người trưởng thành này, không có giá trị ngoại lai rõ ràng. Các biểu đồ nhỏ cho thấy những quy luật khác: một mối liên hệ âm yếu hơn, một đường cong mạnh, và không có liên hệ.</p>
    `,
    cam: { target: [ST.kinds - 3.5, 0.3, 0], az: -3, el: 3, dist: 62 }, lit: 'femur', look: {}, scene: 'kinds',
    fig: "Bốn đặc điểm cần mô tả",
  },
  {
    kicker: '2.5', title: "Hệ số tương quan", sub: "mức độ của một mối liên hệ tuyến tính, dưới dạng một con số",
    body: `
      <p class="lede"><b>Hệ số tương quan</b> <i>r</i> đo chiều và mức độ của mối liên hệ tuyến tính giữa hai biến định lượng.</p>
      <div class="eq">${tex(String.raw`r = \frac{1}{n-1}\sum \left(\frac{x_i-\bar x}{s_x}\right)\left(\frac{y_i-\bar y}{s_y}\right)`)}</div>
      <p>Hãy chuẩn hóa mỗi biến: <i>z<sub>x</sub></i> và <i>z<sub>y</sub></i> cho biết một giá trị cách trung bình bao nhiêu độ lệch chuẩn. Các đường tại các giá trị trung bình chia biểu đồ thành bốn góc phần tư. Một điểm ở phía trên bên phải (hoặc dưới bên trái) có tích <i>z<sub>x</sub>z<sub>y</sub></i> dương, là một hình chữ nhật đỏ; ở trên bên trái hoặc dưới bên phải thì tích âm, màu xanh.</p>
      <p>Cộng các diện tích có dấu rồi chia cho <i>n</i> − 1. Với các xương đùi, ${F.n} tích có tổng là ${M.PROD_SUM.toFixed(3)}, và ${M.PROD_SUM.toFixed(3)}/${F.n - 1} = ${R3}. Gần như toàn bộ diện tích màu đỏ: một mối liên hệ dương mạnh.</p>
      <p><i>r</i> nằm giữa −1 và 1. Dấu của nó là chiều; độ lớn của nó là mức độ: gần ±1 thì các điểm nằm sát một đường thẳng, gần 0 thì không có quy luật <i>tuyến tính</i>. Hãy diễn giải nó trong ngữ cảnh: <i>r</i> = ${R2} cho biết có một mối liên hệ tuyến tính dương, mạnh giữa chiều dài xương đùi và chiều cao.</p>
      <p>Trong bài thi, hãy tìm <i>r</i> bằng máy tính; hãy hiểu nó có ý nghĩa gì.</p>
    `,
    cam: { target: [ST.corr - 2.4, 0, 0], az: -3, el: 3, dist: 42 }, lit: 'products', look: {}, scene: 'corr',
    fig: "Cộng các tích lại",
  },
  {
    kicker: '2.5', title: "Điều r không cho biết", sub: "chỉ đo mối liên hệ tuyến tính, nhạy với giá trị ngoại lai, không chỉ ra quan hệ nhân quả",
    body: `
      <p class="lede"><i>r</i> là một thước đo tóm tắt quy luật đường thẳng. Luôn nhìn biểu đồ phân tán trước.</p>
      <ul>
        <li><b>Chỉ tuyến tính.</b> Biểu đồ màu đỏ có mối quan hệ cong mạnh, nhưng <i>r</i> = ${f(K.curved.r)}. <i>r</i> gần 0 nghĩa là không có liên hệ <i>tuyến tính</i>, không phải là không có liên hệ nào. <i>r</i> cao cũng không chứng minh rằng đường thẳng là dạng phù hợp.</li>
        <li><b>Không có đơn vị.</b> <i>r</i> không đổi nếu một trong hai biến đổi đơn vị: với xương đùi tính bằng inch, <i>r</i> vẫn là ${M.R_IN.toFixed(3)}. Hoán đổi <i>x</i> và <i>y</i> cũng không làm nó thay đổi.</li>
        <li><b>Không bền vững.</b> Giống như số trung bình, <i>r</i> có thể bị thay đổi nhiều bởi một điểm ngoại lai (2.9).</li>
        <li><b>Không phải quan hệ nhân quả.</b> Tương quan mạnh không có nghĩa là thay đổi <i>x</i> sẽ làm <i>y</i> thay đổi. Một <b>biến ẩn</b> có thể chi phối cả hai (doanh số kem và số vụ đuối nước đều tăng khi trời nóng mùa hè), hoặc mối liên hệ có thể theo chiều ngược lại. Chỉ một thí nghiệm được thiết kế tốt (Chương 3) mới chỉ ra quan hệ nhân quả.</li>
      </ul>
      <p>Bốn biểu đồ nhỏ: ${K.pos.name}, <i>r</i> = ${f(K.pos.r)}; ${K.neg.name}, <i>r</i> = ${f(K.neg.r)}; ${K.curved.name}, <i>r</i> = ${f(K.curved.r)}; ${K.none.name}, <i>r</i> = ${f(K.none.r)}.</p>
    `,
    cam: { target: [ST.kinds + 1.8, 0.1, 0], az: 0, el: 3, dist: 37 }, lit: 'curved', look: {}, scene: 'kinds',
    fig: "Mối liên hệ mạnh nhưng r gần 0",
  },
  {
    kicker: '2.6', title: "Mô hình hồi quy tuyến tính", sub: "một đường thẳng để dự đoán y từ x",
    body: `
      <p class="lede"><b>Đường hồi quy</b> mô hình hóa cách biến phản hồi <i>y</i> thay đổi theo biến giải thích <i>x</i>, và dự đoán <i>y</i> với một giá trị <i>x</i> cho trước.</p>
      <div class="eq">${tex(String.raw`\hat y = a + bx = ${A1} + ${B2}\,x`)}</div>
      <p><i>ŷ</i> (y mũ) là giá trị <b>dự đoán</b>, không phải giá trị quan sát: hãy viết dấu mũ. <i>b</i> là hệ số góc và <i>a</i> là tung độ gốc của <i>y</i>. Hãy viết mô hình theo ngữ cảnh: chiều cao dự đoán = ${A1} + ${B2} (chiều dài xương đùi).</p>
      <p><b>Dự đoán.</b> Với xương đùi dài ${M.PRED.x.toFixed(1)} cm, <i>ŷ</i> = ${A1} + ${B2}(${M.PRED.x.toFixed(1)}) = ${PRED.toFixed(1)} cm. Đó là chiều cao trung bình mà mô hình đưa ra cho những người lớn có chiều dài xương đùi đó; từng người có thể cao hơn hoặc thấp hơn.</p>
      <p><b>Ngoại suy</b> là dự đoán bên ngoài khoảng giá trị của <i>x</i> trong dữ liệu, ở đây là từ ${M.XR[0].toFixed(1)} đến ${M.XR[1].toFixed(1)} cm. Đường thẳng không có bằng chứng ở đó: dạng quan hệ có thể thay đổi. Xương đùi ${M.PRED.far.toFixed(0)} cm của một đứa trẻ cho <i>ŷ</i> = ${FAR.toFixed(1)} cm, từ một mô hình chỉ xây dựng trên người lớn. Trong hình, chấm chuyển sang màu xám mỗi khi nó ra khỏi khoảng giá trị của dữ liệu.</p>`,
    cam: { target: [ST.line, 0.1, 0], az: -3, el: 3, dist: 40 }, lit: 'predict', look: {}, scene: 'line',
    fig: "Lên đường thẳng, rồi sang ŷ",
  },
  {
    kicker: '2.7', title: "Phần dư", sub: "đường thẳng bỏ sót điều gì, và biểu đồ phần dư",
    body: `
      <p class="lede"><b>Phần dư</b> là giá trị quan sát trừ đi giá trị dự đoán: điểm nằm cao hơn hay thấp hơn đường thẳng bao nhiêu.</p>
      <div class="eq">${tex(String.raw`\text{residual} = y - \hat y`)}</div>
      <p>Người trưởng thành có xương đùi ${RX.toFixed(1)} cm cao ${RY.toFixed(1)} cm. Đường thẳng dự đoán ${RYH.toFixed(1)} cm, nên phần dư là ${RY.toFixed(1)} − ${RYH.toFixed(1)} = ${f(RY - RYH, 1)} cm: cao hơn dự đoán ${f(RY - RYH, 1)} cm. Phần dư âm nghĩa là đường thẳng đã dự đoán quá cao. Với đường bình phương tối thiểu, tổng các phần dư bằng 0.</p>
      <p><b>Biểu đồ phần dư</b> vẽ mỗi phần dư theo <i>x</i> (hoặc theo <i>ŷ</i>). Trong hình, mỗi phần dư rơi từ biểu đồ phân tán xuống biểu đồ bên dưới: đường thẳng được đặt phẳng tại 0.</p>
      <ul>
        <li><b>Không có quy luật</b>, phân tán đều quanh 0: mô hình tuyến tính là phù hợp. Dữ liệu xương đùi cho thấy điều này.</li>
        <li><b>Một đường cong</b> trong các phần dư: mối quan hệ không tuyến tính; một dạng khác sẽ khớp hơn (2.9).</li>
        <li><b>Hình quạt</b>, độ phân tán tăng theo <i>x</i>: dự đoán kém chính xác hơn khi <i>x</i> lớn.</li>
      </ul>
      <p>Biểu đồ phần dư cho thấy quy luật còn sót lại rõ hơn biểu đồ phân tán, vì xu hướng của đường thẳng đã được loại bỏ.</p>`,
    cam: { target: [ST.resid, 0.5, 0], az: -3, el: 3, dist: 44 }, lit: 'residplot', look: {}, scene: 'resid',
    fig: "Đường thẳng nằm ngang",
  },
  {
    kicker: '2.8', title: "Hồi quy bình phương nhỏ nhất", sub: "đường thẳng làm cho tổng bình phương các phần dư nhỏ nhất",
    body: `
      <p class="lede"><b>Đường hồi quy bình phương tối thiểu</b> là đường thẳng làm cho tổng bình phương các phần dư nhỏ nhất có thể.</p>
      <p>Bên phải là tổng bình phương các phần dư ứng với mỗi hệ số góc (mỗi đường đi qua điểm trung bình): một parabol, thấp nhất tại <i>b</i> = ${B2}. Mọi hệ số góc khác đều cho tổng lớn hơn.</p>
      <div class="eq">${tex(String.raw`b = r\,\frac{s_y}{s_x} = ${R3}\cdot\frac{${L.sy.toFixed(3)}}{${L.sx.toFixed(3)}} = ${L.b.toFixed(3)} \qquad a = \bar y - b\bar x = ${L.my.toFixed(2)} - ${L.b.toFixed(3)}(${L.mx.toFixed(2)}) = ${L.a.toFixed(1)}`)}</div>
      <p>Vì vậy đường thẳng luôn đi qua (<i>x̄</i>, <i>ȳ</i>) = (${L.mx.toFixed(2)}, ${L.my.toFixed(2)}), và hệ số góc của nó cùng dấu với <i>r</i>. Khi <i>x</i> tăng một độ lệch chuẩn thì <i>y</i> được dự đoán tăng <i>r</i> độ lệch chuẩn: nhỏ hơn một, gọi là “hồi quy về trung bình”.</p>
      <p><b>Diễn giải.</b> Hệ số góc: cứ mỗi 1 cm tăng thêm của chiều dài xương đùi, chiều cao dự đoán tăng khoảng ${B2} cm. Tung độ gốc: một người trưởng thành có xương đùi 0 cm sẽ có chiều cao dự đoán ${A1} cm; đó là ngoại suy và không có ý nghĩa ở đây, như thường gặp với tung độ gốc.</p>
      <p>Hồi quy <i>x</i> theo <i>y</i> cho một đường thẳng khác. Hãy dự đoán biến phụ thuộc từ biến giải thích, không làm ngược lại.</p>`,
    cam: { target: [ST.fit + 0.4, 0.2, 0], az: 4, el: 4, dist: 52 }, lit: 'sse', look: {}, scene: 'fit',
    fig: "Nhỏ nhất tại hệ số góc bình phương nhỏ nhất",
  },
  {
    kicker: '2.8', title: "r² và s", sub: "đường thẳng khớp tốt đến đâu, và thường lệch bao xa",
    body: `
      <p class="lede">Hai số cho biết dự đoán của đường thẳng tốt đến đâu: <b>hệ số xác định</b> <i>r</i><sup>2</sup> và <b>độ lệch chuẩn của các phần dư</b> <i>s</i>.</p>
      <p>Phần mềm in đường thẳng như sau:</p>
      <table class="data"><tr><th>Predictor</th><th>Coef</th><th>SE Coef</th></tr><tr><td>Constant</td><td>${L.a.toFixed(3)}</td><td>${M.SE_A.toFixed(3)}</td></tr><tr><td>Femur</td><td>${L.b.toFixed(4)}</td><td>${L.seB.toFixed(4)}</td></tr></table>
      <p class="data">S = ${L.s.toFixed(4)} &ensp; R-sq = ${pc(L.r2, 1)}</p>
      <p>Đọc <i>a</i> cạnh Constant và <i>b</i> cạnh biến giải thích: <i>ŷ</i> = ${A1} + ${B2}<i>x</i>. (SE Coef thuộc Chương 9.)</p>
      <p><b><i>r</i><sup>2</sup></b> = ${pc(L.r2, 1)}: nếu không có đường thẳng, tổng bình phương các độ lệch của chiều cao so với <i>ȳ</i> là ${M.SST.toFixed(0)} cm²; quanh đường thẳng, là ${M.SSE.toFixed(0)}. Đường thẳng loại bỏ 1 − ${M.SSE.toFixed(0)}/${M.SST.toFixed(0)} = ${pc(L.r2, 1)} của tổng đó. Theo ngữ cảnh: khoảng ${pc(L.r2, 1)} biến thiên của chiều cao được giải thích bởi mô hình tuyến tính với chiều dài xương đùi.</p>
      <p><b><i>s</i></b> = ${L.s.toFixed(2)} cm, tính từ các phần dư (chia cho <i>n</i> − 2):</p>
      <div class="eq">${tex(String.raw`s = \sqrt{\frac{\sum (y_i - \hat y_i)^2}{n-2}} = \sqrt{\frac{${M.SSE.toFixed(1)}}{${F.n - 2}}} = ${L.s.toFixed(2)}\ \text{cm}`)}</div>
      <p>Theo ngữ cảnh: chiều cao thực tế thường lệch so với chiều cao đường thẳng dự đoán khoảng ${L.s.toFixed(1)} cm. Dải màu xanh là <i>ŷ</i> ± <i>s</i>.</p>`,
    cam: { target: [ST.line, 0.1, 0], az: 3, el: 3, dist: 40 }, lit: 'band', look: {}, scene: 'line',
    fig: "Thường nằm trong khoảng s quanh đường thẳng",
  },
  {
    kicker: '2.9', title: "Giá trị ngoại lai, điểm đòn bẩy và điểm ảnh hưởng", sub: "một điểm có thể làm gì với đường thẳng",
    body: `
      <p class="lede">Một điểm bất thường có thể làm thay đổi hồi quy rất nhiều, hoặc hầu như không. Vị trí của nó quyết định điều đó.</p>
      <ul>
        <li><b>Điểm ngoại lai</b> trong hồi quy là điểm có phần dư lớn: nằm xa phía trên hoặc phía dưới đường thẳng.</li>
        <li>Điểm <b>có đòn bẩy cao</b> có giá trị <i>x</i> nằm xa <i>x̄</i>. Nó có khả năng làm nghiêng đường thẳng.</li>
        <li>Điểm <b>có ảnh hưởng</b> là điểm mà việc loại bỏ nó làm thay đổi rõ rệt hệ số góc, tung độ gốc hoặc hệ số tương quan. Các điểm có đòn bẩy cao thường như vậy.</li>
      </ul>
      <p>Điểm màu đỏ được thêm vào ${F.n} người trưởng thành và được di chuyển. Đường màu xám là khi không có nó:</p>
      <table class="data"><tr><th>điểm thứ 15</th><th><i>b</i></th><th><i>a</i></th><th><i>r</i></th></tr>
        <tr><td>không có</td><td>${L.b.toFixed(2)}</td><td>${L.a.toFixed(1)}</td><td>${R3}</td></tr>
        ${XK.map((k, i) => `<tr><td>(${k.x}, ${k.y.toFixed(1)})</td><td>${XF[i].b.toFixed(2)}</td><td>${XF[i].a.toFixed(1)}</td><td>${XF[i].r.toFixed(3)}</td></tr>`).join('')}</table>
      <p>Xa về bên phải và nằm trên đường thẳng: đòn bẩy cao nhưng không ảnh hưởng đến hệ số góc; nó thậm chí làm tăng <i>r</i>. Xa về bên phải và nằm dưới đường thẳng: nó kéo hệ số góc từ ${L.b.toFixed(2)} xuống ${XF[1].b.toFixed(2)}, có ảnh hưởng. Gần <i>x̄</i> và nằm cao hơn nhiều: một điểm ngoại lai làm <i>r</i> giảm xuống ${XF[2].r.toFixed(3)} nhưng hầu như không làm đổi hệ số góc.</p>
      <p>Đừng bao giờ chỉ xóa một điểm bất thường. Hãy kiểm tra xem có sai sót không; nếu điểm đó có thật, hãy báo cáo kết quả khớp khi có và khi không có nó.</p>`,
    cam: { target: [ST.infl - 0.5, 0.2, 0], az: -3, el: 3, dist: 40 }, lit: 'mover', look: {}, scene: 'infl',
    fig: "Một điểm được dời đi",
  },
  {
    kicker: '2.9', title: "Biến đổi về dạng đường thẳng", sub: "logarit làm thẳng hóa tăng trưởng mũ",
    body: `
      <p class="lede">Khi biểu đồ phân tán cong, biến đổi một biến có thể làm nó tuyến tính; khi đó đường bình phương tối thiểu có thể mô hình hóa nó.</p>
      <p>Một mẻ vi khuẩn được đếm mỗi giờ trong ${M.BACT.t.length - 1} giờ. Số lượng cong lên: mỗi giờ số lượng được nhân lên chứ không phải cộng thêm. Một đường thẳng khớp kém dù <i>r</i> = ${M.FIT_RAW.r.toFixed(3)}: biểu đồ phần dư của nó là một đường cong rõ rệt.</p>
      <p>Lấy logarit của số lượng. Tăng trưởng mũ trở thành tuyến tính: hình chuyển giữa hai dạng. Theo <i>t</i>, log<sub>10</sub>(số lượng) là đường thẳng, <i>r</i> = ${LG.r.toFixed(3)}, và các phần dư của nó không có quy luật.</p>
      <div class="eq">${tex(String.raw`\widehat{\log_{10}(\text{count})} = ${LA} + ${LB}\,t`)}</div>
      <p><b>Dự đoán</b> cần hoàn tác phép biến đổi. Tại <i>t</i> = ${M.LOGT.at} giờ: log<sub>10</sub>(số lượng) = ${LA} + ${LB}(${M.LOGT.at}) = ${(LG.a + LG.b * M.LOGT.at).toFixed(3)}, nên số lượng ≈ 10<sup>${(LG.a + LG.b * M.LOGT.at).toFixed(3)}</sup> = ${M.LOG_PRED.toFixed(0)}. Hệ số góc cho biết số lượng dự đoán được nhân với 10<sup>${LG.b.toFixed(4)}</sup> = ${M.GROWTH.toFixed(3)} mỗi giờ.</p>
      <p>Các đường cong khác cần các phép biến đổi khác: log <i>y</i> theo log <i>x</i> làm thẳng mô hình <b>lũy thừa</b>, <i>y</i> = <i>ax<sup>b</sup></i>; căn bậc hai hoặc nghịch đảo có thể làm thẳng các dạng khác. Hãy chọn phép biến đổi mà biểu đồ phần dư không có quy luật.</p>`,
    cam: { target: [ST.logt, 0.6, 0], az: -3, el: 3, dist: 44 }, lit: 'bactres', look: {}, scene: 'logt',
    fig: "Từ đường cong về đường thẳng",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const slope = s => M.fitSlope(M.clk(s, 'fit'));
const lineFacts = () => [['ŷ', `${A1} + ${B2}x`], ['r', R3], ['r²', L.r2.toFixed(3)], ['s', `${L.s.toFixed(2)} cm`]];
const at = s => M.xpAt(M.clk(s, 'infl'));
export const PLATES = {
  points: { text: `${F.n} người trưởng thành: chiều dài xương đùi trên trục x, biến giải thích; chiều cao trên trục y, biến phụ thuộc. Một mẫu hình mạnh, dương, tuyến tính.`, facts: () => [['n', `${F.n}`], ['x̄', `${L.mx.toFixed(2)} cm`], ['ȳ', `${L.my.toFixed(2)} cm`], ['r', R3]] },
  trial: { text: "Một đường thử đi qua điểm trung bình (x̄, ȳ), đang xoay. Mọi đường đi qua điểm đó đều cho các phần dư có tổng bằng 0; phương pháp bình phương tối thiểu chọn trong số đó theo tổng bình phương của chúng.", facts: s => [["hệ số góc hiện tại", f(slope(s), 3)], ["hệ số góc bình phương nhỏ nhất", L.b.toFixed(3)]] },
  squares: { text: "Mỗi hình vuông đỏ có cạnh bằng phần dư, nên diện tích của nó là bình phương phần dư. Phương pháp bình phương tối thiểu làm tổng diện tích nhỏ nhất. Bình phương đối xử như nhau với các điểm nằm trên và dưới đường thẳng, và phạt nặng nhất các sai lệch lớn.", facts: s => [["tổng diện tích hiện tại", `${M.sse(slope(s)).toFixed(1)} cm²`], ["nhỏ nhất có thể", `${M.SSE.toFixed(1)} cm²`]] },
  sse: { text: "Tổng bình phương các phần dư ứng với mỗi hệ số góc của một đường đi qua (x̄, ȳ). Đó là một parabol; điểm thấp nhất của nó là hệ số góc bình phương tối thiểu, b = r·s_y/s_x.", facts: s => [["hệ số góc hiện tại", f(slope(s), 3)], ["tổng hiện tại", `${M.sse(slope(s)).toFixed(1)} cm²`], ['minimum', `${M.SSE.toFixed(1)} cm² tại b = ${L.b.toFixed(3)}`]] },
  real: { text: "Các cặp số thật: xương đùi của mỗi người trưởng thành với chiều cao của chính người đó.", facts: () => [['r', R3]] },
  shuffled: { text: "Cùng các chiều cao đó, được gán cho các xương đùi theo thứ tự ngẫu nhiên. Mọi mối liên hệ thật bị phá vỡ, nên mẫu hình còn lại chỉ do ngẫu nhiên.", facts: s => { const a = M.shufAt(M.clk(s, 'shuffle')); return [['shuffle', `${a.k + 1} of ${M.SHUF.k}`], ["r của lần xáo trộn này", f(M.SHUF_R[a.k])]]; } },
  rdots: { text: "Hệ số tương quan của mỗi lần xáo trộn, mỗi chấm một lần. Chỉ do ngẫu nhiên thì các giá trị phân tán quanh 0; r thật, màu đỏ, nằm ngoài tất cả chúng.", facts: () => [['shuffles', `${M.SHUF.k}`], ["|r| lớn nhất do ngẫu nhiên", M.SHUF_MAX.toFixed(2)], ["r thật", R3]] },
  sideby: { text: "Số lượng ở mỗi nơi, mỗi cột một cách đi lại. Các cột của những nhóm khác nhau khó so sánh khi các nhóm có quy mô khác nhau.", facts: () => C.rows.map((r, i) => [r, C.n[i].join(' · ')]) },
  segmented: { text: "Mỗi nơi là 100%, chia thành tỉ lệ học sinh đi bộ hoặc đạp xe (xám), đi xe buýt (xanh) và đi ô tô (đỏ); cột cuối là tất cả học sinh. Các vạch chia ở độ cao khác nhau: có sự liên hệ.", facts: () => [...C.rows.map((r, i) => [`${r}, đi ô tô`, pc(M.COND[i][2])]), ["tất cả, đi bằng ô tô", pc(M.MARG[2])]] },
  mosaic: { text: "Mỗi cột rộng bằng tỉ lệ của nơi đó trong tất cả học sinh; mỗi khối cao bằng một tỉ lệ có điều kiện trong nơi đó. Vì vậy diện tích mỗi khối là một tỉ lệ đồng thời trong tất cả 300 học sinh.", facts: () => [["nông thôn (chiều rộng)", pc(M.ROWT[2] / M.TOT, 1)], ["đi bằng ô tô, trong nhóm nông thôn (chiều cao)", pc(M.COND[2][2], 1)], ["nông thôn và ô tô (diện tích)", pc(M.JOINT[2][2], 1)]] },
  femur: { text: "Chiều dài xương đùi (biến giải thích) theo chiều cao (biến phụ thuộc): một mối liên hệ mạnh, dương, tuyến tính và không có điểm ngoại lai rõ rệt.", facts: () => [['n', `${F.n}`], ['r', R3]] },
  kpos: { text: "Mạnh, dương và tuyến tính: các điểm nằm gần một đường thẳng đi lên.", facts: () => [['r', f(K.pos.r, 3)]] },
  kneg: { text: "Vừa, âm và tuyến tính: các điểm đi xuống từ trái sang phải, với nhiều phân tán.", facts: () => [['r', f(K.neg.r, 3)]] },
  curved: { text: "Một mối quan hệ cong mạnh với r gần 0. r chỉ đo mối liên hệ tuyến tính: hãy luôn nhìn biểu đồ.", facts: () => [['r', f(K.curved.r, 3)]] },
  knone: { text: "Không có mối liên hệ: biết x không cho biết gì về y.", facts: () => [['r', f(K.none.r, 3)]] },
  zpoints: { text: "Mỗi người trưởng thành theo điểm z: (x − x̄)/s_x theo chiều ngang, (y − ȳ)/s_y theo chiều dọc. Giờ đây các trục là các giá trị trung bình.", facts: () => [['x̄', `${L.mx.toFixed(2)} cm`], ['s_x', `${L.sx.toFixed(3)} cm`], ['ȳ', `${L.my.toFixed(2)} cm`], ['s_y', `${L.sy.toFixed(3)} cm`]] },
  products: { text: "Với mỗi điểm, hình chữ nhật từ (0, 0) đến (z_x, z_y): diện tích của nó là tích z_x·z_y, màu đỏ khi dương (phía trên bên phải, phía dưới bên trái), màu xanh khi âm.", facts: s => { const n = Math.floor(M.corrN(M.clk(s, 'corr'))); return [["các tích đã cộng", `${n}`], ["tổng của chúng", f(M.partSum(n), 3)], ["cả 14", M.PROD_SUM.toFixed(3)]]; } },
  rbar: { text: "Tổng các tích đã cộng đến lúc này, chia cho n − 1. Khi cộng hết, cột đạt giá trị r.", facts: s => { const n = Math.floor(M.corrN(M.clk(s, 'corr'))); return [["cho đến lúc này", f(M.partSum(n) / (F.n - 1), 3)], ['r', R3]]; } },
  lpoints: { text: "14 người trưởng thành, trên một bảng rộng hơn: có chỗ để thấy dữ liệu dừng ở đâu.", facts: () => [["khoảng giá trị xương đùi", `${M.XR[0].toFixed(1)} đến ${M.XR[1].toFixed(1)} cm`]] },
  lsrl: { text: "Đường bình phương tối thiểu. Nét liền trên khoảng giá trị x của dữ liệu; nét đứt ngoài khoảng đó, nơi các dự đoán là ngoại suy.", facts: lineFacts },
  band: { text: "Đường thẳng cộng và trừ s, độ lệch chuẩn của các phần dư: một dự đoán thông thường sai lệch khoảng s.", facts: () => [['s', `${L.s.toFixed(2)} cm`], ['r²', pc(L.r2, 1)]] },
  predict: { text: "Từ x đi lên đến đường thẳng rồi sang ngang: chiều cao dự đoán ŷ. Màu xám khi x nằm ngoài dữ liệu, nơi dự đoán là ngoại suy.", facts: s => { const x = M.predX(M.clk(s, 'line')); return [['x', `${x.toFixed(1)} cm`], ['ŷ', `${M.yhat(x).toFixed(1)} cm`], ['', M.inRange(x) ? "trong phạm vi dữ liệu" : 'extrapolation']]; } },
  rpoints: { text: "Dữ liệu và đường bình phương tối thiểu. Phần dư của mỗi điểm là khoảng cách theo phương thẳng đứng từ điểm đến đường thẳng, y − ŷ.", facts: lineFacts },
  rods: { text: "Mỗi phần dư là một thanh đỏ từ ŷ lên hoặc xuống đến y. Các thanh phía trên và phía dưới đường thẳng cân bằng nhau: tổng các phần dư bằng 0.", facts: s => { const k = M.resAt(M.clk(s, 'resid')).k; return k < F.n ? [['x', `${F.x[k].toFixed(1)} cm`], ['y', `${F.y[k].toFixed(1)} cm`], ['ŷ', `${M.yhat(F.x[k]).toFixed(1)} cm`], ['residual', `${f(L.res[k], 1)} cm`]] : [["tổng các phần dư", f(Math.abs(L.res.reduce((a, b) => a + b, 0)) < 1e-9 ? 0 : L.res.reduce((a, b) => a + b, 0), 1)]]; } },
  residplot: { text: "Mỗi phần dư theo x. Các điểm phân tán đều, không theo quy luật quanh 0: mô hình tuyến tính phù hợp với dữ liệu này.", facts: () => [['largest', `${f(Math.max(...L.res), 1)} cm`], ['smallest', `${f(Math.min(...L.res), 1)} cm`], ['s', `${L.s.toFixed(2)} cm`]] },
  base: { text: "14 người trưởng thành, không thay đổi.", facts: () => [['b', L.b.toFixed(3)], ['r', R3]] },
  oldline: { text: "Đường bình phương tối thiểu chỉ của 14 người trưởng thành, để so sánh.", facts: () => [['ŷ', `${A1} + ${B2}x`], ['r', R3]] },
  newline: { text: "Đường bình phương tối thiểu của cả 15 điểm, được khớp lại khi điểm mới di chuyển. Mức độ nó lệch khỏi đường màu xám đo ảnh hưởng của điểm đó.", facts: s => { const p = at(s), w = M.withPoint(p.x, p.y); return [['b', w.b.toFixed(3)], ['a', w.a.toFixed(1)], ['r', w.r.toFixed(3)]]; } },
  mover: { text: "Thêm một điểm. Ở xa về bên phải, nó có đòn bẩy lớn; nằm dưới đường thẳng ở đó, nó có ảnh hưởng; gần x̄ và ở cao, nó là điểm ngoại lai ít tác động đến hệ số góc.", facts: s => { const p = at(s), w = M.withPoint(p.x, p.y); return [['point', `(${p.x.toFixed(1)}, ${p.y.toFixed(1)})`], ['now', XK[p.key].kind], ["b khi có điểm đó", w.b.toFixed(3)], ["b khi không có điểm đó", L.b.toFixed(3)]]; } },
  bact: { text: "Số lượng mỗi giờ: tăng theo một hệ số mỗi giờ, nên đường cong uốn lên trên. Các logarit của chúng nằm trên một đường thẳng.", facts: () => [['hours', `0 đến ${M.BACT.t.length - 1}`], ["số đếm đầu tiên", `${M.BACT.y[0]}`], ["số đếm cuối cùng", `${M.BACT.y.at(-1)}`]] },
  bactline: { text: "Đường bình phương tối thiểu khớp với những gì đang được vẽ: số lượng, logarit của chúng, hoặc một dạng pha trộn khi hình chuyển giữa hai dạng.", facts: s => { const w = M.bFit(M.logU(M.clk(s, 'logt'))); return [["r hiện tại", w.r.toFixed(3)], ["r, số đếm", M.FIT_RAW.r.toFixed(3)], ["r, logarit của số đếm", LG.r.toFixed(3)]]; } },
  bactres: { text: "Các phần dư của đường thẳng đó. Với số lượng, ta có đường cong hình chữ U: đường thẳng là dạng không phù hợp. Với logarit, không có quy luật.", facts: s => [['showing', M.logU(M.clk(s, 'logt')) < 0.5 ? 'count' : 'log₁₀(count)']] },
};
