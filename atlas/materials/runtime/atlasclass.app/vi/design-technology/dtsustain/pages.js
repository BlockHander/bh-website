// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, O = M.OBS, K = M.KET, C = M.CAN, F = M.FLOW, D = M.DIS, Fz = M.FAST, L = M.LCA, E = M.ECO;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Chương 4", title: "Thiết kế bền vững", sub: "trách nhiệm, kinh tế tuần hoàn và vòng đời",
    body: `
      <p class="lede">Mỗi sản phẩm có một vòng đời: vật liệu của nó được đào lên hoặc trồng, nó được chế tạo, vận chuyển, sử dụng, và cuối cùng bị vứt đi, tái sử dụng hoặc tái chế. Hầu hết những gì xảy ra ở mỗi giai đoạn đã được định ra trên bàn vẽ.</p>
      <p>Chương này bắt đầu với <b>trách nhiệm của nhà thiết kế</b>: với người dùng, với những người làm ra sản phẩm, và với hành tinh, bao gồm một sản phẩm được dự định dùng bao lâu và liệu nó có thể sửa chữa được không. Sau đó là các chiến lược của <b>thiết kế bền vững</b> và <b>kinh tế tuần hoàn</b>, nhằm giữ các sản phẩm và vật liệu được sử dụng thay vì bị chôn ở bãi rác.</p>
      <p>Cuối cùng là các công cụ để đánh giá một thiết kế: <b>phân tích sản phẩm</b> theo các tiêu chí, với người dùng thật, và, ở HL, <b>đánh giá vòng đời</b>, cộng các tác động của một sản phẩm từ cái nôi đến nấm mồ. Một sản phẩm xuyên suốt các trang đó: một chai nước uống.</p>
    `,
    cam: { target: [ST.life, 0.5, 0], az: 0, el: 34, dist: 62 }, lit: 'bottle', look: {}, scene: 'life',
    fig: "Vòng đời của một chai",
  },
  {
    kicker: "C1.1 · IB Công nghệ thiết kế", title: "Trách nhiệm của nhà thiết kế", sub: "đạo đức và sự lỗi thời có kế hoạch",
    body: `
      <p class="lede">Các quyết định của một nhà thiết kế vươn xa hơn sản phẩm rất nhiều: đến những người dùng nó, những người làm ra nó, và môi trường nơi nó được làm ra và nơi nó kết thúc.</p>
      <p><b>Thiết kế có đạo đức</b> nghĩa là các sản phẩm an toàn và trung thực về những gì chúng làm; bao gồm những người có khả năng, độ tuổi và nền văn hóa khác nhau; được làm ra mà không bóc lột người lao động; và tôn trọng quyền riêng tư và dữ liệu của người dùng. Các nhà thiết kế cũng lựa chọn có thiết kế hay không: một số bản yêu cầu nên bị thách thức.</p>
      <p><b>Lỗi thời có kế hoạch</b> là thiết kế một sản phẩm có tuổi thọ hữu ích hạn chế, để nó được thay sớm hơn. Nó có nhiều hình thức:</p>
      ${tbl(['kind', "cách nó kết thúc vòng đời của một sản phẩm"], [["<b>chức năng</b>", "các bộ phận mòn sớm, pin không thể thay thế"], ["<b>công nghệ</b>", "các bản cập nhật phần mềm bị dừng, các tiêu chuẩn mới mà sản phẩm cũ không đáp ứng được"], ["<b>cảm nhận</b> (kiểu dáng)", "thời trang và tiếp thị làm một sản phẩm còn dùng tốt có cảm giác lỗi thời"]])}
      <p>Nó bán được nhiều sản phẩm hơn, nhưng mỗi sản phẩm mang theo tác động của việc làm ra nó. Trong hình, qua ${O.years} năm, một chiếc điện thoại được thiết kế để dùng ${O.short} năm được mua ${O.nShort} lần và một chiếc được thiết kế để dùng ${O.long} năm được mua ${O.nLong} lần. Với khoảng ${O.co2} kg CO₂e để làm ra mỗi chiếc (giả định), đó là ${O.cShort} kg so với ${O.cLong} kg: một nửa lượng phát thải từ việc làm điện thoại, cho cùng một mức sử dụng.</p>
    `,
    cam: { target: [ST.obsolete + 1.8, 1.0, 0], az: 0, el: 6, dist: 48 }, lit: 'short', look: {}, scene: 'obsolete',
    fig: "Hai chiếc điện thoại trong mười năm",
  },
  {
    kicker: "C1.1 · IB Công nghệ thiết kế", title: "Quyền được sửa chữa", sub: "những sản phẩm được thiết kế để sửa được",
    body: `
      <p class="lede"><b>Quyền sửa chữa</b> là ý tưởng rằng chủ sở hữu, và các thợ sửa độc lập, nên có thể sửa các sản phẩm họ mua, với quyền tiếp cận linh kiện, dụng cụ và thông tin.</p>
      <p>Luật pháp ở EU và ở một số bang của Mỹ hiện yêu cầu một số nhà sản xuất cung cấp linh kiện thay thế và sách hướng dẫn sửa chữa trong một số năm. Từ năm 2021, Pháp yêu cầu nhiều sản phẩm điện tử hiển thị một <b>chỉ số khả năng sửa chữa</b> trên 10, được xây dựng từ các tiêu chí như sau, mỗi tiêu chí được chấm trên 10:</p>
      ${tbl(['criterion', "điện thoại A", "điện thoại B"], M.RCRIT.map((c, i) => [c, M.RSCORE.A[i], M.RSCORE.B[i]]).concat([["<b>chỉ số</b> (trung bình)", `<b>${f(M.RIX.A, 1)}</b>`, `<b>${f(M.RIX.B, 1)}</b>`]]))}
      <div class="eq">${tex(String.raw`\text{A: } \frac{${M.RSCORE.A.join('+')}}{${M.RCRIT.length}} = ${f(M.RIX.A, 1)} \qquad \text{B: } \frac{${M.RSCORE.B.join('+')}}{${M.RCRIT.length}} = ${f(M.RIX.B, 1)}`)}</div>
      <p>(Các điện thoại và điểm số là giả định; chỉ số thật có đặt trọng số cho các tiêu chí và tiêu chí phụ của nó.) Trong hình, điện thoại A rời ra bằng bốn vít tiêu chuẩn: có thể thay pin và màn hình trong vài phút. Màn hình và pin của điện thoại B được dán keo; cạy nó ra có nguy cơ làm vỡ màn hình. Thiết kế để sửa chữa nghĩa là dùng các chi tiết cố định tiêu chuẩn thay vì keo dán, các bộ phận dạng mô-đun, linh kiện thay thế được bán, và sách hướng dẫn được công bố.</p>
    `,
    cam: { target: [ST.repair, 1.4, 0], az: 0, el: 30, dist: 44 }, lit: 'phoneA', look: {}, scene: 'repair',
    fig: "Một chiếc điện thoại bắt vít và một chiếc dán keo",
  },
  {
    kicker: "C2.1 · IB Công nghệ thiết kế", title: "Thiết kế vì tính bền vững", sub: "ba trụ cột",
    body: `
      <p class="lede"><b>Phát triển bền vững</b> đáp ứng nhu cầu của hiện tại mà không làm tổn hại khả năng đáp ứng nhu cầu của các thế hệ tương lai. Một sản phẩm bền vững làm điều này theo ba cách cùng lúc.</p>
      ${tbl(['pillar', "một nhà thiết kế hỏi"], [["<b>môi trường</b>", "Nó dùng bao nhiêu vật liệu và năng lượng? Nó thải ra gì? Cuối cùng nó trở thành gì?"], ["<b>xã hội</b>", "Nó có an toàn và công bằng với những người làm ra, dùng và thải bỏ nó không? Nó có phục vụ nhu cầu của họ không?"], ["<b>kinh tế</b>", "Nó có thể được làm ra và bán với một mức giá giúp doanh nghiệp và người lao động của nó duy trì được không?"]])}
      <p>Một sản phẩm chỉ thỏa mãn một hoặc hai trụ cột thì không bền vững: một sản phẩm rẻ, tái chế được nhưng do công nhân bị bóc lột làm ra thì không đạt phép thử xã hội; một sản phẩm có đạo đức, tác động thấp mà không ai mua nổi thì không đạt phép thử kinh tế. Hình trượt ba vòng lại với nhau; tính bền vững nằm ở nơi chúng chồng lên nhau. Các doanh nghiệp báo cáo về cả ba nói đến <b>ba kết quả cuối cùng</b> (triple bottom line): con người, hành tinh, lợi nhuận.</p>
      <p><b>Thiết kế sinh thái</b> (eco-design) biến trụ cột môi trường thành các chiến lược áp dụng ở mọi giai đoạn của vòng đời: chọn vật liệu có tác động thấp, dùng ít vật liệu hơn, làm cho sản xuất hiệu quả, giảm bao bì và vận chuyển, giảm năng lượng và vật tư tiêu hao khi sử dụng, làm sản phẩm bền lâu, và lập kế hoạch cho giai đoạn cuối đời của nó.</p>
    `,
    cam: { target: [ST.pillars, 2.2, 0], az: 0, el: 0, dist: 46 }, lit: 'core', look: {}, scene: 'pillars',
    fig: "Môi trường, xã hội, kinh tế",
  },
  {
    kicker: "C2.1 · IB Công nghệ thiết kế", title: "Ít vật liệu hơn, tuổi thọ dài hơn, ít năng lượng hơn", sub: "phi vật chất hóa, độ bền, năng lượng khi sử dụng",
    body: `
      <p class="lede"><b>Phi vật chất hóa</b> (dematerialization) mang lại cùng một chức năng với ít vật liệu hơn. Một lon nhôm đựng nước uống nặng khoảng ${f(C.m0, 1)} g vào đầu những năm 1970 (khoảng ${C.then} lon mỗi pound) nay nặng khoảng ${f(C.m1, 1)} g (khoảng ${C.now} lon mỗi pound): ít hơn ${r0(C.cut)}% kim loại cho cùng một loại đồ uống. Đi xa hơn, một sản phẩm trở thành một dịch vụ: nhạc phát trực tuyến thay vì đĩa, một chiếc xe dùng chung thay vì sở hữu.</p>
      <p><b>Độ bền</b> trải tác động của việc làm ra một sản phẩm ra nhiều năm sử dụng hơn. Một sản phẩm bền gấp đôi thì giảm một nửa tác động của việc làm ra nó mỗi năm.</p>
      <p>Với các sản phẩm dùng năng lượng, giai đoạn <b>sử dụng</b> thường quan trọng nhất. Một ấm đun nước ${K.P / 1000} kW làm nóng nước từ ${K.t0} °C lên ${K.t1} °C:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}Q_\text{full} &= mc\Delta T = ${K.full}\times${K.c}\times${K.dT} = ${r0(K.Qfull / 1000)}\ \text{kJ}\\ Q_\text{mug} &= ${K.cup}\times${K.c}\times${K.dT} = ${r0(K.Qcup / 1000)}\ \text{kJ}\end{aligned}`)}</div>
      <p>Chỉ đun lượng nước cần thiết tiết kiệm ${f(K.save, 3)} kWh mỗi lần; với ${K.boils} lần đun mỗi ngày, đó là khoảng ${r0(K.year)} kWh mỗi năm từ một chiếc ấm. Trong hình, lượng nước một cốc sôi trong ${r0(K.tCup)} s, ấm đầy trong ${r0(K.tFull)} s. Thiết kế có thể điều chỉnh thói quen: một vạch đo nước rõ ràng, một vạch tối thiểu cho một cốc, một ấm chỉ đun lượng nước được rót ra.</p>
    `,
    cam: { target: [ST.energy - 1.5, 2.6, 0], az: 0, el: 10, dist: 52 }, lit: 'ebars', look: {}, scene: 'energy',
    fig: "Một ấm đầy nước và lượng đủ cho một cốc",
  },
  {
    kicker: "C2.2 · IB Công nghệ thiết kế", title: "Kinh tế tuần hoàn", sub: "tuyến tính và tuần hoàn",
    body: `
      <p class="lede">Hầu hết các sản phẩm theo một <b>nền kinh tế tuyến tính</b>: lấy vật liệu, làm ra sản phẩm, dùng nó, thải bỏ nó. Mỗi sản phẩm mới cần vật liệu mới, và sản phẩm cũ trở thành rác.</p>
      <p>Một <b>nền kinh tế tuần hoàn</b> thiết kế để loại bỏ rác. Ba nguyên tắc của nó, theo Quỹ Ellen MacArthur, là loại bỏ rác thải và ô nhiễm, lưu chuyển sản phẩm và vật liệu ở giá trị cao nhất của chúng, và tái tạo các hệ thống tự nhiên.</p>
      <p>Trong hình, ${F.n} sản phẩm được làm lần lượt. Trong đường thẳng, mỗi sản phẩm lấy một lượng vật liệu mới và kết thúc ở bãi chôn lấp: tổng cộng ${F.n} lượng. Trong vòng lặp, ${r0(F.r * 100)}% mỗi sản phẩm được thu hồi và làm thành sản phẩm kế tiếp:</p>
      <div class="eq">${tex(String.raw`\text{new material} = 1 + (${F.n} - 1)(1 - ${F.r}) = ${f(F.virgin, 2)}\ \text{loads}`)}</div>
      <p>bằng một phần ba con số của đường thẳng, với ${f(F.n - F.virgin, 2)} lượng được giữ khỏi bãi chôn lấp. Việc thu hồi thực tế không bao giờ trọn vẹn: vật liệu bị mất, xuống cấp hoặc nhiễm bẩn, nên một nền kinh tế tuần hoàn cũng cần các sản phẩm dùng ít hơn ngay từ đầu và bền lâu hơn.</p>
    `,
    cam: { target: [ST.flow + 0.5, 1.4, 0], az: 0, el: 6, dist: 54 }, lit: 'circular', look: {}, scene: 'flow',
    fig: "Tuyến tính và tuần hoàn",
  },
  {
    kicker: "C2.2 · IB Công nghệ thiết kế", title: "Sơ đồ con bướm", sub: "các chu trình kĩ thuật và sinh học",
    body: `
      <p class="lede"><b>Sơ đồ con bướm</b> của Quỹ Ellen MacArthur vẽ cách vật liệu lưu chuyển trong một nền kinh tế tuần hoàn. Dọc ở giữa là chuỗi giá trị, từ vật liệu đến chi tiết, sản phẩm, dịch vụ và người dùng. Các vòng lặp ở hai bên là đôi cánh của nó.</p>
      <p><b>Chu trình kĩ thuật</b> dành cho các vật liệu không bị tiêu hao hết: kim loại, nhựa, đồ điện tử. Các vòng lặp của nó, từ trong ra ngoài:</p>
      ${tbl(['loop', "điều gì xảy ra"], [["<b>bảo dưỡng, sửa chữa</b>", "người dùng giữ cho sản phẩm tiếp tục hoạt động"], ["<b>tái sử dụng, phân phối lại</b>", "nó được chuyển cho người dùng khác nguyên trạng"], ["<b>tân trang, chế tạo lại</b>", "nó được phục hồi, hoặc được dựng lại từ các bộ phận đã dùng cho đến như mới"], ["<b>tái chế</b>", "nó được phân rã thành các vật liệu của nó"]])}
      <p>Vòng trong cùng giữ được nhiều giá trị nhất: sửa chữa một sản phẩm tiết kiệm toàn bộ năng lượng và lao động trong các chi tiết của nó, trong khi tái chế chỉ tiết kiệm vật liệu, với cái giá là phải xử lí lại nó. Vì vậy các nhà thiết kế nhắm tới vòng lặp sát nhất có thể.</p>
      <p><b>Chu trình sinh học</b> dành cho các vật liệu bị tiêu thụ, như thực phẩm, bông và gỗ. Chúng <b>chảy tầng</b> qua các cách sử dụng có giá trị giảm dần (gỗ thành ván dăm rồi nhiên liệu), được chiết xuất hóa chất sinh học, và trở về đất nhờ ủ phân hoặc phân hủy kị khí, cũng tạo ra khí sinh học. Các sản phẩm pha trộn cả hai, như vải pha bông–polyester, không thuộc chu trình nào.</p>
    `,
    cam: { target: [ST.butterfly, 1.5, 0], az: 0, el: 4, dist: 52 }, lit: 'inner', look: {}, scene: 'butterfly',
    fig: "Các vòng kĩ thuật và sinh học",
  },
  {
    kicker: "C2.2 · IB Công nghệ thiết kế", title: "Thiết kế để tháo rời", sub: "và tái sản xuất",
    body: `
      <p class="lede"><b>Thiết kế để tháo rời</b> làm cho một sản phẩm tháo ra nhanh, để nó có thể được sửa chữa, nâng cấp, chế tạo lại hoặc phân loại thành các vật liệu thuần để tái chế.</p>
      <ul>
        <li>ít chi tiết hơn, và ít loại vật liệu hơn;</li>
        <li>vít và móc cài thay vì keo dán, mối hàn hay đinh tán; đầu vít tiêu chuẩn;</li>
        <li>các mô-đun có thể rút ra: một viên pin trên một đầu nối, không hàn;</li>
        <li>vật liệu được đánh dấu loại của nó (như các mã nhựa trên đồ nhựa).</li>
      </ul>
      <p>Trong hình, thiết kế A rời ra với ${D.A.screw} vít, ${D.A.snap} móc cài và một đầu nối cắm. Với thời gian mỗi chi tiết cố định là ${Fz.screw} s, ${Fz.snap} s và ${Fz.plug} s (giả định), và ${Fz.glue} s cho mỗi mối dán phải được làm nóng và cạy:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}t_A &= ${D.A.screw}(${Fz.screw}) + ${D.A.snap}(${Fz.snap}) + ${D.A.plug}(${Fz.plug}) = ${D.tA}\ \text{s}\\ t_B &= ${D.B.screw}(${Fz.screw}) + ${D.B.glue}(${Fz.glue}) + ${D.B.plug}(${Fz.plug}) = ${D.tB}\ \text{s}\end{aligned}`)}</div>
      <p><b>Chế tạo lại</b> (remanufacture) đưa một sản phẩm đã dùng về tình trạng như mới, kèm bảo hành: nó được tháo rời, làm sạch, kiểm tra, các bộ phận mòn được thay, và lắp lại. Động cơ và hộp số ô tô, hộp mực máy in và đồ nội thất văn phòng thường được chế tạo lại, dùng một phần nhỏ vật liệu và năng lượng của một sản phẩm mới. Việc này chỉ có lợi nếu sản phẩm dễ tháo rời.</p>
    `,
    cam: { target: [ST.disasm + 1.5, 1.8, 0], az: 16, el: 18, dist: 46 }, lit: 'battery', look: {}, scene: 'disasm',
    fig: "Một sản phẩm được tháo rời trong thời gian giới hạn",
  },
  {
    kicker: "C3.1 · IB Công nghệ thiết kế", title: "Phân tích và đánh giá sản phẩm", sub: "tiêu chí và thử nghiệm với người dùng",
    body: `
      <p class="lede"><b>Phân tích sản phẩm</b> đánh giá một sản phẩm hiện có theo một tập tiêu chí: để học hỏi từ nó, so sánh nó với đối thủ, hoặc đánh giá một mẫu thử theo bản đặc tả của nó.</p>
      <p>Các tiêu chí điển hình là chức năng, công thái học, thẩm mĩ, độ bền, chi phí, vật liệu và chế tạo, an toàn và tính bền vững. Bằng chứng đến từ nhiều phương pháp: <b>các cuộc dùng thử</b>, trong đó mọi người dùng sản phẩm trong bối cảnh thực và báo cáo về nó; <b>các bài kiểm tra hiệu năng</b> (thử rơi, nhiệm vụ tính giờ, các phép đo); <b>đánh giá của chuyên gia</b>; và <b>so chuẩn</b> (benchmarking) với các sản phẩm cạnh tranh.</p>
      <p>Ở đây một hội đồng năm người dùng chấm hai chai từ 1 đến 5 theo sáu tiêu chí (giả định). Hình vẽ các giá trị trung bình:</p>
      ${tbl(['criterion', "chai X", "chai Y"], M.ACRIT.map((c, i) => [c, f(M.MEANS.X[i], 1), f(M.MEANS.Y[i], 1)]).concat([["<b>tổng thể</b>", `<b>${f(M.OVERALL.X, 2)}</b>`, `<b>${f(M.OVERALL.Y, 2)}</b>`]]))}
      <p>X thắng về chức năng và vẻ ngoài; Y thắng về công thái học, độ bền và tính bền vững, và tổng thể. Một biểu đồ radar cho thấy hình dạng này ngay một cái nhìn. Đánh giá nên nói rõ bằng chứng đáng tin đến đâu: năm người dùng là một mẫu nhỏ, có lẽ không đại diện; điểm số mang tính chủ quan; và các tiêu chí có thể xứng đáng có trọng số khác nhau.</p>
    `,
    cam: { target: [ST.analysis, 1.8, 0], az: 0, el: 0, dist: 46 }, lit: 'prodX', look: {}, scene: 'analysis',
    fig: "Hai chai theo sáu tiêu chí",
  },
  {
    kicker: "C3.2 · IB Công nghệ thiết kế HL", title: "Đánh giá vòng đời", sub: "từ cái nôi đến nấm mồ",
    body: `
      <p class="lede">Một <b>đánh giá vòng đời</b> (LCA) đo các tác động môi trường của một sản phẩm trong suốt vòng đời của nó, để các thiết kế có thể được so sánh và tìm ra những giai đoạn tệ nhất.</p>
      <p>Được chuẩn hóa trong ISO 14040, nó có bốn giai đoạn: <b>mục tiêu và phạm vi</b> (cái gì được so sánh, và <b>đơn vị chức năng</b>, chẳng hạn một phần đồ uống được mang đi); <b>phân tích kiểm kê</b> (mọi đầu vào vật liệu và năng lượng và mọi đầu ra khí thải và chất thải ở mỗi giai đoạn); <b>đánh giá tác động</b> (các dòng đó gây ra gì: nóng lên toàn cầu, axit hóa, cạn kiệt tài nguyên); và <b>diễn giải</b>.</p>
      <p>Các giai đoạn là nguyên liệu thô, chế tạo, phân phối, sử dụng và cuối đời. Một nghiên cứu dừng ở cổng nhà máy là <b>từ cái nôi đến cổng</b>; một nghiên cứu đến khi thải bỏ là <b>từ cái nôi đến nấm mồ</b>; một nghiên cứu trong đó vật liệu trở thành một sản phẩm mới là <b>từ cái nôi đến cái nôi</b>.</p>
      <p>Hình dựng bảng kiểm kê năng lượng của một chai PET dùng một lần ${M.PET.m * 1000} g (giá trị điển hình, gần đúng), từng giai đoạn:</p>
      ${tbl(['stage', "năng lượng (MJ)"], M.STAGES.map((s, i) => [s, f(L.pet[i], 2)]).concat([["<b>tổng</b>", `<b>${f(L.petEach, 2)}</b>`]]))}
      <p>Nguyên liệu thô, ${M.PET.m * 1000} g ở khoảng ${M.PET.ee} MJ/kg, chiếm ${r0(L.pet[0] / L.petEach * 100)}% tổng. Vì vậy một chai nhẹ hơn, hoặc PET tái chế, nhắm vào giai đoạn lớn nhất.</p>
    `,
    cam: { target: [ST.stages, 2.6, 0], az: 0, el: 12, dist: 54 }, lit: 'stagebars', look: {}, scene: 'stages',
    fig: "Năng lượng của một chai PET, từng giai đoạn",
  },
  {
    kicker: "C3.2 · IB Công nghệ thiết kế HL", title: "So sánh hai chai", sub: "một so sánh LCA",
    body: `
      <p class="lede">Một LCA hữu ích nhất khi dùng để so sánh. Ở đây đơn vị chức năng là một lần đổ đầy một chai 500 mL, và các lựa chọn là một chai PET dùng một lần mới mỗi lần, hoặc một chai thép không gỉ dùng lại được, rửa sau mỗi lần dùng.</p>
      ${tbl(['stage', "PET (MJ)", "thép (MJ)"], M.STAGES.map((s, i) => [s, f(L.pet[i], 2), i === 3 ? `${f(L.steel[i], 2)} mỗi lần dùng` : f(L.steel[i], 2)]))}
      <p>Chai thép (${M.STEEL.m * 1000} g ở khoảng ${M.STEEL.ee} MJ/kg) bắt đầu với ${f(L.steelFixed, 1)} MJ tụt lại phía sau, rồi chỉ thêm ${L.steelUse} MJ mỗi lần dùng cho việc rửa; PET thêm ${f(L.petEach, 2)} MJ mỗi lần dùng. Chúng hòa vốn khi</p>
      <div class="eq">${tex(String.raw`${f(L.steelFixed, 1)} + ${L.steelUse}n = ${f(L.petEach, 2)}n \;\Rightarrow\; n = \frac{${f(L.steelFixed, 1)}}{${f(L.petEach, 2)} - ${L.steelUse}} = ${f(L.even, 1)}`)}</div>
      <p>nên từ lần dùng thứ ${Math.ceil(L.even)} trở đi, chai thép đã dùng ít năng lượng hơn. Câu trả lời phụ thuộc vào các giả định (ở đây là giá trị điển hình, gần đúng): rửa tay bằng nước lạnh thì hòa vốn sớm hơn; làm mất nó sau mười lần dùng thì không bao giờ hòa vốn. Một LCA tốt nêu rõ các giả định của nó và kiểm tra kết quả nhạy với chúng đến đâu.</p>
    `,
    cam: { target: [ST.compare + 0.5, 2.0, 0], az: 0, el: 4, dist: 52 }, lit: 'even', look: {}, scene: 'compare',
    fig: "Năng lượng theo số lần sử dụng",
  },
  {
    kicker: "C3.2 · IB Công nghệ thiết kế HL", title: "Chỉ số sinh thái", sub: "một con số cho nhiều tác động",
    body: `
      <p class="lede">Một LCA đầy đủ cho nhiều tác động riêng rẽ. Một phương pháp <b>chỉ số sinh thái</b> (eco-indicator) đặt trọng số cho chúng thành một điểm duy nhất, để nhà thiết kế có thể so sánh các phương án nhanh chóng.</p>
      <p><b>Eco-indicator 99</b>, chẳng hạn, mô hình hóa thiệt hại đối với sức khỏe con người, hệ sinh thái và tài nguyên, đặt trọng số cho ba loại, và cho điểm bằng <b>milli-điểm</b> (mPt) trên mỗi kilôgam vật liệu, mỗi kilowatt-giờ, mỗi tấn-kilômét vận chuyển. Nhà thiết kế nhân mỗi lượng với chỉ số của nó rồi cộng lại.</p>
      <p>Với các chỉ số minh họa là ${M.EI.pet} mPt/kg cho PET và ${M.EI.steel} mPt/kg cho thép không gỉ:</p>
      ${tbl(['stage', "PET (mPt)", "thép (mPt)"], M.STAGES.map((s, i) => [s, f(E.pet[i], 1), i === 3 ? `${f(E.steel[i], 1)} mỗi lần dùng` : f(E.steel[i], 1)]).concat([["<b>để chế tạo và giao hàng</b>", `<b>${f(E.petEach, 1)}</b> mỗi chai`, `<b>${f(E.steelFixed, 1)}</b>`]]))}
      <div class="eq">${tex(String.raw`n = \frac{${f(E.steelFixed, 1)}}{${f(E.petEach, 1)} - ${E.steelUse}} = ${f(E.even, 1)}\ \text{uses}`)}</div>
      <p>Điểm duy nhất đặt điểm hòa vốn ở khoảng ${r0(E.even)} lần dùng, không phải ${r0(L.even)}: điểm duy nhất tính các tác động vật liệu của thép nhiều hơn so với chỉ riêng năng lượng gợi ý. Các chỉ số sinh thái nhanh và dễ so sánh, nhưng việc đặt trọng số là một phán đoán giá trị, và một con số duy nhất che giấu những tác động nào chi phối nó; chúng phù hợp với các quyết định thiết kế ban đầu hơn là các tuyên bố cuối cùng.</p>
    `,
    cam: { target: [ST.eco + 1, 2.0, 0], az: 0, el: 6, dist: 46 }, lit: 'ecobars', look: {}, scene: 'eco',
    fig: "Điểm sinh thái khi số lần sử dụng tăng lên",
  },
];

