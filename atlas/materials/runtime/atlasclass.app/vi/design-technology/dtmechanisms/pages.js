// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, L = M.LEVER, Bl = M.BELL, S = M.SPUR, C = M.COMP, W = M.WORM, Rk = M.RACK, Bt = M.BELT, Bk = M.BIKE, Tk = M.TACKLE, Gb = M.GEARBOX, Cr = M.CAR;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Chương 6", title: "Cơ cấu", sub: "biến đổi chuyển động và lực",
    body: `
      <p class="lede">Một cơ cấu nhận một chuyển động và một lực đầu vào rồi biến chúng thành đầu ra mà sản phẩm cần: nhanh hơn hay chậm hơn, mạnh hơn hay yếu hơn, tròn hay thẳng, theo hướng này hay hướng kia.</p>
      <p>Chương này bắt đầu với bốn loại <b>chuyển động</b>, rồi đến cơ cấu đơn giản nhất, <b>đòn bẩy</b>, và các ý tưởng mà mọi cơ cấu đều có chung: <b>lợi thế cơ học</b>, <b>tỉ số vận tốc</b> và <b>hiệu suất</b>.</p>
      <p>Tiếp theo là các <b>cơ cấu liên kết</b>, <b>bánh răng</b> (trụ, trung gian, ghép, trục vít, thanh răng và bánh răng, côn), <b>đai và xích</b>, và <b>cam</b>, mỗi loại kèm một ví dụ có lời giải, rồi kết thúc bằng việc chọn một cơ cấu cho một sản phẩm.</p>
    `,
    cam: { target: [ST.motion, 2.6, 0], az: 10, el: 14, dist: 54 }, lit: 'rotary', look: {}, scene: 'motion',
    fig: "Bốn kiểu chuyển động",
  },
  {
    kicker: "A3.3 · IB Công nghệ thiết kế HL", title: "Các loại chuyển động", sub: "thẳng, quay, khứ hồi, dao động",
    body: `
      ${tbl(['motion', "nó là gì", 'examples'], M.MOTIONS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>Hầu hết các máy nhận một loại chuyển động vào và cho ra một loại khác. Một động cơ điện cho chuyển động <b>quay</b>; một cơ cấu có thể biến nó thành chuyển động <b>khứ hồi</b> của lưỡi cưa lọng (tay quay và con trượt), chuyển động <b>thẳng</b> của kính cửa xe hơi (thanh răng và bánh răng) hoặc cú quét <b>dao động</b> của cần gạt nước (tay quay và cần lắc).</p>
      <p>Mọi cơ cấu cũng đánh đổi lực lấy quãng đường. Nó có thể làm lực đầu ra lớn hơn lực đầu vào, nhưng chỉ bằng cách cho nó di chuyển một quãng đường ngắn hơn, nên công đưa vào, lực × quãng đường, không bao giờ nhỏ hơn công thu được.</p>
    `,
    cam: { target: [ST.motion, 2.6, 0], az: 0, el: 8, dist: 50 }, lit: 'reciprocating', look: {}, scene: 'motion',
    fig: "Chuyển động thẳng, quay, khứ hồi và dao động",
  },
  {
    kicker: "A3.3 · IB Công nghệ thiết kế HL", title: "Đòn bẩy", sub: "lợi thế cơ học và tỉ số vận tốc",
    body: `
      <p class="lede">Một <b>đòn bẩy</b> là một thanh cứng quay quanh một trục, gọi là <b>điểm tựa</b> (fulcrum). <b>Lực tác dụng</b> (effort) đặt tại một điểm làm dịch chuyển một <b>vật nặng</b> (load) ở điểm khác.</p>
      ${tbl(['class', 'arrangement', 'examples'], M.CLASSES.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>Lấy mômen quanh điểm tựa, lực tác dụng × khoảng cách của nó = vật nặng × khoảng cách của nó. Một cái xà beng dài ${L.a} m ở phía lực tác dụng của điểm tựa và ${L.b} m ở phía vật nặng nâng một vật nặng ${L.load} N bằng</p>
      <div class="eq">${tex(String.raw`E = \frac{${L.load}\times${L.b}}{${L.a}} = ${f(L.effort, 0)}\ \text{N}, \qquad \text{MA} = \frac{\text{load}}{\text{effort}} = \frac{${L.load}}{${f(L.effort, 0)}} = ${f(L.MA, 0)}`)}</div>
      <p><b>Lợi thế cơ học</b> (MA) là vật nặng ÷ lực tác dụng. <b>Tỉ số vận tốc</b> (VR) là quãng đường lực tác dụng di chuyển ÷ quãng đường vật nặng di chuyển: ở đây đầu lực tác dụng quét xa gấp ${f(L.MA, 0)} lần, nên VR = ${f(L.MA, 0)} luôn. Khi không có ma sát thì MA = VR; trong các cơ cấu thực, MA nhỏ hơn.</p>
      <p>Các đòn bẩy loại 2 luôn có MA lớn hơn 1. Các đòn bẩy loại 3 có MA nhỏ hơn 1: chúng bỏ bớt lực để được thêm quãng đường và tốc độ, như cẳng tay của bạn.</p>
    `,
    cam: { target: [ST.lever + 1.6, 4.4, 0], az: 0, el: 8, dist: 44 }, lit: 'effort', look: {}, scene: 'lever',
    fig: "Một đòn bẩy loại 1, cùng với loại 2 và loại 3",
  },
  {
    kicker: "A3.3 · IB Công nghệ thiết kế HL", title: "Cơ cấu liên kết", sub: "tay quay chữ L và chuyển động song song",
    body: `
      <p class="lede">Một <b>cơ cấu liên kết</b> (linkage) là một tập các thanh nối cứng được nối bằng các khớp quay. Nó đưa một chuyển động đến nơi cần thiết và có thể đổi hướng, độ lớn hoặc lực của nó.</p>
      ${tbl(['linkage', "tác dụng", 'examples'], M.LINKS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>Một <b>tay quay chữ L</b> (bell crank) là một đòn bẩy hình chữ L với trục xoay ở góc. Trong hình, tay vào dài ${Bl.a} mm và tay ra dài ${Bl.b} mm. Một lực đẩy ${Bl.F} N di chuyển ${Bl.x} mm cho</p>
      <div class="eq">${tex(String.raw`F_\text{out} = ${Bl.F}\times\frac{${Bl.a}}{${Bl.b}} = ${f(Bl.Fout, 0)}\ \text{N}, \qquad x_\text{out} = ${Bl.x}\times\frac{${Bl.b}}{${Bl.a}} = ${f(Bl.xout, 0)}\ \text{mm}`)}</div>
      <p>vuông góc với đầu vào. Công vào và công ra bằng nhau, ${Bl.F} × ${Bl.x} = ${f(Bl.Fout, 0)} × ${f(Bl.xout, 0)} N mm, nếu bỏ qua ma sát.</p>
      <p><b>Cơ cấu hình bình hành</b> ở bên phải dùng hai thanh nối bằng nhau, quay quanh các khớp cách nhau cùng một khoảng ở cả hai đầu: bốn khớp luôn tạo thành một hình bình hành, nên khay luôn nằm ngang khi nó đưa ra khỏi hộp.</p>
    `,
    cam: { target: [ST.link, 3.4, 0], az: 0, el: 8, dist: 56 }, lit: 'bellcrank', look: {}, scene: 'link',
    fig: "Một tay quay chữ L và một cơ cấu liên kết song song",
  },
  {
    kicker: "A3.3 · IB Công nghệ thiết kế HL", title: "Bánh răng", sub: "tỉ số vận tốc, bánh răng trung gian và mô-men xoắn",
    body: `
      <p class="lede"><b>Bánh răng trụ</b> là những bánh có răng trên các trục song song. Các răng ăn khớp không thể trượt, nên sự truyền động chính xác, và hai bánh răng quay ngược chiều nhau.</p>
      <p>Mỗi răng của bánh chủ động đẩy một răng của bánh bị động, nên tốc độ của chúng tỉ lệ nghịch với số răng:</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{\text{teeth on driven}}{\text{teeth on driver}} = \frac{${S.z2}}{${S.z1}} = ${f(S.VR, 0)}, \qquad n_\text{out} = \frac{${S.n1}}{${f(S.VR, 0)}} = ${r0(S.n2)}\ \text{rpm}`)}</div>
      <p>Đầu ra quay chậm hơn ${f(S.VR, 0)} lần và, bỏ qua ma sát, có <b>mômen xoắn</b> (lực quay) gấp ${f(S.VR, 0)} lần: một bánh nhỏ truyền cho một bánh lớn là giảm tốc để được lực; một bánh lớn truyền cho một bánh nhỏ là tăng tốc để được tốc độ.</p>
      <p>Bánh răng ${S.zi} răng ở giữa là một <b>bánh trung gian</b> (idler). Nó quay ở ${r0(S.ni)} vòng/phút nhưng triệt tiêu khỏi tỉ số (${S.zi}/${S.z1} × ${S.z2}/${S.zi} = ${S.z2}/${S.z1}). Nó được dùng để làm bánh bị động quay <b>cùng</b> chiều với bánh chủ động, hoặc để nối một khoảng hở giữa các trục.</p>
    `,
    cam: { target: [ST.gears + 1.2, 4.2, 0], az: 0, el: 6, dist: 52 }, lit: 'driven', look: {}, scene: 'gears',
    fig: "Một bánh răng chủ động, một bánh răng trung gian và một bánh răng bị động",
  },
  {
    kicker: "B3.3 · IB Công nghệ thiết kế HL", title: "Bộ truyền bánh răng ghép", sub: "tỉ số lớn trong một không gian nhỏ",
    body: `
      <p class="lede">Một cặp bánh răng trụ hiếm khi cho tỉ số lớn hơn khoảng 6:1 mà bánh bị động không trở nên khổng lồ. Một <b>hệ bánh răng ghép</b> đặt hai bánh răng trên một trục để các tỉ số nhân với nhau.</p>
      <p>Trong hình, bánh răng nhỏ A của động cơ (${C.A} răng) truyền cho B (${C.B} răng). Gắn chặt vào trục của B là C (${C.C} răng), truyền cho D (${C.D} răng). B và C quay cùng nhau.</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{B}{A}\times\frac{D}{C} = \frac{${C.B}}{${C.A}}\times\frac{${C.D}}{${C.C}} = ${f(C.VR1, 0)}\times${f(C.VR2, 0)} = ${f(C.VR, 0)}`)}</div>
      <div class="eq">${tex(String.raw`n_D = \frac{${C.n}\ \text{rpm}}{${f(C.VR, 0)}} = ${r0(C.nD)}\ \text{rpm}`)}</div>
      <p>Trục giữa quay ở ${C.n} ÷ ${f(C.VR1, 0)} = ${r0(C.nB)} vòng/phút. Một cặp đơn sẽ cần một bánh răng ${C.A * C.VR} răng để có cùng tỉ số. Mỗi cặp ăn khớp đảo chiều quay, nên sau hai cặp, D quay cùng chiều với động cơ. Đồng hồ, máy trộn thực phẩm, tua vít điện và hộp số đều là các hệ bánh răng ghép.</p>
    `,
    cam: { target: [ST.compound + 1.5, 4.6, 0], az: 20, el: 10, dist: 54 }, lit: 'gBC', look: {}, scene: 'compound',
    fig: "Một bộ truyền ghép hai tầng",
  },
  {
    kicker: "A3.3 · IB Công nghệ thiết kế HL", title: "Trục vít, thanh răng và bánh răng côn", sub: "các bánh răng đổi trục hoặc chuyển động",
    body: `
      ${tbl(['gear', "tác dụng", "được dùng trong"], [
        ["<b>trục vít và bánh vít</b>", "một trục vít giống con vít truyền cho một bánh trên một trục vuông góc 90°; giảm tốc rất lớn chỉ trong một bước; thường không thể truyền ngược lại (tự hãm)", "chốt lên dây đàn guitar, cổng, tời"],
        ["<b>thanh răng và bánh răng</b>", "một bánh răng quay ăn khớp với một thanh có răng: quay ↔ thẳng", "vô lăng ô tô, máy khoan bàn, cổng trượt"],
        ["<b>bánh răng côn</b>", "các bánh răng hình nón trên các trục lệch một góc, thường là 90°", "khoan tay, bộ vi sai của ô tô"],
      ])}
      <p>Một <b>trục vít</b> một đầu mối đẩy bánh vít tiến một răng mỗi vòng, nên với một bánh vít ${W.z} răng</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{\text{teeth on wheel}}{\text{starts on worm}} = \frac{${W.z}}{${W.starts}} = ${W.VR}, \qquad ${W.n}\ \text{rpm} \to ${r0(W.nout)}\ \text{rpm}`)}</div>
      <p>Cái giá là hiệu suất: trục vít trượt qua các răng của bánh vít, nên phần lớn đầu vào bị mất đi dưới dạng nhiệt.</p>
      <p>Một <b>thanh răng và bánh răng</b> di chuyển thanh răng một chu vi vòng chia của bánh răng mỗi vòng. Một bánh răng ${Rk.z} răng có mô đun ${Rk.m} mm có đường kính vòng chia ${Rk.z} × ${Rk.m} = ${Rk.d} mm:</p>
      <div class="eq">${tex(String.raw`\text{travel per turn} = \pi d = \pi\times${Rk.d} = ${f(Rk.travel, 1)}\ \text{mm}`)}</div>
    `,
    cam: { target: [ST.special - 1, 3.8, 0], az: 14, el: 10, dist: 60 }, lit: 'worm', look: {}, scene: 'special',
    fig: "Một trục vít và bánh vít, một thanh răng và bánh răng, một cặp bánh răng côn",
  },
  {
    kicker: "A3.3 · IB Công nghệ thiết kế HL", title: "Ròng rọc, dây đai và xích", sub: "truyền động giữa các trục ở xa nhau",
    body: `
      <p class="lede">Một <b>dây đai</b> nối hai puli trên các trục cách nhau một khoảng. Cả hai vành di chuyển với tốc độ của đai, nên tốc độ quay của chúng tỉ lệ nghịch với đường kính.</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{\text{driven diameter}}{\text{driver diameter}} = \frac{${Bt.d2}}{${Bt.d1}} = ${f(Bt.VR, 0)}, \qquad n_\text{out} = \frac{${Bt.n1}}{${f(Bt.VR, 0)}} = ${r0(Bt.n2)}\ \text{rpm}`)}</div>
      <p>Đai êm, rẻ, không cần bôi trơn và hấp thụ chấn động; một đai dẹt hoặc đai chữ V có thể <b>trượt</b> nếu quá tải, điều này bảo vệ máy nhưng làm tỉ số không chính xác. Một đai có răng (đai định thời) không thể trượt, nên được dùng ở nơi các trục phải giữ đồng bộ, như trong một máy in 3D.</p>
      <p>Một <b>xích và đĩa xích</b> hoạt động tương tự với các răng, nên cũng không thể trượt. Trên một chiếc xe đạp, một đĩa xích ${Bk.ring} răng truyền cho một líp ${Bk.sprocket} răng làm bánh sau quay ${f(Bk.turns, 0)} vòng mỗi vòng đạp; một bánh xe ${Bk.wheel} m khi đó lăn được</p>
      <div class="eq">${tex(String.raw`${f(Bk.turns, 0)}\times\pi\times${Bk.wheel} = ${f(Bk.dist, 2)}\ \text{m per turn of the pedals}`)}</div>
      <p>Ở đây tỉ số là <i>tăng</i> tốc: được tốc độ bằng cách bỏ bớt lực.</p>
    `,
    cam: { target: [ST.belt - 0.2, 3.6, 0], az: 0, el: 6, dist: 38 }, lit: 'belt', look: {}, scene: 'belt',
    fig: "Một bộ truyền động đai",
  },
  {
    kicker: "A3.3 · IB Công nghệ thiết kế HL", title: "Cam và cơ cấu tùy động", sub: "chuyển động quay thành một lần nâng lên và hạ xuống theo thời điểm định trước",
    body: `
      <p class="lede">Một <b>cam</b> là một đĩa có hình dạng đặc biệt trên một trục quay. Một <b>cần đẩy</b> (follower) tì trên mép của nó nâng lên và hạ xuống khi nó quay, biến chuyển động quay thành chuyển động khứ hồi với bất kì nhịp thời gian nào mà nhà thiết kế vẽ ra.</p>
      ${tbl(['cam', "chuyển động của cơ cấu tùy động"], [["<b>lệch tâm</b> (một hình tròn lệch khỏi tâm)", "lên xuống liên tục, êm trơn"], ["<b>hình quả lê</b>", "một đoạn <b>dừng</b> dài (không chuyển động), rồi nâng lên và hạ xuống"], ["<b>hình ốc sên (hạ đột ngột)</b>", "nâng lên chậm, rồi hạ xuống đột ngột; nó chỉ quay được một chiều"], ["<b>hình trái tim</b>", "nâng lên và hạ xuống đều với tốc độ không đổi"]])}
      <p>Cam hình quả lê trong hình có một vòng tròn cơ sở ${M.CAM.R0} mm và một mấu nâng cần đẩy <b>đầu nhọn</b> ${M.CAM.lift} mm. <b>Đồ thị dịch chuyển</b> của nó cho thấy độ nâng của cần đẩy theo góc của cam: một đoạn dừng 180°, một đoạn nâng trong 90° và một đoạn hạ trong 90°. Một vòng quay của cam là một chu kì.</p>
      <p>Cần đẩy có thể là loại <b>đầu nhọn</b> (chính xác nhưng mòn nhanh), <b>con lăn</b> (ma sát thấp, cho cam chạy nhanh) hoặc <b>đáy phẳng</b>. Chúng được giữ trên cam nhờ trọng lực hoặc một lò xo. Cam định thời các van trong động cơ ô tô và vận hành nhiều con rối máy và đồ chơi.</p>
    `,
    cam: { target: [ST.cam + 1.5, 4.2, 0], az: 0, el: 6, dist: 54 }, lit: 'cam', look: {}, scene: 'cam',
    fig: "Một cam hình quả lê và đồ thị dịch chuyển của nó",
  },
  {
    kicker: "A3.3 · IB Công nghệ thiết kế HL", title: "Hiệu suất", sub: "công đầu ra chia cho công đầu vào",
    body: `
      <p class="lede">Ma sát, uốn và trượt làm hao phí một phần công đưa vào mọi cơ cấu, chủ yếu dưới dạng nhiệt. <b>Hiệu suất</b> là phần thoát ra thành công có ích:</p>
      <div class="eq">${tex(String.raw`\eta = \frac{\text{useful work out}}{\text{work in}} = \frac{\text{MA}}{\text{VR}}`)}</div>
      <p>Palăng trong hình có ${Tk.n} đoạn dây giữ ròng rọc động, nên VR = ${Tk.VR}. Nó nâng ${Tk.load} N bằng một lực tác dụng ${Tk.effort} N:</p>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${Tk.load}}{${Tk.effort}} = ${f(Tk.MA, 1)}, \qquad \eta = \frac{${f(Tk.MA, 1)}}{${Tk.VR}} = ${r0(Tk.eff * 100)}\%`)}</div>
      <p>Nâng vật ${Tk.h} m nghĩa là kéo ${f(Tk.n * Tk.h, 1)} m dây: công vào ${Tk.effort} × ${f(Tk.n * Tk.h, 1)} = ${r0(Tk.win)} J, công có ích ra ${Tk.load} × ${Tk.h} = ${r0(Tk.wout)} J. ${r0(Tk.win - Tk.wout)} J còn lại làm nóng các ổ trục của ròng rọc và sợi dây.</p>
      <p>Điều tương tự áp dụng cho công suất: một hộp số nhận ${Gb.pin} W vào và cho ${Gb.pout} W ra có hiệu suất ${r0(Gb.eff * 100)}%. Bôi trơn, ổ bi và ít tầng hơn làm tăng hiệu suất.</p>
    `,
    cam: { target: [ST.eff - 0.5, 5, 0], az: 0, el: 6, dist: 52 }, lit: 'work', look: {}, scene: 'eff',
    fig: "Một palăng và công của nó",
  },
  {
    kicker: "B3.3 · IB Công nghệ thiết kế HL", title: "Chọn một cơ cấu", sub: "hộp số của một chiếc xe đồ chơi",
    body: `
      <p class="lede">Việc chọn một cơ cấu bắt đầu từ chuyển động mà sản phẩm cần và chuyển động sẵn có: loại chuyển động, tốc độ và lực, hướng, không gian, chi phí, tiếng ồn và hiệu suất.</p>
      <p>Động cơ nhỏ của một chiếc ô tô đồ chơi chạy ở ${Cr.motor} vòng/phút; các bánh của nó nên quay ở khoảng ${Cr.wheel} vòng/phút. Nó cần</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{${Cr.motor}}{${Cr.wheel}} = ${f(Cr.VR, 0)}`)}</div>
      ${tbl(['option', 'for', 'against'], [
        [`<b>trục vít và bánh vít</b>, ${f(Cr.VR, 0)} răng`, "một tầng, nhỏ gọn, đổi hướng truyền động 90° đến trục bánh xe", `hiệu suất thấp (khoảng ${r0(Cr.worm * 100)}%, điển hình), làm cạn pin`],
        [`<b>bánh răng trụ ghép</b>, ${Cr.p}→${Cr.g1} và ${Cr.p}→${Cr.g2}`, `${Cr.VR1} × ${Cr.VR2} = ${f(Cr.VR1 * Cr.VR2, 0)}; hiệu suất khoảng ${r0(Cr.eff2 * 100)}% (${r0(Cr.spur * 100)}% mỗi tầng, điển hình)`, "nhiều chi tiết hơn; cần các trục song song"],
        ["<b>dây đai</b>", "êm, rẻ, bảo vệ động cơ bằng cách trượt", `một puli ${f(Cr.VR, 0)}:1 sẽ quá lớn`],
      ])}
      <p>Hệ bánh răng ghép thắng ở đồ chơi dùng pin: hai tầng ép khuôn rẻ cho ra tỉ số và hao phí ít năng lượng. Một trục vít sẽ phù hợp với một bộ truyền chậm, tự hãm, chẳng hạn cửa gara hoặc một cái kích nâng, nơi việc ngăn tải trượt ngược quan trọng hơn hiệu suất.</p>
    `,
    cam: { target: [ST.choose + 1.4, 4.4, 0], az: 14, el: 8, dist: 48 }, lit: 'stage2', look: {}, scene: 'choose',
    fig: "Một hộp số hai tầng dẫn động một bánh xe",
  },
];

