// Revolution and the Constitution, 1754–1800: every date, number and name the pages, figure, readout, plates and
// questions use. Pure functions of the clock; each scene has a run (seconds) and every loop closes on itself.
// Dates are decimal years (yr(1776, 7, 4)); places are [lon, lat].
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, x) => { const u = clamp01((x - a) / (b - a)); return u * u * (3 - 2 * u); };
// a smooth back-and-forth between a and b, once every p seconds
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
const DAYS = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334];
export const yr = (y, m = 1, d = 1) => y + (DAYS[m - 1] + d - 1) / 365;
const MON = ["1월", "2월", "3월", "4월", "5월", "6월", "7월", "8월", "9월", "10월", "11월", "12월"];
// a decimal year back to a month and year ('June 1788')
export const monthOf = y => `${MON[Math.min(11, Math.floor(frac(y) * 12))]} ${Math.floor(y)}`;
export const fmt = n => n.toLocaleString('en-US');
// the step of a list [[date, …], …] in force at time y (the last one begun)
export const at = (list, y) => { let s = null; for (const e of list) if (y >= e[0]) s = e; return s; };
// a path of keyframes [[year, lon, lat], …] at year y: [lon, lat], or null outside it
export function along(keys, y) {
  if (y < keys[0][0] || y > keys[keys.length - 1][0]) return null;
  for (let i = 1; i < keys.length; i++) if (y <= keys[i][0]) {
    const [a, b] = [keys[i - 1], keys[i]], u = b[0] > a[0] ? smooth(0, 1, (y - a[0]) / (b[0] - a[0])) : 1;
    return [a[1] + (b[1] - a[1]) * u, a[2] + (b[2] - a[2]) * u];
  }
  return [keys[keys.length - 1][1], keys[keys.length - 1][2]];
}

// ---------- page 0, the cover: Franklin's “Join, or Die” (Pennsylvania Gazette, May 9, 1754) ----------
// the woodcut's eight pieces, head to tail (Delaware went with Pennsylvania; Georgia was left off)
export const SNAKE = { date: "1754년 5월 9일", paper: "펜실베이니아 가제트", run: 14,
  parts: ['N.E.', 'N.Y.', 'N.J.', 'P.', 'M.', 'V.', 'N.C.', 'S.C.'],
  names: ["뉴잉글랜드", "뉴욕", "뉴저지", "펜실베이니아", "메릴랜드", "버지니아", "노스캐롤라이나", "사우스캐롤라이나"] };
export const snakeU = c => frac(c / SNAKE.run);
// piece k (0 the head) joins in turn from the head down, and comes apart again tail first: 0 cut apart, 1 joined
export const snakePiece = (c, k) => { const u = snakeU(c); return smooth(0.1 + 0.045 * k, 0.32 + 0.045 * k, u) * (1 - smooth(0.8 + 0.012 * (7 - k), 0.9 + 0.012 * (7 - k), u)); };
export const snakeJoin = c => Math.min(...SNAKE.parts.map((_, k) => snakePiece(c, k)));   // the whole snake: joined only when every piece is
// the chapter's arc in one table (page 0)
export const ARC = [
  ['1754–1763', "7년 전쟁: 영국이 프랑스를 북아메리카에서 몰아낸다"],
  ['1763–1775', "영국이 식민지에 세금을 매기고 단속하자, 식민지 주민들이 저항한다"],
  ['1775–1783', "독립 전쟁; 1776년 독립 선언"],
  ['1781–1789', "연합 규약"],
  ['1787–1791', "헌법이 작성되고, 비준되고, 수정된다(권리 장전)"],
  ['1789–1800', "워싱턴과 애덤스가 새 정부를 세운다; 최초의 정당들"],
];

// ---------- 3.2 the Seven Years' War in North America ----------
// claims are drawn by rules over the map's tiles (world.js), along these two lines. The divide is approximate: the
// Appalachian crest, which the Proclamation of 1763 made the limit of settlement.
export const DIVIDE = [[30.5, -82.2], [32.0, -82.9], [33.5, -83.5], [34.8, -83.3], [36.0, -82.0], [37.2, -80.6], [38.6, -79.6], [40.0, -78.7],
  [41.0, -77.6], [42.0, -76.0], [43.0, -74.8], [44.0, -73.6], [45.0, -71.6], [45.6, -70.5], [46.3, -69.4], [47.5, -68.0]];   // [lat, lon]
export const MISSISSIPPI = [[29.0, -89.3], [30.0, -91.2], [31.0, -91.6], [33.0, -91.1], [35.0, -90.1], [37.0, -89.2], [39.0, -90.4], [41.0, -91.0],
  [43.0, -91.2], [45.0, -92.9], [47.2, -95.2], [53, -95.2]];
export const lonAt = (line, lat) => {
  if (lat <= line[0][0]) return line[0][1];
  for (let i = 1; i < line.length; i++) if (lat <= line[i][0]) { const [a, b] = [line[i - 1], line[i]]; return a[1] + (b[1] - a[1]) * (lat - a[0]) / (b[0] - a[0]); }
  return line[line.length - 1][1];
};
export const SYW = { from: yr(1754, 5, 1), to: yr(1763, 12, 1), run: 40,
  debt: [75, 130],           // British national debt, £ millions, about, before and after the war (sources give 72–75 and 123–133)
  troops: 10000,             // the standing army Britain kept in North America after 1763
};
export const sywYear = c => sweep(c, SYW.from, SYW.to, SYW.run);
// when territory changed hands (for the tiles that did)
export const TRANSFER = { louisbourg: yr(1758, 7, 26), duquesne: yr(1758, 11, 25), niagara: yr(1759, 7, 26), quebec: yr(1759, 9, 13),
  montreal: yr(1760, 9, 8), fontainebleau: yr(1762, 11, 3), paris: yr(1763, 2, 10), proclamation: yr(1763, 10, 7) };
