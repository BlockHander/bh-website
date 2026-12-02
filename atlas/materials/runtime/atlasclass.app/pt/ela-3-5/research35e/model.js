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
  ['ask', "escreva uma pergunta que você quer responder"],
  ['find', "procure fontes: livros, sites, especialistas"],
  ["faça anotações", "escreva os fatos que respondem à pergunta"],
  ['share', "responda à pergunta num relatório ou numa apresentação"],
];
export const lap1 = c => U(c) * CYCLE.length;   // position around the ring, in stations

// ---------- 8.2 notes and sources ----------
export const SOURCES = [
  ["um livro da biblioteca", "Hummingbirds (um livro)"],
  ["um site de museu", "a página de um museu de aves"],
  ["um especialista", "uma entrevista com um guarda-parque"],
];
export const NOTES = [["wings move in a figure eight", "how they fly"], ["can fly backward", "how they fly"], ["drink nectar", "what they eat"], ["eat small insects", "what they eat"]];
export const CATS = ["how they fly", "what they eat"];
export const note2 = (c, i) => smooth(0.06 + 0.2 * i, 0.22 + 0.2 * i, U(c)) * (1 - smooth(0.9, 0.98, U(c)));

// ---------- 8.3 paraphrase and quote ----------
export const SOURCE3 = ["Hummingbirds", 'are', 'the', 'only', 'birds', 'that', 'can', 'fly', 'backward.'];
export const PARA3 = ["Não", 'other', 'bird', 'can', 'fly', 'in', 'reverse.'];
export const KEPT = ['can', 'fly'];
export const QUOTE3 = "According to the museum website, “Hummingbirds are the only birds that can fly backward.”";
export const para3 = c => hold(U(c), 0.15, 0.45, 0.82, 0.95);

// ---------- 8.4 discussion ----------
export const RULES4 = ["venha preparado, tendo lido o material", "revezem-se; uma pessoa fala de cada vez", "escute e olhe para quem fala", "continue as ideias dos outros: “I agree, and also…”", "faça perguntas: “What did you mean by…?”"];
export const STEMS = ["I agree with ___ because…", "I see it differently because…", "Can you say more about…?", "Building on what ___ said…"];
export const N4 = 5;
export const talk4 = c => Math.min(N4 - 1, Math.floor(U(c) * N4));

// ---------- 8.5 presenting ----------
export const PANELS = ['question', "how they fly", "what they eat", 'answer'];
export const TIPS = [["fale com clareza", "alto o bastante para a última fileira ouvir"], ["mantenha um ritmo constante", "sem pressa demais"], ["olhe para o seu público", "e não só para as suas anotações"], ["use um apoio visual", "um cartaz, um diagrama, um vídeo curto"], ["siga a ordem", "uma ideia de cada vez"]];
export const panel5 = c => Math.min(PANELS.length - 1, Math.floor(U(c) * PANELS.length));

// ---------- 8.6 listening for reasons and evidence ----------
// a talk by a student (written for Atlas): two reasons, each with its evidence
export const TALK = [['reason', "Hummingbirds need gardens"], ['evidence', "one bird drinks from hundreds of flowers a day"], ['reason', "Gardens help bees too"], ['evidence', "bees drink nectar from the same flowers"]];
export const fly6 = (c, i) => smooth(0.06 + 0.2 * i, 0.22 + 0.2 * i, U(c)) * (1 - smooth(0.9, 0.98, U(c)));
