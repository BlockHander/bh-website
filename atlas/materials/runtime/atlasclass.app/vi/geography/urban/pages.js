// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST, mapAt } from './world.js';

const n = x => x.toLocaleString('en-US'), pc = x => `${Math.round(x)}%`, mil = v => `${v.toFixed(1)} million`;
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const W = M.WORLD, G = M.GRAV, gAB = M.gravity(G.a.p, G.b.p, G.dAB), gAC = M.gravity(G.a.p, G.c.p, G.dAC);
const det = M.change(M.DETROIT, 1950, 2020), hou = M.change(M.HOUSTON, 1950, 2020);
const model = k => M.modelOf(k);
const zoneList = k => [...new Set(model(k).zones.map(z => z.short))].join(', ');

export const PAGES = [
  {
    kicker: "Chương 6", title: "Đô thị và sử dụng đất đô thị", sub: "các mô hình thành phố, mật độ và tính bền vững",
    body: `
      <p class="lede">Năm 1950, ${val(W, 1950)}% dân số thế giới sống ở các thành phố và thị trấn. Đến năm 2018 con số này là ${val(W, 2018)}%, và Liên Hợp Quốc dự báo ${val(W, 2050)}% vào năm 2050: dân số đô thị tăng từ ${n(Math.round(M.URBAN_POP[1950] * 1000))} triệu lên ${M.URBAN_POP[2018]} tỉ trong chưa đầy bảy mươi năm (LHQ, <i>World Urbanization Prospects 2018</i>).</p>
      <p>Chương này đặt ra bốn câu hỏi. <b>Vì sao các thành phố phát triển ở nơi chúng phát triển</b>: vị trí (site) và tình thế (situation) của chúng, các cái nôi nơi những thành phố đầu tiên mọc lên, và các lực (nông sản dư thừa, công nghiệp, giao thông, thương mại) thu hút người dân đến. <b>Các thành phố liên hệ với nhau thế nào</b>: hệ thống phân cấp của các thành phố thế giới, quy tắc thứ hạng–quy mô và các thành phố nguyên thủy (primate city), và lí thuyết địa điểm trung tâm. <b>Bên trong một thành phố được sắp xếp ra sao</b>: các mô hình đồng tâm, hình quạt, đa hạt nhân và thiên hà, các mô hình thành phố Mỹ Latinh, châu Phi và Đông Nam Á, và lí thuyết giá thuê cạnh tranh nằm bên dưới chúng. Và <b>điều gì đang trục trặc và các thành phố đối phó ra sao</b>: sự lan tràn đô thị, sự phân biệt cư trú, quý tộc hóa đô thị, các khu định cư phi chính thức, ô nhiễm, và việc quy hoạch nhằm làm cho các thành phố bền vững.</p>
      <p>Hình vẽ là một thành phố (giả định) lớn lên cùng thế giới: các khối nhà của nó được xây ra đến một bán kính theo tỉ lệ dân số đô thị của thế giới, từ 1950 đến 2050, cao nhất ở trung tâm nơi đất đắt nhất. ${red("Đỏ")} là khu trung tâm thương mại; ${blue('blue')}, hai tuyến đường sắt cắt ngang qua nó.</p>
      <table class="data">
        <tr><th>chủ đề</th><th></th></tr>
        <tr><td>6.1</td><td>Nguồn gốc và những tác động của đô thị hóa</td></tr>
        <tr><td>6.2</td><td>Các thành phố trên thế giới</td></tr>
        <tr><td>6.3</td><td>Thành phố và toàn cầu hóa</td></tr>
        <tr><td>6.4</td><td>Quy mô và sự phân bố của các thành phố</td></tr>
        <tr><td>6.5</td><td>Cấu trúc bên trong của các thành phố</td></tr>
        <tr><td>6.6</td><td>Mật độ và sử dụng đất</td></tr>
        <tr><td>6.7</td><td>Cơ sở hạ tầng</td></tr>
        <tr><td>6.8</td><td>Tính bền vững của đô thị</td></tr>
        <tr><td>6.9</td><td>Dữ liệu đô thị</td></tr>
        <tr><td>6.10</td><td>Những thách thức của biến đổi đô thị</td></tr>
        <tr><td>6.11</td><td>Những thách thức về tính bền vững của đô thị</td></tr>
      </table>
      <p>Chương 6 chiếm khoảng 12–17% bài thi AP.</p>`,
    cam: { target: [ST.cover, 0.8, 0.8], az: 0, el: 36, dist: 36 }, lit: 'cbd', look: {}, scene: 'cover',
    fig: "Một thành phố lớn lên cùng thế giới",
  },
  {
    kicker: '6.1', title: "Nguồn gốc và những tác động của đô thị hóa", sub: "vị trí, tình thế và những thành phố đầu tiên",
    body: `
      <p class="lede">Mỗi thành phố có một <b>vị trí (site)</b>, tức đặc điểm tự nhiên của nơi nó tọa lạc, và một <b>tình thế (situation)</b>, tức địa điểm của nó so với các nơi khác. Cả hai giải thích vì sao thành phố bắt đầu ở nơi nó bắt đầu và vì sao nó lớn lên hay suy tàn.</p>
      <p><b>Vị trí (site)</b> là bản thân mảnh đất: địa hình, nước, đất, khí hậu, khả năng phòng thủ. Paris bắt đầu trên đảo Île de la Cité, một hòn đảo trên sông Seine vừa dễ phòng thủ vừa dễ qua lại; New York có một trong những hải cảng tự nhiên lớn của thế giới. <b>Tình thế (situation)</b> là sự kết nối: thành phố nằm giữa những gì. Singapore kiểm soát eo biển Malacca giữa Ấn Độ Dương và biển Đông; tình thế của New York thay đổi hoàn toàn năm 1825 khi kênh đào Erie nối hải cảng của nó với các Hồ Lớn. Một vị trí tốt có thể mất giá trị khi tình thế thay đổi (một cảng sông bị đường sắt bỏ qua), và một thành phố có thể tạo lại vị trí của mình (Chicago nâng cao các con phố; Dubai xây các hòn đảo).</p>
      <p><b>Những cái nôi đô thị đầu tiên.</b> Các thành phố xuất hiện ở nơi nông nghiệp tạo ra <b>sản phẩm dư thừa</b>: lương thực đủ để một số người rời ruộng đồng đi cai trị, thờ phụng, buôn bán, chế tạo đồ vật và đánh trận. Sản phẩm dư thừa nuôi dưỡng <b>sự phân tầng xã hội</b> (thầy tế, người cai trị, binh lính, thợ thủ công), và các thành phố là trung tâm của tôn giáo, chính quyền, phòng thủ và trao đổi. CED nêu tên sáu cái nôi:</p>
      <table class="data">
        <tr><th>cái nôi</th><th>một thành phố sơ khai</th><th>khoảng</th></tr>
        ${M.HEARTHS.map(h => `<tr><td>${h.name}</td><td>${h.city}</td><td>${M.bce(h.y)}</td></tr>`).join('')}
      </table>
      <p>(Niên đại chỉ là gần đúng và còn tranh cãi: các nhà khảo cổ xác định niên đại của những khu định cư giống thành phố đầu tiên khác nhau.) Bốn trong sáu cái nôi lớn lên bên các con sông lớn (nước, phù sa, giao thông); Caral lớn lên trong một thung lũng sa mạc gần Thái Bình Dương, được nuôi dưỡng nhờ biển và hệ thống tưới tiêu.</p>
      <p><b>Điều gì thúc đẩy đô thị hóa kể từ đó.</b> Cách mạng Công nghiệp kéo dân nông thôn vào các thị trấn công xưởng, còn máy móc nông nghiệp đẩy họ rời khỏi đất. Mỗi công nghệ <b>giao thông</b> mới lại định hình lại các thành phố: thành phố đi bộ thì nhỏ gọn; xe điện và đường sắt đi làm giúp chúng trải dài dọc theo các tuyến; ô tô và đường cao tốc giúp chúng lan ra mọi hướng. <b>Truyền thông</b> (điện báo, điện thoại, internet) giúp văn phòng tách khỏi nhà máy và trụ sở tách khỏi chi nhánh. Các thành phố lớn lên nhờ <b>di cư từ nông thôn ra thành thị</b> và nhờ gia tăng tự nhiên, và chúng được hay mất dân khi nền kinh tế bùng nổ hay suy thoái; chức năng của một thành phố thay đổi theo thời gian, như một thị trấn công xưởng dệt trở thành thị trấn đại học hay một cảng trở thành thành phố du lịch.</p>
      <p>Hình vẽ: ${blue('rivers')} và ${red("những cái nôi đô thị đầu tiên")}, mỗi nơi nhô lên vào đúng niên đại của nó.</p>`,
    cam: { target: mapAt('hearth', 13, 10), az: 0, el: 62, dist: 86 }, lit: 'hearths', look: {}, scene: 'hearth',
    fig: "Những cái nôi đô thị đầu tiên",
  },
  {
    kicker: '6.2', title: "Các thành phố trên thế giới", sub: "siêu đô thị, ngoại ô và thành phố rìa",
    body: `
      <p class="lede">Đô thị hóa là sự gia tăng tỉ lệ người sống ở các thành phố. Ở các nước phát triển, tỉ lệ này cao và tăng chậm; ở các nước đang phát triển thì thấp hơn nhưng tăng nhanh, nơi diễn ra phần lớn tăng trưởng đô thị của thế giới hiện nay.</p>
      <table class="data">
        <tr><th>khu vực, 2018</th><th>đô thị</th></tr>
        ${M.REGIONS.map(r => `<tr><td>${r.name}</td><td>${r.u}%</td></tr>`).join('')}
        <tr><td>thế giới (1950 · 2018 · 2050 dự báo)</td><td>${val(W, 1950)} · ${val(W, 2018)} · ${val(W, 2050)}%</td></tr>
      </table>
      <p>(LHQ, <i>World Urbanization Prospects 2018</i>; châu Á được cho là “gần 50%”.) Chỉ riêng Ấn Độ, Trung Quốc và Nigeria được dự báo sẽ đóng góp ${M.GROWTH.share}% tăng trưởng đô thị của thế giới giữa năm 2018 và 2050: ${M.GROWTH.india} triệu, ${M.GROWTH.china} triệu và ${M.GROWTH.nigeria} triệu cư dân thành thị mới.</p>
      <p><b>Siêu đô thị và đại siêu đô thị.</b> Một <b>siêu đô thị (megacity)</b> có ${M.MEGACITIES.min} triệu người trở lên; một <b>đại siêu đô thị (metacity)</b>, thuật ngữ của UN-Habitat, có hơn 20 triệu. Có ${M.MEGACITIES[2018]} siêu đô thị vào năm 2018, dự báo là ${M.MEGACITIES[2030]} vào năm 2030, phần lớn ở thế giới đang phát triển. Tuy nhiên ${M.UNDER500K} tổng số cư dân đô thị sống trong các khu dân cư dưới 500,000 người.</p>
      <table class="data">
        <tr><th>các đô thị tập trung lớn nhất</th><th>2018</th><th>2030 (dự báo)</th></tr>
        ${M.MEGA.map(c => `<tr><td>${c.name}</td><td>${c.p18.toFixed(1)}</td><td>${c.p30.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>(Triệu người; UN WUP 2018.) Dân số Tokyo được dự báo sẽ giảm khi Nhật Bản già đi, và Delhi sẽ trở thành thành phố lớn nhất thế giới vào khoảng năm 2028. Các siêu đô thị tăng nhanh nhất ở nơi gia tăng tự nhiên cao và người di cư từ nông thôn kéo đến, thường nhanh hơn nhà ở, việc làm và cơ sở hạ tầng.</p>
      <p><b>Ngoại ô hóa.</b> Ở Hoa Kỳ sau Thế chiến thứ hai, các khoản vay thế chấp được liên bang bảo hiểm, Đạo luật GI Bill, ô tô giá rẻ và hệ thống đường cao tốc liên bang Interstate (được cho phép năm 1956) đã giúp hàng triệu người chuyển đến các <b>vùng ngoại ô</b>, những cộng đồng dân cư mật độ thấp bên ngoài thành phố trung tâm. Ngoại ô phát triển thành những hình thái mới. <b>Thành phố rìa (edge city)</b> (thuật ngữ của Joel Garreau, 1991) là nơi tập trung văn phòng và trung tâm mua sắm ở các nút giao đường cao tốc vùng ven, có nhiều việc làm hơn phòng ngủ (Tysons, Virginia). <b>Boomburb</b> (thuật ngữ của Robert Lang) là các vùng ngoại ô trên 100,000 người tiếp tục tăng nhanh trong nhiều thập kỉ (Mesa, Arizona; Plano, Texas). <b>Exurb</b> nằm ngoài vùng ngoại ô: những nơi trông như nông thôn mà người dân đi làm hằng ngày vào vùng đô thị.</p>
      <p>Hình vẽ: mỗi khu vực được nâng lên theo ${red("tỉ lệ đô thị")} của nó, và ${blue("mười thành phố lớn nhất")} dưới dạng các cột, tăng từ 2018 đến mức dự báo năm 2030.</p>`,
    cam: { target: mapAt('urban', 12, 2), az: 0, el: 62, dist: 96 }, lit: 'megacities', look: {}, scene: 'urban',
    fig: "Tỉ lệ đô thị theo khu vực và các thành phố lớn nhất",
  },
  {
    kicker: '6.3', title: "Thành phố và toàn cầu hóa", sub: "các thành phố thế giới và hệ thống phân cấp của chúng",
    body: `
      <p class="lede">Toàn cầu hóa đã biến một số thành phố thành <b>thành phố thế giới</b> (hay <b>thành phố toàn cầu</b>): những trung tâm chỉ huy và kiểm soát nền kinh tế thế giới, gắn bó với nhau hơn là với các quốc gia xung quanh.</p>
      <p>Cuốn <i>The Global City</i> (1991) của Saskia Sassen gọi tên ba thành phố đầu tiên: <b>New York, London và Tokyo</b>. Điều làm nên chúng không phải là quy mô mà là <b>chức năng</b>: trụ sở của các tập đoàn xuyên quốc gia, các sở giao dịch chứng khoán và ngân hàng, và các <b>dịch vụ cho nhà sản xuất cao cấp</b> (tài chính, luật, kế toán, quảng cáo, tư vấn) phục vụ các tập đoàn trên toàn thế giới. Chúng cũng là đầu mối của giao thông (các sân bay bận rộn nhất), truyền thông, báo chí, nghiên cứu và văn hóa, và thu hút nhân tài và vốn từ khắp nơi.</p>
      <p><b>Một hệ thống phân cấp.</b> Mạng lưới Nghiên cứu Toàn cầu hóa và các Thành phố Thế giới (GaWC) xếp hạng các thành phố theo số lượng các công ty dịch vụ sản xuất hàng đầu có văn phòng ở đó và quy mô của chúng. Bảng xếp hạng ${M.GAWC.year} của họ gồm ${M.GAWC.cities} thành phố:</p>
      <table class="data">
        <tr><th>bậc</th><th>các thành phố</th></tr>
        ${M.TIERS.map(t => `<tr><td>${t}</td><td>${M.tierOf(t).join(', ')}</td></tr>`).join('')}
      </table>
      <p>Dưới các thành phố alpha là các thành phố beta và gamma, những trung tâm khu vực nối quốc gia của chúng vào mạng lưới. Hệ thống phân cấp không giống với dân số: Lagos, Dhaka và Karachi là siêu đô thị nhưng xếp thấp hơn trong bảng xếp hạng của GaWC, còn Brussels và Frankfurt, nhỏ hơn nhiều, lại được xếp là thành phố alpha.</p>
      <p><b>Tác động.</b> Các thành phố thế giới thu hút đầu tư, việc làm lương cao và ảnh hưởng, kèm theo đó là chi phí nhà ở cao và bất bình đẳng sâu sắc giữa những người làm tài chính và những người làm dịch vụ (lao công, đầu bếp, tài xế) mà nền kinh tế cũng cần đến. Các quyết định được đưa ra ở một vài thành phố định hình các nhà máy và nông trại ở vùng ngoại biên, điều này gắn các thành phố thế giới với các quan hệ <b>trung tâm–ngoại biên</b> (Chương 7).</p>
      <p>Hình vẽ: ${red("các thành phố thế giới")} của GaWC ${M.GAWC.year} (đỏ là Alpha++ và Alpha+, xám là Alpha), càng cao theo bậc, và ${blue('flows')} giữa những thành phố đứng đầu.</p>`,
    cam: { target: mapAt('global', 12, 6), az: 0, el: 62, dist: 92 }, lit: 'alpha', look: {}, scene: 'global',
    fig: "Các thành phố thế giới, GaWC 2020",
  },
  {
    kicker: '6.4', title: "Quy mô và sự phân bố của các thành phố", sub: "thứ hạng–quy mô, thành phố nguyên thủy, lực hấp dẫn và các địa điểm trung tâm",
    body: `
      <p class="lede">Các thành phố không rải ngẫu nhiên. Các nhà địa lí dùng một vài mô hình để mô tả quy mô của chúng so với nhau và khoảng cách giữa chúng.</p>
      <p><b>Quy tắc thứ hạng–quy mô.</b> Ở một quốc gia mà các thành phố tuân theo quy tắc này, thành phố lớn thứ <i>n</i> có dân số bằng 1/<i>n</i> dân số của thành phố lớn nhất: thành phố thứ hai bằng một nửa, thứ ba bằng một phần ba, và cứ thế. Quy tắc này mô tả các nước rộng lớn, đô thị hóa từ lâu và có nền kinh tế liên kết, như Hoa Kỳ:</p>
      <table class="data">
        <tr><th>hạng</th><th>vùng đô thị, 2020</th><th>triệu người</th><th>quy tắc dự đoán</th></tr>
        ${M.MSA.map(([c, p], i) => `<tr><td>${i + 1}</td><td>${c}</td><td>${p.toFixed(2)}</td><td>${M.rankSize(i + 1).toFixed(2)}</td></tr>`).join('')}
      </table>
      <p>(Cục Điều tra Dân số Hoa Kỳ, các vùng thống kê đô thị.) Độ khớp chỉ tương đối: Los Angeles và Chicago lớn hơn mức quy tắc dự đoán, và các hạng 6–9 gần như bằng nhau.</p>
      <p><b>Quy tắc thành phố nguyên thủy.</b> Ở một số quốc gia, thành phố lớn nhất lớn hơn hai lần thành phố kế tiếp và chi phối kinh tế, chính trị và văn hóa của cả nước: đó là một <b>thành phố nguyên thủy (primate city)</b> (Mark Jefferson, 1939). Năm 2011, Đại Luân Đôn có ${PRIM(0)} triệu người, gấp ${M.primacy.toFixed(1)} lần ${PRIM(1)} triệu của Đại Manchester (ONS, các khu vực xây dựng liên tục). Paris, Bangkok, Lima và Mexico City là những ví dụ khác. Tình trạng nguyên thủy thường xảy ra khi thủ đô đồng thời là cảng thuộc địa, hoặc ở một nhà nước tập trung cao độ.</p>
      <p><b>Mô hình lực hấp dẫn.</b> Tương tác giữa hai nơi (các chuyến đi, cuộc gọi, thương mại, di cư) tỉ lệ thuận với tích dân số của chúng và tỉ lệ nghịch với bình phương khoảng cách giữa chúng: <i>I</i> ∝ <i>P</i><sub>1</sub><i>P</i><sub>2</sub> / <i>d</i><sup>2</sup>. Lấy thành phố giả định ${G.a.name} (${n(G.a.p)}): thị trấn ${G.b.name} (${n(G.b.p)}) cách ${G.dAB} km và thành phố ${G.c.name} (${n(G.c.p)}) cách ${G.dAC} km. ${G.a.name}–${G.c.name} có tích dân số gấp đôi, nhưng bình phương khoảng cách gấp bốn lần, nên ${G.a.name}–${G.b.name} tương tác nhiều gấp ${(gAB / gAC).toFixed(0)} lần. Các nhà bán lẻ và nhà quy hoạch dùng nó để đặt cửa hàng và đường sá.</p>
      <p><b>Lí thuyết địa điểm trung tâm</b> (Walter Christaller, 1933) giải thích quy mô và khoảng cách giữa các khu định cư như những thị trường. Mỗi <b>địa điểm trung tâm</b> bán hàng hóa và dịch vụ cho khu vực quanh nó. <b>Ngưỡng</b> của một hàng hóa là số khách hàng tối thiểu cần để duy trì nó; <b>tầm với</b> của nó là khoảng cách tối đa người ta chịu đi để mua nó. Hàng hóa bậc thấp (xăng, hàng tạp hóa) có ngưỡng và tầm với nhỏ, nên các làng bán chúng thì nhiều và gần nhau; hàng hóa bậc cao (một bệnh viện, một sân vận động, một cửa hàng bách hóa) cần nhiều khách hàng và người ta đi xa để mua, nên các thành phố cung cấp chúng thì ít và cách xa nhau. Trên một đồng bằng bằng phẳng, dân cư phân bố đều, các vùng thị trường xếp khít thành <b>hình lục giác</b> (hình tròn sẽ để lại khe hở hoặc chồng lấn), lồng vào nhau theo một hệ thống phân cấp. Cảnh quan thực tế không đồng đều, nên dạng này rõ nhất ở những đồng bằng như vùng Trung Tây Hoa Kỳ hay miền nam nước Đức, nơi Christaller làm việc.</p>
      <p>Hình vẽ: ${red("mười vùng đô thị lớn nhất Hoa Kỳ")} bên cạnh ${blue("dự đoán theo thứ hạng–quy mô")}, và mạng lưới của Christaller: một ${red('city')}, các ${blue('towns')} của nó ở các góc của vùng thị trường, và các làng ở các góc của vùng thị trường của chúng.</p>`,
    cam: { target: [ST.size - 0.4, 3.2, 0], az: 0, el: 12, dist: 62 }, lit: 'ranksize', look: {}, scene: 'size',
    fig: "Thứ hạng–quy mô và các địa điểm trung tâm",
  },
  {
    kicker: '6.5', title: "Cấu trúc bên trong của các thành phố", sub: "các mô hình sử dụng đất",
    body: `
      <p class="lede">Các mô hình cấu trúc đô thị đơn giản hóa cách đất được sử dụng bên trong các thành phố: thương mại, công nghiệp, người giàu và người nghèo tập trung ở đâu. Mỗi mô hình được xây dựng từ những thành phố cụ thể vào một thời điểm cụ thể, và mỗi mô hình đều có giới hạn.</p>
      <p><b>Lí thuyết giá thuê cạnh tranh (bid-rent)</b> nằm bên dưới tất cả các mô hình: đất gần trung tâm dễ tiếp cận nhất nên có giá trị nhất, và mỗi người dùng đất trả giá cho nó tùy theo lợi ích thu được từ việc tiếp cận. Thương mại trả giá cao hơn nhà ở gần trung tâm; nhà ở trả giá cao hơn nông nghiệp ở xa hơn (trang kế tiếp vẽ ra điều này). Vì vậy giá đất, chiều cao tòa nhà và mật độ giảm theo khoảng cách từ CBD.</p>
      <p><b>Mô hình vùng đồng tâm</b> (Ernest Burgess, 1925, từ Chicago): năm vòng: ${zoneList('burgess')}. Các thành phố lớn dần ra ngoài khi mỗi vùng lấn sang vùng kế tiếp. Mô hình phù hợp với các thành phố Mỹ thời công nghiệp, nhưng không thành phố thực nào là những vòng tròn hoàn hảo, và nó bỏ qua các tuyến giao thông và địa hình.</p>
      <p><b>Mô hình hình quạt</b> (Homer Hoyt, 1939): sử dụng đất phát triển thành các hình nêm dọc theo các tuyến giao thông. Công nghiệp đi theo tuyến đường sắt; nhà ở cao cấp đi theo vùng đất và đường tốt nhất ra phía ngoài, còn nhà ở thu nhập thấp nằm cạnh công nghiệp. Nó thêm yếu tố hướng vào các vòng của Burgess, nhưng vẫn chỉ có một trung tâm.</p>
      <p><b>Mô hình đa hạt nhân</b> (Chauncy Harris và Edward Ullman, 1945): một thành phố có nhiều trung tâm, mỗi trung tâm có hoạt động riêng (một cảng, một trường đại học, một khu thương mại ngoại vi, một ngoại ô công nghiệp), vì một số hoạt động thu hút nhau còn những hoạt động khác thì đẩy nhau ra. Nó phù hợp hơn với thành phố thời ô tô.</p>
      <p><b>Mô hình thành phố thiên hà hay mô hình ngoại vi</b> (Harris, 1997): đô thị hiện đại là một thành phố trung tâm được bao quanh bởi một <b>đường vành đai</b>, với các <b>thành phố rìa</b> gồm văn phòng, trung tâm mua sắm và khách sạn ở các nút giao của nó, được nối với nhau bằng đường cao tốc chứ không phải với CBD cũ.</p>
      <p><b>Mô hình thành phố Mỹ Latinh</b> (Ernst Griffin và Larry Ford, 1980): một CBD và chợ sôi động, với một <b>trục thương mại</b> chạy ra từ đó, hai bên là <b>khu dân cư thượng lưu</b>, nơi người giàu sống gần trung tâm. Các vòng chất lượng giảm dần bao quanh: vùng trưởng thành, vùng tăng trưởng <i>tại chỗ</i> (nhà vẫn đang được cải thiện), và ở rìa là vùng <b>các khu định cư tự phát ngoại vi</b>. Một <b>khu vực kém tiện nghi</b>, vùng đất nghèo nhất (một khe sâu, một bãi rác, một tuyến đường sắt), chạy vào tận trung tâm; một <b>periférico</b> (đường vành đai) và các khu công nghiệp được thêm vào trong bản sửa đổi năm 1996 của Ford. Dạng này phản ánh quy hoạch thuộc địa quanh một quảng trường trung tâm.</p>
      <p><b>Mô hình thành phố châu Phi</b> (Harm de Blij): ba CBD, một thời thuộc địa (nhà cao tầng, ngân hàng), một truyền thống (công trình thấp, thương mại lâu đời), và một khu chợ ngoài trời, được bao quanh bởi các khu phố sắc tộc và hỗn hợp, một vùng khai thác mỏ và sản xuất, và các khu dân cư vệ tinh phi chính thức ở rìa. Nó phản ánh các thành phố thuộc địa được xây bên cạnh các thành phố cũ của châu Phi.</p>
      <p><b>Mô hình thành phố Đông Nam Á</b> (Terence McGee, 1967): tổ chức quanh <b>vùng cảng</b> thời thuộc địa, với một vùng thương mại phương Tây, một vùng thương mại của người ngoại quốc (nơi thương nhân Hoa sống và làm việc), một vùng cơ quan chính phủ, các khu dân cư cao cấp, các khu ngoại ô mới và các khu tự phát, và vườn rau thị trường ở rìa, không có CBD chính thức riêng.</p>
      <p><b>Giới hạn.</b> Tất cả các mô hình đều tĩnh và được xây dựng từ một vài thành phố; chúng đánh giá thấp tác động của địa hình, quy hoạch của chính phủ, văn hóa và toàn cầu hóa; và các mô hình Bắc Mỹ được vẽ trước khi các vùng ngoại ô, thành phố rìa và quý tộc hóa đô thị làm thay đổi các thành phố ấy.</p>
      <p>Hình vẽ: bảy mô hình, lần lượt đặt trên một bàn: ${red('red')} là thương mại, ${blue('blue')} là nhà ở giàu nhất, màu xám là công nghiệp, khu kém tiện nghi và đất tự phát; chiều cao giảm dần ra xa các trung tâm hoạt động.</p>`,
    cam: { target: [ST.models, 0, 0.8], az: 0, el: 52, dist: 34 }, lit: 'burgess', look: {}, scene: 'models',
    fig: "Bảy mô hình thành phố",
  },
  {
    kicker: '6.6', title: "Mật độ và sử dụng đất", sub: "giá thuê cạnh tranh, mật độ và sự lan tràn",
    body: `
      <p class="lede">Mật độ cư trú, tức số đơn vị nhà ở trên một diện tích đất nhất định, khác nhau trong một thành phố và giữa các thành phố, và nó định hình cách người ta sống, đi lại và sử dụng đất.</p>
      <p><b>Giá thuê cạnh tranh dọc theo một mặt cắt.</b> Trong hình vẽ (giá thuê giả định), thương mại sẵn lòng trả ${M.BID[0].a} cho đất ở trung tâm nhưng giá trả của nó giảm ${M.BID[0].b} mỗi km, vì văn phòng và cửa hàng phụ thuộc vào khả năng tiếp cận. Nhà ở trả ít hơn ở trung tâm (${M.BID[1].a}) nhưng giá trả của nó giảm chậm hơn (${M.BID[1].b} mỗi km); nông nghiệp trả ít ở mọi nơi (${M.BID[2].a}, giảm ${M.BID[2].b} mỗi km). Mỗi thửa đất thuộc về người trả giá cao nhất: thương mại ra đến ${M.D_CR.toFixed(2)} km, nhà ở ra đến ${M.D_RA.toFixed(2)} km, rồi đến các trang trại. Ý tưởng này đến từ mô hình đất nông nghiệp của von Thünen (Chương 5) do William Alonso (1964) áp dụng vào thành phố.</p>
      <table class="data">
        <tr><th>mật độ</th><th>nhà ở điển hình</th><th>số đơn vị trên mỗi héc-ta (khoảng)</th></tr>
        ${M.DENS.map(d => `<tr><td>${d.key === 'high' ? 'high' : d.key === 'med' ? 'medium' : 'low'}</td><td>${d.type}</td><td>${d.du}</td></tr>`).join('')}
      </table>
      <p><b>Mật độ cao</b> (các tòa chung cư) gặp ở gần CBD, ở những thành phố cũ xây trước thời ô tô, và ở những thành phố đất khan hiếm hoặc đắt (Hong Kong, Mumbai); nó hỗ trợ giao thông công cộng và đi bộ. <b>Mật độ trung bình</b> (nhà phố liền kề, nhà townhouse, nhà song lập) điển hình ở các vùng ngoại ô nội thành cũ. <b>Mật độ thấp</b> (nhà một gia đình riêng biệt trên từng lô đất) chiếm ưu thế ở các vùng ngoại ô Bắc Mỹ, nơi ô tô, đường cao tốc và đất rẻ cho phép điều đó.</p>
      <p><b>Sự đô thị hóa lan tràn</b> là sự mở rộng mật độ thấp, phụ thuộc vào ô tô của một thành phố ra vùng nông thôn, thường <b>nhảy cóc</b> qua những vùng đất chưa phát triển. Nó nuốt đất nông nghiệp và môi trường sống, kéo dài quãng đường đi làm, làm tăng chi phí đường sá và đường ống cho mỗi hộ gia đình, và tách rời các chức năng (nhà ở đây, cửa hàng kia, việc làm nơi khác).</p>
      <p><b>Các giải pháp.</b> Các chính sách <b>tăng trưởng thông minh (smart growth)</b> hướng sự phát triển về những nơi nhỏ gọn, đa chức năng, đi bộ được, gần giao thông công cộng, và bảo vệ đất trống. <b>Chủ nghĩa đô thị mới (new urbanism)</b> thiết kế các khu phố như những thị trấn xưa: nhà gần nhau sát đường, có hiên, vỉa hè, một trung tâm trong tầm đi bộ, và cửa hàng, văn phòng, nhà ở xen lẫn nhau (Seaside, Florida, bắt đầu năm 1981, là ví dụ nổi tiếng). Những người chỉ trích nói rằng các nơi theo chủ nghĩa đô thị mới có thể đắt đỏ và một số chỉ là ngoại ô mang phong cách cổ điển.</p>
      <p>Hình vẽ: mặt cắt từ trung tâm, ${red('commercial')} các tòa tháp, ${blue('residential')} mật độ cao, trung bình và thấp, rồi đến các trang trại; phía sau là các đường giá thuê cạnh tranh. Điểm đánh dấu tìm ra người trả giá cao nhất khi nó di chuyển.</p>`,
    cam: { target: [ST.density, 2.2, -0.6], az: 0, el: 20, dist: 44 }, lit: 'bidrent', look: {}, scene: 'density',
    fig: "Giá thuê cạnh tranh và mật độ",
  },
  {
    kicker: '6.7', title: "Cơ sở hạ tầng", sub: "các hệ thống mà thành phố vận hành dựa vào",
    body: `
      <p class="lede">Cơ sở hạ tầng là tập hợp các hệ thống vật chất mà một thành phố dựa vào: giao thông (đường bộ, đường sắt, cảng, sân bay), cấp nước và thoát nước, điện và khí đốt, và truyền thông (mạng điện thoại và internet). Vị trí và chất lượng của chúng quyết định nơi người dân sống và nơi các doanh nghiệp đặt chỗ.</p>
      <p><b>Giao thông và phát triển.</b> Một tuyến đường sắt hay đường cao tốc làm cho đất gần nó dễ tiếp cận hơn và do đó có giá trị hơn: sự phát triển tập trung ở các nhà ga và nút giao (các hình nêm của mô hình hình quạt, các thành phố rìa của mô hình thiên hà). <b>Phát triển định hướng giao thông công cộng (TOD)</b> xây nhà ở và văn phòng mật độ cao trong tầm đi bộ đến các nhà ga. Một đường vành đai mới có thể kéo văn phòng và cửa hàng ra khỏi CBD ra vùng ven.</p>
      <p><b>Nước, vệ sinh và điện.</b> Nước sạch và hệ thống cống là những thành tựu y tế công cộng lớn của các thành phố thế kỉ 19: hệ thống cống của London, xây sau các đợt dịch tả và “Great Stink” (mùi hôi thối khủng khiếp) năm 1858, đã giúp chấm dứt các trận dịch tả ở đây. Ngày nay nhiều thành phố tăng trưởng nhanh không thể kéo dài đường ống nhanh bằng tốc độ người kéo đến, nên các khu định cư phi chính thức thường thiếu nước máy, cống thoát nước hay điện ổn định; cư dân mua nước từ người bán rong hoặc dùng chung vòi nước công cộng.</p>
      <p><b>Cơ sở hạ tầng và nền kinh tế.</b> Cơ sở hạ tầng tốt thu hút đầu tư và hạ chi phí kinh doanh; cơ sở hạ tầng kém hoặc cũ kĩ (đường tắc nghẽn, đường ống hỏng, mất điện) làm nản lòng nhà đầu tư. Ai trả tiền là vấn đề quan trọng: cơ sở hạ tầng thường do chính phủ xây dựng, đôi khi với đối tác tư nhân, và các quyết định về nơi đặt nó có thể ưu ái một số khu phố hơn các khu khác: các đường cao tốc Mỹ xây trong thập niên 1950 và 1960 thường cắt xuyên qua các khu phố của người da đen.</p>
      <p><b>Truyền thông.</b> Internet tốc độ cao giờ quan trọng ngang với đường sá trong việc quyết định nơi đặt văn phòng và nơi người ta có thể làm việc tại nhà; một <b>khoảng cách số</b> bỏ lại phía sau các vùng nghèo hơn và nông thôn.</p>
      <p>Hình vẽ: một thành phố với ${red("tuyến đường sắt")} và các đoàn tàu phía trên các con phố, và ${blue("đường ống cấp nước và thoát nước")} bên dưới chúng. Các tòa nhà cao hơn ở gần các nhà ga.</p>`,
    cam: { target: [ST.infra, -0.2, 0.4], az: 0, el: 36, dist: 30 }, lit: 'rail', look: {}, scene: 'infra',
    fig: "Phía trên và phía dưới các con phố",
  },
  {
    kicker: '6.8', title: "Tính bền vững của đô thị", sub: "tăng trưởng thông minh và những giới hạn của nó",
    body: `
      <p class="lede">Thiết kế đô thị bền vững nhằm đáp ứng nhu cầu của một thành phố mà không làm cạn kiệt đất, nước, năng lượng và không khí mà tương lai của nó phụ thuộc vào. Hầu hết các công cụ của nó cố gắng làm cho các thành phố nhỏ gọn hơn, đa chức năng hơn và ít phụ thuộc vào ô tô hơn.</p>
      <p><b>Các sáng kiến thiết kế</b> mà CED nêu tên:</p>
      <table class="data">
        <tr><th>sáng kiến</th><th>nó làm gì</th></tr>
        <tr><td>phát triển đa chức năng</td><td>nhà ở, cửa hàng và văn phòng trong cùng các tòa nhà hoặc khu phố, để các chuyến đi ngắn</td></tr>
        <tr><td>khả năng đi bộ</td><td>vỉa hè, các dãy nhà ngắn, các điểm đến ở gần</td></tr>
        <tr><td>phát triển định hướng giao thông công cộng</td><td>xây dựng mật độ cao quanh các nhà ga</td></tr>
        <tr><td>vành đai xanh</td><td>một vòng đất trống được bảo vệ quanh một thành phố (của London, từ 1938, mở rộng sau 1955)</td></tr>
        <tr><td>ranh giới tăng trưởng đô thị</td><td>một đường mà vượt qua đó sự phát triển bị hạn chế (Portland, Oregon, từ 1979)</td></tr>
        <tr><td>các thành phố tăng trưởng chậm</td><td>giới hạn giấy phép hoặc mật độ để bảo vệ đặc trưng và dịch vụ</td></tr>
        <tr><td>bảo vệ đất nông nghiệp</td><td>quyền địa dịch bảo tồn, quy hoạch phân khu nông nghiệp</td></tr>
      </table>
      <p><b>Đất.</b> Trong hình vẽ, cùng ${M.HH} hộ gia đình (giả định) chiếm ${M.land('sprawl').toFixed(0)} héc-ta khi lan tràn trên các lô đất lớn (mỗi hộ ${M.LOT.sprawl} ha, kể cả đường sá) và ${M.land('compact').toFixed(2)} héc-ta trong các khối nhà nhỏ gọn đa chức năng (mỗi hộ ${M.LOT.compact} ha), ít hơn ${(M.LOT.sprawl / M.LOT.compact).toFixed(1)} lần, phần còn lại được để làm vành đai xanh.</p>
      <p><b>Tác động, tốt và xấu.</b> Các thành phố nhỏ gọn, đa chức năng dùng ít đất và năng lượng hơn trên mỗi người và làm cho giao thông công cộng hoạt động hiệu quả; chúng có thể giảm việc lái xe và khí thải. Nhưng hạn chế đất xây dựng làm tăng giá đất: các vành đai xanh và ranh giới tăng trưởng có thể làm nhà ở khó mua hơn và đẩy sự phát triển ra ngoài ranh giới đó (đến các exurb bên kia vành đai xanh của London). Các chính sách tăng trưởng chậm có thể loại trừ người mới đến và giữ cho một nơi giàu có. Các khu phố được hồi sinh, đi bộ được có thể thu hút đầu tư và cũng làm cư dân của chúng phải rời đi (6.10).</p>
      <p>Hình vẽ: cùng những hộ gia đình ấy, ${M.HH} hộ, ${red("trong các khối nhà đa chức năng quanh một trạm giao thông công cộng")} ở bên phải, với ${blue('greenbelt')} được giữ quanh chúng, và lan tràn trên các lô đất lớn ở bên trái.</p>`,
    cam: { target: [ST.sustain, 0.2, 1.0], az: 0, el: 50, dist: 54 }, lit: 'smart', look: {}, scene: 'sustain',
    fig: "Sự lan tràn và tăng trưởng thông minh",
  },
  {
    kicker: '6.9', title: "Dữ liệu đô thị", sub: "đếm và mô tả các thành phố",
    body: `
      <p class="lede">Các nhà địa lí phân tích sự biến đổi đô thị bằng hai loại dữ liệu: dữ liệu định lượng có thể đếm và vẽ bản đồ, và dữ liệu định tính ghi lại cách người ta trải nghiệm một nơi.</p>
      <p><b>Dữ liệu định lượng.</b> Cuộc điều tra dân số Hoa Kỳ, tiến hành mười năm một lần từ năm 1790, đếm mọi cư dân theo tuổi, chủng tộc, hộ gia đình và nhà ở; kết quả được công bố theo các khối nhà, <b>khu điều tra dân số (census tract)</b> (những khu phố vài nghìn người) và thành phố, nên có thể so sánh thay đổi theo thời gian và vẽ bản đồ. Khảo sát Cộng đồng Hoa Kỳ (American Community Survey) bổ sung các ước tính hằng năm về thu nhập, đi làm, giáo dục và tiền thuê từ một mẫu. Dữ liệu khác: giấy phép xây dựng, giá bất động sản, tội phạm, lượng hành khách giao thông công cộng, ảnh vệ tinh về đất đã xây dựng.</p>
      <table class="data">
        <tr><th>điều tra dân số</th>${M.DETROIT.map(([y]) => `<th>${y}</th>`).join('')}</tr>
        <tr><td>Detroit</td>${M.DETROIT.map(([, p]) => `<td>${(p / 1e6).toFixed(2)}</td>`).join('')}</tr>
        <tr><td>Houston</td>${M.HOUSTON.map(([, p]) => `<td>${(p / 1e6).toFixed(2)}</td>`).join('')}</tr>
      </table>
      <p>(Triệu người, thành phố theo ranh giới hành chính; Cục Điều tra Dân số Hoa Kỳ.) Giữa 1950 và 2020, Detroit mất ${pc(-det)} dân số trong khi Houston tăng ${pc(hou)}. Các con số cho thấy <i>điều gì</i> đã thay đổi; để giải thích <i>vì sao</i> cần nhiều hơn thế: ngành công nghiệp ô tô của Detroit cắt giảm việc làm và dời nhà máy, và cư dân (ban đầu chủ yếu là các gia đình da trắng, sau đó là các gia đình trung lưu da đen) bỏ đi đến các vùng ngoại ô; Houston lớn lên cùng dầu mỏ, cảng và y học, trong một bang thuộc Vành đai Nắng (Sun Belt), và liên tục sáp nhập các vùng ngoại ô của mình, nên ranh giới thành phố cũng mở rộng theo. Điểm cuối cùng ấy là một lời cảnh báo về dữ liệu: ranh giới chính thức của một thành phố có thể thay đổi, nên thành phố theo ranh giới hành chính và vùng đô thị kể những câu chuyện khác nhau.</p>
      <p><b>Dữ liệu định tính</b> đến từ phỏng vấn, quan sát thực địa, ảnh, lịch sử truyền miệng và bản đồ do cư dân tự vẽ về khu phố của mình. Nó có thể cho thấy quý tộc hóa đô thị mang lại cảm giác thế nào với cư dân lâu năm, hay vì sao người ta chọn một khu phố, điều mà bảng số liệu điều tra dân số không cho biết được.</p>
      <p><b>Sử dụng dữ liệu cho tốt.</b> Quy mô rất quan trọng (mức trung bình của thành phố có thể che giấu những khu điều tra rất khác nhau); các hạng mục thay đổi giữa các cuộc điều tra; và các mẫu có sai số. Dữ liệu có thể hỗ trợ chính sách: xây giao thông công cộng ở đâu, khu phố nào cần đầu tư.</p>
      <p>Hình vẽ: số liệu điều tra dân số của ${red("Detroit")} và ${blue("Houston")}, 1950–2020.</p>`,
    cam: { target: [ST.data - 0.2, 3.0, 0], az: 0, el: 4, dist: 38 }, lit: 'detroit', look: {}, scene: 'data',
    fig: "Hai thành phố qua điều tra dân số",
  },
  {
    kicker: '6.10', title: "Những thách thức của biến đổi đô thị", sub: "phân biệt cư trú, quý tộc hóa đô thị và khu định cư phi chính thức",
    body: `
      <p class="lede">Khi các thành phố thay đổi, một số người được lợi còn những người khác bị đẩy ra. Nhiều dạng phân bố của cải và chủng tộc trong các thành phố ngày nay được tạo ra bởi chính sách có chủ đích.</p>
      <p><b>Khoanh vùng đỏ (redlining).</b> Trong thập niên 1930, Tập đoàn Cho vay Chủ nhà (HOLC) của liên bang xếp hạng các khu phố theo rủi ro thế chấp, từ A (“tốt nhất”) đến D (“nguy hiểm”), và khoanh các khu D bằng màu đỏ, rất thường là các khu phố của người da đen hoặc người nhập cư. Các ngân hàng và Cục Quản lí Nhà ở Liên bang (FHA) sau đó từ chối hoặc không khuyến khích cho vay ở đó. Không có khoản vay, chủ nhà không thể mua hoặc sửa chữa, và các khu phố đi xuống. Đạo luật Nhà ở Công bằng năm 1968 cấm phân biệt đối xử trong nhà ở, nhưng khoảng cách về sở hữu nhà và của cải vẫn tồn tại.</p>
      <p><b>Blockbusting</b>: các nhà môi giới bất động sản dọa chủ nhà da trắng bán rẻ bằng cách cảnh báo rằng các gia đình da đen đang chuyển đến, rồi bán những ngôi nhà ấy cho các gia đình da đen với giá cao, làm tăng tốc <b>sự di tản của người da trắng</b> ra vùng ngoại ô. <b>Chuyển giao nhà cũ (filtering)</b>: khi chủ nhà chuyển đi, nhà được chuyển xuống cho người thu nhập thấp hơn và bị chia thành các căn hộ, và không có đầu tư thì chúng xuống cấp, đôi khi đến mức bị bỏ hoang.</p>
      <p><b>Quý tộc hóa đô thị (gentrification)</b>: người có thu nhập trung lưu và cao chuyển vào một khu phố thu nhập thấp rồi cải tạo hoặc xây lại nhà ở của nó. Nó mang lại đầu tư, sửa chữa, cửa hàng và cơ sở thuế lớn hơn, nhưng giá thuê và thuế bất động sản tăng và cư dân lâu năm, thường là người thuê nhà, bị <b>đẩy đi</b>. Các giải pháp gồm yêu cầu xây nhà ở giá phải chăng (quy hoạch phân khu bao gồm), ổn định giá thuê và các quỹ đất cộng đồng.</p>
      <p><b>Những thách thức khác.</b> <b>Quy hoạch phân khu (zoning)</b> kiểm soát việc sử dụng đất; quy hoạch phân khu mang tính loại trừ (lô đất tối thiểu lớn, không có chung cư) ngăn các hộ thu nhập thấp hơn vào. <b>Phân biệt cư trú de jure</b> là sự phân biệt theo luật (quy hoạch theo chủng tộc, sau đó là các điều khoản trong chứng thư, mà Tòa án Tối cao đã làm cho không thể thi hành vào năm 1948); phân biệt de facto vẫn tồn tại mà không cần luật. <b>Tái thiết đô thị (urban renewal)</b> san phẳng các khu phố “xuống cấp”, thường là các khu của người da đen, để làm đường cao tốc và các dự án. <b>Các khu kém tiện nghi</b> là những khu vực nghèo nhất, ít được phục vụ nhất (một khe sâu, một bãi rác, đất bên cạnh đường cao tốc), giống như khu vực kém tiện nghi của mô hình Mỹ Latinh. <b>Khu định cư tự phát</b> hay <b>khu định cư phi chính thức</b> được xây không có quyền sở hữu hợp pháp trên đất mà cư dân không sở hữu: các favela của Rio de Janeiro, Dharavi ở Mumbai. Chúng là nơi ở của hàng triệu người không đủ khả năng mua nhà chính thức, thường thiếu nước và cống thoát nước, và có thể bị giải tỏa; các chính phủ ngày càng nâng cấp chúng bằng dịch vụ và quyền sở hữu thay vì giải tỏa.</p>
      <p>Hình vẽ: một khu phố (giả định), từ 1937 đến nay. ${red('redline')} đi vòng quanh các khối D của nó; không có khoản vay, chúng xuống cấp và nhà cũ chuyển xuống người thu nhập thấp; rồi ${blue('renovation')} lan vào và chỉ số giá thuê tăng từ ${val(M.RENT, 1937)} lên ${val(M.RENT, 2024)}.</p>`,
    cam: { target: [ST.change, 0.4, 0.6], az: 0, el: 46, dist: 36 }, lit: 'redline', look: {}, scene: 'change',
    fig: "Một khu phố, từ 1937 đến nay",
  },
  {
    kicker: '6.11', title: "Những thách thức về tính bền vững của đô thị", sub: "sự lan tràn, ô nhiễm và các giải pháp",
    body: `
      <p class="lede">Các thành phố tập trung dân cư, công nghiệp và giao thông, và cùng với đó là ô nhiễm, rác thải và tiêu thụ năng lượng. Các vấn đề môi trường của chúng rất lớn, nhưng lợi ích khi giải quyết được cũng rất lớn.</p>
      <p><b>Những thách thức.</b> <b>Sự lan tràn ngoại ô</b> nuốt đất nông nghiệp và môi trường sống, đồng thời khiến người ta phải lái xe nhiều hơn. <b>Vệ sinh môi trường</b>: các thành phố tăng trưởng nhanh thường không thể thu gom rác hay xử lí nước thải. <b>Chất lượng không khí và nước</b>: xe cộ, nhà máy điện và nhà máy làm bẩn không khí; nước mưa chảy tràn từ mặt đường mang dầu và hóa chất vào sông. <b>Biến đổi khí hậu</b>: các thành phố thải ra một phần lớn khí nhà kính, và nhiều thành phố nằm ven biển, chịu ảnh hưởng của mực nước biển dâng; mặt đường và các tòa nhà làm thành phố nóng hơn vùng nông thôn xung quanh (<b>đảo nhiệt đô thị</b>). <b>Sử dụng năng lượng</b>: sưởi ấm, làm mát và vận tải. Gánh nặng không được chia đều: các địa điểm gây ô nhiễm tập trung gần các khu phố nghèo, một mối quan tâm của <b>công bằng môi trường</b>.</p>
      <p><b>Các giải pháp.</b> <b>Quy hoạch vùng</b> điều phối sử dụng đất, giao thông công cộng và dịch vụ giữa nhiều chính quyền địa phương của một vùng đô thị (Metro của Portland, một chính quyền vùng được bầu, quản lí ranh giới tăng trưởng của thành phố). <b>Xử lí và tái phát triển các khu đất công nghiệp bỏ hoang (brownfield)</b>: brownfield là những địa điểm công nghiệp và thương mại bị bỏ hoang hoặc ít được sử dụng, có thể bị nhiễm bẩn; Cơ quan Bảo vệ Môi trường Hoa Kỳ (EPA) ước tính có hơn ${n(M.EPA.brownfields)}. Làm sạch đất và tái sử dụng khu đất mang lại việc làm, nhà ở và công viên cho các khu phố cũ, và cứu đất nông nghiệp khỏi sự lan tràn. Các giải pháp khác: <b>tiết kiệm nước</b> và hạ tầng xanh để xử lí nước mưa, <b>năng lượng tái tạo</b> và các tòa nhà tiết kiệm năng lượng, nông nghiệp đô thị, làn xe đạp và giao thông công cộng, tái chế và ủ phân, và trồng cây để làm mát đường phố.</p>
      <p>Mỗi giải pháp đều có cái giá và những người chỉ trích: việc làm sạch tốn kém và có thể dẫn đến quý tộc hóa đô thị; các kế hoạch vùng cần sự hợp tác mà các vùng ngoại ô có thể từ chối.</p>
      <p>Hình vẽ: một khu đất công nghiệp bỏ hoang (giả định), ${BR(0)}; rồi ${BR(1)}; rồi ${BR(2)}: ${red("các tòa nhà đa chức năng")} và một ${blue('park')}.</p>`,
    cam: { target: [ST.brown, 0.4, 0.4], az: 0, el: 36, dist: 22 }, lit: 'redevelop', look: {}, scene: 'brown',
    fig: "Một khu đất bỏ hoang được hồi sinh",
  },
];
function val(S, x) { return M.val(S, x); }
function PRIM(i) { return M.PRIMATE[i][1].toFixed(2); }
function BR(i) { return M.BROWN[i].name; }

const yr = y => (y < 0 ? M.bce(y) : `${Math.floor(y)}`);
const zoneFacts = k => () => model(k).zones.filter((z, i, a) => a.findIndex(q => q.name === z.name) === i).map(z => [z.short, z.name.split(': ')[1] || (z.pal === 'red' ? 'commerce' : z.pal === 'blue' ? "nhà ở giàu nhất" : z.pal === 'dark' ? "công nghiệp hoặc vùng đất nghèo nhất" : 'housing')]);

export const PLATES = {
  city: { text: "Một thành phố (giả định) được xây ra đến một bán kính theo tỉ lệ dân số đô thị của thế giới, 1950–2050 (UN WUP 2018). Các khối nhà cao nhất ở trung tâm, nơi đất đắt nhất, và thấp dần ra ngoài: gradient mật độ.", facts: s => { const y = M.coverYear(s.c); return [['year', yr(y)], ["đô thị thế giới", pc(M.at(W, y))]]; } },
  cbd: { text: "Khu trung tâm thương mại: vùng đất dễ tiếp cận nhất, nên có giá trị nhất; văn phòng và cửa hàng trả giá cao hơn tất cả để giành nó và xây lên cao.", facts: () => [["khối nhà cao nhất", `${M.blockH(0).toFixed(1)} units`], ['why', "giá đất cao nhất: giá thuê cạnh tranh"]] },
  transit: { text: "Hai tuyến đường sắt giao nhau tại CBD: giao thông làm các thành phố lớn lên, và trung tâm là nơi mọi tuyến gặp nhau.", facts: () => [['trains', `${M.TRAINS * 2}`]] },
  rivers: { text: "Các con sông lớn của những cái nôi đầu tiên: nước để tưới tiêu, phù sa cho ruộng, một con đường cho thuyền bè.", facts: () => M.RIVERS.map(r => [r.name, "một cái nôi bên bờ sông"]) },
  hearths: { text: "Những cái nôi đô thị đầu tiên, mỗi nơi có một thành phố sơ khai, nhô lên vào khoảng niên đại của nó (gần đúng).", facts: () => M.HEARTHS.map(h => [h.name, `${h.city}, khoảng ${M.bce(h.y)}`]) },
  urbanshare: { text: "Mỗi khu vực được nâng lên theo tỉ lệ đô thị năm 2018 của nó (UN WUP 2018). Châu Á được cho là “gần 50%”.", facts: () => M.REGIONS.map(r => [r.name, `${r.u}%`]) },
  megacities: { text: "Mười đô thị tập trung lớn nhất, 2018, tăng đến dân số dự báo năm 2030 (UN WUP 2018).", facts: s => { const y = M.urbanYear(s.c); return M.MEGA.slice(0, 5).map(c => [c.name, mil(M.megaAt(c, y))]).concat([['year', yr(y)]]); } },
  alpha: { text: `Các thành phố thế giới theo xếp hạng của GaWC (${M.GAWC.year}): dựa trên văn phòng của các công ty hàng đầu về tài chính, luật, kế toán, quảng cáo và tư vấn.`, facts: () => M.TIERS.map(t => [t, M.tierOf(t).length > 4 ? `${M.tierOf(t).slice(0, 4).join(', ')} và ${M.tierOf(t).length - 4} nữa` : M.tierOf(t).join(', ')]) },
  links: { text: "Các luồng giữa các thành phố thế giới: vốn, con người, thông tin. Các thành phố thế giới gắn bó với nhau hơn là với vùng hậu phương của chúng.", facts: () => M.FLOWS.slice(0, 5).map(([a, b]) => [`${a} – ${b}`, "một tuyến đông đúc"]) },
  ranksize: { text: "Mười vùng thống kê đô thị lớn nhất Hoa Kỳ, điều tra dân số năm 2020.", facts: () => M.MSA.slice(0, 5).map(([c, p]) => [c, mil(p)]) },
  predicted: { text: "Quy tắc thứ hạng–quy mô: thành phố thứ n có dân số bằng 1/n thành phố lớn nhất.", facts: () => M.MSA.slice(1, 5).map(([c, p], i) => [`rank ${i + 2}`, `${M.rankSize(i + 2).toFixed(2)} dự đoán, ${p.toFixed(2)} thực tế`]) },
  christaller: { text: "Lí thuyết địa điểm trung tâm: trên một đồng bằng đồng đều, các vùng thị trường xếp khít thành hình lục giác, lồng vào nhau theo hệ thống phân cấp. Các thị trấn nằm ở các góc của vùng thị trường của thành phố, các làng ở các góc của vùng thị trường của thị trấn.", facts: () => [['city', "hàng hóa bậc cao: ít, cách xa nhau"], ['towns', "6, quanh thành phố"], ['villages', "hàng hóa bậc thấp: nhiều, gần nhau"]] },
  range: { text: "Tầm với: khoảng cách xa nhất người ta chịu đi để mua một hàng hóa. Ngưỡng: số khách hàng ít nhất mà nó cần để tiếp tục kinh doanh.", facts: () => [['high-order', "tầm với và ngưỡng lớn"], ['low-order', "tầm với và ngưỡng nhỏ"]] },
  board: { text: "Một bàn, bảy mô hình thành phố, lần lượt từng mô hình.", facts: s => [['now', M.MODELS[M.modelAt(s.c).k].name]] },
  ...Object.fromEntries(M.MODELS.map(md => [md.key, { text: `${md.name}: ${md.who}.`, facts: zoneFacts(md.key) }])),
  bidrent: { text: "Các đường giá thuê cạnh tranh (giả định): mỗi loại sử dụng sẽ trả bao nhiêu cho đất ở từng khoảng cách. Mỗi thửa đất thuộc về người trả giá cao nhất.", facts: () => [...M.BID.map(r => [r.name, `${r.a} ở trung tâm, −${r.b} mỗi km`]), ["thương mại đến", `${M.D_CR.toFixed(2)} km`], ["nhà ở đến", `${M.D_RA.toFixed(2)} km`]] },
  commercial: { text: "Thương mại trả giá cao hơn tất cả ở gần trung tâm, nơi khả năng tiếp cận lớn nhất, nên nó xây cao.", facts: () => [['wins', `từ 0 đến ${M.D_CR.toFixed(2)} km`]] },
  residential: { text: "Nhà ở: các tòa chung cư (mật độ cao), nhà phố liền kề (trung bình), nhà riêng biệt trên từng lô đất (thấp).", facts: () => M.DENS.map(d => [d.level, `khoảng ${d.du} đơn vị trên mỗi ha`]) },
  farm: { text: "Nông nghiệp: giá trả thấp nhất, nên chỉ thắng ở ngoài rìa thành phố.", facts: () => [['wins', `vượt quá ${M.D_RA.toFixed(2)} km`]] },
  probe: { text: "Một thửa đất di chuyển ra xa trung tâm: nó thuộc về loại sử dụng có giá trả cao nhất ở đó.", facts: s => { const d = M.probeD(s.c); return [['distance', `${d.toFixed(1)} km`], ["giá trả cao nhất", M.topBid(d).toFixed(0)], ['use', M.BID.find(r => r.key === M.useAt(d)).name]]; } },
  streets: { text: "Mạng lưới đường phố và một đường vành đai: những con đường mà mọi hệ thống khác đi theo.", facts: () => [] },
  rail: { text: "Một tuyến đường sắt có nhà ga cứ vài dãy nhà một lần: đất gần các nhà ga dễ tiếp cận nhất, nên được xây dựng nhiều nhất.", facts: () => [['stations', `${M.INFRA.stations}`], ['trains', `${M.INFRA.trains}`]] },
  buildings: { text: "Các tòa nhà cao hơn gần các nhà ga: phát triển định hướng giao thông công cộng.", facts: () => [] },
  utilities: { text: "Đường ống cấp nước và thoát nước dưới các con phố: hạ tầng mà không ai thấy cho đến khi nó hỏng.", facts: () => [] },
  sprawl: { text: `Sự lan tràn (giả định): ${M.HH} hộ gia đình trên các lô đất lớn, mỗi hộ ${M.LOT.sprawl} ha kể cả đường sá.`, facts: s => { const k = M.HH * M.builtU(s.c); return [['households', `${Math.round(k)}`], ['land', `${(k * M.LOT.sprawl).toFixed(1)} ha`]]; } },
  smart: { text: `Tăng trưởng thông minh (giả định): cùng ${M.HH} hộ gia đình ấy trong bốn khối nhà đa chức năng quanh một trạm giao thông công cộng, cửa hàng ở tầng dưới và căn hộ ở tầng trên.`, facts: s => { const k = M.HH * M.builtU(s.c); return [['households', `${Math.round(k)}`], ['land', `${(k * M.LOT.compact).toFixed(2)} ha`]]; } },
  greenbelt: { text: "Vành đai xanh: đất trống được giữ lại quanh thị trấn nhỏ gọn (trang trại, rừng, công viên).", facts: () => [["đất được giữ lại", `${(M.land('sprawl') - M.land('compact')).toFixed(1)} ha`]] },
  detroit: { text: "Detroit, thành phố theo ranh giới hành chính, ở mỗi cuộc điều tra dân số (Cục Điều tra Dân số Hoa Kỳ).", facts: () => [['1950', n(M.val(M.DETROIT, 1950))], ['2020', n(M.val(M.DETROIT, 2020))], ['change', `${det.toFixed(1)}%`]] },
  houston: { text: "Houston, thành phố theo ranh giới hành chính, ở mỗi cuộc điều tra dân số (Cục Điều tra Dân số Hoa Kỳ). Một phần nhờ sáp nhập các vùng ngoại ô mà nó lớn lên.", facts: () => [['1950', n(M.val(M.HOUSTON, 1950))], ['2020', n(M.val(M.HOUSTON, 2020))], ['change', `+${hou.toFixed(1)}%`]] },
  grades: { text: "Khu phố (giả định), được xếp hạng như HOLC đã xếp hạng các thành phố trong thập niên 1930: A tốt nhất, B vẫn đáng mong muốn, C đang xuống cấp, D nguy hiểm.", facts: () => M.GRADES.map(g => [g, g === 'D' ? "khoanh bằng màu đỏ" : "được phép cho vay"])},
  redline: { text: "Ranh giới đỏ: các khối D, nơi các bên cho vay từ chối thế chấp.", facts: () => [['drawn', '1930s'], ['outlawed', "Đạo luật Nhà ở Công bằng, 1968"]] },
  decay: { text: "Rút vốn đầu tư và chuyển giao nhà cũ: không có khoản vay để mua hoặc sửa chữa, nhà cửa xuống cấp và chuyển sang người ở nghèo hơn.", facts: () => [] },
  gentrify: { text: "Quý tộc hóa đô thị: cải tạo và xây mới lan vào, giá thuê tăng; những người thuê nhà lâu năm bị đẩy đi.", facts: s => [['phase', M.phaseAt(s.c).name]] },
  rent: { text: "Chỉ số giá thuê của khu phố (giả định; 1937 = 100).", facts: s => { const y = M.changeYear(s.c); return [['year', yr(y)], ["chỉ số giá thuê", `${Math.round(M.at(M.RENT, y))}`]]; } },
  site: { text: "Khu đất: đất bên một con sông, từng là khu công nghiệp.", facts: () => [] },
  brownfield: { text: `Một khu đất công nghiệp bỏ hoang: một nhà máy đóng cửa trên đất nhiễm bẩn. EPA của Hoa Kỳ ước tính có hơn ${n(M.EPA.brownfields)} ở Hoa Kỳ.`, facts: s => [['now', M.brownAt(s.c).name]] },
  redevelop: { text: "Tái phát triển: các tòa nhà đa chức năng, nhà ở phía trên cửa hàng, trên đất đã được làm sạch.", facts: s => [['now', M.brownAt(s.c).name]] },
  park: { text: "Một công viên trên một phần khu đất: không gian mở, cây cối làm mát đường phố, mặt đất thấm nước mưa.", facts: () => [] },
};
