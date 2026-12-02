// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const neg = v => v < 0 ? `−${-v}` : `${v}`;
const G = k => M.ANAT.find(a => a.key === k);
const LV = k => M.LEVELS.find(l => l.key === k);
const SK = k => M.STAGES.find(s => s.key === k);
const rat = s => { const k = M.strokes(s.ratio, s.stress); return (k.thick / k.thin).toFixed(1); };
const f = j => `f/${M.F_MARK[j]}`, t = k => `${M.T_MARK[k]} s`;
const m1 = x => (x / 1000).toFixed(2);
const DZ = (fl, N) => M.dof(fl, N);
const [w300, h300] = M.printIn(300), [w150, h150] = M.printIn(150);
const loc = n => n.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Chương 5", title: "Chữ và hình ảnh", sub: "mặt chữ, bố cục, nhiếp ảnh, ảnh kỹ thuật số, tranh in",
    body: `
      <p class="lede">Một áp phích, một bìa sách, một bức ảnh, một bản in lụa: phần lớn thiết kế 2-D được làm từ hai thứ, chữ và hình, cùng những quyết định đặt chúng lên một bề mặt phẳng.</p>
      <p>Hình là một áp phích dựng trên lưới. Tiêu đề (đỏ) là chữ lớn nhất, đậm nhất, nên mắt người đọc (xanh) dừng ở đó trước; rồi nhảy sang hình ảnh, sau đó là tiêu đề phụ, rồi văn bản chính. Mỗi điểm dừng là một <b>điểm cố định</b> (fixation), mỗi cú nhảy là một <b>bước nhảy mắt</b> (saccade). Kích thước, độ đậm và vị trí quyết định thứ tự: thứ tự ấy là <b>thứ bậc</b>, một trong những kỹ năng 2-D mà thang chấm AP nêu tên.</p>
      <p>Chương này nói về vật liệu và quy trình đằng sau những tác phẩm như vậy: chữ được dựng và đo thế nào, kiểu chữ được phân loại, định cỡ, giãn cách và canh lề ra sao, điều gì làm chữ dễ phân biệt và dễ đọc, và chữ gặp hình ảnh như thế nào; khẩu độ, tốc độ cửa trập và ISO của máy ảnh quyết định độ phơi sáng ra sao, và điều gì quyết định độ sâu trường ảnh; ảnh raster và vector, độ phân giải, lớp và mặt nạ; cùng tranh in và cắt dán.</p>
      <p>Bản mô tả khóa học của College Board liệt kê “graphic design, digital imaging, photography, collage, fabric design, weaving, fashion design, fashion illustration, painting, and printmaking” trong số những khả năng cho hồ sơ 2-D. Với mỗi hình ảnh nộp, bạn còn phải ghi tên vật liệu (${M.FIELDS.materials} ký tự), quy trình và công cụ số (${M.FIELDS.digital} ký tự), nên việc biết đúng tên những gì mình đã làm rất quan trọng.</p>`,
    cam: { target: [ST.poster + 1.4, 8, 0], az: -8, el: 2, dist: 48 }, lit: 'pHead', look: {}, scene: 'poster',
    fig: "Chữ và hình trên một lưới",
  },
  {
    kicker: '5.1', title: "Cấu tạo của một chữ cái", sub: "đường cơ sở, chiều cao chữ thường, chiều cao chữ hoa, nét vươn lên, nét thòng xuống, lòng chữ, chân chữ",
    body: `
      <p class="lede">Một kiểu chữ được vẽ trên một bộ đường kẻ ngang, và các chữ cái có chung những bộ phận mang tên riêng. Các nhà thiết kế dùng những tên đó để so sánh các kiểu chữ, và bạn có thể dùng chúng để mô tả chính xác điều mình đã thay đổi.</p>
      <ul>
        <li><b>Đường cơ sở</b>: đường mà các chữ đứng trên đó.</li>
        <li><b>Chiều cao chữ thường</b> (x-height): chiều cao của các chữ thường không có nét vươn lên, đo trên chữ x.</li>
        <li><b>Chiều cao chữ hoa</b>: chiều cao của một chữ hoa đỉnh phẳng như H.</li>
        <li><b>Nét vươn lên</b>: phần của b, d, f, h, k, l nhô lên trên chiều cao chữ thường, thường vượt chiều cao chữ hoa một chút.</li>
        <li><b>Nét thòng xuống</b>: phần của g, j, p, q, y rơi xuống dưới đường cơ sở.</li>
        <li><b>Lòng chữ</b>: khoảng trống bị một chữ bao kín toàn phần hoặc một phần, như bên trong o, d và p.</li>
        <li><b>Chân chữ</b> (serif): nét ngắn kết thúc ở đầu một nét chính. Các nét thẳng đứng chính là <b>thân chữ</b>; nét ngang của H là <b>thanh ngang</b>; phần tròn của d và p là <b>bầu chữ</b>.</li>
      </ul>
      <p>Phông chữ đo mọi thứ bằng phân số của <b>em</b>, chiều cao thân chữ. Trong kiểu chữ giả định của hình, với ${loc(M.EM)} đơn vị trên một em, chiều cao chữ hoa là ${M.MET.cap}, chiều cao chữ thường ${M.MET.xh}, nét vươn lên ${M.MET.asc} và nét thòng xuống ${neg(M.MET.desc)}. Các chữ tròn như o vượt nhẹ qua đường cơ sở và chiều cao chữ thường (ở đây ${M.MET.over} đơn vị), gọi là <b>độ vượt</b> (overshoot), giúp chúng không trông nhỏ hơn các chữ phẳng.</p>
      <p>Cỡ chữ tính bằng point đo em, không đo một chữ riêng nào. Vì vậy hai kiểu chữ cùng cỡ có thể trông khác cỡ: kiểu có chiều cao chữ thường lớn (ở đây ${pc(M.XRATIO)} chiều cao chữ hoa) trông to hơn, và còn dễ đọc ở cỡ nhỏ hơn, so với kiểu có chiều cao chữ thường chỉ bằng một nửa chiều cao chữ hoa.</p>`,
    cam: { target: [ST.anatomy + 0.6, 2.8, 0], az: -4, el: 4, dist: 86 }, lit: 'measure', look: {}, scene: 'anatomy',
    fig: "Các chữ trên đường kẻ của chúng",
  },
  {
    kicker: '5.1', title: "Tương phản nét và trục nghiêng", sub: "nét dày và mảnh, và trục của các chữ tròn",
    body: `
      <p class="lede">Nhìn kỹ một chữ o. Ở nhiều kiểu chữ, hai bên sườn dày còn đỉnh và đáy mảnh, như được vẽ bằng bút bản rộng. Mức thay đổi của nét là <b>tương phản</b>; trục đi qua các phần mảnh nhất là <b>trục nghiêng</b> (stress).</p>
      <p>Chữ o và l trong hình đi qua bốn giai đoạn, nét dày (xanh) giữ nguyên còn nét mảnh (đỏ) thay đổi:</p>
      ${tbl(['stage', "dày : mảnh", 'stress', 'example'], M.STAGES.map(s => [s.name, `khoảng ${rat(s)} : 1`, s.stress ? `${s.stress}° so với phương thẳng đứng` : 'upright', s.eg]))}
      <ul>
        <li><b>Nét đều</b>: các nét cùng một độ đậm, không tương phản. Hầu hết kiểu không chân gần với dạng này.</li>
        <li>Các kiểu <b>cổ điển</b> (old style), mô phỏng chữ viết bút thời Phục Hưng, có tương phản vừa phải và trục <b>chéo</b>, nghiêng về bên trái, góc mà bút bản rộng cầm nghiêng để lại.</li>
        <li>Các kiểu <b>chuyển tiếp</b> (transitional) của thế kỷ 18 đẩy tương phản lên và dựng trục gần thẳng đứng.</li>
        <li>Các kiểu <b>hiện đại</b> hay Didone, khoảng năm 1800, đi đến cực đoan: nét mảnh như sợi tóc, nét dày nặng, trục thẳng đứng, chân mảnh phẳng.</li>
      </ul>
      <p>Tương phản ảnh hưởng đến cách dùng. Kiểu chữ tương phản cao lấp lánh ở cỡ lớn nhưng nét mảnh bị mờ và đứt khi nhỏ hoặc trên màn hình; kiểu tương phản thấp giữ tốt ở cỡ nhỏ và từ xa. Chân chữ theo nét mảnh: mảnh như chúng ở Didone, và vắng mặt ở kiểu không chân.</p>`,
    cam: { target: [ST.contrast - 0.2, 5.2, 0], az: -6, el: 4, dist: 40 }, lit: 'stress', look: {}, scene: 'contrast',
    fig: "Dày, mảnh và trục nghiêng",
  },
  {
    kicker: '5.2', title: "Phân loại kiểu chữ", sub: "có chân, không chân, chân phẳng, viết tay, trang trí; họ chữ và độ đậm",
    body: `
      <p class="lede">Các kiểu chữ chia thành vài nhóm lớn theo hình dạng nét. Gọi tên nhóm cho người đọc, khách hàng hay người chấm AP biết kiểu chữ có giọng điệu nào trước khi ai đọc một chữ.</p>
      ${tbl(['class', "đặc điểm nhận biết", "ví dụ", "thường dùng cho"], M.CLASSES.map(c => [c.name, c.text, c.eg, c.use]))}
      <p>Hình đặt một chữ n thường trong từng nhóm. Hãy để ý phần lớn khác biệt nằm ở vài chỗ: đầu các nét (chân có chuyển tiếp mềm, chân phẳng, không có), tương phản giữa thân và vòm, và góc nghiêng cùng cách nối của chữ viết tay.</p>
      <p>Một <b>kiểu chữ</b> (typeface) là thiết kế; một <b>họ chữ</b> (family) gom các phiên bản của nó: độ đậm như ${M.WEIGHTS.map(([n, w]) => `${n.toLowerCase()} (${w})`).join(', ')}, độ rộng (hẹp, giãn) và chữ nghiêng. Làm việc trong một họ, hoặc ghép hai họ tương phản rõ rệt (chẳng hạn kiểu có chân cho văn bản và kiểu không chân cho tiêu đề), cho bố cục <b>thống nhất</b> với đủ <b>đa dạng</b>. Hai kiểu chữ gần giống nhau trông như một lỗi, không phải một lựa chọn.</p>
      <p>Nói chặt chẽ, một <b>phông</b> (font) là một kiểu của một kiểu chữ (Garamond Bold Italic); ngày nay hai từ này thường được dùng lẫn.</p>`,
    cam: { target: [ST.classes, 3.4, 0], az: -3, el: 6, dist: 78 }, lit: 'pick', look: {}, scene: 'classes',
    fig: "Một chữ n trong năm nhóm",
  },
  {
    kicker: '5.3', title: "Kích thước, độ đậm và thứ bậc", sub: "point và pica; những tầng người đọc nhìn thấy được",
    body: `
      <p class="lede">Người đọc tiếp nhận một trang theo một thứ tự, và nhà thiết kế đặt ra thứ tự đó. Công cụ mạnh nhất là kích thước và độ đậm: lớn và đậm đọc trước, nhỏ và nhạt đọc sau cùng.</p>
      <p>Chữ được đo bằng <b>point</b>: ${M.PT_IN} point trên một inch, ${M.PT_PICA} point trên một <b>pica</b> (nên 6 pica làm một inch). Văn bản chính in thường là 9 đến 12 point; tiêu đề có thể lớn hơn tùy ý.</p>
      <p>Trang trong hình bắt đầu với mọi tầng giống nhau: ${M.FLAT.pt} pt, độ đậm thường. Không gì cho người đọc biết nên bắt đầu từ đâu. Rồi các tầng tách ra:</p>
      ${tbl(['level', 'size', 'weight'], M.LEVELS.map(l => [l.name, `${l.pt} pt`, `${l.wt}${l.wt === 700 ? ' (bold)' : ' (regular)'}`]))}
      <p>Tiêu đề lớn gấp ${LV('head').pt / LV('body').pt} lần văn bản chính, tiêu đề phụ gấp ${LV('sub').pt / LV('body').pt} lần: những bước đủ lớn để thấy là khác nhau có chủ ý. Những bước quá gần (12 và 13 pt) đọc như một sai sót. Kích thước, độ đậm, màu, vị trí và khoảng trống quanh một phần tử đều cộng vào thứ hạng của nó, và chúng có thể chống lại nhau: một chữ đỏ nhỏ trên trang xám có thể vượt một chữ xám lớn.</p>
      <p><b>Thứ bậc</b> là một trong các kỹ năng 2-D trong thang chấm AP, và nó không chỉ dành cho chữ. Bố cục nào cũng có một thứ tự nhìn; trong thiết kế có chữ, các tầng của chữ là nơi bạn dựng nó một cách có chủ ý nhất.</p>`,
    cam: { target: [ST.hier, 6.2, 0], az: -6, el: 2, dist: 44 }, lit: 'head', look: {}, scene: 'hier',
    fig: "Từ phẳng đến ba tầng",
  },
  {
    kicker: '5.4', title: "Kerning, giãn cách và giãn dòng", sub: "khoảng cách giữa các chữ, qua các từ, giữa các dòng",
    body: `
      <p class="lede">Chữ cũng là khoảng trống quanh các chữ cái nhiều như chính các chữ. Ba công cụ điều khiển nó, và mỗi công cụ giải một vấn đề khác nhau.</p>
      <ul>
        <li><b>Kerning</b> chỉnh khoảng cách giữa một cặp chữ cụ thể. Một số cặp, như ${M.KERN.pair}, To và LT, để lại một lỗ hổng ở khoảng cách mặc định vì hình dạng của chúng. Trong hình, chữ V dịch ${neg(M.KERN.kern)} đơn vị (phần nghìn của em) vào khoảng trống của chữ A, thân của nó chồng lên thân chữ A.</li>
        <li><b>Giãn cách</b> (tracking, letterspacing) thêm hoặc bớt cùng một khoảng giữa mọi chữ trong một đoạn chữ. Hình giãn từ ${M.TRACK.word} từ ${neg(M.TRACK.lo)} đến +${M.TRACK.hi}. Chữ tiêu đề lớn thường đẹp hơn khi giãn hơi chặt; chữ hoa nhỏ và các dòng toàn chữ hoa thường cần giãn dương.</li>
        <li><b>Giãn dòng</b> (leading, đọc vần với “bedding”) là khoảng cách từ đường cơ sở này đến đường cơ sở kế tiếp, tên gọi xuất phát từ những dải chì đặt giữa các dòng chữ kim loại. Nó được viết dạng cỡ/giãn dòng: ${M.LEAD.size}/${M.LEAD.steps[1]} là chữ ${M.LEAD.size} point với ${M.LEAD.steps[1]} point từ đường cơ sở đến đường cơ sở. Nhiều chương trình dàn trang mặc định ${pc(M.LEAD.auto)} của cỡ chữ. ${M.LEAD.size}/${M.LEAD.steps[0]} là dàn kín; ${M.LEAD.size}/${M.LEAD.steps[2]} là dàn thoáng.</li>
      </ul>
      <p>Giãn dòng quá ít làm các dòng chen chúc và nét vươn lên, nét thòng xuống va vào nhau; quá nhiều thì các dòng trôi xa nhau thành sọc. Dòng dài hơn cần giãn dòng lớn hơn để mắt tìm được đầu dòng kế tiếp.</p>
      <p>Mỗi điều này là một lựa chọn về <b>không gian</b> và <b>nhịp điệu</b>. Trong bài viết, “I tightened the tracking of the title so it reads as one shape” mô tả một quy trình; “I changed the font” thì không.</p>`,
    cam: { target: [ST.spacing + 0.6, 3.4, 0], az: -4, el: 4, dist: 80 }, lit: 'kernAmt', look: {}, scene: 'spacing',
    fig: "Kerning, giãn cách, giãn dòng",
  },
  {
    kicker: '5.5', title: "Canh lề và lưới bố cục", sub: "lề, cột và rãnh; canh trái, canh giữa, canh đều hai bên",
    body: `
      <p class="lede">Lưới là một bộ đường vô hình mà mọi phần tử trên trang bám vào. Đó là lý do một tạp chí được thiết kế tốt có cảm giác trật tự dù không hai trang nào giống nhau.</p>
      <p>Trang trong hình là khổ US letter, ${M.PAGE.w} × ${M.PAGE.h} point, với lề ${M.PAGE.margin} point và ${M.PAGE.cols} cột cách nhau bởi các <b>rãnh</b> rộng ${M.PAGE.gutter} point. Mỗi cột rộng (${M.PAGE.w} − 2 × ${M.PAGE.margin} − ${M.PAGE.cols - 1} × ${M.PAGE.gutter}) ÷ ${M.PAGE.cols} = ${M.COL} point. Một phần tử có thể chiếm bất kỳ số cột nguyên nào: hình ảnh chiếm bốn cột (${M.span(4)} point, tính cả các rãnh nằm trong), các khối chữ chiếm hai hoặc ba.</p>
      <p>Vì mọi thứ dùng chung các cạnh, các phần liên hệ với nhau dù ở xa: lưới tạo <b>thống nhất</b> nhờ <b>lặp lại</b> và <b>kết nối</b>, và để chỗ cho <b>đa dạng</b> ở số cột mỗi phần tử chiếm. Phá lưới một lần, có chủ ý, là cách tạo <b>điểm nhấn</b>.</p>
      <p>Bên trong mỗi khối, chữ được canh theo một trong bốn cách, lần lượt hiện ra:</p>
      ${tbl(['alignment', "tác dụng"], M.ALIGN.map(a => [a.name, a.text]))}`,
    cam: { target: [ST.grid, 8.4, 0], az: -5, el: 2, dist: 54 }, lit: 'gText', look: {}, scene: 'grid',
    fig: "Sáu cột, bốn cách canh lề",
  },
  {
    kicker: '5.6', title: "Độ phân biệt và độ dễ đọc", sub: "phân biệt các chữ với nhau; đọc một văn bản thoải mái",
    body: `
      <p class="lede">Hai từ này thường bị dùng như một, nhưng chúng gọi tên hai điều khác nhau, và được định đoạt ở những nơi khác nhau.</p>
      <ul>
        <li><b>Độ phân biệt</b> (legibility) là mức dễ phân biệt một ký tự với ký tự khác. Nó thuộc về thiết kế của kiểu chữ: chiều cao chữ thường rộng rãi, lòng chữ mở, hình dạng riêng cho những chữ dễ nhầm như chữ I hoa, chữ l thường và số 1, hay rn và m. Một kiểu chữ trang trí có thể gây ấn tượng mà vẫn khó phân biệt.</li>
        <li><b>Độ dễ đọc</b> (readability) là mức dễ đọc cả một văn bản, hết dòng này đến dòng khác. Nó thuộc về cách dàn chữ: cỡ chữ, độ dài dòng, giãn dòng, canh lề, và tương phản sáng tối giữa chữ và nền.</li>
      </ul>
      <p>Hình dàn lại một đoạn văn giả định gồm ${M.WORDS.length} từ khi độ dài dòng, tức <b>độ rộng dòng</b> (measure), quét từ ${M.MEASURE.min} đến ${M.MEASURE.max} ký tự. Ở ${M.MEASURE.min} nó vỡ thành ${M.flow(M.MEASURE.min).length} dòng ngắn và mắt phải nhảy liên tục; ở ${M.MEASURE.max} nó thành ${M.flow(M.MEASURE.max).length} dòng dài, và mắt lạc chỗ khi quay về. Cuốn <i>The Elements of Typographic Style</i> (1992) của Robert Bringhurst cho ${M.MEASURE.lo} đến ${M.MEASURE.hi} ký tự là thoải mái với một cột đơn (xanh), và ${M.MEASURE.ideal} là lý tưởng.</p>
      <p>Tương phản sáng tối cũng quan trọng không kém: chữ tối trên nền sáng dễ đọc nhất; chữ sáng trên nền tối (<b>chữ ngược</b>) cần lớn hơn hoặc đậm hơn một chút; chữ đặt trên một bức ảnh rối mất quan hệ <b>hình và nền</b> và có thể không đọc được. Một kiểu chữ dễ phân biệt mà dàn tệ có thể khó đọc, còn một kiểu kém dễ phân biệt hơn mà dàn tốt vẫn đọc thoải mái.</p>`,
    cam: { target: [ST.read - 0.2, 4.4, 0], az: -5, el: 2, dist: 50 }, lit: 'mMark', look: {}, scene: 'read',
    fig: "Một đoạn văn, nhiều độ rộng dòng",
  },
  {
    kicker: '5.7', title: "Chữ và hình ảnh đi cùng nhau", sub: "chú thích, phủ chữ, chữ bao quanh, chữ làm hình; đặt cạnh nhau",
    body: `
      <p class="lede">Khi chữ và hình ảnh chia sẻ một bề mặt, mỗi bên đổi ý nghĩa của bên kia. Nhà thiết kế quyết định bên nào dẫn dắt, chúng chạm nhau thế nào, và chúng có đồng thuận hay không.</p>
      ${tbl(['relationship', "điều gì xảy ra"], M.MODES.map(m => [m.name, m.text]))}
      <p>Hình đưa một tiêu đề, chú thích, khối chữ và bức ảnh giả định qua cả bốn cách. Ở kiểu phủ chữ, chữ nằm trên những ngọn đồi tối; một <b>lớp nền mờ</b> (scrim), dải tối trong mờ phía sau, giữ tương phản sáng tối cho chữ. Ở kiểu chữ bao quanh, các dòng ngắn lại bên cạnh hình, nên chữ và hình tạo thành một hình. Ở kiểu cuối, hai chữ cái chiếm cả áp phích và bức ảnh thu nhỏ lại vừa vào lòng chữ o: chữ đã trở thành hình.</p>
      <p>Chữ cũng có thể <b>neo</b> một bức hình, thu hẹp những gì nó có thể có nghĩa (thuật ngữ của nhà ký hiệu học Roland Barthes, trong “Rhetoric of the Image”, 1964): ảnh một con phố vắng mang một nghĩa khi chú thích là “Sunday morning” và nghĩa khác khi chú thích là “Curfew”. Đặt một từ đối lập với hình ảnh mâu thuẫn với nó thì ý nghĩa đến từ cú va chạm: đó là <b>đặt cạnh nhau</b>, một kỹ năng 2-D trong thang chấm AP.</p>
      <p>Nếu hình ảnh hay chữ không phải của bạn, quy tắc liêm chính nghệ thuật của khóa học được áp dụng: mọi bức ảnh, hình ảnh hay tác phẩm có sẵn phải được ghi nguồn và được biến đổi rõ ràng qua thực hành, thử nghiệm và chỉnh sửa của chính bạn.</p>`,
    cam: { target: [ST.textimg, 7.6, 0], az: -6, el: 2, dist: 50 }, lit: 'tHead', look: {}, scene: 'textimg',
    fig: "Bốn cách chữ gặp một bức hình",
  },
  {
    kicker: '5.8', title: "Phơi sáng: khẩu độ, tốc độ cửa trập, ISO", sub: "số f và các nấc; các độ phơi sáng tương đương",
    body: `
      <p class="lede">Một bức ảnh là ánh sáng được ghi lại trên một bề mặt phẳng. Lượng ánh sáng cảm biến (hoặc phim) thu được là <b>độ phơi sáng</b>, và ba thiết lập điều khiển nó.</p>
      <ul>
        <li><b>Khẩu độ</b>: độ mở của ống kính. <b>Số f</b> <i>N</i> của nó là tiêu cự chia cho đường kính lỗ mở: ống kính 50 mm ở f/2 có lỗ mở 25 mm. Số f càng lớn thì lỗ mở càng nhỏ. Lượng sáng lọt vào tỉ lệ với diện tích lỗ mở, tức tỉ lệ với 1/<i>N</i>².</li>
        <li><b>Tốc độ cửa trập</b>: thời gian cửa trập mở, tính bằng giây. Tốc độ nhanh làm đứng hình chuyển động; tốc độ chậm ghi nó thành vệt nhòe, một cách thể hiện <b>thời gian</b> trong ảnh tĩnh.</li>
        <li><b>ISO</b>: tín hiệu của cảm biến được khuếch đại mạnh đến đâu. Tăng gấp đôi ISO làm sáng gấp đôi với cùng lượng ánh sáng, và thêm <b>nhiễu</b>, những đốm hạt.</li>
      </ul>
      <p>Một <b>nấc</b> (stop) là gấp đôi hoặc giảm một nửa lượng sáng. Các số f nguyên nấc tăng theo √2 vì làm diện tích giảm một nửa: ${[3, 4, 5, 6, 7, 8].map(f).join(', ')}. Các tốc độ cửa trập nguyên nấc giảm một nửa: ${[9, 8, 7, 6, 5].map(t).join(', ')} (các số ghi trên máy được làm tròn: ${M.T_MARK[7]} đại diện cho 1/128).</p>
      <p>Đóng khẩu độ một nấc và mở cửa trập lâu hơn một nấc thì lượng sáng vẫn như cũ. Hình đi qua các độ phơi sáng bằng nhau, ánh sáng được vẽ thành một khối đỏ có chiều cao là diện tích khẩu độ, chiều dài là thời gian, chiều sâu là ISO, nên thể tích của nó không bao giờ đổi:</p>
      ${tbl(['aperture', 'shutter', 'ISO'], M.EXPSEQ.map(([j, k, iso]) => [f(j), t(k), iso]))}
      <p>Mỗi cái đều là giá trị phơi sáng ${M.EV(...M.EQUIV[0].slice(0, 2))} ở ISO 100 (EV = log₂(<i>N</i>²/<i>t</i>); ${f(6)} ở ${t(7)} cho ${M.evOf(8, 1 / 125).toFixed(2)} từ các số ghi trên máy). Chọn cái nào tùy vào điều bạn còn muốn: cửa trập nhanh để làm đứng hình một vũ công, khẩu độ nhỏ để có chiều sâu, ISO thấp để ảnh sạch. Quy tắc “sunny 16”: dưới nắng gắt, f/16 với tốc độ cửa trập 1/ISO.</p>`,
    cam: { target: [ST.exposure + 0.4, 4.0, 0], az: -16, el: 12, dist: 70 }, lit: 'prism', look: {}, scene: 'exposure',
    fig: "Các độ phơi sáng bằng nhau",
  },
  {
    kicker: '5.8', title: "Độ sâu trường ảnh và tiêu cự", sub: "cái gì nét, và ống kính nhìn rộng đến đâu",
    body: `
      <p class="lede">Ống kính lấy nét sắc ở một khoảng cách. Các điểm gần hơn hay xa hơn lan thành những vòng nhòe nhỏ trên cảm biến; chừng nào chúng còn đủ nhỏ, chúng vẫn trông nét. Dải khoảng cách trông nét là <b>độ sâu trường ảnh</b>.</p>
      <p>Ba yếu tố quyết định nó: khẩu độ (số f lớn hơn cho độ sâu lớn hơn), tiêu cự (ống kính dài hơn cho độ sâu nhỏ hơn) và khoảng cách lấy nét (gần hơn cho độ sâu nhỏ hơn). Hình lấy nét vào một chủ thể (đỏ) ở ${M.LENS.s / 1000} m, với các cột ở ${M.POSTS.map(p => p / 1000).join(', ')} m, và vẽ vòng nhòe của từng cái phía trên nó. Với cảm biến full-frame và giới hạn ${M.LENS.c} mm cho “nét”:</p>
      ${tbl(['lens', "nét từ", 'to'], M.DOFSEQ.filter((x, i, a) => a.findIndex(y => y[0] === x[0] && y[1] === x[1]) === i).map(([fl, N]) => { const z = DZ(fl, N); return [`${fl} mm ở f/${N}`, `${m1(z.near)} m`, z.far === Infinity ? 'infinity' : `${m1(z.far)} m`]; }))}
      <p>Độ sâu trường ảnh nông tách chủ thể khỏi nền mềm: một cách tạo <b>điểm nhấn</b> và quan hệ <b>hình và nền</b> rõ ràng. Độ sâu trường ảnh lớn giữ cả cảnh dễ đọc, từ gần đến xa.</p>
      <p><b>Tiêu cự</b> cũng quyết định <b>góc nhìn</b>. Trên khung rộng 36 mm, ống kính góc rộng 24 mm thấy ${M.aov(24).toFixed(1)}°, ống kính “tiêu chuẩn” 50 mm thấy ${M.aov(50).toFixed(1)}° và ống kính tele 200 mm thấy ${M.aov(200).toFixed(1)}°. Ống kính dài như làm phẳng khoảng cách, chồng cái gần lên cái xa; ống kính góc rộng phóng đại nó, và khi rất gần còn làm méo khuôn mặt.</p>`,
    cam: { target: [ST.dof + 1.4, 2.8, 0], az: -12, el: 22, dist: 66 }, lit: 'zone', look: {}, scene: 'dof',
    fig: "Độ sâu trường ảnh",
  },
  {
    kicker: '5.9', title: "Ảnh raster và vector", sub: "điểm ảnh so với đường dẫn; chuyện gì xảy ra khi phóng to chúng",
    body: `
      <p class="lede">Một ảnh số được lưu theo một trong hai cách, và sự khác nhau quyết định bạn làm được gì với nó.</p>
      <ul>
        <li>Ảnh <b>raster</b> (ảnh điểm, bitmap) là một lưới <b>điểm ảnh</b>, mỗi điểm giữ một màu. Ảnh chụp, ảnh quét và tranh vẽ kỹ thuật số là raster: JPEG, PNG, TIFF, và các lớp của tệp Photoshop. Đĩa trong hình có ${M.PX.n} × ${M.PX.n} = ${M.PX.n ** 2} điểm ảnh.</li>
        <li>Ảnh <b>vector</b> được lưu dưới dạng hình học: các <b>điểm neo</b> nối bằng đoạn thẳng hoặc đường cong, mỗi đường cong được định hình bởi các <b>tay nắm</b>, và được tô hoặc viền bằng màu. Logo, biểu tượng, tranh minh họa và chính chữ (các chữ của phông là đường viền) là vector: SVG, tệp Illustrator và phông chữ.</li>
      </ul>
      <p>Phóng to cả hai lên ${pc(M.ZOOM)}. Ảnh raster không có thêm điểm ảnh nào so với trước, nên mỗi điểm lớn lên và đường viền thành bậc thang. Hình tròn vector được vẽ lại từ bốn điểm neo của nó ở kích thước mới, vẫn sắc nét như cũ. (Bốn đường cong bậc ba tạo thành một hình tròn gần hoàn hảo khi mỗi tay nắm dài khoảng ${M.BEZ_K.toFixed(3)} bán kính.)</p>
      <p>Vì vậy tác phẩm sẽ được in ở nhiều kích cỡ, như logo hay chữ vẽ, tốt nhất nên vẽ dạng vector; tông màu liên tục, chất cảm và chi tiết nhiếp ảnh cần raster. Nhiều tác phẩm kết hợp cả hai: chữ vector đặt trên ảnh chụp raster.</p>`,
    cam: { target: [ST.raster, 4.0, 0], az: -4, el: 4, dist: 64 }, lit: 'vectorG', look: {}, scene: 'raster',
    fig: "Raster và vector, được phóng to",
  },
  {
    kicker: '5.9', title: "Giải quyết", sub: "điểm ảnh, điểm ảnh trên inch, và kích thước bản in",
    body: `
      <p class="lede">Ảnh raster có số điểm ảnh cố định. In ra to cỡ nào phụ thuộc vào việc bạn nén chúng chặt đến đâu.</p>
      <p><b>Kích thước điểm ảnh</b> là chiều rộng và chiều cao của ảnh tính bằng điểm ảnh: tệp trong hình là ${loc(M.IMG.w)} × ${loc(M.IMG.h)}, ${M.MP} megapixel. <b>Độ phân giải</b> khi in là <b>số điểm ảnh trên inch (ppi)</b>, và</p>
      <p style="text-align:center">kích thước in = số điểm ảnh ÷ ppi.</p>
      ${tbl(['ppi', "kích thước in (inch)"], M.PPI.map(p => [p, M.printIn(p).join(' × ')]))}
      <p>Cùng tệp đó cho một bản in ${w300} × ${h300} inch ở 300 ppi, một chuẩn phổ biến cho bản in nhìn gần, hoặc một bản ${w150} × ${h150} inch ở 150 ppi, mỗi điểm ảnh rộng gấp đôi. Giảm một nửa ppi thì mỗi cạnh gấp đôi, và diện tích tăng gấp bốn. Lưới trong hình đánh dấu các khối ${M.CELL} × ${M.CELL} điểm ảnh; hãy xem một khối (đỏ) lớn lên.</p>
      <p>Chỉ đổi ppi thì thay đổi kích thước bản in mà không đổi một điểm ảnh nào. <b>Lấy mẫu lại</b> (resampling, tăng mẫu) tạo ra điểm ảnh mới từ các điểm lân cận; nó không thêm chi tiết, nên một ảnh nhỏ phóng bằng cách đó trông mềm. Hãy bắt đầu với đủ điểm ảnh: chụp tác phẩm của bạn ở chất lượng cao nhất có thể. Bản mô tả khóa học cảnh báo rằng những hình “out of focus, lacking in contrast and detail, distorted, too light or dark” không giúp bạn thành công, và khuyên hoàn tất chỉnh sửa “in the high-resolution file” rồi lưu một bản sao đáp ứng thông số kỹ thuật khi nộp.</p>
      <p>(<b>dpi</b>, số chấm trên inch, đúng ra mô tả các chấm mực của máy in, nhưng thường được dùng để chỉ ppi.)</p>`,
    cam: { target: [ST.res - 0.4, 6.0, 0], az: -5, el: 4, dist: 56 }, lit: 'pxgrid', look: {}, scene: 'res',
    fig: "Một tệp, bốn kích thước in",
  },
  {
    kicker: '5.9', title: "Lớp và mặt nạ", sub: "thứ tự xếp chồng, độ mờ đục, độ trong suốt; che giấu mà không xóa",
    body: `
      <p class="lede">Các chương trình xử lý ảnh số dựng một bức tranh như một chồng <b>lớp</b>, giống những tờ phim trong. Lớp cao hơn che lớp thấp hơn, trừ chỗ nó trong suốt.</p>
      <p>Hình kéo rời một ảnh ba lớp: nền ở dưới cùng, một lớp ảnh, và một lớp chữ ở trên cùng. Mỗi lớp có một <b>độ mờ đục</b> (opacity), từ 100% (đặc) đến 0% (vô hình), và các vùng trống của nó <b>trong suốt</b>, nên các lớp bên dưới lộ ra. <b>Lớp</b>, <b>độ mờ đục</b> và <b>độ trong suốt</b> đều là kỹ năng 2-D trong thang chấm AP.</p>
      <p><b>Mặt nạ lớp</b> là một ảnh thang xám ghép với một lớp: <b>trắng làm lộ</b> nó, <b>đen che đi</b>, và các sắc xám làm lộ một phần (xám 50% cho thấy nó ở nửa cường độ). Trong hình, mép của mặt nạ trượt ngang và bức ảnh biến mất ở chỗ mặt nạ chuyển sang đen, rồi trở lại. Mép được <b>làm mờ viền</b> (feathered), một dải chuyển mềm chứ không phải một nhát cắt.</p>
      <p>Che bằng mặt nạ là <b>không phá hủy</b>: các điểm ảnh bị ẩn vẫn còn đó, nên bạn có thể vẽ lại mặt nạ và đưa chúng trở lại. Xóa thì mất chúng. Làm việc như vậy giúp chỉnh sửa dễ: giữ các phiên bản, thử một ý tưởng trên lớp riêng của nó và so sánh.</p>
      <p>Với mỗi hình ảnh trong hồ sơ có một ô Digital Tools (${M.FIELDS.digital} ký tự): “Photoshop: layer masks to blend two scans; curves adjustment” cho người chấm biết nhiều hơn “edited digitally”. Bản mô tả khóa học cũng nêu rằng dùng công cụ AI tạo sinh cho tác phẩm cuối cùng nộp có thể khiến điểm bị hủy.</p>`,
    cam: { target: [ST.layers + 1.2, 4.2, 0], az: -34, el: 14, dist: 42 }, lit: 'maskL', look: {}, scene: 'layers',
    fig: "Một chồng lớp và một mặt nạ",
  },
  {
    kicker: '5.10', title: "Tranh in, cắt dán và chất liệu hỗn hợp", sub: "in nổi, in lõm, in lụa; giấy cắt dán lên nền",
    body: `
      <p class="lede">Tranh in tạo hình ảnh trên một <b>bản in</b> (matrix: khối, tấm hoặc khung lụa) rồi chuyển nó sang giấy, nên cùng một hình có thể được in nhiều lần thành một <b>ấn bản</b> (edition). Các quy trình khác nhau ở chỗ mực nằm ở đâu.</p>
      ${tbl(['process', "ví dụ", "mực nằm ở đâu"], M.PROC.map(p => [p.name, p.ex, p.ink]))}
      <ul>
        <li><b>In nổi</b> (relief): bạn khoét đi phần cần để trắng; con lăn (brayer) phủ mực lên bề mặt nổi còn lại.</li>
        <li><b>In lõm</b> (intaglio): các nét được khắc vào tấm kim loại bằng tay (khắc, khắc mũi khô) hoặc ăn mòn bằng axit (etching). Mực được ép vào các nét, bề mặt được lau sạch, và máy ép đẩy giấy ẩm vào các nét.</li>
        <li><b>In lụa</b> (screen printing): một khuôn trên lưới mịn chắn mực; dao gạt đẩy mực qua các vùng hở. Mỗi màu thường là một khung lụa riêng, in khớp chồng (in register).</li>
      </ul>
      <p>Hình chạy cả ba cùng lúc. Hãy xem các bản in bên dưới: bản in nổi và in lõm là <b>ảnh gương</b> của bản in, vì giấy được úp xuống bản rồi lật lên, nên chữ phải khắc ngược. Bản in lụa không bị đảo: giấy nằm dưới khung lụa, mặt hướng lên. (In đá, họ thứ tư, in từ một phiến đá hoặc tấm phẳng dựa vào việc mỡ và nước đẩy nhau.)</p>
      <p><b>Cắt dán</b> dán vật liệu cắt hay xé (giấy, ảnh, vải) lên một nền; Georges Braque và Pablo Picasso làm những <i>papiers collés</i> đầu tiên năm 1912. <b>Chất liệu hỗn hợp</b> kết hợp các quy trình trong một tác phẩm: một bản in lụa được vẽ thêm, một bức cắt dán được vẽ phủ lên. Cắt dán được xây trên <b>lớp</b>, <b>độ mờ đục</b> và <b>đặt cạnh nhau</b>; và các hình ảnh có sẵn trong đó phải được ghi nguồn và biến đổi như mọi tác phẩm có sẵn.</p>`,
    cam: { target: [ST.print, 0.8, 0], az: -3, el: 20, dist: 82 }, lit: 'prints', look: {}, scene: 'print',
    fig: "Mực nằm ở đâu",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const anat = s => M.ANAT[M.cycle(s, 'anatomy', M.ANAT.length).k];
const stage = s => M.contrastAt(M.U(s, 'contrast'));
const cls = s => M.CLASSES[M.cycle(s, 'classes', M.CLASSES.length).k];
const lvl = (s, k) => M.levelNow(LV(k), M.hierAt(M.U(s, 'hier')));
const sp = s => { const u = M.U(s, 'spacing'); return { kern: Math.round(M.kernAt(u)), track: Math.round(M.trackAt(u)), lead: +M.leadAt(u).toFixed(1) }; };
const algn = s => { const st = M.stepper(M.U(s, 'grid'), M.ALIGN.length, 0.72); return M.ALIGN[st.t < 0.5 ? st.k : st.next]; };
const meas = s => M.measureAt(M.U(s, 'read'));
const mode = s => { const st = M.stepper(M.U(s, 'textimg'), M.MODES.length, 0.7); return M.MODES[st.t < 0.5 ? st.k : st.next]; };
const ex = s => M.EXPSEQ[M.expAt(M.U(s, 'exposure')).k];
const dq = s => M.DOFSEQ[M.dofAt(M.U(s, 'dof')).k];
const ppi = s => M.PPI[M.resAt(M.U(s, 'res')).k];
const shown = s => { const e = M.edgeAt(M.U(s, 'layers')); let a = 0; for (let i = 0; i < M.STRIPS; i++) a += M.maskAt((i + 0.5) / M.STRIPS, e); return a / M.STRIPS; };
const letterP = (ch, text) => ({ text, facts: s => [["đang gọi tên", anat(s).name.toLowerCase()]] });
export const PLATES = {
  pGrid: { text: "Lưới của áp phích: sáu cột bên trong lề. Mọi phần tử bắt đầu và kết thúc ở cạnh cột.", facts: () => [['columns', '6']] },
  pImage: { text: "Hình ảnh: một bức ảnh giả định (trời, mặt trời, đồi) trải hết chiều rộng.", facts: () => [['rank', "thứ hai, sau tiêu đề"]] },
  pHead: { text: "Tiêu đề: chữ lớn nhất và đậm nhất, bằng một màu mạnh duy nhất, nên được đọc trước.", facts: () => [['rank', 'first']] },
  pBody: { text: "Tiêu đề phụ và văn bản chính: các tầng thấp hơn của thứ bậc, đọc sau cùng.", facts: () => [['rank', "thứ ba và thứ tư"]] },
  eye: { text: "Nơi mắt người đọc dừng (điểm cố định) trước khi nhảy (bước nhảy mắt) sang thứ kế tiếp.", facts: s => [['path', "tiêu đề → hình ảnh → tiêu đề phụ → văn bản chính"], ['stop', `${M.stepper(M.U(s, 'poster'), 5, 0.55).k + 1} trên 5`]] },
  H: letterP('H', "Một chữ H hoa: hai thân lên đến chiều cao chữ hoa, một thanh ngang, bốn chân có chuyển tiếp mềm."),
  o: letterP('o', "Một chữ o thường: một bầu quanh lòng chữ. Nó vượt nhẹ qua đường cơ sở và chiều cao chữ thường để trông cao bằng các chữ phẳng."),
  d: letterP('d', "Một chữ d thường: một bầu và một thân có nét vươn lên cao hơn chiều cao chữ thường."),
  p: letterP('p', "Một chữ p thường: một bầu và một thân có nét thòng xuống dưới đường cơ sở."),
  guides: { text: "Các đường kẻ mà một kiểu chữ được vẽ trên đó, tính bằng phần nghìn của em.", facts: () => M.GUIDES.map(g => [g.name, neg(g.y)]) },
  measure: { text: "Bộ phận đang được gọi tên, đo từ đường cơ sở hoặc sáng lên ở chỗ nó nằm.", facts: s => [['part', anat(s).name], ["nó là gì", anat(s).text]] },
  oC: { text: "Chữ o: hai bên sườn dày, đỉnh và đáy mảnh hơn. Mảnh hơn bao nhiêu chính là tương phản của nó.", facts: s => { const c = stage(s), k = M.strokes(c.ratio, c.stress); return [["dày : mảnh", `${(k.thick / k.thin).toFixed(1)} : 1`], ['stage', M.STAGES[c.k].name]]; } },
  stemC: { text: "Một chữ l: một thân, với chân mảnh như các nét mảnh của chữ o (không có ở kiểu không chân nét đều).", facts: s => [['serifs', stage(s).serif > 0.5 ? 'yes' : 'none']] },
  stress: { text: "Trục nghiêng: đường đi qua các phần mảnh nhất của chữ o. Nghiêng ở kiểu cổ điển, thẳng đứng ở kiểu hiện đại.", facts: s => [['stress', `${Math.round(stage(s).stress)}° so với phương thẳng đứng`]] },
  serif: { text: "Một chữ n có chân: chân có chuyển tiếp mềm (loe vào thân) và tương phản vừa phải.", facts: () => [['examples', M.CLASSES[0].eg]] },
  sans: { text: "Một chữ n không chân: không có chân, các nét gần như cùng một độ đậm.", facts: () => [['examples', M.CLASSES[1].eg]] },
  slab: { text: "Một chữ n chân phẳng: chân vuông dày gần bằng thân.", facts: () => [['examples', M.CLASSES[2].eg]] },
  script: { text: "Một chữ n viết tay: một nét nghiêng, nối liền, như được viết ra.", facts: () => [['examples', M.CLASSES[3].eg]] },
  display: { text: "Một chữ n trang trí: kiểu chữ béo, thân khổng lồ đối lại nét mảnh và chân như sợi tóc. Sinh ra để nhìn ở cỡ lớn.", facts: () => [['examples', M.CLASSES[4].eg]] },
  pick: { text: "Nhóm đang được mô tả.", facts: s => [['class', cls(s).name], ["dùng cho", cls(s).use]] },
  page: { text: "Một trang khổ US letter, 8½ × 11 inch, với chữ giả được vẽ thành các thanh.", facts: () => [['inch', `${M.PT_IN} points`], ['pica', `${M.PT_PICA} points`]] },
  head: { text: "Tiêu đề: đầu tiên trong thứ bậc.", facts: s => [['size', `${Math.round(lvl(s, 'head').pt)} pt`], ['weight', `${Math.round(lvl(s, 'head').wt)}`]] },
  sub: { text: "Tiêu đề phụ: thứ hai.", facts: s => [['size', `${Math.round(lvl(s, 'sub').pt)} pt`]] },
  body: { text: "Văn bản chính: tầng đọc, dàn ở cỡ thoải mái.", facts: () => [['size', `${LV('body').pt} pt`]] },
  cap: { text: "Chú thích: tầng nhỏ nhất.", facts: s => [['size', `${Math.round(lvl(s, 'cap').pt)} pt`]] },
  kernRow: { text: `Cặp ${M.KERN.pair}: các nét nghiêng của chúng để lại một cái nêm trống ở khoảng cách mặc định.`, facts: s => [["kerning hiện tại", `${neg(sp(s).kern)} / 1,000 em`]] },
  sorts: { text: "Thân của mỗi chữ: độ rộng cộng với khoảng trống có sẵn ở hai bên (sidebearing). Kerning cho phép các thân chồng lên nhau.", facts: () => [['em', `${loc(M.EM)} units`]] },
  kernAmt: { text: "Kerning: khoảng trống bị bớt đi chỉ giữa một cặp.", facts: () => [["cặp này", `${neg(M.KERN.kern)} units`]] },
  trackRow: { text: `Từ ${M.TRACK.word}, đã giãn cách: cùng một khoảng được thêm sau mỗi chữ.`, facts: s => [["giãn cách hiện tại", `${neg(sp(s).track)}`]] },
  trackGap: { text: "Giãn cách: khoảng bằng nhau giữa mọi cặp.", facts: () => [["âm vực hiển thị", `${neg(M.TRACK.lo)} đến +${M.TRACK.hi}`]] },
  leadRow: { text: `Bốn dòng chữ ${M.LEAD.size} point.`, facts: s => [['set', `${M.LEAD.size}/${sp(s).lead}`]] },
  leadDim: { text: "Giãn dòng: từ đường cơ sở đến đường cơ sở, tính bằng point.", facts: s => [['now', `${sp(s).lead} pt`], ['auto', `${pc(M.LEAD.auto)} của cỡ chữ`]] },
  gPage: { text: `Một trang khổ US letter, ${M.PAGE.w} × ${M.PAGE.h} point, bên trong lề ${M.PAGE.margin} point.`, facts: () => [["vùng hoạt động", `${M.PAGE.w - 2 * M.PAGE.margin} × ${M.PAGE.h - 2 * M.PAGE.margin} pt`]] },
  cols: { text: "Các cột (xanh) và rãnh giữa chúng.", facts: () => [['column', `${M.COL} pt`], ['gutter', `${M.PAGE.gutter} pt`], ["4 cột", `${M.span(4)} pt`]] },
  gImage: { text: "Một hình ảnh chiếm bốn cột: các cạnh của nó thẳng hàng với chữ bên cạnh và bên dưới.", facts: () => [['width', `${M.span(4)} pt`]] },
  gHead: { text: "Tiêu đề trải qua cả sáu cột.", facts: () => [['width', `${M.span(6)} pt`]] },
  gText: { text: "Các khối chữ trên hai và ba cột, lần lượt được canh lề.", facts: s => [['alignment', algn(s).name]] },
  rText: { text: `Một đoạn văn giả định gồm ${M.WORDS.length} từ, dàn lại theo độ rộng dòng.`, facts: s => [['lines', `${M.flow(meas(s)).length}`]] },
  ruler: { text: `Số ký tự mỗi dòng. Xanh: ${M.MEASURE.lo} đến ${M.MEASURE.hi}, thoải mái với một cột; ${M.MEASURE.ideal} là lý tưởng (Bringhurst, 1992).`, facts: () => [['comfortable', `${M.MEASURE.lo}–${M.MEASURE.hi}`]] },
  mMark: { text: "Độ rộng dòng: độ dài của dòng chữ.", facts: s => [['now', `${meas(s)} characters`], ['comfortable?', M.inBand(meas(s)) ? 'yes' : 'no']] },
  tFrame: { text: "Một áp phích, 12 nhân 16 đơn vị: một hình ảnh và ba loại chữ, sắp xếp theo bốn cách.", facts: s => [['now', mode(s).name]] },
  tImage: { text: "Một bức ảnh giả định: trời, mặt trời, hai ngọn đồi (ngọn gần có màu tối).", facts: s => [['now', mode(s).name]] },
  tHead: { text: "Tiêu đề, ba từ.", facts: s => [['relationship', mode(s).name], ["điều gì xảy ra", mode(s).text]] },
  tCaption: { text: "Một chú thích: hai dòng ngắn gắn với hình ảnh.", facts: () => [['job', "neo giữ ý nghĩa"]] },
  tBody: { text: "Văn bản chính: ở kiểu chữ bao quanh, nó uốn quanh hình ảnh.", facts: s => [['now', mode(s).name]] },
  scrim: { text: "Lớp nền mờ: một dải tối trong mờ giữ cho chữ dễ đọc trên hình ảnh rối.", facts: () => [['restores', "tương phản sáng tối, hình và nền"]] },
  tGlyphs: { text: "Chữ làm hình: H và o đủ lớn để thành hình thức thị giác chính; bức ảnh nằm trong lòng chữ o.", facts: () => [['dominant', "các mặt chữ"]] },
  aperture: { text: "Khẩu độ: một lỗ mở màu đỏ có đường kính bằng tiêu cự ÷ số f.", facts: s => [['f-number', f(ex(s)[0])], ['area', "tỉ lệ với 1/N²"]] },
  prism: { text: "Ánh sáng thu được, vẽ thành một khối: chiều cao là diện tích khẩu độ, chiều dài là thời gian cửa trập, chiều sâu là ISO.", facts: s => [['settings', `${f(ex(s)[0])}, ${t(ex(s)[1])}, ISO ${ex(s)[2]}`], ['exposure', `EV ${M.EV(ex(s)[0], ex(s)[1]) - Math.log2(ex(s)[2] / 100)} ở ISO 100`]] },
  tile: { text: "Một mảng của bức ảnh: cùng độ sáng ở mọi thiết lập được hiển thị.", facts: () => [['exposure', 'unchanged']] },
  noise: { text: "Nhiễu: đốm ngẫu nhiên tăng lên khi tín hiệu được khuếch đại.", facts: s => [['ISO', `${ex(s)[2]}`]] },
  lensD: { text: "Một máy ảnh với cảm biến full-frame (36 × 24 mm), lấy nét ở 3 m.", facts: s => [['lens', `${dq(s)[0]} mm ở f/${dq(s)[1]}`]] },
  ground: { text: "Mặt đất, đánh dấu bằng mét tính từ máy ảnh.", facts: () => [['axis', `0 đến ${M.DEPTH / 1000} m`]] },
  postsD: { text: "Các cột ở 1.5, 6 và 10 m, phía trước và phía sau chủ thể.", facts: s => { const [fl, N] = dq(s); return M.POSTS.filter(p => p !== M.LENS.s).map(p => [`${p / 1000} m`, M.blur(fl, N, p) <= M.LENS.c ? "trông nét" : 'blurred']); } },
  subject: { text: "Chủ thể, nơi ống kính lấy nét: vòng nhòe của nó là một điểm.", facts: () => [['distance', `${M.LENS.s / 1000} m`]] },
  zone: { text: `Độ sâu trường ảnh: các khoảng cách có vòng nhòe nhỏ hơn ${M.LENS.c} mm.`, facts: s => { const [fl, N] = dq(s), z = DZ(fl, N); return [['near', `${m1(z.near)} m`], ['far', z.far === Infinity ? 'infinity' : `${m1(z.far)} m`]]; } },
  discs: { text: "Vòng nhòe: một điểm ở mỗi khoảng cách lan ra bao xa trên cảm biến (vẽ phóng đại).", facts: s => { const [fl, N] = dq(s); return M.POSTS.map(p => [`${p / 1000} m`, `${M.blur(fl, N, p).toFixed(3)} mm`]); } },
  fan: { text: "Góc nhìn trên chiều rộng 36 mm của khung hình.", facts: s => [['lens', `${dq(s)[0]} mm`], ['angle', `${M.aov(dq(s)[0]).toFixed(1)}°`]] },
  rasterG: { text: `Một đĩa raster: ${M.PX.n} × ${M.PX.n} điểm ảnh, mỗi điểm một màu. Khi phóng to, các điểm ảnh chỉ to ra.`, facts: s => [['zoom', pc(M.zoomAt(M.U(s, 'raster')))], ['pixels', `${M.PX.n ** 2}`]] },
  vectorG: { text: "Một đĩa vector: một đường dẫn kín, được tô màu. Khi phóng to, nó được vẽ lại ở kích thước mới.", facts: s => [['zoom', pc(M.zoomAt(M.U(s, 'raster')))], ['edge', "vẫn mượt"]] },
  anchors: { text: "Bốn điểm neo, mỗi điểm có hai tay nắm định hướng đường cong đi qua nó.", facts: () => [["độ dài tay nắm", `${M.BEZ_K.toFixed(3)} × bán kính`]] },
  printR: { text: `Bản in của một tệp ${loc(M.IMG.w)} × ${loc(M.IMG.h)} điểm ảnh (ảnh giả định).`, facts: s => [['ppi', `${ppi(s)}`], ['print', `${M.printIn(ppi(s)).join(' × ')} in`]] },
  pxgrid: { text: `Lưới điểm ảnh, mỗi ô vuông là ${M.CELL} × ${M.CELL} điểm ảnh. Đỏ: một khối, lớn lên khi ppi giảm.`, facts: s => [["một khối", `rộng ${(M.CELL / ppi(s)).toFixed(2)} in`]] },
  ruler2: { text: "Một thước đo bằng inch, ở kích thước thật của bản in.", facts: () => [['marks', "mỗi 5 in"]] },
  typeL: { text: "Lớp chữ, ở trên cùng: tiêu đề, với khoảng trống trong suốt xung quanh.", facts: () => [['opacity', '100%']] },
  photoL: { text: "Lớp ảnh, hiện qua mặt nạ của nó.", facts: s => [['revealed', pc(shown(s))]] },
  bgL: { text: "Lớp nền, ở dưới cùng của chồng lớp.", facts: () => [['opacity', '100%']] },
  maskL: { text: "Mặt nạ lớp: trắng làm lộ bức ảnh, đen che đi, xám che một phần. Các điểm ảnh bị ẩn được giữ lại, không bị xóa.", facts: s => [["ảnh được làm lộ", pc(shown(s))]] },
  prints: { text: "Ba bản in. In nổi và in lõm là ảnh gương của bản in; bản in lụa đọc cùng chiều với khuôn của nó.", facts: () => [['mirrored', "in nổi, in lõm"], ["không bị lật gương", "in lụa"]] },
  relief: { text: "Một khối in nổi: bề mặt nổi nhận mực; các vùng bị khoét đi in ra màu trắng của giấy.", facts: s => [['now', M.printStep(M.U(s, 'print'))]] },
  intaglio: { text: "Một tấm in lõm: mực nằm trong các rãnh khắc; bề mặt đã lau in ra màu trắng.", facts: s => [['now', M.printStep(M.U(s, 'print'))]] },
  screen: { text: "Một khung lụa: một khuôn (xanh) trên lưới trong khung; dao gạt đẩy mực qua lưới hở xuống giấy bên dưới.", facts: s => [['now', M.printStep(M.U(s, 'print'))]] },
  collage: { text: "Cắt dán: giấy cắt, một tờ giấy lụa trong mờ, dán chồng lên nhau trên một nền.", facts: () => [["xây từ", "lớp, độ mờ đục, đặt cạnh nhau"]] },
};
