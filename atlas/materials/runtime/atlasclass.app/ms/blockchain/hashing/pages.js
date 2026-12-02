// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every digest and count comes from model.js (SHA-256 computed in ../crypto.js).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const at = (s, k) => M.T(s, k);
const FC = M.FIRST_COLLISION;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Fungsi cincangan", sub: "cap jari bagi sebarang data",
    body: `
      <p class="lede"><b>Fungsi hash kriptografi</b> menerima input yang panjangnya sebarang dan memulangkan output pendek berpanjang tetap, iaitu <b>digest</b>nya. Setiap blockchain dibina di atas satu fungsi hash.</p>
      <p>Bitcoin menggunakan <b>SHA-256</b>, yang diterbitkan oleh Institut Piawaian dan Teknologi Kebangsaan AS (NIST) pada 2001 dan dipiawaikan dalam FIPS 180-2 pada 2002. Digestnya sentiasa ${M.DIGEST_BITS} bit, ditulis sebagai ${M.HEX_DIGITS} digit heksadesimal (setiap digit ialah 4 bit).</p>
      ${pre(M.INPUTS.slice(0, 2).map((x, i) => `SHA-256("${x}") = ${M.DIGESTS[i]}`), { r: [0, 1] })}
      <p>Kedua-dua input hanya berbeza pada satu huruf besar, dan digestnya tidak berkongsi apa-apa yang kelihatan. Perkataan lima bait dan nota pembayaran ${M.bytesOf(M.INPUTS[2])} bait sama-sama menghasilkan ${M.DIGEST_BITS} bit.</p>
      <p>Bab ini tentang apa yang menjadikan fungsi hash berguna: apa yang mesti dijadikan sukar (1.1), setakat mana sukarnya (1.2), cara SHA-256 berfungsi di dalam (1.3), dan tiga struktur yang dibina oleh setiap blockchain daripadanya: <b>penuding hash</b> (1.4), <b>pokok Merkle</b> (1.5) dan <b>komitmen</b> (1.6).</p>`,
    cam: { target: [ST.hash, 2.0, 0], az: -4, el: 16, dist: 78 }, lit: 'sha', look: {}, scene: 'hash',
    fig: "Satu mesej masuk ke dalam SHA-256, satu digest keluar",
  },
  {
    kicker: '1.1', title: "Apa yang mesti dijamin oleh hash", sub: "deterministik, pantas, dan sukar dijalankan ke belakang",
    body: `
      <p class="lede">Fungsi hash bersifat <b>deterministik</b> (input yang sama sentiasa memberikan digest yang sama) dan <b>pantas</b> dikira. Fungsi hash kriptografi menambah tiga perkara yang mesti sukar.</p>
      ${tbl(['property', "sukar ditemui…"], [
        ["<b>rintangan praimej</b>", "sebarang input dengan digest <i>h</i> yang diberi"],
        ["<b>rintangan praimej kedua</b>", "input lain dengan digest yang sama seperti input yang diberi"],
        ["<b>rintangan perlanggaran</b>", "sebarang dua input berbeza dengan digest yang sama"]])}
      <p>Perlanggaran mesti wujud: terdapat input yang tidak terhingga banyaknya tetapi hanya 2<sup>${M.DIGEST_BITS}</sup> digest. Jaminannya ialah tiada sesiapa dapat <i>menemui</i> satu.</p>
      <p>Hash yang baik juga menunjukkan <b>kesan runtuhan salji</b>: ubah satu bit input dan setiap bit output terbalik dengan kebarangkalian satu perdua. Dalam rajah, “${esc(M.AV[0])}” dan “${esc(M.AV[1])}” berbeza pada satu aksara, dan <b>${M.AV_FLIP} daripada ${M.DIGEST_BITS} bit</b> digest mereka berbeza, hampir dengan ${M.DIGEST_BITS / 2} yang dijangka.</p>
      <p>Sebab itulah digest berfungsi sebagai cap jari: ia tidak mendedahkan bahagian input yang mana berubah, hanya bahawa sesuatu telah berubah.</p>`,
    cam: { target: [ST.aval, 1.6, -1.6], az: -6, el: 38, dist: 42 }, lit: 'bits', look: {}, scene: 'aval',
    fig: "Satu aksara diubah, separuh bit terbalik",
  },
  {
    kicker: '1.2', title: "Setakat mana sukarnya?", sub: "daya kasar dan had hari jadi",
    body: `
      <p class="lede">Bagi hash <i>n</i> bit yang unggul, serangan terbaik ialah mencuba input secara rawak.</p>
      <p>Untuk mengena satu digest yang diberi (praimej) memerlukan kira-kira 2<sup><i>n</i></sup> percubaan: 2<sup>256</sup> ≈ 1.16 × 10<sup>77</sup> bagi SHA-256. Untuk menemui <i>mana-mana</i> dua input yang berlanggar hanya perlu kira-kira 2<sup><i>n</i>/2</sup>, kerana setiap digest baharu boleh sepadan dengan mana-mana digest terdahulu. Itulah <b>had hari jadi</b>:</p>
      <div class="eq">${tex(String.raw`P(\text{collision among } k) \approx 1 - e^{-k(k-1)/2N}`)}</div>
      <p>Dengan <i>N</i> = 365 hari jadi, ${M.HALF_DAYS} orang memberikan peluang lebih daripada separuh bahawa dua orang berkongsi satu hari jadi. Rajah ini menggunakan hash mainan, iaitu ${M.TOY_BITS} bit pertama SHA-256 (<i>N</i> = ${n0(M.TOY_N)}). Kebarangkalian melepasi satu perdua pada <i>k</i> = ${M.HALF_TOY}, kira-kira 1.18√<i>N</i>. Meng-hash “tx 0”, “tx 1”, … menemui perlanggaran sebenar pertama pada percubaan ${FC.tries}: “tx ${FC.a}” dan “tx ${FC.b}” kedua-duanya bermula dengan <code>${FC.h}</code>.</p>
      <p>Bagi SHA-256, √<i>N</i> = 2<sup>128</sup> ≈ 3.4 × 10<sup>38</sup> percubaan, jauh melangkaui mana-mana komputer. Hash yang lebih lemah telah tumbang: perlanggaran SHA-1 pertama diterbitkan pada 2017, dan SHA-1 tidak lagi dipercayai untuk tandatangan.</p>`,
    cam: { target: [ST.bday, 3.9, -1], az: -2, el: 6, dist: 58 }, lit: 'bcurve', look: {}, scene: 'bday',
    fig: "Kebarangkalian perlanggaran apabila output bertambah",
  },
  {
    kicker: '1.3', title: "Di dalam SHA-256", sub: "padding, blok dan nilai berantai",
    body: `
      <p class="lede">SHA-256 membaca inputnya dalam <b>blok ${M.BLOCK_BITS} bit</b>. Mula-mula mesej <b>dipadding</b>: satu bit 1, kemudian sifar, kemudian panjang mesej sebagai nombor 64 bit, supaya jumlahnya ialah bilangan blok yang genap.</p>
      <p>Mesej dalam rajah panjangnya ${M.LONG_BYTES} bait. Dengan padding (${M.PAD_BYTES} bait), ia memenuhi ${M.LONG_BLOCKS} blok 64 bait.</p>
      <p><b>Nilai berantai</b> bagi lapan perkataan 32 bit bermula pada pemalar tetap <i>H</i><sub>0</sub>. <b>Fungsi pemampatan</b> mencampurkan satu blok ke dalamnya melalui ${M.ROUNDS} pusingan penambahan, putaran dan logik bitwise, lalu menyerahkan hasilnya. Nilai berantai terakhir ialah digest.</p>
      ${pre(M.LONG_CHAIN.map((h, i) => `${i === 0 ? 'H0     ' : i === M.LONG_BLOCKS ? 'digest ' : `H${i}     `} ${h}`), { r: [M.LONG_BLOCKS], b: [0] })}
      <p>Reka bentuk ini (Merkle–Damgård) bermakna hash bagi fail yang sangat besar hanya memerlukan memori untuk satu blok dan satu nilai berantai pada satu masa. Bitcoin meng-hash dua kali, SHA-256 bagi SHA-256, untuk pengepala blok dan ID transaksi.</p>`,
    cam: { target: [ST.rounds, 2.4, 0], az: -4, el: 14, dist: 64 }, lit: 'chainval', look: {}, scene: 'rounds',
    fig: "Blok dilipat menjadi nilai berantai",
  },
  {
    kicker: '1.4', title: "Penuding hash", sub: "rantaian yang menunjukkan sebarang suntingan",
    body: `
      <p class="lede"><b>Penuding hash</b> ialah rujukan kepada data bersama hash data itu. Ikutinya, dan anda boleh menyemak bahawa data tidak berubah sejak penuding itu dibuat.</p>
      <p>Pautkan rekod dengan penuding hash dan anda mendapat <b>rantaian hash</b>: setiap rekod menyimpan hash rekod sebelumnya, dan hashnya sendiri meliputi nilai tersimpan itu juga. Rajah ini merantai ${M.RECORDS.length} rekod.</p>
      ${pre(M.RECORDS.map((r, i) => `${String(i + 1)}  prev ${(i ? M.CHAIN[i - 1] : '0'.repeat(64)).slice(0, 8)}  ${r.padEnd(18)} hash ${M.CHAIN[i].slice(0, 8)}`))}
      <p>Kini seseorang menyunting rekod ${M.TAMPER.k + 1} menjadi “${esc(M.TAMPER.to)}”. Hashnya berubah, jadi penuding tersimpan rekod ${M.brokenLink + 1} tidak lagi sepadan. Untuk menyembunyikan suntingan itu, pemalsu mesti menulis semula setiap rekod yang kemudian juga, sehingga yang paling baharu.</p>
      <p>Jadi sesiapa yang mengingati <b>hash terkini</b> sahaja boleh mengesan perubahan di mana-mana dalam sejarah. Stuart Haber dan W. Scott Stornetta menggunakan ini untuk mencap masa dokumen pada 1991; blockchain ialah rantaian hash bagi blok.</p>`,
    cam: { target: [ST.chain, 0.6, 0], az: -4, el: 44, dist: 96 }, lit: 'pointers', look: {}, scene: 'chain',
    fig: "Suntingan memutuskan penuding seterusnya",
  },
  {
    kicker: '1.5', title: "Pokok Merkle", sub: "satu hash untuk banyak transaksi, dan bukti yang pendek",
    body: `
      <p class="lede"><b>Pokok Merkle</b> (Ralph Merkle, 1979) meng-hash banyak item menjadi satu. Hash setiap item untuk mendapat daun, kemudian hash daun secara berpasangan, kemudian hash itu secara berpasangan, sehingga satu <b>akar Merkle</b>.</p>
      <p>Pokok dalam rajah mengandungi ${M.TXS.length} transaksi dalam ${M.DEPTH} aras; akarnya bermula dengan <code>${M.ROOT.slice(0, 12)}</code>. Ubah mana-mana transaksi dan akarnya berubah. (Apabila sesuatu aras mempunyai bilangan hash yang ganjil, Bitcoin memasangkan yang terakhir dengan dirinya sendiri.)</p>
      <p>Untuk membuktikan “${esc(M.TXS[M.PROVE])}” berada dalam pokok, anda hanya menghantar <b>hash adik-beradik pada setiap aras</b>: ${M.PROOF.length} hash. Penyemak meng-hash transaksi itu, menggabungkannya dengan setiap hash adik-beradik secara bergilir, dan membandingkan hasilnya dengan akar yang telah dipercayainya. Di sini ia sepadan.</p>
      ${tbl(['transactions', "hash dalam satu bukti"], M.SCALE.map(([n, k]) => [n0(n), k]))}
      <p>Bukti bertambah mengikut log<sub>2</sub> bilangan item. Dompet ringan hanya menyimpan pengepala blok (masing-masing dengan akar Merkle) dan meminta bukti pendek ini: <b>pengesahan pembayaran ringkas</b>, daripada kertas putih Bitcoin.</p>`,
    cam: { target: [ST.merkle, 4.2, 0], az: -2, el: 10, dist: 70 }, lit: 'proof', look: {}, scene: 'merkle',
    fig: "Pokok Merkle dan bukti tiga hash",
  },
  {
    kicker: '1.6', title: "Komitmen", sub: "meterai nilai sekarang, buka kemudian",
    body: `
      <p class="lede"><b>Komitmen</b> membolehkan anda menetapkan satu nilai sekarang tanpa menunjukkannya, dan membuktikan kemudian apa nilai itu. Terbitkan <i>c</i> = H(salt ‖ value); kemudian dedahkan salt dan nilai itu, dan sesiapa sahaja boleh meng-hash semula dan membandingkan.</p>
      <p>Ia mesti <b>menyembunyikan</b> (<i>c</i> tidak mendedahkan apa-apa tentang nilai itu) dan <b>mengikat</b> (anda tidak boleh membukanya kepada nilai yang berbeza). Sifat mengikat datang daripada rintangan perlanggaran. Sifat menyembunyikan memerlukan <b>salt rawak</b>: tanpanya, sesiapa sahaja boleh meng-hash “heads” dan “tails” dan melihat yang mana sepadan.</p>
      ${pre([`H("heads")       = ${M.short(M.C_NOSALT[0], 16)}`, `H("tails")       = ${M.short(M.C_NOSALT[1], 16)}`, `H(salt+"heads")  = ${M.short(M.C_HASH, 16)}   diterbitkan`, `H(salt+"tails")  = ${M.short(M.C_OTHER, 16)}`], { b: [2] })}
      <p>Dalam rajah, pembuat komitmen memeteraikan “${M.COMMIT.guess}” dengan salt <code>${M.COMMIT.salt}</code>, menerbitkan hash itu, dan kemudian mendedahkan kedua-duanya; hash semula penyemak sepadan.</p>
      <p>Sifat berkaitan, <b>mesra teka-teki</b>, bermaksud tiada jalan pintas kepada input yang hashnya jatuh dalam julat sasaran selain mencuba banyak kali: tepat apa yang menjadi sandaran bukti kerja (Bab 4).</p>`,
    cam: { target: [ST.commit, 2.2, 0], az: -4, el: 14, dist: 80 }, lit: 'commitment', look: {}, scene: 'commit',
    fig: "Komitmen bergaram, diterbitkan kemudian dibuka",
  },
];

