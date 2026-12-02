// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2);                         // a number as short as it can be: 61.44, 24, 0.5
const usd = v => `${v < -1e-9 ? '−' : ''}$${g(Math.abs(v))}`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WORK, C = M.COST, K = M.CASES, [PR, BE, LO, SH] = K;
const n0 = M.MK.n0 * 1000, n1 = M.MK.n1 * 1000, farms = n => n.toLocaleString('en-US');
// the bakery's table, the farm's cost tables, and the profit table at the high price
const workTable = tbl(["công nhân <i>L</i>", ...W.map(r => r.L)], [["tổng sản phẩm", ...W.map(r => r.tp)], ["sản phẩm biên", '–', ...W.slice(1).map(r => f(r.mp, 0))], ["sản phẩm trung bình", '–', ...W.slice(1).map(r => g(r.ap))]]);
const totTable = tbl(["<i>Q</i> (thùng)", 'TFC', 'TVC', 'TC'], C.map(r => [r.q, r.fc, r.vc, r.tc]));
const avgTable = tbl(["<i>Q</i>", 'MC', 'AFC', 'AVC', 'ATC'], C.slice(1).map(r => [r.q, r.mc, g(r.afc), g(r.avc), g(r.atc)]));
const maxRows = C.slice(5).map(r => [r.q, M.MAXP * r.q, r.tc, M.MAXP * r.q - r.tc, M.MAXP, r.mc]);
const maxTable = tbl(["<i>Q</i>", 'TR', 'TC', 'profit', 'MR', 'MC'], maxRows);
const profTable = tbl(['price', `$${PR.P}`, `$${g(BE.P)}`, `$${LO.P}`], [['output', PR.q, BE.q, LO.q], ["tổng doanh thu", PR.tr, BE.tr, LO.tr], ["chi phí hiện", PR.explicit, BE.explicit, LO.explicit], ["chi phí ẩn", M.IMP, M.IMP, M.IMP],
  ["lợi nhuận kế toán", f(PR.acct, 0), f(BE.acct, 0), f(LO.acct, 0)], ["lợi nhuận kinh tế", f(PR.profit, 0), f(BE.profit, 0), f(LO.profit, 0)]]);
const mcw = L => M.PF.wage / W[L].mp;                 // the bakery's marginal cost of a loaf, hiring worker L

