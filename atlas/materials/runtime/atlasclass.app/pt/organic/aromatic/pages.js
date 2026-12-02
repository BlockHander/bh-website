// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const D = k => M.DIRECT.find(d => d.key === k);

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Compostos conjugados e aromáticos", sub: "o benzeno e suas reações",
    body: `
      <p class="lede">Quando orbitais p se alinham ao longo de uma cadeia ou ao redor de um anel, seus elétrons π se espalham por todos eles. Esse espalhamento, a <b>conjugação</b>, diminui a energia. No benzeno ele vai mais longe: seis orbitais p em um anel fechado, seis elétrons π compartilhados igualmente.</p>
      <p>A figura mostra os seis orbitais p do benzeno e a nuvem π que eles formam, um anel de densidade eletrônica acima e abaixo do hexágono plano. As seis ligações C–C têm o mesmo comprimento, 140 pm, entre o de uma simples e o de uma dupla.</p>
      <p>Este capítulo trata dos dienos conjugados e da reação de Diels–Alder, de por que o benzeno é tão estável, da regra que diz quais anéis são aromáticos e de como o benzeno reage: por substituição, mantendo o anel, e não por adição.</p>`,
    cam: { target: [ST.benzene, -0.2, 0], az: 0, el: 6, dist: 22 }, lit: 'pi', look: {}, scene: 'benzene',
    fig: "O sistema π do benzeno",
  },
  {
    kicker: '8.1', title: "Dienos conjugados", sub: "e a reação de Diels–Alder",
    body: `
      <p class="lede">No buta-1,3-dieno, as duas ligações C=C são separadas por uma ligação simples, então os quatro orbitais p se sobrepõem. O dieno é mais estável que duas duplas ligações isoladas e reage como uma só unidade.</p>
      <p>A <b>adição de HBr</b> dá um cátion alílico, com seu + dividido por dois carbonos, de modo que o brometo pode se ligar a qualquer um: <b>adição 1,2</b> ou <b>adição 1,4</b>. A baixa temperatura, o produto 1,2 se forma mais rápido (controle cinético); em temperatura mais alta, as adições se revertem e o produto 1,4, mais estável, com a C=C mais substituída, se acumula (controle termodinâmico).</p>
      <p>A <b>reação de Diels–Alder</b> une um dieno e um alceno (o <b>dienófilo</b>) em um ciclo-hexeno, em uma só etapa: três ligações π viram duas novas ligações σ e uma nova ligação π.</p>
      <ul>
        <li>O dieno precisa ser <b>s-cis</b>, com as duas pontas do mesmo lado, como desenhado.</li>
        <li>Ela é mais rápida com um dienófilo pobre em elétrons, que carregue C=O ou C≡N.</li>
        <li>As duas novas ligações se formam em uma face de cada parceiro, então grupos que são cis no dienófilo continuam cis no anel.</li>
      </ul>`,
    cam: { target: [ST.da, 0.4, 0], az: 0, el: 10, dist: 22 }, lit: 'dienes', look: {}, scene: 'da',
    fig: "Uma reação de Diels–Alder",
  },
  {
    kicker: '8.2', title: "A estabilidade do benzeno", sub: "mais que três ligações duplas",
    body: `
      <p class="lede">Hidrogenar o ciclo-hexeno a ciclo-hexano libera ${M.HH.cyclohexene} kJ/mol. Se o benzeno fosse ciclo-hexa-1,3,5-trieno, com três C=C isoladas, liberaria o triplo: ${M.expected()} kJ/mol.</p>
      <p>Ele libera apenas ${M.HH.benzene} kJ/mol. O benzeno parte de ${M.resonance()} kJ/mol abaixo do esperado (a diferença em vermelho): sua <b>energia de ressonância</b>, ou estabilização aromática.</p>
      <div class="eq">${tex(String.raw`3 \times ${M.HH.cyclohexene} - ${M.HH.benzene} = ${M.resonance()}\ \text{kJ/mol}`)}</div>
      <p>As duas estruturas de Kekulé não são duas moléculas alternando entre si: o benzeno real é uma única estrutura, com seus elétrons π espalhados por igual ao redor do anel.</p>
      <p>A estabilidade aparece em sua química. O bromo se adiciona a um alceno na hora, mas deixa o benzeno em paz, a menos que haja um catalisador e, mesmo assim, ele substitui um H em vez de se adicionar, porque a adição romperia o anel aromático.</p>`,
    cam: { target: [ST.stab, 0.2, 0], az: 0, el: 6, dist: 42 }, lit: 'gap', look: {}, scene: 'stab',
    fig: "Calores de hidrogenação",
  },
  {
    kicker: '8.3', title: "Aromaticidade: a regra de Hückel", sub: "4n + 2 elétrons π",
    body: `
      <p class="lede">Um anel é <b>aromático</b> se for cíclico, plano, conjugado por todo o contorno (um orbital p em cada átomo do anel) e tiver</p>
      <div class="eq">${tex(String.raw`4n + 2 \ \pi\ \text{electrons}`)}</div>
      <p>para um número inteiro <i>n</i> = 0, 1, 2…: ou seja, 2, 6, 10, 14… Com 4<i>n</i> elétrons π (4, 8…), um anel plano é <b>antiaromático</b>, menos estável que uma cadeia aberta.</p>
      <p><b>Por quê.</b> O círculo de Frost dá os níveis de energia π: desenhe o anel como um polígono, com um vértice para baixo, dentro de um círculo; cada vértice é um nível. Abaixo da linha do meio, ligante; acima, antiligante. O benzeno, de seis membros, tem um nível baixo e dois pareados: seis elétrons os preenchem exatamente. Os quatro elétrons do ciclobutadieno deixam dois desemparelhados em um par de níveis não ligantes.</p>
      <p><b>Íons e heterociclos também contam.</b> O ânion ciclopentadienila tem 6 elétrons π e é aromático, e é por isso que o ciclopentadieno é excepcionalmente ácido (pKa de cerca de 16). Na piridina, o par isolado do N aponta para fora do anel e não é contado; no pirrol, o par isolado do N faz parte dos seis.</p>`,
    cam: { target: [ST.huckel, 0.3, 0], az: 0, el: 6, dist: 36 }, lit: 'electrons', look: {}, scene: 'huckel',
    fig: "Anéis e seus círculos de Frost",
  },
  {
    kicker: '8.4', title: "Substituição aromática eletrofílica", sub: "adiciona, depois devolve o H",
    body: `
      <p class="lede">Os elétrons π do benzeno atacam um eletrófilo forte, E<sup>+</sup>. O anel perde por um instante sua aromaticidade e depois a recupera ao perder H<sup>+</sup>. Resultado: E substitui H.</p>
      <ol>
        <li><b>Ataque</b> (lento): um par π se liga ao E<sup>+</sup>. Esse carbono vira sp³ e o + se espalha pelos outros cinco: o <b>complexo σ</b> (íon arênio).</li>
        <li><b>Perda de H<sup>+</sup></b> (rápida): uma base retira o H do carbono sp³ e o anel aromático volta.</li>
      </ol>
      <p>O eletrófilo é feito a partir dos reagentes:</p>
      <ul>
        <li><b>Nitração</b>: HNO<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub> → NO<sub>2</sub><sup>+</sup>.</li>
        <li><b>Halogenação</b>: Br<sub>2</sub> com FeBr<sub>3</sub>, ou Cl<sub>2</sub> com FeCl<sub>3</sub>.</li>
        <li><b>Sulfonação</b>: SO<sub>3</sub> em H<sub>2</sub>SO<sub>4</sub>.</li>
        <li><b>Alquilação de Friedel–Crafts</b> (RCl, AlCl<sub>3</sub>): o carbocátion pode se rearranjar, e o produto, mais reativo que o benzeno, pode reagir de novo.</li>
        <li><b>Acilação de Friedel–Crafts</b> (RCOCl, AlCl<sub>3</sub>): um íon acílio, que não se rearranja; a cetona formada desativa o anel, então a reação para em uma.</li>
      </ul>`,
    cam: { target: [ST.eas, 0.2, 0], az: 0, el: 6, dist: 22 }, lit: 'sigma', look: {}, scene: 'eas',
    fig: "Nitração pelo complexo σ",
  },
  {
    kicker: '8.5', title: "Efeitos dos substituintes", sub: "mais rápido ou mais devagar, e onde",
    body: `
      <p class="lede">Um grupo que já está no anel muda duas coisas: a velocidade com que o anel reage e o lugar para onde vai o novo grupo.</p>
      <p><b>Ativadores, orto/para</b>: grupos que doam elétrons ao anel, por pares isolados (–OH, –NH<sub>2</sub>, –OR) ou por indução (alquila). No ataque orto ou para, uma forma do complexo σ coloca o + bem ao lado do grupo, onde é estabilizado. Nitrando o fenol: ${D('phenol').o}% orto, ${D('phenol').p}% para. Tolueno: ${D('toluene').o}% o, ${D('toluene').m}% m, ${D('toluene').p}% p.</p>
      <p><b>Desativadores, meta</b>: grupos que puxam elétrons (–NO<sub>2</sub>, –CHO, –COR, –CN, –CO<sub>2</sub>H, –SO<sub>3</sub>H). O ataque orto ou para colocaria o + ao lado de um grupo que já é pobre em elétrons, então o meta vence por eliminação. Nitrobenzeno: ${D('nitrobenzene').m}% meta.</p>
      <p>Os <b>halogênios</b> são a exceção: eles puxam elétrons por indução, então desativam, mas seus pares isolados ainda direcionam para orto/para. Clorobenzeno: ${D('chlorobenzene').o}% o, ${D('chlorobenzene').p}% p.</p>
      <p>Ao planejar uma síntese, a ordem importa: para fazer m-bromonitrobenzeno, nitre primeiro e depois bromete.</p>`,
    cam: { target: [ST.direct, 0.2, 0], az: 0, el: 6, dist: 36 }, lit: 'split', look: {}, scene: 'direct',
    fig: "Para onde vai a nitração",
  },
];