// where each transfer spread from (the tiles that changed hands turn over outward from here): [lon, lat]
export const TRANSFER_AT = { louisbourg: [-60.0, 45.9], duquesne: [-80.0, 40.44], niagara: [-79.06, 43.26], quebec: [-71.21, 46.81], montreal: [-73.57, 45.5],
  fontainebleau: [-90.07, 29.95], paris: [-80.0, 40.44] };
// British campaigns drawn on the map: [lon, lat] waypoints; set out (from), arrive, and the end (a defeat, a surrender)
export const CAMPAIGNS = [
  { name: "브래덕, 1755", kind: 'army', from: yr(1755, 5, 29), arrive: yr(1755, 7, 9), to: yr(1755, 7, 9),            // from Fort Cumberland to the Monongahela
    pts: [[-78.76, 39.65], [-79.2, 39.8], [-79.6, 40.1], [-79.87, 40.41]] },
  { name: "포브스, 1758", kind: 'army', from: yr(1758, 7, 1), arrive: yr(1758, 11, 25), to: yr(1758, 11, 25),           // (about) Carlisle, Raystown, Loyalhanna, the forks of the Ohio
    pts: [[-77.19, 40.2], [-78.5, 40.02], [-79.24, 40.24], [-80.0, 40.44]] },
  { name: "울프, 1759", kind: 'ship', from: yr(1759, 6, 4), arrive: yr(1759, 6, 27), to: yr(1759, 9, 13),             // Louisbourg up the St. Lawrence to Quebec; the siege to September 13
    pts: [[-60.0, 45.9], [-60.4, 47.2], [-64.3, 49.1], [-67.6, 48.9], [-70.0, 47.6], [-71.21, 46.81]] },
  { name: "애머스트, 1760", kind: 'army', from: yr(1760, 8, 10), arrive: yr(1760, 9, 6), to: TRANSFER.montreal,          // Oswego down the St. Lawrence to Montreal
    pts: [[-76.51, 43.46], [-75.8, 44.3], [-74.8, 44.95], [-73.57, 45.5]] },
];
export const SYW_EVENTS = [
  [yr(1754, 5, 28), "주몬빌 글렌과 네세시티 요새", -79.6, 39.85, "젊은 조지 워싱턴이 이끄는 버지니아 민병대가 프랑스 부대를 기습하고(5월 28일), 프랑스군은 그에게 네세시티 요새를 내놓고 항복하도록 강요합니다(7월 3일). 전쟁이 시작됩니다."],
  [yr(1754, 6, 19), "올버니 회의", -73.76, 42.65, "식민지 일곱 곳이 모입니다. 공동 협의회를 두자는 프랭클린의 올버니 연합안은 모든 식민지 의회와 영국에 의해 거부됩니다."],
  [yr(1755, 7, 9), "브래덕의 패배", -79.87, 40.41, "프랑스군과 원주민 군대가 듀케인 요새 근처에서 브래덕 장군의 영국군을 격파합니다."],
  [TRANSFER.louisbourg, "루이스부르", -60.0, 45.9, "영국이 케이프브레턴섬의 프랑스 요새를 점령하여(1758년 7월) 세인트로렌스강으로 가는 길을 엽니다."],
  [TRANSFER.duquesne, "뒤케인 요새", -80.0, 40.44, "프랑스가 오하이오강 합류 지점의 요새를 버리고, 영국이 이를 피트 요새로 다시 짓습니다."],
  [TRANSFER.quebec, "퀘벡", -71.21, 46.81, "울프가 에이브러햄 평원에서 몽칼름을 물리칩니다(1759년 9월 13일). 퀘벡이 항복합니다."],
  [TRANSFER.montreal, "몬트리올", -73.57, 45.5, "몬트리올이 항복합니다(1760년 9월). 뉴프랑스가 영국에 넘어갑니다."],
  [TRANSFER.paris, "파리 조약", null, null, "프랑스는 영국에 캐나다와 미시시피강 동쪽의 땅을 넘기고, 스페인은 영국에 플로리다를 넘깁니다. 프랑스는 이미 강 서쪽의 루이지애나와 뉴올리언스를 스페인에 넘겼습니다(1762)."],
  [yr(1763, 5, 7), "폰티악 전쟁", -83.05, 42.33, "폰티악(오타와족)과 동맹 부족들이 1763년 5월부터 오대호 주변의 영국 요새를 공격합니다."],
  [TRANSFER.proclamation, "1763년 포고령", null, null, "왕실이 애팔래치아 분수령 서쪽으로의 식민지 정착을 금지합니다."],
];