export const PLATES = {
  input: { text: "Sebarang data: teks, fail, transaksi. Fungsi hash membacanya sebagai bait.", facts: s => [['now', `${M.bytesOf(M.INPUTS[M.hashAt(at(s, 'hash')).k])} bytes`]] },
  sha: { text: "SHA-256: deterministik, pantas, dan dibina supaya outputnya kelihatan rawak.", facts: () => [["saiz blok", `${M.BLOCK_BITS} bits`], ['rounds', M.ROUNDS], ['output', `${M.DIGEST_BITS} bits`]] },
  digest: { text: "Digest, cap jari input. Sebarang perubahan pada input mengubahnya sepenuhnya.", facts: s => [["digest bermula", M.DIGESTS[M.hashAt(at(s, 'hash')).k].slice(0, 16)]] },
  bits: { text: "256 bit bagi kedua-dua digest, dibandingkan satu demi satu. Bit merah berbeza.", facts: s => { const r = M.avAt(at(s, 'aval')).rows; return [['compared', `${r * M.AV_GRID} bits`], ['differ', M.flippedIn(r)], ["kesemua 256", `${M.AV_FLIP} differ`]]; } },
  pair: { text: "Dua mesej yang berbeza pada satu aksara.", facts: () => [['first', esc(M.AV[0])], ['second', esc(M.AV[1])]] },
  bcurve: { text: `Kebarangkalian bahawa antara n output hash ${M.TOY_BITS} bit, sekurang-kurangnya dua adalah sama.`, facts: s => { const n = M.bdayAt(at(s, 'bday')).n; return [['n', n], ['chance', `${(100 * M.pApprox(n)).toFixed(1)}%`]]; } },
  half: { text: "Tempat kebarangkalian melepasi satu perdua: kira-kira 1.18 kali punca kuasa dua bilangan output yang mungkin.", facts: () => [['N', n0(M.TOY_N)], ["n untuk ½", M.HALF_TOY]] },
  first: { text: "Perlanggaran sebenar, ditemui dengan meng-hash “tx 0”, “tx 1”, … dan menyimpan 16 bit pertama.", facts: () => [['inputs', `tx ${FC.a}, tx ${FC.b}`], ["16 bit yang dikongsi", FC.h], ['tries', FC.tries]] },
  blocks: { text: "Mesej selepas padding: satu bit 1, sifar, dan panjang sebagai nombor 64 bit.", facts: () => [['message', `${M.LONG_BYTES} bytes`], ['padding', `${M.PAD_BYTES} bytes`], ['blocks', M.LONG_BLOCKS]] },
  compress: { text: `Fungsi pemampatan: ${M.ROUNDS} pusingan mencampurkan satu blok ${M.BLOCK_BITS} bit ke dalam nilai berantai.`, facts: s => [['round', M.roundsAt(at(s, 'rounds')).round]] },
  chainval: { text: "Lapan perkataan 32 bit dibawa dari blok ke blok. Ia bermula pada pemalar tetap H₀; yang terakhir ialah digest.", facts: () => [["H₀ bermula", M.LONG_CHAIN[0].slice(0, 16)], ["digest bermula", M.LONG_CHAIN.at(-1).slice(0, 16)]] },
  records: { text: "Setiap rekod menyimpan datanya dan hash rekod sebelumnya; hashnya sendiri meliputi kedua-duanya.", facts: () => [['records', M.RECORDS.length]] },
  pointers: { text: "Penuding hash: di mana rekod sebelumnya, dan apa hashnya dahulu.", facts: () => [["hash terkini", M.CHAIN.at(-1).slice(0, 16)]] },
  tamper: { text: "Suntingan selepas kejadian. Ia mengubah hash rekod ini, lalu memutuskan penuding rekod seterusnya.", facts: () => [["disunting menjadi", esc(M.TAMPER.to)], ["hash baharu bermula", M.CHAIN_T[M.TAMPER.k].slice(0, 8)]] },
  leaves: { text: "Transaksi, masing-masing di-hash: daun pokok.", facts: () => [['leaves', M.TXS.length]] },
  nodes: { text: "Setiap nod ialah hash bagi dua anaknya, yang dicantumkan.", facts: () => [['levels', M.DEPTH]] },
  root: { text: "Akar Merkle: satu hash yang berubah jika mana-mana transaksi berubah. Bitcoin meletakkannya dalam pengepala blok.", facts: () => [["akar bermula", M.ROOT.slice(0, 16)]] },
  proof: { text: "Bukti bagi satu transaksi: satu hash adik-beradik pada setiap aras. Hash semula ke atas dan bandingkan dengan akar.", facts: () => [['proving', esc(M.TXS[M.PROVE])], ["hash dihantar", M.PROOF.length], ['result', M.PROOF_OK ? "sepadan dengan akar" : "tidak sepadan"]] },
  committer: { text: "Pembuat komitmen merahsiakan tekaan dan salt rawak sehingga pendedahan.", facts: () => [['guess', M.COMMIT.guess], ['salt', M.COMMIT.salt]] },
  commitment: { text: "Komitmen: H(salt + tekaan). Menyembunyikan (berkat salt) dan mengikat (berkat rintangan perlanggaran).", facts: () => [['published', M.C_HASH.slice(0, 16)]] },
  verifier: { text: "Penyemak memegang komitmen, dan selepas pendedahan meng-hash semula salt + tekaan untuk menyemaknya.", facts: s => [['status', M.commitAt(at(s, 'commit')).check >= 1 ? 'matches' : "menunggu pendedahan"]] },
};
