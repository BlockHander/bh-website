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
const ex = k => grand(M.G[k], `${M.G[k].title} dalam C major: ${M.G[k].ncts.map(n => `${T.show(n.n)} ${n.name}`).join(', ') || "C yang ditahan di bawah I, IV, V, I"}`);
const n0 = k => M.G[k].ncts[0];
// one voice of the harmonic sequence, a bar to each pair
const hv = v => M.HSEQ.map((c, i) => c[v] + 'h' + (i % 2 && i < M.HSEQ.length - 1 ? ' |' : '')).join(' ');
const how = n => `${M.moveWord(n.in)} masuk, ${M.moveWord(n.out)} keluar`;
const cam = (k, dist = 20) => { const [x, y] = cellAt(M.G[k].at); return { target: [x, y + 0.2, 0], az: -3, el: 8, dist }; };
const pair = (a, b, dist = 30) => { const [x1, y1] = cellAt(M.G[a].at), [x2, y2] = cellAt(M.G[b].at); return { target: [(x1 + x2) / 2, (y1 + y2) / 2 + 1.4, 0], az: -3, el: 8, dist }; };
const SUS2 = k => { const S = M.SUS_TYPES.find(x => x.fig === k), [u, l] = [S.up, S.lo];
  const tokU = S.held === 'up' ? `${u[0]}h_ ${u[1]}q! ${u[2]}q` : `${u[0]}h ${u[1]}h`, tokL = S.held === 'up' ? `${l[0]}h ${l[1]}h` : `${l[0]}h_ ${l[1]}q! ${l[2]}q`;
  return grand({ up: tokU, lo: tokL, rn: [[0, S.rn[0]], [2, S.rn[1]]] }, `Penangguhan ${S.fig}: angka ${S.figs.join(', ')}`, { under: S.held === 'up' ? [S.rn[0], `${S.rn[1]}  ${S.figs[1]}`, `${S.figs[2]}`] : [S.rn[0], `${S.figs[1]}`, `${S.rn[2]}  ${S.figs[2]}`] }); };

