// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const F = k => M.FORMATS.find(f => f.key === k);
const lvl = (s, key) => M.PORTS[M.cycle(s, key, M.PORTS.length).k];

export const PAGES = [
  {
    kicker: "Chương 2", title: "Các nguyên lý của thiết kế 2-D", sub: "cách các yếu tố được sắp xếp, và cách người xem đọc chúng",
    body: `
      <p class="lede">Point, line, shape, value and color are what a design is made of. The principles are how they are put together: what the eye sees first, what holds the parts together, where the eye travels next.</p>
      <p>The figure takes six shapes and arranges them. Scattered, they are only elements: nothing leads, nothing groups. Arranged, one red disc becomes the <b>focal point</b>, three small squares make a <b>rhythm</b>, and the blocks fall into a <b>hierarchy</b> of sizes. Nothing new was added. Only the arrangement changed.</p>
      <p>The CED lists the principles a 2-D portfolio is judged on: unity, variety, rhythm, movement, proportion, scale, balance, emphasis, contrast, repetition, figure/ground relationship, connection, juxtaposition and hierarchy. This chapter takes them in turn, and ends with how the Gestalt grouping rules explain why viewers read a design the way they do.</p>
      <p>The portfolio has no written exam. Readers look for <b>visual evidence</b> of these skills in your images. The 2-D skills row (row D) is ${M.SI_WEIGHT.D}% of the Sustained Investigation score, and skills are one of the three things the Selected Works score weighs. Naming a principle in your writing earns nothing if the image doesn’t show it.</p>`,
    cam: { target: [ST.open, 0.4, 0], az: -8, el: 8, dist: 34 }, lit: 'focalO', look: {}, scene: 'open',
    fig: "Sáu hình, được sắp xếp",
  },
  {
    kicker: '2.1', title: "Thống nhất và đa dạng", sub: "điều gì giữ một thiết kế lại với nhau, và điều gì giữ nó sống động",
    body: `
      <p class="lede">Thống nhất là cảm giác mọi phần đều thuộc về một tổng thể. Đa dạng là sự khác biệt giữ chân ánh nhìn. Một thiết kế tốt cần cả hai.</p>
      <p>Hình bắt đầu với ${M.UNI_N} ô giống hệt nhau: thống nhất hoàn toàn, nhưng nhàm chán. Thay đổi ${M.UNI_FEW} ô về kích thước, góc xoay và độ sáng tối, lưới ô trở nên sinh động mà vẫn đọc như một nhóm. Thay đổi cả ${M.UNI_N} ô thì lưới rời rạc. (Ranh giới giữa hai trạng thái là do cảm nhận, không phải một con số; các nhãn trong hình chỉ mang tính minh họa.)</p>
      <p>Cách tạo <b>thống nhất</b>:</p>
      <ul>
        <li><b>Lặp lại</b> một hình, màu, độ sáng tối, nét hoặc chất cảm.</li>
        <li><b>Gần nhau</b>: đặt các phần sát nhau để chúng thành nhóm.</li>
        <li><b>Liên tục</b>: một nét hoặc đường biên dẫn từ phần này sang phần kế tiếp.</li>
        <li><b>Bảng màu hạn chế</b>, một chất liệu chung hoặc một kiểu nét nhất quán.</li>
        <li><b>Canh hàng</b>: các phần chung một cạnh hoặc một trục.</li>
      </ul>
      <p>Cách thêm <b>đa dạng</b>: thay đổi kích thước, hình, độ sáng tối, màu, chất cảm, hướng hoặc khoảng cách, ít hay nhiều. Cách thường dùng là một hệ thống thống nhất mạnh cùng vài điểm khác biệt có kiểm soát.</p>
      <p>Thống nhất cũng áp dụng ở quy mô cả hồ sơ. Trong Sustained Investigation, ${M.SI_IMAGES} hình ảnh nên đọc như một cuộc tìm tòi duy nhất. Một cách tiếp cận chung hoặc một mô-típ lặp lại nối chúng với nhau, và mỗi tác phẩm mới vẫn thay đổi một điều bạn đang khám phá.</p>`,
    cam: { target: [ST.unity, 0, 0], az: -6, el: 8, dist: 36 }, lit: 'tilesU', look: {}, scene: 'unity',
    fig: "Như các ô, một vài ô khác biệt",
  },
  {
    kicker: '2.2', title: "Cân bằng đối xứng và cân bằng tỏa tròn", sub: "phản chiếu qua một trục; lặp quanh một tâm",
    body: `
      <p class="lede">Cân bằng là cảm giác trọng lượng thị giác của thiết kế được phân bố đều, nên nó vững vàng chứ không như sắp đổ.</p>
      <p><b>Cân bằng đối xứng</b> (cân bằng trang trọng): một nửa phản chiếu nửa kia qua trục giữa (hình bên trái). Mỗi hình có một hình đôi cách trục cùng khoảng ở phía bên kia. Nó tạo cảm giác bình yên, vững chãi, trang nghiêm và trật tự. Nó cũng có thể hơi tĩnh. <b>Đối xứng gần đúng</b> giữ cấu trúc phản chiếu nhưng để hai bên khác nhau ở chi tiết, làm bớt cứng nhắc.</p>
      <p><b>Cân bằng tỏa tròn</b>: các phần lặp quanh một điểm tâm (hình bên phải, ${M.RADIAL.n} lần lặp cách nhau ${M.RAD_STEP}°), như nan hoa, cánh hoa hay cửa sổ hoa hồng. Tâm trở thành tiêu điểm mạnh, và các phần lặp xoay gợi chuyển động quanh nó.</p>
      <p>Cả hai đều dễ làm và dễ đọc, nhưng đó cũng là điểm yếu: hồ sơ chỉ gồm bố cục đặt giữa và đối xứng có thể cho thấy phạm vi hạn hẹp. Hãy dùng đối xứng khi sự vững chãi hay vẻ trang trọng là chủ ý của tác phẩm.</p>`,
    cam: { target: [ST.sym, 0, 0], az: -6, el: 8, dist: 46 }, lit: 'radialS', look: {}, scene: 'sym',
    fig: "Đối xứng gương, và xoay quanh một tâm",
  },
  {
    kicker: '2.2', title: "Cân bằng bất đối xứng", sub: "các phần không bằng nhau, cân nhắc với nhau",
    body: `
      <p class="lede">Một thiết kế bất đối xứng cân bằng những thứ khác nhau: một vùng lớn, lặng ở một bên đối trọng với một vùng nhỏ, mạnh ở bên kia. Hãy hình dung đường giữa của bức tranh là điểm tựa của một đòn cân.</p>
      <p>Trong hình, khối xám lớn có diện tích ${M.BAL_BIG} và nằm lệch trái tâm ${M.BAL.bd} đơn vị. Hình vuông đỏ nhỏ có diện tích ${M.BAL_SMALL}. Khi nó trượt sang phải, đòn cân phản ứng. Gần tâm, nó quá nhẹ và đòn cân nghiêng trái. Ở cách tâm ${M.BAL_D} đơn vị, ${M.BAL_SMALL} × ${M.BAL_D} bằng ${M.BAL_BIG} × ${M.BAL.bd}, và đòn cân nằm ngang. Xa hơn nữa, nó nghiêng phải. Như trên bập bênh, một vật nhẹ ở xa tâm cân bằng được một vật nặng ở gần tâm.</p>
      <p>Hình chỉ tính trọng lượng theo diện tích. Trong thiết kế thực, nhiều yếu tố làm tăng <b>trọng lượng thị giác</b>:</p>
      <ul>
        <li><b>Kích thước</b>: càng lớn càng nặng.</li>
        <li><b>Độ sáng tối và màu</b>: vùng tối, đậm màu hoặc ấm nặng hơn vùng sáng, xỉn hoặc lạnh.</li>
        <li><b>Tách biệt</b>: một hình đứng một mình trong khoảng trống nặng hơn một hình giữa đám đông.</li>
        <li><b>Chất cảm và chi tiết</b>: vùng nhiều chi tiết nặng hơn vùng trơn.</li>
        <li><b>Vị trí</b>: hình xa tâm hoặc ở cao trong tranh nặng hơn.</li>
        <li><b>Sự thu hút</b>: một khuôn mặt, một chữ hay bất cứ thứ gì kéo sự chú ý.</li>
      </ul>
      <p>Vì vậy hình vuông đỏ nặng hơn diện tích của nó cho thấy. Trong thực hành, cân bằng được đánh giá bằng mắt. Cân bằng bất đối xứng thoải mái và năng động, và thường giữ sự chú ý lâu hơn đối xứng.</p>`,
    cam: { target: [ST.beam, 1.4, 0], az: -6, el: 8, dist: 38 }, lit: 'beamB', look: {}, scene: 'beam',
    fig: "Đòn cân phản ứng theo vật đang di chuyển",
  },
  {
    kicker: '2.3', title: "Điểm nhấn và tiêu điểm", sub: "điều mắt thấy đầu tiên, và cách tạo ra nó",
    body: `
      <p class="lede">Điểm nhấn cho một phần giữ vai trò chủ đạo để người xem biết nhìn vào đâu. <b>Tiêu điểm</b> chính là phần đó. Không có tiêu điểm, mắt lang thang và không gì có vẻ quan trọng.</p>
      <p>Hình lấy một vùng gồm ${M.EMPH.cols * M.EMPH.rows} chấm giống nhau và biến cùng một chấm thành tiêu điểm theo bốn cách:</p>
      <ul>
        <li><b>Tương phản</b>: một thứ duy nhất khác biệt: ${M.METHODS[0].how}. Tương phản về độ sáng tối, kích thước, hình, chất cảm hay hướng cũng hoạt động như vậy.</li>
        <li><b>Kích thước</b>: ${M.METHODS[1].how}.</li>
        <li><b>Tách biệt</b>: đặt riêng khỏi nhóm, nó nổi bật dù trông giống các chấm khác.</li>
        <li><b>Hội tụ</b>: các nét, đường biên hay ánh nhìn hướng về nó dẫn mắt đến đó.</li>
      </ul>
      <p>Vị trí cũng quan trọng: tiêu điểm hơi lệch tâm thường mạnh hơn tiêu điểm đặt chính giữa. Một thiết kế có thể có các điểm nhấn <b>phụ</b>, nhưng chúng phải giữ vai trò thứ yếu. Nhiều tiêu điểm ngang nhau cạnh tranh với nhau, và kết quả là như không có tiêu điểm nào.</p>
      <p>Điểm nhấn còn hoạt động bằng cách làm các phần khác lui xuống: muốn một thứ nổi hơn, hãy làm phần còn lại lặng hơn. Giảm tương phản của chúng, đơn giản hóa chúng, đẩy chúng lùi ra sau.</p>`,
    cam: { target: [ST.emph, 0, 0], az: -6, el: 8, dist: 36 }, lit: 'focalE', look: {}, scene: 'emph',
    fig: "Một chấm được làm cho nổi bật",
  },
  {
    kicker: '2.4', title: "Đối lập", sub: "sự khác biệt, và khác biệt đến mức nào",
    body: `
      <p class="lede">Tương phản là mức độ khác biệt giữa các phần. Tương phản cao làm các thứ tách rời, nổi bật và đọc được từ xa. Tương phản thấp làm chúng hòa vào nhau, lùi lại và có vẻ lặng.</p>
      <p>Hình đặt hai ô cạnh nhau và mở ra bốn loại khác biệt, từ thấp đến cao:</p>
      ${tbl(["tương phản về", 'low', 'high'], M.CONTRASTS.map(c => [c.name, c.low, c.high]))}
      <p>Các tương phản khác hoạt động tương tự: chất cảm (mịn với thô), hướng (đứng với chéo), đường biên (cứng với mềm), nhiệt độ màu (ấm với lạnh) và mật độ (dày với thưa).</p>
      <p>Tương phản giúp được gì:</p>
      <ul>
        <li><b>Tạo điểm nhấn</b>: phần tương phản nhất trở thành tiêu điểm.</li>
        <li><b>Quyết định độ dễ đọc</b>: chữ và hình dễ đọc khi độ sáng tối của chúng tương phản với nền.</li>
        <li><b>Quyết định tâm trạng</b>: tương phản sáng tối mạnh thì kịch tính; các độ sáng tối gần nhau thì êm, mờ sương hoặc dịu.</li>
      </ul>
      <p>Tương phản cần một mốc nền. Nếu mọi thứ đều tương phản với mọi thứ, sẽ chẳng có gì nổi bật. Hãy chọn một hoặc hai tương phản chính và giữ phần còn lại của thiết kế nhất quán.</p>`,
    cam: { target: [ST.contrast, 0, 0], az: -6, el: 8, dist: 34 }, lit: 'pairC', look: {}, scene: 'contrast',
    fig: "Một cặp, bốn khác biệt",
  },
  {
    kicker: '2.5', title: "Lặp lại và họa tiết", sub: "một mô-típ được dùng lại, và lặp theo một hệ thống",
    body: `
      <p class="lede">Lặp lại là dùng lại cùng một yếu tố: một hình, một màu, một nét, một dấu vết. Họa tiết là sự lặp lại được tổ chức thành một hệ thống dễ đoán.</p>
      <p>Hình bắt đầu với một <b>mô-típ</b>, một ô vuông sáng có chấm tối ở góc. Lặp theo một hàng, đó là <b>lặp lại</b>. Lặp theo hàng và cột, ${M.PAT.cols} × ${M.PAT.rows} = ${M.PAT_N} đơn vị, đó là một <b>họa tiết</b>: người xem đoán được đơn vị kế tiếp nằm ở đâu. Rồi một đơn vị xoay đi và chấm của nó chuyển đỏ. <b>Chỗ phá vỡ họa tiết</b> ấy lập tức là tiêu điểm, vì họa tiết đã dạy mắt biết điều gì sẽ đến.</p>
      <p>Lặp lại giúp được gì:</p>
      <ul>
        <li><b>Thống nhất</b>: các phần lặp trông thuộc về nhau, kể cả giữa các tác phẩm riêng rẽ.</li>
        <li><b>Tạo nhịp điệu và chuyển động</b>: mắt bước từ lần lặp này sang lần lặp kế (xem trang sau).</li>
        <li><b>Chuẩn bị cho điểm nhấn</b>: một chỗ phá vỡ, bỏ sót hay thay đổi nổi lên trên nền lặp đó.</li>
      </ul>
      <p>Họa tiết có thể xây trên lưới (lặp thẳng), dịch nửa đơn vị mỗi hàng (nửa bước hay xếp gạch), đối xứng gương hoặc xoay. Lặp liên tục quá nhiều thì đơn điệu, nên hầu hết thiết kế thay đổi tỉ lệ, màu hoặc khoảng cách của họa tiết.</p>`,
    cam: { target: [ST.pattern, 0, 0], az: -6, el: 8, dist: 34 }, lit: 'breakP', look: {}, scene: 'pattern',
    fig: "Một mô-típ, một họa tiết, một chỗ phá vỡ",
  },
  {
    kicker: '2.5', title: "Nhịp điệu", sub: "đều, xen kẽ và tăng dần",
    body: `
      <p class="lede">Nhịp điệu là lặp lại có nhịp phách: thời điểm của các yếu tố lặp và khoảng cách giữa chúng, điều mắt cảm nhận khi lướt qua.</p>
      <p>Ba hàng trong hình, mỗi hàng ${M.RHY.n} thanh, cho thấy ba kiểu mà chương trình gọi tên. Đường đỏ là nhịp phách bước dọc theo chúng.</p>
      <ul>
        <li><b>Nhịp điệu đều</b>: ${M.RHYTHMS[0].how}. Đều đặn như bước diễu hành hay hàng rào, và dễ đoán.</li>
        <li><b>Nhịp điệu xen kẽ</b>: ${M.RHYTHMS[1].how}. Hai hay nhiều mô-típ theo một thứ tự lặp lại (A B A B), như sọc hai màu hay bức tường gạch.</li>
        <li><b>Nhịp điệu tăng dần</b>: ${M.RHYTHMS[2].how}. Một thay đổi đều đặn về kích thước, độ sáng tối, màu hay khoảng cách từ lần lặp này sang lần kế, như bậc thang hay những vòng sóng lan trên mặt nước. Nó tạo hướng đi và thường gợi cảm giác lớn lên, tiến lại gần hay chiều sâu.</li>
      </ul>
      <p>Một số giáo trình còn gọi tên các nhịp điệu khác: <b>uốn lượn</b> (các đường cong lặp lại, như sóng) và <b>ngẫu nhiên</b> (lặp ở những khoảng không đều, như lá rụng trên mặt đất).</p>
      <p>Nhịp điệu cũng xuất hiện trên cả hồ sơ. Chuỗi hình ảnh trong Sustained Investigation của bạn có thể lặp lại, xen kẽ hoặc tăng dần: một mô-típ ngày càng đậm hơn, một bảng màu đổi từng bước.</p>`,
    cam: { target: [ST.rhythm, -0.1, 0], az: -6, el: 8, dist: 38 }, lit: 'progressive', look: {}, scene: 'rhythm',
    fig: "Ba nhịp điệu, một nhịp phách",
  },
  {
    kicker: '2.6', title: "Chuyển động", sub: "dẫn dắt ánh nhìn, và vẻ như đang chuyển động",
    body: `
      <p class="lede">Chuyển động là con đường ánh nhìn của người xem đi qua một tác phẩm, và cũng là ảo giác về sự chuyển động bên trong nó.</p>
      <p>Hình theo một con đường. Mắt ${M.STOPS[0].say}, ${M.STOPS[1].say}, ${M.STOPS[2].say}, ${M.STOPS[3].say}, ${M.STOPS[4].say}, ${M.STOPS[5].say}. Một con đường tốt giữ mắt trong khung tranh và đưa nó trở lại điều quan trọng. Một con đường dẫn ra khỏi mép tranh, như đường chéo chỉ ra góc, làm sự chú ý thoát đi.</p>
      <p>Điều gì dẫn mắt:</p>
      <ul>
        <li><b>Nét và đường biên</b>, thật hay ngầm: một đường chéo, một hàng hình, một ánh nhìn, một bàn tay chỉ.</li>
        <li><b>Tương phản và điểm nhấn</b>: mắt đi đến tương phản mạnh nhất trước, rồi đến mạnh nhì.</li>
        <li><b>Lặp lại và nhịp điệu</b>: mắt bước từ lần lặp này sang lần lặp khác.</li>
        <li><b>Đường chéo</b> tạo cảm giác sôi động; đường ngang và đường dọc tạo cảm giác vững.</li>
        <li><b>Thói quen đọc</b>: người quen đọc chữ từ trái sang phải thường vào tranh từ bên trái.</li>
      </ul>
      <p>Ảo giác chuyển động đến từ nhòe mờ, một hình lặp ở các vị trí nối tiếp, tư thế chéo, các nét kéo đuôi sau một hình, hoặc một chuỗi khung hình. Khi <b>thời gian</b> là một phần của tác phẩm (hoạt hình, chuỗi hình ảnh), chuyển động là thật chứ không chỉ ngầm.</p>`,
    cam: { target: [ST.move, 0.4, 0], az: -6, el: 8, dist: 36 }, lit: 'pathM', look: {}, scene: 'move',
    fig: "Đường đi của ánh nhìn",
  },
  {
    kicker: '2.7', title: "Tỉ lệ và quy mô", sub: "phần với phần, và kích thước so với cơ thể",
    body: `
      <p class="lede"><b>Tỉ lệ</b> là kích thước của các phần so với nhau và so với tổng thể. <b>Quy mô</b> là kích thước so với một chuẩn, thường là cơ thể người hoặc kích thước vốn có của vật.</p>
      <p>Tỉ lệ: hình người bên trái giữ nguyên chiều cao nhưng đổi số đầu chiều cao của cơ thể. Vẽ cao khoảng ${M.PROP.adult} đầu thì trông như người lớn; khoảng ${M.PROP.child} đầu thì như em bé mới biết đi. Chiều cao không đổi, chỉ có tỉ lệ đầu so với thân. Các nhà thiết kế dùng tỉ lệ theo cách ấy: tỉ lệ giữa lề và khối chữ, giữa vùng sáng và vùng tối, giữa chiều rộng và chiều cao của một hình. Tỉ lệ phóng đại là công cụ của tranh biếm họa, minh họa thời trang và sự biến dạng biểu cảm.</p>
      <p>Quy mô: cùng một hình ảnh có thể là bưu thiếp ${F('postcard').h} × ${F('postcard').w} in, áp phích ${F('poster').h} × ${F('poster').w} in hoặc bức tranh tường ${F('mural').h} × ${F('mural').w} in. Bên cạnh người xem cao ${M.VIEWER} in, bưu thiếp cầm trong tay, áp phích đối diện trực tiếp, còn bức tranh tường bao quanh cơ thể. Quy mô cũng hoạt động bên trong một bức tranh. Một đồ vật bình thường được làm khổng lồ, hay một nhân vật bé xíu trong không gian rộng lớn, đổi ý nghĩa của tác phẩm.</p>
      <p>Trên màn hình, mọi hình ảnh trong hồ sơ trông cùng cỡ, nên người chấm dựa vào số liệu bạn nhập. CED yêu cầu kích thước mỗi tác phẩm theo dạng cao × rộng × sâu, tính bằng inch. Với tác phẩm số hoặc ảo, hãy ghi kích thước hiển thị dự kiến. Với hình ảnh quá trình hoặc chi tiết, hãy nhập “N/A”.</p>`,
    cam: { target: [ST.scale + 3, 2.6, 0], az: -6, el: 8, dist: 64 }, lit: 'figureP', look: {}, scene: 'scale',
    fig: "Số đầu chiều cao; các khổ đặt cạnh người xem",
  },
  {
    kicker: '2.8', title: "Quan hệ hình và nền", sub: "ổn định, đảo ngược được và mơ hồ",
    body: `
      <p class="lede">Mắt chia bức tranh thành <b>hình</b> (hình dương, vật thể) và <b>nền</b> (không gian âm, thứ mà hình nằm trên). Nhà tâm lý học người Đan Mạch Edgar Rubin đã mô tả sự phân chia này năm 1915. Thiết kế làm rõ việc này đến đâu là một lựa chọn.</p>
      ${tbl(['kind', "điều gì xảy ra"], M.FG_KINDS.map(f => [f.name, f.how]))}
      <ul>
        <li><b>Ổn định</b> (trái): một hình nhỏ, tối, khép kín trên nền sáng rộng luôn được đọc là hình. Hầu hết truyền thông đồ họa rõ ràng đều làm theo cách này.</li>
        <li><b>Đảo ngược được</b> (giữa): hai vùng bằng nhau chung một đường biên. Mắt lúc lấy vùng này làm hình, lúc lấy vùng kia, đảo qua đảo lại. Trong hình, từng nửa lần lượt nổi lên phía trước. Nhiều logo giấu một hình thứ hai trong không gian âm theo cách này.</li>
        <li><b>Mơ hồ</b> (phải): hình và nền đan vào nhau, không thể phân định. Ở đây một đĩa sáng ở chỗ nằm trên nền tối và tối ở chỗ nằm trên nền sáng, nên nó thuộc về cả hai nền cùng lúc.</li>
      </ul>
      <p>Những gì thường được đọc là hình: vùng nhỏ hơn, hình khép kín, hình lồi, vùng ở dưới hoặc phía trước, vùng tương phản cao hơn hoặc nhiều chi tiết hơn, và hình quen thuộc. Thiết kế không gian âm một cách có chủ ý (chứ không để nó là phần thừa) là dấu hiệu của tay nghề mà người chấm nhìn thấy được.</p>`,
    cam: { target: [ST.fg, 0, 0], az: -6, el: 8, dist: 48 }, lit: 'reversF', look: {}, scene: 'fg',
    fig: "Ổn định, đảo ngược được, mơ hồ",
  },
  {
    kicker: '2.9', title: "Kết nối và đặt cạnh nhau", sub: "điều nối các phần, và ý nghĩa của việc đặt chúng cạnh nhau",
    body: `
      <p class="lede"><b>Kết nối</b> là bất cứ điều gì nối các phần hay các tác phẩm về mặt thị giác: một nét, màu, hình, mô-típ, chất liệu hay đường biên chung dẫn từ cái này sang cái kia. <b>Đặt cạnh nhau</b> là đặt các thứ sát bên nhau, thường là những thứ tương phản, để chính sự ghép đôi tạo ra ý nghĩa.</p>
      <p>Hình đặt hai tác phẩm cạnh nhau. Bên trái, ${M.JUX.n * M.JUX.n} hình vuông trong một lưới nghiêm ngặt. Bên phải, cũng ${M.JUX.n * M.JUX.n} hình vuông ấy đang đổ nhào. Riêng từng bên chỉ là một họa tiết. Khi <b>đặt cạnh nhau</b>, chúng tạo ra một sự so sánh mà từng bên không có: trật tự và hỗn loạn, trước và sau, kiểm soát và mất kiểm soát. Đường đỏ chạy qua cả hai là <b>kết nối</b>. Dù giữa hai tác phẩm có khoảng hở, nó cho người xem biết chúng thuộc về nhau.</p>
      <p>Đặt cạnh nhau có thể ghép:</p>
      <ul>
        <li><b>Hình khối</b> tương phản: hình học với hữu cơ, sắc với mềm, lớn với nhỏ.</li>
        <li><b>Hình ảnh hay ý tưởng</b> tương phản: tự nhiên và nhân tạo, cũ và mới, công cộng và riêng tư.</li>
        <li><b>Chất liệu hay quy mô</b> bất ngờ: một thứ đặt ở nơi không thuộc về nó, như trong cắt dán và hình ảnh siêu thực.</li>
      </ul>
      <p>Trong hồ sơ, cả hai đều hoạt động giữa các hình ảnh. Kết nối giúp người chấm thấy các tác phẩm trong Sustained Investigation liên hệ với nhau thế nào. Một cách đặt cạnh nhau có chủ ý, như một cặp tranh đôi hay cặp trước-sau, có thể truyền tải một ý mà mỗi hình chỉ gợi ra.</p>`,
    cam: { target: [ST.juxt, 0.2, 0], az: -6, el: 8, dist: 40 }, lit: 'lineJ', look: {}, scene: 'juxt',
    fig: "Trật tự cạnh hỗn loạn, một đường xuyên qua cả hai",
  },
  {
    kicker: '2.10', title: "Thứ bậc", sub: "thứ nhất, thứ hai và cuối cùng",
    body: `
      <p class="lede">Thứ bậc xếp hạng các phần của thiết kế theo mức quan trọng, để người xem đọc chúng theo thứ tự đã định. Đó là điểm nhấn được tổ chức thành các tầng.</p>
      <p>Hình bắt đầu với chín khối bằng nhau: không phần nào dẫn đầu, và mắt không biết bắt đầu từ đâu. Rồi chúng được xếp hạng:</p>
      ${tbl(['level', "được tạo ra bởi"], M.LEVELS.map((l, i) => [`${i + 1} · ${l.name}`, l.by]))}
      <p>Từng tầng lần lượt sáng lên màu đỏ, theo thứ tự mắt đi qua chúng.</p>
      <p>Công cụ của thứ bậc chính là các nguyên lý khác: <b>quy mô</b> (lớn hơn đọc trước), <b>tương phản sáng tối</b> (tối trên nền sáng đọc trước), <b>màu</b> (một điểm nhấn bão hòa nhảy lên phía trước), <b>vị trí</b> (trên và trái, với người đọc từ trái sang phải), <b>tách biệt</b> (khoảng trống quanh một phần nâng nó lên) và <b>nhóm</b> (các phần cùng một tầng có chung vẻ ngoài).</p>
      <p>Một phép thử hữu ích: nheo mắt nhìn thiết kế của bạn. Các tầng còn hiện rõ sau khi mờ đi là những tầng thật sự dẫn dắt. Nếu mọi thứ đều còn, hoặc không gì còn, thì chưa có thứ bậc. Thứ bậc quan trọng nhất trong thiết kế đồ họa, bố cục và thiết kế thông tin, nhưng nó cũng có thật trong một bức tranh: chủ thể chính, các hình hỗ trợ và nền.</p>`,
    cam: { target: [ST.hier, 0.2, 0], az: -6, el: 8, dist: 32 }, lit: 'blocksH', look: {}, scene: 'hier',
    fig: "Chín khối, được xếp hạng",
  },
  {
    kicker: '2.11', title: "Nhóm theo Gestalt: gần nhau và giống nhau", sub: "vì sao mắt thấy nhóm chứ không thấy từng phần",
    body: `
      <p class="lede">Người xem không thấy thiết kế như một danh sách các dấu riêng lẻ. Họ thấy những tổng thể. Các nhà tâm lý học Gestalt người Đức đầu những năm 1900, trong đó có Max Wertheimer, đã mô tả các quy tắc mắt dùng để gom nhóm. Chúng giải thích vì sao các nguyên lý hoạt động.</p>
      <p>Hình gồm ${M.GRP.n} × ${M.GRP.n} chấm giống hệt nhau, cách đều. Nó đọc như một lưới, không ưu tiên hàng hay cột nào. Rồi:</p>
      <ul>
        <li><b>Gần nhau</b>: những thứ ở gần nhau được thấy là một nhóm. Kéo các cột lại gần nhau từng đôi, và cũng ${M.GRP.n * M.GRP.n} chấm đó đọc như ${M.GRP.n / 2} cột đôi. Khoảng cách là công cụ gom nhóm: thu hẹp trong một nhóm và nới rộng giữa các nhóm.</li>
        <li><b>Giống nhau</b>: những thứ trông giống nhau (màu, độ sáng tối, hình, kích thước, chất cảm) được thấy là một nhóm. Tô đỏ cách một hàng và lưới đọc thành các hàng, dù khoảng cách chưa hề đổi.</li>
      </ul>
      <p>Các quy tắc này kết hợp với nhau, và có thể đối nghịch nhau. Khi gần nhau và giống nhau mâu thuẫn, bên nào thắng tùy vào mức mạnh của mỗi tín hiệu. Các nhà thiết kế dùng chúng để làm các phần thuộc về nhau (thống nhất), để làm một phần rời khỏi nhóm của nó (điểm nhấn bằng tách biệt hoặc bằng khác biệt) và để bố cục đọc thành từng khối rõ ràng (thứ bậc).</p>`,
    cam: { target: [ST.group, 0, 0], az: -6, el: 8, dist: 34 }, lit: 'redG', look: {}, scene: 'group',
    fig: "Cùng những chấm ấy, nhóm theo hai cách",
  },
  {
    kicker: '2.11', title: "Nhóm theo Gestalt: khép kín và liên tục", sub: "mắt tự hoàn thiện, và mắt đi theo",
    body: `
      <p class="lede">Mắt cũng điền vào chỗ còn thiếu và đi theo những gì chảy liền. Hai quy tắc Gestalt nữa mô tả điều này.</p>
      <ul>
        <li><b>Khép kín</b> (trái): mắt hoàn thiện một hình quen thuộc từ thông tin chưa đủ. Vòng tròn gồm ${M.CLO.n} nét ngắn vẫn đọc là hình tròn dù các nét chỉ phủ ${Math.round(100 * M.CLO.min)}% của nó. Các nhà thiết kế chủ ý để hở: một đường viền chỉ được gợi ra cuốn người xem vào cuộc, và một hình được ngầm tạo bởi các cạnh xung quanh có thể mạnh hơn một hình được vẽ.</li>
        <li><b>Liên tục</b> (phải): mắt đi theo một nét hay đường cong theo hướng nó đang đi, kể cả khi bị vật khác ngắt quãng. Đường cong đỏ đi ra sau một hình, nhưng mắt vẫn thấy một đường chứ không phải hai đoạn. Hai đường cắt nhau được đọc là hai đường liên tục, không phải bốn đoạn gặp nhau.</li>
      </ul>
      <p>Liên tục là cách một bố cục dẫn mắt. Một đường biên thẳng hàng với đường biên khác, một ánh nhìn, hay một hàng hình chỉ về đâu đó đều dẫn sự chú ý của người xem đi (chuyển động, 2.6). Khép kín cho phép thiết kế nói nhiều hơn với ít hơn, và đứng sau phần lớn sức mạnh của việc cắt khung và hình ngầm.</p>
      <p>Các ý Gestalt khác thường được dạy kèm: <b>vùng chung</b> (những thứ trong cùng một ranh giới thành nhóm), <b>hình và nền</b> (2.8) và <b>số phận chung</b> (những thứ cùng chuyển động thì thành nhóm).</p>`,
    cam: { target: [ST.closure, 0, 0], az: -6, el: 8, dist: 46 }, lit: 'dashesC', look: {}, scene: 'closure',
    fig: "Được hoàn thiện và được nối tiếp",
  },
  {
    kicker: '2.12', title: "Các nguyên lý trong hồ sơ", sub: "bằng chứng thị giác về kỹ năng 2-D, và cách chấm điểm",
    body: `
      <p class="lede">Trong hồ sơ, các nguyên lý được chấm ở mục <b>kỹ năng 2-D</b>: việc vận dụng các yếu tố và nguyên lý mà người chấm thấy được trong hình ảnh của bạn.</p>
      <p><b>Sustained Investigation</b> (${M.SI_SHARE}% điểm hồ sơ): hàng D, kỹ năng 2-D, được chấm 1–3 trên ${M.SI_IMAGES} hình ảnh và chiếm ${M.SI_WEIGHT.D}% của phần này (các hàng A, B, C, D có trọng số ${M.SI_WEIGHT.A}%, ${M.SI_WEIGHT.B}%, ${M.SI_WEIGHT.C}%, ${M.SI_WEIGHT.D}%). Hướng dẫn chấm hỏi ba câu theo thứ tự:</p>
      <ol>
        <li>Bằng chứng thị giác có một số tác phẩm với kỹ năng <b>tốt</b> (thành thạo) không? Nếu không: 1.</li>
        <li>Có một số tác phẩm với kỹ năng <b>nâng cao</b> (phát triển cao) không? Nếu không: 2.</li>
        <li>Bằng chứng thị giác trên <b>tất cả</b> tác phẩm có một dải kỹ năng từ tốt đến nâng cao không? Nếu không: 2. Nếu có: 3.</li>
      </ol>
      <p>Hình chấm bốn hồ sơ giả định. Hồ sơ C có tác phẩm nâng cao nhưng cũng có tác phẩm yếu hơn, nên dừng ở 2. Chỉ D, từ tốt đến nâng cao xuyên suốt, được 3. Mọi hình ảnh đều được tính, kể cả hình ảnh quá trình.</p>
      <p><b>Selected Works</b> (${M.SW_SHARE}%): một điểm tổng thể 1–5 cho bằng chứng viết, kỹ năng và sự tổng hợp. Ở đó kỹ năng được mô tả là sơ đẳng (2), trung bình (3), tốt (4) và nâng cao (5).</p>
      <p>Phần viết về các nguyên lý nằm trong mục <b>Processes</b> (Selected Works ${M.FIELDS.processesSW} ký tự, Sustained Investigation ${M.FIELDS.processesSI}). Hãy nêu lựa chọn cụ thể: “cropped the figure so the negative space forms a second shape” cho thấy một kỹ năng. “Used balance and contrast” chỉ là một cái nhãn.</p>`,
    cam: { target: [ST.rowd + 0.4, 0.3, 0], az: -6, el: 8, dist: 52 }, lit: 'rulesD', look: {}, scene: 'rowd',
    fig: "Hàng D, được quyết định",
  },
];

