// Research and presenting model: the project the chapter follows, and the clock. Pure functions, no three.js.
// The project and every sentence are written for Atlas; its facts are checked (hummingbirds are the only birds that can
// fly backward; their wings beat in a figure-eight pattern; they feed on nectar and small insects).

// ---------- the clock ----------
export const RUN = 12;
export const STILL = 4.2;
export const frac = x => x - Math.floor(x);
export const U = c => frac(c / RUN);
const clamp = (v, a, b) => Math.min(Math.max(v, a), b);
export const smooth = (a, b, u) => { const v = clamp((u - a) / (b - a), 0, 1); return v * v * (3 - 2 * v); };
export const hold = (u, a, b, c, d) => smooth(a, b, u) * (1 - smooth(c, d, u));

// ---------- 8.1 the research cycle ----------
export const QUESTION = "How can a hummingbird hover in one place?";
export const CYCLE = [
  ['ask', "답을 알고 싶은 질문 쓰기"],
  ['find', "자료 찾기: 책, 웹사이트, 전문가"],
  ["메모하기", "질문에 답이 되는 사실 적기"],
  ['share', "보고서나 발표로 질문에 답하기"],
];
export const lap1 = c => U(c) * CYCLE.length;   // position around the ring, in stations

// ---------- 8.2 notes and sources ----------
export const SOURCES = [
  ["도서관 책", "Hummingbirds (책)"],
  ["박물관 웹사이트", "새 박물관의 웹 페이지"],
  ["전문가", "공원 관리원과의 인터뷰"],
];
export const NOTES = [["wings move in a figure eight", "나는 방법"], ["can fly backward", "나는 방법"], ["drink nectar", "먹는 것"], ["eat small insects", "먹는 것"]];
export const CATS = ["나는 방법", "먹는 것"];
export const note2 = (c, i) => smooth(0.06 + 0.2 * i, 0.22 + 0.2 * i, U(c)) * (1 - smooth(0.9, 0.98, U(c)));

// ---------- 8.3 paraphrase and quote ----------
export const SOURCE3 = ["Hummingbirds", 'are', 'the', 'only', 'birds', 'that', 'can', 'fly', 'backward.'];
export const PARA3 = ["아니요", 'other', 'bird', 'can', 'fly', 'in', 'reverse.'];
export const KEPT = ['can', 'fly'];
export const QUOTE3 = "According to the museum website, “Hummingbirds are the only birds that can fly backward.”";
export const para3 = c => hold(U(c), 0.15, 0.45, 0.82, 0.95);

// ---------- 8.4 discussion ----------
export const RULES4 = ["자료를 읽고 준비해 오기", "차례를 지키기: 한 번에 한 사람만 말하기", "듣고, 말하는 사람을 보기", "다른 사람의 생각 이어 가기: “I agree, and also…”", "질문하기: “What did you mean by…?”"];
export const STEMS = ["I agree with ___ because…", "I see it differently because…", "Can you say more about…?", "Building on what ___ said…"];
export const N4 = 5;
export const talk4 = c => Math.min(N4 - 1, Math.floor(U(c) * N4));

// ---------- 8.5 presenting ----------
export const PANELS = ['question', "나는 방법", "먹는 것", 'answer'];
export const TIPS = [["또렷하게 말하기", "맨 뒷줄에서도 들릴 만큼 크게"], ["일정한 속도로 말하기", "너무 빠르지 않게"], ["청중을 바라보기", "메모만 보지 말고"], ["시각 자료 쓰기", "포스터, 그림, 짧은 영상"], ["차례를 지키기", "한 번에 한 가지 생각씩"]];
export const panel5 = c => Math.min(PANELS.length - 1, Math.floor(U(c) * PANELS.length));

// ---------- 8.6 listening for reasons and evidence ----------
// a talk by a student (written for Atlas): two reasons, each with its evidence
export const TALK = [['reason', "Hummingbirds need gardens"], ['evidence', "one bird drinks from hundreds of flowers a day"], ['reason', "Gardens help bees too"], ['evidence', "bees drink nectar from the same flowers"]];
export const fly6 = (c, i) => smooth(0.06 + 0.2 * i, 0.22 + 0.2 * i, U(c)) * (1 - smooth(0.9, 0.98, U(c)));
