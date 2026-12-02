// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every set, map and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const t = tex.inline;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const set = xs => `{${xs.join(', ')}}`;
const yes = b => (b ? 'yes' : 'no');

export const PAGES = [
  {
    kicker: "Bab 3", title: "Set, fungsi dan hubungan", sub: "the nouns of mathematics",
    body: `
      <p class="lede">Satu <b>set</b> ialah koleksi objek yang berbeza, <b>unsur</b>nya. Hampir setiap objek dalam matematik, daripada sistem nombor kepada graf kepada jadual pangkalan data, dibina daripada set.</p>
      <p>Dalam rajah, <b>semesta</b> ialah <i>U</i> = ${set([1, 2, '…', 12])}. Set <i>A</i> mengandungi gandaan 2 dan set <i>B</i> gandaan 3:</p>
      <div class="eq">${tex(`A = \\{${M.A.join(', ')}\\}, \\quad B = \\{${M.B.join(', ')}\\}`)}</div>
      <p>Setiap nombor jatuh ke dalam kawasannya. ${M.INTER.join(' and ')} berada dalam kedua-duanya, kerana ia gandaan 6. Empat nombor, ${set(M.members(M.OPS[3][2]))}, tiada dalam kedua-duanya. Lukisan seperti ini ialah <b>gambar rajah Venn</b>.</p>
      <p>Tatatanda: ${t("x \\in A")} bermaksud <i>x</i> ialah unsur bagi <i>A</i>; ${t("A \\subseteq B")} bermaksud setiap unsur <i>A</i> berada dalam <i>B</i>; ${t('|A|')} ialah bilangan unsur (di sini ${t(`|A| = ${M.A.length}`)}); ∅ ialah <b>set kosong</b>. Tertib dan pengulangan tidak penting: {1, 2} = {2, 1, 1}.</p>
      <p>Bab ini merangkumi operasi pada set (3.1), fungsi (3.2), saiz set tak terhingga (3.3), dan hubungan, dengan hubungan setara (3.4) dan tertib separa (3.5).</p>`,
    cam: cam('open'), lit: 'elements', look: {}, scene: 'open',
    fig: "Gandaan 2 dan gandaan 3",
  },
  {
    kicker: '3.1', title: "Operasi set", sub: "kesatuan, persilangan, beza, pelengkap",
    body: `
      <p class="lede">Set bergabung seperti pernyataan (Bab 1), dengan <i>atau</i>, <i>dan</i> dan <i>bukan</i> menjadi kesatuan, persilangan dan pelengkap.</p>
      ${tbl(['operation', 'members', 'here'], [
        ["kesatuan <i>A</i> ∪ <i>B</i>", "dalam <i>A</i> atau <i>B</i> (atau kedua-duanya)", set(M.UNION)],
        ["persilangan <i>A</i> ∩ <i>B</i>", "dalam kedua-duanya", set(M.INTER)],
        ["beza <i>A</i> − <i>B</i>", "dalam <i>A</i> tetapi bukan <i>B</i>", set(M.members(M.OPS[2][2]))],
        ["pelengkap <i>A</i>ᶜ", "dalam <i>U</i> tetapi bukan <i>A</i>", set(M.U.filter(x => !M.inA(x)))],
      ])}
      <p><b>Membilang satu kesatuan.</b> Menambah |<i>A</i>| dan |<i>B</i>| membilang persilangan dua kali, jadi tolak sekali:</p>
      <div class="eq">${tex("|A \\cup B| = |A| + |B| - |A \\cap B|")}</div>
      <p>Di sini ${M.A.length} + ${M.B.length} − ${M.INTER.length} = ${M.UNION.length}. Ini ialah kes paling mudah bagi <b>rangkuman–pengecualian</b> (Bab 4).</p>
      <p>Hukum De Morgan juga berlaku untuk set: ${t("(A \\cup B)^c = A^c \\cap B^c")}. Dalam rajah, pelengkap bagi kesatuan ialah ${set(M.members(M.OPS[3][2]))}: nombor yang bukan genap dan bukan gandaan 3.</p>
      <p>Dua binaan lagi. <b>Set kuasa</b> 𝒫(<i>S</i>) ialah set semua subset bagi <i>S</i>; set dengan <i>n</i> unsur mempunyai ${t('2^n')} subset, kerana setiap unsur sama ada masuk atau keluar (bagi {<i>a</i>, <i>b</i>, <i>c</i>}: ${M.POW}). <b>Hasil darab Cartes</b> ${t("A \\times B")} ialah set pasangan bertertib (<i>a</i>, <i>b</i>), dan ${t("|A \\times B| = |A| \\cdot |B|")}: di sini ${M.A.length} · ${M.B.length} = ${M.A.length * M.B.length} pasangan.</p>`,
    cam: cam('ops'), lit: 'result', look: {}, scene: 'ops',
    fig: "Empat operasi",
  },
  {
    kicker: '3.2', title: "Fungsi", sub: "satu dengan satu, keseluruhan, dan kedua-duanya",
    body: `
      <p class="lede">Satu <b>fungsi</b> ${t("f: X \\to Y")} menetapkan kepada setiap unsur <b>domain</b> <i>X</i> tepat satu unsur <b>kodomain</b> <i>Y</i>. Setiap unsur <i>X</i> mempunyai satu anak panah keluar; unsur <i>Y</i> boleh menerima sebarang bilangan anak panah masuk.</p>
      <ul>
        <li><b>Satu dengan satu</b> (injektif): tiada dua unsur <i>X</i> pergi ke tempat yang sama. ${t("f(a) = f(b) \\Rightarrow a = b")}.</li>
        <li><b>Keseluruhan</b> (surjektif): setiap unsur <i>Y</i> dicapai. Set nilai yang dicapai ialah <b>julat</b>.</li>
        <li><b>Bijeksi</b> ialah kedua-duanya: pasangan sempurna. Hanya bijeksi mempunyai <b>songsang</b> ${t('f^{-1}')}, yang menjalankan anak panah ke belakang.</li>
      </ul>
      ${tbl(['function', 'one-to-one', 'onto'], M.FUNCS.map(f => [f[0], yes(M.injective(f)), yes(M.surjective(f))]))}
      <p>Rajah bergilir melalui empat fungsi. Merah menandakan unsur kodomain yang dicapai dua kali (bukan satu dengan satu) atau tidak pernah (bukan keseluruhan).</p>
      <p>Pada set terhingga, pembilangan menentukan banyak perkara: fungsi satu dengan satu memerlukan ${t("|X| \\le |Y|")}, fungsi keseluruhan memerlukan ${t("|X| \\ge |Y|")}, dan bijeksi memerlukan ${t("|X| = |Y|")}. Fakta pertama, dipusingkan, ialah prinsip lubang merpati (Bab 4).</p>
      <p><b>Gubahan</b> ${t("g \\circ f")} menggunakan <i>f</i> dahulu, kemudian <i>g</i>: ${t("(g \\circ f)(x) = g(f(x))")}.</p>`,
    cam: cam('funcs'), lit: 'arrows', look: {}, scene: 'funcs',
    fig: "Empat fungsi",
  },
  {
    kicker: '3.3', title: "Kardinaliti dan ketakterhinggaan", sub: "sesetengah set tak terhingga lebih besar daripada yang lain",
    body: `
      <p class="lede">Dua set mempunyai <b>kardinaliti</b> yang sama apabila terdapat bijeksi antara keduanya. Bagi set terhingga, itu hanya bermaksud bilangan unsur yang sama. Bagi set tak terhingga, ia membawa kepada sesuatu yang mengejutkan.</p>
      <p>Satu set ialah <b>terbilangkan</b> jika ia terhingga atau mempunyai kardinaliti nombor asli ℕ = {0, 1, 2, …}: unsurnya boleh disenaraikan sebagai yang pertama, kedua, ketiga, …</p>
      <p>Integer ℤ terbilangkan, walaupun ia nampak dua kali ganda lebih banyak: senaraikannya sebagai ${[0, 1, 2, 3, 4, 5, 6].map(M.toZ).map(x => (x < 0 ? `−${-x}` : x)).join(', ')}, … Setiap integer muncul tepat sekali, jadi ini ialah bijeksi ℕ → ℤ. Nombor nisbah positif juga terbilangkan (senaraikan pecahan mengikut hasil tambah pengangka dan penyebut).</p>
      <p><b>Hujah pepenjuru Cantor</b> (1891) menunjukkan bahawa jujukan perduaan tak terhingga <b>tidak</b> terbilangkan. Andaikan satu senarai memuatkan kesemuanya. Bina jujukan baharu dengan membalikkan pepenjuru: digit <i>i</i>nya bertentangan dengan digit <i>i</i> bagi jujukan <i>i</i>. Dalam rajah, pepenjuru berbunyi ${M.DIAG.join('')}…, jadi jujukan baharu bermula ${M.FLIP}…</p>
      <p>Jujukan baharu itu berbeza daripada jujukan 1 pada digit 1, daripada jujukan 2 pada digit 2, dan seterusnya: ia tiada pada mana-mana baris senarai. Jadi tiada senarai yang memuatkan kesemuanya.</p>
      <p>Jujukan perduaan berkelakuan seperti nombor nyata antara 0 dan 1 (kembangan perduaannya), jadi <b>nombor nyata tidak terbilangkan</b>: ketakterhinggaan yang benar-benar lebih besar daripada ℕ.</p>`,
    cam: cam('diag'), lit: 'flipped', look: {}, scene: 'diag',
    fig: "Pepenjuru, dibalikkan",
  },
  {
    kicker: '3.4', title: "Hubungan dan kesetaraan", sub: "refleksif, simetri, transitif",
    body: `
      <p class="lede">Satu <b>hubungan</b> <i>R</i> pada set <i>A</i> ialah set pasangan bertertib daripada ${t("A \\times A")}; tulis ${t("a \\mathrel{R} b")} apabila (<i>a</i>, <i>b</i>) berada di dalamnya. “Kurang daripada”, “membahagi” dan “mempunyai hari lahir yang sama dengan” ialah hubungan.</p>
      ${tbl(['property', 'meaning'], [
        ['reflexive', "<i>a R a</i> bagi setiap <i>a</i>"],
        ['symmetric', "jika <i>a R b</i> maka <i>b R a</i>"],
        ['antisymmetric', "jika <i>a R b</i> dan <i>b R a</i> maka <i>a</i> = <i>b</i>"],
        ['transitive', "jika <i>a R b</i> dan <i>b R c</i> maka <i>a R c</i>"],
      ])}
      <p><b>Hubungan setara</b> ialah refleksif, simetri dan transitif: ia berkelakuan seperti “sama dengan, dari satu segi.” <b>Kelas kesetaraan</b>nya membahagikan set kepada bahagian yang tidak bertindih, iaitu satu <b>sekatan</b>.</p>
      <p>Dalam rajah, <i>a</i> ~ <i>b</i> apabila <i>a</i> − <i>b</i> ialah gandaan ${M.MOD} (nombor itu mempunyai baki yang sama apabila dibahagi dengan ${M.MOD}). Disemak pada {0, …, 11}: refleksif ${yes(M.REFLEXIVE)}, simetri ${yes(M.SYMMETRIC)}, transitif ${yes(M.TRANSITIVE)}. ${M.MOD} kelas itu ialah</p>
      ${tbl(['class', 'members'], M.CLASSES.map((c, r) => [`[${r}]`, `${set(c)}, …`]))}
      <p>Setiap nombor jatuh dalam tepat satu kelas. Hubungan ini, kekongruenan mod <i>n</i>, ialah asas Bab 5.</p>`,
    cam: cam('equiv'), lit: 'classes', look: {}, scene: 'equiv',
    fig: "Kelas mod 3",
  },
  {
    kicker: '3.5', title: "Tertib separa", sub: "kebolehbahagian, dan gambar rajah Hasse",
    body: `
      <p class="lede">Satu <b>tertib separa</b> ialah hubungan yang refleksif, <b>antisimetri</b> dan transitif. Ia menertibkan sesuatu, tetapi tidak semestinya kesemuanya.</p>
      <p>“Membahagi” pada integer positif ialah satu: <i>a</i> | <i>a</i>; jika <i>a</i> | <i>b</i> dan <i>b</i> | <i>a</i> maka <i>a</i> = <i>b</i>; dan jika <i>a</i> | <i>b</i> dan <i>b</i> | <i>c</i> maka <i>a</i> | <i>c</i>.</p>
      <p><b>Gambar rajah Hasse</b> melukis tertib separa secara padat: setiap unsur ialah satu titik, dan satu tepi pergi ke atas daripada <i>a</i> ke <i>b</i> apabila <i>a</i> berada di bawah <i>b</i> tanpa apa-apa di antaranya. Gelung (refleksiviti) dan jalan pintas (transitiviti) ditinggalkan, kerana ia boleh dibaca. Rajah menunjukkan pembahagi ${M.TOP}, ${set(M.DIVS)}, dengan ${M.COVERS.length} tepi: ${M.COVERS.map(([a, b]) => `${a}–${b}`).join(', ')}.</p>
      <p>Dua unsur adalah <b>boleh dibandingkan</b> jika satu berada di bawah yang lain. Di sini ${M.INCOMPARABLE.map(([a, b]) => `${a} and ${b}`).join(', ')} tidak: tiada satu pun membahagi yang lain. Itulah yang menjadikan tertib itu <i>separa</i>. Satu <b>rantai</b> ialah set unsur yang boleh dibandingkan secara berpasangan, seperti ${M.CHAINS[0].join(' | ')} dan ${M.CHAINS[1].join(' | ')}, yang didaki dalam rajah.</p>
      <p>Satu <b>tertib penuh</b> menjadikan setiap pasangan boleh dibandingkan, seperti ≤ pada integer. Tertib separa memodelkan prasyarat: sesuatu tugas boleh bermula setelah semua yang di bawahnya selesai, dan <b>isihan topologi</b> menyenaraikan unsur dalam tertib yang mematuhi kesemuanya.</p>`,
    cam: cam('poset'), lit: 'chain', look: {}, scene: 'poset',
    fig: "Pembahagi 12",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  openA: { text: `Set A: gandaan 2 dalam U.`, facts: () => [['A', set(M.A)], ['|A|', M.A.length]] },
  openB: { text: `Set B: gandaan 3 dalam U.`, facts: () => [['B', set(M.B)], ['|B|', M.B.length]] },
  elements: { text: "Dua belas unsur U, masing-masing diletakkan dalam kawasannya: A sahaja, kedua-duanya, B sahaja, atau tiada satu pun.", facts: () => [["dalam kedua-duanya", set(M.INTER)], ["dalam kedua-duanya tiada", set(M.members(M.OPS[3][2]))]] },
  opsA: { text: "Set A: gandaan 2.", facts: () => [['|A|', M.A.length]] },
  opsB: { text: "Set B: gandaan 3.", facts: () => [['|B|', M.B.length]] },
  result: { text: "Ahli bagi operasi yang ditunjukkan, ditimbulkan dan dinyalakan.", facts: s => { const o = M.OPS[M.opsAt(at(s, 'ops')).k]; return [[o[1], `${o[0]} = ${set(M.members(o[2]))}`], ['size', M.members(o[2]).length]]; } },
  domain: { text: "Domain: setiap unsur mempunyai tepat satu anak panah keluar.", facts: s => [['size', M.FUNCS[M.funcsAt(at(s, 'funcs')).k][1].length]] },
  codomain: { text: "Kodomain. Merah: dicapai lebih daripada sekali, atau tidak langsung.", facts: s => [['size', M.FUNCS[M.funcsAt(at(s, 'funcs')).k][2].length]] },
  arrows: { text: "Anak panah fungsi.", facts: s => { const f = M.FUNCS[M.funcsAt(at(s, 'funcs')).k]; return [['kind', f[0]], ['one-to-one', yes(M.injective(f))], ['onto', yes(M.surjective(f))]]; } },
  list: { text: "Senarai yang dianggap memuatkan semua jujukan perduaan tak terhingga (enam digit pertama bagi enam yang pertama ditunjukkan). Pepenjuru menyala merah.", facts: () => [['diagonal', M.DIAG.join('') + '…']] },
  flipped: { text: "Pepenjuru dengan setiap digit dibalikkan: ia berbeza daripada jujukan i pada digit i, jadi ia tiada dalam senarai.", facts: () => [["jujukan baharu", M.FLIP + '…']] },
  classes: { text: `Kelas kesetaraan kekongruenan mod ${M.MOD}: nombor dengan baki 0, 1 dan 2.`, facts: () => M.CLASSES.map((c, r) => [`[${r}]`, `${set(c)}, …`]) },
  numbers: { text: "Nombor 0 hingga 11, masing-masing dimasukkan ke dalam satu kelasnya.", facts: s => { const k = Math.min(M.equivAt(at(s, 'equiv')).k, M.EQ_SET.length - 1); return [['now', `${k} → [${k % M.MOD}]`]]; } },
  hasse: { text: `Gambar rajah Hasse bagi pembahagi ${M.TOP} di bawah kebolehbahagian: ke atas sepanjang tepi bermaksud “membahagi”.`, facts: () => [['elements', M.DIVS.length], ['edges', M.COVERS.length]] },
  chain: { text: "Satu rantai: set unsur yang mana-mana dua daripadanya boleh dibandingkan.", facts: s => [['chain', M.CHAINS[M.posetAt(at(s, 'poset')).c].join(' | ')]] },
};
