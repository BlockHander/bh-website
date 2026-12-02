// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const a1 = M.observed(1), a50 = M.observed(0.5);

export const PAGES = [
  {
    kicker: "Bab 4", title: "Stereokimia", sub: "molekul dan imej cerminnya",
    body: `
      <p class="lede">Tangan anda ialah imej cermin, dan tiada putaran yang akan menjadikan tangan kiri muat pada sarung tangan kanan. Banyak molekul sama sahaja: atom sama, ikatan sama, namun dua sebatian berbeza.</p>
      <p>Rajah menunjukkan bromoklorofluorometana, CHFClBr, dan pantulannya. Yang kanan berputar berterusan; pada sudut mana pun ia tidak sepadan dengan yang kiri.</p>
      <p>Pasangan sedemikian berbau dan berasa berbeza, dan bertindak secara berbeza sebagai ubat, kerana enzim dan reseptor yang ditemuinya sendiri bersifat kiral. Bab ini merangkumi kiraliti dan pusat stereo, penamaannya sebagai R atau S, keaktifan optik, molekul dengan dua pusat stereo (diastereomer dan sebatian meso), dan isomer cis–trans alkena.</p>`,
    cam: { target: [ST.mirror, 0, 0], az: 0, el: 10, dist: 30 }, lit: 'right', look: {}, scene: 'mirror',
    fig: "CHFClBr dan imej cerminnya",
  },
  {
    kicker: '4.1', title: "Kiraliti", sub: "imej cermin yang tidak boleh ditindihkan",
    body: `
      <p class="lede">Molekul bersifat <b>kiral</b> jika ia tidak boleh ditindihkan pada imej cerminnya. Dua bentuk cermin itu ialah <b>enantiomer</b>.</p>
      <p>Puncanya yang biasa ialah <b>pusat stereo</b> (pusat kiral): karbon sp³ yang terikat kepada empat kumpulan yang berbeza. Karbon CHFClBr mempunyai H, F, Cl dan Br. Tukar mana-mana dua kumpulan dan anda mendapat enantiomernya.</p>
      <p>Molekul dengan <b>satah cermin</b> (satah yang memotongnya kepada dua bahagian yang saling berpantulan) bersifat <b>akiral</b>, boleh ditindihkan pada imejnya. CH<sub>2</sub>ClBr mempunyai dua H yang serupa, jadi satah melalui C, Cl dan Br ialah satah cermin: satu sebatian, tiada enantiomer.</p>
      <p>Enantiomer mempunyai takat didih, takat lebur, ketumpatan dan keterlarutan yang serupa dalam pelarut biasa. Ia hanya berbeza dalam cara berinteraksi dengan benda kiral lain: cahaya terkutub satah (4.3), dan molekul kiral seperti enzim. (R)-Karvon berbau pudina, (S)-karvon berbau jintan manis.</p>
      <p><b>Mencari pusat stereo.</b> Cari karbon sp³ dengan empat kumpulan yang berbeza. CH<sub>2</sub>, CH<sub>3</sub> dan karbon sp² tidak pernah menjadi pusat stereo. Bandingkan kumpulan keseluruhan, bukan hanya atom pertama: dalam butan-2-ol, C2 membawa H, OH, CH<sub>3</sub> dan CH<sub>2</sub>CH<sub>3</sub>, empat kumpulan yang berbeza.</p>`,
    cam: { target: [ST.mirror, 0, 0], az: 0, el: 10, dist: 28 }, lit: 'plane', look: {}, scene: 'mirror',
    fig: "Enantiomer CHFClBr",
  },
  {
    kicker: '4.2', title: "Menamakan pusat stereo: R dan S", sub: "petua Cahn–Ingold–Prelog",
    body: `
      <p class="lede">Setiap pusat stereo dilabel <b>R</b> atau <b>S</b> mengikut petua Cahn–Ingold–Prelog (CIP).</p>
      <ol>
        <li><b>Susun keempat-empat kumpulan</b> mengikut nombor atom bagi atom yang melekat pada pusat stereo: lebih tinggi bermakna keutamaan lebih tinggi. Bagi butan-2-ol: O (${M.Z.O}) pertama, H (${M.Z.H}) terakhir.</li>
        <li><b>Putuskan seri</b> dengan melihat satu atom lebih jauh. Karbon pertama etil membawa (C, H, H), metil (H, H, H): pada titik perbezaan pertama C mengalahkan H, jadi etil berada di atas metil.</li>
        <li><b>Ikatan ganda dua dikira dua kali</b>: C=O dianggap sebagai C terikat kepada dua O.</li>
        <li><b>Putar molekul</b> supaya keutamaan paling rendah (4) menghala menjauhi anda, dan jejaki 1 → 2 → 3. Ikut arah jam ialah <b>R</b> (<i>rectus</i>, kanan); lawan arah jam ialah <b>S</b> (<i>sinister</i>, kiri).</li>
      </ol>
      <p>Dalam rajah H (biru) menghala ke dalam halaman. OH → etil → metil berjalan lawan arah jam: <b>(${M.CIP.label})-butan-2-ol</b>.</p>
      <p><b>Jalan pintas.</b> Jika keutamaan paling rendah menghala ke arah anda, jejaki seperti biasa dan terbalikkan jawapannya. Pada lukisan baji-dan-sengkang, menukar mana-mana dua kumpulan menukar R dan S.</p>
      <p>R dan S datang daripada petua penamaan; ia tidak menyatakan apa-apa tentang arah sesuatu sebatian memutar cahaya. (S)-Butan-2-ol ialah (+); sebatian S yang lain ialah (−).</p>`,
    cam: { target: [ST.cip, 0, 0], az: 0, el: 0, dist: 26 }, lit: 'sweep', look: {}, scene: 'cip',
    fig: "Menentukan (S)-butan-2-ol",
  },
  {
    kicker: '4.3', title: "Keaktifan optik", sub: "memutar satah cahaya",
    body: `
      <p class="lede">Sebatian kiral memutar satah cahaya terkutub satah. Enantiomer memutarnya dengan jumlah yang sama pada arah bertentangan: ikut arah jam ialah (+), dekstroputar; lawan arah jam (−), levoputar.</p>
      <p><b>Polarimeter</b> mengukur putaran terperhati α. Ia bergantung pada banyak mana sampel yang dilalui cahaya, jadi ia dilaporkan sebagai <b>putaran tentu</b>:</p>
      <div class="eq">${tex(String.raw`[\alpha] = \frac{\alpha}{l\,c} \qquad (l \text{ in dm},\ c \text{ in g/mL})`)}</div>
      <p>(S)-Butan-2-ol mempunyai [α] kira-kira +${M.ROT.spec}° tulen. Dalam tiub ${M.ROT.l} dm cecair tulen (ketumpatan ${M.ROT.d} g/mL): α = ${M.ROT.spec} × ${M.ROT.l} × ${M.ROT.d} = +${a1.toFixed(1)}°. Rajah melukis putaran itu empat kali lebih besar supaya dapat dilihat.</p>
      <p>Campuran enantiomer 50:50, <b>campuran rasemik</b>, tidak memutar cahaya langsung. Campuran dengan lebih banyak satu enantiomer mempunyai <b>lebihan enantiomer</b>:</p>
      <div class="eq">${tex(String.raw`ee = \frac{\alpha_\text{observed}}{\alpha_\text{pure}} \times 100\% = \%\,\text{major} - \%\,\text{minor}`)}</div>
      <p>75% S dan 25% R ialah 50% ee, dan memutar cahaya separuh sebanyak itu: +${a50.toFixed(1)}° dalam tiub yang sama.</p>`,
    cam: { target: [ST.polar, 0, 0], az: 24, el: 16, dist: 26 }, lit: 'light', look: {}, scene: 'polar',
    fig: "Polarimeter",
  },
  {
    kicker: '4.4', title: "Diastereomer dan sebatian meso", sub: "dua pusat stereo",
    body: `
      <p class="lede">Molekul dengan <i>n</i> pusat stereo mempunyai paling banyak 2<sup><i>n</i></sup> stereoisomer. Asid tartarik mempunyai dua, jadi paling banyak ${M.maxStereo(2)}: RR, SS, RS dan SR.</p>
      <ul>
        <li><b>(R,R) dan (S,S)</b> ialah imej cermin: enantiomer. Asid tartarik semula jadi, daripada anggur, ialah (R,R).</li>
        <li><b>(R,S) dan (S,R)</b> ternyata sebatian yang sama. Dua bahagiannya ialah imej cermin antara satu sama lain, jadi seluruh molekul mempunyai satah cermin dalaman (merah): ia akiral walaupun ia mempunyai pusat stereo. Itulah <b>sebatian meso</b>. Asid tartarik mempunyai tiga stereoisomer, bukan empat.</li>
        <li>(R,R) dan meso ialah stereoisomer yang bukan imej cermin: <b>diastereomer</b>.</li>
      </ul>
      <p>Diastereomer, tidak seperti enantiomer, mempunyai sifat fizik yang berbeza: takat lebur, keterlarutan, spektrum NMR. Ia boleh diasingkan dengan cara biasa. Beginilah campuran rasemik <b>diceraikan</b>: tindak balaskannya dengan satu enantiomer sebatian kiral untuk menghasilkan dua diastereomer, asingkannya, dan tanggalkan pasangan kiral itu semula.</p>
      <p><b>Ujiannya.</b> Bandingkan label dua stereoisomer: setiap pusat disongsangkan (RR lwn SS), enantiomer; sebahagian tetapi tidak semua disongsangkan (RR lwn RS), diastereomer.</p>`,
    cam: { target: [ST.tart, 0, 0], az: 0, el: 10, dist: 32 }, lit: 'mesoplane', look: {}, scene: 'tart',
    fig: "Tiga asid tartarik",
  },
  {
    kicker: '4.5', title: "Stereoisomer alkena: cis, trans, E dan Z", sub: "tiada putaran pada ikatan ganda dua",
    body: `
      <p class="lede">Ikatan π tidak boleh dipulas tanpa putus (1.2), jadi kumpulan pada C=C tetap pada satu sisi atau sisi yang lain.</p>
      <p>But-2-ena wujud sebagai dua sebatian. <b>cis</b>: metil pada sisi yang sama (t.d. ${M.BUTENE[0].bp} °C). <b>trans</b>: sisi bertentangan (t.d. ${M.BUTENE[1].bp} °C). Ia diastereomer: stereoisomer, bukan imej cermin.</p>
      <p>Alkena mempunyai isomer cis–trans hanya jika setiap karbon ikatan ganda dua membawa dua kumpulan yang berbeza. Propena (CH<sub>3</sub>CH=CH<sub>2</sub>) tidak mempunyainya: satu karbon mempunyai dua H.</p>
      <p>Bagi alkena dengan tiga atau empat kumpulan berbeza, cis dan trans tidak jelas. Sistem <b>E/Z</b> menggunakan keutamaan CIP sebagai gantinya: susun dua kumpulan pada setiap karbon. Jika dua kumpulan berkeutamaan lebih tinggi berada pada sisi yang sama, <b>Z</b> (<i>zusammen</i>, bersama); sisi bertentangan, <b>E</b> (<i>entgegen</i>, bertentangan). cis-But-2-ena ialah (Z)-but-2-ena.</p>
      <p>Gelang juga membawa cis–trans: cis-1,2-dimetilsikloheksana mempunyai kedua-dua metil pada muka gelang yang sama (3.5).</p>`,
    cam: { target: [ST.ez, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'cisbutene', look: {}, scene: 'ez',
    fig: "cis- dan trans-but-2-ena",
  },
];

export const PLATES = {
  left: { text: "Bromoklorofluorometana. Karbon (merah) membawa empat atom yang berbeza: pusat stereo.", facts: () => [['groups', "H, F, Cl, Br"], ['label', 'R']] },
  right: { text: "Imej cerminnya, berputar. Ke arah mana pun ia menghadap, sekurang-kurangnya dua atomnya berada di tempat yang kiri mempunyai atom berbeza.", facts: s => [['turned', `${((M.mirrorTurn(M.tOf(s, 'mirror')) * 180 / Math.PI) % 360).toFixed(0)}°`], ['label', 'S']] },
  plane: { text: "Cermin. Setiap atom di kanan ialah pantulan atom di kiri.", facts: () => [] },
  butanol: { text: "(S)-Butan-2-ol, diputar supaya C–H (biru) menghala terus menjauhi anda.", facts: () => M.CIP.names.map((n, k) => [`priority ${k + 1}`, n]) },
  sweep: { text: "Anak panah menjejak keutamaan 1 → 2 → 3. Lawan arah jam, dengan 4 menjauh: S.", facts: () => [['direction', 'counterclockwise'], ['label', M.CIP.label]] },
  away: { text: "Kumpulan keutamaan paling rendah, H, menghala menjauhi pemerhati, seperti yang dikehendaki petua.", facts: () => [["nombor atom", `${M.Z.H}`]] },
  tube: { text: "Tiub 1 dm cecair. Cahaya masuk terkutub dalam satu satah.", facts: () => [['l', `${M.ROT.l} dm`], ["c (tulen)", `${M.ROT.d} g/mL`]] },
  mols: { text: "Molekul sampel: S (pusat kelabu) dan R (pusat biru) dalam kadar sampel ini.", facts: s => { const x = M.sampleNow(M.tOf(s, 'polar')); return [['sample', x.name], ['ee', `${Math.abs(100 * x.ee).toFixed(0)}%`]]; } },
  light: { text: "Satah pengutuban, diputar apabila cahaya melalui sampel kiral (dilukis 4× supaya kelihatan).", facts: s => { const x = M.sampleNow(M.tOf(s, 'polar')), a = M.observed(x.ee); return [["α terperhati", `${a < -0.01 ? '−' : '+'}${Math.abs(a).toFixed(1)}°`]]; } },
  rrtart: { text: "Asid (2R,3R)-tartarik: kiral. Bentuk semula jadi.", facts: () => [['stereocenters', "2 (merah)"], ['labels', "R, R"]] },
  sstart: { text: "Asid (2S,3S)-tartarik: enantiomer bagi (R,R).", facts: () => [['labels', "S, S"]] },
  mesotart: { text: "Asid meso-tartarik, dilukis dalam bentuk eklips supaya satah cerminnya kelihatan. Dua pusat stereo, tetapi akiral.", facts: () => [['labels', "R, S"], ["aktif optik", 'no']] },
  mesoplane: { text: "Satah cermin dalaman: separuh atas memantul ke separuh bawah.", facts: () => [] },
  cisbutene: { text: "cis-But-2-ena, (Z): kedua-dua metil (merah) pada sisi yang sama bagi ikatan ganda dua.", facts: () => [['bp', `${M.BUTENE[0].bp} °C`]] },
  transbutene: { text: "trans-But-2-ena, (E): metil pada sisi bertentangan.", facts: () => [['bp', `${M.BUTENE[1].bp} °C`]] },
};
