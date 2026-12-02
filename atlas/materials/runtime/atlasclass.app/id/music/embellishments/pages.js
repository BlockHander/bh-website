// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Notes, chords and figures come from model.js (and ../theory.js); every score is drawn by ../score.js and plays.
import * as M from './model.js';
import { ST, cellAt } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sh = n => T.show(n, false);
const rnHtml = r => r.replace(/o/, '°').replace(/(\d)(\d)$/, '<sup>$1</sup><sub>$2</sub>').replace(/(\d)$/, '<sup>$1</sup>');
// a grand-staff score from an upper voice, a bass and [onset, numeral] pairs (numerals under the columns they start on)
function grand({ up, lo, rn = [] }, label, o = {}) {
  const on = new Set([...M.voice(up), ...M.voice(lo)].map(e => e.t)), cols = [...on].sort((a, b) => a - b);
  const under = cols.map(t => rn.find(([t0]) => Math.abs(t0 - t) < 1e-6)?.[1] ?? '');
  return score({ staves: [{ clef: 'treble', voices: [{ notes: up }] }, { clef: 'bass', voices: [{ notes: lo }] }], time: o.time ?? '4/4', key: o.key, under: o.under ?? under, play: true, bpm: o.bpm ?? 66, label });
}
const ex = k => grand(M.G[k], `${M.G[k].title} dalam C mayor: ${M.G[k].ncts.map(n => `${T.show(n.n)} ${n.name}`).join(', ') || "C yang ditahan di bawah I, IV, V, I"}`);
const n0 = k => M.G[k].ncts[0];
// one voice of the harmonic sequence, a bar to each pair
const hv = v => M.HSEQ.map((c, i) => c[v] + 'h' + (i % 2 && i < M.HSEQ.length - 1 ? ' |' : '')).join(' ');
const how = n => `${M.moveWord(n.in)} masuk, ${M.moveWord(n.out)} keluar`;
const cam = (k, dist = 20) => { const [x, y] = cellAt(M.G[k].at); return { target: [x, y + 0.2, 0], az: -3, el: 8, dist }; };
const pair = (a, b, dist = 30) => { const [x1, y1] = cellAt(M.G[a].at), [x2, y2] = cellAt(M.G[b].at); return { target: [(x1 + x2) / 2, (y1 + y2) / 2 + 1.4, 0], az: -3, el: 8, dist }; };
const SUS2 = k => { const S = M.SUS_TYPES.find(x => x.fig === k), [u, l] = [S.up, S.lo];
  const tokU = S.held === 'up' ? `${u[0]}h_ ${u[1]}q! ${u[2]}q` : `${u[0]}h ${u[1]}h`, tokL = S.held === 'up' ? `${l[0]}h ${l[1]}h` : `${l[0]}h_ ${l[1]}q! ${l[2]}q`;
  return grand({ up: tokU, lo: tokL, rn: [[0, S.rn[0]], [2, S.rn[1]]] }, `Suspensi ${S.fig}: angka bas ${S.figs.join(', ')}`, { under: S.held === 'up' ? [S.rn[0], `${S.rn[1]}  ${S.figs[1]}`, `${S.figs[2]}`] : [S.rn[0], `${S.figs[1]}`, `${S.rn[2]}  ${S.figs[2]}`] }); };

