// Economics, page by page: text on the left; for the figure the camera, the one lit thing and which scene's readout
// shows. Every number comes from model.js; the people and prices are made up.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, dist = 40, el = 36) => ({ target: [ST[k], 0.7, 0.2], az: 0, el, dist: dist * 0.72 });

export const PAGES = [
  {
    kicker: "Bab 7", title: "Ekonomi", sub: "produsen, konsumen, pilihan, dan perdagangan",
    body: `
      <p class="lede"><b>Ekonomi</b> membahas bagaimana orang memakai apa yang mereka punya untuk mendapatkan apa yang mereka butuhkan dan inginkan.</p>
      <p>Di jalan ini, seorang pembuat roti membuat roti dan menjualnya seharga $${M.PRICE} per buah. Pembeli mengantre, membayar, dan membawa pulang sebuah roti. Di sebelahnya, seorang tukang cukur memotong rambut.</p>
      <p>Setiap hari, orang memutuskan apa yang akan dibuat, apa yang akan dibeli, dan apa yang akan ditabung. Bab ini membahas pilihan-pilihan itu.</p>`,
    cam: cam('market', 44), lit: 'bakery', look: {}, scene: 'market',
    fig: "Sebuah jalan pasar",
  },
  {
    kicker: "7.1 · Kelas 3", title: "Barang dan jasa", sub: "produsen membuatnya; konsumen memakainya",
    body: `
      <p class="lede"><b>Barang</b> adalah benda yang bisa kamu sentuh, seperti sebuah roti. <b>Jasa</b> adalah pekerjaan yang dilakukan seseorang untukmu, seperti potong rambut.</p>
      <ul class="rules">
        <li><b>Produsen</b> membuat barang atau memberi jasa: pembuat roti, tukang cukur.</li>
        <li><b>Konsumen</b> membeli dan memakainya: para pembeli.</li>
      </ul>
      <p>Kebanyakan orang adalah keduanya. Pembuat roti adalah produsen saat bekerja, dan konsumen di tempat cukur.</p>`,
    cam: cam('market', 44), lit: 'barber', look: {}, scene: 'market',
    fig: "Sebuah barang dan sebuah jasa",
  },
  {
    kicker: "7.2 · Kelas 3", title: "Sumber daya", sub: "apa yang diperlukan untuk membuat sesuatu",
    body: `
      <p class="lede">Untuk membuat barang atau memberi jasa, produsen memakai <b>sumber daya</b>. Ada tiga macam:</p>
      ${rows(['kind', "apa itu", "membuat sebuah meja"], M.RESOURCES)}
      <p>Gambar ini mengikuti satu kayu gelondongan dari hutan, melewati bengkel, sampai menjadi meja yang jadi.</p>`,
    cam: cam('res', 42), lit: 'human', look: {}, scene: 'res',
    fig: "Dari pohon menjadi meja",
  },
  {
    kicker: "7.3 · Kelas 3", title: "Kelangkaan dan pilihan", sub: "kamu tidak bisa memiliki segalanya",
    body: `
      <p class="lede">Orang menginginkan lebih banyak benda daripada yang bisa mereka miliki. Uang, waktu, dan sumber daya terbatas. Ini disebut <b>kelangkaan</b>.</p>
      <p>Jadi orang harus membuat <b>pilihan</b>. Maya punya $${M.MONEY}. Sebuah buku harganya $${M.BOOK} dan sebuah layang-layang harganya $${M.KITE}. Ia bisa membeli satu, tidak keduanya.</p>
      <p>Ia memilih buku. Layang-layang adalah yang ia lepaskan: <b>biaya peluang</b>-nya, yaitu pilihan terbaik berikutnya yang kamu lepaskan saat memilih.</p>`,
    cam: cam('choice', 34, 34), lit: 'kite', look: {}, scene: 'choice',
    fig: "Satu pilihan, dan hal yang dilepaskan",
  },
  {
    kicker: "7.4 · Kelas 4", title: "Spesialisasi dan perdagangan", sub: "kerjakan yang paling kamu kuasai, lalu bertukar",
    body: `
      <p class="lede">Ana dan Ben membuat gelang dan kartu. Masing-masing lebih cepat dalam satu hal:</p>
      ${rows(["dalam satu jam", 'bracelets', 'cards'], [["Ana", M.ANA.bracelets, M.ANA.cards], ["Ben", M.BEN.bracelets, M.BEN.cards]])}
      <p>Jika masing-masing memakai setengah jam untuk tiap pekerjaan, bersama-sama mereka membuat ${M.HALF.bracelets} gelang dan ${M.HALF.cards} kartu.</p>
      <p>Jika masing-masing memakai satu jam penuh untuk yang paling dikuasai, mereka membuat ${M.SPEC.bracelets} gelang dan ${M.SPEC.cards} kartu. Lalu mereka <b>berdagang</b>: ${M.TRADE} gelang ditukar dengan ${M.TRADE} kartu. Keduanya akhirnya mendapat lebih banyak.</p>
      <p>Mengerjakan satu pekerjaan dengan baik disebut <b>spesialisasi</b>. Wilayah dan negara juga berspesialisasi dan berdagang.</p>`,
    cam: cam('trade', 38), lit: 'bracelets', look: {}, scene: 'trade',
    fig: "Berspesialisasi, lalu berdagang",
  },
  {
    kicker: "7.5 · Kelas 4", title: "Uang dan menabung", sub: "berdagang jadi lebih mudah, dan menabung untuk nanti",
    body: `
      <p class="lede">Dahulu, orang <b>melakukan barter</b>: menukar barang dengan barang. Tetapi pembuat roti yang menginginkan sepatu harus mencari pembuat sepatu yang menginginkan roti.</p>
      <p><b>Uang</b> membuat berdagang lebih mudah. Semua orang menerimanya, jadi kamu bisa menjual kepada satu orang dan membeli dari orang lain.</p>
      <p>Uang yang tidak kamu belanjakan sekarang adalah <b>tabungan</b>. Jika kamu menabung $${M.WEEKLY} seminggu selama ${M.WEEKS} minggu, kamu punya ${M.WEEKS} × $${M.WEEKLY} = $${M.SAVED}.</p>
      <p><b>Bank</b> menjaga tabungan tetap aman. Bank membayar sedikit tambahan, yang disebut <b>bunga</b>, dan meminjamkan uang kepada orang dan usaha.</p>`,
    cam: cam('money', 32, 30), lit: 'saved', look: {}, scene: 'money',
    fig: "Menabung minggu demi minggu",
  },
];

