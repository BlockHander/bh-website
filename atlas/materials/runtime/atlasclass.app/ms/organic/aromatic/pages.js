// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const D = k => M.DIRECT.find(d => d.key === k);

export const PAGES = [
  {
    kicker: "Bab 8", title: "Sebatian terkonjugat dan aromatik", sub: "benzena dan tindak balasnya",
    body: `
      <p class="lede">Apabila orbital p sejajar sepanjang rantai atau mengelilingi gelang, elektron π mereka tersebar merentasi kesemuanya. Penyebaran itu, <b>konjugasi</b>, merendahkan tenaga. Dalam benzena ia mencapai tahap paling jauh: enam orbital p dalam gelang tertutup, enam elektron π dikongsi sama rata.</p>
      <p>Rajah menunjukkan enam orbital p benzena dan awan π yang dibentuknya, gelang ketumpatan elektron di atas dan di bawah heksagon rata. Kesemua enam ikatan C–C sama panjang, 140 pm, antara ikatan tunggal dan ikatan ganda dua.</p>
      <p>Bab ini merangkumi diena terkonjugat dan tindak balas Diels–Alder, sebab benzena luar biasa stabil, petua yang menentukan gelang mana yang aromatik, dan cara benzena bertindak balas: melalui penukargantian, mengekalkan gelangnya, bukan penambahan.</p>`,
    cam: { target: [ST.benzene, -0.2, 0], az: 0, el: 6, dist: 22 }, lit: 'pi', look: {}, scene: 'benzene',
    fig: "Sistem π benzena",
  },
  {
    kicker: '8.1', title: "Diena terkonjugat", sub: "dan tindak balas Diels–Alder",
    body: `
      <p class="lede">Dalam buta-1,3-diena dua ikatan C=C dipisahkan oleh satu ikatan tunggal, jadi keempat-empat orbital p bertindih. Diena lebih stabil daripada dua ikatan ganda dua yang terpencil, dan ia bertindak balas sebagai satu unit.</p>
      <p><b>Penambahan HBr</b> menghasilkan kation alilik, dengan + dikongsi oleh dua karbon, jadi bromida boleh berikat pada mana-mana satu: <b>penambahan 1,2</b> atau <b>penambahan 1,4</b>. Pada suhu rendah hasil 1,2 terbentuk lebih cepat (kawalan kinetik); pada suhu lebih panas, penambahan itu berbalik dan hasil 1,4 yang lebih stabil, dengan C=C yang lebih terganti, terkumpul (kawalan termodinamik).</p>
      <p><b>Tindak balas Diels–Alder</b> menyambung diena dan alkena (<b>dienofil</b>) menjadi sikloheksena, dalam satu langkah: tiga ikatan π menjadi dua ikatan σ baharu dan satu ikatan π baharu.</p>
      <ul>
        <li>Diena mestilah <b>s-cis</b>, kedua-dua hujung pada sisi yang sama, seperti yang dilukis.</li>
        <li>Ia paling cepat dengan dienofil yang miskin elektron, yang membawa C=O atau C≡N.</li>
        <li>Kedua-dua ikatan baharu terbentuk pada satu muka setiap pasangan, jadi kumpulan yang cis pada dienofil kekal cis dalam gelang.</li>
      </ul>`,
    cam: { target: [ST.da, 0.4, 0], az: 0, el: 10, dist: 22 }, lit: 'dienes', look: {}, scene: 'da',
    fig: "Satu tindak balas Diels–Alder",
  },
  {
    kicker: '8.2', title: "Kestabilan benzena", sub: "lebih daripada tiga ikatan ganda dua",
    body: `
      <p class="lede">Penghidrogenan sikloheksena kepada sikloheksana membebaskan ${M.HH.cyclohexene} kJ/mol. Jika benzena ialah sikloheksa-1,3,5-triena, tiga C=C terpencil, ia akan membebaskan tiga kali ganda itu: ${M.expected()} kJ/mol.</p>
      <p>Ia hanya membebaskan ${M.HH.benzene} kJ/mol. Benzena bermula ${M.resonance()} kJ/mol lebih rendah daripada yang dijangka (jurang berwarna merah): <b>tenaga resonans</b>nya, atau penstabilan aromatik.</p>
      <div class="eq">${tex(String.raw`3 \times ${M.HH.cyclohexene} - ${M.HH.benzene} = ${M.resonance()}\ \text{kJ/mol}`)}</div>
      <p>Dua struktur Kekulé bukan dua molekul yang berulang-alik: benzena sebenar ialah satu struktur, dengan elektron π tersebar sekata mengelilingi gelang.</p>
      <p>Kestabilan itu terbukti dalam kimianya. Bromin menambah kepada alkena serta-merta, tetapi membiarkan benzena melainkan ada mangkin, dan walaupun begitu ia menggantikan satu H dan bukan menambah, kerana penambahan akan memecahkan gelang aromatik.</p>`,
    cam: { target: [ST.stab, 0.2, 0], az: 0, el: 6, dist: 42 }, lit: 'gap', look: {}, scene: 'stab',
    fig: "Haba penghidrogenan",
  },
  {
    kicker: '8.3', title: "Kearomatikan: petua Hückel", sub: "4n + 2 elektron π",
    body: `
      <p class="lede">Gelang bersifat <b>aromatik</b> jika ia berkitar, rata, terkonjugat sepenuhnya mengelilingi gelang (satu orbital p pada setiap atom gelang), dan mempunyai</p>
      <div class="eq">${tex(String.raw`4n + 2 \ \pi\ \text{electrons}`)}</div>
      <p>bagi nombor bulat <i>n</i> = 0, 1, 2…: iaitu 2, 6, 10, 14… Dengan 4<i>n</i> elektron π (4, 8…) gelang rata ialah <b>antiaromatik</b>, kurang stabil daripada rantai terbuka.</p>
      <p><b>Sebabnya.</b> Bulatan Frost memberikan aras tenaga π: lukis gelang sebagai poligon, satu bucu ke bawah, di dalam bulatan; setiap bucu ialah satu aras. Di bawah garis tengah, ikatan; di atas, antiikatan. Benzena enam ahli mempunyai satu aras rendah dan dua yang berpasangan: enam elektron memenuhinya dengan tepat. Empat elektron siklobutadiena meninggalkan dua tidak berpasangan dalam sepasang aras tak berikat.</p>
      <p><b>Ion dan heterosiklik juga dikira.</b> Anion siklopentadienil mempunyai 6 elektron π dan aromatik, sebab itulah siklopentadiena luar biasa berasid (pKa kira-kira 16). Dalam piridina, pasangan elektron tunggal N menghala keluar dari gelang dan tidak dikira; dalam pirol, pasangan elektron tunggal N ialah sebahagian daripada enam itu.</p>`,
    cam: { target: [ST.huckel, 0.3, 0], az: 0, el: 6, dist: 36 }, lit: 'electrons', look: {}, scene: 'huckel',
    fig: "Gelang dan bulatan Frost-nya",
  },
  {
    kicker: '8.4', title: "Penukargantian aromatik elektrofilik", sub: "tambah, kemudian pulangkan H",
    body: `
      <p class="lede">Elektron π benzena menyerang elektrofil yang kuat, E<sup>+</sup>. Gelang itu seketika kehilangan kearomatikannya, kemudian mendapatnya semula dengan kehilangan H<sup>+</sup>. Bersih: E menggantikan H.</p>
      <ol>
        <li><b>Serangan</b> (perlahan): satu pasangan π berikat dengan E<sup>+</sup>. Karbon itu menjadi sp³, dan + dikongsi pada lima karbon yang lain: <b>kompleks σ</b> (ion arenium).</li>
        <li><b>Kehilangan H<sup>+</sup></b> (cepat): satu bes mengambil H daripada karbon sp³, dan gelang aromatik kembali.</li>
      </ol>
      <p>Elektrofil dibuat daripada reagen:</p>
      <ul>
        <li><b>Penitratan</b>: HNO<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub> → NO<sub>2</sub><sup>+</sup>.</li>
        <li><b>Penghalogenan</b>: Br<sub>2</sub> dengan FeBr<sub>3</sub>, atau Cl<sub>2</sub> dengan FeCl<sub>3</sub>.</li>
        <li><b>Penyulfonan</b>: SO<sub>3</sub> dalam H<sub>2</sub>SO<sub>4</sub>.</li>
        <li><b>Pengalkilan Friedel–Crafts</b> (RCl, AlCl<sub>3</sub>): karbokation boleh menyusun semula, dan hasilnya, yang lebih reaktif daripada benzena, boleh bertindak balas lagi.</li>
        <li><b>Pengasilan Friedel–Crafts</b> (RCOCl, AlCl<sub>3</sub>): ion asilium, yang tidak menyusun semula; keton yang terhasil menyahaktifkan gelang, jadi ia berhenti pada satu.</li>
      </ul>`,
    cam: { target: [ST.eas, 0.2, 0], az: 0, el: 6, dist: 22 }, lit: 'sigma', look: {}, scene: 'eas',
    fig: "Penitratan melalui kompleks σ",
  },
  {
    kicker: '8.5', title: "Kesan penukarganti", sub: "lebih cepat atau lebih perlahan, dan di mana",
    body: `
      <p class="lede">Kumpulan yang sudah ada pada gelang mengubah dua perkara: seberapa cepat gelang bertindak balas, dan ke mana kumpulan baharu pergi.</p>
      <p><b>Pengaktif, orto/para</b>: kumpulan yang memberikan elektron kepada gelang, melalui pasangan elektron tunggal (–OH, –NH<sub>2</sub>, –OR) atau melalui aruhan (alkil). Bagi serangan orto atau para, satu bentuk kompleks σ meletakkan + betul-betul bersebelahan kumpulan itu, tempat ia distabilkan. Penitratan fenol: ${D('phenol').o}% orto, ${D('phenol').p}% para. Toluena: ${D('toluene').o}% o, ${D('toluene').m}% m, ${D('toluene').p}% p.</p>
      <p><b>Penyahaktif, meta</b>: kumpulan yang menarik elektron keluar (–NO<sub>2</sub>, –CHO, –COR, –CN, –CO<sub>2</sub>H, –SO<sub>3</sub>H). Serangan orto atau para akan meletakkan + bersebelahan kumpulan yang sudah miskin elektron, jadi meta menang secara lalai. Nitrobenzena: ${D('nitrobenzene').m}% meta.</p>
      <p><b>Halogen</b> ialah pengecualian: ia menarik elektron secara aruhan, jadi ia menyahaktifkan, tetapi pasangan elektron tunggalnya masih mengarahkan ke orto/para. Klorobenzena: ${D('chlorobenzene').o}% o, ${D('chlorobenzene').p}% p.</p>
      <p>Dalam merancang sintesis, urutan penting: untuk menghasilkan m-bromonitrobenzena, nitratkan dahulu, kemudian brominkan.</p>`,
    cam: { target: [ST.direct, 0.2, 0], az: 0, el: 6, dist: 36 }, lit: 'split', look: {}, scene: 'direct',
    fig: "Ke mana penitratan pergi",
  },
];

