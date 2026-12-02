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
    kicker: "Bab 6", title: "Difraksi", sub: "celah, apertur, dan kisi",
    body: `
      <p class="lede">Cahaya yang melewati tepi atau melalui sebuah celah menyebar ke daerah bayangan. Ini adalah interferensi yang sama seperti di Bab 5, kali ini antara gelombang dari setiap titik pada satu celah, dan ia menetapkan batas keras bagi ketajaman setiap bayangan.</p>
      <p>Pada gambar, sebuah kisi dengan ratusan celah per milimeter menguraikan cahaya putih: lurus ke depan, semua warna tetap menyatu; di setiap sisi, tiap warna keluar pada sudutnya sendiri, biru dibelokkan paling kecil dan merah paling besar, berulang orde demi orde. Saat celah-celahnya makin rapat, kipas cahayanya makin lebar.</p>
      <p>Bab ini dimulai dari gambaran Huygens tentang penyebaran gelombang, lalu menghitung pola satu celah dan lensa bulat, dan diakhiri dengan kisi serta difraksi sinar-X yang mengungkap jarak antaratom.</p>
`,
    cam: { target: [ST.grating + 4, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'orders', look: {}, scene: 'grating',
    fig: "Kisi menyebarkan cahaya menjadi orde-orde",
  },
  {
    kicker: '6.1', title: "Prinsip Huygens", sub: "setiap titik adalah sumber baru",
    body: `
      <p class="lede">Christiaan Huygens (1678): setiap titik pada muka gelombang bertindak sebagai sumber gelombang bola kecil, dan muka gelombang sesaat kemudian adalah permukaan yang menyinggung semuanya.</p>
      <p>Untuk gelombang yang terbuka, ini hanya membentuk kembali puncak datar yang sama. Pada celah di sebuah penghalang, gelombang kecil dari tepi-tepinya tidak punya tetangga yang meluruskannya, sehingga puncak gelombang di balik celah melengkung masuk ke daerah bayangan: <b>difraksi</b>. Fresnel kemudian menambahkan bahwa gelombang-gelombang kecil itu berinterferensi, yang menghasilkan arah terang dan gelap pada halaman berikutnya.</p>
      <p>Seberapa jauh gelombang menyebar bergantung pada lebar celah <i>a</i> dibandingkan dengan panjang gelombang. Arah gelap pertama berada pada</p>
      <div class="eq">${tex(String.raw`\sin\theta = \frac{\lambda}{a}`)}</div>
      <p>Pada gambar, celah menyempit dari ${M.HUY.hi}λ ke ${M.HUY.lo}λ dan garis putus-putus berayun dari ±${M.spreadOf(M.HUY.hi).toFixed(0)}° ke ±${M.spreadOf(M.HUY.lo).toFixed(0)}°. Sebuah pintu (sekitar satu meter) selebar 2 juta panjang gelombang cahaya, sehingga cahaya melewatinya hampir tanpa menyebar dan membentuk bayangan yang tajam; bunyi, dengan panjang gelombang sekitar satu meter, menyebar mengitari pintu. Perbedaan itulah sebabnya optika geometri berlaku untuk cahaya pada ukuran sehari-hari.</p>
    `,
    cam: { target: [ST.huygens + 2.2, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'spread', look: {}, scene: 'huygens',
    fig: "Gelombang menyebar melalui celah",
  },
  {
    kicker: '6.2', title: "Celah tunggal", sub: "gelap saat dua separuh celah saling meniadakan",
    body: `
      <p class="lede">Bagi celah selebar <i>a</i> menjadi dua separuh. Pada sudut ketika sinar dari tepi atas menempuh jarak λ lebih jauh daripada sinar dari tepi bawah, setiap gelombang kecil di separuh atas punya pasangan di separuh bawah yang tertinggal setengah panjang gelombang, dan keduanya saling meniadakan berpasangan: gelap.</p>
      <div class="eq">${tex(String.raw`a\sin\theta = m\lambda, \qquad m = \pm 1, \pm 2, \ldots \quad \text{(dark)}`)}</div>
      <p>Menjumlahkan semua gelombang kecil memberikan intensitas:</p>
      <div class="eq">${tex(String.raw`I = I_0\left(\frac{\sin\beta}{\beta}\right)^{2}, \qquad \beta = \frac{\pi a \sin\theta}{\lambda}`)}</div>
      <p>Pita terang pusat membentang sampai pita gelap pertama di kedua sisi, sehingga pada layar sejauh <i>L</i> lebarnya <b>2λ<i>L</i>/<i>a</i></b>, dua kali lebar pita samping; pita samping pertama hanya ${(M.SIDE1 * 100).toFixed(1)}% seterang pusat. Dengan cahaya helium-neon (${S.lam} nm), celah ${S.ex.toFixed(2)} mm, dan layar sejauh ${S.L.toFixed(2)} m, lebar pita pusat adalah ${M.SS_W.toFixed(1)} mm.</p>
      <p>Pada gambar, celah menyempit dari ${S.hi} mm ke ${S.lo} mm dan pola menyebar: makin sempit bukaannya, makin lebar cahayanya. Hubungan berbanding terbalik antara ukuran bukaan dan sudut penyebaran cahayanya itulah inti difraksi. Pita-pita celah ganda (Bab 5) adalah garis-garis halus pola ini: lebar celah menentukan selubungnya, jarak antarcelah menentukan pita-pita di dalamnya.</p>
    `,
    cam: { target: [ST.single, 3.8, 0], az: 0, el: 6, dist: 34 }, lit: 'central', look: {}, scene: 'single',
    fig: "Pola celah tunggal",
  },
  {
    kicker: '6.3', title: "Apertur melingkar dan daya urai", sub: "kriteria Rayleigh",
    body: `
      <p class="lede">Lensa atau cermin adalah bukaan bulat. Sumber titik yang jauh yang dilihat melaluinya tidak membentuk bayangan berupa titik, melainkan <b>pola Airy</b>, cakram terang dengan cincin-cincin redup, yang cincin gelap pertamanya berada pada</p>
      <div class="eq">${tex(String.raw`\sin\theta = 1.22\,\frac{\lambda}{D}`)}</div>
      <p>Angka 1.22 berasal dari bentuk bulat: ia adalah nol pertama fungsi Bessel <i>J</i><sub>1</sub>, ${M.FIRST_ZERO}, dibagi π.</p>
      <p>Dua sumber titik, misalnya dua bintang atau dua titik pada selembar kertas, hanya dapat dibedakan jika cakram Airy keduanya tidak menyatu. Kriteria Lord Rayleigh: keduanya <b>tepat terpisah</b> ketika pusat yang satu jatuh pada cincin gelap pertama yang lain. Jumlah intensitasnya lalu turun hingga sekitar ${(73.5).toFixed(1)}% di antara kedua puncak. Pada gambar, jarak pisahnya bergerak dari ${M.AI.lo} sampai ${M.AI.hi} kali batas itu.</p>
      <p>Pupil mata selebar ${M.EYE.D * 1000} mm, pada cahaya hijau (${M.EYE.lam * 1e9} nm):</p>
      <div class="eq">${tex(String.raw`\theta = 1.22\,\frac{${M.EYE.lam * 1e9} \times 10^{-9}\ \text{m}}{${M.EYE.D} \ \text{m}} = ${st(M.EYE_TH)}\ \text{rad}`)}</div>
      <p>sekitar ${(M.EYE_TH * 180 / Math.PI * 60).toFixed(2)} menit busur, mendekati ketajaman mata yang sebenarnya. Cermin Teleskop Luar Angkasa Hubble yang berdiameter ${M.HUBBLE.D} m mencapai ${sci(M.HUBBLE_TH)} rad, ${(M.HUBBLE_TH * M.RAD2ARCSEC).toFixed(3)} detik busur: teleskop yang lebih besar melihat detail yang lebih halus dan cahaya yang lebih redup. Batas yang sama membatasi mikroskop pada kira-kira setengah panjang gelombang, dan menentukan ukuran bintik laser yang membaca cakram Blu-ray.</p>
    `,
    cam: { target: [ST.airy, 1.6, 0], az: 0, el: 6, dist: 34 }, lit: 'sumAiry', look: {}, scene: 'airy',
    fig: "Kriteria Rayleigh",
  },
  {
    kicker: '6.4', title: "Kisi difraksi", sub: "banyak celah, arah yang tajam",
    body: `
      <p class="lede"><b>Kisi</b> adalah sejumlah besar celah (atau alur) berjarak sama, terpisah sejauh <i>d</i>. Gelombang dari semuanya sefase hanya di tempat selisih lintasan antartetangga berupa bilangan bulat panjang gelombang:</p>
      <div class="eq">${tex(String.raw`d\sin\theta = m\lambda`)}</div>
      <p>syaratnya sama seperti dua celah, tetapi dengan ribuan sumber, garis terang menjadi sangat sempit dan cahaya di antaranya hampir seluruhnya saling meniadakan. Kisi dengan ${M.GR.lpmm} garis per mm memiliki <i>d</i> = ${M.dOf(M.GR.lpmm).toFixed(0)} nm. Cahaya laser hijau (532 nm) meninggalkannya pada ${g532[0].toFixed(1)}° di orde pertama, ${g532[1].toFixed(1)}° di orde kedua, dan ${g532[2].toFixed(1)}° di orde ketiga; orde keempat memerlukan sin θ > 1, jadi tidak ada.</p>
      <p>Setiap panjang gelombang punya sudutnya sendiri, jadi kisi adalah spektrometer, lebih linear dan lebih dispersif daripada prisma. Pada gambar, kerapatan garis naik dari ${M.GR.lo} ke ${M.GR.hi} garis per mm dan orde-orde berwarna bergerak ke luar.</p>
      <p>Seberapa dekat dua panjang gelombang masih dapat dipisahkan disebut <b>daya urai</b>, yaitu jumlah garis yang disinari, <i>N</i>, dikali orde:</p>
      <div class="eq">${tex(String.raw`R = \frac{\lambda}{\Delta\lambda} = mN`)}</div>
      <p>Memisahkan dua garis kuning natrium, ${M.NA_D[0]} dan ${M.NA_D[1]} nm, memerlukan <i>R</i> ≈ ${M.NA_R.toFixed(0)}: paling sedikit ${M.linesNeeded(1)} garis pada orde pertama. Kilau pelangi pada CD atau DVD adalah jarak lintasannya yang bekerja sebagai kisi pantul.</p>
    `,
    cam: { target: [ST.grating + 4, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'gAngle', look: {}, scene: 'grating',
    fig: "Kisi difraksi",
  },
  {
    kicker: '6.5', title: "Difraksi sinar-X", sub: "kristal sebagai kisi",
    body: `
      <p class="lede">Sinar-X memiliki panjang gelombang sekitar 0.1 nm, yaitu jarak antaratom dalam zat padat. Bidang-bidang atom dalam kristal masing-masing memantulkan sedikit berkas sinar-X, dan pantulan-pantulan itu hanya menjumlah pada sudut ketika mereka sefase.</p>
      <p>Sinar yang dipantulkan bidang berikutnya di bawahnya menempuh lintasan tambahan 2<i>d</i> sin θ, dengan θ adalah sudut datang miring yang diukur dari bidang. Pantulan kuat memerlukan selisih itu berupa bilangan bulat panjang gelombang, yaitu <b>syarat Bragg</b> (W. H. dan W. L. Bragg, 1913):</p>
      <div class="eq">${tex(String.raw`2d\sin\theta = m\lambda`)}</div>
      <p>Garam batu memiliki sel kubik dengan sisi ${M.NACL.a.toFixed(3)} nm, dengan satu keluarga bidang berjarak ${M.NACL.d.toFixed(3)} nm. Sinar-X Kα tembaga (λ = ${M.CU_KA} nm) dipantulkan dari bidang-bidang itu pada</p>
      <div class="eq">${tex(String.raw`\theta_1 = \sin^{-1}\frac{${M.CU_KA}}{2(${M.NACL.d.toFixed(3)})} = ${M.braggAngle(1).toFixed(2)}^\circ, \qquad \theta_2 = ${M.braggAngle(2).toFixed(2)}^\circ`)}</div>
      <p>Pada gambar, sudut berkas bergerak dari ${M.BR.lo}° ke ${M.BR.hi}°, dan selisih lintasan (merah) bertambah hingga tepat satu panjang gelombang pada ${M.braggAngle(1).toFixed(1)}°. Dibalik, sudut yang terukur memberi jarak antarbidang, dan jarak itu memberi strukturnya: beginilah susunan atom dalam garam, logam, dan pada 1953 heliks ganda DNA, berhasil diungkap.</p>
    `,
    cam: { target: [ST.bragg, -0.4, 0], az: 0, el: 6, dist: 42 }, lit: 'extra', look: {}, scene: 'bragg',
    fig: "Pemantulan Bragg",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
const deg = x => `${x.toFixed(1)}°`;
export const PLATES = {
  gap: { text: "Sebuah celah pada penghalang, selebar beberapa panjang gelombang. Celah itu menyempit dan melebar sepanjang putaran.", facts: s => fx(s, 'huygens', c => [['a', `${M.gapOf(c).toFixed(1)} λ`]]) },
  plane: { text: "Gelombang datar yang datang: puncak-puncak lurus, berjarak satu panjang gelombang.", facts: () => [] },
  spread: { text: "Puncak-puncak di balik celah: lurus di tengah, melengkung di tiap tepi masuk ke daerah bayangan.", facts: s => fx(s, 'huygens', c => [["gelap pertama pada", `±${deg(M.spreadOf(M.gapOf(c)))}`]]) },
  wavelets: { text: "Gelombang kecil Huygens dari titik-titik di sepanjang celah. Masing-masing menyebar sebagai setengah lingkaran; puncak baru menyinggung semuanya.", facts: () => [] },
  slitPattern: { text: "Intensitas pada layar sejauh 1 m, untuk cahaya helium-neon melalui satu celah.", facts: s => fx(s, 'single', c => [['a', `${M.slitA(c).toFixed(3)} mm`], ['λ', `${S.lam} nm`]]) },
  darks: { text: "Pita gelap pertama, di mana a sin θ = ±λ: kedua separuh celah saling meniadakan.", facts: s => fx(s, 'single', c => [['at', `±${M.darkY(1, M.slitA(c)).toFixed(2)} mm`]]) },
  central: { text: "Pita terang pusat, selebar 2λL/a: dua kali selebar tiap pita samping.", facts: s => fx(s, 'single', c => [['width', `${M.centralWidth(M.slitA(c)).toFixed(1)} mm`]]) },
  starA: { text: "Bayangan sumber titik pertama: cakram Airy dan cincin-cincinnya yang redup.", facts: () => [["cincin gelap pertama", "sin θ = 1.22 λ/D"]] },
  starB: { text: "Bayangan sumber kedua, bentuknya sama, bergeser sebesar jarak sudut keduanya.", facts: s => fx(s, 'airy', c => [['separation', `${M.sepOf(c).toFixed(2)} × 1.22λ/D`]]) },
  sumAiry: { text: "Kedua intensitas dijumlahkan: apa yang diterima detektor atau retina. Di bawah batas Rayleigh, lekukan di antara kedua puncak menghilang.", facts: s => fx(s, 'airy', c => { const sep = M.sepOf(c), dx = sep * M.FIRST_ZERO, mid = 2 * M.airy(dx / 2), peak = 1 + M.airy(dx); return [["lekukan di antara kedua puncak", `${(mid / peak * 100).toFixed(0)}% dari puncak`]]; }) },
  grating: { text: "Kisi difraksi: banyak celah sejajar yang berjarak sama.", facts: s => fx(s, 'grating', c => { const lp = M.gratingLines(c); return [["garis per mm", lp.toFixed(0)], ['d', `${M.dOf(lp).toFixed(0)} nm`]]; }) },
  beamIn: { text: "Cahaya putih, di sini tiga warna: biru 450 nm, hijau 532 nm, merah 650 nm.", facts: () => [] },
  orders: { text: "Orde-orde. Semua warna lurus ke depan pada orde 0; pada setiap orde yang lebih tinggi, tiap warna keluar pada sudutnya sendiri.", facts: s => fx(s, 'grating', c => { const lp = M.gratingLines(c); return M.GR.lam.map(l => [`${l} nm, m = 1`, deg(M.orderAngle(1, l, lp))]); }) },
  gAngle: { text: "Sudut orde pertama untuk cahaya hijau, di mana sin θ = λ/d.", facts: s => fx(s, 'grating', c => [['θ₁', deg(M.orderAngle(1, 532, M.gratingLines(c)))]]) },
  crystal: { text: `Garam batu, bidang-bidang atom berjarak ${M.NACL.d.toFixed(3)} nm (natrium dan klorin berselang-seling).`, facts: () => [['d', `${M.NACL.d.toFixed(3)} nm`]] },
  xIn: { text: `Sinar-X Kα tembaga, λ = ${M.CU_KA} nm.`, facts: s => fx(s, 'bragg', c => [['θ', deg(M.braggTheta(c))]]) },
  xOut: { text: "Pantulan dari bidang-bidang yang berurutan. Mereka menjumlah kuat hanya ketika sefase.", facts: s => fx(s, 'bragg', c => { const p = M.braggPath(M.braggTheta(c)); return [["2d sin θ", `${p.toFixed(2)} λ`], ["sefase", Math.abs(p - Math.round(p)) < 0.05 && Math.round(p) > 0 ? 'yes' : 'no']]; }) },
  extra: { text: "Lintasan tambahan sinar bawah: d sin θ masuk dan d sin θ keluar.", facts: s => fx(s, 'bragg', c => [["2d sin θ", `${(2 * M.NACL.d * Math.sin(M.braggTheta(c) * Math.PI / 180)).toFixed(4)} nm`]]) },
  glance: { text: "Sudut miring θ, diukur dari bidang (bukan dari garis normal, seperti di bagian optika lainnya).", facts: s => fx(s, 'bragg', c => [['θ', deg(M.braggTheta(c))], ["m = 1 pada", deg(M.braggAngle(1))]]) },
};
