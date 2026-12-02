// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and every program comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const neg = v => `${v}`.replace('-', '−');
const list = a => `[${a.map(neg).join(', ')}]`;
const pc = v => `${Math.round(v * 100)}%`;
const supN = n => `2<sup>${n}</sup>`;
const B = M.B2D, D = M.D2B, R = M.RLE, L = M.LOSSY, C = M.CORR, Mt = M.META, Cl = M.CLEAN, Bi = M.BIAS, F = M.FILTER, Ch = M.CHART, [PA, PB] = M.PASSES;
const b2dTable = `<table class="data"><tr><th>kedudukan</th>${M.PV(8).map((_, i) => `<td>${7 - i}</td>`).join('')}</tr>
  <tr><th>nilai tempat</th>${M.PV(8).map((pv, i) => `<td>${supN(7 - i)} = ${pv}</td>`).join('')}</tr>
  <tr><th>bit</th>${[...B.bits].map(b => `<td>${b}</td>`).join('')}</tr></table>`;
const d2bTable = `<table class="data"><tr><th>nilai tempat</th><th>baki</th><th>muat?</th><th>bit</th><th>baki selepas</th></tr>
  ${D.steps.map(s => `<tr><td>${s.pv}</td><td>${s.rem}</td><td>${s.fits ? 'yes' : 'no'}</td><td>${+s.fits}</td><td>${s.after}</td></tr>`).join('')}</table>`;
const N26 = 26, CA = M.fromBin(M.CMP.a), CB = M.fromBin(M.CMP.b), cmpPos = 7 - M.CMP.at;
const half = Math.floor(Bi.max / 2);

