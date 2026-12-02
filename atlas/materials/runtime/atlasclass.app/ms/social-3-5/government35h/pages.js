// The Constitution and our government, page by page: text on the left; for the figure the camera, the one lit thing and
// which scene's readout shows. Every date, number and rule comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const BR = { target: [ST.branches, 0.6, 0.2], az: 0, el: 40, dist: 46 };
const [rx, rz] = mapPt(-77, 38.8);

export const PAGES = [
  {
    kicker: "Bab 6", title: "Perlembagaan dan kerajaan kita", sub: "tiga cabang, tiga peringkat, dan hak kita",
    body: `
      <p class="lede"><b>Perlembagaan</b> ialah pelan untuk kerajaan Amerika Syarikat. Ia ialah undang-undang tertinggi di negara itu.</p>
      <p>Ia membahagikan kerajaan kebangsaan kepada tiga <b>cabang</b>, supaya tiada seorang atau sekumpulan orang pun yang memegang semua kuasa:</p>
      ${rows(['branch', 'who', "tugasnya"], M.BRANCHES.map(b => [b.name, b.who, b.job]))}
      <p>Rajah itu menerangi setiap cabang bergilir-gilir.</p>`,
    cam: BR, lit: 'leg', look: { checks: 0 }, scene: 'branches',
    fig: "Tiga cabang kerajaan",
  },
  {
    kicker: "6.1 · Tahun 5", title: "Menulis Perlembagaan", sub: "pelan yang lebih kukuh untuk sebuah negara baharu",
    body: `
      <p class="lede">Pelan pertama untuk Amerika Syarikat, iaitu <b>Articles of Confederation</b>, menjadikan kerajaan kebangsaan lemah. Ia tidak boleh memungut cukai, dan tidak mempunyai presiden mahupun mahkamah kebangsaan.</p>
      <p>Pada ${M.CONVENTION.year}, ${M.CONVENTION.delegates} perwakilan bertemu di ${M.CONVENTION.place} untuk menulis pelan baharu. ${M.CONVENTION.signers} daripada mereka menandatangani Perlembagaan pada ${M.CONVENTION.signed}. Ia bermula dengan <b>Mukadimah</b>:</p>
      <blockquote>“${M.PREAMBLE}”</blockquote>
      <p>${M.NEEDED} daripada 13 negeri perlu <b>meratifikasi</b>, atau meluluskannya. New Hampshire ialah yang ke-${M.ord(M.NEEDED)}, pada Jun 1788. George Washington menjadi Presiden pertama pada 1789.</p>`,
    cam: { target: [rx, 0, rz], az: 0, el: 60, dist: 66 }, lit: 'ratified', look: { checks: 0 }, scene: 'ratify',
    fig: "Negeri-negeri meratifikasi, satu demi satu",
  },
  {
    kicker: "6.2 · Tahun 5", title: "Tiga cabang", sub: "membuat, melaksanakan dan menerangkan undang-undang",
    body: `
      <ul class="rules">
        ${M.BRANCHES.map(b => `<li>Cabang <b>${b.name}</b>: ${b.who}. Ia ${b.job}. Ia mempunyai ${b.parts}.</li>`).join('\n        ')}
      </ul>
      <p>Rang undang-undang menjadi undang-undang apabila kedua-dua dewan Kongres meluluskannya dan Presiden menandatanganinya.</p>
      <p>Setiap negeri mempunyai ${M.SENATE / 50} senator, jadi ${M.SENATE} kesemuanya. Dewan Perwakilan mempunyai ${M.HOUSE} ahli, dibahagikan antara negeri mengikut bilangan penduduk di setiap negeri.</p>`,
    cam: BR, lit: 'exe', look: { checks: 0 }, scene: 'branches',
    fig: "Kongres, Presiden dan Mahkamah",
  },
  {
    kicker: "6.3 · Tahun 5", title: "Semak dan imbang", sub: "setiap cabang boleh menghentikan yang lain",
    body: `
      <p class="lede">Perlembagaan memberi setiap cabang cara untuk <b>menyemak</b>, atau mengehadkan, dua cabang yang lain. Ini mengekalkan kuasa yang <b>seimbang</b>.</p>
      <ul class="rules">
        ${M.CHECKS.map(k => `<li>${k[2]}</li>`).join('\n        ')}
      </ul>
      <p>Anak panah biru dalam rajah menunjukkan setiap semakan, daripada cabang yang menggunakannya kepada cabang yang dihadkannya.</p>`,
    cam: BR, lit: 'checks', look: { checks: 1 }, scene: 'branches',
    fig: "Semakan berlaku antara cabang-cabang",
  },
  {
    kicker: "6.4 · Tahun 3–4", title: "Persekutuan, negeri dan tempatan", sub: "tiga peringkat kerajaan",
    body: `
      <p class="lede">Anda hidup di bawah tiga peringkat kerajaan sekali gus. Setiap peringkat mempunyai seorang pemimpin dan sekumpulan orang yang membuat undang-undangnya.</p>
      ${rows(['level', 'leader', "beberapa perkara yang dilakukannya"], M.LEVELS.map(l => [l.name, l.leader, l.does]))}
      <p>Pembuat undang-undang ialah ${M.LEVELS.map(l => `${l.laws} (${l.key})`).join(', ')}.</p>
      <p>Setiap negeri mempunyai perlembagaan dan tiga cabang sendiri, hampir sama seperti kerajaan kebangsaan. Kerajaan tempatan mengendalikan perkara yang paling dekat dengan rumah.</p>`,
    cam: { target: [ST.levels, 0.8, 0], az: 0, el: 38, dist: 40 }, lit: 'local', look: { checks: 0 }, scene: 'levels',
    fig: "Persekutuan, negeri dan tempatan",
  },
  {
    kicker: "6.5 · Tahun 5", title: "Hak dan tanggungjawab", sub: "Bill of Rights, dan apa yang dilakukan oleh warganegara",
    body: `
      <p class="lede"><b>Bill of Rights</b> ialah ${M.BILL.amendments} <b>pindaan</b> pertama, iaitu perubahan, kepada Perlembagaan. Pindaan itu ditambah pada ${M.BILL.ratified} untuk melindungi hak rakyat.</p>
      <p>Pindaan Pertama melindungi lima kebebasan: ${M.FREEDOMS.slice(0, -1).join(', ')} dan ${M.FREEDOMS.at(-1)}. Hari ini Perlembagaan mempunyai ${M.BILL.total} pindaan.</p>
      <p>Warganegara juga mempunyai <b>tanggungjawab</b>:</p>
      <ul class="rules">
        <li>Mengundi dalam pilihan raya, bermula pada umur ${M.BILL.votingAge}.</li>
        <li>Mematuhi undang-undang dan membayar cukai.</li>
        <li>Berkhidmat sebagai juri apabila dipanggil.</li>
        <li>Sentiasa peka dan menghormati hak orang lain.</li>
      </ul>`,
    cam: { target: [ST.rights, 0.6, 0], az: 0, el: 30, dist: 40 }, lit: 'bill', look: { checks: 0 }, scene: 'rights',
    fig: "Sepuluh pindaan dalam Bill of Rights",
  },
];

