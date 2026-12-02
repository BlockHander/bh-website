// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const cap = s => s[0].toUpperCase() + s.slice(1);
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 10", title: "Lapisan Bumi dan air", sub: "daratan, air, udara, dan kehidupan bersama-sama",
    body: `
      <p class="lede">Bumi memiliki empat bagian besar, yang disebut <b>lapisan</b>: daratan, air, udara, dan makhluk hidup.</p>
      <p>Keempatnya tidak terpisah. Hujan turun dari udara ke daratan. Tumbuhan tumbuh di tanah dan menyerap air. Ikan berenang di lautan. Setiap lapisan terus-menerus mengubah lapisan yang lain.</p>`,
    cam: { target: [ST.spheres, 1.2, 0], az: -10, el: 12, dist: 46 }, lit: 'hydro1', look: {}, scene: 'spheres',
    fig: "Irisan Bumi",
  },
  {
    kicker: "10.1 · Kelas 5", title: "Empat lapisan Bumi", sub: "batu, air, udara, dan kehidupan",
    body: `
      <p class="lede">Para ilmuwan membagi Bumi menjadi empat lapisan:</p>
      ${rows(['sphere', "apa itu"], M.SPHERES.map(([n, d]) => [`<b>${cap(n)}</b>`, d]))}
      <p>Awan adalah bagian dari hidrosfer, karena tersusun dari tetes-tetes air yang sangat kecil. Pohon adalah bagian dari biosfer. Tanah tempat pohon itu tumbuh adalah bagian dari geosfer.</p>`,
    cam: { target: [ST.spheres, 1.2, 0], az: 14, el: 14, dist: 44 }, lit: 'geo1', look: {}, scene: 'spheres',
    fig: "Empat lapisan",
  },
  {
    kicker: "10.2 · Kelas 5", title: "Lapisan-lapisan bekerja bersama", sub: "masing-masing mengubah yang lain",
    body: `
      <p class="lede">Lapisan-lapisan saling memengaruhi. Berikut beberapa caranya:</p>
      <ul class="rules">${M.LINKS.map(([a, b, d]) => `<li><b>${cap(a)} dan ${b}:</b> ${d}.</li>`).join('')}</ul>
      <p>Pada gambar, hujan mengalir menuruni bukit dan membawa pasir (merah) ke bawah, tempat pasir itu menumpuk. Akar sebuah pohon tumbuh ke dalam retakan dan perlahan membelah sebongkah batu menjadi dua.</p>`,
    cam: { target: [ST.interact - 1, 2, 0], az: 8, el: 12, dist: 42 }, lit: 'sand2', look: {}, scene: 'interact',
    fig: "Hujan, pasir, dan sebuah akar",
  },
  {
    kicker: "10.3 · Kelas 5", title: "Di mana air Bumi berada", sub: "hampir semuanya asin",
    body: `
      <p class="lede">Sekitar ${M.SALTY_PCT}% air di Bumi asin. Hanya ${M.ALL[2][1]}% yang tawar, dan sebagian besar darinya membeku.</p>
      ${rows(["seluruh air Bumi", 'share'], M.ALL.map(([n, p]) => [cap(n), `${p}%`]))}
      ${rows(["air tawarnya", 'share'], M.FRESH.map(([n, p]) => [cap(n), `${p}%`]))}
      <p>Bayangkan seluruh air Bumi dalam sebuah botol ${M.BOTTLE / 1000} liter (${M.BOTTLE} mL). Hanya ${M.FRESH_ML} mL yang tawar, dan sekitar ${M.ICE_ML} mL darinya adalah es. Danau, sungai, rawa, tanah basah, udara, dan tanah beku bersama-sama hanya sekitar ${M.SURFACE_ML} mL: beberapa tetes.</p>
      <p class="small">Persentase dari USGS Water Science School, mengikuti Gleick (1996).</p>`,
    cam: { target: [ST.water, 0.4, 0], az: 0, el: 6, dist: 44 }, lit: 'fresh3', look: {}, scene: 'water',
    fig: "Seluruh air, lalu bagian air tawar",
  },
  {
    kicker: "10.4 · Kelas 5", title: "Melindungi sumber daya Bumi", sub: "apa yang dapat dilakukan orang dan kota",
    body: `
      <p class="lede">Orang memakai tanah, air, dan udara setiap hari. Masyarakat memakai sains untuk melindunginya.</p>
      <ul class="rules">${M.ACTIONS.map(([a, d]) => `<li><b>${cap(a)}:</b> ${d}.</li>`).join('')}</ul>
      <p>Perubahan kecil bila dijumlahkan menjadi besar. Misalkan mandi pancuran memakai ${M.SHOWER.perMin} liter air per menit (angka rekaan). Mandi ${M.SHOWER.long} menit memakai ${M.LONG_L} liter. Mandi ${M.SHOWER.short} menit memakai ${M.SHORT_L} liter, sehingga menghemat ${M.SAVED_L} liter. Setiap hari selama seminggu, jumlahnya ${M.SAVED_WEEK} liter.</p>`,
    cam: { target: [ST.protect + 1, 2, 0], az: -10, el: 12, dist: 38 }, lit: 'short4', look: {}, scene: 'protect',
    fig: "Air untuk dua kali mandi",
  },
];

