// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const pct = (x, n = 0) => `${(x * 100).toFixed(n)}%`;
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Chương 11", title: "Phòng vệ chống bệnh tật", sub: "các hàng rào, bạch cầu và kháng thể",
    body: `
      <p class="lede">Bạn bị vi sinh vật bao quanh, và một vài loại có thể sống trong bạn và gây hại cho bạn. Cơ thể giữ chúng ở ngoài, tiêu diệt những con lọt vào, và ghi nhớ chúng.</p>
      <p>Trong hình, các <b>kháng thể</b> (xanh lam) tìm thấy vi khuẩn (đỏ) nhờ các phân tử trên bề mặt của chúng, bám vào chúng và dính chúng lại với nhau, để một <b>thực bào</b> có thể nuốt cả đám.</p>
      <p>Chương này đi từ ngoài vào trong: các <b>mầm bệnh</b>; các hàng rào da và chất nhầy; sự đông máu; rồi hai lớp của hệ miễn dịch, <b>bẩm sinh</b> (nhanh, lần nào cũng như nhau) và <b>thích nghi</b> (đặc hiệu, và có trí nhớ). Sau đó là những gì trục trặc và cách chúng ta đối phó: HIV, kháng sinh và sự kháng thuốc, vaccine và miễn dịch cộng đồng, và cách đọc dữ liệu của một dịch bệnh.</p>
`,
    cam: { target: [ST.open + 0.4, 0.3, 0], az: 10, el: 10, dist: 30 }, lit: 'antibodies', look: {}, scene: 'open',
    fig: "Các kháng thể trên vi khuẩn",
  },
  {
    kicker: "C3.2 · IB Sinh học", title: "Mầm bệnh", sub: "nguyên nhân gây bệnh truyền nhiễm",
    body: `
      <p class="lede">Một <b>bệnh truyền nhiễm</b> do một <b>mầm bệnh</b> gây ra, là một sinh vật hoặc virus xâm nhập vào vật chủ và gây hại cho nó, và có thể lây từ vật chủ này sang vật chủ khác.</p>
      <table class="data">
        <tr><th>mầm bệnh</th><th>kích thước điển hình</th><th>ví dụ</th></tr>
        ${M.PATHOGENS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <ul>${M.PATHOGENS.map(([, , , d], k) => `<li><b>${["Virus", "Vi khuẩn", "Nấm", "Sinh vật nguyên sinh"][k]}</b>: ${d}.</li>`).join('')}</ul>
      <p>Phần lớn vi khuẩn, nấm và sinh vật nguyên sinh hoàn toàn không phải là mầm bệnh. Virus không phải là tế bào và thường không được coi là sống; chúng vẫn là nguyên nhân của nhiều bệnh.</p>
      <p><b>Nhanh đến mức nào?</b> Một số vi khuẩn phân chia theo kiểu phân đôi cứ sau ${M.FISSION.minutes} phút trong điều kiện lý tưởng. Trong ${M.FISSION.hours} giờ đó là ${M.FISSION_N} lần phân chia:</p>
      <div class="eq">${tex(String.raw`2^{${M.FISSION_N}} = ${big(M.FISSION_CELLS).replace(/,/g, '{,}')}\ \text{cells from one}`)}</div>
      <p>đó là lý do một ca nhiễm có thể bén rễ trước khi hệ miễn dịch thích nghi kịp phản ứng.</p>
`,
    cam: { target: [ST.path, 0, 0], az: 0, el: 8, dist: 31 }, lit: 'bacterium', look: {}, scene: 'path',
    fig: "Bốn loại mầm bệnh",
  },
  {
    kicker: "C3.2 · IB Sinh học", title: "Da và niêm mạc", sub: "tuyến phòng thủ đầu tiên: ngăn chúng xâm nhập",
    body: `
      <p class="lede">Tuyến phòng vệ đầu tiên là một hàng rào: phần lớn mầm bệnh không bao giờ vượt qua được da và các màng nhầy.</p>
      <p><b>Da.</b> Lớp ngoài của nó dày vài tế bào, gồm các tế bào chết chứa đầy protein bền <b>keratin</b>. Vi sinh vật không thể xuyên qua nó trừ khi nó bị cắt, và các tế bào ngoài cùng luôn bong ra, mang theo vi sinh vật. Các tuyến bã tiết ra <b>chất bã</b>, giữ cho da ẩm và hơi acid, làm chậm sự phát triển của vi khuẩn.</p>
      <p><b>Các màng nhầy</b> lót đường thở, ruột, đường tiết niệu và sinh sản: những bề mặt mỏng hơn, mềm hơn, được giữ ẩm. Các tế bào đài tiết ra <b>chất nhầy</b> dính giữ lại vi sinh vật và bụi. Trong đường thở, các <b>lông chuyển</b> đập thành sóng và quét chất nhầy lên họng, nơi nó bị nuốt xuống. Chất nhầy, nước mắt và nước bọt chứa <b>lysozyme</b>, một enzyme phân giải thành tế bào vi khuẩn.</p>
      <p>Mầm bệnh bị nuốt xuống gặp acid dạ dày ở khoảng pH ${M.STOMACH_PH}, chất này tiêu diệt phần lớn chúng.</p>
      <p>Những cơ chế phòng vệ này thuộc hệ bẩm sinh: chúng giống nhau đối với mọi mầm bệnh.</p>
`,
    cam: { target: [ST.barrier, 0.9, 0], az: 6, el: 12, dist: 32 }, lit: 'cilia', look: {}, scene: 'barrier',
    fig: "Da và lớp lót đường hô hấp có lông chuyển",
  },
  {
    kicker: "C3.2 · IB Sinh học", title: "Đông máu", sub: "bịt kín vết cắt",
    body: `
      <p class="lede">Một vết cắt phá vỡ hàng rào. Sự đông máu nhanh chóng bịt kín nó, ngăn mất máu và ngăn mầm bệnh xâm nhập.</p>
      <table class="data">
        <tr><th>bước</th><th></th></tr>
        ${M.CLOT_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p><b>Tiểu cầu</b> là các mảnh tế bào trong máu, ${big(M.PLATELETS[0])}–${big(M.PLATELETS[1])} trong mỗi microlit. Tại vết cắt chúng dính vào collagen lộ ra và dính vào nhau, bịt chỗ hở, và giải phóng các <b>yếu tố đông máu</b>.</p>
      <p>Các yếu tố đông máu khởi động một <b>chuỗi thác</b> phản ứng, mỗi phản ứng hoạt hóa phản ứng tiếp theo, nên một tín hiệu nhỏ được khuếch đại. Các bước cuối của nó: protein không hoạt động <b>prothrombin</b> được chuyển thành enzyme <b>thrombin</b>, và thrombin chuyển protein huyết tương hòa tan <b>fibrinogen</b> thành <b>fibrin</b> không hòa tan.</p>
      <p>Fibrin tạo thành một mạng sợi phủ ngang vết thương (màu xanh lam trong hình) giữ lại tiểu cầu và hồng cầu: đó là cục máu đông. Tiếp xúc với không khí nó khô lại thành vảy.</p>
      <p>Vì là một chuỗi thác, sự đông máu chỉ xảy ra ở nơi nó được kích hoạt. Một cục máu đông bên trong mạch máu nguyên vẹn (huyết khối) có thể chặn dòng máu, ví dụ trong một động mạch vành.</p>
`,
    cam: { target: [ST.clot, 0.7, 0], az: 8, el: 10, dist: 32 }, lit: 'fibrin', look: {}, scene: 'clot',
    fig: "Tiểu cầu và fibrin bịt kín vết cắt",
  },
  {
    kicker: "C3.2 · IB Sinh học", title: "Miễn dịch bẩm sinh và miễn dịch thích nghi", sub: "lần nào cũng như nhau, hoặc đặc hiệu và có trí nhớ",
    body: `
      <p class="lede">Các mầm bệnh vượt qua hàng rào sẽ gặp bạch cầu. Hai hệ thống phối hợp với nhau.</p>
      <table class="data">
        <tr><th></th><th>bẩm sinh</th><th>thích nghi</th></tr>
        <tr><td>có mặt</td><td>từ khi sinh ra, ở mọi động vật</td><td>phát triển sau khi tiếp xúc; động vật có xương sống</td></tr>
        <tr><td>tính đặc hiệu</td><td>rộng: nhận ra các đặc điểm chung của mầm bệnh</td><td>đặc hiệu với một kháng nguyên</td></tr>
        <tr><td>tốc độ</td><td>trong vòng vài giờ</td><td>vài ngày ở lần đầu</td></tr>
        <tr><td>trí nhớ</td><td>không có: đáp ứng giống nhau mọi lần</td><td>có: nhanh hơn và mạnh hơn ở lần sau</td></tr>
        <tr><td>tế bào</td><td>thực bào (bạch cầu trung tính, đại thực bào)</td><td>tế bào lympho (tế bào B và T)</td></tr>
      </table>
      <table class="data">
        <tr><th>bạch cầu</th><th>loại</th><th>hệ thống</th><th></th></tr>
        ${M.WBC_TYPES.map(([a, b, c, d]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td><td>${d}</td></tr>`).join('')}
      </table>
      <p>Hai hệ thống liên kết với nhau: các đại thực bào đã nuốt một mầm bệnh trưng bày kháng nguyên của nó và nhờ đó khởi động đáp ứng thích nghi, còn kháng thể từ đáp ứng thích nghi đánh dấu mầm bệnh cho các thực bào.</p>
