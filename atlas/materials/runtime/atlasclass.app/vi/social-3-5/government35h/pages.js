// The Constitution and our government, page by page: text on the left; for the figure the camera, the one lit thing and
// which scene's readout shows. Every date, number and rule comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const BR = { target: [ST.branches, 0.6, 0.2], az: 0, el: 40, dist: 46 };
const [rx, rz] = mapPt(-77, 38.8);

export const PAGES = [
  {
    kicker: "Chương 6", title: "Hiến pháp và chính phủ của chúng ta", sub: "ba nhánh, ba cấp và các quyền của chúng ta",
    body: `
      <p class="lede"><b>Hiến pháp</b> là bản kế hoạch cho chính quyền của Hoa Kỳ. Nó là luật cao nhất của đất nước.</p>
      <p>Nó chia chính quyền quốc gia thành ba <b>nhánh</b>, để không một người hay một nhóm nào nắm toàn bộ quyền lực:</p>
      ${rows(['branch', 'who', "công việc của nó"], M.BRANCHES.map(b => [b.name, b.who, b.job]))}
      <p>Hình thắp sáng lần lượt từng nhánh.</p>`,
    cam: BR, lit: 'leg', look: { checks: 0 }, scene: 'branches',
    fig: "Ba nhánh của chính quyền",
  },
  {
    kicker: "6.1 · Lớp 5", title: "Soạn thảo Hiến pháp", sub: "một kế hoạch mạnh hơn cho một quốc gia mới",
    body: `
      <p class="lede">Kế hoạch đầu tiên của Hoa Kỳ, <b>Các Điều khoản Liên bang</b>, làm cho chính quyền quốc gia yếu. Nó không thể thu thuế, và không có tổng thống cũng như không có tòa án quốc gia.</p>
      <p>Năm ${M.CONVENTION.year}, ${M.CONVENTION.delegates} đại biểu họp ở ${M.CONVENTION.place} để viết một kế hoạch mới. ${M.CONVENTION.signers} người trong số họ đã ký Hiến pháp vào ${M.CONVENTION.signed}. Nó bắt đầu bằng <b>Lời mở đầu</b>:</p>
      <blockquote>“${M.PREAMBLE}”</blockquote>
      <p>${M.NEEDED} trong số 13 bang phải <b>phê chuẩn</b>, tức là chấp thuận, nó. New Hampshire là bang thứ ${M.ord(M.NEEDED)}, vào tháng 6 năm 1788. George Washington trở thành Tổng thống đầu tiên vào năm 1789.</p>`,
    cam: { target: [rx, 0, rz], az: 0, el: 60, dist: 66 }, lit: 'ratified', look: { checks: 0 }, scene: 'ratify',
    fig: "Các bang phê chuẩn, từng bang một",
  },
  {
    kicker: "6.2 · Lớp 5", title: "Ba nhánh quyền lực", sub: "làm ra, thi hành và giải thích các đạo luật",
    body: `
      <ul class="rules">
        ${M.BRANCHES.map(b => `<li><b>Nhánh ${b.name}</b>: ${b.who}. Nó ${b.job}. Nó có ${b.parts}.</li>`).join('\n        ')}
      </ul>
      <p>Một dự luật trở thành luật khi cả hai viện của Quốc hội thông qua và Tổng thống ký.</p>
      <p>Mỗi bang có ${M.SENATE / 50} thượng nghị sĩ, nên tổng cộng là ${M.SENATE}. Hạ viện có ${M.HOUSE} thành viên, được chia cho các bang theo số người sống ở mỗi bang.</p>`,
    cam: BR, lit: 'exe', look: { checks: 0 }, scene: 'branches',
    fig: "Quốc hội, Tổng thống và Tòa án",
  },
  {
    kicker: "6.3 · Lớp 5", title: "Kiểm soát và cân bằng", sub: "mỗi nhánh có thể ngăn chặn các nhánh khác",
    body: `
      <p class="lede">Hiến pháp cho mỗi nhánh những cách để <b>kiểm soát</b>, tức là hạn chế, hai nhánh còn lại. Điều này giữ cho quyền lực được <b>cân bằng</b>.</p>
      <ul class="rules">
        ${M.CHECKS.map(k => `<li>${k[2]}</li>`).join('\n        ')}
      </ul>
      <p>Mũi tên xanh trong hình cho thấy từng sự kiểm soát, từ nhánh sử dụng nó đến nhánh bị nó hạn chế.</p>`,
    cam: BR, lit: 'checks', look: { checks: 1 }, scene: 'branches',
    fig: "Sự kiểm soát đi qua lại giữa các nhánh",
  },
  {
    kicker: "6.4 · Lớp 3–4", title: "Liên bang, bang và địa phương", sub: "ba cấp chính quyền",
    body: `
      <p class="lede">Bạn sống dưới ba cấp chính quyền cùng một lúc. Mỗi cấp có một người đứng đầu và một nhóm làm ra luật của cấp đó.</p>
      ${rows(['level', 'leader', "một số việc nó làm"], M.LEVELS.map(l => [l.name, l.leader, l.does]))}
      <p>Những người làm luật là ${M.LEVELS.map(l => `${l.laws} (${l.key})`).join(', ')}.</p>
      <p>Mỗi bang có một bản hiến pháp và ba nhánh riêng, giống như chính quyền quốc gia. Chính quyền địa phương lo những việc gần nhà nhất.</p>`,
    cam: { target: [ST.levels, 0.8, 0], az: 0, el: 38, dist: 40 }, lit: 'local', look: { checks: 0 }, scene: 'levels',
    fig: "Liên bang, bang và địa phương",
  },
  {
    kicker: "6.5 · Lớp 5", title: "Quyền và trách nhiệm", sub: "Tuyên ngôn Nhân quyền, và những việc công dân làm",
    body: `
      <p class="lede"><b>Tuyên ngôn Nhân quyền</b> là ${M.BILL.amendments} <b>tu chính án</b> đầu tiên, tức là những thay đổi, của Hiến pháp. Chúng được thêm vào năm ${M.BILL.ratified} để bảo vệ quyền của người dân.</p>
      <p>Tu chính án thứ nhất bảo vệ năm quyền tự do: ${M.FREEDOMS.slice(0, -1).join(', ')} và ${M.FREEDOMS.at(-1)}. Ngày nay Hiến pháp có ${M.BILL.total} tu chính án.</p>
      <p>Công dân cũng có <b>trách nhiệm</b>:</p>
      <ul class="rules">
        <li>Đi bầu cử, từ ${M.BILL.votingAge} tuổi.</li>
        <li>Tuân thủ pháp luật và đóng thuế.</li>
        <li>Làm bồi thẩm viên khi được triệu tập.</li>
        <li>Luôn cập nhật thông tin và tôn trọng quyền của người khác.</li>
      </ul>`,
    cam: { target: [ST.rights, 0.6, 0], az: 0, el: 30, dist: 40 }, lit: 'bill', look: { checks: 0 }, scene: 'rights',
    fig: "Mười tu chính án của Tuyên ngôn Nhân quyền",
  },
];

