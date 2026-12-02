// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js; every business in it is hypothetical except New Coke.
import * as M from './model.js';
import { ST } from './world.js';

const { usd, pct } = M;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const list = a => a.length < 3 ? a.join(' and ') : `${a.slice(0, -1).join(', ')} and ${a.at(-1)}`;
const cam = (key, { x = 0, y = 1, z = 0, az = 0, el = 24, dist = 34 } = {}) => ({ target: [ST[key] + x, y, z], az, el, dist });

const segTable = tbl(['', ...M.SEG_RIDE], M.SEG_AGE.map((a, i) => [a, ...M.SEG_RIDE.map((_, j) => `${M.SEGS.find(s => s.age === i && s.ride === j).n}`)]));
const cacTable = tbl(['advertising', 'marketing', 'sales', "khách hàng mới", 'CAC'], [[usd(M.ACQ.ads), usd(M.ACQ.marketing), usd(M.ACQ.sales), `${M.ACQ.customers}`, usd(M.CAC)]]);
const abTable = tbl(['page', 'visitors', 'orders', "tỷ lệ đặt hàng"], [['A', M.AB.a, M.AB.A], ['B', M.AB.b, M.AB.B]].map(([k, what, n]) => [`${k}: ${what}`, M.AB.visitors.toLocaleString('en-US'), `${n}`, pct(n / M.AB.visitors)]));
const sampTable = tbl(['', ...M.POP.map(p => p.k)], [['town', ...M.POP.map(p => `${p.n} (${pct(p.n / M.POP_N, 0)})`)], ["mẫu quán cà phê", ...M.SKEWED.map(String)], ["mẫu công bằng", ...M.FAIR.map(String)]]);
const stratTable = tbl(['strategy', 'price', "lợi nhuận trên mỗi đơn vị"], M.STRATS.map(s => [s.k, usd(s.price), usd(s.price - M.UNIT)]));
const powTable = tbl(['', 'price', "đơn vị bán được", 'revenue'], [['before', usd(M.POW.P0), M.POW.Q0.toLocaleString('en-US'), usd(M.REV.before)], ["sau đó, khách hàng nhạy cảm", usd(M.POW.P1), `${M.POW.elastic}`, usd(M.REV.elastic)], ["sau đó, khách hàng ít nhạy cảm", usd(M.POW.P1), `${M.POW.inelastic}`, usd(M.REV.inelastic)]]);
const chanTable = tbl(['channel', "nhà sản xuất nhận được mỗi đơn vị", 'units', "lợi nhuận của nhà sản xuất"], [["trực tiếp (trang web riêng)", `${usd(M.DIRECT.price)} − ${usd(M.DIRECT.cost)} = ${usd(M.DIRECT_KEEP)}`, M.DIRECT.units.toLocaleString('en-US'), usd(M.DIRECT_PROFIT)], ["gián tiếp (nhà bán buôn, nhà bán lẻ)", usd(M.CHAIN[0][1]), M.INDIRECT.units.toLocaleString('en-US'), usd(M.INDIRECT_PROFIT)]]);

