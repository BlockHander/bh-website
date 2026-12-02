// Exploration and the thirteen colonies: every date, number and place the pages, figure, readouts and plates use. Pure
// functions of the clock. C3 indicators taught (not shown to students): D2.His.1.3-5 (events in time), D2.His.2.3-5
// and 3.3-5 (change, and the people who made it), D2.His.14.3-5 (causes), D2.Geo.7.3-5 (why people moved). Sources:
// Library of Congress and the Smithsonian (Columbus's 1492 voyage: Palos, August 3; the Canaries; landfall in the
// Bahamas, October 12); NPS (St. Augustine 1565; Jamestown, May 1607, about 104 colonists; 1619: the General Assembly
// and the first enslaved Africans in Virginia; Plymouth); Pilgrim Hall Museum (the Mayflower's 102 passengers; the
// Compact, November 1620); founding years as in history/colonial/model.js; US Census Bureau, Historical Statistics of
// the United States, Series Z 1 (colonial population, total and Black).
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp01 = x => Math.min(Math.max(x, 0), 1);
export const smooth = (a, b, u) => { const v = clamp01((u - a) / (b - a)); return v * v * (3 - 2 * v); };

export const RUN = 18;
export const STILL = 8.5;
export const U = c => frac(c / RUN);
// a year that runs forward from a to b, holds, and runs back, once a run
export const yearOf = (c, a, b) => { const u = U(c), w = u < 0.5 ? smooth(0.04, 0.42, u) : 1 - smooth(0.58, 0.96, u); return a + (b - a) * w; };

// ---------- the thirteen colonies: [state, name, founded, region] (Maine was part of Massachusetts) ----------
export const COLONIES = [
  ['VA', "버지니아", 1607, 'south'], ['MA', "매사추세츠", 1620, 'ne'], ['NH', "뉴햄프셔", 1623, 'ne'], ['MD', "메릴랜드", 1634, 'south'],
  ['RI', "로드아일랜드", 1636, 'ne'], ['CT', "코네티컷", 1636, 'ne'], ['NC', "노스캐롤라이나", 1663, 'south'], ['NY', "뉴욕", 1664, 'mid'],
  ['NJ', "뉴저지", 1664, 'mid'], ['SC', "사우스캐롤라이나", 1670, 'south'], ['PA', "펜실베이니아", 1681, 'mid'], ['DE', "델라웨어", 1704, 'mid'],
  ['GA', "조지아", 1732, 'south'],
];
export const colonyOf = st => COLONIES.find(c => c[0] === (st === 'ME' ? 'MA' : st));
export const FIRST = 1607, LAST = 1732;
export const coverYear = c => yearOf(c, 1600, LAST + 3);
export const foundedBy = y => COLONIES.filter(c => c[2] <= y).length;
export const REGIONS = [
  { key: 'ne', name: "뉴잉글랜드", land: "바위가 많은 흙, 길고 추운 겨울", work: "어업, 조선업, 목재, 작은 농장", at: [-71.5, 43.8] },
  { key: 'mid', name: "중부 식민지", land: "기름진 흙, 비교적 온화한 겨울", work: "밀과 그 밖의 곡물(\"빵 바구니\"), 무역", at: [-76.2, 41.3] },
  { key: 'south', name: "남부 식민지", land: "따뜻하고 긴 농사철", work: "노예가 된 사람들이 일하는 담배, 쌀, 쪽(인디고)의 대농장", at: [-80.5, 34.5] },
];
export const regionAt = c => Math.floor(U(c) * REGIONS.length);

// ---------- 4.1 Columbus's first voyage, 1492: [lon, lat] ----------
export const VOYAGE = [[-6.95, 37.2], [-10, 34], [-15.5, 29.5], [-17.1, 28.1], [-30, 27.2], [-45, 26.5], [-60, 25.8], [-74.5, 24.1]];
export const SAIL = { left: "1492년 8월 3일", landfall: "1492년 10월 12일", ships: ["니냐호", "핀타호", "산타마리아호"] };
export const sail = c => smooth(0.04, 0.7, U(c)) * (1 - smooth(0.92, 0.99, U(c)));
// what the ship is doing, by how far along the route it is
export const leg = u => u < 0.02 ? "스페인 팔로스를 떠나요" : u < 0.36 ? "카나리아 제도로 항해해요" : u < 0.98 ? "대서양을 건너요" : "바하마에 도착해요";

// ---------- 4.2 three empires' first lasting settlements: [name, power, year, lon, lat] ----------
export const SETTLE = [
  ["세인트오거스틴", 'Spain', 1565, -81.31, 29.9],
  ["제임스타운", 'England', 1607, -76.78, 37.21],
  ["퀘벡", 'France', 1608, -71.21, 46.81],
];
export const empYear = c => yearOf(c, 1550, 1625);

// ---------- 4.3 Jamestown and Plymouth ----------
export const JAMESTOWN = { year: 1607, colonists: 104, assembly: 1619, africans: 1619 };
export const PLYMOUTH = { year: 1620, passengers: 102 };
export const arrive = c => smooth(0.04, 0.45, U(c)) * (1 - smooth(0.9, 0.99, U(c)));   // the ship comes upriver
export const tobacco = c => smooth(0.45, 0.8, U(c)) * (1 - smooth(0.9, 0.99, U(c)));   // the fields grow

// ---------- 4.5 people in the colonies (Series Z 1): [year, total, Black] ----------
export const POP = [[1650, 50368, 1600], [1700, 250888, 27817], [1750, 1170760, 236420]];
export const SHARE_1750 = POP[2][2] / POP[2][1];       // 0.20: about 1 in 5
export const rise = c => smooth(0.05, 0.55, U(c)) * (1 - smooth(0.9, 0.99, U(c)));