const c = s => s.c;
const branch = k => M.BRANCHES.find(b => b.key === k);
export const PLATES = {
  mall: { text: "Chính phủ liên bang họp ở Washington, D.C.", facts: () => [['branches', String(M.BRANCHES.length)]] },
  leg: { text: "Tòa nhà Capitol, nơi Quốc hội họp: Thượng viện ở một cánh, Hạ viện ở cánh kia.", facts: () => [['job', branch('leg').job], ['senators', String(M.SENATE)], ['representatives', String(M.HOUSE)]] },
  exe: { text: "Nhà Trắng, nơi Tổng thống sống và làm việc.", facts: () => [['job', branch('exe').job], ['term', `${M.TERM} năm, tối đa hai nhiệm kì`]] },
  jud: { text: "Tòa án Tối cao, tòa án cao nhất cả nước.", facts: () => [['job', branch('jud').job], ['justices', String(M.JUSTICES)]] },
  checks: { text: "Một sự kiềm chế: một nhánh hạn chế nhánh khác.", facts: s => { const k = M.CHECKS[M.checkAt(c(s))]; return [['from', branch(k[0]).name], ['to', branch(k[1]).name]]; } },
  states: { text: "Mười ba bang, mỗi bang tự quyết định có phê chuẩn hay không.", facts: () => [['needed', `${M.NEEDED} trên 13`]] },
  ratified: { text: "Các bang đã phê chuẩn, theo thứ tự. Màu xanh: New Hampshire, bang thứ chín, làm cho Hiến pháp có hiệu lực.", facts: s => { const n = M.ratified(c(s)); return [['ratified', `${n} trên 13`], ...(n ? [['latest', `${M.RATIFY[n - 1][1]}, ${M.RATIFY[n - 1][2]}`]] : [])]; } },
  federal: { text: "Chính phủ liên bang phục vụ cả nước.", facts: () => [['leader', M.LEVELS[0].leader], ['lawmakers', M.LEVELS[0].laws]] },
  state: { text: "Chính quyền mỗi bang phục vụ người dân của bang đó.", facts: () => [['leader', M.LEVELS[1].leader], ['lawmakers', M.LEVELS[1].laws]] },
  local: { text: "Chính quyền địa phương phục vụ một thành phố, thị trấn hoặc hạt.", facts: () => [['leader', M.LEVELS[2].leader], ['lawmakers', M.LEVELS[2].laws]] },
  citizens: { text: "Mỗi công dân sống dưới cả ba cấp chính quyền cùng một lúc.", facts: () => [['levels', '3']] },
  bill: { text: `Tuyên ngôn Nhân quyền: ${M.BILL.amendments} tu chính án đầu tiên, được thêm vào năm ${M.BILL.ratified}.`, facts: s => { const k = M.rightAt(c(s)); return [['amendment', M.ord(k + 1)], ['protects', M.RIGHTS[k]]]; } },
  vote: { text: "Bỏ phiếu: quyền và trách nhiệm của công dân.", facts: () => [["tuổi bầu cử", String(M.BILL.votingAge)], ['since', String(M.BILL.votingYear)]] },
};
