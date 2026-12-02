// Principles of 3-D design: every number the pages quote and the figure draws. The thirteen principles are the CED's
// list (EK 2.D.2, AP Art and Design CED, effective Fall 2026); the maquette, the mobile and the cantilever are invented
// illustrations with round numbers, and the text says so. The square–cube law and the balance of a lever are physics.
// Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const lerp = (a, b, t) => a + (b - a) * t;
export const RUN = { compose: 16, unity: 18, rhythm: 24, movement: 16, proportion: 16, scale: 20, balance: 24, mobile: 16, tip: 16, emphasis: 18, connect: 20, juxta: 18, hierarchy: 16, summary: 26 };
export const STILL = { compose: 7, unity: 7, rhythm: 19, movement: 5, proportion: 6, scale: 9, balance: 12, mobile: 9, tip: 8.4, emphasis: 14, connect: 17, juxta: 9, hierarchy: 11, summary: 13 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a run cut into n equal stages: which stage, and how far through it
export const stage = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.floor(c / d); return { k, u: (c - k * d) / d }; };
const r2 = x => Math.round(100 * x) / 100;

// ---------- the CED's thirteen principles (EK 2.D.2), in its order, with the book's one-line gloss ----------
export const CED_LIST = "점, 선, 형(모양), 면, 층, 형태, 부피, 질량, 점유/비점유 공간, 질감, 색, 명도, 불투명도, 투명도, 시간; 통일, 변화, 리듬, 운동감, 비례, 크기(스케일), 균형, 강조, 대비, 반복, 연결, 병치, 위계";
export const PRINCIPLES = [
  { name: 'unity', gloss: "부분들이 하나의 전체로 읽힌다", how: "공유하는 형태, 재료, 색, 간격" },
  { name: "변화", gloss: "전체를 살아 있게 하는 차이", how: "크기, 각도, 형태, 표면의 변화" },
  { name: 'rhythm', gloss: "반복되는 부분을 지나며 눈이 느끼는 박자", how: "단위 사이의 간격: 규칙적, 교차하는, 점진적" },
  { name: 'movement', gloss: "실제이거나 암시된 움직임", how: "움직이는 부분(키네틱) 또는 눈을 이끄는 경로" },
  { name: 'proportion', gloss: "부분 서로, 그리고 전체에 대한 부분의 크기", how: "높이, 너비, 깊이의 비율" },
  { name: 'scale', gloss: "다른 것, 특히 사람의 몸에 대한 크기", how: "손에 쥐는 물건, 방 크기의 작품, 기념비" },
  { name: 'balance', gloss: "시각적, 물리적 평형", how: "대칭, 비대칭, 방사형. 받침 위의 무게" },
  { name: 'emphasis', gloss: "눈이 가장 먼저 가는 초점", how: "가장 다르거나 지배하도록 놓인 부분" },
  { name: "대비", gloss: "부분 사이의 강한 차이", how: "색, 명도, 크기, 형태, 질감, 재료" },
  { name: "반복", gloss: "같은 요소를 다시 쓴다", how: "반복되는 단위, 모듈, 재료, 흔적" },
  { name: "연결", gloss: "부분들이 어떻게 이어지거나 관련되는가", how: "닿기, 맞물리기, 잇기, 틈을 사이에 두고 정렬하기" },
  { name: "병치", gloss: "서로 다른 것을 나란히 놓는다", how: "기하학적인 것 옆의 유기적인 것, 큰 것 옆의 작은 것, 오래된 것 옆의 새것" },
  { name: 'hierarchy', gloss: "부분 사이의 중요도 순서", how: "지배적, 부지배적, 종속적: 크기, 위치, 색으로" },
];
export const SUM_STEP = RUN.summary / PRINCIPLES.length;   // 2 s each
export const sumAt = s => { const c = clk(s, 'summary') % RUN.summary, k = Math.floor(c / SUM_STEP); return { k, u: (c - k * SUM_STEP) / SUM_STEP }; };
// the portfolio weight of 3-D skills: Sustained Investigation row D (CED, Portfolio Exam Information)
export const ROW_D = { weight: 0.2, si: 0.6 };

// ---------- opener: scattered elements gathered into a composition ----------
export const composeU = u => smooth(0.08, 0.42, u) * (1 - smooth(0.8, 0.96, u));     // 0 scattered → 1 composed
export const COMPOSE = { parts: 6, cubes: 3 };

// ---------- unity and variety: nine units, monotony → unity with variety → chaos ----------
export const UNITY = { n: 9, base: 1.6, h: [1.6, 2.4, 1.2, 2.0, 3.2, 1.4, 2.2, 1.0, 1.8], twist: [0, 0.3, -0.2, 0.15, 0.5, -0.35, 0.25, -0.1, 0.4] };
export const unityU = u => ({ vary: smooth(0.12, 0.3, u) * (1 - smooth(0.88, 1, u)), chaos: smooth(0.5, 0.62, u) * (1 - smooth(0.74, 0.86, u)) });
export const unityStep = u => { const p = unityU(u); return p.chaos > 0.5 ? "통일 없는 변화: 혼돈" : p.vary > 0.5 ? "변화 있는 통일" : "변화 없는 통일: 단조로움"; };

