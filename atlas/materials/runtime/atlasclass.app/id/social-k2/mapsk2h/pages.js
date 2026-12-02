// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every place, name and step comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.4, dz = 0, az = 0, el = 40 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });

export const PAGES = [
  {
    kicker: "Bab 3", title: "Peta dan globe", sub: "legenda peta, arah, daratan, dan air",
    body: `
      <p class="lede"><b>Globe</b> adalah model Bumi. Bentuknya bulat, seperti Bumi.</p>
      <p>Yang biru adalah air. Yang putih adalah daratan. Penanda merah ada di Amerika Serikat.</p>
      <p>Sebagian besar Bumi tertutup air: sekitar ${M.WATER} bagian dari 100.</p>`,
    cam: cam('open', 24, { dy: 0, el: 10 }), lit: 'here0', look: {}, scene: 'open',
    fig: "Bumi sebagai globe",
  },
  {
    kicker: '3.1', title: "Gambar dari atas", sub: "apa itu peta",
    body: `
      <p class="lede"><b>Peta</b> adalah gambar suatu tempat, dilihat dari atas.</p>
      <p>Bayangkan seekor burung terbang di atas sebuah kota. Ia melihat atap rumah, pohon, dan jalan.</p>
      <p>Perhatikan kota itu menjadi datar. Sekarang kota itu adalah peta. Kamu bisa membuat peta kamarmu atau sekolahmu.</p>`,
    cam: cam('above', 28, { el: 52 }), lit: 'school1', look: {}, scene: 'above',
    fig: "Sebuah kota, lalu petanya",
  },
  {
    kicker: '3.2', title: "Legenda peta", sub: "apa arti simbol-simbolnya",
    body: `
      <p class="lede">Peta memakai <b>simbol</b>: bentuk kecil yang mewakili benda sungguhan.</p>
      <p><b>Legenda peta</b> memberi tahu arti setiap simbol.</p>
      <table class="data"><tr><th>simbol</th><th>artinya</th></tr>${M.KEY2.map(([k, s]) => `<tr><td>${s}</td><td>${k}</td></tr>`).join('')}</table>
      <p>Carilah sebuah simbol di legenda. Lalu carilah simbol itu di peta.</p>`,
    cam: cam('key', 28, { el: 72, dx: 0.5 }), lit: 'key2', look: {}, scene: 'key',
    fig: "Sebuah peta dan legendanya",
  },
  {
    kicker: '3.3', title: "Ke arah mana?", sub: "utara, selatan, timur, dan barat",
    body: `
      <p class="lede">Ada empat <b>arah</b> utama: utara, selatan, timur, dan barat.</p>
      <p>Pada kebanyakan peta, utara ada di atas. Selatan ada di bawah. Timur ada di kanan. Barat ada di kiri.</p>
      <p><b>Mawar kompas</b> menunjukkan arah.</p>
      <p>Untuk sampai ke taman, berjalanlah ${M.NORTH3} blok ke utara. Lalu berjalanlah ${M.EAST3} blok ke timur.</p>`,
    cam: cam('compass', 27, { el: 74, dx: 0.6 }), lit: 'walker3', look: {}, scene: 'compass',
    fig: "Berjalan ke taman",
  },
  {
    kicker: '3.4', title: "Daratan dan perairan", sub: "bentang alam dan perairan",
    body: `
      <p class="lede">Bumi punya banyak jenis daratan dan perairan.</p>
      <ul class="rules">${M.FORMS4.map(([k, what]) => `<li><b>${k}</b> adalah ${what}.</li>`).join('')}</ul>`,
    cam: cam('land', 26, { el: 42 }), lit: 'pin4', look: {}, scene: 'land',
    fig: "Daratan dan perairan",
  },
  {
    kicker: '3.5', title: "Benua dan samudra", sub: "daratan terbesar dan perairan terbesar",
    body: `
      <p class="lede">Daratan yang paling besar disebut <b>benua</b>. Ada ${M.CONTINENTS.length}.</p>
      <p>${M.CONTINENTS.map(([n]) => n).join(', ')}.</p>
      <p>Perairan yang paling besar disebut <b>samudra</b>. Ada ${M.OCEANS.length}.</p>
      <p>${M.OCEANS.map(([n]) => n.replace(' Ocean', '')).join(', ')}.</p>
      <p>Amerika Serikat ada di benua Amerika Utara.</p>`,
    cam: cam('world', 24, { dy: 0, el: 10 }), lit: 'world5', look: {}, scene: 'world',
    fig: "Globe berputar",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  earth0: { text: "Globe adalah model Bumi yang kecil dan bulat.", facts: () => [['water', `sekitar ${M.WATER} dari 100 bagian`], ['continents', `${M.CONTINENTS.length}`], ['oceans', `${M.OCEANS.length}`]] },
  here0: { text: "Amerika Serikat, di Amerika Utara.", facts: () => [['continent', "Amerika Utara"]] },
  town1: { text: "Sebuah kota dengan rumah, pohon, dan jalan.", facts: s => [["terlihat sebagai", M.flat1(s.c) > 0.5 ? "sebuah peta" : "sebuah kota"]] },
  school1: { text: "Dari atas, sekolah hanyalah sebuah bentuk.", facts: s => [['height', M.flat1(s.c) > 0.5 ? 'flat' : 'tall']] },
  map2: { text: "Kota itu sebagai peta.", facts: () => [["dilihat dari", 'above']] },
  school2: { text: "Sekolah, sebagai sebuah simbol.", facts: () => [['symbol', "persegi merah"]] },
  key2: { text: "Legenda memberi tahu arti setiap simbol.", facts: s => [[M.KEY2[M.key2(s.c)][1], M.KEY2[M.key2(s.c)][0]]] },
  grid3: { text: "Jalan-jalan bersilangan membentuk blok.", facts: () => [["blok yang dilalui", `${M.NORTH3 + M.EAST3}`]] },
  home3: { text: "Perjalanan dimulai dari rumah.", facts: () => [['start', 'home']] },
  park3: { text: "Perjalanan berakhir di taman.", facts: () => [['north', `${M.NORTH3} blocks`], ['east', `${M.EAST3} blocks`]] },
  compass3: { text: "Utara ada di bagian atas peta.", facts: () => [['up', 'north'], ['down', 'south'], ['right', 'east'], ['left', 'west']] },
  walker3: { text: "Pertama ke utara, lalu ke timur.", facts: s => [['now', M.dir3(s.c)]] },
  land4: { text: "Gunung, bukit, dataran, dan pulau.", facts: () => M.FORMS4.filter(([k]) => ['mountain', 'hill', 'plain', 'island'].includes(k)).map(([k, w]) => [k, w]) },
  water4: { text: "Sungai, danau, dan samudra.", facts: () => M.FORMS4.filter(([k]) => ['river', 'lake', 'ocean'].includes(k)).map(([k, w]) => [k, w]) },
  pin4: { text: "Yang disebut sekarang.", facts: s => [[M.FORMS4[M.form4(s.c)][0], M.FORMS4[M.form4(s.c)][1]]] },
  world5: { text: "Globe berputar, seperti Bumi setiap hari.", facts: s => [["menghadapmu", M.facing(s.c)], ['continents', `${M.CONTINENTS.length}`], ['oceans', `${M.OCEANS.length}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/mapsk2h.mjs