export const PAGES = [
  {
    kicker: "Bab 2", title: "Data", sub: "bit, pemampatan dan maklumat",
    body: `
      <p class="lede">Segala yang disimpan oleh komputer, nombor, nama, foto, lagu, pada dasarnya ialah satu corak bit.</p>
      <p>Sebuah <b>bit</b> (singkatan bagi <b>digit perduaan</b>) ialah 0 atau 1. Peranti pengkomputeran mewakili data secara <b>digital</b>: komponen paling asas bagi sebarang nilai ialah bit.</p>
      <p>Rajah ini mengira dalam perduaan. Setiap jubin ialah satu bit, bahagian kertas bagi 0 dan bahagian merah bagi 1, di bawah nilai tempatnya, ${M.PV(8).join(', ')}. Setiap langkah menambah 1: bit paling kanan terbalik, dan di mana-mana 1 bertukar menjadi 0, nombor bawa mengalir satu tempat ke kiri, seperti apabila ${M.toBin(7, 8)} (7) menjadi ${M.toBin(8, 8)} (8).</p>
      <p>Aturcara menyimpan nilai data dalam <b>pemboleh ubah</b>, dalam <b>senarai</b> item, atau sebagai <b>pemalar</b> yang berdiri sendiri, dan menghantarnya sebagai input kepada prosedur serta mendapatnya kembali sebagai output. Apa-apa pun bentuknya, nilai itu disimpan sebagai bit, dan aturcara menterjemahkannya ke bentuk yang boleh dibaca oleh manusia.</p>
      <p>Bab ini ialah Idea Besar 2 AP Computer Science Principles, Data, 17–22% daripada peperiksaan aneka pilihan: nombor perduaan (2.1), pemampatan data (2.2), pengekstrakan maklumat daripada data (2.3) dan penggunaan aturcara dengan data (2.4).</p>`,
    cam: { target: [ST.count, 0, 0], az: -10, el: 8, dist: 32 }, lit: 'tiles', look: {}, scene: 'count',
    fig: "Mengira dalam perduaan",
  },
  {
    kicker: '2.1', title: "Satu corak, banyak makna", sub: "bit dikumpulkan menjadi pengabstrakan",
    body: `
      <p class="lede">Sebuah <b>bait</b> ialah 8 bit. Dengan sendirinya, satu bait tidak bermakna apa-apa: maknanya bergantung pada apa yang dianggap oleh aturcara yang membacanya.</p>
      <p><b>Pengabstrakan</b> ialah proses mengurangkan kerumitan dengan menumpukan pada idea utama. Dengan menyembunyikan butiran yang tidak relevan kepada soalan yang dihadapi dan menghimpunkan butiran berkaitan yang berguna, pengabstrakan membolehkan anda memikirkan idea itu dan bukan bit-bitnya.</p>
      <p>Bit dikumpulkan untuk mewakili pengabstrakan, termasuk (tetapi tidak terhad kepada) <b>nombor</b>, <b>aksara</b> dan <b>warna</b>. Rajah ini membaca satu bait, <code>${M.BYTE.bits}</code>, dalam tiga cara:</p>
      <table class="data"><tr><th>dibaca sebagai</th><th>maknanya</th></tr>
        <tr><td>nombor perduaan</td><td>${M.BYTE.v}</td></tr>
        <tr><td>aksara (kod ASCII dan Unicode ${M.BYTE.v})</td><td>huruf ${M.BYTE.char}</td></tr>
        <tr><td>kecerahan piksel, 0 (hitam) hingga 255 (putih)</td><td>kelabu gelap</td></tr></table>
      <p>Jadi <b>jujukan bit yang sama boleh mewakili jenis data yang berbeza dalam konteks yang berbeza</b>. Imej berwarna lazimnya menyimpan tiga nombor sedemikian bagi setiap piksel, satu bagi merah, hijau dan biru: 3 bait, 24 bit.</p>`,
    cam: { target: [ST.abstr, 0.2, 0], az: -8, el: 8, dist: 34 }, lit: 'byte', look: {}, scene: 'abstr',
    fig: "Satu bait, tiga bacaan",
  },
  {
    kicker: '2.1', title: "Perduaan ke perpuluhan", sub: "nilai tempat, dinomborkan dari 0 di sebelah kanan",
    body: `
      <p class="lede">Asas nombor, termasuk perduaan dan perpuluhan, digunakan untuk mewakili data. <b>Perpuluhan</b> (asas 10) hanya menggunakan digit 0–9; <b>perduaan</b> (asas 2) hanya menggunakan 0 dan 1.</p>
      <p>Seperti dalam perpuluhan, <b>kedudukan</b> sesuatu digit menentukan nilainya: nilai angkanya ialah digit itu didarab dengan <b>nilai tempat</b> kedudukannya. Nilai tempat ialah asas dinaikkan kepada kuasa kedudukan, dan kedudukan dinomborkan dari <b>0 di sebelah paling kanan</b>, bertambah 1 ke kiri. Dalam perpuluhan, 305 = 3 × 10<sup>2</sup> + 0 × 10<sup>1</sup> + 5 × 10<sup>0</sup>.</p>
      <p>Dalam perduaan, setiap tempat bernilai dua kali ganda tempat di sebelah kanannya. Bagi <code>${B.bits}</code>:</p>
      ${b2dTable}
      <p>Tambahkan nilai tempat yang bitnya 1: ${B.terms.join(' + ')} = <b>${B.v}</b>. Bit 0 tidak menambah apa-apa. Rajah dibaca dari kiri ke kanan; setiap 1 menjatuhkan nilai tempatnya ke dalam jumlah.</p>`,
    cam: { target: [ST.b2d, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'b2dsum', look: {}, scene: 'b2d',
    fig: `${B.bits} dalam perpuluhan`,
  },
  {
    kicker: '2.1', title: "Perpuluhan ke perduaan", sub: "ambil nilai tempat terbesar yang muat",
    body: `
      <p class="lede">Untuk menulis nombor bulat positif dalam perduaan, bekerja dari nilai tempat terbesar ke bawah: jika nilai tempat itu muat dalam baki, tulis 1 dan tolaknya; jika tidak muat, tulis 0.</p>
      <p>Bagi ${D.v} dengan lapan bit:</p>
      ${d2bTable}
      <p>Jadi ${D.v} = <code>${D.bits}</code>: ${D.steps.filter(s => s.fits).map(s => s.pv).join(' + ')} = ${D.v}. Sifar di hadapan tidak mengubah apa-apa, maka <code>${D.bits}</code> dan <code>${D.bits.replace(/^0+/, '')}</code> ialah nombor yang sama.</p>
      <p>Kaedah kedua: bahagi dengan 2 berulang kali, dan baca baki dari yang terakhir ke yang pertama. ${D.div.map(d => `${d.n} ÷ 2 = ${d.q} b ${d.r}`).join('; ')}. Baca ke atas: <code>${D.div.map(d => d.r).reverse().join('')}</code>.</p>
      <p>Dalam rajah, palang biru ialah baki ${D.v}; setiap 1 memecahkan nilai tempatnya daripada palang itu dan menjadikan jubinnya merah.</p>`,
    cam: { target: [ST.d2b, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'd2brem', look: {}, scene: 'd2b',
    fig: `${D.v} dalam perduaan`,
  },
  {
    kicker: '2.1', title: "n bit, 2ⁿ nilai", sub: "dan membandingkan nombor perduaan",
    body: `
      <p class="lede">Satu bit mempunyai 2 corak. Setiap bit tambahan menggandakan bilangannya: setiap corak lama sekali dengan 0 di hadapan, dan sekali lagi dengan 1. Jadi <b><i>n</i> bit mempunyai 2<sup><i>n</i></sup> corak</b>.</p>
      <p>Rajah membinanya: ${[1, 2, 3, 4].map(n => n > 1 ? `${n} bits, ${M.VALUES(n)}` : `1 bit, ${M.VALUES(1)}`).join('; ')}. Satu bait mempunyai 2<sup>8</sup> = ${M.VALUES(8)} corak, iaitu nombor bulat 0 hingga ${M.VALUES(8) - 1}. Nombor <i>n</i> bit yang terbesar ialah semuanya 1: 2<sup><i>n</i></sup> − 1.</p>
      <p>Berapa bitkah yang diperlukan untuk memberi setiap satu daripada ${N26} huruf coraknya sendiri? 2<sup>${M.bitsFor(N26) - 1}</sup> = ${M.VALUES(M.bitsFor(N26) - 1)} terlalu sedikit; 2<sup>${M.bitsFor(N26)}</sup> = ${M.VALUES(M.bitsFor(N26))} mencukupi: <b>${M.bitsFor(N26)} bit</b>.</p>
      <p><b>Membandingkan dan menyusun.</b> Beri kedua-dua nombor bilangan bit yang sama (lapik dengan sifar di hadapan) dan imbas dari kiri. Kedudukan pertama yang berbeza menentukan: nombor yang mempunyai 1 di situ lebih besar, kerana satu nilai tempat itu bernilai lebih daripada semua tempat di sebelah kanannya digabungkan (2<sup><i>p</i></sup> &gt; 2<sup><i>p</i></sup> − 1).</p>
      <p><code>${M.CMP.a}</code> dan <code>${M.CMP.b}</code> mula berbeza pada kedudukan ${cmpPos}, tempat ${2 ** cmpPos}, yang mana yang pertama mempunyai 1: ${CA} &gt; ${CB}, apa-apa pun bit selepasnya.</p>`,
    cam: { target: [ST.double - 0.6, -0.4, 0], az: -8, el: 6, dist: 33 }, lit: 'patterns', look: {}, scene: 'double',
    fig: "Setiap bit menggandakan corak",
  },
  {
    kicker: '2.1', title: "Had bit yang tetap", sub: "limpahan dan ralat pembundaran",
    body: `
      <p class="lede">Dalam banyak bahasa pengaturcaraan, integer diwakili oleh bilangan bit yang tetap. Itu mengehadkan julat nilai integer dan pengiraan yang dilakukan ke atasnya, dan boleh menyebabkan <b>limpahan (overflow)</b> atau ralat lain.</p>
      <p>Pembilang dalam rajah (hipotesis) mempunyai ${M.REG.bits} bit: ia memuatkan 0 hingga ${M.REG.max}. Menambah 1 kepada ${M.REG.max} (<code>${M.toBin(M.REG.max, 4)}</code>) memerlukan bit kelima; nombor bawa tiada tempat untuk pergi, dan pembilang menunjukkan 0. Itulah limpahan.</p>
      <p>Bahasa lain menyediakan pengabstrakan yang saiz integernya hanya dihadkan oleh saiz memori komputer. <b>Bahasa pada helaian rujukan peperiksaan ialah salah satu daripadanya</b>: integernya tidak melimpah.</p>
      <p>Nombor nyata (dengan bahagian pecahan) juga disimpan dalam bilangan bit yang tetap, yang mengehadkan julat dan pengiraannya serta boleh menyebabkan <b>ralat pembundaran</b> dan ralat lain: <b>sesetengah nombor nyata hanya disimpan sebagai anggaran</b>. Dengan ${M.FRAC.bits} bit pecahan (rajah, hipotesis) hanya gandaan 1/${2 ** M.FRAC.bits} = ${M.FRAC.q} wujud; ${M.TENTH.x} disimpan sebagai ${M.TENTH.st}, tersasar sebanyak ${M.TENTH.err.toFixed(3)}.</p>
      <p>Bahasa sebenar menggunakan lebih banyak bit, maka ralatnya jauh lebih kecil tetapi tidak hilang: dalam banyak bahasa, <code>0.1 + 0.2</code> bernilai <code>${M.POINT3}</code>. Had julat tertentu bagi nombor nyata berada di luar skop kursus dan peperiksaan.</p>`,
    cam: { target: [ST.limits, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'reg', look: {}, scene: 'limits',
    fig: "Limpahan dan ralat pembundaran",
  },
  {
    kicker: '2.1', title: "Data analog, disampel", sub: "anggaran digital",
    body: `
      <p class="lede"><b>Data analog</b> mempunyai nilai yang berubah secara licin, bukan pada sela diskret, sepanjang masa: ton dan kenyaringan muzik, warna sebuah lukisan, kedudukan seorang pelari pecut semasa perlumbaan.</p>
      <p>Komputer menyimpan bit, jadi ia hanya dapat menganggarkan data analog. Menggunakan data digital untuk menganggarkan data analog dunia sebenar ialah contoh <b>pengabstrakan</b>.</p>
      <p>Data analog boleh dianggarkan dengan hampir tepat secara digital melalui <b>pensampelan</b>: mengukur nilai isyarat analog pada sela yang sekata, yang dipanggil <b>sampel</b>. Setiap sampel diukur untuk menentukan bit tepat yang diperlukan untuk menyimpannya.</p>
      <p>Rajah menyampel isyarat licin yang sama dua kali. Mula-mula ${PA.n} sampel, masing-masing dibundarkan kepada salah satu daripada ${PA.levels} aras (${PA.b} bit): ${PA.n} × ${PA.b} = ${PA.total} bit, tangga yang kasar. Kemudian ${PB.n} sampel pada ${PB.levels} aras (${PB.b} bit): ${PB.n} × ${PB.b} = ${PB.total} bit, dan tangga itu mengikuti lengkung dengan lebih rapat (jarak puratanya daripada isyarat berkurang sebanyak ${pc(1 - PB.err / PA.err)}).</p>
      <p>Lebih banyak sampel dan lebih banyak bit bagi setiap sampel memberikan anggaran yang lebih hampir, dan memerlukan lebih banyak bit untuk disimpan atau dihantar. Tiada bilangan sampel terhingga yang menjadikannya tepat.</p>`,
    cam: { target: [ST.sample, 0, 0], az: -8, el: 6, dist: 35 }, lit: 'samples', look: {}, scene: 'sample',
    fig: "Mensampel isyarat licin",
  },
  {
    kicker: '2.2', title: "Pemampatan tanpa kehilangan", sub: "lebih kecil, dan kembali dengan tepat",
    body: `
      <p class="lede"><b>Pemampatan data</b> boleh mengurangkan saiz (bilangan bit) data yang dihantar atau disimpan. Algoritma <b>tanpa kehilangan</b> biasanya dapat mengurangkannya sambil menjamin pembinaan semula data asal sepenuhnya.</p>
      <p>Baris dalam rajah mempunyai ${R.before} piksel, satu bait setiap satu: ${R.before} bait (hipotesis). <b>Pengekodan jarak larian</b> menyimpan setiap larian satu warna sebagai kiraan dan warna: <code>${R.code}</code>, ${R.runs.length} larian × 2 bait = ${R.after} bait.</p>
      <p>Penyahkodan menulis ${R.runs.map(r => `${r.n} ${M.COLOUR[r.c]}`).join(', ')}: tepat baris asal, piksel demi piksel. Tiada yang hilang, jadi <b>bit yang lebih sedikit tidak semestinya bermakna maklumat yang lebih sedikit</b>.</p>
      <p>Jumlah pengurangan saiz bergantung pada <b>jumlah lewahan</b> dalam data asal dan <b>algoritma pemampatan</b> yang digunakan. Larian yang panjang dimampatkan dengan baik. Baris yang menukar warna pada setiap piksel (<code>${R.alt.slice(0, 6)}…</code>) mempunyai ${R.alt.length} larian sepanjang 1: apabila dikodkan, ia mengambil ${R.altAfter} bait, lebih daripada ${R.alt.length} yang asalnya.</p>`,
    cam: { target: [ST.rle, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'runs', look: {}, scene: 'rle',
    fig: "Pengekodan jarak larian",
  },
  {
    kicker: '2.2', title: "Pemampatan dengan kehilangan", sub: "lebih kecil lagi, tetapi hanya anggaran",
    body: `
      <p class="lede">Algoritma <b>dengan kehilangan</b> boleh mengurangkan dengan ketara bilangan bit yang disimpan atau dihantar, tetapi hanya membenarkan pembinaan semula <b>anggaran</b> data asal.</p>
      <p>${L.v.length} piksel dalam rajah (kecerahan hipotesis, satu bait setiap satu) hanya menyimpan purata setiap pasangan: ${L.kept.length} bait, separuh daripada saiz asal. Penyahkodan memberi setiap piksel purata pasangannya: ${L.changed} daripada ${L.v.length} kembali berbeza, sehingga ${L.maxErr}. Bayang kelabu ialah yang asal, dan tiada apa dalam ${L.kept.length} bait itu yang dapat mengembalikannya: pasangan ${L.v[0]}, ${L.v[1]} dan ${L.kept[0]}, ${L.kept[0]} kedua-duanya mempunyai purata ${L.kept[0]}.</p>
      <p>Algoritma dengan kehilangan biasanya dapat mengurangkan bilangan bit <b>lebih banyak</b> daripada yang tanpa kehilangan. Pilihan bergantung pada keadaan:</p>
      <table class="data"><tr><th>apa yang paling penting</th><th>lazimnya dipilih</th></tr>
        <tr><td>kualiti, atau keupayaan membina semula yang asal dengan tepat (fail aturcara, dokumen teks)</td><td>tanpa kehilangan</td></tr>
        <tr><td>meminimumkan saiz data atau masa penghantaran (penstriman video melalui sambungan perlahan)</td><td>dengan kehilangan</td></tr></table>`,
    cam: { target: [ST.lossy, 0.4, 0], az: -8, el: 6, dist: 33 }, lit: 'approx', look: {}, scene: 'lossy',
    fig: "Memuratakan pasangan piksel",
  },
  {
    kicker: '2.3', title: "Maklumat daripada data", sub: "corak, dan apa yang tidak dibuktikannya",
    body: `
      <p class="lede"><b>Maklumat</b> ialah himpunan fakta dan corak yang diekstrak daripada data. Data memberi peluang untuk mengenal pasti aliran, membuat kaitan dan menangani masalah.</p>
      <p>Rajah memplot ${C.n} hari hipotesis di sebuah pekan tepi pantai: aiskrim yang dijual berbanding kes kulit terbakar. Apabila satu meningkat, begitu juga yang lain: <b>korelasi</b> yang kuat (pekali korelasi <i>r</i> = ${C.r.toFixed(2)}; 1 ialah garis lurus yang sempurna).</p>
      <p>Aiskrim tidak menyebabkan kulit terbakar. Warnakan hari mengikut suhu dan sebabnya jelas: ${C.hotN} hari panas (merah, ${C.hot} °C atau lebih) membawa lebih banyak aiskrim dan lebih banyak cahaya matahari. <b>Korelasi yang ditemui dalam data tidak semestinya menunjukkan wujudnya hubungan sebab-akibat</b>; kajian tambahan diperlukan untuk memahami sifat sebenar hubungan itu.</p>
      <p>Di sini rekod jualan sahaja tidak dapat menunjukkannya. Selalunya satu sumber tidak mengandungi data yang diperlukan untuk membuat kesimpulan, dan data daripada beberapa sumber (jualan, lawatan klinik, rekod cuaca) mesti <b>digabungkan</b>.</p>`,
    cam: { target: [ST.corr, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'points', look: {}, scene: 'corr',
    fig: "Berkorelasi, bukan sebab-akibat",
  },
  {
    kicker: '2.3', title: "Metadata", sub: "data tentang data",
    body: `
      <p class="lede"><b>Metadata</b> ialah data tentang data. Foto itu ialah data; metadatanya mungkin termasuk tarikh ia dicipta, saiz failnya, dimensinya dan tegnya.</p>
      <p><b>Perubahan dan pemadaman yang dibuat pada metadata tidak mengubah data primer.</b> Dalam rajah, teg “matahari terbenam” dipadam; tidak satu pun daripada ${Mt.w * Mt.h} piksel berubah.</p>
      <p>Metadata digunakan untuk <b>mencari, menyusun dan mengurus</b> maklumat: pustaka foto boleh menyenaraikan setiap foto yang diambil pada ${Mt.date}, atau setiap foto yang bertanda “pantai”, tanpa melihat satu piksel pun. Metadata meningkatkan penggunaan data yang berkesan dengan menyediakan maklumat tambahan, dan membolehkan data distrukturkan dan disusun.</p>
      <p>Dalam peperiksaan, sesuatu senario memberikan data dan metadata yang dikumpulkan serta bertanya apa yang boleh ditemui. Tanya apa yang direkodkan oleh setiap medan. Pustaka yang hanya ada tarikh dan teg boleh menjawab “berapa banyak foto diambil pada bulan Jun?” tetapi tidak “di manakah foto ini diambil?”: tiada medan yang merekodkan tempat.</p>`,
    cam: { target: [ST.meta, 0.2, 0], az: -8, el: 6, dist: 33 }, lit: 'tag', look: {}, scene: 'meta',
    fig: "Sekeping foto dan metadatanya",
  },
  {
    kicker: '2.3', title: "Membersihkan data", sub: "seragam, tanpa mengubah makna",
    body: `
      <p class="lede">Set data menimbulkan cabaran tanpa mengira saiznya: keperluan untuk <b>membersihkan</b> data, data yang <b>tidak lengkap</b>, data yang <b>tidak sah</b>, dan keperluan untuk <b>menggabungkan</b> sumber data. Keupayaan memproses data bergantung pada keupayaan pengguna dan alat mereka.</p>
      <p>Bergantung pada cara data dikumpulkan, data mungkin tidak seragam. Apabila pengguna menaip dalam medan terbuka, cara mereka menyingkat, mengeja atau menggunakan huruf besar berbeza-beza antara pengguna. Borang pendaftaran dalam rajah (hipotesis) mempunyai ${Cl.before} ejaan berbeza bagi ${Cl.after} bandar.</p>
      <p><b>Pembersihan</b> menjadikan data seragam tanpa mengubah maknanya, dengan menggantikan semua singkatan, ejaan dan penggunaan huruf besar yang setara dengan perkataan yang sama: ${Cl.changed} entri ditulis semula, dan ${Cl.before} ejaan menjadi ${Cl.after}. Kini aturcara yang mengira pendaftaran bagi setiap bandar mengira dengan betul.</p>
      <p>Pembersihan tidak dapat mereka apa yang tiada. Satu baris tiada umur (tidak lengkap) dan satu lagi memberi ${Cl.rows.find(r => Cl.flag(r) === 'invalid')[1]} (tidak sah); kedua-duanya ditandakan, untuk disemak atau ditinggalkan daripada analisis, bukan diteka.</p>`,
    cam: { target: [ST.clean, -0.2, 0], az: -8, el: 6, dist: 33 }, lit: 'table', look: {}, scene: 'clean',
    fig: "Membersihkan borang medan terbuka",
  },
  {
    kicker: '2.3', title: "Bias dan skala", sub: "lebih banyak data tidak bermakna data yang lebih baik",
    body: `
      <p class="lede">Masalah <b>bias</b> sering timbul daripada jenis atau sumber data yang dikumpulkan. <b>Bias tidak dihapuskan hanya dengan mengumpulkan lebih banyak data.</b></p>
      <p>Tinjauan pendapat dalam rajah (hipotesis) hanya mencapai bahagian kiri populasi, katakan pembaca satu laman web. Dalam seluruh populasi, ${pc(Bi.pop)} berpendapat merah. Selepas ${half} jawapan, tinjauan itu menyatakan ${pc(M.biasShare(half))}; selepas ${Bi.max}, ${pc(M.biasShare(Bi.max))}. Jawapan digandakan, gambaran salah yang sama, kerana setiap jawapan datang daripada sumber tidak mewakili yang sama.</p>
      <p>Saiz masih penting: saiz sesuatu set data menjejaskan jumlah maklumat yang boleh diekstrak daripadanya. Tetapi <b>set data yang besar sukar diproses menggunakan satu komputer</b> dan mungkin memerlukan <b>sistem selari</b>, iaitu banyak pemproses yang mengerjakan bahagian data serentak.</p>
      <p><b>Kebolehskalaan</b> sistem ialah pertimbangan penting apabila bekerja dengan set data, kerana kapasiti pengiraan sesebuah sistem menjejaskan cara set data boleh diproses dan disimpan.</p>`,
    cam: { target: [ST.bias, -0.2, 0], az: -8, el: 8, dist: 32 }, lit: 'reach', look: {}, scene: 'bias',
    fig: "Tinjauan pendapat yang hanya mencapai sebahagian",
  },
  {
    kicker: '2.4', title: "Menapis dan mengubah", sub: "aturcara yang memproses senarai",
    body: `
      <p class="lede">Aturcara boleh digunakan untuk memproses data bagi memperoleh maklumat. <b>Alat carian</b> berguna untuk mencari maklumat dengan cekap, dan <b>sistem penapisan data</b> ialah alat penting untuk mencari maklumat dan mengenal pasti corak dalam data.</p>
      <p><b>Penapisan</b> hanya mengekalkan elemen yang memenuhi sesuatu syarat, seperti mengekalkan nombor positif sahaja daripada senarai, atau pelajar yang mendaftar untuk band sahaja:</p>
      ${code(M.FILTER_CODE)}
      <p>Rajah melarikannya dengan baris yang sedang berjalan berwarna merah. Setiap <code>n</code> diuji; hanya yang <code>n &gt; 0</code> ditambah. <code>positives</code> berakhir sebagai ${list(F.out)}; 0 tidak dikekalkan, kerana <code>0 &gt; 0</code> ialah false.</p>
      <p><b>Pengubahan</b> mengubah setiap elemen, seperti menggandakan setiap elemen dalam senarai, atau menambah e-mel ibu bapa pada setiap rekod pelajar. Dengan <code>doubled ← []</code> dahulu:</p>
      ${code(M.DOUBLE_CODE)}
      <p><code>doubled</code> berakhir sebagai ${list(F.doubled)}. Pemahaman boleh datang daripada menterjemah dan mengubah data, dan <b>corak boleh muncul apabila data diubah</b> menggunakan aturcara. Pengaturcara juga menggunakan aturcara untuk menapis dan membersihkan data.</p>`,
    cam: { target: [ST.filter - 0.1, 0.4, 0], az: -6, el: 4, dist: 37 }, lit: 'data', look: {}, scene: 'filter',
    fig: "Menapis senarai",
  },
  {
    kicker: '2.4', title: "Menggabung dan memvisualisasikan", sub: "satu nombor daripada banyak nombor, dan satu carta",
    body: `
      <p class="lede"><b>Menggabungkan atau membandingkan</b> data mengurangkan banyak nilai kepada satu jawapan: menjumlahkan senarai nombor, atau mencari pelajar yang GPA-nya tertinggi. <b>Visualisasi</b> menunjukkan set data sebagai carta, graf atau perwakilan visual yang lain.</p>
      <p>Sebuah kelab merekodkan pendaftaran selama ${Ch.weeks.length} minggu (hipotesis): <code>signups ← ${list(Ch.weeks)}</code>.</p>
      ${code(M.CHART_CODE)}
      <p>Ia memaparkan <code>${Ch.total} ${Ch.most}</code>: ${Ch.weeks.length} minggu, ${Ch.total} pendaftaran keseluruhannya, ${Ch.most} pada minggu terbaik. <code>most</code> bermula pada <code>signups[1]</code>, nilai pertama, bukan 0, jadi ia masih berfungsi walaupun setiap nilai negatif. Semasa ia berjalan, rajah melukis setiap minggu sebagai palang: carta terbentuk apabila data dibaca.</p>
      <p>Jadual, gambar rajah, teks dan alat visual lain boleh digunakan untuk menyampaikan pemahaman dan pengetahuan yang diperoleh daripada data. Aturcara seperti <b>hamparan</b> membantu menyusun dan mencari aliran dalam maklumat dengan cekap.</p>
      <p>Aturcara digunakan secara <b>lelaran dan interaktif</b>: lihat carta, tanya soalan baharu, tapis atau ubah sekali lagi. Menggabungkan sumber data, <b>pengelompokan</b> data (mengumpulkan item yang serupa) dan <b>pengelasan</b> data (menyusun item ke dalam kategori) ialah sebahagian daripada penggunaan aturcara untuk memperoleh pemahaman dan pengetahuan daripada data.</p>`,
    cam: { target: [ST.chart - 0.5, 0, 0], az: -6, el: 4, dist: 38 }, lit: 'bars', look: {}, scene: 'chart',
    fig: "Jumlah, yang terbanyak, dan satu carta",
  },
];

export const PLATES = {
  rail: { text: "Dalam perduaan, setiap kedudukan bernilai dua kali ganda kedudukan di sebelah kanannya: 2<sup>0</sup> = 1 di sebelah kanan, hingga 2<sup>7</sup> = 128 di sebelah kiri satu bait.", facts: () => [['places', M.PV(8).join(', ')], ["jumlah kelapan-lapannya", M.VALUES(8) - 1]] },
  tiles: { text: "Lapan bit, satu bait. Semasa mengira ke atas, bit paling kanan terbalik pada setiap langkah; 1 yang bertukar menjadi 0 membawa ke tempat seterusnya, maka nombor bawa mengalir ke kiri.", facts: s => { const c = M.countAt(M.U(s, 'count')); return [['bits', M.toBin(c.v, 8)], ['value', c.v], ["bit yang terbalik", [...M.toBin(c.v ^ c.prev, 8)].filter(b => b === '1').length]]; } },
  value: { text: "Nilai perpuluhan ialah jumlah nilai tempat yang bitnya 1: data yang sama, diterjemahkan untuk dibaca oleh manusia.", facts: s => { const c = M.countAt(M.U(s, 'count')); return [['binary', M.toBin(c.v, 8)], ['decimal', c.v]]; } },
  byte: { text: "Lapan bit. Corak itu sendiri tidak memberitahu sama ada ia nombor, huruf atau warna: aturcara yang membacanya yang menentukan.", facts: () => [['bits', M.BYTE.bits], ['bytes', 1]] },
  asnum: { text: "Dibaca dengan nilai tempat perduaan, bait itu ialah nombor bulat.", facts: () => [['value', `${M.PV(8).filter((_, i) => M.BYTE.bits[i] === '1').join(' + ')} = ${M.BYTE.v}`]] },
  aschar: { text: "Kod aksara memberi setiap aksara satu nombor. Dalam ASCII, dan dalam Unicode yang memperluaskannya, kod bagi huruf besar A ialah 65.", facts: () => [['code', M.BYTE.v], ['character', M.BYTE.char]] },
  ascol: { text: "Dibaca sebagai kecerahan dari 0 (hitam) hingga 255 (putih), bait itu ialah satu piksel kelabu. Piksel berwarna lazimnya menggunakan tiga bait: merah, hijau dan biru.", facts: () => [['brightness', `${M.BYTE.v} daripada 255`]] },
  b2dbits: { text: "Nombor perduaan yang sedang ditukar. Kedudukan dinomborkan dari 0 di sebelah kanan.", facts: () => [['bits', B.bits], ["bit 1", B.terms.length]] },
  reader: { text: "Satu kedudukan pada satu masa: bit didarab nilai tempatnya. Bit 0 tidak menyumbang apa-apa.", facts: s => { const c = M.scanAt(M.U(s, 'b2d')); return c.i >= 0 && c.i < 8 ? [['position', 7 - c.i], ["nilai tempat", M.PV(8)[c.i]], ['bit', B.bits[c.i]]] : [['position', '—']]; } },
  b2dsum: { text: "Nilai perpuluhan: nilai tempat bit 1, dijumlahkan.", facts: s => { const c = M.scanAt(M.U(s, 'b2d')); return [["jumlah setakat ini", M.b2dSum(c.i, c.p)], ['final', B.v]]; } },
  d2bbits: { text: "Bit yang sedang ditulis, dari nilai tempat terbesar ke bawah.", facts: s => { const c = M.scanAt(M.U(s, 'd2b')); return [["ditulis setakat ini", D.bits.slice(0, Math.max(0, Math.min(8, c.i + (c.p > 0.6 ? 1 : 0))))], ['result', D.bits]]; } },
  d2brem: { text: "Apa yang masih perlu ditulis. Setiap nilai tempat yang muat ditolak daripadanya; apabila ia mencapai 0, setiap bit yang tinggal ialah 0.", facts: s => { const c = M.scanAt(M.U(s, 'd2b')); return [['remaining', M.d2bRem(c.i, c.p)], ["bermula pada", D.v]]; } },
  patterns: { text: "Setiap corak 1, 2, 3 dan 4 bit. Setiap lajur ialah lajur sebelumnya dua kali, sekali dengan 0 di hadapan dan sekali dengan 1, maka bilangannya berganda.", facts: () => [1, 2, 3, 4].map(n => [n > 1 ? `${n} bits` : "1 bit", `${M.VALUES(n)} patterns`]) },
  reg: { text: `Pembilang hipotesis dengan ${M.REG.bits} bit yang tetap: nilai 0 hingga ${M.REG.max}, tidak lebih.`, facts: s => { const r = M.regAt(M.U(s, 'limits')); return [['bits', M.toBin(r.v, 4)], ['value', r.v], ['largest', M.REG.max]]; } },
  nobit: { text: `${M.REG.max} + 1 = ${M.REG.max + 1} memerlukan bit kelima. Tiada bit itu, maka nombor bawa hilang dan pembilang menunjukkan 0: limpahan (overflow).`, facts: () => [[`${M.REG.max} + 1 memerlukan`, `${M.toBin(M.REG.max + 1, 5)} (5 bit)`], ['stored', M.toBin(0, 4)]] },
  fline: { text: `Dengan ${M.FRAC.bits} bit pecahan, hanya gandaan ${M.FRAC.q} yang dapat disimpan, iaitu tanda tera.`, facts: () => [['step', M.FRAC.q], ["nilai dari 0 hingga 1", 2 ** M.FRAC.bits + 1]] },
  ftrue: { text: "Nombor nyata yang hendak kita simpan.", facts: s => [["nilai sebenar", M.fracX(M.U(s, 'limits')).toFixed(4)]] },
  fstored: { text: "Nilai terdekat yang dapat dimuatkan oleh bit. Jurangnya ialah ralat pembundaran.", facts: s => { const x = M.fracX(M.U(s, 'limits')); return [['stored', M.stored(x).toFixed(3)], ["ralat pembundaran", Math.abs(M.stored(x) - x).toFixed(4)]]; } },
  wave: { text: "Isyarat analog: nilainya berubah secara licin, tanpa langkah.", facts: () => [['kind', 'analog']] },
  samples: { text: "Sampel: isyarat diukur pada sela yang sekata, masing-masing dibundarkan kepada aras terdekat yang dibenarkan oleh bit. Tangga itu ialah anggaran digital.", facts: s => { const P = M.PASSES[M.sampleAt(M.U(s, 'sample')).k]; return [['samples', P.n], ["bit setiap sampel", P.b], ['levels', P.levels], ["jumlah bit", P.total]]; } },
  scanner: { text: "Pensampel mengambil satu ukuran bagi setiap sela, pada langkah yang sekata.", facts: s => { const P = M.PASSES[M.sampleAt(M.U(s, 'sample')).k]; return [['interval', `1/${P.n} daripada isyarat`]]; } },
  row: { text: `${R.before} piksel, satu bait setiap satu (hipotesis). Larian panjang satu warna ialah lewahan yang dapat dibuang oleh pemampatan.`, facts: () => [['pixels', R.before], ['bytes', R.before]] },
  runs: { text: "Setiap larian disimpan sebagai kiraan dan warna. Penyahkodan mengulang setiap warna sebanyak kiraannya: tepat baris asal.", facts: () => [['encoded', R.code], ['bytes', R.after], ['lossless', 'yes']] },
  lbase: { text: "Piksel dalam satu baris; ketinggian palang ialah kecerahan piksel.", facts: () => [['pixels', L.v.length]] },
  orig: { text: "Kecerahan asal, disimpan di sini hanya sebagai bayang kelabu untuk dibandingkan. Data termampat tidak lagi menyimpannya.", facts: () => [['values', L.v.join(', ')]] },
  approx: { text: "Satu purata disimpan bagi setiap pasangan; apabila dinyahkod, kedua-dua piksel dalam sepasang mendapat purata itu.", facts: () => [['stored', L.kept.join(', ')], ['bytes', `${L.v.length} → ${L.kept.length}`], ["piksel berubah", L.changed], ["perubahan terbesar", L.maxErr]] },
  points: { text: `${C.n} hari hipotesis. Hari merah ialah ${C.hot} °C atau lebih panas, hari biru lebih sejuk.`, facts: s => [["hari ditunjukkan", M.corrAt(M.U(s, 'corr')).k], ["hari panas", C.hotN]] },
  trend: { text: "Aliran: lebih banyak aiskrim, lebih banyak kulit terbakar. Satu korelasi, bukan sebab: kepanasan yang mendorong kedua-duanya.", facts: () => [['r', C.r.toFixed(2)]] },
  image: { text: "Data primer: piksel foto itu.", facts: () => [['pixels', Mt.w * Mt.h], ["data piksel", `${Mt.bytes} bait (3 bagi setiap piksel)`]] },
  tag: { text: "Data tentang foto itu: nama, tarikh, saiz dan tegnya. Menyunting atau memadamnya tidak mengubah piksel.", facts: s => [['tags', M.metaAt(M.U(s, 'meta')).edit < 0.5 ? Mt.tags0 : Mt.tags1], ["piksel berubah", 0]] },
  table: { text: "Entri yang ditaip dalam medan terbuka: bandar yang sama dieja, disingkat dan ditulis dengan huruf besar dalam beberapa cara.", facts: s => { const n = Math.min(Cl.rows.length, Math.floor(M.cleanAt(M.U(s, 'clean')).done + 0.5)); return [["baris dibersihkan", `${n} of ${Cl.rows.length}`], ["ejaan sebelum ini", Cl.before], ['after', Cl.after]]; } },
  flags: { text: "Nilai yang tiada (tidak lengkap) dan nilai yang mustahil (tidak sah). Pembersihan menandakannya; ia tidak mereka nilai.", facts: () => Cl.rows.filter(r => Cl.flag(r)).map(r => [r[0], `umur “${r[1]}”: ${Cl.flag(r)}`]) },
  sweep: { text: "Proses pembersihan menggantikan setiap ejaan yang setara dengan satu perkataan piawai. Maknanya tidak berubah.", facts: () => [["entri ditulis semula", Cl.changed]] },
  pop: { text: "Seluruh populasi (hipotesis). Setiap titik ialah seorang; merah dan biru ialah dua pendapat.", facts: () => [['people', Bi.dots.length], ['red', pc(Bi.pop)]] },
  reach: { text: "Satu-satunya orang yang dapat dicapai oleh tinjauan pendapat. Walau berapa ramai antara mereka yang menjawab, sampelnya datang daripada sumber yang sama, maka biasnya kekal.", facts: s => { const n = M.biasAt(M.U(s, 'bias')).n; return [['answers', n], ["merah dalam jawapan", n ? pc(M.biasShare(n)) : '—'], ["merah dalam populasi", pc(Bi.pop)]]; } },
  data: { text: "Senarai yang ditapis. FOR EACH melawat itemnya mengikut tertib, dari pertama hingga terakhir.", facts: s => { const a = M.filterAt(M.U(s, 'filter')); return [['data', list(F.data)], ['n', a.i >= 0 ? neg(F.data[a.i]) : '—']]; } },
  out: { text: "Hasilnya: hanya item yang n > 0 bernilai true, mengikut tertib asalnya.", facts: s => [['positives', list(F.out.slice(0, M.filterAt(M.U(s, 'filter')).n))]] },
  nvar: { text: "Pemboleh ubah gelung: setiap item data bergilir-gilir, salinan nilainya.", facts: s => { const a = M.filterAt(M.U(s, 'filter')); return [['n', a.i >= 0 ? neg(F.data[a.i]) : '—']]; } },
  bars: { text: "Carta: satu palang bagi setiap minggu, dilukis apabila aturcara membaca setiap nilai.", facts: s => [["minggu dilukis", Math.floor(M.chartAt(M.U(s, 'chart')).bars)], ['data', list(Ch.weeks)]] },
  most: { text: "Nilai terbesar yang dilihat setakat ini. Setiap nilai baharu dibandingkan dengannya dan menggantikannya jika lebih besar.", facts: s => [['most', Ch.weeks[M.chartAt(M.U(s, 'chart')).best]]] },
  vars: { text: "total menambah setiap nilai; most mengekalkan yang terbesar. Dua cara menggabungkan banyak nilai menjadi satu.", facts: s => { const a = M.chartAt(M.U(s, 'chart')); return [['total', a.total], ['most', Ch.weeks[a.best]]]; } },
};
