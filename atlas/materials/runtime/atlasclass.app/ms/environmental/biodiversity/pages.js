// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');
const pct = x => `${Math.round(x * 100)}%`;
const [A, B, C] = M.PLOTS.list, [NEAR, FAR] = M.ISLANDS, I = M.ISL, T = M.TOL, S = M.SEL, SEA = M.SEA, CK = M.CATSKILL;
// the sum of squared shares, grouped: 4(5/20)^2, (17/20)^2 + 3(1/20)^2
const share = ns => { const N = ns.reduce((a, b) => a + b, 0), c = new Map(); ns.filter(n => n).forEach(n => c.set(n, (c.get(n) || 0) + 1)); const t = [...c].map(([n, m]) => `${m > 1 ? m : ''}(${n}/${N})^2`); return t.length > 1 ? `\\left[${t.join(' + ')}\\right]` : t[0]; };
const letters = ks => ks.map(j => 'ABCDE'[j]).join(', ');
const kept = [0, 1, 2, 3, 4].filter(j => M.shareAfter(j) > 0), lost = [0, 1, 2, 3, 4].filter(j => !M.shareAfter(j));

export const PAGES = [
  {
    kicker: "Bab 2", title: "Dunia hidupan: kepelbagaian biologi", sub: "kepelbagaian, nilainya, dan bagaimana ia berubah",
    body: `
      <p class="lede">Biodiversiti ialah kepelbagaian hidupan: gen dalam populasi, spesies dalam komuniti, dan habitat merentasi landskap.</p>
      <p>Rajah ini ialah model bagaimana spesies terkumpul di pulau. Spesies baharu tiba dari tanah besar (biru) dan yang lain pupus (merah). Di pulau besar yang dekat dengan tanah besar, kedua-duanya seimbang pada ${NEAR.S} spesies; di pulau kecil yang jauh, hanya ${FAR.S}.</p>
      <p>Bab ini bermula dengan bagaimana biodiversiti diukur dan mengapa ia menjadikan ekosistem berdaya tahan, dan apa yang diberikan ekosistem kepada manusia secara percuma. Kemudian ia bertanya apa yang menghadkan di mana setiap spesies boleh hidup: pulau, toleransi terhadap keadaan, dan gangguan semula jadi daripada ribut hingga zaman ais. Ia berakhir dengan bagaimana populasi menyesuaikan diri melalui pemilihan semula jadi, dan bagaimana komuniti membina semula selepas gangguan, melalui suksesi.</p>`,
    cam: { target: [ST.island + 0.4, 1.4, 0], az: 0, el: 30, dist: 34 }, lit: 'nearIsl', look: {}, scene: 'island',
    fig: "Spesies di pulau",
  },
  {
    kicker: '2.1', title: "Pengenalan kepada biodiversiti", sub: "kepelbagaian genetik, spesies dan habitat",
    body: `
      <p class="lede">Biodiversiti terdapat pada tiga aras: <b>kepelbagaian genetik</b> dalam populasi, <b>kepelbagaian spesies</b> dalam komuniti, dan <b>kepelbagaian habitat</b> dalam ekosistem atau landskap.</p>
      <p><b>Kekayaan spesies</b> ialah bilangan spesies yang berbeza. <b>Kesamaan spesies</b> ialah betapa sekata individu tersebar di antara mereka, kelimpahan relatif mereka. Sesebuah komuniti boleh kaya tetapi tidak sekata.</p>
      <p><b>Rajah.</b> Pelajar mengira tiga plot yang masing-masing 20 pokok, satu pokok pada satu masa. A dan B mempunyai kekayaan yang sama, ${M.richness(A.counts)} spesies, tetapi A sekata (${A.counts.join(', ')}) dan B didominasi oleh satu (${B.counts.join(', ')}). C sekata tetapi hanya mempunyai ${M.richness(C.counts)}. Indeks kepelbagaian Simpson menggabungkan kekayaan dan kesamaan:</p>
      <div class="eq">${tex(String.raw`D = 1 - \sum \left(\frac{n}{N}\right)^2`)}</div>
      <div class="eq">${tex(String.raw`\text{A: } 1 - ${share(A.counts)} = ${F(M.simpson(A.counts))}`)}</div>
      <div class="eq">${tex(String.raw`\text{B: } 1 - ${share(B.counts)} = ${F(M.simpson(B.counts))}`)}</div>
      <p>C, yang sekata tetapi mempunyai separuh bilangan spesies, mendapat ${F(M.simpson(C.counts))}. Di sini <i>n</i> ialah bilangan satu spesies dan <i>N</i> bilangan semua spesies. Indeks ini ialah kebarangkalian bahawa dua pokok yang dipilih secara rawak ialah spesies yang berbeza.</p>
      <p><b>Mengapa ia penting.</b> Ekosistem dengan lebih banyak spesies lebih berkemungkinan pulih daripada gangguan: jika satu spesies hilang, yang lain boleh mengisi peranannya. Apabila habitat hilang, spesies <b>pakar</b>, yang memerlukan keadaan sempit atau satu makanan, lenyap dahulu, diikuti oleh <b>generalis</b>. Spesies yang memerlukan wilayah luas, seperti serigala dan kucing besar, juga merosot.</p>`,
    cam: { target: [ST.plots, 0.6, 0.2], az: 0, el: 34, dist: 38 }, lit: 'tally', look: {}, scene: 'plots',
    fig: "Mengira tiga plot",
  },
  {
    kicker: '2.1', title: "Kepelbagaian genetik dan kesesakan", sub: "mengapa populasi kecil mudah rapuh",
    body: `
      <p class="lede">Semakin pelbagai secara genetik sesuatu populasi, semakin baik ia dapat bertindak balas terhadap tekanan alam sekitar seperti penyakit baharu, kemarau atau suhu yang meningkat: sesetengah individu berkemungkinan membawa alel yang membantu mereka bertahan.</p>
      <p><b>Kesesakan populasi</b> ialah penurunan mendadak dalam saiz populasi, akibat bencana, penyakit, atau pemburuan berlebihan. Beberapa yang terselamat hanya membawa sebahagian alel populasi, dan alel yang tiada pada mereka hilang walaupun populasi pulih.</p>
      <p><b>Rajah.</b> ${M.BOT_N} individu membawa ${M.ALLELES_BEFORE} alel satu gen, A hingga E (satu bentuk bagi setiap satu), dalam bilangan ${M.BOT.counts.join(', ')}. Satu bencana membunuh semua kecuali ${M.SURV.length}, secara rawak. Yang terselamat membawa alel ${letters(kept)}. Mereka membiak semula kepada ${M.BOT_N}, tetapi setiap daripada mereka mewarisi ${letters(kept)}: alel ${letters(lost)} telah hilang, walaupun ${letters(lost)} membentuk ${pct((M.BOT.counts[lost[0]] + M.BOT.counts[lost[1]]) / M.BOT_N)} populasi asal.</p>
      <p><b>Kes sebenar.</b> Anjing laut gajah utara diburu hingga mungkin ${M.SEALS.low} ekor menjelang ${M.SEALS.lowYear}. Setelah dilindungi, kini bilangannya melebihi ${k(Math.floor(M.SEALS.now / 1e5) * 1e5)}, tetapi ia mempunyai sangat sedikit variasi genetik, jadi satu penyakit baharu sahaja boleh mengancam kesemuanya.</p>
      <p>Populasi kecil juga kehilangan alel secara kebetulan dari satu generasi ke generasi berikutnya, dan pembiakan dalam menjadikan sifat resesif yang berbahaya lebih lazim. Pemuliharaan cuba mengekalkan populasi yang besar dan bersambung.</p>`,
    cam: { target: [ST.bottle, 0.2, 0.3], az: 0, el: 40, dist: 30 }, lit: 'lost', look: {}, scene: 'bottle',
    fig: "Kesesakan populasi",
  },
  {
    kicker: '2.2', title: "Perkhidmatan ekosistem", sub: "apa yang dilakukan ekosistem untuk manusia",
    body: `
      <p class="lede">Ekosistem memberikan manfaat kepada manusia, yang dipanggil <b>perkhidmatan ekosistem</b>. Ia terbahagi kepada empat kategori.</p>
      <table class="data">
        <tr><th>perkhidmatan</th><th>apakah itu</th><th>contoh</th></tr>
        <tr><td>penyediaan</td><td>barangan yang diambil terus daripada ekosistem</td><td>makanan, air tawar, kayu balak, gentian, ubat-ubatan</td></tr>
        <tr><td>pengawalaturan</td><td>manfaat daripada pengawalaturan proses semula jadi</td><td>pengawalaturan iklim melalui penyimpanan karbon, kawalan banjir, penulenan air dan udara</td></tr>
        <tr><td>budaya</td><td>manfaat bukan material</td><td>rekreasi, pelancongan, nilai kerohanian, kajian saintifik</td></tr>
        <tr><td>sokongan</td><td>proses yang menjadi tempat bergantung setiap perkhidmatan lain</td><td>kitaran nutrien, pembentukan tanah, pengeluaran primer, habitat</td></tr>
      </table>
      <p>Pendebungaan tanaman oleh lebah juga satu perkhidmatan; sesetengah senarai mengelaskannya sebagai pengawalaturan, yang lain sebagai sokongan.</p>
      <p><b>Rajah.</b> Hujan turun ke atas dua cerun. Pada cerun berhutan, daun, sarap dan akar memperlahankan air, dan kebanyakannya meresap ke dalam tanah (biru), mengisi semula air bawah tanah dan membebaskannya dengan perlahan dan tertapis. Dalam model ini hanya ${pct(M.RAIN.runoff.forest)} yang mengalir pergi. Pada cerun yang ditebang ${pct(M.RAIN.runoff.cleared)} mengalir pergi, dengan pantas, membawa tanah (merah) ke sungai: banjir, air berlumpur, tanah atas hilang. Kawalan banjir dan penulenan air oleh hutan ialah perkhidmatan pengawalaturan.</p>
      <p><b>Perkhidmatan mempunyai nilai ekonomi.</b> Bandar New York mendapat air minumannya daripada Pergunungan Catskill. Pada 1990-an, dan bukan membina loji penapisan yang dianggarkan berharga $${CK.plant[0]}–${CK.plant[1]} bilion, bandar itu membelanjakan kira-kira $${CK.protect} bilion melindungi kawasan tadahan, membiarkan hutan dan tanah membersihkan air.</p>
      <p>Aktiviti manusia, seperti penebangan habis, pengeringan tanah bencah dan tangkapan ikan berlebihan, mengganggu perkhidmatan ekosistem, dengan akibat ekologi dan ekonomi.</p>`,
    cam: { target: [ST.services + 0.4, 1.4, 0], az: 24, el: 22, dist: 36 }, lit: 'infil', look: {}, scene: 'services',
    fig: "Hujan di atas dua cerun",
  },
  {
    kicker: '2.3', title: "Biogeografi pulau", sub: "saiz, jarak, dan spesies yang dimiliki sebuah pulau",
    body: `
      <p class="lede"><b>Biogeografi pulau</b> mengkaji hubungan ekologi dan taburan organisma di pulau, dan bagaimana komuniti mereka distruktur. Setiap spesies di pulau tiba dari tempat lain pada suatu ketika, atau berevolusi daripada yang demikian.</p>
      <p><b>Model keseimbangan.</b> Spesies sampai ke pulau daripada kolam tanah besar, di sini ${I.P} spesies. Semakin sedikit yang sudah ada di pulau, semakin banyak pendatang yang baharu, jadi <b>kadar imigrasi</b> jatuh apabila spesies terkumpul. Semakin banyak yang ada, semakin banyak yang boleh pupus, jadi <b>kadar kepupusan</b> naik. Di mana kedua-dua garis bersilang, ketibaan mengimbangi kehilangan dan bilangan spesies kekal tetap, walaupun spesies mana yang hadir terus berubah.</p>
      <ul>
        <li><b>Jarak:</b> pulau yang dekat menerima lebih banyak pendatang. Di sini imigrasi bermula pada ${I.a.near} spesies baharu seabad di pulau dekat dan ${I.a.far} di pulau jauh.</li>
        <li><b>Saiz:</b> pulau besar mempunyai lebih banyak habitat dan populasi yang lebih besar, yang kurang berkemungkinan pupus. Di sini kadar kepupusan setiap spesies ialah ${I.b.large} seabad di pulau besar dan ${I.b.small} di pulau kecil.</li>
      </ul>
      <p>Pulau besar yang dekat menjadi stabil pada ${NEAR.S} spesies; pulau kecil yang jauh pada ${FAR.S}. Pasangan lain memberikan ${M.eqS(I.a.near, I.b.small)} setiap satu.</p>
      <p><b>Spesies dan keluasan.</b> Dalam kebanyakan kes, semakin besar pulau, semakin banyak spesiesnya. Keluasan sepuluh kali ganda lazimnya mengandungi kira-kira ${Math.round(M.areaFactor(10))} kali ganda spesies.</p>
      <p><b>Evolusi di pulau.</b> Dengan sedikit pesaing serta makanan dan wilayah yang terhad, spesies pulau sering berevolusi menjadi <b>pakar</b>, dan satu pendatang boleh bercambah menjadi banyak spesies (<b>radiasi adaptif</b>), seperti burung finch Darwin di Galápagos. Pakar-pakar ini mudah terjejas apabila <b>spesies invasif</b>, lazimnya generalis, diperkenalkan dan mengalahkan mereka.</p>
      <p>Model ini juga digunakan pada <b>pulau habitat</b>: serpihan hutan yang dikelilingi tanah pertanian, sebuah tasik, puncak gunung, sebuah taman negara.</p>`,
    cam: { target: [ST.island + 0.4, 1.8, -0.6], az: 0, el: 22, dist: 36 }, lit: 'immig', look: {}, scene: 'island',
    fig: "Model keseimbangan",
  },
  {
    kicker: '2.4', title: "Toleransi ekologi", sub: "julat keadaan yang dapat ditahan oleh sesuatu spesies",
    body: `
      <p class="lede"><b>Toleransi ekologi</b> ialah julat keadaan, seperti suhu, kemasinan, kadar aliran dan cahaya matahari, yang dapat ditahan oleh sesuatu organisma sebelum kecederaan atau kematian berlaku.</p>
      <p>Toleransi digunakan untuk individu dan spesies. Dalam <b>julat optimum</b>, organisma tumbuh dan membiak paling baik, dan populasi paling besar. Dalam <b>zon tekanan fisiologi</b> di kedua-dua belah, mereka hidup tetapi kurang tumbuh dan membiak, dan lebih sedikit. Melepasi had, dalam <b>zon ketidaktoleransan</b>, mereka mati.</p>
      <p><b>Rajah.</b> Seekor ikan sungai hipotesis. Julat optimumnya ialah ${T.s1}–${T.s2} °C; ia tertekan dari ${T.lo} hingga ${T.s1} °C dan dari ${T.s2} hingga ${T.hi} °C, dan tidak dapat hidup di bawah ${T.lo} °C atau di atas ${T.hi} °C. Ikan dalam sungai di bawah graf berkumpul di tempat air paling sesuai dengannya.</p>
      <p>Organisma di luar julat optimumnya mungkin bertindak balas dengan berpindah, dengan mengubah tingkah laku, atau, selama beberapa generasi, dengan menyesuaikan diri. Had toleransi sesuatu spesies menerangkan banyak tentang di mana ia hidup: karang, misalnya, hanya hidup di tempat air cukup hangat, jernih dan masin, dan ia <b>luntur</b>, membuang alga yang memberinya makan, apabila air kekal hanya kira-kira 1 °C lebih hangat daripada biasa.</p>
      <p>Faktor yang paling kurang bekalannya berbanding keperluan organisma sering menetapkan had (<b>faktor pengehad</b>): fosforus di banyak tasik, air di gurun.</p>`,
    cam: { target: [ST.tol, 0.4, 0], az: 0, el: 12, dist: 31 }, lit: 'probe', look: {}, scene: 'tol',
    fig: "Lengkung toleransi",
  },
  {
    kicker: '2.5', title: "Gangguan semula jadi kepada ekosistem", sub: "berkala, episodik dan rawak, dari beberapa hari hingga zaman",
    body: `
      <p class="lede">Gangguan semula jadi boleh mengubah ekosistem sama banyak dengan, atau lebih daripada, banyak gangguan buatan manusia. Letusan Gunung St. Helens pada 1980 meratakan kira-kira 600 km² hutan dalam beberapa minit.</p>
      <p>Proses sistem Bumi beroperasi pada pelbagai skala masa, dan ia boleh:</p>
      <ul>
        <li><b>berkala</b>, berulang pada sela tetap: pasang surut, musim, kitaran zaman ais;</li>
        <li><b>episodik</b>, berulang secara tidak tetap: kemarau, El Niño setiap beberapa tahun, banjir;</li>
        <li><b>rawak</b>, tanpa corak: letusan gunung berapi, gempa bumi, hentaman meteorit.</li>
      </ul>
      <p><b>Iklim sepanjang masa geologi.</b> Iklim Bumi telah berubah kerana banyak sebab: variasi orbitnya, aktiviti gunung berapi, pergerakan benua. Sejak beberapa ratus ribu tahun lalu, zaman ais datang dan pergi kira-kira setiap ${k(SEA.cycle)} tahun.</p>
      <p><b>Rajah.</b> Apabila lapisan ais bertambah di darat, air yang dikandunginya datang daripada lautan, dan paras laut jatuh. Pada kemuncak zaman ais terakhir, kira-kira ${k(SEA.lgm)} tahun lalu, ia kira-kira ${-SEA.low} m lebih rendah daripada hari ini. Dasar Selat Bering antara Asia dan Alaska hanya kira-kira ${-SEA.sill} m ke bawah, jadi ia menjadi tanah kering, sebuah jambatan selebar kira-kira 1,000 km. Haiwan dan manusia menyeberanginya ke Amerika Utara; apabila ais mencair, laut naik dan membanjirinya semula.</p>
      <p>Pergolakan alam sekitar yang besar mengubah habitat di kawasan luas, dan hidupan liar bertindak balas dengan berhijrah, untuk jangka pendek (penghijrahan bermusim) dan jangka panjang (julat beralih apabila iklim berubah).</p>`,
    cam: { target: [ST.sea - 2.2, -0.8, 0], az: 0, el: 20, dist: 42 }, lit: 'animals', look: {}, scene: 'sea',
    fig: "Jambatan darat Bering",
  },
  {
    kicker: '2.6', title: "Penyesuaian", sub: "bagaimana populasi bertindak balas terhadap persekitaran yang berubah",
    body: `
      <p class="lede">Pemilihan semula jadi bertindak ke atas sifat boleh diwarisi, menyebabkan populasi menyesuaikan diri dengan persekitarannya selama beberapa generasi melalui perubahan beransur-ansur pada aras genetik.</p>
      <p>Individu tidak menyesuaikan diri; populasi yang menyesuaikan diri. Individu berbeza-beza, sebahagiannya kerana mereka membawa alel yang berbeza. Yang sifatnya sesuai dengan persekitaran semasa hidup dan membiak lebih banyak, dan mewariskan alel itu, jadi generasi berikutnya mempunyai lebih banyak daripadanya.</p>
      <p><b>Rajah.</b> Burung finch hipotesis, mengikut kajian Peter dan Rosemary Grant di Daphne Major di Galápagos, tempat kemarau pada 1977 meninggalkan kebanyakan biji yang besar dan keras dan yang terselamat mempunyai paruh yang lebih dalam. Di sini ${S.N} burung mempunyai kedalaman paruh purata ${F(S.mu0, 1)} mm. Setiap generasi ${pct(1 - M.SURVIVE)} yang paling cetek tidak dapat memecahkan biji dan kebuluran (merah). Yang terselamat purata ${F(M.S_DIFF)} mm lebih dalam. Kerana sifat itu hanya sebahagiannya boleh diwarisi, anak mereka (biru) purata ${F(M.RESP)} mm lebih dalam daripada generasi ibu bapa mereka:</p>
      <table class="data">
        <tr><th>generasi</th>${[0, 1, 2, 3, 4].map(g => `<td>${g}</td>`).join('')}</tr>
        <tr><th>purata kedalaman paruh (mm)</th>${[0, 1, 2, 3, 4].map(g => `<td>${F(M.meanAt(g))}</td>`).join('')}</tr>
      </table>
      <p>Perubahan alam sekitar, mendadak atau beransur-ansur, boleh mengancam kemandirian sesuatu spesies. Individu mesti mengubah tingkah laku, berpindah, atau mati. Sesuatu populasi menyesuaikan diri hanya jika variasi boleh diwarisi wujud dan perubahan cukup perlahan berbanding masa generasinya. Itulah sebabnya bakteria dan serangga, dengan generasi yang pendek dan populasi yang besar, cepat berevolusi menjadi rintang terhadap antibiotik dan racun perosak, sementara spesies besar yang membiak perlahan sering tidak dapat mengikuti perubahan pantas.</p>`,
    cam: { target: [ST.select + 0.6, -0.4, 0], az: 0, el: 6, dist: 29 }, lit: 'starve', look: {}, scene: 'select',
    fig: "Pemilihan terhadap kedalaman paruh",
  },
  {
    kicker: '2.7', title: "Suksesi ekologi", sub: "suksesi primer, daripada batuan gondol",
    body: `
      <p class="lede"><b>Suksesi ekologi</b> ialah perubahan, dari semasa ke semasa, dalam spesies yang membentuk sesebuah komuniti. Terdapat dua jenis utama: primer dan sekunder.</p>
      <p><b>Suksesi primer</b> berlaku di tempat yang tiada tanah dan tiada komuniti sebelumnya: batuan yang dibiarkan gondol oleh glasier yang berundur, aliran lava yang sejuk, pulau gunung berapi baharu. Ia mengambil masa berabad-abad atau lebih.</p>
      <p><b>Rajah.</b> <b>Spesies perintis</b>, likan dan lumut (merah), menjajah batuan gondol dahulu. Mereka menahan keadaan yang keras, kering dan miskin nutrien, dan mereka mula membentuk tanah: asid daripada likan meluluhawakan batuan, dan sisa mati mereka menambah bahan organik. Apabila tanah semakin dalam, rumput dan herba masuk, kemudian pokok renek, kemudian pokok suka matahari, dan akhirnya pokok tahan teduh, yang anak benihnya boleh tumbuh di bawah teduhan pokok di atasnya. Setiap peringkat mengubah keadaan dengan cara yang membolehkan peringkat berikutnya mengambil alih.</p>
      <p>Sepanjang suksesi, <b>jumlah biojisim</b> meningkat apabila tumbuhan menjadi lebih besar. <b>Kekayaan spesies</b> (biru) cenderung memuncak pada peringkat pertengahan, tempat spesies beberapa peringkat bertindih. <b>Produktiviti primer bersih</b> tinggi dalam komuniti muda yang cepat tumbuh dan lebih rendah dalam komuniti matang, tempat respirasi menghabiskan banyak daripada apa yang dihasilkan fotosintesis.</p>
      <p>Ahli perintis spesies suksesi awal sering berpindah ke habitat yang tidak diduduki dan, dari semasa ke semasa, menyesuaikan diri dengan keadaan khususnya, yang boleh membawa kepada spesies baharu, seperti di pulau yang baru terbentuk.</p>`,
    cam: { target: [ST.succ, 2.2, -0.6], az: 0, el: 16, dist: 38 }, lit: 'pioneers', look: { sec: 0 }, scene: 'succ',
    fig: "Suksesi primer",
  },
  {
    kicker: '2.7', title: "Suksesi sekunder, spesies batu kunci dan spesies penunjuk", sub: "pertumbuhan semula di tempat tanah masih ada",
    body: `
      <p class="lede"><b>Suksesi sekunder</b> berlaku di tempat gangguan membuang komuniti tetapi meninggalkan tanah: selepas kebakaran, banjir, taufan, pembalakan, atau ladang yang ditinggalkan.</p>
      <p><b>Rajah.</b> Kebakaran (tunggul merah) membunuh tumbuhan, tetapi tanah (krim) kekal, dengan biji, akar dan nutriennya. Tiada peringkat likan: rumput dan herba cepat tumbuh kembali dalam setahun, kemudian pokok renek, kemudian pokok. Suksesi sekunder jauh lebih pantas daripada primer, berdekad-dekad hingga kira-kira ${M.SUCC.secondaryYears} tahun untuk menjadi hutan matang, bukan berabad-abad atau lebih.</p>
      <p>Gangguan menetapkan semula suksesi, dan landskap yang terdiri daripada petak pada peringkat berbeza mengandungi lebih banyak habitat, dan lebih banyak spesies, daripada satu hutan matang yang seragam.</p>
      <p><b>Spesies batu kunci</b> ialah spesies yang aktivitinya mempunyai peranan besar dalam menentukan struktur komuniti, tidak sepadan dengan bilangannya. Memerang laut memakan landak laut; di tempat memerang diburu habis, landak meragut hutan kelp sehingga lenyap, dan banyak spesies yang berlindung dalam kelp turut hilang. Memerang sungai (beaver), yang empangannya mengubah sungai menjadi kolam dan tanah bencah, ialah contoh lain. Membuang spesies batu kunci boleh mengubah ekosistem secara drastik.</p>
      <p><b>Spesies penunjuk</b> ialah tumbuhan atau haiwan yang kehadiran, kelimpahan, kekurangan atau komposisi kimianya menunjukkan sesuatu tentang kualiti persekitarannya. Likan sensitif kepada sulfur dioksida, jadi ketiadaannya menunjukkan udara tercemar. Larva lalat Mei dan lalat batu memerlukan air yang bersih dan kaya oksigen, jadi menemuinya dalam sungai menunjukkan kualiti air yang baik.</p>`,
    cam: { target: [ST.succ, 2.2, -0.6], az: 14, el: 16, dist: 38 }, lit: 'soil', look: { sec: 1 }, scene: 'succ',
    fig: "Suksesi sekunder",
  },
];

