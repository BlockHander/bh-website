// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every hue and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const names = is => is.map(i => M.HUES[i]).join(', ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Teori warna", sub: "roda, nilai, skema dan suhu",
    body: `
      <p class="lede"><b>Roda warna</b> meletakkan rona dalam bulatan, mengikut susunan pelangi, supaya anda dapat melihat bagaimana ia berkaitan.</p>
      <p>Ini ialah roda pelukis yang berisi ${M.N} rona. Tiga <b>warna primer</b>nya ialah ${names(M.PRIMARY)}: anda tidak boleh mencampurnya daripada cat lain, tetapi anda boleh mencampur hampir setiap rona lain daripadanya.</p>
      <p>Teori warna ialah satu set alat untuk memilih warna dengan sengaja: yang mana boleh bercampur, yang mana bertembung, yang mana terasa tenang, dan yang mana melompat ke hadapan.</p>`,
    cam: cam('open', 42, { dy: 2.6, el: 8 }), lit: 'primaries', look: {}, scene: 'open',
    fig: "Roda warna dua belas rona",
  },
  {
    kicker: '2.1', title: "Primer, sekunder dan tertier", sub: "apa bercampur menjadi apa",
    body: `
      <p class="lede">Campurkan dua warna primer dan anda mendapat <b>warna sekunder</b>, di tengah-tengah antara keduanya pada roda.</p>
      ${tbl(['mix', 'makes'], M.MIXES.map(([a, b, c]) => [`${M.HUES[a]} + ${M.HUES[b]}`, M.HUES[c]]))}
      <p>Campurkan warna primer dengan warna sekunder di sebelahnya dan anda mendapat <b>warna tertier</b>. Namanya meletakkan warna primer dahulu: ${names(M.TERTIARY)}.</p>
      <p>Itu menjadikan ${M.PRIMARY.length} primer, ${M.SECONDARY.length} sekunder dan ${M.TERTIARY.length} tertier: ${M.N} rona kesemuanya.</p>
      <p>Cat bercampur secara berbeza daripada cahaya. Skrin mencampur cahaya daripada merah, hijau dan biru; pencetak menggunakan dakwat sian, magenta dan kuning. Roda merah, kuning dan biru pelukis ialah roda yang digunakan untuk mencampur cat di bilik seni.</p>`,
    cam: cam('mix', 40, { dy: 0.8 }), lit: 'mixed', look: {}, scene: 'mix',
    fig: "Dua warna primer menghasilkan warna sekunder",
  },
  {
    kicker: '2.2', title: "Nilai: tint, shade dan ton", sub: "lebih cerah, lebih gelap, lebih kusam",
    body: `
      <p class="lede">Setiap warna juga mempunyai <b>nilai</b>: betapa cerah atau gelapnya.</p>
      <ul class="rules"><li><b>Tint:</b> rona ditambah putih. Merah jambu ialah tint merah.</li><li><b>Shade:</b> rona ditambah hitam. Merah hati ialah shade merah.</li><li><b>Ton:</b> rona ditambah kelabu. Ia lebih kusam dan lebih tenang.</li></ul>
      <p>Rajah ini menambah ${M.LEVELS.map(x => `${x * 100}%`).join(', ')} putih, hitam atau kelabu kepada merah.</p>
      <p>Rona tulen juga mempunyai nilai yang berbeza. Pada roda, ${M.HUES[M.LIGHTEST]} paling cerah dan ${M.HUES[M.DARKEST]} paling gelap. Ambil gambar sebuah lukisan dalam hitam putih dan anda hanya nampak nilainya.</p>`,
    cam: cam('value', 44, { dy: 2.4 }), lit: 'tints', look: {}, scene: 'value',
    fig: "Tint, shade dan ton merah",
  },
  {
    kicker: '2.3', title: "Skema warna", sub: "rancangan untuk warna yang sesuai bersama",
    body: `
      <p class="lede"><b>Skema warna</b> ialah rancangan untuk memilih warna daripada roda. Rajah ini bermula daripada ${M.HUES[M.BASE]} setiap kali.</p>
      ${tbl(['scheme', "apa yang dipilihnya", `from ${M.HUES[M.BASE]}`], M.SCHEMES.map(([n, d, f]) => [n, d, names(f(M.BASE))]))}
      <p>Warna <b>pelengkap</b> terletak bertentangan antara satu sama lain. Bersebelahan, ia menjadikan satu sama lain kelihatan lebih terang, itulah sebabnya pasukan sukan dan papan tanda menggunakannya. Dicampur bersama, ia saling membatalkan menjadi perang atau kelabu yang kusam.</p>
      <p>Warna <b>analogus</b> terasa tenang dan semula jadi, seperti matahari terbenam atau hutan. Skema <b>monokromatik</b> ialah yang paling bersatu.</p>`,
    cam: cam('schemes', 42, { dy: 2.2, el: 8 }), lit: 'picked', look: {}, scene: 'schemes',
    fig: "Lima skema daripada merah",
  },
  {
    kicker: '2.4', title: "Panas dan sejuk", sub: "suhu warna, suasana dan kedalaman",
    body: `
      <p class="lede">Separuh roda terasa <b>panas</b>, seperti api dan matahari: ${names(M.WARM)}. Separuh lagi terasa <b>sejuk</b>, seperti air dan teduhan: ${names(M.COOL)}.</p>
      <p>Warna panas kelihatan datang ke <b>hadapan</b>; warna sejuk kelihatan tenggelam ke <b>belakang</b>. Pelukis landskap menggunakan ini: bukit yang jauh dilukis lebih kebiruan, dan bangsal merah yang panas melompat keluar daripada padang hijau.</p>
      <p>Suhu juga menentukan suasana. Warna panas terasa bertenaga atau marah; warna sejuk terasa tenang atau sedih. ${M.HUES[5][0].toUpperCase() + M.HUES[5].slice(1)} dan ${M.HUES[11]} terletak di antara dan boleh condong ke mana-mana.</p>`,
    cam: cam('temp', 42, { dy: 2.4, az: 28, el: 10 }), lit: 'warm', look: {}, scene: 'temp',
    fig: "Panas ke hadapan, sejuk ke belakang",
  },
];

