// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const E = M.EVENT, [P, S, G] = M.SEGS, TR = M.TR, SB = M.SUB, A = M.SUB_A, B = M.SUB_B, PL = M.POOL;
const code = s => `<code>${s}</code>`;
const oct = a => a.split('.').map(M.octBits).join('.');
// whole sentences, one per case, so each translates as a sentence
const verdict = p => {
  const [a, b, c] = M.CMP, s1 = M.sameNet(a, b, p), s2 = M.sameNet(a, c, p);
  return s1 && s2 ? `${b} và ${c} đều nằm trên cùng mạng với ${a}` : s1 ? `${b} nằm trên cùng mạng với ${a}, còn ${c} thì không`
    : s2 ? `${b} nằm trên mạng khác với ${a}, còn ${c} nằm trên cùng mạng đó` : `${b} và ${c} đều nằm trên mạng khác với ${a}`;
};
const aclTable = rules => tbl(['rule', 'action', 'direction', 'protocol', 'port', 'from'], rules.map(([n, a, pr, p]) => [n, a, 'inbound', pr, p, 'ALL']));
const firstHit = (proto, port) => M.ACL[M.firstMatch(M.ACL, proto, port)];

export const PAGES = [
  {
    kicker: "Chương 3", title: "Quản lý nhiều kết nối", sub: "lập kế hoạch, xây dựng, bảo mật và sửa lỗi một mạng LAN được phân đoạn",
    body: `
      <p class="lede">Một trường học tổ chức giải đấu game: người chơi, huấn luyện viên, nhân viên, giám khảo và khán giả, tất cả trên cùng một mạng, với một buổi phát trực tuyến không được phép đứt.</p>
      <p>Một mạng phẳng duy nhất sẽ đặt điện thoại của khán giả ngay cạnh máy chủ chạy buổi phát. Vì vậy mạng được <b>phân đoạn</b>: người chơi, nhân viên và khách mỗi bên có một phần riêng, với dải địa chỉ riêng, nối với nhau bằng một bộ định tuyến.</p>
      <p>Trong hình (một sự kiện giả định), máy của một người chơi gửi đến máy phát trực tuyến: qua bộ chuyển mạch của người chơi, lên bộ định tuyến, rồi xuống bộ chuyển mạch của nhân viên. Sau đó điện thoại của một vị khách ra Internet qua mạng không dây riêng của họ, không bao giờ chạm đến phân đoạn của nhân viên.</p>
      <p>Đây là Đơn vị 3 của AP Networking, đơn vị thứ ba trong bốn đơn vị: từ một thiết bị (Đơn vị 1) và một mạng văn phòng nhỏ hoặc mạng gia đình (Đơn vị 2) đến một <b>mạng cục bộ có nhiều phân đoạn</b>, trước khi tới các mạng toàn cầu của Đơn vị 4. Đơn vị này lập kế hoạch cho một mạng (3.1), xây dựng nó bằng bộ chuyển mạch và các cấu trúc liên kết (3.2), cấu hình và kiểm tra địa chỉ cùng truy cập không dây (3.3), bảo mật ranh giới của nó (3.4) và lưu lượng của nó (3.5), rồi lập tài liệu và khắc phục sự cố cho nó (3.6).</p>`,
    cam: { target: [ST.lan + 4.6, 0.4, 0.6], az: -6, el: 36, dist: 77 }, lit: 'lanpk', look: { ai: 0, doc: 0 }, scene: 'lan',
    fig: "Một mạng sự kiện được phân đoạn",
  },
  {
    kicker: '3.1', title: "Chọn các thiết bị đầu cuối", sub: "thiết bị phụ thuộc vào vai trò của người dùng",
    body: `
      <p class="lede">Các thiết bị mà một mạng phân đoạn cần phụ thuộc vào từng <b>vai trò người dùng</b> và <b>hiệu năng</b> cần có. Thường cần nhiều loại thiết bị khác nhau.</p>
      ${tbl(["vai trò tại sự kiện", 'device', 'because'], M.ROLES.map(([r, d, w]) => [r, d, w]))}
      <p><b>Máy tính xách tay</b> phù hợp với người dùng làm việc trên nhiều nền tảng chạy trên trình duyệt, gõ phím nhiều, hoặc làm nhiều việc cùng lúc giữa các ứng dụng. <b>Máy tính bảng và điện thoại thông minh</b> phù hợp để truy cập di động vào biểu mẫu hoặc bảng điều khiển, xem và cập nhật dữ liệu nhanh chóng.</p>
      <p>Khi tốc độ khung hình cao và độ trễ đầu vào thấp là quan trọng (thể thao điện tử, các cuộc thi an ninh mạng, dựng và kết xuất video, phân tích dữ liệu lớn), công việc cần <b>máy chơi game, máy tính để bàn hoặc máy tính xách tay hiệu năng cao</b>.</p>
      <p><b>Máy trạm quản lý và máy chủ cục bộ</b> nên là máy tính để bàn hoặc máy tính xách tay hiệu năng cao có <b>cổng Ethernet có dây</b>, để truy cập ổn định, nhất quán vào các công cụ quản trị như lưu trữ tệp và phát trực tuyến. Các thanh trong hình cho thấy hiệu năng mà mỗi vai trò cần.</p>`,
    cam: { target: [ST.roles + 0.4, 0.8, 0.2], az: -4, el: 26, dist: 42 }, lit: 'rolesHi', look: {}, scene: 'roles',
    fig: "Một thiết bị cho mỗi vai trò",
  },
  {
    kicker: '3.1', title: "Có dây hay không dây, và bao nhiêu", sub: "các điểm truy cập, cổng bộ chuyển mạch, một bộ định tuyến",
    body: `
      <p class="lede">Một thiết bị dùng kiểu kết nối nào phụ thuộc vào chức năng chính của nó và hiệu năng nó cần.</p>
      <p><b>Không dây</b> cho phép truy cập dễ mở rộng cho nhiều thiết bị. Dùng nó cho một <b>mạng khách</b> (khách tham quan cần truy cập Internet cơ bản nhưng không được tới tài nguyên nội bộ), một <b>mạng nội bộ</b> cho người dùng thông thường, và một <b>mạng quản trị</b> để truy cập di động an toàn vào các công cụ và dữ liệu quản trị.</p>
      <p>Một điểm truy cập không dây (<b>WAP</b>) thường hỗ trợ ${M.WAP.mobileLo}–${M.WAP.mobileHi} thiết bị di động hoặc tối đa ${M.WAP.computers} máy tính để bàn hoặc máy tính xách tay. Cường độ tín hiệu giảm theo khoảng cách và vật cản như tường hoặc nhiễu điện từ (EMI), nên các không gian rộng hoặc có hình dạng bất thường có thể cần nhiều WAP. Với kế hoạch ${M.WAP.mobileLo} cho mỗi WAP, ${E.phones} điện thoại của khán giả trong sự kiện cần ${E.phones} ÷ ${M.WAP.mobileLo} = ${M.WAPS_GUEST} WAP (${M.WAPS_GUEST_HI} ở mức ${M.WAP.mobileHi} mỗi WAP); máy tính xách tay của nhân viên và máy tính bảng của giám khảo cần thêm ${M.WAPS_STAFF}.</p>
      <p><b>Có dây</b> dành cho các thiết bị cần độ tin cậy cao, độ trễ thấp hoặc truyền lượng dữ liệu lớn: các máy chơi game của người chơi, cùng các máy trạm quản lý, máy chủ và thiết bị phát trực tuyến. Mỗi kết nối có dây cần một <b>cổng trên bộ chuyển mạch</b>, nên hãy đếm các thiết bị có dây, các cổng trên mỗi bộ chuyển mạch, các sợi cáp (số lượng và chiều dài) và các bộ chuyển mạch:</p>
      ${tbl(['', 'count'], [["thiết bị có dây", `${E.gaming} + ${E.server} + ${E.stream} + ${E.mgmt} = ${M.WIRED}`], ["các WAP, mỗi WAP một cổng", M.WAPS], ["số cổng cần dùng", M.PORTS], [`số cổng trống trên mỗi bộ chuyển mạch ${M.SW.ports} cổng (1 cổng uplink)`, M.SW_FREE], ['switches', `⌈${M.PORTS} ÷ ${M.SW_FREE}⌉ = ${M.SWITCHES}`]])}
      <p><b>Bộ định tuyến</b> nối các phân đoạn và chuyển dữ liệu giữa chúng theo địa chỉ IP. Mọi thiết bị trong một mạng phân đoạn được cấp một <b>cổng kết nối mặc định</b>, chính là bộ định tuyến, để có thể gửi đến các phân đoạn khác hoặc ra Internet.</p>`,
    cam: { target: [ST.count - 0.6, 0.6, 0.4], az: -4, el: 32, dist: 46 }, lit: 'switches', look: {}, scene: 'count',
    fig: "Đếm WAP, cổng và bộ chuyển mạch",
  },
  {
    kicker: '3.2', title: "Dữ liệu di chuyển qua các phân đoạn như thế nào", sub: "bộ chuyển mạch hay cổng kết nối: host quyết định",
    body: `
      <p class="lede">Một <b>mạng phân đoạn</b> chia các thiết bị thành nhiều nhóm để cải thiện hiệu năng, khả năng quản lý và bảo mật. Mỗi phân đoạn có dải địa chỉ IP riêng, thường dành cho một loại người dùng, một chức năng hoặc một tài nguyên. Phân đoạn có thể được tạo về mặt vật lý, bằng phần cứng, hoặc về mặt logic, bằng cấu hình phần mềm.</p>
      <p>Để gửi dữ liệu, một host tạo một <b>gói tin</b> có tiêu đề chứa địa chỉ IP nguồn, địa chỉ IP đích và các thông tin khác để định tuyến nó. Host so sánh địa chỉ IPv4 và mặt nạ mạng con của chính nó với đích:</p>
      <p>Nếu đích nằm trên <b>cùng phân đoạn</b>, dữ liệu đi thẳng đến <b>địa chỉ MAC</b> của đích qua một bộ chuyển mạch. Trong hình, ${TR.src}/${TR.p} gửi đến ${TR.near}: cùng một mạng, nên bộ chuyển mạch chuyển nó đi.</p>
      <p>Nếu đích nằm trên một <b>mạng hoặc phân đoạn khác</b>, dữ liệu đi đến <b>cổng kết nối mặc định</b>, tức bộ định tuyến (${TR.gw}). <b>Bảng định tuyến</b> của bộ định tuyến liệt kê các đường mà gói tin có thể đi; nó so sánh địa chỉ đích với các mục của mình và chuyển tiếp gói tin đến một bộ chuyển mạch trên đúng phân đoạn, bộ chuyển mạch này chuyển nó đi. ${TR.far} khớp với ${M.RTABLE[M.lookup(TR.far)][0]}, nên nó đi ra qua ${M.RTABLE[M.lookup(TR.far)][1]}:</p>
      ${tbl(['destination', "gửi đến"], M.RTABLE)}`,
    cam: { target: [ST.travel - 1.0, 1, 0], az: -4, el: 30, dist: 42 }, lit: 'rtable', look: {}, scene: 'travel',
    fig: "Cùng phân đoạn, phân đoạn khác",
  },
  {
    kicker: '3.2', title: "Các cách phân đoạn", sub: "phần cứng, VLAN, mạng con, SSID",
    body: `
      <p class="lede">Hãy nhóm các thiết bị, ứng dụng và dịch vụ theo <b>độ nhạy cảm</b>, <b>yêu cầu truy cập</b> và <b>nhu cầu lưu lượng</b> của chúng. Tách riêng truy cập của khách, thiết bị IoT, máy trạm người dùng và dịch vụ nội bộ giúp giảm nghẽn do các thông điệp quảng bá và hạn chế khả năng di chuyển ngang của kẻ tấn công.</p>
      ${tbl(['method', 'how', "dùng khi"], [
        ['physical', "các bộ chuyển mạch, bộ định tuyến hoặc hệ thống cáp riêng tạo nên các mạng con cô lập", "cần cô lập và bảo mật tối đa: các vùng hạn chế, các phòng ban riêng. Mạnh, nhưng phức tạp và tốn kém hơn"],
        ['VLANs', "các cổng trên một bộ chuyển mạch được gán cho các LAN ảo khác nhau", "các phòng ban, loại thiết bị hoặc vai trò người dùng dùng chung phần cứng; không cần thêm phần cứng"],
        ['subnetting', "một mạng lớn được chia thành các dải địa chỉ nhỏ hơn", "tường lửa phải thực thi quy tắc giữa các nhóm IP, hoặc cần khoanh vùng các gói quảng bá"],
        ["nhiều SSID", "mỗi tên mạng không dây được đưa vào VLAN hoặc mạng con riêng của nó", "các nhóm như nhân viên và khách cần truy cập không dây riêng"]])}
      <p>Bên trái hình là văn phòng của khung chương trình: máy tính, điện thoại VoIP và máy in trên một <b>bộ chuyển mạch có quản lý</b>, các cổng của chúng nằm trong ${M.VLANS.length} VLAN (${M.VLANS.map(v => `${v.id} ${v.name}`).join(', ')}). Chúng dùng chung phần cứng, nhưng khung của mỗi VLAN chỉ đến các cổng của chính nó.</p>
      <p>Bên phải là một phòng lab thử nghiệm có bộ chuyển mạch và bộ định tuyến riêng, không đi cáp tới bất kì thứ gì khác: <b>phân đoạn vật lý</b>, như trong ví dụ về trường đại học của khung chương trình.</p>`,
    cam: { target: [ST.seg + 1.2, 0.6, 0.6], az: -4, el: 32, dist: 40 }, lit: 'vlans', look: {}, scene: 'seg',
    fig: "các VLAN trên một bộ chuyển mạch; một phòng lab riêng",
  },
  {
    kicker: '3.2', title: "Các cấu trúc liên kết có dây", sub: "hình sao, hình lưới và kết hợp",
    body: `
      <p class="lede">Một <b>cấu trúc liên kết</b> (topology) được chọn theo nhu cầu của mạng: <b>độ tin cậy</b>, <b>chi phí</b> và <b>mức dễ bảo trì</b>. Các mạng hiện đại thường dùng hình sao, hình lưới và kết hợp; dạng bus và dạng vòng thường bị tránh vì khả năng chịu lỗi và mở rộng hạn chế.</p>
      <p>Trong cấu trúc <b>hình sao</b>, mỗi nút kết nối gián tiếp với mọi nút khác qua một thiết bị trung tâm, thường là bộ chuyển mạch. Mọi dữ liệu đều đi qua nó, nên mạng dễ mở rộng và dễ khắc phục sự cố. Trong cấu trúc <b>hình lưới</b>, mỗi nút kết nối trực tiếp với mọi nút khác: nhiều đường đi, khả năng chịu lỗi cao, nhưng nhiều cáp, thiết bị và công quản lý hơn. ${M.TOPO_N} nút cần ${M.STAR_LINKS} cáp nếu là hình sao và ${M.TOPO_N} × ${M.TOPO_N - 1} ÷ 2 = ${M.MESH_LINKS} nếu là lưới đầy đủ.</p>
      ${tbl(['', 'star', 'mesh'], [['reliability', "các nút kết nối độc lập, nhưng bộ chuyển mạch trung tâm là một điểm hỏng duy nhất", "đáng tin cậy hơn: các đường khác vẫn tiếp tục khi một kết nối hỏng"], ['cost', "chi phí tương đối hợp lý: ít cáp và phần cứng nhất", "đắt và phức tạp hơn: nhiều kết nối và cáp"], ["thiết lập và duy trì", "dễ lắp đặt, mở rộng và khắc phục sự cố; lý tưởng khi nguồn lực hạn chế", "phức tạp hơn khi lắp đặt, mở rộng và bảo trì; lý tưởng khi có hỗ trợ chuyên trách"]])}
      <p>Trong hình, mỗi mạng bị đứt một sợi cáp: mạng hình sao mất một nút, mạng hình lưới không mất gì. Sau đó bộ chuyển mạch của mạng hình sao hỏng, và mọi nút bị cắt đứt. Cấu trúc <b>kết hợp</b> (hybrid) pha trộn hình sao và hình lưới để cân bằng hiệu năng, độ tin cậy và chi phí, phổ biến trong các mạng LAN lớn có các phân đoạn với nhu cầu khác nhau.</p>`,
    cam: { target: [ST.topo, 0.4, 0.4], az: -4, el: 40, dist: 42 }, lit: 'mesh', look: {}, scene: 'topo',
    fig: "Hình sao và hình lưới, mỗi loại một sự cố",
  },
  {
    kicker: '3.2', title: "Kiểm tra một thiết kế do AI tạo ra", sub: "những ý tưởng hữu ích, được kiểm chứng trước khi dùng",
    body: `
      <p class="lede">Các công cụ AI có thể đề xuất cấu trúc liên kết, chiến lược phân đoạn và thiết bị cho một mạng LAN được phân đoạn. Kết quả của chúng chỉ tốt bằng câu lệnh (prompt) đầu vào, và phải được kiểm tra.</p>
      <p>Một câu lệnh nên nêu rõ các <b>yêu cầu kỹ thuật</b>: luồng lưu lượng, chính sách bảo mật, nhu cầu dự phòng và các ràng buộc về bố trí vật lý. Một câu lệnh không đầy đủ có thể cho ra một thiết kế sai sót hoặc thiếu sót.</p>
      <p>Đề xuất của AI có thể <b>thiếu hoặc không đầy đủ các phân đoạn</b>, có thể chỉ đáp ứng một số yêu cầu, hoặc có thể dùng những thiết bị hay kết nối không phải giải pháp tốt nhất. Một đề xuất có thể đúng về mặt kỹ thuật nhưng lại thêm <b>sự phức tạp hoặc chi phí không cần thiết</b>.</p>
      <p>Trong hình, một AI được nhờ thiết kế mạng cho sự kiện nhưng câu lệnh không hề nhắc đến khán giả. Thiết kế của nó đúng cho người chơi và nhân viên, và <b>không có phân đoạn cho khách</b>: điện thoại của khán giả sẽ phải gia nhập mạng không dây của nhân viên.</p>
      <p>Các công cụ AI có giá trị trong việc tạo ý tưởng và phát hiện những chỗ cần lưu ý hoặc cải thiện. Nhưng hãy đánh giá và kiểm chứng mọi kết quả đầu ra so với nhu cầu, mục tiêu và ràng buộc của mạng <b>trước khi triển khai</b>.</p>`,
    cam: { target: [ST.lan + 2.6, 0.4, 0.6], az: -6, el: 36, dist: 54 }, lit: 'languest', look: { ai: 1, doc: 0 }, scene: 'lan',
    fig: "Một thiết kế của AI bị thiếu một phân đoạn",
  },
  {
    kicker: '3.3', title: "Địa chỉ tĩnh và địa chỉ động", sub: "đặt thủ công, hoặc được DHCP cho thuê",
    body: `
      <p class="lede">Một địa chỉ IP <b>tĩnh</b> được gán thủ công. Một địa chỉ <b>động</b> được máy chủ DHCP <b>cho thuê</b>, máy chủ này quản lý một dải các địa chỉ khả dụng.</p>
      <p>Để đặt địa chỉ tĩnh cho một host, hãy mở cài đặt mạng của nó và nhập <b>địa chỉ IP</b>, <b>mặt nạ mạng con</b> và <b>cổng kết nối mặc định</b>. Mọi địa chỉ IP trong một mạng LAN phải <b>là duy nhất</b> và <b>nằm trong dải địa chỉ của mạng</b>. Máy chủ trong hình dùng địa chỉ tĩnh, ${PL.static}.</p>
      <p><b>Máy chủ DHCP</b>, thường được tích hợp trong một bộ định tuyến hoặc bộ chuyển mạch, tự động cấp cho các host địa chỉ từ dải của nó. Để cấu hình một dải, hãy mở giao diện web hoặc CLI của thiết bị, rồi:</p>
      ${tbl(['setting', "trong hình (giả định)"], [["dải địa chỉ của pool", `${PL.first} – ${PL.last}`], ["mặt nạ mạng con", PL.mask], ["cổng kết nối mặc định", PL.gw], ["địa chỉ mạng", PL.net], ["thời hạn thuê (tần suất gia hạn)", `${PL.lease} hours`]])}
      <p>Trên một host, DHCP được bật bằng cách chọn <b>tự động nhận địa chỉ IP</b> trong cài đặt mạng của nó.</p>
      <p>Sau đó <b>kiểm tra</b> rằng cấu hình IP, mặt nạ mạng con, cổng kết nối mặc định và địa chỉ MAC khớp với các cài đặt dự định, bằng ${code('ipconfig')}, ${code('ifconfig')} hoặc cài đặt mạng. Địa chỉ MAC có thể được hiển thị là “Physical Address”, “Hardware Address” hoặc “Ether Address”.</p>`,
    cam: { target: [ST.dhcp + 1.2, 1.2, 0], az: -4, el: 24, dist: 40 }, lit: 'pool', look: {}, scene: 'dhcp',
    fig: "Một dải DHCP cho thuê địa chỉ",
  },
  {
    kicker: '3.3', title: "Cùng mạng hay không?", sub: "bit mạng, bit host và mặt nạ",
    body: `
      <p class="lede">Một địa chỉ IPv4 dài 32 bit. Dạng thập phân có dấu chấm viết nó thành bốn <b>octet</b> mỗi octet 8 bit, mỗi octet được đổi thành một số thập phân từ 0 đến 255: ${M.CMP[0]} là ${oct(M.CMP[0])}.</p>
      <p>32 bit chia thành <b>bit mạng</b> và <b>bit host</b>. <b>Mặt nạ mạng con</b> đi kèm địa chỉ cho biết bit nào là bit nào: một dãy các bit 1 (các bit mạng) theo sau là một dãy các bit 0 (các bit host). <b>Ký hiệu CIDR</b> viết một dấu gạch chéo và số lượng bit 1:</p>
      ${tbl(['CIDR', "mặt nạ ở dạng nhị phân", "thập phân có dấu chấm"], [24, 16, 26].map(p => [`/${p}`, `<span style="font-size:.86em">${M.bits32(M.maskNum(p)).match(/.{8}/g).join('.')}</span>`, M.mask(p)]))}
      <p>Hai địa chỉ IPv4 nằm trên <b>cùng một mạng</b> khi các bit mạng và mặt nạ của chúng khớp nhau. Hãy so sánh phần mạng của mỗi địa chỉ dưới mặt nạ; nếu giống nhau thì cùng một mạng.</p>
      <p>Với ${M.mask(24)}, ba octet đầu là bit mạng: ${M.CMP[0]} và ${M.CMP[1]} cùng có 192.168.1 và nằm trên cùng một mạng, còn ${M.CMP[2]} (192.168.2) thì không. Hình thử cả ba mặt nạ trên các địa chỉ đó. Với /16 chỉ 192.168 được so sánh: ${verdict(16)}. Với /26 các bit mạng kéo dài thêm hai bit vào octet cuối, ở đó 10 và 20 đều bắt đầu bằng 00: ${verdict(26)}.</p>`,
    cam: { target: [ST.mask - 0.8, 2.0, 0], az: -2, el: 8, dist: 42 }, lit: 'maskrow', look: {}, scene: 'mask',
    fig: "So sánh các bit mạng",
  },
  {
    kicker: '3.3', title: "Kết nối và cấu hình một mạng LAN", sub: "thiết kế trước, rồi xây dựng và kiểm tra",
    body: `
      <p class="lede">Thiết kế mạng diễn ra <b>trước khi</b> kết nối bất kì thiết bị nào: xác định các thiết bị, hệ thống cáp và nhu cầu của mạng, rồi chọn cấu trúc liên kết và các cài đặt.</p>
      ${tbl(["để xây dựng nó, bạn cần", 'for'], [["hệ thống cáp phù hợp", "kết nối các thiết bị"], ["kìm tuốt cáp hoặc dây", "tuốt lớp vỏ cách điện"], ["đầu nối như RJ45", "nối cáp Ethernet vào các thiết bị"], ["kìm bấm cáp", "gắn đầu nối vào cáp"], ["dụng cụ quản lý và dán nhãn cáp", "sắp xếp và cố định cáp và dây nguồn"], ["các thiết bị mạng và thiết bị đầu cuối", "chính mạng đó"], ["kính bảo hộ và găng tay", "an toàn cá nhân"]])}
      <p>Mật khẩu, địa chỉ IP và mặt nạ mạng con của một <b>bộ chuyển mạch</b> có thể được đặt thủ công trong CLI hoặc GUI của <b>bảng điều khiển quản lý (console)</b> của nó, truy cập qua một <b>cáp console</b>. Hình gõ một ví dụ theo kiểu Cisco.</p>
      <p>Cần một <b>bộ định tuyến</b> (hoặc cổng kết nối) để ra các mạng bên ngoài, kể cả Internet. Nó được cấu hình với một địa chỉ IP và mặt nạ mạng con để làm <b>cổng kết nối mặc định</b> cho các thiết bị cục bộ. Một <b>WAP</b>, hoặc các tính năng không dây của một bộ định tuyến không dây, bổ sung truy cập không dây; nó được đặt SSID, cài đặt bảo mật không dây, một địa chỉ IP và một mặt nạ mạng con.</p>
      <p><b>Các thiết bị đầu cuối</b> được cấp địa chỉ IP và mặt nạ phù hợp với mạng, từng cái một (tĩnh) hoặc tự động (DHCP). Sau đó kiểm tra bằng ${code('ping')}, lệnh gửi các gói <b>ICMP</b> đến một địa chỉ; thiết bị đã kết nối sẽ trả lời. ${code(`ping ${M.GW1}`)} kiểm tra đường đến cổng kết nối.</p>`,
    cam: { target: [ST.build - 1.6, 1.2, 0.4], az: -4, el: 26, dist: 46 }, lit: 'console', look: {}, scene: 'build',
    fig: "Cấu hình, kết nối, kiểm tra",
  },
  {
    kicker: '3.3', title: "Một mạng không dây nội bộ và một mạng không dây dành cho khách", sub: "hai SSID trên một điểm truy cập",
    body: `
      <p class="lede">Hầu hết các WAP có thể tạo một <b>mạng khách</b>: truy cập Internet mà không truy cập được mạng nội bộ, một mức bảo vệ cho mạng chính.</p>
      <p>Hãy cấu hình mạng không dây <b>nội bộ</b> <b>trước</b>, để chắc chắn các cài đặt của nó đúng và các thiết bị cùng tài nguyên nội bộ giao tiếp được với nhau: một SSID có mật khẩu mạnh, mã hóa <b>WPA2 hoặc WPA3</b>, và <b>tắt WPS</b>.</p>
      <p>Sau đó bật mạng khách trong cài đặt của bộ định tuyến hoặc điểm truy cập, thường truy cập bằng cách gõ địa chỉ IP của thiết bị vào trình duyệt web và đăng nhập bằng thông tin xác thực của quản trị viên. Nó được cấu hình như mọi mạng không dây khác, với một <b>SSID riêng</b>, một mật khẩu mạnh và WPA2 hoặc WPA3.</p>
      ${tbl(['SSID', 'security', 'for'], M.SSIDS.map(s => [s.name, s.sec, s.role]))}
      <p>Các biện pháp bổ sung cho mạng khách: <b>giới hạn số thiết bị</b>, <b>vô hiệu hóa truy cập vào mạng nội bộ</b>, đặt <b>giờ truy cập hoặc giới hạn thời gian phiên</b>, và bật một <b>cổng thông tin captive</b> nơi người dùng đăng nhập và đồng ý các điều khoản sử dụng.</p>
      <p><b>Kiểm tra</b> bằng cách kết nối một thiết bị: như trong hình, nó phải ra được Internet nhưng không tới được tài nguyên nội bộ.</p>`,
    cam: { target: [ST.guest - 0.6, 0.8, 0], az: -4, el: 30, dist: 40 }, lit: 'guestnet', look: {}, scene: 'guest',
    fig: "Khách ra Internet, không vào được bên trong",
  },
  {
    kicker: '3.4', title: "Các mối đe dọa và biện pháp kiểm soát trong một mạng LAN được phân đoạn", sub: "đặc quyền tối thiểu, từng phân đoạn một",
    body: `
      <p class="lede">Nhiều loại người dùng và thiết bị kéo theo ba tác động phổ biến: <b>truy cập trái phép</b>, <b>kết nối thiết bị chưa được xác minh</b> và <b>lộ dữ liệu</b>. Kiểm soát truy cập giữ cho dữ liệu có tính bảo mật, toàn vẹn và khả dụng.</p>
      <p>Truy cập trái phép vào các hệ thống quản trị hoặc dữ liệu mật xảy ra khi các nhóm người dùng, thiết bị hoặc tài nguyên <b>không được tách biệt đúng cách</b>; điều đó cũng có thể làm gián đoạn tài nguyên dùng chung hoặc năng suất. Bảo mật không dây yếu (mật khẩu đơn giản, mã hóa lỗi thời như <b>WEP</b>, hoặc không có) làm lộ dữ liệu. <b>Thiết bị lạ</b> có thể chặn bắt lưu lượng, lây phần mềm độc hại hoặc vượt qua các biện pháp kiểm soát. Khi quy tắc tường lửa yếu hoặc cấu hình sai, kẻ tấn công có thể <b>di chuyển ngang</b> giữa các phân đoạn.</p>
      <p>Các biện pháp kiểm soát tuân theo <b>nguyên tắc đặc quyền tối thiểu</b>: người dùng và thiết bị chỉ được cấp mức truy cập tối thiểu mà họ cần.</p>
      ${tbl(["để hạn chế", 'controls'], [["truy cập trái phép", "các mạng không dây dành cho khách được cô lập; dải IP hoặc pool DHCP riêng cho từng nhóm thiết bị; phân đoạn vật lý"], ["bảo mật không dây yếu", "một SSID riêng cho phân đoạn; mật khẩu mạnh; WPA2 hoặc WPA3"], ["thiết bị lạ", "lọc địa chỉ MAC; đặt các cổng không dùng ở trạng thái down; chỉ đặt chỗ DHCP (DHCP reservation) cho các thiết bị đã biết"], ["di chuyển ngang", "chỉ những dịch vụ thiết yếu (như in ấn) đi qua giữa các phân đoạn; quy tắc từ chối theo mặc định giữa các mạng con"]])}
      <p>Trong hình, một máy tính xách tay lạ cắm vào một cổng đang hoạt động nhưng không dùng đến và lọt qua một kẽ hở cấu hình sai hướng tới máy chủ quản trị. Sau đó các biện pháp kiểm soát được bật: cổng bị tắt, kẽ hở được đóng lại nhờ quy tắc từ chối theo mặc định, và chỉ còn việc in là vẫn đi qua được.</p>`,
    cam: { target: [ST.threat - 0.2, 0.6, 0.4], az: -4, el: 38, dist: 40 }, lit: 'walls', look: {}, scene: 'threat',
    fig: "Di chuyển ngang, rồi bị chặn",
  },
  {
    kicker: '3.4', title: "Chia mạng con", sub: "bit host được mượn cho phần mạng",
    body: `
      <p class="lede"><b>Chia mạng con</b> (subnetting) chia một mạng thành các phần nhỏ hơn gọi là <b>mạng con</b>, giúp giảm nghẽn, tăng bảo mật và dễ quản lý. Các bit host được gán lại thành bit mạng, nên mỗi mạng con có ít địa chỉ host hơn.</p>
      <p>${SB.net}/${SB.p} có ${SB.bits} bit host: 2<sup>${SB.bits}</sup> = ${SB.total} địa chỉ. Địa chỉ đầu tiên là <b>địa chỉ mạng</b>, xác định mạng con; địa chỉ cuối cùng là <b>địa chỉ quảng bá</b>, đến được mọi thiết bị trong đó. <b>Dải host dùng được</b> nằm giữa: ${SB.usable} địa chỉ. Một mạng có <i>n</i> bit host chứa 2<sup><i>n</i></sup> − 2 host.</p>
      <p>Đổi mặt nạ thành ${M.mask(SB.half)} (/${SB.half}) tạo ra hai mạng con: ${SB.net} – ${M.SUB_HALVES[0].bc} và ${M.SUB_HALVES[1].net} – ${M.SUB_HALVES[1].bc}, mỗi mạng con có địa chỉ mạng và địa chỉ quảng bá riêng.</p>
      <p>Kích thước phù hợp là khối <b>nhỏ nhất</b> chứa vừa tất cả các host <b>cộng thêm hai</b> địa chỉ dành riêng:</p>
      ${tbl(['subnet', 'hosts', "địa chỉ cần dùng", 'block', "bit host", 'mask', 'range'], [[`A`, A.h, A.h + 2, A.size, A.n, `/${A.p}`, `${A.net} – ${A.bc}`], [`B`, B.h, B.h + 2, B.size, B.n, `/${B.p}`, `${B.net} – ${B.bc}`]])}
      <p>Sau đó các mạng con có thể được gán cho các VLAN hoặc phân đoạn như những vùng bảo mật. Mỗi mạng con cần một dải và mặt nạ <b>không chồng lấn</b>, được cấu hình trên bộ định tuyến hoặc bộ chuyển mạch qua CLI hoặc cài đặt mạng. Cuối cùng, hãy kiểm tra kết nối giữa các thiết bị trong cùng một mạng con.</p>`,
    cam: { target: [ST.subnet + 0.2, 0.4, 0.6], az: -4, el: 52, dist: 36 }, lit: 'grid', look: {}, scene: 'subnet',
    fig: "Một mạng, hai mạng con, các mạng con theo kích thước",
  },
  {
    kicker: '3.5', title: "Lọc MAC", sub: "và vụ tràn MAC mà nó ngăn chặn",
    body: `
      <p class="lede"><b>Lọc MAC</b> chỉ cho phép các địa chỉ MAC đã được duyệt. Một cổng của bộ chuyển mạch có thể được đặt để cho phép một tập địa chỉ MAC giới hạn hoặc cụ thể; tất cả địa chỉ khác bị từ chối.</p>
      <p>Giới hạn số lượng và phạm vi địa chỉ MAC trên một cổng vật lý của bộ chuyển mạch ngăn <b>các thiết bị trái phép</b> kết nối vật lý vào mạng.</p>
      <p>Một bộ chuyển mạch học xem địa chỉ MAC nào ở cổng nào và lưu chúng trong <b>bảng CAM</b> của nó, nên nó chỉ gửi mỗi khung đến cổng dành cho khung đó. Trong <b>tấn công tràn MAC</b> (MAC flooding), một thiết bị gửi nhiều địa chỉ MAC khác nhau đến mức bảng CAM bị tràn và hết bộ nhớ.</p>
      <p>Khi đó bộ chuyển mạch có thể rơi vào trạng thái <b>fail-open</b> và phát quảng bá mọi lưu lượng đến mọi nút: gây nghẽn, và dữ liệu dành cho các thiết bị khác có thể bị <b>chặn bắt</b>. Trong hình, bảng có ${M.CAM.size} mục (bộ chuyển mạch thật chứa hàng nghìn); luồng tràn từ cổng ${M.CAM.attacker} làm đầy nó, và một khung dành cho cổng 3 đi ra từ mọi cổng.</p>
      <p>Lọc MAC ngăn điều này: khi cổng ${M.CAM.attacker} được giới hạn ở một địa chỉ đã duyệt, các địa chỉ giả bị loại bỏ ngay tại cổng và không bao giờ vào được bảng.</p>`,
    cam: { target: [ST.mac - 0.4, 1.2, 0.2], az: -4, el: 26, dist: 38 }, lit: 'cam', look: {}, scene: 'mac',
    fig: "Một bảng CAM bị làm tràn, rồi một cổng được lọc",
  },
  {
    kicker: '3.5', title: "Chọn một tường lửa", sub: "nó xem xét sâu đến đâu, và nó bảo vệ cái gì",
    body: `
      <p class="lede"><b>Tường lửa</b> tạo ra các khu vực có mức truy cập khác nhau và ngăn truy cập hoặc di chuyển trái phép giữa các vùng. Để chọn một tường lửa, hãy hỏi cần mức <b>kiểm tra</b> nào (lọc đơn giản hay kiểm tra sâu gói tin), nó bảo vệ <b>một thiết bị, một vùng hay cả tổ chức</b>, và mạng có tiếp xúc với Internet, chứa dữ liệu nhạy cảm, hay có người dùng hoặc thiết bị không đáng tin hay không.</p>
      ${tbl(['filtering', "tác dụng", 'suits'], M.FW_LEVEL)}
      ${tbl(['placement', 'protects'], M.FW_PLACE)}
      <p>Tường lửa <b>vành đai</b> xử lý lưu lượng lớn và áp dụng các chính sách rộng cho mọi lưu lượng đi vào và đi ra. Các tường lửa nội bộ có thể tạo một <b>mạng con được sàng lọc</b> (một <b>DMZ</b>) giữa các mạng công cộng và tài nguyên nội bộ: một vùng bảo mật thấp hơn chứa các dịch vụ hướng ra công chúng.</p>
      <p>Trong hình, một yêu cầu từ Internet đến máy chủ web trong mạng con được sàng lọc; một gói tin từ vùng đó hướng đến mạng LAN nội bộ bị tường lửa nội bộ chặn lại; một máy tính xách tay di chuyển giữa các mạng mang theo tường lửa riêng trên máy (host-based).</p>`,
    cam: { target: [ST.fw - 1.2, 0.8, 0.6], az: -4, el: 32, dist: 46 }, lit: 'perimeter', look: {}, scene: 'fw',
    fig: "Vành đai, mạng con được sàng lọc, nội bộ",
  },
  {
    kicker: '3.5', title: "Quy tắc tường lửa", sub: "danh sách kiểm soát truy cập, từ trên xuống dưới",
    body: `
      <p class="lede">Tường lửa <b>cho phép hoặc từ chối</b> lưu lượng vào và ra theo các quy tắc. Một danh sách quy tắc là một <b>danh sách kiểm soát truy cập (ACL)</b>. Nó được kiểm tra <b>lần lượt, từ trên xuống dưới</b>, và <b>quy tắc đầu tiên khớp</b> sẽ được áp dụng.</p>
      <p>Một quy tắc điển hình nêu <b>chiều</b> trên một giao diện (vào hoặc ra), <b>tiêu chí</b> (địa chỉ IP, cổng logic, dịch vụ hoặc ứng dụng) và <b>hành động</b> (cho phép hoặc từ chối). Các cổng phổ biến:</p>
      ${tbl(['protocol', 'port', ''], [...M.PORTS_OK.map(r => [...r]), ...M.PORTS_BAD.map(([a, p, d]) => [a, p, `${d}: dễ bị tấn công`])])}
      <p>Một ACL nên đóng các cổng không dùng và dễ bị tấn công trong khi giữ lại các dịch vụ cần thiết. Ví dụ của khung chương trình giữ 443, 22 và 53 và đóng 80 và 23:</p>
      ${aclTable(M.ACL)}
      <p>Hình gửi qua nó một gói tin mỗi loại: HTTPS gặp quy tắc ${firstHit('TCP', 443)[0]}, Telnet gặp quy tắc ${firstHit('TCP', 23)[0]}, DNS gặp quy tắc ${firstHit('UDP', 53)[0]}.</p>
      <p><b>Thứ tự rất quan trọng</b>; đặt các quy tắc cụ thể lên trên các quy tắc rộng. ${M.ORDER.map(([n, a, pr, p]) => `${n} ${a} ${pr} ${p}`).join(', then ')} cho phép SSH và từ chối mọi TCP đi vào khác. Nếu đảo ngược, quy tắc từ chối rộng khớp trước và SSH cũng bị từ chối. Cuối cùng, hãy kiểm tra rằng truy cập dự định hoạt động và truy cập trái phép bị chặn, chẳng hạn bằng ${code('ping')} đến các phân đoạn khác.</p>`,
    cam: { target: [ST.acl - 1.2, 1.4, 0], az: -4, el: 22, dist: 38 }, lit: 'aclrules', look: {}, scene: 'acl',
    fig: "Một ACL, quy tắc khớp đầu tiên thắng",
  },
  {
    kicker: '3.6', title: "Lập tài liệu cho mạng", sub: "để người tiếp theo có thể sửa nó",
    body: `
      <p class="lede"><b>Tài liệu</b> giúp quản lý và khắc phục sự cố mạng hiệu quả. Nó phải đầy đủ và rõ ràng với mọi người dùng, và được <b>cập nhật mỗi khi có gì thay đổi</b>.</p>
      <p>Một <b>sơ đồ trực quan</b> cho thấy cấu trúc liên kết, với phân đoạn vật lý và logic, các thiết bị được dán nhãn, và các kết nối có dây và không dây. Hình là mạng sự kiện được vẽ theo cách đó: cáp là các đường liền, liên kết không dây là các vòng tròn.</p>
      <p>Các thiết bị được đặt <b>tên và vai trò nhất quán, rõ ràng</b> (${['R', 'S1', 'sv', "Ws"].map(k => M.DOC[k][0]).join(', ')}) để giúp nhận diện chúng và khắc phục sự cố.</p>
      <p><b>Sơ đồ đánh địa chỉ IP</b> được ghi lại, trong đó mọi thiết bị dùng địa chỉ tĩnh đều được xác định, và các phân đoạn có <b>quy tắc tường lửa hoặc yêu cầu kiểm soát truy cập</b> riêng được ghi chú:</p>
      ${tbl(['segment', 'VLAN', 'network', 'gateway', "thiết bị dùng địa chỉ tĩnh", "quy tắc truy cập"], [
        [P.name, P.vlan, `${P.net}/${P.p}`, P.gw, M.DOC.S1[0], "đến nhân viên: chỉ lưu lượng phát trực tuyến"],
        [S.name, S.vlan, `${S.net}/${S.p}`, S.gw, ['S2', 'sv', 'st', 'mg', "Ws"].map(k => M.DOC[k][0]).join(', '), "công cụ quản trị: chỉ các máy quản lý"],
        [G.name, G.vlan, `${G.net}/${G.p}`, G.gw, M.DOC.Wg[0], "chỉ Internet; không truy cập nội bộ"]])}`,
    cam: { target: [ST.lan + 1.8, 0.6, 0.6], az: -6, el: 40, dist: 60 }, lit: 'lanrouter', look: { ai: 0, doc: 1 }, scene: 'lan',
    fig: "Mạng, có dán nhãn",
  },
  {
    kicker: '3.6', title: "Chẩn đoán và sửa một mạng LAN được phân đoạn", sub: "tìm nguyên nhân, sửa, kiểm tra",
    body: `
      <p class="lede">Các sự cố thường gặp: thiết bị <b>không kết nối được</b>, <b>truy cập bị giới hạn</b> vào tài nguyên nội bộ, <b>hiệu năng chậm</b>. Hãy thử các cách khắc phục thông thường trước: khởi động lại bộ định tuyến, bộ chuyển mạch hoặc WAP; khởi động lại các thiết bị bị ảnh hưởng; ngắt kết nối rồi kết nối lại; kiểm tra SSID và mật khẩu. Nếu không được, hãy thu thập thông tin chẩn đoán.</p>
      ${tbl(['cause', "cách nhận biết", 'solutions'], [
        ["máy chủ DHCP ngừng hoạt động hoặc dải địa chỉ đã cạn", `cấu hình IP hiển thị một địa chỉ <b>APIPA</b> (169.254.x.x), không ra được ngoài mạng cục bộ`, "khởi động lại máy chủ DHCP; mở rộng dải của pool; rút ngắn thời hạn thuê để các địa chỉ được tái sử dụng nhanh hơn"],
        ["thiếu hoặc sai cổng kết nối hoặc mặt nạ", "so sánh cấu hình IP với các cài đặt của mạng", "gán đúng cổng kết nối và mặt nạ; bảo đảm cài đặt DHCP có bao gồm thông tin mạng"],
        ["quy tắc hoặc hạn chế của tường lửa", `${code('ping')} các địa chỉ nội bộ và bên ngoài`, "đặt các quy tắc cho phép trước các quy tắc từ chối rộng; kiểm tra các quy tắc từ chối; kiểm tra chiều, cổng và giao thức; cho phép lưu lượng đi ra cần thiết"],
        ["tín hiệu yếu hoặc nhiễu", `một thiết bị phân tích tín hiệu không dây: dưới ${M.neg(M.SIGNAL.limit)} dBm thì WAP quá xa hoặc bị chắn; nhiễu cao nghĩa là có EMI`, "dời WAP; dọn vật cản; để nó xa lò vi sóng và các thiết bị Bluetooth"],
        ["nguồn điện không ổn định", `một thiết bị phân tích nguồn điện: dưới ${M.POWER.lo} V hoặc trên ${M.POWER.hi} V trên một hệ thống ${M.POWER.nominal} V; nhiều thiết bị cùng thỉnh thoảng bị rớt cho thấy một mạch điện dùng chung hoặc quá tải`, "chuyển thiết bị sang mạch điện khác; lắp một UPS"]])}
      <p>Những lần mất điện ngắn dưới 5 giây có thể không gây cảnh báo phần mềm nào nhưng vẫn làm rối bảng định tuyến hoặc các hợp đồng thuê DHCP. Nhật ký nguồn điện trong hình cho thấy ${M.POWER.dips} lần tụt ngắn xuống dưới ${M.POWER.lo} V trong ${M.POWER.log.length} giây.</p>
      <p>Cuối cùng là <b>kiểm tra</b>: các thiết bị giữ được kết nối ổn định và tới được tài nguyên nội bộ và bên ngoài khi cần.</p>`,
    cam: { target: [ST.fix + 0.6, 1.0, 0.2], az: -4, el: 28, dist: 58 }, lit: 'fixwifi', look: {}, scene: 'fix',
    fig: "Ba lỗi, được tìm ra và khắc phục",
  },
];

