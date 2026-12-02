// Selected works and presenting: every number the pages quote and the figure draws. Portfolio rules, field limits,
// weights and the rubric's levels are the College Board's (AP Art and Design Course and Exam Description, Fall 2026;
// 2026 Scoring Guidelines); the 2025 score distribution is the College Board's published one. The student, her works,
// her written entries, the rubric cases, the candidate works and the studio set-up (lamps, distances) are made up, and
// the text says so. Each scene reads one clock (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { wall: 20, synth: 15, rubric: 25, fields: 16, source: 12, critique: 16, photo: 20, score: 15, choose: 15 };
export const STILL = { wall: 9, synth: 11.5, rubric: 7, fields: 14, source: 8.5, critique: 10, photo: 17, score: 12, choose: 12 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
// a list shown one item at a time across a run: which one, and how far through it
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- the portfolio (CED, Portfolio Exam Structure) ----------
export const SW = { works: 5, weight: 40 };                  // Selected Works: five works, 40% of the score
export const SI = { images: 15, weight: 60, prompt: 850 };    // Sustained Investigation: 15 images, 60%; two prompts of 850 characters
// the four SI criteria and their weights within the section (CED p. 33); their share of the whole score follows
export const SI_ROWS = [
  { key: 'A', name: "탐구", skills: "2.A와 3.A", w: 20 },
  { key: 'B', name: "Practice, experimentation, and revision", skills: "2.B와 3.B", w: 30 },
  { key: 'C', name: "Materials, processes, and ideas", skills: '2.C', w: 30 },
  { key: 'D', name: "2-D skills", skills: '2.D', w: 20 },
];
export const ofTotal = w => SI.weight * w / 100;              // 30% of the 60% = 18% of the whole
export const READERS = 4;                                     // each section is read by at least four readers
export const DEADLINE = "2027년 5월 7일 오후 11시 59분(미 동부 시간)";

// ---------- the written fields for each work, with their limits in characters, spaces included (CED p. 35) ----------
export const SW_FIELDS = [
  { key: 'ideas', name: "Idea(s) visually evident", max: 250 },
  { key: 'materials', name: "사용한 재료", max: 150 },
  { key: 'processes', name: "사용한 과정", max: 250 },
  { key: 'digital', name: "디지털 도구", max: 200 },
  { key: 'citation', name: "이미지 출처 표기", max: 200 },
];
export const SI_FIELDS = [
  { key: 'materials', name: "사용한 재료", max: 150 },
  { key: 'processes', name: "사용한 과정", max: 350 },
  { key: 'digital', name: "디지털 도구", max: 200 },
  { key: 'size', name: "크기(높이 × 너비 × 깊이, 인치)", max: null },
  { key: 'citation', name: "이미지 출처 표기", max: 200 },
];
export const limit = (key, section = 'SW') => (section === 'SW' ? SW_FIELDS : SI_FIELDS).find(f => f.key === key).max;
export const LEN = s => s.length;                             // a field counts every character, spaces too

// one hypothetical work, a cut-paper collage of people waiting at a bus stop at night: a weak set of entries, and a strong one
export const WORK = "밤 버스 정류장에서 기다리는 낯선 사람들을 오려 붙인 종이 콜라주";
export const WEAK = {
  ideas: "버스 정류장.",
  materials: "종이와 물감.",
  processes: 'Collage.',
  digital: 'None.',
  citation: 'None.',
};
export const STRONG = {
  ideas: "낯선 사람들이 함께 나누는 조용한 의식으로서의 기다림. 인물마다 자기만의 빛웅덩이 안에 서 있고, 모든 몸을 가로지르는 버스 노선이 이들을 하나의 도시로 잇는다.",
  materials: "오려 낸 종이 환승 지도, 유효 기간이 지난 버스 승차권, 묽게 푼 구아슈, 흑색 매트 보드 위의 흑연.",
  processes: "노선도에서 인물을 오려 내어 노선이 몸을 가로지르게 했다. 승차권을 겹쳐 정류장 대피소를 만들었다. 묽은 구아슈로 빛웅덩이를 붓칠했다. 흑연으로 대피소의 격자를 그렸다.",
  digital: "완성 작품을 휴대폰 카메라로 촬영했고, 원본에 맞게 레벨을 조정했다. 생성형 도구는 쓰지 않았다.",
  citation: "노선도: 인쇄된 대중교통 지도를 오리고 다시 이어 붙였다. 모든 인물은 작가가 직접 그리고 오렸다.",
};
export const fieldsAt = u => { const strong = u >= 0.5, v = (u - 0.5 * strong) * 2; return { strong, v, type: smooth(0.05, 0.75, v) }; };

// ---------- 7.2 three components, unrelated → related → synthesized (CED 2.C.1) ----------
export const MPI = [
  { key: 'materials', name: "재료", def: "예술과 디자인 작품을 만드는 데 쓰는 물리적 물질" },
  { key: 'processes', name: "과정", def: "예술과 디자인 작품을 만드는 일에 관련된 물리적, 개념적 활동(응용 포함)" },
  { key: 'ideas', name: "아이디어", def: "예술과 디자인 작품을 만드는 데 쓰는 개념(시각적으로 또는 글로 드러남)" },
];
export const STAGES = ['unrelated', 'related', 'synthesized'];
export const synthU = u => ({ join: smooth(0.1, 0.32, u), merge: smooth(0.45, 0.68, u), out: smooth(0.9, 1, u) });
export const synthStage = u => { const p = synthU(u); return p.out > 0.5 || p.join < 0.5 ? 0 : p.merge < 0.5 ? 1 : 2; };

// ---------- 7.3 the Selected Works rubric: one holistic score, 1–5, over three criteria ----------
export const LEVELS = [1, 2, 3, 4, 5];
export const RUB_A = ['', "밝힐 수도 있음", "밝힐 수도 있음", 'identifies', 'identifies', 'identifies'];
export const RUB_B = ['', "거의 또는 전혀 없음", 'rudimentary', 'moderate', 'good', 'advanced'];               // visual evidence of 2-D skills
export const SKILL_LVL = ['', "없거나 불분명함", "막 나타나는 단계이고 발달하지 않음", 'adequate', 'proficient', "매우 잘 발달함"];
export const RUB_C = ['', "증거가 거의 또는 전혀 없음", "증거가 거의 또는 전혀 없음", "드러나지만 불분명하거나 일관되지 않게 나타날 수 있음", 'evident', "드러나며 통합을 보여 줌"];
export const RUB_C_SHORT = ['', "거의 또는 전혀 없음", "거의 또는 전혀 없음", 'unclear', 'evident', 'synthesis'];
export const MPI_LVL = ['', "거의 또는 전혀 없음", "거의 또는 전혀 없음", "드러나지만 불분명하거나 일관되지 않게 나타남", 'evident', "드러나며 통합을 보여 줌"];
// the decision rule: writing that does not identify materials, processes and ideas leaves only 1 and 2; writing
// completely unrelated to the works caps the score at 2. `level` is where the visual evidence (B and C together) sits.
export const swScore = (written, level) => written === 'identifies' ? level : Math.min(level, 2);
export const CASES = [
  { written: 'identifies', level: 4, text: "글이 셋 모두를 밝힘, 좋은 기능, 관계가 드러남" },
  { written: 'missing', level: 4, text: "아이디어란에 제목만 적음, 좋은 기능, 관계가 드러남" },
  { written: 'identifies', level: 5, text: "글이 셋 모두를 밝힘, 뛰어난 기능, 통합" },
  { written: 'unrelated', level: 3, text: "글이 다른 작품을 설명함, 보통 기능" },
  { written: 'identifies', level: 3, text: "글이 셋 모두를 밝힘, 보통 기능, 관계가 불분명함" },
];
export const caseAt = s => { const c = cycle(s, 'rubric', CASES.length), k = CASES[c.k]; return { ...c, ...k, score: swScore(k.written, k.level), capped: swScore(k.written, k.level) < k.level }; };
export const WRITTEN_SHORT = { identifies: "셋 모두를 밝힘", missing: "아이디어가 빠짐", unrelated: 'unrelated' };
export const WRITTEN = { identifies: "재료, 과정, 아이디어를 밝힘", missing: "셋 모두를 밝히지 않음", unrelated: "작품과 전혀 관계없음" };

// ---------- 7.5 critique: four ways of looking (CED 1.A.4, 1.E.1, 3.B.1) ----------
export const STEPS = [
  { key: 'describe', name: "묘사", text: "무엇이 있는지 말하기: 구성 요소를 짚어서 나열함" },
  { key: 'analyze', name: "분석", text: "구성 요소가 어떻게 작용하는가: 무엇이 무엇과 이어지는가" },
  { key: 'interpret', name: "해석", text: "개인의 경험과 관점에 바탕을 둔 이해" },
  { key: 'evaluate', name: "평가", text: "증거를 사용해 작품을 구체적인 기준과 견주기" },
];
export const CONTEXT = ['when', 'where', 'how', 'why', "누구에 의해"];    // a work was made, and viewed (CED 1.C.4)

// ---------- 7.6 photographing the work (studio set-up hypothetical; the light law is the inverse square with the cosine) ----------
// a work W inches wide; lamps L inches from its centre, at ANG degrees to its surface. Light on a point x along the
// work from a lamp at (lx, lz): E = I · lz / r³ (inverse square times the cosine of the angle of incidence).
export const PHOTO = { W: 24, H: 18, L: 48, ANG: 45, cam: 60, tilt: 20 };
const rad = d => d * Math.PI / 180;
export const lampPos = side => [side * PHOTO.L * Math.cos(rad(PHOTO.ANG)), PHOTO.L * Math.sin(rad(PHOTO.ANG))];
export const lux = (x, lamps) => lamps.reduce((a, side) => { const [lx, lz] = lampPos(side), r = Math.hypot(x - lx, lz); return a + lz / r ** 3; }, 0);
// one lamp on the left: the far edge's light as a share of the near edge's; two lamps: the edge against the centre
export const ONE_LAMP = lux(PHOTO.W / 2, [-1]) / lux(-PHOTO.W / 2, [-1]);
export const TWO_LAMP = lux(PHOTO.W / 2, [-1, 1]) / lux(0, [-1, 1]);
// keystone: a work tilted by `tilt` degrees to the lens shows its far edge narrower: far ÷ near widths on the photo
export const keystone = (tilt, d = PHOTO.cam, h = PHOTO.H) => { const z = h / 2 * Math.sin(rad(tilt)); return (d - z) / (d + z); };
export const KEY = keystone(PHOTO.tilt);
export const photoU = u => ({ two: smooth(0.22, 0.3, u) * (1 - smooth(0.94, 1, u)), tilt: smooth(0.4, 0.48, u) * (1 - smooth(0.6, 0.68, u)), crop: smooth(0.72, 0.84, u) * (1 - smooth(0.94, 1, u)) });
export const photoStep = u => u < 0.26 ? "조명 하나: 먼 쪽이 어두워짐" : u < 0.4 ? "45° 조명 둘: 고른 빛" : u < 0.64 ? `${PHOTO.tilt}° 기울어짐: 먼 가장자리가 줄어듦(키스톤)` : u < 0.74 ? "다시 렌즈와 평행하게 맞춤" : "작품의 가장자리에 맞춰 자름";
// what ced.txt lists as images that do not support success
export const BAD_IMAGES = ['unclear', "초점이 맞지 않음", "대비와 세부가 부족함", 'distorted', "너무 밝거나 어두움", 'incomplete', 'ambiguous', "산만한 배경"];

// ---------- 7.7 the 2025 AP 2-D Art and Design scores (College Board, 48,798 students) ----------
export const DIST = [{ s: 5, p: 11.8 }, { s: 4, p: 29.3 }, { s: 3, p: 41.9 }, { s: 2, p: 13.6 }, { s: 1, p: 3.3 }];
export const N2025 = 48798;
export const PASS = Math.round(10 * DIST.filter(d => d.s >= 3).reduce((a, d) => a + d.p, 0)) / 10;   // 3 or higher
export const scoreU = u => smooth(0.04, 0.5, u) * (1 - smooth(0.9, 1, u));

// ---------- 7.8 choosing the five: ten candidate works, rated on the rubric's two visual criteria (hypothetical) ----------
// skill and mpi on the 1–5 levels; idea: is the written idea visually evident in the work?
export const POOL = [
  { skill: 4, mpi: 4, idea: true }, { skill: 3, mpi: 2, idea: false }, { skill: 5, mpi: 5, idea: true }, { skill: 4, mpi: 3, idea: true },
  { skill: 2, mpi: 2, idea: false }, { skill: 5, mpi: 4, idea: true }, { skill: 3, mpi: 3, idea: true }, { skill: 4, mpi: 5, idea: true },
  { skill: 5, mpi: 3, idea: false }, { skill: 4, mpi: 4, idea: true },
];
export const rank = w => w.skill + w.mpi + (w.idea ? 1 : 0);
export const CHOSEN = POOL.map((w, i) => i).sort((a, b) => rank(POOL[b]) - rank(POOL[a]) || a - b).slice(0, SW.works);
export const chooseU = u => ({ rise: smooth(0.2, 0.5, u) * (1 - smooth(0.88, 0.98, u)) });
