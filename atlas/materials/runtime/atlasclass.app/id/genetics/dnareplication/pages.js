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
    kicker: "Bab 3", title: "DNA dan replikasinya", sub: "menyalin heliks ganda",
    body: `
      <p class="lede">Gen adalah sepotong DNA, dan DNA membawa informasi dalam urutan empat basa. Strukturnya menjelaskan sekilas bagaimana informasi itu disalin.</p>
      <p>Bab ini dimulai dengan percobaan yang menunjukkan bahwa gen tersusun dari DNA, lalu heliks ganda, percobaan yang menunjukkan cara DNA disalin, mesin molekuler pada garpu replikasi, besarnya pekerjaan itu, dan masalah khusus pada ujung kromosom.</p>`,
    cam: { target: [ST.helix, 0, 0], az: -14, el: 10, dist: 22 }, lit: 'pairs', look: {}, scene: 'helix',
    fig: "Heliks ganda",
  },
  {
    kicker: '3.1', title: "Materi genetik", sub: "protein atau DNA?",
    body: `
      <p class="lede">Kromosom tersusun dari DNA dan protein. Sampai tahun 1940-an kebanyakan ahli biologi bertaruh pada protein: dua puluh asam amino tampak sebagai abjad yang lebih kaya daripada empat basa.</p>
      <table class="data">
        <tr><th>tahun</th><th>siapa</th><th>temuan</th></tr>
        ${M.HISTORY.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('')}
      </table>
      <p><b>Griffith</b> menyuntikkan pneumokokus ke tikus. Bakteri halus (S) yang hidup membunuh tikus; bakteri kasar (R) yang hidup atau S yang dimatikan dengan panas tidak; tetapi S yang dimatikan dengan panas dicampur R hidup membunuhnya, dan bakteri S hidup muncul kembali dari tikus yang mati. Sesuatu dari sel yang mati telah <b>mentransformasi</b> galur R, secara menurun.</p>
      <p><b>Avery, MacLeod, dan McCarty</b> memurnikan prinsip transformasi dan merusak satu golongan molekul pada satu waktu. Enzim yang merusak protein atau RNA membuatnya tetap aktif; DNase merusaknya.</p>
      <p><b>Hershey dan Chase</b>, pada gambar, menandai fag T2 dengan dua cara. Fag yang ditumbuhkan dengan <sup>35</sup>S memiliki protein bertanda (DNA tidak mengandung belerang); fag yang ditumbuhkan dengan <sup>32</sup>P memiliki DNA bertanda (kebanyakan protein tidak mengandung fosfor). Setelah fag menginfeksi bakteri, blender dapur melepaskan selubungnya. <sup>35</sup>S sebagian besar tetap berada di cairan bersama selubung kosong; <sup>32</sup>P masuk ke dalam sel, dan fag baru menyusul. Yang masuk ke dalam sel dan mengarahkan pembentukan fag baru adalah DNA.</p>`,
    cam: { target: [ST.phage, -0.2, 0], az: 0, el: 3, dist: 22 }, lit: 'phageDNA', look: {}, scene: 'phage',
    fig: "DNA masuk; selubung tetap di luar",
  },
  {
    kicker: '3.2', title: "Heliks ganda", sub: "Watson, Crick, Franklin, dan Wilkins",
    body: `
      <p class="lede">Pada 1953 James Watson dan Francis Crick mengusulkan strukturnya, berdasarkan foto sinar-X karya Rosalind Franklin dan Maurice Wilkins serta hitungan basa oleh Erwin Chargaff.</p>
      <p>Setiap untai adalah rantai nukleotida: gula deoksiribosa, fosfat, dan satu dari empat basa, yaitu purin adenin (A) dan guanin (G) serta pirimidin timin (T) dan sitosin (C). Ikatan fosfodiester menghubungkan karbon 3′ satu gula dengan karbon 5′ gula berikutnya, sehingga untai memiliki arah, 5′ ke 3′.</p>
      <p>Dua untai melilit satu sama lain secara <b>antiparalel</b>, dengan basa di dalam. A berpasangan dengan T melalui dua ikatan hidrogen, G dengan C melalui tiga: purin selalu berhadapan dengan pirimidin, sehingga lebar heliks tetap ${M.HELIX.diameter} nm. DNA-B memiliki sekitar ${M.HELIX.turn} pasangan basa per putaran, berjarak ${M.HELIX.rise} nm, jadi ${f(M.PITCH)} nm per putaran.</p>
      <p>Pemasangan ini menjelaskan <b>aturan Chargaff</b>: pada DNA untai ganda, A = T dan G = C. Jika suatu genom mengandung ${CG.A}% A, maka genom itu mengandung ${CG.T}% T, ${CG.G}% G, dan ${CG.C}% C. (Virus untai tunggal tidak harus mengikutinya.)</p>
      <p>Untai pada gambar, 5′-${M.HELIX.seq}-3′, mengandung ${pct(M.gc(M.HELIX.seq))} G + C, dan terikat pada pasangannya oleh ${M.hbonds(M.HELIX.seq)} ikatan hidrogen. Semakin banyak G + C, semakin banyak ikatan, dan semakin tinggi suhu untuk memisahkan untai.</p>
      <p>${sci(M.HUMAN_BP)} pasangan basa dalam satu salinan genom sel manusia, masing-masing ${M.HELIX.rise} nm, membentang sekitar ${f(M.HUMAN_M, 1)} m. Sel itu memiliki dua salinan, sekitar 2 m, yang dikemas dalam nukleus selebar beberapa mikrometer.</p>
      <p>Watson dan Crick menutup dengan pernyataan terkenal yang sangat sederhana: pemasangan itu “segera menunjukkan kemungkinan mekanisme penyalinan materi genetik.”</p>`,
    cam: { target: [ST.helix, 0, 0], az: 0, el: 4, dist: 20 }, lit: 'backbone', look: {}, scene: 'helix',
    fig: "Untai antiparalel, basa berpasangan",
  },
  {
    kicker: '3.3', title: "Replikasi semikonservatif", sub: "Meselson dan Stahl, 1958",
    body: `
      <p class="lede">Jika setiap untai adalah cetakan, setiap heliks ganda baru seharusnya mempertahankan satu untai lama dan mendapat satu untai baru. Matthew Meselson dan Franklin Stahl mengujinya dengan isotop nitrogen.</p>
      <p>Mereka menumbuhkan <i>E. coli</i> selama banyak generasi pada <sup>15</sup>N sehingga seluruh DNA-nya berat, lalu memindahkannya ke <sup>14</sup>N dan mengambil sampel tiap generasi. Dengan sentrifugasi dalam gradien sesium klorida, DNA mengendap di tempat kerapatannya sesuai: berat pada ${M.MS.rho.heavy} g/cm³, ringan pada ${M.MS.rho.light}.</p>
      <table class="data">
        <tr><th>generasi</th><th>berat</th><th>hibrid</th><th>ringan</th></tr>
        ${[0, 1, 2, 3, 4].map(n => { const s = M.semi(n); return `<tr><td>${n}</td><td>${pct(s.heavy)}</td><td>${pct(s.hybrid)}</td><td>${pct(s.light)}</td></tr>`; }).join('')}
      </table>
      <p>Setelah satu generasi terdapat satu pita tepat di tengah, pada ${M.MS.rho.hybrid}: setiap molekul separuh lama, separuh baru. Setelah dua generasi, separuh hibrid dan separuh ringan. Setelah <i>n</i> ≥ 1 generasi, fraksi hibrid adalah 2/2<sup><i>n</i></sup>, karena kedua untai asli tidak pernah hilang dan tidak pernah berpasangan satu sama lain lagi.</p>
      <p>Model pesaingnya gagal. Replikasi <b>konservatif</b> (heliks lama tetap utuh) akan menghasilkan pita berat dan ringan, tanpa hibrid, setelah satu generasi. Replikasi <b>dispersif</b> (lama dan baru bercampur sepanjang tiap untai) akan menghasilkan satu pita pada setiap generasi, yang makin ringan tiap kali, tanpa pernah terpecah menjadi dua. Generasi kedua menyingkirkannya.</p>`,
    cam: { target: [ST.ms, 0, 0], az: 0, el: 3, dist: 21 }, lit: 'bands', look: {}, scene: 'ms',
    fig: "Berat, hibrid, ringan",
  },
  {
    kicker: '3.4', title: "Garpu replikasi", sub: "untai pemandu dan untai tertinggal",
    body: `
      <p class="lede">DNA polimerase hanya menambahkan nukleotida pada ujung 3′, sehingga untai baru memanjang 5′ → 3′, dan enzim ini tidak dapat memulai untai dari nol. Kedua untai pada garpu dibuat dengan dua cara berbeda karena dua aturan ini.</p>
      <p><b>Helikase</b> membuka heliks induk; protein pengikat untai tunggal menjaga kedua untai tetap terpisah; <b>topoisomerase</b> di depan garpu memotong dan menyambung kembali DNA untuk melepaskan puntiran.</p>
      <p><b>Primase</b> memasang <b>primer</b> RNA pendek, yang memberi polimerase sebuah ujung 3′. <b>Untai pemandu</b> kemudian memanjang terus-menerus menuju garpu, pada satu primer.</p>
      <p>Cetakan yang lain berjalan berlawanan arah. Untai barunya, <b>untai tertinggal</b>, dibuat dalam potongan-potongan, masing-masing dimulai pada primer baru di dekat garpu dan memanjang menjauhinya: <b>fragmen Okazaki</b>, panjangnya ${M.OKAZAKI.bacteria[0]}–${big(M.OKAZAKI.bacteria[1])} nukleotida pada bakteri dan ${M.OKAZAKI.eukaryotes[0]}–${M.OKAZAKI.eukaryotes[1]} pada eukariota.</p>
      <p>Pada <i>E. coli</i>, DNA polimerase III membuat kedua untai, DNA polimerase I mengganti setiap primer RNA dengan DNA, dan <b>DNA ligase</b> menutup takik di antara fragmen.</p>
      <table class="data">
        <tr><th>enzim</th><th>tugas</th></tr>
        <tr><td>helikase</td><td>memisahkan kedua untai</td></tr>
        <tr><td>topoisomerase</td><td>melepaskan puntiran berlebih di depan garpu</td></tr>
        <tr><td>primase</td><td>membuat primer RNA</td></tr>
        <tr><td>DNA polimerase III</td><td>memperpanjang primer, 5′ → 3′, dan memeriksa ulang (proofreading)</td></tr>
        <tr><td>DNA polimerase I</td><td>membuang primer dan mengisi celah dengan DNA</td></tr>
        <tr><td>DNA ligase</td><td>menyambung fragmen Okazaki</td></tr>
      </table>`,
    cam: { target: [ST.fork, -1.4, 0], az: 0, el: 3, dist: 29 }, lit: 'lagging', look: {}, scene: 'fork',
    fig: "Terus-menerus dan berfragmen",
  },
  {
    kicker: '3.5', title: "Titik awal dan kecepatan", sub: "satu titik awal atau puluhan ribu",
    body: `
      <p class="lede">Replikasi dimulai pada <b>titik awal</b> (origin) dan berjalan ke dua arah dari masing-masing titik, sehingga setiap titik awal membentuk dua garpu.</p>
      <p>Kromosom <i>E. coli</i> berupa lingkaran dengan ${big(M.ECOLI.bp)} pasangan basa dan satu titik awal, <i>oriC</i>. Dua garpu, masing-masing sekitar ${big(M.ECOLI.fork)} nukleotida per detik, bertemu di seberangnya:</p>
      <div class="eq">${tex(String.raw`t = \frac{${(M.ECOLI.bp / 1e6).toFixed(2)} \times 10^{6}}{2 \times ${M.ECOLI.fork}\ \text{s}^{-1}} \approx ${Math.round(M.ECOLI_S / 60)}\ \text{min}`)}</div>
      <p>Namun pada medium kaya, <i>E. coli</i> membelah setiap 20 menit atau lebih. Bakteri ini bisa melakukannya dengan memulai putaran baru pada <i>oriC</i> sebelum putaran sebelumnya selesai.</p>
      <p>Sel diploid manusia memiliki sekitar ${sci(M.HUMAN.bp)} pasangan basa, dan garpunya lebih lambat, hingga sekitar ${M.HUMAN.fork} nukleotida per detik. Dari satu titik awal, penyalinan akan memakan waktu</p>
      <div class="eq">${tex(String.raw`\frac{${(M.HUMAN.bp / 1e9).toFixed(1)} \times 10^{9}}{2 \times ${M.HUMAN.fork}\ \text{s}^{-1}} = ${(M.HUMAN_ONE / 1e7).toFixed(1)} \times 10^{7}\ \text{s}`)}</div>
      <p>atau sekitar ${f(M.HUMAN_ONE / 3.156e7, 1)} tahun.</p>
      <p>Fase S berlangsung sekitar 8 jam. Bahkan jika semua titik awal aktif sekaligus, diperlukan lebih dari ${big(Math.ceil(M.HUMAN_MIN_ORIGINS / 50) * 50)} titik awal; sel manusia memiliki puluhan ribu. Gelembung-gelembungnya membesar dan menyatu, seperti pada gambar.</p>`,
    cam: { target: [ST.ori, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'linear', look: {}, scene: 'ori',
    fig: "Lingkaran dengan satu titik awal, garis dengan banyak titik awal",
  },
  {
    kicker: '3.6', title: "Telomer", sub: "masalah replikasi ujung kromosom",
    body: `
      <p class="lede">Pada ujung paling akhir kromosom linear, primer terakhir untai tertinggal tidak memiliki DNA di belakangnya untuk diganti. Pada setiap putaran, untai baru menjadi sedikit lebih pendek daripada cetakannya.</p>
      <p>Ujung kromosom ditutup oleh <b>telomer</b>: ribuan salinan pengulangan pendek, pada manusia 5′-${M.TELO.repeat}-3′, panjangnya sekitar ${M.TELO.kb[0]}–${M.TELO.kb[1]} kb, dan berakhir dengan juntaian 3′. Telomer adalah penyangga: telomerlah yang memendek, bukan gen, dan protein yang terikat padanya mencegah ujung itu disangka kromosom yang putus.</p>
      <p><b>Telomerase</b>, ditemukan oleh Elizabeth Blackburn dan Carol Greider pada 1984, memulihkannya. Enzim ini adalah transkriptase balik yang membawa cetakan RNA-nya sendiri, pada manusia 3′-${M.TELO.template}-5′. Enzim memasangkan cetakan dengan juntaian, menambahkan satu pengulangan pada ujung 3′, bergeser, lalu mengulanginya. Primase dan polimerase kemudian dapat mengisi untai yang lain.</p>
      <p>Sel germinal dan sel punca menjaga telomerase tetap aktif; kebanyakan sel tubuh tidak, dan telomernya memendek pada setiap pembelahan. Sel manusia dalam kultur berhenti membelah setelah sekitar ${M.TELO.hayflick[0]}–${M.TELO.hayflick[1]} pembelahan (batas Hayflick). Sekitar 85–90% kanker mengaktifkan kembali telomerase, salah satu cara tumor lolos dari batas itu.</p>`,
    cam: { target: [ST.telo, 0.3, 0], az: 0, el: 3, dist: 22 }, lit: 'telomerase', look: {}, scene: 'telo',
    fig: "Telomerase menambahkan TTAGGG",
  },
];

export const PLATES = {
  backbone: { text: "Dua rangka gula–fosfat yang berjalan berlawanan arah: satu 5′→3′ dari kiri ke kanan, yang lain 3′→5′.", facts: () => [["pb per putaran", `${M.HELIX.turn}`], ['rise', `${M.HELIX.rise} nm per pb`], ['diameter', `${M.HELIX.diameter} nm`]] },
  pairs: { text: "Pasangan basa: A (merah) dengan T (biru), G (tinta) dengan C (abu-abu). Purin selalu berhadapan dengan pirimidin.", facts: () => [["G + C", pct(M.gc(M.HELIX.seq))], ["ikatan hidrogen", `${M.hbonds(M.HELIX.seq)}`], ["A–T, G–C", "2 dan 3 ikatan"]] },
  bacterium: { text: "Sel E. coli yang diserang fag T2.", facts: () => [["di dalam setelah infeksi", '³²P'], ["di luar setelah diblender", "sebagian besar ³⁵S"]] },
  coat: { text: "Selubung protein fag, ditandai dengan ³⁵S pada satu percobaan. Fag menyuntikkan DNA dan selubungnya tetap di luar; blender melepaskannya.", facts: () => [["ditandai dengan", "³⁵S (belerang pada metionin, sistein)"]] },
  phageDNA: { text: "DNA fag, ditandai dengan ³²P pada percobaan yang lain. DNA ini masuk ke dalam sel dan mengarahkan pembuatan fag baru.", facts: () => [["ditandai dengan", "³²P (rangka fosfat)"]] },
  tube: { text: "Tabung sentrifuge berisi sesium klorida. Jika diputar kencang, tabung membentuk gradien kerapatan, dan DNA mengendap di tempat kerapatannya sesuai.", facts: () => Object.entries(M.MS.rho).map(([k, v]) => [k, `${v} g/cm³`]) },
  bands: { text: "Pita-pita DNA, masing-masing dengan dupleks yang dikandungnya: untai ¹⁵N biru, untai ¹⁴N merah. Ketebalan pita adalah bagian DNA-nya.", facts: s => { const n = M.genAt(s.c), r = M.semi(n); return [['generation', `${n}`], ['heavy', pct(r.heavy)], ['hybrid', pct(r.hybrid)], ['light', pct(r.light)]]; } },
  templates: { text: "Dua untai induk yang terbuka pada garpu. Masing-masing disalin; ujung 3′ dan 5′-nya mengarah berlawanan.", facts: () => [["untai baru memanjang", "hanya 5′ → 3′"]] },
  leading: { text: "Untai pemandu, dibuat terus-menerus menuju garpu dari satu primer.", facts: s => [['made', `${Math.round(100 * (M.leadTip(M.phase(s.c, M.FORK.run)) - M.FORK.left) / (M.FORK.knee - 0.2 - M.FORK.left))}%`]] },
  lagging: { text: "Untai tertinggal, dibuat menjauhi garpu dalam fragmen Okazaki, masing-masing pada primernya sendiri, lalu disambung oleh ligase.", facts: () => [['bacteria', `${M.OKAZAKI.bacteria.join('–')} nt`], ['eukaryotes', `${M.OKAZAKI.eukaryotes.join('–')} nt`]] },
  primers: { text: "Primer RNA (biru), beberapa nukleotida RNA yang dipasang oleh primase. DNA polimerase I kemudian menggantinya dengan DNA.", facts: () => [["dibuat oleh", 'primase'], ["dibuang oleh", "DNA polimerase I"]] },
  enzymes: { text: "Helikase (cincin pada garpu), topoisomerase (di depannya), dan ligase (titik gelap yang menutup fragmen).", facts: () => [['helicase', 'unwinds'], ['topoisomerase', "melepaskan puntiran"], ['ligase', "menutup takik"]] },
  circle: { text: "Kromosom bakteri: satu lingkaran, satu titik awal. Kedua garpu berjalan mengelilinginya dan bertemu di terminus.", facts: () => [["E. coli", `${big(M.ECOLI.bp)} bp`], ['time', `≈ ${Math.round(M.ECOLI_S / 60)} menit`]] },
  linear: { text: "Sepotong kromosom eukariota dengan empat titik awal yang aktif pada waktu berbeda. Gelembungnya membesar dan menyatu.", facts: () => [["satu titik awal, manusia", `≈ ${f(M.HUMAN_ONE / 3.156e7, 1)} tahun`], ["titik awal yang diperlukan", `> ${big(Math.ceil(M.HUMAN_MIN_ORIGINS / 50) * 50)}`]] },
  chromEnd: { text: "Ujung kromosom: untai yang berakhir di 3′ menjulur, dan untai yang lain tidak dapat diselesaikan setelah primer terakhirnya dibuang.", facts: () => [["pengulangan pada manusia", `5′-${M.TELO.repeat}-3′`], ['length', `${M.TELO.kb.join('–')} kb`]] },
  telomerase: { text: "Telomerase: protein (transkriptase balik) dan RNA. RNA itu berpasangan dengan juntaian dan menjadi cetakan bagi pengulangan baru.", facts: () => [["cetakan RNA", `3′-${M.TELO.template}-5′`]] },
  newRepeats: { text: "Pengulangan yang ditambahkan telomerase, satu nukleotida demi satu, TTAGGG berulang-ulang.", facts: s => [["pengulangan ditambahkan", `${Math.floor(M.teloAdded(M.phase(s.c, M.TELO.run)))}`]] },
};
