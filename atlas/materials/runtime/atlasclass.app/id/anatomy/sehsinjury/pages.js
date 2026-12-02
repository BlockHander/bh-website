// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const grade = s => M.GRADES[M.cycle(s, 'soft', 3).k];
const SESSION_TEXT = `sesi ${M.SESSION.min} menit dengan nilai ${M.SESSION.rpe} menghasilkan ${M.SESSION.rpe} × ${M.SESSION.min} = ${M.SESSION_AU} satuan sembarang (AU)`;
const week = s => M.weekAt(M.U(s, 'acwr'));

export const PAGES = [
  {
    kicker: "Bab 12", title: "Cedera", sub: "faktor risiko intrinsik dan ekstrinsik",
    body: `
      <p class="lede">Sebagian besar cedera olahraga bukanlah nasib buruk. Cedera terjadi ketika beban pada suatu jaringan melebihi yang sanggup ditahannya, dan banyak hal, di dalam diri atlet maupun di sekitarnya, mengubah kedua sisi keseimbangan itu.</p>
      <p>Faktor risiko <b>intrinsik</b> berasal dari diri atlet; faktor <b>ekstrinsik</b> datang dari luar. Gambar ini menyalakan masing-masing secara bergantian:</p>
      ${tbl(['factor', 'type', "mengapa itu penting"], M.RISKS.map(r => [r.name, r.kind, r.why]))}
      <p>Faktor-faktor itu saling bergabung. Seorang pemain yang kelelahan (intrinsik) di lapangan basah (ekstrinsik) pada akhir pekan yang padat pertandingan (ekstrinsik) berisiko jauh lebih tinggi daripada yang ditunjukkan oleh satu faktor saja. Cedera sebelumnya adalah prediktor tunggal yang terkuat, itulah sebabnya rehabilitasi yang tuntas sangat penting.</p>
      <p>Sebagian faktor dapat diubah (kebugaran, teknik, beban, peralatan, permukaan) dan sebagian tidak (usia, jenis kelamin, cedera sebelumnya). Pencegahan berfokus pada kelompok pertama, dan menyaring kelompok kedua agar atlet yang berisiko mendapat perhatian ekstra.</p>
`,
    cam: { target: [ST.risk, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'previous', look: {}, scene: 'risk',
    fig: "Faktor risiko cedera",
  },
  {
    kicker: "B.3.1 · IB SEHS HL", title: "Cedera akut dan cedera berlebihan", sub: "satu beban besar, atau banyak beban kecil",
    body: `
      <p class="lede">Setiap jaringan memiliki kapasitas: beban yang sanggup ditahannya sebelum rusak. Cedera disebut akut atau kronis bergantung pada cara kapasitas itu terlampaui.</p>
      <ul>
        <li>Cedera <b>akut</b> terjadi mendadak, dari satu peristiwa yang dapat dikenali: satu beban yang jauh di atas kapasitas (tekel, jatuh, pendaratan yang salah waktu). Nyeri dan bengkak langsung muncul. Keseleo, tarikan otot, patah tulang, dislokasi, dan gegar otak biasanya bersifat akut.</li>
        <li>Cedera <b>kronis (pemakaian berlebih)</b> terbentuk perlahan, dari beban berulang yang masing-masing masih jauh di dalam kapasitas. Jika jaringan tidak pulih sepenuhnya di antara sesi, kapasitasnya perlahan turun sampai beban biasa pun terlalu berat. Tidak ada satu saat cedera tertentu; nyeri mulai ringan, saat atau setelah berolahraga, lalu memburuk.</li>
      </ul>
      <p>Pada panel kanan yang bersifat ilustrasi, setiap sesi harian membebani jaringan sebesar ${M.REP.load} dari kapasitas segarnya. Setiap sesi memakan ${M.REP.damage} kapasitas, tetapi pemulihan sehari hanya mengembalikan ${M.REP.repair}, jadi ada kehilangan neto ${f(M.REP.damage - M.REP.repair, 3)} per hari. Kapasitas turun dari ${M.CAP0} menjadi ${M.REP.load} dalam (${M.CAP0} − ${M.REP.load}) ÷ ${f(M.REP.damage - M.REP.repair, 3)} = ${M.N_FAIL} sesi: pada hari ke-${M.N_FAIL} sesi yang biasa itu menyebabkan cedera.</p>
      ${tbl(["cedera akibat pemakaian berlebihan", "kasus tipikal"], M.OVERUSE.map(o => [o.name, o.ex]))}
      <p>Cedera pemakaian berlebih sebagian besar berasal dari kesalahan latihan: terlalu banyak, terlalu cepat, terlalu sering, terlalu sedikit istirahat. Cedera ini umum pada olahraga daya tahan dan olahraga yang berulang-ulang, serta pada atlet muda, yang tulang dan perlekatan tendonnya sedang tumbuh dan rentan.</p>
`,
    cam: { target: [ST.overuse - 0.4, 3.0, 0], az: -6, el: 8, dist: 60 }, lit: 'overuse', look: {}, scene: 'overuse',
    fig: "Akut dibandingkan pemakaian berlebihan",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "Cedera jaringan lunak", sub: "keseleo, regangan otot, dan memar",
    body: `
      <p class="lede">Jaringan lunak (ligamen, otot, tendon) paling sering cedera. Cedera diberi nama menurut jaringan yang rusak.</p>
      ${tbl(['injury', 'tissue', 'example'], M.SOFT.map(x => [x.name, x.tissue, x.ex]))}
      <p>Keseleo dan tarikan otot diberi <b>derajat</b> menurut seberapa banyak jaringan yang robek. Pada gambar, serat kolagen sebuah ligamen dan satu unit otot–tendon robek seiring naiknya derajat:</p>
      ${tbl(['grade', 'damage'], M.GRADES.map(g => [g.g, g.is]))}
      <p><b>Kontusio</b> adalah memar: benturan langsung menghimpit otot terhadap tulang dan perdarahan (hematoma) menyebar di dalam jaringan. Kontusio dalam pada paha yang dipijat atau dihangatkan terlalu dini dapat menyebabkan terbentuknya tulang di dalam otot (miositis osifikans), salah satu alasan perlunya penanganan awal yang lembut.</p>
      <p>Tarikan otot paling sering terjadi pada otot dua sendi yang bekerja secara eksentrik dengan cepat: hamstring saat sprint, betis (gastroknemius) saat menolak. Keseleo ligamen paling sering terjadi di pergelangan kaki, saat kaki terguling ke dalam (inversi).</p>
`,
    cam: { target: [ST.soft - 1, 2.0, 0], az: -6, el: 10, dist: 56 }, lit: 'sprain', look: {}, scene: 'soft',
    fig: "Keseleo, regangan otot, dan memar",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "Cedera tulang: fraktur", sub: "bagaimana tulang patah, dan mengapa polanya menunjukkan gaya penyebabnya",
    body: `
      <p class="lede">Fraktur adalah patahnya tulang. Arah dan jenis gaya meninggalkan jejaknya pada pola patahan.</p>
      ${tbl(['fracture', "tampilan dan penyebabnya"], M.FRACTURES.map(x => [x.name, x.is]))}
      <p>Fraktur juga bisa <b>tertutup</b> (sederhana), yaitu ${M.OPEN_CLOSED.closed}, atau <b>terbuka</b> (majemuk), yaitu ${M.OPEN_CLOSED.open}.</p>
      <p>Tandanya: nyeri pada satu titik di tulang, bengkak, perubahan bentuk, hilangnya fungsi, kadang terasa bunyi gesekan (krepitus). Foto sinar-X memastikannya; fraktur stres mungkin baru tampak setelah dua atau tiga minggu, dan MRI atau pemindaian tulang menemukannya lebih awal.</p>
      <p><b>Fraktur stres</b> adalah cedera pemakaian berlebih: pembebanan berulang menimbulkan kerusakan mikro lebih cepat daripada tulang membentuk ulang dirinya. Fraktur ini umum pada pelari (tibia, metatarsal) setelah jarak lari naik mendadak, dan lebih mungkin terjadi pada ketersediaan energi yang rendah dan, pada atlet perempuan, pada gangguan menstruasi (kepadatan tulang rendah).</p>
`,
    cam: { target: [ST.bone, 3.6, 0], az: -6, el: 8, dist: 64 }, lit: 'transverse', look: {}, scene: 'bone',
    fig: "Jenis-jenis fraktur",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "Cedera sendi", sub: "ACL, meniskus, dan dislokasi",
    body: `
      <p class="lede">Sebuah sendi disatukan oleh ligamen, tulang rawan, dan otot-otot di sekitarnya. Cedera sendi dapat mengakhiri satu musim karena jaringan yang terlibat sembuh dengan lambat atau tidak sembuh sama sekali.</p>
      <p><b>Ligamen krusiat anterior (ACL).</b> Di dalam lutut, ACL membentang dari bagian belakang femur ke bagian depan tibia dan mencegah tibia tergelincir ke depan di bawah femur (PCL mencegahnya tergelincir ke belakang). Pada gambar, tibia ditarik ke depan, seperti pada uji klinis (Lachman): dengan ACL utuh ia bergerak sekitar ${M.KNEE.normal} mm; setelah robek, jauh lebih jauh (angka ilustrasi). Selisih kiri-kanan ${M.SIDE_DIFF} mm atau lebih pada artrometer menunjukkan adanya robekan.</p>
      <p>Sebagian besar robekan ACL bersifat <b>nonkontak</b>, terjadi saat:</p>
      <ul>${M.ACL_RISK.map(r => `<li>${r}</li>`).join('')}</ul>
      <p>ACL yang robek tidak sembuh dengan sendirinya; atlet yang ingin kembali ke olahraga dengan banyak gerakan berbelok biasanya menjalani rekonstruksi dengan cangkok tendon, lalu menjalani rehabilitasi 9 bulan atau lebih. <b>Meniskus</b>, bantalan tulang rawan yang menyebarkan beban di seluruh lutut, sering robek bersamaan akibat gerakan memuntir.</p>
      <p><b>Dislokasi</b>: tulang-tulang sebuah sendi terdorong sepenuhnya lepas dari kontaknya (lepas sebagian: subluksasi). Bahu paling sering mengalaminya, kepala humerus terdorong ke depan keluar dari rongganya yang dangkal akibat jatuh dengan lengan terulur dan berputar keluar. Ligamen dan kapsul sendi teregang atau robek, sehingga dislokasi bisa terulang.</p>
`,
    cam: { target: [ST.knee + 0.4, 4.2, 0], az: -10, el: 8, dist: 40 }, lit: 'acl', look: {}, scene: 'knee',
    fig: "ACL di lutut",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "Gegar otak", sub: "cedera otak akibat benturan; kembali berolahraga secara bertahap",
    body: `
      <p class="lede">Gegar otak adalah cedera otak yang disebabkan oleh benturan pada kepala, atau pada tubuh yang menyentakkan kepala. Sebagian besar tidak disertai hilangnya kesadaran, itulah sebabnya begitu banyak yang terlewat.</p>
      <p>Otak mengapung dalam cairan serebrospinal di dalam tengkorak. Ketika kepala terbentur atau berhenti mendadak, tengkorak berubah kecepatan lebih dahulu; otak tertinggal, menghantam tengkorak di sisi benturan (<b>coup</b>), lalu terpental ke sisi yang berlawanan (<b>contrecoup</b>). Rotasi kepala juga menggeser serat saraf. Kerusakannya ada pada cara sel otak bekerja, biasanya bukan sesuatu yang terlihat pada pemindaian biasa.</p>
      <p>Tanda dan gejala dapat muncul seketika atau dalam beberapa jam:</p>
      <ul>${M.SIGNS.map(x => `<li>${x}</li>`).join('')}</ul>
      <p>Aturannya adalah <b>"jika ragu, hentikan dulu"</b>: atlet yang diduga mengalami gegar otak keluar dari permainan dan tidak kembali pada hari itu. Benturan kedua sebelum pulih bisa jauh lebih serius. Kembalinya mengikuti strategi bertahap, tiap langkah memakan sedikitnya ${M.STEP_H} jam, dan mundur satu langkah jika gejala kembali:</p>
      ${tbl(['step', 'stage', 'activity'], M.RTS.map(r => [r.step, r.name, r.is]))}
      <p>Jadi, sekalipun setiap langkah lulus pada percobaan pertama, kembali berolahraga paling cepat ${M.MIN_DAYS} hari setelah langkah 1 dimulai; anak-anak dan remaja biasanya ditangani dengan lebih hati-hati.</p>
`,
    cam: { target: [ST.concussion + 1.2, 5.6, 0], az: -6, el: 8, dist: 36 }, lit: 'brain', look: {}, scene: 'concussion',
    fig: "Coup dan contrecoup",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "Mencegah cedera: pemanasan dan lainnya", sub: "mengapa otot yang hangat tidak mudah robek",
    body: `
      <p class="lede">Pencegahan menyasar faktor risiko yang dapat diubah. Pemanasan adalah yang paling dikenal, dan cara kerjanya sebagian dengan mengubah jaringan itu sendiri.</p>
      ${tbl(["bagian pemanasan", "fungsinya"], M.WARMUP.map(w => [w.name, w.is]))}
      <p>Unit otot–tendon yang hangat lebih lentur: ia meregang lebih jauh dan menyerap lebih banyak energi sebelum putus. Gambar ini menunjukkan pola yang ditemukan dalam uji laboratorium dengan kurva ilustrasi: luas di bawah setiap kurva tegangan–regangan adalah energi yang diserap sebelum putus, di sini ${f(100 * M.E_GAIN)}% lebih banyak untuk otot yang hangat. Pemanasan juga mempercepat hantaran saraf dan waktu reaksi.</p>
      <p>Strategi pencegahan lainnya:</p>
      <ul>
        <li><b>Program terstruktur</b> seperti FIFA 11+ (latihan lari, kekuatan, pliometrik, dan keseimbangan) mengurangi cedera pada olahraga beregu bila dilakukan secara teratur.</li>
        <li><b>Latihan kekuatan dan neuromuskular</b>: latihan hamstring eksentrik (Nordic curl) untuk tarikan otot; teknik mendarat dan berbelok untuk cedera ACL.</li>
        <li><b>Alat pelindung</b>: helm, pelindung gigi, pelindung tulang kering, penyangga, dan pembalutan, yang dipasang dengan benar.</li>
        <li><b>Aturan dan perwasitan</b>: melarang tekel berbahaya, pemain pengganti untuk gegar otak.</li>
        <li><b>Manajemen beban</b>, halaman berikutnya.</li>
      </ul>
`,
    cam: { target: [ST.warm - 0.5, 4.0, 0], az: -6, el: 8, dist: 52 }, lit: 'warm', look: {}, scene: 'warm',
    fig: "Otot dingin dan otot hangat diregangkan sampai putus",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "Manajemen beban: rasio beban kerja akut:kronis", sub: "bagaimana kenaikan mendadak beban latihan meningkatkan risiko cedera",
    body: `
      <p class="lede">Atlet yang berlatih keras dan stabil justru lebih jarang cedera, bukan lebih sering. Masalah datang dari beban latihan yang naik lebih cepat daripada adaptasi tubuh.</p>
      <p>Pelatih mengukur beban internal dengan <b>RPE sesi</b>: penilaian atlet atas tingkat kerja yang dirasakan (0–10) dikali menit sesi. Contohnya, ${SESSION_TEXT}.</p>
      <p><b>Rasio beban kerja akut:kronis (ACWR)</b> membandingkan beban minggu ini (akut) dengan rata-rata beban mingguan selama empat minggu terakhir (kronis, yaitu yang sudah disiapkan untuk atlet):</p>
      <div class="eq">${tex(String.raw`\text{ACWR} = \frac{\text{acute load (this week)}}{\text{chronic load (4-week average)}}`)}</div>
      <p>Rasio sekitar ${M.ZONE.lo}–${M.ZONE.hi} dikaitkan dengan risiko terendah ("titik ideal"); di atas sekitar ${M.ZONE.danger} risiko naik tajam. Pada buku harian hipotetis di gambar, minggu ${M.SPIKE_WEEK + 1} melonjak menjadi ${f(M.WEEKS[M.SPIKE_WEEK])} AU:</p>
      <div class="eq">${tex(String.raw`\text{chronic} = \frac{${M.WEEKS.slice(M.SPIKE_WEEK - 3, M.SPIKE_WEEK + 1).join(' + ')}}{4} = ${f(M.SPIKE_CHRONIC)} \qquad \text{ACWR} = \frac{${M.WEEKS[M.SPIKE_WEEK]}}{${f(M.SPIKE_CHRONIC)}} = ${f(M.SPIKE_ACWR, 2)}`)}</div>
      ${tbl(['week', ...M.WEEKS.map((_, i) => i + 1)], [["beban (AU)", ...M.WEEKS], ['ACWR', ...M.WEEKS.map((_, i) => f(M.acwrAt(i), 2))]])}
      <p>Rasio ${f(M.SPIKE_ACWR, 2)} menempatkan atlet di zona bahaya. Solusinya adalah menaikkan beban secara bertahap (aturan praktis yang umum: tidak lebih dari sekitar 10% per minggu) dan menjaga beban kronis tetap tinggi, yang bersifat melindungi. ACWR adalah alat pemantauan, bukan prediktor yang tepat: para peneliti masih memperdebatkan cara terbaik menghitungnya.</p>
`,
    cam: { target: [ST.acwr, 5.0, 0], az: -6, el: 8, dist: 50 }, lit: 'ratio', look: {}, scene: 'acwr',
    fig: "Rasio beban kerja akut:kronis",
  },
  {
    kicker: "B.3.2 · IB SEHS", title: "Pertolongan pertama: dari PRICE ke POLICE", sub: "hari-hari pertama, dan fase-fase penyembuhan",
    body: `
      <p class="lede">Apa yang dilakukan pada menit-menit dan hari-hari pertama setelah cedera jaringan lunak membatasi kerusakan dan menyiapkan perbaikan.</p>
      <p>Protokol tradisionalnya adalah <b>PRICE</b>: ${M.PRICE.map(([k, n]) => `<b>${k}</b>${n.slice(1)}`).join(', ')}. Protokol ini sebagian besar telah digantikan oleh <b>POLICE</b>: ${M.POLICE.map(([k, n]) => `<b>${k}</b> ${n.toLowerCase()}`).join(', ')}.</p>
      <ul>
        <li><b>Protection</b> (perlindungan): berhenti bermain, lindungi area yang cedera (kruk, penyangga) selama sekitar hari pertama.</li>
        <li><b>Optimal loading</b> (pembebanan optimal) menggantikan istirahat: gerakan dan pembebanan yang dini, lembut, dan tanpa nyeri memandu kolagen baru serta menghindari kekakuan dan hilangnya otot. Istirahat total memperlambat penyembuhan.</li>
        <li><b>Ice</b> (es): ${M.ICE.min[0]}–${M.ICE.min[1]} menit kira-kira setiap ${M.ICE.every} jam, melalui kain, meredakan nyeri.</li>
        <li><b>Compression</b> (kompresi) dan <b>elevation</b> (elevasi) membatasi bengkak.</li>
      </ul>
      <p>Jaringan lunak sembuh dalam tiga fase yang saling tumpang tindih, ditunjukkan pada skala waktu logaritmik di gambar:</p>
      ${tbl(['phase', 'roughly', "apa yang terjadi"], M.PHASES.map(p => [p.name, `hari ke-${p.from || '0'} sampai ${p.to >= 365 ? "satu tahun atau lebih" : `day ${p.to}`}`, p.is]))}
      <p>Perawatan mengikuti fase-fasenya: lindungi saat peradangan, bebani secara bertahap saat perbaikan, dan tambahkan kekuatan, kecepatan, serta tekanan khusus cabang olahraga saat pembentukan ulang, sehingga jaringan parut tersusun searah garis tegangan.</p>
`,
    cam: { target: [ST.healing - 1, 4.2, 0], az: -6, el: 8, dist: 56 }, lit: 'inflam', look: {}, scene: 'healing',
    fig: "Fase-fase penyembuhan",
  },
  {
    kicker: "B.3.2 · IB SEHS", title: "Rehabilitasi dan kembali bermain", sub: "tahap dilewati berdasarkan kriteria, bukan kalender",
    body: `
      <p class="lede">Rehabilitasi mengembalikan atlet yang cedera ke fungsi penuh dan menurunkan peluang cedera itu kambuh. Rehabilitasi adalah rangkaian tahap, yang masing-masing baru dimulai ketika tahap sebelumnya selesai.</p>
      ${tbl(['stage', 'aim'], M.STAGES.map((s, i) => [`${i + 1}. ${s.name}`, s.is]))}
      <p>Rehabilitasi modern <b>berbasis kriteria</b>: atlet maju dengan memenuhi target (rentang gerak penuh, tidak bengkak, kekuatan dalam selisih 10% dari sisi lain, menyelesaikan latihan khusus cabang olahraga), bukan ketika sejumlah minggu telah lewat. Kesiapan psikologis juga penting: takut cedera ulang menurunkan penampilan dan menaikkan risiko.</p>
      <p>Uji kembali bermain yang umum setelah cedera lutut adalah <b>indeks simetri tungkai</b> pada uji lompat satu kaki. Seorang atlet hipotetis melompat ${M.HOP.injured} m dengan kaki yang cedera dan ${M.HOP.healthy} m dengan kaki yang sehat:</p>
      <div class="eq">${tex(String.raw`\text{LSI} = \frac{\text{injured}}{\text{healthy}} \times 100 = \frac{${M.HOP.injured}}{${M.HOP.healthy}} \times 100 = ${f(M.LSI, 1)}\%`)}</div>
      <p>Sekurang-kurangnya ${M.LSI_MIN}% adalah ambang yang lazim, jadi atlet ini lulus kriteria tersebut. Keputusan akhir untuk kembali bermain dibagi antara tim medis, pelatih, dan atlet, dengan menimbang risiko cabang olahraga dan tahap musim.</p>
`,
    cam: { target: [ST.rehab, 4.6, 0], az: -10, el: 10, dist: 48 }, lit: 'stage0', look: {}, scene: 'rehab',
    fig: "Tahap-tahap rehabilitasi",
  },
];

const risk = r => ({ text: `${r.name} (${r.kind}): ${r.why}.`, facts: () => [['type', r.kind], ["dapat diubah", ['previous', 'age'].includes(r.key) ? 'no' : "ya, setidaknya sebagian"]] });
const frac = x => ({ text: `Fraktur ${x.name}: ${x.is}.`, facts: () => [['type', x.name.toLowerCase()]] });
const phase = p => ({ text: `${p.name}: ${p.is}.`, facts: s => { const d = M.dayAt(M.U(s, 'healing')); return [['roughly', `hari ke-${p.from} sampai ${p.to}`], ["aktivitas saat ini", `${Math.round(100 * M.activity(p, d))}%`]]; } });
const stage = (st, i) => ({ text: `Tahap ${i + 1}, ${st.name.toLowerCase()}: ${st.is}.`, facts: () => [["terlewati", i === M.STAGES.length - 1 ? `hop LSI ≥ ${M.LSI_MIN}%` : "memenuhi kriterianya"]] });
export const PLATES = {
  athlete: { text: "Atlet: faktor intrinsik adalah bagian dari dirinya.", facts: () => [['intrinsic', `${M.RISKS.filter(r => r.kind === 'intrinsic').length} shown`], ['extrinsic', `${M.RISKS.filter(r => r.kind === 'extrinsic').length} shown`]] },
  ...Object.fromEntries(M.RISKS.map(r => [r.key, risk(r)])),
  acute: { text: "Cedera akut: satu beban melampaui kapasitas.", facts: () => [['load', `${M.SPIKE} × kapasitas`]] },
  overuse: { text: "Pemakaian berlebih: tiap beban di bawah kapasitas, tetapi kapasitas terkikis tanpa pemulihan yang cukup.", facts: () => [["beban harian", `${M.REP.load} × kapasitas segar`], ["kehilangan neto per hari", f(M.REP.damage - M.REP.repair, 3)], ["cedera pada hari ke-", M.N_FAIL]] },
  sprain: { text: "Keseleo: serat ligamen teregang atau robek.", facts: s => [["derajat saat ini", grade(s).g], ['means', grade(s).is]] },
  strain: { text: "Tarikan otot: serat otot atau tendon teregang atau robek.", facts: s => [["derajat saat ini", grade(s).g]] },
  contusion: { text: "Kontusio: benturan menghimpit otot; perdarahan menyebar.", facts: () => [["disebut juga", "memar; \"dead leg\""]] },
  ...Object.fromEntries(M.FRACTURES.map(x => [x.key, frac(x)])),
  femur: { text: "Femur dan kondilusnya; patela di depan.", facts: () => [['joint', "lutut, sebuah engsel yang dimodifikasi"]] },
  tibia: { text: "Tibia, ditarik ke depan seperti pada uji Lachman.", facts: s => [['forward', `${f(M.transAt(M.U(s, 'knee')).mm, 1)} mm (ilustrasi)`]] },
  acl: { text: "ACL: dari belakang femur ke depan tibia. Ia mencegah tibia tergelincir ke depan.", facts: s => [['now', M.transAt(M.U(s, 'knee')).torn ? 'torn' : 'intact'], ["robekan ditunjukkan oleh", `≥ ${M.SIDE_DIFF} mm selisih kiri-kanan`]] },
  pcl: { text: "PCL: mencegah tibia tergelincir ke belakang.", facts: () => [['crosses', "ACL, membentuk huruf X"]] },
  pull: { text: "Tarikan ke depan pada tibia.", facts: () => [['test', "Lachman"]] },
  body: { text: "Leher dan bahu: benturan pada tubuh juga bisa menyentakkan kepala.", facts: () => [['rule', "jika ragu, istirahatkan mereka"]] },
  skull: { text: "Tengkorak berubah kecepatan lebih dahulu.", facts: () => [['inside', "cairan serebrospinal"]] },
  brain: { text: "Otak tertinggal, lalu menghantam tengkorak: coup, kemudian contrecoup.", facts: () => [['return', `${M.RTS.length} langkah bertahap, masing-masing ≥ ${M.STEP_H} jam`]] },
  ball: { text: "Benturan.", facts: () => [["bisa berupa", "bola, siku, tanah"]] },
  cold: { text: "Unit otot–tendon dingin: lebih kaku, putus pada regangan yang lebih pendek.", facts: () => [["gagal pada", `regangan ${f(100 * M.CURVES.cold.fail)}%`], ["energi yang diserap", `${f(M.E_COLD, 2)} (illustrative)`]] },
  warm: { text: "Unit otot–tendon hangat: meregang lebih jauh dan menyerap lebih banyak energi sebelum putus.", facts: () => [["gagal pada", `regangan ${f(100 * M.CURVES.warm.fail)}%`], ["energi yang diserap", `${f(M.E_WARM, 2)} (illustrative)`]] },
  weekly: { text: "Beban mingguan: jumlah RPE sesi × menit (buku harian hipotetis).", facts: s => [['week', week(s) + 1], ['load', `${M.WEEKS[week(s)]} AU`]] },
  chronic: { text: "Beban kronis: rata-rata bergulir empat minggu.", facts: s => [['now', `${f(M.chronicAt(week(s)))} AU`]] },
  zone: { text: "Titik optimal, dan garis bahaya.", facts: () => [["titik optimal", `${M.ZONE.lo}–${M.ZONE.hi}`], ["bahaya di atas", M.ZONE.danger]] },
  ratio: { text: "Rasio beban kerja akut:kronis.", facts: s => [['week', week(s) + 1], ['ACWR', f(M.acwrAt(week(s)), 2)], ['zone', M.zoneOf(M.acwrAt(week(s)))]] },
  ...Object.fromEntries(M.PHASES.map(p => [p.key, phase(p)])),
  today: { text: "Waktu sejak cedera, pada skala logaritmik.", facts: s => [['day', f(M.dayAt(M.U(s, 'healing')), 1)]] },
  police: { text: "POLICE: Protection, Optimal Loading, Ice, Compression, Elevation.", facts: () => [['replaced', "PRICE (Rest menjadi Optimal loading)"]] },
  ...Object.fromEntries(M.STAGES.map((st, i) => [`stage${i}`, stage(st, i)])),
  criteria: { text: "Kriteria: atlet maju ketika ia mampu melakukan apa yang dibutuhkan tahap berikutnya.", facts: () => [['example', `hop LSI ≥ ${M.LSI_MIN}%`]] },
  rehabber: { text: "Atlet, menaiki tahap demi tahap.", facts: s => [['stage', `${M.stageAt(M.U(s, 'rehab')) + 1} of ${M.STAGES.length}`]] },
};
