// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const dH = k => M.HYDRO.find(h => h.key === k).dH;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Alcenos e alcinos", sub: "adição à ligação π",
    body: `
      <p class="lede">Uma dupla ligação C=C é uma ligação σ mais uma ligação π, e os elétrons π ficam acima e abaixo do plano, expostos. Os eletrófilos, que querem elétrons, os atacam. A ligação π se rompe e duas novas ligações σ se formam: uma <b>adição</b>.</p>
      <p>A figura mostra o HBr se adicionando ao propeno. O H vai para um carbono, o Br para o outro, e quem vai para onde não é questão de sorte.</p>
      <p>Este capítulo trata da estabilidade dos alcenos, da adição de HX e de água (e por que o H vai para onde vai), da adição de halogênios, das adições por uma só face, da clivagem da dupla ligação e das triplas ligações dos alcinos.</p>`,
    cam: { target: [ST.hbr, -0.6, 0], az: 0, el: 24, dist: 34 }, lit: 'arrows', look: {}, scene: 'hbr',
    fig: "O HBr se adiciona ao propeno",
  },
  {
    kicker: '6.1', title: "Estabilidade dos alcenos", sub: "calores de hidrogenação",
    body: `
      <p class="lede">Adicionar H<sub>2</sub> a uma C=C libera calor. Todo alceno que se hidrogena ao mesmo alcano termina na mesma energia, então o calor liberado compara a estabilidade dos alcenos: <b>menos calor, mais estável</b>.</p>
      <p>As barras, em kJ/mol: etileno ${dH('ethene')}, propeno ${dH('propene')}, cis-but-2-eno ${dH('cisbutene')}, trans-but-2-eno ${dH('transbutene')}, um alceno trissubstituído ${dH('trisub')}, um tetrassubstituído ${dH('tetrasub')}.</p>
      <p><b>Quanto mais grupos alquila na C=C, mais estável.</b> Os grupos alquila doam densidade eletrônica aos carbonos sp² (hiperconjugação), e uma ligação sp²–sp³ é mais forte que uma sp³–sp³.</p>
      <p><b>O trans vence o cis</b> por cerca de ${M.cisTrans()} kJ/mol no but-2-eno: no isômero cis, as duas metilas se apertam do mesmo lado.</p>
      <p>Contando os grupos alquila na dupla ligação, a ordem é</p>
      <div class="eq">${tex(String.raw`\text{tetra} > \text{tri} > \text{di} > \text{mono} > \text{unsubstituted}`)}</div>`,
    cam: { target: [ST.heat, -0.4, 0], az: 0, el: 6, dist: 34 }, lit: 'this', look: {}, scene: 'heat',
    fig: "Calores de hidrogenação",
  },
  {
    kicker: '6.2', title: "Adição de HX", sub: "A regra de Markovnikov",
    body: `
      <p class="lede">HBr, HCl e HI se adicionam em duas etapas. Os elétrons π pegam o H<sup>+</sup>, deixando um carbocátion; depois o haleto se liga a ele.</p>
      <p><b>Regra de Markovnikov.</b> O H vai para o carbono do alceno que já tem mais H, então o halogênio fica no carbono mais substituído. O propeno dá 2-bromopropano, não 1-bromopropano.</p>
      <p><b>Por quê.</b> Adicionar o H à ponta CH<sub>2</sub> deixa um carbocátion <b>secundário</b>; adicioná-lo ao carbono do meio deixaria um <b>primário</b>. O cátion secundário é mais estável e, pelo postulado de Hammond, a etapa que o forma tem a barreira mais baixa (perfil de energia: tinta, contra azul).</p>
      <p>O enunciado moderno: o eletrófilo se adiciona de modo a formar o carbocátion mais estável.</p>
      <p>Aqui acontecem <b>rearranjos</b>, como na SN1: se um deslocamento de hidreto ou de metila transforma o primeiro cátion em um mais estável, parte do produto vem do cátion deslocado.</p>
      <p><b>A exceção.</b> O HBr com peróxidos se adiciona ao contrário (anti-Markovnikov) por uma cadeia radicalar, porque ali o átomo de Br se adiciona primeiro.</p>`,
    cam: { target: [ST.hbr, -0.8, 0], az: 0, el: 24, dist: 34 }, lit: 'paths', look: {}, scene: 'hbr',
    fig: "Adição de HBr segundo Markovnikov",
  },
  {
    kicker: '6.3', title: "Adição de água", sub: "três rotas para um álcool",
    body: `
      <p class="lede">Um alceno mais água dá um álcool, por três rotas padrão que diferem em onde o OH fica e em se o esqueleto de carbono pode se rearranjar.</p>
      <ul>
        <li><b>Hidratação catalisada por ácido</b> (H<sub>2</sub>O, H<sub>2</sub>SO<sub>4</sub>): passa por um carbocátion, então segue Markovnikov, e rearranjos podem ocorrer.</li>
        <li><b>Oximercuração–desmercuração</b> (Hg(OAc)<sub>2</sub>, H<sub>2</sub>O, depois NaBH<sub>4</sub>): um íon mercurínio em ponte no lugar de um carbocátion livre. Markovnikov, sem rearranjo.</li>
        <li><b>Hidroboração–oxidação</b> (BH<sub>3</sub>, depois H<sub>2</sub>O<sub>2</sub>, NaOH): B e H se adicionam juntos, pela mesma face (<b>sin</b>), com o B no carbono menos impedido. A oxidação coloca o OH onde estava o B, com a mesma geometria: <b>anti-Markovnikov</b>.</li>
      </ul>
      <p>A partir do propeno, as duas primeiras dão propan-2-ol e a hidroboração dá propan-1-ol.</p>`,
    cam: { target: [ST.hyd, 0, 0], az: 0, el: 6, dist: 37 }, lit: 'routes', look: {}, scene: 'hyd',
    fig: "Markovnikov ou não",
  },
  {
    kicker: '6.4', title: "Adição de halogênios", sub: "um íon bromônio e a adição anti",
    body: `
      <p class="lede">Br<sub>2</sub> e Cl<sub>2</sub> se adicionam a uma C=C e dão 1,2-di-haletos. Quando o Br<sub>2</sub> se aproxima, os elétrons π empurram para dentro dele: um Br se liga e o outro sai como Br<sup>−</sup>.</p>
      <p>O bromo que se liga faz ponte entre os dois carbonos: um <b>íon bromônio</b> de três membros, não um carbocátion aberto. Ele cobre uma face da antiga dupla ligação.</p>
      <p>O brometo então ataca um carbono pela <b>outra face</b>, como na SN2, abrindo o anel. Os dois Br ficam em faces opostas: <b>adição anti</b>. O ciclo-hexeno dá apenas trans-1,2-dibromociclo-hexano.</p>
      <p><b>Em água</b>, o solvente, presente em enorme excesso, abre o íon bromônio no lugar do brometo: uma <b>haloidrina</b>, com Br e OH anti, e o OH no carbono mais substituído (esse carbono leva mais da carga positiva).</p>`,
    cam: { target: [ST.br2, 1.0, 0], az: 24, el: 14, dist: 31 }, lit: 'ethylene', look: {}, scene: 'br2',
    fig: "Adição anti de Br₂",
  },
  {
    kicker: '6.5', title: "Adições sin e clivagem", sub: "hidrogenação, epóxidos, dióis, ozonólise",
    body: `
      <p class="lede">Alguns reagentes entregam os dois novos grupos pela mesma face: <b>adição sin</b>.</p>
      <ul>
        <li><b>Hidrogenação</b> (H<sub>2</sub> com Pd, Pt ou Ni). O metal divide o H<sub>2</sub> em átomos de H em sua superfície; o alceno se deita sobre ela e recebe os dois por baixo.</li>
        <li><b>Epoxidação</b> (um peroxiácido como o mCPBA): um O é adicionado à C=C, formando um anel de três membros. Abrir um epóxido com água e ácido dá um diol anti.</li>
        <li><b>Di-hidroxilação</b> (OsO<sub>4</sub>, depois NaHSO<sub>3</sub>): dois OH, sin, por um osmato cíclico.</li>
      </ul>
      <p>A <b>ozonólise</b> corta a dupla ligação por completo. O O<sub>3</sub>, depois um redutor suave (Zn ou (CH<sub>3</sub>)<sub>2</sub>S), transforma cada carbono do alceno em uma C=O: o 2-metilbut-2-eno dá acetona e acetaldeído. Ler de volta os pedaços carbonílicos mostra onde estava a dupla ligação.</p>`,
    cam: { target: [ST.h2, 0.6, 0], az: 20, el: 16, dist: 28 }, lit: 'metal', look: {}, scene: 'h2',
    fig: "Hidrogenação sobre uma superfície metálica",
  },
  {
    kicker: '6.6', title: "Alcinos", sub: "duas ligações π e um H ácido",
    body: `
      <p class="lede">Uma tripla ligação C≡C é uma ligação σ e duas π, com os dois carbonos sp e lineares. Os alcinos adicionam quase tudo o que os alcenos adicionam, muitas vezes duas vezes.</p>
      <p><b>Redução, parando no meio.</b> H<sub>2</sub> com o <b>catalisador de Lindlar</b> (Pd envenenado com chumbo e quinolina) adiciona um H<sub>2</sub>, sin: o alceno <b>cis</b>. O <b>sódio em amônia líquida</b> adiciona um elétron, um próton, um elétron, um próton; o intermediário se acomoda com seus grupos afastados: o alceno <b>trans</b>. Pd comum e H<sub>2</sub> vão até o alcano.</p>
      <p>A <b>hidratação</b> (H<sub>2</sub>O, H<sub>2</sub>SO<sub>4</sub>, HgSO<sub>4</sub>) dá um enol, que vira uma cetona; um alcino terminal dá uma metilcetona.</p>
      <p><b>Alcinos terminais são ácidos.</b> Uma ≡C–H tem pKa de cerca de ${M.ALKYNE.pKa.ethyne}, contra ${M.ALKYNE.pKa.ethene} para uma C–H de alceno: o orbital sp que guarda o par tem metade de caráter s, perto do núcleo. O NaNH<sub>2</sub> (o pKa da amônia é ${M.ALKYNE.pKa.ammonia}) a remove, e o ânion acetileto é um nucleófilo que forma novas ligações C–C com haletos de alquila primários por SN2.</p>`,
    cam: { target: [ST.alkyne, 0, 0], az: 0, el: 6, dist: 37 }, lit: 'reduce', look: {}, scene: 'alkyne',
    fig: "De alcino a alceno cis ou trans",
  },
];

