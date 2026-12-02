// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, L = M.LEVER, Bl = M.BELL, S = M.SPUR, C = M.COMP, W = M.WORM, Rk = M.RACK, Bt = M.BELT, Bk = M.BIKE, Tk = M.TACKLE, Gb = M.GEARBOX, Cr = M.CAR;
const cap = s => s[0].toUpperCase() + s.slice(1);

export const PAGES = [
  {
    kicker: "Bab 6", title: "Mekanisme", sub: "mengubah gerakan dan daya",
    body: `
      <p class="lede">Mekanisme mengambil gerakan dan daya input dan menukarnya menjadi output yang diperlukan oleh produk: lebih pantas atau lebih perlahan, lebih kuat atau lebih lemah, membulat atau lurus, ke arah ini atau itu.</p>
      <p>Bab ini bermula dengan empat jenis <b>gerakan</b>, kemudian mekanisme paling mudah, <b>tuil</b>, dan idea yang dikongsi oleh setiap mekanisme: <b>kelebihan mekanikal</b>, <b>nisbah halaju</b> dan <b>kecekapan</b>.</p>
      <p>Ia diteruskan dengan <b>pautan</b>, <b>gear</b> (gear lurus, perantara, gubahan, cacing, rak dan pinion, serong), <b>tali sawat dan rantai</b>, dan <b>sesondol</b>, masing-masing dengan contoh yang diselesaikan, dan berakhir dengan memilih mekanisme untuk sesuatu produk.</p>`,
    cam: { target: [ST.motion, 2.6, 0], az: 10, el: 14, dist: 54 }, lit: 'rotary', look: {}, scene: 'motion',
    fig: "Empat jenis gerakan",
  },
  {
    kicker: "A3.3 · IB Teknologi Reka Bentuk HL", title: "Jenis gerakan", sub: "lelurus, putaran, salingan, ayunan",
    body: `
      ${tbl(['motion', "apa itu", 'examples'], M.MOTIONS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>Kebanyakan mesin mengambil satu jenis gerakan masuk dan memberi jenis lain keluar. Motor elektrik memberi gerakan <b>putaran</b>; mekanisme boleh menukarnya menjadi gerakan <b>salingan</b> bilah gergaji jig (engkol dan peluncur), gerakan <b>lelurus</b> tingkap kereta (rak dan pinion) atau sapuan <b>ayunan</b> pengelap (engkol dan pengayun).</p>
      <p>Setiap mekanisme juga menukar ganti daya dengan jarak. Ia boleh menjadikan daya output lebih besar daripada input, tetapi hanya dengan menjadikannya bergerak dalam jarak yang lebih pendek, jadi kerja yang dimasukkan, daya × jarak, tidak pernah kurang daripada kerja yang diperoleh.</p>`,
    cam: { target: [ST.motion, 2.6, 0], az: 0, el: 8, dist: 50 }, lit: 'reciprocating', look: {}, scene: 'motion',
    fig: "Lelurus, putaran, salingan dan ayunan",
  },
  {
    kicker: "A3.3 · IB Teknologi Reka Bentuk HL", title: "Tuas", sub: "kelebihan mekanikal dan nisbah halaju",
    body: `
      <p class="lede"><b>Tuil</b> ialah bar tegar yang berputar pada sebuah pasak, iaitu <b>fulkrum</b>. <b>Usaha</b> yang dikenakan pada satu titik menggerakkan <b>beban</b> pada titik lain.</p>
      ${tbl(['class', 'arrangement', 'examples'], M.CLASSES.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>Mengambil momen pada fulkrum, usaha × jaraknya = beban × jaraknya. Tuil pemetik ${L.a} m panjang di sebelah usaha fulkrum dan ${L.b} m di sebelah beban mengangkat beban ${L.load} N dengan</p>
      <div class="eq">${tex(String.raw`E = \frac{${L.load}\times${L.b}}{${L.a}} = ${f(L.effort, 0)}\ \text{N}, \qquad \text{MA} = \frac{\text{load}}{\text{effort}} = \frac{${L.load}}{${f(L.effort, 0)}} = ${f(L.MA, 0)}`)}</div>
      <p><b>Kelebihan mekanikal</b> (MA) ialah beban ÷ usaha. <b>Nisbah halaju</b> (VR) ialah jarak yang digerakkan usaha ÷ jarak yang digerakkan beban: di sini hujung usaha berayun ${f(L.MA, 0)} kali lebih jauh, jadi VR = ${f(L.MA, 0)} juga. Tanpa geseran MA = VR; dalam mekanisme sebenar MA lebih kecil.</p>
      <p>Tuil kelas 2 sentiasa mempunyai MA lebih besar daripada 1. Tuil kelas 3 mempunyai MA kurang daripada 1: ia melepaskan daya untuk mendapat jarak dan kelajuan, seperti lengan bawah anda.</p>`,
    cam: { target: [ST.lever + 1.6, 4.4, 0], az: 0, el: 8, dist: 44 }, lit: 'effort', look: {}, scene: 'lever',
    fig: "Satu tuas kelas 1, dengan kelas 2 dan 3",
  },
  {
    kicker: "A3.3 · IB Teknologi Reka Bentuk HL", title: "Pautan", sub: "engkol loceng dan gerakan selari",
    body: `
      <p class="lede"><b>Pautan</b> ialah set pautan tegar yang disambung oleh pasak. Ia membawa gerakan ke tempat yang diperlukan dan boleh mengubah arah, saiz atau dayanya.</p>
      ${tbl(['linkage', "apa yang dilakukannya", 'examples'], M.LINKS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p><b>Engkol loceng</b> ialah tuil berbentuk L dengan pasak di penjuru. Dalam rajah, lengan input ialah ${Bl.a} mm dan lengan output ${Bl.b} mm. Tolakan ${Bl.F} N yang bergerak ${Bl.x} mm memberi</p>
      <div class="eq">${tex(String.raw`F_\text{out} = ${Bl.F}\times\frac{${Bl.a}}{${Bl.b}} = ${f(Bl.Fout, 0)}\ \text{N}, \qquad x_\text{out} = ${Bl.x}\times\frac{${Bl.b}}{${Bl.a}} = ${f(Bl.xout, 0)}\ \text{mm}`)}</div>
      <p>pada sudut tegak dengan input. Kerja masuk dan keluar adalah sama, ${Bl.F} × ${Bl.x} = ${f(Bl.Fout, 0)} × ${f(Bl.xout, 0)} N mm, jika geseran diabaikan.</p>
      <p><b>Pautan selari</b> di sebelah kanan menggunakan dua pautan sama panjang yang dipasak pada jarak yang sama di kedua-dua hujung: keempat-empat pasak sentiasa membentuk segi empat selari, jadi dulang kekal mendatar apabila berayun keluar dari kotak.</p>`,
    cam: { target: [ST.link, 3.4, 0], az: 0, el: 8, dist: 56 }, lit: 'bellcrank', look: {}, scene: 'link',
    fig: "Satu engkol loceng dan satu pautan selari",
  },
  {
    kicker: "A3.3 · IB Teknologi Reka Bentuk HL", title: "Gear", sub: "nisbah halaju, gear perantara dan tork",
    body: `
      <p class="lede"><b>Gear lurus</b> ialah roda bergigi pada syaf selari. Gigi yang bertemu tidak boleh tergelincir, jadi pacuan adalah tepat, dan kedua-dua gear berputar dalam arah bertentangan.</p>
      <p>Setiap gigi gear pemacu menolak satu gigi gear kendalian, jadi kelajuannya berkadar songsang dengan bilangan giginya:</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{\text{teeth on driven}}{\text{teeth on driver}} = \frac{${S.z2}}{${S.z1}} = ${f(S.VR, 0)}, \qquad n_\text{out} = \frac{${S.n1}}{${f(S.VR, 0)}} = ${r0(S.n2)}\ \text{rpm}`)}</div>
      <p>Output berputar ${f(S.VR, 0)} kali lebih perlahan dan, tanpa geseran, dengan ${f(S.VR, 0)} kali ganda <b>tork</b> (daya memutar): gear kecil yang memacu gear besar menurunkan gear untuk daya; gear besar yang memacu gear kecil menaikkan gear untuk kelajuan.</p>
      <p>Gear ${S.zi} gigi di antara keduanya ialah <b>gear perantara</b>. Ia berputar pada ${r0(S.ni)} rpm tetapi terbatal daripada nisbah (${S.zi}/${S.z1} × ${S.z2}/${S.zi} = ${S.z2}/${S.z1}). Ia digunakan untuk menjadikan gear kendalian berputar ke arah yang <b>sama</b> dengan gear pemacu, atau untuk merapatkan jurang antara syaf.</p>`,
    cam: { target: [ST.gears + 1.2, 4.2, 0], az: 0, el: 6, dist: 52 }, lit: 'driven', look: {}, scene: 'gears',
    fig: "Satu gear pemacu, satu gear perantara dan satu gear dipacu",
  },
  {
    kicker: "B3.3 · IB Teknologi Reka Bentuk HL", title: "Rangkaian gear gubahan", sub: "nisbah besar dalam ruang kecil",
    body: `
      <p class="lede">Sepasang gear lurus jarang memberi lebih daripada kira-kira 6:1 tanpa gear kendalian menjadi sangat besar. <b>Sistem gubahan</b> meletakkan dua gear pada satu syaf supaya nisbah didarab.</p>
      <p>Dalam rajah, pinion motor A (${C.A} gigi) memacu B (${C.B} gigi). Dipasang pada syaf B ialah C (${C.C} gigi), yang memacu D (${C.D} gigi). B dan C berputar bersama.</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{B}{A}\times\frac{D}{C} = \frac{${C.B}}{${C.A}}\times\frac{${C.D}}{${C.C}} = ${f(C.VR1, 0)}\times${f(C.VR2, 0)} = ${f(C.VR, 0)}`)}</div>
      <div class="eq">${tex(String.raw`n_D = \frac{${C.n}\ \text{rpm}}{${f(C.VR, 0)}} = ${r0(C.nD)}\ \text{rpm}`)}</div>
      <p>Syaf tengah berputar pada ${C.n} ÷ ${f(C.VR1, 0)} = ${r0(C.nB)} rpm. Sepasang gear tunggal memerlukan gear ${C.A * C.VR} gigi untuk nisbah yang sama. Setiap pasangan yang bertemu membalikkan arah, jadi selepas dua pasangan D berputar ke arah yang sama dengan motor. Jam, pengisar makanan, pemutar skru elektrik dan kotak gear ialah sistem gubahan.</p>`,
    cam: { target: [ST.compound + 1.5, 4.6, 0], az: 20, el: 10, dist: 54 }, lit: 'gBC', look: {}, scene: 'compound',
    fig: "Satu rangkaian gubahan dua peringkat",
  },
  {
    kicker: "A3.3 · IB Teknologi Reka Bentuk HL", title: "Gear cacing, rak dan serong", sub: "gear yang mengubah paksi atau gerakan",
    body: `
      ${tbl(['gear', "apa yang dilakukannya", "digunakan dalam"], [
        ["<b>cacing dan roda</b>", "cacing seperti skru memacu roda pada syaf 90°; pengurangan besar dalam satu langkah; biasanya tidak boleh dipacu ke belakang (mengunci sendiri)", "pasak penala gitar, pintu pagar, kerekan"],
        ["<b>rak dan pinion</b>", "pinion berputar pada bar bergigi: putaran ↔ lelurus", "stereng kereta, mesin gerudi tegak, pintu pagar gelongsor"],
        ["<b>gear serong</b>", "gear berbentuk kon pada syaf yang bersudut, biasanya 90°", "gerudi tangan, pembeza kereta"],
      ])}
      <p><b>Cacing</b> satu permulaan menggerakkan roda sebanyak satu gigi bagi setiap putaran, jadi dengan roda ${W.z} gigi</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{\text{teeth on wheel}}{\text{starts on worm}} = \frac{${W.z}}{${W.starts}} = ${W.VR}, \qquad ${W.n}\ \text{rpm} \to ${r0(W.nout)}\ \text{rpm}`)}</div>
      <p>Harganya ialah kecekapan: cacing menggelongsor merentasi gigi roda, jadi banyak input hilang sebagai haba.</p>
      <p><b>Rak dan pinion</b> menggerakkan rak sebanyak satu lilitan bulatan pic pinion bagi setiap putaran. Pinion ${Rk.z} gigi dengan modul ${Rk.m} mm mempunyai diameter pic ${Rk.z} × ${Rk.m} = ${Rk.d} mm:</p>
      <div class="eq">${tex(String.raw`\text{travel per turn} = \pi d = \pi\times${Rk.d} = ${f(Rk.travel, 1)}\ \text{mm}`)}</div>`,
    cam: { target: [ST.special - 1, 3.8, 0], az: 14, el: 10, dist: 60 }, lit: 'worm', look: {}, scene: 'special',
    fig: "Cacing dan roda, rak dan pinion, pasangan serong",
  },
  {
    kicker: "A3.3 · IB Teknologi Reka Bentuk HL", title: "Takal, tali sawat dan rantai", sub: "pemacu antara syaf yang berjauhan",
    body: `
      <p class="lede"><b>Tali sawat</b> menyambung dua takal pada syaf yang berjarak. Kedua-dua pinggir bergerak pada kelajuan tali sawat, jadi kelajuan putarannya berkadar songsang dengan diameternya.</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{\text{driven diameter}}{\text{driver diameter}} = \frac{${Bt.d2}}{${Bt.d1}} = ${f(Bt.VR, 0)}, \qquad n_\text{out} = \frac{${Bt.n1}}{${f(Bt.VR, 0)}} = ${r0(Bt.n2)}\ \text{rpm}`)}</div>
      <p>Tali sawat senyap, murah, tidak memerlukan pelinciran dan menyerap kejutan; tali sawat rata atau V boleh <b>tergelincir</b> jika terlebih beban, yang melindungi mesin tetapi menjadikan nisbahnya tidak tepat. Tali sawat bergigi (pemasaan) tidak boleh tergelincir, jadi ia digunakan di tempat syaf mesti kekal seirama, seperti dalam pencetak 3D.</p>
      <p><b>Rantai dan gear rantai</b> berfungsi dengan cara yang sama dengan gigi, jadi ia juga tidak boleh tergelincir. Pada basikal, cincin rantai ${Bk.ring} gigi yang memacu gear rantai ${Bk.sprocket} gigi memutar roda belakang ${f(Bk.turns, 0)} kali bagi setiap putaran pedal; roda ${Bk.wheel} m kemudian bergolek</p>
      <div class="eq">${tex(String.raw`${f(Bk.turns, 0)}\times\pi\times${Bk.wheel} = ${f(Bk.dist, 2)}\ \text{m per turn of the pedals}`)}</div>
      <p>Di sini nisbahnya ialah gear <i>naik</i>: kelajuan diperoleh untuk daya yang dilepaskan.</p>`,
    cam: { target: [ST.belt - 0.2, 3.6, 0], az: 0, el: 6, dist: 38 }, lit: 'belt', look: {}, scene: 'belt',
    fig: "Satu pemacu tali sawat",
  },
  {
    kicker: "A3.3 · IB Teknologi Reka Bentuk HL", title: "Sesondol dan pengikut", sub: "gerakan putaran menjadi naik dan turun yang berjadual",
    body: `
      <p class="lede"><b>Sesondol</b> ialah cakera berbentuk pada syaf yang berputar. <b>Pengikut</b> yang bersandar pada pinggirnya naik dan turun apabila ia berputar, menukar gerakan putaran menjadi gerakan salingan dengan sebarang pemasaan yang dilukis oleh pereka bentuk.</p>
      ${tbl(['cam', "gerakan pengikut"], [["<b>eksentrik</b> (bulatan di luar pusat)", "naik dan turun yang licin dan berterusan"], ["<b>pear</b>", "<b>rehat</b> yang panjang (tiada gerakan), kemudian naik dan turun"], ["<b>siput (jatuh)</b>", "naik perlahan, kemudian jatuh tiba-tiba; ia hanya boleh berputar satu arah"], ["<b>hati</b>", "naik dan turun yang stabil pada kelajuan malar"]])}
      <p>Sesondol bentuk pear dalam rajah mempunyai bulatan tapak ${M.CAM.R0} mm dan hidung yang mengangkat pengikut <b>mata pisau</b> sebanyak ${M.CAM.lift} mm. <b>Graf sesarannya</b> menunjukkan angkatan pengikut melawan sudut sesondol: rehat selama 180°, naik dalam 90° dan turun dalam 90°. Satu putaran sesondol ialah satu kitar.</p>
      <p>Pengikut boleh jenis <b>mata pisau</b> (tepat tetapi cepat haus), <b>penggelek</b> (geseran rendah, untuk sesondol pantas) atau <b>rata</b>. Ia dipegang pada sesondol oleh graviti atau spring. Sesondol memasakan injap dalam enjin kereta dan menggerakkan banyak automata dan mainan.</p>`,
    cam: { target: [ST.cam + 1.5, 4.2, 0], az: 0, el: 6, dist: 54 }, lit: 'cam', look: {}, scene: 'cam',
    fig: "Satu sesondol pir dan graf sesarannya",
  },
  {
    kicker: "A3.3 · IB Teknologi Reka Bentuk HL", title: "Kecekapan", sub: "kerja keluar berbanding kerja masuk",
    body: `
      <p class="lede">Geseran, lenturan dan ketergelinciran membazirkan sebahagian kerja yang dimasukkan ke dalam setiap mekanisme, kebanyakannya sebagai haba. <b>Kecekapan</b> ialah pecahan yang keluar sebagai kerja berguna:</p>
      <div class="eq">${tex(String.raw`\eta = \frac{\text{useful work out}}{\text{work in}} = \frac{\text{MA}}{\text{VR}}`)}</div>
      <p>Takal dan tali dalam rajah mempunyai ${Tk.n} bahagian tali yang memegang blok bergerak, jadi VR = ${Tk.VR}. Ia mengangkat ${Tk.load} N dengan usaha ${Tk.effort} N:</p>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${Tk.load}}{${Tk.effort}} = ${f(Tk.MA, 1)}, \qquad \eta = \frac{${f(Tk.MA, 1)}}{${Tk.VR}} = ${r0(Tk.eff * 100)}\%`)}</div>
      <p>Mengangkat beban ${Tk.h} m bermaksud menarik ${f(Tk.n * Tk.h, 1)} m tali: kerja masuk ${Tk.effort} × ${f(Tk.n * Tk.h, 1)} = ${r0(Tk.win)} J, kerja berguna keluar ${Tk.load} × ${Tk.h} = ${r0(Tk.wout)} J. Baki ${r0(Tk.win - Tk.wout)} J memanaskan galas takal dan tali.</p>
      <p>Perkara yang sama berlaku bagi kuasa: kotak gear yang menerima ${Gb.pin} W dan memberi ${Gb.pout} W adalah ${r0(Gb.eff * 100)}% cekap. Pelinciran, galas bebola dan peringkat yang lebih sedikit meningkatkan kecekapan.</p>`,
    cam: { target: [ST.eff - 0.5, 5, 0], az: 0, el: 6, dist: 52 }, lit: 'work', look: {}, scene: 'eff',
    fig: "Satu sistem takal dan kerjanya",
  },
  {
    kicker: "B3.3 · IB Teknologi Reka Bentuk HL", title: "Memilih mekanisme", sub: "kotak gear kereta mainan",
    body: `
      <p class="lede">Memilih mekanisme bermula daripada gerakan yang diperlukan oleh produk dan gerakan yang ada: jenis gerakan, kelajuan dan daya, arah, ruang, kos, bunyi bising dan kecekapan.</p>
      <p>Motor kecil kereta mainan berjalan pada ${Cr.motor} rpm; rodanya patut berputar pada kira-kira ${Cr.wheel} rpm. Ia memerlukan</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{${Cr.motor}}{${Cr.wheel}} = ${f(Cr.VR, 0)}`)}</div>
      ${tbl(['option', 'for', 'against'], [
        [`<b>cacing dan roda</b>, ${f(Cr.VR, 0)} gigi`, "satu peringkat, padat, memutarkan pacuan 90° ke gandar", `kecekapan rendah (sekitar ${r0(Cr.worm * 100)}%, lazim), menyusutkan bateri`],
        [`<b>gear lurus gubahan</b>, ${Cr.p}→${Cr.g1} dan ${Cr.p}→${Cr.g2}`, `${Cr.VR1} × ${Cr.VR2} = ${f(Cr.VR1 * Cr.VR2, 0)}; kira-kira ${r0(Cr.eff2 * 100)}% cekap (${r0(Cr.spur * 100)}% bagi setiap peringkat, lazim)`, "lebih banyak bahagian; memerlukan syaf selari"],
        ["<b>tali sawat</b>", "senyap, murah, melindungi motor dengan tergelincir", `takal ${f(Cr.VR, 0)}:1 akan jauh terlalu besar`],
      ])}
      <p>Sistem gubahan menang untuk mainan bateri: dua peringkat acuan yang murah memberi nisbah itu dan membazirkan sedikit tenaga. Cacing sesuai untuk pacuan perlahan yang mengunci sendiri, seperti pintu garaj atau jek pengangkat, di mana menghalang beban tergelincir balik lebih penting daripada kecekapan.</p>`,
    cam: { target: [ST.choose + 1.4, 4.4, 0], az: 14, el: 8, dist: 48 }, lit: 'stage2', look: {}, scene: 'choose',
    fig: "Satu kotak gear dua peringkat memacu roda",
  },
];

