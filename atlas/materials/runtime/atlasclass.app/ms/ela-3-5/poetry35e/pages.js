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
    kicker: "Bab 3", title: "Puisi, drama dan bahasa kiasan", sub: "rangkap, simile, metafora dan skrip",
    body: `
      <p class="lede">Puisi dan drama dibina secara berbeza daripada cerita. Dan penulis dalam setiap bentuk menggunakan kata dengan cara yang mengejutkan untuk membantu anda membayangkan.</p>
      ${poem(M.SHADOW.slice(0, 4), M.SRC.replace('stanzas 1–2', 'stanza 1'))}
      <p>Rajah ini menunjukkan puisi ini sebagai satu halaman baris. Perhatikan pautan merah: pautan itu menyambung baris yang berima.</p>`,
    cam: cam('stanza', 10, { az: -8, el: 6, dx: -1.2, dy: 0.2 }), lit: 'stRhymes', look: {}, scene: 'stanza',
    fig: "Sebuah puisi, rimanya dihubungkan",
  },
  {
    kicker: "3.1 · Gred 3–4", title: "Bahagian-bahagian puisi", sub: "baris, rangkap, rima dan irama",
    body: `
      <p class="lede">Puisi ditulis dalam <b>baris</b>, bukan ayat yang memanjang hingga ke tepi halaman. Baris dikumpulkan dalam <b>rangkap</b>, seperti perenggan dalam sebuah cerita.</p>
      ${poem(M.SHADOW, M.SRC)}
      <ul class="rules">
        <li>Puisi ini mempunyai ${M.LINES} baris dalam ${M.STANZAS} rangkap (selebihnya puisi itu mempunyai dua lagi).</li>
        <li><b>Rima</b>: perkataan yang berakhir dengan bunyi yang sama. Di sini baris-barisnya berima berpasangan: ${M.RHYMES.map(r => `<i>${r[2]}</i>`).join(', ')}.</li>
        <li><b>Irama</b>: rentak yang anda dengar apabila membaca dengan kuat. Ketuk rentaknya: “I <b>have</b> a <b>lit</b>tle <b>sha</b>dow.” Rentak yang tetap dipanggil <b>meter</b>.</li>
      </ul>
      <p>Apabila anda menulis tentang sebuah puisi, sebut <b>rangkap</b> dan <b>baris</b>, bukan perenggan dan ayat: “In stanza 2, line 3, the shadow shoots up.”</p>`,
    cam: cam('stanza', 10, { az: 6, el: 4, dx: -1.2, dy: 0.2 }), lit: 'stPoem', look: {}, scene: 'stanza',
    fig: "Dua rangkap, empat rima",
  },
  {
    kicker: "3.2 · Gred 4–5", title: "Simile dan metafora", sub: "mengatakan sesuatu itu seperti yang lain",
    body: `
      <p class="lede"><b>Simile</b> membandingkan dua benda yang berbeza dengan menggunakan <b>like</b> atau <b>as</b>. <b>Metafora</b> membandingkannya tanpa perkataan itu: ia mengatakan satu benda <i>ialah</i> benda lain.</p>
      ${quote(S.line, "Stevenson, “My Shadow,” stanza 2, line 3")}
      <p>Bayang-bayang itu dibandingkan dengan ${S.comp}. Bukan setiap sifat bola sesuai dengan bayang-bayang. Hanya sifat yang munasabah yang dibawa bersama:</p>
      ${rows(["sifat bola", "sesuai dengan bayang-bayang?"], S.traits.map(([t, f]) => [t, f ? 'yes' : 'no']))}
      ${quote(M.METAPHOR.line, "sebuah metafora, ditulis untuk Atlas")}
      <p>Lorong itu sebenarnya bukan sungai. Lorong itu ${M.METAPHOR.carries}.</p>`,
    cam: cam('simile', 10.5, { az: 6, el: 6, dy: 0.2 }), lit: 'smTraits', look: {}, scene: 'simile',
    fig: "Apa yang dibawa bersama dalam simile",
  },
  {
    kicker: "3.3 · Gred 4–5", title: "Personifikasi dan hiperbola", sub: "memberi kehidupan kepada benda, dan melebih-lebihkan kebenaran",
    body: `
      <p class="lede"><b>Personifikasi</b> memberikan perbuatan atau perasaan manusia kepada sesuatu yang bukan manusia.</p>
      ${quote(M.PERS.line, "ditulis untuk Atlas")}
      <p>Kereta sebenarnya tidak boleh batuk, mengerang atau enggan. Perbuatan manusia itu membuatkan anda mendengar sebuah kereta lama yang bersusah payah dan membayangkannya bergelut mendaki bukit.</p>
      <p><b>Hiperbola</b> ialah pembesar-besaran yang sangat besar yang tidak dimaksudkan untuk dipercayai oleh sesiapa. “${M.HYPER.line}” bermaksud ${M.HYPER.means}.</p>
      <p>Kedua-duanya ialah jenis <b>bahasa kiasan</b>: kata-kata yang bermaksud lebih daripada, atau sesuatu yang lain daripada, apa yang dikatakannya secara harfiah.</p>`,
    cam: cam('pers', 9, { az: -8, el: 6, dx: 0.4, dy: 0 }), lit: 'psHuman', look: {}, scene: 'pers',
    fig: "Sebuah kereta yang bertindak seperti manusia",
  },
  {
    kicker: "3.4 · Gred 4–5", title: "Idiom, adaj dan peribahasa", sub: "ungkapan yang tidak bermaksud apa yang dikatakan",
    body: `
      <p class="lede"><b>Idiom</b> ialah ungkapan yang maksudnya berbeza daripada perkataannya. Adaj dan peribahasa ialah ungkapan lama yang memberi nasihat.</p>
      ${rows(['saying', 'kind', "perkataannya mengatakan", "bermakna"], M.IDIOMS.map(i => [i.say, i.kind, i.literal, i.means]))}
      <p>Dalam rajah, penunjuk berayun daripada gambar yang dibentuk oleh perkataan itu kepada maksud ungkapan tersebut. Apabila sesuatu frasa tidak masuk akal perkataan demi perkataan, tanyalah sama ada ia sebuah idiom.</p>`,
    cam: cam('idiom', 12.5, { az: 6, el: 4, dx: 0.6 }), lit: 'idMeaning', look: {}, scene: 'idiom',
    fig: "Dari perkataan kepada maksud",
  },
  {
    kicker: "3.5 · Gred 4", title: "Drama", sub: "cerita yang ditulis untuk dipentaskan",
    body: `
      <p class="lede"><b>Drama</b>, atau lakon, ialah cerita yang disampaikan oleh pelakon di atas pentas. Ia ditulis sebagai <b>skrip</b>.</p>
      ${quote(script, "“The Lost Mitten,” ditulis untuk Atlas")}
      <ul class="rules">
        <li><b>Senarai pelakon</b> menyenaraikan siapa yang ada dalam lakon itu.</li>
        <li><b>Latar</b> memberitahu di mana dan bila ia berlaku.</li>
        <li><b>Dialog</b> ialah apa yang dikatakan oleh watak. Setiap baris bermula dengan nama penutur.</li>
        <li><b>Arahan pentas</b>, dalam tanda kurung dan huruf condong, memberitahu pelakon cara bergerak dan bercakap. Ia tidak dibaca dengan kuat.</li>
      </ul>
      <p>Lakon dibahagikan kepada <b>babak</b> dan <b>adegan</b>, bukannya bab.</p>`,
    cam: cam('stage', 12.5, { az: 8, el: 8, dx: -1.6, dy: -0.4 }), lit: 'drScript', look: {}, scene: 'stage',
    fig: "Sebuah skrip dan pentasnya",
  },
  {
    kicker: "3.6 · Gred 3–5", title: "Bunyi dan imejan", sub: "perkataan yang boleh anda dengar, lihat dan rasa",
    body: `
      <p class="lede">Penulis memilih perkataan kerana bunyinya dan kerana gambaran yang diletakkan dalam fikiran anda.</p>
      <ul class="rules">
        <li><b>Onomatopeia</b>: perkataan yang berbunyi seperti benda yang dinamakannya: ${M.SOUNDS.map(s => `<i>${s}</i>`).join(', ')}.</li>
        <li><b>Aliterasi</b>: perkataan yang berdekatan yang bermula dengan bunyi yang sama: “${M.ALLIT}”</li>
        <li><b>Imejan</b>: perkataan yang menarik deria.</li>
      </ul>
      ${rows(['sense', 'words'], M.IMAGERY)}
      <p>Tanyalah apa yang ditambah oleh setiap pilihan. “Thunder grumbled” ialah bunyi dan suasana sekali gus: ribut yang kedengaran marah.</p>`,
    cam: cam('sound', 13, { az: -6, el: 4, dx: 3.4 }), lit: 'snWord', look: {}, scene: 'sound',
    fig: "Satu perkataan bunyi yang bergelombang keluar",
  },
];

