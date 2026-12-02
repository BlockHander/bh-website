// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; the economies, baskets and people are hypothetical (the text says
// so). Real-world facts were checked against BEA, BLS and NBER (sources in the chapter's report).
import * as M from './model.js';
import { ST } from './world.js';

const pc = (x, n = 1) => `${(100 * x).toFixed(n)}%`;
const $n = v => Math.round(v).toLocaleString('en-US');
const d1 = v => v.toFixed(1);
const sgn = (v, n = 0) => (v < -1e-9 ? '−' : '') + Math.abs(v).toFixed(n);
const E = M.EX, P = M.PEOPLE, B4 = M.BEFORE, A4 = M.AFTER, L = M.LOAN;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const basketTable = tbl(['item', "năm 1", "năm 2", "năm 3"], [...M.BASKET.map(b => [b[0], ...b[1].map(v => `$${$n(v)}`)]), ["<b>chi phí</b>", ...M.COST.map(v => `<b>$${$n(v)}</b>`)], ['CPI', ...M.CPI.map(v => v.toFixed(0))]]);
const gdpTable = tbl(['year', "GDP danh nghĩa", 'deflator', "GDP thực"], M.YEARS.map((y, i) => [y, d1(M.NOM[i]), M.DEFL[i], M.REAL[i]]));
const G4 = M.growth(M.NOM, 3), R4 = M.growth(M.REAL, 3);
const PCAP = M.REAL.map((r, i) => 1000 * r / M.POPN[i]);    // real GDP per person, dollars ($ billions ÷ millions × 1000)
const gapAtTrough = M.gapPct(M.TROUGH.t), uAtTrough = M.ucyc(M.TROUGH.t), gapAtPeak = M.gapPct(M.PEAK.t), uAtPeak = M.ucyc(M.PEAK.t);