export const PLATES = {
  ring: { text: "Benzena: enam karbon sp², masing-masing dengan satu H, dalam heksagon rata.", facts: () => [['C–C', "140 pm, kesemua enam"], ["elektron π", '6']] },
  porb: { text: "Enam orbital p, satu bagi setiap karbon, semuanya selari.", facts: () => [] },
  pi: { text: "Awan π: enam elektron dalam gelang ketumpatan di atas dan di bawah satah.", facts: () => [] },
  dienes: { text: "Buta-1,3-diena (hujung berwarna merah) dan etilena (biru) menutup menjadi sikloheksena.", facts: s => [['now', M.DA.states[Math.round(M.daAt(M.tOf(s, 'da')).u)]], ["ikatan σ baharu", '2']] },
  heats: { text: "Haba yang dibebaskan apabila setiap satu menambah H₂ untuk menghasilkan sikloheksana, dengan apa yang akan diberikan oleh tiga C=C terpencil.", facts: () => M.STAB.map(b => [b.name, `${b.dH} kJ/mol`]) },
  benzenebar: { text: `Haba penghidrogenan benzena: ${M.HH.benzene} kJ/mol.`, facts: () => [['expected', `${M.expected()} kJ/mol`]] },
  gap: { text: "Jurang antara haba yang dijangka dan yang terukur: penstabilan aromatik benzena.", facts: () => [["tenaga resonans", `${M.resonance()} kJ/mol`]] },
  m0: { text: "Sikloheksena: satu C=C.", facts: () => [['ΔH', `${M.HH.cyclohexene} kJ/mol`]] },
  m1: { text: "Sikloheksa-1,3-diena: dua C=C terkonjugat.", facts: () => [['ΔH', `${M.HH.diene} kJ/mol`]] },
  m3: { text: "Benzena.", facts: () => [['ΔH', `${M.HH.benzene} kJ/mol`]] },
  hring: { text: "Benzena: enam orbital p, enam elektron π. Aromatik.", facts: () => [["4n + 2", "n = 1"]] },
  cyclobutadiene: { text: "Siklobutadiena: empat elektron π. Antiaromatik, dan terlalu tidak stabil untuk disimpan.", facts: () => [["elektron π", '4']] },
  cp: { text: "Anion siklopentadienil: lima orbital p, enam elektron π. Aromatik.", facts: () => [["elektron π", '6']] },
  pyridine: { text: "Piridina: seperti benzena dengan satu CH digantikan oleh N. Pasangan elektron tunggalnya terletak dalam satah gelang, di luar sistem π.", facts: () => [["elektron π", '6']] },
  pyrrole: { text: "Pirol: pasangan elektron tunggal N ialah sebahagian daripada enam elektron π.", facts: () => [["elektron π", '6']] },
  frost: { text: "Bulatan Frost: gelang dilukis dengan bucu ke bawah di dalam bulatan; setiap bucu ialah satu aras tenaga π.", facts: () => [] },
  electrons: { text: "Elektron π dalam aras-aras itu, dua bagi setiap aras, yang terendah dahulu.", facts: s => { const r = M.RINGS[M.hkAt(M.tOf(s, 'huckel')).i]; return [['ring', r.name], ["elektron π", `${r.pi}`], ['verdict', M.huckel(r.pi)]]; } },
  arene: { text: "Benzena dan ion nitronium (N berwarna merah). H yang meninggalkan berwarna biru.", facts: s => [['now', M.EAS.states[Math.round(M.easAt(M.tOf(s, 'eas')).u)]]] },
  sigma: { text: "Kompleks σ: + tersebar pada lima karbon (merah), karbon keenam sp³ dengan kedua-dua H dan NO₂.", facts: () => [['aromatic', "tidak, seketika"], ['step', 'slow']] },
  ...Object.fromEntries(M.DIRECT.map(d => [d.key === 'nitrobenzene' ? 'nitro' : d.key, { text: `${d.name[0].toUpperCase() + d.name.slice(1)}: ${d.kind}. Karbon gelang tempat NO₂ kebanyakannya pergi berwarna merah.`, facts: () => [['ortho', `${d.o}%`], ['meta', `${d.m}%`], ['para', `${d.p}%`]] }])),
  split: { text: "Bahagian setiap hasil penitratan, daripada OpenStax Jadual 16.1.", facts: s => { const d = M.DIRECT[M.drAt(M.tOf(s, 'direct')).i]; return [['compound', d.name], ["o / m / p", `${d.o} / ${d.m} / ${d.p}`]]; } },
};
