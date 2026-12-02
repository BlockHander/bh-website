// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, S = M.SHELF, R = M.ROD, Fo = M.FOS, Tr = M.TRUSS, St = M.STOOL, B = M.BEAM;
const cap = s => s[0].toUpperCase() + s.slice(1);
const [FLAT, EDGE, IB] = M.SECTIONS;
const thDeg = Tr.th * 180 / Math.PI;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Struktur", sub: "bagaimana produk menanggung beban",
    body: `
      <p class="lede">Rak, kerusi, rangka basikal dan botol semuanya ialah struktur: ia membawa beban ke tanah tanpa patah atau melentur terlalu jauh.</p>
      <p>Bab ini mengikuti beban melalui struktur. Ia mengelaskan <b>beban</b> kepada statik dan dinamik, mati dan hidup, dan menamakan lima <b>daya</b> yang ditimbulkannya di dalam anggota. Ia mengukur kesan daya itu dengan <b>tegasan</b>, <b>terikan</b> dan <b>modulus Young</b>, dan membina <b>faktor keselamatan</b>.</p>
      <p>Kemudian ia melihat bentuk: struktur <b>rangka</b>, <b>cangkerang</b> dan <b>jisim</b>, mengapa <b>segi tiga</b> menjadikan rangka tegar, cara mencari daya dalam <b>kekuda</b> yang mudah, mengapa rasuk <b>keratan-I</b> lebih kaku daripada papan yang sama beratnya, dan cara pereka bentuk memilih struktur untuk sesuatu produk.</p>`,
    cam: { target: [ST.loads, 3, 0], az: 16, el: 16, dist: 46 }, lit: 'books', look: {}, scene: 'loads',
    fig: "Satu rak di bawah beban",
  },
  {
    kicker: "A3.2 · IB Teknologi Reka Bentuk HL", title: "Beban", sub: "statik dan dinamik, mati dan hidup",
    body: `
      <p class="lede"><b>Beban</b> ialah daya yang mesti ditanggung oleh struktur. Beban dikelaskan dalam dua cara: sama ada ia berubah, dan dari mana ia datang.</p>
      ${tbl(['load', "apa itu", "pada rak ini"], [
        ["<b>statik</b>", "stabil, atau berubah begitu perlahan sehingga boleh dianggap stabil", "papan itu, buku yang berdiri di atasnya"],
        ["<b>dinamik</b>", "berubah dengan cepat: hentaman, getaran, tiupan angin, beban bergerak", "sebuah kotak dijatuhkan di atasnya"],
        ["<b>mati</b>", "berat struktur itu sendiri dan apa-apa yang dipasang padanya: sentiasa ada", `papan, ${S.m} kg`],
        ["<b>hidup</b>", "beban yang datang dan pergi: orang, kandungan, salji, kenderaan", `buku, ${S.books} kg`],
      ])}
      <p>Rak ${S.L} m itu berjisim ${S.m} kg, beban mati ${S.m} × ${M.G} = ${f(S.Wd, 1)} N. Buku ${S.books} kg menambah beban hidup ${f(S.Wl, 1)} N. Dengan buku di tengah, setiap pendakap menolak ke atas dengan separuh jumlahnya:</p>
      <div class="eq">${tex(String.raw`R = \frac{W_\text{dead} + W_\text{live}}{2} = \frac{${f(S.Wd, 1)} + ${f(S.Wl, 1)}}{2} = ${f(S.R, 1)}\ \text{N}`)}</div>
      <p>Beban yang dikenakan secara tiba-tiba ialah dinamik: kotak ${S.box} kg (${f(S.Wb, 1)} N) yang dilepaskan sebaik sahaja menyentuh rak melenturkannya <b>dua kali</b> lebih jauh pada mulanya berbanding kotak yang sama yang diturunkan perlahan-lahan, seolah-olah beratnya ${f(S.peak, 1)} N, sebelum ia reda kepada nilai statiknya. Jika dijatuhkan dari ketinggian, ia menghentam lebih kuat lagi. Jadi pereka bentuk mendarabkan beban hidup dengan faktor dinamik.</p>`,
    cam: { target: [ST.loads, 3.2, 0], az: 0, el: 10, dist: 40 }, lit: 'dropbox', look: {}, scene: 'loads',
    fig: "Beban mati, hidup dan dinamik pada sebuah rak",
  },
  {
    kicker: "A3.2 · IB Teknologi Reka Bentuk HL", title: "Daya dalam anggota", sub: "tegangan, mampatan, ricih, kilasan, lenturan",
    body: `
      <p class="lede">Di dalam struktur, beban menimbulkan daya dalaman pada setiap <b>anggota</b>. Ada lima jenis.</p>
      ${tbl(['force', "apa yang dilakukannya", 'examples'], M.FORCES.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>Anggota selalunya dinamakan mengikut daya yang dibawanya: <b>tali ikat</b> (tie) dalam tegangan, <b>penopang</b> (strut) dalam mampatan. Tali ikat boleh nipis, malah kabel, kerana anggota yang ditarik tidak boleh melengkung; penopang mesti tegap atau disokong, kerana anggota langsing dalam mampatan melengkung ke tepi dan <b>melengkung (buckle)</b> lama sebelum bahan itu sendiri hancur.</p>
      <p><b>Lenturan</b> menggabungkan dua yang pertama. Dalam rasuk dalam rajah, permukaan atas memendek dalam mampatan dan permukaan bawah meregang dalam tegangan; separuh jalan di antara keduanya, di sepanjang <b>paksi neutral</b>, tiada kedua-duanya. Itulah sebabnya bahan yang jauh dari paksi neutral melakukan kebanyakan kerja, fakta yang digunakan oleh keratan-I kemudian dalam bab ini.</p>`,
    cam: { target: [ST.forces, 2.8, 0], az: 6, el: 10, dist: 52 }, lit: 'bending', look: {}, scene: 'forces',
    fig: "Lima daya",
  },
  {
    kicker: "A3.2 · IB Teknologi Reka Bentuk HL", title: "Tegasan, terikan dan kekakuan", sub: "σ = F/A, ε = ΔL/L, E = σ/ε",
    body: `
      <p class="lede">Dua rod daripada bahan yang sama, satu tebal dan satu nipis, membawa beban yang sama dengan cara yang sangat berbeza. <b>Tegasan</b> menghapuskan saiz: ia ialah daya pada setiap milimeter persegi keratan.</p>
      <p>Rod penyangkut aluminium ${R.d} mm, ${R.L / 1000} m panjang, membawa ${R.F} N:</p>
      <div class="eq">${tex(String.raw`A = \frac{\pi d^2}{4} = \frac{\pi (${R.d})^2}{4} = ${f(R.A, 1)}\ \text{mm}^2, \qquad \sigma = \frac{F}{A} = \frac{${R.F}}{${f(R.A, 1)}} = ${f(R.sigma, 1)}\ \text{MPa}`)}</div>
      <p><b>Terikan</b> ialah regangan sebagai pecahan panjang, ε = Δ<i>L</i>/<i>L</i>. Selagi bahan itu kenyal, tegasan dan terikan berkadar, dan nisbahnya ialah <b>modulus Young</b> <i>E</i>, kekakuan bahan. Bagi aluminium <i>E</i> ≈ ${R.E} GPa = ${R.E * 1000} MPa:</p>
      <div class="eq">${tex(String.raw`\varepsilon = \frac{\sigma}{E} = \frac{${f(R.sigma, 1)}}{${R.E * 1000}} = ${f(R.eps * 1000, 3)}\times10^{-3}, \qquad \Delta L = \varepsilon L = ${f(R.eps * 1000, 3)}\times10^{-3}\times${R.L} = ${f(R.dL, 2)}\ \text{mm}`)}</div>
      <p>Pada graf, rod mendaki garis lurus berkecerunan <i>E</i>. <b>Kekuatan alah</b>nya, kira-kira ${R.sy} MPa, ialah tempat garis itu berakhir: jika dibebani melepasinya, rod akan kekal meregang apabila beban dibuang.</p>`,
    cam: { target: [ST.stress - 1.4, 4.2, 0], az: 0, el: 6, dist: 44 }, lit: 'rod', look: {}, scene: 'stress',
    fig: "Satu rod penggantung dan garis tegasan–terikannya",
  },
  {
    kicker: "A3.2 · IB Teknologi Reka Bentuk HL", title: "Faktor keselamatan", sub: "mereka bentuk jauh di bawah kegagalan",
    body: `
      <p class="lede">Beban sebenar lebih besar daripada yang dijangka, bahan mempunyai kecacatan, dan pengiraan memudahkan. Jadi struktur direka supaya gagal hanya pada beberapa kali ganda beban kerjanya. Nisbah itu ialah <b>faktor keselamatan</b>:</p>
      <div class="eq">${tex(String.raw`\text{FoS} = \frac{\text{failure stress}}{\text{working stress}} = \frac{\text{failure load}}{\text{working load}}`)}</div>
      <p>Bagi rod penyangkut ${R.d} mm, FoS = ${R.sy} ÷ ${f(R.sigma, 1)} = <b>${f(Fo.now, 2)}</b>. Jika taklimat meminta faktor ${Fo.need}, tegasan kerja boleh paling banyak ${R.sy} ÷ ${Fo.need} = ${f(R.sy / Fo.need, 1)} MPa, jadi rod itu memerlukan</p>
      <div class="eq">${tex(String.raw`A \ge \frac{F \times \text{FoS}}{\sigma_y} = \frac{${R.F}\times${Fo.need}}{${R.sy}} = ${f(Fo.Areq, 1)}\ \text{mm}^2 \;\Rightarrow\; d \ge ${f(Fo.dreq, 2)}\ \text{mm}`)}</div>
      <p>Saiz stok seterusnya yang lebih besar ialah ${Fo.d2} mm: tegasan ${f(Fo.s2, 1)} MPa, FoS ${f(Fo.fos2, 2)}.</p>
      ${tbl(['use', "faktor keselamatan lazim"], M.FOS_TYPICAL)}
      <p>Faktor yang lebih tinggi memerlukan lebih banyak bahan, jisim dan wang; faktor yang lebih rendah memerlukan data, ujian dan kawalan kualiti yang lebih baik. Pesawat boleh menggunakan faktor rendah kerana beban dan bahannya diketahui dengan ketat dan diperiksa.</p>`,
    cam: { target: [ST.fos - 1, 3.6, 0], az: 0, el: 6, dist: 40 }, lit: 'margin', look: {}, scene: 'fos',
    fig: "Tegasan kerja melawan kekuatan alah",
  },
  {
    kicker: "B3.2 · IB Teknologi Reka Bentuk HL", title: "Rangka, cangkerang dan jisim", sub: "tiga cara menanggung beban",
    body: `
      <p class="lede">Struktur, semula jadi dan buatan manusia, membawa beban dalam satu daripada tiga cara, dan banyak produk menggabungkannya.</p>
      ${tbl(['structure', "bagaimana ia menanggung beban", 'examples'], M.KINDS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <ul>
      <li><b>Rangka</b> menggunakan sedikit bahan: beban mengalir di sepanjang anggota langsing ke sambungan. Ia ringan dan mudah dibuat daripada tiub, rod dan keratan stok, tetapi setiap sambungan mesti direka.</li>
      <li><b>Cangkerang</b> nipis dan melengkung; lengkungan menyebarkan beban melalui seluruh kulit, jadi kepingan nipis menjadi kaku. Ia sesuai untuk produk yang diacu dan ditekan (botol, topi keledar, badan kereta) tetapi lemah terhadap beban titik yang tajam dan boleh melengkung atau kemik.</li>
      <li>Struktur <b>jisim</b> bergantung pada beratnya sendiri untuk menentang terbalik dan tergelincir. Ia ringkas dan tahan lama tetapi berat, dan menggunakan banyak bahan.</li>
      </ul>
      <p>Kereta menggabungkan badan cangkerang dengan rangka ambang dan tiang; pemegang monitor ialah tapak jisim di bawah lengan rangka.</p>`,
    cam: { target: [ST.kinds, 2.4, 0], az: 10, el: 16, dist: 56 }, lit: 'frame', look: {}, scene: 'kinds',
    fig: "Satu rangka, satu cangkerang dan satu jisim",
  },
  {
    kicker: "A3.2 · IB Teknologi Reka Bentuk HL", title: "Pensegitigaan", sub: "mengapa rangka dibuat daripada segi tiga",
    body: `
      <p class="lede">Segi empat anggota yang disambung dengan pasak bukanlah struktur tetapi <b>mekanisme</b>: apabila ditolak ke sisi, ia condong menjadi segi empat selari (ia <b>condong sisi</b>), kerana sudutnya boleh berubah sementara setiap anggota mengekalkan panjangnya.</p>
      <p><b>Segi tiga</b> tidak boleh berbuat demikian. Tiga sisi berpanjang tetap menetapkan ketiga-tiga sudut, jadi segi tiga anggota berpasak adalah tegar. Menambah satu penyokong <b>pepenjuru</b> menukar segi empat sama menjadi dua segi tiga, dan beban sisi kini dibawa di sepanjang pepenjuru sebagai tolakan atau tarikan dan bukannya melenturkan sambungan.</p>
      <p>Dalam rajah, kedua-dua rangka menerima beban sisi yang sama. Segi empat sama condong sehingga ${M.RACK}°; rangka yang disokong tidak bergerak.</p>
      <p>Pensegitigaan ada di mana-mana: berlian rangka basikal (dua segi tiga), penyokong silang unit rak atau perancah, penyokong pintu pagar, kekuda bumbung, kekisi kren. Sambungan tegar (dikimpal atau dilekatkan) juga boleh menghalang condong sisi, tetapi ia kemudian mesti menentang lenturan, jadi ia memerlukan lebih banyak bahan daripada penyokong.</p>`,
    cam: { target: [ST.triang + 0.6, 2.8, 0], az: 0, el: 8, dist: 40 }, lit: 'diagonal', look: {}, scene: 'triang',
    fig: "Segi empat sama yang condong sisi dan yang disokong yang tidak boleh",
  },
  {
    kicker: "A3.2 · IB Teknologi Reka Bentuk HL", title: "Satu kekuda ringkas", sub: "mencari daya dalam anggotanya",
    body: `
      <p class="lede"><b>Kekuda</b> ialah rangka bersegi tiga yang anggotanya hanya membawa tegangan atau mampatan. Daya dalam kekuda ringkas diperoleh daripada keseimbangan daya pada setiap sambungan.</p>
      <p>Dua kasau ${f(Tr.raft, 1)} m panjang bertemu ${Tr.h} m di atas tali ikat ${Tr.L} m panjang, jadi setiap kasau naik pada θ dengan tan θ = ${Tr.h} ÷ ${Tr.L / 2} (θ = ${f(thDeg, 1)}°, sin θ = ${f(Math.sin(Tr.th), 2)}, cos θ = ${f(Math.cos(Tr.th), 2)}). Beban <i>P</i> = ${Tr.P} kN tergantung dari puncak.</p>
      <p>Mengikut simetri, setiap penyokong menolak ke atas dengan <i>P</i>/2 = ${f(Tr.R, 1)} kN. Pada sambungan penyokong, bahagian tegak kasau mesti mengimbangi tindak balas itu:</p>
      <div class="eq">${tex(String.raw`F_\text{rafter}\sin\theta = \frac{P}{2} \;\Rightarrow\; F_\text{rafter} = \frac{${f(Tr.R, 1)}}{${f(Math.sin(Tr.th), 2)}} = ${f(Tr.Fr, 1)}\ \text{kN (compression)}`)}</div>
      <p>dan bahagian mengufuknya diimbangi oleh tali ikat:</p>
      <div class="eq">${tex(String.raw`F_\text{tie} = F_\text{rafter}\cos\theta = ${f(Tr.Fr, 1)}\times${f(Math.cos(Tr.th), 2)} = ${f(Tr.Ft, 1)}\ \text{kN (tension)}`)}</div>
      <p>Kasau menolak sambungan (anak panah ke arahnya); tali ikat menarik (anak panah menjauhinya). Setiap daya anggota lebih besar daripada bahagian beban, ${f(Tr.Fr / Tr.R, 2)} kali ganda di sini: semakin rata bumbung, semakin kecil sin θ dan semakin besar daya itu. Tali ikat boleh berupa rod keluli; kasau, dalam mampatan, mesti menentang lengkungan dan dibuat lebih dalam.</p>`,
    cam: { target: [ST.truss, 3, 0], az: 0, el: 6, dist: 34 }, lit: 'rafters', look: {}, scene: 'truss',
    fig: "Satu kekuda dua kasau di bawah beban",
  },
  {
    kicker: "B3.2 · IB Teknologi Reka Bentuk HL", title: "Alang dan keratan-I", sub: "bahan yang sama, dibentuk supaya kaku",
    body: `
      <p class="lede">Rasuk membawa beban merentasi jurang dengan melentur. Sejauh mana ia melentur bergantung pada bahannya (<i>E</i>), rentangnya dan <b>bentuk keratannya</b>, yang diukur oleh <b>momen luas kedua</b> <i>I</i>.</p>
      <p><i>I</i> bertambah dengan kuasa dua jarak setiap bahagian bahan daripada paksi neutral. Bahan berhampiran permukaan atas dan bawah, tempat tegasan lenturan paling besar, paling bermakna; bahan berhampiran tengah hampir tidak membantu. Bagi segi empat tepat selebar <i>b</i> dan sedalam <i>h</i>, <i>I</i> = <i>bh</i>³/12, jadi menggandakan kedalaman menjadikan rasuk lapan kali lebih kaku.</p>
      <p>Rajah melenturkan tiga rasuk aluminium, masing-masing dengan keratan ${FLAT.area} mm² yang sama (jadi jisim yang sama), pada rentang ${B.L} mm di bawah ${B.F} N:</p>
      ${tbl(['section', "<i>I</i> (mm⁴)", "lebih kaku daripada yang rata", "pesongan (mm)"], M.SECTIONS.map(s => [s.n, s.I.toLocaleString('en-US'), `${r0(s.ratio)}×`, f(s.d, 2)]))}
      <p>menggunakan δ = <i>FL</i>³/(48<i>EI</i>). Memusingkan papan ke tepinya menjadikannya ${r0(EDGE.ratio)} kali lebih kaku; keratan-I meletakkan kebanyakan luasnya dalam dua <b>bebibir</b> yang jauh dari paksi, disambung oleh <b>web</b> yang nipis, dan ${r0(IB.ratio)} kali lebih kaku lagi tanpa bahan tambahan. Keratan kotak dan tiub berfungsi dengan cara yang sama dan juga menentang kilasan, itulah sebabnya rangka menggunakan tiub.</p>`,
    cam: { target: [ST.beams - 1, 3.3, 0], az: 20, el: 14, dist: 42 }, lit: 'ibeam', look: {}, scene: 'beams',
    fig: "Tiga alang dengan satu luas",
  },
  {
    kicker: "B3.2 · IB Teknologi Reka Bentuk HL", title: "Memilih struktur", sub: "sebuah bangku perkhemahan",
    body: `
      <p class="lede">Memilih struktur bermaksud memadankan cara ia membawa beban dengan apa yang perlu dilakukan oleh produk: beban (dan cara ia berubah), jisim, saiz, kos, bahan dan proses yang ada, dan cara pengguna mengendalikannya.</p>
      <p>Bangku perkhemahan mesti menahan orang dewasa, ringan untuk dibawa dan padat apabila dibungkus. <b>Rangka</b> sesuai untuknya: tiga kaki tiub aluminium, disegitigakan oleh tempat duduk, dengan tempat duduk <b>tekstil</b> yang hanya membawa tegangan. Tiga kaki sentiasa berdiri kukuh di atas tanah yang tidak rata.</p>
      <p>Semak kaki untuk pengguna ${St.m} kg yang duduk dengan kuat, menggandakan beban seketika (faktor dinamik ${St.dyn}). Setiap kaki condong ${St.ang}° daripada menegak:</p>
      <div class="eq">${tex(String.raw`F_\text{leg} = \frac{${St.dyn}\times${St.m}\times${M.G}}{${St.legs}\cos ${St.ang}^\circ} = ${r0(St.leg)}\ \text{N}, \qquad \sigma = \frac{${r0(St.leg)}}{${f(St.A, 1)}\ \text{mm}^2} = ${f(St.sigma, 1)}\ \text{MPa}`)}</div>
      <p>bagi tiub ${St.D} mm dengan dinding ${St.t} mm. Berbanding ${R.sy} MPa bagi aluminium, itu ialah faktor keselamatan kira-kira ${r0(St.fos)} dalam penghancuran; had sebenar ialah lengkungan kaki langsing dan kekuatan sambungan, yang akan diuji pada prototaip.</p>
      <ul>
      <li><b>Rangka</b>: ringan, dibungkus rata, murah daripada tiub stok; sambungan perlu direka.</li>
      <li><b>Cangkerang</b>: bangku plastik yang diacu, boleh disusun dan satu bahagian, tetapi besar untuk dibawa.</li>
      <li><b>Jisim</b>: tempat duduk balak pepejal: stabil dan ringkas, jauh terlalu berat untuk dibawa.</li>
      </ul>`,
    cam: { target: [ST.choose, 3.6, 0], az: 24, el: 16, dist: 30 }, lit: 'legs', look: {}, scene: 'choose',
    fig: "Sebuah bangku tripod di bawah orang yang duduk",
  },
];

