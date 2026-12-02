// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const cap = s => s[0].toUpperCase() + s.slice(1);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 10", title: "Sfera Bumi dan air", sub: "daratan, air, udara dan hidupan bersama",
    body: `
      <p class="lede">Bumi mempunyai empat bahagian besar, yang dipanggil <b>sfera</b>: daratan, air, udara dan benda hidup.</p>
      <p>Semuanya tidak terpisah. Hujan turun dari udara ke atas daratan. Tumbuhan tumbuh dalam tanah dan menyerap air. Ikan berenang di lautan. Setiap sfera sentiasa mengubah yang lain.</p>`,
    cam: { target: [ST.spheres, 1.2, 0], az: -10, el: 12, dist: 46 }, lit: 'hydro1', look: {}, scene: 'spheres',
    fig: "Sepotong Bumi",
  },
  {
    kicker: "10.1 · Gred 5", title: "Empat sfera Bumi", sub: "batu, air, udara dan hidupan",
    body: `
      <p class="lede">Ahli sains membahagikan Bumi kepada empat sfera:</p>
      ${rows(['sphere', "apa itu"], M.SPHERES.map(([n, d]) => [`<b>${cap(n)}</b>`, d]))}
      <p>Awan ialah sebahagian daripada hidrosfera, kerana ia terdiri daripada titisan air yang kecil. Pokok ialah sebahagian daripada biosfera. Tanah tempat ia tumbuh ialah sebahagian daripada geosfera.</p>`,
    cam: { target: [ST.spheres, 1.2, 0], az: 14, el: 14, dist: 44 }, lit: 'geo1', look: {}, scene: 'spheres',
    fig: "Empat sfera",
  },
  {
    kicker: "10.2 · Gred 5", title: "Sfera bekerjasama", sub: "setiap satu mengubah yang lain",
    body: `
      <p class="lede">Sfera saling mempengaruhi. Berikut ialah beberapa caranya:</p>
      <ul class="rules">${M.LINKS.map(([a, b, d]) => `<li><b>${cap(a)} dan ${b}:</b> ${d}.</li>`).join('')}</ul>
      <p>Dalam rajah, hujan mengalir menuruni bukit dan membawa pasir (merah) ke bawah, tempat ia bertimbun. Akar sebatang pokok tumbuh ke dalam rekahan dan perlahan-lahan membelah sebongkah batu menjadi dua.</p>`,
    cam: { target: [ST.interact - 1, 2, 0], az: 8, el: 12, dist: 42 }, lit: 'sand2', look: {}, scene: 'interact',
    fig: "Hujan, pasir dan akar",
  },
  {
    kicker: "10.3 · Gred 5", title: "Di mana air Bumi berada", sub: "hampir semuanya masin",
    body: `
      <p class="lede">Kira-kira ${M.SALTY_PCT}% air Bumi masin. Hanya ${M.ALL[2][1]}% ialah air tawar, dan kebanyakannya beku.</p>
      ${rows(["semua air Bumi", 'share'], M.ALL.map(([n, p]) => [cap(n), `${p}%`]))}
      ${rows(["air tawar", 'share'], M.FRESH.map(([n, p]) => [cap(n), `${p}%`]))}
      <p>Bayangkan semua air Bumi dalam sebotol ${M.BOTTLE / 1000} liter (${M.BOTTLE} mL). Hanya ${M.FRESH_ML} mL ialah air tawar, dan kira-kira ${M.ICE_ML} mL daripadanya ialah ais. Tasik, sungai, paya, tanah lembap, udara dan tanah beku bersama-sama hanya kira-kira ${M.SURFACE_ML} mL: beberapa titis sahaja.</p>
      <p class="small">Bahagian daripada USGS Water Science School, mengikut Gleick (1996).</p>`,
    cam: { target: [ST.water, 0.4, 0], az: 0, el: 6, dist: 44 }, lit: 'fresh3', look: {}, scene: 'water',
    fig: "Semua air, kemudian bahagian air tawar",
  },
  {
    kicker: "10.4 · Gred 5", title: "Melindungi sumber Bumi", sub: "apa yang boleh dilakukan oleh orang ramai dan pekan",
    body: `
      <p class="lede">Manusia menggunakan tanah, air dan udara setiap hari. Masyarakat menggunakan sains untuk melindunginya.</p>
      <ul class="rules">${M.ACTIONS.map(([a, d]) => `<li><b>${cap(a)}:</b> ${d}.</li>`).join('')}</ul>
      <p>Perubahan kecil memberi kesan besar. Katakan satu mandi pancuran menggunakan ${M.SHOWER.perMin} liter air seminit (nombor rekaan). Mandi ${M.SHOWER.long} minit menggunakan ${M.LONG_L} liter. Mandi ${M.SHOWER.short} minit menggunakan ${M.SHORT_L} liter, menjimatkan ${M.SAVED_L} liter. Setiap hari selama seminggu, itu ialah ${M.SAVED_WEEK} liter.</p>`,
    cam: { target: [ST.protect + 1, 2, 0], az: -10, el: 12, dist: 38 }, lit: 'short4', look: {}, scene: 'protect',
    fig: "Air dua kali mandi",
  },
];

