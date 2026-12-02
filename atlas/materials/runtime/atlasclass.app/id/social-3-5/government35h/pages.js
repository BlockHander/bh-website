// The Constitution and our government, page by page: text on the left; for the figure the camera, the one lit thing and
// which scene's readout shows. Every date, number and rule comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const BR = { target: [ST.branches, 0.6, 0.2], az: 0, el: 40, dist: 46 };
const [rx, rz] = mapPt(-77, 38.8);

export const PAGES = [
  {
    kicker: "Bab 6", title: "Konstitusi dan pemerintahan kita", sub: "tiga cabang, tiga tingkat, dan hak-hak kita",
    body: `
      <p class="lede"><b>Konstitusi</b> adalah rencana pemerintahan Amerika Serikat. Konstitusi adalah hukum tertinggi di negeri ini.</p>
      <p>Konstitusi membagi pemerintah nasional menjadi tiga <b>cabang</b>, supaya tidak ada satu orang atau kelompok yang memegang semua kekuasaan:</p>
      ${rows(['branch', 'who', "tugasnya"], M.BRANCHES.map(b => [b.name, b.who, b.job]))}
      <p>Gambar ini menyalakan setiap cabang secara bergantian.</p>`,
    cam: BR, lit: 'leg', look: { checks: 0 }, scene: 'branches',
    fig: "Tiga cabang pemerintahan",
  },
  {
    kicker: "6.1 · Kelas 5", title: "Menulis Konstitusi", sub: "rencana yang lebih kuat untuk sebuah bangsa baru",
    body: `
      <p class="lede">Rencana pertama untuk Amerika Serikat, <b>Articles of Confederation</b>, membuat pemerintah nasional lemah. Pemerintah tidak bisa memungut pajak, dan tidak punya presiden maupun pengadilan nasional.</p>
      <p>Pada ${M.CONVENTION.year}, ${M.CONVENTION.delegates} delegasi bertemu di ${M.CONVENTION.place} untuk menulis rencana baru. ${M.CONVENTION.signers} dari mereka menandatangani Konstitusi pada ${M.CONVENTION.signed}. Konstitusi dibuka dengan <b>Preamble</b>:</p>
      <blockquote>“${M.PREAMBLE}”</blockquote>
      <p>${M.NEEDED} dari 13 negara bagian harus <b>meratifikasi</b>, atau menyetujuinya. New Hampshire adalah yang ke-${M.ord(M.NEEDED)}, pada Juni 1788. George Washington menjadi Presiden pertama pada 1789.</p>`,
    cam: { target: [rx, 0, rz], az: 0, el: 60, dist: 66 }, lit: 'ratified', look: { checks: 0 }, scene: 'ratify',
    fig: "Negara-negara bagian meratifikasi, satu per satu",
  },
  {
    kicker: "6.2 · Kelas 5", title: "Tiga cabang", sub: "membuat, menjalankan, dan menjelaskan undang-undang",
    body: `
      <ul class="rules">
        ${M.BRANCHES.map(b => `<li><b>Cabang ${b.name}</b>: ${b.who}. Cabang ini ${b.job}. Cabang ini memiliki ${b.parts}.</li>`).join('\n        ')}
      </ul>
      <p>Rancangan undang-undang menjadi undang-undang saat kedua majelis Kongres mengesahkannya dan Presiden menandatanganinya.</p>
      <p>Setiap negara bagian punya ${M.SENATE / 50} senator, jadi totalnya ${M.SENATE}. House punya ${M.HOUSE} anggota, dibagi di antara negara bagian menurut jumlah penduduknya.</p>`,
    cam: BR, lit: 'exe', look: { checks: 0 }, scene: 'branches',
    fig: "Kongres, Presiden, dan Pengadilan",
  },
  {
    kicker: "6.3 · Kelas 5", title: "Checks and balances", sub: "setiap cabang dapat menghentikan yang lain",
    body: `
      <p class="lede">Konstitusi memberi setiap cabang cara untuk <b>mengawasi</b>, atau membatasi, dua cabang lainnya. Ini menjaga kekuasaan tetap <b>seimbang</b>.</p>
      <ul class="rules">
        ${M.CHECKS.map(k => `<li>${k[2]}</li>`).join('\n        ')}
      </ul>
      <p>Anak panah biru pada gambar menunjukkan setiap pengawasan, dari cabang yang memakainya ke cabang yang dibatasinya.</p>`,
    cam: BR, lit: 'checks', look: { checks: 1 }, scene: 'branches',
    fig: "Pengawasan berjalan antarcabang",
  },
  {
    kicker: "6.4 · Kelas 3–4", title: "Federal, negara bagian, dan lokal", sub: "tiga tingkat pemerintahan",
    body: `
      <p class="lede">Kamu hidup di bawah tiga tingkat pemerintahan sekaligus. Setiap tingkat punya seorang pemimpin dan sekelompok orang yang membuat undang-undangnya.</p>
      ${rows(['level', 'leader', "beberapa hal yang dilakukannya"], M.LEVELS.map(l => [l.name, l.leader, l.does]))}
      <p>Pembuat undang-undangnya adalah ${M.LEVELS.map(l => `${l.laws} (${l.key})`).join(', ')}.</p>
      <p>Setiap negara bagian punya konstitusi dan tiga cabang sendiri, mirip dengan pemerintah nasional. Pemerintah lokal mengurus hal-hal yang paling dekat dengan rumah.</p>`,
    cam: { target: [ST.levels, 0.8, 0], az: 0, el: 38, dist: 40 }, lit: 'local', look: { checks: 0 }, scene: 'levels',
    fig: "Federal, negara bagian, dan lokal",
  },
  {
    kicker: "6.5 · Kelas 5", title: "Hak dan tanggung jawab", sub: "Bill of Rights, dan apa yang dilakukan warga negara",
    body: `
      <p class="lede"><b>Bill of Rights</b> adalah ${M.BILL.amendments} <b>amendemen</b> pertama, atau perubahan, pada Konstitusi. Amendemen itu ditambahkan pada ${M.BILL.ratified} untuk melindungi hak-hak rakyat.</p>
      <p>Amendemen Pertama melindungi lima kebebasan: ${M.FREEDOMS.slice(0, -1).join(', ')} dan ${M.FREEDOMS.at(-1)}. Sekarang Konstitusi memiliki ${M.BILL.total} amendemen.</p>
      <p>Warga negara juga punya <b>tanggung jawab</b>:</p>
      <ul class="rules">
        <li>Memilih dalam pemilihan umum, mulai usia ${M.BILL.votingAge}.</li>
        <li>Menaati hukum dan membayar pajak.</li>
        <li>Menjadi juri ketika dipanggil.</li>
        <li>Tetap mengikuti informasi, dan menghormati hak orang lain.</li>
      </ul>`,
    cam: { target: [ST.rights, 0.6, 0], az: 0, el: 30, dist: 40 }, lit: 'bill', look: { checks: 0 }, scene: 'rights',
    fig: "Sepuluh amendemen dalam Bill of Rights",
  },
];

