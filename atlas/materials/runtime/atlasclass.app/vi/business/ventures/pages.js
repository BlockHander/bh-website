// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js. Kestrel Bottles and every other business, town, survey and score here are
// hypothetical, made up to teach with.
import * as M from './model.js';
import { ST } from './world.js';

const $ = M.usd, pc = v => `${Math.round(100 * v)}%`, sgn = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const K = M.CO;
const scoreTable = tbl(['factor', M.TOWNS[0], M.TOWNS[1]], [...M.SCORES.map(r => [r.f, `${sgn(r.a)} (${r.why[0]})`, `${sgn(r.b)} (${r.why[1]})`]), ["<b>tổng</b>", `<b>${sgn(M.TOTAL[0])}</b>`, `<b>${sgn(M.TOTAL[1])}</b>`]]);
const orgTable = tbl(['', 'revenue', 'costs', "lợi nhuận hoặc thặng dư"], M.ORGS.map((o, i) => [`<b>${o.k}</b>`, $(o.rev), $(o.cost), $(M.PROFIT[i])]));
const ethicsTable = tbl(['stakeholder', ...M.OPTIONS.map((o, i) => (i ? "lặng lẽ bán" : 'recall'))], [...M.STAKE.map((k, i) => [`${k.k} (${k.in ? 'internal' : 'external'})`, ...M.OPTIONS.map(o => sgn(o.v[i]))]), ["<b>tổng</b>", ...M.NET.map(v => `<b>${sgn(v)}</b>`)]]);
const formTable = tbl(['', "ai quyết định", "chủ sở hữu chịu trách nhiệm cá nhân?", "khả năng tiếp cận nguồn vốn"], M.FORMS.map(f => [`<b>${f.k}</b>`, f.control, f.shield ? 'no' : 'yes', f.funding >= 5 ? 'greatest' : 'limited']));
const supplierTable = tbl(['', "giá mỗi chiếc nắp", "tỷ lệ lỗi", "thời gian chờ giao hàng", "rủi ro chính"], M.SUPPLIERS.map(s => [`<b>${s.k}</b>`, $(s.cost), `${s.defect}%`, `${s.lead} days`, s.risk]));
const makeTable = tbl(['', "bình mỗi ngày", "một tháng", "chi phí mỗi chiếc bình"], M.MAKE.map(m => [`<b>${m.k}</b>`, m.per.toLocaleString('en-US'), (m.per * M.DAYS).toLocaleString('en-US'), $(m.cost)]));
const SB = M.SCALE.before, SA = M.SCALE.after;