// ---------- 3.3 taxation without representation: the acts and the answers, 1763–1775 ----------
// kind: 'act' a British measure (red), 'resp' a colonial response (blue)
export const ACTS = [
  { key: 'sugar', y: yr(1764, 4, 5), kind: 'act', name: "설탕법", note: "외국산 당밀에 매기는 관세를 갤런당 6펜스에서 3펜스로 낮췄지만 이를 엄격히 집행했고, 밀수업자는 배심원 없는 해사 법원에서 재판받았습니다" },
  { key: 'stamp', y: yr(1765, 3, 22), kind: 'act', name: "인지세법", note: "신문, 법률 문서, 면허장, 카드 놀이 패 같은 인쇄 용지에 매기는 직접세로, 1765년 11월 1일부터 시행되었습니다" },
  { key: 'stampcongress', y: yr(1765, 10, 7), kind: 'resp', name: "인지세법 회의", note: "식민지 아홉 곳이 참여했으며, 권리와 불만의 선언(10월 19일)은 의회가 자신들에게 세금을 매길 수 없다고 주장했습니다" },
  { key: 'declaratory', y: yr(1766, 3, 18), kind: 'act', name: "폐지; 선언법", note: "인지세법이 폐지되었지만, 같은 날 의회는 식민지를 “모든 경우에” 구속할 수 있다고 선언했습니다" },
  { key: 'townshend', y: yr(1767, 6, 29), kind: 'act', name: "타운센드 법", note: "왕이 임명한 총독과 판사의 봉급을 대려고 수입 유리, 납, 페인트, 종이, 차에 관세를 매겼습니다" },
  { key: 'boycott', y: yr(1768, 8, 1), kind: 'resp', name: "수입 거부", note: "영국 상품을 수입하지 않겠다는 상인들의 협약; 자유의 딸들은 집에서 짠 천을 자았습니다" },
  { key: 'massacre', y: yr(1770, 3, 5), kind: 'resp', name: "보스턴 학살", note: "병사들이 군중에게 발포해 다섯 명이 죽었고, 그중에 크리스퍼스 애턱스가 있었습니다" },
  { key: 'committees', y: yr(1772, 11, 2), kind: 'resp', name: "통신 위원회", note: "보스턴의 위원회(1772), 그다음 식민지 간 위원회(1773): 식민지의 소식과 계획을 나눕니다" },
  { key: 'tea', y: yr(1773, 12, 16), kind: 'resp', name: "보스턴 차 사건", note: "동인도회사의 차 342상자를 보스턴 항구에 던졌습니다" },
  { key: 'coercive', y: yr(1774, 3, 31), kind: 'act', name: "강압법", note: "보스턴 항구가 폐쇄되고, 매사추세츠의 특허장 정부가 축소되고, 관리의 재판이 다른 곳으로 옮겨지고, 군대가 민가에 숙영합니다" },
  { key: 'continental', y: yr(1774, 9, 5), kind: 'resp', name: "제1차 대륙 회의", note: "식민지 열두 곳(조지아 제외); 대륙 협약: 지역 위원회가 집행하는 불매 운동" },
  { key: 'lexington', y: yr(1775, 4, 19), kind: 'resp', name: "렉싱턴과 콩코드", note: "무기를 압수하러 온 영국군을 민병대가 맞닥뜨립니다: 전쟁이 시작됩니다" },
];
export const TAX = { from: 1763.6, to: 1775.7, run: 30, chests: 342, killed: 5, sugarOld: 6, sugarNew: 3, colonies: 9,
  soldiers: 8 };   // the soldiers of the 29th Regiment under Captain Preston who fired on King Street (all eight tried; two convicted of manslaughter)
export const taxYear = c => TAX.from + (TAX.to - TAX.from) * smooth(0.02, 0.86, frac(c / TAX.run));

// ---------- 3.4 the ideas: Common Sense and the Declaration ----------
export const PRESS = { run: 10, pulls: 5,                       // pulls of the press per loop
  cs: { date: "1776년 1월 10일", pages: 47, claim: 120000, claimMonths: 3, low: 75000 },   // Paine's claim; skeptics' upper limit (Loughran 2007, Raphael 2013)
  dunlap: { date: "1776년 7월 4~5일", printed: 200, survive: 26 },   // the first printing of the Declaration: about 200 broadsides (Library of Congress)
  books: [["로크", "통치론", 1689], ["몽테스키외", "법의 정신", 1748], ['Paine', "상식", 1776]] };
export const pressU = c => frac(c / PRESS.run * PRESS.pulls);   // within one pull
export const pulls = c => Math.floor(c / PRESS.run * PRESS.pulls);
export const DECL = { adopted: "1776년 7월 4일", lee: "1776년 7월 2일", grievances: 27 };

