// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const g2 = x => +x.toFixed(2);
const n = M.CHUNKS.length, B = M.BW, U = M.TU, R = M.RED, S = M.SP, D = M.DIST;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const arrived = M.ORDER.map(i => i + 1);
// the packet that overtakes another on the TCP/UDP page, and the one it overtakes
const passer = M.TU_ORDER.find((i, k) => M.TU_ORDER.slice(k + 1).some(j => j < i)), passed = Math.min(...M.TU_ORDER.slice(M.TU_ORDER.indexOf(passer) + 1));
const linkName = k => k.split('-').sort((a, b) => a === 'A' ? -1 : b === 'A' ? 1 : a === 'B' ? 1 : b === 'B' ? -1 : a < b ? -1 : 1).join('–');
const [fa, fb] = M.FAIL.link.split('-');
const parTable = tbl(['processors', "thời gian song song", 'speedup'], S.ns.map(k => [k, `${M.spTime(k)} s`, g2(M.SP_ONE / M.spTime(k))]));
const pathsTable = tbl(['path', 'hops'], M.PATHS1.map(p => [M.pathText(p), p.length - 1]));

export const PAGES = [
  {
    kicker: "Chương 4", title: "Hệ thống máy tính và mạng", sub: "Internet, khả năng chịu lỗi và tính toán song song",
    body: `
      <p class="lede">Một thông điệp gửi qua Internet không được gửi nguyên vẹn. Nó bị cắt thành các gói tin, và mỗi gói tin tự tìm đường đi.</p>
      <p>Trong hình, một máy tính gửi “${M.MSG}” tới một máy chủ trong ${n} gói tin, mỗi gói ${M.CHUNK} ký tự và được đánh số. Các bộ định tuyến ở giữa chuyển tiếp từng gói tin theo bất kỳ tuyến nào đang thông, nên các gói tin tản ra theo những đường khác nhau. Đường dài hơn mất nhiều thời gian hơn: chúng đến theo thứ tự ${arrived.join(', ')}.</p>
      <p>Bên nhận không cần chúng đến đúng thứ tự. Mỗi gói tin mang số thứ tự của nó, nên bên nhận sắp xếp lại các khối và có lại thông điệp.</p>
      <p>Chương này là Ý tưởng lớn 4 của AP Computer Science Principles, Hệ thống và mạng máy tính: 11–15% bài thi trắc nghiệm. Chương nói về cách các thiết bị tạo thành mạng và cách Internet truyền dữ liệu (4.1), cách một mạng vẫn hoạt động khi một phần của nó hỏng (4.2), và cách nhiều bộ xử lý, hoặc nhiều máy tính, giải một bài toán nhanh hơn một máy (4.3).</p>`,
    cam: { target: [ST.packets + 0.4, 0, 0.6], az: -6, el: 34, dist: 40 }, lit: 'pk0', look: {}, scene: 'packets',
    fig: "Một thông điệp trong các gói tin",
  },
  {
    kicker: '4.1', title: "Thiết bị, hệ thống và mạng", sub: "những gì cùng hoạt động với nhau",
    body: `
      <p class="lede">Một <b>thiết bị tính toán</b> là một vật thể vật lý có thể chạy chương trình: máy tính, máy tính bảng, máy chủ, bộ định tuyến, cảm biến thông minh.</p>
      <p>Một <b>hệ thống tính toán</b> là một nhóm các thiết bị tính toán và chương trình cùng hoạt động vì một mục đích chung.</p>
      <p>Một <b>mạng máy tính</b> là một nhóm các thiết bị tính toán được kết nối với nhau, có khả năng gửi hoặc nhận dữ liệu. Mạng là một <b>loại hệ thống tính toán</b>: các thiết bị và chương trình của nó cùng hoạt động để di chuyển dữ liệu.</p>
      <p>Hình dựng nên một mạng như thế. Đầu tiên là ${M.DEVICES.length} thiết bị riêng lẻ, mỗi thiết bị có thể chạy một chương trình; rồi đến các liên kết giữa chúng, và dữ liệu chạy dọc theo các liên kết: một mạng; sau đó toàn bộ như một hệ thống có mục đích.</p>
      <p>Bộ định tuyến cũng được tính là một thiết bị tính toán. Chương trình của nó quyết định mỗi mẩu dữ liệu nhận được sẽ đi tiếp đến đâu.</p>`,
    cam: { target: [ST.devices - 0.4, 0.6, -0.3], az: -6, el: 30, dist: 34 }, lit: 'devlinks', look: {}, scene: 'devices',
    fig: "Thiết bị, một mạng, một hệ thống",
  },
  {
    kicker: '4.1', title: "Đường đi và định tuyến", sub: "từ bên gửi đến bên nhận",
    body: `
      <p class="lede">Một <b>đường đi</b> giữa hai thiết bị trên mạng là một dãy các thiết bị được nối trực tiếp với nhau, bắt đầu từ bên gửi và kết thúc ở bên nhận.</p>
      <p>Mỗi cặp thiết bị liền kề trong dãy phải có chung một liên kết. Trong hình, A → C → E → B là một đường đi; A → E → B thì không, vì A và E không được nối trực tiếp.</p>
      <p>Mạng nhỏ này có ${M.PATHS1.length} đường đi từ A đến B không đi qua thiết bị nào hai lần. Hình gửi lần lượt một gói tin theo từng đường:</p>
      ${pathsTable}
      <p><b>Định tuyến</b> là quá trình tìm một đường đi từ bên gửi đến bên nhận. Ở đây các bộ định tuyến có thể dùng bất kỳ đường nào trong ${M.PATHS1.length} đường; càng nhiều đường thì mạng càng có nhiều lựa chọn, điều này quan trọng khi có gì đó hỏng (4.2).</p>`,
    cam: { target: [ST.routing, 0.4, 0.3], az: -6, el: 36, dist: 30 }, lit: 'path1', look: {}, scene: 'routing',
    fig: "Mọi đường đi từ A đến B",
  },
  {
    kicker: '4.1', title: "Băng thông", sub: "bao nhiêu dữ liệu mỗi giây",
    body: `
      <p class="lede"><b>Băng thông</b> của một mạng máy tính là lượng dữ liệu tối đa có thể gửi trong một khoảng thời gian cố định. Nó thường được đo bằng <b>bit trên giây</b>.</p>
      <p>Lượng lớn hơn dùng tiền tố: một megabit là một triệu bit, nên một liên kết ${B.wide} megabit trên giây (${B.wide} Mbps) có thể truyền tối đa ${B.wide} triệu bit mỗi giây.</p>
      <p>Hình gửi cùng một tệp ${B.file} megabit (giả định) qua hai liên kết, mỗi ô là một megabit. Liên kết ${B.wide} Mbps gửi xong trong ${B.file} ÷ ${B.wide} = ${M.BW_WIDE} s; liên kết ${B.narrow} Mbps cần ${B.file} ÷ ${B.narrow} = ${M.BW_NARROW} s.</p>
      <p>Băng thông giống như độ rộng của một đường ống, không phải tốc độ của thứ chảy trong đó. Trong hình, mỗi ô mất cùng ${B.travel} s để đi qua một trong hai liên kết; liên kết rộng hơn chỉ đơn giản là truyền được nhiều hơn ${B.wide / B.narrow} lần cùng một lúc.</p>`,
    cam: { target: [ST.bw + 0.3, 0.2, 0.2], az: -4, el: 36, dist: 40 }, lit: 'pipes', look: {}, scene: 'bw',
    fig: "Băng thông: hai liên kết, một tệp",
  },
  {
    kicker: '4.1', title: "Internet", sub: "mạng của các mạng",
    body: `
      <p class="lede"><b>Internet</b> là một mạng máy tính gồm các mạng được kết nối với nhau, dùng các giao thức truyền thông chuẩn hoá, mở (không độc quyền).</p>
      <p>Một <b>giao thức</b> là một tập quy tắc đã được thống nhất, quy định hành vi của một hệ thống. Hai thiết bị tuân theo cùng các giao thức có thể trao đổi dữ liệu, bất kể ai chế tạo ra chúng.</p>
      <p>Trong hình, một mạng gia đình, một mạng trường học và một mạng doanh nghiệp (giả định) đều được nối với các mạng còn lại qua bộ định tuyến. Không mạng nào trong số đó là Internet; cùng nhau, được liên kết và dùng chung các giao thức, chúng là một phần của Internet.</p>
      <p>Vì các giao thức của Internet là <b>mở</b>, bất kỳ ai cũng có thể chế tạo một thiết bị tuân theo chúng, nhờ đó người dùng dễ dàng kết nối thêm thiết bị vào Internet.</p>
      <p><b>Truy cập</b> Internet phụ thuộc vào khả năng kết nối một thiết bị tính toán với một thiết bị đã kết nối Internet. Chiếc điện thoại trong hình vào mạng bằng cách kết nối với bộ định tuyến gia đình vốn đã được kết nối; sau đó nó có thể tới máy chủ của trường.</p>`,
    cam: { target: [ST.internet + 0.4, 0.2, 0.6], az: -4, el: 38, dist: 40 }, lit: 'inet', look: { grow: 0 }, scene: 'internet',
    fig: "Các mạng được nối thành Internet",
  },
  {
    kicker: '4.1', title: "Định tuyến động và quy mô", sub: "không có tuyến nào cố định từ trước",
    body: `
      <p class="lede">Định tuyến trên Internet thường là <b>động</b>: nó không được quy định từ trước.</p>
      <p>Không ai lên kế hoạch toàn bộ tuyến đường của một gói tin trước khi nó rời đi. Mỗi bộ định tuyến mà nó tới sẽ chuyển nó về phía đích qua một liên kết đang hoạt động lúc đó; gói tin kế tiếp có thể đi đường khác. Trong hình, tuyến đường sáng lên phía sau gói tin khi nó đi, từng chặng một: ${M.routeText2(M.ROUTE2N)}.</p>
      <p><b>Khả năng mở rộng</b> của một hệ thống là năng lực thay đổi kích thước và quy mô để đáp ứng những nhu cầu mới. Internet được thiết kế để có khả năng mở rộng.</p>
      <p>Ở đây cả một mạng mới tham gia: một bộ định tuyến mới, nối với hai bộ định tuyến đã có sẵn, kết nối nó vào, và mọi thiết bị trên đó có thể tới mọi thiết bị khác, mà phần còn lại không phải thay đổi gì. Mạng đã lớn từ ${M.DEVICES2(M.NET2_OLD)} thiết bị lên ${M.DEVICES2(M.NET2)}, và việc định tuyến chỉ đơn giản là tìm đường qua phần mới.</p>
      <p>Các giao thức mở (ai cũng có thể kết nối), định tuyến động (không có kế hoạch tuyến đường tập trung) và nhiều đường đi dự phòng (4.2) là những gì giúp Internet tiếp tục phát triển.</p>`,
    cam: { target: [ST.internet + 1.6, 0.2, 0.6], az: -4, el: 38, dist: 46 }, lit: 'inetpk', look: { grow: 1 }, scene: 'internet',
    fig: "Một mạng mới tham gia",
  },
  {
    kicker: '4.1', title: "Gói tin", sub: "các khối dữ liệu, kèm siêu dữ liệu",
    body: `
      <p class="lede">Thông tin được truyền qua Internet dưới dạng một <b>luồng dữ liệu</b>. Luồng dữ liệu chứa các khối dữ liệu, được đóng gói trong các <b>gói tin</b>.</p>
      <p>Một gói tin chứa một khối dữ liệu và <b>siêu dữ liệu</b>: dữ liệu về dữ liệu, dùng để định tuyến gói tin giữa nơi xuất phát và nơi đến trên Internet, và để ráp lại dữ liệu ở cuối.</p>
      <p>Trong hình, “${M.MSG}” được cắt thành ${n} khối. Mỗi khối (đỏ) được bọc bằng một tiêu đề siêu dữ liệu (xanh): gói tin đi đâu, đến từ đâu, và số thứ tự của nó, “gói tin 3 trên ${n}” cho gói thứ ba. Bộ định tuyến đọc đích đến; bên nhận đọc các số thứ tự.</p>
      <p>Vì mỗi gói tin tự đi riêng, các gói tin có thể đến đích <b>đúng thứ tự</b>, <b>sai thứ tự</b>, hoặc <b>không đến</b>. Các số thứ tự giúp bên nhận sửa lại thứ tự và nhận ra gói nào còn thiếu.</p>`,
    cam: { target: [ST.packet + 0.2, 0.6, 0.5], az: -4, el: 22, dist: 28 }, lit: 'header', look: {}, scene: 'packet',
    fig: "Các khối thành gói tin",
  },
  {
    kicker: '4.1', title: "IP, TCP và UDP", sub: "ba giao thức phổ biến",
    body: `
      <p class="lede">IP, TCP và UDP là các giao thức phổ biến được dùng trên Internet.</p>
      <p><b>IP</b> (Internet Protocol, giao thức Internet) quy định cách đánh địa chỉ các thiết bị trên Internet và cách gói tin đi từ địa chỉ này đến địa chỉ khác, qua từng bộ định tuyến. Nó không đảm bảo gói tin sẽ đến, hay đến đúng thứ tự.</p>
      <p><b>TCP</b> (Transmission Control Protocol, giao thức điều khiển truyền) hoạt động trên nền IP để việc chuyển giao trở nên <b>đáng tin cậy</b>. Nó đánh số các gói tin, bên nhận xác nhận những gì đã nhận, và gói nào bị mất sẽ được gửi lại; dữ liệu được chuyển tiếp đầy đủ và đúng thứ tự.</p>
      <p><b>UDP</b> (User Datagram Protocol, giao thức gói dữ liệu người dùng) cũng hoạt động trên nền IP nhưng không thêm các bước kiểm tra như vậy: gói tin được gửi và chuyển tiếp ngay khi đến. Nó <b>nhanh hơn</b>, nhưng không có gì đảm bảo: video trực tiếp và cuộc gọi thường dùng nó, vì một gói tin đến muộn cũng không tốt hơn một gói tin bị mất.</p>
      <p>Trong hình, cả hai làn đều mất gói tin ${U.lost + 1}, và gói tin ${passer + 1} vượt qua gói tin ${passed + 1}. UDP chuyển tiếp ${U.n - 1} trên ${U.n} gói tin, theo thứ tự ${M.TU_ORDER.map(i => i + 1).join(', ')}, và xong lúc ${g2(M.UDP_DONE)} s. TCP chờ, bên nhận báo những gì đã có, gói tin ${U.lost + 1} được gửi lại, và cả ${U.n} gói được chuyển giao đúng thứ tự lúc ${g2(M.TCP_DONE)} s.</p>`,
    cam: { target: [ST.tcp + 0.6, 0.2, 0.6], az: -4, el: 34, dist: 42 }, lit: 'tcp', look: {}, scene: 'tcp',
    fig: "TCP và UDP, mất một gói tin",
  },
  {
    kicker: '4.1', title: "Web và Internet", sub: "không phải là một",
    body: `
      <p class="lede"><b>World Wide Web</b> là một hệ thống gồm các trang, chương trình và tệp được liên kết với nhau. <b>Internet</b> là mạng của các mạng mà nó chạy trên đó.</p>
      <p><b>HTTP</b> (Hypertext Transfer Protocol, giao thức truyền siêu văn bản) là một giao thức được World Wide Web sử dụng. Nhấp vào một liên kết sẽ gửi một <b>yêu cầu HTTP</b> cho trang được liên kết tới máy chủ lưu trang đó; máy chủ gửi trang trở lại trong một <b>phản hồi HTTP</b>.</p>
      <p>World Wide Web <b>sử dụng</b> Internet: yêu cầu và phản hồi đi dưới dạng gói tin, qua các bộ định tuyến, như mọi dữ liệu khác. Trong hình, các trang và liên kết giữa chúng nổi phía trên mạng; yêu cầu và phản hồi đi xuống và đi xuyên qua mạng.</p>
      <p>Vậy Web là một thứ chạy trên Internet, không phải chính Internet. Email, cuộc gọi video và trò chơi trực tuyến cũng dùng Internet mà không thuộc về Web.</p>`,
    cam: { target: [ST.web + 0.2, 1.2, 0.2], az: -6, el: 22, dist: 34 }, lit: 'www', look: {}, scene: 'web',
    fig: "Web trên Internet",
  },
  {
    kicker: '4.2', title: "Khả năng chịu lỗi", sub: "vẫn hoạt động khi có sự cố",
    body: `
      <p class="lede">Khi một hệ thống chịu được sự cố mà vẫn tiếp tục hoạt động, nó được gọi là <b>chịu lỗi</b>. Internet đã được thiết kế để chịu lỗi, với các trừu tượng hoá cho việc định tuyến và truyền dữ liệu.</p>
      <p>Khả năng chịu lỗi quan trọng vì các thành phần của hệ thống phức tạp hỏng vào những lúc không ngờ tới, thường là hỏng theo nhóm: một sợi cáp bị cắt, một bộ định tuyến mất điện, một cơn bão làm sập cả một vùng. Khả năng chịu lỗi cho phép người dùng tiếp tục dùng mạng.</p>
      <p>Nếu một thiết bị hoặc kết nối nào đó trên Internet hỏng, <b>dữ liệu tiếp theo sẽ được gửi qua một tuyến khác</b>, nếu có thể. Trong hình, các gói tin đi theo ${M.pathText(M.ROUTE4)}. Rồi liên kết ${fa}–${fb} hỏng. Gói tin trên đó bị mất; các gói tin chưa tới nó được gửi tiếp theo một tuyến khác từ bộ định tuyến mà chúng đang ở, và mọi gói sau đó đi theo ${M.pathText(M.ROUTE4F)} (xanh). Khi liên kết được sửa, tuyến đầu tiên lại được dùng.</p>
      <p>Điều này chỉ khả thi vì có một tuyến khác. Một mạng chỉ có một đường duy nhất giữa hai thiết bị thì không có khả năng chịu lỗi cho cặp đó.</p>`,
    cam: { target: [ST.fault + 0.5, 0.2, 0.3], az: -6, el: 36, dist: 36 }, lit: 'reroute', look: {}, scene: 'fault',
    fig: "Một liên kết hỏng; dữ liệu được định tuyến lại",
  },
  {
    kicker: '4.2', title: "Dự phòng", sub: "các đường đi thừa, đổi lại bằng chi phí",
    body: `
      <p class="lede"><b>Dự phòng</b> là việc đưa thêm các thành phần phụ có thể dùng để giảm thiểu sự cố của hệ thống khi các thành phần khác hỏng.</p>
      <p>Một cách để tạo dự phòng cho mạng là có <b>nhiều hơn một đường đi</b> giữa hai thiết bị kết nối bất kỳ. Hình cho thấy cùng sáu thiết bị hai lần, và làm hỏng lần lượt từng liên kết.</p>
      <p>Bên trái, với ${R[0].links} liên kết, có ${R[0].paths} đường đi từ A đến B. Mỗi liên kết trong ${R[0].critical.length} liên kết của nó (${list(R[0].critical.map(linkName))}, đỏ) là một <b>điểm hỏng duy nhất</b>: nếu một liên kết bất kỳ hỏng, A và B bị cắt đứt. Sự cố của ${list(M.NETL.links.map(l => M.ekey(...l)).filter(k => !R[0].critical.includes(k)).map(linkName))} không ảnh hưởng đến A và B.</p>
      <p>Bên phải, với ${R[1].links} liên kết, có ${R[1].paths} đường đi, và không có sự cố đơn lẻ nào cắt A khỏi B: ít nhất ${R[1].cut} liên kết phải hỏng. Để tìm điểm yếu của một mạng, hãy bỏ từng liên kết (hoặc thiết bị) một và hỏi hai thiết bị còn tới được nhau không.</p>
      <p>Dự phòng thường đòi hỏi <b>thêm tài nguyên</b> (ở đây là thêm ${R[1].links - R[0].links} liên kết để xây dựng và vận hành) nhưng mang lại lợi ích là khả năng chịu lỗi. Việc có nhiều lựa chọn định tuyến giữa hai điểm làm tăng độ tin cậy của Internet và giúp nó mở rộng cho nhiều thiết bị và nhiều người hơn.</p>`,
    cam: { target: [ST.redund, 0.4, 0.2], az: -4, el: 38, dist: 42 }, lit: 'morelinks', look: {}, scene: 'redund',
    fig: "Ít liên kết hơn, nhiều liên kết hơn",
  },
  {
    kicker: '4.3', title: "Tính toán tuần tự và song song", sub: "lần lượt từng việc, hoặc cùng lúc",
    body: `
      <p class="lede"><b>Tính toán tuần tự</b> là một mô hình tính toán trong đó các thao tác được thực hiện theo thứ tự, từng thao tác một. <b>Tính toán song song</b> chia một chương trình thành nhiều thao tác tính toán tuần tự nhỏ hơn, trong đó một số được thực hiện đồng thời.</p>
      <p>Hiệu quả có thể được so sánh qua thời gian hai lời giải thực hiện cùng một nhiệm vụ. Một công việc giả định: ba tác vụ độc lập, A (${M.TASKS[0][1]} s), B (${M.TASKS[1][1]} s) và C (${M.TASKS[2][1]} s), rồi một bước gộp kết quả của chúng (${M.COMBINE} s), bước này phải đợi cả ba.</p>
      <p>Một <b>lời giải tuần tự mất thời gian bằng tổng của tất cả các bước</b>: ${M.TASKS.map(t => t[1]).join(' + ')} + ${M.COMBINE} = ${M.SEQ_TIME} s.</p>
      <p>Một <b>lời giải song song mất thời gian bằng các tác vụ tuần tự của nó cộng với tác vụ song song dài nhất</b>. Với ba bộ xử lý, A, B và C chạy cùng lúc, rồi đến bước gộp: ${Math.max(...M.TASKS.map(t => t[1]))} + ${M.COMBINE} = ${M.PAR3} s.</p>
      <p>Vậy tính toán song song gồm một <b>phần song song</b> (A, B, C) và một <b>phần tuần tự</b> (gộp). Chỉ với hai bộ xử lý, cách tốt nhất là đặt A vào một bộ, còn B rồi C vào bộ kia: max(${M.TASKS[0][1]}, ${M.TASKS[1][1]} + ${M.TASKS[2][1]}) + ${M.COMBINE} = ${M.PAR2} s.</p>`,
    cam: { target: [ST.par + 0.2, 1.4, 0], az: -4, el: 6, dist: 26 }, lit: 'parrows', look: {}, scene: 'par',
    fig: "Cùng một công việc, tuần tự và song song",
  },
  {
    kicker: '4.3', title: "Độ tăng tốc", sub: "và vì sao nó chững lại",
    body: `
      <p class="lede"><b>Độ tăng tốc</b> của một lời giải song song là thời gian hoàn thành nhiệm vụ theo cách tuần tự chia cho thời gian theo cách song song.</p>
      <p>Với công việc ở trang trước: ${M.SEQ_TIME} ÷ ${M.PAR3} = ${g2(M.speedup(M.SEQ_TIME, M.PAR3))} với ba bộ xử lý, và ${M.SEQ_TIME} ÷ ${M.PAR2} = ${g2(M.speedup(M.SEQ_TIME, M.PAR2))} với hai bộ.</p>
      <p>Các lời giải dùng tính toán song song có thể mở rộng hiệu quả hơn các lời giải tuần tự: nhiều bộ xử lý hơn, ít thời gian hơn. Nhưng hình cho thấy giới hạn. Một công việc giả định có ${S.tasks} tác vụ bằng nhau, mỗi tác vụ ${S.each} s, nằm giữa ${S.before} s chuẩn bị và ${S.after} s gộp kết quả không thể chia nhỏ:</p>
      ${parTable}
      <p>Khi tăng việc dùng tính toán song song trong một lời giải, hiệu quả của lời giải vẫn <b>bị giới hạn bởi phần tuần tự</b>. Dù có vô số bộ xử lý, công việc này vẫn mất ít nhất ${S.seq} s, nên độ tăng tốc của nó luôn nhỏ hơn ${M.SP_ONE} ÷ ${S.seq} = ${M.SP_CAP}. Đến một lúc nào đó, thêm các phần song song không còn làm tăng hiệu quả một cách đáng kể.</p>`,
    cam: { target: [ST.speed - 0.3, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'spcurve', look: {}, scene: 'speed',
    fig: "Độ tăng tốc chững lại",
  },
  {
    kicker: '4.3', title: "Tính toán phân tán", sub: "nhiều máy tính, một bài toán",
    body: `
      <p class="lede"><b>Tính toán phân tán</b> là một mô hình tính toán trong đó nhiều thiết bị được dùng để chạy một chương trình.</p>
      <p>Trong khi tính toán song song chia công việc cho các bộ xử lý, tính toán phân tán chia nó cho cả những máy tính hoàn chỉnh được nối bằng mạng, mỗi máy có bộ xử lý và bộ nhớ lưu trữ riêng.</p>
      <p>Điều đó cho phép giải những bài toán <b>không thể giải trên một máy tính duy nhất</b>, do thời gian xử lý hoặc nhu cầu lưu trữ: dữ liệu quá lớn không vừa một máy có thể được chia ra nhiều máy.</p>
      <p>Nó cũng cho phép giải những bài toán lớn hơn nhiều <b>nhanh hơn</b> một máy tính có thể làm. Trong hình (giả định), một công việc mất ${D.hours} giờ trên một máy tính được chia thành ${D.parts} phần. Mỗi máy tính làm phần của mình trong ${D.each} giờ, tất cả cùng một lúc; gộp kết quả mất thêm ${D.combine} giờ: ${D.total} giờ, độ tăng tốc là ${g2(D.one / D.total)}.</p>
      <p>Áp dụng cùng quy tắc như trong tính toán song song: thời gian là bước tuần tự (ở đây là gộp kết quả) cộng với phần dài nhất trong các phần làm cùng lúc.</p>`,
    cam: { target: [ST.dist - 0.2, 0.8, 0.8], az: -4, el: 32, dist: 36 }, lit: 'workers', look: {}, scene: 'dist',
    fig: "Một công việc trên tám máy tính",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  net0: { text: "Một mạng: một bên gửi, một bên nhận và các bộ định tuyến, được nối bằng các liên kết. Có nhiều đường đi giữa bên gửi và bên nhận.", facts: () => [['devices', Object.keys(M.NET0.at).length], ['links', M.NET0.links.length]] },
  pk0: { text: `Thông điệp “${M.MSG}”, trong ${n} gói tin đánh số. Mỗi gói đi theo tuyến riêng; tuyến dài hơn thì đến muộn hơn.`, facts: s => { const t = at(s, 'packets'); return [['sent', `${M.SENT.filter(x => x <= t).length} of ${n}`], ['arrived', `${M.ARRIVE.filter(x => x <= t).length} of ${n}`], ["thứ tự đến", arrived.join(', ')]]; } },
  tray: { text: "Bên nhận giữ các gói tin theo thứ tự chúng đến, rồi dùng số thứ tự để sắp lại các khối cho đúng.", facts: s => [['message', at(s, 'packets') > M.T_SORT + 1.2 ? `“${M.MSG}”` : "chưa đúng thứ tự"]] },
  devs: { text: "Thiết bị tính toán: vật thể vật lý có thể chạy chương trình. Các ví dụ của CED: máy tính, máy tính bảng, máy chủ, bộ định tuyến và cảm biến thông minh.", facts: () => M.DEVICES.map(([, nm], i) => [`${i + 1}`, nm]) },
  devlinks: { text: "Mạng máy tính: các thiết bị tính toán được kết nối với nhau, có khả năng gửi hoặc nhận dữ liệu.", facts: () => [['devices', M.DEVICES.length], ['links', M.DEV_LINKS.length]] },
  devsys: { text: "Hệ thống tính toán: các thiết bị và chương trình cùng hoạt động vì một mục đích chung. Mạng là một loại hệ thống tính toán.", facts: () => [["một mạng là", "một hệ thống tính toán"]] },
  net1: { text: "Sáu thiết bị và bảy liên kết. Một đường đi chỉ được bước giữa các thiết bị có chung liên kết.", facts: () => [["đường đi từ A đến B", M.PATHS1.length], ["ít chặng nhất", M.PATHS1[0].length - 1]] },
  path1: { text: "Một đường đi: một dãy thiết bị được nối trực tiếp từ bên gửi đến bên nhận. Định tuyến là việc tìm ra một đường đi.", facts: s => { const r = M.routingAt(at(s, 'routing')); return [['path', `${r.k + 1} of ${M.PATHS1.length}`], ['devices', M.pathText(r.p)], ['hops', r.p.length - 1]]; } },
  pipes: { text: "Hai liên kết có băng thông khác nhau: lượng dữ liệu tối đa mỗi liên kết truyền được trong một giây.", facts: () => [["liên kết rộng", `${B.wide} Mbps`], ["liên kết hẹp", `${B.narrow} Mbps`]] },
  bits: { text: `Cùng một tệp ${B.file} megabit trên mỗi liên kết, mỗi ô là một megabit (giả định).`, facts: s => { const t = at(s, 'bw'); return [[`ở ${B.wide} Mbps`, `${M.received(B.wide, t)} trên ${B.file} Mb`], [`ở ${B.narrow} Mbps`, `${M.received(B.narrow, t)} trên ${B.file} Mb`]]; } },
  inet: { text: "Các mạng cục bộ được nối qua bộ định tuyến thành một mạng của các mạng, tất cả dùng cùng các giao thức mở.", facts: () => [["các mạng được nối", M.LOCAL.length - 1], ["điện thoại", "kết nối qua bộ định tuyến gia đình"]] },
  inetpk: { text: "Một gói tin đi từ mạng này sang mạng khác. Không ai quy định tuyến của nó từ trước: mỗi bộ định tuyến chuyển tiếp nó đi.", facts: () => [["tới trường học", M.routeText2(M.ROUTE2)], ["tới mạng mới", M.routeText2(M.ROUTE2N)]] },
  stream: { text: `Luồng dữ liệu: “${M.MSG}”, được cắt thành các khối ${M.CHUNK} ký tự.`, facts: () => [['chunks', n]] },
  header: { text: "Siêu dữ liệu bọc quanh mỗi khối: đích đến và nơi xuất phát, để định tuyến, và số thứ tự của gói tin, để ráp lại.", facts: s => { const p = M.packetAt(at(s, 'packet')); return [["gói tin đã tạo", `${Math.min(p.k, n)} of ${n}`], ["tiêu đề chứa", "đến, từ, số thứ tự"]]; } },
  lanes: { text: `Mỗi làn gồm một bên gửi, các bộ định tuyến và một bên nhận. Trên đường đi, gói tin ${U.lost + 1} bị mất và gói tin ${passer + 1} vượt qua gói tin ${passed + 1}.`, facts: () => [['packets', U.n], ['lost', `packet ${U.lost + 1}`]] },
  tcp: { text: "TCP: bên nhận báo những gì đã đến, gói tin bị thiếu được gửi lại, và dữ liệu được chuyển tiếp đầy đủ, đúng thứ tự.", facts: () => [['delivered', `cả ${U.n}, đúng thứ tự`], ["xong lúc", `${g2(M.TCP_DONE)} s`]] },
  udp: { text: "UDP: gói tin được chuyển tiếp ngay khi đến. Không gì được gửi lại, nên nhanh hơn nhưng có thể mất dữ liệu.", facts: () => [['delivered', `${U.n - 1} trên ${U.n}: ${M.TU_ORDER.map(i => i + 1).join(', ')}`], ["xong lúc", `${g2(M.UDP_DONE)} s`]] },
  webnet: { text: "Internet: các thiết bị và bộ định tuyến, được nối với nhau. Mọi thứ Web gửi đi đều chạy qua nó dưới dạng gói tin.", facts: () => [["tuyến của yêu cầu", M.pathText(M.REQ)]] },
  www: { text: "World Wide Web: một hệ thống gồm các trang, chương trình và tệp được liên kết với nhau, lưu trên các máy chủ và truy cập qua Internet.", facts: () => [['pages', 2], ['links', 1]] },
  http: { text: "HTTP, một giao thức của Web: yêu cầu của trình duyệt cho một trang và phản hồi của máy chủ kèm trang đó.", facts: s => { const w = M.webAt(at(s, 'web')); return [['now', w.page2 > 0.5 ? "trang 2 đang hiển thị" : w.res > 0 ? "phản hồi đang trên đường tới" : w.req > 0 ? "yêu cầu đang trên đường đi" : "trang 1 đang hiển thị"]]; } },
  net4: { text: "Bảy thiết bị có nhiều hơn một đường đi từ A đến B: dự phòng.", facts: () => [["đường đi từ A đến B", M.paths(M.NET4, 'A', 'B').length], ['links', M.NET4.links.length]] },
  broken: { text: `Liên kết ${fa}–${fb}: nó hỏng trong vòng lặp, rồi được sửa.`, facts: s => [['state', M.failed(at(s, 'fault')) ? 'failed' : 'working']] },
  reroute: { text: "Đỏ: tuyến đang dùng. Xanh: tuyến mà dữ liệu đi sau khi liên kết hỏng. Gói tin đang ở trên liên kết lúc nó hỏng thì bị mất.", facts: s => [["tuyến hiện tại", M.pathText(M.failed(at(s, 'fault')) ? M.ROUTE4F : M.ROUTE4)]] },
  fewlinks: { text: "Ít liên kết hơn: rẻ hơn, nhưng chỉ có một đường, và có vài liên kết mà chỉ riêng sự cố của nó cũng cắt A khỏi B (đỏ).", facts: () => [['links', R[0].links], ["đường đi từ A đến B", R[0].paths], ["điểm hỏng duy nhất", list(R[0].critical.map(linkName))]] },
  morelinks: { text: "Nhiều liên kết hơn: tốn kém hơn, nhiều đường hơn, và không có sự cố đơn lẻ nào làm A và B mất kết nối.", facts: () => [['links', R[1].links], ["đường đi từ A đến B", R[1].paths], ["số sự cố ít nhất để cắt A khỏi B", R[1].cut]] },
  cutmark: { text: "Liên kết đang hỏng lúc này. Còn đường nào từ A đến B không?", facts: s => { const r = M.redundAt(at(s, 'redund')); return [['network', r.side ? "nhiều liên kết hơn" : "ít liên kết hơn"], ["liên kết hỏng", linkName(r.link)], ["A đến B", M.connected(r.side ? M.NETR : M.NETL, 'A', 'B', [r.link]) ? "vẫn còn kết nối" : "bị cắt đứt"]]; } },
  seqrow: { text: "Tuần tự: mọi bước theo thứ tự trên một bộ xử lý. Thời gian của nó là tổng các bước.", facts: () => [['time', `${M.SEQ_TIME} s`]] },
  parrows: { text: "Song song: A, B và C cùng lúc trên ba bộ xử lý, rồi đến bước gộp tuần tự. Thời gian của nó là tác vụ song song dài nhất cộng phần tuần tự.", facts: () => [['time', `${M.PAR3} s`], ['speedup', g2(M.speedup(M.SEQ_TIME, M.PAR3))]] },
  gantt: { text: `${S.tasks} tác vụ, mỗi tác vụ ${S.each} s, được chia đều cho các bộ xử lý, nằm giữa các bước tuần tự.`, facts: s => { const k = M.spAt(at(s, 'speed')).n; return [['processors', k], ['time', `${M.spTime(k)} s`]]; } },
  spcurve: { text: `Độ tăng tốc theo từng số bộ xử lý. Nó tăng, rồi chững lại dưới ${M.SP_CAP}: phần tuần tự ${S.seq} s không bao giờ nhỏ đi.`, facts: s => { const k = M.spAt(at(s, 'speed')).n; return [['processors', k], ['speedup', g2(M.SP_ONE / M.spTime(k))], ['limit', M.SP_CAP]]; } },
  workers: { text: "Tám máy tính trên một mạng, mỗi máy chạy một phần chương trình trên một phần dữ liệu cùng lúc.", facts: () => [['computers', D.parts], ["giờ mỗi máy", D.each]] },
  coord: { text: "Bộ điều phối chia công việc, gửi các phần đi, và gộp kết quả: phần tuần tự.", facts: () => [['combining', `${D.combine} h`]] },
  job: { text: `Một công việc quá chậm cho một máy tính: ${D.hours} giờ (giả định). Chia thành các phần trên tám máy thì mất ${D.total} giờ.`, facts: () => [["một máy tính", `${D.one} h`], ['distributed', `${D.total} h`], ['speedup', g2(D.one / D.total)]] },
};
