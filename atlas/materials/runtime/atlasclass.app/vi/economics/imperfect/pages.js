// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => `${+x.toFixed(2)}`;                   // a number as short as it can be: 0.5, 2, 7.17
const usd = v => `$${v.toFixed(2)}`;
const k = v => `$${g(v)} nghìn`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const T = M.TABLE.slice(3, 10);
const mrTable = tbl(["<i>Q</i> (nghìn)", ...T.map(r => r.Q)], [["<i>P</i> ($)", ...T.map(r => r.P)], ["TR (nghìn $)", ...T.map(r => r.TR)], ['MR', ...T.map(r => r.MR)]]);
const S5 = M.step(5);
const structTable = tbl(['', 'firms', 'product', 'entry', "lợi nhuận dài hạn"], [
  ["cạnh tranh hoàn hảo", 'many', 'identical', 'free', 'zero'], ["cạnh tranh độc quyền", 'many', 'differentiated', 'easy', 'zero'],
  ['oligopoly', "một vài", "giống hệt nhau hoặc có khác biệt", "rào cản cao", "có thể kéo dài"], ['monopoly', 'one', "không có hàng thay thế gần", 'blocked', "có thể kéo dài"]]);
const welTable = tbl(["nghìn $", 'competitive', 'monopoly'], [
  ["<i>Q</i>, <i>P</i>", `${M.QC}, ${usd(M.PC)}`, `${M.QM}, ${usd(M.PM)}`], ["thặng dư tiêu dùng", g(M.CS_C), g(M.CS_M)], ["thặng dư sản xuất", g(M.PS_C), g(M.PS_M)],
  ["tổn thất vô ích", 0, g(M.DWL)], ["tổng thặng dư", g(M.TS), g(M.CS_M + M.PS_M)]]);
const [NU, NF, NO] = M.NSTOPS;
const natTable = tbl(['', "<i>Q</i>", "<i>P</i>", 'ATC', "lợi nhuận (nghìn $)"], M.NSTOPS.map(s => [s.name, g(s.Q), usd(s.P), usd(s.ATC), g(s.profit).replace('-', '−')]));
const pdTable = tbl(["nghìn $", "một mức giá", "phân biệt giá hoàn hảo"], [
  ["<i>Q</i>", M.QM, M.QC], ["thặng dư tiêu dùng", g(M.CS_M), 0], ["tổn thất vô ích", g(M.DWL), 0], ['profit', g(M.PROFIT), g(M.PROFIT_PD)]]);
const SR = M.SR, LR = M.LR, L = M.SRL;
const P = M.PAY, OS = M.OSTOPS;
const pay = (a, b) => `${P[a][b][0]}, ${P[a][b][1]}`;
const gameTable = tbl(['', "B thông đồng", "B gian lận"], [["<b>A thông đồng</b>", pay(0, 0), pay(0, 1)], ["<b>A gian lận</b>", pay(1, 0), pay(1, 1)]]);
const [N0, N1] = M.NEED;

