// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const day = s => M.cycDay(s.c);

export const PAGES = [
  {
    kicker: "Bab 12", title: "Penghasilan semula", sub: "menghasilkan organisma baharu, secara seksual dan aseksual",
    body: `
      <p class="lede">Setiap organisma yang hidup berasal daripada rangkaian nenek moyang yang tidak terputus, yang masing-masing berjaya membiak. Bab ini tentang bagaimana ia berlaku.</p>
      <p>Dalam rajah, sperma (biru) berenang ke arah sel telur (merah). Hanya satu yang akan mensenyawakannya, dan sel yang terhasil membawa satu set kromosom daripada setiap ibu bapa.</p>
      <p>Bab ini bermula dengan sebab pembiakan seksual memerlukan <b>meiosis</b>, kemudian sistem pembiakan manusia, sel telur dan sperma, serta hormon yang mengawal <b>kitar haid</b>. Kemudian persenyawaan dan IVF, dan kisah yang sama dalam tumbuhan berbunga: pendebungaan, persenyawaan, biji benih dan percambahan. Dua halaman HL menutup bab ini: hormon kehamilan, dan suap balik positif yang menggerakkan kelahiran.</p>`,
    cam: { target: [ST.open + 0.3, 0.2, 0], az: 8, el: 10, dist: 30 }, lit: 'sperm', look: {}, scene: 'open',
    fig: "Sperma berenang ke arah ovum",
  },
  {
    kicker: "D3.1 · IB Biologi", title: "Pembiakan seks dan pembiakan aseks", sub: "satu induk atau dua",
    body: `
      <p class="lede">Dalam pembiakan <b>aseksual</b>, satu induk menghasilkan anak melalui mitosis, jadi anak itu serupa secara genetik dengan induknya dan sesama sendiri: <b>klon</b>. Dalam pembiakan <b>seksual</b>, dua gamet bercantum, dan anak berbeza daripada kedua-dua induk dan sesama sendiri.</p>
      <table class="data">
        <tr><th></th><th>aseksual</th><th>seksual</th></tr>
        <tr><td>induk</td><td>satu</td><td>biasanya dua</td></tr>
        <tr><td>pembahagian sel</td><td>mitosis</td><td>meiosis untuk membuat gamet</td></tr>
        <tr><td>anak</td><td>serupa</td><td>pelbagai secara genetik</td></tr>
        <tr><td>kelajuan</td><td>cepat: setiap individu boleh membiak</td><td>lebih perlahan: perlukan pasangan, dan hanya separuh menghasilkan anak secara langsung</td></tr>
      </table>
      <p>Pembiakan aseksual pantas dan tidak memerlukan pasangan, dan organisma yang sesuai dengan tempat yang stabil mewariskan kesesuaian itu tanpa berubah. Contoh: bakteria membahagi, yis bertunas, stolon strawberi, afid pada musim panas.</p>
      <p>Pembiakan seksual lebih perlahan dan lebih mahal, tetapi <b>variasi</b> yang dihasilkannya bermakna sesetengah anak mungkin terselamat daripada perubahan persekitaran, seperti penyakit baharu, yang akan membunuh populasi klon. Itulah penjelasan lazim mengapa ia begitu biasa.</p>`,
    cam: { target: [ST.modes + 0.25, 0.4, 0], az: 0, el: 8, dist: 35 }, lit: 'sexual', look: {}, scene: 'modes',
    fig: "Klon dan campuran baharu",
  },
  {
    kicker: "D3.1 · IB Biologi", title: "Meiosis dalam pembiakan seks", sub: "mengurangkan separuh bilangan kromosom",
    body: `
      <p class="lede">Jika dua sel diploid hanya bercantum, bilangan kromosom akan berganda pada setiap generasi. <b>Meiosis</b> menghalang itu: ia mengurangkan bilangan separuh, jadi gamet bersifat <b>haploid</b> dan persenyawaan memulihkan bilangan diploid.</p>
      <div class="eq">${tex(String.raw`\underbrace{n}_{\text{egg}} + \underbrace{n}_{\text{sperm}} = \underbrace{2n}_{\text{zygote}}\qquad n = ${M.HUMAN.n}\ \text{in humans}`)}</div>
      <p>Dalam rajah, sel dengan ${M.MEI.pairs} pasang <b>kromosom homolog</b> (merah daripada ibu, biru daripada bapa) membahagi dua kali:</p>
      <ul>
        <li><b>Meiosis I</b>: homolog berpasangan dan bertukar segmen (<b>pindah silang</b>), kemudian pasangan berpisah. Setiap pasangan tersusun secara bebas daripada yang lain, jadi homolog mana yang pergi ke sel mana adalah rawak: <b>penyusunan bebas</b>.</li>
        <li><b>Meiosis II</b>: kromatid adik-beradik bagi setiap kromosom berpisah, menghasilkan empat sel haploid.</li>
      </ul>
      <p>Penyusunan bebas sahaja memberi 2<sup>n</sup> jenis gamet. Bagi manusia:</p>
      <div class="eq">${tex(String.raw`2^{${M.HUMAN.n}} = ${big(M.COMBOS).replace(/,/g, '{,}')}`)}</div>
      <p>dan dua ibu bapa boleh menghasilkan kira-kira ${f(M.ZYGOTES / 1e13, 1)} × 10<sup>13</sup> zigot berbeza, sebelum pindah silang menambah lagi. Persenyawaan rawak, iaitu sperma mana bertemu sel telur mana, melipatgandakan kepelbagaian sekali lagi.</p>`,
    cam: { target: [ST.meiosis, 0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'homologs', look: {}, scene: 'meiosis',
    fig: "Meiosis: dua pasang homolog",
  },
  {
    kicker: "D3.1 · IB Biologi", title: "Sistem pembiakan lelaki", sub: "menghasilkan sperma dan menyampaikannya",
    body: `
      <p class="lede">Sistem lelaki menghasilkan sperma dalam bilangan yang besar, menyimpannya, menambah bendalir kepadanya dan menghantarnya ke dalam sistem perempuan.</p>
      <table class="data">
        <tr><th>bahagian</th><th>fungsi</th></tr>
        <tr><td>testis</td><td>menghasilkan sperma melalui meiosis dalam tubulnya, dan merembeskan testosteron</td></tr>
        <tr><td>skrotum</td><td>menahan testis di luar badan, kira-kira ${f(M.SCROTUM.body - M.SCROTUM.testes, 1)} °C lebih sejuk, yang diperlukan untuk penghasilan sperma</td></tr>
        <tr><td>epididimis</td><td>tiub berlingkar tempat sperma matang dan disimpan</td></tr>
        <tr><td>duktus sperma</td><td>membawa sperma ke uretra semasa ejakulasi</td></tr>
        <tr><td>vesikel semen dan prostat</td><td>menambah bendalir: fruktosa untuk tenaga, mukus, dan alkali yang meneutralkan asid faraj; sperma serta bendalir ialah <b>semen</b></td></tr>
        <tr><td>uretra dan zakar</td><td>membawa semen (dan, pada masa lain, air kencing) keluar daripada badan</td></tr>
      </table>
      <p>Dalam rajah, sperma meninggalkan testis, melalui epididimis dan duktus sperma, mengumpul bendalir di tempat duktus bertemu uretra, dan keluar melalui zakar.</p>
      <p><b>Testosteron</b>, daripada testis, memulakan perkembangan sistem lelaki sebelum lahir, menyebabkan perubahan akil baligh dan mengekalkan penghasilan sperma.</p>`,
    cam: { target: [ST.male + 0.1, -0.2, 0], az: 0, el: 6, dist: 30 }, lit: 'testis', look: {}, scene: 'male',
    fig: "Sistem pembiakan lelaki",
  },
  {
    kicker: "D3.1 · IB Biologi", title: "Sistem pembiakan perempuan", sub: "ovum, dan tempat untuk embrio membesar",
    body: `
      <p class="lede">Sistem perempuan melepaskan sel telur, menerima sperma, dan jika sel telur disenyawakan, ia melindungi dan memberi makan embrio selama sembilan bulan.</p>
      <table class="data">
        <tr><th>bahagian</th><th>fungsi</th></tr>
        <tr><td>ovari</td><td>folikel matang di situ; satu melepaskan sel telur setiap kitar; merembeskan estradiol dan progesteron</td></tr>
        <tr><td>oviduk</td><td>menangkap sel telur dan menggerakkannya ke uterus dengan silia dan otot; persenyawaan berlaku di sini</td></tr>
        <tr><td>uterus</td><td>dinding berotot tebal mengelilingi lapisan, <b>endometrium</b>, tempat embrio tertanam</td></tr>
        <tr><td>serviks</td><td>leher uterus; menahan fetus sehingga lahir</td></tr>
        <tr><td>faraj</td><td>menerima zakar dan sperma; saluran kelahiran</td></tr>
      </table>
      <p>Dalam rajah, folikel di ovari kanan membengkak dan pecah (<b>ovulasi</b>), sel telur disapu ke dalam oviduk, dan baki folikel menjadi <b>korpus luteum</b>.</p>
      <p>Seorang bayi perempuan lahir dengan semua sel telur yang akan dimilikinya, kira-kira sejuta, sebagai sel yang separuh jalan dalam meiosis. Ovulasi dari kira-kira umur ${M.OVULATIONS.from} hingga ${M.OVULATIONS.to}, kira-kira sekali setiap ${M.CYCLE_DAYS} hari, melepaskan paling banyak:</p>
      <div class="eq">${tex(String.raw`\frac{(${M.OVULATIONS.to} - ${M.OVULATIONS.from}) \times 365.25}{${M.CYCLE_DAYS}} \approx ${M.LIFETIME_EGGS}\ \text{eggs}`)}</div>`,
    cam: { target: [ST.female, -0.4, 0], az: 0, el: 6, dist: 33 }, lit: 'ovary', look: {}, scene: 'female',
    fig: "Sistem pembiakan perempuan",
  },
  {
    kicker: "D3.1 · IB Biologi", title: "Ovum dan sperma", sub: "dua gamet yang sangat berbeza",
    body: `
      <p class="lede">Kedua-dua gamet haploid, tetapi dibina untuk tugas bertentangan: sel telur membawa makanan dan kekal di tempatnya, sperma hampir tidak membawa apa-apa dan berenang.</p>
      <table class="data">
        <tr><th></th><th>sel telur</th><th>sperma</th></tr>
        <tr><td>saiz</td><td>kira-kira ${M.EGG.d} µm lebar</td><td>kira-kira ${M.SPERM.length} µm panjang, kepala ${M.SPERM.head[0]} µm</td></tr>
        <tr><td>bilangan</td><td>biasanya satu setiap kitar</td><td>berpuluh juta dalam setiap ejakulasi</td></tr>
        <tr><td>pergerakan</td><td>digerakkan oleh oviduk</td><td>berenang dengan flagelumnya</td></tr>
        <tr><td>ciri khas</td><td>sitoplasma dengan simpanan makanan, granul kortikal, zona pelusida, sel folikel</td><td>akrosom berenzim, bahagian tengah bermitokondria, sedikit sitoplasma</td></tr>
      </table>
      <p>Anggap sel telur sebagai sfera dan kepala sperma sebagai elipsoid ${M.SPERM.head[0]} × ${M.SPERM.head[1]} × ${M.SPERM.head[1]} µm:</p>
      <div class="eq">${tex(String.raw`\frac{V_{\text{egg}}}{V_{\text{head}}} = \frac{\tfrac43\pi(${M.EGG.d / 2})^3}{\tfrac43\pi(${M.SPERM.head[0] / 2})(${M.SPERM.head[1] / 2})^2} \approx ${big(M.VOL_RATIO).replace(/,/g, '{,}')}`)}</div>
      <p>Hampir semua sitoplasma dan organel zigot, termasuk mitokondrianya, oleh itu datang daripada sel telur. Sperma menyumbang nukleusnya dan sentriol yang menyusun pembahagian pertama.</p>`,
    cam: { target: [ST.gametes, 0.2, 0], az: 0, el: 6, dist: 35 }, lit: 'acrosome', look: {}, scene: 'gametes',
    fig: "Sel telur, dan sperma mengikut skala serta dibesarkan",
  },
  {
    kicker: "D3.1 · IB Biologi", title: "Kitar haid", sub: "empat hormon, satu kitar",
    body: `
      <p class="lede">Kira-kira setiap ${M.CYCLE_DAYS} hari ovari mematangkan dan melepaskan sel telur, dan uterus menyediakan lapisannya untuk menerima embrio. Empat hormon menyelaraskan kedua-duanya.</p>
      <table class="data">
        <tr><th>hormon</th><th>daripada</th><th>kesan</th></tr>
        ${M.HORMONES.map(([h, from, eff]) => `<tr><td>${h}</td><td>${from}</td><td>${eff}</td></tr>`).join('')}
      </table>
      <ul>
        <li><b>Haid</b> (hari 0–5): endometrium gugur. FSH sedang meningkat.</li>
        <li><b>Fasa folikel</b>: FSH menyebabkan folikel tumbuh; folikel merembeskan estradiol, yang membina semula endometrium.</li>
        <li><b>Ovulasi</b> (kira-kira hari ${M.OVULATION_DAY}): estradiol tinggi mencetuskan lonjakan LH (dan FSH), dan folikel melepaskan sel telurnya.</li>
        <li><b>Fasa luteal</b>: korpus luteum merembeskan progesteron, yang mengekalkan endometrium tebal. Jika tiada embrio tertanam, korpus luteum merosot, progesteron menurun, dan haid bermula semula.</li>
      </ul>
      <p>Lengkung dalam rajah ialah paras relatif, dilukis sebagai ilustrasi; paras sebenar berbeza antara individu dan antara kitar.</p>`,
    cam: { target: [ST.cycle, -0.4, 0], az: 0, el: 3, dist: 35 }, lit: 'lhc', look: {}, scene: 'cycle',
    fig: "Hormon dan endometrium sepanjang satu kitar",
  },
  {
    kicker: "D3.1 · IB Biologi", title: "Suap balik dalam kitar haid", sub: "negatif, kemudian positif, kemudian negatif",
    body: `
      <p class="lede">Kitar ini berjalan sendiri kerana hormon ovari memberi suap balik kepada pituitari yang mengawal ovari.</p>
      <p>Hipotalamus merembeskan GnRH, yang menyebabkan pituitari anterior melepaskan FSH dan LH. Hormon ini sampai ke ovari melalui darah.</p>
      <table class="data">
        <tr><th>hari</th><th>hormon</th><th>suap balik</th><th>hasil</th></tr>
        <tr><td>0–11</td><td>estradiol (rendah)</td><td>negatif</td><td>FSH ditahan rendah, jadi biasanya hanya satu folikel matang</td></tr>
        <tr><td>11–14</td><td>estradiol (tinggi)</td><td>positif</td><td>lonjakan LH, kemudian ovulasi</td></tr>
        <tr><td>14–28</td><td>progesteron</td><td>negatif</td><td>FSH dan LH kekal rendah: tiada folikel baharu sementara lapisan menunggu embrio</td></tr>
      </table>
      <p><b>Suap balik negatif</b> mengekalkan paras yang mantap: kenaikan menyebabkan gerak balas yang menurunkannya. <b>Suap balik positif</b> menguatkan perubahan, jadi ia menghasilkan peristiwa mengejut, seperti lonjakan LH, dan mesti ditamatkan oleh sesuatu yang lain; di sini, ovulasi itu sendiri.</p>
      <p>Apabila korpus luteum mati, progesteron menurun, perencatan ditarik balik, FSH meningkat, dan kitar seterusnya bermula.</p>`,
    cam: { target: [ST.feedback + 0.4, 0.0, 0], az: 0, el: 6, dist: 31 }, lit: 'feedbackarrow', look: {}, scene: 'feedback',
    fig: "Suap balik hormon sepanjang kitar",
  },
  {
    kicker: "D3.1 · IB Biologi", title: "Persenyawaan", sub: "satu sperma, satu ovum",
    body: `
      <p class="lede">Persenyawaan ialah percantuman sperma dan sel telur. Pada manusia ia berlaku dalam oviduk, biasanya dalam masa sehari selepas ovulasi.</p>
      <table class="data">
        <tr><th>langkah</th><th></th></tr>
        ${M.FERT_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Sperma berkumpul mengelilingi sel telur. Apabila satu mengikat zona pelusida, <b>akrosom</b>nya melepaskan enzim yang mencerna satu laluan. Membran sperma kemudian bercantum dengan membran sel telur, dan nukleusnya masuk.</p>
      <p><b>Polispermi</b>, kemasukan sperma kedua, akan menghasilkan zigot dengan tiga set kromosom, yang tidak dapat berkembang dengan normal. <b>Tindak balas kortikal</b> menghalangnya: granul kortikal melepaskan kandungannya melalui eksositosis, dan enzim daripadanya mengubah zona pelusida supaya tiada sperma lain boleh mengikat atau melaluinya.</p>
      <p>Sel telur kemudian melengkapkan meiosis II. Pada manusia, kedua-dua nukleus tidak bercantum terus: membrannya runtuh dan kedua-dua set kromosom bergabung pada gelendong mitosis pertama, menjadikan zigot diploid.</p>`,
    cam: { target: [ST.fert + 0.2, 0.2, 0], az: 0, el: 6, dist: 32 }, lit: 'fzona', look: {}, scene: 'fert',
    fig: "Persenyawaan dan tindak balas kortikal",
  },
  {
    kicker: "D3.1 · IB Biologi", title: "Persenyawaan in vitro", sub: "persenyawaan di luar badan",
    body: `
      <p class="lede"><b>IVF</b> merawat ketidaksuburan dengan menemukan sel telur dan sperma dalam piring ("in vitro", dalam kaca) dan meletakkan embrio dalam uterus.</p>
      <ol>
        <li><b>Regulasi turun</b>: ubat menghentikan kitar wanita itu sendiri, supaya masanya dapat dikawal.</li>
        <li><b>Superovulasi</b>: suntikan FSH menyebabkan banyak folikel matang serentak; suntikan hCG (yang bertindak seperti LH) melengkapkan kematangannya.</li>
        <li>Sel telur dikutip daripada folikel dengan jarum halus.</li>
        <li>Sel telur dicampur dengan sperma, atau satu sperma disuntik ke dalam setiap sel telur (ICSI).</li>
        <li>Embrio tumbuh dalam kultur selama beberapa hari; satu, kadangkala dua, diletakkan dalam uterus, dengan progesteron untuk menyokong lapisan.</li>
      </ol>
      <p>Tidak setiap sel telur berjaya. Dalam satu kitar ilustrasi:</p>
      <table class="data">
        <tr><th>peringkat</th><th>bilangan</th></tr>
        ${M.IVF_STAGES.map(([s, n]) => `<tr><td>${s}</td><td>${n}</td></tr>`).join('')}
      </table>
      <p>Jadi ${M.IVF.fertilized} daripada ${M.IVF.mature} sel telur matang, ${Math.round(M.IVF.fertilized / M.IVF.mature * 100)}%, disenyawakan, dan separuh daripadanya sampai ke hari 5. Embrio lebihan boleh dibekukan untuk percubaan kemudian.</p>`,
    cam: { target: [ST.ivf - 0.2, -0.5, 0], az: 0, el: 16, dist: 33 }, lit: 'ivfbars', look: {}, scene: 'ivf',
    fig: "Dari ovum kepada embrio dalam satu kitar IVF",
  },
  {
    kicker: "D3.1 · IB Biologi", title: "Bunga dan pendebungaan", sub: "pembiakan seks dalam tumbuhan berbunga",
    body: `
      <p class="lede">Bunga ialah organ pembiakan tumbuhan. Kebanyakannya mempunyai kedua-dua bahagian: <b>stamen</b> (jantan), setiap satu anter pada filamen, dan <b>karpel</b> (betina): stigma, stilus dan ovari dengan ovulnya.</p>
      <p><b>Pendebungaan</b> ialah pemindahan debunga daripada anter ke stigma, biasanya oleh serangga atau angin. Bunga yang didebungakan serangga mempunyai kelopak terang, bau dan nektar; yang didebungakan angin kecil dan kusam, dengan stigma berbulu dan debunga ringan yang dihasilkan dalam jumlah besar.</p>
      <p>Dalam rajah, butir debunga (biru) daripada tumbuhan lain mendarat pada stigma (merah) dan menumbuhkan <b>tiub debunga</b> ke bawah stilus. Tiub itu membawa nukleus gamet jantan ke ovul, tempat ia mensenyawakan gamet betina. Ovul kemudian menjadi biji benih dan ovari menjadi buah.</p>
      <p><b>Pendebungaan sendiri</b> (debunga ke atas stigma tumbuhan yang sama) boleh diharap tetapi menghasilkan anak sebaka dengan sedikit variasi. <b>Pendebungaan silang</b> (debunga daripada tumbuhan lain) mencampurkan gen. Banyak tumbuhan menghalang pendebungaan sendiri: anter dan stigma matang pada masa berbeza, bunga jantan dan betina berada pada tumbuhan berasingan, atau gen untuk <b>ketakserasian sendiri</b> menghalang tiub debunga tumbuh pada stigma tumbuhan yang sama.</p>`,
    cam: { target: [ST.flower - 0.3, 0.2, 0], az: 0, el: 6, dist: 31 }, lit: 'stigma', look: {}, scene: 'flower',
    fig: "Pendebungaan dan tiub debunga",
  },
  {
    kicker: "D3.1 · IB Biologi", title: "Biji benih: serakan dan percambahan", sub: "daripada ovul kepada anak benih",
    body: `
      <p class="lede">Biji benih ialah tumbuhan embrio dengan simpanan makanan, di dalam salutan keras, iaitu <b>testa</b>. Ia boleh menunggu, dorman, sehingga keadaan sesuai untuk tumbuh.</p>
      <p><b>Penyebaran</b> menyebarkan biji benih jauh daripada induk, supaya anak benih tidak bersaing dengannya atau sesama sendiri, dan spesies dapat sampai ke tempat baharu. Buah disesuaikan untuknya: sayap atau payung terjun untuk angin (seperti dalam rajah), cangkuk yang tersangkut pada bulu, buah berisi yang dimakan haiwan dan bijinya keluar dalam najis, polong yang pecah terbuka.</p>
      <p><b>Percambahan</b> memerlukan air, oksigen dan suhu yang sesuai (sesetengah biji juga memerlukan cahaya, atau tempoh sejuk dahulu). Air diserap dahulu; ia mengaktifkan embrio, yang menghasilkan hormon giberelin, yang mencetuskan pembuatan amilase. Amilase mencerna kanji dalam kotiledon menjadi maltosa, yang membekalkan respirasi aerobik dan pertumbuhan. <b>Radikel</b> tumbuh dahulu, ke bawah; kemudian <b>plumul</b> tumbuh ke atas menuju cahaya dan daun pertama terbuka.</p>
      <p>Contoh penyelesaian: dalam satu ujian kelas, ${M.GERM.germinated} daripada ${M.GERM.sown} biji benih bercambah.</p>
      <div class="eq">${tex(String.raw`\frac{${M.GERM.germinated}}{${M.GERM.sown}} \times 100 = ${f(M.GERM_PCT, 1)}\%`)}</div>`,
    cam: { target: [ST.seed + 0.3, 0.3, 0], az: 0, el: 6, dist: 33 }, lit: 'radicle', look: {}, scene: 'seed',
    fig: "Sebiji benih bercambah; sebiji buah bersayap",
  },
  {
    kicker: "D3.1 · IB Biologi HL", title: "Hormon semasa kehamilan", sub: "hCG, kemudian plasenta",
    body: `
      <p class="lede">Jika embrio tertanam, korpus luteum tidak boleh mati, kalau tidak progesteron akan menurun dan endometrium, bersama embrio, akan gugur.</p>
      <p>Embrio menghalang itu: sel luarnya merembeskan <b>hCG</b> (gonadotropin korionik manusia) dari kira-kira seminggu selepas persenyawaan. hCG bertindak seperti LH dan memastikan korpus luteum terus merembeskan progesteron dan estrogen. hCG masuk ke dalam air kencing, itulah yang dikesan oleh ujian kehamilan.</p>
      <p>hCG memuncak sekitar minggu ${M.PREG.hcgPeak} (dikira daripada haid terakhir) dan kemudian menurun. Menjelang minggu ${M.PREG.shift[0]}–${M.PREG.shift[1]}, <b>plasenta</b> telah mengambil alih penghasilan progesteron dan estrogen, dan korpus luteum tidak lagi diperlukan.</p>
      <ul>
        <li><b>Progesteron</b> mengekalkan endometrium di tempatnya, menghalang otot uterus berkontraksi, dan, bersama estrogen, merencat FSH dan LH, jadi tiada lagi sel telur dilepaskan.</li>
        <li><b>Estrogen</b> merangsang pertumbuhan otot uterus dan kelenjar susu di payudara, dan menjelang akhir menjadikan uterus lebih peka kepada oksitosin.</li>
      </ul>
      <p>Paras dalam rajah ialah relatif dan ilustrasi.</p>`,
    cam: { target: [ST.preg, -0.2, 0], az: 0, el: 3, dist: 32 }, lit: 'hcgc', look: {}, scene: 'preg',
    fig: "Aras hormon sepanjang 40 minggu",
  },
  {
    kicker: "D3.1 · IB Biologi HL", title: "Kelahiran dan suap balik positif", sub: "oksitosin",
    body: `
      <p class="lede">Kelahiran digerakkan oleh <b>suap balik positif</b>: setiap kontraksi uterus menyebabkan kontraksi yang lebih kuat, sehingga bayi dilahirkan.</p>
      <ol>
        <li>Menjelang cukup bulan, kekangan progesteron pada uterus melemah dan estrogen telah menjadikannya peka kepada oksitosin.</li>
        <li>Kepala fetus menekan serviks, meregangkannya. Reseptor regangan di situ menghantar impuls saraf ke hipotalamus.</li>
        <li><b>Pituitari posterior</b> melepaskan <b>oksitosin</b> ke dalam darah.</li>
        <li>Oksitosin menyebabkan otot licin dinding uterus berkontraksi, menolak kepala lebih kuat pada serviks.</li>
        <li>Regangan lebih banyak menghasilkan oksitosin lebih banyak, dan kontraksi yang lebih kuat dan lebih kerap.</li>
      </ol>
      <p>Dalam rajah, setiap pusingan menjadikan kontraksi ${M.BIRTH.gain} kali lebih kuat (nombor ilustrasi), jadi selepas k pusingan ia ialah ${M.BIRTH.gain}<sup>k</sup> kali yang pertama:</p>
      <div class="eq">${tex(String.raw`${M.BIRTH.gain}^{${M.BIRTH.rounds - 1}} = ${f(M.strength(M.BIRTH.rounds - 1), 2)}`)}</div>
      <p>Suap balik positif tidak dapat mengekalkan apa-apa secara mantap; ia berjalan sehingga sesuatu menamatkannya. Di sini itulah kelahiran itu sendiri: setelah bayi keluar, serviks tidak lagi diregangkan, impuls berhenti dan oksitosin menurun.</p>`,
    cam: { target: [ST.birth + 0.6, 0.2, 0], az: 0, el: 6, dist: 35 }, lit: 'oxyt', look: {}, scene: 'birth',
    fig: "Gelung suap balik oksitosin",
  },
];

const cyc = s => [['day', f(day(s), 0)], ['phase', M.phaseOf(day(s))]];
export const PLATES = {
  egg: { text: "Sel telur: sel haploid besar dengan simpanan makanan, di dalam zona pelusida.", facts: () => [['diameter', `kira-kira ${M.EGG.d} µm`]] },
  sperm: { text: "Sperma: sel haploid kecil yang berenang dengan flagelum yang berdenyut. Banyak sampai ke sel telur; satu mensenyawakannya.", facts: () => [['length', `kira-kira ${M.SPERM.length} µm`]] },
  asexual: { text: "Pembiakan aseksual: satu induk membahagi secara mitosis. Anak membawa kromosom yang sama tepat: klon.", facts: s => [['now', M.modeStep(s.c)]] },
  sexual: { text: "Pembiakan seksual: dua induk, masing-masing memberi satu set kromosom melalui gamet.", facts: s => [['now', M.modeStep(s.c)]] },
  gametes: { text: "Gamet: sel haploid yang dibuat melalui meiosis, satu set kromosom setiap satu.", facts: () => [] },
  offspring: { text: "Anak: satu set daripada setiap induk, jadi ia tidak serupa dengan kedua-duanya.", facts: () => [] },
  meicell: { text: "Sel yang membahagi: satu sel diploid, kemudian dua sel selepas meiosis I, kemudian empat sel haploid selepas meiosis II.", facts: s => [['now', M.meiStep(s.c)]] },
  homologs: { text: "Kromosom: dua pasang homolog, satu panjang dan satu pendek, satu daripada setiap pasang datang daripada setiap induk. Setiap satu terdiri daripada dua kromatid adik-beradik.", facts: s => [['now', M.meiStep(s.c)], ["jenis gamet (n = 2)", `${M.combos(M.MEI.pairs)}`]] },
  bladder: { text: "Pundi kencing menyimpan air kencing. Uretra yang keluar daripadanya dikongsi dengan sistem pembiakan.", facts: () => [] },
  scrotum: { text: "Skrotum menahan testis di luar rongga badan, sedikit lebih sejuk daripada badan.", facts: () => [['testes', `kira-kira ${M.SCROTUM.testes} °C`], ['body', `${M.SCROTUM.body} °C`]] },
  testis: { text: "Testis: sperma dihasilkan melalui meiosis dalam tubulnya; sel di antara tubul merembeskan testosteron.", facts: () => [] },
  epididymis: { text: "Epididimis: tiub panjang berlingkar tempat sperma matang, memperoleh keupayaan berenang, dan disimpan.", facts: () => [] },
  spermduct: { text: "Duktus sperma (vas deferens): tiub berotot yang menggerakkan sperma ke uretra semasa ejakulasi.", facts: () => [] },
  vesicle: { text: "Vesikel semen: merembeskan bendalir kaya fruktosa, yang digunakan sperma untuk respirasi.", facts: () => [] },
  prostate: { text: "Kelenjar prostat: menambah bendalir beralkali yang membantu meneutralkan asid faraj.", facts: () => [] },
  urethra: { text: "Uretra melalui zakar, membawa semen keluar daripada badan.", facts: () => [] },
  msperm: { text: "Sperma pada laluannya: testis, epididimis, duktus sperma, uretra.", facts: () => [] },
  uterus: { text: "Uterus: dinding tebal otot licin mengelilingi lapisan, endometrium.", facts: () => [] },
  endometrium: { text: "Endometrium: lapisan yang kaya dengan salur darah. Ia menebal setiap kitar dan gugur semasa haid jika tiada embrio tertanam.", facts: () => [['thickness', `kira-kira ${M.ENDO.low}–${M.ENDO.high} mm (ilustrasi)`]] },
  cervix: { text: "Serviks: cincin otot di leher uterus.", facts: () => [] },
  vagina: { text: "Faraj: tiub berotot daripada serviks ke luar.", facts: () => [] },
  oviduct: { text: "Oviduk: fimbrianya menangkap sel telur; silia dan otot menggerakkannya ke arah uterus. Persenyawaan berlaku di sini.", facts: () => [] },
  ovary: { text: "Ovari: folikel matang dan melepaskan sel telurnya; folikel itu kemudian menjadi korpus luteum.", facts: () => [["ovum yang dibebaskan sepanjang hayat", `paling banyak kira-kira ${M.LIFETIME_EGGS}`]] },
  fegg: { text: "Sel telur, dilepaskan semasa ovulasi, bergerak menuruni oviduk.", facts: () => [] },
  egg2: { text: "Sel telur: sitoplasmanya mengandungi simpanan makanan dan kebanyakan organel yang dimiliki embrio pada permulaan.", facts: () => [['diameter', `kira-kira ${M.EGG.d} µm`], ["isi padu berbanding kepala sperma", `kira-kira ${big(M.VOL_RATIO)}×`]] },
  eggnuc: { text: "Nukleus haploid sel telur: 23 kromosom, satu daripadanya X.", facts: () => [] },
  cortical: { text: "Granul kortikal: vesikel di bawah membran. Semasa persenyawaan, ia melepaskan enzim yang mengeraskan zona pelusida.", facts: () => [] },
  zona: { text: "Zona pelusida: lapisan glikoprotein yang mesti diikat dan dicerna oleh sperma untuk melaluinya.", facts: () => [] },
  corona: { text: "Korona radiata: sel folikel yang kekal mengelilingi sel telur selepas ovulasi.", facts: () => [] },
  scalesperm: { text: "Sperma dilukis pada skala yang sama dengan sel telur.", facts: () => [['length', `kira-kira ${M.SPERM.length} µm`]] },
  spermhead: { text: "Kepala sperma: nukleus haploid dengan sangat sedikit sitoplasma. 23 kromosom, dengan X atau Y.", facts: () => [['head', `kira-kira ${M.SPERM.head[0]} × ${M.SPERM.head[1]} µm`]] },
  acrosome: { text: "Akrosom: vesikel besar enzim hidrolitik di atas nukleus, dilepaskan untuk mencerna zona pelusida.", facts: () => [] },
  midpiece: { text: "Bahagian tengah: lingkaran mitokondria yang membuat ATP untuk flagelum melalui respirasi aerobik.", facts: () => [] },
  flagellum: { text: "Ekor (flagelum): mikrotubul yang meluncur melepasi satu sama lain, menyebabkannya berdenyut dan sperma berenang.", facts: () => [] },
  fshc: { text: "FSH: menyebabkan folikel tumbuh. Estradiol rendah menahannya; ia meningkat semula apabila progesteron menurun pada akhir kitar.", facts: s => [...cyc(s), ['FSH', f(M.fsh(day(s)))]] },
  lhc: { text: "LH: rendah sepanjang kebanyakan kitar; lonjakan, disebabkan oleh estradiol tinggi, mencetuskan ovulasi dan pembentukan korpus luteum.", facts: s => [...cyc(s), ['LH', f(M.lh(day(s)))]] },
  e2c: { text: "Estradiol: dirembes oleh folikel yang sedang tumbuh. Ia membina semula endometrium dan, pada puncaknya, menyebabkan lonjakan LH.", facts: s => [...cyc(s), ['estradiol', f(M.estradiol(day(s)))]] },
  progc: { text: "Progesteron: dirembes oleh korpus luteum. Ia mengekalkan endometrium tebal dan menahan FSH dan LH rendah.", facts: s => [...cyc(s), ['progesterone', f(M.progesterone(day(s)))]] },
  endo: { text: "Endometrium: gugur semasa haid, dibina semula di bawah pengaruh estradiol, dikekalkan tebal oleh progesteron.", facts: s => [...cyc(s), ['thickness', `${f(M.endometrium(day(s)), 1)} mm`]] },
  today: { text: "Hari kitar yang ditunjukkan, dikira daripada hari pertama haid.", facts: cyc },
  hypothalamus: { text: "Hipotalamus: merembeskan GnRH, yang merangsang pituitari melepaskan FSH dan LH.", facts: () => [] },
  pituitary: { text: "Pituitari anterior: merembeskan FSH dan LH. Jumlahnya ditetapkan oleh suap balik daripada ovari.", facts: s => [...cyc(s), ['FSH', f(M.fsh(day(s)))], ['LH', f(M.lh(day(s)))]] },
  ovary2: { text: "Ovari: folikel pada separuh pertama kitar, korpus luteum pada separuh kedua.", facts: cyc },
  uterus2: { text: "Uterus: lapisannya mengikut estradiol dan progesteron.", facts: s => [['endometrium', `${f(M.endometrium(day(s)), 1)} mm`]] },
  fsharrows: { text: "GnRH daripada hipotalamus; FSH dan LH daripada pituitari ke ovari. Kekuatan anak panah mengikut paras.", facts: s => [['FSH', f(M.fsh(day(s)))], ['LH', f(M.lh(day(s)))]] },
  feedbackarrow: { text: "Suap balik: hormon ovari bertindak balas ke atas pituitari, negatif sepanjang kebanyakan kitar, positif sejurus sebelum ovulasi.", facts: s => { const [h, k] = M.feedbackOf(day(s)); return [...cyc(s), ['hormone', h], ['feedback', k]]; } },
  fegg2: { text: "Sel telur: oosit sekunder, terhenti dalam meiosis II sehingga sperma masuk.", facts: s => [['now', M.fertStep(s.c)]] },
  fzona: { text: "Zona pelusida: dicerna oleh enzim akrosom untuk membenarkan satu sperma melalui, kemudian dikeraskan oleh tindak balas kortikal.", facts: s => [['now', M.fertStep(s.c)]] },
  fsperm: { text: "Sperma pada sel telur. Yang pertama bercantum masuk; yang lain dihalang.", facts: s => [['now', M.fertStep(s.c)]] },
  acro: { text: "Tindak balas akrosom: akrosom melepaskan enzimnya ke atas zona pelusida.", facts: () => [] },
  cgran: { text: "Tindak balas kortikal: granul kortikal melepaskan enzim melalui eksositosis yang mengubah zona, mencegah polispermi.", facts: () => [] },
  pronuclei: { text: "Dua set kromosom haploid, satu daripada setiap gamet, bergabung: zigot ialah diploid.", facts: () => [['chromosomes', `${M.HUMAN.n} + ${M.HUMAN.n} = ${2 * M.HUMAN.n}`]] },
  dish2: { text: "Piring kultur: sel telur dan sperma ditemukan di luar badan.", facts: () => [] },
  ivfeggs: { text: "Sel telur, kemudian embrio. Pada setiap peringkat sebahagian gugur.", facts: s => { const [n, k] = M.IVF_STAGES[M.ivfStage(s.c)]; return [['stage', n], ['number', `${k}`]]; } },
  ivfbars: { text: "Berapa banyak sampai ke setiap peringkat dalam satu kitar IVF ilustrasi.", facts: s => M.IVF_STAGES.map(([n, k]) => [n, `${k}`]) },
  petals: { text: "Kelopak: pada bunga yang didebungakan serangga, besar dan berwarna untuk menarik serangga.", facts: () => [] },
  sepals: { text: "Sepal: ia melindungi bunga semasa masih kudup.", facts: () => [] },
  fovary: { text: "Ovari: mengandungi ovul. Selepas persenyawaan ia berkembang menjadi buah.", facts: () => [] },
  ovules: { text: "Ovul: setiap satu mengandungi gamet betina. Ovul yang disenyawakan menjadi biji benih.", facts: s => [['now', M.flowerStep(s.c)]] },
  style: { text: "Stilus: menegakkan stigma; tiub debunga tumbuh ke bawah melaluinya.", facts: () => [] },
  stigma: { text: "Stigma: permukaan melekit tempat debunga mendarat dan bercambah.", facts: s => [['now', M.flowerStep(s.c)]] },
  stamen: { text: "Stamen: setiap satu anter, yang menghasilkan debunga, pada filamen.", facts: () => [] },
  other: { text: "Stamen tumbuhan lain: debunga daripadanya memberi pendebungaan silang.", facts: () => [] },
  pollen: { text: "Butir debunga: ia mengandungi nukleus gamet jantan.", facts: s => [['now', M.flowerStep(s.c)]] },
  ptube: { text: "Tiub debunga: tumbuh daripada butir ke bawah stilus dan masuk ke ovul, membawa gamet jantan.", facts: s => [['now', M.flowerStep(s.c)]] },
  soil: { text: "Tanah: membekalkan air dan udara (oksigen) untuk percambahan.", facts: () => [] },
  testa: { text: "Testa: salutan biji benih. Ia melindungi embrio dan terbelah apabila biji benih menyerap air.", facts: s => [['now', M.seedStep(s.c)]] },
  cotyledons: { text: "Kotiledon: daun biji yang menyimpan kanji, dicerna oleh amilase untuk menyuap anak benih sehingga ia boleh berfotosintesis.", facts: s => [['now', M.seedStep(s.c)]] },
  radicle: { text: "Radikel: akar embrio. Ia keluar dahulu dan tumbuh ke bawah, menambat anak benih dan menyerap air.", facts: s => [['now', M.seedStep(s.c)]] },
  plumule: { text: "Plumul: pucuk embrio. Ia tumbuh ke atas menuju cahaya, tempat daun pertama terbuka.", facts: s => [['now', M.seedStep(s.c)]] },
  water: { text: "Air diserap dahulu: ia menghidrat semula sel dan mengaktifkan enzim embrio.", facts: () => [] },
  winged: { text: "Buah bersayap, dipusingkan angin menjauhi induknya: penyebaran angin.", facts: () => [] },
  shift: { text: "Plasenta mengambil alih daripada korpus luteum sebagai sumber progesteron dan estrogen.", facts: () => [['weeks', `${M.PREG.shift[0]}–${M.PREG.shift[1]}`]] },
  hcgc: { text: "hCG: dirembes oleh embrio, kemudian plasenta. Ia memastikan korpus luteum hidup pada awal kehamilan. Ujian kehamilan mengesannya.", facts: s => { const w = M.pregWeek(s.c); return [['week', f(w, 0)], ["hCG (relatif)", f(M.hcg(w))]]; } },
  progpc: { text: "Progesteron: tinggi sepanjang kehamilan. Ia mengekalkan endometrium dan menghalang uterus berkontraksi.", facts: s => { const w = M.pregWeek(s.c); return [['week', f(w, 0)], ["progesteron (relatif)", f(M.progP(w))]]; } },
  estpc: { text: "Estrogen: meningkat sepanjang kehamilan. Ia menumbuhkan otot uterus dan payudara serta menyediakan uterus untuk oksitosin.", facts: s => { const w = M.pregWeek(s.c); return [['week', f(w, 0)], ["estrogen (relatif)", f(M.estrogenP(w))]]; } },
  brain: { text: "Hipotalamus: menerima impuls saraf daripada serviks dan memberi isyarat kepada pituitari posterior.", facts: () => [] },
  pituitary2: { text: "Pituitari posterior: melepaskan oksitosin, yang dibuat dalam hipotalamus, ke dalam darah.", facts: () => [] },
  uterus3: { text: "Dinding uterus: otot licin yang berkontraksi sebagai balasan kepada oksitosin.", facts: s => [['round', `${M.birthRound(s.c) + 1}`], ['strength', f(M.strength(M.birthRound(s.c)))]] },
  fetus: { text: "Fetus, kepala di bawah. Setiap kontraksi menolak kepalanya pada serviks.", facts: () => [] },
  cervix2: { text: "Serviks: reseptor regangan di sini mengesan tekanan kepala.", facts: () => [] },
  nerve: { text: "Impuls saraf daripada reseptor regangan ke hipotalamus: regangan lebih banyak, impuls lebih banyak.", facts: () => [] },
  oxyt: { text: "Oksitosin: dibawa dalam darah ke uterus, tempat ia menyebabkan otot berkontraksi. Kontraksi lebih kuat menyebabkan pelepasan lebih banyak: suap balik positif.", facts: s => [['round', `${M.birthRound(s.c) + 1}`], ["kekuatan kontraksi", f(M.strength(M.birthRound(s.c)))]] },
  strength: { text: `Kekuatan kontraksi mengikut pusingan, ×${M.BIRTH.gain} setiap kali (ilustrasi).`, facts: () => Array.from({ length: M.BIRTH.rounds }, (_, k) => [`round ${k + 1}`, f(M.strength(k))]) },
};
export const PRACTICE = {};   // the paid questions are in problems/reproduction.mjs
