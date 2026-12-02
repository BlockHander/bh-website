// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = M.f, k = M.k, r0 = M.r0;
const L = M.LAKE, D = M.DRY, P = M.TIP, De = M.DEER, Fo = M.FOREST, La = M.LAND, W = M.WORLD, Lo = M.LOOP;
const ser = g => M.loopSeries(g).map(v => `${v < 0 ? '−' : ''}${+Math.abs(v).toFixed(2)}`).join(', ');

export const PAGES = [
  {
    kicker: "Chương 10", title: "Hệ thống và tính bền vững", sub: "các góc nhìn, hệ thống và giới hạn của một hành tinh",
    body: `
      <p class="lede">Khoa học môi trường nghiên cứu cách con người và thiên nhiên tác động lẫn nhau. Chương này trình bày ba ý tưởng làm nền cho phần còn lại của khóa học: các góc nhìn, hệ thống và tính bền vững.</p>
      <p><b>Các góc nhìn</b> (1.1): mọi người đánh giá cùng một khu rừng, dòng sông hay chính sách theo những cách khác nhau, vì họ có các hệ giá trị môi trường khác nhau.</p>
      <p><b>Hệ thống</b> (1.2): một cái hồ, một nông trại hay cả Trái Đất có thể được nghiên cứu như các kho chứa nối với nhau bằng các dòng chảy, được giữ ổn định hoặc bị đẩy ra xa bởi phản hồi, và đôi khi bị đẩy sang một trạng thái mới.</p>
      <p><b>Tính bền vững</b> (1.3): dùng vốn tự nhiên không nhanh hơn mức nó tái tạo, xuyên suốt các nhu cầu về môi trường, xã hội và kinh tế, và được đo bằng các dấu chân, các giới hạn hành tinh và chiếc bánh vòng trong hình: một chiếc vòng giữa điều con người cần và điều hành tinh có thể chịu được.</p>
      <p>Chương này được viết cho IB Environmental Systems and Societies (chủ đề 1, nền tảng).</p>
    `,
    cam: { target: [ST.doughnut, 4.4, 0], az: 0, el: 6, dist: 34 }, lit: 'overshoot', look: {}, scene: 'doughnut',
    fig: "Mô hình bánh vòng",
  },
  {
    kicker: "1.1 · IB ESS", title: "Các góc nhìn", sub: "các hệ giá trị môi trường",
    body: `
      <p class="lede">Một <b>góc nhìn</b> là cách một người nhìn một vấn đề. Bên dưới nó là một <b>thế giới quan</b>, và trong các câu hỏi về môi trường là một <b>hệ giá trị môi trường</b> (EVS): tập hợp các niềm tin và giá trị định hình cách một người hay một xã hội đối xử với môi trường.</p>
      <p>Một EVS cư xử như chính một hệ thống. <b>Đầu vào</b> của nó là giáo dục, văn hóa, tôn giáo, truyền thông, gia đình, hoàn cảnh kinh tế và chính trị và kinh nghiệm cá nhân; <b>đầu ra</b> của nó là các quyết định, hành động và ý kiến. Các EVS có thể thay đổi trong một đời người, và cả xã hội cũng dịch chuyển (như nhiều xã hội đã làm sau các vụ tràn dầu, sương khói và nỗi lo thuốc trừ sâu những năm 1960 và 1970).</p>
      <p><b>Phổ</b> trong hình chạy từ <b>lấy sinh thái làm trung tâm</b> đến <b>lấy công nghệ làm trung tâm</b>:</p>
      <ul>
        <li><b>Lấy sinh thái làm trung tâm:</b> thiên nhiên trước hết; nó có giá trị riêng. ${M.EVS[0].name} cho rằng ${M.EVS[0].view}. ${M.EVS[1].name} ủng hộ ${M.EVS[1].view}.</li>
        <li><b>Lấy con người làm trung tâm:</b> con người ở giữa, nhưng cần thiên nhiên: ${M.EVS[2].name.toLowerCase()} tin rằng ${M.EVS[2].view}.</li>
        <li><b>Lấy công nghệ làm trung tâm:</b> công nghệ và tăng trưởng sẽ giải quyết các vấn đề. ${M.EVS[3].name} nghĩ rằng ${M.EVS[3].view}.</li>
      </ul>
      <p>Ít người đứng ở một điểm cho mọi vấn đề. Cùng một người có thể lấy sinh thái làm trung tâm về một khu rừng địa phương và lấy công nghệ làm trung tâm về năng lượng. Các hệ giá trị của người bản địa, và các ý niệm tôn giáo về trách nhiệm quản lí, thường kết hợp các giá trị tâm linh, xã hội và sinh thái trong một cái nhìn.</p>
    `,
    cam: { target: [ST.evs, 1.6, 0], az: 0, el: 10, dist: 52 }, lit: 'pointer', look: {}, scene: 'evs',
    fig: "Phổ của các hệ giá trị môi trường",
  },
  {
    kicker: "1.2 · IB ESS", title: "Hệ thống", sub: "mở, đóng và cô lập",
    body: `
      <p class="lede">Một <b>hệ thống</b> là một tập các bộ phận tương tác với nhau, cùng tạo thành một tổng thể: các kho chứa vật chất và năng lượng nối với nhau bằng các dòng chảy. <b>Tư duy hệ thống</b> xem xét các bộ phận phối hợp với nhau thế nào, thay vì từng bộ phận riêng lẻ.</p>
      <p>Mỗi hệ thống có một <b>ranh giới</b>, do người nghiên cứu nó chọn. Điều đi qua ranh giới quyết định loại của nó:</p>
      <ul>
        <li><b>${M.KINDS[0].name}:</b> cả năng lượng và vật chất đều đi qua. Hầu hết mọi hệ sinh thái đều mở: ${M.KINDS[0].eg}. Ánh sáng mặt trời đi vào; nước, chất dinh dưỡng và động vật đến và đi.</li>
        <li><b>${M.KINDS[1].name}:</b> năng lượng đi qua nhưng vật chất thì không, nên vật chất phải tuần hoàn bên trong. ${M.KINDS[1].eg[0].toUpperCase() + M.KINDS[1].eg.slice(1)}: ánh sáng mặt trời vào, nhiệt ra, nhưng hầu như không có vật chất được thêm hay mất (vài thiên thạch, một ít khí thoát ra không gian).</li>
        <li><b>${M.KINDS[2].name}:</b> không gì đi qua. ${M.KINDS[2].eg[0].toUpperCase() + M.KINDS[2].eg.slice(1)}.</li>
      </ul>
      <p>Các hệ thống nằm trong các hệ thống: một cái ao trong một khu rừng trong một quần xã sinh vật trong sinh quyển. <b>Quy mô</b> được chọn (một chiếc lá, một cánh đồng, hành tinh) phụ thuộc vào câu hỏi được đặt ra.</p>
      <p>Trong hình, năng lượng màu đỏ và vật chất màu xanh lam. Trong hộp kín, vật chất đi vòng quanh mãi; trong hộp cô lập, năng lượng cũng vậy.</p>
    `,
    cam: { target: [ST.kinds, 2.2, 0], az: 0, el: 12, dist: 52 }, lit: 'closed', look: {}, scene: 'kinds',
    fig: "Hệ thống mở, đóng và cô lập",
  },
  {
    kicker: "1.2 · IB ESS", title: "Kho chứa và dòng chảy", sub: "sự chuyển giao và sự biến đổi",
    body: `
      <p class="lede">Một sơ đồ hệ thống vẽ các <b>kho chứa</b> (storage) dưới dạng các hộp và các <b>dòng chảy</b> dưới dạng các mũi tên, được ghi nhãn là đầu vào và đầu ra, với độ rộng mũi tên tỉ lệ với độ lớn của chúng khi dữ liệu cho phép.</p>
      <p>Có hai loại dòng chảy:</p>
      <ul>
        <li>Một <b>sự vận chuyển</b> (transfer) di chuyển vật chất hoặc năng lượng đến một nơi mới mà không làm nó thay đổi: một dòng sông mang nước, một động vật ăn cỏ ăn một cây (vật chất đi lên chuỗi).</li>
        <li>Một <b>sự biến đổi</b> (transformation) thay đổi trạng thái hoặc dạng của nó: bay hơi (lỏng thành khí), quang hợp (năng lượng ánh sáng thành năng lượng hóa học), phân hủy.</li>
      </ul>
      <p><b>Hình</b> (một cái hồ giả định, nghìn m³ mỗi ngày). Vào: sông ${L.river}, mưa ${L.rain} trung bình. Ra: dòng suối xả ${L.outflow}, bay hơi ${L.evap}. Đầu vào ${L.inputs} = đầu ra ${L.outputs}, nên qua một năm, kho chứa giữ ổn định khoảng ${k(L.V)}: một <b>cân bằng ở trạng thái dừng</b> (steady-state equilibrium). Mưa tăng giảm suốt năm, và lượng trữ dao động ${k(L.swing)} về hai phía của trung bình rồi quay lại.</p>
      <div class="eq">${tex(String.raw`\text{change in storage} = \text{inputs} - \text{outputs}`)}</div>
      <p><b>Một tháng khô.</b> Nếu mưa giảm xuống ${D.rain} trong ${D.days} ngày, dòng chảy ròng là ${L.river} + ${D.rain} − ${L.outputs} = ${f(D.net, 0)} mỗi ngày, và hồ mất ${k(-D.change)} nghìn m³.</p>
      <p><b>Thời gian lưu giữ</b> (residence time) là thời gian trung bình vật chất ở lại trong một kho chứa: ${k(L.V)} ÷ ${L.outputs} = ${f(L.residence, 0)} ngày đối với nước của hồ này.</p>
    `,
    cam: { target: [ST.flows, 3.4, 0], az: 10, el: 10, dist: 34 }, lit: 'evap', look: {}, scene: 'flows',
    fig: "Cân bằng nước của một cái hồ",
  },
  {
    kicker: "1.2 · IB ESS", title: "Phản hồi", sub: "âm và dương",
    body: `
      <p class="lede"><b>Phản hồi</b> (feedback) là khi một thay đổi trong hệ thống gây ra những hiệu ứng quay trở lại và tác động lên chính thay đổi đó.</p>
      <p><b>Phản hồi âm</b> chống lại thay đổi và đưa hệ thống trở về nơi nó đã ở: nó <b>ổn định hóa</b>. Một cặp thú săn mồi–con mồi: nhiều thỏ rừng hơn nuôi nhiều linh miêu hơn, chúng ăn nhiều thỏ hơn, nên số thỏ giảm trở lại. Thân nhiệt, được giữ bằng đổ mồ hôi và run rẩy, là một ví dụ khác.</p>
      <p><b>Phản hồi dương</b> khuếch đại thay đổi và đẩy hệ thống ra xa hơn: nó <b>làm mất ổn định</b>. Sự nóng lên làm tan băng biển; nước mở màu tối hấp thụ nhiều ánh sáng mặt trời hơn băng; điều đó làm nước nóng thêm và làm tan thêm băng. Lớp băng vĩnh cửu tan ra giải phóng mêtan là một ví dụ khác.</p>
      <p><b>Hình, bằng con số.</b> Một thay đổi ${Lo.d0} đi vòng quanh một vòng lặp ${Lo.n} lần. Khi mỗi lượt trả lại ${Lo.neg} lần thay đổi (phản hồi âm), nó co lại: ${ser(Lo.neg)}. Khi mỗi lượt trả lại ${Lo.pos} lần thay đổi (phản hồi dương), nó lớn lên: ${ser(Lo.pos)}.</p>
      <p>Quả bóng trong một cái bát lăn trở lại đáy: ổn định. Quả bóng trên đỉnh đồi, khi bị hích, lăn đi ngày càng nhanh: không ổn định. Các hệ thống thực thường có cả hai loại vòng lặp, và sự cân bằng của chúng quyết định điều gì xảy ra.</p>
    `,
    cam: { target: [ST.feedback, 2.0, 0], az: 0, el: 10, dist: 38 }, lit: 'hill', look: {}, scene: 'feedback',
    fig: "Phản hồi âm và phản hồi dương",
  },
  {
    kicker: "1.2 · IB ESS", title: "Trạng thái cân bằng và điểm bước ngoặt", sub: "các trạng thái ổn định, và sự chuyển từ trạng thái này sang trạng thái kia",
    body: `
      <p class="lede">Một <b>cân bằng</b> là xu hướng của một hệ thống giữ nguyên như nó đang có. Các hệ thống tự nhiên ở <b>cân bằng trạng thái dừng</b>: đầu vào và đầu ra tiếp tục chảy, và hệ thống dao động quanh một giá trị trung bình. Một <b>cân bằng tĩnh</b>, không có gì chảy (một hòn đá trên bàn), hiếm trong tự nhiên.</p>
      <p>Một cân bằng là <b>ổn định</b> nếu phản hồi âm đưa hệ thống trở lại sau một nhiễu loạn, <b>không ổn định</b> nếu không. Một số hệ thống có nhiều hơn một trạng thái ổn định.</p>
      <p>Một <b>điểm bùng phát</b> (tipping point) là một ngưỡng mà ở đó một thay đổi nhỏ thêm nữa lật hệ thống sang một trạng thái mới, thường do phản hồi dương thúc đẩy, và thường khó đảo ngược.</p>
      <p><b>Hình</b> (một mô hình, đơn vị tùy ý). Một cái hồ nông có thể trong, với các cây có rễ giữ bùn, hoặc đục, dày đặc tảo. Cảnh quan <i>V</i>(<i>x</i>) = <i>x</i><sup>4</sup>/4 − <i>x</i><sup>2</sup>/2 − <i>px</i> có một thung lũng cho mỗi trạng thái, và tải chất dinh dưỡng <i>p</i> làm nó nghiêng. Khi phốt pho tăng, thung lũng trong trở nên nông và biến mất ở tải ${r0(P.up)}: hồ chuyển sang đục. Giảm tải về chỗ cũ không đưa nó trở lại. Chỉ dưới ${r0(P.down)} thung lũng đục mới biến mất và hồ lật sang trong. Độ trễ đó là <b>hiện tượng trễ</b> (hysteresis).</p>
      <p>Các điểm bùng phát trong hệ thống Trái Đất gồm rừng mưa Amazon chuyển thành xavan, các rạn san hô chết dần, và tảng băng Greenland tan quá mức không thể phục hồi.</p>
    `,
    cam: { target: [ST.tip, 2.2, 0], az: 0, el: 8, dist: 34 }, lit: 'ball', look: {}, scene: 'tip',
    fig: "Một cái hồ có hai trạng thái ổn định",
  },
  {
    kicker: "1.2 · IB ESS", title: "Mô hình", sub: "những phiên bản đơn giản hóa của các hệ thống",
    body: `
      <p class="lede">Một <b>mô hình</b> là một phiên bản đơn giản hóa của một hệ thống, được dùng để hiểu nó và dự đoán nó sẽ thay đổi thế nào. Mô hình có thể là vật lí (một bể nước), sơ đồ (các hộp và mũi tên), toán học (các phương trình), hoặc mô phỏng máy tính (các mô hình khí hậu).</p>
      <p><b>Hình</b> (giả định). Hươu đến một hòn đảo không có kẻ săn mồi. Một <b>mô hình logistic</b> nói chúng tăng ${De.r} mỗi năm khi còn ít, chậm lại khi gần đến sức chứa ${De.K}:</p>
      <div class="eq">${tex(String.raw`N(t) = \frac{${De.K}}{1 + ${(De.K - De.N0) / De.N0}\,e^{-${De.r}t}}`)}</div>
      <p>Xuất phát từ ${De.N0}, nó dự đoán ${r0(De.t6)} con hươu sau 6 năm và đạt một nửa sức chứa vào năm ${f(De.half, 1)}. Các số đếm hằng năm (màu xanh lam) tản quanh đường cong: một mùa đông khắc nghiệt, một lần đếm sót.</p>
      <p><b>Điểm mạnh:</b> mô hình làm các hệ thống phức tạp dễ nắm bắt hơn, cho phép ta thử “điều gì sẽ xảy ra nếu” mà không làm hại hệ thống thực, và dự đoán tương lai. <b>Hạn chế:</b> chúng bỏ sót một số thứ, dựa trên các giả định, và chỉ tốt bằng dữ liệu của chúng; các mô hình khác nhau có thể cho các đáp án khác nhau, và không mô hình nào là chính hệ thống. Các mô hình được đánh giá bằng mức khớp với quan sát, và được cải thiện khi chúng không khớp.</p>
    `,
    cam: { target: [ST.models - 1.4, 3.2, 0], az: 0, el: 6, dist: 40 }, lit: 'deermodel', look: {}, scene: 'models',
    fig: "Một mô hình và dữ liệu của nó",
  },
  {
    kicker: "1.3 · IB ESS", title: "Tính bền vững", sub: "vốn tự nhiên và thu nhập tự nhiên",
    body: `
      <p class="lede"><b>Tính bền vững</b> là việc sử dụng tài nguyên theo cách cho phép chúng được tái tạo, để hệ thống tiếp tục sản xuất ra chúng. <b>Phát triển bền vững</b> đáp ứng nhu cầu của hiện tại mà không làm tổn hại khả năng của các thế hệ tương lai trong việc đáp ứng nhu cầu của chính họ (Báo cáo Brundtland, 1987).</p>
      <p><b>Vốn tự nhiên</b> là kho tài nguyên thiên nhiên có thể tạo ra hàng hóa và dịch vụ: một khu rừng, một quần thể cá, đất màu mỡ, một tầng ngậm nước. <b>Thu nhập tự nhiên</b> là sản lượng nó cho: lượng gỗ mới trong năm, số cá sinh ra, lượng nước được bổ sung. Sống bền vững nghĩa là sống bằng thu nhập, không bao giờ bằng vốn.</p>
      <p><b>Hình</b> (giả định). Một khu rừng chứa ${k(Fo.S0)} m³ gỗ và tăng trưởng ${Fo.g * 100}% mỗi năm: một thu nhập tự nhiên ${k(Fo.income)} m³. Khai thác ${Fo.low} m³ mỗi năm lấy đúng thu nhập, và trữ lượng giữ ở ${k(Fo.S0)}. Khai thác ${Fo.high} m³ mỗi năm ăn vào vốn; tăng trưởng giảm khi trữ lượng co lại, và sau ${Fo.years} năm còn lại ${k(Fo.end)} m³, những gốc cây đỏ.</p>
      <div class="eq">${tex(String.raw`S_{n+1} = 1.03\,S_n - h`)}</div>
      <p>Vốn tự nhiên cũng cho các <b>dịch vụ hệ sinh thái</b> không được thu hoạch: kiểm soát lũ, thụ phấn, nước sạch, điều hòa khí hậu. Một số vốn tái tạo nhanh (cây trồng), một số chậm (đất), và một số hoàn toàn không trong thang thời gian của con người (nhiên liệu hóa thạch, khoáng sản).</p>
    `,
    cam: { target: [ST.capital, 0.8, 0], az: 0, el: 30, dist: 36 }, lit: 'over', look: {}, scene: 'capital',
    fig: "Vốn tự nhiên và thu nhập tự nhiên",
  },
  {
    kicker: "1.3 · IB ESS", title: "Ba trụ cột và các SDG", sub: "môi trường, xã hội và kinh tế",
    body: `
      <p class="lede">Tính bền vững có ba <b>trụ cột</b>, và cả ba đều phải đứng vững:</p>
      <ul>
        ${M.PILLARS.map(([n, d]) => `<li><b>${n[0].toUpperCase() + n.slice(1)}:</b> ${d}.</li>`).join('')}
      </ul>
      <p>Một dự án kiếm được tiền nhưng phá hủy một vùng đất ngập nước, hoặc bảo vệ một khu rừng bằng cách đuổi những người sống trong đó, thì không bền vững. Trong hình, khi trụ cột môi trường yếu đi, cả mái nhà nghiêng.</p>
      <p><b>Các Mục tiêu Phát triển Bền vững</b> (SDG) của Liên Hợp Quốc là ${M.SDGS.length} mục tiêu với 169 chỉ tiêu, được mọi quốc gia thành viên đồng ý năm 2015 cho năm 2030. Chúng nối các trụ cột lại: chấm dứt nghèo đói và đói ăn (mục tiêu 1 và 2), sức khỏe và giáo dục, nước sạch (6), năng lượng sạch (7), các thành phố bền vững (11), tiêu dùng có trách nhiệm (12), hành động vì khí hậu (13), sự sống dưới nước (14) và trên cạn (15).</p>
      <p>Các mục tiêu hữu ích để đặt ra các chỉ tiêu chung và đo tiến độ. Các nhà phê bình lưu ý rằng một số mục tiêu xung đột (tăng trưởng, mục tiêu 8, so với hành động vì khí hậu, mục tiêu 13), rằng chúng không có tính ràng buộc, và rằng tiến độ đến năm 2025 chậm xa so với kế hoạch ở hầu hết các chỉ tiêu.</p>
    `,
    cam: { target: [ST.pillars, 1.6, 0], az: 0, el: 10, dist: 30 }, lit: 'penv', look: {}, scene: 'pillars',
    fig: "Ba trụ cột và mười bảy mục tiêu",
  },
  {
    kicker: "1.3 · IB ESS", title: "Dấu chân và sức tải sinh học", sub: "những gì ta dùng so với những gì tái tạo được",
    body: `
      <p class="lede"><b>Dấu chân sinh thái</b> là diện tích đất và nước có năng suất sinh học cần thiết để cung cấp các tài nguyên mà một quần thể sử dụng và hấp thụ các chất thải của nó, tính bằng <b>hecta toàn cầu</b> (gha): các hecta có năng suất trung bình của thế giới. <b>Sức tải sinh học</b> (biocapacity) là diện tích thực sự có sẵn để cung cấp chúng.</p>
      <p>Nếu dấu chân lớn hơn sức tải sinh học, quần thể đang có một <b>thâm hụt sinh thái</b>: nó nhập khẩu tài nguyên, hoặc dùng cạn vốn tự nhiên của mình, hoặc xả carbon dioxide vào khí quyển.</p>
      <p><b>Hình</b> (một quốc gia giả định ${La.pop} triệu dân). Dấu chân mỗi người là ${La.parts.map(([n, v]) => `${n} ${f(v, 1)}`).join(', ')}: tổng ${f(La.per, 1)} gha. Sức tải sinh học là ${f(La.bio, 1)} gha mỗi người.</p>
      <div class="eq">${tex(String.raw`\text{deficit} = ${f(La.per, 1)} - ${f(La.bio, 1)} = ${f(La.deficit, 1)}\ \text{gha a person}`)}</div>
      <p>Với cả nước, ${f(La.deficit, 1)} × ${La.pop} triệu = ${k(La.total)} triệu gha. Sức tải sinh học của thế giới là khoảng ${W.bio} gha mỗi người, nên nếu mọi người sống như vậy, chúng ta sẽ cần ${f(La.per, 1)} ÷ ${W.bio} = ${f(La.earths, 2)} Trái Đất. Nhân loại nói chung dùng khoảng ${W.per} gha mỗi người: ${f(W.earths, 1)} Trái Đất (Global Footprint Network).</p>
      <p>Dấu chân carbon, khu rừng cần có để hấp thụ CO<sub>2</sub> của chúng ta, là phần lớn nhất ở hầu hết các nước giàu. Các dấu chân dễ nắm bắt, nhưng chúng bỏ sót một số tác động (ô nhiễm độc hại, sử dụng nước) và dựa trên nhiều ước lượng.</p>
    `,
    cam: { target: [ST.footprint, 2.4, 0], az: 0, el: 8, dist: 34 }, lit: 'foot', look: {}, scene: 'footprint',
    fig: "Dấu chân sinh thái so với sức chứa sinh học",
  },
  {
    kicker: "1.3 · IB ESS", title: "Các ranh giới hành tinh", sub: "một không gian hoạt động an toàn cho nhân loại",
    body: `
      <p class="lede">Mô hình <b>các giới hạn hành tinh</b> (Rockström và cộng sự, 2009, được Richardson và cộng sự cập nhật, 2023) nêu tên chín quá trình của hệ thống Trái Đất và, cho mỗi quá trình, một giới hạn mà vượt qua nó thì nguy cơ thay đổi lớn, đột ngột hoặc không thể đảo ngược tăng mạnh.</p>
      <p>Bên trong các giới hạn là một <b>không gian hoạt động an toàn</b>: Trái Đất như nó đã có suốt thế Holocene, 10,000 năm ổn định trong đó nông nghiệp và các thành phố phát triển.</p>
      <p>Chín giới hạn: ${M.BOUNDS.map(([n]) => n.toLowerCase()).join('; ')}.</p>
      <p>Đánh giá năm 2023 thấy ${M.CROSSED} trong chín giới hạn đã bị vượt qua (màu đỏ trong hình): biến đổi khí hậu, tính toàn vẹn của sinh quyển, thay đổi hệ thống đất, thay đổi nước ngọt, các dòng sinh địa hóa của nitơ và phốt pho, và các thực thể mới (hóa chất tổng hợp và nhựa). Axit hóa đại dương gần chạm giới hạn của nó, và một bản cập nhật năm 2025 cho rằng nó cũng đã bị vượt qua. Tầng ozone đang phục hồi trong giới hạn của nó nhờ Nghị định thư Montreal.</p>
      <p><b>Điểm mạnh:</b> nó đặt ra các giới hạn toàn cầu, dựa trên khoa học và cho thấy các quá trình tương tác thế nào. <b>Hạn chế:</b> một số giới hạn khó đo, chúng là các giá trị trung bình toàn cầu che giấu tác hại theo vùng, và chúng không nói gì về việc không gian an toàn được chia sẻ công bằng đến đâu, điều mà trang sau bổ sung.</p>
    `,
    cam: { target: [ST.bounds, 4.2, 0], az: 0, el: 4, dist: 40 }, lit: 'bounds', look: {}, scene: 'bounds',
    fig: "Chín ranh giới hành tinh",
  },
  {
    kicker: "1.3 · IB ESS", title: "Kinh tế học bánh vòng", sub: "một không gian an toàn và công bằng",
    body: `
      <p class="lede"><b>Kinh tế học chiếc bánh vòng</b> (Kate Raworth, 2017) vẽ mục tiêu của một nền kinh tế thành một chiếc vòng. Mép trong là một <b>nền tảng xã hội</b>: ${M.SOCIAL.length} điều thiết yếu mà không ai nên thiếu. Mép ngoài là một <b>trần sinh thái</b>: ${M.ECOLOGICAL.length} giới hạn hành tinh.</p>
      <p>Giữa chúng là <b>không gian an toàn và công bằng cho nhân loại</b>. Rơi vào trong nền tảng là <b>thiếu hụt</b> (màu xanh lam trong hình): những người không có đủ thức ăn, nước, năng lượng, giáo dục hay tiếng nói chính trị. Đẩy vượt qua trần là <b>vượt quá</b> (màu đỏ): biến đổi khí hậu, mất đa dạng sinh học, tải lượng nitơ và phốt pho.</p>
      <p>Hôm nay nhân loại ở trong cả hai cùng lúc: hàng tỉ người thiếu các nhu cầu cơ bản, và một vài giới hạn đã bị vượt qua. Mô hình đòi hỏi một nền kinh tế <b>tái tạo</b> (làm việc với các chu trình tự nhiên, như một nền kinh tế tuần hoàn) và <b>phân phối</b> (chia sẻ giá trị công bằng), thay vì một nền kinh tế cần tăng trưởng vô tận.</p>
      <p>Các thành phố, trong đó có Amsterdam năm 2020, đã dùng chiếc bánh vòng để đặt chính sách địa phương. Các nhà phê bình nói nó mô tả một mục tiêu mà không có kế hoạch đầy đủ để đạt tới, và một số chiều khó đo.</p>
    `,
    cam: { target: [ST.doughnut, 4.4, 0], az: 0, el: 4, dist: 30 }, lit: 'short', look: {}, scene: 'doughnut',
    fig: "Không gian an toàn và công bằng",
  },
];

