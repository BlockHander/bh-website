// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, GB } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const HT = seq => seq.map(v => v ? 'H' : 'T').join('');
const G = M.GAL, D = M.CARS, W = M.WHEEL, T = M.TXT, TS = M.TEST, P = M.PRIZE, FT = M.FT;
const MID = [4, 5, 6], P_MID = MID.reduce((s, k) => s + M.PMF[k], 0), N_MID = MID.reduce((s, k) => s + M.COUNTS[k], 0);
const L10 = M.LLN_AT;
const S4 = M.SIM4_TRIALS.slice(0, M.SIM4.show);

export const PAGES = [
  {
    kicker: "Chương 4", title: "Xác suất và biến ngẫu nhiên", sub: "đếm các lần ngẫu nhiên",
    body: `
      <p class="lede">Không thể dự đoán kết quả của từng trường hợp ngẫu nhiên, nhưng có thể dự đoán về lâu dài. Xác suất là toán học của cái "lâu dài" đó.</p>
      <p>Trong hình, mỗi quả bóng rơi qua ${G.n} hàng chốt. Ở mỗi chốt, bóng đi sang trái hoặc phải với khả năng như nhau, nên không ai nói được quả tiếp theo sẽ rơi vào đâu.</p>
      <p>Thế mà ${G.balls} quả bóng lại chất thành một hình dạng có thể dự đoán được. Các dấu đỏ là chiều cao kì vọng ở mỗi ô, được tính trước khi có quả bóng nào rơi. Ba ô ở giữa sẽ chứa ${f(100 * P_MID, 1)}% số bóng; thực tế chúng chứa ${N_MID} trên ${G.balls}, tức ${f(100 * N_MID / G.balls, 1)}%.</p>
      <p>Chương này đặt câu hỏi khi nào một quy luật chỉ là do ngẫu nhiên, ước lượng xác suất bằng mô phỏng, và xây dựng các quy tắc kết hợp xác suất: biến cố bù, "hoặc", "và", xác suất có điều kiện và tính độc lập. Sau đó, chương biến các kết quả thành số. Một <b>biến ngẫu nhiên</b> có phân phối với giá trị trung bình và độ lệch chuẩn, và chúng kết hợp với nhau theo những cách cố định. Hai phân phối xuất hiện lặp đi lặp lại: phân phối <b>nhị thức</b> (chính là bảng trong hình) và phân phối <b>hình học</b>.</p>`,
    cam: { target: [GB.cx, 3.0, 0], az: -7, el: 6, dist: 37 }, lit: 'balls', look: {}, scene: 'galton',
    fig: "Bảng Galton",
  },
  {
    kicker: '4.1', title: "Các mẫu hình ngẫu nhiên và không ngẫu nhiên", sub: "chỉ là ngẫu nhiên thôi sao?",
    body: `
      <p class="lede">Một <b>quá trình ngẫu nhiên</b> tạo ra các kết quả một cách ngẫu nhiên. Các chuỗi liên tiếp và các cụm là một phần của những gì nó tạo ra, nên một quy luật trong dữ liệu ngẫu nhiên không nhất thiết có ý nghĩa gì.</p>
      <p>Một lưới trong hình là ${M.RUNS.n} lần tung một đồng xu cân đối. Lưới còn lại do một người viết ra, cố làm cho trông ngẫu nhiên. Người ta tránh các chuỗi liên tiếp, và điều đó làm lộ ra:</p>
      ${tbl(['', "các lần tung thật", "bịa ra"], [['heads', M.HEADS_REAL, M.HEADS_INV], ["số lần đổi H ↔ T", M.REAL_SW, M.INV_SW], ["chuỗi dài nhất", M.REAL_RUN.len, M.INV_RUN.len]])}
      <p>Sau mỗi lần tung đồng xu cân đối, lần tiếp theo đổi mặt với xác suất 1/2, nên khoảng ${(M.RUNS.n - 1) / 2} lần đổi mặt là điển hình. Dãy bịa ra đổi mặt ${M.INV_SW} lần; dãy thật ${M.REAL_SW} lần.</p>
      <p><b>Chỉ do ngẫu nhiên thì điều này xảy ra thường xuyên đến mức nào?</b> Trong ${M.RUNS.sims.toLocaleString('en-US')} bộ mô phỏng, mỗi bộ ${M.RUNS.n} lần tung đồng xu cân đối (các cột), ${f(100 * M.P_GE5, 0)}% có chuỗi dài từ 5 lần trở lên. Chỉ có ${f(100 * M.P_LE_INV, 1)}% có chuỗi dài nhất từ ${M.INV_RUN.len} lần trở xuống. Chuỗi ${M.REAL_RUN.len} lần sấp là bình thường. Dãy bịa ra mới là dãy bất thường.</p>
      <p>Vì vậy, chuỗi ghi điểm của một cầu thủ bóng rổ, hay một cụm ca bệnh trong một thị trấn, tự nó không là bằng chứng của điều gì. Trước hết hãy hỏi: ngẫu nhiên thuần túy tạo ra một quy luật như vậy thường xuyên đến mức nào? Câu hỏi đó xuyên suốt phần còn lại của khóa học.</p>`,
    cam: { target: [ST.runs - 0.3, 3.6, 0], az: 0, el: 3, dist: 44 }, lit: 'longest', look: {}, scene: 'runs',
    fig: "Dãy nào là ngẫu nhiên?",
  },
  {
    kicker: '4.2', title: "Ước lượng xác suất bằng mô phỏng", sub: "tần suất tương đối dài hạn",
    body: `
      <p class="lede"><b>Xác suất</b> của một kết quả là tỉ lệ số lần nó xảy ra trong một chuỗi lặp lại rất dài.</p>
      <p><b>Luật số lớn.</b> Khi một quá trình ngẫu nhiên được lặp lại ngày càng nhiều lần, tần suất tương đối của một kết quả tiến gần hơn đến xác suất của nó. Trong hình, lượt chạy 1 có ${L10[0].sixes} mặt sáu trong ${L10[0].n} lần tung đầu tiên (${f(L10[0].prop, 3)}), ${L10[1].sixes} trong ${L10[1].n} (${f(L10[1].prop, 3)}) và ${L10[2].sixes} trong ${L10[2].n} (${f(L10[2].prop, 3)}). Mọi lượt chạy đều dao động ở đoạn đầu rồi ổn định quanh 1/6 ≈ ${f(1 / 6, 3)}.</p>
      <p>Đây chỉ là phát biểu về lâu dài. Xúc xắc không có trí nhớ: sau một chuỗi không ra mặt sáu, mặt sáu cũng không dễ xuất hiện hơn. Các độ lệch ban đầu không được bù lại; chúng bị át đi bởi rất nhiều lần tung sau đó.</p>
      <p><b>Mô phỏng</b> bắt chước một quá trình ngẫu nhiên để ước lượng xác suất:</p>
      <p>1. Mô tả cách bắt chước một lượt bằng số ngẫu nhiên. 2. Nêu rõ cần ghi lại điều gì. 3. Chạy nhiều lượt. 4. Lấy tần suất tương đối làm giá trị ước lượng.</p>
      <p><b>Ví dụ.</b> Xác suất để có ít nhất một mặt sáu trong bốn lần tung xúc xắc là bao nhiêu? Một lượt: bốn số nguyên ngẫu nhiên từ 1 đến 6, mỗi số là một lần tung. Ghi lại xem có số nào bằng 6 hay không. ${M.SIM4.show} lượt đầu tiên:</p>
      ${tbl(['trial', ...S4.map((_, i) => i + 1)], [['rolls', ...S4.map(t => t.join(' '))], ["mặt sáu chấm?", ...S4.map(t => t.includes(6) ? 'yes' : 'no')]])}
      <p>Trong ${M.SIM4.trials} lượt, có ${M.SIM4_HITS} lượt có mặt sáu: giá trị ước lượng là ${f(M.SIM4_HITS / M.SIM4.trials, 3)}. Giá trị chính xác (4.3) là 1 − (5/6)<sup>4</sup> = ${f(M.SIM4_EXACT, 3)}. Trung bình, càng nhiều lượt thì giá trị ước lượng càng gần giá trị này. Với bảng chữ số ngẫu nhiên, dùng 1–6 cho các mặt và bỏ qua 0, 7, 8 và 9.</p>`,
    cam: { target: [ST.lln - 0.2, 2.8, 0], az: 0, el: 3, dist: 44 }, lit: 'path', look: {}, scene: 'lln',
    fig: "Tỉ lệ dần ổn định",
  },
  {
    kicker: '4.3', title: "Nhập môn xác suất", sub: "không gian mẫu, biến cố và biến cố bù",
    body: `
      <p class="lede"><b>Không gian mẫu</b> S của một quá trình ngẫu nhiên là tập hợp mọi kết quả có thể có của nó. Một <b>biến cố</b> là một tập các kết quả, và xác suất của nó là một số từ 0 đến 1.</p>
      <p>Tung hai xúc xắc. Không gian mẫu có 6 × 6 = 36 kết quả, mỗi kết quả là một ô trong hình, tất cả đều <b>đồng khả năng</b>. Khi các kết quả đồng khả năng,</p>
      <div class="eq">${tex(String.raw`P(A) = \frac{\text{number of outcomes in } A}{\text{number of outcomes in } S}`)}</div>
      <p>Biến cố A, "tổng bằng 7", có ${M.SEVENS.length} kết quả (màu đỏ): (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1). Vậy P(A) = ${M.SEVENS.length}/36 = ${f(M.P7, 3)}. Thứ tự quan trọng: (1, 6) và (6, 1) là các kết quả khác nhau.</p>
      <p>Mọi biến cố đều có 0 ≤ P(A) ≤ 1, và P(S) = 1: luôn có một kết quả nào đó trong S xảy ra. Biến cố có xác suất 0 không bao giờ xảy ra; biến cố có xác suất 1 luôn xảy ra.</p>
      <p><b>Biến cố bù</b> A<sup>C</sup> là biến cố A không xảy ra. A và A<sup>C</sup> không có kết quả chung và hợp lại lấp đầy S, nên</p>
      <div class="eq">${tex(String.raw`P(A^C) = 1 - P(A) = 1 - \tfrac{${M.SEVENS.length}}{36} = \tfrac{${36 - M.SEVENS.length}}{36}`)}</div>
      <p>Biến cố bù là cách nhanh để tính "ít nhất một". P(ít nhất một mặt sáu) = 1 − P(không có mặt sáu) = 1 − ${36 - M.AT_LEAST_ONE6}/36 = ${M.AT_LEAST_ONE6}/36: đếm các ô ở hàng trên cùng và cột bên phải, có ${M.AT_LEAST_ONE6} ô.</p>`,
    cam: { target: [ST.dice + 1.0, 3.0, 0], az: 0, el: 4, dist: 34 }, lit: 'sevens', look: {}, scene: 'dice',
    fig: "Ba mươi sáu kết quả",
  },
  {
    kicker: '4.4', title: "Các biến cố xung khắc", sub: "các biến cố không thể xảy ra cùng nhau",
    body: `
      <p class="lede">Hai biến cố là <b>xung khắc</b> (rời nhau) khi chúng không thể cùng xảy ra: P(A ∩ B) = 0.</p>
      <p>Kí hiệu: A ∩ B (“A và B”) là biến cố cả hai cùng xảy ra; A ∪ B (“A hoặc B”) là biến cố có ít nhất một trong hai xảy ra. Trong <b>biểu đồ Venn</b>, hình chữ nhật là không gian mẫu, và ở đây diện tích được vẽ đúng tỉ lệ: diện tích mỗi miền chính là xác suất của nó.</p>
      <p>Nhóm máu ABO của một người hiến máu là một trong bốn loại:</p>
      ${tbl(['type', 'O', 'A', 'B', 'AB'], [['probability', ...['O', 'A', 'B', 'AB'].map(k => f(M.BLOOD[k], 2))]])}
      <p>Các biến cố “nhóm A” và “nhóm B” xung khắc: không ai có cả hai (nhóm AB là một nhóm riêng). Các hình tròn của chúng không chồng lên nhau, nên diện tích chỉ cần cộng lại:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(A \cup B) &= P(A) + P(B) \\ &= ${f(M.BLOOD.A)} + ${f(M.BLOOD.B)} = ${f(M.P_A_OR_B)}\end{aligned}`)}</div>
      <p>Các mũi tên phi trong hình rơi ngẫu nhiên, nên tỉ lệ rơi vào một miền tiến gần đến diện tích của miền đó: tỉ lệ rơi vào A hoặc B tiến gần đến ${f(M.P_A_OR_B)}. Phần còn lại, O hoặc AB, có xác suất ${f(M.BLOOD.O + M.BLOOD.AB)} = 1 − ${f(M.P_A_OR_B)}.</p>
      <p>Chỉ cộng xác suất theo cách này khi các biến cố xung khắc. Nếu chúng có thể chồng lên nhau, phần chung sẽ bị đếm hai lần (4.6).</p>`,
    cam: { target: [ST.venn - 5.6, 2.9, 0], az: 0, el: 3, dist: 33 }, lit: 'disjoint', look: {}, scene: 'venn',
    fig: "Không giao nhau",
  },
  {
    kicker: '4.5', title: "Xác suất có điều kiện", sub: "xác suất của A, biết B",
    body: `
      <p class="lede"><b>Xác suất có điều kiện</b> P(A | B) là xác suất A xảy ra, biết rằng B đã xảy ra. Biết B làm không gian mẫu thu hẹp lại thành B.</p>
      <p>Một cuộc khảo sát hỏi ${M.TOT} người lái xe xem họ có nhắn tin khi đang lái xe trong tháng vừa qua hay không:</p>
      ${tbl(['', T.cols[0], T.cols[1], 'total'], [...T.rows.map((r, i) => [r, ...T.n[i], M.ROWT[i]]), ['total', ...M.COLT, M.TOT]])}
      <p>Chọn ngẫu nhiên một người lái xe. Gọi T là “đã nhắn tin” và Y là “tuổi 16–24”. P(T) = ${M.COLT[0]}/${M.TOT} = ${f(M.P_T, 3)}. Nhưng biết người lái xe thuộc độ tuổi 16–24, ta chỉ xét hàng đó:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(T \mid Y) &= \frac{P(T \cap Y)}{P(Y)} = \frac{${T.n[0][0]}/${M.TOT}}{${M.ROWT[0]}/${M.TOT}} \\ &= \frac{${T.n[0][0]}}{${M.ROWT[0]}} = ${f(M.P_T_GIVEN_Y, 3)}\end{aligned}`)}</div>
      <p>Hình bên phải cho thấy riêng từng hàng: ${f(M.P_T_GIVEN_Y)} số người lái xe trẻ đã nhắn tin, so với ${f(M.P_T_GIVEN_O)} ở nhóm lớn tuổi hơn.</p>
      <p><b>Thứ tự rất quan trọng.</b> P(Y | T) = ${T.n[0][0]}/${M.COLT[0]} = ${f(M.P_Y_GIVEN_T, 3)}: trong số những người lái xe đã nhắn tin, ${f(100 * M.P_Y_GIVEN_T, 1)}% là người trẻ. Tử số vẫn như cũ; mẫu số là phần đã cho biết.</p>
      <p>Viết lại định nghĩa, ta có <b>quy tắc nhân</b>, P(A ∩ B) = P(B) · P(A | B): P(T ∩ Y) = ${f(M.P_Y, 2)} × ${f(M.P_T_GIVEN_Y, 2)} = ${f(M.P_TY, 3)} = ${T.n[0][0]}/${M.TOT}.</p>`,
    cam: { target: [ST.table + 0.1, 2.7, 0], az: 0, el: 3, dist: 46 }, lit: 'given', look: {}, scene: 'table',
    fig: "Biết hàng",
  },
  {
    kicker: '4.5', title: "Sơ đồ cây", sub: "nhân dọc theo các nhánh, cộng giữa các nhánh",
    body: `
      <p class="lede">Khi một quá trình ngẫu nhiên diễn ra theo nhiều giai đoạn, <b>sơ đồ cây</b> thể hiện các kết quả của từng giai đoạn thành các nhánh. Xác suất của một đường đi là tích các xác suất dọc theo đường đó.</p>
      <p>${f(100 * TS.prev, 0)}% dân số mắc một bệnh. Một xét nghiệm sàng lọc cho kết quả dương tính ở ${f(100 * TS.sens, 0)}% số người mắc bệnh, và ở ${f(100 * TS.fpr, 0)}% số người không mắc bệnh. Các nhánh của giai đoạn thứ hai là xác suất có điều kiện: ${TS.sens} là P(+ | bệnh).</p>
      ${tbl(['path', 'probability', "trên 1000 người"], [["có bệnh, +", `${TS.prev} × ${TS.sens} = ${f(M.LEAVES[0][2], 3)}`, M.NAT[0]], ["có bệnh, −", `${TS.prev} × ${f(1 - TS.sens)} = ${f(M.LEAVES[1][2], 3)}`, M.NAT[1]], ["không bệnh, +", `${f(1 - TS.prev)} × ${TS.fpr} = ${f(M.LEAVES[2][2], 3)}`, M.NAT[2]], ["không bệnh, −", `${f(1 - TS.prev)} × ${f(1 - TS.fpr)} = ${f(M.LEAVES[3][2], 3)}`, M.NAT[3]]])}
      <p>Có hai đường đi dẫn đến xét nghiệm dương tính. Chúng xung khắc, nên xác suất của chúng được cộng lại: P(+) = ${f(M.LEAVES[0][2], 3)} + ${f(M.LEAVES[2][2], 3)} = ${f(M.P_POS, 3)}.</p>
      <p>Một người có kết quả dương tính. Xác suất người đó mắc bệnh (C) là bao nhiêu?</p>
      <div class="eq">${tex(String.raw`P(C \mid +) = \frac{P(C \cap +)}{P(+)} = \frac{${f(M.LEAVES[0][2], 3)}}{${f(M.P_POS, 3)}} = ${f(M.P_D_POS, 3)}`)}</div>
      <p>Chỉ khoảng ${f(100 * M.P_D_POS, 0)}%. Trong 1000 người có ${M.NAT[0]} ca dương tính thật và ${M.NAT[2]} ca dương tính giả: bệnh hiếm, nên vài sai sót trong số đông người khỏe mạnh nhiều hơn số ca bệnh. Hình cho ${M.TREE.tokens} người đi xuống sơ đồ cây một cách ngẫu nhiên; hãy quan sát các lá màu đỏ và xanh.</p>`,
    cam: { target: [ST.tree - 0.2, 3.0, 0], az: 0, el: 3, dist: 42 }, lit: 'positive', look: {}, scene: 'tree',
    fig: "Một xét nghiệm sàng lọc",
  },
  {
    kicker: '4.6', title: "Các biến cố độc lập và hợp của các biến cố", sub: "quy tắc cộng, và khi nào biết một biến cố không cho biết gì về biến cố kia",
    body: `
      <p class="lede">Hai biến cố A và B là <b>độc lập</b> nếu biết một biến cố đã xảy ra không làm thay đổi xác suất của biến cố kia: P(A | B) = P(A).</p>
      <p>Ở một trường, ${f(100 * M.COURSE.S, 0)}% học sinh học AP Statistics (S), ${f(100 * M.COURSE.B, 0)}% học AP Biology (B) và ${f(100 * M.COURSE.SB, 0)}% học cả hai. Các hình tròn chồng lên nhau.</p>
      <p><b>Quy tắc cộng.</b> Cộng P(S) và P(B) thì phần chung (màu đỏ) bị đếm hai lần, nên phải trừ đi một lần:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(S \cup B) &= P(S) + P(B) \\ &\quad - P(S \cap B) \\ &= ${f(M.COURSE.S)} + ${f(M.COURSE.B)} - ${f(M.COURSE.SB)} \\ &= ${f(M.P_UNION)}\end{aligned}`)}</div>
      <p>Vậy ${f(M.P_NEITHER)} học sinh không học môn nào. Với các biến cố xung khắc, P(A ∩ B) = 0, và quy tắc trở thành quy tắc ở 4.4.</p>
      <p><b>Kiểm tra tính độc lập.</b> P(S | B) = ${f(M.COURSE.SB)}/${f(M.COURSE.B)} = ${f(M.P_S_GIVEN_B)}, nhưng P(S) = ${f(M.COURSE.S)}. Biết một học sinh học Sinh học làm tăng khả năng em đó học Thống kê, nên S và B không độc lập. Cách kiểm tra khác: nếu độc lập thì P(S ∩ B) phải bằng P(S) · P(B) = ${f(M.P_S_TIMES_B, 4)}, chứ không phải ${f(M.COURSE.SB)}.</p>
      <p>Chỉ với các biến cố độc lập, quy tắc nhân mới trở thành P(A ∩ B) = P(A) · P(B). Hai con xúc xắc riêng biệt là độc lập: P(cả hai đều ra sáu) = 1/6 × 1/6 = 1/36.</p>
      <p>Đừng nhầm lẫn hai khái niệm này. Các biến cố xung khắc (có xác suất dương) không bao giờ độc lập: nếu một biến cố xảy ra, xác suất của biến cố kia giảm xuống 0. Ở 4.5, P(đã nhắn tin | 16–24) = ${f(M.P_T_GIVEN_Y, 3)} ≠ P(đã nhắn tin) = ${f(M.P_T, 3)}, nên việc nhắn tin và nhóm tuổi không độc lập.</p>`,
    cam: { target: [ST.venn + 5.6, 2.9, 0], az: 0, el: 3, dist: 33 }, lit: 'inter', look: {}, scene: 'venn',
    fig: "Bị đếm hai lần",
  },
  {
    kicker: '4.7', title: "Biến ngẫu nhiên và phân phối xác suất", sub: "kết quả dưới dạng số",
    body: `
      <p class="lede"><b>Biến ngẫu nhiên</b> nhận các giá trị số phụ thuộc vào kết quả của một quá trình ngẫu nhiên. <b>Phân phối xác suất</b> của nó cho biết các giá trị có thể có và xác suất của chúng.</p>
      <p>Gọi X là số xe ô tô mà một hộ gia đình được chọn ngẫu nhiên trong một thị trấn sở hữu. X là <b>rời rạc</b>: nó nhận một danh sách các giá trị riêng biệt.</p>
      ${tbl(["<i>x</i>", ...D.x], [['P(X = <i>x</i>)', ...D.p.map(p => f(p))], ['P(X ≤ <i>x</i>)', ...M.CUM.map(p => f(p))]])}
      <p>Một phân phối hợp lệ có mọi xác suất nằm giữa 0 và 1, và tổng của chúng bằng 1. Trong hình, các cột là P(X = <i>x</i>). Các bậc màu đen là xác suất <b>tích lũy</b> P(X ≤ <i>x</i>), tức là các cột cộng dồn từ bên trái.</p>
      <p>Hãy đọc kĩ cách diễn đạt:</p>
      <p>P(X ≥ 2), “ít nhất hai”: ${D.p.slice(2).map(p => f(p)).join(' + ')} = ${f(M.P_GE2)}, hoặc 1 − P(X ≤ 1) = 1 − ${f(M.CUM[1])}.<br>P(X > 2), “nhiều hơn hai”: ${f(1 - M.CUM[2])}, không tính giá trị 2.<br>P(1 ≤ X ≤ 3) = P(X ≤ 3) − P(X ≤ 0) = ${f(M.CUM[3])} − ${f(M.CUM[0])} = ${f(M.P_1TO3)}.</p>
      <p>Các chấm đỏ là các hộ gia đình được chọn ngẫu nhiên: tỉ lệ của mỗi giá trị tính đến lúc này. Khi số lần chọn tăng lên, chúng ổn định dần về các cột. Đây lại là luật số lớn: phân phối xác suất là quy luật lâu dài của các giá trị.</p>`,
    cam: { target: [ST.rv + 0.2, 2.4, 0], az: 0, el: 3, dist: 36 }, lit: 'bars', look: {}, scene: 'rv',
    fig: "X, số xe ô tô mỗi hộ gia đình",
  },
  {
    kicker: '4.8', title: "Trung bình và độ lệch chuẩn của biến ngẫu nhiên", sub: "điểm cân bằng, và khoảng cách điển hình tính từ điểm đó",
    body: `
      <p class="lede"><b>Trung bình</b> (kì vọng) μ<sub>X</sub> của một biến ngẫu nhiên là giá trị trung bình lâu dài của nó. <b>Độ lệch chuẩn</b> σ<sub>X</sub> là khoảng cách điển hình của các giá trị so với trung bình đó.</p>
      <p>Mỗi giá trị được nhân với xác suất của nó:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_X &= \sum x_i P(x_i) \\ &= ${D.x.slice(0, 3).map((x, i) => `${x}(${f(D.p[i])})`).join(' + ')} \\ &\quad + ${D.x.slice(3).map((x, i) => `${x}(${f(D.p[i + 3])})`).join(' + ')} = ${f(M.MU_X)} \\ \sigma_X &= \sqrt{\textstyle\sum (x_i - \mu_X)^2 P(x_i)} \\ &= \sqrt{${f(M.SD_X ** 2, 4)}} = ${f(M.SD_X, 3)}\end{aligned}`)}</div>
      <p>Trung bình là <b>điểm cân bằng</b> của biểu đồ tần suất (cái nêm màu đỏ). Nó không nhất thiết là giá trị mà X có thể nhận: không hộ nào sở hữu ${f(M.MU_X)} xe.</p>
      <p><b>Trong ngữ cảnh.</b> “Nếu chọn ngẫu nhiên nhiều hộ gia đình, số xe trung bình mỗi hộ sẽ khoảng ${f(M.MU_X)}.” “Số xe của một hộ gia đình được chọn ngẫu nhiên thường chênh lệch so với trung bình ${f(M.MU_X)} khoảng ${f(M.SD_X)} xe.”</p>
      <p>Phương sai là σ<sup>2</sup><sub>X</sub> = ${f(M.SD_X ** 2, 4)}. Một công thức tắt cho cùng kết quả: Σ<i>x</i><sup>2</sup>P(<i>x</i>) − μ<sup>2</sup> = ${f(M.EX2, 2)} − ${f(M.MU_X)}<sup>2</sup> = ${f(M.EX2 - M.MU_X ** 2, 4)}.</p>
      <p>Dưới trục, quả bóng đen là trung bình của tất cả các hộ gia đình đã được chọn cho đến lúc này. Nó dao động, rồi ổn định về μ: luật số lớn, áp dụng cho trung bình.</p>`,
    cam: { target: [ST.rv + 0.1, 2.0, 0], az: 0, el: 3, dist: 34 }, lit: 'balance', look: {}, scene: 'rv',
    fig: "Điểm cân bằng",
  },
  {
    kicker: '4.9', title: "Kết hợp các biến ngẫu nhiên", sub: "phép biến đổi tuyến tính: Y = a + bX",
    body: `
      <p class="lede">Cộng một hằng số vào một biến ngẫu nhiên làm dịch chuyển trung bình và giữ nguyên độ phân tán. Nhân với một hằng số thì nhân cả hai.</p>
      <p>Một vòng quay được quay một lần. X, số mà vòng quay dừng lại, có phân phối như sau:</p>
      ${tbl(["<i>x</i>", ...W.x], [['P(X = <i>x</i>)', ...W.p.map(p => f(p, 1))]])}
      <p>μ<sub>X</sub> = ${M.MU_W} và σ<sub>X</sub> = ${M.SD_W}. Chi phí chơi là $${-W.a}, và giải thưởng là $${W.b} nhân với số đó. Lợi nhuận ròng là Y = ${W.b}X − ${-W.a} đô la.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{a+bX} &= a + b\mu_X \\ \sigma_{a+bX} &= |b|\,\sigma_X \\ \mu_Y &= ${W.b}(${M.MU_W}) - ${-W.a} = ${f(M.MU_G, 0)} \\ \sigma_Y &= ${W.b}(${M.SD_W}) = ${f(M.SD_G, 0)}\end{aligned}`)}</div>
      <p>Hình thực hiện qua hai bước. Nhân với ${W.b} làm các cột cách xa nhau gấp ${W.b} lần: trung bình và độ lệch chuẩn đều tăng gấp ba. Trừ đi ${-W.a} trượt mọi cột xuống ${-W.a}: trung bình thay đổi, độ phân tán thì không. Cả hai bước đều không làm thay đổi chiều cao, nên hình dạng vẫn giữ nguyên.</p>
      <p><b>Trong ngữ cảnh.</b> Sau nhiều ván chơi, trung bình người chơi mất $${f(-M.MU_G, 0)} mỗi ván. Người chơi chỉ thắng tiền khi X ≥ 3: P(Y > 0) = ${f(M.P_WIN, 1)}.</p>
      <p>Phương sai được nhân với <i>b</i><sup>2</sup>: σ<sup>2</sup><sub>Y</sub> = ${W.b}<sup>2</sup> × ${M.SD_W ** 2} = ${f(M.SD_G ** 2, 0)}. Cộng một hằng số làm thay đổi tâm (trung bình, trung vị, tứ phân vị); nhân thì làm thay đổi tâm và mọi số đo độ phân tán (độ lệch chuẩn, khoảng tứ phân vị, khoảng biến thiên).</p>`,
    cam: { target: [ST.linear, 2.0, 0], az: 0, el: 3, dist: 40 }, lit: 'ydist', look: {}, scene: 'linear',
    fig: "Giãn ra, rồi dịch chuyển",
  },
  {
    kicker: '4.9', title: "Tổng và hiệu của các biến ngẫu nhiên", sub: "trung bình thì cộng lại; với các biến độc lập, phương sai cũng cộng lại",
    body: `
      <p class="lede">Trung bình của một tổng bằng tổng các trung bình. Khi các biến độc lập, phương sai của một tổng, và của một hiệu, bằng tổng các phương sai.</p>
      <p>Quay vòng quay (X, từ trang trước) và gieo một con xúc xắc cân đối (Y, trung bình ${M.MU_D}, độ lệch chuẩn ${f(M.SD_D, 3)}). Lần quay và lần gieo độc lập với nhau. Tổng T = X + Y có phân phối màu đỏ, tìm được bằng cách cộng mọi cặp kết quả.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{X+Y} &= \mu_X + \mu_Y = ${M.MU_W} + ${M.MU_D} = ${f(M.MU_T, 1)} \\ \sigma^2_{X+Y} &= \sigma^2_X + \sigma^2_Y \\ &= ${f(M.SD_W ** 2, 3)} + ${f(M.SD_D ** 2, 3)} = ${f(M.SD_T ** 2, 3)} \\ \sigma_{X+Y} &= \sqrt{${f(M.SD_T ** 2, 3)}} = ${f(M.SD_T, 3)}\end{aligned}`)}</div>
      <p>Độ lệch chuẩn không cộng được: ${M.SD_W} + ${f(M.SD_D)} = ${f(M.SD_W + M.SD_D)} là quá lớn. Chúng kết hợp như các cạnh của một tam giác vuông (bên phải hình).</p>
      <p><b>Hiệu.</b> D = Y − X có trung bình ${M.MU_D} − ${M.MU_W} = ${f(M.MU_DF, 1)}, và phương sai của nó vẫn là σ<sup>2</sup><sub>X</sub> + σ<sup>2</sup><sub>Y</sub>, nên σ<sub>D</sub> = ${f(M.SD_DF, 3)}. Trừ đi một lượng ngẫu nhiên làm tăng độ biến thiên; không bao giờ làm giảm nó.</p>
      <p>Quy tắc về trung bình đúng với mọi biến ngẫu nhiên. Quy tắc về phương sai cần <b>tính độc lập</b>. Và hai lần quay X<sub>1</sub> + X<sub>2</sub> không bằng 2X: độ lệch chuẩn của nó là √2 σ<sub>X</sub>, trong khi 2X có độ lệch chuẩn 2σ<sub>X</sub>.</p>
      <p><b>Biến chuẩn.</b> Tổng hoặc hiệu của các biến ngẫu nhiên chuẩn độc lập là biến chuẩn. Hai chặng của một cuộc chạy tiếp sức mất N(${M.RUNW.mu1}, ${M.RUNW.sd1}) và N(${M.RUNW.mu2}, ${M.RUNW.sd2}) phút. Tổng thời gian là N(${f(M.RUNW_MU, 1)}, ${f(M.RUNW_SD, 1)}), với √(${M.RUNW.sd1}<sup>2</sup> + ${M.RUNW.sd2}<sup>2</sup>) = ${f(M.RUNW_SD, 1)}. P(tổng < ${M.RUNW_T}) = P(<i>z</i> < ${f(M.RUNW_Z, 2)}) = ${f(M.RUNW_P, 4)}.</p>`,
    cam: { target: [ST.sum - 0.7, 2.4, 0], az: 0, el: 3, dist: 47 }, lit: 'tbars', look: {}, scene: 'sum',
    fig: "Một lần quay cộng một lần tung",
  },
  {
    kicker: '4.10', title: "Giới thiệu về phân phối nhị thức", sub: "đếm số lần thành công trong n phép thử",
    body: `
      <p class="lede">Một <b>biến ngẫu nhiên nhị thức</b> đếm số lần thành công trong một số cố định các phép thử độc lập, mỗi phép thử có cùng xác suất thành công.</p>
      <p>Kiểm tra bốn điều kiện (<b>BINS</b>): <b>B</b>inary, mỗi phép thử là thành công hoặc thất bại; các phép thử <b>I</b>ndependent (độc lập); một <b>N</b>umber (số) phép thử cố định, <i>n</i>; cùng một xác suất thành công <b>S</b>ame, <i>p</i>, ở mọi phép thử.</p>
      <p>Trên bảng, mỗi chiếc đinh là một phép thử và “sang phải” là thành công: <i>n</i> = ${G.n}, <i>p</i> = ${G.p}. X, số lần sang phải, chính là ngăn mà quả bóng rơi vào. Để rơi vào ngăn ${M.GK}, quả bóng phải sang phải ở ${M.GK} trong ${G.n} chiếc đinh. Mỗi đường đi như vậy có xác suất (1/2)<sup>${G.n}</sup>, và có C(${G.n}, ${M.GK}) = ${M.PATHS_K} đường như thế:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(X = x) &= \binom{n}{x}p^x(1-p)^{n-x} \\ P(X = ${M.GK}) &= \tbinom{${G.n}}{${M.GK}}(0.5)^{${M.GK}}(0.5)^{${G.n - M.GK}} \\ &= \tfrac{${M.PATHS_K}}{${2 ** G.n}} = ${f(M.PMF[M.GK], 3)}\end{aligned}`)}</div>
      <p>Ngăn ${M.GK} sẽ nhận khoảng ${G.balls} × ${f(M.PMF[M.GK], 3)} ≈ ${f(G.balls * M.PMF[M.GK], 0)} quả bóng; thực tế nó nhận ${M.COUNTS[M.GK]}.</p>
      <p><b>Trong ngữ cảnh.</b> Một cầu thủ ném phạt trúng ${f(100 * FT.p, 0)}% và ném ${FT.n} lần, ta coi các lần ném là độc lập. X, số lần trúng, là biến nhị thức với <i>n</i> = ${FT.n}, <i>p</i> = ${FT.p}.</p>
      <p>P(X = ${FT.k}) = C(${FT.n}, ${FT.k})(${FT.p})<sup>${FT.k}</sup>(${f(1 - FT.p, 1)})<sup>${FT.n - FT.k}</sup> = ${f(M.FT_P, 4)}.<br>P(X ≥ ${FT.k}) = 1 − P(X ≤ ${FT.k - 1}) = 1 − ${f(M.FT_LE, 4)} = ${f(M.FT_GE, 4)}: “ít nhất” dùng xác suất tích lũy của biến cố đối.</p>
      <p>Không phải nhị thức: rút bài không hoàn lại (các phép thử không độc lập); đếm số lần tung đến khi ra mặt ngửa đầu tiên (không có <i>n</i> cố định: đó là mục 4.12).</p>`,
    cam: { target: [ST.galton + 1.9, 3.0, 0], az: 0, el: 3, dist: 56 }, lit: 'pmf6', look: {}, scene: 'galton',
    fig: "Mười phép thử cho mỗi quả bóng",
  },
  {
    kicker: '4.11', title: "Các tham số của phân phối nhị thức", sub: "μ = np, σ = √(np(1 − p))",
    body: `
      <p class="lede">Một phân phối nhị thức được xác định bởi hai tham số, <i>n</i> và <i>p</i>. Trung bình và độ lệch chuẩn của nó suy ra từ hai tham số này.</p>
      <div class="eq">${tex(String.raw`\mu_X = np \qquad \sigma_X = \sqrt{np(1-p)}`)}</div>
      <p>Với bảng đinh, μ = ${G.n}(${G.p}) = ${M.MU_B} và σ = √(${G.n} × ${G.p} × ${G.p}) = ${f(M.SD_B, 2)}. Các ngăn cách trung bình không quá một σ, ${MID.join(', ')}, chứa ${f(M.IN_1SD, 3)} xác suất.</p>
      <p>Đây là các quy tắc của mục 4.9 đang được áp dụng. X là tổng của ${G.n} phép thử độc lập, mỗi phép thử nhận giá trị 1 với xác suất <i>p</i> và 0 trong trường hợp còn lại. Một phép thử có trung bình <i>p</i> và phương sai <i>p</i>(1 − <i>p</i>). Trung bình cộng được, phương sai cũng vậy.</p>
      <p><b>Trong ngữ cảnh.</b> Với các lần ném phạt, μ = ${FT.n}(${FT.p}) = ${f(M.FT_MU, 0)} và σ = √(${FT.n} × ${FT.p} × ${f(1 - FT.p, 1)}) = ${f(M.FT_SD, 2)}. “Qua nhiều đợt ${FT.n} lần ném phạt, cô ấy trúng trung bình ${f(M.FT_MU, 0)} lần; số lần trúng thường lệch khỏi ${f(M.FT_MU, 0)} khoảng ${f(M.FT_SD, 2)}.”</p>
      <p><b>Dạng phân phối.</b> Với <i>p</i> = 0.5, phân phối đối xứng. Khi <i>p</i> gần 0 hoặc 1, nó lệch, và càng ít lệch khi <i>n</i> tăng. Khi <i>np</i> ≥ 10 và <i>n</i>(1 − <i>p</i>) ≥ 10, nó gần với phân phối chuẩn, điều mà chương 5 sử dụng.</p>
      <p><b>Điều kiện 10%.</b> Lấy mẫu không hoàn lại làm các phép thử phụ thuộc nhau. Nếu mẫu chiếm không quá 10% tổng thể, sự phụ thuộc là nhỏ và mô hình nhị thức vẫn tốt.</p>`,
    cam: { target: [ST.galton + 7.75, 0.9, 0], az: 0, el: 3, dist: 28 }, lit: 'musd', look: {}, scene: 'galton',
    fig: "Tâm và độ phân tán",
  },
  {
    kicker: '4.12', title: "Phân phối hình học", sub: "số phép thử cho đến lần thành công đầu tiên",
    body: `
      <p class="lede">Một <b>biến ngẫu nhiên hình học</b> đếm số phép thử cho đến và bao gồm lần thành công đầu tiên, trong các phép thử độc lập có cùng xác suất thành công.</p>
      <p>Một hãng ngũ cốc bỏ quà vào ${f(100 * P.p, 0)}% số hộp. Mở từng hộp một cho đến khi tìm thấy quà; X là số hộp đã mở. Không có số phép thử cố định, nên X không phải biến nhị thức. Để thành công lần đầu ở phép thử thứ <i>x</i> (<i>x</i> = 1, 2, 3, …), <i>x</i> − 1 phép thử đầu tiên phải thất bại:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}P(X = x) &= (1-p)^{x-1}p \\ P(X = ${M.G_K}) &= (${f(1 - P.p, 1)})^{${M.G_K - 1}}(${P.p}) = ${f(M.P_G3, 3)}\end{aligned}`)}</div>
      <p>Mỗi cột bằng ${f(1 - P.p, 1)} lần cột trước nó, nên phân phối luôn lệch phải, và giá trị có khả năng nhất luôn là 1.</p>
      <p>P(X ≤ ${M.G_K}) = 1 − P(không có quà trong ${M.G_K} hộp đầu) = 1 − ${f(1 - P.p, 1)}<sup>${M.G_K}</sup> = ${f(M.P_LE3, 3)}.<br>P(X > 5) = ${f(1 - P.p, 1)}<sup>5</sup> = ${f(M.P_GT5, 3)}: cả năm hộp đầu đều thất bại.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_X &= \frac{1}{p} = ${f(M.MU_GE, 0)} \\ \sigma_X &= \frac{\sqrt{1-p}}{p} = \frac{\sqrt{${f(1 - P.p, 1)}}}{${P.p}} = ${f(M.SD_GE, 2)}\end{aligned}`)}</div>
      <p><b>Trong ngữ cảnh.</b> “Nếu lặp lại nhiều lần, trung bình phải mở ${f(M.MU_GE, 0)} hộp để tìm được quà.” Hình chạy hết lần này đến lần khác: các hộp mở ra cho đến hộp màu đỏ, rồi quả bóng đánh dấu giá trị X của lần đó.</p>`,
    cam: { target: [ST.geom - 0.2, 2.4, 0], az: 0, el: 3, dist: 40 }, lit: 'gbars', look: {}, scene: 'geom',
    fig: "Cho đến khi trúng giải đầu tiên",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const gal = s => M.countsAt(M.galT(M.clk(s, 'galton')));
const landed = s => gal(s).reduce((a, b) => a + b, 0);
export const PLATES = {
  // runs
  real: { text: `Năm mươi lần tung một đồng xu cân đối, đọc theo từng hàng. Màu đen là mặt ngửa, màu trắng là mặt sấp.`, facts: () => [['heads', `${M.HEADS_REAL} of ${M.RUNS.n}`], ['switches', `${M.REAL_SW}`], ['sequence', HT(M.REAL).replace(/(.{10})/g, '$1 ')]] },
  longest: { text: `Chuỗi dài nhất trong các lần tung thật: ${M.REAL_RUN.len} lần sấp liên tiếp. Trong mô phỏng, ${f(100 * M.P_GE_REAL, 0)}% số bộ 50 lần tung đồng xu cân đối có một chuỗi dài ít nhất bằng thế.`, facts: () => [['length', `${M.REAL_RUN.len}`], ['tosses', `${M.REAL_RUN.start + 1} to ${M.REAL_RUN.start + M.REAL_RUN.len}`]] },
  invented: { text: `Năm mươi lần “tung” do một người viết ra. Họ đổi mặt quá thường xuyên và không bao giờ có chuỗi dài hơn ${M.INV_RUN.len} (màu xanh): đồng xu thật không gọn gàng như vậy.`, facts: () => [['heads', `${M.HEADS_INV} of ${M.RUNS.n}`], ['switches', `${M.INV_SW}`], ["chuỗi dài nhất", `${M.INV_RUN.len}`]] },
  simruns: { text: `Chuỗi dài nhất trong mỗi bộ trong ${M.RUNS.sims.toLocaleString('en-US')} bộ 50 lần tung đồng xu cân đối được mô phỏng. Các đường đánh dấu dãy thật (đỏ) và dãy bịa (xanh).`, facts: () => [["chuỗi dài nhất ≥ 5", f(M.P_GE5, 3)], [`chuỗi dài nhất ≤ ${M.INV_RUN.len}`, f(M.P_LE_INV, 4)]] },
  // lln
  path: { text: "Tỉ lệ mặt sáu sau mỗi lần gieo của lượt 1. Lúc đầu một lần gieo làm nó thay đổi nhiều; về sau thì hầu như không.", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return [['rolls', `${n}`], ['sixes', `${Math.round(M.PROP[0][n - 1] * n)}`], ['proportion', f(M.PROP[0][n - 1], 3)]]; } },
  others: { text: "Ba lượt gieo khác. Lúc đầu mỗi lượt đi theo một đường riêng, rồi tất cả tiến dần đến 1/6.", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return [1, 2, 3].map(r => [`run ${r + 1}`, f(M.PROP[r][n - 1], 3)]); } },
  truth: { text: "Xác suất ra mặt sáu, 1/6. Tỉ lệ trong dài hạn ổn định ở đây; không lượt ngắn nào bắt buộc phải vậy.", facts: () => [['1/6', f(1 / 6, 4)]] },
  faces: { text: "Số lần mỗi mặt đã xuất hiện đến nay trong lượt 1, tính theo tỉ lệ trên số lần gieo. Cả sáu mặt đều tiến về 1/6.", facts: s => { const n = M.llnN(M.clk(s, 'lln')); return M.facesAt(n).map((c, k) => [`face ${k + 1}`, `${c} (${f(c / n, 3)})`]); } },
  // dice
  sevens: { text: "Sáu kết quả có tổng bằng 7. Mỗi kết quả trong 36 kết quả đều đồng khả năng, nên P(tổng bằng 7) = 6/36.", facts: () => [['outcomes', '6'], ['P(A)', f(M.P7, 4)]] },
  notSeven: { text: "Biến cố đối: mọi kết quả có tổng không bằng 7.", facts: () => [['outcomes', `${36 - M.SEVENS.length}`], ['P(Aᶜ)', f(M.PNOT7, 4)]] },
  roll: { text: "Một lần gieo hai con xúc xắc rơi vào một trong 36 kết quả, một cách ngẫu nhiên. Qua nhiều lần gieo, 1/6 trong số đó là tổng bằng 7.", facts: s => { const k = M.rollIdx(M.clk(s, 'dice')), [a, b] = M.DROLLS[k]; return [['roll', `${k + 1}`], ['outcome', `(${a}, ${b})`], ["số lần ra bảy cho đến nay", `${M.sevensUpTo(k)} of ${k + 1}`]]; } },
  // venn
  blood: { text: "Không gian mẫu cho một người hiến máu. Diện tích của nó biểu thị xác suất 1; các mũi phi tiêu rơi ngẫu nhiên vào bất kì chỗ nào trong đó.", facts: s => { const n = M.dartsN(M.clk(s, 'venn')); return [['darts', `${n}`], ["trong A", `${M.hits(n, p => M.inC(p, M.LEFT.A))}`], ["trong B", `${M.hits(n, p => M.inC(p, M.LEFT.B))}`]]; } },
  disjoint: { text: "Nhóm A và nhóm B. Hai hình tròn của chúng không chung diện tích: một người hiến không thể vừa là A vừa là B, nên P(A ∩ B) = 0 và P(A ∪ B) = P(A) + P(B).", facts: () => [['P(A)', f(M.BLOOD.A)], ['P(B)', f(M.BLOOD.B)], ['P(A ∪ B)', f(M.P_A_OR_B)]] },
  courses: { text: "Không gian mẫu cho một học sinh. Các mũi phi tiêu được tô màu theo chỗ rơi: xanh chỉ S, đen chỉ B, đỏ cả hai.", facts: s => { const n = M.dartsN(M.clk(s, 'venn')); return [['darts', `${n}`], ["trong cả hai", `${M.hits(n, p => M.inC(p, M.RIGHT.S) && M.inC(p, M.RIGHT.B))}`]]; } },
  events: { text: "AP Statistics (xanh) và AP Biology (xám), diện tích vẽ theo tỉ lệ.", facts: () => [['P(S)', f(M.COURSE.S)], ['P(B)', f(M.COURSE.B)], ['P(S ∪ B)', f(M.P_UNION)]] },
  inter: { text: "Các học sinh học cả hai môn. P(S) + P(B) đếm họ hai lần, nên quy tắc cộng trừ đi P(S ∩ B) một lần.", facts: () => [['P(S ∩ B)', f(M.COURSE.SB)], ['P(S) · P(B)', f(M.P_S_TIMES_B, 4)], ['independent?', 'no']] },
  // table
  counts: { text: `Số liệu của bảng hai chiều: ${M.TOT} tài xế theo nhóm tuổi (dọc theo trục) và theo việc có nhắn tin hay không (xanh là có, xám là không).`, facts: () => T.rows.flatMap((r, i) => T.cols.map((c, j) => [`${r}, ${c}`, `${T.n[i][j]}`])) },
  given: { text: "Riêng hàng 16–24, tính theo tỉ lệ. Với điều kiện tài xế thuộc nhóm 16–24, không gian mẫu chỉ gồm 120 người này.", facts: () => [['P(texted | 16–24)', f(M.P_T_GIVEN_Y, 3)], ['P(texted)', f(M.P_T, 3)]] },
  givenOther: { text: "Hàng còn lại, riêng nó: với điều kiện tài xế từ 25 tuổi trở lên.", facts: () => [['P(texted | 25+)', f(M.P_T_GIVEN_O, 3)]] },
  // tree
  branches: { text: "Mỗi nhánh mang một xác suất; các nhánh ở giai đoạn thứ hai là xác suất có điều kiện theo nhánh trước. Nhân dọc theo một đường đi.", facts: () => [['P(condition)', `${TS.prev}`], ['P(+ | condition)', `${TS.sens}`], ['P(+ | no condition)', `${TS.fpr}`]] },
  positive: { text: "Hai nút lá kết thúc bằng kết quả xét nghiệm dương tính: dương tính thật (đỏ) và dương tính giả (xanh).", facts: s => { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))); return [["dương tính thật", `${c[0]}`], ["dương tính giả", `${c[2]}`], ['P(condition | +)', f(M.P_D_POS, 3)]]; } },
  negative: { text: "Hai nút lá kết thúc bằng kết quả xét nghiệm âm tính.", facts: s => { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))); return [["có bệnh, −", `${c[1]}`], ["không bệnh, −", `${c[3]}`]]; } },
  people: { text: "Từng người được cho đi xuống cây, mỗi nhánh được chọn ngẫu nhiên theo xác suất của nó.", facts: s => { const c = M.leafCounts(M.treeT(M.clk(s, 'tree'))); return [['arrived', `${c.reduce((a, b) => a + b, 0)} of ${M.TREE.tokens}`]]; } },
  // rv
  bars: { text: "Phân phối xác suất của X: mỗi giá trị một cột, chiều cao là xác suất. Các chiều cao cộng lại bằng 1.", facts: () => D.x.map((x, i) => [`P(X = ${x})`, f(D.p[i])]) },
  cdf: { text: "Các xác suất tích lũy P(X ≤ x): một bậc thang tăng lên theo chiều cao mỗi cột và kết thúc ở 1.", facts: () => D.x.map((x, i) => [`P(X ≤ ${x})`, f(M.CUM[i])]) },
  draws: { text: "Các hộ gia đình được chọn ngẫu nhiên: tỉ lệ có mỗi số xe tính đến nay. Khi số lần chọn tăng lên, các chấm ổn định về các cột.", facts: s => { const n = M.rvN(M.clk(s, 'rv')); return [['draws', `${n}`], ...M.obsFreq(n).map((v, i) => [`tỉ lệ có ${D.x[i]}`, f(v, 3)])]; } },
  balance: { text: "Trung bình là điểm cân bằng: biểu đồ tần suất sẽ cân bằng trên cái nêm. Quả bóng là trung bình của các lần chọn đến nay.", facts: s => { const n = M.rvN(M.clk(s, 'rv')); return [['μ', f(M.MU_X)], ["trung bình của các lần lấy", f(M.runMean(n), 3)], ['draws', `${n}`]]; } },
  spread: { text: "Một độ lệch chuẩn về mỗi phía của trung bình.", facts: () => [['σ', f(M.SD_X, 3)], ['σ²', f(M.SD_X ** 2, 4)]] },
  // linear
  xdist: { text: "X, số vừa quay được, trước khi biến đổi: các giá trị từ 1 đến 4.", facts: () => [['μ', `${M.MU_W}`], ['σ', `${M.SD_W}`]] },
  ydist: { text: "Cũng các cột đó sau khi biến đổi. Nhân với 3 làm chúng giãn ra; trừ đi 7 làm chúng trượt đi. Chiều cao không bao giờ đổi.", facts: s => { const ph = M.linPhase(M.clk(s, 'linear')); return [["trung bình hiện tại", f(M.morph(M.MU_W, ph))], ["SD hiện tại", f(M.SD_W * (1 + (W.b - 1) * ph.s))]]; } },
  // sum
  xbars: { text: "X, vòng quay.", facts: () => W.x.map((x, i) => [`P(X = ${x})`, f(W.p[i], 1)]) },
  ybars: { text: "Y, một con xúc xắc cân đối: mỗi mặt 1/6.", facts: () => [['μ', `${M.MU_D}`], ['σ', f(M.SD_D, 3)]] },
  tbars: { text: "Phân phối của X + Y, từ cả 24 cặp (lần quay, lần gieo): các xác suất của những cặp có cùng mỗi tổng, cộng lại.", facts: () => [['μ', f(M.MU_T, 1)], ['σ', f(M.SD_T, 3)], ['P(X + Y = 5)', f(M.TSUM.p[M.TSUM.x.indexOf(5)], 4)]] },
  triangle: { text: "Phương sai cộng được, nên các độ lệch chuẩn là các cạnh góc vuông và cạnh huyền của một tam giác vuông.", facts: () => [['σ_X', `${M.SD_W}`], ['σ_Y', f(M.SD_D, 3)], ['σ_(X+Y)', f(M.SD_T, 3)]] },
  play: { text: "Một lượt chơi: lần quay, lần gieo và tổng của chúng, mỗi giá trị được đánh dấu trên phân phối riêng của nó.", facts: s => { const [x, y] = M.PAIRS[M.pairIdx(M.clk(s, 'sum'))]; return [['spin', `${x}`], ['roll', `${y}`], ['total', `${x + y}`]]; } },
  // galton
  pins: { text: `${G.n} hàng đinh. Ở mỗi hàng, quả bóng sang phải với xác suất ${G.p}, bất kể trước đó nó đã làm gì: ${G.n} phép thử độc lập.`, facts: () => [['n', `${G.n}`], ['p', `${G.p}`]] },
  balls: { text: "Ngăn của mỗi quả bóng là X, số lần nó sang phải. Một quả bóng thì không đoán trước được; còn đống bóng thì có thể.", facts: s => { const c = gal(s); return [['landed', `${landed(s)} of ${G.balls}`], ...[4, 5, 6].map(k => [`bin ${k}`, `${c[k]}`])]; } },
  expect: { text: `Số lượng kì vọng trong mỗi ngăn: ${G.balls} × P(X = k). Các chồng bóng phân tán quanh các giá trị này.`, facts: () => [4, 5, 6].map(k => [`bin ${k}`, f(G.balls * M.PMF[k], 1)]) },
  pmf: { text: `Phân phối nhị thức với n = ${G.n} và p = ${G.p}: P(X = k) = C(${G.n}, k)(0.5)¹⁰.`, facts: () => M.PMF.slice(0, 6).map((p, k) => [`P(X = ${k})`, f(p, 4)]) },
  pmf6: { text: `P(X = ${M.GK}): ${M.PATHS_K} trong ${2 ** G.n} đường đi đồng khả năng qua các chiếc đinh kết thúc ở ngăn ${M.GK}.`, facts: () => [['C(10, 6)', `${M.PATHS_K}`], ['P(X = 6)', f(M.PMF[M.GK], 4)]] },
  musd: { text: "Giá trị trung bình np (màu đỏ) và một độ lệch chuẩn về mỗi phía.", facts: () => [["μ = np", `${M.MU_B}`], ["σ = √(np(1 − p))", f(M.SD_B, 3)]] },
  // geom
  gbars: { text: `P(X = x) = (1 − p)^(x−1) p với p = ${P.p}. Mỗi cột bằng ${1 - P.p} lần cột liền trước; các cột kéo dài vô tận và nhỏ dần.`, facts: () => M.GPMF.slice(0, 5).map((p, k) => [`P(X = ${k + 1})`, f(p, 4)]) },
  gmean: { text: "Giá trị trung bình, 1/p: số hộp trung bình để mở được giải đầu tiên qua nhiều lần chạy.", facts: () => [['μ', f(M.MU_GE, 0)], ['σ', f(M.SD_GE, 3)]] },
  trials: { text: "Một lần chạy: lần lượt mở các hộp cho đến khi có giải đầu tiên. (Những lần chạy quá 15 hộp không được vẽ trong hình.)", facts: s => { const g = M.geomAt(M.clk(s, 'geom')); return [['run', `${g.i + 1}`], ["số hộp đã mở", `${g.open}`], ['X', g.done ? `${M.GRUNS[g.i]}` : '…']]; } },
};
