// Period 7 (1890–1945) model: every number the pages, readouts, plates and questions quote, and every date the
// figure plays. Pure functions; each scene reads one clock (seconds) through the helpers below, and every loop closes
// on itself. Dates are decimal years (D(1898, 5, 1) = 1 May 1898). Sources in the comments; where the sources disagree
// the range is given and the text says so.
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
export const lin = (a, b, x) => clamp01((x - a) / (b - a));
const DAYS = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
export const D = (y, m = 1, d = 1) => y + (DAYS[m - 1] + d - 1) / 365;
const MON = ["Tháng 1", "Tháng 2", "Tháng 3", "Tháng 4", "Tháng 5", "Tháng 6", "Tháng 7", "Tháng 8", "Tháng 9", "Tháng 10", "Tháng 11", "Tháng 12"];
export const month = t => `${MON[Math.min(11, Math.floor(frac(t) * 12 + 1e-6))]} ${Math.floor(t)}`;
export const day = t => { const y = Math.floor(t), n = Math.round(frac(t) * 365); let m = 11; while (m > 0 && DAYS[m] > n) m--; return `${n - DAYS[m] + 1} ${MON[m]} ${y}`; };
// a date run: forward from d0 to d1 over most of the loop, a hold, then a quick, smooth rewind (nothing jumps)
export const playDate = (u, d0, d1, hold = 0.88) => d0 + (d1 - d0) * (u < hold ? lin(0.03, hold - 0.08, u) : 1 - smooth(hold, 0.995, u));
const ev = (list, t) => { let s = list[0]; for (const e of list) if (t >= e[0]) s = e; return s; };
// a scene's place in its loop; c is null under reduced motion, and the scene shows its chosen still moment
export const runU = (c, run, still = 0.6) => c == null ? still : frac(c / run);
// the u at which playDate shows `date` (for a still)
export const uFor = (d0, d1, date, hold = 0.88) => 0.03 + (hold - 0.11) * (date - d0) / (d1 - d0);

// ---------- Period 7 cover: 1890–1945 on the Atlantic, with the headline of each stretch ----------
export const COVER = { run: 40, from: 1890, to: 1945 };
export const coverYear = c => playDate(runU(c, COVER.run, uFor(COVER.from, COVER.to + 0.6, 1942.6)), COVER.from, COVER.to + 0.6);
export const HEAD = [
  [1890, "biên giới được tuyên bố đã khép lại (điều tra dân số 1890)"], [1898, "chiến tranh với Tây Ban Nha: một đế quốc hải ngoại"], [1901, "Theodore Roosevelt: Thời đại Cấp tiến"],
  [1914, "Kênh đào Panama khai thông"], [1917, "Mỹ tham gia Thế chiến thứ nhất"], [1919, "Thượng viện bác bỏ Hội Quốc Liên"],
  [1920, "thập niên 1920: radio, ô tô, hạn ngạch"], [1929, "vụ sụp đổ: Đại suy thoái"], [1933, "Chính sách Kinh tế Mới (New Deal)"],
  [1939, "chiến tranh ở châu Âu; Mỹ trung lập"], [1941, "Trân Châu Cảng: Mỹ bước vào chiến tranh"], [1945, "chiến thắng; Liên Hợp Quốc"],
];
export const headline = t => ev(HEAD, t)[1];

// ---------- 7.2 the debate over empire (Senate votes on the Treaty of Paris, Senate.gov / history.state.gov) ----------
export const TREATY = { yea: 57, nay: 27, needed: 2 / 3, date: D(1899, 2, 6), price: 20e6 };   // 6 Feb 1899; $20 million to Spain
export const TREATY_NEED = Math.ceil((TREATY.yea + TREATY.nay) * TREATY.needed);         // 56 of the 84 voting
export const DEBATE = { run: 16 };
// the arguments, as the figure's blocks (weights are the figure's, not a measure)
export const PRO = [
  ['markets', "thị trường mới cho hàng hóa dư thừa (cuộc suy thoái thập niên 1890)", 1.0],
  ["sức mạnh hải quân", "Mahan: một hải quân, các trạm tiếp than và một con kênh", 1.0],
  ["biên giới đã khép lại", "Turner, 1893: biên giới không còn nữa", 0.8],
  ["sứ mệnh “khai hóa”", "các thuyết chủng tộc, thuyết Darwin xã hội, các nhà truyền giáo", 0.9],
  ['rivals', "châu Âu và Nhật Bản đang chia nhau châu Phi và châu Á", 0.8],
];
export const CON = [
  ['consent', "quyền tự quyết: chính quyền dựa trên sự đồng thuận", 1.0],
  ["Hiến pháp", "một nền cộng hòa không nên cai trị thuộc địa", 0.9],
  ['race', "nỗi sợ sáp nhập các dân tộc không phải da trắng", 0.8],
  ['tradition', "lời cảnh báo của Washington chống lại việc dính líu vào các mối quan hệ ngoại quốc", 0.8],
  ['cost', "quân đội, chiến tranh và lao động thuộc địa cạnh tranh", 0.6],
];
export const debateU = c => runU(c, DEBATE.run, 0.8);

