// Economics, page by page: text on the left; for the figure the camera, the one lit thing and which scene's readout
// shows. Every number comes from model.js; the people and prices are made up.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, dist = 40, el = 36) => ({ target: [ST[k], 0.7, 0.2], az: 0, el, dist: dist * 0.72 });

export const PAGES = [
  {
    kicker: "Bab 7", title: "Ekonomi", sub: "pengeluar, pengguna, pilihan dan perdagangan",
    body: `
      <p class="lede"><b>Ekonomi</b> ialah tentang bagaimana manusia menggunakan apa yang mereka ada untuk mendapat apa yang mereka perlu dan mahu.</p>
      <p>Di jalan ini, seorang pembuat roti membuat roti dan menjualnya dengan harga $${M.PRICE} sebuku. Pelanggan beratur, membayar dan membawa pulang sebuku roti. Di sebelah, seorang tukang gunting rambut menggunting rambut.</p>
      <p>Setiap hari, manusia memutuskan apa yang hendak dibuat, apa yang hendak dibeli dan apa yang hendak disimpan. Bab ini melihat pilihan-pilihan itu.</p>`,
    cam: cam('market', 44), lit: 'bakery', look: {}, scene: 'market',
    fig: "Sebuah jalan pasar",
  },
  {
    kicker: "7.1 · Tahun 3", title: "Barangan dan perkhidmatan", sub: "pengeluar membuatnya; pengguna menggunakannya",
    body: `
      <p class="lede"><b>Barangan</b> ialah benda yang boleh anda sentuh, seperti sebuku roti. <b>Perkhidmatan</b> ialah kerja yang dilakukan seseorang untuk anda, seperti gunting rambut.</p>
      <ul class="rules">
        <li><b>Pengeluar</b> membuat barangan atau menyediakan perkhidmatan: pembuat roti, tukang gunting rambut.</li>
        <li><b>Pengguna</b> membeli dan menggunakannya: pelanggan.</li>
      </ul>
      <p>Kebanyakan orang ialah kedua-duanya. Pembuat roti ialah pengeluar semasa bekerja, dan pengguna di kedai gunting rambut.</p>`,
    cam: cam('market', 44), lit: 'barber', look: {}, scene: 'market',
    fig: "Satu barangan dan satu perkhidmatan",
  },
  {
    kicker: "7.2 · Tahun 3", title: "Sumber", sub: "apa yang diperlukan untuk membuat sesuatu",
    body: `
      <p class="lede">Untuk membuat barangan atau memberi perkhidmatan, pengeluar menggunakan <b>sumber</b>. Ada tiga jenis:</p>
      ${rows(['kind', "apa itu", "membuat meja"], M.RESOURCES)}
      <p>Rajah itu mengikuti sebatang balak dari hutan, melalui bengkel, sehingga menjadi meja yang siap.</p>`,
    cam: cam('res', 42), lit: 'human', look: {}, scene: 'res',
    fig: "Dari pokok ke meja",
  },
  {
    kicker: "7.3 · Gred 3", title: "Kekurangan dan pilihan", sub: "anda tidak boleh memiliki segala-galanya",
    body: `
      <p class="lede">Manusia mahukan lebih banyak benda daripada yang mereka boleh miliki. Wang, masa dan sumber adalah terhad. Ini dipanggil <b>kekurangan</b>.</p>
      <p>Jadi manusia mesti membuat <b>pilihan</b>. Maya mempunyai $${M.MONEY}. Sebuah buku berharga $${M.BOOK} dan sebuah layang-layang berharga $${M.KITE}. Dia boleh membeli satu, bukan kedua-duanya.</p>
      <p>Dia memilih buku. Layang-layang ialah apa yang dilepaskannya: <b>kos peluangnya</b>, perkara terbaik seterusnya yang anda lepaskan apabila anda memilih.</p>`,
    cam: cam('choice', 34, 34), lit: 'kite', look: {}, scene: 'choice',
    fig: "Satu pilihan, dan benda yang dilepaskan",
  },
  {
    kicker: "7.4 · Gred 4", title: "Pengkhususan dan perdagangan", sub: "lakukan apa yang anda paling mahir, kemudian bertukar",
    body: `
      <p class="lede">Ana dan Ben membuat gelang dan kad. Masing-masing lebih pantas dalam satu perkara:</p>
      ${rows(["dalam satu jam", 'bracelets', 'cards'], [["Ana", M.ANA.bracelets, M.ANA.cards], ["Ben", M.BEN.bracelets, M.BEN.cards]])}
      <p>Jika masing-masing menghabiskan setengah jam untuk setiap satu, bersama-sama mereka membuat ${M.HALF.bracelets} gelang dan ${M.HALF.cards} kad.</p>
      <p>Jika masing-masing menghabiskan sejam penuh untuk apa yang paling mereka mahir, mereka membuat ${M.SPEC.bracelets} gelang dan ${M.SPEC.cards} kad. Kemudian mereka <b>berdagang</b>: ${M.TRADE} gelang untuk ${M.TRADE} kad. Kedua-duanya mendapat lebih banyak.</p>
      <p>Melakukan satu kerja dengan baik dipanggil <b>pengkhususan</b>. Wilayah dan negara juga mengkhusus dan berdagang.</p>`,
    cam: cam('trade', 38), lit: 'bracelets', look: {}, scene: 'trade',
    fig: "Mengkhusus, kemudian berdagang",
  },
  {
    kicker: "7.5 · Gred 4", title: "Wang dan penyimpanan", sub: "perdagangan yang lebih mudah, dan menyimpan untuk kemudian",
    body: `
      <p class="lede">Dahulu, manusia <b>bertukar barang</b>: mereka menukar barangan dengan barangan. Tetapi seorang pembuat roti yang mahukan kasut terpaksa mencari tukang kasut yang mahukan roti.</p>
      <p><b>Wang</b> menjadikan perdagangan lebih mudah. Semua orang menerimanya, jadi anda boleh menjual kepada seseorang dan membeli daripada orang lain.</p>
      <p>Wang yang tidak anda belanjakan sekarang ialah <b>simpanan</b>. Jika anda menyimpan $${M.WEEKLY} seminggu selama ${M.WEEKS} minggu, anda mempunyai ${M.WEEKS} × $${M.WEEKLY} = $${M.SAVED}.</p>
      <p><b>Bank</b> menyimpan wang anda dengan selamat. Ia membayar sedikit tambahan, yang dipanggil <b>faedah</b>, dan meminjamkan wang kepada orang dan perniagaan.</p>`,
    cam: cam('money', 32, 30), lit: 'saved', look: {}, scene: 'money',
    fig: "Menyimpan minggu demi minggu",
  },
];

