// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every chord and numeral comes from model.js (and ../theory.js); every four-part example is one model.js
// progression (checked with T.vlErrors), drawn by ../score.js on a grand staff and played.
import * as M from './model.js';
import { ST, rnHtml } from './world.js';
import { score, listen } from '../score.js';
import { tex } from '../engine/tex.js';

const { T } = M;
const deg = n => tex.inline(`\\hat{${n}}`);                          // scale degree: 1̂
const sh = n => T.show(n, false);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const KEY = k => T.keyName(k);
const spell = (k, rn) => T.roman(k, rn).names.map(n => sh(n + '4')).join('–');
const R = rnHtml;
const prog = p => p.chords.map(c => R(c.rn)).join(' – ');
// a progression on a grand staff (S and A in the treble, T and B in the bass), each chord one value of `durs`,
// barlines where the meter's measures end
function satb(p, { durs = p.chords.map(() => 'w'), time = null, under = p.chords.map(c => c.rn), label, bpm = 72 } = {}) {
  const bar = time ? T.meter(time).bar : 4, len = d => T.DUR[d[0]] * (d.endsWith('.') ? 1.5 : 1);
  const line = v => { let t = 0; return p.chords.map((c, i) => { t += len(durs[i]); const end = i < p.chords.length - 1 && Math.abs(t % bar) < 1e-6; return `${c.n[v]}${durs[i]}${end ? ' |' : ''}`; }).join(' '); };
  return score({ key: p.key, time, staves: [{ clef: 'treble', voices: [{ notes: line(0), stem: 'up' }, { notes: line(1), stem: 'down' }] }, { clef: 'bass', voices: [{ notes: line(2), stem: 'up' }, { notes: line(3), stem: 'down' }] }],
    under, play: true, bpm, label: label ?? `${KEY(p.key)}: ${p.chords.map(c => c.rn).join(', ')}, dalam empat suara` });
}
const fnOf = rn => ({ I: 'tonic', i: 'tonic', vi: "tonik atau predominan", VI: "tonik atau predominan", iii: "tonik (jarang)", III: "major relatif", IV: 'predominant', iv: 'predominant', ii: 'predominant', iio: 'predominant', V: 'dominant', viio: 'dominant' })[rn];
// the triads that hold a scale degree (major key): for harmonizing a soprano note
const HARM_KEY = 'C', TRIADS = ['I', 'ii', 'iii', 'IV', 'V', 'vi'];
const holders = d => { const n = T.name(T.keyScale(HARM_KEY)[d - 1]); return TRIADS.filter(rn => M.holds(HARM_KEY, rn).includes(n)); };
const Q7 = (k, rn) => T.QUALITY_NAMES[T.roman(k, rn).quality];

