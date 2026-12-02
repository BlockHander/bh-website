// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(x)); return `${(x / 10 ** e).toFixed(n - 1)} × 10<sup>${e}</sup>`; };
const pct = x => `${Math.round(x * 100)}%`;
const CG = M.chargaff(30);

export const PAGES = [
  {
    kicker: "Bab 3", title: "DNA dan replikasinya", sub: "menyalin heliks dua",
    body: `
      <p class="lede">Gen ialah suatu segmen DNA, dan DNA membawa maklumat dalam susunan empat bes. Strukturnya menerangkan sepintas lalu bagaimana maklumat itu disalin.</p>
      <p>Bab ini bermula dengan eksperimen yang menunjukkan gen diperbuat daripada DNA, kemudian heliks dua, eksperimen yang menunjukkan cara ia disalin, jentera pada garpu replikasi, skala kerja itu, dan masalah khas hujung sesuatu kromosom.</p>`,
    cam: { target: [ST.helix, 0, 0], az: -14, el: 10, dist: 22 }, lit: 'pairs', look: {}, scene: 'helix',
    fig: "Heliks berganda",
  },
  {
    kicker: '3.1', title: "Bahan genetik", sub: "protein atau DNA?",
    body: `
      <p class="lede">Kromosom terdiri daripada DNA dan protein. Hingga 1940-an kebanyakan ahli biologi bertaruh pada protein: dua puluh asid amino kelihatan seperti abjad yang lebih kaya daripada empat bes.</p>
      <table class="data">
        <tr><th>tahun</th><th>siapa</th><th>penemuan</th></tr>
        ${M.HISTORY.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}
      </table>
      <p><b>Griffith</b> menyuntik tikus dengan pneumokokus. Bakteria licin (S) yang hidup membunuh tikus itu; bakteria kasar (R) yang hidup atau S yang dimatikan dengan haba tidak; tetapi S yang dimatikan dengan haba dicampur dengan R yang hidup membunuhnya, dan bakteria S yang hidup muncul semula daripada tikus yang mati. Sesuatu daripada sel yang mati telah <b>mentransformasi</b> strain R, secara boleh diwarisi.</p>
      <p><b>Avery, MacLeod dan McCarty</b> menulenkan prinsip transformasi itu dan memusnahkan satu kelas molekul pada satu masa. Enzim yang memusnahkan protein atau RNA membiarkannya aktif; DNase memusnahkannya.</p>
      <p><b>Hershey dan Chase</b>, dalam rajah, melabel fag T2 dengan dua cara. Fag yang ditumbuhkan dengan <sup>35</sup>S mempunyai protein berlabel (DNA tidak mengandungi sulfur); fag yang ditumbuhkan dengan <sup>32</sup>P mempunyai DNA berlabel (kebanyakan protein tidak mengandungi fosforus). Selepas fag menjangkiti bakteria, pengisar dapur menanggalkan salut mereka. <sup>35</sup>S kebanyakannya kekal dalam cecair bersama salut kosong; <sup>32</sup>P masuk ke dalam sel, dan fag baharu menyusul. Yang memasuki sel dan mengarahkan pembentukan fag baharu ialah DNA.</p>`,
    cam: { target: [ST.phage, -0.2, 0], az: 0, el: 3, dist: 22 }, lit: 'phageDNA', look: {}, scene: 'phage',
    fig: "DNA masuk; salut kekal di luar",
  },
  {
    kicker: '3.2', title: "Heliks berganda", sub: "Watson, Crick, Franklin dan Wilkins",
    body: `
      <p class="lede">Pada 1953 James Watson dan Francis Crick mencadangkan struktur itu, berdasarkan gambar sinar-X Rosalind Franklin dan Maurice Wilkins serta pengiraan bes oleh Erwin Chargaff.</p>
      <p>Setiap untai ialah rantai nukleotida: gula deoksiribosa, satu fosfat, dan salah satu daripada empat bes, iaitu purin adenina (A) dan guanina (G) serta pirimidin timina (T) dan sitosina (C). Ikatan fosfodiester menyambung karbon 3′ satu gula kepada karbon 5′ gula berikutnya, jadi sesuatu untai mempunyai arah, 5′ ke 3′.</p>
      <p>Dua untai berlingkar mengelilingi satu sama lain, secara <b>antiselari</b>, dengan bes di dalam. A berpasangan dengan T melalui dua ikatan hidrogen, G dengan C melalui tiga: purin sentiasa menghadap pirimidin, jadi heliks itu sentiasa selebar ${M.HELIX.diameter} nm. B-DNA mempunyai kira-kira ${M.HELIX.turn} pasangan bes setiap lilitan, berjarak ${M.HELIX.rise} nm, ${f(M.PITCH)} nm setiap lilitan.</p>
      <p>Pasangan ini menerangkan <b>petua Chargaff</b>: dalam DNA berantai dua, A = T dan G = C. Jika sesuatu genom ialah ${CG.A}% A, ia ialah ${CG.T}% T, ${CG.G}% G dan ${CG.C}% C. (Virus berantai tunggal tidak semestinya mematuhinya.)</p>
      <p>Untai dalam rajah, 5′-${M.HELIX.seq}-3′, ialah ${pct(M.gc(M.HELIX.seq))} G + C, dipegang pada pasangannya oleh ${M.hbonds(M.HELIX.seq)} ikatan hidrogen. Lebih banyak G + C, lebih banyak ikatan, dan suhu yang lebih tinggi untuk memisahkan untai itu.</p>
      <p>${sci(M.HUMAN_BP)} pasangan bes bagi satu salinan genom sel manusia, pada ${M.HELIX.rise} nm setiap satu, terbentang kira-kira ${f(M.HUMAN_M, 1)} m. Ia mempunyai dua salinan, kira-kira 2 m, yang dimuatkan dalam nukleus selebar beberapa mikrometer.</p>
      <p>Watson dan Crick menamatkan dengan sebuah pernyataan terkenal yang bersahaja: pasangan itu “serta-merta mencadangkan mekanisme penyalinan yang mungkin bagi bahan genetik.”</p>`,
    cam: { target: [ST.helix, 0, 0], az: 0, el: 4, dist: 20 }, lit: 'backbone', look: {}, scene: 'helix',
    fig: "Untai antiselari, bes berpasangan",
  },
  {
    kicker: '3.3', title: "Replikasi separa terpelihara", sub: "Meselson dan Stahl, 1958",
    body: `
      <p class="lede">Jika setiap untai ialah templat, setiap heliks dua baharu patut mengekalkan satu untai lama dan memperoleh satu untai baharu. Matthew Meselson dan Franklin Stahl menguji perkara ini dengan isotop nitrogen.</p>
      <p>Mereka menumbuhkan <i>E. coli</i> selama banyak generasi dalam <sup>15</sup>N, menjadikan semua DNAnya berat, kemudian memindahkannya ke <sup>14</sup>N dan mengambil sampel setiap generasi. Apabila dipusingkan dalam kecerunan sesium klorida, DNA mendap pada tempat yang ketumpatannya sepadan: berat pada ${M.MS.rho.heavy} g/cm³, ringan pada ${M.MS.rho.light}.</p>
      <table class="data">
        <tr><th>generasi</th><th>berat</th><th>hibrid</th><th>ringan</th></tr>
        ${[0, 1, 2, 3, 4].map(n => { const s = M.semi(n); return `<tr><td>${n}</td><td>${pct(s.heavy)}</td><td>${pct(s.hybrid)}</td><td>${pct(s.light)}</td></tr>`; }).join('')}
      </table>
      <p>Selepas satu generasi terdapat satu jalur di pertengahan, pada ${M.MS.rho.hybrid}: setiap molekul separuh lama, separuh baharu. Selepas dua, separuh hibrid dan separuh ringan. Selepas <i>n</i> ≥ 1 generasi, pecahan hibrid ialah 2/2<sup><i>n</i></sup>, kerana dua untai asal tidak pernah hilang dan tidak pernah berpasangan sesama sendiri lagi.</p>
      <p>Model pesaing gagal. Replikasi <b>konservatif</b> (heliks lama dikekalkan utuh) akan memberikan jalur berat dan ringan, tanpa hibrid, selepas satu generasi. Replikasi <b>serakan</b> (lama dan baharu bercampur sepanjang setiap untai) akan memberikan satu jalur pada setiap generasi, bergerak semakin ringan setiap kali, tanpa pernah berpecah kepada dua. Generasi kedua menyingkirkannya.</p>`,
    cam: { target: [ST.ms, 0, 0], az: 0, el: 3, dist: 21 }, lit: 'bands', look: {}, scene: 'ms',
    fig: "Berat, hibrid, ringan",
  },
  {
    kicker: '3.4', title: "Garpu replikasi", sub: "untai pendahulu dan untai mengekor",
    body: `
      <p class="lede">DNA polimerase menambah nukleotida hanya pada hujung 3′, jadi untai baharu tumbuh 5′ → 3′, dan ia tidak boleh memulakan untai daripada ketiadaan. Dua untai pada garpu dibina dengan dua cara berbeza kerana dua peraturan ini.</p>
      <p><b>Helikase</b> membuka heliks induk; protein pengikat untai tunggal mengekalkan kedua-dua untai terpisah; <b>topoisomerase</b> di hadapan garpu memotong dan menyambung semula DNA untuk melepaskan kepuntiran.</p>
      <p><b>Primase</b> meletakkan <b>primer</b> RNA yang pendek, memberi polimerase satu hujung 3′. <b>Untai pendahulu</b> kemudian tumbuh secara berterusan menuju garpu, pada satu primer.</p>
      <p>Templat yang satu lagi berjalan arah bertentangan. Untai baharunya, <b>untai mengekor</b>, dibina secara kepingan, setiap satu dimulakan pada primer baharu berhampiran garpu dan dipanjangkan menjauhinya: <b>serpihan Okazaki</b>, sepanjang ${M.OKAZAKI.bacteria[0]}–${big(M.OKAZAKI.bacteria[1])} nukleotida pada bakteria dan ${M.OKAZAKI.eukaryotes[0]}–${M.OKAZAKI.eukaryotes[1]} pada eukariot.</p>
      <p>Dalam <i>E. coli</i>, DNA polimerase III membina kedua-dua untai, DNA polimerase I menggantikan setiap primer RNA dengan DNA, dan <b>DNA ligase</b> mengedap takuk antara serpihan.</p>
      <table class="data">
        <tr><th>enzim</th><th>tugas</th></tr>
        <tr><td>helikase</td><td>memisahkan untai</td></tr>
        <tr><td>topoisomerase</td><td>melegakan lilitan berlebihan di hadapan garpu</td></tr>
        <tr><td>primase</td><td>membuat primer RNA</td></tr>
        <tr><td>DNA polimerase III</td><td>memanjangkan primer, 5′ → 3′, dan menyemak bacaan</td></tr>
        <tr><td>DNA polimerase I</td><td>membuang primer dan mengisi jurang dengan DNA</td></tr>
        <tr><td>DNA ligase</td><td>menyambung serpihan Okazaki</td></tr>
      </table>`,
    cam: { target: [ST.fork, -1.4, 0], az: 0, el: 3, dist: 29 }, lit: 'lagging', look: {}, scene: 'fork',
    fig: "Berterusan dan berserpihan",
  },
  {
    kicker: '3.5', title: "Asal replikasi dan kelajuan", sub: "satu asal atau puluhan ribu",
    body: `
      <p class="lede">Replikasi bermula pada <b>asal replikasi</b> dan berjalan ke kedua-dua arah daripada setiap satu, jadi setiap asal membentuk dua garpu.</p>
      <p>Kromosom <i>E. coli</i> ialah bulatan sepanjang ${big(M.ECOLI.bp)} pasangan bes dengan satu asal, <i>oriC</i>. Dua garpu, setiap satu kira-kira ${big(M.ECOLI.fork)} nukleotida sesaat, bertemu di bahagian bertentangannya:</p>
      <div class="eq">${tex(String.raw`t = \frac{${(M.ECOLI.bp / 1e6).toFixed(2)} \times 10^{6}}{2 \times ${M.ECOLI.fork}\ \text{s}^{-1}} \approx ${Math.round(M.ECOLI_S / 60)}\ \text{min}`)}</div>
      <p>Namun dalam medium yang kaya, <i>E. coli</i> membahagi kira-kira setiap 20 minit. Ia berbuat demikian dengan memulakan pusingan baharu pada <i>oriC</i> sebelum pusingan terakhir selesai.</p>
      <p>Sel diploid manusia mempunyai kira-kira ${sci(M.HUMAN.bp)} pasangan bes, dan garpunya lebih perlahan, sehingga kira-kira ${M.HUMAN.fork} nukleotida sesaat. Daripada satu asal, penyalinan akan mengambil masa</p>
      <div class="eq">${tex(String.raw`\frac{${(M.HUMAN.bp / 1e9).toFixed(1)} \times 10^{9}}{2 \times ${M.HUMAN.fork}\ \text{s}^{-1}} = ${(M.HUMAN_ONE / 1e7).toFixed(1)} \times 10^{7}\ \text{s}`)}</div>
      <p>atau kira-kira ${f(M.HUMAN_ONE / 3.156e7, 1)} tahun.</p>
      <p>Fasa S mengambil masa kira-kira 8 jam. Walaupun setiap asal bermula serentak, itu memerlukan lebih daripada ${big(Math.ceil(M.HUMAN_MIN_ORIGINS / 50) * 50)} asal; sel manusia mempunyai puluhan ribu. Gelembungnya membesar dan bercantum, seperti dalam rajah.</p>`,
    cam: { target: [ST.ori, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'linear', look: {}, scene: 'ori',
    fig: "Bulatan dengan satu asal, garis dengan banyak asal",
  },
  {
    kicker: '3.6', title: "Telomer", sub: "masalah replikasi hujung",
    body: `
      <p class="lede">Pada hujung kromosom linear, primer terakhir untai mengekor tidak mempunyai DNA di belakangnya untuk menggantikannya. Setiap pusingan, untai baharu terhasil sedikit lebih pendek daripada templatnya.</p>
      <p>Hujung kromosom ditutup dengan <b>telomer</b>: beribu-ribu salinan ulangan pendek, pada manusia 5′-${M.TELO.repeat}-3′, sepanjang kira-kira ${M.TELO.kb[0]}–${M.TELO.kb[1]} kb, berakhir dengan juntai 3′. Telomer ialah penampan: ia memendek menggantikan gen, dan protein yang terikat padanya menghalang hujung itu daripada disalah anggap sebagai kromosom patah.</p>
      <p><b>Telomerase</b>, ditemui oleh Elizabeth Blackburn dan Carol Greider pada 1984, memulihkannya. Ia ialah transkriptase balik yang membawa templat RNAnya sendiri, pada manusia 3′-${M.TELO.template}-5′. Ia memasangkan templat dengan juntai, menambah satu ulangan pada hujung 3′, bergerak sepanjang untai dan mengulangi. Primase dan polimerase kemudian boleh mengisi untai yang satu lagi.</p>
      <p>Sel germa dan sel stem mengekalkan telomerase aktif; kebanyakan sel badan tidak, dan telomernya memendek setiap kali membahagi. Sel manusia dalam kultur berhenti membahagi selepas kira-kira ${M.TELO.hayflick[0]}–${M.TELO.hayflick[1]} pembahagian (had Hayflick). Kira-kira 85–90% kanser menghidupkan semula telomerase, satu cara tumor melepasi had itu.</p>`,
    cam: { target: [ST.telo, 0.3, 0], az: 0, el: 3, dist: 22 }, lit: 'telomerase', look: {}, scene: 'telo',
    fig: "Telomerase menambah TTAGGG",
  },
];

export const PLATES = {
  backbone: { text: "Dua tulang belakang gula–fosfat, berjalan dalam arah bertentangan: satu 5′→3′ dari kiri ke kanan, satu lagi 3′→5′.", facts: () => [["bp setiap lilitan", `${M.HELIX.turn}`], ['rise', `${M.HELIX.rise} nm setiap bp`], ['diameter', `${M.HELIX.diameter} nm`]] },
  pairs: { text: "Pasangan bes: A (merah) dengan T (biru), G (dakwat) dengan C (kelabu). Purin sentiasa menghadap pirimidin.", facts: () => [["G + C", pct(M.gc(M.HELIX.seq))], ["ikatan hidrogen", `${M.hbonds(M.HELIX.seq)}`], ["A–T, G–C", "2 dan 3 ikatan"]] },
  bacterium: { text: "Sel E. coli diserang oleh fag T2.", facts: () => [["di dalam selepas jangkitan", '³²P'], ["di luar selepas pengisaran", "kebanyakan ³⁵S"]] },
  coat: { text: "Salut protein fag, dilabel dengan ³⁵S dalam satu eksperimen. Ia menyuntik dan kekal di luar; pengisar menanggalkannya.", facts: () => [["dilabel dengan", "³⁵S (sulfur dalam metionina, sisteina)"]] },
  phageDNA: { text: "DNA fag, dilabel dengan ³²P dalam eksperimen yang lain. Ia memasuki sel dan mengarahkan pembentukan fag baharu.", facts: () => [["dilabel dengan", "³²P (tulang belakang fosfat)"]] },
  tube: { text: "Tiub emparan sesium klorida. Apabila dipusing laju, ia membentuk kecerunan ketumpatan, dan DNA mendap pada tempat yang ketumpatannya sepadan.", facts: () => Object.entries(M.MS.rho).map(([k, v]) => [k, `${v} g/cm³`]) },
  bands: { text: "Jalur DNA, setiap satu dengan dupleks yang dikandunginya: untai ¹⁵N biru, untai ¹⁴N merah. Ketebalan jalur ialah bahagian DNA.", facts: s => { const n = M.genAt(s.c), r = M.semi(n); return [['generation', `${n}`], ['heavy', pct(r.heavy)], ['hybrid', pct(r.hybrid)], ['light', pct(r.light)]]; } },
  templates: { text: "Dua untai induk, dibuka pada garpu. Setiap satu disalin; hujung 3′ dan 5′ nya menghala ke arah bertentangan.", facts: () => [["untai baharu tumbuh", "5′ → 3′ sahaja"]] },
  leading: { text: "Untai pendahulu, dibina secara berterusan menuju garpu daripada satu primer.", facts: s => [['made', `${Math.round(100 * (M.leadTip(M.phase(s.c, M.FORK.run)) - M.FORK.left) / (M.FORK.knee - 0.2 - M.FORK.left))}%`]] },
  lagging: { text: "Untai mengekor, dibina menjauhi garpu dalam serpihan Okazaki, setiap satu pada primernya sendiri, kemudian disambung oleh ligase.", facts: () => [['bacteria', `${M.OKAZAKI.bacteria.join('–')} nt`], ['eukaryotes', `${M.OKAZAKI.eukaryotes.join('–')} nt`]] },
  primers: { text: "Primer RNA (biru), beberapa nukleotida RNA yang diletakkan oleh primase. DNA polimerase I kemudian menggantikannya dengan DNA.", facts: () => [["dihasilkan oleh", 'primase'], ["dibuang oleh", "DNA polimerase I"]] },
  enzymes: { text: "Helikase (cincin pada garpu), topoisomerase (di hadapannya), dan ligase (titik gelap yang mengedap serpihan).", facts: () => [['helicase', 'unwinds'], ['topoisomerase', "melegakan kepuntiran"], ['ligase', "mengedap takuk"]] },
  circle: { text: "Kromosom bakteria: satu bulatan, satu asal replikasi. Dua garpu bergerak mengelilinginya dan bertemu pada terminus.", facts: () => [["E. coli", `${big(M.ECOLI.bp)} bp`], ['time', `≈ ${Math.round(M.ECOLI_S / 60)} min`]] },
  linear: { text: "Segmen kromosom eukariot dengan empat asal replikasi yang bermula pada masa berbeza. Gelembungnya membesar dan bercantum.", facts: () => [["satu asal, manusia", `≈ ${f(M.HUMAN_ONE / 3.156e7, 1)} tahun`], ["asal diperlukan", `> ${big(Math.ceil(M.HUMAN_MIN_ORIGINS / 50) * 50)}`]] },
  chromEnd: { text: "Hujung kromosom: untai yang berakhir pada 3′ menjulur, dan untai yang satu lagi tidak dapat disiapkan selepas primer terakhirnya dibuang.", facts: () => [["ulangan manusia", `5′-${M.TELO.repeat}-3′`], ['length', `${M.TELO.kb.join('–')} kb`]] },
  telomerase: { text: "Telomerase: satu protein (transkriptase balik) dan satu RNA. RNA itu berpasangan dengan juntai dan menjadi templat bagi ulangan baharu.", facts: () => [["templat RNA", `3′-${M.TELO.template}-5′`]] },
  newRepeats: { text: "Ulangan yang telah ditambah oleh telomerase, satu nukleotida pada satu masa, TTAGGG berulang-ulang.", facts: s => [["ulangan ditambah", `${Math.floor(M.teloAdded(M.phase(s.c, M.TELO.run)))}`]] },
};
