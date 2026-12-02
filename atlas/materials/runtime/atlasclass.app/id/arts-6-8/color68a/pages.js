// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every hue and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const names = is => is.map(i => M.HUES[i]).join(', ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Teori warna", sub: "roda warna, nilai, skema, dan suhu warna",
    body: `
      <p class="lede"><b>Roda warna</b> menempatkan rona dalam lingkaran, dengan urutan seperti pelangi, sehingga kamu bisa melihat hubungan di antaranya.</p>
      <p>Ini adalah roda pelukis dengan ${M.N} rona. Tiga <b>warna primer</b>-nya adalah ${names(M.PRIMARY)}: kamu tidak bisa mencampurnya dari cat lain, tetapi dari ketiganya kamu bisa mencampur hampir setiap rona lain.</p>
      <p>Teori warna adalah seperangkat alat untuk memilih warna dengan sengaja: mana yang bisa dicampur, mana yang bertabrakan, mana yang terasa tenang, dan mana yang melompat ke depan.</p>`,
    cam: cam('open', 42, { dy: 2.6, el: 8 }), lit: 'primaries', look: {}, scene: 'open',
    fig: "Roda warna dua belas rona",
  },
  {
    kicker: '2.1', title: "Primer, sekunder, dan tersier", sub: "apa dicampur dengan apa",
    body: `
      <p class="lede">Campurkan dua warna primer dan kamu mendapat <b>warna sekunder</b>, tepat di tengah keduanya pada roda.</p>
      ${tbl(['mix', 'makes'], M.MIXES.map(([a, b, c]) => [`${M.HUES[a]} + ${M.HUES[b]}`, M.HUES[c]]))}
      <p>Campurkan satu warna primer dengan warna sekunder di sampingnya dan kamu mendapat <b>warna tersier</b>. Namanya menyebut warna primer lebih dulu: ${names(M.TERTIARY)}.</p>
      <p>Jadi ada ${M.PRIMARY.length} warna primer, ${M.SECONDARY.length} warna sekunder, dan ${M.TERTIARY.length} warna tersier: ${M.N} rona semuanya.</p>
      <p>Cat dicampur dengan cara yang berbeda dari cahaya. Layar mencampur cahaya dari merah, hijau, dan biru; mesin cetak memakai tinta sian, magenta, dan kuning. Roda merah, kuning, dan biru milik pelukis adalah roda yang dipakai untuk mencampur cat di ruang seni.</p>`,
    cam: cam('mix', 40, { dy: 0.8 }), lit: 'mixed', look: {}, scene: 'mix',
    fig: "Dua warna primer membentuk satu warna sekunder",
  },
  {
    kicker: '2.2', title: "Nilai: tint, shade, dan tone", sub: "lebih terang, lebih gelap, lebih kusam",
    body: `
      <p class="lede">Setiap warna juga punya <b>nilai</b>: seberapa terang atau gelapnya.</p>
      <ul class="rules"><li><b>Tint:</b> rona ditambah putih. Merah muda adalah tint dari merah.</li><li><b>Shade:</b> rona ditambah hitam. Merah marun adalah shade dari merah.</li><li><b>Tone:</b> rona ditambah abu-abu. Warnanya lebih kusam dan lebih tenang.</li></ul>
      <p>Gambar ini menambahkan ${M.LEVELS.map(x => `${x * 100}%`).join(', ')} putih, hitam, atau abu-abu ke merah.</p>
      <p>Rona murni juga punya nilai yang berbeda. Pada roda, ${M.HUES[M.LIGHTEST]} adalah yang paling terang dan ${M.HUES[M.DARKEST]} yang paling gelap. Foto sebuah lukisan dalam hitam putih dan kamu hanya melihat nilai-nilainya.</p>`,
    cam: cam('value', 44, { dy: 2.4 }), lit: 'tints', look: {}, scene: 'value',
    fig: "Tint, shade, dan tone dari merah",
  },
  {
    kicker: '2.3', title: "Skema warna", sub: "rencana untuk menentukan warna mana yang cocok bersama",
    body: `
      <p class="lede"><b>Skema warna</b> adalah rencana untuk memilih warna dari roda. Gambar ini setiap kali mulai dari ${M.HUES[M.BASE]}.</p>
      ${tbl(['scheme', "apa yang dipilihnya", `from ${M.HUES[M.BASE]}`], M.SCHEMES.map(([n, d, f]) => [n, d, names(f(M.BASE))]))}
      <p>Warna <b>komplementer</b> berseberangan. Berdampingan, keduanya membuat satu sama lain tampak lebih cerah, itulah sebabnya tim olahraga dan rambu memakainya. Kalau dicampur, keduanya saling meniadakan menjadi cokelat atau abu-abu yang kusam.</p>
      <p>Warna <b>analogus</b> terasa tenang dan alami, seperti matahari terbenam atau hutan. Skema <b>monokromatik</b> adalah yang paling menyatu dari semuanya.</p>`,
    cam: cam('schemes', 42, { dy: 2.2, el: 8 }), lit: 'picked', look: {}, scene: 'schemes',
    fig: "Lima skema dari merah",
  },
  {
    kicker: '2.4', title: "Hangat dan dingin", sub: "suhu warna, suasana, dan kedalaman",
    body: `
      <p class="lede">Separuh roda terasa <b>hangat</b>, seperti api dan matahari: ${names(M.WARM)}. Separuh lainnya terasa <b>dingin</b>, seperti air dan keteduhan: ${names(M.COOL)}.</p>
      <p>Warna hangat tampak maju ke <b>depan</b>; warna dingin tampak tenggelam ke <b>belakang</b>. Pelukis pemandangan memakai hal ini: bukit yang jauh dilukis lebih biru, dan lumbung merah yang hangat melompat keluar dari ladang hijau.</p>
      <p>Suhu warna juga menentukan suasana. Warna hangat terasa penuh energi atau marah; warna dingin terasa tenang atau sedih. ${M.HUES[5][0].toUpperCase() + M.HUES[5].slice(1)} dan ${M.HUES[11]} berada di antaranya dan dapat condong ke salah satu sisi.</p>`,
    cam: cam('temp', 42, { dy: 2.4, az: 28, el: 10 }), lit: 'warm', look: {}, scene: 'temp',
    fig: "Hangat maju, dingin mundur",
  },
];

