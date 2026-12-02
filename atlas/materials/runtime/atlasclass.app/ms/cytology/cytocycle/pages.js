// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Bab 6", title: "Kitar sel, kematian dan kanser", sub: "siklin, titik semak, mitosis dan apoptosis",
    body: `
      <p class="lede">Seorang manusia dewasa menghasilkan berjuta-juta sel baharu setiap saat, dan kehilangan sebanyak itu juga. Kedua-duanya dikawal rapi, dan kanser ialah apa yang berlaku apabila kawalan terhadap penghasilan sel itu rosak.</p>
      <p>Bab ini mengikuti satu kitar pembahagian: fasanya, enjin siklin–Cdk yang menggerakkannya, titik semak yang boleh menghentikannya, dan mitosis itu sendiri. Kemudian bab ini beralih kepada cara sel membunuh dirinya dengan sengaja, dan cara mutasi yang membuka kunci kitar itu bertambah menjadi kanser.</p>`,
    cam: { target: [ST.clock, 0, 0], az: -8, el: 6, dist: 30 }, lit: 'cycle', look: {}, scene: 'clock',
    fig: "Kitar sel sebagai jam",
  },
  {
    kicker: '6.1', title: "Fasa kitar sel", sub: "G1, S, G2, M",
    body: `
      <p class="lede">Sel yang membahagi mempunyai dua tugas: menyalin DNAnya tepat sekali sahaja, kemudian berkongsi salinan itu sama rata. Kedua-duanya berlaku dalam fasa berasingan, dengan sela di antaranya.</p>
      <table class="data">
        <tr><th>fasa</th><th>jam (lazim, sel manusia kultur)</th><th>apa yang berlaku</th></tr>
        <tr><td>G1</td><td>${M.PHASES[0][1]}</td><td>pertumbuhan; keputusan untuk membahagi</td></tr>
        <tr><td>S</td><td>${M.PHASES[1][1]}</td><td>replikasi DNA</td></tr>
        <tr><td>G2</td><td>${M.PHASES[2][1]}</td><td>pertumbuhan; menyemak salinan</td></tr>
        <tr><td>M</td><td>${M.PHASES[3][1]}</td><td>mitosis dan sitokinesis</td></tr>
      </table>
      <p>G1, S dan G2 bersama-sama ialah <b>interfasa</b>: ${M.HOURS - M.PHASES[3][1]} daripada ${M.HOURS} jam. Rajah memplot DNA bagi setiap sel, dalam unit amaun haploid C: 2C dalam G1, meningkat sepanjang S, 4C dalam G2 dan M, kembali kepada 2C dalam setiap sel anak. Sitometri aliran mengukur tepat perkara ini, sel demi sel, dengan pewarna yang mengikat DNA.</p>
      <p>Dalam populasi yang sedang membesar, pecahan sel dalam sesuatu fasa lebih kurang sama dengan bahagian fasa itu dalam kitar. <b>Indeks mitosis</b>, iaitu pecahan sel dalam M, ialah kira-kira</p>
      <div class="eq">${tex(String.raw`\frac{${M.PHASES[3][1]}\ \text{h}}{${M.HOURS}\ \text{h}} \approx ${f(M.MITOTIC_INDEX * 100)}\%`)}</div>
      <p>Sel yang berhenti membahagi meninggalkan G1 menuju keadaan rehat, <b>G0</b>: neuron dan sel otot jantung untuk selama-lamanya, sel hati sehingga hati rosak. Embrio awal melangkau sela itu dan berkitar dalam masa kurang daripada satu jam.</p>`,
    cam: { target: [ST.clock, 0, 0], az: 0, el: 3, dist: 30 }, lit: 'dna', look: {}, scene: 'clock',
    fig: "Fasa, dan DNA bagi setiap sel",
  },
  {
    kicker: '6.2', title: "Siklin dan Cdk", sub: "enjin kitar sel",
    body: `
      <p class="lede">Kitar sel digerakkan oleh <b>kinase bersandar siklin</b> (Cdk), enzim yang memfosforilkan protein sasaran. Cdk sentiasa ada tetapi tidak aktif dengan sendirinya; ia berfungsi hanya apabila terikat kepada <b>siklin</b>, dan paras siklin naik dan turun.</p>
      <table class="data">
        <tr><th>siklin</th><th>pasangan</th><th>mencetuskan</th></tr>
        <tr><td>siklin G1/S (siklin E)</td><td>Cdk2</td><td>komitmen untuk membahagi; permulaan S</td></tr>
        <tr><td>siklin S (siklin A)</td><td>Cdk2, Cdk1</td><td>replikasi DNA, sekali sahaja</td></tr>
        <tr><td>siklin M (siklin B)</td><td>Cdk1</td><td>mitosis: pemadatan, pemecahan sampul, gelendong</td></tr>
      </table>
      <p>Setiap siklin dihasilkan, terkumpul, kemudian dimusnahkan secara mendadak melalui ubikuitilasi dan proteasom. Pemusnahan siklin M paling tajam: <b>kompleks penggalak anafasa</b> (APC/C) menandainya pada hujung metafasa, aktiviti Cdk1 merudum, dan sel keluar daripada mitosis. Ia tidak boleh berpatah balik, kerana siklin itu telah tiada.</p>
      <p>Aktiviti Cdk juga diselaraskan oleh fosfat. Kinase pengaktif (CAK) menambah satu fosfat; Wee1 menambah satu fosfat perencat yang dibuang oleh Cdc25. Oleh sebab Cdk1 yang aktif mengaktifkan Cdc25 dan merencat Wee1, M-Cdk menyala serentak, seperti suis togol. Protein perencat seperti p21 dan p27 mengikat dan menyekat siklin–Cdk.</p>
      <p>Leland Hartwell (gen <i>cdc</i> yis), Paul Nurse (Cdk1, cdc2 dalam yis pembelahan) dan Tim Hunt (siklin, dilihat naik dan hilang dalam telur landak laut) berkongsi Hadiah Nobel Fisiologi atau Perubatan 2001.</p>`,
    cam: { target: [ST.cyclin, 0, 0], az: 0, el: 3, dist: 30 }, lit: 'cycB', look: {}, scene: 'cyclin',
    fig: "Paras siklin sepanjang satu kitar",
  },
  {
    kicker: '6.3', title: "Mitosis dan titik semak", sub: "membahagi dengan tepat",
    body: `
      <p class="lede">Mitosis memisahkan dua salinan setiap kromosom. Sel menyemak sebelum setiap langkah yang tidak boleh diundurkan, dan menunggu jika ada sesuatu yang tidak kena.</p>
      <table class="data">
        <tr><th>peringkat</th><th>apa yang berlaku</th></tr>
        <tr><td>profasa</td><td>kromosom memadat; dua sentrosom bergerak berjauhan dan menumbuhkan gelendong</td></tr>
        <tr><td>prometafasa</td><td>sampul nukleus pecah; mikrotubul menangkap kinetokor</td></tr>
        <tr><td>metafasa</td><td>setiap pasangan kembar ditarik dari kedua-dua kutub dan tersusun di tengah</td></tr>
        <tr><td>anafasa</td><td>kohesin dipotong; kromatid kembar bergerak ke kutub yang bertentangan</td></tr>
        <tr><td>telofasa, sitokinesis</td><td>nukleus terbentuk semula; gelang aktin–miosin mencubit sel menjadi dua</td></tr>
      </table>
      <p>Tiga <b>titik semak</b> paling penting:</p>
      <table class="data">
        <tr><th>titik semak</th><th>bertanya</th><th>cara ia menghentikan kitar</th></tr>
        <tr><td>G1 (Permulaan, titik sekatan)</td><td>adakah isyarat pertumbuhan wujud? adakah DNA utuh?</td><td>Rb menahan E2F daripada gen fasa S sehingga Cdk-G1 memfosforilkannya</td></tr>
        <tr><td>G2/M dan dalam G1</td><td>adakah DNA rosak?</td><td>p53 distabilkan dan menghasilkan p21, yang menyekat siklin–Cdk</td></tr>
        <tr><td>pemasangan gelendong</td><td>adakah setiap kinetokor telah melekat?</td><td>Mad2 pada mana-mana kinetokor yang belum melekat merencat APC/C</td></tr>
      </table>
      <p>Dalam rajah, satu pasangan ditangkap lewat. Selagi kinetokor keduanya belum melekat, titik semak gelendong memastikan APC/C kekal mati, maka kohesin kekal utuh dan tiada kromatid kembar yang berpisah. Satu kinetokor yang belum melekat sudah memadai. Apabila semuanya telah melekat, APC/C memusnahkan sekurin, membebaskan <b>separase</b> untuk memotong kohesin, dan anafasa bermula serentak dalam semua pasangan.</p>
      <p>Apabila titik semak gagal, sel anak mendapat bilangan kromosom yang salah (aneuploidi), yang lazim dalam sel kanser.</p>`,
    cam: { target: [ST.spindle, 0, 0], az: -8, el: 6, dist: 30 }, lit: 'chromosomes', look: {}, scene: 'spindle',
    fig: "Mitosis menunggu kromosom yang terakhir",
  },
  {
    kicker: '6.4', title: "Apoptosis", sub: "kematian sel terancang",
    body: `
      <p class="lede">Sel juga mati dengan sengaja, secara kemas. Dalam <b>apoptosis</b>, sel mengecut, kromatinnya memadat dan DNAnya dipotong menjadi cebisan, ia pecah menjadi serpihan berbalut membran, dan serpihan ini dimakan sebelum apa-apa bocor keluar. Tiada keradangan, tidak seperti <b>nekrosis</b>, apabila sel yang cedera membengkak dan pecah.</p>
      <p>Seorang manusia dewasa kehilangan anggaran ${M.APO.perDay} sel sehari dengan cara ini. Dalam perkembangan, apoptosis mengukir jari daripada tangan berbentuk dayung dan membuang kebanyakan neuron yang mula-mula terbentuk. Dalam cacing <i>C. elegans</i>, tepat ${M.APO.worm.die} daripada ${big(M.APO.worm.made)} sel somatik yang dihasilkan dalam hermafrodit mati, meninggalkan ${M.WORM_LEFT}; Sydney Brenner, Robert Horvitz dan John Sulston berkongsi Hadiah Nobel 2002 kerana menjejaki sel-sel itu dan menemui gen yang terlibat.</p>
      <p>Pelaksananya ialah <b>kaspase</b>, protease yang dihasilkan sebagai prokaspase yang tidak aktif. Kaspase pemula mengaktifkan kaspase pelaksana (kaspase-3, -7), yang memotong beratus-ratus protein: lamin, supaya nukleus runtuh, dan satu perencat yang membebaskan DNase. Setiap kaspase yang aktif mengaktifkan lebih banyak lagi, maka keputusan itu, sebaik sahaja dibuat, berlaku dengan cepat dan lengkap.</p>
      <table class="data">
        <tr><th>laluan</th><th>pencetus</th><th>pemula</th></tr>
        <tr><td>intrinsik</td><td>kerosakan DNA, tekanan: Bax dan Bak membuka membran luar mitokondria; sitokrom c membina apoptosom bersama Apaf1</td><td>kaspase-9</td></tr>
        <tr><td>ekstrinsik</td><td>isyarat kematian seperti ligan Fas mengikat reseptor kematian di permukaan</td><td>kaspase-8</td></tr>
      </table>
      <p>Bcl-2, gen pertama seumpama itu yang ditemui dalam limfoma, menyekat Bax dan Bak dan dengan itu memastikan sel yang rosak terus hidup. Sel yang mati menyongsangkan <b>fosfatidilserina</b> ke lapisan luarnya, isyarat “makan saya” untuk makrofaj.</p>`,
    cam: { target: [ST.apop, 0, 0], az: -8, el: 6, dist: 30 }, lit: 'dyingCell', look: {}, scene: 'apop',
    fig: "Sel yang mati dengan bersih",
  },
  {
    kicker: '6.5', title: "Kanser", sub: "banyak hentaman kepada satu titisan sel",
    body: `
      <p class="lede">Kanser ialah klon sel yang terlepas daripada kawalan terhadap pembahagian dan kematian. Tiada satu mutasi pun yang menyebabkannya: ia memerlukan beberapa mutasi, dikumpulkan satu demi satu dalam titisan sel yang sama.</p>
      <p>Gen yang bermutasi terbahagi kepada dua jenis. <b>Proto-onkogen</b> menolak kitar ke hadapan (Ras, Myc, siklin D, reseptor faktor pertumbuhan); mutasi yang menjadikan salah satunya terlalu aktif, sebuah <b>onkogen</b>, bertindak sebagai peningkatan fungsi yang dominan. <b>Penahan tumor</b> menahannya atau membaiki kerosakan (Rb, p53, BRCA1); kedua-dua salinan mesti hilang.</p>
      <p>Bilangan langkah itu ternampak dalam statistik. Jika <i>k</i> hentaman bebas diperlukan, masing-masing berlaku pada kadar tetap yang kecil, peluang sesebuah sel mempunyai kesemua <i>k</i> menjelang umur <i>t</i> meningkat sebagai <i>t</i><sup><i>k</i></sup>, maka kadar kes baharu meningkat sebagai <i>t</i><sup><i>k</i>−1</sup> (Armitage dan Doll, 1954). Pada paksi log–log, itu ialah garis lurus dengan kecerunan <i>k</i> − 1. Banyak kanser biasa meningkat dengan kira-kira kuasa kelima atau keenam bagi umur, seolah-olah lima hingga tujuh hentaman diperlukan. Dengan <i>k</i> = ${M.HITS.k}, daripada umur 30 ke 60:</p>
      <div class="eq">${tex(String.raw`\left(\frac{60}{30}\right)^{${M.HITS.k} - 1} = 2^{${M.HITS.k - 1}} = ${M.RISE_30_60}\ \text{times the rate}`)}</div>
      <p>Alfred Knudson menggunakan penaakulan yang sama pada <b>retinoblastoma</b> pada tahun 1971. Kanak-kanak yang mewarisi satu salinan gen <i>RB</i> yang rosak (kira-kira ${f(M.RB.heritable * 100, 0)}% kes) hanya memerlukan satu hentaman lagi dalam sel retina, maka mereka mendapat tumor pada usia muda, selalunya pada kedua-dua mata; dalam kes lain kedua-dua hentaman mesti berlaku dalam sel yang sama, dan tumornya tunggal serta muncul kemudian. Itulah <b>hipotesis dua hentaman</b>, dan sebab penahan tumor bertindak secara resesif dalam sel tetapi diwarisi dalam keluarga sebagai risiko dominan.</p>
      <p>Setiap mutasi pemacu membolehkan selnya mengatasi jiran-jirannya, maka tumor berevolusi melalui pemilihan semula jadi di dalam badan: sebab kanser menjadi semakin pelbagai, dan lebih tahan terhadap rawatan, dengan peredaran masa.</p>`,
    cam: { target: [ST.hits, 0, 0], az: 0, el: 3, dist: 30 }, lit: 'sixHits', look: {}, scene: 'hits',
    fig: "Insiden melawan umur",
  },
];

