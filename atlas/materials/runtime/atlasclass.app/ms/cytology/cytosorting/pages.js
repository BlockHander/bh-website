// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Bab 3", title: "Pengisihan protein", sub: "jujukan isyarat, liang nukleus dan RE",
    body: `
      <p class="lede">Sel manusia menghasilkan kira-kira sepuluh ribu jenis protein, hampir semuanya pada ribosom dalam sitosol. Setiap satu mesti sampai ke petak yang betul, dan setiap satu membawa alamatnya sendiri.</p>
      <p>Alamat itu ialah <b>jujukan isyarat</b>: bahagian pendek asid amino yang dikenali oleh sebuah reseptor. Günter Blobel menemuinya bagi protein yang memasuki RE dan memenangi Hadiah Nobel 1999 untuknya.</p>
      <p>Bab ini memetakan petak-petak itu, membaca isyaratnya, dan mengikuti tiga jenis kemasukan: melalui liang nukleus, ke dalam RE semasa protein sedang dibuat, dan ke dalam mitokondria selepas protein dibuat.</p>`,
    cam: { target: [ST.comp, 0, 0], az: -10, el: 8, dist: 29 }, lit: 'cellComp', look: {}, scene: 'comp',
    fig: "Petak sel",
  },
  {
    kicker: '3.1', title: "Petak", sub: "sel yang berbilik-bilik",
    body: `
      <p class="lede">Sel eukariot dibahagikan oleh membran kepada petak, masing-masing dengan set proteinnya sendiri dan kimianya sendiri: lisosom berasid, RE mengoksida, sitosol menurunkan.</p>
      <p>Dalam sel hati (hepatosit) kira-kira ${big(M.CELL_VOL)} µm³:</p>
      <table class="data">
        <tr><th>petak</th><th>% isi padu</th></tr>
        ${M.VOLUME.map(([n, p]) => `<tr><td>${n}</td><td>${p}</td></tr>`).join('')}
      </table>
      <p>Ia mengandungi kira-kira ${M.COUNTS.map(([n, k]) => `${big(k)} ${n}`).join(', ')}. Dengan ${M.VOLUME[1][1]}% isi padu dikongsi oleh ${big(M.COUNTS[0][1])} mitokondria, setiap satu kira-kira ${f(M.MITO_VOL, 2)} µm³.</p>
      <p>Protein berpindah antara petak dengan tiga cara:</p>
      <table class="data">
        <tr><th>cara</th><th>antara</th><th>bagaimana</th></tr>
        ${M.ROUTES.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>RE, Golgi, endosom dan lisosom membentuk satu <b>sistem endomembran</b> yang dihubungkan oleh vesikel (bab 4). Mitokondria, plastid dan peroksisom berasingan: protein mereka datang terus daripada sitosol.</p>`,
    cam: { target: [ST.comp, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'volumes', look: {}, scene: 'comp',
    fig: "Isi padu mengikut petak",
  },
  {
    kicker: '3.2', title: "Jujukan isyarat", sub: "alamat yang ditulis dengan asid amino",
    body: `
      <p class="lede">Isyarat dibaca mengikut sifatnya, bukan huruf tepatnya: banyak isyarat RE yang berbeza berfungsi, asalkan ada satu rentetan residu hidrofobik. Pindahkan isyarat ke protein lain dan protein itu pergi ke tempat yang ditentukan isyarat.</p>
      <table class="data">
        <tr><th>ke</th><th>di mana dalam rantai</th><th>contoh</th><th>apakah itu</th></tr>
        ${M.SIGNALS.map(s => `<tr><td>${s.to}</td><td>${s.where}</td><td><code>${s.seq}</code></td><td>${s.what}</td></tr>`).join('')}
      </table>
      <p>Contohnya, dalam kod satu huruf: jujukan isyarat RE; KDEL (Lys-Asp-Glu-Leu); prajujukan subunit IV sitokrom <i>c</i> oksidase yis, dengan ${M.POS(M.SIGNALS[2].seq)} residu positif dan ${M.NEG(M.SIGNALS[2].seq)} residu negatif; isyarat penyetempatan nukleus (NLS) antigen T besar virus SV40; dan SKL peroksisom.</p>
      <p>Sesetengah isyarat dipotong selepas digunakan (isyarat RE, prajujukan mitokondria); yang lain kekal, kerana ia mesti terus berfungsi (NLS: nukleus terbentuk semula selepas setiap mitosis dan proteinnya mesti diimport semula). Protein tanpa isyarat kekal dalam sitosol.</p>
      <p>Kesilapan membawa akibat. Dalam hiperoksaluria primer jenis 1, mutasi memberikan enzim hati AGT isyarat mitokondria di atas isyarat peroksisomnya; ia pergi ke mitokondria, tempat ia tidak dapat berfungsi.</p>`,
    cam: { target: [ST.signals, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'chains', look: {}, scene: 'signals',
    fig: "Lima isyarat, lima destinasi",
  },
  {
    kicker: '3.3', title: "Liang nukleus", sub: "pengangkutan berpintu dan kitar Ran",
    body: `
      <p class="lede">Sampul nukleus ialah dua membran, ditebuk oleh ${M.NPC.pores} <b>kompleks liang nukleus</b> dalam sel mamalia biasa. Setiap liang (${M.NPC.mass} dalam vertebrat) dibina daripada kira-kira ${M.NPC.nups} jenis nukleoporin dalam gelang ${M.NPC.fold} kali ganda.</p>
      <p>Molekul kecil meresap melaluinya dengan bebas. Melebihi kira-kira ${M.NPC.free} kDa, resapan melalui jejaring nukleoporin ulang FG yang tidak teratur pada liang menjadi sangat perlahan, dan protein memerlukan pengiring: <b>reseptor import nukleus</b> (importin) yang mengikat NLS kargo dan menyelinap melalui jejaring itu.</p>
      <p>Yang menjadikan import sehala ialah GTPase kecil, <b>Ran</b>. Faktor pertukarannya terletak pada kromatin, jadi Ran dalam nukleus kebanyakannya Ran-GTP; protein pengaktif GTPase-nya berada dalam sitosol, jadi Ran di situ ialah Ran-GDP. Dalam rajah:</p>
      <table class="data">
        <tr><th>langkah</th><th></th></tr>
        <tr><td>1</td><td>importin mengikat kargo dalam sitosol</td></tr>
        <tr><td>2</td><td>pasangan itu merentasi liang</td></tr>
        <tr><td>3</td><td>Ran-GTP mengikat importin dalam nukleus, dan kargo dilepaskan</td></tr>
        <tr><td>4</td><td>importin–Ran-GTP kembali ke sitosol</td></tr>
        <tr><td>5</td><td>GTP dihidrolisis; Ran-GDP melepaskan importin, sedia untuk kargo seterusnya</td></tr>
      </table>
      <p>Eksport menjalankan kitar yang sama ke arah bertentangan: eksportin mengikat kargonya hanya bersama Ran-GTP, dalam nukleus, dan melepaskannya apabila GTP dihidrolisis dalam sitosol. Dalam kedua-dua arah, tenaganya ialah GTP, dan arahnya datang daripada kedudukan Ran-GTP.</p>
      <p>Lalu lintasnya padat. Sel manusia yang menyalin ${f(M.HIST.genome / 1e9)} × 10<sup>9</sup> pasangan bes memerlukan kira-kira ${f(M.HISTONES / 1e8)} × 10<sup>8</sup> histon baharu (${M.HIST.perNuc} bagi setiap ${M.HIST.bp} bp), semuanya diimport dalam fasa S selama ${M.HIST.sHours} jam: dengan 3,500 liang, kira-kira ${big(M.histPerPoreMin(3500))} histon bagi setiap liang setiap minit.</p>`,
    cam: { target: [ST.pore, 0, 0], az: -14, el: 10, dist: 26 }, lit: 'importin', look: {}, scene: 'pore',
    fig: "Import melalui liang nukleus",
  },
  {
    kicker: '3.4', title: "Ke dalam RE", sub: "import kotranslasi",
    body: `
      <p class="lede">Protein yang menuju ke RE, Golgi, lisosom, membran plasma atau luar sel semuanya bermula dengan cara yang sama: ia disulam ke dalam RE semasa masih dibuat.</p>
      <p>Apabila jujukan isyarat hujung-N keluar daripada ribosom, <b>zarah pengecam isyarat</b> (SRP) mengikatnya dan menjeda translasi. SRP membawa ribosom ke <b>reseptor SRP</b> pada membran RE, yang menyerahkannya kepada <b>translokon Sec61</b>, liang yang terdiri daripada ${M.SEC61.helices} heliks. SRP pergi, translasi disambung semula, dan rantai tumbuh terus melalui liang ke dalam lumen RE. <b>Peptidase isyarat</b> memotong isyarat itu.</p>
      <p>Ribosom yang melakukan ini menjadikan RE “kasar” kelihatan kasar. Ribosom tidak ditetapkan terlebih dahulu: ribosom yang sama membuat protein sitosol dan protein RE, bergantung pada sama ada protein yang sedang dibuatnya mempunyai isyarat.</p>
      <p>Protein membran dibuat dalam mesin yang sama. Bahagian hidrofobik kedua, jujukan <b>henti-pemindahan</b>, menghentikan penyulaman; translokon terbuka ke sisi dan membenarkan bahagian itu masuk ke dalam dwilapisan, tempat ia kekal sebagai heliks merentas membran. Jujukan <b>sauh-isyarat</b> dalaman memulakan penyulaman dalam mana-mana orientasi. Isyarat mula dan henti yang berselang-seli menganyam protein berbilang lintasan ke sana ke mari, jadi topologinya tertulis dalam jujukannya.</p>
      <p>Dalam lumen, protein baharu dilipat oleh chaperon (BiP), mendapat ikatan disulfida daripada protein disulfida isomerase, dan kebanyakannya mendapat oligosakarida terpaut-N daripada 14 gula pada asparagina dalam jujukan Asn-X-Ser/Thr. Yang salah lipat dihantar kembali ke sitosol dan dimusnahkan dalam proteasom; jika ia bertimbun, <b>gerak balas protein tidak berlipat</b> memperlahankan translasi dan menghasilkan lebih banyak chaperon.</p>`,
    cam: { target: [ST.srp, 0, 0], az: -10, el: 8, dist: 26 }, lit: 'chainER', look: {}, scene: 'srp',
    fig: "Protein menyulam ke dalam RE",
  },
  {
    kicker: '3.5', title: "Mitokondria dan peroksisom", sub: "import selepas translasi",
    body: `
      <p class="lede">Mitokondria menyimpan genom kecilnya sendiri, ${big(M.MITO.mtDNA)} pasangan bes pada manusia dengan ${M.MITO.genes} gen, tetapi ia hanya mengekod ${M.MITO.mtProteins} protein. Kira-kira ${big(M.MITO.proteome)} yang lain dibuat dalam sitosol dan diimport: ${f(M.IMPORTED * 100, 0)}% daripada proteom mitokondria.</p>
      <p>Ia diimport selepas translasi, dalam keadaan tidak berlipat. Chaperon sitosol menghalang prekursor daripada berlipat; <b>prajujukan</b> hujung-N-nya, heliks amfipatik dengan cas positif pada satu muka, dikenali oleh kompleks <b>TOM</b> dalam membran luar. Rantai menyulam melalui TOM, kemudian melalui <b>TIM23</b> dalam membran dalam, tempat dua sumber tenaga menariknya masuk:</p>
      <table class="data">
        <tr><th>sumber</th><th>fungsinya</th></tr>
        <tr><td>keupayaan membran (≈ ${M.DPSI} mV, matriks negatif)</td><td>menarik prajujukan positif merentasi membran dalam</td></tr>
        <tr><td>ATP, digunakan oleh Hsp70 matriks</td><td>menarik baki rantai masuk selangkah demi selangkah</td></tr>
      </table>
      <p>Dalam matriks, peptidase pemprosesan memotong prajujukan dan protein berlipat. Laluan lain, melalui kompleks TOM yang sama, meletakkan protein dalam membran luar (jentera penyisipan tong-β), ruang antara membran atau membran dalam.</p>
      <p><b>Peroksisom</b> mengimport proteinnya dalam keadaan sudah berlipat, malah sebagai oligomer, melalui liang yang dibentuk oleh reseptornya PEX5 sendiri. Isyaratnya ialah SKL hujung-C (PTS1) atau PTS2 hujung-N. Dalam sindrom Zellweger, satu peroksin tiada, peroksisom menjadi cengkerang kosong, dan asid lemak rantai sangat panjang terkumpul.</p>`,
    cam: { target: [ST.mito, 0, 0], az: -12, el: 8, dist: 26 }, lit: 'precursor', look: {}, scene: 'mito',
    fig: "Melalui dua membran ke dalam matriks",
  },
];

export const PLATES = {
  cellComp: { text: "Sel yang dibelah: nukleus, RE kasar di sekelilingnya, tindanan Golgi, mitokondria, serta peroksisom, lisosom dan endosom yang kecil.", facts: () => M.COUNTS.map(([n, k]) => [n, big(k)]) },
  volumes: { text: "Bahagian isi padu hepatosit dalam setiap petak, dikira semasa rajah berjalan.", facts: () => M.VOLUME.slice(0, 5).map(([n, p]) => [n, `${p}%`]) },
  destinations: { text: "Ke mana setiap rantai menuju: RE, kembali ke RE, mitokondrion, nukleus, peroksisom.", facts: () => M.SIGNALS.map(s => [s.to, s.where]) },
  chains: { text: "Lima protein dengan isyaratnya berwarna merah: pada hujung-N, pada hujung-C, atau di dalam rantai.", facts: s => { const g = M.SIGNALS[M.sigAt(s.c)]; return [['signal', g.seq], ['to', g.to], ['what', g.what]]; } },
  envelope: { text: "Dua membran, yang luar bersambung dengan RE, bercantum di sekeliling setiap liang.", facts: () => [["liang bagi setiap nukleus", M.NPC.pores]] },
  npc: { text: "Gelang dan jejari nukleoporin di sekeliling saluran tengah yang dilapik ulang FG yang tidak teratur.", facts: () => [['mass', M.NPC.mass], ["jenis nukleoporin", `≈ ${M.NPC.nups}`], ['symmetry', `${M.NPC.fold}-fold`]] },
  importin: { text: "Importin (biru) membawa kargo dengan NLS (merah) melalui liang dan melepaskannya dalam nukleus.", facts: s => [['step', M.poreStep(s.c)]] },
  ran: { text: "Ran-GTP dalam nukleus menarik importin daripada kargonya; hidrolisis GTP dalam sitosol membebaskan importin semula.", facts: () => [["GEF (menghasilkan Ran-GTP)", "pada kromatin, dalam nukleus"], ["GAP (menghasilkan Ran-GDP)", "dalam sitosol"]] },
  erMembrane: { text: "Membran RE, bersambung dengan membran nukleus luar.", facts: () => [['lumen', "mengoksida, kaya dengan chaperon"]] },
  translocon: { text: "Sec61: saluran merentasi membran, tersumbat ketika tidak digunakan, dengan pintu sisi yang membenarkan heliks masuk ke dalam dwilapisan.", facts: () => [['helices', `${M.SEC61.helices}`]] },
  ribosome: { text: "Ribosom 80S yang menterjemah mRNA; ia berlabuh pada translokon supaya rantai keluar terus ke dalam liang.", facts: () => [['subunits', "60S + 40S"]] },
  srp: { text: "SRP mengikat isyarat semasa ia muncul, menjeda translasi, dan membawa ribosom ke reseptornya.", facts: s => [['step', M.erStep(s.c)]] },
  chainER: { text: "Rantai yang tumbuh menyulam melalui translokon; peptidase isyarat membuang isyarat (merah) dalam lumen.", facts: s => [['step', M.erStep(s.c)]] },
  mitoMembranes: { text: "Membran luar, ruang antara membran, dan membran dalam, positif di luar dan negatif dalam matriks.", facts: () => [['voltage', `≈ ${M.DPSI} mV`]] },
  tomtim: { text: "TOM (membran luar) dan TIM23 (membran dalam), selari pada tapak sentuhan.", facts: () => [['TOM', "Translokase Membran Luar"], ['TIM', "Translokase Membran Dalam"]] },
  precursor: { text: "Prekursor tidak berlipat yang dipandu oleh prajujukannya (merah); dalam matriks prajujukan dipotong dan protein berlipat.", facts: s => [['step', M.mitoStep(s.c)]] },
};
