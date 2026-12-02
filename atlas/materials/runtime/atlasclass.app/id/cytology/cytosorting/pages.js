// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Bab 3", title: "Penyortiran protein", sub: "urutan sinyal, pori inti, dan RE",
    body: `
      <p class="lede">Sel manusia membuat sekitar sepuluh ribu jenis protein, hampir semuanya pada ribosom di sitosol. Setiap protein harus sampai ke kompartemen yang tepat, dan masing-masing membawa alamatnya sendiri.</p>
      <p>Alamat itu adalah <b>urutan sinyal</b>: untaian pendek asam amino yang dikenali oleh suatu reseptor. Günter Blobel menguraikan hal ini untuk protein yang masuk ke RE dan meraih Hadiah Nobel 1999 karenanya.</p>
      <p>Bab ini memetakan kompartemen, membaca sinyalnya, dan mengikuti tiga jenis jalur masuk: melalui pori inti, ke dalam RE selagi protein dibuat, dan ke dalam mitokondria setelah protein dibuat.</p>`,
    cam: { target: [ST.comp, 0, 0], az: -10, el: 8, dist: 29 }, lit: 'cellComp', look: {}, scene: 'comp',
    fig: "Kompartemen sel",
  },
  {
    kicker: '3.1', title: "Kompartemen", sub: "sel yang berisi ruangan-ruangan",
    body: `
      <p class="lede">Sel eukariotik dibagi oleh membran menjadi kompartemen, masing-masing dengan kumpulan protein dan kimia sendiri: lisosom bersifat asam, RE bersifat oksidatif, sitosol bersifat reduktif.</p>
      <p>Pada sel hati (hepatosit) yang volumenya sekitar ${big(M.CELL_VOL)} µm³:</p>
      <table class="data">
        <tr><th>kompartemen</th><th>% volume</th></tr>
        ${M.VOLUME.map(([n, p]) => `<tr><td>${n}</td><td>${p}</td></tr>`).join('')}
      </table>
      <p>Sel ini mengandung sekitar ${M.COUNTS.map(([n, k]) => `${big(k)} ${n}`).join(', ')}. Dengan ${M.VOLUME[1][1]}% volume yang dibagi oleh ${big(M.COUNTS[0][1])} mitokondria, masing-masing berukuran sekitar ${f(M.MITO_VOL, 2)} µm³.</p>
      <p>Protein berpindah antarkompartemen dengan tiga cara:</p>
      <table class="data">
        <tr><th>cara</th><th>antara</th><th>bagaimana</th></tr>
        ${M.ROUTES.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>RE, Golgi, endosom, dan lisosom membentuk satu <b>sistem endomembran</b> yang dihubungkan oleh vesikel (bab 4). Mitokondria, plastida, dan peroksisom berdiri sendiri: proteinnya datang langsung dari sitosol.</p>`,
    cam: { target: [ST.comp, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'volumes', look: {}, scene: 'comp',
    fig: "Volume menurut kompartemen",
  },
  {
    kicker: '3.2', title: "Urutan sinyal", sub: "alamat yang ditulis dengan asam amino",
    body: `
      <p class="lede">Sinyal dibaca dari sifatnya, bukan dari huruf persisnya: banyak sinyal RE yang berbeda dapat bekerja, asalkan memiliki deretan residu hidrofobik. Pindahkan sinyal ke protein lain, dan protein itu akan pergi ke tempat yang ditunjuk sinyal.</p>
      <table class="data">
        <tr><th>ke</th><th>letak pada rantai</th><th>contoh</th><th>apa itu</th></tr>
        ${M.SIGNALS.map(s => `<tr><td>${s.to}</td><td>${s.where}</td><td><code>${s.seq}</code></td><td>${s.what}</td></tr>`).join('')}
      </table>
      <p>Contohnya, dalam kode satu huruf: urutan sinyal RE; KDEL (Lys-Asp-Glu-Leu); presekuens subunit IV sitokrom <i>c</i> oksidase ragi, dengan ${M.POS(M.SIGNALS[2].seq)} residu positif dan ${M.NEG(M.SIGNALS[2].seq)} residu negatif; sinyal lokalisasi nukleus (NLS) dari antigen T besar virus SV40; dan SKL peroksisom.</p>
      <p>Sebagian sinyal dipotong setelah dipakai (sinyal RE, presekuens mitokondria); sinyal lain tetap ada karena harus terus berfungsi (NLS: nukleus terbentuk kembali setelah setiap mitosis dan proteinnya harus diimpor lagi). Protein tanpa sinyal tetap berada di sitosol.</p>
      <p>Kesalahan ada akibatnya. Pada hiperoksaluria primer tipe 1, mutasi memberi enzim hati AGT sinyal mitokondria di samping sinyal peroksisomnya; enzim itu pergi ke mitokondria, tempat ia tidak dapat bekerja.</p>`,
    cam: { target: [ST.signals, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'chains', look: {}, scene: 'signals',
    fig: "Lima sinyal, lima tujuan",
  },
  {
    kicker: '3.3', title: "Pori inti", sub: "transpor berpintu dan siklus Ran",
    body: `
      <p class="lede">Selubung inti terdiri dari dua membran, yang ditembus oleh ${M.NPC.pores} <b>kompleks pori inti</b> pada sel mamalia tipikal. Setiap pori (${M.NPC.mass} pada vertebrata) tersusun dari sekitar ${M.NPC.nups} jenis nukleoporin dalam cincin simetri-${M.NPC.fold}.</p>
      <p>Molekul kecil berdifusi dengan bebas. Di atas sekitar ${M.NPC.free} kDa, difusi melalui jaring nukleoporin berulang-FG yang tidak teratur di pori menjadi sangat lambat, dan protein memerlukan pengawal: <b>reseptor impor nukleus</b> (importin) yang mengikat NLS muatan dan menyelinap melewati jaring itu.</p>
      <p>Yang membuat impor berjalan satu arah adalah GTPase kecil, <b>Ran</b>. Faktor penukarnya berada pada kromatin, sehingga Ran di dalam nukleus kebanyakan berupa Ran-GTP; protein pengaktif GTPase-nya berada di sitosol, sehingga Ran di sana berupa Ran-GDP. Pada gambar:</p>
      <table class="data">
        <tr><th>langkah</th><th></th></tr>
        <tr><td>1</td><td>importin mengikat muatan di sitosol</td></tr>
        <tr><td>2</td><td>pasangan itu melintasi pori</td></tr>
        <tr><td>3</td><td>Ran-GTP mengikat importin di dalam nukleus, dan muatan dilepas</td></tr>
        <tr><td>4</td><td>importin–Ran-GTP kembali ke sitosol</td></tr>
        <tr><td>5</td><td>GTP dihidrolisis; Ran-GDP melepas importin, siap untuk muatan berikutnya</td></tr>
      </table>
      <p>Ekspor menjalankan siklus yang sama ke arah sebaliknya: eksportin mengikat muatannya hanya bersama Ran-GTP, di dalam nukleus, dan menjatuhkannya ketika GTP dihidrolisis di sitosol. Dalam kedua arah, energinya adalah GTP, dan arahnya ditentukan oleh letak Ran-GTP.</p>
      <p>Lalu lintasnya padat. Sel manusia yang menyalin ${f(M.HIST.genome / 1e9)} × 10<sup>9</sup> pasangan basa memerlukan sekitar ${f(M.HISTONES / 1e8)} × 10<sup>8</sup> histon baru (${M.HIST.perNuc} per ${M.HIST.bp} bp), semuanya diimpor selama fase S ${M.HIST.sHours} jam: dengan 3,500 pori, sekitar ${big(M.histPerPoreMin(3500))} histon per pori setiap menit.</p>`,
    cam: { target: [ST.pore, 0, 0], az: -14, el: 10, dist: 26 }, lit: 'importin', look: {}, scene: 'pore',
    fig: "Impor melalui pori inti",
  },
  {
    kicker: '3.4', title: "Masuk ke RE", sub: "impor ko-translasi",
    body: `
      <p class="lede">Protein yang menuju RE, Golgi, lisosom, membran plasma, atau ke luar sel semuanya memulai dengan cara yang sama: protein itu dimasukkan ke dalam RE selagi masih dibuat.</p>
      <p>Saat urutan sinyal ujung-N keluar dari ribosom, <b>partikel pengenal sinyal</b> (SRP) mengikatnya dan menghentikan sementara translasi. SRP membawa ribosom ke <b>reseptor SRP</b> di membran RE, yang menyerahkannya ke <b>translokon Sec61</b>, pori yang terdiri dari ${M.SEC61.helices} heliks. SRP pergi, translasi berlanjut, dan rantai tumbuh langsung menembus pori ke dalam lumen RE. <b>Peptidase sinyal</b> memotong sinyal itu.</p>
      <p>Ribosom yang bekerja seperti ini membuat RE menjadi “kasar”. Ribosom tidak ditetapkan lebih dahulu: ribosom yang sama membuat protein sitosol dan protein RE, tergantung apakah protein yang sedang dibuatnya punya sinyal.</p>
      <p>Protein membran dibuat dalam mesin yang sama. Deretan hidrofobik kedua, yaitu urutan <b>penghenti-transfer</b>, menghentikan penembusan; translokon terbuka ke samping dan membiarkan deretan itu masuk ke lapisan ganda, tempatnya bertahan sebagai heliks yang menembus membran. Urutan <b>jangkar-sinyal</b> internal memulai penembusan dalam salah satu orientasi. Sinyal mulai dan henti yang berselang-seling menganyam protein banyak-lintasan bolak-balik, sehingga topologinya tertulis dalam urutannya.</p>
      <p>Di dalam lumen, protein baru dilipat oleh chaperon (BiP), memperoleh ikatan disulfida dari protein disulfida isomerase, dan sebagian besar mendapat oligosakarida terikat-N berisi 14 gula pada asparagin dalam urutan Asn-X-Ser/Thr. Protein yang salah lipat dikirim kembali ke sitosol dan dihancurkan di proteasom; jika menumpuk, <b>respons protein tak terlipat</b> memperlambat translasi dan membuat lebih banyak chaperon.</p>`,
    cam: { target: [ST.srp, 0, 0], az: -10, el: 8, dist: 26 }, lit: 'chainER', look: {}, scene: 'srp',
    fig: "Protein yang menembus masuk ke RE",
  },
  {
    kicker: '3.5', title: "Mitokondria dan peroksisom", sub: "impor setelah translasi",
    body: `
      <p class="lede">Mitokondria menyimpan genom kecil miliknya sendiri, ${big(M.MITO.mtDNA)} pasangan basa pada manusia dengan ${M.MITO.genes} gen, tetapi genom itu hanya menyandi ${M.MITO.mtProteins} protein. Sekitar ${big(M.MITO.proteome)} protein lain dibuat di sitosol dan diimpor: ${f(M.IMPORTED * 100, 0)}% dari proteom mitokondria.</p>
      <p>Protein itu diimpor setelah translasi, dalam keadaan tidak terlipat. Chaperon sitosol mencegah prekursor melipat; <b>presekuens</b> ujung-N-nya, heliks amfipatik dengan muatan positif pada satu sisi, dikenali oleh kompleks <b>TOM</b> di membran luar. Rantai menembus TOM, lalu menembus <b>TIM23</b> di membran dalam, tempat dua sumber energi menariknya masuk:</p>
      <table class="data">
        <tr><th>sumber</th><th>fungsinya</th></tr>
        <tr><td>potensial membran (≈ ${M.DPSI} mV, matriks negatif)</td><td>menarik presekuens positif melintasi membran dalam</td></tr>
        <tr><td>ATP, dipakai oleh Hsp70 matriks</td><td>memasukkan sisa rantai selangkah demi selangkah seperti ratchet</td></tr>
      </table>
      <p>Di dalam matriks, peptidase pemroses memotong presekuens dan protein melipat. Jalur lain, melalui kompleks TOM yang sama, menempatkan protein ke membran luar (mesin penyisipan tong-β), ruang antarmembran, atau membran dalam.</p>
      <p><b>Peroksisom</b> mengimpor proteinnya dalam keadaan sudah terlipat, bahkan sebagai oligomer, melalui pori yang dibuat oleh reseptornya sendiri, PEX5. Sinyalnya adalah SKL ujung-C (PTS1) atau PTS2 ujung-N. Pada sindrom Zellweger, suatu peroksin hilang, peroksisom menjadi cangkang kosong, dan asam lemak rantai sangat panjang menumpuk.</p>`,
    cam: { target: [ST.mito, 0, 0], az: -12, el: 8, dist: 26 }, lit: 'precursor', look: {}, scene: 'mito',
    fig: "Melewati dua membran menuju matriks",
  },
];

export const PLATES = {
  cellComp: { text: "Sel yang dibelah: nukleus, RE kasar di sekelilingnya, tumpukan Golgi, mitokondria, serta peroksisom, lisosom, dan endosom yang kecil.", facts: () => M.COUNTS.map(([n, k]) => [n, big(k)]) },
  volumes: { text: "Bagian volume hepatosit dalam setiap kompartemen, dihitung bertambah selagi gambar berjalan.", facts: () => M.VOLUME.slice(0, 5).map(([n, p]) => [n, `${p}%`]) },
  destinations: { text: "Tujuan setiap rantai: RE, kembali ke RE, mitokondria, nukleus, peroksisom.", facts: () => M.SIGNALS.map(s => [s.to, s.where]) },
  chains: { text: "Lima protein dengan sinyalnya berwarna merah: di ujung-N, di ujung-C, atau di dalam rantai.", facts: s => { const g = M.SIGNALS[M.sigAt(s.c)]; return [['signal', g.seq], ['to', g.to], ['what', g.what]]; } },
  envelope: { text: "Dua membran, yang luar bersambung dengan RE, menyatu di sekeliling setiap pori.", facts: () => [["pori per nukleus", M.NPC.pores]] },
  npc: { text: "Cincin dan jari-jari nukleoporin mengelilingi saluran tengah yang dilapisi pengulangan FG yang tidak teratur.", facts: () => [['mass', M.NPC.mass], ["jenis nukleoporin", `≈ ${M.NPC.nups}`], ['symmetry', `${M.NPC.fold}-fold`]] },
  importin: { text: "Importin (biru) membawa muatan ber-NLS (merah) melewati pori dan melepaskannya di dalam nukleus.", facts: s => [['step', M.poreStep(s.c)]] },
  ran: { text: "Ran-GTP di dalam nukleus menarik importin dari muatannya; hidrolisis GTP di sitosol membebaskan importin kembali.", facts: () => [["GEF (membentuk Ran-GTP)", "pada kromatin, di dalam nukleus"], ["GAP (membentuk Ran-GDP)", "di sitosol"]] },
  erMembrane: { text: "Membran RE, bersambung dengan membran luar inti.", facts: () => [['lumen', "oksidatif, kaya chaperon"]] },
  translocon: { text: "Sec61: saluran menembus membran, tersumbat saat menganggur, dengan gerbang samping yang membiarkan heliks masuk ke lapisan ganda.", facts: () => [['helices', `${M.SEC61.helices}`]] },
  ribosome: { text: "Ribosom 80S yang menerjemahkan mRNA; ribosom itu bertaut pada translokon sehingga rantai keluar langsung ke dalam pori.", facts: () => [['subunits', "60S + 40S"]] },
  srp: { text: "SRP mengikat sinyal begitu muncul, menghentikan sementara translasi, dan membawa ribosom ke reseptornya.", facts: s => [['step', M.erStep(s.c)]] },
  chainER: { text: "Rantai yang tumbuh menembus translokon; peptidase sinyal melepas sinyal (merah) di dalam lumen.", facts: s => [['step', M.erStep(s.c)]] },
  mitoMembranes: { text: "Membran luar, ruang antarmembran, dan membran dalam, positif di luar dan negatif di dalam matriks.", facts: () => [['voltage', `≈ ${M.DPSI} mV`]] },
  tomtim: { text: "TOM (membran luar) dan TIM23 (membran dalam), sejajar di tempat kontak.", facts: () => [['TOM', "Translokase Membran Luar"], ['TIM', "Translokase Membran Dalam"]] },
  precursor: { text: "Prekursor tidak terlipat yang dipimpin presekuensnya (merah); di dalam matriks presekuens dipotong dan protein melipat.", facts: s => [['step', M.mitoStep(s.c)]] },
};