// ---------- 7.3 the Spanish–American War, 1898, and the Philippine–American War, 1899–1902 ----------
export const WAR98 = { run: 30, d0: D(1898, 2, 1), d1: D(1902, 7, 15) };
// the date runs slowly through 1898 (two thirds of the loop) and quickly through the Philippine war
export const war98Date = c => {
  const u = runU(c, WAR98.run, 0.46), w = u < 0.88 ? lin(0.03, 0.8, u) : 1 - smooth(0.88, 0.995, u), k = 0.66, mid = D(1899, 2, 6);
  return w < k ? WAR98.d0 + (mid - WAR98.d0) * w / k : mid + (WAR98.d1 - mid) * (w - k) / (1 - k);
};
// NPS, Library of Congress (“The World of 1898”), history.state.gov
export const EV98 = [
  [D(1898, 2, 15), "Tàu USS Maine nổ tung trong cảng Havana", 'maine', [-82.35, 23.14]],
  [D(1898, 4, 25), "Quốc hội tuyên chiến (tính từ ngày 21 tháng 4)", 'war', null],
  [D(1898, 5, 1), "Dewey tiêu diệt hạm đội Tây Ban Nha ở vịnh Manila", 'manila', [120.9, 14.55]],
  [D(1898, 6, 20), "Mỹ chiếm Guam", 'guam', [144.8, 13.45]],
  [D(1898, 7, 1), "Đồi San Juan và El Caney, ngoại ô Santiago", 'sanjuan', [-75.8, 20.03]],
  [D(1898, 7, 3), "hạm đội Tây Ban Nha bị tiêu diệt ngoài khơi Santiago", 'santiago', [-76.2, 19.85]],
  [D(1898, 7, 7), "Hawaii bị sáp nhập bằng nghị quyết chung", 'hawaii', [-157.9, 21.3]],
  [D(1898, 7, 25), "quân Mỹ đổ bộ lên Puerto Rico, tại Guánica", 'pr', [-66.9, 17.97]],
  [D(1898, 8, 12), 'armistice', 'arm', null],
  [D(1898, 8, 13), "Manila thất thủ", 'manila2', null],
  [D(1898, 12, 10), "Hiệp ước Paris được ký", 'paris', null],
  [D(1899, 2, 4), "giao tranh nổ ra ở Manila: Chiến tranh Philippines–Mỹ", 'phwar', null],
  [D(1899, 2, 6), `Thượng viện phê chuẩn hiệp ước, ${TREATY.yea}–${TREATY.nay}`, 'ratify', null],
  [D(1901, 3, 23), "Aguinaldo bị bắt", 'agui', null],
  [D(1902, 7, 4), "chiến tranh được tuyên bố kết thúc (giao tranh vẫn tiếp diễn ở miền nam)", 'over', null],
];
export const event98 = t => ev(EV98, t)[1];
// the war's cost (history.state.gov; Office of the Historian): US deaths in 1898 about 2,400 (fewer than 400 in combat);
// the Philippine–American War: over 4,200 US dead; Filipino dead about 20,000 combatants and 200,000 or more civilians
export const COST98 = { usDead: "khoảng 2,400", combat: "dưới 400", phUS: "hơn 4,200", phFil: "hơn 20,000", phCiv: "có thể lên tới 200,000" };

// ---------- 7.3 the Panama Canal: New York to San Francisco (nautical miles, period figures, about 1913) ----------
export const CANAL = { horn: 13135, panama: 5262, opened: D(1914, 8, 15), zone: D(1903, 11, 18), cost: 375e6, workers: "khoảng 5,600" };
export const CANAL_SAVE = CANAL.horn - CANAL.panama;