export const PAGES = [
  {
    kicker: "Bab 5", title: "Kemajuan kord", sub: "fungsi predominan, vi dan iii, kadens, dan kord enam-empat",
    body: `
      <p class="lede">Kord dalam sesuatu kunci mempunyai tugas. Tonik ialah rumah; dominan menarik kembali kepadanya; <b>predominan</b> membawa kepada dominan. Frasa bergerak melaluinya mengikut urutan itu: tonik, predominan, dominan, tonik (T–PD–D–T).</p>
      <p>Rajah ini memetakan kord ${KEY(M.MAP_KEY)} mengikut fungsi, dalam empat lajur, dan membawa empat frasa merentasinya: ${M.PHRASES.map(p => p.path.map(([, rn]) => R(rn)).join(' – ')).join('; ')}. Setiap pergerakan menuju ke kanan, atau kekal dalam lajurnya: kemajuan gaya abad ke-18 jarang berundur dari dominan ke predominan.</p>
      ${tbl(['function', "kord (major)", "kord (minor)"], [["tonik (T)", `${R('I')}; ${R('vi')} sebagai pengganti; ${R('iii')} (jarang)`, `${R('i')}; ${R('VI')}; ${R('III')}`], ["predominan (PD)", `${R('IV')}, ${R('ii')} (dan kord ketujuhnya); ${R('vi')} (lemah)`, `${R('iv')}, ${R('iio6')}`], ["dominan (D)", `${R('V')}, ${R('V7')}, ${R('viio')}`, `${R('V')}, ${R('V7')}, ${R('viio')}`]])}
      ${listen(M.PHRASES.map(ph => ph.path.map(([, rn]) => `[${M.tileNotes(rn).map(n => T.transpose(n, '-P8')).join(' ')}]q`).join(' ') + ' rq').join(' '), { bpm: 84, text: "Mainkan empat frasa" })}
      <p>Bab ini menambah kord predominan kepada frasa tonik–dominan bab lepas: IV dan ii, kord ketujuhnya, submediant dan mediant, kadens yang menggunakan predominan, dan empat cara triad balikan kedua, iaitu <b>kord enam-empat</b>, boleh muncul.</p>`,
    cam: { target: [ST.map, -0.6, 0], az: -4, el: 10, dist: 66 }, lit: 'map', look: {}, scene: 'map',
    fig: "Tonik, predominan, dominan, tonik",
  },
  {
    kicker: '5.1', title: "Fungsi predominan", sub: "IV dan ii membawa kepada dominan",
    body: `
      <p class="lede">Sesuatu frasa boleh terus dari tonik ke dominan dan kembali (T–D–T). Menyelitkan <b>predominan</b> sebelum dominan (T–PD–D–T) menjauhkan kita lebih dahulu dari tonik, jadi pulangan melalui dominan menetapkan kunci dengan lebih kukuh.</p>
      <p>Dua kord predominan ialah <b>subdominan</b>, ${R('IV')} (${spell('C', 'IV')} dalam C major), dan <b>supertonik</b>, ${R('ii')} (${spell('C', 'ii')}). Keduanya berkongsi ${deg(4)} dan ${deg(6)}, dan kedua-duanya biasanya meletakkan ${deg(4)} pada bes, yang kemudian naik selangkah ke ${deg(5)} di bawah dominan: ${R('IV')} dalam kedudukan akar, ${R('ii')} dalam balikan pertama sebagai ${R('ii6')}.</p>
      ${satb(M.PREDOM, { label: "C major: I, IV, ii6, V, I dalam empat suara" })}
      <p>Di sini kawasan predominan mengandungi dua kord: ${R('IV')} bergerak ke ${R('ii6')} di atas bes F yang sama, hanya soprano yang berubah (C ke D). Begitulah cara komposer bekerja: <b>latar belakang</b> T–PD–D–T diisi pada <b>permukaan</b> (latar depan) dengan lebih banyak kord, setiap kawasan dikembangkan dalam pelbagai gabungan yang mengikut konvensyen muzik tonal.</p>
      <ul>
        <li>${R('IV')}–${R('V')} tiada nada sepunya: gerakkan suara atas ke bawah, berlawanan dengan bes yang naik, untuk mengelakkan kelima dan oktaf selari.</li>
        <li>Dalam ${R('ii6')}, gandakan bes (${deg(4)}), iaitu ketiga kord itu.</li>
        <li>Urutan itulah yang penting: dominan lazimnya tidak bergerak kembali ke predominan (${R('V')}–${R('IV')} ialah <b>retrogresi</b>, dielakkan dalam gaya abad ke-18).</li>
      </ul>`,
    cam: { target: [ST.predom, 6.0, 0], az: -4, el: 6, dist: 44 }, lit: 'pdMajor', look: {}, scene: 'predom',
    fig: "Predominan dalam C major",
  },
  {
    kicker: '5.1', title: "Predominan dalam minor, dan di bawah melodi", sub: "iv dan ii°⁶; memilih predominan untuk not soprano",
    body: `
      <p class="lede">Dalam minor, predominannya ialah <b>${R('iv')}</b>, triad minor, dan <b>${R('iio')}</b>, triad diminished. ${R('iio')} hampir selalu digunakan dalam balikan pertama, ${R('iio6')}, yang mengelakkan kelima diminishednya daripada berada pada bes.</p>
      ${satb(M.IV_MINOR, { label: "A minor: i, iv, V, i dalam empat suara" })}
      ${satb(M.PREDOM_MINOR, { label: "A minor: i, ii°6, V, i dalam empat suara" })}
      <p>Dalam ${KEY('a')}, ${R('iv')} ialah ${spell('a', 'iv')} dan ${R('iio6')} ialah ${spell('a', 'iio')} di atas D. Kedua-duanya menahan ${deg(6)}, F, yang turun separuh nada ke ${deg(5)}, E, dalam dominan (biru dalam rajah). Jangan sekali-kali membawa ${deg(6)} naik ke nada pemimpin yang dinaikkan, G♯: sela kedua lebihan melodi itu ialah kesilapan pimpinan suara.</p>
      <p><b>Mengharmonikan melodi.</b> Pilih predominan yang mengandungi not soprano. Dalam kunci major:</p>
      ${tbl(['soprano', "predominan yang memegangnya", "triad lain"], [4, 6, 2, 1].map(d => [deg(d), holders(d).filter(r => ['IV', 'ii'].includes(r)).map(R).join(', ') || '–', holders(d).filter(r => !['IV', 'ii'].includes(r)).map(R).join(', ')]))}
      <p>Soprano ${deg(4)} atau ${deg(6)} sebelum dominan secara semula jadi mengambil ${R('IV')} atau ${R('ii')}; ${deg(2)} mengambil ${R('ii')}; ${deg(1)} mengambil ${R('IV')}. Kemudian bes, biasanya ${deg(4)}, naik ke ${deg(5)} untuk V.</p>`,
    cam: { target: [ST.predom, -5.4, 0], az: -4, el: 6, dist: 44 }, lit: 'pdMinor', look: {}, scene: 'predom',
    fig: "ii°⁶ dalam A minor",
  },
  {
    kicker: '5.2', title: "Submediant", sub: "vi: pengganti tonik atau predominan lemah",
    body: `
      <p class="lede">Triad submediant, ${R('vi')} (${R('VI')} dalam minor), berkongsi dua not dengan tonik dan dua dengan subdominan. Ia boleh menggantikan tonik, atau diteruskan ke predominan sebagai predominan yang lebih lemah sendiri.</p>
      ${tbl(['chord', `in ${KEY('G')}`, "dikongsi dengan vi"], ['I', 'vi', 'IV'].map(rn => [R(rn), spell('G', rn), rn === 'vi' ? '–' : M.holds('G', rn).filter(n => M.holds('G', 'vi').includes(n)).map(n => sh(n + '4')).join(', ')]))}
      <p>Tempatnya yang biasa ialah antara tonik dan predominan, dengan bes turun mengikut ketiga, ${deg(1)}–${deg(6)}–${deg(4)}: ${prog(M.VI)}.</p>
      ${satb(M.VI, { label: "G major: I, vi, IV, V, I dalam empat suara" })}
      <p>Dari ${R('I')} ke ${R('vi')}, dua suara atas mengekalkan nada sepunya dan satu naik selangkah; dari ${R('vi')} ke ${R('IV')}, dua lagi bertahan. Dalam minor, ${R('VI')} ialah triad major pada ${deg(6)} yang diturunkan (${spell('a', 'VI')} dalam A minor) dan berfungsi dengan cara yang sama.</p>
      <p>Oleh sebab ${R('vi')} boleh didengar sebagai tonik, dominan yang menuju kepadanya dan bukan ${R('I')} kedengaran seperti kejutan: halaman seterusnya.</p>`,
    cam: { target: [ST.vi, 1.8, 0], az: -4, el: 6, dist: 40 }, lit: 'viProg', look: {}, scene: 'vi',
    fig: "I – vi – IV – V – I",
  },
  {
    kicker: '5.2', title: "Kemajuan yang mengelirukan", sub: "V ke vi dan bukan V ke I",
    body: `
      <p class="lede">Sesetengah kemajuan cukup tersendiri untuk diberi nama. Dalam <b>kemajuan mengelirukan</b>, dominan menuju ke kord selain tonik, hampir selalu submediant: ${R('V')}–${R('vi')} dalam major, ${R('V')}–${R('VI')} dalam minor.</p>
      ${satb(M.DECEPTIVE, { label: "D major: I, IV, V, vi dalam empat suara" })}
      <p>Bes, yang sepatutnya turun dari ${deg(5)} ke ${deg(1)}, naik selangkah ke ${deg(6)} (merah dalam rajah); kord bayangan ialah ${R('I')} yang dijangka oleh telinga. Suara atas bertindak seolah-olah tonik telah tiba:</p>
      <ul>
        <li>nada pemimpin naik ke ${deg(1)} (biru), dan ${deg(2)} turun ke ${deg(1)};</li>
        <li>suara yang tinggal bergerak turun, jadi <b>ketiga</b> ${R('vi')} (not tonik) digandakan;</li>
        <li>suara atas bergerak berlawanan dengan bes yang naik, yang mengelakkan kelima dan oktaf selari.</li>
      </ul>
      <p>Dalam minor, ketiga yang digandakan lebih penting: membawa nada pemimpin ke mana-mana selain naik ke tonik akan menghasilkan sela kedua lebihan.</p>
      ${satb(M.DECEPTIVE_MINOR, { label: "A minor: i, iv, V, VI dalam empat suara" })}`,
    cam: { target: [ST.deceptive + 0.6, 1.8, 0], az: -4, el: 6, dist: 42 }, lit: 'decProg', look: {}, scene: 'deceptive',
    fig: "V – vi, dan I yang tidak tiba",
  },
  {
    kicker: '5.3', title: "Kord ketujuh predominan", sub: "ii⁷ dan IV⁷: ketujuh yang disediakan dan turun",
    body: `
      <p class="lede">Ketujuh yang ditambah pada triad predominan tidak mengubah fungsinya. ${R('ii7')} dan balikan pertamanya ${R('ii65')} (dengan ${deg(4)} pada bes, seperti ${R('IV')} dan ${R('ii6')}) paling biasa; ${R('IV7')} juga wujud.</p>
      ${tbl(['chord', "dalam kunci major", "dalam kunci minor"], [['ii7', 'iiø7'], ['IV7', 'iv7']].map(([maj, min]) => [`${R(maj)} / ${R(min.replace('ø7', 'ø7'))}`, `${Q7('F', maj)}: ${spell('F', maj)} dalam F`, `${Q7('a', min)}: ${spell('a', min)} dalam A minor`]))}
      <p>Seperti kebanyakan kord ketujuh, <b>ketujuh kord diselesaikan turun selangkah</b>. Biasanya ia juga <b>disediakan</b>: nada yang sama berbunyi dalam suara yang sama dalam kord sebelumnya. Dalam contoh ini, F tenor ditahan dari ${R('I')} dan turun ke E dalam ${R('V')}.</p>
      ${satb(M.SEVENTH, { label: "F major: I, ii65, V, I dalam empat suara; F tenor ditahan, kemudian turun ke E" })}
      <p>Ketujuh juga boleh <b>ditahan</b>: dipegang dalam suara yang sama ke dalam kord seterusnya sebelum diselesaikan. Ini berlaku apabila ${R('ii7')} atau ${R('ii65')} bergerak ke enam-empat kadens, di mana ketujuh menjadi keempat di atas bes dan kemudian turun (5.6):</p>
      ${satb(M.RETAINED, { durs: ['h', 'h', 'h', 'h', 'w'], time: '4/4', under: ['I', 'ii65', 'V64', '5/3', 'I'], label: "C major: I, ii65, V enam-empat lima-tiga, I; C soprano ditahan, kemudian turun ke B" })}`,
    cam: { target: [ST.seventh, 1.8, 0], az: -4, el: 6, dist: 38 }, lit: 'sevProg', look: {}, scene: 'seventh',
    fig: "ii⁶₅: ketujuh ditahan, kemudian turun",
  },
  {
    kicker: '5.4', title: "Mediant", sub: "iii, jarang dalam major; III, major relatif dalam minor",
    body: `
      <p class="lede">Triad mediant jarang digunakan dalam kemajuan abad ke-18. Dalam major, ${R('iii')} (${spell('C', 'iii')} dalam C) berkongsi dua not dengan tonik dan dua dengan dominan, jadi ia tidak meninggalkan rumah dengan jelas dan tidak juga mendorong ke arahnya.</p>
      <p>Apabila ${R('iii')} muncul, ia biasanya mengharmonikan ${deg(7)} apabila soprano menurun dari ${deg(1)} ke ${deg(6)}, dan diteruskan ke ${R('IV')} atau ${R('vi')} (biru dalam rajah):</p>
      ${satb(M.MEDIANT, { label: "C major: I, iii, IV, V, I dalam empat suara" })}
      <p>Dalam minor, mediant lebih biasa. ${R('III')} ialah triad major pada ${deg(3)} yang diturunkan, dibina dengan ${deg(7)} natural (${spell('a', 'III')} dalam A minor, G natural, bukan G♯), dan ia ialah triad tonik <b>major relatif</b>. Frasa kunci minor yang bergerak ke ${R('III')} condong ke arah kunci itu.</p>
      ${satb(M.MEDIANT_MINOR, { label: "A minor: i, III, iv, V, i dalam empat suara" })}`,
    cam: { target: [ST.mediant, -0.6, 0], az: -4, el: 6, dist: 68 }, lit: 'iiiMajor', look: {}, scene: 'mediant',
    fig: "iii dalam C major; III dalam A minor",
  },
  {
    kicker: '5.5', title: "Kadens dan fungsi predominan", sub: "kadens plagal, Phrygian separuh, dan mengelirukan",
    body: `
      <p class="lede">Kadens autentik (${R('V')}–${R('I')}) dan kadens separuh (berakhir pada ${R('V')}) menutup frasa dengan dominan. Tiga lagi kadens melibatkan predominan atau menggantikan tonik.</p>
      <ul>
        <li><b>Kadens plagal</b>: ${R('IV')}–${R('I')} (${R('iv')}–${R('i')} dalam minor). Predominan terus ke tonik; ia sering mengikuti kadens autentik sebagai sambungan pendek.</li>
        <li><b>Kadens separuh Phrygian</b>: ${R('iv6')}–${R('V')}, <b>kunci minor sahaja</b>. Bes turun separuh nada, ${deg(6)} ke ${deg(5)}, manakala soprano sering naik ke ${deg(5)}, suara luar bergerak keluar dari keenam ke oktaf. Penurunan separuh nada pada bes mengingatkan kita kepada mod Phrygian, maka namanya.</li>
        <li><b>Kadens mengelirukan</b>: ${R('V')}–${R('vi')} (${R('V')}–${R('VI')}) pada pengakhiran frasa. Ia mengelak ${R('V')}–${R('I')} kadens autentik dengan meletakkan kord bukan tonik di tempat tonik sepatutnya berada, jadi frasa mesti diteruskan.</li>
      </ul>
      ${M.CADENCES.map(c => satb(c.p, { label: `kadens ${c.name} dalam ${KEY(c.p.key)}: ${c.p.chords.map(x => x.rn).join(', ')}` })).join(' ')}
      <p>Dalam peperiksaan, namakan kadens daripada dua kord terakhirnya: dengar bes. Turun satu kelima (atau naik satu keempat) ke tonik ialah autentik; ${deg(4)} ke ${deg(1)} ialah plagal; turun separuh nada ke ${deg(5)} dalam minor ialah Phrygian; naik selangkah dari ${deg(5)} ke ${deg(6)} ialah mengelirukan.</p>`,
    cam: { target: [ST.cadences, 1.8, 0], az: -4, el: 6, dist: 44 }, lit: 'cadences', look: {}, scene: 'cadences',
    fig: "Plagal, Phrygian separuh, mengelirukan",
  },
  {
    kicker: '5.6', title: "Enam-empat kadens", sub: "V⁶₄–⁵₃: gantungan berganda di atas dominan",
    body: `
      <p class="lede">Triad dalam balikan kedua, iaitu <b>kord enam-empat</b>, mempunyai kelimanya pada bes dan keempat di atasnya. Oleh sebab keempat itu disonan terhadap bes, kord enam-empat muncul dalam empat konteks sahaja: <b>kadens</b>, <b>pedal</b> (jiran), <b>laluan</b> dan <b>arpeggio</b>.</p>
      <p><b>Enam-empat kadens</b> datang sebelum dominan, sering pada kadens. Notanya ialah not triad tonik, tetapi ia tidak bertindak sebagai tonik: di atas not bes dominan sendiri, keenam dan keempatnya turun selangkah ke kelima dan ketiga ${R('V')}. Ia ialah hiasan bagi dominan, gantungan berganda.</p>
      ${satb(M.CAD64, { durs: ['h', 'h', 'h', 'h', 'w'], time: '4/4', under: ['I', 'IV', 'V64', '5/3', 'I'], label: "G major: I, IV, V enam-empat lima-tiga, I; bes D ditahan manakala B turun ke A dan G ke F kres" })}
      <p>Dalam ${KEY('G')}, di atas bes D yang ditahan: keenam, ${sh(M.SUSP[0].from)}, turun ke ${sh(M.SUSP[0].to)}; keempat, ${sh(M.SUSP[1].from)}, turun ke ${sh(M.SUSP[1].to)}. Maka labelnya, ${R('V')} dengan angka <sup>6</sup><sub>4</sub>–<sup>5</sup><sub>3</sub>: satu dominan yang suara atasnya bergerak.</p>
      <p>Ia terletak pada <b>denyut yang lebih kuat</b> daripada ${R('V')} yang diselesaikannya: di sini pada denyut 1, dengan ${R('V')} pada denyut 3.</p>`,
    cam: { target: [ST.cad64, 6.0, 0], az: -4, el: 6, dist: 44 }, lit: 'susp', look: {}, scene: 'cad64',
    fig: "Enam ke lima, empat ke tiga",
  },
  {
    kicker: '5.6', title: "Menulis enam-empat kadens", sub: "pendekatan, penggandaan, penyelesaian, bes berangka",
    body: `
      <p class="lede">Enam-empat kadens mengikuti predominan (${R('IV')}, ${R('ii6')}, ${R('ii65')}) dan diselesaikan kepada ${R('V')} atau ${R('V7')} di atas not bes yang sama.</p>
      <ul>
        <li><b>Gandakan bes</b>, ${deg(5)}, not yang ditahan ke dalam ${R('V')}.</li>
        <li><b>Keenam dan keempat di atas bes sentiasa diselesaikan turun selangkah</b>, ke kelima dan ketiga; suara yang menggandakan bes biasanya bertahan.</li>
        <li>Letakkan pada denyut yang lebih kuat daripada ${R('V')}.</li>
        <li>Dalam <b>bes berangka</b>, <sup>6</sup><sub>4</sub>–<sup>5</sup><sub>3</sub> di bawah satu not bes bermaksud tepat ini: 6 bergerak ke 5 dan 4 ke 3.</li>
      </ul>
      ${satb(M.RETAINED, { durs: ['h', 'h', 'h', 'h', 'w'], time: '4/4', under: ['I', 'ii65', 'V64', '5/3', 'I'], label: "C major: I, ii65, V enam-empat lima-tiga, I dalam empat suara" })}
      <p>Dari ${R('ii65')} ketujuh kord, C, boleh ditahan ke dalam enam-empat, di mana ia ialah keempat di atas G, dan kemudian turun ke B bersama penyelesaian yang lain (merah dalam rajah). Ketujuh masih diselesaikan turun selangkah; ia hanya ditangguhkan.</p>
      <p>Kesilapan biasa: enam-empat pada denyut lemah diikuti ${R('V')} pada denyut kuat; keempat bergerak naik dan bukan turun; dan menganggap enam-empat sebagai tonik, diteruskan ke ${R('IV')} atau ${R('vi')} dan bukan ke ${R('V')}.</p>`,
    cam: { target: [ST.cad64, -5.4, 0], az: -4, el: 6, dist: 44 }, lit: 'retained', look: {}, scene: 'cad64',
    fig: "ii⁶₅ ke dalam V⁶₄–⁵₃",
  },
  {
    kicker: '5.7', title: "Enam-empat laluan", sub: "mengharmonikan nada laluan pada bes",
    body: `
      <p class="lede"><b>Enam-empat laluan</b> mengharmonikan not tengah serpihan skala tiga not pada bes, menaik atau menurun: not bes ialah nada laluan, dan kord enam-empat dibina di atasnya.</p>
      ${satb(M.PASSING, { durs: ['h', 'q', 'h.'], time: '3/4', label: "C major: I, V enam-empat, I6; bes naik C, D, E" })}
      <p>Dalam ${prog(M.PASSING)} bes mendaki ${M.PASSING.chords.map(c => sh(c.n[3])).join('–')} di bawah tonik yang bertukar balikan; ${R('V64')} (${spell('C', 'V')}) mengisi jurang. Sebaliknya, ${R('I6')}–${R('V64')}–${R('I')}, menurun.</p>
      <ul>
        <li>Ia jatuh pada <b>denyut lemah</b>.</li>
        <li><b>Gandakan kelima</b> kord itu: bes.</li>
        <li><b>Semua suara bergerak selangkah</b> (atau menahan nada sepunya).</li>
      </ul>
      <p>Nada laluan bes yang sama boleh diharmonikan dengan ${R('viio6')} sebaliknya: ${R('I')}–${R('viio6')}–${R('I6')}.</p>`,
    cam: { target: [ST.passing, 1.8, 0], az: -4, el: 6, dist: 32 }, lit: 'passing', look: {}, scene: 'passing',
    fig: "Enam-empat di atas bes laluan",
  },
  {
    kicker: '5.7', title: "Enam-empat pedal", sub: "gerakan jiran di atas bes yang ditahan",
    body: `
      <p class="lede">Dalam <b>enam-empat</b> <b>pedal</b> (atau <b>jiran</b>), bes kekal di tempatnya manakala ketiga dan kelima triad kedudukan akar naik selangkah ke jiran atas masing-masing dan kembali.</p>
      ${satb(M.PEDAL, { durs: ['q', 'q', 'h'], time: '4/4', label: "C major: I, IV enam-empat, I di atas C yang ditahan" })}
      <p>Di atas tonik C, E naik ke F dan G ke A, menghasilkan ${R('IV64')} (${spell('C', 'IV')} dengan C pada bes), kemudian kedua-duanya turun kembali. Di atas bes dominan, gerakan yang sama menghasilkan ${R('V')}–${R('I64')}–${R('V')}.</p>
      <ul>
        <li>Enam-empat biasanya jatuh pada <b>denyut lemah</b>, antara dua pernyataan kord yang sama.</li>
        <li>Bes ditahan (titik pedal), dan digandakan dalam enam-empat.</li>
        <li>Hanya dua suara jiran yang bergerak; suara atas yang lain bertahan.</li>
      </ul>`,
    cam: { target: [ST.pedal, 1.8, 0], az: -4, el: 6, dist: 32 }, lit: 'pedal', look: {}, scene: 'pedal',
    fig: "Jiran di atas pedal",
  },
  {
    kicker: '5.7', title: "Enam-empat arpeggio", sub: "bes mengarpeggio satu kord",
    body: `
      <p class="lede"><b>Enam-empat arpeggio</b> ialah hasil sampingan bes yang menggariskan triad manakala suara atas bertahan: apabila bes sampai ke kelima, kord berada dalam balikan kedua seketika, tetapi tiada harmoni baharu yang tiba.</p>
      ${satb(M.ARPEG, { durs: ['q', 'q', 'q', 'q'], time: '4/4', label: "C major: I, I6, I enam-empat, I; bes mengarpeggio C, E, G" })}
      <p>Bes boleh mengarpeggio seluruh triad, seperti di atas, atau berselang antara akar dan kelima, seperti dalam iringan waltz atau perarakan:</p>
      ${score({ key: 'C', time: '3/4', staves: [{ clef: 'treble', voices: [{ notes: "rq [E4 G4 C5]q [E4 G4 C5]q | rq [E4 G4 C5]q [E4 G4 C5]q | rq [F4 G4 B4]q [F4 G4 B4]q | rq [E4 G4 C5]h" }] }, { clef: 'bass', voices: [{ notes: "C3q rq rq | G2q rq rq | G2q rq rq | C3q rh" }] }], under: ['I', '', '', 'I64', '', '', 'V7', '', '', 'I'], play: true, bpm: 132, label: "Waltz: bes berselang antara C dan G di bawah kord C major, kemudian V7 ke I" })}
      <p>Empat kord enam-empat, bersebelahan:</p>
      ${tbl(['type', 'bass', 'beat', "suara atas"], [['cadential', "ditahan ke dalam V (5̂)", 'strong', "6 dan 4 turun ke 5 dan 3"], ['passing', "nada laluan (selangkah, selangkah)", 'weak', "selangkah; kelima digandakan"], ["pedal (jiran)", 'held', 'weak', "jiran atas dan kembali"], ['arpeggiated', "lompatan dalam satu kord", 'any', 'hold']].map(r => [`<b>${r[0]}</b>`, r[1].replace('5̂', deg(5)), r[2], r[3]]))}`,
    cam: { target: [ST.arpeggiated, 1.8, 0], az: -4, el: 6, dist: 34 }, lit: 'arpeggiated', look: {}, scene: 'arpeggiated',
    fig: "Satu kord, besnya diarpeggio",
  },
];

