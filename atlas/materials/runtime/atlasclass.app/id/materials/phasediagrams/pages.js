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
    kicker: "Bab 5", title: "Diagram fase", sub: "aturan tuas, eutektik, dan baja",
    body: `
      <p class="lede">Lelehkan tembaga dan nikel bersama-sama lalu dinginkan. Untuk sementara, wadah berisi padatan dan cairan sekaligus, dan keduanya tidak memiliki komposisi yang sama. Diagram fase menunjukkan dengan tepat apa yang ada di sana.</p>
      <p>Gambar mendinginkan paduan tembaga–nikel. Titiknya (merah) turun melewati diagram; saat melintas ke daerah tengah, butir padat muncul di dalam cairan (cakram di kanan, pandangan lewat mikroskop) dan tumbuh sampai cairannya habis.</p>
      <p><b>Diagram fase</b> memetakan fase mana yang stabil pada tiap suhu dan komposisi. Darinya kamu dapat membaca fase apa yang ada, tersusun dari apa masing-masing fase, dan berapa banyak tiap fase. Ketiga jawaban itu menentukan mikrostruktur, dan mikrostruktur menentukan sifat. Bab ini membaca tiga diagram: paduan yang bercampur sempurna (tembaga–nikel), paduan dengan eutektik (timbal–timah, solder), dan yang terpenting dari semuanya, besi–karbon, diagram baja.</p>`,
    cam: { target: [ST.cuni + 0.4, 0, 0], az: 0, el: 4, dist: 45 }, lit: 'micro', look: {}, scene: 'cuni',
    fig: "Paduan mendingin melewati diagram fase",
  },
  {
    kicker: '5.1', title: "Fase dan kelarutan", sub: "berapa banyak yang dapat larut, dan apa itu fase",
    body: `
      <p class="lede">Aduk gula ke dalam air dan mula-mula semuanya larut. Lewat suatu titik, kelebihan gula mengendap di dasar. Titik itu adalah <b>batas kelarutan</b>.</p>
      <p><b>Komponen</b> adalah zat murni penyusun paduan (tembaga dan nikel; gula dan air). <b>Fase</b> adalah bagian seragam dari sistem, dengan struktur dan komposisi yang sama di seluruh bagiannya, dipisahkan dari fase lain oleh sebuah batas. Sirup adalah satu fase; sirup dengan gula padat di dasar adalah dua fase.</p>
      <p>Batas kelarutan bergantung pada suhu. Sukrosa dalam air larut sampai ${f(M.SUGAR20, 1)} wt% pada 20 °C dan ${f(M.wtPct(M.SUGAR.at(-1)[1]), 1)} wt% pada 100 °C (garis merah). Gambar mendinginkan campuran 72 wt%: di atas garis ia seluruhnya sirup, dan begitu mendingin di bawah sekitar ${f(M.SUGAR_72, 0)} °C, gula padat keluar.</p>
      <p>Sebuah sistem berada dalam <b>kesetimbangan</b> ketika energi bebasnya serendah mungkin dan tidak ada yang berubah seiring waktu. Diagram fase menunjukkan kesetimbangan; pemrosesan nyata sering berlangsung terlalu cepat untuk mencapainya, hal yang muncul lagi pada baja di 5.9.</p>`,
    cam: { target: [ST.sugar - 2.6, 0, 0], az: 0, el: 4, dist: 35 }, lit: 'limit', look: {}, scene: 'sugar',
    fig: "Batas kelarutan gula dalam air",
  },
  {
    kicker: '5.2', title: "Sistem isomorf", sub: "tembaga dan nikel bercampur dalam perbandingan apa pun",
    body: `
      <p class="lede">Tembaga dan nikel saling melarut sepenuhnya, sebagai cairan maupun padatan. Keduanya FCC, atomnya hampir sama besar, dan keelektronegatifan serta valensinya berdekatan (aturan Hume-Rothery pada Bab 2). Diagram seperti milik mereka, dengan satu fase padat di seluruh rentang, disebut <b>isomorf</b>.</p>
      <p>Suhu berada pada sumbu tegak, komposisi pada sumbu bawah, dari tembaga murni (meleleh pada ${C.tmCu} °C) sampai nikel murni (${C.tmNi} °C). Dua garis membaginya:</p>
      <ul><li>di atas <b>liquidus</b>, paduan seluruhnya cair, L;</li>
        <li>di bawah <b>solidus</b>, paduan seluruhnya padat α, larutan padat substitusional;</li>
        <li>di antara keduanya (merah), padatan dan cairan berdampingan: α + L.</li></ul>
      <p>Logam murni meleleh pada satu suhu; paduan meleleh dalam satu rentang. Paduan ${C.c0} wt% Ni pada gambar mulai membeku pada sekitar ${f(M.CUNI_TL, 0)} °C, tempat ia bertemu liquidus, dan sepenuhnya padat pada sekitar ${f(M.CUNI_TS, 0)} °C, di solidus.</p>
      <p>Jika didinginkan perlahan, tiap butir meratakan komposisinya melalui difusi saat tumbuh. Jika didinginkan cepat, bagian tengah butir tetap lebih kaya nikel daripada tepinya: struktur <b>berinti</b> (cored), yang dapat meleleh lebih awal di batas butir saat dipanaskan kembali.</p>`,
    cam: { target: [ST.cuni + 0.4, 0, 0], az: 0, el: 4, dist: 45 }, lit: 'lines', look: {}, scene: 'cuni',
    fig: "Diagram fase tembaga–nikel",
  },
  {
    kicker: '5.3', title: "Aturan tuas", sub: "tersusun dari apa tiap fase, dan berapa banyak masing-masing",
    body: `
      <p class="lede">Pada daerah satu fase, jawabannya sederhana: fase itu memiliki komposisi paduan. Pada daerah dua fase, gambarlah <b>garis ikat</b>.</p>
      <p>Garis ikat adalah garis mendatar pada suhu yang ditinjau, melintasi daerah dua fase. Di tempat ia bertemu batas di kedua sisi, bacalah komposisi kedua fase (biru). Untuk paduan ${C.c0} wt% Ni pada ${C.tie} °C, cairan mengandung <i>C</i><sub>L</sub> = ${C.cL} wt% Ni dan padatan <i>C</i><sub>α</sub> = ${C.cA} wt% Ni.</p>
      <p>Jumlahnya berasal dari <b>aturan tuas</b>. Anggap garis ikat sebagai tuas yang seimbang pada komposisi paduan <i>C</i><sub>0</sub>: fraksi tiap fase adalah panjang tuas di sisi <i>seberang</i>, dibagi panjang seluruhnya.</p>
      <div class="eq">${tex(String.raw`W_L = \frac{C_\alpha - C_0}{C_\alpha - C_L} = \frac{${C.cA} - ${C.c0}}{${C.cA} - ${C.cL}} = ${f(M.CUNI_W.a)},\qquad W_\alpha = \frac{C_0 - C_L}{C_\alpha - C_L} = ${f(M.CUNI_W.b)}`)}</div>
      <p>Jadi pada ${C.tie} °C paduan itu ${pc(M.CUNI_W.a)} cair dan ${pc(M.CUNI_W.b)} padat, menurut massa. Aturan ini berasal dari kekekalan tiap unsur: nikel dalam kedua fase harus berjumlah sama dengan nikel dalam paduan.</p>`,
    cam: { target: [ST.cuni - 2.6, 0, 0], az: 0, el: 4, dist: 26 }, lit: 'tie', look: {}, scene: 'cuni',
    fig: "Garis ikat pada 1250 °C",
  },
  {
    kicker: '5.4', title: "Sistem eutektik biner", sub: "timbal dan timah, dan solder",
    body: `
      <p class="lede">Timbal dan timah tidak bercampur sempurna sebagai padatan. Timbal melarutkan sedikit timah (fase α), timah melarutkan sedikit timbal (β), dan di antara keduanya padatan berupa campuran keduanya.</p>
      <p>Diagram timbal–timah memiliki tiga daerah satu fase (L, α, β) dan tiga daerah dua fase (α + L, β + L, α + β). Garis <b>solvus</b> membatasi seberapa banyak yang dapat dilarutkan tiap padatan: α menampung paling banyak ${P.aMax} wt% Sn, pada ${P.tE} °C, dan lebih sedikit saat mendingin.</p>
      <p>Garis liquidus turun dari kedua titik leleh (timbal ${P.tmPb} °C, timah ${P.tmSn} °C) dan bertemu di <b>titik eutektik</b> (merah), ${P.cE} wt% Sn dan ${P.tE} °C. Cairan dengan komposisi itu membeku pada satu suhu, lebih rendah daripada kedua logamnya, menjadi kedua padatan sekaligus:</p>
      <div class="eq">${tex(String.raw`L\,(${P.cE}\ \text{wt\% Sn}) \;\xrightarrow{\text{cooling}}\; \alpha\,(${P.aMax}\ \text{wt\% Sn}) + \beta\,(${P.bMax}\ \text{wt\% Sn})`)}</div>
      <p>Titik leleh yang rendah dan tajam itulah alasan solder timbal–timah dibuat mendekati komposisi eutektik.</p>
      <p><b>Contoh.</b> Paduan ${X.c0} wt% Sn pada ${X.t} °C berada di α + β. Garis ikat memberikan <i>C</i><sub>α</sub> = ${X.cA} dan <i>C</i><sub>β</sub> = ${X.cB} wt% Sn, sehingga</p>
      <div class="eq">${tex(String.raw`W_\alpha = \frac{${X.cB} - ${X.c0}}{${X.cB} - ${X.cA}} = ${f(M.PBSN_W.a)},\qquad W_\beta = \frac{${X.c0} - ${X.cA}}{${X.cB} - ${X.cA}} = ${f(M.PBSN_W.b)}`)}</div>`,
    cam: { target: [ST.pbsn - 2.6, 0, 0], az: 0, el: 4, dist: 26 }, lit: 'eutectic', look: {}, scene: 'pbsn',
    fig: "Diagram fase timbal–timah",
  },
  {
    kicker: '5.5', title: "Mikrostruktur eutektik", sub: "lapisan, dan butir primer",
    body: `
      <p class="lede">Pada eutektik, cairan menjadi dua padatan dengan komposisi yang sangat berbeda sekaligus. Atom timbal dan timah hanya perlu bergerak sedikit, sehingga kedua padatan tumbuh berdampingan sebagai lapisan tipis yang berselang-seling: <b>struktur eutektik</b>.</p>
      <p>Paduan dengan timah lebih sedikit daripada eutektik (<b>hipoeutektik</b>) mendingin dengan cara berbeda. Ikuti paduan ${X.c0} wt% Sn pada gambar:</p>
      <ul><li>di atas sekitar ${f(M.liqA(X.c0), 0)} °C seluruhnya cair;</li>
        <li>saat melewati liquidus, butir α mulai terbentuk (merah). Seiring tumbuh, cairan di sekitarnya semakin kaya timah, bergeser turun sepanjang liquidus menuju eutektik;</li>
        <li>tepat di atas ${P.tE} °C cairan yang tersisa memiliki komposisi eutektik, dan pada ${P.tE} °C seluruhnya membeku menjadi lapisan α dan β.</li></ul>
      <p>Hasilnya adalah <b>α primer</b> (disebut juga α proeutektik) yang dikelilingi eutektik. Aturan tuas tepat di atas suhu eutektik memberikan jumlahnya, dengan ${P.aMax} dan ${P.cE} wt% Sn sebagai ujung-ujungnya:</p>
      <div class="eq">${tex(String.raw`W_{\alpha'} = \frac{${P.cE} - ${X.c0}}{${P.cE} - ${P.aMax}} = ${f(M.PBSN_PRIMARY)},\qquad W_e = \frac{${X.c0} - ${P.aMax}}{${P.cE} - ${P.aMax}} = ${f(M.PBSN_EUT)}`)}</div>
      <p>Paduan yang lebih kaya timah daripada eutektik (<b>hipereutektik</b>) berperilaku sama dengan β primer.</p>`,
    cam: { target: [ST.pbsn + 3.5, 0, 0], az: 0, el: 4, dist: 26 }, lit: 'pbsnmicro', look: {}, scene: 'pbsn',
    fig: "α primer dalam eutektik",
  },
  {
    kicker: '5.6', title: "Sistem besi–karbon", sub: "ferit, austenit, dan sementit",
    body: `
      <p class="lede">Baja dan besi tuang adalah besi dengan karbon. Diagram fasenya adalah yang terpenting dalam teknik.</p>
      <p>Besi murni berubah struktur kristal saat dipanaskan: <b>ferit</b> BCC (α) sampai ${F.a3Fe} °C, <b>austenit</b> FCC (γ) sampai ${F.d} °C, δ-ferit BCC lagi sampai titik lelehnya, ${F.tmFe} °C. Karbon menempati celah di antara atom besi (interstisial), jauh lebih baik pada austenit FCC (sampai ${F.gMax} wt% C, pada ${F.tEt} °C) daripada pada ferit BCC (paling banyak ${F.aMax} wt%, pada ${F.tEd} °C).</p>
      <p>Karbon yang melebihi kemampuan besi melarutkannya membentuk <b>sementit</b>, besi karbida Fe<sub>3</sub>C, ${F.cFe3C} wt% C: sangat keras dan getas. Diagram digambar dari besi murni sampai Fe<sub>3</sub>C, dan memiliki dua titik invarian:</p>
      <ul><li>sebuah <b>eutektik</b> pada ${F.cEt} wt% C dan ${F.tEt} °C: L → γ + Fe<sub>3</sub>C;</li>
        <li>sebuah <b>eutektoid</b> (merah) pada ${F.cEd} wt% C dan ${F.tEd} °C: γ → α + Fe<sub>3</sub>C. Di sini sebuah <i>padatan</i> berubah menjadi dua padatan lain.</li></ul>
      <p>Paduan besi dengan karbon sampai ${F.gMax} wt% C adalah <b>baja</b> (kebanyakan kurang dari 1 wt%); dari ${F.gMax} sampai ${F.cFe3C} wt% C disebut <b>besi tuang</b>.</p>`,
    cam: { target: [ST.fec - 2.7, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'eutectoid', look: {}, scene: 'fec',
    fig: "Diagram fase besi–besi karbida",
  },
  {
    kicker: '5.7', title: "Perlit", sub: "reaksi eutektoid pada baja",
    body: `
      <p class="lede">Dinginkan baja dengan tepat ${F.cEd} wt% C melewati ${F.tEd} °C dan austenitnya berubah menjadi dua fase sekaligus, berbentuk lempeng.</p>
      <p>Austenit dengan ${F.cEd} wt% C menjadi ferit yang hampir tanpa karbon (${F.aMax} wt%) dan sementit dengan ${F.cFe3C} wt%. Karbon harus memilah dirinya, dan melakukannya dengan lompatan pendek di muka pertumbuhan: lempeng ferit (kertas) dan sementit (merah) yang berselang-seling tumbuh bersama ke dalam austenit. Struktur berlapis itu adalah <b>perlit</b>; di bawah mikroskop ia berkilau seperti mutiara.</p>
      <p>Aturan tuas melintasi eutektoid memberikan susunannya:</p>
      <div class="eq">${tex(String.raw`W_{\text{Fe}_3\text{C}} = \frac{${F.cEd} - ${F.aMax}}{${F.cFe3C} - ${F.aMax}} = ${f(M.PEARL_C)},\qquad W_\alpha = ${f(1 - M.PEARL_C)}`)}</div>
      <p>Sekitar ${pc(1 - M.PEARL_C)} ferit, sehingga lempeng ferit sekitar delapan kali lebih tebal daripada lempeng sementit. Perlit menggabungkan ferit yang liat dengan sementit yang keras: lebih kuat daripada ferit, lebih liat daripada sementit. Jika didinginkan perlahan, ia membentuk lempeng tebal (perlit kasar); jika lebih cepat, lempeng tipis (perlit halus), yang lebih kuat dan lebih keras.</p>`,
    cam: { target: [ST.pearlite, 0, 0], az: 30, el: 10, dist: 22 }, lit: 'cementite', look: {}, scene: 'pearlite',
    fig: "Perlit tumbuh ke dalam austenit",
  },
  {
    kicker: '5.8', title: "Baja hipoeutektoid dan hipereutektoid", sub: "ferit atau sementit proeutektoid, lalu perlit",
    body: `
      <p class="lede">Kebanyakan baja memiliki karbon lebih sedikit daripada eutektoid. Mereka membentuk sebagian ferit dahulu, lalu perlit.</p>
      <p>Ikuti baja ${M.FEC_C0} wt% C pada gambar. Seluruhnya austenit di atas sekitar ${f(M.a3At(M.FEC_C0), 0)} °C, lalu ia melintas ke α + γ: butir ferit terbentuk di batas butir austenit (merah), dan austenit yang tersisa menjadi lebih kaya karbon. Tepat di atas ${F.tEd} °C austenit itu mengandung ${F.cEd} wt% C, dan pada ${F.tEd} °C ia menjadi perlit. Ferit yang terbentuk pertama adalah <b>ferit proeutektoid</b>.</p>
      <p>Jumlahnya, dari aturan tuas tepat di bawah ${F.tEd} °C:</p>
      <div class="eq">${tex(String.raw`W_{\alpha'} = \frac{${F.cEd} - ${M.FEC_C0}}{${F.cEd} - ${F.aMax}} = ${f(M.PRO_A)},\qquad W_p = \frac{${M.FEC_C0} - ${F.aMax}}{${F.cEd} - ${F.aMax}} = ${f(M.PEARL)}`)}</div>
      <p>Menghitung seluruh ferit (termasuk dalam perlit) terhadap seluruh sementit, garis ikat dari ${F.aMax} sampai ${F.cFe3C} wt% C memberikan ${pc(M.TOT_A)} ferit dan ${pc(M.TOT_C)} sementit.</p>
      <p>Baja <b>hipereutektoid</b>, dengan lebih dari ${F.cEd} wt% C, terlebih dahulu membentuk <b>sementit proeutektoid</b> di sepanjang batas butir austenit. Pada ${M.FEC_C1} wt% C jumlahnya (${M.FEC_C1} − ${F.cEd})/(${F.cFe3C} − ${F.cEd}) = ${f(M.PRO_C, 3)} dari baja, dan sisanya menjadi perlit. Karbon lebih banyak berarti sementit lebih banyak: lebih keras dan lebih kuat, kurang liat.</p>`,
    cam: { target: [ST.fec + 0.2, 0, 0], az: 0, el: 4, dist: 46 }, lit: 'fecmicro', look: {}, scene: 'fec',
    fig: "Ferit proeutektoid dan perlit",
  },
  {
    kicker: '5.9', title: "Perlakuan panas baja", sub: "waktu, suhu, dan martensit",
    body: `
      <p class="lede">Diagram fase menunjukkan apa yang terbentuk jika diberi waktu. Perlakuan panas adalah tentang tidak memberinya waktu.</p>
      <p><b>Diagram transformasi isotermal</b> (TTT, singkatan time–temperature–transformation) dibuat dengan mendinginkan cepat sampel kecil austenit ke suatu suhu, menahannya di sana, dan mengukur waktu transformasinya. Pada skala waktu logaritmik, kurva awal (merah) dan akhir berbentuk huruf C. Tepat di bawah ${M.TTT.tE} °C transformasi lambat, karena dorongan untuk bertransformasi kecil; pada suhu rendah ia lambat karena karbon berdifusi lambat. Paling cepat terjadi di <b>hidung</b> kurva di antaranya. (Kurva di sini hipotetis, berbentuk seperti baja eutektoid.)</p>
      <ul><li>Ditahan di atas hidung kurva (jalur merah, ${M.HOLD.t} °C), austenit menjadi <b>perlit kasar</b>; ditahan tepat di atas hidung, <b>perlit halus</b>.</li>
        <li>Ditahan di bawah hidung kurva, ia menjadi <b>bainit</b>: jarum halus ferit dengan partikel sementit.</li>
        <li><b>Didinginkan cepat</b> melewati hidung kurva (biru) sampai di bawah <i>M</i><sub>s</sub>, tidak ada waktu untuk berdifusi. Austenit FCC bergeser menjadi <b>martensit</b>, besi tetragonal berpusat badan dengan seluruh karbon terperangkap di dalamnya. Perubahan ini tidak memerlukan difusi dan terjadi hampir seketika.</li></ul>
      <p>Martensit adalah mikrostruktur baja yang paling keras dan paling kuat, sekaligus paling getas. Maka ia <b>ditemper</b>: dipanaskan kembali sampai antara 250 dan 650 °C, tempat partikel sementit halus mengendap. <b>Martensit temper</b> mengorbankan sedikit kekuatan demi keuletan dan ketangguhan yang jauh lebih besar, dan begitulah kebanyakan komponen baja berkekuatan tinggi digunakan.</p>`,
    cam: { target: [ST.ttt + 0.6, 0, 0], az: 0, el: 4, dist: 28 }, lit: 'start', look: {}, scene: 'ttt',
    fig: "Diagram transformasi isotermal",
  },
];

export const PLATES = {
  limit: { text: "Batas kelarutan sukrosa dalam air: jumlah terbanyak yang larut pada tiap suhu.", facts: () => M.SUGAR.filter((_, i) => i % 2 === 0 || i === 5).map(([t, g]) => [`${t} °C`, `${f(M.wtPct(g), 1)} wt%`]) },
  onephase: { text: "Di bawah batas: satu fase, sirup. Semua gula terlarut.", facts: () => [] },
  twophase: { text: "Di atas batas: dua fase, sirup jenuh dan gula padat.", facts: () => [] },
  mixture: { text: "Campuran 72 wt% gula, mendingin. Ia berupa sirup bening saat panas dan menjatuhkan gula padat setelah melewati batas.", facts: s => { const t = M.sweep(M.U(s, 'sugar'), 80, 20); return [['T', `${f(t, 0)} °C`], ["batas di sana", `${f(M.sugarLimit(t), 1)} wt%`]]; } },
  lines: { text: "Liquidus (atas) dan solidus (bawah) tembaga–nikel, digambar melalui garis ikat buku pelajaran pada 1250 °C.", facts: () => [["Cu meleleh", `${C.tmCu} °C`], ["Ni meleleh", `${C.tmNi} °C`]] },
  alphaL: { text: "Daerah dua fase α + L: paduan di sini sebagian padat, sebagian cair.", facts: () => [['at ' + C.c0 + " wt% Ni", `${f(M.CUNI_TS, 0)}–${f(M.CUNI_TL, 0)} °C`]] },
  alloy: { text: `Paduan tembaga dengan ${C.c0} wt% nikel, mendingin perlahan dari lelehan.`, facts: s => { const t = M.cuniT(M.U(s, 'cuni')), st = M.cuniState(t); return [['T', `${f(t, 0)} °C`], ['phases', st.phase], ['solid', pc(st.wA)]]; } },
  tie: { text: "Garis ikat melintasi α + L pada suhu paduan. Ujung-ujungnya memberikan komposisi fase; aturan tuas memberikan jumlahnya.", facts: s => { const st = M.cuniState(M.cuniT(M.U(s, 'cuni'))); return st.phase === 'α + L' ? [['C_L', `${f(st.cL, 1)} wt% Ni`], ['C_α', `${f(st.cA, 1)} wt% Ni`], ['W_α', f(st.wA)]] : [['phases', st.phase]]; } },
  micro: { text: "Paduan di bawah mikroskop: butir α padat (merah) tumbuh di dalam cairan sampai cairan itu habis.", facts: s => { const st = M.cuniState(M.cuniT(M.U(s, 'cuni'))); return [['solid', pc(st.wA)]]; } },
  pbsnlines: { text: "Diagram timbal–timah: garis liquidus turun ke eutektik, garis solidus, dan garis solvus yang membatasi seberapa banyak α dan β dapat melarut.", facts: () => [["Pb meleleh", `${P.tmPb} °C`], ["Sn meleleh", `${P.tmSn} °C`], ["α maks", `${P.aMax} wt% Sn`], ["β min", `${P.bMax} wt% Sn`]] },
  eutectic: { text: "Titik eutektik: titik leleh terendah dari semua paduan timbal–timah. Isoterm yang melaluinya membentang dari batas kelarutan α ke batas kelarutan β.", facts: () => [['composition', `${P.cE} wt% Sn`], ['T_E', `${P.tE} °C`]] },
  alloy40: { text: `Paduan ${X.c0} wt% Sn pada 5.4 dan 5.5, mendingin dari lelehan.`, facts: s => { const t = M.pbsnT(M.U(s, 'pbsn')); return [['T', `${f(t, 0)} °C`], ['stage', M.pbsnState(t).stage]]; } },
  pbsnmicro: { text: "Di bawah mikroskop: butir α primer (merah), dan setelah 183 °C eutektik di sekelilingnya, lapisan halus α dan β (gelap).", facts: () => [['W_α′', f(M.PBSN_PRIMARY)], ['W_eutectic', f(M.PBSN_EUT)]] },
  feclines: { text: "Diagram besi–besi karbida, digambar sebagai garis lurus antara titik-titik pentingnya; sudut kecil δ-ferit di kiri atas dihilangkan.", facts: () => [["C maks α", `${F.aMax} wt%`], ["C maks γ", `${F.gMax} wt%`], ['Fe₃C', `${F.cFe3C} wt% C`]] },
  eutectoid: { text: "Eutektoid: austenit dengan komposisi ini berubah menjadi ferit dan sementit pada satu suhu.", facts: () => [['composition', `${F.cEd} wt% C`], ['T', `${F.tEd} °C`]] },
  austenite: { text: "Daerah austenit (γ): besi FCC dengan karbon terlarut. Baja dipanaskan ke daerah ini sebelum perlakuan panas.", facts: () => [["α ↔ γ, Fe murni", `${F.a3Fe} °C`], ["C maks γ", `${F.gMax} wt% pada ${F.tEt} °C`]] },
  steel: { text: `Baja ${M.FEC_C0} wt% C mendingin perlahan dari austenit.`, facts: s => { const t = M.fecT(M.U(s, 'fec')); return [['T', `${f(t, 0)} °C`], ['stage', M.fecState(t).stage]]; } },
  fecmicro: { text: "Di bawah mikroskop: ferit proeutektoid (merah) terbentuk lebih dulu, lalu austenit yang tersisa berubah menjadi perlit (lapisan gelap).", facts: () => [["ferit lebih dulu", f(M.PRO_A)], ['pearlite', f(M.PEARL)]] },
  gamma: { text: "Austenit dengan komposisi eutektoid, tepat di bawah 727 °C, saat ia tidak lagi stabil.", facts: () => [['C', `${F.cEd} wt%`]] },
  ferrite: { text: "Lempeng ferit: besi BCC yang hampir tidak mengandung karbon.", facts: () => [["dalam perlit", pc(1 - M.PEARL_C)]] },
  cementite: { text: "Lempeng sementit, Fe₃C: keras dan getas, membawa hampir seluruh karbon.", facts: () => [["dalam perlit", pc(M.PEARL_C)], ['C', `${F.cFe3C} wt%`]] },
  carbon: { text: "Atom karbon melompat sebentar di muka pertumbuhan, keluar dari ferit baru dan masuk ke sementit baru.", facts: () => [] },
  start: { text: "Kurva awal: kapan transformasi dimulai, pada tiap suhu penahanan. Hipotetis.", facts: () => [['nose', `${M.TTT.nose} °C, sekitar ${f(10 ** M.tttStart(M.TTT.nose), 0)} s`]] },
  finish: { text: "Kurva akhir: waktu saat transformasi selesai.", facts: () => [] },
  ms: { text: "Suhu awal martensit (garis penuh) dan suhu saat transformasi 90% selesai (samar). Nilai hipotetis.", facts: () => [['M_s', `${M.TTT.ms} °C`], ['M_90', `${M.TTT.mf} °C`]] },
  te: { text: "Suhu eutektoid: di atasnya, austenit stabil dan tidak ada yang bertransformasi.", facts: () => [['T', `${M.TTT.tE} °C`]] },
  quench: { text: "Pendinginan cepat: didinginkan cukup cepat untuk melewati hidung kurva, lalu di bawah M_s. Hasilnya martensit.", facts: () => [] },
  hold: { text: "Didinginkan sampai 650 °C lalu ditahan: baja melintasi kurva awal lalu kurva akhir, dan menjadi perlit kasar.", facts: () => [["mulai setelah", `${f(10 ** M.tttStart(M.HOLD.t), 0)} s`], ["selesai setelah", `${f(10 ** M.tttFinish(M.HOLD.t), 0)} s`]] },
};