export const PAGES = [
  {
    kicker: "Chương 2", title: "Các chỉ số kinh tế và chu kì kinh doanh", sub: "đo lường một nền kinh tế",
    body: `
      <p class="lede">Để điều hành một nền kinh tế, trước hết bạn phải đo lường nó: nó sản xuất bao nhiêu, có bao nhiêu người muốn làm việc mà không tìm được việc, và giá cả đang tăng nhanh đến mức nào.</p>
      <p>Hình là <b>vòng chu chuyển kinh tế</b>. Các hộ gia đình sở hữu các yếu tố sản xuất và bán dịch vụ của chúng cho doanh nghiệp; doanh nghiệp dùng chúng để làm ra hàng hóa và dịch vụ rồi bán lại cho các hộ gia đình. Tiền (màu đỏ) chạy theo một chiều; hàng hóa, dịch vụ và các yếu tố (màu xanh lam) chạy theo chiều ngược lại.</p>
      <p>Mỗi đô la chi cho một hàng hóa cuối cùng là một đô la doanh thu của một doanh nghiệp nào đó, và mỗi đô la doanh thu lại được chi trả thành thu nhập của ai đó: tiền lương, tiền thuê, tiền lãi hoặc lợi nhuận. Vì vậy tổng chi tiêu, tổng thu nhập và giá trị tổng sản lượng là ba cách nhìn của cùng một con số, <b>tổng sản phẩm quốc nội</b>.</p>
      <p>Chương này đo sản lượng (<b>GDP</b>, danh nghĩa và thực), thị trường lao động (<b>tỉ lệ thất nghiệp</b>) và giá cả (<b>chỉ số giá tiêu dùng</b> và lạm phát), rồi theo dõi cả ba qua <b>chu kì kinh doanh</b>. Trong kì thi AP, đơn vị kiến thức này chiếm 12–17% số câu trắc nghiệm.</p>
    `,
    cam: { target: [ST.flow, 0, -1.2], az: -10, el: 48, dist: 46 }, lit: 'money', look: {}, scene: 'flow',
    fig: "Dòng chu chuyển",
  },
  {
    kicker: '2.1', title: "Dòng chu chuyển", sub: "hộ gia đình, doanh nghiệp, chính phủ và phần còn lại của thế giới",
    body: `
      <p class="lede">Mô hình vòng chu chuyển kinh tế cho thấy ai trả tiền cho ai trong một nền kinh tế, và để đổi lấy cái gì.</p>
      <p>Có hai thị trường. Ở <b>thị trường sản phẩm</b>, các hộ gia đình mua hàng hóa và dịch vụ từ doanh nghiệp. Ở <b>thị trường yếu tố</b> (thị trường nguồn lực), doanh nghiệp mua dịch vụ của lao động, đất đai, vốn và tinh thần kinh doanh từ các hộ gia đình, trả tiền lương, tiền thuê, tiền lãi và lợi nhuận. Tiền chảy ngược chiều với hàng hóa và các yếu tố mà nó trả cho.</p>
      <p><b>Chính phủ</b> tham gia vòng chu chuyển: thu <b>thuế</b>, mua hàng hóa và dịch vụ (<i>G</i>) ở thị trường sản phẩm, và chi trả các <b>khoản chuyển giao</b> như An sinh xã hội và trợ cấp thất nghiệp cho các hộ gia đình. Các khoản chuyển giao là thu nhập của hộ gia đình nhưng không mua sản phẩm nào, nên chúng không thuộc <i>G</i> hay GDP.</p>
      <p><b>Phần còn lại của thế giới</b> mua <b>hàng xuất khẩu</b> (<i>X</i>) của ta và bán cho ta <b>hàng nhập khẩu</b> (<i>M</i>). Chi tiêu của người nước ngoài cho hàng hóa sản xuất trong nước là một khoản bơm vào vòng chu chuyển; chi tiêu của ta cho hàng hóa sản xuất ở nước ngoài là một khoản rò rỉ ra khỏi nó. Tiết kiệm (qua khu vực tài chính) cũng là một khoản rò rỉ; chi tiêu đầu tư là một khoản bơm vào.</p>
      <p>Trong một nền kinh tế giả định, các hộ gia đình chi $${E.C} tỉ, doanh nghiệp đầu tư $${E.I} tỉ, chính phủ mua $${E.G} tỉ, người nước ngoài mua $${E.X} tỉ hàng xuất khẩu và nền kinh tế nhập khẩu $${E.M} tỉ. GDP của nó là ${E.C} + ${E.I} + ${E.G} + (${E.X} − ${E.M}) = $${M.GDP} tỉ.</p>
    `,
    cam: { target: [ST.flow, 0, -2.4], az: -8, el: 54, dist: 52 }, lit: 'gov', look: { sectors: 1 }, scene: 'flow',
    fig: "Chính phủ và phần còn lại của thế giới tham gia",
  },
  {
    kicker: '2.1', title: "GDP, tính theo ba cách", sub: "chi tiêu, thu nhập và giá trị gia tăng",
    body: `
      <p class="lede"><b>Tổng sản phẩm quốc nội</b> là giá trị thị trường của tất cả hàng hóa và dịch vụ <b>cuối cùng</b> được sản xuất trong một quốc gia trong một khoảng thời gian nhất định.</p>
      <p><b>Cuối cùng</b> nghĩa là được người dùng sau cùng mua. Một nông dân bán lúa mì với giá $${M.CHAIN[0][2]}, một người xay bột biến nó thành bột mì và bán với giá $${M.CHAIN[1][2]}, và một thợ làm bánh biến nó thành bánh mì bán với giá $${M.CHAIN[2][2]}. Cộng cả ba lần bán ($${M.ALL_SALES}) sẽ tính lúa mì đến ba lần. Lúa mì và bột mì là <b>hàng hóa trung gian</b>, được dùng hết để làm ra bánh mì.</p>
      <p>Chỉ tính <b>giá trị gia tăng</b> của mỗi doanh nghiệp, tức doanh thu trừ đi những gì doanh nghiệp mua từ các doanh nghiệp khác: ${M.VA.join(' + ')} = $${M.CHAIN[2][2]}, đúng bằng giá của hàng hóa cuối cùng. Đó là cách tiếp cận theo <b>giá trị gia tăng</b> (sản xuất).</p>
      <p><b>Cách tiếp cận theo chi tiêu</b> cộng chi tiêu cho hàng hóa và dịch vụ cuối cùng: <b>GDP = <i>C</i> + <i>I</i> + <i>G</i> + <i>X<sub>n</sub></i></b>, tức tiêu dùng cộng đầu tư tư nhân gộp (vốn mới, nhà mới và phần tăng thêm trong hàng tồn kho) cộng chi mua hàng hóa của chính phủ cộng xuất khẩu ròng (xuất khẩu − nhập khẩu).</p>
      <p><b>Cách tiếp cận theo thu nhập</b> cộng những gì khoản chi tiêu đó chi trả ra: tiền lương, tiền thuê, tiền lãi và lợi nhuận, cộng khấu hao và thuế đánh vào sản xuất. Với nền kinh tế giả định, cả hai đều cho $${M.GDP} tỉ. Ở Hoa Kỳ, Cục Phân tích Kinh tế (BEA) ước tính GDP mỗi quý.</p>
    `,
    cam: { target: [ST.three - 0.6, 0.4, 0], az: -4, el: 6, dist: 55 }, lit: 'vastack', look: {}, scene: 'three',
    fig: "Giá trị gia tăng, chi tiêu và thu nhập",
  },
  {
    kicker: '2.2', title: "Những gì GDP bỏ sót", sub: "và những điều nó không cho bạn biết",
    body: `
      <p class="lede">GDP chỉ tính các hàng hóa và dịch vụ cuối cùng, mới được sản xuất và bán trên thị trường. Nhiều giao dịch không đạt một trong các điều kiện đó.</p>
      <ul>
        <li><b>Hàng hóa trung gian</b>: đã nằm trong giá của hàng hóa cuối cùng.</li>
        <li><b>Hàng hóa đã qua sử dụng</b>: được tính vào năm chúng được sản xuất. (Dịch vụ của người bán lại chúng là mới và được tính.)</li>
        <li><b>Giao dịch tài chính</b>: mua cổ phiếu hay trái phiếu chỉ là đổi tài sản này lấy tài sản khác; không có gì được sản xuất ra. (Phí của nhà môi giới thì được tính.)</li>
        <li><b>Các khoản chi chuyển nhượng</b>: an sinh xã hội, trợ cấp thất nghiệp, phúc lợi xã hội. Thu nhập chỉ chuyển từ người này sang người khác; không có gì được mua.</li>
        <li><b>Sản xuất phi thị trường</b>: nấu ăn, dọn dẹp và chăm sóc trẻ em tại nhà mà không được trả công.</li>
        <li><b>Kinh tế ngầm</b>: công việc không khai báo và bất hợp pháp là sản lượng có thật mà GDP bỏ sót.</li>
        <li><b>Hàng nhập khẩu</b>: được tính trong <i>C</i>, <i>I</i> hoặc <i>G</i> khi mua, rồi bị trừ đi lần nữa trong <i>M</i>, nên sản lượng nước ngoài không bao giờ được tính vào GDP của nước ta.</li>
      </ul>
      <p>GDP đo sản lượng, không đo mức độ phúc lợi. Nó bỏ qua thời gian nghỉ ngơi, chất lượng môi trường và cách sản lượng được phân chia. Dân số đông hơn cũng làm GDP tăng, nên để so sánh mức sống, các nhà kinh tế dùng <b>GDP thực bình quân đầu người</b>: GDP thực chia cho dân số.</p>`,
    cam: { target: [ST.limits - 2.4, -1.0, 0], az: -8, el: 10, dist: 44 }, lit: 'bin', look: {}, scene: 'limits',
    fig: "Được tính hay bị bỏ sót",
  },
  {
    kicker: '2.3', title: "Ai được tính là thất nghiệp", sub: "lực lượng lao động và tỉ lệ thất nghiệp",
    body: `
      <p class="lede">Bạn chỉ bị coi là <b>thất nghiệp</b> nếu không có việc làm, sẵn sàng làm việc và đã tích cực tìm việc trong bốn tuần qua (hoặc đang bị tạm cho nghỉ việc và chờ được gọi lại).</p>
      <p>Cục Thống kê Lao động (BLS) tìm hiểu số liệu này hằng tháng từ Khảo sát Dân số Hiện hành với khoảng 60,000 hộ gia đình. Khảo sát bắt đầu từ dân số dân sự không sống trong các cơ sở tập trung, từ 16 tuổi trở lên (không tính quân nhân, người trong nhà tù hay viện dưỡng lão) và xếp mỗi người trưởng thành vào một trong ba nhóm:</p>
      <ul><li><b>có việc làm</b>: có làm bất kì công việc nào được trả công trong tuần khảo sát (dù chỉ một giờ, nên người làm bán thời gian cũng được tính), hoặc có việc nhưng tạm thời vắng mặt;</li>
      <li><b>thất nghiệp</b>: như trên;</li><li><b>ngoài lực lượng lao động</b>: tất cả những người còn lại, như học sinh, sinh viên toàn thời gian, người đã nghỉ hưu và người ở nhà chăm sóc gia đình.</li></ul>
      <p><b>Lực lượng lao động</b> là số người có việc làm cộng với số người thất nghiệp. Trong một quốc gia giả định có ${P.pop * P.per} triệu người trưởng thành (mỗi số liệu là ${P.per} triệu), có ${P.emp * P.per} triệu người có việc làm và ${P.unemp * P.per} triệu người thất nghiệp:</p>
      <p>tỉ lệ thất nghiệp = số người thất nghiệp ÷ lực lượng lao động = ${P.unemp} ÷ ${B4.lf} = <b>${pc(B4.rate)}</b>; tỉ lệ tham gia lực lượng lao động = lực lượng lao động ÷ dân số trưởng thành = ${pc(B4.lfpr, 0)}.</p>
      <p>Sau đó ${P.gaveUp * P.per} triệu người thất nghiệp ngừng tìm việc vì tin rằng không còn việc làm. Những <b>lao động nản chí</b> này rời khỏi lực lượng lao động, nên tỉ lệ thất nghiệp <i>giảm</i> xuống còn ${P.unemp - P.gaveUp} ÷ ${A4.lf} = ${pc(A4.rate)}, dù không ai tìm được việc. Tỉ lệ chính thức (U-3 của BLS) cũng tính những người <b>thiếu việc làm</b>, tức người làm bán thời gian nhưng muốn làm toàn thời gian, là có việc làm; chỉ số U-6 rộng hơn tính lại họ, cùng với lao động nản chí và những lao động ít gắn bó khác.</p>`,
    cam: { target: [ST.labor, 0, -0.6], az: -4, el: 42, dist: 46 }, lit: 'unemployed', look: {}, scene: 'labor',
    fig: "Phân loại người trưởng thành",
  },
  {
    kicker: '2.3', title: "Các loại thất nghiệp", sub: "thất nghiệp tạm thời, cơ cấu, chu kì và tỉ lệ tự nhiên",
    body: `
      <p class="lede">Một mức thất nghiệp nào đó luôn tồn tại, ngay cả trong một nền kinh tế khỏe mạnh; phần còn lại tăng giảm theo chu kì kinh doanh.</p>
      <p><b>Thất nghiệp tạm thời</b>: những người đang chuyển việc hoặc mới tham gia lực lượng lao động, đang tìm một công việc phù hợp. Ví dụ một sinh viên mới tốt nghiệp đang tìm việc đầu tiên, hay một người nghỉ việc để tìm việc tốt hơn.</p>
      <p><b>Thất nghiệp cơ cấu</b>: sự không khớp giữa kĩ năng hoặc nơi ở của người lao động với các việc làm hiện có, thường xảy ra sau khi công nghệ hay thương mại làm thay đổi một ngành. Loại này kéo dài hơn, và cách khắc phục là đào tạo lại hoặc chuyển chỗ ở.</p>
      <p><b>Thất nghiệp chu kì</b>: do tổng chi tiêu giảm trong thời kì suy thoái. Khi sản lượng giảm, các doanh nghiệp cần ít lao động hơn.</p>
      <p><b>Tỉ lệ thất nghiệp tự nhiên</b> là thất nghiệp tạm thời cộng thất nghiệp cơ cấu: tỉ lệ khi thất nghiệp chu kì bằng không. Khi đó nền kinh tế ở trạng thái <b>toàn dụng lao động</b>, sản xuất ở mức sản lượng tiềm năng, dù tỉ lệ thất nghiệp không bằng không. Trong nền kinh tế giả định của hình, tỉ lệ tự nhiên là ${M.KIND.fric}% + ${M.KIND.struct}% = ${M.NATURAL.toFixed(1)}%.</p>
      <p>Trong suy thoái, tỉ lệ thực tế tăng lên trên tỉ lệ tự nhiên (thất nghiệp chu kì dương). Trong thời kì bùng nổ, tỉ lệ này giảm xuống dưới mức tự nhiên: thất nghiệp chu kì âm, vì người ta tìm được việc nhanh hơn bình thường. Bản thân tỉ lệ tự nhiên có thể thay đổi theo thời gian, cùng với nhân khẩu học, các chính sách như bảo hiểm thất nghiệp, và mức độ khớp giữa người lao động với việc làm.</p>`,
    cam: { target: [ST.types - 1.0, 0.2, 0], az: -6, el: 6, dist: 46 }, lit: 'cyclical', look: {}, scene: 'types',
    fig: "Thất nghiệp qua một chu kì",
  },
  {
    kicker: '2.4', title: "Chỉ số giá tiêu dùng", sub: "định giá một rổ hàng hóa cố định",
    body: `
      <p class="lede"><b>Chỉ số giá</b> đo chi phí của một <b>rổ hàng hóa</b> cố định gồm hàng hóa và dịch vụ trong một năm nhất định, so với chi phí của nó trong <b>năm gốc</b>.</p>
      <div class="eq">chỉ số giá = chi phí của rổ hàng năm nay ÷ chi phí năm gốc × 100</div>
      <p>Chỉ số của năm gốc bằng 100 theo định nghĩa. Rổ hàng hằng tháng của một hộ gia đình giả định, được tính giá trong ba năm:</p>
      ${basketTable}
      <p>Chỉ số của năm 2 là ${$n(M.COST[1])} ÷ ${$n(M.COST[0])} × 100 = ${M.CPI[1].toFixed(0)}: rổ hàng đắt hơn ${pc(M.INFL[1], 0)} so với năm gốc. Chỉ số của năm 3 là ${M.CPI[2].toFixed(0)}.</p>
      <p><b>Chỉ số giá tiêu dùng</b> (CPI), do BLS công bố hằng tháng, tính giá của các hàng hóa và dịch vụ do người tiêu dùng đô thị mua, nhóm chiếm hơn 90% dân số Hoa Kỳ. Kì gốc của nó là 1982–84 = 100, và các quyền số của rổ hàng lấy từ các khảo sát chi tiêu hộ gia đình (được cập nhật hằng năm từ năm 2023).</p>
      <p><b>Chỉ số giảm phát GDP</b> (2.6) là một chỉ số khác: nó bao gồm mọi thứ trong GDP, kể cả đầu tư và chi tiêu của chính phủ, và không bao gồm hàng nhập khẩu.</p>`,
    cam: { target: [ST.cpi - 1.4, 0, 0], az: -6, el: 6, dist: 38 }, lit: 'year3', look: {}, scene: 'cpi',
    fig: "Một rổ hàng, ba năm",
  },
  {
    kicker: '2.4', title: "Đo lường lạm phát", sub: "tỉ lệ lạm phát, tiền lương thực và những sai lệch của CPI",
    body: `
      <p class="lede"><b>Tỉ lệ lạm phát</b> là phần trăm thay đổi của một chỉ số giá từ kì này sang kì tiếp theo.</p>
      <div class="eq">tỉ lệ lạm phát = (chỉ số năm nay − chỉ số năm trước) ÷ chỉ số năm trước × 100</div>
      <p>Từ năm 2 sang năm 3: (${M.CPI[2].toFixed(0)} − ${M.CPI[1].toFixed(0)}) ÷ ${M.CPI[1].toFixed(0)} × 100 = ${pc(M.INFL[2], 2)}. Không phải 4%: mức thay đổi được chia cho chỉ số của năm trước đó, không phải của năm gốc. <b>Giảm phát</b> là mức giá chung giảm (lạm phát âm); <b>giảm lạm phát</b> là lạm phát chậm lại nhưng vẫn dương.</p>
      <p>Chỉ số giá biến đô la <b>danh nghĩa</b> thành đô la <b>thực</b> (đô la có sức mua của năm gốc): giá trị thực = giá trị danh nghĩa ÷ chỉ số giá × 100. Một công nhân kiếm được $${$n(M.WAGE.y1)} ở năm 1 và $${$n(M.WAGE.y3)} ở năm 3 được tăng lương ${pc(M.WAGE.y3 / M.WAGE.y1 - 1)}, nhưng tính theo đô la năm 1 thì lương năm 3 là ${$n(M.WAGE.y3)} ÷ ${M.CPI[2].toFixed(0)} × 100 = $${$n(M.REAL_WAGE)}: <b>tiền lương thực</b> bị cắt giảm.</p>
      <p>CPI có xu hướng <b>thổi phồng</b> mức tăng của chi phí sinh hoạt:</p>
      <ul><li><b>sai lệch do thay thế</b>: một rổ hàng cố định bỏ qua việc người ta mua ít hơn những thứ trở nên đắt hơn;</li>
      <li><b>thay đổi về chất lượng</b>: một phần của mức giá cao hơn có thể mua được sản phẩm tốt hơn;</li>
      <li><b>hàng hóa mới</b>: sản phẩm mới chỉ vào rổ hàng sau một thời gian chậm trễ.</li></ul>
      <p>BLS xử lý từng vấn đề này, ví dụ từ năm 1999 dùng một công thức cho phép thay thế trong cùng nhóm mặt hàng (chẳng hạn giữa các loại táo).</p>`,
    cam: { target: [ST.cpi + 0.4, 0.2, 0], az: 8, el: 8, dist: 32 }, lit: 'baseline', look: {}, scene: 'cpi',
    fig: "Từ năm 2 đến năm 3",
  },
  {
    kicker: '2.5', title: "Chi phí của lạm phát", sub: "ai được lợi và ai bị thiệt",
    body: `
      <p class="lede">Lạm phát mà mọi người kì vọng có thể được đưa vào các hợp đồng; lạm phát <b>không lường trước</b> chuyển sức mua từ một số người sang những người khác.</p>
      <p><b>Lãi suất thực</b> là phần sức mua mà một khoản vay mang lại: <b>lãi suất thực = lãi suất danh nghĩa − lạm phát</b>. Một ngân hàng cho vay $${$n(L.amt)} với lãi suất danh nghĩa ${L.i}%, cả hai bên đều kì vọng lạm phát ${L.pe}%, nên lãi suất thực là ${M.EXP_REAL}%.</p>
      <p>Nếu lạm phát thực tế là ${L.hi}%, lãi suất thực là ${sgn(M.realRate(L.hi))}%: số tiền $${$n(L.amt * (1 + L.i / 100))} được trả lại chỉ mua được $${$n(M.repaidReal(L.hi))} hàng hóa tính theo giá hôm nay. <b>Người vay được lợi</b> và <b>người cho vay bị thiệt</b>. Nếu lạm phát là ${L.lo}%, người cho vay được lợi. Hình cho lạm phát thực tế chạy từ ${L.lo}% đến ${L.hi}%.</p>
      <p>Vì vậy lạm phát không lường trước <b>gây hại</b> cho người cho vay, người gửi tiết kiệm, và những người có thu nhập hoặc tiền lương cố định, và <b>có lợi</b> cho người đi vay và những người có thu nhập tăng theo giá cả. <b>Giảm phát</b> không lường trước thì ngược lại, làm tăng gánh nặng thực của các khoản nợ. Các khoản trợ cấp an sinh xã hội và một số trái phiếu được điều chỉnh theo một chỉ số giá để chống lại điều này.</p>
      <p>Ngay cả lạm phát được dự đoán trước cũng có chi phí: <b>chi phí thực đơn</b> (việc thay đổi giá), <b>chi phí mòn giày</b> (công sức bỏ ra để giữ ít tiền mặt hơn), và <b>chi phí đơn vị hạch toán</b> (tiền trở thành thước đo kém tin cậy hơn, làm méo mó các hợp đồng và thuế).</p>`,
    cam: { target: [ST.costs - 1.4, 0.4, 0], az: -6, el: 6, dist: 46 }, lit: 'seesaw', look: {}, scene: 'costs',
    fig: "Một khoản vay và lạm phát",
  },
  {
    kicker: '2.6', title: "GDP thực và GDP danh nghĩa", sub: "loại bỏ phần tăng của giá cả",
    body: `      <p class="lede"><b>GDP danh nghĩa</b> tính giá trị sản lượng theo giá của chính năm sản xuất ra nó; <b>GDP thực</b> tính theo giá của một năm cơ sở, nên chỉ thay đổi khi sản lượng thay đổi.</p>
      <p><b>Chỉ số giảm phát GDP</b> là chỉ số giá liên kết hai đại lượng này:</p>
      <div class="eq">Chỉ số giảm phát GDP = GDP danh nghĩa ÷ GDP thực × 100 &emsp; nên &emsp; GDP thực = GDP danh nghĩa ÷ chỉ số giảm phát × 100</div>
      <p>Một nền kinh tế giả định, năm cơ sở là ${M.BASE + 1} (tỉ $):</p>
      ${gdpTable}
      <p>Ở năm cơ sở, chỉ số giảm phát bằng 100 và GDP thực bằng GDP danh nghĩa. Trước đó, giá thấp hơn nên GDP thực <i>lớn hơn</i> GDP danh nghĩa; sau đó thì nhỏ hơn.</p>
      <p>Từ năm 3 sang năm 4, GDP danh nghĩa tăng ${pc(G4)}, nhưng GDP thực lại <i>giảm</i> ${pc(-R4)}: toàn bộ mức tăng là do giá cao hơn. Tăng trưởng được đo bằng GDP thực: tốc độ tăng trưởng của GDP thực = (năm nay − năm trước) ÷ năm trước. Tỉ lệ lạm phát tính theo chỉ số giảm phát ở năm 4 là ${pc(M.DEFL[3] / M.DEFL[2] - 1)}.</p>
      <p>Chia cho dân số, GDP thực bình quân đầu người tăng từ $${$n(PCAP[0])} lên $${$n(PCAP[4])} mỗi người trong năm năm.</p>`,
    cam: { target: [ST.real - 0.2, 0.2, 0], az: -5, el: 5, dist: 40 }, lit: 'realgdp', look: {}, scene: 'real',
    fig: "GDP danh nghĩa và GDP thực",
  },
  {
    kicker: '2.7', title: "Chu kì kinh doanh", sub: "mở rộng, đỉnh, suy thoái, đáy",
    body: `      <p class="lede">GDP thực không tăng đều đặn. Nó lên xuống quanh một xu hướng dài hạn, là <b>sản lượng tiềm năng</b>: lượng mà nền kinh tế sản xuất ra khi đạt toàn dụng lao động.</p>
      <p><b>Chu kì kinh doanh</b> có bốn giai đoạn:</p>
      <ul><li><b>mở rộng</b>: GDP thực tăng, thất nghiệp giảm;</li>
      <li><b>đỉnh</b>: điểm cao nhất, nơi giai đoạn mở rộng kết thúc;</li>
      <li><b>suy thoái</b> (thu hẹp): GDP thực giảm, thất nghiệp tăng;</li>
      <li><b>đáy</b>: điểm thấp nhất, nơi phục hồi bắt đầu.</li></ul>
      <p>Một quy tắc kinh nghiệm phổ biến coi hai quý liên tiếp GDP thực giảm là suy thoái. Tuy nhiên, thời điểm chính thức của Hoa Kỳ do Cục Nghiên cứu Kinh tế Quốc gia (NBER) xác định. Cơ quan này định nghĩa suy thoái là “sự suy giảm đáng kể của hoạt động kinh tế lan rộng trong toàn nền kinh tế” kéo dài hơn vài tháng, và xem xét cả việc làm, thu nhập và chi tiêu chứ không chỉ GDP. NBER xác định cuộc suy thoái 2007–09 kéo dài từ tháng 12 năm 2007 đến tháng 6 năm 2009 (18 tháng) và cuộc suy thoái do COVID-19 từ tháng 2 đến tháng 4 năm 2020 (hai tháng).</p>
      <p>Trong nền kinh tế giả định của hình, sản lượng tiềm năng tăng ${M.CY.trend} mỗi năm; sản lượng thực tế dao động quanh mức đó. Các thời kỳ suy thoái (tô bóng) ngắn hơn các thời kỳ mở rộng, như ở Hoa Kỳ kể từ sau Chiến tranh thế giới thứ hai.</p>`,
    cam: { target: [ST.cycle - 0.3, -0.4, 0], az: -5, el: 5, dist: 46 }, lit: 'actual', look: {}, scene: 'cycle',
    fig: "GDP thực quanh xu hướng của nó",
  },
  {
    kicker: '2.7', title: "Chênh lệch sản lượng và thất nghiệp", sub: "dưới mức tiềm năng, trên mức tiềm năng",
    body: `      <p class="lede"><b>Chênh lệch sản lượng</b> là GDP thực tế trừ sản lượng tiềm năng. Dấu của nó cho biết nền kinh tế đang ở đâu trong chu kì.</p>
      <p><b>Chênh lệch âm (suy thoái)</b>: sản lượng thấp hơn tiềm năng, màu đỏ trong hình. Nguồn lực bị bỏ không: thất nghiệp chu kì dương và tỉ lệ thất nghiệp cao hơn tỉ lệ tự nhiên. Tại đáy ở đây, chênh lệch là −${pc(-gapAtTrough / 100)} so với tiềm năng và thất nghiệp là ${d1(uAtTrough)}%.</p>
      <p><b>Chênh lệch dương (lạm phát)</b>: sản lượng cao hơn tiềm năng, màu xanh. Người lao động và nhà máy bị sử dụng căng hơn mức có thể duy trì; thất nghiệp thấp hơn tỉ lệ tự nhiên (${d1(uAtPeak)}% tại đỉnh ở đây, với chênh lệch +${pc(gapAtPeak / 100)}), và giá có xu hướng tăng nhanh hơn.</p>
      <p>Ở trạng thái toàn dụng lao động, chênh lệch bằng không và thất nghiệp bằng tỉ lệ tự nhiên. Trong hình, mỗi điểm phần trăm chênh lệch làm thất nghiệp thay đổi ${1 / M.OKUN} điểm theo chiều ngược lại, một quy tắc kinh nghiệm gần đúng gọi là định luật Okun.</p>
      <p>Trên đường giới hạn khả năng sản xuất, nền kinh tế có chênh lệch suy thoái nằm <b>bên trong</b> đường đó: nó có thể sản xuất nhiều hơn cả hai loại hàng hóa với những gì đang có. Tăng trưởng sản lượng tiềm năng, nhờ thêm nguồn lực hoặc công nghệ tốt hơn, dịch chuyển đường này ra ngoài (Chương 1).</p>`,
    cam: { target: [ST.cycle - 0.3, -1.6, 0], az: 5, el: 5, dist: 42 }, lit: 'unemp', look: {}, scene: 'cycle',
    fig: "Chênh lệch sản lượng và thất nghiệp",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const flowU = s => M.U(s, 'flow');
const lab = s => { const u = M.U(s, 'labor'); return u > M.LAB.quit[1] && u < M.LAB.back[0] ? A4 : B4; };
const tyNow = s => M.tyT(M.U(s, 'types'));
const piNow = s => M.piAt(M.U(s, 'costs'));
const cyNow = s => M.cyT(M.U(s, 'cycle'));
const item = s => { const u = M.U(s, 'limits'), k = Math.min(Math.floor(u / (0.9 / M.ITEMS.length)), M.ITEMS.length - 1); return M.ITEMS[k]; };
export const PLATES = {
  households: { text: "Các hộ gia đình sở hữu các yếu tố sản xuất (lao động, đất đai, vốn, năng lực kinh doanh). Họ bán dịch vụ của chúng trên thị trường yếu tố sản xuất và chi tiêu thu nhập trên thị trường sản phẩm.", facts: () => [["chi tiêu (C)", `$${E.C} tỉ`], ["thu nhập nhận được", `$${M.INC_SUM} tỉ`]] },
  firms: { text: "Các doanh nghiệp thuê các yếu tố sản xuất trên thị trường yếu tố sản xuất và bán những gì họ làm ra trên thị trường sản phẩm. Doanh thu của họ được trả dưới dạng tiền lương, tiền thuê, tiền lãi và lợi nhuận.", facts: () => [["doanh thu từ bán hàng hóa cuối cùng", `$${M.GDP} tỉ`]] },
  product: { text: "Thị trường sản phẩm: hàng hóa và dịch vụ bán cho các hộ gia đình, doanh nghiệp (đầu tư), chính phủ và người nước ngoài.", facts: () => [["C + I + G + Xn", `$${M.GDP} tỉ`]] },
  factor: { text: "Thị trường yếu tố sản xuất (nguồn lực): lao động nhận tiền lương, đất đai nhận tiền thuê, vốn nhận tiền lãi, năng lực kinh doanh nhận lợi nhuận.", facts: () => M.INCOME.slice(0, 4).map(r => [r[1], `$${r[2]} tỉ`]) },
  money: { text: "Dòng tiền, theo chiều kim đồng hồ: chi tiêu → doanh thu của doanh nghiệp → thanh toán cho các yếu tố sản xuất → thu nhập của hộ gia đình → lại chi tiêu.", facts: s => [["chi tiêu từ đầu năm đến nay", `$${$n(flowU(s) * M.GDP)} tỉ`], ["trong cả năm", `$${M.GDP} tỉ`]] },
  real: { text: "Dòng hiện vật, theo chiều ngược lại: hàng hóa và dịch vụ đi từ doanh nghiệp đến hộ gia đình; lao động, đất đai và vốn đi từ hộ gia đình đến doanh nghiệp.", facts: () => [["GDP, giá trị của sản lượng cuối cùng", `$${M.GDP} tỉ`]] },
  gov: { text: "Chính phủ thu thuế, mua hàng hóa và dịch vụ (G, một phần của GDP) và chi trả các khoản chuyển giao (không thuộc GDP: không có gì được mua).", facts: () => [['G', `$${E.G} tỉ`], ['taxes', `$${M.TAX} tỉ`], ['transfers', `$${M.TRANSFER} tỉ`]] },
  world: { text: "Phần còn lại của thế giới: xuất khẩu là chi tiêu của người nước ngoài cho sản lượng của ta; nhập khẩu là chi tiêu của ta cho sản lượng của họ.", facts: () => [["xuất khẩu X", `$${E.X} tỉ`], ["nhập khẩu M", `$${E.M} tỉ`], ["xuất khẩu ròng", `$${M.XN} tỉ`]] },
  chain: { text: "Giá bán của từng doanh nghiệp: màu xám là phần mua từ công đoạn trước (hàng hóa trung gian); màu đỏ là giá trị gia tăng của nó.", facts: () => M.CHAIN.map((c, i) => [`${c[0]} (${c[1]})`, `bán $${c[2]}, tạo thêm $${M.VA[i]}`]) },
  vastack: { text: "Các khối màu đỏ xếp chồng lên nhau: giá trị gia tăng ở mọi công đoạn cộng lại bằng giá của hàng hóa cuối cùng. Cộng tất cả doanh số sẽ tính lúa mì ba lần.", facts: () => [["giá trị gia tăng", `${M.VA.join(' + ')} = $${M.CHAIN[2][2]}`], ["toàn bộ doanh số (tính trùng)", `$${M.ALL_SALES}`]] },
  spend: { text: "Phương pháp chi tiêu: GDP = C + I + G + (X − M).", facts: () => [...M.SPEND.map(r => [`${r[0]} ${r[1]}`, `$${r[2]} tỉ`]), ['GDP', `$${M.GDP} tỉ`]] },
  income: { text: "Phương pháp thu nhập: những gì chi tiêu chi trả, cộng với khấu hao và thuế đánh vào sản xuất.", facts: () => [...M.INCOME.map(r => [r[1], `$${r[2]} tỉ`]), ['total', `$${M.INC_SUM} tỉ`]] },
  belt: { text: "Các giao dịch trong năm, từng giao dịch một. GDP chỉ tính một giao dịch nếu nó mua một hàng hóa hoặc dịch vụ cuối cùng mới, được sản xuất trong nước trong năm nay.", facts: s => [['now', item(s)[0]], ['verdict', item(s)[1] ? 'counted' : "không được tính"]] },
  bin: { text: "Được tính vào GDP: hàng hóa và dịch vụ cuối cùng mới theo giá thị trường, do bất kỳ ai mua: hộ gia đình (C), doanh nghiệp (I), chính phủ (G), người nước ngoài (X).", facts: () => M.ITEMS.filter(i => i[1]).map(i => [i[0], i[2]]) },
  left: { text: "Bị loại khỏi GDP, mỗi thứ có một lí do.", facts: () => M.ITEMS.filter(i => !i[1]).map(i => [i[0], i[2]]) },
  adults: { text: "Dân số dân sự không sống trong các cơ sở tập trung từ 16 tuổi trở lên: những người mà cuộc khảo sát phân loại. Mỗi hình biểu thị 2 triệu người (giả định).", facts: () => [['adults', `${P.pop * P.per} million`]] },
  nilf: { text: "Không thuộc lực lượng lao động: không có việc làm và không tìm việc. Gồm học sinh, sinh viên, người đã nghỉ hưu, người nội trợ và người lao động nản lòng.", facts: s => [['people', `${(P.pop - lab(s).lf) * P.per} million`]] },
  employed: { text: "Có việc làm: đã làm việc ít nhất một giờ có lương trong tuần khảo sát, hoặc có việc làm nhưng tạm thời vắng mặt. Người làm bán thời gian được tính là có việc làm.", facts: () => [['people', `${P.emp * P.per} million`]] },
  unemployed: { text: "Thất nghiệp: không có việc làm, sẵn sàng làm việc và đã tích cực tìm việc trong bốn tuần qua (hoặc đang tạm thời bị cho nghỉ việc). Không bắt buộc phải nhận trợ cấp thất nghiệp.", facts: s => { const l = lab(s); return [['unemployed', `${l.lf - P.emp} of ${l.lf}`], ["tỉ lệ thất nghiệp", pc(l.rate)], ["tỉ lệ tham gia lực lượng lao động", pc(l.lfpr, 0)]]; } },
  kinds: { text: "Thất nghiệp tạm thời (màu đậm): đang chuyển việc, đang tìm kiếm. Thất nghiệp cơ cấu (màu nhạt): kĩ năng hoặc địa điểm không phù hợp với công việc. Cộng lại là tỉ lệ thất nghiệp tự nhiên.", facts: () => [['frictional', `${M.KIND.fric}%`], ['structural', `${M.KIND.struct}%`]] },
  natural: { text: "Tỉ lệ thất nghiệp tự nhiên: thất nghiệp tạm thời + thất nghiệp cơ cấu, là tỉ lệ tại mức toàn dụng lao động và sản lượng tiềm năng.", facts: () => [["tỉ lệ tự nhiên", `${M.NATURAL.toFixed(1)}%`]] },
  cyclical: { text: "Thất nghiệp chu kì: tỉ lệ thực tế trừ tỉ lệ tự nhiên. Dương trong thời kì suy thoái (màu đỏ), âm trong thời kì bùng nổ (màu xanh).", facts: s => { const t = tyNow(s); return [['year', t.toFixed(1)], ["tỉ lệ thất nghiệp", `${M.urate(t).toFixed(1)}%`], ['cyclical', `${sgn(M.cyc(t), 1)} points`]]; } },
  stack: { text: "Tỉ lệ hiện tại, dưới dạng cột chồng: thất nghiệp tạm thời + cơ cấu + chu kì. Khi thất nghiệp chu kì âm, nó bị cắt bớt ở phần trên cùng (màu xanh).", facts: s => { const t = tyNow(s); return [['frictional', `${M.KIND.fric}%`], ['structural', `${M.KIND.struct}%`], ['cyclical', `${sgn(M.cyc(t), 1)}%`], ['total', `${M.urate(t).toFixed(1)}%`]]; } },
  base: { text: "Giỏ hàng theo giá năm cơ sở (màu xanh). Chi phí của nó là thước đo: chỉ số bằng 100.", facts: () => [...M.BASKET.map(b => [b[0], `$${$n(b[1][0])}`]), ['cost', `$${$n(M.COST[0])}`]] },
  year2: { text: "Cùng rổ hàng đó theo giá năm 2.", facts: () => [['cost', `$${$n(M.COST[1])}`], ['CPI', `${$n(M.COST[1])} ÷ ${$n(M.COST[0])} × 100 = ${M.CPI[1].toFixed(0)}`], ["lạm phát so với năm 1", pc(M.INFL[1])]] },
  year3: { text: "Cùng giỏ hàng đó theo giá năm 3. Xăng rẻ đi; nhưng cả giỏ hàng nói chung thì không.", facts: () => [['cost', `$${$n(M.COST[2])}`], ['CPI', M.CPI[2].toFixed(0)], ["lạm phát so với năm 2", pc(M.INFL[2], 2)]] },
  baseline: { text: "Chi phí năm cơ sở được kéo ngang qua: chỉ số của mỗi năm là chi phí của năm đó chia cho chi phí này, × 100.", facts: () => [["chi phí theo năm gốc", `$${$n(M.COST[0])}`], ['index', '100']] },
  rline: { text: "Lãi suất thực của khoản vay: lãi suất danh nghĩa trừ lạm phát thực tế. Mỗi điểm lạm phát làm giảm một điểm.", facts: s => { const p = piNow(s); return [["lạm phát thực tế", `${p.toFixed(1)}%`], ["lãi suất thực", `${sgn(M.realRate(p), 1)}%`], ["khoản hoàn trả, tính theo giá trị đô la hiện nay", `$${$n(M.repaidReal(p))}`]]; } },
  zones: { text: "Lãi suất thực kì vọng là đường ngang. Lạm phát cao hơn mức kì vọng 2% làm lãi suất thực thấp hơn mức đó (người vay có lợi, màu đỏ); thấp hơn 2% thì cao hơn (người cho vay có lợi, màu xanh).", facts: () => [["lãi suất thực kì vọng", `${M.EXP_REAL}%`]] },
  seesaw: { text: "Người cho vay (xanh) và người vay (đỏ): ai có lợi từ bất ngờ về lạm phát thì đi lên.", facts: s => { const p = piNow(s); return [["lạm phát thực tế − lạm phát kì vọng", `${sgn(p - L.pe, 1)} points`], ['gains', Math.abs(p - L.pe) < 0.05 ? 'neither' : p > L.pe ? 'borrower' : 'lender']]; } },
  nominal: { text: "GDP danh nghĩa: sản lượng của mỗi năm theo giá của năm đó. Nó tăng cùng với sản lượng và giá cả.", facts: () => M.YEARS.map((y, i) => [`year ${y}`, `$${d1(M.NOM[i])} tỉ`]) },
  realgdp: { text: "GDP thực: GDP danh nghĩa ÷ chỉ số giảm phát × 100, sản lượng của mỗi năm theo giá năm cơ sở.", facts: () => M.YEARS.map((y, i) => [`year ${y}`, `$${M.REAL[i]} tỉ (chỉ số giảm phát ${M.DEFL[i]})`]) },
  baseyear: { text: "Năm cơ sở: chỉ số giảm phát bằng 100, nên GDP danh nghĩa và GDP thực bằng nhau.", facts: () => [["năm gốc", `${M.BASE + 1}`], ['GDP', `$${M.REAL[M.BASE]} tỉ`]] },
  potential: { text: "Sản lượng tiềm năng: GDP thực khi thất nghiệp ở mức tự nhiên. Nó tăng cùng với nguồn lực và công nghệ.", facts: s => [['now', d1(M.potential(cyNow(s)))]] },
  actual: { text: "GDP thực tế, dao động quanh xu hướng của nó: mở rộng đến đỉnh, suy thoái đến đáy, rồi lại mở rộng.", facts: s => { const t = cyNow(s); return [['year', t.toFixed(1)], ["GDP thực", d1(M.actual(t))], ['phase', M.phaseAt(t)]]; } },
  gaps: { text: "Chênh lệch sản lượng = thực tế − tiềm năng. Màu đỏ, âm: chênh lệch suy thoái. Màu xanh, dương: chênh lệch lạm phát.", facts: s => { const t = cyNow(s); return [['gap', `${M.gapPct(t) < 0 ? '−' : '+'}${Math.abs(M.gapPct(t)).toFixed(1)}% so với tiềm năng`]]; } },
  recessions: { text: "Mỗi cuộc suy thoái kéo dài từ một đỉnh đến đáy kế tiếp.", facts: () => [['peak', `year ${M.PEAK.t.toFixed(1)}`], ['trough', `year ${M.TROUGH.t.toFixed(1)}`]] },
  unemp: { text: "Thất nghiệp biến động ngược với sản lượng: cao hơn tỉ lệ tự nhiên (đường màu xám) khi sản lượng thấp hơn tiềm năng, thấp hơn khi sản lượng cao hơn.", facts: s => { const t = cyNow(s); return [['unemployment', `${M.ucyc(t).toFixed(1)}%`], ["tỉ lệ tự nhiên", `${M.NATURAL.toFixed(1)}%`]]; } },
};
