// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const n0 = M.N0, pc = v => `${Math.round(v * 100)}%`, f2 = v => v.toFixed(2);
const S = M.SCALE, D = M.DOCS, K = M.KV, G = M.G, C = M.COL, P = M.SP, W = M.WH, T = M.ETL, Cu = M.CUBE, Mi = M.MINE, Sh = M.SHARD, Cp = M.CAP;

export const PAGES = [
  {
    kicker: "Chương 12 · IB Khoa học máy tính HL", title: "Vượt ra ngoài cơ sở dữ liệu quan hệ", sub: "NoSQL, kho dữ liệu và dữ liệu phân tán",
    body: `
      <p class="lede">Các bảng quan hệ phù hợp với hầu hết dữ liệu. Nhưng một dịch vụ web có một trăm triệu người dùng, một mạng xã hội, hay mười năm dữ liệu bán hàng cần phân tích có thể cần dữ liệu được lưu theo những dạng khác, trên nhiều máy cùng lúc.</p>
      <p>Hình cho thấy một khách hàng được lưu theo bốn cách: như một giá trị dưới một khóa, như một tài liệu lồng nhau, trong các cột được nhóm thành các họ, và như một nút trong một đồ thị. Mỗi dạng làm một số câu hỏi nhanh và những câu hỏi khác chậm.</p>
      <p>Chương này dành cho IB Computer Science A3.4 (HL): các cơ sở dữ liệu thay thế, kho dữ liệu và việc phân tích mà chúng hỗ trợ (OLAP, ETL, khai phá dữ liệu), cùng cơ sở dữ liệu phân tán và những đánh đổi của chúng. Mọi tập dữ liệu đều là giả định.</p>
    `,
    cam: { target: [ST.title, -0.3, 0], az: -8, el: 6, dist: 35 }, lit: 't1', look: {}, scene: 'title',
    fig: "Một khách hàng, bốn hình dạng",
  },
  {
    kicker: "A3.4 · IB Khoa học máy tính HL", title: "Giới hạn của cơ sở dữ liệu quan hệ", sub: "mở rộng theo chiều dọc và mở rộng theo chiều ngang",
    body: `
      <p class="lede">Một DBMS quan hệ được thiết kế để chạy trên một máy chủ và giữ cho mọi giao dịch đều thỏa ACID. Ở quy mô rất lớn, thiết kế đó gặp ba giới hạn.</p>
      <p><b>Mở rộng quy mô.</b> Trong hình, nhu cầu tăng gấp đôi từ ${n0(S.demand[0])} lên ${n0(S.demand.at(-1))} yêu cầu mỗi giây. <b>Mở rộng theo chiều dọc</b> (scaling up) là mua một máy chủ lớn hơn, nhưng ngay cả máy lớn nhất cũng có trần, ở đây là ${n0(S.big)}: tại ${n0(S.demand.at(-1))} nó từ chối ${n0(S.dropped.at(-1))} mỗi giây. <b>Mở rộng theo chiều ngang</b> (scaling out) thêm các máy chủ thông thường, mỗi máy ${n0(S.node)}, tăng lên ${S.out.join(', ')} máy khi nhu cầu tăng, không có trần nhưng có nhiều máy hơn cần phối hợp.</p>
      <p><b>Phép nối giữa các máy.</b> Khi các bảng bị chia ra nhiều máy chủ, một phép nối phải gom các hàng qua mạng, và việc giữ các giao dịch ACID giữa nhiều máy chủ rất chậm.</p>
      <p><b>Một lược đồ cố định.</b> Mỗi hàng của một bảng có cùng các trường; thay đổi cấu trúc của một bảng khổng lồ là một thao tác lớn. Dữ liệu thay đổi từ bản ghi này sang bản ghi khác, hoặc đến dưới những dạng mới, thì khớp kém.</p>
      <p>Các cơ sở dữ liệu <b>NoSQL</b> (“not only SQL”, không chỉ SQL) nới lỏng một số điều này: lược đồ linh hoạt hoặc không có, dữ liệu được lưu cùng nhau nên không cần phép nối, và các thiết kế được xây dựng để mở rộng theo chiều ngang. Hầu hết phải đánh đổi một phần tính nhất quán hoặc sức mạnh truy vấn để làm được điều đó.</p>
    `,
    cam: { target: [ST.scale, 0.3, 0], az: -8, el: 6, dist: 29 }, lit: 'scaleout', look: {}, scene: 'scale',
    fig: "Một máy chủ lớn, hay nhiều máy chủ",
  },
  {
    kicker: "A3.4 · IB Khoa học máy tính HL", title: "Cơ sở dữ liệu tài liệu", sub: "các bản ghi lồng nhau, tự mô tả",
    body: `
      <p class="lede">Một <b>cơ sở dữ liệu tài liệu</b> (như MongoDB) lưu mỗi bản ghi thành một <b>tài liệu</b>, thường là JSON: các trường và giá trị, có thể lồng các danh sách và các tài liệu khác. Các tài liệu được nhóm thành các bộ sưu tập, và hai tài liệu trong cùng một bộ sưu tập không nhất thiết có cùng các trường.</p>
      ${code(D.json)}
      <p>Các đơn hàng của Ana được <b>nhúng</b> trong tài liệu của cô, nên đọc một khách hàng cùng mọi đơn hàng của họ chỉ là một lần tra cứu, không phải một phép nối. Trong hình, Ben có điện thoại và không có email hay đơn hàng; Cai có một trường <code>vip</code> mà không ai khác có (${D.fields.join(', ')} trường ở cấp cao nhất). Truy vấn <code>find({ "orders.items": "ink" })</code> chui vào bên trong các danh sách lồng nhau và tìm thấy ${D.filter(d => d.orders.some(o => o.items.includes('ink'))).length} khách hàng.</p>
      <p>Trong Python, một tài liệu là một dictionary, <code>doc["orders"][0]["total"]</code> là ${D[0].orders[0].total}; trong Java, là một <code>Map&lt;String, Object&gt;</code> hoặc một lớp cho mỗi loại tài liệu.</p>
      <p>Phù hợp với: danh mục sản phẩm, nội dung, hồ sơ người dùng, dữ liệu có hình dạng thay đổi. Cái giá: dữ liệu bị nhân đôi giữa các tài liệu (tên sản phẩm được sao chép vào mọi đơn hàng), và các truy vấn liên hệ nhiều tài liệu khó hơn phép nối SQL.</p>
    `,
    cam: { target: [ST.doc - 0.4, 0.0, 0], az: -8, el: 6, dist: 30 }, lit: 'nested', look: {}, scene: 'doc',
    fig: "Các tài liệu có đơn hàng lồng bên trong",
  },
  {
    kicker: "A3.4 · IB Khoa học máy tính HL", title: "Kho khóa–giá trị", sub: "một khóa, một giá trị, tìm thấy ngay lập tức",
    body: `
      <p class="lede">Một <b>kho khóa–giá trị</b> (như Redis hoặc DynamoDB) là mô hình NoSQL đơn giản nhất: một cuốn từ điển khổng lồ. Mỗi giá trị được lưu dưới một khóa duy nhất, và các thao tác duy nhất là <code>PUT(key, value)</code>, <code>GET(key)</code> và <code>DELETE(key)</code>. Kho không nhìn vào bên trong các giá trị.</p>
      <p>Tra cứu nhanh vì một <b>hàm băm</b> biến khóa thẳng thành một vị trí. Trong hình, hàm băm là tổng mã các kí tự của khóa, và bucket là tổng đó mod ${K.buckets}:</p>
      <table class="data"><tr><th>khóa</th><th>hash</th><th>bucket</th></tr>${K.keys.map((k, i) => `<tr><td>${k}</td><td>${K.h[i]}</td><td>${K.b[i]}</td></tr>`).join('')}</table>
      <p>Vậy <code>GET ${K.keys[3]}</code> đi thẳng đến bucket ${K.b[3]}, không phải tìm ở các bucket khác: trung bình là một số bước không đổi, dù có bao nhiêu khóa. Hai khóa có thể rơi vào cùng một bucket (một <b>va chạm</b>, ở đây là ${K.keys.filter((_, i) => K.b[i] === 2).join(' and ')}), và bucket đó khi ấy chứa cả hai.</p>
      <p>Trong Python đây là một <code>dict</code> (<code>store["cart:17"] = ["pen", "ink"]</code>); trong Java là một <code>HashMap&lt;String, String&gt;</code>. Phù hợp với: phiên làm việc, bộ nhớ đệm, giỏ hàng, cài đặt. Không làm được: tìm theo bất cứ thứ gì ngoài khóa (“mọi giỏ hàng có mực”).</p>
    `,
    cam: { target: [ST.kv - 0.6, 0.3, 0], az: -8, el: 6, dist: 30 }, lit: 'hashfn', look: {}, scene: 'kv',
    fig: "Các khóa được băm vào các thùng",
  },
  {
    kicker: "A3.4 · IB Khoa học máy tính HL", title: "Cơ sở dữ liệu đồ thị", sub: "các mối quan hệ là dữ liệu hạng nhất",
    body: `
      <p class="lede">Một <b>cơ sở dữ liệu đồ thị</b> (như Neo4j) lưu các <b>nút</b> (sự vật, có các thuộc tính) và các <b>cạnh</b> (mối quan hệ, cũng có thể có thuộc tính). Mỗi nút giữ các tham chiếu trực tiếp đến các láng giềng của nó, nên lần theo một mối quan hệ chỉ là một bước đi, không phải một lần tìm kiếm.</p>
      <p>Hình tìm bạn của bạn của Ana: ${G.h1.length} người cách một bước nhảy (${G.h1.join(', ')}) rồi ${G.h2.length} người cách hai bước nhảy (${G.h2.join(', ')}), bằng cách đi dọc các cạnh ra ngoài: một phép tìm kiếm theo chiều rộng.</p>
      ${code(["def friends_of_friends(graph, start):", "    hop1 = set(graph[start])", "    hop2 = set()", "    for f in hop1:", "        hop2 |= set(graph[f])", "    return hop2 - hop1 - {start}"])}
      <p>Trong cơ sở dữ liệu quan hệ, cùng câu hỏi đó nối bảng Friendships với chính nó, mỗi bước nhảy một lần; với “trong vòng sáu bước nhảy” trên hàng triệu người thì rất chậm, còn việc duyệt đồ thị chỉ chạm đến những nút nó đi tới.</p>
      <p>Phù hợp với: mạng xã hội, gợi ý (“những người đã mua món này…”), các đường dây gian lận, lập lộ trình, đồ thị tri thức. Cái giá: kém phù hợp với các tổng trên mọi bản ghi, và khó trải ra nhiều máy chủ hơn, vì các cạnh đi chéo giữa chúng.</p>
    `,
    cam: { target: [ST.graph + 0.2, 0.4, 0], az: -8, el: 6, dist: 27 }, lit: 'gedges', look: {}, scene: 'graph',
    fig: "Bạn của bạn",
  },
  {
    kicker: "A3.4 · IB Khoa học máy tính HL", title: "Kho họ cột", sub: "lưu trữ dữ liệu theo cột",
    body: `
      <p class="lede">Một cơ sở dữ liệu <b>họ cột</b> (column-family, hay cột rộng; như Cassandra hoặc HBase) nhóm các cột thành các họ được lưu cùng nhau, và cho mỗi hàng có tập cột riêng, nếu cần thì hàng triệu cột. Một ý tưởng liên quan, <b>lưu trữ theo cột</b>, giữ các giá trị của mỗi cột cạnh nhau trên đĩa thay vì các giá trị của mỗi hàng.</p>
      <p>Bảng trong hình có ${n0(C.rows)} hàng, ${C.cols} cột, mỗi ô ${C.bytes} byte: ${C.mb(C.table)} MB. Để tính <code>AVG(price)</code>, một <b>kho theo hàng</b> phải đọc trọn từng hàng để tới giá bên trong, tất cả ${C.mb(C.table)} MB. Một <b>kho theo cột</b> chỉ đọc cột giá, ${C.mb(C.one)} MB, ít hơn ${C.ratio} lần, và các giá trị cùng kiểu nằm cạnh nhau cũng nén tốt.</p>
      <p>Cái giá thì ngược lại: ghi hoặc đọc một bản ghi trọn vẹn phải chạm đến tệp của mọi cột. Vì vậy kho theo hàng phù hợp với giao dịch (chèn một đơn hàng, đọc một khách hàng) còn kho theo cột phù hợp với phân tích (cộng một trường trên hàng triệu hàng).</p>
      <p>Các kho cột rộng được xây dựng để mở rộng ngang trên nhiều máy chủ và chịu được tốc độ ghi rất cao: số đo cảm biến, nhật kí sự kiện, nhắn tin.</p>
    `,
    cam: { target: [ST.column, 0.4, 0], az: -8, el: 6, dist: 25 }, lit: 'cread', look: {}, scene: 'column',
    fig: "Đọc các hàng, hoặc một cột",
  },
  {
    kicker: "A3.4 · IB Khoa học máy tính HL", title: "Cơ sở dữ liệu không gian, trong bộ nhớ và trên đám mây", sub: "dữ liệu nằm ở đâu và như thế nào",
    body: `
      <p class="lede">Một số cơ sở dữ liệu được định nghĩa không phải bởi mô hình dữ liệu của chúng mà bởi mục đích chúng được xây dựng.</p>
      <p>Một <b>cơ sở dữ liệu không gian</b> (như PostGIS) lưu các điểm, đường và vùng, và trả lời các câu hỏi về vị trí: “cách tôi ${P.r} km có những gì?”, “vùng giao hàng nào chứa địa chỉ này?”. Một <b>chỉ mục không gian</b> tránh việc đo khoảng cách đến mọi thứ. Trong hình, một chỉ mục lưới chia bản đồ thành ${P.grid * P.grid} ô; chỉ ${P.cells.length} ô mà vòng tròn tìm kiếm chồng lên mới có thể chứa đáp án, nên ${P.checked} trong ${P.n} địa điểm được kiểm tra và tìm thấy ${P.hits}. (Các hệ thống thực dùng cấu trúc mịn hơn như cây R.)</p>
      <p>Một <b>cơ sở dữ liệu trong bộ nhớ</b> (như Redis) giữ dữ liệu trong RAM thay vì trên đĩa. Đọc bộ nhớ chính nhanh hơn đọc ngay cả ổ cứng thể rắn khoảng một nghìn lần, nên nó phù hợp với bộ nhớ đệm, bảng xếp hạng và đấu giá thời gian thực. RAM mất dữ liệu khi tắt điện và đắt, nên các hệ thống này cũng ghi nhật kí hoặc ảnh chụp nhanh xuống đĩa để sống sót qua một lần mất điện.</p>
      <p>Một <b>cơ sở dữ liệu đám mây</b> do một nhà cung cấp vận hành và được thuê như một dịch vụ: không phải mua phần cứng, dung lượng tăng theo nhu cầu, việc sao lưu và sao chép được lo giúp bạn. Đổi lại: chi phí liên tục, phụ thuộc vào nhà cung cấp và mạng, và dữ liệu được lưu dưới sự kiểm soát của một tổ chức khác, có thể thuộc thẩm quyền pháp lí của một quốc gia khác.</p>
    `,
    cam: { target: [ST.spatial + 0.6, 0.2, 0], az: -8, el: 6, dist: 27 }, lit: 'spindex', look: {}, scene: 'spatial',
    fig: "Tìm kiếm theo bán kính trên một chỉ mục lưới",
  },
  {
    kicker: "A3.4 · IB Khoa học máy tính HL", title: "Kho dữ liệu", sub: "lịch sử, được thu thập để phân tích",
    body: `
      <p class="lede">Các cơ sở dữ liệu vận hành một doanh nghiệp hằng ngày là cơ sở dữ liệu <b>tác nghiệp</b>, được xây dựng cho <b>xử lí giao dịch trực tuyến</b> (OLTP): nhiều lần đọc và ghi nhỏ trên dữ liệu hiện tại. Một <b>kho dữ liệu</b> (data warehouse) là một nơi lưu trữ riêng được xây dựng để phân tích: ít người dùng, những truy vấn khổng lồ chỉ đọc trên nhiều năm lịch sử.</p>
      <table class="data"><tr><th></th><th>cơ sở dữ liệu tác nghiệp</th><th>kho dữ liệu</th></tr>
        <tr><td>mục đích</td><td>vận hành doanh nghiệp ngay lúc này</td><td>phân tích nó theo thời gian</td></tr>
        <tr><td>dữ liệu</td><td>hiện tại, cập nhật tại chỗ</td><td>lịch sử, chỉ thêm vào</td></tr>
        <tr><td>truy vấn</td><td>nhiều, nhỏ, đọc và ghi</td><td>ít, lớn, chỉ đọc</td></tr>
        <tr><td>thiết kế</td><td>chuẩn hóa</td><td>thường phi chuẩn hóa để đọc nhanh</td></tr></table>
      <p>Dữ liệu của một kho là <b>hướng chủ đề</b> (được tổ chức quanh doanh số, khách hàng, sản phẩm), <b>tích hợp</b> (từ nhiều nguồn vào một định dạng nhất quán), <b>biến thiên theo thời gian</b> (mỗi bản ghi gắn với một ngày, nên có thể lần theo xu hướng) và <b>không biến động</b> (được nạp vào rồi không thay đổi).</p>
      <p>Trong hình, ba hệ thống nạp dữ liệu mỗi đêm: ${W.src.map(([n, r]) => `${n.toLowerCase()} ${n0(r)}`).join(', ')} hàng, ${n0(W.night)} một đêm. Sau ${W.nights} đêm, kho chứa ${n0(W.total)} hàng, và các hệ thống tác nghiệp không bao giờ bị làm chậm bởi truy vấn của một nhà phân tích.</p>
    `,
    cam: { target: [ST.warehouse - 0.8, -0.2, 0], az: -8, el: 6, dist: 32 }, lit: 'whstore', look: {}, scene: 'warehouse',
    fig: "Các lần nạp hằng đêm vào một kho dữ liệu",
  },
  {
    kicker: "A3.4 · IB Khoa học máy tính HL", title: "Trích xuất, biến đổi, nạp", sub: "đưa dữ liệu vào kho",
    body: `
      <p class="lede"><b>ETL</b> là cách dữ liệu đến được kho dữ liệu. <b>Trích xuất</b> (extract) sao chép các bản ghi từ các hệ thống nguồn; <b>chuyển đổi</b> (transform) làm sạch chúng và đổi chúng sang một định dạng duy nhất của kho; <b>nạp</b> (load) ghi chúng vào.</p>
      <p>${T.src.length} bản ghi trong hình đến từ ba hệ thống không thống nhất với nhau:</p>
      <table class="data"><tr><th>nguồn</th><th>ngày</th><th>số tiền</th><th>khách hàng</th></tr>${T.src.map(r => `<tr><td>${r.from}</td><td>${r.date}</td><td>${r.amount || '(blank)'}</td><td>${r.email}</td></tr>`).join('')}</table>
      <p>Các quy tắc chuyển đổi: cửa hàng EU viết ngày/tháng, cửa hàng Mỹ viết tháng/ngày, nên cả hai đều đổi thành ngày theo chuẩn ISO (<code>${T.out[0].date}</code>); euro đổi sang đô la theo tỉ giá giả định $${T.rate} cho mỗi euro (€20.00 → $${f2(T.out[0].usd)}); email được chuyển sang chữ thường để “ANA@…” và “ana@…” là một khách hàng; một bản ghi không có số tiền bị từ chối để kiểm tra, không đoán.</p>
      <p>${T.loaded.length} bản ghi được nạp, tổng $${f2(T.total)}, từ ${T.customers} khách hàng; ${T.rejected} bị từ chối. Nếu không có bước chuyển đổi, kho sẽ đếm ${new Set(T.src.map(r => r.email)).size} khách hàng và đọc 11/03 và 03/11 là hai ngày khác nhau.</p>
      <p>Một số hệ thống nạp trước rồi chuyển đổi bên trong kho (ELT). Dù theo cách nào, bước chuyển đổi là nơi chất lượng dữ liệu được quyết định.</p>
    `,
    cam: { target: [ST.etl + 1.0, 0.3, 0], az: -8, el: 6, dist: 35 }, lit: 'etlrows', look: {}, scene: 'etl',
    fig: "Các bản ghi được làm sạch trên đường vào",
  },
  {
    kicker: "A3.4 · IB Khoa học máy tính HL", title: "OLAP", sub: "cắt lát và gộp một khối dữ liệu",
    body: `
      <p class="lede"><b>Xử lí phân tích trực tuyến</b> (OLAP) cho phép các nhà phân tích khám phá dữ liệu kho theo nhiều <b>chiều</b> cùng lúc. Dữ liệu được hình dung như một <b>khối</b> (cube): ở đây là doanh số theo sản phẩm (${Cu.prod.join(', ')}), khu vực (${Cu.reg.join(', ')}) và quý: ${Cu.cells} ô, tổng cộng ${Cu.total} đơn vị.</p>
      <ul><li><b>Cắt lát</b> (slice): cố định một chiều. Riêng Q2 là một bảng ${Cu.prod.length} × ${Cu.reg.length}, ${Cu.sliceTotal} đơn vị:</li></ul>
      <table class="data"><tr><th>Q2</th>${Cu.reg.map(r => `<th>${r}</th>`).join('')}</tr>${Cu.prod.map((p, i) => `<tr><td>${p}</td>${Cu.sliceT[i].map(v => `<td>${v}</td>`).join('')}</tr>`).join('')}</table>
      <ul><li><b>Cắt khối</b> (dice): chọn một khối con, chẳng hạn bút và giấy ghi chú ở miền Bắc trong Q1–Q2.</li>
        <li><b>Tổng hợp lên</b> (roll up): gộp một chiều đi. Cộng các khu vực và các quý cho ra cả năm của mỗi sản phẩm: ${Cu.prod.map((p, i) => `${p} ${Cu.byProdYear[i]}`).join(', ')}. Cộng đến mức quý: ${Cu.qtr.map((q, i) => `${q} ${Cu.byQtr[i]}`).join(', ')}.</li>
        <li><b>Khoan xuống</b> (drill down): ngược lại, từ cả năm xuống các quý, hoặc từ một quý xuống các tháng.</li>
        <li><b>Xoay bảng</b> (pivot): đổi chiều nào là hàng và chiều nào là cột.</li></ul>
      <p>OLAP trả lời những câu hỏi mà mọi người đã biết để hỏi. Khai phá dữ liệu, ở phần sau, tìm những mẫu hình mà chưa ai hỏi.</p>
    `,
    cam: { target: [ST.olap + 1.0, 0.4, 0], az: -26, el: 16, dist: 26 }, lit: 'cubeop', look: {}, scene: 'olap',
    fig: "Một khối doanh số, được cắt lát và gộp",
  },
  {
    kicker: "A3.4 · IB Khoa học máy tính HL", title: "Khai phá dữ liệu", sub: "tìm ra những quy luật mà không ai hỏi đến",
    body: `
      <p class="lede"><b>Khai phá dữ liệu</b> tự động tìm các mẫu hình hữu ích trong các tập dữ liệu lớn. Các nhiệm vụ chính:</p>
      <ul><li><b>Phân loại</b>: gán các bản ghi vào những loại đã biết (gian lận hay không), học từ các ví dụ trong quá khứ.</li>
        <li><b>Phân cụm</b>: nhóm các bản ghi giống nhau mà không cho trước loại nào (các phân khúc khách hàng).</li>
        <li><b>Luật kết hợp</b>: các món hoặc sự kiện thường xảy ra cùng nhau.</li>
        <li><b>Phát hiện bất thường</b>: các bản ghi không giống phần còn lại (một giao dịch thẻ khác thường).</li>
        <li><b>Hồi quy và dự báo</b>: dự đoán một con số, chẳng hạn doanh số tháng sau.</li></ul>
      <p>Hình khai phá ${Mi.n} giỏ hàng để tìm luật <b>${Mi.a} → ${Mi.b}</b>. Hai thước đo đánh giá nó:</p>
      <p><b>Độ hỗ trợ</b> (support) = số giỏ có cả hai ÷ tổng số giỏ = ${Mi.both} ÷ ${Mi.n} = ${Mi.support}: mẫu hình này phổ biến đến đâu.<br><b>Độ tin cậy</b> (confidence) = số giỏ có cả hai ÷ số giỏ có ${Mi.a} = ${Mi.both} ÷ ${Mi.nA} = ${Mi.conf}: luật đúng thường xuyên thế nào khi nó áp dụng được.</p>
      <p>Dù sao bơ cũng có trong ${Mi.nB} trên ${Mi.n} giỏ, tức ${Mi.nB / Mi.n}, nên luật nâng khả năng của nó từ ${Mi.nB / Mi.n} lên ${Mi.conf} (<b>độ nâng</b>, lift, bằng ${Mi.lift}). Một cửa hàng có thể xếp chúng cạnh nhau hoặc khuyến mãi món này kèm món kia. Các mẫu hình khai phá được là tương quan, không phải nhân quả, và việc khai phá dữ liệu cá nhân đặt ra những câu hỏi về quyền riêng tư của A4.4.</p>
    `,
    cam: { target: [ST.mining + 0.4, 0.0, 0], az: -8, el: 6, dist: 28 }, lit: 'rule', look: {}, scene: 'mining',
    fig: "Một luật kết hợp trong các giỏ hàng",
  },
  {
    kicker: "A3.4 · IB Khoa học máy tính HL", title: "Cơ sở dữ liệu phân tán", sub: "một cơ sở dữ liệu trên nhiều máy",
    body: `
      <p class="lede">Một <b>cơ sở dữ liệu phân tán</b> lưu một cơ sở dữ liệu logic trên nhiều máy chủ, thường ở nhiều nơi, và trình bày nó cho người dùng như một cơ sở dữ liệu duy nhất.</p>
      <p><b>Phân vùng</b> (sharding) chia dữ liệu: ở đây khóa hàng mod ${Sh.nodes} chọn một máy chủ, nên mỗi máy trong ${Sh.nodes} máy chủ giữ ${Sh.per} trong ${Sh.rows} hàng và xử lí một phần ba công việc. <b>Sao chép</b> (replication) giữ các bản sao: mỗi mảnh cũng được sao sang máy chủ kế tiếp, nên mỗi hàng nằm trên ${Sh.rf} máy chủ và mỗi máy chủ giữ ${Sh.held} hàng. Khi máy chủ 2 hỏng, mọi hàng vẫn nằm trên một máy chủ còn hoạt động.</p>
      <p>Lợi ích: dung lượng và tốc độ tăng bằng cách thêm máy chủ; không có điểm lỗi duy nhất; dữ liệu có thể đặt gần người dùng (độ trễ thấp hơn) hoặc ở một quốc gia theo yêu cầu. Cái giá: thiết kế và vận hành phức tạp hơn; các truy vấn và giao dịch trải qua nhiều máy chủ chậm hơn; và việc giữ các bản sao đồng bộ là bài toán khó của trang sau.</p>
      <p>Cùng những ý tưởng này cũng chạy một cơ sở dữ liệu quan hệ trên nhiều máy chủ; hầu hết các hệ thống NoSQL được thiết kế xoay quanh chúng ngay từ đầu.</p>
    `,
    cam: { target: [ST.shard, 0.2, 0], az: -8, el: 6, dist: 33 }, lit: 'replicas', look: {}, scene: 'shard',
    fig: "Các hàng được phân mảnh và sao lưu",
  },
  {
    kicker: "A3.4 · IB Khoa học máy tính HL", title: "Nhất quán hay sẵn sàng?", sub: "sự đánh đổi CAP",
    body: `
      <p class="lede">Các bản sao chép mỗi lần ghi cho nhau qua mạng. Nếu mạng bị <b>phân vùng</b>, tức các bản sao không liên lạc được với nhau, thì một lần ghi đến một bản sao không thể đến được các bản còn lại, và hệ thống phải lựa chọn.</p>
      <p>Hai bản sao trong hình đều giữ x = ${Cp.x0}. Đường liên kết bị đứt, và một máy khách ghi x = ${Cp.x1} vào A.</p>
      <ul><li><b>Ưu tiên nhất quán (CP)</b>: A từ chối lần ghi (hoặc B từ chối các lần đọc) cho đến khi đường liên kết trở lại. Mọi câu trả lời được đưa ra đều mới nhất, nhưng một số yêu cầu không được trả lời.</li>
        <li><b>Ưu tiên sẵn sàng (AP)</b>: A chấp nhận lần ghi, và B tiếp tục trả lời các lần đọc với x = ${Cp.x0}, giờ đã cũ. Khi đường liên kết trở lại, B bắt kịp: <b>nhất quán cuối cùng</b> (eventual consistency).</li></ul>
      <p><b>Định lí CAP</b> phát biểu điều này chính xác: khi xảy ra phân vùng mạng, một hệ thống phân tán không thể đảm bảo cả tính nhất quán (mọi lần đọc đều thấy lần ghi mới nhất) lẫn tính sẵn sàng (mọi yêu cầu đều nhận được phản hồi). Không thể loại trừ phân vùng trong một mạng thực, nên sự lựa chọn là từ bỏ điều gì <i>trong khi</i> nó xảy ra; khi mạng ổn định, một hệ thống có thể cung cấp cả hai.</p>
      <p>Số dư tài khoản ngân hàng nên là CP: từ chối còn hơn để tiền bị tiêu hai lần. Số lượt thích trên mạng xã hội có thể là AP: cũ trong chốc lát thì không hại gì. Nhiều hệ thống NoSQL chọn tính sẵn sàng và cung cấp <b>BASE</b> (basically available, soft state, eventually consistent: về cơ bản sẵn sàng, trạng thái mềm, nhất quán cuối cùng) thay vì ACID.</p>
    `,
    cam: { target: [ST.cap, 0.6, 0], az: -8, el: 6, dist: 28 }, lit: 'link', look: {}, scene: 'cap',
    fig: "Một sự phân vùng, hai lựa chọn",
  },
];