// ---------- 3.5 the Revolutionary War, 1775–1781 ----------
export const WAR = { from: yr(1775, 4, 1), to: yr(1781, 11, 10), run: 64,
  yorktown: { surrendered: 8000 },        // Cornwallis's soldiers and sailors, October 19, 1781, about (7,087 officers and men, with ~900 seamen)
  valley: { died: 2000, of: 12000 },      // deaths at Valley Forge, winter 1777–78 (NPS: “almost 2,000”)
  charleston: 5000,                       // Patriots captured at Charleston, May 1780 (about)
  loyalists: [60000, 80000],              // Loyalists who left the United States (estimates; Jasanoff 2011: ~60,000 with 15,000 enslaved people)
};
export const warYear = c => sweep(c, WAR.from, WAR.to, WAR.run);
// British-held ground: [name, lon, lat, radius°, from, to]
export const OCCUPIED = [
  ["Boston", -71.06, 42.36, 0.32, WAR.from, yr(1776, 3, 17)],
  ["뉴욕", -73.97, 40.72, 0.55, yr(1776, 8, 27), yr(1783, 11, 25)],
  ["뉴포트", -71.31, 41.49, 0.28, yr(1776, 12, 8), yr(1779, 10, 25)],
  ["필라델피아", -75.16, 39.95, 0.42, yr(1777, 9, 26), yr(1778, 6, 18)],
  ["조지아", -81.6, 32.4, 1.25, yr(1778, 12, 29), yr(1782, 7, 11)],
  ["찰스턴", -79.93, 32.78, 0.6, yr(1780, 5, 12), yr(1782, 12, 14)],
  ["사우스캐롤라이나 오지", -80.9, 34.2, 1.25, yr(1780, 6, 1), yr(1781, 6, 15)],
  ["버지니아", -76.6, 37.15, 0.5, yr(1781, 5, 20), yr(1781, 10, 19)],
];
export const occupiedAt = (lon, lat, y) => OCCUPIED.some(([, a, b, r, f, t]) => y >= f && y < t && Math.hypot((lon - a) * Math.cos(lat * Math.PI / 180), lat - b) < r);
export const BATTLES = [
  [yr(1775, 4, 19), "렉싱턴과 콩코드", -71.32, 42.46],
  [yr(1775, 5, 10), "타이콘데로가", -73.39, 43.84],
  [yr(1775, 6, 17), "벙커 힐", -71.06, 42.38],
  [yr(1775, 12, 31), "퀘벡", -71.21, 46.81],
  [yr(1776, 8, 27), "롱아일랜드", -73.95, 40.64],
  [yr(1776, 12, 26), "트렌턴", -74.76, 40.22],
  [yr(1777, 9, 11), "브랜디와인", -75.59, 39.88],
  [yr(1777, 10, 17), "새러토가", -73.64, 43.01],
  [yr(1777, 12, 19), "밸리 포지", -75.45, 40.1],
  [yr(1778, 6, 28), "먼머스", -74.32, 40.26],
  [yr(1778, 12, 29), "서배너", -81.09, 32.08],
  [yr(1780, 5, 12), "찰스턴", -79.93, 32.78],
  [yr(1780, 8, 16), "캠던", -80.6, 34.25],
  [yr(1780, 10, 7), "킹스 마운틴", -81.39, 35.14],
  [yr(1781, 1, 17), "카우펜스", -81.82, 35.14],
  [yr(1781, 3, 15), "길퍼드 코트하우스", -79.84, 36.13],
  [yr(1781, 9, 5), "케이프스(해전)", -75.85, 36.95],
  [yr(1781, 10, 19), "요크타운", -76.51, 37.24],
];
export const WAR_NOTES = [
  [WAR.from, "렉싱턴과 콩코드: 전쟁이 시작된다"],
  [yr(1775, 6, 17), "벙커 힐; 워싱턴이 케임브리지에서 지휘를 맡는다"],
  [yr(1776, 3, 17), "영국군이 보스턴을 떠난다"],
  [yr(1776, 7, 4), "독립 선언"],
  [yr(1776, 8, 27), "롱아일랜드: 하우가 뉴욕을 차지한다"],
  [yr(1776, 12, 26), "트렌턴: 워싱턴이 델라웨어강을 건넌다"],
  [yr(1777, 9, 26), "하우가 필라델피아를 차지한다"],
  [yr(1777, 10, 17), "새러토가: 버고인이 항복한다"],
  [yr(1777, 12, 19), "밸리 포지의 겨울"],
  [yr(1778, 2, 6), "프랑스와의 동맹"],
  [yr(1778, 6, 18), "영국군이 필라델피아를 떠난다"],
  [yr(1778, 12, 29), "남부 전략: 서배너 점령"],
  [yr(1780, 5, 12), "찰스턴 함락"],
  [yr(1780, 10, 7), "킹스 마운틴"],
  [yr(1781, 1, 17), "카우펜스"],
  [yr(1781, 5, 20), "콘월리스가 버지니아로 진군한다"],
  [yr(1781, 8, 19), "워싱턴과 로샹보가 남쪽으로 진군한다"],
  [yr(1781, 9, 5), "프랑스 함대가 체서피크만을 장악한다"],
  [yr(1781, 10, 19), "콘월리스가 요크타운에서 항복한다"],
];
// armies and fleets: keyframes [year, lon, lat]
export const MOVES = {
  washington: [[WAR.from, -71.12, 42.38], [yr(1776, 3, 17), -71.12, 42.38], [yr(1776, 4, 13), -73.98, 40.76], [yr(1776, 9, 15), -73.98, 40.8], [yr(1776, 10, 28), -73.76, 41.03],
    [yr(1776, 11, 25), -74.4, 40.55], [yr(1776, 12, 10), -74.95, 40.2], [yr(1776, 12, 26), -74.76, 40.22], [yr(1777, 1, 6), -74.48, 40.8], [yr(1777, 7, 20), -74.48, 40.8],
    [yr(1777, 9, 11), -75.59, 39.88], [yr(1777, 10, 4), -75.18, 40.05], [yr(1777, 12, 19), -75.45, 40.1], [yr(1778, 6, 19), -75.45, 40.1], [yr(1778, 6, 28), -74.32, 40.26],
    [yr(1778, 8, 10), -73.96, 41.39], [yr(1781, 8, 19), -73.96, 41.39], [yr(1781, 9, 2), -75.16, 39.95], [yr(1781, 9, 9), -76.08, 39.55], [yr(1781, 9, 26), -76.7, 37.27], [WAR.to, -76.55, 37.2]],
  howe: [[WAR.from, -71.06, 42.36], [yr(1776, 3, 17), -71.06, 42.36], [yr(1776, 4, 10), -65.2, 43.6], [yr(1776, 6, 10), -65.2, 43.6], [yr(1776, 7, 3), -74.1, 40.58],
    [yr(1776, 9, 15), -73.98, 40.76], [yr(1777, 7, 23), -73.98, 40.72], [yr(1777, 8, 5), -74.0, 38.6], [yr(1777, 8, 25), -75.85, 39.55], [yr(1777, 9, 11), -75.59, 39.88],
    [yr(1777, 9, 26), -75.16, 39.95], [yr(1778, 6, 18), -75.16, 39.95], [yr(1778, 6, 28), -74.32, 40.26], [yr(1778, 7, 6), -73.98, 40.72], [WAR.to, -73.98, 40.72]],
  burgoyne: [[yr(1777, 6, 13), -73.3, 45.2], [yr(1777, 7, 6), -73.39, 43.84], [yr(1777, 7, 30), -73.58, 43.27], [yr(1777, 9, 19), -73.64, 43.01], [yr(1777, 10, 17), -73.64, 43.01]],
  cornwallis: [[yr(1780, 5, 12), -79.93, 32.78], [yr(1780, 8, 16), -80.6, 34.25], [yr(1780, 9, 26), -80.84, 35.23], [yr(1781, 1, 10), -81.0, 34.9], [yr(1781, 3, 15), -79.84, 36.13],
    [yr(1781, 4, 7), -77.94, 34.23], [yr(1781, 5, 20), -77.4, 37.22], [yr(1781, 8, 2), -76.51, 37.24], [yr(1781, 10, 19), -76.51, 37.24]],
  greene: [[yr(1780, 12, 2), -80.84, 35.23], [yr(1781, 2, 14), -79.6, 36.55], [yr(1781, 3, 15), -79.84, 36.13], [yr(1781, 4, 25), -80.6, 34.27], [yr(1781, 9, 8), -80.06, 33.4], [WAR.to, -80.06, 33.4]],
  rochambeau: [[yr(1780, 7, 11), -71.31, 41.49], [yr(1781, 6, 10), -71.31, 41.49], [yr(1781, 7, 6), -73.85, 41.1], [yr(1781, 8, 19), -73.85, 41.1], [yr(1781, 9, 3), -75.2, 39.9],
    [yr(1781, 9, 10), -76.1, 39.5], [yr(1781, 9, 26), -76.78, 37.3], [WAR.to, -76.6, 37.22]],
  degrasse: [[yr(1781, 8, 15), -70.5, 32.2], [yr(1781, 8, 30), -76.0, 36.98], [WAR.to, -76.0, 36.98]],
  graves: [[yr(1781, 8, 31), -73.8, 40.3], [yr(1781, 9, 5), -75.6, 36.92], [yr(1781, 9, 13), -74.6, 37.8], [yr(1781, 9, 20), -73.9, 40.35], [WAR.to, -73.9, 40.35]],
};