export const PAGES = [
  {
    kicker: "Chương 2", title: "Marketing", sub: "khách hàng, nghiên cứu và bốn chữ P",
    body: `
      <p class="lede">Mỗi năm, các doanh nghiệp đưa hàng nghìn sản phẩm mới ra thị trường. Một số chiếm lĩnh thị trường của mình; số khác lặng lẽ biến mất. Phần lớn sự khác biệt nằm ở tiếp thị.</p>
      <p><b>Tiếp thị</b> là mọi việc một doanh nghiệp làm để tìm hiểu vấn đề, nhu cầu và mong muốn của khách hàng, đồng thời quảng bá, bán và giao sản phẩm cho họ. Nó bắt đầu từ khách hàng, không phải sản phẩm: ai sẽ mua, vì sao, và họ sẵn sàng trả bao nhiêu.</p>
      <p>Hình đặt một <b>khách hàng mục tiêu</b> ở giữa và bốn quyết định mà nhà tiếp thị đưa ra xung quanh họ, thường gọi là bốn chữ P (4P): <b>sản phẩm</b> (product), <b>giá</b> (price), <b>địa điểm</b> (place) khách hàng nhận được nó, và <b>xúc tiến</b> (promotion) giúp họ biết về nó. Mỗi quyết định đều được đặt ra với khách hàng đó trong tâm trí.</p>
      <p>Chương này theo thứ tự của khóa học: khách hàng là ai và dữ liệu nào mô tả họ (2.1), họ quyết định mua gì như thế nào (2.2), doanh nghiệp nghiên cứu thị trường và kiểm chứng các phỏng đoán của mình ra sao (2.3), rồi lần lượt bốn chữ P (2.4–2.7).</p>
      <p>Đây là Đơn vị 2 của AP Business with Personal Finance, chiếm 20–30% phần trắc nghiệm của bài thi. Các câu hỏi của nó đi kèm dữ liệu để đọc: kết quả khảo sát, bảng doanh số, biểu đồ và quảng cáo.</p>`,
    cam: cam('mix', { y: 0.8, el: 36, dist: 40 }), lit: 'target', look: {}, scene: 'mix',
    fig: "Hỗn hợp tiếp thị",
  },
  {
    kicker: '2.1', title: "Khách hàng và dữ liệu của họ", sub: "phục vụ ai, và rủi ro của việc biết rõ họ",
    body: `
      <p class="lede">Dữ liệu khách hàng giúp nhà tiếp thị quyết định phục vụ những khách hàng nào, làm những sản phẩm nào, và tiếp thị chúng sao cho hiệu quả và có lợi nhuận.</p>
      <p>Nhà tiếp thị thu thập hai loại đặc điểm:</p>
      <ul>
        <li><b>Nhân khẩu học</b>: những đặc điểm đo lường được mô tả một nhóm dân cư, như ${list(M.DEMO)}.</li>
        <li><b>Tâm lý học (psychographic)</b>: các yếu tố nhận thức và hành vi, như ${list(M.PSYCHO)} của mọi người.</li>
      </ul>
      <p>Dữ liệu đến từ các công cụ số (${list(M.SOURCES.filter(s => s.kind === 'digital').map(s => s.k))}), từ nghiên cứu truyền thống (${list(M.SOURCES.filter(s => s.kind === 'traditional').map(s => s.k))}), và từ các doanh nghiệp khác, vốn bán nó.</p>
      <p>Trong hình, các hồ sơ chảy từ khách hàng qua từng nguồn vào một kho lưu trữ: thẻ xanh là nhân khẩu học, đỏ là tâm lý học.</p>
      <p><b>Rủi ro.</b> Thu thập, tổng hợp và lưu trữ ${list(M.SENSITIVE)} có thể xâm phạm quyền riêng tư của khách hàng, nhất là khi họ không biết dữ liệu của mình được thu thập hay sẽ được dùng ra sao. Dữ liệu không được bảo vệ đúng cách có thể bị rò rỉ trong một <b>vụ vi phạm dữ liệu</b> (các hồ sơ đỏ rời khỏi kho trong hình), khiến khách hàng đối mặt với <b>gian lận</b> và <b>đánh cắp danh tính</b>.</p>
      <p>Vì vậy một doanh nghiệp cân nhắc lợi ích của việc dùng dữ liệu so với rủi ro của chính mình: mất khách hàng, vi phạm các giá trị cốt lõi, và tổn hại danh tiếng.</p>
      <p><b>Với tiền của chính bạn:</b> chỉ chia sẻ dữ liệu mà một giao dịch mua cần, dùng mật khẩu mạnh và khác nhau cho từng tài khoản, và kiểm tra sao kê ngân hàng và thẻ để tìm các khoản phí bạn không thực hiện.</p>`,
    cam: cam('data', { x: -1.5, y: 1.2, el: 32, dist: 64 }), lit: 'store', look: {}, scene: 'data',
    fig: "Hồ sơ vào, hồ sơ ra",
  },
  {
    kicker: '2.1', title: "Phân khúc và khách hàng mục tiêu", sub: "phân khúc thị trường và hồ sơ khách hàng",
    body: `
      <p class="lede"><b>Phân khúc thị trường</b> nhóm các khách hàng tiềm năng thành các <b>phân khúc thị trường</b> theo đặc điểm nhân khẩu học và tâm lý học chung, để doanh nghiệp thấy mỗi nhóm cần gì và muốn gì, và sản phẩm của mình có thể đáp ứng họ ra sao.</p>
      <p>Một cửa hàng xe đạp giả định đã khảo sát ${M.SEG_N} người mua sắm và phân loại họ theo độ tuổi (nhân khẩu học) và theo lý do họ đạp xe (tâm lý học):</p>
      ${segTable}
      <p>Cửa hàng chọn ra các <b>khách hàng mục tiêu</b>: những người mua có nhiều khả năng nhất sẽ mua một sản phẩm cụ thể vì mong muốn, nhu cầu và sở thích của họ. Với một chiếc khóa xe chắc chắn và lốp chống thủng, đó là những người trẻ đi làm bằng xe đạp, ${M.SEGS[M.TARGET].n} trên ${M.SEG_N} người.</p>
      <p>Một <b>hồ sơ khách hàng</b> nhân cách hóa mục tiêu: một mô tả hư cấu về một khách hàng mẫu, với dữ liệu nhân khẩu học và tâm lý học cùng mong muốn, nhu cầu và sở thích của họ. Hồ sơ của cửa hàng là ${M.PROFILE.name}, ${M.PROFILE.age} tuổi: ${list(M.PROFILE.lines)}.</p>
      <p>Thiết kế sản phẩm, thương hiệu, giá và quảng cáo cho ${M.PROFILE.name} thường hiệu quả hơn và ít tốn kém hơn so với việc cố gắng thu hút tất cả mọi người cùng lúc.</p>`,
    cam: cam('seg', { y: 1, el: 44, dist: 52 }), lit: 'targetseg', look: {}, scene: 'seg',
    fig: "Được phân thành các phân khúc",
  },
  {
    kicker: '2.1', title: "Quan hệ với khách hàng", sub: "chi phí thu hút và giá trị trọn đời",
    body: `
      <p class="lede">Doanh nghiệp xây dựng quan hệ với khách hàng qua dịch vụ cá nhân hóa, <b>chương trình tích điểm thưởng</b> cho người mua thường xuyên, và cơ hội đưa ra <b>phản hồi</b>, chẳng hạn khảo sát mức độ hài lòng. Mạng xã hội và internet làm cho cả ba điều này dễ hơn.</p>
      <p>Quan hệ bền chặt làm tăng lợi nhuận theo hai cách.</p>
      <p><b>Chi phí thu hút khách hàng (CAC)</b> giảm, vì khách hàng hài lòng giới thiệu người mới. CAC là tổng chi phí tiếp thị, quảng cáo và bán hàng để thu hút khách hàng chia cho số khách hàng thu hút được. Một năm của một xưởng rang cà phê giả định:</p>
      ${cacTable}
      <p>${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers} = ${usd(M.CAC)} một khách hàng. Nếu việc giới thiệu mang về thêm ${M.ACQ.referred} người mà không tốn thêm chi phí, CAC giảm xuống ${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers + M.ACQ.referred} = ${usd(M.CAC_REF)}.</p>
      <p><b>Giá trị trọn đời</b> tăng lên: số tiền ước tính một khách hàng sẽ chi cho các sản phẩm của doanh nghiệp theo thời gian. Khách hàng hài lòng <b>trung thành với thương hiệu</b> hơn và mua lại. Một khách hàng mua một túi ${usd(M.LTV.bag)} mỗi tháng chi ${usd(M.YEAR_SPEND)} một năm. Nếu họ ở lại ${M.LTV.loyal} năm, giá trị trọn đời của họ là ${usd(M.LTV_LOYAL)}; nếu rời đi sau ${M.LTV.once} năm, là ${usd(M.LTV_ONCE)}.</p>
      <p>Hình vẽ cả hai: thanh chi phí được chia cho các khách hàng mới, và mức chi tiêu của mỗi khách hàng tăng dần qua từng năm, màu đỏ là khách hàng trung thành, màu xanh là người chỉ mua một lần.</p>`,
    cam: cam('cac', { x: -2, y: 0.6, el: 4, dist: 68 }), lit: 'loyal', look: {}, scene: 'cac',
    fig: "Chi phí để giành, giá trị để giữ",
  },
  {
    kicker: '2.2', title: "Người tiêu dùng quyết định như thế nào", sub: "mua theo lý trí và theo thói quen, và điều định hình chúng",
    body: `
      <p class="lede">Người tiêu dùng mua hàng hóa và dịch vụ để đáp ứng nhu cầu và mong muốn cơ bản. Khi các sản phẩm cạnh tranh đáp ứng cùng một nhu cầu, lựa chọn phụ thuộc vào ${list(M.RIVAL_BY)}.</p>
      <p>Một số quyết định, nhất là những quyết định có hệ quả lớn như mua nhà, đi theo một <b>quy trình lý trí</b>: ${list(M.RATIONAL)}, một cách có hệ thống. Nó tìm ra sản phẩm phù hợp nhất với nhu cầu và mong muốn của người mua, nhưng có chi phí, nhất là thời gian bỏ ra để thu thập thông tin. Nhiều quyết định nhỏ hơn, như một ly cà phê trên đường đi làm, là <b>theo thói quen</b> hoặc thông lệ. Trong hình, người mua đi con đường dài cho ngôi nhà và con đường ngắn cho ly cà phê.</p>
      <p>Bốn loại yếu tố định hình mọi giao dịch mua, là các mũi tên đi vào người mua:</p>
      <ul>${M.INFLUENCES.map(f => `<li><b>${cap(f.k)}</b> (${f.eg}) định hình ${f.how}.</li>`).join('')}</ul>
      <p>Một người mua sắm có ngân sách eo hẹp (cá nhân) tin lời khuyên của bạn bè (xã hội) vẫn có thể mua thương hiệu mình đã quen từ nhỏ (học hỏi, một yếu tố tâm lý) vì đó là thương hiệu duy nhất trên kệ hôm đó (tình huống).</p>`,
    cam: cam('decide', { y: 1, el: 34, dist: 64 }), lit: 'buyer', look: {}, scene: 'decide',
    fig: "Đường dài, đường ngắn",
  },
  {
    kicker: '2.2', title: "Mô hình mua sắm", sub: "luật pháp và công nghệ thay đổi chúng ra sao",
    body: `
      <p class="lede">Một <b>mô hình mua sắm</b> là thói quen mua điển hình của một người tiêu dùng: <b>thời điểm</b>, <b>tần suất</b> và <b>số lượng</b> mua.</p>
      <p>Các mô hình phụ thuộc vào nơi một người sống và làm việc, thu nhập của họ, và mô hình của gia đình và bạn bè họ. Hình theo dõi một hộ gia đình giả định trong ${M.WEEKS} tuần: mỗi chấm là một lần mua, kích thước của nó là số gói.</p>
      <p><b>Công nghệ</b> và đổi mới làm cho các sản phẩm mới và cách mua mới trở nên dễ tiếp cận. Khi ${M.EVENTS[0][1]}, hộ gia đình chuyển từ mua một gói mỗi tuần ở cửa hàng sang hai gói mỗi hai tuần trực tuyến: thời điểm, tần suất và số lượng mới. Ở quy mô lớn hơn, internet những năm 1990 và điện thoại thông minh những năm 2010 đã thay đổi cách mọi người mua sắm, tìm thông tin và tìm giải trí.</p>
      <p><b>Luật pháp</b> điều chỉnh những gì người tiêu dùng có thể mua, và khi nào, ở đâu. <b>Luật bảo vệ người tiêu dùng</b> giúp mọi người tránh các sản phẩm gian lận hoặc không an toàn. Khi ${M.EVENTS[1][1]}, hộ gia đình chuyển sang một <b>sản phẩm thay thế</b>: các giới hạn pháp lý thường làm xuất hiện sản phẩm thay thế, vì người tiêu dùng tìm ra những cách mới để đáp ứng cùng các nhu cầu và mong muốn đó.</p>`,
    cam: cam('pattern', { x: -1.2, y: 0.2, el: 4, dist: 62 }), lit: 'buys', look: {}, scene: 'pattern',
    fig: "Mười hai tuần mua sắm",
  },
  {
    kicker: '2.2', title: "Các nguyên tắc ảnh hưởng", sub: "bảy nguyên tắc của Cialdini, và các chiến thuật xây dựng trên chúng",
    body: `
      <p class="lede">Nhà tâm lý học Robert Cialdini đã mô tả các <b>nguyên tắc ảnh hưởng</b>: những yếu tố tâm lý khiến người ta tuân theo một yêu cầu. Nhà tiếp thị xây dựng các chiến thuật bán hàng dựa trên chúng.</p>
      ${tbl(['principle', "con người có xu hướng…", "chiến thuật của nhà tiếp thị"], M.CIALDINI.map(p => [`<b>${p.k}</b>`, p.rule, p.tactic]))}
      <p>Trong kỳ thi, hãy gọi tên nguyên tắc từ chiến thuật. Một biểu ngữ “cơ hội cuối cùng” là khan hiếm, không phải đồng thuận; một nha sĩ giới thiệu một loại kem đánh răng là thẩm quyền, không phải yêu thích. Hình làm sáng từng nguyên tắc một.</p>
      <p><b>Với tư cách người mua</b>, cùng danh sách đó là một lá chắn: sự cấp bách, quà tặng miễn phí và một đám đông đánh giá năm sao được thiết kế để thúc đẩy quyết định nhanh hơn. Chậm lại để so sánh giá và tính năng của các sản phẩm cạnh tranh chính là quy trình lý trí ở mục 2.2.</p>`,
    cam: cam('cialdini', { y: 1, el: 32, dist: 50 }), lit: 'principles', look: {}, scene: 'cialdini',
    fig: "Bảy đòn bẩy",
  },
  {
    kicker: '2.3', title: "Vì sao doanh nghiệp nghiên cứu thị trường", sub: "đáng mong muốn, khả thi và bền vững",
    body: `
      <p class="lede"><b>Nghiên cứu thị trường</b> là thu thập thông tin chi tiết về thị trường, sản phẩm và hành vi khách hàng để định hướng các quyết định tiếp thị.</p>
      <p>Các nhà nghiên cứu thu thập hai loại dữ liệu:</p>
      <ul>
        <li><b>Định lượng</b>: những con số có thể đo lường và phân tích. Nó trả lời bao nhiêu, bao nhiêu tiền, bao thường xuyên: trong khảo sát của một nhà sản xuất chai giả định, ${pct(M.QUANT.share, 0)} người mua sắm sẵn sàng trả nhiều hơn cho một chiếc chai nhẹ hơn.</li>
        <li><b>Định tính</b>: các mô tả bằng lời và hình ảnh. Nó trả lời vì sao và như thế nào: một trong số những người mua sắm đó viết, “${M.QUANT.quote}”</li>
      </ul>
      <p>Trước khi dồn nguồn lực lớn vào một <b>sản phẩm mới</b>, doanh nghiệp dùng nghiên cứu để kiểm tra ba điều, ba vòng tròn trong hình:</p>
      <ul>${M.DFV.map(d => `<li><b>${cap(d.k)}</b>: ${d.test}.</li>`).join('')}</ul>
      <p>Một sản phẩm đáng ra mắt nằm ở nơi cả ba vòng chồng lên nhau. Một món đồ khách hàng yêu thích nhưng tốn chi phí sản xuất hơn mức họ chịu trả thì đáng mong muốn và khả thi, nhưng không bền vững.</p>
      <p>Các doanh nghiệp có <b>sản phẩm hiện có</b> cũng nghiên cứu: để theo dõi nhu cầu và mong muốn thay đổi của khách hàng, phát hiện cơ hội đổi mới, và lên kế hoạch giữ hoặc tăng <b>thị phần</b>.</p>`,
    cam: cam('dfv', { y: 0.6, el: 52, dist: 44 }), lit: 'overlap', look: {}, scene: 'dfv',
    fig: "Nơi ba vòng chồng lên nhau",
  },
  {
    kicker: '2.3', title: "Kiểm chứng một giả thuyết", sub: "nghiên cứu thứ cấp và sơ cấp",
    body: `
      <p class="lede">Doanh nghiệp tìm hiểu về khách hàng, đối thủ và bức tranh thị trường, bao gồm các yếu tố <b>PESTEL</b> của nó, từ hai loại nghiên cứu.</p>
      <p><b>Nghiên cứu từ nguồn thứ cấp</b> thu thập thông tin mà người khác đã công bố: các ấn phẩm và cơ sở dữ liệu của chính phủ, thương mại và học thuật. Nó bao gồm quy mô thị trường (tính bằng đô la và số khách hàng), xu hướng, phân khúc và điều thúc đẩy quyết định của khách hàng, kể cả chi tiết về các doanh nghiệp đối thủ. Vì rẻ hơn nghiên cứu sơ cấp quy mô lớn, doanh nghiệp thường bắt đầu từ đây để đánh giá tính bền vững tiềm năng của một sản phẩm.</p>
      <p><b>Nghiên cứu từ nguồn sơ cấp</b> thu thập dữ liệu mới để kiểm chứng một <b>giả thuyết kinh doanh</b>: một giả định về khách hàng, sản phẩm hoặc thị trường, được kiểm chứng trước khi doanh nghiệp cam kết một hướng hành động. Phương pháp tùy theo dữ liệu cần có:</p>
      <ul>
        <li><b>Khảo sát</b>: nhiều dữ liệu định lượng phản ánh quan điểm của một nhóm dân cư.</li>
        <li><b>Nhóm tập trung</b> và <b>phỏng vấn</b> trực tiếp: dữ liệu định tính chuyên sâu từ một vài khách hàng quan tâm, kèm câu hỏi tiếp theo.</li>
        <li><b>Thí nghiệm</b> và <b>quan sát</b>: điều khách hàng làm, không phải điều họ nói, trong môi trường được kiểm soát hoặc tự nhiên.</li>
        <li><b>Thử nghiệm A/B</b>, một loại thí nghiệm: phản ứng của khách hàng thật với hai phương án khả thi.</li>
      </ul>
      <p>Một cửa hàng trực tuyến giả định đoán rằng giao hàng miễn phí bán tốt hơn giảm giá, và cho mỗi nửa số khách truy cập xem một phiên bản của trang thanh toán:</p>
      ${abTable}
      <p>Phiên bản B chuyển đổi ${pct(M.AB_RATE.B)} khách truy cập so với ${pct(M.AB_RATE.A)}: bằng chứng ủng hộ giả thuyết.</p>`,
    cam: cam('research', { x: -1, y: 0.8, el: 30, dist: 68 }), lit: 'abbars', look: {}, scene: 'research',
    fig: "Sáu cách để hỏi",
  },
  {
    kicker: '2.3', title: "Dữ liệu bị lệch", sub: "mẫu, câu hỏi trung lập, và giới hạn của nghiên cứu",
    body: `
      <p class="lede">Nghiên cứu chỉ hữu ích khi dữ liệu phản ánh những người mà doanh nghiệp quan tâm. Hai điều làm nó bị lệch.</p>
      <p><b>Mẫu.</b> Nó phải đủ lớn và có cơ cấu giống nhóm dân cư được nghiên cứu. Thị trấn của một quầy nước ép giả định có ${M.POP_N} khách hàng thường xuyên. Khảo sát ${M.SAMPLE} người ở một quán cà phê trong khuôn viên trường, mẫu đầu tiên trong hình, hầu như chỉ gặp sinh viên; một mẫu công bằng gồm ${M.SAMPLE} người lấy từng nhóm theo tỷ lệ:</p>
      ${sampTable}
      <p><b>Câu hỏi.</b> Cách diễn đạt trung lập tránh đẩy người trả lời về một đáp án. “${M.LEADING.bad}” gợi ra câu trả lời có; “${M.LEADING.good}” thì không.</p>
      <p><b>Ngay cả nghiên cứu tốt cũng có thể bỏ sót.</b> Năm ${M.NEWCOKE.year}, Coca-Cola thay công thức của mình bằng một công thức ngọt hơn đã thắng trong các cuộc thử vị mù quy mô lớn. Nhiều khách hàng nổi giận: các thử nghiệm chỉ đo một ngụm, không đo sự gắn bó của họ với thương hiệu mình biết. Vào tháng 7 năm ${M.NEWCOKE.year}, chưa đầy ba tháng sau thay đổi, công thức gốc quay trở lại với tên Coca-Cola Classic.</p>
      <p>Doanh nghiệp không phải lúc nào cũng dự đoán được khách hàng và thị trường sẽ phản ứng ra sao. Họ thường phải đổi mới và hành động dựa trên dữ liệu hạn chế, không rõ ràng hoặc mâu thuẫn, và tiếp tục thử nghiệm.</p>`,
    cam: cam('bias', { x: -2.4, y: 0.8, el: 36, dist: 76 }), lit: 'sample', look: {}, scene: 'bias',
    fig: "Một mẫu giống thị trấn của nó",
  },
  {
    kicker: '2.3', title: "Trực quan hóa dữ liệu", sub: "biểu đồ phù hợp với luận điểm",
    body: `
      <p class="lede">Biểu đồ giúp các bên liên quan thấy các mẫu hình, xu hướng và hiểu biết sâu trong dữ liệu nghiên cứu, và đưa ra quyết định dựa trên bằng chứng. Doanh nghiệp chọn biểu đồ thể hiện tốt nhất luận điểm của mình.</p>
      <p>Hình cho thấy một thị trường nước ép giả định theo bốn cách:</p>
      <ul>${M.VIZ.map(v => `<li><b>${cap(v.k)}</b>: ${v.shows}. Ở đây, ${v.what}.</li>`).join('')}</ul>
      <p>Hãy đọc từng biểu đồ xem nó có thể cho thấy gì. Biểu đồ cột cho biết Citrus Co. thu về doanh thu cao nhất năm ngoái, ${usd(M.RIVALS[0][1] * 1000)}. Biểu đồ cột xếp chồng cho biết tổng doanh số của chúng ta tăng từ ${usd(M.LINE_TOT[0] * 1000)} lên ${usd(M.LINE_TOT.at(-1) * 1000)}, và sinh tố tăng nhanh nhất, từ ${usd(M.LINES[1][1][0] * 1000)} lên ${usd(M.LINES[1][1].at(-1) * 1000)}. Đồ thị đường cho thấy khách hàng tăng mỗi năm, từ ${M.CUSTOMERS[0].toLocaleString('en-US')} lên ${M.CUSTOMERS.at(-1).toLocaleString('en-US')}. Biểu đồ tròn cho thấy thị phần của chúng ta: ${usd(M.RIVALS[1][1] * 1000)} trên ${usd(M.RIVAL_TOT * 1000)}, tức ${pct(M.SHARE[1][1])}.</p>
      <p>Biểu đồ tròn không thể cho thấy thay đổi theo thời gian, và đồ thị đường là cách kém để so sánh bốn doanh nghiệp trong một năm.</p>`,
    cam: cam('viz', { x: -1.8, y: -1.8, el: 4, dist: 74 }), lit: 'stacked', look: {}, scene: 'viz',
    fig: "Một thị trường, bốn biểu đồ",
  },
  {
    kicker: '2.4', title: "Phát triển sản phẩm", sub: "sáu giai đoạn, từ ý tưởng đến ra mắt",
    body: `
      <p class="lede"><b>Phát triển sản phẩm</b> tạo ra hoặc cải tiến một sản phẩm qua nghiên cứu và lặp lại, thường theo sáu giai đoạn, là các bệ đỡ trong hình.</p>
      <ol>
        <li><b>Hình thành ý tưởng</b>: tạo ý tưởng cho sản phẩm mới hoặc được cải tiến qua nghiên cứu thị trường, nghiên cứu và phát triển kỹ thuật (R&D) và động não.</li>
        <li><b>Kiểm chứng</b>: thử nghiệm ý tưởng với khách hàng tiềm năng, thường bằng một <b>sản phẩm khả dụng tối thiểu (MVP)</b>, một phiên bản cơ bản được làm ra để tìm hiểu xem sản phẩm có thể đạt <b>mức phù hợp sản phẩm-thị trường</b> hay không: nhu cầu của khách hàng đủ lớn để sinh lợi nhuận.</li>
        <li><b>Thiết kế</b>: tìm nguồn vật liệu, chế tạo <b>nguyên mẫu</b>, ước tính chi phí sản xuất và giao hàng, và chốt các tính năng chính: chức năng (cách nó hoạt động), trải nghiệm người dùng, và kích thước, màu sắc và chất lượng. Phản hồi về nguyên mẫu cho thấy ai có khả năng mua và họ phản ứng ra sao với các tính năng.</li>
        <li><b>Truyền thông điệp</b>: chiến lược tiếp thị tổng thể. Một <b>đề xuất giá trị</b> cho biết sản phẩm phục vụ ai, giải quyết vấn đề hay nhu cầu nào, và hơn các lựa chọn thay thế ở điểm nào, dựa trên nghiên cứu. <b>Định vị sản phẩm</b> định hình cách khách hàng nhìn nhận nó so với đối thủ.</li>
        <li><b>Sản xuất</b>: chế tạo nó, dùng phản hồi từ khâu thiết kế; thiết lập quy trình sản xuất và chuỗi cung ứng; điều chỉnh sản lượng khớp với nhu cầu.</li>
        <li><b>Ra mắt</b>: nhận đơn hàng, phân phối sản phẩm cuối cùng, và tiếp thị đến phân khúc mục tiêu.</li>
      </ol>`,
    cam: cam('dev', { x: 0.8, y: 1, el: 30, dist: 66 }), lit: 'mvp', look: {}, scene: 'dev',
    fig: "Sáu giai đoạn",
  },
  {
    kicker: '2.4', title: "Thương hiệu và vòng đời sản phẩm", sub: "nhận diện, sản phẩm không nhãn hiệu, và tiếp thị ở từng giai đoạn",
    body: `
      <p class="lede"><b>Xây dựng thương hiệu</b> phát triển một bản sắc, một <b>thương hiệu</b>, cho một doanh nghiệp hoặc sản phẩm: nó tạo sự khác biệt với đối thủ, nâng cao nhận biết và xây dựng lòng trung thành.</p>
      <p>Bản sắc thương hiệu xuất phát từ tầm nhìn của doanh nghiệp hoặc đề xuất giá trị của sản phẩm: một dịch vụ giao hàng hứa hẹn tốc độ có thể chọn một cái tên và logo gợi sự chuyển động. Nó được thể hiện qua một cái tên, ý tưởng, thuật ngữ, biểu tượng hoặc thiết kế, thường được bảo hộ như một <b>nhãn hiệu</b>. Một số khách hàng quan tâm đến tiết kiệm tiền hơn là thương hiệu, nên doanh nghiệp cũng bán các sản phẩm <b>không nhãn hiệu</b>: trên kệ trong hình, ${usd(M.BRAND.generic)} so với ${usd(M.BRAND.brand)} của thương hiệu.</p>
      <p><b>Vòng đời sản phẩm</b> theo dõi một sản phẩm từ lúc giới thiệu, khi kết thúc phát triển, đến suy thoái, khi nhu cầu của khách hàng thay đổi. Ở mỗi giai đoạn, tiếp thị thích nghi để đối đầu với đối thủ và giữ hoặc tăng thị phần:</p>
      ${tbl(['stage', 'sales', "trọng tâm tiếp thị"], M.PHASES.map(p => [`<b>${p.k}</b>`, p.sales, p.focus]))}
      <p>Ở giai đoạn tăng trưởng, doanh số tăng với tốc độ ngày càng nhanh, sản lượng tăng và đối thủ gia nhập. Ở giai đoạn trưởng thành, thị trường bão hòa, và doanh nghiệp bảo vệ thị phần của mình. Ở giai đoạn suy thoái, khách hàng chuyển sang sản phẩm của đối thủ hoặc các sản phẩm thay thế mới.</p>`,
    cam: cam('plc', { x: -0.3, y: 0.6, el: 6, dist: 82 }), lit: 'cycle', look: {}, scene: 'plc',
    fig: "Tăng, đi ngang, suy giảm",
  },
  {
    kicker: '2.5', title: "Chiến lược định giá", sub: "chi phí, giá trị, đối thủ, và thâm nhập thị trường",
    body: `
      <p class="lede">Một <b>chiến lược định giá</b> quyết định thu bao nhiêu. Mức giá đúng là then chốt cho tính bền vững của doanh nghiệp: nó thu hút và giữ chân khách hàng và tạo ra doanh thu và lợi nhuận.</p>
      <p>Mọi chiến lược đều bắt đầu từ <b>chi phí trên mỗi đơn vị</b> để sản xuất và phân phối sản phẩm. Giá thấp có thể giành thị phần, nhưng một sản phẩm không có lãi nếu giá bằng hoặc thấp hơn chi phí trên mỗi đơn vị. Một chiếc bình nước giả định có chi phí ${usd(M.UNIT)} mỗi đơn vị:</p>
      ${stratTable}
      <ul>
        <li><b>Định giá dựa trên chi phí</b> đặt giá để có một mức lợi nhuận trên mỗi đơn vị đã chọn (giá trừ chi phí trên mỗi đơn vị), mà không cân nhắc giá trị khách hàng cảm nhận hay giá của đối thủ. Nó phù hợp với các doanh nghiệp có chi phí trên mỗi đơn vị rõ ràng mà họ có thể giải thích, như các nhà thầu xây dựng.</li>
        <li><b>Định giá cạnh tranh</b> đặt giá theo giá của đối thủ (khớp giá). Một doanh nghiệp cho rằng sản phẩm của mình khác biệt rõ rệt có thể tính giá cao hơn; doanh nghiệp có sản phẩm không khác biệt có thể định giá bằng hoặc thấp hơn đối thủ để giành thị phần, đánh đổi lợi nhuận trên mỗi đơn vị.</li>
        <li><b>Định giá dựa trên giá trị</b> đặt giá theo điều khách hàng nghĩ sản phẩm đáng giá. Các sản phẩm khác biệt cao hoặc có giá trị độc đáo dùng cách này nhiều nhất.</li>
        <li><b>Định giá thâm nhập</b> đặt một mức giá thấp, có thể thấp hơn chi phí trên mỗi đơn vị, với kế hoạch tăng lên sau (ở đây là ${usd(M.PEN.later)}), để kéo khách hàng nhạy cảm về giá khỏi đối thủ và tăng thị phần nhanh.</li>
      </ul>`,
    cam: cam('price', { x: 1, y: 0.6, el: 4, dist: 52 }), lit: 'pricebar', look: {}, scene: 'price',
    fig: "Bốn mức giá, một chi phí",
  },
  {
    kicker: '2.5', title: "Sức mạnh định giá và luật pháp", sub: "khách hàng nhạy cảm với giá, và điều gì là bất hợp pháp",
    body: `
      <p class="lede"><b>Sức mạnh định giá</b> là khả năng tăng giá mà không mạo hiểm mất thị phần.</p>
      <p>Các doanh nghiệp trong thị trường cạnh tranh cao với ít khác biệt thì có rất ít sức mạnh này, và có thể phải giữ giá thấp nhất có thể. Những doanh nghiệp trong thị trường ít cạnh tranh hơn, hoặc có sản phẩm khác biệt cao, có nhiều hơn, và có thể định giá sinh lợi hơn.</p>
      <p>Sức mạnh định giá cũng phụ thuộc vào mức độ khách hàng phản ứng mạnh với giá, đo bằng <b>độ co giãn của cầu theo giá</b>. Với cầu co giãn (nhạy cảm), tăng giá có thể làm giảm doanh thu vì khách hàng mua ít đi nhiều; giảm giá có thể bán được nhiều hơn nhưng không đủ bù cho mức giá thấp hơn. Với cầu không co giãn (ít nhạy cảm), doanh nghiệp có thể tăng giá an toàn hơn. Hai người bán giả định cùng tăng giá thêm 10%:</p>
      ${powTable}
      <p>Doanh thu là giá × số đơn vị: các hình chữ nhật trong hình. Người bán có khách hàng nhạy cảm mất ${usd(M.REV.before - M.REV.elastic)}; người kia được ${usd(M.REV.inelastic - M.REV.before)}. (Kỳ thi không yêu cầu bạn tính độ co giãn.)</p>
      <p><b>Luật pháp giới hạn sức mạnh định giá:</b></p>
      <ul>${M.LAWS.map(l => `<li><b>${cap(l.k)}</b>, ${l.what}, là ${l.when}.</li>`).join('')}</ul>`,
    cam: cam('power', { y: 0.6, el: 4, dist: 62 }), lit: 'revel', look: {}, scene: 'power',
    fig: "Cùng một đợt tăng giá, hai kết quả",
  },
  {
    kicker: '2.6', title: "Địa điểm và kênh phân phối", sub: "trực tiếp và gián tiếp, và cách chọn",
    body: `
      <p class="lede"><b>Địa điểm</b> là nơi và cách khách hàng nhận một sản phẩm: ở cửa hàng bán lẻ, cửa hàng của công ty, qua thẻ thành viên câu lạc bộ, hoặc trực tuyến.</p>
      <p>Địa điểm được xác định bởi các <b>kênh tiếp thị</b> (hay kênh phân phối) của doanh nghiệp, giai đoạn cuối của chuỗi cung ứng: mọi người và doanh nghiệp cần thiết để đưa một sản phẩm hoàn chỉnh đến khách hàng cuối cùng. Sản phẩm tiêu dùng đi qua các kênh <b>doanh nghiệp đến người tiêu dùng (B2C)</b> như trang web và cửa hàng bán lẻ; sản phẩm của doanh nghiệp đi qua các kênh <b>doanh nghiệp đến doanh nghiệp (B2B)</b> như các nhà phân phối công nghiệp. Một số sản phẩm, như thuốc kê đơn và các sản phẩm có rủi ro về sức khỏe hoặc an toàn, theo luật phải đi qua các kênh cụ thể.</p>
      <p>Một <b>kênh trực tiếp</b> nối doanh nghiệp với khách hàng mà không có trung gian. Một <b>kênh gián tiếp</b> đi qua các trung gian như <b>nhà bán buôn</b> và <b>nhà bán lẻ</b>, mỗi bên mua giá thấp và bán giá cao hơn. Một nhà sản xuất ba lô giả định làm một chiếc ba lô ${usd(M.CHAIN.at(-1)[1])} với chi phí ${usd(M.MAKE)}:</p>
      ${chanTable}
      <p>Doanh nghiệp chọn bằng cách so sánh chi phí và lợi nhuận tiềm năng của từng kênh, trải nghiệm khách hàng mà nó mang lại, và liệu nó có tiếp cận được khách hàng mục tiêu không. Kênh trực tiếp giữ quyền kiểm soát giá và trải nghiệm khách hàng, nhưng có thể tốn kém hơn để thiết lập, tiếp cận ít người hơn, và cần chuyên môn về bán hàng và phân phối. Kênh gián tiếp mượn chuyên môn và mạng lưới của đối tác, giảm chi phí và tiếp cận nhiều khách hàng hơn, dù các nhà phân phối và không gian trên kệ có thể đã bị đối thủ chiếm lĩnh.</p>`,
    cam: cam('place', { y: 0.8, el: 32, dist: 66 }), lit: 'indirect', look: {}, scene: 'place',
    fig: "Hai con đường đến khách hàng",
  },
  {
    kicker: '2.7', title: "Xúc tiến", sub: "hỗn hợp xúc tiến, và tiếp thị kỹ thuật số",
    body: `
      <p class="lede">Một <b>chiến dịch tiếp thị</b> là một nỗ lực phối hợp để quảng bá một sản phẩm bằng một số hoặc cả năm công cụ của <b>hỗn hợp xúc tiến</b>. Mỗi công cụ truyền đạt các thông điệp giúp tạo khác biệt cho sản phẩm, xây dựng lòng trung thành thương hiệu, và tăng doanh số và doanh thu.</p>
      ${tbl(['tool', "ví dụ", "được chọn vì"], M.TOOLS.map(t => [`<b>${t.k}</b>`, t.eg, t.when]))}
      <p>Các công cụ đi theo cách khách hàng quyết định. Một giao dịch mua có hệ quả lớn có thể cần sự tương tác cá nhân, chi tiết: một <b>bài chào hàng</b> là một bài trình bày ngắn về đề xuất giá trị của sản phẩm. Một giao dịch mua thông thường có thể được thực hiện từ một quảng cáo đại chúng hoặc một tờ rơi.</p>
      <p><b>Tiếp thị kỹ thuật số</b> dùng internet và các công cụ số (${list(M.DIGITAL)}) để kết nối và phục vụ khách hàng. Đầu thế kỷ 21, các doanh nghiệp chuyển ngân sách tiếp thị khỏi quảng cáo báo, tạp chí, đài và TV sang các công cụ số. Họ tiếp cận khán giả toàn cầu hoặc các phân khúc mục tiêu với mức cá nhân hóa cao hơn, chi phí thấp hơn.</p>
      <p>Họ cũng thu thập <b>dữ liệu lớn</b>: khách hàng phản hồi ra sao và điều gì khiến họ dễ mua hơn. Một email giả định gửi đến ${M.EMAIL.sent.toLocaleString('en-US')} khách hàng báo lại ${M.EMAIL.opened.toLocaleString('en-US')} lượt mở, ${M.EMAIL.clicked} lượt nhấp và ${M.EMAIL.bought} đơn hàng. Bán hàng cá nhân từng cho phép điều này ở quy mô nhỏ; một quảng cáo TV hay một bảng quảng cáo thì không bao giờ làm được.</p>`,
    cam: cam('promo', { y: 1, el: 32, dist: 66 }), lit: 'tools', look: {}, scene: 'promo',
    fig: "Năm cách để tiếp cận một khách hàng",
  },
];