const Lth = s => M.leverAt(M.U(s, 'lever'));
export const PLATES = {
  ...Object.fromEntries(M.MOTIONS.map(([n, d, e]) => [n, { text: `Gerakan ${cap(n)}: ${d}.`, facts: () => [['examples', e]] }])),
  fulcrum: { text: "Fulkrum: pangsi.", facts: () => [] },
  crowbar: { text: "Tuil kelas 1: fulkrum di antara usaha dan beban.", facts: s => [['tilt', `${f(Lth(s) * 180 / Math.PI, 0)}°`], ["MA = VR", f(L.MA, 0)]] },
  lload: { text: "Beban, dekat dengan fulkrum.", facts: () => [['load', `${L.load} N`], ['arm', `${L.b} m`]] },
  effort: { text: "Usaha, jauh daripada fulkrum: satu perenam daya, enam kali ganda jarak.", facts: () => [['effort', `${f(L.effort, 0)} N`], ['arm', `${L.a} m`]] },
  classes: { text: "Kelas 2 (beban di tengah) dan kelas 3 (usaha di tengah).", facts: () => M.CLASSES.slice(1).map(([n, , e]) => [n, e]) },
  bellcrank: { text: "Engkol loceng: tuil berbentuk L. Ia memutarkan gerakan sebanyak 90°.", facts: () => [['arms', `${Bl.a} mm, ${Bl.b} mm`], ['force', `× ${f(Bl.a / Bl.b, 1)}`], ['distance', `× ${f(Bl.b / Bl.a, 0)}`]] },
  bellin: { text: "Tolakan input.", facts: () => [['force', `${Bl.F} N`], ['travel', `${Bl.x} mm`]] },
  bellout: { text: "Angkatan output.", facts: () => [['force', `${f(Bl.Fout, 0)} N`], ['travel', `${f(Bl.xout, 0)} mm`]] },
  parallel: { text: "Pautan selari: keempat-empat pasak sentiasa membentuk segi empat selari, jadi dulang kekal mendatar.", facts: () => [] },
  driver: { text: "Gear pemacu, pada syaf motor.", facts: () => [['teeth', `${S.z1}`], ['speed', `${S.n1} rpm`]] },
  idler: { text: "Gear perantara: ia membalikkan arah gear kendalian tetapi tidak mengubah nisbah.", facts: () => [['teeth', `${S.zi}`], ['speed', `${r0(S.ni)} rpm`]] },
  driven: { text: "Gear kendalian: tiga kali ganda gigi, satu pertiga kelajuan.", facts: () => [['teeth', `${S.z2}`], ['speed', `${r0(S.n2)} rpm`], ['VR', f(S.VR, 0)]] },
  gframe: { text: "Bingkai yang memegang syaf.", facts: () => [] },
  gA: { text: "Gear A, pinion motor.", facts: () => [['teeth', `${C.A}`], ['speed', `${C.n} rpm`]] },
  gBC: { text: "Gear B dan C berkongsi syaf, jadi ia berputar bersama: nisbah didarab.", facts: () => [['B', `${C.B} teeth`], ['C', `${C.C} teeth`], ['speed', `${r0(C.nB)} rpm`]] },
  gD: { text: "Gear D, output.", facts: () => [['teeth', `${C.D}`], ['speed', `${r0(C.nD)} rpm`], ['VR', f(C.VR, 0)]] },
  shafts: { text: "Syaf dan motor.", facts: () => [] },
  worm: { text: "Cacing dan roda: satu gigi roda bagi setiap putaran cacing satu permulaan.", facts: () => [['VR', `${W.VR}`], ['speed', `${W.n} → ${r0(W.nout)} rpm`]] },
  rack: { text: "Rak dan pinion: gerakan putaran menjadi lelurus.", facts: () => [["diameter pic", `${Rk.d} mm`], ["jarak gerak bagi setiap putaran", `${f(Rk.travel, 1)} mm`]] },
  bevel: { text: "Pasangan serong: dua gear kon memutarkan pacuan sebanyak 90°.", facts: () => [['teeth', `${M.BEVEL.z} and ${M.BEVEL.z}`], ['VR', '1']] },
  pdriver: { text: "Takal pemacu kecil pada motor.", facts: () => [['diameter', `${Bt.d1} mm`], ['speed', `${Bt.n1} rpm`]] },
  pdriven: { text: "Takal dipacu yang besar.", facts: () => [['diameter', `${Bt.d2} mm`], ['speed', `${r0(Bt.n2)} rpm`]] },
  belt: { text: "Tali sawat: satu kelajuan sepanjang lilitan, jadi kedua-dua pinggir bergerak sama laju.", facts: () => [['VR', f(Bt.VR, 0)]] },
  cam: { text: "Sesondol pear: rehat, kemudian naik dan turun.", facts: s => [['angle', `${r0(360 * M.U(s, 'cam'))}°`]] },
  follower: { text: "Pengikut mata pisau, dipandu untuk bergerak lurus ke atas dan ke bawah.", facts: s => [['lift', `${f(M.camTop(2 * Math.PI * M.U(s, 'cam')), 1)} mm`]] },
  liftgraph: { text: "Graf sesaran: angkatan pengikut melawan sudut sesondol.", facts: () => [['dwell', '180°'], ['rise', '90°'], ['fall', '90°']] },
  upper: { text: "Blok tetap: dua takal tergantung pada alang.", facts: () => [] },
  lower: { text: "Blok bergerak dan bebannya, dipegang oleh empat bahagian tali.", facts: s => [['lifted', `${f(Tk.h * M.hoistAt(M.U(s, 'eff')), 2)} m`]] },
  rope: { text: "Empat bahagian berkongsi beban, jadi hujung bebas bergerak empat kali lebih jauh daripada beban: VR = 4.", facts: () => [['VR', `${Tk.VR}`]] },
  teffort: { text: "Daya usaha pada hujung bebas tali.", facts: () => [['effort', `${Tk.effort} N`], ['MA', f(Tk.MA, 1)]] },
  work: { text: "Kerja masuk (usaha × jarak tarikan) berbanding kerja berguna keluar (beban × ketinggian).", facts: s => { const w = M.hoistAt(M.U(s, 'eff')); return [['in', `${r0(Tk.win * w)} J`], ['out', `${r0(Tk.wout * w)} J`], ['efficiency', `${r0(Tk.eff * 100)}%`]]; } },
  motor: { text: "Motor DC kecil dengan pinion 10 gigi.", facts: () => [['speed', `${Cr.motor} rpm`]] },
  stage1: { text: "Peringkat pertama, dan pinion pada syaf yang sama.", facts: () => [['VR', `${Cr.VR1}`], ['speed', `${r0(Cr.motor / Cr.VR1)} rpm`]] },
  stage2: { text: "Peringkat kedua memutar gandar dan roda.", facts: () => [['VR', `${Cr.VR2}`], ['overall', f(Cr.VR, 0)], ['speed', `${Cr.wheel} rpm`]] },
};