const c = s => s.c;
export const PLATES = {
  street: { text: "Sebuah jalan kedai: pengeluar menjual kepada pengguna.", facts: () => [['shops', '2']] },
  bakery: { text: "Kedai roti membuat barangan: roti.", facts: s => [['price', `$${M.PRICE} sebuku`], ['sold', `${M.sold(c(s))} of ${M.BUYERS}`], ["diterima", `$${M.PRICE * M.sold(c(s))}`]] },
  barber: { text: "Tukang gunting rambut menyediakan perkhidmatan: gunting rambut.", facts: () => [['kind', 'service']] },
  workshop: { text: "Sebuah bengkel tempat meja dibuat.", facts: () => [["jenis sumber", String(M.RESOURCES.length)]] },
  natural: { text: "Sumber semula jadi datang daripada alam: pokok, air, tanah.", facts: () => [['here', "pokok"]] },
  human: { text: "Sumber manusia ialah kerja dan kemahiran manusia.", facts: () => [['here', "tukang kayu"]] },
  capital: { text: "Sumber modal ialah benda yang dibuat untuk menghasilkan benda lain: alat, mesin, bangunan.", facts: () => [['here', "gergaji dan bengkel"]] },
  table: { text: "Barangan yang dihasilkan oleh sumber itu.", facts: s => [['made', `${Math.round(100 * M.made(c(s)))}%`]] },
  wallet: { text: `Wang Maya: $${M.MONEY}.`, facts: () => [['money', `$${M.MONEY}`]] },
  book: { text: "Buku: benda yang dipilihnya.", facts: () => [['price', `$${M.BOOK}`]] },
  kite: { text: "Layang-layang: pilihan terbaik seterusnya, yang dilepaskan. Itulah kos peluang.", facts: () => [['price', `$${M.KITE}`]] },
  tables: { text: "Ana dan Ben, masing-masing membuat apa yang paling mereka mahir.", facts: () => [["Ana, satu jam", `${M.ANA.bracelets} gelang atau ${M.ANA.cards} kad`], ["Ben, satu jam", `${M.BEN.bracelets} gelang atau ${M.BEN.cards} kad`]] },
  bracelets: { text: `Ana menghabiskan sejam untuk gelang: ${M.SPEC.bracelets}. Dia menukar ${M.TRADE} kepada Ben.`, facts: () => [['made', String(M.SPEC.bracelets)], ['traded', String(M.TRADE)]] },
  cards: { text: `Ben menghabiskan sejam untuk kad: ${M.SPEC.cards}. Dia menukar ${M.TRADE} kepada Ana.`, facts: () => [['made', String(M.SPEC.cards)], ['traded', String(M.TRADE)]] },
  jar: { text: "Sebuah balang simpanan.", facts: () => [["setiap minggu", `$${M.WEEKLY}`]] },
  saved: { text: "Wang yang disimpan setakat ini.", facts: s => [['week', String(M.week(c(s)))], ['saved', `$${M.week(c(s)) * M.WEEKLY}`]] },
  bank: { text: "Bank menyimpan wang dengan selamat, membayar faedah atas simpanan dan memberi pinjaman.", facts: () => [['pays', 'interest']] },
};
