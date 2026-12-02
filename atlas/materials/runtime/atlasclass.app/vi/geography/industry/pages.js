// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US'), f1 = x => x.toFixed(1), f3 = M.f3, pct = x => `${f1(x)}%`;
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = X => ({ target: [X, 0, 0.6], az: 0, el: 62, dist: 96 });
const EASEL = X => ({ target: [X, 0.6, -2.4], az: 0, el: 54, dist: 104 });
const by = (rows, k) => Object.fromEntries(rows.map(r => [r[k], r])), H = by(M.HDI8, 'name'), Wn = by(M.WOMEN, 'name'), S = by(M.SECTORS, 'name');
const T = { ...by(M.TAKEOFF, 'name'), ...by(M.TAKEOFF, 'country') };
const cu = M.INDUSTRY.copper, dr = M.INDUSTRY.drinks;
const cuP = M.weberPoint(cu.wA, cu.wB, cu.wC), drP = M.weberPoint(dr.wA, dr.wB, dr.wC);
const cuCost = M.weberCost(cuP, cu.wA, cu.wB, cu.wC), drCost = M.weberCost(drP, dr.wA, dr.wB, dr.wC);
const R = M.RICARDO, opp = M.opp;
const blocList = b => b.members.length;
const tierN = k => M.tierCount(M.COVER.to, k), tierN0 = k => M.tierCount(M.COVER.from, k);