export const PLATES = {
  primaries: { text: "Tiga warna primer cat. Letaknya berjarak sama di sekeliling roda.", facts: () => [['hues', names(M.PRIMARY)], ['spacing', `setiap ${M.N / 3} rona`]] },
  secondaries: { text: "Setiap warna sekunder berada di tengah-tengah dua warna primer, dan dicampur dari keduanya.", facts: () => M.MIXES.map(([a, b, c]) => [M.HUES[c], `${M.HUES[a]} + ${M.HUES[b]}`]) },
  tertiaries: { text: "Enam warna tersier: sebuah warna primer dan warna sekunder di sampingnya, dinamai dengan warna primer lebih dulu.", facts: () => [['count', `${M.TERTIARY.length}`], ['example', M.HUES[1]]] },
  paints: { text: "Dua cat primer, siap dicampur.", facts: s => { const [a, b] = M.MIXES[M.mixAt(s).k]; return [['paints', `${M.HUES[a]} and ${M.HUES[b]}`]]; } },
  mixed: { text: "Campurannya: warna sekunder di antara keduanya pada roda.", facts: s => { const [, , c] = M.MIXES[M.mixAt(s).k]; return [['makes', M.HUES[c]], ['kind', 'secondary']]; } },
  pure: { text: "Merah, langsung dari tabung.", facts: () => [['added', 'nothing']] },
  tints: { text: "Tint: merah dengan tambahan putih. Nilainya lebih terang.", facts: () => M.LEVELS.map(o => [`${o * 100}% putih`, 'tint']) },
  shades: { text: "Shade: merah dengan tambahan hitam. Nilainya lebih gelap.", facts: () => M.LEVELS.map(o => [`${o * 100}% hitam`, 'shade']) },
  tones: { text: "Tone: merah dengan tambahan abu-abu. Lebih kusam, dengan perubahan nilai yang lebih kecil.", facts: () => M.LEVELS.map(o => [`${o * 100}% abu-abu`, 'tone']) },
  wheel2: { text: "Roda dua belas rona, dipakai untuk memilih skema.", facts: () => [['hues', `${M.N}`], ["mulai dari", M.HUES[M.BASE]]] },
  picked: { text: "Rona yang dipilih skema ini.", facts: s => { const [n, , f] = M.SCHEMES[M.schemeAt(s).k]; return [['scheme', n], ['hues', names(f(M.BASE))]]; } },
  warm: { text: "Separuh roda yang hangat: tampak datang ke arahmu.", facts: () => [['hues', names(M.WARM)]] },
  cool: { text: "Separuh yang dingin: tampak tenggelam menjauh.", facts: () => [['hues', names(M.COOL)]] },
  between: { text: "Dua rona di perbatasan antara hangat dan dingin.", facts: () => [['hues', `${M.HUES[5]}, ${M.HUES[11]}`]] },
};
