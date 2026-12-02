// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const sgn = x => x > 0 ? `+${x}` : x < 0 ? `−${-x}` : '0';
const H = k => M.HYB.find(h => h.key === k);
const B = k => M.BP.find(b => b.key === k);

export const PAGES = [
  {
    kicker: "Bab 1", title: "Struktur dan ikatan", sub: "karbon, digambar dalam empat cara",
    body: `
      <p class="lede">Kimia organik adalah kimia senyawa karbon. Karbon membentuk empat ikatan, dengan dirinya sendiri semudah dengan apa pun, sehingga ia membangun rantai, cabang, dan cincin dengan ukuran berapa pun.</p>
      <p>Sebagian besar molekul adalah kerangka karbon dan hidrogen yang hanya sedikit berperan. Bagian yang reaktif adalah <b>gugus fungsi</b>: ikatan rangkap dua, oksigen, nitrogen, halogen. Molekul dengan gugus yang sama bereaksi dengan cara yang sama, sehingga pelajaran ini disusun menurut gugus.</p>
      <p>Gambar menelusuri ${M.GROUPS.length} molekul kecil, masing-masing dengan gugusnya dalam awan merah.</p>
      <p>Bab ini membahas cara molekul organik digambar, mengapa ikatan karbon mengarah seperti itu, muatan formal dan resonansi (penggunaan pertama panah lengkung), gugus fungsi, dan gaya antarmolekul yang menentukan titik didih.</p>`,
    cam: { target: [ST.groups, 0.3, 0], az: 12, el: 8, dist: 22 }, lit: 'group', look: {}, scene: 'groups',
    fig: "Gugus fungsi, satu molekul demi satu molekul",
  },
  {
    kicker: '1.1', title: "Menggambar molekul organik", sub: "Lewis, kondensasi, dan rangka",
    body: `
      <p class="lede">Molekul organik terlalu besar untuk menggambar setiap atom setiap kali. Ahli kimia menggambar kerangka karbon dan membiarkan pembaca melengkapi hidrogennya.</p>
      <p>Molekulnya adalah 1-pentanol, ${M.PENTANOL.formula}. Tiga cara menggambarnya:</p>
      <ul>
        <li><b>Struktur Lewis</b>: setiap atom, setiap ikatan, setiap pasangan elektron bebas.</li>
        <li><b>Rumus kondensasi</b>: ${M.PENTANOL.condensed}. Setiap karbon ditulis bersama hidrogennya, dari kiri ke kanan.</li>
        <li><b>Struktur rangka (garis ikatan)</b>: garis zigzag. Setiap sudut dan setiap ujung garis adalah karbon. Hidrogen pada karbon tidak digambar; setiap karbon memiliki sebanyak yang diperlukan untuk membentuk empat ikatan. Atom selain C dan H, beserta H pada atom itu, selalu digambar.</li>
      </ul>
      <p>Zigzag bukan sekadar kesepakatan menggambar: itulah bentuk sebenarnya. Setiap karbon tetrahedral, 109.5°, sehingga rantai yang terentang berbentuk zigzag, yang diperlihatkan gambar saat bola-bola memudar.</p>
      <p><b>Membaca struktur rangka.</b> Sudut dengan dua garis adalah CH<sub>2</sub>, ujung garis adalah CH<sub>3</sub>, tiga garis bertemu pada CH, empat pada C tanpa hidrogen.</p>`,
    cam: { target: [ST.draw, 0.2, 0], az: 0, el: 12, dist: 28 }, lit: 'chain', look: {}, scene: 'draw',
    fig: "1-Pentanol, bola dan tongkat serta rangka",
  },
  {
    kicker: '1.2', title: "Hibridisasi dan bentuk", sub: "sp³, sp², sp",
    body: `
      <p class="lede">Karbon memiliki dua jenis orbital valensi, 2s dan 2p, namun keempat ikatan metana identik dan mengarah ke sudut-sudut tetrahedron. Orbital-orbital itu bercampur: mereka <b>berhibridisasi</b>.</p>
      <p>Karbon dengan empat gugus di sekelilingnya menggunakan empat orbital <b>sp³</b>, terpisah 109.5°. Dengan tiga gugus ia menggunakan tiga orbital <b>sp²</b> pada satu bidang, terpisah 120°, dan menyisakan satu orbital p tegak lurus bidang. Dengan dua gugus, dua orbital <b>sp</b>, terpisah 180°, dan dua orbital p.</p>
      <p>Orbital hibrida tumpang tindih secara langsung membentuk <b>ikatan σ</b>. Orbital p yang tersisa pada atom bertetangga tumpang tindih berdampingan membentuk <b>ikatan π</b> (cuping biru dan merah). Ikatan rangkap dua adalah satu σ dan satu π; ikatan rangkap tiga satu σ dan dua π.</p>
      <table class="data">
        <tr><th>molekul</th><th>karbon</th><th>bentuk, sudut</th><th>ikatan C–C</th><th>panjang (pm)</th><th>energi (kJ/mol)</th></tr>
        ${M.HYB.map(h => `<tr><td>${h.name}</td><td>${h.hyb}</td><td>${h.shape}, ${h.angle}</td><td>${h.bond}</td><td>${h.len}</td><td>${h.E}</td></tr>`).join('')}
      </table>
      <p>Makin banyak ikatan antara dua karbon yang sama: makin pendek dan makin kuat. Namun ikatan π lebih lemah daripada ikatan σ: ${H('ethene').E} − ${H('ethane').E} = ${H('ethene').E - H('ethane').E} kJ/mol, lebih kecil daripada yang ditambahkan ikatan σ lain. Elektron π yang terbuka itulah yang diserang dalam sebagian besar reaksi alkena.</p>
      <p>Karbon etana berputar bebas pada ikatan σ-nya. Memutar etena akan memutus tumpang tindih π, sehingga ikatan rangkap duanya menahannya tetap datar.</p>`,
    cam: { target: [ST.hyb, 0, 0], az: 14, el: 12, dist: 32 }, lit: 'pi1', look: {}, scene: 'hyb',
    fig: "Ikatan tunggal, rangkap dua, dan rangkap tiga",
  },
  {
    kicker: '1.3', title: "Muatan formal dan resonansi", sub: "panah lengkung pertama",
    body: `
      <p class="lede">Sebagian molekul tidak dapat digambar dengan satu struktur Lewis. Kedua ikatan C–O pada asetat sama panjang, ${M.ACETATE_CO.real} pm, di antara ikatan tunggal C–O (${M.ACETATE_CO.single} pm pada alkohol) dan ikatan rangkap dua C=O (${M.ACETATE_CO.double} pm pada keton).</p>
      <p><b>Muatan formal</b> membukukan elektron:</p>
      <div class="eq">${tex(String.raw`\text{FC} = \text{valence electrons} - \text{lone-pair electrons} - \text{bonds}`)}</div>
      <p>Oksigen berikatan tunggal pada asetat: 6 − 6 − 1 = ${sgn(M.FC.Osingle)}. Yang berikatan rangkap dua: 6 − 4 − 2 = ${sgn(M.FC.Odouble)}. Pola yang perlu diketahui: karbon dengan tiga ikatan dan tanpa pasangan elektron bebas adalah ${sgn(M.FC.Ccation)} (karbokation); nitrogen dengan empat ikatan adalah ${sgn(M.FC.Nammonium)}; oksigen dengan satu ikatan dan tiga pasangan elektron bebas adalah ${sgn(M.FC.Osingle)}.</p>
      <p><b>Struktur resonansi</b> hanya berbeda dalam letak elektron; atom-atomnya tidak berpindah. <b>Panah lengkung</b> menunjukkan satu pasangan elektron berpindah: ia bermula dari pasangan elektron bebas atau ikatan dan menunjuk ke tempat pasangan itu berakhir. Pada gambar, pasangan elektron bebas pada oksigen bawah menjadi ikatan π, dan ikatan π yang lama menjadi pasangan elektron bebas pada oksigen atas.</p>
      <p>Ion yang sebenarnya bukan salah satu struktur itu. Ia adalah <b>hibrida resonansi</b>: setiap ikatan C–O adalah 1½ ikatan, dan setiap oksigen menanggung setengah muatan. Menyebarkan muatan ke lebih banyak atom menurunkan energi: resonansi menstabilkan, tema yang ada di setiap bab berikutnya.</p>`,
    cam: { target: [ST.res, 0.3, 0], az: 0, el: 8, dist: 18 }, lit: 'arrows', look: {}, scene: 'res',
    fig: "Dua struktur resonansi asetat",
  },
  {
    kicker: '1.4', title: "Gugus fungsi", sub: "apa yang dilakukan molekul, dan namanya",
    body: `
      <p class="lede">Gugus fungsi adalah sekumpulan atom yang berperilaku sama apa pun kerangka yang membawanya. Pelajari gugus-gugusnya, dan molekul yang belum pernah kamu lihat sebagian besar terasa akrab.</p>
      <table class="data">
        <tr><th>gugus</th><th>atom</th><th>contoh</th></tr>
        ${M.GROUPS.map(G => `<tr><td>${G.group}</td><td>${G.formula}</td><td>${G.name}</td></tr>`).join('')}
      </table>
      <p>Tiga hal yang perlu diperhatikan:</p>
      <ul>
        <li><b>Karbonil</b>, C=O, ada pada lima di antaranya: aldehida, keton, asam karboksilat, ester, dan amida. Apa lagi yang ada pada karbon karbonil menentukan yang mana.</li>
        <li><b>Alkohol</b> memiliki OH pada karbon sp³. OH pada cincin benzena adalah fenol; OH pada karbon karbonil adalah asam karboksilat. Masing-masing berperilaku berbeda.</li>
        <li>Alkohol dan alkil halida digolongkan menurut karbonnya: <b>primer</b> (1°, terikat pada satu karbon lain), <b>sekunder</b> (2°, dua) atau <b>tersier</b> (3°, tiga).</li>
      </ul>
      <p>Dalam nama IUPAC gugus menentukan akhiran: -ol, -al, -on, asam -oat, -oat, -amida, -nitril, -amina. Etan<b>ol</b>, etan<b>al</b>, propan<b>on</b>.</p>`,
    cam: { target: [ST.groups, 0.3, 0], az: -10, el: 10, dist: 20 }, lit: 'molecule', look: {}, scene: 'groups',
    fig: "Dua belas gugus fungsi",
  },
  {
    kicker: '1.5', title: "Gaya antarmolekul", sub: "mengapa alkohol mendidih begitu tinggi",
    body: `
      <p class="lede">Kelima molekul ini memiliki massa molar hampir sama, ${B('pentane').M} atau ${B('butanol').M} g/mol. Titik didih mereka berentang lebih dari ${Math.floor((B('butanol').bp - B('neopentane').bp) / 10) * 10} °C.</p>
      <ul>
        <li>Gaya <b>dispersi London</b> bekerja antara semua molekul dan bertambah dengan luas kontak. Pentana (${B('pentane').bp} °C) panjang dan menyentuh tetangganya sepanjang tubuhnya; 2,2-dimetilpropana (${B('neopentane').bp} °C), dengan rumus yang sama, adalah bola yang padat.</li>
        <li>Gaya <b>dipol–dipol</b> menambah pada molekul polar. Ikatan C–O dietil eter polar, namun ia mendidih pada ${B('ether').bp} °C, dekat pentana: ia tidak dapat membentuk ikatan hidrogen dengan dirinya sendiri.</li>
        <li><b>Ikatan hidrogen</b> terbentuk antara H pada O, N, atau F dan pasangan elektron bebas pada O, N, atau F lain. 1-Butanol, isomer eter, mendidih pada ${B('butanol').bp} °C: ${(B('butanol').bp - B('ether').bp).toFixed(1)} °C lebih tinggi, hanya dari O–H-nya.</li>
      </ul>
      <p>Gaya yang sama menentukan kelarutan: “sejenis melarutkan sejenis.” Alkohol dan asam kecil bercampur dengan air melalui ikatan hidrogen; ekor hidrokarbon yang panjang tidak. Pada rantai lurus, setiap tambahan CH<sub>2</sub> menaikkan titik didih sekitar 30 °C dan menurunkan kelarutan dalam air.</p>`,
    cam: { target: [ST.ims, 1.4, 0], az: 0, el: 6, dist: 34 }, lit: 'this', look: {}, scene: 'ims',
    fig: "Titik didih lima isomer dan yang hampir isomer",
  },
];

