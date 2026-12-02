// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = x => f(x * 100, 0) + '%';
const C = M.CUNI, P = M.PBSN, X = M.PBSN_EX, F = M.FEC;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Gambar rajah fasa", sub: "petua tuas, eutektik dan keluli",
    body: `
      <p class="lede">Lebur kuprum dan nikel bersama-sama dan sejukkannya. Buat seketika periuk itu mengandungi pepejal dan cecair serentak, dan keduanya tidak mempunyai komposisi yang sama. Gambar rajah fasa menyatakan dengan tepat apa yang ada.</p>
      <p>Rajah ini menyejukkan aloi kuprum–nikel. Titiknya (merah) turun melalui gambar rajah; apabila ia memasuki kawasan tengah, butir pepejal muncul dalam cecair (cakera di sebelah kanan, pandangan melalui mikroskop) dan membesar sehingga cecair habis.</p>
      <p><b>Gambar rajah fasa</b> memetakan fasa yang stabil pada setiap suhu dan komposisi. Daripadanya anda boleh membaca fasa yang hadir, apa yang membentuk setiap satu, dan berapa banyak setiap satu. Tiga jawapan itu menentukan mikrostruktur, dan mikrostruktur menentukan sifat. Bab ini membaca tiga gambar rajah: aloi yang bercampur sepenuhnya (kuprum–nikel), satu dengan eutektik (plumbum–timah, pateri), dan yang terpenting sekali, besi–karbon, gambar rajah keluli.</p>
`,
    cam: { target: [ST.cuni + 0.4, 0, 0], az: 0, el: 4, dist: 45 }, lit: 'micro', look: {}, scene: 'cuni',
    fig: "Aloi menyejuk melalui gambar rajah fasa",
  },
  {
    kicker: '5.1', title: "Fasa dan keterlarutan", sub: "berapa banyak yang boleh larut, dan apa itu fasa",
    body: `
      <p class="lede">Kacau gula ke dalam air dan pada mulanya semuanya larut. Selepas satu titik, gula berlebihan terletak di dasar. Titik itu ialah <b>had keterlarutan</b>.</p>
      <p><b>Komponen</b> ialah bahan tulen yang membentuk aloi (kuprum dan nikel; gula dan air). <b>Fasa</b> ialah bahagian seragam sesuatu sistem, dengan struktur dan komposisi yang sama sepanjang, dipisahkan daripada fasa lain oleh sempadan. Sirap ialah satu fasa; sirap dengan gula pepejal di dasar ialah dua.</p>
      <p>Had keterlarutan bergantung pada suhu. Sukrosa dalam air larut sehingga ${f(M.SUGAR20, 1)} wt% pada 20 °C dan ${f(M.wtPct(M.SUGAR.at(-1)[1]), 1)} wt% pada 100 °C (garis merah). Rajah menyejukkan campuran 72 wt%: di atas garis itu ia semuanya sirap, dan sebaik sahaja ia menyejuk di bawah kira-kira ${f(M.SUGAR_72, 0)} °C, gula pepejal keluar.</p>
      <p>Sistem berada dalam <b>keseimbangan</b> apabila tenaga bebasnya serendah mungkin dan tiada apa-apa berubah mengikut masa. Gambar rajah fasa menunjukkan keseimbangan; pemprosesan sebenar sering berlaku terlalu pantas untuk mencapainya, perkara yang kembali bersama keluli dalam 5.9.</p>
`,
    cam: { target: [ST.sugar - 2.6, 0, 0], az: 0, el: 4, dist: 35 }, lit: 'limit', look: {}, scene: 'sugar',
    fig: "Had keterlarutan gula dalam air",
  },
  {
    kicker: '5.2', title: "Sistem isomorfus", sub: "kuprum dan nikel bercampur dalam setiap nisbah",
    body: `
      <p class="lede">Kuprum dan nikel larut sepenuhnya antara satu sama lain, sebagai cecair dan sebagai pepejal. Kedua-duanya FCC, atomnya hampir sama saiz, dan keelektronegatifan serta valensinya hampir sama (peraturan Hume-Rothery dalam Bab 2). Gambar rajah seperti itu, dengan satu fasa pepejal merentasi seluruh julat, ialah <b>isomorfus</b>.</p>
      <p>Suhu berjalan ke atas di sisi, komposisi di sepanjang bawah, daripada kuprum tulen (melebur pada ${C.tmCu} °C) kepada nikel tulen (${C.tmNi} °C). Dua garis membahagikannya:</p>
      <ul><li>di atas <b>liquidus</b>, aloi semuanya cecair, L;</li>
        <li>di bawah <b>solidus</b>, ia semuanya pepejal α, larutan pepejal penggantian;</li>
        <li>di antara keduanya (merah), pepejal dan cecair wujud bersama: α + L.</li></ul>
      <p>Logam tulen melebur pada satu suhu; aloi melebur dalam satu julat. Aloi ${C.c0} wt% Ni dalam rajah mula memejal pada kira-kira ${f(M.CUNI_TL, 0)} °C, tempat ia bertemu liquidus, dan sepenuhnya pepejal pada kira-kira ${f(M.CUNI_TS, 0)} °C, pada solidus.</p>
      <p>Jika disejukkan perlahan-lahan, setiap butir menyamakan komposisinya melalui resapan semasa ia membesar. Jika disejukkan cepat, pusat butir kekal lebih kaya dengan nikel daripada tepinya: struktur <b>berteras</b>, yang mungkin melebur awal pada sempadan apabila dipanaskan semula.</p>
`,
    cam: { target: [ST.cuni + 0.4, 0, 0], az: 0, el: 4, dist: 45 }, lit: 'lines', look: {}, scene: 'cuni',
    fig: "Gambar rajah fasa kuprum–nikel",
  },
  {
    kicker: '5.3', title: "Petua tuil", sub: "apa yang membentuk setiap fasa, dan berapa banyak setiap satu",
    body: `
      <p class="lede">Dalam kawasan satu fasa jawapannya mudah: fasa itu mempunyai komposisi aloi. Dalam kawasan dua fasa, lukis <b>garis ikat</b>.</p>
      <p>Garis ikat ialah garis mengufuk pada suhu yang diminati, merentasi kawasan dua fasa. Apabila ia bertemu sempadan di kedua-dua sisi, baca komposisi kedua-dua fasa (biru). Bagi aloi ${C.c0} wt% Ni pada ${C.tie} °C, cecair mengandungi <i>C</i><sub>L</sub> = ${C.cL} wt% Ni dan pepejal <i>C</i><sub>α</sub> = ${C.cA} wt% Ni.</p>
      <p>Jumlah diperoleh daripada <b>petua tuas</b>. Anggap garis ikat sebagai tuas yang seimbang pada komposisi aloi <i>C</i><sub>0</sub>: pecahan setiap fasa ialah panjang tuas di sisi <i>bertentangan</i>, per panjang keseluruhan.</p>
      <div class="eq">${tex(String.raw`W_L = \frac{C_\alpha - C_0}{C_\alpha - C_L} = \frac{${C.cA} - ${C.c0}}{${C.cA} - ${C.cL}} = ${f(M.CUNI_W.a)},\qquad W_\alpha = \frac{C_0 - C_L}{C_\alpha - C_L} = ${f(M.CUNI_W.b)}`)}</div>
      <p>Jadi pada ${C.tie} °C aloi ialah ${pc(M.CUNI_W.a)} cecair dan ${pc(M.CUNI_W.b)} pepejal, mengikut jisim. Petua ini terhasil daripada keabadian setiap unsur: nikel dalam kedua-dua fasa mesti berjumlah nikel dalam aloi.</p>
`,
    cam: { target: [ST.cuni - 2.6, 0, 0], az: 0, el: 4, dist: 26 }, lit: 'tie', look: {}, scene: 'cuni',
    fig: "Garis ikat pada 1250 °C",
  },
  {
    kicker: '5.4', title: "Sistem eutektik dedua", sub: "plumbum dan timah, dan pateri",
    body: `
      <p class="lede">Plumbum dan timah tidak bercampur sepenuhnya sebagai pepejal. Plumbum melarutkan sedikit timah (fasa α), timah sedikit plumbum (β), dan di antaranya pepejal ialah campuran kedua-duanya.</p>
      <p>Gambar rajah plumbum–timah mempunyai tiga kawasan satu fasa (L, α, β) dan tiga kawasan dua fasa (α + L, β + L, α + β). Garis <b>solvus</b> menghadkan berapa banyak yang boleh dilarutkan setiap pepejal: α menampung paling banyak ${P.aMax} wt% Sn, pada ${P.tE} °C, dan kurang apabila ia menyejuk.</p>
      <p>Garis liquidus jatuh daripada kedua-dua takat lebur (plumbum ${P.tmPb} °C, timah ${P.tmSn} °C) dan bertemu pada <b>titik eutektik</b> (merah), ${P.cE} wt% Sn dan ${P.tE} °C. Cecair berkomposisi itu membeku pada satu suhu, lebih rendah daripada kedua-dua logam, menjadi kedua-dua pepejal serentak:</p>
      <div class="eq">${tex(String.raw`L\,(${P.cE}\ \text{wt\% Sn}) \;\xrightarrow{\text{cooling}}\; \alpha\,(${P.aMax}\ \text{wt\% Sn}) + \beta\,(${P.bMax}\ \text{wt\% Sn})`)}</div>
      <p>Takat lebur yang rendah dan tajam itulah sebabnya pateri plumbum–timah dibuat hampir komposisi eutektik.</p>
      <p><b>Contoh.</b> Aloi ${X.c0} wt% Sn pada ${X.t} °C terletak dalam α + β. Garis ikat memberikan <i>C</i><sub>α</sub> = ${X.cA} dan <i>C</i><sub>β</sub> = ${X.cB} wt% Sn, jadi</p>
      <div class="eq">${tex(String.raw`W_\alpha = \frac{${X.cB} - ${X.c0}}{${X.cB} - ${X.cA}} = ${f(M.PBSN_W.a)},\qquad W_\beta = \frac{${X.c0} - ${X.cA}}{${X.cB} - ${X.cA}} = ${f(M.PBSN_W.b)}`)}</div>
`,
    cam: { target: [ST.pbsn - 2.6, 0, 0], az: 0, el: 4, dist: 26 }, lit: 'eutectic', look: {}, scene: 'pbsn',
    fig: "Gambar rajah fasa plumbum–timah",
  },
  {
    kicker: '5.5', title: "Mikrostruktur eutektik", sub: "lapisan, dan butir primer",
    body: `
      <p class="lede">Pada eutektik, cecair menjadi dua pepejal berkomposisi sangat berbeza serentak. Atom plumbum dan timah hanya perlu bergerak sedikit, jadi kedua-dua pepejal membesar bersebelahan sebagai lapisan nipis berselang-seli: <b>struktur eutektik</b>.</p>
      <p>Aloi dengan kurang timah daripada eutektik (<b>hipoeutektik</b>) menyejuk secara berbeza. Ikuti aloi ${X.c0} wt% Sn dalam rajah:</p>
      <ul><li>di atas kira-kira ${f(M.liqA(X.c0), 0)} °C ia semuanya cecair;</li>
        <li>apabila melintasi liquidus, butir α mula terbentuk (merah). Apabila ia membesar, cecair di sekelilingnya menjadi lebih kaya dengan timah, menyusur turun liquidus ke arah eutektik;</li>
        <li>sedikit di atas ${P.tE} °C cecair yang tinggal mempunyai komposisi eutektik, dan pada ${P.tE} °C ia semuanya membeku menjadi lapisan α dan β.</li></ul>
      <p>Hasilnya ialah <b>α primer</b> (dipanggil juga α proeutektik) yang dikelilingi eutektik. Petua tuas sedikit di atas suhu eutektik memberikan jumlahnya, menggunakan ${P.aMax} dan ${P.cE} wt% Sn sebagai hujung:</p>
      <div class="eq">${tex(String.raw`W_{\alpha'} = \frac{${P.cE} - ${X.c0}}{${P.cE} - ${P.aMax}} = ${f(M.PBSN_PRIMARY)},\qquad W_e = \frac{${X.c0} - ${P.aMax}}{${P.cE} - ${P.aMax}} = ${f(M.PBSN_EUT)}`)}</div>
      <p>Aloi yang lebih kaya dengan timah daripada eutektik (<b>hipereutektik</b>) melakukan perkara yang sama dengan β primer.</p>
`,
    cam: { target: [ST.pbsn + 3.5, 0, 0], az: 0, el: 4, dist: 26 }, lit: 'pbsnmicro', look: {}, scene: 'pbsn',
    fig: "α primer dalam eutektik",
  },
  {
    kicker: '5.6', title: "Sistem besi–karbon", sub: "ferit, austenit dan sementit",
    body: `
      <p class="lede">Keluli dan besi tuang ialah besi dengan karbon. Gambar rajah fasanya yang paling penting dalam kejuruteraan.</p>
      <p>Besi tulen berubah struktur hablur apabila dipanaskan: <b>ferit</b> BCC (α) sehingga ${F.a3Fe} °C, <b>austenit</b> FCC (γ) sehingga ${F.d} °C, δ-ferit BCC lagi sehingga takat leburnya, ${F.tmFe} °C. Karbon muat dalam ruang antara atom besi (secara interstisial), jauh lebih baik dalam austenit FCC (sehingga ${F.gMax} wt% C, pada ${F.tEt} °C) daripada dalam ferit BCC (paling banyak ${F.aMax} wt%, pada ${F.tEd} °C).</p>
      <p>Karbon yang melebihi apa yang boleh dilarutkan besi membentuk <b>sementit</b>, besi karbida Fe<sub>3</sub>C, ${F.cFe3C} wt% C: sangat keras dan rapuh. Gambar rajah dilukis daripada besi tulen kepada Fe<sub>3</sub>C, dan mempunyai dua titik tak berubah:</p>
      <ul><li><b>eutektik</b> pada ${F.cEt} wt% C dan ${F.tEt} °C: L → γ + Fe<sub>3</sub>C;</li>
        <li><b>eutektoid</b> (merah) pada ${F.cEd} wt% C dan ${F.tEd} °C: γ → α + Fe<sub>3</sub>C. Di sini sebuah <i>pepejal</i> bertukar menjadi dua pepejal lain.</li></ul>
      <p>Aloi besi dengan sehingga ${F.gMax} wt% C ialah <b>keluli</b> (kebanyakannya kurang daripada 1 wt%); daripada ${F.gMax} hingga ${F.cFe3C} wt% C ia ialah <b>besi tuang</b>.</p>
`,
    cam: { target: [ST.fec - 2.7, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'eutectoid', look: {}, scene: 'fec',
    fig: "Gambar rajah fasa besi–besi karbida",
  },
  {
    kicker: '5.7', title: "Perlit", sub: "tindak balas eutektoid dalam keluli",
    body: `
      <p class="lede">Sejukkan keluli tepat ${F.cEd} wt% C melalui ${F.tEd} °C dan austenitnya bertukar menjadi dua fasa serentak, dalam bentuk plat.</p>
      <p>Austenit dengan ${F.cEd} wt% C menjadi ferit yang hampir tiada karbon (${F.aMax} wt%) dan sementit dengan ${F.cFe3C} wt%. Karbon mesti menyusun dirinya, dan ia melakukannya melalui lompatan pendek pada muka pertumbuhan: plat ferit (kertas) dan sementit (merah) berselang-seli membesar bersama ke dalam austenit. Struktur berlapis itu ialah <b>perlit</b>; di bawah mikroskop ia berkilau seperti ibu mutiara.</p>
      <p>Petua tuas merentasi eutektoid memberikan komposisinya:</p>
      <div class="eq">${tex(String.raw`W_{\text{Fe}_3\text{C}} = \frac{${F.cEd} - ${F.aMax}}{${F.cFe3C} - ${F.aMax}} = ${f(M.PEARL_C)},\qquad W_\alpha = ${f(1 - M.PEARL_C)}`)}</div>
      <p>Kira-kira ${pc(1 - M.PEARL_C)} ferit, jadi plat ferit kira-kira lapan kali lebih tebal daripada plat sementit. Perlit menggabungkan ferit mulur dengan sementit keras: lebih kuat daripada ferit, lebih mulur daripada sementit. Jika disejukkan perlahan-lahan ia membentuk plat tebal (perlit kasar); lebih cepat, plat nipis (perlit halus), yang lebih kuat dan lebih keras.</p>
`,
    cam: { target: [ST.pearlite, 0, 0], az: 30, el: 10, dist: 22 }, lit: 'cementite', look: {}, scene: 'pearlite',
    fig: "Perlit membesar ke dalam austenit",
  },
  {
    kicker: '5.8', title: "Keluli hipoeutektoid dan hipereutektoid", sub: "ferit atau sementit proeutektoid, kemudian perlit",
    body: `
      <p class="lede">Kebanyakan keluli mempunyai kurang karbon daripada eutektoid. Ia membentuk sedikit ferit dahulu, kemudian perlit.</p>
      <p>Ikuti keluli ${M.FEC_C0} wt% C dalam rajah. Semuanya austenit di atas kira-kira ${f(M.a3At(M.FEC_C0), 0)} °C, ia melintasi ke α + γ: butir ferit terbentuk pada sempadan butir austenit (merah), dan austenit yang tinggal menjadi lebih kaya dengan karbon. Sedikit di atas ${F.tEd} °C austenit itu mempunyai ${F.cEd} wt% C, dan pada ${F.tEd} °C ia menjadi perlit. Ferit yang terbentuk dahulu ialah <b>ferit proeutektoid</b>.</p>
      <p>Jumlahnya, daripada petua tuas sedikit di bawah ${F.tEd} °C:</p>
      <div class="eq">${tex(String.raw`W_{\alpha'} = \frac{${F.cEd} - ${M.FEC_C0}}{${F.cEd} - ${F.aMax}} = ${f(M.PRO_A)},\qquad W_p = \frac{${M.FEC_C0} - ${F.aMax}}{${F.cEd} - ${F.aMax}} = ${f(M.PEARL)}`)}</div>
      <p>Mengira semua ferit (dalam perlit juga) berbanding semua sementit, garis ikat daripada ${F.aMax} hingga ${F.cFe3C} wt% C memberikan ${pc(M.TOT_A)} ferit dan ${pc(M.TOT_C)} sementit.</p>
      <p>Keluli <b>hipereutektoid</b>, dengan lebih daripada ${F.cEd} wt% C, membentuk <b>sementit proeutektoid</b> sepanjang sempadan butir austenit dahulu. Pada ${M.FEC_C1} wt% C itu ialah (${M.FEC_C1} − ${F.cEd})/(${F.cFe3C} − ${F.cEd}) = ${f(M.PRO_C, 3)} daripada keluli, dan selebihnya menjadi perlit. Lebih banyak karbon bermakna lebih banyak sementit: lebih keras dan lebih kuat, kurang mulur.</p>
`,
    cam: { target: [ST.fec + 0.2, 0, 0], az: 0, el: 4, dist: 46 }, lit: 'fecmicro', look: {}, scene: 'fec',
    fig: "Ferit proeutektoid dan perlit",
  },
  {
    kicker: '5.9', title: "Rawatan haba keluli", sub: "masa, suhu dan martensit",
    body: `
      <p class="lede">Gambar rajah fasa menyatakan apa yang terbentuk jika diberi masa. Rawatan haba ialah tentang tidak memberinya masa.</p>
      <p><b>Gambar rajah transformasi isoterma</b> (TTT, bagi masa–suhu–transformasi) dibuat dengan melindapkejut sampel kecil austenit kepada suatu suhu, menahannya di situ, dan mengira masa transformasi. Pada skala masa log, lengkung mula (merah) dan tamat berbentuk C. Sedikit di bawah ${M.TTT.tE} °C transformasi perlahan, kerana daya penggerak untuk berubah kecil; pada suhu rendah ia perlahan kerana karbon meresap perlahan. Ia paling cepat pada <b>hidung</b> di antaranya. (Lengkung di sini hipotesis, berbentuk seperti keluli eutektoid.)</p>
      <ul><li>Ditahan di atas hidung (laluan merah, ${M.HOLD.t} °C), austenit menjadi <b>perlit kasar</b>; ditahan sedikit di atas hidung, <b>perlit halus</b>.</li>
        <li>Ditahan di bawah hidung ia menjadi <b>bainit</b>: jarum halus ferit dengan zarah sementit.</li>
        <li><b>Dilindapkejut</b> melepasi hidung (biru) ke bawah <i>M</i><sub>s</sub>, tiada masa untuk meresap. Austenit FCC mencerih menjadi <b>martensit</b>, besi tetragon berpusat jasad dengan semua karbon terperangkap di dalamnya. Perubahan ini tidak memerlukan resapan dan berlaku hampir serta-merta.</li></ul>
      <p>Martensit ialah mikrostruktur keluli yang paling keras dan paling kuat, dan yang paling rapuh. Jadi ia <b>ditemper</b>: dipanaskan semula antara 250 dengan 650 °C, tempat zarah sementit halus termendak. <b>Martensit tertemper</b> mengorbankan sedikit kekuatan untuk kemuluran dan keliatan yang jauh lebih banyak, dan itulah cara kebanyakan komponen keluli berkekuatan tinggi digunakan.</p>
`,
    cam: { target: [ST.ttt + 0.6, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'start', look: {}, scene: 'ttt',
    fig: "Gambar rajah transformasi isoterma",
  },
];

export const PLATES = {
  limit: { text: "Had keterlarutan sukrosa dalam air: jumlah maksimum yang larut pada setiap suhu.", facts: () => M.SUGAR.filter((_, i) => i % 2 === 0 || i === 5).map(([t, g]) => [`${t} °C`, `${f(M.wtPct(g), 1)} wt%`]) },
  onephase: { text: "Di bawah had: satu fasa, sirap. Semua gula terlarut.", facts: () => [] },
  twophase: { text: "Di atas had: dua fasa, sirap tepu dan gula pepejal.", facts: () => [] },
  mixture: { text: "Campuran 72 wt% gula, menyejuk. Ia sirap jernih ketika panas dan menjatuhkan gula pepejal sebaik melepasi had.", facts: s => { const t = M.sweep(M.U(s, 'sugar'), 80, 20); return [['T', `${f(t, 0)} °C`], ["had di situ", `${f(M.sugarLimit(t), 1)} wt%`]]; } },
  lines: { text: "Liquidus (atas) dan solidus (bawah) kuprum–nikel, dilukis melalui garis ikat buku teks pada 1250 °C.", facts: () => [["Cu melebur", `${C.tmCu} °C`], ["Ni melebur", `${C.tmNi} °C`]] },
  alphaL: { text: "Kawasan dua fasa α + L: aloi di sini sebahagian pepejal, sebahagian cecair.", facts: () => [['at ' + C.c0 + " wt% Ni", `${f(M.CUNI_TS, 0)}–${f(M.CUNI_TL, 0)} °C`]] },
  alloy: { text: `Aloi kuprum dengan ${C.c0} wt% nikel, menyejuk perlahan-lahan daripada leburan.`, facts: s => { const t = M.cuniT(M.U(s, 'cuni')), st = M.cuniState(t); return [['T', `${f(t, 0)} °C`], ['phases', st.phase], ['solid', pc(st.wA)]]; } },
  tie: { text: "Garis ikat merentasi α + L pada suhu aloi. Hujungnya memberikan komposisi fasa; petua tuas memberikan jumlahnya.", facts: s => { const st = M.cuniState(M.cuniT(M.U(s, 'cuni'))); return st.phase === 'α + L' ? [['C_L', `${f(st.cL, 1)} wt% Ni`], ['C_α', `${f(st.cA, 1)} wt% Ni`], ['W_α', f(st.wA)]] : [['phases', st.phase]]; } },
  micro: { text: "Aloi di bawah mikroskop: butir α pepejal (merah) membesar dalam cecair sehingga habis.", facts: s => { const st = M.cuniState(M.cuniT(M.U(s, 'cuni'))); return [['solid', pc(st.wA)]]; } },
  pbsnlines: { text: "Gambar rajah plumbum–timah: garis liquidus jatuh ke eutektik, garis solidus, dan garis solvus yang menghadkan berapa banyak α dan β boleh larut.", facts: () => [["Pb melebur", `${P.tmPb} °C`], ["Sn melebur", `${P.tmSn} °C`], ["α maks", `${P.aMax} wt% Sn`], ["β min", `${P.bMax} wt% Sn`]] },
  eutectic: { text: "Titik eutektik: takat lebur terendah bagi mana-mana aloi plumbum–timah. Isoterma yang melaluinya berjalan daripada had keterlarutan α kepada had keterlarutan β.", facts: () => [['composition', `${P.cE} wt% Sn`], ['T_E', `${P.tE} °C`]] },
  alloy40: { text: `Aloi ${X.c0} wt% Sn dalam 5.4 dan 5.5, menyejuk daripada leburan.`, facts: s => { const t = M.pbsnT(M.U(s, 'pbsn')); return [['T', `${f(t, 0)} °C`], ['stage', M.pbsnState(t).stage]]; } },
  pbsnmicro: { text: "Di bawah mikroskop: butir α primer (merah), dan selepas 183 °C eutektik di sekelilingnya, lapisan halus α dan β (gelap).", facts: () => [['W_α′', f(M.PBSN_PRIMARY)], ['W_eutectic', f(M.PBSN_EUT)]] },
  feclines: { text: "Gambar rajah besi–besi karbida, dilukis sebagai garis lurus antara titik utamanya; sudut kecil δ-ferit di kiri atas ditinggalkan.", facts: () => [["α maks C", `${F.aMax} wt%`], ["γ maks C", `${F.gMax} wt%`], ['Fe₃C', `${F.cFe3C} wt% C`]] },
  eutectoid: { text: "Eutektoid: austenit berkomposisi ini bertukar menjadi ferit dan sementit pada satu suhu.", facts: () => [['composition', `${F.cEd} wt% C`], ['T', `${F.tEd} °C`]] },
  austenite: { text: "Medan austenit (γ): besi FCC dengan karbon terlarut. Keluli dipanaskan ke dalamnya sebelum rawatan haba.", facts: () => [["α ↔ γ, Fe tulen", `${F.a3Fe} °C`], ["γ maks C", `${F.gMax} wt% pada ${F.tEt} °C`]] },
  steel: { text: `Keluli ${M.FEC_C0} wt% C menyejuk perlahan-lahan daripada austenit.`, facts: s => { const t = M.fecT(M.U(s, 'fec')); return [['T', `${f(t, 0)} °C`], ['stage', M.fecState(t).stage]]; } },
  fecmicro: { text: "Di bawah mikroskop: ferit proeutektoid (merah) terbentuk dahulu, kemudian austenit yang tinggal bertukar menjadi perlit (lapisan gelap).", facts: () => [["ferit dahulu", f(M.PRO_A)], ['pearlite', f(M.PEARL)]] },
  gamma: { text: "Austenit berkomposisi eutektoid, sedikit di bawah 727 °C, apabila ia tidak lagi stabil.", facts: () => [['C', `${F.cEd} wt%`]] },
  ferrite: { text: "Plat ferit: besi BCC yang hampir tidak mengandungi karbon.", facts: () => [["dalam perlit", pc(1 - M.PEARL_C)]] },
  cementite: { text: "Plat sementit, Fe₃C: keras dan rapuh, membawa hampir semua karbon.", facts: () => [["dalam perlit", pc(M.PEARL_C)], ['C', `${F.cFe3C} wt%`]] },
  carbon: { text: "Atom karbon melompat sedikit pada muka pertumbuhan, keluar daripada ferit baharu dan masuk ke dalam sementit baharu.", facts: () => [] },
  start: { text: "Lengkung mula: bila transformasi bermula, pada setiap suhu penahanan. Hipotesis.", facts: () => [['nose', `${M.TTT.nose} °C, kira-kira ${f(10 ** M.tttStart(M.TTT.nose), 0)} s`]] },
  finish: { text: "Lengkung tamat: masa transformasi selesai.", facts: () => [] },
  ms: { text: "Suhu mula martensit (garis penuh) dan suhu apabila ia 90% selesai (samar). Nilai hipotesis.", facts: () => [['M_s', `${M.TTT.ms} °C`], ['M_90', `${M.TTT.mf} °C`]] },
  te: { text: "Suhu eutektoid: di atasnya, austenit stabil dan tiada apa-apa yang berubah.", facts: () => [['T', `${M.TTT.tE} °C`]] },
  quench: { text: "Pelindapkejutan: disejukkan cukup cepat untuk mengelak hidung, kemudian di bawah M_s. Hasilnya martensit.", facts: () => [] },
  hold: { text: "Disejukkan ke 650 °C dan ditahan: keluli melintasi lengkung mula kemudian lengkung tamat, dan menjadi perlit kasar.", facts: () => [["bermula selepas", `${f(10 ** M.tttStart(M.HOLD.t), 0)} s`], ["selesai selepas", `${f(10 ** M.tttFinish(M.HOLD.t), 0)} s`]] },
};
