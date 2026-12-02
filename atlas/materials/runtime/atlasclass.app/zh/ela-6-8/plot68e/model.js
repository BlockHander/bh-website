// Plot, conflict and character (English 6–8, chapter 1): the story the chapter reads, every line the pages quote and
// the figure draws, and the clock of every scene. "The Kite" is an original story written for this book. The
// tension heights are a reading of the plot, not a measurement, and the pages say so. Each scene reads one clock
// (seconds); with reduced motion each holds its own still moment (STILL).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { arc: 21, conflict: 16, interact: 18, change: 15, dialogue: 16 };
export const STILL = { arc: 13.5, conflict: 9, interact: 5, change: 13, dialogue: 9 };
export const U = (s, key) => frac((s.reduced ? STILL[key] : s.c) / RUN[key]);

// ---------- the plot arc: x is where the event falls in the story (0 to 10), t its tension (0 to 10, a reading) ----------
export const EVENTS = [
  { x: 0.8, t: 1.5, part: 'exposition', what: "Nadia 照着外公留下的旧图纸做了一只风筝" },
  { x: 2.4, t: 3.4, part: "上升的情节", what: "Theo 嘲笑这只老式风筝" },
  { x: 4.0, t: 5.2, part: "上升的情节", what: "决赛前风大了起来" },
  { x: 5.6, t: 7.4, part: "上升的情节", what: "一阵狂风把风筝吹得朝湖面俯冲" },
  { x: 7.0, t: 9.4, part: 'climax', what: "她没有收线，而是放线，风筝爬升了" },
  { x: 8.4, t: 4.6, part: "下降的情节", what: "Theo 承认她的风筝飞得最高" },
  { x: 9.6, t: 1.8, part: 'resolution', what: "她把图纸钉在书桌上方" },
];
export const PARTS = ['exposition', "上升的情节", 'climax', "下降的情节", 'resolution'];
export const CLIMAX = EVENTS.findIndex(e => e.part === 'climax');
// the tension curve through the events (a smooth line through each, flat at both ends)
export function tension(x) {
  const P = [{ x: 0, t: EVENTS[0].t }, ...EVENTS, { x: 10, t: EVENTS.at(-1).t }];
  let i = 0; while (i < P.length - 2 && x > P[i + 1].x) i++;
  const a = P[i], b = P[i + 1], u = (x - a.x) / (b.x - a.x);
  return a.t + (b.t - a.t) * smooth(0, 1, u);
}
// the reader's place in the story: sweeps 0 → 10 over most of the run, then rests at the end
export const readAt = u => 10 * smooth(0.04, 0.86, u);
export const eventAt = x => { let k = -1; EVENTS.forEach((e, i) => { if (x >= e.x - 0.05) k = i; }); return k; };

// ---------- conflict: four kinds, each shown pressing on Nadia in turn ----------
export const CONFLICTS = [
  { kind: 'character vs. character', key: 'cc', what: "Theo 嘲笑她的风筝，一心想赢" },
  { kind: 'character vs. self', key: 'cs', what: "她担心自己不够好，放不好这只风筝" },
  { kind: 'character vs. nature', key: 'cn', what: "阵阵狂风把风筝吹向湖面" },
  { kind: 'character vs. society', key: 'cy', what: "一条规定不许 14 岁以下的孩子进主场地" },
];
export const conflictAt = u => Math.min(3, Math.floor(u * 4));
export const push = u => { const k = frac(u * 4); return smooth(0.1, 0.4, k) * (1 - smooth(0.8, 0.98, k)); };
export const INTERNAL = ['cs'];   // the conflict inside a character; the rest are external

// ---------- how setting, character and plot shape one another (the story's three links, shown in turn) ----------
export const ELEMENTS = { setting: "湖面上方一座多风的山坡", character: "Nadia：谨慎，对自己没有把握", plot: "风筝俯冲，然后爬升" };
export const LINKS = [
  { from: 'setting', to: 'plot', how: "山坡上的阵风使风筝俯冲：背景引发了危机" },
  { from: 'character', to: 'plot', how: "她选择放线，把俯冲变成了爬升" },
  { from: 'plot', to: 'character', how: "在她害怕的大风中取胜，改变了她看自己的方式" },
];
export const linkAt = u => Math.min(2, Math.floor(u * 3));

// ---------- how characters change: confidence, from 0 to 10 (a reading), at each event ----------
export const NADIA = [2, 1.5, 2.5, 3.5, 8.5, 9, 9.5];   // dynamic: she changes
export const ORTIZ = [7, 7, 7, 7, 7, 7, 7];              // Mrs. Ortiz, the strict judge: static, the same from first to last
export const changeAt = u => smooth(0.05, 0.85, u) * (EVENTS.length - 1);
export const level = (arr, p) => { const i = Math.min(Math.floor(p), arr.length - 2), f = p - i; return arr[i] + (arr[i + 1] - arr[i]) * smooth(0, 1, f); };

// ---------- dialogue that moves the story: the passage, and what each marked line does ----------
export const DIALOGUE = [
  "“Pull it in!” Theo shouted. “You’ll lose it in the lake!”",
  "Nadia’s hands burned on the line. Her grandfather’s voice",
  "came back to her, slow and sure: “When a kite dives, give it room.”",
  "“It’s going down,” Theo said.",
  "“No,” she said. “It’s going to climb.” She opened her fingers,",
  "and the line ran out.",
];
export const PARAS = [[0], [1, 2], [3], [4, 5]];   // the passage's paragraphs, as lines
export const ROLES = [
  { line: 0, role: "推动情节", why: "Theo 的喊声抬高了风险：风筝可能丢掉" },
  { line: 2, role: "揭示人物", why: "她想起的那句忠告，显示了外公教给她什么，也显示了她信任什么" },
  { line: 4, role: "引发决定", why: "“No”就是她做出选择的那一刻，她立刻照着去做" },
];
export const roleAt = u => Math.min(2, Math.floor(u * 3));