export const PAGES = [
  {
    kicker: "Bab 6", title: "Hiasan melodi dan motif", sub: "nada nonakor, suspensi, motif, dan sekuens",
    body: `
      <p class="lede">Melodi yang hanya menyanyikan nada akor akan terdengar seperti lagu himne yang sudut-sudutnya dihaluskan. Komponis menghiasi nada akor dengan nada yang bukan bagian akor: <b>nada hias</b>.</p>
      <p>Ini melodi polos, satu nada akor tiap ketukan di atas I–IV–V–I:</p>
      ${grand({ up: M.OPEN_PLAIN, lo: M.OPEN.lo, rn: M.OPEN.rn }, "Melodi polos dari nada akor di atas I, IV, V, I dalam C mayor")}
      <p>Dan melodi yang sama setelah dihias, seperti yang dimainkan figur. Nada merah tidak ada dalam akor yang dibunyikannya:</p>
      ${grand(M.OPEN, `Melodi yang dihias: ${M.OPEN.ncts.map(n => `${T.show(n.n)} ${n.name}`).join(', ')}`, { bpm: 60 })}
      <p>${sh(M.OPEN.ncts[0].n)} tiba lebih awal, sebelum akornya (<b>antisipasi</b>); ${sh(M.OPEN.ncts[1].n)} mengisi celah di antara dua nada akor (<b>nada lewat</b>); ${sh(M.OPEN.ncts[2].n)} ditahan sampai tonika terakhir dan bertabrakan dengannya sebelum mereda (<b>suspensi ${M.OPEN.ncts[2].fig}</b>).</p>
      <p>Bab ini menamai setiap nada hias yang umum menurut cara nada itu didekati dan ditinggalkan, lalu beralih ke pola pembentuk melodi: <b>motif</b> dan transformasinya, serta <b>sekuens melodis</b> dan <b>harmonis</b>.</p>`,
    cam: { target: [ST.open + 0.4, 1.9, 0], az: -4, el: 8, dist: 44 }, lit: 'open', look: { rhythm: 0 }, scene: 'open',
    fig: "Satu melodi, tiga hiasan",
  },
  {
    kicker: '6.1', title: "Nada lewat", sub: "nada nonakor; satu langkah di antara dua nada akor",
    body: `
      <p class="lede"><b>Nada nonakor</b> (atau nada nonharmonis) adalah not di luar akor yang berbunyi bersamanya. Kebanyakan digolongkan menurut cara <b>didekati</b> (dari not sebelumnya) dan <b>diselesaikan</b> (ke not sesudahnya), serta menurut letaknya dalam ketukan.</p>
      <p><b>Nada lewat</b> (P) mengisi ruang di antara dua nada akor berbeda yang berjarak terts: didekati dengan langkah dan ditinggalkan dengan langkah <b>ke arah yang sama</b>. Ia bisa lewat naik atau turun.</p>
      ${ex('pt')}
      <p>${sh(n0('pt').n)} di atas jatuh pada paruh kedua ketukan, di antara ketukan: ia <b>tanpa aksen</b>, jenis yang umum. Pindahkan ke ketukan, tempat akor ${n0('apt').chord} dimulai, dan ia menjadi <b>nada lewat beraksen</b>: disonansi berbunyi bersama akor baru dan beresolusi ke dalamnya setengah ketukan kemudian.</p>
      ${ex('apt')}
      <p>Beberapa istilah terkait: <b>hiasan</b> atau <b>ornamen</b> memperindah sebuah not (<b>trill</b> menggantikan sebuah not dengan not di atasnya secara cepat); <b>persiapan</b> adalah not sebelum nada nonakor dan <b>resolusi</b> adalah nada akor tempatnya bergerak.</p>
      <p>Untuk menemukan nada nonakor dalam partitur, namai akornya lebih dulu, lalu periksa setiap not melodi terhadapnya. Not di luar akor adalah nada nonakor; namai dari not di kedua sisinya.</p>`,
    cam: pair('pt', 'apt', 50), lit: 'pt', look: {}, scene: 'nct',
    fig: "Nada lewat, tanpa aksen dan beraksen",
  },
  {
    kicker: '6.1', title: "Nada tetangga", sub: "melangkah pergi dan melangkah kembali",
    body: `
      <p class="lede"><b>Nada tetangga</b> (N) meninggalkan nada akor dengan langkah dan langsung kembali ke sana: didekati dengan langkah, ditinggalkan dengan langkah <b>ke arah berlawanan</b>, sehingga dimulai dan diakhiri pada nada yang sama.</p>
      <ul>
        <li><b>Tetangga atas</b> (UN): satu langkah di atas nada akor. Di sini ${sh(n0('nt').n)} menghias ${sh(M.voice(M.G.nt.up)[0].notes[0])}.</li>
        <li><b>Tetangga bawah</b> (LN): satu langkah di bawah. Di sini ${sh(M.G.nt.ncts[1].n)}.</li>
      </ul>
      ${ex('nt')}
      <p>Keduanya tanpa aksen di atas (pada paruh kedua ketukan), yang lazim. <b>Tetangga beraksen</b> berbunyi pada ketukan dan beresolusi sesudahnya.</p>
      <p>Dalam minor, tetangga bawah ke tonika biasanya nada pemimpin yang dinaikkan (dalam A minor, G♯ bukan G), setengah nada di bawah.</p>
      ${score({ clef: 'treble', key: 'G', time: '3/4', notes: "G4q A4e! G4e F#4e! G4e | B4q C5e! B4e A4q | G4h.", play: true, bpm: 80, label: "G mayor: tetangga atas dan bawah di sekitar G4, tetangga atas di sekitar B4" })}
      <p>Nada lewat dan nada tetangga adalah dua yang paling sering kamu temui, dan satu-satunya dua yang diminta ujian untuk kamu tulis dalam garis bas buatanmu sendiri.</p>`,
    cam: cam('nt', 30), lit: 'nt', look: {}, scene: 'nct',
    fig: "Tetangga atas dan bawah",
  },
  {
    kicker: '6.2', title: "Menulis nada lewat dan nada tetangga", sub: "menghidupkan garis bas koral dengan not delapan",
    body: `
      <p class="lede">Saat kamu menggubah garis bas bergaya koral abad ke-18, kerangkanya adalah not seperempat, satu akor tiap ketukan. Beberapa not delapan, yang dipakai sebagai <b>nada lewat atau tetangga tanpa aksen</b>, menjaganya tetap bergerak.</p>
      <p>Not ini terdengar paling baik di tiga tempat:</p>
      <ul>
        <li>Terhadap <b>sopran yang ditahan</b>: dua not delapan bas di bawah satu not seperempat sopran, sehingga satu suara bergerak sementara yang lain menahan.</li>
        <li>Dalam <b>terts atau sekta paralel</b> (desim) dengan sopran, kedua suara melewati nada bersama-sama.</li>
        <li>Dalam <b>pertukaran suara</b>: sopran dan bas menukar dua nada akor (I<sup>6</sup> ke I), masing-masing mengisi terts dengan nada lewat.</li>
      </ul>
      ${grand(M.BASSLINE, "Garis bas dengan nada lewat: di bawah E yang ditahan, lalu dalam pertukaran suara dengan sopran", { bpm: 72 })}
      <p>Pada figur, bas birama 1 naik ${M.voice(M.BASSLINE.lo).slice(0, 5).map(e => sh(e.notes[0])).join('–')} di bawah sopran ${sh(M.voice(M.BASSLINE.up)[0].notes[0])} yang ditahan; pada birama 2 bas turun ${M.voice(M.BASSLINE.lo).slice(5, 8).map(e => sh(e.notes[0])).join('–')} sementara sopran naik ${M.voice(M.BASSLINE.up).slice(2, 5).map(e => sh(e.notes[0])).join('–')}: pertukaran suara.</p>
      <p>Desim paralel: nada lewat bergerak bersama, berjarak satu desim.</p>
      ${grand({ up: "C5e B4e! A4q G4q G4q", lo: "A2e G2e! F2q E2q G2q", rn: [[0, 'vi'], [1, 'IV'], [2, 'I6'], [3, 'V']] }, "Nada lewat dalam desim paralel pada sopran dan bas", { bpm: 72 })}
      <p>Jaga agar tanpa aksen (di luar ketukan) dan periksa not delapan terhadap kuint dan oktaf paralel dengan sopran, dengan menghitung not pada ketukan dan nada lewatnya.</p>`,
    cam: { target: [ST.bass, 0.8, 0], az: -3, el: 8, dist: 42 }, lit: 'bassline', look: {}, scene: 'bass',
    fig: "Garis bas yang melewati nada",
  },
  {
    kicker: '6.3', title: "Apoggiatura dan nada pelarian", sub: "satu lompatan dan satu langkah, dalam urutan berlawanan",
    body: `
      <p class="lede">Dua nada nonakor menggabungkan lompatan dan langkah. Mana yang lebih dulu membedakan keduanya.</p>
      <p><b>Apoggiatura</b> (APP) didekati dengan <b>lompatan</b> dan diselesaikan dengan <b>langkah</b>, biasanya ke arah berlawanan. Biasanya beraksen: jatuh pada ketukan, melawan akor, dan bersandar pada resolusinya.</p>
      ${ex('app')}
      <p>Di sini ${sh(n0('app').n)} melompat masuk di atas akor ${n0('app').chord} dan melangkah turun ke ${sh(M.voice(M.G.app.up)[2].notes[0])}.</p>
      <p><b>Nada pelarian</b> (ET, atau échappée) kebalikannya: didekati dengan <b>langkah</b> dan ditinggalkan dengan <b>lompatan</b>, biasanya ke arah berlawanan. Biasanya tanpa aksen, sedikit sentakan menjauh dari garis melodi.</p>
      ${ex('et')}
      <p>Di sini ${sh(n0('et').n)} melangkah naik dari ${sh(M.voice(M.G.et.up)[0].notes[0])} dan melompat turun ke ${sh(M.voice(M.G.et.up)[2].notes[0])}, cara umum menghias ${deg(2)}–${deg(1)} pada kadens.</p>
      <p>Dengarkan lompatannya: masuk ke disonansi (apoggiatura) atau keluar darinya (nada pelarian).</p>`,
    cam: pair('app', 'et', 50), lit: 'app', look: {}, scene: 'nct',
    fig: "Lompat masuk atau lompat keluar",
  },
  {
    kicker: '6.3', title: "Antisipasi dan pedal", sub: "tiba lebih awal; bertahan di tempat",
    body: `
      <p class="lede"><b>Antisipasi</b> (ANT) membunyikan not akor berikutnya lebih awal, sesaat sebelum akor itu tiba. Ia didekati dengan langkah (biasanya) dan ditinggalkan dengan <b>mengulang nada yang sama</b> ketika akor menyusul.</p>
      ${ex('ant')}
      <p>${sh(n0('ant').n)} berbunyi di atas ${n0('ant').chord} (tempatnya disonan), lalu diulang saat akor tonika tiba. Antisipasi tanpa aksen dan sangat umum pada kadens, sering pada tonika.</p>
      <p><b>Pedal</b> (PED) adalah not yang ditahan (atau diulang) selagi harmoni di atasnya berubah, sebagian di antaranya tidak memuat not itu. Ia konsonan di awal dan akhirnya, dan disonan di antaranya. Pedal paling sering ada di bas, pada tonika atau dominan.</p>
      ${ex('ped')}
      <p>${sh(M.PEDAL.n)} yang ditahan menjadi bagian dari I dan IV (F A C di atas C), tetapi bertabrakan dengan ${M.PEDAL.against.join(' and ')}. Pedal di suara atas disebut <b>pedal terbalik</b>.</p>`,
    cam: pair('ant', 'ped', 50), lit: 'ant', look: {}, scene: 'nct',
    fig: "Lebih awal, dan ditahan",
  },
  {
    kicker: '6.3', title: "Menggolongkan nada nonakor", sub: "pendekatan, resolusi, aksen",
    body: `
      <p class="lede">Setiap nada nonakor dalam bab ini bisa dinamai dari tiga pertanyaan: bagaimana ia didekati, bagaimana ia ditinggalkan, dan apakah jatuh pada ketukan?</p>
      ${tbl(["nada nonakor", "didekati dengan", "ditinggalkan dengan", 'usually'], [
        ["nada lewat (P)", 'step', "langkah, arah sama", "tanpa aksen (beraksen mungkin)"],
        ["nada tetangga (UN, LN)", 'step', "langkah, kembali ke not yang sama", 'unaccented'],
        ["apoggiatura (APP)", 'leap', "langkah, biasanya berlawanan", 'accented'],
        ["nada pelarian (ET)", 'step', "lompatan, biasanya berlawanan", 'unaccented'],
        ["antisipasi (ANT)", "langkah (atau lompatan)", "nada yang sama", 'unaccented'],
        ["suspensi (SUS)", "not yang sama (ditahan)", "langkah turun", 'accented'],
        ["retardasi (RET)", "not yang sama (ditahan)", "langkah naik", 'accented'],
        ["pedal (PED)", "not yang sama (ditahan)", "nada yang sama", "ditahan melewati beberapa akor"],
      ])}
      <p>Figur menata semuanya berdampingan; pada masing-masing, busur biru adalah pendekatan dan resolusi. Dalam C mayor di atas akor-akor ini:</p>
      ${tbl(['example', 'note', 'against', 'in', 'out', 'beat'], M.GALLERY.filter(g => !g.pedal).flatMap(g => M.G[g.key].ncts.map(n => [n.name, sh(n.n), n.chord, M.moveWord(n.in), M.moveWord(n.out), n.accented ? 'on' : 'off'])))}
      <p>Dalam ujian, periksa akornya lebih dulu: not dalam akor bukan nada nonakor, bagaimanapun geraknya. Lalu baca gerak di kedua sisinya, lalu ketukannya.</p>`,
    cam: { target: [ST.nct, 0.6, 0], az: -2, el: 6, dist: 88 }, lit: 'et', look: {}, scene: 'nct',
    fig: "Sembilan hiasan",
  },
  {
    kicker: '6.4', title: "Suspensi", sub: "persiapan, suspensi, resolusi; 4–3, 7–6, 9–8, 2–3",
    body: `
      <p class="lede"><b>Suspensi</b> menahan not dari satu akor ke akor berikutnya, tempatnya disonan, lalu meresolusikannya turun satu langkah. Disonansi muncul dari suara lain yang bergerak sementara suara ini tetap.</p>
      <ol>
        <li><b>Persiapan</b>: not berbunyi sebagai konsonansi (nada akor) pada akor pertama.</li>
        <li><b>Suspensi</b>: ia diikat atau ditahan saat akor berganti; kini ia disonansi, pada ketukan kuat.</li>
        <li><b>Resolusi</b>: ia turun satu langkah ke nada akor dari akor baru.</li>
      </ol>
      <p>Suspensi dinamai dengan dua angka interval di atas bas: disonansinya, lalu resolusinya. Empat yang umum:</p>
      ${tbl(['suspension', "angka bas (persiapan, suspensi, resolusi)", "suara yang disuspensikan"], M.SUS_TYPES.map(S => [S.fig, S.figs.join(', '), S.held === 'up' ? "suara atas" : "bas"]))}
      ${SUS2('4–3')} ${SUS2('7–6')}
      ${SUS2('9–8')} ${SUS2('2–3')}
      <p>Pada <b>2–3</b>, bas adalah suara yang disuspensikan: ia menahan sementara suara atas bergerak membentuk sekunda, lalu bas turun satu langkah membentuk terts. 9–8 dihitung sebagai nona (bukan sekunda) dan beresolusi ke oktaf di atas bas; figur memutar keempatnya secara bergantian.</p>`,
    cam: { target: [ST.sus, 2.4, 0], az: -3, el: 8, dist: 38 }, lit: 'suspension', look: {}, scene: 'sus',
    fig: "Ditahan, bertabrakan, beresolusi",
  },
  {
    kicker: '6.4', title: "Menulis suspensi", sub: "bas berangka, empat suara, artikulasi ulang, dan rantai",
    body: `
      <p class="lede">Dalam bas berangka atau progresi angka Romawi, angka Arab dapat meminta suspensi: <b>4–3</b> di bawah not bas berarti kuart di atasnya bergerak ke terts, suspensi 4–3.</p>
      ${score({ clef: 'bass', time: '4/4', notes: "C3h G2q G2q | C3w", under: ['', '4', '3', ''], play: true, bpm: 66, label: "Bas berangka: di bawah G, 4 lalu 3" })}
      <p>Direalisasikan dalam empat suara, sopran mempersiapkan C di atas I, menahannya saat bas bergerak ke G, dan beresolusi ke B di atas V:</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.SUS_SATB.S, stem: 'up' }, { notes: M.SUS_SATB.A, stem: 'down' }] }, { clef: 'bass', voices: [{ notes: M.SUS_SATB.T, stem: 'up' }, { notes: M.SUS_SATB.B, stem: 'down' }] }],
        time: '4/4', under: ['I', "V  4", '3', 'I'], play: true, bpm: 66, label: "Empat suara: I, V dengan suspensi 4–3 pada sopran, I" })}
      <p>Saat kamu menulisnya:</p>
      <ul>
        <li>Persiapkan sebagai konsonansi, minimal sepanjang suspensinya, pada ketukan yang lebih lemah.</li>
        <li>Letakkan suspensi pada ketukan yang lebih kuat; resolusikan <b>turun satu langkah</b>.</li>
        <li>Jangan gandakan not resolusi di suara lain (kecuali bas pada 9–8), agar tidak terdengar sebelum suspensi beresolusi.</li>
      </ul>
      <p><b>Suspensi yang diartikulasi ulang</b> memukul kembali not yang ditahan alih-alih mengikatnya. Ini tetap suspensi: persiapan yang sama, nada yang sama, resolusi yang sama.</p>
      ${grand({ up: M.CHAIN_REART, lo: M.CHAIN.lo, rn: M.CHAIN.rn }, "Rantai suspensi 7–6 yang diartikulasi ulang", { bpm: 72 })}
      <p>Dalam <b>rantai suspensi</b>, setiap resolusi menjadi persiapan berikutnya. Figur memainkan tiga suspensi 7–6 berturut-turut di atas bas yang turun bertahap: ${M.CHAIN.ncts.map(n => `${sh(n.n)} (${n.fig})`).join(', ')}.</p>`,
    cam: { target: [ST.chain, 0.8, 0], az: -3, el: 8, dist: 42 }, lit: 'chain', look: {}, scene: 'chain',
    fig: "Rantai suspensi 7–6",
  },
  {
    kicker: '6.4', title: "Retardasi", sub: "suspensi yang beresolusi naik",
    body: `
      <p class="lede"><b>Retardasi</b> (RET), disebut juga <b>suspensi beresolusi naik</b>, dipersiapkan dan ditahan seperti suspensi tetapi beresolusi <b>naik</b> satu langkah.</p>
      ${ex('ret')}
      <p>Di sini nada pemimpin ${sh(n0('ret').n)} ditahan dari V ke I, berjarak interval ${n0('ret').fig.split('–')[0]} di atas bas yang baru, dan baru kemudian naik ke ${sh(M.voice(M.G.ret.up)[2].notes[0])}: retardasi ${n0('ret').fig}. Pada figur, ia berada di bawah suspensi 4–3: tiga langkah yang sama, yang terakhir menuju arah sebaliknya.</p>
      <p>Retardasi yang paling umum persis seperti ini, nada pemimpin yang tertunda dalam perjalanannya ke tonika (7–8), atau terts akor yang tertunda dari bawah (2–3 pada suara atas).</p>
      ${listen(M.playOf(M.G.sus.up, M.G.sus.lo), { bpm: 66, text: "Suspensi (beresolusi turun)" })} ${listen(M.playOf(M.G.ret.up, M.G.ret.lo), { bpm: 66, text: "Retardasi (beresolusi naik)" })}
      <p>Pada ujian AP kamu menulis suspensi, tetapi hanya mengidentifikasi retardasi.</p>`,
    cam: pair('sus', 'ret', 48), lit: 'ret', look: {}, scene: 'nct',
    fig: "Beresolusi turun, beresolusi naik",
  },
  {
    kicker: '6.5', title: "Motif", sub: "pengulangan, transposisi, inversi, retrograd",
    body: `
      <p class="lede"><b>Motif</b> adalah gagasan melodis atau ritmis pendek yang berulang dan dikembangkan sepanjang sebuah karya. Frasa dibangun dari motif; komponis memvariasikannya dengan prosedur yang disebut <b>transformasi</b> <b>motivik</b> (atau tematik).</p>
      <p>Motif pada figur, dua langkah naik dan satu lompatan turun:</p>
      ${score({ clef: 'treble', time: '2/4', notes: M.MOTIVE, play: true, bpm: 80, label: "Motifnya: C D E, turun ke G" })}
      <p>Sebagian prosedur hanya mengubah tinggi nada; sebagian mengubah tinggi nada dan ritme sekaligus:</p>
      ${tbl(['procedure', "apa yang berubah", "motif menjadi"], M.PITCH_SET.map(k => [M.X[k].name, M.X[k].what, M.X[k].ns.map(x => sh(x.n)).join(' ')]))}
      ${score({ clef: 'treble', time: '2/4', notes: M.PITCH_SET.map(k => M.X[k].tokens).join(' | '), under: M.PITCH_SET.flatMap(k => M.X[k].ns.map((_, i) => i ? '' : M.X[k].name.toLowerCase())), play: true, bpm: 80, label: "Pengulangan, transposisi, inversi, dan retrograd dari motif" })}
      <p><b>Pengulangan</b> bersifat harfiah. <b>Transposisi</b> menggeser setiap not dengan interval yang sama (di sini dalam tonalitas; bila diulang langsung, ia membentuk sekuens, 6.6). <b>Inversi melodis</b> membalik setiap interval: naik satu langkah menjadi turun satu langkah. <b>Retrograd</b> memainkan motif ke belakang, tinggi nada dan ritmenya sekaligus.</p>`,
    cam: { target: [ST.motive - 1, 0.3, 0], az: -3, el: 6, dist: 36 }, lit: 'transformed', look: { rhythm: 0 }, scene: 'motive',
    fig: "Motif yang ditransformasi",
  },
  {
    kicker: '6.5', title: "Transformasi ritme", sub: "augmentasi, diminusi, fragmentasi, perluasan",
    body: `
      <p class="lede">Dua prosedur hanya mengubah ritme. <b>Augmentasi</b> memperpanjang setiap durasi, biasanya menggandakannya; <b>diminusi</b> memperpendek setiap durasi, biasanya membaginya dua. Tinggi nadanya tetap.</p>
      ${score({ clef: 'treble', time: '2/4', notes: `${M.X.augmentation.tokens} | ${M.X.diminution.tokens} rq`, play: true, bpm: 80, label: "Motif dalam augmentasi, lalu dalam diminusi" })}
      <p>Dua lagi mengubah panjangnya. <b>Fragmentasi</b> mengambil sebagian motif (sebuah fragmen) dan mengembangkannya saja, sering dengan mengulanginya; <b>perluasan</b> memperpanjang motif dengan menambah not, sering di bagian akhir.</p>
      ${tbl(['procedure', "apa yang berubah", "motif menjadi"], M.RHYTHM_SET.map(k => [M.X[k].name, M.X[k].what, M.voice(M.X[k].tokens).map(e => `${sh(e.notes[0])}<sub>${e.d}</sub>`).join(' ')]))}
      ${score({ clef: 'treble', time: '2/4', notes: `${M.X.fragmentation.tokens} | ${M.X.extension.tokens}`, play: true, bpm: 80, label: "Fragmentasi, lalu perluasan motif" })}
      <p>Durasi di atas: <sub>s</sub> not enam belas, <sub>e</sub> not delapan, <sub>q</sub> not seperempat, <sub>h</sub> not setengah. Dalam ujian kamu mendengar atau melihat sebuah motif dan sebuah bagian yang muncul kemudian, lalu menamai prosedurnya. Periksa tinggi nada lebih dulu (sama, dipindah, dibalik, ke belakang), lalu ritme (lebih panjang, lebih pendek), lalu panjangnya (dipotong, diperpanjang).</p>`,
    cam: { target: [ST.motive - 1, 0.3, 0], az: -3, el: 6, dist: 36 }, lit: 'transformed', look: { rhythm: 1 }, scene: 'motive',
    fig: "Lebih panjang, lebih pendek, dipotong, diperluas",
  },
  {
    kicker: '6.6', title: "Sekuens melodis", sub: "segmen yang diulang pada tingkat nada lain",
    body: `
      <p class="lede"><b>Sekuens melodis</b> adalah segmen melodis yang segera diikuti oleh satu transposisi atau lebih darinya. Interval transposisi biasanya tetap sama: sekuens turun satu langkah terus turun satu langkah.</p>
      ${score({ clef: 'treble', time: '3/4', notes: M.SEQ_ALL, under: [...M.SEQ.flatMap((_, k) => M.voice(M.SEQ_SEG).map((e, i) => i ? '' : `${k + 1}`)), '', '', ''], play: true, bpm: 96, label: "Segmen G F E C, lalu yang sama satu langkah lebih rendah dua kali, lalu kadens" })}
      <p>Di sini segmen ${M.voice(M.SEQ[0]).map(e => sh(e.notes[0])).join(' ')} diikuti oleh ${M.SEQ.slice(1).map(s => M.voice(s).map(e => sh(e.notes[0])).join(' ')).join(', then ')}: setiap pernyataan satu langkah lebih rendah.</p>
      <ul>
        <li>Biasanya sekuens memiliki dua atau tiga pernyataan, jarang lebih: setelah itu mulai terdengar mekanis.</li>
        <li>Di dalam tonalitas, interval menyesuaikan dengan tangga nada (sekuens <b>diatonis</b> atau tonal: terts mayor bisa menjadi minor). Bila setiap interval dipertahankan persis, beserta tanda kromatisnya, itu sekuens <b>real</b>.</li>
        <li>Sekuens bukan pengulangan: segmen harus pindah ke tingkat nada baru.</li>
      </ul>
      <p>Sekuens melodis sering ditunggangi sekuens harmonis, di halaman berikutnya.</p>`,
    cam: { target: [ST.mseq, 1.6, 0], az: -3, el: 6, dist: 54 }, lit: 'mseq', look: {}, scene: 'mseq',
    fig: "Satu langkah lebih rendah, dua kali",
  },
  {
    kicker: '6.7', title: "Sekuens harmonis", sub: "pola akor yang diulang pada tingkat nada lain; kuint menurun",
    body: `
      <p class="lede"><b>Sekuens harmonis</b> adalah segmen akor yang segera diikuti oleh satu transposisi atau lebih darinya, lagi-lagi biasanya dengan interval yang tetap.</p>
      <p>Yang paling umum adalah <b>sekuens kuint menurun</b> (progresi lingkaran): setiap prima turun satu kuint (atau naik satu kuart) ke prima berikutnya. Dalam C mayor pasangan I–IV digeser turun satu langkah, tiga kali:</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: hv(0), stem: 'up' }, { notes: hv(1), stem: 'down' }] }, { clef: 'bass', voices: [{ notes: hv(2), stem: 'up' }, { notes: hv(3), stem: 'down' }] }],
        time: '2/2', under: M.HSEQ_RN, play: true, bpm: 88, label: `Sekuens kuint menurun: ${M.HSEQ_RN.join(' ')}` })}
      <p>Prima: ${M.HSEQ.map(c => sh(M.rootOf(c))).join(' → ')}. Pola dua akor pertama, lengkap dengan suara-suaranya, berulang satu langkah lebih rendah setiap kali.</p>
      <p>Di dalam sekuens, pola mengesampingkan beberapa kebiasaan umum: di sini vii° berada dalam posisi dasar, dan penyuaraan ketatnya menggandakan primanya, nada pemimpin. Keduanya diterima karena logika sekuens membawa telinga.</p>
      <p>Sekuens harmonis lain menggeser pola naik satu langkah (mis. dengan bergantian antara posisi dasar dan pembalikan pertama, 5–6 menaik) atau turun satu terts. Dengarkan pola akor pendek yang terus dimulai ulang satu langkah lebih tinggi atau lebih rendah; sopran sering membentuk sekuens melodis pada saat yang sama.</p>`,
    cam: { target: [ST.hseq + 0.6, 1.2, 0], az: -3, el: 6, dist: 56 }, lit: 'hseq', look: {}, scene: 'hseq',
    fig: "Kuint menurun",
  },
];