const c = s => s.c;
export const PLATES = {
  street: { text: "Sebuah jalan toko: produsen menjual kepada konsumen.", facts: () => [['shops', '2']] },
  bakery: { text: "Toko roti membuat barang: roti.", facts: s => [['price', `$${M.PRICE} per buah`], ['sold', `${M.sold(c(s))} of ${M.BUYERS}`], ["diterima", `$${M.PRICE * M.sold(c(s))}`]] },
  barber: { text: "Tukang cukur memberi jasa: potong rambut.", facts: () => [['kind', 'service']] },
  workshop: { text: "Sebuah bengkel tempat meja dibuat.", facts: () => [["jenis-jenis sumber daya", String(M.RESOURCES.length)]] },
  natural: { text: "Sumber daya alam berasal dari alam: pohon, air, tanah.", facts: () => [['here', "pepohonan"]] },
  human: { text: "Sumber daya manusia adalah pekerjaan dan keterampilan orang.", facts: () => [['here', "tukang kayu"]] },
  capital: { text: "Sumber daya modal adalah benda yang dibuat untuk membuat benda lain: alat, mesin, bangunan.", facts: () => [['here', "gergaji dan bengkel"]] },
  table: { text: "Barang yang dibuat oleh sumber daya itu.", facts: s => [['made', `${Math.round(100 * M.made(c(s)))}%`]] },
  wallet: { text: `Uang Maya: $${M.MONEY}.`, facts: () => [['money', `$${M.MONEY}`]] },
  book: { text: "Buku: yang ia pilih.", facts: () => [['price', `$${M.BOOK}`]] },
  kite: { text: "Layang-layang: pilihan terbaik berikutnya, yang dilepaskan. Itulah biaya peluang.", facts: () => [['price', `$${M.KITE}`]] },
  tables: { text: "Ana dan Ben, masing-masing membuat apa yang paling mereka kuasai.", facts: () => [["Ana, satu jam", `${M.ANA.bracelets} gelang atau ${M.ANA.cards} kartu`], ["Ben, satu jam", `${M.BEN.bracelets} gelang atau ${M.BEN.cards} kartu`]] },
  bracelets: { text: `Ana memakai satu jam untuk gelang: ${M.SPEC.bracelets}. Ia menukar ${M.TRADE} kepada Ben.`, facts: () => [['made', String(M.SPEC.bracelets)], ['traded', String(M.TRADE)]] },
  cards: { text: `Ben memakai satu jam untuk kartu: ${M.SPEC.cards}. Ia menukar ${M.TRADE} kepada Ana.`, facts: () => [['made', String(M.SPEC.cards)], ['traded', String(M.TRADE)]] },
  jar: { text: "Sebuah toples tabungan.", facts: () => [["setiap minggu", `$${M.WEEKLY}`]] },
  saved: { text: "Uang yang sudah ditabung sejauh ini.", facts: s => [['week', String(M.week(c(s)))], ['saved', `$${M.week(c(s)) * M.WEEKLY}`]] },
  bank: { text: "Bank menjaga uang tetap aman, membayar bunga atas tabungan, dan memberi pinjaman.", facts: () => [['pays', 'interest']] },
};
