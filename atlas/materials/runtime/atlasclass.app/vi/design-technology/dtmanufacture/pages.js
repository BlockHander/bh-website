// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, k = M.k, Tn = M.TURN, P = M.PRINT, I = M.INJ, G = M.GLUE, C = M.CNC, Co = M.COST, Tk = M.TAKT, D = M.DFA;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Chương 8", title: "Chế tạo và sản xuất", sub: "các thiết kế trở thành sản phẩm như thế nào",
    body: `
      <p class="lede">Mọi sản phẩm đều được làm bằng một sự kết hợp của ba việc: cắt bỏ vật liệu, thêm vật liệu, hoặc tạo hình cho vật liệu, rồi ghép các chi tiết lại với nhau.</p>
      <p>Chương này xem xét các <b>kĩ thuật chế tạo</b> đó: <b>gia công cắt gọt</b> (tiện, phay, khoan), <b>bồi đắp</b> (in 3D), <b>tạo hình</b> (đúc, ép phun, tạo hình chân không, đùn) và <b>ghép nối</b>, cùng cách các máy <b>CNC</b> và <b>CAD/CAM</b> nối một mô hình máy tính với máy gia công.</p>
      <p>Sau đó chương chuyển sang các <b>hệ thống sản xuất</b>: sản xuất đơn chiếc, theo lô, hàng loạt và liên tục; chi phí mỗi sản phẩm giảm theo sản lượng như thế nào, với một <b>điểm hòa vốn</b> được tính; sản xuất <b>tinh gọn</b> (lean), <b>just-in-time</b> và <b>tự động hóa</b>. Chương kết thúc bằng <b>thiết kế để chế tạo</b>: thiết kế một sản phẩm sao cho dễ và rẻ để làm và lắp ráp.</p>
    `,
    cam: { target: [ST.wasting, 2.6, 0], az: 24, el: 16, dist: 48 }, lit: 'tool', look: {}, scene: 'wasting',
    fig: "Một thanh được tiện trên máy tiện",
  },
  {
    kicker: "A4.1 · IB Công nghệ thiết kế HL", title: "Gia công cắt gọt", sub: "cắt bỏ bớt vật liệu",
    body: `
      <p class="lede">Các quá trình <b>cắt gọt</b> (loại bỏ vật liệu) tạo hình bằng cách lấy đi vật liệu: cưa, khoan, <b>tiện</b> trên máy tiện, <b>phay</b>, cắt bằng máy router, cắt laser.</p>
      ${tbl(['process', "cách nó cắt", 'makes'], [["<b>tiện</b>", "phôi quay; dụng cụ tiến dọc theo nó", "các chi tiết tròn: trục, chốt, núm"], ["<b>phay</b>", "một dao cắt nhiều răng đang quay di chuyển trên chi tiết cố định", "mặt phẳng, rãnh, hốc"], ["<b>khoan</b>", "một mũi khoan đang quay đâm vào", 'holes'], ["<b>cắt laser</b>", "một chùm tia hội tụ làm chảy hoặc đốt cháy một đường", "các hình dạng phẳng từ tấm vật liệu"]])}
      <p>Một thanh nhôm ${Tn.D0} mm được tiện nhỏ xuống ${Tn.D1} mm dọc theo ${Tn.L} mm mất đi</p>
      <div class="eq">${tex(String.raw`V = \frac{\pi}{4}(${Tn.D0}^2 - ${Tn.D1}^2)\times${Tn.L} = ${k(Tn.Vcut)}\ \text{mm}^3`)}</div>
      <p>${r0(Tn.frac * 100)}% của đoạn thanh đó, dưới dạng <b>phoi</b>. Ở ${Tn.n} vòng/phút, bề mặt của nó lướt qua dao ở tốc độ π × ${Tn.D0 / 1000} m × ${Tn.n} = ${r0(Tn.v)} m/phút, đó là tốc độ cắt.</p>
      <p>Cắt gọt chính xác, cho bề mặt hoàn thiện mịn và dùng được với hầu hết mọi vật liệu rắn, từ phôi dễ mua. Nhưng nó chậm với các hình phức tạp và lãng phí vật liệu (ít nhất phoi kim loại còn tái chế được).</p>
    `,
    cam: { target: [ST.wasting, 2.8, 0], az: 16, el: 12, dist: 40 }, lit: 'swarf', look: {}, scene: 'wasting',
    fig: "Tiện nhỏ một thanh",
  },
  {
    kicker: "A4.1 · IB Công nghệ thiết kế HL", title: "Thêm ý", sub: "xây dựng từng lớp một",
    body: `
      <p class="lede"><b>Chế tạo bồi đắp</b> (in 3D) xây một chi tiết từng lớp mỏng một từ một mô hình CAD, chỉ đặt vật liệu ở nơi chi tiết cần.</p>
      ${tbl(['process', "cách hoạt động", 'materials'], [["<b>FDM</b>", "một đầu phun nóng đùn ra một sợi nhựa", "PLA, ABS, PETG"], ["<b>SLA</b>", "tia laser hoặc ánh sáng làm đông cứng nhựa lỏng", "các loại nhựa quang trùng hợp"], ["<b>SLS</b>", "tia laser làm nung kết một lớp bột", "nylon, bột kim loại"]])}
      <p>Thời gian in chủ yếu do số lớp quyết định. Một chi tiết cao ${P.h} mm với các lớp ${P.layer} mm cần ${P.h} ÷ ${P.layer} = ${P.layers} lớp; ở khoảng ${P.perLayer} s mỗi lớp</p>
      <div class="eq">${tex(String.raw`t = ${P.layers}\times${P.perLayer}\ \text{s} = ${k(P.layers * P.perLayer)}\ \text{s} = ${f(P.time, 1)}\ \text{h}`)}</div>
      <p>Giảm một nửa chiều cao lớp thì gấp đôi thời gian nhưng làm mịn các bậc thang trên bề mặt cong.</p>
      <p>Bồi đắp không cần dụng cụ chuyên dụng, nên mỗi chi tiết có thể khác nhau: lí tưởng cho mẫu thử, sản phẩm đơn chiếc và các hình bên trong phức tạp mà không thể cắt hay ép khuôn. Mỗi chi tiết làm chậm, các lớp làm chi tiết yếu hơn theo phương xuyên qua các lớp, và bề mặt thô hơn so với gia công cắt gọt hay ép khuôn.</p>
    `,
    cam: { target: [ST.additive, 3.2, 0], az: 24, el: 18, dist: 38 }, lit: 'printed', look: {}, scene: 'additive',
    fig: "Một chi tiết được in từng lớp",
  },
  {
    kicker: "A4.1 · IB Công nghệ thiết kế HL", title: "Đúc và tạo khuôn", sub: "vật liệu lỏng được định hình",
    body: `
      <p class="lede">Các quá trình <b>tạo hình</b> định hình vật liệu mà không lấy đi chút nào: chúng nung chảy vật liệu và để nó đông cứng trong khuôn, hoặc làm mềm nó rồi ép, thổi hay kéo nó thành hình.</p>
      ${tbl(['process', 'how', 'examples'], M.PROCESSES.slice(0, 4).map(([n, h, e]) => [`<b>${n}</b>`, h, e]))}
      <p>Hình chạy một chu kì <b>ép phun</b>: khuôn kẹp lại, trục vít đẩy nhựa nóng chảy vào, chi tiết nguội và đông cứng, khuôn mở ra và các chốt đẩy chi tiết ra. Một chu kì ${I.cycle} s với khuôn ${I.cavities} lòng khuôn tạo ra</p>
      <div class="eq">${tex(String.raw`\frac{3600\ \text{s}}{${I.cycle}\ \text{s}}\times${I.cavities} = ${k(I.perHour)}\ \text{parts an hour}`)}</div>
      <p>Khuôn thép chính xác và đắt (từ hàng nghìn đến hàng trăm nghìn đô la), nên ép phun chỉ có lợi ở sản lượng lớn; sau đó, chi tiết rẻ, chính xác, hoàn thiện ngay khi ra khỏi khuôn, và không cần lắp ráp các đặc điểm như móc cài và trụ vít.</p>
    `,
    cam: { target: [ST.molding - 3, 3, 0], az: 14, el: 12, dist: 50 }, lit: 'melt', look: {}, scene: 'molding',
    fig: "Một chu kì ép phun",
  },
  {
    kicker: "A4.1 · IB Công nghệ thiết kế HL", title: "Tạo hình chân không và đùn", sub: "tấm và thanh định hình",
    body: `
      ${tbl(['process', 'how', 'examples'], M.PROCESSES.slice(4).map(([n, h, e]) => [`<b>${n}</b>`, h, e]))}
      <p><b>Tạo hình chân không</b>: một tấm nhựa nhiệt dẻo (HIPS, PETG, acrylic) được kẹp lại, nung cho đến khi mềm, và <b>khuôn tạo hình</b> (former) nâng lên vào nó; không khí bị hút ra bên dưới, kéo tấm căng khít lên khuôn. Khuôn tạo hình cần <b>góc thoát khuôn</b> (các mặt bên vát nghiêng) và các góc bo tròn để lấy chi tiết ra được, và các hình sâu làm tấm bị mỏng đi. Dụng cụ rẻ (thậm chí bằng gỗ hoặc MDF), nên nó phù hợp với các lô nhỏ khay, bao bì và nắp đậy.</p>
      <p><b>Đùn</b> ép vật liệu qua một <b>khuôn đùn</b> có hình dạng, như kem đánh răng ra khỏi tuýp, tạo ra một chi tiết dài có cùng tiết diện suốt chiều dài. Ống nhựa, khung cửa sổ, thanh nhôm định hình và gioăng cao su đều được đùn, rồi cắt theo chiều dài. Nó liên tục: ở ${M.EXT.speed} m mỗi phút, một dây chuyền làm ra ${M.EXT.perHour} m mỗi giờ.</p>
      <p><b>Uốn</b> và <b>dập</b> cũng tạo hình tấm vật liệu không cần nhiệt (kim loại) hoặc có nhiệt (uốn dòng acrylic).</p>
    `,
    cam: { target: [ST.vacuum - 0.5, 3, 0], az: 18, el: 14, dist: 52 }, lit: 'sheet', look: {}, scene: 'vacuum',
    fig: "Tạo hình chân không và đùn",
  },
  {
    kicker: "A4.1 · IB Công nghệ thiết kế HL", title: "Ghép nối", sub: "vĩnh viễn và tạm thời",
    body: `
      ${tbl(['method', 'type', 'notes'], M.JOINS.map(([n, t, d]) => [`<b>${n}</b>`, t, d]))}
      <p>Các mối ghép <b>cố định</b> không thể tháo ra mà không làm hỏng; các mối ghép <b>tạm thời</b> thì có thể, để bảo trì, nâng cấp hay tái chế khi sản phẩm hết vòng đời, đó là lí do các nhà thiết kế ngày càng chọn vít và móc cài thay vì keo.</p>
      <p>Một mối ghép keo được thiết kế để keo chịu <b>cắt</b> trên một diện tích lớn. Một mối ghép chồng với phần chồng ${G.w} × ${G.l} mm và một loại epoxy chịu cắt được khoảng ${G.tau} MPa thì chịu được</p>
      <div class="eq">${tex(String.raw`F = \tau A = ${G.tau}\ \text{N/mm}^2\times(${G.w}\times${G.l})\ \text{mm}^2 = ${k(G.F)}\ \text{N}`)}</div>
      <p>Tăng gấp đôi phần chồng thì lực chịu được cũng gấp đôi. Keo yếu khi bị <b>bóc</b>, nên các mối ghép được tạo hình để tránh điều đó.</p>
    `,
    cam: { target: [ST.joining, 2.4, 0], az: 16, el: 18, dist: 50 }, lit: 'glue', look: {}, scene: 'joining',
    fig: "Một đinh tán, một bu lông và một mối dán",
  },
  {
    kicker: "A4.1 · IB Công nghệ thiết kế HL", title: "CNC và CAD/CAM", sub: "từ một mô hình đến một cỗ máy",
    body: `
      <p class="lede"><b>CAD</b> (thiết kế có sự trợ giúp của máy tính) lập mô hình chi tiết. Phần mềm <b>CAM</b> (chế tạo có sự trợ giúp của máy tính) biến mô hình thành các <b>đường chạy dao</b> và ghi chúng thành <b>mã G</b>, các chuyển động được đánh số mà một máy <b>CNC</b> (điều khiển số bằng máy tính) làm theo: máy router, máy phay, máy tiện, máy cắt laser và máy in 3D.</p>
      <p>Một dòng như <code>G01 X200 Y0 Z−2 F${C.feed}</code> nghĩa là: di chuyển theo đường thẳng đến X = 200, Y = 0 mm, ở độ sâu 2 mm, với tốc độ ăn dao ${C.feed} mm mỗi phút.</p>
      <p>Hình cắt một hình chữ nhật ${C.w} × ${C.h} mm sâu ${C.depth} mm theo các lượt ${C.step} mm. Mỗi lượt chạy hết chu vi ${C.per} mm:</p>
      <div class="eq">${tex(String.raw`t = \frac{${C.depth}}{${C.step}}\times\frac{${C.per}\ \text{mm}}{${C.feed}\ \text{mm/min}} = ${C.passes}\times${f(C.per / C.feed, 1)} = ${f(C.time, 1)}\ \text{min}`)}</div>
      <p>CNC chính xác và <b>lặp lại được</b>: chi tiết thứ một trăm giống chi tiết đầu tiên. Các chương trình có thể được chỉnh sửa và dùng lại, một người vận hành có thể chạy nhiều máy, và các hình phức tạp không cần thêm kĩ năng. Các máy đắt, và việc cài đặt và lập trình tốn thời gian, nên các lô rất ngắn của chi tiết đơn giản vẫn có thể được làm bằng tay.</p>
    `,
    cam: { target: [ST.cnc, 1.6, 0], az: 18, el: 40, dist: 40 }, lit: 'groove', look: {}, scene: 'cnc',
    fig: "Một máy phay CNC cắt theo các lượt",
  },
  {
    kicker: "B4.1 · IB Công nghệ thiết kế HL", title: "Quy mô sản xuất", sub: "đơn chiếc, từng lô, hàng loạt, liên tục",
    body: `
      ${tbl(['scale', "nó là gì", 'examples'], M.SCALES.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>Khi quy mô tăng, chi phí của mỗi sản phẩm giảm, vì các chi phí cố định cho dụng cụ, máy móc và cài đặt được chia cho nhiều sản phẩm hơn; nhưng hệ thống trở nên kém linh hoạt hơn.</p>
      <ul>
        <li><b>Đơn chiếc</b>: lao động lành nghề, dụng cụ đa dụng, chi phí mỗi sản phẩm cao, đúng như khách hàng muốn.</li>
        <li><b>Theo lô</b>: đồ gá, mẫu và khuôn giúp mỗi lô nhanh hơn; dây chuyền được cài đặt lại giữa các lô, gây tốn thời gian ngừng máy.</li>
        <li><b>Hàng loạt</b>: máy chuyên dụng, dây chuyền sản xuất và lao động bán lành nghề hoặc tự động; đầu tư khổng lồ, chi phí mỗi sản phẩm rất thấp.</li>
        <li><b>Liên tục</b>: các nhà máy chạy không ngừng, vì việc dừng và khởi động lại một lò nung hay một máy giấy rất tốn kém.</li>
      </ul>
    `,
    cam: { target: [ST.scales - 1, 3.6, 0], az: 0, el: 12, dist: 54 }, lit: 's_mass', look: {}, scene: 'scales',
    fig: "Bốn quy mô sản xuất",
  },
  {
    kicker: "B4.1 · IB Công nghệ thiết kế HL", title: "Chi phí và sản lượng", sub: "một đồ thị hòa vốn",
    body: `
      <p class="lede">Mọi quá trình đều có <b>chi phí cố định</b> (dụng cụ, cài đặt) trả một lần, và <b>chi phí biến đổi</b> (vật liệu, thời gian máy, nhân công) trả cho mỗi chi tiết. Chi phí mỗi chi tiết là</p>
      <div class="eq">${tex(String.raw`\text{cost per part} = \frac{\text{fixed cost}}{n} + \text{variable cost}`)}</div>
      <p>Lấy một vỏ nhựa (số liệu giả định). <b>In 3D</b>: khoảng $${Co.fdm[0]} để cài đặt, $${Co.fdm[1]} mỗi chi tiết. <b>Ép phun</b>: một khuôn $${k(Co.inj[0])}, rồi $${f(Co.inj[1], 2)} mỗi chi tiết. Với 100 chi tiết, chúng tốn $${f(M.perUnit(Co.fdm, 100), 2)} và $${f(M.perUnit(Co.inj, 100), 2)} mỗi chi tiết; với 5,000, $${f(M.perUnit(Co.fdm, 5000), 2)} và $${f(M.perUnit(Co.inj, 5000), 2)}. Chúng hòa vốn ở nơi hai tổng bằng nhau:</p>
      <div class="eq">${tex(String.raw`${Co.fdm[0]} + ${Co.fdm[1]}n = ${Co.inj[0]} + ${Co.inj[1]}n \;\Rightarrow\; n = \frac{${Co.inj[0]} - ${Co.fdm[0]}}{${Co.fdm[1]} - ${Co.inj[1]}} \approx ${k(Co.n)}`)}</div>
      <p>ở khoảng $${f(Co.c, 2)} mỗi chi tiết. Dưới khoảng ${k(Co.n)} chi tiết, in rẻ hơn; trên mức đó, ép khuôn thắng, và càng ngày càng rẻ vì chi phí khuôn được chia ra nhiều hơn. Đó là lí do mẫu thử và các lô nhỏ được in hoặc gia công, còn các chi tiết sản xuất hàng loạt thì được ép khuôn.</p>
    `,
    cam: { target: [ST.breakeven, 4.6, 0], az: 0, el: 4, dist: 52 }, lit: 'beven', look: {}, scene: 'breakeven',
    fig: "Chi phí mỗi chi tiết theo sản lượng",
  },
  {
    kicker: "B4.1 · IB Công nghệ thiết kế HL", title: "Sản xuất tinh gọn, JIT và tự động hóa", sub: "làm cho sản xuất hiệu quả",
    body: `
      <p class="lede"><b>Sản xuất tinh gọn</b> (lean), bắt nguồn từ Hệ thống sản xuất Toyota, loại bỏ mọi thứ thêm chi phí mà không thêm giá trị. Nó gọi tên bảy loại lãng phí: ${M.WASTES.join(', ')}.</p>
      <p><b>Just-in-time</b> (JIT) giao các chi tiết đúng lúc cần, không đưa vào kho: ít tiền bị chôn trong hàng tồn và các lỗi được nhìn thấy ngay, nhưng một lô hàng giao trễ sẽ làm dừng dây chuyền. Các thẻ <b>kanban</b> báo hiệu khi cần thêm chi tiết. <b>Thời gian takt</b> điều chỉnh nhịp dây chuyền theo nhu cầu:</p>
      <div class="eq">${tex(String.raw`\text{takt} = \frac{\text{time available}}{\text{units needed}} = \frac{${Tk.shift}\times3600\ \text{s}}{${Tk.demand}} = ${r0(Tk.t)}\ \text{s per unit}`)}</div>
      <p><b>Tự động hóa</b> dùng máy móc và <b>robot</b> cho những công việc lặp đi lặp lại, chính xác, nặng nhọc hoặc nguy hiểm: hàn thân xe, sơn, xếp pallet. Robot làm việc suốt ngày đêm với chất lượng đồng đều, nhưng tốn nhiều tiền để mua và lập trình và thay thế một số việc làm; các <b>cobot</b> làm việc an toàn bên cạnh con người. Trong hình, một robot nhặt từng chi tiết từ một băng chuyền đưa đến đúng lúc cần, rồi đặt nó lên một pallet.</p>
    `,
    cam: { target: [ST.lean + 2.4, 2.4, -1.4], az: 30, el: 20, dist: 44 }, lit: 'robot', look: {}, scene: 'lean',
    fig: "Một robot gắp và đặt",
  },
  {
    kicker: "C4.1 · IB Công nghệ thiết kế HL", title: "Thiết kế để sản xuất", sub: "ít chi tiết hơn, lắp ráp dễ hơn",
    body: `
      <p class="lede"><b>Thiết kế để chế tạo</b> (DfM) định hình sản phẩm để dễ và rẻ khi làm; <b>thiết kế để lắp ráp</b> (DfA) để lắp ghép nhanh. Phần lớn chi phí của một sản phẩm được quyết định bởi những lựa chọn ở giai đoạn thiết kế.</p>
      <ul>
        <li><b>Giảm số chi tiết</b>: gộp các chi tiết; ép khuôn các móc cài thay vì thêm vít.</li>
        <li><b>Thiết kế theo quá trình</b>: góc thoát khuôn và độ dày thành đều để ép khuôn; kích thước lỗ chuẩn để khoan; các hình mà quá trình đã chọn có thể làm được.</li>
        <li><b>Thiết kế theo vật liệu</b>: kích thước phôi tiêu chuẩn; ít loại vật liệu khác nhau hơn, điều này cũng giúp tái chế dễ hơn.</li>
        <li><b>Thiết kế để lắp ráp</b>: các chi tiết đối xứng hoặc có then rõ ràng chỉ lắp được theo một cách, các đặc điểm tự định vị, lắp từ một hướng (từ trên xuống).</li>
      </ul>
      <p>Vỏ hộp trong hình (thời gian là ước tính điển hình) có ${D.nBefore} chi tiết mất ${D.tBefore} s để lắp. Được thiết kế lại với các móc cài ép khuôn, nó có ${D.nAfter} chi tiết, mất ${D.tAfter} s. Với ${k(D.units)} sản phẩm mỗi năm, điều đó tiết kiệm</p>
      <div class="eq">${tex(String.raw`\frac{(${D.tBefore} - ${D.tAfter})\ \text{s}\times${k(D.units)}}{3600} = ${k(D.hours)}\ \text{h} \approx \$${k(D.saving)}\ \text{at}\ \$${D.rate}/\text{h}`)}</div>
      <p>Mối ghép bằng móc cài đòi hỏi một khuôn phức tạp hơn, chi trả một lần. Thiết kế để tháo rời cũng đặt ra câu hỏi ngược lại: nó có thể được tháo ra để sửa chữa và tái chế không?</p>
    `,
    cam: { target: [ST.dfm, 1.2, 0], az: 16, el: 18, dist: 50 }, lit: 'after', look: {}, scene: 'dfm',
    fig: "Tám chi tiết được thiết kế lại thành hai",
  },
];