const tal = (L, s) => M.tally(L.counts, M.counted(s.c));
const plotPlate = L => ({ text: `${L.name}: ${L.counts.filter(n => n).join(', ')} pokok daripada ${M.richness(L.counts)} spesies. ${L.counts[0] === 17 ? "Kaya tetapi tidak sekata: satu spesies mendominasi." : M.richness(L.counts) === 2 ? "Sekata, tetapi hanya dua spesies." : "Kaya dan sekata."}`,
  facts: s => [['richness', `${M.richness(L.counts)}`], ["indeks Simpson", F(M.simpson(L.counts))], ["dikira setakat ini", `${M.counted(s.c)} daripada 20`], ['tally', tal(L, s).slice(0, M.richness(L.counts)).join(' · ')]] });
const isl = (Ii, s) => [["spesies kini", `${M.onIsland(Ii, s.c)}`], ['equilibrium', `${Ii.S}`], ['turnover', `${M.turnover(Ii)} spesies setiap abad`]];
const sec = () => [["primer, ke hutan", `~${k(M.SUCC.primaryYears)} tahun atau lebih`], ["sekunder, ke hutan", `~${M.SUCC.secondaryYears} tahun`]];
const sc = () => M.SUCC.now || 0, tNow = s => M.succT(s.c, sc());   // the scene's own setting: primary or secondary
export const PLATES = {
  sea: { text: "Air terbuka: sempadan yang perlu dilintasi oleh setiap pendatang, dengan terbang, berenang, hanyut atau dibawa.", facts: () => [] },
  mainland: { text: `Tanah besar: sumber pendatang, ${I.P} spesies dalam model ini.`, facts: () => [["kumpulan spesies", `${I.P}`]] },
  immig: { text: "Imigrasi: spesies baharu tiba. Kadarnya menurun apabila pulau semakin penuh, kerana lebih banyak pendatang sudah ada, dan lebih tinggi bagi pulau yang dekat dengan tanah besar.", facts: () => [["pulau kosong, dekat", `${I.a.near} setiap abad`], ["pulau kosong, jauh", `${I.a.far} setiap abad`]] },
  extinct: { text: "Kepupusan: spesies pupus di pulau. Kadarnya meningkat dengan bilangan spesies yang ada, dan lebih tinggi di pulau kecil, yang populasinya lebih kecil.", facts: () => [["setiap spesies, besar", `${I.b.large} setiap abad`], ["setiap spesies, kecil", `${I.b.small} setiap abad`]] },
  equil: { text: "Apabila imigrasi sama dengan kepupusan, bilangan spesies kekal stabil walaupun spesies itu sendiri terus berganti.", facts: () => M.ISLANDS.map(Ii => [Ii.name.toLowerCase(), `${Ii.S} species`]) },
  nearIsl: { text: "Dekat dan besar: banyak pendatang dan sedikit kepupusan, jadi ia menampung banyak spesies.", facts: s => isl(NEAR, s) },
  farIsl: { text: "Jauh dan kecil: sedikit pendatang dan kepupusan yang kerap, jadi ia menampung sedikit spesies.", facts: s => isl(FAR, s) },
  counter: { text: "Seorang pelajar merekodkan setiap tumbuhan satu demi satu. Mengira setiap individu memberikan kekayaan dan kesamaan.", facts: s => [["tumbuhan dikira", `${M.counted(s.c)} daripada 20`]] },
  tally: { text: "Rekod kiraan: satu lajur bagi setiap spesies. Lajur yang sama tinggi bermakna komuniti yang sekata; satu lajur tinggi bermakna ia dikuasai.", facts: s => M.PLOTS.list.map(L => [L.name, tal(L, s).join(' · ')]) },
  plotA: plotPlate(A), plotB: plotPlate(B), plotC: plotPlate(C),
  trays: { text: "Populasi yang sama sebelum bencana (kiri) dan selepas ia pulih (kanan). Bahagian sempit ialah leher botol.", facts: () => [] },
  pop: { text: `Populasi sebelum ini: ${M.BOT_N} individu, ${M.ALLELES_BEFORE} alel satu gen, ditunjukkan sebagai bentuk.`, facts: () => M.BOT.counts.map((n, j) => [`allele ${'ABCDE'[j]}`, `${n}`]) },
  lost: { text: `Bencana membunuh semua kecuali ${M.SURV.length}. Yang terselamat bergantung pada nasib, bukan pada alel yang terbaik.`, facts: s => [['alive', `${M.botAlive(s.c)}`]] },
  young: { text: `Populasi tumbuh semula kepada ${M.BOT_N}, tetapi setiap individu baharu mewarisi alel seorang yang terselamat: ${letters(lost)} telah hilang selama-lamanya.`, facts: () => [["alel sebelum", `${M.ALLELES_BEFORE}`], ["alel selepas", `${M.ALLELES_AFTER}`], ...kept.map(j => [`allele ${'ABCDE'[j]}`, pct(M.shareAfter(j))])] },
  forest: { text: "Daun memecahkan kejatuhan hujan, sampah menutup tanah, dan akar membuka saluran ke dalamnya, jadi kebanyakan air meresap masuk.", facts: () => [['runoff', pct(M.RAIN.runoff.forest)]] },
  cleared: { text: "Apabila pokok ditebang, hujan menimpa tanah kosong, menutup permukaannya, dan mengalir menuruni cerun, membawa tanah bersamanya.", facts: () => [['runoff', pct(M.RAIN.runoff.cleared)]] },
  stream: { text: "Sungai menerima air larian itu: selepas pembersihan, ia banjir lebih cepat dan mengalir keruh.", facts: () => [] },
  infil: { text: "Air yang meresap ke dalam tanah ditapis dan dibebaskan perlahan-lahan ke sungai dan telaga: kawalan banjir dan penulenan air, perkhidmatan pengawalaturan.", facts: () => [["meresap, hutan", pct(1 - M.RAIN.runoff.forest)], ["meresap, dibersihkan", pct(1 - M.RAIN.runoff.cleared)]] },
  runoff: { text: "Air larian di atas tanah kosong menghakis tanah atas (merah) dan membawanya ke dalam sungai.", facts: () => [["air larian, hutan", pct(M.RAIN.runoff.forest)], ["air larian, dibersihkan", pct(M.RAIN.runoff.cleared)]] },
  optimal: { text: "Julat optimum: keadaan yang membolehkan ikan tumbuh dan membiak dengan paling baik.", facts: () => [['range', `${T.s1}–${T.s2} °C`]] },
  stress: { text: "Zon tekanan fisiologi: ikan terus hidup, tetapi tumbuh dan membiak kurang, jadi bilangannya lebih sedikit.", facts: () => [["sisi sejuk", `${T.lo}–${T.s1} °C`], ["sisi panas", `${T.s2}–${T.hi} °C`]] },
  intol: { text: "Zon ketakbertoleransian: di luar had toleransi ikan mati.", facts: () => [['below', `${T.lo} °C`], ['above', `${T.hi} °C`]] },
  tcurve: { text: "Kelimpahan relatif melawan suhu: dataran di atas julat optimum, menurun melalui zon tekanan hingga sifar pada had.", facts: s => { const t = M.probeT(s.c); return [['temperature', `${F(t, 1)} °C`], ["kelimpahan relatif", pct(M.perf(t))]]; } },
  probe: { text: "Suhu yang sedang dibaca, disapu dari sejuk ke panas dan kembali.", facts: s => { const t = M.probeT(s.c); return [['temperature', `${F(t, 1)} °C`], ['zone', M.zone(t)]]; } },
  fish: { text: `${T.fish} ikan satu spesies. Kebanyakannya berada dalam julat optimum; lebih sedikit dalam zon tekanan; tiada di luar had.`, facts: () => [["dalam julat optimum", `${M.FISH_T.filter(t => t >= T.s1 && t <= T.s2).length}`], ["dalam zon tekanan", `${M.FISH_T.filter(t => t < T.s1 || t > T.s2).length}`]] },
  land: { text: `Asia dan Alaska, dipotong secara keratan. Dasar Selat Bering hanya kira-kira ${-SEA.sill} m di bawah paras laut hari ini.`, facts: () => [["dasar selat", `−${-SEA.sill} m`]] },
  ocean: { text: "Lautan: air yang tersejat daripadanya dan jatuh sebagai salji di darat disimpan dalam lapisan ais, jadi paras laut menurun.", facts: s => [["paras laut", `${F(M.seaLevel(s.c), 0)} m`]] },
  ice: { text: "Lapisan ais di darat membesar sepanjang zaman glasier dan mencair dalam zaman antara glasier yang panas selepasnya.", facts: s => [["bahagian ais glasier", pct(M.iceShare(s.c))]] },
  animals: { text: "Haiwan menyeberang ketika jambatan darat itu kering: penghijrahan jangka panjang yang dimungkinkan oleh perubahan semula jadi.", facts: s => [["paras laut", `${F(M.seaLevel(s.c), 0)} m`], ['bridge', M.bridgeOpen(s.c) ? 'dry' : 'flooded']] },
  gen: { text: `Kedalaman paruh generasi ini, ${S.N} burung dalam selang ${S.bin} mm.`, facts: s => [['generation', `${M.selStage(s.c).g}`], ['mean', `${F(M.meanAt(M.selStage(s.c).g))} mm`]] },
  starve: { text: "Pemilihan: semasa kemarau hanya biji keras yang tinggal, dan burung berparuh paling cetek tidak dapat memecahkannya.", facts: () => [['survive', pct(M.SURVIVE)], ["purata yang terselamat, di atas keseluruhan", `${F(M.S_DIFF)} mm`]] },
  kids: { text: "Anak kepada yang terselamat. Kedalaman paruh sebahagiannya boleh diwarisi, jadi ia beralih hanya sebahagian ke arah purata yang terselamat.", facts: () => [['heritability', `${S.h2}`], ["anjakan setiap generasi", `${F(M.RESP)} mm`]] },
  beak: { text: "Paruh burung finch, sedalam purata generasi ini.", facts: s => [['generation', `${M.selStage(s.c).g}`]] },
  rock: { text: "Batu kosong: tiada tanah, tiada biji benih. Tempat sesaran primer bermula.", facts: () => [] },
  soil: { text: "Tanah terbina daripada batuan terluluhawa dan sisa setiap peringkat. Selepas kebakaran atau banjir tanah masih ada, jadi sesaran sekunder bermula dengan tanah.", facts: s => [["kedalaman kini", `${pct(M.soilDepth(tNow(s), sc()) / M.SUCC.soil)} daripada matang`]] },
  ...Object.fromEntries(M.GROUPS.map(G => [G.key, { text: {
    pioneers: "Spesies perintis: liken dan lumut yang menjajah batu kosong, meluluhawakannya, dan memulakan pembentukan tanah.",
    grasses: "Rumput dan herba: tumbuhan yang cepat membesar dan suka cahaya matahari, yang memerlukan sedikit tanah.",
    shrubs: "Pokok renek: tumbuhan berkayu yang menaungi rumput.",
    pines: "Pokok yang suka cahaya matahari seperti pain: ia membesar pantas di bawah matahari penuh, tetapi anak benihnya sendiri tidak dapat tumbuh dalam naungannya.",
    hardwoods: "Pokok yang tahan teduh seperti oak, maple dan beech: anak benihnya tumbuh di bawah kanopi, jadi ia kekal sebagai hutan matang.",
  }[G.key], facts: s => [['abundance', pct(M.groupOn(G, tNow(s), sc()))]] }])),
  burn: { text: "Kebakaran: ia membunuh tumbuhan, tetapi meninggalkan tanah, biji benih dan akar, jadi komuniti tumbuh semula melalui sesaran sekunder.", facts: () => sec() },
  curves: { text: "Jumlah biojisim (hitam) meningkat sepanjang sesaran. Kekayaan spesies (biru) memuncak di tempat beberapa peringkat bertindih.", facts: s => [['stage', M.stageName(tNow(s), sc())], ['biomass', pct(M.biomass(tNow(s), sc()))]] },
};
