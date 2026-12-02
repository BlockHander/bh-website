// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every point, key and signature comes from model.js (computed on the toy curve by ../crypto.js).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const at = (s, k) => M.T(s, k);
const pt = M.ptText;

export const PAGES = [
  {
    kicker: "Chương 2", title: "Khóa và chữ ký", sub: "chứng minh bạn là ai mà không cần mật khẩu",
    body: `
      <p class="lede">Trên blockchain, một tài khoản do ai giữ <b>khóa riêng</b> của nó kiểm soát. Không có ngân hàng để gọi và không có việc đặt lại mật khẩu. Chi tiêu nghĩa là tạo ra một <b>chữ ký số</b> mà chỉ khóa riêng mới làm được.</p>
      <p>Mỗi khóa riêng <i>d</i> (một số ngẫu nhiên ${M.KEY_BYTES * 8} bit) có một <b>khóa công khai</b> <i>Q</i> tương ứng, được tính từ nó. Tính <i>Q</i> từ <i>d</i> thì dễ; lấy lại <i>d</i> từ <i>Q</i> thì bất khả thi. Vì vậy <i>Q</i> có thể được công bố còn <i>d</i> giữ bí mật.</p>
      <p>Ký là kết hợp một thông điệp với <i>d</i>. Ai có thông điệp, chữ ký và <i>Q</i> đều kiểm tra được, mà không biết <i>d</i>. Đổi thông điệp một ký tự và chữ ký cũ sẽ không còn đúng.</p>
      <p>Chương này xây dựng phần số học đằng sau: đường cong elliptic trên các số thực (2.2) và trên một trường hữu hạn (2.3), chữ ký ECDSA (2.4), sai lầm làm lộ khóa (2.5), và cách một khóa công khai trở thành địa chỉ (2.6) và một khóa trở thành cụm từ khôi phục (2.7). Mục 2.1 trình bày ý tưởng của mật mã khóa công khai.</p>`,
    cam: { target: [ST.pair, 1.0, 0], az: -4, el: 30, dist: 60 }, lit: 'privkey', look: {}, scene: 'pair',
    fig: "Một cặp khóa, một chữ ký, một lần kiểm tra",
  },
  {
    kicker: '2.1', title: "Mật mã khóa công khai", sub: "hai khóa, một bí mật",
    body: `
      <p class="lede">Trong mật mã <b>đối xứng</b>, hai bên dùng chung một khóa bí mật. Cách đó dùng được cho hai người bạn, không dùng được cho một mạng lưới người lạ. Mật mã <b>khóa công khai</b> (bất đối xứng) cho mỗi người dùng hai khóa.</p>
      ${tbl(['', "dùng khóa riêng", "dùng khóa công khai"], [["<b>chữ ký</b>", 'sign', 'verify'], ["<b>mã hóa</b>", 'decrypt', 'encrypt']])}
      <p>Whitfield Diffie và Martin Hellman công bố ý tưởng năm 1976; RSA (Rivest, Shamir, Adleman) theo sau năm 1977. Mật mã đường cong elliptic, do Neal Koblitz và Victor Miller đề xuất độc lập năm 1985, đạt cùng mức an toàn với khóa nhỏ hơn nhiều.</p>
      <p>Blockchain dùng khóa công khai cho <b>chữ ký</b>, không phải mã hóa: giao dịch là công khai, và điều quan trọng là chứng minh chủ sở hữu đã cho phép chúng. Một lược đồ chữ ký phải <b>không thể giả mạo</b>: thấy nhiều thông điệp đã ký không được giúp ai ký được một thông điệp mới.</p>
      <p>Bitcoin và Ethereum đều dùng đường cong <b>secp256k1</b>. Bitcoin ký bằng ECDSA, và từ bản nâng cấp Taproot tháng 11 năm 2021 còn ký bằng chữ ký Schnorr (BIP 340).</p>`,
    cam: { target: [ST.pair, 1.0, 0], az: 18, el: 38, dist: 64 }, lit: 'verifier', look: {}, scene: 'pair',
    fig: "Ký bằng khóa riêng, kiểm tra bằng khóa công khai",
  },
  {
    kicker: '2.2', title: "Cộng các điểm trên một đường cong", sub: "y² = x³ + 7 trên các số thực",
    body: `
      <p class="lede">Một <b>đường cong elliptic</b> ở đây là tập các điểm thỏa <i>y</i>² = <i>x</i>³ + <i>ax</i> + <i>b</i>. secp256k1 dùng <i>a</i> = 0, <i>b</i> = ${M.B}. Các điểm của nó có thể được <b>cộng</b>, theo một quy tắc thuần hình học.</p>
      <p>Vẽ đường thẳng qua <i>P</i> và <i>Q</i>. Một đường bậc ba cắt một đường thẳng tại ba điểm, nên đường thẳng cắt đường cong thêm một điểm nữa. Lấy đối xứng điểm thứ ba đó qua trục <i>x</i>: kết quả là <i>P</i> + <i>Q</i>.</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{y_Q - y_P}{x_Q - x_P},\quad x_R = \lambda^2 - x_P - x_Q,\quad y_R = \lambda(x_P - x_R) - y_P`)}</div>
      <p>Để cộng một điểm với chính nó, dùng tiếp tuyến thay thế (λ = 3<i>x</i>²/2<i>y</i>). Một đường thẳng đứng không cắt đường cong tại điểm thứ ba nào; tổng của nó là một <b>điểm ở vô cực</b> đặc biệt, <i>O</i>, đóng vai trò số không.</p>
      <p>Với quy tắc này các điểm lập thành một <b>nhóm</b>: phép cộng có tính kết hợp, <i>O</i> là phần tử đơn vị, và mỗi điểm (<i>x</i>, <i>y</i>) có một phần tử nghịch đảo (<i>x</i>, −<i>y</i>). Cộng một điểm với chính nó <i>k</i> lần cho <b><i>k</i>·<i>P</i></b>.</p>`,
    cam: { target: [ST.real, 6.6, -1], az: 0, el: 4, dist: 44 }, lit: 'sum', look: {}, scene: 'real',
    fig: "Quy tắc dây cung: P + Q",
  },
  {
    kicker: '2.3', title: "Đường cong trên một trường hữu hạn", sub: "cùng quy tắc, theo mod p",
    body: `
      <p class="lede">Mật mã cần số học chính xác, nên đường cong được lấy <b>theo modulo một số nguyên tố</b> <i>p</i>: <i>x</i> và <i>y</i> là các số nguyên từ 0 đến <i>p</i> − 1, và các công thức cộng giống hệt được tính theo mod <i>p</i>.</p>
      <p>Hình dùng <i>p</i> = ${M.FP}. Đường cong <i>y</i>² ≡ <i>x</i>³ + 7 (mod ${M.FP}) có ${M.NPTS} điểm, cộng với <i>O</i>: một nhóm ${M.ORDER} phần tử. Vì ${M.ORDER} là số nguyên tố, mọi điểm trừ <i>O</i> đều sinh ra cả nhóm. Lấy <i>G</i> = ${pt(M.G)}; thì <i>G</i>, 2<i>G</i>, 3<i>G</i>, … đi qua mọi điểm và trở về <i>O</i> tại ${M.GORD}<i>G</i>.</p>
      <p>Một <b>khóa riêng</b> là một số <i>d</i>; <b>khóa công khai</b> là <i>Q</i> = <i>d</i>·<i>G</i>. Ở đây <i>d</i> = ${M.PRIV} cho <i>Q</i> = ${pt(M.PUB)}. Các bước nhảy trông ngẫu nhiên, và khôi phục <i>d</i> từ <i>Q</i> là <b>bài toán logarit rời rạc</b>.</p>
      <p>Với ${M.ORDER} điểm bạn có thể thử từng <i>d</i>. Trên secp256k1, <i>p</i> = 2<sup>256</sup> − 2<sup>32</sup> − 977 và nhóm có khoảng ${M.N256_SCI} điểm; các cuộc tấn công tốt nhất được biết cần khoảng 2<sup>128</sup> bước. Tính xuôi <i>d</i>·<i>G</i> thì nhanh (bằng cách nhân đôi và cộng, vài trăm phép toán trên điểm); đi ngược lại thì không.</p>`,
    cam: { target: [ST.field, 6.9, -1], az: 0, el: 4, dist: 42 }, lit: 'hops', look: {}, scene: 'field',
    fig: `k·G nhảy giữa các điểm theo mod ${M.FP}`,
  },
  {
    kicker: '2.4', title: "ECDSA", sub: "ký và xác minh, từng bước",
    body: `
      <p class="lede">Thuật toán <b>chữ ký số đường cong elliptic</b> ký giá trị băm <i>z</i> của một thông điệp bằng khóa riêng <i>d</i>, dùng một số ngẫu nhiên bí mật mới, là <b>nonce</b> <i>k</i>. Mọi phép tính trên các số đều theo mod <i>n</i>, cỡ của nhóm.</p>
      <div class="eq">${tex(String.raw`R = k\cdot G,\quad r = x_R \bmod n,\quad s = k^{-1}(z + r\,d) \bmod n`)}</div>
      <p>Chữ ký là cặp (<i>r</i>, <i>s</i>). Để xác minh bằng khóa công khai <i>Q</i>, tính</p>
      <div class="eq">${tex(String.raw`u_1 = z\,s^{-1},\quad u_2 = r\,s^{-1},\quad X = u_1 G + u_2 Q`)}</div>
      <p>và chấp nhận nếu <i>x</i><sub>X</sub> mod <i>n</i> = <i>r</i>. Nó đúng vì <i>u</i><sub>1</sub><i>G</i> + <i>u</i><sub>2</sub><i>dG</i> = <i>s</i><sup>−1</sup>(<i>z</i> + <i>rd</i>)<i>G</i> = <i>kG</i> = <i>R</i>.</p>
      <p>Trong hình (<i>n</i> = ${M.n}), “${esc(M.MSG)}” băm ra <i>z</i> = ${M.SIG.z}. Với <i>d</i> = ${M.PRIV} và <i>k</i> = ${M.NONCE}, chữ ký là (${M.SIG.r}, ${M.SIG.s}), và phép kiểm tra cho <i>X</i> = ${pt(M.VER.X)} = <i>R</i>. Cùng chữ ký đó trên “${esc(M.FORGED)}” sẽ sai: <i>z</i> của nó là ${M.VER_FORGED.z}, và <i>X</i> rơi chỗ khác.</p>`,
    cam: { target: [ST.ecdsa, 3.2, -1], az: 0, el: 6, dist: 60 }, lit: 'working', look: {}, scene: 'ecdsa',
    fig: "Một chữ ký ECDSA, được tạo và kiểm tra",
  },
  {
    kicker: '2.5', title: "Đừng bao giờ dùng lại nonce", sub: "hai chữ ký, một khóa bị lộ",
    body: `
      <p class="lede">ECDSA chỉ bí mật được bằng nonce của nó. Nếu cùng một <i>k</i> ký hai thông điệp khác nhau, ai cũng có thể giải ra khóa riêng.</p>
      <p>Cùng <i>k</i> nghĩa là cùng <i>R</i>, nên cả hai chữ ký có chung <i>r</i>, một dấu hiệu lộ liễu. Trừ hai phương trình <i>s</i><sub>1</sub><i>k</i> = <i>z</i><sub>1</sub> + <i>rd</i> và <i>s</i><sub>2</sub><i>k</i> = <i>z</i><sub>2</sub> + <i>rd</i> sẽ khử được <i>d</i>:</p>
      <div class="eq">${tex(String.raw`k = \frac{z_1 - z_2}{s_1 - s_2},\qquad d = \frac{s_1 k - z_1}{r} \pmod n`)}</div>
      ${pre(M.REUSE_LINES.map(([a, b]) => `${a.padEnd(26)} ${b}`), { r: [M.REUSE_LINES.length - 1] })}
      <p>Trong hình, Alice ký “${esc(M.MSG)}” và “${esc(M.MSG2)}” đều với <i>k</i> = ${M.NONCE}. Phép đại số cho lại <i>k</i> = ${M.K_REC} và <i>d</i> = ${M.D_REC}, khóa riêng thật của cô.</p>
      <p>Đây không phải giả thuyết: năm 2010 các nhà nghiên cứu chỉ ra rằng Sony đã ký phần mềm PlayStation 3 với cùng một nonce mỗi lần, và khôi phục được khóa ký của họ. Ví hiện đại tạo <i>k</i> theo cách xác định từ khóa và thông điệp (RFC 6979), nên nó không bao giờ lặp lại với các thông điệp khác nhau.</p>`,
    cam: { target: [ST.reuse, 2.2, 0], az: 0, el: 16, dist: 52 }, lit: 'recover', look: {}, scene: 'reuse',
    fig: "Dùng cùng nonce hai lần làm lộ khóa",
  },
  {
    kicker: '2.6', title: "Từ khóa công khai đến địa chỉ", sub: "băm nó, rút ngắn nó, kiểm tra nó",
    body: `
      <p class="lede">Một <b>địa chỉ</b> là một mã định danh ngắn suy ra từ khóa công khai bằng cách băm. Mọi người trả tiền đến nó; chỉ khóa riêng tương ứng mới chi tiêu được từ nó.</p>
      ${tbl(["Bitcoin (P2PKH kế thừa)", 'size'], M.BTC_STEPS.map(([a, b, c], i) => [`${esc(a)}: ${esc(c)}`, `${i === M.BTC_STEPS.length - 1 ? `tối đa ${b} ký tự` : `${b} bytes`}`]))}
      <p>Khóa công khai nén dài ${M.PUB_COMPRESSED} byte (điểm đầy đủ là ${M.PUB_FULL}). Băm bằng SHA-256 rồi RIPEMD-160 cho ra <b>giá trị băm khóa công khai</b> 20 byte. Thêm một byte phiên bản và một <b>tổng kiểm</b> 4 byte, rồi <b>Base58</b> (các chữ số và chữ cái trừ 0, O, I và l, vì trông giống nhau) viết nó ra. Một địa chỉ gõ sai sẽ không qua được tổng kiểm thay vì gửi coin vào hư không.</p>
      ${tbl(["Ethereum", 'size'], M.ETH_STEPS.map(([a, b, c], i) => [`${esc(a)}: ${esc(c)}`, `${b} ${i === M.ETH_STEPS.length - 1 ? 'characters' : 'bytes'}`]))}
      <p>Ethereum băm khóa công khai ${M.ETH_STEPS[0][1]} byte bằng Keccak-256 và giữ 20 byte cuối, viết thành <code>0x</code> và 40 chữ số hex.</p>
      <p>Băm khóa còn có một lợi ích thêm: cho đến khi chủ sở hữu chi lần đầu, bản thân khóa công khai chưa nằm trên chuỗi, chỉ có giá trị băm của nó.</p>`,
    cam: { target: [ST.addr, 1.2, 1.0], az: -4, el: 50, dist: 84 }, lit: 'btc', look: {}, scene: 'addr',
    fig: "Một khóa công khai được băm thành địa chỉ",
  },
  {
    kicker: '2.7', title: "Cụm từ khôi phục", sub: "một khóa riêng bạn có thể viết ra giấy",
    body: `
      <p class="lede">Ví biến tính ngẫu nhiên thành một danh sách từ (BIP 39), để một người có thể sao lưu mọi khóa trong ví ra giấy.</p>
      <p>Bắt đầu từ ${M.ENT} bit <b>entropy</b> ngẫu nhiên. Thêm một tổng kiểm: ${M.CS} bit đầu (${M.ENT} ÷ 32) của SHA-256 của entropy. ${M.ENT + M.CS} bit được cắt thành ${M.WORDS} nhóm ${M.WORD_BITS} bit, và mỗi nhóm, một số từ 0 đến ${M.WORDLIST - 1}, chọn một từ trong một danh sách cố định gồm ${M.WORDLIST} từ.</p>
      ${pre([`entropy   ${M.ENT_HEX}`, `checksum  ${M.CHECK_BITS}`, `indices   ${M.WORD_IDX.join(' ')}`], { r: [1] })}
      <p>Ví dụ trong hình (tự dựng, không phải ví của ai) cho các chỉ số từ ở trên. 256 bit entropy cộng 8 bit tổng kiểm thì tạo thành 24 từ.</p>
      <p>Cụm từ được biến thành một seed (PBKDF2 với SHA-512, 2,048 vòng), và seed thành bao nhiêu khóa riêng ví cần. Ai thấy cụm từ này kiểm soát tất cả, vì vậy nó không bao giờ được gõ vào một trang web.</p>`,
    cam: { target: [ST.seed, 0.4, -0.6], az: -4, el: 50, dist: 46 }, lit: 'checksum', look: {}, scene: 'seed',
    fig: `${M.ENT} bit và một tổng kiểm, cắt thành ${M.WORDS} từ`,
  },
];

export const PLATES = {
  privkey: { text: `Khóa riêng: một số ngẫu nhiên từ 1 đến n − 1. Ai biết nó thì kiểm soát tài khoản.`, facts: () => [['size', `${M.KEY_BYTES * 8} bits`], ["chia sẻ với", 'nobody']] },
  pubkey: { text: "Khóa công khai: khóa riêng nhân với điểm sinh. An toàn để công bố.", facts: () => [['compressed', `${M.PUB_COMPRESSED} bytes`], ['full', `${M.PUB_FULL} bytes`]] },
  signer: { text: "Ký: giá trị băm của thông điệp và khóa riêng (cùng một nonce bí mật) tạo nên chữ ký.", facts: () => [['message', esc(M.MSG)]] },
  verifier: { text: "Xác minh: ai có thông điệp, chữ ký và khóa công khai đều kiểm tra được.", facts: s => [['status', M.pairAt(at(s, 'pair')).check > 0.9 ? 'valid' : 'waiting']] },
  realcurve: { text: `y² = x³ + ${M.B} trên các số thực: hình dạng làm nền cho phiên bản trên trường hữu hạn.`, facts: () => [['a', 0], ['b', M.B]] },
  chord: { text: "Một đường thẳng qua hai điểm của đường cong cắt nó tại đúng một điểm nữa.", facts: s => [["hệ số góc λ", M.realAt(at(s, 'real')).l.toFixed(3)]] },
  pq: { text: "Hai điểm đang được cộng.", facts: s => { const r = M.realAt(at(s, 'real')); return [['P', `(${r.P[0].toFixed(2)}, ${r.P[1].toFixed(2)})`], ['Q', `(${r.Q[0].toFixed(2)}, ${r.Q[1].toFixed(2)})`]]; } },
  sum: { text: "P + Q: điểm thứ ba trên đường thẳng, lấy đối xứng qua trục x.", facts: s => { const r = M.realAt(at(s, 'real')); return [["P + Q", `(${r.sum[0].toFixed(2)}, ${r.sum[1].toFixed(2)})`]]; } },
  points: { text: `Mọi (x, y) với y² ≡ x³ + 7 (mod ${M.FP}).`, facts: () => [['points', M.NPTS], ["cỡ nhóm", `${M.ORDER} (kể cả O)`]] },
  gen: { text: "Điểm sinh: mọi người dùng cùng một điểm. Các bội của nó chạy qua cả nhóm.", facts: () => [['G', pt(M.G)], ['order', M.GORD]] },
  hops: { text: "k·G dựng bằng cách cộng lặp. Mỗi bước nhảy đáp xuống một nơi trông không liên quan đến nơi trước.", facts: s => { const k = M.fieldAt(at(s, 'field')).k; return [['k', k], ['k·G', pt(M.MULTS[k])]]; } },
  pubpt: { text: "Khóa công khai Q = d·G. Tìm d từ Q là bài toán logarit rời rạc.", facts: () => [["d (bí mật)", M.PRIV], ['Q', pt(M.PUB)]] },
  working: { text: "ECDSA trên đường cong đồ chơi: mọi số dưới đây đều được tính, mod n.", facts: () => [['n', M.n], ['z', M.SIG.z], ["(r, s)", `(${M.SIG.r}, ${M.SIG.s})`]] },
  sigpts: { text: "Các điểm liên quan: G, khóa công khai Q, điểm nonce R, và X của bên xác minh, phải bằng R.", facts: () => [['R', pt(M.SIG.R)], ['X', pt(M.VER.X)]] },
  sigtok: { text: "Chữ ký đi cùng giao dịch.", facts: () => [['r', M.SIG.r], ['s', M.SIG.s]] },
  twosigs: { text: "Hai chữ ký của cùng một khóa với cùng một nonce: r giống hệt làm lộ ra điều đó.", facts: () => [["r, cả hai", M.SIG.r], ["s₁, s₂", `${M.SIG.s}, ${M.SIG2.s}`]] },
  recover: { text: "Hai phương trình tuyến tính theo k và d, giải theo mod n.", facts: () => [['k', M.K_REC], ['d', M.D_REC]] },
  leaked: { text: "Khóa riêng, khôi phục từ dữ liệu công khai. Mọi đồng coin nó kiểm soát giờ có thể bị lấy đi.", facts: () => [['d', M.D_REC]] },
  btc: { text: "Địa chỉ kế thừa của Bitcoin: SHA-256, rồi RIPEMD-160, một byte phiên bản, một tổng kiểm, Base58.", facts: () => M.BTC_STEPS.map(([a, b]) => [esc(a), b]) },
  eth: { text: "Địa chỉ của Ethereum: 20 byte cuối của giá trị băm Keccak-256 của khóa công khai.", facts: () => M.ETH_STEPS.map(([a, b]) => [esc(a), b]) },
  entropy: { text: `${M.ENT} bit ngẫu nhiên: bí mật mà mọi thứ khác được suy ra từ đó.`, facts: () => [['hex', M.ENT_HEX.slice(0, 16) + '…']] },
  checksum: { text: `${M.CS} bit đầu của SHA-256(entropy): một từ gõ sai thường bị phát hiện.`, facts: () => [['bits', M.CHECK_BITS]] },
  words: { text: `${M.WORDS} nhóm ${M.WORD_BITS} bit, mỗi nhóm là chỉ số của một từ trong danh sách ${M.WORDLIST} từ.`, facts: s => [['shown', `${M.seedAt(at(s, 'seed')).words} of ${M.WORDS}`]] },
};