const c = s => s.c;
const branch = k => M.BRANCHES.find(b => b.key === k);
export const PLATES = {
  mall: { text: "Pemerintah nasional bersidang di Washington, D.C.", facts: () => [['branches', String(M.BRANCHES.length)]] },
  leg: { text: "Capitol, tempat Kongres bersidang: Senat di satu sayap, DPR di sayap lainnya.", facts: () => [['job', branch('leg').job], ['senators', String(M.SENATE)], ['representatives', String(M.HOUSE)]] },
  exe: { text: "White House, tempat Presiden tinggal dan bekerja.", facts: () => [['job', branch('exe').job], ['term', `${M.TERM} tahun, paling banyak dua kali`]] },
  jud: { text: "Mahkamah Agung, pengadilan tertinggi di negara ini.", facts: () => [['job', branch('jud').job], ['justices', String(M.JUSTICES)]] },
  checks: { text: "Pengawasan: satu cabang membatasi cabang lain.", facts: s => { const k = M.CHECKS[M.checkAt(c(s))]; return [['from', branch(k[0]).name], ['to', branch(k[1]).name]]; } },
  states: { text: "Tiga belas negara bagian, masing-masing memutuskan apakah akan meratifikasi.", facts: () => [['needed', `${M.NEEDED} dari 13`]] },
  ratified: { text: "Negara bagian yang sudah meratifikasi, berurutan. Biru: New Hampshire, yang kesembilan, yang membuat Konstitusi berlaku.", facts: s => { const n = M.ratified(c(s)); return [['ratified', `${n} dari 13`], ...(n ? [['latest', `${M.RATIFY[n - 1][1]}, ${M.RATIFY[n - 1][2]}`]] : [])]; } },
  federal: { text: "Pemerintah federal melayani seluruh negara.", facts: () => [['leader', M.LEVELS[0].leader], ['lawmakers', M.LEVELS[0].laws]] },
  state: { text: "Setiap pemerintah negara bagian melayani rakyat satu negara bagian.", facts: () => [['leader', M.LEVELS[1].leader], ['lawmakers', M.LEVELS[1].laws]] },
  local: { text: "Pemerintah daerah melayani satu kota, kota kecil, atau kabupaten.", facts: () => [['leader', M.LEVELS[2].leader], ['lawmakers', M.LEVELS[2].laws]] },
  citizens: { text: "Setiap warga negara hidup di bawah ketiga tingkat itu sekaligus.", facts: () => [['levels', '3']] },
  bill: { text: `Bill of Rights: ${M.BILL.amendments} amendemen pertama, ditambahkan pada ${M.BILL.ratified}.`, facts: s => { const k = M.rightAt(c(s)); return [['amendment', M.ord(k + 1)], ['protects', M.RIGHTS[k]]]; } },
  vote: { text: "Memilih: hak sekaligus tanggung jawab warga negara.", facts: () => [["usia memilih", String(M.BILL.votingAge)], ['since', String(M.BILL.votingYear)]] },
};