// ---------- breakdowns: one per assembly ----------
const dat = s => M.dataNow(M.clk(s));
export const PLATES = {
  target: { text: "Khách hàng mục tiêu: người mua mà cả hỗn hợp được thiết kế xoay quanh.", facts: () => [['decisions', M.MIX.map(m => m.k).join(', ')]] },
  mix: { text: "Bốn chữ P, mỗi chữ là một tập hợp quyết định được đưa ra với khách hàng mục tiêu trong tâm trí.", facts: s => { const m = M.MIX[M.mixNow(M.clk(s)).k]; return [['now', m.k], ['decides', m.what], ['topic', m.topic]]; } },
  customers: { text: "Khách hàng, mỗi người là một hồ sơ về các đặc điểm nhân khẩu học và tâm lý học.", facts: () => [['demographic', M.DEMO.join(', ')], ['psychographic', M.PSYCHO.join(', ')]] },
  sources: { text: "Dữ liệu khách hàng đến từ đâu: công cụ số, nghiên cứu truyền thống, và các doanh nghiệp khác bán nó.", facts: s => [['now', dat(s).src.k], ['kind', dat(s).src.kind]] },
  store: { text: "Kho dữ liệu khách hàng của doanh nghiệp. Khi được bảo vệ, nó định hướng tiếp thị; khi không được bảo vệ, nó có thể bị rò rỉ trong một vụ vi phạm.", facts: s => [['state', dat(s).leak > 0.05 ? "bị vi phạm: hồ sơ rò rỉ" : 'collecting']] },
  leak: { text: "Một vụ vi phạm dữ liệu: hồ sơ bị lấy từ một kho không được bảo vệ, dễ bị gian lận và đánh cắp danh tính.", facts: () => [["có nguy cơ", M.SENSITIVE.join(', ')]] },
  shoppers: { text: `${M.SEG_N} người mua sắm được cửa hàng xe đạp khảo sát, phân loại theo tuổi (nhân khẩu học) và lý do đạp xe (tâm lý học).`, facts: () => M.SEGS.map(x => [`${M.SEG_AGE[x.age]}, ${M.SEG_RIDE[x.ride]}`, `${x.n}`]) },
  targetseg: { text: "Phân khúc mục tiêu: những người mua sắm có nhiều khả năng nhất sẽ mua khóa xe và lốp xe đi làm.", facts: () => [['segment', `${M.SEG_AGE[0]}, ${M.SEG_RIDE[0]}`], ['size', `${M.SEGS[M.TARGET].n} of ${M.SEG_N}`]] },
  profile: { text: "Hồ sơ khách hàng: một khách hàng mẫu hư cấu đại diện cho phân khúc mục tiêu.", facts: () => [['name', `${M.PROFILE.name}, ${M.PROFILE.age}`], ...M.PROFILE.lines.map((l, i) => [i ? '' : 'notes', l])] },
  costs: { text: "Chi phí thu hút khách hàng trong năm: quảng cáo, tiếp thị và bán hàng.", facts: () => [['advertising', usd(M.ACQ.ads)], ['marketing', usd(M.ACQ.marketing)], ['sales', usd(M.ACQ.sales)], ['total', usd(M.ACQ_COST)]] },
  cacline: { text: "Chi phí thu hút khách hàng: tổng chi phí thu hút ÷ số khách hàng thu hút được.", facts: () => [['CAC', `${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers} = ${usd(M.CAC)}`], ["khi có giới thiệu", `${usd(M.ACQ_COST)} ÷ ${M.ACQ.customers + M.ACQ.referred} = ${usd(M.CAC_REF)}`]] },
  loyal: { text: `Chi tiêu của một khách hàng trung thành, từng năm: ${usd(M.YEAR_SPEND)} một năm trong ${M.LTV.loyal} năm.`, facts: s => { const t = M.ltvT(M.clk(s)); return [['year', t.toFixed(1)], ["đã chi cho đến nay", usd(Math.round(M.spendAt(t, M.LTV.loyal)))], ["giá trị trọn đời", usd(M.LTV_LOYAL)]]; } },
  once: { text: "Một khách hàng chỉ mua một lần, rời đi sau năm đầu tiên.", facts: () => [["giá trị trọn đời", usd(M.LTV_ONCE)]] },
  buyer: { text: "Một người tiêu dùng đang quyết định: có hệ thống cho một giao dịch lớn, theo thói quen cho một giao dịch nhỏ.", facts: s => { const d = M.decideNow(M.clk(s)); return [['now', d.half ? "một ly cà phê: theo thói quen" : "một ngôi nhà: theo lý trí"]]; } },
  rational: { text: "Quy trình lý trí: có hệ thống, phù hợp với nhu cầu hơn, nhưng tốn thời gian.", facts: () => M.RATIONAL.map((r, i) => [`${i + 1}`, r]) },
  habit: { text: "Giao dịch mua theo thói quen: một bước, không tìm kiếm.", facts: () => [['e.g.', "một ly cà phê trên đường đi làm"]] },
  influences: { text: "Bốn loại yếu tố định hình điều một người tiêu dùng mua.", facts: s => { const f = M.INFLUENCES[M.decideNow(M.clk(s)).inf.k]; return [['now', f.k], ["chẳng hạn", f.eg], ['shape', f.how]]; } },
  buys: { text: "Mỗi lần mua: tuần của nó (thời điểm), bao thường xuyên (tần suất) và kích thước (số lượng).", facts: s => { const w = M.weekAt(M.clk(s)); return [['week', `${Math.min(M.WEEKS, Math.max(1, Math.round(w)))}`], ['buying', M.ROWS[M.stretch(w)]]]; } },
  events: { text: "Hai thay đổi từ bên ngoài: một công nghệ mới, rồi một đạo luật mới.", facts: () => M.EVENTS.map(e => [e[2], e[1]]) },
  principles: { text: "Bảy nguyên tắc ảnh hưởng của Cialdini.", facts: s => { const p = M.CIALDINI[M.cialNow(M.clk(s)).k]; return [['principle', p.k], ['people', p.rule], ['tactic', p.tactic]]; } },
  shopper: { text: "Người tiêu dùng mà các chiến thuật nhắm tới.", facts: () => [] },
  circles: { text: "Ba bài kiểm tra của một sản phẩm mới.", facts: () => M.DFV.map(d => [d.k, d.test]) },
  overlap: { text: "Một sản phẩm đáng ra mắt: đáng mong muốn, khả thi và bền vững cùng lúc.", facts: () => [] },
  secondary: { text: "Nguồn thứ cấp: các ấn phẩm và cơ sở dữ liệu của chính phủ, thương mại và học thuật.", facts: () => [['gives', "quy mô thị trường, xu hướng, phân khúc, đối thủ"], ['cost', "thấp hơn nghiên cứu sơ cấp"]] },
  methods: { text: "Các phương pháp nghiên cứu sơ cấp, xếp theo dữ liệu chúng mang lại: ý kiến hay hành vi, ít người chuyên sâu hay nhiều người.", facts: s => { const m = M.METHODS[M.methNow(M.clk(s)).k]; return [['method', m.k], ['gives', m.data]]; } },
  hyp: { text: "Giả thuyết: giao hàng miễn phí (B) bán tốt hơn giảm giá (A).", facts: () => [["được kiểm chứng bằng", "một thử nghiệm A/B"]] },
  abbars: { text: "Thử nghiệm A/B: mỗi phiên bản được hiển thị cho một nửa số khách truy cập.", facts: () => [['A', `${M.AB.A} trên ${M.AB.visitors} = ${pct(M.AB_RATE.A)}`], ['B', `${M.AB.B} trên ${M.AB.visitors} = ${pct(M.AB_RATE.B)}`]] },
  town: { text: `${M.POP_N} khách hàng của thị trấn: ${M.POP.map(p => `${p.n} ${p.k}`).join(', ')}.`, facts: () => M.POP.map(p => [p.k, pct(p.n / M.POP_N, 0)]) },
  sample: { text: "Một mẫu 10 người: đầu tiên từ một quán cà phê (bị lệch), rồi theo tỷ lệ (công bằng).", facts: s => { const h = M.sampNow(M.clk(s)).half, v = h ? M.FAIR : M.SKEWED; return [['sample', h ? 'fair' : 'café'], ...M.POP.map((p, i) => [p.k, `${v[i]}`])]; } },
  bar: { text: M.VIZ[0].what, facts: () => M.RIVALS.map(([k, v]) => [k, usd(v * 1000)]) },
  stacked: { text: M.VIZ[1].what, facts: () => M.YEARS.map((y, i) => [`${y}`, `${M.LINES.map(([k, v]) => `${k} ${v[i]}`).join(', ')}: ${M.LINE_TOT[i]} nghìn`]) },
  line: { text: M.VIZ[2].what, facts: () => M.YEARS.map((y, i) => [`${y}`, M.CUSTOMERS[i].toLocaleString('en-US')]) },
  pie: { text: M.VIZ[3].what, facts: () => M.SHARE.map(([k, v]) => [k, pct(v)]) },
  stages: { text: "Sáu giai đoạn điển hình của phát triển sản phẩm.", facts: s => { const t = M.STAGES[M.devNow(M.clk(s)).k]; return [['stage', t.k], ['focus', t.focus]]; } },
  mvp: { text: "Sản phẩm thành hình: một MVP ở khâu kiểm chứng, một nguyên mẫu ở khâu thiết kế, sản phẩm hoàn chỉnh ở khâu sản xuất.", facts: s => [['stage', M.STAGES[M.devNow(M.clk(s)).k].k]] },
  cycle: { text: "Doanh số qua vòng đời sản phẩm (giả định, nghìn đơn vị một năm).", facts: s => { const t = M.plcT(M.clk(s)), p = M.phaseAt(t); return [['year', t.toFixed(1)], ['sales', `${Math.round(M.sales(t))} thousand`], ['stage', p.k], ['focus', p.focus]]; } },
  brand: { text: "Một thương hiệu: một cái tên và biểu tượng làm sản phẩm khác biệt và xây dựng lòng trung thành.", facts: () => [['price', usd(M.BRAND.brand)]] },
  generic: { text: "Một sản phẩm không nhãn hiệu: cùng loại sản phẩm nhưng không có thương hiệu, dành cho khách hàng đặt tiết kiệm lên hàng đầu.", facts: () => [['price', usd(M.BRAND.generic)], ['saves', usd(M.SAVE)]] },
  unitcost: { text: "Chi phí trên mỗi đơn vị để sản xuất và phân phối một chai. Mức giá bằng hoặc thấp hơn nó không mang lại lợi nhuận.", facts: () => [["chi phí trên mỗi đơn vị", usd(M.UNIT)]] },
  pricebar: { text: "Mức giá mà mỗi chiến lược đặt ra; màu đỏ phía trên đường chi phí là lợi nhuận trên mỗi đơn vị, bên dưới là khoản lỗ.", facts: s => { const t = M.STRATS[M.priceNow(M.clk(s)).k]; return [['strategy', t.k], ["được ấn định bởi", t.why], ['price', usd(t.price)], ["lợi nhuận trên mỗi đơn vị", usd(t.price - M.UNIT)]]; } },
  revel: { text: "Doanh thu trước (xám) và sau khi tăng giá 10%, khi khách hàng nhạy cảm (co giãn).", facts: () => [['before', usd(M.REV.before)], ['after', usd(M.REV.elastic)]] },
  revin: { text: "Cùng đợt tăng giá khi khách hàng ít nhạy cảm (không co giãn).", facts: () => [['before', usd(M.REV.before)], ['after', usd(M.REV.inelastic)]] },
  maker: { text: `Nhà sản xuất: ${usd(M.MAKE)} để làm mỗi chiếc ba lô.`, facts: () => [["lợi nhuận trực tiếp", usd(M.DIRECT_PROFIT)], ["lợi nhuận gián tiếp", usd(M.INDIRECT_PROFIT)]] },
  direct: { text: "Một kênh trực tiếp: trang web riêng của nhà sản xuất, đến thẳng khách hàng.", facts: () => [['price', usd(M.DIRECT.price)], ["chi phí kênh", `${usd(M.DIRECT.cost)} một đơn vị`], ['units', M.DIRECT.units.toLocaleString('en-US')]] },
  indirect: { text: "Một kênh gián tiếp: một nhà bán buôn và các nhà bán lẻ nằm giữa nhà sản xuất và khách hàng.", facts: () => M.CHAIN.map(([k, p]) => [`${k} bán với giá`, usd(p)]) },
  buyers: { text: "Các khách hàng cuối cùng.", facts: () => [] },
  launchbuyers: { text: "Phân khúc mục tiêu, những khách hàng đầu tiên của sản phẩm đã ra mắt.", facts: () => [] },
  biz: { text: "Doanh nghiệp đang chạy chiến dịch.", facts: () => [] },
  tools: { text: "Năm công cụ của hỗn hợp xúc tiến.", facts: s => { const t = M.TOOLS[M.toolNow(M.clk(s)).k]; return [['tool', t.k], ['e.g.', t.eg], ['for', t.when]]; } },
  audience: { text: "Khách hàng tiềm năng.", facts: () => [["email đã gửi", M.EMAIL.sent.toLocaleString('en-US')], ['opened', M.EMAIL.opened.toLocaleString('en-US')], ['clicked', `${M.EMAIL.clicked}`], ['bought', `${M.EMAIL.bought}`]] },
};
