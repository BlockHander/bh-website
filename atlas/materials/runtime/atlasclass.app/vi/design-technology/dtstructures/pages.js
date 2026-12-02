// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, S = M.SHELF, R = M.ROD, Fo = M.FOS, Tr = M.TRUSS, St = M.STOOL, B = M.BEAM;
const cap = s => s[0].toUpperCase() + s.slice(1);
const [FLAT, EDGE, IB] = M.SECTIONS;
const thDeg = Tr.th * 180 / Math.PI;

export const PAGES = [
  {
    kicker: "Chương 5", title: "Kết cấu", sub: "cách sản phẩm chịu tải",
    body: `
      <p class="lede">Một cái kệ, một cái ghế, một khung xe đạp và một cái chai đều là các kết cấu: chúng truyền tải xuống đất mà không gãy hay uốn quá mức.</p>
      <p>Chương này theo dõi một tải đi qua một kết cấu. Nó phân <b>tải</b> thành tĩnh và động, tải thường trực và tải tạm thời, và gọi tên năm loại <b>lực</b> mà chúng tạo ra bên trong các thanh. Nó đo xem các lực đó làm gì bằng <b>ứng suất</b>, <b>biến dạng</b> và <b>mô đun Young</b>, và đưa vào một <b>hệ số an toàn</b>.</p>
      <p>Rồi nó xét đến hình dạng: kết cấu <b>khung</b>, kết cấu <b>vỏ</b> và kết cấu <b>khối</b>, vì sao <b>tam giác</b> làm khung cứng, cách tìm các lực trong một <b>giàn</b> đơn giản, vì sao một dầm <b>tiết diện chữ I</b> cứng hơn một tấm ván cùng trọng lượng, và nhà thiết kế chọn kết cấu cho một sản phẩm như thế nào.</p>
    `,
    cam: { target: [ST.loads, 3, 0], az: 16, el: 16, dist: 46 }, lit: 'books', look: {}, scene: 'loads',
    fig: "Một cái kệ chịu tải",
  },
  {
    kicker: "A3.2 · IB Công nghệ thiết kế HL", title: "Tải trọng", sub: "tĩnh và động, tĩnh tải và hoạt tải",
    body: `
      <p class="lede">Một <b>tải</b> là một lực mà một kết cấu phải chịu. Tải được phân loại theo hai cách: theo việc nó có thay đổi không, và theo nơi nó đến.</p>
      ${tbl(['load', "nó là gì", "trên chiếc kệ này"], [
        ["<b>tĩnh</b>", "ổn định, hoặc thay đổi chậm đến mức có thể coi là ổn định", "tấm ván, những cuốn sách đặt trên đó"],
        ["<b>động</b>", "thay đổi nhanh: va đập, rung động, các cơn gió giật, tải di động", "một cái hộp thả xuống nó"],
        ["<b>thường trực</b>", "trọng lượng của chính kết cấu và mọi thứ gắn cố định vào nó: luôn có mặt", `tấm ván, ${S.m} kg`],
        ["<b>tạm thời</b>", "các tải đến rồi đi: con người, đồ chứa bên trong, tuyết, xe cộ", `sách, ${S.books} kg`],
      ])}
      <p>Cái kệ dài ${S.L} m nặng ${S.m} kg, một tải thường trực ${S.m} × ${M.G} = ${f(S.Wd, 1)} N. ${S.books} kg sách thêm một tải tạm thời ${f(S.Wl, 1)} N. Với sách ở giữa, mỗi giá đỡ đẩy lên bằng một nửa tổng:</p>
      <div class="eq">${tex(String.raw`R = \frac{W_\text{dead} + W_\text{live}}{2} = \frac{${f(S.Wd, 1)} + ${f(S.Wl, 1)}}{2} = ${f(S.R, 1)}\ \text{N}`)}</div>
      <p>Một tải đặt vào đột ngột là tải động: một chiếc hộp ${S.box} kg (${f(S.Wb, 1)} N) buông ra đúng lúc chạm vào kệ làm kệ uốn lúc đầu <b>gấp đôi</b> so với cùng chiếc hộp được hạ xuống nhẹ nhàng, như thể nó nặng ${f(S.peak, 1)} N, trước khi dao động tắt dần về giá trị tĩnh. Thả từ độ cao thì còn va mạnh hơn. Vì vậy các nhà thiết kế nhân tải tạm thời với một hệ số động.</p>
    `,
    cam: { target: [ST.loads, 3.2, 0], az: 0, el: 10, dist: 40 }, lit: 'dropbox', look: {}, scene: 'loads',
    fig: "Tĩnh tải, hoạt tải và tải động trên một cái kệ",
  },
  {
    kicker: "A3.2 · IB Công nghệ thiết kế HL", title: "Các lực trong các bộ phận", sub: "kéo, nén, cắt, xoắn, uốn",
    body: `
      <p class="lede">Bên trong một kết cấu, các tải tạo ra nội lực trong mỗi <b>thanh</b>. Có năm loại.</p>
      ${tbl(['force', "tác dụng", 'examples'], M.FORCES.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>Các thanh thường được gọi tên theo lực mà chúng chịu: một <b>thanh giằng</b> (tie) chịu kéo, một <b>thanh chống</b> (strut) chịu nén. Thanh giằng có thể mảnh, thậm chí là dây cáp, vì một thanh bị kéo không thể oằn; thanh chống phải đậm hoặc được giằng, vì một thanh mảnh chịu nén sẽ cong sang bên và <b>oằn</b> rất lâu trước khi bản thân vật liệu bị nghiền nát.</p>
      <p><b>Uốn</b> kết hợp hai loại đầu. Trong dầm ở hình, mặt trên ngắn lại chịu nén và mặt dưới giãn ra chịu kéo; ở giữa hai mặt, dọc theo <b>trục trung hòa</b>, không có loại nào. Đó là lí do vật liệu ở xa trục trung hòa làm phần lớn công việc, một sự thật mà tiết diện chữ I sẽ dùng ở phần sau của chương.</p>
    `,
    cam: { target: [ST.forces, 2.8, 0], az: 6, el: 10, dist: 52 }, lit: 'bending', look: {}, scene: 'forces',
    fig: "Năm loại lực",
  },
  {
    kicker: "A3.2 · IB Công nghệ thiết kế HL", title: "Ứng suất, biến dạng và độ cứng", sub: "σ = F/A, ε = ΔL/L, E = σ/ε",
    body: `
      <p class="lede">Hai thanh cùng vật liệu, một dày và một mỏng, chịu cùng một tải rất khác nhau. <b>Ứng suất</b> loại bỏ yếu tố kích thước: nó là lực trên mỗi milimét vuông tiết diện.</p>
      <p>Một thanh treo nhôm ${R.d} mm, dài ${R.L / 1000} m, chịu ${R.F} N:</p>
      <div class="eq">${tex(String.raw`A = \frac{\pi d^2}{4} = \frac{\pi (${R.d})^2}{4} = ${f(R.A, 1)}\ \text{mm}^2, \qquad \sigma = \frac{F}{A} = \frac{${R.F}}{${f(R.A, 1)}} = ${f(R.sigma, 1)}\ \text{MPa}`)}</div>
      <p><b>Biến dạng tương đối</b> (strain) là độ giãn tính như một phần của chiều dài, ε = Δ<i>L</i>/<i>L</i>. Khi vật liệu còn đàn hồi, ứng suất và biến dạng tỉ lệ với nhau, và tỉ số của chúng là <b>mô đun Young</b> <i>E</i>, độ cứng vững của vật liệu. Với nhôm, <i>E</i> ≈ ${R.E} GPa = ${R.E * 1000} MPa:</p>
      <div class="eq">${tex(String.raw`\varepsilon = \frac{\sigma}{E} = \frac{${f(R.sigma, 1)}}{${R.E * 1000}} = ${f(R.eps * 1000, 3)}\times10^{-3}, \qquad \Delta L = \varepsilon L = ${f(R.eps * 1000, 3)}\times10^{-3}\times${R.L} = ${f(R.dL, 2)}\ \text{mm}`)}</div>
      <p>Trên đồ thị, thanh leo lên một đường thẳng có độ dốc <i>E</i>. <b>Giới hạn chảy</b> của nó, khoảng ${R.sy} MPa, là nơi đường kết thúc: chịu tải vượt quá mức đó, thanh sẽ vẫn bị giãn khi bỏ tải.</p>
    `,
    cam: { target: [ST.stress - 1.4, 4.2, 0], az: 0, el: 6, dist: 44 }, lit: 'rod', look: {}, scene: 'stress',
    fig: "Một thanh treo và đường ứng suất–biến dạng của nó",
  },
  {
    kicker: "A3.2 · IB Công nghệ thiết kế HL", title: "Hệ số an toàn", sub: "thiết kế thấp hơn nhiều so với ngưỡng hỏng",
    body: `
      <p class="lede">Tải thực lớn hơn dự kiến, vật liệu có khuyết tật, và các phép tính đơn giản hóa. Vì vậy một kết cấu được thiết kế để chỉ hỏng ở nhiều lần tải làm việc của nó. Tỉ số này là <b>hệ số an toàn</b>:</p>
      <div class="eq">${tex(String.raw`\text{FoS} = \frac{\text{failure stress}}{\text{working stress}} = \frac{\text{failure load}}{\text{working load}}`)}</div>
      <p>Với thanh treo ${R.d} mm, FoS = ${R.sy} ÷ ${f(R.sigma, 1)} = <b>${f(Fo.now, 2)}</b>. Nếu bản yêu cầu đòi hệ số ${Fo.need}, ứng suất làm việc tối đa chỉ được là ${R.sy} ÷ ${Fo.need} = ${f(R.sy / Fo.need, 1)} MPa, nên thanh cần</p>
      <div class="eq">${tex(String.raw`A \ge \frac{F \times \text{FoS}}{\sigma_y} = \frac{${R.F}\times${Fo.need}}{${R.sy}} = ${f(Fo.Areq, 1)}\ \text{mm}^2 \;\Rightarrow\; d \ge ${f(Fo.dreq, 2)}\ \text{mm}`)}</div>
      <p>Cỡ phôi tiêu chuẩn kế tiếp là ${Fo.d2} mm: ứng suất ${f(Fo.s2, 1)} MPa, FoS ${f(Fo.fos2, 2)}.</p>
      ${tbl(['use', "hệ số an toàn điển hình"], M.FOS_TYPICAL)}
      <p>Hệ số cao hơn tốn vật liệu, khối lượng và tiền; hệ số thấp hơn cần dữ liệu, thử nghiệm và kiểm soát chất lượng tốt hơn. Máy bay có thể dùng hệ số thấp vì tải và vật liệu của chúng được biết chặt chẽ và được kiểm tra.</p>
    `,
    cam: { target: [ST.fos - 1, 3.6, 0], az: 0, el: 6, dist: 40 }, lit: 'margin', look: {}, scene: 'fos',
    fig: "Ứng suất làm việc so với giới hạn chảy",
  },
  {
    kicker: "B3.2 · IB Công nghệ thiết kế HL", title: "Khung, vỏ và khối", sub: "ba cách để chịu tải",
    body: `
      <p class="lede">Các kết cấu, tự nhiên và nhân tạo, chịu tải theo một trong ba cách, và nhiều sản phẩm kết hợp chúng.</p>
      ${tbl(['structure', "nó chịu tải như thế nào", 'examples'], M.KINDS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <ul>
        <li><b>Khung</b> dùng ít vật liệu: tải chạy dọc các thanh mảnh đến các mối nối. Chúng nhẹ và dễ làm từ ống, thanh và biên dạng có sẵn, nhưng mọi mối nối đều phải được thiết kế.</li>
        <li><b>Vỏ</b> mỏng và cong; độ cong trải tải ra khắp lớp vỏ, nên một tấm mỏng trở nên cứng. Chúng phù hợp với các sản phẩm ép khuôn và dập (chai, mũ bảo hiểm, thân xe hơi) nhưng yếu trước tải tập trung ở một điểm nhọn và có thể oằn hoặc móp.</li>
        <li>Kết cấu <b>khối</b> dựa vào trọng lượng của chính nó để chống lật và trượt. Chúng đơn giản và bền nhưng nặng, và dùng nhiều vật liệu.</li>
      </ul>
      <p>Một chiếc ô tô kết hợp một thân vỏ với một khung gồm các thanh dọc và cột; một chân đế màn hình là một đế khối dưới một cánh tay khung.</p>
    `,
    cam: { target: [ST.kinds, 2.4, 0], az: 10, el: 16, dist: 56 }, lit: 'frame', look: {}, scene: 'kinds',
    fig: "Một khung, một vỏ và một khối",
  },
  {
    kicker: "A3.2 · IB Công nghệ thiết kế HL", title: "Tam giác hóa", sub: "vì sao các khung được làm từ những hình tam giác",
    body: `
      <p class="lede">Một hình chữ nhật gồm các thanh nối bằng chốt không phải là một kết cấu mà là một <b>cơ cấu</b>: bị đẩy ngang, nó nghiêng thành một hình bình hành (nó bị <b>xô lệch</b>), vì các góc của nó có thể thay đổi trong khi mọi thanh giữ nguyên chiều dài.</p>
      <p>Một <b>tam giác</b> không thể làm vậy. Ba cạnh có độ dài cố định xác định cả ba góc, nên một tam giác gồm các thanh nối chốt là cứng. Thêm một thanh giằng <b>chéo</b> biến hình vuông thành hai tam giác, và tải ngang bây giờ được truyền dọc theo đường chéo như một lực đẩy hoặc kéo thay vì làm uốn các mối nối.</p>
      <p>Trong hình, cả hai khung chịu cùng một tải ngang. Hình vuông nghiêng đến ${M.RACK}°; khung có giằng không dịch chuyển.</p>
      <p>Tam giác hóa có ở khắp nơi: hình thoi của khung xe đạp (hai tam giác), giằng chéo của một giá kệ hay một giàn giáo, thanh giằng cổng, vì kèo mái, giàn của một cần cẩu. Một mối nối cứng (hàn hoặc dán) cũng có thể ngăn xô lệch, nhưng khi đó nó phải chống uốn, nên cần nhiều vật liệu hơn một thanh giằng.</p>
    `,
    cam: { target: [ST.triang + 0.6, 2.8, 0], az: 0, el: 8, dist: 40 }, lit: 'diagonal', look: {}, scene: 'triang',
    fig: "Một hình vuông bị xô lệch và một hình có giằng thì không",
  },
  {
    kicker: "A3.2 · IB Công nghệ thiết kế HL", title: "Một giàn đơn giản", sub: "tìm các lực trong các thanh của nó",
    body: `
      <p class="lede">Một <b>giàn</b> (truss) là một khung được tam giác hóa mà các thanh của nó chỉ chịu kéo hoặc nén. Các lực trong một giàn đơn giản suy ra từ sự cân bằng lực tại mỗi nút.</p>
      <p>Hai thanh xiên dài ${f(Tr.raft, 1)} m gặp nhau ở độ cao ${Tr.h} m trên một thanh giằng dài ${Tr.L} m, nên mỗi thanh xiên nghiêng lên một góc θ với tan θ = ${Tr.h} ÷ ${Tr.L / 2} (θ = ${f(thDeg, 1)}°, sin θ = ${f(Math.sin(Tr.th), 2)}, cos θ = ${f(Math.cos(Tr.th), 2)}). Một tải <i>P</i> = ${Tr.P} kN treo ở đỉnh.</p>
      <p>Do đối xứng, mỗi gối đỡ đẩy lên với <i>P</i>/2 = ${f(Tr.R, 1)} kN. Tại một nút gối, thành phần thẳng đứng của thanh xiên phải cân bằng phản lực đó:</p>
      <div class="eq">${tex(String.raw`F_\text{rafter}\sin\theta = \frac{P}{2} \;\Rightarrow\; F_\text{rafter} = \frac{${f(Tr.R, 1)}}{${f(Math.sin(Tr.th), 2)}} = ${f(Tr.Fr, 1)}\ \text{kN (compression)}`)}</div>
      <p>và thành phần nằm ngang của nó được cân bằng bởi thanh giằng:</p>
      <div class="eq">${tex(String.raw`F_\text{tie} = F_\text{rafter}\cos\theta = ${f(Tr.Fr, 1)}\times${f(Math.cos(Tr.th), 2)} = ${f(Tr.Ft, 1)}\ \text{kN (tension)}`)}</div>
      <p>Các thanh xiên đẩy lên các nút (mũi tên hướng về chúng); thanh giằng kéo (mũi tên hướng ra xa). Mỗi lực trong thanh lớn hơn phần của tải, ở đây gấp ${f(Tr.Fr / Tr.R, 2)} lần: mái càng thoải thì sin θ càng nhỏ và các lực càng lớn. Thanh giằng có thể là một thanh thép; các thanh xiên, chịu nén, phải chống oằn và được làm dày hơn.</p>
    `,
    cam: { target: [ST.truss, 3, 0], az: 0, el: 6, dist: 34 }, lit: 'rafters', look: {}, scene: 'truss',
    fig: "Một giàn hai xà chịu tải",
  },
  {
    kicker: "B3.2 · IB Công nghệ thiết kế HL", title: "Dầm và tiết diện chữ I", sub: "cùng một vật liệu, được tạo hình để cứng hơn",
    body: `
      <p class="lede">Một dầm chịu tải qua một khoảng hở bằng cách uốn. Nó uốn bao nhiêu phụ thuộc vào vật liệu (<i>E</i>), nhịp của nó và <b>hình dạng tiết diện</b>, được đo bằng <b>mômen quán tính của tiết diện</b> <i>I</i>.</p>
      <p><i>I</i> tăng theo bình phương khoảng cách của mỗi phần vật liệu đến trục trung hòa. Vật liệu gần mặt trên và mặt dưới, nơi ứng suất uốn lớn nhất, đóng góp nhiều nhất; vật liệu gần giữa hầu như không giúp gì. Với một hình chữ nhật rộng <i>b</i> và sâu <i>h</i>, <i>I</i> = <i>bh</i>³/12, nên tăng gấp đôi chiều sâu làm dầm cứng hơn tám lần.</p>
      <p>Hình uốn ba dầm nhôm, mỗi dầm có cùng ${FLAT.area} mm² tiết diện (nên cùng khối lượng), trên nhịp ${B.L} mm dưới ${B.F} N:</p>
      ${tbl(['section', "<i>I</i> (mm⁴)", "cứng hơn dạng phẳng", "độ võng (mm)"], M.SECTIONS.map(s => [s.n, s.I.toLocaleString('en-US'), `${r0(s.ratio)}×`, f(s.d, 2)]))}
      <p>theo δ = <i>FL</i>³/(48<i>EI</i>). Dựng tấm ván lên cạnh làm nó cứng hơn ${r0(EDGE.ratio)} lần; tiết diện chữ I đặt phần lớn diện tích vào hai <b>cánh</b> xa trục, nối với nhau bằng một <b>bụng</b> mỏng, và cứng hơn nữa ${r0(IB.ratio)} lần mà không thêm vật liệu. Tiết diện hộp và ống hoạt động tương tự và còn chống xoắn, đó là lí do khung dùng ống.</p>
    `,
    cam: { target: [ST.beams - 1, 3.3, 0], az: 20, el: 14, dist: 42 }, lit: 'ibeam', look: {}, scene: 'beams',
    fig: "Ba dầm có cùng diện tích",
  },
  {
    kicker: "B3.2 · IB Công nghệ thiết kế HL", title: "Chọn một cấu trúc", sub: "một chiếc ghế đẩu cắm trại",
    body: `
      <p class="lede">Chọn một kết cấu nghĩa là khớp cách nó chịu tải với điều sản phẩm phải làm: các tải (và chúng thay đổi thế nào), khối lượng, kích thước, chi phí, vật liệu và quy trình sẵn có, và cách người dùng sử dụng nó.</p>
      <p>Một chiếc ghế đẩu cắm trại phải chịu được một người lớn, nhẹ để mang và gấp gọn. Một <b>khung</b> phù hợp với nó: ba chân ống nhôm, được tam giác hóa bởi mặt ghế, với một mặt ngồi bằng <b>vải</b> chỉ chịu kéo. Ba chân luôn đứng vững trên nền không bằng phẳng.</p>
      <p>Hãy kiểm tra các chân cho một người dùng ${St.m} kg ngồi mạnh xuống, làm tải tăng gấp đôi trong chốc lát (hệ số động ${St.dyn}). Mỗi chân nghiêng ${St.ang}° so với phương thẳng đứng:</p>
      <div class="eq">${tex(String.raw`F_\text{leg} = \frac{${St.dyn}\times${St.m}\times${M.G}}{${St.legs}\cos ${St.ang}^\circ} = ${r0(St.leg)}\ \text{N}, \qquad \sigma = \frac{${r0(St.leg)}}{${f(St.A, 1)}\ \text{mm}^2} = ${f(St.sigma, 1)}\ \text{MPa}`)}</div>
      <p>với một ống ${St.D} mm có thành ${St.t} mm. So với ${R.sy} MPa của nhôm, đó là hệ số an toàn khoảng ${r0(St.fos)} khi bị nghiền nát; giới hạn thực là sự oằn của các chân mảnh và độ bền của các mối nối, những điều mà một mẫu thử sẽ được thử nghiệm.</p>
      <ul>
        <li><b>Khung</b>: nhẹ, gấp phẳng, rẻ từ ống có sẵn; các mối nối cần thiết kế.</li>
        <li><b>Vỏ</b>: một ghế đẩu nhựa ép khuôn, xếp chồng được và chỉ một chi tiết, nhưng cồng kềnh khi mang.</li>
        <li><b>Khối</b>: một mặt ngồi bằng khúc gỗ đặc: vững và đơn giản, quá nặng để mang đi.</li>
      </ul>
    `,
    cam: { target: [ST.choose, 3.6, 0], az: 24, el: 16, dist: 30 }, lit: 'legs', look: {}, scene: 'choose',
    fig: "Một chiếc ghế đẩu ba chân dưới một người ngồi",
  },
];