export const PLATES = {
  stPoem: { text: "Setiap palang ialah satu baris puisi, sepanjang baris itu. Satu jurang memisahkan rangkap.", facts: () => [['lines', String(M.LINES)], ['stanzas', String(M.STANZAS)]] },
  stRhymes: { text: "Setiap pautan menyambung dua baris yang berima.", facts: () => M.RHYMES.map(r => [`baris ${r[0] + 1} dan ${r[1] + 1}`, r[2]]) },
  smComp: { text: `${S.comp}: benda yang dibandingkan dengan bayang-bayang.`, facts: () => [['comparison', S.comp]] },
  smMain: { text: `${S.main}: perkara yang diperkatakan oleh simile itu.`, facts: () => [["subjek utama", S.main]] },
  smTraits: { text: "Sifat yang sesuai dibawa bersama; yang lain ditinggalkan.", facts: () => S.traits.map(([t, f]) => [t, f ? "dibawa bersama" : 'stays']) },
  psCar: { text: "Kereta itu: bukan manusia.", facts: () => [['thing', M.PERS.thing]] },
  psHuman: { text: "Perbuatan manusia yang diberikan oleh penulis kepadanya.", facts: () => M.PERS.human.map((w, i) => [`action ${i + 1}`, w]) },
  idSaying: { text: "Ungkapan itu, perkataan demi perkataan.", facts: () => [['saying', M.IDIOMS[0].say]] },
  idLiteral: { text: "Apa yang dikatakan oleh perkataan itu secara harfiah.", facts: () => [['literal', M.IDIOMS[0].literal]] },
  idMeaning: { text: "Apa yang dimaksudkan oleh ungkapan itu.", facts: () => [['meaning', M.IDIOMS[0].means]] },
  drScript: { text: "Skrip itu, baris demi baris. Baris merah ialah baris yang sedang dibaca.", facts: s => [['now', M.SCRIPT[M.line5(s.c)][0]]] },
  drStage: { text: "Tempat pelakon mementaskan skrip itu.", facts: () => [['setting', "sebuah taman permainan yang bersalji"]] },
  snWord: { text: "Perkataan yang berbunyi seperti benda yang dinamakannya.", facts: s => [['word', M.word6(s.c)]] },
  snRipples: { text: "Bunyi itu, merebak keluar.", facts: () => [['kind', 'onomatopoeia']] },
};
