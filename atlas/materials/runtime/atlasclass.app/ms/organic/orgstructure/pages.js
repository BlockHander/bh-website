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
    kicker: "Bab 1", title: "Struktur dan ikatan", sub: "karbon, dilukis dalam empat cara",
    body: `
      <p class="lede">Kimia organik ialah kimia sebatian karbon. Karbon membentuk empat ikatan, dengan dirinya sendiri semudah dengan apa-apa yang lain, jadi ia membina rantai, cabang dan gelang dalam sebarang saiz.</p>
      <p>Kebanyakan molekul ialah rangka karbon dan hidrogen yang tidak banyak berbuat apa-apa. Bahagian yang reaktif ialah <b>kumpulan berfungsi</b>: ikatan ganda dua, oksigen, nitrogen, halogen. Molekul dengan kumpulan yang sama bertindak balas dengan cara yang sama, jadi kursus ini disusun mengikut kumpulan.</p>
      <p>Rajah menunjukkan ${M.GROUPS.length} molekul kecil, masing-masing dengan kumpulannya dalam awan merah.</p>
      <p>Bab ini merangkumi cara molekul organik dilukis, sebab ikatan karbon menghala ke arah yang sedemikian, cas formal dan resonans (penggunaan pertama anak panah melengkung), kumpulan berfungsi, dan daya antara molekul yang menentukan takat didih.</p>`,
    cam: { target: [ST.groups, 0.3, 0], az: 12, el: 8, dist: 22 }, lit: 'group', look: {}, scene: 'groups',
    fig: "Kumpulan berfungsi, satu molekul pada satu masa",
  },
  {
    kicker: '1.1', title: "Melukis molekul organik", sub: "Lewis, mampat dan rangka",
    body: `
      <p class="lede">Molekul organik terlalu besar untuk melukis setiap atom setiap kali. Ahli kimia melukis rangka karbon dan membiarkan pembaca mengisi hidrogennya.</p>
      <p>Molekul itu ialah pentan-1-ol, ${M.PENTANOL.formula}. Tiga cara melukisnya:</p>
      <ul>
        <li><b>Struktur Lewis</b>: setiap atom, setiap ikatan, setiap pasangan elektron tunggal.</li>
        <li><b>Formula mampat</b>: ${M.PENTANOL.condensed}. Setiap karbon ditulis dengan hidrogennya, dari kiri ke kanan.</li>
        <li><b>Struktur rangka (garis ikatan)</b>: garisan zigzag. Setiap sudut dan setiap hujung garisan ialah karbon. Hidrogen pada karbon tidak dilukis; setiap karbon mempunyai seberapa banyak yang diperlukan untuk membentuk empat ikatan. Atom selain C dan H, dan H padanya, sentiasa dilukis.</li>
      </ul>
      <p>Zigzag bukan sekadar konvensyen lukisan: ia bentuk sebenar. Setiap karbon ialah tetrahedral, 109.5°, jadi rantai yang diregangkan berbentuk zigzag, yang ditunjukkan rajah apabila bebola pudar.</p>
      <p><b>Membaca struktur rangka.</b> Sudut dengan dua garisan ialah CH<sub>2</sub>, hujung garisan ialah CH<sub>3</sub>, tiga garisan bertemu pada CH, empat pada C tanpa hidrogen.</p>`,
    cam: { target: [ST.draw, 0.2, 0], az: 0, el: 12, dist: 28 }, lit: 'chain', look: {}, scene: 'draw',
    fig: "Pentan-1-ol, bebola dan batang serta rangka",
  },
  {
    kicker: '1.2', title: "Penghibridan dan bentuk", sub: "sp³, sp², sp",
    body: `
      <p class="lede">Karbon mempunyai dua jenis orbital valens, 2s dan 2p, namun empat ikatan metana adalah sama dan menghala ke bucu tetrahedron. Orbital bercampur: ia <b>menghibrid</b>.</p>
      <p>Karbon dengan empat kumpulan di sekelilingnya menggunakan empat orbital <b>sp³</b>, berjarak 109.5°. Dengan tiga kumpulan ia menggunakan tiga orbital <b>sp²</b> dalam satu satah, berjarak 120°, dan mengekalkan satu orbital p serenjang dengan satah. Dengan dua kumpulan, dua orbital <b>sp</b>, berjarak 180°, dan dua orbital p.</p>
      <p>Orbital hibrid bertindih secara langsung untuk membentuk <b>ikatan σ</b>. Orbital p yang tinggal pada atom berjiran bertindih secara sisi dengan sisi untuk membentuk <b>ikatan π</b> (cuping biru dan merah). Ikatan ganda dua ialah satu σ dan satu π; ikatan ganda tiga satu σ dan dua π.</p>
      <table class="data">
        <tr><th>molekul</th><th>karbon</th><th>bentuk, sudut</th><th>ikatan C–C</th><th>panjang (pm)</th><th>tenaga (kJ/mol)</th></tr>
        ${M.HYB.map(h => `<tr><td>${h.name}</td><td>${h.hyb}</td><td>${h.shape}, ${h.angle}</td><td>${h.bond}</td><td>${h.len}</td><td>${h.E}</td></tr>`).join('')}
      </table>
      <p>Lebih banyak ikatan antara dua karbon yang sama: lebih pendek dan lebih kuat. Namun ikatan π lebih lemah daripada ikatan σ: ${H('ethene').E} − ${H('ethane').E} = ${H('ethene').E - H('ethane').E} kJ/mol, kurang daripada yang akan ditambah oleh ikatan σ lain. Elektron π yang terdedah itulah yang diserang oleh kebanyakan tindak balas alkena.</p>
      <p>Karbon etana berputar bebas pada ikatan σ-nya. Memutar etena akan memecahkan tindihan π, jadi ikatan ganda duanya memegangnya supaya kekal rata.</p>`,
    cam: { target: [ST.hyb, 0, 0], az: 14, el: 12, dist: 32 }, lit: 'pi1', look: {}, scene: 'hyb',
    fig: "Ikatan tunggal, ganda dua dan ganda tiga",
  },
  {
    kicker: '1.3', title: "Cas formal dan resonans", sub: "anak panah melengkung yang pertama",
    body: `
      <p class="lede">Sesetengah molekul tidak boleh dilukis dengan satu struktur Lewis. Dua ikatan C–O asetat sama panjang, ${M.ACETATE_CO.real} pm, antara ikatan tunggal C–O (${M.ACETATE_CO.single} pm dalam alkohol) dan ikatan ganda dua C=O (${M.ACETATE_CO.double} pm dalam keton).</p>
      <p><b>Cas formal</b> menyimpan kira-kira elektron:</p>
      <div class="eq">${tex(String.raw`\text{FC} = \text{valence electrons} - \text{lone-pair electrons} - \text{bonds}`)}</div>
      <p>Oksigen berikat tunggal dalam asetat: 6 − 6 − 1 = ${sgn(M.FC.Osingle)}. Yang berikat ganda dua: 6 − 4 − 2 = ${sgn(M.FC.Odouble)}. Corak yang patut diketahui: karbon dengan tiga ikatan dan tiada pasangan elektron tunggal ialah ${sgn(M.FC.Ccation)} (karbokation); nitrogen dengan empat ikatan ialah ${sgn(M.FC.Nammonium)}; oksigen dengan satu ikatan dan tiga pasangan elektron tunggal ialah ${sgn(M.FC.Osingle)}.</p>
      <p><b>Struktur resonans</b> hanya berbeza dalam kedudukan elektron; atom tidak berpindah. <b>Anak panah melengkung</b> menunjukkan satu pasangan elektron bergerak: ia bermula pada pasangan elektron tunggal atau ikatan dan menunjuk ke tempat pasangan itu berakhir. Dalam rajah, pasangan elektron tunggal pada oksigen bawah menjadi ikatan π, dan ikatan π lama menjadi pasangan elektron tunggal pada oksigen atas.</p>
      <p>Ion sebenar bukan kedua-dua struktur itu. Ia ialah <b>hibrid resonans</b>: setiap ikatan C–O ialah 1½ ikatan, dan setiap oksigen membawa separuh cas. Menyebarkan cas pada lebih banyak atom merendahkan tenaga: resonans menstabilkan, tema bagi setiap bab yang menyusul.</p>`,
    cam: { target: [ST.res, 0.3, 0], az: 0, el: 8, dist: 18 }, lit: 'arrows', look: {}, scene: 'res',
    fig: "Dua struktur resonans asetat",
  },
  {
    kicker: '1.4', title: "Kumpulan berfungsi", sub: "apa yang molekul lakukan, dan namanya",
    body: `
      <p class="lede">Kumpulan berfungsi ialah set atom yang bertindak dengan cara yang sama walau apa pun rangka yang membawanya. Pelajari kumpulan itu, dan molekul yang belum pernah anda lihat kebanyakannya sudah biasa.</p>
      <table class="data">
        <tr><th>kumpulan</th><th>atom</th><th>contoh</th></tr>
        ${M.GROUPS.map(G => `<tr><td>${G.group}</td><td>${G.formula}</td><td>${G.name}</td></tr>`).join('')}
      </table>
      <p>Tiga perkara untuk diperhatikan:</p>
      <ul>
        <li><b>Karbonil</b>, C=O, terdapat dalam lima daripadanya: aldehid, keton, asid karboksilik, ester dan amida. Apa lagi yang ada pada karbon karbonil menentukan yang mana satu.</li>
        <li><b>Alkohol</b> mempunyai OH pada karbon sp³. OH pada gelang benzena ialah fenol; OH pada karbon karbonil ialah asid karboksilik. Setiap satu berkelakuan berbeza.</li>
        <li>Alkohol dan alkil halida dikelaskan mengikut karbonnya: <b>primer</b> (1°, terikat kepada satu karbon lain), <b>sekunder</b> (2°, dua) atau <b>tertier</b> (3°, tiga).</li>
      </ul>
      <p>Dalam nama IUPAC kumpulan menentukan akhiran: -ol, -al, -on, asid -oik, -oat, -amida, -nitril, -amina. Etan<b>ol</b>, etan<b>al</b>, propan<b>on</b>.</p>`,
    cam: { target: [ST.groups, 0.3, 0], az: -10, el: 10, dist: 20 }, lit: 'molecule', look: {}, scene: 'groups',
    fig: "Dua belas kumpulan berfungsi",
  },
  {
    kicker: '1.5', title: "Daya antara molekul", sub: "mengapa alkohol mendidih begitu tinggi",
    body: `
      <p class="lede">Kelima-lima molekul ini mempunyai jisim molar yang hampir sama, ${B('pentane').M} atau ${B('butanol').M} g/mol. Takat didihnya meliputi lebih daripada ${Math.floor((B('butanol').bp - B('neopentane').bp) / 10) * 10} °C.</p>
      <ul>
        <li>Daya <b>serakan London</b> bertindak antara semua molekul dan bertambah dengan luas sentuhan. Pentana (${B('pentane').bp} °C) panjang dan menyentuh jirannya sepanjang panjangnya; 2,2-dimetilpropana (${B('neopentane').bp} °C), dengan formula yang sama, ialah bebola padat.</li>
        <li>Daya <b>dwikutub–dwikutub</b> bertambah kepadanya dalam molekul berkutub. Ikatan C–O dietil eter berkutub, namun ia mendidih pada ${B('ether').bp} °C, hampir dengan pentana: ia tidak boleh berikat hidrogen dengan dirinya sendiri.</li>
        <li><b>Ikatan hidrogen</b> terbentuk antara H pada O, N atau F dengan pasangan elektron tunggal pada O, N atau F yang lain. Butan-1-ol, isomer eter, mendidih pada ${B('butanol').bp} °C: ${(B('butanol').bp - B('ether').bp).toFixed(1)} °C lebih tinggi, daripada O–H-nya sahaja.</li>
      </ul>
      <p>Daya yang sama menentukan keterlarutan: “yang sama melarutkan yang sama”. Alkohol dan asid kecil bercampur dengan air melalui ikatan hidrogen; ekor hidrokarbon yang panjang tidak. Dalam rantai lurus, setiap CH<sub>2</sub> tambahan menaikkan takat didih kira-kira 30 °C dan merendahkan keterlarutan dalam air.</p>`,
    cam: { target: [ST.ims, 1.4, 0], az: 0, el: 6, dist: 34 }, lit: 'this', look: {}, scene: 'ims',
    fig: "Takat didih lima isomer dan hampir-isomer",
  },
];