`,
    cam: { target: [ST.wbc, 0.2, 0], az: 0, el: 8, dist: 30 }, lit: 'macro', look: {}, scene: 'wbc',
    fig: "Tế bào thực bào và lympho bào",
  },
  {
    kicker: "C3.2 · IB Sinh học", title: "Tế bào thực bào", sub: "nuốt và tiêu hóa",
    body: `
      <p class="lede">Một <b>thực bào</b> là bạch cầu nuốt mầm bệnh bằng <b>thực bào</b>, một dạng nhập bào, và tiêu hóa chúng.</p>
      <table class="data">
        <tr><th>bước</th><th></th></tr>
        ${M.PHAGO_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Thực bào nhận ra mầm bệnh là <b>không phải của mình</b> nhờ các phân tử trên bề mặt mà tế bào của cơ thể không có. Chúng di chuyển bằng chuyển động kiểu amip và có thể chui qua giữa các tế bào của thành mao mạch để đến nơi nhiễm trùng, bị thu hút bởi các chất hóa học được giải phóng ở đó.</p>
      <p>Thực bào vươn ra các <b>chân giả</b> quanh mầm bệnh; màng hợp nhất lại và mầm bệnh nằm bên trong một túi. Các <b>lysosome</b> hợp nhất với túi và các enzyme thủy phân của chúng tiêu hóa nó.</p>
      <p>Thực bào là bẩm sinh và không đặc hiệu: một thực bào có thể nuốt nhiều loại mầm bệnh. Nó hiệu quả hơn nhiều khi kháng thể đã bám vào mầm bệnh.</p>
      <p>Nhiều thực bào chết, cùng với mô chết và vi khuẩn, tạo thành <b>mủ</b> tại nơi nhiễm trùng.</p>
`,
    cam: { target: [ST.phago + 0.6, 0, 0], az: 8, el: 10, dist: 30 }, lit: 'pseudo', look: {}, scene: 'phago',
    fig: "Thực bào",
  },
  {
    kicker: "C3.2 · IB Sinh học", title: "Kháng nguyên và kháng thể", sub: "nhận biết theo hình dạng",
    body: `
      <p class="lede">Hệ thích nghi nhận ra mầm bệnh nhờ các <b>kháng nguyên</b> của chúng và tiêu diệt chúng bằng các <b>kháng thể</b>, do <b>tế bào lympho B</b> tạo ra.</p>
      <p>Một <b>kháng nguyên</b> là phân tử kích thích sản xuất kháng thể. Kháng nguyên thường là protein hoặc glycoprotein (đôi khi là polysaccharide) trên bề mặt mầm bệnh, hoặc một độc tố mà nó giải phóng. Tế bào của chính chúng ta cũng mang kháng nguyên, mà hệ miễn dịch thường coi là <b>của mình</b>; các kháng nguyên A và B trên hồng cầu là lý do máu để truyền phải được ghép hợp.</p>
      <p>Một <b>kháng thể</b> là một protein gồm ${M.AB.chains} chuỗi polypeptide, ${M.AB.heavy} chuỗi nặng và ${M.AB.light} chuỗi nhẹ, được giữ bằng các cầu disulfide thành hình chữ Y. Đầu các nhánh là <b>vùng biến đổi</b>, khác nhau ở mỗi loại kháng thể: mỗi vùng tạo thành một vị trí gắn có hình dạng và điện tích khớp với một kháng nguyên. Phần thân là <b>vùng hằng định</b>, được các bộ phận khác của hệ miễn dịch nhận ra.</p>
      <p>Với ${M.AB.sites} vị trí gắn, một kháng thể có thể nối hai mầm bệnh. Kháng thể giúp ích bằng cách:</p>
      <ul>
        <li><b>ngưng kết</b>: dính các mầm bệnh lại với nhau, để thực bào nuốt nhiều con cùng lúc;</li>
        <li><b>trung hòa</b>: che các vị trí virus dùng để xâm nhập tế bào, hoặc chặn độc tố;</li>
        <li><b>đánh dấu</b>: làm cho thực bào dễ nhận ra mầm bệnh hơn;</li>
        <li><b>hoạt hóa bổ thể</b>: các protein đục lỗ trên màng vi khuẩn.</li>
      </ul>
      <p>Mỗi tế bào lympho B chỉ tạo một loại kháng thể, loại này cũng được nó mang trên bề mặt làm thụ thể. Cơ thể có hàng triệu tế bào B khác nhau, nên sẽ có tế bào khớp với hầu như mọi kháng nguyên.</p>
`,
    cam: { target: [ST.ab - 0.4, 0, 0], az: 0, el: 6, dist: 29 }, lit: 'antibody', look: {}, scene: 'ab',
    fig: "Một kháng thể và kháng nguyên của nó",
  },
  {
    kicker: "C3.2 · IB Sinh học", title: "Chọn lọc dòng", sub: "dòng vừa khớp sẽ được nhân lên",
    body: `
      <p class="lede">Trong hàng triệu tế bào B, chỉ cần một số ít tế bào có kháng thể khớp với kháng nguyên mới. Cơ thể chọn chúng ra và tạo nhiều bản sao.</p>
      <ol>
        <li>Một đại thực bào nuốt mầm bệnh và <b>trình diện</b> các kháng nguyên của nó trên bề mặt của chính mình.</li>
        <li>Một <b>tế bào T hỗ trợ</b> có thụ thể khớp với kháng nguyên sẽ gắn vào nó và được hoạt hóa.</li>
        <li>Một tế bào B có thụ thể kháng thể khớp với kháng nguyên sẽ gắn vào nó. Tế bào T hỗ trợ đã hoạt hóa gắn vào tế bào B đó và hoạt hóa nó, trực tiếp và bằng cách giải phóng các chất hóa học tín hiệu (cytokine).</li>
        <li>Tế bào B đã hoạt hóa phân chia liên tục bằng nguyên phân: <b>nhân dòng</b>. Mọi tế bào của dòng đều tạo cùng một kháng thể.</li>
        <li>Phần lớn trở thành <b>tương bào</b>, có nhiều lưới nội chất hạt, tiết kháng thể với lượng lớn trong vài ngày hoặc vài tuần. Một số trở thành <b>tế bào nhớ</b> sống lâu.</li>
      </ol>
      <p>Đây là <b>chọn lọc dòng</b>: kháng nguyên chọn ra dòng tế bào. Sự hoạt hóa cần cả kháng nguyên và một tế bào T hỗ trợ, điều này bảo vệ chống lại việc tấn công chính cơ thể.</p>
      <p><b>Ví dụ.</b> Nếu một tế bào B đã hoạt hóa phân chia cứ ${M.CLONE.hours} giờ một lần (một tốc độ giả định) trong ${M.CLONE_DAYS} ngày, thì đó là ${M.CLONE_N} lần phân chia: ${tex.inline(String.raw`2^{${M.CLONE_N}} = ${M.CLONE_CELLS}`)} tế bào từ một tế bào. Hình cho thấy ${M.CLONE.gens} lần phân chia, ${M.cellsAfter(M.CLONE.gens)} tế bào.</p>
      <p>Quá trình này mất vài ngày, đó là lý do đáp ứng đầu tiên với một mầm bệnh mới diễn ra chậm.</p>
`,
    cam: { target: [ST.clone - 0.4, 0.2, 0], az: 0, el: 6, dist: 34 }, lit: 'clone', look: {}, scene: 'clone',
    fig: "Chọn lọc và nhân dòng",
  },
  {
    kicker: "C3.2 · IB Sinh học", title: "Trí nhớ miễn dịch", sub: "lần thứ hai nhanh hơn và mạnh hơn",
    body: `
      <p class="lede"><b>Miễn dịch</b> là khả năng đề kháng với một bệnh truyền nhiễm, nhờ có kháng thể hoặc tế bào nhớ chống lại mầm bệnh của nó.</p>
      <p>Sau khi một ca nhiễm được loại bỏ, các tương bào chết đi và nồng độ kháng thể giảm. Các <b>tế bào nhớ</b> vẫn còn, trong nhiều năm hoặc suốt đời.</p>
      <p>Ở lần tiếp xúc thứ hai với cùng kháng nguyên, các tế bào nhớ phân chia ngay thành tương bào. <b>Đáp ứng thứ cấp</b> nhanh hơn, lớn hơn nhiều và kéo dài lâu hơn, nên mầm bệnh thường bị tiêu diệt trước khi gây ra triệu chứng.</p>
      <table class="data">
        <tr><th>trong hình</th><th>sơ cấp</th><th>thứ cấp</th></tr>
        <tr><td>tiếp xúc</td><td>ngày ${M.MEM.p1[0]}</td><td>ngày ${M.MEM.p2[0]}</td></tr>
        <tr><td>số ngày đến đỉnh</td><td>${M.LAG1}</td><td>${M.LAG2}</td></tr>
        <tr><td>mức tăng kháng thể ở đỉnh</td><td>1×</td><td>khoảng ${Math.round(M.PEAK_RATIO)}×</td></tr>
      </table>
      <p>(Giá trị minh họa; lưu ý thang đo là logarit.) Đây là miễn dịch chủ động thu được. Một em bé nhận miễn dịch thụ động từ các kháng thể truyền qua nhau thai và trong sữa mẹ: nó có tác dụng ngay, nhưng không có tế bào nhớ được tạo ra, nên nó mất dần.</p>
`,
    cam: { target: [ST.mem + 0.2, 0.3, 0], az: 0, el: 4, dist: 32 }, lit: 'response', look: {}, scene: 'mem',
    fig: "Đáp ứng sơ cấp và thứ cấp",
  },
  {
    kicker: "C3.2 · IB Sinh học", title: "HIV và AIDS", sub: "một virus tấn công hệ miễn dịch",
    body: `
      <p class="lede">HIV nhiễm vào và phá hủy chính những tế bào điều phối đáp ứng thích nghi, các <b>tế bào T hỗ trợ</b>.</p>
      <p><b>Lây truyền.</b> HIV truyền qua các dịch cơ thể: máu, tinh dịch, dịch âm đạo và sữa mẹ. Nó lan qua quan hệ tình dục không an toàn, qua kim tiêm dùng chung ở người dùng ma túy, từ mẹ sang con khi sinh hoặc cho con bú, và từng lan qua truyền máu chưa được sàng lọc.</p>
      <p><b>Nhiễm.</b> HIV gắn vào các thụ thể <b>CD4</b> trên tế bào T hỗ trợ và đi vào. Nó là một retrovirus: enzyme phiên mã ngược của nó sao chép RNA thành DNA, rồi DNA này được gắn vào nhiễm sắc thể của chính tế bào. Tế bào tạo ra các virus mới, chúng nảy chồi ra khỏi nó (hình), và các tế bào bị nhiễm cuối cùng bị phá hủy.</p>
      <p>Nếu không điều trị, số lượng tế bào T hỗ trợ giảm chậm qua nhiều năm. Một số lượng khỏe mạnh là ${M.HIV.normal[0]}–${M.HIV.normal[1]} trên mm<sup>3</sup> máu; dưới ${M.HIV.aids}, người đó mắc <b>AIDS</b> (hội chứng suy giảm miễn dịch mắc phải). Trong đường cong minh họa của hình, số lượng giảm ${M.CD4_RATE} trên mm<sup>3</sup> mỗi năm và xuống dưới ${M.HIV.aids} sau khoảng ${Math.round(M.AIDS_YEAR)} năm.</p>
      <p>Không có tế bào T hỗ trợ, tế bào B không được hoạt hóa và kháng thể không được tạo ra, nên các <b>nhiễm trùng cơ hội</b> mà một hệ miễn dịch khỏe mạnh sẽ kiểm soát được, như viêm phổi, lao và một số bệnh ung thư, trở nên đe dọa tính mạng.</p>
      <p>Các thuốc kháng retrovirus giữ virus trong tầm kiểm soát, nên người nhiễm HIV được điều trị có thể sống lâu và không lây cho người khác.</p>
`,
    cam: { target: [ST.hiv + 0.4, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'virions', look: {}, scene: 'hiv',
    fig: "HIV nảy chồi; số lượng tế bào T",
  },
  {
    kicker: "C3.2 · IB Sinh học", title: "Kháng sinh và sự kháng thuốc", sub: "chọn lọc tự nhiên trong đĩa petri",
    body: `
      <p class="lede"><b>Kháng sinh</b> là các chất hóa học giết vi khuẩn hoặc ngăn chúng phát triển, bằng cách chặn các quá trình mà vi khuẩn cần còn tế bào người không có.</p>
      <table class="data">
        <tr><th>kháng sinh chặn</th><th>ví dụ</th><th>vì sao tế bào của ta không bị hại</th></tr>
        <tr><td>tổng hợp thành tế bào</td><td>penicillin</td><td>tế bào động vật không có thành tế bào</td></tr>
        <tr><td>tổng hợp protein trên ribosome 70S</td><td>streptomycin, tetracycline</td><td>tế bào chất của ta có ribosome 80S</td></tr>
      </table>
      <p>Kháng sinh không có tác dụng với <b>virus</b>: virus không có chuyển hóa riêng, và chúng dùng ribosome và enzyme của tế bào vật chủ. Các nhiễm trùng do virus cần thuốc kháng virus, hoặc vaccine để phòng ngừa.</p>
      <p><b>Sự kháng thuốc.</b> Trong một quần thể vi khuẩn lớn, một vài con có thể, do đột biến hoặc do nhận một gene từ vi khuẩn khác (trên plasmid), kháng được một loại kháng sinh. Khi nó được dùng, những con nhạy cảm chết còn những con kháng thuốc sống sót và nhân lên: <b>chọn lọc tự nhiên</b>. Hình bắt đầu với ${M.RES.resistant} tế bào kháng thuốc trong ${M.RES.n}.</p>
      <p><b>Ví dụ.</b> Nếu ${M.SURV.start} tế bào kháng thuốc sống sót phân chia cứ ${M.SURV.minutes} phút một lần, thì trong ${M.SURV.hours} giờ (${M.SURV_N} lần phân chia) có ${M.SURV.start} × 2<sup>${M.SURV_N}</sup> = ${big(M.SURV_CELLS)}.</p>
      <p>Lạm dụng làm lan rộng sự kháng thuốc: dùng kháng sinh cho nhiễm trùng do virus, không dùng hết liệu trình, và dùng thường xuyên cho vật nuôi. MRSA (<i>Staphylococcus aureus</i> kháng methicillin) và lao kháng đa thuốc kháng nhiều loại kháng sinh.</p>
`,
    cam: { target: [ST.resist, -0.4, 0], az: 0, el: 42, dist: 25 }, lit: 'resistantb', look: {}, scene: 'resist',
    fig: "Chọn lọc tính kháng thuốc",
  },
  {
    kicker: "C3.2 · IB Sinh học", title: "Vaccine và miễn dịch cộng đồng", sub: "trí nhớ miễn dịch mà không cần mắc bệnh",
    body: `
      <p class="lede">Một <b>vaccine</b> cho hệ miễn dịch tiếp xúc với các kháng nguyên của mầm bệnh mà không gây bệnh, để các tế bào nhớ được tạo ra từ trước.</p>
      <p>Vaccine có thể chứa mầm bệnh đã làm yếu (giảm độc lực) hoặc đã chết, một độc tố bất hoạt, các protein kháng nguyên tinh chế, hoặc mRNA hay DNA khiến chính tế bào của cơ thể tạo ra kháng nguyên trong một thời gian ngắn. Tiếp theo là đáp ứng sơ cấp, với chọn lọc dòng và tế bào nhớ; một liều nhắc lại cho đáp ứng thứ cấp và sự bảo vệ lâu hơn.</p>
      <p><b>Miễn dịch cộng đồng.</b> Khi đủ nhiều người có miễn dịch, một người nhiễm hiếm khi gặp ai dễ mắc, các chuỗi lây truyền bị đứt, và ngay cả những người chưa tiêm (trẻ sơ sinh, những người không thể tiêm) cũng được bảo vệ.</p>
      <p>Nếu mỗi ca bệnh sẽ lây cho <i>R</i><sub>0</sub> người khác trong một quần thể hoàn toàn dễ mắc, thì tỉ lệ <i>p</i> phải có miễn dịch là</p>
      <div class="eq">${tex(String.raw`p = 1 - \frac{1}{R_0}`)}</div>
      <table class="data">
        <tr><th>bệnh</th><th><i>R</i><sub>0</sub> (khoảng)</th><th>ngưỡng miễn dịch cộng đồng</th></tr>
        ${M.R0S.map(([d, r]) => `<tr><td>${d}</td><td>${r}</td><td>${pct(M.herd(r))}</td></tr>`).join('')}
      </table>
      <p>Trong hình, mỗi thị trấn bắt đầu với một ca bệnh. Với ${pct(M.TOWNS[0].vaccinated / M.TOWNS[0].n)} đã tiêm vaccine, bệnh lan đến ${M.TOWNS[0].infected} người; với ${pct(M.TOWNS[1].vaccinated / M.TOWNS[1].n)}, nó không lây cho ai khác.</p>
`,
    cam: { target: [ST.herd, 0.1, 0], az: 0, el: 6, dist: 34 }, lit: 'vaccinated', look: {}, scene: 'herd',
    fig: "Hai thị trấn, mỗi nơi một ca bệnh",
  },
  {
    kicker: "C3.2 · IB Sinh học", title: "Bệnh lây từ động vật sang người và dịch bệnh", sub: "đọc dữ liệu của một đợt bùng phát",
    body: `
      <p class="lede">Một <b>bệnh lây từ động vật sang người</b> là bệnh truyền nhiễm lây từ các động vật khác sang con người. Phần lớn các bệnh truyền nhiễm mới là bệnh lây từ động vật sang người.</p>
      <table class="data">
        <tr><th>bệnh</th><th>từ</th></tr>
        ${M.ZOONOSES.map(([a, b]) => `<tr><td>${a}</td><td>${b}</td></tr>`).join('')}
      </table>
      <p>Nguy cơ tăng lên khi người và động vật tiếp xúc gần: chăn nuôi, buôn bán động vật hoang dã và phá rừng.</p>
      <p><b>Một đường cong dịch bệnh.</b> Hình là một mô hình đơn giản (giả định): ${big(M.SIR.N)} người, ${M.SIR.I0} ca đầu tiên, <i>R</i><sub>0</sub> = ${M.SIR.R0}, mỗi ca có khả năng lây trong ${M.SIR.days} ngày, và không có biện pháp kiểm soát. Ban đầu số ca tăng theo hàm mũ, cứ khoảng ${f(M.DOUBLING, 1)} ngày lại gấp đôi; đường cong đạt đỉnh vào ngày ${M.PEAK_DAY} với khoảng ${big(Math.round(M.PEAK_CASES / 100) * 100)} ca mới mỗi ngày, khi đã có nhiều người miễn dịch đến mức mỗi ca lây cho ít hơn một người khác; đến cuối có ${pct(M.ATTACK)} người đã bị nhiễm. Phong tỏa, giãn cách và vaccine làm giảm <i>R</i> hiệu dụng và làm phẳng đường cong.</p>
      <p><b>Đánh giá dữ liệu</b> từ một dịch bệnh thật như COVID-19:</p>
      <ul>
        <li><b>Tỉ lệ tử vong theo ca bệnh</b> là số ca tử vong ÷ số ca được xác nhận: ${big(M.CFR.deaths)} ÷ ${big(M.CFR.cases)} = ${f(M.CFR_PCT, 1)}% (số liệu giả định). Nếu nhiều ca nhẹ không bao giờ được xét nghiệm, nó đánh giá quá cao nguy cơ cho mỗi ca nhiễm.</li>
        <li>Số ca tử vong chậm hơn số ca nhiễm nhiều tuần, nên số ca tử vong tăng có thể theo sau số ca bệnh giảm.</li>
        <li>Số ca bệnh phụ thuộc vào lượng xét nghiệm được thực hiện; tử vong vượt mức (số ca tử vong cao hơn mức thông thường của mùa) tránh được sai lệch đó.</li>
        <li>So sánh theo đầu người, và trên thang logarit khi tăng trưởng theo hàm mũ.</li>
      </ul>
`,
    cam: { target: [ST.epi, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'epicurve', look: {}, scene: 'epi',
    fig: "Một đường cong dịch bệnh",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const town = k => s => { const T = M.TOWNS[k]; return [['vaccinated', `${T.vaccinated} of ${T.n}`], ["số người đã nhiễm cho đến nay", `${M.infectedBy(T, M.townStep(s.c))}`]]; };
export const PLATES = {
  bacteria: { text: "Vi khuẩn: một mầm bệnh. Các chấm lồi màu đỏ là kháng nguyên, những phân tử trên bề mặt mà hệ miễn dịch nhận ra là không phải của mình.", facts: () => [['size', "1–5 µm"]] },
  antibodies: { text: "Kháng thể: các protein hình chữ Y do tương bào tạo ra. Mỗi kháng thể gắn với một kháng nguyên; với hai vị trí gắn, chúng kết các mầm bệnh lại với nhau.", facts: () => [["các vị trí gắn", `${M.AB.sites}`]] },
  phagocyte: { text: "Một thực bào: nó nuốt mầm bệnh, dễ hơn khi kháng thể đã đánh dấu chúng.", facts: () => [] },
  virus: { text: "Một virus: vật chất di truyền trong lớp vỏ protein, với các protein bề mặt đóng vai trò kháng nguyên. Nó chỉ nhân lên bên trong tế bào vật chủ.", facts: () => [['size', M.PATHOGENS[0][1]], ['examples', "cúm, sởi, HIV"]] },
  bacterium: { text: "Một vi khuẩn đang phân chia theo kiểu phân đôi. Những loại gây bệnh làm hại tế bào hoặc giải phóng độc tố.", facts: () => [['size', M.PATHOGENS[1][1]], ["phân chia nhanh nhất", `khoảng ${M.FISSION.minutes} phút một lần`]] },
  fungus: { text: "Một nấm men, một loại nấm đơn bào, đang nảy chồi; các nấm khác mọc thành sợi (sợi nấm). Candida gây bệnh tưa miệng.", facts: () => [['walls', 'chitin']] },
  protist: { text: "Plasmodium, sinh vật nguyên sinh gây sốt rét, bên trong một hồng cầu. Nó do muỗi mang đi.", facts: () => [["tế bào chủ", "hồng cầu"]] },
  skin: { text: "Lớp ngoài của da: các tế bào chết chứa đầy keratin, một hàng rào bền, không thấm nước, liên tục bong ra.", facts: () => [['secretion', 'sebum']] },
  skinbact: { text: "Vi khuẩn rơi xuống da nhưng không thể xuyên qua da nguyên vẹn; chúng bong ra cùng các tế bào chết.", facts: () => [] },
  mucosa: { text: "Một màng nhầy: lớp biểu mô sống được giữ ẩm bởi chất nhầy từ các tế bào đài.", facts: () => [['lines', "đường thở, ruột, đường tiết niệu và sinh sản"]] },
  cilia: { text: "Các lông chuyển trên tế bào biểu mô đập thành sóng đồng bộ, đưa chất nhầy lên và ra khỏi đường thở.", facts: () => [["số nhịp mỗi vòng (hình)", `${M.BAR.beat}`]] },
  mucus: { text: "Chất nhầy: dính, giữ lại vi sinh vật và bụi; nó cũng chứa lysozyme, tấn công thành vi khuẩn.", facts: () => [] },
  wall: { text: "Thành một mạch máu bị cắt. Collagen lộ ra bên dưới là nơi tiểu cầu dính vào.", facts: () => [] },
  platelets: { text: "Tiểu cầu: các mảnh tế bào. Tại vết cắt chúng dính lại, tạo nút bịt và giải phóng các yếu tố đông máu.", facts: s => [['now', M.clotStep(s.c)], ["trong máu", `${big(M.PLATELETS[0])}–${big(M.PLATELETS[1])} trên µL`]] },
  fibrin: { text: "Fibrin: các sợi protein không hòa tan được thrombin tạo ra từ fibrinogen hòa tan. Chúng tạo thành mạng lưới của cục máu đông.", facts: s => [['now', M.clotStep(s.c)]] },
  rbcs: { text: "Hồng cầu chảy qua; một số bị mắc vào mạng fibrin và trở thành một phần của cục máu đông.", facts: () => [] },
  bleed: { text: "Máu thoát ra qua vết cắt cho đến khi cục máu đông bịt kín nó.", facts: () => [] },
  neut: { text: "Một bạch cầu trung tính: loại bạch cầu phổ biến nhất, một thực bào có nhân gồm nhiều thùy. Thuộc hệ bẩm sinh.", facts: () => [["tỉ lệ trong số bạch cầu", "khoảng 50–70%"]] },
  macro: { text: "Một đại thực bào: một thực bào lớn, sống lâu. Sau khi nuốt một mầm bệnh nó trình diện kháng nguyên của mầm bệnh cho các tế bào T hỗ trợ.", facts: () => [['system', "bẩm sinh (và nó khởi động miễn dịch thích nghi)"]] },
  bcell: { text: "Một tế bào lympho B: nó mang các bản sao của một loại kháng thể duy nhất trên bề mặt làm thụ thể.", facts: () => [['system', 'adaptive']] },
  tcell: { text: "Một tế bào lympho T hỗ trợ: các thụ thể của nó nhận ra kháng nguyên do đại thực bào trình diện; sau đó nó hoạt hóa các tế bào B tương ứng.", facts: () => [['system', 'adaptive']] },
  phagocyte2: { text: "Một thực bào: nó nuốt vi khuẩn bằng nhập bào và tiêu hóa nó.", facts: s => [['now', M.phagoStep(s.c)]] },
  pbact: { text: "Vi khuẩn: được nhận ra là không phải của mình nhờ các phân tử trên bề mặt.", facts: s => [['now', M.phagoStep(s.c)]] },
  phagosome: { text: "Thực bào thể: túi mà vi khuẩn cuối cùng nằm trong, làm từ chính màng của thực bào.", facts: () => [] },
  plyso: { text: "Lysosome: chúng hợp nhất với thực bào thể và giải phóng các enzyme thủy phân tiêu hóa vi khuẩn.", facts: () => [] },
  pseudo: { text: "Chân giả: các phần kéo dài của thực bào khép lại quanh vi khuẩn.", facts: () => [] },
  antibody: { text: "Một kháng thể: 2 chuỗi nặng và 2 chuỗi nhẹ nối với nhau bằng các cầu disulfide. Các vùng biến đổi ở đầu nhánh tạo thành các vị trí gắn.", facts: () => [['chains', `${M.AB.chains}`], ["các vị trí gắn", `${M.AB.sites}`]] },
  antigen: { text: "Kháng nguyên tương ứng: hình dạng và điện tích của nó khớp với vị trí gắn, nên nó gắn vào.", facts: () => [] },
  wrong: { text: "Một kháng nguyên khác: nó không khớp với vị trí gắn của kháng thể này, nên không gắn. Một kháng thể khác thì có thể.", facts: () => [] },
  bcells: { text: "Các tế bào B, mỗi tế bào có một thụ thể kháng thể khác nhau (thể hiện bằng hình dạng đầu nhánh). Chỉ một loại khớp với kháng nguyên.", facts: () => [] },
  cantigen: { text: "Kháng nguyên chỉ gắn vào các thụ thể khớp với nó.", facts: () => [] },
  helper: { text: "Một tế bào T hỗ trợ, đã được hoạt hóa bởi kháng nguyên trình diện trên một đại thực bào, giờ hoạt hóa tế bào B được chọn.", facts: () => [] },
  clone: { text: "Nhân dòng: tế bào B đã hoạt hóa phân chia bằng nguyên phân, hết lần này đến lần khác; mọi hậu duệ của nó đều tạo cùng một kháng thể.", facts: s => [["số lần phân chia cho đến nay", `${M.cloneGen(s.c)}`], ['cells', `${M.cellsAfter(M.cloneGen(s.c))}`]] },
  plasma: { text: "Tương bào: chứa đầy lưới nội chất hạt, chúng tiết kháng thể với lượng lớn, rồi chết sau vài ngày hoặc vài tuần.", facts: () => [] },
  memoryc: { text: "Tế bào nhớ: sống lâu; ở lần tiếp xúc thứ hai chúng phân chia ngay, cho đáp ứng nhanh và mạnh.", facts: () => [] },
  response: { text: "Nồng độ kháng thể theo thời gian (thang logarit, minh họa). Đáp ứng thứ cấp nhanh hơn và lớn hơn nhiều.", facts: s => { const d = M.memDay(s.c); return [['day', f(d, 0)], ['antibody', f(M.level(d), 0)]]; } },
  exposures: { text: "Hai lần tiếp xúc với cùng một kháng nguyên: một ca nhiễm, hoặc một liều vaccine và một liều nhắc lại.", facts: () => [['first', `day ${M.MEM.p1[0]}`], ['second', `day ${M.MEM.p2[0]}`]] },
  tcell2: { text: "Một tế bào T hỗ trợ bị HIV nhiễm, virus đi vào qua các thụ thể CD4 của nó. DNA của nó giờ mang các gene của virus.", facts: () => [] },
  virions: { text: "Các hạt HIV mới nảy chồi từ tế bào bị nhiễm, mỗi hạt được bọc trong một mảnh màng của nó.", facts: () => [] },
  cd4curve: { text: "Số tế bào T hỗ trợ trên mm³ máu khi nhiễm HIV không điều trị (minh họa): giảm nhanh, hồi phục một phần, rồi giảm chậm.", facts: s => { const y = M.hivYear(s.c); return [['year', f(y, 1)], ['count', `${Math.round(M.cd4(y))} trên mm³`]]; } },
  aidsline: { text: `Dưới ${M.HIV.aids} tế bào T hỗ trợ trên mm³ người đó mắc AIDS: các nhiễm trùng cơ hội bén rễ.`, facts: () => [["đạt được sau (hình)", `khoảng ${Math.round(M.AIDS_YEAR)} năm`]] },
  dish: { text: "Một đĩa nuôi một loài vi khuẩn, phần lớn nhạy cảm với kháng sinh.", facts: s => [['now', M.resStep(s.c)]] },
  sensitive: { text: "Vi khuẩn nhạy cảm: kháng sinh giết chúng.", facts: () => [["lúc đầu", `${M.RES.n - M.RES.resistant}`]] },
  resistantb: { text: "Vi khuẩn kháng thuốc: chúng sống sót và, không có đối thủ cạnh tranh, nhân lên. Quần thể tiếp theo là kháng thuốc.", facts: () => [["lúc đầu", `${M.RES.resistant}`]] },
  antibiotic: { text: "Kháng sinh khuếch tán ra từ đĩa giấy vào thạch.", facts: () => [] },
  vaccinated: { text: "Người đã tiêm vaccine: có miễn dịch, nên không mắc bệnh và cũng không truyền bệnh đi.", facts: s => [["thị trấn A", town(0)(s)[1][1] + ' infected'], ["thị trấn B", town(1)(s)[1][1] + ' infected']] },
  susceptible: { text: "Người dễ mắc: không có miễn dịch. Họ có bị lây hay không phụ thuộc vào ai đứng giữa họ và một ca bệnh.", facts: () => [] },
  infected: { text: "Người bị nhiễm truyền bệnh cho những người hàng xóm dễ mắc.", facts: town(0) },
  recovered: { text: "Người đã hồi phục: về sau có miễn dịch (trong mô hình này).", facts: () => [] },
  epicurve: { text: "Số ca mới mỗi ngày trong một mô hình dịch bệnh đơn giản (giả định, không có biện pháp kiểm soát). Vùng tô bóng là số ca tính đến nay.", facts: s => { const d = M.epiDay(s.c); return [['day', f(d, 0)], ["ca mới", big(M.epiAt(d))]]; } },
  peak: { text: "Đỉnh: từ đây mỗi ca lây cho ít hơn một người khác, vì đã có quá nhiều người miễn dịch.", facts: () => [['day', `${M.PEAK_DAY}`], ["ca mới", big(M.PEAK_CASES)]] },
};