const at = (s, k) => M.T(s, k);
const yes = b => (b ? 'yes' : 'no');
export const PLATES = {
  lanrouter: { text: "Bộ định tuyến nối các phân đoạn với Internet. Cổng kết nối mặc định của mỗi thiết bị là địa chỉ của bộ định tuyến trên phân đoạn của thiết bị đó.", facts: () => M.SEGS.map(s => [`gateway, ${s.name.toLowerCase()}`, s.gw]) },
  lanplayers: { text: `Phân đoạn của người chơi: các máy chơi game, nối dây vào bộ chuyển mạch riêng của chúng, VLAN ${P.vlan}.`, facts: () => [['network', `${P.net}/${P.p}`], ["các máy chơi game tại sự kiện", E.gaming]] },
  lanstaff: { text: `Phân đoạn của nhân viên: máy chủ, máy phát trực tuyến và các máy quản lý nối dây; huấn luyện viên và giám khảo dùng WAP của nhân viên. VLAN ${S.vlan}.`, facts: () => [['network', `${S.net}/${S.p}`], ['static', `${M.DOC.sv[0]} ${M.DOC.sv[1].split(' ')[0]}`]] },
  languest: { text: "Phân đoạn của khách: điện thoại của khán giả trên mạng không dây riêng của họ, chỉ có Internet.", facts: () => [['network', `${G.net}/${G.p}`], ["trong thiết kế của AI", 'missing']] },
  aimiss: { text: "Nơi phân đoạn dành cho khách lẽ ra phải có. Câu lệnh không hề nhắc đến khán giả, nên thiết kế của AI không có chỗ nào cho điện thoại của họ ngoài mạng của nhân viên.", facts: () => [["các phân đoạn trong thiết kế", `${M.SEGS.length - 1} of ${M.SEGS.length}`], ['missing', "mạng không dây dành cho khách"]] },
  topopk: { text: "Một gói tin từ nút 1 đến nút 4. Trong mạng hình sao, nó luôn đi qua bộ chuyển mạch; trong mạng hình lưới, nó đi thẳng, hoặc đi vòng qua một sợi cáp hỏng.", facts: s => { const t = M.topoAt(at(s, 'topo')); return [['star', t.hub > 0.5 ? "không có đường đi" : "qua bộ chuyển mạch"], ['mesh', t.cut > 0.5 ? 'rerouted' : 'direct']]; } },
  lanpk: { text: "Lưu lượng trên mạng: máy của một người chơi đến máy phát trực tuyến qua bộ định tuyến; điện thoại của một vị khách đi thẳng ra Internet.", facts: s => { const l = M.lanAt(at(s, 'lan')); return [['now', l.k ? "điện thoại của khách → Internet" : "máy của người chơi → máy phát trực tuyến"], ["đi qua bộ định tuyến", 'yes']]; } },
  roles: { text: "Thiết bị của mỗi vai trò, được chọn theo việc người dùng làm và hiệu năng cần có.", facts: () => M.ROLES.map(([r, d]) => [r, d]) },
  rolesHi: { text: "Các thiết bị có dây, hiệu năng cao: người chơi cần tốc độ khung hình cao và độ trễ đầu vào thấp; bên quản lý cần truy cập ổn định.", facts: () => M.ROLES.filter(r => r[5]).map(([r, d]) => [r, `${d}, có dây`]) },
  waps: { text: `Điện thoại của khán giả gia nhập các WAP, ${M.WAP.mobileLo} điện thoại mỗi WAP (mức thấp của khoảng ${M.WAP.mobileLo}–${M.WAP.mobileHi}).`, facts: s => [['phones', `${M.countAt(at(s, 'count')).phones} of ${E.phones}`], ["các WAP dành cho khách", M.WAPS_GUEST]] },
  switches: { text: `Các bộ chuyển mạch ${M.SW.ports} cổng. Mỗi thiết bị có dây và mỗi WAP chiếm một cổng; một cổng trên mỗi bộ chuyển mạch là cổng uplink của nó đến bộ định tuyến.`, facts: s => [["cổng đang dùng", `${M.countAt(at(s, 'count')).ports} of ${M.PORTS}`], ['switches', M.SWITCHES]] },
  gw: { text: "Bộ định tuyến: nó nối các phân đoạn của các bộ chuyển mạch, và là cổng kết nối mặc định của mọi thiết bị.", facts: () => [['uplinks', M.SWITCHES]] },
  segA: { text: `Phân đoạn ${network(TR.src)}: bên gửi và một thiết bị lân cận trên cùng một bộ chuyển mạch.`, facts: () => [['sender', `${TR.src}/${TR.p}`], ['neighbor', TR.near]] },
  segB: { text: "Phân đoạn còn lại: bộ chuyển mạch riêng và dải địa chỉ riêng của nó.", facts: () => [['server', TR.far]] },
  rtable: { text: "Bộ định tuyến và bảng định tuyến của nó. Địa chỉ đích được so sánh với từng mục; gói tin đi ra hướng về phân đoạn khớp.", facts: () => M.RTABLE.map(([d, p]) => [d, p]) },
  frame: { text: "Gói tin: địa chỉ IP nguồn và đích nằm trong tiêu đề của nó.", facts: s => { const r = M.travelAt(at(s, 'travel')); const dst = r.k ? TR.far : TR.near; return [['from', TR.src], ['to', dst], ["cùng mạng", yes(M.sameNet(TR.src, dst, TR.p))], ["đi đến", r.k ? `cổng kết nối ${TR.gw}` : "địa chỉ MAC của nó, qua bộ chuyển mạch"]]; } },
  vlans: { text: "Một bộ chuyển mạch có quản lý, các cổng của nó được gán cho các VLAN. Phần cứng dùng chung, lưu lượng tách biệt về mặt logic.", facts: () => M.VLANS.map(v => [`VLAN ${v.id}`, v.name]) },
  vlanframes: { text: "Một khung chỉ đến các cổng của VLAN của chính nó.", facts: s => [["VLAN hiện tại", `${M.VLANS[M.segAt(at(s, 'seg')).v].id}`]] },
  physical: { text: "Một phòng lab có bộ chuyển mạch và bộ định tuyến riêng, tách khỏi phần còn lại: phân đoạn vật lý, cách tách biệt mạnh nhất, tốn kém hơn.", facts: () => [["phần cứng dùng chung", 'none']] },
  star: { text: "Hình sao: mọi nút nối vào một bộ chuyển mạch trung tâm. Rẻ và dễ khắc phục sự cố; bộ chuyển mạch là điểm hỏng duy nhất.", facts: s => { const t = M.topoAt(at(s, 'topo')); return [['cables', M.STAR_LINKS], ["nút bị cắt đứt", t.hub > 0.5 ? M.TOPO_N : t.cut > 0.5 ? 1 : 0]]; } },
  mesh: { text: "Lưới đầy đủ: mọi nút được đi cáp tới mọi nút khác. Sự cố được định tuyến đi vòng; nhiều cáp và công quản lý hơn.", facts: s => { const t = M.topoAt(at(s, 'topo')); return [['cables', M.MESH_LINKS], ["cáp hỏng", t.hub > 0.5 ? M.MESH_CUT.length : t.cut > 0.5 ? 1 : 0], ["nút bị cắt đứt", 0]]; } },
  dhcpsrv: { text: "Máy chủ DHCP của bộ định tuyến: nó cho thuê địa chỉ từ pool của mình, kèm mặt nạ và cổng kết nối.", facts: () => [['mask', PL.mask], ['gateway', PL.gw], ['lease', `${PL.lease} h`]] },
  pool: { text: "Pool: một dải địa chỉ để cho thuê. Máy chủ nằm ngoài dải có địa chỉ tĩnh.", facts: s => [['pool', `${PL.first} – ${PL.last}`], ['leased', `${M.dhcpAt(at(s, 'dhcp')).got} of ${PL.size}`], ["máy chủ tĩnh", PL.static]] },
  leases: { text: "Các host được đặt để tự động nhận địa chỉ, mỗi host được cho thuê địa chỉ trống kế tiếp.", facts: s => [['hosts', M.dhcpAt(at(s, 'dhcp')).got]] },
  ipcfg: { text: "ipconfig trên host đầu tiên: kiểm tra địa chỉ, mặt nạ, cổng kết nối và MAC so với kế hoạch.", facts: () => [['IPv4', M.POOL_ADDR[0]], ["Physical Address", M.MAC1]] },
  bits: { text: "Ba địa chỉ, từng bit một. Dưới các bit 1 của mặt nạ, các bit mạng được so sánh.", facts: () => M.CMP.map((a, i) => [`address ${i + 1}`, a]) },
  maskrow: { text: "Mặt nạ mạng con: bit 1 cho bit mạng, bit 0 cho bit host.", facts: s => { const m = M.maskAt(at(s, 'mask')); return [['CIDR', `/${m.p}`], ['mask', M.mask(m.p)], ["1 và 2", M.sameNet(M.CMP[0], M.CMP[1], m.p) ? "cùng mạng" : 'different'], ["1 và 3", M.sameNet(M.CMP[0], M.CMP[2], m.p) ? "cùng mạng" : 'different']]; } },
  console: { text: "Một máy tính xách tay nối vào cáp console của bộ chuyển mạch, đặt mật khẩu, địa chỉ IP và mặt nạ của nó trong CLI.", facts: () => [["IP của bộ chuyển mạch", M.SW_IP], ['mask', M.mask(24)]] },
  lanhw: { text: "Mạng LAN: bộ định tuyến (cổng kết nối), bộ chuyển mạch, WAP và các thiết bị đầu cuối, được cấu hình theo thứ tự sau khi thiết kế.", facts: s => [['step', M.STEPS[M.buildAt(at(s, 'build')).step]]] },
  ping: { text: "Kiểm tra: ping gửi các gói ICMP; cổng kết nối trả lời.", facts: () => [['target', M.GW1]] },
  ssids: { text: "Một WAP, hai SSID: nội bộ và dành cho khách, mỗi SSID có mật khẩu và mã hóa riêng.", facts: () => M.SSIDS.map(s => [s.name, s.sec]) },
  guestnet: { text: "Điện thoại của một vị khách: ra được Internet, nhưng bị chặn lại ở mạng nội bộ.", facts: s => { const g = M.guestAt(at(s, 'guest')); return [['internet', g.a > 0.9 ? 'reached' : "trên đường đi"], ["máy chủ nội bộ", g.bounce > 0.5 ? 'blocked' : '—']]; } },
  internal: { text: "Mạng nội bộ: được cấu hình trước, WPA3, tắt WPS.", facts: () => [['SSID', M.SSIDS[0].name]] },
  guestcfg: { text: "Các giới hạn bổ sung của mạng khách.", facts: () => [["thiết bị tối đa", M.GUEST.devices], ['hours', M.GUEST.hours], ["cổng thông tin captive", 'on'], ["truy cập nội bộ", 'off']] },
  segs: { text: "Ba phân đoạn: khách, người dùng và quản trị, mỗi phân đoạn có dải riêng.", facts: () => [['segments', 3]] },
  intruder: { text: "Một thiết bị lạ trên một cổng không dùng, rồi di chuyển ngang qua một quy tắc yếu.", facts: s => [['port', M.threatAt(at(s, 'threat')).ctl > 0.5 ? "đã tắt (down)" : "bật (không dùng)"]] },
  walls: { text: "Các ranh giới giữa các phân đoạn. Nếu cấu hình sai, chúng để lại một kẽ hở; từ chối theo mặc định sẽ đóng nó lại, và chỉ các dịch vụ thiết yếu đi qua.", facts: s => { const t = M.threatAt(at(s, 'threat')); return [["giữa các mạng con", t.ctl > 0.5 ? "từ chối theo mặc định" : "kẽ hở: quy tắc yếu"], ["được phép đi qua", t.ctl > 0.5 ? "chỉ in ấn" : 'anything']]; } },
  grid: { text: `${SB.net}/${SB.p}: ${SB.total} addresses, one tile each. Red: network addresses. Blue: broadcast addresses.`, facts: s => { const k = M.subnetAt(at(s, 'subnet')).k; return k === 0 ? [['addresses', SB.total], ['usable', SB.usable]] : k === 1 ? [['mask', `/${SB.half}`], ['subnets', 2], ["dùng được mỗi mạng", M.usable(32 - SB.half)]] : [['A', `${A.net}/${A.p}: ${M.usable(A.n)} usable for ${A.h}`], ['B', `${B.net}/${B.p}: ${M.usable(B.n)} usable for ${B.h}`]]; } },
  camsw: { text: "Một bộ chuyển mạch: ba host đã biết, và một kẻ tấn công ở cổng 4.", facts: () => M.CAM.legit.map(([p, m]) => [`port ${p}`, m]) },
  cam: { text: `Bảng CAM: địa chỉ MAC → cổng. Ở đây có ${M.CAM.size} mục.`, facts: s => { const m = M.macAt(at(s, 'mac')); return [['entries', `${M.camRows(m).length} of ${M.CAM.size}`], ['state', m.sec > 0.5 ? "cổng 4 được lọc" : m.flood > 0.99 ? "đầy: hoạt động ở chế độ mở (fail-open)" : 'normal']]; } },
  flood: { text: "Các khung từ cổng 4, mỗi khung từ một địa chỉ MAC bịa ra.", facts: () => [["từ cổng", M.CAM.attacker]] },
  perimeter: { text: "Tường lửa vành đai: nằm giữa Internet và mạng nội bộ; tuyến phòng thủ đầu tiên, quy tắc rộng cho mọi lưu lượng.", facts: () => [["loại điển hình", "có trạng thái (stateful) hoặc NGFW"]] },
  dmz: { text: "Mạng con được sàng lọc (DMZ): một vùng bảo mật thấp hơn cho các dịch vụ hướng ra công chúng.", facts: () => [['hosts', "máy chủ web công khai"]] },
  internalfw: { text: "Một tường lửa nội bộ: cô lập mạng LAN nhạy cảm và ngăn di chuyển ngang từ mạng con được sàng lọc.", facts: () => [["từ DMZ vào mạng LAN", 'denied']] },
  hostfw: { text: "Một tường lửa trên máy (host-based): phần mềm trên một máy tính xách tay di chuyển giữa các mạng.", facts: () => [['protects', "một thiết bị"]] },
  aclwall: { text: "Tường lửa áp dụng ACL cho lưu lượng đi vào.", facts: s => { const a = M.aclAt(at(s, 'acl')), [pr, p] = M.ACL_PK[a.k], r = M.ACL[M.firstMatch(M.ACL, pr, p)]; return [['packet', `${pr} ${p}`], ['result', r[1]]]; } },
  aclrules: { text: "ACL, đọc từ trên xuống dưới; quy tắc khớp đầu tiên quyết định.", facts: s => { const a = M.aclAt(at(s, 'acl')), [pr, p, nm] = M.ACL_PK[a.k], r = M.ACL[M.firstMatch(M.ACL, pr, p)]; return [['packet', `${nm}: ${pr} ${p}`], ["khớp đầu tiên", `rule ${r[0]}`], ['action', r[1]]]; } },
  aclpk: { text: "Các gói tin đi vào, mỗi gói một dịch vụ.", facts: () => M.ACL_PK.map(([pr, p, n]) => [n, `${pr} ${p}`]) },
  fixdhcp: { text: `Một pool đầy: host kế tiếp tự gán cho mình một địa chỉ APIPA. Mở rộng pool thêm ${M.FIX_POOL.grow} sẽ khắc phục được.`, facts: () => [['before', M.APIPA], ['after', M.add(M.POOL.first, M.POOL.size)]] },
  fixwifi: { text: `Một máy tính xách tay sau bức tường: ${M.neg(M.SIGNAL.far)} dBm, dưới ${M.neg(M.SIGNAL.limit)}. Dời WAP đi thì đưa nó lên ${M.neg(M.SIGNAL.moved)} dBm.`, facts: s => { const f = M.fixAt(at(s, 'fix')); return [['signal', `${M.neg(f.k === 1 && f.fix > 0.5 ? M.SIGNAL.moved : M.SIGNAL.far)} dBm`], ["yếu khi dưới", `${M.neg(M.SIGNAL.limit)} dBm`]]; } },
  fixpower: { text: `Nhật ký nguồn điện của một mạch ${M.POWER.nominal} V, mỗi giây một lần đọc; một UPS làm nó ổn định.`, facts: () => [["các lần tụt ra ngoài khoảng cho phép", M.POWER.dips], ['range', `${M.POWER.lo}–${M.POWER.hi} V`]] },
};
function network(a) { return M.network(a, TR.p); }
