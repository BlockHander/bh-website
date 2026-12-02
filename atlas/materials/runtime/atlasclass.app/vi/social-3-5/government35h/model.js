// The Constitution and our government: every date, number and rule the pages, figure, readouts and plates use. Pure
// functions of the clock. C3 indicators taught (not shown to students): D2.Civ.1.3-5 (the roles of officials at each
// level), D2.Civ.3.3-5 (the origins of the Constitution), D2.Civ.4.3-5 (how the government is organized), D2.Civ.5.3-5
// (levels of government), D2.Civ.8–10.3-5 (rights and civic virtues). Sources: National Archives (the Constitution and
// the Bill of Rights, their text and dates; the Preamble quoted from its transcription; 39 signers, September 17,
// 1787; the ratification dates); Senate and House historians (100 senators, 435 representatives); the Supreme Court
// (9 justices); the 22nd Amendment (two terms) and the 26th (voting at 18, 1971).
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, u) => { const v = clamp01((u - a) / (b - a)); return v * v * (3 - 2 * v); };

export const RUN = 20;
export const STILL = 9;
export const U = c => frac(c / RUN);

// ---------- 6.1 from the Articles to the Constitution ----------
export const ARTICLES = { written: 1777, inForce: 1781 };
export const CONVENTION = { year: 1787, place: "Philadelphia", delegates: 55, signed: "17 September, 1787", signers: 39 };
export const PREAMBLE = "We the People of the United States, in Order to form a more perfect Union, establish Justice, insure domestic Tranquility, provide for the common defence, promote the general Welfare, and secure the Blessings of Liberty to ourselves and our Posterity, do ordain and establish this Constitution for the United States of America.";
export const NEEDED = 9;   // of 13 states, to put it in force
// the states in the order they ratified, with the date
export const RATIFY = [
  ['DE', "Delaware", "7 tháng 12, 1787"], ['PA', "Pennsylvania", "12 tháng 12, 1787"], ['NJ', "New Jersey", "18 tháng 12, 1787"], ['GA', "Georgia", "2 tháng 1, 1788"],
  ['CT', "Connecticut", "9 tháng 1, 1788"], ['MA', "Massachusetts", "6 tháng 2, 1788"], ['MD', "Maryland", "28 tháng 4, 1788"], ['SC', "South Carolina", "23 tháng 5 năm 1788"],
  ['NH', "New Hampshire", "21 tháng 6, 1788"], ['VA', "Virginia", "25 tháng 6, 1788"], ['NY', "New York", "26 tháng 7, 1788"], ['NC', "North Carolina", "21 tháng 11, 1789"],
  ['RI', "Rhode Island", "29 tháng 5 năm 1790"],
];
// how many have ratified at time c (out, hold, back)
export const ratified = c => { const u = U(c), w = u < 0.5 ? smooth(0.04, 0.42, u) : 1 - smooth(0.62, 0.96, u); return Math.floor(w * RATIFY.length + 1e-6); };
export const orderOf = st => RATIFY.findIndex(r => r[0] === (st === 'ME' ? 'MA' : st === 'VT' ? '' : st));

// ---------- 6.2 the three branches ----------
export const BRANCHES = [
  { key: 'leg', name: "Lập pháp", who: "Quốc hội", job: "làm ra luật", parts: "Thượng viện (100: 2 người từ mỗi bang) và Hạ viện (435, nhiều hơn cho các bang đông dân hơn)" },
  { key: 'exe', name: "Hành pháp", who: "Tổng thống", job: "thi hành các đạo luật", parts: "Tổng thống, Phó Tổng thống và các bộ; một nhiệm kỳ là 4 năm, tối đa hai nhiệm kỳ" },
  { key: 'jud', name: "Tư pháp", who: "Tòa án Tối cao và các tòa án liên bang khác", job: "quyết định các điều luật có nghĩa là gì", parts: "9 thẩm phán của Tòa án Tối cao, họ phục vụ suốt đời" },
];
export const SENATE = 100, HOUSE = 435, JUSTICES = 9, TERM = 4;
export const branchAt = c => Math.floor(U(c) * BRANCHES.length);

// ---------- 6.3 checks and balances: [from, to, the check] ----------
export const CHECKS = [
  ['exe', 'leg', "Tổng thống có thể phủ quyết một dự luật mà Quốc hội đã thông qua.", 'veto'],
  ['leg', 'exe', "Quốc hội có thể bác bỏ một quyết định phủ quyết bằng hai phần ba số phiếu của mỗi viện.", 'override'],
  ['exe', 'jud', "Tổng thống chọn các thẩm phán liên bang.", "chọn thẩm phán"],
  ['leg', 'jud', "Thượng viện phải chấp thuận các thẩm phán.", "chấp thuận thẩm phán"],
  ['jud', 'leg', "Các tòa án có thể hủy bỏ một đạo luật vi phạm Hiến pháp.", "hủy bỏ một đạo luật"],
];
export const checkAt = c => Math.floor(U(c) * CHECKS.length);
export const flight = c => { const p = U(c) * CHECKS.length; return smooth(0.1, 0.75, p - Math.floor(p)); };

// ---------- 6.4 three levels ----------
export const LEVELS = [
  { key: 'federal', name: "Liên bang (quốc gia)", leader: "Tổng thống", laws: "Quốc hội", does: "in tiền, điều hành lực lượng vũ trang và các công viên quốc gia, ký kết các hiệp ước" },
  { key: 'state', name: "Bang", leader: "thống đốc", laws: "cơ quan lập pháp của bang", does: "cấp bằng lái xe, xây đường cao tốc của bang, đặt ra quy định cho trường học" },
  { key: 'local', name: "Địa phương (thành phố, thị trấn hoặc quận)", leader: "một thị trưởng hoặc người đứng đầu quận", laws: "một hội đồng thành phố hoặc hội đồng quận", does: "điều hành cảnh sát và sở cứu hỏa, thư viện, công viên và việc thu gom rác" },
];
export const levelAt = c => Math.floor(U(c) * LEVELS.length);

// ---------- 6.5 the Bill of Rights, 1791 ----------
export const BILL = { ratified: 1791, amendments: 10, total: 27, votingAge: 18, votingYear: 1971 };
export const RIGHTS = [
  "tự do tôn giáo, ngôn luận và báo chí, được tụ họp hòa bình, và được yêu cầu chính phủ sửa chữa những điều sai trái",
  "quyền được giữ và mang vũ khí",
  "không giữ binh lính trong nhà dân vào thời bình nếu họ không đồng ý",
  "không có những cuộc khám xét hoặc tịch thu vô lý",
  "đối xử công bằng với người bị buộc tội; không ai bị buộc phải nói chống lại chính mình",
  "một phiên tòa nhanh chóng, công khai có bồi thẩm đoàn và luật sư",
  "một phiên tòa có bồi thẩm đoàn trong nhiều loại vụ án khác",
  "không có hình phạt tàn ác và bất thường",
  "người dân còn có những quyền khác ngoài những quyền đã được liệt kê",
  "những quyền lực không trao cho chính phủ quốc gia thì thuộc về các bang hoặc người dân",
];
export const FREEDOMS = ['religion', 'speech', 'press', 'assembly', 'petition'];
export const rightAt = c => Math.floor(U(c) * RIGHTS.length);
export const ord = n => n + (n % 10 === 1 && n !== 11 ? 'st' : n % 10 === 2 && n !== 12 ? 'nd' : n % 10 === 3 && n !== 13 ? 'rd' : 'th');
