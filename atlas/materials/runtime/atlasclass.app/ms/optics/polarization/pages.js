// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = M.fresnel(M.TH_B);

export const PAGES = [
  {
    kicker: "Bab 7", title: "Pengutuban", sub: "arah cahaya bergetar",
    body: `
      <p class="lede">Cahaya ialah gelombang melintang: medan elektriknya berayun pada sudut tegak dengan arah perjalanannya. Arah ia berayun ialah pengutubannya, tidak kelihatan oleh mata dan terdapat di mana-mana dalam teknologi, daripada cermin mata hitam hingga setiap skrin LCD.</p>
      <p>Dalam rajah, cahaya tak terkutub, berayun ke semua arah, bertemu dua pengutub. Yang pertama melalukan separuhnya, kini berayun dalam satu arah sahaja. Yang kedua, diputar melalui θ, melalukan bahagian cos² θ daripadanya; pada 90° tiada apa yang melalui.</p>
      <p>Bab ini menamakan keadaan pengutuban, kemudian mengikuti bagaimana cahaya menjadi terkutub: melalui pengutub, melalui pantulan pada sudut Brewster, dalam hablur yang memperlahankan satu arah, dan melalui serakan di langit.</p>
    `,
    cam: { target: [ST.malus, -1.2, 0], az: 28, el: 14, dist: 40 }, lit: 'after', look: {}, scene: 'malus',
    fig: "Cahaya melalui dua pengutub",
  },
  {
    kicker: '7.1', title: "Keadaan pengutuban", sub: "linear, membulat, elips",
    body: `
      <p class="lede">Mana-mana medan merentasi alur ialah bahagian <i>y</i> ditambah bahagian <i>z</i>. Setiap satu berayun pada frekuensi cahaya; yang penting ialah sejauh mana yang satu ketinggalan di belakang yang lain, iaitu fasa φ.</p>
      <div class="eq">${tex(String.raw`E_y = E\cos(kx-\omega t), \quad E_z = E\cos(kx-\omega t-\varphi)`)}</div>
      <ul>
        <li><b>φ = 0 atau π:</b> kedua-dua bahagian naik dan turun bersama, dan medan berayun ke depan dan ke belakang di sepanjang satu garis: pengutuban <b>linear</b>, di sini pada ±45°.</li>
        <li><b>φ = ±π/2</b> dengan bahagian yang sama: satu berada pada puncaknya apabila yang lain sifar, dan medan berputar pada panjang yang tetap: pengutuban <b>membulat</b>, hujungnya menjejaki heliks sepanjang alur.</li>
        <li>Selain itu: <b>elips</b>, kes am.</li>
      </ul>
      <p>Dalam rajah, φ berputar satu pusingan dan pandangan hujung di sebelah kanan melalui ketiga-tiganya. Cahaya daripada matahari atau mentol ialah <b>tak terkutub</b>: arahnya berubah secara rawak terlalu pantas untuk diikuti, maka secara purata ia tidak mempunyai arah pilihan.</p>
    `,
    cam: { target: [ST.states + 2, 0, 0], az: 22, el: 18, dist: 48 }, lit: 'eField', look: {}, scene: 'states',
    fig: "Medan sepanjang alur",
  },
  {
    kicker: '7.2', title: "Pengutub dan hukum Malus", sub: "I = I₀ cos² θ",
    body: `
      <p class="lede">Pengutub melalukan bahagian medan di sepanjang paksi pemancarannya dan menyerap yang selebihnya. Pengutub kepingan plastik Edwin Land (dari 1929) melakukannya dengan molekul panjang yang tersusun dalam satu arah.</p>
      <p>Cahaya terkutub linear pada sudut θ kepada paksi mengekalkan bahagian <i>E</i> cos θ, dan keamatan berkadar dengan kuasa dua medan, maka</p>
      <div class="eq">${tex(String.raw`I = I_0\cos^{2}\theta`)}</div>
      <p>Inilah hukum Malus (Étienne-Louis Malus, 1809). Cahaya tak terkutub, dipuratakan merentasi setiap arah, kehilangan tepat separuh pada pengutub pertama, kerana purata cos² θ ialah ½.</p>
      <p>Dua pengutub pada 90° tidak melalukan apa-apa. Selitkan pengutub ketiga di antara keduanya pada 45° dan cahaya melalui semula: ½ × cos² 45° × cos² 45° = ${M.THREE_POL.toFixed(3)}, satu perlapan daripada asal. Setiap pengutub bukan sahaja menghalang; ia menetapkan arah baharu. Skrin LCD berfungsi dengan cara ini: hablur cecair di antara pengutub bersilang memutar arah cahaya, atau tidak, piksel demi piksel.</p>
    `,
    cam: { target: [ST.malus, -1.2, 0], az: 28, el: 14, dist: 40 }, lit: 'malusPlot', look: {}, scene: 'malus',
    fig: "Hukum Malus",
  },
  {
    kicker: '7.3', title: "Pengutuban melalui pantulan", sub: "Sudut Brewster",
    body: `
      <p class="lede">Cahaya yang memantul daripada kaca atau air dipantulkan secara berbeza bagi kedua-dua bahagiannya: <b>s</b>, medan merentasi satah tuju, dan <b>p</b>, medan di dalamnya.</p>
      <p>Pada satu sudut, bahagian p tidak memantul sama sekali, dan cahaya terpantul terkutub s sepenuhnya. David Brewster menemuinya pada 1815:</p>
      <div class="eq">${tex(String.raw`\tan\theta_B = \frac{n_2}{n_1}`)}</div>
      <p>Untuk kaca (<i>n</i> = ${M.BR.n2.toFixed(2)}) θ<sub>B</sub> = ${M.TH_B.toFixed(1)}°, untuk air ${M.TH_B_WATER.toFixed(1)}°. Pada sudut itu, sinar terpantul dan terbias berbeza tepat 90°: medan p dalam kaca terpaksa memancar lurus di sepanjang arah pantulan, yang tidak boleh dilakukan oleh cas yang berayun.</p>
      <p>Dalam rajah, sudut bergerak daripada ${M.BR.lo}° kepada ${M.BR.hi}°. Tegak lurus, kedua-dua bahagian memantul ${(M.R0 * 100).toFixed(0)}%; pada θ<sub>B</sub> p jatuh kepada 0 sementara s ialah ${(f.Rs * 100).toFixed(1)}%. Silau daripada jalan atau tasik kebanyakannya terkutub mengufuk atas sebab ini, maka cermin mata hitam terkutub mempunyai paksi pemancaran menegak.</p>
    `,
    cam: { target: [ST.brewster - 3.5, -3.4, 0], az: 0, el: 6, dist: 40 }, lit: 'reflected', look: {}, scene: 'brewster',
    fig: "Sudut Brewster",
  },
  {
    kicker: '7.4', title: "Dwibiasan dan plat gelombang", sub: "satu arah lebih perlahan daripada yang lain",
    body: `
      <p class="lede">Dalam sesetengah hablur, cahaya yang terkutub di sepanjang satu paksi bergerak lebih perlahan daripada di sepanjang yang lain: hablur itu mempunyai dua indeks biasan. Indeks kalsit ialah ${M.CC.no.toFixed(3)} dan ${M.CC.ne.toFixed(3)}, begitu berbeza sehingga bongkah kalsit menunjukkan dua imej bagi apa-apa yang dilihat melaluinya.</p>
      <p>Plat nipis yang dipotong dengan kedua-dua paksi merentasi alur menyebabkan bahagian perlahan ketinggalan dengan fasa</p>
      <div class="eq">${tex(String.raw`\Gamma = \frac{2\pi\,\Delta n\, t}{\lambda}`)}</div>
      <p>Hantar masuk cahaya yang terkutub pada 45° kepada paksi, supaya kedua-dua bahagian sama. <b>Plat suku gelombang</b> (Γ = π/2) menjadikannya membulat; <b>plat separuh gelombang</b> (Γ = π) menjadikannya linear semula, dibalikkan ke pepenjuru yang lain. Rajah ini menggerakkan Γ daripada 0 kepada π dan kembali.</p>
      <p>Kuarza hanya berbeza Δ<i>n</i> = ${(M.QZ.ne - M.QZ.no).toFixed(4)}, maka plat suku gelombang untuk cahaya natrium (${M.QZ.lam} nm) setebal ${M.QUARTER.toFixed(1)} µm; dalam kalsit ia akan setebal ${M.QUARTER_CALCITE.toFixed(2)} µm, terlalu nipis untuk dibuat. Pengutuban membulat ialah cara banyak cermin mata pawagam 3D menghantar gambar yang berbeza kepada setiap mata.</p>
    `,
    cam: { target: [ST.plate + 3, 0, 0], az: 22, el: 18, dist: 50 }, lit: 'outLight', look: {}, scene: 'plate',
    fig: "Plat gelombang",
  },
  {
    kicker: '7.5', title: "Pengutuban melalui serakan", sub: "langit biru, matahari terbenam merah",
    body: `
      <p class="lede">Cahaya matahari menggerakkan elektron dalam setiap molekul udara untuk bergetar di sepanjang medannya. Cas yang bergetar memancar ke semua arah kecuali di sepanjang garis gerakannya sendiri.</p>
      <p>Molekul jauh lebih kecil daripada panjang gelombang, maka ia menyerak berkadar dengan 1/λ⁴ (Lord Rayleigh, 1871). Cahaya biru pada 450 nm menyerak ${M.BLUE_RED.toFixed(2)} kali sekuat merah pada 700 nm, dan langit bersinar biru. (Cahaya matahari mempunyai kurang ungu, dan mata kita kurang peka kepadanya, maka langit tidak berwarna ungu.) Pada waktu matahari terbenam, cahaya melalui begitu banyak udara sehingga kebanyakan biru diserakkan keluar dalam perjalanan, meninggalkan merah.</p>
      <p>Lihat langit 90° daripada matahari: cahaya yang sampai kepada anda hanya boleh datang daripada getaran merentasi garis pandangan anda, maka ia sangat terkutub. Dalam rajah, cahaya yang diserakkan lurus ke atas berayun hanya di sepanjang <i>z</i>. Putar cermin mata hitam terkutub sambil melihat ke sana dan langit menjadi gelap; lebah madu membaca corak ini untuk bernavigasi.</p>
    `,
    cam: { target: [ST.scatter - 3, -0.8, 0], az: 22, el: 14, dist: 44 }, lit: 'scatterUp', look: {}, scene: 'scatter',
    fig: "Serakan Rayleigh",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
const deg = x => `${x.toFixed(1)}°`;
const pct = x => `${(x * 100).toFixed(1)}%`;
export const PLATES = {
  eY: { text: "Bahagian y medan elektrik, gelombang kosinus di sepanjang alur.", facts: () => [] },
  eZ: { text: "Bahagian z, gelombang yang sama teranjak ke belakang mengikut fasa φ.", facts: s => fx(s, 'states', c => [['φ', `${(M.phiOf(c) / Math.PI).toFixed(2)}π`]]) },
  eField: { text: "Jumlah medan pada setiap titik di sepanjang alur: bahagian y dan z ditambah sebagai anak panah.", facts: s => fx(s, 'states', c => [['state', M.stateName(M.phiOf(c))]]) },
  endOn: { text: "Alur dilihat dari hujung: lintasan yang dijejaki oleh hujung medan dalam satu kitaran. Garis, bulatan atau elips.", facts: s => fx(s, 'states', c => [['state', M.stateName(M.phiOf(c))]]) },
  unpol: { text: "Cahaya tak terkutub, medannya berayun ke arah yang berubah secara rawak.", facts: () => [['intensity', 'I₀']] },
  pol1: { text: "Pengutub pertama, paksi pemancarannya menegak. Ia melalukan separuh cahaya tak terkutub.", facts: () => [['passes', "½ I₀"]] },
  between: { text: "Cahaya di antara pengutub: terkutub linear di sepanjang paksi pertama.", facts: () => [['intensity', "½ I₀"]] },
  pol2: { text: "Pengutub kedua (penganalisis), diputar θ daripada yang pertama.", facts: s => fx(s, 'malus', c => [['θ', deg(M.malusAngle(c))]]) },
  after: { text: "Cahaya melalui kedua-duanya: terkutub di sepanjang paksi kedua, dengan keamatan ½ I₀ cos² θ.", facts: s => fx(s, 'malus', c => [['intensity', `${(0.5 * M.malus(M.malusAngle(c))).toFixed(3)} I₀`]]) },
  malusPlot: { text: "Hukum Malus: keamatan melalui kedua-dua pengutub melawan sudut di antara keduanya.", facts: s => fx(s, 'malus', c => [['θ', deg(M.malusAngle(c))], ["cos² θ", M.malus(M.malusAngle(c)).toFixed(3)]]) },
  glass: { text: `Kaca, n = ${M.BR.n2.toFixed(2)}.`, facts: () => [["Sudut Brewster", deg(M.TH_B)]] },
  incident: { text: "Cahaya tak terkutub tiba: bahagian s (keluar dari halaman) dan p (dalam halaman) yang sama.", facts: s => fx(s, 'brewster', c => [['θ', deg(M.brTheta(c))]]) },
  reflected: { text: "Cahaya terpantul. Bahagian p-nya lenyap pada sudut Brewster, meninggalkannya terkutub s sepenuhnya.", facts: s => fx(s, 'brewster', c => { const r = M.fresnel(M.brTheta(c)); return [["s terpantul", pct(r.Rs)], ["p terpantul", pct(r.Rp)]]; }) },
  refracted: { text: "Cahaya yang memasuki kaca, dibengkokkan ke arah normal oleh hukum Snell.", facts: s => fx(s, 'brewster', c => [["sudut pembiasan", deg(M.snellT(M.brTheta(c)))]]) },
  fresnelPlot: { text: "Bahagian cahaya s dan p yang dipantulkan daripada udara ke kaca pada setiap sudut (persamaan Fresnel). Lengkung p menyentuh sifar pada sudut Brewster.", facts: () => [['head-on', pct(M.R0)], ["p ialah sifar pada", deg(M.TH_B)]] },
  plate: { text: "Plat gelombang: hirisan hablur dwibiasan dengan dua paksinya merentasi alur.", facts: s => fx(s, 'plate', c => [['Γ', `${(M.gammaOf(c) / (2 * Math.PI)).toFixed(3)} λ`], ["ketebalan kuarza", `${M.thickOf(M.gammaOf(c)).toFixed(1)} µm`]]) },
  axes: { text: "Paksi pantas (merah) dan paksi perlahan (biru). Cahaya yang terkutub di sepanjang paksi perlahan ketinggalan.", facts: () => [["kuarza, pantas", `n = ${M.QZ.no}`], ["kuarza, perlahan", `n = ${M.QZ.ne}`]] },
  inLight: { text: "Cahaya tiba, terkutub linear pada 45° kepada paksi.", facts: () => [] },
  outLight: { text: "Cahaya keluar: bahagian perlahannya ditunda sebanyak Γ.", facts: s => fx(s, 'plate', c => [['Γ', `${(M.gammaOf(c) / (2 * Math.PI)).toFixed(3)} λ`]]) },
  exitEnd: { text: "Cahaya yang keluar, dilihat dari hujung: garis pada Γ = 0, bulatan pada suku gelombang, pepenjuru yang lain pada separuh gelombang.", facts: () => [["kuarza suku gelombang", `${M.QUARTER.toFixed(1)} µm`]] },
  sunlight: { text: "Cahaya matahari, tak terkutub: medannya di sepanjang y dan z dalam bahagian yang sama.", facts: () => [] },
  molecule: { text: "Molekul udara, kira-kira seribu kali lebih kecil daripada panjang gelombang. Elektronnya bergetar bersama medan dan memancar.", facts: () => [] },
  scatterUp: { text: "Cahaya yang diserakkan lurus ke atas. Getaran y tidak boleh memancar di sepanjang garisnya sendiri, maka hanya bahagian z datang ke arah ini: terkutub.", facts: () => [] },
  forward: { text: "Alur yang diteruskan, dengan sedikit birunya diserakkan keluar.", facts: () => [] },
  scatterPlot: { text: "Serakan Rayleigh melawan panjang gelombang, berbanding cahaya merah pada 700 nm.", facts: s => fx(s, 'scatter', c => [['λ', `${M.lamOf(c).toFixed(0)} nm`], ['relative', `${M.rayleighRel(M.lamOf(c)).toFixed(2)}×`]]) },
};
