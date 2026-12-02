// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2) + '';
const O = M.MIC, T = M.TEL;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Alat optik", sub: "mata, kanta pembesar, mikroskop dan teleskop",
    body: `
      <p class="lede">Alat optik ialah beberapa kanta yang disusun supaya imej terakhir jatuh di tempat yang dapat digunakan oleh mata, lebih besar, atau lebih terang, atau kedua-duanya.</p>
      <p>Dalam rajah, sebuah teleskop mengambil cahaya selari daripada sebuah bintang melalui kanta objek panjang fokus panjang, menumpukannya pada satu titik, dan menghantarnya keluar melalui kanta mata panjang fokus pendek, selari semula tetapi condong ${Math.abs(M.TEL_M)} kali lebih besar. Apabila bintang bergerak melintasi langit, imejnya berayun lapan kali lebih jauh.</p>
      <p>Bab ini bermula dengan alat yang dilayani oleh semua yang lain, iaitu mata, kemudian membina kanta pembesar, mikroskop majmuk dan teleskop daripada kanta dalam Bab 3, dan berakhir dengan apa yang menghadkan kesemuanya: berapa banyak cahaya masuk, dan setajam mana sebuah kanta sebenar dapat menumpukannya.</p>
    `,
    cam: { target: [ST.telescope + 6.8, 0, 0], az: 0, el: 6, dist: 54 }, lit: 'telOut', look: {}, scene: 'telescope',
    fig: "Teleskop pembias",
  },
  {
    kicker: '4.1', title: "Mata", sub: "kanta yang mengubah kuasanya",
    body: `
      <p class="lede">Mata menumpu dengan dua unsur: kornea yang melengkung, yang melakukan kira-kira dua pertiga pembengkokan, dan kanta di belakangnya. Dianggap sebagai satu kanta nipis dengan retina ${M.RETINA} cm di belakangnya (<b>mata terturun</b>), mata yang santai dan tertumpu pada infiniti mempunyai kuasa</p>
      <div class="eq">${tex(String.raw`P = \frac{1}{${(M.RETINA / 100).toFixed(4)}\ \text{m}} = ${M.P_RELAXED.toFixed(1)}\ \text{D}`)}</div>
      <p>Jarak imej tetap, maka untuk menumpu pada objek yang lebih dekat, mata mesti menjadikan kantanya lebih kuat. Otot membolehkan kanta membulat: ini ialah <b>akomodasi</b>. Untuk menumpu pada <b>titik dekat</b> piawai ${M.NEAR} cm, kuasa mesti meningkat sebanyak 1/${(M.NEAR / 100).toFixed(2)} m = ${M.ACCOMMODATION.toFixed(1)} D, kepada ${M.P_NEAR.toFixed(1)} D. Dalam rajah, objek datang dari jauh hingga ${M.NEAR} cm dan kanta menjadi lebih tebal untuk mengekalkan imej pada retina.</p>
      <p>Julat itu mengecil dengan usia, kepada sekitar 1 D pada umur 60, itulah sebabnya cermin mata membaca diperlukan pada usia pertengahan (<b>presbiopia</b>).</p>
      <p>Mata <b>rabun jauh</b> terlalu kuat untuk panjangnya: ia tidak dapat menumpu melebihi <b>titik jauh</b>-nya. Dengan titik jauh pada ${M.MYOPE.far} cm, kanta mencapah mesti menjadikan objek yang jauh kelihatan berada ${M.MYOPE.far} cm jauhnya, maka <i>f</i> = ${f(M.MYOPE_F, 0)} cm dan <i>P</i> = ${f(M.MYOPE_P, 1)} D. Mata <b>rabun dekat</b> dengan titik dekatnya pada ${M.HYPER.near} cm memerlukan kanta menumpu yang meletakkan imej sehelai halaman pada jarak ${M.NEAR} cm di ${M.HYPER.near} cm:</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = \frac{1}{${M.NEAR}} - \frac{1}{${M.HYPER.near}} \;\Rightarrow\; f = ${M.HYPER_F.toFixed(1)}\ \text{cm},\ P = +${M.HYPER_P.toFixed(1)}\ \text{D}`)}</div>
    `,
    cam: { target: [ST.eye - 1.7, 0, 0], az: 0, el: 6, dist: 42 }, lit: 'eyeLens', look: {}, scene: 'eye',
    fig: "Mata melakukan akomodasi",
  },
  {
    kicker: '4.2', title: "Kanta pembesar", sub: "lebih sudut, bukan lebih saiz",
    body: `
      <p class="lede">Apa yang menentukan betapa besarnya sesuatu kelihatan ialah sudut yang diisinya pada mata. Membawanya lebih dekat menjadikan sudut lebih besar, tetapi mata tidak dapat menumpu lebih dekat daripada ${M.NEAR} cm. Kanta menumpu membolehkannya datang lebih dekat juga.</p>
      <p>Letakkan objek pada titik fokus kanta dan sinar keluar selari: mata yang santai melihat imej maya pada infiniti, mengisi sudut <i>h</i>/<i>f</i> dan bukan <i>h</i>/${M.NEAR} cm. <b>Pembesaran sudut</b> ialah</p>
      <div class="eq">${tex(String.raw`m_\theta = \frac{${M.NEAR}\ \text{cm}}{f} = \frac{${M.NEAR}}{${M.MAG.f}} = ${M.MAG_INF}`)}</div>
      <p>Gerakkan objek sedikit ke dalam <i>F</i>, ke ${M.MAG_SO_NEAR.toFixed(2)} cm, dan imej maya masuk ke ${M.NEAR} cm, yang terdekat yang dapat ditumpu oleh mata; pembesaran naik kepada 1 + ${M.NEAR}/<i>f</i> = ${M.MAG_NEAR}. Dalam rajah, objek bergerak antara ${M.MAG_SO_NEAR.toFixed(2)} dan ${M.MAG.far} cm, dan sinar putus-putus dijejak ke belakang kepada imej tegak yang besar antara ${M.NEAR} dan ${f(-M.imageAt(M.MAG.f, M.MAG.far), 0)} cm daripada kanta, di sebelah objek. Tolak objek keluar ke <i>F</i> dan imej itu menjauh ke infiniti.</p>
      <p>Panjang fokus yang lebih pendek membesarkan lebih banyak, tetapi kanta tunggal yang kuat sangat herot; kanta pembesar praktikal berhenti pada kira-kira 10×. Selepas itu, dua kanta lebih baik.</p>
    `,
    cam: { target: [ST.magnifier - 6.3, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'magImage', look: {}, scene: 'magnifier',
    fig: "Kanta pembesar",
  },
  {
    kicker: '4.3', title: "Mikroskop majmuk", sub: "dua peringkat pembesaran",
    body: `
      <p class="lede"><b>Kanta objek</b> mikroskop, kanta panjang fokus pendek, menghasilkan imej nyata, songsang dan diperbesar bagi spesimen yang diletakkan tepat di luar titik fokusnya. <b>Kanta mata</b>, sebuah kanta pembesar, kemudian membesarkan imej itu sekali lagi.</p>
      <p>Dalam rajah, kanta objek mempunyai <i>f</i> = ${O.fo} cm dan spesimen berada pada ${O.so} cm, maka imej pertama terbentuk pada</p>
      <div class="eq">${tex(String.raw`s_i = \frac{1}{1/${O.fo} - 1/${O.so}} = ${M.MIC_SI.toFixed(0)}\ \text{cm}, \qquad m_o = -\frac{${M.MIC_SI.toFixed(0)}}{${O.so}} = ${f(M.MIC_MO, 0)}`)}</div>
      <p>Kanta mata (<i>f</i> = ${O.fe} cm) diletakkan dengan imej itu pada titik fokusnya, ${M.MIC_X.toFixed(1)} cm daripada kanta objek, maka cahaya keluar selari dan kanta mata menambah ${M.NEAR}/${O.fe} = ${M.MIC_ME}×. Jumlahnya ialah hasil darab, ${f(M.MIC_M, 0)}.</p>
      <p>Bagi alat sebenar, imej pertama berada pada <b>panjang tiub</b> piawai <i>L</i> melepasi titik fokus kanta objek, memberikan</p>
      <div class="eq">${tex(String.raw`M = -\frac{L}{f_o}\cdot\frac{${M.NEAR}\ \text{cm}}{f_e} = -\frac{${M.LAB.L}}{${M.LAB.fo}}\cdot\frac{${M.NEAR}}{${M.LAB.fe}} = ${f(M.LAB_M, 0).replace('−', '-')}`)}</div>
      <p>untuk tiub ${M.LAB.L * 10} mm, kanta objek ${M.LAB.fo * 10} mm (bertanda 40×) dan kanta mata ${M.LAB.fe * 10} mm (10×). Pembesaran yang melebihi kira-kira 1000× tidak mendedahkan lebih banyak butiran: pembelauan (Bab 6) mengaburkan apa-apa yang lebih halus daripada kira-kira setengah panjang gelombang cahaya.</p>
    `,
    cam: { target: [ST.microscope + 7.2, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'micRays', look: {}, scene: 'microscope',
    fig: "Mikroskop majmuk",
  },
  {
    kicker: '4.4', title: "Teleskop", sub: "membesarkan sudut",
    body: `
      <p class="lede">Sebuah bintang pada hakikatnya berada pada infiniti: cahayanya tiba sebagai sinar selari, condong mengikut sudut bintang θ. Kanta objek teleskop menumpukannya pada satu titik dalam satah fokusnya, pada jarak <i>f</i><sub>o</sub> tan θ daripada paksi.</p>
      <p>Kanta mata berkongsi satah fokus itu (tiub sepanjang <i>f</i><sub>o</sub> + <i>f</i><sub>e</sub>), maka cahaya keluar daripadanya selari semula pada sudut baharu θ′ dengan tan θ′ = (<i>f</i><sub>o</sub>/<i>f</i><sub>e</sub>) tan θ. Pembesaran sudut ialah</p>
      <div class="eq">${tex(String.raw`M = -\frac{f_o}{f_e} = -\frac{${T.fo}}{${T.fe}} = ${f(M.TEL_M, 0).replace('−', '-')}`)}</div>
      <p>Tanda tolak: teleskop <b>Kepler</b>, dua kanta menumpu, menunjukkan langit terbalik. Dalam rajah, bintang bergerak antara ${f(T.lo)}° dan ${f(T.hi)}°, dan cahaya yang keluar berayun antara ${f(M.telOut(T.hi))}° dan ${f(M.telOut(T.lo))}°. Teleskop <b>Galileo</b> menggunakan kanta mata mencapah yang diletakkan sebelum titik fokus, memberikan pandangan tegak, seperti pada teropong opera.</p>
      <p>Sebuah teleskop pembias kecil dengan kanta objek ${M.SCOPE.fo} mm dan kanta mata ${M.SCOPE.fe} mm membesarkan ${M.SCOPE_M}×: bulan penuh, selebar kira-kira ${M.MOON}°, memenuhi ${(M.MOON * M.SCOPE_M).toFixed(0)}° medan pandangan. Namun, pembesaran bukanlah perkara utama. Tugas teleskop yang lebih besar ialah mengumpul cahaya, yang bertambah dengan luas kanta objeknya, dan meleraikan butiran, yang bertambah dengan diameternya (Bab 6).</p>
    `,
    cam: { target: [ST.telescope + 6.8, 0, 0], az: 0, el: 6, dist: 54 }, lit: 'telImage', look: {}, scene: 'telescope',
    fig: "Teleskop pembias",
  },
  {
    kicker: '4.5', title: "Apertur dan aberasi", sub: "nombor-f, dan mengapa satu kanta tidak mencukupi",
    body: `
      <p class="lede"><b>Pemberhentian apertur</b>, iaitu iris lensa kamera atau anak mata, menghadkan berkas sinar yang diterima oleh kanta. Diameternya <i>D</i> menentukan <b>nombor-f</b>:</p>
      <div class="eq">${tex(String.raw`N = \frac{f}{D}`)}</div>
      <p>Cahaya yang sampai ke setiap titik imej bergantung pada luas pemberhentian berbanding luas imej, iaitu mengikut <i>D</i>²/<i>f</i>², iaitu 1/<i>N</i>². Pemberhentian kamera berubah dengan faktor √2: ${M.STOPS.map(n => `<i>f</i>/${n}`).join(', ')}. Setiap langkah menjadikan cahaya separuh; daripada <i>f</i>/2.8 ke <i>f</i>/4 mengurangkannya sebanyak (4/2.8)² = ${M.lightRatio(2.8, 4).toFixed(2)}. Apertur yang lebih kecil juga memberikan kedalaman medan yang lebih besar, kerana kon cahaya lebih sempit.</p>
      <p>Kanta sebenar mempunyai <b>aberasi</b>. Sinar di tepinya tertumpu lebih pendek daripada sinar di tengah (aberasi sfera, seperti cermin dalam Bab 2), dan ia menyerakkan cahaya. Satu kanta kaca flin daripada Bab 1, dengan <i>f</i> = ${M.AP.f} cm dalam cahaya kuning, menumpukan cahaya biru pada</p>
      <div class="eq">${tex(String.raw`f_F = f_d\,\frac{n_d - 1}{n_F - 1} = ${M.F_BLUE.toFixed(2)}\ \text{cm}`)}</div>
      <p>dan merah pada ${M.F_RED.toFixed(2)} cm, berjarak ${(M.LCA * 10).toFixed(1)} mm: <b>aberasi kromatik</b>, pinggir berwarna di sekeliling setiap tepi. Dalam rajah, pemberhentian membuka dan menutup; fokus berwarna kekal di tempatnya tetapi kekaburan di antaranya bertambah dengan <i>D</i>. Penawarnya ialah <b>doublet akromatik</b>, kanta menumpu kaca kron yang dilekatkan pada kanta mencapah kaca flin yang lebih lemah, yang serakannya saling membatalkan pada dua panjang gelombang. Chester Moor Hall membuat yang pertama pada tahun 1730-an; John Dollond mempatenkannya pada 1758.</p>
    `,
    cam: { target: [ST.aperture + 6, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'stop', look: {}, scene: 'aperture',
    fig: "Pemberhentian apertur dan aberasi kromatik",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`, deg = x => `${f(x, 2)}°`;