export const PLATES = {
  ring: { text: "Vòng đời: năm giai đoạn, và quay lại điểm đầu nếu chai được tái chế.", facts: () => [] },
  ...Object.fromEntries(M.STAGES.map((s, i) => [`st_${i}`, { text: `${cap(s)}.`, facts: () => [] }])),
  bottle: { text: "Một chai nước uống PET di chuyển qua vòng đời của nó.", facts: s => [['stage', M.STAGES[M.cycle(s, 'life', 5).k]]] },
  short: { text: `Một chiếc điện thoại được thiết kế để dùng ${O.short} năm.`, facts: () => [["số điện thoại trong 10 năm", `${O.nShort}`], ["CO₂e để sản xuất chúng", `${O.cShort} kg`]] },
  long: { text: `Một chiếc điện thoại được thiết kế để dùng ${O.long} năm.`, facts: () => [["số điện thoại trong 10 năm", `${O.nLong}`], ["CO₂e để sản xuất chúng", `${O.cLong} kg`]] },
  cursor: { text: "Các năm trôi qua.", facts: s => [['year', f(O.years * M.smooth(0.03, 0.85, M.U(s, 'obsolete')), 1)]] },
  phoneA: { text: "Điện thoại A: màn hình, bo mạch, pin và mặt lưng rời ra.", facts: () => [['repairability', `${f(M.RIX.A, 1)}/10`]] },
  phoneB: { text: "Điện thoại B: dán keo; màn hình hầu như không nhấc lên được.", facts: () => [['repairability', `${f(M.RIX.B, 1)}/10`]] },
  screws: { text: "Bốn vít tiêu chuẩn giữ điện thoại A lại với nhau.", facts: () => [] },
  glue: { text: "Keo dán quanh màn hình của điện thoại B.", facts: () => [] },
  pboard: { text: "Ba trụ cột của tính bền vững.", facts: () => [] },
  env: { text: "Môi trường: tài nguyên, năng lượng, khí thải, chất thải.", facts: () => [] },
  soc: { text: "Xã hội: sức khỏe, an toàn, lao động công bằng, cộng đồng.", facts: () => [] },
  econ: { text: "Kinh tế: chi phí, lợi nhuận, việc làm.", facts: () => [] },
  core: { text: "Nơi cả ba chồng lên nhau: thiết kế bền vững.", facts: () => [] },
  kfull: { text: `Một ấm đun nước được đổ đầy đến ${K.full} L.`, facts: () => [["năng lượng để đun sôi", `${r0(K.Qfull / 1000)} kJ`], ['time', `${r0(K.tFull)} s`]] },
  kcup: { text: `Một ấm với ${K.cup} L, một cốc và mức tối thiểu.`, facts: () => [["năng lượng để đun sôi", `${r0(K.Qcup / 1000)} kJ`], ['time', `${r0(K.tCup)} s`]] },
  ebars: { text: "Năng lượng đã đưa vào nước đến giờ, Q = mcΔT.", facts: () => [["tiết kiệm được mỗi lần đun", `${f(K.save, 3)} kWh`], ["một năm", `${r0(K.year)} kWh`]] },
  linear: { text: "Khai thác, sản xuất, sử dụng, vứt bỏ.", facts: () => [["vật liệu mới", `${F.n} lượng cho ${F.n} sản phẩm`]] },
  landfill: { text: "Bãi rác, lớn dần theo từng sản phẩm.", facts: () => [] },
  circular: { text: `Một vòng lặp thu hồi ${r0(F.r * 100)}% mỗi sản phẩm.`, facts: () => [["vật liệu mới", `${f(F.virgin, 2)} lượng cho ${F.n} sản phẩm`]] },
  spine: { text: "Chuỗi giá trị: vật liệu, chi tiết, sản phẩm, dịch vụ, người dùng.", facts: () => [] },
  inner: { text: "Bảo dưỡng và sửa chữa: vòng ngắn nhất.", facts: () => [] },
  tech: { text: "Các vòng kĩ thuật: tái sử dụng, chế tạo lại, tái chế.", facts: () => [] },
  bio: { text: "Các vòng sinh học: chảy tầng, hóa chất sinh học, phân ủ và khí sinh học.", facts: () => [] },
  housing: { text: "Vỏ máy: một khay và một nắp.", facts: () => [] },
  fixings: { text: "Các chi tiết cố định, được tháo theo thứ tự.", facts: () => [['screws', `${D.A.screw} × ${Fz.screw} s`], ['snap-fits', `${D.A.snap} × ${Fz.snap} s`], ['connector', `${D.A.plug} × ${Fz.plug} s`]] },
  battery: { text: "Viên pin, bộ phận được thay thường xuyên nhất.", facts: () => [["tháo ra sau", `${D.tA} s`]] },
  dbars: { text: "Thời gian để tháo pin ra.", facts: () => [['A', `${D.tA} s`], ["B (dán keo)", `${D.tB} s`]] },
  radar: { text: "Sáu tiêu chí, chấm 1–5; các vòng ở mỗi mức điểm.", facts: () => [] },
  prodX: { text: "Chai X: điểm trung bình của hội đồng.", facts: () => M.ACRIT.map((c, i) => [c, f(M.MEANS.X[i], 1)]) },
  prodY: { text: "Chai Y: điểm trung bình của hội đồng.", facts: () => M.ACRIT.map((c, i) => [c, f(M.MEANS.Y[i], 1)]) },
  stations: { text: "Năm giai đoạn của vòng đời.", facts: () => [] },
  petbottle: { text: `Một chai PET ${M.PET.m * 1000} g.`, facts: () => [['material', `${M.PET.ee} MJ/kg`]] },
  stagebars: { text: "Năng lượng ở mỗi giai đoạn, MJ mỗi chai (giá trị điển hình, gần đúng).", facts: () => M.STAGES.map((s, i) => [s, f(L.pet[i], 2)]) },
  petline: { text: "PET dùng một lần: một chai mới cho mỗi lần dùng.", facts: () => [["cho mỗi lần dùng", `${f(L.petEach, 2)} MJ`]] },
  steelline: { text: "Một chai thép dùng lại được, rửa sau mỗi lần dùng.", facts: () => [["để sản xuất và vận chuyển", `${f(L.steelFixed, 1)} MJ`], ["cho mỗi lần dùng", `${L.steelUse} MJ`]] },
  even: { text: "Số lần sử dụng hòa vốn.", facts: () => [['n', f(L.even, 1)]] },
  ecobars: { text: "Điểm chỉ số sinh thái khi số lần dùng tăng lên (giá trị minh họa).", facts: () => [['break-even', `${f(E.even, 1)} uses`]] },
};