export const PAGES = [
  {
    kicker: "Chương 7", title: "Phát triển công nghiệp và kinh tế", sub: "các khu vực kinh tế, các thước đo phát triển và nền kinh tế thế giới",
    body: `
      <p class="lede">Hai thế kỷ rưỡi trước, gần như mọi người trên Trái Đất đều làm nông, và nước giàu nhất có lẽ chỉ giàu hơn nước nghèo nhất vài lần. Công nghiệp, bắt đầu từ nước Anh, đã thay đổi điều đó: nó làm một số nơi giàu hơn các nơi khác rất nhiều, rồi trong năm mươi năm gần đây, lan các nhà máy, văn phòng và trung tâm cuộc gọi khắp thế giới.</p>
      <p>Chương này hỏi các nhà địa lí đo sự không đồng đều đó như thế nào, vì sao nó tồn tại, và các nơi cố gắng thay đổi vị thế của mình trong nền kinh tế thế giới ra sao. Nó bắt đầu từ Cách mạng công nghiệp và cách nó lan ra; mô tả các khu vực của một nền kinh tế và nơi các nhà máy đặt địa điểm; trình bày các thước đo phát triển, kể cả những thước đo về vị trí của phụ nữ trong đó; so sánh các lí thuyết cố giải thích sự phát triển; và theo dõi thương mại, các thể chế của nền kinh tế thế giới và sự dịch chuyển của công nghiệp từ lõi cũ sang châu Á và châu Mỹ Latinh, kết thúc bằng phát triển bền vững.</p>
      <p>Hình là <b>Chỉ số Phát triển Con người</b> (HDI, thước đo sức khỏe, giáo dục và thu nhập của UNDP) của mọi quốc gia, khi nó thay đổi từ ${M.COVER.from} đến ${M.COVER.to}: mỗi quốc gia nổi lên theo giá trị của nó, ${red('red')} nơi rất cao (0.800 trở lên), màu giấy nơi cao, xám nơi trung bình, ${blue('blue')} nơi thấp (dưới 0.550). Năm ${M.COVER.from} có ${tierN0('vhigh')} nước trên bản đồ ở mức rất cao và ${tierN0('low')} ở mức thấp; đến ${M.COVER.to}, là ${tierN('vhigh')} và ${tierN('low')}. HDI của thế giới tăng từ ${f3(M.val(M.WORLD_HDI, 1990))} lên ${f3(M.val(M.WORLD_HDI, 2023))}.</p>
      <table class="data">
        <tr><th>chủ đề</th><th></th></tr>
        <tr><td>7.1</td><td>Cách mạng công nghiệp</td></tr>
        <tr><td>7.2</td><td>Các khu vực kinh tế và mô hình</td></tr>
        <tr><td>7.3</td><td>Các thước đo phát triển</td></tr>
        <tr><td>7.4</td><td>Phụ nữ và phát triển kinh tế</td></tr>
        <tr><td>7.5</td><td>Các lí thuyết phát triển</td></tr>
        <tr><td>7.6</td><td>Thương mại và nền kinh tế thế giới</td></tr>
        <tr><td>7.7</td><td>Những thay đổi do nền kinh tế thế giới</td></tr>
        <tr><td>7.8</td><td>Phát triển bền vững</td></tr>
      </table>
      <p>Chương 7 chiếm khoảng 12–17% bài thi AP Human Geography.</p>`,
    cam: { target: [ST.cover, 0, -2.4], az: 0, el: 60, dist: 88 }, lit: 'vhigh', look: {}, scene: 'cover',
    fig: "Phát triển con người, 1990–2023",
  },
  {
    kicker: '7.1', title: "Cách mạng công nghiệp", sub: "từ các nhà máy dệt của nước Anh ra thế giới",
    body: `
      <p class="lede">Cách mạng công nghiệp, bước chuyển từ dụng cụ cầm tay sang máy móc chạy bằng nước, than và hơi nước, bắt đầu ở Anh vào cuối thế kỷ mười tám và lan ra ngoài, trước hết qua châu Âu và Bắc Mỹ rồi đến phần còn lại của thế giới, tạo ra một khoảng cách giữa các xã hội công nghiệp và phi công nghiệp mà phần còn lại của chương này nói đến.</p>
      <p><b>Vì sao nước Anh đi trước.</b> Anh có <b>than và quặng sắt</b> gần nhau, <b>vốn</b> từ buôn bán hải ngoại và một hệ thống ngân hàng để cho vay, một <b>cuộc cách mạng nông nghiệp</b> và việc rào đất giải phóng lao động nông nghiệp cho các thị trấn, sông và kênh đào để vận chuyển rẻ, một chính phủ ổn định bảo vệ tài sản và bằng sáng chế, và các <b>thuộc địa</b> cung cấp nguyên liệu và mua hàng thành phẩm. Ngành bông dẫn đầu: máy kéo sợi jenny của James Hargreaves (khoảng ${M.INVENT.jenny}), máy kéo sợi chạy bằng sức nước của Richard Arkwright (${M.INVENT.frame}) và động cơ hơi nước cải tiến của James Watt (cấp bằng sáng chế ${M.INVENT.watt}) đưa việc kéo sợi vào các <b>nhà máy</b>, trước hết bên các dòng sông chảy xiết, rồi, nhờ hơi nước, đến các mỏ than. Manchester trở thành thành phố công nghiệp đầu tiên. Đường sắt theo sau: tuyến đường sắt Liverpool–Manchester khai trương năm ${M.INVENT.rail}.</p>
      <p><b>Khuếch tán.</b> Công nghiệp lan ra bằng <b>di dời</b> (kĩ sư và máy móc Anh chuyển ra nước ngoài, thường vi phạm luật nhằm giữ họ ở nhà) và bằng <b>mở rộng</b> đến những nơi có than, vốn và thị trường. W. W. Rostow xác định thời điểm “cất cánh” kinh tế của từng nước:</p>
      <table class="data">
        <tr><th>nước</th><th>cất cánh (Rostow)</th></tr>
        ${M.TAKEOFF.map(t => `<tr><td>${t.name}</td><td>${t.a}${t.b ? `–${t.b}` : ' on'}</td></tr>`).join('')}
      </table>
      <p>(Rostow, <i>The Stages of Economic Growth</i>, 1960; các mốc của ông chỉ là ước chừng và còn tranh luận.) Nhật Bản công nghiệp hóa sau cuộc Duy tân Minh Trị năm ${M.INVENT.meiji}, nước phi phương Tây đầu tiên làm được điều này, bằng cách chủ động sao chép công nghệ phương Tây.</p>
      <p><b>Nguyên liệu và chủ nghĩa thực dân.</b> Các nhà máy cần bông, cao su, đay, dầu cọ và kim loại nhiều hơn rất nhiều so với những gì châu Âu trồng hoặc khai thác, và các nhà nước công nghiệp dùng đế quốc của mình để có chúng: bông do nô lệ trồng ở miền Nam nước Mỹ (nó bùng nổ sau máy tỉa hạt bông của Eli Whitney năm ${M.INVENT.gin}), bông và đay từ Ấn Độ, cao su từ Congo dưới chế độ lao động cưỡng bức. Các thuộc địa cũng là <b>thị trường</b>: vải Anh rẻ làm các thợ dệt thủ công của Ấn Độ không cạnh tranh nổi. Các ước tính của Paul Bairoch cho thấy kết quả:</p>
      <table class="data">
        <tr><th>tỉ trọng sản xuất chế tạo thế giới</th>${M.MFG.uk.map(([y]) => `<th>${y}</th>`).join('')}</tr>
        <tr><td>Anh</td>${M.MFG.uk.map(([, v]) => `<td>${v}%</td>`).join('')}</tr>
        <tr><td>Ấn Độ</td>${M.MFG.india.map(([, v]) => `<td>${v}%</td>`).join('')}</tr>
        <tr><td>Trung Quốc</td>${M.MFG.china.map(([, v]) => `<td>${v}%</td>`).join('')}</tr>
        <tr><td>Hoa Kỳ</td>${M.MFG.us.map(([, v]) => `<td>${v}%</td>`).join('')}</tr>
      </table>
      <p>(Bairoch, 1982, trong Kennedy, <i>The Rise and Fall of the Great Powers</i>, 1987. Là các ước tính, không phải số đo.)</p>
      <p><b>Hệ quả.</b> Công nghiệp kéo người vào thành phố (đô thị hóa), đẩy các nước qua giai đoạn 2 của quá trình chuyển đổi dân số, tạo ra một giai cấp công nhân và, như phản ứng, các công đoàn và những tư tưởng chính trị mới; nó làm ô nhiễm không khí và nước; và nó giúp các nhà nước công nghiệp chinh phục phần lớn châu Phi và nhiều vùng châu Á vào năm 1914. Bản đồ công nghiệp mà nó vẽ ra (nước Anh, Tây Bắc Âu, đông bắc Hoa Kỳ, Nhật Bản) vẫn là bản đồ của <b>lõi</b> cũ.</p>
      <p>Hình: bản đồ từ ${M.IR.from} đến ${M.IR.to}. Mỗi quốc gia nổi lên ${red('red')} từ thời điểm cất cánh của nó; các tuyến ${blue('blue')} chở nguyên liệu đến các cảng của châu Âu. Trên giấy kẻ ô, tỉ trọng sản xuất chế tạo thế giới của Anh (${red('red')}) tăng lên trong khi của Ấn Độ (${blue('blue')}) sụp đổ.</p>`,
    cam: EASEL(ST.ir), lit: 'takeoff', look: {}, scene: 'ir',
    fig: "Công nghiệp lan ra từ nước Anh",
  },
  {
    kicker: '7.2', title: "Các khu vực kinh tế và mô hình", sub: "người ta làm gì, và công nghiệp đặt ở đâu",
    body: `
      <p class="lede">Việc làm của một nền kinh tế chia thành các khu vực, và khi một nước phát triển, lao động của nó chuyển từ khu vực đầu sang các khu vực sau. Một nhà máy đặt ở đâu tùy vào chi phí vận chuyển những gì nó dùng và những gì nó làm ra, chi phí lao động, và việc ở gần các công ty khác.</p>
      <p><b>Các khu vực.</b> Khu vực <b>sơ cấp</b> lấy tài nguyên từ trái đất: nông nghiệp, ngư nghiệp, lâm nghiệp, khai khoáng. Khu vực <b>thứ cấp</b> chế biến chúng: sản xuất chế tạo, xây dựng, tiện ích. Khu vực <b>tam cấp</b> cung cấp <b>dịch vụ</b>: bán lẻ, vận tải, chăm sóc sức khỏe, du lịch. Một số nhà địa lí tách ra khu vực <b>bậc bốn</b> (thông tin và tri thức: nghiên cứu, tài chính, phần mềm, tư vấn) và <b>bậc năm</b> (các quyết định cấp cao nhất: giám đốc điều hành, quan chức chính phủ cấp cao, hiệu trưởng các trường đại học và phòng thí nghiệm nghiên cứu).</p>
      <table class="data">
        <tr><th>tỉ trọng việc làm, ${M.SECTOR_YEAR}</th><th>sơ cấp</th><th>thứ cấp</th><th>tam cấp</th></tr>
        ${M.SECTORS.map(r => `<tr><td>${r.name}</td><td>${pct(r.p)}</td><td>${pct(r.s)}</td><td>${pct(r.t)}</td></tr>`).join('')}
      </table>
      <p>(Ước tính theo mô hình của ILO, qua Ngân hàng Thế giới. Nông nghiệp đại diện cho khu vực sơ cấp, công nghiệp cho thứ cấp, dịch vụ cho phần còn lại.) Mô hình: ở các nước kém phát triển nhất, đa số người dân làm nông; các nước đang công nghiệp hóa như Trung Quốc có tỉ trọng thứ cấp lớn nhất; ở các nước phát triển nhất, khoảng ba phần tư hoặc hơn làm dịch vụ, và ít hơn một trên năm mươi người làm nông. Ngay cả ở Đức, một cường quốc công nghiệp, chỉ ${pct(S['Germany'].s)} việc làm là công nghiệp.</p>
      <p><b>Điểm chuyển tải (break-of-bulk point).</b> <b>Điểm chuyển tải</b> là nơi hàng hóa được chuyển từ phương thức vận tải này sang phương thức khác: tàu sang tàu hỏa hay xe tải ở cảng, tàu hỏa sang xe tải ở bãi đường sắt. Vì hàng phải được xử lí ở đó dù sao đi nữa, công nghiệp thường đặt ở các điểm này: nhà máy lọc dầu, nhà máy thép và nhà máy lắp ráp tụ tập ở các cảng như Rotterdam, Singapore và Thượng Hải. Container hóa làm việc chuyển tải rẻ đi rất nhiều.</p>
      <p><b>Lí thuyết chi phí tối thiểu của Weber.</b> Alfred Weber (1909) lập luận rằng một công ty đặt ở nơi tổng chi phí của nó thấp nhất, xét ba yếu tố:</p>
      <p>1. <b>Vận tải</b>, quan trọng nhất: chi phí chuyển đầu vào đến nhà máy và sản phẩm đến thị trường, theo trọng lượng và khoảng cách. Trong một ngành <b>giảm khối lượng (bulk-reducing)</b>, đầu vào nặng hơn sản phẩm, nên nhà máy đặt gần đầu vào: luyện đồng (quặng phần lớn là đá thải), xưởng cưa, nhà máy giấy, tuyển quặng. Trong một ngành <b>tăng khối lượng (bulk-gaining)</b>, sản phẩm nặng hơn (thường vì thêm một đầu vào có ở khắp nơi như nước), nên nhà máy đặt gần thị trường: đóng chai nước ngọt và bia, trộn xi măng. Hàng dễ hỏng (bánh mì, báo) cũng đặt gần thị trường.</p>
      <p>2. <b>Lao động</b>: một địa điểm có lao động rẻ hoặc có tay nghề có thể kéo nhà máy ra khỏi điểm có chi phí vận tải thấp nhất, nếu khoản tiết kiệm lớn hơn cước phí phụ thêm. Đó là lí do các ngành sử dụng nhiều lao động như may mặc chuyển đến các nước lương thấp.</p>
      <p>3. <b>Tập trung (agglomeration)</b>: các công ty tụ lại cùng nhau chia sẻ nhà cung cấp, lao động có tay nghề và hạ tầng, làm giảm chi phí (các hãng ô tô của Detroit ngày xưa; Thung lũng Silicon bây giờ). Tập trung quá mức dẫn đến <b>phân tán (deglomeration)</b>: tắc nghẽn, giá thuê và lương cao đẩy các công ty ra ngoài.</p>
      <p>Trong vùng giả định của hình, các đầu vào cách nhau ${M.WEBER.B[0]} km và thị trường cách mỗi đầu vào ${Math.round(M.dKm(M.WEBER.A, M.WEBER.C))} km. Luyện đồng dùng ${cu.wA} tấn quặng và ${cu.wB} tấn than cho mỗi tấn đồng: sức kéo của quặng lớn hơn hai thứ kia cộng lại, nên địa điểm chi phí thấp nhất là mỏ, với ${cuCost.toFixed(0)} USD một tấn (ở mức ${M.WEBER.RATE} USD mỗi tấn-km). Đóng chai dùng ${dr.wA} tấn xi-rô và ${dr.wB} tấn lon cho mỗi tấn đồ uống: địa điểm chi phí thấp nhất là thị trường, với ${drCost.toFixed(0)} USD.</p>
      <p><b>Hạn chế.</b> Weber giả định một đồng bằng bằng phẳng, đồng nhất, một thị trường, và chi phí vận tải tăng đều theo khoảng cách. Ngày nay vận tải rẻ so với các chi phí khác, chính phủ đưa ra ưu đãi thuế và trợ cấp, nhiều công ty là <b>tự do về địa điểm (footloose)</b> (các công ty công nghệ cao và dịch vụ có đầu vào và sản phẩm nhẹ), và các chuỗi cung ứng toàn cầu chia một sản phẩm ra nhiều địa điểm.</p>
      <p>Hình: bên trái, tỉ trọng việc làm ở từng khu vực, ${M.SECTOR_YEAR}, dựng từng khu vực một (xám sơ cấp, ${blue('blue')} thứ cấp, ${red('red')} tam cấp). Bên phải, tam giác của Weber: mỗi thanh kéo bằng số tấn của nó, và nhà máy ${red('red')} trượt từ mỏ đến thị trường khi ngành chuyển từ giảm khối lượng sang tăng khối lượng.</p>`,
    cam: { target: [ST.sectors - 3.0, 3.0, 0], az: 0, el: 16, dist: 72 }, lit: 'factory', look: {}, scene: 'sectors',
    fig: "Các khu vực và tam giác của Weber",
  },
  {
    kicker: '7.3', title: "Các thước đo phát triển", sub: "thu nhập, cơ cấu, bất bình đẳng và HDI",
    body: `
      <p class="lede">Phát triển là quá trình cải thiện điều kiện vật chất của con người, và không có một con số nào nắm bắt được nó. Các nhà địa lí kết hợp các thước đo kinh tế (sản lượng và thu nhập), các thước đo xã hội (sức khỏe và giáo dục) và các thước đo bất bình đẳng, mỗi thước đều có giới hạn.</p>
      <p><b>Các thước đo kinh tế.</b> <b>Tổng sản phẩm quốc nội (GDP)</b> là giá trị của mọi hàng hóa và dịch vụ cuối cùng được sản xuất trong một nước trong một năm. <b>Tổng sản phẩm quốc dân (GNP)</b>, nay thường gọi là <b>thu nhập quốc dân (GNI)</b>, tính những gì cư dân và công ty của một nước kiếm được, ở trong nước hay ở nước ngoài. Chia cho dân số và điều chỉnh theo <b>sức mua tương đương (PPP)</b>, tức chi phí sinh hoạt, GNI bình quân đầu người so sánh thu nhập trung bình. <b>Cơ cấu khu vực</b> của một nền kinh tế (7.2) là một thước đo khác: càng nhiều người làm nông, nước càng kém phát triển, như một quy luật. Tuy nhiên các số liệu chính thức bỏ sót <b>kinh tế phi chính thức</b>, những công việc không đóng thuế và không đăng ký như bán hàng rong, làm thuê theo ngày và gia công tại nhà, mà ILO ước tính sử dụng khoảng 58% lao động thế giới, và phần lớn ở các nước thu nhập thấp.</p>
      <p><b>Phân phối thu nhập.</b> Giá trị trung bình che giấu cách thu nhập được chia. <b>Hệ số Gini</b> chạy từ 0 (mọi người có thu nhập như nhau) đến 1 (một người có tất cả):</p>
      <table class="data">
        <tr><th>nước</th>${M.GINI.map(([c]) => `<th>${c}</th>`).join('')}</tr>
        <tr><td>Gini (năm khảo sát)</td>${M.GINI.map(([, y, g]) => `<td>${g.toFixed(2)} (${y})</td>`).join('')}</tr>
      </table>
      <p>(Nền tảng Nghèo đói và Bất bình đẳng của Ngân hàng Thế giới.)</p>
      <p><b>Các thước đo xã hội.</b> Khi các nước phát triển, <b>tổng tỉ suất sinh</b> và <b>tỉ suất tử vong ở trẻ sơ sinh</b> giảm, còn <b>tỉ lệ biết chữ</b>, nhập học và tuổi thọ tăng. Chúng bám sát sự phát triển vì phản ánh cùng lúc chăm sóc sức khỏe, giáo dục, vị thế của phụ nữ và thu nhập.</p>
      <p><b>Chỉ số Phát triển Con người.</b> HDI của Chương trình Phát triển Liên Hợp Quốc (từ 1990) kết hợp ba khía cạnh, mỗi khía cạnh được quy về một chỉ số từ 0 đến 1 giữa các mốc cố định: cuộc sống dài và khỏe mạnh (tuổi thọ lúc sinh, từ ${M.GOAL.le[0]} đến ${M.GOAL.le[1]} năm), tri thức (số năm đi học kì vọng của một đứa trẻ, tối đa ${M.GOAL.eys}, và số năm đi học trung bình của người lớn, tối đa ${M.GOAL.mys}), và mức sống tử tế (GNI bình quân đầu người, PPP, theo thang logarit từ ${n(M.GOAL.gni[0])} USD đến ${n(M.GOAL.gni[1])} USD). HDI là <b>trung bình nhân</b> của ba chỉ số: một nước không thể bù đắp sức khỏe kém bằng thu nhập cao.</p>
      <table class="data">
        <tr><th>2023</th><th>tuổi thọ</th><th>số năm đi học kì vọng / trung bình</th><th>GNI bình quân đầu người (PPP, USD)</th><th>HDI</th><th>hạng</th></tr>
        ${M.HDI8.map(r => `<tr><td>${r.name}</td><td>${f1(r.le)}</td><td>${f1(r.eys)} / ${f1(r.mys)}</td><td>${n(r.gni)}</td><td>${f3(r.hdi)}</td><td>${r.rank}</td></tr>`).join('')}
      </table>
      <p>(UNDP, <i>Human Development Report 2025</i>, số liệu năm 2023, của 193 nước.) Các nhóm: rất cao, 0.800 trở lên; cao, 0.700–0.799; trung bình, 0.550–0.699; thấp, dưới 0.550.</p>
      <p><b>Hạn chế.</b> HDI là một giá trị trung bình quốc gia: nó che giấu khoảng cách giữa các vùng, giữa thành thị và nông thôn, giữa giàu và nghèo. <b>HDI điều chỉnh theo bất bình đẳng</b> trừ bớt từng khía cạnh theo mức chia không đều: ${f3(H['United States'].hdi)} của Hoa Kỳ giảm xuống ${f3(H['United States'].ihdi)}, ${f3(H['Brazil'].hdi)} của Brazil xuống ${f3(H['Brazil'].ihdi)}. Nó cũng bỏ qua tự do chính trị, môi trường và lao động không được trả công. <b>Chỉ số Bất bình đẳng Giới</b> (7.4) đo khoảng cách giữa phụ nữ và nam giới.</p>
      <p>Hình: với mỗi quốc gia, ba chỉ số của nó (xám: sức khỏe, giáo dục, thu nhập), rồi HDI ${red('red')}, trung bình nhân của chúng, rồi HDI điều chỉnh theo bất bình đẳng ${blue('blue')}, luôn thấp hơn.</p>`,
    cam: { target: [ST.measures, 3.0, 0], az: 0, el: 8, dist: 64 }, lit: 'hdibar', look: {}, scene: 'measures',
    fig: "HDI và các thành phần của nó",
  },
  {
    kicker: '7.4', title: "Phụ nữ và phát triển kinh tế", sub: "khoảng cách về việc làm, thu nhập, sức khỏe và quyền lực",
    body: `
      <p class="lede">Vai trò của phụ nữ thay đổi khi các nước phát triển, nhưng không đồng đều: phụ nữ làm phần lớn công việc không được trả công của thế giới, kiếm được ít hơn nam giới ở hầu như mọi nơi, và ở nhiều nước bị loại khỏi công việc có lương, trường học hoặc chính trị. Thu hẹp những khoảng cách đó tự nó là phát triển.</p>
      <p><b>Đo khoảng cách.</b> <b>Chỉ số Bất bình đẳng Giới (GII)</b> của UNDP chạy từ 0 (phụ nữ và nam giới được đối xử ngang nhau) đến 1 (bất bình đẳng đến mức tối đa) qua ba khía cạnh: <b>sức khỏe sinh sản</b> (số ca tử vong mẹ trên 100,000 ca sinh sống, và số ca sinh trên 1,000 phụ nữ tuổi 15–19), <b>trao quyền</b> (tỉ lệ ghế của phụ nữ trong quốc hội, và tỉ lệ phụ nữ và nam giới có học vấn trung học ở mức nào đó) và <b>thị trường lao động</b> (tỉ lệ tham gia lực lượng lao động của phụ nữ và nam giới). ${f3(M.GII_BEST.gii)} của Đan Mạch là thấp nhất.</p>
      <table class="data">
        <tr><th>2023</th><th>lực lượng lao động, nữ / nam</th><th>tử vong mẹ</th><th>quốc hội, nữ</th><th>GII (hạng)</th></tr>
        ${M.WOMEN.map(r => `<tr><td>${r.name}</td><td>${f1(r.f)}% / ${f1(r.m)}%</td><td>${n(r.mmr)}</td><td>${f1(r.seats)}%</td><td>${f3(r.gii)} (${r.rank})</td></tr>`).join('')}
      </table>
      <p>(UNDP, <i>Human Development Report 2025</i>; tử vong mẹ trên 100,000 ca sinh sống; Yemen xếp cuối trong ${Wn['Yemen'].rank} nước được GII xếp hạng.) Chỉ riêng tỉ lệ tham gia thì gây hiểu lầm: ở Nigeria ${pct(Wn['Nigeria'].f)} phụ nữ đi làm, chủ yếu trong nông nghiệp tự cấp và buôn bán phi chính thức, nhưng tỉ lệ tử vong mẹ và tỉ lệ rất nhỏ phụ nữ trong quốc hội khiến nước này có một trong những GII tệ nhất. Ở Ai Cập và Yemen rất ít phụ nữ làm việc có lương.</p>
      <p><b>Vai trò thay đổi.</b> Khi các nước công nghiệp hóa và đô thị hóa, nhiều phụ nữ hơn đi học, kết hôn muộn hơn, sinh ít con hơn và nhận việc làm có lương. Các nhà máy xuất khẩu (7.7) thường chủ yếu thuê phụ nữ trẻ: công nhân may của Bangladesh, các dây chuyền lắp ráp maquiladora của Mexico. Những công việc đó mang lại thu nhập và sự độc lập nhưng cũng là lương thấp, giờ làm dài và nhà xưởng không an toàn. Rào cản vẫn còn ở khắp nơi: <b>chênh lệch thu nhập</b>, công việc chăm sóc không được trả công, các luật hạn chế điều phụ nữ được sở hữu hay làm, và “trần kính” ở các vị trí bậc năm.</p>
      <p><b>Tín dụng vi mô.</b> <b>Khoản vay vi mô</b> là những khoản vay nhỏ, thường dưới vài trăm đô la, cho những người quá nghèo đối với ngân hàng thông thường, để bắt đầu hoặc phát triển một việc kinh doanh nhỏ. Muhammad Yunus bắt đầu cho vay ở Bangladesh năm ${M.GRAMEEN.project}; <b>Ngân hàng Grameen</b> trở thành ngân hàng năm ${M.GRAMEEN.bank}, gần như chỉ cho phụ nữ vay, và dựa vào các nhóm người vay bảo lãnh cho nhau thay vì tài sản thế chấp. Yunus và ngân hàng cùng nhận giải Nobel Hòa bình năm ${M.GRAMEEN.nobel}. Các nhà phê bình lưu ý lãi suất cao, người vay lấy khoản vay mới để trả khoản cũ, và các nghiên cứu cẩn thận cho thấy tác động đến nghèo đói nhỏ hơn mong đợi; những người ủng hộ chỉ ra quyền kiểm soát tiền trong hộ gia đình của phụ nữ lớn hơn.</p>
      <p>Hình: tỉ lệ tham gia lực lượng lao động của phụ nữ (${red('red')}) bên cạnh của nam giới (${blue('blue')}), GII của từng quốc gia ở phía trên; ở bên phải, một tổ chức tín dụng vi mô (${blue('blue')}) cho sáu phụ nữ vay, và mỗi khoản vay được trả lại.</p>`,
    cam: { target: [ST.women - 1.4, 2.6, 0.2], az: 0, el: 18, dist: 62 }, lit: 'women', look: {}, scene: 'women',
    fig: "Phụ nữ đi làm",
  },
  {
    kicker: '7.5', title: "Các lí thuyết phát triển", sub: "các giai đoạn, hệ thống và sự phụ thuộc",
    body: `
      <p class="lede">Vì sao một số nước giàu còn một số nước nghèo, và các nước nghèo có đuổi kịp được không? Rostow cho rằng mọi quốc gia đều leo cùng một chiếc cầu thang; Wallerstein và các nhà lý thuyết phụ thuộc cho rằng chính nền kinh tế thế giới giữ một số nước ở đáy.</p>
      <p><b>Các giai đoạn tăng trưởng kinh tế của Rostow</b> (1960). W. W. Rostow, nhà kinh tế người Mỹ viết trong thời Chiến tranh Lạnh, mô tả năm giai đoạn:</p>
      <table class="data">
      <tr><th>giai đoạn</th><th></th></tr>
      ${M.STAGES.map((s, k) => `<tr><td>${k + 1}. ${s.name}</td><td>${s.what}</td></tr>`).join('')}
      </table>
      <p>Anh cất cánh vào ${T['Great Britain'].a}–${T['Great Britain'].b}, Hoa Kỳ vào ${T['United States'].a}–${T['United States'].b}, Nhật Bản vào ${T['Japan'].a}–${T['Japan'].b} (7.1). Mô hình này là một lý thuyết <b>hiện đại hóa</b>: các nước nghèo nên tiết kiệm, đầu tư, buôn bán và đi theo con đường của các nước giàu. <b>Những phê phán:</b> nó dựa trên kinh nghiệm của Hoa Kỳ và Tây Âu; nó giả định mọi nước xuất phát từ cùng một điểm, bỏ qua chủ nghĩa thực dân vốn xây dựng sự cất cánh của các nước giàu một phần trên tài nguyên của các nước nghèo; nó coi tiêu dùng đại trà là đích đến, bỏ qua những giới hạn về môi trường; và nó nói rất ít về lý do một số nước không bao giờ cất cánh.</p>
      <p><b>Lý thuyết hệ thống thế giới của Wallerstein</b> (${M.WALLERSTEIN}). Immanuel Wallerstein lập luận rằng từ những năm 1500 đã có một nền kinh tế tư bản chủ nghĩa duy nhất trên thế giới, không chia thành các nước riêng rẽ ở những giai đoạn riêng rẽ mà thành các tầng liên kết với nhau:</p>
      <p>• <b>trung tâm</b>: lương cao, công nghệ cao, sản xuất thâm dụng vốn, và nắm quyền kiểm soát tài chính và thương mại;<br>• <b>ngoại vi</b>: lương thấp, lao động thâm dụng sức người, nguyên liệu thô và hàng hóa đơn giản để xuất khẩu, thường là các thuộc địa cũ;<br>• <b>bán ngoại vi</b>: các nước đang công nghiệp hóa, bị trung tâm bóc lột trong khi bóc lột ngoại vi, như Trung Quốc, Ấn Độ, Brazil và Mexico.</p>
      <p>Của cải chảy từ ngoại vi về trung tâm vì trung tâm bán hàng hóa giá trị cao và mua hàng hóa giá trị thấp. Các nước có thể dịch chuyển: Hàn Quốc đã vươn từ ngoại vi lên trung tâm trong vòng một đời người. Các nhà phê phán cho rằng mô hình này quá tập trung vào kinh tế, xem nhẹ văn hóa và chính trị, và khó vạch ranh giới giữa các tầng.</p>
      <p><b>Lý thuyết phụ thuộc.</b> Raúl Prebisch, Andre Gunder Frank và những người khác lập luận rằng chủ nghĩa thực dân khiến các nước nghèo <b>phụ thuộc</b>: nền kinh tế của họ được xây dựng để xuất khẩu nguyên liệu thô cho kẻ thực dân, và độc lập không làm thay đổi điều đó. Vì theo thời gian nguyên liệu thô mua được ngày càng ít hàng chế tạo (tỉ lệ trao đổi thương mại xấu đi), ngoại vi vẫn nghèo; muốn phát triển phải phá vỡ sự phụ thuộc, chẳng hạn bằng thay thế nhập khẩu (tự sản xuất trong nước những gì trước đây phải nhập), như các chính phủ châu Mỹ Latinh đã thử từ thập niên 1950 đến thập niên 1980.</p>
      <p><b>Phụ thuộc vào hàng hóa thô.</b> Một nước phụ thuộc vào hàng hóa thô khi các mặt hàng thô chiếm phần lớn xuất khẩu (UNCTAD dùng ngưỡng hơn 60% xuất khẩu hàng hóa): đồng của Zambia, dầu mỏ của Nigeria, ca cao của Côte d’Ivoire. Những nền kinh tế như vậy lên xuống theo giá thế giới, và thu nhập từ xuất khẩu thường rơi vào tay một số ít người. <b>Lời nguyền tài nguyên</b> là nghịch lý rằng các mỏ giàu có thường đem lại tăng trưởng chậm hơn, tham nhũng và xung đột.</p>
      <p>Hình: một cách phân loại phổ biến của hệ thống thế giới (${red('red')} trung tâm, bán ngoại vi màu giấy, ${blue('blue')} ngoại vi; lý thuyết không đưa ra danh sách chính thức), với hàng thô đi về trung tâm (${blue('blue')}) và hàng thành phẩm quay lại (${red('red')}); phía trước là năm bậc thang của Rostow, một quốc gia (${red('red')}) đang leo lên.</p>`,
    cam: { target: [ST.theory, 0, 5.2], az: 0, el: 52, dist: 118 }, lit: 'core', look: {}, scene: 'theory',
    fig: "Trung tâm, ngoại vi và chiếc cầu thang của Rostow",
  },
  {
    kicker: '7.6', title: "Thương mại và nền kinh tế thế giới", sub: "lợi thế so sánh, các thể chế và các khối",
    body: `
      <p class="lede">Các nước buôn bán với nhau vì mỗi nơi một khác, và thương mại cho phép mỗi nơi chuyên môn hóa. Từ năm 1945, nhất là từ thập niên 1980, các thể chế và hiệp định quốc tế đã hạ thấp rào cản đối với thương mại và vốn, gắn các nền kinh tế vào nhau, đến mức một cuộc khủng hoảng ở một nước giờ đây lan sang tất cả.</p>
      <p><b>Tính bổ sung</b> (Edward Ullman): thương mại xảy ra khi nơi này dư thừa thứ mà nơi khác thiếu: dầu mỏ đổi lúa mì, cà phê đổi máy móc. <b>Lợi thế so sánh</b> (David Ricardo, 1817): một nước có lợi khi chuyên làm thứ mà mình phải hy sinh ít nhất, ngay cả khi nước khác làm mọi thứ hiệu quả hơn. Ví dụ của chính Ricardo, tính bằng số năm lao động:</p>
      <table class="data">
      <tr><th></th><th>vải</th><th>rượu vang</th></tr>
      <tr><td>Anh</td><td>${R.england.cloth}</td><td>${R.england.wine}</td></tr>
      <tr><td>Bồ Đào Nha</td><td>${R.portugal.cloth}</td><td>${R.portugal.wine}</td></tr>
      </table>
      <p>Bồ Đào Nha làm cả hai thứ rẻ hơn (có <b>lợi thế tuyệt đối</b> ở cả hai). Nhưng một đơn vị rượu vang khiến Bồ Đào Nha phải bỏ ${opp('portugal', 'wine').toFixed(2)} đơn vị vải và Anh phải bỏ ${opp('england', 'wine').toFixed(2)}, nên Bồ Đào Nha nên làm rượu vang; một đơn vị vải khiến Anh phải bỏ ${opp('england', 'cloth').toFixed(2)} rượu vang và Bồ Đào Nha phải bỏ ${opp('portugal', 'cloth').toFixed(2)}, nên Anh nên làm vải. Mỗi nước đổi lấy hàng của nước kia, và cả hai cuối cùng đều có nhiều hơn cả hai thứ.</p>
      <p><b>Các chính sách tân tự do.</b> Từ thập niên 1980, nhiều chính phủ chuyển sang <b>chủ nghĩa tân tự do</b>: thương mại tự do, tư nhân hóa các doanh nghiệp nhà nước, bãi bỏ quy định và giảm chi tiêu của chính phủ. Các nước nghèo trong cuộc khủng hoảng nợ thập niên 1980 thường buộc phải áp dụng chúng dưới dạng <b>các chương trình điều chỉnh cơ cấu</b>, tức điều kiện của các khoản vay. Những người ủng hộ ghi công cho chúng về tăng trưởng và hàng hóa rẻ hơn; những người phê phán thì nêu việc cắt giảm y tế và giáo dục, mất việc làm và bất bình đẳng sâu sắc hơn.</p>
      <p><b>Các thể chế.</b> <b>Quỹ Tiền tệ Quốc tế</b> (IMF) cho các nước đang khủng hoảng tài chính vay, còn <b>Ngân hàng Thế giới</b> cho vay để thực hiện các dự án phát triển; cả hai được hoạch định tại Bretton Woods năm ${M.INSTITUTIONS[0].y}. <b>Tổ chức Thương mại Thế giới</b> (WTO) thay thế Hiệp định chung về Thuế quan và Thương mại năm ${M.INSTITUTIONS[1].y}; tổ chức này đàm phán hạ thuế quan và phân xử các tranh chấp thương mại.</p>
      <p><b>Các khối khu vực.</b> Các nước láng giềng cũng cắt giảm rào cản với nhau:</p>
      <table class="data">
      <tr><th>khối</th><th>từ</th><th></th></tr>
      ${M.BLOCS.map(b => `<tr><td>${b.name}</td><td>${b.y}</td><td>${b.note}</td></tr>`).join('')}
      </table>
      <p><b>Liên minh châu Âu</b> đi xa nhất: một thị trường chung về hàng hóa, dịch vụ, tiền tệ và con người, và hầu hết các thành viên dùng chung đồng euro. <b>OPEC</b>, thành lập tại Baghdad năm ${M.BLOCS.find(b => b.key === 'opec').y}, thì khác: một <b>các-ten</b> của các nước xuất khẩu dầu mỏ phối hợp sản lượng để tác động đến giá thế giới, như trong cuộc cấm vận năm 1973. <b>Các khoản vay vi mô</b> (7.4) là một con đường khác vòng qua các thể chế lớn: tín dụng đến thẳng tay những người vay nghèo nhất.</p>
      <p><b>Sự phụ thuộc lẫn nhau.</b> Nền kinh tế thế giới giờ là một hệ thống duy nhất: cuộc khủng hoảng tài chính năm 2008, bắt đầu từ cho vay thế chấp ở Mỹ, trở thành suy thoái toàn cầu trong vòng vài tháng; các chuỗi cung ứng bị đứt gãy trên khắp thế giới trong đại dịch COVID-19.</p>
      <p>Hình: lần lượt từng khối nhô lên ${red('red')} (các khối còn lại màu xám); ${blue('blue')} ghim đánh dấu IMF và Ngân hàng Thế giới ở Washington và WTO ở Geneva.</p>`,
    cam: MAP(ST.trade), lit: 'eu', look: {}, scene: 'trade',
    fig: "Các khối thương mại",
  },
  {
    kicker: '7.7', title: "Những thay đổi do nền kinh tế thế giới", sub: "thuê ngoài, phi công nghiệp hóa và các khu công nghiệp mới",
    body: `
      <p class="lede">Vận tải biển giá rẻ, công-te-nơ và viễn thông cho phép các công ty chia nhỏ sản xuất ra khắp thế giới. Việc làm trong nhà máy chuyển từ trung tâm cũ sang các nước lương thấp hơn ở châu Á và châu Mỹ Latinh, trung tâm chuyển sang dịch vụ và công nghệ cao, còn các chính phủ cạnh tranh nhau để thu hút đầu tư.</p>
      <p><b>Thuê ngoài và phi công nghiệp hóa.</b> <b>Thuê ngoài</b> là giao việc cho một công ty khác, còn <b>chuyển sản xuất ra nước ngoài</b> (offshoring) là đưa việc đó ra khỏi biên giới. Khi sản xuất chế tạo chuyển đi, các vùng công nghiệp cũ bị <b>phi công nghiệp hóa</b>: Vành đai Gỉ sắt (Rust Belt) của Mỹ (Detroit, Pittsburgh, Cleveland), miền bắc nước Anh, vùng Ruhr. Tỉ trọng việc làm của công nghiệp ở Vương quốc Anh giảm từ ${pct(M.INDS['United Kingdom'][0])} năm 1991 xuống ${pct(M.INDS['United Kingdom'][3])} năm 2023, ở Hoa Kỳ từ ${pct(M.INDS['USA'][0])} xuống ${pct(M.INDS['USA'][3])}, trong khi ở Trung Quốc tăng từ ${pct(M.INDS['China'][0])} lên ${pct(M.INDS['China'][3])} và ở Việt Nam từ ${pct(M.INDS['Vietnam'][0])} lên ${pct(M.INDS['Vietnam'][3])} (ILO qua Ngân hàng Thế giới). Quá trình <b>tái cấu trúc kinh tế</b> hướng sang dịch vụ này để lại nhiều thị trấn với nhà máy trống, mất việc làm và dân số giảm.</p>
      <p><b>Một sự phân công lao động quốc tế mới.</b> Trong sự phân công cũ, trung tâm làm ra hàng hóa còn ngoại vi cung cấp nguyên liệu thô. Trong sự phân công mới, trung tâm giữ nghiên cứu, thiết kế, tài chính và quản lý (hoạt động tứ cấp và ngũ cấp), còn lắp ráp và ngày càng nhiều dịch vụ thường nhật (tổng đài, nhập dữ liệu, phần mềm) chuyển đến nơi lao động rẻ hơn. Một chiếc điện thoại thông minh có thể được thiết kế ở California, chip sản xuất ở Đài Loan và Hàn Quốc rồi lắp ráp ở Trung Quốc hoặc Ấn Độ.</p>
      <p><b>Tăng trưởng công nghệ cao.</b> Các ngành tri thức tụ lại ở nơi có trường đại học, vốn đầu tư mạo hiểm và lao động có kỹ năng: Thung lũng Silicon, vùng Boston, Bengaluru, Thâm Quyến. <b>Cực tăng trưởng</b> (François Perroux) là một cụm như vậy, kéo các công ty liên quan về và lan tỏa tăng trưởng ra khắp vùng của nó.</p>
      <p><b>Khu chế xuất.</b> Các chính phủ thu hút nhà máy nước ngoài bằng những khu có thuế và thuế quan thấp và quy định nhẹ:</p>
      <table class="data">
      <tr><th>nơi</th><th>loại</th><th>từ</th><th></th></tr>
      ${M.ZONES.map(z => `<tr><td>${z.name}</td><td>${z.kind}</td><td>${z.y}</td><td>${z.what}</td></tr>`).join('')}
      </table>
      <p><b>Maquiladora</b> là các nhà máy của Mexico (hầu hết gần biên giới với Mỹ) lắp ráp linh kiện nhập khẩu miễn thuế để tái xuất; NAFTA (1994) khiến chúng tăng lên gấp nhiều lần. Các <b>đặc khu kinh tế</b> của Trung Quốc mở cửa đất nước cho đầu tư nước ngoài từ năm 1980. <b>Khu thương mại tự do</b> cho phép hàng hóa vào, được chế biến rồi ra mà không chịu thuế quan. Việc làm là có thật; cái giá cũng vậy: lương thấp, công đoàn yếu và lao động thiếu an toàn, như khi tòa nhà may mặc Rana Plaza sập gần Dhaka năm ${M.RANA.y}, làm ${n(M.RANA.dead)} người chết.</p>
      <p><b>Chủ nghĩa Ford và hậu Ford.</b> <b>Chủ nghĩa Ford</b>, theo tên dây chuyền lắp ráp di động của Henry Ford năm 1913, nghĩa là sản xuất hàng loạt hàng hóa tiêu chuẩn bởi công nhân không có tay nghề trong những nhà máy khổng lồ. Sản xuất <b>hậu Ford</b> thì linh hoạt: lô hàng nhỏ hơn, các nhóm có tay nghề, thuê ngoài, và <b>giao hàng đúng lúc</b> (từ Toyota), trong đó linh kiện đến khi cần thay vì chất thành kho. Giao hàng đúng lúc cắt giảm chi phí và kéo các nhà cung cấp lại gần nhà máy lắp ráp, nhưng chỉ một mắt xích đứt (một vụ cháy, một cuộc đình công, một đại dịch) cũng có thể làm đình trệ cả chuỗi.</p>
      <p><b>Hiệu ứng số nhân.</b> Các việc làm cơ bản mới (những việc xuất khẩu hàng hóa hay dịch vụ ra ngoài vùng) tạo thêm việc làm: một nhà máy ô tô kéo theo các nhà cung cấp linh kiện, và chi tiêu của công nhân nuôi các cửa hàng và dịch vụ. Đóng cửa một nhà máy làm số nhân chạy ngược lại.</p>
      <p>Hình: mỗi nước nhô lên theo tỉ trọng việc làm của công nghiệp khi các năm chạy từ ${M.CHANGE.from} đến ${M.CHANGE.to}, ${red('red')} nơi tỉ trọng đó giảm, ${blue('blue')} nơi tăng; ${blue('blue')} ghim đánh dấu các khu chế xuất và các trung tâm thuê ngoài. Trên giấy kẻ ô, Vương quốc Anh (${red('red')}) và Trung Quốc (${blue('blue')}).</p>`,
    cam: EASEL(ST.change), lit: 'deind', look: {}, scene: 'change',
    fig: "Công nghiệp dịch chuyển",
  },
  {
    kicker: '7.8', title: "Phát triển bền vững", sub: "đáp ứng nhu cầu hôm nay mà không tiêu hết phần của ngày mai",
    body: `
      <p class="lede">Phát triển đã đưa hàng tỉ người thoát nghèo, nhưng cũng làm cạn kiệt tài nguyên và thay đổi khí hậu. Phát triển bền vững cố gắng làm được điều thứ nhất mà không gây ra điều thứ hai.</p>
      <p><b>Ý tưởng.</b> Báo cáo Brundtland của Liên Hợp Quốc (1987) định nghĩa <b>phát triển bền vững</b> là sự phát triển “đáp ứng nhu cầu của hiện tại mà không làm tổn hại khả năng của các thế hệ tương lai trong việc đáp ứng nhu cầu của chính họ”. Nó kết hợp ba mục tiêu: tăng trưởng kinh tế, công bằng xã hội và bảo vệ môi trường.</p>
      <p><b>Các Mục tiêu Phát triển Bền vững.</b> Sau các Mục tiêu Thiên niên kỷ của Liên Hợp Quốc (${M.SDG.mdg}–${M.SDG.adopted}) là các <b>Mục tiêu Phát triển Bền vững</b>, được mọi thành viên Liên Hợp Quốc thông qua năm ${M.SDG.adopted} cho ${M.SDG.target}: ${M.SDGS.length} mục tiêu và 169 chỉ tiêu, từ xóa nghèo, xóa đói đến hành động vì khí hậu và sự sống dưới nước:</p>
      <table class="data">
      ${[0, 1, 2, 3, 4, 5].map(r => `<tr>${[0, 1, 2].map(c => { const i = c * 6 + r; return i < M.SDGS.length ? `<td>${i + 1}. ${M.SDGS[i]}</td>` : '<td></td>'; }).join('')}</tr>`).join('')}
      </table>
      <p>Tiến bộ không đồng đều. Tỉ lệ dân số thế giới sống trong nghèo cùng cực (dưới $3 một ngày) giảm từ ${pct(M.val(M.POVERTY, 1990))} năm 1990 xuống ${pct(M.val(M.POVERTY, 2019))} năm 2019, tăng lên trong đại dịch, và là ${pct(M.val(M.POVERTY, 2024))} năm 2024 (Ngân hàng Thế giới); với tốc độ đó mục tiêu của Ngân hàng Thế giới là dưới ${M.POV_GOAL}% vào ${M.SDG.target} sẽ không đạt được, và phần lớn người nghèo cùng cực hiện sống ở châu Phi hạ Sahara.</p>
      <p><b>Sự cạn kiệt tài nguyên.</b> Tăng trưởng làm hao hụt tài nguyên không tái tạo (dầu mỏ, khí đốt, than, kim loại) và có thể khai thác tài nguyên tái tạo nhanh hơn tốc độ phục hồi của chúng: các tầng chứa nước như Ogallala dưới Đại Bình nguyên, các ngư trường như cá tuyết Grand Banks, vốn sụp đổ vào đầu thập niên 1990, và rừng nhiệt đới. Đốt nhiên liệu hóa thạch gây ra <b>biến đổi khí hậu</b>, mà tác hại giáng nặng nhất lên các nước nghèo, nơi thải ra ít nhất.</p>
      <p><b>Các giải pháp.</b> Năng lượng tái tạo (mặt trời, gió, thủy điện), tái chế và <b>kinh tế tuần hoàn</b>, canh tác và đánh bắt bền vững với hạn ngạch, và các hiệp định quốc tế như Hiệp định Paris (2015). <b>Du lịch sinh thái</b>, tức đi du lịch để ngắm các khu vực thiên nhiên và dùng tiền đó tài trợ cho việc bảo vệ chúng cùng thu nhập của người dân địa phương, là một chiến lược phát triển: Costa Rica xây dựng nền kinh tế du lịch trên các vườn quốc gia và rừng nhiệt đới, còn Rwanda trên loài khỉ đột núi. Nếu làm kém, nó đem lại đám đông, ô nhiễm và lợi nhuận chảy ra khỏi đất nước.</p>
      <p>Hình: ${M.SDGS.length} mục tiêu, lần lượt từng mục tiêu sáng lên ${red('red')}; trên giấy kẻ ô, tỉ lệ dân số thế giới sống trong nghèo cùng cực (${red('red')}) từ năm 1990, năm các mục tiêu được thông qua (${blue('blue')}) và mục tiêu cho ${M.SDG.target}.</p>`,
    cam: { target: [ST.sdg - 1.0, 3.0, 0.4], az: 0, el: 12, dist: 62 }, lit: 'goals', look: {}, scene: 'sdg',
    fig: "Các mục tiêu cho năm 2030",
  },
];