const EV = Object.fromEntries(M.EVS.map(e => [e.key, { text: `${e.name}: ${e.view}.`, facts: () => [["trên phổ", M.bandAt(e.pos)]] }]));
const KD = Object.fromEntries(M.KINDS.map(x => [x.key, { text: `${x.name}: ${x.energy ? 'energy' : "không có năng lượng"} và ${x.matter ? 'matter' : "không có vật chất"} vượt qua giới hạn.`, facts: () => [['examples', x.eg]] }]));
export const PLATES = {
  // 1.1
  spectrum: { text: "Các hệ giá trị môi trường nằm dọc một phổ, từ lấy sinh thái làm trung tâm đến lấy công nghệ làm trung tâm.", facts: () => M.BANDS.map(([n, a, b]) => [n, `${r0(a * 100)}–${r0(b * 100)}% quãng đường`]) },
  ...EV,
  pointer: { text: "EVS của một người, được định hình bởi văn hóa, tôn giáo, giáo dục, truyền thông và kinh nghiệm. Nó có thể thay đổi trong một đời người.", facts: s => { const p = M.evsAt(M.U(s, 'evs')); return [['position', `${r0(p * 100)}% về phía lấy công nghệ làm trung tâm`], ['closest', M.nearestEvs(p).name]]; } },
  // 1.2
  ...KD,
  lake: { text: "Cái hồ: một kho chứa nước.", facts: s => [["đang cất giữ", `${k(M.storeAt(M.U(s, 'flows')))} nghìn m³`], ["thời gian lưu", `${f(L.residence, 0)} days`]] },
  river: { text: "Dòng sông: một sự vận chuyển. Nước đi vào hồ mà không đổi trạng thái.", facts: () => [['flow', `${L.river} nghìn m³ mỗi ngày`]] },
  outflow: { text: "Dòng chảy thoát ra: một sự chuyển giao ra ngoài.", facts: () => [['flow', `${L.outflow} nghìn m³ mỗi ngày`]] },
  rain: { text: "Mưa: một đầu vào tăng giảm theo mùa.", facts: s => [['now', `${f(M.rainAt(M.U(s, 'flows')), 1)} nghìn m³ mỗi ngày`], ['mean', `${L.rain}`]] },
  evap: { text: "Bay hơi: một sự biến đổi. Nước lỏng thành hơi, mang theo năng lượng.", facts: () => [['flow', `${L.evap} nghìn m³ mỗi ngày`]] },
  bowl: { text: "Phản hồi âm: mỗi lượt đi vòng quanh vòng lặp đảo ngược và thu nhỏ thay đổi.", facts: s => [["độ khuếch đại vòng lặp", `${Lo.neg}`], ["thay đổi hiện tại", `${+(Lo.d0 * Lo.neg ** M.loopAt(M.U(s, 'feedback'))).toFixed(2)}`]] },
  hill: { text: "Phản hồi dương: mỗi lượt đi vòng quanh vòng lặp cộng thêm vào thay đổi.", facts: s => [["độ khuếch đại vòng lặp", `${Lo.pos}`], ["thay đổi hiện tại", `${+(Lo.d0 * Lo.pos ** M.loopAt(M.U(s, 'feedback'))).toFixed(2)}`]] },
  landscape: { text: "Cảnh quan ổn định. Mỗi thung lũng là một trạng thái ổn định; tải chất dinh dưỡng làm mặt đất nghiêng.", facts: s => [['load', r0(M.loadOf(M.pAt(M.U(s, 'tip'))))]] },
  ball: { text: "Trạng thái của hồ: nó nằm ở đáy thung lũng nào mà nó đang ở.", facts: s => [['state', M.ballAt(M.U(s, 'tip')).turbid ? 'turbid' : 'clear']] },
  pond: { text: "Cái hồ: trong với các cây có rễ, hoặc đục với tảo.", facts: s => [['state', M.ballAt(M.U(s, 'tip')).turbid ? 'turbid' : 'clear']] },
  load: { text: "Tải chất dinh dưỡng, với hai điểm bùng phát.", facts: () => [["chuyển sang đục", `above ${r0(P.up)}`], ["chuyển trở lại trong", `below ${r0(P.down)}`]] },
  deermodel: { text: "Mô hình logistic: tăng nhanh khi còn ít, chậm lại về phía sức chứa.", facts: s => { const t = M.yearAt(M.U(s, 'models')); return [['year', f(t, 1)], ['model', `${r0(M.logistic(t))} deer`]]; } },
  counts: { text: "Các số đếm hằng năm. Chúng tản quanh mô hình, như dữ liệu thực.", facts: () => [['counts', `${M.COUNTS.length}`]] },
  boxmodel: { text: "Cùng hệ thống đó dưới dạng sơ đồ: một kho chứa, một đầu vào, một đầu ra.", facts: () => [['storage', 'deer'], ['input', 'births'], ['output', 'deaths']] },
  // 1.3
  kept: { text: "Lượng khai thác bằng thu nhập tự nhiên: vốn không bị đụng đến.", facts: () => [['harvest', `${Fo.low} m³ mỗi năm`], ['income', `${k(Fo.income)} m³ mỗi năm`]] },
  over: { text: "Lượng khai thác vượt thu nhập: chính vốn bị tiêu đi.", facts: s => [['harvest', `${Fo.high} m³ mỗi năm`], ['stock', `${k(M.stockAt(Fo.high, M.forestYear(M.U(s, 'capital'))))} m³`]] },
  penv: { text: `Trụ cột môi trường: ${M.PILLARS[0][1]}.`, facts: s => [['strength', `${r0(100 * M.pillarAt(M.U(s, 'pillars')))}%`]] },
  psoc: { text: `Trụ cột xã hội: ${M.PILLARS[1][1]}.`, facts: () => [] },
  pecon: { text: `Trụ cột kinh tế: ${M.PILLARS[2][1]}.`, facts: () => [] },
  roof: { text: "Tính bền vững dựa trên cả ba trụ cột.", facts: () => [] },
  sdgs: { text: "17 Mục tiêu Phát triển Bền vững, được đồng ý năm 2015 cho năm 2030.", facts: s => { const i = M.sdgAt(M.U(s, 'pillars')); return [['goal', `${i + 1}: ${M.SDGS[i]}`]]; } },
  foot: { text: "Dấu chân sinh thái mỗi người, theo thành phần.", facts: () => [...La.parts.map(([n, v]) => [n, `${f(v, 1)} gha`]), ['total', `${f(La.per, 1)} gha`]] },
  biocap: { text: "Sức tải sinh học mỗi người: những gì đất và nước của quốc gia có thể tái tạo.", facts: () => [['biocapacity', `${f(La.bio, 1)} gha`], ['deficit', `${f(La.deficit, 1)} gha`]] },
  earths: { text: "Mọi người sẽ cần bao nhiêu Trái Đất với dấu chân này.", facts: () => [["quốc gia này", f(La.earths, 2)], ["thế giới ngày nay", f(W.earths, 1)]] },
  bounds: { text: "Chín giới hạn hành tinh, vẽ mang tính sơ đồ; các giới hạn màu đỏ đã bị vượt qua.", facts: s => { const [n, v] = M.BOUNDS[M.boundAt(M.U(s, 'bounds'))]; return [['now', n], ['status', v > 1 ? 'crossed' : 'within']]; } },
  safe: { text: "Không gian hoạt động an toàn: bên trong mọi giới hạn.", facts: () => [['crossed', `${M.CROSSED} of ${M.BOUNDS.length}`]] },
  space: { text: "Không gian an toàn và công bằng: giữa nền tảng xã hội và trần sinh thái.", facts: () => [] },
  foundation: { text: "Nền tảng xã hội: những điều thiết yếu mà mọi người cần.", facts: () => [['dimensions', `${M.SOCIAL.length}`]] },
  ceiling: { text: "Trần sinh thái: các giới hạn hành tinh.", facts: () => [['dimensions', `${M.ECOLOGICAL.length}`]] },
  short: { text: "Thiếu hụt: nhu cầu chưa được đáp ứng cho mọi người.", facts: () => [['examples', "lương thực, nước, năng lượng, tiếng nói chính trị"]] },
  overshoot: { text: "Vượt ngưỡng: các giới hạn đã bị vượt qua.", facts: () => [['examples', "biến đổi khí hậu, mất đa dạng sinh học, nitơ và phốt pho"]] },
};