export const PLATES = {
  lathe: { text: "Một máy tiện: mâm cặp kẹp và quay chi tiết.", facts: () => [['speed', `${Tn.n} rpm`], ["tốc độ cắt", `${r0(Tn.v)} m/min`]] },
  bar: { text: `Một thanh nhôm ${Tn.D0} mm.`, facts: s => [['turned', `${r0(100 * M.cutAt(M.U(s, 'wasting')))}% của ${Tn.L} mm`]] },
  tool: { text: "Dao cắt, được chạy dọc theo thanh đang quay.", facts: () => [["chiều sâu cắt", `${(Tn.D0 - Tn.D1) / 2} mm`]] },
  swarf: { text: "Phoi: vật liệu bị cắt đi, dưới dạng mảnh vụn. Phế liệu của cắt gọt.", facts: () => [['removed', `${k(Tn.Vcut)} mm³`], ['share', `${r0(Tn.frac * 100)}%`]] },
  printer: { text: "Một máy in 3D FDM.", facts: () => [['layer', `${P.layer} mm`]] },
  nozzle: { text: "Đầu in vạch ra từng lớp.", facts: s => [['layer', `${r0(P.layers * M.printAt(M.U(s, 'additive')))} of ${P.layers}`]] },
  printed: { text: "Chi tiết, được xây dựng từng lớp một.", facts: s => [['height', `${f(P.h * M.printAt(M.U(s, 'additive')), 1)} mm`], ["thời gian in", `${f(P.time, 1)} h`]] },
  barrel: { text: "Xi lanh gia nhiệt và trục vít: nung chảy và phun.", facts: () => [] },
  mold: { text: "Khuôn thép: hai nửa.", facts: s => [['stage', M.stageAt(M.U(s, 'molding'))]] },
  melt: { text: "Sản phẩm ép: nhựa nóng chảy đông cứng trong lòng khuôn.", facts: () => [['cycle', `${I.cycle} s`], ["chi tiết mỗi giờ", k(I.perHour)]] },
  ejector: { text: "Các chốt đẩy đẩy chi tiết ra.", facts: () => [] },
  former: { text: "Khuôn tạo hình, có các mặt bên nghiêng thoát.", facts: () => [] },
  sheet: { text: "Tấm nhựa nhiệt dẻo: được nung nóng, rồi bị chân không kéo phủ lên khuôn tạo hình.", facts: () => [] },
  heater: { text: "Bộ phận gia nhiệt.", facts: () => [] },
  extrusion: { text: "Một thanh định hình chữ U được đùn: một tiết diện suốt chiều dài.", facts: () => [['speed', `${M.EXT.speed} m/min`], ["một giờ", `${M.EXT.perHour} m`]] },
  rivet: { text: "Một đinh tán: mối ghép vĩnh viễn.", facts: () => [] },
  bolt: { text: "Đai ốc và bu lông: mối ghép tạm thời.", facts: () => [] },
  glue: { text: "Một mối ghép chồng được dán, chịu cắt.", facts: () => [['area', `${f(G.A, 1)} mm²`], ['strength', `${k(G.F)} N`]] },
  stock: { text: "Phôi, được kẹp chặt vào bàn máy.", facts: () => [] },
  groove: { text: "Rãnh cắt, được cắt sâu dần qua từng lượt.", facts: s => [['pass', `${Math.min(Math.floor(M.U(s, 'cnc') / 0.9 * C.passes), C.passes - 1) + 1} of ${C.passes}`], ['time', `${f(C.time, 1)} min`]] },
  spindle: { text: "Trục chính và dao cắt, được di chuyển bằng mã G.", facts: () => [['feed', `${C.feed} mm/min`]] },
  ...Object.fromEntries(M.SCALES.map(([n, d, e]) => [`s_${n}`, { text: `Sản xuất ${cap(n)}: ${d}.`, facts: () => [['examples', e]] }])),
  c_fdm: { text: "In 3D: chi phí cố định thấp, chi phí mỗi chi tiết cao.", facts: s => { const n = M.nAt(M.U(s, 'breakeven')); return [['parts', k(n)], ['each', `$${f(M.perUnit(Co.fdm, n), 2)}`]]; } },
  c_inj: { text: "Ép phun: chi phí cố định cao, chi phí mỗi chi tiết thấp.", facts: s => { const n = M.nAt(M.U(s, 'breakeven')); return [['parts', k(n)], ['each', `$${f(M.perUnit(Co.inj, n), 2)}`]]; } },
  beven: { text: "Hòa vốn: cả hai có cùng chi phí mỗi chi tiết.", facts: () => [['parts', k(Co.n)], ['each', `$${f(Co.c, 2)}`]] },
  volume: { text: "Sản lượng đang xét.", facts: s => [['parts', k(M.nAt(M.U(s, 'breakeven')))]] },
  robot: { text: "Một cánh tay robot công nghiệp.", facts: () => [['takt', `${r0(Tk.t)} s`]] },
  conveyor: { text: "Một băng chuyền giao chi tiết đúng lúc.", facts: () => [] },
  pallet: { text: "Pallet mà robot xếp hàng lên.", facts: () => [] },
  before: { text: "Vỏ bao gốc.", facts: () => D.before.map(([n, c, s]) => [`${c} × ${n}`, `${c * s} s`]) },
  after: { text: "Được thiết kế lại để lắp ráp: các móc cài được ép khuôn vào đế.", facts: () => [...D.after.map(([n, c, s]) => [`${c} × ${n}`, `${c * s} s`]), ["tiết kiệm mỗi năm", `${k(D.hours)} h`]] },
};
