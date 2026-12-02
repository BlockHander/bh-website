// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; the economy is hypothetical throughout.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const n0 = v => (v < -1e-9 ? '−' : '') + Math.round(Math.abs(v)).toLocaleString('en-US');
const d = v => `$${n0(v)} tỉ`;
const pc = (v, n = 0) => `${v.toFixed(n)}%`;
const EC = M.EC, CH = M.CH, R = M.RECESS, B = M.BOOM, P = M.PTS, LF0 = M.LF0, LF1 = M.LF1;
const TAXM = CH.mpc / (1 - CH.mpc);                      // the tax multiplier, in size
const DG = M.AD_SHIFT / M.MULT, DT = M.AD_SHIFT / TAXM;  // the spending rise, or tax cut, that moves AD far enough
const ph = M.philAt(0.25), pl = M.philAt(0.75);           // the swing's two ends
const Q = M.QT, QS = M.qtmAt(0.4);
const D = M.DEBT, SUR = D.def.findIndex(v => v < 0);
const G1 = M.growthOf(0), G2 = M.growthOf(M.LF.bMax), Y20a = M.pathY(0, M.LF.years), Y20b = M.pathY(M.LF.bMax, M.LF.years);
const KMAX = 1 + M.GR.each * M.GR.steps.length;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Chương 5", title: "Hệ quả dài hạn của các chính sách ổn định hóa", sub: "chính sách làm gì ngay lúc này, và để lại hệ quả gì",
    body: `
      <p class="lede">Chính sách tài khóa và chính sách tiền tệ có thể kéo nền kinh tế ra khỏi suy thoái hoặc làm nguội một thời kì bùng nổ. Chương này theo dõi mỗi chính sách vượt ra ngoài ngắn hạn, xem nó tác động thế nào đến lạm phát, nợ quốc gia và tăng trưởng dài hạn.</p>
      <p>Hình trình bày một chính sách như một chuỗi các đồ thị liên kết: thị trường tiền tệ và đầu tư ở trên, tổng cầu và tổng cung ở dưới. Một nền kinh tế giả định đang suy thoái: GDP thực là ${d(R.y)}, thấp hơn sản lượng toàn dụng là ${d(EC.yf)}. Ngân hàng trung ương mua trái phiếu, nên cung tiền tăng (màu đỏ) và lãi suất giảm (màu xanh). Vay rẻ hơn làm đầu tư tăng, và tổng cầu dịch sang phải cho đến khi khoảng trống được xóa bỏ.</p>
      <p>Mọi câu hỏi thi trong chương này đều là một chuỗi như vậy: một nguyên nhân, một đường dịch chuyển và tác động của nó lên đồ thị tiếp theo. Hãy vẽ từng đồ thị, ghi nhãn các trục và đường, và chỉ rõ hướng của mọi thay đổi.</p>
      <p>Rồi đến dài hạn. <b>Đường Phillips</b> chỉ cho đánh đổi giữa lạm phát và thất nghiệp cho đến khi kỳ vọng bắt kịp. Trong dài hạn, tăng cung tiền chỉ làm giá cả tăng. Thâm hụt làm tăng thêm <b>nợ quốc gia</b> và có thể <b>lấn át</b> đầu tư tư nhân, thứ tạo ra vốn và qua đó tạo ra tăng trưởng trong tương lai. Các trang cuối hỏi điều gì làm nền kinh tế tăng trưởng, và chính sách có thể làm gì về điều đó.</p>`,
    cam: { target: [ST.chain - 0.6, 0.5, 0], az: -8, el: 5, dist: 47 }, lit: 'ad', look: {}, scene: 'chain',
    fig: "Một chính sách, ba đồ thị",
  },
  {
    kicker: '5.1', title: "Các hành động chính sách trong ngắn hạn", sub: "từ công cụ chính sách đến sản lượng và mức giá",
    body: `
      <p class="lede">Trong ngắn hạn, cả chính sách tài khóa và chính sách tiền tệ đều tác động bằng cách dịch chuyển <b>tổng cầu</b>.</p>
      <p><b>Chính sách tiền tệ mở rộng</b>, từng bước trên hình:</p>
      <ol>
        <li>Ngân hàng trung ương mua trái phiếu chính phủ (<b>mua trên thị trường mở</b>). Dự trữ của ngân hàng tăng và cung tiền tăng từ ${d(CH.m0)} lên ${d(CH.m1)}: đường <i>MS</i> dịch sang phải.</li>
        <li>Trên thị trường tiền tệ, lãi suất danh nghĩa giảm từ ${pc(CH.i0)} xuống ${pc(M.I1)}.</li>
        <li>Đầu tư, vốn nhạy cảm với lãi suất, tăng từ ${d(CH.inv0)} lên ${d(M.INV1)}.</li>
        <li>Với xu hướng tiêu dùng cận biên là ${CH.mpc}, số nhân chi tiêu là 1/(1 − ${CH.mpc}) = ${M.MULT}, nên AD dịch sang phải ${M.DINV} × ${M.MULT} = ${d(M.AD_SHIFT)}.</li>
        <li>GDP thực tăng từ ${d(R.y)} lên ${d(EC.yf)}, thất nghiệp giảm, và mức giá tăng từ ${R.p} lên ${EC.p0}.</li>
      </ol>
      <p>Sản lượng tăng ít hơn mức dịch chuyển của AD (${n0(EC.yf - R.y)}, không phải ${n0(M.AD_SHIFT)}) vì SRAS dốc lên: một phần chi tiêu tăng thêm chuyển thành giá cao hơn.</p>
      <p>Các công cụ khác cho cùng một chuỗi tác động: <b>lãi suất chiết khấu</b> thấp hơn, hoặc <b>lãi suất trên dự trữ</b> thấp hơn. Cục Dự trữ Liên bang trả lãi trên dự trữ từ năm 2008, và từ năm 2019 áp dụng khuôn khổ <b>dự trữ dồi dào</b>: Fed điều hướng lãi suất ngắn hạn chủ yếu qua các mức lãi suất do chính Fed đặt, chủ yếu là lãi suất trên số dư dự trữ, thay vì thay đổi lượng dự trữ. <b>Tỉ lệ dự trữ bắt buộc</b> là 0% kể từ ngày 26 tháng 3 năm 2020. Chính sách <b>thắt chặt</b> (bán trái phiếu, tăng các mức lãi suất đó) chạy mọi mũi tên theo chiều ngược lại.</p>
      <p><b>Chính sách tài khóa</b> dịch chuyển AD trực tiếp: tăng chi mua hàng hóa và dịch vụ của chính phủ (<i>G</i>), giảm thuế hoặc tăng chuyển giao sẽ làm AD tăng; điều ngược lại làm AD giảm.</p>`,
    cam: { target: [ST.chain - 0.7, 4.4, 0], az: -3, el: 3, dist: 33 }, lit: 'ms', look: {}, scene: 'chain',
    fig: "Tiền, lãi suất, đầu tư, sản lượng",
  },
  {
    kicker: '5.1', title: "Thu hẹp một chênh lệch sản lượng", sub: "chính sách nào, bao nhiêu và nhanh đến đâu",
    body: `
      <p class="lede">Chính sách được chọn theo khoảng chênh lệch: mở rộng khi có chênh lệch suy thoái, thắt chặt khi có chênh lệch lạm phát.</p>
      <p>Ở bên trái, sản lượng là ${d(R.y)}, thấp hơn mức toàn dụng ở ${d(EC.yf)}: một <b>chênh lệch suy thoái</b> là ${d(EC.yf - R.y)}, với thất nghiệp cao hơn mức tự nhiên. Để thu hẹp nó cần AD dịch chuyển ${d(M.AD_SHIFT)}, lớn hơn chênh lệch, vì mức giá tăng trong quá trình đó. Với MPC là ${CH.mpc}, điều đó tương ứng với chi mua của chính phủ tăng thêm ${d(DG)} (× ${M.MULT}), hoặc cắt giảm thuế ${d(DT)} (× ${TAXM}, số nhân thuế, nhỏ hơn vì một phần của khoản giảm thuế được tiết kiệm).</p>
      <p>Ở bên phải, sản lượng là ${d(B.y)}: một <b>chênh lệch lạm phát</b>. Chính sách thắt chặt (giảm <i>G</i>, tăng thuế, bán trên thị trường mở) dịch AD sang trái, và mức giá giảm từ ${B.p} xuống ${EC.p0}.</p>
      <p><b>Phối hợp chính sách.</b> Có thể kết hợp cả hai. Cả hai cùng mở rộng: AD chắc chắn tăng, nhưng lãi suất thì không chắc (mở rộng tài khóa làm tăng cầu tiền và lãi suất; mở rộng tiền tệ làm lãi suất giảm). Tài khóa mở rộng với tiền tệ thắt chặt: lãi suất chắc chắn tăng, còn thay đổi của AD thì không chắc.</p>
      <p><b>Độ trễ.</b> Chính sách tác động muộn. Cần thời gian để nhận ra vấn đề từ số liệu (<b>độ trễ nhận biết</b>), để quyết định và thông qua chính sách (Quốc hội chậm; Ủy ban Thị trường Mở Liên bang họp tám lần một năm), và để chi tiêu phản ứng. Một gói kích thích đến sau khi nền kinh tế đã phục hồi sẽ đẩy nó vào chênh lệch lạm phát. <b>Các cơ chế ổn định tự động</b> (thuế thu nhập, bảo hiểm thất nghiệp) tác động mà không có độ trễ do quyết định.</p>`,
    cam: { target: [ST.gap - 0.4, 0.3, 0], az: -2, el: 3, dist: 46 }, lit: 'gapL', look: {}, scene: 'gap',
    fig: "Dịch chuyển AD đến mức toàn dụng",
  },
  {
    kicker: '5.2', title: "Đường Phillips", sub: "sự đánh đổi ngắn hạn giữa lạm phát và thất nghiệp",
    body: `
      <p class="lede"><b>Đường Phillips ngắn hạn</b> (SRPC) cho thấy mối quan hệ nghịch giữa tỉ lệ lạm phát và tỉ lệ thất nghiệp.</p>
      <p>Đó là mô hình AD–AS nhìn theo một cách khác. Ở bên trái, AD dịch sang phải và sang trái dọc theo SRAS đứng yên. Ở bên phải, cùng nền kinh tế đó được vẽ với thất nghiệp theo lạm phát.</p>
      <ul>
        <li>AD dịch sang phải: GDP thực tăng lên ${d(ph.y)}, các doanh nghiệp thuê thêm lao động, thất nghiệp giảm xuống ${pc(ph.u, 1)}, và giá tăng nhanh hơn: lạm phát ${pc(ph.pi, 1)}. Đó là sự di chuyển <b>lên trên và sang trái dọc theo</b> SRPC.</li>
        <li>AD dịch sang trái: sản lượng ${d(pl.y)}, thất nghiệp ${pc(pl.u, 1)}, lạm phát ${pc(pl.pi, 1)}. Đó là sự di chuyển <b>xuống dưới và sang phải dọc theo</b> đường này.</li>
      </ul>
      <p>Vậy <b>thay đổi của AD là sự di chuyển dọc theo SRPC</b>. Trong ngắn hạn, chính sách mở rộng đổi thất nghiệp thấp hơn lấy lạm phát cao hơn.</p>
      <p><b>Đường Phillips dài hạn</b> (LRPC) thẳng đứng tại <b>tỉ lệ thất nghiệp tự nhiên</b>, ở đây là ${pc(EC.un)}: gồm thất nghiệp cơ học cộng thất nghiệp cơ cấu, là tỉ lệ tại sản lượng toàn dụng. Nó là LRAS của đồ thị này. Nơi SRPC cắt nó, lạm phát bằng lạm phát mà mọi người kì vọng (${pc(EC.pe)} ở đây).</p>
      <p>Trong bài thi, hãy ghi nhãn các trục (tỉ lệ thất nghiệp, tỉ lệ lạm phát), các đường (SRPC, LRPC) và tỉ lệ tự nhiên trên trục hoành.</p>`,
    cam: { target: [ST.phil - 0.2, 0.3, 0], az: -2, el: 3, dist: 46 }, lit: 'philSRPC', look: {}, scene: 'phil',
    fig: "AD dịch chuyển; nền kinh tế trượt dọc theo SRPC",
  },
  {
    kicker: '5.2', title: "Kì vọng và dài hạn", sub: "vì sao sự đánh đổi không kéo dài",
    body: `
      <p class="lede">SRPC dịch chuyển khi <b>lạm phát kì vọng</b> thay đổi, hoặc khi tổng cung bị cú sốc. Trong dài hạn, nền kinh tế quay về tỉ lệ tự nhiên, tại mức lạm phát mà mọi người đã kì vọng.</p>
      <p>Hình diễn ra bốn bước, giống nhau trên cả hai đồ thị:</p>
      ${tbl(['', "GDP thực", "mức giá chung", 'unemployment', 'inflation'], Object.entries(P).map(([k, q]) => [k, d(q.y).replace(' billion', ' bn'), q.p, pc(q.u), pc(q.pi)]))}
      <ul>
        <li><b>A → B</b>: chính sách mở rộng dịch AD sang phải. Dọc theo SRPC<sub>1</sub>, thất nghiệp giảm xuống ${pc(P.B.u)} và lạm phát tăng lên ${pc(P.B.pi)}.</li>
        <li><b>B → C</b>: người lao động bắt đầu kì vọng lạm phát ${pc(M.EXP.pe1)} và đòi được lương danh nghĩa cao hơn. SRAS dịch sang trái, trở lại toàn dụng ở mức giá cao hơn; SRPC dịch lên (sang phải) thành SRPC<sub>2</sub>. Thất nghiệp trở về ${pc(EC.un)}, lạm phát vẫn ${pc(P.C.pi)}.</li>
        <li><b>C → D</b>: chính sách thắt chặt đẩy AD trở lại. Dọc theo SRPC<sub>2</sub>, thất nghiệp tăng lên ${pc(P.D.u)} trong khi lạm phát giảm xuống ${pc(P.D.pi)}: <b>giảm lạm phát</b> phải trả giá bằng một cuộc suy thoái.</li>
        <li><b>D → A</b>: kì vọng giảm, SRAS dịch sang phải, SRPC dịch xuống trở lại.</li>
      </ul>
      <p>Vậy LRPC thẳng đứng: trong dài hạn, chính sách làm dịch chuyển AD chỉ thay đổi lạm phát, không thay đổi thất nghiệp.</p>
      <p>Một <b>cú sốc cung tiêu cực</b> (giá dầu tăng vọt) dịch SRAS sang trái và SRPC sang phải: lạm phát cao hơn và thất nghiệp cao hơn cùng lúc, tức <b>lạm phát đình trệ</b>, như trong các cú sốc dầu mỏ năm 1973–74 và 1978–79. Bản thân sự thay đổi của tỉ lệ tự nhiên (chẳng hạn kết nối việc làm tốt hơn) dịch chuyển LRPC.</p>`,
    cam: { target: [ST.expect - 0.2, 0.3, 0], az: -2, el: 3, dist: 46 }, lit: 'expectSRPC', look: {}, scene: 'expect',
    fig: "A → B → C → D → A",
  },
  {
    kicker: '5.3', title: "Tăng trưởng cung tiền và lạm phát", sub: "thuyết số lượng tiền tệ",
    body: `
      <p class="lede">Trong dài hạn, lạm phát do cung tiền tăng nhanh hơn sản lượng thực gây ra.</p>
      <div class="eq">${tex(String.raw`M \times V = P \times Q`)}</div>
      <p><i>M</i> là cung tiền; <i>V</i>, <b>vòng quay của tiền</b>, là số lần mỗi đô la được chi tiêu cho hàng hóa cuối cùng trong một năm; <i>P</i> là mức giá; <i>Q</i> là sản lượng thực, nên <i>P</i> × <i>Q</i> là GDP danh nghĩa. Phương trình này đúng theo định nghĩa: vòng quay được đo bằng GDP danh nghĩa ÷ <i>M</i>. Trong một nền kinh tế giả định, lượng tiền ${d(Q.m0)} và GDP danh nghĩa ${d(Q.m0 * Q.v)} cho <i>V</i> = ${Q.v}.</p>
      <p><b>Thuyết số lượng tiền tệ</b> thêm hai giả định: vòng quay ổn định, và trong dài hạn sản lượng thực do các yếu tố thực (lao động, vốn, công nghệ) quyết định ở mức toàn dụng, không do tiền. Khi đó <i>P</i> phải thay đổi cùng <i>M</i>.</p>
      <p>Trong hình, cung tiền tăng gấp đôi lên ${d(2 * Q.m0)}. Khối màu xanh (<i>M</i> × <i>V</i>) tăng gấp đôi diện tích, nên khối màu đỏ (<i>P</i> × <i>Q</i>) cũng phải vậy. Trong một thời gian, sản lượng tăng trên mức tiềm năng (${d(QS.q)}, mức giá ${QS.p.toFixed(2)}): tiền không trung tính trong ngắn hạn. Sau đó sản lượng trở về ${d(Q.q0)} và chỉ có mức giá thay đổi: từ ${Q.p0.toFixed(2)} lên ${(2 * Q.p0).toFixed(2)}.</p>
      <p>Đó là <b>tính trung tính của tiền trong dài hạn</b>: thay đổi của cung tiền làm thay đổi các biến danh nghĩa (giá, lương danh nghĩa, GDP danh nghĩa) nhưng không làm thay đổi các biến thực (GDP thực, thất nghiệp, lãi suất thực).</p>`,
    cam: { target: [ST.qtm - 2.0, 0.6, 0], az: -8, el: 7, dist: 40 }, lit: 'pq', look: {}, scene: 'qtm',
    fig: "Tăng gấp đôi M thì về dài hạn P cũng tăng gấp đôi",
  },
  {
    kicker: '5.3', title: "Tăng trưởng cung tiền, tính theo tỉ lệ", sub: "từ thuyết số lượng tiền tệ đến tỉ lệ lạm phát",
    body: `
      <p class="lede">Viết dưới dạng tốc độ tăng trưởng, phương trình số lượng cho biết một tốc độ tăng cung tiền nhất định sẽ gây ra mức lạm phát nào.</p>
      <div class="eq">${tex(String.raw`\%\Delta M + \%\Delta V \approx \%\Delta P + \%\Delta Y`)}</div>
      <p>Các cột bên phải: nếu cung tiền tăng ${pc(M.RATES.m)} một năm, vòng quay không đổi (${pc(M.RATES.v)}) và GDP thực tăng ${pc(M.RATES.y)}, thì lạm phát xấp xỉ ${M.RATES.m} + ${M.RATES.v} − ${M.RATES.y} = ${pc(M.RATES.p)}. Cung tiền tăng ngang với tăng trưởng thực giữ giá gần như ổn định; cung tiền tăng vượt quá mức đó là lạm phát.</p>
      <p><b>Siêu lạm phát</b>, tức lạm phát hàng trăm hay hàng nghìn phần trăm một năm, luôn đi kèm việc chính phủ in tiền để chi tiêu khi không thể thu đủ thuế hoặc vay đủ.</p>
      <p>Lạm phát kì vọng cũng đi vào lãi suất: lãi suất danh nghĩa xấp xỉ lãi suất thực cộng lạm phát kì vọng. Trong dài hạn, cung tiền tăng nhanh hơn nghĩa là lãi suất danh nghĩa cao hơn, không phải thấp hơn; việc lãi suất giảm trong ngắn hạn (5.1) không kéo dài.</p>
      <p>Hai lưu ý. Trên thực tế vòng quay không cố định; nó thay đổi theo công nghệ tài chính và lãi suất, nên mối liên hệ giữa tiền và giá khá lỏng lẻo từng năm. Lý thuyết này nói về dài hạn.</p>`,
    cam: { target: [ST.qtm + 3.0, 0.4, 0], az: 3, el: 4, dist: 44 }, lit: 'rates', look: {}, scene: 'qtm',
    fig: "Tăng trưởng cung tiền trừ tăng trưởng sản lượng",
  },
  {
    kicker: '5.4', title: "Thâm hụt ngân sách chính phủ và nợ quốc gia", sub: "một dòng chảy và lượng tồn nó làm đầy",
    body: `
      <p class="lede"><b>Thâm hụt ngân sách</b> là phần chi tiêu của chính phủ vượt quá nguồn thu từ thuế trong một năm. <b>Nợ quốc gia</b> là tổng số tiền chính phủ còn nợ: tất cả các khoản thâm hụt trong quá khứ, trừ đi các khoản thặng dư.</p>
      ${tbl(['', "một năm", "theo thời gian"], [["thâm hụt hoặc thặng dư", "một <b>đại lượng dòng</b>: tính theo năm", "làm tăng hoặc giảm nợ"], ["nợ quốc gia", "một <b>đại lượng tồn kho</b>: tại một thời điểm", "sự tích lũy của vay mượn"]])}
      <p>Trong hình, một chính phủ giả định bắt đầu với khoản nợ ${d(D.d0)}. Thâm hụt của mỗi năm là một khối màu đỏ đổ vào bể; ở năm ${SUR + 1}, chính phủ có <b>thặng dư</b> ${d(-D.def[SUR])} (màu xanh) và khoản nợ giảm xuống. Sau ${D.def.length} năm, khoản nợ là ${d(M.DEBT_END)}: ${d(D.d0)} cộng tổng các khoản thâm hụt trừ đi khoản thặng dư.</p>
      <p>Thâm hụt được tài trợ bằng vay nợ: Kho bạc bán trái phiếu (chứng khoán Kho bạc) cho công chúng, ngân hàng và người mua nước ngoài. Khoản nợ chính là số trái phiếu đang lưu hành đó, và nó phát sinh <b>lãi</b>, bản thân khoản lãi này cũng là chi tiêu của chính phủ. Lưu ý: chính phủ liên bang Hoa Kỳ có thặng dư lần gần nhất vào năm 2001 và thâm hụt mọi năm kể từ đó.</p>
      <p>Thâm hụt mở rộng trong thời kì suy thoái mà không cần luật mới nào: thu thuế giảm và các khoản chuyển giao tăng (các cơ chế ổn định tự động). Thâm hụt <b>cơ cấu</b>, tức thâm hụt vẫn còn ở mức toàn dụng lao động, là loại làm nợ tăng nhanh hơn nền kinh tế. Điều quan trọng với gánh nặng nợ là so sánh nợ với nền kinh tế phải gánh nó, tức tỉ lệ nợ trên GDP, và khoản vay đã được dùng để chi cho việc gì.</p>
`,
    cam: { target: [ST.debt - 1.8, 0.6, 0], az: -4, el: 5, dist: 38 }, lit: 'stock', look: {}, scene: 'debt',
    fig: "Thâm hụt làm đầy khoản nợ",
  },
  {
    kicker: '5.5', title: "Hiệu ứng lấn át", sub: "vay nợ của chính phủ và lãi suất thực",
    body: `
      <p class="lede"><b>Hiệu ứng lấn át</b>: việc chính phủ đi vay làm tăng lãi suất thực và đầu tư tư nhân giảm.</p>
      <p>Chính phủ tài trợ thâm hụt trong <b>thị trường vốn vay</b>. Trong hình, chính phủ vay ${d(M.LF.bMax)}:</p>
      <ol>
        <li>Cầu về vốn vay dịch phải một đoạn ${d(M.LF.bMax)} (góc trên bên trái).</li>
        <li>Lãi suất thực tăng từ ${pc(LF0.r, 1)} lên ${pc(LF1.r, 1)} (màu xanh).</li>
        <li>Lượng vốn được cho vay tăng từ ${d(LF0.q)} lên ${d(LF1.q)}: lãi suất cao hơn thu hút thêm tiết kiệm.</li>
        <li>Nhưng những người vay tư nhân, đối mặt với lãi suất cao hơn, cắt giảm vay: đầu tư tư nhân giảm từ ${d(LF0.inv)} xuống ${d(LF1.inv)} (góc trên bên phải). ${d(LF0.inv - LF1.inv)} đầu tư bị lấn át.</li>
      </ol>
      <p>Kết quả này thường được vẽ theo cách khác: thâm hụt là tiết kiệm công âm, nên tiết kiệm quốc gia giảm và <b>cung</b> vốn vay dịch trái. Cả hai đồ thị đều cho thấy lãi suất thực cao hơn và đầu tư tư nhân thấp hơn; hãy vẽ theo cách mà đề bài mô tả và giữ nhất quán.</p>
      <p>Lãi suất thực tăng cũng thu hút vốn nước ngoài, làm đồng tiền lên giá và giảm xuất khẩu ròng (Chương 6).</p>
      <p>Hiệu ứng lấn át bù trừ một phần chính sách tài khóa mở rộng: mức dịch chuyển của AD nhỏ hơn mức mà riêng số nhân sẽ cho. Hiệu ứng này nhỏ trong một cuộc suy thoái sâu, khi nhu cầu vay tư nhân yếu và tiết kiệm nhàn rỗi; nó lớn nhất gần mức toàn dụng lao động.</p>
`,
    cam: { target: [ST.crowd - 0.7, 4.4, 0], az: -3, el: 3, dist: 33 }, lit: 'lf', look: {}, scene: 'crowd',
    fig: "Vay mượn làm tăng lãi suất thực",
  },
  {
    kicker: '5.5', title: "Chi phí dài hạn của hiệu ứng lấn át", sub: "ít tư bản hơn, tăng trưởng chậm hơn",
    body: `
      <p class="lede">Đầu tư là thứ xây dựng nên dự trữ tư bản. Hiệu ứng lấn át hôm nay nghĩa là ít tư bản hơn, và ít sản lượng hơn, về sau.</p>
      <p>Hãy lần theo chuỗi đến cuối: thâm hụt → lãi suất thực cao hơn → đầu tư tư nhân thấp hơn → dự trữ tư bản vật chất nhỏ hơn → sản lượng tiềm năng tăng chậm hơn: LRAS dịch phải chậm hơn so với trường hợp không có thâm hụt.</p>
      <p>Đồ thị phía dưới chỉ mang tính minh họa. Nếu không có thâm hụt, sản lượng tiềm năng tăng ${pc(G1, 1)} một năm và đạt ${d(Y20a)} sau ${M.LF.years} năm. Nếu ${d(LF0.inv - LF1.inv)} đầu tư bị lấn át làm tăng trưởng chậm lại còn ${pc(G2, 1)}, sản lượng đạt ${d(Y20b)}: thấp hơn ${d(Y20a - Y20b)}, mỗi năm kể từ đó. Những chênh lệch nhỏ về tốc độ tăng trưởng sẽ cộng dồn (5.6).</p>
      <p>Ba yếu tố có thể thay đổi kết luận này:</p>
      <ul>
        <li><b>Khoản vay mua gì.</b> Chi cho tư bản công (đường sá, nghiên cứu) hoặc nguồn nhân lực (giáo dục) có thể nâng năng suất đủ để bù cho phần tư bản tư nhân bị mất.</li>
        <li><b>Tình trạng của nền kinh tế.</b> Khi còn nguồn lực nhàn rỗi, hiệu ứng lấn át nhỏ; vay nợ có thể tăng sản lượng mà không lấn át nhiều đầu tư.</li>
        <li><b>Gánh nặng lãi.</b> Nợ lớn hơn nghĩa là trả lãi nhiều hơn, do những người nộp thuế tương lai chi trả, và làm ngân sách tương lai có ít dư địa hơn.</li>
      </ul>
`,
    cam: { target: [ST.crowd - 0.6, 0.4, 0], az: 3, el: 3, dist: 47 }, lit: 'paths', look: {}, scene: 'crowd',
    fig: "Đầu tư ít hơn, quỹ đạo thấp hơn",
  },
  {
    kicker: '5.6', title: "Tăng trưởng kinh tế", sub: "năng lực sản xuất lớn hơn: PPC và LRAS dịch ra ngoài",
    body: `
      <p class="lede"><b>Tăng trưởng kinh tế</b> là sự gia tăng bền vững của GDP thực bình quân đầu người, khi năng lực sản xuất của nền kinh tế tăng lên.</p>
      <p>Nguồn gốc của nó là các nguồn lực của nền kinh tế và mức độ sử dụng chúng hiệu quả:</p>
      <ul>
        <li><b>Tư bản vật chất</b>: máy móc, nhà xưởng, đường sá, các công cụ người lao động sử dụng.</li>
        <li><b>Nguồn nhân lực</b>: kiến thức và kĩ năng của người lao động, có được từ giáo dục và đào tạo.</li>
        <li><b>Công nghệ</b>: những cách kết hợp các đầu vào tốt hơn, nhờ nghiên cứu và phát minh.</li>
        <li>Ngoài ra còn có tài nguyên thiên nhiên và quy mô lực lượng lao động.</li>
      </ul>
      <p><b>Năng suất</b>, sản lượng trên mỗi lao động (hoặc mỗi giờ làm việc), là chìa khóa: nhiều tư bản hơn trên mỗi lao động, kĩ năng cao hơn và công nghệ tốt hơn đều làm tăng năng suất, và đó là điều giúp GDP thực bình quân đầu người tăng.</p>
      <p>Tăng trưởng thể hiện trên hai đồ thị. <b>Đường giới hạn khả năng sản xuất</b> dịch ra ngoài. <b>LRAS dịch phải</b>: trong hình, mỗi nguồn trong ba nguồn thêm ${pc(100 * M.GR.each)} năng lực sản xuất, và sản lượng tiềm năng tăng từ ${d(EC.yf)} lên ${d(EC.yf * KMAX)}.</p>
      <p>Hãy phân biệt tăng trưởng với chu kì kinh doanh. Sự phục hồi sau suy thoái đưa nền kinh tế từ bên trong PPC ra đến biên của nó, và quay lại gần LRAS; còn tăng trưởng làm chính PPC và LRAS dịch chuyển.</p>
      <p>Những lựa chọn hiện tại thúc đẩy tăng trưởng: một nền kinh tế sản xuất nhiều tư liệu sản xuất hơn hôm nay (một điểm cao hơn trên PPC) phải từ bỏ tiêu dùng hiện tại và sẽ có PPC nằm xa hơn về sau.</p>
`,
    cam: { target: [ST.growth - 0.6, -0.9, 0], az: -3, el: 4, dist: 44 }, lit: 'ppc', look: {}, scene: 'growth',
    fig: "PPC và LRAS dịch chuyển ra ngoài",
  },
  {
    kicker: '5.6', title: "Tốc độ tăng trưởng cộng dồn", sub: "quy tắc 70",
    body: `
      <p class="lede">Tăng trưởng có tính cộng dồn: tăng trưởng của mỗi năm được áp dụng trên một nền lớn hơn. Những chênh lệch nhỏ về tốc độ tăng trưởng trở thành chênh lệch lớn về mức sống.</p>
      <p><b>Tốc độ tăng trưởng</b> của GDP thực bình quân đầu người là phần trăm thay đổi của nó từ năm này sang năm sau. GDP thực bình quân đầu người tăng xấp xỉ bằng tốc độ tăng trưởng của GDP thực trừ đi tốc độ tăng dân số.</p>
      <p><b>Quy tắc 70</b> ước tính một đại lượng cần bao lâu để tăng gấp đôi:</p>
      <div class="eq">${tex(String.raw`\text{years to double} \approx \frac{70}{\text{annual growth rate (\%)}}`)}</div>
      ${tbl(["tăng trưởng mỗi năm", "quy tắc 70", 'exactly', `sau ${M.R70.years} năm`], M.R70.g.map(g => [pc(g, g % 1 ? 1 : 0), `${M.rule70(g).toFixed(0)} years`, `${M.doubling(g).toFixed(1)} years`, `× ${((1 + g / 100) ** M.R70.years).toFixed(1)}`]))}
      <p>Hình vẽ cả ba trường hợp trong ${M.R70.years} năm, với một quả bóng tại mỗi lần tăng gấp đôi. Ở mức ${pc(M.R70.g[0])}, GDP thực bình quân đầu người tăng gấp đôi một lần trong một đời người; ở mức ${pc(M.R70.g[2], 1)}, nó tăng gấp đôi ba lần hoặc hơn.</p>
      <p>Quy tắc này cũng áp dụng cho mọi đại lượng khác tăng với tốc độ đều: giá cả với tỉ lệ lạm phát đều (ở mức 7%, mức giá tăng gấp đôi sau khoảng ${M.rule70(7).toFixed(0)} năm), hoặc tiền tiết kiệm với lãi suất đều.</p>
`,
    cam: { target: [ST.rule70 - 0.4, 0.2, 0], az: -2, el: 3, dist: 29 }, lit: 'fast', look: {}, scene: 'rule70',
    fig: "Tăng gấp đôi, rồi lại gấp đôi",
  },
  {
    kicker: '5.7', title: "Chính sách công và tăng trưởng kinh tế", sub: "các chính sách làm tăng năng lực sản xuất",
    body: `
      <p class="lede">Các chính sách nâng cao năng suất, hoặc các động lực làm việc, tiết kiệm và đầu tư, làm LRAS dịch sang phải. Chúng thường được gọi là chính sách <b>phía cung</b>.</p>
      <ul>
        <li><b>Đầu tư vào nguồn nhân lực</b>: giáo dục công, đào tạo nghề, hỗ trợ sinh viên.</li>
        <li><b>Cơ sở hạ tầng</b>: đường sá, cảng, internet băng thông rộng, lưới điện: tư bản công giúp tư bản tư nhân hiệu quả hơn.</li>
        <li><b>Nghiên cứu và phát triển</b>: nghiên cứu công, cùng trợ cấp hoặc tín dụng thuế cho nghiên cứu tư nhân.</li>
        <li><b>Khuyến khích tiết kiệm và đầu tư</b>: giảm thuế đối với tiết kiệm hoặc đầu tư, <b>tín dụng thuế đầu tư</b>; thuế suất biên đối với thu nhập thấp hơn, để tăng phần thưởng cho việc làm việc (quy mô của các tác động này còn được tranh luận).</li>
        <li><b>Thể chế</b>: quyền sở hữu được bảo đảm, hợp đồng có thể thực thi và quy tắc ổn định, khiến đầu tư dài hạn đáng giá.</li>
      </ul>
      <p>Những chính sách như vậy tác động lên cả hai phía của mô hình. Trong hình, bản thân khoản chi tiêu làm AD tăng trước (màu xanh): sản lượng tăng lên ${d(M.POL1.y)} và mức giá lên ${M.POL1.p}, trên mức toàn dụng lao động. Khi tư bản, kĩ năng và công nghệ mới được đưa vào sử dụng, LRAS và SRAS dịch phải một đoạn ${d(M.POL.dyf)}, và nền kinh tế ổn định tại ${d(M.POL2.y)} với mức giá trở lại ${M.POL2.p}.</p>
      <p>Đó là điểm khác biệt với chính sách phía cầu: chỉ dịch AD thì làm tăng sản lượng trong ngắn hạn và chỉ làm tăng giá trong dài hạn. Dịch LRAS làm tăng sản lượng vĩnh viễn, và có thể làm vậy mà không gây lạm phát.</p>
      <p>Chính sách có chi phí: thuế để chi trả ngay bây giờ, hoặc vay nợ có thể lấn át đầu tư tư nhân (5.5). Chính sách có làm tăng trưởng tăng lên xét tổng thể hay không phụ thuộc vào mức độ hiệu quả của thứ mà nó chi trả.</p>
`,
    cam: { target: [ST.policy - 0.3, 0.3, 0], az: -3, el: 3, dist: 34 }, lit: 'polAS', look: {}, scene: 'policy',
    fig: "Cầu trước, rồi đến năng lực sản xuất",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const ch = s => M.chainAt(M.uOf(s, 'chain'));
const ex = s => M.expectAt(M.uOf(s, 'expect'));
const pp = s => M.philAt(M.uOf(s, 'phil'));
const cr = s => M.crowdAt(M.uOf(s, 'crowd'));
const qt = s => M.qtmAt(M.uOf(s, 'qtm'));
const db = s => M.debtAt(M.uOf(s, 'debt'));
const gr = s => M.growthAt(M.uOf(s, 'growth'));
const po = s => M.policyAt(M.uOf(s, 'policy'));
const gp = s => M.gapAt(M.uOf(s, 'gap'));
const eqFacts = q => [["GDP thực", d(q.y)], ["mức giá chung", q.p.toFixed(1)], ["chênh lệch sản lượng", d(q.y - EC.yf)]];
const ppFacts = p => [['unemployment', pc(p.u, 1)], ['inflation', pc(p.pi, 1)], ["lạm phát kì vọng", pc(p.pe, 1)]];
const asText = "SRAS dốc lên: khi tiền lương danh nghĩa cố định trong một thời gian, giá cao hơn làm việc sản xuất thêm có lợi nhuận. LRAS thẳng đứng tại mức sản lượng toàn dụng lao động: trong dài hạn, sản lượng do nguồn lực và công nghệ quyết định.";
export const PLATES = {
  ms: { text: "Cung tiền, do ngân hàng trung ương quyết định. Việc mua trái phiếu trên thị trường mở làm tăng dự trữ của các ngân hàng, và cung tiền tăng: MS dịch phải.", facts: s => { const c = ch(s); return [["cung tiền", d(c.m)], ["lãi suất", pc(c.i, 2)]]; } },
  md: { text: "Cầu tiền: lượng tiền mà mọi người muốn nắm giữ. Lãi suất danh nghĩa cao hơn làm việc nắm giữ tiền tốn kém hơn, nên lượng tiền được nắm giữ ít đi.", facts: () => [['at ' + d(CH.m0), pc(CH.i0)], ['at ' + d(CH.m1), pc(M.I1)]] },
  inv: { text: "Cầu đầu tư: các doanh nghiệp đầu tư vào những dự án sinh lời cao hơn lãi suất. Lãi suất thấp hơn làm nhiều dự án đáng thực hiện hơn.", facts: s => { const c = ch(s); return [["mức thuế suất phải chịu", pc(c.ib, 2)], ['investment', d(c.inv)], ['change', d(c.inv - CH.inv0)]]; } },
  rate: { text: "Lãi suất được xác định trên thị trường tiền tệ là lãi suất mà các doanh nghiệp phải đối mặt khi vay để đầu tư: nó truyền tác động của chính sách tiền tệ đến chi tiêu.", facts: s => [["lãi suất", pc(ch(s).i, 2)]] },
  ad: { text: "Tổng cầu. Đầu tư tăng, được khuếch đại qua tiêu dùng, làm AD dịch sang phải một đoạn bằng thay đổi trong chi tiêu nhân với số nhân.", facts: s => { const c = ch(s); return [['multiplier', `${M.MULT}`], ["dịch chuyển hoàn toàn", d(M.AD_SHIFT)], ...eqFacts(c)]; } },
  as1: { text: asText, facts: () => [["sản lượng ở mức toàn dụng", d(EC.yf)]] },
  gapL: { text: "Chênh lệch suy thoái: sản lượng thấp hơn mức toàn dụng. Chính sách tài khóa hoặc tiền tệ mở rộng làm AD dịch sang phải.", facts: s => eqFacts(gp(s).left) },
  gapLS: { text: asText, facts: () => [["sản lượng ở mức toàn dụng", d(EC.yf)]] },
  gapR: { text: "Chênh lệch lạm phát: sản lượng cao hơn mức toàn dụng, giá tăng. Chính sách thắt chặt làm AD dịch sang trái.", facts: s => eqFacts(gp(s).right) },
  gapRS: { text: asText, facts: () => [["sản lượng ở mức toàn dụng", d(EC.yf)]] },
  philAD: { text: "AD dịch chuyển sang phải rồi sang trái: tác động của chính sách mở rộng và thắt chặt trong ngắn hạn.", facts: s => eqFacts(pp(s)) },
  philAS: { text: asText, facts: () => [["sản lượng ở mức toàn dụng", d(EC.yf)]] },
  philSRPC: { text: "Đường Phillips ngắn hạn, với một tỉ lệ lạm phát kì vọng cho trước. Những thay đổi của AD làm nền kinh tế di chuyển dọc theo đường này.", facts: s => ppFacts(pp(s)) },
  philLRPC: { text: "Đường Phillips dài hạn: thẳng đứng tại tỉ lệ thất nghiệp tự nhiên, khi nền kinh tế ở mức sản lượng toàn dụng.", facts: () => [["tỉ lệ tự nhiên", pc(EC.un)]] },
  expectAD: { text: "AD: sang phải từ A đến B, rồi quay lại từ C đến D.", facts: s => [['point', ex(s).at], ...eqFacts(ex(s))] },
  expectAS: { text: "SRAS dịch sang trái khi người lao động và doanh nghiệp kì vọng giá cao hơn (B → C), rồi dịch lại sang phải khi kì vọng giảm (D → A). Đường màu xám là vị trí ban đầu.", facts: s => [['point', ex(s).at], ["mức giá chung", ex(s).p.toFixed(1)]] },
  expectSRPC: { text: "SRPC dịch lên khi lạm phát kì vọng tăng và dịch xuống khi nó giảm. Nó cắt LRPC tại tỉ lệ lạm phát kì vọng.", facts: s => [['point', ex(s).at], ...ppFacts(ex(s))] },
  expectLRPC: { text: "Thẳng đứng tại tỉ lệ thất nghiệp tự nhiên: về dài hạn, thất nghiệp quay về mức này dù tỉ lệ lạm phát là bao nhiêu.", facts: () => [["tỉ lệ tự nhiên", pc(EC.un)]] },
  mv: { text: "Lượng tiền nhân với tốc độ lưu thông: tổng chi tiêu cho hàng hóa cuối cùng trong một năm. Chiều rộng là M, chiều cao là V.", facts: s => { const q = qt(s); return [['M', d(q.m)], ['V', `${q.v}`], ["M × V", d(q.m * q.v)]]; } },
  pq: { text: "Mức giá nhân với sản lượng thực: GDP danh nghĩa. Chiều rộng là Q, chiều cao là P. Diện tích của nó luôn bằng M × V.", facts: s => { const q = qt(s); return [['P', q.p.toFixed(3)], ['Q', d(q.q)], ["P × Q", d(q.p * q.q)]]; } },
  rates: { text: "Phương trình số lượng tiền theo tốc độ tăng: %ΔM + %ΔV ≈ %ΔP + %ΔY.", facts: () => [["tăng trưởng cung tiền", pc(M.RATES.m)], ['velocity', pc(M.RATES.v)], ["tăng trưởng thực", pc(M.RATES.y)], ['inflation', pc(M.RATES.p)]] },
  flow: { text: "Cán cân ngân sách mỗi năm: thâm hụt (chi lớn hơn thu) hoặc, trong một năm nào đó, thặng dư. Là đại lượng dòng, đo theo năm.", facts: s => { const a = db(s); return a.k < D.def.length ? [['year', `${a.k + 1}`], [D.def[a.k] > 0 ? 'deficit' : 'surplus', d(Math.abs(D.def[a.k]))]] : [["thâm hụt, tất cả các năm", d(D.def.filter(v => v > 0).reduce((x, y) => x + y, 0))], ['surplus', d(-D.def[SUR])]]; } },
  stock: { text: "Nợ quốc gia: lượng trái phiếu chính phủ đang lưu hành, bằng tổng các khoản thâm hụt trong quá khứ trừ đi các khoản thặng dư.", facts: s => [["nợ hiện tại", d(db(s).debt)], ["lúc đầu", d(D.d0)], ["sau 8 năm", d(M.DEBT_END)]] },
  year: { text: "Khoản vay của năm nay, được cộng vào nợ. Thặng dư sẽ trả lại một phần nợ.", facts: s => { const a = db(s); return a.k < D.def.length ? [['year', `${a.k + 1}`], ['balance', d(-D.def[a.k])]] : [['', "tất cả các năm trong"]]; } },
  lf: { text: "Cầu về quỹ cho vay: những người đi vay tư nhân, cộng với chính phủ khi thâm hụt. Việc vay của chính phủ làm đường cầu dịch sang phải.", facts: s => { const c = cr(s); return [["vay nợ của chính phủ", d(c.b)], ["lãi suất thực", pc(c.r, 2)], ["vốn cho vay", d(c.q)]]; } },
  lfS: { text: "Cung quỹ cho vay: tiết kiệm. Càng nhiều tiền được tiết kiệm và cho vay khi lãi suất thực cao hơn.", facts: s => [['saving', d(cr(s).saving)]] },
  pinv: { text: "Cầu đầu tư tư nhân. Ở mức lãi suất thực cao hơn, doanh nghiệp vay ít hơn: đầu tư bị lấn át.", facts: s => { const c = cr(s); return [["đầu tư tư nhân", d(c.inv)], ["bị lấn át", d(LF0.inv - c.inv)]]; } },
  rrate: { text: "Lãi suất thực, giống nhau với mọi người đi vay trên thị trường.", facts: s => [["lãi suất thực", pc(cr(s).r, 2)]] },
  paths: { text: "Sản lượng tiềm năng trong 20 năm, minh họa: màu xám khi không có thâm hụt, màu đỏ khi có khoản đầu tư bị lấn át.", facts: s => { const c = cr(s); return [['growth', pc(M.growthOf(c.b), 2)], [`sau ${M.LF.years} năm`, d(M.pathY(c.b, M.LF.years))], ["không có thâm hụt", d(Y20a)]]; } },
  ppc: { text: "Đường giới hạn khả năng sản xuất (PPC): lượng tối đa nền kinh tế có thể làm ra về tư bản và hàng tiêu dùng. Tăng trưởng đẩy đường này ra ngoài.", facts: s => [['capacity', `× ${gr(s).k.toFixed(2)}`]] },
  sources: { text: "Ba nguồn tăng trưởng, được thêm lần lượt: tư bản vật chất, vốn nhân lực, công nghệ.", facts: s => M.GR.steps.map((n, i) => [n, `+${(100 * M.GR.each * gr(s).st[i]).toFixed(0)}%`]) },
  lras: { text: "Tổng cung dài hạn, thẳng đứng tại mức sản lượng tiềm năng. Tăng trưởng làm nó dịch sang phải.", facts: s => [["sản lượng tiềm năng", d(EC.yf * gr(s).k)]] },
  slow: { text: `Tăng trưởng ${M.R70.g[0]}% một năm: gấp đôi sau khoảng ${M.rule70(M.R70.g[0]).toFixed(0)} năm.`, facts: () => [['exactly', `${M.doubling(M.R70.g[0]).toFixed(1)} years`], [`after ${M.R70.years}`, `× ${((1 + M.R70.g[0] / 100) ** M.R70.years).toFixed(2)}`]] },
  mid: { text: `Tăng trưởng ${M.R70.g[1]}% một năm: gấp đôi sau khoảng ${M.rule70(M.R70.g[1]).toFixed(0)} năm.`, facts: () => [['exactly', `${M.doubling(M.R70.g[1]).toFixed(1)} years`], [`after ${M.R70.years}`, `× ${((1 + M.R70.g[1] / 100) ** M.R70.years).toFixed(2)}`]] },
  fast: { text: `Tăng trưởng ${M.R70.g[2]}% một năm: gấp đôi sau khoảng ${M.rule70(M.R70.g[2]).toFixed(0)} năm.`, facts: () => [['exactly', `${M.doubling(M.R70.g[2]).toFixed(1)} years`], [`after ${M.R70.years}`, `× ${((1 + M.R70.g[2] / 100) ** M.R70.years).toFixed(2)}`]] },
  cursor: { text: "Các năm đã qua: mỗi đường là GDP thực bình quân đầu người, tính theo bội số so với lúc bắt đầu.", facts: s => { const t = M.r70At(M.uOf(s, 'rule70')); return [['year', t.toFixed(0)], ...M.R70.g.map(g => [`${g}%`, `× ${((1 + g / 100) ** t).toFixed(2)}`])]; } },
  polAD: { text: "AD, tăng trước tiên nhờ chi tiêu cho đường sá, trường học và nghiên cứu.", facts: s => eqFacts(po(s)) },
  polAS: { text: "LRAS và SRAS dịch sang phải khi tư bản, kĩ năng và công nghệ mới nâng năng lực sản xuất. Các đường màu xám là vị trí ban đầu.", facts: s => { const p = po(s); return [["sản lượng tiềm năng", d(p.yf)], ["GDP thực", d(p.y)], ["mức giá chung", p.p.toFixed(1)]]; } },
};
