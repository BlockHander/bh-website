// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and list the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = (X, dx = 0) => ({ target: [X + dx, 0, 0.6], az: 0, el: 62, dist: 96 });
const EASEL = X => ({ target: [X + 0.5, 1.5, -2.4], az: 0, el: 54, dist: 100 });
const H = M.hearth, S = M.share, SP = Object.fromEntries(M.SPREAD.map(r => [r.to, r]));
const n = x => x.toLocaleString('en-US');
const list = xs => xs.length < 3 ? xs.join(' and ') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`;
const D = M.diff, CO = M.COLONIAL, Q = M.QUEBEC, HS = M.HS;
const nIE = M.TOP.filter(r => r.fam === 'Indo-European').length;

export const PAGES = [
  {
    kicker: "Chương 3", title: "Các mô hình và quá trình văn hóa", sub: "cảnh quan, sự khuếch tán, tôn giáo và ngôn ngữ",
    body: `
      <p class="lede">Văn hóa là mọi thứ một nhóm người học và cùng chia sẻ: ngôn ngữ, tôn giáo, ẩm thực, trang phục, âm nhạc, công trình và niềm tin về điều đúng đắn. Nó không phân bố đều trên Trái Đất. Nó bắt đầu ở những nơi cụ thể, nó di chuyển, và nơi nó dừng lại thì nó làm thay đổi vùng đất.</p>
      <p>Địa lí nhân văn hỏi một nền văn hóa được tìm thấy <b>ở đâu</b>, <b>vì sao ở đó</b> và <b>đến đó bằng cách nào</b>. Chương này có ba ý lớn. Thứ nhất, văn hóa để lại dấu ấn nhìn thấy được: <b>cảnh quan văn hóa</b> gồm nhà ở, đền chùa, đồng ruộng và quy hoạch đường phố. Thứ hai, văn hóa được sắp xếp thành các <b>mô hình vùng</b> (về ngôn ngữ, tôn giáo và dân tộc) có thể gắn kết một quốc gia hoặc xé nó ra. Thứ ba, văn hóa <b>khuếch tán</b>: do người di cư mang đi, lan ra nhờ tiếp xúc, bị các đế quốc áp đặt, được điện thoại phát đi, và thay đổi bởi những nơi nó đến.</p>
      <p>Hình là ý thứ ba trên bản đồ thế giới: từ ${red('red')} cái nôi, bốn tôn giáo <b>phổ quát</b> lan theo các con đường của chúng, mỗi tôn giáo đến nơi vào năm của nó (Phật giáo đến Sri Lanka vào khoảng ${M.yr(SP['Sri Lanka'].b)}, Kitô giáo đến Rome trong vòng một thế hệ sau Chúa Jesus, Hồi giáo đến Tây Ban Nha vào ${SP['Spain'].b}); ${blue('blue')} cái nôi của các tôn giáo <b>dân tộc</b>, Ấn Độ giáo ở Nam Á và Do Thái giáo ở Levant, phần lớn vẫn ở nơi chúng bắt đầu.</p>
      <table class="data">
        <tr><th>chủ đề</th><th></th></tr>
        <tr><td>3.1</td><td>Giới thiệu về văn hóa</td></tr>
        <tr><td>3.2</td><td>Cảnh quan văn hóa</td></tr>
        <tr><td>3.3</td><td>Các mô hình văn hóa</td></tr>
        <tr><td>3.4</td><td>Các kiểu khuếch tán</td></tr>
        <tr><td>3.5</td><td>Nguyên nhân lịch sử của khuếch tán</td></tr>
        <tr><td>3.6</td><td>Nguyên nhân đương đại của khuếch tán</td></tr>
        <tr><td>3.7</td><td>Khuếch tán của tôn giáo và ngôn ngữ</td></tr>
        <tr><td>3.8</td><td>Tác động của khuếch tán</td></tr>
      </table>
      <p>Chương 3 chiếm khoảng 12–17% bài thi AP.</p>`,
    cam: { target: [ST.cover + 0.5, 0, 0.6], az: 0, el: 70, dist: 96 }, lit: 'spread', look: {}, scene: 'cover',
    fig: "Các cái nôi và con đường của những tôn giáo lớn",
  },
  {
    kicker: '3.1', title: "Giới thiệu về văn hóa", sub: "các đặc điểm, văn hóa dân gian và đại chúng, và cách chúng ta đánh giá người khác",
    body: `
      <p class="lede">Văn hóa là những tập quán, công nghệ, thái độ và hành vi chung mà một xã hội học được và truyền lại. Các nhà địa lí nghiên cứu nó từng phần một và từng nơi một.</p>
      <p><b>Đặc điểm văn hóa (culture trait)</b> là những yếu tố đơn lẻ của một nền văn hóa: một món ăn, một bộ trang phục, một ngày lễ, một từ ngữ. Các đặc điểm đi cùng nhau tạo thành một <b>phức hợp văn hóa (culture complex)</b> (các đặc điểm của, chẳng hạn, văn hóa Mexico hay nghề chăn tuần lộc của người Sámi). <b>Cái nôi văn hóa</b> là nơi một đặc điểm hay phức hợp bắt đầu. Một đặc điểm có thể là vật chất, một <b>artifact</b> (đồ vật: một ngôi nhà, một công cụ); một thiết chế xã hội, một <b>sociofact</b> (cấu trúc gia đình, một trường học); hoặc một ý tưởng, một <b>mentifact</b> (một niềm tin, một giá trị).</p>
      <p><b>Văn hóa dân gian</b> là văn hóa truyền thống của một nhóm nhỏ, đồng nhất, thường ở nông thôn và biệt lập: làm bằng tay, thay đổi chậm, truyền lại bằng lời nói và gương mẫu, và gắn chặt với môi trường địa phương. Nó khác nhau từ nơi này sang nơi khác nhưng ít thay đổi theo thời gian ở cùng một nơi. <b>Văn hóa đại chúng</b> là văn hóa của các xã hội lớn, đa dạng, thường ở đô thị: sản xuất hàng loạt, thay đổi nhanh, lan ra nhờ truyền thông và thương mại, và gần giống nhau ở nơi này và nơi khác. Khi lan ra nó có thể thay thế các hình thức địa phương, để lại điều Edward Relph gọi là <b>tính vô định xứ (placelessness)</b>: những cảnh quan trông giống nhau dù bạn ở đâu.</p>
      <table class="data">
        <tr><th></th><th>văn hóa dân gian</th><th>văn hóa đại chúng</th></tr>
        <tr><td>nhóm</td><td>nhỏ, đồng nhất, thường ở nông thôn</td><td>lớn, đa dạng, thường ở đô thị</td></tr>
        <tr><td>lan bằng</td><td>di dời, chậm</td><td>khuếch tán theo thứ bậc và lan truyền, nhanh</td></tr>
        <tr><td>theo không gian</td><td>khác nhau giữa các nơi</td><td>giống nhau giữa các nơi</td></tr>
        <tr><td>theo thời gian</td><td>thay đổi chậm</td><td>thay đổi nhanh (trào lưu)</td></tr>
        <tr><td>ví dụ</td><td>trang phục của người Amish, vải Kente, nhà ở dân gian</td><td>đồ ăn nhanh, âm nhạc trực tuyến, giày thể thao</td></tr>
      </table>
      <p><b>Nhà ở dân gian</b> là ví dụ kinh điển. Nhà địa lí Fred Kniffen lần theo các kiểu nhà đầu tiên của Hoa Kỳ về ba cái nôi ở miền đông: ${list(M.FOLK.villages.map(v => `<b>${v.name}</b> (${v.house})`))}. Người định cư mang mỗi kiểu nhà về phía tây theo các tuyến đường họ di cư, nên những ngôi nhà vẽ lại các cuộc di cư. Sau năm 1945, những ngôi nhà ngoại ô xây hàng loạt, giống nhau từ Maine đến California, lan ra khắp nơi.</p>
      <p><b>Điều cấm kị (taboo)</b>, những hạn chế hành vi do phong tục áp đặt, cũng là các đặc điểm văn hóa: đa số người theo Ấn Độ giáo không ăn thịt bò, còn người Hồi giáo và Do Thái không ăn thịt lợn, điều này định hình nông nghiệp và các cửa hàng của cả những vùng.</p>
      <p><b>Đánh giá các nền văn hóa khác.</b> <b>Chủ nghĩa vị chủng (ethnocentrism)</b> là đánh giá một nền văn hóa khác theo tiêu chuẩn của chính mình, thường coi nó là thấp kém hơn. <b>Thuyết tương đối văn hóa</b> là cố gắng hiểu một nền văn hóa theo chính các giá trị và môi trường của nó. Các nhà địa lí thực hành thuyết tương đối như một phương pháp: để giải thích vì sao người ta làm điều họ làm ở nơi họ làm, trước khi phán xét.</p>
      <p>Hình: ba ngôi làng, mỗi làng ở một cái nôi của Kniffen, mỗi làng có kiểu nhà riêng; rồi một ngôi nhà đại trà mái ${red('red')} thay thế ${M.FOLK.swap[0].length} trong ${M.FOLK.per} ngôi nhà ở mỗi làng, và ba nơi bắt đầu giống nhau. (Các ngôi làng là giả định.)</p>`,
    cam: { target: [ST.folk + 1.0, 0.3, 0.4], az: 0, el: 38, dist: 44 }, lit: 'tract', look: {}, scene: 'folk',
    fig: "Nhà dân gian và một kiểu nhà đại trà",
  },
  {
    kicker: '3.2', title: "Cảnh quan văn hóa", sub: "người ta xây gì, và điều đó nói gì về họ",
    body: `
      <p class="lede"><b>Cảnh quan văn hóa</b> là dấu ấn nhìn thấy được của hoạt động con người trên mặt đất: đồng ruộng, hàng rào, nhà ở, nơi thờ tự, đường sá, biển hiệu. Carl Sauer (1925) nói giản dị: văn hóa là tác nhân, khu vực tự nhiên là môi trường, cảnh quan văn hóa là kết quả. Đọc một cảnh quan cho bạn biết ai sống ở đó và họ coi trọng điều gì.</p>
      <p><b>Chiếm cứ nối tiếp (sequent occupance).</b> Một nơi bị hết nhóm này đến nhóm khác chiếm cứ, và mỗi nhóm để lại một lớp: Derwent Whittlesey (1929) gọi đó là <b>sequent occupance</b>. <b>Hagia Sophia</b> của Istanbul là ví dụ trong sách giáo khoa. Justinian xây nó làm nhà thờ, hoàn thành năm ${HS.built}; quân thập tự chinh biến nó thành nhà thờ chính tòa Latin (${HS.latin.join('–')}); sau cuộc chinh phục của người Ottoman năm ${HS.mosque} nó trở thành nhà thờ Hồi giáo, và bốn tháp nhọn (minaret) mọc lên quanh nó; Cộng hòa Thổ Nhĩ Kỳ thế tục biến nó thành bảo tàng năm ${HS.museum}; năm ${HS.again} nó lại trở thành nhà thờ Hồi giáo. Mỗi công dụng để lại dấu ấn: tranh khảm Kitô giáo dưới lớp thạch cao Ottoman, huy hiệu chữ Ả Rập dưới mái vòm Byzantine.</p>
      <p><b>Kiến trúc truyền thống và hậu hiện đại.</b> Kiến trúc <b>truyền thống</b> dùng vật liệu và thiết kế địa phương phù hợp với khí hậu và văn hóa: gạch mộc ở vùng Tây Nam khô, nhà sàn ở vùng nhiệt đới ngập nước, nhà có sân trong tường dày ở Trung Đông. Kiến trúc <b>hậu hiện đại</b>, từ cuối thế kỷ hai mươi, pha trộn các phong cách một cách tinh nghịch, trong khi <b>nhà chọc trời</b> bằng kính và thép đã trở thành dấu hiệu toàn cầu của sức mạnh kinh tế (Burj Khalifa ở Dubai, 828 m, khánh thành năm 2010). Các phong cách toàn cầu có thể tạo ra tính vô định xứ; các phong cách địa phương thể hiện bản sắc.</p>
      <p><b>Không gian thiêng</b> là những nơi một tôn giáo coi là thánh, và chúng đánh dấu cảnh quan: Mecca, hướng người Hồi giáo cầu nguyện; Khu Phố cổ Jerusalem, thiêng với người Do Thái (Bức tường phía Tây), Kitô hữu (Nhà thờ Mộ Thánh) và người Hồi giáo (Đền Vòm Đá và al-Aqsa), và vì thế bị tranh giành từ lâu; Varanasi bên sông Hằng của người Ấn Độ giáo; Bodh Gaya của Phật tử; Đền Vàng ở Amritsar của người Sikh. Tôn giáo cũng định hình cảnh quan thường ngày: tháp chuông nhà thờ, tháp minaret, chùa tháp, nghĩa trang, miếu bên đường.</p>
      <p><b>Các mô hình sử dụng đất</b> cũng mang văn hóa. Người định cư Pháp bố trí <b>long lots</b>, các dải hẹp chạy dài từ một con sông, ở Quebec và Louisiana; các thuộc địa Anh ban đầu dùng <b>metes and bounds</b>, những thửa đất không đều được giới hạn bởi cây, suối và đá; Sắc lệnh về Đất đai của Hoa Kỳ năm 1785 áp đặt lưới <b>township and range</b> gồm các dặm vuông lên khắp miền Tây. Bay qua vùng Trung Tây và bạn thấy mạng lưới ô vuông đó.</p>
      <table class="data">
        <tr><th>Hagia Sophia</th><th>từ</th><th>dưới</th></tr>
        ${M.HS_USE.map(r => `<tr><td>${r.use}</td><td>${r.from}</td><td>${r.who}</td></tr>`).join('')}
      </table>
      <p>Hình: công trình nổi lên trên các lớp công dụng của nó, ${blue('blue')} nhà thờ, ${red('red')} nhà thờ Hồi giáo (và các tháp minaret), màu xám là bảo tàng; dòng thời gian bên dưới chạy từ ${M.LAND.from} đến nay.</p>`,
    cam: { target: [ST.land, 1.6, 1.8], az: -14, el: 20, dist: 44 }, lit: 'layers', look: {}, scene: 'land',
    fig: "Chiếm cứ nối tiếp: Hagia Sophia",
  },
  {
    kicker: '3.3', title: "Các mô hình văn hóa", sub: "các vùng của ngôn ngữ, tôn giáo và dân tộc",
    body: `
      <p class="lede">Ngôn ngữ, tôn giáo và dân tộc phân bố trên Trái Đất theo các <b>mô hình vùng</b>, và những mô hình đó định hình cách con người sử dụng không gian, ai thuộc về đâu, và liệu một quốc gia có gắn kết được hay không.</p>
      <p><b>Tôn giáo.</b> Hầu hết các nước có một tôn giáo chiếm đa số, và các vùng rất rõ ràng: Kitô giáo khắp châu Mỹ, châu Âu, Nga, miền nam châu Phi và châu Đại Dương; Hồi giáo từ Bắc Phi qua Trung Đông và Trung Á đến Indonesia; Ấn Độ giáo ở Ấn Độ và Nepal; Phật giáo ở Đông Nam Á lục địa, Sri Lanka và Mông Cổ. Ở Đông Á đa số người dân không theo một tôn giáo duy nhất, hoặc pha trộn tín ngưỡng dân gian, Phật giáo và tư tưởng Nho giáo hay Đạo giáo.</p>
      <table class="data">
        <tr><th>thế giới, 2020</th><th>%</th><th>tỉ người</th></tr>
        ${M.SHARES.map(r => `<tr><td>${r.name}</td><td>${r.pct}</td><td>${r.bn < 0.1 ? "dưới 0.1" : r.bn.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>(Pew Research Center, 2025. “Không theo tôn giáo nào” là những người tự nhận không có tôn giáo; phần lớn sống ở Trung Quốc.)</p>
      <p><b>Ngôn ngữ và dân tộc.</b> <b>Dân tộc</b> (ethnicity) là bản sắc của một nhóm có chung tổ tiên, truyền thống văn hóa và thường là quê hương; ngôn ngữ và tôn giáo thường là dấu hiệu của nó. Trong một nước, các nhóm dân tộc tụ lại: các <b>khu cư trú dân tộc</b> như các Chinatown, Little Havana của Miami hay các khu người Mỹ gốc Ả Rập ở Dearborn cho phép người di cư giữ ngôn ngữ, món ăn và việc thờ phụng, và chúng định hình lại cảnh quan bằng biển hiệu, cửa hàng và đền chùa.</p>
      <p><b>Lực hướng tâm và lực ly tâm.</b> <b>Lực hướng tâm</b> gắn kết một quốc gia: ngôn ngữ hoặc tôn giáo chung, quốc ca và các ngày lễ, giao thông tốt, kẻ thù chung. <b>Lực ly tâm</b> chia rẽ nó. Ở <b>Bỉ</b>, miền bắc Flemish nói tiếng Hà Lan và miền nam Walloon nói tiếng Pháp có các đảng phái và chính phủ riêng. <b>Quebec</b> nói tiếng Pháp đã bỏ phiếu về độc lập năm ${Q.first} (${Q.first_yes}% đồng ý) và ${Q.y}, khi thua sát nút: ${Q.yes}% đồng ý so với ${Q.no}% phản đối. Ở <b>Sri Lanka</b>, đa số chủ yếu theo Phật giáo nói tiếng Sinhala và thiểu số chủ yếu theo Ấn Độ giáo nói tiếng Tamil đã đánh một cuộc nội chiến từ 1983 đến 2009. Cùng một đặc điểm có thể tác động theo cả hai chiều: một ngôn ngữ chung gắn kết; hai ngôn ngữ có thể chia rẽ.</p>
      <p><b>Dân tộc và giới trong không gian.</b> Các nền văn hóa phân bổ không gian cho các nhóm. Sự phân biệt, bằng luật (chế độ apartheid của Nam Phi) hoặc bằng phong tục và thị trường nhà ở, đặt các nhóm dân tộc vào những khu dân cư riêng. Giới cũng định hình không gian: ở nhiều nơi, phụ nữ bị hạn chế tiếp cận không gian công cộng, trường học và việc làm (Ả Rập Xê Út chỉ cho phụ nữ lái xe vào tháng 6 năm 2018), và ngôi nhà cùng khu chợ là những nơi mang giới tính. Những thái độ như vậy thay đổi theo thời gian và khác nhau giữa các nơi.</p>
      <p>Hình: tôn giáo chiếm đa số của từng quốc gia (ước tính của Pew cho năm 2010), ${red('red')} Kitô giáo, ${blue('blue')} Hồi giáo, màu xám Ấn Độ giáo hoặc Phật giáo, màu trắng không có đa số; phía sau là tỉ lệ của thế giới năm 2020.</p>`,
    cam: EASEL(ST.pattern), lit: 'christian', look: {}, scene: 'pattern',
    fig: "Nơi mỗi tôn giáo chiếm đa số",
  },
  {
    kicker: '3.4', title: "Các kiểu khuếch tán", sub: "một đặc điểm đi từ cái nôi của nó đến mọi nơi khác bằng cách nào",
    body: `
      <p class="lede"><b>Khuếch tán (diffusion)</b> là sự lan của một đặc điểm từ <b>cái nôi</b> của nó sang những nơi khác. Có hai họ: trong <b>khuếch tán di dời</b>, con người di chuyển và mang đặc điểm đi theo; trong <b>khuếch tán mở rộng</b>, đặc điểm lan ra ngoài trong khi vẫn mạnh ở quê nhà.</p>
      <p><b>Khuếch tán di dời.</b> Người di cư mang ngôn ngữ, tôn giáo và món ăn của mình đến một nơi mới, bỏ qua những nơi ở giữa: người tị nạn Hmong từ Lào mang văn hóa của họ đến Minnesota; người Công giáo Ireland mang văn hóa của họ đến Boston; Kitô giáo đến châu Mỹ cùng với thực dân Tây Ban Nha và Bồ Đào Nha. Đặc điểm đó không nhất thiết tiếp tục lan ra từ nơi mới.</p>
      <p><b>Khuếch tán mở rộng</b> có ba dạng:</p>
      <ul>
        <li><b>Lan truyền (contagious)</b>: từ người sang người và từ nơi sang nơi, gần nhất trước, như một bệnh dịch (COVID-19), một tin đồn hay một video lan truyền. Khoảng cách có ý nghĩa: càng xa cái nôi thì càng muộn và càng yếu (<b>suy giảm theo khoảng cách, distance decay</b>).</li>
        <li><b>Theo thứ bậc (hierarchical)</b>: từ những người hoặc nơi quan trọng nhất đến ít quan trọng hơn, theo <b>hệ thống phân cấp đô thị</b> từ các thành phố lớn xuống các thị trấn, bỏ qua vùng nông thôn ở giữa: thời trang và công nghệ mới đến New York, London và Tokyo trước các thị trấn nhỏ. Khuếch tán <b>theo thứ bậc ngược</b> chạy theo chiều khác: Walmart mở cửa ở ${M.WALMART.y} vào năm ${M.WALMART.where}, và lan qua các thị trấn nhỏ trước khi vào các thành phố lớn; hip-hop trỗi dậy từ các khu phố của Bronx ra dòng chính.</li>
        <li><b>Kích thích (stimulus)</b>: ý tưởng nền tảng lan ra, nhưng bản thân đặc điểm thay đổi khi được tiếp nhận. Sequoyah, người không đọc được tiếng Anh, thấy rằng chữ viết có tác dụng và năm ${M.SEQUOYAH} đã tạo ra một bảng chữ âm tiết cho tiếng Cherokee; McDonald’s ở Ấn Độ không bán thịt bò, Big Mac được làm lại thành bánh kẹp gà.</li>
      </ul>
      <p>Khuếch tán thực tế pha trộn các kiểu: một bài hát mới có thể nhảy giữa các thành phố lớn (theo thứ bậc), lan từ bạn sang bạn (lan truyền) và được phối lại ở mỗi nước (kích thích). <b>Các rào cản</b> làm nó chậm lại: khoảng cách, núi và đại dương, ngôn ngữ, tôn giáo và các chính phủ kiểm duyệt hay cấm đoán.</p>
      <p>Hình: một bộ ${M.TOWN_N} thị trấn giả định, kích thước theo quy tắc xếp hạng–quy mô, năm lần. Trong mỗi lần, đặc điểm ${red('red')} lan ra từ cái nôi được khoanh tròn theo một thứ tự khác nhau; trong khuếch tán kích thích nó đến nơi đã thay đổi (${blue('blue')}); trong khuếch tán di dời, người di cư mang nó qua vùng đến ${M.DIFF.find(d => d.key === 'relocation').t.filter(Number.isFinite).length - 1} thị trấn, và ${M.RELOC.never} thị trấn còn lại không bao giờ nhận được.</p>`,
    cam: { target: [ST.types + 1.2, 0, 0.8], az: 0, el: 62, dist: 72 }, lit: 'contagious', look: {}, scene: 'types',
    fig: "Năm cách một đặc điểm lan ra",
  },
  {
    kicker: '3.5', title: "Nguyên nhân lịch sử của khuếch tán", sub: "chủ nghĩa thực dân, chủ nghĩa đế quốc và thương mại",
    body: `
      <p class="lede">Trước thời đại truyền thông hiện đại, văn hóa lan ra chủ yếu theo nơi con người đến: cùng với <b>chủ nghĩa thực dân</b> (định cư và cai trị các vùng đất khác), <b>chủ nghĩa đế quốc</b> (kiểm soát các dân tộc khác, có hoặc không định cư) và <b>thương mại</b>.</p>
      <p><b>Chủ nghĩa thực dân và chủ nghĩa đế quốc.</b> Từ những năm 1490, các đế quốc châu Âu mang ngôn ngữ, tôn giáo và phong tục của mình đi khắp thế giới, bằng di dời (người định cư) và bằng áp đặt lên người bị thuộc địa hóa (trường học, nhà thờ, tòa án và công sở làm việc bằng ngôn ngữ của kẻ thực dân). Kết quả hiện ra trên bản đồ ngày nay: trên bản đồ này tiếng Anh là ngôn ngữ chính thức ở ${CO.english.length} nước, tiếng Tây Ban Nha hoặc Bồ Đào Nha ở ${CO.iberian.length}, và tiếng Pháp ở ${CO.french.length}. Các đoàn truyền giáo Tây Ban Nha đã khiến phần lớn châu Mỹ cải sang Công giáo; sự cai trị của Anh biến tiếng Anh thành ngôn ngữ hành chính ở Ấn Độ, Nigeria và Kenya. Những lao động giao kèo do người Anh chuyển từ Ấn Độ đến Trinidad, Fiji và Mauritius đã mang Ấn Độ giáo theo cùng.</p>
      <p><b>Thương mại.</b> Thương nhân lan truyền ý tưởng cũng như hàng hóa. Thương nhân Hồi giáo mang Hồi giáo dọc Ấn Độ Dương đến bờ biển Swahili và đến Indonesia, nay là nước có đa số người Hồi giáo lớn nhất; Con đường Tơ lụa mang Phật giáo đến Trung Quốc.</p>
      <p><b>Ngôn ngữ chung (lingua franca).</b> Khi những người nói các ngôn ngữ khác nhau phải giao dịch với nhau, họ dùng một <b>lingua franca</b>, ngôn ngữ chung của thương mại và ngoại giao: <b>tiếng Swahili</b> khắp Đông Phi, tiếng Latin ở châu Âu thời trung cổ, tiếng Ả Rập khắp thế giới Hồi giáo, tiếng Nga ở Liên Xô, và ngày nay là <b>tiếng Anh</b>, ngôn ngữ của kinh doanh, khoa học, hàng không và internet.</p>
      <p><b>Pidgin, creole và sự creole hóa.</b> Nơi thực dân, thương nhân và lao động nô lệ hay giao kèo gặp nhau, các ngôn ngữ pha trộn đơn giản, <b>pidgin</b>, hình thành để giao tiếp cơ bản. Khi trẻ em lớn lên nói một pidgin như tiếng mẹ đẻ, nó trở thành một <b>creole</b> hoàn chỉnh: ${M.CREOLES.map(c => `${c.name} (gốc ${c.base}, ${c.where})`).join('; ')}. <b>Creole hóa (creolization)</b> là sự hòa trộn các nền văn hóa thành một thứ mới, trong ngôn ngữ, âm nhạc và ẩm thực.</p>
      <p>Hình: các tuyến đường biển của các đế quốc từ London, Seville, Lisbon và Paris; rồi các nước nơi ngôn ngữ của thực dân là ngôn ngữ chính thức ngày nay, ${red('red')} tiếng Anh, ${blue('blue')} tiếng Tây Ban Nha hoặc Bồ Đào Nha, màu xám tiếng Pháp (nơi có hai thứ tiếng, lấy tiếng được nhiều người nói hơn; tiếng Pháp được tính khi nó nay là ngôn ngữ “làm việc”).</p>`,
    cam: MAP(ST.hist), lit: 'english', look: {}, scene: 'hist',
    fig: "Các ngôn ngữ của đế quốc",
  },
  {
    kicker: '3.6', title: "Nguyên nhân đương đại của khuếch tán", sub: "toàn cầu hóa, truyền thông và thế giới thu nhỏ lại",
    body: `
      <p class="lede">Ngày nay văn hóa lan ra ít bằng tàu bè và binh lính hơn là bằng màn hình. <b>Toàn cầu hóa</b>, sự liên kết ngày càng chặt của các nền kinh tế, chính trị và văn hóa trên thế giới, đã làm khuếch tán nhanh hơn và rộng hơn bao giờ hết.</p>
      <p><b>Công nghệ truyền thông.</b> Điện thoại, radio, truyền hình, và hơn hết là <b>internet</b> và <b>mạng xã hội</b> cho phép một đặc điểm đi khắp thế giới trong vài giờ. Tỉ lệ dân số thế giới trực tuyến tăng từ ${M.val(M.INTERNET, 2005)}% năm 2005 lên ${M.val(M.INTERNET, 2024)}% năm 2024 (ITU). Nhạc pop Hàn Quốc, anime Nhật Bản và phim Nigeria đến thẳng khán giả toàn cầu; tiếng Anh lan ra như ngôn ngữ của web.</p>
      <p><b>Nén thời gian–không gian.</b> Khi giao thông và truyền thông nhanh lên, các nơi có cảm giác gần nhau hơn: David Harvey gọi đó là <b>time-space compression (nén thời gian–không gian)</b>, và Donald Janelle đo <b>time-space convergence (hội tụ thời gian–không gian)</b>, sự rút ngắn thời gian đi lại giữa các nơi. Khoảng cách tương đối giữa các nơi thu nhỏ dù khoảng cách tuyệt đối thì không. Một hệ quả là <b>suy giảm theo khoảng cách</b> yếu đi: một xu hướng có thể xuất hiện ở Seoul và São Paulo cùng lúc.</p>
      <table class="data">
        <tr><th>thời kì</th><th>phương tiện đi lại phổ biến nhanh nhất</th><th>tốc độ</th></tr>
        ${M.ERAS.map(r => `<tr><td>${r.era}</td><td>${r.how}</td><td>${r.text}</td></tr>`).join('')}
      </table>
      <p>(Harvey, 1989, theo McHale.)</p>
      <p><b>Đô thị hóa.</b> Thành phố là nơi khuếch tán diễn ra nhanh nhất: đông đúc, đa dạng, kết nối với các thành phố khác. Tỉ lệ dân đô thị của thế giới tăng từ khoảng ${M.URBAN[1950]}% năm 1950 lên ${M.URBAN[2018]}% năm 2018 và được dự báo đạt ${M.URBAN[2050]}% vào năm 2050 (LHQ). Người di cư vào thành phố đổi văn hóa dân gian lấy văn hóa đại chúng, và mang các đặc điểm của riêng họ đến thành phố.</p>
      <p><b>Kết quả.</b> Toàn cầu hóa đẩy về <b>hội tụ văn hóa</b>, các nền văn hóa ngày càng giống nhau (cùng thương hiệu, chương trình và thời trang ở khắp nơi), nhưng cũng gây ra <b>phân kì</b> và sự kháng cự: chính phủ bảo vệ ngôn ngữ và truyền thông quốc gia, các cộng đồng hồi sinh truyền thống địa phương. Cái toàn cầu và cái địa phương hòa vào nhau thành <b>glocalization (toàn cầu–địa phương hóa)</b>: một sản phẩm toàn cầu được điều chỉnh cho hợp với một nền văn hóa địa phương.</p>
      <p>Hình: bốn quả địa cầu, mỗi quả to bằng thời gian đi vòng quanh thế giới trong thời đại của nó; và tỉ lệ ${red('red')} người trực tuyến, 2005–2024.</p>`,
    cam: { target: [ST.now - 1.4, 2.8, 0], az: 0, el: 8, dist: 64 }, lit: 'globes', look: {}, scene: 'now',
    fig: "Thế giới thu nhỏ lại",
  },
  {
    kicker: '3.7', title: "Khuếch tán của tôn giáo và ngôn ngữ", sub: "các ngữ hệ, nhánh, cái nôi và con đường",
    body: `
      <p class="lede">Ngôn ngữ và tôn giáo là những đặc điểm sâu sắc nhất mà một nền văn hóa mang theo, và bản đồ hiện nay của chúng là bản ghi về cách chúng đã khuếch tán.</p>
      <p><b>Ngữ hệ.</b> Các ngôn ngữ được nhóm theo tổ tiên chung: một <b>ngữ hệ</b> (Ấn-Âu), các <b>nhánh</b> của nó (Giéc-man, Rô-man), các <b>nhóm</b> của nó (Tây Giéc-man), và chính các ngôn ngữ (tiếng Anh, tiếng Đức). <b>Ấn-Âu</b> là ngữ hệ lớn nhất theo số người nói, được gần một nửa nhân loại nói; rồi đến <b>Hán–Tạng</b> (các ngôn ngữ Trung Hoa, tiếng Tây Tạng, tiếng Miến Điện), rồi Niger–Congo, Phi–Á (tiếng Ả Rập, Hebrew, Amharic), Nam Đảo (tiếng Indonesia, Mã Lai, Tagalog, Malagasy), Dravidian (Tamil, Telugu) và các ngữ hệ khác.</p>
      <p><b>Cái nôi của ngữ hệ Ấn-Âu</b> còn tranh luận. <b>Giả thuyết Kurgan</b> đặt nó ở thảo nguyên phía bắc Biển Đen và Biển Caspi khoảng 4000–3000 TCN, do những người chăn nuôi cưỡi ngựa lan ra, một phần bằng chinh phục. <b>Giả thuyết Anatolia</b> đặt nó ở Anatolia (Thổ Nhĩ Kỳ) sớm hơn, lan ra trong hòa bình cùng nông nghiệp. Sau năm 1492, thực dân hóa mang nó bằng di dời đến châu Mỹ, Siberia, Úc và New Zealand.</p>
      <p><b>Tiếng Anh</b> là một ngôn ngữ Tây Giéc-man do người Angle, Saxon và Jute mang đến Anh vào những năm 400; cuộc chinh phục của người Norman năm 1066 thêm hàng nghìn từ tiếng Pháp. ${nIE} trong mười ngôn ngữ có nhiều người nói nhất thuộc ngữ hệ Ấn-Âu:</p>
      <table class="data">
        <tr><th>ngôn ngữ</th><th>ngữ hệ</th><th>số người nói (triệu)</th></tr>
        ${M.TOP.map(r => `<tr><td>${r.lang}</td><td>${r.fam}</td><td>${n(r.m)}</td></tr>`).join('')}
      </table>
      <p>(Ethnologue, 2023, tiếng mẹ đẻ và ngôn ngữ thứ hai.)</p>
      <p><b>Tôn giáo phổ quát và tôn giáo dân tộc.</b> Một tôn giáo <b>phổ quát</b> tìm kiếm người cải đạo ở mọi nơi: <b>Kitô giáo</b>, <b>Hồi giáo</b>, <b>Phật giáo</b> và <b>đạo Sikh</b>. Mỗi tôn giáo có người sáng lập và cái nôi, và mỗi tôn giáo lan ra bằng cả di dời (nhà truyền giáo, người di cư) lẫn mở rộng (theo thứ bậc, khi các vị vua cải đạo: vua Armenia năm ${SP['Armenia'].b}, Vladimir của Kyiv năm ${SP['Kyiv'].b}; lan truyền, qua thương mại). Một tôn giáo <b>dân tộc</b> gắn với một dân tộc và một quê hương và hiếm khi tìm người cải đạo: <b>Ấn Độ giáo</b> (đa số tín đồ sống ở Ấn Độ và Nepal) và <b>Do Thái giáo</b> (lan ra khắp thế giới bằng di dời, cộng đồng diaspora, chứ không phải bằng cải đạo).</p>
      <table class="data">
        <tr><th>tôn giáo</th><th>cái nôi</th><th>bắt đầu</th><th>loại</th></tr>
        ${M.HEARTHS.map(h => `<tr><td>${h.rel}</td><td>${h.place}</td><td>${h.when}</td><td>${h.kind}</td></tr>`).join('')}
      </table>
      <p><b>Các nhánh.</b> Kitô giáo tách thành Chính thống giáo Đông phương và Công giáo La Mã (1054) rồi Tin Lành (từ 1517); Hồi giáo thành Sunni (khoảng 87–90% người Hồi giáo) và Shia (10–13%, đa số ở Iran và Iraq); Phật giáo thành Theravada (Nam tông: Sri Lanka và Đông Nam Á lục địa), Mahayana (Bắc tông: Đông Á) và Vajrayana (Kim cương thừa: Tây Tạng).</p>
      <p>Hình: ngữ hệ Ấn-Âu (${red('red')}) lan ra từ cái nôi thảo nguyên khắp Á–Âu, rồi cùng thực dân hóa vượt đại dương; ${blue('blue')} Hán–Tạng và màu xám Phi–Á; phía sau là cây phả hệ của ngữ hệ.</p>`,
    cam: EASEL(ST.lang), lit: 'ie', look: {}, scene: 'lang',
    fig: "Ngữ hệ Ấn-Âu",
  },
  {
    kicker: '3.8', title: "Tác động của khuếch tán", sub: "đồng hóa, tiếp biến văn hóa, hỗn dung văn hóa và đa văn hóa",
    body: `
      <p class="lede">Khi các nền văn hóa gặp nhau, qua di cư, chinh phục hay truyền thông, mỗi nền có thể làm thay đổi nền kia. Các nhà địa lí gọi tên các kết cục theo mức độ mỗi nền văn hóa còn sót lại.</p>
      <ul>
        <li><b>Đồng hóa (assimilation)</b>: một nhóm từ bỏ các đặc điểm của mình và tiếp nhận các đặc điểm của văn hóa thống trị cho đến khi không còn phân biệt được với nó. Thường là cưỡng bức: từ 1879 Trường Công nghiệp Người da đỏ Carlisle và các trường nội trú theo mô hình của nó tách trẻ em người Mỹ bản địa khỏi gia đình và cấm ngôn ngữ và tôn giáo của các em, theo lời người sáng lập Richard Henry Pratt, để “giết người da đỏ trong nó, và cứu con người.” Những người nhập cư thế hệ thứ ba chỉ nói tiếng Anh đã bị đồng hóa về ngôn ngữ.</li>
        <li><b>Tiếp biến văn hóa (acculturation)</b>: một nhóm tiếp nhận một số đặc điểm của văn hóa khác trong khi giữ cốt lõi của mình: người nhập cư học tiếng Anh và ăn mặc kiểu Mỹ để đi làm nhưng giữ tôn giáo, món ăn và lễ hội ở nhà.</li>
        <li><b>Hỗn dung văn hóa (syncretism)</b>: các đặc điểm của hai nền văn hóa hòa thành một nền mới. Santería ở Cuba và Vodou ở Haiti pha trộn tôn giáo Tây Phi (Yoruba và Fon) với Công giáo; Día de los Muertos của Mexico kết hợp các nghi lễ cho người chết của Trung Mỹ cổ với lễ Các Linh hồn của Công giáo; món Tex-Mex và “Spanglish” cũng là sự pha trộn.</li>
        <li><b>Đa văn hóa (multiculturalism)</b>: nhiều nền văn hóa sống cạnh nhau trong một xã hội, mỗi nền giữ bản sắc của mình trong một khuôn khổ công dân chung. Canada biến nó thành chính sách quốc gia năm ${M.CANADA.policy} và thành luật trong Đạo luật Đa văn hóa Canada năm ${M.CANADA.act}; các thành phố lớn như Toronto, London và New York là đa văn hóa trên thực tế.</li>
      </ul>
      <p><b>Hội tụ và phân kì.</b> <b>Hội tụ văn hóa</b> là các nền văn hóa ngày càng giống nhau qua tiếp xúc và khuếch tán: các thương hiệu, âm nhạc và công nghệ chung của toàn cầu hóa. <b>Phân kì văn hóa</b> là các nền văn hóa xa nhau dần, thường để bảo vệ bản sắc: người Amish hạn chế công nghệ; Hiến chương Ngôn ngữ Pháp của Quebec (1977) yêu cầu tiếng Pháp trên biển hiệu và trong trường học; hạn ngạch nhạc tiếng Pháp trên đài phát thanh của Pháp.</p>
      <p>Các kết cục không phải những giai đoạn cố định. Một gia đình có thể đồng hóa về ngôn ngữ, tiếp biến về trang phục và giữ tôn giáo của mình; và văn hóa thống trị cũng thay đổi (tiếng Anh lấy hàng nghìn từ từ các dân tộc nó gặp).</p>
      <p>Hình: bốn cuộc gặp của cùng một nhóm thiểu số ${blue('blue')} và đa số ${red('red')}, mỗi đặc điểm là một khối (${M.TRAITS.join(', ')}). Trong đồng hóa tất cả ${M.OUTCOMES[0].swap.length} chuyển sang đỏ; trong tiếp biến văn hóa chỉ ${list(M.OUTCOMES[1].swap.map(j => M.TRAITS[j]))}; trong hỗn dung văn hóa ${list(M.OUTCOMES[2].blend.map(j => M.TRAITS[j]))} hòa trộn; trong đa văn hóa không gì bị từ bỏ, và một khuôn khổ công dân chung hình thành dưới cả hai. (Giả định.)</p>`,
    cam: { target: [ST.effects + 0.4, 1.2, 0.4], az: 0, el: 20, dist: 64 }, lit: 'syncretism', look: {}, scene: 'effects',
    fig: "Bốn kết cục của tiếp xúc văn hóa",
  },
];