export const PLATES = {
  molecule: { text: "Molekul kecil yang membawa satu kumpulan berfungsi. Selebihnya ialah rangka karbon dengan hidrogen, yang kebanyakannya sekadar ikut serta.", facts: s => { const G = M.groupNow(M.tOf(s, 'groups')); return [['molecule', G.name], ['group', G.group]]; } },
  group: { text: "Kumpulan berfungsi: atom yang ikatannya berkutub atau lemah (π), jadi di situlah tindak balas berlaku.", facts: s => { const G = M.groupNow(M.tOf(s, 'groups')); return [['group', G.group], ['atoms', G.formula]]; } },
  chain: { text: "Pentan-1-ol dilukis sepenuhnya, kemudian sebagai struktur rangka: karbon menjadi sudut dan hidrogen pada karbon tidak disebut.", facts: () => [['formula', M.PENTANOL.formula], ['condensed', M.PENTANOL.condensed], ['carbons', `${M.PENTANOL.C}`]] },
  oh: { text: "Kumpulan hidroksil. Heteroatom (bukan C atau H), dan hidrogen padanya, sentiasa ditulis sepenuhnya.", facts: () => [['group', "alkohol, −OH"], ["karbon yang dilekatinya", "primer (1°)"]] },
  ethane: { text: "Etana: dua karbon sp³ disambung oleh satu ikatan σ. Kumpulan metil kanan berputar bebas padanya.", facts: () => [['C–C', `${H('ethane').len} pm, ${H('ethane').E} kJ/mol`], ['angle', H('ethane').angle]] },
  ethene: { text: "Etena: dua karbon sp², kesemua enam atom dalam satu satah.", facts: () => [['C=C', `${H('ethene').len} pm, ${H('ethene').E} kJ/mol`], ['angle', H('ethene').angle]] },
  ethyne: { text: "Etuna: dua karbon sp dalam garis lurus.", facts: () => [['C≡C', `${H('ethyne').len} pm, ${H('ethyne').E} kJ/mol`], ['angle', H('ethyne').angle]] },
  pi1: { text: "Ikatan π etena: satu orbital p pada setiap karbon, bertindih sisi dengan sisi di atas dan di bawah satah molekul. Memulas molekul akan menarik kedua-duanya berpisah.", facts: () => [["ikatan σ", '5'], ["Ikatan π", '1']] },
  pi2: { text: "Dua ikatan π etuna, serenjang antara satu sama lain, membalut paksi C–C dalam silinder ketumpatan elektron.", facts: () => [["ikatan σ", '3'], ["Ikatan π", '2']] },
  acetate: { text: "Ion asetat, bes konjugat asid asetik. Kedua-dua oksigennya setara dalam ion sebenar.", facts: s => { const o = M.coOrders(M.tOf(s, 'res')); return [["tertib ikatan C–O", o.map(x => x.toFixed(2)).join(' and ')], ["C–O terukur", `${M.ACETATE_CO.real} pm, kedua-duanya`]]; } },
  charge: { text: "Cas −1. Dalam setiap struktur resonans ia berada pada oksigen berikat tunggal; dalam hibrid ia separuh pada setiap satu.", facts: () => [["O berikat tunggal", `6 − 6 − 1 = ${sgn(M.FC.Osingle)}`], ["O berikat ganda dua", `6 − 4 − 2 = ${sgn(M.FC.Odouble)}`]] },
  arrows: { text: "Dua anak panah melengkung: pasangan elektron tunggal pada oksigen bercas menjadi ikatan π C=O, dan ikatan π lama menjadi pasangan elektron tunggal pada oksigen yang satu lagi. Atom kekal di tempatnya; hanya elektron yang berpindah.", facts: () => [['tail', "tempat pasangan bermula: pasangan elektron tunggal atau ikatan"], ['head', "tempat pasangan berakhir"]] },
  bars: { text: "Takat didih normal pada 1 atm. Tiga isomer C₅H₁₂ hanya berbeza dalam bentuk; dua yang terakhir ialah isomer, C₄H₁₀O.", facts: () => M.BP.map(b => [b.name, `${b.bp} °C`]) },
  this: { text: "Molekul yang ditunjukkan di atas graf, dan takat didihnya.", facts: s => { const b = M.bpNow(M.tOf(s, 'ims')); return [['molecule', b.name], ["takat didih", `${b.bp} °C`], ['why', b.why]]; } },
  mols: { text: "Setiap molekul bergilir-gilir: bercabang, lurus, berkutub tanpa O–H, dan dengan O–H.", facts: s => { const b = M.bpNow(M.tOf(s, 'ims')); return [['formula', b.f], ["jisim molar", `${b.M} g/mol`]]; } },
};
