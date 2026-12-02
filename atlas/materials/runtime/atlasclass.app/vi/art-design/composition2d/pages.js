// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const f = M.f;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sq = M.SQUARES.map(q => f(q.s, 3));
const neg = M.NEG.gap.map(g => pc(M.posShare(g)));
const view = k => M.VIEWS.find(v => v.key === k);

export const PAGES = [
  {
    kicker: "Chương 4", title: "Bố cục và không gian", sub: "mặt phẳng tranh, cấu trúc của nó, đường dẫn mắt và ảo giác về chiều sâu",
    body: `
      <p class="lede">Bố cục là sự sắp xếp mọi thứ bên trong các mép của một tác phẩm: mỗi thứ đặt ở đâu, lớn cỡ nào, chỗ nào để trống, và thứ tự mà mắt người xem tìm thấy tất cả.</p>
      <p>Hình cho thấy quyết định cơ bản. Một <b>mặt phẳng tranh</b> (${M.PLANE.w} × ${M.PLANE.h}, khổ 3:2) chứa một <b>tiêu điểm</b> đỏ và một đường chân trời. Tiêu điểm di chuyển từ chính giữa đến từng nơi trong bốn nơi mà các đường chia mặt phẳng làm ba phần cắt nhau, và đường chân trời đi cùng nó. Không có gì khác thay đổi, vậy mà mỗi cách sắp xếp lại cho cảm giác khác nhau: tĩnh hay bồn chồn, chật hay thoáng.</p>
      <p><b>Không gian</b> trong tác phẩm 2-D có hai nghĩa. Đó là diện tích thật của mặt phẳng tranh, được chia giữa các hình và khoảng trống quanh chúng (<b>quan hệ hình/nền</b>). Và đó là <i>ảo giác</i> về chiều sâu: một bề mặt phẳng được làm cho trông như mở ra thành khoảng cách phía sau.</p>
      <p>Chương này đi theo thứ tự ấy: mặt phẳng tranh, khổ và cách cắt; các cấu trúc tổ chức nó (quy tắc một phần ba, tỉ lệ vàng, lưới bố cục); trọng lượng thị giác và đường dẫn mắt; khoảng trống âm; rồi các dấu hiệu tạo chiều sâu, phối cảnh tuyến tính, phép rút ngắn và góc nhìn; và cuối cùng là các bản phác thảo nhỏ, nơi bố cục được lên kế hoạch.</p>
      <p>Hồ sơ AP 2-D Art and Design không có bài thi viết. Bố cục được chấm như một phần của <b>kỹ năng 2-D</b>: hàng D của thang chấm Sustained Investigation và tiêu chí B của điểm Selected Works. Danh sách kỹ năng 2-D của College Board nêu không gian, mặt phẳng, cân bằng, chuyển động, nhấn mạnh, tỉ lệ, kích thước, thứ bậc và quan hệ hình/nền, tất cả đều được chương này sử dụng.</p>`,
    cam: { target: [ST.thirds, 4.4, 0], az: -8, el: 10, dist: 52 }, lit: 'focal', look: {}, scene: 'thirds',
    fig: "Một tiêu điểm tìm được chỗ của nó",
  },
  {
    kicker: '4.1', title: "Mặt phẳng tranh và khổ tranh", sub: "bề mặt phẳng, hình dạng và tỉ lệ khung của nó",
    body: `
      <p class="lede">Mọi tác phẩm 2-D bắt đầu từ một bề mặt phẳng có các mép: giấy, vải, một bản in, một màn hình. Bề mặt ấy là <b>mặt phẳng tranh</b>, và các mép của nó là những đường đầu tiên trong bố cục.</p>
      <p>Có hai cách nghĩ về nó, và các nghệ sĩ dùng cả hai. Là một <b>bề mặt phẳng</b>, nó là một vùng để chia bằng hình, nét và mặt phẳng, và mọi thứ trên đó đều liên hệ với các mép. Là một <b>cửa sổ</b>, nó là một ô kính ta nhìn xuyên qua để vào một không gian tưởng tượng; Leon Battista Alberti đã mô tả bức tranh như một cửa sổ mở trong <i>On Painting</i> (1435).</p>
      <p><b>Khổ tranh</b> (format) là hình dạng và kích thước của mặt phẳng tranh. <b>Tỉ lệ khung</b> (aspect ratio) là chiều rộng so với chiều cao, thường viết thành tỉ số (3:2) hoặc số thập phân (rộng ÷ cao). Hình giữ nguyên một diện tích và đổi hình dạng:</p>
      ${tbl(['format', "rộng ÷ cao", "gặp ở"], M.FORMATS.map(F => [F.name, f(M.ratioOf(F), 3), F.where]))}
      <ul>
        <li>Khổ <b>ngang</b> (landscape) nhấn mạnh chiều rộng: toàn cảnh, sự bình lặng, chuyển động từ bên này sang bên kia.</li>
        <li>Khổ <b>dọc</b> (portrait) nhấn mạnh chiều cao: một hình người đứng, một tòa tháp, một cú rơi từ trên xuống.</li>
        <li>Khổ <b>vuông</b> kéo về phía trung tâm và sự tĩnh lặng, vì không hướng nào chiếm ưu thế.</li>
      </ul>
      <p>Giấy ISO có tỉ lệ 1:√2 để một tờ cắt đôi vẫn có cùng hình dạng: một nửa A4 là A5. Hãy chọn khổ tranh trước khi bố cục, vì những hình được sắp xếp cho khổ rộng hiếm khi còn ổn khi bị ép vào khổ cao.</p>`,
    cam: { target: [ST.format, 4.8, 0], az: -6, el: 8, dist: 50 }, lit: 'format', look: {}, scene: 'format',
    fig: "Một diện tích, năm khổ tranh",
  },
  {
    kicker: '4.2', title: "Cắt và đóng khung", sub: "chọn các mép và những gì chúng cắt đi",
    body: `
      <p class="lede">Một <b>khung cắt</b> (crop) quyết định điều gì ở trong tranh và điều gì bị bỏ ra ngoài. Dịch chuyển các mép làm thay đổi kích thước của chủ thể, vị trí của nó và điều nó có vẻ nói về, mà không hề thay đổi chủ thể.</p>
      <p>Hình cắt một vùng ${M.FIELD.w} × ${M.FIELD.h} theo bốn cách. Ở toàn vùng, chủ thể đỏ chiếm ${pc(M.subjShare(M.CROPS[0]))} bức tranh và chỉ là một hình giữa nhiều hình. Một hình vuông chặt ${M.CROPS[1].w} × ${M.CROPS[1].h} làm nó chiếm ${pc(M.subjShare(M.CROPS[1]))} bức tranh: không còn nghi ngờ gì về điều tranh muốn nói. Một khung cắt dọc ${M.CROPS[2].w} × ${M.CROPS[2].h} (4:5) đặt nó vào giao điểm của hai đường chia ba. Khung cắt cuối cùng cho mép chạy thẳng xuyên qua chủ thể.</p>
      <ul>
        <li>Một <b>khung cắt chặt</b> tăng sự nhấn mạnh, kích thước và sự gần gũi, và có thể khiến một vật quen thuộc khó nhận ra. Một <b>khung cắt rộng</b> cho bối cảnh và khoảng thở.</li>
        <li>Một bố cục <b>kín</b> giữ mọi thứ bên trong các mép. Một bố cục <b>mở</b> để các hình chạy ra khỏi mép, ngụ ý rằng bức tranh tiếp tục ra ngoài khung.</li>
        <li>Một khung cắt xuyên qua một hình tạo ra căng thẳng. Làm có chủ ý thì đó là lựa chọn mạnh; làm vô tình (đầu bị cắt ở cằm, một hình chỉ vừa chạm mép tạo thành <b>tiếp tuyến</b>) thì bị đọc là lỗi.</li>
      </ul>
      <p><b>Đóng khung</b> (framing) là sắp xếp các thứ bên trong các mép, kể cả những khung nằm trong tranh, như khung cửa, ô cửa sổ hay khoảng hở giữa các hình, bao lấy chủ thể và chỉ về phía nó.</p>
      <p>Cắt ảnh dùng được trong mọi chất liệu: một tấm thẻ khung ngắm giơ lên khi vẽ quan sát, khung của máy ảnh, hoặc một lần cắt trong phần mềm. Cắt cũng thay đổi khổ tranh, nên quyết định ở mục 4.1 phải được đưa ra lại.</p>`,
    cam: { target: [ST.crop, 5.2, 0], az: -6, el: 8, dist: 58 }, lit: 'cropFrame', look: {}, scene: 'crop',
    fig: "Bốn bức tranh trong một vùng",
  },
  {
    kicker: '4.3', title: "Quy tắc một phần ba", sub: "một lưới chín ô và bốn giao điểm của nó",
    body: `
      <p class="lede">Chia mặt phẳng tranh làm ba phần bằng hai đường dọc và hai đường ngang. <b>Quy tắc một phần ba</b> gợi ý đặt tiêu điểm gần một trong bốn giao điểm, và đặt đường chân trời trên một trong các đường chia thay vì ngang qua giữa.</p>
      <p>Trên mặt phẳng ${M.PLANE.w} × ${M.PLANE.h} của hình, các đường nằm ở ${f(M.PLANE.w / 3, 0)} và ${f(2 * M.PLANE.w / 3, 0)} sang ngang, ${f(M.PLANE.h / 3, 2)} và ${f(2 * M.PLANE.h / 3, 2)} lên trên. Mỗi giao điểm chia cả hai hướng thành các phần không đều nhau, theo tỉ lệ một so với hai. Một tiêu điểm đặt giữa và một đường chân trời ngang qua giữa chia mặt phẳng làm hai nửa bằng nhau: đối xứng và tĩnh. Khi lệch tâm, phần không gian lớn hơn trở nên sống động, và mắt có nơi để đi.</p>
      <p>Cái tên đến từ <i>Remarks on Rural Scenery</i> (1797) của John Thomas Smith, nhưng đó là một chỉ dẫn, không phải định luật. Đặt giữa cũng là một lựa chọn: để trang trọng, đối xứng, đối diện trực tiếp, hoặc cho một chủ thể nhìn thẳng ra ngoài. Giám khảo không chấm hồ sơ bằng cách kiểm tra quy tắc một phần ba; họ tìm những quyết định phục vụ rõ ràng cho tác phẩm.</p>
      <p>Hãy dùng nó như điểm khởi đầu. Đặt tiêu điểm, rồi đánh giá sự cân bằng, khoảng không gian còn lại và đường mà mắt đi, những điều các trang kế tiếp lần lượt bàn đến.</p>`,
    cam: { target: [ST.thirds, 4.2, 0], az: -4, el: 6, dist: 44 }, lit: 'thirdsGrid', look: {}, scene: 'thirds',
    fig: "Các đường chia ba và bốn giao điểm",
  },
  {
    kicker: '4.4', title: "Tỉ lệ vàng", sub: "φ ≈ 1.618: nó là gì và không là gì",
    body: `
      <p class="lede">Chia một đoạn thẳng sao cho cả đoạn so với phần dài hơn bằng phần dài hơn so với phần ngắn hơn. Tỉ số làm được điều đó là <b>tỉ lệ vàng</b>, φ (phi) = (1 + √5) ÷ 2 = ${f(M.PHI, 6)}…</p>
      <p>Euclid đã mô tả phép chia này, gọi là “tỉ lệ ngoại và trung”, trong <i>Elements</i> khoảng năm 300 TCN. Các số của nó liên hệ với nhau: 1 ÷ φ = φ − 1 = ${f(1 / M.PHI, 3)}, và φ² = φ + 1 = ${f(M.PHI ** 2, 3)}. Một <b>hình chữ nhật vàng</b> có các cạnh theo tỉ số φ. Cắt một hình vuông ở một đầu và phần còn lại lại là một hình chữ nhật vàng, điều mà hình làm ${M.GOLD.n} lần: từ cạnh ngắn ${sq[0]}, các hình vuông là ${sq.slice(1, 5).join(', ')} và cứ thế, mỗi hình chữ nhật còn lại vẫn có tỉ số ${f(M.PHI, 3)} so với 1.</p>
      <p>Tỉ số của hai <b>số Fibonacci</b> liền kề (${M.FIB.join(', ')}…) tiến gần đến φ: 8 ÷ 5 = ${f(8 / 5, 3)}, 13 ÷ 8 = ${f(13 / 8, 3)}, 21 ÷ 13 = ${f(21 / 13, 3)}.</p>
      <p><b>Mặt cắt vàng</b> của một chiều rộng nằm ở ${f(M.GOLDEN_CUT, 3)} quãng đường ngang qua (${f(1 - M.GOLDEN_CUT, 3)} tính từ phía bên kia), gần với đường hai phần ba ở ${f(2 / 3, 3)}. “Lưới phi” là một lưới chia ba được kéo nhẹ về phía trung tâm. Một số nhà thiết kế đã dùng nó có chủ ý: Le Corbusier xây dựng hệ tỉ lệ Modulor (1948) của ông trên đó.</p>
      <p>Hãy cẩn thận với các huyền thoại. Những khẳng định rằng đền Parthenon, Đại Kim tự tháp, <i>Mona Lisa</i> hay vỏ ốc anh vũ được xây dựng trên φ không đứng vững trước phép đo cẩn thận; phần lớn phụ thuộc vào việc chọn đo những điểm nào. Các thí nghiệm từ thí nghiệm của Gustav Fechner những năm 1870 chưa cho thấy một cách đáng tin cậy rằng người ta thích hình chữ nhật vàng hơn. Nó chỉ là một hệ tỉ lệ giữa nhiều hệ khác (√2 của khổ giấy, các tỉ số đơn giản như 2:3), không phải công thức của cái đẹp.</p>`,
    cam: { target: [ST.golden, 4.6, 0], az: -4, el: 6, dist: 46 }, lit: 'squares', look: {}, scene: 'golden',
    fig: "Hình chữ nhật vàng trong hình chữ nhật vàng",
  },
  {
    kicker: '4.5', title: "Lưới bố cục", sub: "lề, cột, rãnh cột và hàng",
    body: `
      <p class="lede">Một <b>lưới</b> (grid) là một tập các đường dẫn vô hình chia mặt phẳng tranh thành những phần đều đặn. Các yếu tố đặt trên đó dùng chung mép và chiều rộng, nên một trang, một áp phích hay một loạt tác phẩm gắn kết với nhau.</p>
      <ul>
        <li><b>Lề</b> (margins): khoảng cách giữa mép trang và vùng hoạt động nơi nội dung được đặt.</li>
        <li><b>Cột</b> (columns): các phần chia dọc của vùng hoạt động. <b>Hàng</b> (rows) chia nó theo chiều ngang; cột và hàng cùng nhau tạo thành các <b>mô-đun</b>.</li>
        <li><b>Rãnh cột</b> (gutters): các khoảng hở giữa cột và hàng.</li>
      </ul>
      <p>Lưới của hình là một trang ${M.PAGE.w} × ${M.PAGE.h} in với lề ${M.PAGE.m} in, để lại vùng hoạt động ${M.LIVE.w} × ${M.LIVE.h} in. Bốn cột với rãnh cột ${M.PAGE.gut} in, mỗi cột rộng (${M.LIVE.w} − 3 × ${M.PAGE.gut}) ÷ 4 = ${M.COL} in; năm hàng, mỗi hàng cao ${M.ROW} in. Một khối trải qua <i>n</i> cột bằng <i>n</i> chiều rộng cột cộng <i>n</i> − 1 rãnh cột: hai cột ${M.spanW(2)} in, ba cột ${M.spanW(3)} in, cả bốn cột ${M.spanW(4)} in.</p>
      <p>Cùng sáu khối ấy bật vào ba cách bố trí. Mỗi khối bắt đầu và kết thúc trên một mép cột, nên ảnh, tiêu đề và chữ thẳng hàng dù chúng di chuyển thế nào. Sự thẳng hàng đó tạo ra <b>thống nhất</b>; sự khác nhau về kích thước dọc theo lưới tạo ra <b>thứ bậc</b>, cho người xem biết nên đọc gì trước.</p>
      <p><i>Grid Systems in Graphic Design</i> (1981) của Josef Müller-Brockmann đã trình bày phương pháp này cho các nhà thiết kế. Lưới cũng hữu ích ngoài việc dàn trang: một loạt ảnh theo mô-đun, các khung tranh trong một chuỗi, hay cấu trúc nền của một họa sĩ. Phá lưới một lần, có chủ ý, là cách mạnh để nhấn mạnh một yếu tố.</p>`,
    cam: { target: [ST.grid + 0.6, 4.8, 0], az: -4, el: 6, dist: 46 }, lit: 'img', look: {}, scene: 'grid',
    fig: "Một lưới, ba cách bố trí",
  },
  {
    kicker: '4.6', title: "Trọng lượng thị giác", sub: "điều gì khiến một phần của bức tranh có cảm giác nặng",
    body: `
      <p class="lede">Một số phần của bố cục kéo mắt mạnh hơn những phần khác và có vẻ nặng hơn. Lực kéo đó là <b>trọng lượng thị giác</b>, và cân bằng nó là điều giữ cho bố cục không có cảm giác sắp đổ.</p>
      <p>Trọng lượng tăng theo:</p>
      <ul>
        <li><b>Kích thước</b>: hình lớn hơn nặng hơn.</li>
        <li><b>Độ đậm nhạt và tương phản</b>: một hình tối trên nền sáng (hoặc hình sáng trên nền tối) nặng hơn một hình có độ đậm nhạt gần với nền của nó.</li>
        <li><b>Màu sắc</b>: màu bão hòa và màu ấm nặng hơn màu xỉn và màu lạnh (chương 3).</li>
        <li><b>Sự tách biệt</b>: một hình đứng riêng nặng hơn chính hình đó giữa đám đông.</li>
        <li><b>Vị trí</b>: các hình xa trung tâm và ở cao trong tranh nặng hơn.</li>
        <li><b>Chi tiết và kết cấu</b>: vùng rối mắt nặng hơn vùng đơn giản; khuôn mặt và chữ thu hút mắt trước.</li>
      </ul>
      <p>Hình biến những điều này thành một quy tắc ước lượng giả định: trọng lượng = diện tích × hệ số độ đậm nhạt (${M.VW.light} cho sáng, ${M.VW.dark} cho tối), và tác dụng xoay của nó = trọng lượng × khoảng cách đến tâm, như một chiếc bập bênh. Hình vuông sáng lớn (cạnh ${M.LEFT.side}, trọng lượng ${M.weightOf(M.LEFT)}) nằm cách tâm ${M.LEFT.d}: ${M.weightOf(M.LEFT)} × ${M.LEFT.d} = ${M.MOM_L}. Hình vuông tối nhỏ (cạnh ${M.RIGHT.side}, trọng lượng ${M.weightOf(M.RIGHT)}) chỉ cân bằng với nó khi ở cách tâm ${f(M.D_EVEN, 2)}, vì ${M.weightOf(M.RIGHT)} × ${f(M.D_EVEN, 2)} = ${M.MOM_L}.</p>
      <p>Không ai đo trọng lượng theo cách này; mắt tự đánh giá. Nhưng ý tưởng là có thật: một hình nhỏ, tối, tách biệt ở xa có thể cân bằng một hình lớn, nhạt ở gần giữa. Đó là cân bằng bất đối xứng, mà chương 2 đặt cạnh đối xứng và cân bằng tỏa tròn.</p>`,
    cam: { target: [ST.weight, 4.4, 0], az: -4, el: 6, dist: 48 }, lit: 'dense', look: {}, scene: 'weight',
    fig: "Trọng lượng so với khoảng cách",
  },
  {
    kicker: '4.7', title: "Đường dẫn mắt", sub: "điểm vào, tiêu điểm và chuyển động qua một bố cục",
    body: `
      <p class="lede">Người xem không tiếp nhận một bức tranh cùng một lúc. Mắt dừng ở đâu đó, thường là điểm nhấn mạnh nhất, rồi di chuyển từ vùng này sang vùng khác. Thiết kế lộ trình đó là thiết kế <b>chuyển động</b>.</p>
      <p>Đường dẫn mắt của hình là một đường có khả năng xảy ra cho bức tranh của nó, từng chặng một:</p>
      <ol>${M.STOPS.map(q => `<li><b>${q.name[0].toUpperCase() + q.name.slice(1)}</b>: ${q.why}.</li>`).join('')}</ol>
      <p>Từ hàng hình, đường dẫn quay lại tiêu điểm, nên mắt xoay vòng bên trong bức tranh thay vì rời đi.</p>
      <p>Điều gì làm mắt di chuyển:</p>
      <ul>
        <li><b>Tương phản</b>: mắt nhìn trước hết vào khác biệt mạnh nhất về độ đậm nhạt, màu sắc, kích thước hay chi tiết.</li>
        <li><b>Nét và mép</b>, có thật hoặc <b>ngụ ý</b>: một đường nhìn, một cử chỉ chỉ hướng, các mép thẳng hàng.</li>
        <li><b>Đường chéo</b> tạo cảm giác năng động và dẫn mắt đi dọc theo chúng; đường ngang và đường dọc tạo cảm giác ổn định.</li>
        <li><b>Lặp lại</b> tạo ra một nhịp điệu mà mắt đi theo.</li>
        <li><b>Thứ bậc</b>: có thứ nhất, thứ hai và thứ ba rõ ràng, để mắt biết đi đâu tiếp.</li>
      </ul>
      <p>Hãy để ý các lối ra. Một đường mạnh chạy thẳng vào góc đưa mắt ra khỏi bức tranh; một hình gần mép quay vào trong sẽ đưa mắt trở lại. Các nghiên cứu theo dõi chuyển động mắt trên màn hình nhiều chữ cho thấy người đọc các ngôn ngữ viết từ trái sang phải thường bắt đầu từ góc trên bên trái, nên nơi chữ quan trọng thì đó là điểm vào tự nhiên.</p>`,
    cam: { target: [ST.path, 4.4, 0], az: -4, el: 6, dist: 44 }, lit: 'eyepath', look: {}, scene: 'path',
    fig: "Một lộ trình cho mắt",
  },
  {
    kicker: '4.8', title: "Khoảng trống âm", sub: "quan hệ hình/nền; không gian như một hình",
    body: `
      <p class="lede">Mỗi phần của mặt phẳng tranh hoặc là <b>không gian dương</b> (các hình, nhân vật) hoặc là <b>không gian âm</b> (khoảng trống quanh và giữa chúng, tức nền). Không gian âm không phải là phần thừa: nó có những hình riêng, và những hình ấy là một phần của bố cục.</p>
      <p>Hình đặt bốn hình vuông tối ở các góc của mặt phẳng ${M.NEG.side} × ${M.NEG.side}. Nhìn vào các hình vuông thì khoảng trống chỉ là nền; nhìn vào khoảng trống thì nó thành một hình chữ thập. Khi khoảng hở rộng ra từ ${M.NEG.gap[0]} đến ${M.NEG.gap[1]}, phần mặt phẳng do các hình vuông chiếm giảm từ ${neg[0]} xuống ${neg[1]}, và hình chữ thập lớn lên từ một vết nứt thành hình mạnh hơn.</p>
      <ul>
        <li><b>Quan hệ hình/nền</b>: cách các hình dương và hình âm liên hệ với nhau. Khi cả hai cùng được đọc như hình, quan hệ trở nên <b>mơ hồ</b> và có thể đảo qua đảo lại, như trong hình chiếc bình hay hai khuôn mặt do nhà tâm lí học Edgar Rubin công bố năm 1915.</li>
        <li>Không gian âm <b>chủ động</b> có hình dạng có chủ ý và làm việc: nó ngăn cách, đóng khung hay chỉ hướng. Không gian âm <b>thụ động</b> là phần còn lại sau khi đặt các hình.</li>
        <li><b>Chỗ để nhìn hay di chuyển</b>: để nhiều khoảng trống hơn phía trước một chủ thể đang hướng về hoặc đi theo một hướng cho nó chỗ để đi tới.</li>
      </ul>
      <p><i>Composition</i> (1899) của Arthur Wesley Dow dạy ý niệm <b>notan</b> của Nhật Bản, sự cân bằng giữa các mảng sáng và tối, như một bài tập cơ bản về điều này. Vẽ các hình âm thay vì vật thể cũng là một cách chuẩn để vẽ đúng tỉ lệ, vì một hình xa lạ được vẽ như nó được thấy chứ không phải như ta cho là vậy.</p>`,
    cam: { target: [ST.negative - 0.8, 5.6, 0], az: -4, el: 6, dist: 48 }, lit: 'cross', look: {}, scene: 'negative',
    fig: "Khoảng trống giữa cũng là một hình",
  },
  {
    kicker: '4.9', title: "Chồng lên nhau, kích thước và vị trí", sub: "làm một bề mặt phẳng trông có chiều sâu",
    body: `
      <p class="lede">Mặt phẳng tranh là phẳng, nhưng một vài dấu hiệu khiến nó được đọc như không gian sâu. Mỗi dấu hiệu là điều mà mắt vốn đã dùng để đánh giá khoảng cách trong thế giới thật.</p>
      <p>Hình bắt đầu với năm hình giống hệt nhau đặt cạnh nhau, rồi thêm các dấu hiệu từng cái một:</p>
      <ul>
        <li><b>Chồng lên nhau</b>: hình che một phần hình khác thì ở phía trước nó. Đây là dấu hiệu đơn lẻ mạnh nhất, và nó có tác dụng ngay cả khi không có gì khác.</li>
        <li><b>Kích thước tương đối</b>: trong những vật giống hệt nhau, vật nhỏ hơn trông xa hơn. Ở đây mỗi hình bằng ${f(M.DEPTH.shrink, 2)} hình trước nó, nên hình thứ năm bằng ${f(M.scaleOf(M.DEPTH.n - 1), 2)} hình thứ nhất.</li>
        <li><b>Vị trí theo chiều dọc</b>: trên mặt đất, vật xa hơn nằm cao hơn trong tranh, gần đường chân trời hơn. (Phía trên tầm mắt thì ngược lại: mây xa nằm thấp hơn, gần đường chân trời hơn.)</li>
      </ul>
      <p>Hai dấu hiệu nữa kể cùng một câu chuyện: <b>chi tiết và kết cấu</b> trở nên mịn và dày hơn theo khoảng cách, và <b>phối cảnh không khí</b>, dấu hiệu cuối cùng mà hình thêm vào, nằm ở trang kế.</p>
      <p>Cùng nhau, chúng chia một bức tranh thành <b>tiền cảnh</b>, <b>trung cảnh</b> và <b>hậu cảnh</b>. Ít dấu hiệu cho <b>không gian nông</b>, như các lớp giấy đặt sát nhau; nhiều dấu hiệu cho <b>không gian sâu</b>. Không loại nào tốt hơn. Các mặt phẳng phẳng chồng lên nhau cũng là một kỹ năng 2-D (mặt phẳng và lớp đều có trong danh sách của College Board), và những dấu hiệu mâu thuẫn nhau, chẳng hạn một hình nhỏ chồng lên một hình lớn, có thể tạo ra sự mơ hồ có chủ ý.</p>`,
    cam: { target: [ST.depth, 4.6, 0], az: -4, el: 6, dist: 56 }, lit: 'shapes5', look: {}, scene: 'depth',
    fig: "Các dấu hiệu chiều sâu được thêm từng cái một",
  },
  {
    kicker: '4.10', title: "Phối cảnh không khí", sub: "khoảng cách thể hiện qua độ đậm nhạt, tương phản và màu sắc",
    body: `
      <p class="lede">Không khí không trong suốt hoàn toàn. Hơi ẩm và bụi tán xạ ánh sáng, nên vật càng ở xa thì giữa nó và mắt càng có nhiều không khí, và nó càng nhòa đi. Đây là <b>phối cảnh</b> <b>khí quyển</b> (hay <b>không khí</b>).</p>
      <p>Theo khoảng cách, mọi thứ trở nên:</p>
      <ul>
        <li><b>Sáng hơn về độ đậm nhạt</b> và <b>tương phản thấp hơn</b>: vùng tối nhích dần về độ đậm nhạt của bầu trời.</li>
        <li><b>Ít chi tiết hơn</b>, với mép mềm hơn.</li>
        <li><b>Ít bão hòa hơn</b> và <b>lạnh hơn</b>, chuyển dần về phía xanh lam.</li>
      </ul>
      <p>Trong hình, mỗi hình dùng cùng một loại mực, nhạt đi nhiều hơn khi đứng càng xa: hình xa nhất nhạt đi ${pc(M.hazeOf(M.DEPTH.n - 1))}. Khi sự chồng lên nhau, kích thước và vị trí đã có sẵn, lớp sương mù hoàn tất chiều sâu. Leonardo da Vinci đã mô tả hiệu ứng này trong các ghi chép về hội họa của ông, và các họa sĩ phong cảnh đã dùng nó từ đó.</p>
      <p>Nó có tác dụng trong mọi chất liệu. Trong một bức vẽ, hãy ấn mạnh hơn và giữ mép sắc nét ở phía trước, nhẹ hơn và mềm hơn ở phía sau. Trong ảnh chụp, sương mù làm việc đó; trong tác phẩm kỹ thuật số, dùng các lớp đặt ở <b>độ mờ đục</b> thấp hơn hoặc phủ một mặt phẳng nhạt, <b>trong suốt</b>. Đảo ngược nó (xa thì tối và sắc nét sau một tiền cảnh nhạt) làm không gian phẳng đi hoặc lạ đi, và đó cũng có thể là chủ ý.</p>`,
    cam: { target: [ST.depth - 2.4, 4, 0], az: -4, el: 6, dist: 40 }, lit: 'far', look: {}, scene: 'depth',
    fig: "Nhạt dần theo khoảng cách",
  },
  {
    kicker: '4.11', title: "Phối cảnh tuyến tính: một điểm tụ", sub: "đường chân trời, điểm tụ, các đường trực giao",
    body: `
      <p class="lede"><b>Phối cảnh tuyến tính</b> là một hệ thống hình học để vẽ chiều sâu: các đường song song đi ra xa người xem được vẽ hội tụ, cho đến khi gặp nhau ở một <b>điểm tụ</b> trên <b>đường chân trời</b>.</p>
      <p>Filippo Brunelleschi đã trình diễn nó ở Florence vào đầu những năm 1400, và Alberti ghi lại phương pháp năm 1435. Các thuật ngữ của nó:</p>
      <ul>
        <li><b>Đường chân trời</b>: <b>tầm mắt</b> của người xem. Đó là nơi đường chân trời sẽ nằm, dù có nhìn thấy hay không.</li>
        <li><b>Điểm tụ</b> (VP): nơi các đường song song lùi xa gặp nhau, trên đường chân trời.</li>
        <li><b>Đường trực giao</b>: các đường lùi xa được vẽ hướng về điểm tụ. Những mép ngang và dọc song song với mặt phẳng tranh vẫn giữ nguyên là ngang và dọc.</li>
      </ul>
      <p>Trong <b>phối cảnh một điểm tụ</b>, vật thể hướng thẳng vào ta, nên mặt trước của nó được vẽ đúng hình thật và mọi mép đi về phía sau đều chạy tới một điểm tụ. Chiếc hộp của hình giữ mặt trước ${M.ONE.box[0]} × ${M.ONE.box[1]} khi nó đi vòng quanh điểm tụ; mặt sau của nó là mặt trước được thu nhỏ ${M.ONE.k} quãng đường về phía điểm tụ.</p>
      <p>Vị trí của nó so với tầm mắt quyết định điều gì hiện ra. <b>Dưới</b> đường chân trời, ta nhìn xuống nó và thấy mặt trên; <b>trên</b> đường chân trời, ta thấy mặt dưới; <b>ngay trên</b> đường chân trời, không thấy mặt nào. Ở bên trái điểm tụ thì thấy mặt bên phải, ở bên phải thì thấy mặt bên trái. Hành lang, con đường và căn phòng nhìn thẳng dọc theo chiều dài của chúng là những cảnh một điểm tụ.</p>`,
    cam: { target: [ST.onept, 4.6, 0], az: -4, el: 6, dist: 50 }, lit: 'orth1', look: {}, scene: 'onept',
    fig: "Một điểm tụ",
  },
  {
    kicker: '4.11', title: "Phối cảnh tuyến tính: hai điểm tụ", sub: "một góc hướng về người xem",
    body: `
      <p class="lede">Xoay chiếc hộp để một góc chĩa về phía người xem, thì không mặt nào vuông góc với mặt phẳng tranh. Lúc này các mép ngang của nó chạy ra sau theo hai hướng, mỗi hướng tới điểm tụ riêng trên cùng một đường chân trời: <b>phối cảnh hai điểm tụ</b>.</p>
      <p>Để dựng nó, như hình đã làm:</p>
      <ol>
        <li>Vẽ đường chân trời và hai điểm tụ trên đó (ở đây cách nhau ${2 * M.TWO.vp} đơn vị).</li>
        <li>Vẽ <b>cạnh đầu</b>, góc đứng gần người xem nhất (cao ${M.TWO.edge} đơn vị).</li>
        <li>Kẻ các đường từ đỉnh và đáy của nó tới từng điểm tụ.</li>
        <li>Chọn nơi các mặt bên kết thúc và vẽ các mép đứng phía sau giữa những đường đó.</li>
        <li>Từ mỗi mép sau, kẻ các đường tới điểm tụ <i>đối diện</i>. Chỗ chúng cắt nhau là góc xa của mặt trên (hoặc mặt dưới).</li>
      </ol>
      <p>Các mép đứng vẫn đứng. Quy tắc giống như ở một điểm tụ: dưới tầm mắt thì thấy mặt trên, trên tầm mắt thì thấy mặt dưới. Hai điểm tụ đặt xa nhau cho cái nhìn êm dịu, tự nhiên; đặt gần nhau thì phóng đại chiều sâu và làm méo chiếc hộp.</p>
      <p>Khi nhìn từ rất cao hoặc rất thấp, các mép đứng của một vật cao cũng hội tụ, về một điểm tụ thứ ba phía trên hoặc dưới bức tranh: <b>phối cảnh ba điểm tụ</b>, cái nhìn của mục 4.13. Phối cảnh là một công cụ để tạo không gian thuyết phục, nhưng nhiều tác phẩm 2-D mạnh uốn cong hoặc bỏ qua nó, làm phẳng không gian hoặc trộn các góc nhìn có chủ ý.</p>`,
    cam: { target: [ST.twopt, 4.6, 0], az: -4, el: 6, dist: 54 }, lit: 'vp2', look: {}, scene: 'twopt',
    fig: "Hai điểm tụ",
  },
  {
    kicker: '4.12', title: "Phép rút ngắn", sub: "độ dài bị mất vào chiều sâu",
    body: `
      <p class="lede">Một dạng hình chỉ về phía hoặc ra xa người xem trông ngắn hơn độ dài thật của nó, và đầu gần của nó trông lớn hơn. Vẽ điều đó là <b>phép rút ngắn</b> (foreshortening).</p>
      <p>Hình ngả một tấm thẻ ra sau từ vị trí đứng thẳng. Bỏ qua sự hội tụ của phối cảnh, một độ dài nghiêng ra khỏi mặt phẳng tranh một góc θ được vẽ dài bằng cos θ lần: ở 60°, tấm thẻ dài ${M.CARD.h} đơn vị được vẽ cao ${f(M.CARD.h * M.shortOf(60), 0)} đơn vị (cos 60° = ${f(M.shortOf(60), 2)}); ở ${M.CARD.tilt[1]}° nó là ${f(M.CARD.h * M.shortOf(M.CARD.tilt[1]), 2)} (× ${f(M.shortOf(M.CARD.tilt[1]), 2)}). Chiều rộng của nó, không bị nghiêng, giữ nguyên. Hình tròn trên đó trở thành một <b>hình elip</b> có trục ngắn bằng cos θ lần trục dài.</p>
      <ul>
        <li>Một cánh tay chỉ về phía người xem: bàn tay hiện lên to lớn, cẳng tay gần như biến mất, và các dạng hình <b>chồng lên</b> nhau.</li>
        <li>Một mặt bàn nhìn từ ghế ngồi: sâu hơn nhiều so với trên giấy.</li>
        <li>Miệng cốc hay một bánh xe quay đi: một hình elip, càng phẳng khi càng gần tầm mắt.</li>
      </ul>
      <p>Lỗi thường gặp là vẽ điều bạn biết (cánh tay thì dài) thay vì điều bạn thấy. <b>Ngắm đo</b> (sighting) giúp được: cầm một cây bút chì ở độ dài tay duỗi, đo phần này so với phần kia, rồi chuyển phép so sánh sang giấy. Phép rút ngắn phóng đại, với phần gần được làm lớn hơn nữa, là cách để một dạng hình như vọt ra phía người xem.</p>`,
    cam: { target: [ST.fore, 4.6, 0], az: -14, el: 12, dist: 48 }, lit: 'drawn', look: {}, scene: 'fore',
    fig: "Nghiêng ra xa, vẽ ngắn hơn",
  },
  {
    kicker: '4.13', title: "Góc nhìn", sub: "tầm mắt, mắt chim bay và mắt con sâu",
    body: `
      <p class="lede">Người xem đứng ở đâu là một quyết định của bố cục. Nâng hoặc hạ mắt thì đường chân trời di chuyển, những mặt khác nhau của vật hiện ra, và tính cách của chủ thể thay đổi.</p>
      <p>Hình giữ một khối ${M.BLOCK.w} × ${M.BLOCK.h} × ${M.BLOCK.d} m và di chuyển mắt; tờ giấy bên cạnh là bức tranh mà con mắt đó sẽ tạo ra.</p>
      <ul>
        <li><b>Tầm mắt</b> (${view('level').eye} m, một người lớn đứng): bình thường và trung tính. Đường chân trời cắt ngang khối ở đúng ${view('level').eye} m, vì mọi thứ ở độ cao của mắt đều nằm trên đường chân trời. Cũng vì lẽ đó, trên nền đất bằng, đầu của những người lớn đứng cao bằng người xem thẳng hàng dọc theo đường chân trời, dù gần hay xa.</li>
        <li><b>Góc nhìn từ trên xuống</b> (${view('bird').eye} m): từ trên cao. Thấy mặt trên, đường chân trời nằm cao hoặc rời khỏi bức tranh, và chủ thể có thể trông nhỏ bé, như trên bản đồ, hoặc dễ bị tổn thương.</li>
        <li><b>Góc nhìn từ dưới lên</b> (${view('worm').eye} m): từ gần mặt đất. Đường chân trời hạ thấp, khối sừng sững, và các mép đứng bắt đầu hội tụ lên trên. Chủ thể trông đồ sộ hoặc đe dọa.</li>
      </ul>
      <p>Một góc nhìn bất ngờ là một trong những cách đơn giản nhất để làm mới một chủ thể quen thuộc. Thử một chủ thể từ nhiều góc nhìn là một hình thức <b>thử nghiệm</b> trực tiếp, và một loạt tác phẩm có thể xoay quanh việc góc nhìn thay đổi ý nghĩa ra sao.</p>`,
    cam: { target: [ST.view - 1.8, 4.4, 0], az: -6, el: 8, dist: 66 }, lit: 'eye', look: {}, scene: 'view',
    fig: "Ba độ cao của mắt",
  },
  {
    kicker: '4.14', title: "Phác thảo nhỏ và bài nghiên cứu", sub: "lên kế hoạch cho bố cục trước khi làm",
    body: `
      <p class="lede">Bố cục hiếm khi đúng ngay lần đầu. <b>Phác thảo nhỏ</b> (thumbnail) là những bản phác nhanh, nhỏ về các hình lớn của một bố cục, làm để so sánh các phương án trước khi chọn một.</p>
      <p>Hình thử ${M.THUMBS.length} cách sắp xếp của cùng ba thứ (một chủ thể, một thanh tối và một đường chân trời), rồi lần lượt triển khai từng cách ở kích thước của một bài nghiên cứu:</p>
      <ol>${M.THUMBS.map(t => `<li>${t.name}</li>`).join('')}</ol>
      <ul>
        <li>Vẽ phác thảo nhỏ theo <b>cùng tỉ lệ khung</b> với tác phẩm cuối, với khung vẽ trước, nếu không kế hoạch sẽ không chuyển sang được.</li>
        <li>Giữ chúng nhỏ và đơn giản: các hình lớn và ba hoặc bốn độ đậm nhạt, không chi tiết. Mục đích là cấu trúc.</li>
        <li>Thay đổi từng thứ một: khung cắt, góc nhìn, đường chân trời, kích thước chủ thể, kiểu phân bố sáng tối.</li>
      </ul>
      <p>Một <b>bài nghiên cứu bố cục</b> đưa phác thảo nhỏ mạnh nhất đi xa hơn: lớn hơn, đã tính độ đậm nhạt, đôi khi cả màu, bằng chất liệu của tác phẩm cuối. Các bài nghiên cứu lộ ra vấn đề khi vẫn còn rẻ để sửa.</p>
      <p>Đây là <b>thực hành, thử nghiệm và chỉnh sửa</b> theo nghĩa của College Board, và nó có thể được thể hiện ra. 15 hình ảnh Sustained Investigation có thể gồm cả chi tiết và hình ảnh quá trình, nên một trang phác thảo nhỏ đặt cạnh tác phẩm hoàn chỉnh là minh chứng thị giác cho cách bố cục được tìm ra.</p>`,
    cam: { target: [ST.thumbs - 0.6, 5, 0], az: -4, el: 6, dist: 64 }, lit: 'pick', look: {}, scene: 'thumbs',
    fig: "Sáu kế hoạch và một bài nghiên cứu",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const foc = s => { const q = M.cycle(s, 'thirds', M.FOCAL.length); return M.FOCAL[q.go > 0.5 ? q.next : q.k]; };
const fmt = s => { const q = M.cycle(s, 'format', M.FORMATS.length, 0.7); return M.FORMATS[q.go > 0.5 ? q.next : q.k]; };
const crop = s => { const q = M.cycle(s, 'crop', M.CROPS.length); return M.CROPS[q.go > 0.5 ? q.next : q.k]; };
const gold = s => M.SQUARES[M.cycle(s, 'golden', M.GOLD.n).k];
const lay = s => { const q = M.cycle(s, 'grid', M.LAYOUTS.length, 0.7); return M.LAYOUTS[q.go > 0.5 ? q.next : q.k]; };
const dW = s => M.dAt(M.clk(s, 'weight'));
const stop = s => { const p = M.pathAt(M.clk(s, 'path')); return M.STOPS[p.move > 0.5 ? p.next : p.k]; };
const gap = s => M.gapAt(M.clk(s, 'negative'));
const cues = s => { const on = M.cuesAt(M.U(s, 'depth')); return M.CUES.filter(q => on[q.key] > 0.5).map(q => q.name).join(', ') || 'none'; };
const one = s => { const c = M.oneAt(M.clk(s, 'onept')); return M.showsOf(c.x, c.y, M.ONE.box[0], M.ONE.box[1], M.ONE.hz); };
const two = s => { const c = M.twoAt(M.clk(s, 'twopt')); return c.y + M.TWO.edge < M.TWO.hz ? 'top' : c.y > M.TWO.hz ? 'underside' : "không thấy mặt trên cũng không thấy mặt dưới"; };
const tilt = s => M.tiltOf(M.clk(s, 'fore'));
const vw = s => { const v = M.viewAt(s); return { ...v, name: M.VIEWS[v.go > 0.5 ? v.next : v.k].name }; };
const thumb = s => { const q = M.thumbAt(s); return q.go > 0.5 ? q.next : q.k; };
const shows = o => ['top', 'bottom', 'left', 'right'].filter(k => o[k]).map(k => k === 'bottom' ? 'underside' : `${k}${k === 'top' ? '' : ' side'}`).join(' and ') || "chỉ mặt trước của nó";
export const PLATES = {
  plane: { text: "Mặt phẳng tranh: bề mặt phẳng của tác phẩm. Ở đây là một hình chữ nhật 3:2, khổ của một khung phim 35 mm.", facts: () => [['size', `${M.PLANE.w} × ${M.PLANE.h}`], ["tỉ lệ khung", f(M.PLANE.w / M.PLANE.h, 2)]] },
  horizon: { text: "Đường chân trời: nơi mặt đất gặp bầu trời. Đi ngang qua giữa thì nó chia mặt phẳng làm đôi; nằm trên một đường chia ba thì nó cho bầu trời hoặc mặt đất nhiều chỗ hơn.", facts: s => [['height', `${f(M.horizonOf(foc(s)), 2)} chiều cao tính từ dưới lên`]] },
  thirdsGrid: { text: "Lưới chia ba: hai đường dọc và hai đường ngang chia mặt phẳng thành chín phần bằng nhau. Bốn giao điểm của chúng là những chỗ thường đặt tiêu điểm.", facts: () => [["các đường dọc ở", `${f(M.PLANE.w / 3, 0)} và ${f(2 * M.PLANE.w / 3, 0)} theo chiều ngang`], ["các đường ngang ở", `${f(M.PLANE.h / 3, 2)} và ${f(2 * M.PLANE.h / 3, 2)} theo chiều cao`]] },
  focal: { text: "Tiêu điểm: vùng được nhấn mạnh nhất, nơi mắt dừng lại đầu tiên. Dời nó đi sẽ làm thay đổi sự cân bằng và không gian của cả bức tranh.", facts: s => { const p = foc(s); return [["hiện ở", p.name], ['effect', p.note]]; } },
  format: { text: "Khổ tranh: hình dạng và kích thước của mặt phẳng tranh. Tỉ lệ khung của nó là rộng ÷ cao.", facts: s => { const F = fmt(s), z = M.sizeOf(F); return [['format', F.name], ["rộng ÷ cao", f(M.ratioOf(F), 3)], ["được vẽ ở", `${f(z.w, 2)} × ${f(z.h, 2)}`]]; } },
  ghosts: { text: "Năm khổ tranh chuẩn được vẽ viền với cùng một diện tích, nên chỉ hình dạng là khác.", facts: () => [['area', `mỗi khổ ${M.FMT_AREA} đơn vị vuông`]] },
  subject: { text: "Một chủ thể ở giữa mỗi khổ. Ở khổ rộng, khoảng trống bên cạnh chiếm ưu thế; ở khổ cao, khoảng trống phía trên và dưới chiếm ưu thế.", facts: s => [['format', fmt(s).name]] },
  field: { text: "Vùng ảnh: mọi thứ người nghệ sĩ có thể đưa vào, trước khi cắt.", facts: () => [['size', `${M.FIELD.w} × ${M.FIELD.h}`]] },
  subjectC: { text: "Chủ thể: một chiếc đĩa, không bao giờ dịch chuyển. Chỉ khung cắt làm nó có vẻ to nhỏ và ở giữa hay không.", facts: s => [["phần của khung cắt", pc(M.subjShare(crop(s)))]] },
  cropFrame: { text: "Khung cắt: khung quyết định điều gì ở trong bức tranh. Mọi thứ bên ngoài nó đều bị cắt bỏ.", facts: s => { const C = crop(s); return [['crop', C.name], ['size', `${C.w} × ${C.h}`], ["chủ thể chiếm", pc(M.subjShare(C))], ['effect', C.note]]; } },
  gold: { text: "Một hình chữ nhật vàng: cạnh dài của nó bằng φ ≈ 1.618 lần cạnh ngắn.", facts: () => [['sides', `${f(M.PHI * M.GOLD.h, 3)} × ${M.GOLD.h}`], ['φ', f(M.PHI, 6)]] },
  squares: { text: "Các hình vuông lần lượt được cắt ra từ hình chữ nhật vàng. Cạnh mỗi hình vuông là cạnh ngắn của hình chữ nhật mà nó được cắt ra; mỗi hình bằng 1 ÷ φ hình trước.", facts: s => { const q = gold(s); return [["cạnh hình vuông", f(q.s, 3)], ["thu nhỏ đi", `× ${f(1 / M.PHI, 3)} mỗi lần`]]; } },
  rest: { text: "Hình chữ nhật còn lại sau mỗi lần cắt: lại là hình chữ nhật vàng, vì φ − 1 = 1 ÷ φ.", facts: s => { const r = gold(s).rest; return [['sides', `${f(Math.max(r.w, r.h), 3)} × ${f(Math.min(r.w, r.h), 3)}`], ['ratio', f(Math.max(r.w, r.h) / Math.min(r.w, r.h), 3)]]; } },
  thirdsLine: { text: "Mặt cắt vàng của chiều rộng (đỏ, 0.618 theo chiều ngang) so với đường hai phần ba (xám, 0.667): gần nhau, nhưng không giống nhau.", facts: () => [["mặt cắt vàng", f(M.GOLDEN_CUT, 3)], ["hai phần ba", f(2 / 3, 3)], ['difference', `${f((2 / 3 - M.GOLDEN_CUT) * M.PHI * M.GOLD.h, 2)} đơn vị trên hình chữ nhật này`]] },
  page: { text: "Một trang khổ letter với lề bằng nhau bốn phía.", facts: () => [['page', `${M.PAGE.w} × ${M.PAGE.h} in`], ['margins', `${M.PAGE.m} in`], ["vùng hoạt động", `${M.LIVE.w} × ${M.LIVE.h} in`]] },
  columns: { text: "Lưới: bốn cột và năm hàng bên trong lề, ngăn cách bởi các rãnh cột. Cột và hàng cùng nhau tạo thành các mô-đun.", facts: () => [['column', `${M.COL} in`], ['row', `${M.ROW} in`], ['gutter', `${M.PAGE.gut} in`]] },
  img: { text: "Khối ảnh: luôn rộng một số nguyên cột và hàng, nên nó thẳng hàng với chữ dù cách bố trí thay đổi thế nào.", facts: s => { const L = lay(s), [, cs, , rs] = L.img; return [['layout', L.name], ['spans', `${cs} cột × ${rs} hàng`], ['size', `${M.spanW(cs)} × ${M.spanH(rs)} in`]]; } },
  blocks: { text: "Các khối tiêu đề và chữ: mỗi khối bắt đầu và kết thúc trên lưới, giữ cho các mép của chúng thẳng hàng.", facts: s => [["tiêu đề trải qua", `${lay(s).head[1]} column${lay(s).head[1] > 1 ? 's' : ''}`]] },
  fulcrum: { text: "Tâm của mặt phẳng tranh: trọng lượng thị giác xoay quanh nó, như trên một chiếc bập bênh.", facts: () => [] },
  wplane: { text: "Mặt phẳng tranh, cân bằng trên tâm của nó. Nó nghiêng về phía có trọng lượng × khoảng cách lớn hơn (một quy tắc ước lượng giả định).", facts: s => [['left', f(M.MOM_L, 1)], ['right', f(M.weightOf(M.RIGHT) * dW(s), 1)]] },
  heavy: { text: "Một hình vuông lớn, sáng: to, nhưng có độ đậm nhạt gần với nền và nằm gần tâm.", facts: () => [['area', `${M.LEFT.side ** 2}`], ["hệ số độ đậm nhạt", `${M.LEFT.value}`], ['distance', `${M.LEFT.d}`], ["trọng lượng × khoảng cách", `${M.MOM_L}`]] },
  dense: { text: "Một hình vuông nhỏ, tối: diện tích bằng một phần tư, nhưng tối trên nền nhạt. Đủ xa tâm thì nó cân bằng được với hình lớn.", facts: s => [['area', `${M.RIGHT.side ** 2}`], ["hệ số độ đậm nhạt", `${M.RIGHT.value}`], ["khoảng cách hiện tại", f(dW(s), 2)], ["cân bằng khi ở", f(M.D_EVEN, 2)]] },
  pplane: { text: "Một mặt phẳng tranh được bố cục để dẫn mắt đi theo một vòng. Khối nhạt ở phía dưới bên phải thì lặng: đường dẫn bỏ qua nó.", facts: () => [] },
  focal2: { text: "Tiêu điểm: độ tương phản mạnh nhất trong bức tranh, và là chặng dừng đầu tiên.", facts: () => [['stop', '1']] },
  diag: { text: "Một đường chéo: năng động và có hướng, nó dẫn mắt từ tiêu điểm xuống phía bên trái.", facts: () => [['stop', '2']] },
  bar: { text: "Một thanh tối cao gần mép trái: nó giữ mắt lại trước khi mắt rời đi và quay mắt lên trên.", facts: () => [['stop', '3']] },
  row: { text: "Ba chiếc đĩa lặp lại: sự lặp lại tạo ra một nhịp điệu dẫn mắt đi ngang và quay về điểm xuất phát.", facts: () => [['stop', '4']] },
  eyepath: { text: "Đường dẫn mắt: một lộ trình có khả năng xảy ra, từ tiêu điểm đi quanh bức tranh rồi quay lại. Một đường khép kín giữ mắt ở trong khung.", facts: s => { const q = stop(s); return [['now', q.name], ['why', q.why]]; } },
  negplane: { text: "Mặt phẳng tranh: mỗi phần của nó hoặc là hình dương hoặc là khoảng trống âm.", facts: () => [['size', `${M.NEG.side} × ${M.NEG.side}`]] },
  shapes: { text: "Các hình dương: bốn hình vuông tối ở các góc.", facts: s => [['side', f(M.squareOf(gap(s)), 2)], ["phần của mặt phẳng", pc(M.posShare(gap(s)))]] },
  cross: { text: "Khoảng trống âm: khoảng hở giữa các hình vuông, được đọc như một hình chữ thập khi bạn nhìn vào nó.", facts: s => [['width', f(gap(s), 2)], ["phần của mặt phẳng", pc(1 - M.posShare(gap(s)))]] },
  depthPlane: { text: "Một mặt phẳng tranh phẳng với mặt đất bên dưới đường chân trời. Chiều sâu hoàn toàn là ảo giác.", facts: () => [] },
  horizon2: { text: "Đường chân trời: các hình trên mặt đất nằm càng cao, càng gần nó, khi chúng được cho là càng ở xa.", facts: () => [] },
  shapes5: { text: "Các hình giống hệt nhau. Chỉ các dấu hiệu chồng lên nhau, kích thước, vị trí và sương mù làm một số hình có vẻ ở xa hơn.", facts: s => [["dấu hiệu bật", cues(s)], ["bước kích thước", `× ${M.DEPTH.shrink}`]] },
  far: { text: "Hình xa nhất: nhỏ nhất, cao nhất, nằm sau các hình khác và nhạt nhất.", facts: () => [['size', `${f(M.scaleOf(M.DEPTH.n - 1), 2)} hình gần nhất`], ['faded', pc(M.hazeOf(M.DEPTH.n - 1))]] },
  onePlane: { text: "Mặt phẳng tranh: chiếc hộp được vẽ trên đó, phẳng.", facts: () => [] },
  horizon1: { text: "Đường chân trời, ở tầm mắt người xem. Phía trên nó ta thấy mặt dưới; phía dưới nó, thấy mặt trên.", facts: () => [['height', `${M.ONE.hz}`]] },
  vp1: { text: "Điểm tụ: nơi mọi mép chạy thẳng ra sau từ người xem gặp nhau.", facts: () => [['on', "đường chân trời"]] },
  orth1: { text: "Các đường trực giao: những đường lùi xa, vẽ từ mỗi góc của mặt trước tới điểm tụ.", facts: () => [["tất cả gặp nhau ở", "điểm tụ"]] },
  box1: { text: "Chiếc hộp trong phối cảnh một điểm tụ: mặt trước giữ nguyên hình thật; mặt sau là mặt trước được thu nhỏ về phía điểm tụ.", facts: s => [["mặt trước", `${M.ONE.box[0]} × ${M.ONE.box[1]}`], ["tỉ lệ mặt sau", `${M.ONE.k}`], ["ta thấy", shows(one(s))]] },
  twoPlane: { text: "Mặt phẳng tranh cho bản vẽ hai điểm tụ.", facts: () => [] },
  horizon3: { text: "Đường chân trời ở tầm mắt: cả hai điểm tụ đều nằm trên nó.", facts: () => [['height', `${M.TWO.hz}`]] },
  vp2: { text: "Hai điểm tụ: một cho mỗi nhóm mép ngang của chiếc hộp.", facts: () => [['apart', `${2 * M.TWO.vp} units`]] },
  lines2: { text: "Các đường dựng từ các mép của chiếc hộp tới các điểm tụ. Góc xa là nơi các đường tới hai điểm tụ đối diện cắt nhau.", facts: () => [] },
  box2: { text: "Chiếc hộp đặt chéo góc: các mép đứng vẫn đứng; các mép ngang lùi xa tới hai điểm tụ.", facts: s => [["cạnh đầu", `${M.TWO.edge} units`], ["ta thấy", `hai mặt bên và ${two(s)}`]] },
  table: { text: "Mặt bàn mà tấm thẻ đứng trên đó.", facts: () => [] },
  card: { text: "Tấm thẻ, bản lề ở mép dưới và ngả ra sau, rời xa mặt phẳng tranh.", facts: s => [["chiều cao thật", `${M.CARD.h}`], ['tipped', `${Math.round(tilt(s))}°`]] },
  drawn: { text: "Bản vẽ của tấm thẻ: chiều cao co lại còn cos θ lần chiều cao thật; chiều rộng không đổi; hình tròn thành hình elip.", facts: s => [["chiều cao vẽ ra", f(M.CARD.h * M.shortOf(tilt(s)), 2)], ["cos θ", f(M.shortOf(tilt(s)), 2)]] },
  ruler: { text: "Chiều cao thật (xám) so với chiều cao vẽ ra (đỏ).", facts: s => [['true', `${M.CARD.h}`], ['drawn', f(M.CARD.h * M.shortOf(tilt(s)), 2)]] },
  ground5: { text: "Mặt đất bằng phẳng, chung cho mắt và khối.", facts: () => [] },
  block: { text: "Một khối, xoay để hai mặt bên hướng về phía mắt.", facts: () => [['size', `${M.BLOCK.w} × ${M.BLOCK.h} × ${M.BLOCK.d} m`]] },
  eye: { text: "Con mắt: độ cao của nó quyết định góc nhìn. Nó luôn cách tâm khối cùng một khoảng và nhìn vào đó.", facts: s => { const v = vw(s); return [["độ cao mắt", `${f(v.eye, 1)} m`], ['view', v.name]]; } },
  level: { text: "Tầm mắt: một đường nằm ngang từ mắt. Trong bản vẽ, đó là đường chân trời.", facts: s => [['height', `${f(vw(s).eye, 1)} m`]] },
  drawing: { text: "Bức tranh mà con mắt này sẽ tạo ra, bằng cách chiếu mỗi góc của khối về phía mắt lên mặt phẳng tranh.", facts: s => [['view', vw(s).name]] },
  thumbsA: { text: "Sáu bản phác thảo nhỏ: cùng chủ thể, thanh và đường chân trời, sắp xếp theo sáu cách.", facts: () => [['format', "3:2, giống bài nghiên cứu"]] },
  pick: { text: "Bản phác thảo nhỏ đang được cân nhắc. Mỗi bản được thử ở kích thước lớn hơn trước khi chọn một.", facts: s => [['thumbnail', `${thumb(s) + 1} of ${M.THUMBS.length}`], ['plan', M.THUMBS[thumb(s)].name]] },
  study: { text: "Bài nghiên cứu bố cục: kế hoạch được triển khai lớn hơn, để đánh giá được sự cân bằng và không gian của nó.", facts: s => [["từ bản phác thảo nhỏ", `${thumb(s) + 1}`]] },
};
