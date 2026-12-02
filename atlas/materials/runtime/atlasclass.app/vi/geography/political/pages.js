// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dz = 0.6, dist = 96) => ({ target: [X, 0, dz], az: 0, el: 62, dist });
const n = x => x.toLocaleString('en-US');
const S = M.PLANS.map(P => M.seats(P));
const euIn = y => M.EU[y].filter(c => c !== 'Luxembourg' && c !== 'Malta').concat(M.EU[y].filter(c => c === 'Luxembourg' || c === 'Malta')).join(', ');

export const PAGES = [
  {
    kicker: "Chương 4", title: "Các mô hình và quá trình chính trị", sub: "các nhà nước, ranh giới và chủ quyền",
    body: `
      <p class="lede">Bề mặt đất của Trái Đất hầu như được chia hết cho các nhà nước, và những đường ranh giữa chúng là một trong những thứ có hệ quả lớn nhất mà con người từng vạch ra. Địa lý chính trị hỏi tấm bản đồ ấy được tạo ra như thế nào, phục vụ ai, và điều gì kéo nó rời ra hoặc giữ nó lại với nhau.</p>
      <p>Chương này đi từ các mảnh ghép đến các lực. Trước hết là từ vựng: <b>nhà nước</b>, <b>dân tộc</b>, <b>chủ quyền</b>, và những cách dân tộc và nhà nước khớp hoặc không khớp với nhau. Sau đó là các quá trình đã vạch nên bản đồ: <b>chủ nghĩa thực dân</b>, <b>chủ nghĩa đế quốc</b>, <b>độc lập</b> và <b>phân quyền</b>. Rồi đến <b>ranh giới</b>, cách phân loại, cách hình thành và cách chúng vận hành trên biển và bên trong một nhà nước. Cuối cùng là các <b>hình thức chính quyền</b> và các <b>lực ly tâm</b> và <b>lực hướng tâm</b> thách thức hoặc củng cố chủ quyền, từ các phong trào ly khai đến Liên minh châu Âu.</p>
      <p>Quy mô quan trọng xuyên suốt: một tranh chấp ranh giới vừa mang tính địa phương vừa mang tính toàn cầu, một tổ chức siêu quốc gia hoạt động ở trên nhà nước, còn việc chia lại khu vực bầu cử hoạt động ở dưới nó.</p>
      <p>Hình là các quốc gia trên thế giới, mỗi nước nhô lên một trong bốn độ cao sao cho không có hai nước láng giềng nào cùng độ cao và mọi đường biên giới đều được tô mực; trong ${red('red')}, lần lượt từng nước mà chương này ghé qua.</p>
      <table class="data">
      <tr><th>chủ đề</th><th></th></tr>
      <tr><td>4.1</td><td>Nhập môn địa lý chính trị</td></tr>
      <tr><td>4.2</td><td>Các quá trình chính trị</td></tr>
      <tr><td>4.3</td><td>Quyền lực chính trị và tính lãnh thổ</td></tr>
      <tr><td>4.4</td><td>Xác định ranh giới chính trị</td></tr>
      <tr><td>4.5</td><td>Chức năng của ranh giới chính trị</td></tr>
      <tr><td>4.6</td><td>Ranh giới nội bộ</td></tr>
      <tr><td>4.7</td><td>Các hình thức quản trị</td></tr>
      <tr><td>4.8</td><td>Xác định các nhân tố phân quyền</td></tr>
      <tr><td>4.9</td><td>Thách thức đối với chủ quyền</td></tr>
      <tr><td>4.10</td><td>Hệ quả của lực ly tâm và lực hướng tâm</td></tr>
      </table>
      <p>Chương 4 chiếm khoảng 12–17% bài thi AP.</p>`,
    cam: { target: [ST.cover + 0.5, 0, 0.6], az: 0, el: 64, dist: 76 }, lit: 'example', look: {}, scene: 'cover',
    fig: "Các quốc gia trên thế giới",
  },
  {
    kicker: '4.1', title: "Nhập môn địa lý chính trị", sub: "nhà nước, dân tộc và cách chúng khớp nhau",
    body: `
      <p class="lede"><b>Nhà nước</b> là một đơn vị chính trị: một lãnh thổ có dân cư thường trú, một chính phủ và <b>chủ quyền</b>, quyền được công nhận để tự cai quản mà không bị can thiệp từ bên ngoài. <b>Dân tộc</b> là một cộng đồng người: một nhóm có chung văn hóa, thường là cả ngôn ngữ, tôn giáo, lịch sử và cảm giác thuộc về nhau.</p>
      <p><b>Nhà nước.</b> Ý tưởng hiện đại về các nhà nước có chủ quyền và lãnh thổ thường được truy về Hòa ước Westphalia (${M.WESTPHALIA}), chấm dứt Chiến tranh Ba mươi năm bằng việc công nhận quyền lực của mỗi nhà cai trị trong biên giới của mình. Công ước Montevideo (${M.MONTEVIDEO}) liệt kê những gì một nhà nước cần có: ${M.CRITERIA.join(', ')}. Trên thực tế, sự công nhận của các nhà nước khác cũng quan trọng: Đài Loan đáp ứng mọi tiêu chí nhưng chỉ được một số ít nước công nhận, và Liên Hợp Quốc, với ${M.UN.members} thành viên, không có chỗ ngồi cho nó cũng như cho ${M.UN.observers.join(' and ')}, là các quan sát viên. “Đất nước” là từ thường ngày để chỉ một nhà nước.</p>
      <p><b>Dân tộc.</b> Một dân tộc không cần lãnh thổ hay chính phủ để tồn tại. Benedict Anderson gọi các dân tộc là “những cộng đồng được tưởng tượng”: không thành viên nào biết nhiều hơn một vài người khác, vậy mà họ cảm thấy gắn bó với nhau. <b>Chủ nghĩa dân tộc</b> là niềm tin rằng một dân tộc nên có nhà nước của riêng mình, hoặc là lòng trung thành với nhà nước đó.</p>
      <table class="data">
      <tr><th>thuật ngữ</th><th>nghĩa</th><th>ví dụ</th></tr>
      <tr><td>quốc gia dân tộc</td><td>một nhà nước mà dân cư hầu như đều thuộc một dân tộc</td><td>${M.KINDS[0].eg}</td></tr>
      <tr><td>quốc gia đa dân tộc</td><td>một nhà nước có hai hay nhiều dân tộc</td><td>Vương quốc Anh (Anh, Scotland, Wales, Bắc Ireland), Nga</td></tr>
      <tr><td>dân tộc trải rộng trên nhiều quốc gia</td><td>một dân tộc sống ở hai hay nhiều nhà nước</td><td>${M.KINDS[2].eg}; người Kurd</td></tr>
      <tr><td>dân tộc không có nhà nước</td><td>một dân tộc không có nhà nước của riêng mình</td><td>${M.KINDS[3].eg}, người Palestine</td></tr>
      <tr><td>khu tự trị hoặc bán tự trị</td><td>một phần của nhà nước được tự quản về một số vấn đề</td><td>${M.KINDS[4].eg}, Hồng Kông</td></tr>
      </table>
      <p><b>Người Kurd</b> là trường hợp điển hình trong sách giáo khoa về một dân tộc không có nhà nước và trải rộng trên nhiều quốc gia. Ước tính số lượng của họ từ khoảng ${M.KURDS.lo} đến ${M.KURDS.hi} triệu người, chủ yếu ở nơi ${M.KURDS.states.slice(0, 3).join(', ')} và ${M.KURDS.states[3]} gặp nhau. Sau Thế chiến I, Hiệp ước Sèvres (1920) hứa cho họ cơ hội lập một nhà nước; Hiệp ước Lausanne (1923), vạch ra biên giới của Thổ Nhĩ Kỳ hiện đại, đã bỏ điều đó. Hiến pháp năm ${M.KURDS.krg} của Iraq công nhận <b>Vùng Kurdistan</b>, có nghị viện và lực lượng an ninh riêng: một khu tự trị. Cuộc trưng cầu năm ${M.KURDS.vote} của vùng này cho kết quả ${M.KURDS.yes}% ủng hộ độc lập, nhưng không nhà nước nào công nhận và Baghdad giành lại thành phố Kirkuk đang tranh chấp vài tuần sau đó.</p>
      <p>Rất ít nhà nước là quốc gia dân tộc thực sự. Ngay cả Nhật Bản và Iceland cũng có các dân tộc thiểu số (người Ainu và người Ryukyu ở Nhật Bản), và hầu hết các nhà nước là đa dân tộc. Sự lệch nhau giữa bản đồ các dân tộc và bản đồ các nhà nước là một nguồn xung đột chính của chương này.</p>
      <p>Hình: ${red('red')} các vùng đất có đa số là người Kurd (xấp xỉ) trên bốn nhà nước; ${blue('blue')} Vùng Kurdistan tự trị của Iraq. Bên dưới là năm kiểu khớp nhau dưới dạng sơ đồ: các bệ là nhà nước, các hình người là dân cư, màu đỏ là dân tộc đang xét.</p>`,
    cam: { target: [ST.nation, 0, -0.4], az: 0, el: 58, dist: 60 }, lit: 'kurds', look: {}, scene: 'nation',
    fig: "Dân tộc và nhà nước",
  },
  {
    kicker: '4.2', title: "Các quá trình chính trị", sub: "chủ nghĩa thực dân, chủ nghĩa đế quốc, độc lập và phân quyền",
    body: `
      <p class="lede">Bản đồ chính trị là sản phẩm của các quá trình lịch sử. <b>Chủ nghĩa thực dân</b> và <b>chủ nghĩa đế quốc</b> đã vạch ranh giới trên phần lớn thế giới; các <b>phong trào giành độc lập</b> và <b>quyền tự quyết</b> biến các thuộc địa thành nhà nước; và <b>phân quyền</b> tiếp tục thay đổi bản đồ bên trong và giữa chúng.</p>
      <p><b>Chủ nghĩa thực dân</b> là việc một nhà nước định cư và trực tiếp kiểm soát lãnh thổ ngoài biên giới của mình; <b>chủ nghĩa đế quốc</b> là việc mở rộng rộng hơn quyền lực của một nhà nước lên các dân tộc khác, bằng cai trị, bằng vũ lực hay bằng kiểm soát kinh tế. Làn sóng thực dân đầu tiên của châu Âu (từ những năm 1500) chiếm châu Mỹ và các trạm buôn bán ven biển; làn sóng thứ hai, vào cuối những năm 1800, chiếm châu Phi và phần lớn châu Á và Thái Bình Dương. Tại Hội nghị Berlin (${M.BERLIN[0]}–${M.BERLIN[1]}), các cường quốc châu Âu đặt ra luật chơi cho việc giành châu Phi; đến năm 1914 chỉ còn Ethiopia và Liberia là độc lập.</p>
      <table class="data">
      <tr><th>cường quốc năm 1914</th><th>các lãnh thổ châu Phi trên bản đồ</th></tr>
      ${M.EMPIRES.map(p => `<tr><td>${p}</td><td>${Object.keys(M.AFRICA).filter(c => M.AFRICA[c][0] === p).length}</td></tr>`).join('')}
      </table>
      <p><b>Độc lập.</b> Hai cuộc thế chiến làm suy yếu các cường quốc thực dân, và Hiến chương LHQ (1945) khẳng định <b>quyền tự quyết</b> của các dân tộc, quyền của một dân tộc được chọn chính phủ của mình. Các thuộc địa giành độc lập bằng đàm phán (Ghana, ${M.AFRICA.Ghana[1]}, thường được gọi là nước đầu tiên ở châu Phi hạ Sahara) hoặc bằng chiến tranh (Algeria khỏi Pháp, ${M.AFRICA.Algeria[1]}; Angola và Mozambique khỏi Bồ Đào Nha, ${M.AFRICA.Angola[1]}). Năm ${M.YEAR_OF_AFRICA}, “Năm châu Phi”, ${M.inYear(M.YEAR_OF_AFRICA).length} nhà nước châu Phi giành độc lập. Các nhà nước mới hầu hết giữ nguyên ranh giới thời thuộc địa, mà Tổ chức Thống nhất châu Phi (1963) chọn tôn trọng thay vì vẽ lại, nên nhiều nước chứa các dân tộc đối địch hoặc chia cắt các dân tộc giữa họ.</p>
      <p><b>Phân quyền</b> là việc chuyển quyền lực từ chính quyền trung ương cho các vùng, hoặc việc một nhà nước tan thành những nhà nước nhỏ hơn: Liên Xô năm ${M.USSR.end}, Nam Tư từ ${M.YUGO.from}, Sudan khi Nam Sudan ly khai năm ${M.SSUDAN.free}. Phân quyền có thể diễn ra hòa bình (“Cuộc ly hôn Nhung” của Tiệp Khắc, 1993) hoặc bạo lực (Nam Tư). Các chủ đề 4.8 và 4.9 quay lại vấn đề này.</p>
      <p>Hình: châu Phi từ 1914 đến 2014. ${red("Đỏ")} là sự cai trị thực dân (các lãnh thổ của Anh cao nhất, rồi đến Pháp, các cường quốc khác thấp nhất; các thuộc địa Đức chuyển sang các nước ủy trị sau Thế chiến I); mỗi nhà nước chuyển ${blue('blue')} khi độc lập và nhô lên trong chốc lát. Eritrea và Nam Sudan hiện màu xanh lam khi còn là một phần của Ethiopia và Sudan. Tây Sahara (màu xám) chưa bao giờ là một nhà nước.</p>`,
    cam: { target: [ST.process, 0, 0.6], az: 0, el: 70, dist: 72 }, lit: 'free', look: {}, scene: 'process',
    fig: "Châu Phi, 1914–2014",
  },
  {
    kicker: '4.3', title: "Quyền lực chính trị và tính lãnh thổ", sub: "kiểm soát không gian và các tài nguyên trong đó",
    body: `
      <p class="lede">Quyền lực chính trị được thể hiện về mặt địa lý dưới dạng kiểm soát con người, đất đai và tài nguyên. <b>Tính lãnh thổ</b> là mối liên hệ của con người, văn hóa và hệ thống kinh tế của họ với đất đai: nỗ lực kiểm soát một khu vực bằng cách tuyên bố chủ quyền và bảo vệ nó.</p>
      <p><b>Tính lãnh thổ</b> hoạt động ở mọi quy mô: địa bàn của một băng nhóm, một khu dân cư có cổng, biên giới của một nhà nước, các yêu sách của nó trên biển. Các đảo nhân tạo của Trung Quốc ở quần đảo Trường Sa, xây từ năm 2013, và “đường chín đoạn” của nước này ở Biển Đông là tính lãnh thổ trên biển: yêu sách đối với cá, dầu mỏ và khí đốt bên dưới, bị một tòa trọng tài quốc tế bác bỏ năm 2016.</p>
      <p><b>Chủ nghĩa thực dân mới</b> là việc một nhà nước kiểm soát nhà nước khác, hoặc bị các công ty kiểm soát, thông qua áp lực kinh tế, chính trị hay văn hóa thay vì cai trị trực tiếp: sự phụ thuộc vào các khoản vay và điều kiện đi kèm, vào xuất khẩu một loại nguyên liệu thô duy nhất, hoặc vào các công ty nước ngoài sở hữu mỏ và đồn điền. Kwame Nkrumah, tổng thống đầu tiên của Ghana, đã đặt tên cho nó năm 1965. Các nhà phê phán thấy những mô thức tân thực dân trong các khoản nợ của các nước nghèo và trong một số khoản đầu tư nước ngoài vào đất đai và mỏ ở châu Phi.</p>
      <p><b>Điểm nghẽn</b> là những chỗ hẹp trên một tuyến đường khó tránh: một eo biển hoặc một kênh đào. Ai kiểm soát một điểm nghẽn thì có quyền lực đối với thương mại phải đi qua đó. Qua Eo biển Hormuz năm ${M.HORMUZ.year} có khoảng ${M.HORMUZ.mbd} triệu thùng dầu mỗi ngày đi qua, khoảng ${M.HORMUZ.share}% mức tiêu thụ của thế giới (EIA), nên những đe dọa đóng nó làm giá dầu thế giới biến động.</p>
      <table class="data">
      <tr><th>điểm nghẽn</th><th>vì sao quan trọng</th></tr>
      ${M.CHOKE.map(k => `<tr><td>${k.name}</td><td>${k.what}</td></tr>`).join('')}
      </table>
      <p><b>Vành đai phân mảnh</b> (shatterbelt) là những vùng bị kẹt giữa các cường quốc bên ngoài mạnh hơn và bị chia rẽ bên trong bởi xung đột sắc tộc, tôn giáo hoặc chính trị, khiến các tranh chấp địa phương trở thành chiến tranh ủy nhiệm. Nhà địa lý Saul Cohen gọi tên Trung Đông và, trong Chiến tranh Lạnh, Đông Nam Á và châu Phi hạ Sahara; Đông Âu, nằm giữa Đức và Nga, từng là một vành đai như vậy trong cả hai cuộc thế chiến. Nội chiến Syria sau năm 2011, với Nga, Iran, Thổ Nhĩ Kỳ và Hoa Kỳ đều dính líu, cho thấy mô thức này.</p>
      <p>Hình: ${red('red')} điểm nghẽn, điểm được nêu tên nhô lên, và các tàu chở dầu trên những tuyến đường chạy qua chúng; ${blue('blue')} Trung Đông như một vành đai phân mảnh.</p>`,
    cam: MAP(ST.power + 0.5, 0.2, 80), lit: 'choke', look: {}, scene: 'power',
    fig: "Các điểm nghẽn",
  },
  {
    kicker: '4.4', title: "Xác định ranh giới chính trị", sub: "ranh giới được vạch ra khi nào và như thế nào",
    body: `
      <p class="lede">Ranh giới được phân loại theo hai cách: theo <b>thời điểm</b> chúng được vạch ra, so với việc định cư trên đất (có trước, có sau, áp đặt, di tích), và theo <b>cách</b> vạch, tức chúng đi theo cái gì (thuận theo, hình học, và các đặc điểm tự nhiên như sông và núi).</p>
      <table class="data">
      <tr><th>loại</th><th>nghĩa</th><th>ví dụ</th></tr>
      ${M.BTYPES.map(b => `<tr><td>${b.name}</td><td>${b.note}</td><td>${b.eg} (${b.when})</td></tr>`).join('')}
      </table>
      <p>Ranh giới <b>có trước</b> (antecedent) có trước con người: vĩ tuyến ${M.US_CANADA} giữa Hoa Kỳ và Canada được đặt ở phía tây các Hồ Lớn năm 1818 và kéo đến Thái Bình Dương năm 1846, trước khi hầu hết đất được định cư. (Nó cũng là ranh giới hình học.) Ranh giới <b>có sau</b> (subsequent) được vạch sau khi định cư, thường sau xung đột, khi các nền văn hóa đã phát triển; ranh giới Trung Quốc–Việt Nam đã dịch chuyển qua hai nghìn năm tiếp xúc và được ấn định bằng hiệp ước năm 1999. Ranh giới <b>thuận theo</b> (consequent), hay ranh giới dân tộc học, là ranh giới có sau được vạch cho khớp với một ranh giới văn hóa như ngôn ngữ hoặc tôn giáo: cuộc chia cắt Ấn Độ thuộc Anh năm 1947 theo tôn giáo thành Ấn Độ và Pakistan (Đông Pakistan trở thành Bangladesh năm 1971), khiến có lẽ 15 triệu người bị bật gốc.</p>
      <p>Ranh giới <b>áp đặt</b> (superimposed) bị các cường quốc bên ngoài áp lên một khu vực, bất chấp các nền văn hóa vốn có ở đó: biên giới thuộc địa của châu Phi, hay vĩ tuyến 38, mà Hoa Kỳ và Liên Xô chọn năm 1945 để chia đôi Triều Tiên giữa họ. Ranh giới <b>di tích</b> (relic) không còn hoạt động nhưng vẫn để lại dấu vết trên cảnh quan: biên giới nội địa Đức ${M.INNER.from}–${M.INNER.to}, với Bức tường Berlin (${M.INNER.wall[0]}–${M.INNER.wall[1]}); Trường thành Hadrian; Vạn Lý Trường Thành.</p>
      <p>Ranh giới <b>hình học</b> (geometric) là các đường thẳng theo vĩ tuyến hoặc kinh tuyến, phổ biến ở nơi chúng được vạch ra từ xa trên vùng đất mà người vạch ít biết: vĩ tuyến ${M.EGYPT_SUDAN} giữa Ai Cập và Sudan, nhiều đường ranh giữa các bang của Mỹ. Ranh giới <b>tự nhiên</b> đi theo sông (Rio Grande), núi (dãy Pyrenees giữa Pháp và Tây Ban Nha) hoặc hồ; chúng trông có vẻ tự nhiên nhưng sông đổi dòng, và các đường phân thủy bị tranh chấp.</p>
      <p>Một đường ranh giới có thể mang nhiều nhãn: ranh giới của Triều Tiên là áp đặt và từng là hình học khi được vạch ra; đường Mỹ–Canada là có trước và hình học.</p>
      <p>Hình: sáu đường ranh giới có thật, mỗi loại một đường, ${red('red')} ở một phía và ${blue('blue')} ở phía kia; mỗi tấm dựng lên lần lượt. Đến lượt ranh giới di tích, cả hai phía nhô lên cùng một độ cao: ranh giới đã biến mất khỏi mặt đất.</p>`,
    cam: { target: [ST.types, 0, 0.8], az: 0, el: 66, dist: 80 }, lit: 'superimposed', look: {}, scene: 'types',
    fig: "Sáu đường ranh giới",
  },
  {
    kicker: '4.5', title: "Chức năng của ranh giới chính trị", sub: "từ hiệp ước đến trạm biên phòng, và ra tới biển",
    body: `
      <p class="lede">Ranh giới đánh dấu giới hạn của chủ quyền: nơi luật pháp, thuế và lực lượng vũ trang của một nhà nước chấm dứt và của nhà nước khác bắt đầu. Thiết lập một đường ranh giới cần bốn giai đoạn, và giai đoạn nào cũng có thể bị tranh cãi.</p>
      <table class="data">
      <tr><th>giai đoạn</th><th>ranh giới được</th></tr>
      ${M.STAGES.map(s => `<tr><td>${s.name}</td><td>${s.what}</td></tr>`).join('')}
      </table>
      <p>Ranh giới được <b>xác định</b> (defined) bằng ngôn ngữ pháp lý của một hiệp ước, được <b>hoạch định</b> (delimited) khi được vẽ trên bản đồ, được <b>phân giới</b> (demarcated) khi được đánh dấu trên thực địa bằng cột mốc, hàng rào hoặc tường, và được <b>quản lý</b> (administered) khi một nhà nước thực thi nó: ai và cái gì được qua, với hải quan và hộ chiếu. Nhiều ranh giới được xác định nhưng chưa bao giờ được phân giới; ranh giới Ấn Độ–Trung Quốc trên dãy Himalaya chưa bao giờ được thỏa thuận, và quân đội hai nước đã giao tranh ở đó năm 2020.</p>
      <p><b>Các tranh chấp</b> có nhiều loại: <b>định nghĩa</b> (về câu chữ của hiệp ước), <b>vị trí</b> (về việc đường ranh đi đâu trên thực địa, như khi ranh giới sông dịch chuyển), <b>vận hành</b> (về cách ranh giới hoạt động: di cư, buôn lậu) và <b>phân bổ</b> (về tài nguyên nằm vắt qua nó, như mỏ dầu hay nguồn nước). Ranh giới có thể phản ánh hoặc tạo ra quyền lực: chúng có thể chia cắt một dân tộc hoặc thống nhất một nhà nước, và khi điều kiện chính trị, kinh tế và văn hóa thay đổi, chúng có thể bị vạch lại.</p>
      <p><b>Biển.</b> Công ước của Liên Hợp Quốc về Luật Biển (UNCLOS), ký năm ${M.UNCLOS.signed} và có hiệu lực từ ${M.UNCLOS.force}, đo các vùng từ đường cơ sở của quốc gia ven biển (đường mực nước thấp dọc bờ biển). Một hải lý bằng ${M.NMI} km.</p>
      <table class="data">
      <tr><th>vùng</th><th>kéo dài đến</th><th>quốc gia ven biển</th></tr>
      <tr><td>lãnh hải</td><td>${M.UNCLOS.terr} hải lý (${(M.UNCLOS.terr * M.NMI).toFixed(1)} km)</td><td>có chủ quyền, như trên đất liền; tàu nước ngoài chỉ có quyền qua lại vô hại</td></tr>
      <tr><td>vùng tiếp giáp lãnh hải</td><td>${M.UNCLOS.contig} hải lý</td><td>có thể thực thi luật hải quan, thuế, nhập cư và ô nhiễm</td></tr>
      <tr><td>vùng đặc quyền kinh tế (EEZ)</td><td>${M.UNCLOS.eez} hải lý (${n(Math.round(M.UNCLOS.eez * M.NMI))} km)</td><td>chỉ riêng quốc gia này được đánh bắt cá và khai thác dầu, khí và khoáng sản; các nước khác có thể đi tàu và bay qua</td></tr>
      <tr><td>vùng biển quốc tế</td><td>bên ngoài</td><td>không nhà nước nào có chủ quyền</td></tr>
      </table>
      <p>Khi hai bờ biển cách nhau gần hơn ${2 * M.UNCLOS.eez} hải lý thì EEZ của chúng chồng lên nhau và phải được phân chia bằng thỏa thuận, một nguồn tranh chấp thường xuyên (Biển Đông, các mỏ khí đốt ở phía đông Địa Trung Hải). Một nhà nước có thể đòi thềm lục địa vượt ra ngoài EEZ, đến ${M.UNCLOS.shelf} hải lý. Hoa Kỳ chưa phê chuẩn UNCLOS, dù tuân thủ các quy tắc của nó về các vùng biển.</p>
      <p>Hình: phía sau là bốn giai đoạn, giai đoạn được nêu tên nhô lên; phía trước là các vùng biển theo tỉ lệ: ${red('red')} lãnh hải và vùng tiếp giáp lãnh hải, ${blue('blue')} EEZ, và một con tàu đang rời ra khơi qua chúng.</p>`,
    cam: { target: [ST.sea - 2.0, 0, -1.2], az: 0, el: 44, dist: 50 }, lit: 'eez', look: {}, scene: 'sea',
    fig: "Ranh giới trên đất liền và trên biển",
  },
  {
    kicker: '4.6', title: "Ranh giới nội bộ", sub: "khu vực bầu cử, chia lại khu vực bầu cử và gerrymandering",
    body: `
      <p class="lede">Ranh giới bên trong một nhà nước chia nó thành các tỉnh, hạt, thành phố và khu vực bầu cử. Những đường ranh ấy nằm ở đâu quyết định ai đại diện cho ai, nên chúng cũng mang tính chính trị.</p>
      <p><b>Phân bổ lại ghế và chia lại khu vực bầu cử.</b> Hạ viện Hoa Kỳ có ${M.HOUSE.seats} ghế, được chia cho các bang theo dân số sau mỗi cuộc điều tra dân số (<b>phân bổ lại ghế</b>). Sau cuộc điều tra dân số năm 2020, Texas được thêm ${M.HOUSE.gained.Texas} ghế, ${Object.keys(M.HOUSE.gained).filter(s => s !== 'Texas').join(', ')} mỗi bang một ghế; ${M.HOUSE.lost.join(', ')} mất mỗi bang một ghế. Mỗi bang sau đó vẽ lại ranh giới các khu vực bầu cử để mỗi khu có dân số bằng nhau (<b>chia lại khu vực bầu cử</b>), ở hầu hết các bang do chính cơ quan lập pháp thực hiện.</p>
      <p><b>Gerrymandering</b> là việc vẽ các khu vực bầu cử để mang lại lợi thế cho một đảng hay một nhóm. Từ này có từ năm ${M.GERRY}, khi một khu vực ở Massachusetts do Thống đốc Elbridge Gerry ký thành luật bị cho là trông giống con kỳ nhông. Nó vận hành bằng hai nước đi:</p>
      <ul>
      <li><b>dồn phiếu</b> (packing): dồn cử tri của phía bên kia vào một vài khu, nơi họ thắng với cách biệt rất lớn, “lãng phí”;</li>
      <li><b>chia nhỏ phiếu</b> (cracking): rải mỏng cử tri của phía bên kia ra nhiều khu, để họ là thiểu số ở mỗi khu.</li>
      </ul>
      <table class="data">
      <tr><th>cùng ${M.VOTES.red + M.VOTES.blue} cử tri (giả định)</th><th>ghế phe đỏ</th><th>ghế phe xanh lam</th></tr>
      ${M.PLANS.map((P, i) => `<tr><td>${P.name}: ${P.how}</td><td>${S[i].red}</td><td>${S[i].blue}</td></tr>`).join('')}
      </table>
      <p>Với ${M.VOTES.red} cử tri phe đỏ và ${M.VOTES.blue} phe xanh lam, ${(100 * M.VOTES.red / (M.VOTES.red + M.VOTES.blue)).toFixed(0)}% so với ${(100 * M.VOTES.blue / (M.VOTES.red + M.VOTES.blue)).toFixed(0)}%, chỉ riêng tấm bản đồ có thể cho phe đỏ từ ${Math.min(...S.map(x => x.red))} ghế đến ${Math.max(...S.map(x => x.red))} trên ${M.GRID.seats}.</p>
      <p><b>Luật pháp và các giới hạn.</b> Đạo luật Quyền Bầu cử năm 1965 dẫn đến các <b>khu vực đa số thiểu số</b>, được vẽ để một nhóm thiểu số chủng tộc có thể bầu ra các ứng viên của mình; Tòa án Tối cao phán quyết trong vụ <i>Shaw v. Reno</i> (1993) rằng các khu vực được vẽ chủ yếu dựa trên chủng tộc có thể bị hủy vì vi hiến, và trong vụ <i>Rucho v. Common Cause</i> (2019) rằng các tòa liên bang không thể xét xử gerrymandering vì đảng phái, để việc đó cho các bang. Một số bang (California, Arizona, Michigan) giao việc chia lại khu vực cho các ủy ban độc lập. Ở những nơi khác, ranh giới nội bộ cũng định hình việc đại diện: ở Vương quốc Anh, các Ủy ban Ranh giới độc lập vạch các đơn vị bầu cử.</p>
      <p>Hình: năm mươi cử tri, ${red('red')} ${M.VOTES.red} và ${blue('blue')} ${M.VOTES.blue}, dưới ba bản đồ gồm năm khu; lá cờ của mỗi khu là bên thắng, và các ghế được xếp chồng ở bên phải.</p>`,
    cam: { target: [ST.district - 0.6, 0.4, 0.6], az: 0, el: 50, dist: 42 }, lit: 'pack', look: {}, scene: 'district',
    fig: "Ba bản đồ của cùng một số phiếu",
  },
  {
    kicker: '4.7', title: "Các hình thức quản trị", sub: "nhà nước đơn nhất và liên bang",
    body: `
      <p class="lede">Các nhà nước chia quyền lực giữa chính phủ quốc gia và các vùng theo hai cách lớn. <b>Nhà nước đơn nhất</b> tập trung quyền lực ở chính quyền trung ương; <b>nhà nước liên bang</b> chia sẻ nó, theo hiến pháp, giữa chính phủ quốc gia và các bang hay tỉnh có quyền lực riêng.</p>
      <p><b>Các nhà nước đơn nhất</b> cai quản từ trung tâm: chính quyền vùng và địa phương tồn tại, nhưng họ chỉ nắm những quyền mà chính phủ quốc gia cho mượn, và chính phủ có thể thu hồi. Hình thức này phù hợp với các nhà nước nhỏ gọn và đồng nhất về văn hóa. Pháp, điều hành từ Paris qua các tỉnh (département) mà chính phủ bổ nhiệm tỉnh trưởng, là trường hợp kinh điển; Nhật Bản, Trung Quốc, Thụy Điển và hầu hết các nhà nước trên thế giới là đơn nhất.</p>
      <p><b>Các nhà nước liên bang</b> phân chia chủ quyền: hiến pháp trao một số quyền cho chính phủ quốc gia và giữ những quyền khác cho các bang, và bên nào cũng không thể xóa bỏ bên kia. Hình thức này phù hợp với các nhà nước rộng lớn (Hoa Kỳ, Nga, Brazil, Australia) hoặc có nhiều dân tộc hay ngôn ngữ (Thụy Sĩ, Bỉ, Ấn Độ, Nigeria, Ethiopia), vì nó cho phép các vùng tự quản trường học, cảnh sát hay ngôn ngữ của mình. Hệ thống liên bang của Đức, với ${M.LANDER} bang (Länder), được thiết kế sau năm 1945 để quyền lực không bị tập trung trở lại.</p>
      <p>Có ${M.FEDERAL.length + M.FED_SMALL.length} liên bang theo cách đếm ở đây (${M.FEDERAL.length} trên bản đồ cộng với ${M.FED_SMALL.join(', ')}), nhưng chúng gồm nhiều nhà nước lớn nhất, và khoảng hai trong năm người trên thế giới sống ở một liên bang (Forum of Federations).</p>
      <p><b>Giữa hai hình thức.</b> Các nhà nước đơn nhất có thể <b>phân quyền</b> mà không thành liên bang:</p>
      <table class="data">
      <tr><th>nhà nước đơn nhất</th><th>phân quyền cho</th></tr>
      ${M.DEVOLVED.map(d => `<tr><td>${d.country === 'Greenland' ? 'Denmark' : d.country}</td><td>${d.what}</td></tr>`).join('')}
      </table>
      <p>Được và mất: nhà nước đơn nhất có thể hành động nhanh và đối xử với mọi người như nhau nhưng có thể phớt lờ các nhóm thiểu số khu vực, điều có thể nuôi dưỡng chủ nghĩa ly khai; nhà nước liên bang dung nạp sự đa dạng nhưng có thể chậm, không đồng đều giữa các bang, và có thể làm các chia rẽ khu vực thêm cố hữu.</p>
      <p>Hình: ${red('red')} các liên bang trên bản đồ, ${blue('blue')} các nhà nước đơn nhất đã phân quyền. Phía trước là hai mô hình: ở nhà nước đơn nhất, quyền lực chạy từ trung tâm ra các tỉnh, vốn chỉ nắm những gì được cho mượn; ở nhà nước liên bang, ${blue('blue')} bang có quyền lực riêng, và quyền lực chạy cả hai chiều.</p>`,
    cam: { target: [ST.govern, 0, 3.2], az: 0, el: 60, dist: 102 }, lit: 'federal', look: {}, scene: 'govern',
    fig: "Đơn nhất và liên bang",
  },
  {
    kicker: '4.8', title: "Xác định các nhân tố phân quyền", sub: "điều kéo các vùng rời khỏi nhà nước",
    body: `
      <p class="lede">Một số nhân tố đẩy một nhà nước tới <b>phân quyền</b>, tức chuyển quyền lực cho các vùng hoặc để chúng tách ra: ${M.FACTORS.join(', ')}. Hầu hết các trường hợp thực tế kết hợp nhiều nhân tố.</p>
      <p><b>Địa lý tự nhiên.</b> Khoảng cách, núi và nước ngăn cách các vùng với trung tâm. Một <b>quốc gia phân mảnh</b> như Indonesia, trải trên hàng nghìn hòn đảo, hay Philippines, khó hội nhập chúng, và chủ nghĩa ly khai đã bùng lên ở Aceh, Đông Timor (độc lập năm 2002) và Mindanao. Những hòn đảo xa thủ đô (Corsica, Greenland) thường có bản sắc riêng.</p>
      <p><b>Chủ nghĩa ly khai sắc tộc.</b> Một dân tộc tập trung ở một vùng, với ngôn ngữ hay tôn giáo riêng, có thể tìm kiếm quyền tự trị hay độc lập: Scotland, Catalonia, Xứ Basque, Flanders, Kosovo, Quebec ở Canada (các cuộc trưng cầu ý dân thất bại năm 1980 và, sát sao, năm 1995).</p>
      <p><b>Khủng bố</b>, bạo lực nhằm vào dân thường để ép buộc thay đổi chính trị, đã được một số phong trào ly khai sử dụng: IRA trong Thời kỳ Rắc rối ở Bắc Ireland, ETA ở Xứ Basque, FLNC ở Corsica, phe ly khai Chechnya ở Nga. Nó có thể giành được nhượng bộ hoặc làm nhà nước cứng rắn hơn với họ.</p>
      <p><b>Các vấn đề kinh tế và xã hội.</b> Phát triển không đồng đều nuôi dưỡng sự bất bình theo cả hai chiều: các vùng giàu hơn phản đối việc trợ cấp cho các vùng nghèo hơn (Catalonia, Flanders, miền bắc Ý), còn các vùng nghèo hơn hoặc bị bỏ rơi phản đối sự bóc lột hay bị gạt ra ngoài (cuộc tranh cãi của Scotland về dầu Biển Bắc).</p>
      <p><b>Chủ nghĩa đòi lại lãnh thổ</b> (irredentism) là việc một nhà nước đòi lãnh thổ ở nước láng giềng nơi có người thuộc dân tộc mình sinh sống: Nga sáp nhập Crimea từ Ukraine năm 2014, viện cớ người nói tiếng Nga; Đức Quốc xã chiếm vùng Sudeten (1938); cuộc chiến của Somalia với Ethiopia để giành Ogaden (1977–1978).</p>
      <table class="data">
      <tr><th>vùng</th><th>nhân tố</th><th></th></tr>
      ${M.DEVO.map(r => `<tr><td>${r.name}</td><td>${r.f.map(i => M.FACTORS[i]).join(', ')}</td><td>${r.what}</td></tr>`).join('')}
      </table>
      <p>Nghị viện Scotland (${M.SCOT.parl}) cho thấy phân quyền nhằm làm hài lòng một vùng; cuộc trưng cầu năm ${M.SCOT.y} của vùng này (${M.SCOT.yes}% đồng ý, ${M.SCOT.no}% phản đối) cho thấy áp lực vẫn tiếp tục.</p>
      <p>Hình: ${red('red')} các vùng, vùng được nêu tên nhô lên; phía trước là ma trận các nhân tố, một khối đỏ ở nơi nhân tố đó áp dụng.</p>`,
    cam: { target: [ST.devo, 0, -0.8], az: 0, el: 60, dist: 70 }, lit: 'matrix', look: {}, scene: 'devo',
    fig: "Các vùng đang tách ra",
  },
  {
    kicker: '4.9', title: "Thách thức đối với chủ quyền", sub: "chia tách, các tổ chức siêu quốc gia và khí hậu đang thay đổi",
    body: `
      <p class="lede">Chủ quyền nhà nước bị thách thức từ bên dưới, bởi phân quyền và chia tách; từ bên trên, bởi các tổ chức siêu quốc gia mà các nhà nước nhường lại một số quyền cho; và xuyên biên giới, bởi những vấn đề không nhà nước nào tự giải quyết được, như biến đổi khí hậu.</p>
      <p><b>Phân quyền và chia tách.</b> Liên Xô tan rã năm ${M.USSR.end} thành ${M.USSR.republics} nhà nước độc lập, theo ranh giới các nước cộng hòa của nó. Nam Tư tan vỡ từ ${M.YUGO.from} thành ${M.YUGO.states} nhà nước (Slovenia, Croatia, Bosnia và Herzegovina, Serbia, Montenegro, Bắc Macedonia và Kosovo), qua những cuộc chiến mang đến “thanh lọc sắc tộc” và cuộc diệt chủng ở Srebrenica (1995). Tiệp Khắc chia tách trong hòa bình năm 1993. Miền nam Sudan, người châu Phi và phần lớn theo Kitô giáo hay vật linh, đã đánh nhau hàng thập kỷ với miền bắc người Ả Rập, theo Hồi giáo; trong cuộc trưng cầu năm ${M.SSUDAN.vote} có ${M.SSUDAN.yes}% bỏ phiếu ly khai, và Nam Sudan trở thành thành viên mới nhất của LHQ.</p>
      <p><b>Các tổ chức siêu quốc gia</b> là các hiệp hội của ba nhà nước trở lên nhường một phần chủ quyền vì những mục tiêu chung: thương mại, quốc phòng, môi trường.</p>
      <table class="data">
      <tr><th>tổ chức</th><th>thành lập</th><th>thành viên</th></tr>
      ${M.SUPRA.map(o => `<tr><td>${o.name}</td><td>${o.y}</td><td>${o.n}${o.note ? ` (${o.note})` : ''}</td></tr>`).join('')}
      </table>
      <p><b>Liên minh châu Âu</b> đi xa nhất: một thị trường chung với sự lưu chuyển tự do của hàng hóa, vốn, dịch vụ và con người; một đồng tiền chung, đồng euro, ở hầu hết các thành viên; các luật lấn át luật quốc gia. Từ sáu thành viên năm 1958, nó tăng lên ${M.euCount(2019)} trước khi Vương quốc Anh rời đi năm ${M.LEFT['United Kingdom']}, sau cuộc trưng cầu năm 2016 mà phần lớn tranh cãi về chủ quyền. NATO là liên minh quân sự mà các thành viên cam kết rằng tấn công một nước là tấn công tất cả; Liên minh châu Phi và ASEAN phối hợp chính trị và thương mại; Hội đồng Bắc Cực tập hợp tám nước Bắc Cực.</p>
      <table class="data">
      <tr><th>gia nhập EEC hoặc EU</th><th></th></tr>
      ${Object.keys(M.EU).map(y => `<tr><td>${y}</td><td>${euIn(y)}</td></tr>`).join('')}
      </table>
      <p><b>Biến đổi khí hậu.</b> Mực nước biển dâng đe dọa lãnh thổ của các đảo quốc thấp (Tuvalu, Kiribati, Maldives), đặt ra câu hỏi liệu một nhà nước có thể tồn tại sau khi mất đất của mình không; năm 2023 Australia đồng ý trao cho người Tuvalu quyền chuyển đến sống ở đó. Băng Bắc Cực tan chảy mở ra các tuyến hàng hải và tài nguyên đáy biển mới, và các nước Bắc Cực đưa ra những yêu sách cạnh tranh về thềm lục địa.</p>
      <p>Hình: ${red('red')} mỗi nhà nước từ năm gia nhập EEC hoặc EU (Đông Đức cùng với thống nhất năm ${M.EAST_JOIN}, Vương quốc Anh rời đi sau ${M.LEFT['United Kingdom']}); ${blue('blue')}, đứng trên đó, các nhà nước sinh ra từ các cuộc chia tách của Liên Xô, Nam Tư và Tiệp Khắc; số lượng trên giấy kẻ ô.</p>`,
    cam: { target: [ST.sover, 1.0, 0.6], az: 0, el: 56, dist: 66 }, lit: 'eu', look: {}, scene: 'sover',
    fig: "Châu Âu, 1950–2026",
  },
  {
    kicker: '4.10', title: "Hệ quả của lực ly tâm và lực hướng tâm", sub: "điều kéo một nhà nước rời ra, và điều giữ nó lại",
    body: `
      <p class="lede"><b>Lực ly tâm</b> chia rẽ một nhà nước và có thể dẫn đến sự thất bại của nó; <b>lực hướng tâm</b> thống nhất nó. Một nhà nước có giữ được với nhau hay không phụ thuộc vào cán cân giữa chúng, vốn có thể thay đổi.</p>
      <p><b>Lực ly tâm</b>: <b>chủ nghĩa dân tộc sắc tộc</b>, lòng trung thành của một dân tộc với chính mình hơn với nhà nước; <b>phát triển không đồng đều</b>, khi một vùng thịnh vượng còn vùng khác bị bỏ rơi; <b>các dân tộc không có nhà nước</b> và các phong trào ly khai; chia rẽ tôn giáo; chính quyền yếu kém hoặc tham nhũng. Khi chúng thắng thế, một nhà nước có thể tan vỡ hoặc trở thành <b>nhà nước thất bại</b>, tức nhà nước không còn cung cấp được an ninh hay dịch vụ cơ bản hoặc kiểm soát được lãnh thổ: Somalia sau năm 1991, không có chính quyền trung ương hiệu quả trong hai thập kỷ; Yemen và Nam Sudan, bị nội chiến xé nát; Afghanistan có lúc như vậy. Các nhà nước thất bại có thể trở thành nơi trú ẩn của các nhóm vũ trang và đẩy người tị nạn qua biên giới.</p>
      <p><b>Lực hướng tâm</b>: <b>chủ nghĩa dân tộc</b> theo nghĩa một bản sắc công dân chung, được xây dựng bằng quốc kỳ, quốc ca, ngày lễ và một câu chuyện quốc gia; <b>các thể chế chung</b>, trường công dạy một ngôn ngữ và một lịch sử, tòa án, quân đội; <b>cơ sở hạ tầng chung</b>, đường bộ, đường sắt và viễn thông nối các vùng với nhau và với thủ đô (Hệ thống Đường cao tốc Liên bang của Mỹ, được cho phép năm ${M.INTERSTATE}; mạng đường sắt cao tốc của Trung Quốc); một mối đe dọa chung từ bên ngoài; và sự chia sẻ công bằng của cải và quyền lực giữa các vùng.</p>
      <table class="data">
      <tr><th>ly tâm (chia rẽ)</th><th>hướng tâm (thống nhất)</th></tr>
      <tr><td>chủ nghĩa dân tộc sắc tộc, chủ nghĩa ly khai</td><td>chủ nghĩa dân tộc công dân, bản sắc chung</td></tr>
      <tr><td>phát triển không đồng đều</td><td>cơ sở hạ tầng chung và hội nhập kinh tế</td></tr>
      <tr><td>các dân tộc không có nhà nước bên trong nhà nước</td><td>các thể chế bao gồm cả thiểu số (phân quyền, liên bang)</td></tr>
      <tr><td>chia rẽ tôn giáo hay ngôn ngữ</td><td>một ngôn ngữ chung hoặc sự khoan dung với nhiều ngôn ngữ</td></tr>
      </table>
      <p><b>Hệ quả.</b> Cùng một nhà nước có thể cho thấy cả hai. Thụy Sĩ, với bốn ngôn ngữ quốc gia, gắn kết nhờ chế độ liên bang, dân chủ trực tiếp và một bản sắc công dân mạnh. Bỉ, chia giữa người nói tiếng Hà Lan và tiếng Pháp, đã phân quyền xa đến mức nước này không có chính phủ được bầu trong 541 ngày vào năm 2010–2011. Nam Tư, nơi chủ nghĩa dân tộc sắc tộc lấn át bản sắc chung sau năm 1980, đã tan vỡ trong chiến tranh. Bản thân chủ nghĩa dân tộc có hai lưỡi: nó thống nhất một quốc gia dân tộc và chia rẽ một quốc gia đa dân tộc.</p>
      <p><b>Phân quyền</b> như một đối sách có thể đưa đến cả hai: quyền tự trị có thể làm hài lòng một vùng (Scotland, quy chế tự trị của Catalonia) hoặc nuôi dưỡng những đòi hỏi nhiều hơn. Hợp tác siêu quốc gia có thể ràng buộc các nhà nước với nhau hoặc, như trong Brexit, gây ra phản ứng dữ dội nhân danh chủ quyền.</p>
      <p>Hình là một mô hình, không phải số liệu: một nhà nước gồm sáu vùng với ba lực ly tâm ${red('red')} kéo ra ngoài và ba lực hướng tâm ${blue('blue')} đẩy vào trong, mỗi lực lên xuống; khi màu đỏ lấn át màu xanh lam, nhà nước nứt vỡ.</p>`,
    cam: { target: [ST.forces, 0, 0.4], az: 0, el: 52, dist: 46 }, lit: 'centrifugal', look: {}, scene: 'forces',
    fig: "Lực ly tâm và lực hướng tâm",
  },
];

