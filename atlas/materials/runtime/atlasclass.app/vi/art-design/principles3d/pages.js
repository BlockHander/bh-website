// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the CED's own words (AP Art and Design Course
// and Exam Description, effective Fall 2026). The CED lists the principles without defining them: the one-line
// meanings here are the book's, in the ordinary studio sense.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const n0 = n => Math.round(n).toLocaleString('en-US');
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const Q = M.MAQ, K = Q.k, BIG = M.scaled(K), MB = M.MOB, T = M.TIP;
const sumTable = `<table class="data"><tr><th>nguyên lý</th><th>nó là gì</th><th>nó thể hiện trong 3-D như thế nào</th></tr>${M.PRINCIPLES.map(p => `<tr><td><b>${p.name}</b></td><td>${p.gloss}</td><td>${p.how}</td></tr>`).join('')}</table>`;
const scaleTable = `<table class="data"><tr><th></th><th>maquette</th><th>×${K}</th><th>hệ số</th></tr><tr><td>chiều cao</td><td>${n0(100 * Q.h)} cm</td><td>${f1(BIG.h)} m</td><td>×${K}</td></tr><tr><td>bề mặt</td><td>${M.MAQ_AREA.toFixed(3)} m²</td><td>${f1(BIG.area)} m²</td><td>×${K * K}</td></tr><tr><td>thể tích, trọng lượng</td><td>${Q.kg} kg</td><td>${n0(BIG.kg)} kg</td><td>×${n0(K ** 3)}</td></tr></table>`;
const comAt = L => f1(M.comX(L)), MIDL = (T.from + M.TIP_L) / 2;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Các nguyên lý của thiết kế 3-D", sub: "thống nhất, nhịp điệu, cân bằng, tỉ lệ kích cỡ và thứ bậc",
    body: `
      <p class="lede">Các yếu tố là thứ mà một tác phẩm điêu khắc được làm từ đó: nét, mặt phẳng, khối, khối lượng, không gian. Các nguyên lý là cách sắp xếp những phần ấy, và chính sự sắp xếp là điều người xem thực sự phản ứng.</p>
      <p>Trong hình, cùng ${M.COMPOSE.parts} hình khối ấy nằm rải rác trên một cái bệ, rồi gom lại thành một bố cục: ${M.COMPOSE.cubes} khối lập phương thành hàng (lặp lại), một mặt phẳng đặt vắt ngang qua chúng với một quả cầu ở đầu xa (cân bằng), và một cột đỏ cao mà mắt nhìn tới đầu tiên (nhấn mạnh). Không có gì được thêm vào. Chỉ có sự sắp xếp thay đổi.</p>
      <p>CED gọi tên các yếu tố và các nguyên lý trong cùng một danh sách, như những kỹ năng mà một hồ sơ 3-D thể hiện:</p>
      ${q(`Kỹ năng 3-D: vận dụng các yếu tố và nguyên lý ba chiều—${M.CED_LIST}`, 'CED')}
      <p>Mười ba mục sau dấu chấm phẩy là các nguyên lý, và chương này đi qua chúng từng cái một: thống nhất và đa dạng, nhịp điệu và lặp lại, chuyển động, tỉ lệ, kích cỡ, cân bằng (thị giác và vật lý), nhấn mạnh và tương phản, liên kết, đặt cạnh nhau và thứ bậc.</p>
      <p>Chúng được tính điểm. Trong Sustained Investigation, hàng D (kỹ năng 2-D/3-D/Vẽ) chiếm ${pc(M.ROW_D.weight)} của phần này, và trong Selected Works, tiêu chí B yêu cầu minh chứng trực quan về kỹ năng 3-D. Không có bài kiểm tra viết về từ vựng: bằng chứng nằm trong tác phẩm và trong các bức ảnh chụp nó.</p>`,
    cam: { target: [ST.compose, 2.0, 0], az: -14, el: 16, dist: 44 }, lit: 'col', look: {}, scene: 'compose',
    fig: "Cùng những hình khối, được sắp xếp",
  },
  {
    kicker: '2.1', title: "Thống nhất và đa dạng", sub: "một tổng thể, sống động nhờ sự khác biệt",
    body: `
      <p class="lede"><b>Thống nhất</b> là cảm giác rằng các phần thuộc về một tác phẩm. <b>Đa dạng</b> là sự khác biệt giữ cho tác phẩm ấy thú vị. Hai điều kéo ngược nhau, và một tác phẩm mạnh giữ được cả hai.</p>
      <p>Hình chạy một vòng qua ba trạng thái, với ${M.UNITY.n} đơn vị trên một lưới:</p>
      <ul>
        <li><b>Thống nhất không đa dạng:</b> chín khối giống hệt nhau. Có trật tự, và nhàm: mắt nhìn một lần là hết rồi bỏ đi.</li>
        <li><b>Thống nhất trong đa dạng:</b> chiều cao đổi và các đơn vị xoay, một cái (đỏ) xoay nhiều nhất, nhưng chúng giữ lưới, vật liệu và một cái nắp xanh chung. Cái nắp là thứ buộc chúng lại.</li>
        <li><b>Đa dạng không thống nhất:</b> các đơn vị rải rác và nắp trượt đi. Không còn gì chung, nên không còn gì giữ chúng lại.</li>
      </ul>
      <p>Cách tạo thống nhất trong 3-D: một vật liệu hoặc cách xử lý bề mặt xuyên suốt, một hình hay mô-đun lặp lại, một kiểu mối ghép nhất quán, một màu chung, một lưới hay một trục. Cách thêm đa dạng: đổi kích cỡ, góc, khoảng cách, hình, chất cảm hay màu ở một trong những thứ đó trong khi giữ các thứ còn lại.</p>
      <p>Trong xưởng: nếu tác phẩm thấy nhàm, hãy đổi một đặc tính của vài phần. Nếu thấy hỗn loạn, hãy cho các phần chung thêm một điểm.</p>`,
    cam: { target: [ST.unity, 1.6, 0], az: -20, el: 28, dist: 42 }, lit: 'caps', look: {}, scene: 'unity',
    fig: "Chín đơn vị: giống nhau, đa dạng, rải rác",
  },
  {
    kicker: '2.2', title: "Nhịp điệu và lặp lại", sub: "các đơn vị, các khoảng cách, và nhịp giữa chúng",
    body: `
      <p class="lede"><b>Lặp lại</b> là dùng lại cùng một yếu tố. <b>Nhịp điệu</b> là điều mà sự lặp lại tạo ra theo thời gian: khi mắt đi từ đơn vị này sang đơn vị khác, nó cảm thấy một nhịp, do các khoảng cách quyết định.</p>
      <p>Trong hình, ${M.FINS} cánh tản nhiệt đứng trên một tấm nền. Cánh đỏ là nhịp, đi dọc hàng như mắt bạn đi; các thanh xanh trên sàn là các khoảng cách. Cùng những cánh ấy tạo ra ba nhịp điệu:</p>
      <ul>
        <li><b>Đều:</b> ${M.RHYTHMS[0].text}. Êm và đều, như hàng cột hay hàng rào.</li>
        <li><b>Xen kẽ:</b> ${M.RHYTHMS[1].text}: một cánh cao, rồi một cánh thấp, với khoảng hở ngắn, rồi một khoảng dài.</li>
        <li><b>Tăng dần:</b> ${M.RHYTHMS[2].text}, từ cao ${f1(M.RHYTHMS[2].h(0))} đến ${f1(M.RHYTHMS[2].h(M.FINS - 1))} đơn vị, các khoảng hở cũng rộng ra. Nhịp nhanh dần hoặc dâng lên, và dẫn mắt theo một hướng.</li>
      </ul>
      <p>Trong 3-D, các khoảng cách là không gian trống thật, nên nhịp điệu nằm ở không gian không chiếm chỗ giữa các đơn vị nhiều như ở chính các đơn vị. Khi đi ngang một hàng hình khối, người xem cảm thấy nhịp điệu theo thời gian nữa.</p>
      <p>Lặp lại cũng là một phương pháp làm việc: các mô-đun đúc từ một khuôn, cùng một mối ghép dùng xuyên suốt, một dải được uốn theo năm mươi kiểu. Nó tạo sự thống nhất một cách rẻ, và những biến thể trong đó trở thành điểm thú vị.</p>`,
    cam: { target: [ST.rhythm, 1.4, 0], az: -18, el: 16, dist: 44 }, lit: 'beat', look: {}, scene: 'rhythm',
    fig: "Mười hai cánh, ba nhịp điệu",
  },
  {
    kicker: '2.3', title: "Chuyển động", sub: "chất cảm thật và chất cảm ngầm",
    body: `
      <p class="lede">Điêu khắc có thể chuyển động theo hai cách: chính tác phẩm có thể chuyển động, hoặc nó có thể làm mắt người xem chuyển động.</p>
      <ul>
        <li><b>Chuyển động thật:</b> các phần chuyển động về mặt vật lý, nhờ gió, nước, động cơ, cái chạm của người xem hay trọng lực. Tác phẩm chuyển động gọi là <b>kinetic</b> (động học). Trong hình, cánh quạt đỏ quay trên trục của nó, một vòng sau mỗi ${M.VANE_T} giây.</li>
        <li><b>Chuyển động ngầm:</b> tác phẩm đứng yên, nhưng các nét, cạnh và chuỗi hình của nó dẫn mắt đi theo một đường. Trong hình, đường dốc xoắn ốc xanh quấn ${M.SPIRAL.turns} vòng lên một cây cột; chấm xanh là mắt bạn đang leo lên.</li>
      </ul>
      <p>Chuyển động ngầm đến từ đường chéo và đường cong (nhiều hơn đường dọc và đường ngang), từ một chuỗi hình thay đổi từng bậc (nhịp điệu tăng dần), từ những hình nghiêng hoặc trông như bị bắt lại giữa một cử chỉ, và từ một con đường xoắn hoặc quấn khiến người xem phải đi vòng quanh mới theo được.</p>
      <p>Chuyển động trong 3-D luôn bao gồm chuyển động của chính người xem: một tượng tròn được xem bằng cách đi quanh, và mỗi bước đổi điều nhìn thấy. Đó là một lý do Selected Works 3-D yêu cầu hai góc nhìn của mỗi tác phẩm.</p>`,
    cam: { target: [ST.movement, 2.6, 0], az: -10, el: 14, dist: 40 }, lit: 'vane', look: {}, scene: 'movement',
    fig: "Một cánh quạt quay, một đường xoắn dẫn mắt",
  },
  {
    kicker: '2.4', title: "Tỉ lệ", sub: "các phần đo so với nhau và với tổng thể",
    body: `
      <p class="lede"><b>Tỉ lệ</b> là quan hệ giữa các kích thước bên trong một tác phẩm: chiều cao của một phần so với chiều rộng của nó, cái đầu so với thân, cái đế so với thứ nó mang.</p>
      <p>Trong hình, một khối đỏ giữ nguyên chiều rộng (gọi là 1) trong khi chiều cao chạy qua bốn tỉ lệ, bên cạnh một khối lập phương xanh cùng chiều rộng:</p>
      <ul>
        ${M.RATIOS.map(r => `<li><b>${r.name}</b>: cao ${f2(r.r)} × chiều rộng.</li>`).join('')}
      </ul>
      <p>Cùng một khối được đọc khác nhau ở mỗi tỉ lệ: khối lập phương vững và tĩnh; khối cao gấp đôi chiều rộng thì đứng lên; cao gấp ba trở thành một cây cột mảnh. <b>Tỉ lệ vàng</b>, (1 + √5) ÷ 2 ≈ ${f2(M.PHI)}, là một tỉ lệ mà các nhà thiết kế từ lâu dùng và tranh luận; nó là một lựa chọn, không phải một quy tắc.</p>
      <p>Trong 3-D, tỉ lệ có ba chiều: một hình khối có thể cao và mảnh nhìn từ phía trước nhưng rộng nhìn từ bên cạnh. Hãy kiểm tra tỉ lệ từ nhiều hơn một góc nhìn.</p>
      <p>Tỉ lệ phóng đại hay biến dạng cũng là một công cụ: phóng lớn một phần (bàn tay, tay cầm, cái đế) biến nó thành chủ thể.</p>`,
    cam: { target: [ST.proportion, 2.4, 0], az: -16, el: 14, dist: 34 }, lit: 'block', look: {}, scene: 'proportion',
    fig: "Một chiều rộng, bốn chiều cao",
  },
  {
    kicker: '2.5', title: "Cân", sub: "kích cỡ so với cơ thể, và quy luật bình phương–lập phương",
    body: `
      <p class="lede"><b>Kích cỡ</b> (scale) là độ lớn so với một thứ khác, và với điêu khắc thứ ấy thường là cơ thể người. Tỉ lệ nằm bên trong tác phẩm; kích cỡ là tác phẩm đặt cạnh người xem.</p>
      <p>Một tác phẩm bạn cầm trong tay, một tác phẩm bạn đứng cạnh, và một tác phẩm bạn đi dưới nó là những trải nghiệm khác nhau dù có cùng tỉ lệ. Trong hình, một người xem cao ${M.HUMAN} m đứng cạnh tác phẩm.</p>
      <p><b>Từ maquette đến tượng đài.</b> <b>Maquette</b> là một mô hình nhỏ của tác phẩm dự định. Phóng lớn nó nhân các số đo lên không đều nhau: chiều dài nhân với hệ số tỉ lệ <i>k</i>, bề mặt nhân với <i>k</i>², thể tích (và, cùng vật liệu, trọng lượng) nhân với <i>k</i>³. Đây là <b>quy luật bình phương–lập phương</b>. Hình phóng lớn một maquette đặc tưởng tượng ${n0(100 * Q.h)} × ${n0(100 * Q.w)} × ${n0(100 * Q.d)} cm nặng ${Q.kg} kg lên ×${K}:</p>
      ${scaleTable}
      <p>Vậy cao hơn ${K} lần nghĩa là bề mặt cần chà nhám, sơn hay phủ gỉ nhiều hơn ${K * K} lần và trọng lượng phải đỡ nhiều hơn ${n0(K ** 3)} lần. Một chân mảnh đỡ được maquette sẽ không đỡ được tượng đài: trọng lượng tăng ${n0(K ** 3)} lần trong khi tiết diện của chân, thứ làm nhiệm vụ đỡ, chỉ tăng ${K * K} lần. Tác phẩm lớn được khoét rỗng, dựng trên khung xương, hoặc thiết kế lại chứ không chỉ phóng lớn.</p>`,
    cam: { target: [ST.scale, 3.2, 0], az: -12, el: 10, dist: 36 }, lit: 'maq', look: {}, scene: 'scale',
    fig: "Một maquette phóng lớn ×10",
  },
  {
    kicker: '2.6', title: "Cân bằng thị giác", sub: "đối xứng, bất đối xứng và tỏa tròn",
    body: `
      <p class="lede"><b>Cân bằng</b> là cảm giác quân bình giữa các phần: không bên nào có vẻ nặng hơn bên kia. Trong 3-D nó vừa là thị giác vừa là vật lý; trang này nói về loại thị giác.</p>
      <p>Trong hình, cùng bảy hình khối ấy sắp xếp lại quanh một trục xanh:</p>
      <ul>
        <li>Cân bằng <b>đối xứng</b> (trang trọng): ${M.BAL[0].text}. Vững, êm, trang trọng.</li>
        <li>Cân bằng <b>bất đối xứng</b> (tự do): ${M.BAL[1].text}. Ở đây hình đỏ lớn nằm gần trục ở một bên và vài hình nhỏ nằm xa hơn ở bên kia: một khối nặng gần tâm cân bằng với những khối nhẹ xa tâm, như trên chiếc bập bênh.</li>
        <li>Cân bằng <b>tỏa tròn</b>: ${M.BAL[2].text}, như nan hoa hay cánh hoa. Là tượng tròn, nó được đọc giống nhau từ nhiều phía.</li>
      </ul>
      <p><b>Trọng lượng thị giác</b> không chỉ là kích cỡ. Một phần trông nặng hơn nếu nó tối hơn, màu bão hòa hơn, đặc hơn, nhiều chất cảm hơn, phức tạp hơn hoặc đứng riêng một mình. Một hình đỏ nhỏ có thể cân bằng một hình lớn nhạt màu.</p>
      <p>Một tác phẩm điêu khắc có sự cân bằng từ mọi phía. Hãy xoay tác phẩm (hoặc đi quanh nó) và kiểm tra từng góc nhìn.</p>`,
    cam: { target: [ST.balance, 1.6, 0], az: -10, el: 30, dist: 50 }, lit: 'lead', look: {}, scene: 'balance',
    fig: "Bảy hình khối, ba kiểu cân bằng",
  },
  {
    kicker: '2.7', title: "Cân bằng vật lý: mobile", sub: "trọng lượng nhân khoảng cách, ở cả hai phía",
    body: `
      <p class="lede">Một tác phẩm điêu khắc treo cân bằng khi tác dụng làm quay của trọng lượng ở một phía bằng tác dụng làm quay ở phía kia. Mỗi tác dụng làm quay (một <b>mô-men</b>) bằng trọng lượng × khoảng cách đến điểm treo.</p>
      <p>Trong hình (các trọng lượng tưởng tượng), một quả nặng ${MB.m1} g màu xanh treo cách trục quay ${MB.d1} cm về bên trái. Quả nặng đỏ ${MB.m2} g bắt đầu cách ${MB.from} cm về bên phải và trượt ra ngoài:</p>
      <ul>
        <li>trái: ${MB.m1} g × ${MB.d1} cm = ${n0(M.torque(MB.m1, MB.d1))} g·cm;</li>
        <li>phải ở ${MB.from} cm: ${MB.m2} g × ${MB.from} cm = ${n0(M.torque(MB.m2, MB.from))} g·cm, quá ít, và thanh đòn nghiêng về bên trái;</li>
        <li>phải ở ${n0(M.MOB_BAL)} cm: ${MB.m2} × ${n0(M.MOB_BAL)} = ${n0(M.torque(MB.m2, M.MOB_BAL))} g·cm, và thanh đòn nằm ngang.</li>
      </ul>
      <p>Quy tắc: <i>m</i>₁<i>d</i>₁ = <i>m</i>₂<i>d</i>₂, nên điểm cân bằng là <i>d</i>₂ = <i>m</i>₁<i>d</i>₁ ÷ <i>m</i>₂. Phần nhẹ hơn phải ở xa hơn; phần nhẹ gấp ba lần thì ở xa gấp ba lần. Một mobile nhiều tầng được cân bằng từ dưới lên: mỗi thanh đòn ở dưới, cùng mọi thứ treo trên nó, trở thành một quả nặng trên thanh đòn phía trên.</p>
      <p>Cân bằng vật lý cũng là cân bằng bất đối xứng được hiểu theo nghĩa đen: mobile trong hình lệch bên mà vẫn nằm ngang.</p>`,
    cam: { target: [ST.mobile + 0.8, 4.2, 0], az: 0, el: 6, dist: 38 }, lit: 'm2', look: {}, scene: 'mobile',
    fig: "Các mô-men bằng nhau, thanh đòn nằm ngang",
  },
  {
    kicker: '2.8', title: "Trọng tâm trên đế", sub: "vì sao một tác phẩm đứng được, hay đổ",
    body: `
      <p class="lede">Một tác phẩm điêu khắc đứng tự do giữ được thế đứng chừng nào <b>trọng tâm</b> của nó, điểm mà ta coi như toàn bộ trọng lượng tác dụng vào đó, còn nằm phía trên đế. Khi nó vượt ra ngoài mép đế, tác phẩm đổ.</p>
      <p>Trong hình (các khối lượng tưởng tượng), một cột ${T.post} kg đứng trên một đế rộng ${2 * T.edge} cm, ở chính giữa. Một cánh tay đỏ, ${T.perCm} kg mỗi cm, mọc ra bên phải từ đỉnh. Chấm xanh là trọng tâm, với dây dọi thả xuống sàn. Khoảng cách của nó đến đường giữa là trung bình vị trí các phần có tính trọng số theo khối lượng:</p>
      <p style="text-align:center"><i>x</i> = (${T.post} × 0 + ${T.perCm}<i>L</i> × <i>L</i>/2) ÷ (${T.post} + ${T.perCm}<i>L</i>)</p>
      <ul>
        <li>cánh tay ${T.from} cm: <i>x</i> = ${comAt(T.from)} cm, nằm sâu trong mép ${T.edge} cm;</li>
        <li>cánh tay ${n0(MIDL)} cm: <i>x</i> = ${comAt(MIDL)} cm, vẫn đứng;</li>
        <li>cánh tay ${n0(M.TIP_L)} cm: <i>x</i> = ${comAt(M.TIP_L)} cm, đúng trên mép. Dài thêm nữa là đổ.</li>
      </ul>
      <p>Cách khắc phục trong xưởng, tất cả đều dời trọng tâm trở lại trên đế hoặc mở rộng đế dưới nó: đế rộng hơn hoặc nặng hơn, đối trọng ở phía đối diện, vật liệu nặng ở thấp và nhẹ hơn ở cao, một neo ẩn bắt bu lông xuống sàn.</p>
      <p>Một thanh công-xôn trông không thể nào đứng được tạo hiệu ứng thị giác mạnh chính vì người xem cảm nhận được trọng lượng nằm ở đâu.</p>`,
    cam: { target: [ST.tip + 1.0, 2.4, 0], az: -8, el: 8, dist: 34 }, lit: 'com', look: {}, scene: 'tip',
    fig: "Trọng tâm vươn đến mép",
  },
  {
    kicker: '2.9', title: "Nhấn mạnh và tương phản", sub: "tiêu điểm, và điều tạo ra nó",
    body: `
      <p class="lede"><b>Nhấn mạnh</b> làm một phần trở nên chủ đạo: tiêu điểm mà mắt nhìn tới đầu tiên. <b>Tương phản</b> là sự khác biệt mạnh giữa các phần, và là cách thông thường để tạo nhấn mạnh.</p>
      <p>Trong hình, ${M.FIELD.n * M.FIELD.n} khối lập phương giống hệt nhau không cho mắt chỗ nào để dừng. Rồi một khối đổi khác, mỗi lần một sự tương phản:</p>
      <ul>
        <li><b>màu</b>: nó chuyển sang đỏ, và đã trở thành tiêu điểm;</li>
        <li><b>kích cỡ</b>: nó lớn lên ×${M.SIZE_K};</li>
        <li><b>hình</b>: nó thành một quả cầu giữa các khối lập phương.</li>
      </ul>
      <p>Mỗi sự tương phản thêm vào làm nhấn mạnh mạnh hơn. Những tương phản khác trong 3-D: sắc độ (sáng và tối), chất cảm (bóng và nhám), vật liệu (kính và đá), độ đục và độ trong, khối đặc và khoảng rỗng, tĩnh và động. Vị trí cũng tạo nhấn mạnh: phần cao nhất, ở giữa nhất hoặc đứng riêng nhất thu hút mắt.</p>
      <p>Một tiêu điểm thì rõ; nhiều tiêu điểm cạnh tranh thì triệt tiêu nhau. Hãy quyết định người xem nên thấy gì đầu tiên, rồi để mọi thứ còn lại hỗ trợ nó.</p>`,
    cam: { target: [ST.emphasis, 0.8, 0], az: -18, el: 38, dist: 42 }, lit: 'focal', look: {}, scene: 'emphasis',
    fig: "Một khối lập phương giữa hai mươi lăm khối",
  },
  {
    kicker: '2.10', title: "Kết nối", sub: "các phần nối và liên hệ với nhau như thế nào",
    body: `
      <p class="lede"><b>Liên kết</b> là cách các phần của một tác phẩm nối hoặc liên hệ với nhau: về vật lý, ở nơi chúng gặp nhau, và về thị giác, ở nơi mắt nối chúng lại.</p>
      <p>Trong hình, một thanh và một khối xanh liên hệ với nhau theo bốn cách lần lượt; màu đỏ đánh dấu liên kết:</p>
      <ul>
        ${M.JOINS.map(j => `<li><b>${j.name}</b>: ${j.text}.</li>`).join('')}
      </ul>
      <p>Mỗi cách nói lên một điều khác. Một khoảng hở với các cạnh thẳng hàng thì căng và nhẹ; chạm nhau là một cuộc gặp; xuyên vào nhau làm hai hình thành một; một cây cầu thêm một yếu tố thứ ba mà bản thân nó có thể mang ý nghĩa.</p>
      <p>Mối ghép là một phần của tác phẩm. Một mối hàn lộ ra, một nút buộc, một đinh ghim hay một khe rãnh là quyết định mà người xem đọc ra; một mối ghép giấu đi làm các phần có vẻ mọc liền với nhau. Các thang chấm tính một ý liên quan, ‘Visual Relationships: connections between the visual components included in a student’s works of art and design’ (CED, rubric terminology), mà ở mức mạnh nhất họ gọi là sự tổng hợp.</p>
      <p>Cách các mối ghép thực sự được làm (rãnh, chốt lưỡi, chồng mép, đinh ghim, keo, hàn) có trong Chương 3.</p>`,
    cam: { target: [ST.connect, 1.6, 0], az: -16, el: 16, dist: 38 }, lit: 'joint', look: {}, scene: 'connect',
    fig: "Thẳng hàng, chạm nhau, xuyên vào nhau, bắc cầu",
  },
  {
    kicker: '2.11', title: "Đặt cạnh nhau", sub: "những thứ khác nhau, đứng cạnh nhau",
    body: `
      <p class="lede"><b>Đặt cạnh nhau</b> là để những thứ khác nhau ở bên cạnh nhau sao cho chính sự khác biệt trở thành chủ đề. Mỗi thứ làm thứ kia thấy rõ hơn.</p>
      <p>Trong hình, một khối lập phương đỏ lần lượt đứng cạnh:</p>
      <ul>
        ${M.PAIRS.map(p => `<li><b>${p.name}</b>: ${p.text}.</li>`).join('')}
      </ul>
      <p>Hai khối lập phương nói với nhau rất ít. Một khối lập phương bên cạnh một khối mềm làm khối lập phương trông cứng hơn và khối kia mềm hơn. Làm khối lập phương nhỏ lại thì khối kia trông lớn hơn thực tế.</p>
      <p>Những cặp đặt cạnh nhau thường gặp trong tác phẩm 3-D: hình học và hữu cơ, nhám và bóng, nặng và nhẹ, tự nhiên và chế tạo, cũ và mới, vật tìm được và vật tự làm, vật liệu mềm trong hình khối cứng. Đặt cạnh nhau khác với tương phản ở chỗ nhấn: tương phản làm một phần nổi bật; đặt cạnh nhau đưa hai thứ vào một cuộc đối thoại, và ý nghĩa đến từ sự ghép đôi.</p>`,
    cam: { target: [ST.juxta, 1.8, 0], az: -10, el: 12, dist: 38 }, lit: 'geo', look: {}, scene: 'juxta',
    fig: "Cái gì đứng cạnh cái gì",
  },
  {
    kicker: '2.12', title: "Thứ bậc", sub: "một thứ tự quan trọng",
    body: `
      <p class="lede"><b>Thứ bậc</b> xếp hạng các phần: phần nào người xem thấy đầu tiên, thứ hai và cuối cùng. Nhấn mạnh chọn ra một tiêu điểm; thứ bậc sắp xếp mọi thứ.</p>
      <p>Trong hình, ba tầng nhô lên theo thứ tự mà mắt đọc chúng:</p>
      <ul>
        ${M.LEVELS.map(l => `<li><b>${l.name}</b> (${l.n}): ${l.text}.</li>`).join('')}
      </ul>
      <p>Công cụ của thứ bậc là các nguyên lý khác: kích cỡ (lớn hơn thì xếp cao hơn), vị trí (cao hơn, ở giữa, nâng trên một bậc, gần phía trước hơn), tương phản (hình đỏ), sự đứng riêng, và chi tiết (phần được làm kỹ nhất xếp cao nhất). Cái bậc dưới hình chủ đạo hoạt động như một cái bệ nhỏ: nâng một thứ lên là nói rằng nó quan trọng.</p>
      <p>Hãy kiểm tra thứ bậc của một tác phẩm bằng cách hỏi một bạn cùng lớp đã nhìn vào đâu đầu tiên, thứ hai và thứ ba. Nếu câu trả lời không phải thứ tự bạn định, hãy đổi kích cỡ, vị trí hoặc tương phản của các phần.</p>`,
    cam: { target: [ST.hierarchy, 2.0, 0], az: -14, el: 18, dist: 42 }, lit: 'dominant', look: {}, scene: 'hierarchy',
    fig: "Chủ đạo, thứ yếu, phụ trợ",
  },
  {
    kicker: '2.13', title: "Mười ba nguyên lý, như minh chứng", sub: "điều mà hàng D và tiêu chí B tìm kiếm",
    body: `
      <p class="lede">Các nguyên lý là vốn từ cho các quyết định. Hồ sơ chấm các quyết định, như minh chứng trực quan trong tác phẩm.</p>
      ${sumTable}
      ${q("Making work that shows visual evidence of skills is a goal of the AP 2-D Art and Design, AP 3-D Art and Design, and AP Drawing portfolios.", 'CED')}
      <p>Hàng D của Sustained Investigation, ${pc(M.ROW_D.weight)} của phần này, dùng các quy tắc quyết định sau:</p>
      ${q("Does the visual evidence include some works with good (proficient) skills? If no, award 1 point. If yes, move to criteria for score point 2. Does the visual evidence include some works with advanced (highly developed) skills? If no, award 2 points. If yes, move to criteria for score point 3. Does the visual evidence across all works include a range of good to advanced skills? If no, award 2 points. If yes, award 3 points.", "CED, Sustained Investigation rubric, row D")}
      <p>Hình làm sáng từng nguyên lý lần lượt. Trong xưởng, hãy chọn vài nguyên lý để chủ động đẩy mạnh trong mỗi tác phẩm, và chụp ảnh tác phẩm sao cho bằng chứng hiện ra.</p>`,
    cam: { target: [ST.summary, 1.2, 0], az: -8, el: 26, dist: 40 }, lit: 'current', look: {}, scene: 'summary',
    fig: "Mười ba nguyên lý",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const unity = s => M.unityStep(M.U(s, 'unity'));
const rh = s => M.RHYTHMS[M.rhythmAt(s).k];
const k = s => M.scaleK(M.U(s, 'scale'));
const d2 = s => M.mobD(M.U(s, 'mobile'));
const L = s => M.armL(M.U(s, 'tip'));
export const PLATES = {
  plinth0: { text: "Cái bệ: mặt nền mà tác phẩm đứng trên đó, và là một phần của cách trình bày tác phẩm.", facts: () => [["các hình khối trên đó", `${M.COMPOSE.parts}`]] },
  col: { text: "Cái cột: cao nhất, màu đỏ, ở một đầu. Nhấn mạnh, bằng kích cỡ, màu sắc và vị trí cùng lúc.", facts: () => [['principle', 'emphasis']] },
  cubes: { text: "Ba khối lập phương bằng nhau ở khoảng cách bằng nhau: lặp lại, và nhịp điệu đều.", facts: () => [['units', `${M.COMPOSE.cubes}`], ['principle', 'repetition']] },
  plane: { text: "Một mặt phẳng tựa ngang qua các khối lập phương, mang quả cầu: sự cân bằng của bố cục.", facts: () => [['principle', 'balance']] },
  ball: { text: "Quả cầu: một hình tròn giữa những hình thẳng, và là một quả nặng ở đầu mặt phẳng.", facts: () => [['principle', "cân bằng, tương phản"]] },
  units: { text: "Chín đơn vị trên một lưới. Chiều cao và góc của chúng thay đổi; lưới giữ chúng lại với nhau cho đến khi nó bị phá vỡ.", facts: s => [['now', unity(s)], ['units', `${M.UNITY.n}`]] },
  accent: { text: "Đơn vị đa dạng nhất: cao nhất và xoay nhiều nhất. Sự đa dạng mạnh nhất ở đây.", facts: () => [['height', `${f1(Math.max(...M.UNITY.h))} (đế ${f1(M.UNITY.base)})`]] },
  caps: { text: "Cái nắp chung: một yếu tố mà đơn vị nào cũng có. Khi nó còn đó, các đơn vị đa dạng vẫn được đọc như một tác phẩm.", facts: s => [['now', unity(s)]] },
  fins: { text: "Mười hai cánh: một đơn vị, lặp lại. Chiều cao và khoảng cách của chúng đặt ra nhịp điệu.", facts: s => [['rhythm', rh(s).name], ['', rh(s).text]] },
  beat: { text: "Nhịp: nơi mắt đang ở khi nó đi dọc hàng.", facts: s => [['rhythm', rh(s).name]] },
  intervals: { text: "Các khoảng cách: những khoảng trống giữa các đơn vị, là một phần của nhịp điệu nhiều như chính các cánh.", facts: s => { const l = M.LAYOUTS[M.rhythmAt(s).k]; return [["khoảng hở đầu", f2(l[1].x - l[0].x)], ["khoảng hở cuối", f2(l[M.FINS - 1].x - l[M.FINS - 2].x)]]; } },
  vane: { text: `Cánh quạt: chuyển động thật. Tác phẩm động học chuyển động về mặt vật lý, ở đây một vòng sau mỗi ${M.VANE_T} giây.`, facts: () => [["một vòng", `${M.VANE_T} s`], ['kind', "thật (động học)"]] },
  spiral: { text: "Đường dốc xoắn ốc: chuyển động ngầm. Không có gì chuyển động, nhưng đường cong đưa mắt đi lên và đi vòng.", facts: () => [['turns', `${M.SPIRAL.turns}`], ['kind', 'implied']] },
  block: { text: "Khối: một chiều rộng, bốn chiều cao. Tỉ lệ là tỷ số, không phải kích thước.", facts: s => [["cao : rộng", `${f2(M.propAt(s).r)} : 1`]] },
  ref: { text: "Một khối lập phương cùng chiều rộng: mốc tham chiếu 1 : 1.", facts: () => [['ratio', '1 : 1']] },
  maq: { text: "Maquette được phóng lớn. Chiều dài tăng theo k, bề mặt theo k², thể tích và trọng lượng theo k³.", facts: s => { const S = M.scaled(k(s)); return [['k', f1(k(s))], ['height', `${f2(S.h)} m`], ['surface', `${f2(S.area)} m²`], ['weight', `${n0(S.kg)} kg`]]; } },
  orig: { text: `Maquette: một bài nghiên cứu đặc tưởng tượng, ${n0(100 * Q.h)} × ${n0(100 * Q.w)} × ${n0(100 * Q.d)} cm.`, facts: () => [['height', `${n0(100 * Q.h)} cm`], ['weight', `${Q.kg} kg`]] },
  viewer: { text: "Một người xem: cơ thể mà mọi tác phẩm được đo so với.", facts: () => [['height', `${M.HUMAN} m`]] },
  forms: { text: "Sáu hình khối nhỏ hơn, sắp xếp lại quanh trục.", facts: s => [['now', M.BAL[M.balAt(s).k].name]] },
  lead: { text: "Hình khối lớn nhất: phần trông nặng nhất, mà các phần khác cân bằng với nó.", facts: s => [['now', M.BAL[M.balAt(s).k].name], ['', M.BAL[M.balAt(s).k].text]] },
  axis: { text: "Trục cân bằng: đường mà các trọng lượng thị giác cân bằng quanh nó.", facts: () => [['kinds', "đối xứng, bất đối xứng, tỏa tròn"]] },
  beam: { text: "Thanh đòn treo ở một trục quay. Nó nằm ngang khi các mô-men ở hai phía bằng nhau.", facts: s => [['left', `${n0(M.torque(MB.m1, MB.d1))} g·cm`], ['right', `${n0(M.torque(MB.m2, d2(s)))} g·cm`]] },
  m1: { text: `Quả nặng cố định, một quả ${MB.m1} g tưởng tượng ở ${MB.d1} cm.`, facts: () => [['torque', `${MB.m1} × ${MB.d1} = ${n0(M.torque(MB.m1, MB.d1))} g·cm`]] },
  m2: { text: "Quả nặng trượt: nhẹ hơn, nên phải treo xa hơn.", facts: s => [['distance', `${f1(d2(s))} cm`], ['torque', `${n0(M.torque(MB.m2, d2(s)))} g·cm`], ["cân bằng khi ở", `${n0(M.MOB_BAL)} cm`]] },
  post: { text: "Cái cột và đế của nó. Mép đế là giới hạn mà trọng tâm không được vượt qua.", facts: () => [['post', `${T.post} kg`], ["mép đế", `${T.edge} cm tính từ tâm`]] },
  arm: { text: "Cánh tay, mọc ra ngoài và mang trọng tâm theo nó.", facts: s => [['length', `${f1(L(s))} cm`], ['mass', `${f2(T.perCm * L(s))} kg`]] },
  com: { text: "Trọng tâm, với dây dọi của nó. Ở trên đế, tác phẩm đứng; vượt qua mép, nó đổ.", facts: s => [["tính từ tâm", `${f1(M.comX(L(s)))} cm`], ['edge', `${T.edge} cm`], ["đổ khi vượt quá", `cánh tay ${n0(M.TIP_L)} cm`]] },
  field: { text: "Cánh đồng: những khối lập phương giống hệt, không tương phản, không tiêu điểm.", facts: () => [['cubes', `${M.FIELD.n * M.FIELD.n}`]] },
  focal: { text: "Tiêu điểm: một khối lập phương khác biệt, trước hết về màu, rồi kích cỡ, rồi hình.", facts: s => [['now', M.emphStep(M.U(s, 'emphasis'))]] },
  partA: { text: "Thanh: phần di chuyển để gặp khối.", facts: s => [['now', M.JOINS[M.joinAt(s).k].name]] },
  partB: { text: "Khối: phần thứ hai.", facts: () => [["các cách liên hệ", `${M.JOINS.length}`]] },
  joint: { text: "Liên kết: một đường nối nơi các phần chạm nhau hoặc xuyên vào nhau, một nhịp bắc ngang nơi chúng được bắc cầu.", facts: s => [['now', M.JOINS[M.joinAt(s).k].name], ['', M.JOINS[M.joinAt(s).k].text]] },
  geo: { text: "Khối lập phương: hình học. Bên cạnh một khối hữu cơ, nó trông cứng và chính xác hơn.", facts: s => [['pairing', M.PAIRS[M.juxAt(s).k].name]] },
  organic: { text: "Khối hữu cơ: không đều và tròn, đối lập với khối lập phương.", facts: s => [['pairing', M.PAIRS[M.juxAt(s).k].name]] },
  dominant: { text: "Hình khối chủ đạo: lớn nhất, được nâng cao, ở giữa và màu đỏ. Thấy đầu tiên.", facts: () => [['level', "1 trên 3"]] },
  subdominant: { text: "Các hình khối thứ yếu: cỡ vừa, bên cạnh hình chủ đạo. Thấy thứ hai.", facts: () => [['level', "2 / 3"], ['forms', `${M.LEVELS[1].n}`]] },
  subordinate: { text: "Các hình khối phụ trợ: nhỏ, thấp, ở rìa. Thấy cuối cùng.", facts: () => [['level', "3 trên 3"], ['forms', `${M.LEVELS[2].n}`]] },
  pedestals: { text: "Mười ba nguyên lý theo thứ tự của CED.", facts: () => [['principles', `${M.PRINCIPLES.length}`]] },
  current: { text: "Nguyên lý đang được chiếu sáng.", facts: s => { const p = M.PRINCIPLES[M.sumAt(s).k]; return [['principle', p.name], ["nó là gì", p.gloss], ["trong 3-D", p.how]]; } },
};
