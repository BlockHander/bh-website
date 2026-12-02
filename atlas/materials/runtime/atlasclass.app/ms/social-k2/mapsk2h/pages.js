// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every place, name and step comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.4, dz = 0, az = 0, el = 40 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });

export const PAGES = [
  {
    kicker: "Bab 3", title: "Peta dan glob", sub: "kekunci peta, arah, tanah dan air",
    body: `
      <p class="lede"><b>Glob</b> ialah model Bumi. Ia bulat, seperti Bumi.</p>
      <p>Warna biru ialah air. Warna putih ialah daratan. Pin merah berada di Amerika Syarikat.</p>
      <p>Kebanyakan Bumi diliputi air: kira-kira ${M.WATER} bahagian daripada 100.</p>`,
    cam: cam('open', 24, { dy: 0, el: 10 }), lit: 'here0', look: {}, scene: 'open',
    fig: "Bumi sebagai glob",
  },
  {
    kicker: '3.1', title: "Gambar dari atas", sub: "apa itu peta",
    body: `
      <p class="lede"><b>Peta</b> ialah lukisan sesuatu tempat, dilihat dari atas.</p>
      <p>Bayangkan seekor burung terbang di atas sebuah bandar. Ia nampak bumbung rumah, pokok dan jalan.</p>
      <p>Lihat bandar itu menjadi leper. Sekarang ia ialah peta. Anda boleh membuat peta bilik atau sekolah anda.</p>`,
    cam: cam('above', 28, { el: 52 }), lit: 'school1', look: {}, scene: 'above',
    fig: "Sebuah bandar, kemudian petanya",
  },
  {
    kicker: '3.2', title: "Kekunci peta", sub: "maksud simbol",
    body: `
      <p class="lede">Peta menggunakan <b>simbol</b>: bentuk kecil yang mewakili benda sebenar.</p>
      <p><b>Kekunci peta</b> memberitahu maksud setiap simbol.</p>
      <table class="data"><tr><th>simbol</th><th>maksud</th></tr>${M.KEY2.map(([k, s]) => `<tr><td>${s}</td><td>${k}</td></tr>`).join('')}</table>
      <p>Cari satu simbol dalam kekunci. Kemudian cari simbol itu pada peta.</p>`,
    cam: cam('key', 28, { el: 72, dx: 0.5 }), lit: 'key2', look: {}, scene: 'key',
    fig: "Peta dan kekuncinya",
  },
  {
    kicker: '3.3', title: "Ke arah mana?", sub: "utara, selatan, timur dan barat",
    body: `
      <p class="lede">Ada empat <b>arah</b> utama: utara, selatan, timur dan barat.</p>
      <p>Pada kebanyakan peta, utara berada di atas. Selatan di bawah. Timur di sebelah kanan. Barat di sebelah kiri.</p>
      <p><b>Ros kompas</b> menunjukkan arah.</p>
      <p>Untuk sampai ke taman, berjalan ${M.NORTH3} blok ke utara. Kemudian berjalan ${M.EAST3} blok ke timur.</p>`,
    cam: cam('compass', 27, { el: 74, dx: 0.6 }), lit: 'walker3', look: {}, scene: 'compass',
    fig: "Berjalan ke taman",
  },
  {
    kicker: '3.4', title: "Darat dan air", sub: "bentuk muka bumi dan jasad air",
    body: `
      <p class="lede">Bumi mempunyai pelbagai jenis tanah dan air.</p>
      <ul class="rules">${M.FORMS4.map(([k, what]) => `<li><b>${k}</b> ialah ${what}.</li>`).join('')}</ul>`,
    cam: cam('land', 26, { el: 42 }), lit: 'pin4', look: {}, scene: 'land',
    fig: "Darat dan air",
  },
  {
    kicker: '3.5', title: "Benua dan lautan", sub: "daratan terbesar dan perairan terbesar",
    body: `
      <p class="lede">Bahagian daratan yang paling besar dipanggil <b>benua</b>. Ada ${M.CONTINENTS.length}.</p>
      <p>${M.CONTINENTS.map(([n]) => n).join(', ')}.</p>
      <p>Jasad air yang paling besar dipanggil <b>lautan</b>. Ada ${M.OCEANS.length}.</p>
      <p>${M.OCEANS.map(([n]) => n.replace(' Ocean', '')).join(', ')}.</p>
      <p>Amerika Syarikat terletak di benua Amerika Utara.</p>`,
    cam: cam('world', 24, { dy: 0, el: 10 }), lit: 'world5', look: {}, scene: 'world',
    fig: "Glob berputar",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  earth0: { text: "Glob ialah model Bumi yang kecil dan bulat.", facts: () => [['water', `kira-kira ${M.WATER} daripada 100 bahagian`], ['continents', `${M.CONTINENTS.length}`], ['oceans', `${M.OCEANS.length}`]] },
  here0: { text: "Amerika Syarikat, di Amerika Utara.", facts: () => [['continent', "Amerika Utara"]] },
  town1: { text: "Sebuah bandar dengan rumah, pokok dan jalan.", facts: s => [["dilihat sebagai", M.flat1(s.c) > 0.5 ? "peta" : "sebuah bandar"]] },
  school1: { text: "Dari atas, sekolah hanyalah sebuah bentuk.", facts: s => [['height', M.flat1(s.c) > 0.5 ? 'flat' : 'tall']] },
  map2: { text: "Bandar sebagai peta.", facts: () => [["dilihat dari", 'above']] },
  school2: { text: "Sekolah, sebagai simbol.", facts: () => [['symbol', "segi empat merah"]] },
  key2: { text: "Kekunci memberitahu maksud setiap simbol.", facts: s => [[M.KEY2[M.key2(s.c)][1], M.KEY2[M.key2(s.c)][0]]] },
  grid3: { text: "Jalan bersilang untuk membentuk blok.", facts: () => [["blok yang dilalui", `${M.NORTH3 + M.EAST3}`]] },
  home3: { text: "Perjalanan bermula dari rumah.", facts: () => [['start', 'home']] },
  park3: { text: "Perjalanan berakhir di taman.", facts: () => [['north', `${M.NORTH3} blocks`], ['east', `${M.EAST3} blocks`]] },
  compass3: { text: "Utara berada di atas peta.", facts: () => [['up', 'north'], ['down', 'south'], ['right', 'east'], ['left', 'west']] },
  walker3: { text: "Mula-mula ke utara, kemudian ke timur.", facts: s => [['now', M.dir3(s.c)]] },
  land4: { text: "Gunung, bukit, dataran dan pulau.", facts: () => M.FORMS4.filter(([k]) => ['mountain', 'hill', 'plain', 'island'].includes(k)).map(([k, w]) => [k, w]) },
  water4: { text: "Sebuah sungai, sebuah tasik dan lautan.", facts: () => M.FORMS4.filter(([k]) => ['river', 'lake', 'ocean'].includes(k)).map(([k, w]) => [k, w]) },
  pin4: { text: "Yang disebut sekarang.", facts: s => [[M.FORMS4[M.form4(s.c)][0], M.FORMS4[M.form4(s.c)][1]]] },
  world5: { text: "Glob berputar, seperti Bumi setiap hari.", facts: s => [["menghadap anda", M.facing(s.c)], ['continents', `${M.CONTINENTS.length}`], ['oceans', `${M.OCEANS.length}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/mapsk2h.mjs