const spreadFacts = s => { const y = M.coverYear(s.c), k = M.spreadNow(y); return [['year', M.yr(y)], ["lần đến gần đây nhất", k ? `${H(k.rel).rel} đến ${k.to}, ${M.yr(k.b)}` : '—'], ["các con đường đã vẽ", `${M.spreadCount(y)} of ${M.SPREAD.length}`]]; };
const diffPlate = d => ({ text: `Khuếch tán ${d.name} (${d.kind}): ${d.rule}. Ví dụ: ${d.ex}.`, facts: s => [['adopted', `${M.adopted(s.c, d)} trên ${M.TOWN_N} thị trấn`], ['hearth', `thị trấn xếp hạng ${d.hearth.rank} về quy mô`]] });
const outPlate = (o, k) => ({ text: `${o.name}: ${o.text}.`, facts: s => [["các đặc điểm đã thay đổi", `${M.effCount(s.c, k)} of ${M.TRAITS.length}`], ['kept', M.TRAITS.filter(t => ![...o.swap, ...o.blend].includes(M.TRAITS.indexOf(t))).join(', ') || 'none']] });
const langPlate = (k, text) => ({ text, facts: () => [["các nước trên bản đồ", `${CO[k].length}`], ["ví dụ", CO[k].slice(0, 4).join(', ')]] });