const Lth = s => M.leverAt(M.U(s, 'lever'));
export const PLATES = {
  ...Object.fromEntries(M.MOTIONS.map(([n, d, e]) => [n, { text: `Chuyển động ${cap(n)}: ${d}.`, facts: () => [['examples', e]] }])),
  fulcrum: { text: "Điểm tựa: trục quay.", facts: () => [] },
  crowbar: { text: "Một đòn bẩy loại 1: điểm tựa nằm giữa lực tác dụng và vật nặng.", facts: s => [['tilt', `${f(Lth(s) * 180 / Math.PI, 0)}°`], ["MA = VR", f(L.MA, 0)]] },
  lload: { text: "Tải, ở gần điểm tựa.", facts: () => [['load', `${L.load} N`], ['arm', `${L.b} m`]] },
  effort: { text: "Lực tác dụng, ở xa điểm tựa: một phần sáu lực, gấp sáu lần quãng đường.", facts: () => [['effort', `${f(L.effort, 0)} N`], ['arm', `${L.a} m`]] },
  classes: { text: "Loại 2 (vật nặng ở giữa) và loại 3 (lực tác dụng ở giữa).", facts: () => M.CLASSES.slice(1).map(([n, , e]) => [n, e]) },
  bellcrank: { text: "Một tay quay chữ L: một đòn bẩy hình chữ L. Nó đổi chuyển động đi một góc 90°.", facts: () => [['arms', `${Bl.a} mm, ${Bl.b} mm`], ['force', `× ${f(Bl.a / Bl.b, 1)}`], ['distance', `× ${f(Bl.b / Bl.a, 0)}`]] },
  bellin: { text: "Lực đẩy đầu vào.", facts: () => [['force', `${Bl.F} N`], ['travel', `${Bl.x} mm`]] },
  bellout: { text: "Lực nâng đầu ra.", facts: () => [['force', `${f(Bl.Fout, 0)} N`], ['travel', `${f(Bl.xout, 0)} mm`]] },
  parallel: { text: "Một cơ cấu hình bình hành: bốn khớp luôn tạo thành một hình bình hành, nên khay luôn nằm ngang.", facts: () => [] },
  driver: { text: "Bánh răng chủ động, trên trục động cơ.", facts: () => [['teeth', `${S.z1}`], ['speed', `${S.n1} rpm`]] },
  idler: { text: "Một bánh trung gian: nó đảo chiều quay của bánh bị động nhưng không đổi tỉ số.", facts: () => [['teeth', `${S.zi}`], ['speed', `${r0(S.ni)} rpm`]] },
  driven: { text: "Bánh bị động: gấp ba số răng, một phần ba tốc độ.", facts: () => [['teeth', `${S.z2}`], ['speed', `${r0(S.n2)} rpm`], ['VR', f(S.VR, 0)]] },
  gframe: { text: "Khung giữ các trục.", facts: () => [] },
  gA: { text: "Bánh răng A, bánh răng nhỏ của động cơ.", facts: () => [['teeth', `${C.A}`], ['speed', `${C.n} rpm`]] },
  gBC: { text: "Các bánh B và C dùng chung một trục, nên chúng quay cùng nhau: các tỉ số nhân với nhau.", facts: () => [['B', `${C.B} teeth`], ['C', `${C.C} teeth`], ['speed', `${r0(C.nB)} rpm`]] },
  gD: { text: "Bánh răng D, đầu ra.", facts: () => [['teeth', `${C.D}`], ['speed', `${r0(C.nD)} rpm`], ['VR', f(C.VR, 0)]] },
  shafts: { text: "Các trục và động cơ.", facts: () => [] },
  worm: { text: "Một trục vít và bánh vít: một răng của bánh vít mỗi vòng quay của một trục vít một đầu mối.", facts: () => [['VR', `${W.VR}`], ['speed', `${W.n} → ${r0(W.nout)} vòng/phút`]] },
  rack: { text: "Một thanh răng và bánh răng: chuyển động quay trở thành chuyển động thẳng.", facts: () => [["đường kính chia", `${Rk.d} mm`], ["quãng đường đi được mỗi vòng quay", `${f(Rk.travel, 1)} mm`]] },
  bevel: { text: "Một cặp bánh răng côn: hai bánh răng hình nón đổi hướng truyền động 90°.", facts: () => [['teeth', `${M.BEVEL.z} and ${M.BEVEL.z}`], ['VR', '1']] },
  pdriver: { text: "Ròng rọc chủ động nhỏ trên động cơ.", facts: () => [['diameter', `${Bt.d1} mm`], ['speed', `${Bt.n1} rpm`]] },
  pdriven: { text: "Ròng rọc bị động lớn.", facts: () => [['diameter', `${Bt.d2} mm`], ['speed', `${r0(Bt.n2)} rpm`]] },
  belt: { text: "Dây đai: một tốc độ suốt vòng quanh, nên cả hai vành di chuyển nhanh như nhau.", facts: () => [['VR', f(Bt.VR, 0)]] },
  cam: { text: "Một cam hình quả lê: một đoạn dừng, rồi nâng lên và hạ xuống.", facts: s => [['angle', `${r0(360 * M.U(s, 'cam'))}°`]] },
  follower: { text: "Một cần đẩy đầu nhọn, được dẫn hướng để chuyển động thẳng lên xuống.", facts: s => [['lift', `${f(M.camTop(2 * Math.PI * M.U(s, 'cam')), 1)} mm`]] },
  liftgraph: { text: "Đồ thị dịch chuyển: độ nâng của cần đẩy theo góc của cam.", facts: () => [['dwell', '180°'], ['rise', '90°'], ['fall', '90°']] },
  upper: { text: "Ròng rọc cố định: hai puli treo từ xà.", facts: () => [] },
  lower: { text: "Ròng rọc động và vật nặng của nó, được giữ bằng bốn đoạn dây.", facts: s => [['lifted', `${f(Tk.h * M.hoistAt(M.U(s, 'eff')), 2)} m`]] },
  rope: { text: "Bốn đoạn chia nhau tải, nên đầu tự do di chuyển xa gấp bốn lần vật nặng: VR = 4.", facts: () => [['VR', `${Tk.VR}`]] },
  teffort: { text: "Lực kéo ở đầu tự do của sợi dây.", facts: () => [['effort', `${Tk.effort} N`], ['MA', f(Tk.MA, 1)]] },
  work: { text: "Công vào (lực tác dụng × quãng đường kéo) so với công có ích ra (vật nặng × độ cao).", facts: s => { const w = M.hoistAt(M.U(s, 'eff')); return [['in', `${r0(Tk.win * w)} J`], ['out', `${r0(Tk.wout * w)} J`], ['efficiency', `${r0(Tk.eff * 100)}%`]]; } },
  motor: { text: "Một động cơ DC nhỏ với một bánh răng nhỏ 10 răng.", facts: () => [['speed', `${Cr.motor} rpm`]] },
  stage1: { text: "Tầng thứ nhất, và bánh răng nhỏ trên cùng trục.", facts: () => [['VR', `${Cr.VR1}`], ['speed', `${r0(Cr.motor / Cr.VR1)} rpm`]] },
  stage2: { text: "Tầng thứ hai làm quay trục và các bánh xe.", facts: () => [['VR', `${Cr.VR2}`], ['overall', f(Cr.VR, 0)], ['speed', `${Cr.wheel} rpm`]] },
};