const fx = (s, k, fn) => fn(M.T(s, k));
export const PLATES = {
  globe: { text: `Mata, dilukis sebagai mata terturun: satu kanta dengan retina ${M.RETINA} cm di belakangnya.`, facts: () => [["kanta ke retina", cm(M.RETINA)]] },
  retina: { text: "Retina, lapisan peka cahaya di belakang mata. Imej mesti jatuh padanya supaya tajam.", facts: () => [["jarak imej", cm(M.RETINA)]] },
  eyeLens: { text: "Kuasa penumpuan mata, kornea dan kanta bersama. Ototnya membulatkan kanta untuk menambah kuasa bagi objek yang dekat.", facts: s => fx(s, 'eye', c => { const V = M.eyeV(c); return [['object', Number.isFinite(M.eyeS(V)) ? cm(M.eyeS(V)) : "jauh"], ['power', `${(M.P_RELAXED + V).toFixed(1)} D`]]; }) },
  eyeRays: { text: "Sinar daripada satu titik betul-betul di hadapan. Semakin dekat titik itu, semakin banyak sinar merebak apabila tiba, dan semakin banyak kanta mesti membengkokkannya.", facts: s => fx(s, 'eye', c => [["perebakan (vergens)", `${M.eyeV(c).toFixed(2)} D`]]) },
  magLens: { text: `Kanta pembesar, f = +${M.MAG.f} cm.`, facts: () => [['f', cm(M.MAG.f)], ["imej pada ∞", `${M.MAG_INF}×`], ["imej pada 25 cm", `${M.MAG_NEAR}×`]] },
  magObject: { text: `Objek, setinggi ${M.MAG.h} cm, bergerak antara F dan ${M.MAG_SO_NEAR.toFixed(2)} cm.`, facts: s => fx(s, 'magnifier', c => [["<i>s</i><sub>o</sub>", cm(M.magSo(c))]]) },
  magImage: { text: "Imej maya: tegak, diperbesar, dan cukup jauh untuk mata menumpu padanya.", facts: s => fx(s, 'magnifier', c => { const so = M.magSo(c), si = M.imageAt(M.MAG.f, so); return [["<i>s</i><sub>i</sub>", Math.abs(si) > 1e4 ? '∞' : cm(si)], ["pembesaran sudut", `${(M.NEAR / M.MAG.f + (Math.abs(si) > 1e4 ? 0 : M.NEAR / Math.abs(si))).toFixed(2)}×`]]; }) },
  magRays: { text: "Dua sinar daripada hujung: satu selari dengan paksi, keluar melalui F yang jauh; satu melalui pusat, terus lurus. Apabila dijejak ke belakang, kedua-duanya bertemu pada imej maya.", facts: () => [] },
  objective: { text: `Kanta objek, f = ${O.fo} cm. Ia membentuk imej nyata, songsang dan diperbesar bagi spesimen.`, facts: () => [["<i>f</i><sub>o</sub>", cm(O.fo)], ["<i>m</i><sub>o</sub>", f(M.MIC_MO, 0)]] },
  eyepiece: { text: `Kanta mata, f = ${O.fe} cm, ${M.MIC_X.toFixed(1)} cm daripada kanta objek: kanta pembesar untuk imej pertama.`, facts: () => [["<i>f</i><sub>e</sub>", cm(O.fe)], ["<i>m</i><sub>e</sub>", `${M.MIC_ME}×`]] },
  specimen: { text: `Spesimen, ${O.so} cm di hadapan kanta objek, tepat di luar titik fokusnya.`, facts: () => [["<i>s</i><sub>o</sub>", cm(O.so)]] },
  micImage: { text: "Imej pertama yang nyata, pada titik fokus kanta mata.", facts: () => [['at', cm(M.MIC_SI)], ['size', `${Math.abs(M.MIC_MO)}× spesimen, songsang`]] },
  micRays: { text: "Tiga sinar daripada puncak spesimen. Ia bersilang pada imej pertama dan keluar daripada kanta mata secara selari, untuk mata yang santai.", facts: () => [['total', `${f(M.MIC_M, 0)}×`]] },
  telObjective: { text: `Kanta objek, f = ${T.fo} cm.`, facts: () => [["<i>f</i><sub>o</sub>", cm(T.fo)]] },
  telEyepiece: { text: `Kanta mata, f = ${T.fe} cm, ${T.fo + T.fe} cm di belakang kanta objek.`, facts: () => [["<i>f</i><sub>e</sub>", cm(T.fe)], ['M', f(M.TEL_M, 0)]] },
  telImage: { text: "Imej bintang, satu titik dalam satah fokus yang dikongsi oleh kedua-dua kanta.", facts: s => fx(s, 'telescope', c => [['height', cm(T.fo * Math.tan(M.telA(c) * Math.PI / 180))]]) },
  telIn: { text: "Cahaya selari daripada bintang yang jauh, tiba pada sudut kecil.", facts: s => fx(s, 'telescope', c => [['θ', deg(M.telA(c))]]) },
  telOut: { text: "Cahaya yang keluar daripada kanta mata, selari semula pada sudut yang lebih besar di sebelah lain paksi: pandangan itu songsang.", facts: s => fx(s, 'telescope', c => [['θ′', deg(-M.telOut(M.telA(c)))], ["tan θ′ / tan θ", f(M.TEL_M, 0)]]) },
  apLens: { text: `Satu kanta kaca flin tumpat, f = ${M.AP.f} cm dalam cahaya kuning.`, facts: () => [["f (biru)", cm(M.F_BLUE)], ["f (merah)", cm(M.F_RED)]] },
  stop: { text: "Pemberhentian apertur. Membukanya kepada diameter D membenarkan cahaya masuk berkadar dengan D², iaitu 1/N².", facts: s => fx(s, 'aperture', c => { const D = M.apD(c); return [['D', cm(D)], ['N', `f/${M.fNumber(D).toFixed(1)}`]]; }) },
  apRed: { text: "Cahaya merah. Kaca membengkokkannya paling sedikit, maka ia tertumpu paling jauh.", facts: () => [['focus', cm(M.F_RED)]] },
  apBlue: { text: "Cahaya biru. Kaca membengkokkannya paling banyak, maka ia tertumpu paling dekat.", facts: () => [['focus', cm(M.F_BLUE)], ["merah − biru", cm(M.LCA)]] },
};