// ---------- 3.6 the Revolution's ideals at home: slavery ended in the North, state by state ----------
// year it was abolished or put on a path to abolition, and how (Vermont was not yet a state)
export const ABOLITION = [
  ['VT', yr(1777, 7, 8), "1777년 헌법(성인)"],
  ['PA', yr(1780, 3, 1), "점진적 폐지법"],
  ['MA', yr(1783, 4, 1), "법원 판결(쿼크 워커 사건, 1781~83)"],
  ['NH', yr(1783, 6, 1), "헌법이 노예제를 끝낸 것으로 해석되어 노예제가 줄어들었다"],
  ['CT', yr(1784, 3, 1), "점진적 폐지법"],
  ['RI', yr(1784, 3, 1), "점진적 폐지법"],
  ['NY', yr(1799, 3, 29), "점진적 폐지법"],
  ['NJ', yr(1804, 2, 15), "점진적 폐지법"],
];
export const ABOL = { from: 1776.0, to: 1805.0, run: 30, nwo: yr(1787, 7, 13), pa: yr(1780, 3, 1), ny: 1827 };
export const abolYear = c => sweep(c, ABOL.from, ABOL.to, ABOL.run);
export const SLAVE_STATES = ['DE', 'MD', 'VA', 'WV', 'KY', 'NC', 'TN', 'SC', 'GA'];
export const GLOBAL = [
  ["프랑스", 1789, "인간과 시민의 권리 선언(1789년 8월): 미국 독립 전쟁에 참전했던 라파예트가 제퍼슨의 조언을 받아 기초했습니다"],
  ['Haiti', 1791, "생도맹그의 노예들이 봉기합니다(1791); 투생 루베르튀르; 1804년 독립, 최초의 흑인 공화국"],
  ["라틴아메리카", 1810, "스페인에 맞선 독립 운동, 1810년대~1820년대; 시몬 볼리바르"],
];

