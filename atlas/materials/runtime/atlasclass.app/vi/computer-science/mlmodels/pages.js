// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const f1 = v => v.toFixed(1), f2 = v => v.toFixed(2), f3 = v => v.toFixed(3), pc = v => `${Math.round(v * 100)}%`, mn = v => String(v).replace('-', '−');
const tbl = (cols, rows) => `<table class="data"><tr>${cols.map(c => `<th>${c}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>`;
const C = M.CLEAN, S = M.SCL, P = M.PCA, R = M.REG, K = M.KN, T = M.TREE, Km = M.KM, Cm = M.CM, Pe = M.PER, N = M.NET, G = M.GD, Cn = M.CNN, Q = M.QL, Ga = M.GA;
const money = v => `$${v.toLocaleString('en-US')}`, bits = b => b.join('');
const sp = T.splits;

export const PAGES = [
  {
    kicker: "Chương 13 · IB Khoa học máy tính HL", title: "Các mô hình học máy", sub: "chuẩn bị dữ liệu, chọn mô hình, đánh giá mô hình",
    body: `
      <p class="lede">Một mô hình chỉ tốt bằng dữ liệu nó học và phương pháp khớp nó. Chương này phân tích cả hai: dữ liệu thô được làm sạch và co giãn thang đo thế nào, và các họ mô hình chính thực sự tính ra đáp án như thế nào.</p>
      <p>Hình là một mạng nơ-ron cực nhỏ: hai đầu vào, hai nơ-ron ẩn và một đầu ra. Một tín hiệu truyền tiến qua các kết nối có trọng số; một nơ-ron ẩn kích hoạt và một nơ-ron im lặng. Đến cuối chương, bạn sẽ tự tính lượt truyền đó bằng tay.</p>
      <p>Chương này dành cho IB Computer Science A4.2 và A4.3 (HL): tiền xử lí dữ liệu, và các phương pháp học máy từ hồi quy đến thuật toán di truyền. Mọi tập dữ liệu đều là giả định và đủ nhỏ để kiểm tra bằng máy tính cầm tay; mã viết bằng Python, có ghi chú Java khi khác biệt.</p>
    `,
    cam: { target: [ST.title, -0.2, 0], az: -8, el: 6, dist: 31 }, lit: 'tlinks', look: {}, scene: 'title',
    fig: "Một tín hiệu truyền tiến",
  },
  {
    kicker: "A4.2 · IB Khoa học máy tính HL", title: "Làm sạch dữ liệu", sub: "đầu vào rác, đầu ra rác",
    body: `
      <p class="lede">Dữ liệu thật đến với những lỗi. <b>Làm sạch dữ liệu</b> tìm và sửa chúng trước khi huấn luyện, vì một mô hình học bất cứ thứ gì có trong dữ liệu, kể cả sai sót.</p>
      <p>${M.RAW.length} hàng khảo sát trong hình có bốn vấn đề thường gặp, được sửa bằng bốn quy tắc theo thứ tự:</p>
      <ol><li><b>Trùng lặp</b>: hàng 4 lặp lại y hệt hàng 1, nên sẽ đếm Ana hai lần. Bị xóa.</li>
        <li><b>Đơn vị không nhất quán</b>: chiều cao của Ben là 1.72, tính bằng mét; mọi chiều cao khác tính bằng centimet. Được đổi thành ${C.rows[1].h}.</li>
        <li><b>Giá trị bất khả thi (ngoại lai)</b>: tuổi 160 của Dee là lỗi gõ. Hàng này bị gỡ ra để kiểm tra; đoán tuổi thật sẽ là bịa ra dữ liệu.</li>
        <li><b>Giá trị bị thiếu</b>: tuổi của Cai bị bỏ trống. Nó được điền bằng trung bình của các tuổi hợp lệ, (${C.out.filter((r, i) => r.name !== 'Cai').map(r => r.age).join(' + ')}) ÷ 3 = ${C.fill}. Đây là <b>điền khuyết</b> (imputation); cách khác là bỏ hàng đó.</li></ol>
      <p>Kết quả: ${C.out.length} hàng, ${C.dropped} bị xóa và ${C.fixed} được sửa. Các bước làm sạch khác: sửa văn bản không nhất quán (“NY”, “New York”), bỏ các trường không liên quan, và kiểm tra nhãn có đúng không.</p>
    `,
    cam: { target: [ST.clean + 0.6, 0.0, 0], az: -8, el: 6, dist: 27 }, lit: 'craw', look: {}, scene: 'clean',
    fig: "Bốn quy tắc, sáu hàng",
  },
  {
    kicker: "A4.2 · IB Khoa học máy tính HL", title: "Chuẩn hóa min–max và chuẩn hóa z-score", sub: "đưa các đặc trưng về cùng một thang đo",
    body: `
      <p class="lede">Các đặc trưng đo bằng đơn vị khác nhau có miền giá trị rất khác nhau. Nhiều thuật toán (k-NN, k-means, mạng nơ-ron, hạ gradient) coi số lớn là tác động lớn, nên các đặc trưng được co giãn thang đo trước.</p>
      <p><b>Chuẩn hóa min–max</b> đưa giá trị nhỏ nhất về 0 và lớn nhất về 1: x′ = (x − min) ÷ (max − min). Các chiều cao đã làm sạch ${S.h.join(', ')} cm có min ${S.min} và max ${S.max}, nên 165 của Ana trở thành (165 − ${S.min}) ÷ ${S.max - S.min} = ${f3(S.mm[0])}.</p>
      <p><b>Tiêu chuẩn hóa</b> cho mỗi đặc trưng trung bình 0 và độ lệch chuẩn 1: z = (x − mean) ÷ σ. Ở đây trung bình là ${f2(S.mean)} và σ = ${f3(S.sd)} (tổng thể), nên điểm z của Ana là (165 − ${f2(S.mean)}) ÷ ${f3(S.sd)} = ${mn(f2(S.z[0]))}.</p>
      ${tbl(['', 'height', 'min–max', 'z'], C.out.map((r, i) => [r.name, S.h[i], f3(S.mm[i]), mn(f2(S.z[i]))]))}
      <p>Min–max giữ một miền cố định nhưng một giá trị ngoại lai làm mọi giá trị khác bị nén lại sát nhau; tiêu chuẩn hóa xử lí ngoại lai tốt hơn. Hãy tính min, max, trung bình và σ chỉ trên dữ liệu <i>huấn luyện</i>, rồi áp dụng chính những con số đó cho dữ liệu kiểm tra.</p>
      ${code(["def min_max(xs):", "    lo, hi = min(xs), max(xs)", "    return [(x - lo) / (hi - lo) for x in xs]"])}
    `,
    cam: { target: [ST.scale, 0.0, 0], az: -8, el: 6, dist: 27 }, lit: 'sz', look: {}, scene: 'scale',
    fig: "Một tập chiều cao, ba thang đo",
  },
  {
    kicker: "A4.2 · IB Khoa học máy tính HL", title: "Chọn đặc trưng và giảm số chiều", sub: "ít đầu vào hơn, tốt hơn",
    body: `
      <p class="lede">Nhiều đặc trưng hơn không phải lúc nào cũng tốt hơn. Các đặc trưng không liên quan thêm nhiễu, và mỗi chiều thêm vào cần nhiều dữ liệu hơn để lấp đầy: đó là <b>lời nguyền số chiều</b>.</p>
      <p><b>Chọn đặc trưng</b> giữ một tập con của các đặc trưng ban đầu: những đặc trưng tương quan với nhãn, hoặc những đặc trưng mà bỏ đi thì ít làm giảm độ chính xác nhất. Các đặc trưng được giữ vẫn giữ nguyên ý nghĩa, nên mô hình vẫn giải thích được.</p>
      <p><b>Giảm số chiều</b> tạo ra các đặc trưng mới từ các đặc trưng cũ. <b>Phân tích thành phần chính</b> (PCA) tìm hướng mà dữ liệu biến thiên nhiều nhất. ${P.pts.length} điểm trong hình tương quan mạnh; thành phần chính thứ nhất chỉ theo hướng ${f1(P.deg)}° và mang ${f3(P.l1)} tổng phương sai ${f3(P.l1 + P.l2)}: <b>${pc(P.kept)}</b>. Thay mỗi điểm bằng vị trí của nó dọc theo trục đó (từ ${mn(f2(P.score[0]))} đến ${f2(P.score[P.score.length - 1])}) biến hai đặc trưng thành một, chỉ mất những khoảng cách ngắn được vẽ bằng mực.</p>
      <p>Cái giá phải trả: một thành phần chính là sự pha trộn của các đặc trưng, khó giải thích hơn “số giờ học”.</p>
    `,
    cam: { target: [ST.pca, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'paxis', look: {}, scene: 'pca',
    fig: "Hai đặc trưng trên một trục",
  },
  {
    kicker: "A4.3 · IB Khoa học máy tính HL", title: "Hồi quy tuyến tính", sub: "một đường thẳng, và nó giải thích được bao nhiêu",
    body: `
      <p class="lede"><b>Hồi quy tuyến tính</b> dự đoán một con số bằng một đường thẳng, y = a + b·x, được chọn để tổng bình phương các <b>phần dư</b> (thực tế − dự đoán) nhỏ nhất có thể: bình phương tối thiểu.</p>
      ${tbl(['hours', ...R.x], [['score', ...R.y]])}
      <p>Với dữ liệu này, b = Σ(x − x̄)(y − ȳ) ÷ Σ(x − x̄)² = ${f3(R.b)} và a = ȳ − b·x̄ = ${f2(R.my)} − ${f3(R.b)} × ${R.mx} = ${f2(R.a)}. Mỗi giờ thêm làm tăng khoảng ${f1(R.b)} điểm.</p>
      <p>Đường thẳng tốt đến đâu? So sánh sai số bình phương của nó với sai số khi cứ dự đoán trung bình mọi lần. <b>r²</b> = 1 − SS<sub>res</sub> ÷ SS<sub>tot</sub> = 1 − ${f2(R.ssr)} ÷ ${f2(R.sst)} = <b>${f3(R.r2)}</b>: đường thẳng giải thích ${pc(R.r2)} sự biến thiên của điểm số. <b>Sai số bình phương trung bình</b> là ${f2(R.ssr)} ÷ ${R.x.length} = ${f3(R.mse)}.</p>
      <p>r² gần 1 trên dữ liệu huấn luyện là chưa đủ: hãy kiểm tra sai số trên một tập kiểm tra, và nhớ rằng một đường thẳng không thể khớp một quan hệ cong dù có bao nhiêu dữ liệu.</p>
    `,
    cam: { target: [ST.reg, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'rres', look: {}, scene: 'reg',
    fig: "Phần dư so với giá trị trung bình",
  },
  {
    kicker: "A4.3 · IB Khoa học máy tính HL", title: "k láng giềng gần nhất", sub: "và vì sao việc chuẩn hóa thang đo làm thay đổi đáp án",
    body: `
      <p class="lede"><b>k-NN</b> phân loại một ví dụ mới theo nhãn chiếm đa số trong k ví dụ huấn luyện gần nó nhất. Nó không có giai đoạn huấn luyện (nó là một <b>bộ học lười</b>); mọi công việc nằm ở việc đo khoảng cách, nên thang đo của mỗi đặc trưng rất quan trọng.</p>
      ${tbl(['', 'age', 'income', 'bought?'], K.train.map((t, i) => [K.names[i], t[0], money(t[1]), K.lab[t[2]]]))}
      <p>Một khách hàng mới ${K.q[0]} tuổi với thu nhập ${money(K.q[1])}. Với k = 1 và các đặc trưng thô, thu nhập chi phối: láng giềng gần nhất là ${K.names[K.nRaw]} ở khoảng cách khoảng ${money(Math.round(K.raw[K.nRaw]))}, dù ${K.names[K.nRaw]} đã ${K.train[K.nRaw][0]} tuổi. Dự đoán: ${K.lab[K.train[K.nRaw][2]]}.</p>
      <p>Sau khi co giãn min–max từng đặc trưng trên dữ liệu huấn luyện, khách hàng mới nằm ở (${f3(K.qs[0])}, ${f3(K.qs[1])}) và các khoảng cách là ${K.scd.map((d, i) => `${K.names[i]} ${f3(d)}`).join(', ')}. Láng giềng gần nhất bây giờ là ${K.names[K.nSc]}: dự đoán <b>${K.lab[K.train[K.nSc][2]]}</b>.</p>
      <p>Chọn k bằng cách kiểm tra: k = 1 bám theo nhiễu; k lớn làm mờ các ranh giới thật. Một k lẻ tránh được hòa phiếu giữa hai lớp.</p>
    `,
    cam: { target: [ST.knn, 0.2, 0], az: -8, el: 6, dist: 25 }, lit: 'knear', look: {}, scene: 'knn',
    fig: "Chưa chuẩn hóa thang đo, rồi đã chuẩn hóa",
  },
  {
    kicker: "A4.3 · IB Khoa học máy tính HL", title: "Cây quyết định", sub: "những câu hỏi được chọn theo độ tạp",
    body: `
      <p class="lede">Một <b>cây quyết định</b> phân loại bằng cách hỏi các câu hỏi có/không về đặc trưng, mỗi nút một câu, cho đến khi tới một lá cho ra đáp án. Nó dễ đọc và dễ giải thích.</p>
      <p>Để chọn một câu hỏi, thuật toán đo mức độ lẫn lộn của mỗi nhóm. <b>Độ tạp Gini</b> = 1 − Σ p², trong đó p là tỉ lệ của mỗi lớp: bằng 0 với một nhóm thuần, bằng 0.5 với một nhóm chia 50/50 của hai lớp.</p>
      <p>${T.rows.length} học sinh: ${T.pass} đỗ, ${T.rows.length - T.pass} trượt. Gini ở gốc = 1 − 0.6² − 0.4² = ${f2(T.root)}.</p>
      <ul><li><b>${T.feats[0]}?</b> có: ${sp[0].y.length} học sinh, Gini ${f3(sp[0].gy)}; không: ${sp[0].n.length}, Gini ${f3(sp[0].gn)}. Có trọng số: ${sp[0].y.length / 10} × ${f3(sp[0].gy)} + ${sp[0].n.length / 10} × ${f3(sp[0].gn)} = <b>${f3(sp[0].w)}</b>.</li>
        <li><b>${T.feats[1]}?</b> có: ${sp[1].y.length}, Gini ${f3(sp[1].gy)}; không: ${sp[1].n.length}, Gini ${f3(sp[1].gn)}. Có trọng số: <b>${f3(sp[1].w)}</b>.</li></ul>
      <p>Độ tạp có trọng số thấp hơn thắng: gốc hỏi “${T.feats[T.best]}?”. Mỗi lá dự đoán theo lớp chiếm đa số của nó, và đúng ${T.right} trên ${T.rows.length} học sinh huấn luyện. Nếu mở rộng cây cho đến khi mọi lá đều thuần thì sẽ khớp cả nhiễu (quá khớp), nên cây được giới hạn độ sâu hoặc được tỉa bớt.</p>
    `,
    cam: { target: [ST.tree, 0.4, 0], az: -8, el: 6, dist: 29 }, lit: 'troot', look: {}, scene: 'tree',
    fig: "Mười học sinh, một câu hỏi",
  },
  {
    kicker: "A4.3 · IB Khoa học máy tính HL", title: "Phân cụm k-means", sub: "gán, di chuyển, lặp lại",
    body: `
      <p class="lede"><b>k-means</b> là học không giám sát: cho các điểm không nhãn và một số k, nó tìm ra k nhóm.</p>
      <ol><li>Đặt k tâm cụm (ở đây cố ý đặt tệ: tại (${Km.c0[0].join(', ')}) và (${Km.c0[1].join(', ')})).</li>
        <li><b>Gán</b> mỗi điểm cho tâm cụm gần nó nhất.</li>
        <li><b>Cập nhật</b>: dời mỗi tâm cụm đến trung bình các điểm của nó.</li>
        <li>Lặp lại cho đến khi không còn phép gán nào thay đổi.</li></ol>
      ${tbl(['iteration', "tâm cụm 1", "tâm cụm 2", "tổng bình phương khoảng cách"], Km.it.map((t, i) => [i + 1, `(${t.c[0].map(v => +v.toFixed(2)).join(', ')})`, `(${t.c[1].map(v => +v.toFixed(2)).join(', ')})`, f2(t.sse)]))}
      <p>Sau lần cập nhật đầu tiên, tâm cụm 2 nằm giữa các nhóm; thêm một vòng nữa thì tách được chúng, và lần gán thứ ba không thay đổi gì, nên thuật toán dừng. Tổng bình phương khoảng cách giảm sau mỗi vòng.</p>
      <p>k-means cần biết trước k (hãy thử nhiều giá trị và tìm một “khuỷu tay” trong sai số), phụ thuộc vào các tâm cụm xuất phát, và cần các đặc trưng đã co giãn thang đo.</p>
    `,
    cam: { target: [ST.kmeans, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'kmcent', look: {}, scene: 'kmeans',
    fig: "Các tâm cụm tìm ra các cụm",
  },
  {
    kicker: "A4.3 · IB Khoa học máy tính HL", title: "Đánh giá một bộ phân loại", sub: "độ chính xác là chưa đủ",
    body: `
      <p class="lede">Một xét nghiệm sàng lọc được thực hiện trên ${Cm.n} người, trong đó ${Cm.pos} người mắc bệnh. <b>Ma trận nhầm lẫn</b> đếm từng tổ hợp giữa lớp thực tế và lớp dự đoán:</p>
      ${tbl(['', "dự đoán +", "dự đoán −"], [["thực tế +", `TP ${Cm.tp}`, `FN ${Cm.fn}`], ["thực tế −", `FP ${Cm.fp}`, `TN ${Cm.tn}`]])}
      <ul><li><b>Độ chính xác (accuracy)</b> = (TP + TN) ÷ tổng = ${Cm.tp + Cm.tn} ÷ ${Cm.n} = ${pc(Cm.acc)}.</li>
        <li><b>Precision</b> = TP ÷ (TP + FP) = ${Cm.tp} ÷ ${Cm.tp + Cm.fp} = ${pc(Cm.prec)}: trong số những người bị đánh dấu, có bao nhiêu người thật sự mắc.</li>
        <li><b>Recall</b> = TP ÷ (TP + FN) = ${Cm.tp} ÷ ${Cm.pos} = ${pc(Cm.rec)}: trong số những người mắc, có bao nhiêu người được tìm ra.</li>
        <li><b>F1</b> = 2PR ÷ (P + R) = ${f3(Cm.f1)}, một con số cân bằng cả hai.</li></ul>
      <p>Cái bẫy: một “mô hình” trả lời <i>không</i> với mọi người đạt độ chính xác ${pc(Cm.lazy)}, tốt hơn xét nghiệm này, mà không tìm ra ai. Với các lớp mất cân bằng, hãy xem precision và recall. Cái nào quan trọng hơn tùy vào cái giá của mỗi loại sai: bỏ sót một bệnh (FN) hay báo động giả (FP).</p>
    `,
    cam: { target: [ST.conf, 0.0, 0], az: -8, el: 6, dist: 25 }, lit: 'cmcells', look: {}, scene: 'conf',
    fig: "Một trăm người được phân loại",
  },
  {
    kicker: "A4.3 · IB Khoa học máy tính HL", title: "Perceptron", sub: "một nơ-ron học từ những sai lầm của nó",
    body: `
      <p class="lede">Một <b>perceptron</b> tính tổng có trọng số của các đầu vào cộng một độ lệch (bias) và cho ra 1 nếu tổng dương, nếu không thì 0 (một <b>hàm kích hoạt</b> bậc thang). Ranh giới quyết định của nó, w₁x₁ + w₂x₂ + b = 0, là một đường thẳng.</p>
      <p>Nó học bằng cách sửa lỗi: với mỗi ví dụ, nếu đầu ra y sai, mọi trọng số đều dịch chuyển một lượng bằng tốc độ học × (đích − y) × đầu vào:</p>
      ${code(["w = [0.0, 0.0]; b = 0.0; lr = 0.1", "for x, t in data:", "    y = 1 if w[0]*x[0] + w[1]*x[1] + b > 0 else 0", "    w[0] += lr * (t - y) * x[0]", "    w[1] += lr * (t - y) * x[1]", "    b    += lr * (t - y)"])}
      <p>Học phép AND từ các trọng số bằng 0, lỗi đầu tiên là (1, 1), cho ra 0: mọi trọng số đều tăng thêm 0.1. Sau ${Pe.updates} lần cập nhật qua ${Pe.epochs} lượt duyệt, w = (${Pe.w.join(', ')}) và b = ${mn(Pe.b)} phân loại đúng cả bốn trường hợp: chỉ (1, 1) cho tổng dương, ${f1(Pe.w[0] + Pe.w[1] + Pe.b)}.</p>
      <p>Một perceptron đơn chỉ có thể tách các lớp bằng một đường thẳng. XOR (bằng 1 khi đúng một đầu vào là 1) không thể tách như vậy; nó cần một lớp ẩn.</p>
    `,
    cam: { target: [ST.perc, 0.3, 0], az: -8, el: 6, dist: 24 }, lit: 'pline', look: {}, scene: 'perc',
    fig: "Một ranh giới bị dịch chuyển bởi các lỗi",
  },
  {
    kicker: "A4.3 · IB Khoa học máy tính HL", title: "Mạng nơ-ron", sub: "các lớp, trọng số và hàm kích hoạt",
    body: `
      <p class="lede">Một <b>mạng nơ-ron</b> xếp chồng các nơ-ron thành lớp: một <b>lớp đầu vào</b>, một hay nhiều <b>lớp ẩn</b>, và một <b>lớp đầu ra</b>. Mỗi nơ-ron tính z = Σ wᵢxᵢ + b rồi cho nó đi qua một <b>hàm kích hoạt</b>.</p>
      <p>Các hàm kích hoạt thêm những chỗ uốn cong giúp mạng khớp được các đường cong: <b>ReLU</b>(z) = max(0, z) ở các lớp ẩn; <b>sigmoid</b> σ(z) = 1 ÷ (1 + e<sup>−z</sup>) nén đầu ra vào khoảng 0–1, được đọc như một xác suất. Nếu không có chúng, bao nhiêu lớp cũng gộp lại thành một đường thẳng.</p>
      <p>Lượt lan truyền thuận với đầu vào (${N.x.join(', ')}):</p>
      <ul><li>Ẩn 1: ${N.W1[0][0]} × ${N.x[0]} + ${N.W1[0][1]} × ${N.x[1]} + ${N.b1[0]} = ${N.z1[0]}; ReLU cho ${N.h[0]}.</li>
        <li>Ẩn 2: ${mn(N.W1[1][0])} × ${N.x[0]} + ${N.W1[1][1]} × ${N.x[1]} + ${N.b1[1]} = ${mn(N.z1[1])}; ReLU cho ${N.h[1]}: nó im lặng.</li>
        <li>Đầu ra: ${N.W2[0]} × ${N.h[0]} + (${mn(N.W2[1])}) × ${N.h[1]} + (${mn(N.b2)}) = ${N.z2}; σ(${N.z2}) = <b>${f3(N.y)}</b>.</li></ul>
      <p>Mạng này có ${2 * 2 + 2 + 2 + 1} tham số (6 trọng số, 3 độ lệch). Các mạng lớn có hàng tỉ tham số; học “sâu” nghĩa là có nhiều lớp ẩn.</p>
    `,
    cam: { target: [ST.net, -0.2, 0], az: -8, el: 6, dist: 30 }, lit: 'nlinks', look: {}, scene: 'net',
    fig: "Lượt truyền tiến, tính bằng tay",
  },
  {
    kicker: "A4.3 · IB Khoa học máy tính HL", title: "Hạ gradient và lan truyền ngược", sub: "một mạng học như thế nào",
    body: `
      <p class="lede">Huấn luyện nghĩa là chọn các trọng số làm cho <b>mất mát</b> (loss, sai số trên dữ liệu huấn luyện) nhỏ. <b>Hạ gradient</b> làm điều đó từng bước: tính độ dốc của mất mát theo mỗi trọng số, rồi dịch trọng số một chút xuống dốc.</p>
      <p>Một trọng số, mất mát L(w) = (w − 3)² + 1, độ dốc 2(w − 3), tốc độ học ${G.lr}, bắt đầu tại w = ${mn(G.w0)}:</p>
      ${tbl(['step', ...G.ws.map((_, i) => i)], [['w', ...G.ws.map(mn)], ['loss', ...G.Ls]])}
      <p>Bước đầu: độ dốc 2(−1 − 3) = −8, nên w = −1 − ${G.lr} × (−8) = ${G.ws[1]}. Các bước nhỏ dần khi độ dốc phẳng ra gần cực tiểu. Tốc độ quá lớn sẽ vọt qua: với 1.1, w đi ${G.big.map(mn).join(' → ')} và phân kì.</p>
      <p><b>Lan truyền ngược</b> (backpropagation) tìm độ dốc cho mọi trọng số trong mạng cùng một lúc. Sau một lượt lan truyền thuận, sai số đầu ra được truyền ngược từng lớp một; quy tắc dây chuyền biến nó thành phần “lỗi” của mỗi trọng số, và mọi trọng số đều đi một bước hạ gradient. Lặp lại qua nhiều <b>epoch</b> của dữ liệu huấn luyện sẽ làm giảm mất mát.</p>
    `,
    cam: { target: [ST.gd, 0.2, 0], az: -8, el: 6, dist: 25 }, lit: 'gball', look: {}, scene: 'gd',
    fig: "Các bước đi xuống theo một đường cong mất mát",
  },
  {
    kicker: "A4.3 · IB Khoa học máy tính HL", title: "Mạng nơ-ron tích chập", sub: "các bộ lọc tìm ra đặc trưng trong ảnh",
    body: `
      <p class="lede">Một bức ảnh có hàng triệu điểm ảnh; nối mỗi điểm với mọi nơ-ron sẽ cần hàng tỉ trọng số. Thay vào đó, một <b>mạng nơ-ron tích chập</b> (CNN) trượt các bộ lọc nhỏ (<b>hạt nhân</b>, kernel) khắp bức ảnh, dùng lại cùng vài trọng số ở mọi nơi.</p>
      <p>Hạt nhân 3 × 3 trong hình có −1 ở cột trái và +1 ở cột phải: nó phản ứng ở nơi ảnh sáng dần từ trái sang phải, tức một cạnh đứng. Trên cửa sổ đầu tiên, tổng là ${Cn.fm[0][0]} (điểm ảnh khác 0 duy nhất, một số 1, nằm dưới một số +1); lệch sang phải một cột, nó nằm vắt qua cạnh và cho ${Cn.fm[0][1]}.</p>
      <ul><li><b>Tích chập</b>: 16 vị trí cửa sổ cho một <b>bản đồ đặc trưng</b> 4 × 4, rồi ReLU.</li>
        <li><b>Gộp</b> (pooling): gộp cực đại 2 × 2 giữ giá trị lớn nhất của mỗi khối (${Cn.pool.flat().join(', ')}), làm bản đồ nhỏ lại và chịu được những dịch chuyển nhỏ.</li>
        <li><b>Các lớp kết nối đầy đủ</b> ở cuối biến các bản đồ đặc trưng cuối cùng thành điểm số cho từng lớp.</li></ul>
      <p>Các hạt nhân không được thiết kế bằng tay: chúng là các trọng số, được học bằng lan truyền ngược. Các lớp đầu học các cạnh, các lớp sau kết hợp chúng thành hình dạng và vật thể. CNN làm nền tảng cho nhận dạng ảnh, chụp chiếu y khoa và khả năng nhận thức của xe tự lái.</p>
    `,
    cam: { target: [ST.cnn - 0.8, 0.0, 0], az: -8, el: 6, dist: 29 }, lit: 'cker', look: {}, scene: 'cnn',
    fig: "Một cạnh được tìm ra bởi một nhân",
  },
  {
    kicker: "A4.3 · IB Khoa học máy tính HL", title: "Học tăng cường", sub: "tác tử, phần thưởng, chính sách",
    body: `
      <p class="lede">Trong <b>học tăng cường</b>, một <b>tác tử</b> hành động trong một <b>môi trường</b>, di chuyển giữa các <b>trạng thái</b> và nhận các <b>phần thưởng</b>. Không ai đưa đáp án đúng; tác tử học một <b>chính sách</b> (hành động nào cần chọn ở mỗi trạng thái) để kiếm được nhiều phần thưởng nhất theo thời gian.</p>
      <p><b>Q-learning</b> giữ một bảng Q(s, a): phần thưởng kì vọng trong tương lai của hành động a ở trạng thái s. Sau mỗi bước, nó nhích mục tương ứng về phía phần thưởng cộng giá trị tốt nhất đã chiết khấu của trạng thái kế tiếp:</p>
      ${code(["Q[s][a] += alpha * (r + gamma * max(Q[s2]) - Q[s][a])"])}
      <p>Ở đây α = ${Q.a}, γ = ${Q.g}, và đến ô ${Q.goal} được thưởng ${Q.r}. Lượt 1: Q(2, right) = 0 + ${Q.a} × (${Q.r} − 0) = ${f2(Q.hist[0].Q[2][1])}. Lượt 2: Q(1, right) = ${Q.a} × (0 + ${Q.g} × ${f2(Q.hist[0].Q[2][1])}) = ${f2(Q.hist[1].Q[1][1])}. Giá trị lan ngược một ô mỗi lượt; sau ${Q.episodes} lượt, Q(·, right) = ${Q.hist[Q.episodes - 1].Q.slice(0, Q.goal).map(q => f2(q[1])).join(', ')}.</p>
      <p>Chính sách tham lam chọn Q lớn hơn ở mỗi trạng thái: sang phải, ở mọi nơi. Các tác tử thực tế cân bằng giữa <b>khám phá</b> (thử các hành động) và <b>khai thác</b> (dùng điều đã biết), chẳng hạn bằng cách hành động ngẫu nhiên trong một tỉ lệ ε của thời gian.</p>
    `,
    cam: { target: [ST.rl, 0.4, 0], az: -8, el: 6, dist: 31 }, lit: 'rlq', look: {}, scene: 'rl',
    fig: "Giá trị lan ngược từ phần thưởng",
  },
  {
    kicker: "A4.3 · IB Khoa học máy tính HL", title: "Thuật toán di truyền", sub: "tìm kiếm bằng chọn lọc, lai ghép và đột biến",
    body: `
      <p class="lede">Một <b>thuật toán di truyền</b> tìm một lời giải tốt bằng cách mô phỏng quá trình tiến hóa. Các lời giải ứng viên được mã hóa (ở đây là chuỗi ${Ga.bits} bit) và được chấm điểm bằng một <b>hàm thích nghi</b> (ở đây đơn giản là số chữ số 1, tốt nhất là ${Ga.bits}).</p>
      <ol><li><b>Chọn lọc</b>: các cá thể thích nghi hơn có nhiều khả năng trở thành bố mẹ hơn (ở đây là cá thể tốt hơn trong hai cá thể được chọn ngẫu nhiên).</li>
        <li><b>Lai ghép</b>: đứa con lấy phần đầu của một bố mẹ và phần cuối của người kia. ${bits(Ga.ex.p1)} và ${bits(Ga.ex.p2)} cắt sau bit ${Ga.ex.cut} cho ${bits(Ga.ex.child)}.</li>
        <li><b>Đột biến</b>: mỗi bit đảo giá trị với một xác suất nhỏ (1 trên ${Ga.bits}), thêm sự đa dạng. Ở đây các bit ${Ga.ex.flips.map(i => i + 1).join(' and ')} bị đảo: ${bits(Ga.ex.mut)}, độ thích nghi ${Ga.fit(Ga.ex.mut)}.</li>
        <li>Lặp lại với <b>thế hệ</b> mới; cá thể tốt nhất được giữ lại (elitism).</li></ol>
      ${tbl(['generation', ...Ga.best.map((_, i) => i + 1)], [['best', ...Ga.best], ['mean', ...Ga.mean.map(f2)]])}
      <p>Thuật toán di truyền phù hợp với các bài toán có không gian tìm kiếm khổng lồ và không có độ dốc để lần theo (thời khóa biểu, lộ trình, thiết kế). Chúng cho ra những đáp án tốt, không đảm bảo là tốt nhất, và phụ thuộc vào một hàm thích nghi được chọn kĩ.</p>
    `,
    cam: { target: [ST.ga - 0.4, 0.2, 0], az: -8, el: 6, dist: 25 }, lit: 'gpop', look: {}, scene: 'ga',
    fig: "Một quần thể đang tiến hóa",
  },
];

const n = (s, k) => M.U(s, k);
export const PLATES = {
  tnodes: { text: "Nơ-ron: mỗi nơ-ron cộng các đầu vào có trọng số của nó rồi áp dụng một hàm kích hoạt.", facts: () => [['layers', '2 – 2 – 1']] },
  tlinks: { text: "Kết nối: mỗi kết nối nhân giá trị nó mang với trọng số của nó.", facts: () => [['weights', 6], ['biases', 3]] },
  craw: { text: "Các hàng khảo sát như lúc nhập, trước và sau khi làm sạch.", facts: () => [['raw', M.RAW.length], ['kept', C.out.length], ['corrected', C.fixed]] },
  crules: { text: "Các quy tắc làm sạch, áp dụng theo thứ tự.", facts: () => [['duplicates', 1], ['units', 1], ['impossible', 1], ['missing', 1]] },
  sraw: { text: "Chiều cao tính bằng centimet.", facts: () => [['min', S.min], ['max', S.max], ['mean', f2(S.mean)]] },
  smm: { text: "Min–max: (x − min) ÷ (max − min).", facts: () => C.out.map((r, i) => [r.name, f3(S.mm[i])]) },
  sz: { text: "z-score: (x − trung bình) ÷ σ.", facts: () => C.out.map((r, i) => [r.name, mn(f2(S.z[i]))]) },
  ppts: { text: "Tám điểm với hai đặc trưng tương quan.", facts: () => [['mean', `(${f2(P.mx)}, ${f2(P.my)})`]] },
  paxis: { text: "Thành phần chính thứ nhất: hướng có phương sai lớn nhất.", facts: () => [['angle', `${f1(P.deg)}°`], ["phương sai được giữ lại", pc(P.kept)]] },
  pproj: { text: "Mỗi điểm được thay bằng một con số: vị trí của nó dọc theo trục.", facts: () => P.score.slice(0, 4).map((v, i) => [`point ${i + 1}`, mn(f2(v))]) },
  rpts: { text: "Số giờ luyện tập và điểm kiểm tra.", facts: () => [['students', R.x.length], ["điểm trung bình", f2(R.my)]] },
  rline: { text: "Đường bình phương tối thiểu.", facts: () => [['intercept', f2(R.a)], ['slope', f3(R.b)]] },
  rres: { text: "Phần dư (đỏ) so với độ lệch so với trung bình (xanh lam).", facts: () => [["SS res", f2(R.ssr)], ["SS tot", f2(R.sst)], ['r²', f3(R.r2)]] },
  kpts: { text: "Các khách hàng huấn luyện, được co giãn về 0–1 trên mỗi đặc trưng.", facts: () => K.train.map((t, i) => [K.names[i], `${t[0]}, ${money(t[1])}`]) },
  kq: { text: "Khách hàng cần phân loại.", facts: () => [['age', K.q[0]], ['income', money(K.q[1])]] },
  knear: { text: "Láng giềng gần nhất quyết định (k = 1).", facts: s => { const m = M.knnAt(n(s, 'knn')); return [['features', m.s > 0.5 ? 'scaled' : 'raw'], ['nearest', K.names[m.near]]]; } },
  troot: { text: "Câu hỏi có độ tạp Gini có trọng số thấp nhất.", facts: () => [["Gini ở gốc", f2(T.root)], ["sau khi chia", f3(sp[T.best].w)]] },
  tleaves: { text: "Các lá: mỗi lá dự đoán lớp chiếm đa số của nó.", facts: () => [['yes', T.leafY ? 'pass' : 'fail'], ['no', T.leafN ? 'pass' : 'fail'], ['right', `${T.right}/${T.rows.length}`]] },
  trows: { text: "Các học sinh huấn luyện, được dẫn xuống cây.", facts: () => [['passed', T.pass], ['failed', T.rows.length - T.pass]] },
  kmpts: { text: "Các điểm không nhãn, được tô màu theo tâm cụm gần nhất của chúng.", facts: () => [['points', Km.pts.length]] },
  kmcent: { text: "Các tâm cụm: mỗi tâm dời đến trung bình các điểm của nó.", facts: s => { const t = Km.it[Math.min(Km.n - 1, M.kmAt(n(s, 'kmeans')).k + 1)]; return t.c.map((c, k) => [`centroid ${k + 1}`, `(${c.map(f2).join(', ')})`]); } },
  cmcells: { text: "Lớp thực tế theo lớp dự đoán.", facts: () => [['accuracy', pc(Cm.acc)], ['precision', pc(Cm.prec)], ['recall', pc(Cm.rec)]] },
  cmpeople: { text: "Những người được xét nghiệm: màu đỏ là người mắc bệnh.", facts: () => [['tested', Cm.n], ['positive', Cm.pos]] },
  ppoints: { text: "Bốn ví dụ AND.", facts: () => Pe.data.map(d => [`(${d[0]}, ${d[1]})`, d[2]]) },
  pline: { text: "Nơi w1·x1 + w2·x2 + b = 0.", facts: s => { const h = Pe.hist[M.percAt(n(s, 'perc')).k]; return [['w1', f1(h.w[0])], ['w2', f1(h.w[1])], ['b', mn(f1(h.b))]]; } },
  nnodes: { text: "Các nơ-ron và giá trị của chúng với đầu vào (1, 2).", facts: () => [['hidden', N.h.join(', ')], ['output', f3(N.y)]] },
  nlinks: { text: "Trọng số của mỗi kết nối.", facts: () => [["đầu vào → lớp ẩn", N.W1.flat().map(mn).join(', ')], ["lớp ẩn → đầu ra", N.W2.map(mn).join(', ')]] },
  gcurve: { text: "Mất mát cho mỗi giá trị của trọng số.", facts: () => [['minimum', "w = 3, L = 1"]] },
  gball: { text: "Trọng số hiện tại, đang đi xuống dốc.", facts: s => { const k = M.gdAt(n(s, 'gd')).k; return [['w', mn(G.ws[k])], ['loss', G.Ls[k]]]; } },
  cimg: { text: "Một ảnh xám 6 × 6: giá trị thấp thì tối, cao thì sáng.", facts: () => [['pixels', 36]] },
  cker: { text: "Hạt nhân: nhân 9 điểm ảnh bên dưới nó với các trọng số của nó rồi cộng lại.", facts: () => [['weights', "−1 0 +1 trong mỗi hàng"]] },
  cfm: { text: "Bản đồ đặc trưng: lớn ở nơi có cạnh.", facts: () => [['size', '4 × 4'], ['largest', Math.max(...Cn.fm.flat())]] },
  cpool: { text: "Gộp cực đại 2 × 2.", facts: () => [['values', Cn.pool.flat().join(', ')]] },
  rlcells: { text: "Hành lang: các trạng thái 0 đến 3.", facts: () => [["phần thưởng tại đích", Q.r]] },
  rlagent: { text: "Tác tử, đang khám phá bằng cách đi sang phải.", facts: s => [['episode', M.rlAt(n(s, 'rl')).e + 1]] },
  rlq: { text: "Q(s, phải) đã học cho đến nay.", facts: s => M.qAfter(M.rlAt(n(s, 'rl')).k).slice(0, Q.goal).map((v, i) => [`Q(${i}, right)`, f2(v)]) },
  gpop: { text: "Quần thể: mỗi hàng là một chuỗi bit ứng viên.", facts: s => { const g = M.gaAt(n(s, 'ga')).g; return [['generation', g + 1], ['best', Ga.best[g]]]; } },
  gfit: { text: "Độ thích nghi: số bit 1.", facts: s => { const g = M.gaAt(n(s, 'ga')).g; return [['mean', f2(Ga.mean[g])]]; } },
};
