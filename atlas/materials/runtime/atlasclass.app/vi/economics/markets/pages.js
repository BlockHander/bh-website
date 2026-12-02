// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 1.33
const usd = v => `$${v.toFixed(2)}`, $ = v => `$${g(v)}`;
const pc = v => `${g(Math.abs(v) * 100).toFixed(1)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const E0 = M.E0, MK = M.MK, G = M.GRP;
const cam1 = (key, az = -3, el = 3) => ({ target: [ST[key] + 0.2, 0.2, 0], az, el, dist: 29 });
const cam2 = (key, az = -3, el = 3) => ({ target: [ST[key], 0.2, 0], az, el, dist: 37 });

const sumP = [2, 4, 6, 8];
const sumTable = tbl(['price', ...sumP.map(usd)], [[G[0].name, ...sumP.map(p => M.qg(0, p))], [G[1].name, ...sumP.map(p => M.qg(1, p))], ['market', ...sumP.map(p => M.qd(p))]]);
const supP = [2, 3, 4, 5, 6];
const supTable = tbl(['price', ...supP.map(usd)], [["lượng cung", ...supP.map(p => M.qs(p))]]);
const trP = [1, 2, 3, 4, 5, 6, 7, 8, 9];
const trTable = tbl(["<i>P</i>", ...trP.map(p => `$${p}`)], [["<i>Q</i><sub>d</sub>", ...trP.map(p => M.qd(p))], ['TR', ...trP.map(p => M.TR(p))]]);
const [[a1, a2], [m1, m2], [b1, b2]] = M.PED.cases;
const UP = M.UP, CE = M.CEIL, FL = M.FLOOR, TX = M.TX, SB = M.SB, QT = M.QT, FR = M.FREE, TF = M.TARIFF, EX = M.EXPORT;
const tariffP = M.TRD.pw + M.TRD.tariff;
const dwlMake = (tariffP - M.TRD.pw) * (M.qs(tariffP) - M.qs(M.TRD.pw)) / 2, dwlBuy = (tariffP - M.TRD.pw) * (M.qd(M.TRD.pw) - M.qd(tariffP)) / 2;
const incTable = tbl(['good', `lượng cầu khi thu nhập tăng ${M.INC.dI}%`, "độ co giãn của cầu theo thu nhập", ''], M.INC.goods.map(([n, q], i) => [n, `${q > 0 ? '+' : '−'}${Math.abs(q)}%`, g(M.INC_E[i]).toString().replace('-', '−'), M.INC_E[i] < 0 ? 'inferior' : M.INC_E[i] > 1 ? "thông thường, xa xỉ" : "thông thường, thiết yếu"]));
const crossTable = tbl(['good', `lượng cầu khi ${M.CROSS.of} tăng ${M.CROSS.dP}%`, "độ co giãn chéo của cầu theo giá", ''], M.CROSS.goods.map(([n, q], i) => [n, q ? `${q > 0 ? '+' : '−'}${Math.abs(q)}%` : '0%', g(M.CROSS_E[i]).toString().replace('-', '−'), M.CROSS_E[i] > 0 ? 'substitute' : M.CROSS_E[i] < 0 ? 'complement' : 'unrelated']));
const surpTable = (rows) => tbl(['', "thặng dư tiêu dùng", "thặng dư sản xuất", 'government', "tổn thất vô ích"], rows.map(r => r.map((c, i) => i ? (typeof c === 'number' ? `$${g(c)}` : c) : c)));

export const PAGES = [
  {
    kicker: "Chương 2", title: "Cung và cầu", sub: "giá cả, độ co giãn và thặng dư",
    body: `
      <p class="lede">Giá thị trường không do ai ấn định, thế nhưng nó trả lời được ai có hàng hóa và ai làm ra nó.</p>
      <p>Hình là một thị trường giả định về các lát pizza ở một thị trấn đại học: giá tính bằng đô la một lát, lượng tính bằng nghìn lát mỗi tuần. Cầu của người mua dốc xuống, cung của người bán dốc lên, và chúng cắt nhau tại ${usd(E0.P)} và ${E0.Q} nghìn lát.</p>
      <p>Hãy đi dọc các lát từ lát đầu tiên đến lát thứ ${E0.Q} nghìn. Mỗi lát có giá trị với một người mua nào đó cao hơn ${usd(E0.P)} đã trả (màu đỏ: <b>thặng dư tiêu dùng</b>), và tốn một người bán nào đó ít hơn ${usd(E0.P)} nhận được để làm ra (màu xanh: <b>thặng dư sản xuất</b>). Hai diện tích này là giá trị của thị trường với những người trong đó.</p>
      <p>Chương này dựng bức tranh đó rồi dùng nó: người mua và người bán phản ứng với giá đến đâu (<b>độ co giãn</b>), điều gì làm dịch chuyển điểm cân bằng, và thuế, kiểm soát giá, trợ cấp, hạn ngạch và thuế quan tác động ra sao lên hai diện tích đó. Hầu hết các câu trả lời quy về một hình: tam giác <b>tổn thất vô ích</b>.</p>
      <p>Đây là Phần 2 của AP Microeconomics, chiếm 20–25% phần trắc nghiệm, và là đồ thị mà hầu hết các câu hỏi tự luận được vẽ trên đó.</p>`,
    cam: cam1('surplus', -14, 8), lit: 'cs', look: {}, scene: 'surplus',
    fig: "Thị trường đáng giá bao nhiêu",
  },
  {
    kicker: '2.1', title: "Yêu sách", sub: "luật cầu, và cầu thị trường",
    body: `
      <p class="lede"><b>Cầu</b> là lượng hàng người mua sẵn lòng và có khả năng mua ở mỗi mức giá, các yếu tố khác không đổi. <b>Luật cầu</b>: một thay đổi trong giá của chính hàng hóa làm lượng cầu thay đổi theo chiều ngược lại.</p>
      <p>Người mua phản ứng với các <b>động cơ</b>, chẳng hạn giá cả, trong các <b>ràng buộc</b>: thu nhập, thời gian của họ, cùng luật pháp và quy định. Và thị trường cần <b>quyền sở hữu</b>: không ai trả tiền cho một lát mà người bán không có quyền bán, hoặc người mua không có quyền giữ.</p>
      <p>Vì sao đường cầu dốc xuống:</p>
      <ul>
        <li><b>Hiệu ứng thay thế</b>: một lát đắt hơn khiến bánh mì kẹp thịt và sandwich tương đối rẻ hơn, nên người mua chuyển sang.</li>
        <li><b>Hiệu ứng thu nhập</b>: một lát đắt hơn khiến cùng thu nhập mua được ít hơn.</li>
        <li><b>Hữu dụng biên giảm dần</b>: mỗi lát thêm mang lại ít thỏa mãn hơn lát trước, nên người mua trả ít hơn cho nhiều hơn. Vì thế đường cầu cũng là đường <b>lợi ích biên</b>.</li>
      </ul>
      <p>Thay đổi về giá làm người mua di chuyển <b>dọc theo</b> đường cong: một thay đổi trong lượng cầu, không bao giờ là một dịch chuyển.</p>
      <p><b>Cầu thị trường</b> là tổng cầu của mọi người mua: ở mỗi mức giá, cộng các lượng theo chiều ngang. Hình cộng hai nhóm (đỏ và xanh) ở mỗi mức giá:</p>
      ${sumTable}`,
    cam: cam1('demand'), lit: 'sum', look: {}, scene: 'demand',
    fig: "Cầu thị trường, cộng theo chiều ngang",
  },
  {
    kicker: '2.1', title: "Dịch chuyển của cầu", sub: "các nhân tố quyết định cầu",
    body: `
      <p class="lede">Thay đổi ở bất cứ điều gì ngoài giá của chính hàng hóa đều làm dịch chuyển cả đường cầu: một <b>sự tăng cầu</b> (sang phải) hoặc một <b>sự giảm cầu</b> (sang trái).</p>
      <p><b>Các nhân tố quyết định cầu</b>:</p>
      <ul>
        <li><b>Thị hiếu</b> và sở thích.</li>
        <li><b>Thu nhập</b>: thu nhập cao hơn làm tăng cầu về <b>hàng hóa thông thường</b> và làm giảm cầu về <b>hàng hóa thứ cấp</b> (nhãn hiệu cửa hàng, chuyến xe buýt).</li>
        <li><b>Giá của hàng hóa liên quan</b>: <b>hàng thay thế</b> đắt hơn làm tăng cầu; <b>hàng bổ sung</b> đắt hơn làm giảm cầu.</li>
        <li><b>Kỳ vọng</b> về giá hoặc thu nhập trong tương lai.</li>
        <li><b>Số lượng người mua</b>.</li>
      </ul>
      <p>Trong hình, giá giữ ở ${usd(E0.P)} trong khi đường cong dịch chuyển ${M.DSH.by} nghìn lát sang bên này hoặc bên kia: lượng cầu tại ${usd(E0.P)} đi từ ${E0.Q} đến ${M.qd(E0.P, M.DSH.by)} hoặc đến ${M.qd(E0.P, -M.DSH.by)}. Mỗi lần, hình nêu tên nguyên nhân.</p>
      <p>“Cầu” là cả đường cong; “lượng cầu” là một điểm trên đó. Hãy tách bạch chúng trong mọi câu trả lời: một nhân tố quyết định làm thay đổi cầu; giá làm thay đổi lượng cầu.</p>`,
    cam: cam1('dshift'), lit: 'd1', look: {}, scene: 'dshift',
    fig: "Chính đường cong dịch chuyển",
  },
  {
    kicker: '2.2', title: "Cung", sub: "luật cung và các yếu tố làm cung dịch chuyển",
    body: `
      <p class="lede"><b>Cung</b> là lượng hàng người bán sẵn lòng và có khả năng bán ở mỗi mức giá. <b>Luật cung</b>: thay đổi trong giá của chính hàng hóa làm lượng cung thay đổi cùng chiều, một sự di chuyển dọc theo đường cung.</p>
      ${supTable}
      <p>Giá cao hơn khiến việc sản xuất nhiều hơn đáng giá, dù mỗi lát thêm tốn nhiều hơn để làm. <b>Cung thị trường</b> là tổng cung của mọi người bán ở mỗi mức giá, được cộng theo chiều ngang như cầu, và nó dốc lên.</p>
      <p>Người bán phản ứng với các động cơ và công nghệ. <b>Các nhân tố quyết định cung</b> làm dịch chuyển đường cong:</p>
      <ul>
        <li><b>Giá đầu vào</b>: phô mai đắt hơn hoặc lương cao hơn làm cung dịch sang trái.</li>
        <li><b>Công nghệ</b> và năng suất: một chiếc lò nhanh hơn làm nó dịch sang phải.</li>
        <li><b>Số lượng người bán</b>.</li>
        <li><b>Thuế và trợ cấp</b> trên mỗi đơn vị, và điều tiết (2.8).</li>
        <li><b>Giá của các hàng hóa khác</b> mà người bán có thể làm với cùng nguồn lực.</li>
        <li><b>Kỳ vọng</b> về giá trong tương lai.</li>
      </ul>
      <p>Trong hình, giá di chuyển trước (dọc theo S), rồi đường cong dịch chuyển ${M.SUP.shift} nghìn lát mỗi bên tại ${usd(E0.P)}. Sự tăng cung là dịch chuyển sang phải, trên đồ thị cũng trông như dịch chuyển xuống: mỗi lượng được chào bán ở mức giá thấp hơn.</p>`,
    cam: cam1('supply'), lit: 's1', look: {}, scene: 'supply',
    fig: "Di chuyển dọc, rồi dịch chuyển",
  },
  {
    kicker: '2.3', title: "Độ co giãn của cầu theo giá", sub: "công thức điểm giữa",
    body: `
      <p class="lede"><b>Độ co giãn của cầu theo giá</b> đo lượng cầu phản ứng mạnh đến đâu với giá: phần trăm thay đổi của lượng cầu chia cho phần trăm thay đổi của giá.</p>
      <p>Để có cùng một đáp án bất kể giá di chuyển theo chiều nào, AP dùng <b>công thức điểm giữa</b>: mỗi thay đổi được tính bằng phần trăm của giá trị trung bình của hai giá trị.</p>
      <div class="eq"><i>E</i><sub>d</sub> = %Δ<i>Q</i><sub>d</sub> ÷ %Δ<i>P</i></div>
      <p>Từ $${b1} đến $${b2}, lượng cầu giảm từ ${M.qd(b1)} xuống ${M.qd(b2)}: −${M.qd(b1) - M.qd(b2)} ÷ ${(M.qd(b1) + M.qd(b2)) / 2} = −${pc(M.pct(M.qd(b1), M.qd(b2)))}, so với giá tăng 1 ÷ ${(b1 + b2) / 2} = ${pc(M.pct(b1, b2))}. |<i>E</i><sub>d</sub>| = ${g(M.PED_E[2])}. Cùng mức tăng $1 từ $${a1} đến $${a2} cho ${g(M.PED_E[0])}.</p>
      <p>Độ co giãn của cầu là số âm; nó được đọc theo độ lớn. Lớn hơn 1: <b>co giãn</b>; nhỏ hơn 1: <b>kém co giãn</b>; đúng bằng 1: <b>co giãn đơn vị</b>, giá và lượng thay đổi tỷ lệ với nhau. 0 là <b>hoàn toàn không co giãn</b> (đường thẳng đứng); vô cùng, <b>co giãn hoàn toàn</b> (nằm ngang).</p>
      <p><b>Độ dốc không phải là độ co giãn.</b> Đường thẳng giảm $1 cho mỗi ${MK.b} nghìn lát suốt dọc đường, thế nhưng nửa trên co giãn và nửa dưới kém co giãn: ở cao trên đường, thay đổi $1 là một phần trăm nhỏ của giá và thay đổi ${MK.b} nghìn là một phần trăm lớn của một lượng nhỏ. Tại điểm giữa của nó, ${usd(M.PUNIT)}, nó co giãn đơn vị.</p>
      <p>Cầu co giãn hơn khi có nhiều <b>hàng thay thế gần</b> hơn, khi hàng hóa chiếm phần lớn hơn trong ngân sách, khi nó là hàng xa xỉ chứ không phải thiết yếu, và khi có thời gian điều chỉnh dài hơn.</p>`,
    cam: cam1('ped'), lit: 'step', look: {}, scene: 'ped',
    fig: "Co giãn ở trên, kém co giãn ở dưới",
  },
  {
    kicker: '2.3', title: "Phép kiểm tra tổng doanh thu", sub: "thay đổi giá tác động gì đến chi tiêu",
    body: `
      <p class="lede"><b>Tổng doanh thu</b> là giá × lượng: số tiền người bán thu vào, và số người mua chi (<b>tổng chi tiêu</b>). Nó di chuyển theo chiều nào khi giá thay đổi phụ thuộc vào độ co giãn của cầu.</p>
      ${trTable}
      <ul>
        <li>Cầu <b>kém co giãn</b>: giá và tổng doanh thu di chuyển <b>cùng</b> chiều. Từ $${a1} đến $${a2}, lượng giảm theo tỷ lệ nhỏ hơn mức giá tăng, và TR đi từ $${M.TRT[0][0]} đến $${M.TRT[0][1]} nghìn.</li>
        <li>Cầu <b>co giãn</b>: chúng di chuyển <b>ngược</b> chiều. Từ $${b1} đến $${b2}, TR đi từ $${M.TRT[2][0]} đến $${M.TRT[2][1]} nghìn.</li>
        <li><b>Co giãn đơn vị</b>: một thay đổi nhỏ về giá để nguyên TR, ở mức cực đại: $${M.TRMAX} nghìn tại ${usd(M.PUNIT)}.</li>
      </ul>
      <p>Hình chữ nhật đỏ trong hình là TR: chiều cao là giá, chiều rộng là lượng. Tăng giá thêm chiều cao và lấy đi chiều rộng; bên nào thắng là do độ co giãn. Bên phải, TR tăng khi số lát bán được leo qua đoạn co giãn, đạt đỉnh tại nơi cầu co giãn đơn vị, và giảm qua đoạn kém co giãn.</p>
      <p>Vì vậy người bán đối mặt với cầu kém co giãn kiếm nhiều hơn khi tăng giá; người đối mặt với cầu co giãn thì khi giảm giá. Đó cũng là lý do một vụ mùa bội thu có thể khiến nông dân thiệt hơn: cầu về lương thực kém co giãn.</p>`,
    cam: cam2('tr'), lit: 'trrect', look: {}, scene: 'tr',
    fig: "Giá × lượng",
  },
  {
    kicker: '2.4', title: "Độ co giãn của cung theo giá", sub: "người bán phản ứng đến đâu",
    body: `
      <p class="lede"><b>Độ co giãn của cung theo giá</b> là phần trăm thay đổi của lượng cung chia cho phần trăm thay đổi của giá. Nó dương, vì cung dốc lên.</p>
      <p>Cùng mốc 1: trên đó cung <b>co giãn</b>, dưới đó <b>kém co giãn</b>, tại đó <b>co giãn đơn vị</b>. Trên thị trường pizza, mức tăng từ ${usd(M.PES_STEP[0])} lên ${usd(M.PES_STEP[1])} nâng lượng cung từ ${M.qs(M.PES_STEP[0])} lên ${M.qs(M.PES_STEP[1])}: theo công thức điểm giữa ${pc(M.pct(M.qs(M.PES_STEP[0]), M.qs(M.PES_STEP[1])))} ÷ ${pc(M.pct(...M.PES_STEP))} = ${g(M.PES_MID)}, co giãn.</p>
      <p>Hình xoay một đường cung qua (${E0.Q}, ${usd(E0.P)}). Thẳng đứng, lượng không thể thay đổi chút nào: <b>hoàn toàn không co giãn</b> (số ghế trong sân vận động tối nay). Nằm ngang, người bán cung bất kỳ lượng nào ở mức giá đó và không gì dưới nó: <b>co giãn hoàn toàn</b>. Ở giữa, một đường cung thẳng là co giãn đơn vị nếu đi qua gốc tọa độ, co giãn nếu cắt trục giá, kém co giãn nếu cắt trục lượng.</p>
      <p>Cung co giãn hơn khi người bán có thể chuyển đổi đầu vào và sản lượng dễ dàng:</p>
      <ul>
        <li>khi các <b>đầu vào</b> nó cần có sẵn, và có thể lấy từ các mục đích khác mà không đẩy giá lên;</li>
        <li>trong <b>thời gian dài hơn</b>: trong một tuần, một tiệm pizza có thể thêm ca; trong một năm, thêm lò và cả những tiệm pizza mới;</li>
        <li>khi có công suất dư, hoặc hàng hóa có thể lưu kho.</li>
      </ul>`,
    cam: cam1('pes'), lit: 'pivot', look: {}, scene: 'pes',
    fig: "Từ thẳng đứng đến nằm ngang",
  },
  {
    kicker: '2.5', title: "Các độ co giãn khác", sub: "theo thu nhập và chéo",
    body: `
      <p class="lede">Độ co giãn có thể đo cho bất kỳ nhân tố quyết định cầu hay cung nào, không chỉ giá của chính hàng hóa. Hai loại quan trọng nhất.</p>
      <p><b>Độ co giãn của cầu theo thu nhập</b> = % thay đổi của lượng cầu ÷ % thay đổi của thu nhập. Dấu của nó phân biệt hàng hóa thông thường với hàng hóa thứ cấp: dương là <b>hàng hóa thông thường</b>; âm là <b>hàng hóa thứ cấp</b>. Trên 1, cầu tăng nhanh hơn thu nhập: hàng xa xỉ. Một khảo sát giả định, sau khi thu nhập tăng ${M.INC.dI}%:</p>
      ${incTable}
      <p><b>Độ co giãn chéo của cầu theo giá</b> = % thay đổi của lượng cầu về một hàng hóa ÷ % thay đổi của giá hàng hóa khác. Dương: <b>hàng thay thế</b> (hàng đắt hơn đưa người mua sang hàng này). Âm: <b>hàng bổ sung</b> (dùng cùng nhau, nên một hàng đắt hơn làm giảm cầu cả hai). Bằng không: <b>không liên quan</b>. Khi ${M.CROSS.of} tăng ${M.CROSS.dP}%:</p>
      ${crossTable}
      <p>Với những loại này, cũng như độ co giãn theo giá, hãy chia phần trăm thay đổi của <i>lượng</i> cho phần trăm thay đổi của <i>nguyên nhân</i>. Ở đây chỉ giữ dấu: đó là đáp án.</p>`,
    cam: { target: [ST.other, 0.1, 0], az: -2, el: 2, dist: 32 }, lit: 'income', look: {}, scene: 'other',
    fig: "Dấu phân loại các hàng hóa",
  },
  {
    kicker: '2.6', title: "Thặng dư tiêu dùng và thặng dư sản xuất", sub: "điểm cân bằng, và giá trị của việc trao đổi",
    body: `
      <p class="lede">Tại mức giá <b>cân bằng</b>, lượng cầu bằng lượng cung: người mua muốn mua đúng những gì người bán muốn bán, và thị trường được thanh toán xong.</p>
      <p>Ở đây <i>P</i>* = ${usd(E0.P)} và <i>Q</i>* = ${E0.Q} nghìn: ${MK.a} − ${MK.b}(${E0.P}) = ${E0.Q} = ${MK.c < 0 ? '−' : ''}${Math.abs(MK.c)} + ${MK.d}(${E0.P}). Giá mang thông tin: giá tăng bảo người bán làm nhiều hơn và người mua tiết kiệm, điều hướng nguồn lực đến nơi chúng được đánh giá cao nhất.</p>
      <p><b>Thặng dư tiêu dùng</b> là số tiền người mua sẵn lòng trả trừ số tiền họ trả: diện tích dưới cầu và trên giá. Hình đi dọc các lát: mỗi đường đỏ là thặng dư của một người mua, độ cao của cầu (mức tối đa họ sẽ trả) trên ${usd(E0.P)}.</p>
      <div class="eq">CS = ½ × ${E0.Q} × (${g(M.CHOKE)} − ${E0.P}) = $${M.CS0} nghìn</div>
      <p><b>Thặng dư sản xuất</b> là số tiền người bán nhận được trừ mức tối thiểu họ chấp nhận: diện tích trên cung và dưới giá.</p>
      <div class="eq">PS = ½ × ${E0.Q} × (${E0.P} − ${g(M.FLOOR0)}) = $${M.PS0} nghìn</div>
      <p>Lượng tính bằng nghìn lát mỗi tuần, nên các diện tích tính bằng nghìn đô la mỗi tuần. Đọc chiều cao của mỗi tam giác trên trục giá: từ mức giá đến nơi đường cong gặp trục đó.</p>`,
    cam: cam1('surplus'), lit: 'ps', look: {}, scene: 'surplus',
    fig: "Thặng dư, từng lát một",
  },
  {
    kicker: '2.6', title: "Điểm cân bằng là hiệu quả", sub: "tổng thặng dư, và tổn thất vô ích",
    body: `
      <p class="lede"><b>Tổng thặng dư</b>, tiêu dùng cộng sản xuất, lớn nhất tại điểm cân bằng cạnh tranh. Khi không có thất bại thị trường, một thị trường cạnh tranh hoàn hảo là <b>hiệu quả</b>.</p>
      <p>Hãy đọc cầu là <b>lợi ích biên</b> của mỗi lát và cung là <b>chi phí biên</b> của nó. Mỗi lát cho đến <i>Q</i>* có giá trị với người mua cao hơn chi phí làm ra, và mỗi lát cộng khoảng cách giữa hai đường vào tổng thặng dư. Vượt qua <i>Q</i>*, mỗi lát tốn nhiều hơn giá trị của nó.</p>
      <ul>
        <li>Tại <i>Q</i>* = ${E0.Q}: tổng thặng dư $${M.TS0} nghìn, cao nhất có thể.</li>
        <li>Tại ${M.EFF_LO}, quá ít: $${g(M.tsAt(M.EFF_LO))} nghìn. Các lát từ ${M.EFF_LO} đến ${E0.Q} đáng lẽ đáng làm lại không được làm.</li>
        <li>Tại ${M.EFF_HI}, quá nhiều: cũng $${g(M.tsAt(M.EFF_HI))} nghìn. Các lát thừa phá hủy giá trị.</li>
      </ul>
      <p>Thặng dư mất đi theo cả hai cách, ở đây $${g(M.TS0 - M.tsAt(M.EFF_LO))} nghìn, là <b>tổn thất vô ích</b>: tam giác đỏ giữa hai đường. Nó không về tay ai. Một tam giác đó là cách phần còn lại của chương này đo chi phí của một chính sách.</p>
      <p>Hiệu quả ở đây nghĩa là <b>hiệu quả phân bổ</b>: lượng tại đó lợi ích biên bằng chi phí biên. Nó không nói gì về việc cách chia giữa người mua và người bán có công bằng hay không.</p>`,
    cam: cam1('eff'), lit: 'dwl', look: {}, scene: 'eff',
    fig: "Quá ít hay quá nhiều",
  },
  {
    kicker: '2.7', title: "Mất cân bằng và thay đổi của điểm cân bằng", sub: "thiếu hụt, dư thừa và độ co giãn",
    body: `
      <p class="lede">Khi lệch khỏi điểm cân bằng, thị trường ở trạng thái <b>mất cân bằng</b>, và các lực thị trường đẩy giá trở lại. Thay đổi ở một nhân tố quyết định làm dịch chuyển chính điểm cân bằng.</p>
      <ul>
        <li><b>Thiếu hụt</b>: ở mức giá dưới điểm cân bằng, lượng cầu vượt lượng cung. Người mua trả giá lên.</li>
        <li><b>Dư thừa</b>: ở mức giá trên đó, lượng cung vượt lượng cầu. Người bán giảm giá.</li>
      </ul>
      <p>Trong hình, cầu tăng ${M.CHG.by} nghìn lát tại mọi mức giá ở hai thị trường. Tại mức ${usd(E0.P)} cũ, mỗi thị trường giờ thiếu hụt ${M.CHG.by}, và giá leo lên cho đến khi hết thiếu hụt. Giá leo bao xa phụ thuộc vào cung:</p>
      <ul>
        <li>Cung <b>co giãn</b> (bên trái): người bán dễ dàng mở rộng sản lượng. Giá chỉ tăng đến ${usd(M.CHG_EQ[0].P)}; lượng tăng đến ${g(M.CHG_EQ[0].Q)}.</li>
        <li>Cung <b>kém co giãn</b> (bên phải): giá tăng đến ${usd(M.CHG_EQ[1].P)}; lượng chỉ đến ${g(M.CHG_EQ[1].Q)}.</li>
      </ul>
      <p>Một dịch chuyển cũng làm thay đổi thặng dư tiêu dùng và sản xuất. Nếu chính cầu pizza tăng ${M.CHG.by}, điểm cân bằng dịch đến ${usd(UP.P)} và ${UP.Q} nghìn: thặng dư tiêu dùng đi từ $${M.CS0} đến $${g(M.CS_UP)} nghìn (đo dưới đường cầu mới) và thặng dư sản xuất từ $${M.PS0} đến $${g(M.PS_UP)} nghìn.</p>
      <p>Trên mọi đồ thị: dịch chuyển đường cong, ghi nhãn giá và lượng cũ và mới, và đọc sự thay đổi từ các trục. Mức thay đổi phụ thuộc vào độ co giãn của cầu và cung.</p>`,
    cam: cam2('change'), lit: 'shortage', look: {}, scene: 'change',
    fig: "Cùng một dịch chuyển, hai đường cung",
  },
  {
    kicker: '2.8', title: "Giá trần và giá sàn", sub: "một mức giá theo luật, và chi phí của nó",
    body: `
      <p class="lede"><b>Giá trần</b> là mức giá tối đa theo luật; <b>giá sàn</b> là mức giá tối thiểu theo luật. Mỗi loại chỉ có ý nghĩa nếu nó <b>có hiệu lực</b>: giá trần dưới giá cân bằng, giá sàn trên giá cân bằng.</p>
      <p>Một mức trần ${usd(M.CTL.ceil)} (kiểm soát tiền thuê nhà là một ví dụ): lượng cầu ${CE.Qd}, lượng cung ${CE.Qs}, một <b>thiếu hụt</b> ${CE.Qd - CE.Qs}. Chỉ bán được ${CE.Q} nghìn lát, vì không thể ép người bán bán nhiều hơn.</p>
      <p>Một mức sàn ${usd(M.CTL.floor)} (mức lương tối thiểu là một ví dụ, trên thị trường lao động): lượng cung ${FL.Qs}, lượng cầu ${FL.Qd}, một <b>dư thừa</b> ${FL.Qs - FL.Qd}. Chỉ mua được ${FL.Q} nghìn.</p>
      ${surpTable([["không kiểm soát", M.CS0, M.PS0, '–', 0], [`ceiling ${usd(M.CTL.ceil)}`, CE.cs, CE.ps, '–', CE.dwl], [`floor ${usd(M.CTL.floor)}`, FL.cs, FL.ps, '–', FL.dwl]])}
      <p>Giá trần giúp những người mua vẫn có được một lát (thặng dư tiêu dùng tăng từ $${M.CS0} lên $${g(CE.cs)} nghìn) với cái giá người bán chịu, và các lát từ ${CE.Q} đến ${E0.Q} nghìn bị mất: tổn thất vô ích $${g(CE.dwl)} nghìn. Giá sàn chuyển thặng dư theo chiều ngược lại, và mất $${g(FL.dwl)} nghìn. (Bảng giả định các lát đến tay người mua đánh giá chúng cao nhất; hàng đợi và may rủi làm giá trần tốn kém hơn.)</p>
      <p>Đặt lên một thị trường đã sản xuất lượng hiệu quả, một kiểm soát giá, kiểm soát lượng, thuế hay trợ cấp chỉ có thể <b>làm giảm</b> hiệu quả phân bổ. Tổn thất vô ích chính là sự mất mát đó, do người mua và người bán cùng gánh.</p>`,
    cam: cam1('control'), lit: 'ctlgap', look: {}, scene: 'control',
    fig: "Một giá trần, rồi một giá sàn",
  },
  {
    kicker: '2.8', title: "Thuế", sub: "thuế trên mỗi đơn vị và tổn thất vô ích của nó",
    body: `
      <p class="lede"><b>Thuế</b> <b>trên mỗi đơn vị</b> (thuế tiêu thụ đặc biệt) tạo một khoảng chênh giữa giá người mua trả và giá người bán giữ lại. Thuế thay đổi động cơ: ở đây chúng làm dịch chuyển cung.</p>
      <p>Đặt một khoản thuế ${usd(M.TAX.t)} một lát lên người bán. Để cung bất kỳ lượng nào họ giờ cần thêm ${usd(M.TAX.t)}, nên cung dịch <b>lên</b> bằng mức thuế. Điểm cân bằng mới là nơi đường cong đã dịch gặp cầu:</p>
      <ul>
        <li>lượng giảm từ ${E0.Q} xuống ${g(TX.Q)} nghìn;</li>
        <li>người mua trả <i>P</i><sub>b</sub> = ${usd(TX.Pb)}, đọc từ cầu;</li>
        <li>người bán giữ lại <i>P</i><sub>s</sub> = ${usd(TX.Pb)} − ${usd(M.TAX.t)} = ${usd(TX.Ps)}, đọc từ đường cung ban đầu.</li>
      </ul>
      <p><b>Doanh thu thuế</b> = thuế × lượng = ${usd(M.TAX.t)} × ${g(TX.Q)} nghìn = $${g(TX.gov)} nghìn, hình chữ nhật giữa hai mức giá. Tam giác đỏ là tổn thất vô ích: ½ × ${M.TAX.t} × (${E0.Q} − ${g(TX.Q)}) = $${g(TX.dwl)} nghìn.</p>
      ${surpTable([["không có thuế", M.CS0, M.PS0, '–', 0], [`tax ${usd(M.TAX.t)}`, TX.cs, TX.ps, `+$${g(TX.gov)}`, TX.dwl]])}
      <p>Hãy kiểm tra: ${g(TX.cs)} + ${g(TX.ps)} + ${g(TX.gov)} + ${g(TX.dwl)} = ${g(TX.cs + TX.ps + TX.gov + TX.dwl)}, tổng thặng dư cũ. Người mua và người bán mất nhiều hơn số chính phủ thu được.</p>
      <p>Một khoản thuế đánh vào người mua thay vào đó làm cầu dịch xuống ${usd(M.TAX.t)} và cho cùng lượng, cùng hai mức giá và cùng các diện tích. Ai ký tấm séc không quyết định ai trả.</p>`,
    cam: cam1('tax'), lit: 'taxs', look: {}, scene: 'tax',
    fig: "Khoảng chênh",
  },
  {
    kicker: '2.8', title: "Gánh nặng thuế", sub: "bên kém co giãn hơn trả nhiều hơn",
    body: `
      <p class="lede"><b>Gánh nặng</b> của một khoản thuế, tức ai chịu nó, phụ thuộc vào độ co giãn của cầu và cung. Bên phản ứng ít hơn với giá, bên kém co giãn hơn, chịu nhiều thuế hơn.</p>
      <p>Trên thị trường pizza, trong khoản thuế ${usd(M.TAX.t)}, người mua trả thêm ${usd(TX.Pb - E0.P)} (${usd(E0.P)} → ${usd(TX.Pb)}) và người bán giữ lại ít hơn ${usd(E0.P - TX.Ps)} (${usd(E0.P)} → ${usd(TX.Ps)}). Ở đây cung là đường phẳng hơn, co giãn hơn, nên người mua chịu phần lớn hơn.</p>
      <p>Hình đặt cùng khoản thuế ${usd(M.INCID.t)} lên hai thị trường xuất phát từ cùng một điểm:</p>
      <ul>
        <li><b>Cầu kém co giãn</b> (bên trái): người mua có ít hàng thay thế và vẫn tiếp tục mua. Họ trả ${usd(M.INC_EQ[0].Pb - E0.P)} trong đó; người bán ${usd(E0.P - M.INC_EQ[0].Ps)}.</li>
        <li><b>Cầu co giãn</b> (bên phải): người mua dễ dàng chuyển đi, và người bán, không thể, gánh ${usd(E0.P - M.INC_EQ[1].Ps)}; người mua trả ${usd(M.INC_EQ[1].Pb - E0.P)}.</li>
      </ul>
      <p>Ở các cực đoan, cầu hoàn toàn không co giãn đặt toàn bộ thuế lên người mua, và cung hoàn toàn không co giãn đặt toàn bộ thuế lên người bán; trong cả hai, lượng không giảm và <b>không có tổn thất vô ích</b>. Đó là lý do chính phủ đánh thuế các hàng như xăng và thuốc lá: cầu kém co giãn mang lại doanh thu mà mất ít giao dịch.</p>
      <p>Trợ cấp chia theo cùng cách: bên kém co giãn hơn nhận nhiều lợi ích hơn.</p>`,
    cam: { target: [ST.incid - 0.7, 0.2, 0], az: -3, el: 3, dist: 37 }, lit: 'shares', look: {}, scene: 'incid',
    fig: "Cùng một khoản thuế, chia theo hai cách",
  },
  {
    kicker: '2.8', title: "Trợ cấp và hạn ngạch", sub: "quá nhiều, và quá ít",
    body: `
      <p class="lede"><b>Trợ cấp trên mỗi đơn vị</b> trả cho người bán mỗi đơn vị, làm cung dịch xuống (sang phải) bằng mức trợ cấp. <b>Hạn ngạch</b> giới hạn lượng được phép bán.</p>
      <p>Một khoản trợ cấp ${usd(M.SUBQ.s)} một lát: lượng tăng lên ${g(SB.Q)} nghìn, người mua trả ${usd(SB.Pb)} và người bán nhận ${usd(SB.Ps)}. Nó tốn chính phủ ${usd(M.SUBQ.s)} × ${g(SB.Q)} = $${g(-SB.gov)} nghìn, một chi phí của chính sách như doanh thu thuế là một khoản thu.</p>
      <p>Thặng dư tiêu dùng tăng lên $${g(SB.cs)} và thặng dư sản xuất lên $${g(SB.ps)} nghìn: cộng lại thêm $${g(SB.cs + SB.ps - M.TS0)} nghìn, ít hơn $${g(-SB.gov)} nghìn đã chi. Khoảng chênh, $${g(SB.dwl)} nghìn, là tổn thất vô ích: các lát vượt quá ${E0.Q} tốn nhiều chi phí làm hơn giá trị người mua đặt cho chúng.</p>
      <p>Một hạn ngạch ${M.SUBQ.quota} nghìn lát: người mua trả giá lên ${usd(QT.Pb)}, mức giá mà tại đó họ chỉ muốn ${QT.Q}; người bán sẽ cung chừng đó với ${usd(QT.Ps)}. Khoảng chênh nhân với lượng, $${g(QT.rent)} nghìn, thuộc về người nắm quyền bán, dưới dạng <b>lợi từ hạn ngạch</b>. Tổn thất vô ích là $${g(QT.dwl)} nghìn, bằng với của khoản thuế ${usd(M.TAX.t)}, vì nó cắt cùng những lát đó.</p>
      ${surpTable([['subsidy', SB.cs, SB.ps, `−$${g(-SB.gov)}`, SB.dwl], ['quota', QT.cs, QT.ps, '–', QT.dwl]])}
      <p>AP hỏi hạn ngạch tác động thế nào lên lượng, giá và thặng dư; nó không yêu cầu bạn vẽ đồ thị của hạn ngạch.</p>`,
    cam: cam1('subq'), lit: 'sub', look: {}, scene: 'subq',
    fig: "Một khoản trợ cấp, rồi một hạn ngạch",
  },
  {
    kicker: '2.9', title: "Thương mại quốc tế", sub: "giá thế giới, nhập khẩu và xuất khẩu",
    body: `
      <p class="lede">Khi mở cửa thương mại, một nước nhỏ coi <b>giá thế giới</b> là cho trước: nó có thể mua hoặc bán bất kỳ lượng nào ở mức giá đó. Khoảng chênh giữa lượng cầu và lượng cung trong nước được lấp bằng thương mại.</p>
      <p>Khi đóng cửa thương mại, thị trường pizza cân bằng tại ${usd(E0.P)}. Giờ giá thế giới là ${usd(M.TRD.pw)}, thấp hơn: giá trong nước giảm xuống ${usd(M.TRD.pw)}. Người mua muốn ${FR.Qd} nghìn, người bán trong nước chỉ làm ${FR.Qs}, và <b>nhập khẩu</b> là ${FR.imp} nghìn.</p>
      <p>Với giá thế giới ${usd(M.TRD.hi)}, cao hơn ${usd(E0.P)}, giá tăng đến mức đó: người bán trong nước làm ${EX.Qs}, người mua lấy ${EX.Qd}, và nước đó <b>xuất khẩu</b> ${-EX.imp}.</p>
      ${surpTable([['closed', M.CS0, M.PS0, '–', '–'], [`nhập khẩu tại ${usd(M.TRD.pw)}`, FR.cs, FR.ps, '–', '–'], [`xuất khẩu tại ${usd(M.TRD.hi)}`, EX.cs, EX.ps, '–', '–']])}
      <p>Khi nhập khẩu, người mua được nhiều hơn người bán trong nước mất: tổng thặng dư tăng từ $${M.TS0} lên $${g(FR.ts)} nghìn. Khi xuất khẩu, người bán được nhiều hơn người mua mất: $${g(EX.ts)} nghìn. Dù thế nào cả quốc gia cũng được lợi, dù một phía của thị trường thiệt. Đó là lý do chính sách thương mại bị tranh cãi.</p>`,
    cam: cam1('trade'), lit: 'imports', look: {}, scene: 'trade',
    fig: "Nhập khẩu, một khoản thuế quan, xuất khẩu",
  },
  {
    kicker: '2.9', title: "Thuế quan và hạn ngạch", sub: "bảo hộ người bán trong nước, với một cái giá",
    body: `
      <p class="lede"><b>Thuế quan</b> là thuế đánh vào hàng nhập khẩu; <b>hạn ngạch</b> nhập khẩu là giới hạn về lượng. Cả hai đều làm tăng giá trong nước, giúp người bán trong nước, và tốn của người mua nhiều hơn mức chúng giúp.</p>
      <p>Một khoản thuế quan ${usd(M.TRD.tariff)} trên giá thế giới ${usd(M.TRD.pw)} nâng giá trong nước lên ${usd(tariffP)}. Sản xuất trong nước tăng từ ${FR.Qs} lên ${TF.Qs}; tiêu dùng giảm từ ${FR.Qd} xuống ${TF.Qd}; nhập khẩu giảm từ ${FR.imp} xuống ${TF.imp}.</p>
      ${surpTable([["thương mại tự do", FR.cs, FR.ps, '–', '–'], [`tariff ${usd(M.TRD.tariff)}`, TF.cs, TF.ps, `+$${g(TF.gov)}`, M.TARIFF_DWL]])}
      <ul>
        <li>Thặng dư tiêu dùng giảm $${g(FR.cs - TF.cs)} nghìn.</li>
        <li>Thặng dư sản xuất tăng $${g(TF.ps - FR.ps)} nghìn.</li>
        <li>Chính phủ thu ${usd(M.TRD.tariff)} × ${TF.imp} hàng nhập khẩu = $${g(TF.gov)} nghìn.</li>
        <li>Hai tam giác đỏ bị mất: $${g(dwlMake)} nghìn từ việc làm trong nước các lát tốn nhiều hơn giá thế giới, và $${g(dwlBuy)} nghìn từ các lát người mua không còn mua. Tổn thất vô ích $${g(M.TARIFF_DWL)} nghìn.</li>
      </ul>
      <p>Một hạn ngạch nhập khẩu ${TF.imp} nghìn sẽ nâng giá lên cùng ${usd(tariffP)}, với cùng thay đổi về lượng và thặng dư tiêu dùng và tổng thặng dư. Khác biệt: hình chữ nhật $${g(TF.gov)} nghìn không thuộc về chính phủ mà thuộc về người nắm giấy phép nhập khẩu.</p>`,
    cam: cam1('trade', 4, 5), lit: 'tariff', look: {}, scene: 'trade',
    fig: "Thuế quan tốn bao nhiêu",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const demP = s => M.demP(M.clk(s, 'demand'));
const sup = s => M.supAt(M.clk(s, 'supply'));
const ped = s => M.pedAt(M.clk(s, 'ped'));
const trp = s => M.trP(M.clk(s, 'tr'));
const sq = s => M.surpQ(M.clk(s, 'surplus'));
const eq = s => M.effQ(M.clk(s, 'eff'));
const ctl = s => M.control(M.ctlAt(M.clk(s, 'control')).P);
const tw = s => M.wedge(M.TAX.t * M.taxG(M.clk(s, 'tax')));
const trd = s => { const t = M.trdAt(M.clk(s, 'trade')); return M.open(t.P, t.pw); };
const chgFacts = i => s => { const e = M.chgAt(M.clk(s, 'change'), i); return [["độ co giãn của cung tại P*", g(M.CHG_PES[i])], ["giá hiện tại", usd(e.P)], ["kết thúc tại", `${usd(M.CHG_EQ[i].P)}, ${g(M.CHG_EQ[i].Q)} nghìn`]]; };
export const PLATES = {
  groups: { text: `Hai nhóm người mua, mỗi nhóm có cầu riêng: ${G[0].name} (Qd = ${G[0].a} − ${G[0].b}P) và ${G[1].name} (Qd = ${G[1].a} − ${G[1].b}P).`, facts: s => G.map((x, i) => [x.name, `${M.qg(i, demP(s)).toFixed(0)} thousand`]) },
  mdemand: { text: `Cầu thị trường: tại mỗi mức giá, tổng lượng của các nhóm. Qd = ${MK.a} − ${MK.b}P.`, facts: s => [['price', usd(demP(s))], ["lượng cầu", `${M.qd(demP(s)).toFixed(0)} thousand`]] },
  sum: { text: "Cộng theo chiều ngang: giữ nguyên giá, cộng các lượng theo chiều ngang. Đỏ là lượng của sinh viên, xanh là của nhân viên văn phòng.", facts: s => [['price', usd(demP(s))], ['sum', `${M.qg(0, demP(s)).toFixed(0)} + ${M.qg(1, demP(s)).toFixed(0)} = ${M.qd(demP(s)).toFixed(0)}`]] },
  d0: { text: "Cầu ban đầu về các lát pizza.", facts: () => [[`at ${usd(E0.P)}`, `${E0.Q} thousand`]] },
  d1: { text: "Cầu sau khi một nhân tố quyết định thay đổi: thị hiếu, thu nhập, giá hàng hóa liên quan, kỳ vọng hoặc số lượng người mua.", facts: s => { const e = M.dshAt(M.clk(s, 'dshift')); return [['cause', M.DSH.cases[e.k][1]], ["dịch chuyển một đoạn", `${e.sh.toFixed(0)} thousand`]]; } },
  atp: { text: `Lượng cầu tại ${usd(E0.P)}: giá không đổi; cầu đã thay đổi.`, facts: s => [[`at ${usd(E0.P)}`, `${M.qd(E0.P, M.dshAt(M.clk(s, 'dshift')).sh).toFixed(0)} thousand`]] },
  s0: { text: `Cung ban đầu: Qs = ${MK.d}P − ${-MK.c}.`, facts: () => supP.map(p => [usd(p), `${M.qs(p)} thousand`]) },
  s1: { text: "Cung sau khi một nhân tố quyết định thay đổi: giá đầu vào, công nghệ, số lượng người bán, thuế và trợ cấp, giá hàng hóa khác hoặc kỳ vọng.", facts: s => [["dịch chuyển một đoạn", `${sup(s).shift.toFixed(0)} thousand`]] },
  spt: { text: "Giá và lượng cung: một điểm trên đường cung.", facts: s => [['price', usd(sup(s).P)], ["lượng cung", `${M.qs(sup(s).P, sup(s).shift).toFixed(0)} thousand`]] },
  elastic: { text: `Nửa trên của một đường cầu thẳng: trên ${usd(M.PUNIT)} cầu co giãn.`, facts: () => [[`$${b1} → $${b2}`, `|E| = ${g(M.PED_E[2])}`]] },
  inelastic: { text: `Nửa dưới: dưới ${usd(M.PUNIT)} cầu kém co giãn, dù độ dốc như nhau.`, facts: () => [[`$${a1} → $${a2}`, `|E| = ${g(M.PED_E[0])}`]] },
  unit: { text: "Điểm giữa của một đường cầu thẳng, nơi cầu co giãn đơn vị và tổng doanh thu ở mức cực đại.", facts: () => [['price', usd(M.PUNIT)], ['quantity', `${M.qd(M.PUNIT)} thousand`], ["tổng doanh thu", `$${M.TRMAX} nghìn`]] },
  step: { text: "Mức tăng giá $1, đo bằng công thức điểm giữa: thay đổi của lượng trên lượng trung bình, chia cho thay đổi của giá trên giá trung bình.", facts: s => { const e = ped(s); return [['price', `$${e.P1} → $${e.P2}`], ['quantity', `${M.qd(e.P1)} → ${M.qd(e.P2)}`], ['|E|', `${g(M.PED_E[e.k])}: ${M.ELAS(M.PED_E[e.k])}`]]; } },
  trd: { text: `Cầu về các lát pizza: Qd = ${MK.a} − ${MK.b}P.`, facts: s => [['price', usd(trp(s))], ['quantity', `${M.qd(trp(s)).toFixed(0)} thousand`]] },
  trrect: { text: "Tổng doanh thu, hình chữ nhật dưới mức giá kéo đến lượng bán ra: giá × lượng.", facts: s => [["P × Q", `${usd(trp(s))} × ${M.qd(trp(s)).toFixed(0)}`], ['TR', `$${M.TR(trp(s)).toFixed(0)} nghìn`]] },
  trcurve: { text: "Tổng doanh thu tại mỗi lượng: nó tăng qua đoạn co giãn, đạt đỉnh tại nơi cầu co giãn đơn vị, và giảm qua đoạn kém co giãn.", facts: s => [["TR hiện tại", `$${M.TR(trp(s)).toFixed(0)} nghìn`], ['maximum', `$${M.TRMAX} nghìn tại ${usd(M.PUNIT)}`]] },
  unitray: { text: "Một đường thẳng qua gốc tọa độ: dọc theo nó, lượng cung thay đổi tỷ lệ với giá. Co giãn đơn vị ở mọi nơi.", facts: () => [['elasticity', '1']] },
  pivot: { text: "Một đường cung qua một điểm, đang xoay. Dốc hơn thì kém co giãn hơn tại điểm đó; thẳng đứng là hoàn toàn không co giãn, nằm ngang là co giãn hoàn toàn.", facts: s => { const e = M.pesAt(M.clk(s, 'pes')).e; return [["Es tại điểm", e === Infinity ? '∞' : g(e)]]; } },
  pespt: { text: "Điểm tại đó độ co giãn của mỗi đường cung được đo.", facts: () => [['Q', `${E0.Q} thousand`], ['P', usd(E0.P)], ["cung riêng của thị trường pizza ở đây", g(M.PES_MKT)]] },
  income: { text: `Độ co giãn theo thu nhập từ một khảo sát giả định sau khi thu nhập tăng ${M.INC.dI}%. Dương: thông thường. Âm: thứ cấp. Trên 1: xa xỉ.`, facts: () => M.INC.goods.map(([n], i) => [n, g(M.INC_E[i])]) },
  cross: { text: `Độ co giãn chéo với ${M.CROSS.of}, sau khi giá của nó tăng ${M.CROSS.dP}%. Dương: hàng thay thế. Âm: hàng bổ sung. Bằng không: không liên quan.`, facts: () => M.CROSS.goods.map(([n], i) => [n, g(M.CROSS_E[i])]) },
  mkt: { text: `Cầu (Qd = ${MK.a} − ${MK.b}P) và cung (Qs = ${MK.d}P − ${-MK.c}) về các lát pizza.`, facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  cs: { text: "Thặng dư tiêu dùng: với mỗi lát, mức tối đa người mua sẵn lòng trả (độ cao của cầu) trừ đi giá. Đường đỏ là của một lát.", facts: s => [['slice', `${sq(s).toFixed(0)} thousand`], ["giá trị với người mua", usd(M.pd(sq(s)))], ["CS cho đến nay", `$${M.csAt(sq(s), E0.P).toFixed(0)} nghìn`], ["tổng cộng", `$${M.CS0} nghìn`]] },
  ps: { text: "Thặng dư sản xuất: với mỗi lát, giá trừ đi mức tối thiểu người bán chấp nhận (độ cao của cung). Đường xanh là của một lát.", facts: s => [['slice', `${sq(s).toFixed(0)} thousand`], ["chi phí với người bán", usd(M.ps(sq(s)))], ["PS cho đến nay", `$${M.psAt(sq(s), E0.P).toFixed(0)} nghìn`], ["tổng cộng", `$${M.PS0} nghìn`]] },
  eqpt: { text: "Điểm cân bằng: lượng cầu bằng lượng cung, và thị trường được thanh toán xong.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  effmkt: { text: "Cầu được đọc là lợi ích biên, cung là chi phí biên.", facts: () => [["MB = MC tại", `${E0.Q} thousand`]] },
  ts: { text: "Tổng thặng dư: thặng dư tiêu dùng cộng sản xuất, khoảng cách giữa hai đường qua mọi lát được trao đổi.", facts: s => [['quantity', `${eq(s).toFixed(0)} thousand`], ["tổng thặng dư", `$${M.tsAt(eq(s)).toFixed(0)} nghìn`], ["cao nhất có thể", `$${M.TS0} nghìn`]] },
  dwl: { text: "Tổn thất vô ích: thặng dư không ai nhận được, do trao đổi ít lát hơn Q* (bên trái nó) hoặc nhiều hơn (bên phải).", facts: s => [['quantity', `${eq(s).toFixed(0)} thousand`], ["tổn thất vô ích", `$${(M.TS0 - M.tsAt(eq(s))).toFixed(0)} nghìn`]] },
  qline: { text: "Lượng được trao đổi, dời khỏi điểm cân bằng và trở lại.", facts: s => [['Q', `${eq(s).toFixed(0)} thousand`]] },
  shortage: { text: `Sau khi cầu tăng ${M.CHG.by} nghìn, thiếu hụt tại mức giá trước đó khép lại: người mua trả giá lên.`, facts: s => [0, 1].map(i => { const e = M.chgAt(M.clk(s, 'change'), i); return [i ? "cung kém co giãn" : "cung co giãn", `thiếu hụt ${Math.max(0, e.Qd - e.Qs).toFixed(0)} tại ${usd(e.P)}`]; }) },
  chg0: { text: "Một thị trường có cung co giãn: người bán dễ dàng mở rộng sản lượng, nên cầu tăng làm lượng tăng nhiều và giá tăng ít.", facts: chgFacts(0) },
  chg1: { text: "Một thị trường có cung kém co giãn: khó mở rộng sản lượng, nên cầu tăng làm giá tăng nhiều và lượng tăng ít.", facts: chgFacts(1) },
  ctlmkt: { text: "Cầu và cung về các lát pizza.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  ctlsurp: { text: "Thặng dư tiêu dùng (xanh) và sản xuất (xám) trên các lát vẫn được trao đổi ở mức giá theo luật.", facts: s => [['CS', `$${g(ctl(s).cs)} nghìn`], ['PS', `$${g(ctl(s).ps)} nghìn`]] },
  ctldwl: { text: "Tổn thất vô ích: các lát người mua đánh giá cao hơn chi phí mà mức giá theo luật ngăn không cho trao đổi.", facts: s => [['DWL', `$${g(ctl(s).dwl)} nghìn`]] },
  ctl: { text: "Mức giá theo luật: giá trần dưới P* (có hiệu lực), rồi giá sàn trên nó (có hiệu lực).", facts: s => [['price', usd(ctl(s).P)], ["lượng cầu", g(ctl(s).Qd)], ["lượng cung", g(ctl(s).Qs)]] },
  ctlgap: { text: "Khoảng chênh mà mức giá theo luật giữ mở: thiếu hụt dưới giá trần, dư thừa trên giá sàn. Giá không thể di chuyển để khép nó lại.", facts: s => { const c = ctl(s), d = c.Qd - c.Qs; return [[d > 0 ? 'shortage' : d < 0 ? 'surplus' : 'gap', `${g(Math.abs(d))} thousand`]]; } },
  taxmkt: { text: "Cầu và cung trước khi có thuế.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  taxs: { text: `Cung cộng thuế: mức giá người bán cần để cung mỗi lượng, cộng ${usd(M.TAX.t)}.`, facts: s => { const w = tw(s); return [["thuế hiện tại", usd(w.t)], ["người mua trả", usd(w.Pb)], ["người bán giữ lại", usd(w.Ps)], ['quantity', `${g(w.Q)} thousand`]]; } },
  taxsurp: { text: "Những gì người mua (xanh) và người bán (xám) giữ lại sau thuế.", facts: s => [['CS', `$${g(tw(s).cs)} nghìn`], ['PS', `$${g(tw(s).ps)} nghìn`]] },
  taxrev: { text: "Doanh thu thuế: thuế nhân với lượng vẫn bán ra, giữa giá người mua trả và giá người bán giữ lại.", facts: s => [['revenue', `$${g(tw(s).gov)} nghìn`]] },
  taxdwl: { text: "Tổn thất vô ích: các giao dịch bị thuế ngăn lại, có giá trị với người mua hơn chi phí với người bán.", facts: s => [['DWL', `$${g(tw(s).dwl)} nghìn`]] },
  shares: { text: "Thuế chia thành phần tăng của số người mua trả (đỏ) và phần giảm của số người bán giữ lại (xanh). Bên kém co giãn hơn chịu nhiều hơn.", facts: () => M.INCID.cases.map((c, i) => [c.name, `người mua ${usd(M.INC_EQ[i].Pb - E0.P)}, người bán ${usd(E0.P - M.INC_EQ[i].Ps)}`]) },
  inc0: { text: "Cầu dốc: người mua hầu như không cắt giảm khi giá tăng.", facts: () => [["người mua trả", usd(M.INC_EQ[0].Pb)], ["người bán giữ lại", usd(M.INC_EQ[0].Ps)]] },
  inc1: { text: "Cầu phẳng: người mua cắt giảm mạnh, nên giá họ trả hầu như không tăng.", facts: () => [["người mua trả", usd(M.INC_EQ[1].Pb)], ["người bán giữ lại", usd(M.INC_EQ[1].Ps)]] },
  sqmkt: { text: "Cầu và cung về các lát pizza.", facts: () => [['P*', usd(E0.P)], ['Q*', `${E0.Q} thousand`]] },
  sub: { text: `Một khoản trợ cấp ${usd(M.SUBQ.s)} mỗi lát: cung dịch xuống bằng mức đó. Hình chữ nhật đậm là số chính phủ trả.`, facts: () => [['quantity', `${g(SB.Q)} thousand`], ["người mua trả", usd(SB.Pb)], ["người bán nhận", usd(SB.Ps)], ['cost', `$${g(-SB.gov)} nghìn`]] },
  quota: { text: `Một hạn ngạch ${M.SUBQ.quota} nghìn lát. Hình chữ nhật đậm là lợi từ hạn ngạch, thuộc về ai được phép bán.`, facts: () => [["người mua trả", usd(QT.Pb)], ["người bán sẽ chấp nhận", usd(QT.Ps)], ["lợi từ hạn ngạch", `$${g(QT.rent)} nghìn`]] },
  sqdwl: { text: "Tổn thất vô ích: với trợ cấp, các lát tốn nhiều chi phí hơn giá trị người mua đặt; với hạn ngạch, các lát đáng làm mà không được làm.", facts: () => [['subsidy', `$${g(SB.dwl)} nghìn`], ['quota', `$${g(QT.dwl)} nghìn`]] },
  trdmkt: { text: "Cầu và cung trong nước, như trước khi có thương mại.", facts: () => [["P* khi đóng cửa", usd(E0.P)], ["Q* khi đóng cửa", `${E0.Q} thousand`]] },
  world: { text: "Giá thế giới: một nước nhỏ coi nó là cho trước. Với thuế quan, giá trong nước là giá thế giới cộng thuế quan.", facts: s => { const t = M.trdAt(M.clk(s, 'trade')); return [["giá thế giới", usd(t.pw)], ["giá trong nước", usd(t.P)]]; } },
  tsurp: { text: "Thặng dư tiêu dùng (xanh) và sản xuất (xám) trong nước ở mức giá hiện tại.", facts: s => [['CS', `$${g(trd(s).cs)} nghìn`], ['PS', `$${g(trd(s).ps)} nghìn`]] },
  imports: { text: "Ở giá thế giới, khoảng chênh giữa lượng cầu và lượng cung trong nước: nhập khẩu dưới giá thị trường đóng, xuất khẩu trên nó.", facts: s => { const o = trd(s); return [["lượng cầu", g(o.Qd)], ["lượng cung", g(o.Qs)], [o.imp >= 0 ? 'imports' : 'exports', g(Math.abs(o.imp))]]; } },
  tariff: { text: "Hình chữ nhật doanh thu của thuế quan, và hai tam giác tổn thất vô ích của nó.", facts: () => [['revenue', `$${g(TF.gov)} nghìn`], ["DWL, sản xuất", `$${g(dwlMake)} nghìn`], ["DWL, tiêu dùng", `$${g(dwlBuy)} nghìn`]] },
};
