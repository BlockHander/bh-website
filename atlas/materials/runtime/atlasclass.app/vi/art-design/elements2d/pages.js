// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const K = k => M.KEYS.find(x => x.key === k);
const rng = k => { const [a, b] = M.rangeOf(M.KEYS.findIndex(x => x.key === k)); return `${a}–${b}`; };

export const PAGES = [
  {
    kicker: "Chương 1", title: "Các yếu tố của thiết kế 2-D", sub: "những thành phần mà mọi tác phẩm phẳng đều được tạo nên từ đó",
    body: `
      <p class="lede">Một tác phẩm 2-D tồn tại trên một bề mặt phẳng: một tờ giấy, một tấm vải, một bản in, một màn hình, một bức ảnh, một trang dàn. Mọi thứ trong đó được xây từ một danh sách ngắn các thành phần, gọi là các <b>yếu tố</b>.</p>
      <p>Hình dựng vài yếu tố đầu tiên từ con số không. Một <b>điểm</b> đánh dấu một vị trí. Di chuyển nó, nó để lại một <b>nét</b>. Khép lại, nét bao ra một <b>hình</b>. Được tô đầy, hình nhận một <b>độ đậm nhạt</b>, một mức sáng hay tối (ở đây là bậc ${M.INTRO.valueStep} trên thang ${M.STEPS} bậc). Các yếu tố khác cũng tiếp nối theo cách ấy: mặt phẳng và lớp, khối ngụ ý, kết cấu, không gian, độ mờ đục và độ trong suốt, và thời gian.</p>
      <p>Hồ sơ AP 2-D Art and Design không có bài thi viết. Giám khảo chấm các hình ảnh của bạn, và một điều họ tìm trong mỗi hình là <b>minh chứng thị giác về kỹ năng 2-D</b>: các yếu tố và nguyên lý được vận dụng có kiểm soát và có chủ ý. Chương này nói về các yếu tố; Chương 2 là các nguyên lý sắp xếp chúng, và màu sắc có một chương riêng.</p>
      <p>Mục tiêu của chương là một vốn từ dùng được: nhìn thấy từng yếu tố trong một tác phẩm, gọi tên nó chính xác và nói nó làm gì ở đó, cũng chính là điều các bài viết của bạn và các buổi phê bình của thầy cô sẽ đòi hỏi.</p>`,
    cam: { target: [ST.intro, 3.4, 0], az: -6, el: 8, dist: 34 }, lit: 'line0', look: {}, scene: 'intro',
    fig: "Điểm, nét, hình, độ đậm nhạt",
  },
  {
    kicker: '1.1', title: "Điều giám khảo chấm", sub: "các kỹ năng 2-D: yếu tố, nguyên lý và bốn mức",
    body: `
      <p class="lede">College Board định nghĩa kỹ năng 2-D là “the application of two-dimensional elements and principles.” Danh sách của họ là vốn từ của cả khóa học.</p>
      <ul>
        <li><b>Yếu tố</b> (${M.ELEMENTS.length}): ${M.ELEMENTS.map(e => e.name).join(', ')}.</li>
        <li><b>Nguyên lý</b> (${M.PRINCIPLES.length}): thống nhất, đa dạng, nhịp điệu, chuyển động, tỉ lệ, kích thước, cân bằng, nhấn mạnh, tương phản, lặp lại, quan hệ hình/nền, kết nối, đặt cạnh nhau, thứ bậc.</li>
      </ul>
      <p>Yếu tố là các thành phần; nguyên lý là cách các thành phần được sắp xếp. Một đường chéo là một yếu tố; chuyển động mà nó gửi qua trang giấy là một nguyên lý đang hoạt động.</p>
      <p>Cả hai phần của hồ sơ đều chấm các kỹ năng này. Trong Sustained Investigation (${pc(M.PORTFOLIO.si)} điểm, ${M.PORTFOLIO.siImages} hình ảnh) chúng là hàng D của thang chấm, chấm từ 1 đến 3; trong Selected Works (${pc(M.PORTFOLIO.sw)}, ${M.PORTFOLIO.swWorks} tác phẩm) chúng là tiêu chí B của một điểm tổng thể từ 1 đến 5. Thang chấm mô tả kỹ năng bằng bốn từ, và danh sách thuật ngữ của nó định nghĩa từng từ:</p>
      ${tbl(['level', 'means'], M.LEVELS.map(l => [l.name, l.means]))}
      <p>Quy tắc quyết định của hàng D: nếu không tác phẩm nào thể hiện kỹ năng tốt (thành thạo) thì được 1 điểm; nếu một số tác phẩm thể hiện kỹ năng tốt nhưng không tác phẩm nào nâng cao thì được 2 điểm; nếu một số tác phẩm thể hiện kỹ năng nâng cao thì chỉ được 3 điểm khi các tác phẩm trong cả phần thể hiện một phạm vi kỹ năng từ tốt đến nâng cao, còn không thì được 2. Kỹ năng được đánh giá chỉ từ hình ảnh: giám khảo tìm minh chứng thị giác, nên nó phải nhìn thấy được trong tác phẩm, không chỉ được mô tả.</p>`,
    cam: { target: [ST.vocab + 3.2, 3.6, 0], az: -4, el: 6, dist: 62 }, lit: 'now', look: {}, scene: 'vocab',
    fig: "Vốn từ của kỹ năng 2-D",
  },
  {
    kicker: '1.2', title: "Điểm", sub: "một vị trí; một hàng điểm; các điểm dồn lại thành mảng sắc",
    body: `
      <p class="lede">Một <b>điểm</b> là yếu tố đơn giản nhất: một vị trí duy nhất trên mặt phẳng tranh, thường được làm hiện ra thành một chấm hay dấu nhỏ.</p>
      <p>Đứng riêng, một điểm là một tiêu điểm. Vị trí của nó rất quan trọng: gần giữa khổ tranh thì tạo cảm giác ổn định; gần mép hay góc thì kéo mắt về đó và tạo căng thẳng với mép. Điểm đỏ trong hình lang thang trong khung của nó để cho thấy rằng vị trí, không phải kích thước, mới là điều làm nên một điểm.</p>
      <p>Các điểm cũng làm việc theo nhóm:</p>
      <ul>
        <li><b>Các điểm trong một hàng</b> gợi ra một nét. ${M.ROW_N} điểm ở khung giữa không hề chạm nhau, vậy mà mắt nối chúng thành một đường cong. Đó là một nét ngụ ý (trang 1.3).</li>
        <li><b>Các điểm dồn lại</b> tạo ra mảng sắc. Trong kỹ thuật <b>chấm li ti</b> (stippling), độ đậm nhạt đến từ mật độ các chấm: càng sát nhau, vùng càng đọc là tối. Khung bên phải được lấp bằng ${M.STIP.n} chấm, thưa ở bên trái và dày ở bên phải, và một dải chuyển từ sáng sang tối hiện ra mà không có một dấu xám nào.</li>
      </ul>
      <p>Ý tưởng này chạy xuyên qua in ấn và màn hình. Một bản in bán sắc dựng hình ảnh từ các chấm có kích thước khác nhau, và một hình ảnh kỹ thuật số là một lưới điểm ảnh, mỗi điểm ảnh là một điểm có một độ đậm nhạt. Nhìn từ đủ xa, các điểm thôi là điểm và trở thành diện tích, độ đậm nhạt và kết cấu.</p>`,
    cam: { target: [ST.point, 3.0, 0], az: -4, el: 6, dist: 46 }, lit: 'stipple', look: {}, scene: 'point',
    fig: "Một điểm, một hàng, một mảng sắc",
  },
  {
    kicker: '1.3', title: "Đường thẳng", sub: "nét thực, ngụ ý, viền và phác thảo nhanh",
    body: `
      <p class="lede">Một <b>nét</b> (line) là một điểm đang chuyển động: một đường đi có độ dài và hướng, dài hơn nhiều so với bề rộng. Nét mô tả các mép, dẫn mắt và mang cảm xúc.</p>
      <ul>
        <li>Một <b>nét thực</b> có mặt thật sự: một dấu liên tục của bút chì, mực, sợi chỉ, một nét vector, mép của một đường cắt.</li>
        <li>Một <b>nét ngụ ý</b> không được vẽ ra mà được đọc ra. Các nét đứt có chỗ hở, một hàng điểm, các mép của những hình riêng rẽ thẳng hàng, hay hướng nhìn của một nhân vật hoặc bàn tay chỉ: mắt nối các chỗ hở và vẫn đi theo đường đó. Trong hình, các nét đứt hiện ra, rồi nét mà mắt hoàn thành hiện dần lên.</li>
        <li>Một <b>nét viền</b> (contour) đi theo các mép của một khối, ngoài lẫn trong, chậm rãi và chính xác. Nét viền mù được vẽ mà không nhìn tờ giấy; các nét viền cắt ngang chạy qua một bề mặt để mô tả độ cong của nó.</li>
        <li>Một <b>nét phác thảo nhanh</b> (gesture) thì nhanh và phóng khoáng. Nó bắt lấy chuyển động, trọng lượng và tư thế hơn là các mép chính xác, thường trong vài giây.</li>
      </ul>
      <p>Các loại có thể chồng lấn: một nét thực cũng có thể là một nét viền. Với hồ sơ, điều được tính là sự kiểm soát: các nét được chọn vì điều chúng làm, và làm điều đó nhất quán trong các tác phẩm.</p>`,
    cam: { target: [ST.lines, 3.0, 0], az: -4, el: 6, dist: 52 }, lit: 'implied', look: {}, scene: 'lines',
    fig: "Bốn loại nét",
  },
  {
    kicker: '1.3', title: "Độ đậm của nét, chất lượng nét và hướng", sub: "dày và mảnh, mượt và răng cưa, ngang và chéo",
    body: `
      <p class="lede">Hai nét đi cùng một đường có thể nói những điều khác nhau. Độ đậm, chất lượng và hướng của chúng mang sự khác biệt đó.</p>
      <p><b>Độ đậm của nét</b> (line weight) là mức dày và đậm của một nét. Với bút chì, cọ hay bút cảm ứng lực ấn, nó đi theo lực ấn: trong hình, bút ấn nhẹ ở hai đầu và ấn hết ở giữa, và nét bút phình ra từ nửa bề rộng ${M.W.min} đến ${M.W.max} (đơn vị của hình). Độ đậm thay đổi có thể gợi ánh sáng và bóng đổ (mảnh hơn nơi ánh sáng chạm mép, đậm hơn ở phía bóng và nơi các khối chồng lên nhau) và có thể đẩy các nét lên trước hay ra sau.</p>
      <p><b>Chất lượng nét</b> (line quality) là tính cách của một nét: mượt hay răng cưa, liền hay đứt đoạn, tự tin hay do dự, máy móc hay vẽ tay. Một nét răng cưa được đọc là căng thẳng, một nét mượt là êm dịu.</p>
      <p><b>Hướng</b> mang một cảm giác riêng:</p>
      ${tbl(['direction', "thường được đọc là"], Object.entries(M.DIR))}
      <p>Nét đỏ trong hình xoay nửa vòng: ngang, qua các đường chéo, thẳng đứng, rồi quay lại. Đường chéo là lý do một bố cục có các dạng hình nghiêng lại tạo cảm giác năng động; Chương 2 tiếp nối điều này dưới tên chuyển động.</p>`,
    cam: { target: [ST.weight, 2.4, 0], az: -4, el: 6, dist: 48 }, lit: 'stroke', look: {}, scene: 'weight',
    fig: "Từ lực ấn thành độ đậm",
  },
  {
    kicker: '1.4', title: "Hình", sub: "hình học và hữu cơ",
    body: `
      <p class="lede">Một <b>hình</b> (shape) là một vùng phẳng khép kín: nó có chiều cao và chiều rộng nhưng không có chiều sâu. Một nét có thể bao quanh nó, hoặc một sự thay đổi độ đậm nhạt, màu sắc hay kết cấu cũng có thể.</p>
      <ul>
        <li><b>Hình hình học</b> đều đặn và đo được: hình tròn, hình vuông, hình tam giác, hình chữ nhật. Chúng được đọc là do con người làm ra, có trật tự và chính xác, và có mặt khắp nơi trong logo, biển hiệu và kiến trúc.</li>
        <li><b>Hình hữu cơ</b> không đều và uốn lượn tự do, như lá, mây, vũng nước hay cơ thể. Chúng được đọc là tự nhiên, mềm mại hoặc sống động.</li>
      </ul>
      <p>Hình làm mềm một hình vuông thành một đường viền tự do rồi trở lại. Không gì thay đổi ngoài đường viền, vậy mà tính cách của hình thay đổi hoàn toàn. Hình cũng có thể là <b>trừu tượng</b> (đơn giản hóa từ một thứ có thật) hoặc <b>phi hình thể</b> (không dựa trên thứ gì nhìn thấy).</p>
      <p>Đối lập hai loại trong một tác phẩm là một chiến lược phổ biến: một khung hình học sắc nét bao quanh các dạng hữu cơ, hoặc một hình hữu cơ trong một lưới các hình chữ nhật, nơi cái khác biệt trở thành tiêu điểm.</p>`,
    cam: { target: [ST.shape, 3.2, 0], az: -4, el: 6, dist: 44 }, lit: 'morph', look: {}, scene: 'shape',
    fig: "Từ hình học đến hữu cơ",
  },
  {
    kicker: '1.4', title: "Hình dương và hình âm", sub: "hình, và hình xung quanh nó",
    body: `
      <p class="lede">Mỗi hình bên trong một khổ tranh tạo ra hai hình: <b>hình dương</b> (nhân vật, vật thể) và <b>hình âm</b> (vùng xung quanh nó, ra đến các mép).</p>
      <p>Trong hình, hình dương màu đỏ nhấc ra khỏi khổ tranh của nó. Phần còn lại, màu xanh lam, không phải là trống rỗng: nó là một hình có mép riêng, và mép đó chính xác là mép của hình dương. Hai hình luôn dùng chung đường biên, nên đổi cái này là đổi cái kia.</p>
      <p>Những nhà thiết kế giỏi tạo hình các vùng âm một cách có chủ ý. Để một dạng hình chạm hoặc bị cắt ở mép khổ tranh và không gian âm tách thành các hình riêng; để lề quá đều thì không gian âm trở nên buồn tẻ. Một cách kiểm tra hữu ích khi chỉnh sửa: nheo mắt, hoặc lật ngược tác phẩm, và chỉ nhìn các hình âm. Chúng đa dạng và thú vị, hay chỉ là phần thừa?</p>
      <p>Khi hình dương và hình âm cân bằng đều đến mức cái nào cũng đọc được như nhân vật, kết quả là một quan hệ hình/nền mơ hồ, một trong các nguyên lý ở Chương 2.</p>`,
    cam: { target: [ST.posneg + 2.4, 3.4, 0], az: -14, el: 10, dist: 40 }, lit: 'negative', look: {}, scene: 'posneg',
    fig: "Hình dương nhấc ra khỏi hình âm",
  },
  {
    kicker: '1.5', title: "Mặt phẳng và lớp", sub: "những bề mặt phẳng, xếp chồng",
    body: `
      <p class="lede">Một <b>mặt phẳng</b> (plane) là một bề mặt phẳng. Mặt phẳng quan trọng nhất là <b>mặt phẳng tranh</b>, chính bề mặt của tác phẩm; mọi mặt phẳng khác trong một tác phẩm 2-D đều được thể hiện trên nó hoặc được xây lên trên nó.</p>
      <p>Một <b>lớp</b> (layer) là một mặt phẳng nằm trên một mặt phẳng khác. Tác phẩm 2-D đầy những lớp:</p>
      <ul>
        <li><b>Cắt dán</b>: giấy và ảnh dán chồng lên nhau.</li>
        <li><b>Lớp kỹ thuật số</b>: hình ảnh, chữ và các chỉnh sửa xếp chồng trong phần mềm chỉnh sửa, mỗi lớp thay đổi được mà không động đến các lớp còn lại.</li>
        <li><b>Tranh in</b>: một màu hay một khuôn in chồng lên màu khác.</li>
        <li><b>Sơn</b>: các lớp sơn mỏng trong suốt và nước loãng phủ lên lớp nền.</li>
      </ul>
      <p>Hình kéo rời ${M.LAYERS.length} mặt phẳng ra, rồi ép chúng phẳng lại. Thứ tự quyết định điều gì hiện ra: mặt phẳng trước che mọi thứ nằm dưới nó, và một lỗ cắt ở mặt phẳng giữa cho mặt phẳng sau lộ ra. Khi ép phẳng, chồng lớp là một bức tranh, nhưng thứ tự của nó vẫn được đọc là gần và xa.</p>
      <p>Sustained Investigation của bạn có thể cho thấy quá trình theo cách này: một hình ảnh của tác phẩm trước và sau khi thêm một lớp là minh chứng thị giác của thực hành và chỉnh sửa.</p>`,
    cam: { target: [ST.layers, 3.2, 1.6], az: -38, el: 14, dist: 38 }, lit: 'middle', look: {}, scene: 'layers',
    fig: "Ba mặt phẳng, kéo rời ra",
  },
  {
    kicker: '1.6', title: "Khối", sub: "thể tích được ngụ ý trên bề mặt phẳng",
    body: `
      <p class="lede">Một <b>khối</b> (form) có ba chiều: cao, rộng và sâu. Một tác phẩm 2-D không thể có chiều sâu thật, nên nó <b>ngụ ý</b> khối, chủ yếu bằng độ đậm nhạt.</p>
      <p>Hình đặt một hình tròn phẳng (một hình) cạnh chính hình tròn ấy được tạo khối bằng sáu độ đậm nhạt. Hình thứ hai được đọc là một quả cầu, nhưng nó phẳng như hình thứ nhất: hãy kéo hình để xoay nó và xem.</p>
      ${tbl(['part', 'step', "nơi nó rơi xuống"], [
        ['highlight', M.SPHERE.highlight, "điểm sáng nhất, hướng về phía ánh sáng"],
        ['light', M.SPHERE.light, "mặt quay về phía ánh sáng"],
        ['halftone', M.SPHERE.halftone, "nơi bề mặt quay đi"],
        ['core shadow', M.SPHERE['core shadow'], "dải tối nhất trên khối, nơi nó quay đi xa"],
        ['reflected light', M.SPHERE['reflected light'], "ánh sáng dội lại từ mặt đất, ở mép bóng"],
        ['cast shadow', M.SPHERE['cast shadow'], "trên mặt đất, xa phía ánh sáng"],
      ])}
      <p>Các bậc nằm trên thang độ đậm nhạt từ 1 đến ${M.STEPS} (trang 1.7), được chọn cho hình này. Hai lỗi thường gặp: làm ánh sáng phản chiếu sáng bằng mặt được chiếu sáng (nó thuộc về phần bóng: ở đây là bậc ${M.SPHERE['reflected light']}, sáng hơn bóng lõi ở bậc ${M.SPHERE['core shadow']} nhưng tối hơn nhiều so với bậc ${M.SPHERE.light} của vùng sáng), và vẽ một đường viền tối bao quanh toàn bộ, làm khối dẹt lại thành một hình.</p>
      <p>Khi ánh sáng đổi hướng, mọi độ đậm nhạt di chuyển theo: điểm sáng nhất về phía ánh sáng, bóng đổ ra xa. Ánh sáng nhất quán trong cả tác phẩm là minh chứng thị giác của kỹ năng.</p>`,
    cam: { target: [ST.form, 3.2, 0], az: -4, el: 6, dist: 40 }, lit: 'sphere', look: {}, scene: 'form',
    fig: "Hình tròn thành quả cầu",
  },
  {
    kicker: '1.7', title: "Độ đậm nhạt và tương phản độ đậm nhạt", sub: "thang độ đậm nhạt; tương phản làm mọi thứ nhìn thấy được",
    body: `
      <p class="lede"><b>Độ đậm nhạt</b> (value) là mức sáng hay tối của một thứ, từ trắng đến đen. Mỗi màu cũng có một độ đậm nhạt (Chương 3), vì thế một bức ảnh chuyển sang thang xám vẫn đọc được.</p>
      <p>Một <b>thang độ đậm nhạt</b> chia dải này thành các bậc đều nhau. Thang của hình có ${M.STEPS} bậc: bậc 1 là trắng, bậc ${M.STEPS} là đen, bậc ${(M.STEPS + 1) / 2} là xám giữa. Tự tay làm một thang, với mỗi bậc trông cách đều bậc kế, là một bài tập chuẩn về kiểm soát.</p>
      <p><b>Tương phản độ đậm nhạt</b> là sự chênh lệch giữa các độ đậm nhạt liền kề. Hình cố định một hình vuông ở bậc ${M.CONTRAST.fig} và quét nền bên dưới nó từ 1 đến ${M.STEPS}. Ở hai đầu thang, hình vuông rõ nhất, với ${M.CONTRAST.fig - 1} bậc tương phản; khi nền gần bậc ${M.CONTRAST.fig}, mép mờ đi, và khi hai bên bằng nhau thì hình vuông biến mất.</p>
      <ul>
        <li><b>Tương phản cao</b> (các độ đậm nhạt cách xa nhau) làm mép sắc nét và thu hút mắt: độ tương phản mạnh nhất trong một tác phẩm thường là tiêu điểm của nó.</li>
        <li><b>Tương phản thấp</b> (các độ đậm nhạt gần nhau) làm mép mềm, lặng và có không khí, và cho các hình hòa vào nhau.</li>
      </ul>
      <p>Một cách kiểm tra nhanh cho mọi tác phẩm: chụp nó ở thang xám. Nếu các phần quan trọng không nổi lên, thì các độ đậm nhạt quá gần nhau, bất kể màu sắc là gì.</p>`,
    cam: { target: [ST.value, 3.6, 0], az: -4, el: 6, dist: 42 }, lit: 'ground', look: {}, scene: 'value',
    fig: "Một hình, một nền quét qua",
  },
  {
    kicker: '1.7', title: "Tông sáng, tông tối, sáng–tối tương phản mạnh", sub: "dải độ đậm nhạt mà một tác phẩm dùng",
    body: `
      <p class="lede"><b>Tông</b> (key) của một tác phẩm là phần của thang độ đậm nhạt mà nó nằm trong. Cùng một chủ thể ở tông khác nhau cho cảm giác khác nhau.</p>
      <ul>
        <li><b>Tông sáng</b> (high key): chủ yếu là các độ đậm nhạt sáng. Trong hình, chỉ các bậc ${rng('high')}. Nó được đọc là thoáng, sáng, mềm hoặc êm dịu.</li>
        <li><b>Tông tối</b> (low key): chủ yếu là các độ đậm nhạt tối, ở đây là các bậc ${rng('low')}. Nó được đọc là trầm, bí ẩn hoặc thân mật.</li>
        <li><b>Chiaroscuro</b> (tiếng Ý nghĩa là “sáng–tối”): sự tương phản mạnh giữa ánh sáng và bóng đổ tạo khối một cách kịch tính, ở đây là cả dải, các bậc ${rng('chiaro')}, với ánh sáng rơi từ bậc ${K('chiaro').tones.light} đến ${K('chiaro').tones['core shadow']} trên khối và một nền tối. Dạng cực đoan nhất của nó, chủ yếu là bóng tối với vài vùng được chiếu sáng, gọi là tenebrism, gắn với Caravaggio.</li>
      </ul>
      <p>Hình giữ nguyên cách sắp xếp của quả cầu và chỉ đổi các độ đậm nhạt của nó; dấu ngoặc đỏ đánh dấu các bậc mà mỗi tông dùng.</p>
      <p>Chọn một tông là một quyết định về cảm xúc, và nó có thể là một phần của cuộc tìm tòi: một học sinh nghiên cứu về trí nhớ có thể giữ cả một loạt tranh ở tông sáng và nhạt nhòa, rồi chuyển sang tông tối cho những ký ức khó đối diện hơn. Viết ra lựa chọn đó là minh chứng rằng kỹ năng phục vụ ý tưởng.</p>`,
    cam: { target: [ST.key, 3.0, 0], az: -4, el: 6, dist: 38 }, lit: 'bracket', look: {}, scene: 'key',
    fig: "Một quả cầu, ba tông",
  },
  {
    kicker: '1.8', title: "Kết cấu", sub: "thật, mô phỏng và tự tạo",
    body: `
      <p class="lede"><b>Kết cấu</b> (texture) là chất lượng của một bề mặt: thô, nhẵn, mềm, sần, trơn. Trong tác phẩm 2-D nó có ba loại.</p>
      ${tbl(['kind', "nó là gì", 'examples'], [
        ['actual', "thật sự có mặt: có thể sờ thấy", "sơn dày (impasto), cắt dán, cát trộn trong sơn, thêu, giấy dập nổi"],
        ['simulated', "được vẽ hoặc chụp để trông giống một bề mặt thật", "vân gỗ vẽ bằng bút chì, bộ lông vẽ bằng sơn, ảnh chụp gỉ sét"],
        ['invented', "một mẫu hoa văn các dấu không bắt chước bề mặt thật nào", "nét gạch chéo, các ký hiệu lặp lại, một họa tiết kỹ thuật số"],
      ])}
      <p>Hình cho một đầu ngón tay lướt qua cả ba bảng. Trên kết cấu thật, nó nhô lên hạ xuống theo các gờ; trên hai bảng kia, nó giữ nguyên độ cao, vì chúng phẳng. Kết cấu mô phỏng và tự tạo là <b>thị giác</b>: nhìn thấy, không sờ được.</p>
      <p>Trong hồ sơ, giám khảo chỉ thấy một hình ảnh kỹ thuật số, nên kết cấu thật phải được chụp sao cho thấy được: ánh sáng chiếu thấp ngang qua bề mặt làm các phần nhô lên nổi bật, và một hình chi tiết có thể cho thấy nó ở cự ly gần. Kết cấu cũng thay đổi độ đậm nhạt: một vùng thô bắt những bóng nhỏ và được đọc là tối hơn một vùng nhẵn cùng chất liệu.</p>`,
    cam: { target: [ST.texture, 2.6, 0], az: -8, el: 26, dist: 46 }, lit: 'tactual', look: {}, scene: 'texture',
    fig: "Sờ thấy và nhìn thấy",
  },
  {
    kicker: '1.9', title: "Không gian", sub: "dương và âm; nông và sâu; chiều sâu ngụ ý",
    body: `
<p class="lede"><b>Không gian</b> là vùng xung quanh, giữa và bên trong các vật. Trong tác phẩm 2-D, nó có hai nghĩa: không gian phẳng của bề mặt và ảo giác về chiều sâu.</p>
<p><b>Không gian dương và không gian âm</b> hoạt động giống như hình dương và hình âm (trang 1.4): vùng các vật chiếm chỗ và vùng xung quanh chúng. Không gian âm rộng rãi có thể làm chủ thể nổi bật; không gian chật chội có thể gây cảm giác rối hoặc căng thẳng.</p>
<p><b>Không gian nông và không gian sâu.</b> Trong không gian nông, mọi thứ nằm sát mặt phẳng tranh, như những hình dán trên tường; trong không gian sâu, bức tranh như mở ra phía sau giống một ô cửa sổ. Hình minh họa chuyển ba hình giữa hai trạng thái này. Phẳng: một cỡ, một đường nền, một độ đậm nhạt. Sâu: các hình dùng bốn dấu hiệu chiều sâu:</p>
<ul>
<li><b>Chồng lấp</b>: hình che một hình khác được hiểu là ở phía trước.</li>
<li><b>Kích thước</b>: cùng một vật vẽ nhỏ hơn được hiểu là ở xa hơn.</li>
<li><b>Vị trí</b>: nằm cao hơn trên mặt phẳng tranh (gần đường chân trời hơn) được hiểu là ở xa hơn.</li>
<li><b>Sắc độ và chi tiết</b>: vật ở xa thì sáng hơn, ít tương phản hơn và ít chi tiết hơn (phối cảnh không khí).</li>
</ul>
<p>Không dấu hiệu nào trong số này là chiều sâu thật; không gian chỉ được <b>gợi ra</b>. Phối cảnh tuyến tính, dấu hiệu mạnh nhất, có các trang riêng ở Chương 4.</p>`,
    cam: { target: [ST.space, 3.2, 0], az: -4, el: 6, dist: 38 }, lit: 'snear', look: {}, scene: 'space',
    fig: "Từ nông đến sâu",
  },
  {
    kicker: '1.10', title: "Độ đục và độ trong suốt", sub: "mặt phẳng che gì và để lọt qua những gì",
    body: `
<p class="lede"><b>Độ đục</b> là mức một mặt phẳng che những gì phía sau nó; <b>độ trong suốt</b> là mức nó để lọt qua. Đây là cùng một thang nhìn từ hai đầu: đục 100% thì hoàn toàn không trong suốt.</p>
<p>Hình minh họa đổi mặt phẳng đỏ từ độ đục ${pc(M.OP.max)} đến ${pc(M.OP.min)} rồi ngược lại. Khi đục, nó chỉ che mặt phẳng xanh, và ta thấy hai hình, một hình ở phía trước. Khi trong suốt, phần chồng lên hiện ra như một <b>hình thứ ba</b> có sắc độ và màu riêng, còn hai mặt phẳng như xuyên qua nhau.</p>
<p>Các lớp trong suốt còn cộng dồn. Ở bên phải, mỗi tấm phim màu giống nhau để lọt qua ${pc(1 - M.FILM.a)} những gì phía sau. Một tấm làm giấy tối đi ${pc(M.cover(1))}; nơi hai tấm chồng nhau là ${pc(M.cover(2))} (không phải ${pc(2 * M.FILM.a)}); nơi ba tấm chồng nhau là ${pc(M.cover(3))}. Mỗi tấm cho qua ${pc(1 - M.FILM.a)} lượng ánh sáng đến nó, nên ánh sáng còn lại là ${(1 - M.FILM.a).toFixed(1)} × ${(1 - M.FILM.a).toFixed(1)} × … và độ tối đi bằng 1 trừ giá trị đó.</p>
<p>Trong thực hành: lớp màu nước mỏng, giấy can và giấy lụa, độ mờ của lớp trong phần mềm số, phơi sáng kép trong nhiếp ảnh, mực trên tấm acetate. Các mặt phẳng trong suốt chồng nhau là cách cho thấy hai thứ cùng lúc, hoặc một thứ qua một thứ khác, thường hợp với ý tưởng về ký ức, bản sắc hay thời gian.</p>`,
    cam: { target: [ST.trans, 3.2, 0], az: -4, el: 6, dist: 42 }, lit: 'frontop', look: {}, scene: 'trans',
    fig: "Từ đục đến trong suốt",
  },
  {
    kicker: '1.11', title: "Thời gian", sub: "chuỗi hình, chuyển động hàm ý, loạt tác phẩm",
    body: `
<p class="lede">Một hình ảnh tĩnh là một khoảnh khắc, nhưng tác phẩm 2-D vẫn có thể thể hiện <b>thời gian</b>: sự thay đổi, thứ tự và chuyển động.</p>
<ul>
<li><b>Chuỗi hình</b>: các khung riêng được đọc theo thứ tự, như trong truyện tranh, kịch bản phân cảnh và chuỗi ảnh. Thời gian trôi qua trong khoảng trống giữa các khung. Trong hình minh họa, mắt đọc ${M.FRAMES} khung từ trái sang phải, và một quả bóng bay lên rồi rơi xuống qua các khung. Những bức ảnh con ngựa phi nước đại của Eadweard Muybridge (${M.MUYBRIDGE}) tách một chuyển động thành một chuỗi hình.</li>
<li><b>Chuyển động hàm ý</b>: một khung gợi ra sự chuyển động bằng hình lặp lại và mờ dần (${M.GHOSTS} bóng mờ phía sau quả bóng), nhòe, nét tốc độ, đường chéo hoặc một dáng người bắt gặp giữa bước đi. Bức <i>Nude Descending a Staircase, No. 2</i> (${M.DUCHAMP}) của Marcel Duchamp chồng nhiều vị trí của cùng một dáng người.</li>
<li><b>Loạt tác phẩm</b>: nhiều tác phẩm làm ra để xem cùng nhau, mỗi tác phẩm là một biến thể, để sự thay đổi giữa chúng trở thành một phần ý nghĩa. Claude Monet vẽ loạt tranh những đống rơm dưới ánh sáng và mùa thay đổi (1890–91).</li>
</ul>
<p>Thời gian cũng được xây vào hồ sơ. Ảnh tĩnh lấy từ video và hoạt hình được chấp nhận, và một Sustained Investigation tự nó là một chuỗi theo thời gian: ${M.PORTFOLIO.siImages} hình ảnh cho thấy một cuộc tìm tòi phát triển ra sao qua thực hành, thử nghiệm và chỉnh sửa. Thứ tự bạn trình bày kể câu chuyện đó.</p>`,
    cam: { target: [ST.time, 3.0, 0], az: -4, el: 6, dist: 44 }, lit: 'playhead', look: {}, scene: 'time',
    fig: "Một chuỗi hình và một khung",
  },
];

