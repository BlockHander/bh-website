// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const nm = m => f(m * 1e9, 0);

export const PAGES = [
  {
    kicker: "Bab 1", title: "Melihat sel", sub: "mikroskop, resolusi dan pemecahan",
    body: `
      <p class="lede">Hampir semua yang dilakukan sel berlaku pada skala yang terlalu kecil untuk dilihat. Biologi sel, pada mulanya, ialah sejarah instrumen yang membolehkan manusia melihat.</p>
      <p>Robert Hooke menamakan “sel” gabus pada tahun 1665. Beberapa tahun kemudian, Antonie van Leeuwenhoek melihat bakteria hidup dengan satu kanta sahaja. Menjelang 1839, Matthias Schleiden dan Theodor Schwann telah menyimpulkan bahawa semua tumbuhan dan haiwan terdiri daripada sel, dan pada 1855 Rudolf Virchow menambah bahawa setiap sel datang daripada sel lain.</p>
      <p>Bab ini tentang cara sel dilihat dan dibongkar: betapa besarnya benda dalam sel, mengapa mikroskop cahaya tidak dapat menunjukkan apa-apa yang jauh lebih kecil daripada seperlima mikrometer, bagaimana tag pendarfluor menerangi satu jenis protein, bagaimana elektron mengatasi had itu, dan bagaimana pengempar mengisih bahagian sel yang dipecahkan mengikut saiz.</p>`,
    cam: { target: [ST.scale, 0.3, 0], az: -8, el: 8, dist: 31 }, lit: 'things', look: {}, scene: 'scale',
    fig: "Daripada membran hingga telur",
  },
  {
    kicker: '1.1', title: "Skala sel", sub: "nanometer hingga mikrometer",
    body: `
      <p class="lede">Sel dan isinya merentangi lima kuasa sepuluh. Pembaris yang memberi setiap kuasa sepuluh lebar yang sama, iaitu <b>skala log</b>, ialah satu-satunya cara untuk meletakkannya bersebelahan.</p>
      <table class="data">
        <tr><th>benda</th><th>saiz lazim</th><th></th></tr>
        ${M.THINGS.map(t => `<tr><td>${t.name}</td><td>${M.fmtSize(t.size)}</td><td>${t.note}</td></tr>`).join('')}
      </table>
      <p>Unitnya: 1 milimeter (mm) = 1,000 mikrometer (µm), dan 1 µm = 1,000 nanometer (nm). Kira-kira ${big(M.RBC_PER_MM)} sel darah merah yang disusun hujung ke hujung merentangi satu milimeter.</p>
      <p>Setiap instrumen mempunyai butiran terkecil yang boleh dipisahkannya, iaitu <b>resolusi</b>nya. Bar di bawah pembaris menunjukkannya: mata kasar kira-kira ${M.fmtSize(M.LIMITS[0][1])}, mikroskop cahaya kira-kira ${M.fmtSize(M.LIMITS[1][1])}, mikroskop elektron kira-kira ${M.fmtSize(M.LIMITS[2][1])} pada keratan biologi. Maka mikroskop cahaya menunjukkan sel, nukleus dan organel yang lebih besar, manakala ribosom, membran dan virus memerlukan elektron.</p>
      <p>Kebanyakan sel kecil kerana sebab tertentu: segala yang diambil atau dibuang oleh sel melalui permukaannya, dan isi padunya bertambah lebih cepat daripada permukaannya. Bakteria panjangnya beberapa mikrometer; kebanyakan sel haiwan selebar 10 hingga 30 µm.</p>`,
    cam: { target: [ST.scale, 0.3, 0], az: 0, el: 3, dist: 29 }, lit: 'things', look: {}, scene: 'scale',
    fig: "Pembaris log sel",
  },
  {
    kicker: '1.2', title: "Had mikroskop cahaya", sub: "pembelauan dan resolusi",
    body: `
      <p class="lede">Kanta tidak dapat menumpukan cahaya ke satu titik. Cahaya yang melalui bukaan bulat kanta tersebar oleh pembelauan, maka setiap titik spesimen menghasilkan imej cakera terang kecil dengan gelang samar di sekelilingnya, iaitu <b>corak Airy</b>.</p>
      <p>Dua titik hanya dapat dibezakan selagi cakera mereka tidak bertindih terlalu banyak. Peraturan lazim, <b>kriteria Rayleigh</b>, meletakkan had pada tempat pusat satu cakera jatuh pada gelang gelap pertama cakera yang satu lagi:</p>
      <div class="eq">${tex(String.raw`d = \frac{0.61\,\lambda}{\mathrm{NA}}, \qquad \mathrm{NA} = n \sin\theta`)}</div>
      <p>dengan λ ialah panjang gelombang dan NA ialah <b>apertur berangka</b> kanta: indeks biasan <i>n</i> antara kanta dengan spesimen didarab dengan sin separuh sudut θ kon cahaya yang dikumpulkan kanta. Objektif rendaman minyak yang baik (minyak, <i>n</i> = ${M.RES.oil}) mencapai NA = ${M.RES.NA}. Bagi cahaya hijau ${nm(M.RES.lambda)} nm:</p>
      <div class="eq">${tex(String.raw`d = \frac{0.61 \times ${nm(M.RES.lambda)}\ \text{nm}}{${M.RES.NA}} \approx ${nm(M.D_LIMIT)}\ \text{nm}`)}</div>
      <p>Kanta kering (udara, NA ${0.95}) memberikan ${nm(M.D_DRY)} nm. Dalam rajah, dua titik itu bergelongsor merapat: pada jarak Rayleigh, imej terhasil tambah (merah) masih melekuk ${f(M.DIP_RAYLEIGH * 100, 0)}% di antara dua puncaknya; lebih dekat lagi, lekuk itu hilang dan kedua-dua titik dibaca sebagai satu.</p>
      <p>Pembesaran tidak dapat membetulkannya. Imej kabur yang lebih besar ialah kekaburan yang lebih besar: “pembesaran kosong.” Hanya panjang gelombang yang lebih pendek atau apertur yang lebih besar yang mengecilkan <i>d</i>. Kaedah resolusi super (STED, PALM, STORM, dianugerahkan Hadiah Nobel Kimia 2014) mengelak had itu dengan menghidupkan dan mematikan molekul pendarfluor supaya jiran tidak pernah bersinar serentak.</p>`,
    cam: { target: [ST.res, 0, 0], az: 0, el: 3, dist: 27 }, lit: 'airySum', look: {}, scene: 'res',
    fig: "Dua titik, terpisah dan tidak",
  },
  {
    kicker: '1.3', title: "Pendarfluor", sub: "menerangi satu jenis molekul",
    body: `
      <p class="lede">Molekul pendarfluor menyerap cahaya satu warna dan, beberapa nanosaat kemudian, memancarkan cahaya yang panjang gelombangnya lebih panjang. Hanya melihat warna yang dipancarkan menunjukkan kedudukan molekul itu, pada latar belakang gelap.</p>
      <p>Protein pendarfluor hijau (GFP), daripada obor-obor <i>Aequorea victoria</i>, menjadikannya kaedah rutin. Genya boleh dicantumkan pada gen mana-mana protein, maka sel hidup menghasilkan salinan bertagnya sendiri. Bentuk lazim, EGFP, menyerap paling baik pada ${M.FLUOR.ex} nm (biru) dan memancar paling baik pada ${M.FLUOR.em} nm (hijau). Osamu Shimomura, Martin Chalfie dan Roger Tsien berkongsi Hadiah Nobel Kimia 2008 kerananya.</p>
      <p>Foton yang dipancarkan mempunyai tenaga yang kurang daripada yang diserap, kerana sebahagian hilang apabila molekul itu berehat di antaranya. Dengan <i>E</i> = <i>hc</i>/λ dan <i>hc</i> = ${M.HC} eV·nm:</p>
      <div class="eq">${tex(String.raw`E_{${M.FLUOR.ex}} = \frac{${M.HC}}{${M.FLUOR.ex}} = ${f(M.eV(M.FLUOR.ex))}\ \text{eV}, \qquad E_{${M.FLUOR.em}} = ${f(M.eV(M.FLUOR.em))}\ \text{eV}`)}</div>
      <p>Jurang ${M.STOKES} nm antara puncak itu ialah <b>anjakan Stokes</b>. Itulah yang membolehkan mikroskop memisahkan keduanya: kiub penapis melalukan ${M.FILTER.ex.join('–')} nm kepada spesimen dan hanya ${M.FILTER.em.join('–')} nm kembali kepada mata atau kamera, melalui cermin yang memantulkan di bawah ${M.FILTER.mirror} nm dan melalukan di atasnya.</p>
      <p>Mikroskop <b>konfokus</b> menambah lubang jarum yang menyekat cahaya dari atas dan bawah satah fokus, maka ia dapat mengambil keratan optik melalui sel yang tebal dan menyusunnya dalam 3-D. Antibodi yang membawa pewarna pendarfluor (imunopendarfluor) melabel protein dalam sel terawet dengan cara yang sama.</p>`,
    cam: { target: [ST.fluor, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'emit', look: {}, scene: 'fluor',
    fig: "Spektrum GFP dan kiub penapis",
  },
  {
    kicker: '1.4', title: "Mikroskop elektron", sub: "panjang gelombang yang lebih pendek",
    body: `
      <p class="lede">Elektron berkelakuan sebagai gelombang, dengan panjang gelombang de Broglie λ = <i>h</i>/<i>p</i>. Apabila dipecut melalui voltan yang besar, panjang gelombangnya beribu kali lebih pendek daripada cahaya.</p>
      <p>Elektron yang dipecut melalui voltan <i>V</i> mendapat momentum daripada tenaga kinetiknya <i>eV</i>; pada 100 kV ia bergerak kira-kira separuh laju cahaya, maka sebutan relativistik yang kecil dimasukkan:</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{\sqrt{2 m_e e V\left(1 + \frac{eV}{2 m_e c^2}\right)}} = ${f(M.L100 * 1e12)}\ \text{pm at } ${M.EM.kV}\ \text{kV}`)}</div>
      <p>(Tanpa pembetulan, ${f(M.L100C * 1e12)} pm.) Itu kira-kira ${big(M.RATIO / 1000)},000 kali lebih pendek daripada cahaya ${nm(M.RES.lambda)} nm. Kanta elektron ialah gegelung yang medan magnetnya membengkokkan alur, dan ia jauh kurang sempurna daripada kaca, maka aperturnya sangat kecil. Mikroskop elektron transmisi sebenar meleraikan kira-kira ${f(M.EM_RES * 1e9, 1)} nm pada keratan biologi: seribu kali lebih baik daripada cahaya, bukan seratus ribu kali.</p>
      <table class="data">
        <tr><th>kaedah</th><th>apa yang ditunjukkan</th></tr>
        <tr><td>EM transmisi (TEM)</td><td>elektron melalui keratan nipis setebal 50–100 nm, diwarnai dengan logam berat (osmium, uranium, plumbum)</td></tr>
        <tr><td>EM pengimbasan (SEM)</td><td>elektron yang bertaburan daripada permukaan bersalut logam: permukaan yang kelihatan 3-D</td></tr>
        <tr><td>krio-EM</td><td>molekul tanpa warna yang dibekukan dalam ais nipis; beribu imej dipuratakan menjadi peta 3-D (Hadiah Nobel 2017)</td></tr>
      </table>
      <p>Turus itu dikekalkan dalam vakum, kerana udara akan menyerakkan alur, maka spesimen mesti diawet atau dibekukan: mikroskop elektron tidak dapat melihat sel hidup. Peta krio-EM terbaik kini mencapai kira-kira ${f(M.CRYO_RES * 1e10, 1)} Å, cukup untuk meletakkan atom tunggal.</p>`,
    cam: { target: [ST.em, 0, 0], az: -14, el: 6, dist: 24 }, lit: 'beam', look: {}, scene: 'em',
    fig: "Mikroskop elektron transmisi",
  },
  {
    kicker: '1.5', title: "Membongkar sel", sub: "pengemparan pembezaan",
    body: `
      <p class="lede">Untuk mengetahui fungsi sesuatu organel, tulenkannya. Sel dipecahkan (dihomogenkan) dalam larutan gula berpenimbal, dan pengempar mengisih cebisan itu mengikut kelajuan ia tenggelam.</p>
      <p>Rotor yang berputar menolak kandungan tiub ke luar seolah-olah graviti beribu kali lebih kuat. <b>Daya emparan relatif</b> ialah ω²<i>r</i>/<i>g</i>. Dengan <i>r</i> dalam sentimeter dan kelajuan dalam putaran seminit:</p>
      <div class="eq">${tex(String.raw`\text{RCF} = 1.118 \times 10^{-5}\; r\,(\text{rpm})^2 = 1.118\times10^{-5} \times ${M.SPIN.r} \times ${big(M.SPIN.rpm)}^2 = ${big(M.RCF)} \times g`)}</div>
      <p>Zarah besar dan tumpat sampai ke dasar dahulu. <b>Pengemparan pembezaan</b> memutarkan homogenat, menuang cecair di atas pelet (supernatan), dan memutarkannya lebih kuat dan lebih lama:</p>
      <table class="data">
        <tr><th>putaran</th><th>masa</th><th>pelet</th></tr>
        ${M.STEPS.map(s => `<tr><td>${big(s.g)} × <i>g</i></td><td>${s.time}</td><td>${s.pellet}</td></tr>`).join('')}
      </table>
      <p>Setiap pelet diperkaya, bukan tulen. Langkah selanjutnya, <b>pengemparan kecerunan ketumpatan</b>, melapiskan sampel pada kecerunan sukrosa dan memutarkannya sehingga setiap zarah menetap di tempat larutan itu sama tumpat dengannya. Albert Claude, Christian de Duve dan George Palade berkongsi Hadiah Nobel 1974 kerana memecahkan sel dengan cara ini dan dengan mikroskop elektron; de Duve menemui lisosom dan peroksisom, Palade menemui laluan protein terembes.</p>
      <p>Kadar zarah tenggelam, dibahagikan dengan pecutan, ialah <b>pekali pengenapannya</b> dalam svedberg (S, 10<sup>−13</sup> s): ribosom eukariot ialah 80S, subunitnya 60S dan 40S. Nilai S tidak boleh dicampurkan, kerana penenggelaman bergantung pada bentuk dan juga jisim.</p>`,
    cam: { target: [ST.spin, 0, 0], az: 0, el: 3, dist: 29 }, lit: 'tubes', look: {}, scene: 'spin',
    fig: "Empat putaran, empat pelet",
  },
];

export const PLATES = {
  ruler: { text: "Skala log: setiap langkah berlabel ialah sepuluh kali langkah sebelumnya, maka nanometer dan milimeter muat pada satu pembaris.", facts: () => [["hujung kiri", "1 nm"], ["hujung kanan", "1 mm"], ['span', "sejuta kali"]] },
  things: { text: "Setiap benda terletak pada saiz lazimnya; anak panah melawatnya mengikut urutan, yang terkecil dahulu.", facts: s => { const t = M.THINGS[M.thingAt(s.c)]; return [["kelihatan", t.name.replace(/<[^>]+>/g, '')], ['size', M.fmtSize(t.size)], ['note', t.note]]; } },
  limits: { text: "Setiap bar bermula daripada butiran terkecil yang dapat dipisahkan oleh instrumen sehingga satu milimeter: apa yang dapat ditunjukkannya.", facts: () => M.LIMITS.map(([n, m]) => [n, M.fmtSize(m)]) },
  airyA: { text: "Setiap titik menghasilkan imej corak Airy: cakera tengah dan gelang samar. Gelang gelap pertamanya ialah satu jarak Rayleigh ke luar.", facts: s => [['separation', `${f(M.sepAt(s.c))} jarak Rayleigh`], ["Jarak Rayleigh", `${nm(M.D_LIMIT)} nm (λ ${nm(M.RES.lambda)} nm, NA ${M.RES.NA})`]] },
  airySum: { text: "Kedua-dua imej ditambah. Selagi ada lekuk antara dua puncak, titik itu terpisah; lebih dekat daripada jarak Rayleigh ia terisi.", facts: s => [['dip', `${f(M.dip(M.sepAt(s.c)) * 100, 0)}%`], ["lekuk pada had", `${f(M.DIP_RAYLEIGH * 100, 0)}%`]] },
  excite: { text: "Betapa kuat EGFP menyerap setiap panjang gelombang, memuncak pada warna biru.", facts: () => [['peak', `${M.FLUOR.ex} nm`], ["tenaga foton", `${f(M.eV(M.FLUOR.ex))} eV`]] },
  emit: { text: "Cahaya yang dipulangkan EGFP, pada panjang gelombang yang lebih panjang dan tenaga yang lebih rendah.", facts: () => [['peak', `${M.FLUOR.em} nm`], ["tenaga foton", `${f(M.eV(M.FLUOR.em))} eV`], ["Anjakan Stokes", `${M.STOKES} nm`]] },
  filters: { text: "Penapis pengujaan membenarkan jalur biru sampai ke sel; penapis pancaran membenarkan hanya jalur hijau sampai ke kamera.", facts: () => [['in', `${M.FILTER.ex.join('–')} nm`], ['out', `${M.FILTER.em.join('–')} nm`]] },
  gfp: { text: "GFP: tin yang terdiri daripada sebelas untai β dengan kromofor pemancar cahayanya, terbentuk daripada tiga asid aminonya sendiri, di dalam.", facts: () => [['from', "Aequorea victoria"], ['size', "238 asid amino"]] },
  gun: { text: "Katod yang dipanaskan atau berpancaran medan membebaskan elektron; anod memecutkannya melalui 100 kV.", facts: () => [['wavelength', `${f(M.L100 * 1e12)} pm`], ["berbanding cahaya hijau", `${big(M.RATIO)} × lebih pendek`]] },
  lenses: { text: "Gegelung yang medan magnetnya memfokuskan alur: kondenser ke atas spesimen, objektif dan projektor menjadi imej yang dibesarkan.", facts: () => [['resolution', `≈ ${f(M.EM_RES * 1e9, 1)} nm pada keratan`]] },
  specimen: { text: "Keratan yang diawet dan dibenamkan, cukup nipis untuk elektron melaluinya, diwarnai dengan logam berat yang menyerakkannya.", facts: () => [['thickness', "50–100 nm"], ['stains', "osmium, uranium, plumbum"]] },
  screen: { text: "Di tempat elektron yang diserakkan tiada, imej menjadi gelap: negatif bagi pewarna itu.", facts: () => [['detector', "skrin pendarfluor atau kamera"]] },
  beam: { text: "Elektron dalam penerbangan, difokuskan oleh setiap kanta; turus berada dalam vakum supaya udara tidak menyerakkannya.", facts: () => [['voltage', `${M.EM.kV} kV`], ['speed', "kira-kira separuh laju cahaya"]] },
  rotor: { text: "Rotor mengayunkan tiub ke luar; kandungannya mengalami ω²r/g kali graviti, dan pelet memadat pada hujung luar.", facts: () => [['radius', `${M.SPIN.r} cm`], ['speed', `${big(M.SPIN.rpm)} rpm`], ['RCF', `${big(M.RCF)} × g`]] },
  tubes: { text: "Supernatan setiap putaran diteruskan ke putaran yang lebih kuat dan lebih lama; setiap pelet mengandungi zarah yang lebih kecil daripada yang sebelumnya.", facts: s => { const st = M.STEPS[M.stepAt(s.c)]; return [['spin', `${big(st.g)} × g, ${st.time}`], ['pellet', st.pellet]]; } },
};