export const PLATES = {
  t0: { text: "Một kho khóa–giá trị: một giá trị được tìm bằng khóa của nó, không có gì khác.", facts: () => [['lookup', "chỉ theo khóa"]] },
  t1: { text: "Một kho tài liệu: một bản ghi tự mô tả có thể lồng các danh sách và tài liệu con.", facts: () => [['schema', 'flexible']] },
  t2: { text: "Một kho họ cột: các cột được nhóm và lưu cùng nhau; các hàng có thể khác nhau về cột.", facts: () => [['strength', "những bảng khổng lồ, thưa"]] },
  t3: { text: "Một kho đồ thị: các nút và các cạnh giữa chúng.", facts: () => [['strength', "lần theo các mối quan hệ"]] },
  scaleup: { text: "Mở rộng theo chiều dọc: một máy chủ mạnh hơn. Đơn giản, nhưng có trần.", facts: s => { const k = M.scaleAt(M.U(s, 'scale')).k; return [['demand', n0(S.demand[k])], ['served', n0(S.up[k])], ["quay đi", n0(S.dropped[k])]]; } },
  scaleout: { text: "Mở rộng theo chiều ngang: nhiều máy chủ thông thường hơn chia nhau tải.", facts: s => { const k = M.scaleAt(M.U(s, 'scale')).k; return [['demand', n0(S.demand[k])], ['servers', S.out[k]], ['capacity', n0(S.out[k] * S.node)]]; } },
  docs: { text: "Một bộ sưu tập tài liệu. Mỗi tài liệu mang tên trường của riêng nó, nên các tài liệu có thể khác nhau.", facts: () => D.map((d, i) => [d._id, `${D.fields[i]} fields`]) },
  nested: { text: "Các đơn hàng của Ana nằm bên trong tài liệu của cô: một lần đọc trả về khách hàng và mọi đơn hàng.", facts: () => D[0].orders.map(o => [o.id, `$${o.total.toFixed(2)}`]) },
  buckets: { text: "Các ô lưu trữ. Hàm băm của một khóa quyết định bucket của nó, nên một lần tra cứu đi thẳng đến đó.", facts: () => Array.from({ length: K.buckets }, (_, b) => [`bucket ${b}`, K.keys.filter((_, i) => K.b[i] === b).join(', ') || 'empty']) },
  hashfn: { text: "Hàm băm biến một khóa thành một con số; lấy mod số bucket cho ra một vị trí.", facts: s => { const i = Math.min(K.keys.length - 1, Math.floor(M.kvAt(M.U(s, 'kv')).k)); return [['key', K.keys[i]], ['hash', K.h[i]], ['bucket', K.b[i]]]; } },
  kvpairs: { text: "Mỗi khóa được lưu cùng giá trị của nó. Giá trị là hộp đen: kho không thể tìm bên trong nó.", facts: () => K.keys.slice(0, 3).map((k, i) => [k, K.vals[i]]) },
  gnodes: { text: "Con người là các nút. Đỏ: cách Ana một bước nhảy; xanh lam: hai bước nhảy.", facts: () => [["1 bước", G.h1.join(', ')], ["2 bước", G.h2.join(', ')]] },
  gedges: { text: "Mỗi cạnh được lưu như một liên kết trực tiếp, nên đi theo nó không cần tìm kiếm hay phép nối.", facts: () => [['edges', G.edges.length]] },
  cgrid: { text: "Một phần của bảng. Mỗi khối là một giá trị.", facts: () => [['rows', n0(C.rows)], ['columns', C.cols], ['size', `${C.mb(C.table)} MB`]] },
  cread: { text: "Những gì truy vấn đọc từ đĩa để tính AVG(price).", facts: s => { const h = M.colAt(M.U(s, 'column')).h; return [['layout', h ? "theo cột" : "theo hàng"], ['read', `${h ? C.mb(C.one) : C.mb(C.table)} MB`]]; } },
  sppoints: { text: "Các địa điểm được lưu cùng tọa độ của chúng.", facts: () => [['places', P.n]] },
  spindex: { text: "Chỉ mục lưới: bản đồ chia thành các ô. Chỉ các ô mà vòng tròn chạm vào mới được tìm.", facts: () => [['cells', P.grid * P.grid], ['searched', P.cells.length], ["số địa điểm đã kiểm tra", `${P.checked} of ${P.n}`]] },
  spring: { text: "Truy vấn: mọi địa điểm trong bán kính quanh người dùng.", facts: () => [['radius', `${P.r} km`], ['found', P.hits]] },
  whsrc: { text: "Các hệ thống tác nghiệp: chúng vận hành doanh nghiệp và chỉ giữ dữ liệu hiện tại.", facts: () => W.src.map(([n, r]) => [n, `${n0(r)} rows/day`]) },
  whstore: { text: "Kho dữ liệu: dữ liệu mỗi đêm được thêm vào như một lớp có ghi ngày, không bao giờ sửa.", facts: s => { const a = M.whAt(M.U(s, 'warehouse')), n = Math.min(5, a.night + (a.w > 0.6 ? 1 : 0)); return [["số đêm đã nạp", n], ['rows', n0(n * W.night)]]; } },
  etlstage: { text: "Trích xuất sao chép từ các nguồn; chuyển đổi làm sạch và biến đổi; nạp ghi vào kho.", facts: () => [['sources', 3]] },
  etlrows: { text: "Các bản ghi, trước và sau khi chuyển đổi.", facts: () => [['loaded', T.loaded.length], ['rejected', T.rejected], ['total', `$${f2(T.total)}`]] },
  cube: { text: "Doanh số dưới dạng một khối: mỗi khối nhỏ là một sản phẩm, một khu vực và một quý.", facts: () => [['cells', Cu.cells], ["tổng số đơn vị", Cu.total]] },
  cubeop: { text: "Một lát cắt cố định một chiều; một phép tổng hợp lên gộp một chiều đi.", facts: s => { const k = M.olapAt(M.U(s, 'olap')).k; return k === 1 ? [['slice', 'Q2'], ['total', Cu.sliceTotal]] : Cu.prod.map((p, i) => [p, Cu.byProdYear[i]]); } },
  baskets: { text: "Các giỏ hàng: những giao dịch được khai phá.", facts: () => [['baskets', Mi.n]] },
  rule: { text: `Nếu một giỏ có ${Mi.a}, nó có xu hướng có ${Mi.b}.`, facts: () => [['support', Mi.support], ['confidence', Mi.conf], ['lift', Mi.lift]] },
  nodes: { text: "Các máy chủ cùng nhau giữ một cơ sở dữ liệu.", facts: () => [['servers', Sh.nodes], ["số hàng mỗi cái", Sh.held]] },
  rows: { text: `Các bản chính: khóa hàng mod ${Sh.nodes} chọn máy chủ.`, facts: () => [0, 1, 2].map(n => [`server ${n + 1}`, Sh.home.map((h, i) => h === n ? i + 1 : 0).filter(Boolean).join(', ')]) },
  replicas: { text: "Các bản sao trên máy chủ kế tiếp, nên một sự cố không làm mất gì.", facts: () => [["số bản sao mỗi hàng", Sh.rf]] },
  replicaA: { text: "Bản sao nhận thao tác ghi.", facts: s => [['x', M.capAt(M.U(s, 'cap')).a]] },
  replicaB: { text: "Bản sao phục vụ một thao tác đọc.", facts: s => [['x', M.capAt(M.U(s, 'cap')).b]] },
  link: { text: "Các bản sao chép mỗi lần ghi cho nhau qua đường liên kết này. Một phân vùng cắt đứt nó.", facts: s => [['link', M.capAt(M.U(s, 'cap')).cut > 0.5 ? 'cut' : 'up'], ['choice', M.capAt(M.U(s, 'cap')).h ? 'availability' : 'consistency']] },
  write: { text: `Một máy khách đặt x = ${Cp.x1} tại bản sao A; một máy khác đọc x tại B.`, facts: () => [['write', `x = ${Cp.x1}`]] },
};
