// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US'), f1 = x => x.toFixed(1), D = Math.PI / 180;
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dx = 0, dz = 0) => ({ target: [X + dx, 0, dz], az: 0, el: 62, dist: 62 });
const dens = d => n(Math.round(d));
const gain = Object.entries(M.CHANGE).filter(([, v]) => v > 0), loss = Object.entries(M.CHANGE).filter(([, v]) => v < 0);
const stName = st => M.STATE_NAMES[st] || st;
const merc60 = M.mercArea(60), mercG = M.mercArea(M.GREENLAND_LAT);

export const PAGES = [
  {
    kicker: "Chương 1", title: "Tư duy địa lí", sub: "bản đồ, dữ liệu, quy mô và vùng",
    body: `
      <p class="lede">Địa lý đặt hai câu hỏi cho mọi thứ: nó <b>ở đâu</b>, và <b>vì sao ở đó</b>? Địa lý nhân văn đặt chúng cho con người: họ sống ở đâu, sử dụng đất đai ra sao, ý tưởng và hàng hóa di chuyển giữa các nơi như thế nào, và các nơi khác nhau và kết nối với nhau ra sao.</p>
      <p>Các nhà địa lý trả lời bằng một bộ công cụ nhỏ mà phần còn lại của khóa học dùng đi dùng lại: <b>bản đồ</b> (và những lựa chọn mà mọi bản đồ phải đưa ra), <b>dữ liệu</b> về các địa điểm (từ đâu ra và ai dùng), <b>các khái niệm không gian</b> (vị trí, nơi chốn, khoảng cách, mô thức), <b>sự tương tác</b> giữa con người và môi trường của họ, <b>quy mô</b> (cùng một câu hỏi trông khác đi ở những kích cỡ khu vực khác nhau) và <b>vùng</b> (cách chúng ta chia thế giới thành những khu vực gắn kết với nhau).</p>
      <p>Hình là một bản đồ chuyên đề: mỗi nước nhô lên theo <b>mật độ dân số</b> của nó, số người trên mỗi ki-lô-mét vuông đất, từng cấp một (Ngân hàng Thế giới, 2022). Toàn thế giới trung bình ${M.WORLD_DENSITY}. Bangladesh có ${dens(M.DENSITY['Bangladesh'])}; Mông Cổ ${dens(M.DENSITY['Mongolia'])}. Một bản đồ như thế cho thấy một mô thức mà không bảng số liệu nào cho thấy được: con người tụ lại ở Nam Á và Đông Á, châu Âu và sông Nile, và để lại các sa mạc, vùng cực bắc và nội địa châu Úc gần như trống vắng.</p>
      <table class="data">
      <tr><th>chủ đề</th><th></th></tr>
      <tr><td>1.1</td><td>Nhập môn bản đồ</td></tr>
      <tr><td>1.2</td><td>Dữ liệu địa lý</td></tr>
      <tr><td>1.3</td><td>Sức mạnh của dữ liệu địa lý</td></tr>
      <tr><td>1.4</td><td>Các khái niệm không gian</td></tr>
      <tr><td>1.5</td><td>Tương tác giữa con người và môi trường</td></tr>
      <tr><td>1.6</td><td>Các quy mô phân tích</td></tr>
      <tr><td>1.7</td><td>Phân tích vùng</td></tr>
      </table>
      <p>Chương 1 chiếm khoảng 8–10% bài thi AP, nhưng các ý tưởng của nó chạy xuyên suốt mọi chương khác: bạn sẽ dùng quy mô, vùng, sự suy giảm theo khoảng cách và việc đọc bản đồ ở tất cả chúng.</p>`,
    cam: { target: [ST.cover + 1, 0, 0.6], az: 0, el: 66, dist: 104 }, lit: 'density', look: {}, scene: 'cover',
    fig: "Người trên mỗi ki-lô-mét vuông",
  },
  {
    kicker: '1.1', title: "Nhập môn bản đồ", sub: "mỗi bản đồ là một lựa chọn",
    body: `
      <p class="lede">Bản đồ là một mô hình của Trái Đất: nó thể hiện một số thứ và bỏ qua những thứ khác, và vì Trái Đất hình cầu còn giấy thì phẳng, nên mọi bản đồ phẳng đều làm sai lệch một điều gì đó. Đọc bản đồ tốt nghĩa là hỏi xem nó được làm ra để thể hiện gì và đã phải bỏ đi gì.</p>
      <p><b>Bản đồ tham khảo</b> cho biết các thứ nằm ở đâu: bản đồ chính trị (biên giới, thủ đô), bản đồ tự nhiên (núi, sông), bản đồ giao thông, <b>bản đồ địa hình</b> (độ cao vẽ bằng đường đồng mức), bản đồ địa chính về ranh giới thửa đất. <b>Bản đồ chuyên đề</b> cho thấy dạng phân bố trong không gian của một chủ đề:</p>
      <table class="data">
        <tr><th>bản đồ chuyên đề</th><th>cách thể hiện số liệu</th><th>ví dụ</th></tr>
        <tr><td><b>bản đồ phân vùng màu (choropleth)</b></td><td>các vùng được tô màu theo một tỉ lệ hoặc một cấp</td><td>mật độ dân số theo quốc gia (ảnh bìa)</td></tr>
        <tr><td><b>bản đồ chấm điểm</b></td><td>một chấm ứng với một lượng cố định</td><td>một chấm cho 10,000 người</td></tr>
        <tr><td><b>bản đồ ký hiệu phân cấp</b></td><td>ký hiệu có kích thước tỉ lệ với số lượng</td><td>các hình tròn có kích thước theo dân số thành phố; số ghế Hạ viện (1.3)</td></tr>
        <tr><td><b>bản đồ đường đẳng trị</b></td><td>các đường nối những điểm có cùng giá trị</td><td>đường đồng mức độ cao, đường đẳng nhiệt</td></tr>
        <tr><td><b>bản đồ biến dạng (cartogram)</b></td><td>diện tích mỗi vùng được thay đổi theo giá trị của nó</td><td>các quốc gia vẽ theo dân số: Ấn Độ rất lớn, Nga nhỏ</td></tr>
      </table>
      <p>Bản đồ phân vùng màu chỉ dùng được với các tỉ lệ hoặc tỉ trọng (người trên km², phần trăm), không dùng cho tổng số tuyệt đối: những vùng rộng sẽ trông quan trọng chỉ vì chúng rộng. Bản đồ chấm điểm cho thấy sự tập trung bên trong một vùng mà bản đồ phân vùng màu che mất.</p>
      <p><b>Phép chiếu bản đồ.</b> Đưa Trái Đất hình cầu lên một mặt phẳng sẽ làm sai lệch <b>hình dạng, diện tích, khoảng cách hoặc hướng</b>; mỗi phép chiếu chọn giữ lại một trong số đó. Hình vẽ cùng một vùng đất theo bốn cách, với Greenland là ${red('red')} và châu Phi là ${blue('blue')}. Châu Phi lớn gấp ${f1(M.AREA.Africa / M.AREA.Greenland)} lần Greenland.</p>
      <table class="data">
        <tr><th>phép chiếu</th><th>giữ đúng</th><th>làm sai lệch</th></tr>
        ${M.PROJ.map(p => `<tr><td>${p.name} (${p.y})</td><td>${p.keeps}</td><td>${p.loses}</td></tr>`).join('')}
      </table>
      <p>Phép chiếu <b>Mercator</b> giữ nguyên góc, nên một đường thẳng là một hướng la bàn không đổi, nhờ đó nó trở thành bản đồ của thủy thủ. Cái giá phải trả là diện tích: nó phóng đại mọi nơi theo bình phương của sec vĩ độ, gấp ${f1(merc60)} lần ở vĩ độ 60°, gấp ${f1(mercG)} lần ở giữa Greenland, nên Greenland trông lớn như châu Phi. Phép chiếu <b>Gall–Peters</b> giữ đúng diện tích nhưng kéo dài vùng nhiệt đới theo chiều dọc; Arno Peters đề xướng nó năm 1973 vì cho rằng công bằng hơn với các nước phương Nam (Global South). Phép chiếu <b>Robinson</b> là một sự dung hòa, làm sai lệch mỗi thứ một chút. Phép chiếu <b>Goode homolosine</b> giữ đúng diện tích và cắt rời các đại dương để giữ hình dạng các châu lục.</p>
      <p>Hình tròn ${red('red')} có cùng kích thước thật ở mọi nơi, rộng 5°. Hãy xem nó trượt lên phía bắc: trên phép chiếu Mercator nó phình ra; trên các bản đồ diện tích bằng nhau thì diện tích của nó giữ nguyên còn hình dạng bị bóp méo.</p>
      <p><b>Tỉ lệ bản đồ</b> là tỉ số giữa khoảng cách trên bản đồ và khoảng cách ngoài thực địa, được viết dưới dạng tỉ lệ số, thước tỉ lệ hoặc lời. Bản đồ <b>tỉ lệ lớn</b> (1:${n(M.RF.large)}, 1 cm ứng với ${M.RF.large / 100000} km) cho thấy một vùng nhỏ rất chi tiết; bản đồ <b>tỉ lệ nhỏ</b> (1:${n(M.RF.small)}, 1 cm ứng với ${n(M.rfKm(M.RF.small))} km) cho thấy một vùng rộng với ít chi tiết. Tỉ lệ lớn thì chi tiết nhiều.</p>`,
    cam: { target: [ST.maps, 0, 0.3], az: 0, el: 64, dist: 46 }, lit: 'tissot', look: {}, scene: 'maps',
    fig: "Một thế giới, bốn phép chiếu",
  },
  {
    kicker: '1.2', title: "Dữ liệu địa lí", sub: "từ thực địa đến vệ tinh",
    body: `
      <p class="lede">Các nhà địa lí thu thập dữ liệu về các địa điểm ngoài thực địa và từ trên cao, từ cá nhân cũng như từ các tổ chức. Mỗi loại trả lời những câu hỏi khác nhau, và mỗi loại đều có giới hạn.</p>
      <p><b>Quan sát thực địa</b> là đến một nơi và ghi chép lại: phác họa, ảnh chụp, đếm xe cộ hoặc khách mua hàng, ghi chú về sử dụng đất và công trình, phỏng vấn. Cách này cho nhiều chi tiết phong phú về một nơi, nhưng tốn thời gian và chỉ bao phủ một khu vực nhỏ. <b>Khảo sát</b> và <b>phỏng vấn</b> hỏi người dân về cuộc sống, lựa chọn và nhận thức của họ; chúng đo được điều mà không vệ tinh nào nhìn thấy (vì sao người ta di cư, một khu phố có ý nghĩa gì với họ), nhưng phụ thuộc vào ai trả lời và câu hỏi được đặt ra thế nào. Ghi chép du hành, ảnh, văn bản chính sách, truyền thông và các lời kể cá nhân là nguồn <b>định tính</b>: chúng mô tả và giải thích.</p>
      <p>Số liệu <b>điều tra dân số</b> là việc chính phủ đếm mọi người và mọi hộ gia đình; Hoa Kỳ tiến hành cứ mười năm một lần từ năm ${M.CENSUS.first}. Điều tra dân số mang tính <b>định lượng</b>: số liệu theo khu vực, có thể so sánh giữa các nơi và theo thời gian.</p>
      <p><b>Viễn thám</b> thu thập dữ liệu từ xa, bằng vệ tinh, máy bay và thiết bị bay không người lái: lớp phủ mặt đất, cây trồng, sự lan rộng của đô thị, ánh sáng thành phố về đêm, thiệt hại sau một trận lụt. Landsat đã chụp ảnh toàn bộ Trái Đất từ năm ${M.GPS.landsat}. <b>Hệ thống định vị toàn cầu (GPS)</b> xác định vị trí tuyệt đối: ${M.GPS.sats} vệ tinh (hệ thống được xây dựng cho chừng ấy vệ tinh, trên sáu quỹ đạo cao khoảng ${n(M.GPS.km)} km) phát đi thời gian và vị trí của chúng, và một máy thu nhìn thấy ${M.GPS.need} vệ tinh sẽ tính ra vĩ độ, kinh độ, độ cao và đồng hồ của nó.</p>
      <p><b>Hệ thống thông tin địa lí (GIS)</b> là phần mềm lưu trữ dữ liệu về các địa điểm theo từng lớp, mỗi lớp là một chủ đề trên cùng một vùng đất, để có thể chồng các lớp lên nhau và so sánh. Việc chồng lớp cho thấy những mối quan hệ mà không lớp riêng lẻ nào cho thấy.</p>
      <p>Hình vẽ là một GIS nhỏ của Ai Cập: một lớp đất liền, một lớp sông Nile (${blue('blue')}, một đường), một lớp nơi người dân sinh sống (${red('red')}, các vùng) và một lớp các thành phố (các điểm). Tách riêng, mỗi lớp chỉ là một sự thật; chồng lên nhau, chúng cho thấy vì sao con số ${n(M.EGYPT.pop)} triệu dân của Ai Cập với mật độ trung bình ${Math.round(M.EGYPT.density)} người/km² là gây hiểu lầm: khoảng ${Math.round(M.EGYPT.share * 100)}% số dân sống ở thung lũng và châu thổ sông Nile, trên khoảng ${Math.round(M.EGYPT.land * 100)}% diện tích đất, nơi mật độ gần ${n(M.egyptValley())} người/km². Vệ tinh ${red('red')} ở phía trên chụp ảnh mặt đất theo từng dải khi bay qua; ${blue('blue')} vệ tinh GPS xác định vị trí một máy thu ở Cairo.</p>`,
    cam: { target: [ST.data, 4.4, 0.6], az: 0, el: 24, dist: 50 }, lit: 'people', look: {}, scene: 'data',
    fig: "Một GIS theo từng lớp",
  },
  {
    kicker: '1.3', title: "Sức mạnh của dữ liệu địa lí", sub: "ai sử dụng và để làm gì",
    body: `
      <p class="lede">Chính phủ, doanh nghiệp và các tổ chức dùng dữ liệu địa lí để ra quyết định ở mọi quy mô, từ việc đặt một trạm xe buýt ở đâu đến việc phân chia quyền lực của một quốc gia như thế nào.</p>
      <p><b>Các nhà hoạch định chính sách.</b> Hiến pháp Hoa Kỳ gắn việc đại diện với điều tra dân số. Sau mỗi cuộc điều tra, 435 ghế của Hạ viện được phân bổ lại giữa các bang theo dân số; các bang sau đó vẽ lại ranh giới khu vực bầu cử, và chính phủ liên bang dùng số liệu này để chia hàng trăm tỉ đô la mỗi năm cho trường học, đường sá và chăm sóc sức khỏe. Hình vẽ cho thấy kết quả của cuộc điều tra dân số năm ${M.CENSUS.year}: ${M.moved()} ghế chuyển từ các bang tăng chậm sang các bang tăng nhanh, ${red('red')} các bang được thêm (${gain.map(([s, v]) => `${stName(s)} +${v}`).join(', ')}) và ${blue('blue')} các bang bị mất (${loss.map(([s]) => stName(s)).join(', ')}, mỗi bang −1). Hình tròn của mỗi bang có kích thước theo số ghế của bang đó: một bản đồ ký hiệu phân cấp. Với ${n(M.CENSUS.apportion)} người được tính để phân bổ ghế, một ghế đại diện cho khoảng ${n(M.perSeat())} người.</p>
      <table class="data">
        <tr><th>người dùng</th><th>quy mô</th><th>ví dụ</th></tr>
        <tr><td>chính phủ quốc gia</td><td>quốc gia</td><td>phân bổ ghế và ngân sách liên bang dựa trên điều tra dân số</td></tr>
        <tr><td>chính quyền bang và thành phố</td><td>vùng, địa phương</td><td>vẽ ranh giới khu vực bầu cử; xây trường học, trạm y tế hay tuyến giao thông công cộng ở đâu</td></tr>
        <tr><td>doanh nghiệp</td><td>từ địa phương đến toàn cầu</td><td>mở cửa hàng ở đâu (khách hàng, thu nhập, đối thủ, lưu lượng giao thông); đặt nhà máy hay kho hàng ở đâu</td></tr>
        <tr><td>các tổ chức phi chính phủ</td><td>từ địa phương đến toàn cầu</td><td>lập bản đồ nơi dịch bệnh, nạn đói hay thiệt hại thiên tai nặng nhất để gửi viện trợ đến đó</td></tr>
        <tr><td>y tế công cộng</td><td>địa phương</td><td>bản đồ các ca tử vong do dịch tả của John Snow, London, 1854</td></tr>
      </table>
      <p>Năm 1854, bác sĩ <b>John Snow</b> vẽ bản đồ các ca tử vong do dịch tả ở Soho, London, và thấy chúng tập trung quanh máy bơm nước ở phố Broad; ông thuyết phục giáo xứ tháo tay cầm máy bơm, và tấm bản đồ trở thành ví dụ kinh điển về việc dữ liệu không gian giải quyết một vấn đề. Sau trận động đất tháng 1 năm 2010 ở Haiti, các tình nguyện viên đã lập bản đồ đường phố và thiệt hại của Port-au-Prince từ ảnh vệ tinh chỉ trong vài ngày, giúp dẫn đường cho các đội cứu hộ.</p>
      <p>Dữ liệu còn là quyền lực theo một nghĩa khác: ai thu thập chúng, chúng tính đến những nơi và những người nào, và chúng được vẽ thành bản đồ ra sao đều chi phối các quyết định. Việc đếm thiếu dân số một khu phố nghĩa là khu phố ấy nhận ít tiền hơn và ít đại diện hơn.</p>`,
    cam: MAP(ST.power, 0, 0.8), lit: 'gain', look: {}, scene: 'power',
    fig: "Hạ viện sau cuộc điều tra dân số năm 2020",
  },
  {
    kicker: '1.4', title: "Các khái niệm không gian", sub: "vị trí, nơi chốn, khoảng cách và dạng phân bố",
    body: `
      <p class="lede">Một vài ý tưởng giúp các nhà địa lí mô tả một thứ nằm ở đâu và các địa điểm liên hệ với nhau ra sao: vị trí, nơi chốn, không gian, khoảng cách và dạng phân bố.</p>
      <p><b>Vị trí tuyệt đối</b> là một vị trí trên lưới tọa độ của Trái Đất: vĩ độ và kinh độ (${M.PLACE.name}, khoảng ${M.PLACE.lat}° B, ${Math.abs(M.PLACE.lon)}° T) hoặc một địa chỉ đường phố. <b>Vị trí tương đối</b> là vị trí so với các nơi khác: “nằm trên sông Potomac, giữa Maryland và Virginia, giữa Baltimore và Richmond.” Vị trí tương đối thay đổi khi các mối liên hệ thay đổi; vị trí tuyệt đối thì không.</p>
      <p><b>Nơi chốn</b> là một vị trí có ý nghĩa: các đặc điểm tự nhiên và con người của nó, cùng <b>cảm giác về nơi chốn</b> mà con người gắn với nó (ngôi nhà, một thánh địa, đội bóng quê hương). <b>Không gian</b> là khu vực giữa các nơi chốn, và cách các thứ được sắp xếp trong đó.</p>
      <p><b>Khoảng cách</b> có thể là tuyệt đối (ki-lô-mét, dặm) hoặc tương đối (thời gian di chuyển, chi phí). <b>Sự co hẹp không gian–thời gian</b>, thuật ngữ của David Harvey, là sự thu ngắn khoảng cách tương đối khi giao thông và truyền thông nhanh hơn: một thông điệp từng mất nhiều tuần bằng tàu thủy nay mất một giây qua internet. <b>Ma sát của khoảng cách</b> là công sức mà khoảng cách đòi hỏi; <b>sự suy giảm theo khoảng cách</b> là kết quả của nó: tương tác giữa các nơi giảm đi khi khoảng cách tăng. Waldo Tobler diễn đạt đó là “định luật thứ nhất” của địa lí (${M.TOBLER}): mọi thứ đều liên quan đến mọi thứ khác, nhưng những thứ gần nhau liên quan chặt chẽ hơn những thứ ở xa.</p>
      <p>Hình vẽ cho thấy sự suy giảm theo khoảng cách quanh một thị trấn chợ (các con số là giả định). Người dân sống đều khắp vùng đất, nhưng tỉ lệ người đi mua sắm ở thị trấn giảm đi một nửa sau mỗi ki-lô-mét:</p>
      <table class="data">
        <tr><th>khoảng cách</th>${[1, 2, 3, 4, 5].map(k => `<th>${k} km</th>`).join('')}</tr>
        <tr><td>số người mua sắm trên 100 người</td>${[1, 2, 3, 4, 5].map(k => `<td>${M.shoppers(k)}</td>`).join('')}</tr>
        <tr><td>số chuyến đi từ vòng tròn (100 người/km²)</td>${[1, 2, 3, 4, 5].map(k => `<td>${M.ringTrips(k)}</td>`).join('')}</tr>
      </table>
      <p>Mỗi vành đai có nhiều người hơn vành đai bên trong nó, nên tổng số từ một vành đai có thể tăng trước khi giảm: những người đi bộ ${red('red')} chính là những người mua sắm. Số người của mỗi vành đai đạt đỉnh ở 2 km dù tỉ lệ đã giảm ngay từ ki-lô-mét đầu tiên.</p>
      <p><b>Dạng phân bố</b> là cách các thứ được sắp xếp trong không gian. Các thứ <b>tập trung</b> (hay kết tụ) khi ở gần nhau, <b>phân tán</b> khi rải đều, và ngẫu nhiên khi không thuộc hai dạng trên. Các dạng khác là <b>theo tuyến</b> (các thị trấn dọc theo một con sông hay một xa lộ) hoặc hình tròn. <b>Độ cao</b>, tức chiều cao so với mực nước biển, chi phối nhiều dạng phân bố: khí hậu, nông nghiệp và cư trú thay đổi theo độ cao. Ba bảng cho thấy mỗi bảng ${M.PATTERN_N} điểm: tập trung, ngẫu nhiên, phân tán.</p>`,
    cam: { target: [ST.concepts + 2.2, 0.6, -1.4], az: 0, el: 46, dist: 48 }, lit: 'decay', look: {}, scene: 'concepts',
    fig: "Sự suy giảm theo khoảng cách",
  },
  {
    kicker: '1.5', title: "Tương tác giữa con người và môi trường", sub: "đất đai định hình con người; con người định hình lại đất đai",
    body: `
      <p class="lede">Con người phụ thuộc vào môi trường để có nước, lương thực, năng lượng và nguyên liệu, và họ làm thay đổi nó: tháo nước, làm ruộng bậc thang, tưới tiêu, phát quang và lát đường. Môi trường hạn chế con người đến mức nào là một trong những cuộc tranh luận lâu đời nhất của địa lí học.</p>
      <p><b>Thuyết quyết định luận môi trường</b> cho rằng môi trường tự nhiên, trước hết là khí hậu, quyết định hành vi con người và trình độ phát triển của một xã hội. Ellen Churchill Semple và Ellsworth Huntington lập luận vào đầu thế kỉ XX rằng khí hậu ôn đới sinh ra những dân tộc năng động, tiến bộ còn khí hậu nhiệt đới thì không. Quan niệm này từng được dùng để biện minh cho chủ nghĩa thực dân và phân biệt chủng tộc, và nó không đứng vững trước bằng chứng: những môi trường giống nhau lại có các xã hội rất khác nhau, và xã hội thay đổi nhanh hơn khí hậu nhiều.</p>
      <p><b>Thuyết khả năng luận</b>, của nhà địa lí người Pháp Paul Vidal de la Blache, cho rằng môi trường đặt ra giới hạn và mở ra những khả năng, và con người lựa chọn giữa chúng dựa trên văn hóa và công nghệ của mình. Phần lớn các nhà địa lí ngày nay làm việc theo tinh thần đó, đồng thời thừa nhận rằng một số môi trường khiến một số lựa chọn khó hơn nhiều.</p>
      <p>Hình vẽ cho thấy hai cách đối phó với vùng đất khó khăn. Ở <b>Hà Lan</b>, khoảng ${M.NL.below}% diện tích đất nước nằm dưới mực nước biển; điểm thấp nhất là −${-M.NL.lowest} m. Người Hà Lan xây <b>đê</b> để chặn biển và tháo nước vùng đất phía sau thành các <b>polder</b> (${red('red')}), ban đầu bơm nước lên bằng cối xay gió, sau đó bằng máy bơm hơi nước và điện. Đập Afsluitdijk (${M.NL.afsluit}) đã ngăn vịnh Zuiderzee bằng một con đập dài ${M.NL.afsluitKm} km. Ở mặt cắt, con mương chứa nước mưa và nước thấm, còn cối xay gió nâng nước qua đê ra biển (${blue('blue')}). Trên các ngọn núi của Ifugao ở Philippines, nông dân đào sườn đồi thành những <b>ruộng bậc thang</b> ngập nước để trồng lúa, đó là ruộng bậc thang lúa Banaue (Di sản Thế giới của UNESCO, ${M.TERRACE.unesco}), để nước chảy từ bậc này xuống bậc khác.</p>
      <p>Tương tác cũng gây hại. <b>Phát triển bền vững</b> nghĩa là sử dụng tài nguyên theo cách đáp ứng nhu cầu hiện tại mà không phá hỏng chúng cho tương lai. Khi các nhà hoạch định Liên Xô chuyển dòng các con sông đổ vào biển Aral để tưới bông từ thập niên 1960, biển Aral thu nhỏ chỉ còn một phần nhỏ so với trước và các thị trấn đánh cá của nó bị bỏ lại giữa đất liền. Trên Đại Bình nguyên, việc cày xới đồng cỏ rồi hạn hán đã gây ra Dust Bowl (những trận bão bụi) của thập niên 1930. Sử dụng đất (nông nghiệp, đô thị, khai thác mỏ), sự cạn kiệt tài nguyên như tầng nước ngầm và rừng, và ô nhiễm đều là các tương tác giữa con người và môi trường; bảo tồn, năng lượng tái tạo và phục hồi đất ngập nước cũng vậy.</p>`,
    cam: { target: [ST.hei + 3.6, -0.5, 0], az: 0, el: 14, dist: 58 }, lit: 'polder', look: {}, scene: 'hei',
    fig: "Vùng đất do con người tạo ra",
  },
  {
    kicker: '1.6', title: "Các quy mô phân tích", sub: "cùng dữ liệu, các dạng phân bố khác nhau",
    body: `
      <p class="lede">Các nhà địa lí xem xét một câu hỏi ở các <b>quy mô phân tích</b> khác nhau: toàn cầu, khu vực, quốc gia và địa phương. Cùng một dữ liệu, được gộp trên những khu vực lớn hơn hay nhỏ hơn, có thể cho thấy những dạng phân bố rất khác nhau, và một dạng phân bố ở quy mô này có thể che giấu dạng ngược lại ở quy mô khác.</p>
      <p>Đừng nhầm lẫn hai nghĩa của “tỉ lệ” (scale). <b>Tỉ lệ bản đồ</b> là tỉ số giữa khoảng cách trên bản đồ và khoảng cách thực tế (1.1); thước tỉ lệ trên hình vẽ cho thấy ${M.KM_BAR} km. <b>Quy mô phân tích</b> là kích thước của khu vực đang được nghiên cứu, hoặc kích thước của các đơn vị mà dữ liệu được gộp vào: thế giới, một khu vực gồm nhiều quốc gia, một quốc gia, các bang của nó, các quận của nó, một thành phố, một khu phố.</p>
      <p>Hình vẽ gộp một tập dữ liệu, cuộc bầu cử tổng thống năm 2020, ở hai quy mô. Ở quy mô <b>quốc gia</b> chỉ có một kết quả: Joe Biden thắng phiếu phổ thông, ${f1(M.share('biden'))}% so với ${f1(M.share('trump'))}% của Donald Trump, trong tổng số ${n(M.VOTE.total)} phiếu. Ở quy mô <b>bang</b>, bản đồ chia ra: Biden thắng ${M.BIDEN.length} bang và Đặc khu Columbia, Trump thắng ${M.TRUMP.length} bang, và số phiếu đại cử tri là ${M.VOTE.ev.biden}–${M.VOTE.ev.trump}. Ở quy mô <b>quận</b>, bản đồ sẽ lại khác nữa: Trump thắng khoảng ${n(M.COUNTIES.trump)} trong số khoảng ${n(M.COUNTIES.all)} quận, chủ yếu là các quận nông thôn ít cử tri, còn Biden thắng các quận đô thị đông dân. Bản đồ nào là “đúng”? Mỗi bản đồ đúng ở quy mô của nó; mỗi bản đồ trả lời một câu hỏi khác nhau.</p>
      <table class="data">
        <tr><th>quy mô phân tích</th><th>câu hỏi mà nó trả lời</th></tr>
        <tr><td>toàn cầu</td><td>dân số trên thế giới tăng nhanh nhất ở đâu?</td></tr>
        <tr><td>khu vực</td><td>Đông Nam Á so với Nam Á như thế nào?</td></tr>
        <tr><td>quốc gia</td><td>dân số Hoa Kỳ có đang tăng không?</td></tr>
        <tr><td>địa phương</td><td>những khu phố nào của một thành phố đang tăng dân số, những khu nào đang giảm?</td></tr>
      </table>
      <p>Dữ liệu gộp ở quy mô phân tích lớn (cả một quốc gia) cho một giá trị trung bình; ở quy mô nhỏ hơn (bang, quận) chúng cho thấy sự khác biệt bên trong. Mức trung bình quốc gia che giấu những khác biệt vùng và địa phương: thu nhập bình quân đầu người của một nước không cho biết gì về khoảng cách giữa tỉnh giàu nhất và tỉnh nghèo nhất. Chọn quy mô là một phần của lập luận, nên các câu hỏi AP thường hỏi một dạng phân bố thay đổi thế nào khi quy mô thay đổi.</p>`,
    cam: MAP(ST.scale, 0, 1.2), lit: 'states', look: {}, scene: 'scale',
    fig: "Một cuộc bầu cử ở hai quy mô",
  },
  {
    kicker: '1.7', title: "Phân tích theo vùng", sub: "vùng đồng nhất, vùng chức năng và vùng nhận thức",
    body: `
      <p class="lede">Một <b>vùng</b> là khu vực có chung một hay nhiều đặc điểm, hoặc được gắn kết với nhau bằng các mối liên hệ. Chia thế giới thành các vùng (phân vùng) giúp nghiên cứu dễ hơn, nhưng các vùng do con người tạo ra, và ranh giới của chúng thường mờ, chồng lấn và gây tranh cãi.</p>
      <p><b>Vùng đồng nhất</b> (vùng thuần nhất) được xác định bởi một đặc điểm chung trên toàn vùng: một ngôn ngữ, một tôn giáo, một kiểu khí hậu, một loại cây trồng, một chính phủ. Ranh giới của nó có thể đo được, dù với các đặc điểm văn hóa thì thường là một vùng chuyển tiếp dần dần. Quốc gia và bang là các vùng đồng nhất; vành đai ngô (Corn Belt) hay khu vực mà tiếng Pháp là ngôn ngữ chính cũng vậy. Hình vẽ trước hết cho thấy <b>miền Nam</b> như Cục Điều tra Dân số xác định (${blue('blue')}): ${M.SOUTH.length} bang và Đặc khu Columbia, được chọn để làm thống kê, với một ranh giới rõ nét.</p>
      <p><b>Vùng chức năng</b> (vùng nút) được tổ chức quanh một <b>nút</b>, tức một trung tâm, và được xác định bằng các mối liên hệ với nó: đi làm đến một thành phố, độc giả của một tờ báo, sóng của một đài truyền hình, vùng giao hàng của một tiệm pizza, trung tâm của một hãng hàng không. Nó mạnh nhất ở nút và yếu dần ra ngoài, theo sự suy giảm theo khoảng cách (1.4). Sau đó hình vẽ cho thấy vùng chức năng của ${M.NODE.name} (${red('red')}), cao nhất ở nút, với các luồng đi ra ${M.LINKS.slice(0, 4).map(l => l.name).join(', ')} và các thành phố khác xung quanh.</p>
      <p><b>Vùng nhận thức</b> (vùng dân gian) tồn tại trong tâm trí con người: một cảm nhận chung về bản sắc của một nơi, chứ không phải một đường ranh giới đo được. “Miền Nam”, “miền Trung Tây”, “Trung Đông” là các vùng nhận thức: mọi người đồng ý về lõi và bất đồng về rìa. Texas thuộc miền Nam hay miền Tây Nam? Còn Missouri? Lớp cuối cùng (màu sẫm) minh họa một vùng như vậy, mạnh nhất ở lõi và mờ dần ra ngoài; các cuộc khảo sát thực tế cho thấy cùng một hình dạng.</p>
      <table class="data">
        <tr><th>vùng</th><th>được xác định bởi</th><th>ranh giới</th><th>ví dụ</th></tr>
        <tr><td>đồng nhất</td><td>một đặc điểm chung</td><td>đo được, thường là vùng chuyển tiếp</td><td>một quốc gia; vùng nói tiếng Pháp; vành đai ngô</td></tr>
        <tr><td>chức năng</td><td>các mối liên hệ với một nút</td><td>nơi các mối liên hệ yếu dần</td><td>một vùng đô thị; một thị trường truyền hình; một vùng giao hàng</td></tr>
        <tr><td>nhận thức</td><td>điều mà mọi người tin</td><td>mơ hồ, tùy theo người được hỏi</td><td>miền Nam; miền Trung Tây; Trung Đông</td></tr>
      </table>
      <p>Các vùng chồng lấn và lồng vào nhau ở các quy mô khác nhau (Georgia thuộc miền Nam theo Cục Điều tra Dân số, nằm trong vùng chức năng của Atlanta và thuộc “miền Nam” nhận thức của hầu như mọi người), và ranh giới của chúng gây tranh cãi: biên giới của Trung Đông, của châu Âu, của Kashmir và của Bờ Tây được tranh luận trên bản đồ, trong lớp học và trong chiến tranh.</p>`,
    cam: MAP(ST.regions, 0, 0.8), lit: 'functional', look: {}, scene: 'regions',
    fig: "Ba loại vùng",
  },
];

