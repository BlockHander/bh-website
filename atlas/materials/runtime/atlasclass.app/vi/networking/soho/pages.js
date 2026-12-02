// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every fact from the AP Networking framework, Unit 2.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const P0 = M.PING_STATS[0], P1 = M.PING_STATS[1], [cA, cB, cC] = M.CLASSES;
const S = M.sohoById, wired = M.SOHO_LINKS.filter(l => l[2] === 'wired').length, wless = M.SOHO_LINKS.filter(l => l[2] === 'wireless').length;
const hexTable = tbl(['step', 'divide', 'quotient', 'remainder', "chữ số hex"], M.HEX_STEPS.map(([n, q, r], i) => [i + 1, `${n} ÷ 16`, q, r, M.hex(r)]));
const camTable = tbl(['device', "địa chỉ MAC", 'port'], M.CAM.map(([d, m, p]) => [d, m, p]));
const classTable = tbl(['class', "ID mạng", "mặt nạ mặc định", "địa chỉ máy chủ"], M.CLASSES.map(c => [c.cls, c.net > 1 ? `${c.net} octets` : "1 octet", c.mask, `${M.comma(c.hosts)} (khoảng ${c.cls === 'A' ? "17 triệu" : c.cls === 'B' ? '65,000' : '254'})`]));
const kindTable = tbl(['kind', 'range', "dùng cho"], [
  ...M.PRIVATE.map(([c, a, b]) => [`riêng, lớp ${c}`, `${a}–${b}`, "chỉ bên trong một mạng LAN"]),
  ['APIPA', `${M.APIPA[0]}–${M.APIPA[1]}`, "không có máy chủ DHCP nào trả lời"],
  ['loopback', M.LOOPBACK, "chính thiết bị đó, để kiểm tra"],
  ['public', "mọi địa chỉ khác đang dùng", "truy cập được từ Internet"]]);
