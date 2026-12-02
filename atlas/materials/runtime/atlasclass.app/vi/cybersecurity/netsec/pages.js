// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, address and rule comes from model.js. Every organization, address, MAC, name and log
// is hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const rules = (rs, pre0 = "Quy tắc") => rs.map((r, i) => `${pre0} ${i + 1}: ${M.ruleText(r)}`);
const N = M.NET, A = M.ARP, F = M.FLOOD, D = M.DNS, Sm = M.SMURF, W = M.WIFI;
const [PK0, PK1, PK2] = M.NET_PK;
const full = M.macTable(M.RUN.flood * 0.8, false), safe = M.macTable(M.RUN.flood * 0.8, true);
const ai = [M.AI.lo, 50, M.AI.hi].map(th => [th, M.aiCounts(th)]);
const out = M.ANOM.today.map((v, i) => [i, v]).filter(([i]) => M.ANOM_OUT[i]);

export const PAGES = [
  {
    kicker: "Chương 3", title: "Bảo vệ mạng", sub: "các cuộc tấn công vào mạng, biện pháp kiểm soát chặn chúng, và cách phát hiện",
    body: `
      <p class="lede">Dữ liệu di chuyển giữa các thiết bị mở ra những kẽ hở mới cho kẻ tấn công. Bên phòng thủ quyết định mạng được <b>chia</b> thế nào, <b>tường lửa</b> đặt ở đâu, và chúng <b>giám sát</b> điều gì.</p>
      <p>Trong hình (một tổ chức giả định), một máy chủ web nằm trong một <b>vùng mạng con được che chắn</b> giữa hai tường lửa. Tường lửa A cho ${esc(PK0.name)} đi qua (${M.pkText(PK0.p)}). Nó từ chối ${esc(PK1.name)}. Và nếu máy chủ web bị xâm phạm, Tường lửa B vẫn từ chối ${esc(PK2.name)}.</p>
      <p>Chương này là Đơn vị 3 của AP An ninh mạng, <b>Bảo vệ mạng</b> (khoảng 26 tiết học): các cuộc tấn công mạng thường gặp và rủi ro chúng gây ra (3.1), biện pháp kiểm soát quản lý và an ninh không dây (3.2), phân đoạn mạng (3.3), tường lửa và quy tắc của chúng (3.4), và phát hiện tấn công mạng bằng công cụ tự động và tệp nhật ký (3.5).</p>
      <p>Kỳ thi tính trọng số theo kĩ năng chứ không theo đơn vị: Phân tích rủi ro, Giảm thiểu rủi ro và Phát hiện tấn công, mỗi phần 25–40%. Cả ba đều xuất hiện ở đây: đánh giá rủi ro từ một lỗ hổng mạng, cấu hình một tường lửa, và tìm một cuộc tấn công trong nhật ký.</p>`,
    cam: { target: [ST.net, 1.0, 0.4], az: -4, el: 34, dist: 60 }, lit: 'dmz', look: {}, scene: 'net',
    fig: "Một vùng mạng con được che chắn giữa hai tường lửa",
  },
  {
    kicker: '3.1', title: "Đầu độc ARP", sub: "một cuộc tấn công on-path trên mạng cục bộ",
    body: `
      <p class="lede">Cổng mặc định dùng <b>giao thức phân giải địa chỉ (ARP)</b> để xây một bảng ghép mỗi địa chỉ IP với một địa chỉ MAC. Các khung được gửi tới MAC nào mà bảng chỉ ra.</p>
      <p>Trong một cuộc tấn công <b>đầu độc ARP</b>, kẻ tấn công gửi các gói ARP giả mạo tới cổng mặc định. Chúng gắn địa chỉ IP của mục tiêu với địa chỉ MAC của kẻ tấn công, nên thiết bị của kẻ tấn công nhận lưu lượng dành cho mục tiêu. Giả mạo địa chỉ MAC theo cách này là <b>giả mạo MAC</b> (MAC spoofing).</p>
      ${pre(["IP address      MAC address", `${A.gw.ip.padEnd(15)} ${A.gw.mac}`, `${A.target.ip.padEnd(15)} ${A.attacker.mac}`, `${A.attacker.ip.padEnd(15)} ${A.attacker.mac}`], { r: [2, 3] })}
      <p>Trong hình (giả định), ${A.forged} phản hồi giả mạo nói “${A.target.ip} is-at ${A.attacker.mac}”. Hàng của laptop trong bảng của cổng mạng giờ chứa MAC của kẻ tấn công, nên các khung gửi cho ${A.target.ip} đi vòng qua kẻ tấn công, kẻ này giữ một bản sao rồi chuyển tiếp.</p>
      <p>Đây là một <b>cuộc tấn công on-path</b> (man-in-the-middle): kẻ tấn công ngồi giữa luồng dữ liệu của hai bên, thu dữ liệu cả hai phía, và sao chép hoặc sửa nó trước khi chuyển tiếp. Mỗi bên đều tưởng mình đang nói chuyện trực tiếp với bên kia.</p>
      <p>Dấu hiệu nằm trong bảng: <b>hai địa chỉ IP được ghép với cùng một MAC</b>.</p>`,
    cam: { target: [ST.arp, 1.4, 0], az: -4, el: 22, dist: 50 }, lit: 'arpattacker', look: {}, scene: 'arp',
    fig: "Phản hồi giả mạo ghi đè bảng ARP",
  },
  {
    kicker: '3.1', title: "Tấn công tràn MAC", sub: "buộc một switch phát quảng bá",
    body: `
      <p class="lede">Một switch học xem địa chỉ MAC nào nằm ở cổng nào và gửi mỗi khung ra đúng một cổng. Bảng địa chỉ MAC của nó có kích thước cố định.</p>
      <p>Trong một cuộc tấn công <b>MAC flooding</b>, kẻ tấn công gửi cho switch rất nhiều khung Ethernet, mỗi khung từ một địa chỉ MAC khác nhau. Trong hình (giả định), bảng chứa ${F.cap} địa chỉ. Kẻ tấn công ở cổng ${F.port} gửi ${F.fakes} khung từ các địa chỉ bịa ra, nên các mục thật bị đẩy ra ngoài (${full.rows.filter(r => r.fake).length} trên ${F.cap} hàng là giả).</p>
      <p>Switch không còn biết PC 3 ở đâu. Khi PC 1 gửi PC 3 một khung, switch quay về phát quảng bá: khung đi ra <b>mọi</b> cổng, và kẻ tấn công nhận được một bản sao.</p>
      <p>Khi các khung bị phát quảng bá, kẻ tấn công có thể thu tất cả, điều này có thể làm lộ thông tin nhạy cảm. Đó là <b>nghe lén</b> (eavesdropping, hay <b>sniffing</b>): bắt dữ liệu đang truyền, ghi lại và sao chép nó.</p>
      <p>Kẻ tấn công cắm vật lí vào một cổng dữ liệu đang mở có thể làm điều này, phát động tấn công DoS, hoặc giả mạo địa chỉ MAC, trừ khi <b>bảo mật cổng</b> (port security) được bật trên switch (3.3).</p>`,
    cam: { target: [ST.flood, 1.8, 0], az: -6, el: 20, dist: 48 }, lit: 'flooder', look: { ps: 0 }, scene: 'flood',
    fig: "Một bảng MAC bị tràn địa chỉ giả",
  },
  {
    kicker: '3.1', title: "Đầu độc DNS", sub: "một bản ghi bị cài sẵn, một trang đăng nhập giả",
    body: `
      <p class="lede">Trình duyệt hỏi máy chủ DNS địa chỉ IP của một tên. Bản ghi nào máy chủ giữ thì trình duyệt đi tới đó.</p>
      <p>Trong một cuộc tấn công <b>đầu độc DNS</b>, kẻ tấn công giả làm một máy chủ tên miền có thẩm quyền (NS) và cài một bản ghi DNS giả lên máy chủ DNS. Các trình duyệt hỏi tên đó bị chuyển hướng tới một trang web độc hại dựng lên để đánh cắp thông tin đăng nhập.</p>
      ${pre([`trước:  ${D.name}  A  ${D.real}`, `sau:    ${D.name}  A  ${D.fake}`], { r: [1] })}
      <p>Trong hình (giả định), lần truy cập đầu tới trang thật ở ${D.real}. Rồi kẻ tấn công cài một bản ghi trỏ ${D.name} tới ${D.fake}. Lần tra cứu tiếp theo trả về địa chỉ giả, và người dùng gõ tên người dùng và mật khẩu vào một trang giả dạng.</p>
      <p>Đó là <b>thu thập thông tin đăng nhập</b> (credential harvesting): kẻ tấn công dựng một trang đăng nhập giả trông như trang thật, người dùng nhập thông tin đăng nhập thật, và kẻ tấn công thu lấy rồi dùng.</p>
      <p>Đầu độc DNS khó phát hiện. Một dấu hiệu nằm ở phía trang thật: <b>lưu lượng giảm</b> đột ngột, không giải thích được, tới trang web của tổ chức nghĩa là các bản ghi DNS của nó cần được kiểm tra.</p>`,
    cam: { target: [ST.dns - 0.5, 1.4, 0], az: -4, el: 24, dist: 56 }, lit: 'fakesite', look: {}, scene: 'dns',
    fig: "Một bản ghi DNS bị cài sẵn",
  },
  {
    kicker: '3.1', title: "Tấn công smurf và từ chối dịch vụ", sub: "một yêu cầu, một phản hồi từ mọi thiết bị",
    body: `
      <p class="lede">Một cuộc tấn công <b>từ chối dịch vụ (DoS)</b> làm cho một hệ thống hoặc tài nguyên không dùng được với người dùng được phép. Một <b>cuộc tấn công smurf</b> cố làm điều đó bằng các yêu cầu của Giao thức thông điệp điều khiển Internet (ICMP).</p>
      <p>Kẻ tấn công gửi các yêu cầu ICMP mang địa chỉ của <b>nạn nhân</b> làm nguồn, tới <b>địa chỉ quảng bá</b> của mạng. Cổng mạng chuyển mỗi yêu cầu tới mọi thiết bị trên mạng, và mọi thiết bị trả lời nạn nhân.</p>
      ${pre([`ICMP echo-request  src ${Sm.victim}  dst ${Sm.bcast}`, `ICMP echo-request  src ${Sm.victim}  dst ${Sm.bcast}`, `ICMP echo-request  src ${Sm.victim}  dst ${Sm.bcast}`], { r: [0, 1, 2] })}
      <p>Trong hình (giả định), mạng ${Sm.net} có ${Sm.hosts} thiết bị. Mỗi yêu cầu trong ${Sm.sent} yêu cầu của kẻ tấn công trở thành ${Sm.hosts} phản hồi, nên nạn nhân nhận ${Sm.sent} × ${Sm.hosts} = ${M.SMURF_REPLIES}. Trên một mạng thật với hàng trăm thiết bị, cơn lũ có thể chặn các thông điệp hợp lệ.</p>
      <p>Khi nhiều thiết bị cùng tấn công một mục tiêu cùng lúc, đó là một cuộc tấn công <b>từ chối dịch vụ phân tán (DDoS)</b>.</p>`,
    cam: { target: [ST.smurf + 0.6, 1.0, 0], az: -4, el: 30, dist: 60 }, lit: 'smurfadv', look: {}, scene: 'smurf',
    fig: "Một cuộc tấn công smurf tỏa ra",
  },
  {
    kicker: '3.1', title: "Kẻ tấn công vào bằng cách nào", sub: "tường lửa, cổng, tín hiệu và di chuyển ngang",
    body: `
      <p class="lede">Mỗi lỗ hổng mạng cho phép kẻ tấn công đánh cắp, làm gián đoạn hoặc phá hủy liên lạc mạng.</p>
      <p><b>Tường lửa bị thiếu hoặc cấu hình sai</b>: kẻ tấn công có thể gửi lưu lượng độc hại vào để làm ngập mạng (DoS), để lập sơ đồ cấu trúc nội bộ của nó, hoặc để giả mạo một thiết bị hợp pháp.</p>
      <p><b>Di chuyển ngang</b>: kẻ tấn công đã xâm phạm một thiết bị thường dùng quyền truy cập đó để xâm phạm các thiết bị khác trên mạng cục bộ (LAN).</p>
      <p><b>Cổng dữ liệu mở</b>: cắm vào một cổng switch cho quyền truy cập vào LAN trừ khi bảo mật cổng được bật. Kẻ tấn công cũng có thể cắm một điểm truy cập không dây vào cổng mở, tạo ra một <b>điểm truy cập giả mạo</b>: truy cập không dây trực tiếp vào LAN, có thể từ ngoài tòa nhà, vượt qua mọi tường lửa.</p>
      <p><b>Tín hiệu rò ra khỏi tòa nhà</b>: trong hình (giả định), điểm truy cập có tầm khoảng ${W.reach} m, và một người ngoài cách ${M.WIFI_DOUT.toFixed(1)} m nghe được các khung beacon của nó (SSID ${c(W.ssid)}, ${W.enc}). Từ đó kẻ tấn công có thể tìm hiểu về mạng và thử nghe lén cùng các cuộc tấn công mật mã, kể cả cố phá mã hóa không dây.</p>
      <p><b>Các mạng không xác thực thiết bị và người dùng</b> khiến kẻ tấn công dễ tham gia và tấn công từ bên trong hơn.</p>`,
    cam: { target: [ST.wifi + 1, 0.6, 0], az: -8, el: 48, dist: 52 }, lit: 'outsider', look: { secure: 0 }, scene: 'wifi',
    fig: "Một tín hiệu rò ra ngoài, và một điểm truy cập giả mạo",
  },
  {
    kicker: '3.1', title: "Rủi ro từ lỗ hổng mạng", sub: "cao, trung bình, thấp",
    body: `
      <p class="lede">Lỗ hổng mạng có thể cho phép kẻ tấn công chặn và sửa dữ liệu đang truyền, phát động tấn công DoS, hoặc di chuyển ngang tới các hệ thống nhạy cảm hay trọng yếu hơn: một rủi ro đối với tính bảo mật, toàn vẹn và sẵn sàng.</p>
      <p>Rủi ro kết hợp khả năng xảy ra của một mã khai thác với mức nghiêm trọng của tác động. Khai thác một lỗ hổng mạng thường đòi hỏi năng lực và kiến thức kỹ thuật cao, làm giảm khả năng xảy ra. Ba ví dụ của CED:</p>
      ${tbl(['risk', 'example', 'why'], M.RISKS.map(([lvl, ex, , , why]) => [lvl, ex, why]))}
      <p>Rủi ro <b>cao</b> cho phép kẻ tấn công dễ dàng gây tác động đáng kể bằng cách bắt lưu lượng, giả mạo một thiết bị hợp pháp hoặc phát động tấn công DoS. Rủi ro <b>trung bình</b> có thể cho kẻ tấn công thông tin về các hệ thống hoặc thiết bị trên mạng. Rủi ro <b>thấp</b> khó khai thác và có thể chỉ gây tác động tiêu cực tối thiểu.</p>
      <p><b>Công cụ quét lỗ hổng tự động</b> kiểm tra mạng, thiết bị và ứng dụng để tìm lỗ hổng đã biết và lập báo cáo, thường kèm mức nghiêm trọng của từng lỗ hổng và đề xuất giảm thiểu.</p>`,
    cam: { target: [ST.risk, 1.8, 0], az: -4, el: 16, dist: 44 }, lit: 'riskhigh', look: {}, scene: 'risk',
    fig: "Ba lỗ hổng mạng, xếp hạng",
  },
  {
    kicker: '3.2', title: "Biện pháp kiểm soát quản lý", sub: "chính sách cho bộ định tuyến, switch, VPN và mạng không dây",
    body: `
      <p class="lede">Một chính sách an ninh đặt ra <b>chuẩn cấu hình tối thiểu</b> cho một loại thiết bị mạng. Đây là các biện pháp kiểm soát quản lý.</p>
      ${tbl(['policy', "có thể gồm"], [
        ["An ninh bộ định tuyến", "cấm tài khoản người dùng cục bộ (đăng nhập qua một máy chủ xác thực được duyệt); tắt các dịch vụ không cần thiết như Telnet; yêu cầu có tường lửa (có thể là một thiết bị riêng)"],
        ["An ninh switch", "cấm tài khoản người dùng cục bộ; yêu cầu bảo mật cổng; dùng lọc MAC"],
        ['VPN', "vai trò nào được dùng VPN để vào mạng nội bộ; yêu cầu xác thực (hệ khóa công khai/riêng hoặc MFA); không dùng đường hầm tách"],
        ["An ninh không dây", "xác thực qua giao thức xác thực mở rộng (EAP) tới một máy chủ được duyệt; mã hóa toàn bộ lưu lượng không dây bằng AES với độ dài khóa tối thiểu; tắt khung beacon"],
      ])}
      <p>Một <b>mạng riêng ảo (VPN)</b> chuyển lưu lượng của nhân viên từ xa tới tổ chức qua một đường hầm mã hóa. Với <b>đường hầm tách</b> (split tunneling, hay đường hầm kép), một phần lưu lượng của laptop đi thẳng ra internet bên ngoài đường hầm, như ở nửa sau vòng lặp của hình; chính sách VPN cấm điều đó.</p>`,
    cam: { target: [ST.vpn, 1.6, 0], az: -4, el: 26, dist: 56 }, lit: 'tunnel', look: {}, scene: 'vpn',
    fig: "Một đường hầm VPN và một đường hầm tách",
  },
  {
    kicker: '3.2', title: "An ninh không dây", sub: "cấu hình một điểm truy cập",
    body: `
      <p class="lede">Cùng tòa nhà như trước, với điểm truy cập đã được cấu hình. Mọi cài đặt dưới đây đều do CED nêu tên.</p>
      <p><b>Tắt khung beacon.</b> Tắt việc phát beacon khiến kẻ tấn công khó tìm ra mạng và biết các thuộc tính cơ bản của nó hơn.</p>
      <p><b>Điều khiển hướng và cường độ tín hiệu</b> để tín hiệu không vươn ra ngoài không gian nó cần phủ. Trong hình, tầm phát giảm từ ${W.reach} m xuống ${W.cut} m, nằm trong bức tường gần nhất (cách ${M.WIFI_WALL} m), và người ngoài cách ${M.WIFI_DOUT.toFixed(1)} m không còn nghe thấy nó.</p>
      <p><b>Bật mã hóa mạnh</b> để các khung không dây bị chặn không đọc được. WEP, WPS và WPA gốc có lỗ hổng đã biết và không an toàn; <b>WPA3</b> hiện là mạnh nhất. Hình chuyển từ ${W.enc} sang ${W.strong}.</p>
      <p><b>Bật lọc MAC</b> để giữ thiết bị trái phép khỏi mạng, và <b>yêu cầu người dùng xác thực</b> khi tham gia.</p>`,
    cam: { target: [ST.wifi + 1, 0.6, 0], az: -8, el: 48, dist: 52 }, lit: 'wap', look: { secure: 1 }, scene: 'wifi',
    fig: "Tín hiệu được giữ bên trong",
  },
  {
    kicker: '3.3', title: "Phân đoạn mạng", sub: "mạng con, VLAN và vùng mạng con được che chắn",
    body: `
      <p class="lede"><b>Phân đoạn mạng</b> chia một mạng thành các đoạn hay mạng con (<b>subnet</b>) nhỏ hơn, tách biệt.</p>
      <p>Trong hình, mã độc trên thiết bị 1 lây từng thiết bị một. Trên mạng phẳng, nó đến cả ${M.SEG.n} thiết bị. Khi chia thành ${M.SUBNETS.join(' and ')}, nó chỉ đến ${M.exposed(true)} thiết bị trong mạng con của mình. Chia mạng cô lập lưu lượng, nên một cuộc tấn công vào một mạng con không với tới được thiết bị ở mạng con khác, và một vụ xâm phạm làm lộ ít thiết bị hơn.</p>
      <p>Ba kỹ thuật:</p>
      <p><b>Chia mạng con</b> (subnetting) tạo các mạng con dựa trên địa chỉ IP.</p>
      <p><b>VLAN</b>: các switch có thể tách về mặt logic những thiết bị được nối vật lí vào cùng các switch trung tâm.</p>
      <p>Một <b>vùng mạng con được che chắn</b> (khu phi quân sự, DMZ), tạo bằng các vùng và quy tắc tường lửa, nằm giữa mạng công cộng như internet và mạng nội bộ. Nó thường là vùng an ninh thấp hơn và chứa các tài nguyên hướng ra công chúng của tổ chức, như máy chủ web trong hình đầu tiên của chương này.</p>
      <p>Các đoạn mạng có thể được áp dụng chính sách và biện pháp kiểm soát khác nhau: vùng an ninh cao hơn và vùng an ninh thấp hơn.</p>`,
    cam: { target: [ST.seg + 1, 0.6, 0], az: -4, el: 46, dist: 66 }, lit: 'segmented', look: {}, scene: 'seg',
    fig: "Một vụ xâm phạm trong mạng phẳng và mạng phân đoạn",
  },
  {
    kicker: '3.3', title: "Bảo mật cổng", sub: "giới hạn số địa chỉ trên mỗi cổng switch",
    body: `
      <p class="lede">Bảo mật cổng trên switch ngăn MAC flooding bằng cách giới hạn số địa chỉ có thể được gán cho một cổng switch bất kỳ.</p>
      <p>Cùng switch và cùng ${F.fakes} khung giả như ở bài 3.1, nhưng giờ bảo mật cổng được đặt ở ${F.maxPerPort} địa chỉ mỗi cổng. Cổng ${F.port} học được ${F.maxPerPort} rồi bị đóng; phần còn lại bị loại bỏ.</p>
      ${tbl(['', "số hàng đã dùng", "số hàng giả", "PC 3 vẫn còn được biết?"], [
        ["không có bảo mật cổng", `${full.rows.length} of ${F.cap}`, full.rows.filter(r => r.fake).length, full.rows.some(r => r.nm === 'PC 3') ? 'yes' : "không: khung bị tràn ra mọi cổng"],
        [`bảo mật cổng (${F.maxPerPort} mỗi cổng)`, `${safe.rows.length} of ${F.cap}`, safe.rows.filter(r => r.fake).length, safe.rows.some(r => r.nm === 'PC 3') ? "có: được chuyển tới một cổng" : 'no'],
      ])}
      <p>Bảng không bao giờ đầy, nên khung của PC 1 gửi PC 3 chỉ đi tới cổng của PC 3. Một chính sách an ninh switch (3.2) có thể yêu cầu bảo mật cổng trên mọi switch.</p>`,
    cam: { target: [ST.flood, 1.8, 0], az: -6, el: 20, dist: 48 }, lit: 'switch', look: { ps: 1 }, scene: 'flood',
    fig: "Bảo mật cổng đóng cổng đang tràn",
  },
  {
    kicker: '3.4', title: "Các loại tường lửa", sub: "không trạng thái, có trạng thái, thế hệ mới",
    body: `
      <p class="lede">Một <b>tường lửa</b> cho phép hoặc từ chối lưu lượng mạng vào hoặc ra khỏi một mạng. Đó là phần mềm, đặt trên một thiết bị độc lập hoặc tích hợp trong thiết bị khác như bộ định tuyến.</p>
      <p>Tường lửa <b>không trạng thái</b> lọc theo những gì có trong tiêu đề gói tin: địa chỉ IP, cổng và giao thức.</p>
      <p>Tường lửa <b>có trạng thái</b> (lọc gói động) còn theo dõi <b>trạng thái các kết nối</b> đi qua nó, nên có thể lọc theo các quy tắc liên quan đến kết nối: kiểm soát tốt hơn những gì đi vào và đi ra.</p>
      <p><b>Tường lửa thế hệ mới (NGFW)</b> làm cả hai và thêm các tính năng nâng cao: ngăn chặn xâm nhập, kiểm tra gói tin sâu, và lọc theo loại ứng dụng.</p>
      ${tbl(["gói tin (giả định)", ...M.FW_TYPES.map(t => t[0])], M.FW_PKS.map(p => [esc(p.name), ...M.FW_TYPES.map((_, i) => (M.fwPass(i, p) ? 'passes' : "<b>bị loại bỏ</b>"))]))}
      <p>Mọi gói tin trong hình đều có tiêu đề mà các quy tắc cho phép. Chỉ tường lửa có trạng thái và NGFW nhận ra rằng phản hồi giả không thuộc kết nối nào, và chỉ NGFW nhìn vào bên trong phiên được phép.</p>`,
    cam: { target: [ST.fw + 0.4, 0.8, 0], az: -4, el: 34, dist: 52 }, lit: 'ngfw', look: {}, scene: 'fw',
    fig: "Ba tường lửa, ba gói tin",
  },
  {
    kicker: '3.4', title: "Danh sách kiểm soát truy cập", sub: "kiểm tra theo thứ tự; khớp đầu tiên quyết định",
    body: `
      <p class="lede">Quản trị viên mạng viết một <b>danh sách kiểm soát truy cập (ACL)</b>: các quy tắc tường lửa dùng để cho phép hoặc từ chối lưu lượng vào và ra.</p>
      <p>Một quy tắc điển hình nêu <b>chiều</b> (vào hoặc ra), <b>tiêu chí</b> (địa chỉ IP, cổng logic, dịch vụ hoặc ứng dụng) và <b>hành động</b> (cho phép hoặc từ chối). Các quy tắc được <b>kiểm tra theo thứ tự</b>, và quy tắc đầu tiên khớp sẽ được thực thi.</p>
      ${pre(rules(M.ACL))}
      ${tbl(["gói tin đi vào", "khớp đầu tiên", 'result'], M.ACL_PK.map((p, i) => [M.pkText(p), `rule ${M.ACL_HIT[i] + 1}`, M.ACL[M.ACL_HIT[i]].act]))}
      <p>${M.ACL_PK[1].from} muốn dùng cổng 443, mà quy tắc 2 cho phép, nhưng quy tắc 1 khớp trước: cả khối ${M.ACL[0].from} của nó bị từ chối. Quy tắc cuối từ chối mọi thứ mà không quy tắc nào trước đó cho phép.</p>`,
    cam: { target: [ST.acl, 2.0, 0], az: -4, el: 16, dist: 50 }, lit: 'acltable', look: {}, scene: 'acl',
    fig: "Một ACL đọc từ trên xuống",
  },
  {
    kicker: '3.4', title: "Thứ tự quy tắc", sub: "cùng các quy tắc, kết quả khác",
    body: `
      <p class="lede">Các quy tắc được áp dụng theo thứ tự, nên đổi thứ tự của một tập quy tắc có thể đổi lưu lượng nào được phép hay bị từ chối.</p>
      <p>Ví dụ của CED cho phép SSH và từ chối TCP đi vào còn lại:</p>
      ${pre(rules(M.ORDER[0]))}
      <p>Đảo ngược, quy tắc từ chối khớp trước và chặn <b>mọi</b> TCP đi vào, kể cả SSH:</p>
      ${pre(rules(M.ORDER[1]))}
      ${tbl(['packet', "Thứ tự theo CED", 'reversed'], M.ORDER_PK.map(p => [M.pkText(p), M.decide(M.ORDER[0], p), M.decide(M.ORDER[1], p)]))}
      <p>Quy tắc kinh nghiệm rút ra: đặt các ngoại lệ cụ thể phía trên các quy tắc rộng mà chúng là ngoại lệ, và cân nhắc thứ tự ưu tiên lọc mỗi khi thêm một quy tắc.</p>`,
    cam: { target: [ST.order + 0.4, 2.2, 0], az: -4, el: 16, dist: 62 }, lit: 'order2', look: {}, scene: 'order',
    fig: "Hai quy tắc, hai thứ tự",
  },
  {
    kicker: '3.4', title: "Đặt và cấu hình tường lửa", sub: "một tường lửa cho mỗi đoạn mạng và mỗi lối vào",
    body: `
      <p class="lede">Mỗi đoạn của một mạng nên có một tường lửa để kiểm soát dữ liệu vào và ra, và mọi điểm vào (ingress) và ra (egress) giữa mạng nội bộ và internet công cộng cũng vậy.</p>
      <p>Các đoạn mạng có thể cần mức an ninh khác nhau tùy dữ liệu và dịch vụ trong đó, nên mức an ninh của mỗi tường lửa được đặt độc lập. Các yêu cầu nêu lưu lượng nào, từ nguồn nào hoặc tới đích nào, được phép hay bị từ chối; các quy tắc sau đó lọc theo cổng hoặc địa chỉ IP nguồn hay đích, dịch vụ, giao thức hoặc ứng dụng.</p>
      <p><b>Tường lửa A</b> (yêu cầu giả định: người ngoài có thể tới máy chủ web qua HTTPS, không gì khác):</p>
      ${pre(rules(M.FW_A))}
      <p><b>Tường lửa B</b> (chỉ các thiết bị trên mạng nội bộ ${N.lan} mới tới được máy chủ tệp ${N.file}):</p>
      ${pre(rules(M.FW_B))}
      ${tbl(['packet', "được quyết định bởi", 'result'], M.NET_PK.map(k => [esc(k.name), `Tường lửa ${k.fw}, quy tắc ${k.rule + 1}`, k.verdict]))}
      <p>Các ví dụ riêng của CED đọc theo cách tương tự: “Allow inbound TCP port 22 from ALL” cho SSH vào từ bất kỳ đâu; “Deny inbound TCP port 80 from 192.168.1.0/24” chặn lưu lượng web từ 192.168.1.0 đến 192.168.1.255.</p>`,
    cam: { target: [ST.net, 1.0, 0.4], az: -4, el: 46, dist: 62 }, lit: 'fwB', look: {}, scene: 'net',
    fig: "Hai tường lửa, đặt độc lập",
  },
  {
    kicker: '3.5', title: "Công cụ phát hiện tự động", sub: "NIDS, NIPS và SIEM",
    body: `
      <p class="lede">Các công cụ phát hiện tự động phân tích dữ liệu thu từ mạng và các thiết bị của nó (switch và bộ định tuyến, máy chủ, tường lửa, máy tính người dùng), thường được gom trong các <b>tệp nhật ký</b>.</p>
      <p><b>Hệ thống phát hiện xâm nhập mạng (NIDS)</b> phân tích dữ liệu đó để quyết định có hoạt động độc hại trên mạng hay không. Khi phát hiện một cuộc tấn công, nó <b>tạo cảnh báo</b>. Trong hình, NIDS theo dõi một bản sao của lưu lượng: gói tin độc hại gây ra cảnh báo nhưng vẫn tới được máy chủ.</p>
      <p><b>Hệ thống ngăn chặn xâm nhập mạng (NIPS)</b> thực hiện cùng phân tích đó và còn có thể <b>giảm nhẹ hoặc dừng</b> cuộc tấn công: đóng cổng, chặn địa chỉ IP hoặc MAC cụ thể, hoặc từ chối các giao thức cụ thể. Trong hình, nó nằm trên đường đi và chặn gói tin.</p>
      <p>Hệ thống <b>quản lý thông tin và sự kiện an ninh (SIEM)</b> thu thập và phân tích dữ liệu từ nhiều nguồn (tường lửa, NIDS/NIPS, nhật ký thiết bị, nhật ký ứng dụng) để tìm các mẫu có thể cho thấy một cuộc tấn công, và phát cảnh báo. Các nhà phân tích an ninh điều tra từng cảnh báo để quyết định nó có phải mối đe dọa thật không, rồi làm theo quy trình vận hành chuẩn để giải quyết hoặc chuyển lên cấp trên.</p>`,
    cam: { target: [ST.ids + 0.8, 0.8, 0], az: -4, el: 34, dist: 62 }, lit: 'nips', look: {}, scene: 'ids',
    fig: "NIDS cảnh báo, NIPS chặn",
  },
  {
    kicker: '3.5', title: "AI trong phát hiện mối đe dọa", sub: "một xác suất, và một ngưỡng",
    body: `
      <p class="lede">Máy tính ghi nhật ký mọi hành động của người dùng, còn tường lửa, IDS, IPS và các cảm biến khác ghi nhật ký toàn bộ lưu lượng đi qua chúng. Một tổ chức cỡ vừa ghi hàng triệu, thậm chí hàng chục triệu, điểm dữ liệu mỗi ngày: nhiều hơn bất kỳ đội ngũ con người nào có thể phân tích.</p>
      <p>Các nhóm phát hiện mối đe dọa xây dựng thuật toán AI phân tích lượng dữ liệu lớn và phân loại các mẫu là độc hại hay bình thường. Các mô hình này mang tính <b>xác suất</b>: chúng báo một tỉ lệ phần trăm, khả năng một thứ là độc hại.</p>
      <p>Mỗi tổ chức đặt <b>ngưỡng</b> riêng cho mức khả năng kích hoạt cảnh báo. Trong hình (giả định: ${M.AI.benign.length + M.AI.bad.length} sự kiện, trong đó ${M.AI.bad.length} là tấn công), ngưỡng quét từ ${M.AI.lo}% đến ${M.AI.hi}%:</p>
      ${tbl(['threshold', 'alerts', "cảnh báo sai", "tấn công bị bỏ sót"], ai.map(([th, k]) => [`${th}%`, k.alerts, k.falseAlerts, k.missed]))}
      <p>Đặt <b>quá cao</b> thì các cuộc tấn công thật không bị phát hiện. Đặt <b>quá thấp</b> thì đội an ninh bị ngập trong cảnh báo sai.</p>`,
    cam: { target: [ST.ai + 0.4, 1.9, 0], az: -2, el: 8, dist: 46 }, lit: 'threshold', look: {}, scene: 'ai',
    fig: "Điểm số so với một ngưỡng quét",
  },
  {
    kicker: '3.5', title: "Chữ ký, bất thường hay kết hợp", sub: "chọn phương pháp phát hiện và cân nhắc tác động của nó",
    body: `
      <p class="lede">Phát hiện <b>dựa trên chữ ký</b> so sánh dữ liệu với một cơ sở dữ liệu các chỉ báo bị xâm phạm (IoC) đã biết, gọi là <b>chữ ký</b>. Phát hiện <b>dựa trên bất thường</b> so sánh dữ liệu với một <b>đường cơ sở</b> ghi trên các hệ thống không bị xâm phạm và cảnh báo về các loại hoặc khối lượng dữ liệu nằm ngoài dải dung sai.</p>
      <p>Trong hình, bộ kiểm tra chữ ký bắt được cuộc tấn công đã biết (${M.SIG.pks[1][0]} có trong cơ sở dữ liệu của nó) nhưng bỏ sót cuộc tấn công mới: nó chưa có chữ ký. Biểu đồ bất thường (giả định, đường cơ sở ±${M.ANOM.tol * 100}%) đánh dấu các giờ ${list(out.map(([i]) => i + 1))}, ở mức ${list(out.map(([, v]) => v))} so với đường cơ sở ${list(out.map(([i]) => M.ANOM.base[i]))}.</p>
      <p>Chọn một phương pháp, theo tiêu chí của CED:</p>
      ${tbl(['criterion', "chỉ ra"], [
        ["lưu lượng lớn", "chữ ký: hiệu quả hơn, chạy nhanh hơn"],
        ["mẫu lưu lượng ổn định", "bất thường: nó dựa vào chúng"],
        ["dữ liệu hoặc dịch vụ nhạy cảm hay trọng yếu", "kết hợp: cả hai phương pháp"],
        ["nhiều khả năng có tấn công mới", "bất thường (chữ ký không phát hiện được tấn công mới), khi kết hợp quá tốn kém"],
      ])}
      <p>Cân nhắc tác động: <b>tốc độ</b>, chữ ký nhanh hơn, nên phản ứng nhanh hơn. <b>Chi phí</b>: bất thường cần phần cứng đắt hơn, và kết hợp đắt nhất. <b>Dương tính giả</b>: chữ ký gần như không có; bất thường và kết hợp có nhiều hơn, gây lãng phí thời gian và dẫn đến <b>mệt mỏi vì cảnh báo</b>, tức là người ứng phó cho rằng cảnh báo là sai trước khi điều tra. <b>Âm tính giả</b>: hệ thống chữ ký dễ bị vượt qua hơn, và một cuộc tấn công bị bỏ sót có thể gây mất mát, tổn hại, gián đoạn hoặc phá hủy. Cơ sở dữ liệu chữ ký phải luôn được cập nhật với các IoC mới nhất.</p>`,
    cam: { target: [ST.sig - 0.5, 2.0, 0], az: -2, el: 14, dist: 66 }, lit: 'sigdb', look: {}, scene: 'sig',
    fig: "Một cuộc tấn công đã biết bị bắt, một cuộc tấn công mới bị bỏ sót",
  },
  {
    kicker: '3.5', title: "Các chỉ báo trong nhật ký", sub: "điều mỗi cuộc tấn công mạng để lại",
    body: `
      <p class="lede">IoC mạng xuất hiện trong lưu lượng mạng, thường trong các tệp bắt gói tin: ở địa chỉ IP nguồn và đích, cổng và giao thức.</p>
      ${pre(M.LOG.map(([t, l], i) => `${String(i + 1).padStart(2)}  ${t}  ${l}`), { r: M.IOC.flatMap(([ls]) => ls) })}
      ${tbl(['lines', 'indicator'], M.IOC.map(([ls, what]) => [ls.map(i => i + 1).join(', '), esc(what)]))}
      <p>Các IoC mạng theo CED: kết nối tới địa chỉ IP độc hại đã biết; <b>quét mạng trái phép</b> (các dòng ${M.IOC[0][0].map(i => i + 1).join(', ')}: cổng ${M.SCAN_PORTS.join(', ')} từ một nguồn trong vài giây); lưu lượng tăng vọt hoặc chậm lại bất thường; và <b>lưu lượng có cổng và ứng dụng không khớp</b>.</p>
      ${tbl(['attack', "cách phát hiện"], [
        ["evil twin", "thường xuyên quét tìm SSID trông đáng ngờ hoặc giống các SSID hợp pháp tại chỗ; xác định vị trí và vô hiệu hóa điểm truy cập bằng phép tam giác hóa tín hiệu"],
        ['jamming', "không thiết bị không dây nào trong một không gian vật lí kết nối được; quét nhiễu điện từ (EM) trong dải không dây"],
        ["Đầu độc ARP", "thông điệp ARP bất thường, nhất là địa chỉ MAC trùng lặp; kiểm tra bảng ARP của cổng mặc định"],
        ["Tấn công tràn MAC", "một đợt tăng vọt bất ngờ các khung Ethernet với nhiều địa chỉ MAC khác nhau; kiểm tra bảng MAC của switch"],
        ["Đầu độc DNS", "khó phát hiện; lưu lượng trang web giảm đột ngột, không giải thích được, nghĩa là cần kiểm tra các bản ghi DNS"],
        ['smurf', "số yêu cầu ICMP gửi tới địa chỉ quảng bá tăng đột ngột"],
      ])}`,
    cam: { target: [ST.log - 0.6, 2.4, 0], az: -2, el: 6, dist: 56 }, lit: 'netlog', look: {}, scene: 'log',
    fig: "Một nhật ký mạng, từng chỉ báo một",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  inet: { text: "Internet công cộng: cả khách hàng lẫn kẻ tấn công (địa chỉ giả định).", facts: () => [['customer', N.customer], ['adversary', N.attacker]] },
  fwA: { text: "Tường lửa A, giữa internet và vùng mạng con được che chắn: chỉ HTTPS tới máy chủ web mới vào được.", facts: () => rules(M.FW_A).map((r, i) => [`rule ${i + 1}`, esc(r.replace(/^Rule \d+: /, ''))]) },
  dmz: { text: "Vùng mạng con được che chắn (DMZ): nằm sau một tường lửa nhưng vẫn truy cập được từ bên ngoài. Nó chứa máy chủ web hướng ra công chúng, tách khỏi mạng nội bộ.", facts: () => [["máy chủ web", N.web], ['zone', "an ninh thấp hơn"]] },
  fwB: { text: "Tường lửa B, trước mạng LAN: chặt chẽ hơn. Không gì khởi đầu từ ngoài LAN tới được máy chủ tệp, kể cả từ vùng mạng con được che chắn.", facts: () => rules(M.FW_B).map((r, i) => [`rule ${i + 1}`, esc(r.replace(/^Rule \d+: /, ''))]) },
  lan: { text: "Mạng LAN nội bộ: máy tính nhân viên và máy chủ tệp chứa hồ sơ nhạy cảm.", facts: () => [['network', N.lan], ["máy chủ tệp", N.file]] },
  netpk: { text: "Mỗi gói tin được kiểm tra bởi từng tường lửa nó gặp; quy tắc khớp đầu tiên quyết định.", facts: s => { const k = M.NET_PK[M.netAt(at(s, 'net')).k]; return [['packet', esc(k.name)], ['result', `${k.verdict} tại Tường lửa ${k.fw}, quy tắc ${k.rule + 1}`]]; } },
  gateway: { text: "Cổng mặc định và bảng ARP của nó: mỗi địa chỉ IP được ghép với một địa chỉ MAC.", facts: s => [["hàng của laptop", M.arpMac(at(s, 'arp'))]] },
  arplan: { text: "Mạng LAN: một switch nối cổng mạng, laptop và thiết bị của kẻ tấn công.", facts: () => [['laptop', `${A.target.ip} · ${A.target.mac}`]] },
  arpattacker: { text: "Kẻ tấn công gửi các phản hồi ARP giả mạo gắn IP của laptop với MAC của chính nó (giả mạo MAC), rồi sao chép các khung và chuyển tiếp: một cuộc tấn công on-path.", facts: s => [['adversary', `${A.attacker.ip} · ${A.attacker.mac}`], ["bản sao đã giữ", M.arpCopied(at(s, 'arp'))]] },
  arpframes: { text: "Các khung gửi cho laptop. Mỗi khung đi tới MAC nào mà bảng của cổng mạng chỉ ra khi nó rời đi.", facts: s => [["bảng ghi", M.arpMac(at(s, 'arp'))]] },
  switch: { text: `Switch và bảng địa chỉ MAC của nó (${F.cap} hàng trong hình này). Với bảo mật cổng, một cổng học tối đa ${F.maxPerPort} địa chỉ rồi bị đóng.`, facts: s => { const t = M.macTable(at(s, 'flood'), false); return [["số hàng đã dùng", `${t.rows.length} of ${F.cap}`], ["số hàng giả", t.rows.filter(r => r.fake).length]]; } },
  floodpcs: { text: "Ba thiết bị hợp pháp, mỗi thiết bị một cổng.", facts: () => F.legit.map(([nm, mac, p]) => [`${nm} · cổng ${p}`, mac]) },
  flooder: { text: `Kẻ tấn công ở cổng ${F.port}: hết khung này đến khung khác, mỗi khung từ một địa chỉ MAC bịa ra khác nhau.`, facts: s => [["khung giả đã gửi", M.macTable(at(s, 'flood'), false).sent]] },
  floodframe: { text: "Khung của PC 1 gửi PC 3: tới một cổng nếu switch biết PC 3 ở đâu, ra mọi cổng nếu không.", facts: () => [["không có bảo mật cổng", 'broadcast'], ["có bảo mật cổng", "chỉ PC 3"]] },
  browser: { text: "Laptop của người dùng hỏi máy chủ DNS địa chỉ của tên, rồi truy cập bất cứ thứ gì được trả về.", facts: () => [['name', D.name]] },
  resolver: { text: "Máy chủ DNS trả lời từ các bản ghi trong bộ nhớ đệm của nó.", facts: s => [['record', M.dnsAt(at(s, 'dns')).poisoned ? D.fake : D.real]] },
  realsite: { text: "Trang thật. Sau khi bị đầu độc, lưu lượng của nó giảm: một dấu hiệu cần kiểm tra các bản ghi DNS.", facts: () => [['address', D.real]] },
  fakesite: { text: "Trang giả dạng: một trang đăng nhập giả thu lấy thông tin đăng nhập người dùng gõ (credential harvesting).", facts: () => [['address', D.fake]] },
  dnsadv: { text: "Kẻ tấn công giả làm một máy chủ tên miền có thẩm quyền và cài một bản ghi giả.", facts: () => [['planted', `${D.name} → ${D.fake}`]] },
  smurfadv: { text: "Kẻ tấn công gửi các yêu cầu ICMP tới địa chỉ quảng bá, với địa chỉ của nạn nhân làm nguồn.", facts: () => [['requests', Sm.sent], ['to', Sm.bcast]] },
  smurfgw: { text: "Cổng mạng chuyển mỗi yêu cầu tới địa chỉ quảng bá cho mọi thiết bị trên mạng.", facts: () => [['devices', Sm.hosts]] },
  smurflan: { text: "Mọi thiết bị trả lời yêu cầu, về địa chỉ mà nó đến từ đó: địa chỉ của nạn nhân.", facts: () => [['network', Sm.net]] },
  victim: { text: "Nạn nhân nhận những phản hồi mà nó chưa từng yêu cầu, đủ để chặn các thông điệp hợp lệ: một cuộc tấn công từ chối dịch vụ.", facts: s => [['replies', `${M.smurfAt(at(s, 'smurf')).replies} of ${M.SMURF_REPLIES}`]] },
  building: { text: "Không gian vật lí mà mạng không dây cần phủ.", facts: () => [["bức tường gần nhất tính từ điểm truy cập", `${M.WIFI_WALL} m`]] },
  wap: { text: "Điểm truy cập không dây. Đã cấu hình: tắt khung beacon, giảm công suất, WPA3, lọc MAC và xác thực.", facts: () => [["tầm phát trước", `${W.reach} m`], ["tầm phát sau", `${W.cut} m`]] },
  outsider: { text: "Một kẻ tấn công bên ngoài tòa nhà, bắt các khung beacon: SSID và giao thức mã hóa.", facts: () => [['distance', `${M.WIFI_DOUT.toFixed(1)} m`], ["nghe được, trước", M.hearsOutside(false) ? 'yes' : 'no'], ["nghe được, sau", M.hearsOutside(true) ? 'yes' : 'no']] },
  rogue: { text: "Một điểm truy cập giả mạo cắm vào cổng mạng đang mở: truy cập không dây vào LAN vượt qua các tường lửa.", facts: () => [['defense', "bảo mật cổng, lọc MAC"]] },
  riskhigh: { text: M.RISKS[0][1] + '.', facts: () => [['risk', 'high'], ['why', M.RISKS[0][4]]] },
  riskmod: { text: M.RISKS[1][1] + '.', facts: () => [['risk', 'moderate'], ['why', M.RISKS[1][4]]] },
  risklow: { text: M.RISKS[2][1] + '.', facts: () => [['risk', 'low'], ['why', M.RISKS[2][4]]] },
  remote: { text: "Laptop của một nhân viên từ xa, trên một mạng mà tổ chức không kiểm soát.", facts: () => [['authentication', "MFA hoặc một cặp khóa"]] },
  vinet: { text: "Internet công cộng giữa laptop và văn phòng.", facts: () => [["lưu lượng ngoài đường hầm", 'unprotected']] },
  tunnel: { text: "Đường hầm VPN: lưu lượng của laptop, được mã hóa, tới cổng VPN của văn phòng.", facts: () => [['gateway', M.VPN.office]] },
  office: { text: "Mạng văn phòng, chỉ tới được qua cổng VPN.", facts: () => [['gateway', M.VPN.office]] },
  splitsite: { text: "Một trang web công cộng. Với đường hầm tách, laptop tới nó trực tiếp, ngoài đường hầm.", facts: s => [["đường hầm tách", M.vpnAt(at(s, 'vpn')).split > 0.5 ? "bật (bị cấm)" : 'off']] },
  vpnpolicy: { text: "Chính sách VPN: ai được dùng VPN, họ xác thực thế nào, và không dùng đường hầm tách.", facts: () => [['kind', "biện pháp kiểm soát quản lý"]] },
  flat: { text: "Một mạng phẳng: mọi thiết bị đều tới được mọi thiết bị khác.", facts: s => [['infected', `${M.infectedAt(at(s, 'seg'), false)} of ${M.SEG.n}`]] },
  segmented: { text: "Cùng các thiết bị ở hai mạng con, có tường lửa ở giữa: vụ xâm phạm chỉ ở trong một mạng.", facts: s => [['infected', `${M.infectedAt(at(s, 'seg'), true)} of ${M.SEG.n}`], ['subnets', M.SUBNETS.join(', ')]] },
  fwpk: { text: "Cùng một gói tin được gửi tới cả ba tường lửa.", facts: s => { const p = M.FW_PKS[M.fwAt(at(s, 'fw')).k]; return [['packet', esc(p.name)], ["tiêu đề được phép", p.header ? 'yes' : 'no'], ["trong một kết nối", p.state ? 'yes' : 'no'], ["nội dung sạch", p.clean ? 'yes' : 'no']]; } },
  stateless: { text: "Tường lửa không trạng thái: lọc theo tiêu đề gói tin (địa chỉ IP, cổng, giao thức).", facts: () => [["xem xét", M.FW_TYPES[0][1]]] },
  stateful: { text: "Tường lửa có trạng thái (lọc gói động): còn theo dõi trạng thái của từng kết nối.", facts: () => [["xem xét", M.FW_TYPES[1][1]]] },
  ngfw: { text: "Tường lửa thế hệ mới: lọc không trạng thái và có trạng thái cộng thêm ngăn chặn xâm nhập, kiểm tra gói tin sâu và lọc theo ứng dụng.", facts: () => [["xem xét", M.FW_TYPES[2][1]]] },
  acltable: { text: "ACL, kiểm tra từ trên xuống. Quy tắc đầu tiên khớp được thực thi; quy tắc cuối từ chối mọi thứ còn lại.", facts: s => { const a = M.aclAt(at(s, 'acl')); return [['packet', M.pkText(M.ACL_PK[a.k])], ["khớp đầu tiên", `quy tắc ${a.hit + 1}: ${M.ACL[a.hit].act}`]]; } },
  aclwall: { text: "Tường lửa trước máy chủ web.", facts: () => [['rules', M.ACL.length]] },
  aclpk: { text: "Các gói tin đi vào, từng gói một.", facts: s => [['packet', M.pkText(M.ACL_PK[M.aclAt(at(s, 'acl')).k])]] },
  order1: { text: "Thứ tự theo CED: cho phép SSH, rồi từ chối TCP đi vào còn lại.", facts: () => M.ORDER_PK.map(p => [M.pkText(p), M.decide(M.ORDER[0], p)]) },
  order2: { text: "Đảo ngược: quy tắc từ chối khớp mọi gói TCP trước, kể cả SSH.", facts: () => M.ORDER_PK.map(p => [M.pkText(p), M.decide(M.ORDER[1], p)]) },
  nids: { text: "NIDS phân tích một bản sao của lưu lượng và tạo cảnh báo. Nó không chặn cuộc tấn công.", facts: () => [['response', 'alert']] },
  nips: { text: "NIPS nằm trên đường đi: nó có thể đóng cổng, chặn địa chỉ IP hoặc MAC, hoặc từ chối giao thức.", facts: () => [['response', 'block']] },
  siem: { text: "SIEM thu thập và phân tích dữ liệu từ nhiều nguồn để tìm các mẫu tấn công; các nhà phân tích điều tra cảnh báo của nó.", facts: () => [['sources', M.LOG_SOURCES.join(', ')]] },
  aiplot: { text: "Các sự kiện được mô hình AI chấm điểm: khả năng mỗi sự kiện là độc hại (giả định).", facts: () => [["sự kiện bình thường", M.AI.benign.length], ['attacks', M.AI.bad.length]] },
  threshold: { text: "Ngưỡng cảnh báo: các sự kiện có điểm bằng hoặc cao hơn nó sẽ phát cảnh báo.", facts: s => { const th = M.aiThreshold(at(s, 'ai')), k = M.aiCounts(th); return [['threshold', `${Math.round(th)}%`], ["cảnh báo sai", k.falseAlerts], ["tấn công bị bỏ sót", k.missed]]; } },
  sigdb: { text: "Phát hiện dựa trên chữ ký: nhanh, gần như không dương tính giả, nhưng mù trước một cuộc tấn công mới cho đến khi chữ ký của nó được thêm.", facts: () => [['signatures', M.SIG.db.join(', ')]] },
  anomaly: { text: `Phát hiện dựa trên bất thường: lưu lượng so với một đường cơ sở ghi trên các hệ thống sạch, với dung sai ±${M.ANOM.tol * 100}%.`, facts: () => [["giờ nằm ngoài", out.map(([i]) => i + 1).join(', ')]] },
  netlog: { text: "Một nhật ký mạng (giả định). Mỗi nhóm dòng đỏ là một chỉ báo.", facts: s => [['indicator', esc(M.IOC[M.logAt(at(s, 'log')).k][1])]] },
};