// ---------- 7.4 the Progressives: what passed, and when (NARA, Congress.gov) ----------
export const PROG = { run: 24, from: 1900, to: 1921 };
export const progYear = c => playDate(runU(c, PROG.run, 0.82), PROG.from, PROG.to);
// [year, short name, row: 0 cities & states, 1 national laws, 2 amendments, what it did]
export const REFORMS = [
  [D(1900, 9, 8), "Galveston", 0, "chính quyền theo ủy ban sau trận bão (1901)"],
  [D(1902, 6, 2), "Oregon", 0, "sáng kiến luật và trưng cầu dân ý"],
  [D(1903, 5, 1), "Wisconsin", 0, "bầu sơ bộ trực tiếp: “Ý tưởng Wisconsin” của La Follette"],
  [D(1902, 6, 17), "Newlands", 1, "Đạo luật Khai hoang Newlands: đập và thủy lợi ở miền Tây"],
  [D(1903, 2, 19), "Elkins", 1, "Đạo luật Elkins: cấm các khoản hoàn giá của đường sắt"],
  [D(1906, 6, 29), "Hepburn", 1, "Đạo luật Hepburn: ICC có thể ấn định giá cước đường sắt"],
  [D(1906, 6, 30), "Thịt & dược phẩm", 1, "Đạo luật Kiểm tra Thịt; Đạo luật Thực phẩm và Dược phẩm Tinh khiết"],
  [D(1913, 12, 23), "Cục Dự trữ Liên bang", 1, "Đạo luật Dự trữ Liên bang: 12 ngân hàng khu vực và một hội đồng"],
  [D(1914, 9, 26), 'FTC', 1, "Đạo luật Ủy ban Thương mại Liên bang"],
  [D(1914, 10, 15), "Clayton", 1, "Đạo luật Chống độc quyền Clayton: công đoàn không phải là tờ-rớt"],
  [D(1916, 9, 1), 'Keating–Owen', 1, "luật lao động trẻ em (bị bác bỏ, Hammer v. Dagenhart, 1918)"],
  [D(1913, 2, 3), '16th', 2, "thuế thu nhập liên bang"],
  [D(1913, 4, 8), '17th', 2, "thượng nghị sĩ do cử tri bầu trực tiếp"],
  [D(1919, 1, 16), '18th', 2, "Cấm rượu (có hiệu lực tháng 1 năm 1920)"],
  [D(1920, 8, 18), '19th', 2, "quyền bầu cử của phụ nữ"],
];
export const AMEND = REFORMS.filter(r => r[2] === 2);
// the election of 1912 (National Archives, popular and electoral vote)
export const E1912 = [["Wilson (Dân chủ)", 6296284, 435], ["T. Roosevelt (Cấp tiến)", 4122721, 88], ["Taft (Cộng hòa)", 3486242, 8], ["Debs (Xã hội chủ nghĩa)", 901551, 0]];
export const E1912_TOTAL = E1912.reduce((a, r) => a + r[1], 0);

// ---------- 7.5 World War I: the fronts, and the AEF crossing ----------
export const WWI = { run: 36, d0: D(1914, 8, 1), d1: D(1918, 11, 20) };
// the date runs quickly through 1914–16 and slowly through 1917–18, when the US is in it
export const wwiDate = c => {
  const u = runU(c, WWI.run, 0.774), w = u < 0.88 ? lin(0.03, 0.8, u) : 1 - smooth(0.88, 0.995, u), k = 0.3, mid = D(1917, 1, 1);
  return w < k ? WWI.d0 + (mid - WWI.d0) * w / k : mid + (WWI.d1 - mid) * (w - k) / (1 - k);
};
export const EV14 = [
  [D(1914, 8, 1), "chiến tranh ở châu Âu; Wilson tuyên bố trung lập", null],
  [D(1915, 5, 7), "một tàu ngầm U-boat đánh chìm tàu Lusitania: 128 người Mỹ trong số những người thiệt mạng", [-8.55, 51.4]],
  [D(1916, 5, 4), "Lời cam kết Sussex: không đánh chìm tàu mà không báo trước", null],
  [D(1917, 2, 1), "Đức nối lại chiến tranh tàu ngầm không hạn chế", null],
  [D(1917, 3, 1), "Điện tín Zimmermann bị công bố", null],
  [D(1917, 4, 6), "Mỹ tuyên chiến với Đức", null],
  [D(1917, 6, 26), "những đơn vị AEF đầu tiên đổ bộ lên Pháp", [-2.2, 47.27]],
  [D(1918, 1, 8), "Mười bốn Điểm của Wilson", null],
  [D(1918, 3, 3), "Hiệp ước Brest-Litovsk: Nga rút khỏi chiến tranh", [23.7, 52.1]],
  [D(1918, 3, 21), "cuộc tấn công mùa xuân của Đức", null],
  [D(1918, 5, 28), "Cantigny: cuộc tấn công đầu tiên của Mỹ", [2.49, 49.66]],
  [D(1918, 6, 1), "Château-Thierry và Belleau Wood", [3.4, 49.05]],
  [D(1918, 9, 12), 'St-Mihiel', [5.6, 48.92]],
  [D(1918, 9, 26), "chiến dịch Meuse–Argonne", [5.05, 49.25]],
  [D(1918, 11, 11), "hiệp định đình chiến", null],
];
export const event14 = t => ev(EV14, t)[1];
// men sailed for France (Ayres, The War with Germany: A Statistical Summary, 1919): 194,000 by the end of 1917;
// 500,000 reached in May 1918; 1,000,000 before 1 July; 2,000,000 before the end of October; 2,086,000 in all
export const AEF_PTS = [[D(1917, 6, 1), 0], [D(1918, 1, 1), 194000], [D(1918, 5, 15), 500000], [D(1918, 7, 1), 1000000], [D(1918, 10, 28), 2000000], [D(1918, 11, 11), 2086000]];
export const aef = t => { if (t <= AEF_PTS[0][0]) return 0; for (let i = 1; i < AEF_PTS.length; i++) { const [a, x] = AEF_PTS[i - 1], [b, y] = AEF_PTS[i]; if (t <= b) return x + (y - x) * (t - a) / (b - a); } return AEF_PTS.at(-1)[1]; };
export const AEF = { overseas: 2086000, front: 1390000, peakMonth: 306000, fig: 50000 };   // fig: men per figure in the picture
// service and deaths (Department of Veterans Affairs, America’s Wars fact sheet)
export const WARS = {
  ww1: { served: 4734991, battle: 53402, other: 63114, dead: 116516 },
  ww2: { served: 16112566, battle: 291557, other: 113842, dead: 405399 },
};

