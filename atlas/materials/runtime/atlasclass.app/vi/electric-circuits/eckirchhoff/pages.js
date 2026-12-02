// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const L = M.LAD;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Các định luật Kirchhoff", sub: "dòng điện tại một nút, điện áp quanh một vòng",
    body: `
      <p class="lede">Định luật Ohm mô tả một phần tử. Hai định luật năm 1845 của Gustav Kirchhoff mô tả cách các phần tử được nối với nhau: điện tích không bị chất đống tại một chỗ nối, và năng lượng không tự sinh ra khi đi quanh một đường kín.</p>
      <p>Hình là mạch mà chương này liên tục quay lại, một <b>mạch hình thang</b>: một nguồn ${L.V} V, rồi ${L.R1} Ω nối tiếp, rồi ${L.R2} Ω xuống đất, ${L.R3} Ω nằm ngang, và ${L.R4} Ω xuống. Các điện áp nút của nó, màu xanh, là ${g(M.V1)}, ${g(M.V2)} và ${g(M.V3)} V. Phần còn lại của chương cho biết cách tìm chúng.</p>
      <ul class="rules">
        <li><b>nút, nhánh và vòng</b>: các thuật ngữ;</li>
        <li><b>định luật dòng Kirchhoff</b> (KCL) và <b>định luật áp Kirchhoff</b> (KVL);</li>
        <li>điện trở <b>nối tiếp</b> và <b>song song</b>, cùng <b>bộ chia áp</b> và <b>bộ chia dòng</b>;</li>
        <li>thu gọn một mạng về một <b>điện trở tương đương</b>, và phép biến đổi <b>Δ–Y</b> cho các mạng không phải nối tiếp cũng không phải song song.</li>
      </ul>`,
    cam: cam('open', 15, { az: -8, el: 4 }), lit: 'opLadder', look: {}, scene: 'open',
    fig: "Mạch hình thang",
  },
  {
    kicker: '2.1', title: "Nút, nhánh và vòng", sub: "các từ chỉ cách một mạch điện được nối",
    body: `
      <p class="lede">Một <b>nhánh</b> là một phần tử hai cực đơn lẻ. Một <b>nút</b> là điểm mà các nhánh nối với nhau; mọi thứ được nối bằng dây dẫn lí tưởng là một nút, dù dây dài đến đâu. Một <b>vòng</b> là mọi đường kín không đi qua nút nào hai lần.</p>
      <p>Mạch hình thang có <i>b</i> = ${M.COUNT.b} nhánh (nguồn và bốn điện trở) và <i>n</i> = ${M.COUNT.n} nút: 1, 2, 3 và dây phía dưới, tất cả chỉ là một nút. Nút phía dưới được chọn làm <b>đất</b>, nút tham chiếu ở 0 V.</p>
      <p>Không phải vòng nào cũng cho thông tin mới. Số vòng <b>độc lập</b> là</p>
      <div class="eq">${tex(String.raw`l = b - n + 1 = ${M.COUNT.b} - ${M.COUNT.n} + 1 = ${M.LOOPS}`)}</div>
      <p>Trong một mạch phẳng (mạch vẽ không có dây nào cắt nhau), các vòng độc lập có thể lấy là các <b>vòng cơ sở</b>, tức các ô trống của hình vẽ: ở đây là hai vòng màu xanh. Vòng ngoài bao quanh cả mạch hình thang là vòng thứ ba, nhưng nó là tổng của hai vòng cơ sở.</p>
      <p>Vì vậy mạch hình thang có ${M.COUNT.n - 1} phương trình nút độc lập (mỗi nút một phương trình, trừ nút tham chiếu) và ${M.LOOPS} phương trình vòng độc lập: tổng cộng ${M.COUNT.b}, đúng bằng số ${M.COUNT.b} dòng điện nhánh chưa biết.</p>`,
    cam: cam('nodes', 15, { az: 6 }), lit: 'ndNodes', look: {}, scene: 'nodes',
    fig: "Các nút, nhánh và vòng của nó",
  },
  {
    kicker: '2.2', title: "Định luật dòng Kirchhoff", sub: "cái gì chảy vào một nút thì chảy ra khỏi nút đó",
    body: `
      <p class="lede"><b>KCL:</b> tổng đại số các dòng điện đi ra khỏi bất kì nút nào bằng không. Nói cách khác, dòng điện vào bằng dòng điện ra.</p>
      <div class="eq">${tex(String.raw`\sum_{k} i_k = 0`)}</div>
      <p>Điều này đúng vì điện tích được bảo toàn và một nút không thể tích trữ nó. Tính dòng điện đi ra là dương và đi vào là âm, tại nút 2 của mạch hình thang:</p>
      <div class="eq">${tex(String.raw`-${g(M.I1)} + ${g(M.I2)} + ${g(M.I3)} = 0`)}</div>
      <p>Dòng ${g(M.I1)} A đi qua ${L.R1} Ω được chia ra: ${g(M.I2)} A đi xuống qua ${L.R2} Ω và ${g(M.I3)} A đi tiếp qua ${L.R3} Ω. Trong hình, dòng điện tích bên trong đi qua ${L.R2} Ω còn dòng bên ngoài đi qua ${L.R3} và ${L.R4} Ω; cả hai dùng chung nguồn và ${L.R1} Ω.</p>
      <p>KCL cũng đúng cho mọi mặt kín vẽ quanh một phần của mạch (một <b>siêu nút</b>): những gì đi qua biên cộng lại bằng không. Quanh cả hai nút 2 và 3, ${g(M.I1)} A đi vào và ${g(M.I2)} + ${g(M.I3)} A đi ra qua ${L.R2} và ${L.R4} Ω.</p>
      <p>Hai hệ quả: các phần tử <b>nối tiếp</b> (nối liền nhau, không có gì khác tại nút giữa chúng) mang cùng một dòng điện; và không thể mắc một nguồn dòng nối tiếp với một mạch hở.</p>`,
    cam: cam('kcl', 15, { az: -6 }), lit: 'kclNode', look: {}, scene: 'kcl',
    fig: "Các dòng điện gặp nhau tại nút 2",
  },
  {
    kicker: '2.3', title: "Định luật áp Kirchhoff", sub: "quanh bất kì vòng nào, các điện áp cộng lại bằng không",
    body: `
      <p class="lede"><b>KVL:</b> tổng đại số các điện áp quanh bất kì vòng kín nào bằng không.</p>
      <div class="eq">${tex(String.raw`\sum_{k} v_k = 0`)}</div>
      <p>Điều này đúng vì điện áp là hiệu điện thế: đi quanh một vòng thì bạn kết thúc ở nơi bắt đầu, cùng một điện thế. Đồ thị theo dõi điện thế khi người đi màu xanh đi theo chiều kim đồng hồ quanh vòng ngoài: lên ${L.V} V qua nguồn, rồi xuống qua từng điện trở.</p>
      <div class="eq">${tex(String.raw`-${L.V} + ${g(M.V1 - M.V2)} + ${g(M.V2 - M.V3)} + ${g(M.V3)} = 0`)}</div>
      <p>Độ sụt áp của mỗi điện trở là <i>iR</i>: ${g(M.I1)} A × ${L.R1} Ω = ${g(M.V1 - M.V2)} V, ${g(M.I3)} A × ${L.R3} Ω = ${g(M.V2 - M.V3)} V và ${g(M.I3)} A × ${L.R4} Ω = ${g(M.V3)} V. Các dây dẫn lí tưởng không thêm gì: đồ thị phẳng dọc theo chúng.</p>
      <p>Một quy tắc dấu giúp tổng luôn chính xác: khi đi quanh, cộng một điện áp khi bạn đi vào cực − của nó và ra khỏi ở cực + (một độ tăng), và trừ nó khi bạn đi vào cực + trước (một độ sụt). Đi theo chiều nào quanh vòng cũng cho cùng một phương trình, chỉ đổi dấu.</p>
      <p>Hai hệ quả: các phần tử <b>song song</b> (nối giữa cùng hai nút) có cùng điện áp; và không thể mắc một nguồn áp qua một mạch nối tắt.</p>`,
    cam: cam('kvl', 24, { az: 6, dx: -0.2 }), lit: 'kvlCurve', look: {}, scene: 'kvl',
    fig: "Một vòng đi quanh vòng ngoài",
  },
  {
    kicker: '2.4', title: "Điện trở nối tiếp và bộ chia áp", sub: "một dòng điện, điện áp được chia",
    body: `
      <p class="lede">Các điện trở nối tiếp mang cùng một dòng điện <i>i</i>, nên KVL cho <i>v</i> = <i>iR</i><sub>1</sub> + <i>iR</i><sub>2</sub> + ⋯: chúng hoạt động như một điện trở</p>
      <div class="eq">${tex(String.raw`R_{\text{eq}} = R_1 + R_2 + \cdots + R_N`)}</div>
      <p>Điện áp của nguồn được chia theo tỉ lệ với điện trở. Trên <i>R</i><sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`v_{\text{out}} = \frac{R_2}{R_1 + R_2}\,v_s`)}</div>
      <p>Đây là <b>bộ chia áp</b>, một trong những kết quả được dùng nhiều nhất trong điện tử. Với <i>v<sub>s</sub></i> = ${M.DIV.V} V, <i>R</i><sub>1</sub> = ${M.DIV.R1} kΩ và <i>R</i><sub>2</sub> = ${M.DIV.R2} kΩ:</p>
      <div class="eq">${tex(String.raw`v_{\text{out}} = \frac{${M.DIV.R2}}{${M.DIV.R1} + ${M.DIV.R2}}(${M.DIV.V}) = ${g(M.VOUT)}\ \text{V}`)}</div>
      <p>Trong hình, <i>R</i><sub>2</sub> được quét từ ${g(0.25)} đến 10 kΩ. <i>v</i><sub>out</sub> bằng một nửa nguồn khi <i>R</i><sub>2</sub> = <i>R</i><sub>1</sub>, và tiến gần đến toàn bộ nguồn khi <i>R</i><sub>2</sub> tăng. Biến trở chiết áp (điện trở có con trượt) là một bộ chia mà tỉ số do tay chỉnh.</p>
      <p>Công thức giả định không có gì lấy dòng điện từ đầu ra. Một tải mắc qua <i>R</i><sub>2</sub> song song với nó và làm giảm <i>v</i><sub>out</sub>; Chương 4 cho biết cách tính đến điều đó.</p>`,
    cam: cam('divider', 23, { az: -6 }), lit: 'dvCurve', look: {}, scene: 'divider',
    fig: "Một bộ chia và đầu ra của nó",
  },
  {
    kicker: '2.5', title: "Điện trở song song và bộ chia dòng", sub: "một điện áp, dòng điện được chia",
    body: `
      <p class="lede">Các điện trở song song có chung một điện áp <i>v</i>, nên KCL cho <i>i</i> = <i>v</i>/<i>R</i><sub>1</sub> + <i>v</i>/<i>R</i><sub>2</sub> + ⋯. Điện dẫn cộng lại:</p>
      <div class="eq">${tex(String.raw`\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots \qquad R_1 \parallel R_2 = \frac{R_1R_2}{R_1 + R_2}`)}</div>
      <p>Điện trở tương đương luôn nhỏ hơn điện trở nhỏ nhất trong nhóm. Dòng điện đi vào được chia theo tỉ lệ với <b>điện dẫn</b>, nên điện trở nhỏ hơn nhận phần lớn hơn. Với hai điện trở:</p>
      <div class="eq">${tex(String.raw`i_1 = \frac{R_2}{R_1 + R_2}\,i \qquad i_2 = \frac{R_1}{R_1 + R_2}\,i`)}</div>
      <p>Hãy chú ý sự chéo nhau: <i>i</i><sub>1</sub> có <i>R</i><sub>2</sub> ở tử số. Trong hình, ${M.CDIV.I} A đi vào ${M.CDIV.Ra} Ω ∥ ${M.CDIV.Rb} Ω = ${g(M.CDIV_REQ)} Ω, nên điện áp là ${g(M.CDIV_V)} V và</p>
      <div class="eq">${tex(String.raw`i_{${M.CDIV.Ra}\Omega} = \frac{${M.CDIV.Rb}}{${M.CDIV.Ra} + ${M.CDIV.Rb}}(${M.CDIV.I}) = ${g(M.IA)}\ \text{A} \qquad i_{${M.CDIV.Rb}\Omega} = ${g(M.IB)}\ \text{A}`)}</div>
      <p>Điện dẫn gấp đôi, dòng điện gấp đôi: dòng điện tích màu đỏ chuyển động nhanh gấp đôi dòng màu xanh.</p>`,
    cam: cam('cdivider', 15, { az: 6 }), lit: 'cdA', look: {}, scene: 'cdivider',
    fig: "Một bộ chia dòng",
  },
  {
    kicker: '2.6', title: "Điện trở tương đương", sub: "thu gọn một mạng nối tiếp–song song",
    body: `
      <p class="lede">Một mạng chỉ gồm các cách ghép nối tiếp và song song có thể được thu gọn, từng bước một, thành một điện trở duy nhất. Làm từ đầu xa nguồn nhất.</p>
      <ol class="rules">
        <li><i>R</i><sub>3</sub> và <i>R</i><sub>4</sub> mang cùng một dòng điện: nối tiếp, ${L.R3} + ${L.R4} = ${M.R34} Ω.</li>
        <li>${M.R34} Ω đó và <i>R</i><sub>2</sub> chung các nút 2 và đất: song song, ${L.R2} ∥ ${M.R34} = ${g(M.R234)} Ω.</li>
        <li>Giá trị đó và <i>R</i><sub>1</sub>: nối tiếp, ${L.R1} + ${g(M.R234)} = <b>${g(M.REQ)} Ω</b>.</li>
      </ol>
      <p>Nguồn thấy ${g(M.REQ)} Ω, nên nó cung cấp ${L.V}/${g(M.REQ)} = ${g(M.I1)} A. Bây giờ mở rộng ngược trở lại, dùng các bộ chia:</p>
      <ul class="rules">
        <li>nút 2 ở ${g(M.I1)} × ${g(M.R234)} = ${g(M.V2)} V (hoặc bằng bộ chia áp, ${L.V} × ${g(M.R234)}/${g(M.REQ)});</li>
        <li>bộ chia dòng chia ${g(M.I1)} A thành ${g(M.I2)} A qua ${L.R2} Ω và ${g(M.I3)} A qua ${L.R3} và ${L.R4} Ω;</li>
        <li>nút 3 ở ${g(M.I3)} × ${L.R4} = ${g(M.V3)} V.</li>
      </ul>
      <p>Đây là những số mà KCL và KVL đã kiểm tra ở các trang trước. Khi một mạng không thu gọn được theo cách này (ví dụ một mạch cầu), hãy dùng phép biến đổi Δ–Y ở trang sau, hoặc các phương pháp có hệ thống của Chương 3.</p>`,
    cam: cam('reduce', 26, { az: -4 }), lit: 'rdEq', look: {}, scene: 'reduce',
    fig: "Mạch hình thang, được thu gọn trong ba bước",
  },
  {
    kicker: '2.7', title: "Phép biến đổi tam giác–sao", sub: "khi các điện trở không nối tiếp cũng không song song",
    body: `
      <p class="lede">Ba điện trở nối thành một hình tam giác (một <b>Δ</b>, hay pi) giữa các nút a, b và c có thể được thay bằng ba điện trở nối ở một điểm giữa (một <b>Y</b>, hay chữ T) mà không làm thay đổi gì khi nhìn từ các nút đó.</p>
      <p>Đặt tên mỗi điện trở Δ theo nút đối diện với nó: <i>R<sub>a</sub></i> nằm giữa b và c. Khi đó mỗi nhánh của Y bằng tích của hai điện trở Δ nằm cạnh nút của nó chia cho tổng của cả ba:</p>
      <div class="eq">${tex(String.raw`R_1 = \frac{R_bR_c}{R_a + R_b + R_c} \quad R_2 = \frac{R_cR_a}{R_a + R_b + R_c} \quad R_3 = \frac{R_aR_b}{R_a + R_b + R_c}`)}</div>
      <p>Với Δ gồm ${M.DELTA.Ra}, ${M.DELTA.Rb} và ${M.DELTA.Rc} Ω (tổng ${M.DELTA.Ra + M.DELTA.Rb + M.DELTA.Rc} Ω): <i>R</i><sub>1</sub> = ${g(M.Y.R1)}, <i>R</i><sub>2</sub> = ${g(M.Y.R2)}, <i>R</i><sub>3</sub> = ${g(M.Y.R3)} Ω.</p>
      <p>Kiểm tra từ a và b. Trong Δ, <i>R<sub>c</sub></i> song song với <i>R<sub>a</sub></i> + <i>R<sub>b</sub></i>: ${M.DELTA.Rc} ∥ ${M.DELTA.Ra + M.DELTA.Rb} = ${g(M.RAB_DELTA)} Ω. Trong Y, <i>R</i><sub>1</sub> + <i>R</i><sub>2</sub> = ${g(M.RAB_Y)} Ω. Hai giá trị giống nhau.</p>
      <p>Phép đổi ngược, từ Y sang Δ, thì chia theo cách khác: mỗi điện trở Δ bằng tổng các tích từng cặp của các nhánh Y chia cho nhánh Y đối diện với nó, ${tex.inline(String.raw`R_a = (R_1R_2 + R_2R_3 + R_3R_1)/R_1`)}. Một mạng cân bằng là đơn giản nhất: một Δ gồm ba điện trở bằng nhau <i>R</i> là một Y gồm <i>R</i>/3 (${M.EQUAL.R} Ω trở thành ${M.EQUAL.Y} Ω).</p>
      <p>Phép biến đổi này mở ra cách giải các mạch cầu, chẳng hạn cầu Wheatstone dùng để đo một điện trở chưa biết: thay một Δ trong đó bằng một Y thì mạng trở thành nối tiếp–song song.</p>`,
    cam: cam('deltay', 23, { az: 5 }), lit: 'dyY', look: {}, scene: 'deltay',
    fig: "Một Δ và Y tương đương của nó",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opLadder: { text: "Một nguồn và bốn điện trở. Màu xanh: điện áp của mỗi nút so với đất.", facts: () => [["nút 1", `${g(M.V1)} V`], ["nút 2", `${g(M.V2)} V`], ["nút 3", `${g(M.V3)} V`]] },
  ndBranches: { text: "Mỗi phần tử là một nhánh: nguồn và bốn điện trở.", facts: () => [["số nhánh b", `${M.COUNT.b}`]] },
  ndNodes: { text: "Các chấm đỏ đánh dấu các nút. Hai chấm ở phía dưới nằm trên cùng một dây, nên chúng là một nút: đất.", facts: () => [["số nút n", `${M.COUNT.n}`], ["Các phương trình KCL", `${M.COUNT.n - 1}`]] },
  ndLoops: { text: "Hai vòng cơ sở. Các phương trình KVL của chúng độc lập; phương trình của bất kì vòng nào khác là tổng của chúng.", facts: () => [["b − n + 1", `${M.LOOPS}`]] },
  kclLadder: { text: "Hai dòng điện tích: dòng trong đi qua R₂, dòng ngoài đi qua R₃ và R₄.", facts: () => [["qua R₁", `${g(M.I1)} A`]] },
  kclNode: { text: "Nút 2. Những gì đến qua R₁ thì đi ra qua R₂ và R₃.", facts: () => [['in', `${g(M.I1)} A`], ['out', `${g(M.I2)} + ${g(M.I3)} A`], ["tổng đi ra", '0']] },
  kclArrows: { text: "Các chiều quy ước của ba dòng điện tại nút 2.", facts: () => [['i₁', `${g(M.I1)} A`], ['i₂', `${g(M.I2)} A`], ['i₃', `${g(M.I3)} A`]] },
  kvlLadder: { text: "Vòng ngoài: qua nguồn, R₁, R₃ và R₄.", facts: () => [['drops', `${g(M.V1 - M.V2)} + ${g(M.V2 - M.V3)} + ${g(M.V3)} V`], ['source', `${L.V} V`]] },
  kvlWalker: { text: "Người đi đi theo chiều kim đồng hồ quanh vòng ngoài một lần mỗi lượt chạy.", facts: s => [["điện thế tại đây", `${r(M.walkV(M.walkS(s.c)))} V`]] },
  kvlCurve: { text: "Điện thế theo quãng đường đã đi: lên qua nguồn, xuống qua từng điện trở, phẳng dọc theo dây. Nó kết thúc ở nơi bắt đầu.", facts: () => [['rise', `${L.V} V`], ["tổng độ sụt", `${g(M.V1)} V`]] },
  kvlNow: { text: "Điện thế của người đi, so với đất.", facts: s => [['potential', `${r(M.walkV(M.walkS(s.c)))} V`]] },
  dvSrc: { text: "Nguồn đặt qua cặp điện trở nối tiếp.", facts: () => [['v_s', `${M.DIV.V} V`]] },
  dvR1: { text: "Điện trở cố định.", facts: () => [['R₁', `${M.DIV.R1} kΩ`]] },
  dvR2: { text: "Điện trở được quét. Phần của nó trong 24 V là R₂/(R₁ + R₂).", facts: s => { const x = M.r2(s.c); return [['R₂', `${r(x)} kΩ`], ['v_out', `${r(M.vout(x))} V`]]; } },
  dvOut: { text: "Các cực đầu ra, qua R₂. Không nối gì, nên không có dòng điện bị lấy đi.", facts: s => [['v_out', `${r(M.vout(M.r2(s.c)))} V`]] },
  dvCurve: { text: "v_out theo R₂. Bằng một nửa nguồn tại R₂ = R₁; không bao giờ đạt 24 V.", facts: s => { const x = M.r2(s.c); return [['R₂', `${r(x)} kΩ`], ['v_out', `${r(M.vout(x))} V`]]; } },
  cdSrc: { text: "Một nguồn dòng lí tưởng: 6 A, bất kể điện áp.", facts: () => [['i', `${M.CDIV.I} A`], ["v trên nó", `${g(M.CDIV_V)} V`]] },
  cdA: { text: "Điện trở nhỏ hơn, nên phần lớn hơn.", facts: () => [['R', `${M.CDIV.Ra} Ω`], ['i', `${g(M.IA)} A`]] },
  cdB: { text: "Điện trở gấp đôi, dòng điện giảm một nửa.", facts: () => [['R', `${M.CDIV.Rb} Ω`], ['i', `${g(M.IB)} A`]] },
  cdWires: { text: "Cả hai điện trở nằm giữa cùng hai nút.", facts: () => [['v', `${g(M.CDIV_V)} V`], ['R_eq', `${g(M.CDIV_REQ)} Ω`]] },
  rdFull: { text: "Giai đoạn 1: mạch hình thang như đã dựng.", facts: () => [["R₁ … R₄", `${L.R1}, ${L.R2}, ${L.R3}, ${L.R4} Ω`]] },
  rdSeries: { text: "Giai đoạn 2: R₃ và R₄ nối tiếp.", facts: () => [["R₃ + R₄", `${M.R34} Ω`]] },
  rdPar: { text: "Giai đoạn 3: điện trở đó song song với R₂.", facts: () => [[`${L.R2} ∥ ${M.R34}`, `${g(M.R234)} Ω`]] },
  rdEq: { text: "Giai đoạn 4: một điện trở. Nguồn thấy R_eq và cung cấp V/R_eq.", facts: () => [['R_eq', `${g(M.REQ)} Ω`], ['i', `${g(M.I1)} A`]] },
  dyDelta: { text: "Δ: mỗi điện trở được đặt tên theo nút đối diện với nó.", facts: () => [['R_a', `${M.DELTA.Ra} Ω`], ['R_b', `${M.DELTA.Rb} Ω`], ['R_c', `${M.DELTA.Rc} Ω`]] },
  dyY: { text: "Y tương đương. Mỗi nhánh bằng tích của hai điện trở Δ cạnh nút của nó, chia cho tổng.", facts: () => [['R₁', `${g(M.Y.R1)} Ω`], ['R₂', `${g(M.Y.R2)} Ω`], ['R₃', `${g(M.Y.R3)} Ω`]] },
  dyNodes: { text: "Ba cực. Giữa hai cực bất kì, Δ và Y đo được cùng một giá trị.", facts: () => [["R_ab (Δ)", `${g(M.RAB_DELTA)} Ω`], ["R_ab (Y)", `${g(M.RAB_Y)} Ω`]] },
};