export const PAGES = [
  {
    kicker: "Bab 6", title: "Perhiasan dan motif", sub: "nota bukan kord, penangguhan, motif dan jujukan",
    body: `
      <p class="lede">Melodi yang hanya menyanyikan nota kord akan kedengaran seperti lagu himne yang sudut-sudutnya dilicinkan. Komposer menghiasi nota kord dengan nota yang bukan milik kord: <b>nota hiasan</b>.</p>
      <p>Berikut melodi biasa, satu nota kord setiap ketukan di atas I–IV–V–I:</p>
      ${grand({ up: M.OPEN_PLAIN, lo: M.OPEN.lo, rn: M.OPEN.rn }, "Melodi biasa nota kord di atas I, IV, V, I dalam C major")}
      <p>Dan melodi yang sama dihiasi, seperti yang dimainkan rajah. Nota merah tiada dalam kord yang berbunyi bersamanya:</p>
      ${grand(M.OPEN, `Melodi dihiasi: ${M.OPEN.ncts.map(n => `${T.show(n.n)} ${n.name}`).join(', ')}`, { bpm: 60 })}
      <p>${sh(M.OPEN.ncts[0].n)} tiba awal, sebelum kordnya (<b>antisipasi</b>); ${sh(M.OPEN.ncts[1].n)} mengisi ruang antara dua nota kord (<b>nota lalu</b>); ${sh(M.OPEN.ncts[2].n)} ditahan hingga masuk ke tonik akhir dan bertembung dengannya sebelum mereda (<b>penangguhan ${M.OPEN.ncts[2].fig}</b>).</p>
      <p>Bab ini menamakan setiap nota hiasan lazim mengikut cara ia didekati dan ditinggalkan, kemudian beralih kepada corak pembinaan melodi: <b>motif</b> dan transformasinya, serta <b>jujukan melodi</b> dan <b>jujukan harmoni</b>.</p>`,
    cam: { target: [ST.open + 0.4, 1.9, 0], az: -4, el: 8, dist: 44 }, lit: 'open', look: { rhythm: 0 }, scene: 'open',
    fig: "Satu melodi, tiga hiasan",
  },
  {
    kicker: '6.1', title: "Nota lalu", sub: "nota bukan kord; satu langkah antara dua nota kord",
    body: `
      <p class="lede"><b>Nota bukan kord</b> (atau nota bukan harmoni) ialah nota di luar kord yang berbunyi bersamanya. Kebanyakannya dikelaskan mengikut cara ia <b>didekati</b> (daripada nota sebelumnya) dan <b>diresolusikan</b> (kepada nota selepasnya), dan mengikut kedudukannya dalam ketukan.</p>
      <p><b>Nota lalu</b> (P) mengisi ruang antara dua nota kord berbeza yang berjarak sepertiga: didekati secara langkah dan ditinggalkan secara langkah <b>ke arah yang sama</b>. Ia boleh lalu ke atas atau ke bawah.</p>
      ${ex('pt')}
      <p>${sh(n0('pt').n)} di atas jatuh pada separuh kedua ketukan, antara ketukan: ia <b>tanpa aksen</b>, jenis yang lazim. Alihkan ia ke atas ketukan, tempat kord ${n0('apt').chord} bermula, dan ia menjadi <b>nota lalu beraksen</b>: disonan berbunyi bersama kord baharu dan beresolusi ke dalamnya setengah ketukan kemudian.</p>
      ${ex('apt')}
      <p>Beberapa istilah berkaitan: <b>hiasan</b> atau <b>ornamen</b> mencantikkan sesuatu nota (<b>trill</b> menggantikan sesuatu nota dengan nota di atasnya dengan pantas); <b>persediaan</b> ialah nota sebelum nota bukan kord dan <b>resolusi</b> ialah nota kord yang dituju.</p>
      <p>Untuk mencari nota bukan kord dalam skor, namakan kord dahulu, kemudian semak setiap nota melodi terhadapnya. Nota di luar kord ialah nota bukan kord; namakannya daripada nota di kedua-dua sisinya.</p>`,
    cam: pair('pt', 'apt', 50), lit: 'pt', look: {}, scene: 'nct',
    fig: "Nota lalu, tanpa aksen dan beraksen",
  },
  {
    kicker: '6.1', title: "Nota jiran", sub: "satu langkah menjauh dan satu langkah kembali",
    body: `
      <p class="lede"><b>Nota jiran</b> (N) meninggalkan nota kord secara langkah dan terus kembali kepadanya: didekati secara langkah, ditinggalkan secara langkah <b>ke arah bertentangan</b>, jadi ia bermula dan berakhir pada pic yang sama.</p>
      <ul>
        <li><b>Jiran atas</b> (UN): satu langkah di atas nota kord. Di sini ${sh(n0('nt').n)} menghiasi ${sh(M.voice(M.G.nt.up)[0].notes[0])}.</li>
        <li><b>Jiran bawah</b> (LN): satu langkah di bawah. Di sini ${sh(M.G.nt.ncts[1].n)}.</li>
      </ul>
      ${ex('nt')}
      <p>Kedua-duanya tanpa aksen di atas (pada separuh kedua ketukan), yang lazim. <b>Jiran beraksen</b> berbunyi pada ketukan dan beresolusi selepasnya.</p>
      <p>Dalam kunci minor, jiran bawah kepada tonik biasanya nada pimpinan yang dinaikkan (dalam A minor, G♯ dan bukannya G), satu semiton di bawah.</p>
      ${score({ clef: 'treble', key: 'G', time: '3/4', notes: "G4q A4e! G4e F#4e! G4e | B4q C5e! B4e A4q | G4h.", play: true, bpm: 80, label: "G major: jiran atas dan bawah di sekeliling G4, jiran atas di sekeliling B4" })}
      <p>Nota lalu dan nota jiran ialah dua yang paling kerap anda temui, dan satu-satunya dua yang diminta peperiksaan untuk anda tulis dalam garis bes anda sendiri.</p>`,
    cam: cam('nt', 30), lit: 'nt', look: {}, scene: 'nct',
    fig: "Jiran atas dan bawah",
  },
  {
    kicker: '6.2', title: "Menulis nota lalu dan nota jiran", sub: "menghidupkan garis bes korale dengan nota lapan-per-lapan",
    body: `
      <p class="lede">Apabila anda mengarang garis bes dalam gaya korale abad ke-18, kerangkanya ialah not suku, satu kord setiap ketukan. Beberapa nota lapan-per-lapan, digunakan sebagai <b>nota lalu atau nota jiran tanpa aksen</b>, memastikannya terus bergerak.</p>
      <p>Ia berbunyi paling baik di tiga tempat:</p>
      <ul>
        <li>Bersama <b>soprano yang ditahan</b>: dua nota lapan-per-lapan bes di bawah satu nota suku soprano, jadi satu suara bergerak sementara yang lain menahan.</li>
        <li>Dalam <b>sepertiga atau seperenam selari</b> (kesepuluh) dengan soprano, kedua-dua suara lalu bersama.</li>
        <li>Dalam <b>pertukaran suara</b>: soprano dan bes bertukar dua nota kord (I<sup>6</sup> ke I), masing-masing mengisi sepertiga dengan nota lalu.</li>
      </ul>
      ${grand(M.BASSLINE, "Garis bes dengan nota lalu: di bawah E yang ditahan, kemudian dalam pertukaran suara dengan soprano", { bpm: 72 })}
      <p>Dalam rajah, bes birai 1 mendaki ${M.voice(M.BASSLINE.lo).slice(0, 5).map(e => sh(e.notes[0])).join('–')} di bawah soprano ${sh(M.voice(M.BASSLINE.up)[0].notes[0])} yang ditahan; dalam birai 2 bes jatuh ${M.voice(M.BASSLINE.lo).slice(5, 8).map(e => sh(e.notes[0])).join('–')} sementara soprano naik ${M.voice(M.BASSLINE.up).slice(2, 5).map(e => sh(e.notes[0])).join('–')}: pertukaran suara.</p>
      <p>Kesepuluh selari: nota lalu bergerak bersama, berjarak satu kesepuluh.</p>
      ${grand({ up: "C5e B4e! A4q G4q G4q", lo: "A2e G2e! F2q E2q G2q", rn: [[0, 'vi'], [1, 'IV'], [2, 'I6'], [3, 'V']] }, "Nota lalu dalam kesepuluh selari pada soprano dan bes", { bpm: 72 })}
      <p>Pastikan ia tanpa aksen (di luar ketukan) dan semak nota lapan-per-lapan untuk kelima dan oktaf selari dengan soprano, dengan mengira nota pada ketukan dan nota lalu.</p>`,
    cam: { target: [ST.bass, 0.8, 0], az: -3, el: 8, dist: 42 }, lit: 'bassline', look: {}, scene: 'bass',
    fig: "Garis bes yang berlalu",
  },
  {
    kicker: '6.3', title: "Appoggiatura dan nota lepas", sub: "satu lompatan dan satu langkah, dalam urutan bertentangan",
    body: `
      <p class="lede">Dua nota bukan kord menggabungkan lompatan dan langkah. Yang mana datang dahulu membezakan keduanya.</p>
      <p><b>Appoggiatura</b> (APP) didekati secara <b>lompatan</b> dan diresolusikan secara <b>langkah</b>, biasanya ke arah bertentangan. Ia lazimnya beraksen: ia jatuh pada ketukan, bertentangan dengan kord, dan bersandar ke resolusinya.</p>
      ${ex('app')}
      <p>Di sini ${sh(n0('app').n)} melompat masuk di atas kord ${n0('app').chord} dan melangkah turun ke ${sh(M.voice(M.G.app.up)[2].notes[0])}.</p>
      <p><b>Nota lepas</b> (ET, atau échappée) ialah sebaliknya: didekati secara <b>langkah</b> dan ditinggalkan secara <b>lompatan</b>, biasanya ke arah bertentangan. Ia lazimnya tanpa aksen, sedikit petikan menjauh daripada garis.</p>
      ${ex('et')}
      <p>Di sini ${sh(n0('et').n)} melangkah naik dari ${sh(M.voice(M.G.et.up)[0].notes[0])} dan melompat turun ke ${sh(M.voice(M.G.et.up)[2].notes[0])}, cara lazim menghiasi ${deg(2)}–${deg(1)} pada kadens.</p>
      <p>Dengar lompatan itu: masuk ke dalam disonan (appoggiatura) atau keluar daripadanya (nota lepas).</p>`,
    cam: pair('app', 'et', 50), lit: 'app', look: {}, scene: 'nct',
    fig: "Lompat masuk atau lompat keluar",
  },
  {
    kicker: '6.3', title: "Antisipasi dan titik pedal", sub: "tiba awal; kekal di tempat",
    body: `
      <p class="lede"><b>Antisipasi</b> (ANT) membunyikan nota kord seterusnya lebih awal, sebelum kord itu tiba. Ia didekati secara langkah (biasanya) dan ditinggalkan dengan <b>mengulang pic yang sama</b> apabila kord itu menyusul.</p>
      ${ex('ant')}
      <p>${sh(n0('ant').n)} berbunyi di atas ${n0('ant').chord} (tempat ia disonan), kemudian diulang apabila kord tonik tiba. Antisipasi tanpa aksen dan sangat lazim pada kadens, selalunya pada tonik.</p>
      <p><b>Titik pedal</b> (PED) ialah nota yang ditahan (atau diulang) sementara harmoni di atasnya berubah, sebahagiannya tidak mengandungi nota itu. Ia konsonan di tempat ia bermula dan berakhir dan disonan di antaranya. Pedal paling kerap berada di bes, pada tonik atau dominan.</p>
      ${ex('ped')}
      <p>${sh(M.PEDAL.n)} yang ditahan itu milik I dan IV (F A C di atas C), tetapi bertembung dengan ${M.PEDAL.against.join(' and ')}. Pedal dalam suara atas ialah <b>pedal songsang</b>.</p>`,
    cam: pair('ant', 'ped', 50), lit: 'ant', look: {}, scene: 'nct',
    fig: "Awal, dan ditahan",
  },
  {
    kicker: '6.3', title: "Mengelaskan nota bukan kord", sub: "pendekatan, resolusi, aksen",
    body: `
      <p class="lede">Setiap nota bukan kord dalam bab ini boleh dinamakan daripada tiga soalan: bagaimana ia didekati, bagaimana ia ditinggalkan, dan adakah ia jatuh pada ketukan?</p>
      ${tbl(["nota bukan kord", "didekati secara", "ditinggalkan secara", 'usually'], [
        ["nota lalu (P)", 'step', "langkah, arah sama", "tanpa aksen (beraksen mungkin)"],
        ["nota jiran (UN, LN)", 'step', "langkah, kembali ke nota yang sama", 'unaccented'],
        ["appoggiatura (APP)", 'leap', "langkah, biasanya bertentangan", 'accented'],
        ["nota lepas (ET)", 'step', "lompatan, biasanya bertentangan", 'unaccented'],
        ["antisipasi (ANT)", "langkah (atau lompatan)", "nota yang sama", 'unaccented'],
        ["penangguhan (SUS)", "nota sama (ditahan)", "langkah turun", 'accented'],
        ["retardasi (RET)", "nota sama (ditahan)", "langkah naik", 'accented'],
        ["titik pedal (PED)", "nota sama (ditahan)", "nota yang sama", "ditahan melalui beberapa kord"],
      ])}
      <p>Rajah ini menyusunnya bersebelahan; dalam setiap satu, lengkung biru ialah pendekatan dan resolusi. Dalam C major di atas kord ini:</p>
      ${tbl(['example', 'note', 'against', 'in', 'out', 'beat'], M.GALLERY.filter(g => !g.pedal).flatMap(g => M.G[g.key].ncts.map(n => [n.name, sh(n.n), n.chord, M.moveWord(n.in), M.moveWord(n.out), n.accented ? 'on' : 'off'])))}
      <p>Dalam peperiksaan, semak kord dahulu: nota dalam kord bukan nota bukan kord, walau bagaimana ia bergerak. Kemudian baca gerakan di kedua-dua sisi, kemudian ketukan.</p>`,
    cam: { target: [ST.nct, 0.6, 0], az: -2, el: 6, dist: 88 }, lit: 'et', look: {}, scene: 'nct',
    fig: "Sembilan hiasan",
  },
  {
    kicker: '6.4', title: "Penangguhan", sub: "persediaan, penangguhan, resolusi; 4–3, 7–6, 9–8, 2–3",
    body: `
      <p class="lede"><b>Penangguhan</b> menahan nota dari satu kord ke kord seterusnya, tempat ia disonan, kemudian meresolusikannya turun secara langkah. Disonan datang daripada suara lain yang bergerak sementara suara ini kekal.</p>
      <ol>
        <li><b>Persediaan</b>: nota berbunyi sebagai konsonan (nota kord) dalam kord pertama.</li>
        <li><b>Penangguhan</b>: ia diikat atau ditahan apabila kord berubah; kini ia disonan, pada ketukan kuat.</li>
        <li><b>Resolusi</b>: ia jatuh satu langkah ke nota kord bagi kord baharu.</li>
      </ol>
      <p>Penangguhan dinamakan dengan dua nombor selang di atas bes: disonan, kemudian resolusinya. Empat yang lazim:</p>
      ${tbl(['suspension', "angka (persediaan, penangguhan, resolusi)", "suara yang ditangguhkan"], M.SUS_TYPES.map(S => [S.fig, S.figs.join(', '), S.held === 'up' ? "suara atas" : "bes"]))}
      ${SUS2('4–3')} ${SUS2('7–6')}
      ${SUS2('9–8')} ${SUS2('2–3')}
      <p>Dalam <b>2–3</b>, bes ialah suara yang ditangguhkan: ia menahan sementara suara atas bergerak membentuk kedua, kemudian bes jatuh satu langkah membentuk ketiga. 9–8 dikira sebagai kesembilan (bukan kedua) dan beresolusi ke oktaf di atas bes; rajah ini memutar keempat-empatnya secara bergilir.</p>`,
    cam: { target: [ST.sus, 2.4, 0], az: -3, el: 8, dist: 38 }, lit: 'suspension', look: {}, scene: 'sus',
    fig: "Ditahan, bertembung, beresolusi",
  },
  {
    kicker: '6.4', title: "Menulis penangguhan", sub: "bes berangka, empat suara, artikulasi semula dan rantaian",
    body: `
      <p class="lede">Dalam bes berangka atau progresi angka Rom, angka Arab boleh meminta penangguhan: <b>4–3</b> di bawah nota bes bermaksud keempat di atasnya bergerak ke ketiga, iaitu penangguhan 4–3.</p>
      ${score({ clef: 'bass', time: '4/4', notes: "C3h G2q G2q | C3w", under: ['', '4', '3', ''], play: true, bpm: 66, label: "Bes berangka: di bawah G, 4 kemudian 3" })}
      <p>Direalisasikan dalam empat suara, soprano menyediakan C di atas I, menahannya apabila bes bergerak ke G, dan beresolusi ke B di atas V:</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: M.SUS_SATB.S, stem: 'up' }, { notes: M.SUS_SATB.A, stem: 'down' }] }, { clef: 'bass', voices: [{ notes: M.SUS_SATB.T, stem: 'up' }, { notes: M.SUS_SATB.B, stem: 'down' }] }],
        time: '4/4', under: ['I', "V  4", '3', 'I'], play: true, bpm: 66, label: "Empat suara: I, V dengan penangguhan 4–3 dalam soprano, I" })}
      <p>Apabila anda menulisnya:</p>
      <ul>
        <li>Sediakannya sebagai konsonan, sekurang-kurangnya sepanjang penangguhan, pada ketukan yang lebih lemah.</li>
        <li>Letakkan penangguhan pada ketukan yang lebih kuat; resolusikan <b>turun secara langkah</b>.</li>
        <li>Jangan gandakan nota resolusi dalam suara lain (kecuali bes dalam 9–8), supaya ia tidak didengar sebelum penangguhan beresolusi.</li>
      </ul>
      <p><b>Penangguhan yang diartikulasi semula</b> memukul semula nota yang ditahan dan bukannya mengikatnya. Ia tetap penangguhan: persediaan sama, pic sama, resolusi sama.</p>
      ${grand({ up: M.CHAIN_REART, lo: M.CHAIN.lo, rn: M.CHAIN.rn }, "Rantaian penangguhan 7–6 yang diartikulasi semula", { bpm: 72 })}
      <p>Dalam <b>rantaian penangguhan</b>, setiap resolusi menjadi persediaan bagi yang seterusnya. Rajah ini memainkan tiga penangguhan 7–6 berturut-turut di atas bes yang jatuh secara langkah: ${M.CHAIN.ncts.map(n => `${sh(n.n)} (${n.fig})`).join(', ')}.</p>`,
    cam: { target: [ST.chain, 0.8, 0], az: -3, el: 8, dist: 42 }, lit: 'chain', look: {}, scene: 'chain',
    fig: "Rantaian penangguhan 7–6",
  },
  {
    kicker: '6.4', title: "Retardasi", sub: "penangguhan yang beresolusi ke atas",
    body: `
      <p class="lede"><b>Retardasi</b> (RET), juga dipanggil <b>penangguhan beresolusi ke atas</b>, disediakan dan ditahan seperti penangguhan tetapi beresolusi <b>naik</b> secara langkah.</p>
      ${ex('ret')}
      <p>Di sini nada pimpinan ${sh(n0('ret').n)} ditahan dari V ke I, pada selang ${n0('ret').fig.split('–')[0]} di atas bes baharu, dan hanya kemudian naik ke ${sh(M.voice(M.G.ret.up)[2].notes[0])}: retardasi ${n0('ret').fig}. Dalam rajah ia berada di bawah penangguhan 4–3: tiga langkah yang sama, yang terakhir menuju arah lain.</p>
      <p>Retardasi yang paling lazim ialah yang ini, nada pimpinan yang ditunda dalam perjalanan ke tonik (7–8), atau ketiga sesuatu kord yang ditunda dari bawah (2–3 dalam suara atas).</p>
      ${listen(M.playOf(M.G.sus.up, M.G.sus.lo), { bpm: 66, text: "Penangguhan (beresolusi turun)" })} ${listen(M.playOf(M.G.ret.up, M.G.ret.lo), { bpm: 66, text: "Retardasi (beresolusi naik)" })}
      <p>Dalam peperiksaan AP anda menulis penangguhan, tetapi hanya mengenal pasti retardasi.</p>`,
    cam: pair('sus', 'ret', 48), lit: 'ret', look: {}, scene: 'nct',
    fig: "Beresolusi turun, beresolusi naik",
  },
  {
    kicker: '6.5', title: "Motif", sub: "ulangan, transposisi, penyongsangan, retrograd",
    body: `
      <p class="lede"><b>Motif</b> ialah idea melodi atau irama pendek yang berulang dan dikembangkan sepanjang sesebuah karya. Frasa dibina daripada motif; komposer mengubahnya melalui prosedur yang dipanggil <b>transformasi</b> <b>motivik</b> (atau tematik).</p>
      <p>Motif dalam rajah ini, dua langkah naik dan satu lompatan turun:</p>
      ${score({ clef: 'treble', time: '2/4', notes: M.MOTIVE, play: true, bpm: 80, label: "Motif: C D E, turun ke G" })}
      <p>Sesetengah prosedur hanya mengubah pic; sesetengah mengubah kedua-dua pic dan irama:</p>
      ${tbl(['procedure', "apa yang berubah", "motif menjadi"], M.PITCH_SET.map(k => [M.X[k].name, M.X[k].what, M.X[k].ns.map(x => sh(x.n)).join(' ')]))}
      ${score({ clef: 'treble', time: '2/4', notes: M.PITCH_SET.map(k => M.X[k].tokens).join(' | '), under: M.PITCH_SET.flatMap(k => M.X[k].ns.map((_, i) => i ? '' : M.X[k].name.toLowerCase())), play: true, bpm: 80, label: "Ulangan, transposisi, penyongsangan dan retrograd motif" })}
      <p><b>Ulangan</b> ialah harfiah. <b>Transposisi</b> menggerakkan setiap nota dengan selang yang sama (di sini dalam kunci; apabila diulang serta-merta, ia membentuk jujukan, 6.6). <b>Penyongsangan melodi</b> menterbalikkan setiap selang: naik satu langkah menjadi turun satu langkah. <b>Retrograd</b> memainkan motif ke belakang, pic dan irama kedua-duanya.</p>`,
    cam: { target: [ST.motive - 1, 0.3, 0], az: -3, el: 6, dist: 36 }, lit: 'transformed', look: { rhythm: 0 }, scene: 'motive',
    fig: "Motif yang ditransformasikan",
  },
  {
    kicker: '6.5', title: "Transformasi irama", sub: "augmentasi, diminusi, pemecahan, sambungan",
    body: `
      <p class="lede">Dua prosedur hanya mengubah irama. <b>Augmentasi</b> memanjangkan setiap tempoh, biasanya menggandakannya; <b>diminusi</b> memendekkan setiap tempoh, biasanya membahagi dua. Pic kekal.</p>
      ${score({ clef: 'treble', time: '2/4', notes: `${M.X.augmentation.tokens} | ${M.X.diminution.tokens} rq`, play: true, bpm: 80, label: "Motif dalam augmentasi, kemudian dalam diminusi" })}
      <p>Dua lagi mengubah panjangnya. <b>Pemecahan</b> mengambil sebahagian motif (serpihan) dan mengembangkannya sahaja, selalunya mengulanginya; <b>sambungan</b> memanjangkan motif dengan menambah nota, selalunya di hujung.</p>
      ${tbl(['procedure', "apa yang berubah", "motif menjadi"], M.RHYTHM_SET.map(k => [M.X[k].name, M.X[k].what, M.voice(M.X[k].tokens).map(e => `${sh(e.notes[0])}<sub>${e.d}</sub>`).join(' ')]))}
      ${score({ clef: 'treble', time: '2/4', notes: `${M.X.fragmentation.tokens} | ${M.X.extension.tokens}`, play: true, bpm: 80, label: "Pemecahan, kemudian sambungan motif" })}
      <p>Tempoh di atas: <sub>s</sub> not enam belas, <sub>e</sub> not lapan, <sub>q</sub> not suku, <sub>h</sub> not separuh. Dalam peperiksaan anda mendengar atau melihat motif dan petikan kemudian, lalu menamakan prosedurnya. Semak pic dahulu (sama, dialihkan, terbalik, ke belakang), kemudian irama (lebih panjang, lebih pendek), kemudian panjang (dipotong, dipanjangkan).</p>`,
    cam: { target: [ST.motive - 1, 0.3, 0], az: -3, el: 6, dist: 36 }, lit: 'transformed', look: { rhythm: 1 }, scene: 'motive',
    fig: "Lebih panjang, lebih pendek, dipotong, disambung",
  },
  {
    kicker: '6.6', title: "Jujukan melodi", sub: "segmen yang diulang pada aras pic lain",
    body: `
      <p class="lede"><b>Jujukan melodi</b> ialah segmen melodi yang diikuti serta-merta oleh satu atau lebih transposisinya. Selang transposisi biasanya kekal sama: jujukan turun satu langkah terus turun satu langkah.</p>
      ${score({ clef: 'treble', time: '3/4', notes: M.SEQ_ALL, under: [...M.SEQ.flatMap((_, k) => M.voice(M.SEQ_SEG).map((e, i) => i ? '' : `${k + 1}`)), '', '', ''], play: true, bpm: 96, label: "Segmen G F E C, kemudian yang sama satu langkah lebih rendah dua kali, kemudian kadens" })}
      <p>Di sini segmen ${M.voice(M.SEQ[0]).map(e => sh(e.notes[0])).join(' ')} diikuti oleh ${M.SEQ.slice(1).map(s => M.voice(s).map(e => sh(e.notes[0])).join(' ')).join(', then ')}: setiap pernyataan satu langkah lebih rendah.</p>
      <ul>
        <li>Biasanya jujukan mempunyai dua atau tiga pernyataan, jarang lebih: selepas itu ia mula berbunyi mekanikal.</li>
        <li>Dalam sesuatu kunci, selang menyesuaikan diri dengan skala (jujukan <b>diatonik</b> atau tonal: ketiga major boleh menjadi minor). Jika setiap selang dikekalkan dengan tepat, termasuk aksiden, ia ialah jujukan <b>nyata</b>.</li>
        <li>Jujukan bukan ulangan: segmen mesti berpindah ke aras pic baharu.</li>
      </ul>
      <p>Jujukan melodi sering ditunggangi jujukan harmoni, halaman seterusnya.</p>`,
    cam: { target: [ST.mseq, 1.6, 0], az: -3, el: 6, dist: 54 }, lit: 'mseq', look: {}, scene: 'mseq',
    fig: "Satu langkah lebih rendah, dua kali",
  },
  {
    kicker: '6.7', title: "Jujukan harmoni", sub: "corak kord yang diulang pada aras pic lain; kelima menurun",
    body: `
      <p class="lede"><b>Jujukan harmoni</b> ialah segmen kord yang diikuti serta-merta oleh satu atau lebih transposisinya, sekali lagi biasanya dengan selang tetap.</p>
      <p>Yang paling lazim ialah <b>jujukan kelima menurun</b> (progresi bulatan): setiap akar jatuh satu kelima (atau naik satu keempat) ke yang seterusnya. Dalam C major pasangan I–IV dialihkan turun satu langkah, tiga kali:</p>
      ${score({ staves: [{ clef: 'treble', voices: [{ notes: hv(0), stem: 'up' }, { notes: hv(1), stem: 'down' }] }, { clef: 'bass', voices: [{ notes: hv(2), stem: 'up' }, { notes: hv(3), stem: 'down' }] }],
        time: '2/2', under: M.HSEQ_RN, play: true, bpm: 88, label: `Jujukan kelima menurun: ${M.HSEQ_RN.join(' ')}` })}
      <p>Akar: ${M.HSEQ.map(c => sh(M.rootOf(c))).join(' → ')}. Corak dua kord pertama, termasuk suaranya, berulang satu langkah lebih rendah setiap kali.</p>
      <p>Dalam jujukan, corak mengatasi sebahagian kebiasaan: di sini vii° berada dalam kedudukan akar, dan penyuaraan ketat menggandakan akarnya, nada pimpinan. Kedua-duanya diterima kerana logik jujukan membawa telinga.</p>
      <p>Jujukan harmoni lain menggerakkan corak naik satu langkah (cth., dengan berselang-seli antara kedudukan akar dan penyongsangan pertama, 5–6 menaik) atau turun satu sepertiga. Dengar corak kord pendek yang terus bermula semula satu langkah lebih tinggi atau lebih rendah; soprano sering membuat jujukan melodi pada masa yang sama.</p>`,
    cam: { target: [ST.hseq + 0.6, 1.2, 0], az: -3, el: 6, dist: 56 }, lit: 'hseq', look: {}, scene: 'hseq',
    fig: "Kelima menurun",
  },
];