// ---------- 7.6 the home front: the Great Migration ----------
export const MIGR = { run: 20, from: 1910, to: 1940, first: 1.6e6, second: 5e6 };   // NARA / Smithsonian NMAAHC: about 1.6 million left the South 1910–40, about 5 million more 1940–70
export const migrYear = c => playDate(runU(c, MIGR.run, uFor(MIGR.from, MIGR.to, 1925)), MIGR.from, MIGR.to);
// destinations in the figure: [city, lon, lat]; origins in the rural South
export const NORTH = [["Chicago", -87.63, 41.88], ["Detroit", -83.05, 42.33], ['New York', -73.95, 40.8], ["Philadelphia", -75.16, 39.95], ["Cleveland", -81.69, 41.5], ["Pittsburgh", -80.0, 40.44]];
// Mexicans crossing to the Southwest (1910–30), in the figure: from the central plateau to Texas and California
export const MEX = { from: [[-101.0, 22.15], [-103.4, 25.55], [-102.3, 21.9], [-100.3, 25.7]], to: [[-98.5, 29.42], [-106.49, 31.76], [-118.24, 34.05], [-112.07, 33.45]] };
export const SOUTH = [[-90.2, 32.3], [-86.8, 32.4], [-84.4, 32.8], [-81.0, 33.6], [-91.2, 30.5], [-88.0, 34.4], [-78.0, 35.5], [-94.5, 31.5]];
export const HOME = [
  ["Ủy ban Công nghiệp Chiến tranh", "Bernard Baruch: định thứ tự ưu tiên, giá cả và sản lượng"],
  ["Cục Quản lý Lương thực", "Herbert Hoover: “thứ Hai không thịt”, phân phối tự nguyện"],
  ["Ủy ban Lao động Chiến tranh Quốc gia", "ngày làm việc tám giờ, công nhận công đoàn, không đình công"],
  ["Ủy ban Thông tin Công chúng", "George Creel: áp phích, phim, Đội diễn thuyết Bốn phút"],
  ["Trái phiếu Tự do", "vay khoảng $21.5 tỷ từ công chúng"],
];
export const LIBERTY = 21.5e9;   // US Treasury: the four Liberty Loans and the Victory Loan raised about $21.5 billion
export const DRAFT = { act: D(1917, 5, 18), registered: 24e6, drafted: 2.8e6 };   // Selective Service Act; NARA: about 24 million registered, 2.8 million inducted

// ---------- 7.7 the 1920s: the assembly line, the car, the radio ----------
export const FORD = { run: 12, n: 6, hours1913: 12.5, mins1914: 93, price1908: 850, price1925: 260, total: 15007033, wage: 5, wageYear: 1914 };   // The Henry Ford museum; 15,007,033 Model Ts by May 1927
export const CARS = { y1920: 8131522, y1929: 23120897 };   // registered passenger cars (Historical Statistics of the US, Q 148)
export const RADIO = { kdka: D(1920, 11, 2), share1930: 0.40 };   // KDKA Pittsburgh, election night 1920; 1930 census: about 40% of households owned a radio
export const fordU = c => runU(c, FORD.run, 0.37);