export const PLATES = {
  ring: { text: "Benzeno: seis carbonos sp², cada um com um H, em um hexágono plano.", facts: () => [['C–C', "140 pm, todas as seis"], ["elétrons π", '6']] },
  porb: { text: "Os seis orbitais p, um por carbono, todos paralelos.", facts: () => [] },
  pi: { text: "A nuvem π: seis elétrons em anéis de densidade acima e abaixo do plano.", facts: () => [] },
  dienes: { text: "Buta-1,3-dieno (pontas em vermelho) e etileno (azul) fechando-se em ciclo-hexeno.", facts: s => [['now', M.DA.states[Math.round(M.daAt(M.tOf(s, 'da')).u)]], ["novas ligações σ", '2']] },
  heats: { text: "Calor liberado quando cada um adiciona H₂ para formar ciclo-hexano, com o que três C=C isoladas dariam.", facts: () => M.STAB.map(b => [b.name, `${b.dH} kJ/mol`]) },
  benzenebar: { text: `Calor de hidrogenação do benzeno: ${M.HH.benzene} kJ/mol.`, facts: () => [['expected', `${M.expected()} kJ/mol`]] },
  gap: { text: "A diferença entre o calor esperado e o medido: a estabilização aromática do benzeno.", facts: () => [["energia de ressonância", `${M.resonance()} kJ/mol`]] },
  m0: { text: "Ciclo-hexeno: uma C=C.", facts: () => [['ΔH', `${M.HH.cyclohexene} kJ/mol`]] },
  m1: { text: "Ciclo-hexa-1,3-dieno: duas C=C conjugadas.", facts: () => [['ΔH', `${M.HH.diene} kJ/mol`]] },
  m3: { text: "Benzeno.", facts: () => [['ΔH', `${M.HH.benzene} kJ/mol`]] },
  hring: { text: "Benzeno: seis orbitais p, seis elétrons π. Aromático.", facts: () => [["4n + 2", "n = 1"]] },
  cyclobutadiene: { text: "Ciclobutadieno: quatro elétrons π. Antiaromático e instável demais para ser isolado.", facts: () => [["elétrons π", '4']] },
  cp: { text: "O ânion ciclopentadienila: cinco orbitais p, seis elétrons π. Aromático.", facts: () => [["elétrons π", '6']] },
  pyridine: { text: "Piridina: como o benzeno com um CH trocado por N. Seu par isolado fica no plano do anel, fora do sistema π.", facts: () => [["elétrons π", '6']] },
  pyrrole: { text: "Pirrol: o par isolado do N faz parte dos seis elétrons π.", facts: () => [["elétrons π", '6']] },
  frost: { text: "O círculo de Frost: o anel desenhado com um vértice para baixo dentro de um círculo; cada vértice é um nível de energia π.", facts: () => [] },
  electrons: { text: "Os elétrons π nesses níveis, dois por nível, do mais baixo para cima.", facts: s => { const r = M.RINGS[M.hkAt(M.tOf(s, 'huckel')).i]; return [['ring', r.name], ["elétrons π", `${r.pi}`], ['verdict', M.huckel(r.pi)]]; } },
  arene: { text: "Benzeno e o íon nitrônio (N em vermelho). O H que sai está em azul.", facts: s => [['now', M.EAS.states[Math.round(M.easAt(M.tOf(s, 'eas')).u)]]] },
  sigma: { text: "O complexo σ: o + espalhado por cinco carbonos (vermelho), o sexto sp³ com H e NO₂.", facts: () => [['aromatic', "não, por um instante"], ['step', 'slow']] },
  ...Object.fromEntries(M.DIRECT.map(d => [d.key === 'nitrobenzene' ? 'nitro' : d.key, { text: `${d.name[0].toUpperCase() + d.name.slice(1)}: ${d.kind}. Os carbonos do anel para onde o NO₂ mais vai estão em vermelho.`, facts: () => [['ortho', `${d.o}%`], ['meta', `${d.m}%`], ['para', `${d.p}%`]] }])),
  split: { text: "A parcela de cada produto da nitração, da Tabela 16.1 do OpenStax.", facts: s => { const d = M.DIRECT[M.drAt(M.tOf(s, 'direct')).i]; return [['compound', d.name], ["o / m / p", `${d.o} / ${d.m} / ${d.p}`]]; } },
};
