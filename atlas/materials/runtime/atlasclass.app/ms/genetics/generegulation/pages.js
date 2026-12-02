// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every rule and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const yes = b => b ? '+' : '−';

export const PAGES = [
  {
    kicker: "Bab 5", title: "Pengawalaturan gen", sub: "menghidupkan dan mematikan gen",
    body: `
      <p class="lede">Setiap sel dalam badan anda mempunyai gen yang sama. Sel hati dan neuron berbeza kerana ia menggunakan gen yang berlainan, dan bakteria terus hidup dengan menghidupkan gen apabila diperlukan dan mematikannya apabila tidak.</p>
      <p>Kebanyakan pengawalaturan bertindak pada transkripsi: protein yang terikat berhampiran gen menentukan sama ada RNA polimerase bermula di situ. Bab ini bermula dengan sistem tempat perkara itu mula-mula dikaji, operon <i>lac</i> <i>E. coli</i>, kemudian beralih kepada pengecilan, penggalak eukariot, dan tanda epigenetik yang diwariskan sel kepada keturunannya.</p>`,
    cam: { target: [ST.lac - 0.6, 0.4, 0], az: -10, el: 8, dist: 26 }, lit: 'repressor', look: {}, scene: 'lac',
    fig: "Operon lac",
  },
  {
    kicker: '5.1', title: "Operon lac", sub: "kawalan negatif oleh repressor",
    body: `
      <p class="lede"><i>E. coli</i> menghasilkan enzim untuk menggunakan laktosa hanya apabila laktosa ada. François Jacob dan Jacques Monod menerangkan caranya pada 1961.</p>
      <p>Tiga gen, <i>lacZ</i> (β-galaktosidase, yang memecahkan laktosa), <i>lacY</i> (permease, yang membawanya masuk) dan <i>lacA</i> (transasetilase), terletak bersebelahan dan ditranskripsi bersama, daripada satu promoter, menjadi satu mRNA. Gen di bawah satu kawalan seperti ini membentuk satu <b>operon</b>.</p>
      <p>Bersebelahan dengannya, <i>lacI</i> menghasilkan <b>repressor Lac</b> sepanjang masa. Repressor itu terikat pada <b>operator</b>, jujukan yang bertindih dengan promoter, dan menyekat RNA polimerase. Operon itu mati.</p>
      <p>Apabila laktosa masuk, sedikit ditukarkan kepada <b>alolaktosa</b>, iaitu <b>induser</b>. Ia terikat pada repressor dan mengubah bentuknya supaya ia melepaskan operator. RNA polimerase mentranskripsi <i>lacZYA</i>. Apabila laktosa habis digunakan, repressor terikat semula.</p>
      <table class="data">
        <tr><th>gen atau tapak</th><th>apa itu</th></tr>
        ${M.GENES.map(g => `<tr><td>${g.length > 1 ? `<i>${g}</i>` : g}</td><td>${M.PRODUCTS[g] ?? (g === 'P' ? 'promoter' : 'operator')}</td></tr>`).join('')}
      </table>
      <p>Ini ialah kawalan <b>negatif</b>: pengawal mematikan transkripsi, dan induser mematikan pengawal itu. Kerja makmal sering menggunakan IPTG, yang mengaruh operon tanpa dipecahkan.</p>`,
    cam: { target: [ST.lac - 0.6, 0.4, 0], az: 0, el: 3, dist: 25 }, lit: 'lactose', look: {}, scene: 'lac',
    fig: "Laktosa menarik repressor pergi",
  },
  {
    kicker: '5.2', title: "Mutan dan diploid separa", sub: "cis dan trans",
    body: `
      <p class="lede">Jacob dan Monod menyingkap bahagian-bahagian itu dengan memasukkan salinan kedua kawasan <i>lac</i> ke dalam sel pada plasmid F′, menghasilkan diploid separa, dan bertanya mutasi mana yang dominan.</p>
      <p>Hasil yang meresap, seperti protein, boleh bertindak pada kedua-dua salinan: ia bertindak secara <b>trans</b>. Tapak DNA hanya bertindak pada gen pada molekulnya sendiri: secara <b>cis</b>.</p>
      <table class="data">
        <tr><th>genotip</th><th>β-gal, tanpa induser</th><th>dengan induser</th></tr>
        ${M.MERO.map(g => { const k = M.parse(g); return `<tr><td>${M.pretty(g)}</td><td>${yes(M.betaGal(k, false))}</td><td>${yes(M.betaGal(k, true))}</td></tr>`; }).join('')}
      </table>
      <p><b><i>I</i><sup>−</sup></b> tidak menghasilkan repressor, jadi operon sentiasa hidup, <b>konstitutif</b>. Dengan <i>I</i><sup>+</sup> pada salinan yang satu lagi, ia boleh diaruh semula: repressor yang baik meresap ke seberang. <i>I</i><sup>−</sup> ialah resesif, dan <i>lacI</i> bertindak secara trans.</p>
      <p><b><i>O</i><sup>c</sup></b> tidak dapat mengikat repressor, jadi operonnya sendiri sentiasa hidup. Dalam rajah, kromosom membawa <i>O</i><sup>c</sup> dengan <i>Z</i> yang rosak, dan F′ membawa operon normal: tanpa induser tiada β-galaktosidase dihasilkan langsung. <i>O</i><sup>c</sup> hanya membebaskan gen di sebelahnya. Operator bertindak secara cis, seperti tapak dalam DNA seharusnya.</p>
      <p><b><i>I</i><sup>s</sup></b> menghasilkan repressor yang tidak dapat mengikat induser, jadi ia tidak pernah melepaskan: operon tidak pernah diaruh, walaupun <i>I</i><sup>+</sup> hadir. Mutasi dominan yang bertindak secara trans dan mematikan gen selama-lamanya ialah tanda repressor.</p>`,
    cam: { target: [ST.mero - 0.6, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'chromo', look: {}, scene: 'mero',
    fig: "Oᶜ hanya bertindak pada salinannya sendiri",
  },
  {
    kicker: '5.3', title: "Repressi katabolit", sub: "kawalan positif oleh CAP",
    body: `
      <p class="lede">Apabila diberi glukosa dan laktosa sekali gus, <i>E. coli</i> menggunakan glukosa dahulu. Promoter <i>lac</i> lemah, dan ia memerlukan pengaktif untuk berfungsi dengan baik.</p>
      <p>Pengaktif itu ialah <b>CAP</b> (protein pengaktif katabolit, juga dipanggil CRP). Ia terikat pada DNA tepat di hulu promoter <i>lac</i> hanya apabila ia memegang <b>AMP kitaran</b>, dan ia membantu RNA polimerase terikat. Pengangkutan glukosa mengekalkan cAMP rendah; apabila glukosa habis, cAMP meningkat.</p>
      <table class="data">
        <tr><th>glukosa</th><th>laktosa</th><th>cAMP</th><th>lacZYA</th></tr>
        ${M.CONDS.map(c => `<tr><td>${yes(c.glucose)}</td><td>${yes(c.lactose)}</td><td>${c.cAMP}</td><td>${c.say}</td></tr>`).join('')}
      </table>
      <p>Dua suis, dua isyarat. Repressor menjawab “adakah ada laktosa?” dan CAP menjawab “adakah ada yang lebih baik?” Operon hanya hidup sepenuhnya apabila ada laktosa tanpa glukosa. Ini ialah kawalan <b>positif</b>: pengawal, apabila aktif, menghidupkan transkripsi.</p>
      <p>Apabila tumbuh pada campuran, sel menunjukkan dua fasa pertumbuhan, dengan jeda di antara apabila ia bertukar: <b>diauksi</b> Monod (1941), pemerhatian yang memulakan keseluruhan kajian ini.</p>`,
    cam: { target: [ST.cap, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'capBars', look: {}, scene: 'cap',
    fig: "Glukosa dan laktosa, bersama",
  },
  {
    kicker: '5.4', title: "Pengecilan", sub: "operon trp membaca pemandunya sendiri",
    body: `
      <p class="lede">Operon <i>trp</i> menghasilkan enzim untuk triptofan, dan ia patut mati apabila triptofan melimpah. Repressor melakukan sebahagian tugas ini: ia terikat pada operator hanya apabila ia memegang triptofan. Charles Yanofsky menemui kawalan kedua yang bertindak melalui translasi.</p>
      <p>Sebelum gen pertama, <i>trpE</i>, mRNA mempunyai <b>pemandu</b> sepanjang ${M.TRP.leader} nukleotida dengan empat kawasan yang boleh berpasangan: 1 dengan 2, 2 dengan 3, atau 3 dengan 4. Sepit rambut 3:4, diikuti U, ialah <b>terminator</b>. Kawasan 1 mengekod peptida pemandu sepanjang ${M.TRP.peptide.length} asid amino dengan dua triptofan berturutan, pada kedudukan ${M.TRP_W.join(' and ')}.</p>
      <p>Pada bakteria, ribosom mula menterjemah pemandu semasa ia masih dibina, tepat di belakang polimerase:</p>
      <table class="data">
        <tr><th>triptofan</th><th>ribosom</th><th>sepit rambut</th><th>hasil</th></tr>
        <tr><td>banyak</td><td>membaca melalui kawasan 1, menutup 2</td><td>3:4</td><td>transkripsi berhenti</td></tr>
        <tr><td>kurang</td><td>terhenti pada kodon Trp dalam kawasan 1</td><td>2:3</td><td>tiada terminator: <i>trpEDCBA</i> dihasilkan</td></tr>
      </table>
      <p>Ribosom ialah penderia: ia menunggu pada kodon Trp hanya jika tRNA<sup>Trp</sup> bercas kurang. Repressi dan pengecilan bersama mengubah keluaran operon beratus kali ganda. Pengecilan memerlukan transkripsi dan translasi yang berpasangan, jadi ia helah bakteria.</p>`,
    cam: { target: [ST.trp, 0.3, 0], az: 0, el: 3, dist: 23 }, lit: 'leader', look: {}, scene: 'trp',
    fig: "Sepit rambut mana yang terbentuk",
  },
  {
    kicker: '5.5', title: "Pengawalaturan eukariot", sub: "penggalak dan gabungan",
    body: `
      <p class="lede">Gen eukariot kebanyakannya mati melainkan diaktifkan, dan suisnya boleh berada jauh.</p>
      <p><b>Penggalak</b> ialah tapak DNA yang mengikat pengaktif dan meningkatkan transkripsi, dari hulu, hilir atau dalam intron, dalam mana-mana orientasi, kadangkala sangat jauh: penggalak anggota badan bagi gen <i>Sonic hedgehog</i> terletak kira-kira sejuta pasang bes daripadanya. DNA di antaranya melingkar keluar, jadi pengaktif pada penggalak menyentuh kompleks <b>Mediator</b> dan RNA polimerase II pada promoter.</p>
      <p>Pengaktif mempunyai domain pengikat DNA dan domain pengaktifan, yang boleh ditukar antara protein dan masih berfungsi. Banyak yang merekrut enzim yang membuka kromatin. Repressor terikat pada <b>pendiam</b>. <b>Penebat</b> menghalang penggalak daripada mencapai gen yang salah.</p>
      <p>Kawalan bersifat <b>kombinatorial</b>: gen hidup dalam sel yang memegang gabungan betul beberapa faktor, jadi beberapa ribu faktor transkripsi boleh menentukan beratus jenis sel.</p>
      <p>Selepas transkripsi, kawalan diteruskan: ekson mana yang disambung (4.3), berapa lama mRNA bertahan, sama ada ia ditranslasi. RNA kecil melakukan banyak daripadanya. <b>MikroRNA</b> sepanjang kira-kira 22 nukleotida memandu kompleks protein (RISC) ke mRNA yang sebahagiannya dipadankan dan merepresinya. Andrew Fire dan Craig Mello menunjukkan pada 1998 bahawa RNA berantai dua membisukan gen yang sepadan (interferens RNA), dan Victor Ambros dan Gary Ruvkun menemui mikroRNA pertama, <i>lin-4</i>, dalam cacing pada 1993.</p>`,
    cam: { target: [ST.enh, 0.4, 0], az: 0, el: 3, dist: 26.5 }, lit: 'activator', look: {}, scene: 'enh',
    fig: "Penggalak gelung ke promoter",
  },
  {
    kicker: '5.6', title: "Epigenetik", sub: "tanda yang diwariskan sel",
    body: `
      <p class="lede">Sesetengah keadaan gen, hidup atau mati, disalin apabila sel membahagi walaupun jujukan DNA tidak berubah. Tanda boleh diwarisi ini ialah <b>epigenetik</b>.</p>
      <p><b>Metilasi DNA:</b> kumpulan metil pada sitosina dalam pasangan CG, biasanya membisukan. Selepas replikasi, satu enzim membaca kumpulan metil pada untai lama dan memetilkan untai baharu agar sepadan, jadi coraknya diwarisi. <b>Tanda histon:</b> asetilasi melonggarkan kromatin dan berkait dengan keaktifan; sesetengah metilasi memampatkannya.</p>
      <p><b>Penyahaktifan X.</b> Mamalia betina mempunyai dua kromosom X, jantan satu. Pada 1961 Mary Lyon mencadangkan bahawa awal dalam embrio setiap sel mematikan satu X secara rawak, dan semua keturunannya mengekalkan X yang sama dimatikan. X yang senyap dipadatkan sebagai <b>jasad Barr</b>: sel dengan <i>n</i> kromosom X mempunyai <i>n</i> − 1. RNA tidak mengekod yang panjang, <i>Xist</i>, menyaluti X asalnya dan membisukannya.</p>
      <p>Rajah ialah kucing heterozigot bagi gen warna bulu terpaut-X, <i>X</i><sup>O</sup> (jingga) dan <i>X</i><sup>o</sup> (hitam). Setiap tompok ialah klon satu sel embrio; dalam rajah ${Math.round(M.ORANGE_SHARE * 100)}% bulu menjadi jingga. (Kucing kalico sebenar juga mempunyai tompok putih daripada gen lain.) Kucing kalico hampir semuanya betina; jantan yang jarang ialah XXY.</p>
      <p><b>Pengecapan genom:</b> beberapa gen diekspresikan daripada salinan satu induk sahaja, ditetapkan oleh metilasi dalam telur atau sperma. Pada tikus dan manusia, <i>Igf2</i> diekspresikan daripada kromosom bapa dan <i>H19</i> daripada ibu. Kehilangan salinan bapa pada satu kawasan kromosom 15 menyebabkan sindrom Prader–Willi; kehilangan salinan ibu menyebabkan sindrom Angelman.</p>`,
    cam: { target: [ST.xi, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'coat', look: {}, scene: 'xi',
    fig: "Penyahaktifan X secara rawak",
  },
];

export const PLATES = {
  lacDNA: { text: "Kawasan lac: lacI dengan promoternya sendiri, kemudian promoter, operator dan tiga gen operon.", facts: () => M.GENES.filter(g => M.PRODUCTS[g]).map(g => [g, M.PRODUCTS[g]]) },
  repressor: { text: "Repressor Lac, tetramer. Pada operator ia menyekat transkripsi; dengan induser terikat ia melepaskan.", facts: s => [["pada operator", M.lacState(s.c).off > 0.5 ? 'no' : 'yes']] },
  lactose: { text: "Alolaktosa, dibuat daripada laktosa, terikat pada repressor dan mengubah bentuknya.", facts: s => [['lactose', M.lacState(s.c).lactose > 0.5 ? 'present' : 'absent']] },
  rnapLac: { text: "RNA polimerase mentranskripsi lacZ, lacY dan lacA menjadi satu mRNA.", facts: s => [['transcribing', M.lacState(s.c).tx ? 'yes' : 'no']] },
  chromo: { text: "Kawasan lac kromosom: I⁺ Oᶜ Z⁻. Operatornya tidak dapat mengikat repressor, jadi lacZ nya yang rosak ditranskripsi sepanjang masa.", facts: () => [['genotype', "I⁺ Oᶜ Z⁻"], ['makes', "protein tidak aktif, sentiasa"]] },
  fprime: { text: "Kawasan lac plasmid F′: normal, jadi direpresi sehingga induser ditambah.", facts: s => [['genotype', "I⁺ O⁺ Z⁺"], ['inducer', M.induced(s.c) ? 'present' : 'absent']] },
  meroRep: { text: "Repressor daripada kedua-dua gen lacI meresap melalui sel dan boleh terikat pada mana-mana O⁺, tetapi tidak Oᶜ.", facts: () => [['acts', "secara trans"]] },
  enzyme: { text: "Apa yang dihasilkan oleh dua gen lacZ: protein kelabu tidak aktif daripada Z⁻, β-galaktosidase merah daripada Z⁺.", facts: s => [['β-galactosidase', M.betaGal(M.parse(M.FIG_MERO), M.induced(s.c)) ? 'made' : 'none']] },
  capBars: { text: "Transkripsi lacZYA dalam empat keadaan: tinggi hanya dengan laktosa dan tanpa glukosa.", facts: () => M.CONDS.map(c => [`glukosa ${yes(c.glucose)}, laktosa ${yes(c.lactose)}`, c.say.split(':')[0]]) },
  signals: { text: "Glukosa (putih), laktosa (kelabu), dan CAP–cAMP (biru), yang terikat berhampiran promoter hanya apabila glukosa habis.", facts: () => [["glukosa hadir", "cAMP rendah"], ["glukosa tiada", "cAMP tinggi"]] },
  leader: { text: "Pemandu trp: kawasan 1 (dakwat, dengan dua kodon Trp), 2 (biru), 3 (merah) dan 4 (kelabu). 3:4 ialah terminator; 2:3 menghalangnya.", facts: s => { const S = M.trpState(s.c); return [['tryptophan', S.mode === 'high' ? 'plenty' : 'scarce'], ['hairpin', S.h34 > 0.5 ? '3:4' : S.h23 > 0.5 ? '2:3' : 'forming']]; } },
  trpRibo: { text: "Ribosom menterjemah peptida pemandu tepat di belakang polimerase. Tempat ia berhenti menentukan sepit rambut mana yang terbentuk.", facts: () => [["peptida pemandu", M.TRP.peptide], ["Trp pada", M.TRP_W.join(', ')]] },
  trpPol: { text: "RNA polimerase membina pemandu. Sepit rambut 3:4 membuatnya melepaskan.", facts: s => [['outcome', M.trpState(s.c).end]] },
  enhDNA: { text: "DNA dengan penggalak jauh di hulu promoter. DNA di antaranya melingkar keluar.", facts: () => [["penggalak ke promoter", "boleh ~10⁶ bp"]] },
  activator: { text: "Pengaktif pada penggalak. Melalui gelung ia mencapai Mediator dan polimerase.", facts: s => [['bound', M.enhState(s.c).bind > 0.5 ? 'yes' : 'no']] },
  machinery: { text: "RNA polimerase II, faktor transkripsi am dan Mediator pada promoter.", facts: s => [['transcribing', M.enhState(s.c).tx ? 'yes' : 'no']] },
  coat: { text: "Bulu: jingga di tempat X aktif sel membawa alel jingga, hitam di tempat ia membawa alel hitam.", facts: () => [['cells', `${M.PATCH.cells.length}`], ['orange', `${Math.round(M.ORANGE_SHARE * 100)}%`], ["sel pengasas", `${M.XI.founders}`]] },
  nucleus: { text: "Nukleus bulu: satu X aktif, yang lain dipadatkan sebagai jasad Barr.", facts: () => [["Jasad Barr, XX", `${M.BARR(2)}`], ['XXX', `${M.BARR(3)}`], ['XY', `${M.BARR(1)}`]] },
};
