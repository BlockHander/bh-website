// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const lvl = s => M.LEVELS[M.cycle(s, 'levels', M.LEVELS.length).k];
const term = s => M.TERMS[M.cycle(s, 'terms', M.TERMS.length).k];
const cav = k => M.CAVITIES.find(c => c.key === k);
const tis = k => M.TISSUES.find(t => t.key === k);
const sys = s => M.SYSTEMS[M.cycle(s, 'systems', M.SYSTEMS.length).k];
const tempU = s => M.U(s, 'negative');

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "O plano do corpo", sub: "níveis de organização, a linguagem da anatomia e a homeostase",
    body: `
      <p class="lede">Anatomia é a estrutura do corpo: o que existe e onde fica. Fisiologia é a função: como cada parte trabalha. As duas andam juntas, porque a forma de uma parte explica o que ela consegue fazer.</p>
      <p>O corpo é construído em níveis, cada um formado pelo anterior. A figura sobe por eles com um só exemplo, o coração:</p>
      <ul>
        <li><b>Químico</b>: os átomos e as moléculas que eles formam (água, proteínas).</li>
        <li><b>Celular</b>: a célula, a menor unidade viva. Aqui, uma célula muscular cardíaca.</li>
        <li><b>Tecidual</b>: um grupo de células semelhantes que realizam juntas uma só função: o tecido muscular cardíaco.</li>
        <li><b>Órgão</b>: dois ou mais tecidos que formam uma estrutura com uma função: o coração.</li>
        <li><b>Sistema</b>: órgãos que trabalham juntos: o sistema cardiovascular, o coração e os vasos sanguíneos.</li>
        <li><b>Organismo</b>: a pessoa inteira, com todos os ${M.SYSTEMS.length} sistemas ao mesmo tempo.</li>
      </ul>
      <p>Este capítulo prepara o resto do livro: as palavras que os anatomistas usam para dizer onde as coisas ficam, como o corpo se divide em regiões e cavidades, os quatro tipos de tecido e a <b>homeostase</b>, o estado interno estável que todos os sistemas trabalham para manter.</p>`,
    cam: { target: [ST.levels + 1.5, 2.4, 0], az: -6, el: 14, dist: 66 }, lit: 'organ', look: {}, scene: 'levels',
    fig: "Níveis de organização",
  },
  {
    kicker: '1.1', title: "Posição anatômica e termos direcionais", sub: "superior, anterior, medial, proximal, superficial e seus opostos",
    body: `
      <p class="lede">“Acima” e “na frente de” mudam quando uma pessoa se deita ou se vira. A anatomia evita isso descrevendo todo corpo como se estivesse numa única pose fixa.</p>
      <p>Na <b>posição anatômica</b>, o corpo fica em pé, de frente, com os pés juntos e os braços ao lado do corpo, com as palmas das mãos voltadas para a frente. “Direita” e “esquerda” são sempre as da própria pessoa, não as de quem olha: na figura, o lado direito da pessoa fica à sua esquerda.</p>
      ${tbl(['term', 'opposite', 'means', 'example'], M.TERMS.map(t => [t.a, t.b, t.say, t.ex]))}
      <p><b>Proximal</b> e <b>distal</b> são usados para os membros (e para alguns tubos, como as partes de um túbulo renal): o ombro é proximal ao cotovelo, os dedos são distais ao punho. Nos seres humanos, <b>anterior</b> significa o mesmo que <b>ventral</b> (o lado da barriga) e <b>posterior</b> o mesmo que <b>dorsal</b> (o lado das costas).</p>
      <p>Os termos comparam duas estruturas, então a frase precisa das duas: “o joelho é distal ao quadril” é uma afirmação completa; “o joelho é distal” não é.</p>`,
    cam: { target: [ST.terms, 5.2, 0], az: -32, el: 8, dist: 30 }, lit: 'pair', look: {}, scene: 'terms',
    fig: "Termos direcionais",
  },
  {
    kicker: '1.2', title: "Planos e cortes", sub: "sagital, frontal e transversal",
    body: `
      <p class="lede">Para ver o interior do corpo, anatomistas e aparelhos de imagem o cortam, de verdade ou numa imagem, ao longo de superfícies planas chamadas planos. Um corte feito ao longo de um plano é uma secção.</p>
      ${tbl(['plane', "divide o corpo em"], M.PLANES.map(p => [p.name, p.cuts]))}
      <ul>
        <li>Um <b>plano sagital</b> é vertical e vai da frente para trás. O plano <b>sagital mediano</b> passa pelo meio; qualquer outro plano sagital é parassagital.</li>
        <li>Um <b>plano frontal</b>, também chamado coronal, é vertical e vai de um lado ao outro.</li>
        <li>Um <b>plano transversal</b> é horizontal. Uma “fatia” de tomografia ou de ressonância do abdome costuma ser um corte transversal.</li>
      </ul>
      <p>A figura passa cada plano pelo corpo, um de cada vez. O mesmo órgão tem aparência diferente em cada corte, por isso o radiologista sempre diz em que plano a imagem foi feita.</p>`,
    cam: { target: [ST.planes, 5.0, 0], az: -38, el: 16, dist: 30 }, lit: 'plane', look: {}, scene: 'planes',
    fig: "Três planos de corte",
  },
  {
    kicker: '1.3', title: "Cavidades e regiões do corpo", sub: "cavidades dorsal e ventral; quadrantes e regiões",
    body: `
      <p class="lede">Os órgãos ficam em espaços fechados chamados cavidades do corpo, que os protegem e permitem que se movam e mudem de tamanho, como os pulmões e o estômago.</p>
      <ul>
        <li>A <b>cavidade dorsal</b> (azul) fica atrás: a <b>cavidade craniana</b>, dentro do crânio, abriga o encéfalo; o <b>canal vertebral</b>, dentro da coluna vertebral, abriga a medula espinal. Ambas são revestidas pelas meninges.</li>
        <li>A <b>cavidade ventral</b> (vermelho) fica na frente e é bem maior. O <b>diafragma</b> a divide na <b>cavidade torácica</b>, em cima (os pulmões em suas cavidades pleurais e o coração em sua cavidade pericárdica, na região central chamada mediastino), e na <b>cavidade abdominopélvica</b>, embaixo: a <b>cavidade abdominal</b> (estômago, intestinos, fígado, baço) sobre a <b>cavidade pélvica</b> (bexiga, reto, órgãos reprodutivos).</li>
      </ul>
      <p>Finas <b>membranas serosas</b> de duas camadas revestem a cavidade ventral e cobrem seus órgãos: a pleura em volta dos pulmões, o pericárdio em volta do coração, o peritônio no abdome. O líquido entre as camadas permite que os órgãos deslizem sem atrito.</p>
      <p>Para descrever onde está uma dor ou um órgão, os profissionais de saúde dividem o abdome em ${M.QUADRANTS.length} <b>quadrantes</b> (${M.QUADRANTS.join(', ')}) ou, de forma mais detalhada, em ${M.REGIONS} <b>regiões</b>, numa grade de três por três. A dor da apendicite costuma se fixar no quadrante inferior direito.</p>`,
    cam: { target: [ST.cavities, 5.6, 0], az: -62, el: 8, dist: 26 }, lit: 'thoracic', look: {}, scene: 'cavities',
    fig: "Cavidades dorsal e ventral",
  },
  {
    kicker: '1.4', title: "Quatro tipos de tecido", sub: "epitelial, conjuntivo, muscular e nervoso",
    body: `
      <p class="lede">Todos os órgãos do corpo são feitos de apenas quatro tipos de tecido, em quantidades e arranjos diferentes.</p>
      ${tbl(['tissue', 'does', 'examples'], M.TISSUES.map(t => [t.name, t.does, t.ex]))}
      <ul>
        <li>O <b>tecido epitelial</b> é formado por células justapostas em lâminas, com quase nada entre elas, apoiadas sobre uma <b>membrana basal</b>. Não tem vasos sanguíneos próprios. Os epitélios são classificados pelas camadas (simples: uma; estratificado: várias) e pelo formato das células (pavimentosas: achatadas; cúbicas; colunares: altas).</li>
        <li>O <b>tecido conjuntivo</b> é o oposto: poucas células espalhadas em muita <b>matriz extracelular</b>, feita de fibras proteicas (colágenas, elásticas, reticulares) numa substância fundamental. A matriz define como é o tecido: duro no osso, elástico na cartilagem, líquido no sangue.</li>
        <li>O <b>tecido muscular</b> é formado por células que se encurtam. O músculo esquelético move os ossos sob controle voluntário; o músculo cardíaco bombeia o coração; o músculo liso aperta órgãos ocos e vasos.</li>
        <li>O <b>tecido nervoso</b> é formado pelos neurônios, que conduzem sinais elétricos, e pelas células da glia, que os sustentam.</li>
      </ul>
      <p>O estômago mostra os quatro: um epitélio o reveste, um tecido conjuntivo o une, o músculo liso o revolve e os nervos o controlam.</p>`,
    cam: { target: [ST.tissues + 1.5, 1.2, 0], az: -8, el: 24, dist: 58 }, lit: 'epi', look: {}, scene: 'tissues',
    fig: "Os quatro tipos de tecido",
  },
  {
    kicker: '1.5', title: "Homeostase e retroalimentação negativa", sub: "ponto de ajuste, receptor, centro de controle, efetor",
    body: `
      <p class="lede">Lá fora, a temperatura oscila, as refeições vêm e vão, e você corre ou fica parado. Aqui dentro, a temperatura do corpo, a glicose, a pressão arterial e o pH do sangue ficam dentro de faixas estreitas. Mantê-los ali é a <b>homeostase</b>.</p>
      <p>Quase tudo isso é feito por <b>retroalimentação negativa</b>: uma mudança numa variável desencadeia uma resposta que empurra a variável no sentido contrário. Toda alça tem as mesmas partes:</p>
      <ul>
        <li>Um <b>estímulo</b>: uma mudança na variável controlada.</li>
        <li>Um <b>receptor</b> (sensor) que a detecta.</li>
        <li>Um <b>centro de controle</b> que a compara com o <b>ponto de ajuste</b> e decide a resposta. Para a temperatura, é o hipotálamo, com ponto de ajuste perto de ${M.SET} °C.</li>
        <li>Um <b>efetor</b>, um músculo ou uma glândula, que executa a resposta.</li>
      </ul>
      <p>A figura mostra uma hora ilustrativa. O exercício aquece o corpo em direção a ${M.TEMP.hot.toFixed(1)} °C: as glândulas sudoríparas secretam e os vasos da pele se dilatam, perdendo calor, e a temperatura volta a cair. Mais tarde, o frio a empurra em direção a ${M.TEMP.cold.toFixed(1)} °C: os músculos esqueléticos tremem e os vasos da pele se contraem, retendo o calor. Nos dois casos, a resposta <i>se opõe</i> à mudança.</p>
      <p>Como a correção só começa depois de uma mudança, uma variável controlada nunca fica exatamente no ponto de ajuste. Ela oscila numa faixa pequena em torno dele, que é a faixa normal citada num laudo de laboratório.</p>`,
    cam: { target: [ST.negative, 4.4, 0], az: -6, el: 8, dist: 52 }, lit: 'loop', look: {}, scene: 'negative',
    fig: "Temperatura mantida no ponto de ajuste",
  },
  {
    kicker: '1.5', title: "Retroalimentação positiva", sub: "uma resposta que amplifica a mudança, até que um evento a encerre",
    body: `
      <p class="lede">Na <b>retroalimentação positiva</b>, a resposta empurra a variável ainda mais no mesmo sentido. Isso seria perigoso se continuasse sem parar, então o corpo a usa só em eventos que precisam terminar depressa, e algo fora da alça a encerra.</p>
      <p>O parto é o caso clássico, e a figura o mostra:</p>
      <ol>
        <li>A cabeça do bebê pressiona o colo do útero e o estica.</li>
        <li>Receptores de estiramento enviam sinais ao hipotálamo.</li>
        <li>A neuro-hipófise libera <b>ocitocina</b> (azul) no sangue.</li>
        <li>A ocitocina faz o útero se contrair com mais força, o que empurra a cabeça com ainda mais força contra o colo do útero.</li>
      </ol>
      <p>Na ilustração, cada contração é ${M.LABOR.grow} vezes mais forte que a anterior. A alça termina com o nascimento: o estiramento cessa, e o sinal também.</p>
      <p>A coagulação do sangue é outro caso: as plaquetas presas a um vaso rompido liberam substâncias que atraem mais plaquetas, até que o tampão feche a lesão. Na prova, pergunte se a resposta reduz a mudança (negativa) ou a aumenta (positiva).</p>`,
    cam: { target: [ST.positive, 4.6, 0], az: -6, el: 8, dist: 52 }, lit: 'ploop', look: {}, scene: 'positive',
    fig: "As contrações se reforçam",
  },
  {
    kicker: '1.6', title: "Os sistemas do corpo", sub: "onze sistemas, um só organismo",
    body: `
      <p class="lede">O resto deste livro percorre o corpo sistema por sistema. Eles são separados para o estudo, mas nenhum trabalha sozinho.</p>
      ${tbl(['system', "principais órgãos", "principais funções"], M.SYSTEMS.map(x => [x.name, x.organs, x.does]))}
      <p>Pense em uma respiração: o sistema respiratório traz o oxigênio, o sistema cardiovascular o leva até um músculo, o músculo o usa para mover um osso do sistema esquelético, o sistema nervoso deu a ordem do movimento, e os sistemas urinário e respiratório vão eliminar as excretas. Toda alça de homeostase atravessa sistemas desse mesmo jeito.</p>
      <p>Dois sistemas fazem o controle do corpo: o <b>sistema nervoso</b>, rápido e direcionado, por sinais elétricos; e o <b>sistema endócrino</b>, mais lento e abrangente, por hormônios no sangue.</p>`,
    cam: { target: [ST.systems, 4.6, 0], az: -6, el: 8, dist: 38 }, lit: 'osys', look: {}, scene: 'systems',
    fig: "Onze sistemas do corpo",
  },
];

