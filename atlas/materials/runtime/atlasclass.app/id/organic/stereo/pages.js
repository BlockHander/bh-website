// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const a1 = M.observed(1), a50 = M.observed(0.5);

export const PAGES = [
  {
    kicker: "Bab 4", title: "Stereokimia", sub: "molekul dan bayangan cerminnya",
    body: `
      <p class="lede">Kedua tanganmu adalah bayangan cermin, dan tak ada putaran yang membuat tangan kiri pas dengan sarung tangan kanan. Banyak molekul seperti itu: atom yang sama, ikatan yang sama, namun tetap dua senyawa yang berbeda.</p>
      <p>Gambar memperlihatkan bromoklorofluorometana, CHFClBr, dan pantulannya. Yang kanan berputar terus-menerus; pada sudut mana pun ia tidak cocok dengan yang kiri.</p>
      <p>Pasangan seperti itu berbau dan berasa berbeda, dan bekerja berbeda sebagai obat, karena enzim dan reseptor yang mereka temui sendiri bersifat kiral. Bab ini membahas kiralitas dan stereosenter, penamaannya sebagai R atau S, keaktifan optik, molekul dengan dua stereosenter (diastereomer dan senyawa meso), dan isomer cis–trans pada alkena.</p>`,
    cam: { target: [ST.mirror, 0, 0], az: 0, el: 10, dist: 30 }, lit: 'right', look: {}, scene: 'mirror',
    fig: "CHFClBr dan bayangan cerminnya",
  },
  {
    kicker: '4.1', title: "Kiralitas", sub: "bayangan cermin yang tidak dapat ditumpangkan",
    body: `
      <p class="lede">Molekul bersifat <b>kiral</b> jika tidak dapat ditumpangkan pada bayangan cermin-nya. Kedua bentuk cermin itu adalah <b>enantiomer</b>.</p>
      <p>Penyebab yang lazim adalah <b>stereosenter</b> (pusat kiral): karbon sp³ yang terikat pada empat gugus berbeda. Karbon CHFClBr memiliki H, F, Cl, dan Br. Tukar dua gugus mana pun dan kamu mendapatkan enantiomernya.</p>
      <p>Molekul dengan <b>bidang cermin</b> (bidang yang memotongnya menjadi dua bagian yang saling berupa pantulan) bersifat <b>akiral</b>, dapat ditumpangkan pada bayangannya. CH<sub>2</sub>ClBr memiliki dua H yang identik, sehingga bidang yang melalui C, Cl, dan Br adalah bidang cermin: satu senyawa, tanpa enantiomer.</p>
      <p>Enantiomer memiliki titik didih, titik leleh, massa jenis, dan kelarutan yang identik dalam pelarut biasa. Mereka hanya berbeda dalam cara berinteraksi dengan hal kiral lainnya: cahaya terpolarisasi bidang (4.3), dan molekul kiral seperti enzim. (R)-Karvon berbau daun mint, (S)-karvon berbau jintan.</p>
      <p><b>Mencari stereosenter.</b> Cari karbon sp³ dengan empat gugus berbeda. CH<sub>2</sub>, CH<sub>3</sub>, dan karbon sp² tidak pernah menjadi stereosenter. Bandingkan gugus secara utuh, bukan hanya atom pertama: pada 2-butanol, C2 membawa H, OH, CH<sub>3</sub>, dan CH<sub>2</sub>CH<sub>3</sub>, empat gugus berbeda.</p>`,
    cam: { target: [ST.mirror, 0, 0], az: 0, el: 10, dist: 28 }, lit: 'plane', look: {}, scene: 'mirror',
    fig: "Enantiomer CHFClBr",
  },
  {
    kicker: '4.2', title: "Menamai stereosenter: R dan S", sub: "aturan Cahn–Ingold–Prelog",
    body: `
      <p class="lede">Setiap stereosenter diberi label <b>R</b> atau <b>S</b> menurut aturan Cahn–Ingold–Prelog (CIP).</p>
      <ol>
        <li><b>Urutkan keempat gugus</b> menurut nomor atom dari atom yang terikat pada stereosenter: makin tinggi, prioritas makin tinggi. Untuk 2-butanol: O (${M.Z.O}) pertama, H (${M.Z.H}) terakhir.</li>
        <li><b>Putuskan seri</b> satu atom lebih jauh. Karbon pertama etil membawa (C, H, H), metil (H, H, H): pada titik perbedaan pertama C mengalahkan H, sehingga etil berperingkat di atas metil.</li>
        <li><b>Ikatan rangkap dua dihitung dua kali</b>: C=O diperlakukan sebagai C yang terikat pada dua O.</li>
        <li><b>Putar molekul</b> sehingga prioritas terendah (4) menghadap menjauhimu, lalu telusuri 1 → 2 → 3. Searah jarum jam adalah <b>R</b> (<i>rectus</i>, kanan); berlawanan arah jarum jam adalah <b>S</b> (<i>sinister</i>, kiri).</li>
      </ol>
      <p>Pada gambar H (biru) menunjuk masuk ke halaman. OH → etil → metil berjalan berlawanan arah jarum jam: <b>(${M.CIP.label})-2-butanol</b>.</p>
      <p><b>Jalan pintas.</b> Jika prioritas terendah justru menghadap ke arahmu, telusuri seperti biasa lalu balik jawabannya. Pada gambar baji-dan-garis putus, menukar dua gugus mana pun mengubah R menjadi S dan sebaliknya.</p>
      <p>R dan S berasal dari aturan penamaan; keduanya tidak menyatakan apa pun tentang ke arah mana senyawa memutar cahaya. (S)-2-Butanol adalah (+); senyawa S lainnya adalah (−).</p>`,
    cam: { target: [ST.cip, 0, 0], az: 0, el: 0, dist: 26 }, lit: 'sweep', look: {}, scene: 'cip',
    fig: "Menentukan (S)-2-butanol",
  },
  {
    kicker: '4.3', title: "Keaktifan optik", sub: "memutar bidang cahaya",
    body: `
      <p class="lede">Senyawa kiral memutar bidang cahaya terpolarisasi bidang. Enantiomer memutarnya dengan besar yang sama ke arah berlawanan: searah jarum jam adalah (+), dekstrorotatori; berlawanan arah jarum jam (−), levorotatori.</p>
      <p><b>Polarimeter</b> mengukur rotasi teramati α. Nilainya bergantung pada seberapa banyak sampel yang dilewati cahaya, sehingga dilaporkan sebagai <b>rotasi spesifik</b>:</p>
      <div class="eq">${tex(String.raw`[\alpha] = \frac{\alpha}{l\,c} \qquad (l \text{ in dm},\ c \text{ in g/mL})`)}</div>
      <p>(S)-2-Butanol memiliki [α] sekitar +${M.ROT.spec}° murni. Dalam tabung ${M.ROT.l} dm berisi cairan murni (massa jenis ${M.ROT.d} g/mL): α = ${M.ROT.spec} × ${M.ROT.l} × ${M.ROT.d} = +${a1.toFixed(1)}°. Gambar menggambar putarannya empat kali lebih besar agar terlihat.</p>
      <p>Campuran enantiomer 50:50, <b>campuran rasemat</b>, sama sekali tidak memutar cahaya. Campuran dengan salah satu lebih banyak memiliki <b>kelebihan enantiomer</b>:</p>
      <div class="eq">${tex(String.raw`ee = \frac{\alpha_\text{observed}}{\alpha_\text{pure}} \times 100\% = \%\,\text{major} - \%\,\text{minor}`)}</div>
      <p>75% S dan 25% R adalah 50% ee, dan memutar cahaya setengahnya: +${a50.toFixed(1)}° pada tabung yang sama.</p>`,
    cam: { target: [ST.polar, 0, 0], az: 24, el: 16, dist: 26 }, lit: 'light', look: {}, scene: 'polar',
    fig: "Sebuah polarimeter",
  },
  {
    kicker: '4.4', title: "Diastereomer dan senyawa meso", sub: "dua stereosenter",
    body: `
      <p class="lede">Molekul dengan <i>n</i> stereosenter memiliki paling banyak 2<sup><i>n</i></sup> stereoisomer. Asam tartrat memiliki dua, jadi paling banyak ${M.maxStereo(2)}: RR, SS, RS, dan SR.</p>
      <ul>
        <li><b>(R,R) dan (S,S)</b> adalah bayangan cermin: enantiomer. Asam tartrat alami, dari anggur, adalah (R,R).</li>
        <li><b>(R,S) dan (S,R)</b> ternyata senyawa yang sama. Kedua bagiannya adalah bayangan cermin satu sama lain, sehingga seluruh molekul memiliki bidang cermin internal (merah): ia akiral meskipun memiliki stereosenter. Itulah <b>senyawa meso</b>. Asam tartrat memiliki tiga stereoisomer, bukan empat.</li>
        <li>(R,R) dan meso adalah stereoisomer yang bukan bayangan cermin: <b>diastereomer</b>.</li>
      </ul>
      <p>Diastereomer, tidak seperti enantiomer, memiliki sifat fisik yang berbeda: titik leleh, kelarutan, spektrum NMR. Mereka dapat dipisahkan dengan cara biasa. Begitulah campuran rasemat <b>dipisahkan</b> (resolusi): reaksikan dengan satu enantiomer dari senyawa kiral untuk membuat dua diastereomer, pisahkan, lalu lepaskan kembali pasangan kiralnya.</p>
      <p><b>Ujiannya.</b> Bandingkan label dua stereoisomer: setiap pusat terbalik (RR vs SS), enantiomer; sebagian tetapi tidak semua terbalik (RR vs RS), diastereomer.</p>`,
    cam: { target: [ST.tart, 0, 0], az: 0, el: 10, dist: 32 }, lit: 'mesoplane', look: {}, scene: 'tart',
    fig: "Tiga asam tartrat",
  },
  {
    kicker: '4.5', title: "Stereoisomer alkena: cis, trans, E, dan Z", sub: "tidak ada putaran pada ikatan rangkap dua",
    body: `
      <p class="lede">Ikatan π tidak dapat terpuntir tanpa putus (1.2), sehingga gugus pada C=C terkunci pada satu sisi atau sisi lainnya.</p>
      <p>2-Butena ada sebagai dua senyawa. <b>cis</b>: metil pada sisi yang sama (td ${M.BUTENE[0].bp} °C). <b>trans</b>: sisi berlawanan (td ${M.BUTENE[1].bp} °C). Keduanya diastereomer: stereoisomer, bukan bayangan cermin.</p>
      <p>Alkena memiliki isomer cis–trans hanya jika setiap karbon pada ikatan rangkap dua membawa dua gugus berbeda. Propena (CH<sub>3</sub>CH=CH<sub>2</sub>) tidak memilikinya: satu karbon memiliki dua H.</p>
      <p>Untuk alkena dengan tiga atau empat gugus berbeda, cis dan trans menjadi ambigu. Sistem <b>E/Z</b> menggunakan prioritas CIP: urutkan kedua gugus pada setiap karbon. Jika dua gugus berprioritas lebih tinggi berada pada sisi yang sama, <b>Z</b> (<i>zusammen</i>, bersama); sisi berlawanan, <b>E</b> (<i>entgegen</i>, berlawanan). cis-2-Butena adalah (Z)-2-butena.</p>
      <p>Cincin juga membawa cis–trans: cis-1,2-dimetilsikloheksana memiliki kedua metil pada sisi cincin yang sama (3.5).</p>`,
    cam: { target: [ST.ez, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'cisbutene', look: {}, scene: 'ez',
    fig: "cis- dan trans-2-butena",
  },
];

export const PLATES = {
  left: { text: "Bromoklorofluorometana. Karbon (merah) membawa empat atom berbeda: sebuah stereosenter.", facts: () => [['groups', "H, F, Cl, Br"], ['label', 'R']] },
  right: { text: "Bayangan cerminnya, berputar. Ke arah mana pun ia menghadap, setidaknya dua atomnya berada di tempat yang pada yang kiri ditempati atom berbeda.", facts: s => [['turned', `${((M.mirrorTurn(M.tOf(s, 'mirror')) * 180 / Math.PI) % 360).toFixed(0)}°`], ['label', 'S']] },
  plane: { text: "Cermin. Setiap atom di kanan adalah pantulan dari atom di kiri.", facts: () => [] },
  butanol: { text: "(S)-2-Butanol, diputar sehingga C–H (biru) menunjuk lurus menjauhimu.", facts: () => M.CIP.names.map((n, k) => [`priority ${k + 1}`, n]) },
  sweep: { text: "Panah menelusuri prioritas 1 → 2 → 3. Berlawanan arah jarum jam, dengan 4 menjauh: S.", facts: () => [['direction', 'counterclockwise'], ['label', M.CIP.label]] },
  away: { text: "Gugus berprioritas terendah, H, menunjuk menjauhi pengamat, seperti yang diminta aturan.", facts: () => [["nomor atom", `${M.Z.H}`]] },
  tube: { text: "Tabung 1 dm berisi cairan. Cahaya masuk terpolarisasi pada satu bidang.", facts: () => [['l', `${M.ROT.l} dm`], ["c (murni)", `${M.ROT.d} g/mL`]] },
  mols: { text: "Molekul-molekul sampel: S (pusat abu-abu) dan R (pusat biru) dalam perbandingan sampel ini.", facts: s => { const x = M.sampleNow(M.tOf(s, 'polar')); return [['sample', x.name], ['ee', `${Math.abs(100 * x.ee).toFixed(0)}%`]]; } },
  light: { text: "Bidang polarisasi, berputar saat cahaya melewati sampel kiral (digambar 4× agar terlihat).", facts: s => { const x = M.sampleNow(M.tOf(s, 'polar')), a = M.observed(x.ee); return [["α teramati", `${a < -0.01 ? '−' : '+'}${Math.abs(a).toFixed(1)}°`]]; } },
  rrtart: { text: "Asam (2R,3R)-tartrat: kiral. Bentuk alami.", facts: () => [['stereocenters', "2 (merah)"], ['labels', "R, R"]] },
  sstart: { text: "Asam (2S,3S)-tartrat: enantiomer dari (R,R).", facts: () => [['labels', "S, S"]] },
  mesotart: { text: "Asam meso-tartrat, digambar eklips agar bidang cerminnya terlihat. Dua stereosenter, tetapi akiral.", facts: () => [['labels', "R, S"], ["aktif optik", 'no']] },
  mesoplane: { text: "Bidang cermin internal: bagian atas terpantul ke bagian bawah.", facts: () => [] },
  cisbutene: { text: "cis-2-Butena, (Z): kedua metil (merah) pada sisi yang sama dari ikatan rangkap dua.", facts: () => [['bp', `${M.BUTENE[0].bp} °C`]] },
  transbutene: { text: "trans-2-Butena, (E): metil pada sisi yang berlawanan.", facts: () => [['bp', `${M.BUTENE[1].bp} °C`]] },
};