const mediaTable = tbl(['medium', 'cost', 'installation', 'speed', 'interference'], M.MEDIA.filter(m => m.id !== 'stp').map(m => [m.id === 'utp' ? "Cáp xoắn đôi (UTP hoặc STP)" : m.name, m.cost, m.install, m.speed, m.id === 'utp' ? "STP cho nơi có nhiễu điện từ cao; UTP cho hầu hết các lắp đặt" : m.emi]));
const ruleTable = tbl(['#', 'action', 'direction', 'protocol', 'port', 'for'], M.RULES.map((r, i) => [i + 1, ...r]));
const ipv4Table = tbl(['octet', 'bits', 'decimal'], M.IPV4_BITS.split('.').map((b, i) => [i + 1, b, M.fromBits(b)]));
const gwParts = M.GATEWAY_PARTS;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Quản lý các kết nối dùng chung", sub: "một mạng gia đình hoặc văn phòng nhỏ",
    body: `
      <p class="lede">Một kết nối Internet, dùng chung bởi mọi thiết bị trong một ngôi nhà hoặc một văn phòng nhỏ: đó là một mạng <b>SOHO</b> (văn phòng nhỏ/tại nhà).</p>
      <p>Trong hình (giả định), một cổng không dây đưa Internet vào từ ISP và chia sẻ nó. Một bộ chuyển mạch nối các thiết bị có dây; ${wless} thiết bị tham gia mà không cần dây. Trong khi điện thoại tải một trang web, máy tính để bàn đang in và máy tính xách tay lưu một tệp vào thiết bị lưu trữ mạng, tất cả cùng lúc, trên một mạng.</p>
      <p>Khi nhiều thiết bị dùng chung, có thêm nhiều thứ có thể hỏng, và cũng phải lên kế hoạch nhiều hơn: địa chỉ nào của thiết bị nào, dùng cáp hay kết nối nào, bảo mật những gì.</p>
      <p>Đây là Đơn vị 2 của AP Networking, đơn vị thứ hai trong bốn. Đơn vị 1 quản lý các kết nối của một thiết bị; đơn vị này quản lý một mạng dùng chung: khắc phục sự cố cho nó (2.1), ghi chép tài liệu về nó cùng các địa chỉ (2.2), nâng cấp nó (2.3), thêm các tính năng như máy chủ đa phương tiện và kiểm tra lời khuyên của AI (2.4), và bảo mật nó (2.5, 2.6). Đơn vị 3 tiếp tục với các mạng có nhiều kết nối hơn nhiều.</p>
    `,
    cam: { target: [ST.soho - 0.4, 0.2, -0.8], az: -6, el: 40, dist: 40 }, lit: 'flows', look: { doc: 0 }, scene: 'soho',
    fig: "Một mạng SOHO",
  },
  {
    kicker: '2.1', title: "Cách sửa thông thường và đèn báo", sub: "khắc phục sự cố mạng SOHO của tôi",
    body: `
      <p class="lede">Mạng chậm hoặc không có kết nối là sự cố thường gặp trong mạng SOHO. Bất kì thiết bị hay kết nối vật lý nào của nó cũng có thể là nguồn gốc.</p>
      <p>Nhiều sự cố được giải quyết bằng <b>các cách sửa thông thường</b>: khởi động lại bộ định tuyến mạng hoặc điểm truy cập không dây; <b>cắm lại</b> (rút ra rồi cắm vào) một sợi cáp bị lỏng hoặc bị rút; thay cáp hoặc đầu nối bị hỏng. Nếu vậy vẫn chưa khôi phục được, hãy tiếp tục khắc phục sự cố bằng cách thu thập thông tin chẩn đoán.</p>
      <p>Lỗi phần cứng hoặc mất kết nối hiện ra ở các <b>đèn báo</b> trên bộ định tuyến, bộ chuyển mạch hoặc điểm truy cập. Xem sách hướng dẫn hoặc nhãn của thiết bị để đọc chúng; thông thường:</p>
      ${tbl(['light', "có thể cho biết"], [["xanh lá sáng đều hoặc nhấp nháy", "hoạt động bình thường"], ["đỏ hoặc cam", "sự cố phần cứng hoặc lỗi kết nối"], ['unlit', "cổng hoặc cáp hỏng, hoặc cáp bị rút ra"]])}
      <p>Với đèn đỏ, cam hoặc tắt, hãy thử <b>một sợi cáp Ethernet khác</b>, hoặc cắm cáp vào <b>một cổng khác</b>. Trong hình (màu xanh dương đại diện cho đèn xanh lá), cổng ${M.LIGHTS.events[0].port + 1} chuyển sang đỏ và được sửa bằng ${M.LIGHTS.events[0].fixWith}; cổng ${M.LIGHTS.events[1].port + 1} tắt hẳn và được sửa bằng ${M.LIGHTS.events[1].fixWith}.</p>
    `,
    cam: { target: [ST.lights + 0.4, 0.6, 0.6], az: -6, el: 30, dist: 36 }, lit: 'leds', look: {}, scene: 'lights',
    fig: "Đọc các đèn trên bộ chuyển mạch",
  },
  {
    kicker: '2.1', title: "Kiểm tra bằng ping", sub: "thời gian phản hồi và gói tin bị mất",
    body: `
      <p class="lede">Nghẽn mạng hoặc lỗi phần cứng có thể làm ứng dụng, trang web và dịch vụ chậm hoặc không truy cập được. Công cụ dòng lệnh <b>ping</b> kiểm tra khả năng kết nối và thời gian phản hồi.</p>
      <p><code>ping ${M.PING.host}</code> kiểm tra kết nối ra bên ngoài: nó gửi các yêu cầu đến một máy chủ công cộng của Google và đo thời gian của mỗi phản hồi.</p>
      <p><b>Thời gian phản hồi trên ${M.PING.slow} ms</b> hoặc <b>gói tin bị mất</b> có thể cho thấy nghẽn mạng hoặc sự cố phần cứng. <b>Không có phản hồi, hoặc mất 100% gói tin</b>, có thể cho thấy mất kết nối hoặc hỏng ở phía cục bộ.</p>
      <p>Trong hình (thời gian giả định), một máy tính xách tay dùng ${M.PING.runs[0].how} nhận được ${P0.received} trên ${P0.sent} phản hồi, mất ${P0.loss}%, trung bình ${P0.avg} ms: nghẽn mạng hoặc tín hiệu yếu.</p>
      <p>Với thời gian phản hồi trên ${M.PING.slow} ms hoặc mất gói tin hơn 1–2%, hãy thử <b>kết nối có dây thay vì không dây</b>, <b>tạm dừng các lượt tải xuống lớn</b>, hoặc <b>đưa thiết bị lại gần điểm truy cập hơn</b>. Khi cắm bằng Ethernet, cùng máy tính xách tay đó nhận được ${P1.received} trên ${P1.sent} phản hồi, trung bình ${P1.avg} ms.</p>
    `,
    cam: { target: [ST.ping - 0.6, 1.4, 0.2], az: -4, el: 22, dist: 44 }, lit: 'echo', look: {}, scene: 'ping',
    fig: "ping 8.8.8.8, không dây và có dây",
  },
  {
    kicker: '2.1', title: "Kiểm tra cấu hình IP", sub: "địa chỉ APIPA và loopback",
    body: `
      <p class="lede">Cấu hình IP sai có thể khiến một thiết bị không giao tiếp được. Kiểm tra bằng <b>ipconfig</b> (Windows) hoặc <b>ifconfig</b> (Linux).</p>
      <p>Một địa chỉ trong khoảng <b>${M.APIPA[0]}–${M.APIPA[1]}</b> là địa chỉ <b>APIPA</b> (Automatic Private IP Addressing, tự động đánh địa chỉ IP riêng): đã có sự cố khi gán địa chỉ cho thiết bị. Sửa bằng cách ngắt rồi kết nối lại mạng, hoặc giải phóng rồi gia hạn địa chỉ: <code>ipconfig /release</code>, rồi <code>ipconfig /renew</code>.</p>
      <p>Trong hình (giả định), máy tính xách tay hiển thị ${M.IPC.apipa}. Sau khi release và renew, máy chủ DHCP trên bộ định tuyến cấp cho nó ${M.IPC.ip}, mặt nạ ${M.IPC.mask}, cổng ${M.IPC.gw}.</p>
      <p>Chỉ riêng địa chỉ <b>loopback</b> ${M.LOOPBACK} nghĩa là thiết bị có thể không được kết nối với mạng nào: nó chỉ gửi được dữ liệu cho chính nó. Hãy đảm bảo Wi-Fi và bộ điều hợp mạng của nó đã bật, và khởi động lại nó.</p>
      <p>Sau đó <b>xác minh</b>: thiết bị truy cập được Internet hoặc các tài nguyên mạng (ổ đĩa dùng chung, máy in, máy chủ), và các trang web, dịch vụ tải không bị chậm trễ. Nếu không, hãy thu thập thông tin chẩn đoán mới và thử thêm các giải pháp khác.</p>
    `,
    cam: { target: [ST.ipcfg + 0.6, 1.4, 0.2], az: -4, el: 20, dist: 36 }, lit: 'ipccli', look: {}, scene: 'ipcfg',
    fig: "ipconfig, /release, /renew",
  },
  {
    kicker: '2.2', title: "Nút, máy chủ và địa chỉ MAC", sub: "ghi chép tài liệu về mạng của tôi",
    body: `
      <p class="lede">Một <b>nút</b> là bất kì thiết bị nào được kết nối với mạng. Một <b>host</b> (máy chủ) là một nút gửi hoặc nhận dữ liệu, như máy tính hoặc máy in; các host thường được gọi là <b>thiết bị đầu cuối</b>. Bộ chuyển mạch, bộ định tuyến và điểm truy cập là các nút nhưng không phải host.</p>
      <p>Một thiết bị cần có <b>card giao tiếp mạng</b> (NIC) để kết nối. Mỗi NIC có một địa chỉ <b>MAC</b> (media access control, điều khiển truy cập môi trường), còn gọi là địa chỉ vật lý hay địa chỉ phần cứng. Nó được ghi cứng vào NIC và giữ nguyên khi thiết bị chuyển sang mạng khác.</p>
      <p>Địa chỉ MAC là một mã định danh <b>${M.MAC_BITS} bit</b>, viết bằng ${M.HEX_DIGITS} chữ số thập lục phân. Nửa đầu, <b>OUI</b> (Organizationally Unique Identifier, mã định danh duy nhất của tổ chức), cho biết nhà sản xuất (màu xanh dương trong hình); nửa sau cho biết thiết bị (màu đỏ). Cùng một địa chỉ ở ba định dạng:</p>
      ${tbl(['format', 'example'], M.MAC_FORMATS.map((f, i) => [["không có dấu phân cách", 'colons', 'hyphens'][i], f]))}
      <p><b>Hệ thập lục phân</b> là hệ cơ số 16, với các chữ số 0–9 và A–F. Một chữ số hex biểu diễn 4 bit, nên gọn hơn nhiều so với nhị phân. Để đổi từ thập phân, chia cho 16, giữ phần dư làm một chữ số hex, rồi chia thương tiếp, cho đến khi thương bằng 0; đọc các chữ số từ cuối về đầu. ${M.HEX.n} là ${M.HEX_OUT}:</p>
      ${hexTable}
    `,
    cam: { target: [ST.mac + 0.2, 1.0, 0.2], az: -4, el: 26, dist: 30 }, lit: 'oui', look: {}, scene: 'mac',
    fig: "Một NIC và địa chỉ MAC của nó",
  },
  {
    kicker: '2.2', title: "Bảng CAM", sub: "cách bộ chuyển mạch tìm một thiết bị",
    body: `
      <p class="lede">Bộ chuyển mạch lưu địa chỉ MAC của các thiết bị nối vật lý với nó trong <b>bảng bộ nhớ định địa chỉ theo nội dung</b> (CAM) của nó.</p>
      <p>Bảng cho biết mỗi địa chỉ MAC nằm ở cổng nào, nên bộ chuyển mạch chỉ gửi dữ liệu đến cổng của thiết bị cần nhận, thay vì quảng bá tới mọi cổng. Ví dụ trong khung chương trình:</p>
      ${camTable}
      <p>Khi thiết bị A gửi dữ liệu cho thiết bị B, bộ chuyển mạch tra địa chỉ MAC của B và chỉ chuyển tiếp dữ liệu đến cổng ${M.CAM[1][2]}. Thiết bị C không bao giờ thấy nó. Trong hình, A gửi cho B, rồi C gửi cho A, và mỗi lần một hàng của bảng sáng lên.</p>
    `,
    cam: { target: [ST.cam + 0.6, 0.8, 0.4], az: -4, el: 32, dist: 32 }, lit: 'camtable', look: {}, scene: 'cam',
    fig: "Một bộ chuyển mạch và bảng CAM của nó",
  },
  {
    kicker: '2.2', title: "Địa chỉ IPv4", sub: "32 bit trong bốn octet",
    body: `
      <p class="lede">Địa chỉ <b>IP</b> (Internet Protocol, giao thức Internet) là một địa chỉ <b>logic</b>, được gán cho một thiết bị trên một mạng cụ thể. Khi thiết bị chuyển sang mạng khác, địa chỉ IP của nó thường thay đổi; địa chỉ MAC thì không.</p>
      <p>Địa chỉ <b>IPv4</b> là một số 32 bit chia thành bốn phần 8 bit gọi là <b>octet</b>. Nó được viết ở dạng <b>thập phân có dấu chấm</b>: mỗi octet là một số thập phân từ 0 đến 255, ngăn cách bằng dấu chấm.</p>
      <p>Để đổi một octet, cộng các giá trị vị trí (128, 64, 32, 16, 8, 4, 2, 1) của những bit 1 trong nó. Ví dụ trong khung chương trình, ${M.IPV4_BITS}, là ${M.IPV4}:</p>
      ${ipv4Table}
      <p>Địa chỉ IPv4 có hai phần: <b>ID mạng</b>, dùng chung cho mọi thiết bị trong một mạng cục bộ, và <b>ID máy chủ</b>, xác định từng thiết bị trong mạng đó.</p>
    `,
    cam: { target: [ST.ipv4, 0.8, 0.2], az: -4, el: 24, dist: 34 }, lit: 'bits', look: {}, scene: 'ipv4',
    fig: "Từ bit sang thập phân có dấu chấm",
  },
  {
    kicker: '2.2', title: "Các lớp và mặt nạ mạng con", sub: "bit mạng và bit máy chủ",
    body: `
      <p class="lede">ID mạng của một địa chỉ IPv4 có thể gồm 1–3 octet, tùy theo <b>lớp</b> của mạng. Kích thước của ID máy chủ quyết định mạng chứa được bao nhiêu host.</p>
      <p><b>Đánh địa chỉ theo lớp</b> chia không gian địa chỉ IPv4 thành năm lớp. Lớp D và E được dành cho các mục đích khác (đa hướng và thử nghiệm).</p>
      ${classTable}
      <p>Mọi địa chỉ IPv4 đều đi kèm một <b>mặt nạ mạng con</b>, đánh dấu các bit mạng (các bit 1 của mặt nạ) và các bit máy chủ (các bit 0). Với 255.255.0.0, hai octet đầu là bit mạng và hai octet cuối là bit máy chủ; với 255.255.255.0, chỉ riêng octet thứ tư dành cho địa chỉ máy chủ.</p>
      <p>ID máy chủ gồm <i>h</i> bit cho 2<sup><i>h</i></sup> − 2 địa chỉ máy chủ: toàn bit 0 là chính mạng đó và toàn bit 1 là địa chỉ quảng bá của nó. Lớp C: 2<sup>${cC.hostBits}</sup> − 2 = ${cC.hosts}. Lớp B: 2<sup>${cB.hostBits}</sup> − 2 = ${M.comma(cB.hosts)}. Lớp A: 2<sup>${cA.hostBits}</sup> − 2 = ${M.comma(cA.hosts)}. Xét octet đầu tiên, địa chỉ lớp A bắt đầu bằng ${cA.first.join('–')}, lớp B bằng ${cB.first.join('–')}, lớp C bằng ${cC.first.join('–')}.</p>
    `,
    cam: { target: [ST.mask, 0.8, 0.2], az: -4, el: 24, dist: 34 }, lit: 'maskblocks', look: {}, scene: 'mask',
    fig: "Một địa chỉ trên mặt nạ của nó",
  },
  {
    kicker: '2.2', title: "Công cộng, riêng, APIPA và loopback", sub: "các loại địa chỉ IPv4",
    body: `
      <p class="lede">Địa chỉ <b>công cộng</b> là duy nhất và do ISP cấp. Nó xác định một thiết bị có thể truy cập trực tiếp từ Internet và được dùng để giao tiếp trên Internet và với các mạng khác.</p>
      <p>Địa chỉ <b>riêng</b> chỉ được dùng trong một mạng LAN (mạng cục bộ): các bộ định tuyến trên Internet loại bỏ mọi dữ liệu gửi đến địa chỉ IP riêng. Điều đó thêm một lớp bảo mật, vì các thiết bị có địa chỉ riêng không thể bị truy cập trực tiếp từ bên ngoài.</p>
      ${kindTable}
      <p>Địa chỉ <b>APIPA</b> tự động gán cho các host khi máy chủ <b>DHCP</b> (Dynamic Host Configuration Protocol, giao thức cấu hình máy chủ động), thứ tự động hóa việc gán và cấu hình IP, không khả dụng hoặc cấu hình sai. Địa chỉ <b>loopback</b> cho phép thiết bị gửi dữ liệu cho chính nó để kiểm tra; ${M.LOOPBACK} là máy cục bộ.</p>
      <p>Trong hình (địa chỉ giả định), yêu cầu của máy tính xách tay đi ra qua địa chỉ công cộng của bộ định tuyến ${M.KINDS.pub}; dữ liệu từ Internet gửi đến ${M.KINDS.stray}, một địa chỉ riêng, bị loại bỏ; và máy tính xách tay ping ${M.LOOPBACK}, thứ không bao giờ rời khỏi nó.</p>
    `,
    cam: { target: [ST.kinds + 0.2, 0.6, 0.2], az: -4, el: 34, dist: 38 }, lit: 'edge', look: {}, scene: 'kinds',
    fig: "Riêng ở bên trong, công cộng ở bên ngoài",
  },
  {
    kicker: '2.2', title: "ARP", sub: "từ địa chỉ IP sang địa chỉ MAC",
    body: `
      <p class="lede"><b>Giao thức phân giải địa chỉ</b> (ARP) ánh xạ địa chỉ IP của một thiết bị sang địa chỉ MAC của nó, để dữ liệu được chuyển đúng thiết bị.</p>
      <p>Để gửi cho một thiết bị khác trong cùng mạng cục bộ, một thiết bị phải biết địa chỉ MAC của nó. Nó gửi một <b>yêu cầu ARP</b>, chứa địa chỉ IP đích mà nó biết, tới mọi thiết bị trong mạng.</p>
      <p>Chỉ thiết bị có địa chỉ IP đó trả lời, bằng một <b>phản hồi ARP</b> chứa địa chỉ MAC của nó.</p>
      <p>Trong hình (địa chỉ giả định), máy tính xách tay, ${M.ARP.from[1]}, hỏi mọi người “ai có ${M.ARP.target[1]}?”. Máy in trả lời “${M.ARP.target[1]} nằm ở ${M.ARP.target[2]}”, chỉ gửi cho máy tính xách tay. Máy tính để bàn và NAS bỏ qua yêu cầu.</p>
    `,
    cam: { target: [ST.arp, 0.6, 0.4], az: -4, el: 34, dist: 36 }, lit: 'arpreq', look: {}, scene: 'arp',
    fig: "Một yêu cầu và phản hồi ARP",
  },
  {
    kicker: '2.2', title: "Ghi chép tài liệu về một mạng SOHO", sub: "thiết bị, địa chỉ và kết nối",
    body: `
      <p class="lede"><b>Sơ đồ mạng</b> lập kế hoạch cho một mạng trước khi xây dựng và ghi chép lại nó sau khi thiết lập. Nó cho thấy các bộ định tuyến, bộ chuyển mạch, điểm truy cập, máy chủ và thiết bị đầu cuối, với <b>đường liền cho kết nối có dây</b> và <b>đường đứt nét cho kết nối không dây</b>, cùng địa chỉ MAC và IP của từng thiết bị, để hỗ trợ khắc phục sự cố và mở rộng.</p>
      <p>Mạng SOHO phục vụ một vài người dùng trên một mạng LAN duy nhất. Nó thường gồm bộ định tuyến, bộ chuyển mạch, điểm truy cập, thiết bị đầu cuối, tường lửa và hệ thống cáp:</p>
      ${tbl(['device', 'role'], [['router', "định hướng dữ liệu giữa mạng cục bộ và các mạng khác; thường được kết hợp với modem, để truy cập Internet qua ISP"], ['switch', "kết nối các thiết bị có dây và quản lý lưu lượng trong mạng LAN"], ["điểm truy cập không dây (WAP)", "cung cấp kết nối không dây, bằng cách nối với bộ định tuyến hoặc bộ chuyển mạch"], ["cổng không dây", `một thiết bị kết hợp ${gwParts.slice(0, 3).join(', ')} và ${gwParts[3].replace('wireless access point', 'WAP')}`], ['endpoints', "máy tính xách tay, máy tính, máy in, NAS, máy chủ, máy in 3D, điện thoại VoIP, thiết bị IoT, điện thoại di động"]])}
      <p>Cáp <b>xoắn đôi</b> (Ethernet) là loại phổ biến nhất cho các kết nối có dây bên trong. Cáp <b>đồng trục</b> và <b>cáp quang</b> thường được các ISP dùng để kết nối với bộ định tuyến SOHO từ bên ngoài.</p>
      <p>Sơ đồ trong hình: ${wired} liên kết có dây, ${wless} không dây, và một đường đồng trục từ ISP. Nhấp vào cổng để tách nó thành ${gwParts.length} phần.</p>
    `,
    cam: { target: [ST.soho, 0.2, -0.8], az: -4, el: 52, dist: 46 }, lit: 'gateway', look: { doc: 1 }, scene: 'soho',
    fig: "Sơ đồ mạng",
  },
  {
    kicker: '2.3', title: "Chọn thiết bị đầu cuối", sub: "nâng cấp mạng của tôi",
    body: `
      <p class="lede">Nên thêm thiết bị đầu cuối nào tùy thuộc vào việc người dùng của nó cần làm gì.</p>
      ${tbl(['endpoint', 'examples', "lý tưởng cho"], [['computers', "máy tính để bàn, máy tính xách tay, máy chủ", "các tác vụ cần tính tương tác cao, đa nhiệm hoặc sức mạnh xử lý: tạo nội dung, phát triển phần mềm, phân tích dữ liệu"], ["Thiết bị IoT", "bộ điều nhiệt, thiết bị gia dụng, TV thông minh, hệ thống an ninh, vòng theo dõi sức khỏe, thiết bị giám sát y tế", "tự động hóa tác vụ, giám sát môi trường, phát phương tiện trực tuyến, điều khiển từ xa"], ["thiết bị di động", "điện thoại thông minh, máy tính bảng, máy chơi game cầm tay", "liên lạc linh hoạt khi di chuyển, nhập dữ liệu nhanh, truy cập ứng dụng di động"], ['specialized', "máy in và máy quét, điện thoại VoIP, thiết bị đầu cuối bán hàng (POS)", "tài liệu; cuộc gọi thoại qua Internet; giao dịch và hàng tồn kho"]])}
      <p>Các thiết bị <b>Internet vạn vật</b> (IoT) là những vật dụng hằng ngày có thể kết nối với các thiết bị khác và Internet. Thiết bị di động là các thiết bị đầu cuối nhỏ, nhẹ, kết nối không dây.</p>
      <p>Một người dựng video cần một máy tính; một cửa hàng cần thiết bị đầu cuối POS; một ngôi nhà muốn bật sưởi trước khi có người về cần một bộ điều nhiệt thông minh.</p>
    `,
    cam: { target: [ST.endpoints, 0.6, 0.2], az: -4, el: 32, dist: 34 }, lit: 'ep0', look: {}, scene: 'endpoints',
    fig: "Bốn loại thiết bị đầu cuối",
  },
  {
    kicker: '2.3', title: "Môi trường truyền dẫn", sub: "cáp hoặc không dây",
    body: `
      <p class="lede">Chọn môi trường cho một mạng LAN nghĩa là cân nhắc vị trí thiết bị, nhu cầu hiệu năng, độ dễ bị nhiễu, độ dễ lắp đặt và chi phí. Lựa chọn tốt nhất cân bằng hiệu năng, độ tin cậy và ngân sách của người dùng.</p>
      ${mediaTable}
      <p>Cáp <b>xoắn đôi</b> có loại <b>không vỏ chắn</b> (UTP) và loại <b>có vỏ chắn</b> (STP), chống nhiễu tốt hơn. Nó phù hợp với các thiết bị cần kết nối nhanh và ổn định hơn không dây: máy tính để bàn, máy in, NAS. Dùng STP ở nơi có EMI (nhiễu điện từ) cao, gần thiết bị điều hòa không khí, đèn huỳnh quang hoặc các thiết bị điện tử khác phát tín hiệu vô tuyến.</p>
      <p><b>Không dây</b> phù hợp với các thiết bị cần di động: điện thoại, máy tính bảng, máy tính xách tay, IoT. <b>Đồng trục</b> hợp với các mạng đã dùng đầu nối đồng trục, thường ở các tòa nhà cũ có Internet cáp. <b>Cáp quang</b> dành cho băng thông siêu cao, khả năng chống EMI hoàn toàn hoặc độ ổn định tối đa; nó hiếm khi được dùng bên trong các mạng LAN SOHO.</p>
      <p>Trong hình, mỗi môi trường truyền một xung đi qua một đèn huỳnh quang: nhiễu mạnh nhất ở không dây và UTP, yếu hơn ở STP và cáp đồng trục, và không có ở cáp quang.</p>
    `,
    cam: { target: [ST.media + 0.4, 0.6, 0.4], az: -4, el: 34, dist: 36 }, lit: 'fiber', look: {}, scene: 'media',
    fig: "Năm môi trường đi qua một nguồn EMI",
  },
  {
    kicker: '2.3', title: "Đánh địa chỉ động hay tĩnh", sub: "DHCP, hoặc một địa chỉ không bao giờ đổi",
    body: `
      <p class="lede">Địa chỉ IP <b>động</b> được gán tự động và có thể thay đổi khi thiết bị kết nối lại hoặc sau một khoảng thời gian định sẵn. Địa chỉ IP <b>tĩnh</b> giữ nguyên.</p>
      <p>Đánh địa chỉ động phù hợp với các mạng cần sự linh hoạt và dùng không gian địa chỉ hiệu quả. <b>DHCP</b> tự động hóa việc gán và cấu hình, chỉ cấp địa chỉ cho các thiết bị đang kết nối.</p>
      <p>Trong hình (giả định), bộ định tuyến cấp các địa chỉ từ ${M.POOL.net}.${M.POOL.first} đến ${M.POOL.net}.${M.POOL.last}, tổng cộng ${M.POOL.size}. Một máy tính xách tay, các điện thoại và một máy tính bảng của khách đến và đi; mỗi thiết bị nhận địa chỉ trống thấp nhất, và địa chỉ do một thiết bị trả lại sẽ được thiết bị kế tiếp dùng lại.</p>
      <p>Đánh địa chỉ tĩnh dành cho các thiết bị cần địa chỉ nhất quán: máy chủ, máy in, dịch vụ từ xa, hệ thống an ninh. Ở đây ${M.STATIC.map(s => (s[0] === 'NAS' ? s[0] : s[0].toLowerCase())).join(', ').replace(/, ([^,]*)$/, ' and $1')} giữ ${M.STATIC.map(s => s[1].split('.').pop()).join(', ').replace(/, ([^,]*)$/, ' and $1')}, nằm ngoài dải cấp phát. Động phù hợp với thiết bị di động hoặc tạm thời: máy tính bảng, máy tính xách tay, khách.</p>
      <p>Đánh địa chỉ động dễ hơn khi ít có hỗ trợ quản trị, nên phổ biến ở gia đình và văn phòng nhỏ. Đánh địa chỉ tĩnh cho phép kiểm soát chính xác, nhưng cần thiết lập thủ công và theo dõi cẩn thận để tránh xung đột địa chỉ IP.</p>
    `,
    cam: { target: [ST.dhcp + 0.4, 0.6, 0.2], az: -4, el: 34, dist: 36 }, lit: 'dyn', look: {}, scene: 'dhcp',
    fig: "Một dải DHCP và ba địa chỉ tĩnh",
  },
  {
    kicker: '2.4', title: "Kiểm tra gợi ý của AI", sub: "các tính năng nâng cao trên mạng của tôi",
    body: `
      <p class="lede">Công cụ AI có thể gợi ý thiết kế, cấu hình hoặc cách sửa cho mạng SOHO. Một câu lệnh (prompt) hữu ích cần nêu chi tiết: số người dùng, loại thiết bị, cách dùng Internet và ngân sách. Câu lệnh mơ hồ có thể dẫn đến lời khuyên không thực tế hoặc quá phức tạp.</p>
      <p>Gợi ý của AI có thể gồm những thiết bị không thực tế, cách thiết lập quá phức tạp và sơ đồ đánh địa chỉ IP sai. Một số gợi ý đúng về mặt kĩ thuật nhưng không phù hợp với mạng đang xét.</p>
      <p>Hãy đánh giá một gợi ý theo việc nó có đáp ứng nhu cầu về <b>hiệu năng</b>, <b>độ dễ thiết lập</b>, <b>vùng phủ sóng không dây</b> và <b>tính hiệu quả về chi phí</b> hay không. Nó nên giữ sự đơn giản mà một văn phòng nhỏ hay gia đình mong đợi, và phải thực tế, an toàn và dễ dùng.</p>
      <p>Trong hình (giả định), câu lệnh là ${M.AI.prompt.users} người dùng, ${M.AI.prompt.devices}, ngân sách $${M.AI.prompt.budget}. AI gợi ý một bộ chuyển mạch có quản lý 48 cổng, ba điểm truy cập gắn trần, một thiết bị tường lửa và một máy chủ giá rack: $${M.comma(M.AI.costS)}, trên ${M.AI.badNet}, đây không phải dải địa chỉ riêng. Một cổng không dây và một bộ chuyển mạch nhỏ, $${M.AI.costF}, đáp ứng mọi nhu cầu.</p>
    `,
    cam: { target: [ST.ai, 1.0, 0.2], az: -4, el: 26, dist: 42 }, lit: 'aisug', look: {}, scene: 'ai',
    fig: "Thiết kế của AI so với nhu cầu",
  },
  {
    kicker: '2.4', title: "Một máy chủ đa phương tiện", sub: "tệp cục bộ, game và phát trực tuyến",
    body: `
      <p class="lede"><b>Máy chủ đa phương tiện</b> là một thiết bị trên mạng phát nội dung tới các thiết bị khác, lưu các tệp dùng chung và lưu trữ các trò chơi nhiều người. Một máy chủ cục bộ cho bạn nhiều quyền kiểm soát hơn, truy cập nhanh hơn và riêng tư hơn so với dịch vụ đám mây hoặc đăng ký, và thường rẻ hơn.</p>
      <p>Để thiết lập một máy chủ:</p>
      <ol>
        <li><b>Chọn một thiết bị làm máy chủ</b>: một máy tính, máy chơi game hoặc NAS, có đủ sức mạnh xử lý, dung lượng lưu trữ và bộ nhớ để đáp ứng yêu cầu của các thiết bị khác. Kết nối nó vào mạng; nên dùng kết nối có dây để nhanh và ổn định.</li>
        <li><b>Cài đặt hoặc bật phần mềm chia sẻ tệp</b>: để phát phương tiện trực tuyến, lưu trữ game hoặc chia sẻ tệp.</li>
        <li><b>Lưu các tệp trên máy chủ</b>, trong các thư mục có tổ chức mà phần mềm máy chủ chia sẻ.</li>
        <li><b>Gán cho nó một địa chỉ IP tĩnh hoặc tên máy chủ</b>, để các thiết bị khác luôn tìm thấy nó.</li>
        <li><b>Xác minh</b>: kết nối từ một thiết bị khác và mở các tệp, phương tiện hoặc game được chia sẻ.</li>
      </ol>
      <p>Trong hình (giả định), một NAS có dây tại ${M.SERVER.ip} chia sẻ ${M.SERVER.folders.length} thư mục; TV phát một bộ phim, máy tính xách tay mở một tài liệu và máy chơi game tham gia một ván chơi.</p>
    `,
    cam: { target: [ST.server + 0.2, 0.8, 0.2], az: -4, el: 32, dist: 34 }, lit: 'nasbox', look: {}, scene: 'server',
    fig: "Một NAS làm máy chủ đa phương tiện",
  },
  {
    kicker: '2.5', title: "Lỗ hổng bảo mật", sub: "xác định nhu cầu bảo mật",
    body: `
      <p class="lede">Một mạng SOHO không có các biện pháp kiểm soát bảo mật thích hợp có nguy cơ bị <b>truy cập trái phép</b>, <b>lộ hoặc mất dữ liệu nhạy cảm</b>, và <b>gián đoạn dịch vụ</b> như Internet, chia sẻ tệp hoặc in ấn. Mật khẩu yếu, cấu hình mặc định và thiết bị không được giám sát làm tăng nguy cơ.</p>
      <p>Bộ định tuyến và điểm truy cập để nguyên tên người dùng, mật khẩu hoặc cài đặt <b>mặc định</b>, vốn được biết rộng rãi hoặc dễ đoán, cho phép đối thủ vào để thay đổi cấu hình mạng hoặc vô hiệu hóa các biện pháp kiểm soát bảo mật.</p>
      <p>Các thiết bị không được cập nhật hay bảo mật, với <b>firmware lỗi thời</b>, hoặc các <b>thiết bị không đáng tin cậy</b> có lỗ hổng đã biết, có thể dẫn đến mất dữ liệu, thiết bị bị xâm phạm hoặc nhiễm phần mềm độc hại.</p>
      <p>Khi đã vào được, đối thủ có thể <b>di chuyển ngang</b> sang các hệ thống và thiết bị khác, thường thông qua các thiết bị IoT không an toàn hoặc các thiết bị khách lạ có thông tin đăng nhập yếu hay không được giám sát. Trong hình, một đối thủ vào được một camera thông minh vẫn còn ${M.LATERAL.weak}, và từ đó di chuyển sang máy tính xách tay rồi NAS: một mạng, không có gì cản đường.</p>
    `,
    cam: { target: [ST.lateral - 0.6, 0.4, 0.2], az: -4, el: 38, dist: 40 }, lit: 'attack', look: { ctl: 0 }, scene: 'lateral',
    fig: "Di chuyển ngang từ một camera",
  },
  {
    kicker: '2.5', title: "Các biện pháp kiểm soát bảo mật", sub: "giảm thiểu các lỗ hổng",
    body: `
      <p class="lede">Để chọn một biện pháp kiểm soát, trước tiên hãy xác định lỗ hổng và nó có thể ảnh hưởng thế nào đến dữ liệu, thiết bị hoặc dịch vụ. Các lỗ hổng SOHO thường đến từ cấu hình sai, phần mềm lỗi thời hoặc thiết bị không an toàn.</p>
      ${tbl(['vulnerability', 'controls'], [["cấu hình mặc định trên bộ định tuyến và điểm truy cập", "đổi thông tin đăng nhập mặc định; bật mã hóa không dây WPA2 hoặc WPA3; tắt WPS"], ['firmware', "cài các bản cập nhật firmware thường xuyên, để có các bản vá bảo mật; bật cập nhật tự động nếu có"], ["Thiết bị IoT", "đổi thông tin đăng nhập mặc định của chúng; vá firmware và phần mềm thường xuyên; cô lập chúng trên một phân đoạn mạng tách biệt với các thiết bị và dữ liệu quan trọng, để hạn chế di chuyển ngang"], ["thiết bị lạ", "một mạng khách tách biệt với mạng chính: khách truy cập được Internet, các thiết bị và dữ liệu nội bộ vẫn được cô lập"]])}
      <p>Trong hình, cùng cuộc tấn công đó gặp các biện pháp kiểm soát: các thiết bị IoT nằm trong phân đoạn riêng của chúng và khách nằm trong mạng riêng của họ. Ngay cả từ camera, đối thủ cũng không đi xa hơn rìa của phân đoạn; nếu mật khẩu mặc định của camera được đổi, nó đã không vào được ngay từ đầu.</p>
    `,
    cam: { target: [ST.lateral - 0.6, 0.4, 0.2], az: -4, el: 38, dist: 40 }, lit: 'segwall', look: { ctl: 1 }, scene: 'lateral',
    fig: "Cùng mạng đó, được phân đoạn",
  },
  {
    kicker: '2.6', title: "Tường lửa và phân đoạn", sub: "áp dụng phòng thủ",
    body: `
      <p class="lede"><b>Tường lửa</b> và <b>phân đoạn mạng</b> là các biện pháp kiểm soát kĩ thuật hạn chế truy cập trái phép bằng cách giới hạn luồng lưu lượng đi qua mạng.</p>
      <p>Cùng nhau, chúng tạo ra các <b>vùng</b> bảo mật, chẳng hạn lưu lượng của khách được tách khỏi các hệ thống nội bộ, giúp ngăn phần mềm độc hại hoặc đối thủ di chuyển ngang.</p>
      <p>Tường lửa giới hạn lưu lượng được phép vào hoặc ra khỏi mạng bằng cách áp dụng các <b>quy tắc</b> đánh giá địa chỉ IP, cổng và giao thức. Cho phép càng ít lưu lượng thì càng ít nguy cơ lộ dữ liệu. Tường lửa kiểm tra một gói tin theo các quy tắc từ trên xuống, và quy tắc đầu tiên khớp sẽ quyết định; quy tắc cuối cùng từ chối mọi thứ còn lại. Các quy tắc trong hình (giả định):</p>
      ${ruleTable}
      <p><b>Phân đoạn</b> chia một mạng thành các phân đoạn nhỏ hơn: nó cô lập các thiết bị và dữ liệu nhạy cảm hoặc có rủi ro cao, giảm lưu lượng không cần thiết và tạo ra các vùng bảo mật riêng biệt.</p>
    `,
    cam: { target: [ST.firewall + 0.6, 0.8, 0.2], az: -4, el: 30, dist: 36 }, lit: 'fwrules', look: {}, scene: 'firewall',
    fig: "Một tường lửa áp dụng các quy tắc của nó",
  },
  {
    kicker: '2.6', title: "Nhóm các thiết bị", sub: "phân đoạn để có hiệu năng và bảo mật",
    body: `
      <p class="lede">Phân đoạn nhóm các thiết bị vào các vùng theo vai trò chung, mức rủi ro bảo mật hoặc nhu cầu hiệu năng. Hãy cân nhắc chức năng của từng thiết bị, các rủi ro bảo mật và yêu cầu hiệu năng của nó.</p>
      ${tbl(["nhóm theo", 'to', "ví dụ"], [['role', "đơn giản hóa việc khắc phục sự cố và mở rộng", "hệ thống camera an ninh; thiết bị phương tiện (máy chơi game, máy chủ phát trực tuyến); thiết bị gia đình (máy tính xách tay, máy tính bảng, điện thoại)"], ["mức rủi ro", "cô lập các thiết bị dễ bị tấn công hoặc không đáng tin cậy, để các mối đe dọa không lan ra", "máy tính và máy chủ văn phòng cần bảo mật cao; thiết bị IoT (bộ điều nhiệt, loa, TV thông minh), thường dễ bị tấn công; thiết bị của khách trên một phân đoạn không dây riêng"], ["nhu cầu hiệu năng", "ưu tiên lưu lượng băng thông cao hoặc độ trễ thấp", "máy chơi game và máy tính để chơi trực tuyến; máy chủ phương tiện để phát trực tuyến; thiết bị để chỉnh sửa hoặc kết xuất video từ xa"], ["loại người dùng", "giảm lưu lượng không cần thiết và đơn giản hóa kiểm soát truy cập", "các phòng ban văn phòng như kinh doanh và kế toán; giáo viên, học sinh và kĩ thuật viên"]])}
      <p>Hình này nhóm cùng ${M.ZDEV.length} thiết bị (giả định) ${M.GROUPINGS.map(g => `by ${g.by}`).join(', then ')}. Một thiết bị có thể thuộc các vùng khác nhau theo các kế hoạch khác nhau: TV thông minh là thiết bị phương tiện xét theo vai trò, là thiết bị IoT thường dễ bị tấn công xét theo rủi ro, và là thiết bị phát trực tuyến xét theo hiệu năng.</p>
    `,
    cam: { target: [ST.zones, 0.4, 0.4], az: -4, el: 40, dist: 44 }, lit: 'zpads', look: {}, scene: 'zones',
    fig: "Cùng các thiết bị, được nhóm theo ba cách",
  },
];

