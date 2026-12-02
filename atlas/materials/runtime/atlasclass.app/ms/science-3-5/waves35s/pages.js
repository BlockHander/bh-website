// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = s => s.split('').join(' ').replace(/\./g, '•').replace(/-/g, '–');

export const PAGES = [
  {
    kicker: "Bab 5", title: "Gelombang dan maklumat", sub: "riak, corak dan kod",
    body: `
      <p class="lede"><b>Gelombang</b> ialah corak yang bergerak. Gelombang membawa tenaga dari satu tempat ke tempat lain, dan corak boleh membawa mesej.</p>
      <p>Dalam rajah, gelombang bergerak merentasi air dari kiri ke kanan. Pelampung merah menunggangnya: naik melepasi setiap puncak, turun ke dalam setiap lembangan.</p>`,
    cam: { target: [ST.wave, 0.2, 0], az: -18, el: 22, dist: 34 }, lit: 'water1', look: {}, scene: 'wave',
    fig: "Gelombang di atas air",
  },
  {
    kicker: "5.1 · Gred 4", title: "Bahagian gelombang", sub: "puncak, lembangan, amplitud dan panjang gelombang",
    body: `
      <p class="lede">Gelombang air mempunyai corak tempat tinggi dan rendah yang sekata.</p>
      <ul class="rules">
        <li><b>Puncak</b> ialah titik tinggi. <b>Lembangan</b> ialah titik rendah.</li>
        <li><b>Amplitud</b> ialah ketinggian puncak di atas aras air yang tenang. Di sini ia ${M.AMP} m (saiz rekaan).</li>
        <li><b>Panjang gelombang</b> ialah jarak dari satu puncak ke puncak seterusnya. Di sini ia ${M.LAMBDA} m.</li>
      </ul>
      <p>Satu puncak baharu sampai ke pelampung setiap ${M.PERIOD} saat. Dalam ${M.RUN} saat, ${M.CRESTS} puncak melepasinya.</p>`,
    cam: { target: [ST.wave, 0.6, 0], az: 0, el: 10, dist: 32 }, lit: 'amp1', look: {}, scene: 'wave',
    fig: "Amplitud dan panjang gelombang",
  },
  {
    kicker: "5.2 · Gred 4", title: "Gelombang menggerakkan benda", sub: "tenaga bergerak; air kekal di tempatnya",
    body: `
      <p class="lede">Perhatikan pelampung merah. Ia terhayun naik dan turun, tetapi kekal di tempat yang sama.</p>
      <p>Gelombang bergerak merentasi air, tetapi air itu sendiri tidak bergerak bersamanya. Apa yang dibawa oleh gelombang ialah <b>tenaga</b>. Tenaga itu mengangkat pelampung ke atas dan membiarkannya jatuh semula.</p>
      <p>Gelombang yang sampai ke pantai boleh menggerakkan pasir dan menjatuhkan benda. Itulah tenaga yang dibawanya dari jauh.</p>`,
    cam: { target: [ST.wave, 0.4, 1], az: -30, el: 14, dist: 26 }, lit: 'float1', look: {}, scene: 'wave',
    fig: "Pelampung terhayun di tempatnya",
  },
  {
    kicker: '5.3 · Grade 4', title: "Gelombang lebih besar, tenaga lebih banyak", sub: "amplitud, dan bunyi sebagai gelombang",
    body: `
      <p class="lede">Gelombang yang amplitudnya lebih besar membawa lebih banyak tenaga.</p>
      <p>Dua gelombang dalam rajah mempunyai panjang gelombang yang sama. Amplitud gelombang besar ialah ${M.BIG} m, ${M.TIMES} kali amplitud gelombang kecil iaitu ${M.SMALL} m (saiz rekaan). Ia mengangkat pelampungnya ${M.TIMES} kali lebih tinggi.</p>
      <p><b>Bunyi</b> juga gelombang. Kulit gendang <b>bergetar</b>, bergerak ke depan dan ke belakang dengan sangat laju. Ia menolak udara, dan gelombang bergerak melalui udara ke telinga anda. Pukul gendang lebih kuat, dan getaran yang lebih besar menghasilkan bunyi yang lebih kuat.</p>`,
    cam: { target: [ST.compare + 1, 0, 0], az: -20, el: 26, dist: 32 }, lit: 'big3', look: {}, scene: 'compare',
    fig: "Gelombang kecil dan gelombang besar",
  },
  {
    kicker: '5.4 · Grade 4', title: "Corak membawa mesej", sub: "Kod Morse",
    body: `
      <p class="lede">Satu corak boleh membawa mesej. Dalam <b>kod Morse</b>, setiap huruf ialah corak isyarat pendek (titik) dan isyarat panjang (sengkang).</p>
      ${rows(['letter', 'code'], ['S', 'O', 'E', 'T'].map(l => [l, code(M.MORSE[l])]))}
      <p>Lampu itu berkelip <b>${M.WORD}</b>, panggilan minta tolong: ${M.marks.map(code).join('  ')}. Satu sengkang berlangsung ${M.DASH} kali lebih lama daripada satu titik, dan jeda yang lebih panjang terdapat di antara huruf.</p>
      <p>Corak yang sama boleh dihantar dengan bunyi, seperti bunyi bip atau paluan gendang, atau dengan cahaya, seperti kelipan daripada sebuah kapal.</p>`,
    cam: { target: [ST.morse, 1.1, 0], az: 0, el: 22, dist: 28 }, lit: 'code4', look: {}, scene: 'morse',
    fig: "SOS dalam kelipan",
  },
  {
    kicker: '5.5 · Grade 4', title: "Kod 1 dan 0", sub: "cara komputer menghantar gambar",
    body: `
      <p class="lede">Komputer dan telefon menghantar perkataan, bunyi dan gambar sebagai corak hanya dua isyarat: hidup dan mati, ditulis <b>1</b> dan <b>0</b>. Ini ialah kod <b>digital</b>.</p>
      <p>Gambar itu ialah grid ${M.COLS} kali ${M.ROWS} petak. Setiap petak dihantar sebagai satu nombor: 1 bermaksud berwarna, 0 bermaksud kosong. Petak tiba satu demi satu, baris demi baris, dan jantung itu muncul.</p>
      <p>Kod itu mempunyai ${M.CELLS} nombor, dan ${M.ONES} daripadanya ialah 1. Gambar foto sebenar berfungsi dengan cara yang sama, dengan berjuta-juta petak.</p>`,
    cam: { target: [ST.pixels + 0.8, 0, 0], az: 0, el: 58, dist: 26 }, lit: 'ones5', look: {}, scene: 'pixels',
    fig: "Sebuah jantung, petak demi petak",
  },
];

