// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3), e1 = x => `${+x.toFixed(1)}`, pct = p => `${+(100 * p).toFixed(1)}%`;
const sgn = x => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(1).replace(/\.0$/, '');
const G = M.GOF, cats = G.cats, T = M.TAB;
const big = cats[M.BIG], bigT = `${T.rows[M.BIG_T[0]]}, ${T.cols[M.BIG_T[1]]}`;
const flatTC = M.TC.flat(), second = flatTC.indexOf([...flatTC].sort((a, b) => b - a)[1]), sec = [Math.floor(second / M.C), second % M.C];
const [w0, w1] = [0, 0];                                       // the worked cell of 8.4: first row, first column
const simP = M.SIM_BEYOND / M.SIM.n;
const CRITS = [1, 2, 3, 4, 5, 10].map(df => [df, M.chiStar(0.05, df), M.chiStar(0.01, df)]);
// a two-way table: observed with expected in brackets, and the margins
const twoWay = (withE = true) => `<table class="data">
  <tr><th></th>${T.cols.map(c => `<th>${c}</th>`).join('')}<th>tổng</th></tr>
  ${M.TO.map((r, i) => `<tr><th>${T.rows[i]}</th>${r.map((o, j) => `<td>${o}${withE ? ` (${M.TE[i][j].toFixed(1)})` : ''}</td>`).join('')}<td>${M.ROWT[i]}</td></tr>`).join('')}
  <tr><th>tổng</th>${M.COLT.map(t => `<td>${t}</td>`).join('')}<td>${M.NT}</td></tr></table>`;