const hbrU = s => M.hbrAt(M.tOf(s, 'hbr')).u;
export const PLATES = {
  bars: { text: "Calor liberado quando o H₂ se adiciona a cada alceno. Todos terminam como alcanos, então menos calor significa que o alceno partiu de um nível mais baixo: mais estável.", facts: () => M.HYDRO.filter((_, k) => k % 2 === 0).map(h => [h.name, `${h.dH} kJ/mol`]) },
  this: { text: "O alceno mostrado acima e seu calor de hidrogenação.", facts: s => { const k = M.heatAt(M.tOf(s, 'heat')).i; return [['alkene', M.HYDRO[k].name], ['ΔH', `${M.HYDRO[k].dH} kJ/mol`]]; } },
  ...Object.fromEntries(M.HYDRO.map(h => [h.key, { text: `${h.name[0].toUpperCase() + h.name.slice(1)}, com este número de grupos alquila na ligação dupla (carbonos em vermelho): ${h.subs}.`, facts: () => [["calor de hidrogenação", `${h.dH} kJ/mol`]] }])),
  hbr: { text: "Propeno e HBr. O H (vermelho) se adiciona à ponta CH₂; o Br (azul) fica no carbono do meio.", facts: s => [['now', M.HBR.states[Math.round(hbrU(s))]], ['product', '2-bromopropane']] },
  cation: { text: "O carbocátion secundário e seu orbital p vazio. Dois grupos alquila o estabilizam.", facts: () => [['type', "secundário (2°)"]] },
  arrows: { text: "Primeira seta: o par π pega o próton do HBr. Segunda: o par do brometo se liga ao cátion.", facts: () => [['steps', '2']] },
  paths: { text: "Energia dos dois caminhos possíveis: pelo cátion secundário (tinta) ou pelo primário (azul). O caminho mais baixo vence.", facts: () => [["caminho mais rápido", "via cátion 2°"]] },
  alkene: { text: "Propeno: a dupla ligação (azul) onde a água se adiciona.", facts: () => [] },
  markov: { text: "Propan-2-ol: OH no carbono mais substituído. Da hidratação catalisada por ácido ou da oximercuração.", facts: () => [['rule', "Markovnikov"]] },
  boron: { text: "Propan-1-ol: OH no carbono da ponta. Da hidroboração–oxidação.", facts: () => [['rule', 'non-Markovnikov'], ['stereo', 'syn']] },
  routes: { text: "Qual rota faz qual álcool. A seta mostra a rota indicada acima.", facts: s => { const k = M.hydAt(M.tOf(s, 'hyd')).i, h = M.HYDRATION[k]; return [['route', h.name], ['reagents', h.reagent], ['rearranges', h.rearranges ? 'can' : 'no']]; } },
  ethylene: { text: "Etileno e Br₂. O primeiro Br (vermelho) faz ponte entre os dois carbonos; o segundo sai como brometo (azul) e volta por baixo.", facts: s => [['now', M.BR2.states[Math.round(M.br2At(M.tOf(s, 'br2')).u)]]] },
  attack: { text: "O brometo ataca um carbono pela face oposta ao Br em ponte, abrindo o anel.", facts: () => [['addition', 'anti']] },
  metal: { text: "A superfície do catalisador, com átomos de H separados do H₂.", facts: () => [['metals', "Pd, Pt, Ni"]] },
  ethane: { text: "O etileno pousa plano, recebe dois H (vermelho) do lado do metal e sai como etano.", facts: s => [['now', M.H2.states[Math.round(M.h2At(M.tOf(s, 'h2')).u)]], ['addition', 'syn']] },
  yne: { text: "But-2-ino. Os dois carbonos sp (vermelho) e seus vizinhos ficam em uma linha.", facts: () => [['bonds', "1 σ + 2 π"]] },
  lindlar: { text: "cis-But-2-eno, de H₂ com o catalisador de Lindlar: os dois H adicionados pela mesma face.", facts: () => [['E/Z', 'Z']] },
  dissolving: { text: "trans-But-2-eno, do sódio em amônia líquida.", facts: () => [['E/Z', 'E']] },
  reduce: { text: "Duas reduções do mesmo alcino, ao alceno cis e ao trans.", facts: () => [] },
};