export const PLATES = {
  water1: { text: "Permukaan air. Corak puncak dan lembangan bergerak ke kanan.", facts: () => [['wavelength', `${M.LAMBDA} m`], ['amplitude', `${M.AMP} m`]] },
  calm1: { text: "Aras yang tenang: kedudukan air apabila tiada gelombang.", facts: () => [] },
  float1: { text: "Sebuah pelampung. Ia terhayun naik dan turun di satu tempat semasa gelombang lalu.", facts: s => [["ketinggian sekarang", `${M.height(0, s.c).toFixed(1)} m`], ["puncak yang melepasi", String(M.passed(s.c))]] },
  amp1: { text: "Amplitud: dari aras yang tenang naik ke puncak.", facts: () => [['amplitude', `${M.AMP} m`]] },
  wl1: { text: "Panjang gelombang: dari satu puncak ke puncak seterusnya.", facts: () => [['wavelength', `${M.LAMBDA} m`], ["satu puncak melepasi setiap", `${M.PERIOD} s`]] },
  small3: { text: "Gelombang kecil. Ia hanya mengangkat pelampungnya sedikit.", facts: () => [['amplitude', `${M.SMALL} m`]] },
  big3: { text: "Gelombang besar, dengan panjang gelombang yang sama. Ia membawa lebih banyak tenaga.", facts: () => [['amplitude', `${M.BIG} m`], ["kali gelombang kecil", String(M.TIMES)]] },
  lamp4: { text: "Lampu isyarat. Kelipan pendek ialah titik dan kelipan panjang ialah sengkang.", facts: s => [['lamp', M.flashAt(s.c) >= 0 ? 'on' : 'off']] },
  code4: { text: `Mesej ${M.WORD}, satu tanda bagi setiap kelipan. Tanda merah sedang dihantar.`, facts: () => M.marks.map((m, i) => [M.WORD[i], code(m)]) },
  grid5: { text: "Gambar: grid petak, dihantar satu demi satu.", facts: s => [["petak diterima", `${M.sent(s.c)} of ${M.CELLS}`]] },
  ones5: { text: "Nombor 1: petak berwarna yang membentuk jantung.", facts: () => [['1s', String(M.ONES)]] },
  zeros5: { text: "Nombor 0: petak kosong di sekeliling jantung.", facts: () => [['0s', String(M.CELLS - M.ONES)]] },
};
