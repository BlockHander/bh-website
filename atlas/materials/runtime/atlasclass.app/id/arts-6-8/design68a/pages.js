// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const dl = xs => `<ul class="rules">${xs.map(([k, v]) => `<li><b>${k[0].toUpperCase() + k.slice(1)}:</b> ${v}.</li>`).join('')}</ul>`;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Unsur dan prinsip desain", sub: "bagian-bagian sebuah karya seni, dan bagaimana semuanya ditata",
    body: `
      <p class="lede">Setiap karya seni, dari lukisan gua sampai poster gim video, dibangun dari beberapa bagian yang sama. Seniman menyebutnya <b>unsur seni</b>.</p>
      ${dl(M.ELEMENTS)}
      <p><b>Prinsip desain</b> adalah cara seniman menata unsur-unsur itu: apa yang dibuat menonjol, apa yang diulang, di mana bobot diletakkan. Bab ini membahas lima di antaranya satu per satu: penekanan, kesatuan dan variasi, kontras, keseimbangan, dan proporsi.</p>
      <p>Mengenal istilah-istilahnya punya dua gunanya. Ketika kamu membuat seni, kamu bisa merencanakannya dengan sengaja. Ketika kamu melihat seni, kamu bisa menjelaskan apa yang kamu lihat dan mengapa itu berhasil.</p>`,
    cam: cam('open', 44, { dy: 1.6, el: 10 }), lit: 'e_color', look: {}, scene: 'open',
    fig: "Tujuh unsur",
  },
  {
    kicker: '1.1', title: "Penekanan", sub: "titik fokus: apa yang pertama dilihat mata",
    body: `
      <p class="lede"><b>Penekanan</b> membuat satu bagian karya seni menonjol. Bagian itu adalah <b>titik fokus</b>.</p>
      <p>Mata lebih dulu menuju apa pun yang <b>berbeda</b>. Pada gambar ini, ${M.CELLS - 1} cakram sama, dan satu tidak. Cakram itu dibuat berbeda dengan tiga cara secara bergiliran:</p>
      ${dl(M.WAYS.map(([k, v]) => [`by ${k}`, v]))}
      <p>Pelukis melakukan hal yang sama dengan cahaya, warna, dan penempatan. Titik fokus sering diletakkan agak di luar pusat, sekitar sepertiga dari tepi, tempat ia terasa kurang kaku daripada tepat di tengah.</p>
      <p>Satu titik fokus itu jelas. Lima hal yang semuanya berteriak meminta perhatian berarti tidak ada yang menang.</p>`,
    cam: cam('emph', 46, { dy: 3.2 }), lit: 'focal', look: {}, scene: 'emph',
    fig: "Satu cakram dijadikan titik fokus",
  },
  {
    kicker: '1.2', title: "Kesatuan dan variasi", sub: "saling memiliki, dan tetap menarik",
    body: `
      <p class="lede"><b>Kesatuan</b> adalah perasaan bahwa semua bagian karya seni saling memiliki. <b>Variasi</b> adalah pemakaian perbedaan untuk menjaganya tetap menarik.</p>
      <p>Gambar ini mengulang satu motif, sebuah persegi, sebanyak ${M.MOTIFS} kali. Karena semuanya sama, ia menyatu tetapi membosankan. Lalu persegi-persegi itu berubah ukuran, berputar, dan satu berganti warna. Semuanya tetap terbaca sebagai satu keluarga, karena berbagi satu bentuk.</p>
      <p>Cara membangun kesatuan: ulangi sebuah bentuk, warna, atau garis; pakai palet terbatas; sejajarkan benda. Cara menambah variasi: ubah ukuran, arah, warna, atau tekstur.</p>
      <p>Terlalu banyak kesatuan itu membosankan; terlalu banyak variasi itu kacau. Kebanyakan karya seni yang kuat berada di antaranya.</p>`,
    cam: cam('unity', 50, { dy: 2.6 }), lit: 'variant', look: {}, scene: 'unity',
    fig: "Sebuah motif, sama lalu bervariasi",
  },
  {
    kicker: '1.3', title: "Kontras", sub: "perbedaan yang kuat, berdampingan",
    body: `
      <p class="lede"><b>Kontras</b> adalah perbedaan yang kuat antara dua hal yang ditempatkan berdampingan: terang dan gelap, besar dan kecil, kasar dan halus, hangat dan dingin.</p>
      <p>Kontras nilai adalah jenis yang paling kuat. <b>Skala nilai</b> berjalan dari putih ke hitam secara bertahap; skala ini punya ${M.STEPS}. Persegi hitam pada gambar tetap hitam sementara latar di belakangnya bergerak bertahap dari putih ke hitam.</p>
      <p>Pada latar putih, persegi itu berjarak ${M.contrastOf(0, M.FIG_STEP)} langkah dan melompat keluar. Pada latar hitam, jaraknya ${M.contrastOf(M.FIG_STEP, M.FIG_STEP)} langkah dan menghilang.</p>
      <p>Itulah sebabnya seniman memeriksa nilai lebih dulu: sipitkan matamu pada sebuah gambar, dan bagian dengan kontras paling besar adalah tempat mata mendarat.</p>`,
    cam: cam('contrast', 44, { dy: 3.2 }), lit: 'figure', look: {}, scene: 'contrast',
    fig: "Persegi hitam pada latar yang berubah",
  },
  {
    kicker: '1.4', title: "Neraca", sub: "simetris dan asimetris",
    body: `
      <p class="lede"><b>Keseimbangan</b> adalah cara bobot visual tersebar di seluruh karya seni, sehingga tidak ada sisi yang terasa akan terguling.</p>
      <p>Keseimbangan <b>simetris</b> mencerminkan satu sisi ke sisi lain, seperti kupu-kupu: dua bentuk dengan bobot sama, pada jarak yang sama dari tengah. Rasanya tenang dan formal.</p>
      <p>Keseimbangan <b>asimetris</b> memakai hal-hal berbeda yang tetap terasa seimbang, seperti jungkat-jungkit. Bentuk kecil yang gelap punya bobot visual lebih besar daripada ukurannya, sehingga ia dapat mengimbangi bentuk besar yang terang bila letaknya lebih jauh. Pada gambar ini, ${M.ASYM.big.w} × ${M.ASYM.big.d} di satu sisi dan ${M.ASYM.small.w} × ${M.ASYM.small.d} di sisi lain sama-sama menghasilkan ${M.torque(M.ASYM.big)}.</p>
      <p>Nilai gelap, warna cerah, detail, dan keterpisahan semuanya menambah bobot visual. Keseimbangan asimetris biasanya terasa lebih hidup.</p>`,
    cam: cam('balance', 46, { dy: 3 }), lit: 'right', look: {}, scene: 'balance',
    fig: "Jungkat-jungkit bobot visual",
  },
  {
    kicker: '1.5', title: "Proporsi dan skala", sub: "bagian terhadap bagian, dan ukuran terhadap dunia",
    body: `
      <p class="lede"><b>Proporsi</b> adalah ukuran satu bagian dibandingkan dengan bagian lain, atau dengan keseluruhan. <b>Skala</b> adalah ukuran sebuah benda dibandingkan dengan yang kita harapkan, atau dengan tubuh manusia.</p>
      <p>Seniman mengukur tubuh dengan kepalanya sendiri. Sosok orang dewasa kira-kira setinggi <b>${M.HEADS} kepala</b> (orang sungguhan bervariasi dari sekitar 7 sampai 8). Mata terletak sekitar <b>di tengah</b> tinggi kepala, lebih rendah daripada yang biasa digambar pemula.</p>
      <p>Melanggar proporsi dengan sengaja juga merupakan alat. Kartun memberi tokoh kepala yang besar agar tampak muda atau lucu. Patung raksasa dari benda sehari-hari, seperti sendok sebesar jembatan, mengejutkan kita karena skalanya.</p>`,
    cam: cam('prop', 34, { dy: 3.8 }), lit: 'heads', look: {}, scene: 'prop',
    fig: "Sosok setinggi 7½ kepala",
  },
];

