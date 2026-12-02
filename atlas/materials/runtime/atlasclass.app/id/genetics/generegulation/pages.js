// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every rule and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const yes = b => b ? '+' : '−';

export const PAGES = [
  {
    kicker: "Bab 5", title: "Regulasi gen", sub: "menghidupkan dan mematikan gen",
    body: `
      <p class="lede">Setiap sel tubuhmu memiliki gen yang sama. Sel hati dan neuron berbeda karena memakai gen yang berbeda, dan bakteri bertahan hidup dengan menghidupkan gen saat diperlukan dan mematikannya saat tidak.</p>
      <p>Sebagian besar regulasi bekerja pada transkripsi: protein yang berikatan di dekat gen menentukan apakah RNA polimerase mulai di sana. Bab ini dimulai dengan sistem tempat hal itu pertama kali dipecahkan, operon <i>lac</i> pada <i>E. coli</i>, lalu beralih ke atenuasi, ke enhancer eukariota, dan ke penanda epigenetik yang diwariskan sel kepada keturunannya.</p>`,
    cam: { target: [ST.lac - 0.6, 0.4, 0], az: -10, el: 8, dist: 26 }, lit: 'repressor', look: {}, scene: 'lac',
    fig: "Operon lac",
  },
  {
    kicker: '5.1', title: "Operon lac", sub: "kendali negatif oleh represor",
    body: `
      <p class="lede"><i>E. coli</i> membuat enzim untuk memakai laktosa hanya ketika laktosa ada. François Jacob dan Jacques Monod menjelaskan caranya pada 1961.</p>
      <p>Tiga gen, <i>lacZ</i> (β-galaktosidase, yang memecah laktosa), <i>lacY</i> (permease, yang memasukkannya), dan <i>lacA</i> (transasetilase), terletak berdampingan dan ditranskripsi bersama, dari satu promotor, menjadi satu mRNA. Gen-gen di bawah satu kendali seperti ini membentuk <b>operon</b>.</p>
      <p>Di sebelahnya, <i>lacI</i> membuat <b>represor Lac</b> sepanjang waktu. Represor berikatan dengan <b>operator</b>, urutan yang tumpang tindih dengan promotor, dan menghalangi RNA polimerase. Operon mati.</p>
      <p>Ketika laktosa masuk, sedikit di antaranya diubah menjadi <b>alolaktosa</b>, sang <b>penginduksi</b>. Alolaktosa berikatan dengan represor dan mengubah bentuknya sehingga represor melepaskan operator. RNA polimerase mentranskripsi <i>lacZYA</i>. Ketika laktosa habis dipakai, represor berikatan lagi.</p>
      <table class="data">
        <tr><th>gen atau situs</th><th>apa itu</th></tr>
        ${M.GENES.map(g => `<tr><td>${g.length > 1 ? `<i>${g}</i>` : g}</td><td>${M.PRODUCTS[g] ?? (g === 'P' ? 'promoter' : 'operator')}</td></tr>`).join('')}
      </table>
      <p>Inilah kendali <b>negatif</b>: pengatur mematikan transkripsi, dan penginduksi mematikan pengatur. Dalam kerja laboratorium sering dipakai IPTG, yang menginduksi operon tanpa terurai.</p>`,
    cam: { target: [ST.lac - 0.6, 0.4, 0], az: 0, el: 3, dist: 25 }, lit: 'lactose', look: {}, scene: 'lac',
    fig: "Laktosa menarik represor terlepas",
  },
  {
    kicker: '5.2', title: "Mutan dan diploid parsial", sub: "cis dan trans",
    body: `
      <p class="lede">Jacob dan Monod mengurai bagian-bagiannya dengan memasukkan salinan kedua daerah <i>lac</i> ke dalam sel pada plasmid F′, sehingga terbentuk diploid parsial, lalu menanyakan mutasi mana yang dominan.</p>
      <p>Produk yang berdifusi, seperti protein, dapat bekerja pada salah satu salinan: ia bekerja secara <b>trans</b>. Situs DNA hanya bekerja pada gen di molekulnya sendiri: secara <b>cis</b>.</p>
      <table class="data">
        <tr><th>genotipe</th><th>β-gal, tanpa penginduksi</th><th>dengan penginduksi</th></tr>
        ${M.MERO.map(g => { const k = M.parse(g); return `<tr><td>${M.pretty(g)}</td><td>${yes(M.betaGal(k, false))}</td><td>${yes(M.betaGal(k, true))}</td></tr>`; }).join('')}
      </table>
      <p><b><i>I</i><sup>−</sup></b> tidak membuat represor, sehingga operon selalu hidup, <b>konstitutif</b>. Dengan <i>I</i><sup>+</sup> pada salinan yang lain, operon menjadi dapat diinduksi lagi: represor yang baik berdifusi ke sana. <i>I</i><sup>−</sup> bersifat resesif, dan <i>lacI</i> bekerja secara trans.</p>
      <p><b><i>O</i><sup>c</sup></b> tidak dapat mengikat represor, sehingga operonnya sendiri selalu hidup. Pada gambar, kromosom membawa <i>O</i><sup>c</sup> dengan <i>Z</i> yang rusak, sedangkan F′ membawa operon normal: tanpa penginduksi tidak ada β-galaktosidase yang dibuat sama sekali. <i>O</i><sup>c</sup> hanya membebaskan gen di sebelahnya. Operator bekerja secara cis, seperti seharusnya situs pada DNA.</p>
      <p><b><i>I</i><sup>s</sup></b> membuat represor yang tidak dapat mengikat penginduksi, sehingga tidak pernah terlepas: operon tidak pernah diinduksi, bahkan dengan <i>I</i><sup>+</sup> hadir. Mutasi dominan yang bekerja secara trans dan mematikan gen secara permanen adalah tanda sebuah represor.</p>`,
    cam: { target: [ST.mero - 0.6, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'chromo', look: {}, scene: 'mero',
    fig: "Oᶜ hanya bekerja pada salinannya sendiri",
  },
  {
    kicker: '5.3', title: "Represi katabolit", sub: "kendali positif oleh CAP",
    body: `
      <p class="lede">Jika diberi glukosa dan laktosa sekaligus, <i>E. coli</i> memakai glukosa lebih dulu. Promotor <i>lac</i> lemah, dan memerlukan aktivator agar bekerja dengan baik.</p>
      <p>Aktivatornya adalah <b>CAP</b> (catabolite activator protein, disebut juga CRP). CAP berikatan dengan DNA tepat di hulu promotor <i>lac</i> hanya ketika membawa <b>AMP siklik</b>, dan membantu RNA polimerase berikatan. Transpor glukosa menjaga cAMP tetap rendah; ketika glukosa habis, cAMP naik.</p>
      <table class="data">
        <tr><th>glukosa</th><th>laktosa</th><th>cAMP</th><th>lacZYA</th></tr>
        ${M.CONDS.map(c => `<tr><td>${yes(c.glucose)}</td><td>${yes(c.lactose)}</td><td>${c.cAMP}</td><td>${c.say}</td></tr>`).join('')}
      </table>
      <p>Dua sakelar, dua sinyal. Represor menjawab “apakah ada laktosa?” dan CAP menjawab “apakah ada yang lebih baik?” Operon hidup penuh hanya untuk laktosa tanpa glukosa. Inilah kendali <b>positif</b>: pengatur, ketika aktif, menghidupkan transkripsi.</p>
      <p>Saat tumbuh pada campuran, sel menunjukkan dua fase pertumbuhan, dengan jeda di antaranya saat beralih: <b>diauksi</b> Monod (1941), pengamatan yang memulai seluruh penelitian ini.</p>`,
    cam: { target: [ST.cap, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'capBars', look: {}, scene: 'cap',
    fig: "Glukosa dan laktosa, bersama-sama",
  },
  {
    kicker: '5.4', title: "Atenuasi", sub: "operon trp membaca pemimpinnya sendiri",
    body: `
      <p class="lede">Operon <i>trp</i> membuat enzim untuk triptofan, dan seharusnya mati ketika triptofan melimpah. Represor melakukan sebagian tugas ini: ia berikatan dengan operator hanya ketika membawa triptofan. Charles Yanofsky menemukan kendali kedua yang bekerja melalui translasi.</p>
      <p>Sebelum gen pertama, <i>trpE</i>, mRNA memiliki <b>pemimpin</b> (leader) sepanjang ${M.TRP.leader} nukleotida dengan empat daerah yang dapat berpasangan: 1 dengan 2, 2 dengan 3, atau 3 dengan 4. Jepit rambut 3:4, yang diikuti U, adalah <b>terminator</b>. Daerah 1 mengkode peptida pemimpin sepanjang ${M.TRP.peptide.length} asam amino dengan dua triptofan berurutan, pada posisi ${M.TRP_W.join(' and ')}.</p>
      <p>Pada bakteri, ribosom mulai menerjemahkan pemimpin saat masih dibuat, tepat di belakang polimerase:</p>
      <table class="data">
        <tr><th>triptofan</th><th>ribosom</th><th>jepit rambut</th><th>hasil</th></tr>
        <tr><td>melimpah</td><td>membaca melewati daerah 1, menutupi 2</td><td>3:4</td><td>transkripsi berhenti</td></tr>
        <tr><td>langka</td><td>terhenti pada kodon Trp di daerah 1</td><td>2:3</td><td>tanpa terminator: <i>trpEDCBA</i> dibuat</td></tr>
      </table>
      <p>Ribosom adalah sensornya: ia menunggu pada kodon Trp hanya jika tRNA<sup>Trp</sup> yang bermuatan langka. Represi dan atenuasi bersama-sama mengubah keluaran operon beberapa ratus kali lipat. Atenuasi memerlukan transkripsi dan translasi yang berpasangan, jadi ini adalah cara khas bakteri.</p>`,
    cam: { target: [ST.trp, 0.3, 0], az: 0, el: 3, dist: 23 }, lit: 'leader', look: {}, scene: 'trp',
    fig: "Jepit rambut mana yang terbentuk",
  },
  {
    kicker: '5.5', title: "Regulasi pada eukariota", sub: "enhancer dan kombinasi",
    body: `
      <p class="lede">Gen eukariota kebanyakan mati kecuali diaktifkan, dan sakelarnya bisa berada jauh.</p>
      <p><b>Enhancer</b> adalah situs DNA yang mengikat aktivator dan meningkatkan transkripsi, dari hulu, hilir, atau dalam intron, dengan orientasi apa pun, kadang sangat jauh: enhancer anggota gerak untuk gen <i>Sonic hedgehog</i> terletak sekitar satu juta pasangan basa darinya. DNA di antaranya membengkok keluar, sehingga aktivator pada enhancer menyentuh kompleks <b>Mediator</b> dan RNA polimerase II pada promotor.</p>
      <p>Aktivator memiliki domain pengikat DNA dan domain aktivasi, yang dapat dipertukarkan antarprotein dan tetap bekerja. Banyak yang merekrut enzim yang membuka kromatin. Represor berikatan dengan <b>silencer</b>. <b>Insulator</b> mencegah enhancer menjangkau gen yang salah.</p>
      <p>Kendalinya bersifat <b>kombinatorial</b>: gen hidup pada sel yang memiliki kombinasi tepat dari beberapa faktor, sehingga beberapa ribu faktor transkripsi dapat menentukan ratusan jenis sel.</p>
      <p>Setelah transkripsi, kendali berlanjut: ekson mana yang disambung (4.3), berapa lama mRNA bertahan, apakah ia diterjemahkan. RNA kecil melakukan banyak hal ini. <b>MikroRNA</b> sepanjang sekitar 22 nukleotida memandu kompleks protein (RISC) ke mRNA yang sebagian cocok dengannya dan menekannya. Andrew Fire dan Craig Mello menunjukkan pada 1998 bahwa RNA untai ganda membungkam gen yang cocok (interferensi RNA), dan Victor Ambros serta Gary Ruvkun menemukan mikroRNA pertama, <i>lin-4</i>, pada cacing pada 1993.</p>`,
    cam: { target: [ST.enh, 0.4, 0], az: 0, el: 3, dist: 26.5 }, lit: 'activator', look: {}, scene: 'enh',
    fig: "Enhancer membengkok ke promotor",
  },
  {
    kicker: '5.6', title: "Epigenetika", sub: "penanda yang diwariskan sel",
    body: `
      <p class="lede">Beberapa keadaan gen, hidup atau mati, disalin ketika sel membelah meskipun urutan DNA tidak berubah. Penanda yang dapat diwariskan ini bersifat <b>epigenetik</b>.</p>
      <p><b>Metilasi DNA:</b> gugus metil pada sitosin dalam pasangan CG, biasanya membungkam. Setelah replikasi, sebuah enzim membaca gugus metil pada untai lama dan memetilasi untai baru agar sesuai, sehingga polanya diwariskan. <b>Penanda histon:</b> asetilasi melonggarkan kromatin dan berkaitan dengan aktivitas; beberapa metilasi memadatkannya.</p>
      <p><b>Inaktivasi X.</b> Mamalia betina memiliki dua kromosom X, jantan satu. Pada 1961 Mary Lyon mengusulkan bahwa pada awal embrio setiap sel mematikan satu X secara acak, dan semua keturunannya mempertahankan X yang sama tetap mati. X yang diam memadat sebagai <b>badan Barr</b>: sel dengan <i>n</i> kromosom X memiliki <i>n</i> − 1. RNA nonkode panjang, <i>Xist</i>, menyelubungi X asalnya dan membungkamnya.</p>
      <p>Gambar menunjukkan kucing heterozigot untuk gen warna bulu terpaut X, <i>X</i><sup>O</sup> (oranye) dan <i>X</i><sup>o</sup> (hitam). Setiap bercak adalah klon satu sel embrio; pada gambar ${Math.round(M.ORANGE_SHARE * 100)}% bulu menjadi oranye. (Kucing kaliko sesungguhnya juga memiliki bercak putih dari gen lain.) Kucing kaliko hampir semuanya betina; jantan yang langka adalah XXY.</p>
      <p><b>Imprinting genom:</b> beberapa gen diekspresikan hanya dari salinan satu induk, yang ditetapkan oleh metilasi pada sel telur atau sperma. Pada tikus dan manusia, <i>Igf2</i> diekspresikan dari kromosom ayah dan <i>H19</i> dari kromosom ibu. Hilangnya salinan ayah pada suatu daerah kromosom 15 menyebabkan sindrom Prader–Willi; hilangnya salinan ibu menyebabkan sindrom Angelman.</p>`,
    cam: { target: [ST.xi, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'coat', look: {}, scene: 'xi',
    fig: "Inaktivasi X acak",
  },
];

export const PLATES = {
  lacDNA: { text: "Daerah lac: lacI dengan promotornya sendiri, lalu promotor operon, operator, dan ketiga gen.", facts: () => M.GENES.filter(g => M.PRODUCTS[g]).map(g => [g, M.PRODUCTS[g]]) },
  repressor: { text: "Represor Lac, sebuah tetramer. Pada operator ia menghalangi transkripsi; dengan penginduksi terikat ia terlepas.", facts: s => [["pada operator", M.lacState(s.c).off > 0.5 ? 'no' : 'yes']] },
  lactose: { text: "Alolaktosa, dibuat dari laktosa, berikatan dengan represor dan mengubah bentuknya.", facts: s => [['lactose', M.lacState(s.c).lactose > 0.5 ? 'present' : 'absent']] },
  rnapLac: { text: "RNA polimerase mentranskripsi lacZ, lacY, dan lacA menjadi satu mRNA.", facts: s => [['transcribing', M.lacState(s.c).tx ? 'yes' : 'no']] },
  chromo: { text: "Daerah lac pada kromosom: I⁺ Oᶜ Z⁻. Operatornya tidak dapat mengikat represor, sehingga lacZ-nya yang rusak ditranskripsi terus-menerus.", facts: () => [['genotype', "I⁺ Oᶜ Z⁻"], ['makes', "protein tidak aktif, selalu"]] },
  fprime: { text: "Daerah lac pada plasmid F′: normal, sehingga tertekan sampai penginduksi ditambahkan.", facts: s => [['genotype', "I⁺ O⁺ Z⁺"], ['inducer', M.induced(s.c) ? 'present' : 'absent']] },
  meroRep: { text: "Represor dari kedua gen lacI berdifusi ke seluruh sel dan dapat berikatan dengan O⁺ mana pun, tetapi tidak dengan Oᶜ.", facts: () => [['acts', "secara trans"]] },
  enzyme: { text: "Hasil kedua gen lacZ: protein abu-abu tidak aktif dari Z⁻, β-galaktosidase merah dari Z⁺.", facts: s => [['β-galactosidase', M.betaGal(M.parse(M.FIG_MERO), M.induced(s.c)) ? 'made' : 'none']] },
  capBars: { text: "Transkripsi lacZYA pada empat kondisi: tinggi hanya dengan laktosa dan tanpa glukosa.", facts: () => M.CONDS.map(c => [`glukosa ${yes(c.glucose)}, laktosa ${yes(c.lactose)}`, c.say.split(':')[0]]) },
  signals: { text: "Glukosa (putih), laktosa (abu-abu), dan CAP–cAMP (biru), yang berikatan di dekat promotor hanya ketika glukosa habis.", facts: () => [["glukosa ada", "cAMP rendah"], ["glukosa tidak ada", "cAMP tinggi"]] },
  leader: { text: "Pemimpin trp: daerah 1 (tinta, dengan dua kodon Trp), 2 (biru), 3 (merah), dan 4 (abu-abu). 3:4 adalah terminator; 2:3 mencegahnya.", facts: s => { const S = M.trpState(s.c); return [['tryptophan', S.mode === 'high' ? 'plenty' : 'scarce'], ['hairpin', S.h34 > 0.5 ? '3:4' : S.h23 > 0.5 ? '2:3' : 'forming']]; } },
  trpRibo: { text: "Ribosom menerjemahkan peptida pemimpin tepat di belakang polimerase. Tempat ia berhenti menentukan jepit rambut mana yang terbentuk.", facts: () => [["peptida pemimpin", M.TRP.peptide], ["Trp pada", M.TRP_W.join(', ')]] },
  trpPol: { text: "RNA polimerase membuat pemimpin. Jepit rambut 3:4 membuatnya terlepas.", facts: s => [['outcome', M.trpState(s.c).end]] },
  enhDNA: { text: "DNA dengan enhancer jauh di hulu promotor. DNA di antaranya membengkok keluar.", facts: () => [["enhancer ke promotor", "bisa ~10⁶ pb"]] },
  activator: { text: "Aktivator pada enhancer. Melalui lengkungan itu ia mencapai Mediator dan polimerase.", facts: s => [['bound', M.enhState(s.c).bind > 0.5 ? 'yes' : 'no']] },
  machinery: { text: "RNA polimerase II, faktor transkripsi umum, dan Mediator pada promotor.", facts: s => [['transcribing', M.enhState(s.c).tx ? 'yes' : 'no']] },
  coat: { text: "Bulu: oranye di tempat X aktif sel membawa alel oranye, hitam di tempat membawa alel hitam.", facts: () => [['cells', `${M.PATCH.cells.length}`], ['orange', `${Math.round(M.ORANGE_SHARE * 100)}%`], ["sel pendiri", `${M.XI.founders}`]] },
  nucleus: { text: "Sebuah nukleus pada bulu: satu X aktif, yang lain memadat sebagai badan Barr.", facts: () => [["Badan Barr, XX", `${M.BARR(2)}`], ['XXX', `${M.BARR(3)}`], ['XY', `${M.BARR(1)}`]] },
};
