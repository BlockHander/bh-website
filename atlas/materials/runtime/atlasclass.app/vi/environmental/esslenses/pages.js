// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = M.f, k = M.k, r0 = M.r0;
const D = M.DETER, K = M.MKT, Fi = M.FISH, Fm = M.FIRMS, C = M.CBA, W = M.WTP, Da = M.DAM, Fu = M.FUT, R = M.RAMSEY;
const [cites, montreal, paris] = M.TREATIES;
const pct = x => `${f(100 * x, 1)}%`;

export const PAGES = [
  {
    kicker: "Chương 11", title: "Luật, kinh tế và đạo đức", sub: "ba lăng kính nhìn vào các vấn đề môi trường",
    body: `
      <p class="lede">Khoa học có thể nói điều gì đang xảy ra với môi trường. Quyết định làm gì với nó cần thêm ba lăng kính nữa: <b>luật pháp</b>, đặt ra các quy tắc và thực thi chúng; <b>kinh tế học</b>, giải thích vì sao thị trường sử dụng thiên nhiên quá mức và giá cả có thể sửa điều đó thế nào; và <b>đạo đức học</b>, hỏi chúng ta nợ thiên nhiên, nợ nhau và nợ những người chưa ra đời điều gì.</p>
      <p>Hình cho thấy một công cụ từ mỗi lăng kính: một mức giá carbon duy nhất, được đặt bằng một loại thuế hoặc bằng một thị trường giấy phép, khiến hai doanh nghiệp có chi phí khác nhau cùng cắt giảm ${Fm.cut} nghìn tấn carbon dioxide với tổng chi phí thấp nhất.</p>
      <p>HL.a bao gồm luật môi trường, từ các hiệp ước đến các quy tắc địa phương và các NGO theo dõi chúng; HL.b là kinh tế học môi trường: ngoại ứng, tài nguyên chung, định giá carbon, định giá thiên nhiên và chiết khấu; HL.c là đạo đức môi trường: các loại giá trị, các khuôn khổ đạo đức, công bằng và các thế hệ tương lai.</p>
      <p>Chương này được viết cho các lăng kính ở cấp độ cao của IB Environmental Systems and Societies.</p>
    `,
    cam: { target: [ST.tax + 0.2, 2.8, 0], az: 10, el: 8, dist: 36 }, lit: 'price', look: {}, scene: 'tax',
    fig: "Một mức giá carbon, hai doanh nghiệp",
  },
  {
    kicker: "HL.a · IB ESS HL", title: "Các hiệp định quốc tế", sub: "các hiệp ước giữa các quốc gia",
    body: `
      <p class="lede">Ô nhiễm và động vật hoang dã vượt qua biên giới, nên nhiều vấn đề môi trường cần <b>luật quốc tế</b>: các hiệp ước (công ước, nghị định thư, thỏa thuận) mà các quốc gia kí rồi <b>phê chuẩn</b>, tự ràng buộc mình vào chúng. Không có một chính phủ thế giới nào để thực thi một hiệp ước; nó vận hành qua việc báo cáo, áp lực từ các nước đồng cấp, các biện pháp thương mại và tòa án riêng của mỗi quốc gia.</p>
      <ul>
        <li><b>${cites.name}</b> (${cites.year}) kiểm soát ${cites.what}. Phụ lục I cấm buôn bán thương mại các loài bị đe dọa nhất (hổ, hầu hết tê giác); Phụ lục II yêu cầu giấy phép. Hơn 180 bên tham gia và hơn 40,000 loài được liệt kê.</li>
        <li><b>${montreal.name}</b> (${montreal.year}) ${montreal.what}. Đây là hiệp ước đầu tiên được mọi quốc gia thành viên Liên Hợp Quốc phê chuẩn, lượng hóa chất phá hủy ozone được sử dụng giảm khoảng 99% (đường cong xanh lam, vẽ mang tính sơ đồ), và tầng ozone được kì vọng phục hồi trong khoảng từ 2040 đến 2066 (Nam Cực là nơi sau cùng). Tu chính án Kigali năm 2016 của nó giảm dần các HFC, là những khí nhà kính mạnh.</li>
        <li><b>${paris.name}</b> (${paris.year}) ${paris.what}: các <b>đóng góp do quốc gia tự quyết định</b> (NDC), được cập nhật mỗi năm năm và được kiểm tra trong một đợt kiểm kê toàn cầu. Nó không đặt ra mức cắt giảm phát thải ràng buộc nào, và các cam kết hiện tại chưa đạt mục tiêu 1.5 °C.</li>
      </ul>
      <p><b>Vì sao Montreal hiệu quả hơn các hiệp ước khí hậu:</b> đã có chất thay thế cho CFC, ít công ty sản xuất chúng, tác hại (ung thư da, lỗ thủng ozone) rõ ràng, và nó bao gồm các hạn chế thương mại và một quỹ giúp các nước đang phát triển. Cắt giảm carbon dioxide đụng đến mọi phần của mọi nền kinh tế.</p>
    `,
    cam: { target: [ST.treaties, 3.6, 0], az: 0, el: 6, dist: 32 }, lit: 'montreal', look: {}, scene: 'treaties',
    fig: "Ba hiệp ước và sự sụt giảm của các hóa chất phá hủy tầng ozone",
  },
  {
    kicker: "HL.a · IB ESS HL", title: "Luật quốc gia và địa phương", sub: "Các tổ chức phi chính phủ và việc thực thi",
    body: `
      <p class="lede">Các hiệp ước có hiệu lực thông qua <b>luật quốc gia</b>: các đạo luật của quốc hội, và các quy định của các cơ quan như Cơ quan Bảo vệ Môi trường Hoa Kỳ. <b>Luật địa phương</b> áp dụng chúng trên thực tế: quy hoạch, quy chuẩn xây dựng, giấy phép xả thải của một nhà máy.</p>
      <p>Các công cụ pháp lí phổ biến: giới hạn phát thải và giấy phép, đánh giá tác động môi trường trước các dự án mới, các khu bảo vệ, các lệnh cấm (DDT, chì trong xăng), và trách nhiệm pháp lí, buộc những người gây ô nhiễm phải trả tiền cho thiệt hại. Một số nước đã trao cho chính thiên nhiên các quyền pháp lí: Ecuador trong hiến pháp năm 2008, và sông Whanganui của New Zealand, một pháp nhân từ năm 2017.</p>
      <p><b>Các NGO</b> (tổ chức phi chính phủ như WWF, Greenpeace và các nhóm sông địa phương) giám sát, công bố bằng chứng, vận động hành lang, tổ chức các chiến dịch và đưa các chính phủ và công ty ra tòa. Họ không được bầu và không thể làm luật, nhưng thường đưa vấn đề ra ánh sáng.</p>
      <p><b>Thực thi</b> quyết định liệu luật có hiệu quả không. Một công ty cân nhắc có vi phạm một quy tắc hay không so sánh lợi ích của nó với <b>khoản phạt kì vọng</b>, xác suất bị bắt nhân với khoản phạt.</p>
      <p><b>Hình</b> (giả định). Xả thải giúp một nhà máy tiết kiệm $${k(D.gain)}; các cuộc thanh tra bắt được ${D.p * 100}% vi phạm. Để răn đe, khoản phạt kì vọng phải vượt lợi ích:</p>
      <div class="eq">${tex(String.raw`${D.p} \times F > ${D.gain} \;\Rightarrow\; F > \$${D.fmin}`)}</div>
      <p>Cần một khoản phạt $${k(D.fmin)}, gấp bốn lần lợi ích; tăng gấp đôi số cuộc thanh tra sẽ giảm một nửa nó. Hình phạt yếu, ít thanh tra viên và tham nhũng đều khiến ô nhiễm có lợi.</p>
    `,
    cam: { target: [ST.enforce - 0.2, 2.2, 0], az: 8, el: 14, dist: 42 }, lit: 'deter', look: {}, scene: 'enforce',
    fig: "Luật pháp, một tổ chức phi chính phủ và một thanh tra viên",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "Ngoại tác và thất bại thị trường", sub: "những chi phí rơi vào người khác",
    body: `
      <p class="lede">Một <b>ngoại ứng</b> (externality) là một chi phí (hoặc lợi ích) của một hoạt động rơi vào những người ngoài giao dịch. Khói của một nhà máy gây hại cho những người hàng xóm không làm ra cũng không mua sản phẩm của nó. Vì doanh nghiệp không trả chi phí đó, nó sản xuất quá nhiều: <b>thất bại thị trường</b>.</p>
      <p><b>Hình</b> (giả định, Q tính bằng nghìn đơn vị). Cầu là P = ${K.a} − Q; chi phí tư nhân của doanh nghiệp là P = ${K.c} + Q; mỗi đơn vị cũng gây $${K.e} thiệt hại ô nhiễm, nên chi phí xã hội là P = ${K.c + K.e} + Q.</p>
      <ul>
        <li>Thị trường đặt cầu bằng chi phí tư nhân: Q = ${K.q}, tại P = $${K.p}.</li>
        <li>Xã hội tốt nhất ở nơi cầu gặp chi phí xã hội: Q = ${K.qs}, tại P = $${K.ps}.</li>
        <li>${K.q - K.qs} nghìn đơn vị dư mỗi đơn vị tốn xã hội nhiều hơn giá trị của chúng; hình tam giác được tô bóng là <b>tổn thất phúc lợi</b>: ½ × ${K.q - K.qs} × ${K.e} = $${K.dwl} nghìn.</li>
      </ul>
      <p>Một <b>thuế Pigou</b> bằng thiệt hại, $${K.e} mỗi đơn vị, nâng đường chi phí của doanh nghiệp lên đường chi phí xã hội và chính thị trường dịch đến Q = ${K.qs}: <b>người gây ô nhiễm phải trả tiền</b>. Quy định (giới hạn sản lượng hoặc phát thải) và trợ cấp cho các phương pháp sạch hơn là các lựa chọn thay thế.</p>
      <p>Các thất bại thị trường khác: hàng hóa công cộng (không khí sạch, mà không ai bị loại trừ), thị trường còn thiếu (không ai bán một khí hậu ổn định) và thất bại thông tin (người mua không thấy chi phí môi trường của một sản phẩm).</p>
    `,
    cam: { target: [ST.extern, 2.8, 0], az: 0, el: 4, dist: 30 }, lit: 'dwl', look: {}, scene: 'extern',
    fig: "Một thị trường gây ô nhiễm",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "Bi kịch của tài sản chung", sub: "tiếp cận mở và các cách khắc phục",
    body: `
      <p class="lede">Một <b>tài nguyên chung</b> (common-pool resource) như một ngư trường đại dương là của chung: không thể dễ dàng ngăn ai ra ngoài, và những gì một người dùng lấy, người khác không thể. Với <b>tiếp cận tự do</b>, mỗi người dùng được toàn bộ lợi ích của việc đánh bắt thêm nhưng chỉ chịu một phần chi phí của trữ lượng nhỏ hơn, nên tài nguyên bị khai thác quá mức (Garrett Hardin, 1968).</p>
      <p><b>Hình</b> (một ngư trường giả định, nghìn $ mỗi năm). Với <i>E</i> chiếc thuyền, đội tàu kiếm được ${Fi.a}<i>E</i> − ${Fi.b}<i>E</i><sup>2</sup>: lúc đầu nhiều thuyền hơn bắt được nhiều hơn, rồi đánh bắt làm trữ lượng cạn dần. Mỗi thuyền tốn $${Fi.c} nghìn mỗi năm.</p>
      <ul>
        <li>Sản lượng đánh bắt lớn nhất, <b>sản lượng bền vững tối đa</b>, ở ${Fi.msy} thuyền.</li>
        <li>Lợi nhuận của cả ngư trường lớn nhất ở ${Fi.best} thuyền, nơi doanh thu thêm từ một thuyền nữa bằng chi phí của nó: một khoản địa tô $${Fi.rent} nghìn mỗi năm.</li>
        <li>Dưới chế độ tiếp cận tự do, các thuyền cứ gia nhập khi còn lợi nhuận, cho đến khi doanh thu bằng chi phí ở ${Fi.open} thuyền: lợi nhuận mất hết và trữ lượng bị đánh bắt xuống dưới mức năng suất nhất.</li>
      </ul>
      <p><b>Cách chữa:</b> các giới hạn của chính phủ (giấy phép, hạn ngạch, mùa cấm), <b>hạn ngạch cá nhân có thể chuyển nhượng</b> cho mỗi ngư dân một phần của một sản lượng cố định, sở hữu tư nhân hoặc cộng đồng, và, như Elinor Ostrom đã chỉ ra, các cộng đồng tự đặt ra và giám sát quy tắc của mình, với ranh giới rõ ràng, giám sát và các chế tài tăng dần.</p>
    `,
    cam: { target: [ST.commons, 3.0, 0], az: 0, el: 10, dist: 30 }, lit: 'fleet', look: {}, scene: 'commons',
    fig: "Một ngư trường tiếp cận mở",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "Thuế carbon và hạn ngạch–mua bán", sub: "hai cách định giá carbon",
    body: `
      <p class="lede">Carbon dioxide là ngoại ứng lớn nhất trong tất cả. Đặt một <b>giá lên carbon</b> khiến những bên thải phải trả một phần chi phí của nó, và để mỗi bên quyết định cắt giảm bao nhiêu.</p>
      <p>Một <b>thuế carbon</b> đặt ra giá; lượng cắt giảm đi theo sau. <b>Giới hạn và trao đổi</b> (cap-and-trade) đặt ra lượng (một mức trần cho tổng phát thải, chia thành các giấy phép mà doanh nghiệp có thể mua và bán); giá đi theo sau từ việc giao dịch. Hệ thống Giao dịch Phát thải của EU, từ năm 2005, là chương trình cap-and-trade lớn nhất.</p>
      <p><b>Hình</b> (giả định). Chi phí cắt giảm thêm một tấn của doanh nghiệp A tăng $${Fm.sa} cho mỗi nghìn tấn nó cắt; của doanh nghiệp B là $${Fm.sb}. Cùng nhau họ phải cắt ${Fm.cut} nghìn tấn. Đối mặt với một mức giá <i>p</i>, mỗi bên cắt cho đến khi tấn tiếp theo của nó sẽ tốn hơn <i>p</i>:</p>
      <div class="eq">${tex(String.raw`\frac{p}{${Fm.sa}} + \frac{p}{${Fm.sb}} = ${Fm.cut} \;\Rightarrow\; p = \$${Fm.tax}\ \text{a tonne}`)}</div>
      <p>Doanh nghiệp A cắt ${Fm.qa} và doanh nghiệp B cắt ${Fm.qb} nghìn tấn, với tổng chi phí ½ × ${Fm.sa} × ${Fm.qa}² + ½ × ${Fm.sb} × ${Fm.qb}² = $${k(Fm.cost)} nghìn. Ra lệnh cho mỗi bên cắt ${Fm.cut / 2} sẽ tốn $${k(Fm.even)} nghìn: giá tiết kiệm tiền bằng cách để doanh nghiệp rẻ hơn cắt nhiều hơn. Một khoản thuế $${Fm.tax}, hoặc một mức trần mà các giấy phép giao dịch ở $${Fm.tax}, cho cùng một kết quả.</p>
      <p><b>Thuế:</b> một mức giá chắc chắn, đơn giản, tạo ra doanh thu; nhưng lượng cắt giảm không chắc chắn. <b>Cap-and-trade:</b> một lượng chắc chắn; nhưng giá có thể dao động, và các giấy phép miễn phí hào phóng hay các khoản bù trừ làm nó yếu đi. Cả hai đều có thể bất công với các hộ nghèo hơn trừ khi doanh thu được hoàn lại, và đều có nguy cơ <b>rò rỉ carbon</b> sang các nước không có giá.</p>
    `,
    cam: { target: [ST.tax + 0.2, 2.8, 0], az: 0, el: 6, dist: 34 }, lit: 'firmA', look: {}, scene: 'tax',
    fig: "Một mức giá carbon, hai doanh nghiệp",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "Định giá các dịch vụ hệ sinh thái", sub: "tổng giá trị kinh tế",
    body: `
      <p class="lede">Các dịch vụ của thiên nhiên là miễn phí, nên thị trường coi chúng là không đáng giá và các quyết định bỏ qua chúng. <b>Định giá</b> chúng, bằng tiền, cho phép cân nhắc chúng với những lợi ích từ phát triển.</p>
      <p><b>Tổng giá trị kinh tế</b> cộng lại:</p>
      <ul>
        ${M.TEV.map(t => `<li><b>${t.name}</b> (${t.eg}): $${t.v} triệu mỗi năm ở đây, theo ${t.how}.</li>`).join('')}
      </ul>
      <p>Ba loại đầu là <b>giá trị sử dụng</b>; giá trị tồn tại và giá trị để lại là <b>giá trị phi sử dụng</b> (màu đỏ), được những người có thể không bao giờ đến thăm nắm giữ.</p>
      <p><b>Các phương pháp.</b> Giá thị trường cho hàng hóa được bán; <b>chi phí thay thế</b> (một nhà máy xử lí sẽ tốn bao nhiêu để làm sạch nước mà đầm lầy làm sạch); <b>chi phí đi lại</b> (khách tham quan chi bao nhiêu để đến đó); <b>định giá ngẫu nhiên</b>, một cuộc khảo sát về <b>mức sẵn lòng chi trả</b>. Cuộc khảo sát trong hình thấy trung bình $${W.mean} mỗi hộ mỗi năm trong số ${W.households} triệu hộ: $${W.total} triệu, các giá trị phi sử dụng. Tổng cộng, $${M.TEV.total} triệu mỗi năm (giả định).</p>
      <p><b>Hạn chế.</b> Các khảo sát phụ thuộc vào cách đặt câu hỏi và thu nhập của mọi người; một số giá trị (sự tồn tại của một loài, các nơi linh thiêng) có thể không quy ra tiền được; và một mức giá có thể gợi ý rằng thiên nhiên có thể bị bất cứ ai sẵn lòng trả tiền phá hủy.</p>
    `,
    cam: { target: [ST.value + 0.6, 2.4, 0], az: 10, el: 10, dist: 32 }, lit: 'existence', look: {}, scene: 'value',
    fig: "Tổng giá trị kinh tế của một vùng đất ngập nước",
  },
  {
    kicker: "HL.b · IB ESS HL", title: "Phân tích chi phí–lợi ích", sub: "và việc chiết khấu tương lai",
    body: `
      <p class="lede"><b>Phân tích chi phí–lợi ích</b> (CBA) liệt kê mọi chi phí và lợi ích của một dự án bằng tiền và tiến hành nếu lợi ích vượt chi phí. Vì lợi ích thường đến sau, chúng được <b>chiết khấu</b>: một đô la sau <i>t</i> năm có giá trị 1/(1 + <i>r</i>)<sup><i>t</i></sup> hôm nay, ở tỉ lệ chiết khấu <i>r</i>.</p>
      <p><b>Hình</b> (giả định). Phục hồi một vùng đất ngập nước tốn $${C.cost} triệu bây giờ và cho $${C.b * 1000} nghìn bảo vệ chống lũ mỗi năm trong ${C.n} năm. Mỗi cột xanh lam là lợi ích của một năm tính theo tiền hôm nay; tổng của chúng là giá trị hiện tại của các lợi ích.</p>
      <div class="eq">${tex(String.raw`\text{NPV} = \sum_{t=1}^{${C.n}} \frac{${C.b}}{(1+r)^t} - ${C.cost}`)}</div>
      <p>Ở ${pct(C.lo)}, NPV là $${f(C.at3, 2)} triệu: hãy phục hồi nó. Ở ${pct(C.hi)}, nó là −$${f(-C.at7, 2)} triệu: hãy bác bỏ. Câu trả lời đổi chiều ở ${pct(C.irr)}. Việc chọn tỉ lệ chiết khấu có thể quyết định dự án.</p>
      <p>Qua thời gian dài, hiệu ứng rất lớn: $1 sau 50 năm có giá trị ${f(C.far, 2)} hôm nay ở ${pct(C.lo)}. Các tỉ lệ cao làm những thiệt hại xa xôi, như thiệt hại khí hậu hay một tầng ngậm nước cạn kiệt, trông gần như miễn phí.</p>
      <p><b>Hạn chế của CBA:</b> nó cần giá trị bằng tiền cho mọi thứ (trang trước), nó cộng lợi và lỗ mà không hỏi ai được và ai mất, và nó có thể giấu những tổn thất không thể đảo ngược, như một sự tuyệt chủng, bên trong một tổng dương.</p>
    `,
    cam: { target: [ST.cba, 2.2, 0], az: 0, el: 6, dist: 30 }, lit: 'benefits', look: {}, scene: 'cba',
    fig: "Lợi ích được chiết khấu theo từng năm",
  },
  {
    kicker: "HL.c · IB ESS HL", title: "Giá trị nội tại và giá trị công cụ", sub: "thiên nhiên đáng giá bao nhiêu, và với ai?",
    body: `
      <p class="lede">Một thứ có <b>giá trị công cụ</b> (instrumental value) nếu nó có giá trị như một phương tiện cho một mục đích: một khu rừng vì gỗ của nó, nước sạch, lưu trữ carbon hay du lịch. Một thứ có <b>giá trị nội tại</b> (intrinsic value) nếu nó có giá trị tự thân, dù nó có ích cho ai hay không.</p>
      <p>Các quan điểm lấy con người làm trung tâm cho thiên nhiên chủ yếu giá trị công cụ; việc định giá kinh tế ở các trang trước đo nó. Các quan điểm lấy sinh thái làm trung tâm cho rằng các loài và hệ sinh thái có giá trị nội tại: <b>đạo đức đất</b> (land ethic) của Aldo Leopold (1949) gọi một việc là đúng “khi nó có xu hướng bảo tồn sự toàn vẹn, ổn định và vẻ đẹp của cộng đồng sinh vật.”</p>
      <p>Sự khác biệt có ý nghĩa trong thực tế. Nếu một vùng đất ngập nước chỉ được định giá theo công cụ, nó có thể bị tháo nước khi một trung tâm mua sắm có giá trị hơn. Nếu nó có giá trị nội tại, một số tổn thất là sai dù chúng mang lại bao nhiêu. Các luật về <b>quyền của thiên nhiên</b> ở các trang trước, và nhiều thế giới quan của người bản địa coi con người là một phần của thiên nhiên chứ không phải chủ sở hữu nó, dựa trên giá trị nội tại.</p>
      <p>Trong hình, cán cân đu đưa: bên nào nặng hơn không phải là một sự thật để đo, mà phụ thuộc vào hệ giá trị của người đang cân.</p>
    `,
    cam: { target: [ST.intrinsic, 2.6, 0], az: 0, el: 8, dist: 24 }, lit: 'intrinsic', look: {}, scene: 'intrinsic',
    fig: "Giá trị công cụ và giá trị nội tại",
  },
  {
    kicker: "HL.c · IB ESS HL", title: "Các khung đạo đức", sub: "đạo đức vị lợi, dựa trên quyền và đức hạnh",
    body: `
      <p class="lede">Đạo đức học đưa ra nhiều cách khác nhau để đánh giá cùng một quyết định. Hình xem xét một con đập được đề xuất qua ba cách.</p>
      <ul>
        <li><b>Vị lợi</b> (hậu quả): chọn điều mang lại tổng lợi ích lớn nhất. Con đập mang lại cho ${k(Da.gainers)} người một lợi ích ${Da.gain} đơn vị mỗi người và gây cho ${k(Da.losers)} dân làng thiệt hại ${Da.loss} mỗi người: ròng ${k(Da.gainers * Da.gain)} − ${k(Da.losers * Da.loss)} = +${k(Da.net)}. Hãy xây nó.</li>
        <li><b>Dựa trên quyền</b> (bổn phận): một số hành vi là sai bất kể tổng số. Làm ngập nhà của người ta mà không có sự đồng ý của họ vi phạm quyền của họ; lợi ích của những người khác không biện minh cho nó. Không theo kế hoạch như vậy.</li>
        <li><b>Đạo đức đức hạnh</b> (tính cách): hỏi một người công bằng, biết quan tâm và thận trọng sẽ làm gì. Có lẽ chỉ xây nó khi có sự đồng ý của dân làng, bồi thường công bằng và một hồ chứa nhỏ hơn. Tùy trường hợp.</li>
      </ul>
      <p>Mỗi cách đều có điểm yếu. Chủ nghĩa vị lợi có thể hi sinh một thiểu số cho đa số, và cần mọi thứ được đo trên một thang duy nhất; các quyền có thể xung đột (quyền có nước và điện so với quyền có một mái nhà); đạo đức đức hạnh cho những câu trả lời kém chính xác hơn. Hầu hết các quyết định thực tế dựa vào cả ba.</p>
      <p>Các khuôn khổ này có thể được mở rộng để bao gồm động vật, các loài và hệ sinh thái như những sinh thể mà phúc lợi, quyền hay sự phát triển của chúng được tính đến.</p>
    `,
    cam: { target: [ST.frames, 2.4, 0.6], az: 8, el: 12, dist: 30 }, lit: 'rights', look: {}, scene: 'frames',
    fig: "Một con đập, ba lăng kính",
  },
  {
    kicker: "HL.c · IB ESS HL", title: "Công bằng môi trường", sub: "ai gánh chịu gánh nặng",
    body: `
      <p class="lede"><b>Công bằng môi trường</b> là việc chia sẻ công bằng các lợi ích và gánh nặng môi trường, và sự tham gia công bằng vào các quyết định gây ra chúng, bất kể chủng tộc, thu nhập hay quốc tịch.</p>
      <p>Gánh nặng hiếm khi được chia sẻ công bằng. Các bãi rác, lò đốt và nhà máy gây ô nhiễm thường được xây gần các cộng đồng nghèo và thiểu số hơn, như các cuộc biểu tình ở Warren County, North Carolina (1982) đã cho thấy rõ; “Cancer Alley” (Hẻm Ung thư) của các nhà máy hóa dầu ở Louisiana là một ví dụ khác. Trên toàn cầu, rác thải điện tử và rác thải nhựa được chuyển đến các nước nghèo hơn.</p>
      <p><b>Hình</b> (sơ đồ, theo Oxfam, 2015). Một phần mười giàu nhất của loài người gây ra khoảng ${M.RICH_TENTH}% lượng phát thải từ tiêu dùng; nửa nghèo nhất, khoảng ${M.POOR_HALF}%. Vậy mà những người nghèo nhất lại chịu tác hại nhiều nhất: mất mùa, lũ lụt, nắng nóng và nước biển dâng, với ít tiền nhất để thích ứng.</p>
      <p><b>Công bằng khí hậu</b> theo sau: nguyên tắc <b>trách nhiệm chung nhưng có phân biệt</b> trong các hiệp ước khí hậu; thỏa thuận năm 2022 lập một quỹ cho tổn thất và thiệt hại ở các nước dễ bị tổn thương; và lời kêu gọi một cuộc chuyển đổi công bằng cho người lao động trong các ngành nhiên liệu hóa thạch.</p>
    `,
    cam: { target: [ST.justice, 2.2, 0], az: 0, el: 8, dist: 26 }, lit: 'richtenth', look: {}, scene: 'justice',
    fig: "Ai phát thải",
  },
  {
    kicker: "HL.c · IB ESS HL", title: "Công bằng giữa các thế hệ", sub: "chúng ta nợ tương lai điều gì",
    body: `
      <p class="lede"><b>Công bằng giữa các thế hệ</b> là sự công bằng giữa các thế hệ: những người hiện nay không nên để lại cho những người đến sau một hành tinh nghèo hơn. Nó là trái tim của định nghĩa Brundtland về phát triển bền vững.</p>
      <p>Những người trong tương lai không thể bỏ phiếu, mua sắm hay biểu tình. Lợi ích của họ chỉ đi vào các quyết định hôm nay thông qua luật pháp, thể chế và tỉ lệ chiết khấu. Một số nước đã trao cho họ một tiếng nói: Ủy viên các Thế hệ Tương lai của xứ Wales (2015), và các tòa án đã phán quyết rằng các chính sách khí hậu yếu kém của chính phủ vi phạm quyền của giới trẻ.</p>
      <p><b>Hình.</b> Thiệt hại $${k(Fu.damage)} tỉ sau một thế kỉ nữa có giá trị hôm nay là:</p>
      <div class="eq">${tex(String.raw`\frac{${Fu.damage}}{1.014^{100}} = ${r0(Fu.atStern)} \qquad \frac{${Fu.damage}}{1.045^{100}} = ${f(Fu.atNord, 1)}\ \ (\$\text{billion})`)}</div>
      <p>Ở ${pct(Fu.stern)}, mức mà Báo cáo Stern (2006) dùng, nó được tính là $${r0(Fu.atStern)} tỉ; ở ${pct(Fu.nordhaus)}, gần với mức dựa trên thị trường của William Nordhaus, chỉ $${f(Fu.atNord, 1)} tỉ: ít hơn hai mươi lần. Một lựa chọn con số quyết định những người hôm nay nên nỗ lực bao nhiêu.</p>
      <p>Tỉ lệ này chia thành hai phần (<b>quy tắc Ramsey</b>): <i>r</i> = δ + η<i>g</i>. Những người trong tương lai có thể sẽ giàu hơn (tăng trưởng <i>g</i>), đó là một lí do chính đáng để chiết khấu. Nhưng δ, <b>sự ưu tiên thời gian thuần túy</b>, đánh giá con người thấp hơn chỉ vì họ sống muộn hơn. Stern đặt δ ở ${pct(R.delta)}, lập luận rằng ngày sinh của một người không làm cuộc sống của họ đáng giá ít hơn; với η = ${R.eta} và tăng trưởng ${pct(R.g)}, <i>r</i> = ${pct(R.r)}.</p>
    `,
    cam: { target: [ST.future, 2.4, 0], az: 0, el: 8, dist: 30 }, lit: 'pvnow', look: {}, scene: 'future',
    fig: "Thiệt hại của một thế kỉ, được chiết khấu về hiện tại",
  },
];

