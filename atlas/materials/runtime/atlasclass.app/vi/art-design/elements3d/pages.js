// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the CED's own words (AP Art and Design Course and
// Exam Description, effective Fall 2026), with the spaces its text extraction lost put back.
import * as M from './model.js';
import { ST } from './world.js';

const { pc } = M;
const n0 = n => n.toLocaleString('en-US');
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const EL = M.ELEMENTS, PR = M.PRINCIPLES, F = M.FRAME, SP = M.SPACE, LY = M.LAYER, TX = M.TEX;
const SPACE_MAX = M.voidShare(SP.wMax), RING = M.frameSection(0), BARS = M.frameSection(F.s / 2);
const elTable = `<table class="data"><tr><th></th><th>yếu tố</th><th>trong hình</th></tr>${[
  "một quả cầu trên bệ", "một sợi dây vẽ xuyên qua không gian", "một hình vuông phẳng nằm xuống", "một tấm mỏng dựng đứng", "bốn tấm ván xếp chồng",
  "một khối lập phương", "một khung hở quanh khoảng không trống", "một khối đặc nặng màu tối", "một chiếc vòng quanh lỗ của nó", "những gờ có thể sờ thấy",
  "một khối lập phương màu xanh", "bốn bậc, từ sáng đến tối", "một tấm che khuất quả cầu", "một tấm trong để thấy quả cầu", "một cánh quạt đang quay",
].map((d, i) => `<tr><td>${i + 1}</td><td>${EL[i]}</td><td>${d}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Chương 1", title: "Các yếu tố của thiết kế 3-D", sub: "điểm, nét, mặt phẳng, khối, thể tích, khối lượng và không gian",
    body: `
      <p class="lede">A drawing sits on a flat surface and is seen from one place. A sculpture stands in the same room as you: it has a back, it takes up space, and you have to move to see all of it.</p>
      <p>The CED names the parts of the visual language you are scored on in the 3-D portfolio:</p>
      ${q(`Kỹ năng 3-D: vận dụng các yếu tố và nguyên lý ba chiều—${M.CED_3D}`, 'CED')}
      <p>Before the semicolon are the <b>elements</b> (${EL.length} of them), the raw parts a work is made of. After it are the <b>principles</b> (${PR.length}), the ways those parts are arranged; they are Chapter 2. Set the list beside the 2-D portfolio's and three elements are new: <b>${M.ADDED.join('</b>, <b>')}</b>. They are what 3-D adds: a form holds space, has weight, and has space around and through it.</p>
      <ul>
        <li><b>In the round</b>: a freestanding work, finished on every side, meant to be walked around.</li>
        <li><b>Relief</b>: forms raised from a background plane, seen from the front. In <b>high relief</b> they stand far out (half a cylinder, half a ball); in <b>low relief</b> (bas-relief) they barely rise.</li>
      </ul>
      <p>In the figure, a viewer (blue) walks all the way round a form in the round, and it changes at every step: the red ring is a hole from the side and a thin edge from the front. The second viewer can only pace in front of the relief. One photograph cannot show a form in the round, which is why the Selected Works asks for two views of each work.</p>`,
    cam: { target: [ST.round - 0.6, 2.4, 0], az: -14, el: 14, dist: 50 }, lit: 'inround', look: {}, scene: 'round',
    fig: "Tượng tròn và phù điêu",
  },
  {
    kicker: '1.1', title: "Điểm và nét", sub: "nét thật, nét ngầm và nét viền; vẽ bằng dây trong không gian",
    body: `
      <p class="lede">Một <b>điểm</b> là một vị trí: nơi một nét bắt đầu, dừng lại, đổi hướng hay gặp một nét khác. Một <b>nét</b> là một điểm đã chuyển động, và trong 3-D nó là một vật có thật: một sợi dây, một thanh, một cạnh, một sợi chỉ.</p>
      <ul>
        <li><b>Nét thật</b>: một nét vật lý, như dây uốn, que, sợi dây thừng hay thanh hàn. Nó có chiều dài và hầu như không có độ dày, nên đánh dấu không gian mà không lấp đầy nó.</li>
        <li><b>Nét ngầm</b>: một nét do mắt người xem tự bổ sung, nối những vật riêng rẽ nằm thẳng hàng (một hàng hạt, một ánh nhìn, một cử chỉ chỉ hướng).</li>
        <li><b>Nét viền</b>: cạnh nơi một khối quay khuất khỏi bạn. Nó dịch chuyển khi bạn đi, vì từ mỗi phía, cạnh mà bạn thấy là một phần khác của bề mặt.</li>
      </ul>
      <p>Trong hình, một sợi dây đỏ tự vẽ mình xuyên qua không gian rồi thu về; hai điểm đỏ đánh dấu hai đầu của nó. Ở phía trước, ${M.LINE.beads} hạt xanh trên các chốt không hề chạm nhau, nhưng bạn đọc chúng như một nét đi lên: đó là nét ngầm.</p>
      <p>Alexander Calder làm những hình người bằng dây vào thập niên 1920 và 1930, được mô tả là những bức vẽ trong không gian; năm 1931 Marcel Duchamp đặt tên <i>mobile</i> cho các tác phẩm chuyển động của ông. Trong bài của bạn, hãy thử uốn một sợi dây thành một hình mà không cắt nó, và chụp ảnh nó trước một bức tường trơn để nét hiện rõ.</p>`,
    cam: { target: [ST.line, 2.4, 0], az: -10, el: 12, dist: 30 }, lit: 'wire', look: {}, scene: 'line',
    fig: "Một nét vẽ xuyên qua không gian",
  },
  {
    kicker: '1.2', title: "Hình và mặt phẳng", sub: "một tấm phẳng được uốn, gấp và khoét rãnh",
    body: `
      <p class="lede">Một <b>hình</b> là một vùng phẳng có đường viền: một hình vuông, một chiếc lá, một hình cắt. Một <b>mặt phẳng</b> là một bề mặt phẳng trong không gian, một hình làm bằng vật liệu (bìa cứng, kim loại tấm, ván ép, giấy) có mặt trước, mặt sau và các cạnh.</p>
      <p>Một mặt phẳng nằm phẳng vẫn gần như một bức vẽ. Nó trở thành 3-D khi bạn biến đổi nó:</p>
      <ul>
        <li><b>Uốn</b> nó thành đường cong, và nó tự đứng được và bao lấy không gian ở một phía.</li>
        <li><b>Gấp</b> nó theo một nếp, và hai nửa gặp nhau ở một góc; mỗi nếp gấp thêm một cạnh được đọc như một nét.</li>
        <li><b>Khoét rãnh</b> hai mặt phẳng (mỗi tấm cắt một nửa, từ hai phía ngược nhau) và chúng trượt vào nhau thành hình chữ thập tự đứng được không cần keo.</li>
      </ul>
      <p>Trong hình, một tấm cong đứng ở bên trái; ở giữa, một tấm đỏ gấp đến ${M.FOLD.max}° theo nếp của nó rồi phẳng ra lại; ở bên phải, mặt phẳng xanh rơi xuống mặt phẳng trắng, rãnh vào rãnh. Một bài nghiên cứu mặt phẳng (giấy gấp, bìa khoét rãnh) là cách nhanh và rẻ để thử một hình khối trước khi làm lớn.</p>`,
    cam: { target: [ST.plane, 1.8, 0], az: -20, el: 18, dist: 34 }, lit: 'fold', look: {}, scene: 'plane',
    fig: "Một mặt phẳng được uốn, gấp và khoét rãnh",
  },
  {
    kicker: '1.3', title: "Khối và thể tích", sub: "khối kín và khối hở, hình học và hữu cơ",
    body: `
      <p class="lede">Một <b>khối</b> là một vật ba chiều có chiều cao, chiều rộng và chiều sâu. <b>Thể tích</b> là lượng không gian mà một khối chiếm hoặc bao lấy.</p>
      <ul>
        <li><b>Khối kín</b>: có bề mặt ngoài liên tục; mắt không nhìn vào hay xuyên qua được (một khối lập phương, một hòn đá).</li>
        <li><b>Khối hở</b>: không gian đi vào và xuyên qua nó; nó được tạo bởi các cạnh, thanh hay khe hở (một khung, một cái lồng, một bức vẽ bằng dây).</li>
        <li><b>Khối hình học</b>: đo đạc được và đều đặn: khối lập phương, hình trụ, hình nón, hình cầu.</li>
        <li><b>Khối hữu cơ</b>: không đều và uyển chuyển, như những vật đã lớn lên: sỏi, xương, vỏ sò.</li>
      </ul>
      <p>Trong hình, ba tác phẩm xoay trên bệ: một khối lập phương hình học kín, một khối hữu cơ kín và một khối hở gồm mười hai cạnh. Cả ba vừa trong cùng một chiếc hộp tưởng tượng. Không gian đỏ lấp đầy khối hở: một khối lập phương ${M.FORM.side} cm bao lấy ${M.FORM.side} × ${M.FORM.side} × ${M.FORM.side} = ${n0(M.FORM_VOL)} cm³ dù nó đặc hay chỉ có các cạnh. Thể tích là không gian được xác định; bao nhiêu phần trong đó là vật liệu thì gọi là khối lượng, ở trang sau.</p>`,
    cam: { target: [ST.form, 2, 0], az: -8, el: 16, dist: 40 }, lit: 'volume', look: {}, scene: 'form',
    fig: "Khối kín, khối hở và thể tích được bao",
  },
  {
    kicker: '1.4', title: "Khối lượng", sub: "độ đồ sộ, mật độ và cảm giác nặng",
    body: `
      <p class="lede"><b>Khối lượng</b> là lượng vật liệu đặc mà một khối có và nó trông nặng đến đâu: độ đồ sộ của nó. Hai tác phẩm có thể bao cùng một thể tích mà khối lượng rất khác nhau.</p>
      <p>Trong hình, một khối đặc (đỏ) và một khung (xanh) có cùng kích thước bên ngoài: ${F.s} cm mỗi cạnh. Một lát cắt đi vào từ phía trước rồi lùi lại, cho thấy bên trong ở mỗi độ sâu. Khối đặc là vật liệu suốt từ ngoài vào trong. Khung gồm mười hai thanh vuông ${F.t} cm, tổng cộng ${n0(M.FRAME_VOL)} cm³ vật liệu, chỉ ${pc(M.FRAME_SHARE)} trong ${n0(M.FORM_VOL)} cm³ của khối đặc. Một lát cắt qua mặt của nó cho thấy một vòng (${pc(RING)} của hình vuông); một lát cắt qua giữa cho thấy bốn đầu thanh (${pc(BARS)}).</p>
      <ul>
        <li><b>Trọng lượng thực</b> phụ thuộc vào vật liệu: cùng một khối bằng xốp, gỗ hay đồng thanh.</li>
        <li><b>Trọng lượng cảm nhận</b> là điều mắt đọc ra: khối tối, đặc, kín, thấp trông nặng; khối sáng, hở, nâng cao hay thủng lỗ trông nhẹ, dù nặng bao nhiêu.</li>
      </ul>
      <p>Khi viết về một tác phẩm, hãy gọi tên khối lượng bạn muốn nói: “một khối đặc, kín, tạo cảm giác nặng” nói được nhiều hơn “một khối”.</p>`,
    cam: { target: [ST.mass - 0.4, 2, 0], az: -24, el: 18, dist: 30 }, lit: 'solid', look: {}, scene: 'mass',
    fig: "Cùng thể tích, khác khối lượng",
  },
  {
    kicker: '1.5', title: "Không gian chiếm chỗ và không chiếm chỗ", sub: "không gian dương và âm, khoảng rỗng và lỗ hở",
    body: `
      <p class="lede">Một tác phẩm 3-D có hai loại không gian. <b>Không gian chiếm chỗ</b> (không gian dương) là nơi có vật liệu. <b>Không gian không chiếm chỗ</b> (không gian âm) là không gian xung quanh, giữa các phần và xuyên qua nó, và nó cũng là một phần của tác phẩm.</p>
      <ul>
        <li>Một <b>khoảng rỗng</b> là một lỗ hở xuyên suốt một khối: mắt nhìn xuyên qua và thấy những gì ở phía sau.</li>
        <li>Những khoảng <b>giữa</b> các phần (hai khối gần chạm nhau) và <b>quanh</b> một tác phẩm (hình bóng của nó trên nền căn phòng) cũng do nghệ sĩ tạo hình, như các phần đặc.</li>
      </ul>
      <p>Trong hình, một khối ${SP.side} cm mở ra một khoảng rỗng vuông lớn dần đến ${SP.wMax} cm bề ngang rồi khép lại. Khi rộng nhất, lỗ hở là ${SP.wMax} × ${SP.wMax} = ${SP.wMax * SP.wMax} cm² trong mặt trước ${SP.side} × ${SP.side} = ${SP.side * SP.side} cm²: ${pc(SPACE_MAX)} của mặt trước không chiếm chỗ, ${pc(1 - SPACE_MAX)} chiếm chỗ.</p>
      <p>Năm 1931, Barbara Hepworth khoét một lỗ xuyên qua một bức tượng đẽo nhỏ (<i>Pierced Form</i>); khối đục lỗ trở thành trọng tâm trong sáng tác của bà và về sau là của Henry Moore. Hãy thử với một khối thạch cao hoặc xốp: khoét một lỗ, rồi chụp ảnh tác phẩm từ góc mà khoảng rỗng thẳng hàng với mắt bạn.</p>`,
    cam: { target: [ST.space, 2.6, 0], az: -16, el: 10, dist: 26 }, lit: 'unoccupied', look: {}, scene: 'space',
    fig: "Một khoảng rỗng xuyên qua một khối",
  },
  {
    kicker: '1.6', title: "Lớp", sub: "các phần xếp chồng, các phần chồng lên nhau",
    body: `
      <p class="lede">Một <b>lớp</b> là một tầng của một tác phẩm được dựng theo tầng: một lát bìa trong một chồng, một hàng gạch, một tấm phủ lên tấm khác.</p>
      <ul>
        <li><b>Các phần xếp chồng</b>: cắt đường viền của từng lát từ vật liệu phẳng rồi xếp chồng lên; các cạnh của lát bậc thang lên hình khối như đường đồng mức trên bản đồ.</li>
        <li><b>Các lớp chồng nhau</b>: mặt phẳng hoặc tấm đặt cái này trước cái kia, để người xem nhìn xuyên qua hoặc vượt qua một lớp tới lớp kế tiếp.</li>
        <li>In 3-D dựng một hình khối cũng theo cách ấy, từng lớp mỏng một.</li>
      </ul>
      <p>Trong hình, ${LY.n} tấm ván dày ${LY.th} mm rơi xuống từng tấm một (đỏ khi đang rơi) thành một mái vòm cao ${LY.n} × ${LY.th} = ${M.LAYER_H} mm. Bán kính của chúng nhỏ dần từ ${M.LAYER_R[0]} cm đến ${M.LAYER_R[LY.n - 1]} cm, và các cạnh bậc thang cho thấy hình khối đã được làm thế nào: các lớp vừa là cấu trúc vừa là vẻ ngoài.</p>`,
    cam: { target: [ST.layer, 2, 0], az: -10, el: 18, dist: 26 }, lit: 'layers', look: {}, scene: 'layer',
    fig: "Các lớp xếp chồng thành một khối",
  },
  {
    kicker: '1.7', title: "Kết cấu", sub: "chất cảm thật và chất cảm ngầm",
    body: `
      <p class="lede"><b>Chất cảm</b> là đặc tính của một bề mặt: thô, nhẵn, có gờ, mềm, bóng.</p>
      <ul>
        <li><b>Chất cảm thật</b> có mặt về mặt vật lý: bạn có thể sờ thấy bằng đầu ngón tay (rãnh khắc, đất sét cào, sợi dệt, gỉ sét).</li>
        <li><b>Chất cảm ngầm</b> chỉ nhìn thấy: một bề mặt nhẵn được vẽ, in hay tráng men trông như có chất cảm.</li>
      </ul>
      <p>Trong hình, một kim dò (đỏ) chạy qua hai bề mặt cùng bề rộng, ${TX.ridges} gờ trong ${M.TEX_W} mm. Ở bên trái, các gờ thật ${TX.r} mm nâng nó lên ${TX.r} mm rồi thả xuống; đường vết ở trên (vẽ cao gấp ${TX.trace}×) ghi lại từng chỗ gồ. Ở bên phải, cũng các gờ ấy chỉ được vẽ lên, và đường vết phẳng: mắt đọc ra chất cảm mà ngón tay không tìm thấy.</p>
      <p>Chất cảm trong 3-D còn đổi theo ánh sáng: chất cảm thật đổ những cái bóng nhỏ xíu, nên hãy chụp tác phẩm có chất cảm với ánh sáng từ một bên, đừng chiếu thẳng.</p>`,
    cam: { target: [ST.texture, 2, 0], az: -8, el: 24, dist: 28 }, lit: 'actual', look: {}, scene: 'texture',
    fig: "Chất cảm sờ thấy và chất cảm nhìn thấy",
  },
  {
    kicker: '1.8', title: "Màu sắc và sắc độ", sub: "màu cục bộ, và sắc độ khi một khối xoay về phía ánh sáng",
    body: `
      <p class="lede"><b>Màu sắc</b> là sắc (đỏ, xanh) cùng với cường độ của nó. <b>Sắc độ</b> là độ sáng hay tối của nó. Trên một khối 3-D, sắc độ không chỉ do vẽ: ánh sáng tạo ra nó.</p>
      <ul>
        <li><b>Màu cục bộ</b>: màu của chính vật liệu hay lớp sơn, đất sét đỏ, thạch cao trắng, đồng xanh.</li>
        <li>Một mặt quay về phía ánh sáng thì sáng; một mặt quay đi thì tối. Khi một khối xoay, mỗi mặt chạy qua cả dải sắc độ của nó trong khi màu cục bộ vẫn giữ nguyên.</li>
      </ul>
      <p>Trong hình, một khối lập phương trắng và một khối đỏ xoay một vòng dưới ánh sáng cố định (mũi tên xanh). Mặt A bắt đầu hướng về phía bạn, lệch ${M.faceOff(0)}° so với ánh sáng, ở mức ${pc(M.faceValue(0))} độ sáng nhất của nó; khi quay vuông góc với ánh sáng thì nó sáng nhất, và khi quay đi thì tối nhất. Khối đỏ đỏ suốt: một màu cục bộ, nhiều sắc độ. Thang sắc độ ở phía sau chạy từ sáng đến tối trong bốn bậc.</p>
      <p>Vì vậy, lựa chọn màu trong 3-D gồm màu của chính vật liệu, mọi lớp bề mặt bạn thêm (sơn, men, lớp gỉ phủ) và nơi ánh sáng sẽ rơi xuống khi tác phẩm được trưng bày và chụp ảnh.</p>`,
    cam: { target: [ST.value, 1.8, 1], az: -6, el: 14, dist: 32 }, lit: 'redCube', look: {}, scene: 'value',
    fig: "Một màu cục bộ, nhiều sắc độ",
  },
  {
    kicker: '1.9', title: "Độ đục và độ trong suốt", sub: "bề mặt che giấu điều gì và cho thấy điều gì",
    body: `
      <p class="lede"><b>Độ đục</b> là mức một vật liệu chắn ánh sáng và tầm nhìn. Vật liệu <b>đục</b> (gỗ, đất sét, kim loại) che khuất những gì phía sau; vật liệu <b>mờ đục</b> (acrylic mờ, giấy lụa, vải mỏng) cho ánh sáng đi qua nhưng làm nhòe những gì phía sau; vật liệu <b>trong suốt</b> (kính trong, acrylic trong, nước) cho bạn nhìn thẳng xuyên qua.</p>
      <p>Trong hình, các thành của một chiếc hộp mờ dần từ đục hoàn toàn đến đục ${pc(M.OPA.lo)} rồi trở lại. Một khối đỏ bên trong lúc đầu bị che khuất, rồi thoáng thấy, rồi hiện rõ. Bản thân khối không đổi gì: chỉ có điều bề mặt quanh nó để lộ ra thay đổi.</p>
      <ul>
        <li>Các lớp trong suốt và mờ đục cho người xem thấy nhiều độ sâu cùng lúc, và để ánh sáng đi qua, nhuộm màu cho không gian.</li>
        <li>Một lớp vỏ đục có thể giữ kín bên trong, và một lỗ hở trên đó (khoảng rỗng, ô cửa) quyết định điều gì được nhìn thấy.</li>
      </ul>
      <p>Khi chụp ảnh tác phẩm mờ đục, hãy chiếu sáng từ phía sau hoặc từ bên cạnh để ánh sáng xuyên qua hiện ra.</p>`,
    cam: { target: [ST.opacity, 2, 0], az: -14, el: 14, dist: 26 }, lit: 'walls', look: {}, scene: 'opacity',
    fig: "Từ đục đến trong suốt",
  },
  {
    kicker: '1.10', title: "Thời gian", sub: "tác phẩm chuyển động, tác phẩm phù du và tác phẩm trình diễn; lộ trình đi của người xem",
    body: `
      <p class="lede"><b>Thời gian</b> là yếu tố mà tác phẩm 3-D dùng một cách tự nhiên nhất, vì người xem gặp nó theo thời gian.</p>
      <ul>
        <li>Tác phẩm <b>chuyển động</b> thì cử động: nhờ gió, nước, động cơ hay một cú chạm. Trong hình, một cánh quạt đỏ quay một vòng sau mỗi ${M.TIME.vane} s.</li>
        <li>Tác phẩm <b>phù du</b> được làm ra để biến đổi hoặc biến mất: băng, cát, lá, thức ăn, một nét phấn dưới mưa. Trong hình, một khối băng tan cho đến khi chỉ còn ${pc(1 - M.TIME.melt)}. Andy Goldsworthy làm những tác phẩm ngoài trời từ băng, lá và đá, chúng tan, bay mất hoặc mục rữa; nhiều tác phẩm chỉ còn lại qua ảnh của ông.</li>
        <li><b>Trình diễn và sắp đặt</b> diễn ra khi người xem có mặt, và lộ trình của người xem trong đó là một phần của tác phẩm.</li>
        <li>Ngay cả một tác phẩm tĩnh cũng cần thời gian để xem: vòng đi quanh một tượng tròn (hình mở đầu) là một chuỗi các góc nhìn.</li>
      </ul>
      <p>CED chấp nhận ảnh tĩnh trích từ video hoặc phim cho tác phẩm 3-D. Với một tác phẩm chuyển động hay tan chảy, hãy chọn những ảnh cho thấy sự thay đổi: một ảnh trước và một ảnh sau, hoặc tác phẩm ở hai thời điểm của chuyển động.</p>`,
    cam: { target: [ST.time - 0.4, 2.6, 0], az: -8, el: 12, dist: 34 }, lit: 'vane', look: {}, scene: 'time',
    fig: "Một tác phẩm chuyển động, một tác phẩm tan chảy",
  },
  {
    kicker: '1.11', title: "Mười lăm yếu tố, và chúng được chấm ở đâu", sub: "minh chứng trực quan về kỹ năng 3-D",
    body: `
      <p class="lede">The ${EL.length} elements the CED lists, each as a small work. In the figure each in turn steps up on a red plinth.</p>
      ${elTable}
      <p>The elements are not a checklist to tick in one work: they are the vocabulary for describing and making decisions. They are scored as visual evidence of 3-D skills, in row D of the Sustained Investigation and criterion B of the Selected Works:</p>
      ${q("Minh chứng trực quan về kỹ năng 2-D/3-D/Vẽ ở mức sơ đẳng và trung bình. · Minh chứng trực quan về kỹ năng 2-D/3-D/Vẽ ở mức trung bình và tốt. · Minh chứng trực quan về kỹ năng 2-D/3-D/Vẽ ở mức tốt và nâng cao.", "Sustained Investigation, hàng D, số điểm 1 · 2 · 3")}
      <p>The CED lists what making skilled work includes: selecting specific skills to develop, developing them through practice, experimentation and revision, and identifying them in a work with visual evidence from the work. In practice: name the element you are working on (“the void”, “the layers”), make it visible, and show it in your images.</p>`,
    cam: { target: [ST.sampler, 0.6, 0.4], az: -4, el: 38, dist: 46 }, lit: 'elements', look: {}, scene: 'sampler',
    fig: "Mười lăm yếu tố",
  },
];