// ---------- 3.7 the Articles of Confederation and the western lands ----------
export const ARTICLES = { adopted: yr(1777, 11, 15), ratified: yr(1781, 3, 1), major: 9, amend: 13, states: 13, run: 20 };
export const STATES13 = ['NH', 'MA', 'RI', 'CT', 'NY', 'NJ', 'PA', 'DE', 'MD', 'VA', 'NC', 'SC', 'GA'];
export const IMPOST = { rate: 5, year: 1781, refused: 'RI', refusedYear: 1782 };   // a 5% import duty for Congress; Rhode Island alone said no
// the loop: an amendment (needs 13) then an ordinary major measure (needs 9); k states vote yes in turn
export const artU = c => frac(c / ARTICLES.run);
export function artVote(c) {
  const u = artU(c), half = u < 0.5, v = half ? u / 0.5 : (u - 0.5) / 0.5;
  const need = half ? ARTICLES.amend : ARTICLES.major, cast = half ? 12 : ARTICLES.major;   // the impost: all but Rhode Island
  const k = Math.min(cast, Math.floor(smooth(0.05, 0.75, v) * (cast + 0.999)));
  return { half, v, need, cast, yes: k, kf: smooth(0.05, 0.75, v) * (cast + 0.999), done: v > 0.78, passed: k >= need };   // kf: the count, continuous
}
export const LAND = { year: 1785, township: 6, sections: 36, acres: 640, school: 16, price: 1, run: 20 };   // Land Ordinance, May 20, 1785
export const NWO = { date: "1787년 7월 13일", assembly: 5000, statehood: 60000, states: [3, 5] };
export const SHAYS = { from: yr(1786, 8, 29), armory: "1787년 1월 25일", place: "스프링필드" };   // courts closed from August 1786; the attack on the federal arsenal

// ---------- 3.8 the Convention and ratification ----------
export const CONVENTION = { opened: "1787년 5월 25일", signed: "September 17, 1787", delegates: 55, signers: 39, compromise: "1787년 7월 16일", slaveTrade: 1808 };
// the House as the Constitution first allotted it (Art. I, §2), until a census: 65 seats
export const HOUSE_1787 = { NH: 3, MA: 8, RI: 1, CT: 5, NY: 6, NJ: 4, PA: 8, DE: 1, MD: 6, VA: 10, NC: 5, SC: 5, GA: 3 };
export const sum = o => Object.values(o).reduce((a, b) => a + b, 0);
// ratification: [state, date, yes, no] (Documentary History of the Ratification; NARA)
export const RATIFY = [
  ['DE', yr(1787, 12, 7), 30, 0], ['PA', yr(1787, 12, 12), 46, 23], ['NJ', yr(1787, 12, 18), 38, 0], ['GA', yr(1788, 1, 2), 26, 0],
  ['CT', yr(1788, 1, 9), 128, 40], ['MA', yr(1788, 2, 6), 187, 168], ['MD', yr(1788, 4, 28), 63, 11], ['SC', yr(1788, 5, 23), 149, 73],
  ['NH', yr(1788, 6, 21), 57, 47], ['VA', yr(1788, 6, 25), 89, 79], ['NY', yr(1788, 7, 26), 30, 27], ['NC', yr(1789, 11, 21), 194, 77], ['RI', yr(1790, 5, 29), 34, 32],
];
export const RATIFY_DAY = ["1787년 12월 7일", "1787년 12월 12일", "1787년 12월 18일", "1788년 1월 2일", "1788년 1월 9일", "1788년 2월 6일", "1788년 4월 28일",
  "1788년 5월 23일", "1788년 6월 21일", "1788년 6월 25일", "1788년 7월 26일", "1789년 11월 21일", "1790년 5월 29일"];
// refusals before they ratified: North Carolina's first convention adjourned without ratifying; Rhode Island's voters rejected it
export const REFUSED = { NC: yr(1788, 8, 2), RI: yr(1788, 3, 24) };
export const RAT = { from: yr(1787, 11, 15), to: yr(1790, 7, 1), run: 36, needed: 9, inForce: "1789년 3월 4일", billProposed: "1789년 9월 25일", billRatified: "December 15, 1791" };
export const ratYear = c => sweep(c, RAT.from, RAT.to, RAT.run);
export const ratifiedBy = y => RATIFY.filter(r => y >= r[1]).length;
export const FEDERALIST = { essays: 85, hamilton: 51, madison: 29, jay: 5, from: 1787, to: 1788 };

