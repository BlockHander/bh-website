// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 2) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);          // the same, for inside tex
const sg = (x, n = 1) => (x > 1e-9 ? '+' : '') + f(x, n);
const r0 = x => f(x, 0);
const { R, TK } = M;
const TAU = 2 * Math.PI;

export const PAGES = [
  {
    kicker: "Chương 10", title: "Vận chuyển ở thực vật và thế nước", sub: "mạch gỗ, mạch rây và lực kéo của sự bay hơi",
    body: `
      <p class="lede">Thực vật không có tim, nhưng nó đưa nước từ rễ lên lá cao hàng chục mét và gửi đường đến bất cứ nơi nào cần.</p>
      <p>Hai mô đảm nhận việc vận chuyển. <b>Mạch gỗ</b> đưa nước và các ion khoáng đi lên từ rễ (màu xanh lam trong hình). <b>Mạch rây</b> đưa đường, ở dạng sucrose, từ nơi nó được tạo ra hoặc dự trữ đến nơi nó được sử dụng (màu đỏ), lên chồi đang lớn và xuống rễ.</p>
      <p>Không loại nào dùng một cái bơm theo nghĩa của động vật. Nước được kéo lên từ phía trên, nhờ sự bay hơi từ lá. Nhựa trong mạch rây được đẩy từ phía trên, nhờ áp suất tăng lên ở nơi đường được nạp vào.</p>
      <p>Chương này theo dõi nước qua mạch gỗ, lá và các mô của thân và rễ; rồi đường qua mạch rây; rồi <b>thế nước</b>, đại lượng quyết định nước di chuyển theo hướng nào trong mọi trường hợp.</p>
`,
    cam: { target: [ST.plant, 0.6, 0], az: 14, el: 8, dist: 31 }, lit: 'water', look: {}, scene: 'plant',
    fig: "Nước đi lên, đường đi cả hai chiều",
  },
  {
    kicker: "B3.2 · IB Sinh học", title: "Các mạch gỗ", sub: "những ống chết được tạo ra cho nước chịu lực căng",
    body: `
      <p class="lede">Một mạch gỗ là một cột tế bào đã chết và rỗng, để lại thành của chúng thành một đường ống dài liền mạch.</p>
      <table class="data">
        <tr><th>đặc điểm</th><th>vì sao nó có ích</th></tr>
        <tr><td>các vách ngang tiêu biến</td><td>một ống liên tục từ rễ đến lá, nên cột nước không bị đứt</td></tr>
        <tr><td>không có tế bào chất hay nhân (đã chết)</td><td>không có gì cản dòng chảy; bản thân mạch không tiêu tốn năng lượng</td></tr>
        <tr><td>thành dày thêm <b>lignin</b> theo vòng hoặc xoắn</td><td>cứng: thành không bị xẹp vào trong khi nước chịu lực căng; các vòng và xoắn vẫn cho một thân non giãn ra</td></tr>
        <tr><td><b>lỗ bên</b>: các khoảng hở trong lignin</td><td>nước đi sang bên đến mạch kế tiếp và ra các tế bào lá</td></tr>
        <tr><td>hẹp: đường kính khoảng ${M.XYL_DIAM[0]}–${M.XYL_DIAM[1]} µm</td><td>lực bám dính vào thành đỡ được nhiều phần hơn của cột nước trong một ống hẹp</td></tr>
      </table>
      <p>Lignin là một polymer cứng, không thấm nước, lắng đọng trong thành cellulose. Chính nó làm cho gỗ hóa gỗ.</p>
      <p>Dòng chảy trong mạch gỗ là một chiều: đi lên, từ rễ đến lá. Trong hình, cột nước (màu xanh lam) dâng lên qua ${M.XYL.elements} thành phần mạch, đi qua các vành nơi các vách ngang của chúng từng ở.</p>
      <p>Cây hạt trần và dương xỉ thay vào đó vận chuyển nước trong các <b>quản bào</b>: những tế bào chết hẹp hơn với đầu thuôn nhọn có lỗ, nên nước đi từ tế bào này sang tế bào kế tiếp qua các lỗ.</p>
`,
    cam: { target: [ST.xylem + 0.3, 0, 0], az: 10, el: 10, dist: 27 }, lit: 'lignin', look: {}, scene: 'xylem',
    fig: "Một mạch gỗ, được cắt mở",
  },
  {
    kicker: "B3.2 · IB Sinh học", title: "Sự thoát hơi nước", sub: "lá mất nước để thu được carbon dioxide",
    body: `
      <p class="lede"><b>Thoát hơi nước</b> là sự mất hơi nước từ lá và thân của thực vật. Đó là cái giá của quang hợp: các khí khổng cho CO<sub>2</sub> vào cũng để nước thoát ra.</p>
      <p>Bên trong lá, nước <b>bay hơi</b> từ thành tế bào ẩm của mô thịt lá xốp vào các khoảng không khí. Các khoảng không khí đã bão hòa, còn không khí bên ngoài thường thì không, nên hơi nước <b>khuếch tán</b> ra ngoài qua các khí khổng đang mở. Nước được hút từ mạch gỗ trong gân lá, qua thành tế bào, bù vào chỗ đó.</p>
      <p><b>Lớp cutin</b> sáp ngăn phần lớn sự bay hơi từ phần còn lại của bề mặt. <b>Tế bào bảo vệ</b> mở và đóng từng khí khổng, mở rộng hơn khi có ánh sáng, đóng khi hạn hán (khí khổng trong hình mở ra rồi hẹp lại).</p>
      <table class="data">
        <tr><th>yếu tố</th><th>tốc độ</th><th>vì</th></tr>
        ${M.FACTORS.map(([a, d, w]) => `<tr><td>${a} tăng</td><td>${d === 'up' ? 'rises' : 'falls'}</td><td>${w}</td></tr>`).join('')}
      </table>
      <p><b>Đo nó.</b> Một <b>thẩm kế thoát hơi nước</b> đo lượng nước mà một cành cắt hút vào, gần bằng lượng nước nó mất đi. Một bọt khí trong ống mao dẫn di chuyển khi nước được hút vào.</p>
      <p><b>Ví dụ.</b> Bọt khí di chuyển ${M.POTO.dist} mm trong ${M.POTO.min} phút dọc một ống mao dẫn có bán kính ${M.POTO.r} mm. Thể tích được hút vào là một hình trụ:</p>
      <div class="eq">${tex(String.raw`V = \pi r^2 L = \pi(${M.POTO.r})^2(${M.POTO.dist}) = ${M.POTO_VOL.toFixed(1)}\ \text{mm}^3`)}</div>
      <p>nên tốc độ là ${M.POTO_VOL.toFixed(1)} ÷ ${M.POTO.min} = ${f(M.POTO_RATE)} mm<sup>3</sup> (µL) mỗi phút. Lặp lại với một cái quạt, một cái đèn hoặc một túi nhựa trùm lên cành sẽ kiểm tra từng yếu tố.</p>
`,
    cam: { target: [ST.leaf + 0.3, -0.6, 0], az: 10, el: 12, dist: 41 }, lit: 'vapor', look: {}, scene: 'leaf',
    fig: "Một chiếc lá nhìn theo mặt cắt",
  },
  {
    kicker: "B3.2 · IB Sinh học", title: "Lực kết dính và sức căng", sub: "nước bị kéo lên từ phía trên",
    body: `
      <p class="lede">Sự bay hơi ở lá kéo nước trong mạch gỗ, và lực kéo lan xuống tận rễ, vì nước giữ liền với nhau.</p>
      <p><b>Lực căng.</b> Khi nước bay hơi khỏi thành tế bào lá, nhiều nước hơn bị hút ra khỏi mạch gỗ để bù vào. Nước trong mạch gỗ chịu <b>lực căng</b>: một áp suất âm, một lực kéo.</p>
      <p><b>Lực liên kết.</b> Các phân tử nước phân cực và tạo liên kết hydrogen với nhau, nên cột nước giữ liền và lực kéo được truyền xuống dọc theo nó. Chuỗi phân tử trong hình được kéo lên một khoảng cách cứ mỗi ${M.COH.run} s.</p>
      <p><b>Lực bám dính.</b> Nước cũng tạo liên kết hydrogen với cellulose và lignin ưa nước của thành, điều này giúp giữ cột nước lên và hút nước qua thành tế bào lá.</p>
      <p>Thực vật không tốn ATP cho việc này: năng lượng là của Mặt Trời, làm nước bay hơi. Thành lignin hóa ở đây rất quan trọng, vì dưới lực căng một ống mềm sẽ bị hút xẹp.</p>
      <p>Thế nước, Ψ (trang cuối của chương), giảm ở mỗi bước từ đất đến không khí, và nước di chuyển xuống dốc đó:</p>
      <table class="data">
        <tr>${M.PATH.map(([n]) => `<th>${n}</th>`).join('')}<th>không khí, độ ẩm ${Math.round(M.RH * 100)}%</th></tr>
        <tr>${M.PATH.map(([, v]) => `<td>${f(v, 1)} MPa</td>`).join('')}<td>${f(M.PSI_AIR, 0)} MPa</td></tr>
      </table>
      <p>Mức giảm lớn nhất là từ lá ra không khí, đó là lý do sự bay hơi thúc đẩy dòng chảy. (Các giá trị từ đất đến lá là giá trị điển hình; giá trị của không khí được tính từ độ ẩm của nó.)</p>
      <p><b>Kéo mạnh đến mức nào?</b> Giữ một cột nước lên cần ${f(1 / M.MPA_HEIGHT * 100, 3)} MPa cho mỗi 100 m (1 MPa giữ được ${r0(M.MPA_HEIGHT)} m). Cây sống cao nhất, khoảng ${M.TREE} m, cần lực căng ít nhất ${f(M.TREE_MPA)} MPa ở ngọn chỉ để chống lại trọng lực.</p>
`,
    cam: { target: [ST.coh - 0.1, 0, 0], az: 4, el: 6, dist: 37 }, lit: 'chain', look: {}, scene: 'coh',
    fig: "Một cột nước được giữ bởi lực kết dính",
  },
  {
    kicker: "B3.2 · IB Sinh học", title: "Thân cây nhìn theo mặt cắt", sub: "một vòng các bó mạch",
    body: `
      <p class="lede">Cắt ngang một thân non của cây hai lá mầm (cây có hoa lá rộng), mạch gỗ và mạch rây nằm cùng nhau trong các <b>bó mạch</b>, xếp thành vòng.</p>
      <table class="data">
        <tr><th>mô</th><th>vị trí</th><th>chức năng</th></tr>
        <tr><td>biểu bì</td><td>lớp ngoài, dày một tế bào</td><td>bảo vệ; lớp cutin sáp giảm mất nước</td></tr>
        <tr><td>vỏ</td><td>giữa biểu bì và các bó mạch</td><td>làm đầy, nâng đỡ, dự trữ</td></tr>
        <tr><td>mạch rây</td><td>phía ngoài của mỗi bó</td><td>vận chuyển nhựa: sucrose, amino acid</td></tr>
        <tr><td>tầng phát sinh</td><td>giữa mạch rây và mạch gỗ</td><td>các tế bào phân chia tạo mạch gỗ và mạch rây mới</td></tr>
        <tr><td>mạch gỗ</td><td>phía trong của mỗi bó</td><td>vận chuyển nước và ion đi lên; lignin của nó cũng nâng đỡ thân</td></tr>
        <tr><td>ruột</td><td>ở giữa</td><td>làm đầy và dự trữ</td></tr>
      </table>
      <p>Hình có ${M.STEM.bundles} bó mạch: mạch gỗ màu xanh lam, mạch rây màu đỏ. Nước đi lên từ mạch gỗ; nhựa trong mạch rây di chuyển theo cả hai chiều.</p>
      <p>Một vòng bó mạch gần phía ngoài chống uốn cong, như một ống rỗng. Trong rễ, cách sắp xếp khác: mạch gỗ ở giữa (trang sau), chống lại lực kéo.</p>
      <p><b>Vẽ sơ đồ mặt cắt.</b> Chỉ vẽ đường viền của các mô, không vẽ từng tế bào; giữ đúng tỉ lệ; vẽ các nét đơn rõ ràng và ghi nhãn bằng các đường kẻ thẳng.</p>
`,
    cam: { target: [ST.stem, -0.8, 0], az: 16, el: 38, dist: 33 }, lit: 'sxylem', look: {}, scene: 'stem',
    fig: "Thân cây hai lá mầm, mặt cắt ngang",
  },
  {
    kicker: "B3.2 · IB Sinh học HL", title: "Rễ và áp suất rễ", sub: "bơm ion để đẩy nước lên",
    body: `
      <p class="lede">Rễ hút nước và các ion khoáng từ đất. Nó cũng có thể đẩy nước lên mạch gỗ từ phía dưới: <b>áp suất rễ</b>.</p>
      <p><b>Rễ trên lát cắt.</b> <b>Biểu bì</b> mọc ra các <b>lông hút</b>, những phần kéo dài mảnh và dài làm tăng nhiều lần bề mặt tiếp xúc với nước trong đất. Bên trong là một <b>vỏ</b> rộng. Rồi đến một vòng <b>nội bì</b>, có đai Caspary không thấm nước buộc nước và ion phải đi qua các tế bào của nó, những tế bào kiểm soát cái gì đi vào. Ở trung tâm, <b>mạch gỗ</b> tạo thành hình ngôi sao, với <b>mạch rây</b> nằm giữa các nhánh của nó.</p>
      <p><b>Hấp thụ.</b> Các ion khoáng như nitrate và potassium được đưa vào tế bào lông hút bằng vận chuyển tích cực, ngược građien nồng độ, dùng ATP. Điều đó làm giảm thế nước bên trong, nên nước đi theo bằng thẩm thấu.</p>
      <p><b>Áp suất rễ.</b> Các tế bào quanh mạch gỗ chủ động bơm các ion khoáng vào đó. Nhựa mạch gỗ giờ có thế nước thấp hơn các tế bào xung quanh, nên nước đi vào bằng thẩm thấu. Nước chỉ có một đường để đi, là đi lên, nên nó tạo ra một áp suất dương.</p>
      <table class="data">
        <tr><th>bước</th><th></th></tr>
        ${M.ROOT_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Áp suất rễ quan trọng khi sự thoát hơi nước chậm: vào ban đêm, trong không khí rất ẩm, và vào mùa xuân trước khi lá mở. Nó có thể đẩy nước ra mép lá thành các giọt (<b>ứ giọt</b>).</p>
      <p>Một áp suất rễ điển hình ${M.ROOT.pressure} MPa chỉ có thể giữ một cột nước cao ${r0(M.ROOT_H)} m, bỏ qua ma sát. Cây cao phụ thuộc vào lực liên kết và lực căng.</p>
`,
    cam: { target: [ST.root + 1.3, 0.8, 0], az: 0, el: 6, dist: 36 }, lit: 'ions', look: {}, scene: 'root',
    fig: "Rễ cây hai lá mầm, mặt cắt ngang",
  },
  {
    kicker: "B3.2 · IB Sinh học HL", title: "Mạch rây", sub: "ống rây và tế bào kèm",
    body: `
      <p class="lede">Mạch rây vận chuyển đường và các hợp chất hữu cơ khác trong một ống sống, gồm hai loại tế bào làm việc thành một cặp.</p>
      <p><b>Tế bào ống rây</b> nối đầu với đầu thành các ống rây. Mỗi tế bào còn sống, nhưng khi trưởng thành nó mất nhân, ribosome và phần lớn bào quan, chỉ giữ một lớp tế bào chất mỏng sát thành. Điều đó để lòng ống thông thoáng cho nhựa chảy.</p>
      <p>Vách ngang của chúng là các <b>bản rây</b>, có nhiều lỗ lớn. Nhựa chảy qua các lỗ từ tế bào này sang tế bào kế tiếp. Khi mạch rây bị tổn thương, các lỗ nhanh chóng bị bịt kín (bằng polysaccharide callose), nên nhựa không bị mất.</p>
      <p>Mỗi tế bào ống rây có một <b>tế bào kèm</b> nằm cạnh. Tế bào kèm giữ lại nhân, ribosome và nhiều ti thể, và cung cấp protein và ATP cho tế bào ống rây. Các ti thể của nó cung cấp năng lượng cho sự <b>nạp chủ động</b> sucrose.</p>
      <p>Hai tế bào được nối với nhau bằng nhiều <b>cầu sinh chất</b>, những kênh xuyên qua thành nơi tế bào chất của chúng liên tục, nên sucrose và protein đi qua lại giữa chúng.</p>
      <table class="data">
        <tr><th></th><th>mạch gỗ</th><th>ống rây</th></tr>
        <tr><td>tế bào</td><td>chết</td><td>sống, không có nhân</td></tr>
        <tr><td>vách ngang</td><td>mất đi</td><td>bản rây</td></tr>
        <tr><td>vận chuyển</td><td>nước, ion khoáng</td><td>sucrose, amino acid, hormone</td></tr>
        <tr><td>hướng</td><td>chỉ đi lên</td><td>đi lên hoặc xuống, từ nguồn đến nơi sử dụng</td></tr>
        <tr><td>được thúc đẩy bởi</td><td>lực căng (và áp suất rễ)</td><td>áp suất từ sự nạp chủ động</td></tr>
      </table>
`,
    cam: { target: [ST.phloem + 0.6, 0, 0], az: 14, el: 10, dist: 28 }, lit: 'companion', look: {}, scene: 'phloem',
    fig: "Ống rây và tế bào kèm",
  },
  {
    kicker: "B3.2 · IB Sinh học HL", title: "Sự vận chuyển chất hữu cơ", sub: "dòng khối từ nguồn đến nơi sử dụng",
    body: `
      <p class="lede"><b>Sự vận chuyển</b> là sự di chuyển của nhựa qua mạch rây, từ một <b>nguồn</b>, nơi đường được tạo ra hoặc giải phóng, đến một <b>nơi sử dụng</b>, nơi nó được dùng hoặc dự trữ.</p>
      <p>Nguồn: lá đang quang hợp, và các cơ quan dự trữ (củ khoai tây, rễ củ cải đường) khi chúng giải phóng nguồn dự trữ. Nơi sử dụng: rễ, chồi đang lớn, hoa, quả, hạt, và các cơ quan dự trữ khi chúng đang được nạp đầy. Một củ là nơi sử dụng vào mùa hè và là nguồn vào mùa xuân năm sau.</p>
      <table class="data">
        <tr><th>bước</th><th></th></tr>
        ${M.FLOW_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p><b>Ở nguồn</b>, các tế bào kèm bơm H<sup>+</sup> ra ngoài bằng ATP; H<sup>+</sup> chảy ngược vào qua các protein đồng vận chuyển mang theo sucrose, ngược với građien của nó. Sucrose đi vào các ống rây qua cầu sinh chất. Thế chất tan của nó rất thấp, nên nước đi vào bằng thẩm thấu từ mạch gỗ gần đó, làm tăng áp suất.</p>
      <p><b>Ở nơi sử dụng</b>, sucrose được dỡ ra và dùng trong hô hấp hoặc chuyển thành tinh bột. Thế nước ở đó tăng lên, nước rời đi vào mạch gỗ, và áp suất thấp hơn.</p>
      <p>Nhựa di chuyển theo <b>dòng chảy khối</b> từ áp suất cao đến thấp, mang theo mọi thứ hòa tan trong nó. Các giá trị minh họa, tính bằng MPa:</p>
      <table class="data">
        <tr><th>mạch rây</th><th>Ψ<sub>s</sub></th><th>Ψ<sub>p</sub></th><th>Ψ</th><th>mạch gỗ kề bên</th></tr>
        <tr><td>đầu nguồn</td><td>${f(M.SRC.psiS, 1)}</td><td>${sg(M.SRC.psiP)}</td><td>${f(M.SRC_PSI, 1)}</td><td>${f(M.SRC.xylem, 1)}</td></tr>
        <tr><td>đầu nơi sử dụng</td><td>${f(M.SNK.psiS, 1)}</td><td>${sg(M.SNK.psiP)}</td><td>${f(M.SNK_PSI, 1)}</td><td>${f(M.SNK.xylem, 1)}</td></tr>
      </table>
      <p>Ở nguồn, Ψ của mạch rây (${f(M.SRC_PSI, 1)}) thấp hơn của mạch gỗ (${f(M.SRC.xylem, 1)}), nên nước đi vào; ở nơi sử dụng nó cao hơn (${f(M.SNK_PSI, 1)} so với ${f(M.SNK.xylem, 1)}), nên nước rời đi. Hiệu áp suất thúc đẩy dòng chảy là ${f(M.SRC.psiP, 1)} − ${f(M.SNK.psiP, 1)} = ${f(M.DRIVE, 1)} MPa.</p>
      <p><b>Tốc độ.</b> Một lá được cho <sup>14</sup>CO<sub>2</sub> tạo ra sucrose được đánh dấu; dấu được phát hiện ở ${M.TRACER.dist} m xuống thân sau ${M.TRACER.min} phút: ${M.TRACER.dist} ÷ (${M.TRACER.min}/60) = ${f(M.TRACER_RATE)} m mỗi giờ. Rệp, có bộ phận miệng chọc vào một ống rây duy nhất, cho thấy nhựa chịu áp suất: khi cắt rời khỏi một con rệp đang ăn, chiếc kim hút vẫn tiếp tục rỉ nhựa.</p>
`,
    cam: { target: [ST.flow - 1.3, 0, 0], az: 6, el: 6, dist: 32 }, lit: 'sucrose', look: {}, scene: 'flow',
    fig: "Nguồn, mạch rây, nơi sử dụng",
  },
  {
    kicker: "D2.3 · IB Sinh học", title: "Thẩm thấu và độ trương", sub: "nước di chuyển về phía có nhiều chất tan hơn",
    body: `
      <p class="lede">Nước là một dung môi: các chất tan phân cực và tích điện hòa tan trong nó vì các phân tử nước tụ quanh chúng, được giữ bằng liên kết hydrogen hoặc bị hút bởi điện tích của chúng (<b>sự solvat hóa</b>).</p>
      <p><b>Thẩm thấu</b> là sự di chuyển thực của nước qua một màng thấm có chọn lọc, từ vùng có nồng độ chất tan thấp hơn đến vùng cao hơn. Các chất tan không đi qua được màng quyết định hướng đi.</p>
      <p>So với một tế bào, một dung dịch là <b>nhược trương</b> (nồng độ chất tan thấp hơn: nước đi vào tế bào), <b>đẳng trương</b> (như nhau: không có di chuyển thực) hoặc <b>ưu trương</b> (cao hơn: nước đi ra). Trong hình, dung dịch bên ngoài dao động từ ${M.TON.lo} M đến ${M.TON.hi} M quanh mức ${M.TON.C0} M của tế bào.</p>
      <table class="data">
        <tr><th></th><th>nhược trương</th><th>ưu trương</th></tr>
        <tr><td>tế bào không có thành (hồng cầu)</td><td>trương lên và có thể vỡ</td><td>co lại và nhăn nheo</td></tr>
        <tr><td>tế bào có thành (tế bào thực vật)</td><td>trương lên cho đến khi thành đẩy lại: <b>trương nước</b></td><td>khối nguyên sinh chất tách khỏi thành: <b>co nguyên sinh</b></td></tr>
      </table>
      <p>Một tế bào thực vật trong dung dịch đẳng trương thì <b>nhũn</b>: không nhận thêm nước, không đẩy lên thành. Các tế bào trương nước giữ cho lá và thân mềm đứng thẳng; cây héo khi chúng nhũn.</p>
      <p>Tế bào động vật không có thành, nên môi trường xung quanh chúng phải được giữ đẳng trương: huyết tương và dịch mô được điều hòa để tế bào không trương lên cũng không co lại. Các sinh vật nguyên sinh nước ngọt, luôn ở trong nước nhược trương, bơm lượng thừa ra ngoài bằng không bào co bóp.</p>
      <p><b>Trong y học</b>, các dịch tiếp xúc với mô là đẳng trương. Nước muối sinh lý, ${M.SALINE}% NaCl, là ${f(M.SALINE_M, 3)} mol/L; mỗi NaCl cho hai ion, ${f(M.SALINE_OSM, 2)} mol/L hạt, xấp xỉ bằng huyết tương. Nó được dùng cho truyền dịch tĩnh mạch, rửa vết thương và mắt, và các cơ quan để cấy ghép được giữ trong dung dịch đẳng trương lạnh.</p>
`,
    cam: { target: [ST.ton, 0, 0], az: 6, el: 8, dist: 37 }, lit: 'proto', look: {}, scene: 'ton',
    fig: "Hai tế bào trong một bể thay đổi nồng độ",
  },
  {
    kicker: "D2.3 · IB Sinh học", title: "Sự di chuyển của nước trong mô", sub: "các hình trụ khoai tây trong dãy dung dịch sucrose",
    body: `
      <p class="lede">Một thí nghiệm kinh điển tìm nồng độ chất tan mà một mô thực vật cân bằng với.</p>
      <p><b>Phương pháp.</b> Dùng dụng cụ khoan nút chai cắt các trụ khoai tây bằng nhau, thấm khô và cân chúng. Cho mỗi trụ vào một nồng độ sucrose khác nhau trong cùng một thời gian ở cùng một nhiệt độ, rồi thấm khô và cân lại. Tìm phần trăm thay đổi khối lượng:</p>
      <div class="eq">${tex(String.raw`\%\ \text{change} = \frac{\text{final} - \text{initial}}{\text{initial}} \times 100`)}</div>
      <p>Dùng phần trăm thay đổi, không phải gram, vì các trụ ban đầu có khối lượng hơi khác nhau. Dùng nhiều trụ ở mỗi nồng độ và lấy giá trị trung bình.</p>
      <table class="data">
        <tr><th>sucrose (M)</th>${M.POT.C.map(c => `<td>${c}</td>`).join('')}</tr>
        <tr><th>thay đổi trung bình (%)</th>${M.POT.pct.map(p => `<td>${sg(p)}</td>`).join('')}</tr>
      </table>
      <p>(Số liệu lớp học giả định.) Trong các dung dịch loãng, mô nhận nước bằng thẩm thấu; trong các dung dịch đặc, nó mất nước. Đường thẳng phù hợp nhất là</p>
      <div class="eq">${tex(String.raw`\%\ \text{change} = ${f(M.POT_INT)} ${M.POT_SLOPE < 0 ? '-' : '+'} ${f(Math.abs(M.POT_SLOPE), 1)}\,C`)}</div>
      <p>Nó cắt số không tại <i>C</i> = ${f(M.POT_INT)} ÷ ${f(Math.abs(M.POT_SLOPE), 1)} = <b>${f(M.POT_X0)} M</b>. Một dung dịch có nồng độ đó là đẳng trương với các tế bào khoai tây: không có di chuyển nước thực.</p>
      <p><b>Ví dụ.</b> Một trụ ${f(M.POT_MASS)} g trong sucrose ${M.POT.C[6]} M mất ${f(-M.POT.pct[6], 1)}% khối lượng: ${f(M.POT_MASS * -M.POT.pct[6] / 100)} g, còn lại ${f(M.POT_MASS * (1 + M.POT.pct[6] / 100))} g.</p>
      <p>Các biến được kiểm soát: củ khoai tây, kích thước các trụ, thời gian, nhiệt độ và việc thấm khô. Thấm quá mạnh hoặc quá ít là nguồn sai số phổ biến nhất.</p>
`,
    cam: { target: [ST.potato - 0.4, 1.2, 0], az: 0, el: 4, dist: 30 }, lit: 'pcross', look: {}, scene: 'potato',
    fig: "Thay đổi khối lượng theo nồng độ",
  },
  {
    kicker: "D2.3 · IB Sinh học HL", title: "Thế nước", sub: "Ψ = Ψs + Ψp",
    body: `
      <p class="lede"><b>Thế nước</b>, Ψ (psi), là thế năng của nước trên một đơn vị thể tích, đo so với nước tinh khiết ở áp suất khí quyển, được cho là Ψ = 0. Đơn vị của nó là kilopascal (kPa) hoặc megapascal (MPa).</p>
      <p>Nước luôn di chuyển từ thế nước cao hơn đến thấp hơn. Hai yếu tố xác định Ψ:</p>
      <div class="eq">${tex(String.raw`\Psi = \Psi_s + \Psi_p`)}</div>
      <p><b>Thế chất tan</b> Ψ<sub>s</sub>: các chất tan hòa tan gắn với nước và làm giảm thế của nó, nên Ψ<sub>s</sub> bằng không với nước tinh khiết và âm với mọi dung dịch; càng nhiều chất tan càng âm. <b>Thế áp suất</b> Ψ<sub>p</sub>: áp suất làm nó tăng. Nó dương trong một tế bào trương nước, nơi thành đẩy lại vào chất chứa bên trong; bằng không trong tế bào nhũn hoặc bị co nguyên sinh; âm trong mạch gỗ chịu lực căng.</p>
      <p>Trong hình, nhánh bên phải chứa sucrose ${M.OSM.C} M, với Ψ<sub>s</sub> = ${r0(M.OSM_PSIS)} kPa. Khi không có áp suất lên nó, Ψ của nó thấp hơn của nước tinh khiết, và nước đi qua màng vào nó. Ấn lên piston làm tăng Ψ<sub>p</sub> của nó; vượt quá ${r0(-M.OSM_PSIS)} kPa thì Ψ của nó cao hơn không và nước bị ép ngược ra.</p>
      <p><b>Ví dụ 1.</b> Một tế bào thực vật có Ψ<sub>s</sub> = ${M.EX1.psiS} kPa và Ψ<sub>p</sub> = +${M.EX1.psiP} kPa, nên Ψ = ${M.EX1_PSI} kPa. Trong một dung dịch có Ψ = ${M.EX1.bath} kPa nó mất nước, vì ${M.EX1_PSI} > ${M.EX1.bath}; nó mất độ trương cho đến khi Ψ của nó giảm xuống bằng nhau.</p>
      <p><b>Ví dụ 2.</b> Tế bào A: Ψ<sub>s</sub> = ${M.EX2.A.psiS}, Ψ<sub>p</sub> = +${M.EX2.A.psiP}, nên Ψ = ${M.EX2_A} kPa. Tế bào B: Ψ<sub>s</sub> = ${M.EX2.B.psiS}, Ψ<sub>p</sub> = +${M.EX2.B.psiP}, nên Ψ = ${M.EX2_B} kPa. Nước di chuyển từ A sang B, mặc dù A chứa nhiều chất tan hơn: thế áp suất cao hơn của nó lấn át điều đó.</p>
      <p><b>Từ nồng độ.</b> Ψ<sub>s</sub> có thể được ước tính là ${tex.inline(String.raw`\Psi_s = -iCRT`)} (<i>i</i> = 1 với sucrose, <i>R</i> = ${R} L·kPa/(mol·K), <i>T</i> tính bằng kelvin). Ở ${TK - 273} °C, sucrose ${f(M.POT_X0)} M đẳng trương của khoai tây cho</p>
      <div class="eq">${tex(String.raw`\Psi_s = -(1)(${t(M.POT_X0)})(${R})(${TK}) = ${t(M.POT_PSI, 0)}\ \text{kPa}`)}</div>
      <p>Trong dung dịch đó các tế bào vừa đúng ở điểm co nguyên sinh, Ψ<sub>p</sub> = 0, nên thế nước của mô là khoảng ${r0(M.POT_PSI)} kPa.</p>
`,
    cam: { target: [ST.osm + 0.3, -0.8, 0], az: 4, el: 6, dist: 29 }, lit: 'piston', look: {}, scene: 'osm',
    fig: "Chất tan so với áp suất",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cellFacts = s => [['bath', `${f(M.bathC(s.c))} M`], ["so với mức bình thường của tế bào", M.tonicity(M.bathC(s.c))]];
export const PLATES = {
  stem: { text: "Thân mang mạch gỗ và mạch rây cạnh nhau trong các bó mạch, giữa rễ và lá.", facts: () => [['xylem', "nước, ion: đi lên"], ['phloem', "sucrose: từ nguồn đến nơi sử dụng"]] },
  leaves: { text: "Lá là nơi mất nhiều nước nhất (thoát hơi nước) và nơi đường được tạo ra nhờ quang hợp: một nguồn.", facts: () => [['loses', "hơi nước"], ['exports', 'sucrose']] },
  bud: { text: "Một chồi đang lớn là nơi sử dụng: nó dùng đường cho hô hấp và sinh trưởng nhanh hơn khả năng tự tạo ra.", facts: () => [["nhận đường từ", "các lá, qua mạch rây"]] },
  roots: { text: "Rễ hút nước và các ion khoáng từ đất, và là nơi sử dụng đường, mà chúng dùng hoặc dự trữ.", facts: () => [["hấp thụ", "nước, ion"], ['receives', 'sucrose']] },
  water: { text: "Nước đi vào rễ, dâng lên trong mạch gỗ, và rời lá dưới dạng hơi.", facts: () => [["một vòng", `${M.PLANT.run} s`]] },
  sugar: { text: "Sucrose tạo ra trong lá đi trong mạch rây đến các nơi sử dụng: ở đây là xuống rễ và lên chồi.", facts: () => [["dời đi", "dòng khối dưới áp suất"]] },
  vessel: { text: "Một mạch gỗ: các tế bào đã chết và mất chất chứa và vách ngang, để lại một ống dài bằng cellulose và lignin.", facts: () => [['living?', 'no'], ['diameter', `${M.XYL_DIAM[0]}–${M.XYL_DIAM[1]} µm`]] },
  lignin: { text: "Lignin, lắng đọng theo vòng hoặc xoắn, làm cứng thành để nó không bị xẹp vào trong dưới lực căng.", facts: () => [["số vòng mỗi phần tử (hình)", `${M.XYL.rings - 1}`]] },
  endwall: { text: "Nơi một thành phần mạch gặp thành phần kế tiếp, vách ngang đã tiêu biến, chỉ còn lại một vành.", facts: () => [["phần tử (hình)", `${M.XYL.elements}`]] },
  pits: { text: "Lỗ bên: các mảng không có lignin, nơi nước đi sang bên giữa các mạch và ra các tế bào khác.", facts: () => [] },
  column: { text: "Cột nước: liên tục từ rễ đến lá, được giữ liền bởi lực liên kết và kéo lên từ phía trên.", facts: () => [["dời đi", "sức căng do thoát hơi nước"]] },
  flowup: { text: "Dòng chảy trong mạch gỗ chỉ đi một chiều: lên trên.", facts: () => [] },
  epid: { text: "Biểu bì và lớp cutin sáp của nó: gần như không thấm nước, nên nước thoát ra chủ yếu qua các khí khổng.", facts: () => [] },
  palisade: { text: "Mô giậu: các tế bào cao chứa đầy lục lạp, nơi quang hợp chính.", facts: () => [] },
  spongy: { text: "Mô xốp: các tế bào xếp lỏng lẻo với thành ẩm quanh những khoảng không khí lớn. Nước bay hơi từ các thành này.", facts: () => [] },
  vein: { text: "Một gân lá: mạch gỗ và mạch rây. Mạch gỗ mang nước đến bù cho lượng bay hơi.", facts: () => [] },
  stoma: { text: "Một khí khổng: một lỗ giữa hai tế bào bảo vệ, chúng mở nó ra khi có ánh sáng (để lấy CO₂) và đóng khi thiếu nước.", facts: s => [['aperture', `${Math.round((0.75 + 0.25 * Math.cos(TAU * s.c / M.LEAF.run)) * 100)}% so với mức rộng nhất`]] },
  vapor: { text: "Hơi nước khuếch tán từ các khoảng không khí bão hòa ra ngoài qua khí khổng đến không khí khô hơn bên ngoài.", facts: s => [["phân tử đã thoát ra (từ lúc bắt đầu)", `${M.vaporOut(s.c)}`]] },
  ctube: { text: "Mạch gỗ: lignin giữ cho nó không bị hút xẹp bởi lực căng bên trong.", facts: () => [] },
  chain: { text: "Lực liên kết: mỗi phân tử nước liên kết hydrogen với các phân tử lân cận, nên cột nước giữ liền và truyền lực kéo.", facts: () => [['bond', "liên kết hydrogen"]] },
  adhesion: { text: "Lực bám dính: các phân tử nước cũng liên kết hydrogen với cellulose và lignin ưa nước của thành.", facts: () => [] },
  pull: { text: "Lực căng, một áp suất âm, do sự bay hơi từ các tế bào lá tạo ra: lực kéo thoát hơi nước.", facts: () => [["để giữ cột nước cao 100 m", `${f(100 / M.MPA_HEIGHT, 2)} MPa`]] },
  gradient: { text: "Thế nước giảm từ đất đến lá (và dốc hơn nhiều đến không khí), nên nước di chuyển theo hướng đó.", facts: () => M.PATH.map(([n, v]) => [n, `${f(v, 1)} MPa`]).concat([['air', `${f(M.PSI_AIR, 0)} MPa`]]) },
  cortex: { text: "Vỏ bên ngoài các bó mạch và ruột bên trong chúng: các tế bào nhu mô để làm đầy và dự trữ.", facts: () => [] },
  sepid: { text: "Biểu bì: một lớp tế bào đơn có lớp cutin sáp.", facts: () => [] },
  sxylem: { text: "Mạch gỗ: phía trong của mỗi bó. Nó đưa nước đi lên và, vì hóa lignin, nâng đỡ thân.", facts: () => [["bó mạch (hình)", `${M.STEM.bundles}`]] },
  sphloem: { text: "Mạch rây: phía ngoài của mỗi bó. Nó vận chuyển nhựa theo cả hai chiều.", facts: () => [] },
  cambium: { text: "Tầng phát sinh: một lớp mỏng các tế bào đang phân chia. Chúng tạo mạch gỗ mới ở phía trong và mạch rây mới ở phía ngoài, nên thân dày lên.", facts: () => [] },
  srise: { text: "Nước dâng ra khỏi mạch gỗ bị cắt; sucrose di chuyển theo cả hai chiều trong mạch rây.", facts: () => [] },
  hair: { text: "Biểu bì và các lông hút của nó: những phần kéo dài mảnh và dài làm tăng nhiều diện tích tiếp xúc với nước trong đất.", facts: () => [] },
  rcortex: { text: "Vỏ: nước và ion đi qua nó qua thành tế bào và từ tế bào này sang tế bào khác.", facts: () => [] },
  endo: { text: "Nội bì: đai Caspary của nó chặn các thành tế bào, nên nước và ion phải đi qua màng của nó.", facts: () => [] },
  stele: { text: "Trụ giữa: mạch gỗ hình ngôi sao ở giữa, mạch rây nằm giữa các nhánh của nó.", facts: () => [] },
  ions: { text: "Các ion khoáng: được hấp thụ bằng vận chuyển tích cực và bơm vào mạch gỗ, làm giảm thế nước của nó.", facts: s => [['now', M.rootStep(s.c)]] },
  rwater: { text: "Nước theo các ion vào mạch gỗ bằng thẩm thấu, từ thế nước cao hơn đến thấp hơn.", facts: () => [] },
  rpress: { text: "Áp suất rễ: nước đi vào mạch gỗ chỉ có một đường để đi, là đi lên, nên một áp suất dương hình thành.", facts: () => [['typical', `${M.ROOT.pressure} MPa`], ["có thể nâng", `${r0(M.ROOT_H)} m`]] },
  sieve: { text: "Tế bào ống rây: các tế bào sống không có nhân, nối đầu với đầu thành một ống có lòng thông.", facts: () => [['nucleus', "không còn khi trưởng thành"]] },
  plates: { text: "Bản rây: các vách ngang có lỗ. Nhựa chảy qua các lỗ; tổn thương sẽ bịt kín chúng.", facts: () => [] },
  companion: { text: "Tế bào kèm: có nhân, ribosome và nhiều ti thể. Chúng giữ cho ống rây sống và nạp sucrose vào đó.", facts: () => [['loading', "chủ động: đồng vận chuyển H⁺–sucrose"]] },
  plasmo: { text: "Cầu sinh chất: các kênh xuyên qua thành nối tế bào kèm và tế bào ống rây.", facts: () => [] },
  sap: { text: "Nhựa mạch rây: chủ yếu là sucrose trong nước, với amino acid và hormone, di chuyển dưới áp suất.", facts: () => [] },
  source: { text: "Một nguồn: ở đây là một tế bào lá tạo sucrose bằng quang hợp và nạp nó vào mạch rây.", facts: () => [["Ψp của mạch rây", `${sg(M.SRC.psiP)} MPa`], ["Ψ của mạch rây", `${f(M.SRC_PSI, 1)} MPa`]] },
  sink: { text: "Một nơi sử dụng: ở đây là một tế bào rễ, dùng sucrose trong hô hấp hoặc dự trữ nó dưới dạng tinh bột.", facts: () => [["Ψp của mạch rây", `${sg(M.SNK.psiP)} MPa`], ["Ψ của mạch rây", `${f(M.SNK_PSI, 1)} MPa`]] },
  phl: { text: "Ống rây giữa chúng: áp suất cao ở đầu nguồn, thấp hơn ở đầu nơi sử dụng.", facts: () => [["chênh lệch áp suất", `${f(M.DRIVE, 1)} MPa`]] },
  xyl: { text: "Mạch gỗ bên cạnh: nước đi vào mạch rây từ nó ở nguồn và quay lại nó ở nơi sử dụng.", facts: () => [] },
  sucrose: { text: "Sucrose: được nạp ở nguồn, được mang đi bằng dòng chảy khối, được dỡ ra ở nơi sử dụng.", facts: s => [['now', M.flowStep(s.c)]] },
  fwater: { text: "Nước: nó theo sucrose vào mạch rây bằng thẩm thấu, và rời khỏi nó lần nữa ở nơi sử dụng.", facts: () => [] },
  massflow: { text: "Dòng chảy khối: toàn bộ nhựa di chuyển cùng nhau, xuống theo građien áp suất.", facts: () => [["tốc độ (chất đánh dấu)", `${f(M.TRACER_RATE)} m/h`]] },
  tbath: { text: "Dung dịch bên ngoài: càng nhiều chấm mực, nồng độ chất tan của nó càng cao.", facts: cellFacts },
  twall: { text: "Thành tế bào: cellulose, đủ bền để chống lại áp suất của khối nguyên sinh chất đang trương.", facts: s => [["áp suất tác dụng lên nó", `${r0(M.plantPsiP(s.c))} kPa`]] },
  proto: { text: "Khối nguyên sinh chất: màng, tế bào chất và không bào (màu xanh lam). Nó lấp đầy thành khi trương nước và tách khỏi thành khi co nguyên sinh.", facts: s => [['state', M.plantState(s.c)], ['volume', `${f(M.plantVol(s.c))} × đầy`], ["Ψp", `${r0(M.plantPsiP(s.c))} kPa`]] },
  rbc: { text: "Một hồng cầu không có thành: nó trương lên trong dung dịch nhược trương và co lại trong dung dịch ưu trương.", facts: s => [['volume', `${f(M.rbcVol(s.c))} × bình thường`], ...cellFacts(s)] },
  tflow: { text: "Sự di chuyển thực của nước: bằng thẩm thấu, về phía nồng độ chất tan cao hơn.", facts: s => [['now', M.cellC(s.c) > M.bathC(s.c) + 0.005 ? "vào trong tế bào" : M.cellC(s.c) < M.bathC(s.c) - 0.005 ? "ra khỏi tế bào" : 'none']] },
  pdata: { text: "Mỗi điểm: phần trăm thay đổi khối lượng trung bình của các trụ ở một nồng độ (số liệu lớp học giả định).", facts: () => M.POT.C.map((c, i) => [`${c} M`, `${sg(M.POT.pct[i])}%`]) },
  pfit: { text: "Đường bình phương tối thiểu đi qua các giá trị trung bình.", facts: () => [['intercept', `${sg(M.POT_INT)}%`], ['slope', `${f(M.POT_SLOPE, 1)}% trên mỗi M`]] },
  pcross: { text: "Nơi đường thẳng cắt số không: mô không nhận cũng không mất nước. Dung dịch đó là đẳng trương với nó.", facts: () => [['concentration', `${f(M.POT_X0)} M`], ["Ψ (HL)", `${r0(M.POT_PSI)} kPa`]] },
  cores: { text: "Các trụ, trước và sau khi ngâm (thay đổi chiều dài được phóng đại): dài hơn trong dung dịch loãng, ngắn hơn trong dung dịch đặc.", facts: () => [] },
  utube: { text: "Một thẩm kế: nước tinh khiết và một dung dịch sucrose được ngăn cách bởi một màng.", facts: () => [] },
  membrane: { text: "Một màng thấm có chọn lọc: nước đi qua nó; sucrose thì không.", facts: () => [] },
  purewater: { text: "Nước tinh khiết ở áp suất khí quyển: Ψ = 0 theo định nghĩa.", facts: () => [['Ψ', "0 kPa"]] },
  solution: { text: "Dung dịch sucrose: các chất tan của nó làm giảm Ψs; áp suất của piston làm tăng Ψp.", facts: s => [["Ψs", `${r0(M.OSM_PSIS)} kPa`], ["Ψp", `${sg(M.osmPsiP(s.c), 0)} kPa`], ['Ψ', `${r0(M.osmPsi(s.c))} kPa`]] },
  piston: { text: "Piston: áp suất tác dụng lên dung dịch, một thế áp suất dương, giống như thành tế bào tác dụng lên một tế bào trương nước.", facts: s => [["Ψp", `${sg(M.osmPsiP(s.c), 0)} kPa`]] },
  omove: { text: "Nước di chuyển từ Ψ cao hơn đến thấp hơn: vào dung dịch khi Ψ của nó dưới không, ra ngoài khi piston đẩy nó lên trên không.", facts: s => [['now', M.osmPsi(s.c) < -5 ? "vào trong dung dịch" : M.osmPsi(s.c) > 5 ? "ra khỏi dung dịch" : "không có sự di chuyển thuần"]] },
};