const nfacts = k => () => { const n = n0(k); return [['note', T.show(n.n)], ['against', `${n.chord} (${M.chordTones(n.chord).map(sh).join(' ')})`], ['approached', M.moveWord(n.in)], ['left', M.moveWord(n.out)], ['beat', n.accented ? "pada ketukan (beraksen)" : "antara ketukan (tanpa aksen)"], ...n.fig ? [['figures', n.fig]] : []]; };
export const PLATES = {
  open: { text: "Melodi nota kord, dihiasi: setiap nota merah berbunyi bertentangan dengan kord yang bukan miliknya, dan dinamakan mengikut cara ia tiba dan pergi.", facts: () => M.OPEN.ncts.map(n => [T.show(n.n), `${n.name}${n.fig ? ` ${n.fig}` : ''}, ${how(n)}`]) },
  pt: { text: "Nota lalu mengisi sepertiga antara dua nota kord: melangkah masuk, melangkah terus ke arah yang sama. Antara ketukan ia tanpa aksen.", facts: nfacts('pt') },
  apt: { text: "Nota lalu beraksen jatuh pada ketukan, berbunyi bersama kord baharu sebelum melangkah ke dalamnya.", facts: nfacts('apt') },
  nt: { text: "Nota jiran melangkah menjauhi nota kord dan terus kembali: di atasnya (atas) atau di bawahnya (bawah).", facts: () => M.G.nt.ncts.map(n => [n.name, `${T.show(n.n)}, ${how(n)}`]) },
  app: { text: "Appoggiatura melompat ke dalam disonan pada ketukan dan beresolusi secara langkah, biasanya ke arah lain.", facts: nfacts('app') },
  et: { text: "Nota lepas melangkah menjauhi nota kord, di luar ketukan, kemudian melompat ke arah lain ke kord seterusnya.", facts: nfacts('et') },
  sus: { text: "Penangguhan: disediakan sebagai nota kord, ditahan apabila bes berubah (kini disonan), diresolusikan turun secara langkah.", facts: nfacts('sus') },
  ant: { text: "Antisipasi membunyikan nota kord seterusnya lebih awal; apabila kord itu tiba, nota diulang.", facts: nfacts('ant') },
  ped: { text: "Titik pedal: satu nota ditahan di bawah harmoni yang berubah. Ia milik sebahagian kord di atasnya dan bertembung dengan yang lain.", facts: () => [['held', T.show(M.PEDAL.n)], ["kord di atas", M.G.ped.rn.map(([, r]) => r).join(' – ')], ["disonan terhadap", M.PEDAL.against.join(', ')]] },
  ret: { text: "Retardasi ialah penangguhan yang beresolusi ke atas: di sini nada pimpinan ditahan ke dalam kord tonik.", facts: nfacts('ret') },
  bassline: { text: "Not suku dihidupkan oleh nota lalu lapan-per-lapan: di bawah soprano yang ditahan dalam birai 1, dalam pertukaran suara dalam birai 2.", facts: () => [["nota lalu bes", M.BASSLINE.loN.map(n => T.show(n.n)).join(', ')], ["nota lalu soprano", M.BASSLINE.upN.map(n => T.show(n.n)).join(', ')], ['all', "tanpa aksen, langkah–langkah"]] },
  susstaff: { text: "Penangguhan diukur terhadap bes: nombornya ialah selang di atas bes, selang kompaun dikurangkan (kecuali 9 dalam 9–8).", facts: () => [["paranada atas", 'treble'], ["paranada bawah", 'bass']] },
  suspension: { text: "Persediaan (konsonan), penangguhan (nota yang ditahan, kini disonan terhadap bes baharu), resolusi (turun satu langkah). Empat jenis berputar dalam rajah.", facts: s => { const a = M.susAt(s); return [['type', a.T.fig], ['now', M.PHASE[a.ph]], ['figures', a.T.figs.join(', ')], ["suara yang ditahan", a.T.held === 'up' ? 'upper' : 'bass']]; } },
  chain: { text: "Rantaian penangguhan: setiap resolusi ditahan menjadi persediaan seterusnya, di atas bes yang jatuh secara langkah.", facts: () => M.CHAIN.ncts.map(n => [T.show(n.n), `${n.fig} over ${n.chord}`]) },
  motive: { text: "Motif: idea pendek yang berulang dan dikembangkan. Dua langkah naik, kemudian lompatan turun satu keenam.", facts: () => [['notes', M.voice(M.MOTIVE).map(e => T.show(e.notes[0])).join(' ')], ['rhythm', "lapan, lapan, suku, suku"]] },
  transformed: { text: "Motif yang ditransformasikan. Setiap nota meluncur dari tempatnya dalam motif ke tempat yang ditentukan prosedur.", facts: s => { const a = M.motiveAt(s, false); return [['procedure', a.x.name], ["apa yang berubah", a.x.what], ['notes', a.x.ns.map(x => T.show(x.n)).join(' ')]]; } },
  mseq: { text: "Jujukan melodi: segmen, kemudian yang sama satu langkah lebih rendah, kemudian sekali lagi.", facts: s => { const a = M.seqAt(s); return [['statement', a.k < M.SEQ.length ? `${a.k + 1} of ${M.SEQ.length}` : 'cadence'], ['interval', "turun satu langkah setiap kali"]]; } },
  statements: { text: "Tiga pernyataan satu segmen, masing-masing satu langkah diatonik lebih rendah.", facts: () => M.SEQ.map((s, k) => [`statement ${k + 1}`, M.voice(s).map(e => sh(e.notes[0])).join(' ')]) },
  hseq: { text: "Jujukan kelima menurun: pasangan I–IV dan transposisinya turun satu langkah.", facts: s => { const a = M.hseqAt(s), k = Math.min(a.k, M.HSEQ.length - 1); return [['chord', M.HSEQ_RN[k]], ['root', sh(M.rootOf(M.HSEQ[k]))], ['pair', `${Math.floor(k / 2) + 1} daripada 4`]]; } },
  roots: { text: "Akar jatuh satu kelima dan naik satu keempat secara bergilir, jadi akar setiap kord ialah satu kelima di atas akar kord seterusnya.", facts: () => [['roots', M.HSEQ.map(c => sh(M.rootOf(c))).join(' ')]] },
};