const at = (s, k) => M.T(s, k);
const ledWord = { steady: "sáng đều (xanh lá)", flash: "nhấp nháy (xanh lá)", red: 'red', off: 'unlit' };
export const PLATES = {
  net: { text: "Một mạng SOHO: một mạng LAN cho vài người dùng, sau một kết nối tới ISP.", facts: () => [['endpoints', M.ENDPOINTS0.length], ["liên kết có dây", wired], ["liên kết không dây", wless]] },
  gateway: { text: `Một cổng không dây: một thiết bị kết hợp ${gwParts.join(', ').replace(/, ([^,]*)$/, ' and $1')}.`, facts: () => [["Địa chỉ IP", S('gw').ip], ["địa chỉ MAC", S('gw').mac]] },
  flows: { text: "Lưu lượng cùng dùng mạng một lúc: một điện thoại trên Internet, một lệnh in, một tệp được lưu vào NAS.", facts: () => M.FLOWS.map(f => [S(f[0]).name, `to ${S(f[f.length - 1]).name}`]) },
  sw4: { text: "Một bộ chuyển mạch: nó kết nối các thiết bị có dây và quản lý lưu lượng trong mạng LAN. Mỗi cổng có một đèn báo.", facts: () => [['ports', M.LIGHTS.ports]] },
  leds: { text: "Đèn báo: xanh lá sáng đều hoặc nhấp nháy là bình thường; đỏ hoặc cam có thể là sự cố phần cứng hoặc lỗi kết nối; tắt có thể là cổng hoặc cáp hỏng, hoặc cáp bị rút ra.", facts: s => { const t = at(s, 'lights'); return Array.from({ length: M.LIGHTS.ports }, (_, p) => [`port ${p + 1}`, ledWord[M.ledAt(p, t)]]); } },
  cables: { text: "Cáp Ethernet tới bốn máy tính. Các cách sửa thông thường: cắm lại cáp bị lỏng, thay cáp hỏng, thử cổng khác.", facts: () => M.LIGHTS.events.map(e => [`port ${e.port + 1}`, e.fixWith]) },
  pinger: { text: "Máy tính xách tay, điểm truy cập và cổng nằm giữa nó và Internet.", facts: s => [['connection', M.PING.runs[M.pingAt(at(s, 'ping')).r].how]] },
  echo: { text: `Mỗi yêu cầu echo đi tới ${M.PING.host} và phản hồi của nó quay lại; chuyến đi về được đo thời gian. Một yêu cầu không có phản hồi kịp thời là bị mất.`, facts: s => { const p = M.pingAt(at(s, 'ping')), st = M.PING_STATS[p.r]; return [['average', `${st.avg} ms`], ['loss', `${st.loss}%`], ['verdict', st.avg > M.PING.slow || st.loss > M.PING.lossOk ? "nghẽn mạng hoặc sự cố phần cứng" : 'healthy']]; } },
  pingcli: { text: "Dấu nhắc lệnh: phản hồi cho mỗi yêu cầu, rồi đến thống kê.", facts: s => { const st = M.PING_STATS[M.pingAt(at(s, 'ping')).r]; return [['sent', st.sent], ['received', st.received], ['lost', `${st.lost} (${st.loss}%)`]]; } },
  ipclaptop: { text: "Một máy tính xách tay không có địa chỉ đúng: nó không liên lạc được với máy chủ DHCP.", facts: s => [['address', M.ipcAt(at(s, 'ipcfg')).k >= 3 ? M.IPC.ip : M.IPC.apipa]] },
  dhcpsrv: { text: "Máy chủ DHCP của bộ định tuyến, thứ tự động hóa việc gán và cấu hình IP.", facts: () => [['gives', `${M.IPC.ip} / ${M.IPC.mask}`], ['gateway', M.IPC.gw]] },
  ipccli: { text: "ipconfig hiển thị cấu hình IP. Địa chỉ trong 169.254.x.x là APIPA: chưa có địa chỉ nào được gán. /release và /renew yêu cầu DHCP lại.", facts: s => { const k = M.ipcAt(at(s, 'ipcfg')).k; return [['command', ['ipconfig', "ipconfig /release", "ipconfig /renew", 'ipconfig', `ping ${M.PING.host}`][k]], ['address', k >= 3 ? M.IPC.ip : k >= 1 ? 'none' : M.IPC.apipa]]; } },
  lease: { text: "Câu trả lời của máy chủ DHCP: một địa chỉ, một mặt nạ mạng con và một cổng mặc định.", facts: () => [["Địa chỉ IPv4", M.IPC.ip], ["mặt nạ mạng con", M.IPC.mask], ["cổng kết nối mặc định", M.IPC.gw]] },
  nic: { text: "Một card giao tiếp mạng: thứ mà thiết bị cần để kết nối với mạng. Địa chỉ MAC của nó được ghi cứng vào trong.", facts: () => [["địa chỉ MAC", M.MAC], ['bits', M.MAC_BITS]] },
  oui: { text: "Nửa đầu: Organizationally Unique Identifier, xác định nhà sản xuất.", facts: () => [['OUI', M.MAC_BYTES.slice(0, 3).join(':')], ['bits', M.MAC_BITS / 2]] },
  devid: { text: "Nửa sau: xác định thiết bị cụ thể.", facts: s => { const k = M.macAt(at(s, 'mac')).k, b = M.MAC_BYTES[k]; return [["phần thiết bị", M.MAC_BYTES.slice(3).join(':')], [`byte ${b}`, `${parseInt(b, 16)} = ${M.toBits(parseInt(b, 16))}`]]; } },
  camsw: { text: "Một bộ chuyển mạch: nó học địa chỉ MAC nào nằm ở cổng nào và chỉ chuyển tiếp dữ liệu tới đó.", facts: () => [["cổng đang dùng", M.CAM.length]] },
  camhosts: { text: "Ba thiết bị, mỗi thiết bị ở cổng riêng, mỗi thiết bị có địa chỉ MAC riêng.", facts: () => M.CAM.map(([d, m]) => [d, m]) },
  frame: { text: "Dữ liệu từ thiết bị này đến thiết bị khác. Bộ chuyển mạch đọc địa chỉ MAC đích.", facts: s => { const c = M.camAt(at(s, 'cam')); return [['from', c.from], ['to', c.to], ["ra khỏi cổng", M.CAM.find(r => r[0] === c.to)[2]]]; } },
  camtable: { text: "Bảng CAM (bộ nhớ định địa chỉ theo nội dung): địa chỉ MAC tới cổng.", facts: s => { const c = M.camAt(at(s, 'cam')), r = M.CAM.find(x => x[0] === c.to); return [["đã tra cứu", r[1]], ['port', r[2]]]; } },
  bits: { text: "Một địa chỉ IPv4: 32 bit, trong bốn octet 8 bit.", facts: s => { const k = M.ipv4At(at(s, 'ipv4')).k, b = M.IPV4_BITS.split('.')[k]; return [[`octet ${k + 1}`, b], ['decimal', M.fromBits(b)]]; } },
  octetbox: { text: "Mỗi octet được viết thành một số thập phân từ 0 đến 255, bốn số ngăn cách bằng dấu chấm.", facts: () => [["thập phân có dấu chấm", M.IPV4]] },
  ipblocks: { text: "Địa chỉ, từng octet một.", facts: s => { const [ip, mk] = M.MASKED[M.maskAt(at(s, 'mask')).k]; return [['address', ip], ["ID mạng", M.networkId(ip, mk)]]; } },
  maskblocks: { text: "Mặt nạ mạng con: các octet 255 của nó là bit mạng, các octet 0 là bit máy chủ.", facts: s => { const [, mk] = M.MASKED[M.maskAt(at(s, 'mask')).k], c = M.CLASSES.find(x => x.mask === mk); return [['mask', mk], ['class', c.cls], ["địa chỉ máy chủ", M.comma(c.hosts)]]; } },
  lanpad: { text: "Mạng LAN: các thiết bị của nó có địa chỉ riêng, không thể truy cập trực tiếp từ bên ngoài.", facts: () => [['laptop', M.KINDS.lan]] },
  edge: { text: "Bộ định tuyến: địa chỉ công cộng của nó, do ISP cấp, là địa chỉ mà Internet nhìn thấy.", facts: () => [["địa chỉ công cộng", M.KINDS.pub]] },
  inet: { text: "Internet, nơi các bộ định tuyến loại bỏ mọi dữ liệu gửi đến địa chỉ IP riêng.", facts: () => [["máy chủ web", M.KINDS.web]] },
  kpk: { text: "Ba chuyến đi: ra web, vào từ Internet tới một địa chỉ riêng, và tới địa chỉ loopback.", facts: s => { const k = M.kindsAt(at(s, 'kinds')).k; return [['now', ["đi ra qua địa chỉ công cộng", "bị loại bỏ: đích là địa chỉ riêng", `${M.LOOPBACK}: chính máy tính xách tay`][k]]]; } },
  arplan: { text: "Một mạng cục bộ: một bộ chuyển mạch và bốn thiết bị.", facts: () => [['devices', M.ARP.hosts.length + 1]] },
  arpreq: { text: "Yêu cầu ARP, gửi tới mọi thiết bị: “ai có địa chỉ IP này?”", facts: () => [["hỏi về", M.ARP.target[1]], ['from', M.ARP.from[1]]] },
  arprep: { text: "Phản hồi ARP, từ thiết bị duy nhất có địa chỉ IP đó: địa chỉ MAC của nó.", facts: () => [[M.ARP.target[1], M.ARP.target[2]]] },
  ...Object.fromEntries(M.ENDPOINTS.map((g, i) => [`ep${i}`, { text: `${g.group[0].toUpperCase()}${g.group.slice(1)}: lý tưởng cho ${g.ideal}.`, facts: () => g.kinds.map(([, n], j) => [`${j + 1}`, n]) }])),
  ...Object.fromEntries(M.MEDIA.map(m => [m.id, { text: `${m.name}. ${m.emi[0].toUpperCase()}${m.emi.slice(1)}.`, facts: () => [['cost', m.cost], ['installation', m.install], ['speed', m.speed]] }])),
  emi: { text: "Một đèn huỳnh quang: nguồn gây nhiễu điện từ (EMI), giống thiết bị điều hòa không khí hay các thiết bị điện tử phát tín hiệu vô tuyến.", facts: () => [["bị ảnh hưởng nặng nhất", "không dây và UTP"], ['immune', "cáp quang"]] },
  dhcpsrv2: { text: `Máy chủ DHCP của bộ định tuyến và dải cấp phát của nó: ${M.POOL.net}.${M.POOL.first}–${M.POOL.last}.`, facts: s => [['pool', M.POOL.size], ["đang được cấp", M.leasesAt(at(s, 'dhcp')).size]] },
  dyn: { text: "Địa chỉ động: chỉ cấp cho các thiết bị đang kết nối, và được dùng lại khi chúng rời đi.", facts: s => [...M.leasesAt(at(s, 'dhcp'))].map(([d, n]) => [d, `${M.POOL.net}.${n}`]) },
  static: { text: "Địa chỉ tĩnh: đặt thủ công, nằm ngoài dải cấp phát, để các thiết bị này luôn được tìm thấy ở cùng một chỗ.", facts: () => M.STATIC.map(([d, ip]) => [d, ip]) },
  aiprompt: { text: "Một câu lệnh tốt nêu rõ người dùng, thiết bị, cách dùng Internet và ngân sách.", facts: () => [['users', M.AI.prompt.users], ['devices', M.AI.prompt.devices], ['budget', `$${M.AI.prompt.budget}`]] },
  aisug: { text: `Gợi ý của AI: đúng về mặt kĩ thuật cho một văn phòng lớn, nhưng quá phức tạp và vượt ngân sách ở đây, và ${M.AI.badNet} không phải dải địa chỉ riêng.`, facts: () => [['cost', `$${M.comma(M.AI.costS)}`], ['devices', M.AI.suggested.length]] },
  aifit: { text: "Cái phù hợp: một cổng không dây và một bộ chuyển mạch nhỏ. Đơn giản, thực tế và trong ngân sách.", facts: () => [['cost', `$${M.AI.costF}`], ['devices', M.AI.fit.length]] },
  nasbox: { text: "Máy chủ: một NAS, nối có dây vào mạng, có địa chỉ tĩnh và các thư mục được chia sẻ.", facts: s => { const k = M.serverAt(at(s, 'server')).k; return [["Địa chỉ IP", M.SERVER.ip], ["tên máy chủ", M.SERVER.name], ["các bước đã xong", `${k} of ${M.SERVER.steps.length}`]]; } },
  clients: { text: "Các thiết bị khác trong mạng, truy cập phương tiện, tệp và game được chia sẻ.", facts: () => M.SERVER.clients.map(([c, f]) => [c, f]) },
  streams: { text: "Xác minh: các thiết bị khác truy cập được máy chủ và mở những gì nó chia sẻ.", facts: () => M.SERVER.clients.map(([c, f]) => [c, f]) },
  latnet: { text: "Một mạng gia đình: một bộ định tuyến, một máy tính xách tay và một NAS, các thiết bị IoT và điện thoại của một vị khách.", facts: () => [["Thiết bị IoT", M.LATERAL.iot.join(', ')], ["thiết bị chính", M.LATERAL.main.join(', ')], ['guest', M.LATERAL.guest.join(', ')]] },
  attack: { text: "Đường đi của đối thủ: vào qua một thiết bị IoT yếu, rồi di chuyển ngang tới phần còn lại.", facts: s => { const d = M.latAt(at(s, 'lateral')).d; return [['reached', M.LATERAL.hops[Math.min(M.LATERAL.hops.length - 1, Math.floor(d + 1e-6))]], ["đường vào", M.LATERAL.weak]]; } },
  segwall: { text: "Các biện pháp kiểm soát: thiết bị IoT được cô lập trên phân đoạn riêng, một mạng khách riêng biệt, và thông tin đăng nhập mặc định đã được đổi.", facts: () => [["phân đoạn IoT", "tách biệt với các thiết bị quan trọng"], ['guests', "mạng riêng của họ"], ['Wi-Fi', "WPA3, tắt WPS"]] },
  fwall: { text: "Tường lửa, nằm giữa mạng LAN và Internet.", facts: () => [['rules', M.RULES.length]] },
  fwrules: { text: "Các quy tắc, được kiểm tra từ trên xuống; quy tắc đầu tiên khớp sẽ quyết định.", facts: s => { const f = M.fwAt(at(s, 'firewall')); return [['packet', `${f.p[0]} ${f.p[1]} ${f.p[2]}`], ['matched', `rule ${f.rule + 1}`], ['action', M.RULES[f.rule][0]]]; } },
  fwpk: { text: "Các gói tin gặp tường lửa, mỗi gói có một hướng, một giao thức và một cổng.", facts: () => M.FW_PACKETS.map((p, i) => [`${i + 1}`, `${p.join(' ')}: ${M.RULES[M.ruleFor(p)][0]}`]) },
  zpads: { text: "Các vùng: nhóm thiết bị trên các phân đoạn riêng của chúng.", facts: s => { const g = M.GROUPINGS[M.zonesAt(at(s, 'zones')).k]; return [["nhóm theo", g.by], ...g.zones.map(([z, ds]) => [z, ds.length])]; } },
  zdevs: { text: `Cùng ${M.ZDEV.length} thiết bị đó theo từng kế hoạch.`, facts: () => [['devices', M.ZDEV.length]] },
};