const yearIs = y => `${Math.floor(y)}`;
export const PLATES = {
  ...Object.fromEntries(M.TIERS.map(t => [t.key, { text: `Các nước có mức phát triển con người ${t.name} (UNDP HDR 2025), mỗi nước nhô lên theo HDI của mình khi các năm chạy từ 1990–2023.`, facts: s => { const y = M.coverYear(s.c); return [['year', yearIs(y)], ["các nước trên bản đồ", `${M.tierCount(y, t.key)}`], ["HDI thế giới", f3(M.at(M.WORLD_HDI, y))]]; } }])),
  takeoff: { text: "Mỗi nước nhô lên từ ngày cất cánh trong bảng của Rostow: trước tiên là Anh, rồi Bỉ, Pháp, Hoa Kỳ và Đức, sau đó là Thụy Điển, Nhật Bản, Nga và Canada, và trong thế kỷ XX là Argentina, Thổ Nhĩ Kỳ, Ấn Độ và Trung Quốc.", facts: s => { const y = M.irYear(s.c), done = M.TAKEOFF.filter(t => t.a <= y); return [['year', yearIs(y)], ["đã cất cánh", `${done.length} of ${M.TAKEOFF.length}`], ['latest', done.length ? `${done[done.length - 1].name}, ${done[done.length - 1].a}` : '—']]; } },
  raw: { text: "Nguyên liệu thô chở đến các xưởng dệt và nhà máy của châu Âu: bông Mỹ do nô lệ trồng, bông và đay Ấn Độ qua kênh đào Suez, cao su Congo dưới chế độ lao động cưỡng bức.", facts: () => M.RAW.map(r => [`${r.name}, ${r.y}`, r.who]) },
  manchester: { text: "Manchester, nơi các xưởng dệt bông lần đầu chạy bằng hơi nước: thành phố công nghiệp đầu tiên của thế giới.", facts: () => [["máy kéo sợi chạy bằng nước", `${M.INVENT.frame}`], ["đường sắt đến Liverpool", `${M.INVENT.rail}`]] },
  mfguk: { text: "Tỉ trọng của nước Anh trong sản lượng chế tạo thế giới (ước tính của Bairoch), tăng gấp mười lần từ 1750 đến 1880.", facts: s => { const y = M.irYear(s.c); return [['year', yearIs(Math.min(y, 1900))], ["Anh", pct(M.at(M.MFG.uk, y))]]; } },
  mfgindia: { text: "Tỉ trọng của Ấn Độ trong sản lượng chế tạo thế giới (Bairoch): những người kéo sợi và dệt thủ công của nước này bị vải máy của Anh làm cho lép vế.", facts: s => { const y = M.irYear(s.c); return [['year', yearIs(Math.min(y, 1900))], ['India', pct(M.at(M.MFG.india, y))], ['China', pct(M.at(M.MFG.china, y))]]; } },
  sec_p: { text: "Khu vực sơ cấp: nông nghiệp, ngư nghiệp, lâm nghiệp và khai khoáng. Phần lớn việc làm ở các nước kém phát triển nhất.", facts: () => M.SECTORS.map(r => [r.name, pct(r.p)]) },
  sec_s: { text: "Khu vực thứ cấp: công nghiệp chế tạo, xây dựng và tiện ích. Lớn nhất ở các nước đang công nghiệp hóa như Trung Quốc.", facts: () => M.SECTORS.map(r => [r.name, pct(r.s)]) },
  sec_t: { text: "Khu vực tam cấp: dịch vụ, gồm cả tứ cấp (tri thức) và ngũ cấp (các quyết định cao nhất). Phần lớn việc làm ở các nước phát triển.", facts: () => M.SECTORS.map(r => [r.name, pct(r.t)]) },
  weber: { text: "Tam giác Weber (giả định): hai đầu vào và một thị trường. Mỗi thanh kéo bằng số tấn mà nó chở trên mỗi tấn sản phẩm; điểm chi phí thấp nhất là nơi các lực kéo cân bằng.", facts: s => { const w = M.weberAt(s.c); return [['industry', `${w.ind.name} (${w.ind.kind})`], ["tấn trên mỗi tấn sản phẩm", `vào ${+w.wA.toFixed(2)} + ${+w.wB.toFixed(2)}, ra ${+w.wC.toFixed(2)}`]]; } },
  factory: { text: "Nhà máy tại điểm chi phí thấp nhất: ở đầu vào khi lực kéo của đầu vào lấn át phần còn lại (giảm khối lượng), ở thị trường khi lực kéo của sản phẩm lấn át (tăng khối lượng).", facts: s => { const w = M.weberAt(s.c); return [["chi phí vận chuyển", `$${w.cost.toFixed(0)} một tấn`], ["khoảng cách đến thị trường", `${Math.round(M.dKm(w.p, M.WEBER.C))} km`]]; } },
  parts: { text: "Ba thành phần của HDI, mỗi thành phần là một chỉ số từ 0 đến 1 giữa các mốc của UNDP: sức khỏe (tuổi thọ), giáo dục (số năm đi học) và thu nhập (GNI bình quân đầu người, theo thang logarit).", facts: () => M.HDI8.map(r => [r.name, M.parts(r).map(f3).join(' · ')]) },
  hdibar: { text: "Chỉ số Phát triển Con người: trung bình nhân của ba thành phần (UNDP HDR 2025, số liệu năm 2023).", facts: () => M.HDI8.map(r => [`${r.name} (hạng ${r.rank})`, f3(r.hdi)]) },
  ihdi: { text: "HDI điều chỉnh theo bất bình đẳng: mỗi thành phần bị khấu trừ theo mức độ chia sẻ không đều. Khoảng cách so với HDI là phần mất đi do bất bình đẳng.", facts: () => M.HDI8.map(r => [r.name, `${f3(r.ihdi)} (−${Math.round(100 * (1 - r.ihdi / r.hdi))}%)`]) },
  women: { text: "Tỉ lệ tham gia lực lượng lao động của phụ nữ: tỉ lệ phụ nữ từ 15 tuổi trở lên đang làm việc hoặc tìm việc (UNDP HDR 2025, số liệu ILO).", facts: () => M.WOMEN.map(r => [r.name, `${f1(r.f)}% · GII ${f3(r.gii)}`]) },
  men: { text: "Tỉ lệ tham gia lực lượng lao động của nam giới để so sánh: cao hơn nữ giới ở mọi nước được thể hiện.", facts: () => M.WOMEN.map(r => [r.name, `${f1(r.m)}%`]) },
  grameen: { text: "Một tổ chức tín dụng vi mô theo mô hình Grameen: các khoản vay nhỏ không cần tài sản thế chấp, trả góp hằng tuần.", facts: () => [["bắt đầu cho vay", `${M.GRAMEEN.project}`], ["một ngân hàng từ", `${M.GRAMEEN.bank}`], ["Giải Nobel Hòa bình", `${M.GRAMEEN.nobel}`]] },
  borrowers: { text: "Những người vay, hầu hết là phụ nữ, theo nhóm cùng bảo lãnh cho khoản vay của nhau thay vì đưa tài sản thế chấp.", facts: () => [["người vay được thể hiện", `${M.LOANS.n}`], ["khoản vay mỗi vòng", `${M.LOANS.rounds} each`]] },
  core: { text: "Trung tâm: các nền kinh tế lương cao, công nghệ cao, thâm dụng vốn, kiểm soát tài chính và thương mại. Một cách phân loại mang tính minh họa.", facts: () => [["quốc gia trên bản đồ", `${M.CORE.length}`], ["ví dụ", "Hoa Kỳ, Đức, Nhật Bản"]] },
  semi: { text: "Bán ngoại vi: các nền kinh tế đang công nghiệp hóa, bị trung tâm bóc lột và bóc lột ngoại vi. Một cách phân loại mang tính minh họa.", facts: () => [["quốc gia trên bản đồ", `${M.SEMI.length}`], ["ví dụ", "Trung Quốc, Ấn Độ, Brazil, Mexico"]] },
  periphery: { text: "Ngoại vi: các nền kinh tế lương thấp, thâm dụng sức người, xuất khẩu nguyên liệu thô và hàng hóa đơn giản, phần lớn là các thuộc địa cũ.", facts: () => [["ví dụ", "Chad, Haiti, Bangladesh, Zambia"]] },
  flows: { text: "Trao đổi không ngang giá: hàng thô (màu xanh lam) đi về trung tâm, hàng thành phẩm và vốn (màu đỏ) quay lại.", facts: () => M.FLOWS.map(f => [f.name, `${f.from} to ${f.to}`]) },
  rostow: { text: "Năm giai đoạn tăng trưởng kinh tế của Rostow (1960): mọi quốc gia được cho là leo cùng một chiếc cầu thang, từ xã hội truyền thống đến thời kỳ tiêu dùng đại trà cao.", facts: s => { const k = Math.round(M.climbAt(s.c)); return [['stage', `${k + 1}. ${M.STAGES[k].name}`], ['', M.STAGES[k].what]]; } },
  ...Object.fromEntries(M.BLOCS.map(b => [b.key, { text: `${b.name}: ${b.note}.`, facts: () => [['since', `${b.y}`], ['members', `${blocList(b)}`]] }])),
  institutions: { text: "Các thể chế của nền kinh tế thế giới: IMF và Ngân hàng Thế giới ở Washington, WTO ở Geneva.", facts: () => M.INSTITUTIONS.map(r => [`${r.name}, ${r.y}`, r.what]) },
  deind: { text: "Các nước có tỉ trọng việc làm của công nghiệp giảm từ 1991 đến 2023 (ILO qua Ngân hàng Thế giới), mỗi nước nhô lên theo tỉ trọng của năm được hiển thị.", facts: s => { const y = M.changeYear(s.c); return [['year', yearIs(y)], ['United Kingdom', pct(M.indAt(M.INDS['United Kingdom'], y))], ['Germany', pct(M.indAt(M.INDS['Germany'], y))]]; } },
  newind: { text: "Các nước có tỉ trọng việc làm của công nghiệp tăng từ 1991 đến 2023, mỗi nước nhô lên theo tỉ trọng của năm được hiển thị.", facts: s => { const y = M.changeYear(s.c); return [['year', yearIs(y)], ['China', pct(M.indAt(M.INDS['China'], y))], ['Vietnam', pct(M.indAt(M.INDS['Vietnam'], y))]]; } },
  zones: { text: "Khu chế xuất và các trung tâm thuê ngoài: maquiladora, đặc khu kinh tế, EPZ và tổng đài.", facts: () => M.ZONES.map(z => [`${z.name}, ${z.y}`, z.kind]) },
  ukind: { text: "Tỉ trọng việc làm của công nghiệp ở Vương quốc Anh, 1991–2023: phi công nghiệp hóa.", facts: s => { const y = M.changeYear(s.c); return [['year', yearIs(y)], ['share', pct(M.at(M.UKIND, y))]]; } },
  cnind: { text: "Tỉ trọng việc làm của công nghiệp ở Trung Quốc, 1991–2023: công xưởng của thế giới.", facts: s => { const y = M.changeYear(s.c); return [['year', yearIs(y)], ['share', pct(M.at(M.CNIND, y))]]; } },
  poverty: { text: "Tỉ lệ dân số thế giới sống với dưới $3 một ngày (giá năm 2021; World Bank PIP).", facts: s => { const y = M.sdgYear(s.c); return [['year', yearIs(y)], ["trong nghèo cùng cực", pct(M.at(M.POVERTY, y))], ["mục tiêu cho năm 2030", `dưới ${M.POV_GOAL}%`]]; } },
  goals: { text: `${M.SDGS.length} Mục tiêu Phát triển Bền vững, được Liên Hợp Quốc thông qua năm ${M.SDG.adopted} cho ${M.SDG.target}.`, facts: s => { const k = M.sdgLit(s.c); return [['goal', `${k + 1}`], ['', M.SDGS[k]]]; } },
};
