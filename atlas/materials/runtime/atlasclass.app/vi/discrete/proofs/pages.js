// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const [m7, m5] = M.ODD;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Chứng minh và quy nạp", sub: "vì sao kiểm tra các ví dụ là chưa đủ",
    body: `
      <p class="lede">Năm 1772, Leonhard Euler nhận thấy ${t("n^2 + n + 41")} cho một số nguyên tố với <i>n</i> = 0, 1, 2, 3, … Hình vẽ mỗi giá trị thành một cột, màu xanh lam khi nó còn là số nguyên tố.</p>
      <p>Nó vẫn là số nguyên tố với 40 giá trị liên tiếp, <i>n</i> = 0 đến ${M.FIRST_FAIL - 1}. Rồi tại <i>n</i> = ${M.FIRST_FAIL} nó cho ${M.FAIL_VAL} = ${M.FAIL_ROOT} × ${M.FAIL_ROOT}. (Nó buộc phải sai đến lúc đó: tại <i>n</i> = 40 công thức là 40 · 41 + 41 = 41 · 41.)</p>
      <p>Bốn mươi ví dụ xác nhận không làm cho khẳng định “luôn là số nguyên tố” trở thành đúng. Một <b>chứng minh</b> là một lập luận cho thấy một mệnh đề đúng trong mọi trường hợp, được xây dựng từ các định nghĩa, tiên đề và những mệnh đề đã được chứng minh, mỗi bước theo sau một quy tắc suy luận (Chương 1).</p>
      <p>Chương này là một bộ công cụ các phương pháp chứng minh: chứng minh trực tiếp (2.1), chứng minh bằng phản đảo và phản chứng (2.2), quy nạp toán học (2.3) và quy nạp mạnh (2.4), và cách một phép quy nạp có thể sai (2.5).</p>`,
    cam: cam('open'), lit: 'bars', look: {}, scene: 'open',
    fig: "Số nguyên tố, số nguyên tố, số nguyên tố … không phải số nguyên tố",
  },
  {
    kicker: '2.1', title: "Chứng minh trực tiếp", sub: "từ giả thiết, từng bước, đến kết luận",
    body: `
      <p class="lede">Để chứng minh trực tiếp <i>p</i> → <i>q</i>, giả sử <i>p</i> và dùng các định nghĩa cùng các sự kiện đã biết để đi đến <i>q</i>.</p>
      <p>Các định nghĩa mang chứng minh đi. Một số nguyên <i>n</i> là <b>chẵn</b> nếu ${t("n = 2k")} với một số nguyên <i>k</i> nào đó, và là <b>lẻ</b> nếu ${t("n = 2k + 1")}.</p>
      <p><b>Khẳng định.</b> Tổng của hai số nguyên lẻ là số chẵn.</p>
      <p><b>Chứng minh.</b> Giả sử các số nguyên lẻ là ${t("2a + 1")} và ${t("2b + 1")}, với <i>a</i> và <i>b</i> là các số nguyên. Khi đó</p>
      <div class="eq">${tex(String.raw`(2a + 1) + (2b + 1) = 2a + 2b + 2 = 2(a + b + 1).`)}</div>
      <p>Vì ${t("a + b + 1")} là một số nguyên, tổng là số chẵn. ∎</p>
      <p>Hình vẽ nó cho ${m7} và ${m5}: mỗi số lẻ là các cặp đơn vị thừa ra một (màu đỏ). Ghép lại, hai phần thừa tạo thành thêm một cặp: ${m7} + ${m5} = ${M.SUM} = 2 · ${M.SUM / 2}. Hình vẽ là một trường hợp; phép đại số bao quát mọi <i>a</i> và <i>b</i> cùng lúc.</p>
      <p>Hãy chú ý các tên gọi: hai chữ cái <i>khác nhau</i>, <i>a</i> và <i>b</i>. Viết cả hai số lẻ là ${t("2k + 1")} sẽ ngầm giả định chúng bằng nhau, và chỉ chứng minh được rằng ${t("n + n")} là số chẵn.</p>`,
    cam: cam('direct'), lit: 'odds', look: {}, scene: 'direct',
    fig: "Lẻ cộng lẻ",
  },
  {
    kicker: '2.2', title: "Phản đảo và phản chứng", sub: "chứng minh một mệnh đề qua mặt khác của nó",
    body: `
      <p class="lede">Khi chứng minh trực tiếp bế tắc, có hai phương pháp gián tiếp giúp ích.</p>
      <p><b>Chứng minh bằng phản đảo.</b> Vì <i>p</i> → <i>q</i> ≡ ¬<i>q</i> → ¬<i>p</i> (1.2), hãy chứng minh mệnh đề thứ hai thay thế. <b>Khẳng định:</b> nếu ${t('n^2')} là số chẵn thì <i>n</i> là số chẵn. <b>Chứng minh:</b> giả sử <i>n</i> là số lẻ, ${t("n = 2k + 1")}. Khi đó ${t("n^2 = 4k^2 + 4k + 1 = 2(2k^2 + 2k) + 1")} là số lẻ. Vậy <i>n</i> lẻ cho ${t('n^2')} lẻ, đó chính là mệnh đề phản đảo. ∎</p>
      <p><b>Chứng minh bằng phản chứng.</b> Giả sử mệnh đề sai và suy ra một điều không thể xảy ra. <b>Khẳng định:</b> ${t(String.raw`\sqrt{2}`)} là số vô tỉ. <b>Chứng minh:</b> giả sử ${t(String.raw`\sqrt{2} = a/b`)} ở dạng tối giản. Khi đó ${t("a^2 = 2b^2")}, nên ${t('a^2')} là số chẵn, nên <i>a</i> là số chẵn (khẳng định vừa chứng minh): ${t("a = 2c")}. Khi đó ${t("4c^2 = 2b^2")}, nên ${t("b^2 = 2c^2")} và <i>b</i> cũng là số chẵn. Cả hai cùng chẵn mâu thuẫn với dạng tối giản. ∎</p>
      <p><b>Chứng minh của Euclid rằng có vô hạn số nguyên tố</b> (Cơ sở, quyển IX, mệnh đề 20) là ví dụ kinh điển còn lại. Giả sử các số nguyên tố chỉ là ${t("p_1, \\dots, p_k")}. Đặt ${t("N = p_1 p_2 \\cdots p_k + 1")}. Chia <i>N</i> cho bất kỳ số nào trong ${t('p_i')} đều dư 1, nên không số nào chia hết <i>N</i>. Nhưng <i>N</i> &gt; 1 có một ước nguyên tố nào đó, mà ước đó không nằm trong danh sách: mâu thuẫn.</p>
      ${tbl(["các số nguyên tố đã dùng", "<i>N</i>", "các ước của <i>N</i>"], M.EUCLID.map(([k, N, f]) => [M.PRIMES.slice(0, k).join(', '), N, f.join(' × ')]))}
      <p>Lưu ý: bản thân <i>N</i> không nhất thiết là số nguyên tố. Với ${M.NOT_PRIME_K} số nguyên tố đầu tiên, ${M.EUCLID[M.NOT_PRIME_K - 1][1]} = ${M.EUCLID[M.NOT_PRIME_K - 1][2].join(' × ')}. Chứng minh chỉ cần các ước nguyên tố của <i>N</i> là mới.</p>`,
    cam: cam('contra'), lit: 'newPrime', look: {}, scene: 'contra',
    fig: "Các số nguyên tố của Euclid",
  },
  {
    kicker: '2.3', title: "Quy nạp toán học", sub: "một quân domino đầu tiên, và mỗi quân đổ vào quân kế tiếp",
    body: `
      <p class="lede">Để chứng minh một mệnh đề <i>P</i>(<i>n</i>) với mọi số nguyên <i>n</i> ≥ 1, <b>quy nạp</b> chứng minh hai điều:</p>
      <ul>
        <li><b>bước cơ sở:</b> <i>P</i>(1) đúng;</li>
        <li><b>bước quy nạp:</b> với mọi <i>k</i> ≥ 1, nếu <i>P</i>(<i>k</i>) đúng (<b>giả thiết quy nạp</b>) thì <i>P</i>(<i>k</i> + 1) đúng.</li>
      </ul>
      <p>Khi đó <i>P</i>(1) cho <i>P</i>(2), cho <i>P</i>(3), và cứ thế, như một hàng domino.</p>
      <p><b>Khẳng định.</b> ${t(String.raw`1 + 2 + \cdots + n = \dfrac{n(n+1)}{2}`)} với mọi <i>n</i> ≥ 1.</p>
      <p><b>Cơ sở.</b> ${t(String.raw`1 = \tfrac{1 \cdot 2}{2}`)}.</p>
      <p><b>Bước quy nạp.</b> Giả sử ${t(String.raw`1 + \cdots + k = \tfrac{k(k+1)}{2}`)}. Cộng ${t("k + 1")} vào cả hai vế:</p>
      <div class="eq">${tex(String.raw`1 + \cdots + k + (k+1) = \frac{k(k+1)}{2} + (k+1) = \frac{(k+1)(k+2)}{2},`)}</div>
      <p>đó là công thức cho ${t("k + 1")}. ∎</p>
      <p>Hình cho thấy vì sao công thức đúng. Tổng là một bậc thang gồm <i>n</i> cột. Một bậc thang thứ hai lật ngược khớp lên trên, tạo thành một hình chữ nhật <i>n</i> nhân <i>n</i> + 1, nên hai lần tổng là ${t('n(n+1)')}. Với <i>n</i> = ${M.NMAX}: 1 + 2 + … + ${M.NMAX} = ${M.NMAX} · ${M.NMAX + 1} / 2 = ${M.tri(M.NMAX)}. Cậu bé Gauss được kể là đã tìm ra 1 + … + 100 = ${M.tri(100)} theo cách này.</p>`,
    cam: cam('induct'), lit: 'copy', look: {}, scene: 'induct',
    fig: "Bậc thang, nhân đôi",
  },
  {
    kicker: '2.4', title: "Quy nạp mạnh", sub: "dựa vào mọi trường hợp trước, không chỉ trường hợp ngay trước",
    body: `
      <p class="lede">Trong <b>quy nạp mạnh</b>, bước quy nạp có thể giả sử <i>P</i>(<i>j</i>) với <i>mọi</i> <i>j</i> đến <i>k</i>, không chỉ <i>P</i>(<i>k</i>). Nó chứng minh cùng những mệnh đề như quy nạp thông thường, nhưng một số chứng minh cần lùi xa hơn.</p>
      <p><b>Khẳng định.</b> Mọi mức bưu phí từ ${M.FROM} xu trở lên đều có thể tạo bằng tem ${M.STAMPS[0]} xu và tem ${M.STAMPS[1]} xu.</p>
      <p><b>Cơ sở.</b> Bốn trường hợp, ${M.BASES.join(', ')}:</p>
      ${tbl(['cents', 'stamps'], M.BASES.map(n => [n, M.make(n).join(' + ')]))}
      <p><b>Bước quy nạp.</b> Cho <i>k</i> ≥ ${M.BASES.at(-1)}, và giả sử mọi mức từ ${M.FROM} đến <i>k</i> đều tạo được. Khi đó ${t("k + 1 - 4 = k - 3")} không nhỏ hơn ${M.FROM} và không lớn hơn <i>k</i>, nên tạo được; thêm một tem 4 xu để được ${t("k + 1")}. ∎</p>
      <p>Bước này lùi lại bốn trường hợp, đó là lý do cần bốn cơ sở. Trong hình, mỗi hàng từ ${M.FROM + 4} trở đi là hàng ở trên nó bốn hàng cộng thêm một tem 4 xu màu đỏ.</p>
      <p>Cận này là sát: ${M.LAST_GAP} xu không tạo được (và ${M.NO_WAY.slice(0, -1).join(', ')} cũng không). Quy nạp mạnh cũng là cách chứng minh rằng mọi số nguyên ≥ 2 đều là tích các số nguyên tố: <i>k</i> + 1 hoặc là số nguyên tố hoặc là tích của hai số nhỏ hơn, mỗi số được giả thiết bao quát.</p>`,
    cam: cam('strong'), lit: 'stampRows', look: {}, scene: 'strong',
    fig: "Bưu phí từ tem 4 xu và 5 xu",
  },
  {
    kicker: '2.5', title: "Khi quy nạp sai", sub: "mọi con ngựa đều cùng màu?",
    body: `
      <p class="lede">Một chứng minh quy nạp chỉ tốt bằng bước yếu nhất của nó. Chứng minh sai nổi tiếng của George Pólya cho thấy một bước có thể lặng lẽ thất bại với một giá trị của <i>k</i>.</p>
      <p><b>“Khẳng định.”</b> Trong một nhóm <i>n</i> con ngựa bất kỳ, tất cả đều cùng màu.</p>
      <p><b>“Cơ sở.”</b> Một con ngựa có cùng màu với chính nó. Đúng.</p>
      <p><b>“Bước.”</b> Lấy <i>k</i> + 1 con ngựa. <i>k</i> con đầu có cùng một màu theo giả thiết, và <i>k</i> con cuối cũng vậy. Hai nhóm chồng lên nhau, nên cả <i>k</i> + 1 con có chung một màu.</p>
      <p>Chỗ sai: hai nhóm có chung ${t("k - 1")} con ngựa. Với <i>k</i> + 1 = ${M.HMAX} chúng có chung ${M.overlap(M.HMAX)}, nhưng với <i>k</i> + 1 = 2 chúng <b>không có con nào chung</b>: con ngựa thứ nhất và con ngựa thứ hai là hai nhóm tách biệt, và không có gì liên kết màu của chúng. Bước từ 1 lên 2 thất bại, nên mọi quân domino sau đó không bao giờ bị đổ.</p>
      <p>Bài học: bước quy nạp phải đúng với <b>mọi</b> <i>k</i> từ cơ sở trở đi. Hãy kiểm tra bằng tay trường hợp nhỏ nhất của bước.</p>
      <p><b>Phản ví dụ</b> là cách khác để chỉ ra một khẳng định sai: một trường hợp mà nó thất bại, như <i>n</i> = ${M.FIRST_FAIL} đối với đa thức của Euler.</p>`,
    cam: cam('horses'), lit: 'overlap', look: {}, scene: 'horses',
    fig: "Bước từ 1 lên 2",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  bars: { text: "n² + n + 41 với n = 0 đến 40. Xanh lam: số nguyên tố. Cột đỏ là giá trị đầu tiên không phải số nguyên tố.", facts: s => { const k = M.openAt(at(s, 'open')).k; return [['n', k], ['value', M.euler(k)], ['prime', M.isPrime(M.euler(k)) ? 'yes' : 'no']]; } },
  odds: { text: `Hai số lẻ, ${m7} = 2·${M.halves(m7)} + 1 và ${m5} = 2·${M.halves(m5)} + 1, dưới dạng các cặp thừa ra một đơn vị. Hai phần thừa ghép thành một cặp.`, facts: () => [['sum', M.SUM], ['pairs', M.SUM / 2]] },
  primes: { text: "Một danh sách các số nguyên tố, được giả sử là tất cả.", facts: s => [["các số nguyên tố đã dùng", M.contraAt(at(s, 'contra')).k]] },
  euclidN: { text: "N = tích của các số nguyên tố trong danh sách, cộng 1. Mỗi số nguyên tố trong danh sách cho số dư 1, nên không số nào chia hết N.", facts: s => [['N', M.EUCLID[M.contraAt(at(s, 'contra')).k - 1][1]]] },
  newPrime: { text: "Một ước nguyên tố của N. Nó không thể nằm trong danh sách, nên danh sách chưa phải là tất cả các số nguyên tố.", facts: s => [['factors', M.EUCLID[M.contraAt(at(s, 'contra')).k - 1][2].join(' × ')]] },
  stairs: { text: "Tổng 1 + 2 + … + n dưới dạng một bậc thang gồm n cột.", facts: s => { const n = M.inductAt(at(s, 'induct')).n; return [['n', n], ['sum', M.triSum(n)]]; } },
  copy: { text: "Cùng bậc thang đó được lật lại. Cùng với bậc thang thứ nhất, nó lấp đầy một hình chữ nhật n nhân (n + 1), nên hai lần tổng là n(n + 1).", facts: s => { const n = M.inductAt(at(s, 'induct')).n; return [['rectangle', `${n} × ${n + 1} = ${n * (n + 1)}`]]; } },
  stampRows: { text: `Bưu phí từ ${M.FROM} đến ${M.SROWS.at(-1)} xu. Bốn hàng đầu là các cơ sở; mỗi hàng sau thêm một tem 4 xu vào hàng ở trên nó bốn hàng.`, facts: () => [['bases', M.BASES.join(', ')], ["mức lớn nhất không tạo được", `${M.LAST_GAP}¢`]] },
  horses: { text: "Một hàng n + 1 con ngựa, chia thành n con đầu và n con cuối.", facts: s => [['horses', M.horsesAt(at(s, 'horses')).n1]] },
  overlap: { text: "Hai nhóm n con. Lập luận cần một con ngựa thuộc cả hai nhóm; với 2 con ngựa thì không có con nào.", facts: s => { const n1 = M.horsesAt(at(s, 'horses')).n1; return [['shared', M.overlap(n1)]]; } },
};
