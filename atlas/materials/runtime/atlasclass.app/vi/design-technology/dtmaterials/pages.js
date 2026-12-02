// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, D = M.DENS, R = M.ROD, C = M.CONC, S = M.STIFF, P = M.PAN, W = M.WIRE;
const cap = s => s[0].toUpperCase() + s.slice(1);
const [ST_T, AL_T, CF_T] = M.TUBES;
const strain = E => f(M.SIG / E, 2);

export const PAGES = [
  {
    kicker: "Chương 3", title: "Chất liệu", sub: "tính chất, nhóm và cách lựa chọn",
    body: `
      <p class="lede">Mỗi sản phẩm là một lựa chọn vật liệu. Một khung xe đạp, một chiếc cốc, một ốp điện thoại và một chiếc áo sơ mi đều dùng một vật liệu được chọn theo việc nó phải làm, giá của nó và điều xảy ra với nó sau đó.</p>
      <p>Các nhà thiết kế xếp vật liệu thành một số ít <b>nhóm</b>: kim loại, polymer, gốm, vật liệu composite, gỗ, vải sợi và vật liệu thông minh. Trong mỗi nhóm, các thành viên có chung cấu trúc, nên có chung một họ tính chất.</p>
      <p>Chương này đo các tính chất đó như một phòng thí nghiệm vật liệu: <b>khối lượng riêng</b>, <b>độ bền</b>, <b>độ cứng vững</b> (stiffness), <b>độ dai</b>, <b>độ cứng bề mặt</b> (hardness) và <b>độ dẫn</b>, mỗi tính chất kèm một ví dụ có lời giải. Sau đó nó dùng chúng để <b>chọn</b> vật liệu cho một sản phẩm, với một biểu đồ tính chất đặt mọi nhóm lên một trang, và cân nhắc kết quả so với chi phí, khả năng sẵn có và tính bền vững.</p>
    `,
    cam: { target: [ST.classes, 1.4, 0], az: 0, el: 20, dist: 66 }, lit: 'classmark', look: {}, scene: 'classes',
    fig: "Bảy nhóm vật liệu",
  },
  {
    kicker: "A3.1 · IB Công nghệ thiết kế", title: "Các nhóm vật liệu", sub: "kim loại, polymer, gốm, composite, gỗ, vải sợi",
    body: `
      ${tbl(['class', 'examples', "các tính chất điển hình"], [
        ["<b>kim loại</b>", "kim loại đen: thép non, thép không gỉ, gang; kim loại màu: nhôm, đồng, titan; các hợp kim như đồng thau", "bền, cứng vững, dai, dẻo; dẫn nhiệt và dẫn điện"],
        ["<b>polymer</b>", "nhựa nhiệt dẻo: PP, PET, ABS, PLA, acrylic; nhựa nhiệt rắn: epoxy, melamine, nhựa polyester", "nhẹ, rẻ để ép khuôn, cách điện; độ cứng vững thấp"],
        ["<b>gốm</b>", "đồ gốm, thủy tinh, alumina, bê tông", "cứng, cứng vững, chịu nhiệt; giòn; yếu khi chịu kéo"],
        ["<b>composite</b>", "CFRP, GFRP, bê tông cốt thép, ván ép", "được thiết kế riêng: các sợi bền chịu tải, nền giữ chúng lại"],
        ["<b>gỗ</b>", "gỗ cứng (sồi, dẻ gai), gỗ mềm (thông), ván nhân tạo (MDF, ván ép)", "nhẹ, tái tạo được; tính chất phụ thuộc vào thớ gỗ"],
        ["<b>vải sợi</b>", "sợi tự nhiên (bông, len, tơ tằm) và sợi tổng hợp (polyester, nylon)", "mềm dẻo, nhẹ; được dệt thoi hoặc dệt kim thành tấm"],
      ])}
      <p>Hình nung nóng hai polymer. Một <b>nhựa nhiệt dẻo</b> gồm các chuỗi dài chỉ được giữ với nhau bằng các lực yếu. Khi được làm ấm từ ${M.TEMP.room} °C lên gần ${M.TEMP.hot} °C, các chuỗi trượt qua nhau, nhựa mềm đi, và nó có thể được ép khuôn lại nhiều lần, nên có thể tái chế. Một <b>nhựa nhiệt rắn</b> đông cứng khi các chuỗi của nó được nối bằng các liên kết ngang bền; nhiệt không thể phá chúng, nên nó vẫn cứng (cho đến khi cháy than) và không thể nung chảy lại. Đó là lí do tay cầm ấm đun nước và phụ kiện điện được làm bằng nhựa nhiệt rắn.</p>
    `,
    cam: { target: [ST.plastics, 3, 0], az: 0, el: 12, dist: 58 }, lit: 'xlinks', look: {}, scene: 'plastics',
    fig: "Một nhựa nhiệt dẻo và một nhựa nhiệt rắn, được nung nóng",
  },
  {
    kicker: "A3.1 · IB Công nghệ thiết kế", title: "Vật liệu thông minh", sub: "những tính chất đáp ứng với một kích thích",
    body: `
      <p class="lede">Một <b>vật liệu thông minh</b> thay đổi một tính chất của nó khi môi trường xung quanh thay đổi, chẳng hạn nhiệt độ, ánh sáng, ứng suất hay điện trường, và trở lại như cũ khi kích thích mất đi.</p>
      ${tbl(['material', 'stimulus', 'response', "được dùng trong"], [
        ["<b>hợp kim nhớ hình</b> (nitinol)", 'temperature', "trở về hình dạng đã được ghi nhớ", "gọng kính, bộ chấp hành, stent"],
        ["<b>chất màu đổi màu theo nhiệt</b>", 'temperature', "changes color", "ấm đun nước, thìa cho em bé, cốc"],
        ["<b>đổi màu theo ánh sáng</b>", "tia UV", 'darkens', "tròng kính đổi màu dưới ánh nắng"],
        ["<b>áp điện</b>", 'stress', "tạo ra điện áp (và biến dạng dưới điện áp)", "bật lửa gas, cảm biến, còi"],
        ["<b>chất lỏng điện lưu biến và từ lưu biến</b>", "điện trường hoặc từ trường", "đặc lại gần như thành chất rắn", "bộ giảm chấn trong hệ thống treo ô tô"],
        ["<b>QTC</b> (composite xuyên hầm lượng tử)", 'pressure', "chất cách điện trở thành chất dẫn điện", "công tắc cảm ứng"],
      ])}
      <p>Trong hình, một lò xo nitinol bị ép bẹp khi lạnh và vẫn bẹp khi bỏ tải. Khi được nung quá nhiệt độ <b>kết thúc austenite</b> của nó, ở đây khoảng ${M.SMA.af} °C, cấu trúc tinh thể của nó đổi lại và nó bật về chiều dài đã được huấn luyện, với một lực thật sự: đủ để chạy một cơ cấu chấp hành nhỏ mà không cần động cơ. Viên gạch đổi màu theo nhiệt bên cạnh đổi màu trong cùng lần làm ấm đó.</p>
    `,
    cam: { target: [ST.sma, 2, 0], az: 18, el: 14, dist: 42 }, lit: 'spring', look: {}, scene: 'sma',
    fig: "Một lò xo nhớ hình và một viên gạch đổi màu theo nhiệt",
  },
  {
    kicker: "A3.1 · IB Công nghệ thiết kế", title: "Khối lượng riêng và độ bền", sub: "khối lượng trên mỗi thể tích; ứng suất mà một vật liệu có thể chịu",
    body: `
      <p class="lede"><b>Khối lượng riêng</b> là khối lượng trên một đơn vị thể tích. Một khối nhôm ${D.a} × ${D.b} × ${D.c} mm có khối lượng ${D.m} g:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{m}{V} = \frac{${D.m}\ \text{g}}{${D.V}\ \text{cm}^3} = ${f(D.rho, 1)}\ \text{g/cm}^3`)}</div>
      <p><b>Ứng suất</b> là lực tác dụng lên mỗi đơn vị tiết diện, σ = <i>F</i>/<i>A</i>, tính bằng N/mm² (= MPa). Một thanh nhôm ${R.d} mm bị kéo bằng ${R.F} N:</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{F}{A} = \frac{${R.F}\ \text{N}}{\pi (${R.d}\ \text{mm})^2/4} = \frac{${R.F}}{${f(R.A, 1)}} = ${f(R.sigma, 1)}\ \text{MPa}`)}</div>
      <p><b>Độ bền</b> của một vật liệu là ứng suất nó chịu được trước khi hỏng, và nó có thể phụ thuộc vào hướng của tải. <b>Độ bền kéo</b> chống lại việc bị kéo; <b>độ bền nén</b> chống lại việc bị ép bẹp. Bê tông là ví dụ kinh điển: nó vỡ vụn ở khoảng ${C.comp} MPa nhưng nứt ở khoảng ${C.tens} MPa khi chịu kéo. Trong hình, cả hai mẫu ${C.d} mm đều có cùng tiết diện ${r0(C.A)} mm²; thanh chịu kéo nứt ở ${f(C.Ft, 1)} kN, trong khi trụ chịu được gấp mười lần, ${f(C.Fc, 1)} kN, trước khi vỡ. Vì vậy dầm bê tông được gia cố bằng các thanh thép ở nơi chúng bị kéo.</p>
    `,
    cam: { target: [ST.strength - 2, 2.4, 0], az: 12, el: 14, dist: 60 }, lit: 'tensbar', look: {}, scene: 'strength',
    fig: "Bê tông khi chịu nén và khi chịu kéo",
  },
  {
    kicker: "A3.1 · IB Công nghệ thiết kế", title: "Độ cứng", sub: "Mô đun Young, E = σ/ε",
    body: `
      <p class="lede"><b>Độ cứng vững</b> (stiffness) là sức chống lại việc bị uốn hay giãn dưới tải. Nó được đo bằng <b>mô đun Young</b> <i>E</i>, tỉ số giữa ứng suất và <b>biến dạng tương đối</b> khi vật liệu vẫn còn đàn hồi (bật lại khi bỏ tải).</p>
      <p>Biến dạng tương đối là phần thay đổi chiều dài, ε = Δ<i>L</i>/<i>L</i>, không có đơn vị. Một thanh giằng thép dài ${S.L} mm giãn ra ${S.dL} mm dưới ứng suất ${S.sigma} MPa:</p>
      <div class="eq">${tex(String.raw`\varepsilon = \frac{\Delta L}{L} = \frac{${S.dL}}{${S.L}} = ${S.eps}, \qquad E = \frac{\sigma}{\varepsilon} = \frac{${S.sigma}\ \text{MPa}}{${S.eps}} = ${r0(S.E * 1000)}\ \text{MPa} = ${S.E}\ \text{GPa}`)}</div>
      ${tbl(['material', "<i>E</i> (GPa)"], M.MODS.map(([n, e]) => [n, `${e}`]))}
      <p>Trong hình, ba thanh chịu cùng một ứng suất, tăng đến ${M.SIG} MPa. Trên đồ thị σ theo ε, mỗi vật liệu là một đường thẳng có độ dốc là <i>E</i>: càng dốc, càng cứng vững. Ở ${M.SIG} MPa, thép đã biến dạng ${strain(200)} × 10⁻³, CFRP ${strain(110)} × 10⁻³ và nhôm ${strain(70)} × 10⁻³, gần gấp ba lần thép. (Độ giãn của các thanh được vẽ phóng đại.) <b>Tính đàn hồi</b> là khả năng bật lại này; vượt quá giới hạn đàn hồi, vật liệu biến dạng <b>dẻo</b>, vĩnh viễn.</p>
    `,
    cam: { target: [ST.stiff - 0.8, 2.4, 0], az: 0, el: 8, dist: 58 }, lit: 'e_steel', look: {}, scene: 'stiff',
    fig: "Ba vật liệu dưới cùng một ứng suất",
  },
  {
    kicker: "A3.1 · IB Công nghệ thiết kế", title: "Độ dai, độ dẻo và độ cứng bề mặt", sub: "vật liệu hỏng như thế nào",
    body: `
      <p class="lede"><b>Độ dai</b> là năng lượng mà một vật liệu hấp thụ trước khi gãy: diện tích dưới đường cong ứng suất–biến dạng của nó. Một vật liệu dai chống lại vết nứt và va đập; một vật liệu <b>giòn</b> thì gãy mà ít báo trước.</p>
      <p>Hình vẽ hai đường cong (giá trị minh họa). Một kim loại <b>dẻo</b> chảy ở ${M.DUCT.sy} MPa, hóa bền khi biến dạng đến ${M.DUCT.su} MPa và giãn đến ${M.PCT_EL}% trước khi đứt; <b>tính dẻo</b> (ductility) là khả năng được kéo dài ra (chẳng hạn thành dây) mà không đứt, và được nêu bằng phần trăm độ giãn dài. Một vật liệu gốm vỡ ở ${M.BRIT.sf} MPa sau một biến dạng chỉ ${f(M.BRIT.ef * 1000, 2)} × 10⁻³. Gốm gần như bền ngang kim loại, nhưng các diện tích dưới đường cong là</p>
      <div class="eq">${tex(String.raw`\text{ductile: } \approx ${r0(M.TOUGH_D)}\ \text{MJ/m}^3, \qquad \text{brittle: } \tfrac12 (${M.BRIT.sf})(${f(M.BRIT.ef, 5)}) = ${f(M.TOUGH_B, 2)}\ \text{MJ/m}^3`)}</div>
      <p>nên kim loại dai hơn khoảng ${r0(M.TOUGH_D / M.TOUGH_B)} lần. <b>Tính dễ dát</b> (malleability) là khả năng tương ứng được đập hoặc cán thành hình khi chịu nén.</p>
      <p><b>Độ cứng bề mặt</b> (hardness) là sức chống lại việc bị trầy xước, mài mòn và lõm. Nó được thử bằng cách ấn một đầu đo cứng vào dưới một tải định trước và đo vết lõm:</p>
      ${tbl(['test', "đầu ấn; cái được đo"], M.HARD.map(([t, d]) => [`<b>${t}</b>`, d]))}
    `,
    cam: { target: [ST.tough - 2, 2.2, 0], az: 8, el: 10, dist: 58 }, lit: 'toughness', look: {}, scene: 'tough',
    fig: "Độ dai là diện tích; một phép thử độ cứng",
  },
  {
    kicker: "A3.1 · IB Công nghệ thiết kế", title: "Dẫn nhiệt và dẫn điện", sub: "nhiệt và dòng điện đi qua tốt đến mức nào",
    body: `
      <p class="lede"><b>Độ dẫn nhiệt</b> <i>k</i> đo mức độ dễ dàng mà nhiệt chạy qua một vật liệu; <b>điện trở suất</b> ρ đo mức độ nó cản trở một dòng điện (nghịch đảo của nó là độ dẫn điện).</p>
      ${tbl(['material', "<i>k</i> (W/m K)", "điện trở suất (Ω m)"], M.COND.map(([n, k, , rho]) => [n, `${k}`, rho < 1 ? `${f(rho * 1e8, 1)} × 10⁻⁸` : `khoảng 10¹²`]).concat(M.MORE_K.map(([n, k]) => [n, `${k}`, 'insulator'])))}
      <p>Trong hình, bốn thanh dài 200 mm đứng trên một khối nóng. Nhiệt lan đến khoảng 2√(α<i>t</i>) dọc theo mỗi thanh, trong đó α là độ khuếch tán nhiệt. Sau ${M.HEAT_T} s, nó đã lan được ${M.COND.map(([n, , a]) => `${r0(M.front(a, M.HEAT_T) * 1000)} mm dọc theo thanh ${n}`).join(', ')}.</p>
      <p>Nhiệt chạy qua đáy chảo dày ${P.L * 1000} mm, diện tích ${P.A} m², với chênh lệch ${P.dT} °C giữa hai mặt:</p>
      <div class="eq">${tex(String.raw`P = \frac{kA\Delta T}{L} = \frac{${P.k}\times${P.A}\times${P.dT}}{${P.L}} = ${r0(P.P)}\ \text{W}`)}</div>
      <p>và điện trở của ${W.L} m dây đồng có tiết diện ${f(W.A * 1e6, 1)} mm², <i>R</i> = ρ<i>L</i>/<i>A</i>:</p>
      <div class="eq">${tex(String.raw`R = \frac{(1.7\times10^{-8})(${W.L})}{${f(W.A * 1e6, 1)}\times10^{-6}} = ${f(W.R, 3)}\ \Omega`)}</div>
      <p>Vì vậy chảo làm bằng kim loại còn tay cầm bằng polymer hoặc gỗ; dây điện là đồng bọc PVC.</p>
    `,
    cam: { target: [ST.conduct + 1, 1.8, 0], az: 0, el: 22, dist: 52 }, lit: 'fronts', look: {}, scene: 'conduct',
    fig: "Nhiệt lan dọc theo bốn thanh",
  },
  {
    kicker: "B3.1 · IB Công nghệ thiết kế", title: "Biểu đồ tính chất", sub: "mọi vật liệu trên một trang",
    body: `
      <p class="lede">Một <b>biểu đồ Ashby</b> vẽ một tính chất theo một tính chất khác cho mọi vật liệu cùng lúc, trên các thang logarit để cả bọt xốp lẫn thép đều vừa. Mỗi họ vật liệu chiếm một bong bóng, vì mỗi loại có giá trị khác nhau.</p>
      <p>Hình vẽ mô đun Young theo khối lượng riêng. Kim loại ở góc trên bên phải (cứng vững và nặng), polymer ở giữa, chất đàn hồi và bọt xốp ở góc dưới bên trái. Gỗ có hai bong bóng: dọc theo thớ, nó cứng vững hơn mười lần so với theo ngang thớ.</p>
      <p>Trên các thang logarit, một đường có độ dốc 1 nối các vật liệu có cùng <b>độ cứng vững riêng</b> <i>E</i>/ρ. Đường chuẩn màu đỏ quét từ <i>E</i>/ρ = ${M.GUIDE.lo} đến ${M.GUIDE.hi}; mọi bong bóng chuyển sang màu xanh lam phía trên nó thì cứng vững hơn so với khối lượng của nó so với đường đó. Độ cứng vững riêng, ở giữa mỗi bong bóng:</p>
      ${tbl(['material', "<i>E</i>/ρ (GPa trên Mg/m³)"], [0, 1, 2, 4, 6, 9, 11].map(i => [M.ASHBY[i][0], f(M.specific(M.ASHBY[i]), 1)]))}
      <p>Thép, nhôm và titan đều ra gần ${r0(M.specific(M.ASHBY[0]))}: cùng khối lượng thì chúng cứng vững xấp xỉ như nhau khi chịu kéo. CFRP tốt hơn hơn gấp đôi, đó là lí do nó được dùng ở nơi từng gram đều quan trọng. Các biểu đồ về độ bền, giá, năng lượng hàm chứa hay độ dẫn được đọc theo cách tương tự.</p>
    `,
    cam: { target: [ST.ashby, 1, 0], az: 0, el: 4, dist: 46 }, lit: 'guide', look: {}, scene: 'ashby',
    fig: "Mô đun Young so với khối lượng riêng",
  },
  {
    kicker: "B3.1 · IB Công nghệ thiết kế", title: "Lựa chọn một vật liệu", sub: "ống chéo của khung xe đạp",
    body: `
      <p class="lede">Việc chọn vật liệu bắt đầu từ điều chi tiết phải làm. Một ống xe đạp phải <b>cứng vững</b> (không uốn dưới người lái) và <b>nhẹ</b>, và đường kính của nó do thiết kế khung quyết định.</p>
      <p>Với một ống thành mỏng đường kính <i>D</i> và bề dày thành <i>t</i>, độ cứng vững uốn tỉ lệ với <i>E t</i>. Vì vậy để có cùng độ cứng vững, thành phải dày hơn khi <i>E</i> giảm, <i>t</i> ∝ 1/<i>E</i>, và khối lượng, ρπ<i>DtL</i>, tỉ lệ với ρ/<i>E</i>: ống nhẹ nhất là vật liệu có <i>E</i>/ρ cao nhất, đọc thẳng từ biểu đồ.</p>
      <p>Lấy một ống ${M.TUBE.D} mm, ${M.TUBE.L * 1000} mm với thành thép ${M.TUBE.t0} mm làm mốc so sánh:</p>
      ${tbl(['material', "<i>E</i> (GPa)", "độ dày thành (mm)", "khối lượng (g)"], M.TUBES.map(T => [T.n, `${T.E}`, f(T.t, 2), f(T.m * 1000, 0)]))}
      <div class="eq">${tex(String.raw`m_\text{steel} = \rho\pi D t L = ${ST_T.rho}\times\pi\times${M.TUBE.D / 1000}\times${f(ST_T.t / 1000, 3)}\times${M.TUBE.L} = ${f(ST_T.m, 3)}\ \text{kg}`)}</div>
      <p>Ba ống uốn đúng như nhau dưới cùng một tải. Thành nhôm dày ${f(AL_T.t, 2)} mm nhưng khối lượng của nó, ${f(AL_T.m * 1000, 0)} g, gần như bằng của thép, đúng như <i>E</i>/ρ bằng nhau của chúng dự đoán. Ống CFRP nặng ${f(CF_T.m * 1000, 0)} g, nhẹ hơn ${r0(100 * (1 - CF_T.m / ST_T.m))}%. (Trong thực tế, ống nhôm được làm rộng hơn, điều đó có lợi cho chúng.)</p>
    `,
    cam: { target: [ST.tubes - 2.6, 2.4, 0], az: 14, el: 10, dist: 58 }, lit: 'tube_CFRP', look: {}, scene: 'tubes',
    fig: "Ba ống có độ cứng bằng nhau",
  },
  {
    kicker: "B3.1 · IB Công nghệ thiết kế", title: "Chi phí, tính sẵn có và tính bền vững", sub: "phần còn lại của sự lựa chọn",
    body: `
      <p class="lede">Các tính chất thu hẹp lựa chọn; quyết định cuối cùng còn cân nhắc cả <b>chi phí</b>, <b>khả năng sẵn có</b> và <b>tính bền vững</b>.</p>
      <p>Tính theo kilôgam, CFRP có giá gấp khoảng ${CF_T.cost} lần thép và tốn gấp ${r0(CF_T.ee / ST_T.ee)} lần <b>năng lượng hàm chứa</b> (năng lượng dùng để khai thác và chế biến nó). Nhưng một thiết kế dùng các ống, không dùng các kilôgam. Nhân với khối lượng mỗi ống (giá trị điển hình, gần đúng):</p>
      ${tbl(['tube', "khối lượng (g)", "năng lượng tích hợp (MJ)", "giá ($)"], M.TUBES.map(T => [T.n, f(T.m * 1000, 0), f(T.energy, 1), f(T.price, 2)]))}
      <p>Ống CFRP nhẹ giờ tốn ít năng lượng hơn nhôm, dù vẫn nhiều hơn thép, và giá của nó vẫn cao hơn rất nhiều. Một chiếc xe đạp đi phố có thể chọn thép; một chiếc xe đua, CFRP.</p>
      <ul>
        <li><b>Chi phí</b>: nguyên liệu thô, cộng với gia công; một vật liệu rẻ nhưng khó tạo hình có thể rốt cuộc tốn hơn.</li>
        <li><b>Khả năng sẵn có</b>: dạng và kích thước phôi, nguồn cung từ ít quốc gia (một số kim loại là nguyên liệu thô quan trọng), thời gian chờ giao hàng, số lượng đặt tối thiểu.</li>
        <li><b>Tính bền vững</b>: năng lượng và carbon hàm chứa, có tái tạo hoặc tái chế được không (thép và nhôm tái chế tốt; nhựa nhiệt rắn và CFRP hầu như không), độc tính, và vòng đời của sản phẩm.</li>
        <li><b>Thẩm mĩ và văn hóa</b>: nó trông thế nào, cảm giác ra sao và được nhìn nhận thế nào; điều người dùng tin tưởng.</li>
      </ul>
    `,
    cam: { target: [ST.impact, 1.2, 0], az: 0, el: 4, dist: 56 }, lit: 'pertube', look: {}, scene: 'impact',
    fig: "Trên mỗi kilogam và trên mỗi ống",
  },
];