export const PLATES = {
  geo1: { text: "Geosfer: batu, tanah, dan pasir, sampai ke pusat Bumi yang panas.", facts: () => [] },
  hydro1: { text: "Hidrosfer: lautan, ditambah setiap sungai, danau, awan, gletser, dan tetes air tanah.", facts: () => [['salty', `${M.SALTY_PCT}%`], ['fresh', `${M.ALL[2][1]}%`]] },
  atmo1: { text: "Atmosfer: udara di sekeliling Bumi, tempat cuaca dan awan terjadi.", facts: () => [] },
  bio1: { text: "Biosfer: setiap makhluk hidup, dari pohon dan manusia sampai ikan di laut.", facts: () => [] },
  hill2: { text: "Sebuah bukit batu dan tanah, terkikis sedikit demi sedikit setiap kali hujan.", facts: () => [] },
  rain2: { text: "Hujan dari udara mengalir menuruni bukit sebagai sungai kecil. Air membentuk daratan.", facts: s => [['raining', M.raining(s.c) > 0.3 ? 'yes' : 'no']] },
  sand2: { text: "Pasir yang dibawa air. Pasir itu dijatuhkan di tempat air melambat, lalu menumpuk.", facts: () => [] },
  rock2: { text: "Batu yang terbelah oleh akar yang tumbuh. Makhluk hidup juga mengubah daratan.", facts: s => [['split', `${Math.round(M.crack(s.c) * 100)}% dari jalan`]] },
  tree2: { text: "Sebatang pohon yang akarnya tumbuh ke dalam retakan batu.", facts: () => [] },
  ocean3: { text: "Lautan: asin, jadi kita tidak bisa meminum air ini.", facts: () => [['share', `${M.ALL[0][1]}%`]] },
  salty3: { text: "Air tanah asin dan danau garam.", facts: () => [['share', `${M.ALL[1][1]}%`]] },
  fresh3: { text: "Seluruh air tawar di Bumi: sepotong tipis dari totalnya.", facts: () => [['share', `${M.ALL[2][1]}%`], ["dalam botol 1 liter", `${M.FRESH_ML} mL`]] },
  ice3: { text: "Lapisan es dan gletser: air tawar, tetapi membeku.", facts: () => [["bagian air tawar", `${M.FRESH[0][1]}%`], ["dalam botol", `sekitar ${M.ICE_ML} mL`]] },
  ground3: { text: "Air tanah tawar, di bawah tanah. Sumur menjangkaunya.", facts: () => [["bagian air tawar", `${M.FRESH[1][1]}%`]] },
  surface3: { text: "Danau, sungai, rawa, tanah basah, udara, dan tanah beku: air tawar yang bukan es atau air tanah.", facts: () => [["bagian air tawar", `${M.FRESH[2][1]}%`], ["dalam botol", `sekitar ${M.SURFACE_ML} mL`]] },
  zoom3: { text: 'The right column is the fresh-water sliver, stretched to full height.', facts: () => [] },
  floor4: { text: "Sebuah rumah, tempat keluarga memilih berapa banyak air yang dipakai.", facts: () => [] },
  long4: { text: `Mandi pancuran ${M.SHOWER.long} menit (angka rekaan).`, facts: () => [["air yang dipakai", `${M.LONG_L} L`]] },
  short4: { text: `Mandi pancuran ${M.SHOWER.short} menit: mandi yang sama, separuh lamanya.`, facts: () => [["air yang dipakai", `${M.SHORT_L} L`]] },
  saved4: { text: "Air yang dihemat oleh mandi yang lebih singkat.", facts: () => [["setiap mandi", `${M.SAVED_L} L`], ["dalam seminggu", `${M.SAVED_WEEK} L`]] },
  more4: { text: "Mendaur ulang dan melindungi taman juga membantu: sampah lebih sedikit, dan ada rumah bagi tumbuhan dan hewan.", facts: () => [] },
};
