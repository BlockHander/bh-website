// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The texts come from model.js; “My Shadow” is quoted exactly from its 1885 edition
// (source in model.js). Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const PS = 'font: 16px/1.5 var(--serif); color: var(--strong)';
const src = s => `<p style="font: 12px var(--mono); color: var(--muted)">${s}</p>`;
const poem = (lines, from) => { let gap = false; return `<ol class="passage" style="${PS}; padding-left: 2.6em; margin: 8px 0 6px">${lines.map(l => { if (!l) { gap = true; return ''; } const s = gap ? ' style="margin-top: .9em"' : ''; gap = false; return `<li${s}>${l}</li>`; }).join('')}</ol>${src(from)}`; };
const quote = (t, from) => `<blockquote style="${PS}; border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${t}</blockquote>${from ? src(from) : ''}`;
const script = M.SCRIPT.map(([k, t]) => k === 'title' ? `<b>${t}</b>` : k === 'direction' ? `<i>${t}</i>` : t.replace(/\(([^)]*)\)/g, '<i>($1)</i>')).join('<br>');
const S = M.SIMILE;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Puisi, drama, dan bahasa kiasan", sub: "bait, simile, metafora, dan naskah",
    body: `
      <p class="lede">Puisi dan drama disusun berbeda dari cerita. Dan penulis dalam setiap bentuk memakai kata dengan cara yang mengejutkan agar kamu bisa membayangkan.</p>
      ${poem(M.SHADOW.slice(0, 4), M.SRC.replace('stanzas 1–2', 'stanza 1'))}
      <p>Gambar ini menunjukkan puisi tersebut sebagai selembar baris. Perhatikan tautan merahnya: tautan itu menyambung baris-baris yang bersajak.</p>`,
    cam: cam('stanza', 10, { az: -8, el: 6, dx: -1.2, dy: 0.2 }), lit: 'stRhymes', look: {}, scene: 'stanza',
    fig: "Sebuah puisi, sajaknya terhubung",
  },
  {
    kicker: "3.1 · Kelas 3–4", title: "Bagian-bagian puisi", sub: "baris, bait, sajak, dan irama",
    body: `
      <p class="lede">Puisi ditulis dalam <b>baris</b>, bukan kalimat yang memanjang sampai tepi halaman. Baris-baris dikelompokkan menjadi <b>bait</b>, seperti paragraf dalam cerita.</p>
      ${poem(M.SHADOW, M.SRC)}
      <ul class="rules">
        <li>Puisi ini punya ${M.LINES} baris dalam ${M.STANZAS} bait (puisi aslinya masih punya dua bait lagi).</li>
        <li><b>Sajak</b>: kata-kata yang berakhir dengan bunyi yang sama. Di sini baris-barisnya bersajak berpasangan: ${M.RHYMES.map(r => `<i>${r[2]}</i>`).join(', ')}.</li>
        <li><b>Irama</b>: ketukan yang kamu dengar saat membaca keras-keras. Ketuklah: “I <b>have</b> a <b>lit</b>tle <b>sha</b>dow.” Ketukan yang teratur disebut <b>meter</b>.</li>
      </ul>
      <p>Saat menulis tentang puisi, katakan <b>bait</b> dan <b>baris</b>, bukan paragraf dan kalimat: “In stanza 2, line 3, the shadow shoots up.”</p>`,
    cam: cam('stanza', 10, { az: 6, el: 4, dx: -1.2, dy: 0.2 }), lit: 'stPoem', look: {}, scene: 'stanza',
    fig: "Dua bait, empat sajak",
  },
  {
    kicker: "3.2 · Kelas 4–5", title: "Simile dan metafora", sub: "mengatakan satu hal seperti hal lain",
    body: `
      <p class="lede"><b>Simile</b> membandingkan dua hal yang berbeda memakai <b>like</b> atau <b>as</b>. <b>Metafora</b> membandingkannya tanpa kata-kata itu: ia mengatakan bahwa satu hal <i>adalah</i> hal lain.</p>
      ${quote(S.line, "Stevenson, “My Shadow,” bait 2, baris 3")}
      <p>Bayangan dibandingkan dengan ${S.comp}. Tidak setiap sifat bola cocok untuk bayangan. Hanya sifat yang masuk akal yang dipindahkan:</p>
      ${rows(["sifat bola", "cocok untuk bayangan?"], S.traits.map(([t, f]) => [t, f ? 'yes' : 'no']))}
      ${quote(M.METAPHOR.line, "sebuah metafora, ditulis untuk Atlas")}
      <p>Lorong itu sebenarnya bukan sungai. Lorong itu ${M.METAPHOR.carries}.</p>`,
    cam: cam('simile', 10.5, { az: 6, el: 6, dy: 0.2 }), lit: 'smTraits', look: {}, scene: 'simile',
    fig: "Apa yang berpindah dalam sebuah simile",
  },
  {
    kicker: "3.3 · Kelas 4–5", title: "Personifikasi dan hiperbola", sub: "memberi benda kehidupan, dan melebih-lebihkan kenyataan",
    body: `
      <p class="lede"><b>Personifikasi</b> memberi tindakan atau perasaan manusia kepada sesuatu yang bukan manusia.</p>
      ${quote(M.PERS.line, "ditulis untuk Atlas")}
      <p>Mobil tidak bisa benar-benar batuk, mengerang, atau menolak. Tindakan manusia itu membuatmu mendengar mobil tua yang kepayahan dan membayangkannya berjuang menaiki bukit.</p>
      <p><b>Hiperbola</b> adalah pelebih-lebihan besar yang tidak dimaksudkan untuk dipercaya. “${M.HYPER.line}” artinya ${M.HYPER.means}.</p>
      <p>Keduanya termasuk <b>bahasa kiasan</b>: kata-kata yang bermakna lebih dari, atau lain dari, arti harfiahnya.</p>`,
    cam: cam('pers', 9, { az: -8, el: 6, dx: 0.4, dy: 0 }), lit: 'psHuman', look: {}, scene: 'pers',
    fig: "Mobil yang bertingkah seperti manusia",
  },
  {
    kicker: "3.4 · Kelas 4–5", title: "Idiom, pepatah, dan peribahasa", sub: "ungkapan yang tidak berarti seperti yang diucapkan",
    body: `
      <p class="lede"><b>Idiom</b> adalah ungkapan yang maknanya berbeda dari kata-katanya. Pepatah dan peribahasa adalah ungkapan lama yang memberi nasihat.</p>
      ${rows(['saying', 'kind', "kata-katanya berkata", "artinya"], M.IDIOMS.map(i => [i.say, i.kind, i.literal, i.means]))}
      <p>Pada gambar, penunjuk berayun dari gambaran yang dibentuk kata-katanya ke makna ungkapannya. Kalau sebuah frasa tidak masuk akal kata demi kata, tanyakan apakah itu idiom.</p>`,
    cam: cam('idiom', 12.5, { az: 6, el: 4, dx: 0.6 }), lit: 'idMeaning', look: {}, scene: 'idiom',
    fig: "Dari kata-kata ke makna",
  },
  {
    kicker: "3.5 · Kelas 4", title: "Drama", sub: "cerita yang ditulis untuk dipentaskan",
    body: `
      <p class="lede"><b>Drama</b>, atau lakon, adalah cerita yang dituturkan oleh para aktor di atas panggung. Drama ditulis sebagai <b>naskah</b>.</p>
      ${quote(script, "“The Lost Mitten,” ditulis untuk Atlas")}
      <ul class="rules">
        <li><b>Daftar pemain</b> menyebutkan siapa saja yang ada dalam lakon.</li>
        <li><b>Latar</b> menyebutkan di mana dan kapan kejadiannya.</li>
        <li><b>Dialog</b> adalah apa yang diucapkan para tokoh. Setiap baris diawali dengan nama pembicaranya.</li>
        <li><b>Petunjuk panggung</b>, dalam tanda kurung dan huruf miring, memberi tahu aktor cara bergerak dan berbicara. Petunjuk itu tidak dibacakan.</li>
      </ul>
      <p>Lakon dibagi menjadi <b>babak</b> dan <b>adegan</b>, bukan bab.</p>`,
    cam: cam('stage', 12.5, { az: 8, el: 8, dx: -1.6, dy: -0.4 }), lit: 'drScript', look: {}, scene: 'stage',
    fig: "Sebuah naskah dan panggungnya",
  },
  {
    kicker: "3.6 · Kelas 3–5", title: "Bunyi dan citraan", sub: "kata-kata yang bisa kamu dengar, lihat, dan rasakan",
    body: `
      <p class="lede">Penulis memilih kata karena bunyinya dan karena gambaran yang mereka tanamkan di benakmu.</p>
      <ul class="rules">
        <li><b>Onomatope</b>: kata yang bunyinya seperti benda yang disebutnya: ${M.SOUNDS.map(s => `<i>${s}</i>`).join(', ')}.</li>
        <li><b>Aliterasi</b>: kata-kata yang berdekatan dan diawali bunyi yang sama: “${M.ALLIT}”</li>
        <li><b>Citraan</b>: kata-kata yang menyentuh pancaindra.</li>
      </ul>
      ${rows(['sense', 'words'], M.IMAGERY)}
      <p>Tanyakan apa yang ditambahkan oleh setiap pilihan. “Thunder grumbled” adalah bunyi sekaligus suasana: badai yang terdengar kesal.</p>`,
    cam: cam('sound', 13, { az: -6, el: 4, dx: 3.4 }), lit: 'snWord', look: {}, scene: 'sound',
    fig: "Sebuah kata bunyi yang menjalar keluar",
  },
];

