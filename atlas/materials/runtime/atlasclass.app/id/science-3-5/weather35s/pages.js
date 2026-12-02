// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
const MONTH = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"];

export const PAGES = [
  {
    kicker: "Bab 3", title: "Cuaca dan iklim", sub: "mengukur langit dan menemukan pola-polanya",
    body: `
      <p class="lede"><b>Cuaca</b> adalah keadaan udara di satu tempat dan waktu: panas atau dingin, basah atau kering, tenang atau berangin.</p>
      <p>Para ilmuwan mengukur cuaca setiap hari dan mencari pola. Pola itu membantu mereka memperkirakan seperti apa cuaca biasanya.</p>`,
    cam: { target: [ST.station, 3.4, 0], az: -12, el: 10, dist: 46 }, lit: 'thermo1', look: {}, scene: 'station',
    fig: "Sebuah stasiun cuaca",
  },
  {
    kicker: '3.1 · Grade 3', title: "Mengukur cuaca", sub: "alat yang membaca udara",
    body: `
      <p class="lede"><b>Stasiun cuaca</b> memiliki alat yang mengukur cuaca.</p>
      <ul class="rules">
        <li><b>Termometer:</b> mengukur suhu, seberapa hangat udara, dalam derajat (°F).</li>
        <li><b>Penakar hujan:</b> menampung hujan dan salju agar kamu dapat mengukur berapa banyak yang turun, dalam inci.</li>
        <li><b>Penunjuk arah angin:</b> menunjuk arah asal angin bertiup.</li>
        <li><b>Anemometer:</b> mangkuk-mangkuknya berputar lebih cepat ketika angin lebih kuat.</li>
      </ul>
      <p>Pada gambar, satu hari berlalu (hasil pembacaan rekaan). Udara menghangat dari ${M.DAY.low} °F menjadi ${M.DAY.high} °F. Sebuah awan lewat pada sore hari dan menjatuhkan ${M.DAY.rain} inci hujan. Angin bertiup dari ${M.DAY.from}.</p>`,
    cam: { target: [ST.station, 3.4, 0], az: 16, el: 10, dist: 42 }, lit: 'gauge1', look: {}, scene: 'station',
    fig: "Satu hari di stasiun",
  },
  {
    kicker: '3.2 · Grade 3', title: "Data cuaca dalam grafik", sub: "pola yang membantu kita memperkirakan",
    body: `
      <p class="lede">Cuaca berubah dari hari ke hari. Tetapi jika dicatat selama bertahun-tahun, pola-pola muncul.</p>
      <p>Grafik batang menunjukkan berapa banyak hujan dan salju (yang dicairkan) turun di Chicago pada bulan yang normal. Ini adalah rata-rata selama ${M.NORMAL_YEARS} tahun.</p>
      ${rows(['', 'month', 'normal'], [['wettest', MONTH[M.WETTEST], `${f2(M.PRECIP[M.WETTEST])} in`], ['driest', MONTH[M.DRIEST], `${f2(M.PRECIP[M.DRIEST])} in`],
        ['warmest', MONTH[M.WARMEST], `${f1(M.TEMP[M.WARMEST])} °F`], ['coldest', MONTH[M.COLDEST], `${f1(M.TEMP[M.COLDEST])} °F`]])}
      <p>Pola itu memungkinkanmu memperkirakan: rencanakan piknik di Chicago pada ${MONTH[M.WARMEST]}, dan kemungkinan besar cuacanya hangat. Setahun penuh membawa sekitar ${M.YEAR_PRECIP} inci.</p>
      <p class="small">Rata-rata normal 1991–2020, National Weather Service, kantor Chicago.</p>`,
    cam: { target: [ST.year, 3.6, 0], az: 0, el: 8, dist: 44 }, lit: 'month2', look: {}, scene: 'year',
    fig: "Hujan di Chicago, bulan demi bulan",
  },
  {
    kicker: "3.3 · Kelas 3", title: "Iklim di seluruh dunia", sub: "cuaca yang biasa terjadi di suatu tempat",
    body: `
      <p class="lede"><b>Iklim</b> adalah cuaca yang biasa terjadi di suatu tempat selama bertahun-tahun. Cuaca adalah satu hari; iklim adalah polanya.</p>
      <p>Tempat-tempat di dekat khatulistiwa mendapat sinar Matahari paling langsung, jadi hangat. Tempat-tempat di dekat kutub mendapat sinar Matahari yang miring, jadi dingin.</p>
      ${rows(['climate', 'where', "seperti apa keadaannya"], M.CLIMATES)}
      <p>Makhluk hidup menyesuaikan diri dengan iklimnya. Beruang kutub berbulu tebal untuk menahan dingin. Kaktus menyimpan air untuk gurun yang kering.</p>`,
    cam: { target: [ST.globe - 1, 0, 0], az: 10, el: 6, dist: 46 }, lit: 'tropics3', look: {}, scene: 'globe',
    fig: "Zona iklim Bumi",
  },
  {
    kicker: "3.4 · Kelas 3", title: "Tetap aman dari cuaca", sub: "rancangan yang mengurangi kerusakan",
    body: `
      <p class="lede">Orang tidak dapat menghentikan badai, tetapi mereka dapat merancang cara untuk mengurangi kerugian yang ditimbulkannya.</p>
      ${rows(['hazard', "rancangan yang membantu"], M.HAZARDS)}
      <p>Pada gambar, hujan deras membuat sungai naik. <b>Tanggul</b>, sebuah dinding tanah yang panjang, menjaga air tetap jauh dari kota. Petir menyambar <b>penangkal petir</b> yang tinggi, dan sebuah kawat menyalurkannya dengan aman ke dalam tanah, bukan melalui rumah.</p>
      <p>Prakiraan cuaca dan peringatan juga membantu: keduanya memberi orang waktu untuk bersiap atau menuju tempat yang aman.</p>`,
    cam: { target: [ST.hazard - 0.5, 3.6, 0], az: -14, el: 12, dist: 48 }, lit: 'levee4', look: {}, scene: 'hazard',
    fig: "Sebuah tanggul dan sebuah penangkal petir",
  },
];