const latNow = s => M.tissotLat(s.c);
const proj = p => ({ text: `Phép chiếu ${p.name} (${p.y}, ${p.by}). Giữ đúng ${p.keeps}; làm sai lệch ${p.loses}. Dùng cho ${p.use}.`,
  facts: s => { const l = latNow(s), a = M.scales(p.f, 20 * D, l * D).area; return [["hình tròn tại", `${f1(Math.abs(l))}° ${l < 0 ? 'S' : 'N'}`], ["được vẽ ở", `${f1(a)}× diện tích thật của nó`]]; } });
const seatFacts = () => [...gain, ...loss].map(([st, v]) => [stName(st), `${M.seats2010(st)} → ${M.SEATS[st]} (${v > 0 ? '+' : '−'}${Math.abs(v)})`]);

export const PLATES = {
  density: { text: "Mật độ dân số, người trên km² đất liền, theo quốc gia (Ngân hàng Thế giới, 2022): bản đồ phân vùng màu bốn cấp, từng cấp được nâng lên lần lượt. Dưới 25 giữ phẳng.", facts: s => { const k = M.coverClass(s.c); return [['world', `${M.WORLD_DENSITY} trên km²`], ['Bangladesh', dens(M.DENSITY['Bangladesh'])], ['Mongolia', dens(M.DENSITY['Mongolia'])], ["đang nâng lên", k >= 0 ? M.CLASS_NAMES[k] : '—']]; } },
  ...Object.fromEntries(M.PROJ.map(p => [p.key, proj(p)])),
  tissot: { text: "Một hình tròn có kích thước thật không đổi (rộng 5°), như mỗi phép chiếu vẽ nó: chỉ báo Tissot. Hình đỏ trượt từ 60° Nam đến 70° Bắc rồi quay lại; các hình xám đứng cách nhau 30° và 60°.", facts: s => { const l = latNow(s); return [['latitude', `${f1(l)}°`], ["Diện tích theo Mercator", `${f1(M.mercArea(l))}×`], ["Diện tích theo Gall–Peters", `${f1(M.scales(M.peters, 20 * D, l * D).area)}×`]]; } },
  greenland: { text: `Greenland: ${n(M.AREA.Greenland)} km². Phép chiếu Mercator vẽ nó lớn gấp khoảng ${f1(mercG)} lần, lớn như châu Phi.`, facts: () => [["diện tích thật", `${n(M.AREA.Greenland)} km²`], ["Mercator, ở 72° B", `lớn gấp ${f1(mercG)} lần`]] },
  africa: { text: `Châu Phi: khoảng ${n(M.AREA.Africa / 1e6)} triệu km², gấp ${f1(M.AREA.Africa / M.AREA.Greenland)} lần Greenland. Trên các bản đồ diện tích bằng nhau, sự khác biệt hiện rõ.`, facts: () => [["diện tích thật", `${n(M.AREA.Africa / 1e6)} triệu km²`], ["Châu Phi ÷ Greenland", f1(M.AREA.Africa / M.AREA.Greenland)]] },
  cities: { text: "Một lớp điểm: các thành phố lớn nhất của Ai Cập và các thị trấn trong thung lũng.", facts: () => M.CITIES.map(c => [c.name, `${c.lat}° B, ${c.lon}° Đ`]) },
  people: { text: `Một lớp vùng: nơi người Ai Cập sinh sống, thung lũng và châu thổ sông Nile (vẽ gần đúng). Khoảng ${Math.round(M.EGYPT.share * 100)}% dân số sống trên khoảng ${Math.round(M.EGYPT.land * 100)}% diện tích đất.`, facts: () => [['people', `khoảng ${M.EGYPT.pop} triệu`], ["mật độ, cả nước", `${Math.round(M.EGYPT.density)} trên km²`], ["mật độ nơi họ sinh sống", `khoảng ${n(M.egyptValley())} người/km²`]] },
  nile: { text: "Một lớp đường: sông Nile từ hồ Nasser đến hai nhánh châu thổ ở Rosetta và Damietta.", facts: () => [['flows', "từ nam lên bắc"], ['branches', "Rosetta, Damietta"]] },
  satellite: { text: `Viễn thám: một vệ tinh chụp ảnh mặt đất theo từng dải khi bay qua, ở đây là từ nam lên bắc. Landsat đã làm vậy từ năm ${M.GPS.landsat}.`, facts: s => [['pass', `${Math.round(M.satU(s.c) * 100)}% bề ngang`]] },
  gps: { text: `Hệ thống định vị toàn cầu: ${M.GPS.sats} vệ tinh ở độ cao khoảng ${n(M.GPS.km)} km phát đi thời gian và vị trí của chúng; một máy thu nhìn thấy ${M.GPS.need} vệ tinh sẽ xác định được vị trí tuyệt đối của nó.`, facts: () => [['satellites', `${M.GPS.sats}`], ["số cần nhìn thấy", `${M.GPS.need}`]] },
  gain: { text: "Các bang được thêm ghế Hạ viện sau cuộc điều tra dân số năm 2020, nâng lên theo số ghế tăng thêm.", facts: () => seatFacts().slice(0, gain.length) },
  loss: { text: "Các bang mất một ghế sau cuộc điều tra dân số năm 2020.", facts: () => seatFacts().slice(gain.length) },
  seats: { text: `Số ghế Hạ viện theo bang, diện tích hình tròn ứng với số ghế (ký hiệu phân cấp): tổng cộng ${M.CENSUS.house}. Các bang quá nhỏ để có một ô trên bản đồ này, cùng Alaska và Hawaii, được bỏ qua.`, facts: s => [['census', M.houseU(s.c) > 0.5 ? '2020' : '2010'], ["California", `${M.houseU(s.c) > 0.5 ? M.SEATS.CA : M.seats2010('CA')}`], ["Texas", `${M.houseU(s.c) > 0.5 ? M.SEATS.TX : M.seats2010('TX')}`], ["người mỗi ghế", n(M.perSeat())]] },
  town: { text: "Một thị trấn chợ, là nút, và vùng nông thôn quanh nó chia thành các vành đai 1 km. Những người màu xám mua sắm ở nơi khác (giả định).", facts: () => [['people', "3 người trên một đơn vị diện tích, rải đều"]] },
  decay: { text: "Sự suy giảm theo khoảng cách: những người đi bộ màu đỏ là những người ở mỗi vành đai đi mua sắm ở thị trấn. Tỉ lệ giảm đi một nửa sau mỗi ki-lô-mét (giả định).", facts: () => [1, 2, 3, 4, 5].map(k => [`${k} km`, `${M.shoppers(k)} trên 100`]) },
  curve: { text: "Số người mua sắm trên 100 người theo khoảng cách: các cột cho từng vành đai và đường cong suy giảm đi qua chúng (giả định).", facts: () => [["1 km", `${M.shoppers(1)}`], ["mỗi km xa thêm", `× ${M.DECAY.ratio}`]] },
  patterns: { text: `Dạng phân bố: mỗi dạng ${M.PATTERN_N} điểm, tập trung (đỏ), ngẫu nhiên (xám), phân tán (xanh lam).`, facts: () => [['clustered', "gần nhau, thành từng nhóm"], ['dispersed', "rải đều cách xa nhau"]] },
  sea: { text: "Biển Bắc, mốc mà mặt cắt dùng để đo: 0 m.", facts: () => [["mực nước biển", "0 m"]] },
  dike: { text: "Một con đê: bờ đất bằng sét và cát giữ biển không tràn vào vùng đất thấp hơn nó.", facts: () => [["đỉnh đê (hình vẽ)", `+${M.SECTION.crest} m`], ["Afsluitdijk", `${M.NL.afsluit}, ${M.NL.afsluitKm} km`]] },
  polder: { text: `Một polder: vùng đất được tháo nước từ biển hoặc hồ, nằm dưới mực nước biển, được giữ khô bằng cách bơm nước. Khoảng ${M.NL.below}% diện tích Hà Lan nằm dưới mực nước biển.`, facts: s => [["đáy (hình vẽ)", `−${-M.SECTION.floor} m`], ["điểm thấp nhất", `−${-M.NL.lowest} m`], ["mương hiện tại", `−${f1(-M.ditch(s.c))} m`]] },
  mill: { text: "Một cối xay gió thoát nước: sức gió quay bánh xe múc nước hoặc trục vít để nâng nước từ các con mương của polder qua đê. Máy bơm hơi nước xuất hiện vào những năm 1800, máy bơm điện đến sau.", facts: s => [["đang nâng nước", `${f1(-M.ditch(s.c))} m`]] },
  terraces: { text: `Ruộng bậc thang lúa Banaue ở Ifugao, Philippines: sườn núi được đào thành các bậc ngập nước, nước được dẫn từ bậc này sang bậc khác (Di sản Thế giới của UNESCO, ${M.TERRACE.unesco}).`, facts: () => [["các bậc (hình vẽ)", `${M.TERRACE.steps}`]] },
  nation: { text: `Cả nước như một đơn vị: Biden ${f1(M.share('biden'))}%, Trump ${f1(M.share('trump'))}% số phiếu phổ thông (FEC).`, facts: () => [['votes', n(M.VOTE.total)], ["Biden", `${f1(M.share('biden'))}%`], ["Trump", `${f1(M.share('trump'))}%`]] },
  states: { text: "Cũng cuộc bầu cử ấy ở quy mô các bang, mỗi bang theo người thắng toàn bang. Maine và Nebraska còn trao một phiếu đại cử tri theo khu vực.", facts: () => [["Biden", `${M.BIDEN.length} bang và DC`], ["Trump", `${M.TRUMP.length} states`], ["số phiếu đại cử tri", `${M.VOTE.ev.biden}–${M.VOTE.ev.trump}`]] },
  vote: { text: "Số phiếu phổ thông như một thanh duy nhất, ở quy mô quốc gia: xanh lam là Biden, đỏ là Trump, xám là tất cả những người khác.", facts: () => [['others', `${f1(100 - M.share('biden') - M.share('trump'))}%`]] },
  scalebar: { text: `Thước tỉ lệ, một cách nêu tỉ lệ bản đồ: ${M.KM_BAR} km ngoài thực địa.`, facts: () => [['length', `${M.KM_BAR} km`]] },
  formal: { text: `Một vùng đồng nhất: miền Nam theo Cục Điều tra Dân số, ${M.SOUTH.length} bang và DC, được xác định bằng một quy tắc và có ranh giới rõ nét.`, facts: () => [['states', `${M.SOUTH.length} và DC`], ['kind', "đồng nhất (thuần nhất)"]] },
  functional: { text: `Một vùng chức năng: ${M.NODE.name} và khu vực gắn với nó bằng các luồng di chuyển hằng ngày, mạnh nhất ở nút và yếu dần ra ngoài (ranh giới vẽ minh họa).`, facts: () => [['node', M.NODE.name], ["liên kết với", M.LINKS.map(l => l.name).slice(0, 4).join(', ')]] },
  perceptual: { text: "Một vùng nhận thức: miền Nam như người ta hình dung, có một lõi và một rìa mờ dần. Các mức độ chỉ mang tính minh họa, không phải số liệu khảo sát.", facts: () => [['core', "Alabama, Mississippi, Georgia, Louisiana, Nam Carolina"], ["rìa còn tranh cãi", "Texas, Florida, Virginia, Kentucky, Missouri"]] },
};