// ---------- 7.8 the 1920s: quotas (Emergency Quota Act 1921, FY1922; Immigration Act 1924, Proclamation of 30 June 1924) ----------
export const QUOTA = { run: 14 };
export const QUOTAS = [   // [country, 1921 quota, 1924 quota]
  ['Germany', 67607, 51227], ['Great Britain and Ireland', 77342, 34007 + 28567], ["Thụy Điển", 20042, 9561],
  ["Ý", 42057, 3845], ['Poland', 31146, 5982], ['Russia', 24405, 2248], ["Hy Lạp", 3294, 100],
];
export const QUOTA_TOTAL = { y1921: 357803, y1924: 164667 };
export const IMMIG = { y1907: 1285349, y1914: 1218480, y1921: 805228 };   // immigrants admitted (INS annual reports)
// 0: 1921, 1: 1924, and back, holding at each end long enough to read the bars
export const quotaW = c => { const u = runU(c, QUOTA.run, 0.5); return smooth(0.08, 0.42, u) * (1 - smooth(0.58, 0.92, u)); };

// ---------- 7.9 the Great Depression ----------
export const DEP = { run: 26 };
// the Dow Jones Industrial Average, closes (S&P Dow Jones Indices)
export const DOW = [[D(1929, 1, 2), 307.0], [D(1929, 9, 3), 381.17], [D(1929, 10, 28), 260.64], [D(1929, 10, 29), 230.07], [D(1929, 11, 13), 198.69],
  [D(1930, 4, 17), 294.07], [D(1930, 12, 31), 164.58], [D(1931, 6, 1), 121.7], [D(1931, 12, 31), 77.9], [D(1932, 7, 8), 41.22], [D(1932, 9, 7), 79.93], [D(1932, 12, 31), 59.93]];
export const DOW_FALL = 1 - 41.22 / 381.17;
// unemployment, % of the civilian labour force (Lebergott, in Historical Statistics of the US, D 86)
export const UNEMP = [[1929, 3.2], [1930, 8.7], [1931, 15.9], [1932, 23.6], [1933, 24.9], [1934, 21.7], [1935, 20.1], [1936, 16.9], [1937, 14.3], [1938, 19.0], [1939, 17.2], [1940, 14.6], [1941, 9.9]];
export const dowAt = t => { if (t <= DOW[0][0]) return DOW[0][1]; for (let i = 1; i < DOW.length; i++) { const [a, x] = DOW[i - 1], [b, y] = DOW[i]; if (t <= b) return x + (y - x) * (t - a) / (b - a); } return DOW.at(-1)[1]; };
export const depU = c => runU(c, DEP.run, 0.86);
export const depYear = c => playDate(depU(c), 1929, 1941.99);
export const BANKS = { failed: '≈ 9,000', years: '1930–33' };   // FDIC history: about 9,000 banks failed 1930–33
export const GDP = { fall: '≈ 25%' };   // BEA: real GDP fell by about a quarter, 1929–33
export const DUST = { years: '1931–39', okies: '300,000–400,000' };   // migrants from the southern Plains to California in the 1930s: estimates vary
export const BONUS = { vets: '15,000–20,000', date: D(1932, 7, 28) };

// ---------- 7.10 the New Deal: relief, recovery, reform ----------
export const ND = { run: 30, from: D(1933, 3, 4), to: D(1939, 1, 1) };
export const ndDate = c => playDate(runU(c, ND.run, 0.84), ND.from, ND.to);
// [date, name, column 0 relief / 1 recovery / 2 reform, what it did, date struck down by the Court or null]
export const AGENCIES = [
  [D(1933, 3, 9), "Đạo luật Ngân hàng Khẩn cấp", 2, "các ngân hàng mở lại khi đủ vững: kỳ nghỉ ngân hàng kết thúc", null],
  [D(1933, 3, 31), 'CCC', 0, "Quân đoàn Bảo tồn Dân sự: khoảng 3 triệu thanh niên, 1933–42", null],
  [D(1933, 5, 12), 'FERA', 0, "Cục Cứu trợ Khẩn cấp Liên bang: trợ cấp cho các bang", null],
  [D(1933, 5, 12), 'AAA', 1, "Đạo luật Điều chỉnh Nông nghiệp: trả tiền cho nông dân để trồng ít đi", D(1936, 1, 6)],
  [D(1933, 5, 18), 'TVA', 1, "Cơ quan Quản lý Thung lũng Tennessee: đập, điện, kiểm soát lũ", null],
  [D(1933, 6, 16), 'NRA', 1, "Cục Phục hưng Quốc gia (NIRA): các bộ quy tắc ngành về giá, lương và giờ làm", D(1935, 5, 27)],
  [D(1933, 6, 17), 'PWA', 1, "Cục Công trình Công cộng (NIRA): đập, cầu, trường học", null],
  [D(1933, 6, 16), 'FDIC', 2, "Glass–Steagall: tiền gửi được bảo hiểm (ban đầu đến $2,500)", null],
  [D(1933, 11, 9), 'CWA', 0, "Cục Công trình Dân sự: 4 triệu việc làm mùa đông", null],
  [D(1934, 6, 6), 'SEC', 2, "Ủy ban Chứng khoán và Giao dịch: giám sát thị trường chứng khoán", null],
  [D(1934, 6, 27), 'FHA', 1, "Cục Nhà ở Liên bang: thế chấp được bảo hiểm", null],
  [D(1935, 5, 6), 'WPA', 0, "Cục Quản lý Tiến độ Công trình: 8.5 triệu người, 1935–43", null],
  [D(1935, 7, 5), "Đạo luật Wagner", 2, "quyền tổ chức; NLRB", null],
  [D(1935, 8, 14), "An sinh Xã hội", 2, "lương hưu tuổi già, bảo hiểm thất nghiệp, trợ cấp cho trẻ em phụ thuộc", null],
  [D(1938, 6, 25), "Tiêu chuẩn Lao động Công bằng", 2, "lương tối thiểu (25¢), tuần làm việc 40 giờ, cấm lao động trẻ em", null],
];
export const COURT = { plan: D(1937, 2, 5), max: 15, add: 6, killed: D(1937, 7, 22) };   // the court-packing plan: a new justice for each over 70½, up to 15; the Senate sent it back to committee, 22 July 1937
export const WPA_N = 8.5e6, CCC_N = 3e6;

