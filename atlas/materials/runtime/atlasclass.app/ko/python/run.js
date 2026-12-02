// Intro to Programming (Python): the pure side of the figures, shared by every chapter (../run.js). A program's trace
// (python/<chapter>/traces.js, made by running it in real Python: tools/pytrace.mjs) is played on a scene's loop: the
// steps run one at a time between u = a and u = b, then everything fades so the next loop starts from empty memory.
// Also the loop helpers every chapter uses, and the text of a value as the figure and readouts show it.

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
// up from a to b, back down from c to d: 0 at both ends of the loop, so it closes
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);
// a scene's place in its loop, 0 … 1 (a reader with reduced motion sees the chosen still moment)
export const loopU = (RUN, STILL) => (s, key) => frac((s.reduced ? STILL[key] : s.c) / RUN[key]);
// n steps run one at a time between u = a and u = b: k is the step running (−1 before), p how far into it
export const stepAt = (u, n, a = 0.05, b = 0.86) => { const t = (u - a) / (b - a) * n; return t < 0 ? { k: -1, p: 0 } : t >= n ? { k: n - 1, p: 1 } : { k: Math.floor(t), p: frac(t) }; };
// everything the program made fades at the end of the loop
export const shown = u => 1 - ss(0.92, 0.97, u);
// a trace's step at u: the step (its line, frames, objects, console) and how far into it
export function traceAt(T, u, a, b) {
  const { k, p } = stepAt(u, T.steps.length, a, b);
  return { k, p, step: k >= 0 ? T.steps[k] : null, prev: k > 0 ? T.steps[k - 1] : null };
}
// a run long enough for every step of a trace to be read: about 1.1 s a step, and the pause at the ends
export const runFor = (T, per = 1.1) => Math.round(T.steps.length * per / 0.81 + 1);

// ---------- reading a step ----------
// a reference's text where it is held: the value itself (inline), or the object it refers to, briefly
export const show = (r, heap) => r.v !== undefined ? r.v : brief(heap[r.r], heap);
export function brief(o, heap, depth = 0) {
  if (!o) return '…';
  if (o.k === 'prim') return o.v;
  const inner = r => depth > 1 ? '…' : show(r, heap);
  if (o.k === 'list') return `[${o.items.map(inner).join(', ')}]`;
  if (o.k === 'tuple') return `(${o.items.map(inner).join(', ')}${o.items.length === 1 ? ',' : ''})`;
  if (o.k === 'set') return o.items.length ? `{${o.items.map(inner).join(', ')}}` : 'set()';
  if (o.k === 'dict') return `{${o.items.map(([a, b]) => `${inner(a)}: ${inner(b)}`).join(', ')}}`;
  if (o.k === 'instance') return o.klass ? `class ${o.cls}` : `${o.cls} object`;
  if (o.k === 'function') return `function ${o.name}`;
  if (o.k === 'class') return `class ${o.name}`;
  return o.v || o.t;
}
// a name's value in the innermost frame that has it, at a step (as text), or undefined
export function valueOf(step, name, fn) {
  if (!step) return undefined;
  for (const f of [...step.frames].reverse()) {
    if (fn && f.fn !== fn) continue;
    const v = f.vars.find(([n]) => n === name);
    if (v) return show(v[1], step.heap);
  }
  return undefined;
}
// the console's lines at a step (what has been printed so far)
export const consoleOf = step => (step ? step.out : '').replace(/\n$/, '').split('\n');
// what the program prints in all, as one string without its last newline
export const printed = T => T.out.replace(/\n$/, '');
// a program's line by number, and a short line for the readouts: 'line 3: x = x + 1'
export const lineOf = (T, i) => T.code[i];
export const running = (T, at) => at.k < 0 ? "실행 직전" : `${at.step.ret ? "돌아온 곳:" : 'ran'} ${at.step.line + 1}번째 줄: ${T.code[at.step.line].trim()}`;
// the error a program ends with, as Python reports its last line
export const errText = T => T.err ? `${T.err.type}: ${T.err.msg}` : '';