const uniU = s => M.U(s, 'unity'), balDs = s => M.balD(M.U(s, 'beam')), em = s => M.METHODS[M.cycle(s, 'emph', M.METHODS.length).k];
const ct = s => M.CONTRASTS[M.cycle(s, 'contrast', M.CONTRASTS.length).k];
export const PLATES = {
  frameO: { text: "Mặt phẳng tranh: bề mặt phẳng mà thiết kế nằm trên đó. Các cạnh của nó là một phần của thiết kế: mọi hình đều được đặt so với chúng.", facts: () => [['format', `${M.FRAME_O.w} × ${M.FRAME_O.h} (khổ đứng)`]] },
  shapesO: { text: "Năm hình xám: một khối lớn, một khối vừa, ba hình vuông nhỏ. Cùng những hình ấy, khi rải rác hoặc khi được sắp xếp.", facts: s => [['now', M.openW(M.U(s, 'open')) > 0.5 ? 'arranged' : 'scattered']] },
  focalO: { text: "Đĩa đỏ: tương phản mạnh nhất trong thiết kế. Khi được sắp xếp, nó trở thành tiêu điểm mà các hình khác dẫn tới.", facts: () => [["điểm nhấn bằng", "màu, kích thước và sự tách biệt"]] },
  frameU: { text: "Một tấm gồm hai mươi ô trong một lưới.", facts: () => [['grid', `${M.UNI.cols} × ${M.UNI.rows}`]] },
  tilesU: { text: "Như các ô trong lưới: lặp lại và canh hàng làm chúng thống nhất; các ô khác biệt (kích thước, góc xoay, độ sáng tối) thêm đa dạng.", facts: s => [['varied', `${M.uniK(uniU(s))} of ${M.UNI_N}`], ["đọc là", M.uniZone(M.uniK(uniU(s)))]] },
  scaleU: { text: "Một thang từ đơn điệu (tất cả giống nhau) đến hỗn loạn (tất cả khác nhau). Hầu hết thiết kế tốt nằm gần phía thống nhất, với sự đa dạng có kiểm soát.", facts: s => [['now', M.uniZone(M.uniK(uniU(s)))]] },
  symS: { text: "Cân bằng đối xứng (trang trọng): nửa trái phản chiếu nửa phải qua một trục đứng.", facts: () => [['feels', "vững, trang trọng, bình yên"]] },
  pairs: { text: "Các cặp đối xứng gương: mỗi hình có hình đôi cách trục cùng khoảng. Khi cùng chuyển động, chúng vẫn cân bằng.", facts: () => [['pairs', "3, cộng một hình nằm trên trục"]] },
  radialS: { text: "Cân bằng tỏa tròn: một đơn vị lặp quanh một tâm, xoay dần.", facts: () => [['repeats', `${M.RADIAL.n}`], ["giữa các lần lặp", `${M.RAD_STEP}°`]] },
  centre: { text: "Tâm của một thiết kế tỏa tròn: mọi lần lặp đều hướng về đó, nên nó trở thành tiêu điểm.", facts: () => [["điểm nhấn bằng", 'convergence']] },
  frameB: { text: "Mặt phẳng tranh. Đường giữa thẳng đứng của nó đóng vai trò điểm tựa: trọng lượng ở bên trái đường ấy làm thiết kế nghiêng trái.", facts: () => [['fulcrum', "đường giữa"]] },
  bigB: { text: "Khối xám lớn: một trọng lượng lớn, lặng, gần tâm.", facts: () => [['area', `${M.BAL_BIG}`], ['distance', `${M.BAL.bd}`], ['moment', `${M.BAL_ML}`]] },
  smallB: { text: "Hình vuông đỏ nhỏ: một trọng lượng nhỏ trượt ra xa cho đến khi cân bằng với khối kia.", facts: s => [['area', `${M.BAL_SMALL}`], ['distance', balDs(s).toFixed(1)], ['moment', M.balMR(balDs(s)).toFixed(1)]] },
  beamB: { text: "Đòn cân: trọng lượng thị giác × khoảng cách đến tâm ở mỗi bên. Nó nằm ngang khi hai bên bằng nhau (ở đây trọng lượng chỉ tính theo diện tích).", facts: s => [['left', `${M.BAL_ML}`], ['right', M.balMR(balDs(s)).toFixed(1)], ['beam', M.balSay(balDs(s))]] },
  frameE: { text: "Một vùng các chấm giống nhau trên mặt phẳng tranh.", facts: () => [['dots', `${M.EMPH.cols * M.EMPH.rows}`]] },
  fieldE: { text: "Vùng nền: các chấm giữ nguyên giống nhau, là phông để một chấm nổi lên.", facts: s => [["được làm lặng đi bởi", em(s).key === 'isolation' ? "chen sát nhau" : "giữ nguyên như cũ"]] },
  focalE: { text: "Tiêu điểm: chấm duy nhất được làm cho nổi trội.", facts: s => [["điểm nhấn bằng", em(s).name], ['how', em(s).how]] },
  leadsE: { text: "Các đường hội tụ: những đường thật hoặc ngầm cùng nhắm vào một chỗ dẫn mắt đến đó.", facts: () => [['lines', "4, từ các góc"]] },
  frameC: { text: "Hai hình cạnh nhau trên mặt phẳng tranh.", facts: () => [["loại được thể hiện", `${M.CONTRASTS.length}`]] },
  pairC: { text: "Cặp ô: tương phản là độ lớn của khác biệt giữa chúng.", facts: s => [["tương phản về", ct(s).name], ['low', ct(s).low], ['high', ct(s).high]] },
  frameP: { text: "Mặt phẳng tranh, được lấp đầy từng đơn vị.", facts: () => [['units', `${M.PAT_N}`]] },
  motifP: { text: "Mô-típ: đơn vị được lặp lại. Một chấm đặt lệch tâm trong ô vuông cho nó một hướng, nên một đơn vị bị xoay sẽ lộ ra.", facts: () => [['parts', "một ô vuông sáng, một chấm tối"]] },
  patternP: { text: "Họa tiết: mô-típ lặp theo một hệ thống hàng và cột dễ đoán.", facts: s => [['now', M.patSay(M.U(s, 'pattern'))]] },
  breakP: { text: "Chỗ phá vỡ: một đơn vị xoay 90° và được tô màu. Trên nền họa tiết đều, nó là tiêu điểm.", facts: () => [['at', `cột ${M.PAT.brk[0] + 1}, hàng ${M.PAT.brk[1] + 1}`]] },
  frameR: { text: "Ba hàng thanh trên mặt phẳng tranh.", facts: () => [["thanh mỗi hàng", `${M.RHY.n}`]] },
  regular: { text: "Nhịp điệu đều: một yếu tố ở một khoảng cách, lặp đi lặp lại.", facts: () => [['height', `${M.RHY.reg}`]] },
  alternating: { text: "Nhịp điệu xen kẽ: hai yếu tố thay phiên nhau theo thứ tự cố định.", facts: () => [['heights', `${M.RHY.alt[0]}, ${M.RHY.alt[1]}, ${M.RHY.alt[0]}, ${M.RHY.alt[1]} …`]] },
  progressive: { text: "Nhịp điệu tăng dần: mỗi lần lặp thay đổi cùng một bước, tạo ra một hướng.", facts: () => [['from', `${M.rhyH(2, 0)}`], ['to', `${M.rhyH(2, M.RHY.n - 1).toFixed(2)}`], ['step', `${M.RHY.dp}`]] },
  beatR: { text: "Nhịp phách: mắt bước từ thanh này sang thanh khác. Khoảng cách giữa các lần lặp là tốc độ của nhịp điệu.", facts: () => [["lượt mỗi vòng", `${M.BEATS}`]] },
  frameM: { text: "Một bố cục khổ đứng được thiết kế để dẫn ánh nhìn.", facts: () => [['format', `${M.MOVE.w} × ${M.MOVE.h}`]] },
  layoutM: { text: "Đường chéo dẫn vào từ phía dưới bên trái; hai hình phụ đưa mắt đi vòng rồi quay lại.", facts: () => [['diagonal', "sôi động, dẫn mắt vào"]] },
  focalM: { text: "Tiêu điểm: nơi con đường dừng lại, và quay trở về.", facts: () => [['visited', "hai lần mỗi vòng"]] },
  pathM: { text: "Con đường của mắt qua bố cục: điểm vào, tiêu điểm, các hình phụ, rồi trở lại tiêu điểm.", facts: s => [['now', `mắt ${M.STOPS[M.moveLeg(M.U(s, 'move')) + 1].say}`]] },
  figureP: { text: "Một hình có chiều cao cố định, tỉ lệ thay đổi theo kích thước đầu so với thân.", facts: s => [["đầu chiều cao", M.headsAt(M.U(s, 'scale')).toFixed(1)], ['adult', `about ${M.PROP.adult}`], ['toddler', `about ${M.PROP.child}`]] },
  headsP: { text: "Số đầu chiều cao đánh dấu dọc bên cạnh: dùng chiều cao đầu làm đơn vị để đo cả cơ thể.", facts: s => [['heads', M.headsAt(M.U(s, 'scale')).toFixed(1)]] },
  formatsS: { text: "Cùng một hình ảnh ở ba kích cỡ. Quy mô đổi cách người xem gặp tác phẩm: trong tay, đối diện trực tiếp, hay bao quanh khắp nơi.", facts: () => M.FORMATS.map(f => [f.name, `${f.h} × ${f.w} in`]) },
  viewerS: { text: "Người xem: chuẩn mà quy mô được đo so với.", facts: () => [['height', `${M.VIEWER} in`]] },
  stableF: { text: "Ổn định: một hình nhỏ, tối, khép kín trên nền sáng rộng. Nó luôn được đọc là hình.", facts: () => [['figure', "đĩa"], ['ground', "tấm nền"]] },
  reversF: { text: "Đảo ngược được: hai nửa có diện tích bằng nhau chung một đường biên. Mỗi nửa lần lượt được thấy là hình, nhưng không thể cả hai cùng lúc.", facts: s => [["hình lúc này", `nửa ${M.fgSide(M.U(s, 'fg'))}`]] },
  ambigF: { text: "Mơ hồ: một đĩa sáng trên nền tối và tối trên nền sáng, nên nó thuộc về cả hai và không thể phân định hình với nền.", facts: () => [['figure', 'unsettled']] },
  orderJ: { text: "Tác phẩm thứ nhất: một lưới hình vuông nghiêm ngặt.", facts: () => [['squares', `${M.JUX.n * M.JUX.n}`]] },
  chaosJ: { text: "Tác phẩm thứ hai: cũng những hình vuông ấy, đang đổ nhào. Cạnh lưới, nó đọc như sự hỗn loạn.", facts: s => [['scattered', `${Math.round(100 * M.juxW(M.U(s, 'juxt')))}%`]] },
  lineJ: { text: "Đường kết nối: một yếu tố xuyên suốt cả hai tác phẩm, nên chúng đọc như một cặp hay một loạt.", facts: () => [["kết nối bằng", "một nét và màu chung"]] },
  frameH: { text: "Một trang chứa chín khối.", facts: () => [['blocks', `${M.BLOCKS.length}`]] },
  blocksH: { text: "Các khối, được xếp thành tầng theo kích thước, độ sáng tối và vị trí.", facts: s => { const l = M.hierLevel(M.U(s, 'hier')); return l < 0 ? [['levels', `${M.LEVELS.length}`]] : [['reading', `tầng ${l + 1}: ${M.LEVELS[l].name}`], ['because', M.LEVELS[l].by]]; } },
  frameG: { text: "Một vùng các chấm giống hệt nhau, cách đều.", facts: () => [['dots', `${M.GRP.n * M.GRP.n}`]] },
  dotsG: { text: "Các chấm. Kéo lại gần nhau theo từng đôi cột, chúng thành nhóm nhờ gần nhau.", facts: s => [["nhóm theo", M.grpPhase(M.U(s, 'group'))]] },
  redG: { text: "Chấm đỏ ở cách một hàng: giống nhau về màu, chúng thành nhóm nhờ giống nhau.", facts: () => [["hàng đỏ", `${M.GRP.n / 2} of ${M.GRP.n}`]] },
  dashesC: { text: "Khép kín: một vòng các nét ngắn mà mắt tự hoàn thiện. Đường mờ là phần mắt tự bổ sung.", facts: s => [['dashes', `${M.CLO.n}`], ['covered', `${Math.round(100 * M.cloCover(M.U(s, 'closure')))}%`]] },
  curveC: { text: "Liên tục: một đường mượt mà mắt đi theo xuyên qua hình che mất một phần của nó.", facts: () => [["được thấy là", "một đường"]] },
  blockC: { text: "Hình che phủ. Dù nó trượt đến đâu, đường phía sau vẫn đọc là liên tục.", facts: () => [['hides', "một phần của đường"]] },
  worksD: { text: "Mười lăm hình ảnh, mỗi thanh là kỹ năng người chấm thấy trong đó (giả định). Xám: sơ đẳng hoặc trung bình. Xanh: tốt. Đỏ: nâng cao.", facts: s => [4, 3, 2, 1].map(l => [M.SKILL[l], `${M.count(lvl(s, 'rowd').levels, l)}`]) },
  rulesD: { text: "Quy tắc quyết định của hàng D: ba câu hỏi theo thứ tự, dừng ở câu trả lời “không” đầu tiên.", facts: s => [['portfolio', lvl(s, 'rowd').key], ['score', `${M.rowD(lvl(s, 'rowd').levels)} trên 3`]] },
  scoreD: { text: "Nơi các câu hỏi dừng lại, và điểm số chúng cho.", facts: s => [['score', `${M.rowD(lvl(s, 'rowd').levels)}`]] },
};