const c = s => s.c;
const branch = k => M.BRANCHES.find(b => b.key === k);
export const PLATES = {
  mall: { text: "Kerajaan negara bersidang di Washington, D.C.", facts: () => [['branches', String(M.BRANCHES.length)]] },
  leg: { text: "Capitol, tempat Kongres bersidang: Senat di satu sayap, Dewan Perwakilan di sayap yang satu lagi.", facts: () => [['job', branch('leg').job], ['senators', String(M.SENATE)], ['representatives', String(M.HOUSE)]] },
  exe: { text: "White House, tempat Presiden tinggal dan bekerja.", facts: () => [['job', branch('exe').job], ['term', `${M.TERM} tahun, paling banyak dua penggal`]] },
  jud: { text: "Mahkamah Agung, mahkamah tertinggi di negara ini.", facts: () => [['job', branch('jud').job], ['justices', String(M.JUSTICES)]] },
  checks: { text: "Satu semakan: satu cabang menghadkan cabang lain.", facts: s => { const k = M.CHECKS[M.checkAt(c(s))]; return [['from', branch(k[0]).name], ['to', branch(k[1]).name]]; } },
  states: { text: "Tiga belas negeri, setiap satu memutuskan sama ada hendak meratifikasi.", facts: () => [['needed', `${M.NEEDED} daripada 13`]] },
  ratified: { text: "Negeri yang telah meratifikasi, mengikut urutan. Biru: New Hampshire, yang kesembilan, yang menguatkuasakan Perlembagaan.", facts: s => { const n = M.ratified(c(s)); return [['ratified', `${n} daripada 13`], ...(n ? [['latest', `${M.RATIFY[n - 1][1]}, ${M.RATIFY[n - 1][2]}`]] : [])]; } },
  federal: { text: "Kerajaan persekutuan berkhidmat untuk seluruh negara.", facts: () => [['leader', M.LEVELS[0].leader], ['lawmakers', M.LEVELS[0].laws]] },
  state: { text: "Setiap kerajaan negeri berkhidmat untuk rakyat satu negeri.", facts: () => [['leader', M.LEVELS[1].leader], ['lawmakers', M.LEVELS[1].laws]] },
  local: { text: "Kerajaan tempatan berkhidmat untuk satu bandar raya, pekan atau daerah.", facts: () => [['leader', M.LEVELS[2].leader], ['lawmakers', M.LEVELS[2].laws]] },
  citizens: { text: "Setiap warganegara hidup di bawah ketiga-tiga peringkat sekali gus.", facts: () => [['levels', '3']] },
  bill: { text: `Bill of Rights: ${M.BILL.amendments} pindaan pertama, ditambah pada ${M.BILL.ratified}.`, facts: s => { const k = M.rightAt(c(s)); return [['amendment', M.ord(k + 1)], ['protects', M.RIGHTS[k]]]; } },
  vote: { text: "Mengundi: hak dan tanggungjawab warganegara.", facts: () => [["umur mengundi", String(M.BILL.votingAge)], ['since', String(M.BILL.votingYear)]] },
};