export const PLATES = {
  stPoem: { text: "Setiap batang adalah satu baris puisi, sepanjang baris itu. Celah memisahkan bait-bait.", facts: () => [['lines', String(M.LINES)], ['stanzas', String(M.STANZAS)]] },
  stRhymes: { text: "Setiap tautan menyambung dua baris yang bersajak.", facts: () => M.RHYMES.map(r => [`baris ${r[0] + 1} dan ${r[1] + 1}`, r[2]]) },
  smComp: { text: `${S.comp}: apa yang dibandingkan dengan bayangan.`, facts: () => [['comparison', S.comp]] },
  smMain: { text: `${S.main}: apa yang dibicarakan simile itu.`, facts: () => [["subjek utama", S.main]] },
  smTraits: { text: "Sifat yang cocok berpindah; yang lain tertinggal.", facts: () => S.traits.map(([t, f]) => [t, f ? "berpindah" : 'stays']) },
  psCar: { text: "Mobil: bukan manusia.", facts: () => [['thing', M.PERS.thing]] },
  psHuman: { text: "Tindakan manusia yang diberikan penulis kepadanya.", facts: () => M.PERS.human.map((w, i) => [`action ${i + 1}`, w]) },
  idSaying: { text: "Ungkapan itu, kata demi kata.", facts: () => [['saying', M.IDIOMS[0].say]] },
  idLiteral: { text: "Apa yang dikatakan kata-katanya secara harfiah.", facts: () => [['literal', M.IDIOMS[0].literal]] },
  idMeaning: { text: "Apa arti ungkapan itu.", facts: () => [['meaning', M.IDIOMS[0].means]] },
  drScript: { text: "Naskah, baris demi baris. Garis merah adalah baris yang sedang dibaca.", facts: s => [['now', M.SCRIPT[M.line5(s.c)][0]]] },
  drStage: { text: "Tempat para aktor memerankan naskah.", facts: () => [['setting', "taman bermain bersalju"]] },
  snWord: { text: "Kata yang bunyinya seperti benda yang disebutnya.", facts: s => [['word', M.word6(s.c)]] },
  snRipples: { text: "Bunyi, yang menyebar.", facts: () => [['kind', 'onomatopoeia']] },
};