export const PLATES = {
  cycle: { text: "Satu kitar sel manusia kultur, dilukis sebagai jam 24 jam, jarumnya bergerak satu jam sesaat.", facts: s => { const h = M.hourAt(s.c); return [['hour', f(h)], ['phase', M.phaseAtHour(h)]]; } },
  dna: { text: "DNA bagi setiap sel: 2C dalam G1, berganda sepanjang S, 4C sehingga pembahagian.", facts: s => [["DNA sekarang", `${f(M.dnaAt(M.hourAt(s.c)), 2)} C`], ["indeks mitosis", `${f(M.MITOTIC_INDEX * 100)}%`]] },
  cycE: { text: "Siklin G1/S meningkat pada hujung G1 dan mengikat sel untuk membahagi; ia hilang awal dalam S.", facts: s => [["aras sekarang", f(M.CYCLINS[0].at(M.hourAt(s.c)), 2)]] },
  cycA: { text: "Siklin S meningkat pada permulaan S dan kekal sepanjang G2; ia memulakan replikasi dan menghalangnya daripada diulang.", facts: s => [["aras sekarang", f(M.CYCLINS[1].at(M.hourAt(s.c)), 2)]] },
  cycB: { text: "Siklin M meningkat sepanjang S dan G2, mencetuskan mitosis, dan dimusnahkan oleh APC/C pada anafasa.", facts: s => [["aras sekarang", f(M.CYCLINS[2].at(M.hourAt(s.c)), 2)]] },
  nowLine: { text: "Jam kitar sel, menyapu melintas.", facts: s => [['hour', f(M.hourAt(s.c))], ['phase', M.phaseAtHour(M.hourAt(s.c))]] },
  mcell: { text: "Sel memanjang dalam anafasa dan dicubit menjadi dua oleh gelang kontraktil aktin dan miosin II.", facts: s => [['stage', M.mitStep(s.c)]] },
  poles: { text: "Dua kutub gelendong, masing-masing disusun oleh sentrosom.", facts: () => [['centrosomes', "2, digandakan dalam S"]] },
  chromosomes: { text: "Pasangan kromatid kembar (merah dan biru) yang dipegang oleh kohesin, tersusun kemudian ditarik berpisah.", facts: s => [['stage', M.mitStep(s.c)], ["pasangan ditunjukkan", `${M.MIT.pairs}`]] },
  fibers: { text: "Mikrotubul dari kutub yang bertentangan melekat pada kinetokor kedua-dua kromatid kembar: ketegangan menunjukkan lekatan itu betul.", facts: () => [["melekat pada", 'kinetochores']] },
  checkpoint: { text: "Titik hitam menandakan kinetokor yang belum melekat: ia menghasilkan isyarat Mad2 yang menahan APC/C.", facts: s => [['anaphase', M.mitStage(s.c) >= 4 ? 'started' : 'held']] },
  dyingCell: { text: "Sel mengecut, membentuk lepuh, dan pecah menjadi jasad apoptosis, membrannya utuh sepanjang masa.", facts: s => [['step', M.apoStep(s.c)]] },
  mitoApo: { text: "Mitokondria: Bax dan Bak membuat liang pada membran luar dalam laluan intrinsik.", facts: () => [["disekat oleh", 'Bcl-2']] },
  cytc: { text: "Sitokrom c (biru) lazimnya membawa elektron antara kompleks III dan IV; dalam sitosol ia mencetuskan kematian.", facts: () => [['builds', "apoptosom bersama Apaf1"], ['activates', 'caspase-9']] },
  macrophage: { text: "Makrofaj mengenali fosfatidilserina pada serpihan itu dan menelannya.", facts: () => [['signal', "fosfatidilserina di luar"]] },
  sixHits: { text: "Jika enam hentaman diperlukan, kadar meningkat sebagai umur kuasa lima: kecerunan 5 pada paksi log–log.", facts: s => { const a = M.ageAt(s.c); return [['age', `${Math.round(a)}`], ["kadar melawan umur 50", `${f(M.incidence(a), 2)} ×`]]; } },
  twoHits: { text: "Jika hanya satu hentaman lagi diperlukan (satu diwarisi), kadar meningkat jauh lebih perlahan: kecerunan 1 untuk dua hentaman.", facts: () => [['example', "retinoblastoma boleh diwarisi"]] },
  hitCell: { text: "Satu titisan sel mengumpul mutasi pemacu seiring tahun berlalu.", facts: s => [["hentaman setakat ini", `${Math.min(M.HITS.k, Math.floor(M.HITS.k * M.phase(s.c, M.HITS.run) * 1.05))} of ${M.HITS.k}`]] },
};