const load = s => { const a = M.shelfAt(M.U(s, 'loads')); return S.Wd + S.Wl * a.books + S.Wb * a.ring; };
export const PLATES = {
  shelf: { text: `Papan rak: ${S.L} m panjang, ${S.m} kg. Beratnya ialah beban mati, tersebar di sepanjangnya.`, facts: s => [["beban mati", `${f(S.Wd, 1)} N`], ["jumlah sekarang", `${r0(load(s))} N`]] },
  brackets: { text: "Dua pendakap membawa rak ke dinding dan lantai.", facts: s => [['each', `${r0(load(s) / 2)} N`]] },
  deadload: { text: "Beban mati: berat struktur itu sendiri. Ia tidak pernah berubah.", facts: () => [['board', `${f(S.Wd, 1)} N`]] },
  books: { text: "Beban hidup: buku. Ia diletakkan dan diambil.", facts: () => [['books', `${f(S.Wl, 1)} N`]] },
  dropbox: { text: "Kotak yang dijatuhkan ialah beban dinamik: rak melampaui kepada dua kali lenturan statik, kemudian reda.", facts: s => [['box', `${f(S.Wb, 1)} N`], ['peak', `${f(S.peak, 1)} N`], ['now', `${r0(S.Wb * M.shelfAt(M.U(s, 'loads')).ring)} N`]] },
  reactions: { text: "Pendakap menolak ke atas dengan separuh jumlah beban setiap satu.", facts: s => [['each', `${r0(load(s) / 2)} N`]] },
  ...Object.fromEntries(M.FORCES.map(([n, d, e]) => [n, { text: `${cap(n)} ${d}.`, facts: () => [['examples', e]] }])),
  rod: { text: `Rod penyangkut aluminium, ${R.d} mm lebar. Regangannya dilukis 200 kali lebih besar.`, facts: s => { const F = R.F * M.sweep(M.U(s, 'stress'), 0, 1), sg = F / R.A; return [['F', `${r0(F)} N`], ['σ', `${f(sg, 1)} MPa`], ['ΔL', `${f(sg / (R.E * 1000) * R.L, 2)} mm`]]; } },
  beamtop: { text: "Alang tempat rod itu tergantung.", facts: () => [] },
  weight: { text: "Beban pada rod.", facts: () => [['maximum', `${R.F} N`]] },
  ssline: { text: "Tegasan melawan terikan: garis lurus berkecerunan E sehingga kekuatan alah.", facts: () => [['E', `${R.E} GPa`], ['yield', `${R.sy} MPa`]] },
  working: { text: "Tegasan kerja, F/A, dalam setiap rod di bawah beban yang sama.", facts: () => [[`${R.d} mm`, `${f(R.sigma, 1)} MPa`], [`${Fo.d2} mm`, `${f(Fo.s2, 1)} MPa`]] },
  margin: { text: "Margin antara tegasan kerja dan alah. FoS = alah ÷ kerja.", facts: () => [[`${R.d} mm`, `FoS ${f(Fo.now, 2)}`], [`${Fo.d2} mm`, `FoS ${f(Fo.fos2, 2)}`]] },
  yieldline: { text: "Kekuatan alah aluminium 6061-T6 (lazim).", facts: () => [['σ_y', `${R.sy} MPa`]] },
  need: { text: `Tegasan kerja terbesar yang mengekalkan faktor keselamatan ${Fo.need}.`, facts: () => [['limit', `${f(R.sy / Fo.need, 1)} MPa`], ["rod terkecil", `${f(Fo.dreq, 2)} mm`]] },
  sections: { text: "Kedua-dua rod dilihat dari hujung. Luas bertambah dengan kuasa dua diameter.", facts: () => [[`${R.d} mm`, `${f(R.A, 1)} mm²`], [`${Fo.d2} mm`, `${f(Fo.A2, 1)} mm²`]] },
  ...Object.fromEntries(M.KINDS.map(([n, d, e]) => [n, { text: `Struktur ${n}: ${d}.`, facts: () => [['examples', e]] }])),
  kload: { text: "Beban ditekan pada setiap struktur secara bergilir.", facts: s => [['on', M.KINDS[M.cycle(s, 'kinds', 3).k][0]]] },
  square: { text: "Empat anggota dan empat sambungan pasak: ia boleh berubah bentuk tanpa mana-mana anggota berubah panjang.", facts: s => [['lean', `${r0(M.RACK * M.sweep(M.U(s, 'triang'), 0, 1))}°`]] },
  braced: { text: "Segi empat sama yang sama dibahagi kepada dua segi tiga. Ia mengekalkan bentuknya.", facts: () => [['lean', '0°']] },
  diagonal: { text: "Penyokong pepenjuru: satu anggota menjadikan rangka tegar. Ditolak ke arah ini ia ialah penopang; ditolak ke arah lain, tali ikat.", facts: () => [] },
  push: { text: "Beban sisi yang sama pada kedua-dua rangka.", facts: () => [] },
  rafters: { text: "Kasau membawa beban turun ke penyokong dalam mampatan.", facts: s => [['force', `${f(Tr.Fr * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN M`], ["pada beban penuh", `${f(Tr.Fr, 1)} kN`]] },
  tie: { text: "Tali ikat menahan kaki kasau bersama, dalam tegangan.", facts: s => [['force', `${f(Tr.Ft * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN T`], ["pada beban penuh", `${f(Tr.Ft, 1)} kN`]] },
  supports: { text: "Pasak di satu hujung dan penggelek di hujung yang lain, supaya kekuda boleh mengembang dengan bebas.", facts: s => [['each', `${f(Tr.R * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN`]] },
  apexload: { text: "Beban pada puncak.", facts: s => [['P', `${f(Tr.P * M.sweep(M.U(s, 'truss'), 0, 1), 1)} kN`]] },
  ...Object.fromEntries(M.SECTIONS.map(x => [x.k, { text: `${cap(x.n)}: keratan ${x.area} mm².`, facts: () => [['I', `${x.I.toLocaleString('en-US')} mm⁴`], ['deflection', `${f(x.d, 2)} mm`]] }])),
  bsupports: { text: "Penyokong di bawah setiap hujung setiap alang.", facts: () => [['span', `${B.L} mm`]] },
  bload: { text: "Beban yang sama di tengah setiap rasuk.", facts: () => [['F', `${B.F} N`]] },
  legs: { text: `Tiga kaki tiub aluminium, ${St.D} mm × ${St.t} mm, dalam mampatan.`, facts: s => [["bagi setiap kaki sekarang", `${r0(St.W * M.sitAt(M.U(s, 'choose')) / St.legs / Math.cos(St.ang * Math.PI / 180))} N`], ['design', `${r0(St.leg)} N`]] },
  seat: { text: "Tempat duduk tekstil dalam tegangan antara kaki.", facts: () => [] },
  sitter: { text: `Orang ${St.m} kg yang duduk. Duduk dengan kuat menggandakan beban seketika.`, facts: s => [["beban sekarang", `${r0(St.W * M.sitAt(M.U(s, 'choose')))} N`]] },
};