export const PLATES = {
  primaries: { text: "Tiga warna primer cat. Ia terletak sama jarak mengelilingi roda.", facts: () => [['hues', names(M.PRIMARY)], ['spacing', `setiap ${M.N / 3} rona`]] },
  secondaries: { text: "Setiap warna sekunder terletak di tengah-tengah antara dua warna primer, dan dicampur daripadanya.", facts: () => M.MIXES.map(([a, b, c]) => [M.HUES[c], `${M.HUES[a]} + ${M.HUES[b]}`]) },
  tertiaries: { text: "Enam warna tertier: warna primer dan warna sekunder yang berjiran, dinamakan dengan warna primer dahulu.", facts: () => [['count', `${M.TERTIARY.length}`], ['example', M.HUES[1]]] },
  paints: { text: "Dua cat primer, hampir dicampurkan.", facts: s => { const [a, b] = M.MIXES[M.mixAt(s).k]; return [['paints', `${M.HUES[a]} and ${M.HUES[b]}`]]; } },
  mixed: { text: "Campurannya: warna sekunder di antara keduanya pada roda.", facts: s => { const [, , c] = M.MIXES[M.mixAt(s).k]; return [['makes', M.HUES[c]], ['kind', 'secondary']]; } },
  pure: { text: "Merah, terus dari tiub.", facts: () => [['added', 'nothing']] },
  tints: { text: "Tint: merah dengan putih ditambah. Nilainya lebih cerah.", facts: () => M.LEVELS.map(o => [`${o * 100}% putih`, 'tint']) },
  shades: { text: "Shade: merah dengan hitam ditambah. Nilainya lebih gelap.", facts: () => M.LEVELS.map(o => [`${o * 100}% hitam`, 'shade']) },
  tones: { text: "Ton: merah dengan kelabu ditambah. Lebih kusam, dengan nilai berubah lebih sedikit.", facts: () => M.LEVELS.map(o => [`${o * 100}% kelabu`, 'tone']) },
  wheel2: { text: "Roda dua belas rona, digunakan untuk memilih skema.", facts: () => [['hues', `${M.N}`], ["bermula daripada", M.HUES[M.BASE]]] },
  picked: { text: "Rona yang dipilih oleh skema itu.", facts: s => { const [n, , f] = M.SCHEMES[M.schemeAt(s).k]; return [['scheme', n], ['hues', names(f(M.BASE))]]; } },
  warm: { text: "Separuh roda yang panas: ia kelihatan datang ke arah anda.", facts: () => [['hues', names(M.WARM)]] },
  cool: { text: "Separuh yang sejuk: ia kelihatan tenggelam menjauh.", facts: () => [['hues', names(M.COOL)]] },
  between: { text: "Dua rona di sempadan antara panas dan sejuk.", facts: () => [['hues', `${M.HUES[5]}, ${M.HUES[11]}`]] },
};
