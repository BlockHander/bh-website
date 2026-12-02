// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 0.75
const T = M.TABLE, TR = M.TR, G = M.GIG, B = M.BEST;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sg = v => (v < 0 ? '−' : '') + Math.abs(v);
// the town's table, with the opportunity cost of each step
const ppcTable = tbl(['point', ...T.map(p => p.name)], [["xe đạp (hàng trăm)", ...T.map(p => p.bikes)], ["bánh mì (nghìn ổ)", ...T.map(p => p.bread)], ["bánh mì phải từ bỏ", '–', ...M.OC]]);
const shapeTable = tbl(["bánh mì phải từ bỏ cho mỗi 100 xe đạp", '1st', '2nd', '3rd', '4th', '5th'], M.SHAPES.map(s => [s.name, ...s.oc]));
const outTable = tbl(["tấn, toàn bộ nguồn lực dồn vào một hàng hóa", 'corn', 'steel'], [["Alta", TR.Alta.corn, TR.Alta.steel], ["Bora", TR.Bora.corn, TR.Bora.steel]]);
const ocTable = tbl(["chi phí cơ hội", "của 1 tấn ngô", "của 1 tấn thép"], [["Alta", `${g(M.OCC.Alta)} steel`, `${g(M.OCS.Alta)} corn`], ["Bora", `${g(M.OCC.Bora)} steel`, `${g(M.OCS.Bora)} corn`]]);
const gainTable = tbl(['', "khi không thương mại", "khi có thương mại", 'gain'], [["Alta", TR.aut.Alta, M.CONS.Alta], ["Bora", TR.aut.Bora, M.CONS.Bora]].map(([k, a, c]) => [k, `${a[0]} ngô, ${a[1]} thép`, `${c[0]} ngô, ${c[1]} thép`, `+${c[0] - a[0]} ngô, +${c[1] - a[1]} thép`]));
const crewTable = tbl(['crews', ...M.TB.map((_, i) => i)], [["tổng lợi ích", ...M.TB], ["tổng chi phí", ...M.TC], ["lợi ích ròng", ...M.NB.map(sg)]]);
const margTable = tbl(['crew', ...M.MB.map((_, i) => i + 1)], [["lợi ích biên", ...M.MB], ["chi phí biên", ...M.MC]]);
const tacoTable = tbl(['tacos', ...M.TUX.map((_, i) => i)], [["tổng hữu dụng", ...M.TUX], ["hữu dụng biên", '–', ...M.MUX.map(sg)]]);
const muTable = tbl(['unit', 1, 2, 3, 4, 5, 6], [["MU của taco", ...M.MUX.slice(0, M.NX)], [`MU trên mỗi $ (÷ ${M.PX})`, ...M.MUPX], ["MU của sinh tố", ...M.MUY], [`MU trên mỗi $ (÷ ${M.PY})`, ...M.MUPY]]);
const name = b => b.g === 'x' ? `taco ${b.k}` : `smoothie ${b.k}`;
const buyList = M.BUYS.map((b, i) => `${name(b)} (${b.mup}, $${b.spent})`).join(', ');
const NBF = M.NB.map(v => v - M.FIXED);