export const PLATES = {
  ...Object.fromEntries(M.ELEMENTS.map(([k, v]) => [`e_${k}`, { text: `${k[0].toUpperCase() + k.slice(1)}: ${v}.`, facts: () => [['kind', "unsur seni"]] }])),
  grid: { text: `${M.CELLS - 1} cakram, semuanya sama. Karena sama, satu cakram yang berbeda bisa menonjol.`, facts: () => [['discs', `${M.CELLS - 1}`], ['size', "sama"], ['value', 'dark']] },
  focal: { text: "Titik fokus: cakram yang berbeda.", facts: s => [["dibuat berbeda oleh", M.WAYS[M.emphAt(s).k][0]], ['place', "di luar pusat"]] },
  motif: { text: `Sebuah persegi diulang ${M.MOTIFS} kali. Pengulangan adalah cara paling sederhana untuk membangun kesatuan.`, facts: () => [['shape', 'square'], ['repeats', `${M.MOTIFS}`]] },
  variant: { text: "Satu ubin berganti warna tetapi bentuknya tetap: variasi di dalam satu keluarga yang menyatu.", facts: () => [['changes', 'color'], ['keeps', 'shape']] },
  scale7: { text: `Skala nilai ${M.STEPS} langkah, dari putih ke hitam.`, facts: () => [['steps', `${M.STEPS}`], ['ends', "putih dan hitam"]] },
  ground: { text: "Latar (latar belakang) bergerak bertahap dari putih ke hitam dan kembali.", facts: s => [["langkah latar", `${M.groundAt(s)} of ${M.STEPS - 1}`]] },
  figure: { text: "Sebuah persegi hitam. Seberapa menonjol ia tergantung pada latar di belakangnya.", facts: s => [["langkahnya", `${M.FIG_STEP}`], ["langkah selisih", `${M.contrastOf(M.groundAt(s), M.FIG_STEP)}`]] },
  beam: { text: "Tengah gambar, digambar sebagai poros jungkat-jungkit.", facts: () => [["mendatar ketika", "bobot × jarak sama"]] },
  left: { text: "Sisi kiri: pada tata letak asimetris, bentuk besar yang terang dekat tengah.", facts: () => [["bobot × jarak", `${M.ASYM.big.w} × ${M.ASYM.big.d} = ${M.torque(M.ASYM.big)}`]] },
  right: { text: "Sisi kanan: bentuk kecil yang gelap jauh dari tengah.", facts: () => [["bobot × jarak", `${M.ASYM.small.w} × ${M.ASYM.small.d} = ${M.torque(M.ASYM.small)}`]] },
  figure7: { text: `Sosok orang dewasa berdiri, kira-kira setinggi ${M.HEADS} kepala.`, facts: () => [['height', `${M.HEADS} heads`], ['eyes', "di tengah tinggi kepala"]] },
  heads: { text: "Kepala dipakai sebagai penggaris: susun kepala di samping sosok untuk memeriksa proporsinya.", facts: s => [['counted', `${M.headsAt(s)} heads`]] },
};
