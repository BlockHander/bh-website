// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
const MONTH = ["Januari", "Februari", "Mac", "April", "Mei", "Jun", "Julai", "Ogos", "September", "Oktober", "November", "Disember"];

export const PAGES = [
  {
    kicker: "Bab 3", title: "Cuaca dan iklim", sub: "mengukur langit dan mencari coraknya",
    body: `
      <p class="lede"><b>Cuaca</b> ialah keadaan udara di satu tempat dan masa: panas atau sejuk, basah atau kering, tenang atau berangin.</p>
      <p>Ahli sains mengukur cuaca setiap hari dan mencari corak. Corak itu membantu mereka meramalkan keadaan cuaca yang biasa berlaku.</p>`,
    cam: { target: [ST.station, 3.4, 0], az: -12, el: 10, dist: 46 }, lit: 'thermo1', look: {}, scene: 'station',
    fig: "Sebuah stesen cuaca",
  },
  {
    kicker: '3.1 · Grade 3', title: "Mengukur cuaca", sub: "alat yang membaca udara",
    body: `
      <p class="lede"><b>Stesen cuaca</b> mempunyai alat yang mengukur cuaca.</p>
      <ul class="rules">
        <li><b>Termometer:</b> mengukur suhu, iaitu betapa panasnya udara, dalam darjah (°F).</li>
        <li><b>Tolok hujan:</b> mengumpul hujan dan salji supaya anda dapat mengukur berapa banyak yang turun, dalam inci.</li>
        <li><b>Bendera angin:</b> menunjuk arah angin datang.</li>
        <li><b>Anemometer:</b> cawannya berputar lebih laju apabila angin lebih kuat.</li>
      </ul>
      <p>Dalam rajah, satu hari berlalu (bacaan rekaan). Udara menjadi hangat daripada ${M.DAY.low} °F kepada ${M.DAY.high} °F. Sebuah awan lalu pada waktu petang dan menurunkan ${M.DAY.rain} inci hujan. Angin bertiup dari ${M.DAY.from}.</p>`,
    cam: { target: [ST.station, 3.4, 0], az: 16, el: 10, dist: 42 }, lit: 'gauge1', look: {}, scene: 'station',
    fig: "Satu hari di stesen",
  },
  {
    kicker: '3.2 · Grade 3', title: "Data cuaca dalam graf", sub: "corak yang membantu kita meramal",
    body: `
      <p class="lede">Cuaca berubah dari hari ke hari. Tetapi jika anda merekodkannya selama bertahun-tahun, corak muncul.</p>
      <p>Graf palang menunjukkan berapa banyak hujan dan salji (yang telah cair) turun di Chicago pada bulan biasa. Ia ialah purata selama ${M.NORMAL_YEARS} tahun.</p>
      ${rows(['', 'month', 'normal'], [['wettest', MONTH[M.WETTEST], `${f2(M.PRECIP[M.WETTEST])} in`], ['driest', MONTH[M.DRIEST], `${f2(M.PRECIP[M.DRIEST])} in`],
        ['warmest', MONTH[M.WARMEST], `${f1(M.TEMP[M.WARMEST])} °F`], ['coldest', MONTH[M.COLDEST], `${f1(M.TEMP[M.COLDEST])} °F`]])}
      <p>Corak itu membolehkan anda meramal: rancang berberkelah di Chicago pada ${MONTH[M.WARMEST]}, dan kemungkinan besar cuacanya hangat. Setahun penuh membawa kira-kira ${M.YEAR_PRECIP} inci.</p>
      <p class="small">Purata normal 1991–2020, National Weather Service, pejabat Chicago.</p>`,
    cam: { target: [ST.year, 3.6, 0], az: 0, el: 8, dist: 44 }, lit: 'month2', look: {}, scene: 'year',
    fig: "Hujan di Chicago, bulan demi bulan",
  },
  {
    kicker: "3.3 · Gred 3", title: "Iklim di seluruh dunia", sub: "cuaca biasa di sesuatu tempat",
    body: `
      <p class="lede"><b>Iklim</b> ialah cuaca biasa di sesuatu tempat selama bertahun-tahun. Cuaca ialah satu hari; iklim ialah coraknya.</p>
      <p>Tempat berhampiran khatulistiwa mendapat cahaya matahari yang paling terus, jadi ia panas. Tempat berhampiran kutub mendapat cahaya matahari yang condong, jadi ia sejuk.</p>
      ${rows(['climate', 'where', "keadaannya"], M.CLIMATES)}
      <p>Benda hidup sesuai dengan iklimnya. Beruang kutub mempunyai bulu tebal untuk menahan sejuk. Kaktus menyimpan air untuk padang pasir yang kering.</p>`,
    cam: { target: [ST.globe - 1, 0, 0], az: 10, el: 6, dist: 46 }, lit: 'tropics3', look: {}, scene: 'globe',
    fig: "Zon iklim Bumi",
  },
  {
    kicker: "3.4 · Gred 3", title: "Selamat daripada cuaca", sub: "reka bentuk yang mengurangkan kerosakan",
    body: `
      <p class="lede">Manusia tidak dapat menghentikan ribut, tetapi mereka boleh mereka bentuk cara untuk mengurangkan kemudaratan yang disebabkannya.</p>
      ${rows(['hazard', "reka bentuk yang membantu"], M.HAZARDS)}
      <p>Dalam rajah, hujan lebat menyebabkan sungai naik. <b>Benteng</b>, dinding tanah yang panjang, menghalang air daripada sampai ke pekan. Petir menyambar <b>penangkal petir</b> yang tinggi, dan seutas wayar menyalurkannya dengan selamat ke dalam tanah dan bukannya melalui rumah.</p>
      <p>Ramalan dan amaran cuaca juga membantu: ia memberi orang masa untuk bersedia atau pergi ke tempat selamat.</p>`,
    cam: { target: [ST.hazard - 0.5, 3.6, 0], az: -14, el: 12, dist: 48 }, lit: 'levee4', look: {}, scene: 'hazard',
    fig: "Benteng dan penangkal petir",
  },
];

