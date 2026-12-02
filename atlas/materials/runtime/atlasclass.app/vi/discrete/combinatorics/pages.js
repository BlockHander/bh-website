// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const n0 = x => x.toLocaleString('en-US');
const O = M.OUTFIT.map(([, xs]) => xs.length);

export const PAGES = [
  {
    kicker: "Chương 4", title: "Phép đếm", sub: "đếm bao nhiêu mà không cần liệt kê hết",
    body: `
      <p class="lede">Một ổ khóa bốn chữ số có ${M.DIGITS} lựa chọn trên mỗi bánh trong ${M.WHEELS} bánh. Có bao nhiêu mã khác nhau? Không phải 10 + 10 + 10 + 10. Mỗi lựa chọn nhân số khả năng lên: ${M.DIGITS} × ${M.DIGITS} × ${M.DIGITS} × ${M.DIGITS} = ${n0(M.CODES)}.</p>
      <p>Đếm mà không liệt kê là <b>tổ hợp học</b> (toán tổ hợp). Nó quyết định mật khẩu mạnh đến đâu, một chương trình cần bao nhiêu phép thử, một ván bài poker có khả năng xảy ra ra sao, và một thuật toán chạy lâu thế nào, vì thời gian chạy thường là số bước cần đếm.</p>
      <p>Chương này xây dựng bộ công cụ: quy tắc cộng và quy tắc nhân (4.1), hoán vị (4.2) và tổ hợp (4.3), tam giác Pascal và định lý nhị thức (4.4), nguyên lý chuồng bồ câu (4.5), nguyên lý bao hàm–loại trừ (4.6), và hệ thức truy hồi (4.7).</p>`,
    cam: cam('open'), lit: 'lock', look: {}, scene: 'open',
    fig: "Mười nghìn mã",
  },
  {
    kicker: '4.1', title: "Quy tắc cộng và quy tắc nhân", sub: "quy tắc cộng, rồi quy tắc nhân",
    body: `
      <p class="lede">Hai quy tắc làm nền cho mọi phép đếm.</p>
      <p><b>Quy tắc nhân.</b> Nếu một công việc gồm một dãy các bước, với <i>m</i> cách làm bước đầu và <i>n</i> cách làm bước thứ hai (bất kể bước đầu làm thế nào), thì có ${t("m \\cdot n")} cách làm cả hai.</p>
      <p>Trong hình, một bộ trang phục gồm áo (${O[0]} lựa chọn), rồi quần (${O[1]}), rồi giày (${O[2]}). <b>Sơ đồ cây</b> phân nhánh ở mỗi bước, và mỗi đường đi từ gốc đến một lá là một bộ trang phục: ${O.join(' × ')} = ${M.OUTFITS}.</p>
      <p><b>Quy tắc cộng.</b> Nếu một công việc có thể làm theo một trong hai cách <i>tách biệt</i>, với <i>m</i> lựa chọn cho cách thứ nhất và <i>n</i> cho cách thứ hai và không có phần chung, thì có ${t("m + n")} cách. Chọn một món từ ${M.SUMRULE[0]} món súp <i>hoặc</i> ${M.SUMRULE[1]} món salad cho ${M.SUMRULE[0]} + ${M.SUMRULE[1]} = ${M.SUMRULE[0] + M.SUMRULE[1]} lựa chọn; chọn một món súp <i>và</i> một món salad cho ${M.SUMRULE[0]} × ${M.SUMRULE[1]} = ${M.SUMRULE[0] * M.SUMRULE[1]}.</p>
      <p>Hai quy tắc cùng nhau đếm được những thứ như mật khẩu. Với 26 chữ cái thường và 10 chữ số, mật khẩu 6 ký tự có ${t('36^6')} = ${n0(36 ** 6)} khả năng; số mật khẩu có <i>ít nhất một chữ số</i> bằng tất cả trừ đi những mật khẩu không có chữ số nào, ${t('36^6 - 26^6')} = ${n0(36 ** 6 - 26 ** 6)}. Đếm phần bù thường là cách vào bài dễ nhất.</p>`,
    cam: cam('tree'), lit: 'outfitTree', look: {}, scene: 'tree',
    fig: "Cây các bộ trang phục",
  },
  {
    kicker: '4.2', title: "Hoán vị", sub: "sắp xếp, trong đó thứ tự quan trọng",
    body: `
      <p class="lede">Một <b>hoán vị</b> là một cách sắp xếp có thứ tự. Có bao nhiêu cách trao huy chương vàng, bạc và đồng cho ${M.RUNNERS} vận động viên?</p>
      <p>Theo quy tắc nhân: ${M.RUNNERS} lựa chọn cho huy chương vàng, rồi còn ${M.RUNNERS - 1} cho bạc, rồi ${M.RUNNERS - 2} cho đồng: ${M.RUNNERS} × ${M.RUNNERS - 1} × ${M.RUNNERS - 2} = ${M.PODIUMS}.</p>
      <p>Số cách sắp xếp có thứ tự <i>k</i> đối tượng được chọn từ <i>n</i> đối tượng là</p>
      <div class="eq">${tex("P(n, k) = n(n-1)\\cdots(n-k+1) = \\frac{n!}{(n-k)!}")}</div>
      <p>trong đó ${t("n! = n(n-1)\\cdots 2 \\cdot 1")} (“<i>n</i> giai thừa”), và 0! = 1. Sắp xếp cả <i>n</i> đối tượng cho ${t('n!')}: ${M.RUNNERS} vận động viên có thể về đích theo ${n0(M.fact(M.RUNNERS))} thứ tự.</p>
      <p>Giai thừa tăng rất nhanh. Một bộ bài 52 lá có thể được xáo thành ${t('52!')} ≈ ${(M.fact(52)).toExponential(1).replace('e+', ' × 10<sup>')}</sup> thứ tự, nên một bộ bài được xáo kỹ gần như chắc chắn ở một thứ tự mà chưa bộ bài nào từng có.</p>
      <p><b>Có lặp</b> thì số đếm khác: một dãy độ dài <i>k</i> từ <i>n</i> ký hiệu, cho phép lặp, có ${t('n^k')} khả năng (như ${M.DIGITS}<sup>${M.WHEELS}</sup> của ổ khóa).</p>`,
    cam: cam('perm'), lit: 'podium', look: {}, scene: 'perm',
    fig: "Vàng, bạc, đồng",
  },
  {
    kicker: '4.3', title: "Các cách mắc hỗn hợp", sub: "chọn ra, trong đó thứ tự không quan trọng",
    body: `
      <p class="lede">Một <b>tổ hợp</b> là một cách chọn mà không quan tâm đến thứ tự. Khi ${M.PEOPLE} người bắt tay nhau, mỗi cái bắt tay là một <i>cặp</i>, và cặp {Ann, Ben} giống cặp {Ben, Ann}.</p>
      <p>Trước hết đếm các cặp có thứ tự: ${M.PEOPLE} × ${M.PEOPLE - 1} = ${M.P(M.PEOPLE, 2)}. Mỗi cái bắt tay bị đếm hai lần, mỗi thứ tự một lần, nên có ${M.P(M.PEOPLE, 2)} / 2 = ${M.SHAKES}. Trong hình, đó là ${M.SHAKES} cạnh nối ${M.PEOPLE} điểm.</p>
      <p>Tổng quát, mỗi tập gồm <i>k</i> đối tượng xuất hiện theo ${t('k!')} thứ tự, nên số tập con có <i>k</i> phần tử của một tập có <i>n</i> phần tử là</p>
      <div class="eq">${tex("\\binom{n}{k} = C(n, k) = \\frac{P(n,k)}{k!} = \\frac{n!}{k!\\,(n-k)!}")}</div>
      <p>đọc là “<i>n</i> chọn <i>k</i>”. Một tay bài 5 lá từ bộ bài 52 lá: ${t('\\binom{52}{5}')} = ${n0(M.C(52, 5))}. Chọn <i>k</i> đối tượng để lấy cũng giống như chọn ${t("n - k")} đối tượng để bỏ lại, nên ${t("\\binom{n}{k} = \\binom{n}{n-k}")}.</p>
      ${tbl(['', "thứ tự quan trọng", "không có thứ tự"], [["không lặp", `<i>P</i>(<i>n</i>, <i>k</i>) = <i>n</i>!/(<i>n</i> − <i>k</i>)!`, `<i>C</i>(<i>n</i>, <i>k</i>) = <i>n</i>!/(<i>k</i>!(<i>n</i> − <i>k</i>)!)`], ["cho phép lặp", `<i>n</i><sup><i>k</i></sup>`, `<i>C</i>(<i>n</i> + <i>k</i> − 1, <i>k</i>)`]])}
      <p>Mục cuối, “các ngôi sao và thanh ngăn”, đếm các cách chọn có lặp: 3 viên kem từ 5 vị, cho phép lặp, là ${t('\\binom{7}{3}')} = ${M.C(7, 3)}.</p>`,
    cam: cam('comb'), lit: 'shakes', look: {}, scene: 'comb',
    fig: "Mười lăm cái bắt tay",
  },
  {
    kicker: '4.4', title: "Tam giác Pascal và định lý nhị thức", sub: "mỗi số bằng tổng của hai số ngay phía trên",
    body: `
      <p class="lede">Viết các số ${t('\\binom{n}{k}')} thành từng hàng, <i>n</i> = 0, 1, 2, … Mỗi số bằng tổng của hai số ngay phía trên: đó là <b>đẳng thức Pascal</b>,</p>
      <div class="eq">${tex("\\binom{n}{k} = \\binom{n-1}{k-1} + \\binom{n-1}{k}.")}</div>
      <p>Vì sao: cố định một phần tử trong <i>n</i> phần tử. Một tập con <i>k</i> phần tử hoặc chứa nó (chọn các phần tử còn lại: ${t("k - 1")} từ ${t("n - 1")}) hoặc không chứa nó (chọn cả <i>k</i> phần tử từ ${t("n - 1")}).</p>
      <p>Các hàng là hệ số của lũy thừa của một tổng. <b>Định lý nhị thức</b>:</p>
      <div class="eq">${tex("(x+y)^n = \\sum_{k=0}^{n} \\binom{n}{k} x^{n-k} y^{k}")}</div>
      <p>vì mỗi số hạng lấy <i>y</i> từ <i>k</i> trong <i>n</i> thừa số. Ví dụ ${t('(x+y)^4')} = ${M.binom(4)}.</p>
      <p>Cho <i>x</i> = <i>y</i> = 1 được ${t("\\sum_k \\binom{n}{k} = 2^n")}: hàng 6 có tổng ${M.rowSum(6)} = 2<sup>6</sup>, là số tập con của một tập có 6 phần tử, như trong 3.1.</p>
      <p>Tam giác được đặt theo tên chuyên luận năm 1654 của Blaise Pascal, nhưng nó đã xuất hiện từ nhiều thế kỷ trước ở Trung Quốc (Dương Huy, 1261), Ba Tư và Ấn Độ.</p>`,
    cam: cam('pascal'), lit: 'triangle', look: {}, scene: 'pascal',
    fig: "Tam giác Pascal",
  },
  {
    kicker: '4.5', title: "Nguyên lý chuồng bồ câu", sub: "nhiều bồ câu hơn chuồng",
    body: `
      <p class="lede">Nếu có nhiều hơn <i>k</i> đối tượng được bỏ vào <i>k</i> chiếc hộp thì có một hộp chứa ít nhất hai đối tượng. Hiển nhiên, nhưng mạnh một cách đáng ngạc nhiên.</p>
      <p>Trong ${M.PIGEONS} người bất kỳ, có hai người cùng tháng sinh: ${M.HOLES} tháng là các chiếc hộp, và ${M.PIGEONS} &gt; ${M.HOLES}. Hình lần lượt thả họ vào; người thứ ${M.PIGEONS} không còn chỗ nào mới để vào. Nguyên lý không nói tháng <i>nào</i>, chỉ nói rằng có một tháng phải lặp lại.</p>
      <p><b>Dạng tổng quát:</b> nếu <i>N</i> đối tượng được bỏ vào <i>k</i> chiếc hộp thì có một hộp chứa ít nhất ${t("\\lceil N/k \\rceil")}. Trong 100 người, có ít nhất ${t("\\lceil 100/12 \\rceil")} = ${M.ceilDiv(100, 12)} người cùng tháng sinh.</p>
      <p>Ba ví dụ nữa:</p>
      <ul>
        <li>Chọn 6 số nguyên bất kỳ từ 1 đến 10: có hai số có tổng bằng 11. (Các chiếc hộp là 5 cặp {1, 10}, {2, 9}, {3, 8}, {4, 7}, {5, 6}.)</li>
        <li>Trong một nhóm người bất kỳ, có hai người có cùng số bạn trong nhóm. (Với <i>n</i> người, số bạn chạy từ 0 đến <i>n</i> − 1, nhưng 0 và <i>n</i> − 1 không thể cùng xuất hiện.)</li>
        <li>Một hàm từ một tập hữu hạn lớn hơn vào một tập nhỏ hơn không thể là đơn ánh (Chương 3).</li>
      </ul>`,
    cam: cam('pigeon'), lit: 'people13', look: {}, scene: 'pigeon',
    fig: "Mười ba ngày sinh, mười hai tháng",
  },
  {
    kicker: '4.6', title: "Nguyên lý bao hàm–loại trừ", sub: "cộng, trừ các phần chung, cộng bù lại",
    body: `
      <p class="lede">Có bao nhiêu số từ 1 đến ${M.N100} chia hết cho 2 hoặc cho 3?</p>
      <p>${M.BY2} số chia hết cho 2 và ${M.BY3} số chia hết cho 3. Nhưng ${M.BY2} + ${M.BY3} đếm các bội của 6 hai lần, và có ${M.BY6} số như vậy (${t("\\lfloor 100/6 \\rfloor")}). Trừ chúng đi một lần:</p>
      <div class="eq">${tex(`|A \\cup B| = |A| + |B| - |A \\cap B| = ${M.BY2} + ${M.BY3} - ${M.BY6} = ${M.BY2OR3}.`)}</div>
      <p>Trong hình, các ô xanh lam là bội của 2, các ô đỏ là bội của 3, và các ô đậm là bội của cả hai. Có ${M.N100 - M.BY2OR3} số không chia hết cho số nào.</p>
      <p>Với ba tập hợp, cộng các tập đơn, trừ các cặp, rồi cộng lại phần giao của cả ba, phần này đã bị cộng ba lần và trừ ba lần:</p>
      <div class="eq">${tex("|A \\cup B \\cup C| = |A| + |B| + |C| - |A \\cap B| - |A \\cap C| - |B \\cap C| + |A \\cap B \\cap C|")}</div>
      <p>Chia hết cho 2, 3 hoặc 5: ${M.by(2)} + ${M.by(3)} + ${M.by(5)} − ${M.by(6)} − ${M.by(10)} − ${M.by(15)} + ${M.by(30)} = ${M.BY235}. Quy luật này tiếp tục cho số tập hợp bất kỳ, với dấu đan xen.</p>`,
    cam: cam('incl', { dx: 1 }), lit: 'hundred', look: {}, scene: 'incl',
    fig: "Chia hết cho 2 hoặc 3",
  },
  {
    kicker: '4.7', title: "Hệ thức truy hồi", sub: "đếm bằng cách dựa vào các trường hợp nhỏ hơn",
    body: `
      <p class="lede">Đôi khi số đếm với <i>n</i> dễ mô tả nhất thông qua số đếm với các <i>n</i> nhỏ hơn. Cách mô tả đó là một <b>hệ thức truy hồi</b>.</p>
      <p><b>Tháp Hà Nội.</b> Chuyển một chồng đĩa từ cọc A sang cọc C, mỗi lần một đĩa, không bao giờ đặt đĩa lớn lên đĩa nhỏ. Để chuyển <i>n</i> đĩa: chuyển ${t("n - 1")} đĩa trên cùng sang B, chuyển đĩa lớn nhất sang C, rồi chuyển ${t("n - 1")} đĩa kia lên trên nó. Vậy số lần chuyển thỏa mãn</p>
      <div class="eq">${tex("T(n) = 2\\,T(n-1) + 1, \\qquad T(1) = 1.")}</div>
      <p>Điều đó cho 1, 3, 7, 15, …, và quy nạp (Chương 2) chứng minh ${t("T(n) = 2^n - 1")}. Hình giải ${M.DISCS} đĩa trong ${M.hanoiMoves(M.DISCS)} lần chuyển. Với ${M.LEGEND} đĩa như trong truyền thuyết, cần ${t('2^{64} - 1')} ≈ ${M.LEGEND_MOVES.toExponential(1).replace('e+', ' × 10<sup>')}</sup> lần chuyển: mỗi giây một lần thì mất khoảng ${Math.round(M.LEGEND_YEARS / 1e9)} tỉ năm.</p>
      <p><b>Dãy Fibonacci</b> được xác định bởi ${t("F_n = F_{n-1} + F_{n-2}")} với ${t("F_1 = F_2 = 1")}: ${M.FIB.join(', ')}, … Chúng đếm, chẳng hạn, số cách leo <i>n</i> − 1 bậc thang, mỗi lần bước 1 hoặc 2 bậc: bước cuối là 1 hoặc 2, điều này tách phép đếm thành hai trường hợp nhỏ hơn.</p>
      <p>Hệ thức truy hồi mô tả thời gian chạy của các thuật toán đệ quy: ${t("T(n) = 2T(n/2) + n")} của sắp xếp trộn có nghiệm xấp xỉ ${t("n \\log_2 n")}.</p>`,
    cam: cam('hanoi'), lit: 'discs', look: {}, scene: 'hanoi',
    fig: "Tháp Hà Nội",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  lock: { text: `Ổ khóa bốn bánh: ${M.DIGITS} lựa chọn trên mỗi bánh, chọn độc lập.`, facts: s => [['code', M.openAt(at(s, 'open')).code], ['codes', n0(M.CODES)]] },
  outfitTree: { text: "Cây các lựa chọn. Mỗi tầng là một bước; mỗi đường đi từ gốc đến một lá là một bộ trang phục.", facts: () => [['outfits', `${O.join(' × ')} = ${M.OUTFITS}`]] },
  runners: { text: `${M.RUNNERS} vận động viên, ai cũng có thể thắng.`, facts: () => [["mọi thứ tự về đích", n0(M.fact(M.RUNNERS))]] },
  podium: { text: "Vàng, bạc, đồng: thứ tự quan trọng, và không vận động viên nào nhận hai vị trí.", facts: () => [['ways', `${M.RUNNERS}·${M.RUNNERS - 1}·${M.RUNNERS - 2} = ${M.PODIUMS}`]] },
  shakes: { text: "Mỗi cặp người có một cái bắt tay. Một cặp không có thứ tự.", facts: s => [['drawn', M.combAt(at(s, 'comb')).k], ['total', `C(${M.PEOPLE}, 2) = ${M.SHAKES}`]] },
  people: { text: `${M.PEOPLE} người, mỗi người bắt tay với ${M.PEOPLE - 1} người còn lại.`, facts: () => [["các cặp có thứ tự", M.P(M.PEOPLE, 2)], ['handshakes', M.SHAKES]] },
  triangle: { text: "Tam giác Pascal: hàng n gồm C(n, 0) … C(n, n), mỗi số bằng tổng của hai số ngay phía trên.", facts: s => { const n = M.pascalAt(at(s, 'pascal')).n; return [['row', n], ['sum', `${M.rowSum(n)} = 2^${n}`]]; } },
  months: { text: "Mười hai tháng: các chiếc hộp.", facts: () => [['boxes', M.HOLES]] },
  people13: { text: `${M.PIGEONS} người được thả vào các tháng sinh của họ. Người thứ ${M.PIGEONS} phải trùng tháng.`, facts: s => [['placed', Math.min(M.pigeonAt(at(s, 'pigeon')).k, M.PIGEONS)]] },
  hundred: { text: "Các số từ 1 đến 100 xếp thành các hàng mười. Xanh lam: chia hết cho 2. Đỏ: cho 3. Đậm: cho cả hai, tức là cho 6.", facts: () => [["cho 2", M.BY2], ["cho 3", M.BY3], ["cho 6", M.BY6], ["cho 2 hoặc 3", M.BY2OR3]] },
  pegs: { text: "Ba cọc. Chỉ đĩa trên cùng của mỗi cọc được di chuyển, và không bao giờ đặt lên đĩa nhỏ hơn.", facts: () => [['pegs', 3]] },
  discs: { text: `${M.DISCS} đĩa, chuyển trong ${M.hanoiMoves(M.DISCS)} lần: T(n) = 2T(n − 1) + 1 = 2ⁿ − 1.`, facts: s => [['move', `${M.hanoiAt(at(s, 'hanoi')).k} of ${M.MOVES.length}`]] },
};
