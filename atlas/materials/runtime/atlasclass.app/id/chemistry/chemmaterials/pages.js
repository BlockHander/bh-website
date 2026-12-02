// The chapter, page by page (IB Chemistry Structure 2.4, from models to materials): text on the left, and for the
// figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const S = k => M.SUBS.find(s => s.a + s.b === k);
const NaCl = S('NaCl'), AlCl = S('AlCl'), CuZn = S('CuZn');
const sol = k => M.SOLIDS.find(s => s.key === k);
const yes = b => b ? 'yes' : 'no';

export const PAGES = [
  {
    kicker: "Bab 10", title: "Dari model hingga material", sub: "ikatan pada segitiga, dan apa yang dibangunnya",
    body: `
      <p class="lede">Ikatan ionik, kovalen, dan logam adalah model, batas-batas yang diidealkan. Zat nyata berada di antara keduanya, dan letak sebuah zat menjelaskan bagaimana ia berperilaku sebagai material.</p>
      <p>Gambar adalah peta dari bagian di antara itu: <b>segitiga ikatan</b>. Tempat setiap zat ditemukan dari dua angka, rata-rata keelektronegatifan unsur-unsurnya dan selisih di antaranya. Penanda merah berjalan dari garam ke kuningan.</p>
      <p>Bab ini, untuk IB Chemistry, membaca segitiga itu, menghubungkan ikatan dengan sifat, lalu beralih ke dua jenis material yang dibuat dengan sengaja: aloi, yang mencampur logam, dan polimer, rantai panjang yang dibangun dari molekul kecil, melalui adisi dan (HL) melalui kondensasi.</p>`,
    cam: { target: [ST.tri + 0.2, 1.0, 0], az: 0, el: 6, dist: 29 }, lit: 'marker', look: {}, scene: 'tri',
    fig: "Segitiga ikatan",
  },
  {
    kicker: "Struktur 2.4 · IB Chemistry", title: "Segitiga ikatan", sub: "sebuah kontinum, bukan tiga kotak",
    body: `
      <p class="lede">Ikatan paling baik digambarkan sebagai sebuah kontinum. Ikatan ionik, kovalen, dan logam adalah tiga batasnya, dan sebagian besar zat berada di antaranya.</p>
      <ul><li><b>Ionik:</b> elektron dipindahkan; kisi ion. Unsur dengan keelektronegatifan sangat berbeda: logam dan nonlogam.</li>
      <li><b>Kovalen:</b> elektron dipakai bersama berpasangan antaratom. Nonlogam, dengan keelektronegatifan tinggi dan mirip.</li>
      <li><b>Logam:</b> elektron terdelokalisasi di atas kisi kation. Logam, dengan keelektronegatifan rendah dan mirip.</li></ul>
      <p><b>Segitiga ikatan</b> (segitiga van Arkel–Ketelaar) menempatkan zat biner dengan dua koordinat, keduanya dari keelektronegatifan χ kedua unsurnya:</p>
      <div class="eq">${tex(String.raw`\text{across: } \frac{\chi_a + \chi_b}{2} \qquad \text{up: } \Delta\chi = |\chi_a - \chi_b|`)}</div>
      <p>Sudut-sudutnya adalah titik ekstrem. Kiri bawah: sesium, unsur paling tidak elektronegatif (${f(M.TRI.lo, 1)}), ikatan logam murni. Kanan bawah: fluorin, yang paling elektronegatif (${f(M.TRI.hi, 1)}), ikatan kovalen murni pada F<sub>2</sub>. Di atas, sesium fluorida, selisih terbesar yang mungkin (${f(M.TOP[1], 1)}), yang paling ionik.</p>
      <p>Bergerak ke atas, ikatan makin ionik; sepanjang bagian bawah, ia berubah dari logam ke kovalen. Daerah-daerahnya berbaur satu sama lain: ikatan kovalen polar mengisi pita tengah. Garis pada gambar (ionik di atas Δχ ≈ ${f(M.ZONE.ionic, 1)}) hanya alat bantu baca.</p>`,
    cam: { target: [ST.tri + 0.2, 1.0, 0], az: 0, el: 6, dist: 29 }, lit: 'triangle', look: {}, scene: 'tri',
    fig: "Tiga batas, satu peta",
  },
  {
    kicker: "Struktur 2.4 · IB Chemistry", title: "Menempatkan sebuah zat", sub: "dua keelektronegatifan, satu titik",
    body: `
      <p class="lede">Untuk menempatkan senyawa biner, cari keelektronegatifan tiap unsur (buku data memberikannya sampai satu angka desimal), lalu cari rata-rata dan selisihnya.</p>
      <p><b>Contoh.</b> Natrium klorida: χ(Na) = ${f(M.EN.Na, 1)}, χ(Cl) = ${f(M.EN.Cl, 1)}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{average} &= \frac{${f(M.EN.Na, 1)} + ${f(M.EN.Cl, 1)}}{2} = ${f(NaCl.avg, 2)} \\ \Delta\chi &= ${f(M.EN.Cl, 1)} - ${f(M.EN.Na, 1)} = ${f(NaCl.d, 1)}\end{aligned}`)}</div>
      <p>Tinggi dalam segitiga: ionik.</p>
      <p><b>Contoh.</b> Aluminium klorida: rata-rata (${f(M.EN.Al, 1)} + ${f(M.EN.Cl, 1)})/2 = ${f(AlCl.avg, 2)}, Δχ = ${f(AlCl.d, 1)}. Sebuah logam dan nonlogam, namun letaknya di pita kovalen polar, dan memang AlCl<sub>3</sub> menyublim pada suhu rendah dan membentuk molekul Al<sub>2</sub>Cl<sub>6</sub>: ia berperilaku sebagai zat kovalen, bukan ionik.</p>
      <table class="data">
        <tr><th>zat</th><th>χ rata-rata</th><th>Δχ</th><th>daerah</th></tr>
        ${M.SUBS.map(s => `<tr><td>${s.f}</td><td>${f(s.avg, 2)}</td><td>${f(s.d, 1)}</td><td>${s.zone}</td></tr>`).join('')}
      </table>
      <p>Untuk sebuah unsur, selisihnya 0 dan ia berada di tepi bawah. Aloi seperti kuningan (${CuZn.f}) berada rendah di sebelah kiri: rata-rata ${f(CuZn.avg, 2)}, Δχ ${f(CuZn.d, 1)}, logam.</p>`,
    cam: { target: [ST.tri + 0.6, 1.0, 0], az: 0, el: 4, dist: 27 }, lit: 'marker', look: {}, scene: 'tri',
    fig: "Rata-rata ke samping, selisih ke atas",
  },
  {
    kicker: "Struktur 2.4 · IB Chemistry", title: "Sifat dari ikatan", sub: "mengapa garam melebur dan tembaga menghantar",
    body: `
      <p class="lede">Sifat sebuah material mengikuti ikatan dan strukturnya: apa yang menahan partikelnya, dan apakah ada sesuatu di dalamnya yang bebas membawa muatan.</p>
      <table class="data">
        <tr><th>zat</th><th>ikatan dan struktur</th><th>titik leleh (°C)</th><th>menghantar sebagai padatan</th><th>sebagai cairan</th></tr>
        ${M.SOLIDS.map(s => `<tr><td>${s.f}</td><td>${s.type}</td><td>${s.mp}</td><td>${yes(s.solid)}</td><td>${yes(s.liquid)}</td></tr>`).join('')}
      </table>
      <ul><li><b>Kovalen molekuler</b> (I<sub>2</sub>): ikatan kuat di dalam setiap molekul, gaya antarmolekul lemah di antaranya. Titik leleh rendah, mudah menguap; tidak ada ion atau elektron bebas, sehingga tidak menghantar.</li>
      <li><b>Ionik</b> (NaCl): tarik-menarik elektrostatik kuat di seluruh kisi. Titik leleh tinggi; rapuh. Ion tidak dapat bergerak dalam padatan, sehingga hanya menghantar ketika lebur atau terlarut.</li>
      <li><b>Logam</b> (Cu): kation dalam lautan elektron terdelokalisasi. Menghantar sebagai padatan dan sebagai cairan; dapat ditempa dan ditarik.</li>
      <li><b>Jaringan kovalen</b> (SiO<sub>2</sub>): setiap atom ditahan oleh ikatan kovalen kuat dalam satu struktur raksasa. Titik leleh sangat tinggi, keras, tidak larut, tidak menghantar.</li></ul>
      <p>Pada gambar, keempatnya dipanaskan bersama. Iodin melebur lebih dahulu pada ${sol('iodine').mp} °C, natrium klorida pada ${sol('salt').mp} °C (dan bola lampunya menyala: ion kini bebas bergerak), tembaga pada ${sol('copper').mp} °C (bola lampunya menyala sejak awal), dan silikon dioksida baru pada ${sol('silica').mp} °C.</p>
      <p>Material sering dipilih dengan cara ini: posisi dalam segitiga memprediksi sifat yang diperlukan suatu penerapan.</p>`,
    cam: { target: [ST.props, 0.4, 0], az: 4, el: 10, dist: 38 }, lit: 'salt', look: {}, scene: 'props',
    fig: "Empat zat padat yang dipanaskan bersama",
  },
  {
    kicker: "Struktur 2.4 · IB Chemistry", title: "Aloi", sub: "mencampur logam untuk mengubah sifatnya",
    body: `
      <p class="lede"><b>Aloi</b> adalah campuran logam dengan logam lain atau dengan nonlogam. Ikatan logam menyatukannya, lengkap dengan elektron terdelokalisasi, sehingga ia tetap menghantar; tetapi sifatnya berbeda dari logam murni.</p>
      <p>Pada logam murni, semua kation berukuran sama, tersusun dalam lapisan teratur. Gaya dapat membuat satu lapisan meluncur di atas lapisan lain tanpa memutus ikatan logam: logam dapat ditempa dan ditarik, tetapi lunak.</p>
      <p>Atom berukuran berbeda, dalam aloi, mengacaukan lapisan. Sebuah lapisan tidak lagi dapat meluncur mulus melewati lapisan berikutnya: dorongan yang sama hanya menggesernya sedikit. Jadi aloi biasanya <b>lebih keras dan lebih kuat</b> daripada logam utamanya. Sebagian juga lebih tahan korosi, dan banyak yang melebur pada rentang suhu, sering lebih rendah daripada logam murni.</p>
      <table class="data">
        <tr><th>aloi</th><th>terbuat dari</th><th>dipakai untuk</th></tr>
        ${M.ALLOYS.map(a => `<tr><td>${a.name}</td><td>${a.of}</td><td>${a.use}</td></tr>`).join('')}
      </table>
      <p>Atom yang ditambahkan dapat menggantikan sebagian atom logam itu sendiri (seng, jari-jari ${M.RAD.Zn} pm, untuk tembaga, ${M.RAD.Cu} pm, pada kuningan) atau, jika jauh lebih kecil, mengisi celah di antaranya (karbon, ${M.RAD.C} pm, di antara atom besi, ${M.RAD.Fe} pm, pada baja). Dengan cara mana pun lapisan kehilangan keteraturannya.</p>`,
    cam: { target: [ST.alloy, 0, 0], az: 0, el: 6, dist: 31 }, lit: 'alloy', look: {}, scene: 'alloy',
    fig: "Lapisan meluncur, lapisan tersangkut",
  },
  {
    kicker: "Struktur 2.4 · IB Chemistry", title: "Polimer", sub: "rantai panjang dari satuan berulang",
    body: `
      <p class="lede"><b>Polimer</b> adalah molekul yang sangat besar, makromolekul, yang dibangun dari banyak molekul kecil bernama <b>monomer</b> yang dihubungkan oleh ikatan kovalen. Bagian rantai yang berulang adalah <b>satuan berulang</b>.</p>
      <p>Polimer alami mencakup protein (dari asam amino), pati dan selulosa (dari glukosa), dan DNA. Polimer sintetis, yaitu plastik, mencakup poli(etena), PVC, nilon, dan poliester.</p>
      <p>Sampel polimer adalah campuran rantai dengan panjang berbeda, sehingga massa molekul relatifnya adalah rata-rata.</p>
      <p><b>Contoh.</b> Poli(etena) dibuat dari etena, C<sub>2</sub>H<sub>4</sub>, <i>M</i><sub>r</sub> = ${f(M.M_ETHENE, 2)}. Rantai dengan <i>M</i><sub>r</sub> = ${M.PE_MR.toLocaleString('en-US')} mengandung sekitar</p>
      <div class="eq">${tex(String.raw`n = \frac{${M.PE_MR}}{${f(M.M_ETHENE, 2)}} \approx ${(Math.round(M.PE_N / 100) * 100).toLocaleString('en-US').replace(',', '{,}')}\ \text{monomers}`)}</div>
      <p>Rantai panjang yang kusut dan saling ditahan oleh gaya antarmolekul memberi plastik sifat-sifatnya yang berguna: massa jenis rendah, kekuatan, kelenturan, ketahanan terhadap bahan kimia dan korosi, serta isolasi listrik.</p>
      <p>Kestabilan yang sama adalah masalah: sebagian besar polimer sintetis tidak dapat terurai secara hayati. Mereka bertahan berabad-abad di tempat pembuangan akhir dan lautan, dan membakarnya dapat melepaskan gas beracun. Mengurangi pemakaian, memakai ulang, dan mendaur ulangnya (dipilah menurut kode identifikasi resin) semuanya membantu.</p>`,
    cam: { target: [ST.chain, 0, 0], az: 0, el: 8, dist: 26 }, lit: 'chainP', look: {}, scene: 'chain',
    fig: "Monomer bergabung menjadi rantai",
  },
  {
    kicker: "Struktur 2.4 · IB Chemistry", title: "Polimer adisi", sub: "alkena membuka ikatan rangkapnya",
    body: `
      <p class="lede">Monomer dengan ikatan rangkap karbon–karbon dapat bergabung tanpa kehilangan atom. Ikatan π pada setiap C=C terbuka, dan elektronnya membentuk ikatan σ baru dengan monomer di sebelahnya: <b>polimerisasi adisi</b>.</p>
      <div class="eq">${tex(String.raw`n\,\text{CH}_2{=}\text{CH}_2 \longrightarrow \text{–}[\text{CH}_2\text{–CH}_2]_n\text{–}`)}</div>
      <p>Polimer tidak mengandung ikatan rangkap C=C: rantai ditahan oleh ikatan tunggal C–C, dan setiap atom monomer masih ada. Jadi satuan berulang memiliki atom yang sama, dan <i>M</i><sub>r</sub> yang sama, dengan monomer.</p>
      <table class="data">
        <tr><th>monomer</th><th>substituen X pada CH<sub>2</sub>=CHX</th><th>polimer</th><th>kegunaan</th></tr>
        ${M.MONOMERS.map(m => `<tr><td>${m.name}</td><td>${m.X}</td><td>${m.poly}</td><td>${m.use}</td></tr>`).join('')}
      </table>
      <p>Pada gambar, tiga molekul etena (atas) dan tiga molekul kloroetena (bawah) berpolimerisasi: setiap ikatan π (merah) terbuka, ikatan C–C memanjang dari ${f(1.34, 2)} Å menjadi ${f(1.54, 2)} Å, dan ikatan baru menghubungkan monomer.</p>`,
    cam: { target: [ST.add, 2.4, 0], az: 0, el: 6, dist: 19 }, lit: 'piBonds', look: {}, scene: 'add',
    fig: "Etena berpolimerisasi",
  },
  {
    kicker: "Struktur 2.4 · IB Chemistry", title: "Satuan berulang dan monomer", sub: "membaca polimer dari belakang",
    body: `
      <p class="lede">Satuan ulang polimer adisi panjangnya dua atom karbon, yaitu dua atom yang berikatan rangkap pada monomernya, lengkap dengan semua substituennya. Satuan ini digambar dalam tanda kurung siku dengan ikatan ke bagian rantai lainnya menembus kurung, dan subskrip <i>n</i>.</p>
      <p><b>Dari monomer ke polimer.</b> Gambar monomer dengan C=C mendatar dan substituen di atas dan di bawahnya. Ubah ikatan rangkap menjadi ikatan tunggal, tambahkan satu ikatan keluar dari tiap ujung, lalu beri tanda kurung.</p>
      <div class="eq">${tex(String.raw`n\,\text{CH}_2{=}\text{CHCl} \longrightarrow \text{–}[\text{CH}_2\text{–CHCl}]_n\text{–}`)}</div>
      <p><b>Dari polimer ke monomer.</b> Cari bagian rantai utama sepanjang dua karbon yang berulang, ambil bagian itu beserta substituennya, lalu kembalikan ikatan rangkap di antara kedua karbon. Rantai –CH<sub>2</sub>–CH(CH<sub>3</sub>)–CH<sub>2</sub>–CH(CH<sub>3</sub>)– berasal dari propena, CH<sub>2</sub>=CHCH<sub>3</sub>.</p>
      <p><b>Contoh.</b> Sebuah sampel PVC memiliki <i>M</i><sub>r</sub> rata-rata ${M.PVC_MR.toLocaleString('en-US')}. Kloroetena, C<sub>2</sub>H<sub>3</sub>Cl, memiliki <i>M</i><sub>r</sub> = ${f(M.M_VC, 2)}, sehingga tiap rantai rata-rata mengandung ${M.PVC_MR.toLocaleString('en-US')}/${f(M.M_VC, 2)} = ${f(M.PVC_N, 0)} satuan ulang.</p>
      <p>Substituen yang berbeda memberi sifat yang berbeda: ikatan C–Cl yang polar pada PVC menarik rantai tetangganya lebih kuat daripada tarikan antarrantai poli(etena), sehingga PVC lebih keras dan lebih kaku.</p>`,
    cam: { target: [ST.add, -2.6, 0], az: 0, el: 6, dist: 19 }, lit: 'repeat', look: {}, scene: 'add',
    fig: "Kloroetena berpolimerisasi",
  },
  {
    kicker: "Struktur 2.4 · IB Chemistry HL", title: "Polimer kondensasi: poliester", sub: "setiap ikatan melepaskan molekul kecil",
    body: `
      <p class="lede">Pada <b>polimerisasi kondensasi</b>, monomer dengan dua gugus fungsi masing-masing bergabung ujung ke ujung, dan setiap sambungan baru melepaskan molekul kecil, biasanya air (atau HCl, dari asil klorida).</p>
      <p>Setiap monomer harus punya gugus fungsi di <i>kedua</i> ujungnya, agar rantai dapat terus tumbuh ke dua arah.</p>
      <p>Sebuah <b>poliester</b> terbentuk dari <b>asam dikarboksilat</b> dan sebuah <b>diol</b>. –COOH pada asam dan –OH pada alkohol bereaksi: asam kehilangan OH, alkohol kehilangan H, dan keduanya lepas bersama sebagai air, sementara <b>ikatan ester</b> –COO– menyambung monomer-monomernya.</p>
      <div class="eq">${tex(String.raw`\text{HOOC–R–COOH} + \text{HO–R'–OH} \longrightarrow \text{–}[\text{OC–R–COO–R'–O}]_n\text{–} + 2n\,\text{H}_2\text{O}`)}</div>
      <p><b>Contoh.</b> PET, yang dipakai untuk botol minuman dan serat poliester, dibuat dari asam benzena-1,4-dikarboksilat (<i>M</i><sub>r</sub> ${f(M.TPA, 2)}) dan etana-1,2-diol (<i>M</i><sub>r</sub> ${f(M.DIOL, 2)}). Setiap satuan ulang terbentuk dengan melepaskan dua molekul air:</p>
      <div class="eq">${tex(String.raw`M_r(\text{unit}) = ${f(M.TPA, 2)} + ${f(M.DIOL, 2)} - 2(${f(M.M_WATER, 2)}) = ${f(M.PET_UNIT, 2)}`)}</div>
      <p>Berbeda dengan polimer adisi, satuan ulangnya memiliki atom lebih sedikit daripada monomer-monomer yang membentuknya.</p>`,
    cam: { target: [ST.cond, 1.6, 0], az: 0, el: 6, dist: 22 }, lit: 'water', look: {}, scene: 'cond',
    fig: "Ikatan ester, dan air",
  },
  {
    kicker: "Struktur 2.4 · IB Chemistry HL", title: "Poliamida dan hidrolisis", sub: "ikatan amida, dibuat dan diputus",
    body: `
      <p class="lede">Sebuah <b>poliamida</b> terbentuk dari asam dikarboksilat dan sebuah <b>diamina</b>. –COOH dan –NH<sub>2</sub> bereaksi, melepaskan air, membentuk <b>ikatan amida</b> –CONH–.</p>
      <div class="eq">${tex(String.raw`\text{HOOC–R–COOH} + \text{H}_2\text{N–R'–NH}_2 \longrightarrow \text{–}[\text{OC–R–CONH–R'–NH}]_n\text{–} + 2n\,\text{H}_2\text{O}`)}</div>
      <p><b>Contoh.</b> Nilon-6,6 dibuat dari asam heksanadioat (<i>M</i><sub>r</sub> ${f(M.ADIPIC, 2)}) dan heksana-1,6-diamina (<i>M</i><sub>r</sub> ${f(M.DIAMINE, 2)}); masing-masing memiliki enam atom karbon, dari situlah namanya. Satuan ulangnya memiliki <i>M</i><sub>r</sub> = ${f(M.ADIPIC, 2)} + ${f(M.DIAMINE, 2)} − 2(${f(M.M_WATER, 2)}) = ${f(M.NYLON_UNIT, 2)}, sehingga rantai ber-<i>M</i><sub>r</sub> ${M.NYLON_MR.toLocaleString('en-US')} mengandung sekitar ${f(M.NYLON_N, 0)} satuan.</p>
      <p>Ikatan hidrogen antara N–H pada satu rantai dan C=O pada rantai di sebelahnya membuat poliamida kuat: nilon untuk tali dan kain, Kevlar (dengan cincin benzena dalam rantainya) untuk rompi pelindung.</p>
      <p>Protein adalah poliamida alami: asam amino yang disambung oleh ikatan amida (peptida). Pati dan selulosa adalah polimer kondensasi dari glukosa.</p>
      <p>Kondensasi dapat dibalik. <b>Hidrolisis</b>, yaitu penambahan air pada setiap ikatan, biasanya dengan asam, basa, atau enzim, memecah poliester atau poliamida kembali menjadi monomernya. Gambar menjalankannya di akhir setiap putaran. Begitulah protein dicerna, dan itulah sebabnya polimer kondensasi lebih mudah terurai daripada polimer adisi.</p>`,
    cam: { target: [ST.cond, -3.2, 0], az: 0, el: 6, dist: 22 }, lit: 'links', look: {}, scene: 'cond',
    fig: "Ikatan amida, dibuat dan dihidrolisis",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const now = s => M.triNow(M.tOf(s, 'tri'));
export const PLATES = {
  triangle: { text: "Segitiga ikatan van Arkel–Ketelaar. Mendatar: keelektronegatifan rata-rata kedua unsur. Ke atas: selisihnya.", facts: () => [["kiri bawah", `Cs (χ ${f(M.TRI.lo, 1)}): logam`], ["kanan bawah", `F (χ ${f(M.TRI.hi, 1)}): kovalen`], ['top', `CsF (Δχ ${f(M.TOP[1], 1)}): ion`]] },
  ionicZone: { text: "Selisih keelektronegatifan yang besar: elektron berpindah, menghasilkan ion dalam kisi.", facts: () => [['roughly', `Δχ di atas ${f(M.ZONE.ionic, 1)}`]] },
  metalZone: { text: "Rata-rata rendah dan selisih kecil: dua logam, atau satu logam. Elektron terdelokalisasi di seluruh kisi kation.", facts: () => [['roughly', `rata-rata di bawah ${f(M.ZONE.split, 1)}, Δχ di bawah ${f(M.ZONE.cov, 1)}`]] },
  covZone: { text: "Rata-rata tinggi dan selisih kecil: nonlogam yang berbagi pasangan elektron.", facts: () => [['roughly', `rata-rata di atas ${f(M.ZONE.split, 1)}, Δχ di bawah ${f(M.ZONE.cov, 1)}`]] },
  subs: { text: "Tujuh zat, masing-masing diletakkan menurut kedua unsurnya.", facts: () => M.SUBS.map(s => [M.plain(s.f), `(${f(s.avg, 2)}, ${f(s.d, 1)}) ${s.zone}`]) },
  marker: { text: "Zat yang sedang ditunjuk penanda.", facts: s => { const S = now(s); return [['substance', `${S.name}, ${M.plain(S.f)}`], ["χ rata-rata", f(S.avg, 2)], ["Δχ", f(S.d, 1)], ['region', S.zone]]; } },
  ionModel: { text: "Batas ion: kation dan anion dalam kisi, ditahan oleh tarikan elektrostatik ke segala arah.", facts: () => [['example', "CsF, NaCl"]] },
  metalModel: { text: "Batas logam: kation dalam lautan elektron terdelokalisasi yang tidak dimiliki satu atom pun.", facts: () => [['example', "Cs, Na"]] },
  covModel: { text: "Batas kovalen: sepasang elektron yang dipakai bersama secara setara oleh dua atom yang identik.", facts: () => [['example', "F₂, Cl₂"]] },
  plate: { text: "Sebuah pelat pemanas di bawah keempat sampel, suhunya naik dan turun.", facts: s => [['temperature', `${M.heatT(M.tOf(s, 'props')).toFixed(0)} °C`]] },
  ...Object.fromEntries(M.SOLIDS.map(S => [S.key, { text: `${S.name[0].toUpperCase()}${S.name.slice(1)}: ${S.type}. Lampu menyala saat zat menghantarkan listrik.`, facts: s => { const T = M.heatT(M.tOf(s, 'props')); return [["titik leleh", `${S.mp} °C`], ['now', M.molten(S, T) > 0.5 ? 'liquid' : 'solid'], ["menghantar sekarang", yes(M.conducts(S, T))]]; } }])),
  force: { text: "Gaya yang sama pada lapisan atas kedua sampel.", facts: () => [] },
  pure: { text: "Logam murni: kation identik dalam lapisan teratur. Saat didorong, lapisan-lapisan itu bergeser satu sama lain dan ikatan logam terbentuk kembali: dapat ditempa dan ditarik.", facts: s => [['slide', `${M.slideAt(M.tOf(s, 'alloy')).toFixed(2)} atom`]] },
  alloy: { text: "Aloi: atom berukuran lain (biru) mengganggu lapisan, sehingga lapisan tidak mudah bergeser melewati satu sama lain. Lebih keras dan lebih kuat.", facts: s => [['slide', `${M.slideAt(M.tOf(s, 'alloy'), M.ALLOY.jam).toFixed(2)} atom`]] },
  chainP: { text: "Polimer: monomer yang disambung menjadi satu rantai panjang oleh ikatan kovalen.", facts: s => { const n = M.chainN(M.tOf(s, 'chain')); return [["monomer yang tergabung", `${n}`], ["Mr (sebagai poli(etena))", `${(n * M.M_ETHENE).toFixed(0)}`]]; } },
  pool: { text: "Monomer: molekul kecil (di sini etena, CH₂=CH₂) yang menunggu untuk bergabung ke dalam rantai.", facts: () => [["Mr etena", f(M.M_ETHENE, 2)]] },
  piBonds: { text: "Ikatan π pada setiap ikatan rangkap C=C. Pada polimerisasi adisi, ikatan ini putus, dan elektronnya membentuk ikatan baru antarmonomer.", facts: s => [["ikatan π tersisa", `${(100 * M.piLeft(M.tOf(s, 'add'))).toFixed(0)}%`]] },
  newBonds: { text: "Ikatan σ C–C baru yang menyambung tiap monomer dengan yang berikutnya.", facts: () => [["panjang C–C", "1.54 Å"], ["panjang C=C", "1.34 Å"]] },
  repeat: { text: "Satuan ulang: dua karbon dari satu monomer beserta substituennya, diberi tanda kurung, dengan ikatan ke rantai menembus kurung.", facts: () => [['poly(ethene)', '–[CH₂–CH₂]ₙ–'], ['PVC', '–[CH₂–CHCl]ₙ–']] },
  pe: { text: "Etena berpolimerisasi menjadi poli(etena).", facts: () => [["Mr monomer", f(M.M_ETHENE, 2)], ["Mr satuan berulang", f(M.M_ETHENE, 2)]] },
  pvc: { text: "Kloroetena (vinil klorida) berpolimerisasi menjadi PVC.", facts: () => [["Mr monomer", f(M.M_VC, 2)], ["Mr satuan berulang", f(M.M_VC, 2)]] },
  water: { text: "OH dari asam dan H dari alkohol atau amina lepas bersama sebagai molekul air: sebuah kondensasi.", facts: s => [["air yang dilepaskan", M.waterOut(M.tOf(s, 'cond')) > 0.3 ? 'yes' : "belum"], ["Mr air", f(M.M_WATER, 2)]] },
  links: { text: "Ikatan yang dibentuk kondensasi: ikatan ester –COO– pada poliester, ikatan amida –CONH– pada poliamida. Hidrolisis memutusnya kembali.", facts: s => [['link', M.condU(M.tOf(s, 'cond')) > 0.95 ? 'formed' : "tidak terbentuk"]] },
  ester: { text: "Asam dikarboksilat (abu-abu) dan diol (putih) membentuk ikatan ester.", facts: () => [["Mr satuan berulang PET", f(M.PET_UNIT, 2)]] },
  amide: { text: "Asam dikarboksilat (abu-abu) dan diamina (putih) membentuk ikatan amida.", facts: () => [["Mr satuan berulang nilon-6,6", f(M.NYLON_UNIT, 2)]] },
};
