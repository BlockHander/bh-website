// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, LIVE } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const G = M.GLY;
// worked examples: histidine and aspartate side chains at the pH of blood
const His = M.AMINO.find(a => a[0] === 'His'), Asp = M.AMINO.find(a => a[0] === 'Asp');
const hisRatio = 10 ** (M.PH_CELL - His[3]), hisProt = 100 / (1 + hisRatio);
const aspRatio = 10 ** (M.PH_CELL - Asp[3]);
const mass300 = 300 * M.RESIDUE / 1000;
const levY = 10 ** (M.levYears - Math.floor(M.levYears));
const byClass = k => M.AMINO.filter(a => a[2] === k);
const sci = (m, e) => `${m.toFixed(1)} × 10<sup>${e}</sup>`;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Aminoácidos e proteínas", sub: "vinte blocos de construção, uma forma dobrada",
    body: `
      <p class="lede">Toda proteína de todo organismo é uma cadeia construída com os mesmos ${M.STANDARD} aminoácidos. A ordem desses aminoácidos decide como a cadeia se dobra, e o dobramento decide o que a proteína faz.</p>
      <p>A figura mostra a alanina, o segundo aminoácido mais simples, ao lado de sua imagem especular. Ambas têm um <b>carbono α</b> central com quatro grupos diferentes: um grupo amino (nitrogênio azul), um grupo carboxila (oxigênios vermelhos), um hidrogênio e uma cadeia lateral, o <b>grupo R</b> (carbono vermelho). O grupo R é a única parte que muda de um aminoácido para outro.</p>
      <p>Este capítulo vai do aminoácido isolado à proteína enovelada: como os aminoácidos ganham e perdem prótons, como são as vinte cadeias laterais, como a ligação peptídica os une em um esqueleto rígido e como esse esqueleto se enrola em hélices e folhas e se dobra em uma forma funcional.</p>
      <p>Pressupõe-se química geral: ácidos e bases, ligações covalentes e não covalentes e energia livre.</p>`,
    cam: { target: [ST.aa, 0, 0], az: 0, el: 8, dist: 36 }, lit: null, look: {}, scene: 'aa',
    fig: "A alanina e sua imagem especular",
  },
  {
    kicker: '1.1', title: "O aminoácido", sub: "um carbono α com quatro grupos diferentes",
    body: `
      <p class="lede">Um α-aminoácido tem um grupo amino e um grupo carboxila no mesmo carbono, o carbono α, junto com um hidrogênio e um grupo R.</p>
      <p>Com quatro grupos diferentes ao redor, o carbono α é um <b>centro quiral</b>: a molécula e sua imagem especular não podem ser sobrepostas, assim como uma mão esquerda não se sobrepõe a uma direita. As duas formas são <b>enantiômeros</b>, chamados <b>L</b> e <b>D</b>. Somente a glicina, cujo grupo R é um segundo hidrogênio, não tem centro quiral.</p>
      <p>Os aminoácidos das proteínas são todos <b>L</b>. Os ribossomos e as enzimas que carregam aminoácidos no tRNA reconhecem apenas as formas L. Os D-aminoácidos existem na natureza, nas paredes celulares bacterianas e em alguns antibióticos peptídicos, mas são colocados ali por outras enzimas.</p>
      <p>Na água, perto de pH 7, nenhuma das extremidades é neutra. O grupo carboxila cedeu seu próton (–COO<sup>−</sup>) e o grupo amino recebeu um (–NH<sub>3</sub><sup>+</sup>). Uma molécula com as duas cargas e sem carga líquida é um <b>zwitteríon</b>, como desenhado na figura.</p>
      <p>Unidos em uma proteína, os aminoácidos são chamados de <b>resíduos</b>: o que sobra depois que uma água é retirada para ligar cada um ao seguinte. Um resíduo pesa em média ${M.RESIDUE} dáltons, de modo que uma proteína de 300 resíduos tem massa de cerca de 300 × ${M.RESIDUE} = ${mass300} kDa.</p>`,
    cam: { target: [ST.aa, 0, 0], az: 0, el: 10, dist: 32 }, lit: 'lAla', look: {}, scene: 'aa',
    fig: "L e D: imagens especulares",
  },
  {
    kicker: '1.2', title: "Aminoácidos como ácidos e bases", sub: "pKa, titulação e ponto isoelétrico",
    body: `
      <p class="lede">Um aminoácido tem pelo menos dois grupos que podem ceder um próton. Quais deles o cederam depende do pH, e isso define a carga da molécula.</p>
      <p>A <b>equação de Henderson–Hasselbalch</b> relaciona o pH à razão entre as duas formas de um grupo:</p>
      <div class="eq">${tex(String.raw`\mathrm{pH} = \mathrm{p}K_a + \log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]}`)}</div>
      <p>Quando pH = p<i>K</i><sub>a</sub>, as duas formas se igualam. Cada unidade de pH acima do p<i>K</i><sub>a</sub> multiplica a razão por dez.</p>
      <p>A figura titula a glicina, inicialmente toda protonada, com uma base. Há dois patamares, um para cada grupo. Perto do primeiro, p<i>K</i><sub>a1</sub> = ${G.pKa1}, a carboxila cede seu próton; perto do segundo, p<i>K</i><sub>a2</sub> = ${G.pKa2}, o grupo amino cede o dele. Cada patamar é uma região de <b>tamponamento</b>: a base adicionada altera pouco o pH, porque é consumida retirando prótons.</p>
      <p>Entre os dois, no <b>ponto isoelétrico</b>, quase toda molécula é o zwitteríon, sem carga líquida. Para um aminoácido sem cadeia lateral ionizável, o pI é a média dos dois p<i>K</i><sub>a</sub>:</p>
      <div class="eq">${tex(String.raw`\mathrm{pI} = \tfrac{1}{2}(${G.pKa1} + ${G.pKa2}) = ${M.pI.toFixed(2)}`)}</div>
      <p><b>Exemplo resolvido.</b> A cadeia lateral da histidina tem p<i>K</i><sub>a</sub> ${His[3].toFixed(2)}. Em pH ${M.PH_CELL}, [A<sup>−</sup>]/[HA] = 10<sup>${f1(M.PH_CELL - His[3])}</sup> = ${f1(hisRatio)}, de modo que ${f1(hisProt)}% das cadeias laterais de histidina carregam o próton. Como seu p<i>K</i><sub>a</sub> é próximo de 7, a histidina pode ceder ou receber um próton no pH de uma célula, e por isso aparece em tantos sítios ativos de enzimas. A cadeia lateral do aspartato (p<i>K</i><sub>a</sub> ${Asp[3]}) está desprotonada cerca de ${Math.round(aspRatio).toLocaleString('en-US')} para 1.</p>`,
    cam: { target: [ST.titr, -0.6, 0], az: 0, el: 4, dist: 44 }, lit: 'curve', look: {}, scene: 'titr',
    fig: "Glicina titulada com base",
  },
  {
    kicker: '1.3', title: "Vinte cadeias laterais", sub: "agrupadas pela forma como encontram a água",
    body: `
      <p class="lede">Os grupos R é que tornam diferentes os vinte aminoácidos. Eles são agrupados por polaridade: a intensidade com que interagem com a água.</p>
      <table class="data">
        <tr><th>classe</th><th>aminoácidos</th></tr>
        ${M.CLASSES.map(C => `<tr><td>${C.name}</td><td>${byClass(C.k).map(a => `${a[0]} (${a[1]})`).join(', ')}</td></tr>`).join('')}
      </table>
      <ul>
        <li>As cadeias laterais <b>apolares, alifáticas</b> são hidrocarbonetos. Elas se agrupam no interior de uma proteína enovelada, longe da água. A glicina é a menor e mais flexível; a cadeia lateral da prolina volta-se para o próprio grupo amino, formando uma dobra rígida.</li>
        <li>As cadeias laterais <b>aromáticas</b> têm anéis. A tirosina e o triptofano absorvem luz ultravioleta em 280 nm, que é como a concentração de proteína costuma ser medida.</li>
        <li>As cadeias laterais <b>polares, sem carga</b> fazem ligações de hidrogênio com a água. Duas cisteínas podem ser oxidadas e formar uma <b>ligação dissulfeto</b> covalente, que prende partes de uma proteína.</li>
        <li>As cadeias laterais <b>carregadas</b> estão totalmente ionizadas em pH 7 (exceto a histidina, em parte): lisina e arginina positivas, aspartato e glutamato negativos. Ficam na superfície e formam ligações iônicas (<b>pontes salinas</b>).</li>
      </ul>
      <p>p<i>K</i><sub>a</sub> das cadeias laterais: ${M.AMINO.filter(a => a[3]).map(a => `${a[0]} ${a[3].toFixed(2)}`).join(', ')}.</p>`,
    cam: { target: [ST.side, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'cls0', look: {}, scene: 'side',
    fig: "Os vinte, por classe",
  },
  {
    kicker: '1.4', title: "A ligação peptídica", sub: "rígida e plana, com duas voltas por resíduo",
    body: `
      <p class="lede">Uma ligação peptídica une o carbono da carboxila de um aminoácido ao nitrogênio do grupo amino do seguinte, liberando uma água. A ressonância a torna rígida.</p>
      <p>O par isolado do nitrogênio é compartilhado com a carbonila, de modo que a ligação C–N é parcialmente dupla. Ela mede ${M.BOND.CN} Å: entre uma ligação simples C–N (${M.BOND.single} Å) e uma dupla C=N (${M.BOND.double} Å). Ela não gira. Os seis átomos ao redor dela, os dois carbonos α, o C, o O, o N e seu H, ficam em um único plano, o <b>grupo peptídico</b>, quase sempre no arranjo <i>trans</i>, com os dois carbonos α em lados opostos.</p>
      <p>Assim, o esqueleto é uma cadeia de placas planas articuladas nos carbonos α. Cada resíduo tem apenas duas ligações que podem girar: <b>φ</b> (fi), em torno da ligação N–Cα, e <b>ψ</b> (psi), em torno da ligação Cα–C. A forma do esqueleto de uma proteína é a lista de seus pares (φ, ψ).</p>
      <p>A maioria dos pares empurraria átomos uns contra os outros. Os permitidos são representados em um <b>gráfico de Ramachandran</b> e se agrupam em duas regiões: a α-hélice destra, perto de (${M.ANGLES.helix[0]}°, ${M.ANGLES.helix[1]}°), e a folha β, perto de (${M.ANGLES.sheet[0]}°, ${M.ANGLES.sheet[1]}°). A figura oscila entre elas.</p>`,
    cam: { target: [ST.pep, 0, 0], az: 18, el: 14, dist: 30 }, lit: 'plane1', look: {}, scene: 'pep',
    fig: "Planos peptídicos girando em φ e ψ",
  },
  {
    kicker: '1.5', title: "Hélices e folhas", sub: "estrutura secundária, mantida por ligações de hidrogênio do esqueleto",
    body: `
      <p class="lede">A estrutura secundária é uma forma regular e repetitiva do esqueleto, mantida por ligações de hidrogênio entre os grupos C=O e N–H do próprio esqueleto.</p>
      <p><b>A α-hélice.</b> O esqueleto se enrola em uma espiral destra com ${M.HELIX.perTurn} resíduos por volta. Cada resíduo sobe ${M.HELIX.rise} Å ao longo do eixo, de modo que uma volta mede ${M.HELIX.perTurn} × ${M.HELIX.rise} = ${M.pitch.toFixed(1)} Å. O C=O do resíduo <i>n</i> faz ligação de hidrogênio com o N–H do resíduo <i>n</i> + ${M.HB_GAP}, de modo que todo C=O e N–H do esqueleto dentro da hélice está ligado, com as ligações quase paralelas ao eixo. As cadeias laterais apontam para fora.</p>
      <p><b>A folha β.</b> O esqueleto está quase totalmente estendido, cerca de ${M.SHEET.rise} Å por resíduo, em ziguezague. Duas ou mais fitas ficam lado a lado e se ligam por ligações de hidrogênio transversais, <b>paralelas</b> (fitas no mesmo sentido) ou <b>antiparalelas</b> (em sentidos opostos, como desenhado). As cadeias laterais apontam alternadamente para cima e para baixo da folha.</p>
      <p>Alguns resíduos favorecem uma ou outra. A prolina quebra hélices (seu nitrogênio não tem H para doar e seu anel bloqueia a volta); a glicina, muito flexível, é comum nas <b>voltas β</b> fechadas que ligam as fitas.</p>
      <p><b>Exemplo resolvido.</b> Uma hélice de 36 resíduos dá 36 / ${M.HELIX.perTurn} = ${36 / M.HELIX.perTurn} voltas e mede 36 × ${M.HELIX.rise} = ${36 * M.HELIX.rise} Å de comprimento; os mesmos 36 resíduos como uma fita β se estendem por cerca de 36 × ${M.SHEET.rise} = ${36 * M.SHEET.rise} Å.</p>`,
    cam: { target: [ST.helix, 0, 0], az: 0, el: 8, dist: 38 }, lit: 'hbonds', look: {}, scene: 'helix',
    fig: "α-hélice e folha β",
  },
  {
    kicker: '1.6', title: "Enovelamento", sub: "estrutura terciária e quaternária, e por que ela se mantém",
    body: `
      <p class="lede">Uma cadeia se dobra em sua estrutura terciária porque a forma dobrada tem menor energia livre. A margem é pequena, e a informação está na sequência.</p>
      <p>A <b>estrutura terciária</b> é o arranjo 3D da cadeia inteira; a <b>estrutura quaternária</b>, a maneira como várias cadeias se encaixam. Ambas são mantidas principalmente por interações fracas: o <b>efeito hidrofóbico</b> (cadeias laterais apolares enterradas, liberando a água ordenada ao redor delas, um ganho de entropia), ligações de hidrogênio, pontes salinas, contatos de van der Waals e, em algumas proteínas, ligações dissulfeto.</p>
      <p>O enovelamento abre mão da entropia da própria cadeia em troca dessas interações, e os dois efeitos quase se anulam. Uma proteína enovelada típica é mais estável que sua forma desenovelada por apenas ${M.FOLD.dGlo}–${M.FOLD.dGhi} kJ/mol, a energia de algumas ligações de hidrogênio. É por isso que o calor, os extremos de pH, os detergentes ou a ureia <b>desnaturam</b> as proteínas com tanta facilidade.</p>
      <p><b>O experimento de Anfinsen.</b> A ribonuclease, desnaturada com ureia e com os dissulfetos reduzidos, voltou a se dobrar na enzima ativa quando a ureia foi removida lentamente. A sequência sozinha continha a informação do dobramento.</p>
      <p><b>O paradoxo de Levinthal.</b> Uma cadeia de ${M.LEVINTHAL.n} resíduos, cada um podendo assumir ${M.LEVINTHAL.states} formas, tem ${M.LEVINTHAL.states}<sup>${M.LEVINTHAL.n}</sup> = 10<sup>${M.levCount}</sup> conformações. Examinar uma a cada 10<sup>${Math.log10(M.LEVINTHAL.tryS)}</sup> s levaria cerca de ${sci(levY, Math.floor(M.levYears))} anos. As proteínas reais se dobram em milissegundos a segundos, de modo que o enovelamento não é uma busca ao acaso: a cadeia desliza por um <b>funil de enovelamento</b>, cada estado parcialmente dobrado mais baixo e mais compacto que o anterior. Muitas proteínas recebem ajuda de <b>chaperonas</b>, que impedem que cadeias meio dobradas se agrupem.</p>`,
    cam: { target: [ST.fold, 0, 0], az: 0, el: 22, dist: 38 }, lit: 'chain', look: {}, scene: 'fold',
    fig: "Descendo o funil de enovelamento",
  },
];

export const PLATES = {
  lAla: { text: "L-alanina, como é encontrada nas proteínas. O carbono α tem quatro grupos diferentes: amino, carboxila, hidrogênio e um grupo R metila.", facts: () => [["centro quiral", "o carbono α"], ["carga líquida em pH 7", "0 (zwitteríon)"]] },
  dAla: { text: "D-alanina: os mesmos átomos, ligados da mesma maneira, refletidos. Nenhuma rotação a sobrepõe à forma L.", facts: () => [["nas proteínas", 'never'], ["encontrado em", "paredes celulares bacterianas"]] },
  mirror: { text: "Um espelho troca dois dos grupos em torno do carbono α. A glicina, com dois hidrogênios ali, é a sua própria imagem especular.", facts: () => [] },
  curve: { text: "pH em função da base adicionada. Cada trecho plano é um tampão: um grupo trocando seu próton.", facts: s => { const e = M.titrE(s.c); return [["OH⁻ adicionado", `${f2(e)} eq`], ['pH', f2(M.titrPH(e))]]; } },
  pka: { text: "Em cada pKa, metade daquele grupo perdeu o próton. O pI fica no ponto médio entre os dois.", facts: () => [["pKa₁ (–COOH)", `${G.pKa1}`], ["pKa₂ (–NH₃⁺)", `${G.pKa2}`], ['pI', M.pI.toFixed(2)]] },
  forms: { text: "A fração de glicina em cada forma no pH atual: cátion, zwitteríon, ânion.", facts: s => { const F = M.glyForms(M.titrPH(M.titrE(s.c))); return [['cation', `${Math.round(F[0] * 100)}%`], ['zwitterion', `${Math.round(F[1] * 100)}%`], ['anion', `${Math.round(F[2] * 100)}%`]]; } },
  ...Object.fromEntries(M.CLASSES.map((C, k) => [`cls${k}`, { text: `Cadeias laterais ${C.name}.`, facts: () => byClass(C.k).map(a => [`${a[0]} (${a[1]})`, a[3] ? `pKa da cadeia lateral ${a[3].toFixed(2)}` : '']) }])),
  plane1: { text: "Um grupo peptídico: seis átomos em um plano. A ligação peptídica C–N, em vermelho, é parcialmente dupla e por isso não pode girar.", facts: () => [['C–N', `${M.BOND.CN} Å`], ["simples, dupla", `${M.BOND.single}, ${M.BOND.double} Å`]] },
  plane2: { text: "O próximo grupo peptídico. Seu ângulo em relação ao primeiro é definido apenas por φ e ψ no carbono α entre eles.", facts: () => [['φ', `${Math.round(LIVE.phi)}°`], ['ψ', `${Math.round(LIVE.psi)}°`]] },
  rgroup: { text: "A cadeia lateral do resíduo 2, no carbono α entre os dois planos. Cadeias laterais volumosas excluem muitos pares (φ, ψ).", facts: () => [] },
  helix: { text: "Uma α-hélice destra: o esqueleto se enrola e as cadeias laterais apontam para fora. A cada quarto resíduo há uma marca vermelha.", facts: () => [["resíduos por volta", `${M.HELIX.perTurn}`], ["avanço por resíduo", `${M.HELIX.rise} Å`], ['pitch', `${M.pitch.toFixed(1)} Å`]] },
  hbonds: { text: "Ligações de hidrogênio do esqueleto: dentro da hélice, do resíduo n ao resíduo n + 4; na folha, direto de uma fita à outra.", facts: () => [["hélice, do C=O de n ao N–H de", `n + ${M.HB_GAP}`]] },
  sheet: { text: "Duas fitas estendidas em sentidos opostos, unidas por ligações de hidrogênio transversais.", facts: () => [["por resíduo", `cerca de ${M.SHEET.rise} Å`]] },
  funnel: { text: "Um esboço da paisagem de energia. A borda é larga (incontáveis formas desenoveladas); o fundo é estreito (a única forma nativa).", facts: () => [["estabilidade do dobramento", `${M.FOLD.dGlo}–${M.FOLD.dGhi} kJ/mol`]] },
  chain: { text: "A cadeia se dobrando: cada passo para baixo é mais compacto e de menor energia livre, até chegar ao estado nativo.", facts: s => [['progress', `${Math.round(M.foldU(s.c) * 100)}%`]] },
  native: { text: "O estado nativo: a proteína dobrada e funcional. Somente sua sequência define onde ele fica.", facts: () => [] },
};
export const PRACTICE = {};   // the paid questions are in problems/aminoacids.mjs