export const PLATES = {
  molecule: { text: "Molekul kecil yang membawa satu gugus fungsi. Selebihnya adalah kerangka karbon dengan hidrogen, yang kebanyakan hanya ikut serta.", facts: s => { const G = M.groupNow(M.tOf(s, 'groups')); return [['molecule', G.name], ['group', G.group]]; } },
  group: { text: "Gugus fungsi: atom-atom yang ikatannya polar atau lemah (π), sehingga di sanalah reaksi terjadi.", facts: s => { const G = M.groupNow(M.tOf(s, 'groups')); return [['group', G.group], ['atoms', G.formula]]; } },
  chain: { text: "1-Pentanol digambar lengkap, lalu sebagai struktur rangka: karbon menjadi sudut dan hidrogen pada karbon tidak disebut.", facts: () => [['formula', M.PENTANOL.formula], ['condensed', M.PENTANOL.condensed], ['carbons', `${M.PENTANOL.C}`]] },
  oh: { text: "Gugus hidroksil. Heteroatom (bukan C atau H), beserta hidrogen padanya, selalu ditulis.", facts: () => [['group', "alkohol, −OH"], ["karbon tempatnya berada", "primer (1°)"]] },
  ethane: { text: "Etana: dua karbon sp³ yang dihubungkan satu ikatan σ. Gugus metil kanan berputar bebas padanya.", facts: () => [['C–C', `${H('ethane').len} pm, ${H('ethane').E} kJ/mol`], ['angle', H('ethane').angle]] },
  ethene: { text: "Etena: dua karbon sp², keenam atom pada satu bidang.", facts: () => [['C=C', `${H('ethene').len} pm, ${H('ethene').E} kJ/mol`], ['angle', H('ethene').angle]] },
  ethyne: { text: "Etuna: dua karbon sp pada satu garis lurus.", facts: () => [['C≡C', `${H('ethyne').len} pm, ${H('ethyne').E} kJ/mol`], ['angle', H('ethyne').angle]] },
  pi1: { text: "Ikatan π etena: satu orbital p pada setiap karbon, tumpang tindih berdampingan di atas dan di bawah bidang molekul. Memuntir molekul akan menariknya terpisah.", facts: () => [["ikatan σ", '5'], ["Ikatan π", '1']] },
  pi2: { text: "Dua ikatan π etuna, saling tegak lurus, membungkus sumbu C–C dalam silinder rapatan elektron.", facts: () => [["ikatan σ", '3'], ["Ikatan π", '2']] },
  acetate: { text: "Ion asetat, basa konjugat asam asetat. Kedua oksigennya setara pada ion yang sebenarnya.", facts: s => { const o = M.coOrders(M.tOf(s, 'res')); return [["orde ikatan C–O", o.map(x => x.toFixed(2)).join(' and ')], ["C–O terukur", `${M.ACETATE_CO.real} pm, keduanya`]]; } },
  charge: { text: "Muatan −1. Pada setiap struktur resonansi ia berada pada oksigen berikatan tunggal; pada hibrida setengahnya pada masing-masing.", facts: () => [["O berikatan tunggal", `6 − 6 − 1 = ${sgn(M.FC.Osingle)}`], ["O berikatan rangkap dua", `6 − 4 − 2 = ${sgn(M.FC.Odouble)}`]] },
  arrows: { text: "Dua panah lengkung: pasangan elektron bebas pada oksigen bermuatan menjadi ikatan π C=O, dan ikatan π yang lama menjadi pasangan elektron bebas pada oksigen lainnya. Atom tetap di tempatnya; hanya elektron yang bergerak.", facts: () => [['tail', "tempat pasangan elektron bermula: pasangan elektron bebas atau ikatan"], ['head', "tempat pasangan elektron berakhir"]] },
  bars: { text: "Titik didih normal pada 1 atm. Ketiga isomer C₅H₁₂ hanya berbeda dalam bentuk; dua yang terakhir adalah isomer, C₄H₁₀O.", facts: () => M.BP.map(b => [b.name, `${b.bp} °C`]) },
  this: { text: "Molekul yang ditampilkan di atas grafik, dan titik didihnya.", facts: s => { const b = M.bpNow(M.tOf(s, 'ims')); return [['molecule', b.name], ["titik didih", `${b.bp} °C`], ['why', b.why]]; } },
  mols: { text: "Setiap molekul bergiliran: bercabang, lurus, polar tanpa O–H, dan dengan O–H.", facts: s => { const b = M.bpNow(M.tOf(s, 'ims')); return [['formula', b.f], ["massa molar", `${b.M} g/mol`]]; } },
};