export const PAGES = [
  {
    kicker: "Chương 4", title: "Cạnh tranh không hoàn hảo", sub: "độc quyền, độc quyền nhóm và lý thuyết trò chơi",
    body: `
      <p class="lede">Hầu hết các doanh nghiệp không phải người chấp nhận giá. Một doanh nghiệp có thể tự đặt giá thì bán ít hơn, tính giá cao hơn, và để lại một khoảng chênh giữa mức người mua sẵn lòng trả và chi phí của đơn vị cuối cùng.</p>
      <p>Hình là một loại thuốc giả định đang có bằng sáng chế. Một thị trường cạnh tranh sẽ bán tại nơi giá bằng chi phí biên: ${M.QC} nghìn liều với ${usd(M.PC)}. Doanh nghiệp duy nhất được phép bán nó chọn ${M.QM} nghìn liều với ${usd(M.PM)}. Người mua mất thặng dư, doanh nghiệp được một phần của nó, và tam giác đỏ, trị giá ${k(M.DWL)} mỗi tháng, không về tay ai: những liều mà người mua đánh giá cao hơn chi phí, không bao giờ được làm ra.</p>
      <p>Tam giác đó là chủ đề của chương. Mọi cấu trúc thị trường ở đây, <b>độc quyền</b>, <b>cạnh tranh độc quyền</b> và <b>độc quyền nhóm</b>, đều tối đa hóa lợi nhuận tại nơi doanh thu biên bằng chi phí biên, như một doanh nghiệp cạnh tranh. Nhưng vì mỗi doanh nghiệp đối mặt với đường cầu dốc xuống, giá của nó cuối cùng cao hơn chi phí biên, và thị trường <b>kém hiệu quả</b>.</p>
      <p>Đây là Phần 4 của AP Microeconomics, chiếm 15–22% phần trắc nghiệm, và là nội dung thường gặp trong phần tự luận: hãy chuẩn bị vẽ một độc quyền hoặc một doanh nghiệp cạnh tranh độc quyền, tô bóng lợi nhuận và tổn thất vô ích, và đọc một ma trận kết quả nhận được.</p>`,
    cam: { target: [ST.welfare + 0.2, 0.2, 0], az: -14, el: 8, dist: 31 }, lit: 'dwl', look: {}, scene: 'welfare',
    fig: "Thặng dư mà một nhà độc quyền phá hủy",
  },
  {
    kicker: '4.1', title: "Thị trường cạnh tranh không hoàn hảo", sub: "ít người bán, và rào cản gia nhập",
    body: `
      <p class="lede">Một thị trường là <b>cạnh tranh không hoàn hảo</b> khi các doanh nghiệp có một số quyền lực đối với giá. Trên thị trường sản phẩm có ba cấu trúc như vậy: <b>độc quyền</b>, <b>độc quyền nhóm</b> và <b>cạnh tranh độc quyền</b>. Trên thị trường yếu tố sản xuất có <b>độc quyền mua</b>, một người mua lao động duy nhất (Chương 5).</p>
      ${structTable}
      <p>Điều duy trì sức mạnh thị trường là các <b>rào cản gia nhập</b>, giữ các doanh nghiệp mới ở ngoài ngay cả khi lợi nhuận cao:</p>
      <ul>
        <li><b>Chi phí cố định hoặc chi phí khởi sự cao</b>: một nhà máy thép, một lưới điện hay một chiếc máy bay phản lực mới tốn hàng tỷ trước khi bán được lần đầu.</li>
        <li><b>Rào cản pháp lý</b>: bằng sáng chế, bản quyền, giấy phép và đặc quyền kinh doanh của chính phủ. Một bằng sáng chế của Hoa Kỳ kéo dài 20 năm kể từ khi nộp đơn.</li>
        <li><b>Độc quyền sở hữu một nguồn lực then chốt</b>: một doanh nghiệp sở hữu mỏ khoáng sản duy nhất.</li>
      </ul>
      <p>Trong hình, một doanh nghiệp mới (màu đỏ) lần lượt thử từng thị trường. Nó đi vào hai thị trường đầu; các rào cản ngăn nó ở hai thị trường cuối. Nơi nó vào được, sự gia nhập cạnh tranh hết lợi nhuận trong dài hạn; nơi nó bị chặn lại, lợi nhuận có thể kéo dài.</p>
      <p>Hai hệ quả chạy xuyên suốt phần còn lại của chương. Mỗi doanh nghiệp này phải <b>hạ giá để bán nhiều hơn</b> (4.1, tiếp theo). Và cuối cùng nó tính một <b>mức giá cao hơn chi phí biên</b>: những người mua đánh giá một đơn vị cao hơn chi phí làm ra nó phải đứng ngoài, nên thị trường kém hiệu quả về phân bổ.</p>`,
    cam: { target: [ST.spectrum, -0.3, 0], az: -4, el: 6, dist: 43 }, lit: 'barriers', look: {}, scene: 'spectrum',
    fig: "Bốn cấu trúc thị trường",
  },
  {
    kicker: '4.1', title: "Doanh thu biên", sub: "vì sao nó nằm dưới đường cầu",
    body: `
      <p class="lede">Một doanh nghiệp đối mặt với đường cầu dốc xuống phải hạ giá để bán thêm một đơn vị, và (tính một mức giá cho mọi người) nó hạ giá trên mọi đơn vị. Vì vậy doanh thu tăng thêm từ một đơn vị nữa, tức <b>doanh thu biên</b>, thấp hơn giá của nó.</p>
      <p>Cầu của loại thuốc là <i>P</i> = ${M.D.a} − <i>Q</i> (nghìn liều, đô la mỗi liều):</p>
      ${mrTable}
      <p>Đi từ 5 đến 6 nghìn liều, giá giảm từ ${usd(M.pd(5))} xuống ${usd(M.pd(6))}. Doanh nghiệp thu ${k(S5.gain)} từ nghìn liều mới, nhưng mất $1 trên mỗi liều trong 5 nghìn liều đang bán, ${k(S5.loss)}: MR = ${S5.gain} − ${S5.loss} = ${S5.mr} nghìn đô la cho nghìn liều đó, ${usd(S5.mr)} một liều, so với giá ${usd(M.pd(6))}. Hình thêm từng đơn vị một: màu xanh là doanh thu của đơn vị mới, màu đỏ là phần hạ giá trên tất cả các đơn vị còn lại.</p>
      <p>Với đường cầu thẳng <i>P</i> = <i>a</i> − <i>bQ</i>, đường MR bắt đầu từ cùng mức giá và giảm <b>dốc gấp đôi</b>: MR = <i>a</i> − 2<i>bQ</i>, ở đây là ${M.D.a} − 2<i>Q</i>. Nó cắt trục hoành tại nửa đường đến điểm chắn của cầu. (Trong bảng, mỗi MR nằm giữa hai lượng: MR ${S5.mr} của đơn vị thứ 6 là giá trị của đường thẳng tại 5.5.)</p>
      <p>Doanh nghiệp cạnh tranh hoàn hảo là ngoại lệ: nó bán được bao nhiêu tùy ý ở giá thị trường, nên đường cầu của nó nằm ngang và MR = <i>P</i>.</p>`,
    cam: { target: [ST.mr + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'loss', look: {}, scene: 'mr',
    fig: "Hạ giá trên mọi đơn vị",
  },
  {
    kicker: '4.2', title: "Độc quyền", sub: "sản lượng tại MR = MC, giá theo cầu",
    body: `
      <p class="lede"><b>Độc quyền</b> là người bán duy nhất một hàng hóa không có hàng thay thế gần, được bảo vệ bởi các rào cản gia nhập. Nó chính là thị trường, nên đối mặt với toàn bộ đường cầu thị trường.</p>
      <p>Như mọi doanh nghiệp, nó tối đa hóa lợi nhuận tại lượng có <b>MR = MC</b>. Dưới lượng đó, thêm một đơn vị làm tăng doanh thu nhiều hơn chi phí (MR &gt; MC): hãy làm. Trên đó, đơn vị cuối cùng tốn nhiều hơn mức mang lại (MR &lt; MC): đừng làm. Hình thử các lượng ở hai phía và dừng tại nơi khoảng cách đỏ khép lại.</p>
      <p>Với loại thuốc, MC = ${M.COST.c} + <i>Q</i>. Đặt ${M.D.a} − 2<i>Q</i> = ${M.COST.c} + <i>Q</i> cho <i>Q</i> = ${M.QM} nghìn liều. Rồi đến bước học sinh hay bỏ sót: <b>giá lấy từ đường cầu</b>, thẳng lên từ lượng đó, không phải từ điểm MR = MC. Người mua sẽ trả <i>P</i> = ${M.D.a} − ${M.QM} = ${usd(M.PM)} cho ${M.QM} nghìn liều.</p>
      <p>Vậy với độc quyền <b><i>P</i> &gt; MR = MC</b>: ở đây ${usd(M.PM)} so với ${usd(M.MCM)}. Độc quyền không có đường cung: nó không chấp nhận một mức giá rồi chọn lượng, mà chọn điểm trên đường cầu mà nó thích nhất.</p>
      <p>Trên đồ thị bài thi: ghi nhãn D, MR, MC và ATC; đánh dấu <i>Q</i><sub>m</sub> nơi MR cắt MC; đi lên đến D rồi sang ngang đến trục giá để có <i>P</i><sub>m</sub>.</p>`,
    cam: { target: [ST.mono + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'tryq', look: {}, scene: 'mono',
    fig: "MR = MC, rồi lên đường cầu",
  },
  {
    kicker: '4.2', title: "Lợi nhuận độc quyền", sub: "hình chữ nhật (P − ATC) × Q",
    body: `
      <p class="lede">Lợi nhuận là giá trừ chi phí tổng trung bình, nhân với lượng: trên đồ thị, là một <b>hình chữ nhật</b> từ ATC lên đến <i>P</i>, rộng bằng <i>Q</i>.</p>
      <p>Tại ${M.QM} nghìn liều, ATC = ${M.COST.F}/${M.QM} + ${M.COST.c} + ${M.QM}/2 = ${usd(M.ATCM)} một liều. Lợi nhuận là (${usd(M.PM)} − ${usd(M.ATCM)}) × ${M.QM} nghìn = ${k(M.PROFIT)} mỗi tháng. Hoặc, theo cách dài: tổng doanh thu ${usd(M.PM)} × ${M.QM} = ${k(M.TRM)}, tổng chi phí ${usd(M.ATCM)} × ${M.QM} = ${k(M.TCM)}.</p>
      <p>Vì các rào cản giữ đối thủ ở ngoài, <b>lợi nhuận kinh tế này có thể kéo dài trong dài hạn</b>, không như trong cạnh tranh hoàn hảo hay cạnh tranh độc quyền.</p>
      <p>Độc quyền không được đảm bảo có lợi nhuận. Nếu cầu yếu đến mức ATC nằm trên cầu tại mọi lượng, thì dù làm tốt nhất vẫn lỗ; khoản lỗ là cùng hình chữ nhật đó, với ATC trên <i>P</i>. Trong ngắn hạn nó vẫn tiếp tục sản xuất chừng nào giá còn bù được chi phí biến đổi trung bình, giống hệt doanh nghiệp cạnh tranh, và đóng cửa nếu không bù được.</p>
      <p>Chú ý hai cái bẫy. Lợi nhuận trên mỗi đơn vị là <i>P</i> − ATC, đọc tại lượng đã chọn, không phải tại đáy của đường ATC. Và độc quyền không tính mức giá cao nhất có thể: nó có thể bán 1 nghìn liều với ${usd(M.pd(1))}, nhưng lợi nhuận của nó cao nhất tại ${usd(M.PM)}.</p>`,
    cam: { target: [ST.mono + 0.2, 0.2, 0], az: 6, el: 5, dist: 28 }, lit: 'profit', look: { prof: 1 }, scene: 'mono',
    fig: "Lợi nhuận: (P − ATC) × Q",
  },
  {
    kicker: '4.2', title: "Độc quyền và hiệu quả", sub: "thặng dư tiêu dùng, thặng dư sản xuất và tổn thất vô ích",
    body: `
      <p class="lede">So với một thị trường cạnh tranh có cùng chi phí, độc quyền sản xuất ít hơn, tính giá cao hơn, và tạo ra <b>tổn thất vô ích</b>.</p>
      <p>Nếu loại thuốc được làm bởi nhiều doanh nghiệp cạnh tranh, đường MC sẽ là cung thị trường và thị trường sẽ cân bằng tại <i>P</i> = MC: ${M.QC} nghìn liều với ${usd(M.PC)}. Hình chuyển từ đó sang ${M.QM} với ${usd(M.PM)} của độc quyền:</p>
      ${welTable}
      <ul>
        <li><b>Thặng dư tiêu dùng</b> (màu xanh), tam giác dưới cầu và trên giá, thu nhỏ từ ${g(M.CS_C)} xuống ½ × ${M.QM} × (${M.D.a} − ${M.PM}) = ${g(M.CS_M)}.</li>
        <li><b>Thặng dư sản xuất</b> (màu xám), trên MC và dưới giá, tăng từ ${g(M.PS_C)} lên ${g(M.PS_M)}: một phần lấy từ người mua nhờ giá cao hơn.</li>
        <li><b>Tổn thất vô ích</b> (màu đỏ) là tam giác giữa cầu và MC từ ${M.QM} đến ${M.QC}: ½ × (${M.QC} − ${M.QM}) × (${M.PM} − ${M.MCM}) = ${g(M.DWL)}. Những liều đó có giá trị với người mua hơn chi phí làm ra, nhưng độc quyền không làm chúng.</li>
      </ul>
      <p>Độc quyền <b>kém hiệu quả về phân bổ</b> (<i>P</i> &gt; MC) và thường cũng <b>kém hiệu quả về sản xuất</b>: nó không nhất thiết sản xuất tại mức thấp nhất của ATC. Đó là lý do chính phủ hạn chế độc quyền bằng luật chống độc quyền (ở Hoa Kỳ, bắt đầu từ Đạo luật Sherman năm 1890), và vì sao các bằng sáng chế, vốn cố ý tạo ra độc quyền để thưởng cho phát minh, hết hạn.</p>`,
    cam: { target: [ST.welfare + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'cs', look: {}, scene: 'welfare',
    fig: "Thặng dư, trước và sau",
  },
  {
    kicker: '4.2', title: "Khoảng co giãn", sub: "nơi trên đường cầu mà độc quyền bán",
    body: `
      <p class="lede">Một nhà độc quyền tối đa hóa lợi nhuận luôn sản xuất tại nơi cầu <b>co giãn</b>, vì chỉ ở đó doanh thu biên mới dương.</p>
      <p>Hãy đi xuống dọc đường cầu của loại thuốc và theo dõi tổng doanh thu bên dưới nó. Ở phần trên, hạ giá làm lượng tăng theo tỷ lệ phần trăm lớn hơn: cầu co giãn, tổng doanh thu tăng, MR &gt; 0. Tại điểm giữa, <i>Q</i> = ${M.QU}, <i>P</i> = ${usd(M.PU)}, cầu co giãn đơn vị, MR = 0, và tổng doanh thu đạt đỉnh, ${k(M.TRMAX)}. Dưới điểm giữa cầu kém co giãn: hạ giá làm giảm tổng doanh thu và MR &lt; 0.</p>
      <p>Đây lại là phép kiểm tra tổng doanh thu: dọc theo một đường cầu thẳng, độ co giãn giảm khi bạn đi xuống, dù độ dốc giữ nguyên.</p>
      <p>Chi phí biên không bao giờ âm, nên MR = MC chỉ có thể xảy ra tại nơi MR &gt; 0: trong khoảng co giãn. Nhà độc quyền thuốc bán ${M.QM} nghìn liều, thấp hơn nhiều so với ${M.QU}, nơi |<i>E</i><sub>d</sub>| = ${g(M.elast(M.QM))}. Bán trong khoảng kém co giãn sẽ là sai lầm: tăng giá ở đó sẽ mang lại nhiều doanh thu hơn và tiết kiệm chi phí, vì làm ra ít đơn vị hơn.</p>
      <p>Một doanh nghiệp muốn có nhiều <i>doanh thu</i> nhất, chứ không phải lợi nhuận, sẽ bán tại nơi MR = 0. Chỉ doanh nghiệp có chi phí biên bằng không mới chọn cùng điểm đó.</p>`,
    cam: { target: [ST.elastic + 0.2, 0.1, 0], az: -3, el: 3, dist: 33 }, lit: 'edemand', look: {}, scene: 'elastic',
    fig: "Doanh thu dọc theo đường cầu",
  },
  {
    kicker: '4.2', title: "Độc quyền tự nhiên", sub: "một doanh nghiệp rẻ nhất, và cách điều tiết nó",
    body: `
      <p class="lede">Trong một <b>độc quyền tự nhiên</b>, lợi thế kinh tế theo quy mô dài hạn của một doanh nghiệp duy nhất kéo dài trên toàn bộ phạm vi cầu thị trường: chi phí tổng trung bình vẫn đang giảm tại nơi cầu gặp trục lượng, nên một doanh nghiệp có thể cung cấp cho thị trường rẻ hơn hai hay nhiều doanh nghiệp.</p>
      <p>Nước, phân phối điện và đường ống dẫn khí là những ví dụ kinh điển: mạng lưới là một chi phí cố định khổng lồ, và mỗi khách hàng thêm tốn rất ít. Với công ty cấp nước giả định, MC = ${usd(M.NAT.c)} và ATC = ${M.NAT.F}/<i>Q</i> + ${M.NAT.c}. Một doanh nghiệp làm ${g(NF.Q)} có ATC ${usd(NF.ATC)}; hai doanh nghiệp mỗi bên làm ${g(NF.Q / 2)} sẽ có ATC ${usd(M.NTWO)}.</p>
      ${natTable}
      <p>Hình đi qua ba mức giá:</p>
      <ul>
        <li><b>Không điều tiết</b>: MR = MC tại ${g(NU.Q)}, với giá theo cầu, ${usd(NU.P)}: lợi nhuận ${k(NU.profit)} một ngày, và có tổn thất vô ích.</li>
        <li><b>Giá hoàn vốn hợp lý</b>, <i>P</i> = ATC: ${usd(NF.P)} cho ${g(NF.Q)}. Lợi nhuận kinh tế bằng không (lợi suất bình thường), sản lượng nhiều hơn, giá thấp hơn, nhưng vẫn <i>P</i> &gt; MC.</li>
        <li><b>Giá tối ưu xã hội</b>, <i>P</i> = MC: ${usd(NO.P)} cho ${g(NO.Q)}. Hiệu quả về phân bổ, nhưng ATC tại đó là ${usd(NO.ATC)}, cao hơn giá: lỗ ${k(-NO.profit)}. Doanh nghiệp sẽ rời đi trừ khi chính phủ trả một <b>khoản trợ cấp</b> để bù.</li>
      </ul>
      <p>Vì MC nằm dưới ATC ở mọi nơi ATC đang giảm, định giá tại MC luôn có nghĩa là lỗ với một độc quyền tự nhiên. Các cơ quan điều tiết thường chọn giá hoàn vốn hợp lý.</p>`,
    cam: { target: [ST.natural + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'nreg', look: {}, scene: 'natural',
    fig: "Ba mức giá được điều tiết",
  },
  {
    kicker: '4.3', title: "Phân biệt giá", sub: "các mức giá khác nhau cho cùng một hàng hóa",
    body: `
      <p class="lede"><b>Phân biệt giá</b> là tính các mức giá khác nhau cho những người mua khác nhau cho cùng một hàng hóa, vì những lý do không liên quan đến chi phí. Một doanh nghiệp có sức mạnh thị trường dùng nó để tăng lợi nhuận bằng cách chiếm lấy thặng dư tiêu dùng.</p>
      <p>Nó chỉ hiệu quả khi có ba điều kiện:</p>
      <ul>
        <li>Doanh nghiệp có <b>sức mạnh thị trường</b>: một đường cầu dốc xuống. Người chấp nhận giá không thể tính ai cao hơn giá thị trường.</li>
        <li>Nó có thể <b>nhận biết và tách biệt những người mua</b> có mức sẵn lòng trả khác nhau (độ co giãn khác nhau): theo độ tuổi, theo thời điểm đặt chỗ, theo lượng mua.</li>
        <li>Nó có thể <b>ngăn việc bán lại</b>. Nếu người mua giá rẻ có thể bán lại cho người mua giá đắt, mọi người sẽ mua ở giá thấp.</li>
      </ul>
      <p>Ví dụ: vé sinh viên và vé người cao tuổi, giá vé máy bay tăng khi chuyến bay đến gần, phiếu giảm giá, và chiết khấu theo số lượng. Dịch vụ, không thể bán lại, là dễ định giá theo cách này nhất. Nhóm người mua có cầu co giãn hơn được mức giá thấp hơn.</p>
      <p>Trong hình, nhà độc quyền một giá tính ${usd(M.PM)} cho mọi người. Các bậc đỏ thay nó bằng một mức giá cho mỗi khối người mua, mỗi mức là mức tối đa khối đó sẽ trả. Mỗi bậc thêm doanh thu mà một mức giá để lại cho người mua dưới dạng thặng dư tiêu dùng, và các bậc vượt qua ${M.QM} nghìn liều bán cho những người mua mà mức giá duy nhất đã loại ra.</p>`,
    cam: { target: [ST.pd + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'stairs', look: {}, scene: 'pd',
    fig: "Một mức giá cho mỗi người mua",
  },
  {
    kicker: '4.3', title: "Phân biệt giá hoàn hảo", sub: "mỗi đơn vị với mức giá cao nhất của người mua nó",
    body: `
      <p class="lede">Một nhà độc quyền <b>phân biệt giá hoàn hảo</b> tính mỗi người mua đúng mức tối đa họ sẽ trả. Nó sản xuất tại nơi giá bằng chi phí biên, giống một thị trường cạnh tranh, nhưng lấy toàn bộ thặng dư.</p>
      <p>Bán thêm một đơn vị không còn nghĩa là hạ giá những đơn vị khác, nên giá của mỗi đơn vị mới là doanh thu biên của nó: <b>đường MR chính là đường cầu</b>. Doanh nghiệp đặt MR = MC tại nơi cầu gặp MC: ${M.QC} nghìn liều, lượng cạnh tranh, với liều cuối bán ở ${usd(M.PC)}.</p>
      ${pdTable}
      <ul>
        <li><b>Thặng dư tiêu dùng bằng không</b>: mỗi người mua trả toàn bộ mức sẵn lòng trả của mình.</li>
        <li><b>Tổn thất vô ích bằng không</b>: mọi liều đáng giá hơn chi phí đều được làm ra. Kết quả hiệu quả về phân bổ.</li>
        <li>Toàn bộ thặng dư, ${k(M.TS)} trên chi phí biên, thuộc về doanh nghiệp: lợi nhuận của nó tăng từ ${k(M.PROFIT)} lên ${k(M.PROFIT_PD)}.</li>
      </ul>
      <p>Hiệu quả không đồng nghĩa với công bằng: thị trường làm ra lượng hiệu quả, nhưng người mua không giữ lại chút lợi ích nào. Các doanh nghiệp thực tế chỉ tiến gần đến phân biệt giá hoàn hảo, bằng cách chia người mua thành vài nhóm.</p>`,
    cam: { target: [ST.pd + 0.2, 0.2, 0], az: 6, el: 5, dist: 28 }, lit: 'pdend', look: {}, scene: 'pd',
    fig: "MR chính là đường cầu",
  },
  {
    kicker: '4.4', title: "Cạnh tranh độc quyền", sub: "nhiều doanh nghiệp, sản phẩm có khác biệt",
    body: `
      <p class="lede">Trong <b>cạnh tranh độc quyền</b>, nhiều doanh nghiệp bán <b>sản phẩm có khác biệt</b>, và việc gia nhập và rút lui dễ dàng. Nhà hàng, tiệm làm tóc, thương hiệu quần áo và quán cà phê là các ví dụ.</p>
      <p>Sản phẩm của mỗi doanh nghiệp hơi khác nhau, về chất lượng, vị trí, phong cách hoặc hình ảnh thương hiệu, nên mỗi doanh nghiệp có một độc quyền nhỏ với phiên bản của mình và một đường cầu dốc xuống. Các hàng thay thế gần làm cầu đó khá co giãn. Các doanh nghiệp cạnh tranh không chỉ bằng giá: <b>quảng cáo</b> và xây dựng thương hiệu cố làm sản phẩm có vẻ khác biệt hơn, tăng cầu và làm cầu kém co giãn hơn.</p>
      <p>Trong ngắn hạn, một doanh nghiệp có thể có lợi nhuận, thua lỗ, hoặc bằng không. Nó đặt MR = MC và tính giá trên đường cầu của mình, giống hệt độc quyền. Quán cà phê giả định, với cầu <i>P</i> = ${SR.A} − <i>Q</i>, bán ${g(SR.Q)} trăm cốc mỗi ngày với ${usd(SR.P)}; ATC tại đó là ${usd(SR.ATC)}, nên lợi nhuận của nó là (${usd(SR.P)} − ${usd(SR.ATC)}) × ${g(SR.Q)} = $${g(SR.profit)} trăm mỗi ngày.</p>
      <p>Rồi đến sự gia nhập. Lợi nhuận thu hút các quán mới vào thị trấn; mỗi quán lấy bớt một phần khách của quán này, và cầu của nó dịch sang trái cho đến khi hết lợi nhuận. Nếu thay vào đó cầu giảm xuống <i>P</i> = ${L.A} − <i>Q</i>, nó sẽ lỗ $${g(-L.profit)} trăm mỗi ngày; một số quán sẽ đóng cửa, và cầu của những quán còn lại sẽ dịch sang phải. Hình chạy cả hai.</p>`,
    cam: { target: [ST.mcomp + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'cdemand', look: {}, scene: 'mcomp',
    fig: "Gia nhập và rút lui làm dịch chuyển cầu",
  },
  {
    kicker: '4.4', title: "Dài hạn", sub: "lợi nhuận bằng không và công suất dư thừa",
    body: `
      <p class="lede">Gia nhập và rút lui tự do đẩy lợi nhuận kinh tế của một doanh nghiệp cạnh tranh độc quyền về <b>không trong dài hạn</b>, nơi đường cầu của nó <b>tiếp xúc</b> với đường ATC.</p>
      <p>Quán cà phê kết thúc với cầu <i>P</i> = ${LR.A} − <i>Q</i>. MR = MC tại ${LR.Q} trăm cốc (cả hai ${usd(LR.MC)}), giá là ${usd(LR.P)}, và ATC tại đó cũng là ${usd(LR.ATC)}: đường cầu vừa chạm ATC, và tại mọi lượng khác ATC nằm trên cầu. <i>P</i> = ATC: lợi nhuận kinh tế bằng không, lợi suất bình thường.</p>
      <p>Nhưng điểm tiếp xúc nằm trên phần <b>dốc xuống</b> của ATC, nên còn hai sự kém hiệu quả:</p>
      <ul>
        <li><b>Công suất dư thừa</b>: quán làm ${LR.Q} trăm cốc, trong khi ATC thấp nhất, ${usd(M.ATCMIN)}, tại ${g(M.QMIN)} trăm. Nó có thể giảm chi phí trung bình bằng cách sản xuất nhiều hơn, nên nó <b>không hiệu quả về sản xuất</b>. Khoảng cách, ${g(M.QMIN - LR.Q)} trăm cốc, là công suất dư thừa (màu đỏ).</li>
        <li><b>Giá cao hơn chi phí biên</b>: ${usd(LR.P)} so với ${usd(LR.MC)}, nên nó <b>không hiệu quả về phân bổ</b>.</li>
      </ul>
      <p>So với dài hạn trong cạnh tranh hoàn hảo: <i>P</i> = MC = ATC nhỏ nhất, cả hai đều hiệu quả. Công suất dư thừa là cái giá của sự đa dạng: nhiều quán cà phê hơi khác nhau, mỗi quán nhỏ hơn mức cần một chút.</p>`,
    cam: { target: [ST.mcomp + 0.2, 0.2, 0], az: 6, el: 5, dist: 28 }, lit: 'excess', look: { lr: 1 }, scene: 'mcomp',
    fig: "Điểm tiếp xúc và công suất dư thừa",
  },
  {
    kicker: '4.5', title: "Độc quyền nhóm", sub: "một vài doanh nghiệp phụ thuộc lẫn nhau, và cartel",
    body: `
      <p class="lede"><b>Độc quyền nhóm</b> là thị trường của một vài doanh nghiệp đứng sau các rào cản gia nhập cao, có các lựa chọn <b>phụ thuộc lẫn nhau</b>: giá hay sản lượng tốt nhất của mỗi doanh nghiệp phụ thuộc vào việc đối thủ làm gì. Thị trường có hai doanh nghiệp là <b>song quyền</b>.</p>
      <p>Các hãng chế tạo máy bay phản lực thương mại, nhà mạng không dây và nước ngọt là các độc quyền nhóm. Sản phẩm của họ có thể giống hệt nhau (thép, dầu) hoặc có khác biệt (xe hơi).</p>
      <p>Các doanh nghiệp có động cơ <b>thông đồng</b>: thỏa thuận hạn chế sản lượng và tăng giá, hành động cùng nhau như một nhà độc quyền. Một thỏa thuận chính thức là một <b>cartel</b>; OPEC, tổ chức đặt hạn ngạch sản lượng dầu cho các thành viên, là cái tên nổi tiếng nhất. Ở Hoa Kỳ, thông đồng về giá hay sản lượng là bất hợp pháp theo luật chống độc quyền.</p>
      <p>Trong song quyền giả định, hai doanh nghiệp bán dầu với MC = ATC = ${usd(M.OL.c)}. Khi là cartel, họ hành động như một nhà độc quyền: MR = MC tại ${M.CARTEL.Q} nghìn thùng, mỗi bên ${M.OL.collude}, với ${usd(M.CARTEL.P)}. Nhưng mỗi doanh nghiệp được lợi khi lặng lẽ sản xuất nhiều hơn. Nếu A làm ${M.OL.cheat}, giá giảm xuống ${usd(OS[1].P)}; nếu cả hai cùng làm, xuống ${usd(OS[2].P)}.</p>
      <p>Vì vậy cartel có xu hướng đổ vỡ, và kết quả độc quyền nhóm rơi vào giữa độc quyền và cạnh tranh (màu xanh): <b>giá cao hơn và sản lượng thấp hơn so với cạnh tranh hoàn hảo</b> (${usd(M.COMP.P)} và ${M.COMP.Q} ở đây), nhưng thường giá thấp hơn mức nhà độc quyền sẽ tính. Các trang tiếp theo giải thích sự đổ vỡ bằng lý thuyết trò chơi.</p>`,
    cam: { target: [ST.olig + 0.2, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'opoint', look: {}, scene: 'olig',
    fig: "Giữa độc quyền và cạnh tranh",
  },
  {
    kicker: '4.5', title: "Trò chơi", sub: "ma trận kết quả nhận được, chiến lược trội và cân bằng Nash",
    body: `
      <p class="lede"><b>Trò chơi</b> là tình huống trong đó kết quả nhận được của mỗi người chơi phụ thuộc vào cả lựa chọn của chính họ lẫn lựa chọn của người khác. Các doanh nghiệp độc quyền nhóm là người chơi trong một trò chơi.</p>
      <p><b>Chiến lược</b> là một kế hoạch hành động hoàn chỉnh. <b>Dạng chuẩn</b> của một trò chơi là một <b>ma trận kết quả nhận được</b>: mỗi hàng là một chiến lược của một người chơi, mỗi cột là một chiến lược của người kia, và trong mỗi ô là kết quả nhận được của cả hai, của người chơi hàng đứng trước. Của song quyền, tính bằng nghìn đô la lợi nhuận mỗi ngày, từ các mức giá ở trang trước:</p>
      ${gameTable}
      <p>Để giải, hãy xét từng người chơi một và giữ nguyên lựa chọn của người kia. Nếu B thông đồng, A kiếm ${P[0][0][0]} khi thông đồng hoặc ${P[1][0][0]} khi gian lận: gian lận. Nếu B gian lận, A kiếm ${P[0][1][0]} hoặc ${P[1][1][0]}: lại gian lận. Gian lận tốt hơn cho A <i>bất kể B làm gì</i>: một <b>chiến lược trội</b>. Trò chơi đối xứng, nên gian lận cũng là chiến lược trội của B. Hình đánh dấu mỗi phản ứng tốt nhất bằng một quân cờ: đỏ cho A, xanh cho B.</p>
      <p><b>Cân bằng Nash</b> là một tập hợp các lựa chọn mà trong đó không người chơi nào có thể tăng kết quả của mình bằng cách tự thay đổi lựa chọn, khi người khác giữ nguyên. Tìm nó bằng cách đánh dấu mọi phản ứng tốt nhất: một ô mà kết quả của cả hai người chơi đều được đánh dấu là cân bằng Nash. Ở đây là (gian lận, gian lận), ${pay(1, 1)}. Khi cả hai người chơi đều có chiến lược trội, chơi chúng là cân bằng Nash; nhưng một trò chơi có thể có cân bằng Nash ngay cả khi một người chơi không có chiến lược trội.</p>
      <p>Đề thi AP chỉ dùng các trò chơi hai người chơi, mỗi người hai chiến lược, chọn cùng lúc.</p>`,
    cam: { target: [ST.game + 0.3, 0.1, 0], az: -3, el: 4, dist: 30 }, lit: 'gbest', look: {}, scene: 'game',
    fig: "Một ma trận kết quả nhận được",
  },
  {
    kicker: '4.5', title: "Thế tiến thoái lưỡng nan của người tù", sub: "vì sao cartel đổ vỡ",
    body: `
      <p class="lede">Trong <b>thế tiến thoái lưỡng nan của người tù</b>, chiến lược trội của mỗi người chơi dẫn đến một kết quả tệ hơn cho cả hai so với nếu họ đã hợp tác.</p>
      <p>Cái tên đến từ hai nghi phạm bị thẩm vấn riêng. Mỗi người được đề nghị mức án nhẹ hơn nếu thú tội; dù người kia làm gì, thú tội vẫn tốt hơn; nên cả hai thú tội, và cả hai chịu án dài hơn so với nếu cả hai cùng im lặng.</p>
      <p>Song quyền cũng là cùng trò chơi đó. Nếu cả hai thông đồng, mỗi bên kiếm ${P[0][0][0]}. Nhưng gian lận là trội, nên cả hai gian lận và mỗi bên kiếm ${P[1][1][0]}. Mỗi người chơi làm điều tốt nhất có thể khi biết người kia làm gì, và cả hai kết thúc tệ hơn: cân bằng Nash (được nâng lên trong hình) không phải là kết quả hợp tác.</p>
      <p>Vì sao họ không thể đơn giản thỏa thuận? Vì tại (thông đồng, thông đồng) mỗi bên có động cơ phá thỏa thuận: gian lận một mình kiếm ${P[1][0][0]}, nhiều hơn ${P[0][0][0]}. Lời hứa thông đồng không đáng tin khi phá vỡ nó có lợi, và một thỏa thuận cartel không thể được cưỡng chế tại tòa. Đó là lý do các doanh nghiệp độc quyền nhóm khó đạt được kết quả độc quyền, và vì sao giá trong độc quyền nhóm thường thấp hơn giá độc quyền, dù cao hơn giá cạnh tranh.</p>
      <p>Cùng logic đó xuất hiện ngoài thị trường: một cuộc chiến quảng cáo trong đó cả hai doanh nghiệp đều quảng cáo mà không bên nào thêm được khách, một cuộc chạy đua vũ trang, hay đánh bắt quá mức một cái hồ chung.</p>`,
    cam: { target: [ST.game + 0.3, 0.1, 0], az: 6, el: 6, dist: 29 }, lit: 'gnash', look: { nash: 1 }, scene: 'game',
    fig: "Cả hai gian lận, cả hai thua",
  },
  {
    kicker: '4.5', title: "Thay đổi các động cơ", sub: "cần kết quả nhận được lớn đến đâu để đổi chiến lược trội",
    body: `
      <p class="lede">Một chiến lược trội thay đổi khi các kết quả nhận được thay đổi đủ nhiều. Động cơ cần thiết là kích thước của khoảng cách nó phải khép lại, trong <i>mọi</i> cột.</p>
      <p>Giả sử các doanh nghiệp song quyền có thể phạt bất kỳ thành viên nào bị bắt gian lận (hoặc kẻ gian lận kỳ vọng sẽ bị trừng phạt sau này). Một khoản phạt <i>x</i> làm giảm kết quả nhận được từ gian lận của mỗi doanh nghiệp đi <i>x</i> và để nguyên phần thông đồng. Với A:</p>
      <ul>
        <li>Nếu B thông đồng, gian lận hơn thông đồng ${P[1][0][0]} − ${P[0][0][0]} = ${N0}. Thông đồng là phản ứng tốt hơn của A một khi <i>x</i> &gt; ${N0}.</li>
        <li>Nếu B gian lận, gian lận hơn thông đồng ${P[1][1][0]} − ${P[0][1][0]} = ${N1}. Thông đồng tốt hơn một khi <i>x</i> &gt; ${N1}.</li>
      </ul>
      <p>Để thông đồng là chiến lược <b>trội</b> của A, nó phải thắng ở cả hai cột: khoản phạt phải vượt khoảng cách lớn hơn, $${g(M.FINE.need)} nghìn. Hình nâng khoản phạt lên $${M.FINE.max} nghìn rồi hạ lại. Giữa ${N1} và ${N0}, không doanh nghiệp nào có chiến lược trội (mỗi bên làm tốt nhất khi làm ngược với bên kia), và có hai cân bằng Nash. Trên ${N0}, thông đồng là trội với cả hai, và (thông đồng, thông đồng) trở thành cân bằng Nash duy nhất.</p>
      <p>Trong bài thi, “khoản phạt (hoặc tiền thưởng) tối thiểu nào sẽ đổi chiến lược trội” chính là phép tính này: tìm khoảng cách mà động cơ phải khép lại với mỗi lựa chọn của người chơi kia, và lấy khoảng lớn hơn. Tiền thưởng cho việc thông đồng hoạt động tương tự, cộng vào kết quả của thông đồng thay vì trừ.</p>`,
    cam: { target: [ST.change + 0.4, 0, 0], az: -3, el: 4, dist: 32 }, lit: 'fine', look: {}, scene: 'change',
    fig: "Một khoản phạt cho gian lận",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const wel = s => M.welAt(M.clk(s, 'welfare'));
const mono = s => M.monoAt(M.clk(s, 'mono')).q;
const nat = s => M.natAt(M.clk(s, 'natural'));
const comp = s => M.mcAt(M.clk(s, 'mcomp'));
const fine = s => M.fineAt(M.clk(s, 'change'));
const gfacts = () => [[`A thông đồng, B thông đồng`, pay(0, 0)], ["A thông đồng, B gian lận", pay(0, 1)], ["A gian lận, B thông đồng", pay(1, 0)], ["A gian lận, B gian lận", pay(1, 1)]];
export const PLATES = {
  wcurves: { text: `Thị trường thuốc. Cầu P = ${M.D.a} − Q; doanh thu biên giảm nhanh gấp đôi; chi phí biên MC = ${M.COST.c} + Q.`, facts: () => [['competitive', `${M.QC} at ${usd(M.PC)}`], ['monopoly', `${M.QM} at ${usd(M.PM)}`]] },
  cs: { text: "Thặng dư tiêu dùng: số tiền người mua sẵn lòng trả cho mỗi liều, trừ đi giá họ trả. Nó thu nhỏ khi giá tăng.", facts: s => { const w = wel(s); return [['price', usd(w.P)], ["thặng dư tiêu dùng", k(w.Q * (M.D.a - w.P) / 2)]]; } },
  ps: { text: "Thặng dư sản xuất: giá trừ chi phí biên của mỗi liều. Độc quyền lấy một phần thặng dư tiêu dùng vào đây.", facts: s => { const w = wel(s); return [["thặng dư sản xuất", k((w.P - M.COST.c) * w.Q - M.COST.k * w.Q * w.Q / 2)]]; } },
  dwl: { text: "Tổn thất vô ích: những liều người mua đánh giá cao hơn chi phí biên mà độc quyền không làm ra. Thặng dư không ai nhận được.", facts: () => [["tại sản lượng độc quyền", k(M.DWL)], ["đơn vị không được làm ra", `${M.QC - M.QM} thousand`]] },
  wpoint: { text: "Kết quả thị trường: cạnh tranh tại P = MC (màu xám), của độc quyền tại MR = MC với giá theo cầu (màu đỏ).", facts: s => { const w = wel(s); return [['Q', g(w.Q)], ['P', usd(w.P)], ['MC', usd(M.mc(w.Q))]]; } },
  markets: { text: "Bốn cấu trúc thị trường, từ nhiều doanh nghiệp chấp nhận giá đến một doanh nghiệp.", facts: () => M.KINDS.map(K => [K.name, K.firms]) },
  firms: { text: "Các doanh nghiệp trên mỗi thị trường: nhiều doanh nghiệp nhỏ giống hệt nhau, nhiều doanh nghiệp có biến thể riêng, một vài doanh nghiệp lớn, một doanh nghiệp.", facts: () => M.KINDS.map(K => [K.name, K.firms]) },
  barriers: { text: "Rào cản gia nhập: chi phí cố định hoặc chi phí khởi sự cao, rào cản pháp lý (bằng sáng chế, giấy phép), kiểm soát độc quyền một nguồn lực then chốt. Chúng giúp lợi nhuận kéo dài.", facts: () => M.KINDS.map(K => [K.name, K.barrier]) },
  entrant: { text: "Một doanh nghiệp tiềm năng muốn gia nhập, bị lợi nhuận thu hút. Nơi nó vào được, sự gia nhập cạnh tranh lợi nhuận về không trong dài hạn.", facts: s => { const K = M.KINDS[M.specAt(M.clk(s, 'spectrum')).k]; return [['trying', K.name], ["vào được", K.enters ? 'yes' : 'no']]; } },
  mrcurves: { text: `Cầu P = ${M.D.a} − Q và doanh thu biên MR = ${M.D.a} − 2Q: cùng điểm chắn, độ dốc gấp đôi.`, facts: () => [["MR = 0 tại", `Q = ${M.QU}`], ["cầu gặp trục Q tại", `${M.D.a / M.D.b}`]] },
  revenue: { text: "Tổng doanh thu trên các đơn vị đã bán: giá × lượng.", facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6); return [['Q', q], ['TR', k(M.tr(q))]]; } },
  gain: { text: "Thu được khi bán thêm một đơn vị: giá của nó.", facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6); return [["đơn vị mới bán được", usd(M.step(q).gain)]]; } },
  loss: { text: "Mất đi khi bán thêm một đơn vị: phần giảm giá, trên mọi đơn vị đã bán.", facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6); return [["đơn vị đã bán", q], ['lost', usd(M.step(q).loss)]]; } },
  mrdot: { text: "Doanh thu biên: phần thu được trừ phần mất đi. Vẽ ở nửa đơn vị, nó nằm trên đường MR.", facts: s => { const q = Math.floor(M.mrAt(M.clk(s, 'mr')).Q + 1e-6), st = M.step(q); return [['MR', `${st.gain} − ${st.loss} = ${st.mr}`]]; } },
  dmr: { text: "Cầu của độc quyền, tức cầu của cả thị trường, và doanh thu biên của nó, phía dưới.", facts: () => [['demand', `P = ${M.D.a} − Q`], ['MR', `${M.D.a} − 2Q`]] },
  costs: { text: `Chi phí biên MC = ${M.COST.c} + Q cắt chi phí tổng trung bình tại điểm thấp nhất của nó. Chi phí cố định $${M.COST.F} nghìn mỗi tháng.`, facts: () => [[`ATC tại Q = ${M.QM}`, usd(M.ATCM)], [`MC tại Q = ${M.QM}`, usd(M.MCM)]] },
  tryq: { text: "Thử một mức sản lượng. MR trên MC: thêm một đơn vị làm tăng lợi nhuận. Dưới: bớt một đơn vị làm tăng. Khoảng cách đỏ khép lại tại MR = MC.", facts: s => { const q = mono(s); return [['Q', g(q)], ['MR', usd(M.mr(q))], ['MC', usd(M.mc(q))]]; } },
  mpoint: { text: "Lựa chọn của độc quyền: lượng tại MR = MC, và giá trên đường cầu thẳng phía trên nó.", facts: () => [['Q', `${M.QM} thousand`], ['P', usd(M.PM)], ['MC', usd(M.MCM)]] },
  profit: { text: "Lợi nhuận: (P − ATC) × Q. Các rào cản gia nhập giúp nó kéo dài trong dài hạn.", facts: () => [["P − ATC", usd(M.PM - M.ATCM)], ["× Q", M.QM], ['profit', k(M.PROFIT)]] },
  edemand: { text: "Cầu co giãn phía trên điểm giữa (màu đỏ), co giãn đơn vị tại đó, kém co giãn phía dưới. MR chỉ dương trong khoảng co giãn.", facts: s => { const Q = M.elAt(M.clk(s, 'elastic')); return [['Q', g(Q)], ['|Ed|', M.elast(Q).toFixed(2)], ['MR', usd(M.mr(Q))]]; } },
  trcurve: { text: "Tổng doanh thu P × Q. Nó tăng khi cầu co giãn và giảm khi cầu kém co giãn.", facts: () => [['highest', `${k(M.TRMAX)} tại Q = ${M.QU}`]] },
  ewalk: { text: "Một điểm đi xuống dọc đường cầu, và tổng doanh thu tại mức giá đó.", facts: s => { const Q = M.elAt(M.clk(s, 'elastic')); return [['P', usd(M.pd(Q))], ['TR', k(M.tr(Q))]]; } },
  emono: { text: "Nơi độc quyền bán: trong khoảng co giãn, vì MR = MC > 0 ở đó.", facts: () => [['Q', M.QM], ['|Ed|', g(M.elast(M.QM))]] },
  ncurves: { text: `Thị trường nước: cầu P = ${M.NAT.a} − Q và doanh thu biên của nó.`, facts: () => [["MR = MC tại", `Q = ${g(NU.Q)}`]] },
  ncosts: { text: `ATC = ${M.NAT.F}/Q + ${M.NAT.c} giảm trên toàn bộ đường cầu: lợi thế kinh tế theo quy mô cho một doanh nghiệp trên cả thị trường. MC nằm ngang ở ${usd(M.NAT.c)}.`, facts: () => [["một doanh nghiệp, Q = " + g(NF.Q), usd(NF.ATC)], ["hai doanh nghiệp, " + g(NF.Q / 2) + ' each', usd(M.NTWO)]] },
  nreg: { text: "Mức giá được tính: không điều tiết (MR = MC), hoàn vốn hợp lý (P = ATC), giá tối ưu xã hội (P = MC).", facts: s => { const n = nat(s); return [['now', M.NSTOPS[n.k].name], ['Q', g(n.Q)], ['P', usd(n.P)]]; } },
  npl: { text: "Lợi nhuận hoặc lỗ, (P − ATC) × Q. Tại P = MC công ty cấp nước bị lỗ và cần trợ cấp để tiếp tục hoạt động.", facts: () => M.NSTOPS.map(s => [s.name, k(s.profit).replace('$-', '−$')]) },
  pcurves: { text: "Thị trường thuốc: cầu, chi phí biên, và (màu xám) MR mà một nhà độc quyền một giá đối mặt.", facts: () => [["một mức giá", `${M.QM} at ${usd(M.PM)}`]] },
  oneprice: { text: `Một mức giá cho mọi người: người mua giữ thặng dư tiêu dùng (màu xanh); các liều vượt quá ${M.QM} nghìn là tổn thất vô ích (màu xám).`, facts: () => [["thặng dư tiêu dùng", k(M.CS_M)], ["tổn thất vô ích", k(M.DWL)]] },
  stairs: { text: "Một mức giá cho mỗi khối người mua, mức tối đa họ sẽ trả. Mỗi bậc là doanh thu doanh nghiệp lấy được.", facts: s => { const n = M.pdAt(M.clk(s, 'pd')).n; return [["đơn vị được định giá", `${g(n)} thousand`]]; } },
  pdend: { text: "Phân biệt giá hoàn hảo kết thúc tại nơi cầu gặp MC: lượng cạnh tranh, không có thặng dư tiêu dùng, không có tổn thất vô ích.", facts: () => [['Q', `${M.QC} thousand`], ["giá cuối cùng", usd(M.PC)], ['profit', k(M.PROFIT_PD)]] },
  ccosts: { text: `Chi phí của quán cà phê: MC = ${M.MC4.c} + ${g(2 * M.MC4.k)}Q, và ATC, thấp nhất tại Q = ${g(M.QMIN)}.`, facts: () => [["ATC nhỏ nhất", usd(M.ATCMIN)], ["tại Q", g(M.QMIN)]] },
  cdemand: { text: "Cầu riêng của quán. Gia nhập dịch nó sang trái; rút lui dịch nó sang phải; nó dừng lại khi chạm ATC.", facts: s => [['demand', `P = ${g(comp(s).A)} − Q`]] },
  cpoint: { text: "Sản lượng của quán (MR = MC) và giá (trên cầu của nó).", facts: s => { const f = comp(s); return [['Q', g(f.Q)], ['P', usd(f.P)], ['ATC', usd(f.ATC)]]; } },
  cprofit: { text: "Lợi nhuận (màu xanh) hoặc lỗ (màu đỏ): (P − ATC) × Q. Cái nào cũng khởi động sự gia nhập hoặc rút lui.", facts: s => { const f = comp(s); return [['profit', `$${g(f.profit)} trăm mỗi ngày`]]; } },
  excess: { text: "Công suất dư thừa: sản lượng dài hạn, thiếu so với sản lượng tại điểm ATC thấp nhất.", facts: () => [["Q dài hạn", g(M.LR.Q)], ["Q tại ATC nhỏ nhất", g(M.QMIN)], ["công suất dư thừa", g(M.QMIN - M.LR.Q)]] },
  ocurves: { text: `Cầu thị trường về dầu của song quyền, P = ${M.OL.a} − Q, với MC = ATC = ${usd(M.OL.c)}. MR màu xám: của cartel, hành động như một nhà độc quyền.`, facts: () => [['cartel', `${M.CARTEL.Q} at ${usd(M.CARTEL.P)}`], ['competitive', `${M.COMP.Q} at ${usd(M.COMP.P)}`]] },
  orange: { text: "Nơi kết quả độc quyền nhóm rơi vào: giá cao hơn mức cạnh tranh, thường thấp hơn mức độc quyền.", facts: () => [["giá độc quyền (cartel)", usd(M.CARTEL.P)], ["giá cạnh tranh", usd(M.COMP.P)]] },
  opoint: { text: "Giá, được đặt bởi tổng sản lượng của hai doanh nghiệp.", facts: s => OS.map(o => [o.name, `${o.Q} at ${usd(o.P)}`]) },
  oshares: { text: `Sản lượng của mỗi doanh nghiệp: ${M.OL.collude} nếu giữ đúng thỏa thuận, ${M.OL.cheat} nếu gian lận (màu đỏ).`, facts: s => { const o = OS[M.olAt(M.clk(s, 'olig')).k]; return [['A', o.a ? 'cheats' : 'colludes'], ['B', o.b ? 'cheats' : 'colludes']]; } },
  gcells: { text: "Ma trận kết quả nhận được: lợi nhuận tính bằng nghìn $ mỗi ngày cho mỗi cặp lựa chọn, của doanh nghiệp A đứng trước.", facts: gfacts },
  gnash: { text: "Cân bằng Nash: cả hai gian lận. Không bên nào được lợi khi tự thay đổi, nhưng cả hai sẽ tốt hơn nếu thông đồng.", facts: () => [["mỗi bên kiếm", k(P[1][1][0])], ["thông đồng sẽ có lợi", k(P[0][0][0])]] },
  gbest: { text: "Phản ứng tốt nhất: đỏ, lựa chọn tốt nhất của A với từng lựa chọn của B; xanh, của B với từng lựa chọn của A. Gian lận thắng mọi lần: một chiến lược trội.", facts: () => [["chiến lược trội của A", M.ACTS[M.bestA(0)]], ["chiến lược trội của B", M.ACTS[M.bestB(0)]]] },
  gfocus: { text: "Lựa chọn của doanh nghiệp kia, giữ nguyên trong khi một doanh nghiệp so sánh hai kết quả nhận được của mình.", facts: () => [] },
  ccells: { text: "Cùng ma trận đó, trừ đi một khoản phạt lên kết quả nhận được từ gian lận của mỗi doanh nghiệp.", facts: s => { const x = fine(s); return [0, 1].flatMap(a => [0, 1].map(b => [`A ${M.ACTS[a]}, B ${M.ACTS[b]}`, M.payoff(a, b, x).map(v => g(v)).join(', ')])); } },
  cnash: { text: "Ô được nâng lên là một cân bằng Nash với khoản phạt đang hiển thị.", facts: s => [['equilibria', M.nash(fine(s)).map(([a, b]) => `(${M.ACTS[a]}, ${M.ACTS[b]})`).join(', ')]] },
  cbest: { text: "Phản ứng tốt nhất của mỗi doanh nghiệp với từng lựa chọn của bên kia, khi có khoản phạt.", facts: s => { const x = fine(s); return [["A nếu B thông đồng", M.ACTS[M.bestA(0, x)]], ["A nếu B gian lận", M.ACTS[M.bestA(1, x)]]]; } },
  fine: { text: `Khoản phạt đối với kẻ gian lận. Trên $${N1} nghìn, thông đồng là phản ứng tốt hơn khi bên kia gian lận; trên $${N0} nghìn, nó tốt hơn trong cả hai trường hợp: trội.`, facts: s => [['fine', k(fine(s))], ['needed', `hơn ${k(M.FINE.need)}`]] },
};
