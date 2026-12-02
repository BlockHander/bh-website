// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, address and line of output comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const C = s => `<code>${esc(s)}</code>`;
const list = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const arrow = p => p.join(' → ');
const N = M.NAT, B6 = M.V6, E6 = M.V6EX;
const hopTrans = M.ROUTE0.length - 1, G_R = M.NET_R;

export const PAGES = [
  {
    kicker: "Chương 4", title: "Quản lý các kết nối toàn cầu", sub: "giao thức, định tuyến và bảo vệ một mạng lớn",
    body: `
      <p class="lede">Một giao dịch thanh toán bằng thẻ tại quầy thanh toán của cửa hàng tạp hóa không dừng lại trong cửa hàng. Nó đi ra qua cổng kết nối của cửa hàng, băng qua các bộ định tuyến do các nhà cung cấp dịch vụ Internet vận hành, rồi đến một máy chủ thanh toán; phê duyệt quay về theo đúng đường đó.</p>
      <p>Trong hình (một cửa hàng giả định), yêu cầu đi qua ${hopTrans} chặng: ${arrow(['checkout', 'gateway', "bộ định tuyến ISP", "bộ định tuyến ISP", "máy chủ thanh toán"])}. Nếu bất kì phần nào của đường đó bị hỏng, quầy thanh toán sẽ không nhận thẻ được nữa.</p>
      <p>Chương này là Đơn vị 4 của AP Networking, <b>Quản lý các kết nối toàn cầu</b>, đơn vị cuối cùng trong bốn đơn vị của khóa học. Các Đơn vị 1–3 đi từ một thiết bị ra ngoài, tới một mạng gia đình hoặc văn phòng nhỏ dùng chung, rồi tới một mạng cục bộ có nhiều thiết bị; Đơn vị 4 nối các mạng đó với phần còn lại của thế giới.</p>
      <p>Đơn vị này gồm: chuyện gì xảy ra khi mạng hỏng hoặc gặp sự cố (4.1), các giao thức cùng mô hình OSI và TCP/IP (4.2), dòng lệnh và truyền tệp an toàn (4.3), dữ liệu di chuyển giữa các mạng như thế nào (4.4), giám sát và bảo vệ một mạng lớn (4.5), và thiết kế để đáng tin cậy và dễ mở rộng với IPv6 và dự phòng (4.6).</p>`,
    cam: { target: [ST.open - 0.2, 0, 0.2], az: -6, el: 36, dist: 46 }, lit: 'pay0', look: {}, scene: 'open',
    fig: "Một giao dịch thanh toán băng qua Internet",
  },
  {
    kicker: '4.1', title: "Bộ ba CIA", sub: "tính bảo mật, tính toàn vẹn, tính khả dụng",
    body: `
      <p class="lede">Tính bảo mật, tính toàn vẹn và tính khả dụng là nền tảng của giao tiếp mạng an toàn và đáng tin cậy, và gộp lại được gọi là <b>bộ ba CIA</b>.</p>
      <p><b>Tính bảo mật</b> nghĩa là ${M.CIA[0].means}. <b>Tính toàn vẹn</b> nghĩa là ${M.CIA[1].means}. <b>Tính khả dụng</b> nghĩa là ${M.CIA[2].means}.</p>
      ${tbl(["khi điều này bị xâm phạm", "bằng chứng của vụ xâm phạm"], M.CIA.map(c => [`<b>${c.name}</b>`, c.signs.join('; ')]))}
      <p>Các vi phạm bộ ba này thường xảy ra <b>cùng lúc</b>, gây tác động lớn hơn. Trong hình, từng trụ cột lần lượt bị phá vỡ, rồi cả ba cùng lúc. Ở cửa hàng tạp hóa trong tình huống của bài, giá sai và các mặt hàng bị báo hết hàng dù vẫn còn là vấn đề toàn vẹn; thanh toán không ổn định là vấn đề khả dụng; số thẻ bị phát hiện rời khỏi mạng sẽ là vấn đề bảo mật.</p>
      <p>Tìm ra toàn bộ phạm vi của một sự cố nghĩa là điều tra chuyện gì đã xảy ra, ai bị ảnh hưởng và dữ liệu hay dịch vụ bị tác động ra sao, bằng cách xem xét ${list(M.INVESTIGATE)}.</p>`,
    cam: { target: [ST.cia, 2.4, 0], az: -4, el: 12, dist: 38 }, lit: 'conf', look: {}, scene: 'cia',
    fig: "Bộ ba CIA",
  },
  {
    kicker: '4.1', title: "Khi kết nối bị lỗi", sub: "thời điểm, hệ thống và dài hạn",
    body: `
      <p class="lede">Kết nối mạng hỗ trợ những tác vụ thiết yếu: giao tiếp, truy cập dữ liệu và cung cấp dịch vụ. Khi nó không ổn định, người dùng và nhân viên có thể mất quyền truy cập các hệ thống thiết yếu, dẫn đến chậm trễ, sai sót hoặc giảm năng suất.</p>
      <p>Tác động phụ thuộc vào <b>thời điểm</b> xảy ra gián đoạn và <b>loại hệ thống</b> bị ảnh hưởng. Hình là một ngày thứ Bảy của một cửa hàng giả định, ${M.TX_DAY} giao dịch thanh toán bằng thẻ từ ${M.clock(M.HOURS.from)} đến ${M.clock(M.HOURS.from + M.HOURS.tx.length)}. Cùng một sự cố ngừng hoạt động ${M.OUT.len} giờ làm mất ${M.MISS_PEAK} giao dịch vào giờ cao điểm cuối buổi sáng (${M.clock(M.OUT.peak)}–${M.clock(M.OUT.peak + M.OUT.len)}) nhưng chỉ ${M.MISS_LOW} vào buổi tối vắng khách (${M.clock(M.OUT.low)}–${M.clock(M.OUT.low + M.OUT.len)}): sự cố vào lúc hoạt động cao điểm gây tác động lớn hơn sự cố vào lúc ít người dùng.</p>
      <p>Với <b>cơ sở hạ tầng trọng yếu</b> như ứng phó khẩn cấp, điện hoặc nước, gián đoạn vào bất kì lúc nào cũng có thể gây hậu quả nghiêm trọng. Ở những lĩnh vực như chuỗi cung ứng thực phẩm, y tế và quân sự, gián đoạn kết nối có thể gây hậu quả nghiêm trọng về hoạt động hoặc an toàn cộng đồng.</p>
      <p>Các sự cố kéo dài hoặc lặp lại có hậu quả <b>dài hạn</b>: thiệt hại tài chính do bỏ lỡ giao dịch hoặc giảm năng suất; tổn hại danh tiếng khiến khách hàng hoặc nhà đầu tư quay lưng; và sự xói mòn niềm tin của công chúng, đặc biệt đối với các cơ quan công và dịch vụ thiết yếu.</p>`,
    cam: { target: [ST.outage, 0.9, 0], az: -3, el: 6, dist: 34 }, lit: 'outwin', look: {}, scene: 'outage',
    fig: "Một sự cố, hai thời điểm trong ngày",
  },
  {
    kicker: '4.2', title: "Các giao thức tìm ra đích đến", sub: "MAC và ARP, IP, DHCP, DNS",
    body: `
      <p class="lede"><b>Các giao thức mạng</b> quy định những quy tắc bảo đảm dữ liệu được nhận biết và xử lý đúng cách khi truyền. Một số giao thức xác định thiết bị và mạng, để dữ liệu được chuyển đến đúng đích.</p>
      ${tbl(["giao thức hoặc địa chỉ", "tác dụng"], [["Địa chỉ MAC và ARP", "xác định các thiết bị trên một mạng cục bộ"], ["Địa chỉ IP", "xác định các thiết bị cục bộ và từ xa"], ['DHCP', "tự động gán địa chỉ IP cho các thiết bị"], ['DNS', "dịch tên miền thành địa chỉ IP"]])}
      <p>Hình theo dõi một máy tính xách tay gia nhập mạng. <b>DHCP</b>: nó xin một địa chỉ, và máy chủ DHCP (ở đây là bộ định tuyến cổng) cấp ${M.DHCP.ip}, với mặt nạ ${M.DHCP.mask}, cổng kết nối ${M.DHCP.gw} và một máy chủ DNS.</p>
      <p><b>DNS</b>: người dùng gõ ${M.DNS.name}; máy tính xách tay hỏi một máy chủ DNS, máy chủ này trả lời bằng một trong các địa chỉ IP công cộng của Google, chẳng hạn ${M.DNS.ip} (ví dụ của khung chương trình). Tên dành cho con người; mạng định tuyến theo địa chỉ.</p>
      <p><b>ARP</b>: để chuyển một khung đến cổng kết nối, máy tính xách tay cần địa chỉ MAC của cổng kết nối. Nó phát quảng bá “ai có ${M.DHCP.gw}?” tới mọi thiết bị trong mạng cục bộ, và cổng kết nối trả lời bằng ${M.MAC.gw}.</p>`,
    cam: { target: [ST.address - 0.8, 1.2, -1.4], az: -6, el: 30, dist: 54 }, lit: 'asks', look: {}, scene: 'address',
    fig: "DHCP, DNS và ARP",
  },
  {
    kicker: '4.2', title: "Các giao thức đóng gói và phục vụ", sub: "ICMP, TCP và UDP; tệp, web và email",
    body: `
      <p class="lede">Các giao thức khác quy định cách dữ liệu được đóng gói và kiểm tra.</p>
      <p><b>ICMP</b> báo cáo thời gian truyền và các lỗi trong quá trình truyền dữ liệu; các công cụ như <b>ping</b> và <b>traceroute</b> dùng nó.</p>
      <p><b>TCP</b> (Transmission Control Protocol, giao thức điều khiển truyền) <b>hướng kết nối</b>: nó theo dõi các xác nhận và gửi lại dữ liệu bị thiếu. Nó được dùng khi việc truyền đầy đủ và chính xác là thiết yếu. <b>UDP</b> (User Datagram Protocol, giao thức datagram người dùng) <b>không kết nối</b>: nó được dùng khi tốc độ quan trọng hơn độ chính xác, như khi phát trực tuyến hoặc chơi game trực tuyến.</p>
      <p>Trong hình, cả hai làn đều mất mảnh ${M.TU.lost + 1} trên ${M.TU.n}. TCP không nhận được xác nhận cho mảnh đó nên gửi lại; cả ${M.TU.n} mảnh đều đến nơi. UDP không gửi phản hồi nào và cũng không gửi lại gì: ${M.TU.n - 1} trên ${M.TU.n} mảnh đến nơi, nhanh hơn.</p>
      <p>Còn có những giao thức khác cho phép người dùng tương tác với nội dung và dịch vụ bằng cách quy định cách dữ liệu được yêu cầu, gửi và nhận:</p>
      ${tbl(['protocol', "dùng để", 'port'], M.SERVICES)}`,
    cam: { target: [ST.proto - 0.2, 0.3, 0.2], az: -4, el: 36, dist: 44 }, lit: 'tcp', look: {}, scene: 'proto',
    fig: "TCP gửi lại; UDP thì không",
  },
  {
    kicker: '4.2', title: "Mô hình OSI và TCP/IP", sub: "các tầng, và dữ liệu được gọi là gì ở mỗi tầng",
    body: `
      <p class="lede">Các mô hình <b>OSI</b> (Open Systems Interconnection, kết nối các hệ thống mở) và <b>TCP/IP</b> mô tả cách máy tính giao tiếp trên mạng, và cho ta một ngôn ngữ chung về thiết bị mạng, giao thức và dữ liệu.</p>
      <p>Mô hình OSI sắp xếp các giao thức thành bảy tầng theo chức năng. Chúng tương ứng với bốn tầng của TCP/IP: các tầng OSI 1–2 ứng với truy cập mạng, tầng 3 ứng với internet, tầng 4 ứng với giao vận, và các tầng 5–7, thường gọi là <b>các tầng trên</b>, ứng với ứng dụng.</p>
      ${tbl(["Tầng OSI", 'includes', 'PDU', "Tầng TCP/IP"], M.OSI.map(([n, nm, pdu, has]) => [`${n} · ${nm}`, n >= 5 ? "các tầng trên: giao thức tầng ứng dụng, như DNS, HTTPS" : has, pdu, M.tcpipOf(n)]))}
      <p><b>Đơn vị dữ liệu giao thức</b> (PDU) là một đơn vị thông tin đơn lẻ được gửi qua mạng: dữ liệu cộng với thông tin giao thức cần để gửi nó. Nó thay đổi ở mỗi tầng khi được <b>đóng gói</b> thêm thông tin. Trong hình, dữ liệu (màu đỏ) đi xuống ngăn xếp của bên gửi: tiêu đề giao vận tạo thành một <b>phân đoạn</b>, tiêu đề mạng tạo thành một <b>gói tin</b>, tiêu đề và phần đuôi liên kết dữ liệu tạo thành một <b>khung</b>, và tầng vật lý gửi đi dưới dạng các <b>bit</b>. Tầng truy cập mạng của TCP/IP bao gồm các bit và khung.</p>`,
    cam: { target: [ST.osi - 0.2, 2.3, 0.4], az: -6, el: 12, dist: 38 }, lit: 'pdu', look: {}, scene: 'osi',
    fig: "Đi xuống ngăn xếp: đóng gói",
  },
  {
    kicker: '4.2', title: "Khắc phục sự cố theo từng tầng", sub: "từ dưới lên, từ trên xuống, từ giữa ra",
    body: `
      <p class="lede">Các tầng của mô hình OSI và TCP/IP có thể giúp cấu trúc việc khắc phục sự cố. Dùng mô hình giúp khoanh vùng vấn đề vào một tầng, một sự cố cáp ở tầng vật lý hay một sự cố tường lửa ở tầng giao vận, và cho biết nên bắt đầu từ đâu và kiểm tra gì tiếp theo.</p>
      ${tbl(['layer', 'includes'], M.TLAYERS.map(([a, b]) => [a, b]))}
      <p>Chọn cách tiếp cận nào phụ thuộc vào các triệu chứng:</p>
      ${tbl(['approach', 'starts'], M.APPROACH.map(([a, b]) => [a, b]))}
      <p>Trong hình, lỗi là một quy tắc tường lửa, ở tầng giao vận. Cách từ dưới lên kiểm tra ${M.checksTo(M.APPROACH[0][2])} tầng để đến được nó; cách từ trên xuống và từ giữa ra kiểm tra ${M.checksTo(M.APPROACH[1][2])} tầng mỗi cách. Nếu cáp bị rút ra, cách từ dưới lên sẽ tìm thấy nó trước. Đèn báo liên kết tắt gợi ý bắt đầu từ dưới cùng; một ứng dụng lỗi trong khi các ứng dụng khác vẫn chạy gợi ý bắt đầu từ trên cùng.</p>`,
    cam: { target: [ST.trouble + 1.0, 2.2, 0], az: -4, el: 12, dist: 36 }, lit: 'checker', look: {}, scene: 'trouble',
    fig: "Ba cách đi qua các tầng",
  },
  {
    kicker: '4.3', title: "Dòng lệnh", sub: "đường dẫn, dấu nhắc và thư mục làm việc",
    body: `
      <p class="lede"><b>GUI</b> có thể trực quan hơn, nhưng <b>CLI</b> (giao diện dòng lệnh) giúp việc tự động hóa và lặp lại tác vụ trở nên đơn giản. Nhiều thiết bị chỉ có CLI: nó chiếm ít dung lượng và tốn ít sức xử lý hơn GUI, nhường nhiều hơn cho các tác vụ, ứng dụng và dung lượng lưu trữ của người dùng.</p>
      <p>Trong <b>Linux</b>, một vị trí bắt đầu từ thư mục gốc, ${C('/')}, theo sau là tên các thư mục lồng nhau. Trong ${C('/home/user/Desktop')}, home là một thư mục trong thư mục gốc, user nằm trong home, và Desktop nằm trong user. Nhiều shell hiển thị dấu nhắc với ký hiệu đô la, ${C('$')}; dấu ngã, ${C('~')}, nghĩa là thư mục home của người dùng hiện tại:</p>
      ${pre([`${M.prompt('/home/user/Desktop')}`, `${M.prompt(M.HOME)}`])}
      <p>Dòng thứ nhất sẵn sàng nhận lệnh trong Desktop, dòng thứ hai trong thư mục home của người dùng. <b>Command Prompt</b>, CLI độc quyền của Windows, bắt đầu đường dẫn bằng một ký tự ổ đĩa, như ${C(M.WIN.path)}, và sẵn sàng khi hiện dấu ngoặc nhọn phải: ${C(M.WIN.prompt)}.</p>
      <p>Một <b>đường dẫn tuyệt đối</b> bắt đầu từ thư mục gốc (${C('/home/user/Desktop')}); một <b>đường dẫn tương đối</b> bắt đầu từ thư mục làm việc: từ ${C(M.HOME)}, đường dẫn tương đối ${C("Desktop")} nghĩa là ${C('/home/user/Desktop')}. Trong hình, thư mục làm việc (màu đỏ) di chuyển khi phiên làm việc chạy.</p>`,
    cam: { target: [ST.cli + 0.4, 1.9, 0], az: -2, el: 6, dist: 46 }, lit: 'cwd', look: {}, scene: 'cli',
    fig: "Một hệ thống tệp và một phiên làm việc",
  },
  {
    kicker: '4.3', title: "Lệnh, tùy chọn và đối số", sub: "cd, ls, dir, pwd, help và man",
    body: `
      <p class="lede">Các lệnh CLI theo một cú pháp: <b>lệnh</b>, <b>tùy chọn</b>, <b>đối số</b>. Lệnh là chương trình cần chạy; tùy chọn (còn gọi là switch hoặc flag, thường bắt đầu bằng dấu gạch ngang) thay đổi cách nó hoạt động hoặc kết quả nó xuất ra; đối số cho biết nó xử lý cái gì, chẳng hạn một tệp hoặc đường dẫn.</p>
      ${tbl(['command', "tác dụng"], [[C('ls'), "liệt kê thư mục làm việc, không có tệp ẩn"], [C("ls -a"), "liệt kê tất cả, kể cả tệp và thư mục ẩn"], [C("ls user1"), "liệt kê thư mục user1, không có tệp ẩn"], [C("ls -a user1"), "liệt kê user1, kể cả tệp ẩn"]])}
      <p>Để di chuyển: ${C('cd')} đổi thư mục làm việc, ${C('ls')} liệt kê một thư mục (Mac/Linux), ${C('dir')} xem một thư mục (Windows), và ${C('pwd')} hiển thị thư mục làm việc (Mac/Linux). Với ${C('cd')}:</p>
      ${tbl(['command', "chuyển đến"], [[C("cd subdirectory_name"), "một thư mục con của vị trí hiện tại"], [C("cd .."), "một bước về phía thư mục gốc"], [C("cd ~"), "thư mục home"], [C("cd /"), "thư mục gốc"]])}
      <p>Phiên làm việc trong hình chạy ${list(M.SESSION.map(s => C(s.c)))}. Những tên bắt đầu bằng dấu chấm, như ${C('.bashrc')}, là tên ẩn: chúng chỉ hiện ra khi dùng ${C('-a')}.</p>
      <p>${C('help')} cho một cái nhìn tổng quan về một lệnh; ${C('man')} cho tài liệu chi tiết của nó, mọi tùy chọn và cách dùng.</p>`,
    cam: { target: [ST.cli + 4.6, 2.2, 0], az: -2, el: 6, dist: 28 }, lit: 'term', look: {}, scene: 'cli',
    fig: "Một phiên làm việc, từng lệnh một",
  },
  {
    kicker: '4.3', title: "Truyền tệp an toàn", sub: "SSH và SFTP",
    body: `
      <p class="lede"><b>SSH</b> (Secure Shell) là một giao thức dùng ở CLI để kết nối an toàn với các hệ thống từ xa. Nó mã hóa mọi dữ liệu trao đổi giữa người dùng và thiết bị từ xa.</p>
      <p><b>SFTP</b> (Secure File Transfer Protocol, giao thức truyền tệp an toàn) truyền tệp giữa các thiết bị. Nó dùng SSH cho kết nối, nên mọi dữ liệu, kể cả thông tin đăng nhập, đều được mã hóa trên đường đi. SSH và SFTP đều dùng <b>cổng ${M.SFTP.port}</b>.</p>
      <p>Một phiên bắt đầu bằng ${C("sftp <remote_username>@<remote_hostname_or_IP_address>")}. Để kết nối đến người dùng ${M.SFTP.user} tại ${M.SFTP.host} (ví dụ của khung chương trình):</p>
      ${pre(M.SFTP_LINES.map(([, l]) => l))}
      <p>Sau đó người dùng nhập mật khẩu; như một tính năng bảo mật, không có gì hiện ra khi gõ. Bên trong phiên ${C('ls')}, ${C('cd')} và ${C('pwd')} tác động lên thiết bị <b>từ xa</b>. ${C("get filename")} <b>tải xuống</b> một tệp từ thiết bị từ xa về thiết bị cục bộ; ${C("put filename")} <b>tải lên</b> một tệp từ thiết bị cục bộ lên thiết bị từ xa.</p>`,
    cam: { target: [ST.sftp, 2.2, -0.6], az: -4, el: 14, dist: 42 }, lit: 'tunnel', look: {}, scene: 'sftp',
    fig: "Một phiên SFTP qua SSH",
  },
  {
    kicker: '4.4', title: "Rời khỏi mạng cục bộ", sub: "cổng kết nối mặc định và NAT",
    body: `
      <p class="lede">Để đánh địa chỉ cho dữ liệu, một host gửi so sánh địa chỉ IPv4 và mặt nạ mạng con của chính nó với của đích. Nếu đích nằm trên một <b>mạng khác</b>, dữ liệu đi đến <b>cổng kết nối mặc định</b> và phải đi qua một hoặc nhiều bộ định tuyến.</p>
      <p>Máy tính xách tay trong hình là ${N.priv} với mặt nạ ${N.mask}: mạng của nó là ${M.netOf(N.priv, N.mask)}. Máy chủ web, ${N.server}, nằm trên mạng ${M.netOf(N.server, N.mask)}, một mạng khác, nên gói tin đi đến cổng kết nối, ${N.gw}. Một gói tin gửi đến ${N.peer} (mạng ${M.netOf(N.peer, N.mask)}) sẽ đi thẳng đến nó.</p>
      <p><b>Chuyển đổi địa chỉ mạng</b> (NAT) cho phép các thiết bị bên trong có địa chỉ IP riêng gửi dữ liệu đến và nhận dữ liệu từ các thiết bị bên ngoài. Cổng kết nối thay địa chỉ nguồn của mỗi gói tin đi ra bằng địa chỉ bên ngoài duy nhất của nó, nên nhiều thiết bị dùng chung một địa chỉ IP công cộng. NAT tiết kiệm địa chỉ công cộng và thêm một lớp bảo mật.</p>
      <p>Trong ví dụ của khung chương trình, bộ định tuyến thay ${N.priv} bằng địa chỉ công cộng ${N.pub} của nó khi lưu lượng đi ra. Phản hồi của máy chủ web được gửi đến ${N.pub}, và bộ định tuyến dịch ngược địa chỉ đích về ${N.priv} để chuyển đến đúng thiết bị.</p>`,
    cam: { target: [ST.nat + 0.2, 0.6, 0], az: -4, el: 34, dist: 49 }, lit: 'natpk', look: {}, scene: 'nat',
    fig: "NAT tại cổng kết nối",
  },
  {
    kicker: '4.4', title: "Bảng định tuyến và số đo (metric)", sub: "số đo thấp nhất thắng",
    body: `
      <p class="lede">Bộ định tuyến và bộ chuyển mạch có khả năng định tuyến dùng một <b>bảng định tuyến</b> để quyết định gửi gói tin đi đâu: nó liệt kê các mạng đã biết và đường đi tốt nhất đến mỗi mạng. Một <b>chặng</b> (hop) là mỗi lần chuyển tiếp từ bộ định tuyến này sang bộ định tuyến khác; chặng đầu đi qua cổng kết nối, các chặng sau thường đi qua các bộ định tuyến do ISP vận hành. Trên mạng đích, bộ định tuyến cuối cùng chuyển gói tin đến thiết bị theo địa chỉ IP riêng của nó.</p>
      <p>Một mục trong bảng định tuyến chứa địa chỉ và mặt nạ mạng con của mạng đích, địa chỉ của chặng kế tiếp, giao diện vật lý hướng về chặng kế tiếp, và <b>số đo</b> (metric): một thước đo chi phí, chẳng hạn số chặng hoặc thời gian. Trong hình, R1 có hai đường đến ${M.DEST.net}/${M.prefix(M.DEST.mask)}: qua R2 (số đo ${M.metricVia('R2', M.COST)}) và qua R3 (số đo ${M.metricVia('R3', M.COST)}). Số đo thấp hơn thắng: ${arrow(M.BEST.p)}.</p>
      <p>Các đường đi được đặt <b>tĩnh</b> hoặc <b>động</b> bởi một giao thức định tuyến, thứ quy định cách các bộ định tuyến giao tiếp với nhau và chọn đường. Số đo phản ánh các điều kiện như khoảng cách, tốc độ hoặc băng thông, và thay đổi theo thời gian cùng với tình trạng nghẽn, sự cố hoặc tốc độ đường truyền. Khi R3–R5 bị nghẽn, số đo của nó tăng lên ${M.JAM.cost}, đường qua R3 có chi phí ${M.metricVia('R3', M.COST_JAM)}, và lưu lượng chuyển sang ${arrow(M.BEST_JAM.p)}.</p>
      ${tbl(['protocol', "chọn theo"], [['RIP', "số chặng: số bộ định tuyến ít nhất giữa nguồn và đích"], ['OSPF', "tốc độ liên kết và băng thông, định tuyến lại khi cần để dùng đường ngắn nhất"], ['BGP', "định tuyến gói tin giữa các phần lớn của Internet do các ISP vận hành"], ['IS-IS', "trạng thái liên kết, để tính đường đáng tin cậy nhất"]])}
      <p>Các giao thức khác nhau tính số đo theo những cách khác nhau: RIP, vốn đếm số chặng, sẽ luôn gửi lưu lượng này ${arrow(M.FEWEST)} (${M.FEWEST.length - 1} chặng).</p>`,
    cam: { target: [ST.rtable + 0.6, 1.4, -0.8], az: -4, el: 28, dist: 53 }, lit: 'rtab', look: {}, scene: 'rtable',
    fig: "Một bảng định tuyến; một số đo thay đổi",
  },
  {
    kicker: '4.4', title: "Lần theo một tuyến đường", sub: "traceroute và tracert",
    body: `
      <p class="lede"><b>traceroute</b> (Mac/Linux) và <b>tracert</b> (Windows) là các công cụ dòng lệnh cho thấy đường đi của một gói tin từ mạng nguồn đến mạng đích, theo địa chỉ IPv4 của từng chặng.</p>
      <p>Mỗi dòng kết quả là một chặng: địa chỉ IP hoặc tên miền của nó và thời gian phản hồi từ chặng đó (ở đây là ba lần thử).</p>
      ${pre([`traceroute to ${M.TRACE.dest} (${M.TRACE.dest}), 30 hops max`, ...M.HOPS.map((_, i) => M.traceLine(i, false))])}
      <p>Kết quả này có thể dùng để <b>đếm số chặng</b> (${M.HOPS.length} ở đây), tìm các <b>độ trễ</b> và tìm các <b>điểm hỏng</b>. Thời gian phản hồi nhảy lên khoảng ${M.BIG_JUMP[1].toFixed(1)} ms tại chặng ${M.BIG_JUMP[0]}: độ trễ nằm trên liên kết giữa chặng ${M.BIG_JUMP[0] - 1} và chặng ${M.BIG_JUMP[0]} (có lẽ là một liên kết đường dài). Ở lượt thứ hai trong hình, một liên kết hỏng sau chặng ${M.TRACE.fail}: chặng ${M.TRACE.fail} vẫn trả lời, và mọi dòng sau nó đều là ${C('* * *')}, không có phản hồi. Lỗi nằm ngay sau chặng cuối cùng có trả lời.</p>`,
    cam: { target: [ST.trace, 2.0, -0.6], az: -4, el: 20, dist: 51 }, lit: 'tout', look: {}, scene: 'trace',
    fig: "traceroute, từng chặng một",
  },
  {
    kicker: '4.5', title: "Các mối đe dọa bên trong một mạng được quản lý", sub: "lạm dụng, truy cập vật lý, di chuyển ngang",
    body: `
      <p class="lede">Không phải mối đe dọa nào cũng đến từ bên ngoài. Trong một mạng lớn được quản lý, tác động của ba mối đe dọa phổ biến là:</p>
      <p><b>Người dùng lạm dụng.</b> Truy cập trái phép, lộ dữ liệu hoặc gián đoạn dịch vụ có thể đến từ việc lạm dụng vô tình hoặc cố ý: người ta truy cập tài nguyên vượt quá vai trò của mình, xử lý dữ liệu sai cách, hoặc không tuân theo các quy trình an toàn.</p>
      <p><b>Truy cập vật lý.</b> Người vào được các khu vực an toàn có thể tiếp cận trực tiếp các thiết bị nối mạng, đánh cắp dữ liệu hoặc can thiệp vào thiết bị. <b>Tailgating</b> (bám đuôi), <b>piggybacking</b> (lẻn theo người được phép) và việc trộm máy tính xách tay và máy chủ vượt qua các biện pháp kiểm soát truy cập vật lý và làm tăng nguy cơ bị xâm phạm từ bên trong.</p>
      <p><b>Di chuyển ngang.</b> Khi một đối thủ hoặc phần mềm độc hại di chuyển trong một mạng, hậu quả có thể là dữ liệu bị xâm phạm trên diện rộng, dịch vụ ngừng hoạt động hoặc mất quyền kiểm soát quản trị. Điều này dễ xảy ra hơn ở các mạng đã phân đoạn hoặc mạng lớn thiếu giám sát nội bộ, ranh giới kiểm soát truy cập hoặc biện pháp ngăn chặn lây lan.</p>
      <p>Trong hình, một máy tính bị nhiễm lây sang tất cả ${M.LAT.n} máy trên một mạng phẳng. Khi được chia thành hai phân đoạn sau một tường lửa, cùng sự nhiễm đó dừng lại ở ${M.LAT.seg}: <b>phân đoạn mạng</b> hạn chế truy cập giữa các nhóm thiết bị và giới hạn việc di chuyển ngang.</p>`,
    cam: { target: [ST.threat + 1.2, 0.4, 0], az: -4, el: 42, dist: 53 }, lit: 'fw', look: {}, scene: 'threat',
    fig: "Di chuyển ngang, được ngăn chặn",
  },
  {
    kicker: '4.5', title: "Chọn các biện pháp kiểm soát bảo mật", sub: "chính sách, kiểm soát vật lý, truy cập",
    body: `
      <p class="lede">Các tổ chức kết hợp nhiều <b>biện pháp kiểm soát bảo mật</b> để giảm tác động của những điểm yếu khác nhau. Quản trị viên cân nhắc khả năng xảy ra và tác động của từng mối đe dọa rồi chọn các biện pháp tiết kiệm chi phí, dễ mở rộng và phù hợp với môi trường được quản lý.</p>
      <p><b>Chính sách và quy trình</b> giảm các điểm yếu liên quan đến người dùng bằng cách xác định hành vi được chấp nhận và chuẩn hóa cách sử dụng hệ thống và dữ liệu, giảm cấu hình sai, xử lý sai và truy cập không phù hợp:</p>
      ${tbl(['policy', 'defines'], M.POLICIES)}
      <p><b>Kiểm soát vật lý</b> giảm tác động của việc tiếp cận trực tiếp thiết bị: hàng rào, camera và bảo vệ tại chỗ để răn đe; đầu đọc thẻ và khoang kiểm soát ra vào để kiểm soát lối vào; thiết bị được khóa trong phòng an toàn hoặc tủ máy chủ; khóa cáp trên máy tính để bàn và máy tính xách tay; và nhân viên được huấn luyện để nhận biết và đối phó với tấn công phi kỹ thuật (social engineering).</p>
      <p><b>Chống truy cập trái phép:</b> chính sách mật khẩu mạnh và cài đặt khóa tài khoản; nguyên tắc <b>đặc quyền tối thiểu</b>; phân đoạn giữa các nhóm thiết bị để hạn chế di chuyển ngang; tường lửa để chặn lưu lượng trái phép đến các hệ thống được bảo vệ; và giám sát mạng để phát hiện và cảnh báo hoạt động đáng ngờ.</p>`,
    cam: { target: [ST.threat + 4.8, 0.4, 0], az: -4, el: 40, dist: 40 }, lit: 'segd', look: {}, scene: 'threat',
    fig: "Một tường lửa giữa các phân đoạn",
  },
  {
    kicker: '4.5', title: "Đọc nhật ký IDS và IPS", sub: "các mối đe dọa, và những sự cố không phải tấn công",
    body: `
      <p class="lede">Các công cụ <b>IDS</b> (hệ thống phát hiện xâm nhập) và <b>IPS</b> (hệ thống ngăn chặn xâm nhập) giám sát và phân tích lưu lượng để tìm dấu hiệu của hành vi đáng ngờ hoặc độc hại. Một IDS giám sát lưu lượng và <b>tạo cảnh báo</b> khi phát hiện mối đe dọa; một IPS kiểm tra lưu lượng và có thể <b>chặn</b> ngay lưu lượng đáng ngờ.</p>
      <p>Trong hình, IDS theo dõi một bản sao của lưu lượng và phát cảnh báo ở mỗi gói tin độc hại; IPS, đặt trực tiếp trên đường truyền, chặn chúng lại.</p>
      <p>Xem lại nhật ký của chúng thường xuyên giúp phát hiện sớm hoạt động đáng ngờ, để phản ứng nhanh hơn, và giúp hoàn thiện các chính sách bảo mật và giảm cảnh báo giả. Một bản nhật ký giả định:</p>
      ${pre(M.LOG.map(([t, l, m]) => `${t}  ${l.padEnd(5)}  ${m}`))}
      ${tbl(["dấu hiệu của một mối đe dọa bảo mật", "dấu hiệu của sự cố hiệu năng hoặc cấu hình"], [["nhiều lần đăng nhập thất bại lặp lại", "lưu lượng hoặc tốc độ gói tin tăng đột ngột"], ["các lần cố truy cập ngoài giờ làm việc", "thường xuyên mất gói tin hoặc lỗi hết thời gian chờ"], ["kết nối đến các địa chỉ IP độc hại đã biết", "lạm dụng giao thức hoặc hành vi dịch vụ bất thường"], ["cảnh báo về dấu hiệu nhận diện phần mềm độc hại hoặc tệp đáng ngờ", "kết nối thất bại lặp lại hoặc dịch vụ bị gián đoạn"], ["quét mạng trái phép", '']])}
      <p>${M.LOG.filter(l => l[3] === 'threat').length} dòng đầu gợi ý có kẻ tấn công (màu đỏ); ${M.LOG.filter(l => l[3] === 'performance').length} dòng cuối gợi ý các sự cố kỹ thuật, không nhất thiết do ai gây ra, nhưng vẫn ảnh hưởng đến tính khả dụng và độ tin cậy (màu xanh lam).</p>`,
    cam: { target: [ST.ids, 1.8, -0.4], az: -4, el: 22, dist: 51 }, lit: 'ipswall', look: {}, scene: 'ids',
    fig: "IDS cảnh báo; IPS chặn",
  },
  {
    kicker: '4.5', title: "Cấu hình một VLAN", sub: "một kế hoạch, các ID, các cổng, và một lần kiểm tra",
    body: `
      <p class="lede">Một <b>VLAN</b> (LAN ảo) tách các thiết bị một cách logic thành các nhóm cô lập theo phòng ban, vai trò người dùng hoặc loại thiết bị. VLAN hạn chế lưu lượng quảng bá, giảm nghẽn và giúp hạn chế truy cập vào các hệ thống nhạy cảm. Các thiết bị ở VLAN khác nhau không thể giao tiếp với nhau trừ khi bật định tuyến.</p>
      <p>Việc cấu hình bắt đầu bằng một <b>kế hoạch phân đoạn</b> nhóm người dùng hoặc thiết bị theo chức năng hoặc mức độ bảo mật. Mỗi VLAN được gán một <b>VLAN ID</b> duy nhất và có thể được đặt tên. Thiết bị gia nhập một VLAN bằng cách cắm vào các cổng của bộ chuyển mạch đã được cấu hình với ID của nó. Ví dụ gia đình của khung chương trình:</p>
      ${tbl(['VLAN', 'ports', 'devices'], M.VLANS.map(([id, , ps, d]) => [id, `${ps[0]}–${ps[ps.length - 1]}`, d]))}
      <p>Một <b>cổng truy cập</b> (access port) nối một thiết bị với một VLAN duy nhất; một <b>cổng trunk</b> mang lưu lượng của nhiều VLAN giữa các bộ chuyển mạch hoặc bộ định tuyến. Trên bộ chuyển mạch, qua CLI hoặc GUI: tạo VLAN, gán ID cho nó, và gán các cổng của nó; các thiết bị trên những cổng đó tự động gia nhập VLAN.</p>
      <p>Để kiểm tra: các thiết bị trong cùng một VLAN phải liên lạc được với nhau, còn các thiết bị ở VLAN khác nhau chỉ liên lạc được nếu đã cấu hình định tuyến, điều mà ${C('ping')} và ${C('traceroute')} kiểm tra; ${C("show vlan brief")} liệt kê từng VLAN và các cổng của nó. Trong hình, một gói quảng bá từ lần lượt mỗi VLAN chỉ đến các cổng của chính nó.</p>`,
    cam: { target: [ST.vlan, 2.0, 0], az: -4, el: 22, dist: 46 }, lit: 'bcast', look: {}, scene: 'vlan',
    fig: "Bốn VLAN trên một bộ chuyển mạch",
  },
  {
    kicker: '4.6', title: "IPv6", sub: "128 bit, viết ngắn gọn",
    body: `
      <p class="lede"><b>IPv6</b> được tạo ra để hỗ trợ sự gia tăng nhanh chóng của các thiết bị kết nối Internet và để giải quyết tình trạng không gian địa chỉ IPv4 dự kiến sẽ cạn kiệt.</p>
      <p>Một địa chỉ IPv6 có <b>${B6.bits} bit</b>, thường được nhóm thành <b>${B6.hextets} hextet</b> mỗi hextet ${B6.per} bit, viết ở hệ thập lục phân và ngăn cách bằng dấu hai chấm. Điều đó cho phép 2<sup>${B6.bits}</sup> ≈ ${M.sci(M.SPACE6)} địa chỉ, đủ để mọi thiết bị có một địa chỉ duy nhất trên toàn cầu và định tuyến được; 32 bit của IPv4 chỉ cho phép 2<sup>32</sup> = ${Number(M.SPACE4).toLocaleString('en-US')}.</p>
      <p>Dạng <b>rút gọn</b> bỏ các số 0 đứng đầu trong mỗi hextet và thay một dãy các hextet toàn số 0 bằng hai dấu hai chấm, ${C('::')} (chỉ một lần trong một địa chỉ, nếu không sẽ không đọc ngược lại được). Các ví dụ của khung chương trình:</p>
      ${tbl(['full', 'compressed'], E6.map(a => [C(a), C(M.compress(a))]))}
      <p>Trong hình, mỗi địa chỉ mất các số 0 đứng đầu, rồi dãy số 0 của nó (màu đỏ) khép lại thành ${C('::')}. IPv6 cũng truyền dữ liệu hiệu quả hơn IPv4, nhờ tiêu đề và quy trình định tuyến được đơn giản hóa.</p>`,
    cam: { target: [ST.ipv6, 1.6, 0], az: -2, el: 4, dist: 32 }, lit: 'zrun', look: {}, scene: 'ipv6',
    fig: "Một địa chỉ IPv6, được rút gọn",
  },
  {
    kicker: '4.6', title: "Thiết kế để đáng tin cậy", sub: "dự phòng, giám sát, kiểm soát, bản vá",
    body: `
      <p class="lede"><b>Dự phòng</b> cải thiện độ tin cậy bằng cách luôn sẵn sàng các giải pháp thay thế phòng khi hệ thống chính hỏng.</p>
      <p>Các chiến lược phổ biến: nguồn điện dự phòng bằng máy phát điện hoặc <b>UPS</b>; bộ định tuyến và bộ chuyển mạch dự phòng; Internet di động hoặc vệ tinh khi ISP chính ngừng hoạt động; và sao lưu định kỳ các dữ liệu quan trọng. Trong hình, bộ định tuyến chính hỏng và bộ định tuyến dự phòng gánh lưu lượng (màu xanh lam); ISP ngừng hoạt động và một đường truyền di động gánh lưu lượng; mất điện và UPS giữ mọi thứ tiếp tục chạy.</p>
      <p>Các công cụ <b>giám sát và cảnh báo</b> giúp bảo đảm tính khả dụng bằng cách phát hiện nhanh sự cố hoặc hoạt động đáng ngờ: mỗi sự cố trong hình đều tạo ra một cảnh báo.</p>
      <p><b>Các biện pháp kiểm soát bảo mật</b> như tường lửa, hệ thống ngăn chặn xâm nhập và kiểm soát truy cập giảm nguy cơ ngừng hoạt động do tấn công hoặc cấu hình sai.</p>
      <p>Áp dụng và ghi lại <b>các bản cập nhật phần mềm và bản vá</b> giảm nguy cơ hỏng hóc, và rút ngắn thời gian khôi phục nếu sự cố ngừng hoạt động vẫn xảy ra.</p>`,
    cam: { target: [ST.redund + 0.2, 0.8, 0], az: -4, el: 34, dist: 51 }, lit: 'flow', look: {}, scene: 'redund',
    fig: "Các bản sao lưu tiếp quản",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  net0: { text: "Mạng của một cửa hàng (các thiết bị thanh toán, một máy chủ kho hàng, một cổng kết nối) nối với các bộ định tuyến ISP và, qua chúng, đến một máy chủ thanh toán.", facts: () => [['devices', Object.keys(M.NET0.at).length], ['route', `${M.ROUTE0.length - 1} hops`]] },
  pay0: { text: "Một giao dịch thanh toán bằng thẻ đi ra (màu đỏ) và phê duyệt quay về (màu xanh lam), qua từng bộ định tuyến.", facts: () => [["chặng mỗi chiều", M.ROUTE0.length - 1]] },
  conf: { text: `Tính bảo mật: ${M.CIA[0].means}.`, facts: () => M.CIA[0].signs.map((x, i) => [`sign ${i + 1}`, x]) },
  integ: { text: `Tính toàn vẹn: ${M.CIA[1].means}.`, facts: () => M.CIA[1].signs.map((x, i) => [`sign ${i + 1}`, x]) },
  avail: { text: `Tính khả dụng: ${M.CIA[2].means}.`, facts: () => M.CIA[2].signs.map((x, i) => [`sign ${i + 1}`, x]) },
  triad: { text: "An toàn và tin cậy trong giao tiếp mạng dựa trên cả ba. Các vi phạm thường xảy ra cùng nhau, gây tác động lớn hơn.", facts: s => { const c = M.ciaAt(at(s, 'cia')); return [["hỏng ngay bây giờ", c.on > 0.5 ? (c.k === 3 ? "cả ba" : M.CIA[c.k].name) : 'none']]; } },
  txbars: { text: "Số giao dịch thanh toán bằng thẻ mỗi giờ tại một cửa hàng giả định vào một ngày thứ Bảy.", facts: () => [["cả ngày", M.TX_DAY], ["giờ đông nhất", `${M.clock(M.HOURS.from + M.HOURS.tx.indexOf(Math.max(...M.HOURS.tx)))}, ${Math.max(...M.HOURS.tx)}`]] },
  outwin: { text: `Cùng một sự cố ngừng hoạt động ${M.OUT.len} giờ vào hai thời điểm. Thời điểm thay đổi mức tác động.`, facts: () => [[`at ${M.clock(M.OUT.peak)}`, `${M.MISS_PEAK} missed`], [`at ${M.clock(M.OUT.low)}`, `${M.MISS_LOW} missed`]] },
  lan1: { text: "Một mạng cục bộ (các máy tính xách tay, một điện thoại, một cổng kết nối đồng thời là máy chủ DHCP) và một máy chủ DNS trên Internet.", facts: () => [['gateway', M.DHCP.gw], ["máy chủ DNS", M.DHCP.dns]] },
  asks: { text: "DHCP cấp một địa chỉ; DNS biến một tên thành một địa chỉ; ARP tìm địa chỉ MAC đi cùng với một địa chỉ IP cục bộ.", facts: s => { const a = M.addressAt(at(s, 'address')); return [['now', M.ADDR_STEPS[a.k][0]], ['', M.ADDR_STEPS[a.k][1]]]; } },
  card: { text: "Máy tính xách tay biết được gì, từng bước một.", facts: () => [["Địa chỉ IP", M.DHCP.ip], [M.DNS.name, M.DNS.ip], ["MAC của cổng kết nối", M.MAC.gw]] },
  lanes2: { text: `Mỗi làn: một bên gửi, một liên kết và một bên nhận. Mảnh ${M.TU.lost + 1} bị mất ở cả hai.`, facts: () => [['pieces', M.TU.n]] },
  tcp: { text: "TCP: hướng kết nối. Mỗi phân đoạn đều được xác nhận; phân đoạn nào thiếu sẽ được gửi lại. Dành cho việc truyền đầy đủ, chính xác.", facts: () => [['delivered', `${M.TU.n} of ${M.TU.n}`], ["xong lúc", `${M.TCP_DONE.toFixed(1)} s`]] },
  udp: { text: "UDP: không kết nối. Không có gì được xác nhận hay gửi lại. Dành cho tốc độ: phát trực tuyến, game trực tuyến.", facts: () => [['delivered', `${M.TU.n - 1} of ${M.TU.n}`], ["xong lúc", `${M.UDP_DONE.toFixed(1)} s`]] },
  osi: { text: "Mô hình OSI: bảy tầng, được tổ chức theo chức năng.", facts: () => M.OSI.map(([n, nm, pdu]) => [`${n} ${nm}`, pdu]) },
  tcpip: { text: "Mô hình TCP/IP: bốn tầng. Truy cập mạng là OSI 1–2; internet là 3; giao vận là 4; ứng dụng là 5–7.", facts: () => M.TCPIP.map(([nm, , pdu]) => [nm, pdu]) },
  pdu: { text: "Đơn vị dữ liệu giao thức: được bọc thêm tiêu đề ở các tầng giao vận, mạng và liên kết dữ liệu (và phần đuôi ở liên kết dữ liệu), rồi được gửi đi dưới dạng các bit.", facts: s => { const o = M.osiAt(at(s, 'osi')); return [['layer', `${o.layer} · ${M.OSI[o.layer - 1][1]}`], ['PDU', M.OSI[o.layer - 1][2]]]; } },
  tstack: { text: "Có gì ở mỗi tầng, từ cáp ở dưới cùng đến phần mềm ở trên cùng.", facts: () => M.TLAYERS.map(([a, b]) => [a, b]) },
  checker: { text: "Việc kiểm tra đi từng tầng một, theo thứ tự của cách tiếp cận, cho đến khi tìm ra lỗi.", facts: s => { const t = M.troubleAt(at(s, 'trouble')); return [['approach', M.APPROACH[t.k][0]], ["số tầng đã kiểm tra đến khi thấy lỗi", M.checksTo(M.APPROACH[t.k][2])]]; } },
  fs: { text: "Một hệ thống tệp Linux: thư mục gốc, /, và các thư mục lồng bên trong. Những tên bắt đầu bằng dấu chấm là tên ẩn.", facts: () => [["thư mục home", M.HOME], ["bị ẩn ở đây", '.bashrc, .profile']] },
  cwd: { text: "Thư mục làm việc: nơi các lệnh chạy, và nơi các đường dẫn tương đối bắt đầu.", facts: s => { const c = M.cliAt(at(s, 'cli')), S = M.SESSION[c.k]; return [['now', c.move > 0.5 ? S.after : S.before]]; } },
  term: { text: "Terminal: một dấu nhắc hiển thị thư mục làm việc, lệnh đã gõ và kết quả của nó.", facts: s => { const c = M.cliAt(at(s, 'cli')); return [['command', M.SESSION[c.k].c], ['output', M.SESSION[c.k].out || "không có: dấu nhắc thay đổi"]]; } },
  ends: { text: `Thiết bị cục bộ, và host từ xa ${M.SFTP.host}.`, facts: () => [['user', M.SFTP.user], ["home từ xa", M.SFTP.home]] },
  tunnel: { text: "Một kết nối SSH: mọi dữ liệu, kể cả thông tin đăng nhập, đều được mã hóa giữa hai đầu.", facts: () => [['port', M.SFTP.port], ["được dùng bởi", "SSH và SFTP"]] },
  files: { text: "get tải xuống từ thiết bị từ xa về thiết bị cục bộ; put tải lên từ thiết bị cục bộ lên thiết bị từ xa.", facts: () => [['get', M.SFTP.get], ['put', M.SFTP.put]] },
  term2: { text: "Phiên SFTP, được gõ trên CLI cục bộ. Mật khẩu không hiện ra khi gõ.", facts: () => [['connect', `sftp ${M.SFTP.user}@${M.SFTP.host}`]] },
  lan2: { text: `Một mạng gia đình, ${M.netOf(N.priv, N.mask)}/${M.prefix(N.mask)}, nằm sau một cổng kết nối có một địa chỉ công cộng.`, facts: () => [['private', `${N.priv}, ${N.peer}`], ['public', N.pub]] },
  natpk: { text: "Khi đi ra, cổng kết nối thay địa chỉ nguồn riêng bằng địa chỉ công cộng của nó; khi đi vào, nó dịch ngược địa chỉ đích.", facts: s => { const n = M.natAt(at(s, 'nat')); return [['now', n.back > 0 ? `phản hồi gửi đến ${N.pub} → ${N.priv}` : `từ ${N.priv} → ${N.pub}`]]; } },
  rnet: { text: "Các bộ định tuyến nối với nhau bằng các liên kết, mỗi liên kết có một số đo. Số đo càng thấp thì đường đi càng hiệu quả.", facts: () => G_R.links.filter(([, b]) => b !== 'D').map(([a, b]) => [`${a}–${b}`, M.COST[M.ekey(a, b)]]) },
  rpath: { text: "Đường đi có tổng số đo thấp nhất. Nó thay đổi khi các số đo thay đổi.", facts: s => { const r = M.rtableAt(at(s, 'rtable')), b = r.jam ? M.BEST_JAM : M.BEST; return [['route', arrow(b.p)], ['metric', b.cost]]; } },
  rtab: { text: "Bảng định tuyến của R1: hai mục cho cùng một mạng đích. Mục có số đo thấp hơn được dùng.", facts: s => { const j = M.rtableAt(at(s, 'rtable')).jam, c = j ? M.COST_JAM : M.COST; return [["qua R2", M.metricVia('R2', c)], ["qua R3", M.metricVia('R3', c)]]; } },
  hops: { text: "Đường đi từ máy tính của bạn: cổng kết nối, các bộ định tuyến ISP, đích đến.", facts: () => [['hops', M.HOPS.length]] },
  tfail: { text: `Một liên kết hỏng sau chặng ${M.TRACE.fail}: các chặng phía sau nó không bao giờ trả lời.`, facts: () => [["chặng cuối cùng có trả lời", `${M.TRACE.fail}: ${M.HOPS[M.TRACE.fail - 1][0]}`]] },
  tout: { text: "Kết quả của traceroute: mỗi chặng một dòng, gồm địa chỉ của nó và ba thời gian phản hồi.", facts: () => [['hops', M.HOPS.length], ["bước nhảy lớn nhất", `chặng ${M.BIG_JUMP[0]}, +${M.BIG_JUMP[1].toFixed(1)} ms`]] },
  flat: { text: "Một mạng phẳng: không có gì bên trong ngăn một thiết bị bị xâm phạm tiếp cận các thiết bị khác.", facts: s => [['compromised', `${M.infected(at(s, 'threat'), false)} of ${M.LAT.n}`]] },
  segd: { text: "Cùng các thiết bị đó trong hai phân đoạn, với một ranh giới kiểm soát truy cập giữa chúng.", facts: s => [['compromised', `${M.infected(at(s, 'threat'), true)} of ${M.LAT.n}`]] },
  fw: { text: "Một tường lửa giữa các phân đoạn chặn lưu lượng trái phép, khoanh vùng sự xâm phạm.", facts: () => [['limits', "di chuyển ngang"]] },
  line: { text: "Lưu lượng từ Internet đến bộ chuyển mạch của mạng.", facts: () => [['packets', M.STREAM.n], ['malicious', M.STREAM.bad.length]] },
  idsbox: { text: "Một IDS giám sát lưu lượng và tạo cảnh báo khi phát hiện mối đe dọa. Nó không chặn lưu lượng.", facts: () => [['action', 'alert']] },
  ipswall: { text: "Một IPS kiểm tra lưu lượng trực tiếp trên đường truyền và có thể chặn ngay lưu lượng đáng ngờ.", facts: () => [['action', 'block']] },
  stream: { text: "Gói tin: bình thường (màu giấy) và độc hại (màu đỏ).", facts: () => [['malicious', M.STREAM.bad.map(i => `packet ${i + 1}`).join(', ')]] },
  log: { text: "Các dòng nhật ký: dấu hiệu của mối đe dọa (màu đỏ) và của các sự cố hiệu năng hoặc cấu hình (màu xanh lam).", facts: () => [['threat', M.LOG.filter(l => l[3] === 'threat').length], ['performance', M.LOG.filter(l => l[3] === 'performance').length]] },
  switch: { text: `Một bộ chuyển mạch có ${M.PORTS} cổng truy cập, mỗi cổng được cấu hình với một VLAN ID.`, facts: () => M.VLANS.map(([id, nm, ps]) => [`VLAN ${id} ${nm}`, `ports ${ps.join(', ')}`]) },
  vdevs: { text: "Các thiết bị được nhóm theo chức năng: văn phòng, thiết bị thông minh và IoT, đa phương tiện, gia đình.", facts: () => M.VLANS.map(([id, , , d]) => [`VLAN ${id}`, d]) },
  bcast: { text: "Một gói quảng bá chỉ đến các cổng của VLAN của bên gửi.", facts: s => { const v = M.vlanAt(at(s, 'vlan')); return [["từ cổng", v.from], ['VLAN', M.vlanOf(v.from)]]; } },
  vbrief: { text: "show vlan brief: từng VLAN, tên và trạng thái của nó, cùng các cổng của nó.", facts: () => [['VLANs', M.VLANS.length]] },
  hextets: { text: `${B6.hextets} hextet, mỗi hextet ${B6.per} bit, ở hệ thập lục phân.`, facts: s => { const v = M.ipv6At(at(s, 'ipv6')); return [['full', E6[v.k]], ['compressed', M.compress(E6[v.k])]]; } },
  zrun: { text: "Dãy hextet toàn số 0 dài nhất, được thay bằng :: (một lần cho mỗi địa chỉ).", facts: () => [['addresses', `2^${B6.bits}`]] },
  rnet2: { text: "Một bộ chuyển mạch, hai bộ định tuyến, hai đường ra Internet.", facts: () => [['routers', 2], ["đường ra", 2]] },
  ups: { text: "Bộ lưu điện (UPS): nguồn điện dự phòng khi điện lưới mất.", facts: s => [['power', M.redundAt(at(s, 'redund')).k === 3 ? "từ UPS" : 'mains']] },
  failpt: { text: "Bộ phận đã hỏng ở giai đoạn này của vòng lặp.", facts: s => { const r = M.redundAt(at(s, 'redund')); return [['stage', M.FAILS[r.k][0]], ["bộ phận tiếp quản", M.FAILS[r.k][1]]]; } },
  flow: { text: "Lưu lượng từ mạng ra Internet: màu đỏ trên đường thường dùng, màu xanh lam trên đường dự phòng.", facts: s => { const r = M.redundAt(at(s, 'redund')); return [['route', arrow(M.RED_ROUTES[r.k])]]; } },
};
