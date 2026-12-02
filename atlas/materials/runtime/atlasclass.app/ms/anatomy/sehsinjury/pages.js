// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const grade = s => M.GRADES[M.cycle(s, 'soft', 3).k];
const SESSION_TEXT = `sesi ${M.SESSION.min} minit yang dinilai ${M.SESSION.rpe} memberikan ${M.SESSION.rpe} × ${M.SESSION.min} = ${M.SESSION_AU} unit sewenang-wenang (AU)`;
const week = s => M.weekAt(M.U(s, 'acwr'));

export const PAGES = [
  {
    kicker: "Bab 12", title: "Kecederaan", sub: "faktor risiko intrinsik dan ekstrinsik",
    body: `
      <p class="lede">Kebanyakan kecederaan sukan bukanlah nasib malang. Ia berlaku apabila beban pada sesuatu tisu melebihi apa yang boleh ditanggungnya, dan banyak perkara, di dalam dan di sekeliling atlet, mengubah kedua-dua belah imbangan itu.</p>
      <p>Faktor risiko <b>intrinsik</b> milik atlet itu sendiri; faktor <b>ekstrinsik</b> datang dari luar. Rajah menerangi setiap satu secara bergilir-gilir:</p>
      ${tbl(['factor', 'type', "mengapa ia penting"], M.RISKS.map(r => [r.name, r.kind, r.why]))}
      <p>Faktor-faktor ini bergabung. Seorang pemain yang keletihan (intrinsik) di padang yang basah (ekstrinsik) pada lewat minggu yang padat dengan perlawanan (ekstrinsik) berisiko jauh lebih tinggi daripada yang dicadangkan oleh mana-mana satu faktor. Kecederaan terdahulu ialah peramal tunggal yang paling kuat, itulah sebabnya pemulihan sepenuhnya amat penting.</p>
      <p>Sesetengah faktor boleh diubah (kecergasan, teknik, beban, peralatan, permukaan) dan sesetengahnya tidak (umur, jantina, kecederaan terdahulu). Pencegahan menumpukan pada kumpulan pertama, dan menyaring kumpulan kedua supaya atlet yang berisiko mendapat perhatian tambahan.</p>`,
    cam: { target: [ST.risk, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'previous', look: {}, scene: 'risk',
    fig: "Faktor risiko kecederaan",
  },
  {
    kicker: "B.3.1 · IB SEHS HL", title: "Kecederaan akut dan penggunaan berlebihan", sub: "satu beban besar, atau banyak beban kecil",
    body: `
      <p class="lede">Setiap tisu mempunyai kapasiti: beban yang boleh ditanggungnya sebelum ia gagal. Sesuatu kecederaan bersifat akut atau kronik bergantung pada cara kapasiti itu dilepasi.</p>
      <ul>
        <li>Kecederaan <b>akut</b> berlaku secara tiba-tiba, daripada satu kejadian yang dapat dikenal pasti: satu beban tunggal yang jauh melebihi kapasiti (rempuhan, jatuh, pendaratan yang tersalah masa). Sakit dan bengkak berlaku serta-merta. Terkehel, tegang otot, patah tulang, terkeluar sendi dan konkusi biasanya akut.</li>
        <li>Kecederaan <b>kronik (guna lebih)</b> terbina secara beransur-ansur, daripada beban berulang yang masing-masing jauh di bawah kapasiti. Jika tisu tidak pulih sepenuhnya antara sesi, kapasitinya merosot perlahan-lahan sehingga beban biasa menjadi terlalu berat. Tiada satu detik kecederaan; sakit bermula ringan, semasa atau selepas bersenam, dan bertambah teruk.</li>
      </ul>
      <p>Dalam panel sebelah kanan yang bersifat ilustrasi, setiap sesi harian membebankan tisu itu sehingga ${M.REP.load} daripada kapasitinya yang segar. Setiap sesi mengorbankan ${M.REP.damage} kapasiti tetapi pemulihan sehari hanya memulihkan ${M.REP.repair}, iaitu kehilangan bersih sebanyak ${f(M.REP.damage - M.REP.repair, 3)} sehari. Kapasiti jatuh daripada ${M.CAP0} kepada ${M.REP.load} dalam (${M.CAP0} − ${M.REP.load}) ÷ ${f(M.REP.damage - M.REP.repair, 3)} = ${M.N_FAIL} sesi: pada hari ${M.N_FAIL} sesi biasa itu mencederakan.</p>
      ${tbl(["kecederaan penggunaan berlebihan", "kes lazim"], M.OVERUSE.map(o => [o.name, o.ex]))}
      <p>Kecederaan guna lebih kebanyakannya datang daripada kesilapan latihan: terlalu banyak, terlalu cepat, terlalu kerap, terlalu sedikit rehat. Ia biasa dalam sukan ketahanan dan sukan berulang serta pada atlet muda, yang tulang dan lekatan tendonnya yang sedang membesar mudah cedera.</p>`,
    cam: { target: [ST.overuse - 0.4, 3.0, 0], az: -6, el: 8, dist: 60 }, lit: 'overuse', look: {}, scene: 'overuse',
    fig: "Akut berbanding penggunaan berlebihan",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "Kecederaan tisu lembut", sub: "terseliuh, otot tertarik dan lebam",
    body: `
      <p class="lede">Tisu lembut (ligamen, otot, tendon) paling kerap cedera. Kecederaan itu dinamakan mengikut tisu yang gagal.</p>
      ${tbl(['injury', 'tissue', 'example'], M.SOFT.map(x => [x.name, x.tissue, x.ex]))}
      <p>Terkehel dan tegang otot <b>digredkan</b> mengikut berapa banyak tisu yang koyak. Dalam rajah, gentian kolagen bagi ligamen dan unit otot–tendon koyak apabila gred meningkat:</p>
      ${tbl(['grade', 'damage'], M.GRADES.map(g => [g.g, g.is]))}
      <p><b>Kontusio</b> ialah lebam: hentaman langsung menghimpit otot pada tulang dan pendarahan (hematoma) merebak dalam tisu. Kontusio paha yang dalam yang diurut atau dipanaskan terlalu awal boleh menyebabkan tulang terbentuk dalam otot (miositis osifikans), satu sebab untuk rawatan awal yang lembut.</p>
      <p>Tegang otot paling lazim pada otot dua sendi yang bekerja secara eksentrik pada kelajuan tinggi: otot hamstring semasa memecut, otot betis (gastroknemius) semasa menolak diri. Terkehel ligamen paling lazim pada buku lali, apabila kaki terguling ke dalam (inversi).</p>`,
    cam: { target: [ST.soft - 1, 2.0, 0], az: -6, el: 10, dist: 56 }, lit: 'sprain', look: {}, scene: 'soft',
    fig: "Terseliuh, tertarik dan lebam",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "Kecederaan tulang: patah tulang", sub: "bagaimana tulang patah, dan mengapa coraknya memberitahu anda tentang daya",
    body: `
      <p class="lede">Patah tulang ialah keretakan pada tulang. Arah dan jenis daya meninggalkan kesan pada corak patahan itu.</p>
      ${tbl(['fracture', "rupanya dan puncanya"], M.FRACTURES.map(x => [x.name, x.is]))}
      <p>Patah tulang juga boleh <b>tertutup</b> (mudah), iaitu ${M.OPEN_CLOSED.closed}, atau <b>terbuka</b> (kompaun), iaitu ${M.OPEN_CLOSED.open}.</p>
      <p>Tanda: sakit pada satu titik di tulang, bengkak, kecacatan bentuk, kehilangan fungsi, kadangkala rasa berkeriut (krepitus). Sinar-X mengesahkannya; patah tulang tekanan mungkin tidak kelihatan selama dua atau tiga minggu, dan MRI atau imbasan tulang mengesannya lebih awal.</p>
      <p><b>Patah tulang tekanan</b> ialah kecederaan guna lebih: beban berulang menyebabkan kerosakan mikro lebih cepat daripada tulang membentuk semula. Ia lazim pada pelari (tibia, tulang metatarsal) selepas jarak larian meningkat secara mendadak, dan lebih berkemungkinan berlaku dengan ketersediaan tenaga yang rendah dan, pada atlet wanita, dengan gangguan haid (ketumpatan tulang rendah).</p>`,
    cam: { target: [ST.bone, 3.6, 0], az: -6, el: 8, dist: 64 }, lit: 'transverse', look: {}, scene: 'bone',
    fig: "Jenis patah tulang",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "Kecederaan sendi", sub: "ACL, meniskus dan dislokasi",
    body: `
      <p class="lede">Sesuatu sendi dipegang bersama oleh ligamen, tulang rawan dan otot di sekelilingnya. Kecederaan sendi boleh menamatkan musim kerana tisu yang terlibat sembuh dengan perlahan atau tidak sembuh langsung.</p>
      <p><b>Ligamen krusiat anterior (ACL).</b> Di dalam lutut, ACL terbentang dari belakang femur ke hadapan tibia dan menghalang tibia tergelincir ke hadapan di bawah femur (PCL menghalangnya tergelincir ke belakang). Dalam rajah, tibia ditarik ke hadapan, seperti dalam ujian klinikal (Lachman): apabila ACL utuh, ia bergerak kira-kira ${M.KNEE.normal} mm; apabila koyak, jauh lebih jauh (nombor ilustrasi). Perbezaan ${M.SIDE_DIFF} mm atau lebih antara kedua-dua sisi pada artrometer menunjukkan koyakan.</p>
      <p>Kebanyakan koyakan ACL adalah <b>tanpa sentuhan</b>, semasa:</p>
      <ul>${M.ACL_RISK.map(r => `<li>${r}</li>`).join('')}</ul>
      <p>ACL yang koyak tidak sembuh sendiri; atlet yang ingin kembali ke sukan yang melibatkan pusingan mengejut biasanya menjalani pembinaan semula dengan cantuman tendon, kemudian menjalani pemulihan selama 9 bulan atau lebih. <b>Meniskus</b>, pad tulang rawan yang menyebarkan beban merentasi lutut, selalunya koyak pada masa yang sama akibat pemulasan.</p>
      <p><b>Terkeluar sendi</b> (dislokasi): tulang sesuatu sendi dipaksa keluar sepenuhnya daripada sentuhan (separa keluar: subluksasi). Bahu paling lazim, kepala humerus ditolak ke hadapan keluar daripada soketnya yang cetek akibat jatuh dengan lengan terhulur dan terpusing ke luar. Ligamen dan kapsul sendi terenggang atau koyak, jadi ia boleh berulang.</p>`,
    cam: { target: [ST.knee + 0.4, 4.2, 0], az: -10, el: 8, dist: 40 }, lit: 'acl', look: {}, scene: 'knee',
    fig: "ACL pada lutut",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "Konkusi", sub: "kecederaan otak akibat hentaman; kembali ke sukan secara berperingkat",
    body: `
      <p class="lede">Konkusi ialah kecederaan otak yang disebabkan oleh hentaman pada kepala, atau pada badan yang menyentak kepala. Kebanyakannya tidak melibatkan kehilangan kesedaran, itulah sebabnya begitu banyak yang terlepas pandang.</p>
      <p>Otak terapung dalam cecair serebrospina di dalam tengkorak. Apabila kepala dihentam atau dihentikan secara mendadak, tengkorak berubah laju dahulu; otak ketinggalan, menghentam tengkorak di sisi hentaman (<b>coup</b>), kemudian melantun ke sisi yang bertentangan (<b>contrecoup</b>). Putaran kepala juga mengoyakkan gentian saraf. Kerosakan itu pada cara sel otak berfungsi, biasanya bukan sesuatu yang dapat dilihat oleh imbasan biasa.</p>
      <p>Tanda dan gejala boleh muncul serta-merta atau dalam beberapa jam:</p>
      <ul>${M.SIGNS.map(x => `<li>${x}</li>`).join('')}</ul>
      <p>Peraturannya ialah <b>"jika ragu-ragu, rehatkan mereka"</b>: atlet yang disyaki mengalami konkusi keluar daripada permainan dan tidak kembali pada hari itu. Hentaman kedua sebelum pulih boleh jauh lebih serius. Kembali bermain mengikut strategi berperingkat, setiap langkah mengambil sekurang-kurangnya ${M.STEP_H} jam, dan kembali satu langkah ke belakang jika gejala muncul semula:</p>
      ${tbl(['step', 'stage', 'activity'], M.RTS.map(r => [r.step, r.name, r.is]))}
      <p>Jadi, walaupun setiap langkah lulus pada percubaan pertama, kembali ke sukan berlaku selewat-lewatnya ${M.MIN_DAYS} hari selepas memulakan langkah 1; kanak-kanak dan remaja biasanya dikendalikan dengan lebih berhati-hati.</p>`,
    cam: { target: [ST.concussion + 1.2, 5.6, 0], az: -6, el: 8, dist: 36 }, lit: 'brain', look: {}, scene: 'concussion',
    fig: "Coup dan contrecoup",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "Mencegah kecederaan: memanaskan badan dan lain-lain", sub: "mengapa otot yang panas tidak mudah koyak",
    body: `
      <p class="lede">Pencegahan menyasarkan faktor risiko yang boleh diubah. Memanaskan badan ialah yang paling biasa, dan ia berfungsi sebahagiannya dengan mengubah tisu itu sendiri.</p>
      ${tbl(["bahagian memanaskan badan", "apa yang dilakukannya"], M.WARMUP.map(w => [w.name, w.is]))}
      <p>Unit otot–tendon yang hangat lebih patuh: ia meregang lebih jauh dan menyerap lebih banyak tenaga sebelum gagal. Rajah menunjukkan corak yang didapati dalam ujian makmal dengan lengkung ilustrasi: luas di bawah setiap lengkung tegasan–terikan ialah tenaga yang diserap sebelum gagal, di sini ${f(100 * M.E_GAIN)}% lebih banyak bagi otot yang hangat. Pemanasan juga mempercepat konduksi saraf dan masa tindak balas.</p>
      <p>Strategi pencegahan lain:</p>
      <ul>
        <li><b>Program berstruktur</b> seperti FIFA 11+ (latihan larian, kekuatan, pliometrik dan keseimbangan) mengurangkan kecederaan dalam sukan berpasukan apabila dilakukan secara tetap.</li>
        <li><b>Latihan kekuatan dan neuromuskular</b>: senaman hamstring eksentrik (Nordic curl) untuk tegang otot; teknik pendaratan dan pusingan mengejut untuk kecederaan ACL.</li>
        <li><b>Peralatan pelindung</b>: topi keledar, pelindung mulut, pelindung betis, penyokong dan pita, dipasang dengan betul.</li>
        <li><b>Peraturan dan pengadilan</b>: melarang rempuhan berbahaya, pemain gantian untuk konkusi.</li>
        <li><b>Pengurusan beban</b>, halaman seterusnya.</li>
      </ul>`,
    cam: { target: [ST.warm - 0.5, 4.0, 0], az: -6, el: 8, dist: 52 }, lit: 'warm', look: {}, scene: 'warm',
    fig: "Otot sejuk dan otot hangat diregangkan sehingga gagal",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "Pengurusan beban: nisbah beban kerja akut:kronik", sub: "bagaimana peningkatan mendadak dalam beban latihan menaikkan risiko kecederaan",
    body: `
      <p class="lede">Atlet yang berlatih dengan gigih dan stabil kurang cedera, bukan lebih. Masalah datang daripada beban latihan yang meningkat lebih cepat daripada penyesuaian badan.</p>
      <p>Jurulatih mengukur beban dalaman dengan <b>RPE sesi</b>: penilaian atlet terhadap tahap usaha yang dirasai (0–10) didarab dengan minit sesi itu. ${SESSION_TEXT}.</p>
      <p><b>Nisbah beban kerja akut:kronik (ACWR)</b> membandingkan beban minggu ini (akut) dengan purata beban mingguan dalam empat minggu lepas (kronik, iaitu apa yang atlet itu telah bersedia untuknya):</p>
      <div class="eq">${tex(String.raw`\text{ACWR} = \frac{\text{acute load (this week)}}{\text{chronic load (4-week average)}}`)}</div>
      <p>Nisbah kira-kira ${M.ZONE.lo}–${M.ZONE.hi} dikaitkan dengan risiko paling rendah ("titik optimum"); di atas kira-kira ${M.ZONE.danger} risiko meningkat dengan mendadak. Dalam diari andaian dalam rajah, minggu ${M.SPIKE_WEEK + 1} melonjak kepada ${f(M.WEEKS[M.SPIKE_WEEK])} AU:</p>
      <div class="eq">${tex(String.raw`\text{chronic} = \frac{${M.WEEKS.slice(M.SPIKE_WEEK - 3, M.SPIKE_WEEK + 1).join(' + ')}}{4} = ${f(M.SPIKE_CHRONIC)} \qquad \text{ACWR} = \frac{${M.WEEKS[M.SPIKE_WEEK]}}{${f(M.SPIKE_CHRONIC)}} = ${f(M.SPIKE_ACWR, 2)}`)}</div>
      ${tbl(['week', ...M.WEEKS.map((_, i) => i + 1)], [["beban (AU)", ...M.WEEKS], ['ACWR', ...M.WEEKS.map((_, i) => f(M.acwrAt(i), 2))]])}
      <p>Nisbah ${f(M.SPIKE_ACWR, 2)} meletakkan atlet itu dalam zon bahaya. Penyelesaiannya ialah menaikkan beban secara beransur-ansur (peraturan praktikal yang lazim ialah tidak lebih kira-kira 10% seminggu) dan mengekalkan beban kronik yang tinggi, yang memberi perlindungan. ACWR ialah alat pemantauan, bukan peramal yang tepat: para penyelidik masih berbahas tentang cara terbaik mengiranya.</p>`,
    cam: { target: [ST.acwr, 5.0, 0], az: -6, el: 8, dist: 50 }, lit: 'ratio', look: {}, scene: 'acwr',
    fig: "Nisbah beban kerja akut:kronik",
  },
  {
    kicker: "B.3.2 · IB SEHS", title: "Pertolongan cemas: daripada PRICE kepada POLICE", sub: "hari-hari pertama, dan fasa-fasa penyembuhan",
    body: `
      <p class="lede">Apa yang dilakukan dalam minit dan hari pertama selepas kecederaan tisu lembut menghadkan kerosakan dan menyediakan pembaikan.</p>
      <p>Protokol tradisional ialah <b>PRICE</b>: ${M.PRICE.map(([k, n]) => `<b>${k}</b>${n.slice(1)}`).join(', ')}. Ia sebahagian besarnya telah digantikan dengan <b>POLICE</b>: ${M.POLICE.map(([k, n]) => `<b>${k}</b> ${n.toLowerCase()}`).join(', ')}.</p>
      <ul>
        <li><b>Perlindungan</b> (Protection): berhenti bermain, lindungi kawasan itu (tongkat, penyokong) pada hari pertama atau lebih.</li>
        <li><b>Pembebanan optimum</b> (Optimal loading) menggantikan rehat: gerakan dan beban yang awal, lembut dan tanpa sakit membimbing kolagen baharu serta mengelakkan kekakuan dan kehilangan otot. Rehat sepenuhnya melambatkan penyembuhan.</li>
        <li><b>Ais</b> (Ice): ${M.ICE.min[0]}–${M.ICE.min[1]} minit kira-kira setiap ${M.ICE.every} jam, melalui kain, melegakan sakit.</li>
        <li><b>Mampatan</b> (Compression) dan <b>peninggian</b> (Elevation) mengehadkan bengkak.</li>
      </ul>
      <p>Tisu lembut sembuh dalam tiga fasa yang bertindih, ditunjukkan pada skala masa logaritma dalam rajah:</p>
      ${tbl(['phase', 'roughly', "apa yang berlaku"], M.PHASES.map(p => [p.name, `hari ${p.from || '0'} hingga ${p.to >= 365 ? "setahun atau lebih" : `day ${p.to}`}`, p.is]))}
      <p>Rawatan mengikut fasa-fasa itu: lindungi semasa keradangan, bebankan secara beransur-ansur semasa pembaikan, dan tambah kekuatan, kelajuan dan tegasan khusus sukan semasa pembentukan semula, supaya parut itu tersusun mengikut garis tegasan.</p>`,
    cam: { target: [ST.healing - 1, 4.2, 0], az: -6, el: 8, dist: 56 }, lit: 'inflam', look: {}, scene: 'healing',
    fig: "Fasa penyembuhan",
  },
  {
    kicker: "B.3.2 · IB SEHS", title: "Pemulihan dan kembali bermain", sub: "peringkat dilepasi mengikut kriteria, bukan mengikut kalendar",
    body: `
      <p class="lede">Pemulihan mengembalikan atlet yang cedera kepada fungsi penuh dan merendahkan kemungkinan kecederaan itu berulang. Ia ialah urutan peringkat, setiap satu dimulakan hanya apabila yang sebelumnya selesai.</p>
      ${tbl(['stage', 'aim'], M.STAGES.map((s, i) => [`${i + 1}. ${s.name}`, s.is]))}
      <p>Pemulihan moden adalah <b>berasaskan kriteria</b>: atlet maju dengan mencapai sasaran (julat gerakan penuh, tiada bengkak, kekuatan dalam lingkungan 10% daripada sisi yang satu lagi, melengkapkan latihan khusus sukan), bukan apabila beberapa minggu telah berlalu. Kesediaan psikologi juga penting: ketakutan akan cedera semula merendahkan prestasi dan meningkatkan risiko.</p>
      <p>Ujian kembali bermain yang lazim selepas kecederaan lutut ialah <b>indeks simetri anggota</b> pada ujian lompat sebelah kaki. Seorang atlet andaian melompat ${M.HOP.injured} m dengan kaki yang cedera dan ${M.HOP.healthy} m dengan kaki yang sihat:</p>
      <div class="eq">${tex(String.raw`\text{LSI} = \frac{\text{injured}}{\text{healthy}} \times 100 = \frac{${M.HOP.injured}}{${M.HOP.healthy}} \times 100 = ${f(M.LSI, 1)}\%`)}</div>
      <p>Sekurang-kurangnya ${M.LSI_MIN}% ialah ambang yang biasa, jadi atlet ini lulus kriteria itu. Keputusan akhir untuk kembali bermain dikongsi antara kakitangan perubatan, jurulatih dan atlet, dengan menimbang risiko sukan itu dan peringkat musim.</p>`,
    cam: { target: [ST.rehab, 4.6, 0], az: -10, el: 10, dist: 48 }, lit: 'stage0', look: {}, scene: 'rehab',
    fig: "Peringkat pemulihan",
  },
];

const risk = r => ({ text: `${r.name} (${r.kind}): ${r.why}.`, facts: () => [['type', r.kind], ["boleh diubah", ['previous', 'age'].includes(r.key) ? 'no' : "ya, sekurang-kurangnya sebahagian"]] });
const frac = x => ({ text: `Patah tulang ${x.name}: ${x.is}.`, facts: () => [['type', x.name.toLowerCase()]] });
const phase = p => ({ text: `${p.name}: ${p.is}.`, facts: s => { const d = M.dayAt(M.U(s, 'healing')); return [['roughly', `hari ${p.from} hingga ${p.to}`], ["aktiviti sekarang", `${Math.round(100 * M.activity(p, d))}%`]]; } });
const stage = (st, i) => ({ text: `Peringkat ${i + 1}, ${st.name.toLowerCase()}: ${st.is}.`, facts: () => [["dilepasi", i === M.STAGES.length - 1 ? `LSI lompat ≥ ${M.LSI_MIN}%` : "memenuhi kriterianya"]] });
export const PLATES = {
  athlete: { text: "Atlet: faktor intrinsik adalah sebahagian daripada dirinya.", facts: () => [['intrinsic', `${M.RISKS.filter(r => r.kind === 'intrinsic').length} shown`], ['extrinsic', `${M.RISKS.filter(r => r.kind === 'extrinsic').length} shown`]] },
  ...Object.fromEntries(M.RISKS.map(r => [r.key, risk(r)])),
  acute: { text: "Kecederaan akut: satu beban melebihi kapasiti.", facts: () => [['load', `${M.SPIKE} × kapasiti`]] },
  overuse: { text: "Guna lebih: setiap beban di bawah kapasiti, tetapi kapasiti merosot tanpa pemulihan yang cukup.", facts: () => [["beban harian", `${M.REP.load} × kapasiti segar`], ["kehilangan bersih sehari", f(M.REP.damage - M.REP.repair, 3)], ["cedera pada hari", M.N_FAIL]] },
  sprain: { text: "Terkehel: gentian ligamen terenggang atau koyak.", facts: s => [["gred sekarang", grade(s).g], ['means', grade(s).is]] },
  strain: { text: "Tegang otot: gentian otot atau tendon terenggang atau koyak.", facts: s => [["gred sekarang", grade(s).g]] },
  contusion: { text: "Kontusio: hentaman menghimpit otot; pendarahan merebak.", facts: () => [["juga dipanggil", "lebam; \"kaki mati\""]] },
  ...Object.fromEntries(M.FRACTURES.map(x => [x.key, frac(x)])),
  femur: { text: "Femur dan kondilnya; patela di hadapan.", facts: () => [['joint', "lutut, sendi engsel yang diubah suai"]] },
  tibia: { text: "Tibia, ditarik ke hadapan seperti dalam ujian Lachman.", facts: s => [['forward', `${f(M.transAt(M.U(s, 'knee')).mm, 1)} mm (ilustrasi)`]] },
  acl: { text: "ACL: dari belakang femur ke hadapan tibia. Ia menghalang tibia tergelincir ke hadapan.", facts: s => [['now', M.transAt(M.U(s, 'knee')).torn ? 'torn' : 'intact'], ["koyakan dicadangkan oleh", `≥ ${M.SIDE_DIFF} mm antara kedua-dua sisi`]] },
  pcl: { text: "PCL: menghalang tibia tergelincir ke belakang.", facts: () => [['crosses', "ACL, membentuk huruf X"]] },
  pull: { text: "Tarikan ke hadapan pada tibia.", facts: () => [['test', "Lachman"]] },
  body: { text: "Leher dan bahu: hentaman pada badan juga boleh menyentak kepala.", facts: () => [['rule', "jika ragu-ragu, rehatkan mereka"]] },
  skull: { text: "Tengkorak berubah laju dahulu.", facts: () => [['inside', "cecair serebrospina"]] },
  brain: { text: "Otak ketinggalan, kemudian menghentam tengkorak: coup, kemudian contrecoup.", facts: () => [['return', `${M.RTS.length} langkah berperingkat, ≥ ${M.STEP_H} jam setiap satu`]] },
  ball: { text: "Hentaman.", facts: () => [["boleh jadi", "bola, siku, tanah"]] },
  cold: { text: "Unit otot–tendon yang sejuk: lebih tegar, gagal pada regangan yang lebih pendek.", facts: () => [["gagal pada", `${f(100 * M.CURVES.cold.fail)}% regangan`], ["tenaga diserap", `${f(M.E_COLD, 2)} (illustrative)`]] },
  warm: { text: "Unit otot–tendon yang hangat: meregang lebih jauh dan menyerap lebih banyak tenaga sebelum gagal.", facts: () => [["gagal pada", `${f(100 * M.CURVES.warm.fail)}% regangan`], ["tenaga diserap", `${f(M.E_WARM, 2)} (illustrative)`]] },
  weekly: { text: "Beban mingguan: jumlah RPE sesi × minit (diari andaian).", facts: s => [['week', week(s) + 1], ['load', `${M.WEEKS[week(s)]} AU`]] },
  chronic: { text: "Beban kronik: purata bergerak empat minggu.", facts: s => [['now', `${f(M.chronicAt(week(s)))} AU`]] },
  zone: { text: "Titik optimum, dan garis bahaya.", facts: () => [["titik optimum", `${M.ZONE.lo}–${M.ZONE.hi}`], ["bahaya melebihi", M.ZONE.danger]] },
  ratio: { text: "Nisbah beban kerja akut:kronik.", facts: s => [['week', week(s) + 1], ['ACWR', f(M.acwrAt(week(s)), 2)], ['zone', M.zoneOf(M.acwrAt(week(s)))]] },
  ...Object.fromEntries(M.PHASES.map(p => [p.key, phase(p)])),
  today: { text: "Masa sejak kecederaan, pada skala log.", facts: s => [['day', f(M.dayAt(M.U(s, 'healing')), 1)]] },
  police: { text: "POLICE: Perlindungan, Pembebanan optimum, Ais, Mampatan, Peninggian.", facts: () => [['replaced', "PRICE (Rehat menjadi Pembebanan optimum)"]] },
  ...Object.fromEntries(M.STAGES.map((st, i) => [`stage${i}`, stage(st, i)])),
  criteria: { text: "Kriteria: atlet maju apabila dia boleh melakukan apa yang diperlukan oleh peringkat seterusnya.", facts: () => [['example', `LSI lompat ≥ ${M.LSI_MIN}%`]] },
  rehabber: { text: "Atlet, menaiki peringkat.", facts: s => [['stage', `${M.stageAt(M.U(s, 'rehab')) + 1} of ${M.STAGES.length}`]] },
};