const tones = s => { const c = M.cycle(s, 'key', M.KEYS.length); return M.KEYS[c.k]; };
export const PLATES = {
  point0: { text: "Một điểm: một vị trí trên mặt phẳng tranh. Khi di chuyển, nó vẽ ra một đường.", facts: () => [['dimensions', "không có: chỉ là một vị trí"]] },
  line0: { text: "Đường mà điểm chuyển động để lại. Khi khép kín, nó giới hạn một hình.", facts: s => [['now', M.introStage(M.U(s, 'intro'))]] },
  shape0: { text: "Hình mà đường khép kín giới hạn, sau đó được tô một sắc độ.", facts: () => [['value', `bước ${M.INTRO.valueStep} / ${M.STEPS}`]] },
  elements: { text: "Mười ba yếu tố trong kỹ năng 2-D của CED: các thành phần tạo nên một tác phẩm 2-D.", facts: () => [['count', `${M.ELEMENTS.length}`], ['color', "chương riêng, Chương 3"]] },
  principles: { text: "Các nguyên lý: cách sắp xếp các yếu tố. Chương 2.", facts: () => [['count', `${M.PRINCIPLES.length}`]] },
  now: { text: "Từng yếu tố một, và nó là gì.", facts: s => { const e = M.ELEMENTS[M.cycle(s, 'vocab', M.ELEMENTS.length).k]; return [[e.name, e.is]]; } },
  levels: { text: "Bốn từ trong thang đánh giá chỉ mức kỹ năng mà bằng chứng thị giác cho thấy, theo định nghĩa trong phần thuật ngữ của nó.", facts: () => M.LEVELS.map(l => [l.name, l.means]) },
  lone: { text: "Một điểm đơn lẻ: vị trí của nó, gần tâm hay gần mép, tạo nên sức căng với khuôn khổ tranh.", facts: s => { const [x, y] = M.pointAt(M.U(s, 'point')); return [["từ tâm", `${Math.hypot(x, y).toFixed(1)} units`]]; } },
  row: { text: "Các điểm thành hàng: chúng không chạm nhau, nhưng mắt nối chúng thành một đường hàm ý.", facts: s => [['shown', `${M.rowShown(M.U(s, 'point'))} of ${M.ROW_N}`]] },
  stipple: { text: "Chấm bi (stippling): các chấm dày đặc sao cho mật độ tạo ra sắc độ. Càng nhiều chấm, tông càng tối.", facts: s => [['dots', `${M.stipShown(M.U(s, 'point'))} of ${M.STIP.n}`], ['density', "đi lên từ trái sang phải"]] },
  actual: { text: "Đường thực: một nét liền, được vẽ thật.", facts: () => [['examples', "bút chì, mực, sợi chỉ, nét vector"]] },
  implied: { text: "Đường hàm ý: các nét đứt có khoảng hở. Mắt nối lại và đọc thành một đường.", facts: () => [['also', "các mép thẳng hàng, một hàng điểm, một ánh nhìn"]] },
  contour: { text: "Đường viền (contour): mép của một khối, được lần theo chậm rãi và chính xác.", facts: () => [['variants', "vẽ viền không nhìn giấy, vẽ viền cắt ngang"]] },
  gesture: { text: "Đường phác động tác (gesture): nhanh và phóng khoáng, để diễn tả chuyển động, trọng lượng và tư thế.", facts: () => [['speed', "vài giây, không phải vài phút"]] },
  stroke: { text: "Một nét mà độ đậm theo lực nhấn của bút.", facts: s => { const x = M.penAt(M.U(s, 'weight')); return [['pressure', pc(M.pressure(x))], ['half-width', M.weightAt(x).toFixed(2)]]; } },
  pressure: { text: "Lực nhấn dọc theo nét (số liệu của chính hình minh họa): nhẹ ở hai đầu, đầy ở giữa.", facts: () => [["khoảng nửa bề rộng", `${M.W.min} to ${M.W.max}`]] },
  quality: { text: "Chất lượng nét: tính cách của một đường, không phụ thuộc vào hướng đi của nó.", facts: () => M.QUALITY.map((q, i) => [q, ["bình tĩnh, uyển chuyển", "căng thẳng, bồn chồn", "ngập ngừng, hàm ý"][i]]) },
  dir: { text: "Một đường xoay nửa vòng, và mỗi hướng thường gợi ra điều gì.", facts: s => { const a = M.angleAt(M.U(s, 'weight')); return [['angle', `${Math.round(a)}°`], [M.dirOf(a), M.DIR[M.dirOf(a)]]]; } },
  morph: { text: "Một hình, từ hình vuông (hình học) đến đường viền tự do (hữu cơ). Chỉ có mép thay đổi.", facts: s => [['organic', pc(M.organicAt(M.U(s, 'shape')))]] },
  geo: { text: "Hình hình học: đều đặn, đo được, do con người làm ra.", facts: () => [['shapes', "hình tròn, hình tam giác, hình vuông"]] },
  org: { text: "Hình hữu cơ: không đều và tự do, như các sinh vật sống.", facts: () => [["được hiểu là", "tự nhiên, mềm mại, sống động"]] },
  format: { text: "Khuôn khổ: các mép của tác phẩm. Bên trong chúng, mọi thứ là dương hoặc âm.", facts: () => [["kích thước ở đây", `${M.FORMAT.w} × ${M.FORMAT.h}`]] },
  positive: { text: "Hình dương: nhân vật, thứ mà mắt coi là chủ thể.", facts: s => [['now', M.liftAt(M.U(s, 'posneg')) > 0.5 ? "được nhấc ra" : "tại chỗ"]] },
  negative: { text: "Hình âm: vùng xung quanh hình dương. Nó chung mọi mép với hình dương.", facts: () => [["chỉnh sửa bằng cách", "nhìn riêng nó: có thú vị không?"]] },
  back: { text: "Mặt phẳng sau: nền mà các lớp khác đặt lên.", facts: () => [['order', "1 / 3, xa nhất"]] },
  middle: { text: "Mặt phẳng giữa: một dải có lỗ, để mặt phẳng sau lộ ra qua đó.", facts: () => [['order', "2 / 3"]] },
  front: { text: "Mặt phẳng trước: gần nhất, và nó che những gì bên dưới.", facts: () => [['order', "3 / 3, gần nhất"]] },
  flat: { text: "Một hình tròn: là một hình, một sắc độ phẳng, không có khối.", facts: () => [['values', '1']] },
  sphere: { text: "Cùng hình tròn đó được tạo khối bằng sáu sắc độ: nó được hiểu là một hình cầu, dù vẫn phẳng.", facts: () => M.PARTS.map(p => [p, `step ${M.SPHERE[p]}`]) },
  light: { text: "Ánh sáng: hướng của nó quyết định mỗi sắc độ rơi ở đâu.", facts: s => [['from', `${Math.round(M.lightAt(M.U(s, 'form')))}° (90° là ngay phía trên)`]] },
  legend: { text: "Sáu sắc độ dùng để tạo khối cho hình cầu, trên thang từ 1 đến 9.", facts: () => M.PARTS.map(p => [p, `${M.SPHERE[p]}`]) },
  scale: { text: `Một thang sắc độ gồm ${M.STEPS} bậc đều nhau, từ trắng đến đen.`, facts: () => [["bước 1", 'white'], [`step ${(M.STEPS + 1) / 2}`, "xám trung bình"], [`step ${M.STEPS}`, 'black']] },
  ground: { text: "Nền dưới hình, quét qua thang sắc độ.", facts: s => [['step', `${Math.round(M.groundAt(M.U(s, 'value')))}`]] },
  figure: { text: `Hình, cố định ở bậc ${M.CONTRAST.fig}. Độ nhìn rõ của nó chỉ phụ thuộc vào độ tương phản với nền.`, facts: s => [['contrast', `${Math.abs(Math.round(M.groundAt(M.U(s, 'value'))) - M.CONTRAST.fig)} steps`]] },
  marker: { text: "Vị trí hiện tại của nền trên thang sắc độ.", facts: s => [['step', `${Math.round(M.groundAt(M.U(s, 'value')))}`]] },
  keyground: { text: "Nền: sắc độ nền, do tông chủ đạo quyết định.", facts: s => [['step', `${tones(s).tones.ground}`]] },
  keysphere: { text: "Cùng hình cầu đã tạo khối trong mỗi tông chủ đạo: chỉ các sắc độ thay đổi.", facts: s => [['key', tones(s).name]] },
  keyscale: { text: "Thang sắc độ mà tông chủ đạo lấy từ đó.", facts: () => [['steps', `1 đến ${M.STEPS}`]] },
  bracket: { text: "Khoảng các bậc mà tông chủ đạo này dùng.", facts: s => { const k = M.cycle(s, 'key', M.KEYS.length).k, [a, b] = M.rangeOf(k); return [['key', M.KEYS[k].name], ['steps', `${a}–${b}`]]; } },
  tactual: { text: "Kết cấu thật: các gờ nổi, có thật. Đầu ngón tay cảm nhận được.", facts: () => [['ridges', `${M.RIDGES}`], ['felt', 'yes']] },
  tsimulated: { text: "Kết cấu mô phỏng: vân gỗ, được vẽ ra. Trông như một bề mặt nhưng thực ra phẳng.", facts: () => [['felt', "không: chỉ là thị giác"]] },
  tinvented: { text: "Kết cấu tự tạo: một mẫu các nét không bắt chước thứ gì có thật.", facts: () => [['felt', "không: chỉ là thị giác"]] },
  tip: { text: "Một đầu ngón tay lướt qua ba tấm: nó chỉ nhô lên ở chỗ có kết cấu thật.", facts: s => { const t = M.tipAt(M.U(s, 'texture')), k = Math.min(Math.floor(t * 3), 2); return [['over', M.TEXTURE[k].name]]; } },
  spaceplane: { text: "Mặt phẳng tranh. Vùng xung quanh các hình là không gian âm.", facts: () => [["dấu hiệu chiều sâu", M.CUES.join(', ')]] },
  snear: { text: "Hình gần: trong không gian sâu, lớn nhất, thấp nhất, đậm nhất, và chồng lên hình giữa.", facts: s => [['depth', pc(M.deepAt(M.U(s, 'space')))]] },
  smid: { text: "Hình giữa: bị hình gần che, nên được hiểu là ở phía sau nó.", facts: s => [['depth', pc(M.deepAt(M.U(s, 'space')))]] },
  sfar: { text: "Hình xa: nhỏ nhất, cao nhất và sáng nhất.", facts: s => [['depth', pc(M.deepAt(M.U(s, 'space')))]] },
  horizon: { text: "Đường chân trời: các hình đặt gần nó được hiểu là ở xa hơn.", facts: () => [['cue', 'placement']] },
  behind: { text: "Mặt phẳng phía sau: luôn đục.", facts: () => [['opacity', '100%']] },
  frontop: { text: "Mặt phẳng phía trước: độ đục của nó thay đổi. Khi đục, nó che phần chồng lên; khi trong suốt, phần chồng lên trở thành hình thứ ba.", facts: s => [['opacity', pc(M.opAt(M.U(s, 'trans')))]] },
  film: { text: `Các tấm phim màu giống nhau. Mỗi tấm để lọt qua ${pc(1 - M.FILM.a)} những gì phía sau, nên các phần chồng lên tối đi 1 − ${(1 - M.FILM.a).toFixed(1)}ⁿ.`, facts: () => [1, 2, 3].map(k => [`${k} sheet${k > 1 ? 's' : ''}`, pc(M.cover(k))]) },
  frames: { text: `Một chuỗi ${M.FRAMES} khung: mỗi khung một khoảnh khắc, đọc theo thứ tự.`, facts: () => [["thời gian trôi qua", "giữa các khung"]] },
  playhead: { text: "Khung đang được đọc.", facts: s => [['frame', `${M.cycle(s, 'time', M.FRAMES).k + 1} of ${M.FRAMES}`]] },
  motion: { text: "Chuyển động hàm ý trong một khung: quả bóng và nơi nó vừa ở.", facts: () => [['devices', "hình lặp lại, nhòe, nét tốc độ"]] },
  ghosts: { text: "Các hình quả bóng lặp lại và mờ dần: mắt đọc chúng như quỹ đạo của nó.", facts: () => [['ghosts', `${M.GHOSTS}`]] },
};