const load = s => { const a = M.shelfAt(M.U(s, 'loads')); return S.Wd + S.Wl * a.books + S.Wb * a.ring; };
export const PLATES = {
  shelf: { text: `Tấm ván kệ: dài ${S.L} m, ${S.m} kg. Trọng lượng của nó là tải thường trực, phân bố dọc theo chiều dài.`, facts: s => [["tĩnh tải", `${f(S.Wd, 1)} N`], ["tổng hiện tại", `${r0(load(s))} N`]] },
  brackets: { text: "Hai giá đỡ truyền kệ xuống tường và sàn.", facts: s => [['each', `${r0(load(s) / 2)} N`]] },
  deadload: { text: "Tải thường trực: trọng lượng của chính kết cấu. Nó không bao giờ thay đổi.", facts: () => [['board', `${f(S.Wd, 1)} N`]] },
  books: { text: "Tải tạm thời: những cuốn sách. Chúng được đặt lên và lấy xuống.", facts: () => [['books', `${f(S.Wl, 1)} N`]] },
  dropbox: { text: "Một chiếc hộp thả xuống là một tải động: kệ vọt quá đến gấp đôi độ uốn tĩnh, rồi dao động tắt dần.", facts: s => [['box', `${f(S.Wb, 1)} N`], ['peak', `${f(S.peak, 1)} N`], ['now', `${r0(S.Wb * M.shelfAt(M.U(s, 'loads')).ring)} N`]] },
  reactions: { text: "Các giá đỡ đẩy lên với mỗi cái một nửa tổng tải.", facts: s => [['each', `${r0(load(s) / 2)} N`]] },
  ...Object.fromEntries(M.FORCES.map(([n, d, e]) => [n, { text: `${cap(n)} ${d}.`, facts: () => [['examples', e]] }])),
  rod: { text: `Một thanh treo nhôm, đường kính ${R.d} mm. Độ giãn của nó được vẽ lớn gấp 200 lần.`, facts: s => { const F = R.F * M.sweep(M.U(s, 'stress'), 0, 1), sg = F / R.A; return [['F', `${r0(F)} N`], ['σ', `${f(sg, 1)} MPa`], ['ΔL', `${f(sg / (R.E * 1000) * R.L, 2)} mm`]]; } },
  beamtop: { text: "Dầm mà thanh treo vào.", facts: () => [] },
  weight: { text: "Tải trên thanh.", facts: () => [['maximum', `${R.F} N`]] },
  ssline: { text: "Ứng suất theo biến dạng: một đường thẳng có độ dốc E cho đến giới hạn chảy.", facts: () => [['E', `${R.E} GPa`], ['yield', `${R.sy} MPa`]] },
  working: { text: "Ứng suất làm việc, F/A, trong mỗi thanh dưới cùng một tải.", facts: () => [[`${R.d} mm`, `${f(R.sigma, 1)} MPa`], [`${Fo.d2} mm`, `${f(Fo.s2, 1)} MPa`]] },
  margin: { text: "Khoảng cách giữa ứng suất làm việc và giới hạn chảy. FoS = giới hạn chảy ÷ ứng suất làm việc.", facts: () => [[`${R.d} mm`, `FoS ${f(Fo.now, 2)}`], [`${Fo.d2} mm`, `FoS ${f(Fo.fos2, 2)}`]] },
  yieldline: { text: "Giới hạn chảy của nhôm 6061-T6 (điển hình).", facts: () => [['σ_y', `${R.sy} MPa`]] },
  need: { text: `Ứng suất làm việc lớn nhất giữ được hệ số an toàn ${Fo.need}.`, facts: () => [['limit', `${f(R.sy / Fo.need, 1)} MPa`], ["thanh nhỏ nhất", `${f(Fo.dreq, 2)} mm`]] },
  sections: { text: "Hai thanh nhìn từ đầu. Diện tích tăng theo bình phương đường kính.", facts: () => [[`${R.d} mm`, `${f(R.A, 1)} mm²`], [`${Fo.d2} mm`, `${f(Fo.A2, 1)} mm²`]] },
  ...Object.fromEntries(M.KINDS.map(([n, d, e]) => [n, { text: `Một kết cấu ${n}: ${d}.`, facts: () => [['examples', e]] }])),
  kload: { text: "Một tải ép lên từng kết cấu lần lượt.", facts: s => [['on', M.KINDS[M.cycle(s, 'kinds', 3).k][0]]] },
  square: { text: "Bốn thanh và bốn khớp chốt: nó có thể đổi hình dạng mà không thanh nào đổi chiều dài.", facts: s => [['lean', `${r0(M.RACK * M.sweep(M.U(s, 'triang'), 0, 1))}°`]] },
  braced: { text: "Cũng hình vuông đó được chia thành hai tam giác. Nó giữ nguyên hình dạng.", facts: () => [['lean', '0°']] },
  diagonal: { text: "Thanh giằng chéo: một thanh làm khung cứng. Bị đẩy theo hướng này nó là thanh chống; bị đẩy hướng kia, nó là thanh giằng.", facts: () => [] },
  push: { text: "Cùng một tải ngang trên cả hai khung.", facts: () => [] },
  rafters: { text: "Các thanh xiên truyền tải xuống các gối đỡ khi chịu nén.", facts: s => [['force', `${f(Tr.Fr * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN N`], ["ở tải tối đa", `${f(Tr.Fr, 1)} kN`]] },
  tie: { text: "Thanh giằng giữ chân của các thanh xiên lại với nhau, chịu kéo.", facts: s => [['force', `${f(Tr.Ft * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN K`], ["ở tải tối đa", `${f(Tr.Ft, 1)} kN`]] },
  supports: { text: "Một chốt ở một đầu và một con lăn ở đầu kia, nên giàn có thể giãn nở tự do.", facts: s => [['each', `${f(Tr.R * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN`]] },
  apexload: { text: "Tải ở đỉnh.", facts: s => [['P', `${f(Tr.P * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN`]] },
  ...Object.fromEntries(M.SECTIONS.map(x => [x.k, { text: `${cap(x.n)}: ${x.area} mm² tiết diện.`, facts: () => [['I', `${x.I.toLocaleString('en-US')} mm⁴`], ['deflection', `${f(x.d, 2)} mm`]] }])),
  bsupports: { text: "Các gối đỡ dưới mỗi đầu của mỗi dầm.", facts: () => [['span', `${B.L} mm`]] },
  bload: { text: "Cùng một tải ở giữa mỗi dầm.", facts: () => [['F', `${B.F} N`]] },
  legs: { text: `Ba chân ống nhôm, ${St.D} mm × ${St.t} mm, chịu nén.`, facts: s => [["trên mỗi chân hiện tại", `${r0(St.W * M.sitAt(M.U(s, 'choose')) / St.legs / Math.cos(St.ang * Math.PI / 180))} N`], ['design', `${r0(St.leg)} N`]] },
  seat: { text: "Một mặt ngồi bằng vải chịu kéo giữa các chân.", facts: () => [] },
  sitter: { text: `Một người ngồi ${St.m} kg. Ngồi mạnh xuống làm tải tăng gấp đôi trong chốc lát.`, facts: s => [["tải hiện tại", `${r0(St.W * M.sitAt(M.U(s, 'choose')))} N`]] },
};