// ---------- rhythm and repetition: twelve fins, three rhythms ----------
export const FINS = 12;
export const RHYTHMS = [
  { key: 'regular', name: "규칙적 리듬", gap: () => 1.0, h: () => 2.4, text: "같은 간격으로 놓인 같은 단위" },
  { key: 'alternating', name: "교차하는 리듬", gap: i => i % 2 ? 1.4 : 0.7, h: i => i % 2 ? 1.2 : 2.8, text: "두 단위, A B A B" },
  { key: 'progressive', name: "점진적 리듬", gap: i => r2(0.5 + 0.08 * i), h: i => r2(0.8 + 0.2 * i), text: "단위마다 앞의 것보다 한 단계 커진다" },
];
// the x of each fin (row centred), and its height, for rhythm k
export const finLayout = k => {
  const R = RHYTHMS[k], xs = [0];
  for (let i = 1; i < FINS; i++) xs.push(xs[i - 1] + R.gap(i - 1));
  const mid = xs[FINS - 1] / 2;
  return xs.map((x, i) => ({ x: x - mid, h: R.h(i) }));
};
export const LAYOUTS = RHYTHMS.map((_, k) => finLayout(k));
export const rhythmAt = s => stage(s, 'rhythm', RHYTHMS.length);

// ---------- movement: a vane that turns (actual), a spiral that leads the eye (implied) ----------
export const VANE_T = 8;        // seconds per turn; divides RUN.movement
export const SPIRAL = { turns: 2.5, h: 5.2, r: 1.5 };

// ---------- proportion: one block, its height set to four ratios of its width ----------
export const PHI = (1 + Math.sqrt(5)) / 2;
export const RATIOS = [{ r: 1, name: "1 : 1, 정육면체" }, { r: PHI, name: "1.62 : 1, 황금비" }, { r: 2, name: '2 : 1' }, { r: 3, name: '3 : 1' }];
export const PROP_W = 1.6;      // the block's width, world units
export const propAt = s => { const { k, u } = stage(s, 'proportion', RATIOS.length), n = (k + 1) % RATIOS.length; return { k, r: lerp(RATIOS[k].r, RATIOS[n].r, smooth(0.75, 1, u)) }; };

// ---------- scale: a maquette enlarged ×10 (an invented maquette, round numbers) ----------
// a solid block 30 × 15 × 15 cm weighing 2 kg; enlarged k times in the same material
export const MAQ = { h: 0.3, w: 0.15, d: 0.15, kg: 2, k: 10 };
export const MAQ_AREA = 2 * MAQ.w * MAQ.d + 2 * MAQ.h * MAQ.w + 2 * MAQ.h * MAQ.d;   // 0.225 m²
export const MAQ_VOL = MAQ.h * MAQ.w * MAQ.d;                                         // 0.00675 m³
export const HUMAN = 1.7;       // a person, m: the 'human scale' the monument is read against
export const WU = 2;            // world units per metre in the figure
export const scaleK = u => lerp(1, MAQ.k, smooth(0.08, 0.45, u) * (1 - smooth(0.7, 0.95, u)));
export const scaled = k => ({ h: MAQ.h * k, area: MAQ_AREA * k * k, kg: MAQ.kg * k ** 3 });

// ---------- visual balance: seven forms, three arrangements ----------
// [x, z, w, h, d] per form; form 0 is the red one. In the asymmetrical one, volume × distance from the axis is
// roughly equal on both sides (about 6 for the red form, 6.6 for the five small ones), as the eye judges it
export const BAL = [
  { key: 'sym', name: "대칭 균형", text: "중심 축을 사이에 둔 거울상 반쪽", at: [[0, 0, 1, 3.2, 1], [-1.8, 0, 0.9, 1.8, 0.9], [1.8, 0, 0.9, 1.8, 0.9], [-3.2, 0, 0.7, 1.1, 0.7], [3.2, 0, 0.7, 1.1, 0.7], [-4.3, 0, 0.5, 0.6, 0.5], [4.3, 0, 0.5, 0.6, 0.5]] },
  { key: 'asym', name: "비대칭 균형", text: "같지 않은 부분이지만 여전히 평형으로 느껴진다", at: [[-0.8, 0, 1.8, 2.6, 1.6], [2.6, 0.6, 0.7, 1.8, 0.7], [3.5, -0.5, 0.6, 1.4, 0.6], [4.3, 0.4, 0.5, 1.0, 0.5], [3.0, -1.4, 0.5, 0.8, 0.5], [4.4, -1.1, 0.4, 0.6, 0.4], [-2.4, -0.9, 0.3, 0.4, 0.3]] },
  { key: 'radial', name: "방사형 균형", text: "중심 둘레에 배열된 부분", at: [[0, 0, 1, 2.2, 1], ...[0, 1, 2, 3, 4, 5].map(i => [3 * Math.cos(i * Math.PI / 3), 3 * Math.sin(i * Math.PI / 3), 0.8, 1.2, 0.8])] },
];
export const balAt = s => stage(s, 'balance', BAL.length);