// ---------- 7.11 interwar foreign policy: from the Neutrality Acts to Lend-Lease ----------
export const LEND = { run: 32, from: D(1935, 1, 1), to: D(1941, 12, 12) };
export const lendDate = c => playDate(runU(c, LEND.run, uFor(LEND.from, LEND.to, D(1941, 9, 20))), LEND.from, LEND.to);
export const LAWS = [
  [D(1935, 1, 1), "không bán vũ khí cho các nước đang có chiến tranh (Đạo luật Trung lập 1935, từ tháng 8)"],
  [D(1935, 8, 31), "Đạo luật Trung lập: không bán vũ khí cho các nước đang có chiến tranh"],
  [D(1936, 2, 29), "Đạo luật Trung lập 1936: không cho các nước đang có chiến tranh vay"],
  [D(1937, 5, 1), "Đạo luật Trung lập 1937: trả tiền mặt và tự chuyên chở với hàng hóa không phải vũ khí"],
  [D(1939, 11, 4), "Đạo luật Trung lập 1939: bán vũ khí, trả tiền mặt và tự chuyên chở"],
  [D(1940, 9, 2), "khu trục hạm đổi lấy căn cứ: 50 khu trục hạm cũ cho Anh"],
  [D(1941, 3, 11), "Cho thuê – Cho mượn: vũ khí được cho mượn, cho thuê hoặc cho không"],
  [D(1941, 8, 14), "Hiến chương Đại Tây Dương"],
  [D(1941, 9, 4), "tàu Greer: “thấy là bắn”; Mỹ hộ tống tới Iceland"],
  [D(1941, 12, 7), "Trân Châu Cảng"],
  [D(1941, 12, 11), "Đức và Ý tuyên chiến với Mỹ"],
];
export const law = t => ev(LAWS, t)[1];
export const LL = { total: 50.1e9, uk: 31.4e9, ussr: 11.3e9, destroyers: 50 };   // Office of the Historian: about $50 billion in all; Britain ~$31 billion, the USSR ~$11 billion
export const PEARL = { dead: 2403, senate: [82, 0], house: [388, 1] };   // NPS; Congress, 8 December 1941 (Jeannette Rankin the one vote against)
export const NAVAL = { ratio: [5, 5, 3, 1.75, 1.75], who: ['US', "Anh", "Nhật Bản", 'France', "Ý"], year: 1922 };   // Washington Naval Conference, Five-Power Treaty

// ---------- 7.12 mobilization: war production, and the incarceration of Japanese Americans ----------
export const MOB = { run: 24 };
// US military aircraft built (Army Air Forces Statistical Digest, as tabulated by Overy; counts vary with what is included)
export const PLANES = [[1940, 6019], [1941, 19433], [1942, 47836], [1943, 85898], [1944, 96318], [1945, 47717]];
export const PLANES_TOTAL = PLANES.reduce((a, r) => a + r[1], 0);
export const mobU = c => runU(c, MOB.run, uFor(1940, 1946, 1944.6));
export const mobYear = c => playDate(mobU(c), 1940, 1946);
export const EO9066 = { date: D(1942, 2, 19), n: 120000, citizens: 2 / 3, camps: 10, redress: 20000, redressYear: 1988 };   // NARA; Civil Liberties Act 1988
export const KOREMATSU = { date: D(1944, 12, 18), vote: [6, 3] };
// the ten War Relocation Authority camps (NPS)
export const CAMPS = [["Manzanar", -118.15, 36.73], ["Tule Lake", -121.48, 41.9], ["Poston", -114.4, 33.99], ["Gila River", -111.9, 33.08], ["Topaz", -112.83, 39.42],
  ["Minidoka", -114.24, 42.68], ["Heart Mountain", -108.96, 44.67], ["Granada", -102.32, 38.05], ["Rohwer", -91.3, 33.77], ["Jerome", -91.47, 33.4]];
