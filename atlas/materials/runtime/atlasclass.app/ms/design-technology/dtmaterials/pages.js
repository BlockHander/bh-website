// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, D = M.DENS, R = M.ROD, C = M.CONC, S = M.STIFF, P = M.PAN, W = M.WIRE;
const cap = s => s[0].toUpperCase() + s.slice(1);
const [ST_T, AL_T, CF_T] = M.TUBES;
const strain = E => f(M.SIG / E, 2);

export const PAGES = [
  {
    kicker: "Bab 3", title: "Bahan", sub: "sifat, kelas dan pemilihan",
    body: `
      <p class="lede">Setiap produk ialah pilihan bahan. Rangka basikal, mug, sarung telefon dan baju masing-masing menggunakan bahan yang dipilih mengikut apa yang perlu dilakukannya, berapa kosnya dan apa yang berlaku kepadanya kemudian.</p>
      <p>Pereka bentuk mengelaskan bahan kepada beberapa <b>kelas</b>: logam, polimer, seramik, komposit, kayu, tekstil dan bahan pintar. Dalam setiap kelas, ahlinya berkongsi struktur, dan oleh itu berkongsi sekeluarga sifat.</p>
      <p>Bab ini mengukur sifat-sifat itu seperti makmal bahan melakukannya: <b>ketumpatan</b>, <b>kekuatan</b>, <b>kekakuan</b>, <b>keliatan</b>, <b>kekerasan</b> dan <b>kekonduksian</b>, masing-masing dengan contoh yang diselesaikan. Kemudian ia menggunakannya untuk <b>memilih</b> bahan bagi sesuatu produk, dengan carta sifat yang meletakkan setiap kelas dalam satu halaman, dan menimbang hasilnya terhadap kos, ketersediaan dan kelestarian.</p>`,
    cam: { target: [ST.classes, 1.4, 0], az: 0, el: 20, dist: 66 }, lit: 'classmark', look: {}, scene: 'classes',
    fig: "Tujuh kelas bahan",
  },
  {
    kicker: "A3.1 · IB Teknologi Reka Bentuk", title: "Kelas bahan", sub: "logam, polimer, seramik, komposit, kayu, tekstil",
    body: `
      ${tbl(['class', 'examples', "sifat lazim"], [
        ["<b>logam</b>", "ferus: keluli lembut, keluli nirkarat, besi tuang; bukan ferus: aluminium, kuprum, titanium; aloi seperti loyang", "kuat, kaku, liat, mulur; mengalirkan haba dan elektrik"],
        ["<b>polimer</b>", "termoplastik: PP, PET, ABS, PLA, akrilik; termoset: epoksi, melamina, resin poliester", "ringan, murah untuk diacu, penebat; kekakuan rendah"],
        ["<b>seramik</b>", "tembikar, kaca, alumina, konkrit", "keras, kaku, tahan haba; rapuh; lemah dalam tegangan"],
        ["<b>komposit</b>", "CFRP, GFRP, konkrit bertetulang, papan lapis", "disesuaikan: gentian kuat menanggung beban, matriks memegangnya"],
        ["<b>kayu</b>", "kayu keras (oak, beech), kayu lembut (pain), papan buatan (MDF, papan lapis)", "ringan, boleh diperbaharui; sifat bergantung pada ira"],
        ["<b>tekstil</b>", "gentian semula jadi (kapas, bulu, sutera) dan sintetik (poliester, nilon)", "fleksibel, ringan; ditenun atau dirajut menjadi helaian"],
      ])}
      <p>Rajah memanaskan dua polimer. <b>Termoplastik</b> dibuat daripada rantai panjang yang dipegang antara satu sama lain hanya oleh daya lemah. Apabila dipanaskan daripada ${M.TEMP.room} °C ke arah ${M.TEMP.hot} °C, rantai menggelongsor melepasi satu sama lain, plastik melembut, dan ia boleh diacu semula berulang kali, jadi ia boleh dikitar semula. <b>Termoset</b> mengeras apabila rantainya disambung oleh pautan silang yang kuat; haba tidak dapat membatalkannya, jadi ia kekal tegar (sehingga rentung) dan tidak boleh dileburkan semula. Itulah sebabnya pemegang cerek dan kelengkapan elektrik ialah termoset.</p>`,
    cam: { target: [ST.plastics, 3, 0], az: 0, el: 12, dist: 58 }, lit: 'xlinks', look: {}, scene: 'plastics',
    fig: "Satu termoplastik dan satu termoset, dipanaskan",
  },
  {
    kicker: "A3.1 · IB Teknologi Reka Bentuk", title: "Bahan pintar", sub: "sifat yang bertindak balas terhadap rangsangan",
    body: `
      <p class="lede"><b>Bahan pintar</b> mengubah salah satu sifatnya sebagai tindak balas kepada perubahan persekitarannya, seperti suhu, cahaya, tegasan atau medan elektrik, dan kembali semula apabila rangsangan itu hilang.</p>
      ${tbl(['material', 'stimulus', 'response', "digunakan dalam"], [
        ["<b>aloi ingatan bentuk</b> (nitinol)", 'temperature', "kembali kepada bentuk yang dilatih", "bingkai cermin mata, penggerak, stent"],
        ["<b>pigmen termokromik</b>", 'temperature', "changes color", "cerek, sudu bayi, cawan"],
        ["<b>fotokromik</b>", "cahaya UV", 'darkens', "kanta yang menggelap dalam cahaya matahari"],
        ["<b>piezoelektrik</b>", 'stress', "menghasilkan voltan (dan melentur di bawahnya)", "pemetik api gas, pengesan, buzer"],
        ["<b>bendalir elektro- dan magnetoreologi</b>", "medan elektrik atau magnet", "menjadi pekat hampir seperti pepejal", "peredam dalam gantungan kereta"],
        ["<b>QTC</b> (komposit penerowongan kuantum)", 'pressure', "penebat menjadi pengalir", "suis sentuh"],
      ])}
      <p>Dalam rajah, spring nitinol dipicit semasa sejuk dan kekal terpicit apabila beban dibuang. Apabila dipanaskan melepasi suhu <b>penamat austenit</b>nya, di sini kira-kira ${M.SMA.af} °C, struktur hablurnya berubah kembali dan ia melantun ke panjang terlatihnya, dengan daya sebenar: cukup untuk memacu penggerak kecil tanpa motor. Jubin termokromik di sebelahnya berubah warna pada pemanasan yang sama.</p>`,
    cam: { target: [ST.sma, 2, 0], az: 18, el: 14, dist: 42 }, lit: 'spring', look: {}, scene: 'sma',
    fig: "Spring ingatan bentuk dan jubin termokromik",
  },
  {
    kicker: "A3.1 · IB Teknologi Reka Bentuk", title: "Ketumpatan dan kekuatan", sub: "jisim bagi setiap isi padu; tegasan yang boleh ditanggung oleh bahan",
    body: `
      <p class="lede"><b>Ketumpatan</b> ialah jisim bagi setiap unit isi padu. Blok aluminium ${D.a} × ${D.b} × ${D.c} mm dengan jisim ${D.m} g:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{m}{V} = \frac{${D.m}\ \text{g}}{${D.V}\ \text{cm}^3} = ${f(D.rho, 1)}\ \text{g/cm}^3`)}</div>
      <p><b>Tegasan</b> ialah daya pada setiap unit keratan rentas, σ = <i>F</i>/<i>A</i>, dalam N/mm² (= MPa). Rod aluminium ${R.d} mm yang ditarik dengan ${R.F} N:</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{F}{A} = \frac{${R.F}\ \text{N}}{\pi (${R.d}\ \text{mm})^2/4} = \frac{${R.F}}{${f(R.A, 1)}} = ${f(R.sigma, 1)}\ \text{MPa}`)}</div>
      <p><b>Kekuatan</b> sesuatu bahan ialah tegasan yang boleh ditanggungnya sebelum gagal, dan ia boleh bergantung pada arah beban. <b>Kekuatan tegangan</b> menentang tarikan; <b>kekuatan mampatan</b> menentang pemicitan. Konkrit ialah contoh klasik: ia hancur pada kira-kira ${C.comp} MPa tetapi retak pada kira-kira ${C.tens} MPa dalam tegangan. Dalam rajah, kedua-dua spesimen ${C.d} mm mempunyai keratan ${r0(C.A)} mm² yang sama; palang dalam tegangan retak pada ${f(C.Ft, 1)} kN, manakala silinder menanggung sepuluh kali ganda itu, ${f(C.Fc, 1)} kN, sebelum hancur. Jadi rasuk konkrit diperkukuh dengan bar keluli di tempat ia ditarik.</p>`,
    cam: { target: [ST.strength - 2, 2.4, 0], az: 12, el: 14, dist: 60 }, lit: 'tensbar', look: {}, scene: 'strength',
    fig: "Konkrit dalam mampatan dan dalam tegangan",
  },
  {
    kicker: "A3.1 · IB Teknologi Reka Bentuk", title: "Kekakuan", sub: "Modulus Young, E = σ/ε",
    body: `
      <p class="lede"><b>Kekakuan</b> ialah rintangan terhadap lenturan atau regangan di bawah beban. Ia diukur oleh <b>modulus Young</b> <i>E</i>, nisbah tegasan kepada <b>terikan</b> semasa bahan masih kenyal (melantun semula apabila beban dibuang).</p>
      <p>Terikan ialah perubahan pecahan panjang, ε = Δ<i>L</i>/<i>L</i>, tanpa unit. Tali keluli ${S.L} mm panjang meregang ${S.dL} mm di bawah tegasan ${S.sigma} MPa:</p>
      <div class="eq">${tex(String.raw`\varepsilon = \frac{\Delta L}{L} = \frac{${S.dL}}{${S.L}} = ${S.eps}, \qquad E = \frac{\sigma}{\varepsilon} = \frac{${S.sigma}\ \text{MPa}}{${S.eps}} = ${r0(S.E * 1000)}\ \text{MPa} = ${S.E}\ \text{GPa}`)}</div>
      ${tbl(['material', "<i>E</i> (GPa)"], M.MODS.map(([n, e]) => [n, `${e}`]))}
      <p>Dalam rajah, tiga palang menanggung tegasan yang sama, meningkat sehingga ${M.SIG} MPa. Pada graf σ melawan ε setiap bahan ialah garis lurus yang kecerunannya ialah <i>E</i>: semakin curam, semakin kaku. Pada ${M.SIG} MPa keluli telah terikan ${strain(200)} × 10⁻³, CFRP ${strain(110)} × 10⁻³ dan aluminium ${strain(70)} × 10⁻³, hampir tiga kali ganda keluli. (Regangan palang dilukis diperbesar.) <b>Kekenyalan</b> ialah lantunan semula ini; melepasi had kenyal, bahan berubah bentuk dengan <b>keplastikan</b>, secara kekal.</p>`,
    cam: { target: [ST.stiff - 0.8, 2.4, 0], az: 0, el: 8, dist: 58 }, lit: 'e_steel', look: {}, scene: 'stiff',
    fig: "Tiga bahan di bawah satu tegasan",
  },
  {
    kicker: "A3.1 · IB Teknologi Reka Bentuk", title: "Keliatan, kemuluran dan kekerasan", sub: "bagaimana bahan gagal",
    body: `
      <p class="lede"><b>Keliatan</b> ialah tenaga yang diserap oleh bahan sebelum patah: luas di bawah lengkung tegasan–terikannya. Bahan yang liat menentang retak dan hentaman; bahan yang <b>rapuh</b> patah dengan sedikit amaran.</p>
      <p>Rajah melukis dua lengkung (nilai ilustrasi). Logam <b>mulur</b> menghasilkan alah pada ${M.DUCT.sy} MPa, mengeras kerja kepada ${M.DUCT.su} MPa dan meregang sehingga ${M.PCT_EL}% sebelum patah; <b>kemuluran</b> ialah keupayaan ditarik memanjang (menjadi wayar, misalnya) tanpa patah, dan dinyatakan sebagai peratusan pemanjangan. Seramik patah pada ${M.BRIT.sf} MPa selepas terikan hanya ${f(M.BRIT.ef * 1000, 2)} × 10⁻³. Seramik itu hampir sekuat itu, tetapi luas di bawah lengkung ialah</p>
      <div class="eq">${tex(String.raw`\text{ductile: } \approx ${r0(M.TOUGH_D)}\ \text{MJ/m}^3, \qquad \text{brittle: } \tfrac12 (${M.BRIT.sf})(${f(M.BRIT.ef, 5)}) = ${f(M.TOUGH_B, 2)}\ \text{MJ/m}^3`)}</div>
      <p>jadi logam itu kira-kira ${r0(M.TOUGH_D / M.TOUGH_B)} kali lebih liat. <b>Kebolehtempaan</b> ialah keupayaan sepadan untuk ditempa atau digelek menjadi bentuk dalam mampatan.</p>
      <p><b>Kekerasan</b> ialah rintangan terhadap calar, haus dan lekukan. Ia diuji dengan menekan pelekuk keras ke dalam di bawah beban tetap dan mengukur lekukannya:</p>
      ${tbl(['test', "pengelukis; apa yang diukur"], M.HARD.map(([t, d]) => [`<b>${t}</b>`, d]))}`,
    cam: { target: [ST.tough - 2, 2.2, 0], az: 8, el: 10, dist: 58 }, lit: 'toughness', look: {}, scene: 'tough',
    fig: "Keliatan sebagai luas; satu ujian kekerasan",
  },
  {
    kicker: "A3.1 · IB Teknologi Reka Bentuk", title: "Kekonduksian terma dan elektrik", sub: "sejauh mana haba dan arus melaluinya",
    body: `
      <p class="lede"><b>Kekonduksian terma</b> <i>k</i> mengukur sejauh mana mudahnya haba mengalir melalui bahan; <b>kerintangan elektrik</b> ρ mengukur sejauh mana kuatnya ia menentang arus (songsangannya ialah kekonduksian elektrik).</p>
      ${tbl(['material', "<i>k</i> (W/m K)", "kerintangan (Ω m)"], M.COND.map(([n, k, , rho]) => [n, `${k}`, rho < 1 ? `${f(rho * 1e8, 1)} × 10⁻⁸` : `kira-kira 10¹²`]).concat(M.MORE_K.map(([n, k]) => [n, `${k}`, 'insulator'])))}
      <p>Dalam rajah, empat palang 200 mm berdiri di atas satu blok panas. Haba sampai kira-kira 2√(α<i>t</i>) di sepanjang setiap satu, dengan α ialah kemeresapan terma. Selepas ${M.HEAT_T} s ia telah merayap ${M.COND.map(([n, , a]) => `${r0(M.front(a, M.HEAT_T) * 1000)} mm di sepanjang ${n}`).join(', ')}.</p>
      <p>Haba yang mengalir melalui dasar kuali setebal ${P.L * 1000} mm, berkeluasan ${P.A} m², dengan ${P.dT} °C merentasinya:</p>
      <div class="eq">${tex(String.raw`P = \frac{kA\Delta T}{L} = \frac{${P.k}\times${P.A}\times${P.dT}}{${P.L}} = ${r0(P.P)}\ \text{W}`)}</div>
      <p>dan rintangan wayar kuprum ${W.L} m dengan keratan ${f(W.A * 1e6, 1)} mm², <i>R</i> = ρ<i>L</i>/<i>A</i>:</p>
      <div class="eq">${tex(String.raw`R = \frac{(1.7\times10^{-8})(${W.L})}{${f(W.A * 1e6, 1)}\times10^{-6}} = ${f(W.R, 3)}\ \Omega`)}</div>
      <p>Jadi kuali diperbuat daripada logam dan pemegangnya polimer atau kayu; wayar ialah kuprum yang disaluti PVC.</p>`,
    cam: { target: [ST.conduct + 1, 1.8, 0], az: 0, el: 22, dist: 52 }, lit: 'fronts', look: {}, scene: 'conduct',
    fig: "Haba merebak sepanjang empat bar",
  },
  {
    kicker: "B3.1 · IB Teknologi Reka Bentuk", title: "Carta sifat", sub: "setiap bahan pada satu halaman",
    body: `
      <p class="lede"><b>Carta Ashby</b> memplot satu sifat melawan sifat lain bagi setiap bahan sekali gus, pada skala log supaya busa dan keluli kedua-duanya muat. Setiap keluarga bahan mengisi satu gelembung, kerana setiap gred berbeza.</p>
      <p>Rajah memplot modulus Young melawan ketumpatan. Logam berada di kanan atas (kaku dan berat), polimer di tengah, elastomer dan busa di kiri bawah. Kayu mempunyai dua gelembung: di sepanjang ira ia lebih daripada sepuluh kali ganda lebih kaku berbanding merentasinya.</p>
      <p>Pada skala log, garis berkecerunan 1 menyambung bahan dengan <b>kekakuan tentu</b> <i>E</i>/ρ yang sama. Garis panduan merah menyapu daripada <i>E</i>/ρ = ${M.GUIDE.lo} hingga ${M.GUIDE.hi}; setiap gelembung yang bertukar biru di atasnya lebih kaku bagi beratnya berbanding garis itu. Kekakuan tentu, di tengah setiap gelembung:</p>
      ${tbl(['material', "<i>E</i>/ρ (GPa bagi setiap Mg/m³)"], [0, 1, 2, 4, 6, 9, 11].map(i => [M.ASHBY[i][0], f(M.specific(M.ASHBY[i]), 1)]))}
      <p>Keluli, aluminium dan titanium semuanya menghasilkan nilai hampir ${r0(M.specific(M.ASHBY[0]))}: berat sama berat mereka kira-kira sama kaku dalam tegangan. CFRP lebih daripada dua kali ganda lebih baik, itulah sebabnya ia digunakan di tempat setiap gram penting. Carta untuk kekuatan, kos, tenaga terkandung atau kekonduksian dibaca dengan cara yang sama.</p>`,
    cam: { target: [ST.ashby, 1, 0], az: 0, el: 4, dist: 46 }, lit: 'guide', look: {}, scene: 'ashby',
    fig: "Modulus Young melawan ketumpatan",
  },
  {
    kicker: "B3.1 · IB Teknologi Reka Bentuk", title: "Memilih bahan", sub: "tiub bawah basikal",
    body: `
      <p class="lede">Pemilihan bahan bermula daripada apa yang perlu dilakukan oleh bahagian itu. Tiub basikal mesti <b>kaku</b> (tidak melentur di bawah penunggang) dan <b>ringan</b>, dan diameternya ditetapkan oleh reka bentuk rangka.</p>
      <p>Bagi tiub berdinding nipis berdiameter <i>D</i> dan dinding <i>t</i>, kekakuan lenturan berkadar dengan <i>E t</i>. Jadi untuk kekakuan yang sama dinding mesti lebih tebal apabila <i>E</i> jatuh, <i>t</i> ∝ 1/<i>E</i>, dan jisim, ρπ<i>DtL</i>, mengikut ρ/<i>E</i>: tiub paling ringan ialah bahan dengan <i>E</i>/ρ tertinggi, dibaca terus daripada carta.</p>
      <p>Mengambil tiub ${M.TUBE.D} mm, ${M.TUBE.L * 1000} mm dengan dinding keluli ${M.TUBE.t0} mm sebagai rujukan:</p>
      ${tbl(['material', "<i>E</i> (GPa)", "dinding (mm)", "jisim (g)"], M.TUBES.map(T => [T.n, `${T.E}`, f(T.t, 2), f(T.m * 1000, 0)]))}
      <div class="eq">${tex(String.raw`m_\text{steel} = \rho\pi D t L = ${ST_T.rho}\times\pi\times${M.TUBE.D / 1000}\times${f(ST_T.t / 1000, 3)}\times${M.TUBE.L} = ${f(ST_T.m, 3)}\ \text{kg}`)}</div>
      <p>Ketiga-tiga tiub melentur dengan tepat sama di bawah beban yang sama. Dinding aluminium ialah ${f(AL_T.t, 2)} mm tetapi jisimnya, ${f(AL_T.m * 1000, 0)} g, hampir sama dengan keluli, seperti yang diramalkan oleh <i>E</i>/ρ yang sama. Tiub CFRP ialah ${f(CF_T.m * 1000, 0)} g, ${r0(100 * (1 - CF_T.m / ST_T.m))}% lebih ringan. (Dalam praktik, tiub aluminium dibuat lebih lebar sebaliknya, yang membantunya.)</p>`,
    cam: { target: [ST.tubes - 2.6, 2.4, 0], az: 14, el: 10, dist: 58 }, lit: 'tube_CFRP', look: {}, scene: 'tubes',
    fig: "Tiga tiub dengan kekakuan sama",
  },
  {
    kicker: "B3.1 · IB Teknologi Reka Bentuk", title: "Kos, ketersediaan dan kemampanan", sub: "selebihnya pilihan itu",
    body: `
      <p class="lede">Sifat mengecilkan pilihan; keputusan akhir turut menimbang <b>kos</b>, <b>ketersediaan</b> dan <b>kelestarian</b>.</p>
      <p>Bagi setiap kilogram, CFRP kira-kira ${CF_T.cost} kali ganda harga keluli dan memerlukan ${r0(CF_T.ee / ST_T.ee)} kali ganda <b>tenaga terkandung</b> (tenaga yang digunakan untuk mengekstrak dan memprosesnya). Tetapi reka bentuk menggunakan tiub, bukan kilogram. Mendarabkan dengan jisim setiap tiub (nilai lazim yang kasar):</p>
      ${tbl(['tube', "jisim (g)", "tenaga terkandung (MJ)", "harga ($)"], M.TUBES.map(T => [T.n, f(T.m * 1000, 0), f(T.energy, 1), f(T.price, 2)]))}
      <p>Tiub CFRP yang ringan kini menggunakan tenaga lebih sedikit daripada aluminium, walaupun masih lebih banyak daripada keluli, dan harganya kekal jauh lebih tinggi. Basikal bandar mungkin memilih keluli; basikal lumba, CFRP.</p>
      <ul>
      <li><b>Kos</b>: bahan mentah, ditambah pemprosesan; bahan murah yang sukar dibentuk akhirnya boleh lebih mahal.</li>
      <li><b>Ketersediaan</b>: bentuk dan saiz stok, bekalan daripada sedikit negara (sesetengah logam ialah bahan mentah kritikal), masa menunggu, pesanan minimum.</li>
      <li><b>Kelestarian</b>: tenaga dan karbon terkandung, sama ada ia boleh diperbaharui atau dikitar semula (keluli dan aluminium dikitar semula dengan baik; termoset dan CFRP hampir tidak langsung), ketoksikan, dan hayat produk.</li>
      <li><b>Estetik dan budaya</b>: rupa, rasa dan persepsinya; apa yang dipercayai pengguna.</li>
      </ul>`,
    cam: { target: [ST.impact, 1.2, 0], az: 0, el: 4, dist: 56 }, lit: 'pertube', look: {}, scene: 'impact',
    fig: "Setiap kilogram dan setiap tiub",
  },
];

