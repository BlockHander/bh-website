// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const pc = x => `${Math.round(x * 100)}%`;
const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const O = M.O2;
const hbL = M.thHb(O.lungs), hbT = M.thHb(O.tissue), hbE = M.thHb(O.exercise), mbL = M.thMb(O.lungs), mbT = M.thMb(O.tissue);
const p50low = M.p50pH(M.BOHR.pH1), hbTlow = M.thHb(O.tissue, p50low);
const fetT = M.thHb(O.tissue, M.FETAL), fetL = M.thHb(O.lungs, M.FETAL);
const K = M.KD.Kd, L4 = 4 * K;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Fungsi protein", sub: "mengikat oksigen, satu subunit demi satu",
    body: `
      <p class="lede">Sebagian besar pekerjaan protein diawali dengan pengikatan: sebuah molekul pas pada suatu sisi, lalu protein menahannya, memindahkannya, atau mengubahnya. Pengangkutan oksigen memperlihatkan pengikatan dengan paling jelas.</p>
      <p>Gambar ini memplot seberapa penuh dua protein pengikat oksigen ketika tekanan oksigen naik. <b>Mioglobin</b> (biru) menyimpan oksigen di otot; ia satu rantai dengan satu heme. <b>Hemoglobin</b> (merah) membawa oksigen di sel darah merah; ia empat rantai, masing-masing dengan satu heme, dan subunitnya saling berkomunikasi.</p>
      <p>Komunikasi itu memberi hemoglobin kurva berbentuk S, dan bentuk S itulah yang memungkinkannya mengambil oksigen di paru-paru dan melepaskan sebagian besar di jaringan.</p>
      <p>Bab ini membangun gagasan tersebut selangkah demi selangkah: satu sisi pengikatan dan tetapan disosiasinya; mengapa protein dengan satu sisi tidak dapat menghantarkan dengan baik; bagaimana empat subunit berpindah antara keadaan afinitas rendah dan afinitas tinggi; cara mengukur kooperativitas; dan bagaimana asam, CO<sub>2</sub>, BPG, karbon monoksida, dan satu asam amino yang berubah semuanya bekerja melalui pengalih itu.</p>`,
    cam: { target: [ST.curves, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'hb', look: {}, scene: 'curves',
    fig: "Dua cara mengikat oksigen",
  },
  {
    kicker: '2.1', title: "Satu sisi pengikatan", sub: "tetapan disosiasi dan hiperbola",
    body: `
      <p class="lede">Protein P mengikat ligan L secara reversibel: P + L ⇌ PL. Pada kesetimbangan, tetapan disosiasi <i>K</i><sub>d</sub> menghubungkan ketiga konsentrasi.</p>
      <div class="eq">${tex(String.raw`K_d = \frac{[\mathrm{P}][\mathrm{L}]}{[\mathrm{PL}]}, \qquad \theta = \frac{[\mathrm{PL}]}{[\mathrm{P}]+[\mathrm{PL}]} = \frac{[\mathrm{L}]}{[\mathrm{L}] + K_d}`)}</div>
      <p><i>θ</i> (theta) adalah fraksi sisi pengikatan yang terisi. Ketika [L] = <i>K</i><sub>d</sub>, <i>θ</i> = ½: <b><i>K</i><sub>d</sub> adalah konsentrasi ligan yang mengisi setengah dari sisi pengikatan</b>. <i>K</i><sub>d</sub> yang lebih kecil berarti pengikatan lebih kuat (afinitas lebih tinggi).</p>
      <p>Kurvanya adalah <b>hiperbola</b>. Kurva naik curam pada awalnya, lalu mendatar ketika sisi pengikatan habis: untuk beralih dari setengah penuh ke 90% penuh diperlukan sembilan kali <i>K</i><sub>d</sub>, dan beberapa sisi terakhir baru terisi pada [L] yang sangat tinggi.</p>
      <p><b>Contoh soal.</b> Protein dalam gambar (hipotetis) memiliki <i>K</i><sub>d</sub> = ${K} µM. Pada [L] = ${L4} µM, <i>θ</i> = ${L4}/(${L4} + ${K}) = ${f2(M.theta(L4, K))}: ${pc(M.theta(L4, K))} dari sisi pengikatan terisi.</p>
      <p>Untuk gas seperti O<sub>2</sub>, konsentrasi diukur sebagai tekanan parsial, <i>p</i>O<sub>2</sub>, dan tekanan setengah jenuh disebut P<sub>50</sub>.</p>`,
    cam: { target: [ST.kd, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'kd', look: {}, scene: 'kd',
    fig: "Mengisi satu sisi",
  },
  {
    kicker: '2.2', title: "Menyimpan oksigen dan membawanya", sub: "mengapa hiperbola tidak dapat menghantarkan",
    body: `
      <p class="lede">Pembawa harus mengikat oksigen di tempat oksigen melimpah dan melepaskannya di tempat oksigen langka. Satu sisi dengan kurva hiperbolik hanya dapat melakukan salah satunya, tidak keduanya.</p>
      <p>Di paru-paru, <i>p</i>O<sub>2</sub> sekitar ${O.lungs} torr (${f1(O.lungs * M.TORR_KPA)} kPa); di jaringan yang beristirahat, sekitar ${O.tissue} torr; di otot yang bekerja keras dapat turun hingga ${O.exercise}.</p>
      <table class="data">
        <tr><th></th><th>P<sub>50</sub> (torr)</th><th><i>θ</i> di paru-paru</th><th><i>θ</i> di jaringan</th><th>dihantarkan</th></tr>
        <tr><td>mioglobin</td><td>${O.mbP50}</td><td>${pc(mbL)}</td><td>${pc(mbT)}</td><td>${pc(mbL - mbT)}</td></tr>
        <tr><td>hemoglobin</td><td>${O.hbP50}</td><td>${pc(hbL)}</td><td>${pc(hbT)}</td><td>${pc(hbL - hbT)}</td></tr>
      </table>
      <p>Mioglobin mengikat begitu erat sehingga hampir tetap penuh di jaringan dan hampir tidak menghantarkan apa pun. Itu sesuai dengan tugasnya: menyimpan cadangan oksigen di dalam sel otot, yang dilepaskan hanya ketika otot sangat kekurangan.</p>
      <p>Kurva hemoglobin bersifat <b>sigmoid</b> (berbentuk S), paling curam tepat pada rentang antara jaringan dan paru-paru. Ia meninggalkan paru-paru dengan ${pc(hbL)} penuh dan melepaskan ${pc(hbL - hbT)} oksigennya di jaringan yang beristirahat. Pada otot yang bekerja, pada ${O.exercise} torr, ia hanya ${pc(hbE)} penuh, sehingga ia menghantarkan ${pc(hbL - hbE)}: bagian kurva yang curam menjawab kebutuhan secara otomatis.</p>`,
    cam: { target: [ST.curves, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'delivered', look: {}, scene: 'curves',
    fig: "Mioglobin dan hemoglobin",
  },
  {
    kicker: '2.3', title: "Kooperativitas", sub: "empat subunit, dua keadaan",
    body: `
      <p class="lede">Empat subunit hemoglobin berpindah bersama di antara dua bentuk. Pengikatan oksigen pada satu heme membuat yang lain mengikat lebih mudah: <b>kooperativitas positif</b>.</p>
      <p>Hemoglobin adalah tetramer dari dua rantai α (${M.HB.alpha} residu) dan dua rantai β (${M.HB.beta}), tersusun sebagai dua dimer αβ. Setiap rantai melipat seperti mioglobin dan memegang sebuah heme: ion Fe<sup>2+</sup> dalam cincin porfirin, yang mengikat satu O<sub>2</sub>.</p>
      <ul>
        <li><b>Keadaan T</b> (tegang) memiliki afinitas rendah. Keadaan ini distabilkan oleh jembatan garam antar subunit, dan mendominasi ketika tidak ada oksigen terikat.</li>
        <li><b>Keadaan R</b> (rileks) memiliki afinitas tinggi. Ketika O<sub>2</sub> terikat, besi bergerak ke bidang cincin dan menarik sebuah histidin beserta heliksnya. Itu meregangkan jembatan garam keadaan T; satu dimer αβ berputar sekitar 15° terhadap yang lain, dan seluruh tetramer bergeser ke R.</li>
      </ul>
      <p>Pada gambar, O<sub>2</sub> pertama terikat pada molekul keadaan T dengan sulit; ketika yang kedua dan ketiga terikat, dimer berputar dan heme yang tersisa, kini dalam keadaan R, terisi dengan cepat. Ketika oksigen pergi, yang sebaliknya terjadi. Hasilnya adalah kurva yang datar pada <i>p</i>O<sub>2</sub> rendah, curam di tengah, dan datar lagi mendekati penuh.</p>
      <p>Dua model menggambarkannya: model <b>serempak</b> (MWC), yang semua empat subunitnya beralih sekaligus, dan model <b>berurutan</b>, yang setiap subunitnya berubah ketika mengikat dan mendorong tetangganya. Hemoglobin berperilaku sebagian besar, tetapi tidak sepenuhnya, seperti yang diprediksi model serempak.</p>`,
    cam: { target: [ST.tr, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'dimer1', look: {}, scene: 'tr',
    fig: "T ke R ketika oksigen terikat",
  },
  {
    kicker: '2.4', title: "Mengukur kooperativitas", sub: "persamaan Hill",
    body: `
      <p class="lede">Persamaan Hill menyesuaikan kurva pengikatan sigmoid dengan satu bilangan tambahan, koefisien Hill <i>n</i><sub>H</sub>, dan mengubahnya menjadi garis lurus.</p>
      <div class="eq">${tex(String.raw`\theta = \frac{p\mathrm{O_2}^{\,n_H}}{p\mathrm{O_2}^{\,n_H} + \mathrm{P_{50}}^{\,n_H}} \quad\Longrightarrow\quad \log\frac{\theta}{1-\theta} = n_H \log p\mathrm{O_2} - n_H \log \mathrm{P_{50}}`)}</div>
      <p>Bila diplot dengan cara ini (<b>plot Hill</b>), pengikatan berupa garis dengan kemiringan <i>n</i><sub>H</sub> yang memotong nol pada log P<sub>50</sub>.</p>
      <ul>
        <li><i>n</i><sub>H</sub> = 1: tanpa kooperativitas, berupa hiperbola. Mioglobin.</li>
        <li><i>n</i><sub>H</sub> &gt; 1: kooperativitas positif. Hemoglobin sekitar ${O.n}.</li>
        <li><i>n</i><sub>H</sub> &lt; 1: kooperativitas negatif, pengikatan satu ligan membuat yang berikutnya lebih sulit.</li>
      </ul>
      <p><i>n</i><sub>H</sub> tidak dapat lebih besar daripada jumlah sisi pengikatan (4 untuk hemoglobin), yang hanya akan tercapai bila keempatnya terikat sekaligus. ${O.n} berarti kooperativitas kuat tetapi tidak total. Plot hemoglobin hasil pengukuran melengkung menuju kemiringan 1 di kedua ujung, tempat protein hampir seluruhnya berada dalam keadaan T atau R; gambar ini menampilkan garis Hill yang ideal.</p>
      <p><b>Contoh soal.</b> Menaikkan <i>p</i>O<sub>2</sub> sepuluh kali lipat mengalikan <i>θ</i>/(1 − <i>θ</i>) dengan 10<sup>${O.n}</sup> ≈ ${Math.round(10 ** O.n)} untuk hemoglobin, tetapi hanya 10 untuk mioglobin.</p>`,
    cam: { target: [ST.hill, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'hillHb', look: {}, scene: 'hill',
    fig: "Plot Hill",
  },
  {
    kicker: '2.5', title: "Menyetel kurva", sub: "H⁺, CO₂, dan BPG",
    body: `
      <p class="lede">Molekul yang mengikat di bagian lain hemoglobin, bukan pada heme, menggeser kurvanya. Mereka adalah regulator <b>alosterik</b>, dan semuanya menguntungkan keadaan T.</p>
      <p><b>Efek Bohr.</b> Jaringan yang bekerja menghasilkan CO<sub>2</sub> dan asam. H<sup>+</sup> memprotonasi beberapa histidin, yang kemudian membentuk jembatan garam keadaan T; CO<sub>2</sub> mengikat ujung amino rantai sebagai karbamat, menambah lebih banyak lagi. Keduanya menurunkan afinitas, menggeser kurva ke kanan tepat di tempat oksigen dibutuhkan. Dalam darah utuh, log P<sub>50</sub> naik sekitar ${-M.BOHR.coef} untuk setiap satuan penurunan pH:</p>
      <div class="eq">${tex(String.raw`\mathrm{P_{50}}(\mathrm{pH}\ ${M.BOHR.pH1}) = ${O.hbP50} \times 10^{${-M.BOHR.coef} \times ${f1(M.BOHR.pH0 - M.BOHR.pH1)}} = ${f1(p50low)}\ \text{torr}`)}</div>
      <p>Pada ${O.tissue} torr, itu menurunkan hemoglobin dari ${pc(hbT)} menjadi ${pc(hbTlow)} penuh: ${pc(hbT - hbTlow)} lebih banyak oksigennya dilepaskan, hanya karena asam.</p>
      <p><b>BPG.</b> 2,3-Bisfosfogliserat mengikat di rongga pusat hemoglobin keadaan T, di antara rantai β, dan menahannya di sana. Tanpa BPG, P<sub>50</sub> hemoglobin sekitar ${M.STRIPPED} torr, terlalu erat untuk menghantarkan apa pun. Sel darah merah membuat lebih banyak BPG di dataran tinggi, menggeser kurva lebih jauh ke kanan.</p>
      <p><b>Hemoglobin janin</b> memiliki rantai γ sebagai ganti β. Rantai ini mengikat BPG kurang baik, sehingga P<sub>50</sub> darah janin sekitar ${M.FETAL} torr dibandingkan ${O.hbP50} milik ibu: pada ${O.tissue} torr, hemoglobin janin akan ${pc(fetT)} penuh sedangkan milik ibu ${pc(hbT)}, dan oksigen berpindah melintasi plasenta dari ibu ke janin.</p>`,
    cam: { target: [ST.bohr, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'shifted', look: {}, scene: 'bohr',
    fig: "Kurva bergeser ke kanan",
  },
  {
    kicker: '2.6', title: "Ketika pengikatan salah", sub: "karbon monoksida dan penyakit sel sabit",
    body: `
      <p class="lede">Karena fungsi hemoglobin bertumpu pada dua keadaan dan sebuah heme, perubahan kecil pada salah satunya sangat merugikan.</p>
      <p><b>Karbon monoksida</b> mengikat besi heme sekitar ${M.CO_X} kali lebih erat daripada O<sub>2</sub>. Heme yang berikatan dengan CO mendorong sisa tetramer ke keadaan R, sehingga heme yang tersisa menahan oksigennya. Hemoglobin yang membawa CO membawa lebih sedikit oksigen dan juga melepaskan lebih sedikit dari yang dibawanya: kurvanya bergeser ke kiri dan kehilangan bentuk S.</p>
      <p><b>Penyakit sel sabit</b> berasal dari satu perubahan pada rantai β: residu ${M.HB.sickle}, glutamat (bermuatan), menjadi valin (nonpolar). Pada deoksihemoglobin, valin membentuk bercak hidrofobik yang lengket dan pas masuk ke kantong pada molekul tetangga. Molekul-molekul itu bergandengan menjadi serat panjang yang membengkokkan sel darah merah menjadi sabit kaku, yang menyumbat pembuluh kecil dan dihancurkan lebih awal.</p>
      <p>Pembawa dengan satu salinan alel (sifat sel sabit) umumnya sehat dan tahan terhadap malaria berat, itulah sebabnya alel ini umum di tempat malaria banyak terjadi.</p>
      <p>Kedua kasus memperlihatkan satu tema bab ini: fungsi protein berasal dari bentuknya, dan dari cara bentuk itu dapat berubah.</p>`,
    cam: { target: [ST.tr, 0, 0], az: 20, el: 10, dist: 30 }, lit: 'dimer2', look: {}, scene: 'tr',
    fig: "Dua dimer hemoglobin",
  },
];

export const PLATES = {
  hyper: { text: "Fraksi sisi pengikatan yang terisi ketika konsentrasi ligan naik: hiperbola yang tidak pernah benar-benar mencapai 1.", facts: s => { const L = M.kdL(s.c); return [['[L]', `${f1(L)} µM`], ['θ', f2(M.theta(L, K))]]; } },
  kd: { text: "Kd: tempat kurva melintasi setengah penuh. Kd lebih kecil, pengikatan lebih erat.", facts: () => [["Kd (hipotetis)", `${K} µM`]] },
  proteins: { text: "Sepuluh molekul protein. Pada setiap saat, θ dari mereka memiliki ligan pada sisinya.", facts: s => [['filled', `${Math.round(M.theta(M.kdL(s.c), K) * 10)} dari 10`]] },
  ligand: { text: "Ligan, yang datang dan pergi. Pengikatan bersifat reversibel: molekul yang sama tidak tetap terikat.", facts: () => [] },
  mb: { text: "Mioglobin: afinitas tinggi, hiperbolik. Hampir penuh pada tekanan oksigen berapa pun di dalam tubuh.", facts: () => [['P50', `${O.mbP50} torr`], ["θ pada 30 torr", pc(mbT)]] },
  hb: { text: "Hemoglobin: afinitas lebih rendah, sigmoid. Penuh di paru-paru, sekitar setengah penuh di jaringan.", facts: () => [['P50', `${O.hbP50} torr`], ['nH', `${O.n}`], ["θ pada 30 torr", pc(hbT)]] },
  sites: { text: "Dua tekanan yang penting: paru-paru yang kaya oksigen dan jaringan yang miskin oksigen.", facts: () => [['lungs', `${O.lungs} torr`], ["jaringan yang beristirahat", `${O.tissue} torr`], ["otot yang bekerja", `${O.exercise} torr`]] },
  delivered: { text: "Oksigen yang dilepaskan hemoglobin dalam satu perjalanan: θ-nya di paru-paru dikurangi θ-nya di jaringan.", facts: () => [['hemoglobin', pc(hbL - hbT)], ['myoglobin', pc(mbL - mbT)]] },
  dimer1: { text: "Satu dimer αβ. Pada peralihan dari T ke R, ia berputar sekitar 15° terhadap dimer lainnya.", facts: s => [["O₂ terikat", `${M.bound(s.c)} dari 4`], ['state', M.rState(s.c) > 0.5 ? 'R' : 'T']] },
  dimer2: { text: "Dimer αβ yang lain. Pada hemoglobin sel sabit, setiap rantai β memiliki valin sebagai ganti glutamat pada posisi 6.", facts: () => [["rantai α", `${M.HB.alpha} residues`], ["rantai β", `${M.HB.beta} residues`]] },
  oxygen: { text: "Setiap O₂ mengikat satu besi heme, yang tetap Fe²⁺. Setiap yang terikat membuat yang berikutnya lebih mudah.", facts: s => [["terikat sekarang", `${M.bound(s.c)}`]] },
  hillMb: { text: "Mioglobin pada plot Hill: kemiringan 1.", facts: () => [['nH', '1']] },
  hillHb: { text: "Hemoglobin pada plot Hill: kemiringan nH, memotong nol pada log P50.", facts: () => [['nH', `${O.n}`], ["log P50", Math.log10(O.hbP50).toFixed(2)]] },
  ph74: { text: "Hemoglobin dalam darah arteri, pH 7.4.", facts: () => [['P50', `${O.hbP50} torr`]] },
  shifted: { text: "Hemoglobin yang sama ketika pH turun. H⁺ menstabilkan keadaan T, sehingga kurva bergeser ke kanan.", facts: s => { const pH = M.pHNow(s.c); return [['pH', f2(pH)], ['P50', `${f1(M.p50pH(pH))} torr`], ["θ pada 30 torr", pc(M.thHb(O.tissue, M.p50pH(pH)))]]; } },
  fetal: { text: "Hemoglobin janin (α₂γ₂): mengikat BPG dengan lemah, sehingga menahan oksigen lebih erat daripada milik ibu.", facts: () => [['P50', `sekitar ${M.FETAL} torr`]] },
  tissueLine: { text: "Jaringan yang beristirahat, tempat pergeseran paling berarti.", facts: () => [['pO₂', `${O.tissue} torr`]] },
};
