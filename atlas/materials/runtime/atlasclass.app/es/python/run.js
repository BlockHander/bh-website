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
export const running = (T, at) => at.k < 0 ? "a punto de ejecutarse" : `${at.step.ret ? "de vuelta en" : 'ran'} línea ${at.step.line + 1}: ${T.code[at.step.line].trim()}`;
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
    [`${key}F`]: { text: "Un marco: los nombres que esta parte del programa ha enlazado. Cada casilla contiene un valor pequeño escrito en ella, o una referencia (una flecha) a un objeto. El marco global contiene los nombres enlazados fuera de cualquier función; cada llamada a una función obtiene su propio marco, que desaparece cuando la llamada regresa.",
      facts: s => { const st = at(s); return st ? st.frames.flatMap(f => f.vars.map(([n, r]) => [esc(tag(st, f) + n), esc(show(r, st.heap))])).slice(0, 8) : [['names', "aún no hay nombres enlazados"]]; } },
    [`${key}H`]: { text: "Objetos. Todo valor en Python es un objeto con un tipo; los nombres y los contenedores se refieren a ellos. Un objeto al que ya nada se refiere desaparece (Python recupera su memoria).",
      facts: s => { const st = at(s), obs = st ? Object.values(st.heap).filter(Boolean) : []; return obs.length ? obs.slice(0, 8).map(o => [o.k === 'prim' ? o.t : o.k === 'instance' ? (o.klass ? 'class' : o.cls) : o.k, esc(brief(o, st.heap))]) : [['objects', "aún no hay nada dibujado"]]; } },
    [`${key}R`]: { text: "Una referencia: la flecha que va de un nombre (o de una casilla de un contenedor) al objeto al que se refiere. La asignación apunta un nombre a un objeto; nunca copia el objeto.",
      facts: s => { const st = at(s), rs = st ? st.frames.flatMap(f => f.vars.filter(([, r]) => r.r !== undefined).map(([n, r]) => [esc(tag(st, f) + n), esc(`→ ${brief(st.heap[r.r], st.heap)}`)])) : []; return rs.length ? rs.slice(0, 8) : [['references', "ninguna aún"]]; } },
    [`${key}C`]: { text: "La consola: lo que print ha escrito hasta ahora (y lo que el usuario escribió, en el caso de input()).",
      facts: s => { const ls = consoleOf(at(s)).filter(Boolean).slice(-4); return ls.length ? ls.map((l, i) => [`line ${i + 1}`, esc(l)]) : [['printed', "aún nada"]]; } },
  };
}

// ---------- readouts ----------
// a traced scene's two lines: the line that ran, and the last thing printed (or the error the program ended with)
export function memReadout(T, u) {
  const at = traceAt(T, u), lines = consoleOf(at.step).filter(Boolean);
  const end = at.k === T.steps.length - 1 && T.err ? errText(T) : lines.length ? `printed: ${lines.at(-1)}` : "aún no se imprime nada";
  return `${running(T, at)}\n${end}`;
}