const cls = M.CLASSES.reduce((a, [n, sub, ex]) => ({ ...a, [n === 'smart materials' ? 'smart' : n]: { text: `${cap(n)}: ${sub}.`, facts: () => [['sample', ex]] } }), {});
export const PLATES = {
  ...cls,
  classmark: { text: "Gelang berpindah daripada satu kelas ke kelas seterusnya.", facts: s => [['class', M.CLASSES[M.cycle(s, 'classes', 7).k][0]]] },
  tplastic: { text: "Termoplastik: rantai panjang dipegang oleh daya lemah. Apabila dipanaskan, ia menggelongsor melepasi satu sama lain dan sampel melembut dan melorot.", facts: s => [['temperature', `${r0(M.tempAt(M.U(s, 'plastics')))} °C`]] },
  tset: { text: "Termoset: rantai yang sama, berpaut silang. Apabila dipanaskan, ia hampir tidak bergerak.", facts: () => [['remoldable', 'no']] },
  xlinks: { text: "Pautan silang: ikatan kovalen kuat yang terbentuk semasa resin mengeras. Itulah sebabnya termoset tidak boleh dileburkan semula.", facts: () => [] },
  hotplate: { text: "Plat panas di bawah kedua-dua sampel.", facts: s => [['temperature', `${r0(M.tempAt(M.U(s, 'plastics')))} °C`], ['range', `${M.TEMP.room}–${M.TEMP.hot} °C`]] },
  spring: { text: "Spring nitinol: diubah bentuk semasa sejuk, ia memulihkan bentuk terlatihnya apabila dipanaskan melepasi peralihannya.", facts: s => [['heat', `${r0(100 * M.smaAt(M.U(s, 'sma')).heat)}%`], ['A_f', `${M.SMA.af} °C`]] },
  press: { text: "Satu beban memampatkan spring yang sejuk.", facts: () => [] },
  heater: { text: "Pemanas di bawah spring.", facts: () => [] },
  thermo: { text: "Jubin termokromik: pigmennya berubah warna apabila dipanaskan.", facts: () => [] },
  compcyl: { text: `Silinder konkrit, ${C.d} mm lebar, dalam mampatan.`, facts: s => [['load', `${r0(C.Fc * M.loadAt(M.U(s, 'strength')))} kN`], ["hancur pada", `${f(C.Fc, 1)} kN`]] },
  platens: { text: "Plat keluli mesin ujian.", facts: () => [] },
  tensbar: { text: `Palang konkrit dengan keratan yang sama dalam tegangan. Ia retak pada satu persepuluh beban.`, facts: () => [["retak pada", `${f(C.Ft, 1)} kN`], ["kekuatan tegangan", `${C.tens} MPa`]] },
  loads: { text: "Beban: menolak silinder, menarik palang.", facts: () => [['area', `${r0(C.A)} mm²`]] },
  block: { text: "Seketul aluminium pada penimbang.", facts: () => [['volume', `${D.V} cm³`], ['mass', `${D.m} g`], ['density', `${f(D.rho, 1)} g/cm³`]] },
  ...Object.fromEntries(M.ELINES.map(([n, E]) => [`e_${n}`, { text: `${cap(n)}: garis tegasan–terikannya berkecerunan E = ${E} GPa.`, facts: s => { const sg = M.sweep(M.U(s, 'stiff'), 0, M.SIG); return [['σ', `${r0(sg)} MPa`], ['ε', `${f(sg / E, 2)} × 10⁻³`]]; } }])),
  wall: { text: "Penyokong tegar yang memegang hujung kiri palang.", facts: () => [] },
  ductile: { text: "Logam mulur (ilustrasi): alah, pengerasan kerja, penyempitan, patah.", facts: () => [['yield', `${M.DUCT.sy} MPa`], ["kekuatan tegangan", `${M.DUCT.su} MPa`], ['elongation', `${M.PCT_EL}%`]] },
  toughness: { text: "Luas di bawah lengkung: tenaga yang diserap bagi setiap unit isi padu.", facts: () => [['ductile', `${r0(M.TOUGH_D)} MJ/m³`], ['brittle', `${f(M.TOUGH_B, 2)} MJ/m³`]] },
  brittle: { text: "Seramik rapuh: garis lurus sehingga patah.", facts: () => [["patah pada", `${M.BRIT.sf} MPa`], ['strain', `${f(M.BRIT.ef * 1000, 2)} × 10⁻³`]] },
  indenter: { text: "Ujian Vickers: piramid berlian ditekan masuk; pepenjuru lekukan memberi kekerasan.", facts: () => [] },
  hot: { text: "Blok panas yang memanaskan satu hujung setiap palang.", facts: () => [] },
  fronts: { text: "Sejauh mana haba telah sampai di sepanjang setiap palang, kira-kira 2√(αt).", facts: s => { const t = M.HEAT_T * M.smooth(0.02, 0.85, M.U(s, 'conduct')); return M.COND.map(([n, , a]) => [n, `${r0(Math.min(M.front(a, t) * 1000, 200))} mm`]); } },
  ...Object.fromEntries(M.COND.map(([n, k, a, rho], i) => [`bar_${i}`, { text: `Palang ${n}, 200 mm panjang.`, facts: () => [['k', `${k} W/m K`], ['α', `${f(a * 1e6, 2)} mm²/s`]] }])),
  bubbles: { text: "Setiap keluarga bahan sebagai gelembung bagi julat ketumpatan dan modulusnya.", facts: () => [] },
  beats: { text: "Gelembung di atas garis panduan: lebih kaku bagi beratnya.", facts: s => { const c = M.guideAt(M.U(s, 'ashby')); return [["mengatasi E/ρ = " + f(c, 0), M.ASHBY.filter(r => M.specific(r) > c).map(r => r[0]).join(', ')]]; } },
  guide: { text: "Garis panduan E/ρ = c, kecerunan 1 pada skala log.", facts: s => [['c', f(M.guideAt(M.U(s, 'ashby')), 0)]] },
  supports: { text: "Penyokong di bawah hujung setiap tiub.", facts: () => [['span', `${M.TUBE.L * 1000} mm`]] },
  tload: { text: "Beban yang sama di tengah setiap tiub; setiap satu melentur sama banyak (dilukis diperbesar).", facts: () => [] },
  ...Object.fromEntries(M.TUBES.map(T => [`tube_${T.n}`, { text: `Tiub ${T.n}, ${M.TUBE.D} mm lebar.`, facts: () => [['E', `${T.E} GPa`], ['wall', `${f(T.t, 2)} mm`], ['mass', `${f(T.m * 1000, 0)} g`]] }])),
  massbars: { text: "Jisim setiap tiub.", facts: () => M.TUBES.map(T => [T.n, `${f(T.m * 1000, 0)} g`]) },
  perkg: { text: "Tenaga terkandung dan harga bagi setiap kilogram (nilai lazim yang kasar).", facts: () => M.TUBES.map(T => [T.n, `${T.ee} MJ/kg, $${f(T.cost, 1)}/kg`]) },
  pertube: { text: "Bagi setiap tiub: setiap kilogram darab jisim tiub.", facts: () => M.TUBES.map(T => [T.n, `${f(T.energy, 1)} MJ, $${f(T.price, 2)}`]) },
};