export const PAGES = [
  {
    kicker: "Chương 8", title: "Kiểm định chi bình phương", sub: "số đếm so với giá trị kì vọng",
    body: `
      <p class="lede">Kiểm định chi bình phương xét xem số đếm trong các nhóm có lệch quá xa so với dự đoán của một giả thuyết đến mức không thể đổ cho ngẫu nhiên hay không.</p>
      <p>Một hãng kẹo nói rằng các túi kẹo của họ ${cats.map((c, i) => `${pct(G.claim[i])} ${c}`).join(', ')}. Ta đếm một túi ${G.n} (các cột đen). Nếu lời khẳng định đúng, túi đó phải có khoảng ${G.n} × ${G.claim[0]} = ${e1(M.EXP[0])} viên xanh, và tương tự cho các màu khác (các cột mờ).</p>
      <p>Không túi nào khớp hoàn toàn. Các thanh đỏ là các chênh lệch, quan sát − kì vọng. Mỗi chênh lệch được bình phương rồi chia cho số đếm kì vọng của nó, và các phần ấy cộng lại thành một số, là <b>thống kê chi bình phương</b>, χ² = ${f2(M.CHI)}.</p>
      <p>χ² nhỏ nghĩa là số đếm gần với lời khẳng định; χ² lớn nghĩa là không. Chương này hỏi thế nào là quá lớn: với một biến so với một phân phối được khẳng định (<b>kiểm định mức độ phù hợp</b>), và với bảng hai chiều (<b>tính đồng nhất</b> và <b>tính độc lập</b>).</p>`,
    cam: { target: [ST.gof - 0.8, 3.0, 0], az: 8, el: 6, dist: 44 }, lit: 'gaps', look: {}, scene: 'gof',
    fig: "Một túi kẹo so với tuyên bố",
  },
  {
    kicker: '8.1', title: "Kết quả của tôi có bất ngờ không?", sub: "điều mà riêng yếu tố ngẫu nhiên có thể tạo ra",
    body: `
      <p class="lede">Các mẫu ngẫu nhiên luôn biến thiên. Để đánh giá một kết quả, hãy so sánh nó với những kết quả mà riêng ngẫu nhiên tạo ra khi lời khẳng định là đúng.</p>
      <p>Hình này lấp đầy ${M.SIM.n} túi ${G.n} một cách ngẫu nhiên từ đúng tỉ lệ màu được khẳng định. Mỗi túi mô phỏng (bên trái) lệch khỏi số đếm kì vọng một chút, và χ² của nó rơi vào một chấm trong biểu đồ chấm.</p>
      <p>Ngay cả khi lời khẳng định đúng, χ² cũng không bao giờ bằng 0, và thường là vài đơn vị. ${M.SIM.n} giá trị này có trung bình ${f2(M.SIM_MEAN)}. Chỉ có ${M.SIM_BEYOND} trong ${M.SIM.n} giá trị (màu đỏ) đạt tới ${f2(M.CHI)} của túi thật: một tỉ lệ ${f3(simP)}.</p>
      <p>Đó là logic của mọi kiểm định: <b>nếu lời khẳng định đúng, ta thấy một kết quả ít nhất cực đoan như thế này thường xuyên đến mức nào?</b> Nếu hiếm, kết quả là bằng chứng <b>có ý nghĩa thống kê</b> chống lại lời khẳng định. Nếu thường, dữ liệu không cho ta lí do nghi ngờ nó, nhưng điều đó không chứng minh nó đúng.</p>
      <p>Đường cong xám là phân phối χ² mà các chấm dần tiến tới. Nó cho phép ta tìm xác suất mà không cần mô phỏng (8.3).</p>`,
    cam: { target: [ST.sim - 1.8, 2.6, 0], az: 0, el: 4, dist: 54 }, lit: 'simDots', look: {}, scene: 'sim',
    fig: "χ² từ các túi kẹo được lấy theo tuyên bố",
  },
  {
    kicker: '8.2', title: "Thiết lập kiểm định về mức độ phù hợp", sub: "giả thuyết, số đếm kì vọng, điều kiện",
    body: `      <p class="lede"><b>Kiểm định chi bình phương về sự phù hợp</b> kiểm tra xem phân phối của một biến định tính có khớp với một phân phối được nêu hay không.</p>
      <p><b>Các giả thuyết</b> nói về tỉ lệ của tổng thể, không bao giờ nói về số đếm của mẫu:</p>
      <p>H<sub>0</sub>: <i>p</i><sub>xanh dương</sub> = ${G.claim[0]}, <i>p</i><sub>cam</sub> = ${G.claim[1]}, … , <i>p</i><sub>nâu</sub> = ${G.claim[5]} (phân phối được nêu là đúng).<br>H<sub>a</sub>: có ít nhất một tỉ lệ khác với giá trị được nêu.</p>
      <p>H<sub>a</sub> không phải là “tất cả đều khác”, và nó không chỉ ra chiều nào.</p>
      <p><b>Số đếm kì vọng</b> là <i>n</i> × <i>p</i><sub><i>i</i></sub>, tính từ H<sub>0</sub>:</p>
      <table class="data"><tr><th>màu</th>${cats.map(c => `<td>${c}</td>`).join('')}</tr><tr><th><i>p</i> được nêu</th>${G.claim.map(p => `<td>${p}</td>`).join('')}</tr><tr><th>kì vọng</th>${M.EXP.map(e => `<td>${e1(e)}</td>`).join('')}</tr></table>
      <p>Chúng có tổng bằng <i>n</i> = ${G.n}, và không nhất thiết là số nguyên: đừng làm tròn.</p>
      <p><b>Điều kiện.</b> <b>Ngẫu nhiên:</b> mẫu ngẫu nhiên (hoặc thí nghiệm có phân nhóm ngẫu nhiên). <b>10%:</b> khi lấy mẫu không hoàn lại, <i>n</i> ≤ 10% tổng thể (${G.n} viên kẹo ít hơn nhiều so với 10% tổng số kẹo của nhà sản xuất). <b>Số đếm lớn:</b> mọi số đếm <i>kì vọng</i> đều ít nhất là 5; ở đây số nhỏ nhất là ${e1(Math.min(...M.EXP))}. Hãy kiểm tra số đếm kì vọng, không phải số đếm quan sát.</p>`,
    cam: { target: [ST.gof - 3.4, 3.1, 0], az: 4, el: 4, dist: 34 }, lit: 'expected', look: {}, scene: 'gof',
    fig: "Tuyên bố dự đoán điều gì",
  },
  {
    kicker: '8.3', title: "Thống kê chi bình phương", sub: "các chênh lệch bình phương, chia theo số kì vọng",
    body: `
      <p class="lede">Thống kê χ² cộng, trên mọi nhóm, chênh lệch bình phương giữa quan sát và kì vọng, chia cho số đếm kì vọng.</p>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(\text{observed} - \text{expected})^2}{\text{expected}}`)}</div>
      <table class="data"><tr><th>màu</th><th>O</th><th>E</th><th>O − E</th><th>(O − E)²/E</th></tr>
        ${cats.map((c, i) => `<tr><td>${c}</td><td>${M.OBS[i]}</td><td>${e1(M.EXP[i])}</td><td>${sgn(M.OBS[i] - M.EXP[i])}</td><td>${f2(M.CON[i])}</td></tr>`).join('')}
        <tr><th>tổng</th><td>${G.n}</td><td>${G.n}</td><td>0</td><td>${f2(M.CHI)}</td></tr></table>
      <p>Các chênh lệch luôn cộng lại bằng 0, nên không thể cộng trực tiếp: bình phương làm cho mỗi chênh lệch đều được tính. Chia cho E làm cho chênh lệch có trọng số lớn hơn khi số kì vọng nhỏ: lệch 10 trên 20 kì vọng quan trọng hơn lệch 10 trên 200.</p>
      <p><b>Bậc tự do</b> là số nhóm trừ một: df = ${M.K} − 1 = ${M.DF}. Khi đã biết năm số đếm, số đếm thứ sáu được xác định bởi tổng.</p>
      <p><b>Đóng góp lớn nhất</b> cho biết dữ liệu và lời khẳng định bất đồng nhiều nhất ở đâu: ${big}, ${f2(M.CON[M.BIG])} trong ${f2(M.CHI)}, với ${M.OBS[M.BIG]} quan sát so với ${e1(M.EXP[M.BIG])} kì vọng: ít kẹo ${big} hơn lời khẳng định.</p>`,
    cam: { target: [ST.gof + 0.6, 3.0, 0], az: -6, el: 4, dist: 38 }, lit: 'stack', look: {}, scene: 'gof',
    fig: "Các thành phần của χ²",
  },
  {
    kicker: '8.3', title: "Giá trị p và kết luận", sub: "đi sâu vào đuôi đến đâu",
    body: `
      <p class="lede">Giá trị p là diện tích dưới đường cong χ² với df của phép kiểm định, từ giá trị χ² quan sát trở đi về bên phải: các giá trị lớn là bằng chứng chống lại H<sub>0</sub>, nên phép kiểm định luôn xét đuôi phải.</p>
      <div class="eq">${tex(String.raw`p = P(\chi^2_{${M.DF}} \ge ${f2(M.CHI)}) = ${f3(M.P)}`)}</div>
      <p>Mô phỏng ở 8.1 cho ${f3(simP)}, gần với cùng đáp án.</p>
      <p><b>Diễn giải.</b> Giả sử phân phối mà hãng khẳng định là đúng, có xác suất ${f3(M.P)} để thu được χ² bằng ${f2(M.CHI)} hoặc lớn hơn chỉ do ngẫu nhiên trong một mẫu ngẫu nhiên gồm ${G.n} viên kẹo.</p>
      <p><b>Kết luận.</b> Vì <i>p</i> = ${f3(M.P)} &lt; α = ${G.alpha}, ta bác bỏ H<sub>0</sub>. Có bằng chứng thuyết phục rằng phân phối màu kẹo của hãng này khác với lời khẳng định.</p>
      <p>Nếu dùng bảng thay cho công nghệ: giá trị tới hạn với df = ${M.DF} và diện tích đuôi ${G.alpha} là χ²* = ${f2(M.CRIT)} (màu xanh). ${f2(M.CHI)} &gt; ${f2(M.CRIT)}, nên <i>p</i> &lt; ${G.alpha}.</p>
      <p>Nếu <i>p</i> lớn hơn α, kết luận sẽ là “chưa có bằng chứng thuyết phục rằng phân phối khác”: không bao giờ là “lời khẳng định đúng”, và không bao giờ là “chấp nhận H<sub>0</sub>”. Kiểm định χ² cũng không cho biết phân phối lệch theo hướng nào; muốn biết, hãy xem các đóng góp lớn nhất.</p>`,
    cam: { target: [ST.curve, 2.8, 0], az: -3, el: 3, dist: 40 }, lit: 'tail', look: {}, scene: 'curve',
    fig: "Đuôi phía sau χ²",
  },
  {
    kicker: '8.3', title: "Các phân phối chi bình phương", sub: "một họ phân phối, mỗi df một phân phối",
    body: `      <p class="lede">Các phân phối χ² là một họ đường cong mật độ, mỗi đường ứng với một số bậc tự do.</p>
      <p>Mỗi phân phối chỉ nhận giá trị từ 0 trở lên, vì χ² là một tổng các bình phương. Mỗi phân phối đều <b>lệch phải</b>. <b>Trung bình của nó là df</b>, và với df ≥ 2 đỉnh của nó nằm tại df − 2.</p>
      <p>Khi df tăng, đường cong dịch sang phải, trải rộng ra và bớt lệch hơn (đường màu đỏ chạy qua các giá trị df từ ${M.FAM.lo} đến ${M.FAM.hi}). Càng nhiều nhóm thì tổng càng có nhiều số hạng, nên ta kì vọng χ² lớn hơn ngay cả khi H<sub>0</sub> đúng.</p>
      <p>Vì vậy cùng một giá trị χ² có thể là bằng chứng mạnh ở một df nhưng không là gì ở df khác. Các giá trị tới hạn phía trên:</p>
      <table class="data"><tr><th>df</th>${CRITS.map(([d]) => `<td>${d}</td>`).join('')}</tr>
        <tr><th>đuôi 0.05</th>${CRITS.map(([, a]) => `<td>${f2(a)}</td>`).join('')}</tr>
        <tr><th>đuôi 0.01</th>${CRITS.map(([, , b]) => `<td>${f2(b)}</td>`).join('')}</tr></table>
      <p>Một cách kiểm tra nhanh: χ² gần bằng df là chuyện bình thường. Giá trị ${f2(M.CHI)} của các viên kẹo lớn hơn hai lần df của nó là ${M.DF}.</p>
      <p>Phân phối χ² chỉ là một xấp xỉ của phân phối mẫu thực của thống kê này. Xấp xỉ này tốt khi mọi tần số kì vọng đều ít nhất là 5: đó là lí do điều kiện này quan trọng.</p>`,
    cam: { target: [ST.family, 2.7, 0], az: -3, el: 3, dist: 40 }, lit: 'famLive', look: {}, scene: 'family',
    fig: "Lệch phải, có tâm tại df",
  },
  {
    kicker: '8.4', title: "Số đếm kì vọng trong bảng hai chiều", sub: "từ các tổng biên",
    body: `      <p class="lede">Với bảng hai chiều, mỗi tần số kì vọng bằng tổng hàng nhân tổng cột, chia cho tổng của bảng.</p>
      <div class="eq">${tex(String.raw`\text{expected count} = \frac{\text{row total} \times \text{column total}}{\text{table total}}`)}</div>
      <p>Một mẫu ngẫu nhiên gồm ${M.NT} người trưởng thành, mỗi người được phân loại theo nhóm tuổi và nguồn tin tức chính. Tần số quan sát, với tần số kì vọng trong ngoặc:</p>
      ${twoWay()}
      <p><b>Vì sao cách này đúng.</b> Nhìn chung, ${M.COLT[w1]} trong ${M.NT} người trưởng thành (${pct(M.COLT[w1] / M.NT)}) lấy tin tức ${T.cols[w1]}. Nếu nhóm tuổi không có ảnh hưởng, thì tỉ lệ đó cũng sẽ đúng với ${M.ROWT[w0]} người trưởng thành ở độ tuổi ${T.rows[w0]}: ${M.ROWT[w0]} × ${M.COLT[w1]}/${M.NT} = ${M.TE[w0][w1].toFixed(2)}.</p>
      <p>Các tần số kì vọng có cùng tổng biên với các tần số quan sát. Hình tính từng ô một: nắp màu đỏ là tần số kì vọng, hai khối màu xanh là hai tổng tạo ra nó.</p>
      <p>Hãy giữ các chữ số thập phân. Tần số kì vọng là giá trị trung bình trên nhiều mẫu, không phải số đếm có thể quan sát được.</p>`,
    cam: { target: [ST.table - 4.6, 0.3, 1.0], az: -8, el: 44, dist: 42 }, lit: 'tExp', look: {}, scene: 'table',
    fig: "Mỗi ô từ hàng và cột của nó",
  },
  {
    kicker: '8.5', title: "Đồng nhất hay độc lập?", sub: "thiết kế nghiên cứu quyết định",
    body: `      <p class="lede">Cùng một bảng hai chiều có thể đến từ hai thiết kế, và thiết kế quyết định đó là kiểm định nào.</p>
      <p><b>Tính đồng nhất</b> (trái): các mẫu ngẫu nhiên <i>riêng biệt</i> từ nhiều tổng thể (hoặc các nhóm trong một thí nghiệm), ghi lại một biến phân loại. Ở đây, lấy một mẫu từ mỗi nhóm tuổi, hỏi mỗi người về nguồn tin tức của họ. Tổng của từng hàng do thiết kế quyết định.</p>
      <p>H<sub>0</sub>: phân phối của nguồn tin tức giống nhau ở cả ba nhóm tuổi. H<sub>a</sub>: phân phối của nguồn tin tức không giống nhau ở cả ba nhóm.</p>
      <p><b>Tính độc lập</b> (phải): <i>một</i> mẫu ngẫu nhiên từ một tổng thể, ghi lại hai biến phân loại cho mỗi cá thể. Chỉ có tổng của bảng được cố định; số người trong mỗi nhóm tuổi là do ngẫu nhiên.</p>
      <p>H<sub>0</sub>: không có mối liên hệ giữa nhóm tuổi và nguồn tin tức ở người trưởng thành (chúng độc lập). H<sub>a</sub>: có mối liên hệ (chúng không độc lập).</p>
      <table class="data"><tr><th></th><th>tính đồng nhất</th><th>tính độc lập</th></tr>
        <tr><td>mẫu</td><td>một mẫu cho mỗi tổng thể hoặc nhóm</td><td>một</td></tr><tr><td>biến</td><td>một</td><td>hai</td></tr>
        <tr><td>câu hỏi</td><td>phân phối có giống nhau ở mỗi nhóm không?</td><td>có mối liên hệ không?</td></tr></table>
      <p>Phép tính là như nhau: tần số kì vọng, χ², df và giá trị p. <b>Điều kiện</b>, cho cả hai: các mẫu ngẫu nhiên (hoặc phân công ngẫu nhiên); mỗi mẫu chiếm nhiều nhất 10% tổng thể của nó; mọi tần số kì vọng ít nhất là 5.</p>`,
    cam: { target: [ST.designs - 2.0, 2.7, 0], az: 0, el: 4, dist: 44 }, lit: 'homog', look: {}, scene: 'designs',
    fig: "Ba mẫu, hay một mẫu",
  },
  {
    kicker: '8.6', title: "Thực hiện kiểm định cho bảng hai chiều", sub: "χ² và df = (r − 1)(c − 1)",
    body: `      <p class="lede">Với bảng hai chiều, χ² cộng (O − E)²/E trên mọi ô, và df = (số hàng − 1)(số cột − 1).</p>
      <p>Mẫu về nguồn tin tức là một mẫu với hai biến: ta dùng kiểm định tính độc lập, với α = ${T.alpha}.</p>
      <p>H<sub>0</sub>: nhóm tuổi và nguồn tin tức chính độc lập với nhau ở người trưởng thành. H<sub>a</sub>: chúng có liên hệ với nhau.</p>
      <p><b>Điều kiện.</b> Mẫu ngẫu nhiên; ${M.NT} nhỏ hơn 10% số người trưởng thành; tần số kì vọng nhỏ nhất là ${M.MIN_TE.toFixed(1)}, ít nhất là 5.</p>
      <p>Phần đóng góp của mỗi ô (các cột màu đỏ):</p>
      <table class="data"><tr><th></th>${T.cols.map(c => `<th>${c}</th>`).join('')}</tr>
        ${M.TC.map((r, i) => `<tr><th>${T.rows[i]}</th>${r.map(c => `<td>${f2(c)}</td>`).join('')}</tr>`).join('')}</table>
      <div class="eq">${tex(String.raw`\chi^2 = ${f2(M.CHI_T)} \qquad \text{df} = (${M.R}-1)(${M.C}-1) = ${M.DF_T}`)}</div>
      <p>Vì sao là (<i>r</i> − 1)(<i>c</i> − 1): khi các tổng biên đã cố định, sau khi điền xong một góc 2 × 2 của bảng, mọi ô còn lại đều suy ra được từ các tổng.</p>
      <p>Các đóng góp lớn nhất: ${bigT} (${f2(M.TC[M.BIG_T[0]][M.BIG_T[1]])}: ${M.TO[M.BIG_T[0]][M.BIG_T[1]]} quan sát, ${M.TE[M.BIG_T[0]][M.BIG_T[1]].toFixed(1)} kì vọng) và ${T.rows[sec[0]]}, ${T.cols[sec[1]]} (${f2(M.TC[sec[0]][sec[1]])}: ${M.TO[sec[0]][sec[1]]} quan sát, ${M.TE[sec[0]][sec[1]].toFixed(1)} kì vọng). Người trẻ nghiêng về trực tuyến và ít dùng báo in.</p>`,
    cam: { target: [ST.table + 6.8, 0.6, 1.0], az: -8, el: 38, dist: 38 }, lit: 'tContrib', look: {}, scene: 'table',
    fig: "Chín số hạng đóng góp",
  },
  {
    kicker: '8.6', title: "Kết luận trong ngữ cảnh", sub: "bằng chứng về sự liên hệ, không phải quan hệ nhân quả",
    body: `      <p class="lede">Giá trị p là diện tích phía sau χ² dưới đường cong có df = (<i>r</i> − 1)(<i>c</i> − 1), và kết luận nói về các tổng thể, trong ngữ cảnh.</p>
      <div class="eq">${tex(String.raw`p = P(\chi^2_{${M.DF_T}} \ge ${f2(M.CHI_T)}) = ${M.P_T.toFixed(4)}`)}</div>
      <p><b>Kết luận.</b> Vì <i>p</i> = ${M.P_T.toFixed(4)} &lt; α = ${T.alpha}, bác bỏ H<sub>0</sub>. Có bằng chứng thuyết phục về mối liên hệ giữa nhóm tuổi và nguồn tin tức chính ở người trưởng thành.</p>
      <p>Theo giá trị tới hạn: χ²* = ${f2(M.CRIT_T)} với df = ${M.DF_T}, và ${f2(M.CHI_T)} &gt; ${f2(M.CRIT_T)}.</p>
      <p><b>Không phải quan hệ nhân quả.</b> Đây là một nghiên cứu quan sát: kiểm định tìm ra một mối liên hệ, và không nói gì về việc tuổi tác gây ra việc chọn nguồn tin tức. Chỉ có thí nghiệm ngẫu nhiên, được kiểm định tính đồng nhất giữa các nhóm xử lí, mới có thể chỉ ra quan hệ nhân quả.</p>
      <p>Nếu cùng các tần số đó đến từ ba mẫu riêng biệt, kết luận sẽ là: có bằng chứng thuyết phục rằng phân phối của nguồn tin tức khác nhau giữa ba nhóm tuổi.</p>
      <p><b>Những lỗi thường gặp.</b> Viết giả thuyết về mẫu; dùng phần trăm thay cho tần số; kiểm tra tần số quan sát thay vì tần số kì vọng; df = <i>rc</i> − 1; kết luận H<sub>0</sub> đúng khi <i>p</i> lớn.</p>`,
    cam: { target: [ST.tcurve, 2.8, 0], az: -3, el: 3, dist: 40 }, lit: 'tTail', look: {}, scene: 'tcurve',
    fig: "df = 4 và phần đuôi",
  },
  {
    kicker: '8.7', title: "Chọn quy tắc phù hợp", sub: "z cho tỉ lệ, hay χ²",
    body: `      <p class="lede">Với dữ liệu phân loại, việc chọn phương pháp phụ thuộc vào số mẫu, số biến và số nhóm.</p>
      <table class="data"><tr><th>dữ liệu</th><th>phương pháp</th></tr>
        <tr><td>một mẫu, một biến có hai nhóm, một nhận định về <i>p</i></td><td>kiểm định <i>z</i> một mẫu (hoặc khoảng tin cậy) cho <i>p</i></td></tr>
        <tr><td>hai mẫu hoặc hai nhóm, một biến có hai nhóm</td><td>kiểm định <i>z</i> hai mẫu cho <i>p</i><sub>1</sub> − <i>p</i><sub>2</sub></td></tr>
        <tr><td>một mẫu, một biến có nhiều nhóm, đối chiếu với một nhận định</td><td>χ² về độ phù hợp, df = <i>k</i> − 1</td></tr>
        <tr><td>nhiều mẫu hoặc nhiều nhóm, một biến</td><td>χ² về tính đồng nhất, df = (<i>r</i> − 1)(<i>c</i> − 1)</td></tr>
        <tr><td>một mẫu, hai biến</td><td>χ² về tính độc lập, df = (<i>r</i> − 1)(<i>c</i> − 1)</td></tr></table>
      <p>Các phương pháp z có thể ước lượng: chúng cho khoảng tin cậy và cho phép H<sub>a</sub> một phía (“lớn hơn”). Các kiểm định χ² chỉ để kiểm định, và H<sub>a</sub> của chúng không có hướng.</p>
      <p>Với hai nhóm và hai loại, kiểm định <i>z</i> hai mẫu với H<sub>a</sub> hai phía và kiểm định χ² về tính đồng nhất cho cùng một giá trị p (χ² = <i>z</i><sup>2</sup>).</p>
      <p>Hãy đọc thiết kế trước: mẫu được lấy như thế nào, và ghi lại điều gì về mỗi cá thể? Hình cho thấy hình dạng mà mỗi thiết kế để lại trong dữ liệu, và chọn một phương pháp cho mỗi câu hỏi.</p>`,
    cam: { target: [ST.choose, 2.0, 0], az: 0, el: 4, dist: 46 }, lit: 'cHom', look: {}, scene: 'choose',
    fig: "Dùng kiểm định nào?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const gof = s => M.gofAt(M.clk(s, 'gof'));
const at = (i, j) => `${T.rows[i]}, ${T.cols[j]}`;
export const PLATES = {
  observed: { text: `Túi kẹo, đếm từng viên một. Đây là các tần số quan sát: chúng phải có tổng bằng ${G.n}.`,
    facts: s => { const g = gof(s); return [['counted', `${g.m} of ${G.n}`], ...cats.map((c, i) => [c, `${g.counts[i]}`])]; } },
  expected: { text: "Điều mà nhận định dự đoán: n nhân với từng tỉ lệ được nêu. Tính chỉ từ H₀, trước khi mở túi.", facts: () => cats.map((c, i) => [c, `${G.n} × ${G.claim[i]} = ${e1(M.EXP[i])}`]) },
  gaps: { text: "Quan sát trừ kì vọng cho mỗi màu. Có giá trị dương và có giá trị âm, và tổng của chúng bằng 0: vì vậy mỗi giá trị được bình phương trước khi cộng.", facts: () => cats.map((c, i) => [c, sgn(M.OBS[i] - M.EXP[i])]) },
  stack: { text: `Các đóng góp (O − E)²/E, mỗi màu một khối, xếp chồng lên nhau: chiều cao của cột chồng là χ². Đường nét đứt là giá trị tới hạn với df = ${M.DF} tại α = ${G.alpha}.`,
    facts: () => [...cats.map((c, i) => [c, f2(M.CON[i])]), ['χ²', f2(M.CHI)], ['χ²*', f2(M.CRIT)]] },
  simSample: { text: `Một túi ${G.n} viên được lấy ngẫu nhiên từ đúng hỗn hợp được nêu (màu đen), so với các tần số kì vọng (màu xanh). Ngay cả khi H₀ đúng, các tần số vẫn lệch.`,
    facts: s => { const k = M.simShown(M.clk(s, 'sim')); return k ? [['bag', `${k}`], ['χ²', f2(M.SIM_CHI[k - 1])]] : [['bag', "chưa có"]]; } },
  simDots: { text: `Mỗi chấm là χ² của một túi mô phỏng. Các chấm đỏ lớn ít nhất bằng ${f2(M.CHI)} của túi thật: tỉ lệ của chúng ước lượng giá trị p.`,
    facts: s => { const k = M.simShown(M.clk(s, 'sim')), b = M.SIM_CHI.slice(0, k).filter(x => x >= M.CHI).length; return [['bags', `${k}`], ["χ² ≥ giá trị quan sát", `${b}`], ['proportion', k ? f3(b / k) : '–']]; } },
  simCurve: { text: `Mật độ χ² với df = ${M.DF}, được co giãn cho ${M.SIM.n} túi. Các chấm lấp đầy bên dưới nó.`, facts: () => [["trung bình của đường cong", `${M.DF}`], ["trung bình của các chấm", f2(M.SIM_MEAN)]] },
  simObs: { text: "χ² của túi thật. Câu hỏi là ngẫu nhiên đơn thuần đạt đến mức lệch phải này thường xuyên đến đâu.", facts: () => [['χ²', f2(M.CHI)], ["giá trị p mô phỏng", f3(simP)]] },
  pdf: { text: `Phân phối χ² với df = ${M.DF}: thống kê sẽ biến thiên như thế nào từ túi này sang túi khác nếu nhận định là đúng.`, facts: () => [['df', `${M.DF}`], ['mean', `${M.DF}`]] },
  tail: { text: "Giá trị p: diện tích tại và sau χ² quan sát được. Chỉ đuôi phải được tính: χ² lớn là bằng chứng chống lại H₀, χ² nhỏ thì không.", facts: () => [['χ²', f2(M.CHI)], ['p', f3(M.P)], ['α', `${G.alpha}`]] },
  stat: { text: "χ² quan sát được, từ túi kẹo.", facts: () => [['χ²', f2(M.CHI)]] },
  crit: { text: `Giá trị tới hạn: 5% diện tích nằm sau nó. Một giá trị χ² vượt qua nó có p < ${G.alpha}.`, facts: () => [['χ²*', f2(M.CRIT)], ['df', `${M.DF}`]] },
  fam: { text: "Bốn thành viên của họ χ². Mỗi phân phối đều lệch phải và không bao giờ âm; df càng lớn thì đường cong càng dịch sang phải và càng đối xứng hơn.", facts: () => M.FAM.dfs.map(d => [`df = ${d}`, `mean ${d}`]) },
  famLive: { text: "Một đường cong χ² và giá trị trung bình của nó, bằng df. Đường cong bắt đầu từ 0 và bị đuôi kéo sang phải.",
    facts: s => { const d = M.famDf(M.clk(s, 'family')); return [['df', `${d}`], ['mean', `${d}`], ['peak', `${M.mode(d)}`], ["χ²* (0.05)", f2(M.chiStar(0.05, d))]]; } },
  tObs: { text: `Các tần số quan sát, mỗi ô một khối. Một mẫu ngẫu nhiên gồm ${M.NT} người trưởng thành.`, facts: () => M.TO.flatMap((r, i) => r.map((o, j) => [at(i, j), `${o}`])) },
  tExp: { text: "Các tần số kì vọng nếu hai biến độc lập (các bóng mờ màu xanh): tổng hàng × tổng cột / tổng bảng. Nắp màu đỏ là ô đang được tính.",
    facts: s => { const [i, j] = M.cellAt(M.clk(s, 'table')); return [['cell', at(i, j)], ["tổng hàng", `${M.ROWT[i]}`], ["tổng cột", `${M.COLT[j]}`], ['expected', `${M.ROWT[i]} × ${M.COLT[j]} / ${M.NT} = ${M.TE[i][j].toFixed(2)}`], ['observed', `${M.TO[i][j]}`]]; } },
  margins: { text: "Tổng của từng hàng và từng cột. Các tần số kì vọng chỉ được tạo từ chúng.", facts: () => [...T.rows.map((r, i) => [r, `${M.ROWT[i]}`]), ...T.cols.map((c, j) => [c, `${M.COLT[j]}`]), ['table', `${M.NT}`]] },
  tContrib: { text: "(O − E)²/E của từng ô. Các cột cao nhất cho thấy bảng lệch khỏi tính độc lập nhiều nhất.", facts: () => M.TC.flatMap((r, i) => r.map((c, j) => [at(i, j), f2(c)])) },
  tStack: { text: "Chín đóng góp xếp chồng lên nhau: χ² của bảng.", facts: () => [['χ²', f2(M.CHI_T)], ['df', `(${M.R} − 1)(${M.C} − 1) = ${M.DF_T}`]] },
  tPdf: { text: `Phân phối χ² với df = ${M.DF_T}.`, facts: () => [['df', `${M.DF_T}`], ['mean', `${M.DF_T}`]] },
  tTail: { text: "Giá trị p của bảng: diện tích phía bên kia χ² của nó.", facts: () => [['χ²', f2(M.CHI_T)], ['p', M.P_T.toFixed(4)]] },
  tStat: { text: "χ² của bảng.", facts: () => [['χ²', f2(M.CHI_T)]] },
  tCrit: { text: `Giá trị tới hạn với df = ${M.DF_T} tại α = ${T.alpha}.`, facts: () => [['χ²*', f2(M.CRIT_T)]] },
  homog: { text: "Ba tổng thể, mỗi tổng thể lấy một mẫu ngẫu nhiên riêng, ghi lại một biến. Số người ở mỗi hàng được cố định từ trước. Kiểm định: các phân phối có giống nhau không?", facts: () => [['samples', '3'], ['variables', "1 (nguồn tin tức)"], ['test', "χ² về tính đồng nhất"]] },
  indep: { text: "Một tổng thể, một mẫu ngẫu nhiên, ghi lại hai biến cho mỗi người. Chỉ có tổng số là cố định. Kiểm định: hai biến có liên quan với nhau không?", facts: () => [['samples', '1'], ['variables', "2 (độ tuổi, nguồn tin tức)"], ['test', "χ² về tính độc lập"]] },
  c1p: { text: "Một mẫu, một biến có hai kết quả, so sánh với một giá trị p được khẳng định.", facts: () => [['procedure', "kiểm định z một mẫu cho p"]] },
  c2p: { text: "Hai mẫu độc lập (hoặc hai nhóm xử lí), một biến có hai kết quả.", facts: () => [['procedure', "kiểm định z hai mẫu cho p₁ − p₂"]] },
  cGof: { text: "Một mẫu, một biến có nhiều nhóm, so sánh với một phân phối được khẳng định.", facts: () => [['procedure', "χ² về mức độ phù hợp"], ['df', "k − 1"]] },
  cHom: { text: "Nhiều mẫu hoặc nhiều nhóm, một biến phân loại: các phân phối có giống nhau không?", facts: () => [['procedure', "χ² về tính đồng nhất"], ['df', "(r − 1)(c − 1)"]] },
  cInd: { text: "Một mẫu, hai biến phân loại: chúng có liên quan với nhau không?", facts: () => [['procedure', "χ² về tính độc lập"], ['df', "(r − 1)(c − 1)"]] },
};
