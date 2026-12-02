// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const c = s => `<code>${s}</code>`;
const pct = x => `${+(x * 100).toFixed(1)}%`;
const sh = a => '0x' + a.toString(16).toUpperCase().padStart(2, '0');
const kinds = sim => sim.steps.map(s => (s.kind === 'hit' ? 'hit' : s.kind === 'compulsory' ? "miss wajib" : "miss konflik"));

export const PAGES = [
  {
    kicker: "Bab 7", title: "Cache dan memori", sub: "hierarki memori",
    body: `
      <p class="lede">Paip dalam Bab 6 mahukan arahan baharu dan mungkin satu perkataan data setiap kitaran, jauh kurang daripada satu nanosaat. Memori utama mengambil masa kira-kira seratus kali ganda lebih lama untuk menjawab.</p>
      <p>Tiada satu teknologi pun yang besar dan laju sekali gus. Memori kecil yang dibina pada cip pemproses (SRAM) adalah laju; yang besar (DRAM, kilat) adalah perlahan dan murah bagi setiap bait. Jadi komputer menggunakan <b>hierarki</b>: beberapa register, kemudian beberapa peringkat <b>cache</b>, kemudian memori utama, kemudian storan.</p>
      ${tbl(['level', 'latency', 'size'], M.LEVELS.map(([n, l, s]) => [n, l, s]))}
      <p>Ini ialah nombor bulat tipikal bagi pemproses desktop semasa; bahagian sebenar berbeza-beza. Tujuannya ialah menjadikan memori kelihatan sebesar peringkat paling bawah dan hampir selaju peringkat paling atas. Ia berjaya kerana atur cara tidak mencapai memori secara rawak.</p>
`,
    cam: { target: [ST.hier, 0.8, 0], az: 0, el: 4, dist: 54 }, lit: 'levels', look: {}, scene: 'hier',
    fig: "Kecil dan laju hingga besar dan perlahan",
  },
  {
    kicker: '7.1', title: "Kelokalan", sub: "mengapa cache berfungsi",
    body: `
      <p class="lede">Atur cara menunjukkan dua jenis <b>kelokalan</b>:</p>
      <ul><li><b>Temporal</b>: sesuatu yang digunakan sekarang mungkin digunakan lagi tidak lama lagi (arahan dalam gelung, jumlah berjalan).</li>
      <li><b>Ruang</b>: sesuatu yang berdekatan dengannya mungkin digunakan tidak lama lagi (arahan seterusnya, unsur tatasusunan seterusnya).</li></ul>
      <p>Cache memanfaatkan kedua-duanya. Ia menyimpan data yang baru digunakan (temporal), dan apabila miss ia mengambil seluruh <b>blok</b> (atau baris) bait berdekatan, bukan hanya satu perkataan itu (ruang).</p>
      <p>Rajah menjumlahkan tatasusunan ${M.ARR_N} perkataan melalui cache dengan blok ${M.WORDS_PER_BLOCK} perkataan. Membaca ${c('a[0]')} miss dan membawa masuk ${c('a[0..3]')}; tiga bacaan seterusnya hit. Keseluruhannya, ${M.LOC_MISSES} miss dalam ${M.ARR_N} bacaan, kadar hit ${pct(M.LOC_HIT)}, walaupun atur cara tidak pernah membaca mana-mana perkataan dua kali. Cache sebenar menggunakan blok 64 bait, 16 perkataan.</p>
`,
    cam: { target: [ST.locality, 0.0, 0], az: 0, el: 4, dist: 56 }, lit: 'array', look: {}, scene: 'locality',
    fig: "Satu miss bagi setiap blok",
  },
  {
    kicker: '7.2', title: "Mencari data dalam cache", sub: "tag, indeks, ofset",
    body: `
      <p class="lede">Cache menyimpan salinan beberapa blok memori. Diberi sebuah alamat, bagaimana ia tahu di mana hendak mencari dan sama ada ia mempunyai data itu?</p>
      <p>Cache <b>dipetakan terus</b> memberi setiap blok tepat satu tempat, iaitu <b>set</b>nya. Alamat dipotong kepada tiga medan:</p>
      <ul><li><b>ofset</b>: bait yang mana dalam blok. Blok ${M.BLOCK} bait memerlukan log<sub>2</sub> ${M.BLOCK} = ${M.OFF_BITS} bit.</li>
      <li><b>indeks</b>: set yang mana. ${M.SETS} set memerlukan ${M.IDX_BITS} bit.</li>
      <li><b>tag</b>: baki ${M.TAG_BITS} bit, disimpan bersama blok, untuk membezakan semua alamat yang berkongsi satu set.</li></ul>
      <p>Untuk ${c(M.hex(M.ADDR))}: ofset ${M.SPLIT.off}, indeks ${M.SPLIT.idx}, tag ${M.SPLIT.tag}. Cache membaca set ${M.SPLIT.idx}; jika <b>bit sah</b>nya 1 dan tag yang disimpan sama dengan ${M.SPLIT.tag}, ia ialah <b>hit</b> dan bait ${M.SPLIT.off} blok itu ialah datanya. Jika tidak, ia ialah <b>miss</b>: ambil blok daripada peringkat seterusnya, simpan dengan tag baharu, dan teruskan.</p>
      <p>Cache ini menyimpan ${M.SETS} × ${M.BLOCK} = ${M.CAP} bait. Cache L1 sebenar beratus kali ganda lebih besar, tetapi mencari data dengan cara yang sama.</p>
`,
    cam: { target: [ST.split, 1.6, 0], az: 0, el: 4, dist: 48 }, lit: 'addr', look: {}, scene: 'split',
    fig: "Ke mana alamat menuju",
  },
  {
    kicker: '7.3', title: "Hit dan miss", sub: "cache dipetakan terus sedang bekerja",
    body: `
      <p class="lede">Ikuti cache kecil dipetakan terus dengan empat blok satu perkataan melalui lapan muatan. Dengan blok 4 bait dan 4 set, setnya ialah (alamat ÷ 4) mod 4.</p>
      ${tbl(['load', 'set', 'result'], M.DM.steps.map((s, i) => [sh(s.a), s.set, kinds(M.DM)[i]]))}
      <p>Miss ada beberapa jenis. Miss <b>wajib</b> ialah sentuhan pertama pada sesuatu blok: tidak dapat dielakkan. Miss <b>konflik</b> berlaku kerana dua blok bersaing untuk satu set: ${c('0x00')} dan ${c('0x10')} kedua-duanya dipetakan ke set 0 dan terus menyingkirkan satu sama lain, walaupun set 2 dan 3 hampir kosong. (Jenis ketiga, miss <b>kapasiti</b>, datang daripada set kerja yang lebih besar daripada seluruh cache.)</p>
      <p>Keputusan: ${M.DM.hits} hit dalam ${M.TRACE.length}, dengan ${M.DM.conflicts} miss konflik.</p>
`,
    cam: { target: [ST.dm - 2.2, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'c_dm', look: {}, scene: 'dm',
    fig: "Lapan muatan, empat set",
  },
  {
    kicker: '7.4', title: "Keassosiatifan", sub: "lebih daripada satu tempat bagi sebuah blok",
    body: `
      <p class="lede">Cache <b>assosiatif set</b> membenarkan blok masuk ke mana-mana satu daripada beberapa <b>cara</b> dalam setnya. Empat blok yang sama sebagai dua set dua cara: setnya kini (alamat ÷ 4) mod 2.</p>
      <p>Apabila satu set penuh, cache mesti memilih mangsa. <b>LRU</b> (paling lama tidak digunakan) menyingkirkan blok yang tidak disentuh paling lama, bertaruh pada kelokalan temporal.</p>
      ${tbl(['load', 'set', 'result'], M.SA.steps.map((s, i) => [sh(s.a), s.set, kinds(M.SA)[i]]))}
      <p>Kini ${c('0x00')} dan ${c('0x10')} berkongsi set 0 dengan aman: ${M.SA.hits} hit dan bukan ${M.DM.hits}, dan tiada miss konflik. Hanya muatan terakhir, ke blok keempat dalam set 0, menyingkirkan sesuatu.</p>
      <p>Kosnya: setiap carian membandingkan tag dengan setiap cara secara selari, yang memerlukan lebih banyak perkakasan dan sedikit masa. Cache <b>assosiatif penuh</b>, satu set yang memegang segala-galanya, tiada miss konflik langsung tetapi praktikal hanya apabila kecil. Cache L1 biasanya 4 hingga 12 cara.</p>
`,
    cam: { target: [ST.assoc - 1.6, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'c_assoc', look: {}, scene: 'assoc',
    fig: "Muatan sama, dua cara",
  },
  {
    kicker: '7.5', title: "Purata masa capaian memori", sub: "kos miss",
    body: `
      <p class="lede">Sepantas mana memori kelihatan melalui cache? Setiap capaian membayar masa hit, dan miss juga membayar <b>penalti miss</b>:</p>
      <p><b>AMAT = masa hit + kadar miss × penalti miss</b></p>
      <p>Dengan nombor andaian, L1 1 kitaran, kadar miss ${pct(M.A1.miss)} dan perjalanan ${M.A1.penalty} kitaran ke memori utama: AMAT = ${M.A1.hit} + ${M.A1.miss} × ${M.A1.penalty} = <b>${M.AMAT1} kitaran</b>. Kadar hit 95% masih menjadikan memori enam kali lebih perlahan daripada cache.</p>
      <p>Penyelesaiannya ialah satu lagi peringkat. Tambah L2 dengan masa hit ${M.A2.l2hit} kitaran yang miss ${pct(M.A2.l2miss)} daripada capaian yang sampai kepadanya. Penalti miss L1 menjadi AMAT L2 sendiri: ${M.A2.l2hit} + ${M.A2.l2miss} × ${M.A1.penalty} = ${M.L2_TIME} kitaran. Jadi</p>
      <p>AMAT = ${M.A1.hit} + ${M.A1.miss} × ${M.L2_TIME} = <b>${M.AMAT2} kitaran</b>.</p>
      <p>Setiap peringkat menangkap kebanyakan yang terlepas oleh peringkat di atasnya, itulah sebabnya pemproses mempunyai tiga.</p>
`,
    cam: { target: [ST.amat + 1.2, 0.2, 0], az: 0, el: 4, dist: 46 }, lit: 'amat1', look: {}, scene: 'amat',
    fig: "Satu peringkat berbanding dua",
  },
  {
    kicker: '7.6', title: "Menulis", sub: "tulis-tembus dan tulis-balik",
    body: `
      <p class="lede">Satu simpanan mengubah salinan blok dalam cache. Bilakah memori utama mengetahuinya?</p>
      <p><b>Tulis-tembus</b>: setiap simpanan turut menulis ke memori. Mudah, dan memori sentiasa terkini, tetapi ${M.STORES} simpanan ke satu blok bermakna ${M.WT_WRITES} penulisan memori yang perlahan. <b>Penimbal tulis</b> kecil membolehkan pemproses meneruskan kerja sementara ia dikosongkan.</p>
      <p><b>Tulis-balik</b>: simpanan hanya mengubah cache dan menetapkan <b>bit kotor</b> blok itu. Memori ditulis sekali, apabila blok kotor disingkirkan: ${M.WB_WRITES} penulisan untuk kesemua ${M.STORES} simpanan. Hampir semua cache moden ialah tulis-balik.</p>
      <p>Dengan beberapa teras, setiap satu dengan cachenya sendiri, cache tulis-balik menimbulkan masalah baharu: teras lain mungkin memegang salinan yang lapuk. Protokol <b>koheren cache</b> (seperti MESI) menjejak cache mana yang memegang setiap blok dan membatalkan salinan yang lain sebelum penulisan.</p>
`,
    cam: { target: [ST.writes, 0.8, 0], az: 0, el: 4, dist: 44 }, lit: 'wb', look: {}, scene: 'writes',
    fig: "Sepuluh simpanan",
  },
  {
    kicker: '7.7', title: "Memori maya", sub: "setiap atur cara ada ruang alamatnya sendiri",
    body: `
      <p class="lede">Setiap atur cara dikompil seolah-olah ia memiliki seluruh memori. <b>Memori maya</b> menjadikannya benar: alamat <b>maya</b> setiap atur cara diterjemahkan kepada alamat <b>fizikal</b> dalam memori utama.</p>
      <p>Memori dibahagikan kepada <b>halaman</b>, ${M.PAGE / 1024} KiB setiap satu dalam skema Sv32 RISC-V. ${M.PO_BITS} bit rendah alamat (2<sup>${M.PO_BITS}</sup> = ${M.PAGE}) ialah ofset dalam halaman dan melalui tanpa berubah; ${M.VPN_BITS} bit atas ialah <b>nombor halaman maya</b>, yang dipetakan oleh <b>jadual halaman</b> kepada nombor halaman fizikal.</p>
      <p>${c(M.hex(M.VA))}: halaman ${c(M.hex(M.VPN, 5))}, ofset ${c(M.hex(M.PO, 3))}. Jadual memetakan halaman itu kepada ${c(M.hex(M.PPN, 5))} (andaian), menghasilkan ${c(M.hex(M.PA))}.</p>
      <p>Sistem pengendalian mengisi jadual, jadi atur cara terpencil: satu atur cara tidak boleh menamakan memori yang lain pun. Halaman yang tiada dalam memori menyebabkan <b>ralat halaman</b>, dan OS memuatkannya daripada storan. Jadual rata memerlukan 2<sup>${M.VPN_BITS}</sup> entri × ${M.PTE_BYTES} bait = ${M.FLAT_BYTES / 2 ** 20} MiB bagi setiap atur cara, jadi Sv32 menggunakan ${M.PT_LEVELS} peringkat jadual ${M.PT_ENTRIES} entri, dibina hanya di mana perlu.</p>
`,
    cam: { target: [ST.vm, 1.0, 0], az: 0, el: 4, dist: 46 }, lit: 'ptable', look: {}, scene: 'vm',
    fig: "Maya kepada fizikal",
  },
  {
    kicker: '7.8', title: "TLB", sub: "cache untuk terjemahan",
    body: `
      <p class="lede">Jadual halaman terletak dalam memori utama, jadi menterjemah setiap alamat akan menambah ${M.PT_LEVELS} bacaan memori pada setiap muatan, simpanan dan pengambilan. Itu menjadikan cache tidak berguna.</p>
      <p>Penyelesaiannya ialah satu lagi cache. <b>Penimbal sisi terjemahan</b> (TLB) menyimpan terjemahan terkini, nombor halaman kepada nombor halaman. Ia kecil (berpuluh hingga beberapa ribu entri) dan disemak pada setiap capaian, bersama cache L1.</p>
      <p>Oleh sebab sebuah halaman berukuran ${M.PAGE} bait, kelokalan lebih kuat bagi halaman berbanding blok cache: gelung merentasi tatasusunan menyentuh halaman yang sama seribu kali. Dalam rajah, TLB ${M.TLB_N} entri melayan aliran ${M.PAGES_TRACE.length} capaian ke empat halaman: ${M.TLB.hits} hit, dan ${M.PAGES_TRACE.length - M.TLB.hits} miss ialah penggunaan pertama setiap halaman. Atur cara sebenar mencatat kadar hit TLB melebihi 99%.</p>
      <p>Apabila TLB miss, perkakasan (atau OS) menelusuri jadual halaman dan mengisi semula TLB. Idea dalam bab ini, mencache dan menterjemah, membolehkan pemproses berpaip berjalan pada kelajuan penuh terhadap memori yang seratus kali lebih perlahan.</p>
`,
    cam: { target: [ST.tlb, 0.4, 0], az: 0, el: 4, dist: 46 }, lit: 'tlbt', look: {}, scene: 'tlb',
    fig: "Empat entri, dua belas capaian",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  levels: { text: "Hierarki memori (nombor tipikal).", facts: s => { const l = M.LEVELS[M.hierAt(at(s, 'hier')).k]; return [['level', l[0]], ['latency', l[1]], ['size', l[2]]]; } },
  array: { text: "Tatasusunan dijumlahkan perkataan demi perkataan.", facts: () => [['reads', M.ARR_N], ['misses', M.LOC_MISSES], ["kadar hit", pct(M.LOC_HIT)]] },
  blocks: { text: "Setiap miss membawa seluruh blok ke dalam cache.", facts: () => [['block', `${M.WORDS_PER_BLOCK} words`]] },
  addr: { text: "Alamat dipecahkan untuk cache.", facts: () => [['tag', `${M.TAG_BITS} bit = ${M.SPLIT.tag}`], ['index', `${M.IDX_BITS} bit = ${M.SPLIT.idx}`], ['offset', `${M.OFF_BITS} bit = ${M.SPLIT.off}`]] },
  dmcache: { text: "Cache dipetakan terus: bit sah, tag dan data dalam setiap set.", facts: () => [['sets', M.SETS], ['block', `${M.BLOCK} bytes`], ['capacity', `${M.CAP} bytes`]] },
  c_dm: { text: "Dipetakan terus: satu tempat bagi setiap blok.", facts: s => { const st = M.DM.steps[M.traceAt(at(s, 'dm'), 'dm').k]; return [['load', sh(st.a)], ['set', st.set], ['result', st.kind]]; } },
  c_assoc: { text: "Assosiatif set dua cara dengan LRU.", facts: s => { const st = M.SA.steps[M.traceAt(at(s, 'assoc'), 'assoc').k]; return [['load', sh(st.a)], ['set', st.set], ['result', st.kind]]; } },
  amat1: { text: "Satu peringkat cache.", facts: () => [["masa hit", M.A1.hit], ["kadar miss", M.A1.miss], ['penalty', M.A1.penalty], ['AMAT', M.AMAT1]] },
  amat2: { text: "Dua peringkat: penalti L1 ialah masa capaian L2.", facts: () => [["masa L2", M.L2_TIME], ['AMAT', M.AMAT2]] },
  wt: { text: "Tulis-tembus: memori ditulis pada setiap simpanan.", facts: () => [['stores', M.STORES], ["penulisan memori", M.WT_WRITES]] },
  wb: { text: "Tulis-balik: memori ditulis apabila blok kotor keluar.", facts: () => [['stores', M.STORES], ["penulisan memori", M.WB_WRITES]] },
  va: { text: "Alamat maya: nombor halaman dan ofset.", facts: () => [['page', M.hex(M.VPN, 5)], ['offset', M.hex(M.PO, 3)]] },
  ptable: { text: "Jadual halaman memetakan halaman maya kepada halaman fizikal.", facts: () => [["halaman maya", M.hex(M.VPN, 5)], ["halaman fizikal", M.hex(M.PPN, 5)]] },
  pa: { text: "Alamat fizikal: nombor halaman baharu, ofset sama.", facts: () => [['address', M.hex(M.PA)]] },
  vpns: { text: "Nombor halaman yang digunakan oleh atur cara, mengikut turutan.", facts: () => [['accesses', M.PAGES_TRACE.length]] },
  tlbt: { text: "TLB: terjemahan terkini.", facts: s => { const st = M.TLB.steps[M.tlbAt(at(s, 'tlb')).k]; return [['page', M.hex(st.v, 3)], ['result', st.hit ? 'hit' : 'miss']]; } },
};