export const PLATES = {
  // HL.a
  ods: { text: "Lượng hóa chất phá hủy tầng ozone được sử dụng trên toàn thế giới, dưới dạng một chỉ số (1987 = 100), vẽ mang tính sơ đồ.", facts: s => { const y = M.yearAt(M.U(s, 'treaties')); return [['year', r0(y)], ['index', r0(M.odsIndex(y))]]; } },
  ...Object.fromEntries(M.TREATIES.map(t => [t.key, { text: `${t.name} (${t.year}): ${t.what}.`, facts: () => [['signed', `${t.year}`]] }])),
  tiers: { text: "Luật quốc tế, quốc gia và địa phương.", facts: () => [] },
  factory: { text: "Một nhà máy đang quyết định có tuân thủ các quy tắc hay không.", facts: () => [["lợi ích từ việc đổ chất thải", `$${k(D.gain)}`]] },
  ngo: { text: "Một NGO: nó giám sát, công bố, vận động hành lang và kiện, nhưng không thể làm luật.", facts: () => [] },
  inspector: { text: "Thực thi: thanh tra, lấy mẫu và phạt.", facts: () => [["khả năng bị bắt", `${D.p * 100}%`]] },
  deter: { text: "Răn đe: khoản phạt kì vọng so với lợi ích.", facts: s => { const F = M.fineAt(M.U(s, 'enforce')); return [['fine', `$${k(F)}`], ["tiền phạt kì vọng", `$${k(D.p * F)}`], ["có tác dụng răn đe nếu tiền phạt cao hơn", `$${k(D.fmin)}`]]; } },
  // HL.b
  demand: { text: "Cầu: mức người mua sẵn lòng trả cho mỗi đơn vị thêm.", facts: () => [['market', `Q = ${K.q}, P = $${K.p}`]] },
  mpc: { text: "Chi phí tư nhân của doanh nghiệp cho mỗi đơn vị thêm.", facts: () => [] },
  msc: { text: "Chi phí xã hội: chi phí tư nhân cộng với thiệt hại gây ra cho người khác.", facts: () => [["thiệt hại trên mỗi đơn vị", `$${K.e}`], ['optimum', `Q = ${K.qs}, P = $${K.ps}`]] },
  dwl: { text: "Tổn thất phúc lợi do sản xuất quá mức.", facts: () => [['loss', `$${K.dwl} nghìn`]] },
  ptax: { text: "Một thuế Pigou, tăng dần đến mức thiệt hại trên mỗi đơn vị.", facts: s => { const t = M.taxAt(M.U(s, 'extern')); return [['tax', `$${r0(t)}`], ['quantity', f(M.qWithTax(t), 1)]]; } },
  revenue: { text: "Tổng doanh thu của đội tàu từ sản lượng đánh bắt.", facts: s => [['now', `$${r0(M.revenue(M.boatsAt(M.U(s, 'commons'))))} nghìn`], ["sản lượng bền vững tối đa", `${Fi.msy} boats`]] },
  cost: { text: "Tổng chi phí của đội tàu.", facts: s => [['now', `$${r0(M.cost(M.boatsAt(M.U(s, 'commons'))))} nghìn`]] },
  fleet: { text: "Đội tàu khi tiếp cận mở.", facts: s => { const E = M.boatsAt(M.U(s, 'commons')); return [['boats', r0(E)], ['profit', `$${r0(M.revenue(E) - M.cost(E))} nghìn`]]; } },
  firmA: { text: "Doanh nghiệp A: dọn dẹp rẻ.", facts: s => [["cắt giảm ở mức giá này", `${r0(M.priceAt(M.U(s, 'tax')) / Fm.sa)} kt`]] },
  firmB: { text: "Doanh nghiệp B: dọn dẹp đắt hơn.", facts: s => [["cắt giảm ở mức giá này", `${r0(M.priceAt(M.U(s, 'tax')) / Fm.sb)} kt`]] },
  price: { text: "Giá carbon: một khoản thuế, hoặc giá một giấy phép.", facts: s => { const p = M.priceAt(M.U(s, 'tax')); return [['price', `$${r0(p)} một tấn`], ["tổng lượng cắt giảm", `${r0(p / Fm.sa + p / Fm.sb)} kt`]]; } },
  wetland: { text: "Một vùng đất ngập nước và các dịch vụ của nó.", facts: () => [["tổng giá trị", `$${M.TEV.total} triệu mỗi năm`]] },
  ...Object.fromEntries(M.TEV.map(t => [t.key, { text: `${t.name}: ${t.eg}.`, facts: () => [['value', `$${t.v} triệu mỗi năm`], ['method', t.how]] }])),
  benefits: { text: "Lợi ích của mỗi năm, tính theo tiền hiện nay.", facts: s => { const r = M.rateAt(M.U(s, 'cba')); return [["tỉ lệ chiết khấu", pct(r)], ["lợi ích năm thứ 30 tính theo hiện nay", `$${r0(1000 * M.pv(C.b, r, 30))} nghìn`]]; } },
  upfront: { text: "Chi phí, được trả ngay bây giờ.", facts: () => [['cost', `$${C.cost} triệu`]] },
  pvsum: { text: "Giá trị hiện tại của mọi lợi ích.", facts: s => { const r = M.rateAt(M.U(s, 'cba')); return [["tỉ lệ chiết khấu", pct(r)], ['NPV', `$${f(M.npv(r), 2)} triệu`]]; } },
  // HL.c
  balance: { text: "Cân nhắc các loại giá trị.", facts: () => [] },
  instrumental: { text: "Giá trị công cụ: có ích cho con người.", facts: () => M.INSTR.map(([n]) => [n, "một công dụng"]) },
  intrinsic: { text: "Giá trị nội tại: có giá trị tự thân.", facts: () => [] },
  dam: { text: "Con đập được đề xuất.", facts: () => [['gainers', k(Da.gainers)], ['displaced', k(Da.losers)]] },
  ...Object.fromEntries(M.FRAMES.map(fr => [fr.key, { text: `${fr.name}: ${fr.q}`, facts: () => [['verdict', fr.verdict === true ? "xây nó" : fr.verdict === false ? "không như kế hoạch" : "tùy trường hợp"]] }])),
  poorhalf: { text: "Nửa nghèo nhất của dân số thế giới.", facts: () => [["tỉ lệ phát thải", `khoảng ${M.POOR_HALF}%`]] },
  middle: { text: "Bốn phần mười ở giữa.", facts: () => [["tỉ lệ phát thải", `khoảng ${100 - M.POOR_HALF - M.RICH_TENTH}%`]] },
  richtenth: { text: "Một phần mười giàu nhất.", facts: () => [["tỉ lệ phát thải", `khoảng ${M.RICH_TENTH}%`]] },
  generations: { text: "Năm thế hệ trải dài một thế kỉ.", facts: () => [] },
  damage: { text: "Thiệt hại sau một thế kỉ, tính theo tiền của chính năm đó.", facts: () => [['damage', `$${k(Fu.damage)} tỉ`]] },
  pvnow: { text: "Giá trị hiện tại của thiệt hại.", facts: s => { const r = M.futRateAt(M.U(s, 'future')); return [['rate', pct(r)], ["giá trị hôm nay", `$${k(M.pv(Fu.damage, r, Fu.years))} tỉ`]]; } },
};