// ---------- physical balance: a mobile (invented weights) ----------
// left: 60 g at 10 cm; right: 20 g sliding out to where 20 × d = 60 × 10
export const MOB = { m1: 60, d1: 10, m2: 20, from: 15 };
export const MOB_BAL = MOB.m1 * MOB.d1 / MOB.m2;   // 30 cm
export const mobD = u => lerp(MOB.from, MOB_BAL, smooth(0.1, 0.5, u) * (1 - smooth(0.86, 1, u)));
export const torque = (m, d) => m * d;            // g·cm
// positive tilts the right end up. ponytail: the beam's tilt is drawn proportional to the imbalance, not solved as a hanging rigid body
export const mobTilt = d => Math.max(-0.32, Math.min(0.32, 0.64 * (torque(MOB.m1, MOB.d1) - torque(MOB.m2, d)) / torque(MOB.m1, MOB.d1)));

// ---------- center of mass over the base: an arm growing out of a post (invented masses) ----------
// post 4 kg on the base's centre line; arm 0.1 kg per cm growing to the right; base edge 10 cm from the centre
export const TIP = { post: 4, perCm: 0.1, edge: 10, from: 10, to: 46 };
export const armL = u => lerp(TIP.from, TIP.to, smooth(0.06, 0.6, u) * (1 - smooth(0.84, 0.98, u)));
export const comX = L => (TIP.perCm * L * L / 2) / (TIP.post + TIP.perCm * L);
// solve comX(L) = edge: perCm L²/2 = edge (post + perCm L)
export const TIP_L = (() => { const a = TIP.perCm / 2, b = -TIP.edge * TIP.perCm, c = -TIP.edge * TIP.post; return (-b + Math.sqrt(b * b - 4 * a * c)) / (2 * a); })();   // 40 cm
export const tipAngle = L => Math.min(0.3, Math.max(0, comX(L) - TIP.edge) * 0.12);

// ---------- emphasis and contrast: one cube in a field of 25 becomes the focal point ----------
export const FIELD = { n: 5, odd: [3, 1] };
export const CONTRASTS = ['color', 'size', 'form'];
export const emphU = u => ({ color: smooth(0.04, 0.12, u), size: smooth(0.3, 0.4, u), form: smooth(0.6, 0.7, u), out: smooth(0.9, 1, u) });
export const emphStep = u => { const p = emphU(u); return p.form > 0.5 ? "색, 크기, 형태의 대비" : p.size > 0.5 ? "색과 크기의 대비" : p.color > 0.5 ? "색 대비" : "대비 없음: 초점 없음"; };
export const SIZE_K = 1.6;

// ---------- connection: two parts, four ways to relate ----------
export const JOINS = [
  { key: 'gap', name: "틈을 사이에 두고 정렬", text: "닿지 않음: 눈이 공유하는 가장자리로 이어 준다" },
  { key: 'touch', name: "닿기", text: "면과 면: 한 부분이 다른 부분 위나 곁에 놓인다" },
  { key: 'pierce', name: "서로 파고들기", text: "한 부분이 다른 부분 속으로 들어간다" },
  { key: 'bridge', name: "이어지기", text: "제3의 요소가 둘 사이에 걸쳐 있다" },
];
export const JOIN_X = [1.6, 0, -0.9, 2.6];         // the gap between the parts in each state (negative: overlap)
export const joinAt = s => { const { k, u } = stage(s, 'connect', JOINS.length), n = (k + 1) % JOINS.length; return { k, u, gap: lerp(JOIN_X[k], JOIN_X[n], smooth(0.78, 1, u)) }; };

// ---------- juxtaposition: what stands beside what ----------
export const PAIRS = [
  { key: 'like', name: "같은 것 옆의 같은 것", text: "정육면체 두 개: 비슷해서 병치가 없다" },
  { key: 'form', name: "기하학적인 것 옆의 유기적인 것", text: "모서리가 날카로운 정육면체와 부드럽고 불규칙한 덩어리" },
  { key: 'size', name: "작은 것 옆의 큰 것", text: "정육면체가 덩어리 곁에서 작아진다" },
];
export const juxAt = s => stage(s, 'juxta', PAIRS.length);

// ---------- hierarchy: three levels rise in the order the eye reads them ----------
export const LEVELS = [
  { key: 'dominant', name: 'dominant', n: 1, text: "가장 크고, 가장 높고, 중앙에 있고, 붉다" },
  { key: 'sub', name: "부지배적", n: 2, text: "중간 크기, 그 곁에, 파랑" },
  { key: 'minor', name: "종속적", n: 5, text: "작고, 낮고, 가장자리에, 종이 흰색" },
];
// the dominant form stays up all loop (a capture at any moment shows the idea); the lower levels rise after it and sink
export const hierU = u => LEVELS.map((_, i) => i ? smooth(0.05 + 0.25 * (i - 1), 0.25 + 0.25 * (i - 1), u) * (1 - smooth(0.86, 0.98, u)) : 1);
export const hierStep = u => { const k = hierU(u).filter(v => v > 0.5).length; return k ? LEVELS.slice(0, k).map(l => l.name).join(' → ') : "아직 솟은 것이 없음"; };
