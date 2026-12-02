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
    kicker: "Bab 6", title: "Mekanisme", sub: "mengubah gerak dan gaya",
    body: `
      <p class="lede">Mekanisme menerima gerak dan gaya masukan lalu mengubahnya menjadi keluaran yang dibutuhkan sebuah produk: lebih cepat atau lebih lambat, lebih kuat atau lebih lemah, melingkar atau lurus, ke arah ini atau itu.</p>
      <p>Bab ini dimulai dengan empat jenis <b>gerak</b>, lalu mekanisme paling sederhana, yaitu <b>tuas</b>, dan gagasan yang dimiliki setiap mekanisme: <b>keuntungan mekanik</b>, <b>rasio kecepatan</b>, dan <b>efisiensi</b>.</p>
      <p>Bab ini berlanjut ke <b>penghubung</b> (linkage), <b>roda gigi</b> (lurus, perantara, majemuk, cacing, batang gigi dan pinion, kerucut), <b>sabuk dan rantai</b>, dan <b>nok</b> (cam), masing-masing dengan contoh soal, dan ditutup dengan memilih mekanisme untuk sebuah produk.</p>`,
    cam: { target: [ST.motion, 2.6, 0], az: 10, el: 14, dist: 54 }, lit: 'rotary', look: {}, scene: 'motion',
    fig: "Empat jenis gerak",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "Jenis gerak", sub: "linear, rotari, bolak-balik, berosilasi",
    body: `
      ${tbl(['motion', "apa itu", 'examples'], M.MOTIONS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>Kebanyakan mesin menerima satu jenis gerak dan memberikan jenis lain. Motor listrik memberi gerak <b>rotari</b>; sebuah mekanisme dapat mengubahnya menjadi gerak <b>bolak-balik</b> bilah gergaji jigsaw (engkol dan penggeser), gerak <b>linear</b> kaca jendela mobil (batang gigi dan pinion), atau sapuan <b>berosilasi</b> penyeka kaca (engkol dan pengayun).</p>
      <p>Setiap mekanisme juga menukar gaya dengan jarak. Ia dapat membuat gaya keluaran lebih besar daripada masukan, tetapi hanya dengan membuatnya bergerak lebih pendek, sehingga usaha yang dimasukkan, gaya × jarak, tidak pernah kurang dari usaha yang diperoleh.</p>`,
    cam: { target: [ST.motion, 2.6, 0], az: 0, el: 8, dist: 50 }, lit: 'reciprocating', look: {}, scene: 'motion',
    fig: "Linear, rotari, bolak-balik, dan berosilasi",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "Tuas", sub: "keuntungan mekanis dan rasio kecepatan",
    body: `
      <p class="lede"><b>Tuas</b> adalah batang kaku yang berputar terhadap sebuah poros, yaitu <b>titik tumpu</b> (fulcrum). <b>Kuasa</b> (effort) yang diberikan di satu titik menggerakkan <b>beban</b> di titik lain.</p>
      ${tbl(['class', 'arrangement', 'examples'], M.CLASSES.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>Dengan menghitung momen terhadap titik tumpu, kuasa × jaraknya = beban × jaraknya. Linggis sepanjang ${L.a} m di sisi kuasa titik tumpu dan ${L.b} m di sisi beban mengangkat beban ${L.load} N dengan</p>
      <div class="eq">${tex(String.raw`E = \frac{${L.load}\times${L.b}}{${L.a}} = ${f(L.effort, 0)}\ \text{N}, \qquad \text{MA} = \frac{\text{load}}{\text{effort}} = \frac{${L.load}}{${f(L.effort, 0)}} = ${f(L.MA, 0)}`)}</div>
      <p><b>Keuntungan mekanik</b> (mechanical advantage, MA) adalah beban ÷ kuasa. <b>Rasio kecepatan</b> (velocity ratio, VR) adalah jarak gerak kuasa ÷ jarak gerak beban: di sini ujung kuasa berayun ${f(L.MA, 0)} kali lebih jauh, sehingga VR = ${f(L.MA, 0)} juga. Tanpa gesekan MA = VR; pada mekanisme nyata MA lebih kecil.</p>
      <p>Tuas kelas 2 selalu punya MA lebih besar dari 1. Tuas kelas 3 punya MA kurang dari 1: ia melepaskan gaya untuk memperoleh jarak dan kecepatan, seperti lengan bawahmu.</p>`,
    cam: { target: [ST.lever + 1.6, 4.4, 0], az: 0, el: 8, dist: 44 }, lit: 'effort', look: {}, scene: 'lever',
    fig: "Tuas kelas 1, dengan kelas 2 dan 3",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "Sambungan batang", sub: "engkol siku dan gerak sejajar",
    body: `
      <p class="lede"><b>Penghubung</b> (linkage) adalah himpunan batang kaku yang disambung dengan pivot. Ia membawa gerak ke tempat yang dibutuhkan dan dapat mengubah arah, besar, atau gayanya.</p>
      ${tbl(['linkage', "fungsinya", 'examples'], M.LINKS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p><b>Engkol siku</b> (bell crank) adalah tuas berbentuk L dengan pivot di sudutnya. Pada gambar, lengan masukan ${Bl.a} mm dan lengan keluaran ${Bl.b} mm. Dorongan ${Bl.F} N yang bergerak ${Bl.x} mm memberi</p>
      <div class="eq">${tex(String.raw`F_\text{out} = ${Bl.F}\times\frac{${Bl.a}}{${Bl.b}} = ${f(Bl.Fout, 0)}\ \text{N}, \qquad x_\text{out} = ${Bl.x}\times\frac{${Bl.b}}{${Bl.a}} = ${f(Bl.xout, 0)}\ \text{mm}`)}</div>
      <p>tegak lurus terhadap masukan. Usaha masuk dan keluar sama, ${Bl.F} × ${Bl.x} = ${f(Bl.Fout, 0)} × ${f(Bl.xout, 0)} N mm, jika gesekan diabaikan.</p>
      <p><b>Penghubung paralel</b> di sebelah kanan memakai dua penghubung sama panjang yang dipivot dengan jarak yang sama di kedua ujungnya: keempat pivot selalu membentuk jajar genjang, sehingga nampan tetap datar ketika berayun keluar dari kotak.</p>`,
    cam: { target: [ST.link, 3.4, 0], az: 0, el: 8, dist: 56 }, lit: 'bellcrank', look: {}, scene: 'link',
    fig: "Engkol siku dan sambungan sejajar",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "Roda gigi", sub: "rasio kecepatan, roda gigi perantara, dan torsi",
    body: `
      <p class="lede"><b>Roda gigi lurus</b> (spur gear) adalah roda bergigi pada poros-poros sejajar. Gigi yang bertaut tidak dapat tergelincir, sehingga penggeraknya tepat, dan kedua roda gigi berputar berlawanan arah.</p>
      <p>Setiap gigi roda penggerak mendorong satu gigi roda yang digerakkan, sehingga kecepatan keduanya berbanding terbalik dengan jumlah giginya:</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{\text{teeth on driven}}{\text{teeth on driver}} = \frac{${S.z2}}{${S.z1}} = ${f(S.VR, 0)}, \qquad n_\text{out} = \frac{${S.n1}}{${f(S.VR, 0)}} = ${r0(S.n2)}\ \text{rpm}`)}</div>
      <p>Keluarannya berputar ${f(S.VR, 0)} kali lebih lambat dan, jika gesekan diabaikan, dengan ${f(S.VR, 0)} kali <b>torsi</b> (gaya putar): roda gigi kecil yang menggerakkan yang besar menurunkan kecepatan untuk memperoleh gaya; roda gigi besar yang menggerakkan yang kecil menaikkan kecepatan.</p>
      <p>Roda gigi ${S.zi} gigi di antara keduanya adalah <b>roda gigi perantara</b> (idler). Ia berputar pada ${r0(S.ni)} rpm tetapi saling meniadakan dalam rasio (${S.zi}/${S.z1} × ${S.z2}/${S.zi} = ${S.z2}/${S.z1}). Ia dipakai agar roda gigi yang digerakkan berputar <b>searah</b> dengan penggerak, atau untuk menjembatani celah antarporos.</p>`,
    cam: { target: [ST.gears + 1.2, 4.2, 0], az: 0, el: 6, dist: 52 }, lit: 'driven', look: {}, scene: 'gears',
    fig: "Roda gigi penggerak, perantara, dan yang digerakkan",
  },
  {
    kicker: "B3.3 · IB Design Technology HL", title: "Rangkaian roda gigi majemuk", sub: "rasio besar di ruang kecil",
    body: `
      <p class="lede">Sepasang roda gigi lurus jarang memberi lebih dari sekitar 6:1 tanpa roda gigi yang digerakkan menjadi raksasa. <b>Rangkaian majemuk</b> menempatkan dua roda gigi pada satu poros sehingga rasionya dikalikan.</p>
      <p>Pada gambar, pinion motor A (${C.A} gigi) menggerakkan B (${C.B} gigi). Terpasang pada poros B adalah C (${C.C} gigi), yang menggerakkan D (${C.D} gigi). B dan C berputar bersama.</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{B}{A}\times\frac{D}{C} = \frac{${C.B}}{${C.A}}\times\frac{${C.D}}{${C.C}} = ${f(C.VR1, 0)}\times${f(C.VR2, 0)} = ${f(C.VR, 0)}`)}</div>
      <div class="eq">${tex(String.raw`n_D = \frac{${C.n}\ \text{rpm}}{${f(C.VR, 0)}} = ${r0(C.nD)}\ \text{rpm}`)}</div>
      <p>Poros tengah berputar pada ${C.n} ÷ ${f(C.VR1, 0)} = ${r0(C.nB)} rpm. Satu pasang saja membutuhkan roda gigi ${C.A * C.VR} gigi untuk rasio yang sama. Setiap pasangan yang bertaut membalik arah, sehingga setelah dua pasang D berputar searah dengan motor. Jam, mixer makanan, obeng listrik, dan gearbox adalah rangkaian majemuk.</p>`,
    cam: { target: [ST.compound + 1.5, 4.6, 0], az: 20, el: 10, dist: 54 }, lit: 'gBC', look: {}, scene: 'compound',
    fig: "Rangkaian majemuk dua tahap",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "Cacing, batang gigi, dan kerucut", sub: "roda gigi yang mengubah sumbu atau gerak",
    body: `
      ${tbl(['gear', "fungsinya", "digunakan dalam"], [
        ["<b>cacing dan roda</b>", "cacing berbentuk sekrup menggerakkan roda pada poros 90°; reduksi sangat besar dalam satu tahap; biasanya tidak dapat digerakkan mundur (mengunci sendiri)", "pasak penyetel gitar, gerbang, kerekan"],
        ["<b>batang gigi dan pinion</b>", "pinion yang berputar pada batang bergigi: rotari ↔ linear", "kemudi mobil, bor duduk, gerbang geser"],
        ["<b>roda gigi kerucut</b>", "roda gigi berbentuk kerucut pada poros yang membentuk sudut, biasanya 90°", "bor tangan, diferensial mobil"],
      ])}
      <p><b>Cacing</b> (worm) berulir tunggal memajukan roda sebanyak satu gigi per putaran, sehingga dengan roda ${W.z} gigi</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{\text{teeth on wheel}}{\text{starts on worm}} = \frac{${W.z}}{${W.starts}} = ${W.VR}, \qquad ${W.n}\ \text{rpm} \to ${r0(W.nout)}\ \text{rpm}`)}</div>
      <p>Harganya adalah efisiensi: cacing meluncur melintasi gigi roda, sehingga banyak masukan hilang sebagai panas.</p>
      <p><b>Batang gigi dan pinion</b> (rack and pinion) menggerakkan batang gigi sejauh satu keliling lingkaran pitch pinion per putaran. Pinion ${Rk.z} gigi dengan modul ${Rk.m} mm punya diameter pitch ${Rk.z} × ${Rk.m} = ${Rk.d} mm:</p>
      <div class="eq">${tex(String.raw`\text{travel per turn} = \pi d = \pi\times${Rk.d} = ${f(Rk.travel, 1)}\ \text{mm}`)}</div>`,
    cam: { target: [ST.special - 1, 3.8, 0], az: 14, el: 10, dist: 60 }, lit: 'worm', look: {}, scene: 'special',
    fig: "Cacing dan roda, batang gigi dan pinion, sepasang roda gigi kerucut",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "Katrol, sabuk, dan rantai", sub: "penggerak antarporos yang berjauhan",
    body: `
      <p class="lede"><b>Sabuk</b> menghubungkan dua puli pada poros yang berjarak. Kedua tepinya bergerak dengan kecepatan sabuk, sehingga kecepatan putarnya berbanding terbalik dengan diameternya.</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{\text{driven diameter}}{\text{driver diameter}} = \frac{${Bt.d2}}{${Bt.d1}} = ${f(Bt.VR, 0)}, \qquad n_\text{out} = \frac{${Bt.n1}}{${f(Bt.VR, 0)}} = ${r0(Bt.n2)}\ \text{rpm}`)}</div>
      <p>Sabuk senyap, murah, tidak perlu pelumasan, dan menyerap kejutan; sabuk datar atau V dapat <b>tergelincir</b> jika kelebihan beban, yang melindungi mesin tetapi membuat rasio tidak tepat. Sabuk bergigi (timing) tidak dapat tergelincir, sehingga dipakai di tempat poros harus tetap selaras, seperti pada printer 3D.</p>
      <p><b>Rantai dan sprocket</b> bekerja dengan cara yang sama dengan gigi, sehingga juga tidak dapat tergelincir. Pada sepeda, chainring ${Bk.ring} gigi yang menggerakkan sprocket ${Bk.sprocket} gigi memutar roda belakang ${f(Bk.turns, 0)} kali per putaran pedal; roda ${Bk.wheel} m kemudian menggelinding</p>
      <div class="eq">${tex(String.raw`${f(Bk.turns, 0)}\times\pi\times${Bk.wheel} = ${f(Bk.dist, 2)}\ \text{m per turn of the pedals}`)}</div>
      <p>Di sini rasionya adalah <i>penaikan</i> kecepatan: kecepatan diperoleh dengan melepaskan gaya.</p>`,
    cam: { target: [ST.belt - 0.2, 3.6, 0], az: 0, el: 6, dist: 38 }, lit: 'belt', look: {}, scene: 'belt',
    fig: "Penggerak sabuk",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "Cam dan pengikut", sub: "gerak rotari menjadi naik dan turun yang terjadwal",
    body: `
      <p class="lede"><b>Nok</b> (cam) adalah cakram berbentuk pada poros yang berputar. <b>Pengikut</b> (follower) yang bertumpu pada tepinya naik dan turun ketika nok berputar, mengubah gerak rotari menjadi gerak bolak-balik dengan pewaktuan apa pun yang digambar perancang.</p>
      ${tbl(['cam', "gerak pengikut"], [["<b>eksentrik</b> (lingkaran yang tidak sepusat)", "naik dan turun yang halus dan berkesinambungan"], ["<b>pir</b>", "<b>diam</b> (dwell) yang panjang (tanpa gerak), lalu naik dan turun"], ["<b>siput (jatuh)</b>", "naik pelan, lalu jatuh tiba-tiba; hanya dapat berputar ke satu arah"], ["<b>hati</b>", "naik dan turun mantap dengan kecepatan tetap"]])}
      <p>Nok bentuk pir pada gambar punya lingkaran dasar ${M.CAM.R0} mm dan hidung yang mengangkat pengikut <b>ujung pisau</b> ${M.CAM.lift} mm. <b>Grafik perpindahannya</b> menunjukkan angkatan pengikut terhadap sudut nok: diam (dwell) selama 180°, naik selama 90°, dan turun selama 90°. Satu putaran nok adalah satu siklus.</p>
      <p>Pengikut dapat berupa <b>ujung pisau</b> (presisi tetapi cepat aus), <b>rol</b> (gesekan rendah, untuk nok cepat), atau <b>datar</b>. Pengikut ditahan pada nok oleh gravitasi atau pegas. Nok mengatur waktu katup pada mesin mobil dan menggerakkan banyak automata dan mainan.</p>`,
    cam: { target: [ST.cam + 1.5, 4.2, 0], az: 0, el: 6, dist: 54 }, lit: 'cam', look: {}, scene: 'cam',
    fig: "Cam buah pir dan grafik perpindahannya",
  },
  {
    kicker: "A3.3 · IB Design Technology HL", title: "Efisiensi", sub: "kerja keluar dibagi kerja masuk",
    body: `
      <p class="lede">Gesekan, pelenturan, dan ketergelinciran menyia-nyiakan sebagian usaha yang dimasukkan ke setiap mekanisme, kebanyakan sebagai panas. <b>Efisiensi</b> adalah pecahan yang keluar sebagai usaha berguna:</p>
      <div class="eq">${tex(String.raw`\eta = \frac{\text{useful work out}}{\text{work in}} = \frac{\text{MA}}{\text{VR}}`)}</div>
      <p>Katrol majemuk pada gambar punya ${Tk.n} bagian tali yang menahan katrol bergerak, sehingga VR = ${Tk.VR}. Ia mengangkat ${Tk.load} N dengan kuasa ${Tk.effort} N:</p>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${Tk.load}}{${Tk.effort}} = ${f(Tk.MA, 1)}, \qquad \eta = \frac{${f(Tk.MA, 1)}}{${Tk.VR}} = ${r0(Tk.eff * 100)}\%`)}</div>
      <p>Mengangkat beban ${Tk.h} m berarti menarik ${f(Tk.n * Tk.h, 1)} m tali: usaha masuk ${Tk.effort} × ${f(Tk.n * Tk.h, 1)} = ${r0(Tk.win)} J, usaha berguna keluar ${Tk.load} × ${Tk.h} = ${r0(Tk.wout)} J. Sisa ${r0(Tk.win - Tk.wout)} J memanaskan bantalan katrol dan tali.</p>
      <p>Hal yang sama berlaku untuk daya: gearbox yang menerima ${Gb.pin} W dan memberi ${Gb.pout} W efisiensinya ${r0(Gb.eff * 100)}%. Pelumasan, bantalan bola, dan tahap yang lebih sedikit menaikkan efisiensi.</p>`,
    cam: { target: [ST.eff - 0.5, 5, 0], az: 0, el: 6, dist: 52 }, lit: 'work', look: {}, scene: 'eff',
    fig: "Katrol majemuk dan kerjanya",
  },
  {
    kicker: "B3.3 · IB Design Technology HL", title: "Memilih sebuah mekanisme", sub: "kotak roda gigi mobil mainan",
    body: `
      <p class="lede">Memilih mekanisme dimulai dari gerak yang dibutuhkan produk dan gerak yang tersedia: jenis gerak, kecepatan dan gaya, arah, ruang, biaya, kebisingan, dan efisiensi.</p>
      <p>Motor kecil mobil mainan berputar pada ${Cr.motor} rpm; rodanya sebaiknya berputar sekitar ${Cr.wheel} rpm. Ia membutuhkan</p>
      <div class="eq">${tex(String.raw`\text{VR} = \frac{${Cr.motor}}{${Cr.wheel}} = ${f(Cr.VR, 0)}`)}</div>
      ${tbl(['option', 'for', 'against'], [
        [`<b>cacing dan roda</b>, ${f(Cr.VR, 0)} gigi`, "satu tahap, ringkas, membelokkan penggerak 90° ke as", `efisiensi rendah (sekitar ${r0(Cr.worm * 100)}%, umumnya), menguras baterai`],
        [`<b>roda gigi lurus majemuk</b>, ${Cr.p}→${Cr.g1} dan ${Cr.p}→${Cr.g2}`, `${Cr.VR1} × ${Cr.VR2} = ${f(Cr.VR1 * Cr.VR2, 0)}; efisiensi sekitar ${r0(Cr.eff2 * 100)}% (${r0(Cr.spur * 100)}% per tahap, umumnya)`, "lebih banyak bagian; memerlukan poros sejajar"],
        ["<b>sabuk</b>", "senyap, murah, melindungi motor dengan cara tergelincir", `puli ${f(Cr.VR, 0)}:1 akan jauh terlalu besar`],
      ])}
      <p>Rangkaian majemuk menang untuk mainan berbaterai: dua tahap cetak yang murah memberi rasio dan membuang sedikit energi. Cacing akan cocok untuk penggerak lambat yang mengunci sendiri, seperti pintu garasi atau dongkrak, di tempat mencegah beban tergelincir mundur lebih penting daripada efisiensi.</p>`,
    cam: { target: [ST.choose + 1.4, 4.4, 0], az: 14, el: 8, dist: 48 }, lit: 'stage2', look: {}, scene: 'choose',
    fig: "Kotak roda gigi dua tahap yang menggerakkan roda",
  },
];

const Lth = s => M.leverAt(M.U(s, 'lever'));
export const PLATES = {
  ...Object.fromEntries(M.MOTIONS.map(([n, d, e]) => [n, { text: `Gerak ${cap(n)}: ${d}.`, facts: () => [['examples', e]] }])),
  fulcrum: { text: "Titik tumpu: poros putar.", facts: () => [] },
  crowbar: { text: "Tuas kelas 1: titik tumpu di antara kuasa dan beban.", facts: s => [['tilt', `${f(Lth(s) * 180 / Math.PI, 0)}°`], ["MA = VR", f(L.MA, 0)]] },
  lload: { text: "Beban, dekat dengan titik tumpu.", facts: () => [['load', `${L.load} N`], ['arm', `${L.b} m`]] },
  effort: { text: "Kuasa, jauh dari titik tumpu: seperenam gaya, enam kali jarak.", facts: () => [['effort', `${f(L.effort, 0)} N`], ['arm', `${L.a} m`]] },
  classes: { text: "Kelas 2 (beban di tengah) dan kelas 3 (kuasa di tengah).", facts: () => M.CLASSES.slice(1).map(([n, , e]) => [n, e]) },
  bellcrank: { text: "Engkol siku: tuas berbentuk L. Ia membelokkan gerak sebesar 90°.", facts: () => [['arms', `${Bl.a} mm, ${Bl.b} mm`], ['force', `× ${f(Bl.a / Bl.b, 1)}`], ['distance', `× ${f(Bl.b / Bl.a, 0)}`]] },
  bellin: { text: "Dorongan masukan.", facts: () => [['force', `${Bl.F} N`], ['travel', `${Bl.x} mm`]] },
  bellout: { text: "Angkatan keluaran.", facts: () => [['force', `${f(Bl.Fout, 0)} N`], ['travel', `${f(Bl.xout, 0)} mm`]] },
  parallel: { text: "Penghubung paralel: keempat pivot selalu membentuk jajar genjang, sehingga nampan tetap datar.", facts: () => [] },
  driver: { text: "Roda gigi penggerak, pada poros motor.", facts: () => [['teeth', `${S.z1}`], ['speed', `${S.n1} rpm`]] },
  idler: { text: "Roda gigi perantara: ia membalik arah roda gigi yang digerakkan tetapi tidak mengubah rasio.", facts: () => [['teeth', `${S.zi}`], ['speed', `${r0(S.ni)} rpm`]] },
  driven: { text: "Roda gigi yang digerakkan: giginya tiga kali lebih banyak, kecepatannya sepertiga.", facts: () => [['teeth', `${S.z2}`], ['speed', `${r0(S.n2)} rpm`], ['VR', f(S.VR, 0)]] },
  gframe: { text: "Rangka yang menahan poros.", facts: () => [] },
  gA: { text: "Roda gigi A, pinion motor.", facts: () => [['teeth', `${C.A}`], ['speed', `${C.n} rpm`]] },
  gBC: { text: "Roda gigi B dan C berbagi satu poros, sehingga berputar bersama: rasionya dikalikan.", facts: () => [['B', `${C.B} teeth`], ['C', `${C.C} teeth`], ['speed', `${r0(C.nB)} rpm`]] },
  gD: { text: "Roda gigi D, keluaran.", facts: () => [['teeth', `${C.D}`], ['speed', `${r0(C.nD)} rpm`], ['VR', f(C.VR, 0)]] },
  shafts: { text: "Poros dan motor.", facts: () => [] },
  worm: { text: "Cacing dan roda: satu gigi roda per putaran cacing berulir tunggal.", facts: () => [['VR', `${W.VR}`], ['speed', `${W.n} → ${r0(W.nout)} rpm`]] },
  rack: { text: "Batang gigi dan pinion: gerak rotari menjadi linear.", facts: () => [["diameter jarak bagi", `${Rk.d} mm`], ["jarak tempuh per putaran", `${f(Rk.travel, 1)} mm`]] },
  bevel: { text: "Sepasang roda gigi kerucut: dua kerucut membelokkan penggerak sebesar 90°.", facts: () => [['teeth', `${M.BEVEL.z} and ${M.BEVEL.z}`], ['VR', '1']] },
  pdriver: { text: "Katrol penggerak kecil pada motor.", facts: () => [['diameter', `${Bt.d1} mm`], ['speed', `${Bt.n1} rpm`]] },
  pdriven: { text: "Katrol besar yang digerakkan.", facts: () => [['diameter', `${Bt.d2} mm`], ['speed', `${r0(Bt.n2)} rpm`]] },
  belt: { text: "Sabuk: satu kecepatan di sepanjang lingkarannya, sehingga kedua tepi bergerak sama cepat.", facts: () => [['VR', f(Bt.VR, 0)]] },
  cam: { text: "Nok bentuk pir: diam, lalu naik dan turun.", facts: s => [['angle', `${r0(360 * M.U(s, 'cam'))}°`]] },
  follower: { text: "Pengikut ujung pisau, dipandu agar bergerak lurus naik dan turun.", facts: s => [['lift', `${f(M.camTop(2 * Math.PI * M.U(s, 'cam')), 1)} mm`]] },
  liftgraph: { text: "Grafik perpindahan: angkatan pengikut terhadap sudut nok.", facts: () => [['dwell', '180°'], ['rise', '90°'], ['fall', '90°']] },
  upper: { text: "Blok tetap: dua katrol yang tergantung pada balok.", facts: () => [] },
  lower: { text: "Blok bergerak dan bebannya, ditahan oleh empat bagian tali.", facts: s => [['lifted', `${f(Tk.h * M.hoistAt(M.U(s, 'eff')), 2)} m`]] },
  rope: { text: "Empat bagian berbagi beban, sehingga ujung bebas bergerak empat kali lebih jauh daripada beban: VR = 4.", facts: () => [['VR', `${Tk.VR}`]] },
  teffort: { text: "Usaha pada ujung tali yang bebas.", facts: () => [['effort', `${Tk.effort} N`], ['MA', f(Tk.MA, 1)]] },
  work: { text: "Usaha masuk (kuasa × jarak tarik) dibandingkan dengan usaha berguna keluar (beban × tinggi).", facts: s => { const w = M.hoistAt(M.U(s, 'eff')); return [['in', `${r0(Tk.win * w)} J`], ['out', `${r0(Tk.wout * w)} J`], ['efficiency', `${r0(Tk.eff * 100)}%`]]; } },
  motor: { text: "Motor DC kecil dengan pinion 10 gigi.", facts: () => [['speed', `${Cr.motor} rpm`]] },
  stage1: { text: "Tahap pertama, dan pinion pada poros yang sama.", facts: () => [['VR', `${Cr.VR1}`], ['speed', `${r0(Cr.motor / Cr.VR1)} rpm`]] },
  stage2: { text: "Tahap kedua memutar as dan roda.", facts: () => [['VR', `${Cr.VR2}`], ['overall', f(Cr.VR, 0)], ['speed', `${Cr.wheel} rpm`]] },
};