export const PAGES = [
  {
    kicker: "Chương 1", title: "Doanh nghiệp, cạnh tranh và những ý tưởng mới", sub: "từ một vấn đề đến một doanh nghiệp",
    body: `
      <p class="lede">Mọi doanh nghiệp, từ một cửa hàng trong xóm đến một tập đoàn toàn cầu, đều bắt đầu từ một ý tưởng và chỉ tồn tại nhờ bán những sản phẩm giải quyết vấn đề của khách hàng, đáp ứng nhu cầu hoặc thỏa mãn mong muốn của họ.</p>
      <p>Chương này theo dõi con đường đó: doanh nghiệp là gì và tạo ra giá trị như thế nào; thị trường vận hành ra sao và các doanh nghiệp cạnh tranh trong đó như thế nào; các lực lượng bên ngoài khiến một thị trường hấp dẫn hay rủi ro; ý tưởng mới đến từ đâu và được kiểm chứng ra sao; tầm nhìn, mục tiêu và đạo đức định hướng các quyết định; một doanh nghiệp được tổ chức như thế nào; và nó làm ra rồi giao sản phẩm của mình ra sao.</p>
      <p><b>Business Canvas Project</b> của khóa học, được xây dựng xuyên suốt Unit 1–4, yêu cầu bạn phát triển ý tưởng sản phẩm của riêng mình qua sáu thành phần: ${M.CANVAS.slice(0, -1).join(', ').toLowerCase()} và ${M.CANVAS.at(-1).toLowerCase()}. Hình lần lượt thả bảy sản phẩm bàn giao của Đơn vị 1 xuống canvas. Vào ngày thi, câu hỏi tự luận đầu tiên yêu cầu bạn giới thiệu sản phẩm đó và bảo vệ nó bằng bằng chứng của chính mình.</p>
      <p>Một ví dụ xuyên suốt chương: <b>${K}</b>, một công ty khởi nghiệp giả định làm ra chiếc bình nước cách nhiệt, không rò rỉ cho học sinh.</p>`,
    cam: { target: [ST.canvas, 0, 0.8], az: 0, el: 58, dist: 60 }, lit: 'cards', look: {}, scene: 'canvas',
    fig: "Business Canvas, Đơn vị 1",
  },
  {
    kicker: '1.1', title: "Doanh nghiệp là gì?", sub: "khách hàng, người tiêu dùng và sự phù hợp giữa vấn đề và giải pháp",
    body: `
      <p class="lede">Một <b>doanh nghiệp</b> là một tổ chức sản xuất và phân phối <b>sản phẩm</b>: hàng hóa, dịch vụ, hoặc cả hai. Nó có thể có quy mô bất kỳ, đo bằng phạm vi địa lý, số nhân viên hoặc doanh thu, và có thể phục vụ khách hàng trực tiếp hoặc trực tuyến.</p>
      <p>Một <b>khách hàng</b> là một cá nhân hoặc doanh nghiệp mua hàng hóa hay dịch vụ. Một <b>người tiêu dùng</b> là cá nhân sử dụng nó, dù có mua hay không. Trong hình, ${M.BUYER.customer} mua một chiếc bình ${K} và ${M.BUYER.consumer} mang nó đến trường: phụ huynh là khách hàng, đứa trẻ là người tiêu dùng.</p>
      <p>Doanh nghiệp tìm kiếm các vấn đề, nhu cầu và mong muốn của khách hàng, gọi là <b>cơ hội thị trường</b>, và phát triển hàng hóa, dịch vụ để giải quyết chúng. Một sản phẩm đáp ứng được cơ hội đạt được <b>sự phù hợp giữa vấn đề và giải pháp</b>.</p>
      <p>Không doanh nghiệp nào thỏa mãn được mọi khách hàng tiềm năng. Nó phải chọn tập trung vào những vấn đề, nhu cầu và mong muốn nào, và phục vụ những khách hàng nào. ${K} cân nhắc ba nhóm:</p>
      <ul>${M.GROUPS.map(g => `<li><b>${g.k}</b>: ${g.need}${g.served ? " (nhóm nó chọn)" : ''};</li>`).join('')}</ul>
      <p>Nó chọn nhóm đầu tiên, nhóm có vấn đề được nắp chống rò rỉ của nó giải quyết, và để các nhóm khác cho đối thủ.</p>`,
    cam: { target: [ST.fit - 0.4, 1.2, 0.6], az: 0, el: 20, dist: 82 }, lit: 'target', look: {}, scene: 'fit',
    fig: "Chọn phục vụ ai",
  },
  {
    kicker: '1.1', title: "Tạo ra giá trị và thu về giá trị", sub: "giá trị, giá và chi phí",
    body: `
      <p class="lede"><b>Giá trị</b> là giá trị hay lợi ích của một sản phẩm đối với khách hàng. Tạo ra nó và thu về nó là hai việc khác nhau.</p>
      <p><b>Tạo ra giá trị</b> xảy ra khi doanh nghiệp cung cấp một sản phẩm đáp ứng các vấn đề, nhu cầu và mong muốn của khách hàng. Một học sinh có sách vở khô ráo nhận được thứ đáng để trả tiền.</p>
      <p><b>Thu về giá trị</b> xảy ra khi doanh nghiệp có thể tính khách hàng giá cao hơn chi phí sản xuất ra sản phẩm. Hình xếp chồng một chiếc bình ${K} (số liệu giả định):</p>
      <ul>
        <li>chi phí sản xuất ${$(M.VAL.cost)} (màu xám);</li>
        <li>nó được bán với giá ${$(M.VAL.price)}, nên doanh nghiệp thu về ${$(M.VAL.price)} − ${$(M.VAL.cost)} = <b>${$(M.CAPTURE)}</b> mỗi chiếc bình (màu đỏ);</li>
        <li>một khách hàng điển hình đánh giá nó đáng giá ${$(M.VAL.worth)}, nên khách hàng giữ lại ${$(M.VAL.worth)} − ${$(M.VAL.price)} = ${$(M.KEEP)} giá trị trên giá bán (màu xanh).</li>
      </ul>
      <p>Một doanh nghiệp có thể tạo ra giá trị mà không thu về được: một sản phẩm khách hàng yêu thích nhưng tốn nhiều chi phí làm ra hơn mức họ chịu trả thì tạo ra giá trị nhưng không thu về gì. Tăng giá thì thu về nhiều hơn, nhưng chỉ khi khách hàng vẫn đánh giá sản phẩm đáng giá hơn số tiền họ bỏ ra.</p>`,
    cam: { target: [ST.value + 1.6, 4.4, 0], az: -8, el: 8, dist: 40 }, lit: 'capture', look: {}, scene: 'value',
    fig: "Giá trị của một chiếc bình",
  },
  {
    kicker: '1.2', title: "Thị trường và giá thị trường", sub: "người mua và người bán trong trao đổi tự nguyện",
    body: `
      <p class="lede">Doanh nghiệp hoạt động trong các <b>thị trường</b>, có thể là địa phương, khu vực hoặc toàn cầu. Thị trường là bất kỳ không gian vật lý hay ảo nào nơi các doanh nghiệp (người bán) tương tác với khách hàng của họ (người mua).</p>
      <p>Trao đổi trong thị trường là <b>tự nguyện</b>: không ai buộc phải mua hay bán. Mỗi giao dịch tạo ra <b>doanh thu</b> cho người bán và tạo ra giá trị cho người mua, người nhận được sản phẩm họ cần hoặc muốn.</p>
      <p>Người bán tìm giá cao hơn để có lợi nhuận; người mua tìm giá thấp hơn để tiết kiệm. Trong một <b>thị trường cạnh tranh</b>, hai áp lực này gặp nhau và có xu hướng thiết lập một <b>giá thị trường hiện hành</b>.</p>
      <p>Hình là một chợ nông sản giả định bán từng hộp dâu tây (một pint). Người bán mở giá ${M.ASKS.map(a => $(a)).join(', ')}; người mua mở giá đề nghị ${M.OFFERS.map(a => $(a)).join(', ')}. Người bán chào giá cao hơn hẳn những người khác thì không bán được gì, và người mua đề nghị giá thấp hơn hẳn thì không mua được gì, nên giá chào giảm và giá đề nghị tăng cho đến khi giao dịch diễn ra ở khoảng <b>${$(M.PRICE)}</b>.</p>
      <p>Kinh tế học vẽ sự gặp gỡ này thành các đường cung và cầu; vẽ các đồ thị đó nằm ngoài phạm vi kỳ thi này, vốn yêu cầu bạn giải thích sự tương tác bằng lời.</p>`,
    cam: { target: [ST.market + 0.6, 3.9, 0], az: 0, el: 8, dist: 48 }, lit: 'price', look: {}, scene: 'market',
    fig: "Một mức giá hình thành",
  },
  {
    kicker: '1.2', title: "Lợi thế cạnh tranh", sub: "các thị trường cạnh tranh đến đâu, và các công ty thắng trong đó như thế nào",
    body: `
      <p class="lede"><b>Lợi thế cạnh tranh</b> là khả năng vượt trội hơn <b>các đối thủ</b> (các doanh nghiệp khác trong cùng thị trường). Nó dẫn đến <b>thị phần</b> lớn hơn và có thể là lợi nhuận lớn hơn.</p>
      <p>Các thị trường khác nhau về mức độ cạnh tranh, tùy vào số lượng doanh nghiệp và sản phẩm đối thủ, mức độ doanh nghiệp tạo ra <b>sản phẩm khác biệt hóa</b> (có đặc điểm riêng), và mức độ dễ dàng để đối thủ chào bán sản phẩm giống hệt hoặc tương tự với giá thấp hơn. Mức độ cạnh tranh đó quyết định doanh nghiệp dùng chiến lược nào. Hình đưa một công ty mới vào bốn thị trường:</p>
      <ul>
        <li><b>Hàng hóa cơ bản.</b> Các thị trường cho nhiều nông sản và hàng hóa cơ bản khác thường cạnh tranh rất cao: lúa mì thì cũng chỉ là lúa mì. Doanh nghiệp ở đó tìm lợi thế bằng cách sản xuất hiệu quả nhất có thể, để tính mức giá thấp nhất có thể.</li>
        <li><b>Đối thủ khác biệt hóa.</b> Khi các sản phẩm khác nhau, doanh nghiệp cho khách hàng thấy sản phẩm của mình vượt trội: chất lượng cao hơn, tính năng độc đáo, dịch vụ khách hàng tốt hơn, giá thấp hơn hoặc marketing hiệu quả hơn.</li>
        <li><b>Rào cản gia nhập.</b> Doanh nghiệp có thể tạo ra hoặc củng cố những chướng ngại khiến các công ty mới khó cạnh tranh: ${M.BARRIERS.slice(0, -1).join(', ')} và ${M.BARRIERS.at(-1)}. Chẳng hạn, một bằng sáng chế hữu ích (utility patent) của Hoa Kỳ thường có hiệu lực ${M.PATENT_YEARS} năm kể từ ngày nộp đơn.</li>
        <li><b>Độc quyền.</b> Một thị trường chỉ có một doanh nghiệp sản xuất một hàng hóa hay dịch vụ độc nhất thì không có cạnh tranh. Một nhà độc quyền không phải cạnh tranh giành khách hàng, và có thể bảo vệ vị thế đó bằng cách duy trì các rào cản gia nhập của mình.</li>
      </ul>`,
    cam: { target: [ST.compete, 1.0, 1.2], az: 0, el: 32, dist: 92 }, lit: 'entrant', look: {}, scene: 'compete',
    fig: "Bốn thị trường, một công ty mới",
  },
  {
    kicker: '1.3', title: "Các yếu tố PESTEL", sub: "sáu lực lượng bên ngoài tác động lên mọi doanh nghiệp",
    body: `
      <p class="lede"><b>Các yếu tố PESTEL</b> là các lực lượng chính trị, kinh tế, xã hội, công nghệ, môi trường và pháp lý định hình bối cảnh kinh doanh và quyết định loại hình doanh nghiệp nào khả thi trong một thị trường. Hình lần lượt tác động lên ${K} bằng từng yếu tố, màu xanh là cơ hội và màu đỏ là thách thức.</p>
      <ul>
        <li><b>Chính trị</b>: các chính sách và động lực chính trị như chính sách thương mại, thuế và trợ cấp, các quy định bắt buộc, lệnh cấm và sự ổn định chính trị. Chúng khuyến khích một số hoạt động và ngăn cản các hoạt động khác: trợ cấp và quy định bắt buộc hỗ trợ một hoạt động, lệnh cấm hạn chế nó, và thuế tài trợ cho chính phủ và cũng có thể hạn chế thứ bị đánh thuế. (${cap(M.PESTEL[0].ex)}.)</li>
        <li><b>Kinh tế</b>: sự ổn định kinh tế, thu nhập hộ gia đình, lạm phát, thất nghiệp và lãi suất. Sự ổn định và hiệu quả của nền kinh tế quyết định người tiêu dùng, doanh nghiệp và chính phủ chi bao nhiêu, và vào việc gì. Hầu hết doanh nghiệp hoạt động tốt nhất trong một nền kinh tế mạnh và ổn định, nhưng một số phát đạt nhờ đáp ứng nhu cầu trong lúc kinh tế yếu, như các cửa hàng giảm giá và tiệm sửa chữa. (${cap(M.PESTEL[1].ex)}.)</li>
        <li><b>Xã hội</b>: các xu hướng trong xã hội và văn hóa, như nhân khẩu học, chuẩn mực văn hóa, xu hướng lối sống và tăng dân số. Các doanh nghiệp tiêu dùng tồn tại nhờ đáp ứng những nhu cầu và mong muốn mà các xu hướng này định hình. (${cap(M.PESTEL[2].ex)}.)</li>
        <li><b>Công nghệ</b>: khả năng truy cập internet, sản xuất tự động hóa và tốc độ đổi mới. Các hệ thống sản xuất, phân phối và giao tiếp với khách hàng phụ thuộc vào công nghệ sẵn có. (${cap(M.PESTEL[3].ex)}.)</li>
        <li><b>Môi trường</b>: địa lý, khả năng tiếp cận tài nguyên tái tạo và không tái tạo, các chính sách quản lý chất thải và quan điểm về môi trường của người tiêu dùng. Khí hậu, tài nguyên và thiên tai có thể hạn chế sản xuất và phân phối, và quan điểm của khách hàng định hình thứ họ mua. (${cap(M.PESTEL[4].ex)}.)</li>
        <li><b>Pháp lý</b>: các luật về lao động, bảo vệ người tiêu dùng, sức khỏe và an toàn, môi trường, sở hữu trí tuệ và chống độc quyền. Chúng làm thay đổi chi phí vận hành và quyết định một số hoạt động có hợp pháp hay không. (${cap(M.PESTEL[5].ex)}.)</li>
      </ul>`,
    cam: { target: [ST.pestel, 0.5, 1.0], az: 0, el: 50, dist: 50 }, lit: 'factors', look: {}, scene: 'pestel',
    fig: "Sáu lực lượng tác động lên một doanh nghiệp",
  },
  {
    kicker: '1.3', title: "Đánh giá một thị trường bằng PESTEL", sub: "sức hấp dẫn, rủi ro và nghề nghiệp",
    body: `
      <p class="lede">Một doanh nghiệp đánh giá một cơ hội thị trường bằng <b>khuôn khổ PESTEL</b>: nó xác định các yếu tố quan trọng đối với sản phẩm hay ý tưởng của mình và đánh giá mỗi yếu tố khiến thị trường hấp dẫn hơn hay rủi ro hơn như thế nào.</p>
      <p>Một doanh nghiệp có nhiều khả năng gia nhập một thị trường có các yếu tố PESTEL phù hợp với mô hình kinh doanh của mình: nguồn lực và quy trình sản xuất cũng như khách hàng tiềm năng. Một doanh nghiệp công nghệ tìm internet tốc độ cao giá rẻ và điện; một nhà hàng từ trang trại đến bàn ăn tìm những khách hàng coi trọng thực phẩm trồng tại địa phương. Hình chấm điểm hai thị trấn giả định cho một nhà hàng như vậy, từ −2 (một rủi ro) đến +2 (hấp dẫn):</p>
      ${scoreTable}
      <p>${M.TOWNS[0]} được ${sgn(M.TOTAL[0])} so với ${sgn(M.TOTAL[1])} của ${M.TOWNS[1]}: khách hàng giàu hơn ở ${M.TOWNS[1]} ít quan trọng với nhà hàng này hơn các trang trại gần đó và những thực khách muốn đồ địa phương. Một doanh nghiệp khác sẽ cân nhắc cùng hai thị trấn này theo cách khác.</p>
      <p>Các yếu tố này cũng định hình <b>nghề nghiệp</b>. Những việc làm có sẵn ở một nơi phụ thuộc vào những doanh nghiệp nào khả thi ở đó. Và khi các yếu tố PESTEL thay đổi, bối cảnh và việc làm thay đổi theo: một số nhân viên bị sa thải khi kinh tế suy thoái. Một thay đổi cũng có thể làm sụp đổ một doanh nghiệp đã có mặt trong thị trường, bằng cách thay đổi điều khách hàng cần, muốn hoặc đủ khả năng mua, các hệ thống sản xuất và phân phối mà nó dựa vào, hoặc khả năng tiếp cận nguồn lực của nó.</p>`,
    cam: { target: [ST.score - 0.4, 1.0, 0], az: 0, el: 4, dist: 40 }, lit: 'totals', look: {}, scene: 'score',
    fig: "Một bảng điểm PESTEL",
  },
  {
    kicker: '1.4', title: "Ý tưởng kinh doanh đến từ đâu", sub: "nhà khởi nghiệp, rủi ro và phần thưởng",
    body: `
      <p class="lede">Một <b>nhà khởi nghiệp</b> là người phát triển một doanh nghiệp mới và chấp nhận các rủi ro cũng như phần thưởng tiềm năng của nó.</p>
      <p>Các nhà khởi nghiệp và các doanh nghiệp hiện có tạo ra ý tưởng sản phẩm mới theo nhiều cách: quan sát, phỏng vấn và khảo sát khách hàng tiềm năng để tìm nhu cầu; đầu tư vào nghiên cứu thị trường và kỹ thuật để tìm khoảng trống trong thị trường; và phát triển năng lực mới thông qua thử nghiệm.</p>
      <p>Đưa một sản phẩm mới ra thị trường là <b>rủi ro</b>. Nó cần các nguồn lực tài chính, vật chất và nhân lực, tất cả đều tốn tiền, và không gì bảo đảm sản phẩm sẽ mang lại đủ doanh thu để trang trải các chi phí đó, chứ đừng nói đến lợi nhuận. Việc ra mắt của ${K} (giả định) cần:</p>
      <ul>${M.LAUNCH.map(r => `<li>nguồn lực <b>${r.k}</b>: ${r.what}, ${$(r.v)};</li>`).join('')}</ul>
      <p>Tổng cộng là ${$(M.FIXED)} trước khi bán chiếc đầu tiên. Mỗi chiếc bình bán với giá ${$(M.VAL.price)} còn lại ${$(M.MARGIN)} sau chi phí sản xuất ${$(M.VAL.cost)}, nên phải bán ${M.COVER} chiếc bình chỉ để trang trải chi phí ra mắt. Hình chạy hai năm đầu: bán ${M.CASES[0].units} chiếc bình thì lợi nhuận là ${$(M.result(M.CASES[0].units))}; bán ${M.CASES[1].units} chiếc thì doanh nghiệp hụt ${$(-M.result(M.CASES[1].units))}.</p>
      <p>Vì sao chấp nhận rủi ro? Vì tiềm năng kiếm ${M.INCENTIVES[0]}, ${M.INCENTIVES[1]}, hoặc ${M.INCENTIVES[2]}.</p>`,
    cam: { target: [ST.risk + 1.0, 3.6, 0], az: 0, el: 4, dist: 36 }, lit: 'gap', look: {}, scene: 'risk',
    fig: "Chi phí ra mắt so với doanh số",
  },
  {
    kicker: '1.4', title: "Tư duy thiết kế", sub: "kiểm chứng vấn đề, rồi kiểm chứng sản phẩm",
    body: `
      <p class="lede">Một <b>quy trình tư duy thiết kế khởi nghiệp</b> bắt đầu từ khách hàng, không phải từ sản phẩm. Quân cờ trong hình đi một vòng quanh vòng lặp.</p>
      <ol>
        <li><b>Xác định và kiểm chứng vấn đề.</b> Quan sát, phỏng vấn hoặc khảo sát khách hàng tiềm năng. Kiểm chứng ở đây nghĩa là thu thập bằng chứng rằng vấn đề, nhu cầu hay mong muốn đó tồn tại, có thể được xác định rõ ràng, và được nhiều khách hàng tiềm năng trải qua. Người sáng lập ${K} đã phỏng vấn ${M.INTERVIEW.n} học sinh mang bình trong ba lô; ${M.INTERVIEW.yes} em (${pc(M.share(M.INTERVIEW))}) đã bị rò rỉ một lần trong tháng qua, nhiều hơn mức ${pc(M.INTERVIEW.bar)} mà giả thuyết của cô đòi hỏi.</li>
        <li><b>Phát triển một giải pháp.</b> Động não, phác thảo và làm nguyên mẫu cho một ý tưởng sản phẩm.</li>
        <li><b>Kiểm chứng ý tưởng</b> bằng cách thu thập phản hồi sớm về một <b>sản phẩm khả thi tối thiểu</b> (MVP): phiên bản đơn giản nhất của ý tưởng, chỉ có các tính năng cốt lõi. Nó có thể là một bản phác thảo, một bản mô tả hoặc một mô hình. Kestrel cho ${M.MVP.n} học sinh xem ${M.MVP.what}; ${M.MVP.yes} em (${pc(M.share(M.MVP))}) nói sẽ mua với giá ${$(M.VAL.price)}, cao hơn mức ${pc(M.MVP.bar)} mà công ty đã hy vọng.</li>
      </ol>
      <p>Mỗi bước là một <b>kiểm định giả thuyết</b>: một nhận định, bằng chứng thu thập được và một quyết định. Nếu dưới ${pc(M.INTERVIEW.bar)} báo cáo bị rò rỉ, vấn đề sẽ không được kiểm chứng, và người sáng lập sẽ quay lại điểm bắt đầu của vòng lặp. Business Canvas Project yêu cầu cùng loại bằng chứng, và kỳ thi yêu cầu bạn giải thích nó.</p>`,
    cam: { target: [ST.design, 0.8, 0.6], az: 0, el: 44, dist: 44 }, lit: 'loop', look: {}, scene: 'design',
    fig: "Vòng lặp tư duy thiết kế",
  },
  {
    kicker: '1.5', title: "Giá trị, năng lực, tầm nhìn và sứ mệnh", sub: "điều định hướng các lựa chọn của doanh nghiệp",
    body: `
      <p class="lede"><b>Giá trị cốt lõi</b> là những niềm tin và nguyên tắc xác định định hướng hành động của một người hay một doanh nghiệp: ví dụ ${M.VALUES.join(', ')}. Doanh nghiệp truyền đạt chúng để gắn nhân viên với một mục đích chung và hướng người ra quyết định đến những hướng hành động phù hợp với các niềm tin đó.</p>
      <p><b>Năng lực cốt lõi</b> là các khả năng, kỹ năng và chuyên môn giúp một người hay doanh nghiệp vượt trội hơn đối thủ và đạt lợi thế cạnh tranh: ví dụ ${M.COMPETENCIES.join(', ')}. Doanh nghiệp xem xét chúng khi quyết định theo đuổi cơ hội nào và phân bổ nguồn lực ra sao để đáp ứng nhu cầu của khách hàng. Trong hình, ${K}, mạnh về ${M.COMPETENCIES[M.OWN[0]]} và ${M.COMPETENCIES[M.OWN[1]]}, mở các cánh cửa dựa vào chúng và bỏ qua ${M.OPPS[1].k}.</p>
      <p>Con người cũng vậy: các giá trị và năng lực của chính bạn định hình việc bạn theo đuổi nền giáo dục, nghề nghiệp và công việc nào.</p>
      <p>Một <b>tuyên bố tầm nhìn</b> là mô tả ngắn gọn về các giá trị cốt lõi và khát vọng của một doanh nghiệp. Một <b>tuyên bố sứ mệnh</b> mô tả doanh nghiệp làm gì và sẽ đạt các mục tiêu dài hạn của mình như thế nào. Của Kestrel (giả định):</p>
      <ul><li>Tầm nhìn: “${M.VISION}”</li><li>Sứ mệnh: “${M.MISSION}”</li></ul>
      <p>Cả hai tuyên bố đều cho nhân viên và quản lý biết các mục tiêu dài hạn và giá trị cần định hướng quyết định của họ, mang lại cho họ ý thức chung về mục đích. Chúng cũng cho khách hàng và nhà đầu tư tiềm năng biết doanh nghiệp đại diện cho điều gì.</p>`,
    cam: { target: [ST.values - 1.0, 1.0, 3.2], az: 0, el: 42, dist: 56 }, lit: 'opps', look: {}, scene: 'values',
    fig: "Giá trị, năng lực, cơ hội",
  },
  {
    kicker: '1.5', title: "Mục tiêu: lợi nhuận và mục đích", sub: "doanh nghiệp, doanh nghiệp xã hội, tổ chức phi lợi nhuận",
    body: `
      <p class="lede">Doanh nghiệp tìm cách đạt được và tăng lợi nhuận, hoàn thành các sứ mệnh và mục tiêu đã nêu, và giữ được sức cạnh tranh và khả năng tồn tại lâu dài. Lợi nhuận là doanh thu trừ chi phí, nên doanh nghiệp cải thiện nó bằng cách tăng doanh thu, cắt giảm chi phí, hoặc cả hai.</p>
      <p>Hình so sánh ba tổ chức trong một năm (số liệu giả định):</p>
      ${orgTable}
      <ul>
        <li><b>Một doanh nghiệp</b> giữ lợi nhuận cho các chủ sở hữu của nó. Khi ${K} cắt giảm chi phí ${$(M.LIFT)}, lợi nhuận của nó tăng từ ${$(M.PROFIT[0])} lên ${$(M.PROFIT[0] + M.LIFT)}; tăng doanh thu cùng mức đó cũng cho kết quả như vậy.</li>
        <li><b>Một doanh nghiệp xã hội</b> tạo ra lợi nhuận đồng thời theo đuổi một mục tiêu xã hội. Tác động của nó lên một thách thức xã hội có thể đến qua sản phẩm, hoạt động hay mô hình tài chính: ở đây là ${M.ORGS[1].who}.</li>
        <li><b>Một tổ chức phi lợi nhuận</b> phục vụ lợi ích công thay vì kiếm lợi nhuận cho chủ sở hữu. Theo luật, mọi khoản thặng dư (doanh thu vượt chi phí) phải được tái đầu tư vào tổ chức. Các tổ chức phi lợi nhuận thường dựa vào các khoản tài trợ và quyên góp: ${M.NP_SOURCES.map(([k, v]) => `${$(v)} in ${k}`).join(', ')} tạo nên ${$(M.ORGS[2].rev)} của ngân hàng thực phẩm này.</li>
      </ul>`,
    cam: { target: [ST.goals + 0.2, 4.2, 0], az: 0, el: 4, dist: 46 }, lit: 'profit', look: {}, scene: 'goals',
    fig: "Ba loại mục tiêu",
  },
  {
    kicker: '1.6', title: "Đạo đức kinh doanh", sub: "khuyến khích hành vi đạo đức; đối mặt với tình huống khó xử",
    body: `
      <p class="lede">Hành vi phi đạo đức, như làm giả hoặc che giấu thông tin, lạm dụng tài sản công ty, hoặc gây hại cho nhân viên hay khách hàng, có thể xảy ra ở mọi cấp của doanh nghiệp. <b>Cơ cấu khuyến khích</b> có thể cám dỗ người ta giành lợi ích cho bản thân một cách phi đạo đức: một khoản thưởng chỉ trả theo doanh số có thể thưởng cho việc giấu lỗi của sản phẩm.</p>
      <p>Doanh nghiệp khuyến khích hành vi đạo đức bằng <b>quy tắc ứng xử</b>, đào tạo về các hướng dẫn đạo đức, hậu quả nội bộ cho các vi phạm đạo đức, và những lãnh đạo làm gương về hành vi đạo đức. Các thực hành đạo đức cũng thu hút khách hàng và nhân viên và xây dựng lòng trung thành với thương hiệu, và cách doanh nghiệp phản ứng với hành vi phi đạo đức hay một tình huống khó xử ảnh hưởng đến quan hệ của nó với khách hàng và nhân viên, hình ảnh trước công chúng và lợi nhuận.</p>
      <p>Một <b>tình huống khó xử về đạo đức</b> nảy sinh khi một giá trị cốt lõi như minh bạch, công bằng hay đồng cảm mâu thuẫn với một giá trị khác hoặc với các mục tiêu kinh doanh. ${K} (giả định) phát hiện 1 trong ${1 / M.LIDS.bad} chiếc nắp của một lô ${M.LIDS.n.toLocaleString('en-US')} chiếc bị lỗi: khoảng ${M.BAD} chiếc bình sẽ rò rỉ. Thay mọi chiếc nắp sẽ tốn ${$(M.RECALL)}.</p>
      <p>Các nhà lãnh đạo cân nhắc tác động của từng cách ứng phó lên <b>các bên liên quan nội bộ</b> (những người trực tiếp tham gia vào hoạt động, quyết định và kết quả của doanh nghiệp: chủ sở hữu, quản lý, nhân viên) và <b>các bên liên quan bên ngoài</b> (những người ở ngoài có lợi ích gắn với các quyết định của nó: khách hàng, cơ quan chính phủ, thành viên cộng đồng), cũng như lên danh tiếng và văn hóa của nó. Một cách tiếp cận là cân nhắc lợi ích và chi phí cho từng nhóm rồi chọn cách ứng phó có tổng lợi ích lớn nhất hoặc tổng tác hại nhỏ nhất:</p>
      ${ethicsTable}
      <p>Một cách khác là chọn cách ứng phó phù hợp nhất với tầm nhìn và mục tiêu của doanh nghiệp. Ở đây cả hai cách đều chỉ đến việc thu hồi.</p>`,
    cam: { target: [ST.ethics - 2.4, 2.0, 0], az: 0, el: 12, dist: 66 }, lit: 'weigh', look: {}, scene: 'ethics',
    fig: "Cân nhắc một tình huống khó xử",
  },
  {
    kicker: '1.7', title: "Các hình thức tổ chức doanh nghiệp", sub: "quyền kiểm soát, trách nhiệm pháp lý và nguồn vốn",
    body: `
      <p class="lede">Các loại hình tổ chức doanh nghiệp chính là <b>doanh nghiệp tư nhân</b> (sole proprietorship), <b>công ty hợp danh</b> (partnership), <b>công ty trách nhiệm hữu hạn</b> (LLC) và <b>công ty cổ phần</b> (corporation).</p>
      ${formTable}
      <ul>
        <li>Khi tổ chức theo hình thức doanh nghiệp tư nhân, công ty hợp danh hoặc LLC, các chủ sở hữu giữ quyền kiểm soát các quyết định và lợi nhuận. Nhưng các doanh nghiệp này có ít khả năng tiếp cận nguồn vốn hơn, điều có thể hạn chế mức độ tăng trưởng của chúng.</li>
        <li>Chủ doanh nghiệp tư nhân và các thành viên hợp danh chịu <b>trách nhiệm pháp lý cá nhân</b> đối với mọi khoản nợ và nghĩa vụ của doanh nghiệp: một chủ nợ có thể đòi tiền tiết kiệm và tài sản riêng của họ. Tổ chức theo hình thức LLC tránh được trách nhiệm cá nhân đó. Trong hình, một khoản nợ (màu đỏ) chạm tới các chủ sở hữu trừ khi một tấm khiên trách nhiệm hữu hạn (màu xanh) chặn nó lại.</li>
        <li>Khi một doanh nghiệp trở thành công ty cổ phần, các chủ sở hữu của nó nhường quyền kiểm soát các quyết định cho <b>các cổ đông</b> và một <b>hội đồng quản trị</b> được bầu. Các công ty cổ phần thường có khả năng tiếp cận nguồn vốn lớn nhất và nhiều chỗ để tăng trưởng nhất, và chính công ty, không phải từng chủ sở hữu, kiểm soát lợi nhuận và chịu trách nhiệm về các khoản nợ.</li>
      </ul>
      <p>Chủ sở hữu của một doanh nghiệp tư nhân, công ty hợp danh hay LLC kiếm thu nhập từ lợi nhuận của doanh nghiệp, và vì thế chịu rủi ro của nó.</p>`,
    cam: { target: [ST.forms + 0.6, 1.0, 1.0], az: 0, el: 30, dist: 90 }, lit: 'shield', look: {}, scene: 'forms',
    fig: "Ai chịu trách nhiệm",
  },
  {
    kicker: '1.7', title: "Vai trò và phòng ban", sub: "từ mọi vai trò đến một sơ đồ tổ chức",
    body: `
      <p class="lede">Một <b>chủ doanh nghiệp tư nhân</b> có trách nhiệm chính đối với mọi phần của doanh nghiệp và có thể đóng nhiều vai trò: ${M.HATS.join(', ')}. <b>Các thành viên hợp danh</b> chia sẻ trách nhiệm đó và cũng đóng nhiều vai trò, thường được phân chia theo thế mạnh và sở thích của từng thành viên.</p>
      <p>Khi doanh nghiệp lớn lên, nó cần thêm nhân viên có kỹ năng cụ thể, và nhiều doanh nghiệp tổ chức các vai trò thành <b>các phòng ban chuyên môn</b> (hay đội nhóm). <b>Các lãnh đạo điều hành</b> như CEO chịu trách nhiệm về tầm nhìn chung, vận hành, chiến lược và hiệu quả; <b>các quản lý</b> lãnh đạo các phòng ban và báo cáo cho họ; và trong một công ty cổ phần, các lãnh đạo điều hành báo cáo cho hội đồng quản trị và các cổ đông. Các phòng ban phát triển chuyên môn trong lĩnh vực chức năng của mình, giúp doanh nghiệp đáp ứng nhu cầu khách hàng một cách hiệu quả:</p>
      <ul>${M.DEPTS.map(d => `<li><b>${cap(d.k)}</b>: ${d.does}.</li>`).join('')}</ul>
      <p>Cụ thể hơn, bán hàng và marketing thu hút và giữ chân khách hàng; nghiên cứu và phát triển đổi mới để đáp ứng nhu cầu của họ tốt hơn; vận hành điều hành quy trình kỹ thuật làm ra hàng hóa hoặc phát triển dịch vụ và đưa chúng đến khách hàng; kế toán theo dõi sức khỏe tài chính; tài chính đề xuất các chiến lược để cải thiện hiệu quả; và nhân sự bảo đảm lực lượng lao động có kiến thức, kỹ năng và khả năng để làm ra sản phẩm, tiếp thị nó, bán nó và quản lý tiền.</p>
      <p>Một doanh nghiệp có thể <b>thuê ngoài</b> một chức năng cho doanh nghiệp khác khi điều đó có khả năng nâng cao hiệu quả hoặc cắt giảm chi phí, chẳng hạn khi nó thiếu nhân viên có kỹ năng phù hợp hoặc chi phí lao động của chính nó cao. ${K} thuê ngoài ${M.OUTSOURCE}.</p>`,
    cam: { target: [ST.org - 0.8, 3.0, 0], az: 0, el: 8, dist: 70 }, lit: 'depts', look: {}, scene: 'org',
    fig: "Một tổ chức lớn lên",
  },
  {
    kicker: '1.8', title: "Quy trình sản xuất", sub: "sản xuất thủ công hoặc hàng loạt",
    body: `
      <p class="lede">Doanh nghiệp thiết lập các quy trình sản xuất và phân phối hàng hóa và dịch vụ của mình. Các doanh nghiệp làm hàng hóa chọn giữa hai loại chính.</p>
      <ul>
        <li><b>Quy trình thủ công</b> cần lao động có tay nghề và sự chú ý đến chi tiết.</li>
        <li><b>Quy trình sản xuất hàng loạt</b> thường dùng công nghệ, dây chuyền lắp ráp và máy móc để làm ra số lượng hàng hóa lớn hơn.</li>
      </ul>
      <p>Hình đặt hai loại cạnh nhau cho ${K} (số liệu giả định, trong ${M.DAYS} ngày làm việc một tháng):</p>
      ${makeTable}
      <p>Khi chọn một quy trình, doanh nghiệp cân nhắc các ưu tiên của khách hàng (chất lượng, giá, tùy biến), các năng lực cốt lõi của chính mình và bối cảnh cạnh tranh. Khách hàng muốn một món quà khắc tên, độc nhất có thể trả ${$(M.MAKE[0].cost)} hoặc hơn cho chiếc bình thủ công; học sinh so sánh giá trực tuyến muốn chiếc bình giá ${$(M.VAL.price)} mà sản xuất hàng loạt làm được, với chi phí ${$(M.MAKE[1].cost)} mỗi chiếc.</p>`,
    cam: { target: [ST.make + 0.5, 1.2, 0], az: 0, el: 22, dist: 70 }, lit: 'line', look: {}, scene: 'make',
    fig: "Sản xuất thủ công và hàng loạt",
  },
  {
    kicker: '1.8', title: "Chuỗi cung ứng", sub: "từ nguyên liệu thô đến khách hàng",
    body: `
      <p class="lede">Một <b>chuỗi cung ứng</b> kết nối mọi người tham gia vào việc sản xuất và phân phối một sản phẩm, từ việc có được nguyên liệu thô đến giao nó cho khách hàng cuối cùng. Nó có thể là địa phương, khu vực hoặc toàn cầu.</p>
      <p>Với một <b>hàng hóa</b>, nguyên liệu thô và các bộ phận cấu thành (như chip máy tính, hay thép và nắp của Kestrel) được thu mua và vận chuyển đến các cơ sở sản xuất, nơi công nhân và thiết bị biến chúng thành thành phẩm. Chúng có thể đi đến một nhà kho, rồi một trung tâm phân phối hoặc cửa hàng bán lẻ, rồi đến khách hàng. Đơn hàng trong hình mất ${M.TRANSIT} ngày (giả định). Với một <b>dịch vụ</b>, doanh nghiệp có được nhân viên, nguồn lực và hệ thống cung cấp cần thiết để cung cấp nó trực tiếp hoặc trực tuyến.</p>
      <p>Khi chọn nhà cung cấp, doanh nghiệp cân nhắc chi phí, chất lượng, hiệu quả, sự thuận tiện và rủi ro. Thiên tai, bất ổn chính trị, thiếu hụt tài nguyên, lỗi sản xuất và danh tiếng của nhà cung cấp có thể làm chậm giao hàng hoặc tăng chi phí, đe dọa lợi thế cạnh tranh và lợi nhuận: trong hình, ${M.DELAY.what}, làm thêm ${M.DELAY.days} ngày.</p>
      ${supplierTable}
      <p>Chiến lược lợi thế cạnh tranh của một công ty định hình chuỗi của nó:</p>
      <ul>
        <li><b>Giá thấp</b>: sản xuất hàng loạt và một chuỗi được xây để cắt giảm chi phí, với nguồn lực rẻ hơn và quy trình hiệu quả hơn. Một số doanh nghiệp <b>mở rộng quy mô</b>, xây các chuỗi mới, công suất cao hơn hoặc hiệu quả hơn để doanh thu tăng nhiều hơn chi phí. Dây chuyền mới của Kestrel đưa doanh thu từ ${$(SB.rev)} lên ${$(SA.rev)} (tăng ${$(SA.rev - SB.rev)}) trong khi chi phí tăng ${$(SA.cost - SB.cost)}.</li>
        <li><b>Chất lượng cao</b>, bằng sản xuất thủ công hoặc hàng loạt: nguồn lực và phương pháp sản xuất chất lượng cao, như tỷ lệ lỗi thấp hơn của Nhà cung cấp B.</li>
        <li><b>Rào cản gia nhập</b>: các thỏa thuận độc quyền hoặc hạn chế, như một nhà cung cấp không được bán bộ phận đó cho đối thủ, hoặc một nhà bán lẻ không được bày bán sản phẩm của đối thủ.</li>
      </ul>`,
    cam: { target: [ST.chain, 1.4, 1.0], az: 0, el: 24, dist: 84 }, lit: 'parcel', look: {}, scene: 'chain',
    fig: "Chuỗi cung ứng của một hàng hóa",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const C = s => M.clk(s);
export const PLATES = {
  canvas: { text: "Sáu thành phần của Business Canvas Project. Các Unit 1–4 của khóa học điền chúng vào, từng đơn vị một.", facts: () => M.CANVAS.map((k, i) => [`${i + 1}`, k]) },
  cards: { text: "Các sản phẩm bàn giao của Đơn vị 1, mỗi sản phẩm đặt lên thành phần của nó.", facts: s => { const d = M.DELIV[M.delivNow(s.reduced ? M.CANVAS_STILL : s.c).k]; return [['now', d.k], ['component', M.CANVAS[d.on]], ['topic', d.topic]]; } },
  groups: { text: "Những khách hàng tiềm năng mà doanh nghiệp không chọn phục vụ, mỗi nhóm có vấn đề riêng.", facts: () => M.GROUPS.slice(1).map(g => [g.k, g.need]) },
  target: { text: "Những khách hàng mà doanh nghiệp chọn: vấn đề của họ là vấn đề mà sản phẩm của nó giải quyết.", facts: () => [['who', M.GROUPS[0].k], ['problem', M.GROUPS[0].need]] },
  bottle: { text: `Sản phẩm của ${M.CO}: một chiếc bình cách nhiệt, không rò rỉ (giả định).`, facts: () => [['price', $(M.VAL.price)], ["chi phí sản xuất", $(M.VAL.cost)]] },
  buyer: { text: "Khách hàng mua; người tiêu dùng sử dụng. Ở đây họ là hai người khác nhau.", facts: () => [['customer', M.BUYER.customer], ['consumer', M.BUYER.consumer]] },
  cost: { text: "Chi phí để doanh nghiệp sản xuất một chiếc bình.", facts: () => [['cost', $(M.VAL.cost)]] },
  capture: { text: "Giá trị thu về: phần giá cao hơn chi phí sản xuất.", facts: () => [['price', $(M.VAL.price)], ['cost', $(M.VAL.cost)], ['captured', $(M.CAPTURE)]] },
  keep: { text: "Giá trị mà khách hàng nhận được trên số tiền họ trả.", facts: () => [['worth', $(M.VAL.worth)], ['price', $(M.VAL.price)], ['kept', $(M.KEEP)]] },
  scale: { text: "Đô la trên mỗi chiếc bình, đánh dấu tại chi phí, giá và giá trị.", facts: () => [['cost', $(M.VAL.cost)], ['price', $(M.VAL.price)], ['worth', $(M.VAL.worth)]] },
  ladder: { text: "Giá một hộp dâu tây (pint), mỗi bước một đô la (giả định).", facts: () => [] },
  sellers: { text: "Người bán tìm giá cao hơn để có lợi nhuận.", facts: s => M.ASKS.map((a, i) => [`seller ${i + 1}`, $(+M.quote(a, C(s)).toFixed(2))]) },
  buyers: { text: "Người mua tìm giá thấp hơn để tiết kiệm.", facts: s => M.OFFERS.map((a, i) => [`buyer ${i + 1}`, $(+M.quote(a, C(s)).toFixed(2))]) },
  price: { text: "Giá thị trường hiện hành, nơi áp lực của người mua và người bán gặp nhau.", facts: () => [['price', $(M.PRICE)]] },
  markets: { text: "Bốn thị trường, từ cạnh tranh nhất đến ít cạnh tranh nhất.", facts: () => M.MARKETS.map(m => [m.k, m.eg]) },
  walls: { text: "Rào cản gia nhập: những chướng ngại khiến các công ty mới khó cạnh tranh.", facts: () => M.BARRIERS.map((b, i) => [`${i + 1}`, b]) },
  entrant: { text: "Một công ty mới đang cố gia nhập.", facts: s => { const m = M.MARKETS[M.mktNow(C(s)).k]; return [['market', m.k], ["công ty mới vào", m.entry], ["các công ty thắng như thế nào", m.how]]; } },
  firm: { text: `${M.CO}, trong môi trường kinh doanh của nó (giả định).`, facts: () => [] },
  factors: { text: "Sáu yếu tố PESTEL, mỗi yếu tố là một lực lượng từ bên ngoài doanh nghiệp.", facts: s => { const p = M.PESTEL[M.pestelNow(C(s)).k]; return [['factor', p.f], ['example', p.ex], ['effect', p.s > 0 ? "một cơ hội" : "một thách thức"]]; } },
  push: { text: "Tác động của yếu tố: màu xanh là cơ hội, màu đỏ là thách thức.", facts: s => { const p = M.PESTEL[M.pestelNow(C(s)).k]; return [['factor', p.f], ['effect', p.s > 0 ? 'opportunity' : 'threat']]; } },
  scorecard: { text: "Điểm PESTEL của một nhà hàng từ trang trại đến bàn ăn cho hai thị trấn, từ −2 đến +2 (giả định).", facts: s => { const r = M.SCORES[M.scoreNow(C(s)).k]; return [['factor', r.f], [M.TOWNS[0], `${sgn(r.a)}: ${r.why[0]}`], [M.TOWNS[1], `${sgn(r.b)}: ${r.why[1]}`]]; } },
  totals: { text: "Tổng sáu điểm của mỗi thị trấn.", facts: () => M.TOWNS.map((t, i) => [t, sgn(M.TOTAL[i])]) },
  costs: { text: "Điều việc ra mắt cần trước khi bán chiếc đầu tiên: nguồn lực tài chính, vật chất và nhân lực.", facts: () => [...M.LAUNCH.map(r => [r.k, `${r.what}, ${$(r.v)}`]), ['total', $(M.FIXED)]] },
  margin: { text: `Mỗi chiếc bình bán ra đóng góp ${$(M.MARGIN)} vào chi phí ra mắt.`, facts: s => { const c = M.CASES[M.caseNow(C(s)).k]; return [['case', c.k], ['bottles', `${c.units}`], ["mang về", $(c.units * M.MARGIN)]]; } },
  gap: { text: "Chênh lệch: lợi nhuận nếu doanh số bù được chi phí, khoản hụt nếu không.", facts: () => M.CASES.map(c => [c.k, $(M.result(c.units))]) },
  loop: { text: "Quy trình tư duy thiết kế: kiểm chứng vấn đề, phát triển một giải pháp, kiểm chứng nó bằng một MVP, và đi một vòng nữa nếu bằng chứng cho thấy cần.", facts: () => M.STAGES.map((k, i) => [`${i + 1}`, k]) },
  token: { text: "Ý tưởng, đi qua quy trình.", facts: s => [['stage', M.STAGES[Math.min(Math.floor(M.stageAt(C(s))), M.STAGES.length - 1)]]] },
  evidence: { text: "Kết quả của mỗi lần kiểm định so với tỷ lệ mà giả thuyết của nó đòi hỏi (giả định).", facts: () => [['problem', `${M.INTERVIEW.yes} trong ${M.INTERVIEW.n} (${pc(M.share(M.INTERVIEW))}); ngưỡng ${pc(M.INTERVIEW.bar)}`], ['MVP', `${M.MVP.yes} trong ${M.MVP.n} (${pc(M.share(M.MVP))}); ngưỡng ${pc(M.MVP.bar)}`]] },
  values: { text: "Giá trị cốt lõi: những niềm tin và nguyên tắc định hướng hành động.", facts: () => M.VALUES.map((v, i) => [`${i + 1}`, v]) },
  competencies: { text: "Năng lực cốt lõi: những khả năng giúp doanh nghiệp vượt trội hơn đối thủ. Màu xanh: của riêng Kestrel.", facts: () => M.OWN.map(i => ["Kestrel", M.COMPETENCIES[i]]) },
  opps: { text: "Các cơ hội mà doanh nghiệp cân nhắc.", facts: s => { const o = M.OPPS[M.oppNow(C(s)).k]; return [['opportunity', o.k], ["dựa vào", o.uses >= 0 ? M.COMPETENCIES[o.uses] : "không dựa vào năng lực nào của nó"]]; } },
  pointer: { text: "Lựa chọn: theo đuổi một cơ hội tận dụng điều doanh nghiệp làm tốt nhất.", facts: () => [] },
  revenue: { text: "Doanh thu trong năm (giả định).", facts: () => M.ORGS.map(o => [o.k, $(o.rev)]) },
  spend: { text: "Chi phí trong năm (giả định).", facts: () => M.ORGS.map(o => [o.k, $(o.cost)]) },
  profit: { text: "Doanh thu vượt chi phí: lợi nhuận cho chủ sở hữu, hoặc thặng dư của tổ chức phi lợi nhuận, được tái đầu tư theo luật.", facts: () => M.ORGS.map((o, i) => [o.k, `${$(M.PROFIT[i])}, đến ${o.to}`]) },
  firm2: { text: `${M.CO}, đối mặt với một lô hàng lỗi (giả định).`, facts: () => [['lids', M.LIDS.n.toLocaleString('en-US')], ['faulty', `about ${M.BAD}`], ["chi phí thu hồi", $(M.RECALL)]] },
  internal: { text: "Các bên liên quan nội bộ: trực tiếp tham gia vào hoạt động, quyết định và kết quả của doanh nghiệp.", facts: () => M.STAKE.filter(k => k.in).map(k => ['', k.k]) },
  external: { text: "Các bên liên quan bên ngoài: ở ngoài doanh nghiệp, có lợi ích gắn với các quyết định của nó.", facts: () => M.STAKE.filter(k => !k.in).map(k => ['', k.k]) },
  weigh: { text: "Lợi ích hay tác hại của mỗi cách ứng phó đối với mỗi nhóm bên liên quan: một đánh giá, từ −3 đến +3.", facts: s => { const o = M.OPTIONS[M.optNow(C(s)).k]; return M.STAKE.map((k, i) => [k.k, sgn(o.v[i])]); } },
  net: { text: "Tổng trên tất cả các bên liên quan: theo cách tiếp cận này, tổng lợi ích lớn nhất, hoặc tổng tác hại nhỏ nhất, thắng.", facts: () => M.OPTIONS.map((o, i) => [o.k, sgn(M.NET[i])]) },
  forms: { text: "Bốn loại hình tổ chức doanh nghiệp chính.", facts: () => M.FORMS.map(f => [f.k, `control: ${f.control}`]) },
  owners: { text: "Các chủ sở hữu: một chủ doanh nghiệp tư nhân, các thành viên hợp danh, các thành viên LLC, hoặc nhiều cổ đông.", facts: s => { const f = M.FORMS[M.formNow(C(s)).k]; return [['form', f.k], ['decides', f.control]]; } },
  shield: { text: "Trách nhiệm hữu hạn: doanh nghiệp, không phải các chủ sở hữu, chịu trách nhiệm về các khoản nợ (LLC và công ty cổ phần).", facts: () => M.FORMS.map(f => [f.k, f.shield ? "trách nhiệm hữu hạn" : "chịu trách nhiệm cá nhân"]) },
  funding: { text: "Khả năng tiếp cận nguồn vốn: công ty cổ phần có nhiều nhất (chiều cao minh họa).", facts: () => [] },
  debt: { text: "Một khoản nợ doanh nghiệp phải trả, và yêu cầu của chủ nợ vươn tới đâu.", facts: s => { const f = M.FORMS[M.formNow(C(s)).k]; return [['form', f.k], ["chạm tới các chủ sở hữu", f.shield ? 'no' : 'yes']]; } },
  founder: { text: "Một chủ doanh nghiệp tư nhân gánh mọi vai trò.", facts: () => M.HATS.map((h, i) => [`${i + 1}`, h]) },
  exec: { text: "Ban lãnh đạo điều hành: CEO, chịu trách nhiệm trước hội đồng quản trị và các cổ đông.", facts: () => [] },
  depts: { text: "Các phòng ban chuyên môn, mỗi phòng do một quản lý đứng đầu, báo cáo cho các lãnh đạo điều hành.", facts: s => { const d = M.DEPTS[M.deptNow(C(s)).k]; return [['department', d.k], ['does', d.does]]; } },
  outsource: { text: "Một chức năng giao cho doanh nghiệp khác, để tăng hiệu quả hoặc giảm chi phí.", facts: () => [['outsourced', M.OUTSOURCE]] },
  artisan: { text: "Một quy trình thủ công: lao động có tay nghề và sự chú ý đến chi tiết (số liệu giả định).", facts: () => [["một ngày", `${M.MAKE[0].per}`], ["chi phí mỗi chiếc bình", $(M.MAKE[0].cost)]] },
  line: { text: "Sản xuất hàng loạt: công nghệ, một dây chuyền lắp ráp và máy móc (số liệu giả định).", facts: () => [["một ngày", M.MAKE[1].per.toLocaleString('en-US')], ["chi phí mỗi chiếc bình", $(M.MAKE[1].cost)]] },
  stations: { text: "Chuỗi cung ứng của một hàng hóa, từ nguyên liệu thô đến khách hàng (số ngày giả định).", facts: () => M.LEG_DAYS.map((d, i) => [`${M.CHAIN[i]} → ${M.CHAIN[i + 1]}`, `${d} days`]) },
  parcel: { text: "Một đơn hàng đi dọc chuỗi.", facts: s => { const p = M.parcelAt(C(s)); return [['at', M.CHAIN[Math.min(Math.round(p.s), M.CHAIN.length - 1)]], ['trip', p.k ? `bị gián đoạn: ${M.TRANSIT + M.DELAY.days} ngày` : `${M.TRANSIT} days`]]; } },
  disrupt: { text: "Một rủi ro chuỗi cung ứng: chậm trễ và chi phí.", facts: () => [['event', M.DELAY.what], ['delay', `${M.DELAY.days} days`]] },
};
