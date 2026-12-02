// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 20,000
const pct = x => `${Math.round(x * 100)}%`;
const E = M.levelEnergy, L = M.LOGI, X = M.EXPO, B = M.BOTTLE, Q = M.QUADS;
// the sum of squared shares, grouped: 4(5/20)^2, (17/20)^2 + 3(1/20)^2
const share = ns => { const N = ns.reduce((a, b) => a + b, 0), c = new Map(); ns.forEach(n => c.set(n, (c.get(n) || 0) + 1)); const t = [...c].map(([n, m]) => `${m > 1 ? m : ''}(${n}/${N})^2`); return t.length > 1 ? `\\left[${t.join(' + ')}\\right]` : t[0]; };

export const PAGES = [
  {
    kicker: "Bab 8", title: "Ekologi", sub: "tenaga dan populasi dalam komuniti",
    body: `
      <p class="lede">Ekologi mengkaji cara organisma berinteraksi antara satu sama lain dan dengan persekitarannya, serta cara tenaga dan jirim bergerak di antara mereka.</p>
      <p>Piramid dalam rajah ialah model ekosistem. Pengeluar menangkap ${k(E(0))} kkal tenaga bagi setiap meter persegi setiap tahun. Hanya kira-kira sepersepuluh daripadanya sampai kepada herbivor yang memakannya, sepersepuluh daripada tenaga herbivor sampai kepada karnivor, dan seterusnya. Selebihnya meninggalkan setiap aras sebagai haba (merah).</p>
      <p>Bab ini mendaki aras organisasi hidupan. Seorang <b>individu</b> bertindak balas terhadap persekitarannya dan mengimbangi belanjawan tenaga. Satu <b>populasi</b>, iaitu individu satu spesies di satu kawasan, bertambah sehingga sumber kehabisan. Satu <b>komuniti</b>, iaitu semua populasi di sesuatu kawasan, dibentuk oleh cara spesies makan, bersaing dan membantu satu sama lain. Satu <b>ekosistem</b> menambah bahagian tak hidup: air, tanah, udara, cahaya.</p>
      <p>Halaman terakhir menyoal apa yang memastikan ekosistem stabil, dan apa yang berlaku apabila ia terganggu.</p>`,
    cam: { target: [ST.pyr + 1.6, 0.2, 0], az: 26, el: 16, dist: 36 }, lit: 'heat', look: {}, scene: 'pyr',
    fig: "Tenaga melalui ekosistem",
  },
  {
    kicker: '8.1', title: "Tindak balas terhadap persekitaran", sub: "tingkah laku dan fisiologi yang menjawab sesuatu isyarat",
    body: `
      <p class="lede">Organisma mengesan perubahan dalam persekitarannya dan bertindak balas, melalui tingkah laku atau fisiologi, dengan cara yang cenderung memastikan ia terus hidup dan membiak.</p>
      <p>Tumbuhan juga bertindak balas. Dalam <b>fototropisme</b>, pucuk tumbuh ke arah cahaya; dalam <b>fotoperiodisme</b>, tumbuhan berbunga apabila malam mencapai panjang tertentu. Pada haiwan, <b>taksis</b> ialah pergerakan yang terarah ke arah atau menjauhi suatu rangsangan, seperti rama-rama yang terbang ke arah lampu. <b>Kinesis</b> hanya mengubah laju atau kadar berpusing bagi pergerakan yang tidak terarah. Aktif pada waktu malam (<b>nokturnal</b>) atau siang (<b>diurnal</b>) dan tindak balas lawan atau lari juga ialah tindak balas.</p>
      <p><b>Rajah.</b> Kutu pil dalam kebuk pilihan berjalan laju dan agak lurus di atas kertas kering, dan perlahan serta kerap berpusing di atas kertas lembap. Tiada satu pun yang menuju ke arah kelembapan. Setiap satu hanya berlama-lama di situ, kira-kira ${pct(M.MOIST_FRACTION)} daripada masanya dalam model ini, jadi separuh yang lembap semakin penuh. Itulah kinesis.</p>
      <p><b>Menguji keputusan.</b> Selepas 10 minit, sebuah kelas mengira ${M.COUNT.moist} daripada ${M.COUNT.moist + M.COUNT.dry} kutu di bahagian lembap. Hipotesis nul, tiada keutamaan, meramalkan ${M.EXPECTED} dan ${M.EXPECTED}:</p>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(o-e)^2}{e} = \frac{(${M.COUNT.moist}-${M.EXPECTED})^2}{${M.EXPECTED}} + \frac{(${M.COUNT.dry}-${M.EXPECTED})^2}{${M.EXPECTED}} = ${F(M.CHI2, 1)}`)}</div>
      <p>Dengan dua kategori, terdapat 1 darjah kebebasan, dan nilai genting pada <i>p</i> = 0.05 ialah ${M.CRIT.df1}. Oleh sebab ${F(M.CHI2, 1)} > ${M.CRIT.df1}, tolak hipotesis nul: kutu tidak tersebar secara rawak.</p>
      <p><b>Komunikasi.</b> Haiwan bertukar maklumat melalui isyarat visual, bunyi, sentuhan, elektrik dan kimia (<b>feromon</b> ialah isyarat kimia). Tarian bergoyang lebah madu memberitahu rakan sarang di mana makanan berada; panggilan amaran memberi amaran tentang pemangsa. Isyarat mengubah tingkah laku penerimanya.</p>
      <p><b>Tingkah laku dan kecergasan.</b> Pemilihan semula jadi memihak kepada tingkah laku semula jadi dan tingkah laku yang dipelajari yang meningkatkan kemandirian dan kejayaan pembiakan. Tingkah laku bekerjasama, seperti meerkat yang bergilir-gilir menjadi pengawas, membantu populasi terus hidup.</p>
      `,
    cam: { target: [ST.bugs, 0, 0.2], az: 8, el: 46, dist: 17 }, lit: 'bugs', look: {}, scene: 'bugs',
    fig: "Isopod dalam kebuk pilihan",
  },
  {
    kicker: '8.2', title: "Belanjawan tenaga", sub: "endoterm, ektoterm dan saiz badan",
    body: `
      <p class="lede">Setiap organisma memerlukan tenaga untuk memastikan seselnya tersusun, untuk membesar dan untuk membiak. Dari semasa ke semasa, tenaga yang diambil mesti menampung tenaga yang digunakan.</p>
      <p><b>Endoterm</b> (burung dan mamalia) mengekalkan suhu badan yang tetap dengan haba daripada metabolismenya sendiri. <b>Ektoterm</b> (kebanyakan ikan, amfibia, reptilia dan invertebrata) tidak mempunyai pemanasan dalaman yang cekap dan mengambil haba daripada persekitarannya, seperti cicak yang berjemur di atas batu. Pada jisim badan yang sama, ektoterm memerlukan makanan yang jauh lebih sedikit, tetapi ia lembap apabila sejuk.</p>
      <p><b>Saiz badan.</b> Kadar metabolisme bagi setiap unit jisim badan berkurang apabila jisim bertambah: haiwan kecil mempunyai lebih banyak permukaan bagi setiap gram badan, kehilangan haba lebih cepat, dan mesti membakar bahan api lebih cepat untuk menggantinya. Lengkung ini ialah penyuaian empirik untuk mamalia, ${M.KLEIBER.a}<i>M</i><sup>${M.KLEIBER.b}</sup> watt bagi seluruh badan, jadi ${M.KLEIBER.a}<i>M</i><sup>−0.25</sup> watt setiap kilogram:</p>
      <table class="data">
        <tr><th>haiwan</th><th>jisim</th><th>seluruh badan</th><th>setiap kg</th></tr>
        ${M.ANIMALS.map(([n, m]) => `<tr><td>${n}</td><td>${k(m)} kg</td><td>${+M.bmr(m).toPrecision(2)} W</td><td>${F(M.perKg(m), 2)} W/kg</td></tr>`).join('')}
      </table>
      <p>Seekor gajah menggunakan jauh lebih banyak tenaga secara keseluruhan berbanding seekor tikus, tetapi setiap kilogram tikus menggunakan ${Math.round(M.perKg(0.02) / M.perKg(4000))} kali ganda daripada setiap kilogram gajah. Anak panah merah dalam rajah menunjukkan haba daripada setiap kilogram.</p>
      <p><b>Keuntungan atau kehilangan bersih.</b> Organisma yang mengambil lebih banyak tenaga daripada yang digunakan menyimpan lebihannya, sebagai lemak atau kanji, dan membesar. Organisma yang mengambil kurang membakar simpanannya dan kehilangan jisim; jika berterusan, ia mati. Pembiakan memerlukan kos yang tinggi, jadi banyak organisma membiak hanya apabila tenaga mencukupi, pada musim tertentu.</p>`,
    cam: { target: [ST.meta + 0.2, 0, 0], az: -10, el: 6, dist: 36 }, lit: 'mheat', look: {}, scene: 'meta',
    fig: "Kadar metabolisme per kilogram",
  },
  {
    kicker: '8.2', title: "Tenaga mengalir melalui aras trofik", sub: "kira-kira sepersepuluh disalurkan, selebihnya hilang sebagai haba",
    body: `
      <p class="lede">Tenaga memasuki kebanyakan ekosistem sebagai cahaya matahari, berpindah daripada satu organisma kepada organisma lain sebagai makanan, dan keluar sebagai haba. Ia mengalir sehala; ia tidak berkitar.</p>
      <p><b>Autotrof</b> (pengeluar) menangkap tenaga daripada dunia fizikal: organisma fotosintesis daripada cahaya, dan bakteria serta arkea <b>kemosintesis</b>, di bukaan dasar laut dalam misalnya, daripada bahan kimia tak organik. <b>Heterotrof</b> (pengguna) mendapat tenaga dengan memakan organisma lain. <b>Pengurai</b> seperti kulat dan bakteria menguraikan bahan mati dan bahan buangan.</p>
      <p>Setiap langkah pemakanan ialah satu <b>aras trofik</b>. <b>Rantai makanan</b> mengikuti satu laluan pemakanan; <b>siratan makanan</b> menunjukkan semuanya.</p>
      <table class="data">
        <tr><th>aras</th><th>tenaga tersimpan (kkal/m²/thn)</th></tr>
        ${M.LEVELS.map((v, i) => `<tr><td>${v.name}</td><td>${k(E(i))}</td></tr>`).join('')}
      </table>
      <p>Hanya kira-kira ${pct(M.EFF)} tenaga dalam satu aras menjadi biojisim dalam aras seterusnya. Selebihnya digunakan dalam respirasi sel dan hilang sebagai haba, atau tidak dimakan, atau tidak dicerna dan disalurkan kepada pengurai. Isi padu kubus dalam rajah adalah mengikut skala: setiap satu ialah sepersepuluh daripada yang di bawahnya. Aras teratas mendapat ${E(3) / E(0) * 100}% daripada apa yang disimpan oleh pengeluar, itulah sebabnya rantai makanan jarang mempunyai lebih daripada empat atau lima aras.</p>
      <p><b>Produktiviti primer</b> ialah kadar pengeluar menyimpan tenaga. Produktiviti primer <b>kasar</b> ialah semua yang ditangkap oleh fotosintesis; produktiviti primer <b>bersih</b> ialah yang tinggal selepas respirasi pengeluar sendiri, NPP = GPP − R, dan itulah yang boleh dimakan oleh pengguna.</p>
      <p><b>Contoh.</b> Dua botol air kolam bermula dengan ${F(B.initial, 1)} mg/L O<sub>2</sub> terlarut. Selepas sehari, botol yang diletakkan dalam cahaya menunjukkan ${F(B.light, 1)} mg/L dan yang diletakkan dalam gelap menunjukkan ${F(B.dark, 1)} mg/L. Dalam gelap hanya ada respirasi: R = ${F(B.initial, 1)} − ${F(B.dark, 1)} = ${F(M.RESP, 1)}. Dalam cahaya, produktiviti bersih ialah ${F(B.light, 1)} − ${F(B.initial, 1)} = ${F(M.NET_P, 1)}. Jadi GPP = ${F(M.NET_P, 1)} + ${F(M.RESP, 1)} = ${F(M.GROSS_P, 1)} mg O<sub>2</sub>/L sehari.</p>`,
    cam: { target: [ST.pyr + 1.4, 0.0, 0], az: 16, el: 12, dist: 33 }, lit: 'passed', look: {}, scene: 'pyr',
    fig: "Piramid tenaga",
  },
  {
    kicker: '8.2', title: "Kitaran bahan", sub: "karbon, nitrogen, fosforus dan air",
    body: `
      <p class="lede">Tenaga mengalir melalui ekosistem dan hilang, tetapi atomnya kekal. Karbon, nitrogen, fosforus dan air bergerak berulang kali antara benda hidup dan simpanan tak hidup: <b>kitar biogeokimia</b>.</p>
      <p><b>Karbon</b> terdapat dalam setiap karbohidrat, lipid, protein dan asid nukleik. Fotosintesis mengambil CO<sub>2</sub> daripada udara menjadi gula (hitam, dalam rajah); pengguna mengambilnya dengan makan. Respirasi sel, oleh pengeluar, pengguna dan pengurai, mengembalikannya sebagai CO<sub>2</sub>. Lautan melarutkan CO<sub>2</sub> dan membebaskannya (biru). Pembakaran bahan api fosil mengembalikan, dalam beberapa dekad, karbon yang terpendam selama berjuta-juta tahun (merah), maka CO<sub>2</sub> atmosfera meningkat.</p>
      <p><b>Nitrogen</b> terdapat dalam protein dan asid nukleik. Udara mengandungi 78% N<sub>2</sub>, yang tidak dapat digunakan oleh kebanyakan organisma. <b>Pengikatan nitrogen</b> oleh bakteria, sebahagiannya hidup dalam nodul akar kekacang, menukarkan N<sub>2</sub> kepada ammonia (NH<sub>3</sub>, sebagai NH<sub>4</sub><sup>+</sup> dalam tanah). <b>Pengnitratan</b> oleh bakteria lain menukarkan ammonium kepada nitrat (NO<sub>3</sub><sup>−</sup>). Tumbuhan menyerap ammonium dan nitrat; pengurai mengembalikan ammonium daripada bahan mati (<b>pengammonian</b>); <b>penyahnitratan</b> oleh bakteria mengembalikan N<sub>2</sub> ke udara.</p>
      <p><b>Fosforus</b> terdapat dalam asid nukleik, ATP dan fosfolipid. Ia tidak mempunyai fasa gas yang penting: ia memasuki ekosistem sebagai fosfat yang terluluhawa daripada batuan, melalui siratan makanan, dan termendap dalam sedimen yang menjadi batuan semula. Prosesnya perlahan, jadi ia sering mengehadkan pertumbuhan.</p>
      <p><b>Air</b> tersejat daripada lautan dan tasik serta bertranspirasi daripada daun, terkondensasi dan jatuh sebagai kerpasan, dan kembali sebagai air larian dan air bawah tanah.</p>
      <table class="data">
        <tr><th>kitar</th><th>simpanan utama</th><th>ke dalam benda hidup</th></tr>
        <tr><td>karbon</td><td>CO<sub>2</sub> atmosfera, lautan, batuan</td><td>fotosintesis</td></tr>
        <tr><td>nitrogen</td><td>N<sub>2</sub> atmosfera</td><td>pengikatan, kemudian penyerapan</td></tr>
        <tr><td>fosforus</td><td>batuan dan sedimen</td><td>penyerapan fosfat</td></tr>
        <tr><td>air</td><td>lautan</td><td>penyerapan oleh akar</td></tr>
      </table>`,
    cam: { target: [ST.carbon + 0.3, -0.5, 0], az: 6, el: 14, dist: 32 }, lit: 'burn', look: {}, scene: 'carbon',
    fig: "Kitaran karbon",
  },
  {
    kicker: '8.3', title: "Pertumbuhan populasi", sub: "sumber tanpa had, pertumbuhan eksponen",
    body: `
      <p class="lede">Populasi ialah individu satu spesies yang hidup di satu kawasan. Populasi bertambah melalui kelahiran dan berkurang melalui kematian (dan melalui migrasi, yang diketepikan di sini).</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = B - D`)}</div>
      <p>dengan <i>N</i> ialah saiz populasi, manakala <i>B</i> dan <i>D</i> ialah bilangan kelahiran dan kematian bagi setiap unit masa. Dengan makanan dan ruang yang tidak terhad serta tanpa penyakit, setiap individu menyumbang pada kadar tertinggi spesies itu, iaitu <b>kadar pertumbuhan per kapita maksimum</b> <i>r</i><sub>max</sub>:</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = r_{\max} N`)}</div>
      <p>Kadar pertumbuhan berkadar terus dengan saiz, jadi semakin ramai individu, semakin cepat mereka menambah bilangan: <b>pertumbuhan eksponen</b>, iaitu lengkung berbentuk J. Dalam rajah, garis merah ialah kecerunan lengkung, <i>dN</i>/<i>dt</i>. Garis itu semakin curam apabila <i>N</i> meningkat.</p>
      <p><b>Rajah.</b> ${X.N0} individu dengan <i>r</i><sub>max</sub> = ${X.r} setahun. Selepas ${X.tMax} tahun terdapat ${k(Math.round(M.expN(X.tMax)))}. Setiap titik di sebelah kanan mewakili sepuluh individu.</p>
      <p><b>Contoh.</b> Apabila populasi ini mencapai ${M.EXPO_EX.N}:</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = ${M.EXPO_EX.r} \times ${M.EXPO_EX.N} = ${M.EXPO_EX.r * M.EXPO_EX.N}\ \text{individuals per year}`)}</div>
      <p>Pertumbuhan eksponen berlaku apabila sumber melimpah: bakteria dalam kuah segar, spesies yang baru tiba di habitat kosong, populasi yang pulih selepas merosot. Pertumbuhan ini tidak kekal.</p>`,
    cam: { target: [ST.expo + 0.3, -0.2, 0], az: -6, el: 4, dist: 37 }, lit: 'etan', look: {}, scene: 'expo',
    fig: "Pertumbuhan eksponen",
  },
  {
    kicker: '8.4', title: "Kepadatan mengehadkan pertumbuhan", sub: "model logistik dan muatan tampung",
    body: `
      <p class="lede">Apabila populasi bertambah, setiap individu mendapat makanan, ruang dan tempat perlindungan yang kurang. Pertumbuhan menjadi perlahan dan terhenti pada <b>muatan tampung</b> <i>K</i>, iaitu populasi terbesar yang dapat ditampung oleh habitat.</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = r_{\max} N \, \frac{K - N}{K}`)}</div>
      <p>Faktor (<i>K</i> − <i>N</i>)/<i>K</i> ialah pecahan muatan yang belum digunakan. Berhampiran <i>N</i> = 0 nilainya hampir 1 dan pertumbuhan hampir eksponen; pada <i>N</i> = <i>K</i> nilainya 0; melebihi <i>K</i> nilainya negatif dan populasi mengecil. Lengkungnya berbentuk S: <b>pertumbuhan logistik</b>.</p>
      <p><b>Rajah.</b> Permulaan yang sama seperti 8.3, iaitu ${L.N0} individu dengan <i>r</i><sub>max</sub> = ${L.r}, kini dengan <i>K</i> = ${L.K}. Lengkung kelabu ialah pertumbuhan eksponen dengan <i>r</i><sub>max</sub> yang sama.</p>
      <table class="data">
        <tr><th><i>N</i></th>${M.LOGI_EX.map(([N]) => `<td>${N}</td>`).join('')}</tr>
        <tr><th><i>dN</i>/<i>dt</i> setahun</th>${M.LOGI_EX.map(([, r]) => `<td>${+r.toFixed(1)}</td>`).join('')}</tr>
      </table>
      <p>Pertumbuhan paling cepat pada <i>N</i> = <i>K</i>/2 = ${L.K / 2}: ${L.r} × ${L.K / 2} × ½ = ${M.MAX_RATE} setahun.</p>
      <p><b>Faktor bersandar ketumpatan</b> menjadi lebih kuat apabila populasi semakin padat: persaingan untuk makanan dan tapak bersarang, pemangsaan, penyakit dan parasit yang merebak dari perumah ke perumah, serta pengumpulan bahan buangan. Faktor inilah yang mengekalkan populasi berhampiran <i>K</i>. <b>Faktor tak bersandar ketumpatan</b> menjejaskan populasi tanpa mengira ketumpatan: pembekuan, kemarau, kebakaran, banjir.</p>`,
    cam: { target: [ST.logi + 0.6, -0.2, 0], az: -6, el: 4, dist: 37 }, lit: 'lcurve', look: {}, scene: 'logi',
    fig: "Pertumbuhan logistik",
  },
  {
    kicker: '8.5', title: "Ekologi komuniti", sub: "bagaimana spesies mempengaruhi satu sama lain",
    body: `
      <p class="lede">Komuniti ialah semua populasi yang hidup di satu kawasan. Strukturnya ialah spesies yang terdapat di dalamnya, bilangan setiap spesies, dan cara spesies itu berinteraksi.</p>
      <table class="data">
        <tr><th>interaksi</th><th>spesies 1</th><th>spesies 2</th><th>contoh</th></tr>
        ${M.INTERACTIONS.map(([n, a, b, e]) => `<tr><td>${n}</td><td>${a}</td><td>${b}</td><td>${e}</td></tr>`).join('')}
      </table>
      <p>(+ mendapat manfaat, − dirugikan, 0 tidak terjejas.) Dalam <b>mutualisme</b> kedua-duanya mendapat manfaat; dalam <b>komensalisme</b> satu mendapat manfaat dan satu lagi tidak terjejas. Pemangsaan, herbivor dan parasitisme semuanya menyara satu spesies dengan mengorbankan spesies yang lain.</p>
      <p><b>Persaingan.</b> Dua spesies yang memerlukan sumber terhad yang sama tidak dapat hidup bersama lama: satu menyingkirkan yang lain (<b>penyingkiran persaingan</b>). Spesies yang bertindih sering membahagikan sumber itu, makan pada ketinggian atau masa yang berbeza, lalu hidup bersama (<b>pembahagian sumber</b>).</p>
      <p><b>Pemangsa dan mangsa.</b> Apabila mangsa melimpah, pemangsa makan dengan baik dan bilangannya meningkat. Lebih ramai pemangsa memakan lebih banyak mangsa, lalu bilangan mangsa menurun. Dengan makanan yang sedikit, bilangan pemangsa menurun, dan mangsa pulih. Dalam rajah, mangsa (hitam) memuncak pada tahun ${M.PP.period / 4}; pemangsa (merah) memuncak ${M.PP.period / 4} tahun kemudian, iaitu suku daripada kitaran ${M.PP.period} tahun di belakang.</p>
      <p>Interaksi membentuk komuniti lebih daripada mana-mana satu spesies: pemangsa boleh mengawal pesaing yang lebih unggul dan membolehkan lebih banyak spesies bertahan.</p>`,
    cam: { target: [ST.pp + 0.2, -0.2, 0], az: -6, el: 4, dist: 30 }, lit: 'pred', look: {}, scene: 'pp',
    fig: "Kitaran pemangsa dan mangsa",
  },
  {
    kicker: '8.6', title: "Biodiversiti", sub: "mengapa banyak spesies menjadikan ekosistem lebih kukuh",
    body: `
      <p class="lede">Ekosistem yang lebih tinggi biodiversitinya umumnya lebih berdaya tahan: ia lebih mampu menghadapi dan pulih daripada penyakit, kemarau atau perubahan lain berbanding ekosistem yang ringkas.</p>
      <p><b>Mengukur kepelbagaian.</b> Kepelbagaian bergantung pada bilangan spesies dan sejauh mana individu tersebar sekata antara spesies itu. <b>Indeks kepelbagaian Simpson</b> menggabungkan kedua-duanya:</p>
      <div class="eq">${tex(String.raw`\text{SDI} = 1 - \sum \left(\frac{n}{N}\right)^2`)}</div>
      <p>dengan <i>n</i> ialah bilangan individu bagi satu spesies dan <i>N</i> jumlah semua spesies. Nilainya bermula dari 0 (satu spesies) menghampiri 1 (banyak spesies dengan bilangan yang sekata).</p>
      <p><b>Rajah.</b> Dua plot, setiap satu dengan 20 tumbuhan daripada 4 spesies yang sama.</p>
      <div class="eq">${tex(String.raw`\text{A: } 1 - ${share(Q.even)} = ${F(M.SDI_EVEN)}`)}</div>
      <div class="eq">${tex(String.raw`\text{B: } 1 - ${share(Q.uneven)} = ${F(M.SDI_UNEVEN)}`)}</div>
      <p>Sejenis hawar membunuh spesies merah. Plot A mengekalkan ${pct(M.standing(Q.even, 1))} tumbuhannya; plot B, yang didominasi oleh satu spesies itu, mengekalkan ${pct(M.standing(Q.uneven, 1))}. Kepelbagaian genetik dalam satu populasi berfungsi dengan cara yang sama: ladang tanaman yang seiras secara genetik boleh musnah oleh satu penyakit.</p>
      <p><b>Spesies kunci.</b> Sesetengah spesies mempunyai kesan yang jauh lebih besar daripada bilangannya. Memerang laut memakan landak laut, yang meragut kelp; apabila memerang diburu hingga pupus, landak laut membiak dan memusnahkan hutan kelp, dan banyak spesies yang hidup dalam kelp turut hilang. Apabila <b>spesies kunci</b> disingkirkan, ekosistem sering runtuh.</p>
      <p>Pengeluar, di dasar setiap siratan makanan, dan faktor abiotik seperti air, nutrien dan suhu juga menentukan berapa banyak kepelbagaian yang dapat ditampung oleh sesebuah ekosistem.</p>`,
    cam: { target: [ST.div, 0.1, 0], az: 0, el: 34, dist: 26 }, lit: 'blight', look: {}, scene: 'div',
    fig: "Kepelbagaian dan hawar",
  },
  {
    kicker: '8.7', title: "Gangguan terhadap ekosistem", sub: "penceroboh, perubahan oleh manusia dan peristiwa semula jadi",
    body: `
      <p class="lede">Ekosistem yang terbentuk sepanjang masa yang lama boleh berubah dengan cepat apabila sesuatu yang baru tiba atau keadaan berubah.</p>
      <p><b>Spesies invasif.</b> Spesies yang dibawa ke tempat baharu mungkin mendapati sumber yang ada tanpa pemangsa, parasit atau pesaing yang mengawalnya di tempat asal. Ia membiak secara eksponen dan menguasai suatu nic. Kupang zebra, yang berasal dari kawasan Laut Hitam dan Laut Kaspia, tiba di Great Lakes dalam air balast kapal pada tahun 1980-an. Ia menapis fitoplankton daripada air, menyebabkan zooplankton dan kupang asli mendapat kurang makanan, dan ia melekat pada cangkerang kupang asli lalu menyesakkannya.</p>
      <p><b>Rajah</b> menunjukkan model siratan makanan tasik: apabila penceroboh merah bertambah, fitoplankton berkurang, kupang asli hampir lenyap, dan kehilangan itu merebak naik siratan makanan hingga ke ikan.</p>
      <p><b>Aktiviti manusia</b> mengubah persekitaran lebih cepat daripada kemampuan banyak populasi untuk menyesuaikan diri: habitat dimusnahkan atau berpecah-pecah, penuaian berlebihan, pencemaran dan perubahan iklim.</p>
      <p><b>Eutrofikasi.</b> Baja dan kumbahan menambah nitrogen dan fosforus ke tasik dan pantai. Alga berkembang pesat, kemudian mati; pengurai yang memecahkannya menghabiskan oksigen terlarut; ikan dan haiwan lain lemas. Hasilnya ialah “zon mati” hipoksia.</p>
      <p><b>Pembesaran biologi.</b> Toksin yang berberterusan seperti DDT atau metilmerkuri disimpan dalam lemak dan tidak dikumuhkan. Setiap pengguna memakan banyak mangsa dan menyimpan toksin mereka, jadi kepekatannya meningkat pada setiap aras trofik dan paling tinggi pada pemangsa teratas. DDT menipiskan cangkerang telur helang dan pelikan.</p>
      <p><b>Peristiwa semula jadi</b> juga mengganggu: letusan gunung berapi, El Niño, banjir dan kebakaran, dan, sepanjang masa geologi, pergerakan benua serta hentaman asteroid yang menyebabkan kepupusan besar-besaran. Selepas setiap satu, salasilah yang bertahan mempelbagai ke dalam nic yang kosong.</p>`,
    cam: { target: [ST.web + 0.5, -0.6, 0], az: -8, el: 6, dist: 27 }, lit: 'zebra', look: {}, scene: 'web',
    fig: "Penceroboh dalam siratan makanan",
  },
];

const n0 = s => M.invasion(s.c);
const node = key => M.NODES.find(n => n.key === key);
const rel = (key, s) => pct(M.size(node(key), n0(s)));
export const PLATES = {
  chamber: { text: "Kebuk pilihan: dulang dengan kertas turas lembap di satu sisi dan kering di sisi lain. Kutu itu boleh melintas dengan bebas.", facts: () => [['bugs', `${M.CHAMBER.n}`]] },
  moist: { text: "Separuh yang lembap. Kutu pil (isopod) bernafas dengan insang yang mesti kekal lembap, jadi tempat lembap membantu mereka bertahan hidup.", facts: s => [["serangga di sini sekarang", `${M.onMoist(s.c)}`]] },
  bugs: { text: "Setiap kutu berjalan secara rawak. Pada kertas lembap ia menjadi perlahan dan lebih kerap membelok; pada kertas kering ia bergerak lebih laju. Kerana berlama-lama di tempat lembap, ia menghabiskan kebanyakan masanya di situ: kinesis, bukan taksis.", facts: s => [["bahagian lembap", `${M.onMoist(s.c)}`], ["bahagian kering", `${M.CHAMBER.n - M.onMoist(s.c)}`], ["masa di bahagian lembap, setiap kutu", pct(M.MOIST_FRACTION)]] },
  mcurve: { text: "Kadar metabolisme basal per kilogram bagi mamalia, berbanding jisim badan pada skala log. Mamalia kecil membakar bahan api jauh lebih cepat per kilogram.", facts: s => { const m = 10 ** M.metaLog(s.c); return [['mass', `${+m.toPrecision(2)} kg`], ["per kg", `${F(M.perKg(m))} W/kg`]]; } },
  body: { text: "Badan bertambah dengan jisimnya, dan jumlah haba yang dikeluarkannya juga bertambah, tetapi lebih perlahan daripada jisimnya.", facts: s => { const m = 10 ** M.metaLog(s.c); return [['mass', `${+m.toPrecision(2)} kg`], ["seluruh badan", `${+M.bmr(m).toPrecision(2)} W`]]; } },
  mheat: { text: "Haba yang hilang daripada setiap kilogram. Badan kecil mempunyai lebih banyak permukaan per kilogram, jadi ia kehilangan haba lebih cepat dan mesti menghasilkannya lebih cepat.", facts: s => [["per kg", `${F(M.perKg(10 ** M.metaLog(s.c)))} W/kg`]] },
  ...Object.fromEntries(M.LEVELS.map((v, i) => [v.key, { text: `${v.name} (${v.eg}). ${i ? `Mereka menerima kira-kira ${pct(M.EFF)} daripada tenaga yang disimpan oleh aras di bawahnya.` : "Mereka menangkap tenaga cahaya dan menyimpannya dalam molekul organik."}`, facts: () => [["tenaga tersimpan", `${k(E(i))} kcal/m²/yr`], ["bahagian daripada pengeluar", `${+(E(i) / E(0) * 100).toPrecision(2)}%`]] }])),
  sun: { text: "Cahaya matahari. Pengeluar hanya menangkap sebahagian kecil cahaya yang sampai kepadanya; bahagian yang ditangkap itu ialah dasar piramid.", facts: () => [] },
  heat: { text: "Kira-kira 90% tenaga setiap aras tidak sampai ke aras seterusnya: ia digunakan dalam respirasi dan hilang sebagai haba, atau menjadi bahan yang tidak dimakan atau tidak dicerna untuk pengurai.", facts: () => [["hilang setiap langkah", pct(1 - M.EFF)]] },
  passed: { text: "Kira-kira 10% tenaga setiap aras menjadi biojisim pada aras di atasnya.", facts: () => [["disalurkan setiap langkah", pct(M.EFF)]] },
  atm: { text: "Karbon dioksida di udara. Fotosintesis mengeluarkannya; respirasi dan pembakaran mengembalikannya.", facts: () => [] },
  soil: { text: "Daun mati, kayu, bangkai dan bahan buangan. Pengurai menyahkan karbonnya kembali ke udara sebagai CO₂ melalui respirasi.", facts: () => [] },
  ocean: { text: "Lautan melarutkan CO₂ daripada udara dan membebaskannya; ia menyimpan jauh lebih banyak karbon daripada atmosfera.", facts: () => [] },
  fossil: { text: "Arang batu, minyak dan gas: sisa organisma yang tertimbus selama berjuta tahun. Membakarnya menambah CO₂ ke udara lebih pantas daripada yang dapat disingkirkan oleh kitaran.", facts: () => [] },
  plants: { text: "Pengeluar mengikat CO₂ menjadi gula melalui fotosintesis dan membebaskan sebahagiannya semula melalui respirasi sel mereka sendiri.", facts: () => [] },
  animals: { text: "Pengguna mengambil karbon dalam makanan mereka, membebaskan sebahagiannya sebagai CO₂ melalui respirasi, dan meninggalkan selebihnya dalam bahan buangan dan akhirnya, dalam badan mereka.", facts: () => [] },
  photo: { text: "Karbon masuk ke dalam benda hidup: fotosintesis daripada udara, dan pemakanan daripada pengeluar kepada pengguna.", facts: () => [] },
  resp: { text: "Respirasi sel oleh pengeluar, pengguna dan pengurai mengembalikan karbon ke udara sebagai CO₂. Bahan mati membawa karbon ke tanah.", facts: () => [] },
  exchange: { text: "CO₂ larut ke dalam air laut apabila udara mengandungi lebih banyak, dan keluar apabila air mengandungi lebih banyak.", facts: () => [] },
  burn: { text: "Pembakaran bahan api fosil: karbon yang tersimpan selama berjuta tahun dikembalikan ke udara dalam beberapa dekad.", facts: () => [] },
  ecurve: { text: `Pertumbuhan eksponen daripada ${X.N0} individu pada r_max = ${X.r} setahun: N = ${X.N0}e^(${X.r}t).`, facts: s => { const t = M.expT(s.c); return [['t', `${F(t, 1)} yr`], ['N', `${Math.round(M.expN(t))}`]]; } },
  etan: { text: "Kecerunan lengkung, dN/dt = r_max N. Ia bertambah mengikut kadar berkadar dengan N.", facts: s => { const N = M.expN(M.expT(s.c)); return [['N', `${Math.round(N)}`], ['dN/dt', `${Math.round(X.r * N)} setahun`]]; } },
  epop: { text: "Populasi itu sendiri. Setiap titik mewakili sepuluh individu.", facts: s => [['N', `${Math.round(M.expN(M.expT(s.c)))}`]] },
  lexp: { text: "Pertumbuhan eksponen dengan r_max yang sama, sebagai perbandingan. Kedua-duanya sepadan hanya apabila N jauh di bawah K.", facts: () => [] },
  lK: { text: `Muatan tampung, K = ${L.K}: populasi terbesar yang dapat ditampung oleh habitat.`, facts: () => [['K', `${L.K}`], ['K/2', `${L.K / 2}`]] },
  lcurve: { text: "Pertumbuhan logistik: hampir eksponen pada mulanya, paling pantas pada K/2, dan mendatar pada K.", facts: s => { const t = M.logT(s.c); return [['t', `${F(t, 1)} yr`], ['N', `${Math.round(M.logN(t))}`]]; } },
  ltan: { text: "Kadar pertumbuhan dN/dt = r_max N (K − N)/K: kecil pada mulanya, terbesar pada K/2, sifar pada K.", facts: s => { const N = M.logN(M.logT(s.c)); return [['N', `${Math.round(N)}`], ["(K − N)/K", F((L.K - N) / L.K)], ['dN/dt', `${F(M.logRate(N), 1)} setahun`]]; } },
  lpop: { text: "Populasi. Setiap titik mewakili sepuluh individu.", facts: s => [['N', `${Math.round(M.logN(M.logT(s.c)))}`]] },
  prey: { text: "Mangsa. Bilangannya meningkat apabila pemangsa sedikit dan menurun mendadak apabila pemangsa banyak.", facts: s => { const t = M.ppT(s.c); return [['year', F(t, 1)], ['prey', `${Math.round(M.prey(t))}`]]; } },
  pred: { text: "Pemangsa. Bilangan mereka mengikut bilangan mangsa, suku kitaran kemudian.", facts: s => { const t = M.ppT(s.c); return [['year', F(t, 1)], ['predators', `${Math.round(M.pred(t))}`]]; } },
  quadA: { text: `Plot A: ${Q.even.join(', ')} tumbuhan daripada empat spesies. Bilangan yang seimbang memberikan indeks Simpson yang tinggi.`, facts: s => [["indeks Simpson", F(M.SDI_EVEN)], ["tumbuhan yang masih tegak", pct(M.standing(Q.even, M.blight(s.c)))]] },
  quadB: { text: `Plot B: ${Q.uneven.join(', ')}. Empat spesies yang sama, tetapi satu mendominasi, jadi indeksnya rendah.`, facts: s => [["indeks Simpson", F(M.SDI_UNEVEN)], ["tumbuhan yang masih tegak", pct(M.standing(Q.uneven, M.blight(s.c)))]] },
  blight: { text: `Spesies merah, dilanda penyakit yang hanya membunuhnya. Apabila ia salah satu daripada empat spesies yang seimbang, kehilangannya kecil; apabila ia mendominasi, sebahagian besar plot hilang.`, facts: s => [['wilted', pct(M.blight(s.c))]] },
  ...Object.fromEntries(M.NODES.map(n => [n.key, { text: {
    phyto: "Fitoplankton: pengeluar dalam tasik. Kupang zebra menapisnya keluar daripada air.",
    zoo: "Zooplankton memakan fitoplankton; apabila makanan berkurang, bilangannya juga berkurang.",
    native: "Kupang tempatan juga menapis fitoplankton. Mereka kehilangan makanan kepada penceroboh, dan lemas apabila kupang zebra melekat pada cangkerang mereka.",
    zebra: "Kupang zebra: diperkenalkan, tanpa pemangsa, parasit atau pesaing yang menghalangnya, lalu membmembiak secara eksponen.",
    smallfish: "Ikan kecil memakan zooplankton, jadi kehilangan itu sampai kepada mereka satu aras ke atas.",
    bigfish: "Walleye, pemangsa teratas, memakan ikan kecil: kehilangan itu sampai kepada mereka paling akhir dan paling sedikit.",
  }[n.key], facts: s => n.key === 'zebra' ? [["kelimpahan (daripada puncaknya)", pct(n0(s))]] : [["saiz berbanding sebelum pencerobohan", rel(n.key, s)]] }])),
  links: { text: "Setiap pautan menunjuk daripada yang dimakan kepada pemakan, seperti aliran tenaga.", facts: () => [] },
};
