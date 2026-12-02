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
    kicker: "Bab 2", title: "Fungsi protein", sub: "mengikat oksigen, satu subunit pada satu masa",
    body: `
      <p class="lede">Kebanyakan perkara yang dilakukan protein bermula dengan pengikatan: satu molekul sesuai dengan satu tapak, dan protein memegangnya, memindahkannya, atau mengubahnya. Pengangkutan oksigen menunjukkan pengikatan dengan paling jelas.</p>
      <p>Rajah memplot sejauh mana penuhnya dua protein pengikat oksigen apabila tekanan oksigen meningkat. <b>Mioglobin</b> (biru) menyimpan oksigen dalam otot; ia satu rantai dengan satu hem. <b>Hemoglobin</b> (merah) membawa oksigen dalam sel darah merah; ia empat rantai, setiap satu dengan hem, dan subunitnya berinteraksi antara satu sama lain.</p>
      <p>Interaksi itu memberi hemoglobin lengkung berbentuk S, dan bentuk S itulah yang membolehkannya mengambil oksigen di paru-paru dan melepaskan sebahagian besarnya di tisu.</p>
      <p>Bab ini membina gagasan itu langkah demi langkah: satu tapak pengikatan dan pemalar penceraiannya; mengapa protein dengan satu tapak tidak dapat menghantar dengan baik; bagaimana empat subunit bertukar antara keadaan afiniti rendah dan afiniti tinggi; bagaimana mengukur kooperativiti; dan bagaimana asid, CO<sub>2</sub>, BPG, karbon monoksida dan satu asid amino yang berubah semuanya bertindak melalui suis itu.</p>`,
    cam: { target: [ST.curves, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'hb', look: {}, scene: 'curves',
    fig: "Dua cara mengikat oksigen",
  },
  {
    kicker: '2.1', title: "Satu tapak pengikatan", sub: "pemalar penceraian dan hiperbola",
    body: `
      <p class="lede">Protein P mengikat ligan L secara berbalik: P + L ⇌ PL. Pada keseimbangan, pemalar penceraian <i>K</i><sub>d</sub> mengaitkan ketiga-tiga kepekatan itu.</p>
      <div class="eq">${tex(String.raw`K_d = \frac{[\mathrm{P}][\mathrm{L}]}{[\mathrm{PL}]}, \qquad \theta = \frac{[\mathrm{PL}]}{[\mathrm{P}]+[\mathrm{PL}]} = \frac{[\mathrm{L}]}{[\mathrm{L}] + K_d}`)}</div>
      <p><i>θ</i> (teta) ialah pecahan tapak pengikatan yang terisi. Apabila [L] = <i>K</i><sub>d</sub>, <i>θ</i> = ½: <b><i>K</i><sub>d</sub> ialah kepekatan ligan yang mengisi separuh tapak</b>. <i>K</i><sub>d</sub> yang lebih kecil bermakna pengikatan lebih ketat (afiniti lebih tinggi).</p>
      <p>Lengkung itu ialah <b>hiperbola</b>. Ia naik dengan curam pada mulanya, kemudian mendatar apabila tapak kehabisan: untuk beralih daripada separuh penuh kepada 90% penuh memerlukan sembilan kali <i>K</i><sub>d</sub>, dan beberapa tapak terakhir terisi hanya pada [L] yang sangat tinggi.</p>
      <p><b>Contoh penyelesaian.</b> Protein dalam rajah (hipotesis) mempunyai <i>K</i><sub>d</sub> = ${K} µM. Pada [L] = ${L4} µM, <i>θ</i> = ${L4}/(${L4} + ${K}) = ${f2(M.theta(L4, K))}: ${pc(M.theta(L4, K))} daripada tapak terisi.</p>
      <p>Bagi gas seperti O<sub>2</sub>, kepekatan diukur sebagai tekanan separa, <i>p</i>O<sub>2</sub>, dan tekanan separuh tepu dipanggil P<sub>50</sub>.</p>`,
    cam: { target: [ST.kd, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'kd', look: {}, scene: 'kd',
    fig: "Mengisi satu tapak",
  },
  {
    kicker: '2.2', title: "Menyimpan oksigen dan membawanya", sub: "mengapa hiperbola tidak dapat menghantar",
    body: `
      <p class="lede">Pembawa mesti mengikat oksigen di tempat ia banyak dan melepaskannya di tempat ia sedikit. Satu tapak dengan lengkung hiperbola hanya melakukan salah satu, bukan kedua-duanya.</p>
      <p>Di paru-paru, <i>p</i>O<sub>2</sub> kira-kira ${O.lungs} torr (${f1(O.lungs * M.TORR_KPA)} kPa); dalam tisu ketika rehat, kira-kira ${O.tissue} torr; dalam otot yang bekerja kuat ia boleh jatuh kepada ${O.exercise}.</p>
      <table class="data">
        <tr><th></th><th>P<sub>50</sub> (torr)</th><th><i>θ</i> dalam paru-paru</th><th><i>θ</i> dalam tisu</th><th>dihantar</th></tr>
        <tr><td>mioglobin</td><td>${O.mbP50}</td><td>${pc(mbL)}</td><td>${pc(mbT)}</td><td>${pc(mbL - mbT)}</td></tr>
        <tr><td>hemoglobin</td><td>${O.hbP50}</td><td>${pc(hbL)}</td><td>${pc(hbT)}</td><td>${pc(hbL - hbT)}</td></tr>
      </table>
      <p>Mioglobin mengikat dengan begitu ketat sehingga ia kekal hampir penuh dalam tisu dan hampir tidak menghantar apa-apa. Itu sesuai dengan tugasnya: menyimpan bekalan oksigen dalam sel otot, yang dilepaskan hanya apabila otot sangat kekurangan.</p>
      <p>Lengkung hemoglobin ialah <b>sigmoid</b> (berbentuk S), paling curam tepat dalam julat antara tisu dan paru-paru. Ia meninggalkan paru-paru ${pc(hbL)} penuh dan melepaskan ${pc(hbL - hbT)} oksigennya dalam tisu ketika rehat. Dalam otot yang bekerja, pada ${O.exercise} torr, ia hanya ${pc(hbE)} penuh, jadi ia menghantar ${pc(hbL - hbE)}: bahagian curam lengkung itu menjawab permintaan secara automatik.</p>`,
    cam: { target: [ST.curves, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'delivered', look: {}, scene: 'curves',
    fig: "Mioglobin dan hemoglobin",
  },
  {
    kicker: '2.3', title: "Kooperativiti", sub: "empat subunit, dua keadaan",
    body: `
      <p class="lede">Empat subunit hemoglobin bertukar bersama antara dua bentuk. Pengikatan oksigen pada satu hem menjadikan yang lain mengikat dengan lebih mudah: <b>kooperativiti positif</b>.</p>
      <p>Hemoglobin ialah tetramer dua rantai α (${M.HB.alpha} residu) dan dua rantai β (${M.HB.beta}), disusun sebagai dua dimer αβ. Setiap rantai terlipat seperti mioglobin dan memegang satu hem: ion Fe<sup>2+</sup> dalam gelang porfirin, yang mengikat satu O<sub>2</sub>.</p>
      <ul>
        <li><b>Keadaan T</b> (tegang) mempunyai afiniti rendah. Ia distabilkan oleh titian garam antara subunit, dan mendominasi apabila tiada oksigen terikat.</li>
        <li><b>Keadaan R</b> (santai) mempunyai afiniti tinggi. Apabila O<sub>2</sub> terikat, ferum bergerak ke dalam satah gelang dan menarik satu histidina dan heliksnya bersama. Itu menegangkan titian garam keadaan T; satu dimer αβ berputar kira-kira 15° terhadap yang satu lagi, dan seluruh tetramer beralih kepada R.</li>
      </ul>
      <p>Dalam rajah, O<sub>2</sub> pertama mengikat molekul keadaan T dengan sukar; apabila yang kedua dan ketiga terikat, dimer berputar dan hem yang tinggal, kini dalam R, terisi dengan cepat. Apabila oksigen meninggalkan, sebaliknya berlaku. Hasilnya ialah lengkung yang mendatar pada <i>p</i>O<sub>2</sub> rendah, curam di tengah, dan mendatar semula berhampiran penuh.</p>
      <p>Dua model menghuraikannya: model <b>serentak</b> (MWC), yang mana keempat-empat subunit bertukar serentak, dan model <b>berjujukan</b>, yang mana setiap subunit berubah apabila ia mengikat dan mendorong jirannya. Hemoglobin berkelakuan kebanyakannya, tetapi tidak sepenuhnya, seperti yang diramalkan model serentak.</p>`,
    cam: { target: [ST.tr, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'dimer1', look: {}, scene: 'tr',
    fig: "T kepada R apabila oksigen mengikat",
  },
  {
    kicker: '2.4', title: "Mengukur kooperativiti", sub: "persamaan Hill",
    body: `
      <p class="lede">Persamaan Hill memadankan lengkung pengikatan sigmoid dengan satu nombor tambahan, pekali Hill <i>n</i><sub>H</sub>, dan mengubahnya menjadi garis lurus.</p>
      <div class="eq">${tex(String.raw`\theta = \frac{p\mathrm{O_2}^{\,n_H}}{p\mathrm{O_2}^{\,n_H} + \mathrm{P_{50}}^{\,n_H}} \quad\Longrightarrow\quad \log\frac{\theta}{1-\theta} = n_H \log p\mathrm{O_2} - n_H \log \mathrm{P_{50}}`)}</div>
      <p>Apabila diplot dengan cara ini (<b>plot Hill</b>), pengikatan ialah garis berkecerunan <i>n</i><sub>H</sub> yang memotong sifar pada log P<sub>50</sub>.</p>
      <ul>
        <li><i>n</i><sub>H</sub> = 1: tiada kooperativiti, hiperbola. Mioglobin.</li>
        <li><i>n</i><sub>H</sub> &gt; 1: kooperativiti positif. Nilai hemoglobin kira-kira ${O.n}.</li>
        <li><i>n</i><sub>H</sub> &lt; 1: kooperativiti negatif, pengikatan satu ligan menjadikan yang berikutnya lebih sukar.</li>
      </ul>
      <p><i>n</i><sub>H</sub> tidak boleh lebih besar daripada bilangan tapak (4 bagi hemoglobin), yang hanya akan dicapai jika kesemua empat terikat serentak. ${O.n} bermakna kooperativiti yang kuat tetapi tidak menyeluruh. Plot hemoglobin yang diukur melengkung kepada kecerunan 1 di hujung-hujungnya, apabila protein berada hampir sepenuhnya dalam keadaan T atau R; rajah melukis garis Hill unggul.</p>
      <p><b>Contoh penyelesaian.</b> Menaikkan <i>p</i>O<sub>2</sub> sepuluh kali ganda mendarabkan <i>θ</i>/(1 − <i>θ</i>) dengan 10<sup>${O.n}</sup> ≈ ${Math.round(10 ** O.n)} bagi hemoglobin, tetapi hanya dengan 10 bagi mioglobin.</p>`,
    cam: { target: [ST.hill, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'hillHb', look: {}, scene: 'hill',
    fig: "Plot Hill",
  },
  {
    kicker: '2.5', title: "Menala lengkung", sub: "H⁺, CO₂ dan BPG",
    body: `
      <p class="lede">Molekul yang mengikat di tempat lain pada hemoglobin, bukan pada hem, menggeser lengkungnya. Ia ialah pengawal atur <b>alosterik</b>, dan kesemuanya memihak kepada keadaan T.</p>
      <p><b>Kesan Bohr.</b> Tisu yang bekerja menghasilkan CO<sub>2</sub> dan asid. H<sup>+</sup> memprotonkan beberapa histidina, yang kemudian membentuk titian garam keadaan T; CO<sub>2</sub> mengikat hujung amino rantai sebagai karbamat, menambah lagi. Kedua-duanya merendahkan afiniti, menggeser lengkung ke kanan tepat pada tempat oksigen diperlukan. Dalam darah penuh, log P<sub>50</sub> meningkat kira-kira ${-M.BOHR.coef} bagi setiap unit pH menurun:</p>
      <div class="eq">${tex(String.raw`\mathrm{P_{50}}(\mathrm{pH}\ ${M.BOHR.pH1}) = ${O.hbP50} \times 10^{${-M.BOHR.coef} \times ${f1(M.BOHR.pH0 - M.BOHR.pH1)}} = ${f1(p50low)}\ \text{torr}`)}</div>
      <p>Pada ${O.tissue} torr itu menurunkan hemoglobin daripada ${pc(hbT)} kepada ${pc(hbTlow)} penuh: ${pc(hbT - hbTlow)} lagi oksigennya dibebaskan, daripada asid sahaja.</p>
      <p><b>BPG.</b> 2,3-Bisfosfogliserat mengikat dalam rongga tengah hemoglobin keadaan T, di antara rantai β, dan menahannya di situ. Tanpa BPG, P<sub>50</sub> hemoglobin kira-kira ${M.STRIPPED} torr, terlalu ketat untuk menghantar apa-apa. Sel darah merah menghasilkan lebih banyak BPG di altitud tinggi, menggeser lengkung lebih jauh ke kanan.</p>
      <p><b>Hemoglobin janin</b> mempunyai rantai γ menggantikan β. Ia mengikat BPG kurang baik, jadi P<sub>50</sub> darah janin kira-kira ${M.FETAL} torr berbanding ${O.hbP50} bagi ibu: pada ${O.tissue} torr, hemoglobin janin akan ${pc(fetT)} penuh sedangkan hemoglobin ibu ${pc(hbT)}, dan oksigen melintasi uri daripada ibu kepada janin.</p>`,
    cam: { target: [ST.bohr, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'shifted', look: {}, scene: 'bohr',
    fig: "Lengkung bergeser ke kanan",
  },
  {
    kicker: '2.6', title: "Apabila pengikatan menjadi salah", sub: "karbon monoksida dan penyakit sel sabit",
    body: `
      <p class="lede">Oleh sebab fungsi hemoglobin bergantung pada dua keadaan dan satu hem, perubahan kecil pada salah satunya membawa kemudaratan besar.</p>
      <p><b>Karbon monoksida</b> mengikat ferum hem kira-kira ${M.CO_X} kali lebih ketat daripada O<sub>2</sub>. Hem yang terikat CO menolak seluruh tetramer yang lain ke arah keadaan R, jadi hem yang tinggal menahan oksigennya. Hemoglobin yang membawa CO bukan sahaja membawa kurang oksigen, malah melepaskan kurang daripada yang dibawanya: lengkungnya bergeser ke kiri dan kehilangan bentuk S.</p>
      <p><b>Penyakit sel sabit</b> berpunca daripada satu perubahan pada rantai β: residu ${M.HB.sickle}, glutamat (bercas), menjadi valina (tak berkutub). Dalam deoksihemoglobin, valina membentuk tompok hidrofobik melekit yang muat dalam satu poket pada molekul jiran. Molekul-molekul itu bersambung menjadi gentian panjang yang membengkokkan sel darah merah menjadi sabit tegar, yang menyekat salur kecil dan dimusnahkan lebih awal.</p>
      <p>Pembawa dengan satu salinan alel (sifat sel sabit) sebahagian besarnya sihat dan menentang malaria teruk, itulah sebabnya alel itu lazim di tempat yang ada malaria.</p>
      <p>Kedua-dua kes menunjukkan satu tema bab ini: fungsi protein datang daripada bentuknya, dan daripada cara bentuk itu boleh berubah.</p>`,
    cam: { target: [ST.tr, 0, 0], az: 20, el: 10, dist: 30 }, lit: 'dimer2', look: {}, scene: 'tr',
    fig: "Dua dimer hemoglobin",
  },
];

export const PLATES = {
  hyper: { text: "Pecahan tapak yang terisi apabila kepekatan ligan meningkat: hiperbola yang tidak pernah benar-benar mencapai 1.", facts: s => { const L = M.kdL(s.c); return [['[L]', `${f1(L)} µM`], ['θ', f2(M.theta(L, K))]]; } },
  kd: { text: "Kd: tempat lengkung melintasi separuh penuh. Kd lebih kecil, pengikatan lebih ketat.", facts: () => [["Kd (hipotesis)", `${K} µM`]] },
  proteins: { text: "Sepuluh molekul protein. Pada bila-bila masa, θ daripadanya mempunyai ligan dalam tapak.", facts: s => [['filled', `${Math.round(M.theta(M.kdL(s.c), K) * 10)} daripada 10`]] },
  ligand: { text: "Ligan, datang dan pergi. Pengikatan berbalik: molekul yang sama tidak kekal terikat.", facts: () => [] },
  mb: { text: "Mioglobin: afiniti tinggi, hiperbola. Hampir penuh pada sebarang tekanan oksigen dalam badan.", facts: () => [['P50', `${O.mbP50} torr`], ["θ pada 30 torr", pc(mbT)]] },
  hb: { text: "Hemoglobin: afiniti lebih rendah, sigmoid. Penuh dalam paru-paru, kira-kira separuh penuh dalam tisu.", facts: () => [['P50', `${O.hbP50} torr`], ['nH', `${O.n}`], ["θ pada 30 torr", pc(hbT)]] },
  sites: { text: "Dua tekanan yang penting: paru-paru kaya oksigen dan tisu miskin oksigen.", facts: () => [['lungs', `${O.lungs} torr`], ["tisu ketika rehat", `${O.tissue} torr`], ["otot yang bekerja", `${O.exercise} torr`]] },
  delivered: { text: "Oksigen yang dilepaskan hemoglobin dalam satu perjalanan: θ dalam paru-paru tolak θ dalam tisu.", facts: () => [['hemoglobin', pc(hbL - hbT)], ['myoglobin', pc(mbL - mbT)]] },
  dimer1: { text: "Satu dimer αβ. Semasa peralihan daripada T kepada R, ia berputar kira-kira 15° terhadap dimer yang satu lagi.", facts: s => [["O₂ terikat", `${M.bound(s.c)} daripada 4`], ['state', M.rState(s.c) > 0.5 ? 'R' : 'T']] },
  dimer2: { text: "Dimer αβ yang satu lagi. Dalam hemoglobin sel sabit, setiap rantai β mempunyai valina menggantikan glutamat pada kedudukan 6.", facts: () => [["rantai α", `${M.HB.alpha} residues`], ["rantai β", `${M.HB.beta} residues`]] },
  oxygen: { text: "Setiap O₂ mengikat satu ferum hem, yang kekal Fe²⁺. Setiap satu yang terikat menjadikan yang berikutnya lebih mudah.", facts: s => [["terikat sekarang", `${M.bound(s.c)}`]] },
  hillMb: { text: "Mioglobin pada plot Hill: kecerunan 1.", facts: () => [['nH', '1']] },
  hillHb: { text: "Hemoglobin pada plot Hill: kecerunan nH, memotong sifar pada log P50.", facts: () => [['nH', `${O.n}`], ["log P50", Math.log10(O.hbP50).toFixed(2)]] },
  ph74: { text: "Hemoglobin dalam darah arteri, pH 7.4.", facts: () => [['P50', `${O.hbP50} torr`]] },
  shifted: { text: "Hemoglobin yang sama apabila pH menurun. H⁺ menstabilkan keadaan T, jadi lengkung bergeser ke kanan.", facts: s => { const pH = M.pHNow(s.c); return [['pH', f2(pH)], ['P50', `${f1(M.p50pH(pH))} torr`], ["θ pada 30 torr", pc(M.thHb(O.tissue, M.p50pH(pH)))]]; } },
  fetal: { text: "Hemoglobin janin (α₂γ₂): mengikat BPG dengan lemah, jadi ia memegang oksigen lebih ketat daripada hemoglobin ibu.", facts: () => [['P50', `kira-kira ${M.FETAL} torr`]] },
  tissueLine: { text: "Tisu ketika rehat, tempat anjakan paling penting.", facts: () => [['pO₂', `${O.tissue} torr`]] },
};
