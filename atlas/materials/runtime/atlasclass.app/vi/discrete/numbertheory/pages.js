// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const R = M.RSA;
const neg = x => (x < 0 ? `(−${-x})` : String(x));

export const PAGES = [
  {
    kicker: "Chương 5", title: "Lý thuyết số", sub: "các số nguyên, và phép chia",
    body: `
      <p class="lede">Bây giờ là ${M.START} giờ. ${M.ADD} giờ nữa sẽ là ${M.END} giờ, không phải ${M.START + M.ADD} giờ. Đồng hồ đếm theo <b>modulo 12</b>: nó chỉ giữ lại số dư sau khi chia cho 12.</p>
      <div class="eq">${tex(`${M.START} + ${M.ADD} = ${M.START + M.ADD} \\equiv ${M.END} \\pmod{12}`)}</div>
      <p>Cùng phép tính đó cho biết ${M.DAYS_AHEAD} ngày sau một ngày Thứ Hai là ${M.DAY_AFTER}, vì ${M.DAYS_AHEAD} = 7 · ${Math.floor(M.DAYS_AHEAD / 7)} + ${M.mod(M.DAYS_AHEAD, 7)}: các tuần trọn vẹn không làm thay đổi gì, và ${M.mod(M.DAYS_AHEAD, 7)} ngày dư ra đẩy ngày đi tiếp.</p>
      <p>Lý thuyết số nghiên cứu các số nguyên qua tính chia hết và phép chia có dư. Từng được coi là ngành thuần túy nhất của toán học, nay nó bảo vệ gần như mọi kết nối trên internet: hệ RSA ở cuối chương này được xây dựng hoàn toàn từ những ý tưởng này.</p>
      <p>Chương này gồm tính chia hết và số nguyên tố (5.1), ước chung lớn nhất và thuật toán Euclid (5.2), số học đồng dư (5.3), phần tử nghịch đảo và định lý nhỏ Fermat (5.4), và RSA (5.5).</p>`,
    cam: cam('open'), lit: 'hand', look: {}, scene: 'open',
    fig: "Số học mod 12",
  },
  {
    kicker: '5.1', title: "Tính chia hết và số nguyên tố", sub: "sàng Eratosthenes",
    body: `
      <p class="lede">Với các số nguyên <i>a</i> ≠ 0 và <i>b</i>, <i>a</i> <b>chia hết</b> <i>b</i>, viết là ${t("a \\mid b")}, nếu ${t("b = ak")} với một số nguyên <i>k</i> nào đó. Khi đó <i>a</i> là một <b>ước</b> của <i>b</i> và <i>b</i> là một <b>bội</b> của <i>a</i>.</p>
      <p><b>Phép chia có dư.</b> Với số nguyên <i>a</i> bất kỳ và số nguyên dương <i>d</i> bất kỳ, tồn tại duy nhất <i>q</i> và <i>r</i> sao cho ${t("a = dq + r")} và ${t("0 \\le r < d")}. Số dư <i>r</i> là ${t("a \\bmod d")}.</p>
      <p>Một số nguyên <i>p</i> &gt; 1 là <b>số nguyên tố</b> nếu các ước dương của nó chỉ là 1 và <i>p</i>; nếu không thì nó là <b>hợp số</b>. 1 không phải cả hai.</p>
      <p><b>Định lý cơ bản của số học:</b> mọi số nguyên lớn hơn 1 đều là tích các số nguyên tố theo đúng một cách, không kể thứ tự. ${[360, 1001, 2026].map(n => `${n} = ${M.factor(n).join(' · ')}`).join('; ')}.</p>
      <p><b>Sàng Eratosthenes</b> tìm các số nguyên tố đến <i>n</i>: gạch các bội của 2 (nhưng không gạch 2), rồi các bội của số tiếp theo còn lại, 3, rồi 5, và cứ thế. Những số còn sống sót là số nguyên tố. Chỉ cần sàng bằng các số nguyên tố đến ${t('\\sqrt{n}')}, vì một hợp số có một ước không lớn hơn căn bậc hai của nó. Với <i>n</i> = ${M.SIEVE_N} điều đó nghĩa là ${M.SIEVERS.join(', ')}, và ${M.PRIMES.length} số nguyên tố còn lại:</p>
      <p>${M.PRIMES.join(', ')}.</p>
      <p>Có vô hạn số nguyên tố (Euclid, Chương 2), nhưng chúng thưa dần: <b>định lý số nguyên tố</b> nói rằng gần <i>x</i> có khoảng 1 trong ${t("\\ln x")} số là số nguyên tố.</p>`,
    cam: cam('sieve'), lit: 'sieve', look: {}, scene: 'sieve',
    fig: "Sàng Eratosthenes",
  },
  {
    kicker: '5.2', title: "Ước chung lớn nhất", sub: "Thuật toán Euclid",
    body: `
      <p class="lede"><b>Ước chung lớn nhất</b> ${t("\\gcd(a, b)")} là số nguyên lớn nhất chia hết cả <i>a</i> và <i>b</i>. Hai số có gcd bằng 1 gọi là <b>nguyên tố cùng nhau</b>.</p>
      <p>Liệt kê các ước thì chậm với các số lớn. <b>Thuật toán Euclid</b> (Cơ sở, quyển VII, khoảng 300 TCN) thì nhanh, và dựa trên một sự thật: ${t("\\gcd(a, b) = \\gcd(b, a \\bmod b)")}, vì mọi số chia hết cả <i>a</i> và <i>b</i> cũng chia hết ${t("a - qb")}. Chia, giữ lại số dư, lặp lại cho đến khi nó bằng 0:</p>
      ${tbl(['step', 'division', 'remainder'], M.STEPS.map(([a, b, q, r], i) => [i + 1, `${a} = ${q} · ${b} + ${r}`, r]))}
      <p>Số dư khác 0 cuối cùng là gcd: ${t(`\\gcd(${M.GA}, ${M.GB}) = ${M.GCD}`)}.</p>
      <p>Hình vẽ nó dưới dạng hình học. Từ một hình chữ nhật ${M.GA} nhân ${M.GB}, cắt các hình vuông lớn nhất vừa vào (hai hình vuông cạnh ${M.GB}), rồi từ phần còn lại (${M.STEPS[0][3]} nhân ${M.GB}) lại cắt các hình vuông lớn nhất, và cứ thế. Các hình vuông cuối cùng vừa khít có cạnh ${M.GCD}, và ${M.GCD} hình vuông lát kín cả hình chữ nhật.</p>
      <p><b>Đẳng thức Bézout:</b> gcd luôn là một tổ hợp của hai số. Chạy các bước ngược lại, ${M.GCD} = ${neg(M.BEZ[0])} · ${M.GA} + ${neg(M.BEZ[1])} · ${M.GB}. Đây là cách tìm phần tử nghịch đảo ở 5.4.</p>
      <p><b>Bội chung nhỏ nhất</b> suy ra từ đó: ${t("\\operatorname{lcm}(a, b) = ab / \\gcd(a, b)")}, ở đây là ${M.GA} · ${M.GB} / ${M.GCD} = ${M.LCM}.</p>`,
    cam: cam('gcd'), lit: 'squares', look: {}, scene: 'gcd',
    fig: "Các hình vuông từ một hình chữ nhật",
  },
  {
    kicker: '5.3', title: "Số học đồng dư", sub: "đồng dư mod n",
    body: `
      <p class="lede">Các số nguyên <i>a</i> và <i>b</i> là <b>đồng dư theo modulo n</b>, ${t("a \\equiv b \\pmod n")}, khi <i>n</i> chia hết ${t("a - b")}: chúng có cùng số dư khi chia cho <i>n</i>. Đây là quan hệ tương đương ở 3.4, với <i>n</i> lớp.</p>
      <p>Đồng dư tương thích với phép cộng và phép nhân. Nếu ${t("a \\equiv b")} và ${t("c \\equiv d \\pmod n")} thì</p>
      <div class="eq">${tex("a + c \\equiv b + d \\quad\\text{and}\\quad ac \\equiv bd \\pmod n.")}</div>
      <p>Vì vậy bạn có thể rút gọn ở mỗi bước và giữ các số nhỏ. Chữ số cuối của ${t('7^{100}')}: các lũy thừa của 7 tận cùng bằng 7, 9, 3, 1, 7, … lặp lại sau mỗi 4, và 100 là bội của 4, nên ${t('7^{100}')} tận cùng bằng ${M.powmod(7, 100, 10)}.</p>
      <p>Hình là <b>bảng nhân mod 7</b>. Mỗi hàng liệt kê mọi số dư khác 0 đúng một lần, nên mỗi hàng đều chứa một số 1: mọi số khác 0 đều có một số bạn đồng hành mà tích của chúng bằng 1. Điều đó đúng vì 7 là số nguyên tố.</p>
      <p>Mod 6 thì không được. Hàng của 2 là ${M.ROW2_MOD6.join(', ')}: nó không bao giờ đến 1, vì ${t("\\gcd(2, 6) = 2")}.</p>
      <p>Ứng dụng hằng ngày: chữ số kiểm tra (một mã ISBN-13 hợp lệ khi tổng có trọng số của các chữ số của nó ≡ 0 mod 10), bảng băm (lưu một khóa ở vị trí ${t("k \\bmod m")}), và lịch.</p>`,
    cam: cam('table'), lit: 'modTable', look: {}, scene: 'table',
    fig: "Phép nhân mod 7",
  },
  {
    kicker: '5.4', title: "Phần tử nghịch đảo và định lý nhỏ Fermat", sub: "phép chia, mod n",
    body: `
      <p class="lede"><b>Nghịch đảo</b> của <i>a</i> theo modulo <i>n</i> là một số ${t("\\bar a")} với ${t("a \\bar a \\equiv 1 \\pmod n")}. Nó cho phép bạn chia: giải ${t("ax \\equiv b")} thành ${t("x \\equiv \\bar a b")}.</p>
      <p>Nghịch đảo tồn tại khi và chỉ khi ${t("\\gcd(a, n) = 1")}, và Bézout (5.2) tìm ra nó: nếu ${t("sa + tn = 1")} thì ${t("sa \\equiv 1")}. Mod 7, nghịch đảo của 3 là ${M.inverse(3, 7)}, vì 3 · ${M.inverse(3, 7)} = ${3 * M.inverse(3, 7)} = 2 · 7 + 1.</p>
      <p><b>Định lý nhỏ Fermat</b> (1640): nếu <i>p</i> là số nguyên tố và <i>p</i> không chia hết <i>a</i> thì</p>
      <div class="eq">${tex("a^{p-1} \\equiv 1 \\pmod p.")}</div>
      <p>Hình nhân với ${M.BASE} lặp đi lặp lại mod ${M.P7}: ${M.POWERS.join(', ')}. Sau ${M.P7 - 1} bước nó trở về 1, nên ${t(`${M.BASE}^{${M.P7 - 1}} \\equiv 1 \\pmod{${M.P7}}`)}. Ở đây các lũy thừa đi qua mọi số dư khác 0, nên 3 là một <b>căn nguyên thủy</b> mod 7.</p>
      <p>Vì sao nó đúng: nhân các số dư 1, …, <i>p</i> − 1 với <i>a</i> chỉ xáo trộn chúng (mỗi hàng của bảng ở 5.3 là một sự sắp xếp lại). Vậy các tích bằng nhau: ${t("a^{p-1}(p-1)! \\equiv (p-1)!")}, và giản ước ${t('(p-1)!')} còn lại ${t("a^{p-1} \\equiv 1")}.</p>
      <p>Một hệ quả: ${t('a^{p-2}')} là nghịch đảo của <i>a</i> mod <i>p</i>. Và các lũy thừa khổng lồ thu nhỏ lại: ${t("3^{100} \\bmod 7")}: 100 = 6 · 16 + 4, nên nó là ${t("3^4 \\bmod 7")} = ${M.powmod(3, 100, 7)}.</p>`,
    cam: cam('powers'), lit: 'powers', look: {}, scene: 'powers',
    fig: "Các lũy thừa của 3, mod 7",
  },
  {
    kicker: '5.5', title: "RSA", sub: "một ổ khóa công khai mà chỉ một chìa mở được",
    body: `
      <p class="lede">Năm 1977 Rivest, Shamir và Adleman công bố một cách để bất kỳ ai cũng gửi được một bí mật cho người họ chưa từng gặp. Độ an toàn của nó dựa trên một sự bất đối xứng: nhân hai số nguyên tố lớn thì dễ, còn tách tích đó trở lại thành hai số nguyên tố được tin là rất khó.</p>
      <p><b>Tạo khóa</b> (với các số nguyên tố nhỏ, để có thể kiểm tra phép tính):</p>
      <ol>
        <li>Chọn các số nguyên tố <i>p</i> = ${R.p}, <i>q</i> = ${R.q}. Khi đó <i>n</i> = <i>pq</i> = ${R.n}.</li>
        <li>Tính ${t("\\varphi = (p-1)(q-1)")} = ${R.p - 1} · ${R.q - 1} = ${R.phi}.</li>
        <li>Chọn <i>e</i> với ${t("\\gcd(e, \\varphi) = 1")}: <i>e</i> = ${R.e}.</li>
        <li>Tìm <i>d</i>, nghịch đảo của <i>e</i> mod φ (5.4): <i>d</i> = ${R.d}, vì ${R.e} · ${R.d} = ${R.e * R.d} = ${(R.e * R.d - 1) / R.phi} · ${R.phi} + 1.</li>
      </ol>
      <p>Công bố <b>khóa công khai</b> (<i>n</i>, <i>e</i>) = (${R.n}, ${R.e}). Giữ bí mật <b>khóa riêng</b> <i>d</i> = ${R.d}.</p>
      <p><b>Mã hóa</b> một thông điệp <i>m</i> &lt; <i>n</i>: ${t("c = m^e \\bmod n")}. Với <i>m</i> = ${R.m}: ${t(`${R.m}^{${R.e}} \\bmod ${R.n} = ${R.c}`)}.</p>
      <p><b>Giải mã:</b> ${t("m = c^d \\bmod n")}: ${t(`${R.c}^{${R.d}} \\bmod ${R.n} = ${R.back}`)}, lại ra thông điệp ban đầu.</p>
      <p>Nó hoạt động vì ${t("ed \\equiv 1 \\pmod{\\varphi}")}, và định lý Fermat (dạng của Euler) làm cho ${t("m^{ed} \\equiv m \\pmod n")}. Để tìm <i>d</i>, kẻ tấn công cần φ, mà muốn có φ thì cần <i>p</i> và <i>q</i>. Ở đây ai cũng phân tích được ${R.n}; khóa thật dùng các số nguyên tố dài hàng trăm chữ số, với chúng thì chưa có phương pháp nào đã biết trên máy tính thông thường hoàn thành trong thời gian hữu ích.</p>`,
    cam: cam('rsa'), lit: 'keys', look: {}, scene: 'rsa',
    fig: "Một thông điệp qua RSA",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  clock: { text: "Các số nguyên mod 12: mười hai số dư xếp thành vòng tròn, nên đếm quá 12 thì quay vòng lại.", facts: () => [['residues', 12]] },
  hand: { text: `Kim di chuyển ${M.ADD} giờ từ ${M.START}.`, facts: () => [[`${M.START} + ${M.ADD}`, `${M.START + M.ADD} ≡ ${M.END}`]] },
  sieve: { text: `Các số từ 1 đến ${M.SIEVE_N}. Các bội của ${M.SIEVERS.join(', ')} lần lượt bị gạch; những số còn lại (xanh lam) là số nguyên tố.`, facts: () => [['primes', M.PRIMES.length], ["sàng các số nguyên tố", M.SIEVERS.join(', ')]] },
  rect: { text: `Một hình chữ nhật ${M.GA} nhân ${M.GB}: các cạnh của nó là hai số.`, facts: () => [['gcd', M.GCD], ['lcm', M.LCM]] },
  squares: { text: "Các hình vuông lớn nhất vừa vào, được cắt đi cắt lại. Kích thước hình vuông cuối cùng chia hết mọi kích thước trước nó.", facts: s => [["số hình vuông đã cắt", M.gcdAt(at(s, 'gcd')).k], ["cạnh cuối", M.GCD]] },
  modTable: { text: "Các tích a · b mod 7 với a, b = 1 đến 6. Mỗi hàng chứa 1 đến 6 đúng một lần, nên mỗi số đều có nghịch đảo.", facts: s => { const r = M.tableAt(at(s, 'table')).r + 1; return [['row', r], ['inverse', M.inverse(r, M.P7)]]; } },
  residues: { text: "Các số dư 0 đến 6 mod 7.", facts: () => [['modulus', M.P7]] },
  powers: { text: `Các lũy thừa của ${M.BASE} mod ${M.P7}: mỗi bước nhân với ${M.BASE}. Sau ${M.P7 - 1} bước lũy thừa bằng 1, đúng như định lý Fermat nói.`, facts: s => { const k = Math.max(1, M.powersAt(at(s, 'powers')).k); return [['power', `3^${k} ≡ ${M.POWERS[k - 1]}`]]; } },
  message: { text: "Thông điệp, được mã hóa thành một số nhỏ hơn n.", facts: () => [['m', R.m]] },
  keys: { text: "Khóa công khai (n, e) dùng để mã hóa; khóa riêng d dùng để giải mã. d là nghịch đảo của e mod (p − 1)(q − 1).", facts: () => [['n', `${R.p} × ${R.q} = ${R.n}`], ['e', R.e], ['d', R.d]] },
  cipher: { text: "Bản mã: thứ mà kẻ nghe lén nhìn thấy.", facts: () => [['c', R.c]] },
};