// the chord sounding in a scene's progression, for the plates
const nowIn = (s, key, p, from = 0, span = 0.75) => { const k = M.colAt(s, key, p.chords.length, from, span).k; return k >= 0 ? p.chords[k] : null; };
const nowFacts = (s, key, p, from, span) => { const c = nowIn(s, key, p, from, span); return c ? [['now', R(c.rn)], ["not (S A T B)", c.n.map(sh).join(' ')], ['function', /64$/.test(c.rn) ? "enam-empat: hiasan" : fnOf(c.rn.replace(/\d+$/, '')) ?? '–']] : [['now', 'rest']]; };
const progFacts = p => [['key', KEY(p.key)], ['progression', prog(p)], ["kesilapan pimpinan suara", `${M.errors(p).length}`]];
export const PLATES = {
  map: { text: "Kord C major mengikut fungsi. Kord tonik ialah rumah; kord predominan membawa pergi dan menuju ke dominan; kord dominan membawa kembali ke tonik. vi terletak dalam lajur tonik tetapi boleh diteruskan sebagai predominan lemah; iii jarang digunakan. Frasa bergerak dari kiri ke kanan, berakhir pada I, atau pada vi dalam kemajuan mengelirukan.", facts: s => { const a = M.phraseAt(s); return [['phrase', a.p.name], ['now', a.j >= 0 ? R(a.p.path[a.j][1]) : 'rest'], ['notes', a.j >= 0 ? T.roman(M.MAP_KEY, a.p.path[a.j][1]).names.map(n => sh(n + '4')).join(' ') : '–']]; } },
  flow: { text: "Urutan fungsi yang biasa: tonik, predominan, dominan, tonik. Bergerak dalam satu lajur tidak mengapa; berundur dari dominan ke predominan (retrogresi) dielakkan dalam gaya abad ke-18.", facts: () => [['order', "T → PD → D → T"], ['avoided', "D → PD"]] },
  pdMajor: { text: "Dua predominan berturut-turut: IV, kemudian ii⁶ di atas bes F yang sama (hanya soprano bergerak, C ke D), kemudian V dan I. Dalam ii⁶ bes, iaitu ketiga kord, digandakan.", facts: s => [...nowFacts(s, 'predom', M.PREDOM, 0, 0.375), ...progFacts(M.PREDOM)] },
  pdMinor: { text: "ii°⁶ dalam A minor: B D F di atas D, ketiganya digandakan. F alto, 6̂, turun separuh nada ke E dalam V.", facts: s => [...nowFacts(s, 'predom', M.PREDOM_MINOR, 0.5, 0.375), ...progFacts(M.PREDOM_MINOR)] },
  viProg: { text: "I – vi – IV – V – I dalam G major. Bes turun mengikut ketiga dari G ke E ke C; pada setiap langkah dua suara atas mengekalkan nada sepunya.", facts: s => [...nowFacts(s, 'vi', M.VI), ...progFacts(M.VI)] },
  decProg: { text: "Kemajuan mengelirukan. V menuju ke vi: bes naik selangkah dan bukan turun satu kelima; nada pemimpin masih naik ke tonik, dan ketiga vi, D, digandakan. Bayangannya ialah I yang dijangka.", facts: s => [...nowFacts(s, 'deceptive', M.DECEPTIVE), ["digandakan dalam vi", sh(M.DECEPTIVE.chords[3].n[0]) + " (ketiga)"]] },
  sevProg: { text: "ii⁶₅ dalam F major: G B♭ D F di atas B♭. Ketujuh, F, disediakan dalam tenor (ditahan dari I) dan diselesaikan turun selangkah ke E dalam V.", facts: s => [...nowFacts(s, 'seventh', M.SEVENTH), ['seventh', `${sh(M.SEVENTH.chords[1].n[M.SEV_VOICE])} → ${sh(M.SEVENTH.chords[2].n[M.SEV_VOICE])}`], ['quality', Q7('F', 'ii7')]] },
  iiiMajor: { text: "iii mengharmonikan nada pemimpin apabila soprano menurun C, B, A; ia diteruskan ke IV. Jarang dalam gaya abad ke-18.", facts: s => [...nowFacts(s, 'mediant', M.MEDIANT, 0, 0.375), ['iii', spell('C', 'iii')]] },
  iiiMinor: { text: "III dalam A minor ialah C major: tonik major relatif, dibina dengan 7̂ natural (G, bukan G♯).", facts: s => [...nowFacts(s, 'mediant', M.MEDIANT_MINOR, 0.5, 0.375), ['III', spell('a', 'III')], ["major relatif", KEY(T.relative('a'))]] },
  cadences: { text: "Tiga kadens: plagal IV–I dalam C major; Phrygian separuh iv⁶–V dalam A minor (bes F ke E, separuh nada, dalam merah); mengelirukan V–vi dalam C major (bes G naik ke A, dalam biru).", facts: s => { const all = M.CADENCES.flatMap(c => c.p.chords.map(x => ({ ...x, name: c.name }))), k = M.colAt(s, 'cadences', all.length).k; return [['now', k >= 0 ? `${R(all[k].rn)} (${all[k].name})` : 'rest'], ...M.CADENCES.map(c => [c.name, prog(c.p)])]; } },
  cad64: { text: "I – IV – V⁶₄–⁵₃ – I dalam G major. Not enam-empat ialah G, B dan D, triad tonik, tetapi di atas D ia bertindak sebagai dominan berhias.", facts: s => [...nowFacts(s, 'cad64', M.CAD64, 0, 0.375), ...progFacts(M.CAD64)] },
  susp: { text: "Gantungan berganda: di atas bes D yang ditahan, keenam (B) turun ke kelima (A) dan keempat (G) ke ketiga (F♯). Kedua-duanya diselesaikan turun selangkah.", facts: () => [...M.SUSP.map(x => [`${x.fig} → ${x.res}`, `${sh(x.from)} → ${sh(x.to)}`]), ['bass', `${sh(M.CAD64.chords[M.CAD].n[3])}, ditahan dan digandakan`]] },
  retained: { text: "ii⁶₅ ke dalam enam-empat kadens dalam C major: C soprano, ketujuh ii⁶₅, ditahan sebagai keempat di atas G dan kemudian turun ke B.", facts: s => [...nowFacts(s, 'cad64', M.RETAINED, 0.5, 0.375), ...progFacts(M.RETAINED)] },
  passing: { text: "Enam-empat laluan: I – V⁶₄ – I⁶. Bes melalui C–D–E; enam-empat berada pada nada laluan, kelimanya (D) digandakan, setiap suara selangkah atau bertahan.", facts: s => [...nowFacts(s, 'passing', M.PASSING), ['bass', M.PASSING.chords.map(c => sh(c.n[3])).join(' – ')]] },
  pedal: { text: "Enam-empat pedal: I – IV⁶₄ – I di atas C yang ditahan. E dan G naik selangkah ke F dan A dan kembali.", facts: s => [...nowFacts(s, 'pedal', M.PEDAL), ['bass', `${sh(M.PEDAL.chords[0].n[3])}, ditahan`]] },
  arpeggiated: { text: "Enam-empat arpeggio: satu kord tonik, besnya melompat C–E–G manakala suara atas bertahan. Enam-empat hanyalah saat bes sampai ke G.", facts: s => [...nowFacts(s, 'arpeggiated', M.ARPEG), ['bass', M.ARPEG.chords.map(c => sh(c.n[3])).join(' – ')]] },
};
