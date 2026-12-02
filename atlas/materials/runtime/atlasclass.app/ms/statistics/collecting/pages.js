// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, MY } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2), f3 = x => x.toFixed(3);
const n = M.POP.n, ph = "<i>p̂</i>";
const lic = g => M.ALL.filter(i => M.gradeOf(i) === g && M.LIC[i]).length;
const FRAME_LIC = M.FRAME.filter(i => M.LIC[i]).length;
const SHOWN = M.TRIPLES.slice(0, M.DIG.show), FIRST = SHOWN.filter(x => x.why === 'use').map(x => x.v);
const groups5 = M.DIGITS.slice(0, 3 * M.DIG.show).match(/.{1,5}/g);
const pad3 = v => String(v).padStart(3, '0');
const [SA, SB, SC] = M.STRIPS;
const R_LO = Math.min(...M.RDIFFS), R_HI = Math.max(...M.RDIFFS);
const CAF_FIRST = M.PAIR_ORDER.first;
const BL_D = M.BLOCK.drinkers, BL_N = M.BLOCK.n - M.BLOCK.drinkers;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Mengumpul data", sub: "sampel, eksperimen dan bias",
    body: `
      <p class="lede">Apa yang dapat diberitahu oleh data bergantung pada cara data itu dikumpulkan. Sampel yang baik membolehkan anda bercakap bagi seluruh populasi; eksperimen yang baik membolehkan anda bercakap tentang sebab dan akibat.</p>
      <p>Rajah ini ialah sebuah sekolah dengan ${M.N} pelajar, satu bola setiap pelajar. Bola yang gelap mempunyai lesen memandu: ${M.COUNT} orang, iaitu bahagian sebanyak ${M.P}. Orang yang menjalankan tinjauan tidak akan tahu nombor itu. Mereka akan bertanya kepada sampel.</p>
      <p>Komputer memilih ${n} pelajar secara rawak (merah), dan bahagian mereka yang mempunyai lesen, ${ph}, jatuh ke atas plot titik. Setiap sampel memberikan jawapan yang berbeza, tetapi jawapan itu terkumpul di sekitar nilai sebenar.</p>
      <p>Bab ini tentang cara mendapatkan data yang boleh dipercayai: bagaimana memilih siapa yang diukur, cara sampel menjadi tersilap, bagaimana mereka bentuk eksperimen, dan kesimpulan apa yang dibenarkan oleh setiap jenis kajian.</p>
    `,
    cam: { target: [ST.pop, 0.6, 0], az: 0, el: 4, dist: 40 }, lit: 'sample', look: {}, scene: 'pop',
    fig: "Mensampel sebuah sekolah",
  },
  {
    kicker: '3.1', title: "Pengenalan kepada statistik", sub: "adakah data yang kita kumpulkan menyatakan kebenaran?",
    body: `
      <p class="lede">Data berubah-ubah. Dua sampel rawak daripada populasi yang sama memberikan jawapan yang berbeza, dan statistik ialah kajian tentang variasi itu.</p>
      <p>${M.KPOP} sampel bersaiz ${n} memberikan nilai ${ph} daripada ${f2(M.PH_LO)} hingga ${f2(M.PH_HI)}. Tiada satu pun dilakukan dengan salah: ini ialah <b>kebolehubahan pensampelan</b>, variasi kebetulan bagi sampel rawak. Nilai-nilai itu berpusat pada ${f3(M.PH_MEAN)}, hampir dengan nilai sebenar ${M.P}, dan sisihan piawainya ialah ${f3(M.PH_SD)}.</p>
      <p>Jadi jawapan satu sampel ialah anggaran, bukan kebenaran. Sebelum anda mempercayai sesuatu nombor, tanyalah bagaimana ia dihasilkan:</p>
      <table class="data">
        <tr><th>soalan</th><th>mengapa penting</th></tr>
        <tr><td>Siapa yang diukur, dan bagaimana mereka dipilih?</td><td>Hanya sampel rawak yang mewakili populasi.</td></tr>
        <tr><td>Adakah rawatan dikenakan, dan siapa yang menentukan siapa yang menerimanya?</td><td>Hanya penugasan rawak menunjukkan sebab dan akibat.</td></tr>
        <tr><td>Apa yang diukur, dan bagaimana soalan ditanya?</td><td>Soalan yang mengarahkan atau ukuran yang buruk mengelirukan, walau bagaimana sampel dipilih.</td></tr>
        <tr><td>Bolehkah kebetulan sahaja menerangkan keputusan itu?</td><td>Sentiasa ada variasi; suatu corak mesti lebih besar daripada yang dihasilkan oleh kebetulan.</td></tr>
      </table>
      <p>Dua yang pertama ialah bab ini. Yang terakhir ialah bahagian kursus yang selebihnya: sama ada keputusan lebih besar daripada yang mungkin dihasilkan oleh variasi rawak.</p>
    `,
    cam: { target: [ST.pop, -2.7, 0], az: 0, el: 3, dist: 31 }, lit: 'dotplot', look: {}, scene: 'pop',
    fig: "Setiap sampel memberi jawapan berbeza",
  },
  {
    kicker: '3.2', title: "Pengenalan kepada perancangan kajian", sub: "populasi, sampel dan banci",
    body: `
      <p class="lede"><b>Populasi</b> ialah keseluruhan kumpulan yang ingin anda ketahui. <b>Sampel</b> ialah bahagian daripadanya yang benar-benar anda ukur.</p>
      <p>Namakan populasi dengan tepat: “semua ${M.N} pelajar di sekolah ini”, bukan “remaja”. Kesimpulan hanya sampai setakat populasi yang disampel.</p>
      <p><b>Bancian</b> mengukur setiap ahli populasi. Bagi satu sekolah ia boleh dilakukan; bagi sebuah negara ia perlahan dan mahal, dan bagi sesetengah soalan mustahil (menguji setiap mentol sehingga rosak tidak meninggalkan apa-apa untuk dijual). Sampel yang dipilih dengan baik lebih murah dan lebih cepat, dan biasanya mencukupi.</p>
      <p><b>Parameter</b> ialah nombor yang menerangkan populasi; <b>statistik</b> menerangkan sampel, dan digunakan untuk menganggar parameter:</p>
      <div class="eq">${tex(String.raw`p = \frac{${M.COUNT}}{${M.N}} = ${M.P} \qquad \hat{p} = \frac{${Math.round(M.PHATS[0] * n)}}{${n}} = ${f2(M.PHATS[0])}\ \text{(sample 1)}`)}</div>
      <p>Parameter biasanya tidak diketahui dan tetap; statistik diketahui dan berubah daripada satu sampel ke sampel lain. Perkadaran ialah <i>p</i> dan ${ph}; min ialah μ dan <i>x̄</i>.</p>
      <p><b>Generalisasi.</b> Keputusan boleh dilanjutkan daripada sampel kepada populasi hanya jika sampel dipilih secara rawak daripada populasi itu. Data daripada sesiapa yang mudah didapati hanya menerangkan orang itu.</p>
    `,
    cam: { target: [ST.pop - 0.5, 4.9, 0], az: 0, el: 3, dist: 37 }, lit: 'population', look: {}, scene: 'pop',
    fig: "Populasi",
  },
  {
    kicker: '3.2', title: "Kajian cerapan dan eksperimen", sub: "memerhati, atau melakukan sesuatu",
    body: `
      <p class="lede"><b>Kajian cerapan</b> merekodkan apa yang sudah dilakukan oleh subjeknya, tanpa mengubah apa-apa. <b>Eksperimen</b> dengan sengaja mengenakan <b>rawatan</b> dan mengukur gerak balas.</p>
      <p>Adakah kopi sebelum ujian membantu? ${M.OBS.n} pelajar yang sama dikumpulkan dua kali. Bola gelap tidur 8 jam atau lebih.</p>
      <p><b>Atas: cerapan.</b> Pelajar memilih sendiri. Pelajar yang penat mencapai kopi, jadi kumpulan kopi mempunyai ${M.OBS_COUNTS.obs[0]} daripada 12 yang cukup rehat dan kumpulan lain ${M.OBS_COUNTS.obs[1]} daripada 12. Jika kumpulan itu mendapat skor yang berbeza, adakah kerana kopi atau tidur? Kita tidak dapat memastikannya.</p>
      <p>Tidur ialah <b>pemboleh ubah pengelirut</b>: ia dikaitkan dengan pemboleh ubah penerang (kopi) dan ia mempengaruhi gerak balas (skor), jadi kedua-dua kesan itu tidak dapat diasingkan.</p>
      <p><b>Bawah: eksperimen.</b> Pengacakan rawak yang menentukan, dan tidur tidak mempunyai pengaruh: ${M.OBS_COUNTS.exp[0]} dan ${M.OBS_COUNTS.exp[1]} cukup rehat. Penugasan rawak cenderung mengimbangi setiap pemboleh ubah lain antara kumpulan, yang anda ketahui dan yang tidak.</p>
      <p>Jadi kajian cerapan boleh menunjukkan <b>perkaitan</b>, tidak pernah sebab dan akibat. Kajian <b>retrospektif</b> melihat kembali rekod masa lalu; kajian <b>prospektif</b> mengikuti subjeknya ke hadapan dan merekod semasa berjalan. Tinjauan sampel juga ialah kajian cerapan.</p>
      <p>Peraturan untuk seluruh bab: membuat generalisasi kepada populasi memerlukan <b>pensampelan rawak</b>; membuat kesimpulan sebab dan akibat memerlukan <b>penugasan rawak</b>.</p>
    `,
    cam: { target: [ST.obs, 0.0, 0], az: 0, el: 3, dist: 41 }, lit: 'obsStudy', look: {}, scene: 'obs',
    fig: "Dipilih, atau ditugaskan secara rawak",
  },
  {
    kicker: '3.3', title: "Persampelan rawak dan pengumpulan data", sub: "sampel rawak mudah",
    body: `
      <p class="lede"><b>Sampel rawak mudah</b> (SRS) bersaiz <i>n</i> dipilih supaya setiap set <i>n</i> individu dalam populasi mempunyai peluang yang sama untuk menjadi sampel itu.</p>
      <p><b>Dengan jadual digit rawak:</b></p>
      <p>1. <b>Labelkan</b> setiap pelajar dengan nombor tiga digit yang berbeza, 001 hingga ${M.N}.<br>2. <b>Baca</b> digit tiga demi tiga.<br>3. <b>Langkau</b> 000, nombor melebihi ${M.N}, dan ulangan, sehingga ${n} pelajar dipilih.</p>
      <table class="data"><tr>${groups5.map(g => `<td>${g}</td>`).join('')}</tr></table>
      <table class="data">
        <tr><th>digit</th>${SHOWN.map(x => `<td>${x.t}</td>`).join('')}</tr>
        <tr><th></th>${SHOWN.map(x => `<td>${x.why === 'use' ? '✓' : x.why === 'repeat' ? 'rep.' : '–'}</td>`).join('')}</tr>
      </table>
      <p>${FIRST.length} pelajar pertama yang dipilih ialah ${FIRST.map(pad3).join(', ')}. Apabila diteruskan sepanjang jadual, ${M.TRIPLES.length} kumpulan tiga digit memberikan kesemua ${n}. Dalam sampel ini ${Math.round(M.SRS_PHAT * n)} daripada ${n} mempunyai lesen: ${ph} = ${f2(M.SRS_PHAT)}.</p>
      <p><b>Dengan penjana nombor rawak:</b> hasilkan nombor bulat dari 1 hingga ${M.N}, abaikan ulangan, sehingga ada ${n}. Atau tulis setiap nama pada kepingan kertas yang serupa, campurkan dengan baik dalam topi dan cabut ${n}.</p>
      <p>Sampel manusia diambil <b>tanpa penggantian</b>: setelah dipilih, seorang pelajar tidak boleh dipilih lagi. Pengambilan <b>dengan penggantian</b> meletakkan semula setiap satu, jadi ia boleh terambil dua kali.</p>
      <p>Dalam SRS, peluang setiap pelajar dipilih ialah <i>n</i>/<i>N</i> = ${n}/${M.N} = ${n / M.N}. Namun peluang yang sama bagi individu tidak mencukupi: kaedah pada halaman seterusnya memberikan setiap pelajar ${n / M.N} yang sama, tetapi tidak semua set ${n} adalah mungkin.</p>
    `,
    cam: { target: [ST.methods - 0.6, MY.srs + 0.7, 0], az: 0, el: 3, dist: 36 }, lit: 'srs', look: {}, scene: 'srs',
    fig: "Sampel rawak mudah",
  },
  {
    kicker: '3.3', title: "Sampel berstrata, berkelompok dan sistematik", sub: "kebarangkalian, langkah demi langkah",
    body: `
      <p class="lede">Kaedah rawak lain menggunakan kebetulan secara berperingkat. Setiap satu boleh lebih murah daripada SRS, atau lebih jitu.</p>
      <p><b>Sampel rawak berstrata.</b> Bahagikan populasi kepada kumpulan individu yang serupa, iaitu <b>strata</b>; ambil SRS daripada setiap satu dan gabungkannya. Di sini strata ialah tingkatan, ${M.STRAT_N} pelajar daripada setiap satu.</p>
      <table class="data">
        <tr><th>tingkatan</th>${M.POP.grades.map(g => `<td>${g}</td>`).join('')}</tr>
        <tr><th>mempunyai lesen</th>${M.POP.grades.map((_, g) => `<td>${lic(g)} daripada ${M.PER}</td>`).join('')}</tr>
      </table>
      <p>Strata hendaklah serupa di dalamnya dan berbeza antara satu sama lain, seperti tingkatan di sini. Maka setiap tingkatan mendapat bahagiannya dalam sampel, dan anggaran berubah kurang daripada sampel ke sampel berbanding SRS yang sama saiz. Yang ini memberikan ${ph} = ${f2(M.STRAT_PHAT)}.</p>
      <p><b>Sampel berkelompok.</b> Bahagikan populasi kepada kumpulan, biasanya mengikut lokasi (bilik, jalan, kotak): iaitu <b>kelompok</b>. Pilih beberapa kelompok secara rawak dan ambil semua orang di dalamnya. Di sini ${M.CLUSTER.take} daripada ${M.POP.cols} kumpulan penasihat, kesemua ${M.CL_IDX.length} pelajar di dalamnya: ${ph} = ${f3(M.CL_PHAT)}. Kelompok paling baik apabila setiap satu bercampur, seperti salinan kecil populasi; kelebihannya ialah kos, satu lawatan bagi setiap kelompok.</p>
      <p>Jangan keliru: sampel berstrata mengambil <b>sebahagian daripada setiap</b> stratum; sampel berkelompok mengambil <b>semua daripada sebahagian</b> kelompok.</p>
      <p><b>Sampel rawak sistematik.</b> Ambil setiap individu ke-<i>k</i> pada senarai, daripada permulaan rawak antara <i>k</i> yang pertama. Di sini <i>k</i> = ${M.N}/${n} = ${M.SYS.k}, dan permulaannya ialah ${M.SYS.start}: pelajar ${M.SYS_LABELS.slice(0, 3).join(', ')}, …, ${M.SYS_LABELS.at(-1)}, memberikan ${ph} = ${f2(M.SYS_PHAT)}. Ia cepat, dan sesuai kecuali jika senarai mengulang corak setiap <i>k</i> tempat.</p>
    `,
    cam: { target: [ST.methods, -3.3, 0], az: 0, el: 3, dist: 55 }, lit: 'strat', look: {}, scene: 'strat',
    fig: "Strata, kluster, setiap yang ke-10",
  },
  {
    kicker: '3.4', title: "Masalah yang mungkin timbul dalam persampelan", sub: "jenis-jenis bias",
    body: `
      <p class="lede">Kaedah pensampelan adalah <b>berat sebelah</b> jika ia secara sistematik memihak kepada sesetengah kesudahan: dalam banyak sampel, statistiknya tersasar daripada parameter ke arah yang sama.</p>
      <p>Portal sekolah hanya menyenaraikan gred 10 hingga 12; gred 9 belum ada padanya. Senarai tempat sampel sebenarnya dipilih ialah <b>kerangka pensampelan</b>, dan mengecualikan sebahagian populasi daripadanya ialah <b>liputan kurang</b>. Pada senarai itu ${FRAME_LIC} daripada ${M.FRAME.length} mempunyai lesen, ${f3(M.P_FRAME)} berbanding ${M.P} bagi sekolah, jadi sampel daripadanya terlebih menganggar bahagian itu.</p>
      <table class="data">
        <tr><th>bias</th><th>bagaimana ia berlaku</th></tr>
        <tr><td>liputan kurang</td><td>sebahagian populasi kurang berkemungkinan (atau tidak dapat) dipilih</td></tr>
        <tr><td>respons sukarela</td><td>orang memilih diri sendiri (tinjauan dalam talian, panggilan masuk); mereka yang berpendapat kuat, selalunya negatif, paling banyak menjawab</td></tr>
        <tr><td>kemudahan</td><td>yang paling mudah dicapai dipilih: tinjauan yang diedarkan di tempat letak kereta pelajar kebanyakannya mendapati pemandu</td></tr>
        <tr><td>tiada respons</td><td>orang yang dipilih tidak dapat dihubungi atau enggan menjawab, dan mereka berbeza daripada yang menjawab</td></tr>
        <tr><td>bias respons</td><td>jawapan tidak benar: berbohong tentang tingkah laku yang memalukan, mahu menyenangkan penemu bual, tersilap ingat</td></tr>
        <tr><td>perkataan soalan</td><td>soalan yang mengarahkan atau mengelirukan mengemudi jawapan: “Tidakkah anda setuju bahawa…”</td></tr>
      </table>
      <p>Tiada respons ialah masalah orang yang dipilih tetapi tidak menjawab; respons sukarela ialah masalah orang yang tidak pernah dipilih tetapi tetap menjawab.</p>
      <p>Dalam peperiksaan, namakan bias itu, terangkan bagaimana ia timbul dalam konteks ini, dan nyatakan ke arah mana ia menolak anggaran dan mengapa.</p>`,
    cam: { target: [ST.bias - 0.6, 7.0, 0], az: 0, el: 3, dist: 36 }, lit: 'frame', look: {}, scene: 'bias',
    fig: "Kerangka yang mengecualikan sebahagian orang",
  },
  {
    kicker: '3.4', title: "Bias dan kebolehubahan", sub: "tersasar daripada sasaran, dan bertaburan",
    body: `
      <p class="lede">Kebiasan dan kebolehubahan ialah dua kelemahan yang berbeza. Kebiasan ialah kelemahan kaedah; kebolehubahan pensampelan wujud pada setiap sampel rawak.</p>
      <p>Empat puluh sampel bagi setiap kaedah, parameter <i>p</i> = ${M.P} dalam warna biru:</p>
      <table class="data">
        <tr><th>kaedah</th><th>min bagi ${ph}</th><th>SD bagi ${ph}</th></tr>
        ${M.STRIPS.map(S => `<tr><td>${S.name}</td><td>${f3(S.m)}</td><td>${f3(S.s)}</td></tr>`).join('')}
      </table>
      <p><b>Atas:</b> berpusat pada <i>p</i>: tidak berat sebelah, tetapi jawapannya bertaburan. <b>Tengah</b> (merah): diambil daripada senarai portal, ia berpusat hampir ${f2(SB.m)}. Setiap sampel tersasar ke arah yang sama; itulah kebiasan. <b>Bawah:</b> sampel ${SC.n}, berpusat pada <i>p</i> dengan serakan kurang separuh daripada sampel ${SA.n}.</p>
      <p>Sampel rawak yang lebih besar mengurangkan kebolehubahan. Ia tidak membantu kebiasan: ${SC.n} pelajar daripada senarai portal tetap berpusat hampir ${f3(M.P_FRAME)}, cuma lebih rapat. Penawar kebiasan ialah kaedah yang lebih baik; penawar kebolehubahan ialah sampel yang lebih besar.</p>
      <p>Kesilapan lazim: “sampel terlalu kecil, jadi ia berat sebelah”. Sampel rawak yang kecil itu berubah-ubah, bukan berat sebelah.</p>`,
    cam: { target: [ST.bias, -6.6, 0], az: 0, el: 3, dist: 41 }, lit: 'stripB', look: {}, scene: 'bias',
    fig: "Berbias, berubah-ubah, kedua-duanya, tiada",
  },
  {
    kicker: '3.5', title: "Pengenalan kepada reka bentuk eksperimen", sub: "unit, rawatan, faktor dan respons",
    body: `
      <p class="lede">Eksperimen sengaja melakukan sesuatu kepada subjeknya dan mengukur bagaimana mereka bertindak balas.</p>
      <p>Adakah kafein mempercepat tindak balas? ${M.EXP.n} sukarelawan masing-masing mengambil sebiji pil, menunggu, kemudian menekan kekunci apabila lampu berkelip.</p>
      <table class="data">
        <tr><th>istilah</th><th>maksud</th><th>di sini</th></tr>
        <tr><td><b>unit eksperimen</b></td><td>perkara yang dikenakan rawatan; manusia ialah <b>subjek</b></td><td>${M.EXP.n} sukarelawan itu</td></tr>
        <tr><td><b>faktor</b> (pemboleh ubah penerang)</td><td>perkara yang diubah oleh penyelidik</td><td>kafein</td></tr>
        <tr><td><b>aras</b></td><td>nilai yang ditetapkan bagi faktor</td><td>pil kafein, plasebo</td></tr>
        <tr><td><b>rawatan</b></td><td>keadaan yang diterima oleh unit: satu aras bagi setiap faktor</td><td>2 rawatan</td></tr>
        <tr><td><b>pemboleh ubah respons</b></td><td>perkara yang diukur pada setiap unit</td><td>masa tindak balas (ms)</td></tr>
      </table>
      <p>Dengan dua faktor, rawatan ialah gabungan aras kedua-duanya: kafein (ya, tidak) dan tidur (4 j, 8 j) akan menghasilkan 2 × 2 = 4 rawatan.</p>
      <p>Sukarelawan diacak kepada dua kumpulan seramai ${M.EXP.n / 2}: suatu <b>reka bentuk rawak sepenuhnya</b>. <b>Kumpulan kawalan</b> mengambil plasebo; ia menunjukkan apa yang berlaku tanpa rawatan. Min masa tindak balas: kafein ${f1(M.MCAF)} ms, plasebo ${f1(M.MPLA)} ms.</p>
      <p>Sukarelawan bukan sampel rawak daripada sesiapa: eksperimen hampir selalu menggunakan sesiapa yang bersetuju mengambil bahagian. Itu mengehadkan sejauh mana keputusan boleh diperluas (3.7).</p>`,
    cam: { target: [ST.exp, 1.8, 0], az: 0, el: 3, dist: 37 }, lit: 'units', look: {}, scene: 'exp',
    fig: "Eksperimen kafein",
  },
  {
    kicker: '3.5', title: "Prinsip reka bentuk eksperimen", sub: "perbandingan, penugasan rawak, kawalan, replikasi",
    body: `
      <p class="lede">Eksperimen yang direka bentuk dengan baik berasaskan empat prinsip.</p>
      <p><b>1. Perbandingan.</b> Sekurang-kurangnya dua rawatan, atau satu rawatan dan satu kumpulan kawalan. Masa tindak balas selepas kafein tidak bermakna tanpa masa tindak balas selepas tanpa kafein.</p>
      <p><b>2. Penugasan rawak.</b> Unit ditugaskan kepada rawatan secara kebetulan. Ia mengimbangkan pemboleh ubah lain yang mempengaruhi respons (tidur, umur, latihan) antara kumpulan, jadi perbezaan yang tinggal disebabkan oleh rawatan atau kebetulan, bukan oleh <b>pengacauan</b>.</p>
      <p><b>3. Kawalan.</b> Pastikan semua perkara lain sama bagi setiap unit: waktu yang sama, skrin yang sama, arahan yang sama. Itu menghapuskan punca variasi dan pengacauan.</p>
      <p><b>4. Replikasi.</b> Unit yang cukup dalam setiap kumpulan supaya perbezaan kebetulan antara kumpulan cenderung mengimbang. Seorang sukarelawan bagi setiap kumpulan boleh menunjukkan apa-apa sahaja.</p>
      <p><b>Plasebo dan butaan.</b> Orang bertindak balas kerana dirawat: <b>kesan plasebo</b>. <b>Plasebo</b> ialah rawatan olok-olok yang kelihatan sama dengan yang sebenar, jadi kedua-dua kumpulan menjangka perkara yang sama. Dalam eksperimen <b>buta tunggal</b>, subjek (atau pengukur mereka) tidak tahu siapa mendapat yang mana; dalam eksperimen <b>buta berganda</b>, kedua-duanya tidak tahu.</p>
      <p><b>Menerangkan penugasan rawak</b> (tugasan peperiksaan yang kerap): nomborkan sukarelawan 1 hingga ${M.EXP.n}, tulis nombor pada kepingan kertas yang serupa, campurkan dalam topi dan tarik ${M.EXP.n / 2}; mereka mendapat kafein, yang lain mendapat plasebo. Nyatakan bagaimana, dengan apa, dan siapa mendapat yang mana.</p>`,
    cam: { target: [ST.exp, 2.0, 0], az: 0, el: 3, dist: 36 }, lit: 'groups', look: {}, scene: 'exp',
    fig: "Ditugaskan melalui kocokan",
  },
  {
    kicker: '3.6', title: "Memilih reka bentuk eksperimen", sub: "reka bentuk rawak sepenuhnya dan reka bentuk blok terawak",
    body: `
      <p class="lede"><b>Reka bentuk rawak sepenuhnya</b> menugaskan semua unit kepada rawatan secara rawak. <b>Reka bentuk blok terawak</b> mula-mula mengelompokkan unit yang serupa ke dalam <b>blok</b>, kemudian menugaskan secara rawak dalam setiap blok.</p>
      <p>Peminum kopi tetap mungkin hampir tidak bertindak balas kepada satu dos lagi. Jika secara kebetulan kebanyakan mereka berada dalam kumpulan kafein, kesannya kelihatan lebih kecil. Jadi bloklah mengikut tabiat minum kopi:</p>
      <table class="data">
        <tr><th>blok</th><th>unit</th><th>kafein</th><th>plasebo</th></tr>
        <tr><td>peminum kopi</td><td>${BL_D}</td><td>${BL_D / 2}</td><td>${BL_D / 2}</td></tr>
        <tr><td>bukan peminum</td><td>${BL_N}</td><td>${BL_N / 2}</td><td>${BL_N / 2}</td></tr>
      </table>
      <p>Setiap blok ialah eksperimen rawak sepenuhnya yang kecil, dan rawatan dibandingkan dalam setiap blok. Variasi yang disebabkan oleh tabiat minum kopi dikeluarkan daripada perbandingan, jadi kesan rawatan dianggar dengan lebih tepat.</p>
      <p>Bloklah mengikut pemboleh ubah yang anda jangka mempengaruhi respons. Pemblokan bagi eksperimen sama seperti pelapisan bagi sampel: kumpulkan unit yang serupa dahulu, kemudian gunakan kebetulan dalam setiap kumpulan. Blok dibentuk sebelum penugasan rawak, dan blok bukan rawatan.</p>
      <p>“Kawal apa yang boleh, blok apa yang tidak boleh dikawal, rawakkan selebihnya.”</p>`,
    cam: { target: [ST.block, 1.5, 0], az: 0, el: 3, dist: 35 }, lit: 'blocks', look: {}, scene: 'block',
    fig: "Blok, kemudian rawakkan",
  },
  {
    kicker: '3.6', title: "Reka bentuk pasangan sepadan", sub: "blok dua orang",
    body: `
      <p class="lede"><b>Reka bentuk pasangan sepadan</b> membandingkan dua rawatan pada pasangan unit yang sangat serupa, atau pada satu unit yang menerima kedua-dua rawatan.</p>
      <p>Di sini setiap daripada ${M.PAIRS.n} sukarelawan diuji dua kali, sekali selepas setiap pil, pada hari yang berbeza. Lambungan syiling menentukan susunan: ${CAF_FIRST} mengambil kafein dahulu, ${M.PAIRS.n - CAF_FIRST} mengambil plasebo dahulu. Orang menjadi lebih pantas dengan latihan, jadi susunan tetap akan mencampurkan kesan kafein dengan kesan latihan; merawakkan susunan mengimbanginya.</p>
      <table class="data">
        <tr><th>sukarelawan</th>${M.PAIR_DATA.map((_, j) => `<td>${j + 1}</td>`).join('')}</tr>
        <tr><th>kafein</th>${M.PAIR_DATA.map(p => `<td>${p.caf}</td>`).join('')}</tr>
        <tr><th>plasebo</th>${M.PAIR_DATA.map(p => `<td>${p.pla}</td>`).join('')}</tr>
        <tr><th>beza</th>${M.PAIR_DATA.map(p => `<td>${p.d}</td>`).join('')}</tr>
      </table>
      <p>Analisis menggunakan <b>beza</b>, plasebo tolak kafein, satu bagi setiap sukarelawan: min ${f1(M.PD_MEAN)} ms, sisihan piawai ${f1(M.PD_SD)} ms. Setiap sukarelawan menjadi kawalan bagi dirinya sendiri, jadi perbezaan besar masa tindak balas antara individu tersingkir.</p>
      <p>Pasangan juga boleh terdiri daripada dua unit yang dipadankan rapat: kembar, dua separuh sebidang tanah, dua pelajar yang markahnya sama. Kemudian lambungan syiling menentukan siapa dalam pasangan itu mendapat rawatan yang mana.</p>`,
    cam: { target: [ST.pairs, 2.2, 0], az: 0, el: 3, dist: 33 }, lit: 'subjects', look: {}, scene: 'pairs',
    fig: "Setiap sukarelawan, dua kali",
  },
  {
    kicker: '3.7', title: "Inferens dan eksperimen", sub: "adakah perbezaan itu bererti secara statistik?",
    body: `
      <p class="lede">Perbezaan antara kumpulan rawatan adalah <b>signifikan secara statistik</b> apabila ia terlalu besar untuk dijelaskan secara munasabah oleh kebetulan penugasan rawak sahaja.</p>
      <p>Dalam eksperimen kafein (3.5):</p>
      <div class="eq">${tex(String.raw`\bar{x}_{\text{placebo}} - \bar{x}_{\text{caffeine}} = ${f1(M.MPLA)} - ${f1(M.MCAF)} = ${f1(M.DIFF)}\ \text{ms}`)}</div>
      <p>Walaupun kafein tidak berbuat apa-apa, kedua-dua kumpulan yang masing-masing ${M.EXP.n / 2} akan berbeza sedikit, bergantung pada siapa yang kebetulan masuk ke kumpulan mana. Berapa banyak? Andaikan setiap sukarelawan akan mempunyai masa reaksi yang sama dengan mana-mana pil. Agihkan semula ${M.EXP.n} sukarelawan secara rawak kepada dua kumpulan yang masing-masing ${M.EXP.n / 2}, dan cari perbezaan min. Lakukan ini ${M.RAND.R} kali.</p>
      <p>Kebetulan sahaja menghasilkan perbezaan daripada ${f1(R_LO)} hingga ${f1(R_HI)} ms, berpusat hampir 0; ${M.AS_BIG === 0 ? 'none' : M.AS_BIG} daripada ${M.RAND.R} sama besar dengan ${f1(M.DIFF)} ms. Jadi perbezaan sebesar ini sangat jarang berlaku secara kebetulan sahaja: ia signifikan secara statistik, dan memberikan bukti yang meyakinkan bahawa kafein memendekkan masa reaksi bagi sukarelawan seperti ini.</p>
      <p>Signifikan bermaksud “bukan kebetulan yang munasabah”, bukan “besar” atau “penting”. Perbezaan yang tidak signifikan juga tidak menunjukkan bahawa rawatan tiada kesan; kajian itu mungkin terlalu kecil untuk melihatnya.</p>`,
    cam: { target: [ST.rand, 0.4, 0], az: 0, el: 3, dist: 34 }, lit: 'randDist', look: {}, scene: 'rand',
    fig: "Apa yang dilakukan oleh kebarangkalian sahaja",
  },
  {
    kicker: '3.7', title: "Skop inferens", sub: "apa yang boleh anda simpulkan daripada reka bentuk sesuatu kajian",
    body: `
      <p class="lede">Pemilihan rawak membolehkan anda membuat generalisasi kepada populasi tempat sampel itu diambil. Penugasan rawak membolehkan anda menyimpulkan sebab dan akibat. Setiap satu mempunyai tugas sendiri.</p>
      <table class="data">
        <tr><th></th><th>penugasan rawak</th><th>tiada penugasan rawak</th></tr>
        <tr><th>pemilihan rawak</th><td>sebab dan akibat, bagi populasi</td><td>perkaitan sahaja, bagi populasi</td></tr>
        <tr><th>tiada pemilihan rawak</th><td>sebab dan akibat, bagi unit seperti yang dikaji</td><td>perkaitan sahaja, bagi yang dikaji</td></tr>
      </table>
      <p><b>Eksperimen kafein</b> (dinyalakan): sukarelawan, ditugaskan secara rawak. Kafein menyebabkan reaksi lebih pantas, tetapi hanya bagi orang seperti sukarelawan ini.</p>
      <p><b>Tinjauan lesen</b>: SRS sekolah, tiada rawatan. Perkadaran sampel menganggarkan perkadaran sekolah; tiada apa-apa tentang sebab.</p>
      <p><b>Kajian kopi yang membenarkan pelajar memilih</b> (3.2): kedua-duanya tiada. Ia menunjukkan perkaitan dalam kalangan pelajar itu, yang mungkin dijelaskan oleh tidur.</p>
      <p>Kesilapan lazim: mendakwa eksperimen rawak ke atas sukarelawan terpakai untuk semua orang; mendakwa sebab daripada tinjauan rawak yang besar. Sampel besar tidak menggantikan penugasan rawak, dan penugasan rawak tidak menggantikan pemilihan rawak.</p>`,
    cam: { target: [ST.scope + 0.2, 0.2, 0], az: 0, el: 3, dist: 40 }, lit: 'scopeAsg', look: {}, scene: 'scope',
    fig: "Pemilihan dan penugasan",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const popNow = s => { const st = M.popAt(M.clk(s, 'pop')); return Math.min(st.k, M.KPOP - 1); };
const shown = (key, s) => M.shownOf(key, M.clk(s, key));
const scopeText = {
  scopeBoth: "Sampel rawak, ditugaskan secara rawak kepada rawatan: reka bentuk yang paling kukuh. Perbezaan yang signifikan menunjukkan sebab dan akibat, dan kesimpulan itu meluas kepada populasi yang disampel.",
  scopeSel: "Sampel rawak, tiada rawatan dikenakan (tinjauan). Hasilnya boleh digeneralisasikan kepada populasi, tetapi hanya perkaitan yang ditunjukkan.",
  scopeAsg: "Sukarelawan, ditugaskan secara rawak: kebanyakan eksperimen. Perbezaan yang signifikan menunjukkan sebab dan akibat, tetapi hanya bagi unit seperti yang dalam kajian.",
  scopeNone: "Sukarelawan, kumpulan seperti sedia ada: tiada apa-apa yang rawak. Data hanya menerangkan subjek ini, dan hanya menunjukkan perkaitan.",
};
export const PLATES = {
  population: { text: `Setiap pelajar di sekolah, satu bola seorang: populasi. Bola gelap mempunyai lesen memandu. Parameter p ialah perkadarannya: ${M.COUNT}/${M.N}.`,
    facts: () => [['students', `${M.N}`], ["dengan lesen", `${M.COUNT}`], ['p', `${M.P}`]] },
  sample: { text: `${n} pelajar dalam sampel ini, pemegang lesen dahulu. Setiap set ${n} pelajar mempunyai peluang yang sama untuk dipilih.`,
    facts: s => { const k = popNow(s); return [['sample', `${k + 1}`], ["dengan lesen", `${Math.round(M.PHATS[k] * n)} of ${n}`], ['p̂', f2(M.PHATS[k])]]; } },
  dotplot: { text: "Satu titik bagi setiap p̂ sampel. Titik-titik itu bertaburan di sekitar p secara kebetulan: kebolehubahan pensampelan.", facts: () => [['samples', `${M.KPOP}`], ["min p̂", f3(M.PH_MEAN)], ["SD p̂", f3(M.PH_SD)]] },
  param: { text: "Parameter: perkadaran seluruh sekolah yang mempunyai lesen. Tetap, dan dalam praktik tidak diketahui.", facts: () => [['p', `${M.P}`]] },
  obsStudy: { text: "Pelajar memilih sendiri. Yang letih memilih kopi, jadi tidur bercampur aduk dengan kopi: pemboleh ubah pengganggu.", facts: () => [["cukup rehat, kopi", `${M.OBS_COUNTS.obs[0]} daripada 12`], ["cukup rehat, tiada", `${M.OBS_COUNTS.obs[1]} daripada 12`]] },
  expStudy: { text: "Kocokan rawak yang memilih. Tidur kira-kira seimbang antara kumpulan, jadi ia tidak dapat menjelaskan perbezaan antara kumpulan.", facts: () => [["cukup rehat, kopi", `${M.OBS_COUNTS.exp[0]} daripada 12`], ["cukup rehat, tiada", `${M.OBS_COUNTS.exp[1]} daripada 12`]] },
  srs: { text: `Pelajar dilabel 001–${M.N}, dipilih dengan membaca digit rawak tiga demi tiga, melangkau ulangan dan nombor di luar julat.`, facts: s => [['chosen', `${M.SRS_IDX.slice(0, shown('srs', s)).length} of ${n}`], ['p̂', f2(M.SRS_PHAT)]] },
  strat: { text: `SRS sebanyak ${M.STRAT_N} dalam setiap tingkatan. Pemegangan lesen berbeza ketara antara tingkatan, jadi ini menjadikan anggaran lebih stabil daripada SRS.`, facts: () => M.POP.grades.map((g, k) => [`grade ${g}`, `${M.STRAT[k].filter(i => M.LIC[i]).length} daripada ${M.STRAT_N} mempunyai lesen`]) },
  cluster: { text: `${M.CLUSTER.take} kumpulan penasihat dipilih secara rawak dan setiap pelajar di dalamnya diambil. Setiap kumpulan mempunyai dua pelajar daripada setiap tingkatan, jadi setiap satu ialah salinan kecil sekolah.`, facts: () => [['groups', M.CL_GROUPS.map(g => g + 1).join(', ')], ['students', `${M.CL_IDX.length}`], ['p̂', f3(M.CL_PHAT)]] },
  sys: { text: `Permulaan rawak antara ${M.SYS.k} yang pertama, kemudian setiap pelajar ke-${M.SYS.k} dalam senarai.`, facts: () => [['start', `${M.SYS.start}`], ['k', `${M.SYS.k}`], ['p̂', f2(M.SYS_PHAT)]] },
  frame: { text: "Senarai tempat sampel diambil. Tingkatan 9 tiada dalam senarai: liputan kurang. Mereka tidak akan dapat dipilih, dan sedikit sahaja yang memandu.", facts: () => [["dalam senarai", `${M.FRAME.length} of ${M.N}`], ["bahagian yang mempunyai lesen", f3(M.P_FRAME)], ["seluruh sekolah", `${M.P}`]] },
  stripA: { text: "Sampel 20 daripada seluruh sekolah: berpusat pada p (saksama), tetapi bertaburan.", facts: () => [["min p̂", f3(SA.m)], ['SD', f3(SA.s)]] },
  stripB: { text: "Sampel 20 daripada senarai portal: berpusat terlalu tinggi. Pincang: setiap sampel tersasar dengan cara yang sama.", facts: () => [["min p̂", f3(SB.m)], ['SD', f3(SB.s)], ["bahagian senarai", f3(M.P_FRAME)]] },
  stripC: { text: "Sampel 80 daripada seluruh sekolah: masih berpusat pada p, dan kurang bertaburan. Sampel rawak yang lebih besar mengurangkan kebolehubahan, bukan pincang.", facts: () => [["min p̂", f3(SC.m)], ['SD', f3(SC.s)]] },
  biasParam: { text: "Parameter yang cuba dicapai oleh sampel.", facts: () => [['p', `${M.P}`]] },
  units: { text: `Unit eksperimen: ${M.EXP.n} sukarelawan. Setiap seorang ditugaskan rawatan secara rawak dan diukur.`, facts: () => [['subjects', `${M.EXP.n}`], ['caffeine', `${M.EXP.n / 2}`], ['placebo', `${M.EXP.n / 2}`]] },
  groups: { text: "Dua kumpulan rawatan, dibentuk melalui kocokan rawak. Kumpulan plasebo ialah kumpulan kawalan.", facts: () => [['treatments', "kafein, plasebo"], ["unit dalam setiap kumpulan", `${M.EXP.n / 2}`]] },
  responses: { text: "Pemboleh ubah sambutan, masa reaksi, bagi setiap sukarelawan, mengikut kumpulan; garis ialah min kumpulan.", facts: () => [["min kafein", `${f1(M.MCAF)} ms`], ["min plasebo", `${f1(M.MPLA)} ms`], ['difference', `${f1(M.DIFF)} ms`]] },
  blocks: { text: "Sukarelawan disusun dahulu mengikut tabiat kopi (gelap: peminum tetap), kemudian dipecahkan secara rawak dalam setiap blok: kiri kafein, kanan plasebo.", facts: () => [["peminum kopi", `${BL_D / 2} + ${BL_D / 2}`], ['non-drinkers', `${BL_N / 2} + ${BL_N / 2}`]] },
  subjects: { text: "Setiap lajur ialah seorang sukarelawan, diuji dua kali. Merah: kafein, biru: plasebo. Lambungan syiling menentukan susunan.", facts: () => [["kafein dahulu", `${CAF_FIRST}`], ["plasebo dahulu", `${M.PAIRS.n - CAF_FIRST}`]] },
  pdiffs: { text: "Masa plasebo tolak masa kafein bagi setiap sukarelawan. Kebanyakannya positif: lebih pantas dengan kafein.", facts: () => [["beza min", `${f1(M.PD_MEAN)} ms`], ['SD', `${f1(M.PD_SD)} ms`]] },
  shuffle: { text: "24 masa reaksi, tidak berubah, diagihkan semula secara rawak kepada dua kumpulan yang masing-masing 12 (merah dan biru). Garis ialah min kedua-dua kumpulan.", facts: s => { const st = M.randAt(M.clk(s, 'rand')); return [['reshuffle', st.held ? "seperti yang ditugaskan" : `${Math.min(st.k, M.RAND.R - 1) + 1}`]]; } },
  randDist: { text: "Perbezaan min yang dihasilkan oleh kebetulan sahaja, satu titik bagi setiap kocokan semula. Berpusat hampir 0.", facts: () => [['reshuffles', `${M.RAND.R}`], ['range', `${f1(R_LO)} hingga ${f1(R_HI)} ms`], ["sebesar yang dicerap", `${M.AS_BIG}`]] },
  observed: { text: "Perbezaan yang sebenarnya ditemui oleh eksperimen. Melebihi hampir semua yang dihasilkan oleh kebetulan sahaja: signifikan secara statistik.", facts: () => [['observed', `${f1(M.DIFF)} ms`]] },
  ...Object.fromEntries(M.SCOPE.map(c => [c.key, { text: scopeText[c.key], facts: () => [["membuat generalisasi kepada populasi", c.sel ? 'yes' : 'no'], ["sebab dan akibat", c.asg ? 'yes' : 'no']] }])),
};