// ---------- the pages' code blocks ----------
export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export const code = s => `<code>${esc(s)}</code>`;
// a listing on the page, with a note (a comment) beside any line
export const pre = (lines, notes = []) => `<pre class="code">${lines.map((l, i) => esc(l) + (notes[i] ? `   <span class="c"># ${esc(String(notes[i]))}</span>` : '')).join('\n')}</pre>`;
// what a program printed, as the console shows it (and the error it ended with, in red)
export const outPre = (T, extra = '') => `<pre class="code"><span class="c">${esc(T.out.replace(/\n$/, ''))}</span>${T.err ? `${T.out ? '\n' : ''}<span class="r">${esc(errText(T))}</span>` : ''}${extra}</pre>`;
export const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// the printed lines of a program, one by one
export const outLines = T => T.out.replace(/\n$/, '').split('\n');

// ---------- breakdowns: the plates of a traced scene's frames, objects, references and console ----------
// facts are read live from the step the figure is on (U: the chapter's (s, key) → u)
export function memPlates(key, T, U) {
  const at = s => traceAt(T, U(s, key)).step;
  const tag = (st, f) => st.frames.length > 1 ? `${f.fn === 'global' ? 'global' : `${f.fn}()`}: ` : '';
  return {
    [`${key}F`]: { text: "프레임: 프로그램의 이 부분에서 바인딩된 이름들. 각 상자에는 그 안에 적힌 작은 값이나 객체를 가리키는 참조(화살표)가 들어 있다. 전역 프레임에는 함수 밖에서 바인딩된 이름이 있고, 함수를 호출할 때마다 자기만의 프레임이 생기며 호출이 반환되면 사라진다.",
      facts: s => { const st = at(s); return st ? st.frames.flatMap(f => f.vars.map(([n, r]) => [esc(tag(st, f) + n), esc(show(r, st.heap))])).slice(0, 8) : [['names', "아직 바인딩된 것 없음"]]; } },
    [`${key}H`]: { text: "객체. 파이썬의 모든 값은 타입을 가진 객체이며, 이름과 컨테이너가 객체를 가리킨다. 더 이상 아무것도 가리키지 않는 객체는 사라진다(파이썬이 그 메모리를 회수한다).",
      facts: s => { const st = at(s), obs = st ? Object.values(st.heap).filter(Boolean) : []; return obs.length ? obs.slice(0, 8).map(o => [o.k === 'prim' ? o.t : o.k === 'instance' ? (o.klass ? 'class' : o.cls) : o.k, esc(brief(o, st.heap))]) : [['objects', "아직 그려진 것 없음"]]; } },
    [`${key}R`]: { text: "참조: 이름(또는 컨테이너의 칸)에서 그것이 가리키는 객체로 향하는 화살표. 대입은 이름이 객체를 가리키게 할 뿐, 객체를 복사하지 않는다.",
      facts: s => { const st = at(s), rs = st ? st.frames.flatMap(f => f.vars.filter(([, r]) => r.r !== undefined).map(([n, r]) => [esc(tag(st, f) + n), esc(`→ ${brief(st.heap[r.r], st.heap)}`)])) : []; return rs.length ? rs.slice(0, 8) : [['references', "아직 없음"]]; } },
    [`${key}C`]: { text: "콘솔: 지금까지 print가 쓴 내용(그리고 input()에서는 사용자가 입력한 내용).",
      facts: s => { const ls = consoleOf(at(s)).filter(Boolean).slice(-4); return ls.length ? ls.map((l, i) => [`line ${i + 1}`, esc(l)]) : [['printed', "아직 없음"]]; } },
  };
}

// ---------- readouts ----------
// a traced scene's two lines: the line that ran, and the last thing printed (or the error the program ended with)
export function memReadout(T, u) {
  const at = traceAt(T, u), lines = consoleOf(at.step).filter(Boolean);
  const end = at.k === T.steps.length - 1 && T.err ? errText(T) : lines.length ? `printed: ${lines.at(-1)}` : "아직 출력된 것 없음";
  return `${running(T, at)}\n${end}`;
}