// ---------- 3.9 the Constitution: the House as first apportioned by the census, the Senate, the checks ----------
// 1790 census, total and enslaved, by the states of 1792 (Massachusetts with Maine; Census Bureau)
export const CENSUS_1790 = {
  NH: [141885, 158], MA: [475327, 0], RI: [68825, 948], CT: [237946, 2764], VT: [85539, 0], NY: [340120, 21324], NJ: [184139, 11423], PA: [434373, 3737],
  DE: [59094, 8887], MD: [319728, 103036], VA: [747610, 292627], KY: [73677, 12430], NC: [393751, 100572], SC: [249073, 107094], GA: [82548, 29264],
};
export const RATIO = 33000;                                       // one representative per 33,000 (Apportionment Act of 1792)
export const fedPop = ([tot, sl]) => tot - sl + 0.6 * sl;          // free persons and three-fifths of “all other Persons”
export const SEATS = Object.fromEntries(Object.entries(CENSUS_1790).map(([s, p]) => [s, Math.floor(fedPop(p) / RATIO)]));
export const SEATS_FREE = Object.fromEntries(Object.entries(CENSUS_1790).map(([s, [t, sl]]) => [s, Math.floor((t - sl) / RATIO)]));   // had the enslaved not been counted
export const EXTRA = Object.fromEntries(Object.keys(SEATS).map(s => [s, SEATS[s] - SEATS_FREE[s]]));
export const HOUSE_1792 = sum(SEATS), EXTRA_ALL = sum(EXTRA), SENATE_1792 = 2 * Object.keys(SEATS).length;
export const CHECKS = [
  ['veto', "대통령은 법안에 거부권을 행사할 수 있다", 'exec', 'legis'],
  ['override', "의회는 양원의 3분의 2로 거부권을 뒤집을 수 있다", 'legis', 'exec'],
  ['nominate', "대통령이 판사를 지명한다", 'exec', 'jud'],
  ['confirm', "상원이 이를 인준하거나 거부한다(그리고 3분의 2로 조약을 비준한다)", 'legis', 'jud'],
  ['impeach', "하원이 탄핵하고 상원이 대통령이나 판사를 재판한다", 'legis', 'exec'],
  ['review', "법원은 법을 위헌으로 무효화할 수 있다(사법 심사; 마버리 대 매디슨, 1803에서 주장됨)", 'jud', 'legis'],
];
export const CON = { run: 24, override: '2/3', amend: ["양원의 2/3", "주의 3/4"], justices: 6 };
export const checkAt = c => Math.floor(frac(c / CON.run) * CHECKS.length);

// ---------- 3.10 shaping a new republic: Hamilton's plan, and the 1790s ----------
// Report on the Public Credit (January 1790), $ millions (rounded)
export const DEBT = { foreign: 12, domestic: 40, state: 25, assumed: 21.5, run: 18 };
export const DEBT_ALL = DEBT.foreign + DEBT.domestic + DEBT.state;
export const BANK = { chartered: "1791년 2월 25일", years: 20, capital: 10, gov: 2 };   // the Bank of the United States
export const WHISKEY = { excise: 1791, rising: 1794, militia: 12950 };
export const debtU = c => frac(c / DEBT.run);
export const NEUTRAL = { proclamation: "1793년 4월 22일", jay: 1794, jaySenate: [20, 10], pinckney: 1795, farewell: "1796년 9월 19일", xyz: 1797, alien: 1798, naturalize: [5, 14] };
export const ELECTION_1796 = [["애덤스", 71], ["제퍼슨", 68], ["토머스 핑크니", 59], ["버", 30]];
export const ELECTION_1800 = [["제퍼슨", 73], ["버", 73], ["애덤스", 65], ["C. C. 핑크니", 64], ["제이", 1]];
export const HOUSE_BALLOTS = 36;                                   // the House chose Jefferson on its 36th ballot, February 17, 1801

// ---------- 3.11 an American identity: a Federal-style building, and the books ----------
export const BANKHALL = { done: 1797, city: "필라델피아", columns: 6, run: 18 };   // the First Bank of the United States
export const BUILD = [[0, "계단"], [0.14, "벽"], [0.3, "기둥 여섯 개"], [0.46, "엔타블러처"], [0.58, "삼각 박공"], [0.7, "완공, 1797"]];
export const identU = c => frac(c / BANKHALL.run);
export const WORKS = [
  ["크레브쾨르", "어느 미국 농부의 편지", 1782, "“그렇다면 미국인, 이 새로운 사람은 누구인가?”"],
  ["노아 웹스터", "“푸른 표지 철자책”", 1783, "미국 학교를 위한 미국식 철자"],
  ["찰스 브록던 브라운", "위랜드", 1798, "미국 고딕 소설"],
];
export const PEALE = 1789;

// ---------- 3.12 movement in the early republic, 1783–1800 ----------
export const WEST = { from: 1783.5, to: 1800.5, run: 40, peace: yr(1783, 9, 3), pinckney: yr(1795, 10, 27), greenville: yr(1795, 8, 3), jay: yr(1796, 6, 1),
  missionsBy1800: 18, missionsAll: 21, firstMission: 1769, lastMission: 1823 };
