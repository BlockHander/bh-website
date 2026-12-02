// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the CED's own words (AP Art and Design Course
// and Exam Description, effective Fall 2026). The CED lists the principles without defining them: the one-line
// meanings here are the book's, in the ordinary studio sense.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const n0 = n => Math.round(n).toLocaleString('en-US');
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const Q = M.MAQ, K = Q.k, BIG = M.scaled(K), MB = M.MOB, T = M.TIP;
const sumTable = `<table class="data"><tr><th>prinsip</th><th>apa itu</th><th>bagaimana ia kelihatan dalam 3-D</th></tr>${M.PRINCIPLES.map(p => `<tr><td><b>${p.name}</b></td><td>${p.gloss}</td><td>${p.how}</td></tr>`).join('')}</table>`;
const scaleTable = `<table class="data"><tr><th></th><th>maket</th><th>×${K}</th><th>faktor</th></tr><tr><td>tinggi</td><td>${n0(100 * Q.h)} cm</td><td>${f1(BIG.h)} m</td><td>×${K}</td></tr><tr><td>permukaan</td><td>${M.MAQ_AREA.toFixed(3)} m²</td><td>${f1(BIG.area)} m²</td><td>×${K * K}</td></tr><tr><td>isi padu, berat</td><td>${Q.kg} kg</td><td>${n0(BIG.kg)} kg</td><td>×${n0(K ** 3)}</td></tr></table>`;
const comAt = L => f1(M.comX(L)), MIDL = (T.from + M.TIP_L) / 2;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Prinsip reka bentuk 3-D", sub: "kesatuan, irama, keseimbangan, skala dan hierarki",
    body: `
      <p class="lede">Unsur ialah apa yang membentuk arca: garisan, satah, form, jisim, ruang. Prinsip ialah cara bahagian itu disusun, dan susunan itulah yang sebenarnya diberi reaksi oleh penonton.</p>
      <p>Dalam rajah, ${M.COMPOSE.parts} form yang sama terletak bertaburan di atas plinth, kemudian berkumpul menjadi gubahan: ${M.COMPOSE.cubes} kubus berderet (ulangan), satah diletakkan merentasinya dengan sfera di hujung jauhnya (keseimbangan), dan satu tiang merah yang tinggi yang dipandang mata dahulu (penekanan). Tiada apa yang ditambah. Hanya susunan yang berubah.</p>
      <p>CED menamakan unsur dan prinsip dalam satu senarai, sebagai kemahiran yang ditunjukkan oleh portfolio 3-D:</p>
      ${q(`Kemahiran 3-D: penggunaan unsur dan prinsip tiga dimensi—${M.CED_LIST}`, 'CED')}
      <p>Tiga belas selepas koma bertitik ialah prinsip, dan bab ini mengambilnya satu demi satu: kesatuan dan kepelbagaian, irama dan ulangan, pergerakan, perkadaran, skala, keseimbangan (visual dan fizikal), penekanan dan kontras, sambungan, penjajaran bersebelahan dan hierarki.</p>
      <p>Ia diambil kira. Dalam Sustained Investigation, baris D (Kemahiran 2-D/3-D/Lukisan) ialah ${pc(M.ROW_D.weight)} daripada bahagian itu, dan dalam Selected Works, kriteria B meminta bukti visual kemahiran 3-D. Tiada ujian bertulis kosa kata: buktinya ada dalam karya dan gambar fotonya.</p>`,
    cam: { target: [ST.compose, 2.0, 0], az: -14, el: 16, dist: 44 }, lit: 'col', look: {}, scene: 'compose',
    fig: "Form yang sama, disusun",
  },
  {
    kicker: '2.1', title: "Kesatuan dan kepelbagaian", sub: "satu keseluruhan, hidup dengan perbezaan",
    body: `
      <p class="lede"><b>Kesatuan</b> ialah rasa bahawa bahagian-bahagian itu milik satu karya. <b>Kepelbagaian</b> ialah perbezaan yang memastikan karya itu menarik. Keduanya saling menarik, dan karya yang kukuh memegang kedua-duanya.</p>
      <p>Rajah menjalankan satu gelung melalui tiga keadaan, dengan ${M.UNITY.n} unit pada grid:</p>
      <ul>
        <li><b>Kesatuan tanpa kepelbagaian:</b> sembilan blok serupa. Teratur, dan membosankan: mata menerimanya sekali gus lalu pergi.</li>
        <li><b>Kesatuan dengan kepelbagaian:</b> ketinggian berubah dan unit berpusing, satu (merah) paling jauh, tetapi ia mengekalkan grid, bahan dan penutup biru yang dikongsi. Penutup itulah yang mengikatnya.</li>
        <li><b>Kepelbagaian tanpa kesatuan:</b> unit bertaburan dan penutup tergelincir. Tiada apa yang dikongsi, jadi tiada apa yang mengikatnya.</li>
      </ul>
      <p>Cara membina kesatuan dalam 3-D: satu bahan atau rawatan permukaan sepanjang karya, form atau modul berulang, sambungan yang konsisten, warna yang dikongsi, grid atau paksi. Cara menambah kepelbagaian: ubah saiz, sudut, jarak, form, tekstur atau warna pada salah satu daripadanya sambil mengekalkan yang lain.</p>
      <p>Dalam studio: jika karya terasa membosankan, ubah satu sifat pada sebahagian bahagian. Jika terasa kacau, jadikan bahagian itu berkongsi satu lagi perkara.</p>`,
    cam: { target: [ST.unity, 1.6, 0], az: -20, el: 28, dist: 42 }, lit: 'caps', look: {}, scene: 'unity',
    fig: "Sembilan unit: serupa, pelbagai, bertaburan",
  },
  {
    kicker: '2.2', title: "Irama dan ulangan", sub: "unit, sela, dan degupan di antaranya",
    body: `
      <p class="lede"><b>Ulangan</b> ialah menggunakan unsur yang sama semula. <b>Irama</b> ialah apa yang dilakukan oleh ulangan kepada masa: apabila mata bergerak dari unit ke unit ia merasakan degupan, yang ditentukan oleh sela.</p>
      <p>Dalam rajah, ${M.FINS} sirip berdiri di atas papak. Sirip merah ialah degupan, bergerak di sepanjang baris seperti mata anda; bar biru di lantai ialah sela. Sirip yang sama menghasilkan tiga irama:</p>
      <ul>
        <li><b>Sekata:</b> ${M.RHYTHMS[0].text}. Tenang dan mantap, seperti lorong tiang atau pagar.</li>
        <li><b>Berselang-seli:</b> ${M.RHYTHMS[1].text}: sirip tinggi, kemudian pendek, dengan jurang pendek, kemudian yang panjang.</li>
        <li><b>Progresif:</b> ${M.RHYTHMS[2].text}, daripada ${f1(M.RHYTHMS[2].h(0))} hingga ${f1(M.RHYTHMS[2].h(M.FINS - 1))} unit tinggi, jurang turut melebar. Degupan menjadi laju atau memuncak, dan membawa mata ke satu arah.</li>
      </ul>
      <p>Dalam 3-D sela ialah ruang kosong yang sebenar, jadi irama sama banyak tentang ruang tidak ditempati antara unit seperti tentang unit itu sendiri. Apabila berjalan melepasi deretan form, penonton merasai irama itu dalam masa juga.</p>
      <p>Ulangan juga kaedah kerja: modul yang dituang daripada satu acuan, sambungan yang sama digunakan sepanjang karya, satu jalur dibengkokkan dalam lima puluh cara. Ia membina kesatuan dengan murah, dan variasi di dalamnya menjadi daya tarikan.</p>`,
    cam: { target: [ST.rhythm, 1.4, 0], az: -18, el: 16, dist: 44 }, lit: 'beat', look: {}, scene: 'rhythm',
    fig: "Dua belas sirip, tiga irama",
  },
  {
    kicker: '2.3', title: "Pergerakan", sub: "sebenar dan tersirat",
    body: `
      <p class="lede">Arca boleh bergerak dalam dua cara: karya itu sendiri boleh bergerak, atau ia boleh menggerakkan mata penonton.</p>
      <ul>
        <li><b>Pergerakan sebenar:</b> bahagian bergerak secara fizikal, digerakkan oleh angin, air, motor, sentuhan penonton atau graviti. Karya yang bergerak dipanggil <b>kinetik</b>. Dalam rajah, bilah merah berputar pada gandarnya, satu pusingan setiap ${M.VANE_T} saat.</li>
        <li><b>Pergerakan tersirat:</b> karya itu pegun, tetapi garisan, tepi dan turutannya memandu mata sepanjang satu laluan. Dalam rajah, tanjakan lingkar biru melingkar ${M.SPIRAL.turns} kali menaiki tiang; titik biru ialah mata anda yang mendakinya.</li>
      </ul>
      <p>Pergerakan tersirat datang daripada pepenjuru dan lengkung (lebih daripada garis tegak dan mengufuk), daripada turutan form yang berubah langkah demi langkah (irama progresif), daripada form yang condong atau seolah-olah tertangkap di tengah gerakan, dan daripada laluan yang melingkar atau membalut supaya penonton mesti berjalan mengelilinginya untuk mengikutinya.</p>
      <p>Pergerakan dalam 3-D sentiasa termasuk pergerakan penonton sendiri: karya bulat dilihat dengan berjalan, dan setiap langkah mengubah apa yang dilihat. Itulah satu sebab Selected Works 3-D meminta dua pandangan bagi setiap karya.</p>`,
    cam: { target: [ST.movement, 2.6, 0], az: -10, el: 14, dist: 40 }, lit: 'vane', look: {}, scene: 'movement',
    fig: "Bilah yang berputar, lingkaran yang memandu",
  },
  {
    kicker: '2.4', title: "Perkadaran", sub: "bahagian diukur antara satu sama lain dan dengan keseluruhan",
    body: `
      <p class="lede"><b>Perkadaran</b> ialah hubungan saiz dalam sesebuah karya: tinggi sesuatu bahagian kepada lebarnya, kepala kepada badan, tapak kepada apa yang dipikulnya.</p>
      <p>Dalam rajah, satu blok merah mengekalkan lebarnya (panggil 1) manakala tingginya melalui empat nisbah di sebelah kubus biru yang sama lebar:</p>
      <ul>
        ${M.RATIOS.map(r => `<li><b>${r.name}</b>: tinggi ${f2(r.r)} × lebar.</li>`).join('')}
      </ul>
      <p>Blok yang sama dibaca secara berbeza pada setiap nisbah: kubus stabil dan lembam; blok dua kali ganda tinggi daripada lebarnya berdiri tegak; tiga kali ganda tinggi menjadi tiang yang langsing. <b>Nisbah emas</b>, (1 + √5) ÷ 2 ≈ ${f2(M.PHI)}, ialah satu perkadaran yang telah lama digunakan dan diperdebatkan oleh pereka; ia pilihan, bukan peraturan.</p>
      <p>Dalam 3-D, perkadaran mempunyai tiga dimensi: form boleh tinggi dan nipis dari hadapan dan lebar dari sisi. Semak perkadaran daripada lebih satu pandangan.</p>
      <p>Perkadaran yang dibesar-besarkan atau diherotkan juga merupakan alat: membesarkan satu bahagian (tangan, pemegang, tapak) menjadikannya subjek.</p>`,
    cam: { target: [ST.proportion, 2.4, 0], az: -16, el: 14, dist: 34 }, lit: 'block', look: {}, scene: 'proportion',
    fig: "Satu lebar, empat ketinggian",
  },
  {
    kicker: '2.5', title: "Penimbang", sub: "saiz berbanding badan, dan hukum segi empat sama–kubus",
    body: `
      <p class="lede"><b>Skala</b> ialah saiz relatif kepada sesuatu yang lain, dan bagi arca sesuatu itu biasanya tubuh manusia. Perkadaran berada di dalam karya; skala ialah karya berbanding penonton.</p>
      <p>Karya yang anda pegang di tangan, yang anda berdiri di sebelahnya, dan yang anda berjalan di bawahnya ialah pengalaman berbeza walaupun perkadarannya sama. Dalam rajah, penonton setinggi ${M.HUMAN} m berdiri di sebelah karya.</p>
      <p><b>Daripada maket kepada monumen.</b> <b>Maket</b> ialah model kecil karya yang dirancang. Membesarkannya mendarab dimensinya secara tidak sama: panjang dengan faktor skala <i>k</i>, permukaan dengan <i>k</i>², isi padu (dan, dalam bahan yang sama, berat) dengan <i>k</i>³. Inilah <b>hukum segi empat sama–kubus</b>. Rajah membesarkan maket pejal rekaan ${n0(100 * Q.h)} × ${n0(100 * Q.w)} × ${n0(100 * Q.d)} cm seberat ${Q.kg} kg sebanyak ×${K}:</p>
      ${scaleTable}
      <p>Jadi ${K} kali lebih tinggi bermakna ${K * K} kali lebih banyak permukaan untuk digosok, dicat atau diberi patina dan ${n0(K ** 3)} kali berat untuk dipikul. Kaki nipis yang memegang maket tidak akan memegang monumen: berat bertambah sebanyak ${n0(K ** 3)} manakala keratan rentas kaki, yang melakukan pemegangan, hanya bertambah sebanyak ${K * K}. Karya besar dikorek berongga, dibina di atas armatur, atau direka bentuk semula dan bukannya sekadar dibesarkan.</p>`,
    cam: { target: [ST.scale, 3.2, 0], az: -12, el: 10, dist: 36 }, lit: 'maq', look: {}, scene: 'scale',
    fig: "Maket dibesarkan ×10",
  },
  {
    kicker: '2.6', title: "Keseimbangan visual", sub: "simetri, tidak simetri dan jejari",
    body: `
      <p class="lede"><b>Keseimbangan</b> ialah rasa keseimbangan antara bahagian: tiada sisi yang kelihatan lebih berat daripada yang lain. Dalam 3-D ia visual dan fizikal; halaman ini tentang jenis visual.</p>
      <p>Dalam rajah, tujuh form yang sama menyusun semula diri mengelilingi paksi biru:</p>
      <ul>
        <li>Keseimbangan <b>simetri</b> (formal): ${M.BAL[0].text}. Stabil, tenang, formal.</li>
        <li>Keseimbangan <b>tidak simetri</b> (tidak formal): ${M.BAL[1].text}. Di sini form merah besar berada dekat paksi di satu sisi dan beberapa form kecil berada lebih jauh di sisi lain: berat besar berhampiran pusat mengimbangi berat kecil yang jauh daripadanya, seperti jongkang-jongket.</li>
        <li>Keseimbangan <b>jejari</b>: ${M.BAL[2].text}, seperti jejari roda atau kelopak. Dalam bentuk bulat ia kelihatan sama dari banyak sisi.</li>
      </ul>
      <p><b>Berat visual</b> bukan sekadar saiz. Sesuatu bahagian kelihatan lebih berat jika ia lebih gelap, warnanya lebih tepu, lebih padat, lebih bertekstur, lebih kompleks, atau terasing. Form merah kecil boleh mengimbangi form pucat yang besar.</p>
      <p>Arca mempunyai keseimbangan dari setiap sisi. Putar karya itu (atau berjalan mengelilinginya) dan semak setiap pandangan.</p>`,
    cam: { target: [ST.balance, 1.6, 0], az: -10, el: 30, dist: 50 }, lit: 'lead', look: {}, scene: 'balance',
    fig: "Tujuh form, tiga keseimbangan",
  },
  {
    kicker: '2.7', title: "Keseimbangan fizikal: mobile", sub: "berat darab jarak, pada kedua-dua sisi",
    body: `
      <p class="lede">Arca tergantung seimbang apabila kesan memusing berat pada satu sisi sama dengan kesan memusing pada sisi lain. Setiap kesan memusing (<b>tork</b>) ialah berat × jarak dari titik gantung.</p>
      <p>Dalam rajah (berat rekaan), pemberat biru ${MB.m1} g tergantung ${MB.d1} cm di sebelah kiri pangsi. Pemberat merah ${MB.m2} g bermula ${MB.from} cm di sebelah kanan dan menggelongsor keluar:</p>
      <ul>
        <li>kiri: ${MB.m1} g × ${MB.d1} cm = ${n0(M.torque(MB.m1, MB.d1))} g·cm;</li>
        <li>kanan pada ${MB.from} cm: ${MB.m2} g × ${MB.from} cm = ${n0(M.torque(MB.m2, MB.from))} g·cm, terlalu sedikit, dan alang condong ke kiri;</li>
        <li>kanan pada ${n0(M.MOB_BAL)} cm: ${MB.m2} × ${n0(M.MOB_BAL)} = ${n0(M.torque(MB.m2, M.MOB_BAL))} g·cm, dan alang tergantung rata.</li>
      </ul>
      <p>Peraturannya: <i>m</i>₁<i>d</i>₁ = <i>m</i>₂<i>d</i>₂, jadi titik imbang ialah <i>d</i>₂ = <i>m</i>₁<i>d</i>₁ ÷ <i>m</i>₂. Bahagian yang ringan mesti lebih jauh; bahagian yang tiga kali lebih ringan terletak tiga kali lebih jauh. Mobile berbilang peringkat diseimbangkan dari bawah ke atas: setiap alang bawah, dengan semua yang tergantung padanya, menjadi satu pemberat pada alang di atasnya.</p>
      <p>Keseimbangan fizikal juga ialah keseimbangan tidak simetri secara harfiah: mobile dalam rajah itu tidak sama sisi namun rata.</p>`,
    cam: { target: [ST.mobile + 0.8, 4.2, 0], az: 0, el: 6, dist: 38 }, lit: 'm2', look: {}, scene: 'mobile',
    fig: "Tork sama, alang rata",
  },
  {
    kicker: '2.8', title: "Pusat jisim di atas tapak", sub: "mengapa karya berdiri tegak, atau tumbang",
    body: `
      <p class="lede">Arca berdiri bebas kekal tegak selagi <b>pusat jisim</b>nya, titik tempat seluruh beratnya boleh dianggap bertindak, berada di atas tapaknya. Apabila ia melepasi tepi tapak, karya itu tumbang.</p>
      <p>Dalam rajah (jisim rekaan), tiang ${T.post} kg berdiri pada tapak selebar ${2 * T.edge} cm, di tengahnya. Lengan merah, ${T.perCm} kg setiap cm, tumbuh ke kanan dari atas. Titik biru ialah pusat jisim, dengan garis ukur tegak dijatuhkan ke lantai. Jaraknya dari garis tengah ialah purata kedudukan bahagian yang diberi pemberat oleh jisimnya:</p>
      <p style="text-align:center"><i>x</i> = (${T.post} × 0 + ${T.perCm}<i>L</i> × <i>L</i>/2) ÷ (${T.post} + ${T.perCm}<i>L</i>)</p>
      <ul>
        <li>lengan ${T.from} cm: <i>x</i> = ${comAt(T.from)} cm, jauh di dalam tepi ${T.edge} cm;</li>
        <li>lengan ${n0(MIDL)} cm: <i>x</i> = ${comAt(MIDL)} cm, masih berdiri;</li>
        <li>lengan ${n0(M.TIP_L)} cm: <i>x</i> = ${comAt(M.TIP_L)} cm, tepat di atas tepi. Lebih panjang lagi dan ia tumbang.</li>
      </ul>
      <p>Pembaikan studio, yang semuanya menggerakkan pusat jisim kembali ke atas tapak atau melebarkan tapak di bawahnya: tapak yang lebih lebar atau lebih berat, pemberat imbang di sisi bertentangan, bahan lebih berat di bawah dan bahan lebih ringan di atas, penambat tersembunyi yang dibolt pada lantai.</p>
      <p>Julur yang kelihatan mustahil ialah kesan visual yang kuat justeru kerana penonton dapat merasakan di mana beratnya.</p>`,
    cam: { target: [ST.tip + 1.0, 2.4, 0], az: -8, el: 8, dist: 34 }, lit: 'com', look: {}, scene: 'tip',
    fig: "Pusat jisim sampai ke tepi",
  },
  {
    kicker: '2.9', title: "Penekanan dan kontras", sub: "titik fokus, dan apa yang menghasilkannya",
    body: `
      <p class="lede"><b>Penekanan</b> menjadikan satu bahagian dominan: titik fokus yang dipandang mata dahulu. <b>Kontras</b> ialah perbezaan yang kuat antara bahagian, dan ia cara biasa untuk menghasilkan penekanan.</p>
      <p>Dalam rajah, ${M.FIELD.n * M.FIELD.n} kubus serupa tidak memberi mata tempat untuk berehat. Kemudian satu kubus berubah, satu kontras pada satu masa:</p>
      <ul>
        <li><b>warna</b>: ia menjadi merah, dan sudah menjadi titik fokus;</li>
        <li><b>saiz</b>: ia membesar ×${M.SIZE_K};</li>
        <li><b>form</b>: ia menjadi sfera di kalangan kubus.</li>
      </ul>
      <p>Setiap kontras tambahan memperkukuh penekanan. Kontras lain dalam 3-D: nilai (cerah dan gelap), tekstur (berkilat dan kasar), bahan (kaca dan batu), kelegapan dan lut sinar, jisim dan lompang, kepegunan dan gerakan. Peletakan juga menghasilkan penekanan: bahagian tertinggi, paling tengah atau paling terasing menarik mata.</p>
      <p>Satu titik fokus jelas; beberapa yang bersaing akan saling menghapuskan. Tentukan apa yang harus dilihat penonton dahulu, kemudian biarkan yang lain menyokongnya.</p>`,
    cam: { target: [ST.emphasis, 0.8, 0], az: -18, el: 38, dist: 42 }, lit: 'focal', look: {}, scene: 'emphasis',
    fig: "Satu kubus dalam dua puluh lima",
  },
  {
    kicker: '2.10', title: "Sambungan", sub: "bagaimana bahagian bercantum dan berkaitan",
    body: `
      <p class="lede"><b>Sambungan</b> ialah cara bahagian karya bercantum atau berkaitan antara satu sama lain: secara fizikal, di tempat ia bertemu, dan secara visual, di tempat mata mengaitkannya.</p>
      <p>Dalam rajah, bar dan blok biru berkaitan dalam empat cara bergilir-gilir; merah menandakan sambungan:</p>
      <ul>
        ${M.JOINS.map(j => `<li><b>${j.name}</b>: ${j.text}.</li>`).join('')}
      </ul>
      <p>Setiap satu menyatakan sesuatu yang berbeza. Jurang dengan tepi sejajar tegang dan ringan; bersentuhan ialah pertemuan; saling menembusi menjadikan dua form satu; jambatan menambah unsur ketiga yang boleh membawa makna sendiri. </p>
      <p>Sambungan ialah sebahagian daripada karya. Kimpalan yang kelihatan, ikatan, pin atau lurah ialah keputusan yang dibaca oleh penonton; yang tersembunyi menjadikan bahagian kelihatan tumbuh bersama. Rubrik menilai idea berkaitan, ‘Visual Relationships: connections between the visual components included in a student’s works of art and design’ (CED, terminologi rubrik), yang pada tahap terkuat dipanggil sintesis.</p>
      <p>Cara sambungan sebenarnya dibuat (lurah, lidah, tindih, pin, gam, kimpalan) terdapat dalam Bab 3.</p>`,
    cam: { target: [ST.connect, 1.6, 0], az: -16, el: 16, dist: 38 }, lit: 'joint', look: {}, scene: 'connect',
    fig: "Sejajar, bersentuhan, saling menembusi, dijambatani",
  },
  {
    kicker: '2.11', title: "Penjajaran bersebelahan", sub: "benda tidak serupa, bersebelahan",
    body: `
      <p class="lede"><b>Penjajaran bersebelahan</b> ialah meletakkan benda berbeza di sebelah satu sama lain supaya perbezaan itu sendiri menjadi subjek. Setiap satu menjadikan yang lain lebih kelihatan.</p>
      <p>Dalam rajah, kubus merah berdiri di sebelah, bergilir-gilir:</p>
      <ul>
        ${M.PAIRS.map(p => `<li><b>${p.name}</b>: ${p.text}.</li>`).join('')}
      </ul>
      <p>Dua kubus tidak banyak berkata antara satu sama lain. Kubus di sebelah jisim lembut menjadikan kubus kelihatan lebih keras dan jisim lebih lembut. Jadikan kubus kecil dan jisim kelihatan lebih besar daripada sebenarnya.</p>
      <p>Penjajaran bersebelahan lazim dalam karya 3-D: geometri dan organik, kasar dan berkilat, berat dan ringan, semula jadi dan buatan kilang, lama dan baharu, objek terjumpa dan objek buatan, bahan lembut dalam form keras. Penjajaran bersebelahan berbeza daripada kontras dari segi penekanan: kontras menjadikan satu bahagian menonjol; penjajaran bersebelahan meletakkan dua benda dalam perbualan, dan makna datang daripada pasangan itu.</p>`,
    cam: { target: [ST.juxta, 1.8, 0], az: -10, el: 12, dist: 38 }, lit: 'geo', look: {}, scene: 'juxta',
    fig: "Apa yang berdiri di sebelah apa",
  },
  {
    kicker: '2.12', title: "Hierarki", sub: "susunan kepentingan",
    body: `
      <p class="lede"><b>Hierarki</b> menyusun bahagian mengikut keutamaan: yang mana dilihat penonton pertama, kedua dan terakhir. Penekanan memilih satu titik fokus; hierarki menyusun segala-galanya.</p>
      <p>Dalam rajah, tiga peringkat naik mengikut susunan mata membacanya:</p>
      <ul>
        ${M.LEVELS.map(l => `<li><b>${l.name}</b> (${l.n}): ${l.text}.</li>`).join('')}
      </ul>
      <p>Alat hierarki ialah prinsip lain: skala (lebih besar kedudukan lebih tinggi), kedudukan (lebih tinggi, di tengah, dinaikkan pada anak tangga, lebih dekat ke hadapan), kontras (form merah), pengasingan, dan butiran (bahagian yang paling banyak dikerjakan kedudukannya tertinggi). Anak tangga di bawah form dominan berfungsi seperti plinth kecil: menaikkan sesuatu bermakna ia penting.</p>
      <p>Semak hierarki karya dengan bertanya kepada rakan sekelas di mana mereka melihat pertama, kedua dan ketiga. Jika jawapannya bukan susunan yang anda maksudkan, ubah saiz, kedudukan atau kontras bahagian.</p>`,
    cam: { target: [ST.hierarchy, 2.0, 0], az: -14, el: 18, dist: 42 }, lit: 'dominant', look: {}, scene: 'hierarchy',
    fig: "Dominan, subdominan, subordinat",
  },
  {
    kicker: '2.13', title: "Tiga belas prinsip, sebagai bukti", sub: "apa yang dicari oleh baris D dan kriteria B",
    body: `
      <p class="lede">Prinsip ialah kosa kata untuk keputusan. Portfolio menilai keputusan itu, sebagai bukti visual dalam karya.</p>
      ${sumTable}
      ${q("Menghasilkan karya yang menunjukkan bukti visual kemahiran ialah matlamat portfolio AP Seni dan Reka Bentuk 2-D, AP Seni dan Reka Bentuk 3-D, dan AP Lukisan.", 'CED')}
      <p>Baris D Sustained Investigation, ${pc(M.ROW_D.weight)} daripada bahagian itu, menggunakan peraturan keputusan ini:</p>
      ${q("Does the visual evidence include some works with good (proficient) skills? If no, award 1 point. If yes, move to criteria for score point 2. Does the visual evidence include some works with advanced (highly developed) skills? If no, award 2 points. If yes, move to criteria for score point 3. Does the visual evidence across all works include a range of good to advanced skills? If no, award 2 points. If yes, award 3 points.", "CED, rubrik Sustained Investigation, baris D")}
      <p>Rajah menyinari setiap prinsip bergilir-gilir. Dalam studio, pilih beberapa untuk ditekankan dalam setiap karya dengan sengaja, dan fotografkan karya supaya bukti kelihatan.</p>`,
    cam: { target: [ST.summary, 1.2, 0], az: -8, el: 26, dist: 40 }, lit: 'current', look: {}, scene: 'summary',
    fig: "Tiga belas prinsip",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const unity = s => M.unityStep(M.U(s, 'unity'));
const rh = s => M.RHYTHMS[M.rhythmAt(s).k];
const k = s => M.scaleK(M.U(s, 'scale'));
const d2 = s => M.mobD(M.U(s, 'mobile'));
const L = s => M.armL(M.U(s, 'tip'));
export const PLATES = {
  plinth0: { text: "Plinth: tapak tempat karya berdiri, dan sebahagian daripada persembahan karya.", facts: () => [["form di atasnya", `${M.COMPOSE.parts}`]] },
  col: { text: "Tiang: tertinggi, merah, di satu hujung. Penekanan, melalui saiz, warna dan kedudukan sekali gus.", facts: () => [['principle', 'emphasis']] },
  cubes: { text: "Tiga kubus sama pada jarak sama: ulangan, dan irama sekata.", facts: () => [['units', `${M.COMPOSE.cubes}`], ['principle', 'repetition']] },
  plane: { text: "Satah terletak merentasi kubus, membawa sfera: keseimbangan gubahan.", facts: () => [['principle', 'balance']] },
  ball: { text: "Sfera: form bulat di kalangan yang lurus, dan pemberat di hujung satah.", facts: () => [['principle', "keseimbangan, kontras"]] },
  units: { text: "Sembilan unit pada satu grid. Ketinggian dan sudutnya berbeza; grid memastikannya bersama sehingga ia dipecahkan.", facts: s => [['now', unity(s)], ['units', `${M.UNITY.n}`]] },
  accent: { text: "Unit paling pelbagai: tertinggi dan paling berpusing. Kepelbagaian paling kuat di sini.", facts: () => [['height', `${f1(Math.max(...M.UNITY.h))} (tapak ${f1(M.UNITY.base)})`]] },
  caps: { text: "Penutup yang dikongsi: satu unsur yang dimiliki setiap unit. Selagi ia kekal, unit yang pelbagai masih dibaca sebagai satu karya.", facts: s => [['now', unity(s)]] },
  fins: { text: "Dua belas sirip: satu unit, diulang. Ketinggian dan selanya menentukan irama.", facts: s => [['rhythm', rh(s).name], ['', rh(s).text]] },
  beat: { text: "Degupan: tempat mata ketika ia bergerak di sepanjang baris.", facts: s => [['rhythm', rh(s).name]] },
  intervals: { text: "Sela: ruang kosong antara unit, sama pentingnya dengan sirip dalam irama.", facts: s => { const l = M.LAYOUTS[M.rhythmAt(s).k]; return [["jurang pertama", f2(l[1].x - l[0].x)], ["jurang terakhir", f2(l[M.FINS - 1].x - l[M.FINS - 2].x)]]; } },
  vane: { text: `Bilah: pergerakan sebenar. Karya kinetik bergerak secara fizikal, di sini satu pusingan setiap ${M.VANE_T} saat.`, facts: () => [["satu pusingan", `${M.VANE_T} s`], ['kind', "sebenar (kinetik)"]] },
  spiral: { text: "Tanjakan lingkar: pergerakan tersirat. Tiada apa bergerak, tetapi lengkung membawa mata naik dan mengelilinginya.", facts: () => [['turns', `${M.SPIRAL.turns}`], ['kind', 'implied']] },
  block: { text: "Blok: satu lebar, empat ketinggian. Perkadaran ialah nisbah, bukan saiz.", facts: s => [["tinggi : lebar", `${f2(M.propAt(s).r)} : 1`]] },
  ref: { text: "Kubus selebar yang sama: rujukan 1 : 1.", facts: () => [['ratio', '1 : 1']] },
  maq: { text: "Maket dibesarkan. Panjang bertambah dengan k, permukaan dengan k², isi padu dan berat dengan k³.", facts: s => { const S = M.scaled(k(s)); return [['k', f1(k(s))], ['height', `${f2(S.h)} m`], ['surface', `${f2(S.area)} m²`], ['weight', `${n0(S.kg)} kg`]]; } },
  orig: { text: `Maket: kajian pejal rekaan, ${n0(100 * Q.h)} × ${n0(100 * Q.w)} × ${n0(100 * Q.d)} cm.`, facts: () => [['height', `${n0(100 * Q.h)} cm`], ['weight', `${Q.kg} kg`]] },
  viewer: { text: "Penonton: tubuh yang menjadi ukuran bagi setiap karya.", facts: () => [['height', `${M.HUMAN} m`]] },
  forms: { text: "Enam form yang lebih kecil, disusun semula mengelilingi paksi.", facts: s => [['now', M.BAL[M.balAt(s).k].name]] },
  lead: { text: "Form terbesar: bahagian yang kelihatan paling berat, yang diimbangi oleh yang lain.", facts: s => [['now', M.BAL[M.balAt(s).k].name], ['', M.BAL[M.balAt(s).k].text]] },
  axis: { text: "Paksi keseimbangan: garisan yang diimbangi oleh berat visual.", facts: () => [['kinds', "simetri, tidak simetri, jejari"]] },
  beam: { text: "Alang tergantung pada satu pangsi. Ia rata apabila tork pada kedua-dua sisi sama.", facts: s => [['left', `${n0(M.torque(MB.m1, MB.d1))} g·cm`], ['right', `${n0(M.torque(MB.m2, d2(s)))} g·cm`]] },
  m1: { text: `Pemberat tetap, ${MB.m1} g rekaan pada ${MB.d1} cm.`, facts: () => [['torque', `${MB.m1} × ${MB.d1} = ${n0(M.torque(MB.m1, MB.d1))} g·cm`]] },
  m2: { text: "Pemberat gelongsor: lebih ringan, jadi mesti tergantung lebih jauh.", facts: s => [['distance', `${f1(d2(s))} cm`], ['torque', `${n0(M.torque(MB.m2, d2(s)))} g·cm`], ["seimbang pada", `${n0(M.MOB_BAL)} cm`]] },
  post: { text: "Tiang dan tapaknya. Tepi tapak ialah had yang tidak boleh dilepasi oleh pusat jisim.", facts: () => [['post', `${T.post} kg`], ["tepi tapak", `${T.edge} cm dari tengah`]] },
  arm: { text: "Lengan, tumbuh ke luar dan membawa pusat jisim bersamanya.", facts: s => [['length', `${f1(L(s))} cm`], ['mass', `${f2(T.perCm * L(s))} kg`]] },
  com: { text: "Pusat jisim, dengan garis ukur tegaknya. Di atas tapak, karya berdiri; melepasi tepi, ia tumbang.", facts: s => [["dari tengah", `${f1(M.comX(L(s)))} cm`], ['edge', `${T.edge} cm`], ["tumbang melepasi", `${n0(M.TIP_L)} cm lengan`]] },
  field: { text: "Medan: kubus serupa, tiada kontras, tiada titik fokus.", facts: () => [['cubes', `${M.FIELD.n * M.FIELD.n}`]] },
  focal: { text: "Titik fokus: satu kubus yang berbeza, melalui warna, kemudian saiz, kemudian form.", facts: s => [['now', M.emphStep(M.U(s, 'emphasis'))]] },
  partA: { text: "Bar: bahagian yang bergerak untuk bertemu blok.", facts: s => [['now', M.JOINS[M.joinAt(s).k].name]] },
  partB: { text: "Blok: bahagian kedua.", facts: () => [["cara berkaitan", `${M.JOINS.length}`]] },
  joint: { text: "Sambungan: jahitan tempat bahagian bersentuhan atau saling menembusi, rentang tempat ia dijambatani.", facts: s => [['now', M.JOINS[M.joinAt(s).k].name], ['', M.JOINS[M.joinAt(s).k].text]] },
  geo: { text: "Kubus: geometri. Di sebelah jisim organik ia kelihatan lebih keras dan lebih tepat.", facts: s => [['pairing', M.PAIRS[M.juxAt(s).k].name]] },
  organic: { text: "Jisim organik: tidak sekata dan bulat, bertentangan dengan kubus.", facts: s => [['pairing', M.PAIRS[M.juxAt(s).k].name]] },
  dominant: { text: "Form dominan: terbesar, dinaikkan, di tengah dan merah. Dilihat pertama.", facts: () => [['level', "1 daripada 3"]] },
  subdominant: { text: "Form subdominan: bersaiz sederhana, di sebelah yang dominan. Dilihat kedua.", facts: () => [['level', "2 daripada 3"], ['forms', `${M.LEVELS[1].n}`]] },
  subordinate: { text: "Form subordinat: kecil, rendah, di tepi. Dilihat terakhir.", facts: () => [['level', "3 daripada 3"], ['forms', `${M.LEVELS[2].n}`]] },
  pedestals: { text: "Tiga belas prinsip mengikut susunan CED.", facts: () => [['principles', `${M.PRINCIPLES.length}`]] },
  current: { text: "Prinsip yang kini disinari.", facts: s => { const p = M.PRINCIPLES[M.sumAt(s).k]; return [['principle', p.name], ["apa itu", p.gloss], ["dalam 3-D", p.how]]; } },
};