export const PLATES = {
  ground1: { text: "Tempat lapang, supaya bangunan dan pokok tidak menghalang angin atau hujan.", facts: () => [] },
  thermo1: { text: "Termometer. Cecair merah naik apabila udara menjadi hangat.", facts: s => [['now', `${Math.round(M.tempAt(s.c))} °F`], ['low', `${M.DAY.low} °F`], ['high', `${M.DAY.high} °F`]] },
  gauge1: { text: "Tolok hujan. Air di dalamnya menunjukkan berapa banyak hujan turun.", facts: s => [["hujan setakat ini", `${M.rainAt(s.c).toFixed(1)} in`]] },
  pole1: { text: "Sebatang tiang tinggi menegakkan alat angin di tempat angin terbuka.", facts: () => [] },
  vane1: { text: "Bendera angin. Anak panahnya menunjuk ke arah angin datang.", facts: () => [["angin dari", `the ${M.DAY.from}`]] },
  cups1: { text: "Anemometer. Semakin kuat angin, semakin laju cawannya berputar.", facts: () => [] },
  cloud1: { text: "Awan hujan yang lalu pada waktu petang.", facts: s => [['raining', M.raining(s.c) > 0.5 ? 'yes' : 'no']] },
  wind1: { text: `Angin, bertiup dari ${M.DAY.from}.`, facts: () => [] },
  axis2: { text: "Graf: bulan di sepanjang bawah, inci di sepanjang sisi.", facts: () => [] },
  bars2: { text: "Hujan dan salji normal Chicago setiap bulan, 1991–2020 (National Weather Service).", facts: () => [["setahun penuh", `${M.YEAR_PRECIP} in`], ['wettest', M.MONTHS[M.WETTEST]], ['driest', M.MONTHS[M.DRIEST]]] },
  month2: { text: "Bulan yang sedang dilukis.", facts: s => { const m = M.monthAt(s.c); return [['month', M.MONTHS[m]], ["hujan dan salji", `${f2(M.PRECIP[m])} in`], ['temperature', `${f1(M.TEMP[m])} °F`]]; } },
  tropics3: { text: "Zon tropika, berhampiran khatulistiwa: panas sepanjang tahun.", facts: () => [["dari khatulistiwa", `sehingga ${M.TILT}°`]] },
  northT3: { text: "Zon sederhana utara: musim panas yang hangat dan musim sejuk yang dingin. Kebanyakan Amerika Syarikat berada di sini.", facts: () => [] },
  southT3: { text: "Zon sederhana selatan.", facts: () => [] },
  northP3: { text: "Zon kutub utara, di sekeliling Artik: sejuk sepanjang tahun.", facts: () => [] },
  southP3: { text: "Zon kutub selatan: Antartika, benua yang paling sejuk, paling berangin dan paling kering.", facts: () => [] },
  sun3: { text: "Cahaya matahari menyinar terus berhampiran khatulistiwa dan condong berhampiran kutub.", facts: () => [] },
  land4: { text: "Tanah rendah di tepi sungai, tempat sebuah pekan dibina.", facts: () => [] },
  river4: { text: "Sungai. Selepas hujan lebat, ia naik.", facts: s => [['level', M.flood(s.c) > 0.5 ? 'flooding' : 'normal']] },
  levee4: { text: "Benteng: dinding tanah yang panjang yang menghalang air banjir daripada sampai ke pekan.", facts: () => [] },
  house4: { text: "Sebuah rumah, dikekalkan kering oleh benteng dan selamat dengan penangkal petir.", facts: () => [] },
  rod4: { text: "Penangkal petir, dengan seutas wayar menjalar ke bawah ke dalam tanah.", facts: () => [] },
  bolt4: { text: "Petir menyambar batang yang tinggi dan mengalir ke bawah melalui wayar ke dalam tanah.", facts: () => [] },
  storm4: { text: "Awan ribut yang membawa hujan lebat dan petir.", facts: () => [] },
};