export const COAST = [[-122.33, 47.6], [-122.68, 45.52], [-122.42, 37.77], [-121.49, 38.58], [-118.24, 34.05], [-117.16, 32.72]];
export const WOMEN = { y1940: 12e6, more: 6e6 };   // National WWII Museum: about 12 million women worked in 1940; more than 6 million joined them
export const UNEMP44 = 1.2;   // % (BLS), 1944
export const MILITARY = { y1939: 334473, y1945: 12055884 };   // active-duty personnel (DoD, Selected Manpower Statistics)
export const EO8802 = D(1941, 6, 25);
export const BRACERO = D(1942, 8, 4);

// ---------- 7.13 the war: Axis control of Europe and the Pacific, 1939–45 ----------
export const WW2 = { run: 44, d0: D(1939, 9, 1), d1: D(1945, 9, 5) };
export const ww2Date = c => playDate(runU(c, WW2.run, uFor(WW2.d0, WW2.d1, D(1942, 8, 15), 0.9)), WW2.d0, WW2.d1, 0.9);
export const EV39 = [
  [D(1939, 9, 1), "Đức xâm lược Ba Lan", 'eu', [19.0, 52.2]],
  [D(1940, 6, 22), "Pháp thất thủ", 'eu', [2.35, 48.86]],
  [D(1941, 6, 22), "Đức xâm lược Liên Xô", 'eu', null],
  [D(1941, 12, 7), "Trân Châu Cảng", 'pac', [-157.95, 21.36]],
  [D(1942, 4, 9), "Bataan thất thủ", 'pac', [120.5, 14.6]],
  [D(1942, 6, 4), "Midway: bốn tàu sân bay Nhật bị đánh chìm", 'pac', [-177.37, 28.2]],
  [D(1942, 8, 7), "Guadalcanal", 'pac', [160.0, -9.5]],
  [D(1942, 11, 8), "Chiến dịch Torch: Bắc Phi", 'eu', [-7.6, 33.6]],
  [D(1943, 2, 2), "Stalingrad: Tập đoàn quân số 6 của Đức đầu hàng", 'eu', [44.5, 48.7]],
  [D(1943, 7, 10), "Sicily", 'eu', [14.2, 37.4]],
  [D(1943, 11, 20), "Tarawa: trung Thái Bình Dương", 'pac', [172.98, 1.42]],
  [D(1944, 6, 6), "Ngày D: Normandy", 'eu', [-0.6, 49.35]],
  [D(1944, 6, 15), "Saipan: quần đảo Mariana", 'pac', [145.75, 15.18]],
  [D(1944, 10, 23), "Vịnh Leyte", 'pac', [125.5, 11.0]],
  [D(1944, 12, 16), "Trận Bulge", 'eu', [5.9, 50.2]],
  [D(1945, 2, 19), "Iwo Jima", 'pac', [141.3, 24.78]],
  [D(1945, 4, 1), "Okinawa", 'pac', [127.8, 26.3]],
  [D(1945, 5, 8), "Ngày V-E: Đức đầu hàng", 'eu', [13.4, 52.52]],
  [D(1945, 8, 6), "Hiroshima; Nagasaki ngày 9 tháng 8", 'pac', [132.45, 34.4]],
  [D(1945, 9, 2), "Nhật Bản ký văn kiện đầu hàng", 'pac', [139.7, 35.4]],
];
export const event39 = t => ev(EV39, t)[1];
// estimates of the dead at Hiroshima and Nagasaki by the end of 1945 vary widely
export const ABOMB = { hiro: '70,000–140,000', naga: '40,000–74,000' };
export const WW2_DEAD = "70–85 triệu";   // world, soldiers and civilians: estimates vary
export const HOLO = 6e6;                    // Jews murdered in the Holocaust (USHMM)