export const PLATES = {
  geo1: { text: "Geosfera: batu, tanah dan pasir, hingga ke pusat Bumi yang panas.", facts: () => [] },
  hydro1: { text: "Hidrosfera: lautan, serta setiap sungai, tasik, awan, glasier dan titisan air bawah tanah.", facts: () => [['salty', `${M.SALTY_PCT}%`], ['fresh', `${M.ALL[2][1]}%`]] },
  atmo1: { text: "Atmosfera: udara yang mengelilingi Bumi, tempat cuaca dan awan berlaku.", facts: () => [] },
  bio1: { text: "Biosfera: setiap benda hidup, daripada pokok dan manusia hingga ikan di laut.", facts: () => [] },
  hill2: { text: "Sebuah bukit batu dan tanah, terhakis sedikit demi sedikit pada setiap hujan.", facts: () => [] },
  rain2: { text: "Hujan dari udara mengalir menuruni bukit sebagai sungai kecil. Air membentuk daratan.", facts: s => [['raining', M.raining(s.c) > 0.3 ? 'yes' : 'no']] },
  sand2: { text: "Pasir yang dibawa oleh air. Ia dimendapkan di tempat air menjadi perlahan, lalu bertimbun.", facts: () => [] },
  rock2: { text: "Batu yang dibelah oleh akar yang tumbuh. Benda hidup juga mengubah daratan.", facts: s => [['split', `${Math.round(M.crack(s.c) * 100)}% daripada perjalanan`]] },
  tree2: { text: "Sebatang pokok yang akarnya tumbuh ke dalam rekahan batu.", facts: () => [] },
  ocean3: { text: "Lautan: masin, jadi kita tidak dapat meminum air ini.", facts: () => [['share', `${M.ALL[0][1]}%`]] },
  salty3: { text: "Air bawah tanah yang masin dan tasik masin.", facts: () => [['share', `${M.ALL[1][1]}%`]] },
  fresh3: { text: "Semua air tawar di Bumi: jalur nipis daripada jumlah keseluruhan.", facts: () => [['share', `${M.ALL[2][1]}%`], ["dalam botol 1 liter", `${M.FRESH_ML} mL`]] },
  ice3: { text: "Lapisan ais dan glasier: air tawar, tetapi beku.", facts: () => [["bahagian air tawar", `${M.FRESH[0][1]}%`], ["dalam botol", `kira-kira ${M.ICE_ML} mL`]] },
  ground3: { text: "Air bawah tanah yang tawar, di bawah tanah. Perigi sampai kepadanya.", facts: () => [["bahagian air tawar", `${M.FRESH[1][1]}%`]] },
  surface3: { text: "Tasik, sungai, paya, tanah lembap, udara dan tanah beku: air tawar yang bukan ais atau air bawah tanah.", facts: () => [["bahagian air tawar", `${M.FRESH[2][1]}%`], ["dalam botol", `kira-kira ${M.SURFACE_ML} mL`]] },
  zoom3: { text: 'The right column is the fresh-water sliver, stretched to full height.', facts: () => [] },
  floor4: { text: "Sebuah rumah, tempat sebuah keluarga memilih berapa banyak air yang hendak digunakan.", facts: () => [] },
  long4: { text: `Mandi ${M.SHOWER.long} minit (nombor rekaan).`, facts: () => [["air yang digunakan", `${M.LONG_L} L`]] },
  short4: { text: `Mandi ${M.SHOWER.short} minit: mandi yang sama, separuh lebih singkat.`, facts: () => [["air yang digunakan", `${M.SHORT_L} L`]] },
  saved4: { text: "Air yang dijimatkan oleh mandi yang lebih singkat.", facts: () => [["setiap kali mandi", `${M.SAVED_L} L`], ["dalam seminggu", `${M.SAVED_WEEK} L`]] },
  more4: { text: "Mengitar semula dan melindungi taman juga membantu: kurang sampah, dan rumah untuk tumbuhan dan haiwan.", facts: () => [] },
};
