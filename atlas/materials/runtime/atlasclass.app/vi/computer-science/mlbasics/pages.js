// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const f1 = v => v.toFixed(1), f2 = v => v.toFixed(2), f3 = v => v.toFixed(3), pc = v => `${Math.round(v * 100)}%`, n0 = v => Math.round(v).toLocaleString('en-US');
const K = M.KNN, R = M.REG, F = M.FIT, C = M.CLU, RL = M.RL, H = M.HW, Bi = M.BIAS, Co = M.COST;
const pt = p => `(${f1(p[0])}, ${f1(p[1])})`;

export const PAGES = [
  {
    kicker: "Chương 11 · IB Khoa học máy tính", title: "Học máy", sub: "các chương trình học từ ví dụ",
    body: `
      <p class="lede">Một mô hình học máy không được cho biết quy tắc. Nó được xem các ví dụ, rồi tìm ra một quy tắc đủ khớp với chúng để dùng cho những ví dụ nó chưa từng thấy.</p>
      <p>Hình đo ${M.ALL.length} quả giả định: chiều rộng và chiều cao tính bằng centimet, táo màu đỏ, lê màu xanh lam. Một đường thẳng bắt đầu như một phỏng đoán rồi xoay cho đến khi tách được hai loại. Đường đó chính là mô hình; một quả mới được phân loại theo phía mà nó rơi vào.</p>
      <p>Chương này dành cho IB Computer Science A4.1, kiến thức cơ bản về học máy (các kiểu học, cách huấn luyện và kiểm tra một mô hình, và phần cứng nó cần), và A4.4, đạo đức của học máy. Chương HL tiếp theo sẽ phân tích các thuật toán.</p>
    `,
    cam: { target: [ST.title, 0.2, 0], az: -8, el: 6, dist: 28 }, lit: 'tbound', look: {}, scene: 'title',
    fig: "Một ranh giới được học từ các ví dụ",
  },
  {
    kicker: "A4.1 · IB Khoa học máy tính", title: "Quy tắc, hay ví dụ?", sub: "học máy là gì",
    body: `
      <p class="lede"><b>Học máy</b> (machine learning, ML) là một nhánh của trí tuệ nhân tạo, trong đó một chương trình ngày càng làm tốt một nhiệm vụ nhờ kinh nghiệm: nó xây dựng một <b>mô hình</b> từ dữ liệu thay vì làm theo các quy tắc do lập trình viên viết.</p>
      <p>Hàng trên của hình là một chương trình truyền thống. Một người viết quy tắc, chẳng hạn “chiều cao &gt; ${M.RULE.h} cm → lê”, và chương trình áp dụng nó vào dữ liệu để cho ra đáp án. Hàng dưới đảo ngược luồng này: dữ liệu <i>và</i> đáp án của nó đi vào một thuật toán học, và thứ đi ra là quy tắc, tức mô hình.</p>
      <p>ML phù hợp với những bài toán mà quy tắc quá phức tạp hoặc quá hay thay đổi để viết tay: nhận diện khuôn mặt hay giọng nói, lọc thư rác, gợi ý video, phát hiện gian lận, dịch văn bản. Nó không phù hợp khi quy tắc đã biết và phải chính xác tuyệt đối (tính thuế), khi dữ liệu khan hiếm, hoặc khi mọi quyết định đều phải được giải thích đầy đủ.</p>
      <p>Một mô hình học các <b>mẫu hình</b>, không phải sự hiểu biết. Nó chỉ tốt bằng dữ liệu mà nó đã học, và có thể sai một cách tự tin ở những trường hợp không giống các ví dụ của nó.</p>
    `,
    cam: { target: [ST.rules, 0.0, 0], az: -8, el: 6, dist: 33 }, lit: 'learning', look: {}, scene: 'rules',
    fig: "Hai cách để có một quy tắc",
  },
  {
    kicker: "A4.1 · IB Khoa học máy tính", title: "Đặc trưng và nhãn", sub: "biến mọi thứ thành con số",
    body: `
      <p class="lede">Mỗi ví dụ được mô tả bằng các <b>đặc trưng</b> (feature; còn gọi là thuộc tính hay đầu vào): những tính chất đo được mà mô hình có thể dùng. Ở đây có hai đặc trưng, chiều rộng và chiều cao, nên mỗi quả là một điểm trong <b>không gian đặc trưng</b> hai chiều.</p>
      <p><b>Nhãn</b> (label; còn gọi là đích, đầu ra) là đáp án cần học: táo hoặc lê. Một tập dữ liệu có các ví dụ mang nhãn là dữ liệu <b>có nhãn</b>.</p>
      <p>Hình lấy ${M.SHOW.length} hàng của bảng và vẽ mỗi hàng thành một điểm, tô màu theo nhãn. Quy luật đã hiện ra: táo rộng hơn và thấp hơn, lê hẹp hơn và cao hơn.</p>
      <p>Chọn đặc trưng quan trọng không kém chọn thuật toán. Màu sắc sẽ giúp phân biệt táo với lê; ngày hái quả thì không. Các hệ thống thực tế có nhiều đặc trưng hơn hẳn: một ảnh màu 100 × 100 điểm ảnh có 100 × 100 × 3 = ${n0(100 * 100 * 3)} đặc trưng, mỗi giá trị màu một đặc trưng.</p>
    `,
    cam: { target: [ST.features - 0.7, 0.3, 0], az: -8, el: 6, dist: 34 }, lit: 'fpoints', look: {}, scene: 'features',
    fig: "Các hàng trở thành các điểm",
  },
  {
    kicker: "A4.1 · IB Khoa học máy tính", title: "Huấn luyện và kiểm tra", sub: "đừng bao giờ chấm điểm một mô hình bằng chính bài tập của nó",
    body: `
      <p class="lede">Dữ liệu được chia ra. <b>Tập huấn luyện</b> dùng để xây dựng mô hình; <b>tập kiểm tra</b> được giữ lại và chỉ dùng một lần, ở cuối, để đo mô hình làm tốt đến đâu trên dữ liệu nó chưa từng thấy.</p>
      <p>Hình giữ ${M.SPLIT.train} quả để huấn luyện và để riêng ${M.SPLIT.test} (${pc(M.SPLIT.share)}) cho việc kiểm tra; tỉ lệ huấn luyện 70–80% là phổ biến. Mô hình, đường nằm giữa quả táo trung bình và quả lê trung bình, chỉ được xây dựng từ tập huấn luyện.</p>
      <p>Trên tập huấn luyện, nó đúng ${M.TRAIN_OK} trên ${M.TRAIN.length} lần. Trên tập kiểm tra, nó đúng ${M.TEST_OK} trên ${M.TEST.length}, tức ${pc(M.TEST_OK / M.TEST.length)}: ${pt(M.TEST[M.TEST_WRONG[0]])} ${M.LABEL[M.TEST[M.TEST_WRONG[0]][2]]} nằm sai phía. Điểm kiểm tra mới là điểm trung thực, ước lượng mô hình sẽ làm tốt đến đâu khi sử dụng.</p>
      <p>Kiểm tra trên dữ liệu huấn luyện làm mô hình trông tốt hơn thực tế: nó có thể đã thuộc lòng các ví dụ đó. Nhiều dự án còn giữ một <b>tập kiểm định</b> thứ ba, dùng để tinh chỉnh các thiết lập (như <i>k</i> ở trang sau) mà không động đến tập kiểm tra.</p>
    `,
    cam: { target: [ST.split + 0.8, 0.3, 0], az: -8, el: 6, dist: 30 }, lit: 'stest', look: {}, scene: 'split',
    fig: "Một tập kiểm tra được giữ riêng",
  },
  {
    kicker: "A4.1 · IB Khoa học máy tính", title: "Học có giám sát: phân loại", sub: "k láng giềng gần nhất",
    body: `
      <p class="lede">Trong <b>học có giám sát</b> (supervised learning), mô hình học từ các ví dụ có nhãn. Khi nhãn là một loại (táo hay lê, thư rác hay không) thì nhiệm vụ là <b>phân loại</b>.</p>
      <p>Một bộ phân loại đơn giản là <b>k láng giềng gần nhất</b> (k-NN). Để phân loại một ví dụ mới, hãy tìm <i>k</i> ví dụ huấn luyện gần nó nhất trong không gian đặc trưng rồi bỏ phiếu. Quả mới trong hình có kích thước ${K.q[0]} × ${K.q[1]} cm. Khoảng cách từ nó đến các láng giềng gần nhất, theo Pythagoras (√(Δwidth² + Δheight²)):</p>
      <table class="data"><tr><th>láng giềng</th><th>kích thước</th><th>nhãn</th><th>khoảng cách</th></tr>${K.d.slice(0, 5).map((n, j) => `<tr><td>${j + 1}</td><td>${pt(M.TRAIN[n.i])}</td><td>${M.LABEL[n.c]}</td><td>${f2(n.d)}</td></tr>`).join('')}</table>
      <p>Với <i>k</i> = ${K.k}, phiếu bầu là ${K.vote.v[0]} táo so với ${K.vote.v[1]} lê: <b>${M.LABEL[K.vote.win]}</b>. Đáp án phụ thuộc vào <i>k</i>: với <i>k</i> = 1 là ${M.LABEL[K.v1.win]}, với <i>k</i> = 5 là ${M.LABEL[K.v5.win]} (${K.v5.v[0]} so với ${K.v5.v[1]}). Một <i>k</i> lẻ tránh được hòa phiếu giữa hai lớp; chọn nó cho tốt là một phần của việc xây dựng mô hình.</p>
      <p>k-NN không làm gì khi huấn luyện, nó chỉ giữ lại dữ liệu, và dồn mọi công việc vào lúc được hỏi: mỗi lần dự đoán đều phải đo khoảng cách đến mọi ví dụ huấn luyện.</p>
    `,
    cam: { target: [ST.knn, 0.3, 0], az: -8, el: 6, dist: 28 }, lit: 'kneigh', look: {}, scene: 'knn',
    fig: "Ba láng giềng bỏ phiếu",
  },
  {
    kicker: "A4.1 · IB Khoa học máy tính", title: "Học có giám sát: dự đoán một con số", sub: "hồi quy tuyến tính",
    body: `
      <p class="lede">Khi nhãn là một con số (giá cả, nhiệt độ, điểm số) thì nhiệm vụ là <b>hồi quy</b>. Mô hình đơn giản nhất là một đường thẳng, <i>ŷ</i> = <i>a</i> + <i>bx</i>.</p>
      <p>Hình có ${R.x.length} học sinh giả định: số giờ học và điểm kiểm tra. Đường thẳng bắt đầu nằm ngang rồi xoay đến hệ số góc làm cho tổng sai số bình phương, tức tổng bình phương các khoảng cách thẳng đứng (phần dư) giữa mỗi điểm và đường thẳng, nhỏ nhất có thể. Đó là phương pháp <b>bình phương tối thiểu</b>:</p>
      <p><i>b</i> = Σ(<i>x</i> − <i>x̄</i>)(<i>y</i> − <i>ȳ</i>) ÷ Σ(<i>x</i> − <i>x̄</i>)² = ${f3(R.b)}, và <i>a</i> = <i>ȳ</i> − <i>b</i><i>x̄</i> = ${f2(R.my)} − ${f3(R.b)} × ${f3(R.mx)} = ${f2(R.a)}.</p>
      <p>Vậy điểm ≈ ${f1(R.a)} + ${f2(R.b)} × số giờ: mỗi giờ học thêm đi kèm khoảng ${f1(R.b)} điểm nữa. Sai số bình phương giảm từ ${f1(M.sseOf(0))} với đường nằm ngang xuống ${f1(R.sse)}. Với một học sinh học ${R.at} giờ, mô hình dự đoán ${f1(R.pred)}.</p>
      <p>Hệ số tương quan là <i>r</i> = ${f3(R.r)}, nên <i>r</i>² = ${f3(R.r2)}: ${pc(R.r2)} sự biến thiên của điểm đi cùng với số giờ. Dự đoán xa ngoài phạm vi dữ liệu (20 giờ cho ${f1(R.f(20))}, hơn 100) là <b>ngoại suy</b>, và không đáng tin.</p>
    `,
    cam: { target: [ST.regress, 0.0, 0], az: -8, el: 6, dist: 29 }, lit: 'rline', look: {}, scene: 'regress',
    fig: "Một đường thẳng khớp nhất",
  },
  {
    kicker: "A4.1 · IB Khoa học máy tính", title: "Dưới khớp và quá khớp", sub: "quá đơn giản, quá linh hoạt, vừa đủ",
    body: `
      <p class="lede">Một mô hình nên nắm bắt quy luật trong dữ liệu, không phải nhiễu của nó. Hình khớp các đường cong với ba mức linh hoạt vào cùng ${F.train.length} điểm huấn luyện (màu xanh lam), rồi kiểm tra từng đường trên ${F.test.length} điểm kiểm tra mà nó chưa từng thấy (các vòng tròn).</p>
      <table class="data"><tr><th>mô hình</th><th>sai số huấn luyện</th><th>sai số kiểm tra</th><th></th></tr>${F.models.map((m, k) => `<tr><td>bậc ${m.d}</td><td>${f3(m.train)}</td><td>${f3(m.test)}</td><td>${F.names[k]}</td></tr>`).join('')}</table>
      <p>(Sai số là sai số bình phương trung bình.) Đường thẳng bị <b>chưa khớp</b> (underfit): quá đơn giản so với đường cong, nên kém trên cả hai tập. Đa thức bậc ${F.degs[2]} đi qua mọi điểm huấn luyện, sai số huấn luyện ${f3(F.models[2].train)}, nhưng dao động dữ dội giữa các điểm: nó đã học thuộc nhiễu, và sai số kiểm tra của nó gấp ${f1(F.models[2].test / F.models[1].test)} lần của đường bậc 3. Đó là <b>quá khớp</b> (overfitting).</p>
      <p>Dấu hiệu của quá khớp là sai số huấn luyện thấp hơn nhiều so với sai số kiểm tra. Cách khắc phục: thêm dữ liệu huấn luyện, dùng mô hình đơn giản hơn hoặc ít đặc trưng hơn, dừng huấn luyện sớm hơn, hoặc dùng điều chuẩn (phạt độ phức tạp). Chưa khớp thì sửa theo hướng ngược lại: thêm đặc trưng hoặc dùng mô hình linh hoạt hơn.</p>
    `,
    cam: { target: [ST.fit, 0.1, 0], az: -8, el: 6, dist: 30 }, lit: 'fcurve', look: {}, scene: 'fit',
    fig: "Ba cách khớp với cùng các điểm",
  },
  {
    kicker: "A4.1 · IB Khoa học máy tính", title: "Học không giám sát", sub: "tìm cấu trúc mà không có đáp án",
    body: `
      <p class="lede">Trong <b>học không giám sát</b> (unsupervised learning), dữ liệu không có nhãn. Mô hình tự tìm cấu trúc: các nhóm ví dụ giống nhau (<b>phân cụm</b>), các món thường xuất hiện cùng nhau (<b>luật kết hợp</b>, như “khách mua món này cũng mua món kia”), hoặc các ví dụ bất thường (<b>phát hiện bất thường</b>).</p>
      <p>Hình lấy ${M.TRAIN.length} quả huấn luyện, giấu nhãn đi, và chạy <b>phân cụm k-means</b> với <i>k</i> = 2. Nó tìm ra hai cụm gồm ${C.size[0]} và ${C.size[1]} quả, có tâm tại ${pt(C.c[0])} và ${pt(C.c[1])}. Chúng trùng với nhãn bị giấu ở ${C.agree} trên ${M.TRAIN.length} quả: thuật toán đã tự khám phá lại táo và lê mà không được cho biết chúng tồn tại.</p>
      <p>Tuy vậy nó không thể gọi tên chúng. “Cụm 1” chỉ là một nhóm; một người quyết định rằng nó nghĩa là “táo”. Và với dữ liệu thật, các nhóm hiếm khi rõ ràng đến vậy: người mua sắm, tài liệu hay gene có thể tạo thành những cụm không ai ngờ tới, và đó chính là điểm hay.</p>
      <p>Dữ liệu không nhãn thì rẻ và dồi dào; gán nhãn thì chậm và tốn kém. Nhiều hệ thống dùng cả hai: <b>học bán giám sát</b> huấn luyện trên một ít ví dụ có nhãn và nhiều ví dụ không nhãn.</p>
    `,
    cam: { target: [ST.cluster, 0.3, 0], az: -8, el: 6, dist: 28 }, lit: 'cpoints', look: {}, scene: 'cluster',
    fig: "Các nhóm được tìm ra mà không cần nhãn",
  },
  {
    kicker: "A4.1 · IB Khoa học máy tính", title: "Học tăng cường, học sâu và học chuyển giao", sub: "học bằng cách làm, theo từng lớp, và bằng cách tái sử dụng",
    body: `
      <p class="lede">Trong <b>học tăng cường</b> (reinforcement learning, RL), một <b>tác tử</b> hành động trong một <b>môi trường</b>. Sau mỗi hành động, nó nhận được một <b>trạng thái</b> mới và một <b>phần thưởng</b>, và nó học một <b>chính sách</b>, tức hành động nào cần chọn ở mỗi trạng thái, sao cho tổng phần thưởng theo thời gian là lớn nhất.</p>
      <p>Tác tử trong hình đi dọc một hành lang gồm ${RL.cells} trạng thái; chỉ đích mới có thưởng, +${RL.reward}. Sau mỗi bước, nó cập nhật ước lượng giá trị của trạng thái vừa rời: <i>V</i> ← phần thưởng + ${RL.gamma} × <i>V</i>(trạng thái kế tiếp), trong đó ${RL.gamma} là <b>hệ số chiết khấu</b> (phần thưởng nhận muộn hơn một bước chỉ có giá trị bằng ${pc(RL.gamma)} lần). Mỗi lượt chơi (episode), giá trị lan ngược thêm một trạng thái: sau ${RL.episodes} lượt, các giá trị là ${RL.final.slice(0, -1).map(f2).join(', ')}. Đi theo các giá trị tăng dần chính là chính sách.</p>
      <p>RL huấn luyện các chương trình chơi trò chơi, robot và hệ thống gợi ý. Mâu thuẫn trung tâm của nó là <b>khám phá so với khai thác</b>: thử hành động mới để học thêm, hay dùng điều đã hiệu quả.</p>
      <p><b>Học sâu</b> dùng các mạng nơ-ron có nhiều lớp, tự học đặc trưng của mình từ dữ liệu thô (điểm ảnh, mẫu âm thanh) thay vì để con người chọn bằng tay; nó cần tập dữ liệu lớn và nhiều tính toán. <b>Học chuyển giao</b> xuất phát từ một mô hình đã được huấn luyện cho một nhiệm vụ chung lớn rồi tinh chỉnh nó cho một nhiệm vụ cụ thể nhỏ, chẳng hạn một mạng được huấn luyện trên hàng triệu bức ảnh, được điều chỉnh để nhận ra bệnh về da từ vài nghìn ảnh.</p>
    `,
    cam: { target: [ST.rl, 0.8, 0], az: -8, el: 8, dist: 26 }, lit: 'rlvalues', look: {}, scene: 'rl',
    fig: "Giá trị lan ngược từ phần thưởng",
  },
  {
    kicker: "A4.1 · IB Khoa học máy tính", title: "Phần cứng cho học máy", sub: "nhiều phép tính nhỏ cùng một lúc",
    body: `
      <p class="lede">Huấn luyện một mô hình phần lớn là tính toán số học trên những mảng số lớn: nhân ma trận, hàng triệu hay hàng tỉ lần. Công việc chia thành nhiều phần độc lập, nên phù hợp với phần cứng làm được nhiều phần cùng lúc.</p>
      <p>Hình tính một đầu ra ${H.n} × ${H.n}, gồm ${H.cells} giá trị, mỗi giá trị ${H.n} phép nhân-cộng (${H.ops} phép tất cả). Một CPU có ${H.cpu} lõi làm ${H.cpu} giá trị mỗi bước và cần ${H.cpuSteps} bước; một GPU có ${H.gpu} lõi nhỏ làm cả ${H.cells} giá trị trong ${H.gpuSteps}. (Một lõi CPU mạnh hơn nhiều so với một lõi GPU, ở khả năng rẽ nhánh và các tác vụ đa dạng, nhưng ML hiếm khi cần đến điều đó.)</p>
      <table class="data"><tr><th>phần cứng</th><th>thế mạnh</th><th>cách dùng điển hình</th></tr>
        <tr><td>CPU</td><td>linh hoạt, một vài lõi mạnh</td><td>chuẩn bị dữ liệu, mô hình nhỏ, chạy phần còn lại của hệ thống</td></tr>
        <tr><td>GPU</td><td>hàng nghìn lõi đơn giản chạy song song</td><td>huấn luyện và chạy mạng nơ-ron</td></tr>
        <tr><td>TPU và các bộ tăng tốc AI khác</td><td>chip được thiết kế cho phép tính ma trận</td><td>huấn luyện quy mô lớn trong các trung tâm dữ liệu</td></tr>
        <tr><td>FPGA</td><td>chip có mạch điện có thể cấu hình lại</td><td>suy luận nhanh, tiết kiệm điện, được tinh chỉnh cho một mô hình</td></tr>
        <tr><td>ASIC</td><td>chip chế tạo riêng cho một tác vụ</td><td>suy luận hiệu quả nhất trong điện thoại và thiết bị</td></tr></table>
      <p>Nơi chạy cũng quan trọng. Một chiếc laptop phù hợp để học và làm dự án nhỏ; điện toán <b>đám mây</b> cho thuê các cụm GPU và TPU cho những công việc huấn luyện lớn; các thiết bị <b>biên</b> (điện thoại, camera, ô tô) chạy mô hình đã huấn luyện ngay tại chỗ, nhanh, hoạt động ngoại tuyến và giữ dữ liệu trên thiết bị, nhưng giới hạn kích thước và mức tiêu thụ điện của mô hình.</p>
    `,
    cam: { target: [ST.hw - 0.3, 0.1, 0], az: -8, el: 6, dist: 29 }, lit: 'hwgpu', look: {}, scene: 'hw',
    fig: "Bốn lõi so với sáu mươi bốn",
  },
  {
    kicker: "A4.4 · IB Khoa học máy tính", title: "Thiên lệch và sự công bằng", sub: "mô hình học bất cứ điều gì dữ liệu của nó dạy",
    body: `
      <p class="lede">Một mô hình được huấn luyện chủ yếu trên một nhóm có thể phục vụ nhóm khác rất kém, mà không ai cố ý. Đây là <b>thiên lệch thuật toán</b>, và nguồn thông thường của nó là dữ liệu.</p>
      <p>Hình này là giả định. Một mô hình đặt một ngưỡng duy nhất trên một điểm số, được chọn sao cho đúng nhiều nhất có thể trên dữ liệu huấn luyện. Trong ${Bi.train.length} ví dụ huấn luyện, chỉ có ${Bi.B.length} (${pc(Bi.share)}) đến từ nhóm B, mà điểm số của nhóm này thấp hơn khoảng ${Bi.shift} cho cùng một kết quả. Ngưỡng tốt nhất cho toàn bộ dữ liệu là ${f2(Bi.t)}.</p>
      <p>Độ chính xác tổng thể trông ổn, ${pc(Bi.accAll)}. Nhưng nó là ${pc(Bi.accA)} với nhóm A và ${pc(Bi.accB)} với nhóm B: ${Bi.missB} trong ${Bi.posB} trường hợp dương của nhóm B nằm dưới ngưỡng. Một điểm số tổng thể duy nhất đã che giấu khoảng cách này, nên một đánh giá công bằng báo cáo độ chính xác cho từng nhóm.</p>
      <p>Thiên lệch xâm nhập qua các mẫu không đại diện, dữ liệu lịch sử ghi lại sự phân biệt đối xử trong quá khứ (tuyển dụng, cho vay, trị an), các nhãn phản ánh phán đoán của một người nào đó, và các đặc trưng thay thế cho một đặc điểm được bảo vệ (mã bưu chính thay cho sắc tộc). Cách khắc phục gồm dữ liệu mang tính đại diện hơn, kiểm tra theo từng nhóm, và để con người xem xét lại những quyết định ảnh hưởng đến cuộc sống của người khác.</p>
    `,
    cam: { target: [ST.bias + 0.2, 0.4, 0], az: -8, el: 6, dist: 31 }, lit: 'bgroupb', look: {}, scene: 'bias',
    fig: "Một ngưỡng, hai nhóm",
  },
  {
    kicker: "A4.4 · IB Khoa học máy tính", title: "Quyền riêng tư, trách nhiệm giải trình và chi phí", sub: "những câu hỏi cần đặt ra với bất kì hệ thống ML nào",
    body: `
      <p class="lede">Ngoài thiên lệch, các câu hỏi đạo đức về một hệ thống học máy đi theo nó từ dữ liệu đến các quyết định của nó.</p>
      <ul><li><b>Quyền riêng tư và sự đồng ý.</b> Dữ liệu huấn luyện thường đến từ những người chưa bao giờ đồng ý cho việc sử dụng đó. Mô hình có thể làm lộ dữ liệu cá nhân mà nó được huấn luyện, và có thể suy ra điều chưa từng được cung cấp (sức khỏe, vị trí, niềm tin) từ những điều đã có.</li>
        <li><b>An ninh.</b> Mô hình có thể bị đánh lừa bởi đầu vào bị cố ý sửa đổi, và bản thân dữ liệu lẫn mô hình có thể bị đánh cắp hoặc bị đầu độc.</li>
        <li><b>Tính minh bạch.</b> Lí do của một mạng sâu rất khó kiểm tra. Những người chịu ảnh hưởng của một quyết định (khoản vay bị từ chối, đề nghị tha tù có điều kiện bị bác) có thể có quyền được giải thích.</li>
        <li><b>Trách nhiệm giải trình.</b> Khi một mô hình sai, ai chịu trách nhiệm: nhà phát triển, công ty triển khai nó, hay người dùng? Trách nhiệm không thể giao cho phần mềm.</li>
        <li><b>Giao tiếp trực tuyến.</b> Các mô hình sinh tạo ra văn bản, hình ảnh và giọng nói giả thuyết phục ở quy mô lớn, làm lan truyền thông tin sai lệch, và các hệ thống gợi ý có thể khuếch đại nội dung cực đoan và thu hẹp những gì mọi người nhìn thấy.</li>
        <li><b>Xã hội và môi trường.</b> Tự động hóa làm thay đổi việc làm. Huấn luyện và chạy các mô hình lớn tiêu tốn rất nhiều điện và nước.</li></ul>
      <p>Hình đưa ra con số cho ý cuối cùng, tất cả đều là giả định. Huấn luyện: ${Co.gpus} GPU × ${Co.kw} kW × ${Co.hours} h = ${n0(Co.train)} kWh, khoảng ${n0(Co.trainCO2)} kg CO₂ với ${Co.co2} kg trên mỗi kWh. Trả lời ${n0(Co.perDay)} truy vấn mỗi ngày với ${Co.perQuery} kWh cho mỗi truy vấn tiêu thụ ${n0(Co.day)} kWh một ngày, nên sau ${f1(Co.cross)} ngày, suy luận đã dùng nhiều như toàn bộ lần huấn luyện, và nó không bao giờ dừng.</p>
    `,
    cam: { target: [ST.cost + 0.2, 0.1, 0], az: -8, el: 6, dist: 27 }, lit: 'cinfer', look: {}, scene: 'cost',
    fig: "Huấn luyện một lần, trả lời hằng ngày",
  },
];