export const PAGES = [
  {
    kicker: "Chương 1", title: "Các khái niệm kinh tế cơ bản", sub: "khan hiếm, lựa chọn và đơn vị biên",
    body: `
      <p class="lede">Không bao giờ có đủ mọi thứ, nên mỗi lựa chọn đều phải từ bỏ một điều gì đó. Kinh tế vi mô nghiên cứu những lựa chọn ấy: cách con người, doanh nghiệp và thị trường quyết định làm gì với những gì mình có.</p>
      <p>Hình minh họa công cụ mà cả khóa học này dựa vào. Một thị trấn giả định đang quyết định thuê bao nhiêu đội dọn rác. Mỗi đội thêm vào mang lại cho thị trấn ít hơn đội trước (màu xanh: ${M.MB.join(', ')} nghìn đô la mỗi tháng) và tốn nhiều hơn (màu đỏ: ${M.MC.join(', ')}). Hãy xét từng đội một: cứ thuê khi lợi ích tăng thêm bù được chi phí tăng thêm. Điều đó nghĩa là ${M.QSTAR} đội. Đội thứ ${M.QSTAR + 1} sẽ mang thêm $${M.MB[M.QSTAR]} nghìn và tốn $${M.MC[M.QSTAR]} nghìn.</p>
      <p>Chương này xây dựng dần đến ý tưởng đó. Nguồn lực <b>khan hiếm</b>, nên chọn một thứ thì phải chịu <b>chi phí cơ hội</b>, được vẽ thành <b>đường giới hạn khả năng sản xuất</b>. Mỗi nhà sản xuất có chi phí cơ hội khác nhau, nên họ có lợi khi <b>chuyên môn hóa và trao đổi</b>. Và một quyết định hợp lý cân nhắc chi phí với lợi ích <b>ở đơn vị biên</b>: thêm một đội, thêm một chiếc taco, thêm một đô la.</p>
      <p>Đây là Phần 1 của AP Microeconomics, chiếm 12–15% phần trắc nghiệm. Mọi phần sau đều dùng quy tắc biên của nó: doanh nghiệp sản xuất tại mức mà doanh thu biên bằng chi phí biên (Phần 3 và 4), thuê lao động tại mức mà sản phẩm doanh thu biên của một công nhân bằng chi phí nguồn lực biên (Phần 5), và xã hội tốt nhất khi lợi ích xã hội biên bằng chi phí xã hội biên (Phần 6).</p>`,
    cam: { target: [ST.margin + 0.2, 0.2, 0], az: -14, el: 9, dist: 26 }, lit: 'stop', look: {}, scene: 'margin',
    fig: "Thêm một đội, hay thôi",
  },
  {
    kicker: '1.1', title: "Khan hiếm", sub: "nguồn lực hạn chế, mong muốn vô hạn",
    body: `
      <p class="lede"><b>Khan hiếm</b>: mong muốn và nhu cầu của xã hội lớn hơn các nguồn lực sẵn có để đáp ứng chúng. Vì nguồn lực khan hiếm, dùng chúng theo cách này nghĩa là không dùng theo cách khác. Mỗi lựa chọn đều là một sự <b>đánh đổi</b>.</p>
      <p>Nguồn lực là các <b>yếu tố sản xuất</b>, mỗi yếu tố được trả một loại thu nhập riêng:</p>
      <ul>
        <li><b>Đất đai</b>: tài nguyên thiên nhiên, từ đất canh tác đến nước và khoáng sản. Được trả <b>tiền thuê</b>.</li>
        <li><b>Lao động</b>: sức lao động của con người, cả thể chất lẫn trí óc. Được trả <b>tiền lương</b>. Kỹ năng và đào tạo của người lao động là <b>vốn nhân lực</b>.</li>
        <li><b>Tư bản</b>: hàng hóa được làm ra để sản xuất hàng hóa khác: lò nướng, máy móc, nhà xưởng. Được trả <b>lãi suất</b>. Ở đây tiền không phải là tư bản; tiền dùng để mua tư bản.</li>
        <li><b>Tinh thần kinh doanh</b>: kết hợp các yếu tố còn lại và chấp nhận rủi ro của một việc kinh doanh. Được trả <b>lợi nhuận</b>.</li>
      </ul>
      <p>Hình cho một thị trấn giả định ${M.RES.n} đơn vị nguồn lực. Mỗi đơn vị làm việc ở tiệm bánh mì hoặc xưởng xe đạp, không bao giờ cả hai: chuyển một đơn vị sang xe đạp (màu đỏ) thì bánh mì giảm. Dù chia thế nào, sản lượng cũng không bao giờ đạt mức người dân muốn (màu xám): ${M.WANT.bread} nghìn ổ bánh mì và ${M.WANT.bikes} trăm xe đạp, trong khi mức tối đa thị trấn có thể làm ra là ${M.MAXY} và ${M.MAXX}.</p>
      <p>Hầu hết các yếu tố đều khan hiếm, nhưng không phải nguồn lực nào cũng vậy. Công thức làm bánh mì là <b>tri thức đã được thiết lập</b>: tiệm bánh dùng nó vẫn để lại toàn bộ cho xưởng xe đạp và mọi người khác. Tri thức là <b>không cạnh tranh</b>, nên không nhất thiết khan hiếm. Tờ giấy xanh nằm ở cả hai cửa hàng cùng lúc.</p>`,
    cam: { target: [ST.scarce - 0.4, -0.7, 0], az: -10, el: 9, dist: 33 }, lit: 'factors', look: {}, scene: 'scarce',
    fig: "Nguồn lực được chia theo hai cách",
  },
  {
    kicker: '1.2', title: "Phân bổ nguồn lực và các hệ thống kinh tế", sub: "cái gì, như thế nào và cho ai",
    body: `
      <p class="lede">Nguồn lực khan hiếm phải được phân bổ. Mỗi xã hội trả lời ba câu hỏi: sản xuất <b>cái gì</b>, sản xuất chúng <b>như thế nào</b>, và <b>ai</b> tiêu dùng chúng.</p>
      <p>Các câu trả lời phụ thuộc vào <b>hệ thống kinh tế</b> của xã hội đó. Mỗi hệ thống có các thể chế riêng, và cách riêng để điều phối ai làm gì với nguồn lực và ai nhận sản phẩm:</p>
      <ul>
        <li><b>Kinh tế chỉ huy</b>: chính phủ sở hữu phần lớn nguồn lực và quyết định thông qua một kế hoạch tập trung. Ở Liên Xô, một cơ quan kế hoạch, Gosplan, đặt chỉ tiêu sản lượng cho các nhà máy. Kế hoạch điều phối.</li>
        <li><b>Kinh tế thị trường</b>: cá nhân và doanh nghiệp quyết định, với sở hữu tư nhân và trao đổi tự nguyện. Giá cả điều phối: giá tăng cho nhà sản xuất biết cần làm nhiều hơn và người mua cần dùng ít đi. Không ai phải lập kế hoạch.</li>
        <li><b>Kinh tế hỗn hợp</b>: thị trường quyết định hầu hết mọi thứ, còn chính phủ cung cấp một số hàng hóa, đặt ra luật lệ và tái phân phối thu nhập. Mọi nền kinh tế thực tế đều là hỗn hợp; chúng khác nhau ở tỷ lệ pha trộn.</li>
      </ul>
      <p>Trong hình, mỗi cột là một trong ba câu hỏi: màu xám nơi kế hoạch trả lời, màu xanh nơi giá cả trả lời. Dấu đỏ di chuyển từ chỉ huy sang thị trường. Trong nền kinh tế hỗn hợp, các cột khác nhau: một chính phủ tái phân phối thu nhập giữ lại phần “cho ai” nhiều hơn phần “như thế nào”.</p>
      <p>Phần còn lại của khóa học này nghiên cứu cách thị trường trả lời ba câu hỏi, và khi nào chúng trả lời kém (Phần 6).</p>`,
    cam: { target: [ST.systems + 0.6, 0, 0], az: -8, el: 8, dist: 26 }, lit: 'pointer', look: {}, scene: 'systems',
    fig: "Kế hoạch hay giá cả",
  },
  {
    kicker: '1.3', title: "Đường giới hạn khả năng sản xuất", sub: "chi phí cơ hội, được vẽ ra",
    body: `
      <p class="lede"><b>Chi phí cơ hội</b> của một lựa chọn là giá trị của phương án tốt nhất kế tiếp bị từ bỏ. <b>Đường giới hạn khả năng sản xuất</b> (PPC) cho thấy sự đánh đổi giữa hai hàng hóa.</p>
      <p>PPC cho thấy mức tối đa một nền kinh tế có thể sản xuất của hai hàng hóa khi dùng hết mọi nguồn lực, với nguồn lực và công nghệ cố định. Của thị trấn, tính theo trăm xe đạp và nghìn ổ bánh mì mỗi tuần:</p>
      ${ppcTable}
      <p>Đi từ C sang D được thêm 1 trăm xe đạp và mất ${T[2].bread} − ${T[3].bread} = ${M.OC[2]} nghìn ổ bánh mì. Số bánh mì đó là chi phí cơ hội của xe đạp. Đi ngược từ D về C, mỗi nghìn ổ bánh mì tốn 1/${M.OC[2]} của một trăm xe đạp, tức là ${g(100 / M.OC[2])} xe đạp. Mỗi chi phí cơ hội là nghịch đảo của chi phí kia.</p>
      <p>Hình vẽ từng bước: màu xanh, thêm một trăm xe đạp; màu đỏ, số bánh mì phải từ bỏ. Giữa hai điểm, chi phí cơ hội là độ dốc của đường cong, bỏ dấu trừ: sự thay đổi trên trục tung ứng với mỗi đơn vị trên trục hoành.</p>
      <p>Chi phí cơ hội không nhất thiết là tiền. Chọn nhiều hơn một hàng hóa nghĩa là có ít hơn hàng hóa kia, nên ngay cả một lựa chọn miễn phí cũng có chi phí. Các điểm trên đường cong thể hiện <b>sự khan hiếm</b>: thị trấn không thể có nhiều hơn cả hai.</p>`,
    cam: { target: [ST.ppc + 0.2, 0.1, 0], az: -4, el: 3, dist: 25 }, lit: 'steps', look: {}, scene: 'ppc',
    fig: "Bánh mì phải từ bỏ cho mỗi trăm xe đạp",
  },
  {
    kicker: '1.3', title: "Hiệu quả và không hiệu quả", sub: "trên, trong và ngoài đường cong",
    body: `
      <p class="lede">Vị trí của một điểm so với PPC cho biết nền kinh tế sử dụng nguồn lực tốt đến đâu.</p>
      <ul>
        <li><b>Trên</b> đường cong: <b>hiệu quả sản xuất</b>. Mọi nguồn lực đều được dùng, nên có nhiều hơn một hàng hóa nghĩa là có ít hơn hàng hóa kia.</li>
        <li><b>Bên trong</b>: <b>không hiệu quả</b>. Nguồn lực <b>chưa được sử dụng hết</b>: thất nghiệp, hoặc được dùng ở nơi làm kém nhất. Tại (${M.STOPS[0].bikes}, ${M.STOPS[0].bread}) thị trấn có thể nướng thêm ${M.STOPS[1].bread - M.STOPS[0].bread} nghìn ổ bánh mì mà không phải từ bỏ một chiếc xe đạp nào. Bên trong đường cong, có nhiều hơn một hàng hóa không có chi phí cơ hội.</li>
        <li><b>Bên ngoài</b>: <b>không thể đạt được</b> với nguồn lực và công nghệ của thị trấn, chẳng hạn (${M.STOPS[2].bikes}, ${M.STOPS[2].bread}). Với ${M.STOPS[2].bikes} trăm xe đạp, thị trấn chỉ làm được ${M.bread(M.STOPS[2].bikes)} nghìn ổ bánh mì. Tăng trưởng (1.3) hoặc thương mại (1.4) có thể đưa thị trấn đến đó.</li>
      </ul>
      <p>Các điểm trên đường cong đều hiệu quả về sản xuất, nhưng không được mong muốn như nhau. Điểm tạo ra tổ hợp mà xã hội đánh giá cao nhất là <b>hiệu quả phân bổ</b>. Riêng PPC không thể cho biết đó là điểm nào: điều đó cần biết người dân muốn gì, và thị trường bộc lộ điều này (Phần 2).</p>
      <p>Thất nghiệp tăng đưa nền kinh tế vào bên trong PPC; nó không làm dịch chuyển đường cong. Các nguồn lực vẫn còn đó, chỉ là đang nhàn rỗi.</p>`,
    cam: { target: [ST.eff + 0.2, 0.3, 0], az: -4, el: 3, dist: 25 }, lit: 'mover', look: {}, scene: 'eff',
    fig: "Đạt được và không đạt được",
  },
  {
    kicker: '1.3', title: "Hình dạng của đường cong", sub: "chi phí không đổi, tăng dần hoặc giảm dần",
    body: `
      <p class="lede">Hình dạng của PPC cho thấy chi phí cơ hội của nó thay đổi ra sao: không đổi, tăng dần hay giảm dần.</p>
      <p>Hình vẽ ba nền kinh tế, mỗi nền có thể làm ra ${M.MAXY} nghìn ổ bánh mì hoặc ${M.MAXX} trăm xe đạp, và mọi điểm được đi qua từng bước một:</p>
      ${shapeTable}
      <ul>
        <li><b>Chi phí cơ hội không đổi</b>: một đường thẳng. Mỗi trăm xe đạp luôn tốn ${M.SHAPES[0].oc[0]} nghìn ổ bánh mì, chính là độ dốc của đường thẳng. Các nguồn lực làm hai hàng hóa tốt như nhau. Các câu hỏi về lợi thế so sánh (1.4) dùng PPC thẳng.</li>
        <li><b>Chi phí cơ hội tăng dần</b>: cong lồi ra ngoài, <i>lõm</i> về phía gốc tọa độ, trường hợp thường gặp. Những nguồn lực đầu tiên chuyển sang xe đạp là những nguồn lực giỏi xe đạp nhất và dở làm bánh nhất; những nguồn lực cuối cùng là các thợ làm bánh bậc thầy, làm được ít xe đạp và bỏ phí nhiều bánh mì. Các nguồn lực <b>không phù hợp như nhau</b> với cả hai hàng hóa.</li>
        <li><b>Chi phí cơ hội giảm dần</b>: cong vào trong, <i>lồi</i> về phía gốc tọa độ. Mỗi đơn vị thêm tốn ít hơn đơn vị trước, như khi làm nhiều hơn một hàng hóa khiến người sản xuất giỏi hơn. Trong thực tế hiếm gặp, nhưng đề thi có thể vẽ nó.</li>
      </ul>
      <p>Để đọc hình dạng, hãy tính chi phí cơ hội của mỗi bước từ bảng. Nếu các bước bằng nhau, PPC là đường thẳng; nếu chúng tăng, nó cong ra ngoài; nếu chúng giảm, nó cong vào trong.</p>`,
    cam: { target: [ST.shapes - 0.6, 0.2, 0], az: -3, el: 3, dist: 34 }, lit: 'increasing', look: {}, scene: 'shapes',
    fig: "Thẳng, cong ra, cong vào",
  },
  {
    kicker: '1.3', title: "Tăng trưởng và thu hẹp", sub: "dịch chuyển đường cong",
    body: `
      <p class="lede"><b>Tăng trưởng kinh tế</b> là sự dịch chuyển ra ngoài của PPC: nền kinh tế có thể làm ra nhiều hơn cả hai hàng hóa. Dịch chuyển vào trong là <b>thu hẹp</b>.</p>
      <p>PPC được vẽ với các yếu tố sản xuất và công nghệ cho trước, nên chỉ thay đổi ở chúng mới làm nó dịch chuyển:</p>
      <ul>
        <li><b>Ra ngoài</b>: nhiều nguồn lực hơn (lực lượng lao động lớn hơn, nhiều tư bản hơn, đất mới hoặc khoáng sản mới), nhiều vốn nhân lực hơn, hoặc năng suất và công nghệ tốt hơn cho cả hai hàng hóa.</li>
        <li><b>Xoay ra ngoài</b>: công nghệ tốt hơn cho một hàng hóa. Một thợ hàn khung nhanh hơn làm đầu mút xe đạp dịch ra; đầu mút bánh mì giữ nguyên, vì một thị trấn chỉ làm bánh mì thì không làm được thêm bánh mì. Dù vậy, thị trấn giờ có thể có nhiều hơn cả hai: xe đạp tốn ít nguồn lực hơn, nên còn nhiều hơn cho việc làm bánh.</li>
        <li><b>Xoay vào trong</b>: một tổn thất chỉ ảnh hưởng đến một hàng hóa, như khi lũ lụt phá hỏng đất canh tác và chỉ đầu mút bánh mì dịch vào.</li>
        <li><b>Vào trong</b>: mất nguồn lực trên diện rộng, do chiến tranh, thiên tai hoặc di cư.</li>
      </ul>
      <p>Không phải nhân tố dịch chuyển: thất nghiệp (một điểm bên trong đường cong), và sự thay đổi trong điều người dân muốn (một sự di chuyển dọc theo đường cong).</p>
      <p>Lựa chọn hôm nay làm dịch chuyển đường cong ngày mai. Một nền kinh tế hiện nay làm nhiều <b>tư liệu sản xuất</b> (máy móc, công cụ, nhà xưởng) và ít <b>hàng tiêu dùng</b> hơn phải từ bỏ một phần tiêu dùng hôm nay, nhưng PPC của nó sẽ dịch ra xa hơn về sau.</p>`,
    cam: { target: [ST.grow + 0.2, 0, 0], az: -3, el: 3, dist: 26 }, lit: 'ppc1', look: {}, scene: 'grow',
    fig: "Dịch ra, xoay, dịch vào",
  },
  {
    kicker: '1.4', title: "Lợi thế tuyệt đối và lợi thế so sánh", sub: "ai nên sản xuất cái gì",
    body: `
      <p class="lede">Một nhà sản xuất có <b>lợi thế tuyệt đối</b> về một hàng hóa khi họ có thể làm ra nhiều hơn nhà sản xuất khác với cùng nguồn lực. Họ có <b>lợi thế so sánh</b> khi có thể làm ra hàng hóa đó với chi phí cơ hội thấp hơn.</p>
      <p>Hai quốc gia giả định, mỗi nước có cùng một lượng nguồn lực, dồn toàn bộ vào một hàng hóa (một bảng <b>sản lượng</b>):</p>
      ${outTable}
      <p>Alta có lợi thế tuyệt đối ở cả hai: ${TR.Alta.corn} tấn ngô so với ${TR.Bora.corn} của Bora, và ${TR.Alta.steel} thép so với ${TR.Bora.steel}. Điều đó không quyết định ai nên làm gì. Chi phí cơ hội mới quyết định. Alta từ bỏ ${TR.Alta.steel} thép để có ${TR.Alta.corn} ngô, nên 1 tấn ngô tốn của họ ${TR.Alta.steel}/${TR.Alta.corn} = ${g(M.OCC.Alta)} tấn thép. Với số liệu sản lượng, hãy chia hàng hóa <i>còn lại</i> cho hàng hóa bạn đang tính giá.</p>
      ${ocTable}
      <p>Ngô rẻ hơn ở Alta (${g(M.OCC.Alta)} thép so với ${g(M.OCC.Bora)}): Alta có lợi thế so sánh về ngô. Thép rẻ hơn ở Bora (${g(M.OCS.Bora)} ngô so với ${g(M.OCS.Alta)}): Bora có lợi thế về thép, dù Alta làm ra nhiều thép hơn. Hai chi phí cơ hội của một quốc gia là nghịch đảo của nhau, nên trừ khi chi phí của họ bằng nhau, mỗi quốc gia có lợi thế so sánh ở một hàng hóa.</p>
      <p>Khi bảng cho <b>đầu vào</b> thay vào đó (số giờ hoặc công nhân để làm một đơn vị), ít giờ hơn là lợi thế tuyệt đối, và chi phí cơ hội của một hàng hóa là số giờ của chính nó chia cho số giờ của hàng hóa kia.</p>`,
    cam: { target: [ST.trade, 0, 0], az: -3, el: 3, dist: 52 }, lit: 'ppcA', look: {}, scene: 'trade',
    fig: "Tuyệt đối và so sánh",
  },
  {
    kicker: '1.4', title: "Lợi ích từ thương mại", sub: "chuyên môn hóa, trao đổi và tiêu dùng vượt ra ngoài đường cong",
    body: `
      <p class="lede">Khi mỗi nhà sản xuất chuyên môn hóa vào hàng hóa mà mình có lợi thế so sánh, và họ trao đổi theo điều kiện nằm giữa các chi phí cơ hội của họ, cả hai đều có thể tiêu dùng vượt ra ngoài PPC của chính mình.</p>
      <p>Khi không có thương mại, mỗi nước tiêu dùng những gì mình làm ra, một điểm trên PPC của chính mình: Alta (${TR.aut.Alta.join(', ')}) và Bora (${TR.aut.Bora.join(', ')}), ngô đứng trước. Cộng lại: ${TR.aut.Alta[0] + TR.aut.Bora[0]} tấn ngô và ${TR.aut.Alta[1] + TR.aut.Bora[1]} thép.</p>
      <p>Giờ Alta chỉ làm ngô (${TR.Alta.corn}) và Bora chỉ làm thép (${TR.Bora.steel}): tổng cộng nhiều hơn cả hai. Alta chuyển ${TR.sent} tấn ngô và nhận lại ${M.GOT} tấn thép, ${TR.terms} thép cho mỗi tấn ngô.</p>
      ${gainTable}
      <p>Cả hai đều đạt đến điểm vượt ra ngoài PPC của chính mình. Với ${M.CONS.Alta[1]} tấn thép, nếu tự làm, Alta chỉ có thể có ${M.onPPC(TR.Alta, M.CONS.Alta[1])} tấn ngô, không phải ${M.CONS.Alta[0]}. Với ${M.CONS.Bora[1]} thép, Bora chỉ có thể có ${M.onPPC(TR.Bora, M.CONS.Bora[1])} ngô, không phải ${M.CONS.Bora[0]}.</p>
      <p><b>Điều kiện thương mại</b> phải nằm giữa hai chi phí cơ hội, ở đây giữa ${g(M.OCC.Alta)} và ${g(M.OCC.Bora)} tấn thép cho mỗi tấn ngô. Tại ${TR.terms}, Alta nhận được nhiều thép cho số ngô của mình hơn ${g(M.OCC.Alta)} mà họ phải từ bỏ để tự làm số thép đó, và Bora trả ít hơn ${g(M.OCC.Bora)} mà họ phải từ bỏ để trồng số ngô đó. Ngoài khoảng này, một bên sẽ thích tự làm hàng hóa hơn, và không có thỏa thuận nào.</p>`,
    cam: { target: [ST.trade, -0.2, 0], az: 4, el: 6, dist: 52 }, lit: 'consume', look: {}, scene: 'trade',
    fig: "Cả hai tiêu dùng vượt ra ngoài đường giới hạn của mình",
  },
  {
    kicker: '1.5', title: "Chi phí hiện và chi phí ẩn", sub: "toàn bộ chi phí cơ hội của một lựa chọn",
    body: `
      <p class="lede">Chi phí kinh tế của một lựa chọn là toàn bộ chi phí cơ hội của nó: các chi phí <b>hiện</b> trả bằng tiền, cộng với các chi phí <b>ẩn</b> của những gì phải từ bỏ, dù không có đồng tiền nào đổi chủ.</p>
      <p>Sam, một học sinh giả định, đang quyết định có đi xem hòa nhạc hay không. Vé giá $${G.ticket} và đi lại hai chiều $${G.travel}: $${M.EXPLICIT} chi phí hiện. Để đi, cậu ấy còn phải bỏ một ca làm được trả $${G.shift}. Khoản tiền công đó là một chi phí ẩn: cậu ấy không trả nó ra, nhưng vẫn từ bỏ nó.</p>
      <p>Buổi hòa nhạc có giá trị $${G.worth} với cậu ấy: mức tối đa cậu ấy sẵn lòng trả để đi.</p>
      <ul>
        <li>Chỉ tính tiền: $${G.worth} lợi ích so với $${M.EXPLICIT}, nên đi.</li>
        <li>Tính toàn bộ chi phí cơ hội: $${G.worth} so với $${M.EXPLICIT} + $${G.shift} = $${M.ECON}, nên ở lại làm việc. Đó là lựa chọn hợp lý.</li>
      </ul>
      <p>Người ra quyết định hợp lý tính cả hai loại chi phí. Chi phí ẩn của doanh nghiệp gồm mức lương mà chủ sở hữu từ bỏ để điều hành nó và khoản lãi mà tiền của chính chủ sở hữu có thể kiếm được ở nơi khác.</p>
      <p>Về phía lợi ích, tổng lợi ích của người tiêu dùng được đo bằng <b>hữu dụng</b>, sự thỏa mãn từ tiêu dùng (1.6). Của doanh nghiệp là <b>tổng doanh thu</b>.</p>`,
    cam: { target: [ST.cost, 0, 0], az: -10, el: 8, dist: 24 }, lit: 'implicit', look: {}, scene: 'cost',
    fig: "Chi phí không ai trả bằng tiền mặt",
  },
  {
    kicker: '1.5', title: "Tổng lợi ích và tổng chi phí", sub: "lựa chọn tối ưu tối đa hóa lợi ích ròng",
    body: `
      <p class="lede">Lựa chọn tốt nhất làm cho <b>tổng lợi ích ròng</b>, tức tổng lợi ích trừ tổng chi phí, lớn nhất có thể.</p>
      <p>Lại là các đội dọn rác của thị trấn, tính theo nghìn đô la mỗi tháng:</p>
      ${crewTable}
      <p>Lợi ích ròng tăng đến $${M.NB[M.QSTAR]} nghìn tại ${M.QSTAR} đội rồi giảm: tại ${M.QSTAR + 1} đội lợi ích lớn hơn (${M.TB[M.QSTAR + 1]}), nhưng chi phí tăng nhiều hơn. ${M.QSTAR} đội là lựa chọn tối ưu. Đó không phải lựa chọn có tổng lợi ích lớn nhất (là ${M.NC} đội), cũng không phải lựa chọn có chi phí thấp nhất (không đội nào).</p>
      <p>Trong hình, màu xanh là tổng lợi ích, màu đỏ là tổng chi phí; thanh đen là khoảng cách giữa chúng, và các cột bên phải là khoảng cách đó tại mỗi số đội.</p>
      <p>Việc thuê có thể làm từng đội một, nên cùng đáp án đó có được khi so sánh từng đội một (1.6). Một số quyết định không thể chia thành từng phần tăng thêm: một cây cầu hoặc được xây hoặc không. Khi đó hãy so sánh tổng. Một cây cầu có giá trị $${M.BRIDGE.tb} nghìn với thị trấn và tốn $${M.BRIDGE.tc} nghìn thì nên xây: lợi ích ròng $${M.BRIDGE.tb - M.BRIDGE.tc} nghìn.</p>`,
    cam: { target: [ST.net - 0.6, 0, 0], az: -3, el: 3, dist: 40 }, lit: 'nb', look: {}, scene: 'net',
    fig: "Khoảng cách lớn nhất",
  },
  {
    kicker: '1.6', title: "Tổng hữu dụng và hữu dụng biên", sub: "hữu dụng biên giảm dần",
    body: `
      <p class="lede"><b>Hữu dụng</b> là sự thỏa mãn người tiêu dùng nhận được từ việc tiêu dùng. <b>Tổng hữu dụng</b> (TU) tính từ tất cả các đơn vị; <b>hữu dụng biên</b> (MU) là phần tăng thêm từ một đơn vị nữa: MU = ΔTU ÷ ΔQ.</p>
      <p>Jo, một người tiêu dùng giả định, ăn taco. Hữu dụng được đếm bằng đơn vị giả định, gọi là util:</p>
      ${tacoTable}
      <p>Mỗi chiếc taco thêm vào ít hơn chiếc trước: <b>hữu dụng biên giảm dần</b>. Chiếc đầu, ăn khi đói, thêm ${M.MUX[0]} util; chiếc thứ tư, ${M.MUX[3]}. Điều này đúng với hầu hết mọi thứ con người tiêu dùng, và là một lý do đường cầu dốc xuống: người mua trả ít hơn cho nhiều hơn.</p>
      <p>Tổng hữu dụng vẫn tăng chừng nào MU còn dương, chỉ là mỗi lần chậm hơn, như các bậc trong hình cho thấy. Nó đạt đỉnh, ${M.TUMAX}, tại ${M.SATED} chiếc taco; chiếc thứ ${M.SATED + 1} thêm ${M.MUX[M.SATED]}, và chiếc thứ ${M.SATED + 2} làm mất ${-M.MUX[M.SATED + 1]} (màu đỏ). Tổng hữu dụng lớn nhất tại điểm hữu dụng biên giảm về không.</p>
      <p>Vậy nếu taco miễn phí, Jo sẽ dừng ở ${M.SATED}. Nhưng chúng không miễn phí: mỗi chiếc tốn tiền mà lẽ ra có thể mua thứ khác. Hai trang tiếp theo gắn giá cho chúng.</p>`,
    cam: { target: [ST.utility - 0.2, 0.2, 0], az: -3, el: 3, dist: 38 }, lit: 'mu', look: {}, scene: 'utility',
    fig: "Mỗi chiếc taco thêm ít hơn",
  },
  {
    kicker: '1.6', title: "Chi tiêu một ngân sách", sub: "hữu dụng biên trên mỗi đô la",
    body: `
      <p class="lede">Người tiêu dùng có thu nhập hạn chế đạt hữu dụng cao nhất khi chi mỗi đô la vào nơi nó thêm nhiều nhất: vào hàng hóa có <b>hữu dụng biên trên mỗi đô la</b> cao nhất, MU ÷ P.</p>
      <p>Lý thuyết lựa chọn của người tiêu dùng giả định họ hợp lý: họ nhắm đến tổng hữu dụng lớn nhất có thể, trong các ràng buộc họ không thể thay đổi, là thu nhập và mức giá họ gặp. Và hữu dụng biên của họ giảm dần.</p>
      <p>Jo có $${M.INCOME}. Taco giá $${M.PX}, sinh tố $${M.PY}:</p>
      ${muTable}
      <p>Chỉ so sánh các hữu dụng biên sẽ là sai lầm: ly sinh tố đầu tiên cho ${M.MUY[0]} util, nhưng đắt gấp đôi một chiếc taco. Tính trên mỗi đô la, nó cho ${M.MUPY[0]}.</p>
      <p>Vì vậy Jo chi từng đơn vị một, luôn vào nơi có MU trên mỗi đô la cao hơn: ${buyList}. Mỗi bước được vẽ trong hình; cột đỏ là ngân sách đã chi. Sau lần mua thứ ${M.BUYS.length}, $${M.INCOME} đã hết, với ${B.x} taco và ${B.y} sinh tố.</p>
      <p>Chiếc taco đầu tiên đến thứ hai, dù ${M.MUX[0]} util của nó ít hơn ${M.MUY[1]} của ly sinh tố thứ hai: trên mỗi đô la, ${M.MUPX[0]} hơn ${M.MUPY[1]}.</p>`,
    cam: { target: [ST.budget - 2.1, 0.2, 0], az: -3, el: 3, dist: 36 }, lit: 'wallet', look: {}, scene: 'budget',
    fig: "Mỗi đô la vào nơi thêm nhiều nhất",
  },
  {
    kicker: '1.6', title: "Quy tắc tối đa hóa hữu dụng", sub: "MU trên mỗi đô la bằng nhau giữa các hàng hóa",
    body: `
      <p class="lede">Tổng hữu dụng lớn nhất khi toàn bộ thu nhập được chi tiêu và hữu dụng biên trên mỗi đô la của đơn vị cuối cùng là như nhau với mọi hàng hóa:</p>
      <p><b>MU<sub>x</sub> / P<sub>x</sub> = MU<sub>y</sub> / P<sub>y</sub></b>, với P<sub>x</sub> × Q<sub>x</sub> + P<sub>y</sub> × Q<sub>y</sub> = thu nhập.</p>
      <p>Jo kết thúc với ${B.x} taco và ${B.y} sinh tố. Chiếc taco cuối: ${M.MUX[B.x - 1]} ÷ ${M.PX} = ${M.MUPX[B.x - 1]}. Ly sinh tố cuối: ${M.MUY[B.y - 1]} ÷ ${M.PY} = ${M.MUPY[B.y - 1]}. Bằng nhau (đường đen trong hình). Chi tiêu: ${B.x} × $${M.PX} + ${B.y} × $${M.PY} = $${B.x * M.PX + B.y * M.PY}, hết sạch. Tổng hữu dụng: ${M.TUX[B.x]} + ${M.TUY[B.y]} = ${M.TU(B.x, B.y)}.</p>
      <p>Mọi cách chi đúng $${M.INCOME} khác đều cho ít hơn. ${M.ALT[0][0]} taco và ${M.ALT[0][1]} sinh tố cho ${M.TU(...M.ALT[0])}; ${M.ALT[1][0]} taco và ${M.ALT[1][1]} sinh tố cho ${M.TU(...M.ALT[1])}.</p>
      <p>Khi các tỷ số không bằng nhau, hãy chuyển chi tiêu sang hàng hóa có MU trên mỗi đô la cao hơn. Tại ${M.ALT[1][0]} taco và ${M.ALT[1][1]} sinh tố, chiếc taco cuối cho ${M.MUPX[M.ALT[1][0] - 1]} trên mỗi đô la và ly sinh tố cuối ${M.MUPY[M.ALT[1][1] - 1]}. Bỏ ly sinh tố đó mất ${M.MUY[M.ALT[1][1] - 1]} util và giải phóng $${M.PY}, đủ cho hai chiếc taco nữa trị giá ${M.MUX[2]} + ${M.MUX[3]} = ${M.MUX[2] + M.MUX[3]}. Mua thêm taco làm giảm MU của chúng; mua ít sinh tố hơn làm tăng MU của chúng, cho đến khi hai bên bằng nhau.</p>
      <p>Nếu MU<sub>x</sub>/P<sub>x</sub> &gt; MU<sub>y</sub>/P<sub>y</sub>: hãy mua nhiều x hơn và ít y hơn. Quy tắc này cũng cho ra luật cầu: giá taco thấp hơn làm tăng MU trên mỗi đô la của chúng, nên Jo mua nhiều taco hơn.</p>`,
    cam: { target: [ST.budget - 2.1, 0.2, 0], az: 4, el: 5, dist: 36 }, lit: 'level', look: {}, scene: 'budget',
    fig: "Những đô la cuối cùng, bằng nhau",
  },
  {
    kicker: '1.6', title: "Phân tích biên", sub: "lợi ích biên và chi phí biên",
    body: `
      <p class="lede"><b>Phân tích biên</b> so sánh lợi ích tăng thêm của việc làm nhiều hơn một chút với chi phí tăng thêm. Hãy làm nhiều hơn khi <b>lợi ích biên</b> (MB) lớn hơn <b>chi phí biên</b> (MC); làm ít đi nếu MB nhỏ hơn MC; dừng tại nơi chúng bằng nhau.</p>
      ${margTable}
      <p>Đội 1 thêm $${M.MB[0]} nghìn lợi ích với $${M.MC[0]} nghìn chi phí: thuê. Đội 2 và 3 cũng bù được chi phí của mình. Đội ${M.QSTAR + 1} sẽ thêm $${M.MB[M.QSTAR]} nghìn với $${M.MC[M.QSTAR]} nghìn: nó làm giảm lợi ích ròng $${M.MC[M.QSTAR] - M.MB[M.QSTAR]} nghìn. Vậy dừng ở ${M.QSTAR}, cùng đáp án như khi dùng các tổng (1.5), nơi lợi ích ròng lớn nhất.</p>
      <p>Với các đường cong trơn, điểm tối ưu nằm đúng tại MB = MC. Trong một bảng, hãy lấy mọi đơn vị có MB ít nhất bằng MC và dừng trước đơn vị đầu tiên không đạt.</p>
      <p>MB của mỗi bước là sự thay đổi của tổng lợi ích, và MC là sự thay đổi của tổng chi phí: ${M.TB[M.QSTAR]} − ${M.TB[M.QSTAR - 1]} = ${M.MB[M.QSTAR - 1]}, ${M.TC[M.QSTAR]} − ${M.TC[M.QSTAR - 1]} = ${M.MC[M.QSTAR - 1]}. Khi một thứ không tốn gì ở đơn vị biên, MC = 0, nên quy tắc nói hãy tiếp tục cho đến khi MB = 0, nơi tổng lợi ích lớn nhất, như với những chiếc taco miễn phí của Jo.</p>
      <p>Đây là cách một cá nhân, doanh nghiệp hay chính phủ hợp lý quyết định tăng, giảm hay giữ nguyên một hoạt động.</p>`,
    cam: { target: [ST.margin + 0.2, 0.2, 0], az: -3, el: 3, dist: 24 }, lit: 'mc', look: {}, scene: 'margin',
    fig: "Thuê chừng nào MB còn bù được MC",
  },
  {
    kicker: '1.6', title: "Chi phí chìm", sub: "những gì đã chi không làm thay đổi đơn vị biên",
    body: `
      <p class="lede">Lượng tối ưu không phụ thuộc vào <b>chi phí chìm</b>, tức các chi phí cố định đã trả mà không lựa chọn nào bây giờ có thể thay đổi, hoặc vào các lợi ích cố định đã được quyết định bởi các lựa chọn trong quá khứ.</p>
      <p>Giả sử thị trấn đã mua một chiếc xe tải cho các đội, $${M.FIXED} nghìn, và không thể lấy lại tiền. Mọi tổng chi phí trong bảng tăng $${M.FIXED} nghìn, và mọi lợi ích ròng giảm cùng một lượng:</p>
      ${tbl(['crews', ...M.NB.map((_, i) => i)], [["lợi ích ròng trước", ...M.NB.map(sg)], ["sau khi có xe tải", ...NBF.map(sg)]])}
      <p>Số đội tốt nhất vẫn là ${M.QSTAR}. Chiếc xe tải không thêm gì vào chi phí của một đội nữa, nên không chi phí biên nào thay đổi, và không lợi ích biên nào cũng vậy. Trong hình, đường tổng chi phí nâng lên $${M.FIXED} nghìn, song song với chính nó; các cột đều thấp xuống, và cột cao nhất vẫn ở ${M.QSTAR}.</p>
      <p><b>Ngụy biện chi phí chìm</b> là để số tiền đã chi chi phối một quyết định: ở lại xem một bộ phim dở vì đã trả tiền vé, hay một doanh nghiệp rót thêm vào một dự án thất bại vì đã đổ vào quá nhiều. Vé đã mất dù thế nào; chỉ những gì tiếp theo mới có thể thay đổi.</p>`,
    cam: { target: [ST.net - 0.6, 0, 0], az: 4, el: 5, dist: 40 }, lit: 'tc', look: { fixed: 1 }, scene: 'net',
    fig: "Cả đường chi phí nâng lên",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const mq = s => Math.min(M.NC, Math.max(1, Math.round(M.margQ(M.clk(s, 'margin')) + 0.4)));
const rn = s => M.resN(M.clk(s, 'scarce'));
const px = s => M.ppcX(M.clk(s, 'ppc'));
const nq = s => M.netQ(M.clk(s, 'net'));
const lin = (a, x) => { const i = Math.min(Math.floor(x), a.length - 2); return a[i] + (a[i + 1] - a[i]) * (x - i); };
const eat = s => Math.min(M.MUX.length, Math.max(1, Math.round(M.eatN(M.clk(s, 'utility')))));
const bought = s => { const n = Math.floor(M.buyN(M.clk(s, 'budget'))); return n ? M.BUYS[Math.min(n, M.BUYS.length) - 1] : null; };
const cases = M.SHAPES.map(sh => [sh.key, { text: { constant: "Chi phí cơ hội không đổi: mỗi trăm xe đạp tốn cùng một lượng bánh mì. Một đường thẳng.", increasing: "Chi phí cơ hội tăng dần: mỗi trăm xe đạp tốn nhiều bánh mì hơn trăm trước. Cong ra ngoài (lõm về phía gốc tọa độ).", decreasing: "Chi phí cơ hội giảm dần: mỗi trăm xe đạp tốn ít bánh mì hơn trăm trước. Cong vào trong (lồi về phía gốc tọa độ)." }[sh.key],
  facts: () => sh.oc.map((h, k) => [`${k + 1}${['st', 'nd', 'rd', 'th', 'th'][k]} hundred`, `${h} nghìn ổ bánh mì`]) }]);
export const PLATES = {
  mb: { text: "Lợi ích biên của mỗi đội: phần nó thêm vào tổng lợi ích của thị trấn. Mỗi đội thêm ít hơn đội trước, vì những con phố bẩn nhất được dọn trước.", facts: () => M.MB.map((v, i) => [`crew ${i + 1}`, `$${v} nghìn`]) },
  mc: { text: "Chi phí biên của mỗi đội: phần nó thêm vào tổng chi phí. Mỗi đội tốn nhiều hơn đội trước. Các cột mờ là những đội không đáng thuê.", facts: () => M.MC.map((v, i) => [`crew ${i + 1}`, `$${v} nghìn`]) },
  stop: { text: "Số đội tối ưu: thuê mọi đội có lợi ích biên bù được chi phí biên, và dừng trước đội đầu tiên không bù được.", facts: s => { const k = mq(s); return [['optimal', `${M.QSTAR} crews`], [`crew ${k}`, `MB ${M.MB[k - 1]}, MC ${M.MC[k - 1]}`], ["lợi ích ròng tại điểm tối ưu", `$${M.NB[M.QSTAR]} nghìn`]]; } },
  shops: { text: "Hai cách dùng nguồn lực của thị trấn. Mỗi đơn vị làm việc ở một nơi: muốn làm nhiều xe đạp hơn, hãy lấy nguồn lực từ tiệm bánh mì.", facts: s => [["tại xưởng xe đạp", `${Math.floor(rn(s))} of ${M.RES.n}`], ["tại tiệm bánh mì", `${M.RES.n - Math.floor(rn(s))} of ${M.RES.n}`]] },
  factors: { text: "Các yếu tố sản xuất: đất đai (gạch lát), lao động (hình trụ), tư bản (hình khối) và tinh thần kinh doanh (hình nón). Yếu tố đang di chuyển có màu đỏ.", facts: () => M.FACTORS.map((x, i) => [x, `paid ${M.PAYS[i]}`]) },
  knowhow: { text: "Tri thức đã được thiết lập, như một công thức hay một phương pháp. Dùng nó ở một nơi không làm cạn nó ở nơi khác: nó không cạnh tranh, nên không nhất thiết khan hiếm.", facts: () => [["được dùng bởi", "cả hai cửa hàng cùng lúc"], ["đã dùng hết", 'never']] },
  outputs: { text: "Nguồn lực làm ra gì: bánh mì từ những nguồn lực ở tiệm bánh, xe đạp từ những nguồn lực ở xưởng xe đạp. Nhiều hơn cái này nghĩa là ít hơn cái kia.", facts: s => { const x = M.bikesOf(rn(s)); return [['bread', `${x ? (M.bread(x)).toFixed(1) : M.MAXY} nghìn ổ bánh mì`], ['bicycles', `${x.toFixed(1)} hundred`]]; } },
  wants: { text: "Điều người dân thị trấn muốn. Không cách chia nguồn lực nào đạt được nó: mong muốn vượt quá nguồn lực. Đó là sự khan hiếm.", facts: () => [["bánh mì mong muốn", `${M.WANT.bread} (tối đa có thể ${M.MAXY})`], ["xe đạp mong muốn", `${M.WANT.bikes} (tối đa có thể ${M.MAXX})`]] },
  plan: { text: "Màu xám: phần của mỗi câu hỏi được trả lời bằng kế hoạch của chính phủ.", facts: () => [["được điều phối bởi", "một kế hoạch tập trung"], ["nguồn lực thuộc sở hữu của", "chủ yếu là chính phủ"]] },
  prices: { text: "Màu xanh: phần của mỗi câu hỏi được trả lời bởi thị trường, thông qua giá cả.", facts: () => [["được điều phối bởi", 'prices'], ["dựa trên", "sở hữu tư nhân, trao đổi tự nguyện"]] },
  spectrum: { text: "Các hệ thống kinh tế, từ chỉ huy (mọi thứ được lên kế hoạch) đến thị trường (mọi thứ để cho giá cả). Mọi nền kinh tế thực tế đều là hỗn hợp.", facts: () => M.SYS.names.map((n, i) => [['left', 'middle', 'right'][i], n]) },
  pointer: { text: "Nền kinh tế đang hiển thị: chỉ huy, hỗn hợp hoặc thị trường. Trong nền kinh tế hỗn hợp, mỗi câu hỏi được trả lời một phần bằng kế hoạch và một phần bằng giá cả.", facts: s => [['now', M.SYS.names[M.sysAt(M.clk(s, 'systems')).k]]] },
  frontier: { text: "Đường giới hạn khả năng sản xuất: lượng bánh mì tối đa thị trấn có thể nướng ứng với mỗi số xe đạp, khi dùng hết mọi nguồn lực và công nghệ cố định.", facts: () => M.TABLE.map(p => [p.name, `${p.bikes} trăm xe đạp, ${p.bread} nghìn ổ bánh mì`]) },
  steps: { text: "Giữa mỗi cặp điểm: thêm một trăm xe đạp (màu xanh) và số bánh mì phải từ bỏ để có chúng (màu đỏ), tức chi phí cơ hội.", facts: () => M.OC.map((b, k) => [`${M.TABLE[k].name} → ${M.TABLE[k + 1].name}`, `${b} nghìn ổ bánh mì`]) },
  walker: { text: "Tổ hợp thị trấn chọn, di chuyển dọc theo đường cong. Mọi điểm trên đó đều hiệu quả về sản xuất.", facts: s => [['bicycles', `${px(s).toFixed(1)} hundred`], ['bread', `${M.bread(px(s)).toFixed(1)} nghìn ổ bánh mì`]] },
  effcurve: { text: "PPC, và các tổ hợp có thể đạt được trên hoặc bên trong nó (vùng tô bóng). Bên ngoài là không thể đạt được với nguồn lực và công nghệ hiện nay.", facts: () => [["toàn bánh mì", `${M.MAXY} nghìn ổ bánh mì`], ["toàn xe đạp", `${M.MAXX} hundred`]] },
  mover: { text: "Một điểm sản xuất. Bên trong: nguồn lực nhàn rỗi hoặc dùng sai. Trên đường: hiệu quả về sản xuất. Bên ngoài: hiện chưa thể đạt được.", facts: s => { const a = M.effAt(M.clk(s, 'eff')); return [['bicycles', a.bikes.toFixed(1)], ['bread', a.bread.toFixed(1)], ['', M.STOPS[a.k].kind]]; } },
  waste: { text: "Từ một điểm bên trong đường cong, lượng bánh mì mà các nguồn lực nhàn rỗi có thể làm thêm mà không phải từ bỏ chiếc xe đạp nào.", facts: () => [['at', `(${M.STOPS[0].bikes}, ${M.STOPS[0].bread})`], ["có thể thêm", `${M.bread(M.STOPS[0].bikes) - M.STOPS[0].bread} nghìn ổ bánh mì`]] },
  ...Object.fromEntries(cases),
  ppc0: { text: "PPC với nguồn lực và công nghệ hiện nay.", facts: () => [["toàn bánh mì", `${M.MAXY}`], ["toàn xe đạp", `${M.MAXX}`]] },
  ppc1: { text: "PPC sau khi nguồn lực hoặc công nghệ thay đổi. Ra ngoài: tăng trưởng. Xoay: thay đổi cho một hàng hóa. Vào trong: thu hẹp.", facts: s => { const c = M.growAt(M.clk(s, 'grow')); return [['now', M.GROW.cases[c.k].name], ["toàn xe đạp", (M.MAXX * c.kx).toFixed(1)], ["toàn bánh mì", (M.MAXY * c.ky).toFixed(1)]]; } },
  ppcA: { text: `PPC thẳng của Alta: ${TR.Alta.corn} tấn ngô hoặc ${TR.Alta.steel} thép. Alta có lợi thế tuyệt đối ở cả hai, lợi thế so sánh ở ngô.`, facts: () => [["1 ngô tốn", `${g(M.OCC.Alta)} steel`], ["1 thép tốn", `${g(M.OCS.Alta)} corn`]] },
  ppcB: { text: `PPC thẳng của Bora: ${TR.Bora.corn} tấn ngô hoặc ${TR.Bora.steel} thép. Lợi thế so sánh của Bora là thép.`, facts: () => [["1 ngô tốn", `${g(M.OCC.Bora)} steel`], ["1 thép tốn", `${g(M.OCS.Bora)} corn`]] },
  consume: { text: "Những gì mỗi quốc gia tiêu dùng. Màu xám: khi không có thương mại, trên PPC của chính mình. Màu đen: sau khi chuyên môn hóa và trao đổi, vượt ra ngoài nó.", facts: s => { const t = M.tradeAt(M.clk(s, 'trade')); return [['now', t.phase], ["Alta", `${t.Alta[0].toFixed(0)} ngô, ${t.Alta[1].toFixed(0)} thép`], ["Bora", `${t.Bora[0].toFixed(0)} ngô, ${t.Bora[1].toFixed(0)} thép`]]; } },
  crates: { text: `Cuộc trao đổi: Alta chuyển ${TR.sent} tấn ngô; Bora chuyển lại ${M.GOT} tấn thép.`, facts: () => [['terms', `${TR.terms} thép cho mỗi ngô`], ["Alta gửi", `${TR.sent} corn`], ["Bora gửi", `${M.GOT} steel`]] },
  terms: { text: "Điều kiện thương mại cả hai nước chấp nhận: nằm giữa chi phí cơ hội về ngô của họ. Chấm là mức giá họ thỏa thuận.", facts: () => [["Chi phí ngô của Alta", `${g(M.OCC.Alta)} steel`], ["Chi phí ngô của Bora", `${g(M.OCC.Bora)} steel`], ['agreed', `${TR.terms} steel`]] },
  explicit: { text: "Chi phí hiện: tiền Sam thực sự trả để đi.", facts: () => [['ticket', `$${G.ticket}`], ['travel', `$${G.travel}`], ["tổng chi phí hiện", `$${M.EXPLICIT}`]] },
  implicit: { text: "Chi phí ẩn: tiền công của ca làm Sam từ bỏ. Không có tiền đổi chủ, nhưng nó là một phần của chi phí cơ hội.", facts: () => [["ca làm bị bỏ", `$${G.shift}`], ["chi phí kinh tế", `$${M.ECON}`]] },
  benefit: { text: "Giá trị của buổi hòa nhạc với Sam: mức tối đa cậu ấy sẵn lòng trả để đi.", facts: () => [['benefit', `$${G.worth}`], ["so với chi phí hiện", `+$${G.worth - M.EXPLICIT}`], ["so với chi phí kinh tế", `−$${M.ECON - G.worth}`]] },
  tb: { text: "Tổng lợi ích của các đội với thị trấn: nó tăng, ngày càng chậm hơn.", facts: () => M.TB.slice(1).map((v, i) => [`${i + 1} crews`, `$${v} nghìn`]) },
  tc: { text: "Tổng chi phí của các đội: nó tăng ngày càng nhanh. Một chi phí chìm nâng cả đường lên cùng một lượng.", facts: () => M.TC.slice(1).map((v, i) => [`${i + 1} crews`, `$${v} nghìn`]) },
  tc0: { text: "Tổng chi phí trước khi có chiếc xe tải đã chìm. Mọi điểm đều thấp hơn cùng một lượng, nên mọi bước, mọi chi phí biên, đều như cũ.", facts: () => [["chi phí chìm", `$${M.FIXED} nghìn`]] },
  nb: { text: "Lợi ích ròng, tổng lợi ích trừ tổng chi phí, tại mỗi số đội. Cột cao nhất là lựa chọn tối ưu.", facts: () => M.NB.map((v, i) => [`${i} crews`, `$${sg(v)} nghìn`]) },
  cursor: { text: "Một số đội, và khoảng cách giữa tổng lợi ích và tổng chi phí tại đó.", facts: s => { const q = nq(s); return [['crews', q.toFixed(1)], ["tổng lợi ích", lin(M.TB, q).toFixed(0)], ["tổng chi phí", lin(M.TC, q).toFixed(0)]]; } },
  tu: { text: "Tổng hữu dụng của Jo, từng chiếc taco một: mỗi khối mới là hữu dụng biên của chiếc taco đó, xếp chồng lên mọi khối trước.", facts: s => { const k = eat(s); return [['tacos', `${k}`], ["tổng hữu dụng", `${M.TUX[k]}`]]; } },
  mu: { text: "Hữu dụng biên của mỗi chiếc taco: giảm dần, hữu dụng biên giảm dần. Dưới không, thêm một chiếc taco khiến Jo tệ hơn.", facts: s => { const k = eat(s); return [['taco', `${k}`], ["hữu dụng biên", sg(M.MUX[k - 1])]]; } },
  tacos: { text: `Taco giá $${M.PX}: hữu dụng biên trên mỗi đô la của từng chiếc. Màu xanh khi đã mua.`, facts: () => M.MUPX.map((v, i) => [`taco ${i + 1}`, `${M.MUX[i]} ÷ ${M.PX} = ${v}`]) },
  smoothies: { text: `Sinh tố giá $${M.PY}: hữu dụng biên trên mỗi đô la của từng ly. Màu xanh khi đã mua.`, facts: () => M.MUPY.map((v, i) => [`smoothie ${i + 1}`, `${M.MUY[i]} ÷ ${M.PY} = ${v}`]) },
  wallet: { text: `$${M.INCOME} của Jo, được tô đỏ dần khi chi tiêu.`, facts: s => { const b = bought(s); return [['spent', `$${b ? b.spent : 0}`], ['bought', b ? `${b.x} taco, ${b.y} sinh tố` : "chưa có gì"]]; } },
  level: { text: "Hữu dụng biên trên mỗi đô la của lần mua mới nhất, vẽ ngang qua cả hai hàng hóa. Cuối cùng nó gặp chiếc taco cuối và ly sinh tố cuối ở cùng độ cao.", facts: () => [["taco cuối", `${M.MUPX[B.x - 1]} trên mỗi $`], ["sinh tố cuối", `${M.MUPY[B.y - 1]} trên mỗi $`], ["tổng hữu dụng", `${M.TU(B.x, B.y)}`]] },
};
