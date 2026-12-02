// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const r0 = x => f(x, 0);
const S = M.SCH, G = M.GRIF, K = M.KX, CH = M.CHARPY, FT = M.FAT;
const hp100 = M.hallPetch(M.HP_D[0]), hp10 = M.hallPetch(M.HP_D[1]);
const steelKnee = M.lifeAt(M.SN.steel.limit, 'steel');

export const PAGES = [
  {
    kicker: "Bab 4", title: "Pengukuhan dan kegagalan", sub: "gelinciran, patah, lesu dan rayapan",
    body: `
      <p class="lede">Retak yang panjangnya hanya sekitar milimeter boleh meruntuhkan plat yang dinilai mampu menanggung beban berkali ganda lebih besar. Mengapa?</p>
      <p>Garis daya melalui plat yang dibebani seperti air melalui saluran. Retak ialah celah yang tidak dapat dilintasi, jadi garis daya berasak-asak di hujungnya (merah), dan tegasan di situ meningkat jauh melebihi tegasan yang ditanggung plat secara keseluruhan. Rajah ini menarik plat yang mempunyai retak tajam.</p>
      <p>Bab ini mempunyai dua bahagian. Bahagian pertama ialah bagaimana logam berubah bentuk secara plastik melalui gelinciran, dan cara jurutera menyukarkan gelinciran: butir yang lebih kecil, pengaloian, kerja sejuk, dan bagaimana haba membatalkan kerja sejuk. Bahagian kedua ialah bagaimana bahan patah: patah dan tegasan pada retak, keliatan patah, ujian hentaman dan peralihan mulur-ke-rapuh, kelesuan di bawah beban berulang, dan rayapan pada suhu tinggi.</p>
`,
    cam: { target: [SC.crack, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'flow', look: {}, scene: 'crack',
    fig: "Garis daya di sekeliling retak",
  },
  {
    kicker: '4.1', title: "Sistem gelinciran", sub: "satah dan arah tempat kehelan bergerak",
    body: `
      <p class="lede">Logam berubah bentuk secara plastik melalui <b>gelinciran</b>: seluruh satah atom bergeser di atas satu sama lain, satu kehelan pada satu masa (Bab 2). Rajah ini menarik satu hablur tunggal dan kepingannya menggelongsor sepanjang satah condong.</p>
      <p>Gelinciran tidak berlaku pada sebarang satah. Ia lebih suka satah yang paling padat, dan di dalamnya arah yang paling padat, tempat atom mempunyai langkah terpendek. Satu satah bersama satu arah di dalamnya ialah <b>sistem gelinciran</b>.</p>
      <table class="data"><tr><th>struktur</th><th>contoh</th><th>satah</th><th>arah</th><th>sistem</th></tr>
        ${M.SLIP.map(([s, ex, p, d, n]) => `<tr><td>${s}</td><td>${ex}</td><td>${p}</td><td>${d}</td><td>${n}</td></tr>`).join('')}</table>
      <p>Logam FCC dan BCC mempunyai 12 atau lebih sistem gelinciran (BCC juga menggelincir pada satah lain), jadi butir dalam hampir sebarang orientasi mempunyai satu yang bersedia menggelincir: logam ini umumnya mulur. Logam HCP menggelincir dengan mudah hanya pada satah basal, dengan 3 sistem, dan cenderung lebih rapuh.</p>
`,
    cam: { target: [SC.slip, 0, 0], az: 18, el: 10, dist: 30 }, lit: 'slipband', look: {}, scene: 'slip',
    fig: "Hablur tunggal yang menggelincir",
  },
  {
    kicker: '4.2', title: "Tegasan ricih terlerai", sub: "hanya bahagian beban sepanjang sistem gelinciran yang menolak",
    body: `
      <p class="lede">Kehelan bergerak di bawah ricihan, tetapi ujian tegangan menarik lurus sepanjang rod. Bahagian tarikan itu yang bertindak sebagai ricihan pada sistem gelinciran ialah <b>tegasan ricih terlerai</b>:</p>
      <div class="eq">${tex(String.raw`\tau_R = \sigma\cos\varphi\cos\lambda`)}</div>
      <p>φ ialah sudut antara beban dengan normal satah gelinciran (merah), λ sudut antara beban dengan arah gelinciran (biru). Hasil darab cos φ cos λ ialah <b>faktor Schmid</b>; nilai maksimumnya ialah ${f(M.SCHMID_MAX, 1)}, pada φ = λ = 45°. Gelinciran bermula apabila τ<sub><i>R</i></sub> pada sesuatu sistem mencapai <b>tegasan ricih terlerai genting</b> τ<sub>crss</sub>, iaitu sifat logam itu.</p>
      <p><b>Contoh.</b> Satu hablur besi BCC ditarik sepanjang [010] dengan σ = ${S.sigma} MPa. Gelinciran berlaku pada satah (110) dalam arah [1̄11], dan τ<sub>crss</sub> = ${S.crss} MPa.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\cos\varphi &= \frac{(0,1,0)\cdot(1,1,0)}{1\cdot\sqrt2} = ${f(M.COS_PHI, 3)}\quad(\varphi = ${r0(M.PHI)}^\circ)\\ \cos\lambda &= \frac{(0,1,0)\cdot(-1,1,1)}{1\cdot\sqrt3} = ${f(M.COS_LAM, 3)}\quad(\lambda = ${f(M.LAM, 1)}^\circ)\\ \tau_R &= (${S.sigma})(${f(M.COS_PHI, 3)})(${f(M.COS_LAM, 3)}) = ${f(M.TAU_R, 1)}\ \text{MPa}\end{aligned}`)}</div>
      <p>Nilai itu di bawah τ<sub>crss</sub>, jadi beban ini tidak menggelincirkan hablur. Gelinciran bermula apabila σ mencapai τ<sub>crss</sub>/(cos φ cos λ) = ${f(M.SIGMA_Y, 1)} MPa, iaitu kekuatan alah hablur ini.</p>
`,
    cam: { target: [SC.slip + 0.6, 0.4, 0], az: 0, el: 6, dist: 27 }, lit: 'angles', look: { angles: 1 }, scene: 'slip',
    fig: "Sudut Schmid φ dan λ",
  },
  {
    kicker: '4.3', title: "Pengukuhan melalui saiz butir", sub: "sempadan butir menghentikan kehelan",
    body: `
      <p class="lede">Petua jurutera untuk menjadikan logam lebih kuat: menyukarkan kehelan bergerak. Cara pertama ialah butir yang lebih kecil.</p>
      <p>Kehelan yang sampai ke sempadan butir bertemu hablur yang berpusing ke arah lain: satah gelincirnya tidak bersambung merentasi sempadan. Kehelan bertimbun di sempadan, dan semakin banyak sempadan setiap isi padu, semakin tinggi tegasan yang diperlukan untuk meneruskan aliran plastik. Banyak logam mengikut <b>persamaan Hall–Petch</b>:</p>
      <div class="eq">${tex(String.raw`\sigma_y = \sigma_0 + k_y\,d^{-1/2}`)}</div>
      <p><i>d</i> ialah purata diameter butir, dan σ<sub>0</sub>, <i>k<sub>y</sub></i> ialah pemalar logam itu. Bagi loyang hipotesis dengan σ<sub>0</sub> = ${M.HP.s0} MPa dan <i>k<sub>y</sub></i> = ${M.HP.ky} MPa·m<sup>½</sup>, memperhalus butir daripada ${M.HP_D[0] * 1e6} µm kepada ${M.HP_D[1] * 1e6} µm menaikkan kekuatan alah daripada ${r0(hp100)} kepada ${r0(hp10)} MPa (titik biru).</p>
      <p>Tidak seperti kebanyakan kaedah pengukuhan lain, penghalusan butir sering memperbaik keliatan juga. Ia dilakukan dengan mengawal kelajuan pepejalan dan dengan ubah bentuk plastik diikuti rawatan haba (4.5).</p>
`,
    cam: { target: [SC.hp, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'hpline', look: {}, scene: 'hp',
    fig: "Kekuatan alah melawan saiz butir",
  },
  {
    kicker: '4.4', title: "Pengukuhan larutan pepejal dan pengerasan terikan", sub: "pengaloian, dan kerja sejuk",
    body: `
      <p class="lede">Dua lagi cara menghalang kehelan: letakkan atom asing di laluannya, atau penuhkan logam dengan begitu banyak kehelan sehingga saling menghalang.</p>
      <p><b>Pengukuhan larutan pepejal.</b> Atom terlarut yang berbeza saiz meregangkan kekisi di sekelilingnya (Bab 2). Medan terikan kehelan itu sendiri berpasangan dengan medan atom terlarut untuk merendahkan tenaga, jadi atom terlarut berkumpul pada kehelan dan menyematnya. Logam tulen hampir selalu lebih lembut daripada aloinya: menambah nikel pada kuprum menaikkan kekuatan alah dan kekuatan tegangannya.</p>
      <p><b>Pengerasan terikan</b> (kerja sejuk) ialah pengukuhan yang ditunjukkan oleh ujian tegangan: ubah bentuk plastik pada suhu jauh di bawah takat lebur. Ubah bentuk membiak kehelan, daripada kira-kira 10<sup>${Math.log10(M.RHO.annealed)}</sup> mm garis kehelan setiap mm<sup>3</sup> dalam logam tersepuh lindap kepada kira-kira 10<sup>${Math.log10(M.RHO.worked)}</sup> dalam logam yang dikerjakan dengan banyak, dan kehelan itu berbelit (merah, selepas penggelek). Berapa banyak kerja sejuk diukur melalui perubahan luas:</p>
      <div class="eq">${tex(String.raw`\%\text{CW} = \frac{A_0 - A_d}{A_0}\times100`)}</div>
      <p><b>Contoh.</b> Satu rod kuprum selebar ${M.CW.d0} mm ditarik kepada ${M.CW.dd} mm. Bagi keratan bulat, luas berkadar dengan kuasa dua diameter:</p>
      <div class="eq">${tex(String.raw`\%\text{CW} = \frac{${M.CW.d0}^2 - ${M.CW.dd}^2}{${M.CW.d0}^2}\times100 = ${f(M.CW_PCT, 1)}\%`)}</div>
      <p>Kerja sejuk membeli kekuatan dan kekerasan dengan mengorbankan kemuluran.</p>
`,
    cam: { target: [SC.cold, 0, 0], az: 18, el: 16, dist: 34 }, lit: 'disloc', look: {}, scene: 'cold',
    fig: "Penggelekan sejuk membiak kehelan",
  },
  {
    kicker: '4.5', title: "Pemulihan, penghabluran semula dan pertumbuhan butir", sub: "haba membatalkan kerja sejuk",
    body: `
      <p class="lede">Panaskan logam yang telah dikerjakan sejuk dan tenaga terikan yang tersimpan dilepaskan dalam tiga peringkat.</p>
      <p><b>Pemulihan.</b> Atom meresap lebih mudah, kehelan menyusun semula kepada susunan bertenaga lebih rendah, dan sebahagian tegasan dalaman mengendur. Butir kelihatan sama; kekonduksian elektrik dan terma pulih semula.</p>
      <p><b>Penghabluran semula.</b> Butir baharu tanpa terikan bernukleus dalam butir yang berubah bentuk (merah dalam rajah) dan membesar sehingga menggantikannya. Kekuatan dan kekerasan jatuh kembali menghampiri nilai tersepuh lindap dan kemuluran kembali. <b>Suhu penghabluran semula</b> ialah suhu apabila proses ini selesai dalam kira-kira sejam, lazimnya satu pertiga hingga separuh daripada takat lebur dalam kelvin (kira-kira 0.3 untuk logam tulen, sehingga 0.7 untuk sesetengah aloi):</p>
      <table class="data"><tr><th>logam</th><th><i>T<sub>R</sub></i> (°C)</th><th><i>T<sub>m</sub></i> (°C)</th></tr>
        ${M.TRX.map(([n, tr, tm]) => `<tr><td>${n}</td><td>${tr < 0 ? '−' + -tr : tr}</td><td>${tm}</td></tr>`).join('')}</table>
      <p>Plumbum menghablur semula di bawah suhu bilik, jadi ia langsung tidak boleh dikerjakan sejuk pada suhu bilik. Mengubah bentuk di atas <i>T<sub>R</sub></i> ialah <b>kerja panas</b>: logam kekal lembut dan mulur sepanjang masa.</p>
      <p><b>Pertumbuhan butir.</b> Apabila dipanaskan lebih lama, butir besar membesar dengan mengorbankan butir kecil, untuk mengurangkan jumlah luas sempadan butir. Butir yang lebih besar bermakna logam yang lebih lemah (4.3), jadi masa sepuh lindap dikawal.</p>
`,
    cam: { target: [SC.anneal, 0, 0], az: 0, el: 6, dist: 28 }, lit: 'newgrains', look: {}, scene: 'anneal',
    fig: "Butir baharu menggantikan butir yang dikerjakan",
  },
  {
    kicker: '4.6', title: "Rekahan", sub: "mulur dan rapuh, dan tegasan pada retak",
    body: `
      <p class="lede"><b>Patah</b> ialah pemisahan menjadi kepingan di bawah tegasan. Ia terdiri daripada dua jenis: <b>mulur</b>, dengan ubah bentuk plastik yang besar dan pertumbuhan retak yang perlahan, dan <b>rapuh</b>, dengan sedikit ubah bentuk dan retak yang merebak laju.</p>
      <p>Patah mulur memberi amaran, dan ia menyerap lebih banyak tenaga. Logam mulur menjadi lekuk, rongga kecil terbuka di dalam lekuk itu dan bercantum menjadi retak, dan cincin logam terakhir tercerih pada kira-kira 45°: patah <b>cawan-dan-kon</b>. Patah rapuh merentasi butir (transbutir, sepanjang satah belahan) atau sepanjang sempadan butir (antara butir), dengan permukaan rata.</p>
      <p>Kekuatan patah bahan rapuh yang diukur jauh di bawah apa yang dibenarkan ikatan atom, kerana setiap bahan sebenar mempunyai kecacatan kecil. Pada hujung retak berbentuk elips yang panjangnya <i>a</i> (retak permukaan, atau separuh retak dalaman) dan jejari hujung ρ<sub><i>t</i></sub>, tegasan meningkat kepada</p>
      <div class="eq">${tex(String.raw`\sigma_m = 2\sigma_0\left(\frac{a}{\rho_t}\right)^{1/2}`)}</div>
      <p>dengan σ<sub>0</sub> ialah tegasan yang dikenakan. Bagi retak permukaan hipotesis sedalam ${G.a} mm dengan jejari hujung ${G.rho * 1000} µm di bawah ${G.s0} MPa, <b>faktor penumpuan tegasan</b> ialah <i>K<sub>t</sub></i> = σ<sub><i>m</i></sub>/σ<sub>0</sub> = ${r0(M.KT)}: hujung itu merasai ${r0(M.SIGMA_TIP)} MPa. Dalam logam mulur, hujung retak mengalah dan menjadi tumpul, yang merendahkan penumpuan; dalam bahan rapuh ia tidak dapat berbuat demikian.</p>
`,
    cam: { target: [SC.crack, 0, 0], az: 0, el: 6, dist: 28 }, lit: 'tips', look: {}, scene: 'crack',
    fig: "Tegasan tertumpu pada hujung retak",
  },
  {
    kicker: '4.7', title: "Keliatan patah", sub: "sebesar mana retak yang boleh diterima bahan",
    body: `
      <p class="lede">Setiap struktur mempunyai retak. Soalannya ialah sama ada retak yang ada akan merebak. <b>Keliatan patah</b> menjawabnya.</p>
      <p>Retak merebak apabila tegasan berhampiran hujungnya melepasi aras genting, yang memberikan gabungan genting tegasan dan panjang retak:</p>
      <div class="eq">${tex(String.raw`K_c = Y\sigma_c\sqrt{\pi a}`)}</div>
      <p><i>Y</i> ialah nombor menghampiri 1 yang bergantung pada geometri retak dan komponen. Bagi plat yang cukup tebal sehingga bahan di hujung retak tidak dapat mengecut ke sisi (<b>terikan satah</b>), <i>K<sub>c</sub></i> mencapai nilai terendah, iaitu <b>keliatan patah terikan satah</b> <i>K</i><sub>Ic</sub>, sifat bahan:</p>
      <table class="data"><tr><th>bahan</th><th><i>K</i><sub>Ic</sub> (MPa√m)</th></tr>
        ${M.KIC.map(([n, k]) => `<tr><td>${n}</td><td>${k}</td></tr>`).join('')}</table>
      <p><b>Contoh.</b> Plat lebar daripada aloi aluminium hipotesis dengan <i>K</i><sub>Ic</sub> = ${K.Kic} MPa√m dan σ<sub><i>y</i></sub> = ${K.sy} MPa direka untuk menanggung ${r0(K.frac * 100)}% daripada kekuatan alahnya, ${f(K.s, 1)} MPa, dengan <i>Y</i> = ${K.Y}. Retak permukaan terpanjang yang boleh diterimanya:</p>
      <div class="eq">${tex(String.raw`a_c = \frac{1}{\pi}\left(\frac{K_{Ic}}{Y\sigma}\right)^2 = \frac{1}{\pi}\left(\frac{${K.Kic}}{${f(K.s, 1)}}\right)^2 = ${f(M.KX_A * 1000, 1)}\ \text{mm}`)}</div>
      <p>Pada graf, retak di sebelah kiri <i>a<sub>c</sub></i> selamat pada tegasan reka bentuk (biru); retak yang lebih panjang merebak. Pemeriksaan mesti menemui sebarang retak yang lebih pendek daripada itu.</p>
`,
    cam: { target: [SC.kic, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'critical', look: {}, scene: 'kic',
    fig: "Panjang retak genting",
  },
  {
    kicker: '4.8', title: "Ujian hentaman", sub: "ujian Charpy dan peralihan mulur-ke-rapuh",
    body: `
      <p class="lede">Sesetengah keluli yang melentur dalam ujian tegangan berkecai apabila dihentam pada hari yang sejuk. Ujian hentaman mengesan perkara ini.</p>
      <p>Dalam <b>ujian Charpy</b>, bandul berat dilepaskan dari ketinggian <i>h</i><sub>0</sub>, berayun ke bawah dan mematahkan bar bertakuk di dasar lengkungannya. Tenaga yang diserap bar ialah tenaga yang hilang daripada bandul: bandul hanya naik ke <i>h<sub>f</sub></i>.</p>
      <div class="eq">${tex(String.raw`E = mg(h_0 - h_f)`)}</div>
      <p>Bagi tukul hipotesis ${CH.m} kg yang dijatuhkan dari ${CH.h0} m dan naik ke ${M.CH_HF} m selepas bar patah, <i>E</i> = (${CH.m})(${CH.g})(${f(CH.h0 - M.CH_HF, 1)}) = ${r0(M.CH_E)} J.</p>
      <p>Mengulang ujian pada banyak suhu memberikan lengkung di sebelah kanan. Logam BCC, termasuk keluli berkekuatan rendah, menunjukkan <b>peralihan mulur-ke-rapuh</b>: liat di atas julat suhu, rapuh di bawahnya. Logam FCC seperti aloi aluminium dan kuprum kekal mulur dan tidak menunjukkannya. Kapal keluli kimpalan patah dua dalam air sejuk semasa Perang Dunia II kerana keluli itu berada di bawah suhu peralihannya. Struktur mesti berfungsi di atasnya.</p>
`,
    cam: { target: [SC.charpy + 1.2, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'dbtt', look: {}, scene: 'charpy',
    fig: "Bandul Charpy dan lengkung peralihan",
  },
  {
    kicker: '4.9', title: "Kelesuan", sub: "kegagalan di bawah beban berulang",
    body: `
      <p class="lede">Bengkokkan klip kertas ke depan dan belakang dan ia patah pada beban yang boleh ditanggungnya dengan mudah sekali sahaja. Itulah <b>kelesuan</b>, punca kira-kira 90% kegagalan logam, sering tanpa amaran.</p>
      <p>Tegasan yang berubah-ubah diperihalkan oleh nilai maksimum dan minimumnya, yang daripadanya diperoleh <b>tegasan min</b>, <b>julat</b>, <b>amplitud</b> dan <b>nisbah tegasan</b>:</p>
      <div class="eq">${tex(String.raw`\sigma_m = \frac{\sigma_{max} + \sigma_{min}}{2},\quad \sigma_r = \sigma_{max} - \sigma_{min},\quad \sigma_a = \frac{\sigma_r}{2},\quad R = \frac{\sigma_{min}}{\sigma_{max}}`)}</div>
      <p>Bagi kitaran hipotesis dalam rajah, σ<sub><i>max</i></sub> = ${FT.smax} MPa dan σ<sub><i>min</i></sub> = ${FT.smin < 0 ? '−' + -FT.smin : FT.smin} MPa: σ<sub><i>m</i></sub> = ${FT.sm} MPa, σ<sub><i>r</i></sub> = ${FT.sr} MPa, σ<sub><i>a</i></sub> = ${FT.sa} MPa, <i>R</i> = ${f(FT.R, 1)}.</p>
      <p>Ujian pada banyak amplitud memberikan <b>lengkung S–N</b>: amplitud tegasan melawan bilangan kitaran sehingga gagal, pada skala log. Keluli dan titanium menjadi mendatar pada <b>had kelesuan</b> (di sini ${M.SN.steel.limit} MPa, dicapai pada kira-kira ${f(steelKnee / 1e6, 1)} juta kitaran): di bawahnya ia tidak pernah gagal akibat kelesuan. Aloi aluminium dan kuprum tidak mempunyainya, jadi dinyatakan dengan <b>kekuatan kelesuan</b> pada hayat tertentu, di sini ${r0(M.AL_S)} MPa pada 10<sup>8</sup> kitaran. (Kedua-dua lengkung ini hipotesis.)</p>
      <p>Retak kelesuan bermula pada kecacatan permukaan atau penaik tegasan, merebak sedikit setiap kitaran, meninggalkan tanda pantai dan alur, kemudian bahagian yang tinggal patah dengan cepat. Permukaan licin, sudut bulat dan tegasan mampatan permukaan (tembakan peening) semuanya memanjangkan hayat kelesuan.</p>
`,
    cam: { target: [SC.fatigue - 1.2, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'snsteel', look: {}, scene: 'fatigue',
    fig: "Satu kitaran tegasan dan dua lengkung S–N",
  },
  {
    kicker: '4.10', title: "Rayapan", sub: "meregang perlahan di bawah beban tetap semasa panas",
    body: `
      <p class="lede">Bilah turbin, paip stim dan bahagian dandang menanggung beban tetap pada suhu tinggi, dan meregang perlahan-lahan. Ubah bentuk bergantung masa itu ialah <b>rayapan</b>. Bagi logam, ia penting di atas kira-kira 0.4 daripada takat lebur dalam kelvin.</p>
      <p>Tahan rod panas di bawah beban malar dan plot terikannya melawan masa: <b>lengkung rayapan</b>. Selepas regangan kenyal serta-merta datang tiga peringkat:</p>
      <p>Rayapan <b>primer</b>: kadar menurun, kerana pengerasan terikan mengatasi pemulihan. Rayapan <b>sekunder</b> (keadaan mantap): pengerasan dan pemulihan seimbang dan kadar malar; ini peringkat terpanjang dan cerunnya, <b>kadar rayapan keadaan mantap</b>, ialah nombor reka bentuk utama bagi komponen jangka hayat panjang. Rayapan <b>tertier</b>: kadar meningkat apabila lompang terbuka, sempadan butir terpisah atau rod melekuk, berakhir dengan <b>putus</b>.</p>
      <p>Bagi aloi hipotesis dalam rajah, kadar mantap ialah ${f(M.CREEP.rate * 1e4, 1)} × 10<sup>−4</sup> sejam, dan ia putus selepas kira-kira ${r0(M.CREEP_TF)} jam. Menaikkan tegasan atau suhu menaikkan kadar mantap dan memendekkan hayat putus. Aloi tahan rayapan menggunakan takat lebur tinggi, larutan pepejal, mendakan halus dan butir besar atau hablur tunggal (kurang sempadan butir untuk menggelongsor).</p>
`,
    cam: { target: [SC.creep - 0.3, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'creepcurve', look: {}, scene: 'creep',
    fig: "Ujian rayapan dan lengkungnya",
  },
];

export const PLATES = {
  plate: { text: "Plat yang ditarik dari kedua-dua hujung. Jauh daripada retak, tegasan ialah beban per luas.", facts: () => [["tegasan dikenakan", 'σ₀']] },
  crackline: { text: "Retak dalaman tajam melintang beban, panjangnya 2a. Hujungnya ialah tempat tegasan berkumpul.", facts: () => [['length', '2a'], ["jejari hujung", 'ρ_t']] },
  flow: { text: "Garis daya yang sepatutnya melalui retak terpaksa pergi mengelilinginya, berasak-asak di hujungnya.", facts: () => [["K_t (4.6)", r0(M.KT)]] },
  far: { text: "Garis daya jauh daripada retak, sama jarak: tegasan di situ hanyalah tegasan dikenakan.", facts: () => [['stress', 'σ₀']] },
  load: { text: "Beban tegangan pada plat.", facts: s => [['now', `${f(0.5 + 0.5 * M.sweep(M.U(s, 'crack'), 0, 1), 2)} × beban penuh`]] },
  tips: { text: "Hujung retak, tempat tegasan paling tinggi. Bagi retak 4.6 ia ialah 2(a/ρ_t)^½ kali tegasan dikenakan.", facts: () => [['a', `${G.a} mm`], ['ρ_t', `${G.rho * 1000} µm`], ["σ_m pada σ₀ = " + G.s0 + ' MPa', `${r0(M.SIGMA_TIP)} MPa`]] },
  crystal: { text: "Hablur tunggal ditarik sepanjang paksinya. Ia berubah bentuk apabila kepingan menggelongsor di atas satu sama lain pada satu set satah gelinciran.", facts: s => [['slip', `${f(M.slipAt(M.U(s, 'slip')), 2)} daripada penuh`]] },
  slipband: { text: "Arah gelinciran: setiap keping bergerak ke arah ini sepanjang satah gelincirnya, dalam arah padat rapat.", facts: () => [['FCC', '{111}⟨110⟩'], ['BCC', '{110}⟨111⟩'], ['HCP', '{0001}⟨112̄0⟩']] },
  tension: { text: "Beban tegangan sepanjang paksi hablur.", facts: () => [["σ (4.2)", `${S.sigma} MPa`]] },
  angles: { text: "Paksi beban (hitam), normal satah gelinciran (merah) pada φ daripadanya, dan arah gelinciran (biru) pada λ.", facts: () => [['φ', `${r0(M.PHI)}°`], ['λ', `${f(M.LAM, 1)}°`], ["Faktor Schmid", f(M.SCHMID, 3)], ['τ_R', `${f(M.TAU_R, 1)} MPa`]] },
  hpline: { text: "Garis Hall–Petch bagi loyang hipotesis: kekuatan alah meningkat dengan songsangan punca kuasa dua saiz butir.", facts: s => { const x = M.hpDinv(M.U(s, 'hp')); return [['σ₀', `${M.HP.s0} MPa`], ['k_y', `${M.HP.ky} MPa·m^½`], ["d kini", `${r0(1e6 / x ** 2)} µm`], ["σ_y kini", `${r0(M.HP.s0 + M.HP.ky * x)} MPa`]]; } },
  hpmark: { text: "Dua saiz butir bagi loyang yang sama.", facts: () => [["100 µm", `${r0(hp100)} MPa`], ["10 µm", `${r0(hp10)} MPa`]] },
  rolls: { text: "Dua penggelek memicit papak menjadi lebih nipis pada suhu bilik: penggelekan sejuk.", facts: () => [] },
  slab: { text: "Papak, sebelum dan selepas penggelek. Isi padunya kekal sama, jadi ia menjadi lebih panjang apabila menjadi lebih nipis.", facts: () => [["%CW bagi contoh rod", `${f(M.CW_PCT, 1)}%`]] },
  disloc: { text: "Kehelan, sedikit dalam logam tersepuh lindap dan banyak selepas penggelekan. Ia menghalang satu sama lain, jadi logam yang dikerjakan lebih sukar diubah bentuk lagi.", facts: () => [['annealed', "~10⁵ mm/mm³"], ["dikerjakan banyak", "~10¹⁰ mm/mm³"]] },
  worked: { text: "Butir yang dikerjakan sejuk, dipipihkan oleh penggelekan dan penuh dengan kehelan.", facts: () => [] },
  newgrains: { text: "Butir baharu tanpa terikan yang bernukleus dalam logam yang dikerjakan dan membesar sehingga menggantikannya. Jika dipanaskan lebih lama, ia menjadi kasar.", facts: s => { const a = M.annealAt(M.U(s, 'anneal')); return [['stage', a.grow > 0.05 ? "pertumbuhan butir" : a.recrys > 0.98 ? 'recrystallized' : a.recrys > 0.02 ? 'recrystallizing' : 'cold-worked']]; } },
  kcurve: { text: "Tegasan yang menyebabkan retak setiap panjang merebak, bagi plat hipotesis 4.7.", facts: s => { const a = M.kicA(M.U(s, 'kic')); return [['K_Ic', `${K.Kic} MPa√m`], ["a kini", `${f(a * 1000, 1)} mm`], ["σ_c kini", `${r0(M.sigmaC(K.Kic, K.Y, a))} MPa`]]; } },
  design: { text: "Tegasan reka bentuk, sebahagian daripada kekuatan alah.", facts: () => [['σ_y', `${K.sy} MPa`], ['σ', `${f(K.s, 1)} MPa`]] },
  critical: { text: "Panjang retak genting: pada tegasan reka bentuk, retak sepanjang ini merebak.", facts: () => [['a_c', `${f(M.KX_A * 1000, 1)} mm`]] },
  pendulum: { text: "Bandul: dilepaskan dari h₀, ia mematahkan spesimen dan berayun naik ke h_f. Tenaga yang hilang masuk ke dalam pematahan itu.", facts: () => [['m', `${CH.m} kg`], ['h₀', `${CH.h0} m`], ['h_f', `${M.CH_HF} m`], ['E', `${r0(M.CH_E)} J`]] },
  specimen: { text: "Bar segi empat sama dengan takuk V, diletakkan pada dua penyokong dan dihentam pada muka bertentangan dengan takuk.", facts: () => [] },
  dbtt: { text: "Tenaga hentaman melawan suhu bagi keluli BCC hipotesis: tinggi dan mulur apabila panas, rendah dan rapuh apabila sejuk.", facts: s => { const tc = M.sweep(M.U(s, 'charpy'), -90, 90); return [["T sekarang", `${r0(tc)} °C`], ['energy', `${r0(M.dbtt(tc))} J`]]; } },
  fcc: { text: "Aloi aluminium FCC hipotesis: ia menyerap tenaga sederhana pada setiap suhu, tanpa peralihan.", facts: () => [] },
  snsteel: { text: "Amplitud tegasan melawan bilangan kitaran sehingga gagal bagi keluli hipotesis. Di bawah had kelesuan ia tidak pernah gagal akibat kelesuan.", facts: () => [["had kelesuan", `${M.SN.steel.limit} MPa`], ["dicapai pada", `${f(steelKnee / 1e6, 1)} × 10⁶ kitaran`]] },
  snal: { text: "Aloi aluminium hipotesis: lengkungnya terus menurun, jadi ia akhirnya gagal pada sebarang amplitud tegasan.", facts: () => [["pada 10⁸ kitaran", `${r0(M.AL_S)} MPa`]] },
  cycle: { text: "Tegasan sepanjang tiga kitaran, antara maksimum tegangan dengan minimum mampatan.", facts: () => [['σ_m', `${FT.sm} MPa`], ['σ_a', `${FT.sa} MPa`], ['R', f(FT.R, 1)]] },
  creepbar: { text: "Rod yang dipegang pada suhu tinggi di bawah pemberat yang tergantung. Ia terus meregang pada beban malar.", facts: s => [['strain', f(M.creepE(M.creepT(M.U(s, 'creep'))), 3)]] },
  creepcurve: { text: "Terikan melawan masa bagi aloi hipotesis: peringkat primer yang pantas, peringkat sekunder lurus yang panjang, peringkat tertier, putus.", facts: s => { const t = M.creepT(M.U(s, 'creep')); return [['t', `${r0(t)} h`], ['ε', f(M.creepE(t), 3)], ['rupture', `${r0(M.CREEP_TF)} h`]]; } },
  rate: { text: "Kadar rayapan keadaan mantap, cerun peringkat sekunder.", facts: () => [['ε̇_s', `${f(M.CREEP.rate * 1e4, 1)} × 10⁻⁴ sejam`]] },
};
