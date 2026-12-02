// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const S = M.SS;
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const st = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const g532 = [1, 2, 3, 4].map(m => M.orderAngle(m, 532));

export const PAGES = [
  {
    kicker: "Bab 6", title: "Pembelauan", sub: "celah, apertur dan kisi",
    body: `
      <p class="lede">Cahaya yang melalui sebuah tepi atau sebuah bukaan merebak ke dalam bayang-bayang. Ini ialah interferens yang sama seperti dalam Bab 5, kini antara gelombang daripada setiap titik pada satu bukaan, dan ia menetapkan had yang tegas pada ketajaman mana-mana imej.</p>
      <p>Dalam rajah, sebuah kisi dengan beratus-ratus celah setiap milimeter memisahkan cahaya putih: lurus ke hadapan, semua warna kekal bersama; pada setiap sisi, setiap warna keluar pada sudutnya sendiri, biru dibengkokkan paling sedikit dan merah paling banyak, berulang peringkat demi peringkat. Apabila celah semakin rapat, kipas itu terbuka semakin lebar.</p>
      <p>Bab ini bermula daripada gambaran Huygens tentang perebakan gelombang, menerbitkan corak satu celah dan satu kanta bulat, dan berakhir dengan kisi serta pembelauan sinar-X yang mendedahkan jarak antara atom.</p>
`,
    cam: { target: [ST.grating + 4, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'orders', look: {}, scene: 'grating',
    fig: "Kisi menyebarkan cahaya kepada peringkat-peringkat",
  },
  {
    kicker: '6.1', title: "Prinsip Huygens", sub: "setiap titik ialah sumber baharu",
    body: `
      <p class="lede">Christiaan Huygens (1678): setiap titik pada muka gelombang bertindak sebagai sumber wavelet sfera yang kecil, dan muka gelombang seketika kemudian ialah permukaan yang menyentuh kesemuanya.</p>
      <p>Bagi gelombang yang terbuka, ini hanya membina semula puncak satah yang sama. Pada celah dalam sebuah penghalang, wavelet dari tepi tidak mempunyai apa-apa di sebelahnya untuk meluruskannya, maka puncak di sebalik celah itu melengkung ke dalam bayang-bayang: <b>pembelauan</b>. Fresnel kemudian menambah bahawa wavelet itu berinterferens, yang memberikan arah terang dan gelap pada halaman seterusnya.</p>
      <p>Sejauh mana gelombang merebak bergantung pada celah <i>a</i> berbanding panjang gelombang. Arah gelap yang pertama berada pada</p>
      <div class="eq">${tex(String.raw`\sin\theta = \frac{\lambda}{a}`)}</div>
      <p>Dalam rajah, celah menyempit daripada ${M.HUY.hi}λ kepada ${M.HUY.lo}λ dan garis putus-putus berayun daripada ±${M.spreadOf(M.HUY.hi).toFixed(0)}° kepada ±${M.spreadOf(M.HUY.lo).toFixed(0)}°. Sebuah pintu (kira-kira satu meter) selebar 2 juta panjang gelombang cahaya, maka cahaya melaluinya hampir tanpa merebak dan membentuk bayang-bayang yang tajam; bunyi, dengan panjang gelombang hampir satu meter, merebak mengelilingi pintu. Perbezaan itulah sebabnya optik geometri berfungsi untuk cahaya pada saiz harian.</p>
    `,
    cam: { target: [ST.huygens + 2.2, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'spread', look: {}, scene: 'huygens',
    fig: "Gelombang merebak melalui celah",
  },
  {
    kicker: '6.2', title: "Celah tunggal", sub: "gelap di mana dua separuh celah saling membatalkan",
    body: `
      <p class="lede">Bahagikan celah selebar <i>a</i> kepada dua separuh. Pada sudut yang mana sinar dari tepi atas bergerak λ lebih jauh daripada sinar dari tepi bawah, setiap wavelet di separuh atas mempunyai pasangan di separuh bawah yang ketinggalan setengah panjang gelombang di belakangnya, dan kedua-duanya membatalkan secara berpasangan: gelap.</p>
      <div class="eq">${tex(String.raw`a\sin\theta = m\lambda, \qquad m = \pm 1, \pm 2, \ldots \quad \text{(dark)}`)}</div>
      <p>Menambah semua wavelet memberikan keamatan:</p>
      <div class="eq">${tex(String.raw`I = I_0\left(\frac{\sin\beta}{\beta}\right)^{2}, \qquad \beta = \frac{\pi a \sin\theta}{\lambda}`)}</div>
      <p>Jalur terang pusat sampai ke pinggir gelap pertama pada kedua-dua sisi, maka pada skrin sejauh <i>L</i> ia selebar <b>2λ<i>L</i>/<i>a</i></b>, dua kali ganda lebar jalur sisi; jalur sisi pertama hanya ${(M.SIDE1 * 100).toFixed(1)}% seterang bahagian tengah. Dengan cahaya helium-neon (${S.lam} nm), celah ${S.ex.toFixed(2)} mm dan skrin sejauh ${S.L.toFixed(2)} m, bahagian tengah selebar ${M.SS_W.toFixed(1)} mm.</p>
      <p>Dalam rajah, celah menyempit daripada ${S.hi} mm kepada ${S.lo} mm dan coraknya merebak: semakin sempit bukaan, semakin lebar cahaya. Hubungan songsang itu, antara saiz bukaan dan sudut perebakan cahayanya, ialah teras pembelauan. Pinggir celah ganda (Bab 5) ialah garisan halus corak ini: lebar celah menetapkan sampul, jarak celah menetapkan pinggir di dalamnya.</p>
    `,
    cam: { target: [ST.single, 3.8, 0], az: 0, el: 6, dist: 34 }, lit: 'central', look: {}, scene: 'single',
    fig: "Corak celah tunggal",
  },
  {
    kicker: '6.3', title: "Apertur bulat dan resolusi", sub: "kriteria Rayleigh",
    body: `
      <p class="lede">Sebuah kanta atau cermin ialah bukaan bulat. Sumber titik yang jauh yang dilihat melaluinya tidak membentuk imej berupa titik, tetapi <b>corak Airy</b>, cakera terang dengan gelang malap, yang gelang gelap pertamanya berada pada</p>
      <div class="eq">${tex(String.raw`\sin\theta = 1.22\,\frac{\lambda}{D}`)}</div>
      <p>Nilai 1.22 datang daripada bentuk bulat: ia ialah sifar pertama fungsi Bessel <i>J</i><sub>1</sub>, ${M.FIRST_ZERO}, dibahagi dengan π.</p>
      <p>Dua sumber titik, seperti dua bintang atau dua titik pada sehelai halaman, hanya dapat dibezakan jika cakera Airy kedua-duanya tidak bercantum. Kriteria Lord Rayleigh: kedua-duanya <b>baru terlerai</b> apabila pusat yang satu jatuh pada gelang gelap pertama yang lain. Jumlahnya kemudian menurun kepada kira-kira ${(73.5).toFixed(1)}% di antara puncak. Dalam rajah, pemisahan bergerak daripada ${M.AI.lo} kepada ${M.AI.hi} kali had itu.</p>
      <p>Anak mata, selebar ${M.EYE.D * 1000} mm, dalam cahaya hijau (${M.EYE.lam * 1e9} nm):</p>
      <div class="eq">${tex(String.raw`\theta = 1.22\,\frac{${M.EYE.lam * 1e9} \times 10^{-9}\ \text{m}}{${M.EYE.D} \ \text{m}} = ${st(M.EYE_TH)}\ \text{rad}`)}</div>
      <p>kira-kira ${(M.EYE_TH * 180 / Math.PI * 60).toFixed(2)} minit lengkok, hampir dengan ketajaman penglihatan mata yang sebenar. Cermin Teleskop Angkasa Hubble yang berdiameter ${M.HUBBLE.D} m mencapai ${sci(M.HUBBLE_TH)} rad, ${(M.HUBBLE_TH * M.RAD2ARCSEC).toFixed(3)} saat lengkok: teleskop yang lebih besar melihat butiran yang lebih halus serta cahaya yang lebih malap. Had yang sama menghadkan mikroskop pada kira-kira setengah panjang gelombang, dan menentukan saiz bintik laser yang membaca cakera Blu-ray.</p>
    `,
    cam: { target: [ST.airy, 1.6, 0], az: 0, el: 6, dist: 34 }, lit: 'sumAiry', look: {}, scene: 'airy',
    fig: "Kriteria Rayleigh",
  },
  {
    kicker: '6.4', title: "Kisi pembelauan", sub: "banyak celah, arah yang tajam",
    body: `
      <p class="lede">Sebuah <b>kisi</b> ialah sangat banyak celah (atau alur) yang berjarak sama, dengan jarak <i>d</i> antaranya. Gelombang daripada kesemuanya sefasa hanya apabila jiran berbeza dengan bilangan penuh panjang gelombang:</p>
      <div class="eq">${tex(String.raw`d\sin\theta = m\lambda`)}</div>
      <p>syarat yang sama seperti dua celah, tetapi dengan beribu-ribu sumber, garis terang menjadi sangat sempit dan cahaya di antaranya hampir seluruhnya saling membatalkan. Sebuah kisi dengan ${M.GR.lpmm} garis setiap mm mempunyai <i>d</i> = ${M.dOf(M.GR.lpmm).toFixed(0)} nm. Cahaya laser hijau (532 nm) meninggalkannya pada ${g532[0].toFixed(1)}° dalam peringkat pertama, ${g532[1].toFixed(1)}° dalam peringkat kedua dan ${g532[2].toFixed(1)}° dalam peringkat ketiga; peringkat keempat memerlukan sin θ > 1, maka tiada peringkat keempat.</p>
      <p>Setiap panjang gelombang mempunyai sudutnya sendiri, maka kisi ialah spektrometer, lebih linear dan lebih serakan daripada prisma. Dalam rajah, garisan itu merapat daripada ${M.GR.lo} kepada ${M.GR.hi} garis setiap mm dan peringkat berwarna berayun keluar.</p>
      <p>Sejauh mana dua panjang gelombang boleh berdekatan dan masih terpisah ialah <b>kuasa peleraian</b>, bilangan garis yang disinari, <i>N</i>, didarab dengan peringkat:</p>
      <div class="eq">${tex(String.raw`R = \frac{\lambda}{\Delta\lambda} = mN`)}</div>
      <p>Untuk memisahkan dua garis kuning natrium, ${M.NA_D[0]} dan ${M.NA_D[1]} nm, diperlukan <i>R</i> ≈ ${M.NA_R.toFixed(0)}: sekurang-kurangnya ${M.linesNeeded(1)} garis dalam peringkat pertama. Kilauan pelangi pada CD atau DVD ialah jarak trek-nya yang bertindak sebagai kisi pantulan.</p>
    `,
    cam: { target: [ST.grating + 4, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'gAngle', look: {}, scene: 'grating',
    fig: "Kisi pembelauan",
  },
  {
    kicker: '6.5', title: "Pembelauan sinar-X", sub: "hablur sebagai kisi",
    body: `
      <p class="lede">Sinar-X mempunyai panjang gelombang hampir 0.1 nm, iaitu jarak antara atom dalam pepejal. Satah atom sebuah hablur masing-masing memantulkan sedikit alur sinar-X, dan pantulan itu bertambah hanya pada sudut yang sefasa.</p>
      <p>Sinar yang memantul daripada satah seterusnya ke bawah bergerak tambahan 2<i>d</i> sin θ, dengan θ ialah sudut tuju yang diukur daripada satah. Pantulan yang kuat memerlukan nilai itu ialah bilangan penuh panjang gelombang, iaitu <b>syarat Bragg</b> (W. H. dan W. L. Bragg, 1913):</p>
      <div class="eq">${tex(String.raw`2d\sin\theta = m\lambda`)}</div>
      <p>Garam batu mempunyai sel padu ${M.NACL.a.toFixed(3)} nm pada satu sisi, dengan satu keluarga satah berjarak ${M.NACL.d.toFixed(3)} nm. Sinar-X Kα kuprum (λ = ${M.CU_KA} nm) memantul daripadanya pada</p>
      <div class="eq">${tex(String.raw`\theta_1 = \sin^{-1}\frac{${M.CU_KA}}{2(${M.NACL.d.toFixed(3)})} = ${M.braggAngle(1).toFixed(2)}^\circ, \qquad \theta_2 = ${M.braggAngle(2).toFixed(2)}^\circ`)}</div>
      <p>Dalam rajah, sudut alur bergerak daripada ${M.BR.lo}° kepada ${M.BR.hi}°, dan lencongan (merah) bertambah melalui satu panjang gelombang penuh pada ${M.braggAngle(1).toFixed(1)}°. Sebaliknya, sudut yang diukur memberikan jarak, dan jarak memberikan struktur: beginilah susunan atom dalam garam, logam, dan pada 1953 heliks ganda dua DNA, ditentukan.</p>
    `,
    cam: { target: [ST.bragg, -0.4, 0], az: 0, el: 6, dist: 42 }, lit: 'extra', look: {}, scene: 'bragg',
    fig: "Pantulan Bragg",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
const deg = x => `${x.toFixed(1)}°`;
export const PLATES = {
  gap: { text: "Satu celah dalam penghalang, selebar beberapa panjang gelombang. Ia menyempit dan melebar sepanjang gelung.", facts: s => fx(s, 'huygens', c => [['a', `${M.gapOf(c).toFixed(1)} λ`]]) },
  plane: { text: "Gelombang satah tiba: puncak lurus, berjarak satu panjang gelombang.", facts: () => [] },
  spread: { text: "Puncak di sebalik celah: lurus di tengah, melengkung mengelilingi setiap tepi ke dalam bayang-bayang.", facts: s => fx(s, 'huygens', c => [["gelap pertama pada", `±${deg(M.spreadOf(M.gapOf(c)))}`]]) },
  wavelets: { text: "Wavelet Huygens daripada titik di seberang celah. Setiap satu merebak sebagai separuh bulatan; puncak baharu menyentuh kesemuanya.", facts: () => [] },
  slitPattern: { text: "Keamatan pada skrin sejauh 1 m, bagi cahaya helium-neon melalui satu celah.", facts: s => fx(s, 'single', c => [['a', `${M.slitA(c).toFixed(3)} mm`], ['λ', `${S.lam} nm`]]) },
  darks: { text: "Pinggir gelap pertama, di mana a sin θ = ±λ: dua separuh celah saling membatalkan.", facts: s => fx(s, 'single', c => [['at', `±${M.darkY(1, M.slitA(c)).toFixed(2)} mm`]]) },
  central: { text: "Jalur terang pusat, selebar 2λL/a: dua kali ganda lebar setiap jalur sisi.", facts: s => fx(s, 'single', c => [['width', `${M.centralWidth(M.slitA(c)).toFixed(1)} mm`]]) },
  starA: { text: "Imej sumber titik pertama: cakera Airy dan gelang-gelangnya yang malap.", facts: () => [["gelang gelap pertama", "sin θ = 1.22 λ/D"]] },
  starB: { text: "Imej sumber kedua, berbentuk sama, teranjak mengikut pemisahan sudut kedua-duanya.", facts: s => fx(s, 'airy', c => [['separation', `${M.sepOf(c).toFixed(2)} × 1.22λ/D`]]) },
  sumAiry: { text: "Kedua-dua keamatan dicampurkan: apa yang diterima oleh pengesan atau retina. Di bawah had Rayleigh, lekuk di antara puncak hilang.", facts: s => fx(s, 'airy', c => { const sep = M.sepOf(c), dx = sep * M.FIRST_ZERO, mid = 2 * M.airy(dx / 2), peak = 1 + M.airy(dx); return [["lekuk di antara puncak", `${(mid / peak * 100).toFixed(0)}% daripada puncak`]]; }) },
  grating: { text: "Kisi pembelauan: banyak celah selari, berjarak sama.", facts: s => fx(s, 'grating', c => { const lp = M.gratingLines(c); return [["garis setiap mm", lp.toFixed(0)], ['d', `${M.dOf(lp).toFixed(0)} nm`]]; }) },
  beamIn: { text: "Cahaya putih, di sini tiga warna: biru 450 nm, hijau 532 nm, merah 650 nm.", facts: () => [] },
  orders: { text: "Peringkat-peringkat. Semua warna lurus melalui dalam peringkat 0; dalam setiap peringkat yang lebih tinggi, setiap warna keluar pada sudutnya sendiri.", facts: s => fx(s, 'grating', c => { const lp = M.gratingLines(c); return M.GR.lam.map(l => [`${l} nm, m = 1`, deg(M.orderAngle(1, l, lp))]); }) },
  gAngle: { text: "Sudut peringkat pertama bagi cahaya hijau, dengan sin θ = λ/d.", facts: s => fx(s, 'grating', c => [['θ₁', deg(M.orderAngle(1, 532, M.gratingLines(c)))]]) },
  crystal: { text: `Garam batu, satah atom berjarak ${M.NACL.d.toFixed(3)} nm (natrium dan klorin berselang-seli).`, facts: () => [['d', `${M.NACL.d.toFixed(3)} nm`]] },
  xIn: { text: `Sinar-X Kα kuprum, λ = ${M.CU_KA} nm.`, facts: s => fx(s, 'bragg', c => [['θ', deg(M.braggTheta(c))]]) },
  xOut: { text: "Pantulan daripada satah-satah berturutan. Ia bertambah dengan kuat hanya apabila sefasa.", facts: s => fx(s, 'bragg', c => { const p = M.braggPath(M.braggTheta(c)); return [["2d sin θ", `${p.toFixed(2)} λ`], ["sefasa", Math.abs(p - Math.round(p)) < 0.05 && Math.round(p) > 0 ? 'yes' : 'no']]; }) },
  extra: { text: "Lintasan tambahan sinar bawah: d sin θ masuk dan d sin θ keluar.", facts: s => fx(s, 'bragg', c => [["2d sin θ", `${(2 * M.NACL.d * Math.sin(M.braggTheta(c) * Math.PI / 180)).toFixed(4)} nm`]]) },
  glance: { text: "Sudut tuju θ, diukur daripada satah (bukan daripada normal, seperti dalam bahagian optik yang lain).", facts: s => fx(s, 'bragg', c => [['θ', deg(M.braggTheta(c))], ["m = 1 pada", deg(M.braggAngle(1))]]) },
};