const cls = M.CLASSES.reduce((a, [n, sub, ex]) => ({ ...a, [n === 'smart materials' ? 'smart' : n]: { text: `${cap(n)}: ${sub}.`, facts: () => [['sample', ex]] } }), {});
export const PLATES = {
  ...cls,
  classmark: { text: "Một chiếc vòng chuyển từ nhóm này sang nhóm kế tiếp.", facts: s => [['class', M.CLASSES[M.cycle(s, 'classes', 7).k][0]]] },
  tplastic: { text: "Một nhựa nhiệt dẻo: các chuỗi dài được giữ bằng lực yếu. Khi được nung nóng, chúng trượt qua nhau và mẫu mềm đi rồi võng xuống.", facts: s => [['temperature', `${r0(M.tempAt(M.U(s, 'plastics')))} °C`]] },
  tset: { text: "Một nhựa nhiệt rắn: cũng những chuỗi đó, có liên kết ngang. Khi được nung nóng, chúng hầu như không dịch chuyển.", facts: () => [['remoldable', 'no']] },
  xlinks: { text: "Các liên kết ngang: các liên kết cộng hóa trị bền hình thành khi nhựa đóng rắn. Chúng là lí do nhựa nhiệt rắn không thể nung chảy lại.", facts: () => [] },
  hotplate: { text: "Các tấm gia nhiệt dưới cả hai mẫu.", facts: s => [['temperature', `${r0(M.tempAt(M.U(s, 'plastics')))} °C`], ['range', `${M.TEMP.room}–${M.TEMP.hot} °C`]] },
  spring: { text: "Một lò xo nitinol: bị biến dạng khi lạnh, nó lấy lại hình dạng đã được huấn luyện khi được nung nóng quá nhiệt độ chuyển pha.", facts: s => [['heat', `${r0(100 * M.smaAt(M.U(s, 'sma')).heat)}%`], ['A_f', `${M.SMA.af} °C`]] },
  press: { text: "Một tải trọng ép bẹp lò xo lạnh.", facts: () => [] },
  heater: { text: "Một bộ gia nhiệt dưới lò xo.", facts: () => [] },
  thermo: { text: "Một viên gạch đổi màu theo nhiệt: chất màu của nó đổi màu khi ấm lên.", facts: () => [] },
  compcyl: { text: `Một trụ bê tông, đường kính ${C.d} mm, chịu nén.`, facts: s => [['load', `${r0(C.Fc * M.loadAt(M.U(s, 'strength')))} kN`], ["vỡ vụn tại", `${f(C.Fc, 1)} kN`]] },
  platens: { text: "Các tấm ép thép của máy thử.", facts: () => [] },
  tensbar: { text: `Một thanh bê tông cùng tiết diện chịu kéo. Nó nứt ở một phần mười tải.`, facts: () => [["nứt tại", `${f(C.Ft, 1)} kN`], ["độ bền kéo", `${C.tens} MPa`]] },
  loads: { text: "Các tải: đẩy lên trụ, kéo thanh.", facts: () => [['area', `${r0(C.A)} mm²`]] },
  block: { text: "Một khối nhôm trên một cái cân.", facts: () => [['volume', `${D.V} cm³`], ['mass', `${D.m} g`], ['density', `${f(D.rho, 1)} g/cm³`]] },
  ...Object.fromEntries(M.ELINES.map(([n, E]) => [`e_${n}`, { text: `${cap(n)}: đường ứng suất–biến dạng của nó có độ dốc E = ${E} GPa.`, facts: s => { const sg = M.sweep(M.U(s, 'stiff'), 0, M.SIG); return [['σ', `${r0(sg)} MPa`], ['ε', `${f(sg / E, 2)} × 10⁻³`]]; } }])),
  wall: { text: "Một giá đỡ cứng giữ các đầu trái của các thanh.", facts: () => [] },
  ductile: { text: "Một kim loại dẻo (minh họa): chảy, hóa bền, thắt lại, đứt gãy.", facts: () => [['yield', `${M.DUCT.sy} MPa`], ["độ bền kéo", `${M.DUCT.su} MPa`], ['elongation', `${M.PCT_EL}%`]] },
  toughness: { text: "Diện tích dưới đường cong: năng lượng hấp thụ trên mỗi đơn vị thể tích.", facts: () => [['ductile', `${r0(M.TOUGH_D)} MJ/m³`], ['brittle', `${f(M.TOUGH_B, 2)} MJ/m³`]] },
  brittle: { text: "Một vật liệu gốm giòn: một đường thẳng cho đến khi gãy.", facts: () => [["gãy tại", `${M.BRIT.sf} MPa`], ['strain', `${f(M.BRIT.ef * 1000, 2)} × 10⁻³`]] },
  indenter: { text: "Một phép thử Vickers: một hình chóp kim cương được ấn vào; các đường chéo của vết lõm cho ra độ cứng.", facts: () => [] },
  hot: { text: "Một khối nóng làm nóng một đầu của mỗi thanh.", facts: () => [] },
  fronts: { text: "Nhiệt đã lan được bao xa dọc mỗi thanh, khoảng 2√(αt).", facts: s => { const t = M.HEAT_T * M.smooth(0.02, 0.85, M.U(s, 'conduct')); return M.COND.map(([n, , a]) => [n, `${r0(Math.min(M.front(a, t) * 1000, 200))} mm`]); } },
  ...Object.fromEntries(M.COND.map(([n, k, a, rho], i) => [`bar_${i}`, { text: `Một thanh ${n}, dài 200 mm.`, facts: () => [['k', `${k} W/m K`], ['α', `${f(a * 1e6, 2)} mm²/s`]] }])),
  bubbles: { text: "Mỗi họ vật liệu là một bong bóng cho các khoảng khối lượng riêng và mô đun của nó.", facts: () => [] },
  beats: { text: "Các bong bóng phía trên đường chuẩn: cứng vững hơn so với khối lượng của chúng.", facts: s => { const c = M.guideAt(M.U(s, 'ashby')); return [["vượt qua E/ρ = " + f(c, 0), M.ASHBY.filter(r => M.specific(r) > c).map(r => r[0]).join(', ')]]; } },
  guide: { text: "Đường chuẩn E/ρ = c, độ dốc 1 trên các thang logarit.", facts: s => [['c', f(M.guideAt(M.U(s, 'ashby')), 0)]] },
  supports: { text: "Các gối đỡ dưới hai đầu của mỗi ống.", facts: () => [['span', `${M.TUBE.L * 1000} mm`]] },
  tload: { text: "Cùng một tải ở giữa mỗi ống; mỗi ống uốn một lượng như nhau (vẽ phóng đại).", facts: () => [] },
  ...Object.fromEntries(M.TUBES.map(T => [`tube_${T.n}`, { text: `Một ống ${T.n}, đường kính ${M.TUBE.D} mm.`, facts: () => [['E', `${T.E} GPa`], ['wall', `${f(T.t, 2)} mm`], ['mass', `${f(T.m * 1000, 0)} g`]] }])),
  massbars: { text: "Khối lượng của mỗi ống.", facts: () => M.TUBES.map(T => [T.n, `${f(T.m * 1000, 0)} g`]) },
  perkg: { text: "Năng lượng hàm chứa và giá mỗi kilôgam (giá trị điển hình, gần đúng).", facts: () => M.TUBES.map(T => [T.n, `${T.ee} MJ/kg, $${f(T.cost, 1)}/kg`]) },
  pertube: { text: "Mỗi ống: mỗi kilôgam nhân với khối lượng của ống.", facts: () => M.TUBES.map(T => [T.n, `${f(T.energy, 1)} MJ, $${f(T.price, 2)}`]) },
};