const nfacts = k => () => { const n = n0(k); return [['note', T.show(n.n)], ['against', `${n.chord} (${M.chordTones(n.chord).map(sh).join(' ')})`], ['approached', M.moveWord(n.in)], ['left', M.moveWord(n.out)], ['beat', n.accented ? "pada ketukan (beraksen)" : "di antara ketukan (tanpa aksen)"], ...n.fig ? [['figures', n.fig]] : []]; };
export const PLATES = {
  open: { text: "Melodi dari nada akor, dihias: setiap not merah berbunyi melawan akor yang bukan miliknya, dan dinamai menurut cara ia tiba dan pergi.", facts: () => M.OPEN.ncts.map(n => [T.show(n.n), `${n.name}${n.fig ? ` ${n.fig}` : ''}, ${how(n)}`]) },
  pt: { text: "Nada lewat mengisi terts di antara dua nada akor: melangkah masuk, melangkah terus ke arah yang sama. Di antara ketukan ia tanpa aksen.", facts: nfacts('pt') },
  apt: { text: "Nada lewat beraksen jatuh pada ketukan, berbunyi bersama akor baru sebelum melangkah ke dalamnya.", facts: nfacts('apt') },
  nt: { text: "Nada tetangga melangkah menjauh dari nada akor dan langsung kembali: di atasnya (atas) atau di bawahnya (bawah).", facts: () => M.G.nt.ncts.map(n => [n.name, `${T.show(n.n)}, ${how(n)}`]) },
  app: { text: "Apoggiatura melompat ke disonansi pada ketukan dan beresolusi dengan langkah, biasanya ke arah sebaliknya.", facts: nfacts('app') },
  et: { text: "Nada pelarian melangkah menjauh dari nada akor, di luar ketukan, lalu melompat ke arah sebaliknya ke akor berikutnya.", facts: nfacts('et') },
  sus: { text: "Suspensi: dipersiapkan sebagai nada akor, ditahan saat bas berubah (kini disonan), beresolusi turun dengan langkah.", facts: nfacts('sus') },
  ant: { text: "Antisipasi membunyikan not akor berikutnya lebih awal; saat akor tiba, not itu diulang.", facts: nfacts('ant') },
  ped: { text: "Pedal: satu not ditahan di bawah harmoni yang berubah. Ia menjadi bagian dari sebagian akor di atasnya dan bertabrakan dengan yang lain.", facts: () => [['held', T.show(M.PEDAL.n)], ["akor di atas", M.G.ped.rn.map(([, r]) => r).join(' – ')], ["disonan terhadap", M.PEDAL.against.join(', ')]] },
  ret: { text: "Retardasi adalah suspensi yang beresolusi naik: di sini nada pemimpin ditahan ke dalam akor tonika.", facts: nfacts('ret') },
  bassline: { text: "Not seperempat dihidupkan oleh nada lewat not delapan: di bawah sopran yang ditahan pada birama 1, dalam pertukaran suara pada birama 2.", facts: () => [["nada lewat bas", M.BASSLINE.loN.map(n => T.show(n.n)).join(', ')], ["nada lewat sopran", M.BASSLINE.upN.map(n => T.show(n.n)).join(', ')], ['all', "tanpa aksen, langkah–langkah"]] },
  susstaff: { text: "Suspensi diukur terhadap bas: angkanya adalah interval di atas bas, interval majemuk disederhanakan (kecuali 9 pada 9–8).", facts: () => [["paranada atas", 'treble'], ["paranada bawah", 'bass']] },
  suspension: { text: "Persiapan (konsonansi), suspensi (not yang ditahan, kini disonan terhadap bas baru), resolusi (turun satu langkah). Empat jenis berputar pada figur.", facts: s => { const a = M.susAt(s); return [['type', a.T.fig], ['now', M.PHASE[a.ph]], ['figures', a.T.figs.join(', ')], ["suara yang ditahan", a.T.held === 'up' ? 'upper' : 'bass']]; } },
  chain: { text: "Rantai suspensi: setiap resolusi ditahan menjadi persiapan berikutnya, di atas bas yang turun bertahap.", facts: () => M.CHAIN.ncts.map(n => [T.show(n.n), `${n.fig} over ${n.chord}`]) },
  motive: { text: "Motif: gagasan pendek yang berulang dan dikembangkan. Dua langkah naik, lalu lompatan turun satu sekta.", facts: () => [['notes', M.voice(M.MOTIVE).map(e => T.show(e.notes[0])).join(' ')], ['rhythm', "delapan, delapan, seperempat, seperempat"]] },
  transformed: { text: "Motif yang ditransformasi. Setiap not meluncur dari posisinya dalam motif ke posisi yang ditetapkan prosedur.", facts: s => { const a = M.motiveAt(s, false); return [['procedure', a.x.name], ["apa yang berubah", a.x.what], ['notes', a.x.ns.map(x => T.show(x.n)).join(' ')]]; } },
  mseq: { text: "Sekuens melodis: segmen, lalu yang sama satu langkah lebih rendah, lalu sekali lagi.", facts: s => { const a = M.seqAt(s); return [['statement', a.k < M.SEQ.length ? `${a.k + 1} of ${M.SEQ.length}` : 'cadence'], ['interval', "turun satu langkah setiap kali"]]; } },
  statements: { text: "Tiga pernyataan satu segmen, masing-masing satu langkah diatonis lebih rendah.", facts: () => M.SEQ.map((s, k) => [`statement ${k + 1}`, M.voice(s).map(e => sh(e.notes[0])).join(' ')]) },
  hseq: { text: "Sekuens kuint menurun: pasangan I–IV dan transposisinya turun satu langkah.", facts: s => { const a = M.hseqAt(s), k = Math.min(a.k, M.HSEQ.length - 1); return [['chord', M.HSEQ_RN[k]], ['root', sh(M.rootOf(M.HSEQ[k]))], ['pair', `${Math.floor(k / 2) + 1} dari 4`]]; } },
  roots: { text: "Prima bergantian turun satu kuint dan naik satu kuart, sehingga prima setiap akor berjarak satu kuint di atas prima akor berikutnya.", facts: () => [['roots', M.HSEQ.map(c => sh(M.rootOf(c))).join(' ')]] },
};