export const PLATES = {
  tfruit: { text: "Các ví dụ có nhãn: mỗi quả được đo (chiều rộng, chiều cao) và gọi tên. Táo màu đỏ, lê màu xanh lam.", facts: () => [['examples', M.ALL.length], ['features', 2]] },
  tbound: { text: "Mô hình: đường nằm giữa quả táo trung bình và quả lê trung bình, vuông góc với đoạn thẳng nối chúng.", facts: () => [["trung bình táo", pt(M.CENT[0])], ["trung bình lê", pt(M.CENT[1])], ["độ chính xác khi huấn luyện", `${M.TRAIN_OK}/${M.TRAIN.length}`]] },
  program: { text: "Một chương trình truyền thống: một người viết quy tắc; máy tính áp dụng nó.", facts: () => [['rule', `chiều cao > ${M.RULE.h} cm → lê`], ["đúng trên dữ liệu huấn luyện", `${M.RULE.ok}/${M.TRAIN.length}`]] },
  learning: { text: "Học máy: các ví dụ và đáp án của chúng đi vào; một mô hình, tức quy tắc, đi ra.", facts: () => [['input', "dữ liệu + nhãn"], ['output', "một mô hình"]] },
  ftable: { text: "Một tập dữ liệu: đặc trưng ở các cột, mỗi ví dụ một hàng, nhãn ở cuối.", facts: () => [["số hàng hiển thị", M.SHOW.length], ['features', "chiều rộng, chiều cao"], ['label', "táo hoặc lê"]] },
  fpoints: { text: "Mỗi ví dụ là một điểm trong không gian đặc trưng; nhãn của nó là màu của nó.", facts: s => [['plotted', Math.min(M.SHOW.length, Math.floor(M.featAt(M.U(s, 'features')).k))]] },
  strain: { text: "Tập huấn luyện: dữ liệu duy nhất mà mô hình được xây dựng từ đó.", facts: () => [['examples', M.SPLIT.train], ['right', `${M.TRAIN_OK}/${M.TRAIN.length}`]] },
  stest: { text: "Tập kiểm tra: được giữ lại, chỉ dùng một lần để ước lượng hiệu suất trên dữ liệu mới.", facts: () => [['examples', M.SPLIT.test], ['right', `${M.TEST_OK}/${M.TEST.length}`], ['accuracy', pc(M.TEST_OK / M.TEST.length)]] },
  ktrain: { text: "k-NN giữ lại mọi ví dụ huấn luyện và so sánh từng ví dụ mới với tất cả chúng.", facts: () => [['examples', M.TRAIN.length]] },
  kquery: { text: "Một quả mà mô hình chưa thấy. Nhãn của nó đến từ các láng giềng.", facts: () => [['size', `${K.q[0]} × ${K.q[1]} cm`], ["k = 1", M.LABEL[K.v1.win]], ["k = 3", M.LABEL[K.vote.win]], ["k = 5", M.LABEL[K.v5.win]]] },
  kneigh: { text: `${K.k} ví dụ huấn luyện gần quả mới nhất. Mỗi ví dụ bỏ phiếu cho nhãn của chính nó.`, facts: () => K.d.slice(0, K.k).map((n, j) => [`${j + 1}: ${M.LABEL[n.c]}`, `${f2(n.d)} cm`]) },
  rpoints: { text: "Dữ liệu huấn luyện: số giờ học và điểm kiểm tra của mỗi học sinh (giả định).", facts: () => [['students', R.x.length], ["số giờ trung bình", f3(R.mx)], ["điểm trung bình", f2(R.my)]] },
  rline: { text: "Đường bình phương tối thiểu: đường thẳng duy nhất có tổng bình phương phần dư nhỏ nhất.", facts: s => { const b = M.regAt(M.U(s, 'regress')).b; return [["hệ số góc hiện tại", f3(b)], ["sai số bình phương", f1(M.sseOf(b))], ["hệ số góc tốt nhất", f3(R.b)], ['intercept', f2(R.a)]]; } },
  rpred: { text: "Một dự đoán: đọc giá trị của đường thẳng tại đầu vào mới.", facts: () => [['hours', R.at], ["điểm dự đoán", f1(R.pred)]] },
  ftrain: { text: "Các điểm huấn luyện: một quy luật trơn cộng với nhiễu.", facts: () => [['points', F.train.length]] },
  ftest: { text: "Các điểm mới từ cùng quy luật, chưa từng được huấn luyện. Chúng làm lộ ra hiện tượng quá khớp.", facts: () => [['points', F.test.length]] },
  fcurve: { text: "Đa thức đã khớp. Các đường cong linh hoạt hơn khớp các điểm huấn luyện tốt hơn, nhưng không phải lúc nào cũng khớp tốt các điểm kiểm tra.", facts: s => { const m = F.models[M.fitAt(M.U(s, 'fit')).k]; return [['degree', m.d], ["sai số huấn luyện", f3(m.train)], ["sai số kiểm tra", f3(m.test)]]; } },
  cpoints: { text: "Cũng những quả đó nhưng nhãn bị giấu; k-means chỉ gom chúng theo khoảng cách.", facts: () => [["kích thước các cụm", C.size.join(' and ')], ["khớp với các nhãn bị ẩn", `${C.agree}/${M.TRAIN.length}`]] },
  ccent: { text: "Mỗi tâm là trung bình của cụm của nó; mỗi điểm thuộc về tâm gần nó nhất.", facts: () => C.c.map((c, k) => [`center ${k + 1}`, pt(c)]) },
  rlenv: { text: "Môi trường: các trạng thái xếp thành một hàng. Chỉ khi đến đích mới được thưởng.", facts: () => [['states', RL.cells], ["phần thưởng tại đích", `+${RL.reward}`], ['discount', RL.gamma]] },
  rlagent: { text: "Tác tử hành động, quan sát trạng thái và phần thưởng kế tiếp, rồi cập nhật những gì nó biết.", facts: s => [['episode', M.rlAt(M.U(s, 'rl')).e + 1]] },
  rlvalues: { text: "Giá trị đã học của mỗi trạng thái: phần thưởng đã chiết khấu mà nó dẫn tới. Chính sách đi lên về phía các giá trị cao hơn.", facts: s => M.rlAt(M.U(s, 'rl')).V.slice(0, -1).map((v, i) => [`state ${i + 1}`, f2(v)]) },
  hwcpu: { text: "Một CPU: vài lõi mạnh, đa dụng, mỗi lõi ở đây hoàn thành một giá trị đầu ra mỗi bước.", facts: s => [['cores', H.cpu], ['done', `${M.hwAt(M.U(s, 'hw')).cpu}/${H.cells}`], ["số bước cần thiết", H.cpuSteps]] },
  hwgpu: { text: "Một GPU: nhiều lõi đơn giản cùng làm một phép toán trên các dữ liệu khác nhau cùng lúc.", facts: s => [['cores', H.gpu], ['done', `${M.hwAt(M.U(s, 'hw')).gpu}/${H.cells}`], ["số bước cần thiết", H.gpuSteps]] },
  bscale: { text: "Một đặc trưng: một điểm số. Trên ngưỡng, mô hình nói là dương.", facts: () => [['threshold', f2(Bi.t)]] },
  bgroupa: { text: "Phần lớn dữ liệu huấn luyện. Ngưỡng khớp tốt với nhóm này.", facts: () => [['examples', Bi.A.length], ['accuracy', pc(Bi.accA)]] },
  bgroupb: { text: "Ít ví dụ huấn luyện, điểm số bị lệch xuống thấp. Ngưỡng đánh giá sai nhóm này thường xuyên hơn nhiều.", facts: () => [['examples', Bi.B.length], ['accuracy', pc(Bi.accB)], ["số mẫu dương bị bỏ sót", `${Bi.missB} of ${Bi.posB}`]] },
  bthresh: { text: "Ngưỡng có độ chính xác tốt nhất trên toàn bộ dữ liệu huấn luyện. Các vòng tròn đánh dấu những ví dụ nó đánh giá sai.", facts: () => [['threshold', f2(Bi.t)], ["độ chính xác tổng thể", pc(Bi.accAll)]] },
  ctrain: { text: "Năng lượng để huấn luyện một lần (số liệu giả định).", facts: () => [['energy', `${n0(Co.train)} kWh`], ['CO₂', `${n0(Co.trainCO2)} kg`]] },
  cinfer: { text: "Năng lượng để trả lời các truy vấn, cộng dồn mọi ngày mô hình được sử dụng.", facts: s => [["mỗi ngày", `${n0(Co.day)} kWh`], ["cho đến lúc này", `${n0(Co.day * M.costAt(M.U(s, 'cost')).d)} kWh`], ["vượt qua bước huấn luyện sau", `${f1(Co.cross)} days`]] },
};