export const PLATES = {
  spread: { text: "Các tôn giáo phổ quát lan ra từ các cái nôi của chúng, mỗi con đường vẽ đến nơi đến có ghi ngày: bởi nhà truyền giáo, thương nhân, chinh phục và việc cải đạo của các vị vua, và sau năm 1492 bởi thực dân hóa.", facts: spreadFacts },
  hearths: { text: "Các cái nôi của bốn tôn giáo phổ quát, mỗi tôn giáo có một người sáng lập: Phật giáo ở Bodh Gaya, Kitô giáo ở Jerusalem và Galilee, Hồi giáo ở Mecca, đạo Sikh ở Punjab.", facts: () => M.HEARTHS.filter(h => h.kind === 'universalizing').map(h => [h.rel, `${h.place}, ${h.when}`]) },
  ethnic: { text: "Các tôn giáo dân tộc phần lớn ở gần cái nôi của chúng: Ấn Độ giáo ở Nam Á (hiển thị Ấn Độ và Nepal), Do Thái giáo ở Levant, được cộng đồng diaspora mang ra nước ngoài chứ không phải bằng việc tìm người cải đạo.", facts: () => M.HEARTHS.filter(h => h.kind === 'ethnic').map(h => [h.rel, `${h.place}, ${h.when}`]) },
  ...Object.fromEntries(M.FOLK.villages.map((v, i) => [v.key, { text: `Nhà dân gian của cái nôi ${v.name} (Kniffen, 1965): ${v.house}. Xây bằng tay từ vật liệu địa phương, nó khác với nhà của các cái nôi khác nhưng ít thay đổi theo thời gian.`, facts: s => [["những ngôi nhà địa phương còn đứng", `${M.FOLK.per - [0, 1, 2].filter(k => M.folkSwap(s.c, i, k) > 0.5).length} of ${M.FOLK.per}`]] }])),
  tract: { text: "Ngôi nhà của văn hóa đại chúng: một thiết kế xây hàng loạt, giống nhau ở mọi vùng, lan nhanh và thay thế các kiểu địa phương (tính vô định xứ).", facts: s => { const k = M.folkCounts(s.c); return [["nhà đại trà", `${k.pop} of ${k.all}`], ["nhà dân gian", `${k.folk} of ${k.all}`]]; } },
  layers: { text: "Chiếm cứ nối tiếp (Whittlesey): mỗi người chiếm cứ một nơi để lại một lớp văn hóa của mình trên cảnh quan, xây trên các lớp trước.", facts: s => { const y = M.landYear(s.c); return [['year', `${Math.round(y)}`], ['layers', `${M.HS_USE.filter(r => r.from <= y).length} of ${M.HS_USE.length}`]]; } },
  hagia: { text: `Hagia Sophia, Istanbul, xây cho Justinian và hoàn thành năm ${HS.built}: một nhà thờ, rồi (từ ${HS.mosque}) một nhà thờ Hồi giáo, rồi (từ ${HS.museum}) một bảo tàng, và từ ${HS.again} lại là nhà thờ Hồi giáo.`, facts: s => { const k = M.hsUse(M.landYear(s.c)); return [['now', k ? k.use : '—'], ['under', k ? k.who : '—']]; } },
  minarets: { text: "Bốn tháp minaret người Ottoman thêm sau năm 1453, hai tháp cuối do Sinan thiết kế: dấu ấn của một nhà thờ Hồi giáo trên một nhà thờ Byzantine.", facts: () => [['added', "từ Mehmed II đến Selim II"], ["cuộc chinh phục", `${HS.mosque}`]] },
  uses: { text: "Các công dụng của nó trên dòng thời gian, từ 500 đến nay: nhà thờ (màu xanh, với nhà thờ chính tòa Latin của quân thập tự chinh bên dưới), nhà thờ Hồi giáo (đỏ), bảo tàng (xám), lại là nhà thờ Hồi giáo.", facts: () => M.HS_USE.map(r => [`${r.from}`, r.use]) },
  christian: { text: "Các nước có hơn một nửa dân số theo Kitô giáo (Pew, 2010): châu Mỹ, châu Âu, Nga, phần lớn châu Phi phía nam Sahel, châu Đại Dương và Philippines.", facts: () => [["các nước trên bản đồ", `${M.MAJ.christian.length}`], ["Người theo Kitô giáo, thế giới 2020", `${S('christian').pct}%`]] },
  muslim: { text: "Các nước có hơn một nửa dân số theo Hồi giáo (Pew, 2010): Bắc Phi và Sahel, Trung Đông, Trung Á, Pakistan, Bangladesh, Malaysia và Indonesia.", facts: () => [["các nước trên bản đồ", `${M.MAJ.muslim.length}`], ["Người theo Hồi giáo, thế giới 2020", `${S('muslim').pct}%`]] },
  dharmic: { text: "Ấn Độ và Nepal đa số theo Ấn Độ giáo, và Myanmar, Thái Lan, Lào, Campuchia, Sri Lanka và Mông Cổ đa số theo Phật giáo (Pew, 2010).", facts: () => [["Đa số theo Ấn Độ giáo", list(M.MAJ.hindu)], ["Đa số theo Phật giáo", `${M.MAJ.buddhist.length} countries`], ["Người theo Ấn Độ giáo, thế giới 2020", `${S('hindu').pct}%`]] },
  shares: { text: "Dân số thế giới theo tôn giáo năm 2020 (Pew Research Center, 2025): Kitô hữu và người Hồi giáo cộng lại hơn một nửa; người không theo tôn giáo một phần tư.", facts: () => M.SHARES.map(r => [r.name, `${r.pct}%`]) },
  ...Object.fromEntries(M.DIFF.map(d => [d.key, diffPlate(d)])),
  english: langPlate('english', "Tiếng Anh là ngôn ngữ chính thức: di sản của Đế quốc Anh (và của Hoa Kỳ ở Philippines và Liberia), và của các thuộc địa định cư đã trở thành các quốc gia nói tiếng Anh."),
  iberian: langPlate('iberian', "Tiếng Tây Ban Nha hoặc Bồ Đào Nha là ngôn ngữ chính thức: di sản của các đế quốc Tây Ban Nha và Bồ Đào Nha, từ những năm 1490, ở châu Mỹ Latinh và ở Angola và Mozambique."),
  french: langPlate('french', "Tiếng Pháp là ngôn ngữ chính thức hoặc ngôn ngữ làm việc: đế quốc của Pháp ở Tây và Trung Phi và Ấn Độ Dương, và của Bỉ ở Congo."),
  globes: { text: "Thế giới thu nhỏ lại (Harvey, 1989): kích thước mỗi quả địa cầu tỉ lệ với thời gian một chuyến đi ở tốc độ trung bình tốt nhất của thời đại đó. Đi lại nhanh hơn làm thế giới có cảm giác nhỏ hơn: nén thời gian–không gian.", facts: s => { const k = M.eraNow(s.c); return k < 0 ? [['era', '—']] : [['era', M.ERAS[k].era], ['by', M.ERAS[k].how], ["kích thước so với 1500–1840", `1/${Math.round(M.ERAS[k].mph / M.ERAS[0].mph)}`]]; } },
  online: { text: "Tỉ lệ dân số thế giới dùng internet (ITU, qua Ngân hàng Thế giới): kênh khuếch tán mới nhất.", facts: s => { const y = M.nowYear(s.c); return [['year', `${Math.floor(y)}`], ['online', `${M.at(M.INTERNET, y).toFixed(0)}%`]]; } },
  ie: { text: "Ấn-Âu, theo ngôn ngữ chính của từng nước: lan khắp Á–Âu từ cái nôi của nó (thảo nguyên, hoặc Anatolia), rồi bằng thực dân hóa và định cư đến châu Mỹ, Siberia và châu Đại Dương.", facts: () => [["ngôn ngữ trong top mười thuộc ngữ hệ này", `${nIE} trên 10`], ['branches', M.IE_TREE.slice(0, 4).map(b => b.branch.split(' ')[0]).join(', ')]] },
  sino: { text: "Hán–Tạng, ngữ hệ lớn thứ hai: các ngôn ngữ Trung Hoa (trước hết là tiếng Quan Thoại), tiếng Tây Tạng và tiếng Miến Điện.", facts: () => [["người nói tiếng Quan Thoại", `${n(M.TOP.find(r => r.id === 'cmn').m)} million`]] },
  afro: { text: "Phi–Á: các ngôn ngữ Semit (tiếng Ả Rập, Hebrew, Amharic), các ngôn ngữ Berber và Cushite (tiếng Somali) và tiếng Hausa.", facts: () => [["người nói tiếng Ả Rập chuẩn", `${M.TOP.find(r => r.id === 'arb').m} million`]] },
  tree: { text: "Cây phả hệ Ấn-Âu: Proto-Indo-European, được tái dựng từ các hậu duệ của nó, và các nhánh với vài ngôn ngữ mỗi nhánh.", facts: () => M.IE_TREE.map(b => [b.branch, b.langs]) },
  ...Object.fromEntries(M.OUTCOMES.map((o, k) => [o.key, outPlate(o, k)])),
};