const level = k => ({ text: `Nível ${M.LEVELS.find(l => l.key === k).name}: ${M.LEVELS.find(l => l.key === k).ex}.`, facts: s => [["em destaque agora", lvl(s).name]] });
const cavity = k => ({ text: `${cav(k).name.toLowerCase()}, parte da cavidade ${cav(k).side}.`, facts: () => [['holds', cav(k).holds]] });
const tissue = k => ({ text: `Tecido ${tis(k).name}: ${tis(k).does}.`, facts: () => [['examples', tis(k).ex]] });
export const PLATES = {
  chem: level('chem'), cell: level('cell'), tissue: level('tissue'), organ: level('organ'), system: level('system'), organism: level('organism'),
  person: { text: "Um corpo em posição anatômica: em pé, de frente, com os braços ao lado do corpo e as palmas voltadas para a frente. Direita e esquerda são as da própria pessoa.", facts: () => [["usada para", "todos os termos direcionais"]] },
  pair: { text: "Um par de termos direcionais, cada um o oposto do outro.", facts: s => [['red', term(s).a], ['blue', term(s).b], ['example', term(s).ex]] },
  personP: { text: "O corpo, cortado por um plano de cada vez.", facts: () => [['planes', M.PLANES.length]] },
  plane: { text: "Um plano de corte.", facts: s => { const p = M.PLANES[M.cycle(s, 'planes', 3).k]; return [['plane', p.name], ["se divide em", p.cuts]]; } },
  shell: { text: "A parede do corpo, desenhada transparente. Cavidades dorsais em azul, ventrais em vermelho.", facts: () => [["separando a cavidade ventral", "o diafragma"]] },
  cranial: cavity('cranial'), vertebral: cavity('vertebral'), thoracic: cavity('thoracic'), abdominal: cavity('abdominal'), pelvic: cavity('pelvic'),
  diaphragm: { text: "O diafragma: uma cúpula de músculo esquelético entre as cavidades torácica e abdominopélvica e o principal músculo da respiração.", facts: () => [['above', "cavidade torácica"], ['below', "cavidade abdominopélvica"]] },
  epi: tissue('epi'), conn: tissue('conn'), mus: tissue('mus'), nerv: tissue('nerv'),
  temp: { text: "Temperatura do corpo ao longo de uma hora (um traçado ilustrativo): empurrada para cima pelo exercício e depois para baixo pelo frio, e a cada vez trazida de volta.", facts: s => [['now', `${M.tempAt(tempU(s)).toFixed(1)} °C`], ['effectors', M.effectorAt(tempU(s))]] },
  setpoint: { text: "O ponto de ajuste com o qual o hipotálamo compara.", facts: () => [['temperature', `cerca de ${M.SET} °C`]] },
  loop: { text: "Uma alça de retroalimentação negativa: a resposta se opõe ao estímulo.", facts: () => M.LOOP.map((n, i) => [n.toLowerCase(), M.LOOP_SAY[i]]) },
  contraction: { text: "A força de cada contração no trabalho de parto (ilustrativo): cada uma mais forte que a anterior, até o nascimento.", facts: s => [['now', M.laborStep(M.U(s, 'positive'))]] },
  ploop: { text: "Uma alça de retroalimentação positiva: a resposta reforça o estímulo.", facts: () => [["termina quando", "o bebê nasce"]] },
  oxytocin: { text: "Ocitocina, produzida no hipotálamo e liberada pela neuro-hipófise; faz o útero se contrair.", facts: () => [['effect', "contrações mais fortes"]] },
  personS: { text: "O organismo inteiro: todos os sistemas trabalhando juntos.", facts: () => [['systems', M.SYSTEMS.length]] },
  osys: { text: "Um sistema por vez.", facts: s => [['system', sys(s).name], ['organs', sys(s).organs], ['does', sys(s).does]] },
};