const deg = s => Math.round(M.faceAz(M.clk(s, 'value')));
export const PLATES = {
  gallery: { text: "Sàn căn phòng: tác phẩm dùng chung nó với người xem.", facts: () => [['viewers', '2']] },
  relief: { text: "Một phù điêu: các khối nổi lên từ một mặt phẳng nền, làm để nhìn từ phía trước. Phù điêu cao nhô ra xa; phù điêu thấp chỉ nổi lên rất ít.", facts: () => [["nhìn từ", "phía trước"], ['back', "gắn vào mặt phẳng"]] },
  inround: { text: "Một khối tượng tròn: đứng tự do và hoàn thiện ở mọi phía. Từ bên cạnh, chiếc vòng là một cái lỗ; từ phía trước, là một cạnh mỏng.", facts: s => [["người xem ở", `${Math.round(M.viewAz(M.U(s, 'round')))}°`]] },
  viewer: { text: "Những người xem: một người đi trọn một vòng quanh tượng tròn; người kia chỉ đi đi lại lại trước tấm phù điêu.", facts: s => [['walk', `${Math.round(M.viewAz(M.U(s, 'round')))}° trên 360°`], ["một vòng", `${M.RUN.round} s`]] },
  wire: { text: "Một nét thật: sợi dây có chiều dài và hầu như không có độ dày, đánh dấu không gian mà không lấp đầy nó.", facts: s => { const l = M.lineU(M.U(s, 'line')); return [['drawn', pc(l.head - l.tail)]]; } },
  points: { text: "Các điểm: nơi nét bắt đầu và nơi đầu mút của nó đang ở.", facts: () => [['points', '2']] },
  beads: { text: "Một nét ngầm: những hạt riêng rẽ nằm thẳng hàng, được mắt nối lại.", facts: () => [['beads', `${M.LINE.beads}`], ['touching', 'none']] },
  bent: { text: "Một mặt phẳng uốn cong: khi cong, nó tự đứng được và giữ không gian ở phía trong.", facts: () => [['joins', 'none']] },
  fold: { text: "Một mặt phẳng gấp: một nếp gấp, hai nửa gặp nhau ở một góc. Nếp gấp được đọc như một nét.", facts: s => [['fold', `${Math.round(M.foldDeg(M.U(s, 'plane')))}°`], ['most', `${M.FOLD.max}°`]] },
  slot: { text: "Các mặt phẳng khoét rãnh: mỗi tấm cắt một nửa từ hai cạnh đối nhau, nên chúng trượt vào nhau thành hình chữ thập không cần keo.", facts: s => [['engaged', pc(M.slotU(M.U(s, 'plane')))]] },
  closed: { text: "Các khối kín: bề mặt ngoài liên tục. Khối lập phương là hình học; khối giống viên sỏi là hữu cơ.", facts: () => [['size', `${M.FORM.side} cm`]] },
  frame: { text: "Một khối hở: mười hai cạnh và không có mặt; không gian đi xuyên qua nó.", facts: () => [['edges', '12']] },
  volume: { text: "Thể tích: không gian mà khối hở bao lấy, bằng với khối lập phương đặc.", facts: s => [['filled', `${n0(Math.round(M.FORM_VOL * M.formFill(M.U(s, 'form'))))} cm³`], ['whole', `${n0(M.FORM_VOL)} cm³`]] },
  section: { text: "Lát cắt: nó đi vào từ mặt trước, cho thấy bên trong mỗi khối ở độ sâu đó.", facts: s => { const z = M.cutZ(M.clk(s, 'mass')); return [['depth', `${Math.round(z)} cm`], ['solid', "100% vật liệu"], ['frame', pc(M.frameSection(z))]]; } },
  solid: { text: "Một khối đặc: vật liệu suốt từ ngoài vào trong. Toàn là khối lượng.", facts: () => [['material', `${n0(M.FORM_VOL)} cm³`]] },
  lattice: { text: "Một khung các thanh vuông: cùng kích thước bên ngoài, khối lượng bằng một phần mười.", facts: () => [['bars', `12, ${F.t} cm vuông`], ['material', `${n0(M.FRAME_VOL)} cm³`], ["của khối đặc", pc(M.FRAME_SHARE)]] },
  occupied: { text: "Không gian chiếm chỗ: nơi có vật liệu của khối.", facts: s => [['occupied', pc(1 - M.voidShare(M.voidW(M.U(s, 'space'))))]] },
  unoccupied: { text: "Không gian không chiếm chỗ: khoảng rỗng xuyên qua khối, là một phần của hình khối dù ở đó không có gì.", facts: s => { const w = M.voidW(M.U(s, 'space')); return [['opening', `${w.toFixed(1)} cm vuông`], ["của mặt trước", pc(M.voidShare(w))]]; } },
  layers: { text: "Các lớp: những tấm ván cắt thành vòng tròn nhỏ dần và xếp chồng; các cạnh bậc thang cho thấy hình khối đã được làm thế nào.", facts: s => { const k = M.layersDown(M.U(s, 'layer')); return [['placed', `${k} of ${LY.n}`], ['height', `${k * LY.th} mm`]]; } },
  stylus: { text: "Kim dò, như đầu ngón tay: nó chỉ nhô lên ở nơi bề mặt thật sự nhô lên. Đường vết phía trên ghi lại độ cao của nó.", facts: s => { const x = M.stylusX(M.clk(s, 'texture')); return [['along', `${Math.round(x)} mm`], ['height', `${M.texH(x).toFixed(1)} mm`]]; } },
  actual: { text: "Chất cảm thật: những gờ thật mà bạn sờ thấy được.", facts: () => [['ridges', `${TX.ridges}`], ['each', `cao ${TX.r} mm`]] },
  implied: { text: "Chất cảm ngầm: cũng những gờ ấy nhưng chỉ vẽ lên. Bề mặt nhẵn.", facts: () => [['height', "0 mm"]] },
  scale: { text: "Một thang sắc độ: từ sáng đến tối trong bốn bậc.", facts: () => [['steps', '4']] },
  whiteCube: { text: "Một khối lập phương trắng: không có sắc, nên chỉ có sắc độ thay đổi khi nó xoay.", facts: s => [['turned', `${deg(s)}°`], ["mặt A", pc(M.faceValue(deg(s)))]] },
  redCube: { text: "Một khối lập phương đỏ: màu cục bộ của nó là đỏ ở mọi mặt; sắc độ của mỗi mặt đổi khi nó quay về phía hoặc quay khỏi ánh sáng.", facts: s => [['turned', `${deg(s)}°`], ["mặt A so với ánh sáng", `${M.faceOff(deg(s))}°`], ["sắc độ mặt A", pc(M.faceValue(deg(s)))]] },
  light: { text: "Ánh sáng: cố định, từ phía trước bên trái. Mỗi mặt được chiếu sáng theo mức nó hướng thẳng về phía ánh sáng.", facts: () => [['moves', 'never']] },
  inner: { text: "Khối bên trong: không bao giờ thay đổi. Chỉ có các thành xung quanh đổi.", facts: () => [['parts', "một cái trống và một quả cầu"]] },
  walls: { text: "Các thành: một vật liệu có độ đục thay đổi, từ đục qua mờ đục đến gần như trong suốt.", facts: s => { const o = M.wallOpacity(M.clk(s, 'opacity')); return [['opacity', pc(o)], ['', M.opaWord(o)]]; } },
  vane: { text: "Một tác phẩm chuyển động: một cánh quạt trên trục, đang quay.", facts: () => [["một vòng", `${M.TIME.vane} s`]] },
  ice: { text: "Một tác phẩm phù du: một khối băng đang tan vào khay.", facts: s => [['left', pc(M.iceLeft(M.U(s, 'time')))]] },
  elements: { text: 'The fifteen elements, in the CED’s order, each as a small work.', facts: s => [['now', `${M.sampleAt(s) + 1}. ${EL[M.sampleAt(s)]}`]] },
};