export const PLATES = {
  ground1: { text: "Tempat terbuka, sehingga bangunan dan pohon tidak menghalangi angin atau hujan.", facts: () => [] },
  thermo1: { text: "Sebuah termometer. Cairan merah naik ketika udara menghangat.", facts: s => [['now', `${Math.round(M.tempAt(s.c))} °F`], ['low', `${M.DAY.low} °F`], ['high', `${M.DAY.high} °F`]] },
  gauge1: { text: "Sebuah penakar hujan. Air di dalamnya menunjukkan berapa banyak hujan yang turun.", facts: s => [["hujan sejauh ini", `${M.rainAt(s.c).toFixed(1)} in`]] },
  pole1: { text: "Sebuah tiang tinggi menahan alat-alat angin di tempat angin bertiup bebas.", facts: () => [] },
  vane1: { text: "Sebuah penunjuk arah angin. Anak panahnya menunjuk ke arah asal angin.", facts: () => [["angin dari", `the ${M.DAY.from}`]] },
  cups1: { text: "Sebuah anemometer. Makin kuat angin, makin cepat mangkuknya berputar.", facts: () => [] },
  cloud1: { text: "Awan hujan yang lewat di atas pada sore hari.", facts: s => [['raining', M.raining(s.c) > 0.5 ? 'yes' : 'no']] },
  wind1: { text: `Angin, bertiup dari ${M.DAY.from}.`, facts: () => [] },
  axis2: { text: "Grafik: bulan di sepanjang bagian bawah, inci di sisi samping.", facts: () => [] },
  bars2: { text: "Hujan dan salju normal Chicago setiap bulan, 1991–2020 (National Weather Service).", facts: () => [["setahun penuh", `${M.YEAR_PRECIP} in`], ['wettest', M.MONTHS[M.WETTEST]], ['driest', M.MONTHS[M.DRIEST]]] },
  month2: { text: "Bulan yang sedang digambar.", facts: s => { const m = M.monthAt(s.c); return [['month', M.MONTHS[m]], ["hujan dan salju", `${f2(M.PRECIP[m])} in`], ['temperature', `${f1(M.TEMP[m])} °F`]]; } },
  tropics3: { text: "Zona tropis, di dekat khatulistiwa: panas sepanjang tahun.", facts: () => [["dari khatulistiwa", `sampai ${M.TILT}°`]] },
  northT3: { text: "Zona sedang utara: musim panas yang hangat dan musim dingin yang dingin. Sebagian besar Amerika Serikat berada di sini.", facts: () => [] },
  southT3: { text: "Zona sedang selatan.", facts: () => [] },
  northP3: { text: "Zona kutub utara, di sekitar Arktik: dingin sepanjang tahun.", facts: () => [] },
  southP3: { text: "Zona kutub selatan: Antarktika, benua yang paling dingin, paling berangin, dan paling kering.", facts: () => [] },
  sun3: { text: "Sinar Matahari jatuh lurus di dekat khatulistiwa dan miring di dekat kutub.", facts: () => [] },
  land4: { text: "Tanah rendah di tepi sungai, tempat sebuah kota dibangun.", facts: () => [] },
  river4: { text: "Sungai. Setelah hujan deras, sungai naik.", facts: s => [['level', M.flood(s.c) > 0.5 ? 'flooding' : 'normal']] },
  levee4: { text: "Sebuah tanggul: dinding tanah yang panjang yang menjaga air banjir tetap jauh dari kota.", facts: () => [] },
  house4: { text: "Sebuah rumah, dijaga tetap kering oleh tanggul dan dijaga tetap aman oleh penangkal petir.", facts: () => [] },
  rod4: { text: "Sebuah penangkal petir, dengan kawat yang turun ke dalam tanah.", facts: () => [] },
  bolt4: { text: "Petir menyambar tiang yang tinggi dan mengalir turun melalui kawat ke dalam tanah.", facts: () => [] },
  storm4: { text: "Awan badai yang membawa hujan deras dan petir.", facts: () => [] },
};
