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
    kicker: "Bab 2", title: "Kunci dan tanda tangan", sub: "membuktikan siapa Anda tanpa kata sandi",
    body: `
      <p class="lede">Di blockchain, sebuah akun dikendalikan oleh siapa pun yang memegang <b>kunci privat</b>-nya. Tidak ada bank yang bisa dihubungi dan tidak ada reset kata sandi. Membelanjakan berarti membuat <b>tanda tangan digital</b> yang hanya bisa dibuat oleh kunci privat.</p>
      <p>Setiap kunci privat <i>d</i> (bilangan acak ${M.KEY_BYTES * 8}-bit) punya <b>kunci publik</b> <i>Q</i> yang cocok, dihitung darinya. Menghitung <i>Q</i> dari <i>d</i> itu mudah; mendapatkan kembali <i>d</i> dari <i>Q</i> tidak layak dilakukan. Jadi <i>Q</i> dapat dipublikasikan sementara <i>d</i> tetap rahasia.</p>
      <p>Menandatangani menggabungkan pesan dengan <i>d</i>. Siapa pun yang memegang pesan, tanda tangan, dan <i>Q</i> dapat memeriksanya, tanpa mengetahui <i>d</i>. Ubah pesan satu karakter saja dan tanda tangan lama gagal.</p>
      <p>Bab ini membangun aritmetika di baliknya: kurva eliptik atas bilangan real (2.2) dan atas medan hingga (2.3), tanda tangan ECDSA (2.4), kesalahan yang membocorkan kunci (2.5), dan bagaimana kunci publik menjadi alamat (2.6) serta kunci menjadi frasa pemulihan (2.7). Bagian 2.1 menguraikan gagasan kriptografi kunci publik.</p>`,
    cam: { target: [ST.pair, 1.0, 0], az: -4, el: 30, dist: 60 }, lit: 'privkey', look: {}, scene: 'pair',
    fig: "Sepasang kunci, sebuah tanda tangan, sebuah pemeriksaan",
  },
  {
    kicker: '2.1', title: "Kriptografi kunci publik", sub: "dua kunci, satu rahasia",
    body: `
      <p class="lede">Dalam kriptografi <b>simetris</b>, kedua pihak berbagi satu kunci rahasia. Itu cocok untuk dua teman, tetapi tidak untuk jaringan orang asing. Kriptografi <b>kunci publik</b> (asimetris) memberi setiap pengguna dua kunci.</p>
      ${tbl(['', "memakai kunci privat", "memakai kunci publik"], [["<b>tanda tangan</b>", 'sign', 'verify'], ["<b>enkripsi</b>", 'decrypt', 'encrypt']])}
      <p>Whitfield Diffie dan Martin Hellman menerbitkan gagasan ini pada 1976; RSA (Rivest, Shamir, Adleman) menyusul pada 1977. Kriptografi kurva eliptik, yang diusulkan secara terpisah oleh Neal Koblitz dan Victor Miller pada 1985, mendapatkan keamanan yang sama dari kunci yang jauh lebih kecil.</p>
      <p>Blockchain memakai kunci publik untuk <b>tanda tangan</b>, bukan enkripsi: transaksi bersifat publik, dan yang penting adalah membuktikan bahwa pemiliknya mengizinkannya. Skema tanda tangan harus <b>tak dapat dipalsukan</b>: melihat banyak pesan bertanda tangan tidak boleh memungkinkan siapa pun menandatangani pesan baru.</p>
      <p>Bitcoin dan Ethereum sama-sama memakai kurva <b>secp256k1</b>. Bitcoin menandatangani dengan ECDSA, dan sejak pembaruan Taproot pada November 2021 juga dengan tanda tangan Schnorr (BIP 340).</p>`,
    cam: { target: [ST.pair, 1.0, 0], az: 18, el: 38, dist: 64 }, lit: 'verifier', look: {}, scene: 'pair',
    fig: "Tandatangani dengan kunci privat, periksa dengan kunci publik",
  },
  {
    kicker: '2.2', title: "Menjumlahkan titik pada kurva", sub: "y² = x³ + 7 atas bilangan real",
    body: `
      <p class="lede"><b>Kurva eliptik</b> di sini adalah himpunan titik dengan <i>y</i>² = <i>x</i>³ + <i>ax</i> + <i>b</i>. secp256k1 memakai <i>a</i> = 0, <i>b</i> = ${M.B}. Titik-titiknya dapat <b>dijumlahkan</b>, dengan aturan yang murni geometri.</p>
      <p>Tarik garis melalui <i>P</i> dan <i>Q</i>. Kurva kubik memotong garis di tiga titik, jadi garis itu mengenai kurva sekali lagi. Cerminkan titik ketiga itu terhadap sumbu-<i>x</i>: hasilnya adalah <i>P</i> + <i>Q</i>.</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{y_Q - y_P}{x_Q - x_P},\quad x_R = \lambda^2 - x_P - x_Q,\quad y_R = \lambda(x_P - x_R) - y_P`)}</div>
      <p>Untuk menjumlahkan sebuah titik dengan dirinya sendiri, pakai garis singgung (λ = 3<i>x</i>²/2<i>y</i>). Garis vertikal tidak mengenai kurva di titik ketiga; jumlahnya adalah <b>titik tak hingga</b> khusus, <i>O</i>, yang berperan sebagai nol.</p>
      <p>Dengan aturan ini, titik-titik membentuk <b>grup</b>: penjumlahan bersifat asosiatif, <i>O</i> adalah identitas, dan setiap titik (<i>x</i>, <i>y</i>) punya invers (<i>x</i>, −<i>y</i>). Menjumlahkan sebuah titik dengan dirinya sendiri sebanyak <i>k</i> kali menghasilkan <b><i>k</i>·<i>P</i></b>.</p>`,
    cam: { target: [ST.real, 6.6, -1], az: 0, el: 4, dist: 44 }, lit: 'sum', look: {}, scene: 'real',
    fig: "Aturan tali busur: P + Q",
  },
  {
    kicker: '2.3', title: "Kurva atas medan hingga", sub: "aturan yang sama, mod p",
    body: `
      <p class="lede">Kriptografi membutuhkan aritmetika yang tepat, jadi kurva diambil <b>modulo bilangan prima</b> <i>p</i>: <i>x</i> dan <i>y</i> adalah bilangan bulat dari 0 sampai <i>p</i> − 1, dan rumus penjumlahan yang sama dihitung mod <i>p</i>.</p>
      <p>Gambar ini memakai <i>p</i> = ${M.FP}. Kurva <i>y</i>² ≡ <i>x</i>³ + 7 (mod ${M.FP}) punya ${M.NPTS} titik, ditambah <i>O</i>: grup berukuran ${M.ORDER}. Karena ${M.ORDER} prima, setiap titik selain <i>O</i> membangkitkan seluruh grup. Ambil <i>G</i> = ${pt(M.G)}; maka <i>G</i>, 2<i>G</i>, 3<i>G</i>, … melewati setiap titik dan kembali ke <i>O</i> pada ${M.GORD}<i>G</i>.</p>
      <p><b>Kunci privat</b> adalah bilangan <i>d</i>; <b>kunci publik</b> adalah <i>Q</i> = <i>d</i>·<i>G</i>. Di sini <i>d</i> = ${M.PRIV} menghasilkan <i>Q</i> = ${pt(M.PUB)}. Lompatannya tampak acak, dan memulihkan <i>d</i> dari <i>Q</i> adalah <b>masalah logaritma diskret</b>.</p>
      <p>Dengan ${M.ORDER} titik, Anda tinggal mencoba setiap <i>d</i>. Pada secp256k1, <i>p</i> = 2<sup>256</sup> − 2<sup>32</sup> − 977 dan grupnya punya sekitar ${M.N256_SCI} titik; serangan terbaik yang diketahui membutuhkan sekitar 2<sup>128</sup> langkah. Menghitung <i>d</i>·<i>G</i> ke depan itu cepat (dengan penggandaan dan penjumlahan, beberapa ratus operasi titik); mundur tidak.</p>`,
    cam: { target: [ST.field, 6.9, -1], az: 0, el: 4, dist: 42 }, lit: 'hops', look: {}, scene: 'field',
    fig: `k·G melompat di antara titik-titik mod ${M.FP}`,
  },
  {
    kicker: '2.4', title: "ECDSA", sub: "menandatangani dan memverifikasi, langkah demi langkah",
    body: `
      <p class="lede"><b>Elliptic Curve Digital Signature Algorithm</b> menandatangani hash <i>z</i> dari sebuah pesan dengan kunci privat <i>d</i>, memakai bilangan acak rahasia yang baru, yaitu <b>nonce</b> <i>k</i>. Semua aritmetika bilangan dilakukan mod <i>n</i>, ukuran grup.</p>
      <div class="eq">${tex(String.raw`R = k\cdot G,\quad r = x_R \bmod n,\quad s = k^{-1}(z + r\,d) \bmod n`)}</div>
      <p>Tanda tangannya adalah pasangan (<i>r</i>, <i>s</i>). Untuk memverifikasi dengan kunci publik <i>Q</i>, hitung</p>
      <div class="eq">${tex(String.raw`u_1 = z\,s^{-1},\quad u_2 = r\,s^{-1},\quad X = u_1 G + u_2 Q`)}</div>
      <p>dan terima jika <i>x</i><sub>X</sub> mod <i>n</i> = <i>r</i>. Ini berhasil karena <i>u</i><sub>1</sub><i>G</i> + <i>u</i><sub>2</sub><i>dG</i> = <i>s</i><sup>−1</sup>(<i>z</i> + <i>rd</i>)<i>G</i> = <i>kG</i> = <i>R</i>.</p>
      <p>Pada gambar (<i>n</i> = ${M.n}), “${esc(M.MSG)}” di-hash menjadi <i>z</i> = ${M.SIG.z}. Dengan <i>d</i> = ${M.PRIV} dan <i>k</i> = ${M.NONCE}, tanda tangannya adalah (${M.SIG.r}, ${M.SIG.s}), dan pemeriksaan menemukan <i>X</i> = ${pt(M.VER.X)} = <i>R</i>. Tanda tangan yang sama pada “${esc(M.FORGED)}” gagal: <i>z</i>-nya ${M.VER_FORGED.z}, dan <i>X</i> jatuh di tempat lain.</p>`,
    cam: { target: [ST.ecdsa, 3.2, -1], az: 0, el: 6, dist: 60 }, lit: 'working', look: {}, scene: 'ecdsa',
    fig: "Tanda tangan ECDSA, dibuat dan diperiksa",
  },
  {
    kicker: '2.5', title: "Jangan pernah memakai ulang nonce", sub: "dua tanda tangan, satu kunci bocor",
    body: `
      <p class="lede">ECDSA hanya serahasia nonce-nya. Jika <i>k</i> yang sama menandatangani dua pesan berbeda, siapa pun dapat menyelesaikan persamaan untuk kunci privatnya.</p>
      <p><i>k</i> yang sama berarti <i>R</i> yang sama, sehingga kedua tanda tangan berbagi <i>r</i>, yang menjadi petunjuk. Mengurangkan kedua persamaan <i>s</i><sub>1</sub><i>k</i> = <i>z</i><sub>1</sub> + <i>rd</i> dan <i>s</i><sub>2</sub><i>k</i> = <i>z</i><sub>2</sub> + <i>rd</i> menghilangkan <i>d</i>:</p>
      <div class="eq">${tex(String.raw`k = \frac{z_1 - z_2}{s_1 - s_2},\qquad d = \frac{s_1 k - z_1}{r} \pmod n`)}</div>
      ${pre(M.REUSE_LINES.map(([a, b]) => `${a.padEnd(26)} ${b}`), { r: [M.REUSE_LINES.length - 1] })}
      <p>Pada gambar, Alice menandatangani “${esc(M.MSG)}” dan “${esc(M.MSG2)}” keduanya dengan <i>k</i> = ${M.NONCE}. Aljabar mengembalikan <i>k</i> = ${M.K_REC} dan <i>d</i> = ${M.D_REC}, kunci privat aslinya.</p>
      <p>Ini bukan hipotesis: pada 2010 peneliti menunjukkan bahwa Sony menandatangani perangkat lunak PlayStation 3 dengan nonce yang sama setiap kali, dan memulihkan kunci penandatangannya. Dompet modern menurunkan <i>k</i> secara deterministik dari kunci dan pesan (RFC 6979), sehingga tidak pernah berulang untuk pesan yang berbeda.</p>`,
    cam: { target: [ST.reuse, 2.2, 0], az: 0, el: 16, dist: 52 }, lit: 'recover', look: {}, scene: 'reuse',
    fig: "Nonce yang sama dua kali membocorkan kunci",
  },
  {
    kicker: '2.6', title: "Dari kunci publik ke alamat", sub: "hash, perpendek, periksa",
    body: `
      <p class="lede"><b>Alamat</b> adalah pengenal pendek yang diturunkan dari kunci publik dengan hashing. Orang membayar ke alamat itu; hanya kunci privat yang cocok yang dapat membelanjakannya.</p>
      ${tbl(["Bitcoin (P2PKH lawas)", 'size'], M.BTC_STEPS.map(([a, b, c], i) => [`${esc(a)}: ${esc(c)}`, `${i === M.BTC_STEPS.length - 1 ? `hingga ${b} karakter` : `${b} bytes`}`]))}
      <p>Kunci publik terkompresi berukuran ${M.PUB_COMPRESSED} byte (titik penuhnya ${M.PUB_FULL}). Meng-hash dengan SHA-256 lalu RIPEMD-160 menghasilkan <b>hash kunci publik</b> sebesar 20 byte. Sebuah byte versi dan <b>checksum</b> 4 byte ditambahkan, lalu <b>Base58</b> (angka dan huruf tanpa 0, O, I dan l, yang tampak mirip) menuliskannya. Alamat yang salah ketik gagal pada checksum, bukan mengirim koin ke ketiadaan.</p>
      ${tbl(["Ethereum", 'size'], M.ETH_STEPS.map(([a, b, c], i) => [`${esc(a)}: ${esc(c)}`, `${b} ${i === M.ETH_STEPS.length - 1 ? 'characters' : 'bytes'}`]))}
      <p>Ethereum meng-hash kunci publik ${M.ETH_STEPS[0][1]} byte dengan Keccak-256 dan menyimpan 20 byte terakhir, ditulis sebagai <code>0x</code> dan 40 digit heks.</p>
      <p>Meng-hash kunci punya bonus: sampai pemilik pertama kali membelanjakan, kunci publiknya sendiri tidak ada di rantai, hanya hash-nya.</p>`,
    cam: { target: [ST.addr, 1.2, 1.0], az: -4, el: 50, dist: 84 }, lit: 'btc', look: {}, scene: 'addr',
    fig: "Kunci publik di-hash menjadi alamat",
  },
  {
    kicker: '2.7', title: "Frasa pemulihan", sub: "kunci privat yang bisa dituliskan",
    body: `
      <p class="lede">Dompet mengubah keacakan menjadi daftar kata (BIP 39), sehingga seseorang dapat mencadangkan setiap kunci di dompet di atas kertas.</p>
      <p>Mulailah dari ${M.ENT} bit acak <b>entropi</b>. Tambahkan checksum: ${M.CS} bit pertama (${M.ENT} ÷ 32) dari SHA-256 entropi tersebut. Sebanyak ${M.ENT + M.CS} bit dipotong menjadi ${M.WORDS} kelompok berisi ${M.WORD_BITS} bit, dan setiap kelompok, bilangan dari 0 sampai ${M.WORDLIST - 1}, memilih satu kata dari daftar tetap berisi ${M.WORDLIST} kata.</p>
      ${pre([`entropy   ${M.ENT_HEX}`, `checksum  ${M.CHECK_BITS}`, `indices   ${M.WORD_IDX.join(' ')}`], { r: [1] })}
      <p>Contoh pada gambar (rekaan, bukan dompet siapa pun) menghasilkan indeks kata di atas. Entropi 256 bit ditambah 8 bit checksum menghasilkan 24 kata.</p>
      <p>Frasa diubah menjadi seed (PBKDF2 dengan SHA-512, 2,048 putaran), dan seed menjadi sebanyak kunci privat yang dibutuhkan dompet. Siapa pun yang melihat frasa itu mengendalikan semuanya, itulah sebabnya frasa tidak pernah diketik ke situs web.</p>`,
    cam: { target: [ST.seed, 0.4, -0.6], az: -4, el: 50, dist: 46 }, lit: 'checksum', look: {}, scene: 'seed',
    fig: `${M.ENT} bit dan sebuah checksum, dipotong menjadi ${M.WORDS} kata`,
  },
];

export const PLATES = {
  privkey: { text: `Kunci privat: bilangan acak antara 1 dan n − 1. Siapa pun yang mengetahuinya mengendalikan akun.`, facts: () => [['size', `${M.KEY_BYTES * 8} bits`], ["dibagikan kepada", 'nobody']] },
  pubkey: { text: "Kunci publik: kunci privat dikali titik generator. Aman untuk dipublikasikan.", facts: () => [['compressed', `${M.PUB_COMPRESSED} bytes`], ['full', `${M.PUB_FULL} bytes`]] },
  signer: { text: "Menandatangani: hash pesan dan kunci privat (dan nonce rahasia) membentuk tanda tangan.", facts: () => [['message', esc(M.MSG)]] },
  verifier: { text: "Memverifikasi: siapa pun yang memegang pesan, tanda tangan, dan kunci publik dapat memeriksanya.", facts: s => [['status', M.pairAt(at(s, 'pair')).check > 0.9 ? 'valid' : 'waiting']] },
  realcurve: { text: `y² = x³ + ${M.B} atas bilangan real: bentuk yang menjadi dasar versi medan hingga.`, facts: () => [['a', 0], ['b', M.B]] },
  chord: { text: "Garis melalui dua titik pada kurva memotongnya tepat di satu titik lagi.", facts: s => [["kemiringan λ", M.realAt(at(s, 'real')).l.toFixed(3)]] },
  pq: { text: "Dua titik yang dijumlahkan.", facts: s => { const r = M.realAt(at(s, 'real')); return [['P', `(${r.P[0].toFixed(2)}, ${r.P[1].toFixed(2)})`], ['Q', `(${r.Q[0].toFixed(2)}, ${r.Q[1].toFixed(2)})`]]; } },
  sum: { text: "P + Q: titik ketiga pada garis, dicerminkan terhadap sumbu-x.", facts: s => { const r = M.realAt(at(s, 'real')); return [["P + Q", `(${r.sum[0].toFixed(2)}, ${r.sum[1].toFixed(2)})`]]; } },
  points: { text: `Setiap (x, y) dengan y² ≡ x³ + 7 (mod ${M.FP}).`, facts: () => [['points', M.NPTS], ["ukuran grup", `${M.ORDER} (dengan O)`]] },
  gen: { text: "Generator: semua orang memakai yang sama. Kelipatannya melewati seluruh grup.", facts: () => [['G', pt(M.G)], ['order', M.GORD]] },
  hops: { text: "k·G dibangun dengan penjumlahan berulang. Setiap lompatan mendarat di tempat yang tampak tak berhubungan dengan sebelumnya.", facts: s => { const k = M.fieldAt(at(s, 'field')).k; return [['k', k], ['k·G', pt(M.MULTS[k])]]; } },
  pubpt: { text: "Kunci publik Q = d·G. Mencari d dari Q adalah masalah logaritma diskret.", facts: () => [["d (rahasia)", M.PRIV], ['Q', pt(M.PUB)]] },
  working: { text: "ECDSA pada kurva mainan: setiap angka di bawah dihitung, mod n.", facts: () => [['n', M.n], ['z', M.SIG.z], ["(r, s)", `(${M.SIG.r}, ${M.SIG.s})`]] },
  sigpts: { text: "Titik-titik yang terlibat: G, kunci publik Q, titik nonce R, dan X milik pemverifikasi, yang harus sama dengan R.", facts: () => [['R', pt(M.SIG.R)], ['X', pt(M.VER.X)]] },
  sigtok: { text: "Tanda tangan yang menyertai transaksi.", facts: () => [['r', M.SIG.r], ['s', M.SIG.s]] },
  twosigs: { text: "Dua tanda tangan oleh kunci yang sama dengan nonce yang sama: r yang identik membocorkannya.", facts: () => [["r, keduanya", M.SIG.r], ["s₁, s₂", `${M.SIG.s}, ${M.SIG2.s}`]] },
  recover: { text: "Dua persamaan linear dalam k dan d, diselesaikan mod n.", facts: () => [['k', M.K_REC], ['d', M.D_REC]] },
  leaked: { text: "Kunci privat, dipulihkan dari data publik. Setiap koin yang dikendalikannya kini bisa diambil.", facts: () => [['d', M.D_REC]] },
  btc: { text: "Alamat lawas Bitcoin: SHA-256, lalu RIPEMD-160, byte versi, checksum, Base58.", facts: () => M.BTC_STEPS.map(([a, b]) => [esc(a), b]) },
  eth: { text: "Alamat Ethereum: 20 byte terakhir dari hash Keccak-256 kunci publik.", facts: () => M.ETH_STEPS.map(([a, b]) => [esc(a), b]) },
  entropy: { text: `${M.ENT} bit acak: rahasia tempat semua yang lain diturunkan.`, facts: () => [['hex', M.ENT_HEX.slice(0, 16) + '…']] },
  checksum: { text: `${M.CS} bit pertama dari SHA-256(entropi): kata yang salah ketik biasanya terdeteksi.`, facts: () => [['bits', M.CHECK_BITS]] },
  words: { text: `${M.WORDS} kelompok berisi ${M.WORD_BITS} bit, masing-masing indeks sebuah kata dalam daftar berisi ${M.WORDLIST}.`, facts: s => [['shown', `${M.seedAt(at(s, 'seed')).words} of ${M.WORDS}`]] },
};