export const PLATES = {
  states: { text: `Các quốc gia trên thế giới, mỗi nước ở một trong bốn độ cao sao cho không có hai nước láng giềng nào giống nhau và mọi đường biên giới đều hiện ra: bản đồ chính trị. LHQ có ${M.UN.members} thành viên.`, facts: () => [["Thành viên Liên Hợp Quốc", `${M.UN.members}`], ['observers', M.UN.observers.join(', ')]] },
  example: { text: "Các nước mà chương này ghé qua, lần lượt từng nước: một quốc gia dân tộc, một quốc gia đa dân tộc, nhà nước mới nhất, một liên bang, một nhà nước đơn nhất, một quốc gia phân mảnh.", facts: s => { const e = M.coverNow(s.c); return [['state', e.name], ['', e.what]]; } },
  kurds: { text: `Các vùng đất đa số là người Kurd, xấp xỉ, trên ${M.KURDS.states.join(', ')}: một dân tộc khoảng ${M.KURDS.lo}–${M.KURDS.hi} triệu người không có nhà nước.`, facts: () => [['people', `khoảng ${M.KURDS.lo}–${M.KURDS.hi} triệu (ước tính)`], ['states', M.KURDS.states.join(', ')]] },
  krg: { text: `Vùng Kurdistan của Iraq: tự trị theo hiến pháp ${M.KURDS.krg} của Iraq, có nghị viện và lực lượng riêng. Cuộc trưng cầu độc lập năm ${M.KURDS.vote} của vùng này không được công nhận.`, facts: () => [['autonomy', `${M.KURDS.krg} constitution`], ['referendum', `${M.KURDS.vote}: ${M.KURDS.yes}% đồng ý`]] },
  ...Object.fromEntries(M.KINDS.map(k => [k.key, { text: `Một ${k.name}: ${{ nstate: "một nhà nước, một dân tộc (gần như).", multinational: "một nhà nước, nhiều dân tộc.", multistate: "một dân tộc trải ra hai hay nhiều nhà nước.", stateless: "một dân tộc, màu đỏ, là thiểu số ở mỗi nhà nước trong nhiều nhà nước và không có nhà nước nào của riêng mình.", autonomous: "một vùng của nhà nước, nhô lên, được tự quản về một số vấn đề." }[k.key]}`, facts: () => [['example', k.eg], ["các nhà nước đã vẽ", `${k.states}`]] }])),
  colonies: { text: "Sự cai trị thực dân ở châu Phi: lãnh thổ của Anh cao nhất, rồi đến Pháp, các cường quốc khác (Đức, Bỉ, Bồ Đào Nha, Ý, Tây Ban Nha) thấp nhất. Các thuộc địa Đức chuyển sang các nước ủy trị sau Thế chiến I.", facts: s => { const y = M.afYear(s.c); return [['year', Y(y)], ["chưa độc lập", `${M.AF_STATES.length - M.afFree(y)}`]]; } },
  free: { text: "Các nhà nước châu Phi độc lập, mỗi nước từ ngày độc lập; Ethiopia và Liberia suốt thời kỳ (Ý chiếm đóng Ethiopia 1936–1941).", facts: s => { const y = M.afYear(s.c); return [['year', Y(y)], ['independent', `${M.afFree(y)} of ${M.AF_STATES.length}`], [`${M.YEAR_OF_AFRICA}`, `${M.inYear(M.YEAR_OF_AFRICA).length} states`]]; } },
  wsahara: { text: "Tây Sahara: thuộc Tây Ban Nha đến năm 1975, từ đó phần lớn do Maroc nắm giữ và bị Mặt trận Polisario đòi chủ quyền; một lãnh thổ chưa tự quản, không phải nhà nước.", facts: () => [["thuộc Tây Ban Nha đến", '1975']] },
  shatter: { text: "Trung Đông như một vành đai phân mảnh: bị chia rẽ bên trong bởi tôn giáo, sắc tộc và chính trị, và bị các cường quốc bên ngoài tranh giành.", facts: () => [["các nước được thể hiện", `${M.SHATTER.length}`]] },
  choke: { text: "Điểm nghẽn: các eo biển và kênh đào mà thương mại phải đi qua. Ai kiểm soát một điểm nghẽn thì nắm quyền lực đối với thương mại.", facts: s => { const k = M.chokeNow(s.c); return [['now', k.name], ['', k.what]]; } },
  tankers: { text: "Tàu chở dầu trên ba tuyến đi qua các điểm nghẽn: Vịnh Ba Tư đến Đông Á (Hormuz, Malacca), đến châu Âu (Hormuz, Bab el-Mandeb, Suez, Gibraltar), và Bờ Vịnh của Hoa Kỳ qua Panama.", facts: () => M.ROUTES.map(r => [r.name, `${r.ships} tàu chở dầu được thể hiện`]) },
  ...Object.fromEntries(M.BTYPES.map(b => [b.key, { text: `Một ranh giới ${b.name}, ${b.note}: ${b.eg} (${b.when}).`, facts: () => [['type', b.name], ['example', b.eg], ['drawn', b.when]] }])),
  coast: { text: "Một quốc gia ven biển. Các vùng biển của nó được đo từ đường cơ sở, đường mực nước thấp dọc bờ biển.", facts: () => [["hải lý", `${M.NMI} km`]] },
  terr: { text: `Lãnh hải, đến ${M.UNCLOS.terr} hải lý: có chủ quyền, như trên đất liền, với quyền qua lại vô hại cho tàu nước ngoài. Vùng tiếp giáp lãnh hải, đến ${M.UNCLOS.contig}: luật hải quan, nhập cư và ô nhiễm.`, facts: s => [['ship', `cách bờ ${Math.round(M.shipAt(s.c))} hải lý`], ['zone', M.zoneAt(M.shipAt(s.c))]] },
  eez: { text: `Vùng đặc quyền kinh tế, đến ${M.UNCLOS.eez} hải lý (UNCLOS, ${M.UNCLOS.signed}): chỉ riêng quốc gia ven biển được đánh bắt cá và khai thác dầu, khí và khoáng sản.`, facts: s => [['ship', `cách bờ ${Math.round(M.shipAt(s.c))} hải lý (${Math.round(M.shipAt(s.c) * M.NMI)} km)`], ['zone', M.zoneAt(M.shipAt(s.c))]] },
  high: { text: "Vùng biển quốc tế: bên ngoài mọi EEZ, mở cho tất cả.", facts: () => [] },
  ship: { text: "Một con tàu nước ngoài rời bờ ra khơi: điều nó được phép làm phụ thuộc vào vùng nó đang ở.", facts: s => [['distance', `${Math.round(M.shipAt(s.c))} nmi`], ['zone', M.zoneAt(M.shipAt(s.c))]] },
  ...Object.fromEntries(M.STAGES.map(st => [st.key, { text: `Một ranh giới ${st.name}: ${st.what}.`, facts: () => [['stage', `${M.STAGES.indexOf(st) + 1} of ${M.STAGES.length}`]] }])),
  voters: { text: `Các cử tri của một nhà nước giả định: ${M.VOTES.red} phe đỏ, ${M.VOTES.blue} phe xanh lam, trên ${M.GRID.cols * M.GRID.rows} đơn vị bầu cử.`, facts: () => [['red', `${M.VOTES.red}`], ['blue', `${M.VOTES.blue}`]] },
  ...Object.fromEntries(M.PLANS.map((P, i) => [P.key, { text: `${P.name[0].toUpperCase() + P.name.slice(1)}: ${P.how}.`, facts: () => [["ghế của đảng đỏ", `${S[i].red}`], ["ghế phe xanh lam", `${S[i].blue}`], ['districts', S[i].districts.map(d => `${d.red}–${d.blue}`).join(' · ')]] }])),
  seats: { text: "Các ghế mà mỗi phương án đem lại, mỗi khu vực một ghế.", facts: s => { const P = M.PLANS[M.planNow(s.c).k], r = M.seats(P); return [['plan', P.name], ['red', `${r.red}`], ['blue', `${r.blue}`]]; } },
  federal: { text: `Các liên bang: ${M.FEDERAL.length} trên bản đồ (và ${M.FED_SMALL.join(', ')}). Hiến pháp của họ chia quyền lực giữa chính phủ quốc gia và các bang.`, facts: () => [["trên bản đồ", `${M.FEDERAL.length}`]] },
  devolved: { text: "Các nhà nước đơn nhất đã phân quyền cho các vùng của mình mà không trở thành liên bang.", facts: () => M.DEVOLVED.map(d => [d.country, d.what]) },
  unitary: { text: "Một nhà nước đơn nhất: quyền lực chạy từ trung tâm ra các tỉnh, vốn chỉ nắm những gì được cho mượn.", facts: () => [['example', 'France']] },
  federation: { text: "Một nhà nước liên bang: hiến pháp trao cho các bang quyền lực riêng, và quyền lực chạy cả hai chiều.", facts: () => [['example', "Hoa Kỳ, Đức, Ấn Độ"]] },
  ...Object.fromEntries(M.DEVO.map(r => [r.key, { text: `${r.name}: ${r.what}.`, facts: () => [['factors', r.f.map(i => M.FACTORS[i]).join(', ')]] }])),
  matrix: { text: "Những nhân tố phân quyền nào áp dụng cho mỗi vùng: một khối đỏ ở nơi có nhân tố. Hầu hết các vùng kết hợp nhiều nhân tố.", facts: s => { const r = M.DEVO[M.devoNow(s.c).k]; return [['region', r.name], ['factors', r.f.map(i => M.FACTORS[i]).join(', ')]]; } },
  eu: { text: "Liên minh châu Âu (EEC đến năm 1993), mỗi nước từ khi gia nhập; Đông Đức cùng với thống nhất năm 1990; Vương quốc Anh rời đi năm 2020.", facts: s => { const y = M.euYear(s.c); return [['year', Y(y)], ['members', `${M.euCount(y)}`]]; } },
  newstates: { text: "Các nhà nước sinh ra từ sự chia tách của Liên Xô (1991), Nam Tư (từ 1991) và Tiệp Khắc (1993).", facts: s => { const y = M.euYear(s.c); return [['year', Y(y)], ["các nhà nước mới trên bản đồ", `${M.newCount(y)}`]]; } },
  count: { text: "Các thành viên EEC và EU theo năm.", facts: s => [['members', `${M.euCount(M.euYear(s.c))}`]] },
  state: { text: "Một nhà nước gồm sáu vùng. Nó đứng vững khi các lực hướng tâm (xanh lam) lấn át các lực ly tâm (đỏ); độ mạnh mang tính minh họa.", facts: s => { const x = M.sums(s.c); return [['centrifugal', x.out.toFixed(1)], ['centripetal', x.inn.toFixed(1)]]; } },
  centrifugal: { text: "Các lực ly tâm chia rẽ một nhà nước: chủ nghĩa dân tộc sắc tộc, phát triển không đồng đều, các dân tộc không có nhà nước và chủ nghĩa ly khai.", facts: s => M.FORCES.filter(f => f.pal === 'red').map(f => [f.name, M.pull(f, s.c).toFixed(1)]) },
  centripetal: { text: "Các lực hướng tâm thống nhất một nhà nước: chủ nghĩa dân tộc như một bản sắc chung, cơ sở hạ tầng chung, các thể chế chung.", facts: s => M.FORCES.filter(f => f.pal === 'blue').map(f => [f.name, M.pull(f, s.c).toFixed(1)]) },
};
function Y(y) { return `${Math.floor(y)}`; }
