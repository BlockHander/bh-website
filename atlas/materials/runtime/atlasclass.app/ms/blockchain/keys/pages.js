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
    kicker: "Bab 2", title: "Kunci dan tandatangan", sub: "membuktikan siapa anda tanpa kata laluan",
    body: `
      <p class="lede">Pada blockchain, sesebuah akaun dikawal oleh sesiapa yang memegang <b>kunci peribadi</b>nya. Tiada bank untuk dihubungi dan tiada tetapan semula kata laluan. Membelanjakan bermaksud menghasilkan <b>tandatangan digital</b> yang hanya boleh dibuat oleh kunci peribadi.</p>
      <p>Setiap kunci peribadi <i>d</i> (nombor rawak ${M.KEY_BYTES * 8} bit) mempunyai <b>kunci awam</b> <i>Q</i> yang sepadan, yang dikira daripadanya. Mengira <i>Q</i> daripada <i>d</i> adalah mudah; mendapatkan semula <i>d</i> daripada <i>Q</i> adalah mustahil dilakukan. Jadi <i>Q</i> boleh diterbitkan sementara <i>d</i> kekal rahsia.</p>
      <p>Menandatangani menggabungkan mesej dengan <i>d</i>. Sesiapa yang memegang mesej, tandatangan dan <i>Q</i> boleh menyemaknya, tanpa mengetahui <i>d</i>. Ubah mesej sebanyak satu aksara dan tandatangan lama gagal.</p>
      <p>Bab ini membina aritmetik di sebaliknya: lengkung eliptik atas nombor nyata (2.2) dan atas medan terhingga (2.3), tandatangan ECDSA (2.4), kesilapan yang membocorkan kunci (2.5), dan bagaimana kunci awam menjadi alamat (2.6) dan kunci menjadi frasa pemulihan (2.7). Seksyen 2.1 menerangkan idea kriptografi kunci awam.</p>`,
    cam: { target: [ST.pair, 1.0, 0], az: -4, el: 30, dist: 60 }, lit: 'privkey', look: {}, scene: 'pair',
    fig: "Sepasang kunci, satu tandatangan, satu semakan",
  },
  {
    kicker: '2.1', title: "Kriptografi kunci awam", sub: "dua kunci, satu rahsia",
    body: `
      <p class="lede">Dalam kriptografi <b>simetri</b>, kedua-dua pihak berkongsi satu kunci rahsia. Ini berjaya untuk dua sahabat, tetapi tidak untuk rangkaian orang yang tidak saling mengenali. Kriptografi <b>kunci awam</b> (tak simetri) memberi setiap pengguna dua kunci.</p>
      ${tbl(['', "menggunakan kunci peribadi", "menggunakan kunci awam"], [["<b>tandatangan</b>", 'sign', 'verify'], ["<b>penyulitan</b>", 'decrypt', 'encrypt']])}
      <p>Whitfield Diffie dan Martin Hellman menerbitkan idea itu pada 1976; RSA (Rivest, Shamir, Adleman) menyusul pada 1977. Kriptografi lengkung eliptik, yang dicadangkan secara bebas oleh Neal Koblitz dan Victor Miller pada 1985, memperoleh keselamatan yang sama daripada kunci yang jauh lebih kecil.</p>
      <p>Blockchain menggunakan kunci awam untuk <b>tandatangan</b>, bukan penyulitan: transaksi bersifat awam, dan yang penting ialah membuktikan bahawa pemiliknya telah membenarkannya. Skim tandatangan mesti <b>tidak boleh dipalsukan</b>: melihat banyak mesej bertandatangan tidak boleh membolehkan sesiapa menandatangani yang baharu.</p>
      <p>Bitcoin dan Ethereum kedua-duanya menggunakan lengkung <b>secp256k1</b>. Bitcoin menandatangani dengan ECDSA, dan sejak peningkatan Taproot pada November 2021 juga dengan tandatangan Schnorr (BIP 340).</p>`,
    cam: { target: [ST.pair, 1.0, 0], az: 18, el: 38, dist: 64 }, lit: 'verifier', look: {}, scene: 'pair',
    fig: "Tandatangan dengan kunci peribadi, semak dengan kunci awam",
  },
  {
    kicker: '2.2', title: "Menambah titik pada lengkung", sub: "y² = x³ + 7 atas nombor nyata",
    body: `
      <p class="lede"><b>Lengkung eliptik</b> di sini ialah set titik dengan <i>y</i>² = <i>x</i>³ + <i>ax</i> + <i>b</i>. secp256k1 menggunakan <i>a</i> = 0, <i>b</i> = ${M.B}. Titiknya boleh <b>ditambah</b>, dengan peraturan yang geometri tulen.</p>
      <p>Lukis garis melalui <i>P</i> dan <i>Q</i>. Kubik bertemu garis pada tiga titik, jadi garis itu mengenai lengkung sekali lagi. Pantulkan titik ketiga itu pada paksi-<i>x</i>: hasilnya ialah <i>P</i> + <i>Q</i>.</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{y_Q - y_P}{x_Q - x_P},\quad x_R = \lambda^2 - x_P - x_Q,\quad y_R = \lambda(x_P - x_R) - y_P`)}</div>
      <p>Untuk menambah satu titik kepada dirinya sendiri, gunakan garis tangen sebaliknya (λ = 3<i>x</i>²/2<i>y</i>). Garis menegak tidak bertemu lengkung pada titik ketiga; hasil tambahnya ialah <b>titik di infiniti</b> yang khas, <i>O</i>, yang bertindak sebagai sifar.</p>
      <p>Dengan peraturan ini titik-titik itu membentuk <b>kumpulan</b>: penambahan bersekutuan, <i>O</i> ialah identiti, dan setiap titik (<i>x</i>, <i>y</i>) mempunyai songsangan (<i>x</i>, −<i>y</i>). Menambah satu titik kepada dirinya sendiri sebanyak <i>k</i> kali memberikan <b><i>k</i>·<i>P</i></b>.</p>`,
    cam: { target: [ST.real, 6.6, -1], az: 0, el: 4, dist: 44 }, lit: 'sum', look: {}, scene: 'real',
    fig: "Peraturan perentas: P + Q",
  },
  {
    kicker: '2.3', title: "Lengkung atas medan terhingga", sub: "peraturan yang sama, mod p",
    body: `
      <p class="lede">Kriptografi memerlukan aritmetik yang tepat, jadi lengkung diambil <b>modulo suatu nombor perdana</b> <i>p</i>: <i>x</i> dan <i>y</i> ialah nombor bulat dari 0 hingga <i>p</i> − 1, dan rumus penambahan yang sama dikira mod <i>p</i>.</p>
      <p>Rajah ini menggunakan <i>p</i> = ${M.FP}. Lengkung <i>y</i>² ≡ <i>x</i>³ + 7 (mod ${M.FP}) mempunyai ${M.NPTS} titik, tambah <i>O</i>: kumpulan berjumlah ${M.ORDER}. Oleh sebab ${M.ORDER} ialah nombor perdana, mana-mana titik selain <i>O</i> menjana keseluruhan kumpulan. Ambil <i>G</i> = ${pt(M.G)}; maka <i>G</i>, 2<i>G</i>, 3<i>G</i>, … melawat setiap titik dan kembali ke <i>O</i> pada ${M.GORD}<i>G</i>.</p>
      <p><b>Kunci peribadi</b> ialah nombor <i>d</i>; <b>kunci awam</b> ialah <i>Q</i> = <i>d</i>·<i>G</i>. Di sini <i>d</i> = ${M.PRIV} memberikan <i>Q</i> = ${pt(M.PUB)}. Lompatannya kelihatan rawak, dan memulihkan <i>d</i> daripada <i>Q</i> ialah <b>masalah logaritma diskret</b>.</p>
      <p>Dengan ${M.ORDER} titik, anda boleh mencuba setiap <i>d</i>. Pada secp256k1, <i>p</i> = 2<sup>256</sup> − 2<sup>32</sup> − 977 dan kumpulan itu mempunyai kira-kira ${M.N256_SCI} titik; serangan terbaik yang diketahui memerlukan kira-kira 2<sup>128</sup> langkah. Mengira <i>d</i>·<i>G</i> ke hadapan adalah pantas (dengan menggandakan dan menambah, beberapa ratus operasi titik); kembali ke belakang tidak.</p>`,
    cam: { target: [ST.field, 6.9, -1], az: 0, el: 4, dist: 42 }, lit: 'hops', look: {}, scene: 'field',
    fig: `k·G melompat antara titik mod ${M.FP}`,
  },
  {
    kicker: '2.4', title: "ECDSA", sub: "menandatangani dan mengesahkan, langkah demi langkah",
    body: `
      <p class="lede"><b>Elliptic Curve Digital Signature Algorithm</b> menandatangani hash <i>z</i> sesuatu mesej dengan kunci peribadi <i>d</i>, menggunakan nombor rawak rahsia yang baharu, iaitu <b>nonce</b> <i>k</i>. Semua aritmetik pada nombor ialah mod <i>n</i>, saiz kumpulan.</p>
      <div class="eq">${tex(String.raw`R = k\cdot G,\quad r = x_R \bmod n,\quad s = k^{-1}(z + r\,d) \bmod n`)}</div>
      <p>Tandatangan ialah pasangan (<i>r</i>, <i>s</i>). Untuk mengesahkan dengan kunci awam <i>Q</i>, kira</p>
      <div class="eq">${tex(String.raw`u_1 = z\,s^{-1},\quad u_2 = r\,s^{-1},\quad X = u_1 G + u_2 Q`)}</div>
      <p>dan terima jika <i>x</i><sub>X</sub> mod <i>n</i> = <i>r</i>. Ia berfungsi kerana <i>u</i><sub>1</sub><i>G</i> + <i>u</i><sub>2</sub><i>dG</i> = <i>s</i><sup>−1</sup>(<i>z</i> + <i>rd</i>)<i>G</i> = <i>kG</i> = <i>R</i>.</p>
      <p>Dalam rajah (<i>n</i> = ${M.n}), “${esc(M.MSG)}” di-hash kepada <i>z</i> = ${M.SIG.z}. Dengan <i>d</i> = ${M.PRIV} dan <i>k</i> = ${M.NONCE}, tandatangannya ialah (${M.SIG.r}, ${M.SIG.s}), dan semakan mendapati <i>X</i> = ${pt(M.VER.X)} = <i>R</i>. Tandatangan yang sama pada “${esc(M.FORGED)}” gagal: <i>z</i>nya ialah ${M.VER_FORGED.z}, dan <i>X</i> jatuh di tempat lain.</p>`,
    cam: { target: [ST.ecdsa, 3.2, -1], az: 0, el: 6, dist: 60 }, lit: 'working', look: {}, scene: 'ecdsa',
    fig: "Tandatangan ECDSA, dibuat dan disemak",
  },
  {
    kicker: '2.5', title: "Jangan sekali-kali guna semula nonce", sub: "dua tandatangan, satu kunci bocor",
    body: `
      <p class="lede">ECDSA hanya serahsia nonce-nya. Jika <i>k</i> yang sama menandatangani dua mesej berbeza, sesiapa sahaja boleh menyelesaikan kunci peribadi.</p>
      <p><i>k</i> yang sama bermakna <i>R</i> yang sama, jadi kedua-dua tandatangan berkongsi <i>r</i>, satu petunjuk. Menolak kedua-dua persamaan <i>s</i><sub>1</sub><i>k</i> = <i>z</i><sub>1</sub> + <i>rd</i> dan <i>s</i><sub>2</sub><i>k</i> = <i>z</i><sub>2</sub> + <i>rd</i> menghapuskan <i>d</i>:</p>
      <div class="eq">${tex(String.raw`k = \frac{z_1 - z_2}{s_1 - s_2},\qquad d = \frac{s_1 k - z_1}{r} \pmod n`)}</div>
      ${pre(M.REUSE_LINES.map(([a, b]) => `${a.padEnd(26)} ${b}`), { r: [M.REUSE_LINES.length - 1] })}
      <p>Dalam rajah, Alice menandatangani “${esc(M.MSG)}” dan “${esc(M.MSG2)}” kedua-duanya dengan <i>k</i> = ${M.NONCE}. Aljabar mengembalikan <i>k</i> = ${M.K_REC} dan <i>d</i> = ${M.D_REC}, kunci peribadi sebenarnya.</p>
      <p>Ini bukan andaian: pada 2010 penyelidik menunjukkan bahawa Sony menandatangani perisian PlayStation 3 dengan nonce yang sama setiap kali, lalu memulihkan kunci tandatangannya. Dompet moden memperoleh <i>k</i> secara deterministik daripada kunci dan mesej (RFC 6979), supaya ia tidak berulang untuk mesej yang berbeza.</p>`,
    cam: { target: [ST.reuse, 2.2, 0], az: 0, el: 16, dist: 52 }, lit: 'recover', look: {}, scene: 'reuse',
    fig: "Nonce yang sama dua kali membocorkan kunci",
  },
  {
    kicker: '2.6', title: "Daripada kunci awam kepada alamat", sub: "hash, pendekkan, semak",
    body: `
      <p class="lede"><b>Alamat</b> ialah pengecam pendek yang diperoleh daripada kunci awam melalui hashing. Orang membayar kepadanya; hanya kunci peribadi yang sepadan boleh membelanjakan daripadanya.</p>
      ${tbl(["Bitcoin (P2PKH lama)", 'size'], M.BTC_STEPS.map(([a, b, c], i) => [`${esc(a)}: ${esc(c)}`, `${i === M.BTC_STEPS.length - 1 ? `sehingga ${b} aksara` : `${b} bytes`}`]))}
      <p>Kunci awam termampat ialah ${M.PUB_COMPRESSED} bait (titik penuh ialah ${M.PUB_FULL}). Meng-hash dengan SHA-256 kemudian RIPEMD-160 memberikan <b>hash kunci awam</b> 20 bait. Bait versi dan <b>semakan</b> 4 bait ditambah, dan <b>Base58</b> (digit dan huruf tanpa 0, O, I dan l, yang kelihatan serupa) menuliskannya. Alamat yang tersalah taip gagal dalam semakan dan bukannya menghantar syiling ke mana-mana.</p>
      ${tbl(["Ethereum", 'size'], M.ETH_STEPS.map(([a, b, c], i) => [`${esc(a)}: ${esc(c)}`, `${b} ${i === M.ETH_STEPS.length - 1 ? 'characters' : 'bytes'}`]))}
      <p>Ethereum meng-hash kunci awam ${M.ETH_STEPS[0][1]} bait dengan Keccak-256 dan menyimpan 20 bait terakhir, ditulis sebagai <code>0x</code> dan 40 digit heks.</p>
      <p>Meng-hash kunci ada bonusnya: sehingga pemilik membelanjakan buat kali pertama, kunci awam itu sendiri tidak berada dalam rantaian, hanya hashnya.</p>`,
    cam: { target: [ST.addr, 1.2, 1.0], az: -4, el: 50, dist: 84 }, lit: 'btc', look: {}, scene: 'addr',
    fig: "Kunci awam di-hash menjadi alamat",
  },
  {
    kicker: '2.7', title: "Frasa pemulihan", sub: "kunci peribadi yang boleh anda tulis",
    body: `
      <p class="lede">Dompet menukar kerawakan kepada senarai perkataan (BIP 39), supaya seseorang boleh membuat sandaran setiap kunci dalam dompet di atas kertas.</p>
      <p>Mulakan daripada ${M.ENT} bit rawak <b>entropi</b>. Tambah semakan: ${M.CS} bit pertama (${M.ENT} ÷ 32) bagi SHA-256 entropi itu. ${M.ENT + M.CS} bit itu dipotong menjadi ${M.WORDS} kumpulan ${M.WORD_BITS} bit, dan setiap kumpulan, nombor dari 0 hingga ${M.WORDLIST - 1}, memilih satu perkataan daripada senarai tetap ${M.WORDLIST}.</p>
      ${pre([`entropy   ${M.ENT_HEX}`, `checksum  ${M.CHECK_BITS}`, `indices   ${M.WORD_IDX.join(' ')}`], { r: [1] })}
      <p>Contoh dalam rajah (rekaan, bukan dompet sesiapa) memberikan indeks perkataan di atas. 256 bit entropi ditambah 8 bit semakan menghasilkan 24 perkataan sebaliknya.</p>
      <p>Frasa itu ditukar menjadi benih (PBKDF2 dengan SHA-512, 2,048 pusingan), dan benih itu menjadi sebanyak mana kunci peribadi yang diperlukan dompet. Sesiapa yang melihat frasa itu mengawal kesemuanya, itulah sebabnya ia tidak sekali-kali ditaip ke dalam laman web.</p>`,
    cam: { target: [ST.seed, 0.4, -0.6], az: -4, el: 50, dist: 46 }, lit: 'checksum', look: {}, scene: 'seed',
    fig: `${M.ENT} bit dan semakan, dipotong menjadi ${M.WORDS} perkataan`,
  },
];

export const PLATES = {
  privkey: { text: `Kunci peribadi: nombor rawak antara 1 dan n − 1. Sesiapa yang mengetahuinya mengawal akaun.`, facts: () => [['size', `${M.KEY_BYTES * 8} bits`], ["dikongsi dengan", 'nobody']] },
  pubkey: { text: "Kunci awam: kunci peribadi darab titik penjana. Selamat untuk diterbitkan.", facts: () => [['compressed', `${M.PUB_COMPRESSED} bytes`], ['full', `${M.PUB_FULL} bytes`]] },
  signer: { text: "Menandatangani: hash mesej dan kunci peribadi (dan nonce rahsia) menghasilkan tandatangan.", facts: () => [['message', esc(M.MSG)]] },
  verifier: { text: "Mengesahkan: sesiapa yang ada mesej, tandatangan dan kunci awam boleh menyemaknya.", facts: s => [['status', M.pairAt(at(s, 'pair')).check > 0.9 ? 'valid' : 'waiting']] },
  realcurve: { text: `y² = x³ + ${M.B} atas nombor nyata: bentuk yang menjadi asas versi medan terhingga.`, facts: () => [['a', 0], ['b', M.B]] },
  chord: { text: "Garis melalui dua titik pada lengkung bertemu lengkung pada tepat satu titik lagi.", facts: s => [["kecerunan λ", M.realAt(at(s, 'real')).l.toFixed(3)]] },
  pq: { text: "Dua titik yang sedang ditambah.", facts: s => { const r = M.realAt(at(s, 'real')); return [['P', `(${r.P[0].toFixed(2)}, ${r.P[1].toFixed(2)})`], ['Q', `(${r.Q[0].toFixed(2)}, ${r.Q[1].toFixed(2)})`]]; } },
  sum: { text: "P + Q: titik ketiga pada garis, dipantulkan pada paksi-x.", facts: s => { const r = M.realAt(at(s, 'real')); return [["P + Q", `(${r.sum[0].toFixed(2)}, ${r.sum[1].toFixed(2)})`]]; } },
  points: { text: `Setiap (x, y) dengan y² ≡ x³ + 7 (mod ${M.FP}).`, facts: () => [['points', M.NPTS], ["saiz kumpulan", `${M.ORDER} (dengan O)`]] },
  gen: { text: "Penjana: semua orang menggunakan yang sama. Gandaannya melalui keseluruhan kumpulan.", facts: () => [['G', pt(M.G)], ['order', M.GORD]] },
  hops: { text: "k·G dibina melalui penambahan berulang. Setiap lompatan mendarat di tempat yang kelihatan tidak berkaitan dengan yang sebelumnya.", facts: s => { const k = M.fieldAt(at(s, 'field')).k; return [['k', k], ['k·G', pt(M.MULTS[k])]]; } },
  pubpt: { text: "Kunci awam Q = d·G. Mencari d daripada Q ialah masalah logaritma diskret.", facts: () => [["d (rahsia)", M.PRIV], ['Q', pt(M.PUB)]] },
  working: { text: "ECDSA pada lengkung mainan: setiap nombor di bawah dikira, mod n.", facts: () => [['n', M.n], ['z', M.SIG.z], ["(r, s)", `(${M.SIG.r}, ${M.SIG.s})`]] },
  sigpts: { text: "Titik yang terlibat: G, kunci awam Q, titik nonce R, dan X penyemak, yang mesti sama dengan R.", facts: () => [['R', pt(M.SIG.R)], ['X', pt(M.VER.X)]] },
  sigtok: { text: "Tandatangan yang mengikuti transaksi.", facts: () => [['r', M.SIG.r], ['s', M.SIG.s]] },
  twosigs: { text: "Dua tandatangan oleh kunci yang sama dengan nonce yang sama: r yang serupa mendedahkannya.", facts: () => [["r, kedua-duanya", M.SIG.r], ["s₁, s₂", `${M.SIG.s}, ${M.SIG2.s}`]] },
  recover: { text: "Dua persamaan linear dalam k dan d, diselesaikan mod n.", facts: () => [['k', M.K_REC], ['d', M.D_REC]] },
  leaked: { text: "Kunci peribadi, dipulihkan daripada data awam. Setiap syiling yang dikawalnya kini boleh diambil.", facts: () => [['d', M.D_REC]] },
  btc: { text: "Alamat lama Bitcoin: SHA-256, kemudian RIPEMD-160, bait versi, semakan, Base58.", facts: () => M.BTC_STEPS.map(([a, b]) => [esc(a), b]) },
  eth: { text: "Alamat Ethereum: 20 bait terakhir hash Keccak-256 bagi kunci awam.", facts: () => M.ETH_STEPS.map(([a, b]) => [esc(a), b]) },
  entropy: { text: `${M.ENT} bit rawak: rahsia yang menjadi punca segala-galanya.`, facts: () => [['hex', M.ENT_HEX.slice(0, 16) + '…']] },
  checksum: { text: `${M.CS} bit pertama SHA-256(entropi): perkataan yang tersalah taip biasanya dapat dikesan.`, facts: () => [['bits', M.CHECK_BITS]] },
  words: { text: `${M.WORDS} kumpulan ${M.WORD_BITS} bit, setiap satu indeks bagi perkataan dalam senarai ${M.WORDLIST}.`, facts: s => [['shown', `${M.seedAt(at(s, 'seed')).words} of ${M.WORDS}`]] },
};