export const PAGES = [
  {
    kicker: "Chương 3", title: "Sản xuất, chi phí và mô hình cạnh tranh hoàn hảo", sub: "chi phí và doanh nghiệp cạnh tranh",
    body: `
      <p class="lede">Một doanh nghiệp biến đầu vào thành sản lượng, trả tiền cho chúng, và chọn làm ra bao nhiêu. Trong thị trường cạnh tranh hoàn hảo, nó không chọn giá của mình: thị trường đặt ra giá.</p>
      <p>Hình cho thấy một thị trường giả định về dâu tây ở bên trái và một trong ${farms(n0)} trang trại giống hệt nhau của nó ở bên phải. Cung và cầu của thị trường xác định mức giá, ${usd(BE.P)} một thùng; đường nét đứt màu xanh chuyển nó sang trang trại, nơi bán được bao nhiêu thùng tùy ý ở mức giá đó và không bán được thùng nào ở giá cao hơn. Trang trại làm ${BE.q} thùng mỗi ngày, tại nơi giá gặp chi phí biên của nó (màu đỏ).</p>
      <p>Rồi cầu tăng. Giá nhảy lên ${usd(PR.P)}, trang trại làm nhiều hơn, và kiếm được lợi nhuận kinh tế (hình chữ nhật đỏ). Lợi nhuận thu hút các trang trại mới vào, cung dịch sang phải, và giá giảm trở lại ${usd(BE.P)}, điểm thấp nhất của chi phí tổng trung bình của trang trại. Khi cầu giảm, thua lỗ đẩy các trang trại ra cho đến khi giá lại trở về.</p>
      <p>Chương này dựng bức tranh đó từ nền tảng: thêm một công nhân làm tăng bao nhiêu sản lượng (3.1), sản lượng tốn bao nhiêu trong ngắn hạn (3.2) và dài hạn (3.3), các nhà kinh tế hiểu lợi nhuận là gì (3.4), một doanh nghiệp chọn sản lượng thế nào (3.5), khi nào nó đóng cửa hoặc rời đi (3.6), và vì sao một thị trường cạnh tranh hoàn hảo cuối cùng lại hiệu quả (3.7). Mọi chi phí trên các trang này đều lấy từ bảng chi phí của một trang trại, nên các con số khớp nhau từ trang này sang trang khác. Đây là Phần 3 của AP Microeconomics, chiếm 22–25% phần trắc nghiệm, phần lớn nhất của đề thi.</p>`,
    cam: { target: [ST.side + 0.6, 0.2, 0], az: -4, el: 4, dist: 49 }, lit: 'frect', look: {}, scene: 'side',
    fig: "Thị trường đặt giá; trang trại chấp nhận nó",
  },
  {
    kicker: '3.1', title: "Hàm sản xuất", sub: "đầu vào đi vào, sản lượng đi ra",
    body: `
      <p class="lede"><b>Hàm sản xuất</b> cho biết một doanh nghiệp thu được bao nhiêu sản lượng từ mỗi tổ hợp đầu vào.</p>
      <p>Các nhà kinh tế chia thời gian theo điều doanh nghiệp có thể thay đổi:</p>
      <ul>
        <li>Trong <b>ngắn hạn</b> ít nhất một đầu vào là <b>cố định</b>, thường là tư bản: nhà xưởng, máy móc. Doanh nghiệp thay đổi sản lượng bằng cách thay đổi các đầu vào <b>biến đổi</b> của mình, như lao động.</li>
        <li>Trong <b>dài hạn</b> mọi đầu vào đều biến đổi: doanh nghiệp có thể xây nhà máy lớn hơn, hoặc đóng một nhà máy. Không có đầu vào cố định.</li>
      </ul>
      <p>Ngắn hạn không phải là một số tháng. Một xe bán đồ ăn có thể nhân đôi bếp của mình trong một tuần; một nhà máy thép cần nhiều năm.</p>
      <p>Một tiệm bánh giả định có một bếp và các lò nướng (cố định) và thuê thợ làm bánh (biến đổi). <b>Tổng sản phẩm</b> (TP) là sản lượng của nó ứng với mỗi số công nhân:</p>
      ${workTable}
      <p>Hình đi dọc TP, thuê từng công nhân một (bậc đỏ là phần công nhân đó thêm vào). Sản lượng tăng dốc lúc đầu, rồi chậm hơn, đạt đỉnh ${M.TPMAX.tp} ổ bánh với ${M.TPMAX.L} công nhân, và giảm khi công nhân thứ ${M.TPMAX.L + 1} làm chật bếp.</p>`,
    cam: { target: [ST.prod + 0.2, -0.4, 0], az: -4, el: 4, dist: 35 }, lit: 'tp', look: {}, scene: 'prod',
    fig: "Tổng sản phẩm khi thuê thêm công nhân",
  },
  {
    kicker: '3.1', title: "Sản phẩm biên và sản phẩm trung bình", sub: "năng suất biên giảm dần",
    body: `
      <p class="lede"><b>Sản phẩm biên</b> (MP) là sản lượng tăng thêm từ một đơn vị đầu vào nữa: MP = ΔTP ÷ ΔL. <b>Sản phẩm trung bình</b> (AP) là sản lượng trên mỗi đơn vị đầu vào: AP = TP ÷ L.</p>
      <p>Công nhân thứ 1 của tiệm bánh thêm ${W[1].mp} ổ, thứ 2 thêm ${W[2].mp}, thứ 3 thêm ${W[3].mp}: MP tăng khi công nhân <b>chuyên môn hóa</b>, một người nhào bột, một người tạo hình, một người ở lò. Công nhân thứ ${M.DMR} chỉ thêm ${W[M.DMR].mp}, rồi ${W[M.DMR + 1].mp}, ${W[M.DMR + 2].mp} và ${f(W[M.DMR + 3].mp, 0)}.</p>
      <p>Sự giảm đó là <b>năng suất biên giảm dần</b>: khi một doanh nghiệp thêm nhiều hơn một đầu vào trong khi giữ cố định các đầu vào khác, mỗi đơn vị thêm cuối cùng sẽ làm tăng ít sản lượng hơn đơn vị trước. Các công nhân dùng chung bếp và lò. Đây là một ý tưởng ngắn hạn; trong dài hạn tiệm bánh có thể xây một bếp thứ hai.</p>
      <p>Trên đồ thị dưới, MP (màu đỏ) được vẽ ở giữa các số công nhân, vì MP của mỗi công nhân là thay đổi giữa chúng. Ba điều đọc được từ nó:</p>
      <ul>
        <li>Khi MP còn dương, TP tăng; TP cao nhất tại nơi MP bằng không; MP âm (công nhân thứ ${M.PF.n}, ${f(W[M.PF.n].mp, 0)}) làm TP giảm.</li>
        <li>Khi MP ở trên AP, nó kéo trung bình lên; ở dưới, kéo xuống. Vì vậy <b>MP cắt AP tại cực đại của AP</b>: ${g(M.APMAX.ap)} ổ mỗi công nhân với ${M.APMAX.L} công nhân.</li>
        <li>Năng suất biên giảm dần bắt đầu tại nơi MP đạt đỉnh, không phải nơi nó chuyển sang âm.</li>
      </ul>`,
    cam: { target: [ST.prod + 0.2, -0.6, 0], az: 3, el: 3, dist: 35 }, lit: 'mp', look: {}, scene: 'prod',
    fig: "MP tăng, rồi giảm dần, và cắt AP tại đỉnh của nó",
  },
  {
    kicker: '3.2', title: "Chi phí cố định, biến đổi và tổng chi phí", sub: "sản lượng tốn bao nhiêu trong ngắn hạn",
    body: `
      <p class="lede">Trong ngắn hạn, <b>tổng chi phí</b> của một doanh nghiệp là <b>chi phí cố định</b> cộng <b>chi phí biến đổi</b> của nó: TC = TFC + TVC.</p>
      <ul>
        <li><b>Chi phí cố định</b> không thay đổi theo sản lượng: tiền thuê đất, bảo hiểm, khoản vay cho nhà kho đóng gói. Chúng như nhau ở mọi sản lượng, <i>kể cả bằng không</i>: một trang trại không hái gì vẫn phải trả.</li>
        <li><b>Chi phí biến đổi</b> tăng theo sản lượng: tiền công người hái, thùng, nhiên liệu. Sản lượng bằng không, chi phí biến đổi bằng không.</li>
      </ul>
      <p>Từ đây trở đi là một trang trại dâu tây giả định. Chi phí hằng ngày của nó:</p>
      ${totTable}
      <p>TFC là một đường phẳng ở ${usd(M.C.fc)}. TVC bắt đầu từ không và tăng, lúc đầu chậm, rồi nhanh hơn. TC là TVC được nâng lên ${usd(M.C.fc)}: hai đường có cùng hình dạng và cùng độ dốc tại mọi sản lượng, và khoảng cách giữa chúng luôn là TFC. Cột trong hình xếp chồng hai phần tại mức sản lượng trang trại đang làm.</p>
      <p>Trong dài hạn không có chi phí cố định: mọi chi phí đều biến đổi (3.3).</p>`,
    cam: { target: [ST.costs + 0.4, 0.1, 0], az: -4, el: 4, dist: 49 }, lit: 'totals', look: {}, scene: 'costs',
    fig: "TC là TVC nâng lên bằng TFC",
  },
  {
    kicker: '3.2', title: "Chi phí trung bình và chi phí biên", sub: "MC cắt AVC và ATC tại điểm thấp nhất của chúng",
    body: `
      <p class="lede"><b>Chi phí biên</b> là chi phí tăng thêm của một đơn vị nữa: MC = ΔTC ÷ ΔQ. <b>Chi phí trung bình</b> là chi phí trên mỗi đơn vị: AFC = TFC ÷ Q, AVC = TVC ÷ Q, ATC = TC ÷ Q = AFC + AVC.</p>
      ${avgTable}
      <p>Vì TFC không bao giờ thay đổi, MC cũng là ΔTVC ÷ ΔQ: đi từ ${C[7].q} đến ${C[8].q} thùng, TC tăng ${C[7].tc} → ${C[8].tc} và TVC ${C[7].vc} → ${C[8].vc}, cả hai đều tăng ${C[8].mc}.</p>
      <ul>
        <li><b>AFC</b> giảm tại mọi sản lượng: cùng ${usd(M.C.fc)} đó trải ra trên nhiều thùng hơn.</li>
        <li><b>MC</b> giảm, rồi tăng: điểm thấp nhất của nó ở ${M.MCMIN.q} thùng (${usd(M.MCMIN.c)} trên đường cong). Các chấm đỏ là MC của bảng, vẽ ở giữa các sản lượng.</li>
        <li><b>AVC</b> và <b>ATC</b> có dạng chữ U. Khoảng cách giữa chúng là AFC, nên nó thu hẹp khi sản lượng tăng.</li>
      </ul>
      <p>Giá trị biên kéo giá trị trung bình. Khi MC thấp hơn một giá trị trung bình, nó kéo trung bình xuống; khi MC cao hơn, nó kéo lên. Vì vậy <b>MC cắt AVC và ATC tại điểm cực tiểu của chúng</b>: của AVC tại ${M.SHUT.q} thùng, ${usd(M.SHUT.c)}; của ATC tại ${M.BE.q} thùng, ${usd(M.BE.c)}. Hãy vẽ như thế trong bài thi: MC đi lên qua đáy mỗi chữ U, đáy của AVC nằm bên trái và thấp hơn đáy của ATC.</p>`,
    cam: { target: [ST.costs + 0.4, 0.1, 0], az: 3, el: 3, dist: 49 }, lit: 'mc', look: {}, scene: 'costs',
    fig: "MC đi qua đáy của AVC và ATC",
  },
  {
    kicker: '3.2', title: "Vì sao chi phí biên tăng", sub: "và điều gì làm dịch chuyển các đường chi phí",
    body: `
      <p class="lede">Chi phí biên là hình ảnh phản chiếu của sản phẩm biên. Năng suất biên giảm dần làm đường MC dốc lên.</p>
      <p>Trở lại tiệm bánh, mỗi công nhân tốn ${usd(M.PF.wage)} một ngày. Chi phí tăng thêm của một ổ bánh là tiền lương chia cho số ổ công nhân đó thêm vào, MC = <i>w</i> ÷ MP:</p>
      <ul>
        <li>thuê công nhân thứ 3 (MP ${W[3].mp}): ${M.PF.wage} ÷ ${W[3].mp} = ${usd(mcw(3))} một ổ;</li>
        <li>công nhân thứ 5 (MP ${W[5].mp}): ${M.PF.wage} ÷ ${W[5].mp} = ${usd(mcw(5))};</li>
        <li>công nhân thứ 6 (MP ${W[6].mp}): ${M.PF.wage} ÷ ${W[6].mp} = ${usd(mcw(6))}.</li>
      </ul>
      <p>Khi MP tăng, MC giảm: đó là phần giảm của MC, do <b>chuyên môn hóa và phân công lao động</b>, mỗi công nhân làm tốt một việc. Khi MP giảm dần, MC tăng.</p>
      <p>Các đường chi phí dịch chuyển khi chi phí của một đầu vào hoặc năng suất của nó thay đổi. Hình chạy ba trường hợp so với các đường của trang trại (màu xám):</p>
      <ul>
        <li><b>Một đầu vào biến đổi tốn nhiều hơn</b> (lương tăng ${f(100 * (M.SHIFTS.cases[0].k - 1), 0)}%): MC, AVC và ATC dịch lên. AFC không di chuyển.</li>
        <li><b>Một chi phí cố định tăng</b> (tiền thuê tăng ${usd(M.SHIFTS.cases[1].df)} một ngày): chỉ AFC và ATC dịch lên. MC và AVC không di chuyển, vì chúng chỉ tính chi phí biến đổi.</li>
        <li><b>Năng suất tăng</b> (công nghệ tốt hơn, công nhân lành nghề hơn): mỗi thùng cần ít đầu vào hơn, nên MC, AVC và ATC dịch xuống.</li>
      </ul>
      <p>Trường hợp thứ hai là món ruột của AP: thuế khoán hay phí giấy phép là một chi phí cố định, nên nó để nguyên MC, và do đó để nguyên sản lượng tối đa hóa lợi nhuận (3.5).</p>`,
    cam: { target: [ST.shift + 0.4, 0.1, 0], az: -3, el: 3, dist: 28 }, lit: 'shifted', look: {}, scene: 'shift',
    fig: "Tiền lương, tiền thuê, công nghệ",
  },
  {
    kicker: '3.3', title: "Chi phí dài hạn", sub: "lợi thế kinh tế theo quy mô và quy mô hiệu quả tối thiểu",
    body: `
      <p class="lede">Trong dài hạn, một doanh nghiệp có thể thay đổi mọi đầu vào, nên mọi chi phí đều biến đổi. Nó chọn quy mô nhà máy.</p>
      <p>Mỗi quy mô nhà máy có đường ATC ngắn hạn riêng (màu xám). Đường <b>chi phí tổng trung bình dài hạn</b> (LRATC, màu đỏ) là chi phí thấp nhất trên mỗi đơn vị tại mỗi sản lượng khi doanh nghiệp có thể chọn bất kỳ quy mô nào: nó chạy phía dưới tất cả, chạm vào từng đường.</p>
      <p>Hình dạng của nó đến từ <b>lợi suất theo quy mô</b>, điều xảy ra với sản lượng khi mọi đầu vào tăng cùng tỷ lệ:</p>
      <ul>
        <li><b>Lợi suất tăng theo quy mô</b>: nhân đôi mọi đầu vào, sản lượng tăng hơn gấp đôi. Chi phí trên mỗi đơn vị giảm: <b>lợi thế kinh tế theo quy mô</b>. Doanh nghiệp lớn hơn có thể chuyên môn hóa công nhân và quản lý, dùng máy móc lớn hơn, hiệu quả hơn, và mua đầu vào với số lượng lớn.</li>
        <li><b>Lợi suất không đổi theo quy mô</b>: sản lượng gấp đôi; LRATC nằm ngang.</li>
        <li><b>Lợi suất giảm theo quy mô</b>: sản lượng tăng ít hơn gấp đôi. Chi phí trên mỗi đơn vị tăng: <b>bất lợi kinh tế theo quy mô</b>. Một doanh nghiệp rất lớn khó điều phối; các nhà quản lý mất dấu những gì đang diễn ra bên dưới.</li>
      </ul>
      <p>Sản lượng nhỏ nhất mà tại đó LRATC đạt điểm thấp nhất là <b>quy mô hiệu quả tối thiểu</b> (MES): ở đây ${M.LR.mes} thùng mỗi ngày, với ${usd(M.LR.min)} một thùng. Nhà máy riêng của trang trại (màu xanh, từ bảng chi phí của nó) chạm LRATC ngay tại đó.</p>
      <p>MES giúp xác định thị trường chứa bao nhiêu doanh nghiệp. Người mua muốn ${M.E0.Q.toFixed(0)} nghìn thùng mỗi ngày với ${usd(M.LR.min)}, đủ cho ${farms(n0)} trang trại ở quy mô hiệu quả tối thiểu: nhiều doanh nghiệp nhỏ, như cạnh tranh hoàn hảo cần. Nơi MES lớn so với toàn bộ cầu thị trường, như trong chế tạo máy bay, chỉ một vài doanh nghiệp có thể sản xuất với chi phí thấp, và thị trường tập trung (Chương 4).</p>`,
    cam: { target: [ST.long + 0.2, 0, 0], az: -3, el: 3, dist: 28 }, lit: 'lratc', look: {}, scene: 'long',
    fig: "LRATC dưới mọi quy mô nhà máy",
  },
  {
    kicker: '3.4', title: "Các loại lợi nhuận", sub: "kế toán, kinh tế và bình thường",
    body: `
      <p class="lede">Lợi nhuận là doanh thu trừ chi phí, nhưng chi phí nào? Kế toán viên trừ <b>chi phí hiện</b>, số tiền trả ra. Các nhà kinh tế còn trừ <b>chi phí ẩn</b>: chi phí cơ hội của các nguồn lực chủ sở hữu đã có.</p>
      <ul>
        <li><b>Lợi nhuận kế toán</b> = tổng doanh thu − chi phí hiện.</li>
        <li><b>Lợi nhuận kinh tế</b> = tổng doanh thu − chi phí hiện − chi phí ẩn = lợi nhuận kế toán − chi phí ẩn.</li>
      </ul>
      <p>Chủ trang trại tự làm ở trang trại, bỏ một công việc ${usd(M.IMPLICIT.wage)} một ngày ở nơi khác, và giữ khoản tiết kiệm trong đó mà lẽ ra sẽ kiếm ${usd(M.IMPLICIT.interest)} một ngày tiền lãi. Chi phí ẩn của cô ấy, ${usd(M.IMP)} một ngày, là một phần chi phí cố định của trang trại. Ở ba mức giá:</p>
      ${profTable}
      <p>Tại ${usd(BE.P)}, lợi nhuận kế toán của trang trại, ${usd(BE.acct)}, vừa đủ trả chi phí ẩn của cô ấy: lợi nhuận kinh tế bằng không. Đó là <b>lợi nhuận bình thường</b>, mức sinh lời vừa đủ giữ chủ sở hữu ở lại việc kinh doanh này thay vì lựa chọn tốt nhất kế tiếp. Một doanh nghiệp có lợi nhuận kinh tế bằng không đang làm tốt như có thể ở bất cứ nơi nào khác.</p>
      <p>Các doanh nghiệp phản ứng với lợi nhuận <b>kinh tế</b>, không phải lợi nhuận kế toán. Tại ${usd(LO.P)} trang trại cho thấy khoản lỗ kế toán ${usd(-LO.acct)}, nhưng khoản lỗ kinh tế của nó, ${usd(-LO.profit)}, mới là điều cho chủ sở hữu biết cô ấy sẽ làm tốt hơn ở nơi khác. Một doanh nghiệp có thể cho thấy lợi nhuận kế toán mà vẫn lỗ theo nghĩa kinh tế; chủ sở hữu sẽ rời bỏ nó trong dài hạn (3.6).</p>`,
    cam: { target: [ST.profit, 0.5, 0], az: -3, el: 3, dist: 27 }, lit: 'econ', look: {}, scene: 'profit',
    fig: "Doanh thu, chi phí và hai loại lợi nhuận",
  },
  {
    kicker: '3.5', title: "Tối đa hóa lợi nhuận", sub: "sản xuất tại nơi MR = MC",
    body: `
      <p class="lede">Một doanh nghiệp có lợi nhuận cao nhất tại mức sản lượng mà <b>doanh thu biên bằng chi phí biên</b>: MR = MC.</p>
      <p><b>Doanh thu biên</b> là doanh thu tăng thêm từ một đơn vị nữa, ΔTR ÷ ΔQ. Một trang trại trong thị trường cạnh tranh bán mọi thùng ở giá thị trường, nên MR của nó là giá, ở đây là ${usd(M.MAXP)}.</p>
      <p>Hãy nghĩ từng thùng một. Nếu thùng kế tiếp thêm vào doanh thu nhiều hơn chi phí (MR &gt; MC), làm nó sẽ tăng lợi nhuận: hãy làm. Nếu nó thêm vào chi phí nhiều hơn (MR &lt; MC), nó làm giảm lợi nhuận: đừng làm. Vì vậy mở rộng cho đến khi MR = MC.</p>
      ${maxTable}
      <p>Thùng thứ ${C[9].q} tốn ${usd(C[9].mc)} và mang lại ${usd(M.MAXP)}: hãy làm. Thùng thứ ${C[10].q} tốn ${usd(C[10].mc)}: lợi nhuận giảm từ ${usd(maxRows[4][3])} xuống ${usd(maxRows[5][3])}. Với một bảng, hãy sản xuất đơn vị cuối cùng mà MR ≥ MC.</p>
      <p>Đồ thị bên trái cho thấy cùng đáp án theo tổng: lợi nhuận là khoảng cách giữa TR và TC (màu đỏ), lớn nhất tại ${PR.q} thùng, nơi hai đường song song: độ dốc của TR là MR, độ dốc của TC là MC.</p>
      <p>MR = MC tìm ra sản lượng <i>tốt nhất</i>; nó không hứa hẹn có lợi nhuận. Cái tốt nhất có thể là một khoản lỗ, nếu giá thấp (3.6). Và MR = MC đúng tại nơi MC đang tăng: nơi MC đang giảm cắt qua MR, thêm một đơn vị vẫn làm tăng lợi nhuận.</p>`,
    cam: { target: [ST.max + 0.5, 0, 0], az: -3, el: 3, dist: 48 }, lit: 'mprobe', look: {}, scene: 'max',
    fig: "Khoảng cách lớn nhất tại MR = MC",
  },
  {
    kicker: '3.6', title: "Sản xuất hay đóng cửa", sub: "quyết định ngắn hạn",
    body: `
      <p class="lede">Trong ngắn hạn, một doanh nghiệp tiếp tục sản xuất chừng nào giá còn bù được chi phí biến đổi trung bình. Nếu giá giảm xuống dưới AVC nhỏ nhất, nó đóng cửa.</p>
      <p>Một doanh nghiệp <b>đóng cửa</b> không sản xuất gì nhưng vẫn phải trả chi phí cố định: khoản lỗ của nó là TFC. Vì vậy câu hỏi là sản xuất có lỗ ít hơn thế không. Có, mỗi khi doanh thu bù được chi phí biến đổi (TR ≥ TVC, hay P ≥ AVC): mỗi đô la trên AVC đều góp vào chi phí cố định.</p>
      <ul>
        <li><b>P &gt; ATC</b> (${usd(PR.P)}): lợi nhuận kinh tế. Sản xuất ${PR.q} thùng.</li>
        <li><b>P = ATC nhỏ nhất</b> (${usd(BE.P)}): <b>điểm hòa vốn</b>, ${BE.q} thùng. Lợi nhuận bình thường, lợi nhuận kinh tế bằng không.</li>
        <li><b>AVC nhỏ nhất ≤ P &lt; ATC</b> (${usd(LO.P)}): lỗ, nhưng vẫn tiếp tục sản xuất. Tại ${LO.q} thùng doanh thu là ${usd(LO.tr)} so với chi phí biến đổi ${usd(C[LO.q].vc)}, còn lại ${usd(LO.tr - C[LO.q].vc)} góp vào chi phí cố định ${usd(M.C.fc)}. Khoản lỗ, ${usd(-LO.profit)}, tốt hơn khoản lỗ ${usd(M.C.fc)} khi đóng cửa.</li>
        <li><b>P &lt; AVC nhỏ nhất</b> (${usd(SH.P)}): <b>đóng cửa</b>. Không sản lượng nào bù được chi phí biến đổi; mỗi thùng làm khoản lỗ sâu thêm. Chỉ mất ${usd(M.C.fc)} và không hơn.</li>
      </ul>
      <p><b>Điểm đóng cửa</b> là cực tiểu của AVC, (${M.SHUT.q} thùng, ${usd(M.SHUT.c)}). Vì vậy <b>đường cung ngắn hạn</b> của doanh nghiệp là đường MC của nó phía trên AVC nhỏ nhất: ở mỗi mức giá nó cung tại nơi P = MC, và không gì dưới ${usd(M.SHUT.c)}. Cộng MC của mọi trang trại cho ra đường cung của thị trường.</p>`,
    cam: { target: [ST.firm + 0.6, 0.1, 0], az: -3, el: 3, dist: 28 }, lit: 'kpoints', look: {}, scene: 'firm',
    fig: "Lợi nhuận, hòa vốn, lỗ, đóng cửa",
  },
  {
    kicker: '3.6', title: "Gia nhập hay rút lui", sub: "quyết định dài hạn",
    body: `
      <p class="lede">Trong dài hạn, khi không có rào cản gia nhập hay rút lui, các doanh nghiệp gia nhập thị trường nơi có lợi nhuận kinh tế và rời khỏi thị trường nơi họ kỳ vọng lỗ kinh tế.</p>
      <p>Hãy theo dõi vòng lặp của hình, với mọi trang trại giống hệt trang trại của chúng ta:</p>
      <ol>
        <li>Thị trường bắt đầu ở trạng thái cân bằng dài hạn: ${farms(n0)} trang trại, giá ${usd(M.E0.P)}, ${M.E0.Q.toFixed(0)} nghìn thùng mỗi ngày. Mỗi trang trại hòa vốn.</li>
        <li>Cầu tăng ${M.MK.s} nghìn thùng tại mọi mức giá. Trong ngắn hạn số trang trại cố định, nên giá tăng lên ${usd(M.ESR.P)} và mỗi trang trại làm ${PR.q} thùng với lợi nhuận kinh tế ${usd(PR.profit)} một ngày.</li>
        <li>Lợi nhuận đó là một tín hiệu: nguồn lực kiếm được nhiều ở đây hơn ở nơi khác. Các trang trại mới <b>gia nhập</b>, cung thị trường dịch sang phải, và giá giảm, cho đến khi trở về ${usd(M.ELR.P)}, cực tiểu của ATC, và lợi nhuận biến mất. Giờ ${farms(n1)} trang trại làm ${M.ELR.Q.toFixed(0)} nghìn thùng.</li>
        <li>Cầu giảm trở lại. Với ngành lớn hơn, giá giảm xuống ${usd(M.ELO.P)}: mỗi trang trại lỗ ${usd(-LO.profit)} một ngày, nhưng bù được AVC, nên tạm thời vẫn tiếp tục sản xuất.</li>
        <li>Trong dài hạn, thua lỗ đẩy các trang trại <b>rút lui</b>. Cung dịch sang trái cho đến khi giá lại là ${usd(M.E0.P)}.</li>
      </ol>
      <p>Gia nhập và rút lui làm dịch chuyển <b>đường cung thị trường</b>; mỗi doanh nghiệp chỉ trượt dọc đường MC của mình. Chúng chỉ dừng khi lợi nhuận kinh tế bằng không, nên một doanh nghiệp cạnh tranh chỉ kiếm lợi nhuận bình thường trong dài hạn.</p>`,
    cam: { target: [ST.side + 0.6, 0.2, 0], az: 3, el: 5, dist: 49 }, lit: 'msup', look: {}, scene: 'side',
    fig: "Lợi nhuận thu hút gia nhập; thua lỗ đẩy rút lui",
  },
  {
    kicker: '3.7', title: "Cạnh tranh hoàn hảo", sub: "người chấp nhận giá: P = MR = AR = D",
    body: `
      <p class="lede">Một thị trường <b>cạnh tranh hoàn hảo</b> có nhiều doanh nghiệp nhỏ bán một sản phẩm giống hệt nhau, không có rào cản gia nhập hay rút lui. Không doanh nghiệp đơn lẻ nào có sức mạnh thị trường.</p>
      <ul>
        <li><b>Nhiều người bán</b>, mỗi người quá nhỏ để thay đổi giá thị trường; và nhiều người mua.</li>
        <li>Một <b>sản phẩm giống hệt nhau (tiêu chuẩn hóa)</b>: dâu tây của trang trại này tốt như của trang trại khác.</li>
        <li><b>Gia nhập và rút lui tự do</b>, và người mua và người bán biết giá.</li>
      </ul>
      <p>Vì vậy mỗi doanh nghiệp là một <b>người chấp nhận giá</b>. Nó có thể bán bao nhiêu tùy ý ở giá thị trường, và không bán được gì ở giá cao hơn: người mua sẽ sang trang trại bên cạnh. Đường cầu của nó <b>co giãn hoàn toàn</b>, một đường nằm ngang ở giá thị trường.</p>
      <p>Mỗi thùng bán cùng một giá, nên mỗi thùng thêm giá đó vào doanh thu (MR = P) và doanh thu trên mỗi thùng cũng là giá đó (AR = TR ÷ Q = P). Với doanh nghiệp cạnh tranh, <b>P = MR = AR = D</b>: một đường.</p>
      <p>Đề thi AP yêu cầu vẽ nó thành <b>các đồ thị đặt cạnh nhau</b>, như trong hình. Thị trường (bên trái) có cầu dốc xuống và cung dốc lên; điểm cắt của chúng xác định giá. Chuyển mức giá đó sang doanh nghiệp (bên phải) thành đường nằm ngang MR = D, rồi đánh dấu sản lượng tại nơi nó gặp MC. Ghi nhãn lượng của thị trường là <i>Q</i><sub>M</sub> và của doanh nghiệp là <i>Q</i><sub>F</sub>: ${BE.q} thùng của trang trại chỉ là một phần rất nhỏ trong ${M.E0.Q.toFixed(0)} nghìn của thị trường.</p>
      <p>Giá truyền thông tin: giá thị trường cho mỗi trang trại biết người mua đánh giá thêm một thùng bao nhiêu, và trang trại sản xuất cho đến khi chi phí biên của nó đạt mức đó. Không trang trại nào cần biết gì thêm.</p>`,
    cam: { target: [ST.side + 0.6, 0.2, 0], az: -2, el: 3, dist: 49 }, lit: 'fprice', look: {}, scene: 'side',
    fig: "Cạnh nhau: thị trường và doanh nghiệp",
  },
  {
    kicker: '3.7', title: "Lợi nhuận và lỗ trên đồ thị", sub: "một hình chữ nhật: (P − ATC) × Q",
    body: `
      <p class="lede">Trên đồ thị doanh nghiệp, lợi nhuận hoặc lỗ kinh tế là một hình chữ nhật: chiều cao là khoảng cách giữa giá và ATC tại sản lượng đã chọn, chiều rộng là sản lượng.</p>
      <p>Lợi nhuận = TR − TC = (P × Q) − (ATC × Q) = <b>(P − ATC) × Q</b>. Để tô bóng nó: tìm Q tại MR = MC; đi lên đến ATC tại Q đó; hình chữ nhật chạy giữa đường giá và ATC đó, từ không đến Q.</p>
      <ul>
        <li>Tại ${usd(PR.P)}: ${PR.q} thùng, ATC ${usd(PR.atc)}. Lợi nhuận (${usd(PR.P)} − ${usd(PR.atc)}) × ${PR.q} = ${usd(PR.profit)}, bằng TR − TC = ${PR.tr} − ${PR.tc}. Hình chữ nhật nằm trên ATC, dưới giá.</li>
        <li>Tại ${usd(BE.P)}: ${BE.q} thùng, ATC ${usd(BE.atc)}. Không có hình chữ nhật: lợi nhuận kinh tế bằng không.</li>
        <li>Tại ${usd(LO.P)}: ${LO.q} thùng, ATC ${usd(LO.atc)}. Lỗ (${usd(LO.atc)} − ${usd(LO.P)}) × ${LO.q} = ${usd(-LO.profit)}. Hình chữ nhật nằm dưới ATC, trên giá.</li>
      </ul>
      <p>Các lỗi thường gặp: dùng sản lượng tại P = ATC hoặc tại nơi ATC thấp nhất (doanh nghiệp sản xuất tại MR = MC); đo chiều cao đến AVC thay vì ATC; hoặc đọc ATC ở sai sản lượng.</p>
      <p>Khi lỗ, trang trại vẫn sản xuất khi P ≥ AVC. Tại ${usd(LO.P)}, AVC ở ${LO.q} thùng là ${usd(LO.avc)}, thấp hơn giá, nên sản xuất lỗ ${usd(-LO.profit)} trong khi đóng cửa sẽ lỗ ${usd(M.C.fc)}.</p>`,
    cam: { target: [ST.firm + 0.6, 0.1, 0], az: 3, el: 3, dist: 28 }, lit: 'krect', look: {}, scene: 'firm',
    fig: "Hình chữ nhật lợi nhuận hoặc lỗ",
  },
  {
    kicker: '3.7', title: "Cân bằng dài hạn và hiệu quả", sub: "P = MC = ATC nhỏ nhất",
    body: `
      <p class="lede">Ở trạng thái cân bằng dài hạn, một thị trường cạnh tranh hoàn hảo vừa <b>hiệu quả về phân bổ</b> vừa <b>hiệu quả về sản xuất</b>, và mọi doanh nghiệp kiếm lợi nhuận kinh tế bằng không.</p>
      <ul>
        <li><b>Hiệu quả phân bổ</b>: thị trường làm ra lượng mà xã hội đánh giá cao nhất, tại nơi lợi ích biên của đơn vị cuối cùng bằng chi phí biên của nó. Cầu đo lợi ích biên của người mua; cung đo chi phí biên của doanh nghiệp. Tại điểm cân bằng giá bằng cả hai: <b>P = MB = MC</b>, ở đây ${usd(M.E0.P)} tại ${M.E0.Q.toFixed(0)} nghìn thùng. Lệch khỏi đó, cột đỏ là khoảng cách: vượt quá điểm cân bằng một thùng tốn nhiều hơn giá trị với người mua; chưa đến đó, một thùng đáng giá hơn chi phí lại không được làm ra.</li>
        <li><b>Hiệu quả sản xuất</b>: hàng hóa được làm ra với chi phí thấp nhất có thể, tại cực tiểu của ATC. Trong dài hạn, gia nhập và rút lui buộc giá về ATC nhỏ nhất, và mỗi doanh nghiệp sản xuất tại đó: <b>P = ATC nhỏ nhất</b>, ${BE.q} thùng với ${usd(BE.atc)}. Ở bất kỳ sản lượng nào khác (cột đỏ trên trang trại), mỗi thùng sẽ tốn nhiều hơn.</li>
        <li><b>Lợi nhuận kinh tế bằng không</b>: P = ATC. Chỉ có lợi nhuận bình thường.</li>
      </ul>
      <p>Cả ba cùng đúng tại một điểm: <b>P = MR = MC = ATC nhỏ nhất</b>. Hiệu quả phân bổ cũng đúng trong cân bằng ngắn hạn, vì mọi doanh nghiệp đã sản xuất tại P = MC; hiệu quả sản xuất phải đợi đến dài hạn, khi gia nhập và rút lui đưa giá về ATC nhỏ nhất.</p>`,
    cam: { target: [ST.eff + 0.6, 0.2, 0], az: -3, el: 3, dist: 49 }, lit: 'elost', look: {}, scene: 'eff',
    fig: "P = MB = MC = ATC nhỏ nhất",
  },
  {
    kicker: '3.7', title: "Chi phí không đổi, tăng dần và giảm dần", sub: "đường cung dài hạn",
    body: `
      <p class="lede">Giá dừng ở đâu sau khi gia nhập phụ thuộc vào việc sự tăng trưởng của ngành có làm thay đổi chi phí của các doanh nghiệp trong ngành hay không. <b>Đường cung dài hạn</b> (LRS) nối các điểm cân bằng dài hạn.</p>
      <p>Trong hình, cầu tăng từ D<sub>0</sub> lên D<sub>1</sub>. Giá đầu tiên nhảy dọc cung ngắn hạn đến ${usd(M.ESR.P)}; rồi các doanh nghiệp gia nhập. Nó kết thúc ở đâu phụ thuộc vào ngành:</p>
      <ul>
        <li><b>Ngành có chi phí không đổi</b>: gia nhập không làm thay đổi giá đầu vào, nên ATC của mỗi doanh nghiệp giữ nguyên và giá trở về ${usd(M.LRS.P[0])}. LRS <b>nằm ngang</b>; sản lượng tăng lên ${M.LRS_Q[0].toFixed(0)} nghìn thùng.</li>
        <li><b>Ngành có chi phí tăng dần</b>: các doanh nghiệp mới trả giá lên các đầu vào khan hiếm (đất canh tác, người hái), làm dịch lên các đường chi phí của mọi doanh nghiệp. Giá dài hạn mới cao hơn, ${usd(M.LRS.P[1])}. LRS <b>dốc lên</b>; sản lượng ${M.LRS_Q[1].toFixed(0)} nghìn.</li>
        <li><b>Ngành có chi phí giảm dần</b>: một ngành lớn hơn làm giảm chi phí của các doanh nghiệp trong ngành, chẳng hạn khi các nhà cung cấp đầu vào chuyên biệt lớn lên và rẻ hơn. Giá mới thấp hơn, ${usd(M.LRS.P[2])}. LRS <b>dốc xuống</b>; sản lượng ${M.LRS_Q[2].toFixed(0)} nghìn.</li>
      </ul>
      <p>Trong mỗi trường hợp, các doanh nghiệp kết thúc tại cực tiểu của ATC (mới) với lợi nhuận kinh tế bằng không: giá dài hạn được xác định bởi vị trí của ngành trên các chi phí dài hạn của nó. Phần lớn chương này giả định chi phí không đổi; nhiều ngành dùng đầu vào khan hiếm có chi phí tăng dần.</p>`,
    cam: { target: [ST.lrs + 0.4, 0.1, 0], az: -3, el: 3, dist: 28 }, lit: 'lrs', look: {}, scene: 'lrs',
    fig: "Nằm ngang, đi lên, đi xuống",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const side = s => M.sideAt(M.clk(s, 'side'));
const firmP = s => M.firmP(M.clk(s, 'firm'));
const out = (P) => { const q = M.qStar(P); return [['price', usd(P)], ['output', `${f(q, 1)} crates`], ['profit', usd(M.profitAt(P, q))]]; };
const firmPlates = (K, P) => ({
  [`${K}cost`]: { text: `Các đường chi phí của trang trại, từ bảng chi phí của nó. MC (màu đỏ) cắt AVC tại điểm thấp nhất (${M.SHUT.q} thùng, ${usd(M.SHUT.c)}) và ATC tại điểm thấp nhất (${M.BE.q} thùng, ${usd(M.BE.c)}).`, facts: () => [["AVC nhỏ nhất", usd(M.SHUT.c)], ["ATC nhỏ nhất", usd(M.BE.c)], ["chi phí cố định", usd(M.C.fc)]] },
  [`${K}price`]: { text: "Mức giá trang trại nhận từ thị trường: cầu, doanh thu biên và doanh thu trung bình của nó, một đường nằm ngang. Nó sản xuất tại nơi đường đó gặp MC.", facts: s => out(P(s)) },
  [`${K}rect`]: { text: "Lợi nhuận hoặc lỗ kinh tế: (P − ATC) × Q tại sản lượng mà P = MC. Trên ATC là lợi nhuận; dưới là lỗ.", facts: s => { const p = P(s), q = M.qStar(p); return [["P − ATC", q ? usd(p - M.atc(q)) : '–'], ["× Q", f(q, 1)], ["= lợi nhuận", usd(M.profitAt(p, q))]]; } },
});
export const PLATES = {
  ...firmPlates('f', s => side(s).P), ...firmPlates('k', firmP), ...firmPlates('g', () => M.BE.c),
  mdem: { text: `Cầu thị trường về dâu tây: Qd = ${M.MK.A} − P, tính bằng nghìn thùng mỗi ngày, dịch chuyển khi thị hiếu, thu nhập hoặc các nhân tố quyết định khác thay đổi.`, facts: s => [["dịch chuyển một đoạn", `${f(side(s).s, 0)} nghìn thùng`]] },
  msup: { text: "Cung thị trường ngắn hạn: MC của mỗi trang trại phía trên AVC nhỏ nhất, nhân với số trang trại. Gia nhập dịch nó sang phải; rút lui, sang trái.", facts: s => { const a = side(s); return [['farms', farms(Math.round(a.n * 1000))], ["mỗi trang trại làm", `${f(a.q, 1)} crates`]]; } },
  meq: { text: "Điểm cân bằng thị trường: mức giá mà mọi trang trại chấp nhận.", facts: s => { const a = side(s); return [['price', usd(a.P)], ['quantity', `${f(a.Q, 0)} nghìn thùng`], ['now', a.phase]]; } },
  edem: { text: "Cầu thị trường: số tiền người mua sẽ trả cho thêm một thùng, lợi ích biên của họ.", facts: () => [["lúc cân bằng", usd(M.E0.P)]] },
  esup: { text: `Cung thị trường: các chi phí biên của ${farms(n0)} trang trại cộng lại.`, facts: () => [["lúc cân bằng", usd(M.E0.P)]] },
  eeq: { text: "Cân bằng dài hạn: P = MB = MC, lượng hiệu quả về phân bổ.", facts: () => [['price', usd(M.E0.P)], ['quantity', `${M.E0.Q.toFixed(0)} nghìn thùng`]] },
  elost: { text: "Một đầu dò lệch khỏi điểm cân bằng. Ở thị trường, khoảng cách giữa lợi ích biên và chi phí biên; ở trang trại, ATC cao hơn cực tiểu của nó bao nhiêu.", facts: s => { const u = M.effU(M.clk(s, 'eff')), Q = M.E0.Q + M.EFF.dQ * u, q = M.BE.q + M.EFF.dq * u; return [["Q của thị trường", f(Q, 0)], ["MB − MC", usd((M.MK.A - Q) - M.pS(Q, M.MK.n0))], ["Q của trang trại", f(q, 1)], ['ATC', usd(M.atc(q))]]; } },
  tp: { text: "Tổng sản phẩm: sản lượng của tiệm bánh ứng với mỗi số công nhân, với bếp cố định.", facts: () => W.slice(1).map(r => [`${r.L} worker${r.L > 1 ? 's' : ''}`, `${r.tp} loaves`]) },
  mp: { text: "Sản phẩm biên: số ổ bánh tăng thêm từ một công nhân nữa. Nó tăng, rồi giảm dần, và trở thành âm.", facts: () => W.slice(1).map(r => [`worker ${r.L}`, f(r.mp, 0)]) },
  ap: { text: "Sản phẩm trung bình: số ổ bánh trên mỗi công nhân. MP cắt nó tại đỉnh.", facts: () => [["AP cao nhất", `${g(M.APMAX.ap)} tại ${M.APMAX.L} công nhân`]] },
  workers: { text: "Đầu vào biến đổi: thợ làm bánh, được thuê từng người một vào một căn bếp có kích thước cố định.", facts: s => [['workers', f(M.prodL(M.clk(s, 'prod')), 1)], ['wage', `${usd(M.PF.wage)} một ngày`]] },
  totals: { text: `Tổng chi phí cố định, biến đổi và tổng chi phí. TC và TVC có cùng hình dạng, cách nhau ${usd(M.C.fc)}.`, facts: () => [['TFC', usd(M.C.fc)], ["TVC tại 8", usd(C[8].vc)], ["TC tại 8", usd(C[8].tc)]] },
  stack: { text: "Tổng chi phí tại sản lượng hiện tại: chi phí biến đổi (màu xanh) dưới chi phí cố định (màu xám).", facts: s => { const q = M.costQ(M.clk(s, 'costs')); return [['Q', f(q, 1)], ['TVC', usd(M.vc(q))], ['TFC', usd(M.C.fc)], ['TC', usd(M.tc(q))]]; } },
  mc: { text: "Chi phí biên: độ dốc của TC (và của TVC). Chấm đỏ: MC của bảng, ở giữa các sản lượng.", facts: () => [["MC thấp nhất", `${usd(M.MCMIN.c)} tại ${M.MCMIN.q} thùng`], ["cắt AVC", `${M.SHUT.q} crates`], ["cắt ATC", `${M.BE.q} crates`]] },
  avgs: { text: "ATC (màu mực), AVC (màu xanh) và AFC (màu xám). Khoảng cách giữa ATC và AVC là AFC.", facts: s => { const q = Math.max(M.costQ(M.clk(s, 'costs')), 1); return [['Q', f(q, 1)], ['ATC', usd(M.atc(q))], ['AVC', usd(M.avc(q))], ['AFC', usd(M.afc(q))]]; } },
  mins: { text: "MC cắt AVC và ATC tại điểm thấp nhất của chúng.", facts: () => [["AVC nhỏ nhất", `${usd(M.SHUT.c)} at ${M.SHUT.q}`], ["ATC nhỏ nhất", `${usd(M.BE.c)} at ${M.BE.q}`]] },
  probe: { text: "Mọi chi phí trên mỗi đơn vị tại sản lượng hiện tại.", facts: s => { const q = M.costQ(M.clk(s, 'costs')); return [['Q', f(q, 1)], ['MC', usd(M.mc(q))]]; } },
  ghost: { text: "Các đường chi phí của trang trại trước mọi thay đổi.", facts: () => [["AVC nhỏ nhất", usd(M.SHUT.c)], ["ATC nhỏ nhất", usd(M.BE.c)]] },
  shifted: { text: "Các đường chi phí sau thay đổi. Giá của một đầu vào biến đổi làm dịch MC, AVC và ATC; một chi phí cố định chỉ làm dịch AFC và ATC.", facts: s => { const a = M.shiftAt(M.clk(s, 'shift')); return [['now', M.SHIFTS.cases[a.i].name], ["MC tại 8 thùng", usd(M.mc(8, a.k))], ["ATC tại 8 thùng", usd(M.atc(8, a.k, a.df))]]; } },
  lratc: { text: "Chi phí tổng trung bình dài hạn: chi phí thấp nhất trên mỗi thùng tại mỗi sản lượng khi mọi đầu vào có thể thay đổi.", facts: () => [['lowest', usd(M.LR.min)], ['from', `${M.LR.mes} thùng (MES)`], ['to', `${M.LR.flat} crates`]] },
  plants: { text: "Các đường ATC ngắn hạn của những quy mô nhà máy khác. LRATC chạm vào từng đường từ phía dưới.", facts: () => [["các nhà máy được vẽ", M.LR.plants.join(', ')]] },
  farmplant: { text: "ATC ngắn hạn của trang trại này, từ bảng chi phí của nó: đáy của nó chạm LRATC tại quy mô hiệu quả tối thiểu.", facts: () => [["ATC nhỏ nhất", `${usd(M.BE.c)} tại ${M.BE.q} thùng`]] },
  mes: { text: "Quy mô hiệu quả tối thiểu: sản lượng nhỏ nhất có chi phí trung bình dài hạn thấp nhất.", facts: () => [['MES', `${M.LR.mes} thùng mỗi ngày`], ['cost', usd(M.LR.min)]] },
  lrwalk: { text: "Quy mô doanh nghiệp di chuyển dọc LRATC: lợi thế kinh tế theo quy mô, rồi lợi suất không đổi, rồi bất lợi kinh tế theo quy mô.", facts: s => { const q = M.lrQ(M.clk(s, 'long')); return [['output', f(q, 1)], ['LRATC', usd(M.lratc(q))], ['', M.scaleOf(q)]]; } },
  revenue: { text: "Tổng doanh thu: giá × lượng.", facts: () => K.slice(0, 3).map(c => [`at ${usd(c.P)}`, usd(c.tr)]) },
  costbars: { text: "Chi phí kinh tế: chi phí hiện trả ra, cộng chi phí ẩn (tiền lương và lãi chủ sở hữu bỏ lỡ).", facts: () => [['implicit', usd(M.IMP)], ["chi phí hiện tại $87", usd(PR.explicit)]] },
  acct: { text: "Lợi nhuận kế toán: doanh thu trừ chỉ chi phí hiện.", facts: () => K.slice(0, 3).map(c => [`at ${usd(c.P)}`, usd(c.acct)]) },
  econ: { text: "Lợi nhuận kinh tế: doanh thu trừ chi phí hiện và chi phí ẩn. Bằng không là lợi nhuận bình thường.", facts: () => K.slice(0, 3).map(c => [`at ${usd(c.P)}`, usd(c.profit)]) },
  trtc: { text: `Tổng doanh thu (một đường thẳng, độ dốc ${usd(M.MAXP)}) và tổng chi phí.`, facts: () => [["TR tại 9", usd(PR.tr)], ["TC tại 9", usd(PR.tc)]] },
  gap: { text: "Lợi nhuận: khoảng cách thẳng đứng giữa TR và TC, rộng nhất tại nơi độ dốc của chúng, MR và MC, bằng nhau.", facts: s => { const q = M.maxQ(M.clk(s, 'max')); return [['Q', f(q, 1)], ['profit', usd(M.profitAt(M.MAXP, q))]]; } },
  mrmc: { text: "Doanh thu biên (giá) và chi phí biên. Sản xuất tại nơi chúng gặp nhau, trên MC đang tăng.", facts: () => [['MR', usd(M.MAXP)], ["MC = MR tại", `${PR.q} crates`]] },
  mprobe: { text: "Thêm một thùng: đáng làm chừng nào MR ≥ MC.", facts: s => { const q = M.maxQ(M.clk(s, 'max')); return [['Q', f(q, 1)], ['MR', usd(M.MAXP)], ['MC', usd(M.mc(q))]]; } },
  kpoints: { text: "Điểm hòa vốn (ATC nhỏ nhất) và điểm đóng cửa (AVC nhỏ nhất).", facts: () => [['break-even', `${usd(M.BE.c)}, ${M.BE.q} thùng`], ['shutdown', `${usd(M.SHUT.c)}, ${M.SHUT.q} thùng`]] },
  ldem: { text: "Cầu thị trường trước và sau khi tăng.", facts: () => [['shift', `${M.MK.s} nghìn thùng`]] },
  lsup: { text: "Cung ngắn hạn với các trang trại ban đầu. Cầu tăng dọc theo nó trước hết đưa giá lên.", facts: () => [["giá ngắn hạn", usd(M.ESR.P)]] },
  lrs: { text: "Cung dài hạn: qua các điểm cân bằng dài hạn trước và sau khi gia nhập.", facts: s => { const a = M.lrsAt(M.clk(s, 'lrs')); return [['now', M.LRS.name[a.i]], ["giá dài hạn", usd(M.LRS.P[a.i])], ['output', `${M.LRS_Q[a.i]} thousand`]]; } },
};