export const westYear = c => sweep(c, WEST.from, WEST.to, WEST.run);
export const ADMITTED = [['VT', yr(1791, 3, 4), "버몬트"], ['KY', yr(1792, 6, 1), "켄터키"], ['TN', yr(1796, 6, 1), "테네시"]];
export const POP = { 1790: 3929214, 1800: 5308483 };                               // census totals (Census Bureau)
export const POP_W = { KY: [73677, 220955], TN: [35691, 105602] };                 // 1790 (TN: the Southwest Territory), 1800
export const ENSLAVED = { 1790: 697681, 1800: 893602 };
// the Greenville line: the land the western confederacy ceded (most of present Ohio), [lon, lat]
export const GREENVILLE = [[-81.7, 41.5], [-81.4, 40.6], [-84.8, 40.4], [-85.2, 38.75], [-84.5, 39.1], [-82.6, 38.4], [-80.6, 40.6], [-80.52, 42.0]];
export const WEST_EVENTS = [
  [yr(1785, 1, 21), "맥킨토시 요새", -80.3, 40.7, "오하이오 지역 부족들과 맺은 조약으로, 대부분의 부족이 거부했습니다"],
  [yr(1788, 4, 7), "매리에타", -81.45, 39.42, "북서부 조례에 따른 최초의 정착지"],
  [yr(1790, 10, 22), "하머의 패배", -85.14, 41.08, "서부 연맹이 키키옹가에서 미국 군대를 격파합니다"],
  [yr(1791, 11, 4), "세인트클레어의 패배", -84.78, 40.41, "리틀 터틀(마이애미족)과 블루 재킷(쇼니족)이 세인트클레어의 군대를 궤멸시킵니다: 약 1,600명"],
  [yr(1793, 6, 1), "조면기", -81.2, 32.1, "일라이 휘트니의 조면기(1794년 특허)가 고지대 목화를 수지맞게 만들고, 노예제는 내륙으로 옮겨 갑니다"],
  [yr(1794, 8, 20), "폴른 팀버스", -83.69, 41.55, "앤서니 웨인이 연맹을 물리칩니다. 마이애미 요새의 영국군은 이들에게 문을 닫아겁니다"],
  [yr(1794, 8, 1), "위스키 반란", -80.1, 40.2, "펜실베이니아 서부의 농민들이 위스키 소비세에 맞서 봉기합니다"],
  [WEST.greenville, "그린빌 조약", -84.63, 40.1, "연맹이 오늘날 오하이오의 대부분을 넘깁니다"],
  [WEST.pinckney, "핑크니 조약", -90.07, 29.95, "스페인이 미시시피강과 뉴올리언스 항구를 미국인에게 개방합니다; 국경은 북위 31도"],
  [yr(1798, 4, 7), "미시시피 준주", -90.5, 32.3, "의회가 조직했으며, 노예제가 허용되었습니다"],
];
// Spain's missions in Alta California founded by 1800 (Serra founded the first nine)
export const MISSIONS = [
  ["샌디에이고", 1769, -117.11, 32.78], ["산카를로스(카멜)", 1770, -121.92, 36.54], ["샌안토니오", 1771, -121.25, 36.01], ["샌가브리엘", 1771, -118.11, 34.1],
  ["샌루이스오비스포", 1772, -120.66, 35.28], ["샌프란시스코", 1776, -122.43, 37.76], ["산후안카피스트라노", 1776, -117.66, 33.5], ["산타클라라", 1777, -121.94, 37.35],
  ["산부에나벤투라", 1782, -119.3, 34.28], ["산타바바라", 1786, -119.71, 34.44], ["라푸리시마", 1787, -120.42, 34.67], ["산타크루즈", 1791, -122.03, 36.98],
  ["솔레다드", 1791, -121.36, 36.4], ["산호세", 1797, -121.92, 37.53], ["산후안바우티스타", 1797, -121.54, 36.85], ["산미겔", 1797, -120.69, 35.75],
  ["산페르난도", 1797, -118.46, 34.27], ["샌루이스레이", 1798, -117.32, 33.23],
];
export const ROUTES = {
  wilderness: [[-79.4, 37.4], [-81.6, 36.7], [-83.68, 36.6], [-84.0, 37.2], [-84.5, 38.05]],          // Virginia → Cumberland Gap → Kentucky
  ohio: [[-80.0, 40.44], [-80.7, 39.95], [-81.45, 39.42], [-82.4, 38.6], [-83.4, 38.65], [-84.51, 39.1]],   // Pittsburgh → Marietta → Cincinnati
  tennessee: [[-80.2, 36.2], [-82.2, 36.3], [-83.9, 35.96], [-85.5, 36.1], [-86.78, 36.16]],           // North Carolina → Knoxville → Nashville
};
export const SPAIN_SOUTH = 31;            // the 1795 border; Spain had claimed up to about 32°28′N (the Yazoo strip)
export const YAZOO = 32.47;

// ---------- 3.13 continuity and change: population and events, 1750–1800 ----------
// British mainland colonies, then the United States (Historical Statistics, series Z 1; censuses of 1790 and 1800), millions
export const POPS = [[1750, 1.171], [1760, 1.594], [1770, 2.148], [1780, 2.780], [1790, 3.929], [1800, 5.308]];
export const popAt = y => {
  if (y <= POPS[0][0]) return POPS[0][1];
  for (let i = 1; i < POPS.length; i++) if (y <= POPS[i][0]) { const [a, b] = [POPS[i - 1], POPS[i]]; return a[1] * (b[1] / a[1]) ** ((y - a[0]) / (b[0] - a[0])); }
  return POPS[POPS.length - 1][1];
};
export const SYN = { from: 1754, to: 1800.9, run: 44 };
export const synYear = c => sweep(c, SYN.from, SYN.to, SYN.run);
export const SPANS = [[1754, 1763, "7년 전쟁", 'red', 0], [1775, 1783, "독립 전쟁", 'red', 0], [1781, 1789, "연합 규약", 'blue', 1], [1789, 1800.9, "헌법", 'blue', 1]];
export const SYN_EVENTS = [
  [1754.4, "올버니 연합안"], [1763.1, "파리 조약; 포고령"], [1765.2, "인지세법"], [1770.2, "보스턴 학살"], [1773.9, "차 사건"],
  [1776.5, "독립선언문"], [1777.8, "새러토가"], [1781.8, "요크타운"], [1783.7, "파리 조약"], [1786.9, "셰이스의 반란"],
  [1787.4, "헌법 제정 회의"], [1789.3, "워싱턴 취임"], [1791.9, "권리장전"], [1794.6, "위스키 반란"], [1795.6, "그린빌, 핑크니"],
  [1796.7, "고별 연설"], [1798.5, "외국인 및 선동 금지법"], [1800.9, "제퍼슨 당선"],
];