// ---------- 7.14 postwar diplomacy ----------
export const POST = { run: 18 };
export const postU = c => runU(c, POST.run, 0.8);
export const CONF = [
  ["Hiến chương Đại Tây Dương", D(1941, 8, 14), "FDR và Churchill: quyền tự quyết, thương mại mở, không giành thêm lãnh thổ"],
  ["Tehran", D(1943, 11, 28), "Ba cường quốc đồng ý mở mặt trận thứ hai ở Pháp"],
  ["Bretton Woods", D(1944, 7, 1), "IMF và Ngân hàng Thế giới; đồng đô la ở trung tâm"],
  ["Dumbarton Oaks", D(1944, 8, 21), "kế hoạch thành lập Liên Hợp Quốc"],
  ["Yalta", D(1945, 2, 4), "các khu vực chiếm đóng ở Đức; hứa tổ chức bầu cử tự do ở Đông Âu; Liên Xô sẽ đánh Nhật"],
  ["San Francisco", D(1945, 4, 25), "Hiến chương Liên Hợp Quốc, được 50 quốc gia ký ngày 26 tháng 6"],
  ["Potsdam", D(1945, 7, 17), "Truman, Stalin, Attlee: Đức bị chiếm đóng; Nhật được yêu cầu đầu hàng"],
];
export const UN = { charter: D(1945, 6, 26), founding: 51, signed: 50, force: D(1945, 10, 24), senate: [89, 2], approved: D(1945, 7, 28), council: 11, permanent: ['US', 'USSR', 'UK', 'France', 'China'] };

// ---------- 7.15 the period at a glance ----------
const FACTS_V = [49, 35];   // Senate, 19 March 1920 (FACTS.versailles1920)
export const TL = { run: 30, from: 1890, to: 1946 };
export const tlYear = c => playDate(runU(c, TL.run, 0.85), TL.from, TL.to);
export const ERAS = [   // [from, to, name, row]
  [1898.3, 1898.62, "chiến tranh với Tây Ban Nha", 0], [1899.1, 1902.5, "chiến tranh Philippines", 0], [1917.26, 1918.86, "Thế chiến thứ nhất (Mỹ)", 0], [1941.93, 1945.67, "Thế chiến thứ hai (Mỹ)", 0],
  [1901.7, 1917.3, "Thời đại Cấp tiến", 1], [1933.2, 1939.0, "Chính sách Kinh tế Mới", 1],
  [1893.3, 1897.5, "suy thoái thập niên 1890", 2], [1920, 1929.8, "thời kỳ bùng nổ thập niên 1920", 2], [1929.8, 1941.0, "Đại suy thoái", 2],
];
// inaugurations (4 March, until 1937's 20 January) and successions on a death (McKinley, Harding, F. Roosevelt)
export const PRES = [[D(1889, 3, 4), "B. Harrison"], [D(1893, 3, 4), "Cleveland"], [D(1897, 3, 4), 'McKinley'], [D(1901, 9, 14), 'T. Roosevelt'], [D(1909, 3, 4), "Taft"], [D(1913, 3, 4), "Wilson"],
  [D(1921, 3, 4), "Harding"], [D(1923, 8, 2), "Coolidge"], [D(1929, 3, 4), "Hoover"], [D(1933, 3, 4), "F. Roosevelt"], [D(1945, 4, 12), "Truman"]];
// the argument over the nation's role in the world, three times in the Senate: the Treaty of Paris, Versailles, the UN Charter
export const ROLE = [[TREATY.date, "1899: đế quốc", `Hiệp ước Paris được phê chuẩn, ${TREATY.yea}–${TREATY.nay}`], [D(1920, 3, 19), "1920: không có Hội Quốc Liên", `Versailles thất bại, ${FACTS_V[0]}–${FACTS_V[1]}`], [UN.approved, "1945: Liên Hợp Quốc", `Hiến chương Liên Hợp Quốc được thông qua, ${UN.senate.join('–')}`]];
export const president = y => ev(PRES, y)[1];

// ---------- other figures the text quotes ----------
export const FACTS = {
  maine: "hơn 250",             // NHHC: 266 of 355 aboard died, most at once
  lusitania: [1198, 128],             // dead; of them Americans (NARA / NHHC)
  versailles1920: FACTS_V,            // Senate, 19 March 1920: short of two thirds
  warVote1917: { senate: [82, 6], house: [373, 50] },
  triangle: 146,                      // Triangle Shirtwaist fire, 25 March 1911 (Cornell ILR / NYC)
  trAcres: 230e6,                     // NPS: public land Theodore Roosevelt protected, about 230 million acres
  strikers1919: 4e6,                  // about 4 million workers struck in 1919 (BLS)
  flu: 675000,                        // CDC: US deaths in the 1918–19 influenza pandemic, about 675,000
  ev1932: [472, 59], ev1936: [523, 8], states1936: 46,
  detroit1943: 34,                    // dead in the Detroit riot, June 1943
  blackServed: 1e6,                   // about a million African Americans served in WWII (NARA)
  klan: "2 đến 5 triệu",             // estimates of 1920s membership vary
  scopesFine: 100,
  sovietDead: "hơn 20 triệu", // estimates of Soviet war deaths range from about 20 to 27 million
  laws100: 15,                        // major laws of the Hundred Days
};
